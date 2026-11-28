---
title: Bağlamı birleştirme (Context Assembly)
description: Getirilen aday parçaları prompt'a girecek tek bir bağlam bloğuna çevirmek; sorgu anında tekilleştirme ve hangi kopyanın kalacağı, örtüşen komşu parçaları birleştirmek, cümle sınırında kırpmak, token bütçesine sığdırmak, token'ları modelin tokenizer'ıyla saymak (Anthropic count_tokens ve tiktoken, Aralık 2026), kaynak kimlikleriyle biçimlendirmek, atılan parçaları kaydetmek, tuzaklar, kopyalar üzerinden zehirleme ve prompt'a giren iç bilgiler.
---

# Bağlamı birleştirme (Context Assembly)

Getirici bir aday listesi döndürür: her biri puanı, belgesi ve sırası olan parçalar. Modele giden ise tek bir metin bloğudur. Bu ikisinin arasında küçük ama cevabı doğrudan etkileyen bir iş vardır: kopyaları atmak, art arda gelen parçaları birleştirmek, sığmayanı kırpmak, token bütçesine uymak ve her parçaya modelin atıf yapabileceği bir kimlik vermek. Bu sayfada bu işi adım adım kuruyoruz.

::: info Bu konuda
- Bağlam birleştirme hattın neresindedir?
- Beş adım bir arada
- Tekilleştirme: hangi kopya kalır?
- Komşu parçaları birleştirmek
- Kırpmak ve bütçeye sığdırmak
- Token'ları doğru saymak
- Kaynak kimlikleriyle biçimlendirmek
- Neyin atıldığını kaydetmek
- Tuzaklar ve güvenlik
:::

## Bağlam birleştirme hattın neresindedir?

Bağlamı birleştirme (**context assembly**), getirme ve yeniden sıralamadan sonra, prompt kurulmadan önce gelen adımdır. Girdisi puana göre sıralanmış aday parçalardır ([Getirme hattı](./retrieval-pipeline), [RAG'de yeniden sıralama](./reranking)). Çıktısı üç şeydir: prompt'a girecek bağlam metni, bu metindeki her kimliğin hangi belgeye karşılık geldiğini söyleyen bir kaynak haritası ve atılan parçaların gerekçeli listesi.

<RagContextAssemblyPipelineDiagram />

Bu sayfa beş adımı ele alıyor: tekilleştirme, komşu parçaları birleştirme, kırpma, bütçeye sığdırma ve biçimlendirme. İki komşu konu ayrı sayfalarda:

- Parçaların bağlamda hangi sırayla yer alacağı [Bağlam sıralama](./context-ranking) sayfasında.
- Parçaların içinden soruyla ilgisiz cümleleri bir modelle ayıklamak [Getirilen bağlamı sıkıştırma](./retrieval-compression) sayfasında. Sıkıştırma kullanıyorsanız, bütçeye sığdırmadan önce çalışır.

Bağlamın prompt'un neresine ve hangi mesaja konduğu ise [Bağlam ekleme](./context-injection) sayfasının konusu.

## Beş adım bir arada

Aşağıdaki örnek, getiriciden gelmiş beş aday parçayı bağlama çeviriyor. Puanlar elle yazıldı. Token sayısı da gerçek bir tokenizer'la değil, karakter sayısının üçte biri olarak **kabaca** tahmin ediliyor; gerçek sayım aşağıda ayrı bir başlıkta.

```python
import html
import math
import re

# Getirme ve yeniden sıralamadan gelen adaylar (puanlar elle yazıldı).
ADAYLAR = [
    {"id": "sss#2", "belge": "sss", "sira": 2, "guven": "wiki", "puan": 0.93,
     "metin": "Yıllık izin en az 10 gün  bölünmeden kullanılır.\nKalan günler en fazla iki parçaya bölünebilir."},
    {"id": "izin#3", "belge": "izin", "sira": 3, "guven": "resmi", "puan": 0.91,
     "metin": "Yıllık izin en az 10 gün bölünmeden kullanılır. Kalan günler en fazla iki parçaya bölünebilir."},
    {"id": "izin#4", "belge": "izin", "sira": 4, "guven": "resmi", "puan": 0.84,
     "metin": "Kalan günler en fazla iki parçaya bölünebilir. Kullanılmayan izin bir sonraki yıla devreder."},
    {"id": "izin#9", "belge": "izin", "sira": 9, "guven": "resmi", "puan": 0.62,
     "metin": "Mazeret izni yıllık izinden düşülmez."},
    {"id": "masraf#2", "belge": "masraf", "sira": 2, "guven": "resmi", "puan": 0.41,
     "metin": "İzin dönüşü yol masrafı ödenmez. Görev yolculuğunda bilet bedeli şirketçe karşılanır. Konaklama gecelik 2.500 TL ile sınırlıdır."},
]
KAYNAK_ADI = {"sss": "Sık sorulan sorular", "izin": "İzin politikası", "masraf": "Masraf politikası"}
GUVEN_SIRASI = {"resmi": 2, "wiki": 1}
BUTCE = 75
atilanlar = []


def token_tahmini(metin):
    # KABA tahmin. Gerçek sayım için modelin kendi tokenizer'ını kullanın.
    return math.ceil(len(metin) / 3)


def normallestir(metin):
    return re.sub(r"\s+", " ", metin).strip()


def tekillestir(adaylar):
    secilen = {}
    for a in adaylar:
        anahtar = normallestir(a["metin"])
        eski = secilen.get(anahtar)
        if eski is None:
            secilen[anahtar] = a
            continue
        kalan, giden = sorted([eski, a], key=lambda x: (GUVEN_SIRASI[x["guven"]], x["puan"]), reverse=True)
        secilen[anahtar] = kalan
        atilanlar.append(f"{giden['id']}: kopya, {kalan['id']} tutuldu ({kalan['guven']} > {giden['guven']})")
    return list(secilen.values())


def ortusmeyi_at(onceki, sonraki, en_az=10):
    for n in range(min(len(onceki), len(sonraki)), en_az - 1, -1):
        if onceki.endswith(sonraki[:n]):
            return sonraki[n:].lstrip()
    return sonraki


def komsulari_birlestir(adaylar):
    sonuc = []
    for a in sorted(adaylar, key=lambda x: (x["belge"], x["sira"])):
        son = sonuc[-1] if sonuc else None
        if son and son["belge"] == a["belge"] and son["siralar"][-1] + 1 == a["sira"]:
            son["metin"] = normallestir(son["metin"]) + " " + ortusmeyi_at(normallestir(son["metin"]), normallestir(a["metin"]))
            son["siralar"].append(a["sira"])
            son["puan"] = max(son["puan"], a["puan"])
        else:
            sonuc.append({**a, "metin": normallestir(a["metin"]), "siralar": [a["sira"]]})
    return sorted(sonuc, key=lambda x: -x["puan"])


def cumlede_kirp(metin, sinir):
    cumleler = re.split(r"(?<=[.!?])\s+", metin)
    kalan = []
    for c in cumleler:
        if token_tahmini(" ".join(kalan + [c])) > sinir:
            break
        kalan.append(c)
    return " ".join(kalan)


def butceye_sigdir(adaylar, butce):
    secilen, kullanilan = [], 0
    for a in adaylar:
        t = token_tahmini(a["metin"])
        if kullanilan + t <= butce:
            secilen.append(a)
            kullanilan += t
            continue
        kirpik = cumlede_kirp(a["metin"], butce - kullanilan)
        if kirpik:
            atilanlar.append(f"{a['id']}: kırpıldı, {t} -> {token_tahmini(kirpik)} token")
            secilen.append({**a, "metin": kirpik})
            kullanilan += token_tahmini(kirpik)
        else:
            atilanlar.append(f"{a['id']}: bütçeye sığmadı ({t} token)")
    return secilen, kullanilan


def bicimlendir(parcalar):
    harita, satirlar = {}, ["<belgeler>"]
    for no, p in enumerate(parcalar, start=1):
        harita[no] = (p["belge"], p["siralar"])
        satirlar.append(f'<belge id="{no}" kaynak="{KAYNAK_ADI[p["belge"]]}">{html.escape(p["metin"], quote=False)}</belge>')
    satirlar.append("</belgeler>")
    return "\n".join(satirlar), harita


tekil = tekillestir(sorted(ADAYLAR, key=lambda x: -x["puan"]))
birlesik = komsulari_birlestir(tekil)
sigan, kullanilan = butceye_sigdir(birlesik, BUTCE)
baglam, harita = bicimlendir(sigan)

print("adaylar:", len(ADAYLAR), "| tekil:", len(tekil), "| birleşik:", len(birlesik), "| bağlamda:", len(sigan))
print("bütçe:", BUTCE, "token | kullanılan:", kullanilan)
print(baglam)
print("atılanlar:")
for satir in atilanlar:
    print(" ", satir)
print("kaynak haritası:", harita)
```

```text
adaylar: 5 | tekil: 4 | birleşik: 3 | bağlamda: 3
bütçe: 75 token | kullanılan: 71
<belgeler>
<belge id="1" kaynak="İzin politikası">Yıllık izin en az 10 gün bölünmeden kullanılır. Kalan günler en fazla iki parçaya bölünebilir. Kullanılmayan izin bir sonraki yıla devreder.</belge>
<belge id="2" kaynak="İzin politikası">Mazeret izni yıllık izinden düşülmez.</belge>
<belge id="3" kaynak="Masraf politikası">İzin dönüşü yol masrafı ödenmez.</belge>
</belgeler>
atılanlar:
  sss#2: kopya, izin#3 tutuldu (resmi > wiki)
  masraf#2: kırpıldı, 43 -> 11 token
kaynak haritası: {1: ('izin', [3, 4]), 2: ('izin', [9]), 3: ('masraf', [2])}
```

Beş aday, bağlamda üç blok oldu. Aşağıdaki başlıklar her adımı ayrı ayrı açıklıyor.

## Tekilleştirme: hangi kopya kalır?

Belgeler indekslenirken tekilleştirilmiş olsa bile ([Belge tekilleştirme](./document-deduplication)), sorgu anında aynı metin birden çok kez gelebilir:

- Aynı paragraf hem politika belgesinde hem de bir sık sorulan sorular sayfasında yer alır.
- Birden çok sorguyla getirme yapılır ve aynı parça her sorgudan bir kez gelir ([Çoklu sorguyla getirme](./multi-query-retrieval)).
- Küçük parçalarla arayıp onları içeren büyük ebeveyn parçayı getirdiğinizde, aynı ebeveynin iki çocuğu bulunur ve ebeveyn parça iki kez gelir ([Ebeveyn belge getirme](./parent-document-retrieval)).

Aynı metin iki kez bağlama girerse token harcar ve model ona fazladan önem verebilir. Tekilleştirme (**deduplication**) için `tekillestir` fonksiyonu metni normalleştiriyor (boşlukları ve satır sonlarını tek boşluğa indiriyor) ve normalleştirilmiş metni anahtar olarak kullanıyor. Örnekte `sss#2` ile `izin#3` yalnızca boşluklarda farklıydı; aynı anahtarı aldılar.

Asıl karar hangi kopyanın kalacağıdır. `sss#2` daha yüksek puan almıştı (0,93), ama kod resmi politikadaki `izin#3`'ü tuttu. Sıralama anahtarı önce kaynağın güven düzeyi (`GUVEN_SIRASI`), sonra puan. Bunun iki nedeni var: model kaynak gösterdiğinde kullanıcı wiki sayfasını değil resmi politikayı görmelidir, ve iki kopyanın puan farkı anlamlı değildir; aynı metnin puanı, parçanın etrafındaki başlık gibi küçük farklardan değişebilir. Bu kuralın bir güvenlik yanı da var; sayfanın sonundaki güvenlik kutusunda.

Yalnızca bire bir kopyaları atın. Bir sözcüğü ya da bir sayıyı farklı olan iki parça kopya değildir; büyük olasılıkla bir belgenin iki sürümüdür ya da iki kaynak birbiriyle çelişiyordur. Bu durumda ikisini de kaynaklarıyla ve tarihleriyle bağlama koymak, modelin çelişkiyi görmesini sağlar ([Bilgiye dayandırma](./knowledge-grounding)). Yakın kopyaların indeksleme sırasında nasıl bulunduğu [Belge tekilleştirme](./document-deduplication) sayfasında. Benzer ama aynı olmayan parçalar arasında çeşitlilik sağlamak (MMR) ise [Vektör getirme](../16-embeddings-and-vector-databases/vector-retrieval) konusunda.

## Komşu parçaları birleştirmek

Belgeler çoğu zaman örtüşmeyle parçalanır: her parça bir öncekinin son cümlesini de içerir ([Parça örtüşmesi](./chunk-overlap)). Aynı belgeden art arda iki parça getirildiğinde, ikisini ayrı bloklar olarak koymak örtüşen cümleyi iki kez bağlama sokar ve okuma akışını böler.

<RagContextAssemblyMergeDiagram />

`komsulari_birlestir` parçaları belgeye ve sıraya göre diziyor. Aynı belgede sırası bir öncekinin hemen ardından gelen parçayı öncekine ekliyor. `ortusmeyi_at`, önceki metnin sonuyla sonraki metnin başının ortak kısmını en uzundan başlayarak arıyor ve bulursa sonraki metinden siliyor. En az 10 karakterlik bir ortaklık istemesi, iki parçanın tesadüfen aynı harfle bitip başlamasını örtüşme sanmamak için. Birleşik blok iki şey daha taşır:

- **Puan:** İki puanın büyüğü (0,91). Blok, en ilgili parçası kadar ilgilidir.
- **Parça listesi:** `siralar` alanı `[3, 4]`. Model 1 numaralı bloğa atıf yaptığında, kaynak haritası bunun izin politikasının 3. ve 4. parçaları olduğunu söyler ([Kaynak gösterme](./source-attribution)).

Birleştirme yalnızca zaten getirilmiş parçaları birleştirir. 3. ve 5. parça gelmişse aradaki 4. parçayı depodan çekmek ayrı bir karardır; bunun yolları ve yetki denetimi [Bağlam getirme](./context-retrieval) sayfasında.

## Kırpmak ve bütçeye sığdırmak

Bağlam için ayrılan token miktarı, bağlam penceresinden sistem mesajı, soru, konuşma geçmişi ve cevap için ayrılan pay çıkarılarak bulunur. Bu hesabın bir örneği [Bağlam getirme](./context-retrieval) sayfasında. Örnekte bütçe 75 token.

`butceye_sigdir` blokları puan sırasıyla dolaşıyor ve sığanı ekliyor. İlk iki blok sığdı. Üçüncü blok (`masraf#2`, tahmini 43 token) kalan bütçeyi aşıyordu. Bu durumda iki seçenek vardır: bloğu atmak ya da kırpmak (**truncation**). Kod kırpmayı denedi: `cumlede_kirp` metni cümlelere ayırıp sığdığı kadar **bütün** cümleyi tuttu. Sonuç ilk cümle oldu (11 token). Hiçbir cümle sığmasaydı blok atılacak ve "bütçeye sığmadı" diye kaydedilecekti.

Kırpmayı cümle sınırında yapmak önemlidir. Karakter ya da token sınırında kesilen bir cümle anlamını değiştirebilir: "Yol masrafı ödenmez, ancak görev yolculuğunda" diye biten bir metin, kuralın yarısını söyler.

Bütçeyi doldurmak da bir hedef değildir. Cuconasu ve arkadaşları (2024), soruyla ilgili görünen ama cevabı içermeyen belgelerin bağlamda bulunmasının LLM'in doğruluğunu düşürdüğünü bildirdi. Yani düşük puanlı bir blok, bütçeye sığsa bile zarar verebilir. Bir alt puan sınırı koymayı ve ilk k'yı kendi sorularınızla ölçerek seçmeyi düşünün ([RAG'de yoğun getirme](./dense-retrieval)).

::: tip Akılda tutun
Bütçeye sığdırırken önce en yüksek puanlı blokları alın, sığmayanı cümle sınırında kırpın ya da atın. Bütçe bir üst sınırdır, doldurulması gereken bir kota değildir.
:::

## Token'ları doğru saymak

Örnekteki `token_tahmini` bir yer tutucudur. Token sayısı modelin tokenizer'ına bağlıdır ve aynı metin iki modelde farklı sayıda token tutar. Türkçe metin, sözlüğü İngilizce ağırlıklı tokenizer'larda daha çok parçaya bölünür ([Çok dilli modeller](../10-large-language-models/multilingual-models), [Tokenizasyon hattı](../10-large-language-models/tokenization-pipeline)). Kaba bir tahminle kurulan bağlam, gerçek modelde pencereyi aşabilir ya da gereksiz yere küçük kalabilir.

İki yol vardır:

- **Yerel tokenizer.** Modelin tokenizer'ı yerel olarak kullanılabiliyorsa, saymak hızlı ve ücretsizdir. OpenAI modelleri için `tiktoken` kütüphanesi bunu yapar: `tiktoken.encoding_for_model("gpt-4o")` modele uygun kodlamayı verir, `encode` metni token'lara çevirir.
- **Sağlayıcının sayma uç noktası.** Anthropic, Aralık 2026 itibarıyla mesajı göndermeden token sayan bir uç nokta sunuyor (`/v1/messages/count_tokens`). Belgelerine göre kullanımı ücretsiz, ama dakika başına istek sınırı var; dönen sayı bir tahmin ve gerçek kullanım küçük bir farkla değişebilir.

Anthropic'in Python SDK'sıyla sayım şöyle görünür. Bu kod burada çalıştırılmadı; bir API anahtarı gerektirir. Model adı ve çağrı biçimi Aralık 2026 tarihli belgelerden alındı:

```python
import anthropic

client = anthropic.Anthropic()

sayim = client.messages.count_tokens(
    model="claude-opus-5-5",
    system="Yalnızca <belgeler> içindeki bilgilere dayanarak cevap ver.",
    messages=[{"role": "user", "content": baglam + "\n\nSoru: Yıllık iznimi bölebilir miyim?"}],
)
print(sayim.input_tokens)
```

Anthropic'in belgeleri bir uyarı daha içeriyor: Claude 4.7 ve sonraki modeller yeni bir tokenizer kullanıyor ve aynı metin önceki modellere göre yaklaşık yüzde 30 daha fazla token tutuyor; kesin artış içeriğe bağlı. Belgeler, önceki modelle ölçülmüş sayıları yeniden kullanmak yerine prompt'ları kullanacağınız modelle yeniden saymayı öneriyor. Yani bütçe hesabınız modele bağlıdır; modeli değiştirdiğinizde bütçeyi de yeniden ölçün.

Her istekte uç noktaya gitmek gecikme ekler. Pratik bir yol, parçaların token sayısını indeksleme sırasında bir kez sayıp üst veri olarak saklamak ve sorgu anında bu sayıları toplamaktır. Etiketler ve ayraçlar da token tutar; bunlar için küçük bir pay bırakın.

## Kaynak kimlikleriyle biçimlendirmek

Son adım her bloğu bir etikete koyar ve ona kısa bir kimlik verir. `bicimlendir` her bloğu bir `<belge>` etiketine koyuyor, `id` olarak 1'den başlayan bir numara ve okunur bir kaynak adı yazıyor. Anthropic'in uzun bağlam önerileri de çok belgeli girdilerde her belgeyi ayrı bir etikete, kaynağını ve içeriğini ayrı alt etiketlere koymayı öneriyor. Etiket biçimi, kimliğin numara mı ad mı olacağı ve bağlamın prompt'taki yeri [Bağlam ekleme](./context-injection) sayfasında ayrıntılı anlatılıyor.

Burada üç noktaya dikkat edin:

- **Kimliği kod üretir.** Numaralar her istekte yeniden verilir; parçanın veritabanındaki kimliği, dosya yolu ya da adresi prompt'a girmez. Bunlar `harita` sözlüğünde, yani kodda kalır. Model `[1]` dediğinde kod onu `('izin', [3, 4])` olarak çözer ve kullanıcıya gerçek bağlantıyı kod gösterir. Haritada olmayan bir kimlik, modelin uydurduğu bir atıftır ve kodla yakalanabilir ([Atıf üretme](./citation-generation)).
- **Metne kaçış uygulanır.** `html.escape`, metindeki `<`, `>` ve `&` karakterlerini çevirir. Böylece parçanın içinde `</belge>` geçse bile etiket erken kapanmaz.
- **Sıra burada belirlenir.** Örnek blokları puan sırasıyla numaralandırdı. Bu her zaman en iyi sıra değildir: model uzun bir bağlamın ortasındaki bilgiyi daha az kullanabilir. Hangi bloğun nereye konacağı [Bağlam sıralama](./context-ranking) sayfasının konusu.

## Neyin atıldığını kaydetmek

Örneğin çıktısındaki `atılanlar` listesi, bağlam birleştirmenin en çok ihmal edilen parçasıdır. Bir kullanıcı "cevap yanlış" dediğinde ilk soru şudur: doğru parça hiç getirilmedi mi, yoksa getirildi ama bu adımda mı atıldı? Getirilen adayları, her adımda atılan ve kırpılan parçaları gerekçesiyle ve sonuçta prompt'a giren kimlikleri her istek için kaydedin. Böylece "doğru parça 6. sıradaydı ama bütçeye sığmadı" gibi bir sonuca tahminle değil kayıtla ulaşırsınız. Bu kayıtlar, getirme ve bağlam kalitesinin ölçümünde de kullanılır ([Bağlam ilgisi](./context-relevance)).

Kayıtlarda parçaların tam metni yerine kimliklerini saklayın. Metinler zaten indekste vardır; kayda kopyalamak, kişisel ya da gizli verinin bir yere daha yayılması demektir.

## Tuzaklar ve güvenlik

::: warning Karakter sayısını token sayısı sanmak
Bütçeyi karakter ya da sözcük sayısıyla hesaplamak, Türkçe metinde ve modeller arasında sistemli bir hata üretir. Örnekteki tahmin yalnızca anlatım içindir. Bütçeyi kullanacağınız modelin tokenizer'ıyla sayın ve model değişince yeniden sayın.
:::

::: warning Cevap için yer bırakmamak
Bağlamı pencerenin tamamına göre doldurursanız modelin cevap yazacak yeri kalmaz ve cevap yarıda kesilir. Bütçeyi hesaplarken çıktı için ayırdığınız token sayısını (`max_tokens`) baştan düşün ([Bağlam uzunluğu](../10-large-language-models/context-length)).
:::

::: warning Birleştirirken kimlikleri kaybetmek
İki parçayı tek blokta birleştirip yalnızca ilk parçanın kimliğini tutarsanız, model ikinci parçadaki bir bilgiye atıf yaptığında kaynak yanlış görünür. Birleşik blok, içindeki bütün parçaların kimliklerini taşımalıdır.
:::

::: danger Tekilleştirme kuralı zehirleme için kullanılabilir
Tekilleştirme "puanı yüksek olan kopya kalır" kuralıyla çalışıyorsa, bir saldırgan resmi bir politikanın metnini herkesin yazabildiği bir wiki sayfasına kopyalayıp başlığını soruya daha çok benzeterek kendi kopyasının kalmasını sağlayabilir. Kopya bire bir aynıysa zarar yalnızca yanlış kaynak göstermektir. Ama tekilleştirme yakın kopyaları da birleştiriyorsa, saldırgan tek bir sayıyı değiştirir ("en az 10 gün" yerine "en az 1 gün") ve resmi metni bağlamdan atan şey sizin tekilleştirmeniz olur. Üç önlem alın. Kopyalar arasında seçimi puana değil kaynağın güven düzeyine göre yapın; güven düzeyini metinden değil, veri alımında kaynağa göre siz verin. Sorgu anında yalnızca bire bir kopyaları tekilleştirin; sayısı ya da sözcüğü farklı iki parçayı çelişki olarak ikisiyle birlikte bağlama koyun. Herkesin yazabildiği kaynakları veri alımında ayrı işaretleyin ([Belge tekilleştirme](./document-deduplication), [İstem enjeksiyonu](../15-prompt-engineering/prompt-injection)).
:::

::: danger Prompt'a iç bilgi koymak
Parçanın etiketine dosya yolunu, iç sistem kimliklerini, yetki gruplarını ya da imzalı indirme bağlantılarını yazmak, bunları modelin görebileceği ve cevaba taşıyabileceği yere koymak demektir. Kullanıcı modelden "kaynaklarını tam adresleriyle listele" isteyebilir; prompt'u ele geçirmeye yönelik saldırılar da prompt'taki her şeyi hedef alır ([Prompt sızıntısı](../15-prompt-engineering/prompt-leakage)). Modele yalnızca isteğe özel kısa numaralar ve okunur kaynak adları verin; gerçek adresler, kimlikler ve yetki bilgisi kodunuzdaki kaynak haritasında kalsın. Kullanıcıya gösterilecek bağlantıyı, cevap üretildikten sonra kod, haritadan ve kullanıcının yetkisine bakarak kursun. Böylece model bilmediği bir şeyi sızdıramaz.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Bağlamı birleştirme | context assembly | Aday parçaları prompt'a girecek tek bir bağlam bloğuna çevirmek. |
| Tekilleştirme | deduplication | Aynı metnin birden çok kopyasından yalnızca birini tutmak. |
| Komşu parça | adjacent chunk | Aynı belgede sırası art arda gelen parça. |
| Parça örtüşmesi | chunk overlap | Bir parçanın öncekinin sonunu da içermesi. |
| Kırpma | truncation | Bütçeye sığmayan metnin bir kısmını atmak. |
| Token bütçesi | token budget | Bağlam için ayrılan en fazla token sayısı. |
| Kaynak haritası | source map | Prompt'taki kimliklerin gerçek belgelere karşılığı; kodda tutulur. |
| Kaçış | escaping | Özel anlamlı karakterleri zararsız biçime çevirmek. |

## Özet

::: tip Özet
- Bağlamı birleştirme, puanlı aday listesini bağlam metnine, kaynak haritasına ve atılanlar listesine çevirir.
- Sorgu anında bire bir kopyaları atın. Hangi kopyanın kalacağına puanla değil kaynağın güven düzeyiyle karar verin. Farklı sayılar içeren benzer parçalar kopya değil, çelişkidir.
- Aynı belgenin art arda gelen parçalarını tek blokta birleştirin, örtüşen metni bir kez tutun, bloğa en yüksek puanı ve bütün parça kimliklerini verin.
- Blokları puan sırasıyla bütçeye ekleyin; sığmayanı cümle sınırında kırpın ya da atın. Bütçe bir üst sınırdır; ilgisiz bloklar cevabı kötüleştirebilir.
- Token'ları kullanacağınız modelin tokenizer'ıyla sayın. Aralık 2026 itibarıyla Anthropic'in sayma uç noktası ücretsiz ama hız sınırlıdır ve bir tahmin verir; Claude 4.7 ve sonraki modellerde aynı metin yaklaşık yüzde 30 daha fazla token tutar.
- Kimlikleri kod üretsin, metne kaçış uygulansın, gerçek adresler ve yetki bilgisi prompt'a girmesin. Atılan her parçayı gerekçesiyle kaydedin.
:::

## Kaynaklar

- [Anthropic belgeleri: Token counting](https://platform.claude.com/docs/en/build-with-claude/token-counting)
- [Anthropic belgeleri: Prompting best practices, Long context prompting](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [openai/tiktoken (GitHub)](https://github.com/openai/tiktoken)
- [Cuconasu ve arkadaşları (2024): The Power of Noise: Redefining Retrieval for RAG Systems (arXiv)](https://arxiv.org/abs/2401.14887)
