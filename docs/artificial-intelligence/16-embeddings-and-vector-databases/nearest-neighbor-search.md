---
title: Benzerlik ve en yakın komşu araması (Similarity and Nearest Neighbor Search)
description: Benzerlik aramasının tanımı, en yakın k komşu problemi, k sayısının ve ölçünün seçimi, en yakın k ile yarıçap araması arasındaki fark, metin dışındaki kullanımlar (öneri, kopya bulma, kNN sınıflandırma), Python'da küçük örnekler ve bir sorgunun N × d maliyeti.
---

# Benzerlik ve en yakın komşu araması (Similarity and Nearest Neighbor Search)

Gömme vektörleri metni, görüntüyü ya da sesi bir uzayda bir noktaya çevirir. Anlamca benzer şeyler bu uzayda birbirine yakın düşer. O zaman "bu soruya en çok benzeyen belgeler hangileri?" sorusu geometrik bir soruya dönüşür: "bu noktaya en yakın noktalar hangileri?" Bu sayfada bu sorunun tam tanımını, sorunun iki farklı biçimini ve neden pahalı olduğunu göreceksiniz.

::: info Bu konuda
- Benzerlik araması nedir, en yakın k komşu problemi nasıl tanımlanır?
- İki ayar: k sayısı ve uzaklık ölçüsü
- En yakın k araması ile yarıçap araması
- Ölçü değişince komşular da değişir
- Metin dışındaki kullanımlar ve kNN sınıflandırma
- Bir sorgunun maliyeti: N × d
- Tuzaklar
:::

## Benzerlik araması nedir?

Önce kısa bir hatırlatma. Gömme vektörü (**embedding**), bir şeyi temsil eden sayı listesidir. Listedeki sayı adedine boyut (**dimension**) denir. Bölüm 10'daki [Model mimarisi](../10-large-language-models/model-architecture) sayfasında vektörleri bir haritadaki koordinatlara benzetmiştik: iki sayı bir noktanın haritadaki yerini verir, birbirine yakın şehirlerin sayıları da birbirine yakındır. Gömme vektörleri aynı fikri yüzlerce ya da binlerce boyuta taşır. Ayrıntılar [Gömme vektörleri](./embeddings) ve [Gömme uzayları](./embedding-spaces) konularındadır.

Benzerlik araması (**similarity search**), elinizdeki büyük bir vektör koleksiyonunda bir sorgu vektörüne en çok benzeyenleri bulma işidir. Koleksiyondaki vektörler önceden hesaplanmıştır: her belge, her ürün fotoğrafı ya da her şarkı bir kez gömme modelinden geçirilmiş ve vektörü saklanmıştır. Bir kullanıcı soru sorduğunda, soru da aynı modelden geçirilir ve sorgu vektörü (**query vector**) elde edilir. Sonra koleksiyonda bu vektöre en yakın olanlar aranır.

"Benzer" sözcüğünün sayıya dönüşmesi için bir ölçü gerekir. İki vektör arasındaki benzerliği ya da uzaklığı veren ölçüler, örneğin kosinüs benzerliği (**cosine similarity**), Öklid uzaklığı (**Euclidean distance**) ve nokta çarpımı (**dot product**), [Vektör benzerliği](./vector-similarity) konusunda ve ona bağlı sayfalarda anlatılır. Bu sayfada ölçünün formülüyle değil, onu kullanarak yapılan aramayla ilgileneceğiz.

::: tip Akılda tutun
Benzerlik araması, "en çok benzeyen nedir?" sorusunu "en yakın nokta hangisi?" sorusuna çevirir. Bunun için iki şey gerekir: aynı modelle üretilmiş vektörler ve bir uzaklık ya da benzerlik ölçüsü.
:::

## En yakın k komşu problemi

Problemi tam olarak yazalım. Elinizde N tane vektör var; her biri d boyutlu. Bir de sorgu vektörü `q` var. Seçtiğiniz ölçüye göre `q`'ya en yakın k vektörü bulmak istiyorsunuz. Buna en yakın k komşu (**k-nearest neighbors**, kısaca **kNN**) araması denir. k = 1 olduğunda yalnızca en yakın komşu (**nearest neighbor**) aranır.

```text
Girdi : N vektör (her biri d sayı), sorgu q, k, uzaklık ölçüsü
Çıktı : q'ya en yakın k vektörün kimlikleri, yakından uzağa sıralı
```

Kimlik (**id**) sözcüğü önemlidir. Arama size vektörün kendisini değil, hangi belgeye ait olduğunu söyleyen bir numara ya da anahtar döndürür. Uygulama bu kimlikle belgenin metnini, başlığını ya da fiyatını veritabanından okur.

Küçük bir örnekle başlayalım. Yedi filmi iki boyutlu, elle yazılmış vektörlerle temsil ediyoruz: birinci sayı filmin ne kadar "aksiyon", ikinci sayı ne kadar "duygusal" olduğunu gösteriyor. Gerçek gömme modellerinin boyutları böyle adlandırılabilir anlamlar taşımaz ve sayıları yüzlerle binler arasındadır; iki boyut yalnızca kağıt üzerinde çizebilmek içindir.

```python
import math

filmler = {
    "Kara Şimşek":      (0.9, 0.1),
    "Son Kurşun":       (0.8, 0.3),
    "Hız Sınırı":       (0.7, 0.2),
    "Yağmurda Veda":    (0.2, 0.9),
    "Mektuplar":        (0.1, 0.7),
    "Kayıp Yaz":        (0.4, 0.6),
    "Gece Nöbeti":      (0.6, 0.5),
}


def oklid(a, b):
    return math.sqrt(sum((x - y) ** 2 for x, y in zip(a, b)))


def en_yakin_k(sorgu, veri, k):
    uzakliklar = [(oklid(sorgu, vektor), ad) for ad, vektor in veri.items()]
    uzakliklar.sort()
    return uzakliklar[:k]


def yaricap_icinde(sorgu, veri, r):
    return sorted((oklid(sorgu, v), ad) for ad, v in veri.items() if oklid(sorgu, v) <= r)


sorgu = (0.75, 0.35)
print("k=3:")
for uzaklik, ad in en_yakin_k(sorgu, filmler, 3):
    print(f"  {ad:<14} {uzaklik:.3f}")
print("r=0.2:")
for uzaklik, ad in yaricap_icinde(sorgu, filmler, 0.2):
    print(f"  {ad:<14} {uzaklik:.3f}")
print("r=0.05:", yaricap_icinde(sorgu, filmler, 0.05))
```

```text
k=3:
  Son Kurşun     0.071
  Hız Sınırı     0.158
  Gece Nöbeti    0.212
r=0.2:
  Son Kurşun     0.071
  Hız Sınırı     0.158
r=0.05: []
```

Kodu adım adım okuyalım:

- `oklid` iki nokta arasındaki düz çizgi uzaklığını hesaplar: karşılıklı sayıların farklarının karelerini toplar ve toplamın karekökünü alır. Karekök (`math.sqrt`), karesi verilen sayıya eşit olan sayıdır; örneğin `math.sqrt(0.0050)` yaklaşık 0,071'dir. İlk satırın uzaklığı tam bu hesaptan gelir: `(0.75 - 0.8)² + (0.35 - 0.3)² = 0.0025 + 0.0025 = 0.005`. Formülün ayrıntısı [Öklid uzaklığı](./euclidean-distance) konusundadır.
- `en_yakin_k` sorgu ile **her** film arasındaki uzaklığı hesaplar, listeyi küçükten büyüğe sıralar ve ilk k tanesini alır. Bu en basit yoldur ve hiçbir yakını atlamaz.
- `yaricap_icinde` ise başka bir soru sorar: sorguya en fazla r uzaklıktaki filmlerin hepsi.

Sorgu (0,75; 0,35) "biraz duygusal bir aksiyon filmi" gibi bir noktada. En yakın üç komşusu Son Kurşun, Hız Sınırı ve Gece Nöbeti çıktı. Uzaklıklar da yakından uzağa sıralı geldi.

<VecNnTopKRangeDiagram />

::: tip Akılda tutun
En yakın k araması her zaman k sonuç döndürür (koleksiyonda en az k vektör varsa). Sonuçlar bir kimlik listesidir ve yakından uzağa sıralıdır.
:::

## En yakın k mı, yarıçap mı?

Aynı örnekte iki farklı soru sorduk ve iki farklı cevap aldık.

**En yakın k araması (top-k)** "bana en iyi k sonucu ver" der. Sonuç sayısı sabittir. Sorguya gerçekten yakın hiçbir şey olmasa bile k sonuç gelir; yalnızca uzaklıkları büyüktür. Gece Nöbeti 0,212 uzaklıkta olmasına rağmen listeye girdi, çünkü üçüncü en yakın oydu.

**Yarıçap araması (range search)** "bana şu kadar yakın olanların hepsini ver" der. Sonuç sayısı değişkendir. r = 0,2 ile iki film geldi; r = 0,05 ile hiçbir şey gelmedi. Boş liste de geçerli bir cevaptır: "yeterince benzer bir şey yok" demektir.

| | En yakın k | Yarıçap araması |
| --- | --- | --- |
| Soru | En yakın k tanesi hangileri? | r içindekilerin hepsi hangileri? |
| Sonuç sayısı | Her zaman k | 0 ile N arasında |
| Tipik kullanım | Arama sonuçları, öneri listesi | Kopya bulma, "benzeri yoksa yeni kayıt" kararı |
| Ayarlanan değer | k | r (bir eşik) |

Uygulamada ikisi sık sık birleştirilir: en yakın k sonucu alırsınız, sonra skoru bir eşiğin altında kalanları atarsınız. Örneğin bir yardım sitesinde, en benzer 5 makaleyi alıp benzerliği düşük olanları göstermemek, kullanıcıya alakasız bir makale önermekten iyidir.

::: warning Eşik değeri modelden modele değişir
"Kosinüs benzerliği 0,8'in üstündeyse benzerdir" gibi bir kural, yalnızca onu belirlediğiniz modelde anlamlıdır. Örneğin `multilingual-e5-large` modelinin kartı (2026), skorların çoğunlukla 0,7 ile 1,0 arasında toplandığını, bunun eğitim ayarından gelen beklenen bir davranış olduğunu ve skorların mutlak değerinden çok sırasının önemli olduğunu yazar. Böyle bir modelde 0,8 eşiği ilgisiz metinleri de geçirebilir. Eşiği kendi verinizde, elle etiketlenmiş birkaç düzine örnek çiftle seçin ve model değiştiğinde yeniden seçin. Bu konu [Gömme kayması](./embedding-drift) sayfasında da ele alınıyor.
:::

## İki ayar: k ve ölçü

### k kaç olmalı?

k, kaç sonuca ihtiyacınız olduğuna göre seçilir. Bir arama sayfası ilk ekranda 10 sonuç gösteriyorsa k = 10 doğaldır. Arama sonuçları başka bir adıma, örneğin daha pahalı bir yeniden sıralama (**reranking**) modeline gidecekse, k daha büyük tutulur (50, 100): ilk aşama geniş bir aday listesi toplar, ikinci aşama onları daha dikkatli sıralar. Bu iki aşamalı düzen [Yeniden sıralama](./reranking) konusunda anlatılır. Bir dil modeline bağlam olarak verilecek parçalar (**chunk**) için k, modelin okuyabileceği metin miktarıyla sınırlıdır; bu kullanım [Bağlam getirme](../17-retrieval-augmented-generation/context-retrieval) konusunda anlatılıyor.

### Ölçü değişince komşular değişir

İkinci ayar ölçüdür. Ölçü değişirse "en yakın" sözcüğünün anlamı da değişir. Aşağıdaki kod aynı üç noktayı Öklid uzaklığına ve kosinüs benzerliğine göre sıralıyor.

```python
import math


def oklid(a, b):
    return math.sqrt(sum((x - y) ** 2 for x, y in zip(a, b)))


def kosinus(a, b):
    nokta = sum(x * y for x, y in zip(a, b))
    return nokta / (math.hypot(*a) * math.hypot(*b))


veri = {"A": (0.3, 0.1), "B": (0.9, 0.9), "C": (0.1, 0.5)}
sorgu = (0.2, 0.2)

print("Öklid:  ", sorted(veri, key=lambda ad: oklid(sorgu, veri[ad])))
print("Kosinüs:", sorted(veri, key=lambda ad: -kosinus(sorgu, veri[ad])))
for ad, v in veri.items():
    print(ad, round(oklid(sorgu, v), 3), round(kosinus(sorgu, v), 3))
```

```text
Öklid:   ['A', 'C', 'B']
Kosinüs: ['B', 'A', 'C']
A 0.141 0.894
B 0.99 1.0
C 0.316 0.832
```

`kosinus` iki vektörün **yönlerinin** ne kadar benzediğini ölçer; uzunlukları işe karışmaz. `math.hypot(*a)` bir vektörün uzunluğunu verir. Öklid uzaklığına göre sorguya en yakın nokta A'dır (0,141 uzakta). Kosinüs benzerliğine göre ise en benzer nokta B'dir (1,0), çünkü B sorguyla tam aynı yönde duruyor; yalnızca çok daha uzun. Öklid uzaklığı B'yi en sona koyuyor, çünkü B sorgudan en uzak noktada.

Kosinüs sıralamasında küçükten büyüğe değil büyükten küçüğe sıraladık (`-kosinus`). Uzaklıkta küçük olan iyidir, benzerlikte büyük olan. Bu fark kodda sık hataya yol açar.

<VecNnMetricChoiceDiagram />

Hangi ölçüyü seçeceğinize siz değil, büyük ölçüde gömme modeli karar verir. Model eğitilirken hangi ölçüyle eğitildiyse, aramada da o ölçüyü kullanmak gerekir. Birçok modelin belgesi bunu açıkça yazar. Vektörler uzunluğu 1 olacak biçimde normalleştirilmişse (**normalization**), üç ölçü aynı sıralamayı verir; bu yüzden birçok sistem vektörleri saklamadan önce normalleştirir. Ayrıntılar [Vektör normalleştirme](./vector-normalization) konusundadır.

::: tip Akılda tutun
Uzaklıkta küçük, benzerlikte büyük değer iyidir. Ölçüyü modelin belgesine göre seçin; vektörler normalleştirilmişse kosinüs, nokta çarpımı ve Öklid aynı sıralamayı verir.
:::

## Metin dışındaki kullanımlar

En yakın komşu araması, anlamsal aramanın (**semantic search**, bkz. [Anlamsal arama](./semantic-search)) çok ötesinde kullanılır. Vektöre çevrilebilen her şey için aynı soru sorulabilir:

- **Öneri:** Bir kullanıcının beğendiği şarkıların vektörlerine yakın şarkıları önermek.
- **Görsel arama:** Bir ürün fotoğrafına en çok benzeyen ürünleri bulmak. Görüntü vektörleri [Görüntü gömmeleri](./image-embeddings) konusunda anlatılır.
- **Kopya bulma:** Yarıçap araması ile birbirine çok yakın, yani neredeyse aynı içerikleri bulmak.
- **Aykırı değer bulma:** En yakın komşusu bile çok uzakta olan bir kayıt, alışılmadık bir kayıt olabilir; örneğin şüpheli bir işlem.
- **Sınıflandırma:** Yeni bir örneğin sınıfını, en yakın komşularının sınıflarına bakarak tahmin etmek.

Son madde, "kNN" kısaltmasının en eski kullanımıdır: Wikipedia'daki özete göre yöntemi ilk olarak 1951'de Evelyn Fix ve Joseph Hodges geliştirdi. Fikir çok basittir: yeni bir örneğin en yakın k komşusuna bakın, komşular arasında en sık görülen etiketi seçin. Aşağıdaki kod destek taleplerini iki boyutlu vektörlerle "kargo" ya da "fatura" diye sınıflandırıyor.

```python
import math
from collections import Counter

etiketli = [
    ((0.9, 0.1), "kargo"), ((0.8, 0.2), "kargo"), ((0.7, 0.3), "kargo"),
    ((0.2, 0.9), "fatura"), ((0.1, 0.8), "fatura"), ((0.3, 0.7), "fatura"),
    ((0.5, 0.5), "fatura"),
]


def oklid(a, b):
    return math.sqrt(sum((x - y) ** 2 for x, y in zip(a, b)))


def knn_siniflandir(sorgu, k):
    komsular = sorted(etiketli, key=lambda cift: oklid(sorgu, cift[0]))[:k]
    oylar = Counter(etiket for _, etiket in komsular)
    return oylar.most_common(1)[0][0], dict(oylar)


for k in (1, 3, 5):
    print(k, knn_siniflandir((0.6, 0.4), k))
```

```text
1 ('fatura', {'fatura': 1})
3 ('kargo', {'fatura': 1, 'kargo': 2})
5 ('kargo', {'fatura': 2, 'kargo': 3})
```

`Counter` her etiketin kaç kez geçtiğini sayar, `most_common(1)` en sık olanı verir. Sorgu (0,6; 0,4) iki grubun arasında duruyor. k = 1'de tek komşu (0,5; 0,5) noktasıdır ve o "fatura" etiketlidir. k = 3'te iki "kargo" komşusu da hesaba girer ve karar değişir. k küçükse tek bir gürültülü örnek kararı belirleyebilir; k büyükse uzaktaki örnekler de oy kullanır. Makine öğrenmesi bölümünde (Bölüm 4) kNN sınıflandırmaya daha ayrıntılı bakılacak.

## Bir sorgunun maliyeti: N × d

Yukarıdaki bütün örneklerde sorguyu koleksiyondaki **her** vektörle karşılaştırdık. Bir karşılaştırma d boyut için d çarpma ve d toplama demektir. N vektörle karşılaştırmak ise:

```text
bir sorgunun işi ≈ N × d çarpma ve toplama
```

Sayılarla düşünelim. Yedi filmlik örnekte N = 7, d = 2: 14 çarpma. Şimdi gerçekçi bir koleksiyon alalım: bir milyon belge parçası, her biri 768 boyutlu.

```text
N × d = 1.000.000 × 768 = 768.000.000 çarpma ve toplama (tek sorgu için)
saniyede 100 sorgu  → saniyede 76,8 milyar çarpma ve toplama
```

Modern işlemciler bu tür hesaplamaları çok hızlı yapar ve bu iş birçok durumda hala kabul edilebilir. Ama N yüz milyonlara çıktığında ya da saniyede binlerce sorgu geldiğinde, her sorguda her vektöre bakmak hem yavaşlar hem pahalılaşır. Maliyet N ile doğru orantılıdır: koleksiyon iki katına çıkınca her sorgunun işi de iki katına çıkar.

<VecNnCostDiagram />

Bu sorunun iki cevabı vardır ve bu bölümün sonraki sayfaları onları anlatır:

1. **Kesin arama:** Her vektöre bakmaya devam etmek, ama bunu olabildiğince verimli yapmak. Sonuç her zaman doğrudur. [Kesin en yakın komşu araması ve düz indeks](./exact-nearest-neighbor-search) konusunda anlatılır.
2. **Yaklaşık arama:** Vektörleri önceden bir yapıya (bir indekse) yerleştirip her sorguda yalnızca küçük bir kısmına bakmak. Çok daha hızlıdır, ama gerçek en yakın komşulardan bazılarını kaçırabilir. [Yaklaşık en yakın komşu araması](./approximate-nearest-neighbor) konusunda anlatılır.

İkinci yolda ne kadar doğru sonuç kaçırıldığını ölçen değere duyarlılık (**recall**) denir. Ayrıntılar [İndeks duyarlılığı](./index-recall) konusundadır.

::: tip Akılda tutun
Her vektöre bakan bir arama, sorgu başına yaklaşık N × d iş yapar. Koleksiyon büyüdükçe bu iş de aynı oranda büyür; yaklaşık arama yöntemleri tam bu büyümeyi kırmak için vardır.
:::

## Tuzaklar

::: warning Farklı modellerin vektörleri karşılaştırılamaz
Sorgu vektörü ile koleksiyondaki vektörler aynı gömme modeliyle, hatta aynı model sürümüyle üretilmiş olmalıdır. Başka bir modelin vektörleri başka bir koordinat sistemindedir; aradaki uzaklıklar hiçbir şey ifade etmez, ama arama yine de sessizce sonuç döndürür. Bu konu [Gömme kayması](./embedding-drift) sayfasında ayrıntılı anlatılır.
:::

::: warning En yakın komşu her zaman ilgili değildir
En yakın k araması, koleksiyonda soruyla ilgili hiçbir şey olmasa da k sonuç döndürür. "En yakın" ile "yeterince yakın" aynı şey değildir. Sonuçları kullanıcıya ya da bir dil modeline vermeden önce skorlarına bakın ve gerekirse bir eşik uygulayın.
:::

::: warning Sıralama yönünü karıştırmak
Uzaklık ölçülerinde küçük, benzerlik ölçülerinde büyük değer iyidir. Bir kütüphane "uzaklık" döndürürken siz onu "benzerlik" sanıp büyükten küçüğe sıralarsanız, en alakasız sonuçları en üstte gösterirsiniz. Kullandığınız aracın skorun hangi yönde iyi olduğunu nasıl belirttiğini belgesinden okuyun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Benzerlik araması | Similarity search | Bir sorguya en çok benzeyen öğeleri bir koleksiyonda bulmak. |
| En yakın komşu | Nearest neighbor | Bir sorguya seçilen ölçüye göre en yakın vektör. |
| En yakın k komşu | k-nearest neighbors (kNN) | Sorguya en yakın k vektör ya da bunları bulma araması. |
| Yarıçap araması | Range search | Sorguya en fazla r uzaklıktaki bütün vektörleri bulmak. |
| Sorgu vektörü | Query vector | Aranan şeyin gömme modeliyle üretilmiş vektörü. |
| Kimlik | Id | Bir vektörün hangi belgeye ya da öğeye ait olduğunu gösteren anahtar. |
| Kesin arama | Exact search | Her vektöre bakan ve hiçbir komşuyu kaçırmayan arama. |
| Yaklaşık en yakın komşu | Approximate nearest neighbor (ANN) | Bazı komşuları kaçırma pahasına çok daha hızlı arama. |
| Duyarlılık | Recall | Gerçek en yakın komşuların ne kadarının bulunduğu. |

## Özet

::: tip Özet
- Benzerlik araması, "en çok benzeyen hangisi?" sorusunu gömme uzayında "en yakın nokta hangisi?" sorusuna çevirir.
- En yakın k araması her zaman k sonuç döndürür; yarıçap araması ise belli bir uzaklık içindeki her şeyi döndürür ve boş da dönebilir.
- k, kaç sonuca ihtiyacınız olduğuna göre seçilir; yeniden sıralama gibi ikinci bir aşama varsa daha büyük tutulur.
- Ölçü değişince komşular değişir. Ölçüyü gömme modelinin belgesine göre seçin; normalleştirilmiş vektörlerde kosinüs, nokta çarpımı ve Öklid aynı sıralamayı verir.
- En yakın komşu araması öneri, görsel arama, kopya ve aykırı değer bulma ile sınıflandırmada da kullanılır.
- Her vektöre bakan bir arama sorgu başına yaklaşık N × d iş yapar; bu maliyet kesin ve yaklaşık arama yöntemlerinin çıkış noktasıdır.
:::

## Kaynaklar

- [Wikipedia: Nearest neighbor search](https://en.wikipedia.org/wiki/Nearest_neighbor_search)
- [Wikipedia: k-nearest neighbors algorithm](https://en.wikipedia.org/wiki/K-nearest_neighbors_algorithm)
- [Aumüller, Bernhardsson ve Faithfull (2018): ANN-Benchmarks: A Benchmarking Tool for Approximate Nearest Neighbor Algorithms (arXiv)](https://arxiv.org/abs/1807.05614)
- [Hugging Face: intfloat/multilingual-e5-large model kartı (SSS bölümü)](https://huggingface.co/intfloat/multilingual-e5-large)
- [Python belgeleri: math.dist ve math.hypot](https://docs.python.org/3/library/math.html)
- [Python belgeleri: collections.Counter](https://docs.python.org/3/library/collections.html#collections.Counter)
