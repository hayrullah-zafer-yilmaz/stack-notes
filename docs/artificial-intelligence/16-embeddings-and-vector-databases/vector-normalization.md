---
title: Vektör normalleştirme (Vector Normalization)
description: L2 normalleştirmenin elle ve Python'da yapılması, normalleştirmeden sonra kosinüs, nokta çarpımı ve Öklid'in aynı sıralamayı vermesi, indeksleme anında bir kez normalleştirmek, normalleştirmenin uygun olmadığı durumlar, özellik standartlaştırmasıyla farkı, kayan nokta duyarlılığı ve float32, ortalama alma ve kısaltmadan sonra yeniden normalleştirme.
---

# Vektör normalleştirme (Vector Normalization)

Normalleştirme, bir vektörü yönünü değiştirmeden uzunluğu 1 olacak biçimde ölçeklemektir. Küçük bir işlemdir ama etkisi büyüktür: normalleştirilmiş vektörlerde kosinüs benzerliği, nokta çarpımı ve Öklid uzaklığı aynı sıralamayı verir ve en ucuz hesap olan nokta çarpımı yeterli olur. Bu sayfada normalleştirmeyi elle ve kodla yapacak, ne zaman yapılması ve ne zaman yapılmaması gerektiğini görecek ve kayan nokta sayılarının getirdiği küçük sürprizleri öğreneceksiniz.

::: info Bu konuda
- L2 normalleştirme: elle hesap
- Python'da normalleştirme ve sıfır vektörü
- Normalleştirmeden sonra ölçüler eşitlenir
- Bir kez normalleştir: indeksleme ve sorgu anı
- Normalleştirmenin uygun olmadığı durumlar
- Kayan nokta duyarlılığı ve float32
- Ortalama ve kısaltmadan sonra yeniden normalleştirme
:::

## L2 normalleştirme: elle hesap

Bir vektörün uzunluğu (normu), sayılarının karelerinin toplamının kareköküdür. `(3, 4)` için `√(3² + 4²) = √25 = 5`. Bu uzunluğa Öklid uzunluğu ya da L2 normu denir; adın nedeni [Manhattan uzaklığı](./manhattan-distance) sayfasında anlatılıyor.

Vektörü normalleştirmek için her sayıyı bu uzunluğa bölersiniz:

```text
(3, 4) / 5 = (3 ÷ 5, 4 ÷ 5) = (0,6; 0,8)
```

Sonucun uzunluğunu kontrol edin: `√(0,6² + 0,8²) = √(0,36 + 0,64) = √1 = 1`. Uzunluğu 1 olan vektöre birim vektör (**unit vector**) denir. Bu işleme L2 normalleştirme (**L2 normalization**) denir:

```text
birim(v) = v / |v| = (v₁ / |v|, v₂ / |v|, ..., vₙ / |v|)
```

Bütün sayılar aynı sayıya bölündüğü için aralarındaki oranlar değişmez; `(3, 4)` ile `(0,6; 0,8)`'de ikinci sayı birincinin 4/3 katıdır. Oranlar değişmediği için yön de değişmez. Uzun bir ok kısalır, kısa bir ok uzar; ama hepsi baktıkları yöne bakmaya devam eder ve uçları yarıçapı 1 olan bir çemberin (çok boyutta bir kürenin) üzerine düşer.

<VecNormalizationUnitCircleDiagram />

Başka normalleştirme türleri de vardır. Örneğin L1 normalleştirmede vektör, sayılarının mutlak değerlerinin toplamına bölünür; sonuçta sayıların toplamı 1 olur ve vektör bir olasılık dağılımı gibi okunabilir. Gömme vektörleri bağlamında "normalleştirme" denince ise neredeyse her zaman L2 normalleştirme kastedilir.

::: tip Akılda tutun
Normalleştirmek = her sayıyı vektörün uzunluğuna bölmek. Yön aynı kalır, uzunluk 1 olur.
:::

## Python'da normalleştirme

Aşağıdaki kod normalleştirmeyi yazıyor ve iki vektörün normalleştirilmeden önceki ve sonraki benzerliklerini karşılaştırıyor. `math.hypot(*v)` vektörün uzunluğunu verir. Uzunluk sıfırsa bölme yapılamayacağı için fonksiyon açık bir hata veriyor:

```python
import math


def birim(v):
    uzunluk = math.hypot(*v)
    if uzunluk == 0:
        raise ValueError("sıfır vektörü normalleştirilemez")
    return tuple(x / uzunluk for x in v)


def nokta(a, b):
    return math.fsum(x * y for x, y in zip(a, b, strict=True))


def kosinus(a, b):
    return nokta(a, b) / (math.hypot(*a) * math.hypot(*b))


a, b = (3.0, 4.0), (8.0, 6.0)
ua, ub = birim(a), birim(b)
print("birim a        :", ua, "uzunluk:", math.hypot(*ua))
print("birim b        :", ub, "uzunluk:", math.hypot(*ub))
print("kosinüs(a, b)  :", kosinus(a, b))
print("nokta(ua, ub)  :", nokta(ua, ub))
print("nokta(a, b)    :", nokta(a, b))
print(birim((0.0, 0.0)))  # ✗ ValueError: sıfır vektörü normalleştirilemez
```

```text
birim a        : (0.6, 0.8) uzunluk: 1.0
birim b        : (0.8, 0.6) uzunluk: 1.0
kosinüs(a, b)  : 0.96
nokta(ua, ub)  : 0.96
nokta(a, b)    : 48.0
```

`b = (8, 6)`'nın uzunluğu 10'dur; normalleştirilince `(0.8, 0.6)` olur. Çıktının en önemli satırları ortadaki üç satır: ham vektörlerin kosinüsü 0,96; birim vektörlerin nokta çarpımı da 0,96. Ham vektörlerin nokta çarpımı ise 48, çünkü uzunlukları (5 ve 10) çarpıma giriyor. Son satır ise çıktı yerine hata veriyor: sıfır vektörü reddedildi.

Sıfır vektörü için hata vermek, sessizce bir sonuç döndürmekten daha iyidir. Sıfır vektörü genellikle bir sorunun işaretidir (boş metin, bozuk veri) ve onu indekse koymak yerine kaynağını bulmak gerekir. Bu tuzağın kosinüs tarafı [Kosinüs benzerliği](./cosine-similarity) sayfasında anlatılıyor.

## Normalleştirmeden sonra ölçüler eşitlenir

Normalleştirilmiş vektörlerde üç ölçü aynı bilgiyi taşır:

- **Nokta çarpımı = kosinüs.** Kosinüs formülünün paydası `|a| × |b| = 1 × 1 = 1` olur.
- **Öklid uzaklığı kosinüse bağlanır.** `|a − b|² = 2 − 2 cos(a, b)`; bu eşitliğin elle türetilişi [Öklid uzaklığı](./euclidean-distance) sayfasında. Kosinüs büyüdükçe Öklid uzaklığı küçülür, yani sıralama aynıdır.

Bu yüzden normalleştirilmiş vektörlerle çalışırken hangi ölçüyü seçtiğiniz yalnızca skorun görünüşünü değiştirir, hangi sonucun ilk geleceğini değiştirmez. [Vektör benzerliği](./vector-similarity) sayfasındaki örnekte dört ölçü dört farklı sıralama vermişti; o vektörler normalleştirilmemişti.

OpenAI belgeleri (2026), kendi gömme vektörlerinin 1 uzunluğunda döndüğünü, bu yüzden kosinüsün yalnızca nokta çarpımıyla biraz daha hızlı hesaplanabileceğini ve kosinüs ile Öklid'in aynı sıralamayı vereceğini yazar. Her model böyle değildir; kullandığınız modelin vektörlerini birkaç örnekle ölçün.

::: tip Akılda tutun
Birim vektörlerde nokta çarpımı kosinüse eşittir ve Öklid aynı sıralamayı verir. Ölçü tartışması, normalleştirmeden sonra büyük ölçüde ortadan kalkar.
:::

## Bir kez normalleştir

Kosinüs benzerliğini her karşılaştırmada baştan hesaplamak gereksiz iş demektir. 1 milyon belgeli bir indekste tek bir sorgu için kosinüs hesaplarsanız, her belgenin uzunluğunu (karekökü dahil) yeniden hesaplar ve her seferinde bir bölme yaparsınız. Oysa belgelerin uzunluğu değişmez.

Çözüm, normalleştirmeyi iki yere taşımaktır:

1. **İndeksleme anında**, her belge vektörü indekse eklenmeden önce **bir kez** normalleştirilir ve birim vektör olarak saklanır.
2. **Sorgu anında**, gelen sorgu vektörü normalleştirilir. Bu tek bir vektör için yapılan küçük bir iştir.

Bundan sonra her karşılaştırma yalnızca bir nokta çarpımıdır: çarpma ve toplama, karekök ve bölme yok.

<VecNormalizationPipelineDiagram />

Sentence-Transformers belgeleri anlamsal arama için bu düzeni önerir: belge vektörlerini 1 uzunluğuna normalleştirip skor fonksiyonu olarak nokta çarpımını kullanmak. Qdrant belgeleri (2026) de kosinüs ölçüsü seçildiğinde vektörlerin koleksiyona eklenirken bir kez normalleştirildiğini ve karşılaştırmanın nokta çarpımına dönüştüğünü anlatır. Faiss belgeleri ise kosinüs benzerliği için vektörlerin indekse eklenmeden önce `faiss.normalize_L2` ile normalleştirilmesini ve iç çarpım indeksi kullanılmasını, sorguların da aramadan önce normalleştirilmesini önerir.

::: warning Sorguyu normalleştirmeyi unutmak
Belgeleri normalleştirip sorguyu unutursanız, sıralama yine de doğru çıkar: sorgunun uzunluğu bütün belgelerin skorunu aynı oranda büyütür. Ama skorların kendisi yanlış olur; 0,8 olması gereken benzerlik 12,4 gibi bir sayıya dönüşür. "Benzerlik 0,75'in altındaysa sonuç gösterme" gibi bir eşik kullanıyorsanız, bu hata bütün eşik mantığınızı sessizce bozar. Sorguyu ve belgeleri aynı fonksiyonla normalleştirin.
:::

::: tip Akılda tutun
Belgeleri indeksleme anında bir kez, sorguyu arama anında normalleştirin. Sonra her karşılaştırma düz bir nokta çarpımıdır.
:::

## Normalleştirmenin uygun olmadığı durumlar

Normalleştirme uzunluk bilgisini atar. Uzunluk bir anlam taşıyorsa bu bir kayıptır.

**Uzunluk bilinçli bir sinyalse.** Bazı modeller nokta çarpımıyla eğitilir ve vektör uzunluğunu bilgi taşımak için kullanır: bir öneri sisteminde ürünün genel popülerliği, bir arama modelinde belgenin genel önemi gibi. Bu durumda normalleştirmek modelin öğrendiği bir şeyi siler. Modelin belgesi nokta çarpımı öneriyorsa ve vektörler normalleştirilmemiş halde dönüyorsa, normalleştirmeden önce iki seçeneği kendi verinizde karşılaştırın. Uzunluğun skora etkisi [Nokta çarpımı benzerliği](./dot-product-similarity) sayfasında anlatılıyor.

**Sayısal özellikleri karşılaştırıyorsanız.** L2 normalleştirme her vektörü kendi uzunluğuna böler; farklı birimlerdeki özellikleri eşitlemez. Yaş ve gelirden oluşan iki müşteri vektörüne bakın:

```python
import math


def birim(v):
    uzunluk = math.hypot(*v)
    return tuple(x / uzunluk for x in v)


genc = (20, 20_000)
yasli = (60, 60_000)
print("ham uzaklık   :", round(math.dist(genc, yasli), 1))
print("birim genç    :", tuple(round(d, 6) for d in birim(genc)))
print("birim yaşlı   :", tuple(round(d, 6) for d in birim(yasli)))
print("birim uzaklık :", math.dist(birim(genc), birim(yasli)))
```

```text
ham uzaklık   : 40000.0
birim genç    : (0.001, 1.0)
birim yaşlı   : (0.001, 1.0)
birim uzaklık : 0.0
```

20 yaşında ve 20.000 TL kazanan biri ile 60 yaşında ve 60.000 TL kazanan biri, normalleştirmeden sonra **aynı vektöre** dönüştü: ikisinde de gelir yaşın 1.000 katı, yani yönleri aynı. Normalleştirme yalnızca oranı korudu, büyüklüğü attı. Ayrıca gelir hala vektörün neredeyse tamamını kaplıyor (`1.0` karşısında `0.001`). Bu tür veriler için doğru araç, her **özelliği** (sütunu) kendi ortalaması ve standart sapmasıyla ölçekleyen standartlaştırmadır; [Öklid uzaklığı](./euclidean-distance) sayfasında gösteriliyor. L2 normalleştirme satır satır, standartlaştırma sütun sütun çalışır.

**Sıfır vektörleri ve neredeyse sıfır vektörler.** Uzunluğu sıfır olan bir vektör normalleştirilemez. Uzunluğu çok küçük bir vektör ise normalleştirilince, içindeki küçük gürültü büyütülüp anlamlı bir yönmüş gibi görünür. Çok kısa vektörler çoğu zaman boş ya da anlamsız girdilerden gelir; onları ayıklamak normalleştirmekten daha iyidir.

::: warning Normalleştirmeyi standartlaştırma sanmak
"Verimi normalleştirdim" cümlesi farklı insanlar için farklı şeyler anlatır. Gömme vektörlerinde genellikle her vektörü birim uzunluğa getirmek (L2), tablo verilerinde ise her sütunu ölçeklemek (standartlaştırma ya da 0 ile 1 arasına sıkıştırma) kastedilir. İkisi birbirinin yerine geçmez. Hangi işlemi yaptığınızı adıyla yazın.
:::

## Kayan nokta duyarlılığı

Bilgisayar ondalıklı sayıları kayan nokta (**floating point**) biçiminde, sınırlı sayıda basamakla tutar. Bu yüzden normalleştirilmiş bir vektörün uzunluğu her zaman tam 1 çıkmaz. Python'un `float` türü 64 bitlik (çift duyarlıklı, float64) sayılardır. Vektör veritabanları ise belleği yarıya indirmek için vektörleri genellikle 32 bitlik (float32) sayılarla saklar. Python'da float32 dizisi `array("f", ...)` ile kurulabilir:

```python
import math
from array import array


def birim(v):
    uzunluk = math.hypot(*v)
    return tuple(x / uzunluk for x in v)


for v in [(1, 1), (1, 1, 1), (1, 2, 3)]:
    print(v, "→ uzunluk", repr(math.hypot(*birim(v))))

v = birim((0.1, 0.2, 0.3, 0.4, 0.5))
v32 = array("f", v)
print("float32 uzunluk:", repr(math.hypot(*v32)))
print("tam 1 mi?      :", math.hypot(*v32) == 1.0)
print("1'e yakın mı?  :", math.isclose(math.hypot(*v32), 1.0, abs_tol=1e-6))
print("bayt: float64 =", array("d", v).itemsize * len(v), ", float32 =", v32.itemsize * len(v32))
```

```text
(1, 1) → uzunluk 0.9999999999999999
(1, 1, 1) → uzunluk 1.0000000000000002
(1, 2, 3) → uzunluk 1.0
float32 uzunluk: 0.9999999946402497
tam 1 mi?      : False
1'e yakın mı?  : True
bayt: float64 = 40 , float32 = 20
```

Float64'te bile normalleştirilmiş uzunluk bazen 1'in biraz altında, bazen biraz üstünde çıkıyor; fark on altıncı basamakta. Float32'ye çevrilince fark dokuzuncu basamağa çıkıyor. `array("d", ...)` float64, `array("f", ...)` float32 dizisi kurar; `itemsize` her sayının bayt cinsinden boyudur. Beş sayılık vektör float64'te 40, float32'de 20 bayt tutuyor.

Bu küçük farklar sıralamayı pratikte hiç değiştirmez. Ama iki yerde sorun çıkarır:

- **Eşitlikle kontrol:** `uzunluk == 1.0` diye denetleyen bir kod, doğru normalleştirilmiş vektörleri bile reddedebilir. Bunun yerine `math.isclose(uzunluk, 1.0, abs_tol=1e-6)` gibi bir tolerans kullanın.
- **Açı hesabı:** Bir vektörün kendisiyle nokta çarpımı 1'i çok az aşabilir ve `math.acos` hata verir. Çözümü [Kosinüs benzerliği](./cosine-similarity) sayfasında.

Vektörleri daha da az bitle saklamak (8 bit, hatta 1 bit) bellek ve hızda büyük kazanç sağlar, ama hassasiyet çok daha belirgin biçimde düşer. Bu teknikler [Vektör nicemleme](./vector-quantization) konusunda anlatılıyor.

::: warning Uzunluğu tam 1 diye denetlemek
Normalleştirilmiş vektörlerin uzunluğunu `==` ile kontrol etmeyin; kayan nokta sayıları bunu çoğu zaman sağlamaz. Bir tolerans seçin ve testlerinizde de onu kullanın.
:::

## Ortalama ve kısaltmadan sonra yeniden normalleştirme

Normalleştirilmiş vektörler üzerinde yapılan bazı işlemler, sonucu birim vektör olmaktan çıkarır. En sık iki durum:

- **Ortalama almak.** Birkaç belgenin ya da bir belgenin parçalarının vektörlerinin ortalamasını alarak tek bir vektör üretmek yaygındır; bir kümenin merkezini bulmak da bir ortalamadır. İki birim vektörün ortalaması, aynı yöne bakmıyorlarsa, birim vektörden kısadır.
- **Kısaltmak.** Bazı modellerin vektörleri, yalnızca ilk boyutları alınarak kısaltılabilecek biçimde eğitilir. Kısaltılmış vektörün uzunluğu artık 1 değildir. OpenAI belgeleri (2026) de vektörün boyutunu elle kısaltıyorsanız sonucu normalleştirmeniz gerektiğini yazar. Kısaltılabilir vektörler [Gömme boyutları](./embedding-dimensions) konusunda anlatılıyor.

```python
import math


def birim(v):
    uzunluk = math.hypot(*v)
    return tuple(x / uzunluk for x in v)


a = birim((1.0, 0.0, 1.0, 0.0))
b = birim((0.0, 1.0, 1.0, 0.0))

ortalama = tuple((x + y) / 2 for x, y in zip(a, b))
print("ortalamanın uzunluğu:", round(math.hypot(*ortalama), 4))
print("yeniden birim       :", round(math.hypot(*birim(ortalama)), 4))

kisaltilmis = a[:2]
print("ilk 2 boyutun uzunluğu:", round(math.hypot(*kisaltilmis), 4))
print("yeniden birim         :", birim(kisaltilmis))
```

```text
ortalamanın uzunluğu: 0.866
yeniden birim       : 1.0
ilk 2 boyutun uzunluğu: 0.7071
yeniden birim         : (1.0, 0.0)
```

`a` ile `b` arasında 60 derecelik bir açı var (kosinüsleri 0,5); ortalamalarının uzunluğu 0,866'ya düştü. `a`'nın ilk iki boyutunu almak ise uzunluğu 0,7071'e indirdi. İki durumda da `birim` fonksiyonunu bir kez daha çağırmak uzunluğu 1'e geri getiriyor. Bunu unutursanız, nokta çarpımı artık kosinüs değildir ve ortalaması alınmış vektörler, diğerlerinden sistematik olarak düşük skor alır.

::: tip Akılda tutun
Ortalama aldıktan, kısalttıktan ya da vektörleri herhangi bir biçimde birleştirdikten sonra yeniden normalleştirin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Normalleştirme | normalization | Vektörü yönünü koruyarak belirli bir uzunluğa getirmek. |
| L2 normalleştirme | L2 normalization | Vektörü Öklid uzunluğuna bölmek; sonuç birim vektördür. |
| Birim vektör | unit vector | Uzunluğu 1 olan vektör. |
| Norm | norm | Bir vektörün uzunluğu. |
| Standartlaştırma | standardization | Her özelliği (sütunu) ortalama ve standart sapmasıyla ölçeklemek. |
| Kayan nokta sayısı | floating point number | Ondalıklı sayıların sınırlı basamakla tutulduğu biçim. |
| Çift / tek duyarlık | float64 / float32 | 64 ve 32 bitlik kayan nokta sayıları. |
| Tolerans | tolerance | Eşitlik kontrolünde izin verilen küçük fark. |

## Özet

::: tip Özet
- L2 normalleştirme her sayıyı vektörün uzunluğuna böler: `(3, 4)` → `(0,6; 0,8)`. Yön aynı kalır, uzunluk 1 olur.
- Birim vektörlerde nokta çarpımı kosinüse eşittir; Öklid de aynı sıralamayı verir.
- Belgeleri indeksleme anında bir kez, sorguyu arama anında normalleştirin; sonra yalnızca nokta çarpımı hesaplayın.
- Uzunluk bir sinyalse ya da model nokta çarpımıyla eğitildiyse normalleştirmek bilgi kaybettirebilir; farklı birimlerdeki özellikler için doğru araç standartlaştırmadır.
- Sıfır vektörü normalleştirilemez; boş ve bozuk girdileri ayıklayın.
- Kayan nokta yüzünden uzunluk tam 1 çıkmayabilir; tolerans kullanın.
- Ortalama aldıktan ya da kısalttıktan sonra yeniden normalleştirin.
:::

## Kaynaklar

- [Faiss wiki: MetricType and distances](https://github.com/facebookresearch/faiss/wiki/MetricType-and-distances)
- [Sentence-Transformers belgeleri: Semantic Search](https://sbert.net/examples/sentence_transformer/applications/semantic-search/README.html)
- [Qdrant belgeleri: Search (2026)](https://qdrant.tech/documentation/search/search/)
- [OpenAI API belgeleri: Embeddings (2026)](https://developers.openai.com/api/docs/guides/embeddings)
- [Python belgeleri: math modülü (hypot, isclose)](https://docs.python.org/3/library/math.html)
