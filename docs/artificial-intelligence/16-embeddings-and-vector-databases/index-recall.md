---
title: İndeks duyarlılığı (Index Recall)
description: Yaklaşık arama indekslerinde duyarlılık@k'nın tanımı ve elle hesabı, bilgi getirmedeki duyarlılıktan ve PQ makalesindeki recall@R'den farkı, Python ile hesaplama, eşit uzaklıklar ve ANN-Benchmarks'ın eşik yöntemi, kesin aramayla temel gerçek oluşturmak, hedef seçmek, sorgu başına dağılım ve hata payı, veri büyüdükçe duyarlılığın düşmesi ve tuzaklar.
---

# İndeks duyarlılığı (Index Recall)

Yaklaşık bir indeks hızlıdır, ama bazı gerçek komşuları kaçırır. Ne kadarını kaçırdığını bilmeden onu ayarlayamaz, başka bir indeksle karşılaştıramaz ve zamanla bozulup bozulmadığını fark edemezsiniz. Duyarlılık bu soruyu cevaplayan ölçüdür. Bu sayfada onu elle ve Python ile hesaplayacak, sık karıştırılan anlamlarını ayıracak ve doğru ölçmenin inceliklerini göreceksiniz.

::: info Bu konuda
- duyarlılık@k'nın tanımı ve elle hesabı
- Aynı sözcüğün üç anlamı: ANN, bilgi getirme ve recall@R
- Python ile hesaplama ve eşit uzaklıklar
- Temel gerçeği kesin aramayla oluşturmak
- Hedef seçmek
- Sorgu başına dağılım ve hata payı
- Veri büyüdükçe duyarlılık kayması, tuzaklar
:::

## duyarlılık@k nedir?

Bir sorgu için iki liste düşünün:

- **Gerçek liste:** Kesin aramanın bulduğu, sorguya gerçekten en yakın k vektör. Bu listeye temel gerçek (**ground truth**) denir. Nasıl bulunduğu [Kesin en yakın komşu araması](./exact-nearest-neighbor-search) konusundadır.
- **Bulunan liste:** Yaklaşık indeksin aynı sorgu için döndürdüğü k vektör.

duyarlılık@k (**recall@k**), gerçek listedeki vektörlerin kaçının bulunan listede de yer aldığının oranıdır:

```text
duyarlılık@k = |gerçek ∩ bulunan| / k
```

`∩` iki kümenin kesişimidir, yani ikisinde de bulunan elemanlar. `| |` ise bir kümenin eleman sayısıdır.

Elle bir örnek: k = 5 olsun. Kesin arama 3, 7, 1, 9, 4 numaralı vektörleri, indeks ise 3, 1, 8, 9, 2 numaralı vektörleri döndürsün. İki listede ortak olanlar 3, 1 ve 9'dur. duyarlılık@5 = 3 / 5 = 0,6.

<VecIndexRecallSetsDiagram />

İki ayrıntıya dikkat edin. Birincisi, sıra önemli değildir: 1 numaralı vektör gerçek listede üçüncü, bulunan listede ikinci sırada; yine de sayılır. Sıranın da önemli olduğu ölçüler vardır, ama ANN indekslerinde en çok bu basit oran kullanılır. İkincisi, indeks tam k sonuç döndürdüğünde, bulunanların ne kadarının doğru olduğu (kesinlik, **precision**) da aynı sayıya eşittir: 3 / 5.

Bir indeksin duyarlılığı tek bir sorgudan değil, birçok sorgunun ortalamasından hesaplanır. 1.000 sorguda ortalama duyarlılık@10 = 0,95 demek, gerçek 10 komşunun ortalama 9,5'inin bulunduğu demektir.

::: tip Akılda tutun
duyarlılık@k, kesin aramanın bulduğu k komşudan kaçının indeksin ilk k sonucunda da bulunduğudur. Sıra önemli değildir; sonuç birçok sorgunun ortalamasıdır.
:::

## Aynı sözcük, üç anlam

"Recall" sözcüğü bu bölümde ve kaynaklarda üç farklı anlamda geçer. Karıştırmak, yanlış sonuçlara götürür.

**1. ANN duyarlılığı (bu sayfa).** Yaklaşık indeksin, kesin aramaya göre ne kadar sadık olduğunu ölçer. Ölçü, kesin aramanın sonucudur. Hiçbir insan yargısı gerekmez. Bu ölçü yalnızca indeksi değerlendirir.

**2. Bilgi getirme duyarlılığı.** Bir arama sisteminin, bir soruyla gerçekten ilgili belgelerin ne kadarını bulduğunu ölçer. "İlgili" kararı genellikle insanların etiketlediği bir veri kümesinden gelir. Bu ölçü bütün sistemi değerlendirir: gömme modelini, parçalamayı, indeksi, yeniden sıralamayı. Gömme modellerinin bu tür ölçümleri [Gömme değerlendirme](./embedding-evaluation) konusundadır.

İkisi bağımsızdır. ANN duyarlılığı 1,0 olan bir indeks, kesin aramanın bulduğu her şeyi bulur; ama gömme modeli kötüyse kesin arama da ilgisiz belgeler bulur. Tersine, ANN duyarlılığı 0,9 olan bir indeksin kaçırdığı komşular, zaten ilgisiz belgeler olabilir. ANN duyarlılığı, sistemin kalitesinin üst sınırını değil, indeksin kesin aramaya ne kadar yaklaştığını söyler.

**3. recall@R (çarpım nicemleme makalesi).** Jégou, Douze ve Schmid'in 2011 makalesi, "recall@R" adıyla başka bir şey ölçer: gerçek en yakın komşunun (yalnızca bir komşu) ilk R sonuçta yer aldığı sorguların oranı. Örneğin recall@100 = 0,9, sorguların %90'ında gerçek en yakın komşunun ilk 100 sonuçta olduğu demektir. Makaleye göre bu ölçü, R vektörlük kısa bir listenin sonradan gerçek uzaklıklarla kontrol edildiği senaryoyu yansıtır. Bir makalede "recall@100 = 0,9" gördüğünüzde hangi tanımın kullanıldığını kontrol edin: duyarlılık@100 = 0,9, gerçek 100 komşunun 90'ının bulunması demektir ve çok daha zor bir hedeftir.

## Python ile duyarlılık

Aşağıdaki iki fonksiyon, ilk ve üçüncü tanımın karşılığıdır. Yukarıdaki elle örneği doğrular:

```python
def duyarlilik_k(bulunanlar, gercekler, k):
    return len(set(bulunanlar[:k]) & set(gercekler[:k])) / k


def ilk_komsu_r_icinde_mi(bulunanlar, gercekler, r):
    return gercekler[0] in bulunanlar[:r]


gercek = [3, 7, 1, 9, 4]
bulunan = [3, 1, 8, 9, 2]
print("duyarlılık@5 :", duyarlilik_k(bulunan, gercek, 5))
print("duyarlılık@1 :", duyarlilik_k(bulunan, gercek, 1))
print("1-NN ilk 2'de:", ilk_komsu_r_icinde_mi(bulunan, gercek, 2))
```

```text
duyarlılık@5 : 0.6
duyarlılık@1 : 1.0
1-NN ilk 2'de: True
```

`set(...) & set(...)` iki kümenin kesişimini verir; `len` eleman sayısını sayar. duyarlılık@1 = 1,0 çıktı, çünkü iki listenin ilk elemanı aynı (3). `ilk_komsu_r_icinde_mi`, gerçek en yakın komşunun (3) bulunan listenin ilk r elemanında olup olmadığına bakar; recall@R, bu değerin sorgular üzerindeki ortalamasıdır.

### Eşit uzaklıklar

Veritabanında aynı vektörün iki kopyası varsa (örneğin aynı belge iki kez eklenmişse), ikisi de sorguya tam olarak aynı uzaklıktadır. Kesin arama bunlardan birini, indeks ötekini döndürebilir. Kimliklere bakarak hesaplanan duyarlılık bunu hata sayar, oysa indeks yanlış bir şey yapmamıştır.

```python
import math

veriler = {0: [0.0, 1.0], 1: [1.0, 0.0], 2: [1.0, 0.0], 3: [2.0, 2.0]}
sorgu = [1.0, 0.1]
uzakliklar = {i: math.dist(sorgu, v) for i, v in veriler.items()}

gercek = sorted(veriler, key=uzakliklar.get)[:1]
bulunan = [2]
print("kesin arama:", gercek, " indeks:", bulunan)
print("kimliğe göre duyarlılık:", len(set(bulunan) & set(gercek)) / 1)

esik = uzakliklar[gercek[-1]] + 1e-3
print("uzaklığa göre duyarlılık:", sum(uzakliklar[i] <= esik for i in bulunan) / 1)
```

```text
kesin arama: [1]  indeks: [2]
kimliğe göre duyarlılık: 0.0
uzaklığa göre duyarlılık: 1.0
```

1 ve 2 numaralı vektörler aynıdır. Kesin arama sıralamada önce geleni (1) seçti, indeks 2'yi döndürdü. Kimliğe göre duyarlılık 0 çıktı. İkinci yöntem kimliklere değil uzaklıklara bakar: bulunan bir sonucun uzaklığı, gerçek k. komşunun uzaklığından (küçük bir pay eklenerek) büyük değilse doğru sayılır. ANN-Benchmarks projesinin kaynak kodu k komşu duyarlılığını tam bu yöntemle hesaplar; pay olarak 0,001 kullanır. Kopya belgelerin çok olduğu koleksiyonlarda bu yöntemi tercih edin.

## Temel gerçeği oluşturmak

Duyarlılığı ölçmek için her test sorgusunun gerçek k komşusu gerekir ve bu, kaba kuvvetle hesaplanır. Maliyeti `sorgu sayısı × vektör sayısı` uzaklık hesabıdır. 1.000 sorgu ve 10 milyon vektör için 10 milyar hesap: büyük ama bir kez yapılan bir iştir ve toplu matris çarpımıyla, GPU'yla ya da işi parçalara bölerek hızlandırılabilir. Kesin arama sayfasındaki düz (**flat**) indeks bu iş için kullanılır.

Temel gerçeği oluştururken üç kurala uyun:

- **Aynı uzaklık ölçüsünü kullanın.** İndeks kosinüs benzerliğiyle arıyorsa temel gerçek de kosinüsle hesaplanmalıdır. Normalleştirilmemiş vektörlerde Öklid uzaklığı ile kosinüs benzerliği farklı sıralamalar verir ([Vektör normalleştirme](./vector-normalization)).
- **Sorguları veritabanının dışından seçin.** Bir sorgu aynı zamanda veritabanında duruyorsa, onun en yakın komşusu kendisidir ve indeks onu hemen her zaman bulur. Duyarlılık gerçekte olduğundan yüksek çıkar.
- **Veri değişince yeniden hesaplayın.** Koleksiyona yeni vektörler eklendiğinde bazıları eski sorguların yeni gerçek komşuları olur. Eski temel gerçekle ölçülen duyarlılık anlamsızlaşır.

::: warning Temel gerçek eskir
Temel gerçeği bir kez hesaplayıp aylarca kullanmak yaygın bir hatadır. Koleksiyon değiştikçe gerçek komşular değişir. Eski listeyle ölçülen bir indeks, yeni eklenen komşuları bulduğu için "hata yapmış" görünebilir ya da tersine, eski listedeki silinmiş vektörleri bulamadığı için cezalandırılabilir. Her ölçümde temel gerçeği koleksiyonun o anki haliyle yeniden hesaplayın.
:::

## Hedef seçmek

Kaç duyarlılık yeterlidir? Evrensel bir cevap yoktur; hedef, indeksin sonuçlarını kullanan sonraki adıma bağlıdır.

- **Sonuçları doğrudan kullanıcıya gösteriyorsanız** (örneğin "benzer ürünler"), kaçan bir komşu çoğu zaman fark edilmez; daha düşük bir hedef ve daha hızlı arama mantıklı olabilir.
- **Sonuçları bir yeniden sıralayıcıya veriyorsanız** ([Yeniden sıralama](./reranking)), önemli olan, yeniden sıralayıcıya verilen aday listesinin gerçek komşuları içermesidir. Örneğin 100 aday toplayıp yeniden sıralayıcıyla 10'a indiriyorsanız, ölçmeniz gereken duyarlılık@100'dür.
- **Sonuçları bir LLM'e bağlam olarak veriyorsanız** (bkz. [RAG bölümü](../17-retrieval-augmented-generation/)), kaçan bir belge yanlış ya da eksik bir cevaba yol açabilir.

Hedefi tahminle değil, ölçerek koymanın bir yolu şudur: indeksin duyarlılığını birkaç farklı ayarla değiştirip, uygulamanın asıl kalite ölçüsünü (kullanıcı tıklamaları, cevap doğruluğu, insan değerlendirmesi) her ayarda ölçmek. Asıl ölçü belirli bir duyarlılığın üstünde artık iyileşmiyorsa, o nokta iyi bir hedeftir. Ayarların nasıl taranacağı [İndeks iyileştirme](./index-optimization) konusundadır.

::: tip Akılda tutun
Duyarlılık hedefini, sonuçları kullanan sonraki adım belirler. Yeniden sıralayıcıya 100 aday veriyorsanız duyarlılık@100'ü ölçün.
:::

## Ortalamanın arkası: dağılım ve hata payı

Ortalama duyarlılık tek başına yanıltıcı olabilir. Ortalama 0,95 iken sorguların çoğu 1,0, birkaçı 0,3 olabilir. Bu birkaç sorgu rastgele değilse (örneğin hep az temsil edilen bir dilde ya da konuda), belirli kullanıcılar sürekli kötü sonuç alır. Bu yüzden ortalamanın yanında en kötü sorgulara ve belirli bir eşiğin altında kalan sorgu sayısına da bakın.

Ortalama ölçümün bir de hata payı vardır. 100 sorguyla ölçülen 0,943 ile 0,948 arasındaki fark gerçek bir fark mıdır, yoksa sorguların şansı mı? Kabaca bir cevap için standart hatayı kullanabilirsiniz: sorgu başına duyarlılıkların standart sapması, sorgu sayısının kareköküne bölünür. Ortalamanın yaklaşık ± 2 standart hata aralığı, gerçek değerin büyük olasılıkla bulunduğu aralıktır. Standart sapma, değerlerin ortalamadan ne kadar saçıldığını ölçer; Python'da `statistics.stdev` ile hesaplanır.

## Veri büyüyünce duyarlılık düşer

Ayarları sabit bir indeks, koleksiyon büyüdükçe genellikle daha düşük duyarlılık verir. Graf tabanlı bir indekste aynı ef, daha büyük bir çizgede daha küçük bir bölgeyi dolaşmak demektir. IVF'de liste boyları ve sınır durumları değişir.

Aşağıdaki kod bunu ölçer. [HNSW indeksi](./hnsw) sayfasındaki tek katmanlı çizgenin sadeleştirilmiş bir halini kurar, 8 boyutlu rastgele vektörleri 1.000'den 16.000'e kadar ekler ve her aşamada aynı 100 sorguyu sabit `ef = 10` ile arar. Ortalamanın yanında hata payını, en kötü sorguyu ve 0,8'in altında kalan sorgu sayısını da yazar. Gerçek gömme vektörleri yüzlerce boyutludur; burada küçük boyut, kodun hızlı çalışması içindir.

```python
import heapq
import math
import random
import statistics

random.seed(8)
BOYUT = 8
M = 8
noktalar = []
komsular = []


def ara(sorgu, ef):
    d = math.dist(sorgu, noktalar[0])
    ziyaret = {0}
    adaylar, en_iyiler = [(d, 0)], [(-d, 0)]
    while adaylar:
        d, i = heapq.heappop(adaylar)
        if d > -en_iyiler[0][0]:
            break
        for j in komsular[i]:
            if j not in ziyaret:
                ziyaret.add(j)
                dj = math.dist(sorgu, noktalar[j])
                if len(en_iyiler) < ef or dj < -en_iyiler[0][0]:
                    heapq.heappush(adaylar, (dj, j))
                    heapq.heappush(en_iyiler, (-dj, j))
                    if len(en_iyiler) > ef:
                        heapq.heappop(en_iyiler)
    return [i for _, i in sorted((-d, i) for d, i in en_iyiler)]


def ekle(v):
    noktalar.append(v)
    komsular.append([])
    i = len(noktalar) - 1
    if i == 0:
        return
    for j in ara(v, 40)[:M]:
        komsular[i].append(j)
        komsular[j].append(i)
        if len(komsular[j]) > 2 * M:
            komsular[j].sort(key=lambda k: math.dist(noktalar[j], noktalar[k]))
            del komsular[j][2 * M:]


sorgular = [[random.random() for _ in range(BOYUT)] for _ in range(100)]
for hedef in [1000, 2000, 4000, 8000, 16000]:
    while len(noktalar) < hedef:
        ekle([random.random() for _ in range(BOYUT)])
    sorgu_basina = []
    for s in sorgular:
        gercek = heapq.nsmallest(10, range(len(noktalar)), key=lambda i: math.dist(s, noktalar[i]))
        sorgu_basina.append(len(set(ara(s, 10)[:10]) & set(gercek)) / 10)
    ortalama = statistics.mean(sorgu_basina)
    hata_payi = 2 * statistics.stdev(sorgu_basina) / math.sqrt(len(sorgu_basina))
    print(f"{len(noktalar):>6} vektör: ortalama {ortalama:.3f} ± {hata_payi:.3f}, "
          f"en kötü {min(sorgu_basina):.1f}, 0.8 altında {sum(r < 0.8 for r in sorgu_basina)} sorgu")
```

```text
  1000 vektör: ortalama 0.952 ± 0.016, en kötü 0.7, 0.8 altında 3 sorgu
  2000 vektör: ortalama 0.943 ± 0.020, en kötü 0.5, 0.8 altında 4 sorgu
  4000 vektör: ortalama 0.948 ± 0.018, en kötü 0.6, 0.8 altında 5 sorgu
  8000 vektör: ortalama 0.930 ± 0.021, en kötü 0.5, 0.8 altında 7 sorgu
 16000 vektör: ortalama 0.901 ± 0.022, en kötü 0.4, 0.8 altında 8 sorgu
```

`ara` ve `ekle`, HNSW sayfasındaki `katmanda_ara` ve `bagla`'nın kısaltılmış halleridir; burada uzaklık sayımına gerek olmadığı için doğrudan `math.dist` kullanılıyor. `heapq.nsmallest`, bütün listeyi sıralamadan en küçük 10 elemanı bulur; temel gerçek her aşamada koleksiyonun o anki haliyle yeniden hesaplanıyor.

Sonuçları okuyalım:

- **Ortalama düşüyor.** 1.000 vektörde 0,952 olan duyarlılık, 16.000 vektörde 0,901'e indi. Hiçbir ayar değişmedi; yalnızca veri büyüdü.
- **Her fark anlamlı değil.** 2.000'deki 0,943 ile 4.000'deki 0,948 arasındaki fark, ± 0,02'lik hata paylarının içinde kalıyor: bu, gerçek bir iyileşme değil, sorguların şansıdır. 1.000 ile 16.000 arasındaki fark ise payların çok dışında.
- **Kötü sorgular çoğalıyor.** En kötü sorgu 0,7'den 0,4'e indi; 0,8'in altında kalan sorgu sayısı 3'ten 8'e çıktı. Ortalamadaki %5'lik düşüş, bazı kullanıcılar için çok daha büyük bir düşüş demek.

<VecIndexRecallDriftDiagram />

Bu yüzden duyarlılığı bir kez ölçüp unutmayın. Sabit bir sorgu kümesini düzenli aralıklarla, temel gerçeği yeniden hesaplayarak çalıştırın. Duyarlılık hedefin altına inmeye başlarsa sorgu ayarını (ef, nprobe) artırın ya da indeksi yeniden kurun.

::: warning Duyarlılık sessizce düşer
Bir indeksin duyarlılığı düştüğünde hiçbir hata mesajı çıkmaz: arama yine k sonuç döndürür, sadece bazıları gerçek komşular değildir. Kullanıcılar bunu çoğu zaman fark etmez ya da "arama kötüleşti" diye belirsiz bir şikayet olarak bildirir. Duyarlılığı bir izleme ölçüsü olarak kaydedin ve bir alt sınır için uyarı kurun.
:::

## Tuzaklar

::: warning Sorguları veritabanından seçmek
Test sorgularını koleksiyonun içinden rastgele seçerseniz, her sorgunun en yakın komşusu kendisidir ve uzaklığı sıfırdır. İndeks bu komşuyu hemen her zaman bulur ve duyarlılık iyimser çıkar. Sorguları koleksiyonun dışından, tercihen gerçek kullanıcı sorgularından seçin; koleksiyondan seçmek zorundaysanız sorgunun kendisini sonuçlardan çıkarın.
:::

::: warning Filtreli aramada duyarlılık ayrıca ölçülmeli
Bir üst veri filtresi ("yalnızca Türkçe belgeler") eklendiğinde, temel gerçek de filtreyle hesaplanmalıdır: filtreyi geçen vektörler arasında kesin arama. Filtresiz ölçülen duyarlılık, filtreli aramalar için bir şey söylemez. Ayrıntılar [Üst veri filtreleme](./metadata-filtering) konusundadır.
:::

::: warning Farklı k değerlerini karşılaştırmak
duyarlılık@10 ile duyarlılık@100 aynı indekste farklı çıkar. İki indeksi ya da iki ayarı karşılaştırırken aynı k'yı, aynı sorgu kümesini ve aynı tanımı kullanın; bir kıyaslama tablosundaki sayıyı kendi ölçümünüzle karşılaştırmadan önce bunların aynı olup olmadığını kontrol edin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Duyarlılık@k | Recall@k | Gerçek k komşudan indeksin ilk k sonucunda bulunanların oranı. |
| Kesinlik | Precision | Bulunan sonuçların doğru olanlarının oranı. |
| Temel gerçek | Ground truth | Kesin aramayla bulunan gerçek en yakın komşular. |
| recall@R | Recall@R | Gerçek en yakın komşunun ilk R sonuçta olduğu sorguların oranı (Jégou ve arkadaşları, 2011). |
| Kesişim | Intersection | İki kümede de bulunan elemanlar. |
| Standart sapma | Standard deviation | Değerlerin ortalamadan ne kadar saçıldığının ölçüsü. |
| Standart hata | Standard error | Ortalamanın belirsizliği; standart sapma / √(örnek sayısı). |

## Özet

::: tip Özet
- duyarlılık@k = |gerçek ∩ bulunan| / k. Temel gerçek kesin aramadan gelir; sıra önemli değildir; sonuç birçok sorgunun ortalamasıdır.
- ANN duyarlılığı indeksin kesin aramaya sadakatini ölçer; bilgi getirme duyarlılığı ise insanların "ilgili" dediği belgelerin bulunma oranıdır. PQ makalesindeki recall@R, gerçek en yakın komşunun ilk R sonuçta olduğu sorguların oranıdır.
- Eşit uzaklıklarda kimliğe göre hesap yanıltır; ANN-Benchmarks uzaklık eşiğine göre (0,001 payla) sayar.
- Temel gerçek aynı uzaklık ölçüsüyle, koleksiyon dışındaki sorgularla ve koleksiyonun güncel haliyle hesaplanmalıdır.
- Hedefi sonraki adım belirler: yeniden sıralayıcıya 100 aday veriliyorsa duyarlılık@100 ölçülür.
- Ortalamanın yanında en kötü sorgulara ve hata payına bakın. Python deneyinde sabit ef ile veri 1.000'den 16.000'e büyüyünce ortalama 0,952'den 0,901'e, en kötü sorgu 0,7'den 0,4'e düştü.
:::

## Kaynaklar

- [Jégou, Douze ve Schmid (2011): Product Quantization for Nearest Neighbor Search (IEEE TPAMI, PDF kopyası)](https://jatin7gupta.github.io/Product-Quantization/PQ%20NN.pdf)
- [Aumüller, Bernhardsson ve Faithfull (2018): ANN-Benchmarks: A Benchmarking Tool for Approximate Nearest Neighbor Algorithms (arXiv)](https://arxiv.org/abs/1807.05614)
- [ANN-Benchmarks kaynak kodu: ann_benchmarks/plotting/metrics.py](https://github.com/erikbern/ann-benchmarks/blob/main/ann_benchmarks/plotting/metrics.py)
- [Python belgeleri: statistics](https://docs.python.org/3/library/statistics.html)
