---
title: Kesin en yakın komşu araması ve düz indeks (Exact Nearest Neighbor Search and Flat Index)
description: Bütün vektörleri tek tek karşılaştıran kaba kuvvet araması, heapq ile en iyi k sonucu tutmak, işlem sayısını saymak, koleksiyonu parçalara bölerek aramak, düz indeksin bellek düzeni ve maliyeti, FAISS'teki IndexFlatL2 ve IndexFlatIP, kesin aramanın doğru seçim olduğu durumlar ve yaklaşık aramanın doğruluğunu ölçmek için temel gerçek olarak kullanımı.
---

# Kesin en yakın komşu araması ve düz indeks (Exact Nearest Neighbor Search and Flat Index)

En yakın komşuları bulmanın en basit yolu, sorguyu koleksiyondaki her vektörle tek tek karşılaştırmaktır. Bu yönteme kaba kuvvet araması (**brute-force search**) denir. Kulağa ilkel gelse de hiçbir komşuyu kaçırmaz, kurulumu yoktur ve birçok durumda doğru seçimdir. Bu sayfada kaba kuvvet aramasını verimli yazmayı, "düz indeks" adının nereden geldiğini ve kesin aramanın ne zaman yeterli, ne zaman yetersiz olduğunu göreceksiniz.

::: info Bu konuda
- Kesin arama ne demek?
- Kaba kuvvet araması: her vektöre bak, en iyi k'yı tut
- `heapq` ile en iyi k sonucu tutmak ve yığının içi
- Koleksiyonu parçalara bölerek aramak
- Düz indeks: bellek düzeni ve maliyet
- FAISS'te `IndexFlatL2` ve `IndexFlatIP`
- Kesin arama ne zaman doğru seçimdir?
- Tuzaklar
:::

## Kesin arama ne demek?

[Benzerlik ve en yakın komşu araması](./nearest-neighbor-search) konusunda problemi tanımlamıştık: N vektörlük bir koleksiyonda, bir sorgu vektörüne seçilen ölçüye göre en yakın k vektörü bulmak. Kesin arama (**exact search**), bu sorunun **tam doğru** cevabını veren aramadır. Döndürdüğü k vektör, gerçekten de sorguya en yakın k vektördür.

Bunu garanti etmenin tek genel yolu, hiçbir vektörü atlamamaktır. Bir vektöre bakmadan onun uzak olduğundan emin olamazsınız. Bu yüzden kesin arama her sorguda N vektörün hepsiyle karşılaştırma yapar ve yaklaşık N × d iş yapar (d, vektörlerin boyutu). Bunun karşılığı olan yaklaşık arama (**approximate search**) ise bazı vektörlere hiç bakmayarak hız kazanır ve bazen gerçek bir komşuyu kaçırır. O yaklaşım [Yaklaşık en yakın komşu araması](./approximate-nearest-neighbor) konusunda anlatılır.

::: tip Akılda tutun
Kesin arama, gerçek en yakın k vektörü garanti eder. Bunun bedeli, her sorguda her vektöre bakmaktır.
:::

## Kaba kuvvet araması

Algoritma iki adımdan oluşur:

1. Sorgu ile her vektör arasındaki skoru hesapla.
2. Skorlar içinden en iyi k tanesini seç.

Birinci adımda kaçış yok. İkinci adım ise akıllıca yapılabilir. En kolay yol bütün skorları bir listeye koyup sıralamaktır; ama bir milyon skoru sıralamak, yalnızca en iyi 10 tanesine ihtiyacınız varken gereksiz iştir. Python'un `heapq` modülündeki `nlargest` ve `nsmallest` fonksiyonları tam bu iş içindir: bir dizinin en büyük (ya da en küçük) k elemanını, bütün diziyi sıralamadan bulurlar. Python belgeleri bu iki fonksiyonun küçük k değerlerinde en iyi çalıştığını, k büyüdükçe `sorted()`'ın daha verimli olabileceğini ve k = 1 için doğrudan `max()` ya da `min()` kullanılmasını önerir.

Aşağıdaki kod 32 boyutlu 20.000 rastgele vektör üretiyor ve bir sorguya en benzer 5 vektörü kaba kuvvetle buluyor. Gerçek gömme vektörleri rastgele değildir ve genellikle yüzlerce ya da binlerce boyutludur; burada yalnızca hesap miktarını gözlemek için rastgele sayılar kullanıyoruz. `random.Random(42)` her çalıştırmada aynı sayıları üretir, böylece siz de aynı çıktıyı alırsınız.

```python
import heapq
import math
import random

rastgele = random.Random(42)
N, d = 20_000, 32


def normallestir(v):
    uzunluk = math.sqrt(sum(x * x for x in v))
    return [x / uzunluk for x in v]


veritabani = [normallestir([rastgele.gauss(0, 1) for _ in range(d)]) for _ in range(N)]
sorgu = normallestir([rastgele.gauss(0, 1) for _ in range(d)])

hesap_sayaci = 0


def nokta(a, b):
    global hesap_sayaci
    hesap_sayaci += 1
    return sum(x * y for x, y in zip(a, b))


def kaba_kuvvet(sorgu, veritabani, k):
    skorlar = ((nokta(sorgu, v), kimlik) for kimlik, v in enumerate(veritabani))
    return heapq.nlargest(k, skorlar)


for skor, kimlik in kaba_kuvvet(sorgu, veritabani, 5):
    print(f"{kimlik:>6}  {skor:.4f}")
print("benzerlik hesabı:", hesap_sayaci)
print("çarpma sayısı:", hesap_sayaci * d)
```

```text
 19883  0.6526
   935  0.6366
 14180  0.6044
  7963  0.5911
 12275  0.5695
benzerlik hesabı: 20000
çarpma sayısı: 640000
```

Kodun parçaları:

- `normallestir` her vektörü uzunluğu 1 olacak biçimde böler. Uzunluğu 1 olan iki vektörün nokta çarpımı, kosinüs benzerliğine eşittir. Bu yüzden aşağıda pahalı kosinüs formülü yerine basit nokta çarpımını kullanabiliyoruz. Ayrıntılar [Vektör normalleştirme](./vector-normalization) ve [Nokta çarpımı benzerliği](./dot-product-similarity) konularındadır.
- `nokta` iki vektörün karşılıklı sayılarını çarpıp toplar ve her çağrıldığında `hesap_sayaci`'nı bir artırır. Böylece kaç karşılaştırma yapıldığını sayabiliyoruz.
- `kaba_kuvvet` içindeki parantezli ifade bir üreteçtir (**generator**): skorları bir listede biriktirmez, `nlargest` istedikçe birer birer üretir. Her skor `(skor, kimlik)` ikilisi olarak üretilir. İkililer önce ilk elemanlarına göre karşılaştırıldığı için `nlargest` skoru en büyük beş ikiliyi seçer; kimlik de yanında taşınır.

Çıktının son iki satırı maliyeti gösteriyor: 20.000 vektör için tam 20.000 benzerlik hesabı, yani 20.000 × 32 = 640.000 çarpma. Sorgu ne olursa olsun bu sayı değişmez. Kesin aramanın işi sorguya değil, koleksiyonun boyutuna bağlıdır.

<VecExactScanHeapDiagram />

::: tip Akılda tutun
Kaba kuvvet aramasında bütün skorları sıralamayın. `heapq.nlargest(k, ...)` (benzerlik için) ya da `heapq.nsmallest(k, ...)` (uzaklık için) en iyi k sonucu, bütün listeyi sıralamadan bulur.
:::

## Yığının içi: en iyi k nasıl tutulur?

`nlargest` içeride bir yığın (**heap**) kullanır. Yığın, en küçük elemanı her zaman en başta (`yigin[0]`) tutan bir veri yapısıdır. Fikir şudur: o ana kadar görülen en iyi k skoru bir yığında tutun. Yeni bir skor geldiğinde onu yalnızca yığındaki en kötü skorla, yani `yigin[0]` ile karşılaştırın. Yeni skor daha iyiyse en kötüyü atıp yenisini koyun; değilse hiçbir şey yapmayın.

Aşağıdaki kod aynı aramayı bu fikirle elle yapıyor ve yığının kaç kez değiştiğini sayıyor. Kodun başı önceki örnekle aynıdır (aynı tohum, aynı vektörler).

```python
import heapq
import math
import random

rastgele = random.Random(42)
N, d = 20_000, 32


def normallestir(v):
    uzunluk = math.sqrt(sum(x * x for x in v))
    return [x / uzunluk for x in v]


veritabani = [normallestir([rastgele.gauss(0, 1) for _ in range(d)]) for _ in range(N)]
sorgu = normallestir([rastgele.gauss(0, 1) for _ in range(d)])


def nokta(a, b):
    return sum(x * y for x, y in zip(a, b))


def elle_yigin(sorgu, veritabani, k):
    yigin = []
    degisim = 0
    for kimlik, v in enumerate(veritabani):
        skor = nokta(sorgu, v)
        if len(yigin) < k:
            heapq.heappush(yigin, (skor, kimlik))
        elif skor > yigin[0][0]:
            heapq.heapreplace(yigin, (skor, kimlik))
            degisim += 1
    return sorted(yigin, reverse=True), degisim


sonuc, degisim = elle_yigin(sorgu, veritabani, 5)
print([kimlik for _, kimlik in sonuc])
print("yığının değiştiği adım:", degisim)
```

```text
[19883, 935, 14180, 7963, 12275]
yığının değiştiği adım: 39
```

`heappush` yığına eleman ekler. `heapreplace` en küçük elemanı çıkarıp yenisini tek adımda ekler. Sonuç `nlargest` ile birebir aynı çıktı.

Asıl ilginç olan ikinci satır: 20.000 skorun yalnızca 39'unda yığın değişti. Geri kalan 19.961 skorda tek bir karşılaştırma (`skor > yigin[0][0]`) yetti. Yığını güncellemek k'ya göre logaritmik bir iştir, yani k = 5 için yalnızca birkaç adımdır. Logaritma burada "kaç kez ikiye bölünebilir" demektir: 8 elemanlı bir yığında bir güncelleme en fazla 3 kat iner, çünkü 8 üç kez ikiye bölünüp 1 olur. Bu yüzden kaba kuvvet aramasının maliyetini neredeyse tamamen birinci adım, yani N × d'lik skor hesabı belirler.

## Koleksiyonu parçalara bölerek aramak

Gerçek sistemlerde koleksiyon çoğu zaman tek parça halinde belleğe sığmaz ya da birden çok işlemciye dağıtılmak istenir. Kaba kuvvet aramasının güzel bir özelliği vardır: koleksiyonu parçalara bölüp her parçada ayrı ayrı en iyi k'yı bulabilir, sonra bu yerel sonuçları birleştirebilirsiniz. Gerçek en iyi k sonucun her biri bir parçada olmak zorundadır ve o parçanın yerel en iyi k listesinde mutlaka yer alır. Bu yüzden birleştirme, sonucu değiştirmez.

```python
def parcali_arama(sorgu, veritabani, k, parca_boyu):
    adaylar = []
    for baslangic in range(0, len(veritabani), parca_boyu):
        parca = veritabani[baslangic:baslangic + parca_boyu]
        yerel = heapq.nlargest(
            k, ((nokta(sorgu, v), baslangic + i) for i, v in enumerate(parca))
        )
        adaylar.extend(yerel)
    return heapq.nlargest(k, adaylar)


print([kimlik for _, kimlik in parcali_arama(sorgu, veritabani, 5, 4_000)])
```

```text
[19883, 935, 14180, 7963, 12275]
```

Bu fonksiyon bir önceki kodun devamıdır ve onun `heapq`, `nokta`, `veritabani` ve `sorgu` tanımlarını kullanır. 20.000 vektör, 4.000'erlik beş parçaya bölündü. Her parçada en iyi 5 bulundu, toplam 25 aday tek bir `nlargest` çağrısıyla birleştirildi ve sonuç tek parça aramayla aynı çıktı.

Dikkat edilmesi gereken tek yer kimliklerdir. Parça içindeki sıra numarası `i`'dir, ama sonuçta koleksiyondaki gerçek kimlik gerekir. `baslangic + i` bunu sağlar. Bunu unutmak, yanlış belgeleri döndüren ama hata vermeyen bir arama yazmanın en kolay yoludur.

Aynı fikir büyük sistemlerde de kullanılır: koleksiyon parçalara bölünüp farklı makinelere dağıtılır (**sharding**), her makine kendi parçasında arar ve sonuçlar birleştirilir. Bu konu [Vektör veritabanlarında parçalama](./vector-database-sharding) ve [Dağıtık vektör araması](./distributed-vector-search) konularında anlatılır.

<VecExactChunkMergeDiagram />

### Birden çok sorguyu birlikte işlemek

Parçalamanın bir de sorgu tarafı vardır. Aynı anda 100 sorgu geldiğinde, her birini ayrı ayrı aramak yerine hepsini birlikte işlemek çok daha verimlidir. 100 sorgu ile 20.000 vektör arasındaki bütün skorlar, aslında 100 × 20.000'lik bir skor tablosudur ve bu tablo tek bir matris çarpımıyla hesaplanabilir. Matris çarpımı, bir tablo dolusu sayıyı başka bir tabloyla satır satır nokta çarpımı yaparak birleştirmektir; Bölüm 10'daki [Model mimarisi](../10-large-language-models/model-architecture) sayfasında kısaca tanıtılmıştı. İşlemciler ve ekran kartları bu işlem için özel olarak hızlandırılmıştır. FAISS gibi kütüphanelerin kaba kuvvet araması bu yüzden saf Python döngüsünden kat kat hızlıdır, ama yaptıkları iş aynıdır: yine her sorgu her vektörle karşılaştırılır.

::: tip Akılda tutun
Kesin arama parçalara bölünebilir: her parçanın yerel en iyi k'sını birleştirmek, tek parça aramayla aynı sonucu verir. Yerel sıra numarasını genel kimliğe çevirmeyi unutmayın.
:::

## Düz indeks

Vektör arama kütüphaneleri, vektörleri arama için düzenleyen yapıya indeks (**index**) der. En basit indeks hiçbir düzenleme yapmaz: vektörleri eklendikleri sırayla, art arda, sıkıştırmadan saklar ve aramada hepsine bakar. Buna düz indeks (**flat index**) denir. "Düz" sözcüğü, vektörlerin bir ağaç, grafik ya da küme yapısına yerleştirilmediğini, tek bir düz dizi halinde durduğunu anlatır.

Düz indeksin bellek düzeni çok basittir. Her vektör d tane 32 bitlik ondalıklı sayıdan (**float32**) oluşur ve her sayı 4 bayt yer kaplar. Vektörler uç uca dizilir; i numaralı vektör, dizinin `i × d` konumundan başlar. Kimliklerin ayrıca saklanması gerekmez, çünkü kimlik vektörün sırasıdır.

```text
bir vektör     = d × 4 bayt
N vektör       = N × d × 4 bayt

N = 1.000.000, d = 768  →  1.000.000 × 768 × 4 = 3.072.000.000 bayt ≈ 3,07 GB
```

Bu hesap düz indeksin iki yüzünü gösterir. İyi yüzü: indeks, verinin kendisinden başka hiçbir şey saklamaz; hiçbir ek yapı, hiçbir eğitim adımı yoktur. Vektör eklemek, dizinin sonuna d sayı yazmaktır. Kötü yüzü: veriyi sıkıştırmaz ve aramada bütün bu 3 GB'ı baştan sona okumak gerekir. Vektörleri daha az bitle saklamanın yolları [Vektör nicemleme](./vector-quantization) konusunda anlatılır.

<VecExactFlatLayoutDiagram />

## FAISS'te düz indeks

FAISS, ağırlıklı olarak Meta'nın temel yapay zeka araştırma grubunda (FAIR) geliştirilen, MIT lisanslı bir vektör arama kütüphanesidir. Kütüphanenin kendisi [FAISS](./faiss) konusunda ayrıntılı anlatılır. FAISS'in indeks listesini veren wiki sayfası (2026) iki düz indeks tanımlar:

- `IndexFlatL2`: Öklid (L2) uzaklığıyla kesin arama. Vektör başına `4 × d` bayt.
- `IndexFlatIP`: nokta çarpımıyla (**inner product**, IP) kesin arama. Vektör başına `4 × d` bayt. Vektörler önceden normalleştirilirse kosinüs benzerliği için de kullanılabilir.

Aşağıdaki kod FAISS'in Python paketinin (`faiss-cpu` 1.16.0) belgelerindeki kullanıma göre yazılmıştır ve `faiss-cpu` ile `numpy` paketlerinin kurulu olmasını gerektirir. Yukarıdaki 20.000 vektörün aynısını FAISS'e veriyor; çıktı bu kodu çalıştırarak alındı.

```python
import math
import random

import faiss
import numpy as np

rastgele = random.Random(42)
N, d = 20_000, 32


def normallestir(v):
    uzunluk = math.sqrt(sum(x * x for x in v))
    return [x / uzunluk for x in v]


veritabani = [normallestir([rastgele.gauss(0, 1) for _ in range(d)]) for _ in range(N)]
sorgu = normallestir([rastgele.gauss(0, 1) for _ in range(d)])

xb = np.array(veritabani, dtype="float32")
xq = np.array([sorgu], dtype="float32")

indeks = faiss.IndexFlatIP(d)
print(indeks.is_trained)
indeks.add(xb)
print(indeks.ntotal)
skorlar, kimlikler = indeks.search(xq, 5)
print(kimlikler)
print(skorlar.round(4))

l2 = faiss.IndexFlatL2(d)
l2.add(xb)
uzakliklar, kimlikler = l2.search(xq, 5)
print(kimlikler)
print(uzakliklar.round(4))
```

```text
True
20000
[[19883   935 14180  7963 12275]]
[[0.6526 0.6366 0.6044 0.5911 0.5695]]
[[19883   935 14180  7963 12275]]
[[0.6947 0.7268 0.7913 0.8177 0.8611]]
```

Çıktıdan dört şey okunuyor:

1. `is_trained` daha hiçbir veri görmeden `True`. Düz indeksin eğitilecek bir yapısı yoktur; vektörler doğrudan eklenir. Kümeleme ya da nicemleme kullanan indeksler ise önce örnek verilerle eğitilmek zorundadır ([IVF](./ivf), [Çarpım nicemleme](./product-quantization)).
2. `IndexFlatIP` bizim saf Python aramamızla aynı beş kimliği ve aynı skorları buldu. Kesin aramanın sonucu, nasıl yazıldığından bağımsızdır.
3. `search` her zaman iki tablo döndürür: skorlar ve kimlikler. Satır sayısı sorgu sayısıdır; burada tek sorgu olduğu için tek satır var. Birden çok sorguyu tek çağrıda vermek, yukarıda anlatılan toplu işlemenin FAISS'teki karşılığıdır.
4. `IndexFlatL2` de aynı sırayı verdi, ama sayılar uzaklık değil, **uzaklığın karesidir**. Uzunluğu 1 olan vektörlerde `|a - b|² = 2 - 2 × cos(a, b)` olduğu için ilk satır `2 - 2 × 0.6526 ≈ 0.6947` çıkar. Karekök alınmaması sıralamayı değiştirmez, ama skoru bir eşikle karşılaştıracaksanız bunu bilmeniz gerekir.

::: warning L2 skorunu gerçek uzaklık sanmak
`IndexFlatL2`'nin döndürdüğü değerler yukarıdaki çıktıda görüldüğü gibi uzaklığın karesidir. "Uzaklık 0,5'ten küçükse benzer say" gibi bir eşiği gerçek Öklid uzaklığına göre seçtiyseniz, FAISS skorunu kullanmadan önce karekökünü alın ya da eşiğin karesini kullanın.
:::

## Kesin arama ne zaman doğru seçimdir?

Yaklaşık arama yöntemleri çok popüler olduğu için kaba kuvvet aramasını yalnızca bir öğretim aracı sanmak kolaydır. Oysa birçok gerçek durumda doğru seçim odur.

**Koleksiyon küçükse.** Birkaç bin ya da birkaç on bin vektörlük bir koleksiyonda kaba kuvvet aramasının gecikmesi birçok uygulama için zaten kabul edilebilir olabilir. Yaklaşık bir indeks ise kurulum süresi, ek bellek, ayarlanacak parametreler ve kaçırılan sonuçlar getirir. Hangi boyuttan sonra kaba kuvvetin yetmediği donanıma ve gecikme hedefinize bağlıdır; tahmin etmeyin, kendi verinizde ölçün. Gecikmenin nasıl ölçüldüğü [İndeks gecikmesi](./index-latency) konusundadır.

**Yaklaşık aramayı ölçmek gerekiyorsa.** Bir yaklaşık indeksin ne kadar iyi çalıştığını anlamanın tek yolu, sonuçlarını gerçek en yakın komşularla karşılaştırmaktır. Gerçek en yakın komşular da ancak kesin aramayla bulunur. Bu yüzden her ciddi değerlendirmede, örnek sorgular için kesin aramayla bir temel gerçek (**ground truth**) listesi çıkarılır ve yaklaşık indeksin duyarlılığı (**recall**) bu listeye göre hesaplanır. Bunun nasıl yapıldığı [İndeks duyarlılığı](./index-recall) konusunda anlatılır; [Yaklaşık en yakın komşu araması](./approximate-nearest-neighbor) sayfasındaki deneyde de aynı yolu izliyoruz.

**Filtre adayları çok azaltıyorsa.** Bir sorgu önce üst veriye (**metadata**) göre süzülüyorsa, örneğin "yalnızca bu kullanıcının belgeleri" gibi, geriye birkaç yüz aday kalabilir. Bu adaylar üzerinde kaba kuvvet araması hem hızlıdır hem kesindir. Bazı vektör veritabanları bu kararı kendileri verir. Örneğin Qdrant'ın arama belgesi (2026), süzgeçten geçen nokta sayısı bir eşiğin altındaysa sorgu planlayıcısının tam taramayı (**full scan**) tercih ettiğini yazar. Ayrıntılar [Üst veri filtreleme](./metadata-filtering) konusundadır.

**Kesinlik bir gereklilikse.** Bazı işlerde bir sonucu kaçırmak kabul edilemez: hukuki bir belge taramasında ilgili bir belgeyi atlamak ya da bir kopya denetiminde gerçek bir kopyayı kaçırmak gibi. Böyle durumlarda maliyeti kabul edip kesin arama yapmak, kaçırma oranını ölçüp yönetmekten daha basit olabilir.

::: tip Akılda tutun
Kesin arama; küçük koleksiyonlarda, sıkı filtrelerden sonra ve kesinliğin gerektiği işlerde doğru seçimdir. Yaklaşık arama kullanıyorsanız bile, onun doğruluğunu ölçmek için kesin aramaya ihtiyacınız vardır.
:::

## Tuzaklar

::: warning Bellek hesabını yapmadan büyümek
Düz indeks vektörleri hiç sıkıştırmadan saklar: 768 boyutlu bir milyon vektör yaklaşık 3,07 GB eder ve bu boyut N ile doğru orantılı büyür. Koleksiyonun büyüme hızını tahmin edin ve `N × d × 4` hesabını önceden yapın; bellek yetmeyecekse nicemleme ya da parçalama planlayın.
:::

::: warning Parçalı aramada kimlik kaydırmayı unutmak
Koleksiyonu parçalara bölerek aradığınızda, her parçanın içindeki sıra numarası 0'dan başlar. Sonuçları birleştirirken bu numarayı parçanın başlangıç konumuyla toplamazsanız, arama hata vermeden yanlış belgeleri döndürür. Her parçaya küçük bir test yazın: bilinen bir vektörü sorgu olarak verin ve kendi kimliğinin döndüğünü denetleyin.
:::

::: warning Sıralama yönünü ve skor türünü karıştırmak
Nokta çarpımında büyük, L2'de küçük skor iyidir. Bir indeksten diğerine geçerken `nlargest` yerine `nsmallest` kullanmanız ya da skorları ters çevirmeniz gerekebilir. Kullandığınız indeksin hangi değeri döndürdüğünü belgeden okuyun ve bilinen bir örnekle denetleyin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Kesin arama | Exact search | Gerçek en yakın k vektörü garanti eden arama. |
| Kaba kuvvet araması | Brute-force search | Sorguyu koleksiyondaki her vektörle tek tek karşılaştırmak. |
| Düz indeks | Flat index | Vektörleri sıkıştırmadan, art arda saklayan ve aramada hepsine bakan indeks. |
| Yığın | Heap | En küçük elemanı her zaman başta tutan veri yapısı. |
| Üreteç | Generator | Değerleri bir listede biriktirmeden, istendikçe üreten Python ifadesi. |
| İç çarpım | Inner product (IP) | Nokta çarpımının bir başka adı; FAISS'te `IP` kısaltmasıyla geçer. |
| Temel gerçek | Ground truth | Kesin aramayla bulunan, yaklaşık sonuçların karşılaştırıldığı doğru cevap listesi. |
| Parçalama | Sharding | Koleksiyonu parçalara bölüp farklı yerlerde saklamak ve aramak. |
| float32 | float32 | 32 bitlik (4 baytlık) ondalıklı sayı biçimi. |

## Özet

::: tip Özet
- Kesin arama gerçek en yakın k vektörü garanti eder; bunun için her sorguda her vektöre bakar ve yaklaşık N × d iş yapar.
- En iyi k sonucu seçmek için bütün skorları sıralamak gerekmez: `heapq.nlargest` ve `heapq.nsmallest` bunu bir yığınla yapar. Yığın yalnızca nadiren değişir; maliyeti skor hesabı belirler.
- Koleksiyon parçalara bölünebilir: yerel en iyi k listelerini birleştirmek tek parça aramayla aynı sonucu verir. Yerel sıra numaralarını genel kimliklere çevirmek gerekir.
- Düz indeks vektörleri sıkıştırmadan saklar: vektör başına `4 × d` bayt, eğitim adımı yok. 768 boyutlu bir milyon vektör yaklaşık 3,07 GB eder.
- FAISS'te düz indeksler `IndexFlatL2` (uzaklığın karesini döndürür) ve `IndexFlatIP`'dir (nokta çarpımı; normalleştirilmiş vektörlerde kosinüs).
- Kesin arama küçük koleksiyonlarda, sıkı filtrelerden sonra ve kesinliğin gerektiği işlerde doğru seçimdir; yaklaşık aramanın duyarlılığını ölçmek için de her zaman gerekir.
:::

## Kaynaklar

- [FAISS wiki: Faiss indexes](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes)
- [Douze ve arkadaşları (2024): The Faiss library (arXiv)](https://arxiv.org/abs/2401.08281)
- [Wikipedia: Nearest neighbor search](https://en.wikipedia.org/wiki/Nearest_neighbor_search)
- [FAISS GitHub deposu](https://github.com/facebookresearch/faiss)
- [Qdrant belgeleri: Search, Query planning](https://qdrant.tech/documentation/search/search/)
- [Python belgeleri: heapq](https://docs.python.org/3/library/heapq.html)
