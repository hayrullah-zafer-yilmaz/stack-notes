---
title: Vektör benzerliği (Vector Similarity)
description: İki vektörün ne kadar benzediğini ölçmenin iki yolu (benzerlik ve uzaklık), büyük ya da küçük sayının iyi olduğu ölçüler, dört temel ölçünün aynı veride farklı sıralama vermesi, uzaklığı benzerliğe çevirmek, metrik özellikleri ve üçgen eşitsizliği, doğru ölçüyü seçmek.
---

# Vektör benzerliği (Vector Similarity)

Bir gömme modeli her metni bir vektöre çevirdikten sonra asıl soru şudur: iki vektör birbirine ne kadar benziyor? Anlamsal arama, öneri sistemleri, tekrar eden kayıtları bulmak ve kümeleme bu tek sorunun cevabına dayanır. Bu sayfada bu soruyu cevaplamanın iki temel yolunu, dört yaygın ölçüyü ve aralarından nasıl seçim yapacağınızı göreceksiniz. Her ölçünün ayrıntısı kendi sayfasında anlatılıyor; burası haritadır.

::: info Bu konuda
- Vektörü ok ya da nokta olarak görmek
- Benzerlik ve uzaklık: hangisinde büyük sayı iyidir?
- Dört temel ölçü ve aynı veride verdikleri dört farklı sıralama
- Uzaklığı benzerliğe, benzerliği uzaklığa çevirmek
- Metrik özellikleri ve üçgen eşitsizliği
- Hangi ölçüyü seçmeli?
:::

## Kısa bir hatırlatma: vektör nedir?

Bir vektör (**vector**), sırası belli bir sayı listesidir. `(3, 4)` iki sayılık bir vektördür; her sayıya bir boyut (**dimension**) denir. [Gizli boyutlar](../10-large-language-models/hidden-dimensions) sayfasında bir rengi üç sayıyla (kırmızı, yeşil, mavi) tarif etmiştik. Gömme vektörleri (**embeddings**) de aynı fikri metne uygular: her metin, anlamını taşıyan bir sayı listesine çevrilir. Ayrıntılar [Gömme vektörleri](./embeddings) ve [Vektör temsilleri](./vector-representations) konularındadır.

İki boyutlu bir vektörü kareli kağıda iki biçimde çizebilirsiniz:

- **Nokta olarak:** `(3, 4)`, başlangıç noktasından 3 birim sağda, 4 birim yukarıdaki noktadır. Bir haritadaki konum gibi.
- **Ok olarak:** Başlangıç noktasından o noktaya çizilen bir oktur. Okun bir **yönü** ve bir **uzunluğu** vardır.

Gerçek gömme vektörleri iki değil, yüzlerce ya da binlerce boyutludur ve sayıları bir modelin veriden öğrendiği değerlerdir. Böyle bir uzayı çizemezsiniz, ama hesaplar iki boyutta nasılsa binlerce boyutta da aynıdır: yalnızca toplanan terim sayısı artar. Bu yüzden bu bölümdeki örnekler, elle hesaplayabileceğiniz küçük vektörlerle başlar.

## İki soru: benzerlik mi, uzaklık mı?

İki vektörün yakınlığını ölçen fonksiyonlar iki aileye ayrılır:

- **Benzerlik** (**similarity**) ölçüleri "ne kadar aynı?" diye sorar. Sonuç **büyüdükçe** vektörler birbirine daha çok benzer. Kosinüs benzerliği ve nokta çarpımı bu ailedendir.
- **Uzaklık** (**distance**) ölçüleri "ne kadar uzak?" diye sorar. Sonuç **küçüldükçe** vektörler birbirine daha çok benzer. Aynı iki vektör arasındaki uzaklık sıfırdır. Öklid ve Manhattan uzaklıkları bu ailedendir.

<VecSimilarityVsDistanceDiagram />

Şekildeki ayrım, ölçülerin neye baktığını da gösteriyor. Kosinüs benzerliği yalnızca okların **yönüne**, yani aralarındaki açıya bakar. Uzaklık ölçüleri ise noktaların **konumuna** bakar; bir okun uzunluğu değişirse, yönü aynı kalsa bile uzaklık değişir. Nokta çarpımı ikisinin karışımıdır: hem yöne hem uzunluğa duyarlıdır.

::: warning Büyük mü iyi, küçük mü?
En sık yapılan hata, bir uzaklığı benzerlik sanıp sonuçları ters sıralamaktır. Bir vektör veritabanı ya da kütüphane size "score" adlı bir sayı döndürdüğünde, önce bu sayının benzerlik mi uzaklık mı olduğunu belgelerden öğrenin. Aynı sistemde ölçüyü değiştirdiğinizde (örneğin kosinüsten Öklid'e geçtiğinizde) sıralama yönü de değişebilir.
:::

::: tip Akılda tutun
Benzerlikte büyük sayı, uzaklıkta küçük sayı "daha yakın" demektir. Bir skoru kullanmadan önce hangisi olduğunu öğrenin.
:::

## Dört temel ölçü

Bu bölümde dört ölçüyü ayrıntılı göreceksiniz. Tabloda `a` ve `b` iki vektör, `a₁, a₂, ...` ise `a`'nın sayılarıdır.

| Ölçü | Türü | Ne hesaplar? | Neye duyarlı? | Ayrıntı |
| --- | --- | --- | --- | --- |
| Kosinüs benzerliği | benzerlik, −1 ile 1 arası | iki ok arasındaki açının kosinüsü | yalnızca yön | [Kosinüs benzerliği](./cosine-similarity) |
| Nokta çarpımı | benzerlik, sınırsız | karşılıklı sayıların çarpımlarının toplamı | yön ve uzunluk | [Nokta çarpımı benzerliği](./dot-product-similarity) |
| Öklid uzaklığı | uzaklık, 0 ve üstü | iki nokta arasındaki düz çizginin uzunluğu | konum | [Öklid uzaklığı](./euclidean-distance) |
| Manhattan uzaklığı | uzaklık, 0 ve üstü | boyut farklarının mutlak değerlerinin toplamı | konum, tek büyük farka daha az | [Manhattan uzaklığı](./manhattan-distance) |

Formülleri şimdilik ezberlemenize gerek yok; her biri kendi sayfasında elle çözülen bir örnekle anlatılıyor. Burada önemli olan, dördünün **aynı veride farklı sonuçlar verebileceğini** görmek.

## Aynı veri, dört farklı sıralama

Elinizde bir sorgu vektörü ve üç aday olsun. Görev, adayları sorguya en yakından en uzağa sıralamak. Vektörler iki boyutlu ve elle seçildi; amaç ölçülerin davranışını göstermek:

- Sorgu: `(2, 2)`
- A: `(1, 1)`, sorguyla tam aynı yönde ama yarı uzunlukta
- B: `(5, 4)`, yönü biraz farklı ama çok uzun
- C: `(2, 0.5)`, yönü belirgin biçimde farklı ama konum olarak yakın

Aşağıdaki kod dört ölçüyü de standart kütüphaneyle hesaplıyor. Kullanılan üç `math` fonksiyonu şunlar: `math.fsum` bir sayı dizisini kayan nokta yuvarlama hatalarını azaltarak toplar; `math.hypot(*a)` bir vektörün uzunluğunu (Pisagor bağıntısıyla) verir; `math.dist(a, b)` iki nokta arasındaki Öklid uzaklığını verir. `math.dist` Python 3.8'de eklendi, `math.hypot` da 3.8'den beri ikiden fazla boyutu kabul ediyor.

```python
import math


def nokta_carpimi(a, b):
    return math.fsum(x * y for x, y in zip(a, b))


def kosinus(a, b):
    return nokta_carpimi(a, b) / (math.hypot(*a) * math.hypot(*b))


def oklid(a, b):
    return math.dist(a, b)


def manhattan(a, b):
    return math.fsum(abs(x - y) for x, y in zip(a, b))


sorgu = (2.0, 2.0)
adaylar = {"A": (1.0, 1.0), "B": (5.0, 4.0), "C": (2.0, 0.5)}

print("aday  kosinüs  nokta  öklid  manhattan")
for ad, v in adaylar.items():
    print(f"{ad:4} {kosinus(sorgu, v):8.3f} {nokta_carpimi(sorgu, v):6.1f}"
          f" {oklid(sorgu, v):6.2f} {manhattan(sorgu, v):10.2f}")

print()
print("kosinüs  :", sorted(adaylar, key=lambda ad: kosinus(sorgu, adaylar[ad]), reverse=True))
print("nokta    :", sorted(adaylar, key=lambda ad: nokta_carpimi(sorgu, adaylar[ad]), reverse=True))
print("öklid    :", sorted(adaylar, key=lambda ad: oklid(sorgu, adaylar[ad])))
print("manhattan:", sorted(adaylar, key=lambda ad: manhattan(sorgu, adaylar[ad])))
```

```text
aday  kosinüs  nokta  öklid  manhattan
A       1.000    4.0   1.41       2.00
B       0.994   18.0   3.61       5.00
C       0.857    5.0   1.50       1.50

kosinüs  : ['A', 'B', 'C']
nokta    : ['B', 'C', 'A']
öklid    : ['A', 'C', 'B']
manhattan: ['C', 'A', 'B']
```

Kodda iki ayrıntıya dikkat edin. Benzerlik ölçüleri (`kosinus`, `nokta_carpimi`) `reverse=True` ile büyükten küçüğe, uzaklık ölçüleri (`oklid`, `manhattan`) varsayılan sırayla küçükten büyüğe sıralanıyor. İkinci ayrıntı sonuçta: dört ölçü dört farklı sıralama verdi.

- **Kosinüs** A'yı birinci seçti, çünkü A sorguyla tam aynı yönde (benzerlik 1,000). Uzunluğun yarı olması kosinüsü hiç etkilemedi.
- **Nokta çarpımı** B'yi birinci seçti. B'nin yönü sorgununkine çok yakın (0,994) ve B çok uzun; nokta çarpımı uzunlukla birlikte büyür.
- **Öklid** A'yı seçti ama C'yi B'nin önüne koydu, çünkü C konum olarak yakın, B ise uzakta.
- **Manhattan** C'yi birinci seçti. Sorgudan C'ye yalnızca bir boyutta 1,5 birim yürümek yeter; A'ya ise iki boyutta birer birim yürümek gerekir.

<VecSimilarityMeasuresDiagram />

Bu örnek, ölçü seçiminin bir ayrıntı olmadığını gösteriyor. Aynı vektörler, aynı sorgu, farklı ilk sonuç. Gerçek gömme vektörlerinde farklar genellikle bu kadar çarpıcı değildir, çünkü birçok model vektörleri zaten aynı uzunluğa getirir ve o durumda kosinüs, nokta çarpımı ve Öklid aynı sıralamayı verir. Bunun nedeni [Vektör normalleştirme](./vector-normalization) konusunda anlatılıyor.

::: tip Akılda tutun
Farklı ölçüler aynı veride farklı sıralama verebilir. Ölçü, sonuçların parçasıdır; onu bilinçli seçin.
:::

## Uzaklığı benzerliğe çevirmek

Bazen bir uzaklığı benzerlik gibi göstermek istersiniz: örneğin arayüzde "%80 benzer" yazmak ya da bir uzaklık ölçüsünü, benzerlik bekleyen bir koda vermek için. Yaygın üç dönüşüm şunlardır:

```text
benzerlik = 1 / (1 + uzaklık)          0 uzaklık → 1, uzaklık büyüdükçe 0'a yaklaşır
benzerlik = exp(−uzaklık)              0 uzaklık → 1, daha hızlı düşer
kosinüs uzaklığı = 1 − kosinüs benzerliği   aynı yön → 0, zıt yön → 2
```

Üçü de **sırayı korur**: bir aday diğerinden daha yakınsa, dönüştürülmüş benzerliği de daha büyüktür. Bu tür fonksiyonlara tekdüze (**monotonic**) fonksiyon denir. Aşağıdaki kod, önceki örnekteki Öklid uzaklıklarını iki yolla benzerliğe çeviriyor. `math.exp(x)`, matematikteki e sayısının (yaklaşık 2,718) x'inci kuvvetidir; `math.exp(-d)`, d büyüdükçe hızla sıfıra yaklaşır.

```python
import math

uzakliklar = {"A": 1.41, "C": 1.50, "B": 3.61}

for ad, d in uzakliklar.items():
    print(f"{ad}: uzaklık {d:.2f}  1/(1+d) = {1 / (1 + d):.3f}  exp(-d) = {math.exp(-d):.3f}")
```

```text
A: uzaklık 1.41  1/(1+d) = 0.415  exp(-d) = 0.244
C: uzaklık 1.50  1/(1+d) = 0.400  exp(-d) = 0.223
B: uzaklık 3.61  1/(1+d) = 0.217  exp(-d) = 0.027
```

İki dönüşüm de A, C, B sırasını korudu; yalnızca sayıların kendisi farklı. Burada önemli bir ders var: dönüştürülmüş sayı bir **yüzde** değildir. `0.415`, "A sorguya %41,5 benziyor" demek değildir; yalnızca "C'den biraz daha yakın" demektir. Aynı uzaklıkları başka bir dönüşümle 0,244 ya da başka bir sayı olarak da gösterebilirdiniz.

::: warning Benzerlik skorunu yüzde gibi okumak
Kullanıcıya "%87 eşleşme" göstermek cazip gelir, ama bu sayının bir olasılık ya da yüzde anlamı yoktur. Ölçüye, dönüşüme ve gömme modeline göre aynı iki metin çok farklı sayılar alabilir. Skoru sıralama için kullanın; bir eşik değeri seçecekseniz, onu kendi verinizde ölçerek seçin. Bu konu [Anlamsal benzerlik](./semantic-similarity) sayfasında ayrıntılı anlatılıyor.
:::

## Metrik özellikleri ve üçgen eşitsizliği

Matematikte bir uzaklık fonksiyonunun "gerçek" bir uzaklık, yani bir **metrik** (**metric**) sayılması için dört koşulu sağlaması gerekir. `d(a, b)`, `a` ile `b` arasındaki uzaklıktır:

1. **Negatif olmama:** `d(a, b) ≥ 0`. Uzaklık eksi olamaz.
2. **Ayırt etme:** `d(a, b) = 0` ancak `a` ile `b` aynıysa.
3. **Simetri:** `d(a, b) = d(b, a)`. A'dan B'ye uzaklık, B'den A'ya uzaklıkla aynıdır.
4. **Üçgen eşitsizliği** (**triangle inequality**): `d(a, c) ≤ d(a, b) + d(b, c)`. Bir yerden başka bir yere doğrudan gitmek, araya bir durak koymaktan hiçbir zaman daha uzun değildir.

Öklid ve Manhattan uzaklıkları bu dört koşulu da sağlar. Kosinüs uzaklığı (`1 − kosinüs`) ise üçgen eşitsizliğini bozabilir. Aşağıdaki kod bunu üç basit vektörle gösteriyor: sağa bakan `a`, yukarı bakan `c` ve tam ortalarında, 45 derece açıyla duran `b`. Kodda ayrıca açı uzaklığı (**angular distance**) hesaplanıyor: iki vektör arasındaki açının kendisi, 0 ile 1 arasına ölçeklenmiş hali. `math.acos` kosinüsten açıyı geri bulur; açıyı `math.pi`'ye bölmek, 180 dereceyi 1'e eşitler.

```python
import math


def kosinus(a, b):
    nokta = math.fsum(x * y for x, y in zip(a, b))
    return nokta / (math.hypot(*a) * math.hypot(*b))


def kosinus_uzakligi(a, b):
    return 1 - kosinus(a, b)


def aci_uzakligi(a, b):
    return math.acos(max(-1.0, min(1.0, kosinus(a, b)))) / math.pi


a, b, c = (1.0, 0.0), (1.0, 1.0), (0.0, 1.0)

for ad, d in [("kosinüs uzaklığı", kosinus_uzakligi), ("açı uzaklığı", aci_uzakligi)]:
    dogrudan = d(a, c)
    dolayli = d(a, b) + d(b, c)
    print(f"{ad}: d(a,c) = {dogrudan:.3f}, d(a,b) + d(b,c) = {dolayli:.3f},"
          f" üçgen eşitsizliği {'sağlanıyor' if dogrudan <= dolayli else 'bozuluyor'}")
```

```text
kosinüs uzaklığı: d(a,c) = 1.000, d(a,b) + d(b,c) = 0.586, üçgen eşitsizliği bozuluyor
açı uzaklığı: d(a,c) = 0.500, d(a,b) + d(b,c) = 0.500, üçgen eşitsizliği sağlanıyor
```

`a` ile `c` dik olduğu için kosinüsleri 0, kosinüs uzaklıkları 1'dir. `b` ikisine de 45 derece açıyla durur; 45 derecenin kosinüsü yaklaşık 0,707 olduğu için her iki kosinüs uzaklığı da yaklaşık 0,293'tür. Araya `b`'yi koyunca toplam 0,586 çıkıyor: doğrudan yoldan (1,000) daha kısa. Gerçek bir uzaklıkta bu olamaz. Açı uzaklığında ise doğrudan yol 90 derece (0,5), dolaylı yol 45 + 45 derece (0,25 + 0,25) ediyor; eşitsizlik sağlanıyor. `max(-1.0, min(1.0, ...))` satırı, yuvarlama hatası yüzünden kosinüsün 1'i çok az aşması durumunda `math.acos`'un hata vermesini engelliyor; bunun ayrıntısı [Kosinüs benzerliği](./cosine-similarity) sayfasında.

Bu neden önemli? Bazı arama yöntemleri, üçgen eşitsizliğini kullanarak bazı adayları hiç hesaplamadan eler: "bu aday, şu noktaya çok uzak; o halde sorguya da yakın olamaz" diye akıl yürütür. Böyle bir yöntem, metrik olmayan bir ölçüyle yanlış adayları eleyebilir. Günlük kullanımda bu sorun genellikle görünmez, çünkü vektörler birim uzunluğa getirildiğinde kosinüs sıralaması Öklid sıralamasıyla aynı olur ve Öklid gerçek bir metriktir. Nokta çarpımının neden bir uzaklık gibi davranmadığı ise [Nokta çarpımı benzerliği](./dot-product-similarity) sayfasında anlatılıyor.

::: tip Akılda tutun
Öklid ve Manhattan gerçek birer metriktir. Kosinüs uzaklığı ve nokta çarpımı değildir; üçgen eşitsizliğine dayanan bir yöntem kullanıyorsanız bunu bilmeniz gerekir.
:::

## Hangi ölçüyü seçmeli?

Kural basit: **gömme modelinin eğitildiği ölçüyü kullanın.** Bir gömme modeli, eğitim sırasında belirli bir ölçüyle benzer metinleri yaklaştırmayı ve farklı metinleri uzaklaştırmayı öğrenir. Model kosinüsle eğitildiyse vektörlerinin uzunlukları anlamlı bir bilgi taşımayabilir; nokta çarpımıyla eğitildiyse uzunluk bilinçli olarak kullanılıyor olabilir. Modelin belgesi (model kartı) genellikle hangi ölçünün kullanılacağını yazar. Gömme modellerinin nasıl eğitildiği [Gömme modelleri](./embedding-models) konusunda anlatılıyor.

Belgede bir şey yazmıyorsa şu sırayla düşünün:

- **Vektörler birim uzunluktaysa** (her vektörün uzunluğu 1 ise) kosinüs, nokta çarpımı ve Öklid aynı sıralamayı verir. En hızlısı olan nokta çarpımını kullanın. Bunu kontrol etmek kolaydır: birkaç vektörün uzunluğunu `math.hypot(*v)` ile hesaplayın.
- **Metin gömme vektörleri için** varsayılan seçim genellikle kosinüs benzerliğidir.
- **Uzunluk anlam taşıyorsa** (örneğin öneri sistemlerinde bir ürünün popülerliği), nokta çarpımı bunu hesaba katar; ama bunun yan etkilerini bilmeniz gerekir.
- **Ham sayısal özellikler için** (yaş, fiyat, metrekare gibi) Öklid ya da Manhattan uzaklığı doğal seçimdir; önce özelliklerin ölçeklerini eşitlemek gerekir. Bunun nedeni [Öklid uzaklığı](./euclidean-distance) sayfasında.

Benzerlik ölçüsü, bir vektör veritabanında indeks kurulurken seçilir ve çoğu zaman sonradan değiştirilemez; değiştirmek indeksi yeniden kurmayı gerektirir. En yakın vektörleri bulma problemi [En yakın komşu araması](./nearest-neighbor-search) konusunda ele alınıyor.

::: warning Ölçüyü modelden bağımsız seçmek
Bir model nokta çarpımıyla eğitilmişken vektörlerini kosinüsle karşılaştırırsanız (ya da tersi), sonuçlar sessizce kötüleşir: hata mesajı almazsınız, yalnızca arama sonuçları daha az isabetli olur. Ölçüyü değiştirmeden önce, küçük bir test kümesinde iki seçeneği karşılaştırın.
:::

::: tip Akılda tutun
Ölçüyü gömme modeli belirler. Vektörler birim uzunluktaysa kosinüs, nokta çarpımı ve Öklid aynı sıralamayı verir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Vektör | vector | Sırası belli sayı listesi; ok ya da nokta olarak çizilebilir. |
| Boyut | dimension | Vektördeki sayılardan her biri ya da sayı adedi. |
| Benzerlik | similarity | Büyüdükçe "daha yakın" anlamına gelen ölçü. |
| Uzaklık | distance | Küçüldükçe "daha yakın" anlamına gelen ölçü; aynı vektörler için 0. |
| Kosinüs benzerliği | cosine similarity | İki ok arasındaki açının kosinüsü; yalnızca yöne bakar. |
| Nokta çarpımı | dot product | Karşılıklı sayıların çarpımlarının toplamı; yön ve uzunluğa bakar. |
| Öklid uzaklığı | Euclidean distance | İki nokta arasındaki düz çizginin uzunluğu. |
| Manhattan uzaklığı | Manhattan distance | Boyut farklarının mutlak değerlerinin toplamı. |
| Metrik | metric | Negatif olmama, ayırt etme, simetri ve üçgen eşitsizliğini sağlayan uzaklık. |
| Üçgen eşitsizliği | triangle inequality | Doğrudan yolun, aradaki bir duraktan geçen yoldan uzun olmaması. |
| Açı uzaklığı | angular distance | İki vektör arasındaki açının 0 ile 1 arasına ölçeklenmiş hali. |
| Tekdüze fonksiyon | monotonic function | Sırayı koruyan dönüşüm. |

## Özet

::: tip Özet
- İki vektörün yakınlığı ya bir benzerlikle (büyük sayı daha yakın) ya da bir uzaklıkla (küçük sayı daha yakın) ölçülür.
- Kosinüs yalnızca yöne, nokta çarpımı yöne ve uzunluğa, Öklid ve Manhattan ise konuma bakar.
- Aynı sorgu ve adaylarda dört ölçü dört farklı sıralama verebilir; ölçü seçimi sonucu değiştirir.
- `1 / (1 + d)` ve `exp(−d)` gibi dönüşümler sırayı korur ama ortaya çıkan sayı bir yüzde değildir.
- Öklid ve Manhattan gerçek birer metriktir; kosinüs uzaklığı üçgen eşitsizliğini bozabilir, açı uzaklığı bozmaz.
- Ölçüyü gömme modelinin eğitildiği ölçüye göre seçin; vektörler birim uzunluktaysa kosinüs, nokta çarpımı ve Öklid aynı sıralamayı verir.
:::

## Kaynaklar

- [Python belgeleri: math modülü (dist, hypot, fsum)](https://docs.python.org/3/library/math.html)
- [Wikipedia: Cosine similarity](https://en.wikipedia.org/wiki/Cosine_similarity)
