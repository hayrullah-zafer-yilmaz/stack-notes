---
title: Yaklaşık en yakın komşu araması (Approximate Nearest Neighbor, ANN)
description: Kesin aramanın neden ölçeklenmediği, yüksek boyutta ağaç yapılarının zorlanması, hız ile duyarlılık arasındaki denge, recall@k tanımı, ANN yöntem aileleri (grafik, kümeleme, karma, nicemleme, ağaç), rastgele hiperdüzlemlerle standart kütüphanede bir LSH denemesi ve kesin sonuçlarla karşılaştırılması, ANN-Benchmarks ve bir yöntem seçerken sorulacak sorular.
---

# Yaklaşık en yakın komşu araması (Approximate Nearest Neighbor, ANN)

Kesin arama her sorguda her vektöre bakar ve bu yüzden koleksiyon büyüdükçe yavaşlar. Yaklaşık en yakın komşu araması (**approximate nearest neighbor**, kısaca **ANN**) bu sorunu bir takasla çözer: vektörleri önceden akıllıca düzenler ve her sorguda koleksiyonun yalnızca küçük bir kısmına bakar. Karşılığında, gerçek en yakın komşulardan bazılarını zaman zaman kaçırır. Bu sayfada bu takasın nasıl ölçüldüğünü, hangi yöntem ailelerinin bulunduğunu ve standart kütüphaneyle yazılmış küçük bir yaklaşık aramanın kesin aramaya göre nasıl davrandığını göreceksiniz.

::: info Bu konuda
- Kesin arama neden ölçeklenmez? Yüksek boyutun laneti
- Takas: hız ve duyarlılık, recall@k
- ANN yöntem aileleri
- Python'da bir LSH denemesi: rastgele hiperdüzlemler
- Sonuçları kesin aramayla karşılaştırmak
- ANN-Benchmarks ve yöntem seçerken sorulacak sorular
- Tuzaklar
:::

## Kesin arama neden ölçeklenmez?

[Kesin en yakın komşu araması](./exact-nearest-neighbor-search) konusunda gördüğünüz gibi kaba kuvvet araması sorgu başına yaklaşık N × d iş yapar: N vektör sayısı, d boyut. Bir milyon tane 768 boyutlu vektörde bu, tek bir sorgu için 768 milyon çarpma ve toplama demektir. Koleksiyon yüz milyona çıkarsa iş de yüz katına çıkar. Saniyede yüzlerce sorgu karşılamanız gerekiyorsa, bu iş hem gecikmeyi (**latency**) hem de donanım maliyetini kabul edilemez düzeye taşıyabilir.

Akla gelen ilk çözüm, vektörleri bir arama ağacına yerleştirmektir. Sıralı bir listede ikili arama nasıl her adımda yarısını eliyorsa, uzayı bölgelere bölen bir ağaç da her adımda uzak bölgeleri eleyebilir. Bu fikrin klasik örneği k-d ağacıdır (**k-d tree**): uzayı her seferinde bir boyuta göre ikiye böler. İki ya da üç boyutta çok iyi çalışır.

Sorun, gömme vektörlerinin yüzlerce boyutlu olmasıdır. Wikipedia'daki k-d ağacı maddesi, boyut arttıkça aramanın çok daha fazla dalı ziyaret etmek zorunda kaldığını ve noktaların sayısı boyuta göre yeterince büyük değilse ağacın neredeyse bütün noktaları değerlendirdiğini, yani kaba kuvvetten daha iyi olmadığını yazar. Madde, k boyutlu bir uzayda nokta sayısının kabaca 2'nin k'ncı kuvvetinden çok büyük olması gerektiğini söyler. 768 boyut için 2⁷⁶⁸ öyle büyük bir sayıdır ki hiçbir koleksiyon ona yaklaşamaz. Bu genel olguya boyutun laneti (**curse of dimensionality**) denir. Aynı madde, yüksek boyutta hızlı cevap gerekiyorsa yaklaşık yöntemlerin kullanılmasını önerir.

::: tip Akılda tutun
Yüksek boyutta "hiçbir komşuyu kaçırmadan ama her vektöre de bakmadan" arama yapmanın genel bir yolu yoktur. Hız kazanmak için kesinlikten bir miktar vazgeçmek gerekir.
:::

## Takas: hız ve duyarlılık

Yaklaşık bir aramanın ne kadar iyi olduğunu ölçmek için onu kesin aramayla karşılaştırırsınız. Bir sorgu için kesin aramanın bulduğu en yakın k vektöre gerçek komşular deriz. Yaklaşık arama da k sonuç döndürür. İkisinin kesişimi, yani yaklaşık aramanın bulduğu gerçek komşu sayısı, k'ya bölünür:

```text
recall@k = (yaklaşık sonuçlardan kaç tanesi gerçek en yakın k içinde) / k
```

Örneğin k = 10 için yaklaşık arama gerçek on komşudan dokuzunu bulduysa recall@10 = 9 / 10 = 0,9'dur. Bu değer bütün test sorgularının ortalaması olarak raporlanır. Duyarlılık (**recall**) 1,0 ise yaklaşık arama kesin aramayla aynı sonuçları vermiş demektir. Ayrıntılar ve ölçüm yöntemleri [İndeks duyarlılığı](./index-recall) konusundadır.

Takasın öbür yanı hızdır. Hız saniyede karşılanan sorgu sayısıyla (**queries per second**, QPS) ya da sorgu başına gecikmeyle ölçülür. Bu ikisi donanıma, programlama diline ve paralel çalışmaya çok bağlıdır. Öğrenirken daha kararlı bir ölçü kullanabilirsiniz: sorgu başına kaç vektörle tam karşılaştırma yapıldığı. Kesin arama N karşılaştırma yapar; iyi bir yaklaşık arama bunun küçük bir kesrini yapar.

Hemen her ANN yönteminde bu takası ayarlayan bir ya da birkaç parametre vardır. Parametreyi "daha çok bak" yönünde değiştirirseniz duyarlılık artar, hız düşer. Bu ayar çoğu zaman indeksi yeniden kurmadan, sorgu sırasında bile yapılabilir.

<VecAnnTradeoffDiagram />

::: tip Akılda tutun
Yaklaşık aramayı tek bir sayıyla değil, bir eğriyle değerlendirin: her ayar için duyarlılık (recall@k) ve hız (QPS ya da sorgu başına karşılaştırma). İhtiyacınız olan duyarlılığı en ucuza veren ayarı seçin.
:::

## ANN yöntem aileleri

Yaklaşık arama yöntemleri, "her vektöre bakmamak" için farklı fikirler kullanır. Bunlar beş büyük aileye ayrılabilir. Bu bölümde her ailenin en önemli temsilcisine ayrı bir sayfa ayrıldı; burada yalnızca fikirlerini karşılaştırıyoruz.

| Aile | Temel fikir | Örnek yöntemler | Bu bölümdeki sayfa |
| --- | --- | --- | --- |
| Grafik tabanlı | Her vektörü yakın komşularına bağlayan bir grafik kur; sorguda grafikte açgözlü biçimde sorguya doğru yürü. | HNSW | [HNSW](./hnsw) |
| Kümeleme (bölümleme) | Vektörleri kümelere ayır; sorguda yalnızca sorguya en yakın birkaç kümenin içine bak. | IVF | [IVF](./ivf) |
| Karma (hashing) | Yakın vektörleri büyük olasılıkla aynı kovaya düşüren bir karma fonksiyonu kullan; yalnızca sorgunun kovasına bak. | LSH | Bu sayfadaki deneme |
| Nicemleme | Vektörleri kısa kodlara sıkıştır; uzaklıkları bu kodlarla, çok daha ucuza yaklaşık hesapla. | Skaler ve ikili nicemleme, PQ | [Vektör nicemleme](./vector-quantization), [Çarpım nicemleme](./product-quantization) |
| Ağaç tabanlı | Uzayı ağaç yapısıyla bölgelere ayır; sorguda yalnızca umut veren dallara in. | k-d ağacı, rastgele izdüşüm ağaçları | Bu sayfada kısaca |

Aileler birbirini dışlamaz; gerçek sistemler onları çoğu zaman birleştirir. En yaygın birleşim, kümelemeyle aranacak bölgeyi daraltıp vektörleri nicemleme ile sıkıştırmaktır: [IVF-PQ](./ivf-pq). Grafik tabanlı bir indeksin vektörlerini nicemlemek de yaygındır. Bu birleşimlerin nasıl ayarlandığı [İndeks optimizasyonu](./index-optimization) konusunda anlatılır.

Wikipedia'nın en yakın komşu araması maddesi (2026), HNSW gibi grafik tabanlı yöntemleri yaklaşık en yakın komşu aramasında bugünkü en ileri yöntemler arasında sayar. Yine de "en iyi yöntem" sorusunun tek bir cevabı yoktur: bellek bütçesi, koleksiyonun ne sıklıkla değiştiği ve gereken duyarlılık seçimi değiştirir. Bu soruya sayfanın sonunda döneceğiz.

<VecAnnFamiliesDiagram />

## Python'da bir LSH denemesi

Ailelerden birini baştan sona kendimiz yazalım: konuma duyarlı karma (**locality-sensitive hashing**, LSH). Seçmemizin nedeni, standart kütüphaneyle birkaç satırda yazılabilmesi ve takası çok açık göstermesidir. Gerçek sistemlerde daha yaygın olan HNSW ve IVF ilgili sayfalarda anlatılır.

### Rastgele hiperdüzlemler

İki boyutlu bir düzlemde başlangıç noktasından geçen bir doğru çizin. Doğru düzlemi iki yarıya böler. Her noktanın doğrunun hangi tarafında olduğunu bir bitle yazabilirsiniz: bir tarafta 1, öbür tarafta 0. Bir nokta ile doğrunun dik yönü arasındaki nokta çarpımının işareti bu tarafı söyler: pozitifse bir taraf, negatifse öbür taraf.

Yüksek boyutta doğrunun yerini hiperdüzlem (**hyperplane**) alır: uzayı ikiye bölen düz bir yüzey. Rastgele yönde b tane hiperdüzlem çizerseniz, her vektör b bitlik bir imza (**signature**) alır. Aynı imzayı alan vektörler aynı kovaya (**bucket**) düşer.

Bu yöntem neden işe yarar? Birbirine yakın, yani aralarındaki açı küçük olan iki vektörün rastgele bir hiperdüzlemin farklı taraflarına düşme olasılığı küçüktür. Wikipedia'daki LSH maddesine göre Moses Charikar'ın 2002'de tanıttığı bu yöntemde, iki vektörün aynı biti alma olasılığı `1 - θ / π`'dir; θ iki vektör arasındaki açıdır (radyan cinsinden; π radyan 180 dereceye eşittir). Açı 0 ise olasılık 1'dir, açı 90 derece ise olasılık 0,5'tir. Yani benzer vektörler büyük olasılıkla aynı imzayı, dolayısıyla aynı kovayı paylaşır.

<VecAnnLshPlanesDiagram />

İki ayar var:

- **Bit sayısı (b):** Çok bit, çok sayıda küçük kova demektir. Kovalar küçüldükçe sorgu başına bakılan aday sayısı azalır, ama gerçek bir komşunun bir bitte bile farklı tarafa düşüp kaçırılma olasılığı artar.
- **Tablo sayısı (L):** Her biri kendi rastgele hiperdüzlemlerini kullanan L ayrı tablo kurulur. Sorguda bütün tablolardaki kovaların birleşimine bakılır. Bir komşu bir tabloda kaçsa bile bir başkasında yakalanabilir. Tablo sayısı arttıkça duyarlılık artar, ama bellek ve aday sayısı da artar.

### Kod

Aşağıdaki kod 32 boyutlu 10.000 vektörlük bir koleksiyon üretiyor. Vektörler tamamen rastgele değil: 100 rastgele merkezin çevresine gürültü eklenerek üretildi, böylece gerçek verilerdeki gibi birbirine benzeyen gruplar oluşuyor. Sorgular da koleksiyondaki vektörlerin biraz değiştirilmiş kopyaları. Sonra farklı ayarlarla LSH kuruluyor ve her ayar için kesin aramayla karşılaştırma yapılıyor.

```python
import heapq
import math
import random
from collections import defaultdict

rastgele = random.Random(7)
N, d, merkez_sayisi = 10_000, 32, 100


def normallestir(v):
    uzunluk = math.sqrt(sum(x * x for x in v))
    return [x / uzunluk for x in v]


def nokta(a, b):
    return sum(x * y for x, y in zip(a, b))


merkezler = [[rastgele.gauss(0, 1) for _ in range(d)] for _ in range(merkez_sayisi)]
veritabani = []
for _ in range(N):
    m = rastgele.choice(merkezler)
    veritabani.append(normallestir([x + rastgele.gauss(0, 0.6) for x in m]))

sorgular = []
for _ in range(50):
    v = rastgele.choice(veritabani)
    sorgular.append(normallestir([x + rastgele.gauss(0, 0.1) for x in v]))


def kesin_k(sorgu, k):
    return {i for _, i in heapq.nlargest(k, ((nokta(sorgu, v), i) for i, v in enumerate(veritabani)))}


def hiperduzlemler(bit_sayisi):
    return [[rastgele.gauss(0, 1) for _ in range(d)] for _ in range(bit_sayisi)]


def imza(v, duzlemler):
    kod = 0
    for duzlem in duzlemler:
        kod = (kod << 1) | (nokta(v, duzlem) >= 0)
    return kod


def lsh_kur(bit_sayisi, tablo_sayisi):
    tablolar = []
    for _ in range(tablo_sayisi):
        duzlemler = hiperduzlemler(bit_sayisi)
        kovalar = defaultdict(list)
        for i, v in enumerate(veritabani):
            kovalar[imza(v, duzlemler)].append(i)
        tablolar.append((duzlemler, kovalar))
    return tablolar


def lsh_ara(sorgu, tablolar, k):
    adaylar = set()
    for duzlemler, kovalar in tablolar:
        adaylar.update(kovalar.get(imza(sorgu, duzlemler), []))
    en_iyiler = heapq.nlargest(k, ((nokta(sorgu, veritabani[i]), i) for i in adaylar))
    return {i for _, i in en_iyiler}, len(adaylar)


k = 10
dogrular = [kesin_k(s, k) for s in sorgular]
print("bit  tablo  aday(ort)  hesap oranı  recall@10")
for bit_sayisi, tablo_sayisi in [(10, 1), (8, 1), (8, 4), (8, 16), (6, 16), (4, 16)]:
    tablolar = lsh_kur(bit_sayisi, tablo_sayisi)
    toplam_aday = 0
    toplam_isabet = 0
    for sorgu, dogru in zip(sorgular, dogrular):
        bulunan, aday = lsh_ara(sorgu, tablolar, k)
        toplam_aday += aday
        toplam_isabet += len(bulunan & dogru)
    ort_aday = toplam_aday / len(sorgular)
    print(f"{bit_sayisi:>3}  {tablo_sayisi:>5}  {ort_aday:>9.0f}  {ort_aday / N:>10.1%}  {toplam_isabet / (k * len(sorgular)):>9.2f}")
```

```text
bit  tablo  aday(ort)  hesap oranı  recall@10
 10      1         24        0.2%       0.10
  8      1         71        0.7%       0.15
  8      4        254        2.5%       0.45
  8     16        824        8.2%       0.87
  6     16       2585       25.9%       0.99
  4     16       6434       64.3%       1.00
```

Kodu parça parça okuyalım:

- `imza` bir vektörü bit bit kodlar. Her hiperdüzlem için nokta çarpımının işaretine bakar; `>= 0` ifadesi `True` ya da `False` verir ve Python bunları 1 ve 0 olarak kullanır. `kod << 1` var olan bitleri bir basamak sola kaydırır, `| (...)` yeni biti sağa ekler. 8 hiperdüzlem için sonuç 0 ile 255 arasında bir tamsayıdır.
- `lsh_kur` her tablo için yeni rastgele hiperdüzlemler üretir ve her vektörün kimliğini imzasının kovasına ekler. `defaultdict(list)`, ilk kez görülen bir kova için kendiliğinden boş liste açar. Bu kurulum bir kez yapılır; indeksin kendisi budur.
- `lsh_ara` sorgunun her tablodaki imzasını hesaplar ve o kovalardaki kimlikleri bir kümede toplar. Sonra yalnızca bu adaylar için gerçek benzerliği hesaplar ve en iyi k'yı seçer. Adaylar arasındaki sıralama kesindir; yaklaşıklık, hangi vektörlerin aday olacağı kararındadır.
- `kesin_k` her sorgu için temel gerçeği, yani gerçek en yakın 10 vektörü kaba kuvvetle bulur. Duyarlılık bu kümeyle kesişime bakılarak hesaplanır.

### Sonuçları okumak

Tablonun her satırı bir ayardır. "hesap oranı", sorgu başına tam karşılaştırma yapılan vektörlerin koleksiyona oranıdır; kesin arama için bu oran her zaman %100'dür.

- **10 bit, 1 tablo:** Ortalama yalnızca 24 aday, yani koleksiyonun %0,2'si. Çok hızlı, ama gerçek komşuların yalnızca %10'u bulunuyor. Kovalar o kadar küçük ki gerçek komşuların çoğu komşu kovalara düşmüş.
- **8 bit, 1 → 4 → 16 tablo:** Tablo sayısı arttıkça duyarlılık 0,15'ten 0,45'e, oradan 0,87'ye çıkıyor. Aday sayısı da artıyor ama hala koleksiyonun %8,2'si.
- **6 bit, 16 tablo:** Kovalar büyüdü. Koleksiyonun dörtte birine bakarak 0,99 duyarlılık elde ediliyor.
- **4 bit, 16 tablo:** Duyarlılık tam 1,00, ama koleksiyonun %64'üne bakılıyor. Kesin aramadan çok farklı değil; üstelik imza hesapları da eklendi.

Bu tablo yaklaşık aramanın özüdür: aynı yöntem, ayarına göre "çok hızlı ama çok kaçıran" bir uçtan "neredeyse kesin ama yavaş" bir uca kadar uzanır. Tasarımcının işi, ihtiyaca uygun noktayı seçmektir.

Bir maliyeti de unutmamak gerekir: imza hesabı. 8 bit ve 16 tabloda her sorgu için 8 × 16 = 128 hiperdüzlemle nokta çarpımı yapılır. 824 adaya ek olarak bu 128 hesap, toplamda yine kesin aramanın 10.000 hesabının çok altındadır. Ama bit ve tablo sayısını çok büyütürseniz bu ek iş de büyür.

::: warning Rastgele veriyle yapılan denemeler gerçek veriyi temsil etmez
Bu denemedeki sayılar yapay, kümelenmiş verilere aittir ve yalnızca eğilimi gösterir. Gerçek gömme vektörlerinin dağılımı farklıdır ve aynı ayarlar başka duyarlılıklar verir. Bir yöntemi ya da ayarı seçmeden önce, kendi vektörlerinizden ve gerçeğe yakın sorgulardan oluşan bir örnekle, kesin aramaya karşı ölçün.
:::

::: tip Akılda tutun
Yaklaşık aramada iki adım vardır: aday seçmek (ucuz ve yaklaşık) ve adayları sıralamak (kesin). Duyarlılığı, gerçek komşuların aday kümesine girip girmediği belirler.
:::

## ANN-Benchmarks

Farklı yöntemleri aynı koşullarda karşılaştırmak zordur: her kütüphane farklı bir dilde yazılmıştır, farklı parametreleri vardır ve yazarları kendi yöntemlerini en iyi ayarla göstermeye eğilimlidir. ANN-Benchmarks bu sorun için geliştirilmiş açık bir karşılaştırma aracıdır. Martin Aumüller, Erik Bernhardsson ve Alexander Faithfull'un 2018'de arXiv'de yayımladığı makale, SISAP 2017 konferansındaki bildirinin tam sürümüdür.

Araç, algoritmaları ortak veri kümeleri üzerinde standart bir arayüzle çalıştırır ve her algoritmanın birçok parametre ayarını kendiliğinden dener. Sonuçlar, yukarıdaki tablonun büyük ölçekli bir karşılığıdır: her ayar bir nokta, x ekseninde duyarlılık, y ekseninde saniyedeki sorgu sayısı. Sitesindeki grafikler k = 10 için çizilir ve veri kümelerinin adları boyutu ve ölçüyü söyler: `glove-100-angular` (100 boyut, açısal uzaklık), `sift-128-euclidean` (128 boyut, Öklid uzaklığı) gibi. Makalenin dikkat çeken bulgularından biri, birbirinden çok farklı yaklaşımların benzer kalite-hız dengeleri verebildiğidir.

Bu tür karşılaştırmaları okurken birkaç noktaya dikkat edin. Ölçümler tek bir makinede, bellekte ve belli veri kümeleriyle yapılır; sizin donanımınız, veri boyutunuz ve filtreleriniz farklıdır. Ayrıca indeks kurma süresi ve bellek kullanımı da bir maliyettir ve yalnızca QPS-duyarlılık grafiğine bakınca görünmez.

## Bir yöntem seçerken sorulacak sorular

Hangi yöntemin size uygun olduğunu şu sorular belirler:

- **Koleksiyon ne kadar büyük?** Küçükse kesin arama yeterli olabilir. Yaklaşık arama ancak kesin aramanın gecikmesi hedefinizi aştığında gerekir.
- **Bellek bütçesi nedir?** Grafik tabanlı indeksler vektörlerin yanında komşuluk bağlantılarını da saklar. Bellek darsa nicemleme ya da kümeleme ile nicemleme birleşimi düşünülür.
- **Koleksiyon ne sıklıkla değişiyor?** Bazı indeksler yeni vektör eklemeyi kolayca kaldırır, bazılarının zaman zaman yeniden kurulması ya da eğitilmesi gerekir.
- **Ne kadar duyarlılık gerekiyor?** Sonuçlar bir yeniden sıralama (**reranking**) adımına gidecekse, ilk aşamada biraz daha düşük duyarlılık kabul edilebilir; ilk aşamada daha geniş bir aday listesi toplamak da kaçırılan komşuları azaltır. Bu iki aşamalı düzen [Yeniden sıralama](./reranking) konusunda anlatılır.
- **Filtreler var mı?** Üst veriye göre süzme, yaklaşık indekslerin davranışını değiştirebilir. Ayrıntılar [Üst veri filtreleme](./metadata-filtering) konusundadır.

Pratikte çoğu ekip yöntemi sıfırdan yazmaz; bir vektör veritabanı ya da FAISS gibi bir kütüphane kullanır ve onun sunduğu indeks türleri arasından seçer. Bu araçlar [Vektör veritabanları](./vector-databases) ve [FAISS](./faiss) konularında anlatılır.

## Tuzaklar

::: warning Duyarlılığı hiç ölçmemek
Yaklaşık bir indeks hata vermez; yalnızca bazı sonuçları sessizce kaçırır. Kullanıcılar bunu "arama bazen tuhaf sonuçlar veriyor" diye fark eder. Her indeks ayarı değişikliğinden sonra, kesin aramayla hazırlanmış bir temel gerçek kümesine karşı recall@k'yı ölçün ve bir eşiğin altına düşerse uyarı verin.
:::

::: warning Varsayılan ayarlarla yetinmek
Kütüphanelerin varsayılan parametreleri genel bir orta noktadır, sizin verinize göre seçilmemiştir. Varsayılan ayar ya gereksiz yere yavaş ya da beklediğinizden çok kaçıran bir indeks verebilir. Birkaç farklı ayarı kendi verinizde deneyip duyarlılık-gecikme eğrisini çıkarın.
:::

::: warning Koleksiyon büyüdükçe duyarlılığın değişmesi
Bir ayar 100.000 vektörde 0,95 duyarlılık verirken 10 milyon vektörde daha düşük bir duyarlılık verebilir; kovalar, kümeler ya da grafik yapısı veriyle birlikte değişir. Duyarlılığı yalnızca kurulumda değil, koleksiyon büyüdükçe düzenli aralıklarla yeniden ölçün.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Yaklaşık en yakın komşu araması | Approximate nearest neighbor (ANN) | Bazı komşuları kaçırma pahasına koleksiyonun yalnızca bir kısmına bakan arama. |
| Duyarlılık | Recall | Gerçek en yakın komşuların ne kadarının bulunduğu. |
| recall@k | recall@k | Yaklaşık sonuçların gerçek en yakın k içindeki payı. |
| Saniyedeki sorgu sayısı | Queries per second (QPS) | Bir sistemin saniyede karşıladığı sorgu sayısı. |
| Boyutun laneti | Curse of dimensionality | Boyut arttıkça uzayı bölen yapıların etkisini yitirmesi gibi olguların genel adı. |
| k-d ağacı | k-d tree | Uzayı her adımda bir boyuta göre ikiye bölen arama ağacı. |
| Konuma duyarlı karma | Locality-sensitive hashing (LSH) | Yakın vektörleri büyük olasılıkla aynı kovaya düşüren karma yöntemi. |
| Hiperdüzlem | Hyperplane | Yüksek boyutlu uzayı ikiye bölen düz yüzey. |
| İmza | Signature | Bir vektörün hiperdüzlemlere göre konumunu özetleyen bit dizisi. |
| Kova | Bucket | Aynı imzayı alan vektörlerin toplandığı grup. |
| Temel gerçek | Ground truth | Kesin aramayla bulunan doğru komşular. |

## Özet

::: tip Özet
- Kesin arama sorgu başına N × d iş yapar; yüksek boyutta k-d ağacı gibi yapılar da kaba kuvvete yaklaşır. Hız için kesinlikten vazgeçmek gerekir.
- Yaklaşık arama bir eğriyle değerlendirilir: her ayar için recall@k ve hız. recall@k, yaklaşık sonuçların gerçek en yakın k içindeki payıdır.
- Beş büyük aile vardır: grafik ([HNSW](./hnsw)), kümeleme ([IVF](./ivf)), karma (LSH), nicemleme ([Çarpım nicemleme](./product-quantization)) ve ağaç. Gerçek sistemler bunları birleştirir ([IVF-PQ](./ivf-pq)).
- Rastgele hiperdüzlemli LSH denemesinde, aynı yöntem ayarına göre %0,2 aday ve 0,10 duyarlılıktan %25,9 aday ve 0,99 duyarlılığa kadar uzandı.
- ANN-Benchmarks yöntemleri ortak veri kümelerinde duyarlılık-QPS eğrileriyle karşılaştırır; sonuçlarını kendi donanımınızda ve verinizde doğrulayın.
- Yaklaşık indeks hata vermeden kaçırır: duyarlılığı kesin aramaya karşı düzenli olarak ölçün.
:::

## Kaynaklar

- [Aumüller, Bernhardsson ve Faithfull (2018): ANN-Benchmarks: A Benchmarking Tool for Approximate Nearest Neighbor Algorithms (arXiv)](https://arxiv.org/abs/1807.05614)
- [ANN-Benchmarks sitesi](https://ann-benchmarks.com/)
- [Wikipedia: Locality-sensitive hashing](https://en.wikipedia.org/wiki/Locality-sensitive_hashing)
- [Wikipedia: k-d tree](https://en.wikipedia.org/wiki/K-d_tree)
- [Wikipedia: Nearest neighbor search](https://en.wikipedia.org/wiki/Nearest_neighbor_search)
- [Douze ve arkadaşları (2024): The Faiss library (arXiv)](https://arxiv.org/abs/2401.08281)
