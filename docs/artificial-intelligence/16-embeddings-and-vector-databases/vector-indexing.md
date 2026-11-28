---
title: Vektör indeksleme (Vector Indexing)
description: Vektör indeksinin ne işe yaradığı, dört temel indeks ailesi (düz, küme, çizge, nicemleme), duyarlılık-gecikme-bellek üçgeni, rastgele düzlemlerle kurulan küçük bir indeksle bu dengenin ölçülmesi, kurma süresi ve sorgu süresi, ekleme, silme ve mezar taşları, FAISS'in indeks seçme önerileri, tuzaklar.
---

# Vektör indeksleme (Vector Indexing)

Bir sorguya en yakın vektörleri bulmanın en basit yolu, sorguyu bütün vektörlerle tek tek karşılaştırmaktır. Bu yol kesindir ama vektör sayısıyla birlikte yavaşlar. Vektör indeksi, vektörleri önceden düzenleyerek her sorguda yalnızca küçük bir kısmına bakmayı sağlayan yapıdır. Bu sayfada indekslerin genel resmini, aralarındaki dengeyi ve güncelleme ile silmenin neden zor olduğunu göreceksiniz. Tek tek indeks türleri kendi sayfalarında ayrıntılı anlatılır.

::: info Bu konuda
- İndeks neden gerekir?
- Dört temel fikir: düz indeks, kümeler, çizgeler, nicemleme
- Duyarlılık, gecikme ve bellek üçgeni
- Küçük bir indeksle dengeyi ölçmek
- Kurma süresi ve sorgu süresi
- Ekleme, silme ve mezar taşları
- Hangi indeksle başlamalı?
:::

## İndeks neden gerekir?

Bir kütüphanede bir kitabı aradığınızı düşünün. Raflardaki bütün kitaplara tek tek bakabilirsiniz; sonunda mutlaka bulursunuz, ama çok uzun sürer. Kütüphaneler bu yüzden kitapları konularına göre raflara dizer: tarih kitabı arıyorsanız yalnızca tarih rafına bakarsınız. Raf düzeni bir indekstir. Kurulması emek ister, ama her aramayı kısaltır.

Vektör aramasında "bütün kitaplara bakmak", sorgu vektörünü her vektörle karşılaştırmaktır. n vektörünüz varsa ve her vektör d boyutluysa, bir sorgu yaklaşık n × d çarpma ister. 1 milyon vektör ve 768 boyutta bu, her sorgu için 768 milyon çarpmadır. Bu kaba kuvvet aramasına düz indeks (**flat index**) denir ve [Kesin en yakın komşu araması ve düz indeks](./exact-nearest-neighbor-search) konusunda ayrıntılı anlatılır.

İndeksler bu sayıyı küçültür. Karşılığında çoğu zaman bir şeyden vazgeçerler: bazen gerçek en yakın komşulardan birini kaçırırlar. Gerçek en yakın komşuların ne kadarının bulunduğuna duyarlılık (**recall**) denir. 10 gerçek komşudan 9'unu bulan bir indeksin duyarlılığı 0,9'dur. Bu tür indekslere yaklaşık en yakın komşu (ANN) indeksleri denir ([Yaklaşık en yakın komşu araması](./approximate-nearest-neighbor)).

## Dört temel fikir

Vektör indekslerinin çok sayıda türü vardır, ama çoğu dört fikrin üzerine kurulur:

<VecIndexingFamiliesDiagram />

**Düz indeks.** Hiçbir düzen kurmaz, her sorguda bütün vektörlere bakar. Sonuç kesindir. Başka indekslerin duyarlılığı ona göre ölçülür. FAISS belgeleri, kesin sonucu garanti eden tek indeksin düz indeks olduğunu açıkça yazar.

**Kümeler.** Vektörler önce birkaç bin gruba (kümeye) ayrılır, her kümenin bir merkezi vardır. Sorgu gelince önce sorguya en yakın birkaç küme merkezi bulunur, sonra yalnızca o kümelerdeki vektörlere bakılır. Bu fikrin en bilinen uygulaması IVF'dir (**inverted file index**); [IVF indeksi](./ivf) konusunda anlatılır.

**Çizgeler.** Her vektör, kendisine yakın birkaç vektöre bağlanır; ortaya bir yakınlık çizgesi (**graph**) çıkar. Arama bir noktadan başlar ve her adımda sorguya daha yakın bir komşuya geçer. HNSW (**Hierarchical Navigable Small World**) bu ailenin en yaygın üyesidir; [HNSW indeksi](./hnsw) konusunda anlatılır.

**Nicemleme.** Vektörler daha az bitle saklanır. Her sayı 4 bayt yerine 1 baytla ya da vektörün parçaları kısa kodlarla temsil edilir. Bellek küçülür, karşılaştırmalar hızlanır, ama hesap biraz kaba olur. Genel fikir [Vektör nicemleme](./vector-quantization), parça parça sıkıştırma ise [Çarpım nicemleme](./product-quantization) konusundadır.

Gerçek indeksler bu fikirleri sık sık birleştirir. [IVF-PQ indeksi](./ivf-pq) kümelemeyi ve çarpım nicemlemeyi birlikte kullanır: önce yakın kümeleri seçer, sonra o kümelerdeki sıkıştırılmış vektörlere bakar.

::: tip Akılda tutun
Her indeks, sorgu başına bakılan vektör sayısını ya da her vektörün kapladığı yeri azaltmaya çalışır. Kümeler ve çizgeler "nereye bakacağını" seçer, nicemleme "neye bakacağını" küçültür.
:::

## Duyarlılık, gecikme ve bellek üçgeni

Bir indeks seçerken üç hedefi birlikte düşünürsünüz: duyarlılık, gecikme (**latency**, bir sorgunun ne kadar sürdüğü) ve bellek. Üçünü birden en iyi yapan bir indeks yoktur; birini iyileştirmek çoğu zaman diğerlerinden birinden vazgeçmek demektir.

<VecIndexingTradeoffDiagram />

Bu üçgendeki konumlar kabadır, ama yönler bellidir:

- **Düz indeks** duyarlılıktan hiç vazgeçmez ve vektörlerin kendisi dışında ek bellek kullanmaz, ama gecikmesi vektör sayısıyla doğru orantılı büyür.
- **HNSW** düşük gecikme ve yüksek duyarlılık verir, ama komşuluk bağlantıları için ek bellek ister. FAISS belgeleri HNSW'nin bellek kullanımını vektör başına `(d * 4 + M * 2 * 4)` bayt olarak verir; burada `d` boyut, `M` her vektörün bağlantı sayısıdır. 768 boyut ve M = 32 için bu 3072 + 256 = 3328 bayttır.
- **IVF** ayarlarıyla üçgenin içinde kaydırılır: sorgu başına daha çok küme taramak duyarlılığı artırır ama gecikmeyi de artırır.
- **IVF-PQ** gibi nicemleme kullanan indeksler belleği birkaç kat küçültür ve hızlıdır, ama sıkıştırma yüzünden duyarlılık biraz düşer.

Gecikmenin nasıl ölçüldüğü [İndeks gecikmesi](./index-latency), duyarlılığın nasıl ölçüldüğü [İndeks duyarlılığı](./index-recall), ayarların bu üçgende nasıl seçildiği [İndeks iyileştirme](./index-optimization) konusunda anlatılır.

## Küçük bir indeksle dengeyi ölçmek

Bu dengeyi gözle görmek için standart kütüphaneyle çok basit bir indeks kuralım. Fikir şu: uzayda rastgele birkaç düzlem çizeriz. Her vektör her düzlemin ya bir yanında ya da öbür yanındadır. Hangi yanda olduğunu nokta çarpımının işaretinden anlarız: pozitifse 1, negatifse 0. 6 düzlem 6 bitlik bir kod verir ve aynı kodu alan vektörler aynı "kovaya" düşer. Birbirine yakın vektörler büyük olasılıkla aynı ya da çok benzer kovalara düşer. Bu yaklaşım, konuma duyarlı karma (**locality-sensitive hashing**, LSH) denilen yöntem ailesinin basit bir örneğidir.

Arama sırasında yalnızca sorgunun kovasına ve ona "yakın" kovalara bakarız. İki kovanın yakınlığını, kodlarında kaç bitin farklı olduğuyla ölçeriz. Buna Hamming uzaklığı denir: `101100` ile `101110` arasında yalnızca bir bit farklıdır. `yaricap` parametresi, kaç bit farka kadar kovalara bakılacağını belirler.

Veri, 20 merkezin çevresine dağılmış 2000 vektörden oluşuyor. Gerçek gömme vektörleri de tamamen rastgele dağılmaz, konulara göre öbeklenir; bu yüzden veriyi böyle ürettik.

```python
import heapq
import random
from collections import defaultdict

random.seed(7)
boyut, belge_sayisi, duzlem_sayisi, k = 16, 2000, 6, 10


def rastgele_vektor():
    return [random.gauss(0, 1) for _ in range(boyut)]


def nokta(a, b):
    return sum(x * y for x, y in zip(a, b))


merkezler = [rastgele_vektor() for _ in range(20)]
vektorler = []
for _ in range(belge_sayisi):
    m = random.choice(merkezler)
    vektorler.append([x + random.gauss(0, 0.5) for x in m])
duzlemler = [rastgele_vektor() for _ in range(duzlem_sayisi)]


def kova_kodu(v):
    return tuple(1 if nokta(d, v) >= 0 else 0 for d in duzlemler)


kovalar = defaultdict(list)
for i, v in enumerate(vektorler):
    kovalar[kova_kodu(v)].append(i)
print("kurulumda düzlem çarpımı:", belge_sayisi * duzlem_sayisi, "| dolu kova:", len(kovalar))


def kesin_ara(sorgu):
    return set(heapq.nlargest(k, range(belge_sayisi), key=lambda i: nokta(sorgu, vektorler[i])))


def indeksle_ara(sorgu, yaricap):
    kod = kova_kodu(sorgu)
    adaylar = [i for kova, uyeler in kovalar.items()
               if sum(a != b for a, b in zip(kova, kod)) <= yaricap for i in uyeler]
    secilen = heapq.nlargest(k, adaylar, key=lambda i: nokta(sorgu, vektorler[i]))
    return set(secilen), len(adaylar)


sorgular = [[x + random.gauss(0, 0.5) for x in random.choice(merkezler)] for _ in range(50)]
gercekler = [kesin_ara(s) for s in sorgular]
print(f"kesin arama: sorgu başına {belge_sayisi} uzaklık, duyarlılık 1.00")
for yaricap in [0, 1, 2, 3]:
    toplam_duyarlilik = toplam_aday = 0
    for sorgu, gercek in zip(sorgular, gercekler):
        bulunan, aday_sayisi = indeksle_ara(sorgu, yaricap)
        toplam_duyarlilik += len(bulunan & gercek) / k
        toplam_aday += aday_sayisi
    print(f"yarıçap {yaricap}: sorgu başına ~{toplam_aday // len(sorgular)} uzaklık, "
          f"duyarlılık {toplam_duyarlilik / len(sorgular):.2f}")
```

```text
kurulumda düzlem çarpımı: 12000 | dolu kova: 60
kesin arama: sorgu başına 2000 uzaklık, duyarlılık 1.00
yarıçap 0: sorgu başına ~68 uzaklık, duyarlılık 0.34
yarıçap 1: sorgu başına ~307 uzaklık, duyarlılık 0.70
yarıçap 2: sorgu başına ~745 uzaklık, duyarlılık 0.90
yarıçap 3: sorgu başına ~1296 uzaklık, duyarlılık 0.98
```

Kodun parçaları şunlar:

- `kova_kodu`, bir vektörün 6 düzlemin her birine göre hangi yanda olduğunu bir bit dizisine çevirir. 6 bit 2⁶ = 64 farklı kova demektir; çıktıya göre bunların 60'ı dolu.
- Kurulum, her vektör için 6 nokta çarpımı yaptı: 2000 × 6 = 12.000 işlem. Bu bedel bir kez ödenir.
- `kesin_ara` düz indekstir: her sorguda 2000 vektörün hepsine bakar. Bulduğu 10 vektör "gerçek" komşulardır.
- `indeksle_ara`, Hamming uzaklığı `yaricap` değerini aşmayan kovalardaki vektörleri aday olarak toplar ve yalnızca onlar arasında en yakın 10'u seçer.
- Duyarlılık, bulunan 10 vektörden kaçının gerçek komşular arasında olduğudur. 50 sorgunun ortalaması alındı.

Sonuç, üçgenin küçük bir modelidir. Yalnızca kendi kovasına bakan indeks sorgu başına 2000 yerine yaklaşık 68 vektörle karşılaştırma yaptı, yani yaklaşık 30 kat daha az iş, ama gerçek komşuların ancak üçte birini buldu. Yarıçapı büyüttükçe bakılan aday sayısı ve duyarlılık birlikte arttı. Yarıçap 3'te duyarlılık 0,98'e çıktı, ama artık vektörlerin yarısından fazlasına bakılıyordu. Bellek tarafında indeks yalnızca kova listelerini ve 6 düzlemi tutuyor; ek yük küçük.

Gerçek ANN indeksleri bu basit örnekten çok daha iyidir: HNSW ya da IVF, aynı duyarlılığa çok daha az karşılaştırmayla ulaşır. Ama dengenin biçimi aynıdır: daha çok yere bakmak, daha yüksek duyarlılık ve daha yüksek gecikme demektir.

::: tip Akılda tutun
Bir ANN indeksinin ayarı, sorgu başına kaç adaya bakılacağını belirler. Duyarlılığı ve bakılan aday sayısını birlikte ölçün; birini diğeri olmadan raporlamak anlamsızdır.
:::

## Kurma süresi ve sorgu süresi

İndeksin bedeli iki zamanda ödenir. Kurma süresi (**build time**) bir kez ödenir: vektörler kümelere ayrılır, çizge bağlantıları kurulur ya da kod kitapları öğrenilir. Sorgu süresi (**query time**) ise her aramada ödenir.

İndeks aileleri bu bedeli farklı paylaştırır. IVF ve çarpım nicemleme kullanan indeksler kurulmadan önce eğitilmelidir (**training**): küme merkezleri ya da kod kitapları örnek vektörlerden öğrenilir. FAISS belgeleri, K kümeli bir IVF indeksi için 30 × K ile 256 × K arasında eğitim vektörü önerir; 65.536 kümelik bir indeks için bu yaklaşık 2 milyon ile 16,8 milyon vektör demektir. Aynı belgeler HNSW'nin eğitim gerektirmediğini de belirtir: vektörler geldikçe çizgeye eklenir.

Eğitimin bir sonucu daha vardır. Küme merkezleri eğitimdeki verilere göre öğrenilir. Sonradan eklenen veriler çok farklıysa (örneğin yeni bir dilde ya da yeni bir konuda belgeler), kümeler dengesizleşir ve duyarlılık düşebilir. Bu durumda indeksi yeni verilerle yeniden eğitmek gerekir.

Kurma süresi küçük bir ayrıntı gibi görünebilir, ama gömme modelini değiştirdiğinizde bütün vektörleri yeniden üretmeniz ve indeksi baştan kurmanız gerekir. Milyonlarca vektörde bu saatler sürebilir; planınızda buna yer açın ([Gömme kayması](./embedding-drift)).

## Ekleme, silme ve mezar taşları

Bir indeks çoğu zaman sabit bir veri kümesi için en iyi biçimde kurulur. Veri değiştikçe yapının bozulmadan güncellenmesi gerekir ve bu her indekste kolay değildir.

**Ekleme.** HNSW'de yeni bir vektör çizgeye kendi komşularıyla bağlanarak eklenir. IVF'de yeni vektör en yakın kümeye konur; küme merkezleri değişmez.

**Silme.** Asıl zorluk buradadır. Çizge tabanlı bir indekste bir düğümü çıkarmak, ona bağlı yolları koparır; başka düğümlere ulaşmak zorlaşabilir. FAISS belgeleri, FAISS'in HNSW indeksinin vektör silmeyi desteklemediğini açıkça yazar. Birçok sistem bu yüzden silme işlemini bir işaretle yapar: kayıt yapıda kalır, ama "silindi" diye işaretlenir ve sonuçlardan atılır. Bu işarete mezar taşı (**tombstone**) denir. Örneğin hnswlib kütüphanesinin `mark_deleted` metodu, belgesindeki ifadeyle bir öğeyi silinmiş olarak işaretler ve arama sonuçlarından çıkarır; `replace_deleted` seçeneği de silinmiş öğelerin yerine yenilerini koyarak bellekten tasarruf etmeye izin verir.

**Güncelleme.** Bir vektörü güncellemek çoğu zaman eskisini silip yenisini eklemek demektir.

<VecIndexingTombstoneDiagram />

Mezar taşlarının bir bedeli vardır. İşaretli kayıtlar bellekte yer kaplamaya devam eder ve arama sırasında dolaşılır, ama sonuca giremez. Silinenler çoğaldıkça indeks hem büyür hem yavaşlar. Bu yüzden sistemler belirli aralıklarla sıkıştırma (**compaction**) yapar ya da indeksi baştan kurar. Aşağıdaki sınıf bu fikri basit bir listeyle modelliyor:

```python
import math


class MezarTasliIndeks:
    def __init__(self, sikistirma_esigi=0.3):
        self.kimlikler = []
        self.vektorler = []
        self.silinenler = set()
        self.sikistirma_esigi = sikistirma_esigi

    def ekle(self, kimlik, vektor):
        self.kimlikler.append(kimlik)
        self.vektorler.append(vektor)

    def sil(self, kimlik):
        self.silinenler.add(kimlik)
        if len(self.silinenler) / len(self.kimlikler) > self.sikistirma_esigi:
            self.sikistir()

    def sikistir(self):
        kalanlar = [(k, v) for k, v in zip(self.kimlikler, self.vektorler) if k not in self.silinenler]
        print(f"  sıkıştırma: {len(self.kimlikler)} kayıttan {len(kalanlar)} kayda")
        self.kimlikler = [k for k, _ in kalanlar]
        self.vektorler = [v for _, v in kalanlar]
        self.silinenler.clear()

    def ara(self, sorgu, k=2):
        sirali = sorted(zip(self.kimlikler, self.vektorler), key=lambda kv: math.dist(sorgu, kv[1]))
        return [kimlik for kimlik, _ in sirali if kimlik not in self.silinenler][:k]


indeks = MezarTasliIndeks()
for i, v in enumerate([(1, 1), (1, 2), (2, 1), (8, 8), (9, 8), (8, 9), (5, 5), (4, 6)]):
    indeks.ekle(f"b{i}", v)

print(indeks.ara((1, 1)))
indeks.sil("b0")
print(indeks.ara((1, 1)), "| mezar taşları:", sorted(indeks.silinenler))
indeks.sil("b1")
indeks.sil("b2")
print(indeks.ara((1, 1)), "| kayıt:", len(indeks.kimlikler), "| mezar taşları:", sorted(indeks.silinenler))
```

```text
['b0', 'b1']
['b1', 'b2'] | mezar taşları: ['b0']
  sıkıştırma: 8 kayıttan 5 kayda
['b6', 'b7'] | kayıt: 5 | mezar taşları: []
```

`math.dist` iki nokta arasındaki düz çizgi uzaklığını, yani Öklid uzaklığını hesaplar ([Öklid uzaklığı](./euclidean-distance)). `sil` kaydı listeden çıkarmaz, yalnızca `silinenler` kümesine ekler. `ara` her kaydı yine sıralar, ama mezar taşı olanları sonuçtan atar.

İlk aramada `(1, 1)` noktasına en yakın iki kayıt `b0` ve `b1` çıktı. `b0` silinince sonuçta yerini `b2` aldı, ama `b0` hala listede duruyor. `b1` silindiğinde silinen oranı 2/8 = 0,25'ti ve eşiği aşmadı. `b2` de silinince oran 3/8 = 0,375 oldu, 0,3 eşiğini geçti ve sıkıştırma çalıştı: 8 kayıt 5'e indi, mezar taşları temizlendi. Sol alt köşedeki üç nokta da silindiği için `(1, 1)` noktasına en yakın kayıtlar artık ortadaki `b6` ve `b7`.

::: warning Silinen veri hemen kaybolmaz
Mezar taşı kullanan bir sistemde silinen kayıt, sıkıştırma çalışana kadar bellekte ve diskte durur. Kullanıcı verisini silme yükümlülüğünüz varsa, kullandığınız sistemin silinen veriyi ne zaman gerçekten temizlediğini belgelerinden öğrenin; yedekleri de unutmayın ([Vektör depolama](./vector-storage)).
:::

::: tip Akılda tutun
Sık güncellenen veride indeks zamanla bozulur: mezar taşları birikir, kümeler dengesizleşir. Silinenlerin oranını izleyin ve sıkıştırmayı ya da yeniden kurmayı planlı bir iş olarak yapın.
:::

## Hangi indeksle başlamalı?

Doğru indeks verinizin büyüklüğüne, bellek bütçenize ve kabul edebileceğiniz duyarlılık kaybına bağlıdır. Yine de makul bir başlangıç sırası vardır.

Vektör sayınız küçükse (birkaç on bine kadar), düz indeksle başlayın. Hem kesindir hem de hiçbir ayar gerektirmez. Gecikme kabul edilemez hale geldiğinde bir ANN indeksine geçin ve duyarlılığı düz indeksin sonuçlarıyla karşılaştırarak ölçün.

Bellek yetiyorsa ve düşük gecikme önemliyse, birçok vektör veritabanının desteklediği HNSW iyi bir başlangıçtır; Wikipedia'daki özete göre güncel karşılaştırmalarda en iyi sonuç veren yöntemler arasındadır. Bellek darsa, nicemleme kullanan indekslere (IVF-PQ, skaler ya da ikili nicemleme) bakın.

FAISS belgeleri veri büyüklüğüne göre somut öneriler de verir. Örneğin 1 milyondan az vektör için, küme sayısı K'nin 4 × √N ile 16 × √N arasında seçildiği bir IVF indeksi önerir; N burada vektör sayısıdır. 1 milyon vektörde √N = 1000 olduğundan bu 4000 ile 16.000 küme demektir. Daha büyük veri için küme sayısını büyütür ve eğitimin yavaşlayacağını not eder. Bu öneriler FAISS'e özgüdür; başka bir sistem kullanıyorsanız onun belgelerine bakın. FAISS'in kendisi [FAISS kütüphanesi](./faiss) konusunda anlatılır.

::: warning Varsayılan ayarlar sizin verinize göre seçilmedi
Bir indeksin varsayılan parametreleri genel bir başlangıç noktasıdır. Sizin verinizde duyarlılık beklediğinizden düşük olabilir. Kendi verinizden birkaç yüz sorgu seçin, gerçek komşularını düz indeksle bulun ve indeksin bunların ne kadarını bulduğunu ölçün. Ölçmeden ayar değiştirmek, kör uçuştur.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| İndeks | Index | Aramayı hızlandırmak için vektörleri önceden düzenleyen yapı. |
| Düz indeks | Flat index | Her sorguda bütün vektörlere bakan, kesin sonuç veren yapı. |
| Yaklaşık en yakın komşu | Approximate nearest neighbor (ANN) | Biraz doğruluktan vazgeçip aramayı hızlandıran yöntemler. |
| Duyarlılık | Recall | Gerçek en yakın komşuların bulunan oranı. |
| Gecikme | Latency | Bir sorgunun cevaplanma süresi. |
| Konuma duyarlı karma | Locality-sensitive hashing (LSH) | Yakın vektörleri büyük olasılıkla aynı kovaya düşüren karma yöntemleri. |
| Hamming uzaklığı | Hamming distance | İki bit dizisinde farklı olan bitlerin sayısı. |
| Kurma süresi | Build time | İndeksin bir kez kurulması için gereken süre. |
| Eğitim | Training | Küme merkezlerinin ya da kod kitaplarının örnek vektörlerden öğrenilmesi. |
| Mezar taşı | Tombstone | Silinmiş kaydı yapıdan çıkarmadan işaretleyen not. |
| Sıkıştırma | Compaction | Mezar taşlı kayıtları gerçekten temizleyip yapıyı yeniden düzenlemek. |

## Özet

::: tip Özet
- Vektör indeksi, her sorguda bütün vektörlere bakmamak için vektörleri önceden düzenler. Düz indeks kesindir ama sorgu başına n × d çarpma ister.
- İndekslerin çoğu dört fikre dayanır: düz arama, kümeler (IVF), çizgeler (HNSW) ve nicemleme (PQ); gerçek indeksler bunları birleştirir.
- Duyarlılık, gecikme ve bellek arasında bir denge vardır. Daha çok adaya bakmak duyarlılığı da gecikmeyi de artırır.
- FAISS belgelerine göre HNSW vektör başına `(d * 4 + M * 2 * 4)` bayt kullanır, eğitim gerektirmez ama FAISS'te silmeyi desteklemez; IVF ise 30 × K ile 256 × K arası eğitim vektörü ister.
- Silme çoğu zaman mezar taşıyla yapılır; silinenler sıkıştırma ya da yeniden kurma çalışana kadar yer kaplar.
- Küçük veride düz indeksle başlayın; ANN'e geçtiğinizde duyarlılığı kendi verinizde düz indekse göre ölçün.
:::

## Kaynaklar

- [FAISS wiki: Guidelines to choose an index](https://github.com/facebookresearch/faiss/wiki/Guidelines-to-choose-an-index)
- [hnswlib README (GitHub)](https://github.com/nmslib/hnswlib)
- [Wikipedia: Vector database](https://en.wikipedia.org/wiki/Vector_database)
