---
title: Dağıtık vektör araması (Distributed Vector Search)
description: Veri birden çok makineye bölündüğünde vektör aramasının nasıl yapıldığı, dağıt-topla deseni ve koordinatörün rolü, her parçanın neden k sonuç döndürmesi gerektiği, sonuçların heapq ile birleştirilmesi, kuyruk gecikmesinin parça sayısıyla büyümesi, zaman aşımı ve kısmi sonuçlar, yedek istekler, sorguyu yalnızca bazı parçalara yönlendirmek, standart kütüphaneyle benzetimler ve sık yapılan hatalar.
---

# Dağıtık vektör araması (Distributed Vector Search)

Vektörleriniz tek bir makineye sığmadığında onları parçalara bölüp farklı makinelere dağıtırsınız. Ama kullanıcı yine tek bir soru sorar ve tek bir sonuç listesi bekler. Bu sayfada bir sorgunun birden çok makinede nasıl çalıştırıldığını, sonuçların nasıl birleştirildiğini ve makine sayısı arttıkça neden en yavaş makinenin bütün sistemi yavaşlattığını göreceksiniz.

::: info Bu konuda
- Neden dağıtık arama: parçalara bölünmüş veride bir sorgu
- Dağıt-topla deseni ve koordinatör
- Her parça neden k sonuç döndürmeli?
- Python ile dağıt-topla benzetimi ve `heapq.merge`
- Kuyruk gecikmesi: en yavaş parça sorguyu belirler
- Zaman aşımı, kısmi sonuçlar ve yedek istekler
- Sorguyu yalnızca bazı parçalara göndermek
:::

## Neden dağıtık arama?

Bir vektör araması, sorgu vektörüne en yakın k vektörü bulmaktır. Buna k en yakın komşu (**k-nearest neighbors**, kNN) araması denir; problemin kendisi [En yakın komşu araması](./nearest-neighbor-search) konusunda anlatılır. Veri tek makinedeyse arama o makinede başlar ve biter.

Veri büyüyünce iki sorun çıkar. Birincisi bellektir: [Vektör veritabanını ölçekleme](./vector-database-scaling) sayfasında yüz milyon float32 vektörün tek makineye sığmadığını hesapladık. İkincisi hızdır: bir makinenin taraması gereken alan büyüdükçe sorgu da yavaşlar. Çözüm, veriyi parçalara (**shard**) bölmek ve her parçayı ayrı bir makineye koymaktır. Verinin nasıl bölüneceği [Vektör veritabanında parçalama](./vector-database-sharding) konusunun işidir. Bu sayfa, bölünmüş veride bir sorgunun nasıl cevaplandığını anlatır.

## Dağıt-topla deseni

Parçalara bölünmüş bir veride arama genellikle dağıt-topla (**scatter-gather**) deseniyle yapılır. Kullanıcının sorgusunu bir koordinatör (**coordinator**) karşılar. Koordinatör bir makine ya da ayrı bir süreç olabilir; bazı sistemlerde parçalardan biri bu görevi de üstlenir. İş üç adımda yürür:

1. **Dağıt.** Koordinatör sorgu vektörünü ve k değerini her parçaya gönderir.
2. **Her parça kendi içinde arar.** Her parça, yalnızca kendi vektörleri arasında en yakın k vektörü bulur ve kimliklerini uzaklıklarıyla birlikte geri gönderir. Parçanın içinde kesin arama ya da [HNSW](./hnsw) gibi bir yaklaşık arama indeksi çalışabilir.
3. **Topla ve birleştir.** Koordinatör gelen listeleri tek bir listede birleştirir, uzaklığa göre sıralar ve en iyi k sonucu kullanıcıya döndürür.

<VecScatterGatherDiagram />

Birleştirme adımının doğru çalışması için bir şart vardır: farklı parçalardan gelen uzaklıklar birbiriyle karşılaştırılabilir olmalıdır. Bütün parçalar aynı gömme modeliyle üretilmiş vektörleri ve aynı uzaklık ölçüsünü kullanıyorsa bu sağlanır. Bir parça kosinüs benzerliğiyle, diğeri [Öklid uzaklığıyla](./euclidean-distance) puan veriyorsa, ya da parçalardan biri eski bir model sürümüyle doldurulmuşsa, birleştirilen liste anlamsız olur.

::: tip Akılda tutun
Dağıt-topla aramada her parça kendi içinde en iyileri bulur, koordinatör de bu listeleri uzaklığa göre birleştirir. Birleştirme ancak bütün parçalar aynı model ve aynı uzaklık ölçüsünü kullanıyorsa anlamlıdır.
:::

## Her parça neden k sonuç döndürmeli?

Sorguya en yakın 3 vektörü istediğinizi ve verinin 4 parçaya bölündüğünü düşünün. İlk akla gelen fikir, her parçadan `3 / 4`, yani yuvarlayınca 1 sonuç istemektir: dört parçadan dört aday gelir, en iyi üçü seçilir. İş yükü de az görünür.

Yukarıdaki şekil bunun neden yanlış olduğunu gösteriyor. En yakın üç vektörün üçü de (d, e, f) parça 2'de. Her parçadan yalnızca bir sonuç istenirse parça 2 yalnızca d'yi gönderir; e ve f koordinatöre hiç ulaşmaz. Sonuç d, j, g olur ve iki doğru komşu kaybolur.

Bir parça, genel en iyi k sonucun kaçının kendisinde olduğunu bilemez. En kötü durumda hepsi tek bir parçadadır. Bu yüzden her parça k sonuç döndürmelidir. Bedeli koordinatöre `parça sayısı × k` aday gelmesidir; 4 parça ve k = 3 için 12 aday. Bu adayları birleştirmek ucuzdur, çünkü yalnızca kısa listeler karşılaştırılır.

## Python ile dağıt-topla

Aşağıdaki kod, 2.000 vektörü dört parçaya dağıtıyor ve aynı sorguyu hem tek makinede hem de dağıt-topla ile arıyor. Vektörler 8 boyutlu ve sabit tohumla üretilmiş rastgele sayılardan oluşuyor; gerçek gömme vektörleri yüzlerce boyutludur ve bir modelden gelir, ama birleştirme mantığı aynıdır.

Kod iki standart kütüphane fonksiyonu kullanıyor. `heapq.nsmallest(k, liste)` bir listedeki en küçük k öğeyi, listeyi baştan sona sıralamadan bulur. `heapq.merge(*listeler)` ise her biri zaten sıralı olan listeleri tek bir sıralı akışta birleştirir. Uzaklık olarak Öklid uzaklığının karesini kullanıyoruz: karekök almak sıralamayı değiştirmez, bu yüzden en yakın komşuyu bulmak için gerekmez.

```python
import heapq
import random

random.seed(7)
boyut = 8
parca_sayisi = 4
vektorler = [[random.gauss(0, 1) for _ in range(boyut)] for _ in range(2_000)]
parcalar = [[] for _ in range(parca_sayisi)]
for kimlik, v in enumerate(vektorler):
    parcalar[kimlik % parca_sayisi].append((kimlik, v))


def uzaklik_karesi(a, b):
    return sum((x - y) ** 2 for x, y in zip(a, b))


def parcada_ara(parca, sorgu, k):
    return heapq.nsmallest(k, ((uzaklik_karesi(sorgu, v), kimlik) for kimlik, v in parca))


def dagit_topla(sorgu, k, parca_basina):
    yanitlar = [parcada_ara(p, sorgu, parca_basina) for p in parcalar]
    return [kimlik for _, kimlik in heapq.nsmallest(k, heapq.merge(*yanitlar))]


def tek_makinede_ara(sorgu, k):
    hepsi = list(enumerate(vektorler))
    return [kimlik for _, kimlik in parcada_ara(hepsi, sorgu, k)]


sorgu = [random.gauss(0, 1) for _ in range(boyut)]
print("tek makine :", tek_makinede_ara(sorgu, 5))
print("dağıt-topla:", dagit_topla(sorgu, 5, parca_basina=5))

k = 8
for parca_basina in (k, k // parca_sayisi):
    bulunan = toplam = 0
    for _ in range(200):
        sorgu = [random.gauss(0, 1) for _ in range(boyut)]
        dogru = set(tek_makinede_ara(sorgu, k))
        bulunan += len(dogru & set(dagit_topla(sorgu, k, parca_basina)))
        toplam += k
    print(f"her parçadan {parca_basina} sonuç: duyarlılık {bulunan / toplam:.3f}")
```

```text
tek makine : [8, 995, 1092, 849, 1381]
dağıt-topla: [8, 995, 1092, 849, 1381]
her parçadan 8 sonuç: duyarlılık 1.000
her parçadan 2 sonuç: duyarlılık 0.772
```

Kodu parça parça okuyalım:

- `kimlik % parca_sayisi` her vektörü kimliğinin 4'e bölümünden kalana göre bir parçaya koyar: 0, 4, 8 … birinci parçaya, 1, 5, 9 … ikinci parçaya. Bu basit bir dağıtım kuralıdır; gerçek sistemlerin kullandığı kurallar parçalama sayfasında anlatılır.
- `parcada_ara` bir parçanın yaptığı işi temsil eder: her vektör için `(uzaklık, kimlik)` çifti üretir ve en küçük k tanesini sıralı bir liste olarak döndürür.
- `dagit_topla` her parçaya `parca_basina` kadar sonuç sorar. `heapq.merge` dört sıralı listeyi tek bir sıralı akışa çevirir, `heapq.nsmallest(k, ...)` bu akıştan ilk k tanesini alır. Çiftler önce uzaklığa göre karşılaştırıldığı için sıralama uzaklığa göredir.
- Duyarlılık, doğru k komşunun kaçının bulunduğunun oranıdır. 200 farklı sorgu için ortalaması alındı.

Sonuç beklendiği gibi: her parça k = 8 sonuç döndürünce dağıt-topla, tek makinedeki aramayla birebir aynı sonucu veriyor (duyarlılık 1,000). Her parça yalnızca `k / 4 = 2` sonuç döndürünce doğru komşuların yaklaşık %23'ü kayboluyor. Kaybın nedeni, şekildeki durumun rastgele verilerde de sık yaşanmasıdır: en yakın 8 komşunun 3 ya da daha fazlası çoğu zaman aynı parçaya düşer.

Parçaların içinde kesin arama yerine yaklaşık bir indeks çalışıyorsa, her parçanın kendi listesi zaten tam doğru değildir. O durumda bazı sistemler her parçadan k'den biraz fazla aday ister ve birleştirdikten sonra en iyi k'yı seçer. Yaklaşık aramanın duyarlılığı [Yaklaşık en yakın komşu](./approximate-nearest-neighbor) konusunda anlatılır.

::: warning Her parçadan k / n sonuç istemek
Parça sayısı n ise, her parçadan `k / n` sonuç istemek iş yükünü azaltıyor gibi görünür ama doğru komşuları sessizce kaybettirir: hata vermez, yalnızca daha kötü sonuç döner. Her parçadan en az k sonuç isteyin. Koordinatöre gelen `n × k` aday, birleştirme için küçük bir yüktür.
:::

::: warning Derin sayfalamada parça başına yük
Kullanıcı "sonraki sayfa" dedikçe istenen sıra derinleşir. 10'ar sonuçluk 50. sayfayı göstermek için genel sırada 491 ile 500 arasındaki sonuçlar gerekir. Bir parça bunların kaçının kendisinde olduğunu bilemediği için her parça ilk 500 sonucunu göndermek zorundadır. Parça sayısı 20 ise koordinatöre 10.000 aday gelir. Vektör aramasında çok derin sayfalamaya izin vermeyin ya da sonuç sayısına bir üst sınır koyun.
:::

## Kuyruk gecikmesi: en yavaş parça kazanır

Dağıt-topla aramanın gizli bir bedeli vardır: koordinatör, birleştirmeye başlamak için bütün parçaların cevabını bekler. Sorgunun süresi, ortalama parçanın değil, en yavaş parçanın süresidir.

Bir sistemin gecikmesi genellikle yüzdeliklerle (**percentile**) anlatılır. "p99 gecikmesi 50 ms" demek, isteklerin %99'unun 50 ms'den kısa sürdüğü, en yavaş %1'inin ise daha uzun sürdüğü anlamına gelir. Dağılımın bu en yavaş ucuna kuyruk (**tail**), oradaki gecikmelere kuyruk gecikmesi (**tail latency**) denir.

Google'dan Jeffrey Dean ve Luiz André Barroso, 2013'te Communications of the ACM'de yayımlanan "The Tail at Scale" makalesinde bunu basit bir örnekle anlattı. Her sunucu genellikle 10 ms'de cevap veriyor, ama isteklerin %1'inde cevabı bir saniye sürüyor olsun. Bir kullanıcı isteği tek bir sunucuya gidiyorsa, 100 istekten yalnızca biri yavaştır. Ama istek 100 sunucuya paralel gidip hepsinin cevabını bekliyorsa, kullanıcı isteklerinin %63'ü bir saniyeden uzun sürer.

Bu sayı basit bir olasılık hesabından gelir. Bir parçanın hızlı cevap verme olasılığı 0,99'dur. n parçanın hepsinin hızlı olma olasılığı, bu sayının n kez kendisiyle çarpımıdır. En az birinin yavaş olma olasılığı da bunun tümleyenidir:

```text
hepsi hızlı      = 0,99 × 0,99 × ... × 0,99  (n kez)  = 0,99^n
en az biri yavaş = 1 − 0,99^n

n = 1   → 1 − 0,99   = 0,010  (%1)
n = 10  → 1 − 0,904  = 0,096  (%9,6)
n = 100 → 1 − 0,366  = 0,634  (%63,4)
```

<VecTailLatencyDiagram />

Aşağıdaki kod aynı durumu bir benzetimle (**simulation**) doğruluyor. Her parçanın gecikmesi, %1 olasılıkla 1.000 ms, aksi halde 5 ile 15 ms arasında rastgele bir değer. Her sorgu için parçaların en yavaşını alıyoruz, çünkü sorgu ancak o zaman biter.

```python
import random

random.seed(1)


def parca_gecikmesi():
    return 1000 if random.random() < 0.01 else random.uniform(5, 15)


print("parça  formül   benzetim")
for parca_sayisi in (1, 10, 50, 100):
    formul = 1 - 0.99 ** parca_sayisi
    yavas = 0
    for _ in range(20_000):
        en_yavas = max(parca_gecikmesi() for _ in range(parca_sayisi))
        if en_yavas >= 1000:
            yavas += 1
    print(f"{parca_sayisi:>5}  {formul:6.1%}   {yavas / 20_000:6.1%}")
```

```text
parça  formül   benzetim
    1    1.0%     1.1%
   10    9.6%     9.2%
   50   39.5%    39.2%
  100   63.4%    63.4%
```

`random.random() < 0.01` ifadesi yüz denemede ortalama bir kez doğru olur; yavaş parça böyle temsil ediliyor. `max(...)` her sorgunun süresini en yavaş parçaya eşitler. `:6.1%` biçimi bir oranı yüzde olarak yazar. Benzetim, rastgelelik yüzünden birkaç binde birlik sapmalarla formülü tutturuyor.

Makale aynı etkiyi gerçek bir Google hizmetinde de ölçtü: tek bir rastgele isteğin bitmesi için p99 gecikmesi 10 ms iken, bütün isteklerin bitmesi için p99 gecikmesi 140 ms idi. İsteklerin %95'inin bitmesi için ise 70 ms yetiyordu. Yani en yavaş %5'i beklemek, toplam p99 gecikmesinin yarısından sorumluydu.

::: tip Akılda tutun
Dağıt-topla aramada sorgunun süresi en yavaş parçanın süresidir. Parça sayısı arttıkça, her parçada nadir görülen yavaşlıklar sorguların büyük kısmını etkiler.
:::

## Kuyruğu kısaltmak

Kuyruk gecikmesini tamamen ortadan kaldıramazsınız, ama kullanıcının ona ne kadar maruz kalacağını seçebilirsiniz. Üç yaygın yol vardır.

**Son tarih ve kısmi sonuçlar.** Koordinatör bir son tarih (**deadline**) belirler, örneğin 50 ms. O süre dolunca cevap vermiş parçaların sonuçlarını birleştirir ve gerisini beklemez. Dean ve Barroso bunu "yeterince iyi" (**good-enough**) sonuçlar diye anlatır: büyük bilgi getirme sistemlerinde, parçaların yeterli bir kısmı cevap verdiğinde biraz eksik bir sonuç, kullanıcıya geç gelen tam bir sonuçtan daha iyidir. Bedeli, cevap vermeyen parçadaki doğru komşuların kaybolmasıdır.

**Yedek istekler.** Her parçanın bir kopyası varsa, yavaş kalan bir parçaya gönderilen isteğin aynısı, kısa bir beklemeden sonra kopyaya da gönderilebilir; hangisi önce cevap verirse o kullanılır, diğeri iptal edilir. Makale bunlara yedek istek (**hedged request**) der. Yedek isteği hemen değil, ilk istek o tür isteklerin p95 süresini aştıktan sonra göndermek, ek yükü yaklaşık %5 ile sınırlar. Makaledeki bir Google denemesinde, 100 sunucuya dağılmış bir tablodan 1.000 değer okurken 10 ms sonra yedek istek göndermek, p99,9 gecikmesini 1.800 ms'den 74 ms'ye indirdi ve yalnızca %2 daha fazla istek gönderildi. Kopyaların nasıl tutulduğu [Vektör veritabanında kopyalama](./vector-database-replication) konusunda anlatılır.

**Daha az parçaya gitmek.** Kuyruk etkisi parça sayısıyla büyüdüğüne göre, her sorguyu bütün parçalara göndermemek de bir çözümdür. Bunu bir sonraki bölümde göreceğiz.

Aşağıdaki kod ilk iki yolu, hiçbir şey yapmamakla karşılaştırıyor. 20 parça var. Her parça %1 olasılıkla 200 ile 800 ms arasında, aksi halde birkaç milisaniyede cevap veriyor. `random.expovariate`, çoğu değeri küçük ama arada bir büyük değer üreten bir dağılımdan sayı çeker; normal cevap süreleri böyle dağılır. `statistics.quantiles(..., n=100)` bir listeyi yüzdeliklerine böler; dizinin 99. elemanı (`[98]`) p99'dur.

```python
import random
import statistics

random.seed(3)
parca_sayisi = 20
sorgu_sayisi = 10_000


def gecikme():
    return random.uniform(200, 800) if random.random() < 0.01 else 5 + random.expovariate(1 / 4)


def yuzdelik_99(degerler):
    return statistics.quantiles(degerler, n=100)[98]


hepsini_bekle, son_tarihli, yedekli = [], [], []
eksik_parca = ek_istek = 0
son_tarih = 50
yedek_esigi = 17

for _ in range(sorgu_sayisi):
    birincil = [gecikme() for _ in range(parca_sayisi)]
    hepsini_bekle.append(max(birincil))

    son_tarihli.append(min(max(birincil), son_tarih))
    eksik_parca += sum(1 for g in birincil if g > son_tarih)

    sureler = []
    for g in birincil:
        if g > yedek_esigi:
            ek_istek += 1
            g = min(g, yedek_esigi + gecikme())
        sureler.append(g)
    yedekli.append(max(sureler))

toplam_parca = sorgu_sayisi * parca_sayisi
print(f"hepsini bekle : p99 {yuzdelik_99(hepsini_bekle):6.1f} ms")
print(f"son tarih 50ms: p99 {yuzdelik_99(son_tarihli):6.1f} ms, "
      f"cevapsız parça %{100 * eksik_parca / toplam_parca:.2f}")
print(f"yedek istek   : p99 {yuzdelik_99(yedekli):6.1f} ms, "
      f"ek istek %{100 * ek_istek / toplam_parca:.2f}")
```

```text
hepsini bekle : p99  772.9 ms
son tarih 50ms: p99   50.0 ms, cevapsız parça %1.00
yedek istek   : p99   35.1 ms, ek istek %5.91
```

Üç satırı sırayla okuyalım:

- **Hepsini beklemek.** 20 parçanın en az birinin yavaş kalma olasılığı `1 − 0,99^20`, yaklaşık %18'dir. Bu yüzden sorguların p99'u, yavaş parçaların 200–800 ms'lik aralığına düşüyor.
- **Son tarih.** Hiçbir sorgu 50 ms'yi aşmıyor. Karşılığında, parça cevaplarının %1'i birleştirmeye hiç girmiyor; o parçalarda duran doğru komşular o sorguda kaybolur.
- **Yedek istek.** 17 ms'yi aşan her parça isteği için kopyaya ikinci bir istek gidiyor (`yedek_esigi + gecikme()`, ikinci isteğin 17. milisaniyede yola çıktığını gösterir). p99, 35 ms'ye iniyor ve hiçbir sonuç kaybolmuyor. Bedeli, isteklerin yaklaşık %6'sının iki kez gönderilmesidir. Eşiği, normal cevapların p95'ine yakın seçtiğimiz için bu oran Dean ve Barroso'nun verdiği %5'e yakın çıktı.

Bu sayılar benzetimin varsayımlarından gelir; gerçek oranlar sizin sisteminizin gecikme dağılımına bağlıdır. Ama yönü genellikle aynıdır: yedek istekler kuyruğu az bir ek yükle kısaltır, son tarih ise kuyruğu kesin olarak keser ama sonuçtan verir.

::: warning Kısmi sonucu sessizce döndürmek
Son tarih dolduğu için bazı parçaları dışarıda bırakan bir sorgu, cevabında bunu belirtmelidir: örneğin `{"sonuclar": [...], "kismi": True, "cevap_veren_parca": 19, "toplam_parca": 20}`. Kısmi olduğu belirtilmeyen sonuçlar hata ayıklamayı zorlaştırır: bir belgenin aramada bazen çıkıp bazen çıkmaması, rastgele bir hata gibi görünür. Kısmi cevapların oranını da izleyin; artıyorsa bir parça sürekli yavaştır.
:::

::: warning Zaman aşımı olmadan beklemek
Koordinatör bir parçayı süresiz beklerse, takılan tek bir makine bütün sorguları takar. Her parça isteğine bir zaman aşımı (**timeout**) koyun. Zaman aşımı dolduğunda ya kısmi sonuç dönün ya da isteği kopyaya yönlendirin; hangisini seçtiğinizi bilinçli olarak belirleyin.
:::

## Sorguyu yalnızca bazı parçalara göndermek

Dağıt-topla aramada her sorgu bütün parçalara gider. Veri parçalara rastgele dağıtıldıysa başka seçenek yoktur: bir sorgunun komşuları herhangi bir parçada olabilir.

Ama veri anlamına göre bölündüyse, yani benzer vektörler aynı parçada toplandıysa, koordinatör sorguyu yalnızca ona en yakın birkaç parçaya gönderebilir. Her parçanın bir merkez vektörü olur; koordinatör önce sorguyu bu merkezlerle karşılaştırır, sonra yalnızca en yakın parçalara sorar. Bu fikir, tek makinedeki [IVF](./ivf) indeksinin kümelerine bakma mantığıyla aynıdır: IVF'de `nprobe` kaç kümeye bakılacağını belirler, burada da kaç parçaya gidileceğini.

Kazanç iki yönlüdür: her sorgu daha az makineyi meşgul eder ve daha az parçayı beklediği için kuyruk gecikmesi küçülür. Bedeli duyarlılıktır: sorgu iki parçanın sınırına yakınsa, komşularının bir kısmı bakılmayan parçada kalabilir. Bu takas ve bir benzetimi [Vektör veritabanında parçalama](./vector-database-sharding) konusunda anlatılır.

Bir başka yaygın durum, sorgunun zaten tek bir parçayı hedeflemesidir. Her müşterinin verisi ayrı bir parçada tutuluyorsa, bir müşterinin sorgusu yalnızca o müşterinin parçasına gider. Bu, hem en hızlı hem de en güvenli yoldur.

## Filtreler dağıtık aramada

Gerçek sorgular çoğu zaman bir filtre taşır: "yalnızca 2026 tarihli belgeler", "yalnızca bu kullanıcının görebildiği belgeler". Dağıtık aramada filtre her parçaya sorguyla birlikte gönderilir ve her parça, k sonucunu filtreye uyan vektörler arasından seçer. Filtreyi koordinatörde, birleştirmeden sonra uygulamak yanlıştır: her parçanın gönderdiği k sonucun çoğu filtreye uymayabilir ve geriye k'dan az sonuç kalır. Filtreleme stratejileri [Üst veri filtreleme](./metadata-filtering) konusunda anlatılır.

::: danger Erişim filtresini yalnızca koordinatörde uygulamak
Erişim izinleri (hangi kullanıcının hangi belgeyi görebileceği) her parçaya sorguyla birlikte gitmeli ve parça düzeyinde uygulanmalıdır. Parçalar filtresiz arayıp sonuçları koordinatöre gönderirse, başka kullanıcıların belgeleri ağ üzerinde dolaşır, günlüklere ve önbelleklere yazılabilir; koordinatördeki tek bir hata da bu belgeleri kullanıcıya gösterir. Filtreyi verinin olduğu yerde uygulayın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Dağıtık arama | Distributed search | Bir sorguyu birden çok makinedeki veri parçalarında çalıştırıp sonuçları birleştirmek. |
| Dağıt-topla | Scatter-gather | Sorguyu bütün parçalara gönderip gelen cevapları birleştirme deseni. |
| Koordinatör | Coordinator | Sorguyu karşılayan, parçalara dağıtan ve sonuçları birleştiren bileşen. |
| Parça | Shard | Verinin bir makineye düşen bölümü. |
| Yüzdelik | Percentile | p99 gibi, isteklerin belli bir oranının altında kaldığı gecikme değeri. |
| Kuyruk gecikmesi | Tail latency | Gecikme dağılımının en yavaş ucundaki değerler. |
| Son tarih | Deadline | Koordinatörün parça cevaplarını beklediği en uzun süre. |
| Yeterince iyi sonuç | Good-enough result | Bazı parçalar cevap vermeden döndürülen, biraz eksik sonuç. |
| Yedek istek | Hedged request | Yavaş kalan bir isteğin aynısını kopyaya da gönderip ilk gelen cevabı kullanmak. |
| Zaman aşımı | Timeout | Bir isteğin cevabı için beklenecek en uzun süre. |
| Benzetim | Simulation | Bir sistemin davranışını rastgele sayılarla taklit eden program. |

## Özet

::: tip Özet
- Veri parçalara bölündüğünde arama genellikle dağıt-topla ile yapılır: koordinatör sorguyu her parçaya gönderir, her parça kendi en iyi k sonucunu döndürür, koordinatör bunları uzaklığa göre birleştirir.
- Her parça k sonuç döndürmelidir, k / n değil. Benzetimimizde 4 parçada her parçadan 2 sonuç istemek doğru komşuların yaklaşık %23'ünü kaybettirdi.
- `heapq.merge` sıralı listeleri birleştirir, `heapq.nsmallest` en iyi k'yı seçer. Birleştirme, bütün parçalar aynı model ve uzaklık ölçüsünü kullanıyorsa anlamlıdır.
- Sorgunun süresi en yavaş parçanın süresidir. Dean ve Barroso'nun (2013) örneğinde, %1 olasılıkla yavaşlayan 100 sunucuyu bekleyen isteklerin %63'ü bir saniyeyi aştı.
- Son tarih ve kısmi sonuçlar kuyruğu keser ama sonuçtan verir; yedek istekler kuyruğu az bir ek yükle kısaltır. Kısmi sonuçları cevapta açıkça belirtin.
- Veri anlamına göre bölündüyse sorgu yalnızca en yakın parçalara gönderilebilir; filtreler ve erişim izinleri her zaman parça düzeyinde uygulanmalıdır.
:::

## Kaynaklar

- [Dean ve Barroso (2013): The Tail at Scale (Communications of the ACM, PDF)](https://www.barroso.org/publications/TheTailAtScale.pdf)
- [Google Research: The Tail at Scale](https://research.google/pubs/pub40801/)
- [Python belgeleri: heapq](https://docs.python.org/3/library/heapq.html)
- [Python belgeleri: statistics.quantiles](https://docs.python.org/3/library/statistics.html#statistics.quantiles)
