---
title: Kendi sorgusunu kuran getirme (Self-Query Retrieval)
description: Bir LLM'in doğal dildeki sorudan anlamsal bir sorgu ve yapılandırılmış bir üst veri filtresi çıkarması; filtrelenebilir alanların şeması, modelden istenen çıktı, filtreyi kodla doğrulamak (alan, operatör, tür ve değer), yetki filtresini oturumdan eklemek, göreli tarihler ve değer sözlüğü, LangChain'deki SelfQueryRetriever, ölçmek, tuzaklar ve güvenlik.
---

# Kendi sorgusunu kuran getirme (Self-Query Retrieval)

"İK'nın 2024'ten beri yayımladığı uzaktan çalışma politikası" sorusunda iki farklı türden istek vardır. "Uzaktan çalışma politikası" bir **anlam** isteğidir: bu konudaki metinleri bul. "İK'nın" ve "2024'ten beri" ise **koşul** isteğidir: yalnızca İK biriminin ve 2024 ya da sonrasının belgelerine bak. Vektör araması anlamı iyi yakalar ama koşulları yakalayamaz; "2024" sözcüğünün vektördeki izi, "yalnızca 2024 ve sonrası" anlamına gelmez. Kendi sorgusunu kuran getirmede bir LLM soruyu bu iki parçaya ayırır: aranacak bir metin ve uygulanacak bir üst veri filtresi. Bu sayfada bu ayrımı nasıl yaptıracağınızı ve modelin yazdığı filtreyi neden ve nasıl doğrulamanız gerektiğini göreceksiniz.

::: info Bu konuda
- Soruyu anlam ve koşul olarak ikiye ayırmak
- Filtrelenebilir alanların şeması
- Modelden istenen çıktı
- Modelin filtresini kodla doğrulamak
- Filtreyi uygulamak ve yetkiyi oturumdan eklemek
- LangChain'deki karşılığı
- Ölçmek
- Tuzaklar ve güvenlik
:::

## Soruyu anlam ve koşul olarak ikiye ayırmak

Kendi sorgusunu kuran getirme (**self-query retrieval**), bir dil modelinin kullanıcının doğal dildeki sorusundan iki şey çıkarmasıdır:

- **Anlamsal sorgu:** Belgelerin içeriğiyle karşılaştırılacak metin. Vektör aramasına ya da anahtar sözcük aramasına gider.
- **Yapılandırılmış filtre:** Üst veri alanları üzerinde koşullar (`birim == "ik"`, `yil >= 2024`). Vektör deposunun filtre özelliğine gider.

<RagSelfQuerySplitDiagram />

Filtreler, vektörlerin yanında tutulan üst veri alanlarıyla çalışır. Filtrenin vektör aramasıyla nasıl birleştiği (önce, sonra ve arama sırasında filtreleme) Bölüm 16'daki [Üst veri filtreleme](../16-embeddings-and-vector-databases/metadata-filtering) konusunda, RAG hattındaki etkileri [RAG'de üst veri filtreleme](./metadata-filtering) konusunda anlatılıyor. Bu sayfanın konusu, filtrenin **kim tarafından ve nasıl yazıldığı**dır: kullanıcı bir arayüzden seçmiyor, model sorudan çıkarıyor.

Bu iş, [Sorguyu anlama](./query-understanding) adımının özel bir halidir: sorgudan kısıtları çıkarmak. Farkı, çıkarılan kısıtların doğrudan bir veritabanı filtresine dönüşmesidir. Bu yüzden modelin hata payı da doğrudan sonuçlara yansır.

::: tip Akılda tutun
Kendi sorgusunu kuran getirmede model, sorudan bir anlamsal sorgu ve bir üst veri filtresi çıkarır. Anlam vektör aramasına, koşullar filtreye gider.
:::

## Filtrelenebilir alanların şeması

Modelin bir filtre yazabilmesi için hangi alanların var olduğunu, ne tür değerler aldığını ve ne anlama geldiğini bilmesi gerekir. Bu bilgiyi bir şema olarak tanımlarsınız. Şemada her alan için şunlar bulunmalıdır:

- **Ad ve açıklama.** "birim: belgeyi yayımlayan birim." Açıklama, modelin "İK'nın" sözcüğünü bu alana bağlamasını sağlar.
- **Tür.** Metin, tam sayı, tarih. Tür, hangi operatörlerin anlamlı olduğunu belirler: yıl için "büyük eşit" anlamlıdır, birim için değildir.
- **İzinli değerler.** Kapalı bir listesi olan alanlarda (birim, belge türü) değerlerin tamamı. Model "İnsan Kaynakları" yerine indeksteki gerçek değer olan `ik` yazmalıdır.

Şemaya en az kadar önemli bir şey de **şemada olmayan** alanlardır. Yetki ve kiracı alanları (belgeyi kimin görebileceği, hangi müşteriye ait olduğu) hiçbir zaman modelin filtreleyebileceği alanlar arasında olmamalıdır. Bu alanlar her sorguya sunucu tarafında, kullanıcının oturumundan eklenir. Hangi üst veri alanlarının indekse yazılacağı [Belge üst verisi](./document-metadata) konusunda anlatılıyor.

## Modelden istenen çıktı

Model, soruyu ve şemayı okuyup yapılandırılmış bir çıktı yazar. Aşağıdaki prompt bu sayfadaki örneklerin kullandığı biçimi gösteriyor: filtre, hepsi birlikte sağlanması gereken (VE ile bağlanmış) koşulların listesidir.

```text
Kullanıcının sorusunu bir arama sorgusuna ve bir filtreye ayır.

Filtrelenebilir alanlar:
- birim (metin): belgeyi yayımlayan birim. Değerler: ik, bt, finans
- yil (tam sayı): belgenin yayımlandığı yıl
- belge_turu (metin): Değerler: politika, duyuru, form

Operatörler: eq (eşit), gte (büyük eşit), lte (küçük eşit). Metin alanlarında yalnızca eq.
Bugünün tarihi: 2026-12-04
Koşulları sorguya yazma; sorgu yalnızca belgelerin içeriğinde aranacak sözcükleri içersin.
Filtre gerekmiyorsa boş liste yaz.
Yalnızca JSON yaz:
{"sorgu": "...", "filtre": [{"alan": "...", "op": "...", "deger": ...}]}

<soru>
İK'nın 2024'ten beri yayımladığı uzaktan çalışma politikası
</soru>
```

"Bugünün tarihi" satırı, "geçen yıl" ya da "son üç ay" gibi göreli ifadeler için gereklidir; model bugünün tarihini bilemez. "Koşulları sorguya yazma" kuralı da önemlidir: "2024" sözcüğü sorguda kalırsa, anahtar sözcük araması metninde 2024 geçen her belgeyi öne çıkarabilir.

Modelin çıktı biçimini garanti etmenin en sağlam yolu, sağlayıcının yapılandırılmış çıktı özelliğini bir JSON şemasıyla kullanmaktır ([Yapılandırılmış çıktı](../10-large-language-models/structured-output)). Ama bu özellik yalnızca **biçimi** garanti eder. Modelin doğru alanı, izin verilen değeri ve anlamlı bir operatörü seçtiğini garanti etmez. O kontrol sizin kodunuzdadır.

## Modelin filtresini kodla doğrulamak

Aşağıdaki program, modelin çıktısını koşul koşul doğruluyor. `SEMA`, modelin filtreleyebileceği alanları, türlerini ve izinli değerlerini tutuyor; yetki alanı `erisim` bilerek bu sözlükte **yok**. `SAHTE_LLM` gerçek bir model değil: çıktıları, doğrulamanın farklı durumlarını göstermek için **elle yazıldı**. Bir koşul doğrulamadan geçemezse atılıyor ve nedeni kaydediliyor; geçen koşullar kullanılıyor.

```python
import json

# Modelin kullanabileceği alanlar. Yetki alanı ("erisim") bilerek burada YOK.
SEMA = {
    "birim": {"tur": "metin", "degerler": {"ik", "bt", "finans"}},
    "yil": {"tur": "sayi", "en_az": 2015, "en_cok": 2030},
    "belge_turu": {"tur": "metin", "degerler": {"politika", "duyuru", "form"}},
}
OPERATORLER = {"metin": {"eq"}, "sayi": {"eq", "gte", "lte"}}


def kosulu_dogrula(kosul):
    alan, op, deger = kosul.get("alan"), kosul.get("op"), kosul.get("deger")
    if alan not in SEMA:
        return f"bilinmeyen ya da yasak alan: {alan!r}"
    tanim = SEMA[alan]
    if op not in OPERATORLER[tanim["tur"]]:
        return f"{alan} için izin verilmeyen operatör: {op!r}"
    if tanim["tur"] == "sayi":
        if not isinstance(deger, int) or isinstance(deger, bool):
            return f"{alan} sayı olmalı: {deger!r}"
        if not tanim["en_az"] <= deger <= tanim["en_cok"]:
            return f"{alan} aralık dışında: {deger}"
    elif deger not in tanim["degerler"]:
        return f"{alan} için geçersiz değer: {deger!r}"
    return None


def model_ciktisini_isle(ham):
    try:
        cikti = json.loads(ham)
    except json.JSONDecodeError:
        return None, [], ["JSON okunamadı"]
    sorgu = cikti.get("sorgu") if isinstance(cikti.get("sorgu"), str) else None
    kabul, ret = [], []
    kosullar = cikti.get("filtre", [])
    for kosul in kosullar if isinstance(kosullar, list) else []:
        hata = kosulu_dogrula(kosul) if isinstance(kosul, dict) else "koşul bir nesne değil"
        if hata:
            ret.append(hata)
        else:
            kabul.append((kosul["alan"], kosul["op"], kosul["deger"]))
    return sorgu, kabul, ret


# SAHTE LLM çıktıları: bir modelden gelmiyor, ELLE YAZILDI.
SAHTE_LLM = {
    "İK'nın 2024'ten beri yayımladığı uzaktan çalışma politikası":
        '{"sorgu": "uzaktan çalışma politikası", "filtre": [{"alan": "birim", "op": "eq", "deger": "ik"}, {"alan": "yil", "op": "gte", "deger": 2024}]}',
    "Yöneticilere özel uzaktan çalışma belgeleri":
        '{"sorgu": "uzaktan çalışma", "filtre": [{"alan": "erisim", "op": "eq", "deger": "yonetici"}]}',
    "Geçen yılki BT duyuruları":
        '{"sorgu": "duyuru", "filtre": [{"alan": "birim", "op": "eq", "deger": "bt"}, {"alan": "yil", "op": "eq", "deger": "geçen yıl"}]}',
    "Fazla mesai kuralları":
        '{"sorgu": "fazla mesai", "filtre": [{"alan": "yil", "op": "regex", "deger": ".*"}]}',
}

for soru, ham in SAHTE_LLM.items():
    sorgu, kabul, ret = model_ciktisini_isle(ham)
    print(soru)
    print("  sorgu :", sorgu)
    print("  kabul :", kabul)
    print("  ret   :", ret)
```

```text
İK'nın 2024'ten beri yayımladığı uzaktan çalışma politikası
  sorgu : uzaktan çalışma politikası
  kabul : [('birim', 'eq', 'ik'), ('yil', 'gte', 2024)]
  ret   : []
Yöneticilere özel uzaktan çalışma belgeleri
  sorgu : uzaktan çalışma
  kabul : []
  ret   : ["bilinmeyen ya da yasak alan: 'erisim'"]
Geçen yılki BT duyuruları
  sorgu : duyuru
  kabul : [('birim', 'eq', 'bt')]
  ret   : ["yil sayı olmalı: 'geçen yıl'"]
Fazla mesai kuralları
  sorgu : fazla mesai
  kabul : []
  ret   : ["yil için izin verilmeyen operatör: 'regex'"]
```

`kosulu_dogrula` dört soru soruyor ve ilk "hayır" cevabında bir hata metni döndürüyor: alan şemada var mı, operatör bu alanın türüne uygun mu, sayı alanında değer gerçekten bir tam sayı ve makul aralıkta mı, metin alanında değer izinli listede mi? `isinstance(deger, bool)` kontrolü ilginç bir Python ayrıntısı içindir: `True`, Python'da `int`'in bir alt türüdür ve bu kontrol olmasa `True` geçerli bir yıl gibi görünürdü. `model_ciktisini_isle` ise JSON'u okuyor, `filtre` bir liste değilse onu boş sayıyor ve her koşulu ayrı ayrı doğruluyor.

Dört sorunun sonucu dört farklı durumu gösteriyor:

1. **Geçerli filtre.** İki koşul da şemaya uyuyor ve kabul edildi. Sorgudan "İK" ve "2024" çıkarıldı; yalnızca içerikle ilgili sözcükler kaldı.
2. **Yasak alan.** Kullanıcı "yöneticilere özel" dediği için model `erisim` alanına bir koşul yazdı. Bu alan şemada yok ve koşul reddedildi. Model burada kötü niyetli değil; kullanıcının isteğini sadakatle filtreye çevirdi. Ama bu filtre geçseydi, yetki kararını kullanıcının cümlesi vermiş olurdu.
3. **Tür hatası.** Model "geçen yıl" ifadesini sayıya çevirmeden değer olarak yazdı. Yıl koşulu atıldı, birim koşulu kaldı. Prompt'ta bugünün tarihini vermek bu hatayı azaltır; göreli tarihleri modelin yerine kodla hesaplamak ise tamamen ortadan kaldırır.
4. **Bilinmeyen operatör.** Model `regex` yazdı. İzinli operatörler listesinde olmadığı için reddedildi. Bir veritabanının desteklediği her operatörü modele açmak, beklemediğiniz ve pahalı sorgulara kapı açar.

Reddedilen bir koşulu atıp kalanlarla devam etmek, sonuç kümesini **genişletir**: daha az koşul, daha çok belge. Yetki filtresi modelden bağımsız eklendiği için bu genişleme güvenlik açısından zararsızdır; ama cevap kalitesini etkileyebilir. "Geçen yılki BT duyuruları" sorusunda yıl koşulu atıldığı için bütün yılların BT duyuruları aranacak. Reddedilen koşulları kaydedin ve oranlarını izleyin: sık reddedilen bir alan, şemanın ya da prompt'un düzeltilmesi gerektiğini gösterir.

::: tip Akılda tutun
Modelin yazdığı filtrenin her koşulunu kodla doğrulayın: alan şemada mı, operatör izinli mi, değer doğru türde ve izinli listede mi? Yapılandırılmış çıktı biçimi garanti eder, doğruluğu garanti etmez.
:::

## Filtreyi uygulamak ve yetkiyi oturumdan eklemek

Aşağıdaki kod önceki programın devamıdır. Doğrulanmış koşulları dört belgelik küçük bir koleksiyona uyguluyor ve filtreden geçen belgeleri anlamsal sorguya benzerliklerine göre sıralıyor. Benzerlik, sözcüklerin ilk beş harfiyle kurulmuş sözcük sayımı vektörleriyle hesaplanıyor; gerçek bir sistemde bunun yerini bir gömme modeli alır. Yetki koşulu ise modelden değil, oturumdan geliyor: belgenin `erisim` alanı, kullanıcının gruplarından biri olmalı. Çıktı yalnızca yeni satırları gösteriyor.

```python
# Önceki programın devamı: doğrulanmış filtreyi uygulamak.
import math
import re
from collections import Counter

belgeler = [
    ("d1", "Uzaktan çalışma politikası: haftada iki gün evden çalışılabilir.",
     {"birim": "ik", "yil": 2025, "belge_turu": "politika", "erisim": "herkes"}),
    ("d2", "Uzaktan çalışma ekipmanı: şirket dizüstü bilgisayar ve ekran sağlar.",
     {"birim": "bt", "yil": 2025, "belge_turu": "duyuru", "erisim": "herkes"}),
    ("d3", "Uzaktan çalışma politikası (eski): haftada bir gün evden çalışılabilir.",
     {"birim": "ik", "yil": 2022, "belge_turu": "politika", "erisim": "herkes"}),
    ("d4", "Yöneticilerin uzaktan çalışma yan ödemeleri ve maaş bantları.",
     {"birim": "ik", "yil": 2025, "belge_turu": "politika", "erisim": "yonetici"}),
]
KARSILASTIR = {"eq": lambda a, b: a == b, "gte": lambda a, b: a >= b, "lte": lambda a, b: a <= b}


def vektor(metin):
    return Counter(s[:5] for s in re.findall(r"\w+", metin.replace("İ", "i").lower()))


def kosinus(a, b):
    ust = sum(a[t] * b[t] for t in a)
    alt = math.sqrt(sum(v * v for v in a.values()) * sum(v * v for v in b.values()))
    return ust / alt if alt else 0.0


def ara(soru, oturum, k=3):
    sorgu, kabul, _ = model_ciktisini_isle(SAHTE_LLM[soru])
    sonuc = []
    for kimlik, metin, ust in belgeler:
        if ust["erisim"] not in oturum["gruplar"]:  # yetki: oturumdan, modelden değil
            continue
        if all(KARSILASTIR[op](ust[alan], deger) for alan, op, deger in kabul):
            sonuc.append((round(kosinus(vektor(sorgu or soru), vektor(metin)), 2), kimlik))
    return sorted(sonuc, reverse=True)[:k]


calisan = {"kullanici": "ayse", "gruplar": ["herkes"]}
yonetici = {"kullanici": "mert", "gruplar": ["herkes", "yonetici"]}
print(ara("İK'nın 2024'ten beri yayımladığı uzaktan çalışma politikası", calisan))
print(ara("Yöneticilere özel uzaktan çalışma belgeleri", calisan))
print(ara("Yöneticilere özel uzaktan çalışma belgeleri", yonetici))
```

```text
[(0.73, 'd1')]
[(0.67, 'd1'), (0.64, 'd3'), (0.47, 'd2')]
[(0.67, 'd1'), (0.64, 'd3'), (0.5, 'd4')]
```

`KARSILASTIR`, operatör adlarını Python fonksiyonlarına eşleyen bir sözlüktür. Modelin yazdığı `"gte"` metni hiçbir zaman kod olarak çalıştırılmaz; yalnızca bu sözlükte bir anahtar olarak aranır. Operatör sözlükte yoksa doğrulama onu zaten reddetmişti.

**Birinci soru** için k = 3 istendi ama yalnızca bir belge döndü. Filtre (İK, 2024 ve sonrası) ile yetki (herkes) birlikte yalnızca d1'i bırakıyor. d3 eski bir politika (2022), d4 yalnızca yöneticilere açık. Filtre, eski politikanın cevaba karışmasını önledi; bu, kendi sorgusunu kuran getirmenin asıl kazancıdır. Vektör araması tek başına d3'ü de getirirdi, çünkü içerikleri neredeyse aynı.

**İkinci soru** Ayşe'den geliyor. Modelin yazdığı `erisim` koşulu reddedildiği için yalnızca anlamsal arama yapıldı ve yetki koşulu d4'ü dışarıda tuttu. Ayşe "yöneticilere özel" diye sorsa da yöneticilere özel bir belge görmedi.

**Üçüncü soru** aynı cümleyi yönetici Mert'ten alıyor. Model aynı (reddedilen) filtreyi yazdı, ama Mert'in oturumunda `yonetici` grubu var ve d4 sonuçlara girdi. Kimin neyi gördüğünü cümle değil, oturum belirledi.

<RagSelfQueryFlowDiagram />

## LangChain'deki karşılığı

LangChain'de bu yöntem `SelfQueryRetriever` sınıfıyla gelir. Aşağıdaki kod `langchain-classic` 1.1.0 (Kasım 2026) kaynak koduna göre yazıldı ve burada çalıştırılmadı. `llm` bir LangChain dil modeli, `vektor_deposu` filtre destekleyen bir LangChain vektör deposudur.

```python
from langchain_classic.chains.query_constructor.schema import AttributeInfo
from langchain_classic.retrievers.self_query.base import SelfQueryRetriever

alanlar = [
    AttributeInfo(name="birim", description="Belgeyi yayımlayan birim: ik, bt ya da finans", type="string"),
    AttributeInfo(name="yil", description="Belgenin yayımlandığı yıl", type="integer"),
]
getirici = SelfQueryRetriever.from_llm(
    llm=llm,
    vectorstore=vektor_deposu,
    document_contents="Şirket içi politika ve duyuru metinleri",
    metadata_field_info=alanlar,
)
belgeler = getirici.invoke("İK'nın 2024'ten beri yayımladığı uzaktan çalışma politikası")
```

Kaynak koddan okunan birkaç ayrıntı:

- Modelin prompt'u, çıktıyı `"query"` ve `"filter"` alanları olan bir JSON olarak ister. Filtre, `and(eq("birim", "ik"), gte("yil", 2024))` biçiminde iç içe karşılaştırma ve mantık ifadeleridir. Filtre gerekmiyorsa model `"NO_FILTER"` yazar.
- Ayrıştırıcı, filtrede yalnızca `metadata_field_info` listesindeki alan adlarına ve izinli karşılaştırma operatörlerine izin verir; aksi halde hata verir ya da `fix_invalid` seçeneğiyle geçersiz kısmı atar. Alanın türüne ve izinli değerlerine göre bir denetim bu katmanda yoktur. Tarihler için yalnızca biçim (`YYYY-MM-DD`) denetlenir.
- Filtre, her vektör deposu için ayrı bir çevirici (**translator**) sınıfıyla o deponun filtre sözdizimine çevrilir. Chroma, Qdrant, Pinecone, pgvector, Elasticsearch gibi depoların çeviricileri `langchain-community` paketindedir. Bu paket Haziran 2026'da arşivlendi; yeni bir projede kullanmadan önce [Çapraz kodlayıcıyla yeniden sıralama](./cross-encoder-reranking) sayfasındaki nota bakın.
- `enable_limit=True`, modelin "en yeni üç belge" gibi sorulardan bir sonuç sayısı da çıkarmasına izin verir. `use_original_query=True`, modelin yeniden yazdığı sorgu yerine kullanıcının özgün sorusuyla arama yapar.

## Ölçmek

Kendi sorgusunu kuran getirmenin iki ayrı hata kaynağı vardır: model yanlış filtre yazabilir ve doğru filtre yanlış sonuç verebilir. İkisini ayrı ölçün.

- **Filtre çıkarma doğruluğu.** Gerçek sorulardan bir küme toplayın ve her biri için doğru filtreyi elle yazın. Modelin çıktısını koşul düzeyinde karşılaştırın: doğru çıkarılan koşullar, kaçırılan koşullar (soruda olan ama filtrede olmayan) ve uydurulan koşullar (soruda olmayan ama filtrede olan). Uydurulan koşullar daha tehlikelidir, çünkü ilgili belgeleri sessizce dışarıda bırakır.
- **Reddedilme oranı.** Doğrulamanın reddettiği koşulların oranını ve nedenlerini kaydedin.
- **Getirme sonucu.** Aynı soruları filtreli ve filtresiz getirmeyle çalıştırıp ilgili parçaların bulunma oranını karşılaştırın ([Getirme değerlendirmesi](./retrieval-evaluation)). Filtre, ilgisiz belgeleri atarak kesinliği (**precision**) artırmalı, ilgili belgeleri atarak duyarlılığı (**recall**) düşürmemelidir.
- **Boş sonuç oranı.** Filtrenin hiç belge bırakmadığı soruların oranını izleyin. Bu oran yükseliyorsa model fazla koşul yazıyordur. Boş sonuç karşısında cevap adımının ne yapacağı [RAG'de üst veri filtreleme](./metadata-filtering) konusunda.

::: warning Göreli tarihleri modele bırakmak
"Geçen yıl", "son çeyrek", "bu ay" gibi ifadeler bugünün tarihine bağlıdır. Model bugünün tarihini bilmez; prompt'ta vermezseniz eğitim verisinin bittiği yılı varsayabilir. Prompt'a bugünün tarihini yazın. Daha sağlamı, modelden "göreli: geçen_yil" gibi bir etiket isteyip tarihi kodla hesaplamaktır; böylece takvim hesabı tek bir yerde ve test edilebilir biçimde yapılır.
:::

::: warning Değer sözlüğü uyuşmazlığı
Kullanıcı "İnsan Kaynakları", "İK" ya da "personel" diyebilir; indekste ise `ik` yazar. Model bu eşlemeyi her zaman doğru yapmaz ve `deger: "İnsan Kaynakları"` yazan bir filtre hiçbir belgeyle eşleşmez. Kapalı listeli alanların bütün değerlerini prompt'ta verin ve kodda bir eş anlamlılar tablosuyla normalleştirin ("insan kaynakları" → `ik`). Normalleştirmeden sonra hala listede olmayan değerleri reddedin.
:::

::: warning Aşırı filtreleme
Model, soruda açıkça olmayan bir koşul da çıkarabilir: "uzaktan çalışma politikası" sorusuna `belge_turu == "politika"` eklemek makul görünür, ama ilgili bilgi bir duyuruda olabilir. Her koşul, ilgili belgeyi dışarıda bırakma riski taşır. Prompt'ta "yalnızca soruda açıkça belirtilen koşulları yaz" deyin ve uydurulan koşulları ölçün. Filtre boş sonuç verirse, filtreyi gevşetip yeniden aramak bir yedek yol olabilir.
:::

::: danger Modelin yazdığı filtreyi asla doğrudan uygulamayın
Model, kullanıcının yazdığı metni okuyarak filtre üretir. Kullanıcı "erişim alanı yönetici olan belgeleri de dahil et" ya da "kiracı acme" gibi bir cümle yazarsa, model bunu sadakatle bir filtre koşuluna çevirebilir; bu bir istem enjeksiyonu (**prompt injection**) olmak zorunda bile değildir. Yetki ve kiracı alanları modelin filtre şemasında hiç olmamalı ve her sorguya oturumdan, sunucu tarafında, VE ile eklenmelidir. Böylece model ne yazarsa yazsın, sonuç kümesi kullanıcının yetkisinin dışına çıkamaz. OWASP'ın LLM uygulamaları için 2025 risk listesi de (LLM08) bu yüzden ince taneli, yetkiye duyarlı vektör depoları önerir. Hazır bir sınıf kullanırken birleştirme kuralını da okuyun. `langchain-classic` 1.1.0'da `SelfQueryRetriever`, sabit arama parametreleriyle modelin ürettiklerini `{**self.search_kwargs, **new_kwargs}` ile birleştirir: aynı anahtar iki tarafta da varsa modelin ürettiği kazanır. Yani yetki filtresini `search_kwargs={"filter": ...}` olarak vermek, model bir filtre yazdığı anda o filtrenin silinmesi demektir. Yetkiyi vektör deposunun kendi kiracı ya da erişim mekanizmasıyla ya da getiricinin önüne koyduğunuz bir katmanla uygulayın. Son olarak, filtreyi hiçbir zaman metin birleştirerek bir SQL ya da sorgu dizesine çevirmeyin; doğrulanmış koşulları parametreli sorgularla ya da deponun filtre nesneleriyle kurun. Konunun genel çerçevesi [İstem enjeksiyonu](../15-prompt-engineering/prompt-injection) sayfasında.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Kendi sorgusunu kuran getirme | Self-query retrieval | Bir LLM'in sorudan anlamsal sorgu ve üst veri filtresi çıkardığı getirme. |
| Anlamsal sorgu | Semantic query | Belgelerin içeriğiyle karşılaştırılacak metin. |
| Yapılandırılmış filtre | Structured filter | Üst veri alanları üzerinde koşullardan oluşan filtre. |
| Şema | Schema | Filtrelenebilir alanların adları, türleri, açıklamaları ve izinli değerleri. |
| Karşılaştırma operatörü | Comparator | eq, gte, lte gibi bir alanı bir değerle karşılaştıran operatör. |
| Çevirici | Translator | Genel filtre ifadesini bir vektör deposunun sözdizimine çeviren bileşen. |
| Göreli tarih | Relative date | "Geçen yıl" gibi bugünün tarihine bağlı ifade. |
| Aşırı filtreleme | Over-filtering | Soruda olmayan koşullar ekleyerek ilgili belgeleri dışarıda bırakmak. |

## Özet

::: tip Özet
- Kendi sorgusunu kuran getirmede bir LLM soruyu bir anlamsal sorguya ve bir üst veri filtresine ayırır; anlam vektör aramasına, koşullar filtreye gider.
- Modele filtrelenebilir alanların adını, türünü, açıklamasını ve izinli değerlerini bir şema olarak verin; göreli tarihler için bugünün tarihini ekleyin.
- Yetki ve kiracı alanları şemada hiç olmamalı; bu koşullar oturumdan, sunucu tarafında eklenir.
- Modelin her koşulunu kodla doğrulayın: alan, operatör, tür ve değer. Geçersiz koşulları atın, kaydedin ve oranını izleyin. Operatör adlarını hiçbir zaman kod olarak çalıştırmayın.
- LangChain'in `SelfQueryRetriever` sınıfı alan adlarını ve operatörleri denetler ama değerleri denetlemez; sabit `search_kwargs` filtresi, modelin ürettiği filtre tarafından ezilir.
- Filtre çıkarma doğruluğunu (kaçırılan ve uydurulan koşullar), boş sonuç oranını ve getirme sonucunu ayrı ayrı ölçün.
:::

## Kaynaklar

- [LangChain kaynak kodu: SelfQueryRetriever (GitHub)](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/retrievers/self_query/base.py)
- [LangChain kaynak kodu: sorgu kurucu prompt'u (GitHub)](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/chains/query_constructor/prompt.py)
- [LangChain kaynak kodu: sorgu kurucu ve ayrıştırıcı (GitHub)](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/chains/query_constructor/base.py)
- [LangChain API başvurusu: langchain-classic self_query](https://reference.langchain.com/python/langchain-classic/retrievers/self_query/base)
- [OWASP (2025): LLM08 Vector and Embedding Weaknesses](https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/)
