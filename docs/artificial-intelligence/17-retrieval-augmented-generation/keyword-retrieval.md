---
title: Anahtar sözcükle getirme (Keyword Retrieval)
description: Anahtar sözcükle getirmenin RAG'deki görevleri (tam yazımlı dizgeleri bulmak, bağlamı süzmek, hibrit hattın bir kolu olmak), Türkçe eklere karşı ham terim, ilk 5 karakter ve karakter 3-gram çözümleyicilerinin aynı sorularda karşılaştırılması ve Türkçe bilgi erişimi bulguları (Can ve arkadaşları 2006, 2008), kod ve numara yazımlarını tek biçime getirmek, ifade araması ve kodla zorunlu süzme, LLM'in yazdığı anahtar sözcük sorguları, ölçmek, tuzaklar ve sorgu sözdizimi enjeksiyonu.
---

# Anahtar sözcükle getirme (Keyword Retrieval)

Bir kullanıcı RAG asistanına "Faturalarımı nereye yüklemeliyim?" diye soruyor; belgede "faturaları" yazıyor. Bir başkası "E4021 ne demek?" diye soruyor; belgede "E-4021" yazıyor. İnsan için aynı sözcükler, ham bir anahtar sözcük araması için farklı dizgelerdir. Bu sayfa, anahtar sözcükle getirmenin RAG'deki görevlerini ve asıl zor kısmını ele alıyor: neyin "eşleşme" sayılacağına karar vermek. Türkçe ekler, kod yazımları, tam ifade araması ve LLM'in kendi yazdığı anahtar sözcük sorguları bu kararın farklı yüzleridir.

::: info Bu konuda
- Kısa hatırlatma: tam metin araması ve çözümleyici
- RAG'de anahtar sözcük aramasının üç görevi
- Türkçe ekler: üç çözümleyiciyi aynı sorularda denemek
- Kodlar ve numaralar: yazımları tek biçime getirmek
- Tam eşleşme: ifade araması ve kodla süzme
- LLM'in yazdığı anahtar sözcük sorguları
- Ölçmek, tuzaklar ve güvenlik
:::

## Kısa hatırlatma

Anahtar sözcük araması (**keyword search**), sorgudaki terimlerin belgede geçip geçmediğine bakar. Arama motorları bunun için metni bir çözümleyiciden (**analyzer**) geçirir: sözcüklere ayırma, küçük harfe çevirme, boş sözcükleri atma, kök bulma. Çıkan terimler bir ters indekse yazılır. Sorgu da aynı çözümleyiciden geçer ve yalnızca aynı biçime inen terimler eşleşir. Eşleşen belgeler genellikle BM25 ile sıralanır. Analiz hattı, Türkçedeki İ/ı tuzağı, ters indeks, ifade ve önek sorguları [Tam metin araması](../16-embeddings-and-vector-databases/full-text-search) konusunda; sıralama [BM25 sıralama fonksiyonu](../16-embeddings-and-vector-databases/bm25) konusunda anlatıldı. Bir önceki sayfa, [RAG'de seyrek getirme](./sparse-retrieval), BM25'in RAG'de hangi soruları kurtardığını ölçtü ve iki zayıflık buldu: eş anlamlılar ve Türkçe ekler. Bu sayfa ikincisiyle başlıyor.

## RAG'de anahtar sözcük aramasının üç görevi

Bir RAG hattında anahtar sözcük araması üç farklı iş yapabilir:

1. **Bağımsız bir getirici olmak.** Hibrit getirmenin seyrek kolu budur ([Hibrit getirme](./hybrid-retrieval)). Burada amaç duyarlılıktır: ilgili parçayı aday listesine sokmak.
2. **Bağlamı süzmek.** Soru bir kod, bir madde numarası ya da tırnak içinde bir ifade içeriyorsa, o dizgeyi içermeyen adaylar bağlama alınmaz. Burada amaç kesinliktir: benzer ama yanlış parçaların modelin dikkatini dağıtmasını önlemek.
3. **Bir aracın arama fonksiyonu olmak.** Ajan tabanlı RAG'de model, `ara("E-4021")` gibi bir aracı kendisi çağırır ve sorguyu kendisi yazar ([Ajan tabanlı RAG](./agentic-rag)). Burada amaç, modelin yazdığı kısa ve kesin sorguya doğru sonucu döndürmektir.

Üç görevin ortak sorunu aynıdır: indeksteki terimler ile sorgudaki terimler aynı biçime inmezse hiçbiri çalışmaz.

## Türkçe ekler: üç çözümleyiciyi aynı sorularda denemek

Türkçe sondan eklemeli bir dildir. "fatura" sözcüğü bir RAG sorusunda "faturalarımı", "faturamın", "faturalarda" olarak gelebilir. Ham terimlerle çalışan bir indeks bunların hiçbirini belgedeki "faturaları" ile eşleştirmez. Üç yaygın çözümü aynı koleksiyonda deneyelim:

- **Ham:** Sözcükler olduğu gibi kalır (yalnızca Türkçe küçük harfe çevrilir).
- **Önek-5:** Her sözcüğün yalnızca ilk 5 karakteri tutulur. "faturalarımı" ve "faturaları" ikisi de "fatur" olur. Ekler sözcüğün sonuna geldiği için kaba ama hızlı bir kök bulmadır.
- **3-gram:** Her sözcük, art arda gelen 3 karakterlik parçalara bölünür ("fat", "atu", "tur", ...). Ortak kökü olan sözcükler birçok ortak parça paylaşır.

Aşağıdaki kod, önceki sayfaların on iki parçalık koleksiyonunu üç çözümleyiciyle ayrı ayrı indeksliyor. BM25 fonksiyonu öncekiyle aynı, tek fark çözümleyicinin parametre olması. İlk beş soru ekli sözcüklerle soruluyor; son iki sorunun cevabı bilgi tabanında yok. Tablo, doğru parçanın birinci mi geldiğini ("1."), ilk üçte mi olduğunu ("ilk3") ya da hiç gelmediğini ("yok") gösteriyor; cevapsız sorularda ise liste boş mu ("boş"), yoksa bir parça mı geldi.

```python
import math
import re
from collections import Counter

parcalar = {
    "izin#1": "Yıllık izin hakkı, kıdemi bir ile beş yıl arasında olan çalışanlar için yılda 14 iş günüdür.",
    "izin#2": "Kıdemi beş yıldan fazla, on beş yıldan az olan çalışanlar yılda 20 iş günü yıllık izin kullanır.",
    "izin#3": "İzin talepleri, izin başlangıcından en az iki hafta önce yöneticiye iletilmelidir.",
    "seyahat#1": "Yurt içi seyahatlerde otel ve ulaşım faturaları 30 gün içinde masraf sistemine yüklenir.",
    "seyahat#2": "Yurt dışı seyahatlerde günlük harcırah 50 avrodur.",
    "vpn#1": "VPN bağlantısında E-4012 hatası alırsanız istemciyi kapatıp yeniden başlatın.",
    "vpn#2": "E-4021 hatası parolanızın süresinin dolduğunu gösterir; parolanızı portaldan yenileyin.",
    "parola#1": "Parolalar 90 günde bir değiştirilmeli ve en az 12 karakter olmalıdır.",
    "uzaktan#1": "Uzaktan çalışma haftada en fazla iki gündür ve ekip liderinin onayını gerektirir.",
    "ekip#1": "Altyapı ekibinin yöneticisi Selin Aydın, veri ekibinin yöneticisi Murat Demir'dir.",
    "nobet#1": "Altyapı ekibi hafta sonu nöbetini cumartesi günleri tutar.",
    "egitim#1": "Eğitim bütçesi kişi başı yılda 10.000 TL'dir; konferans ücretleri bu bütçeden karşılanır.",
}


def tr_kucuk(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


def sozcukler(metin):
    return re.findall(r"\w+", tr_kucuk(metin))


cozumleyiciler = {
    "ham": lambda metin: sozcukler(metin),
    "önek-5": lambda metin: [s[:5] for s in sozcukler(metin)],
    "3-gram": lambda metin: [s[i:i + 3] for s in sozcukler(metin) for i in range(max(1, len(s) - 2))],
}


def bm25_indeksi(parcalar, cozumle, k1=1.2, b=0.75):
    terimler = {kimlik: cozumle(metin) for kimlik, metin in parcalar.items()}
    N = len(terimler)
    ort = sum(len(t) for t in terimler.values()) / N
    df = Counter()
    for t in terimler.values():
        df.update(set(t))

    def ara(sorgu, k=3):
        sorgu_terimleri = cozumle(sorgu)
        puanlar = []
        for kimlik, t in terimler.items():
            sayac = Counter(t)
            carpan = 1 - b + b * len(t) / ort
            puan = sum(math.log(1 + (N - df[q] + 0.5) / (df[q] + 0.5)) * sayac[q] * (k1 + 1)
                       / (sayac[q] + k1 * carpan) for q in sorgu_terimleri if sayac[q])
            if puan > 0:
                puanlar.append((puan, kimlik))
        puanlar.sort(key=lambda x: (-x[0], x[1]))
        return [kimlik for _, kimlik in puanlar[:k]]

    return ara


ekli_sorular = [
    ("Faturalarımı nereye yüklemeliyim?", "seyahat#1"),
    ("Nöbeti hangi gün tutuyorlar?", "nobet#1"),
    ("Parolamın süresi dolmuş, ne yapmalıyım?", "vpn#2"),
    ("Konferansa katılımı hangi bütçe karşılıyor?", "egitim#1"),
    ("İzin talebimi kime iletmeliyim?", "izin#3"),
    ("Otoparka kaçta girebilirim?", None),
    ("İletişim numaram nerede yazıyor?", None),
]

print(f"{'':7}", "  ".join(f"{b:9}" for b in ["fatura", "nöbet", "parola", "konferans", "talep", "otopark", "iletişim"]))
for ad, cozumle in cozumleyiciler.items():
    ara = bm25_indeksi(parcalar, cozumle)
    satir = []
    for soru, altin in ekli_sorular:
        sonuc = ara(soru)
        if altin is None:
            satir.append("boş" if not sonuc else sonuc[0])
        else:
            satir.append("1." if sonuc[:1] == [altin] else ("ilk3" if altin in sonuc else "yok"))
    print(f"{ad:7}", "  ".join(f"{s:9}" for s in satir))
```

```text
        fatura     nöbet      parola     konferans  talep      otopark    iletişim
ham     yok        yok        yok        yok        1.         boş        boş
önek-5  1.         1.         1.         1.         1.         boş        izin#3
3-gram  1.         1.         1.         1.         1.         parola#1   nobet#1
```

`cozumleyiciler` sözlüğündeki her değer, bir metni terim listesine çeviren küçük bir fonksiyondur (`lambda`). `s[:5]` sözcüğün ilk 5 karakterini alır; 5'ten kısa sözcükler olduğu gibi kalır. 3-gram fonksiyonu her sözcük için `s[i:i + 3]` parçalarını üretir; `max(1, len(s) - 2)`, 3 karakterden kısa sözcüklerin de en az bir terim üretmesini sağlar. `bm25_indeksi` hem parçaları hem sorguyu aynı `cozumle` fonksiyonundan geçiriyor; bu, analiz hattının en önemli kuralıdır.

<RagKeywordRetrievalAnalyzersDiagram />

Sonuçlar üç ayrı hikaye anlatıyor:

- **Ham çözümleyici** beş ekli sorunun dördünü kaçırdı. Yalnızca "talep" sorusunu buldu, o da "izin" sözcüğü sayesinde; "talebimi" ile "talepleri" eşleşmedi.
- **Önek-5** beş soruyu da birinci sırada buldu ve otopark sorusunda doğru biçimde boş kaldı. Ama "İletişim numaram nerede yazıyor?" sorusunu izin parçasına bağladı: "iletişim" ve "iletilmelidir" sözcüklerinin ilk 5 karakteri aynı ("ileti"). Anlamca ilgisiz iki sözcüğü aynı terime indirmek aşırı kesmedir (**overstemming**). "talebimi" ile "talepleri" de önek-5'te bile eşleşmez ("taleb" ve "talep"): son ünsüzün yumuşaması kesmeyle geri alınmaz.
- **3-gram** da beş soruyu buldu, ama iki cevapsız sorunun ikisinde de bir parça getirdi. "otoparka" sözcüğünün "par" parçası "parola" ile ortak; bu kadarı BM25'e bir puan vermeye yeter. 3-gram duyarlılığı artırır, ama "iyi sonuç yok" kararını zorlaştırır; RAG'de bu, yanlış parçaya dayanan cevap demektir.

Bu sonuçlar Türkçe bilgi erişimi araştırmalarıyla uyumludur. Can ve arkadaşları, Milliyet gazetesinden 408.305 belge ve 72 sorgudan oluşan bir test koleksiyonuyla yaptıkları çalışmada (SIGIR 2006), sözcükleri ilk 5 karakterde kesmenin Türkçede etkili bir getirme ortamı sağladığını bildirdi; aynı bildiriye göre sözlük biçimine indirmeye dayanan bir kök bulucu ise çeşitli eşleştirme fonksiyonlarında anlamlı ölçüde daha iyi sonuç verdi. Aynı ekibin 2008'de Journal of the American Society for Information Science and Technology'de yayımlanan makalesi ise basit sözcük kesmenin, külliyat istatistiği kullanan bir kesmenin ve ayrıntılı bir sözlük biçimi tabanlı kök bulucunun benzer getirme başarısı verdiğini bildirdi. Pratik ders şudur: Türkçe bir RAG indeksinde ham terimlerle başlamayın; önek-5 ucuz ve güçlü bir başlangıçtır, gerçek bir Türkçe çözümleyici (Elasticsearch'ün Türkçe çözümleyicisi ya da Zemberek gibi bir kütüphane) daha iyisini verebilir. Hangisinin sizin verinizde daha iyi olduğunu kendi sorularınızla ölçün; araçlar [Tam metin araması](../16-embeddings-and-vector-databases/full-text-search) sayfasında tanıtılıyor.

::: tip Akılda tutun
Türkçe bir RAG indeksinde ham terimler ekli soruların çoğunu kaçırır. Önek kesme ve n-gram duyarlılığı artırır, ama ilgisiz sözcükleri de eşleştirir; "iyi sonuç yok" kararını mutlaka cevapsız sorularla test edin.
:::

## Kodlar ve numaralar: yazımları tek biçime getirmek

Kodlar Türkçe eklerden farklı bir sorun çıkarır: aynı kod birçok biçimde yazılır. Belgede "E-4021", kullanıcının sorusunda "E4021", "e 4021" ya da bir belgeden kopyalanmış "E–4021" (kısa çizgi yerine uzun tire) olabilir. `\w+` ile sözcüklere ayırma, tireyi bir ayraç sayar ve "E-4021"i iki terime böler: "e" ve "4021". "E4021" ise tek terimdir. İki biçim hiç eşleşmez.

Çözüm, kodları hem veri alımında hem sorgu anında aynı biçime getirmektir. Aşağıdaki kod önceki kodun devamıdır. Bir düzenli ifadeyle 1 ile 4 harf, ardından isteğe bağlı bir boşluk ve tire, ardından 3 ile 6 rakamdan oluşan dizgeleri bulup tek parçaya birleştiriyor.

```python
kod_deseni = re.compile(r"\b([A-Za-z]{1,4})\s?[-–]?\s?(\d{3,6})\b")


def kodlari_birlestir(metin):
    return kod_deseni.sub(lambda m: m.group(1).upper() + m.group(2), metin)


for yazim in ["E-4021", "E4021", "e 4021", "E–4021"]:
    print(f"{yazim:8} ham={sozcukler(yazim)}  birleşik={sozcukler(kodlari_birlestir(yazim))}")
print(kodlari_birlestir("Kural son 2024 yılında değişti."))

ham_ara = bm25_indeksi(parcalar, cozumleyiciler["ham"])
kodlu_ara = bm25_indeksi(parcalar, lambda metin: sozcukler(kodlari_birlestir(metin)))
soru = "E4021 ne demek?"
print("ham çözümleyici :", ham_ara(soru))
print("kod birleştirme :", kodlu_ara(soru))
```

```text
E-4021   ham=['e', '4021']  birleşik=['e4021']
E4021    ham=['e4021']  birleşik=['e4021']
e 4021   ham=['e', '4021']  birleşik=['e4021']
E–4021   ham=['e', '4021']  birleşik=['e4021']
Kural SON2024 yılında değişti.
ham çözümleyici : []
kod birleştirme : ['vpn#2']
```

`kod_deseni.sub`, desenin her eşleşmesini verilen fonksiyonun döndürdüğü metinle değiştirir. `m.group(1)` harf kısmını, `m.group(2)` rakam kısmını verir; aradaki boşluk ve tire atılır ve harfler büyütülür. Dört yazımın dördü de aynı "e4021" terimine indi ve "E4021 ne demek?" sorusu artık `vpn#2`'yi buluyor. Ham çözümleyici ise bu soruda hiçbir şey bulamadı.

Beşinci satır bu kuralın bedelini gösteriyor: "son 2024" ifadesi de desene uydu ve "SON2024" diye anlamsız bir terime dönüştü. Boşluklu yazımı kabul etmek daha çok kod yazımını yakalar, ama sıradan metni de bozar. Desenin ne kadar geniş olacağını kendi belgelerinizdeki kod biçimlerine bakarak seçin; örneğin bütün hata kodlarınız "E-" ile başlıyorsa deseni yalnızca bu önekle sınırlayın.

::: warning Kodu bozan sözcüklere ayırma
Sürüm numaraları (`2.4.1`), IP adresleri, dosya yolları ve tarih biçimleri de çözümleyici tarafından parçalanır. "2.4.1" sürümünü soran kullanıcı, "2", "4" ve "1" terimlerini ayrı ayrı içeren her parçayla eşleşebilir. Belgelerinizde önemli olan dizge türlerini listeleyin ve her biri için sözcüklere ayırmadan önce çalışan bir normalleştirme kuralı yazın; aynı kuralı sorguya da uygulayın.
:::

## Tam eşleşme: ifade araması ve kodla süzme

Bazen eşleşmenin sıkı olması gerekir. "parola süresi" ifadesini arayan biri, bu iki sözcüğün yan yana geçtiği parçayı ister; "parola" ve "süre" sözcüklerinin aynı parçada rastgele yerlerde geçmesi yetmez. Arama motorları bunun için ifade sorgusu (**phrase query**) sunar: terimlerin belirli bir sırayla ve yan yana geçmesini ister. Elasticsearch belgelerine göre (Aralık 2026) `match_phrase` sorgusu metni çözümleyiciden geçirip bir ifade sorgusu kurar; `slop` parametresi eşleşen terimler arasında izin verilen en fazla konum sayısıdır ve varsayılanı 0'dır, yani terimler sırasıyla yan yana olmalıdır. Belgelerdeki en küçük örnek şudur:

```json
{
  "query": {
    "match_phrase": {
      "message": "this is a test"
    }
  }
}
```

RAG'de tam eşlemenin daha sık kullanılan bir biçimi, getirilen adayları **süzmektir**. Soru bir kod içeriyorsa, o kodu içermeyen parçaların bağlama girmesi yalnızca zarar verir: model benzer ama yanlış kodun açıklamasını cevaba katabilir. Aşağıdaki kod önceki kodların devamıdır. Sorudaki kodları aynı desenle buluyor ve aday parçalardan yalnızca bu kodların hepsini içerenleri bırakıyor.

```python
def sorudaki_kodlar(soru):
    return {m.group(1).upper() + m.group(2) for m in kod_deseni.finditer(soru)}


def kodla_suz(soru, adaylar):
    kodlar = sorudaki_kodlar(soru)
    if not kodlar:
        return adaylar
    return [k for k in adaylar if all(kod in kodlari_birlestir(parcalar[k]) for kod in kodlar)]


for soru in ["E-4012 hatası alıyorum", "E-9999 hatası alıyorum", "VPN hatası alıyorum"]:
    adaylar = ham_ara(soru)
    print(f"{soru:24} adaylar={adaylar}  süzülmüş={kodla_suz(soru, adaylar)}")
```

```text
E-4012 hatası alıyorum   adaylar=['vpn#1', 'vpn#2']  süzülmüş=['vpn#1']
E-9999 hatası alıyorum   adaylar=['vpn#1', 'vpn#2']  süzülmüş=[]
VPN hatası alıyorum      adaylar=['vpn#1', 'vpn#2']  süzülmüş=['vpn#1', 'vpn#2']
```

<RagKeywordRetrievalCodeFilterDiagram />

Üç durum üç farklı davranış gösteriyor:

- **E-4012:** BM25 iki parçayı da getirdi, çünkü ikisi de "e" ve "hatası" terimlerini içeriyor. Süzme, E-4021 parçasını bağlamdan çıkardı; model artık yalnızca doğru kodun açıklamasını görüyor.
- **E-9999:** Bu kod belgelerde yok, ama BM25 yine iki VPN parçasını getirdi. Süzme bağlamı boşalttı. Süzme olmasaydı model büyük olasılıkla E-4012'nin çözümünü E-9999 için önerirdi; şimdi "Bu kodla ilgili bir belge bulamadım" diyebilir. Bu, RAG'de bir kodun **olmadığını** söyleyebilmenin en güvenilir yoludur.
- **VPN hatası:** Soruda kod yok, süzme hiçbir şey yapmadı.

Aynı süzme hibrit getirmenin birleşik listesine de uygulanabilir; yoğun getiricinin getirdiği "konuca yakın" ama yanlış kodlu parçaları da eler.

::: tip Akılda tutun
Soruda bir kod ya da tırnak içinde bir ifade varsa, onu içermeyen parçaları bağlamdan çıkarın. Süzme sonrası liste boşsa bu bir hata değil, "bu kod belgelerde yok" cevabının kanıtıdır.
:::

## LLM'in yazdığı anahtar sözcük sorguları

Kullanıcılar anahtar sözcükle değil, cümleyle sorar: "Dün VPN'e bağlanırken ekranda E 4021 diye bir şey çıktı, ne yapmam lazım?" Birçok RAG hattı bu cümleden bir LLM'e kısa bir arama sorgusu yazdırır: `"E-4021" VPN`. Model ajan olarak çalışıyorsa sorguyu her adımda kendisi yazar. Bu adım sorgu kalitesini artırabilir, ama iki yeni hata kaynağı ekler:

- **Model dizgeyi "düzeltebilir".** Kodu çevirebilir, tamamlayabilir ya da benzer bir koda dönüştürebilir ("E-4021" yerine "E-4012"). Çözüm basittir: kullanıcının sorusundaki kodları ve sayıları kodla çıkarın ve modelin yazdığı sorguda aynen bulunduklarını denetleyin. Bu denetim [Sorguyu yeniden yazma](./query-rewriting) sayfasında örnekleniyor.
- **Model arama motorunun sözdizimini kullanabilir.** `AND`, `OR`, joker karakterler ve alan adları içeren bir sorgu yazabilir. Bu bir güvenlik sorunudur; aşağıdaki kutuya bakın.

Sorudan anahtar sözcüklerin yanında tarih ya da belge türü gibi filtreler çıkarmak [Kendi sorgusunu kuran getirme](./self-query-retrieval), sorunun amacını ve varlıklarını çıkarmak [Sorguyu anlama](./query-understanding) konusunda.

## Ölçmek

Anahtar sözcükle getirmedeki her değişiklik (çözümleyici, kod kuralı, süzme) iki yönde ölçülmelidir. **Duyarlılık:** ekli, farklı yazılmış ve kodlu sorularda doğru parça geliyor mu? **Yanlış eşleşme:** cevabı bilgi tabanında olmayan sorularda liste boş kalıyor mu? Örnekteki tablo bunun neden gerekli olduğunu gösterdi: 3-gram, ilk ölçüde önek-5 kadar iyiydi, ikinci ölçüde ise iki sorunun ikisinde de yanlış parça getirdi. Test kümenize her soru türünden örnekler ve cevapsız sorular koyun; sonuçları türlere göre ayrı raporlayın ([Getirme değerlendirmesi](./retrieval-evaluation)).

::: warning Çözümleyiciyi değiştirip indeksi eski bırakmak
Ham terimlerle kurulmuş bir indekse önek-5 ile çözümlenmiş bir sorgu gönderirseniz, "fatur" terimi indekste hiç yoktur ve sonuç eskisinden de kötü olur. Çözümleyici, kod kuralı ya da boş sözcük listesi her değiştiğinde bütün parçaları yeniden indeksleyin ([Yeniden indeksleme](./re-indexing)).
:::

::: warning N-gram indeksi büyür
3-gram çözümleyicisi her sözcük için birçok terim üretir; örnekte "faturalarımı" tek başına 10 terim oldu. İndeks ve her sorguda okunan liste sayısı buna göre büyür. N-gram'ı bütün metne değil, yalnızca adlar ve kodlar gibi yazımı değişken alanlara uygulamayı düşünün.
:::

::: danger Sorgu sözdizimi enjeksiyonu
Kullanıcının ya da LLM'in yazdığı metni arama motorunun zengin sorgu diline olduğu gibi vermek iki risk taşır. Birincisi maliyettir: Elasticsearch belgelerine göre (Aralık 2026) `query_string` sorgusu geçersiz sözdiziminde hata döndürür ve arama kutuları için önerilmez; joker karakterli sorgular çok bellek kullanıp kötü performans gösterebilir ve başta joker karakter olan bir sorgu indeksteki bütün terimlerin incelenmesini gerektirir. Kötü niyetli ya da yönlendirilmiş bir sorgu, arama servisini yavaşlatabilir. İkincisi yetkidir: kiracı ya da yetki koşulunu sorgu metnine dize olarak eklerseniz (`kiraci:A AND (<kullanıcı metni>)`), kullanıcı metnine yerleştirilmiş bir `OR` bu koşulu etkisiz bırakabilir. Çözüm, kullanıcı ve LLM metnini yalnızca düz metin kabul eden sorgulara vermektir (Elasticsearch'te `match` ya da daha toleranslı `simple_query_string`), başta joker karakteri kapatmaktır (`allow_leading_wildcard: false`) ve yetki koşulunu metinden ayrı, yapılandırılmış bir filtre olarak eklemektir. Böylece kullanıcı metni ne pahalı bir sorguya ne de yetki koşulunun bir parçasına dönüşebilir. Modelin ürettiği metnin bir saldırı yüzeyi olduğu [İstem enjeksiyonu](../15-prompt-engineering/prompt-injection) sayfasında anlatılıyor.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Anahtar sözcükle getirme | keyword retrieval | Sorgu terimlerinin parçada geçmesine dayanan getirme. |
| Çözümleyici | analyzer | Metni aranabilir terimlere çeviren adımlar dizisi. |
| Önek kesme | prefix truncation | Sözcüğün yalnızca ilk n karakterini terim olarak tutmak. |
| Karakter n-gram | character n-gram | Sözcüğü art arda gelen n karakterlik parçalara bölmek. |
| Aşırı kesme | overstemming | İlgisiz sözcükleri aynı terime indirmek. |
| İfade sorgusu | phrase query | Terimlerin belirli sırayla yan yana geçmesini isteyen sorgu. |
| Kodla süzme | code filtering | Sorudaki kodu içermeyen adayları bağlamdan çıkarmak. |
| Sorgu sözdizimi enjeksiyonu | query syntax injection | Kullanıcı metninin arama motorunun sorgu diline karışarak sorguyu değiştirmesi. |

## Özet

::: tip Özet
- RAG'de anahtar sözcük araması üç iş yapar: hibrit hattın seyrek kolu olmak, bağlamı süzmek ve bir aracın arama fonksiyonu olmak.
- Türkçe eklerde ham terimler beş ekli sorunun dördünü kaçırdı. Önek-5 beşini de buldu ama "iletişim" ile "iletilmelidir"i eşleştirdi; 3-gram beşini buldu ama iki cevapsız soruda da yanlış parça getirdi.
- Can ve arkadaşları Türkçede ilk 5 karakterde kesmenin etkili olduğunu (2006) ve basit kesme ile sözlük biçimi tabanlı kök bulmanın benzer başarı verdiğini (2008) bildirdi.
- Kodları hem veri alımında hem sorgu anında aynı biçime getirin; desenin sıradan metni bozmadığını kontrol edin.
- Sorudaki kodu içermeyen parçaları bağlamdan çıkarmak, benzer kodların karışmasını önler ve "bu kod belgelerde yok" demeyi mümkün kılar.
- LLM'in yazdığı sorgularda kodların korunduğunu denetleyin; kullanıcı ve model metnini düz metin sorgularına verin, yetki koşulunu ayrı bir filtre olarak ekleyin.
:::

## Kaynaklar

- [Can ve arkadaşları (2006): First large-scale information retrieval experiments on Turkish texts (SIGIR 2006, Bilkent Üniversitesi deposu)](https://repository.bilkent.edu.tr/items/4ed9cb10-6abb-4530-8b35-cbec3bd72cc3)
- [Can ve arkadaşları (2008): Information retrieval on Turkish texts (JASIST, Bilkent Üniversitesi deposu)](https://repository.bilkent.edu.tr/items/5be10741-6b40-44ba-b324-9e7951d54c03)
- [Elasticsearch belgeleri: Match phrase query](https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-match-query-phrase)
- [Elasticsearch belgeleri: Query string query](https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-query-string-query)
