---
title: Manhattan uzaklığı (Manhattan Distance)
description: Manhattan uzaklığının ızgarada yürüme sezgisi, elle ve Python'da hesaplanması, L1 ve L2 adları, tek büyük farka karşı davranışı ve aykırı değerlere dayanıklılığı, ortanca ile ortalama bağlantısı, yüksek boyutlu ve seyrek verilerde kullanımı, Minkowski uzaklığı ve Chebyshev uzaklığı.
---

# Manhattan uzaklığı (Manhattan Distance)

Manhattan uzaklığı, iki nokta arasındaki boyut farklarının mutlak değerlerini toplar. Adını, sokakları dik açılarla kesişen New York'un Manhattan semtinden alır: orada bir yerden bir yere kuş uçuşu gidemezsiniz, blokların etrafından dolaşırsınız. Bu sayfada Manhattan uzaklığını elle hesaplayacak, Öklid uzaklığından hangi durumlarda farklı karar verdiğini görecek ve onu genelleştiren Minkowski ailesini tanıyacaksınız.

::: info Bu konuda
- Izgarada yürümek: elle hesap
- Python'da Manhattan uzaklığı
- L1 ve L2: adlar nereden geliyor?
- Tek büyük fark ve aykırı değerler
- Ortanca ile ortalama: dayanıklılığın kaynağı
- Nerede kullanılır?
- Minkowski ailesi ve Chebyshev uzaklığı
:::

## Izgarada yürümek

Bir şehir haritası düşünün: sokaklar yatay ve dikey, aralarında binalar var. `a = (1, 2)` kavşağından `b = (4, 6)` kavşağına yürüyeceksiniz. Binaların içinden geçemediğiniz için yalnızca sağa-sola ve yukarı-aşağı gidebilirsiniz.

Yatayda `4 − 1 = 3` blok, dikeyde `6 − 2 = 4` blok yürümeniz gerekir. Toplam:

```text
Manhattan(a, b) = |4 − 1| + |6 − 2| = 3 + 4 = 7
```

Dikey çizgiler (`| |`) mutlak değer (**absolute value**) demektir: sayının işaretini atar. `|−3| = 3`, `|3| = 3`. Mutlak değer gerekir, çünkü `1 − 4 = −3` blok yürümek diye bir şey yoktur; yön ne olursa olsun 3 blok yürürsünüz.

<VecManhattanGridDiagram />

Şekildeki iki yol farklı görünüyor ama ikisi de 7 blok. Izgarada bir noktadan diğerine giden en kısa yolların hepsi aynı uzunluktadır; ne kadar zikzak yaptığınız önemli değildir, yeter ki geri dönmeyin. Kuş uçuşu uzaklık, yani [Öklid uzaklığı](./euclidean-distance), aynı iki nokta için `√(3² + 4²) = 5`'tir. Manhattan uzaklığı hiçbir zaman Öklid uzaklığından küçük olamaz: düz çizgi her zaman en kısa yoldur.

Boyut sayısı artınca formül aynı kalır; her boyuttaki farkın mutlak değeri toplanır:

```text
Manhattan(a, b) = |a₁ − b₁| + |a₂ − b₂| + ... + |aₙ − bₙ|
```

::: tip Akılda tutun
Manhattan uzaklığı = boyut farklarının mutlak değerlerinin toplamı. Kare yok, karekök yok.
:::

## Python'da Manhattan uzaklığı

Python'un `math` modülünde Manhattan uzaklığı için hazır bir fonksiyon yok; `math.dist` yalnızca Öklid uzaklığını hesaplar. Ama tek satırda yazılabilir. Aşağıdaki kod hem yukarıdaki örneği doğruluyor hem de bir sonraki bölümün konusu olan iki noktayı hazırlıyor:

```python
import math


def manhattan(a, b):
    return math.fsum(abs(x - y) for x, y in zip(a, b, strict=True))


a = (1, 2)
b = (4, 6)
print("Manhattan:", manhattan(a, b))
print("Öklid    :", math.dist(a, b))

baslangic = (0, 0, 0, 0)
y = (1, 1, 1, 1)
z = (3, 0, 0, 0)
for ad, v in [("y", y), ("z", z)]:
    print(f"{ad}: Manhattan = {manhattan(baslangic, v)}, Öklid = {math.dist(baslangic, v)}")
```

```text
Manhattan: 7.0
Öklid    : 5.0
y: Manhattan = 4.0, Öklid = 2.0
z: Manhattan = 3.0, Öklid = 3.0
```

`abs` mutlak değeri alır, `math.fsum` toplar. `zip(a, b, strict=True)` iki vektörün boyut sayısı farklıysa `ValueError` verir; `strict` parametresi Python 3.10'da eklendi. Onsuz `zip`, uzun vektörün fazla sayılarını sessizce atardı. İlk iki satır elle bulduğumuz sonuçları doğruluyor. Son iki satır ise ilginç bir şey gösteriyor: Manhattan uzaklığına göre `z` başlangıç noktasına daha yakın (3 < 4), Öklid uzaklığına göre `y` daha yakın (2 < 3). İki ölçü aynı soruya farklı cevap verdi.

## L1 ve L2: adlar nereden geliyor?

Kaynaklarda Manhattan uzaklığına L1 uzaklığı, Öklid uzaklığına L2 uzaklığı denir. Fark, her boyuttaki farka uygulanan kuvvettir:

```text
L1: farkların 1. kuvvetlerini topla, sonucun 1. kökünü al   → |fark| toplamı
L2: farkların 2. kuvvetlerini (karelerini) topla, sonucun 2. kökünü (karekökünü) al
```

Bir vektörün uzunluğu da aynı adlarla anılır: `(3, 4)` vektörünün L1 normu `3 + 4 = 7`, L2 normu `√(9 + 16) = 5`'tir. Gömme vektörlerini normalleştirirken "L2 normalleştirme" dendiğinde, vektörün L2 normuna (Öklid uzunluğuna) bölündüğü kastedilir; [Vektör normalleştirme](./vector-normalization) konusuna bakın. Taksi uzaklığı (**taxicab distance**) ve şehir bloğu uzaklığı (**city block distance**) da Manhattan uzaklığının diğer adlarıdır.

## Tek büyük fark ve aykırı değerler

Önceki çıktıdaki çelişkiyi açalım. Başlangıç noktasından:

- `y = (1, 1, 1, 1)`: dört boyutta birer birimlik dört küçük fark.
- `z = (3, 0, 0, 0)`: tek boyutta üç birimlik tek büyük fark.

Manhattan farkları olduğu gibi toplar: `y` için `1 + 1 + 1 + 1 = 4`, `z` için `3`. Öklid ise önce karelerini alır: `y` için `1 + 1 + 1 + 1 = 4` ve karekökü 2; `z` için `3² = 9` ve karekökü 3. Kare almak büyük farkı büyütür: 3 birimlik fark 9'a, 1 birimlik fark 1'e dönüşür. Öklid uzaklığı tek bir boyuttaki büyük farkı, birçok boyuttaki küçük farklardan çok daha ağır cezalandırır.

<VecManhattanOutlierDiagram />

Bu fark, verinizde aykırı değerler (**outliers**) varsa önem kazanır. Aykırı değer, diğerlerinden belirgin biçimde farklı, çoğu zaman bir ölçüm ya da kayıt hatasından doğan değerdir: yanlışlıkla 1.000 yazılmış bir yaş, bozuk bir sensörden gelen bir okuma. Öklid uzaklığında tek bir aykırı boyut, kare alındığı için uzaklığı tek başına belirleyebilir. Manhattan uzaklığında ise o boyut yalnızca kendi farkı kadar katkı yapar.

### Ortanca ile ortalama: dayanıklılığın kaynağı

Bu davranışın ardında basit bir istatistik gerçeği var. Bir sayı listesine "en yakın" tek bir sayı seçmek istediğinizi düşünün:

- Mutlak farkların toplamını (Manhattan fikri) en küçük yapan sayı **ortancadır** (**median**): sayılar sıralandığında ortada kalan sayı.
- Farkların karelerinin toplamını (Öklid fikri) en küçük yapan sayı **ortalamadır** (**mean**).

Ortalama aykırı değerlere çok duyarlıdır, ortanca değildir. Aşağıdaki kod bunu `[1, 2, 3, 4, 100]` listesiyle gösteriyor. 100, listenin aykırı değeri:

```python
import statistics

degerler = [1, 2, 3, 4, 100]


def mutlak_fark_toplami(m):
    return sum(abs(x - m) for x in degerler)


def kare_fark_toplami(m):
    return sum((x - m) ** 2 for x in degerler)


ortanca = statistics.median(degerler)
ortalama = statistics.mean(degerler)
print("ortanca :", ortanca, " mutlak:", mutlak_fark_toplami(ortanca), " kare:", kare_fark_toplami(ortanca))
print("ortalama:", ortalama, "mutlak:", mutlak_fark_toplami(ortalama), "kare:", kare_fark_toplami(ortalama))
```

```text
ortanca : 3  mutlak: 101  kare: 9415
ortalama: 22 mutlak: 156 kare: 7610
```

Ortanca 3, yani listenin "tipik" değeri. Ortalama ise 22; tek bir aykırı değer onu listedeki hiçbir sayıya benzemeyen bir yere çekti. Çıktı her ölçünün kendi kazananını seçtiğini doğruluyor: mutlak farklar toplamında ortanca daha iyi (101 < 156), kareler toplamında ortalama daha iyi (7610 < 9415). Manhattan uzaklığının aykırı değerlere dayanıklı (**robust**) olmasının kaynağı budur: ortanca gibi davranır.

::: warning Manhattan uzaklığı da ölçek farkına duyarlıdır
Manhattan kare almadığı için aykırı değerlere daha dayanıklıdır, ama her boyutu hala aynı birimde sayar. Yaşı yıl, geliri TL olarak tutan bir vektörde gelir farkları yine uzaklığı ezer. Farklı birimlerdeki özellikleri, [Öklid uzaklığı](./euclidean-distance) sayfasında gösterildiği gibi, önce standartlaştırın.
:::

::: tip Akılda tutun
Öklid büyük farkları kare alarak büyütür; Manhattan farkları olduğu gibi toplar. Tek boyuttaki aykırı değerler Manhattan'ı daha az etkiler.
:::

## Nerede kullanılır?

Metin gömme vektörleriyle anlamsal aramada Manhattan uzaklığı nadiren varsayılan seçimdir; çoğu gömme modeli kosinüs ya da nokta çarpımıyla kullanılmak üzere eğitilir. Manhattan uzaklığı daha çok şu durumlarda karşınıza çıkar:

- **Yüksek boyutlu veriler.** Aggarwal, Hinneburg ve Keim'in 2001 tarihli "On the Surprising Behavior of Distance Metrics in High Dimensional Space" çalışması, yüksek boyutta uzaklıkların anlamlılığının kullanılan normun kuvvetine (`p`) bağlı olduğunu ve yüksek boyutlu veri madenciliği uygulamalarında L1 normunun L2'ye göre tutarlı biçimde daha tercih edilir olduğunu savunur. Yüksek boyutta bütün noktalar birbirine yaklaşık aynı uzaklıkta görünmeye başlar; düşük `p` değerleri bu etkiyi daha az yaşar.
- **Seyrek özellikler.** Çoğu boyutu sıfır olan sayım vektörlerinde (örneğin sözcük sayıları) Manhattan uzaklığı, iki vektörün farklı olduğu boyutlardaki farkları doğrudan toplar. Seyrek vektörler [Seyrek gömme vektörleri](./sparse-embeddings) konusunda anlatılıyor.
- **Aykırı değer içeren sayısal özellikler.** Sensör okumaları ya da kullanıcı davranış verileri gibi, tek bir boyutta büyük sıçramaların görülebildiği tablolarda.
- **Gerçekten ızgara üzerinde hareket edilen problemler.** Bir depo robotunun raflar arasındaki yolu ya da bir oyun haritasında kare kare hareket. Bu tür problemlerde Manhattan uzaklığı arama algoritmalarında sezgisel bir tahmin olarak da kullanılır; [A* araması](../03-fundamentals/a-star-search) konusuna bakın.

Vektör arama araçlarının bir kısmı L1'i de destekler. Faiss belgeleri, `IndexFlat` ve `IndexHNSW` gibi indekslerin L1, L∞ ve genel Lp ölçülerini desteklediğini yazar. Qdrant belgeleri (2026) ise Manhattan uzaklığının 1.7 sürümünden beri desteklendiğini belirtir. Desteklenen ölçüler araçtan araca değişir; seçmeden önce belgelere bakın.

## Minkowski ailesi ve Chebyshev uzaklığı

L1 ve L2, tek bir formülün iki özel halidir. Minkowski uzaklığı (**Minkowski distance**), `p` adlı bir sayıyla bu aileyi genelleştirir:

```text
Minkowski(a, b, p) = (|a₁ − b₁|ᵖ + |a₂ − b₂|ᵖ + ... + |aₙ − bₙ|ᵖ)^(1/p)
```

- `p = 1`: Manhattan uzaklığı.
- `p = 2`: Öklid uzaklığı.
- `p` sonsuza giderken: en büyük kuvvet diğerlerini ezer ve uzaklık, **en büyük tek farka** eşit olur. Buna Chebyshev uzaklığı (**Chebyshev distance**) ya da L∞ denir. Satranç tahtasında bir şahın bir kareden diğerine kaç hamlede gideceği Chebyshev uzaklığıdır, çünkü şah çapraz da gidebilir.

```python
import math


def minkowski(a, b, p):
    farklar = [abs(x - y) for x, y in zip(a, b, strict=True)]
    if p == math.inf:
        return max(farklar)
    return math.fsum(f ** p for f in farklar) ** (1 / p)


a = (1, 2)
b = (4, 6)
for p in (1, 2, 3, math.inf):
    print(f"p = {p}: {minkowski(a, b, p):.3f}")
print("math.dist:", math.dist(a, b))
```

```text
p = 1: 7.000
p = 2: 5.000
p = 3: 4.498
p = inf: 4.000
math.dist: 5.0
```

`math.inf` Python'da sonsuzu temsil eder; `p` sonsuzsa fonksiyon formülü değil, en büyük farkı kullanır. `** (1 / p)` ise "p'inci kökünü al" demektir: `x ** (1 / 2)` karekök, `x ** (1 / 3)` küp köktür. Çıktıda `p = 1` Manhattan'ı (7), `p = 2` Öklid'i (5, `math.dist` ile aynı) verdi. `p` büyüdükçe uzaklık küçülüyor ve en büyük farka (4) yaklaşıyor.

Bu ailenin farkını görmenin en iyi yolu, başlangıç noktasına uzaklığı tam 1 olan noktaları çizmektir. Öklid'de bu noktalar bir çember oluşturur; Manhattan'da köşeleri eksenlerin üzerinde duran bir karo; Chebyshev'de ise bir kare.

<VecManhattanUnitShapesDiagram />

`p` 1'den küçük seçilirse (örneğin 0,5) formül artık üçgen eşitsizliğini sağlamaz, yani gerçek bir uzaklık olmaz. Aggarwal ve arkadaşlarının çalışması bu tür kesirli ölçüleri de inceler; günlük uygulamada nadiren kullanılırlar.

::: tip Akılda tutun
Minkowski ailesinde `p = 1` Manhattan, `p = 2` Öklid, `p = ∞` Chebyshev'dir. `p` küçüldükçe tek bir büyük farkın etkisi azalır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Manhattan uzaklığı | Manhattan distance, L1 distance | Boyut farklarının mutlak değerlerinin toplamı. |
| Taksi uzaklığı | taxicab distance, city block distance | Manhattan uzaklığının diğer adları. |
| Mutlak değer | absolute value | Sayının işaretsiz hali; −3'ün mutlak değeri 3'tür. |
| Aykırı değer | outlier | Diğerlerinden belirgin biçimde farklı, çoğu zaman hatalı değer. |
| Dayanıklı | robust | Aykırı değerlerden az etkilenen. |
| Ortanca | median | Sıralanmış listede ortadaki değer. |
| Ortalama | mean | Değerlerin toplamının adedine bölümü. |
| Minkowski uzaklığı | Minkowski distance | `p` sayısıyla L1, L2 ve L∞'u genelleştiren uzaklık. |
| Chebyshev uzaklığı | Chebyshev distance, L∞ | En büyük tek boyut farkı. |
| Norm | norm | Bir vektörün uzunluğu; L1 normu, L2 normu. |

## Özet

::: tip Özet
- Manhattan uzaklığı boyut farklarının mutlak değerlerini toplar: `(1, 2)` ile `(4, 6)` arasında `3 + 4 = 7`; Öklid uzaklığı aynı noktalar için 5'tir.
- Izgarada en kısa yolların hepsi aynı uzunluktadır; Manhattan uzaklığı hiçbir zaman Öklid'den küçük olamaz.
- Manhattan L1, Öklid L2 uzaklığıdır; aradaki fark farklara uygulanan kuvvettir.
- Öklid tek bir büyük farkı kare alarak büyütür; Manhattan farkları olduğu gibi toplar ve aykırı değerlere daha dayanıklıdır, tıpkı ortancanın ortalamaya göre dayanıklı olması gibi.
- Aggarwal ve arkadaşları (2001), yüksek boyutlu verilerde L1'in L2'ye göre daha tercih edilir olduğunu savunur.
- Minkowski ailesinde `p = 1` Manhattan, `p = 2` Öklid, `p = ∞` Chebyshev uzaklığıdır.
:::

## Kaynaklar

- [Aggarwal, Hinneburg ve Keim (2001): On the Surprising Behavior of Distance Metrics in High Dimensional Space (BibBase kaydı)](https://bibbase.org/network/publication/aggarwal-hinneburg-keim-onthesurprisingbehaviorofdistancemetricsinhighdimensionalspace-2001)
- [Faiss wiki: MetricType and distances](https://github.com/facebookresearch/faiss/wiki/MetricType-and-distances)
- [Qdrant belgeleri: Search (2026)](https://qdrant.tech/documentation/search/search/)
- [Python belgeleri: math modülü](https://docs.python.org/3/library/math.html)
