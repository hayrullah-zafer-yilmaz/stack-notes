---
title: Nokta çarpımı benzerliği (Dot Product Similarity)
description: Nokta çarpımının elle hesabı ve gölge (izdüşüm) yorumu, kosinüsle ilişkisi, uzunluğun skora etkisi, öneri sistemlerinde popülerlik yanlılığı, nokta çarpımının neden bir uzaklık olmadığı, en büyük iç çarpım araması (MIPS) ve onu Öklid aramasına çeviren boyut ekleme hilesi, normalleştirilmiş vektörlerde kosinüsle eşdeğerlik.
---

# Nokta çarpımı benzerliği (Dot Product Similarity)

Nokta çarpımı, iki vektörün karşılıklı sayılarını çarpıp toplamaktır. Benzerlik ölçülerinin en basitidir ve en hızlısıdır: bölme yok, karekök yok. Ama kosinüs benzerliğinden önemli bir farkı var: vektörlerin uzunluğunu da hesaba katar. Bu sayfada nokta çarpımını elle hesaplayacak, uzunluğun skoru nasıl değiştirdiğini bir öneri sistemi örneğinde görecek ve "en büyük nokta çarpımını bulmak" probleminin neden kendine özgü bir arama problemi olduğunu öğreneceksiniz.

::: info Bu konuda
- Elle hesap ve gölge yorumu
- Kosinüsle ilişkisi
- Uzunluk skoru büyütür: popülerlik yanlılığı
- Nokta çarpımı bir uzaklık değildir
- En büyük iç çarpım araması (MIPS)
- Normalleştirilmiş vektörlerde nokta çarpımı = kosinüs
:::

## Elle hesap

`a = (3, 4)` ve `b = (4, 3)` vektörlerinin nokta çarpımı:

```text
a · b = 3 × 4 + 4 × 3 = 12 + 12 = 24
```

Karşılıklı sayılar çarpılır (birinci ile birinci, ikinci ile ikinci) ve çarpımlar toplanır. Boyut sayısı artınca yalnızca toplanan terim sayısı artar:

```text
a · b = a₁b₁ + a₂b₂ + ... + aₙbₙ
```

Nokta çarpımına iç çarpım (**inner product**) da denir; vektör arama kütüphanelerinde "IP" ya da "inner product" adıyla geçer. [Gizli boyutlar](../10-large-language-models/hidden-dimensions) sayfasında gördüğünüz gibi, LLM'lerin içindeki dikkat mekanizması ve çıktı başlığı da nokta çarpımı kullanır.

Şimdi `b`'yi iki katına çıkarın: `2b = (8, 6)`. Yön aynı kaldı, uzunluk iki katına çıktı.

```text
a · 2b = 3 × 8 + 4 × 6 = 24 + 24 = 48
```

Skor da iki katına çıktı. [Kosinüs benzerliğinde](./cosine-similarity) bu olmazdı; iki durumda da 0,96 çıkardı. Nokta çarpımının bütün karakteri bu farkta yatar.

### Gölge yorumu

Nokta çarpımının geometrik bir anlamı var. `b`'nin ucundan `a` doğrultusuna dik bir çizgi indirdiğinizi düşünün; `b`'nin `a` üzerine düşen "gölgesi" oluşur. Matematikte buna izdüşüm (**projection**) denir. Nokta çarpımı, bu gölgenin uzunluğu ile `a`'nın uzunluğunun çarpımıdır.

<VecDotProjectionDiagram />

Şekildeki örnekte `a = (5, 0)` yatay duruyor, `b = (4, 3)` ise yukarı doğru eğik. `b`'nin gölgesi 4 birim, `a`'nın uzunluğu 5 birim; çarpımları 20. Sayılarla hesap da aynı: `5 × 4 + 0 × 3 = 20`. Bu yorum üç durumu açıklar:

- Oklar aynı yöne yakınsa gölge uzundur ve çarpım büyük bir pozitif sayıdır.
- Oklar dikse gölge sıfırdır ve çarpım 0'dır.
- Oklar zıt yönlere bakıyorsa gölge ters tarafa düşer ve çarpım negatiftir.

::: tip Akılda tutun
Nokta çarpımı = karşılıklı sayıların çarpımlarının toplamı = gölge × uzunluk. Bir vektörü uzatırsanız skor da aynı oranda büyür.
:::

## Kosinüsle ilişkisi

Gölgenin uzunluğu, `b`'nin uzunluğu ile aradaki açının kosinüsünün çarpımıdır. Bu yüzden nokta çarpımı üç parçaya ayrılır:

```text
a · b = |a| × |b| × cos(a, b)
```

`(3, 4)` ve `(4, 3)` için: `5 × 5 × 0,96 = 24`. Kosinüs formülü de buradan gelir: iki tarafı `|a| × |b|`'ye bölerseniz `cos(a, b) = (a · b) / (|a| × |b|)` kalır.

Bu eşitlik nokta çarpımını okumayı kolaylaştırır. Nokta çarpımı üç şeyin çarpımıdır: sorgunun uzunluğu, adayın uzunluğu ve yön benzerliği. Bir arama sırasında sorgu sabit olduğu için sorgunun uzunluğu bütün adaylarda aynıdır ve sıralamayı değiştirmez; Faiss belgeleri de iç çarpım aramasında sorgu vektörlerinin normunun sonuç sıralamasını etkilemediğini, veritabanındaki vektörlerin normunun ise etkilediğini yazar. Geriye adayın uzunluğu ve yön benzerliği kalır. Uzun bir aday, yönü biraz daha az uygun olsa bile, kısa ama tam uygun bir adayı geçebilir.

## Uzunluk skoru büyütür: popülerlik yanlılığı

Bu davranış öneri sistemlerinde somut bir sonuç doğurur. Birçok öneri sisteminde hem kullanıcılar hem ürünler (filmler, şarkılar, ürünler) aynı uzayda vektörlerle temsil edilir ve bir kullanıcıya, vektörüyle en büyük nokta çarpımını veren ürünler önerilir. Eğitim sırasında çok etkileşim alan, yani popüler ürünlerin vektörleri uzayabilir. Sonuç: popüler ürünler, kullanıcının zevkine tam uymasa bile listenin başına çıkar. Buna popülerlik yanlılığı (**popularity bias**) denir.

Aşağıdaki oyuncak örnekte iki boyut var: birincisi "aksiyon", ikincisi "romantizm". Kullanıcı aksiyon seviyor. Üç film var: kullanıcının zevkine tam uyan ama az izlenmiş (kısa vektörlü) bir niş aksiyon filmi, her şeyden biraz içeren ve çok izlenmiş (uzun vektörlü) bir gişe rekortmeni ve bir romantik komedi. Sayılar elle seçildi; gerçek sistemlerde vektörler eğitimle öğrenilir ve onlarca ya da yüzlerce boyutludur.

```python
import math


def nokta(a, b):
    return math.fsum(x * y for x, y in zip(a, b, strict=True))


def kosinus(a, b):
    return nokta(a, b) / (math.hypot(*a) * math.hypot(*b))


kullanici = (1.0, 0.2)
filmler = {
    "Niş aksiyon filmi": (0.9, 0.1),
    "Gişe rekortmeni": (2.0, 1.6),
    "Romantik komedi": (0.1, 1.0),
}

print(f"{'film':18} {'uzunluk':>7} {'nokta':>6} {'kosinüs':>8}")
for ad, v in filmler.items():
    print(f"{ad:18} {math.hypot(*v):7.2f} {nokta(kullanici, v):6.2f} {kosinus(kullanici, v):8.3f}")

print("nokta çarpımı önerisi:", max(filmler, key=lambda ad: nokta(kullanici, filmler[ad])))
print("kosinüs önerisi      :", max(filmler, key=lambda ad: kosinus(kullanici, filmler[ad])))
```

```text
film               uzunluk  nokta  kosinüs
Niş aksiyon filmi     0.91   0.92    0.996
Gişe rekortmeni       2.56   2.32    0.888
Romantik komedi       1.00   0.30    0.293
nokta çarpımı önerisi: Gişe rekortmeni
kosinüs önerisi      : Niş aksiyon filmi
```

`zip(a, b, strict=True)` iki vektörün boyut sayısı farklıysa hata verir (Python 3.10 ve sonrası). `max(..., key=...)` sözlükteki film adları arasından, `key` fonksiyonunun en büyük değeri verdiği adı seçer. Elle doğrulayın: gişe rekortmeni için `1,0 × 2,0 + 0,2 × 1,6 = 2,32`, niş film için `1,0 × 0,9 + 0,2 × 0,1 = 0,92`.

Niş film kullanıcının zevkiyle neredeyse aynı yönde (kosinüs 0,996), ama vektörü kısa. Gişe rekortmeninin yönü daha az uygun (0,888), ama vektörü neredeyse üç kat uzun. Nokta çarpımı uzunluğu ödüllendirdiği için gişe rekortmenini önerdi.

<VecDotPopularityDiagram />

Bu her zaman bir hata değildir. Popüler ürünleri öne çıkarmak bazen istenen davranıştır: çok izlenen bir film, çoğu kullanıcı için güvenli bir öneridir. Bazı modeller vektör uzunluğunu bilinçli olarak "genel kalite" ya da "güven" bilgisi taşımak için kullanır. Sorun, bunun farkında olmadan olmasıdır: kişiselleştirme zayıflar ve niş ürünler hiç görünmez hale gelir.

::: warning Uzunluğun ne taşıdığını bilmeden nokta çarpımı kullanmak
Nokta çarpımı kullanan bir sistemde sonuçlar "hep aynı popüler öğeler" ise, önce vektör uzunluklarına bakın: en uzun vektörler listenin başını mı kaplıyor? Uzunluk bilinçli bir sinyal değilse vektörleri normalleştirin ya da kosinüs kullanın. Uzunluk bir sinyalse, etkisini ölçün ve gerekirse sınırlayın.
:::

::: tip Akılda tutun
Nokta çarpımında uzun vektörler daha çok kazanır. Bu bazen istenen bir sinyaldir, bazen gizli bir yanlılık; hangisi olduğunu vektör uzunluklarına bakarak anlayın.
:::

## Nokta çarpımı bir uzaklık değildir

Bir uzaklık ölçüsünde her nokta kendisine en yakındır: kendisine uzaklığı 0'dır. Nokta çarpımında bu bile geçerli değildir. Bir vektör, kendisinden çok başka bir vektöre "benzeyebilir":

```python
import math


def nokta(a, b):
    return math.fsum(x * y for x, y in zip(a, b, strict=True))


a = (1.0, 1.0)
b = (2.0, 2.0)
print("a · a =", nokta(a, a))
print("a · b =", nokta(a, b))
print("a'ya en çok benzeyen:", max({"a": a, "b": b}.items(), key=lambda kv: nokta(a, kv[1]))[0])
```

```text
a · a = 2.0
a · b = 4.0
a'ya en çok benzeyen: b
```

`b`, `a` ile aynı yönde ama iki kat uzun; nokta çarpımı `a`'nın kendisiyle çarpımından büyük çıktı. Bu yüzden nokta çarpımı üçgen eşitsizliği gibi uzaklık özelliklerini de sağlamaz (metrik özellikleri [Vektör benzerliği](./vector-similarity) sayfasında anlatılıyor). Pratik sonucu şudur: "yakın noktalar birbirine benzer" varsayımıyla kurulmuş arama yapıları nokta çarpımıyla doğrudan çalışmayabilir.

## En büyük iç çarpım araması (MIPS)

Bir sorgu vektörü için, veritabanındaki milyonlarca vektör arasından nokta çarpımı en büyük olanları bulmak problemine en büyük iç çarpım araması (**maximum inner product search**, kısaca **MIPS**) denir. Öneri sistemlerinde "bu kullanıcıya en uygun 10 ürün" sorusu tam olarak budur.

Shrivastava ve Li'nin 2014 tarihli "Asymmetric LSH (ALSH) for Sublinear Time Maximum Inner Product Search (MIPS)" makalesi, mevcut yerellik duyarlı karma (**locality sensitive hashing**, LSH) çerçevesinin MIPS'i çözmek için yetersiz olduğunu belirtir ve sorgu ile veri vektörlerine farklı dönüşümler uygulayan asimetrik bir yöntem önerir. Makale yöntemini Netflix ve MovieLens veri kümelerinde, öneri problemi üzerinde değerlendirir. Buradaki "asimetri" fikri önemlidir: sorguya ve veritabanındaki vektörlere farklı işlemler uygulanarak nokta çarpımı problemi, bilinen yöntemlerin çözebildiği bir uzaklık problemine çevrilir.

### Boyut ekleme hilesi

Bu fikrin en basit biçimi tek bir boyut eklemektir. Faiss belgeleri, vektörlere bir boyut ekleyerek en büyük iç çarpım aramasının Öklid (L2) aramasına çevrilebileceğini yazar. Hile şöyle işler:

1. Veritabanındaki en uzun vektörün uzunluğunu `M` olarak bulun.
2. Her veritabanı vektörü `x`'in sonuna `√(M² − |x|²)` sayısını ekleyin. Böylece genişletilmiş bütün vektörlerin uzunluğu tam `M` olur.
3. Sorgu vektörü `q`'nun sonuna 0 ekleyin.

Genişletilmiş vektörler arasındaki karesel Öklid uzaklığı, [Öklid uzaklığı](./euclidean-distance) sayfasındaki `|a − b|² = |a|² − 2 (a · b) + |b|²` açılımıyla hesaplanır. Sorgunun son sayısı 0 olduğu için eklenen boyut nokta çarpımına katkı yapmaz:

```text
|q' − x'|² = |q|² − 2 (q · x) + M²
```

`|q|²` ve `M²` bütün adaylar için aynıdır. Geriye kalan tek değişen terim `−2 (q · x)`'tir. Nokta çarpımı büyüdükçe uzaklık küçülür. Demek ki genişletilmiş uzayda en yakın komşuyu bulmak, orijinal uzayda en büyük nokta çarpımını bulmakla aynıdır.

```python
import math


def nokta(a, b):
    return math.fsum(x * y for x, y in zip(a, b, strict=True))


urunler = {
    "u1": (0.9, 0.1),
    "u2": (2.0, 1.6),
    "u3": (0.1, 1.0),
    "u4": (1.5, -0.5),
}
sorgu = (1.0, 0.2)

M = max(math.hypot(*v) for v in urunler.values())


def urunu_genislet(v):
    return (*v, math.sqrt(max(0.0, M * M - nokta(v, v))))


def sorguyu_genislet(q):
    return (*q, 0.0)


genis_urunler = {ad: urunu_genislet(v) for ad, v in urunler.items()}
genis_sorgu = sorguyu_genislet(sorgu)

print("en büyük nokta çarpımı:", sorted(urunler, key=lambda ad: -nokta(sorgu, urunler[ad])))
print("en küçük Öklid        :", sorted(genis_urunler, key=lambda ad: math.dist(genis_sorgu, genis_urunler[ad])))
for ad, v in genis_urunler.items():
    print(ad, tuple(round(x, 3) for x in v), round(math.hypot(*v), 3))
```

```text
en büyük nokta çarpımı: ['u2', 'u4', 'u1', 'u3']
en küçük Öklid        : ['u2', 'u4', 'u1', 'u3']
u1 (0.9, 0.1, 2.396) 2.561
u2 (2.0, 1.6, 0.0) 2.561
u3 (0.1, 1.0, 2.356) 2.561
u4 (1.5, -0.5, 2.015) 2.561
```

`(*v, ...)` yazımı, `v` demetinin sayılarını açıp sonuna yeni bir sayı ekleyerek yeni bir demet kurar. `max(0.0, ...)` yuvarlama hatası yüzünden karekök içinin çok az eksiye düşmesini önler. Çıktının ilk iki satırı aynı sıralamayı veriyor. Son dört satır, genişletilmiş bütün vektörlerin uzunluğunun aynı (`M ≈ 2,561`) olduğunu gösteriyor. En uzun vektör olan `u2`'ye eklenen sayı 0, kısa vektörlere eklenen sayılar ise büyük.

Bu hile sayesinde Öklid uzaklığı için yazılmış hızlı arama yapıları nokta çarpımı için de kullanılabilir. Faiss belgeleri bir uyarı da ekler: bu dönüşüm nicemleme (**quantization**) ile birlikte iyi çalışmayabilir. Nicemleme [Vektör nicemleme](./vector-quantization) konusunda, büyük ölçekte yaklaşık arama ise [Yaklaşık en yakın komşu](./approximate-nearest-neighbor) konusunda anlatılıyor.

::: tip Akılda tutun
En büyük nokta çarpımını bulmak (MIPS), sıradan bir en yakın komşu araması değildir. Vektörlere bir boyut ekleyerek onu Öklid aramasına çevirebilirsiniz.
:::

## Normalleştirilmiş vektörlerde nokta çarpımı = kosinüs

Bütün vektörlerin uzunluğu 1 ise `a · b = 1 × 1 × cos(a, b)`, yani nokta çarpımı kosinüs benzerliğinin ta kendisidir. Uzunluk farkı ortadan kalkınca popülerlik yanlılığı da, MIPS'in özel durumu da ortadan kalkar. Geriye en hızlı hesap kalır: bölme ve karekök olmadan, yalnızca çarpma ve toplama.

Bu yüzden pratikte en yaygın düzen şudur: vektörler veritabanına eklenirken bir kez birim uzunluğa getirilir, sorgu da arama anında birim uzunluğa getirilir ve karşılaştırma nokta çarpımıyla yapılır. Sentence-Transformers belgeleri anlamsal arama için tam olarak bunu önerir: gömme vektörlerini 1 uzunluğuna normalleştirip skor fonksiyonu olarak nokta çarpımını kullanmak. OpenAI belgeleri (2026) de kendi gömme vektörlerinin 1 uzunluğunda döndüğünü ve bu yüzden kosinüs benzerliğinin yalnızca nokta çarpımıyla biraz daha hızlı hesaplanabileceğini belirtir. Nasıl normalleştirileceği ve dikkat edilecek noktalar [Vektör normalleştirme](./vector-normalization) konusunda.

::: warning Normalleştirildiğini varsaymak
Bir gömme modelinin vektörlerini normalleştirilmiş sanıp nokta çarpımı kullanırsanız ve vektörler aslında normalleştirilmemişse, sistem sessizce popülerlik yanlılığı benzeri sonuçlar üretir. Varsaymayın, ölçün: birkaç vektörün uzunluğunu `math.hypot(*v)` ile hesaplayın. Hepsi 1'e çok yakınsa normalleştirilmiştir. Model değiştirdiğinizde bu kontrolü tekrarlayın; aynı sağlayıcının farklı modelleri farklı davranabilir.
:::

## Ne zaman kullanılır?

- **Vektörler normalleştirilmişse:** her zaman. Kosinüsle aynı sonucu verir ve en ucuzudur.
- **Model nokta çarpımıyla eğitildiyse:** Bazı arama ve öneri modelleri, sorgu ve belge vektörlerini doğrudan nokta çarpımıyla karşılaştırmak üzere eğitilir ve vektör uzunluğu bilgi taşır. Modelin belgesi böyle diyorsa normalleştirmeyin; uzunluğu atmak sonuçları kötüleştirebilir.
- **Öneri sistemlerinde:** kullanıcı ve ürün vektörlerinin nokta çarpımı yaygın bir skordur. Popülerlik yanlılığının etkisini izleyin.

Çift kodlayıcı (**bi-encoder**) modellerde sorgu ve belgenin ayrı ayrı vektöre çevrilip nokta çarpımı ya da kosinüsle karşılaştırılması [Çift kodlayıcılar](./bi-encoders) konusunda anlatılıyor.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Nokta çarpımı | dot product | Karşılıklı sayıların çarpımlarının toplamı. |
| İç çarpım | inner product | Nokta çarpımının genel adı; kütüphanelerde "IP". |
| İzdüşüm | projection | Bir vektörün başka bir vektör doğrultusuna düşen gölgesi. |
| Popülerlik yanlılığı | popularity bias | Uzun (popüler) vektörlerin skorları gereksiz yere öne çıkarması. |
| En büyük iç çarpım araması | maximum inner product search (MIPS) | Sorguyla nokta çarpımı en büyük vektörleri bulma problemi. |
| Yerellik duyarlı karma | locality sensitive hashing (LSH) | Benzer vektörleri aynı kovaya düşürmeye çalışan karma yöntemleri. |
| Birim vektör | unit vector | Uzunluğu 1 olan vektör. |
| Nicemleme | quantization | Vektörleri daha az bitle, yaklaşık olarak saklamak. |

## Özet

::: tip Özet
- Nokta çarpımı karşılıklı sayıların çarpımlarının toplamıdır: `(3, 4) · (4, 3) = 24`.
- Geometrik olarak gölge × uzunluktur ve `a · b = |a| × |b| × cos(a, b)` eşitliğini sağlar.
- Bir vektörü uzatmak skoru aynı oranda büyütür; öneri sistemlerinde bu, popüler öğelerin öne çıkmasına (popülerlik yanlılığı) yol açabilir.
- Nokta çarpımı bir uzaklık değildir: bir vektör kendisinden çok başka bir vektörle yüksek skor alabilir.
- En büyük iç çarpım araması (MIPS) ayrı bir problemdir; Shrivastava ve Li (2014) bunun için asimetrik LSH önerdi. Bir boyut ekleme hilesi MIPS'i Öklid aramasına çevirir.
- Normalleştirilmiş vektörlerde nokta çarpımı kosinüse eşittir ve en hızlı seçenektir.
:::

## Kaynaklar

- [Shrivastava ve Li (2014): Asymmetric LSH (ALSH) for Sublinear Time Maximum Inner Product Search (MIPS) (arXiv)](https://arxiv.org/abs/1405.5869)
- [Faiss wiki: MetricType and distances](https://github.com/facebookresearch/faiss/wiki/MetricType-and-distances)
- [Sentence-Transformers belgeleri: Semantic Search](https://sbert.net/examples/sentence_transformer/applications/semantic-search/README.html)
- [OpenAI API belgeleri: Embeddings (2026)](https://developers.openai.com/api/docs/guides/embeddings)
- [Python belgeleri: math modülü](https://docs.python.org/3/library/math.html)
