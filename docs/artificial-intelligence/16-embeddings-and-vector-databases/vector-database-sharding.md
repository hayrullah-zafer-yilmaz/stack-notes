---
title: Vektör veritabanında parçalama (Vector Database Sharding)
description: Vektör veritabanında verinin parçalara bölünmesi, parça ile kopyanın farkı, karma, aralık, anlamsal (küme tabanlı) ve kiracıya göre parçalama, standart kütüphaneyle dağılım sayımları, sıcak parçalar, Python'un yerleşik hash fonksiyonunun tuzağı, parça sayısını değiştirmenin bedeli ve tutarlı karma halkası, Qdrant ve Milvus'taki karşılıkları, parça sayısı seçimi ve kiracı yalıtımı.
---

# Vektör veritabanında parçalama (Vector Database Sharding)

Vektörleriniz bir makineye sığmayınca veriyi bölmeniz gerekir. Ama nasıl böleceğiniz, sistemin hızını, dengesini ve ileride ne kadar kolay büyüyeceğini belirler. Bu sayfada veriyi parçalara bölmenin dört yolunu, her birinin hangi soruna yol açtığını ve parça sayısını sonradan değiştirmenin neden pahalı olduğunu göreceksiniz.

::: info Bu konuda
- Parçalama nedir, kopyalamadan farkı ne?
- Karma ile parçalama ve Python ile dağılım sayımı
- Aralık ile parçalama ve yazma sıcak noktası
- Anlamsal (küme tabanlı) parçalama ve sorgu yönlendirme
- Kiracıya göre parçalama ve sıcak parçalar
- Parça sayısını değiştirmek: tutarlı karma halkası
- Gerçek sistemlerde parçalama ve parça sayısı seçimi
:::

## Parçalama nedir?

Parçalama (**sharding**), bir koleksiyonun verisini birbirinden ayrık parçalara (**shard**) bölüp her parçayı ayrı bir makineye (ya da bir makinede ayrı bir birime) koymaktır. Her vektör tam olarak bir parçadadır. 100 milyon vektör dört parçaya bölünürse, her parça yaklaşık 25 milyon vektör taşır ve kendi indeksini kurar.

Parçalama ile [kopyalama](./vector-database-replication) sık karıştırılır, ama farklı sorunları çözerler:

- **Parçalama veriyi böler.** Her makine verinin bir kısmını taşır. Bellek ve disk sorununu çözer ve her makinenin arayacağı alanı küçültür.
- **Kopyalama veriyi çoğaltır.** Her kopya aynı veriyi taşır. Arıza ve sorgu yükü sorununu çözer.

Büyük sistemler ikisini birlikte kullanır: dört parçanın her birinin iki kopyası, toplam sekiz birim. Bir sorgunun bölünmüş veride nasıl cevaplandığı [Dağıtık vektör araması](./distributed-vector-search) konusunda anlatılır: koordinatör sorguyu parçalara dağıtır ve sonuçları birleştirir.

Parçalamanın asıl sorusu şudur: bir vektörün hangi parçaya gideceğine nasıl karar verilir? Bu kurala parçalama anahtarı (**shard key**) ve parçalama stratejisi denir. Dört yaygın strateji vardır.

<VecShardingStrategiesDiagram />

## Karma ile parçalama

En yaygın yol karma ile parçalamadır (**hash sharding**). Her vektörün bir kimliği vardır. Bu kimlik bir karma fonksiyonundan (**hash function**) geçirilir. Karma fonksiyonu, herhangi bir metni büyük ve rastgele görünen bir sayıya çevirir; aynı metin her zaman aynı sayıyı verir, birbirine çok benzeyen iki metin ise bambaşka sayılar verir. Bu sayının parça sayısına bölümünden kalan, parça numarasıdır:

```text
parça = karma(kimlik) mod parça_sayısı
```

`mod` bölümden kalan demektir: 17 mod 4 = 1, çünkü 17 = 4 × 4 + 1. Kalan her zaman 0 ile parça sayısının bir eksiği arasındadır. [Elasticsearch](./elasticsearch-vector-search) belgeleri de bir belgenin parçasını aynı formülle, `shard_num = hash(_routing) % num_primary_shards` olarak hesaplar.

Aşağıdaki kod 10.000 belge kimliğini bu kuralla dört parçaya dağıtıyor ve her parçaya kaç belge düştüğünü sayıyor. Karma fonksiyonu olarak standart kütüphanedeki `hashlib.md5`'i kullanıyoruz. MD5 güvenlik için artık uygun değildir, ama burada güvenlik değil, yalnızca dengeli dağılım istiyoruz; bunun için yeterlidir. `digest()` karmayı bayt dizisi olarak verir, `int.from_bytes` ilk 8 baytı bir tamsayıya çevirir.

Kod bir şeyi daha karşılaştırıyor: belgeleri aylara göre parçalara koysaydık, bu ay gelen 1.000 yeni belge nereye düşerdi?

```python
import hashlib
from collections import Counter


def parca_no(kimlik, parca_sayisi):
    ozet = hashlib.md5(kimlik.encode()).digest()
    return int.from_bytes(ozet[:8], "big") % parca_sayisi


kimlikler = [f"belge-{i}" for i in range(10_000)]
dagilim = Counter(parca_no(k, 4) for k in kimlikler)
print("karma ile:", dict(sorted(dagilim.items())))

aylar = ["2026-08", "2026-09", "2026-10", "2026-11"]
aralik_parcasi = {ay: no for no, ay in enumerate(aylar)}
yeni_yazmalar = ["2026-11"] * 1_000
print("aralık ile yeni yazmalar:", Counter(aralik_parcasi[ay] for ay in yeni_yazmalar))
print("karma ile yeni yazmalar :",
      dict(sorted(Counter(parca_no(f"yeni-{i}", 4) for i in range(1_000)).items())))
```

```text
karma ile: {0: 2477, 1: 2515, 2: 2475, 3: 2533}
aralık ile yeni yazmalar: Counter({3: 1000})
karma ile yeni yazmalar : {0: 262, 1: 228, 2: 239, 3: 271}
```

İlk satır karma ile parçalamanın güçlü yanını gösteriyor: 10.000 belge dört parçaya neredeyse eşit, 2.475 ile 2.533 arasında dağıldı. Kimlikler `belge-0`, `belge-1` gibi sıralı olsa da karma fonksiyonu onları karıştırır. Üçüncü satır, yeni gelen belgelerin de dört parçaya eşit dağıldığını gösteriyor: yazma yükü dört makineye bölünüyor.

Karma ile parçalamanın zayıf yanı ise şekilde görülüyor: benzer vektörler parçalara rastgele dağılır. Bir sorgunun en yakın komşuları her parçada olabilir, bu yüzden her sorgu bütün parçalara gitmek zorundadır. Parça sayısı arttıkça bu, [kuyruk gecikmesini](./distributed-vector-search) büyütür.

::: warning Python'un yerleşik hash() fonksiyonuyla parça seçmek
Python'un yerleşik `hash()` fonksiyonu metinler için her süreçte farklı sonuç verir: Python belgelerine göre `PYTHONHASHSEED` ayarlanmadıkça `str` ve `bytes` karmaları rastgele bir tohumla hesaplanır. Aynı komutu üç kez çalıştırdığımızda `hash("belge-1") % 4` sırasıyla 2, 3 ve 1 verdi. Parça seçimini `hash()` ile yaparsanız, uygulama yeniden başladığında aynı belgeyi başka bir parçada arar ve bulamaz. Parça seçimi için `hashlib` gibi her çalıştırmada aynı sonucu veren bir karma kullanın.
:::

## Aralık ile parçalama

Aralık ile parçalamada (**range sharding**) her parça, anahtarın belli bir aralığından sorumludur: ağustos belgeleri birinci parçaya, eylül belgeleri ikinci parçaya gibi. Kimlik aralıkları da (1–1.000.000, 1.000.001–2.000.000) aynı mantıkla kullanılabilir.

Bunun bir yararı vardır: "yalnızca son ayın belgelerinde ara" gibi bir sorgu tek bir parçaya gider. Eski verileri silmek de kolaylaşır: süresi dolan bir ayın parçası bütünüyle kaldırılır.

Ama yukarıdaki koddaki ikinci satır, en büyük sorununu gösteriyor: bu ay gelen 1.000 yeni belgenin 1.000'i de son parçaya düştü. Bütün yazma yükünü tek bir makine taşır, diğerleri boş durur. Buna yazma sıcak noktası (**write hotspot**) denir. Zamana ya da sürekli artan bir kimliğe göre aralık parçalaması, yazmaların yoğun olduğu sistemlerde bu yüzden dikkatli kullanılmalıdır.

::: tip Akılda tutun
Karma ile parçalama veriyi ve yazmaları dengeli dağıtır, ama her sorguyu bütün parçalara gönderir. Aralık ile parçalama bazı sorguları tek parçaya indirir, ama zamana göre bölünce yazmaları tek parçaya yığar.
:::

## Anlamsal (küme tabanlı) parçalama

Vektörlere özgü bir yol da anlamsal parçalamadır: benzer vektörleri aynı parçaya koymak. Önce vektörler kümelere ayrılır (en bilinen yöntem k-ortalamalar, **k-means**, kümelemedir; Makine öğrenmesi bölümünde, Bölüm 4'te anlatılacak). Her kümenin bir merkez vektörü olur ve her parça bir kümeyi taşır. Yeni bir vektör, merkezi kendisine en yakın olan parçaya gider.

Bu, tek makinedeki [IVF](./ivf) indeksinin makinelere yayılmış halidir. IVF'de vektörler kümelere ayrılır ve sorgu yalnızca en yakın birkaç kümeye bakar; burada kümeler ayrı makinelerde durur ve sorgu yalnızca en yakın birkaç parçaya gönderilir. Kazanç büyüktür: on parçadan yalnızca ikisine giden bir sorgu, sekiz makineyi hiç meşgul etmez ve daha az parçayı beklediği için kuyruk gecikmesinden daha az etkilenir.

Bedeli duyarlılıktır. Sorgu iki kümenin sınırına yakınsa, en yakın komşularının bir kısmı bakılmayan parçada kalabilir. Aşağıdaki kod bunu üç konulu iki boyutlu bir örnekle ölçüyor. Gerçek gömme vektörleri yüzlerce boyutludur; iki boyut, durumu düzlemde düşünebilmek için seçildi. Her konunun bir merkezi var ve her nokta, kendisine en yakın merkezin parçasına konuyor. Sorgu önce merkezlerle karşılaştırılıyor, sonra yalnızca en yakın 1, 2 ya da 3 parçada aranıyor. `math.dist` iki nokta arasındaki [Öklid uzaklığını](./euclidean-distance) hesaplar.

```python
import heapq
import math
import random

random.seed(11)
merkezler = {"spor": (1.0, 1.0), "ekonomi": (5.0, 1.0), "sağlık": (3.0, 4.0)}
parcalar = {ad: [] for ad in merkezler}
kimlik = 0
for ad, (mx, my) in merkezler.items():
    for _ in range(300):
        nokta = (random.gauss(mx, 0.9), random.gauss(my, 0.9))
        en_yakin = min(merkezler, key=lambda m: math.dist(nokta, merkezler[m]))
        parcalar[en_yakin].append((kimlik, nokta))
        kimlik += 1

print({ad: len(p) for ad, p in parcalar.items()})


def ara(sorgu, k, bakilan_parca):
    sirali = sorted(merkezler, key=lambda m: math.dist(sorgu, merkezler[m]))[:bakilan_parca]
    adaylar = [(math.dist(sorgu, n), i) for m in sirali for i, n in parcalar[m]]
    return {i for _, i in heapq.nsmallest(k, adaylar)}


k = 10
sorgular = [(random.uniform(0, 6), random.uniform(0, 5)) for _ in range(300)]
for bakilan in (1, 2, 3):
    bulunan = sum(len(ara(s, k, bakilan) & ara(s, k, 3)) for s in sorgular)
    print(f"{bakilan} parçaya bakınca duyarlılık {bulunan / (len(sorgular) * k):.3f}")
```

```text
{'spor': 296, 'ekonomi': 300, 'sağlık': 304}
1 parçaya bakınca duyarlılık 0.935
2 parçaya bakınca duyarlılık 0.994
3 parçaya bakınca duyarlılık 1.000
```

Kodu okuyalım:

- Her konunun merkezi etrafına `random.gauss` ile 300 nokta serpiliyor. Bir nokta kendi konusunun merkezinden uzağa düşüp başka bir merkeze daha yakın olabilir; o zaman o merkezin parçasına gider. Parça boyları bu yüzden tam 300 değil.
- `ara`, merkezleri sorguya uzaklığa göre sıralar ve ilk `bakilan_parca` tanesinin noktalarını aday yapar. Üç parçanın hepsine bakmak, kesin aramaya eşittir ve doğru cevap olarak kullanılır.
- Sorgular haritanın her yerine rastgele dağıtıldı; bir kısmı bu yüzden iki kümenin arasına düşüyor.

Tek parçaya bakmak doğru komşuların yaklaşık %6,5'ini kaçırıyor: bunlar, sınırdaki sorguların öbür parçada kalan komşularıdır. İki parçaya bakmak kaybı %1'in altına indiriyor. Bu takas, IVF'deki `nprobe` ayarıyla aynıdır ve aynı yolla ölçülür: kaç parçaya bakılacağını, kendi sorgularınızda duyarlılık ve gecikmeyi ölçerek seçin.

Anlamsal parçalamanın iki ek sorunu vardır. Birincisi denge: bir konu çok popülerse onun parçası diğerlerinden büyük olur. İkincisi zaman: yeni belgeler eski kümelere uymamaya başlarsa (örneğin yeni bir ürün çıktıysa) kümelerin ve parçaların yeniden düzenlenmesi gerekir. Gömme vektörlerinin zamanla değişmesi [Gömme kayması](./embedding-drift) konusunda anlatılır.

::: tip Akılda tutun
Anlamsal parçalama sorguyu yalnızca en yakın parçalara gönderir ve iş yükünü azaltır, ama sınırdaki komşuları kaçırabilir. Kaç parçaya bakılacağını duyarlılığı ölçerek seçin.
:::

## Kiracıya göre parçalama

Bir uygulama birçok müşteriye hizmet veriyorsa, her müşteriye kiracı (**tenant**) denir ve verileri birbirinden ayrı tutulmalıdır. Kiracıya göre parçalamada (**tenant-based sharding**) parçalama anahtarı kiracı kimliğidir: bir kiracının bütün vektörleri aynı parçaya gider.

Bunun güçlü yanları vardır. Bir kiracının sorgusu yalnızca kendi parçasına gider; dağıt-topla gerekmez. Bir kiracı ayrıldığında verisini silmek kolaydır. Bir kiracının verisinin başka bir kiracının aramasına karışması, yapı gereği zorlaşır.

Zayıf yanı dengedir. Kiracıların boyları çok farklıysa, büyük bir kiracı tek başına bir parçayı şişirir. Aşağıdaki kod bir büyük, bir orta ve 56 küçük kiracıyı karma ile dört parçaya dağıtıyor. Bu kez karmaya belge kimliği değil, kiracı adı giriyor:

```python
import hashlib
from collections import Counter


def parca_no(anahtar, parca_sayisi):
    ozet = hashlib.md5(anahtar.encode()).digest()
    return int.from_bytes(ozet[:8], "big") % parca_sayisi


kiraci_boyutlari = {"buyuk-banka": 600_000, "orta-magaza": 120_000}
kiraci_boyutlari.update({f"kucuk-{i}": 5_000 for i in range(56)})

yuk = Counter()
for kiraci, belge_sayisi in kiraci_boyutlari.items():
    yuk[parca_no(kiraci, 4)] += belge_sayisi

toplam = sum(yuk.values())
for no in range(4):
    print(f"parça {no}: {yuk[no]:>7,} belge (%{100 * yuk[no] / toplam:4.1f})")
print("en büyük kiracının parçası:", parca_no("buyuk-banka", 4))
```

```text
parça 0: 235,000 belge (%23.5)
parça 1:  70,000 belge (% 7.0)
parça 2:  35,000 belge (% 3.5)
parça 3: 660,000 belge (%66.0)
en büyük kiracının parçası: 3
```

Bir milyon belgenin %66'sı tek bir parçada. Karma fonksiyonu kiracıları dengeli dağıttı, ama kiracıların kendisi dengeli değildi: büyük kiracı tek başına 600.000 belge taşıyor ve bölünemiyor. Bu parçayı taşıyan makine diğerlerinden daha çok bellek ister, sorgularının çoğu da o makineye gider. Buna sıcak parça (**hot shard**) denir.

Sıcak parçanın üç yaygın çaresi vardır, ve her biri farklı bir şekilde işe yarar:

- **Büyük kiracıya kendi parçalarını vermek.** En büyük birkaç kiracı ayrı parçalara alınır ve içlerinde karma ile bölünür. Küçük kiracılar ise ortak parçaları paylaşır. Böylece hiçbir parça tek bir kiracı yüzünden şişmez.
- **Parçalama anahtarını birleştirmek.** Anahtar yalnızca kiracı değil, `kiracı + belge kimliği` olur. Büyük kiracının belgeleri birkaç parçaya yayılır; bedeli, o kiracının sorgularının artık birkaç parçaya gitmesidir.
- **Parça sayısını kiracı sayısından bağımsız tutmak.** Kiracı başına bir parça açmak, binlerce kiracıda binlerce küçük parça demektir; her parçanın sabit bir ek yükü vardır. Çoğu sistemde kiracılar az sayıda parçaya paylaştırılır ve parça içinde kiracı kimliğiyle filtrelenir.

::: danger Kiracı yalıtımını yalnızca filtreye bırakmak
Birçok kiracı aynı parçayı paylaşıyorsa, bir kiracının aramasında başka kiracıların belgelerini dışarıda tutan tek şey kiracı filtresidir. Bu filtre sorgu kodunda unutulursa ya da bir hata yüzünden boş kalırsa, arama bütün kiracıların vektörleri arasında yapılır ve başka müşterilerin belgeleri sonuçlarda görünür. Filtreyi uygulama kodunun her sorguda eklemesine güvenmeyin: kiracı kimliğini kimlik doğrulamadan gelen bilgiden zorunlu olarak ekleyen tek bir katman kurun, filtresiz sorguları reddedin ve yalıtımı otomatik testlerle denetleyin. Yalıtım gereksinimi çok sıkıysa, kiracıya kendi koleksiyonunu ya da parçasını verin.
:::

## Parça sayısını değiştirmek

Veri büyüdükçe parça sayısını artırmanız gerekir. Karma ile parçalamada bu masum bir değişiklik gibi görünür, ama `karma(kimlik) mod parça_sayısı` formülünde parça sayısı değişince neredeyse her belgenin parçası değişir. Dört parçadan beşe geçerken bir belgenin yerinde kalması için karmasının 4'e ve 5'e bölümünden kalanların aynı olması gerekir; bu, belgelerin yalnızca yaklaşık beşte birinde olur. Gerisi taşınmalıdır: ağ üzerinden kopyalanmalı ve yeni parçada yeniden indekslenmelidir. Vektör indekslerinde bu iş pahalıdır, çünkü taşınan her vektör yeni parçanın indeksine yeniden eklenir. Buna yeniden parçalama (**resharding**) denir.

Bu bedeli azaltmanın bilinen yolu tutarlı karmadır (**consistent hashing**). Karma değerlerinin bütün aralığını bir çember gibi düşünün. Hem parçalar hem de belgeler aynı karma fonksiyonuyla bu çemberin üstüne yerleştirilir. Her belge, çemberde saat yönünde ilerlediğinde karşılaştığı ilk parçaya aittir. Yeni bir parça eklendiğinde yalnızca, yeni parça ile ondan önceki parça arasındaki yaydaki belgeler el değiştirir.

<VecConsistentHashRingDiagram />

Gerçek uygulamalarda her parça çembere tek bir noktayla değil, yüzlerce "sanal düğümle" yerleştirilir. Tek noktalı bir halkada yaylar rastgele uzunlukta olur ve parçalar dengesiz dolar; çok sayıda sanal düğüm bu dengesizliği yumuşatır.

Aşağıdaki kod iki yolu karşılaştırıyor: 10.000 belgeyi önce 4, sonra 5 parçaya dağıtıp yeri değişen belgelerin oranını sayıyor. Halka için `bisect.bisect` kullanılıyor: sıralı bir listede, verilen sayıdan büyük ilk elemanın konumunu bulur. Bu, "saat yönünde ilk parçayı bul" işinin ta kendisidir. Listenin sonunu geçerse `%` ile başa döner, çünkü çember kapalıdır.

```python
import bisect
import hashlib
from collections import Counter


def karma(metin):
    return int.from_bytes(hashlib.md5(metin.encode()).digest()[:8], "big")


class KarmaHalkasi:
    def __init__(self, parcalar, sanal_dugum=100):
        self.noktalar = sorted(
            (karma(f"{parca}#{i}"), parca) for parca in parcalar for i in range(sanal_dugum)
        )
        self.konumlar = [konum for konum, _ in self.noktalar]

    def parca_bul(self, kimlik):
        sira = bisect.bisect(self.konumlar, karma(kimlik)) % len(self.noktalar)
        return self.noktalar[sira][1]


kimlikler = [f"belge-{i}" for i in range(10_000)]

once = {k: karma(k) % 4 for k in kimlikler}
sonra = {k: karma(k) % 5 for k in kimlikler}
tasinan = sum(once[k] != sonra[k] for k in kimlikler)
print(f"mod ile 4→5 parça: taşınan %{100 * tasinan / len(kimlikler):.1f}")

halka4 = KarmaHalkasi(["p0", "p1", "p2", "p3"])
halka5 = KarmaHalkasi(["p0", "p1", "p2", "p3", "p4"])
tasinan = sum(halka4.parca_bul(k) != halka5.parca_bul(k) for k in kimlikler)
print(f"halka ile 4→5 parça: taşınan %{100 * tasinan / len(kimlikler):.1f}")
print("halkada yeni dağılım:", dict(sorted(Counter(halka5.parca_bul(k) for k in kimlikler).items())))
```

```text
mod ile 4→5 parça: taşınan %79.7
halka ile 4→5 parça: taşınan %19.2
halkada yeni dağılım: {'p0': 2112, 'p1': 2308, 'p2': 1601, 'p3': 2059, 'p4': 1920}
```

- `KarmaHalkasi` her parçayı `p0#0`, `p0#1` … gibi 100 ayrı adla karmalayıp çembere 100 kez yerleştirir; bunlar sanal düğümlerdir. `noktalar` listesi, çemberdeki bütün noktaların sıralı halidir.
- `mod` ile 4'ten 5 parçaya geçmek belgelerin %79,7'sini taşıdı: yukarıda hesapladığımız "beşte dördü".
- Halka ile yalnızca %19,2'si taşındı. Bu, ideal değere yakındır: beşinci parça verinin beşte birini (%20) alacaksa, en az o kadar belgenin ona taşınması gerekir. Taşınan belgelerin hepsi yeni parçaya gitti; eski parçalar arasında hiçbir şey yer değiştirmedi.
- Son satır dengenin kusursuz olmadığını gösteriyor: `p2` 1.601, `p1` 2.308 belge aldı. Sanal düğüm sayısını artırmak bu farkı azaltır.

::: warning Parça sayısını küçük başlatıp sonra değiştirmeyi planlamak
Birçok sistemde parça sayısı koleksiyon kurulurken belirlenir ve sonradan değiştirmek ya hiç mümkün değildir ya da verinin yeniden dağıtılmasını gerektirir. "Şimdilik bir parça, büyüyünce artırırız" planı, büyüme geldiğinde tam kapasitede bir koleksiyonun yeniden kurulması anlamına gelebilir. Parça sayısını, birkaç yıllık büyümeyi kaldıracak şekilde baştan seçin; makine sayısını ise parçaları makineler arasında taşıyarak artırın.
:::

## Gerçek sistemlerde parçalama

Vektör veritabanları bu stratejileri farklı adlarla sunar. Aşağıdaki bilgiler Kasım 2026'daki resmi belgelerden alınmıştır.

**Qdrant**'ta bir koleksiyonun parça sayısı `shard_number` ile belirlenir; verilmezse, koleksiyon kurulduğu andaki düğüm sayısına eşit olur. Belgelere göre `shard_number` koleksiyonu yeniden oluşturmadan değiştirilemez; istisnası, 1.13.0 sürümünden beri yalnızca Qdrant Cloud'da sunulan yeniden parçalama özelliğidir. Belgeler, düğümlerin eşit kullanılması için parça sayısının düğüm sayısının katı olmasını ve düğüm başına en az iki parça kullanılmasını önerir. Böylece yeni bir düğüm eklendiğinde mevcut parçalardan bazıları ona taşınabilir. Qdrant'ın özel parçalama (**custom sharding**) modunda ise her noktanın hangi parçaya gideceğini siz bir parçalama anahtarıyla seçersiniz; bu, kiracıya göre parçalamanın doğrudan karşılığıdır. Belgeler, fiziksel parçalar çok kaynak tükettiği için bu anahtarın az sayıda farklı değer alması gerektiğini de not eder.

**Milvus** çok kiracılı uygulamalar için dört düzey tanımlar: veritabanı, koleksiyon, bölüm (**partition**) ve bölüm anahtarı (**partition key**). Belgelere göre ilk üç düzeyin sınırları vardır: varsayılan olarak en fazla 64 veritabanı, küme başına 65.536 koleksiyon ve koleksiyon başına 1.024 bölüm. Bölüm anahtarı düzeyi ise milyonlarca kiracıyı destekler: kiracılar, anahtarlarının karmasına göre sabit sayıda fiziksel bölüme dağıtılır ve sorgu kiracı anahtarıyla filtrelenir. Bu, yukarıdaki "kiracıları az sayıda parçaya paylaştırmak" çaresinin aynısıdır. Belgeler, bölüm anahtarı alanına bir skaler indeks kurulmasını önerir; aksi halde kiracı filtresi her varlığı tek tek denetlemek zorunda kalır.

Kendi kümenizi işletiyorsanız, parçaların ve kopyaların makinelere yerleştirilmesi çoğu zaman Kubernetes gibi bir küme yöneticisiyle yapılır. Bu konu Docker ve Kubernetes bölümünde (Bölüm 34) anlatılacak.

## Parça sayısını seçmek

Parça sayısı için tek bir doğru cevap yoktur, ama birkaç kural yön verir:

- **Bellekten başlayın.** [Vektör veritabanını ölçekleme](./vector-database-scaling) sayfasındaki hesapla toplam belleği bulun, bir makinenin kullanılabilir belleğine bölün. Bu, bugün gereken en az parça sayısıdır.
- **Büyümeyi ekleyin.** Birkaç yıllık beklenen büyümeyi hesaba katın, çünkü parça sayısını sonradan değiştirmek pahalıdır.
- **Çok fazla parçadan kaçının.** Her parçanın kendi indeksi, kendi ek yükü ve dağıt-topla aramada kendi cevap süresi vardır. Parça sayısı arttıkça her sorgu daha çok parçayı bekler ve kuyruk gecikmesi büyür.
- **Makine sayısının katı seçin.** Parçalar makinelere eşit dağılırsa hiçbir makine diğerlerinden çok yük taşımaz.

::: tip Akılda tutun
Parça sayısını bellek ihtiyacından ve beklenen büyümeden hesaplayın, makine sayısının katı seçin ve gereğinden fazla parça açmayın. Parçalama anahtarını, sorgularınızın çoğunu tek parçaya ya da az parçaya indirecek şekilde seçin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Parçalama | Sharding | Bir koleksiyonun verisini ayrık parçalara bölüp farklı makinelere koymak. |
| Parça | Shard | Verinin bir makineye ya da birime düşen bölümü. |
| Parçalama anahtarı | Shard key | Bir kaydın hangi parçaya gideceğini belirleyen alan. |
| Karma fonksiyonu | Hash function | Bir metni büyük, rastgele görünen ama her seferinde aynı olan bir sayıya çeviren fonksiyon. |
| Karma ile parçalama | Hash sharding | Parçayı anahtarın karmasının parça sayısına bölümünden kalanla seçmek. |
| Aralık ile parçalama | Range sharding | Her parçaya anahtarın belli bir aralığını vermek. |
| Anlamsal parçalama | Semantic (cluster-based) sharding | Benzer vektörleri, kümelere göre aynı parçaya koymak. |
| Kiracı | Tenant | Verisi diğerlerinden ayrı tutulması gereken müşteri ya da kullanıcı grubu. |
| Sıcak parça | Hot shard | Diğerlerinden çok daha fazla veri ya da yük taşıyan parça. |
| Yazma sıcak noktası | Write hotspot | Yeni yazmaların hepsinin tek bir parçaya yığılması. |
| Yeniden parçalama | Resharding | Parça sayısını değiştirip veriyi yeniden dağıtmak. |
| Tutarlı karma | Consistent hashing | Parça eklenince yalnızca küçük bir kısmın yer değiştirdiği, çember üstünde karma yöntemi. |
| Sanal düğüm | Virtual node | Dengeyi artırmak için bir parçanın çembere yerleştirilen çok sayıdaki noktasından biri. |

## Özet

::: tip Özet
- Parçalama veriyi böler, kopyalama çoğaltır. Büyük sistemler ikisini birlikte kullanır.
- Karma ile parçalama veriyi ve yazmaları dengeli dağıtır (10.000 belgede parça başına 2.475–2.533), ama her sorgu bütün parçalara gider. Parça seçimi için Python'un yerleşik `hash()` fonksiyonunu değil, `hashlib` gibi kararlı bir karma kullanın.
- Zamana göre aralık parçalaması bütün yeni yazmaları son parçaya yığar.
- Anlamsal parçalama sorguyu yalnızca en yakın parçalara gönderir; örneğimizde tek parçaya bakmak doğru komşuların yaklaşık %6,5'ini kaçırdı, iki parçaya bakmak %1'in altına indirdi.
- Kiracıya göre parçalama yalıtımı ve silmeyi kolaylaştırır, ama büyük bir kiracı sıcak parça yaratır. Kiracı yalıtımını tek bir zorunlu katmanda uygulayın.
- `mod` ile parça sayısını 4'ten 5'e çıkarmak belgelerin yaklaşık %80'ini taşır; tutarlı karma halkası yaklaşık %20'sini.
- Qdrant'ta `shard_number` sonradan değiştirilemez (Cloud'daki yeniden parçalama hariç, 1.13.0); Milvus'ta bölüm anahtarı milyonlarca kiracıyı az sayıda fiziksel bölümde tutar (belgeler, Kasım 2026).
:::

## Kaynaklar

- [Qdrant belgeleri: Distributed deployment](https://qdrant.tech/documentation/scaling/distributed_deployment/)
- [Milvus belgeleri: Multi-tenancy strategies](https://milvus.io/docs/multi_tenancy.md)
- [Elasticsearch belgeleri: _routing field](https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/mapping-routing-field)
- [Python belgeleri: PYTHONHASHSEED](https://docs.python.org/3/using/cmdline.html#envvar-PYTHONHASHSEED)
- [Python belgeleri: heapq](https://docs.python.org/3/library/heapq.html)
