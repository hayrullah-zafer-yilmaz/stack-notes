---
title: Çarpım nicemleme (Product Quantization)
description: Çarpım nicemlemenin fikri ve Jégou, Douze ve Schmid'in 2011 makalesi; tek kod kitabının neden yetmediği, vektörü m alt vektöre bölmek ve her parçayı kendi kod kitabıyla kodlamak, Python ile kod kitapları ve bayt kodları, simetrik ve asimetrik uzaklık hesabı, arama tabloları, bellek hesabı, doğruluk kaybı ve yeniden skorlama, m ve bit sayısının seçimi, tuzaklar.
---

# Çarpım nicemleme (Product Quantization)

Bir milyar vektörü bellekte tutmak, her biri 3 KB'lık bir milyar sayı listesini tutmak demektir. Çarpım nicemleme her vektörü birkaç düzine baytlık bir koda sıkıştırır ve sorgu ile kod arasındaki uzaklığı, vektörü geri açmadan, birkaç tablo okumasıyla tahmin eder. Bu sayfada yöntemi adım adım kuracak, standart kütüphaneyle kod kitaplarını eğitecek ve sıkıştırmanın doğruluğa maliyetini ölçeceksiniz.

::: info Bu konuda
- Neden sıkıştırma ve tek bir kod kitabı neden yetmez?
- Vektörü alt vektörlere bölmek ve her parçayı ayrı kodlamak
- Python ile kod kitapları, kodlama ve geri çözme
- Asimetrik uzaklık hesabı ve arama tabloları
- Bellek hesabı: 3.072 bayttan 96 bayta
- Doğruluk kaybı ve yeniden skorlama
- m ve bit sayısını seçmek, tuzaklar
:::

## Neden sıkıştırma?

Gömme vektörleri genellikle float32 sayılarla saklanır: her sayı 4 bayttır. 768 boyutlu bir vektör `768 × 4 = 3.072` bayt, yaklaşık 3 KB yer kaplar. Bir milyon vektör yaklaşık 3,1 GB, bir milyar vektör yaklaşık 3,1 TB eder. Bu büyüklükte bir indeksi tek bir sunucunun belleğine sığdırmak zordur. Bellek de hızlı arama için şarttır.

Sayıları daha az bitle saklamanın en basit yolları skaler nicemleme (her sayıyı 1 bayta indirmek) ve ikili nicemlemedir (her sayıdan yalnızca işaretini tutmak). İkisi de [Vektör nicemleme](./vector-quantization) konusunda anlatılıyor. Aynı sayfa kod kitabı (**codebook**) fikrini de tanıtır: bir vektörü, önceden öğrenilmiş bir merkez listesindeki en yakın merkezin numarasıyla temsil etmek. Çarpım nicemleme bu fikrin büyük ölçekte çalışan halidir.

## Tek bir kod kitabı neden yetmez?

Bir vektörü tek bir kod kitabıyla 64 bitlik bir koda indirmek istediğinizi düşünün. 64 bitle `2^64` farklı numara yazılabilir, yani kod kitabında `2^64` merkez olmalıdır. Bu yaklaşık 18 kentilyon (18 × 10^18) merkez demektir.

Jégou, Douze ve Schmid'in "Product Quantization for Nearest Neighbor Search" makalesi (IEEE TPAMI, 2011) tam bu örneği verir. 128 boyutlu SIFT görüntü tanımlayıcıları için 64 bitlik bir kod, boyut başına yalnızca yarım bit eder. Ama bu kadar merkezi k-ortalamalarla öğrenmek imkansızdır: hem gereken örnek sayısı hem de hesap, merkez sayısının birkaç katıdır. Merkezleri saklamak bile mümkün değildir.

Çarpım nicemleme bu sorunu böl ve yönet yaklaşımıyla çözer.

## Fikir: vektörü böl, her parçayı ayrı kodla

Makaledeki yöntem şöyledir:

1. D boyutlu vektörü `m` eşit parçaya bölün. Her parça `D / m` boyutlu bir alt vektördür (**sub-vector**). D, m'ye tam bölünmelidir.
2. Her parça konumu için ayrı bir kod kitabı öğrenin: eğitim vektörlerinin o parçaları üzerinde k-ortalamalar çalıştırıp `k*` merkez bulun. Toplam `m` kod kitabı olur.
3. Bir vektörü kodlamak için her parçasını kendi kod kitabındaki en yakın merkezin numarasıyla değiştirin. Kod, `m` tane numaradan oluşur.

`k* = 256` seçilirse her numara 0 ile 255 arasındadır ve tam 1 bayta sığar. Kod `m` bayt olur. Makale de `k* = 256` ve `m = 8` seçimini çoğu zaman makul bulur: 8 baytlık, yani 64 bitlik kod.

Peki bu 64 bitlik kod kaç farklı vektörü temsil edebilir? Her parça 256 değerden birini alır ve parçalar birbirinden bağımsızdır: `256 × 256 × ... × 256 = 256^8 = 2^64`. Tek kod kitabıyla imkansız olan `2^64` merkezin hepsi, yalnızca `8 × 256 = 2.048` küçük merkezle temsil edilir. Yöntemin adı da buradan gelir: olası merkezlerin kümesi, küçük kod kitaplarının Kartezyen çarpımıdır (**Cartesian product**).

<VecPqEncodeDiagram />

::: tip Akılda tutun
Çarpım nicemleme vektörü m parçaya böler ve her parçayı kendi küçük kod kitabıyla 1 baytlık bir numaraya çevirir. Kod m bayttır ve 256^m farklı vektörü temsil edebilir.
:::

## Python ile kod kitapları ve kodlama

Aşağıdaki kod 8 boyutlu 5.000 rastgele vektörü `m = 4` parçaya böler (her parça 2 boyutlu) ve her parça için `K = 16` merkezli bir kod kitabı öğrenir. Gerçek uygulamalarda boyut yüzlerce, `k*` genellikle 256'dır; burada sayıları küçük tuttuk ki k-ortalamalar saf Python'da birkaç saniyede bitsin ve tablolar ekrana sığsın. 16 merkez 4 bite sığar, ama kodu basit tutmak için her numarayı bir baytta saklıyoruz.

Uzaklık olarak kare Öklid uzaklığını (**squared Euclidean distance**) kullanıyoruz: karekök almadan, farkların karelerinin toplamı. Karekök sıralamayı değiştirmediği için en yakın komşular aynı çıkar; makale de pratikte karekök almadığını belirtir. Öklid uzaklığının kendisi [Öklid uzaklığı](./euclidean-distance) konusundadır.

```python
import random

random.seed(11)
BOYUT = 8
m = 4
ALT_BOYUT = BOYUT // m
K = 16

noktalar = [[random.random() for _ in range(BOYUT)] for _ in range(5000)]
sorgular = [[random.random() for _ in range(BOYUT)] for _ in range(100)]


def kare_uzaklik(a, b):
    return sum((x - y) ** 2 for x, y in zip(a, b))


def parca(v, j):
    return v[j * ALT_BOYUT:(j + 1) * ALT_BOYUT]


def en_yakin(v, merkezler):
    return min(range(len(merkezler)), key=lambda c: kare_uzaklik(v, merkezler[c]))


def k_ortalamalar(veriler, k, tur=10):
    merkezler = [list(v) for v in random.sample(veriler, k)]
    for _ in range(tur):
        gruplar = [[] for _ in range(k)]
        for v in veriler:
            gruplar[en_yakin(v, merkezler)].append(v)
        for c, grup in enumerate(gruplar):
            if grup:
                merkezler[c] = [sum(x) / len(grup) for x in zip(*grup)]
    return merkezler


egitim = random.sample(noktalar, 2000)
kod_kitaplari = [k_ortalamalar([parca(v, j) for v in egitim], K) for j in range(m)]


def kodla(v):
    return bytes(en_yakin(parca(v, j), kod_kitaplari[j]) for j in range(m))


def geri_coz(kod):
    sonuc = []
    for j, c in enumerate(kod):
        sonuc.extend(kod_kitaplari[j][c])
    return sonuc


kodlar = [kodla(v) for v in noktalar]

ornek = noktalar[0]
print("vektör :", [round(x, 2) for x in ornek])
print("kod    :", list(kodlar[0]), "→", len(kodlar[0]), "bayt")
print("yaklaşık:", [round(x, 2) for x in geri_coz(kodlar[0])])
print("kare hata:", round(kare_uzaklik(ornek, geri_coz(kodlar[0])), 4))
```

```text
vektör : [0.45, 0.56, 0.92, 0.47, 0.51, 0.59, 0.18, 0.51]
kod    : [3, 11, 1, 15] → 4 bayt
yaklaşık: [0.48, 0.66, 0.85, 0.36, 0.42, 0.55, 0.11, 0.43]
kare hata: 0.0497
```

Kodu adım adım izleyelim:

- `parca(v, j)`, vektörün j. alt vektörünü dilimler: j = 0 için 0. ve 1. sayılar, j = 1 için 2. ve 3. sayılar, vb.
- `kod_kitaplari`, dört ayrı k-ortalamalar çalıştırmasının sonucudur. Her biri yalnızca kendi parça konumundaki 2 boyutlu alt vektörleri görür ve 16 merkez öğrenir.
- `kodla`, her parçayı kendi kitabındaki en yakın merkezin numarasıyla değiştirir. `bytes(...)` bu dört numarayı dört baytlık bir diziye koyar.
- `geri_coz`, her numaranın merkezini kitaptan alıp art arda dizer ve vektörün yaklaşık halini kurar.

İlk vektörün kodu `[3, 11, 1, 15]` çıktı: ilk parça (0,45, 0,56) birinci kitabın 3 numaralı merkezine, ikinci parça (0,92, 0,47) ikinci kitabın 11 numaralı merkezine en yakın. Geri çözülen vektör özgün vektöre yakın ama aynı değil: kare hata 0,0497. Sıkıştırmanın bedeli bu hatadır. 32 baytlık vektör (8 sayı × 4 bayt) 4 bayta indi.

## Asimetrik uzaklık: arama tabloları

Kodlar elimizde. Bir sorgu geldiğinde ona en yakın kodları nasıl buluruz? İki yol vardır ve makale ikisini de tanımlar:

- **Simetrik uzaklık hesabı (SDC):** Sorgu da kodlanır ve iki kodun merkezleri arasındaki uzaklık kullanılır.
- **Asimetrik uzaklık hesabı (ADC, asymmetric distance computation):** Sorgu kodlanmaz, olduğu gibi kalır. Yalnızca veritabanı vektörleri kodludur ve sorgu ile kodun geri çözülmüş hali arasındaki uzaklık hesaplanır.

Makaleye göre ADC belirgin biçimde daha doğrudur ve hemen hemen aynı maliyettedir. SDC'nin tek avantajı sorgunun bellekte daha az yer tutmasıdır; yazarlar çoğu durumda bunun önemsiz olduğunu ve ADC'nin kullanılması gerektiğini yazar. Sorguyu sıkıştırmamak mantıklıdır: sorgu zaten tektir, onu kodlamak yalnızca fazladan hata ekler.

ADC'nin hilesi şudur: geri çözülmüş vektörü hiç kurmadan uzaklığı hesaplamak. Kare uzaklık, parçaların kare uzaklıklarının toplamıdır. Her parça da kendi kitabındaki 16 merkezden biridir. O halde sorgu geldiğinde, her parça için sorgunun o parçasının 16 merkezin her birine kare uzaklığını **bir kez** hesaplayıp bir tabloya yazabilirsiniz. Tablo `m × K` hücrelidir. Sonra her kod için uzaklık, koddaki numaraların gösterdiği `m` hücreyi okuyup toplamaktır.

```python
def uzaklik_tablosu(sorgu):
    return [[kare_uzaklik(parca(sorgu, j), merkez) for merkez in kod_kitaplari[j]]
            for j in range(m)]


def adc(tablo, kod):
    return sum(tablo[j][c] for j, c in enumerate(kod))


tablo = uzaklik_tablosu(sorgular[0])
print("tablo boyutu:", len(tablo), "x", len(tablo[0]))
print("ADC tahmini :", round(adc(tablo, kodlar[0]), 4))
print("gerçek değer:", round(kare_uzaklik(sorgular[0], noktalar[0]), 4))
```

```text
tablo boyutu: 4 x 16
ADC tahmini : 0.9293
gerçek değer: 0.8101
```

`uzaklik_tablosu` 4 satır ve 16 sütunluk tabloyu kurar. `adc`, kodun dört numarasıyla tablonun dört hücresini okur ve toplar. İlk vektör için tahmin 0,9293, gerçek kare uzaklık 0,8101 çıktı. Tahmin kabaca doğru ama kusursuz değil.

<VecPqLookupTableDiagram />

Maliyeti elle hesaplayalım. 768 boyutlu vektörler, `m = 96` ve `k* = 256` olsun. Tablo `96 × 256 = 24.576` hücrelidir ve her hücre 8 boyutlu bir alt vektör uzaklığıdır: toplam `256 × 768 = 196.608` çarpma, yani yaklaşık 256 tam uzaklık hesabı kadar. Bu tablo sorgu başına bir kez kurulur. Sonra her kod için 96 tablo okuması ve toplama yapılır; bir tam uzaklık hesabı ise 768 çarpma ve toplama ister. Kod sayısı milyonlara çıktığında tablonun maliyeti önemsizleşir ve tarama yaklaşık 8 kat daha az aritmetikle, üstelik 32 kat daha az bellek okuyarak yapılır.

::: tip Akılda tutun
ADC'de sorgu sıkıştırılmaz. Sorgu başına bir kez m × k* hücrelik bir tablo kurulur; her kodun uzaklığı, m hücrenin toplamıdır.
:::

## Bellek hesabı

768 boyutlu vektörler için birkaç m değerini ve farklı koleksiyon boylarını hesaplayalım:

```python
GOMME_BOYUTU = 768
ham = GOMME_BOYUTU * 4
print("ham vektör:", ham, "bayt")
for parca_sayisi in [96, 64, 32]:
    print(f"m={parca_sayisi:<3} kod {parca_sayisi} bayt, {ham // parca_sayisi} kat küçük, "
          f"alt vektör {GOMME_BOYUTU // parca_sayisi} boyutlu")

for n in [1_000_000, 100_000_000, 1_000_000_000]:
    print(f"{n:>13,} vektör: ham {n * ham / 1e9:>7,.1f} GB, PQ96 {n * 96 / 1e9:>5,.1f} GB")

kitap_bellegi = 256 * GOMME_BOYUTU * 4
print("bütün kod kitapları:", kitap_bellegi, "bayt")
```

```text
ham vektör: 3072 bayt
m=96  kod 96 bayt, 32 kat küçük, alt vektör 8 boyutlu
m=64  kod 64 bayt, 48 kat küçük, alt vektör 12 boyutlu
m=32  kod 32 bayt, 96 kat küçük, alt vektör 24 boyutlu
    1,000,000 vektör: ham     3.1 GB, PQ96   0.1 GB
  100,000,000 vektör: ham   307.2 GB, PQ96   9.6 GB
1,000,000,000 vektör: ham 3,072.0 GB, PQ96  96.0 GB
bütün kod kitapları: 786432 bayt
```

(Python sayıları binlik ayırıcı olarak virgülle ve ondalık ayırıcı olarak noktayla yazar.) 768 boyutlu bir vektör 3.072 bayttan 96 bayta, yani 32'de birine iner. Bir milyar vektör 3 TB yerine 96 GB tutar; bu, tek bir büyük sunucunun belleğine sığabilecek bir boydur. Kod kitaplarının kendisi önemsizdir: `m × k* × (D / m) × 4 = k* × D × 4` bayt, yani 256 × 768 × 4 = 786.432 bayt, 1 MB'tan az.

Gerçek bir indekste her kodun yanında bir de vektör kimliği saklanır. FAISS'te bu kimlik 8 bayttır, bu yüzden IVF ile birleştirildiğinde vektör başına `m + 8` bayt harcanır ([IVF-PQ indeksi](./ivf-pq)).

## Doğruluk kaybı ve yeniden skorlama

Sıkıştırma bilgi kaybettirir. Bunu ölçelim: her sorgu için 5.000 kodun hepsine ADC uzaklığı hesaplanır, en iyi adaylar seçilir, sonra bu adaylar özgün vektörlerle gerçek uzaklığa göre yeniden sıralanır. Bu ikinci adıma yeniden skorlama (**rescoring**) denir.

```python
dogru_komsular = []
for s in sorgular:
    sirali = sorted(range(len(noktalar)), key=lambda i: kare_uzaklik(s, noktalar[i]))
    dogru_komsular.append(set(sirali[:10]))

for aday_sayisi in [10, 20, 50, 100]:
    bulunan = 0
    for s, gercek in zip(sorgular, dogru_komsular):
        tablo = uzaklik_tablosu(s)
        tahmini = sorted(range(len(kodlar)), key=lambda i: adc(tablo, kodlar[i]))
        adaylar = tahmini[:aday_sayisi]
        yeniden = sorted(adaylar, key=lambda i: kare_uzaklik(s, noktalar[i]))[:10]
        bulunan += len(set(yeniden) & gercek)
    print(f"ADC ile ilk {aday_sayisi:<3} aday, gerçek uzaklıkla yeniden sıralama: "
          f"duyarlılık@10={bulunan / 1000:.3f}")
```

```text
ADC ile ilk 10  aday, gerçek uzaklıkla yeniden sıralama: duyarlılık@10=0.550
ADC ile ilk 20  aday, gerçek uzaklıkla yeniden sıralama: duyarlılık@10=0.767
ADC ile ilk 50  aday, gerçek uzaklıkla yeniden sıralama: duyarlılık@10=0.960
ADC ile ilk 100 aday, gerçek uzaklıkla yeniden sıralama: duyarlılık@10=0.995
```

İlk satır, yalnızca kodlarla yapılan aramadır (10 aday alıp yeniden sıralamak sonucu değiştirmez, yalnızca sırasını düzeltir). Gerçek 10 komşunun yalnızca %55'i bulundu: 16 merkezli kod kitapları, birbirine çok yakın vektörleri ayırt edemeyecek kadar kaba. Ama gerçek komşular genellikle ADC sıralamasında da üst sıralardadır. 50 adayı yeniden skorlamak duyarlılığı 0,960'a, 100 adayı yeniden skorlamak 0,995'e çıkardı. 100 aday, koleksiyonun yalnızca %2'sidir.

Duyarlılık@10 ve ölçümü [İndeks duyarlılığı](./index-recall) konusunda anlatılıyor. Aynı iki aşamalı fikrin skaler ve ikili nicemlemedeki hali [Vektör nicemleme](./vector-quantization) konusunda da var.

::: warning Yeniden skorlama özgün vektörleri ister
Yeniden skorlama için sıkıştırılmamış vektörlerin bir yerde saklanması gerekir. Yalnızca birkaç yüz aday için okunacakları için RAM yerine diskte durabilirler, ama disk okuması gecikmeye eklenir. Sistemi tasarlarken "kodlar bellekte, özgün vektörler diskte" düzenini ve bu okumaların süresini birlikte planlayın. Gecikmenin ölçülmesi [İndeks gecikmesi](./index-latency) konusundadır.
:::

::: tip Akılda tutun
PQ kodları tek başına kaba bir sıralama verir. Kodlarla geniş bir aday listesi toplayıp özgün vektörlerle yeniden skorlamak, belleğin çoğunu kurtarırken duyarlılığın çoğunu geri getirir.
:::

## m ve bit sayısı nasıl seçilir?

Çarpım nicemlemenin iki ayarı vardır: parça sayısı `m` ve her kod kitabının merkez sayısı `k*` (bit sayısıyla söylenirse `nbits`, `k* = 2^nbits`). Kod boyu `m × nbits / 8` bayttır.

- **m büyüdükçe** her alt vektör küçülür, kod uzar, doğruluk artar, bellek artar. D, m'ye tam bölünmelidir.
- **nbits büyüdükçe** her kitapta daha çok merkez olur, doğruluk artar; ama tablo büyür (`m × 2^nbits` hücre) ve kod kitaplarını eğitmek pahalılaşır. Makale, sabit bit bütçesinde az sayıda parça ve çok merkez kullanmanın, çok parça ve az merkez kullanmaktan genellikle daha iyi olduğunu gözlemler; ama tablo önbelleğe sığmayacak kadar büyürse verim düşer.

FAISS'te (sürüm 1.16.0, 2026) PQ, fabrika dizesinde `PQ16` ya da `PQ16x12` gibi yazılır: 16 parça, her biri 12 bit; bit sayısı yazılmazsa 8'dir. FAISS'in indeks seçme rehberi m'nin tipik olarak 64 ya da daha az olduğunu, daha uzun kodlarda skaler nicemlemenin genellikle aynı doğrulukta ve daha hızlı olduğunu belirtir. Rehber ayrıca vektörleri PQ'dan önce döndürerek parçalara daha iyi dağıtan OPQ adlı bir ön dönüşümü ve 4 bitlik kodları SIMD komutlarıyla hızlı tarayan "fast scan" türünü anlatır. FAISS'in genel anlatımı [FAISS](./faiss) sayfasındadır.

Doğru seçim veriye bağlıdır. Birkaç (m, nbits) çiftini kendi verinizde deneyin ve duyarlılık, bellek ve gecikmeyi birlikte karşılaştırın. Yöntemi [İndeks iyileştirme](./index-optimization) konusunda göreceksiniz.

::: warning Kod kitapları veriden öğrenilir
PQ, kullanılmadan önce temsil edici bir örnekle eğitilmelidir. Kod kitaplarını bir gömme modelinin vektörleriyle eğitip başka bir modelin vektörlerini kodlarsanız ya da veri zamanla başka bölgelere kayarsa, kodlama hatası büyür ve duyarlılık sessizce düşer. Modeli değiştirdiğinizde kod kitaplarını yeniden eğitin ve bütün vektörleri yeniden kodlayın.
:::

::: warning PQ, Öklid uzaklığı üzerine kuruludur
Makaledeki ADC, kare Öklid uzaklığını parçalara böler. Modeliniz kosinüs benzerliğiyle kullanılıyorsa vektörleri önce birim uzunluğa getirin; birim vektörlerde Öklid uzaklığına göre sıralama, kosinüs benzerliğine göre sıralamayla aynıdır. Ayrıntılar [Vektör normalleştirme](./vector-normalization) ve [Kosinüs benzerliği](./cosine-similarity) konularında. Kütüphanenizin iç çarpım (**inner product**) için PQ'yu nasıl uyguladığını belgelerinden kontrol edin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Çarpım nicemleme | Product quantization (PQ) | Vektörü parçalara bölüp her parçayı ayrı bir kod kitabıyla kodlama. |
| Alt vektör | Sub-vector | Vektörün D / m boyutlu bir parçası. |
| Kod kitabı | Codebook | Bir parça konumu için öğrenilmiş merkezlerin listesi. |
| Kod | Code | Bir vektörün parça numaralarından oluşan kısa temsili; m bayt. |
| Simetrik uzaklık hesabı | Symmetric distance computation (SDC) | Sorgu da kodlanarak iki kod arasında uzaklık hesabı. |
| Asimetrik uzaklık hesabı | Asymmetric distance computation (ADC) | Sorgu kodlanmadan, sorgu ile kod arasında uzaklık hesabı. |
| Arama tablosu | Lookup table | Sorgu parçalarının bütün merkezlere uzaklıklarını tutan m × k* tablo. |
| Yeniden skorlama | Rescoring | Kodlarla bulunan adayları özgün vektörlerle yeniden sıralama. |
| Kare Öklid uzaklığı | Squared Euclidean distance | Farkların karelerinin toplamı; sıralamayı Öklid uzaklığıyla aynı verir. |

## Özet

::: tip Özet
- Çarpım nicemleme, Jégou, Douze ve Schmid'in 2011 makalesinde tanıtıldı. Vektörü m alt vektöre böler, her parçayı kendi k* merkezli kod kitabıyla kodlar; k* = 256 ile kod m bayttır ve 256^m farklı vektörü temsil eder.
- Tek bir kod kitabıyla 64 bitlik kod 2^64 merkez gerektirirdi; PQ aynı şeyi 8 × 256 küçük merkezle yapar.
- ADC'de sorgu sıkıştırılmaz: sorgu başına bir m × k* tablo kurulur ve her kodun uzaklığı m tablo okumasının toplamıdır. Makaleye göre ADC, SDC'den belirgin biçimde daha doğrudur.
- 768 boyutlu float32 vektör 3.072 bayttır; m = 96 ile kod 96 bayta iner. Bir milyar vektör 3 TB yerine 96 GB tutar.
- Kodlar tek başına kaba bir sıralama verir: Python deneyinde yalnızca kodlarla duyarlılık@10 = 0,550 çıktı; 50 adayı yeniden skorlamak 0,960'a, 100 adayı yeniden skorlamak 0,995'e çıkardı.
- m ve nbits doğruluk ile bellek arasındaki dengeyi kurar. Kod kitapları veriden öğrenilir; model ya da veri değişince yeniden eğitilmelidir.
:::

## Kaynaklar

- [Jégou, Douze ve Schmid (2011): Product Quantization for Nearest Neighbor Search (IEEE TPAMI, PDF kopyası)](https://jatin7gupta.github.io/Product-Quantization/PQ%20NN.pdf)
- [FAISS wiki: Faiss indexes](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes)
- [FAISS wiki: The index factory](https://github.com/facebookresearch/faiss/wiki/The-index-factory)
- [FAISS wiki: Guidelines to choose an index](https://github.com/facebookresearch/faiss/wiki/Guidelines-to-choose-an-index)
- [Douze ve arkadaşları (2024–2025): The Faiss library (arXiv)](https://arxiv.org/abs/2401.08281)
