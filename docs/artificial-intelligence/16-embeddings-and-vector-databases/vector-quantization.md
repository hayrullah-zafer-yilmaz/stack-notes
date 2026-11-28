---
title: Vektör nicemleme (Vector Quantization)
description: Vektörleri daha az bitle saklamanın nedeni ve bellek hesabı, float32 sayıların baytları, skaler nicemleme (float32'den 8 bite) ve kalibrasyon, ikili nicemleme ve Hamming uzaklığı, tam vektörlerle yeniden skorlama, Python'da standart kütüphaneyle duyarlılık ölçümü, kod kitabı ve k-ortalamalar fikri, çarpım nicemlemeye geçiş ve tuzaklar.
---

# Vektör nicemleme (Vector Quantization)

Bir milyon tane 1024 boyutlu gömme vektörü, olduğu gibi saklandığında yaklaşık 4 GB yer kaplar. Koleksiyon yüz milyona çıkınca bu 400 GB olur ve aramada bu verinin büyük kısmını okumak gerekir. Nicemleme (**quantization**), her sayıyı daha az bitle yazarak bu yükü azaltır. Bu sayfada en yaygın iki yolu, skaler ve ikili nicemlemeyi, standart kütüphaneyle baştan yazacak, kaybedilen doğruluğu ölçecek ve "yeniden skorlama" ile bu kaybın nasıl geri kazanıldığını göreceksiniz.

::: info Bu konuda
- Neden nicemleme? Bellek hesabı
- Bir float32 sayı bellekte nasıl durur?
- Skaler nicemleme: 4 bayttan 1 bayta
- İkili nicemleme: her boyuta tek bit ve Hamming uzaklığı
- Yeniden skorlama: kaybı geri kazanmak
- Kod kitabı ve k-ortalamalar: "vektör nicemleme"nin asıl anlamı
- Tuzaklar
:::

## Neden nicemleme?

Gömme vektörlerindeki her sayı genellikle 32 bitlik bir ondalıklı sayıdır (**float32**) ve 4 bayt yer kaplar. Bir vektörün boyutu (**dimension**) d ise vektör `4 × d` bayt eder. Koleksiyonun toplam boyutu da vektör sayısıyla çarpılır:

```text
1.000.000 vektör × 1024 boyut × 4 bayt = 4.096.000.000 bayt ≈ 4,1 GB   (float32)
1.000.000 vektör × 1024 boyut × 1 bayt = 1.024.000.000 bayt ≈ 1,0 GB   (8 bit)
1.000.000 vektör × 1024 boyut ÷ 8      =   128.000.000 bayt ≈ 128 MB   (1 bit)
```

Bellek, bir vektör aramasının en pahalı kaynaklarından biridir. Vektörler hızlı arama için çoğu zaman RAM'de tutulur ve RAM diske göre çok pahalıdır. Ayrıca arama sırasında işlemcinin bellekten okuması gereken veri azaldıkça arama da hızlanır. Nicemleme bu iki kazancı birlikte getirir. Bedeli, her sayının artık tam değil yaklaşık saklanmasıdır.

Sorunu çözmenin başka bir yolu, vektörün boyut sayısını azaltmaktır; bu yol [Gömme boyutları](./embedding-dimensions) konusunda anlatılır. Nicemleme ise boyut sayısını değiştirmez; her boyutu daha az bitle yazar. İki yol birlikte de kullanılabilir.

::: tip Akılda tutun
Bir koleksiyonun bellek ihtiyacı `N × d × (sayı başına bayt)`'tır. Nicemleme son çarpanı küçültür: float32'nin 4 baytından 1 bayta (skaler) ya da 1/8 bayta (ikili).
:::

## Bir float32 sayı bellekte nasıl durur?

Önce nicemlemenin neyi sıkıştırdığına bakalım. Python'un `array` modülü sayıları bir Python listesinden farklı olarak, C dilindeki gibi uç uca ve sabit boyutta saklar. `struct` modülü ise bir sayıyı bayt dizisine çevirir. İkisini kullanarak bir vektörün gerçekte kaç bayt tuttuğunu görelim.

```python
import struct
from array import array

vektor = [0.12, -0.53, 0.88, 0.07, -0.31, 0.45, -0.97, 0.26]

tam = array("f", vektor)
print(tam.itemsize, "bayt x", len(tam), "=", tam.itemsize * len(tam), "bayt")
print(struct.pack("<f", 0.12).hex(" "))
print(struct.unpack("<f", struct.pack("<f", 0.12))[0])
```

```text
4 bayt x 8 = 32 bayt
8f c2 f5 3d
0.11999999731779099
```

- `array("f", ...)` her sayıyı bir float32 olarak saklar. `itemsize` bir elemanın bayt sayısını verir: 4. Sekiz boyutlu vektörümüz 32 bayt eder.
- `struct.pack("<f", 0.12)` sayıyı dört bayta çevirir; `hex(" ")` bu baytları on altılık tabanda gösterir. `<` baytların küçük uçtan başlayarak (**little-endian**) yazılacağını söyler.
- Üçüncü satır ilginç: 0,12'yi float32'ye çevirip geri okuyunca 0,11999999731779099 çıktı. float32 bile 0,12'yi tam saklayamaz; zaten yaklaşık bir gösterimdir. Nicemleme bu yaklaşıklığı bir adım daha ileri götürür.

## Skaler nicemleme

Skaler nicemleme (**scalar quantization**), her sayıyı ayrı ayrı (tek tek, yani "skaler" olarak) daha az bitle yazar. En yaygın biçimi 8 bittir: her sayı 256 farklı değerden birine yuvarlanır ve 1 baytta saklanır.

Yöntem bir cetvel gibi çalışır. Sayıların alabileceği aralığı, örneğin -1 ile 1 arasını, 255 eşit adıma bölersiniz. Her sayıyı en yakın çizgiye yuvarlar ve yalnızca çizginin numarasını (0 ile 255 arasında) saklarsınız. Geri çevirirken numarayı yeniden ondalıklı sayıya dönüştürürsünüz.

```text
adım     = (üst - alt) / 255
kod      = yuvarla((x - alt) / adım)        → 0 ile 255 arasında bir tamsayı
geri     = alt + kod × adım
en büyük hata = adım / 2
```

Elle bir örnek: aralık -1 ile 1 ise adım `2 / 255 ≈ 0,00784`'tür. x = 0,12 için `(0.12 - (-1)) / 0.00784 = 1.12 / 0.00784 ≈ 142,8` olur ve en yakın tamsayı 143'tür. Geri çevirince `-1 + 143 × 0.00784 ≈ 0,1216` elde edilir. Hata 0,0016; adımın yarısından küçük.

<VecQuantScalarDiagram />

Aynı hesabı koda dökelim ve bütün vektöre uygulayalım:

```python
alt, ust = -1.0, 1.0
adim = (ust - alt) / 255


def nicemle(x):
    return round((min(max(x, alt), ust) - alt) / adim)


def geri_cevir(kod):
    return alt + kod * adim


kodlar = array("B", (nicemle(x) for x in vektor))
print(list(kodlar), kodlar.itemsize * len(kodlar), "bayt")
geri = [geri_cevir(k) for k in kodlar]
print([round(x, 4) for x in geri])
print("en büyük hata:", round(max(abs(a - b) for a, b in zip(vektor, geri)), 4), "yarım adım:", round(adim / 2, 4))
```

```text
[143, 60, 240, 136, 88, 185, 4, 161] 8 bayt
[0.1216, -0.5294, 0.8824, 0.0667, -0.3098, 0.451, -0.9686, 0.2627]
en büyük hata: 0.0033 yarım adım: 0.0039
```

Bu kod önceki bloğun devamıdır ve `array` ile `vektor` tanımlarını kullanır.

- `nicemle` önce sayıyı `min(max(x, alt), ust)` ile aralığın içine kırpar. Aralığın dışında kalan bir sayı olursa 0'ın altına ya da 255'in üstüne taşmaz; en uç koda yapışır.
- `array("B", ...)` her kodu işaretsiz 1 baytlık bir tamsayı olarak saklar. Vektör 32 bayttan 8 bayta indi: dört kat küçüldü.
- En büyük hata 0,0033 çıktı ve beklendiği gibi yarım adımdan (0,0039) küçük.

Bazı kütüphaneler aynı fikri -128 ile 127 arasında işaretli tamsayılarla (**int8**) uygular. Kodlar farklı görünür ama yöntem aynıdır: 256 seviye, 1 bayt.

### Aralığı seçmek: kalibrasyon

Yukarıda aralığı -1 ile 1 diye varsaydık. Gerçek gömme vektörlerinde her boyutun değerleri bu aralığın küçük bir kısmında toplanabilir. Aralık gereğinden genişse, 256 seviyenin çoğu boşa gider ve adım büyür. Bu yüzden aralık çoğu zaman veriden, her boyut için ayrı ayrı seçilir: örnek bir vektör kümesinde her boyutun en küçük ve en büyük değeri bulunur. Buna kalibrasyon (**calibration**) denir.

Aşağıdaki deney daha büyük bir koleksiyon üzerinde hem skaler hem ikili nicemlemenin doğruluğunu kesin aramaya karşı ölçüyor. 64 boyutlu 5.000 vektör, 50 rastgele merkezin çevresinde üretildi; 30 sorgu da koleksiyondaki vektörlerin biraz değiştirilmiş kopyaları. Kalibrasyon her boyutun koleksiyondaki en küçük ve en büyük değeriyle yapılıyor. Gerçek modeller yüzlerce ya da binlerce boyutlu vektör üretir; buradaki küçük vektörler yalnızca yöntemi göstermek içindir.

```python
import heapq
import math
import random
from array import array

rastgele = random.Random(3)
N, d, k = 5_000, 64, 10


def normallestir(v):
    uzunluk = math.sqrt(sum(x * x for x in v))
    return [x / uzunluk for x in v]


def nokta(a, b):
    return sum(x * y for x, y in zip(a, b))


merkezler = [[rastgele.gauss(0, 1) for _ in range(d)] for _ in range(50)]
veritabani = [
    normallestir([x + rastgele.gauss(0, 0.7) for x in rastgele.choice(merkezler)])
    for _ in range(N)
]
sorgular = [
    normallestir([x + rastgele.gauss(0, 0.1) for x in rastgele.choice(veritabani)])
    for _ in range(30)
]

altlar = [min(v[j] for v in veritabani) for j in range(d)]
ustler = [max(v[j] for v in veritabani) for j in range(d)]


def int8_kodla(v):
    return array("B", (
        round((min(max(x, a), u) - a) / (u - a) * 255) for x, a, u in zip(v, altlar, ustler)
    ))


def int8_coz(kodlar):
    return [a + kod / 255 * (u - a) for kod, a, u in zip(kodlar, altlar, ustler)]


def ikili_kodla(v):
    kod = 0
    for x in v:
        kod = (kod << 1) | (x > 0)
    return kod


def hamming(a, b):
    return (a ^ b).bit_count()


int8_db = [int8_kodla(v) for v in veritabani]
int8_cozulmus = [int8_coz(k8) for k8 in int8_db]
ikili_db = [ikili_kodla(v) for v in veritabani]

print("float32:", N * d * 4, "bayt")
print("int8:   ", sum(len(k8) for k8 in int8_db), "bayt")
print("ikili:  ", N * d // 8, "bayt")


def kesin(sorgu):
    return {i for _, i in heapq.nlargest(k, ((nokta(sorgu, v), i) for i, v in enumerate(veritabani)))}


def int8_ara(sorgu):
    return {i for _, i in heapq.nlargest(k, ((nokta(sorgu, v), i) for i, v in enumerate(int8_cozulmus)))}


def ikili_ara(sorgu, aday_sayisi):
    q = ikili_kodla(sorgu)
    adaylar = heapq.nsmallest(aday_sayisi, range(N), key=lambda i: hamming(q, ikili_db[i]))
    return {i for _, i in heapq.nlargest(k, ((nokta(sorgu, veritabani[i]), i) for i in adaylar))}


def ortalama_recall(arama):
    return sum(len(arama(s) & kesin(s)) for s in sorgular) / (k * len(sorgular))


print(f"int8 recall@10:                 {ortalama_recall(int8_ara):.2f}")
print(f"ikili, yalnızca Hamming:        {ortalama_recall(lambda s: ikili_ara(s, k)):.2f}")
print(f"ikili + 40 adayı yeniden skor:  {ortalama_recall(lambda s: ikili_ara(s, 40)):.2f}")
print(f"ikili + 100 adayı yeniden skor: {ortalama_recall(lambda s: ikili_ara(s, 100)):.2f}")
```

```text
float32: 1280000 bayt
int8:    320000 bayt
ikili:   40000 bayt
int8 recall@10:                 0.99
ikili, yalnızca Hamming:        0.33
ikili + 40 adayı yeniden skor:  0.68
ikili + 100 adayı yeniden skor: 0.89
```

Şimdilik yalnızca skaler kısma bakalım; ikili kısmı bir sonraki başlıkta açıklayacağız.

- `altlar` ve `ustler` her boyutun koleksiyondaki en küçük ve en büyük değeridir. `int8_kodla` her boyutu kendi aralığına göre 0 ile 255 arasına yerleştirir.
- `int8_ara` aramayı, kodlardan geri çevrilmiş (yaklaşık) vektörlerle yapar. Bellek dörtte bire indi: 1.280.000 bayttan 320.000 bayta.
- recall@10 değeri 0,99: 30 sorgunun toplam 300 gerçek komşusundan yalnızca 3'ü kaçırıldı. recall@10'un tanımı [Yaklaşık en yakın komşu araması](./approximate-nearest-neighbor) konusundadır.

Skaler nicemleme, dört kat bellek kazancına karşı genellikle çok az doğruluk kaybettirir. Bu yüzden birçok vektör veritabanında ilk denenen sıkıştırma yöntemidir. FAISS'in indeks listesi (2026) bu yöntemi `IndexScalarQuantizer` olarak tanımlar: `"SQ8"` biçiminde vektör başına d bayt kullanır ve 6 bitlik ve 4 bitlik çeşitleri de vardır.

::: tip Akılda tutun
Skaler nicemleme her sayıyı 256 seviyeden birine yuvarlar ve 1 baytta saklar: dört kat küçülme, genellikle küçük bir doğruluk kaybı. Aralık, örnek veriden her boyut için ayrı seçilir.
:::

## İkili nicemleme

İkili nicemleme (**binary quantization**) en uç noktadır: her sayıdan yalnızca işaretini saklar. Sayı 0'dan büyükse 1, değilse 0. 1024 boyutlu bir vektör 1024 bit, yani 128 bayt olur; float32'ye göre 32 kat küçülür.

Yukarıdaki koddaki `ikili_kodla` bunu yapar: her boyut için `x > 0` sonucunu bir bit olarak ekler ve bütün bitleri tek bir Python tamsayısında toplar. 64 boyutlu bir vektör 64 bitlik bir tamsayıya dönüşür.

İki ikili kod arasındaki uzaklık Hamming uzaklığıyla (**Hamming distance**) ölçülür: iki bit dizisinde farklı olan bit sayısı. Hesabı çok ucuzdur:

1. İki kodu XOR (**exclusive or**, `^`) işleminden geçirin. XOR, iki bit farklıysa 1, aynıysa 0 verir.
2. Sonuçtaki 1'leri sayın. Python 3.10'dan beri tamsayıların `bit_count()` metodu bunu yapar.

Elle bir örnek: `10110` ile `10011` kodlarında XOR `00101` verir. İçinde iki tane 1 var; Hamming uzaklığı 2'dir. Bu iki işlem, işlemcilerde tek komutla yapılabilir. Bu yüzden ikili kodlarla arama, ondalıklı sayılarla nokta çarpımından çok daha hızlıdır.

<VecQuantBinaryDiagram />

Deneyin çıktısına dönelim. Yalnızca Hamming uzaklığıyla arama yapınca recall@10 0,33'te kaldı: gerçek komşuların üçte biri. Bellek 1.280.000 bayttan 40.000 bayta indi, ama her sayıdan yalnızca işaretini saklamak çok bilgi kaybettirdi.

Bu sonuç 64 boyuta özgüdür ve kötümserdir. Boyut arttıkça ikili kodlar daha çok bilgi taşır. Hugging Face'in Mart 2024 tarihli "Binary and Scalar Embedding Quantization" yazısı (Shakir, Aarsen ve Lee), 1024 boyutlu `mxbai-embed-large-v1` modeliyle MTEB'in getirme görevlerinde ikili nicemlemenin yeniden skorlama olmadan başarımın yaklaşık %92,5'ini koruduğunu bildirir. MTEB [Gömme değerlendirme](./embedding-evaluation) konusunda anlatılır.

## Yeniden skorlama

İkili kodların asıl gücü, tek başına değil, iki aşamalı bir aramada ortaya çıkar:

1. **Aday toplama:** Sorguyu da ikili koda çevirin ve Hamming uzaklığıyla en yakın, k'dan daha fazla adayı (örneğin 4k ya da 10k) bulun. Bu adım çok ucuzdur.
2. **Yeniden skorlama (rescoring):** Yalnızca bu adayların tam float32 vektörlerini okuyun, sorguyla gerçek benzerliklerini hesaplayın ve en iyi k'yı seçin.

Deneyde `ikili_ara(s, 40)` ve `ikili_ara(s, 100)` tam bunu yapıyor. 40 adayla duyarlılık 0,33'ten 0,68'e, 100 adayla 0,89'a çıktı. Tam vektörlerle yalnızca 100 vektör karşılaştırıldı, yani koleksiyonun %2'si.

Bunun bir koşulu var: tam vektörlerin bir yerde saklanması gerekir. Ama yalnızca adaylar için okunacakları için RAM'de değil, daha ucuz olan diskte durabilirler. Hızlı arama için gereken RAM ikili kodlar kadardır.

Hugging Face yazısı aynı modelle, yeniden skorlamanın ikili nicemlemede korunan başarımı yaklaşık %96'ya çıkardığını, 8 bitlik skaler nicemlemenin ise yeniden skorlamasız yaklaşık %97'sini koruduğunu bildirir. Yazıdaki örnek düzende 41 milyon Wikipedia metninin ikili indeksi yaklaşık 5,2 GB bellek kullanırken, float32 ile aynı arama için yaklaşık 200 GB gerektiği belirtilir. Aynı yazı önemli bir uyarı da yapar: nicemleme bütün modellerde aynı iyi çalışmaz; denenen `e5-base-v2` modeli belirgin biçimde başarım kaybetmiştir.

<VecQuantRescoreDiagram />

::: tip Akılda tutun
İkili kodları aday toplamak için, tam vektörleri son sıralama için kullanın. Ucuz bir ilk aşama ile pahalı ama küçük bir ikinci aşamayı birleştirmek, belleğin büyük kısmını kurtarırken duyarlılığın büyük kısmını geri kazandırır.
:::

## Kod kitabı: "vektör nicemleme"nin asıl anlamı

Şimdiye kadar her sayıyı tek tek nicemledik. Klasik anlamıyla vektör nicemleme (**vector quantization**) ise bütün bir vektörü tek bir birim olarak nicemler. Fikir şudur: veriyi temsil eden sınırlı sayıda örnek vektör seçin. Bu örnek vektörlerin listesine kod kitabı (**codebook**), her birine merkez (**centroid**) denir. Sonra her vektörü, kendisine en yakın merkezin numarasıyla saklayın. 256 merkezli bir kod kitabında her vektör tek bir baytla, yani 0 ile 255 arasında bir numarayla temsil edilir; boyutu kaç olursa olsun.

Merkezleri seçmenin klasik yolu k-ortalamalar (**k-means**) kümelemesidir:

1. Rastgele k nokta seçip başlangıç merkezi yapın.
2. Her noktayı en yakın merkeze atayın.
3. Her merkezi, kendisine atanan noktaların ortalamasına taşıyın.
4. 2. ve 3. adımları birkaç tur tekrarlayın.

Kümeleme Makine öğrenmesi bölümünde (Bölüm 4) ayrıntılı anlatılacak. Aşağıdaki kod fikri iki boyutlu 200 nokta üzerinde gösteriyor: k-ortalamalarla kod kitabı kuruluyor, her nokta en yakın merkezin numarasıyla kodlanıyor ve noktanın kendisi ile merkezi arasındaki ortalama uzaklık, yani nicemleme hatası ölçülüyor.

```python
import math
import random

rastgele = random.Random(5)
noktalar = []
for mx, my in [(1, 1), (4, 1), (2.5, 4), (5, 4.5)]:
    noktalar += [(rastgele.gauss(mx, 0.5), rastgele.gauss(my, 0.5)) for _ in range(50)]


def uzaklik2(a, b):
    return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2


def kmeans(noktalar, k, tur=10):
    merkezler = rastgele.sample(noktalar, k)
    for _ in range(tur):
        gruplar = [[] for _ in range(k)]
        for p in noktalar:
            en_yakin = min(range(k), key=lambda j: uzaklik2(p, merkezler[j]))
            gruplar[en_yakin].append(p)
        merkezler = [
            (sum(x for x, _ in g) / len(g), sum(y for _, y in g) / len(g)) if g else merkezler[j]
            for j, g in enumerate(gruplar)
        ]
    return merkezler


def kodla(p, kod_kitabi):
    return min(range(len(kod_kitabi)), key=lambda j: uzaklik2(p, kod_kitabi[j]))


for k in (4, 16, 64):
    kod_kitabi = kmeans(noktalar, k)
    kodlar = [kodla(p, kod_kitabi) for p in noktalar]
    hata = sum(math.sqrt(uzaklik2(p, kod_kitabi[c])) for p, c in zip(noktalar, kodlar)) / len(noktalar)
    bit = math.ceil(math.log2(k))
    print(f"k={k:>2}  kod başına {bit} bit  ortalama hata {hata:.3f}")

kod_kitabi = kmeans(noktalar, 4)
print([(round(x, 2), round(y, 2)) for x, y in kod_kitabi])
ornek = noktalar[0]
print((round(ornek[0], 2), round(ornek[1], 2)), "->", kodla(ornek, kod_kitabi))
```

```text
k= 4  kod başına 2 bit  ortalama hata 0.655
k=16  kod başına 4 bit  ortalama hata 0.345
k=64  kod başına 6 bit  ortalama hata 0.145
[(4.99, 4.55), (3.94, 0.96), (1.07, 1.0), (2.49, 4.01)]
(0.41, 0.43) -> 2
```

- Noktalar dört grup halinde üretildi: (1, 1), (4, 1), (2,5; 4) ve (5; 4,5) çevresinde.
- `kmeans` yukarıdaki dört adımı 10 tur uygular. `if g else merkezler[j]` ifadesi, hiç nokta atanmamış bir merkezi olduğu yerde bırakır; yoksa sıfıra bölme hatası olurdu.
- `kodla` bir noktayı en yakın merkezin numarasına çevirir. Saklanan şey artık iki ondalıklı sayı değil, yalnızca bu numaradır.
- k merkez için gereken bit sayısı `log2(k)`'dır: 2'nin kaçıncı kuvvetinin k ettiğini söyler. 4 merkez için 2 bit (2² = 4), 64 merkez için 6 bit (2⁶ = 64).

Son iki satır kod kitabının kendisini gösteriyor: k-ortalamalar dört grubun merkezlerini neredeyse tam buldu. (0,41; 0,43) noktası, (1,07; 1,0) merkezine en yakın olduğu için 2 numarasıyla kodlandı.

Tablonun asıl dersi şu: kod kitabı büyüdükçe hata küçülür. 4 merkezde ortalama hata 0,655 iken 64 merkezde 0,145'e indi. Ama yüksek boyutta düşük hata için gereken merkez sayısı çok hızlı büyür; milyonlarca merkezli bir kod kitabını hem eğitmek hem de her vektör için en yakın merkezi aramak pratik değildir.

Çarpım nicemleme (**product quantization**, PQ) bu sorunu vektörü parçalara bölerek çözer: her parçanın kendi küçük kod kitabı olur ve vektörün kodu, parçaların kodlarının art arda dizilmesidir. 8 parça ve parça başına 256 merkezle 8 bayt kod, 256⁸ farklı vektörü temsil edebilir. Ayrıntılar [Çarpım nicemleme](./product-quantization) konusundadır. Aynı k-ortalamalar fikri, kümeleme tabanlı [IVF](./ivf) indeksinde de aranacak bölgeyi seçmek için kullanılır.

<VecQuantCodebookDiagram />

::: tip Akılda tutun
Kod kitabıyla nicemlemede her vektör, en yakın merkezin numarasıyla saklanır. Merkez sayısı arttıkça hata azalır ama kod kitabı büyür; çarpım nicemleme bu dengeyi vektörü parçalara bölerek kurar.
:::

## Hangi yöntem ne zaman?

| Yöntem | Vektör başına (d = 1024) | Float32'ye göre | Ne zaman? |
| --- | --- | --- | --- |
| float32 | 4.096 bayt | 1 kat | Koleksiyon küçükse ya da en yüksek doğruluk gerekiyorsa |
| Skaler (8 bit) | 1.024 bayt | 4 kat küçük | Çoğu durumda güvenli ilk adım |
| İkili (1 bit) + yeniden skorlama | 128 bayt (RAM) + tam vektörler (disk) | 32 kat küçük (RAM) | Çok büyük koleksiyonlar; model ikili nicemlemeye uygunsa |
| Çarpım nicemleme | Ayara bağlı, örneğin 8–64 bayt | Çok daha küçük | Çok büyük koleksiyonlar; [Çarpım nicemleme](./product-quantization) ve [IVF-PQ](./ivf-pq) |

Hangi yöntemi seçerseniz seçin, kararı tahminle değil ölçümle verin: kendi vektörleriniz ve kendi sorgularınızla, nicemlenmiş aramanın sonuçlarını kesin aramayla karşılaştırın. Ölçüm yöntemi [İndeks duyarlılığı](./index-recall) konusundadır.

## Tuzaklar

::: warning Aykırı değerler kalibrasyonu bozar
Skaler nicemlemede aralık en küçük ve en büyük değerden seçilirse, tek bir aykırı değer aralığı çok genişletir. Adım büyür ve geri kalan bütün değerler birkaç seviyeye sıkışır. Aralığı en uç değerler yerine yüzdeliklerle (örneğin değerlerin %1'i ile %99'u) seçmek ya da kalibrasyon için temsili ve yeterince büyük bir örnek kullanmak bu sorunu azaltır.
:::

::: warning Her model nicemlemeye aynı tepkiyi vermez
Bazı gömme modelleri nicemlemeyle çok az kaybeder, bazıları belirgin biçimde kötüleşir. Hugging Face'in 2024 yazısında `e5-base-v2` modelinin bu ikinci gruba girdiği bildirilir. Bir modelin belgesi nicemleme önermiyorsa ya da üzerinde test edilmediyse, kendi verinizle ölçmeden üretime almayın.
:::

::: warning Yeniden skorlama için tam vektörleri atmak
İkili nicemlemeye geçerken "nasılsa kodlar var" diye tam vektörleri silmek, yeniden skorlamayı imkansız kılar ve sizi yalnızca Hamming uzaklığının duyarlılığına mahkum eder. Ayrıca ileride başka bir nicemleme ayarına geçmek de gömme modelini bütün koleksiyon üzerinde yeniden çalıştırmayı gerektirir. Tam vektörleri ucuz bir depolama katmanında saklamaya devam edin.
:::

::: warning Nicemlenmiş ve tam skorları karşılaştırmak
Nicemlenmiş vektörlerle hesaplanan skorlar, tam vektörlerle hesaplananlardan biraz farklıdır. Tam vektörlerle seçtiğiniz bir benzerlik eşiğini nicemlenmiş skorlara olduğu gibi uygulamak, beklenmedik sonuçları içeri alabilir ya da iyi sonuçları dışarıda bırakabilir. Eşiği, kullandığınız skorlarla yeniden seçin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Nicemleme | Quantization | Sayıları ya da vektörleri daha az bitle, yaklaşık olarak saklamak. |
| Skaler nicemleme | Scalar quantization | Her sayıyı ayrı ayrı, örneğin 256 seviyeden birine yuvarlamak. |
| İkili nicemleme | Binary quantization | Her sayıdan yalnızca işaretini, tek bir bit olarak saklamak. |
| Kalibrasyon | Calibration | Nicemleme aralığını örnek veriden seçmek. |
| Hamming uzaklığı | Hamming distance | İki bit dizisinde farklı olan bit sayısı. |
| Yeniden skorlama | Rescoring | Nicemlenmiş aramanın adaylarını tam vektörlerle yeniden sıralamak. |
| Kod kitabı | Codebook | Vektörleri temsil eden merkezlerin listesi. |
| Merkez | Centroid | Bir kümenin ortalama noktası; kod kitabının bir elemanı. |
| k-ortalamalar | k-means | Noktaları k kümeye ayırıp merkezleri ortalamaya taşıyan kümeleme yöntemi. |
| Çarpım nicemleme | Product quantization (PQ) | Vektörü parçalara bölüp her parçayı ayrı bir kod kitabıyla nicemlemek. |
| Küçük uçtan sıralama | Little-endian | Çok baytlı bir sayının en düşük baytının önce yazıldığı düzen. |

## Özet

::: tip Özet
- Bir koleksiyonun bellek ihtiyacı `N × d × (sayı başına bayt)`'tır. 1024 boyutlu bir milyon vektör float32 ile yaklaşık 4,1 GB eder.
- Skaler nicemleme her sayıyı 256 seviyeden birine yuvarlar: dört kat küçülme. Denemede recall@10 0,99 çıktı. Aralık, her boyut için örnek veriden seçilir.
- İkili nicemleme her sayıdan yalnızca işaretini saklar: 32 kat küçülme. Uzaklık XOR ve bit sayımıyla, yani Hamming uzaklığıyla, çok ucuza hesaplanır.
- Yalnızca ikili kodlarla arama çok kaçırabilir; ikili kodlarla geniş bir aday listesi toplayıp tam vektörlerle yeniden skorlamak duyarlılığın büyük kısmını geri kazandırır.
- Kod kitabıyla nicemleme her vektörü en yakın merkezin numarasıyla saklar; çarpım nicemleme bu fikri vektörü parçalara bölerek ölçeklendirir.
- Nicemlemenin etkisi modele ve veriye bağlıdır: seçimi kendi verinizde, kesin aramaya karşı ölçerek yapın ve tam vektörleri saklamaya devam edin.
:::

## Kaynaklar

- [Shakir, Aarsen ve Lee (2024): Binary and Scalar Embedding Quantization for Significantly Faster & Cheaper Retrieval (Hugging Face)](https://huggingface.co/blog/embedding-quantization)
- [FAISS wiki: Faiss indexes](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes)
- [Douze ve arkadaşları (2024): The Faiss library (arXiv)](https://arxiv.org/abs/2401.08281)
- [Python belgeleri: array](https://docs.python.org/3/library/array.html)
- [Python belgeleri: struct](https://docs.python.org/3/library/struct.html)
- [Python belgeleri: int.bit_count](https://docs.python.org/3/library/stdtypes.html#int.bit_count)
