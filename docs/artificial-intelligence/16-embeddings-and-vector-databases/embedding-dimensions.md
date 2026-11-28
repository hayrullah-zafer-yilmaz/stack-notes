---
title: Gömme boyutları (Embedding Dimensions)
description: Bir gömme vektöründe boyutun ne olduğu, güncel modellerin tipik boyutları, float32 ile bellek hesabı ve float16 ile int8 karşılaştırması, boyutun hıza etkisi, Matryoshka temsil öğrenmesi ve kısaltılabilen vektörler, kısalttıktan sonra yeniden normalleştirme, Python ile kısaltma deneyi, boyutluluk laneti ve uzaklıkların yoğunlaşması.
---

# Gömme boyutları (Embedding Dimensions)

Bir gömme modelinin belgesinde "384 boyut", "1.024 boyut" ya da "3.072 boyut" gibi sayılar görürsünüz. Bu sayı, her metnin kaç sayılık bir listeye çevrildiğidir ve beklenenden çok şeyi etkiler: aramanın kalitesini, vektör veritabanının ne kadar bellek isteyeceğini ve her sorgunun ne kadar hesap gerektireceğini. Bu sayfada boyutun ne olduğunu, maliyetini nasıl hesaplayacağınızı, vektörlerin nasıl güvenle kısaltılabildiğini ve çok boyutlu uzayların neden sezgiye ters davrandığını göreceksiniz.

::: info Bu konuda
- Boyut nedir? Gizli boyuttan farkı
- Güncel modellerde tipik boyutlar
- Bellek hesabı (Python)
- Boyut ve hız
- Matryoshka temsil öğrenmesi: kısaltılabilen vektörler (Python)
- Boyutluluk laneti: uzaklıklar neden birbirine yaklaşır? (Python)
- Doğru boyutu seçmek
:::

## Boyut nedir?

Bir vektör, sırası belli bir sayı listesidir. Listedeki sayı adedine boyut (**dimension**) denir. `[0.2, -0.7, 0.1]` 3 boyutlu bir vektördür. Bir haritadaki konum 2 sayıyla (enlem, boylam), bir odadaki konum 3 sayıyla (en, boy, yükseklik) yazılır. Bir gömme vektörü ise yüzlerce ya da binlerce sayıyla yazılır; bu uzayı gözünüzde canlandıramazsınız, ama uzaklık ve açı hesapları 2 ya da 3 boyutta olduğu gibi çalışır.

Her boyut, vektörün anlatabileceği bir "serbestlik derecesi" gibidir. Daha çok boyut, daha çok ayrımı aynı anda taşımaya yer açar. Ama gerçek modellerde boyutların hiçbiri "hayvanlık" ya da "olumluluk" gibi tek bir adla okunamaz; anlam, birçok boyutun birlikte oluşturduğu yönlere dağılmıştır. Bu konu [Anlamsal temsiller](./semantic-representations) sayfasında ele alındı.

::: warning Gömme boyutu ile gizli boyutu karıştırmak
Bir LLM'in gizli boyutu (Llama 3 8B için 4.096), modelin içinde her token'ı taşıyan çalışma genişliğidir ve [Gizli boyut](../10-large-language-models/hidden-dimensions) konusunda anlatıldı. Bir gömme modelinin boyutu ise, modelin sonunda bütün metin için döndürdüğü tek vektörün uzunluğudur. İkisi aynı sayı olmak zorunda değildir: bir model içeride 1.024 genişlikte çalışıp dışarıya 768 boyutlu bir vektör verebilir.
:::

## Güncel modellerde tipik boyutlar

Aşağıdaki tablo, Kasım 2026 itibarıyla model kartlarında ve sağlayıcı belgelerinde yazan varsayılan boyutları gösteriyor. Modeller ve aileleri [Gömme modelleri](./embedding-models) konusunda daha ayrıntılı anlatılıyor.

| Model | Kaynak ve tarih | Varsayılan boyut | Diğer seçenekler |
| --- | --- | --- | --- |
| `sentence-transformers/all-MiniLM-L6-v2` | Hugging Face model kartı | 384 | yok |
| `sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2` | Hugging Face model kartı | 384 | yok |
| CLIP `openai/clip-vit-base-patch32` | Hugging Face yapılandırması (2021 modeli) | 512 | yok |
| `intfloat/multilingual-e5-large` | Model kartı, teknik rapor 2024 | 1.024 | yok |
| `BAAI/bge-m3` | Model kartı, makale Şubat 2024 | 1.024 | yok |
| Voyage `voyage-4` | Voyage belgeleri, seri Ocak 2026 | 1.024 | 256, 512, 2.048 |
| OpenAI `text-embedding-3-small` | OpenAI, Ocak 2024 | 1.536 | `dimensions` ile kısaltılabilir |
| Cohere `embed-v4.0` | Cohere belgeleri, 2026 | 1.536 | 256, 512, 1.024 |
| Cohere `embed-v5.0-pro` | Cohere belgeleri, 2026 | 2.048 | 256, 512, 768, 1.024, 1.536 |
| OpenAI `text-embedding-3-large` | OpenAI, Ocak 2024 | 3.072 | `dimensions` ile kısaltılabilir |
| Google `gemini-embedding-2` | Google belgeleri, Nisan 2026 | 3.072 | 128 ile 3.072 arası; 768 ve 1.536 önerilir |

Tablodan iki şey okunuyor. Birincisi, boyutlar 384'ten 3.072'ye kadar geniş bir aralıkta, yani 8 kat fark var. İkincisi, yeni ticari modellerin çoğu birden fazla boyut seçeneği sunuyor. Bu seçeneklerin arkasındaki fikir, bu sayfanın ortasındaki Matryoshka bölümünde anlatılıyor.

::: tip Akılda tutun
Boyut, modelin bir özelliğidir ve modelle birlikte seçilir. Aynı modelin farklı boyut seçenekleri olabilir, ama farklı modellerin vektörleri, boyutları aynı olsa bile karşılaştırılamaz.
:::

## Bellek hesabı

Vektörler genellikle 32 bitlik kayan noktalı sayılarla (**float32**) saklanır. 32 bit 4 bayttır. Bir vektörün kapladığı yer bu yüzden kolay hesaplanır:

```text
bir vektör  = 4 bayt × d
N vektör    = 4 bayt × d × N
```

Burada d boyut, N vektör sayısıdır. 1.024 boyutlu bir vektör 4 × 1.024 = 4.096 bayt, yani 4 KiB tutar. Bir milyon belge parçası için bu 4.096 × 1.000.000 ≈ 4,1 milyar bayt eder. (KiB ve GiB, 1.024'ün katlarıdır: 1 GiB = 1.024³ bayt.)

Python'un standart kütüphanesindeki `array` modülü, sayıları tam bu biçimde, yan yana ve sabit genişlikte saklar. `"f"` tip kodu 4 baytlık float32 demektir. Aşağıdaki kod önce bunu doğrular, sonra bir milyon vektör için farklı boyutlarda ve farklı sayı biçimlerinde gereken belleği hesaplar.

```python
import array

v = array.array("f", [0.0] * 1024)
print("tek vektör:", len(v), "sayı ×", v.itemsize, "bayt =", len(v) * v.itemsize, "bayt")
print()

N = 1_000_000
print(f"{'boyut':>6} {'float32':>10} {'float16':>10} {'int8':>10}")
for d in [384, 768, 1024, 1536, 3072]:
    satir = [N * d * bayt / 1024**3 for bayt in (4, 2, 1)]
    print(f"{d:>6} " + " ".join(f"{gb:>6.2f} GiB" for gb in satir))
```

```text
tek vektör: 1024 sayı × 4 bayt = 4096 bayt

 boyut    float32    float16       int8
   384   1.43 GiB   0.72 GiB   0.36 GiB
   768   2.86 GiB   1.43 GiB   0.72 GiB
  1024   3.81 GiB   1.91 GiB   0.95 GiB
  1536   5.72 GiB   2.86 GiB   1.43 GiB
  3072  11.44 GiB   5.72 GiB   2.86 GiB
```

`v.itemsize` bir elemanın kaç bayt tuttuğunu verir ve 4 çıktı. Tablo, her satırda `N × d × bayt` hesabını yapıp 1.024³'e bölerek GiB'e çeviriyor. `1_000_000` yazımındaki alt çizgiler yalnızca okunabilirlik içindir; Python onları yok sayar.

Tablonun okunuşu:

- **Boyut ile bellek doğru orantılıdır.** 3.072 boyutlu vektörler, 384 boyutlulardan tam 8 kat yer kaplar: bir milyon belge için 1,43 GiB yerine 11,44 GiB.
- **Sayı biçimi de aynı etkiyi yapar.** float16 (2 bayt) belleği yarıya, int8 (1 bayt) dörtte bire indirir. Sayıları daha az bitle saklamaya nicemleme (**quantization**) denir ve [Vektör nicemleme](./vector-quantization) konusunda anlatılıyor.
- **Bu yalnızca ham vektörlerdir.** Hızlı arama için kurulan indeksler (örneğin HNSW'nin komşu listeleri) ve üst veri bunun üstüne eklenir. Depolama ayrıntıları [Vektör depolama](./vector-storage) konusunda.

<VecDimensionMemoryDiagram />

::: warning Belleği yalnızca vektör sayısıyla tahmin etmek
"Bir milyon belgemiz var" demek yetmez; belgeler parçalara bölündüğünde vektör sayısı belge sayısının birkaç katı olabilir. Bellek bütçesini parça sayısı × boyut × bayt üzerinden hesaplayın, sonra indeks ve üst veri için pay bırakın. Yeni bir model daha büyük boyut kullanıyorsa, geçişten önce bu hesabı yeniden yapın.
:::

## Boyut ve hız

İki vektörü karşılaştırmak, her boyut için bir çarpma ve bir toplama demektir. 1.024 boyutlu iki vektörün nokta çarpımı yaklaşık 1.024 çarpma ve 1.024 toplama ister; 3.072 boyutta bu üç katına çıkar. Bir sorguyu bir milyon vektörle tek tek karşılaştıran bir arama, 1.024 boyutta yaklaşık bir milyar çarpma yapar.

Yaklaşık en yakın komşu indeksleri bütün vektörlere bakmaz, ama baktıkları her vektör için yine bu hesabı yaparlar. Bu yüzden boyutu yarıya indirmek, aramanın hesap maliyetini ve belleğe sığan vektör sayısını kabaca iki katına çıkarır. Arama süresini etkileyen diğer etkenler [İndeks gecikmesi](./index-latency) konusunda ele alınıyor.

Boyut, gömme modelinin kendisinin hızını da etkileyebilir, ama asıl maliyet orada modelin büyüklüğü ve metnin uzunluğudur. Çoğu sistemde vektörler bir kez üretilip saklanır ve milyonlarca kez karşılaştırılır; bu yüzden boyutun asıl etkisi saklama ve arama tarafındadır.

## Matryoshka temsil öğrenmesi

Diyelim ki 3.072 boyutlu vektörler kullanıyorsunuz ve bellek yetmiyor. Akla gelen ilk fikir, her vektörün yalnızca ilk 256 sayısını tutmaktır. Sıradan bir modelde bu kötü bir fikirdir: model bilgiyi bütün boyutlara yaymıştır ve ilk 256 sayı, vektörün yalnızca rastgele bir parçasıdır.

Kusupati ve arkadaşları 2022'de bu sorunu eğitim sırasında çözen bir yöntem önerdi: Matryoshka temsil öğrenmesi (**Matryoshka Representation Learning**, **MRL**). Adını iç içe geçen Rus bebeklerinden alır. Model eğitilirken kayıp yalnızca tam vektör için değil, vektörün ilk 8, 16, 32, ... sayısından oluşan ön ekleri (**prefix**) için de hesaplanır. Böylece model en önemli bilgiyi vektörün başına koymayı öğrenir ve her ön ek, kendi başına kullanılabilir bir gömme vektörü olur.

<VecMatryoshkaPrefixDiagram />

Makalenin özetine göre yöntem, ImageNet-1K sınıflandırmasında aynı doğruluk için 14 kata kadar daha küçük vektörler ve büyük ölçekli aramada 14 kata kadar gerçek hızlanma sağladı; çıkarım sırasında ek bir maliyet getirmedi.

Bu fikir bugün ticari modellerde de kullanılıyor. OpenAI, Ocak 2024'te duyurduğu `text-embedding-3-small` ve `text-embedding-3-large` modellerinin MRL ile eğitildiğini ve `dimensions` parametresiyle kısaltılabildiğini yazdı. Duyuruya göre 256 boyuta kısaltılmış bir `text-embedding-3-large` vektörü, MTEB kıyaslamasında (metin gömme modellerini birçok görevde karşılaştıran bir test kümesi) 1.536 boyutlu, kısaltılmamış bir `text-embedding-ada-002` vektöründen daha iyi sonuç verdi. Google'ın `gemini-embedding-001` ve `gemini-embedding-2` modelleri ile Cohere'in `embed-v5.0` modelleri de belgelerinde MRL ile eğitildiklerini belirtir.

### Kısaltma deneyi

Aşağıdaki kod MRL'nin ana fikrini taklit ediyor. 200 "belge" vektörü üretiliyor ve her belge için, belgenin gürültülü bir kopyası sorgu olarak kullanılıyor. Doğru belge en yakın komşu olarak bulunursa sayılıyor. Bu deneyi iki tür vektörle yapıyoruz:

- **Bilgi eşit:** 64 boyutun hepsi eşit derecede bilgi taşıyor. Sıradan bir modelin vektörlerine benziyor.
- **Bilgi önde:** ilk boyutlar çok bilgi taşıyor, sonrakiler giderek azalıyor (her boyutun ölçeği bir öncekinin 0,92 katı). MRL ile eğitilmiş bir modelin vektörlerine benziyor. Toplam bilgi miktarı iki türde eşit tutuldu.

Her iki türde de sorgu ve belgelerin yalnızca ilk 4, 8, 16, 32 ya da 64 sayısı kullanılarak arama yapılıyor. Gerçek bir model yok; vektörler `random.gauss` ile, sabit bir tohumla üretiliyor.

```python
import math
import random

rastgele = random.Random(3)
D = 64
BELGE_SAYISI = 200
GURULTU = 1.0


def birim(v):
    uzunluk = math.sqrt(sum(x * x for x in v))
    return [x / uzunluk for x in v]


def kosinus(a, b):
    return sum(x * y for x, y in zip(birim(a), birim(b)))


def belgeler_uret(olcekler):
    return [[rastgele.gauss(0, s) for s in olcekler] for _ in range(BELGE_SAYISI)]


def dogruluk(belgeler, onek):
    dogru = 0
    for i, belge in enumerate(belgeler):
        sorgu = [x + rastgele.gauss(0, GURULTU) for x in belge]
        en_iyi = max(range(len(belgeler)), key=lambda j: kosinus(sorgu[:onek], belgeler[j][:onek]))
        dogru += en_iyi == i
    return dogru / len(belgeler)


azalan = [0.92 ** i for i in range(D)]
carpan = math.sqrt(D / sum(s * s for s in azalan))
esit = belgeler_uret([1.0] * D)
one_yigilmis = belgeler_uret([s * carpan for s in azalan])

print(f"{'önek':>5} {'bilgi eşit':>11} {'bilgi önde':>11}")
for onek in [4, 8, 16, 32, 64]:
    print(f"{onek:>5} {dogruluk(esit, onek):>11.2f} {dogruluk(one_yigilmis, onek):>11.2f}")
```

```text
 önek  bilgi eşit  bilgi önde
    4        0.05        0.37
    8        0.30        0.83
   16        0.70        0.98
   32        0.97        0.97
   64        1.00        0.99
```

`belgeler_uret` her boyut için verilen ölçekte rastgele sayılar üretir: ölçeği büyük olan boyutlar belgeden belgeye çok değişir, yani belgeleri ayırt etmeye çok yarar. `carpan`, "bilgi önde" vektörlerinin toplam ölçeğini "bilgi eşit" vektörlerininkine eşitler; böylece karşılaştırma adil olur. `dogruluk` her belge için sorguya her boyutta aynı miktarda gürültü ekler ve yalnızca ilk `onek` sayıyla en yakın belgeyi arar. `sorgu[:onek]` Python'da listenin ilk `onek` elemanını alır.

Sonuçlar:

- **Tam boyutta (64) ikisi neredeyse eşit:** 1,00 ve 0,99. Bilgiyi öne yığmak, tam vektörün kalitesini pek düşürmedi.
- **16 boyutta fark büyük:** eşit dağılmış vektörler 0,70'te kaldı, öne yığılmış vektörler 0,98'e ulaştı. Vektörü dörtte birine kısaltmak, MRL tarzı vektörlerde neredeyse hiç kayıp getirmedi.
- **4 ve 8 boyutta** ikisi de zorlanıyor, ama öne yığılmış vektörler hala çok daha iyi.

Gerçek MRL bilgiyi bu kadar düzenli bir ölçek eğrisiyle değil, eğitimle öne yığar. Ama sonuç aynı yöndedir: kısaltılabilir vektörlerin değeri, ön eklerin kendi başına anlamlı olmasındandır.

::: warning MRL ile eğitilmemiş bir modelin vektörlerini kısaltmak
Bir modelin belgesi kısaltmayı açıkça desteklediğini söylemiyorsa, vektörlerin ilk k sayısını almak deneydeki "bilgi eşit" satırı gibi davranır: kalite hızla düşer. Kısaltmayı yalnızca MRL ile eğitildiği belgelenmiş modellerde yapın ve kısaltılmış vektörlerle kendi değerlendirme kümenizde yeniden ölçün.
:::

::: warning Kısalttıktan sonra yeniden normalleştirmeyi unutmak
Birim uzunluktaki bir vektörün ilk k sayısını alırsanız, kalan vektörün uzunluğu artık 1 değildir. Benzerliği nokta çarpımıyla hesaplayan bir indeks bu durumda yanlış sıralar üretir. OpenAI'nin belgesi, vektörü elle kısaltırsanız yeniden normalleştirmeniz gerektiğini yazar; Google'ın belgesine göre `gemini-embedding-001` 3.072 dışındaki boyutlarda elle normalleştirme ister, `gemini-embedding-2` ise bunu kendisi yapar. Normalleştirme [Vektör normalleştirme](./vector-normalization) konusunda anlatılıyor.
:::

::: tip Akılda tutun
MRL ile eğitilmiş bir modelin vektörleri kısaltılabilir, çünkü model en önemli bilgiyi başa koymayı öğrenmiştir. Kısalttıktan sonra vektörü yeniden normalleştirin ve kaliteyi kendi verinizde ölçün.
:::

## Boyutluluk laneti

Boyut sayısı arttıkça uzay, gündelik sezgilerimize ters davranmaya başlar. Richard Bellman'ın adlandırdığı bu olgulara topluca boyutluluk laneti (**curse of dimensionality**) denir. Gömme vektörleri için en önemlisi, **uzaklıkların birbirine yaklaşmasıdır**: çok boyutlu bir uzayda rastgele dağılmış noktalar arasında, bir sorguya en yakın nokta ile en uzak nokta arasındaki fark, uzaklıkların kendisine göre küçülür.

Aşağıdaki kod bunu ölçüyor. Her boyut için 0 ile 1 arasında rastgele koordinatlı 500 nokta ve bir sorgu noktası üretiyor, sorgunun bütün noktalara Öklid uzaklığını hesaplıyor ve en yakın ile en uzak uzaklığı karşılaştırıyor. Öklid uzaklığı, iki nokta arasındaki düz çizgi uzaklığıdır: her boyuttaki farkların karesi toplanır ve toplamın karekökü alınır. Ayrıntısı [Öklid uzaklığı](./euclidean-distance) konusunda. Python'daki `math.dist` de aynı hesabı yapar, ama formülü görmek için açık yazdık.

```python
import math
import random

rastgele = random.Random(0)
NOKTA_SAYISI = 500


def oklid(a, b):
    return math.sqrt(sum((x - y) ** 2 for x, y in zip(a, b)))


print(f"{'boyut':>6} {'en yakın':>9} {'en uzak':>9} {'(uzak-yakın)/yakın':>19}")
for d in [2, 10, 100, 1000]:
    noktalar = [[rastgele.random() for _ in range(d)] for _ in range(NOKTA_SAYISI)]
    sorgu = [rastgele.random() for _ in range(d)]
    uzakliklar = [oklid(sorgu, n) for n in noktalar]
    yakin, uzak = min(uzakliklar), max(uzakliklar)
    print(f"{d:>6} {yakin:>9.3f} {uzak:>9.3f} {(uzak - yakin) / yakin:>19.2f}")
```

```text
 boyut  en yakın   en uzak  (uzak-yakın)/yakın
     2     0.034     1.211               35.14
    10     0.512     1.770                2.45
   100     3.428     4.751                0.39
  1000    12.041    13.570                0.13
```

Son sütun, en uzak noktanın en yakın noktadan ne kadar uzak olduğunu, en yakın uzaklığa oranla gösteriyor:

- **2 boyutta** en uzak nokta, en yakın noktadan 35 kat daha uzak. "Yakın" ve "uzak" çok net ayrılıyor.
- **100 boyutta** fark yalnızca %39. En yakın nokta 3,4, en uzak 4,8 birim uzakta.
- **1.000 boyutta** fark %13'e düştü. Bütün noktalar sorgudan kabaca aynı uzaklıkta.

Bu deney, Beyer ve arkadaşlarının 1999'da gösterdiği bir sonucun küçük bir örneğidir: belirli koşullar altında boyut sonsuza giderken bu oran sıfıra yaklaşır. Bu deneyde 1.000 boyut için 500 uzaklık hesaplandı ve her biri 1.000 çıkarma, 1.000 çarpma gerektirdi; yani toplam yaklaşık bir milyon çarpma.

<VecDistanceConcentrationDiagram />

Peki gömme vektörleriyle arama neden yine de çalışıyor? Çünkü bu sonuç, her boyutun bağımsız ve rastgele olduğu yapay bir durum içindir. Gerçek gömme vektörleri uzaya rastgele saçılmaz: model onları anlamlı kümeler halinde, uzayın çok daha az boyutlu bir yapısı üzerine yerleştirir. Wikipedia'daki özet de, sonraki çalışmaların bu yoğunlaşmanın özellikle boyutların bağımsız ve aynı dağılımlı olduğu durumda geçerli olduğunu, boyutlar ilişkili olduğunda ayırt ediciliğin arttığını not eder.

Yine de iki pratik sonucu vardır. Birincisi, kosinüs benzerliği puanları çok boyutlu uzaylarda dar bir aralıkta toplanabilir; 0,82 ile 0,85 arasındaki fark, sandığınızdan daha anlamlı ya da daha anlamsız olabilir. İkincisi, yaklaşık en yakın komşu indekslerinin işi bu yüzden zordur: "en yakın" ile "neredeyse en yakın" arasındaki fark küçüktür. Bkz. [Yaklaşık en yakın komşu araması](./approximate-nearest-neighbor).

::: tip Akılda tutun
Çok boyutlu uzaylarda rastgele noktalar arasındaki uzaklıklar birbirine yaklaşır. Gömme araması çalışır, çünkü gerçek vektörler rastgele değil, yapılıdır; ama benzerlik puanlarının mutlak değerini değil, sıralamasını yorumlayın.
:::

## Doğru boyutu seçmek

Boyut seçimi bir takastır:

- **Kalite.** Daha büyük boyut genellikle daha ince ayrımlara yer açar, ama modelin kendisi boyuttan daha önemlidir. OpenAI'nin örneğinde 256 boyutlu yeni model, 1.536 boyutlu eski modeli geçti.
- **Bellek ve maliyet.** Boyut ile bellek doğru orantılıdır; bellek, disk ve yedekleme ihtiyacı boyutla birlikte büyür.
- **Hız.** Her karşılaştırma boyut kadar çarpma ister.
- **Sınırlar.** Bazı vektör veritabanları ve indeks türleri desteklenen en büyük boyuta bir sınır koyar. OpenAI'nin belgesi, 1.024 boyut sınırı olan bir vektör deposu için `text-embedding-3-large` vektörlerini 1.024'e kısaltmayı örnek verir.

Pratik bir yol: MRL destekli bir model seçin, büyük boyutla başlayın, kendi değerlendirme kümenizde boyutu adım adım küçültün ve kalitenin belirgin biçimde düşmeye başladığı noktadan bir adım önce durun. Değerlendirmenin nasıl yapılacağı [Gömme değerlendirme](./embedding-evaluation) konusunda.

::: warning Bir koleksiyonda farklı boyutları karıştırmak
Aynı modelin 1.024 ve 256 boyutlu vektörleri bile aynı indekste karıştırılamaz; indeks tek bir boyutla kurulur. Boyutu değiştirmeye karar verirseniz, bütün koleksiyonu yeni boyutla yeniden oluşturun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Boyut | dimension | Bir vektördeki sayı adedi. |
| Kayan noktalı sayı (32 bit) | float32 | 4 baytlık ondalıklı sayı biçimi; vektörlerin varsayılan saklama biçimi. |
| Nicemleme | quantization | Sayıları daha az bitle saklayarak belleği azaltma. |
| Ön ek | prefix | Bir vektörün ilk k sayısından oluşan parça. |
| Matryoshka temsil öğrenmesi | Matryoshka Representation Learning (MRL) | Vektörün ön eklerinin de kendi başına kullanılabilir olacağı şekilde eğitme. |
| Boyutluluk laneti | curse of dimensionality | Çok boyutlu uzaylarda ortaya çıkan, sezgiye ters olgular. |
| Uzaklıkların yoğunlaşması | distance concentration | Çok boyutta en yakın ve en uzak uzaklıkların birbirine yaklaşması. |

## Özet

::: tip Özet
- Boyut, bir gömme vektöründeki sayı adedidir. 2026'da yaygın modellerde 384 ile 3.072 arasında değişir.
- Bellek: N vektör float32 ile `4 × d × N` bayt tutar. Bir milyon 1.024 boyutlu vektör yaklaşık 3,8 GiB eder; float16 bunu yarıya, int8 dörtte bire indirir.
- Her karşılaştırma boyut kadar çarpma ister; boyutu yarıya indirmek aramanın hesap maliyetini kabaca yarıya indirir.
- Matryoshka temsil öğrenmesi (Kusupati ve arkadaşları, 2022) en önemli bilgiyi vektörün başına koyar; böylece vektörler kısaltılabilir. OpenAI `text-embedding-3` (2024), Gemini ve Cohere Embed 5 bu yöntemi kullanır.
- Kısaltmayı yalnızca MRL ile eğitilmiş modellerde yapın ve kısalttıktan sonra yeniden normalleştirin.
- Çok boyutta rastgele noktalar arasındaki uzaklıklar birbirine yaklaşır. Gerçek vektörler yapılı olduğu için arama çalışır, ama puanların mutlak değerini değil sıralamasını yorumlayın.
:::

## Kaynaklar

- [Kusupati ve arkadaşları (2022): Matryoshka Representation Learning (arXiv)](https://arxiv.org/abs/2205.13147)
- [OpenAI (2024): New embedding models and API updates](https://openai.com/index/new-embedding-models-and-api-updates/)
- [OpenAI belgeleri: Embeddings](https://developers.openai.com/api/docs/guides/embeddings)
- [Google AI Studio belgeleri: Embeddings](https://aistudio.google.com/docs/embeddings)
- [Cohere belgeleri: Cohere's Embed Models](https://docs.cohere.com/docs/cohere-embed)
- [Voyage AI belgeleri: Text Embeddings](https://docs.voyageai.com/docs/embeddings)
- [Hugging Face: sentence-transformers/all-MiniLM-L6-v2](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2)
- [Hugging Face: intfloat/multilingual-e5-large](https://huggingface.co/intfloat/multilingual-e5-large)
- [Hugging Face: BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3)
- [Wikipedia: Curse of dimensionality](https://en.wikipedia.org/wiki/Curse_of_dimensionality)
- [Python belgeleri: array](https://docs.python.org/3/library/array.html)
