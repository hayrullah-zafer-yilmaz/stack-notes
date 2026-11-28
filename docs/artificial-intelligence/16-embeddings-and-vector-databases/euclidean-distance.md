---
title: Öklid uzaklığı (Euclidean Distance)
description: Öklid uzaklığının Pisagor bağıntısıyla elle hesaplanması, çok boyuta genişlemesi, Python'da math.dist ve math.hypot, karesel Öklid uzaklığı, birim vektörlerde kosinüs benzerliğiyle bağıntısı (|a − b|² = 2 − 2 cos), ölçek farklarına duyarlılık ve özellik ölçekleme, ne zaman kullanılacağı.
---

# Öklid uzaklığı (Euclidean Distance)

Öklid uzaklığı, iki nokta arasına cetvel koyup ölçtüğünüz uzaklıktır: aradaki düz çizginin uzunluğu. Günlük hayattaki "uzaklık" sezgimize en yakın ölçüdür. Bu sayfada onu kareli kağıtta Pisagor bağıntısıyla hesaplayacak, binlerce boyuta nasıl genişlediğini görecek, kosinüs benzerliğiyle arasındaki şaşırtıcı bağı elle türetecek ve ölçek farklarının onu nasıl yanıltabileceğini öğreneceksiniz.

::: info Bu konuda
- Pisagor bağıntısıyla elle hesap
- Çok boyutlu Öklid uzaklığı ve Python'da `math.dist`
- Karesel Öklid uzaklığı: aynı sıralama, daha az iş
- Birim vektörlerde kosinüsle bağıntı
- Ölçek farkları ve özellik ölçekleme
- Ne zaman kullanılır?
:::

## Pisagor bağıntısıyla elle hesap

Kareli bir kağıtta iki nokta işaretleyin: `a = (1, 2)` ve `b = (4, 6)`. İkisinin arasındaki düz çizginin uzunluğunu bulmak istiyorsunuz.

Önce iki noktanın her boyuttaki farkına bakın. Yatayda `4 − 1 = 3` birim, dikeyde `6 − 2 = 4` birim fark var. Bu iki fark, bir dik üçgenin iki kenarını oluşturur. Aradığınız düz çizgi ise bu üçgenin en uzun kenarıdır, yani hipotenüsüdür.

Pisagor bağıntısı, dik üçgende uzun kenarın karesinin diğer iki kenarın karelerinin toplamına eşit olduğunu söyler. Bir sayının karesi, sayının kendisiyle çarpımıdır: `3² = 3 × 3 = 9`.

```text
uzun kenar² = 3² + 4² = 9 + 16 = 25
uzun kenar  = √25 = 5
```

Karekök (`√`), kendisiyle çarpılınca verilen sayıyı veren sayıdır; `5 × 5 = 25` olduğu için `√25 = 5`. Demek ki `a` ile `b` arasındaki Öklid uzaklığı 5 birimdir.

<VecEuclideanPythagorasDiagram />

Hesap dört adımdan oluşur ve boyut sayısı ne olursa olsun aynı kalır:

1. Her boyutta farkı alın.
2. Her farkın karesini alın. Kare almak iki iş görür: eksi işaretlerini yok eder (`(−3)² = 9`) ve büyük farkları küçük farklardan çok daha ağır yapar.
3. Kareleri toplayın.
4. Toplamın karekökünü alın.

```text
d(a, b) = √((a₁ − b₁)² + (a₂ − b₂)² + ... + (aₙ − bₙ)²)
```

Üç boyutta `(1, 2, 3)` ile `(4, 6, 15)` için farklar `3, 4, 12`, kareler `9, 16, 144`, toplam `169` ve uzaklık `√169 = 13` olur. Bin boyutlu bir gömme vektöründe de aynı dört adım yapılır; yalnızca bin fark toplanır. Çizemediğiniz bir uzayda bile "iki nokta arasındaki düz çizgi" fikri aynen geçerlidir. Bu ölçüye matematikte L2 uzaklığı da denir; adın nedeni [Manhattan uzaklığı](./manhattan-distance) sayfasında anlatılıyor.

::: tip Akılda tutun
Öklid uzaklığı: farkları al, karelerini topla, karekökünü al. İki boyutta da bin boyutta da aynı dört adım.
:::

## Python'da Öklid uzaklığı

Python'un `math` modülü bu hesap için iki hazır fonksiyon sunar. `math.dist(a, b)` iki noktanın Öklid uzaklığını doğrudan verir; Python 3.8'de eklendi. `math.hypot(*farklar)` ise bir vektörün uzunluğunu, yani başlangıç noktasına olan Öklid uzaklığını verir; 3.8'den beri ikiden fazla sayı kabul ediyor ve Python 3.10'dan beri hata payı çok küçük olacak biçimde iyileştirildi. Aşağıdaki kod aynı sonucu üç yoldan buluyor:

```python
import math

a = (1, 2)
b = (4, 6)

farklar = [y - x for x, y in zip(a, b)]
kareler_toplami = math.fsum(f * f for f in farklar)

print("farklar          :", farklar)
print("karelerin toplamı:", kareler_toplami)
print("elle             :", math.sqrt(kareler_toplami))
print("math.hypot       :", math.hypot(*farklar))
print("math.dist        :", math.dist(a, b))
print("3 boyut          :", math.dist((1, 2, 3), (4, 6, 15)))
```

```text
farklar          : [3, 4]
karelerin toplamı: 25.0
elle             : 5.0
math.hypot       : 5.0
math.dist        : 5.0
3 boyut          : 13.0
```

`zip(a, b)` iki noktanın karşılıklı sayılarını eşler. Liste kurma ifadesi her çift için farkı hesaplar ve `[3, 4]` listesini üretir. `math.fsum` kareleri toplar, `math.sqrt` karekökü alır. `math.hypot(*farklar)` ikinci ve üçüncü adımı tek çağrıda yapar; `*farklar` yazımı listedeki sayıları fonksiyona tek tek argüman olarak verir. `math.dist` ise dört adımın hepsini yapar. Son satır üç boyutlu örneği doğruluyor.

::: warning Boyut sayıları farklı vektörler
`math.dist` iki noktanın boyut sayısı farklıysa `ValueError` verir. Kendi yazdığınız `zip` tabanlı bir fonksiyon ise uzun vektörün fazla sayılarını sessizce atar ve yanlış bir sonuç döndürür. Farklı gömme modellerinden gelen ya da farklı boyuta kısaltılmış vektörleri karşılaştırırken bu hata kolayca gözden kaçar. Kendi fonksiyonlarınızda `zip(a, b, strict=True)` (Python 3.10 ve sonrası) kullanın; uzunluklar farklıysa hata alırsınız.
:::

## Karesel Öklid uzaklığı

Dördüncü adım olan karekök, sıralamayı hiç değiştirmez. Bir sayı diğerinden büyükse karekökü de büyüktür: `25 > 16` ise `5 > 4`. Bu yüzden yalnızca en yakın noktaları bulmak istiyorsanız karekökü atlayabilirsiniz. Karekökü alınmamış değere karesel Öklid uzaklığı (**squared Euclidean distance**) denir.

```text
karesel uzaklık(a, b) = (a₁ − b₁)² + (a₂ − b₂)² + ... + (aₙ − bₙ)²
```

Yukarıdaki örnekte karesel uzaklık 25'tir. Karesel uzaklık hesaplamak bir karekök işlemini kurtarır; milyonlarca aday karşılaştırıldığında bu fark birikir. Bu yüzden birçok kütüphane karesel uzaklık döndürür. Örneğin Faiss belgeleri, `METRIC_L2` ölçüsünün karekökü atlayarak karesel Öklid uzaklığını döndürdüğünü, gerçek uzaklık gerekiyorsa sonuçların karekökünün alınabileceğini yazar. Faiss [Faiss](./faiss) konusunda anlatılıyor.

::: warning Karesel uzaklığı gerçek uzaklık sanmak
Bir kütüphane "L2" diye 25 döndürdüğünde, gerçek uzaklık 5 olabilir. Sıralama için bu fark önemsizdir, ama bir eşik değeri seçerken ya da sonuçları kullanıcıya gösterirken önemlidir: "uzaklık 1'den küçükse eşleşme say" kuralı, karesel uzaklıkta "gerçek uzaklık 1'den küçükse" ile aynıdır, ama "2'den küçükse" kuralı gerçek uzaklıkta yaklaşık 1,41'e karşılık gelir. Kütüphanenin belgesinde hangisinin döndürüldüğüne bakın.
:::

## Birim vektörlerde kosinüsle bağıntı

Öklid uzaklığı konuma, kosinüs benzerliği yalnızca yöne bakar. İlk bakışta ikisi farklı şeyler ölçer. Ama vektörlerin hepsi aynı uzunluktaysa, özellikle de hepsinin uzunluğu 1 ise, ikisi aynı bilgiyi taşır. Uzunluğu 1 olan vektörlere birim vektör (**unit vector**) denir; bir vektörü birim vektöre çevirmek [Vektör normalleştirme](./vector-normalization) konusunda anlatılıyor.

Bağıntıyı elle türetelim. Tek bir boyuttaki farkın karesini açın:

```text
(aᵢ − bᵢ)² = aᵢ² − 2·aᵢ·bᵢ + bᵢ²
```

Sayılarla kontrol edin: `(3 − 1)² = 4` ve `3² − 2·3·1 + 1² = 9 − 6 + 1 = 4`. Şimdi bunu bütün boyutlar için toplayın. `aᵢ²` terimlerinin toplamı `|a|²`, `bᵢ²` terimlerinin toplamı `|b|²`, `aᵢ·bᵢ` terimlerinin toplamı ise nokta çarpımı `a · b` olur:

```text
|a − b|² = |a|² − 2 (a · b) + |b|²
```

Birim vektörlerde `|a| = |b| = 1`'dir ve [kosinüs formülünün](./cosine-similarity) paydası 1 olduğu için `a · b = cos(a, b)`'dir. Yerine koyunca:

```text
|a − b|² = 1 − 2 cos(a, b) + 1 = 2 − 2 cos(a, b)
```

Bu eşitlik şunu söyler: birim vektörlerde kosinüs büyüdükçe Öklid uzaklığı küçülür ve bu ilişki her zaman aynı yönde işler. Dolayısıyla **kosinüse göre büyükten küçüğe sıralamak, Öklid uzaklığına göre küçükten büyüğe sıralamakla aynı sonucu verir.**

<VecEuclideanUnitCircleDiagram />

Aşağıdaki kod bunu [Vektör benzerliği](./vector-similarity) sayfasındaki sorgu ve adaylarla deniyor. O sayfada ham vektörlerde kosinüs ve Öklid farklı sıralama vermişti. Bu kez önce her vektör `birim` fonksiyonuyla kendi uzunluğuna bölünüyor:

```python
import math


def birim(v):
    uzunluk = math.hypot(*v)
    return tuple(x / uzunluk for x in v)


def kosinus(a, b):
    return math.fsum(x * y for x, y in zip(a, b)) / (math.hypot(*a) * math.hypot(*b))


sorgu = birim((2.0, 2.0))
adaylar = {"A": (1.0, 1.0), "B": (5.0, 4.0), "C": (2.0, 0.5)}

for ad, v in adaylar.items():
    u = birim(v)
    d2 = math.dist(sorgu, u) ** 2
    print(f"{ad}: |a-b|² = {d2:.4f}   2 - 2·cos = {2 - 2 * kosinus(sorgu, u):.4f}")

print("kosinüs sırası:", sorted(adaylar, key=lambda ad: -kosinus(sorgu, birim(adaylar[ad]))))
print("öklid sırası  :", sorted(adaylar, key=lambda ad: math.dist(sorgu, birim(adaylar[ad]))))
```

```text
A: |a-b|² = 0.0000   2 - 2·cos = 0.0000
B: |a-b|² = 0.0122   2 - 2·cos = 0.0122
C: |a-b|² = 0.2850   2 - 2·cos = 0.2850
kosinüs sırası: ['A', 'B', 'C']
öklid sırası  : ['A', 'B', 'C']
```

Her aday için iki sütun aynı sayıyı veriyor ve iki sıralama artık aynı. Ham vektörlerde Öklid A, C, B sıralaması vermişti; çünkü uzun B vektörü konum olarak uzaktaydı. Normalleştirme bütün vektörleri birim çemberin üzerine taşıdı ve geriye yalnızca yön farkı kaldı. `kosinus` sıralamasında `-kosinus` kullanmak, büyükten küçüğe sıralamanın kısa bir yoludur.

OpenAI belgeleri (2026) kendi gömme vektörlerinin 1 uzunluğunda olduğunu ve bu yüzden kosinüs benzerliğinin ve Öklid uzaklığının aynı sıralamayı vereceğini açıkça yazar. Bazı vektör veritabanları da kosinüs araması istendiğinde vektörleri kendisi normalleştirir. Örneğin Qdrant belgeleri (2026), kosinüs ölçüsü seçildiğinde her vektörün koleksiyona eklenirken bir kez normalleştirildiğini ve karşılaştırmanın bundan sonra bir nokta çarpımına dönüştüğünü yazar.

::: tip Akılda tutun
Birim vektörlerde `|a − b|² = 2 − 2 cos(a, b)`. Kosinüs ve Öklid aynı sıralamayı verir; hangisini kullandığınız yalnızca skorun görünüşünü değiştirir.
:::

## Ölçek farkları

Öklid uzaklığının en büyük zayıflığı, her boyutu aynı birimle ölçülmüş saymasıdır. Bir müşteriyi iki sayıyla temsil ettiğinizi düşünün: yaş (yıl) ve aylık gelir (TL). 28 yıllık yaş farkı, uzaklığa 28 birim ekler; 1.000 TL'lik gelir farkı ise 1.000 birim. Kare alınınca fark daha da büyür: `28² = 784`, `1.000² = 1.000.000`. Gelir, uzaklığı tek başına belirler.

Bunu düzeltmenin yaygın yolu, her özelliği kendi ortalamasından çıkarıp standart sapmasına bölmektir. Standart sapma (**standard deviation**), değerlerin ortalamadan tipik olarak ne kadar uzaklaştığını gösteren sayıdır. Bu işleme standartlaştırma (**standardization**) ya da z-skoru denir. Sonuçta her özellik "ortalamadan kaç standart sapma uzakta" diye ölçülür ve birimler ortadan kalkar.

```python
import math
import statistics

musteriler = {
    "hedef": (30, 40_000),
    "X": (31, 52_000),
    "Y": (58, 41_000),
    "Z": (45, 70_000),
    "W": (24, 30_000),
}

print("ham veri:")
for ad in ("X", "Y"):
    print(f"  hedef - {ad}: {math.dist(musteriler['hedef'], musteriler[ad]):10.1f}")

sutunlar = list(zip(*musteriler.values()))
ortalamalar = [statistics.mean(s) for s in sutunlar]
sapmalar = [statistics.pstdev(s) for s in sutunlar]


def olcekle(v):
    return tuple((x - o) / s for x, o, s in zip(v, ortalamalar, sapmalar))


olcekli = {ad: olcekle(v) for ad, v in musteriler.items()}
print("ölçeklenmiş veri:")
for ad in ("X", "Y"):
    print(f"  hedef - {ad}: {math.dist(olcekli['hedef'], olcekli[ad]):10.2f}")
```

```text
ham veri:
  hedef - X:    12000.0
  hedef - Y:     1000.4
ölçeklenmiş veri:
  hedef - X:       0.88
  hedef - Y:       2.28
```

Ham veride Y hedefe en yakın göründü: yaş farkı 28 yıl olmasına rağmen, gelir farkı yalnızca 1.000 TL olduğu için. `zip(*musteriler.values())` vektörleri sütunlara çeviriyor: ilk sütun bütün yaşlar, ikinci sütun bütün gelirler. `statistics.mean` her sütunun ortalamasını, `statistics.pstdev` standart sapmasını hesaplıyor. Ölçeklemeden sonra iki özellik eşit söz sahibi oldu ve X (yaşı neredeyse aynı, geliri biraz farklı) en yakın müşteri çıktı.

<VecEuclideanScaleDiagram />

Gömme vektörlerinde bu sorun daha azdır, çünkü bütün boyutlar aynı model tarafından, benzer ölçeklerde üretilir. Ama gömme vektörünü başka sayısal özelliklerle (fiyat, tarih, puan) aynı vektörde birleştirirseniz sorun geri döner. Ayrıca Öklid uzaklığı vektörlerin uzunluğuna da duyarlıdır: normalleştirilmemiş gömme vektörlerinde, aynı yöndeki kısa ve uzun iki vektör birbirine uzak görünür. Kosinüs bu durumda ikisini aynı bulurdu; bunun resmi [Kosinüs benzerliği](./cosine-similarity) sayfasında var.

::: warning Ölçeklemeyi yalnızca eğitim verisiyle hesaplamak gerekir
Ortalama ve standart sapmayı bir kez, elinizdeki veri kümesinden hesaplayın ve yeni gelen her vektörü aynı sayılarla ölçekleyin. Her sorguda ortalamayı yeniden hesaplarsanız, aynı müşteri farklı günlerde farklı vektörlere dönüşür ve uzaklıklar tutarsızlaşır.
:::

::: tip Akılda tutun
Öklid uzaklığı her boyutu aynı birimle ölçülmüş sayar. Farklı birimlerdeki özellikleri önce standartlaştırın; aksi halde en büyük sayılara sahip özellik uzaklığı tek başına belirler.
:::

## Ne zaman kullanılır?

- **Vektörler birim uzunluktaysa** Öklid, kosinüsle aynı sıralamayı verir. Kullandığınız araç Öklid'i daha hızlı ya da daha iyi destekliyorsa rahatça seçebilirsiniz.
- **Konumun kendisi anlamlıysa**, örneğin harita koordinatları, ölçeklenmiş sayısal özellikler ya da kümeleme algoritmalarında küme merkezine uzaklık, Öklid doğal seçimdir. k-ortalamalar (**k-means**) gibi kümeleme yöntemleri Öklid uzaklığıyla çalışır; bunlar Makine öğrenmesi bölümünde (Bölüm 4) anlatılacak.
- **Gömme modeli Öklid uzaklığıyla eğitildiyse** (bazı görüntü ve yüz tanıma modelleri gibi) modelin belgesindeki ölçüyü kullanın.

Çok yüksek boyutlu ve seyrek verilerde Öklid uzaklığının ayırt ediciliği azalabilir: bütün noktalar birbirine yaklaşık aynı uzaklıkta görünmeye başlar. Bu konuda Manhattan uzaklığının neden bazen daha iyi davrandığı [Manhattan uzaklığı](./manhattan-distance) sayfasında anlatılıyor. Öklid uzaklığının gerçek bir metrik olduğunu, yani üçgen eşitsizliğini sağladığını da hatırlayın; bu özellik [Vektör benzerliği](./vector-similarity) sayfasında açıklanıyor.

::: tip Akılda tutun
Normalleştirilmiş vektörlerde Öklid ile kosinüs aynı sonucu verir. Normalleştirilmemiş vektörlerde Öklid, yönün yanında uzunluğu ve ölçeği de hesaba katar.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Öklid uzaklığı | Euclidean distance | İki nokta arasındaki düz çizginin uzunluğu; L2 uzaklığı. |
| Karesel Öklid uzaklığı | squared Euclidean distance | Karekökü alınmamış Öklid uzaklığı; aynı sıralamayı verir. |
| Pisagor bağıntısı | Pythagorean theorem | Dik üçgende uzun kenarın karesi, diğer iki kenarın karelerinin toplamıdır. |
| Hipotenüs | hypotenuse | Dik üçgenin en uzun kenarı. |
| Birim vektör | unit vector | Uzunluğu 1 olan vektör. |
| Standart sapma | standard deviation | Değerlerin ortalamadan tipik uzaklığı. |
| Standartlaştırma | standardization, z-score | Özelliği ortalamadan çıkarıp standart sapmaya bölmek. |
| Kümeleme | clustering | Benzer noktaları gruplara ayırmak. |

## Özet

::: tip Özet
- Öklid uzaklığı, farkların karelerinin toplamının kareköküdür: `(1, 2)` ile `(4, 6)` arasında `√(9 + 16) = 5`.
- Python'da `math.dist(a, b)` (3.8 ve sonrası) uzaklığı, `math.hypot(*v)` uzunluğu verir.
- Karesel Öklid uzaklığı aynı sıralamayı verir ve karekökü atlar; Faiss'in `METRIC_L2` ölçüsü karesel değer döndürür.
- Birim vektörlerde `|a − b|² = 2 − 2 cos(a, b)`; kosinüs ve Öklid aynı sıralamayı verir.
- Öklid her boyutu aynı birimde sayar; farklı birimlerdeki özellikleri önce standartlaştırın.
- Normalleştirilmemiş vektörlerde Öklid uzunluğa da duyarlıdır; aynı yöndeki kısa ve uzun vektörleri uzak bulur.
:::

## Kaynaklar

- [Python belgeleri: math modülü (dist, hypot, fsum, sqrt)](https://docs.python.org/3/library/math.html)
- [Faiss wiki: MetricType and distances](https://github.com/facebookresearch/faiss/wiki/MetricType-and-distances)
- [OpenAI API belgeleri: Embeddings (2026)](https://developers.openai.com/api/docs/guides/embeddings)
- [Wikipedia: Cosine similarity](https://en.wikipedia.org/wiki/Cosine_similarity)
- [Qdrant belgeleri: Search (2026)](https://qdrant.tech/documentation/search/search/)
