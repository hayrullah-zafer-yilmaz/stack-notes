---
title: Vektör temsilleri (Vector Representations)
description: Veriyi sayı listesi olarak temsil etmenin yolları; one-hot kodlama ve neden benzerlik ifade edemediği, sözcük torbası ve sayım vektörleri, sözcük sırasının kaybı, TF-IDF ağırlıkları, öğrenilmiş vektörler, temsillerin karşılaştırması ve Python örnekleri.
---

# Vektör temsilleri (Vector Representations)

Bir bilgisayar programı metinle doğrudan hesap yapamaz; önce metni sayılara çevirmesi gerekir. Bunu yapmanın birçok yolu vardır ve her yol, metnin farklı bir yönünü korur, farklı bir yönünü kaybeder. Bu sayfada en basitinden başlayarak dört temsil yolunu göreceksiniz: one-hot kodlama, sayım vektörleri, TF-IDF ve öğrenilmiş vektörler. Her birinin neyi neden yapamadığını anlamak, gömme vektörlerinin neden bugünkü haline geldiğini açıklar.

::: info Bu konuda
- Temsil nedir, neden gerekir?
- One-hot kodlama ve benzerlik ifade edememesi
- Sözcük torbası ve sayım vektörleri
- Sırayı kaybetmek ve ek sorunu
- TF-IDF: her sözcüğe bir önem ağırlığı
- Öğrenilmiş vektörler
- Dört temsilin karşılaştırması ve tuzaklar
:::

## Temsil nedir?

Bir veriyi sayı listesi olarak yazmanın bir yoluna vektör temsili (**vector representation**) denir. Aynı veri birçok farklı biçimde temsil edilebilir. Bir rengi `(255, 0, 0)` gibi kırmızı, yeşil ve mavi miktarlarıyla yazabileceğiniz gibi, ton, doygunluk ve parlaklıkla da yazabilirsiniz. İkisi de aynı rengi anlatır, ama "bu iki renk ne kadar benzer?" sorusuna farklı kolaylıkta cevap verir.

Metin için de durum aynıdır. İyi bir temsil, sizin sormak istediğiniz soruyu kolaylaştırır. Bu bölümde sormak istediğimiz soru hep aynıdır: **bu iki metin anlamca ne kadar yakın?** Aşağıdaki temsillerin her birini bu soruya ne kadar iyi cevap verdiğine göre değerlendireceğiz. Vektör, boyut ve uzaklık kavramları [Gömme vektörleri](./embeddings) sayfasında anlatıldı.

::: tip Akılda tutun
Bir temsil, verinin sayı listesi olarak yazılış biçimidir. İyi bir temsil, sormak istediğiniz soruyu basit bir hesaba çevirir.
:::

## One-hot kodlama

En basit yol, sözlükteki her sözcüğe bir boyut ayırmaktır. Bir sözcüğün vektörü, kendi boyutunda 1, diğer bütün boyutlarda 0 olan bir listedir. Yalnızca bir sayı "sıcak" (1) olduğu için buna one-hot kodlama (**one-hot encoding**) denir.

Dört sözcüklük bir sözlükte her sözcük dört boyutlu bir vektör alır. Aşağıdaki kod bu vektörleri üretir ve üç sözcük çiftinin uzaklığını ve nokta çarpımını (**dot product**) hesaplar. Nokta çarpımı, iki vektörün karşılıklı sayılarını çarpıp toplamaktır: `[1, 0] · [0, 1] = 1×0 + 0×1 = 0`. Ayrıntılı anlatımı [Nokta çarpımı benzerliği](./dot-product-similarity) konusundadır.

```python
import math
from itertools import combinations

sozluk = ["kedi", "köpek", "araba", "elma"]


def one_hot(sozcuk):
    return [1 if s == sozcuk else 0 for s in sozluk]


for sozcuk in sozluk:
    print(f"{sozcuk:6}", one_hot(sozcuk))

print()
for a, b in combinations(["kedi", "köpek", "araba"], 2):
    va, vb = one_hot(a), one_hot(b)
    nokta = sum(x * y for x, y in zip(va, vb))
    print(f"{a}-{b}: uzaklık {math.dist(va, vb):.2f}, nokta çarpımı {nokta}")

print(one_hot("kaplan"))
```

```text
kedi   [1, 0, 0, 0]
köpek  [0, 1, 0, 0]
araba  [0, 0, 1, 0]
elma   [0, 0, 0, 1]

kedi-köpek: uzaklık 1.41, nokta çarpımı 0
kedi-araba: uzaklık 1.41, nokta çarpımı 0
köpek-araba: uzaklık 1.41, nokta çarpımı 0
[0, 0, 0, 0]
```

`one_hot` sözlükte dolaşır ve aranan sözcüğün yerine 1, diğer yerlere 0 yazar. `combinations` üç sözcükten bütün ikili çiftleri üretir. `math.dist` Öklid uzaklığını hesaplar.

Sonuçta çok önemli bir şey var: **bütün çiftlerin uzaklığı aynı.** "kedi" ile "köpek" arasındaki uzaklık, "kedi" ile "araba" arasındaki uzaklıkla tam olarak aynıdır: √2 ≈ 1,41. Neden? İki farklı one-hot vektör her zaman tam iki yerde farklıdır: birinde 1 olan yer ötekinde 0'dır ve tersi. Farkların kareleri 1 + 1 = 2 eder, karekökü √2'dir. Nokta çarpımı da her zaman 0'dır, çünkü iki vektörün 1'leri hiçbir zaman aynı yerde değildir. Geometride böyle vektörlere birbirine dik (**orthogonal**) denir.

<VecOneHotDiagram />

Yani one-hot kodlamada her sözcük, diğer bütün sözcüklere eşit uzaklıktadır. "kedi" ile "köpek" arasındaki yakınlık bu temsilde yazılı değildir; yazılmasına imkan da yoktur. Son satır ikinci bir sorunu gösteriyor: sözlükte olmayan "kaplan" sözcüğü bütünüyle sıfırlardan oluşan bir vektör alır, yani temsil edilemez.

Üçüncü sorun boyuttur. Boyut sayısı sözlükteki sözcük sayısına eşittir. Türkçe gibi eklemeli bir dilde "ev", "evler", "evlerimiz", "evlerimizden" ayrı sözcüklerdir; on binlerce, hatta yüz binlerce boyut gerekir. Bu vektörlerin her birinde yalnızca bir tane 1 vardır, gerisi sıfırdır.

::: warning One-hot vektörlerle benzerlik ölçmeye çalışmak
One-hot vektörler arasındaki uzaklık ya 0'dır (aynı sözcük) ya da √2'dir (farklı sözcük). Ara değer yoktur. Bu vektörlerle "en benzer sözcüğü bul" diye bir arama yazarsanız, her farklı sözcük eşit derecede benzer çıkar. One-hot kodlama sözcükleri birbirinden ayırmaya yarar, benzerliklerini göstermeye yaramaz.
:::

::: tip Akılda tutun
One-hot kodlamada her sözcük kendi eksenindedir ve bütün sözcükler birbirine eşit uzaklıktadır. Bu temsil sözcükleri ayırt eder ama hiçbir benzerlik bilgisi taşımaz.
:::

## Sözcük torbası ve sayım vektörleri

One-hot kodlama tek bir sözcüğü temsil eder. Bir cümleyi temsil etmenin en basit yolu, cümledeki sözcüklerin one-hot vektörlerini toplamaktır. Sonuçta her boyut, o sözcüğün cümlede kaç kez geçtiğini söyler. Buna sayım vektörü (**count vector**) denir. Cümleyi sözcüklerin sırasını unutup bir torbaya döken bu yönteme de sözcük torbası (**bag of words**) adı verilir.

<VecBagOfWordsDiagram />

```python
from collections import Counter

cumleler = [
    "önce ödeme sonra kargo",
    "önce kargo sonra ödeme",
    "kargo çok geç geldi",
    "kargo geç geldi geç",
]
sozluk = sorted({s for c in cumleler for s in c.split()})
print(sozluk)


def sayim_vektoru(cumle):
    sayac = Counter(cumle.split())
    return [sayac[s] for s in sozluk]


for cumle in cumleler:
    print(sayim_vektoru(cumle), cumle)

print(sayim_vektoru(cumleler[0]) == sayim_vektoru(cumleler[1]))
print(sayim_vektoru("kargom geldi"))
```

```text
['geldi', 'geç', 'kargo', 'sonra', 'çok', 'ödeme', 'önce']
[0, 0, 1, 1, 0, 1, 1] önce ödeme sonra kargo
[0, 0, 1, 1, 0, 1, 1] önce kargo sonra ödeme
[1, 1, 1, 0, 1, 0, 0] kargo çok geç geldi
[1, 2, 1, 0, 0, 0, 0] kargo geç geldi geç
True
[1, 0, 0, 0, 0, 0, 0]
```

Kod şöyle çalışıyor:

- `sozluk`, bütün cümlelerdeki farklı sözcüklerden oluşan sıralı bir listedir. Sıralama yalnızca boyutlara sabit bir sıra vermek içindir. `sorted` Unicode kod sırasını kullandığı için "ç", "ö" gibi harflerle başlayan sözcükler sona düştü; bu bir sorun değildir, önemli olan her cümlede aynı sıranın kullanılmasıdır.
- `Counter`, bir listedeki her elemanın kaç kez geçtiğini sayan bir sözlüktür. Olmayan bir sözcük sorulduğunda hata vermez, 0 döndürür.
- `sayim_vektoru`, sözlükteki her sözcük için cümledeki sayıyı sırayla bir listeye yazar.

Sayım vektörleri one-hot'a göre bir adım ileridir: ortak sözcükleri olan cümlelerin vektörleri artık birbirine benzer. "kargo çok geç geldi" ile "kargo geç geldi geç" üç boyutta örtüşür. Dördüncü cümlede "geç" iki kez geçtiği için o boyutta 2 yazıyor.

Ama çıktıda iki sorun açıkça görülüyor:

1. **Sıra kayboldu.** "önce ödeme sonra kargo" ile "önce kargo sonra ödeme" tam olarak aynı vektörü aldı (`True`). Bir müşteri hizmetleri sisteminde bu iki cümle bambaşka iş akışları anlatır, ama sözcük torbası ikisini ayırt edemez.
2. **Ekler ayrı sözcük sayılır.** "kargom geldi" cümlesinde "kargom" sözlükte olmadığı için hiç sayılmadı; vektörde yalnızca "geldi" kaldı. Türkçede bir kök onlarca eke bürünebildiği için bu sorun çok sık yaşanır.

::: warning Türkçe metinlerde basit sözcük bölme
`split()` ile bölünmüş Türkçe metinde "kargo", "kargom", "kargonun", "kargoyu" dört ayrı boyuttur ve aralarında hiçbir bağ yoktur. Sayım vektörlerini Türkçede kullanacaksanız sözcükleri köklerine indirmek (**stemming**) ya da alt sözcüklere bölmek gerekir. Gömme modelleri bu sorunu alt sözcük token'larıyla çözer; bkz. [Tokenizasyon hattı](../10-large-language-models/tokenization-pipeline).
:::

::: tip Akılda tutun
Sayım vektörü, bir metindeki her sözcüğün kaç kez geçtiğini yazar. Ortak sözcükleri yakalar, ama sözcük sırasını ve eşanlamlıları bilmez.
:::

## TF-IDF: her sözcüğe bir önem ağırlığı

Sayım vektörlerinde "ve", "bir", "bu" gibi her metinde geçen sözcükler en büyük sayıları alır, ama metni hiç ayırt etmez. TF-IDF (**term frequency–inverse document frequency**) bu sorunu çözmek için her sayıyı bir önem ağırlığıyla çarpar:

- **TF** (terim sıklığı): Sözcük bu belgede ne kadar sık geçiyor? Sık geçiyorsa belge muhtemelen o konuyla ilgilidir.
- **IDF** (ters belge sıklığı): Sözcük kaç belgede geçiyor? Az belgede geçiyorsa ayırt edicidir, ağırlığı artar. Her belgede geçiyorsa ağırlığı sıfıra yaklaşır.

```text
idf(sözcük) = log(toplam belge sayısı / sözcüğün geçtiği belge sayısı)
tf-idf      = tf × idf
```

Logaritma (`log`), "bir sayıyı elde etmek için tabanı kaç kez çarpmak gerekir?" sorusunun cevabıdır: 10 tabanında log(100) = 2, log(10) = 1, log(1) = 0'dır. Bölme sonucu 1 olduğunda, yani sözcük her belgede geçtiğinde, IDF sıfır olur. Wikipedia'daki özete göre IDF fikrini 1972'de Karen Spärck Jones önerdi.

TF-IDF vektörleri hala sözlük boyutundadır ve çoğu sıfırdır. Bu yüzden onlara seyrek vektör denir. TF-IDF'in standart kütüphaneyle adım adım hesaplanışı ve bu tür vektörlerin verimli saklanışı [Seyrek gömme vektörleri](./sparse-embeddings) konusunda anlatılır.

::: tip Akılda tutun
TF-IDF, bir belgede sık ama genelde nadir geçen sözcüklere yüksek ağırlık verir. Her yerde geçen sözcükler sıfıra yakın ağırlık alır.
:::

## Öğrenilmiş vektörler

Buraya kadarki üç temsilin ortak bir zayıflığı var: hepsi sözcüklerin **yazılışına** bakar. "araba" ile "otomobil" farklı yazıldığı için farklı boyutlara düşer ve aralarında hiçbir ortak sayı olmaz. Eşanlamlı sözcükler, bu temsillerde birbirine "kedi" ile "elma" kadar uzaktır.

Öğrenilmiş vektörler (**learned vectors**) bu sorunu farklı bir yoldan çözer. Boyutları sözlükteki sözcüklere bağlamak yerine, sabit ve küçük bir boyut sayısı seçilir (örneğin 300 ya da 768). Her sözcüğün ya da metnin bu boyutlardaki sayıları elle değil, büyük bir metin derlemi üzerinde eğitilen bir modelle bulunur. Eğitim, benzer bağlamlarda geçen sözcüklerin vektörlerini birbirine yaklaştırır. "araba" ile "otomobil" hep benzer cümlelerde ("... sürdüm", "... park ettim") geçtiği için vektörleri de yakınlaşır.

Bu fikrin dayandığı ilke, bir sözcüğün anlamının birlikte geçtiği sözcüklerden anlaşılabileceğidir; [Anlamsal temsiller](./semantic-representations) konusunda anlatılır. Öğrenilmiş vektörlerin ilk yaygın örnekleri word2vec ve GloVe gibi sözcük vektörleriydi ([Sözcük gömme vektörleri](./word-embeddings)). Bugün cümleleri ve belgeleri doğrudan vektöre çeviren Transformer tabanlı modeller kullanılıyor ([Cümle gömme vektörleri](./sentence-embeddings)). Bu bölümde "gömme vektörü" dendiğinde çoğunlukla bu öğrenilmiş vektörler kastedilir.

Öğrenilmiş vektörlerin bir bedeli de vardır: tek tek boyutlar okunabilir bir anlam taşımaz. Bir sayım vektöründe 3. boyutun "kargo" sözcüğü olduğunu bilirsiniz; öğrenilmiş bir vektörde 3. boyutun ne anlama geldiğini söyleyemezsiniz.

::: tip Akılda tutun
Öğrenilmiş vektörlerde boyutlar sözcüklere bağlı değildir ve sayılar veriden öğrenilir. Bu sayede eşanlamlı ve ilgili sözcükler, yazılışları farklı olsa da yakın konumlara düşer.
:::

## Dört temsilin karşılaştırması

<VecRepresentationLadderDiagram />

| Temsil | Boyut sayısı | Sıfır olmayan değerler | Eşanlamlıları yakalar mı? | Eğitim gerekir mi? |
| --- | --- | --- | --- | --- |
| One-hot | Sözlük boyutu | Tek bir 1 | Hayır | Hayır |
| Sayım (sözcük torbası) | Sözlük boyutu | Metindeki farklı sözcükler kadar | Hayır | Hayır |
| TF-IDF | Sözlük boyutu | Metindeki farklı sözcükler kadar | Hayır | Yalnızca belge sıklıklarını saymak |
| Öğrenilmiş vektör | Sabit (yüzler, binler) | Hemen hepsi | Evet | Evet, büyük bir model |

Tablodaki ilk üç temsil, sözlük boyutunda ve çoğu sıfır olan vektörler üretir. Bunlara seyrek (**sparse**) denir. Öğrenilmiş vektörler ise kısa ve dolu vektörlerdir; bunlara yoğun (**dense**) denir. İki ailenin farkı [Yoğun gömme vektörleri](./dense-embeddings) ve [Seyrek gömme vektörleri](./sparse-embeddings) konularında ayrıntılı anlatılır.

Seyrek temsiller eski olduğu için kötü değildir. Tam sözcük eşleşmesi gereken işlerde (ürün kodları, kişi adları, hata kodları) çoğu zaman öğrenilmiş vektörlerden daha iyi çalışırlar. Bugünkü arama sistemlerinin çoğu iki aileyi birlikte kullanır; bu konu [Hibrit arama](./hybrid-search) sayfasındadır.

::: warning Eski temsilleri tamamen gözden çıkarmak
Öğrenilmiş vektörler anlam yakınlığını yakalar, ama "XK-4471" gibi bir ürün kodunu ya da nadir bir soyadını iyi temsil etmeyebilir; model bu dizgeyi eğitimde hiç görmemiş olabilir. Kullanıcılarınız kod, numara ya da özel ad arıyorsa, TF-IDF ya da BM25 gibi sözcük temelli bir yöntemi aramanın dışında bırakmayın. BM25 [BM25 sıralama fonksiyonu](./bm25) konusunda anlatılır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Vektör temsili | Vector representation | Bir veriyi sayı listesi olarak yazma biçimi. |
| One-hot kodlama | One-hot encoding | Her sözcüğe bir boyut ayırıp yalnızca o boyuta 1 yazmak. |
| Dik vektörler | Orthogonal vectors | Nokta çarpımı 0 olan vektörler. |
| Sözcük torbası | Bag of words | Bir metni sözcüklerinin sırasını unutarak, yalnızca sayılarıyla temsil etmek. |
| Sayım vektörü | Count vector | Her boyutu bir sözcüğün metinde kaç kez geçtiğini söyleyen vektör. |
| TF-IDF | Term frequency–inverse document frequency | Sözcük sıklığını, sözcüğün kaç belgede geçtiğine göre ağırlıklandıran yöntem. |
| Kök bulma | Stemming | Sözcükleri eklerinden ayırıp köke indirmek. |
| Öğrenilmiş vektör | Learned vector | Sayıları veriden eğitimle bulunan, sabit boyutlu vektör. |
| Seyrek / yoğun | Sparse / dense | Çoğu sıfır olan / hemen bütün değerleri dolu olan vektör. |

## Özet

::: tip Özet
- Vektör temsili, bir veriyi sayı listesi olarak yazma biçimidir. İyi bir temsil, "bu iki metin ne kadar yakın?" sorusunu basit bir hesaba çevirir.
- One-hot kodlamada her sözcük kendi boyutundadır. İki farklı sözcüğün uzaklığı her zaman √2, nokta çarpımı her zaman 0'dır; benzerlik ifade edilemez.
- Sayım vektörleri (sözcük torbası) ortak sözcükleri yakalar, ama sırayı kaybeder ve Türkçede ekli biçimleri ayrı sözcük sayar.
- TF-IDF, her yerde geçen sözcüklerin ağırlığını düşürüp ayırt edici sözcükleri öne çıkarır.
- Öğrenilmiş vektörlerin boyutu sabittir ve sayıları veriden öğrenilir; eşanlamlı sözcükler yakın konumlara düşer.
- İlk üç temsil seyrek, öğrenilmiş vektörler yoğundur. Tam eşleşme gereken işlerde seyrek temsiller hala değerlidir.
:::

## Kaynaklar

- [Wikipedia: One-hot](https://en.wikipedia.org/wiki/One-hot)
- [Wikipedia: Bag-of-words model](https://en.wikipedia.org/wiki/Bag-of-words_model)
- [Wikipedia: tf–idf](https://en.wikipedia.org/wiki/Tf%E2%80%93idf)
- [Mikolov ve arkadaşları (2013): Efficient Estimation of Word Representations in Vector Space (arXiv)](https://arxiv.org/abs/1301.3781)
- [Python belgeleri: collections.Counter](https://docs.python.org/3/library/collections.html#collections.Counter)
