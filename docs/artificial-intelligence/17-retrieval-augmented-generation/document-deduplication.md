---
title: Belge tekilleştirme (Document Deduplication)
description: RAG'de veri alımı sırasında birebir ve neredeyse aynı belgeleri ve parçaları bulup indekse bir kez almak; kopyaların ilk k sonucu işgal etmesi, belge ve parça düzeyinde normalleştirilmiş özetle tekilleştirme, SimHash parmak izi ve Hamming uzaklığı, MinHash ile karşılaştırma, kanonik kopyayı seçmek ve bütün konumları saklamak, yakın kopya ile yeni sürüm farkı ve yetki sınırlarını aşan birleştirmenin sızıntısı.
---

# Belge tekilleştirme (Document Deduplication)

Kurumsal belgeler kopyalanmayı sever: aynı yönetmelik intranette, ortak klasörde ve bir duyuru e-postasının ekinde durur; aynı paragraf on sözleşmenin içinde tekrar eder. Bu kopyaların hepsi indekse girerse, bir soru için getirilen parçaların çoğu aynı metin olur. Belge tekilleştirme, birebir ve neredeyse aynı belgeleri ya da parçaları veri alımı sırasında bulup indekse bir kez almaktır. Bu sayfada bunun RAG'de neden gerektiğini, yakın kopyaları SimHash ile nasıl bulacağınızı ve hangi kopyanın kalacağına karar verirken yetki sınırlarını nasıl koruyacağınızı göreceksiniz.

::: info Bu konuda
- RAG'de kopya neden sorun?
- Bölüm 10'dan kısa bir hatırlatma
- Hangi düzeyde, ne zaman?
- Birebir kopyalar: normalleştirilmiş özet
- Yakın kopyalar: SimHash
- Yakın kopya mı, yeni sürüm mü?
- Hangi kopya kalır?
- Yetki sınırlarını aşmamak
:::

## RAG'de kopya neden sorun?

Getirici, soruya en benzer k parçayı döndürür. Aynı paragrafın üç kopyası varsa, üçü de aynı benzerlik puanını alır ve ilk sıraları birlikte doldurur. Aşağıdaki kod bunu gösteriyor: altı parçadan üçü aynı paragrafın farklı yerlerden gelmiş kopyaları. Benzerlik, sözcük sayımına dayalı bir kosinüs benzerliğiyle ölçülüyor; gerçek bir gömme modelinde de aynı metnin kopyaları aynı vektörü alır.

```python
import hashlib
import math
import re
from collections import Counter

parcalar = [
    ("intranet/izin.pdf#s2", "Yıllık izin hakkı kıdeme göre 14 ile 26 iş günü arasındadır."),
    ("paylasim/izin-kopya.pdf#s2", "Yıllık izin hakkı kıdeme göre 14 ile 26 iş günü arasındadır."),
    ("eposta/ik-duyuru-17", "Yıllık  izin hakkı kıdeme göre 14 ile 26 iş günü arasındadır. "),
    ("intranet/izin.pdf#s3", "Yıllık iznin en az 10 iş günü kesintisiz kullanılmalıdır."),
    ("intranet/izin.pdf#s4", "Yıllık izin talebi en az iki hafta önce yapılır."),
    ("wiki/vpn", "VPN istemcisi kurulduktan sonra bilgisayar yeniden başlatılır."),
]


def sozcukler(metin):
    return re.findall(r"\w+", metin.replace("I", "ı").replace("İ", "i").lower())


def kosinus(a, b):
    va, vb = Counter(sozcukler(a)), Counter(sozcukler(b))
    pay = sum(va[s] * vb[s] for s in va)
    return pay / (math.sqrt(sum(v * v for v in va.values())) * math.sqrt(sum(v * v for v in vb.values())))


def ilk_k(sorgu, kayitlar, k=3):
    return sorted(kayitlar, key=lambda p: kosinus(sorgu, p[1]), reverse=True)[:k]


def anahtar(metin):
    duz = " ".join(sozcukler(metin))
    return hashlib.sha256(duz.encode("utf-8")).hexdigest()


def tekillestir(parcalar):
    gruplar = {}
    for konum, metin in parcalar:
        gruplar.setdefault(anahtar(metin), {"metin": metin, "konumlar": []})["konumlar"].append(konum)
    return [(g["konumlar"][0], g["metin"], g["konumlar"]) for g in gruplar.values()]


sorgu = "yıllık izin kaç iş günü"
print("önce :", [konum for konum, _ in ilk_k(sorgu, parcalar)])
tekiller = tekillestir(parcalar)
print("sonra:", [konum for konum, _ in ilk_k(sorgu, [(k, m) for k, m, _ in tekiller])])
print(len(parcalar), "->", len(tekiller), "parça;", "kopya konumları:", tekiller[0][2])
```

```text
önce : ['intranet/izin.pdf#s2', 'paylasim/izin-kopya.pdf#s2', 'eposta/ik-duyuru-17']
sonra: ['intranet/izin.pdf#s2', 'intranet/izin.pdf#s3', 'intranet/izin.pdf#s4']
6 -> 4 parça; kopya konumları: ['intranet/izin.pdf#s2', 'paylasim/izin-kopya.pdf#s2', 'eposta/ik-duyuru-17']
```

Tekilleştirmeden önce ilk üç sonucun üçü de aynı paragraf. Bağlama üç parça koyabiliyorsanız, model aynı bilgiyi üç kez okuyor ve "en az 10 iş günü kesintisiz" ve "iki hafta önce talep" kuralları hiç bağlama girmiyor. "Yıllık izni nasıl kullanırım?" gibi bir soruya eksik cevap verilir.

<RagDocumentDeduplicationTopKDiagram />

`anahtar`, metni sözcüklerine ayırıp tek boşlukla birleştiriyor ve bu normalleştirilmiş halin SHA-256 özetini alıyor; böylece e-postadaki çift boşluklu ve sonda boşluklu kopya da aynı anahtarı veriyor. `tekillestir`, aynı anahtarı veren parçaları bir grupta topluyor: ilk metni saklıyor, bütün konumları `konumlar` listesine ekliyor. Tekilleştirmeden sonra ilk üç sıra üç farklı bilgiye açıldı ve kopyanın üç konumu kaybolmadı.

Kopyaların başka maliyetleri de vardır. Her kopya ayrı bir gömme çağrısı ve ayrı bir depolama demektir. Atıf, kopyalardan hangisinin önce getirildiğine göre rastgele bir konumu gösterir; kullanıcı resmi yönetmelik yerine eski bir e-postaya yönlendirilebilir. Bir belge kaynağında silindiğinde kopyaları indekste kalırsa, silinmiş bilgi cevaplarda yaşamaya devam eder ([Belge silme](./document-deletion)).

::: tip Akılda tutun
Kopyalar ilk k sonucu işgal eder ve bağlamı aynı bilgiyle doldurur. Tekilleştirme, aynı k sıranın farklı bilgilere açılmasını sağlar.
:::

## Bölüm 10'dan kısa bir hatırlatma

Tekilleştirmenin temel yöntemleri [Yinelenen verinin ayıklanması](../10-large-language-models/data-deduplication) konusunda, LLM eğitim verisi için anlatıldı: birebir kopyalar normalleştirilmiş metnin özet değeriyle (**hash**) bulunur; yakın kopyalar metnin n sözcüklük parçalarından, yani kiremitlerinden (**shingles**) oluşan kümelerin Jaccard benzerliğiyle ölçülür; MinHash bu benzerliği kısa bir imzayla tahmin eder ve LSH kovaları milyarlarca belgede yalnızca benzer olma olasılığı yüksek çiftleri karşılaştırır. Bu sayfa o yöntemleri tekrar etmiyor. RAG'e özgü olanlara bakıyor: parça düzeyinde tekilleştirme, bir başka yakın kopya yöntemi olan SimHash, hangi kopyanın kalacağı ve yetki sınırları.

## Hangi düzeyde, ne zaman?

**Belge düzeyinde.** Bütünüyle aynı ya da neredeyse aynı belgeler: aynı PDF'in iki klasördeki kopyası, aynı web sayfasının iki adresi. Bunlar parçalamadan önce bulunur; kopyanın hiç parçalanması ve gömülmesi gerekmez.

**Parça düzeyinde.** Belgeler farklıdır ama içlerinde aynı paragraf vardır: on sözleşmede aynı gizlilik maddesi, her ürün sayfasında aynı iade koşulu. Bunlar ancak parçalamadan sonra görülür. Tamamen kalıp olan tekrarlar zaten [Belge temizleme](./document-cleaning) adımında atılmış olmalıdır; burada kalan, içerik taşıyan ortak paragraflardır.

**Sorgu anında.** Veri alımında kaçan kopyalar (farklı parça sınırlarına düşmüş aynı metin, farklı kaynaklardan gelen ve birbirine çok benzeyen parçalar) getirmeden sonra, bağlamı kurarken bir kez daha elenebilir ([Bağlamı birleştirme](./context-assembly)). Bu bir güvenlik ağıdır; asıl iş veri alımında yapılır, çünkü kopyanın gömme ve depolama maliyeti orada ödenir.

Sıra önemlidir: tekilleştirme normalleştirmeden ve temizlikten sonra gelmelidir. Yalnızca alt bilgideki tarihleri farklı iki kopya, temizlikten önce farklı görünür ([Belge ön işleme](./document-preprocessing)).

## Birebir kopyalar: normalleştirilmiş özet

Yukarıdaki `anahtar` fonksiyonu, birebir kopyaların nasıl bulunduğunu gösterdi: metni karşılaştırma için normalleştirin, özetini alın, aynı özeti verenleri gruplayın. Aynı özet, [Belge üst verisi](./document-metadata) konusunda gördüğünüz `icerik_ozeti` alanı olarak her parçada saklanabilir. Böylece hem kopyaları bulur hem de değişmeyen parçaları yeniden gömmekten kaçınırsınız ([Artımlı indeksleme](./incremental-indexing)).

Çerçeveler de bu yolu kullanır. LangChain'in `index` fonksiyonunun belgeleri (Aralık 2026), belgelerin özet değerleriyle indekslendiğini ve hangi belgenin ne zaman yazıldığını bir kayıt yöneticisinin (`RecordManager`) tuttuğunu anlatır. Aynı belgeler `key_encoder` parametresi için `sha1`, `sha256`, `sha512` ve `blake2b` seçeneklerini listeler ve bir uyarı ekler: SHA-1 çakışmaya dayanıklı değildir, kararlı bir saldırgan aynı özeti veren iki farklı metin hazırlayabilir; yeni uygulamalar başka bir seçenek kullanmalıdır. Kendi kodunuzda da tekilleştirme özeti için SHA-256 ya da BLAKE2 kullanın. Zayıf bir özet, bir saldırganın zararlı bir belgeyi meşru bir belgenin "kopyası" gibi göstermesine kapı açar.

::: warning Normalleştirme yalnızca karşılaştırma içindir
Özeti almadan önce metni küçük harfe çevirip noktalamayı atmak kopyaları bulmayı kolaylaştırır. Ama indekse ve modele bu normalleştirilmiş hali değil, kanonik kopyanın orijinal metnini koyun. Aksi halde atıfta gösterdiğiniz metin, kullanıcının belgede gördüğü metinle aynı olmaz.
:::

## Yakın kopyalar: SimHash

Bir sözcüğü değiştirilmiş bir kopya bambaşka bir özet verir. Yakın kopyaları bulmak için benzer metinlere benzer parmak izi veren bir yöntem gerekir. Bölüm 10'daki MinHash bunlardan biridir. Diğeri, Moses Charikar'ın 2002'de yayımladığı bir yönteme dayanan SimHash'tir.

Gurmeet Singh Manku, Arvind Jain ve Anish Das Sarma'nın WWW 2007'de yayımlanan "Detecting Near-Duplicates for Web Crawling" bildirisi, Google'ın web taramasında yakın kopyaları SimHash ile nasıl bulduğunu anlatır. Bildiriye göre hesap şöyledir: belge, ağırlıklı özelliklere çevrilir (sözcükler, sözcük grupları). f bitlik bir vektör sıfırla başlatılır. Her özelliğin f bitlik bir özeti alınır; özetin i. biti 1 ise vektörün i. elemanına özelliğin ağırlığı eklenir, 0 ise çıkarılır. Bütün özellikler işlenince her elemanın işareti, parmak izinin o bitini verir.

<RagDocumentDeduplicationSimhashDiagram />

Bir özelliği değiştirmek her bitteki toplamı yalnızca biraz oynatır; toplamın işaretini ancak sıfıra yakın olduğu birkaç bitte çevirir. Bu yüzden benzer belgelerin parmak izleri yalnızca birkaç bitte farklıdır. İki parmak izinin kaç bitte farklı olduğuna Hamming uzaklığı (**Hamming distance**) denir. Aşağıdaki kod bunu 64 bitle uyguluyor. Özellikler ardışık sözcük ikilileri, ağırlıkları da belgede kaç kez geçtikleri.

```python
import hashlib
import re
from collections import Counter

a = ("Yıllık izin hakkı kıdeme göre belirlenir. Bir yıldan beş yıla kadar kıdemi olan çalışanlara "
     "on dört iş günü, beş yıldan fazla on beş yıldan az olanlara yirmi iş günü, on beş yıl ve daha "
     "fazla olanlara yirmi altı iş günü izin verilir. İzin talebi en az iki hafta önce sistem "
     "üzerinden yapılır ve yöneticinin onayına gönderilir. Onaylanan izin bakiyeden düşülür.")
b = a.replace("en az iki hafta önce", "en az on gün önce")
c = a + " Sorularınız için insan kaynakları birimine yazabilirsiniz."
d = ("VPN istemcisini kurduktan sonra bilgisayarınızı yeniden başlatın. Bağlantı kurulamazsa "
     "kullanıcı adınızı ve parolanızı kontrol edin, sorun devam ederse bilgi işlem birimine "
     "çağrı açın. Uzaktan erişim yalnızca şirket bilgisayarlarından yapılabilir.")


def ozellikler(metin, n=2):
    kel = re.findall(r"\w+", metin.replace("I", "ı").replace("İ", "i").lower())
    return Counter(" ".join(kel[i:i + n]) for i in range(len(kel) - n + 1))


def simhash(metin, bit=64):
    v = [0] * bit
    for ozellik, agirlik in ozellikler(metin).items():
        h = int.from_bytes(hashlib.blake2b(ozellik.encode("utf-8"), digest_size=8).digest(), "big")
        for i in range(bit):
            v[i] += agirlik if (h >> i) & 1 else -agirlik
    return sum(1 << i for i in range(bit) if v[i] > 0)


def hamming(x, y):
    return bin(x ^ y).count("1")


izler = {ad: simhash(metin) for ad, metin in [("a", a), ("b", b), ("c", c), ("d", d)]}
print(f"a: {izler['a']:016x}")
print(f"b: {izler['b']:016x}")
for cift in [("a", "b"), ("a", "c"), ("a", "d"), ("b", "d")]:
    print(cift, "Hamming uzaklığı:", hamming(izler[cift[0]], izler[cift[1]]))
```

```text
a: a77cc215cab9a158
b: a77cc215ca99e15a
('a', 'b') Hamming uzaklığı: 3
('a', 'c') Hamming uzaklığı: 3
('a', 'd') Hamming uzaklığı: 34
('b', 'd') Hamming uzaklığı: 33
```

`ozellikler`, metni sözcüklerine ayırıp ardışık ikilileri sayıyor. `simhash`, her ikilinin 8 baytlık (64 bitlik) `blake2b` özetini alıyor ve `(h >> i) & 1` ile özetin i. bitine bakıyor: bit 1 ise `v[i]`'ye ağırlığı ekliyor, 0 ise çıkarıyor. Sonunda pozitif olan her `v[i]` için parmak izinin i. bitini 1 yapıyor (`1 << i`, yalnızca i. biti 1 olan sayıdır). `hamming`, iki izin XOR'unu (`^`, farklı bitlerde 1 veren işlem) alıp içindeki 1'leri sayıyor.

a ile b, onaltılık gösterimde de görüldüğü gibi neredeyse aynı: 64 bitin yalnızca 3'ü farklı. Sonuna bir cümle eklenmiş c de 3 bit uzakta. İlgisiz d ise 34 bit uzakta; birbirinden bağımsız iki rastgele 64 bitlik sayının ortalama 32 bitte farklı olacağını düşünürseniz, bu "hiç benzerlik yok" demektir. Manku ve arkadaşları, 8 milyar web sayfası için 64 bitlik parmak izlerinin yettiğini yazar ve tasarım problemlerini "en çok 3 bitte farklı olan parmak izlerini hızla bulmak" diye tanımlar.

Milyonlarca parmak izini ikişer ikişer karşılaştırmak yine de pahalıdır. Bildiri, parmak izlerinin bitlerini farklı sıralarla dizen birkaç sıralı tablo kurar ve her tabloda yalnızca baştaki bitleri aynı olan izleri karşılaştırır. Bunun neden yeterli olduğunu güvercin yuvası ilkesiyle (**pigeonhole principle**) görebilirsiniz: 64 biti 16'şar bitlik 4 bloğa bölün. İki iz en çok 3 bitte farklıysa, 3 farklı bit 4 bloğun hepsine birden dağılamaz; en az bir blok iki izde tamamen aynıdır. Her blok için ayrı bir sözlük tutup yalnızca en az bir bloğu aynı olan izleri karşılaştırırsanız hiçbir yakın kopyayı kaçırmazsınız. Bölüm 10'daki LSH kovalarının mantığı da aynıdır.

| | MinHash | SimHash |
| --- | --- | --- |
| Neyi tahmin eder? | Kiremit kümelerinin Jaccard benzerliği | Ağırlıklı özellik vektörleri arasındaki benzerlik |
| İmza | k sayılık liste (FineWeb'de 112 sayı) | Tek bir 64 bitlik sayı |
| Karşılaştırma | Aynı sütunların oranı | Hamming uzaklığı |
| Ağırlık | Yok; her kiremit bir kez sayılır | Var; sık geçen özellik daha etkili |
| Benzer çiftleri bulmak | LSH kovaları | Bit bloklarıyla tablolar |

::: tip Akılda tutun
SimHash her belgeyi tek bir 64 bitlik parmak izine indirir; benzer belgelerin izleri birkaç bitte, ilgisiz belgelerinki yarı yarıya farklıdır. Eşiği (örneğin en çok 3 bit) kendi belgelerinizde ölçerek seçin.
:::

## Yakın kopya mı, yeni sürüm mü?

Yukarıdaki b metnine dikkatle bakın: "en az iki hafta önce" ifadesi "en az on gün önce" olmuş. SimHash'e göre a ile b yakın kopyadır, çünkü metnin neredeyse tamamı aynıdır. Ama bir çalışan için bu iki metin farklı kurallar söyler. Yakın kopya tespiti metin benzerliğini ölçer, bilginin aynı olup olmadığını değil.

Bu, RAG'de tekilleştirmenin en tehlikeli hatasıdır: bir yönetmeliğin eski ve yeni sürümü birbirine çok benzer ve kör bir tekilleştirme bunlardan birini atar. Atılan yeni sürümse, sistem eski kuralla cevap verir. Bu yüzden yakın kopya bulunduğunda önce şunu sorun: iki metin aynı belgenin farklı sürümleri mi? Aynı belge kimliğini, aynı başlığı ya da aynı belge numarasını taşıyorlarsa bu bir tekilleştirme değil, sürümleme kararıdır ve [Belge sürümleme](./document-versioning) konusundaki kurallarla verilir. Haritadaki sırada sürümlemenin tekilleştirmeden önce gelmesinin nedeni budur ([Belge ön işleme](./document-preprocessing)).

::: warning Şablondan üretilmiş belgeler yakın kopya görünür
Aynı şablondan üretilmiş iki sözleşme, yalnızca taraf adları, tarihler ve tutarlarla ayrılır. Metin benzerliği çok yüksektir, ama ikisi de ayrı ve geçerli belgelerdir; birini atarsanız o müşterinin sözleşmesini aramak imkansız olur. Şablon belgeler için yakın kopya tekilleştirmesini kapatın ya da yalnızca değişken alanları (taraf, tarih, tutar) da aynı olan belgeleri kopya sayın.
:::

## Hangi kopya kalır?

Kopyalar bulunduğunda biri kanonik (**canonical**) kopya olarak seçilir; indekse onun metni girer. Seçim kuralını açıkça yazın:

1. **Kaynağın güvenilirliği:** Resmi belge yönetim sistemindeki kopya, birinin kişisel klasörüne kopyaladığından önce gelir.
2. **Güncellik:** Aynı güvenilirlikteki kopyalardan daha yeni güncellenen.
3. **Eksiksizlik:** Yakın kopyalarda daha uzun ya da daha az bozuk olan (örneğin OCR hatası daha az olan).

Kanonik olmayan kopyalar silinmez, kanonik kaydın üst verisinde **konum** olarak saklanır. Bu konumların üç işi vardır: atıfta kullanıcıya en uygun konumu gösterebilirsiniz; bir kopya kaynağında silindiğinde yalnızca onun konumunu kaldırır, son konum da silinince kaydı silersiniz; ve kopyaların yetki listeleri birleştirmede kullanılır. Son madde dikkat ister.

## Yetki sınırlarını aşmamak

İki birebir kopyayı tek kayda indirdiğinizde, kaydın yetki listesi ne olmalıdır? Metinler baytı baytına aynıysa, kopyalardan herhangi birini görebilen herkes bu metni zaten görebilir; yetki listelerinin birleşimi güvenlidir. Yakın kopyalarda ise durum farklıdır: kopyalar arasındaki fark, tam olarak gizli olan kısım olabilir.

Aşağıdaki kodda üç kopya var. İkisi herkese açık ve birebir aynı. Üçüncüsü İK'nın özel klasöründe duran bir taslak: aynı paragrafın sonuna yalnızca İK'nın görmesi gereken bir cümle eklenmiş. Kanonik kopya güvenilirlik ve güncelliğe göre seçiliyor.

```python
METIN = "Yıllık izin hakkı kıdeme göre 14 ile 26 iş günü arasındadır."
kopyalar = [
    {"konum": "wiki/izin", "metin": METIN, "izinli": {"tum-calisanlar"},
     "guven": 2, "guncellenme": "2026-01-05"},
    {"konum": "intranet/izin.pdf", "metin": METIN, "izinli": {"tum-calisanlar"},
     "guven": 3, "guncellenme": "2025-12-15"},
    {"konum": "ik-ozel/izin-taslak.docx", "metin": METIN + " Direktörlere ek 5 gün verilir.",
     "izinli": {"ik"}, "guven": 3, "guncellenme": "2026-02-01"},
]


def kanonik(grup):
    return max(grup, key=lambda k: (k["guven"], k["guncellenme"]))


def kayit(grup):
    secilen = kanonik(grup)
    return {"metin": secilen["metin"], "konumlar": [k["konum"] for k in grup],
            "izinli": set().union(*(k["izinli"] for k in grup))}


def yanlis(kopyalar):
    return [kayit(kopyalar)]


def dogru(kopyalar):
    gruplar = {}
    for k in kopyalar:
        gruplar.setdefault(frozenset(k["izinli"]), []).append(k)
    return [kayit(g) for g in gruplar.values()]


ayse = {"tum-calisanlar"}
for ad, fonksiyon in [("yanlış", yanlis), ("doğru", dogru)]:
    print(ad)
    for k in fonksiyon(kopyalar):
        gorur = bool(ayse & k["izinli"])
        print(f"  {sorted(k['izinli'])} {k['konumlar']} Ayşe görür={gorur}")
        print(f"    {k['metin']}")
```

```text
yanlış
  ['ik', 'tum-calisanlar'] ['wiki/izin', 'intranet/izin.pdf', 'ik-ozel/izin-taslak.docx'] Ayşe görür=True
    Yıllık izin hakkı kıdeme göre 14 ile 26 iş günü arasındadır. Direktörlere ek 5 gün verilir.
doğru
  ['tum-calisanlar'] ['wiki/izin', 'intranet/izin.pdf'] Ayşe görür=True
    Yıllık izin hakkı kıdeme göre 14 ile 26 iş günü arasındadır.
  ['ik'] ['ik-ozel/izin-taslak.docx'] Ayşe görür=False
    Yıllık izin hakkı kıdeme göre 14 ile 26 iş günü arasındadır. Direktörlere ek 5 gün verilir.
```

`kanonik`, gruptan güvenilirliği en yüksek, eşitlikte en yeni olanı seçiyor. `kayit`, kanonik metni, bütün konumları ve yetki listelerinin birleşimini tek kayıtta topluyor. `yanlis`, üç kopyayı tek grupta birleştiriyor. İK taslağı güvenilirlikte eşit ama daha yeni olduğu için kanonik seçiliyor; birleşik yetki listesi "tum-calisanlar" grubunu da içerdiği için Ayşe, yalnızca İK'nın görmesi gereken cümleyi okuyor. `dogru` ise kopyaları önce yetki listelerine göre grupluyor (`frozenset`, bir kümeyi sözlük anahtarı olarak kullanılabilir hale getirir) ve yalnızca aynı yetki listesine sahip kopyaları birleştiriyor. Herkese açık iki kopya tek kayıt oldu, İK taslağı ayrı kaldı.

::: danger Tekilleştirme yetki sınırını aşmamalı
Yakın kopyaları farklı yetki listeleri arasında birleştirmek, kısıtlı bir kopyanın metnini daha geniş bir kitleye açabilir; kanonik kopya seçimi "en yeni" ya da "en uzun" gibi masum bir kurala bağlıysa bu sessizce olur. Yakın kopyaları yalnızca aynı yetki listesine (ve çok kiracılı sistemlerde aynı kiracıya) sahip kopyalar arasında birleştirin. Farklı yetkili kopyaları ayrı kayıtlar olarak tutun; getirme her kullanıcıya zaten yalnızca görebildiğini gösterir ve bağlam birleştirme adımı aynı kullanıcıya düşen kopyaları orada eler. Bu kural işe yarar, çünkü bir kaydın metni her zaman, o kaydı görebilen herkesin kaynağında zaten görebildiği bir metin olur. Birebir kopyalarda da, normalleştirme yalnızca boşluk ve harf büyüklüğünü değiştiriyorsa, yetki birleşimi güvenlidir; normalleştirme bundan fazlasını atıyorsa birebir kopyaları da yakın kopya gibi ele alın.
:::

::: danger Tekilleştirme bir saldırıya da araç olabilir
Kanonik kopya seçimi "en yeni" kuralına dayanıyorsa, herkesin yazabildiği bir wikiye resmi bir belgenin hafifçe değiştirilmiş bir kopyasını yükleyen biri, resmi belgenin yerini alabilir. Kanonik seçimde kaynak güvenilirliğini her zaman güncellikten önce değerlendirin ve herkesin yazabildiği kaynakların, güvenilir kaynaklardaki belgelerin kanonik kopyası olmasına izin vermeyin. Bilgi tabanının zehirlenmesi [Belge ön işleme](./document-preprocessing) konusunda ele alınıyor.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Tekilleştirme | deduplication | Aynı ya da çok benzer belgelerden yalnızca birini indekse almak. |
| Birebir kopya | exact duplicate | Normalleştirmeden sonra metni aynı olan belge ya da parça. |
| Yakın kopya | near duplicate | Küçük farklar dışında aynı olan belge ya da parça. |
| Özet değeri | hash | Bir metinden hesaplanan sabit uzunlukta parmak izi. |
| SimHash | SimHash | Benzer belgelere birkaç bitte farklı parmak izi veren yöntem. |
| Hamming uzaklığı | Hamming distance | İki bit dizisinin kaç konumda farklı olduğu. |
| Güvercin yuvası ilkesi | pigeonhole principle | n nesne n'den az kutuya konursa bir kutuda birden çok nesne olur. |
| Kanonik kopya | canonical copy | Kopyalar arasından indekse alınmak için seçilen kopya. |

## Özet

::: tip Özet
- Kopyalar getirmede ilk k sonucu işgal eder; örnekte ilk üç sıranın üçü de aynı paragraftı, tekilleştirmeden sonra üç farklı bilgi geldi.
- Tekilleştirme belge düzeyinde parçalamadan önce, parça düzeyinde parçalamadan sonra yapılır; bağlam birleştirmede yalnızca bir güvenlik ağı vardır. Her zaman normalleştirme ve temizlikten sonra gelir.
- Birebir kopyalar normalleştirilmiş metnin özetiyle bulunur; SHA-1 yerine SHA-256 ya da BLAKE2 kullanın.
- SimHash her belgeyi 64 bitlik bir parmak izine indirir: örnekte yakın kopyalar 3 bit, ilgisiz belge 34 bit uzaktaydı. Manku ve arkadaşları (WWW 2007) 8 milyar sayfa için 64 bit ve en çok 3 bitlik farkla çalıştı.
- Yakın kopya, aynı bilgi demek değildir: yeni bir sürüm ya da şablondan üretilmiş başka bir belge olabilir.
- Kanonik kopyayı kaynak güvenilirliği, güncellik ve eksiksizlikle seçin; diğer kopyaların konumlarını saklayın.
- Yakın kopyaları farklı yetki listeleri arasında birleştirmeyin ve güvenilmeyen kaynakların güvenilir belgelerin yerini almasına izin vermeyin.
:::

## Kaynaklar

- [Manku, Jain ve Das Sarma (2007): Detecting Near-Duplicates for Web Crawling (WWW 2007, Google Research)](https://research.google/pubs/detecting-near-duplicates-for-web-crawling/)
- [Wikipedia: SimHash](https://en.wikipedia.org/wiki/SimHash)
- [LangChain başvuru belgeleri: index](https://reference.langchain.com/python/langchain-core/indexing/api/index)
- [LlamaIndex belgeleri: Ingestion Pipeline](https://developers.llamaindex.ai/python/framework/module_guides/loading/ingestion_pipeline/)
