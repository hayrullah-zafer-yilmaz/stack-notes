---
title: İndeks gecikmesi (Index Latency)
description: Vektör aramasında gecikmeyi ölçmek; ortalama ile yüzdelik dilimler (p50, p95, p99) ve statistics.quantiles, kuyruk gecikmesi ve paralel çağrılar, gecikme ile verim farkı, toplu sorgular, soğuk ve ılık önbellek, bir sohbet uygulamasında gecikme bütçesi, ANN-Benchmarks tarzı duyarlılık–verim eğrileri ve zaman ölçümlerinin donanıma bağlılığı.
---

# İndeks gecikmesi (Index Latency)

Bir vektör araması "ortalama 5 ms sürüyor" demek, kullanıcının ne yaşadığını anlatmaya yetmez. Bazı istekler 50 ms sürebilir, ilk sorgular sonrakilerden yavaş olabilir ve sistem yük altındayken bambaşka davranabilir. Bu sayfada gecikmeyi doğru ölçmeyi, yüzdelik dilimleri okumayı, gecikme ile verim arasındaki farkı ve bir uygulamada aramaya ne kadar süre ayırabileceğinizi göreceksiniz.

::: info Bu konuda
- Gecikme nedir, nasıl ölçülür?
- Ortalama yerine yüzdelik dilimler: p50, p95, p99
- Kuyruk gecikmesi ve paralel çağrılar
- Gecikme ile verim, toplu sorgular
- Soğuk ve ılık önbellek
- Gecikme bütçesi: bir sohbet cevabında arama
- Duyarlılık–verim eğrileri ve donanım uyarısı
:::

## Gecikme nedir?

Gecikme (**latency**), bir isteğin gönderilmesinden cevabın gelmesine kadar geçen süredir. Vektör aramasında bu süre birkaç parçadan oluşur: sorgunun gömme vektörüne çevrilmesi (çoğu zaman ayrı bir model çağrısı), indeksteki arama, varsa üst veri filtresi, varsa yeniden skorlama ve ağ üzerinden gidip gelme. Bu sayfa çoğunlukla indeksteki arama adımına odaklanıyor, ama kullanıcı hepsinin toplamını yaşar.

Bu bölümün diğer sayfalarında maliyeti saniyeyle değil, uzaklık hesabı sayısıyla ölçtük. Bunun nedeni, sayıların makineden makineye değişmemesidir. Gecikme ise doğası gereği saniyeyle ölçülür ve donanıma, işletim sistemine, kütüphaneye, aynı anda çalışan diğer işlere bağlıdır. Bu sayfadaki zaman ölçümlerini kendi makinenizde çalıştırdığınızda farklı sayılar göreceksiniz; önemli olan sayıların kendisi değil, aralarındaki ilişkilerdir.

## Gecikmeyi ölçmek

Python'da kısa süreleri ölçmek için `time.perf_counter_ns` kullanılır. Python belgelerine göre bu sayaç, kısa süreleri ölçmek için mevcut en yüksek çözünürlüklü saattir; dönen değerin başlangıç noktası tanımsızdır, bu yüzden yalnızca iki çağrı arasındaki fark anlamlıdır. `_ns` sürümü sonucu tam sayı nanosaniye olarak verir ve ondalık sayıların yuvarlama kaybından kaçınır.

Aşağıdaki kod, 8 boyutlu 5.000 vektörde kaba kuvvet aramasının süresini 300 sorgu için tek tek ölçer:

```python
import math
import random
import statistics
import time

random.seed(4)
BOYUT = 8
noktalar = [[random.random() for _ in range(BOYUT)] for _ in range(5000)]
sorgular = [[random.random() for _ in range(BOYUT)] for _ in range(300)]


def kaba_kuvvet(sorgu, k=10):
    return sorted(range(len(noktalar)), key=lambda i: math.dist(sorgu, noktalar[i]))[:k]


def ms_olc(fonksiyon, girdiler):
    sureler = []
    for g in girdiler:
        bas = time.perf_counter_ns()
        fonksiyon(g)
        sureler.append((time.perf_counter_ns() - bas) / 1e6)
    return sureler


sureler = ms_olc(kaba_kuvvet, sorgular)
yuzdelikler = statistics.quantiles(sureler, n=100)
print(f"ortalama {statistics.mean(sureler):.2f} ms")
print(f"p50 {yuzdelikler[49]:.2f} ms  p95 {yuzdelikler[94]:.2f} ms  p99 {yuzdelikler[98]:.2f} ms")
print(f"en yavaş {max(sureler):.2f} ms")
```

Bir çalıştırmanın çıktısı (sizin makinenizde farklı olacaktır):

```text
ortalama 0.85 ms
p50 0.84 ms  p95 0.88 ms  p99 0.92 ms
en yavaş 1.00 ms
```

`ms_olc`, her sorgudan önce ve sonra sayacı okur ve farkı milisaniyeye çevirir (1 ms = 1.000.000 ns). Aynı kodu aynı makinede ikinci kez çalıştırdığımızda ortalama 0,80 ms, p50 0,79 ms çıktı: aynı iş, birkaç yüzde farkla. Bu, zaman ölçümünün doğal gürültüsüdür; tek bir çalıştırmaya göre karar vermeyin.

`statistics.quantiles(sureler, n=100)` süreleri 100 eşit parçaya bölen 99 kesme noktasını döndürür. Python belgelerine göre fonksiyon Python 3.8'de eklendi ve varsayılan yöntemi "exclusive"dir; kesme noktaları iki komşu değer arasında doğrusal olarak ara değerlenir. Listenin 49. elemanı 50. yüzdelik dilimdir (p50), 94. elemanı p95, 98. elemanı p99.

## Ortalama yerine yüzdelik dilimler

p95 = 7,9 ms demek, isteklerin %95'inin 7,9 ms ya da daha kısa sürdüğü, %5'inin daha uzun sürdüğü demektir. p50, ortanca (**median**) olarak da bilinir: isteklerin yarısı ondan hızlı, yarısı ondan yavaştır.

Yüzdelik dilimlerin neden önemli olduğunu bir benzetimle görelim. Aşağıdaki kod gerçek bir arama yapmaz; isteklerin çoğunun birkaç milisaniye sürdüğü, ama %2'sinin (örneğin bir önbellek kaçırma ya da bir duraklama yüzünden) 20 ile 60 ms fazladan beklediği bir sistemi, sabit bir tohumla canlandırır. Bu yüzden çıktısı her makinede aynıdır.

```python
import random
import statistics

random.seed(9)
sureler = []
for _ in range(10_000):
    sure = random.lognormvariate(1.5, 0.3)
    if random.random() < 0.02:
        sure += random.uniform(20, 60)
    sureler.append(sure)

y = statistics.quantiles(sureler, n=100)
print(f"ortalama {statistics.mean(sureler):.1f} ms")
print(f"p50 {y[49]:.1f} ms  p95 {y[94]:.1f} ms  p99 {y[98]:.1f} ms")

for parca_sayisi in [1, 5, 20]:
    olasilik = 1 - 0.99 ** parca_sayisi
    print(f"{parca_sayisi:>2} paralel çağrı: isteklerin %{100 * olasilik:.1f}'i p99'dan yavaş bir parçayı bekler")
```

```text
ortalama 5.6 ms
p50 4.5 ms  p95 7.9 ms  p99 45.7 ms
 1 paralel çağrı: isteklerin %1.0'i p99'dan yavaş bir parçayı bekler
 5 paralel çağrı: isteklerin %4.9'i p99'dan yavaş bir parçayı bekler
20 paralel çağrı: isteklerin %18.2'i p99'dan yavaş bir parçayı bekler
```

`random.lognormvariate`, sağa doğru uzun kuyruklu, hep pozitif bir dağılımdan sayı üretir; gerçek istek süreleri genellikle böyle görünür. Sonuçlara bakalım:

- **Ortalama ve p50 her şey yolunda gibi gösteriyor:** 5,6 ve 4,5 ms.
- **p95 de iyi görünüyor:** 7,9 ms. Yavaş istekler %2 olduğu için %95'in içine girmiyorlar.
- **p99 gerçeği söylüyor:** 45,7 ms. Her yüz istekten biri, ortancanın on katı sürüyor.

<VecLatencyPercentilesDiagram />

Bu %1'in önemli olmasının bir nedeni de paralel çağrılardır. Büyük vektör veritabanları indeksi parçalara bölüp bir sorguyu bütün parçalara aynı anda gönderir ve en yavaş parçanın cevabını bekler ([Dağıtık vektör araması](./distributed-vector-search)). Her parçanın p99'u aşma olasılığı 0,01 ise, n parçadan en az birinin aşma olasılığı `1 − 0,99^n`'dir. Elle hesaplayalım: 5 parça için `0,99^5 ≈ 0,951`, yani isteklerin yaklaşık %4,9'u; 20 parça için `0,99^20 ≈ 0,818`, yani yaklaşık %18,2'si. Tek bir parçanın "nadir" yavaşlığı, bütün sistemin sık yavaşlığına dönüşür.

::: warning Ortalamayla hedef koymayın
"Ortalama gecikme 10 ms'nin altında olsun" gibi bir hedef, isteklerin %1'inin 100 ms sürdüğü bir sistemi de kabul eder. Hedefleri yüzdelik dilimlerle koyun: "p50 10 ms'nin, p99 50 ms'nin altında". Yüzdelik dilim hesaplamak için yeterince ölçüm toplayın; 100 ölçümle hesaplanan bir p99, yalnızca en yavaş bir iki isteğe dayanır.
:::

::: tip Akılda tutun
Kullanıcıların yaşadığı gecikmeyi p50, p95 ve p99 anlatır; ortalama, nadir ama çok yavaş istekleri gizler. Bir isteğin birden çok parçayı beklediği sistemlerde kuyruk gecikmesi daha da önemlidir.
:::

## Gecikme ile verim

Verim (**throughput**), bir sistemin saniyede karşıladığı sorgu sayısıdır (**QPS**, queries per second). Gecikme ile verim ilişkilidir ama aynı şey değildir. Tek bir işlemcide sorgular sırayla işleniyorsa, verim yaklaşık `1 / gecikme`'dir: 2 ms süren sorgulardan saniyede 500 tane. Ama birden çok işlemci çekirdeği, toplu işleme ve kuyruklar bu basit ilişkiyi değiştirir.

Toplu sorgu (**batching**), birden çok sorguyu tek bir çağrıda işlemektir. Her çağrının sabit bir maliyeti vardır: ağ gidiş dönüşü, verinin hazırlanması, bir GPU'ya iş gönderme. Toplu işleme bu sabit maliyeti sorgular arasında paylaştırır ve verimi artırır. Bedeli gecikmedir: bir sorgu, toplu işin dolmasını ve bütün işin bitmesini bekler.

Aşağıdaki kod basit bir model kurar. Her çağrının sabit maliyeti 2 ms, sorgu başına maliyeti 0,25 ms olsun ve sorgular her 0,5 ms'de bir, yani saniyede 2.000 tane gelsin. Sayılar bir örnektir, ölçüm değildir:

```python
SABIT_MS = 2.0
SORGU_BASINA_MS = 0.25
GELIS_ARALIGI_MS = 0.5
gelen_sorgu_sn = 1000 / GELIS_ARALIGI_MS

print("toplu  iş süresi  verim (sorgu/sn)  gecikme   yetişir mi?")
for toplu in [1, 4, 16, 64]:
    is_suresi = SABIT_MS + SORGU_BASINA_MS * toplu
    verim = toplu / is_suresi * 1000
    bekleme = (toplu - 1) / 2 * GELIS_ARALIGI_MS
    yetisir = "evet" if verim >= gelen_sorgu_sn else "hayır"
    print(f"{toplu:>5}  {is_suresi:>6.2f} ms  {verim:>16.0f}  {bekleme + is_suresi:>5.2f} ms  {yetisir}")
```

```text
toplu  iş süresi  verim (sorgu/sn)  gecikme   yetişir mi?
    1    2.25 ms               444   2.25 ms  hayır
    4    3.00 ms              1333   3.75 ms  hayır
   16    6.00 ms              2667   9.75 ms  evet
   64   18.00 ms              3556  33.75 ms  evet
```

Her satırı elle doğrulayabilirsiniz. 16'lık toplu iş `2 + 0,25 × 16 = 6` ms sürer ve 6 ms'de 16 sorgu, saniyede `16 / 6 × 1.000 ≈ 2.667` sorgu eder. Bir sorgu, toplu işin dolmasını ortalama `(16 − 1) / 2 × 0,5 = 3,75` ms bekler; toplam gecikme `3,75 + 6 = 9,75` ms olur.

Tablo bir ikilemi gösteriyor. Tek tek işlemek en düşük gecikmeyi verir (2,25 ms), ama saniyede yalnızca 444 sorgu karşılar. Saniyede 2.000 sorgu gelen bir sistemde kuyruk durmadan uzar ve gecikme sınırsız büyür; tablodaki 2,25 ms, kuyruk olmadığı varsayımıyla hesaplandı ve bu yükte gerçekleşmez. 16'lık toplu işler yüke yetişir ve 9,75 ms gecikme verir. 64'lük işler daha da fazla verim sağlar, ama gecikme 33,75 ms'ye çıkar. Doğru toplu iş boyu, yüke yetişen en küçük boydur.

::: warning Gecikmeyi boş sistemde ölçmek
Tek bir istemciyle, sorguları art arda göndererek ölçülen gecikme, sistemin boşkenki gecikmesidir. Gerçek yükte istekler birbirini bekler, kuyruklar oluşur ve p99 hızla büyür. Gecikmeyi beklediğiniz trafik düzeyinde ve biraz üstünde, eşzamanlı isteklerle de ölçün.
:::

## Soğuk ve ılık önbellek

Bir indeksin ilk sorguları genellikle sonrakilerden yavaştır. Veri diskten belleğe, bellekten işlemcinin önbelleğine taşınırken ilk erişimler pahalıdır; sonraki erişimler aynı veriyi hazır bulur. İlk duruma soğuk önbellek (**cold cache**), ikincisine ılık önbellek (**warm cache**) denir.

Aşağıdaki kod bunu bir IVF indeksi üzerinden canlandırır. 64 ters listenin yalnızca 16'sı bellekte tutulabiliyor; bir liste bellekte değilse diskten okunuyor. Bir listeyi diskten okumak 0,5 ms, bellekten okumak 0,02 ms sürsün (bu süreler de örnektir). Bazı listeler daha popülerdir: sorguların çoğu aynı birkaç bölgeye düşer. Önbellek, en uzun süredir kullanılmayan listeyi atar (**LRU**, least recently used).

```python
import random
from collections import OrderedDict

random.seed(2)
LISTE_SAYISI = 64
KAPASITE = 16
DISK_MS = 0.5
BELLEK_MS = 0.02
agirliklar = [1 / (sira + 1) ** 1.5 for sira in range(LISTE_SAYISI)]

onbellek = OrderedDict()


def liste_oku(liste):
    if liste in onbellek:
        onbellek.move_to_end(liste)
        return BELLEK_MS
    onbellek[liste] = True
    if len(onbellek) > KAPASITE:
        onbellek.popitem(last=False)
    return DISK_MS


sureler = []
for _ in range(400):
    listeler = set(random.choices(range(LISTE_SAYISI), weights=agirliklar, k=4))
    sureler.append(sum(liste_oku(l) for l in listeler))

print(f"ilk sorgu     : {sureler[0]:.2f} ms")
print(f"ilk 20 sorgu  : ortalama {sum(sureler[:20]) / 20:.2f} ms")
print(f"son 200 sorgu : ortalama {sum(sureler[-200:]) / 200:.2f} ms")
```

```text
ilk sorgu     : 1.50 ms
ilk 20 sorgu  : ortalama 0.71 ms
son 200 sorgu : ortalama 0.40 ms
```

`OrderedDict` elemanların sırasını tutar. Bir liste okunduğunda `move_to_end` onu "en son kullanılan" konumuna taşır; kapasite aşılınca `popitem(last=False)` en eski elemanı atar. `random.choices` her sorgu için 4 liste seçer (nprobe = 4 gibi); ağırlıklar ilk listeleri çok daha popüler yapar. Aynı liste iki kez seçilirse `set` onu bir kez sayar.

İlk sorgu 1,50 ms sürdü: seçilen üç farklı listenin hepsi diskten okundu. İlk 20 sorgunun ortalaması 0,71 ms, önbellek ısındıktan sonraki 200 sorgunun ortalaması 0,40 ms. Aynı indeks, aynı sorgu türü, ama ilk sorgular neredeyse iki kat yavaş.

Ölçümde iki hata yaygındır. Isınmadan ölçmek, sistemi olduğundan yavaş gösterir. Aynı küçük sorgu kümesini tekrar tekrar çalıştırıp yalnızca ılık sonuçları raporlamak ise olduğundan hızlı gösterir: gerçek kullanıcılar daha çeşitli sorgular gönderir ve önbelleğe daha az uyar. Dürüst bir ölçüm, ısınma sorgularını ayrı raporlar ve ölçüm sorgularının gerçek trafiğe benzemesine dikkat eder. Sunucu yeniden başladıktan sonraki ilk dakikalar da ayrıca izlenmelidir.

::: tip Akılda tutun
İlk sorgular soğuk önbellekle yavaştır. Isınmayı ayrı ölçün, ama ılık sonuçları tekrar eden birkaç sorguyla şişirmeyin; ölçüm sorguları gerçek trafiğe benzemelidir.
:::

## Gecikme bütçesi

Vektör araması nadiren tek başına çalışır. Bir sohbet uygulamasında kullanıcının sorusu önce bir gömme modeline gider, sonra vektör araması yapılır, sonuçlar belki bir yeniden sıralayıcıdan ([Yeniden sıralama](./reranking)) geçer, bir prompt kurulur ve en sonunda LLM cevabı üretmeye başlar. Bu zincir [RAG hattı](../17-retrieval-augmented-generation/rag-pipeline) konusunda ayrıntılı anlatılıyor. Kullanıcı, ilk sözcüğün ekrana gelmesine kadar geçen toplam süreyi yaşar.

Gecikme bütçesi (**latency budget**), bu toplam süre hedefini adımlara paylaştırmaktır. Örneğin "ilk token 800 ms içinde gelsin" hedefi için aşağıdaki gibi bir bütçe kurulabilir. Sayılar bir örnektir; kendi sisteminizde her adımı ölçmeniz gerekir.

<VecLatencyBudgetDiagram />

Bu örnekte getirme adımları toplam bütçenin yalnızca %10'unu alıyor. Vektör aramasını 10 ms'den 5 ms'ye indirmek kullanıcının yaşadığı süreyi pek değiştirmez. Asıl dikkat edilmesi gereken, aramanın kuyruk gecikmesidir: p99'u 200 ms olan bir arama, her yüz kullanıcıdan birinin bütçesini tek başına yer.

Bütçeyi yüzdelik dilimlerle kurarken bir incelik vardır: adımların p99 değerlerini toplamak, toplamın p99 değerini vermez. Bütün adımların aynı istekte birden kötü gitmesi nadirdir. Aşağıdaki benzetim üç adımın sürelerini bağımsız olarak üretir; adımların ortancaları yukarıdaki bütçeyle aynıdır:

```python
import random
import statistics

random.seed(6)
asamalar = {"sorgu gömme vektörü": 25, "vektör araması": 10, "yeniden sıralama": 40}

ornekler = {ad: [random.lognormvariate(0, 0.4) * ortanca for _ in range(10_000)]
            for ad, ortanca in asamalar.items()}
toplamlar = [sum(degerler) for degerler in zip(*ornekler.values())]

p99_toplami = 0.0
for ad, degerler in ornekler.items():
    p99 = statistics.quantiles(degerler, n=100)[98]
    p99_toplami += p99
    print(f"{ad:<26} p50 {statistics.median(degerler):5.1f} ms  p99 {p99:5.1f} ms")
print(f"{'p99 değerlerinin toplamı':<26} {p99_toplami:.1f} ms")
print(f"{'toplamın p99 değeri':<26} {statistics.quantiles(toplamlar, n=100)[98]:.1f} ms")
```

```text
sorgu gömme vektörü        p50  24.9 ms  p99  62.0 ms
vektör araması             p50   9.9 ms  p99  25.0 ms
yeniden sıralama           p50  40.1 ms  p99 101.0 ms
p99 değerlerinin toplamı   188.0 ms
toplamın p99 değeri        146.6 ms
```

`zip(*ornekler.values())` her isteğin üç adım süresini bir araya getirir; `toplamlar` her isteğin toplam getirme süresidir. Adımların p99'larını toplamak 188 ms verdi, gerçek toplamın p99'u ise 146,6 ms. p99'ları toplamak güvenli ama kötümser bir üst sınırdır. Adımlar birbirine bağımlıysa (örneğin hepsi aynı aşırı yüklü makinede çalışıyorsa) gerçek değer bu sınıra yaklaşır. En güvenilir yol, toplam süreyi de uçtan uca ayrıca ölçmektir.

::: danger Zaman aşımı olmayan arama bütün isteği kilitleyebilir
Vektör veritabanı bir sorun yüzünden cevap vermezse ve istemcide zaman aşımı (**timeout**) yoksa, kullanıcının isteği süresiz bekler; çok sayıda bekleyen istek de sunucunun bütün bağlantılarını tüketip hizmeti durdurabilir. Arama çağrılarına bütçeye uygun bir zaman aşımı koyun ve süre dolunca ne olacağını tasarlayın (aramasız cevap, önbellekteki sonuç ya da açık bir hata mesajı).
:::

## Duyarlılık–verim eğrileri

Bir indeksin hızı tek başına anlamsızdır, çünkü her indeks ayarlarıyla daha hızlı ama daha az doğru hale getirilebilir. Bu yüzden indeksler, duyarlılık ile verimi birlikte gösteren eğrilerle karşılaştırılır.

ANN-Benchmarks bu karşılaştırmanın en bilinen aracıdır. Aumüller, Bernhardsson ve Faithfull'un 2018 makalesi onu, bellek içi yaklaşık en yakın komşu algoritmalarını standart veri kümelerinde karşılaştıran bir araç olarak tanıtır; makale 2017 tarihli bir SISAP konferans bildirisinin genişletilmiş halidir. Projenin belgelerine göre (2026) her algoritma bir parametre aralığında otomatik olarak çalıştırılır, varsayılan olarak sorgular tek tek gönderilir ve ölçüm sırasında yalnızca tek bir işlemci çekirdeğinin kullanılmasına izin verilir; isteğe bağlı bir toplu sorgu kipi de vardır. Belgelerdeki sonuç grafikleri Nisan 2025 itibarıyla AWS'de r6i.16xlarge bir makinede alınmıştır. Proje, belleğe sığan veri kümelerine odaklanır; milyar ölçeği için ayrı bir proje olan big-ann-benchmarks'a yönlendirir.

Bu grafiklerde yatay eksen duyarlılık, dikey eksen saniyedeki sorgu sayısıdır ve dikey eksen genellikle logaritmiktir. Her nokta, bir indeksin bir ayarıdır (örneğin bir efSearch ya da nprobe değeri). Bir indeksin noktaları sağa gittikçe aşağı iner: daha yüksek duyarlılık, daha az sorgu/saniye demektir.

<VecLatencyRecallQpsDiagram />

Grafiği okumanın kuralı basittir: sağ üste yakın eğri daha iyidir. İki indeksi karşılaştırmak için hedef duyarlılığınızda (örneğin 0,95) dikey bir çizgi çekin ve o çizgide hangi eğrinin daha yukarıda olduğuna bakın. Bir eğri bir duyarlılıkta öndeyken başka bir duyarlılıkta geride olabilir; bu yüzden "en hızlı indeks" sorusunun cevabı, hedef duyarlılığa bağlıdır. Makalenin yazarları da çok farklı arama yaklaşımlarının benzer hız–kalite dengelerine ulaşabildiğini gözlemler. ANN ailelerinin genel karşılaştırması [Yaklaşık en yakın komşu](./approximate-nearest-neighbor) konusundadır.

::: warning Kıyaslama sayıları sizin sisteminiz değildir
Bir kıyaslama grafiği belirli bir makinede, belirli bir veri kümesinde, tek çekirdekte ve belirli kütüphane sürümleriyle alınmıştır. Sizin veriniz, boyutunuz, donanımınız, eşzamanlı yükünüz ve filtreleriniz farklıdır. Kıyaslamaları aday indeksleri seçmek için kullanın; son kararı kendi verinizde ve kendi donanımınızda yaptığınız ölçümle verin.
:::

::: tip Akılda tutun
Gecikmeyi duyarlılıktan ayrı raporlamayın: "0,95 duyarlılıkta p99 = 8 ms" anlamlı bir cümledir, "p99 = 8 ms" değildir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Gecikme | Latency | Bir isteğin gönderilmesinden cevabın gelmesine kadar geçen süre. |
| Verim | Throughput | Saniyede karşılanan sorgu sayısı. |
| Saniyedeki sorgu | Queries per second (QPS) | Verimin yaygın birimi. |
| Yüzdelik dilim | Percentile (p50, p95, p99) | İsteklerin belirli bir yüzdesinin altında kaldığı süre. |
| Ortanca | Median | p50; isteklerin yarısının altında kaldığı süre. |
| Kuyruk gecikmesi | Tail latency | Yavaş isteklerin (örneğin p99) gecikmesi. |
| Toplu sorgu | Batching | Birden çok sorguyu tek çağrıda işlemek. |
| Soğuk / ılık önbellek | Cold / warm cache | Verinin henüz önbellekte olmadığı / olduğu durum. |
| Gecikme bütçesi | Latency budget | Toplam süre hedefinin adımlara paylaştırılması. |
| Zaman aşımı | Timeout | Bir çağrının en fazla ne kadar bekleneceği. |

## Özet

::: tip Özet
- Gecikme saniyeyle ölçülür ve donanıma bağlıdır; Python'da `time.perf_counter_ns` ile ölçülür. Aynı kod iki çalıştırmada birkaç yüzde farklı süre verebilir.
- Ortalama yerine p50, p95 ve p99 kullanın; `statistics.quantiles(sureler, n=100)` 99 kesme noktası döndürür. Benzetimde ortalama 5,6 ms, p95 7,9 ms iken p99 45,7 ms çıktı.
- Bir istek n paralel parçayı bekliyorsa, en az birinin p99'u aşma olasılığı 1 − 0,99^n'dir: 20 parçada yaklaşık %18.
- Toplu sorgu verimi artırır, gecikmeyi artırır. Doğru boy, gelen yüke yetişen en küçük boydur.
- İlk sorgular soğuk önbellekle yavaştır; benzetimde ilk sorgu 1,50 ms, ılık ortalama 0,40 ms.
- Gecikme bütçesi toplam hedefi adımlara paylaştırır; p99'ları toplamak kötümser bir üst sınırdır, toplamı uçtan uca da ölçün. Aramalara zaman aşımı koyun.
- İndeksleri duyarlılık–verim eğrileriyle karşılaştırın (ANN-Benchmarks, 2018); sağ üste yakın eğri daha iyidir. Son kararı kendi verinizde ve donanımınızda verin.
:::

## Kaynaklar

- [Python belgeleri: statistics.quantiles](https://docs.python.org/3/library/statistics.html#statistics.quantiles)
- [Python belgeleri: time.perf_counter](https://docs.python.org/3/library/time.html#time.perf_counter)
- [Aumüller, Bernhardsson ve Faithfull (2018): ANN-Benchmarks: A Benchmarking Tool for Approximate Nearest Neighbor Algorithms (arXiv)](https://arxiv.org/abs/1807.05614)
- [ANN-Benchmarks: README (GitHub)](https://github.com/erikbern/ann-benchmarks)
