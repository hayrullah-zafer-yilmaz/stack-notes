---
title: IVF-PQ indeksi (IVF-PQ)
description: IVF ile çarpım nicemlemenin birleşimi; kaba nicemleyici ve artık vektörlerin PQ ile kodlanması, ekleme ve arama adımları, Python ile IVF-PQ ve nprobe ile yeniden skorlamanın birlikte ölçülmesi, vektör başına bellek hesabı, FAISS fabrika dizeleri (IVF4096,PQ64 ve benzerleri), çalıştırılmış FAISS örneği, ne zaman seçileceği ve tuzaklar.
---

# IVF-PQ indeksi (IVF-PQ)

[IVF indeksi](./ivf) bir sorguda kaç vektöre bakılacağını azaltır. [Çarpım nicemleme](./product-quantization) ise her vektörün kapladığı yeri azaltır. IVF-PQ ikisini birleştirir: vektörleri kümelere ayırır ve her kümenin listesinde vektörlerin kendisi yerine kısa PQ kodları saklar. Milyarlarca vektörün tek bir makinenin belleğine sığması çoğu zaman böyle mümkün olur. Bu sayfada iki fikrin nasıl birleştiğini, en önemli inceliği (artık vektörleri kodlamak) ve iki ayar düğmesinin birlikte nasıl çalıştığını göreceksiniz.

::: info Bu konuda
- İki fikir, tek indeks: IVFADC
- Artık vektörleri kodlamak neden daha iyi?
- Ekleme ve arama adımları
- Python ile IVF-PQ: nprobe ve yeniden skorlama birlikte
- Vektör başına bellek hesabı
- FAISS fabrika dizeleri ve çalıştırılmış bir örnek
- Ne zaman IVF-PQ seçilir? Tuzaklar
:::

## İki fikir, tek indeks

Önce iki parçayı hatırlayalım.

- **IVF** vektörleri k-ortalamalarla `nlist` kümeye ayırır. Sorgu önce merkezlerle karşılaştırılır ve yalnızca en yakın `nprobe` kümenin listesi taranır. Taranan vektör sayısı azalır, ama listelerdeki vektörler tam boyutludur: 768 boyutlu bir vektör 3.072 bayt.
- **PQ** her vektörü m parçaya böler ve her parçayı 1 baytlık bir numarayla kodlar. Vektör m bayta iner. Sorgu ile kodlar arasındaki uzaklık, sorgu başına bir kez kurulan bir tablodan okunur. Ama PQ tek başına bütün kodları tarar.

Birleşimde IVF hangi kodlara bakılacağını seçer, PQ de bakılan her kodu ucuz ve küçük tutar. Jégou, Douze ve Schmid'in 2011 makalesi bu birleşimi IVFADC (ters dosya ile asimetrik uzaklık hesabı) adıyla tanıttı ve yöntemi iki milyar vektörlük bir veri kümesinde denedi. Bugün kütüphanelerde genellikle IVF-PQ ya da IVFPQ adıyla geçer. FAISS belgeleri (2026) `IndexIVFPQ` sınıfını büyük ölçekli arama için muhtemelen en kullanışlı indeks yapısı olarak tanıtır.

## Artıkları kodlamak

Makalenin en önemli inceliği şudur: PQ, vektörün kendisini değil, vektörün kendi merkezinden farkını kodlar. Bu farka artık vektör (**residual vector**) denir:

```text
artık:  r = y − c        (y: vektör, c: y'nin en yakın merkezi)
yaklaşık hal:  y ≈ c + PQ(r)
```

Neden böyle? Merkez, vektörün "kabaca nerede" olduğunu zaten söyler. Geriye kalan, merkezin etrafındaki küçük bir sapmadır. Küçük sayıları aynı sayıda merkezle kodlamak daha az hata bırakır. Makale bunu ikili sayılara benzetir: kaba nicemleyici en anlamlı bitleri, PQ kodu ise en az anlamlı bitleri verir.

Bir örnekle düşünün: bir şehirdeki evlerin adreslerini kısaltmak istiyorsunuz. Her evin enlem ve boylamını doğrudan kısaltırsanız, dünya ölçeğinde kaba bir kısaltma elde edersiniz. Önce mahalleyi (merkez) yazıp sonra evin mahalle merkezine göre konumunu kısaltırsanız, aynı sayıda harfle çok daha kesin bir adres elde edersiniz.

Bir ayrıntı daha: artıkların hepsi aynı ölçekte olduğu için, makaledeki ve FAISS'teki yaygın düzende tek bir PQ kod kitabı takımı bütün listeler için ortak kullanılır. Kod kitapları da vektörler üzerinde değil, eğitim vektörlerinin artıkları üzerinde öğrenilir.

## Ekleme ve arama adımları

Makaleye göre bir vektörün eklenmesi dört adımdır:

1. Vektör, kaba nicemleyiciyle en yakın merkeze atanır: `c`.
2. Artık hesaplanır: `r = y − c`.
3. Artık PQ ile m baytlık bir koda çevrilir.
4. `c` merkezinin listesine (vektörün kimliği, kod) çifti eklenir.

Arama ise şöyledir:

1. Sorgu, kaba nicemleyicide en yakın `nprobe` merkeze atanır (makalede bu sayıya `w` denir).
2. Her seçilen merkez için sorgunun artığı (`x − c`) hesaplanır ve bu artıktan bir ADC arama tablosu kurulur.
3. O merkezin listesindeki her kodun uzaklığı, tablodan m değer okunup toplanarak tahmin edilir.
4. En küçük tahminli uzaklığa sahip k (ya da daha fazla) aday seçilir. İsteğe bağlı olarak bu adaylar özgün vektörlerle yeniden skorlanır.

<VecIvfPqPipelineDiagram />

2. adımdaki incelik: sorgunun artığı her merkez için farklıdır, bu yüzden tablo her taranan liste için yeniden kurulur. nprobe = 8 ise sorgu başına 8 tablo kurulur.

::: tip Akılda tutun
IVF-PQ'da kaba nicemleyici vektörün "mahallesini" seçer, PQ ise mahalle içindeki konumu (artığı) kodlar. Aramada her taranan liste için sorgunun o merkeze göre artığından ayrı bir tablo kurulur.
:::

## Python ile IVF-PQ

Aşağıdaki kod, önceki iki sayfadaki parçaları birleştirir: 8 boyutlu 5.000 rastgele vektör, 32 merkezli bir kaba nicemleyici ve m = 4, K = 16 olan bir PQ. Gerçek gömme vektörleri yüzlerce boyutludur ve k* genellikle 256'dır; burada sayıları saf Python'un hızına göre küçük tuttuk. Bloklar aynı dosyada art arda çalıştırılmalıdır.

İlk blok yardımcı fonksiyonları tanımlar. `k_ortalamalar` hem kaba merkezleri hem de PQ kod kitaplarını öğrenmek için kullanılır.

```python
import random

random.seed(5)
BOYUT = 8
m = 4
ALT_BOYUT = BOYUT // m
K = 16
NLIST = 32

noktalar = [[random.random() for _ in range(BOYUT)] for _ in range(5000)]
sorgular = [[random.random() for _ in range(BOYUT)] for _ in range(100)]


def kare_uzaklik(a, b):
    return sum((x - y) ** 2 for x, y in zip(a, b))


def fark(a, b):
    return [x - y for x, y in zip(a, b)]


def parca(v, j):
    return v[j * ALT_BOYUT:(j + 1) * ALT_BOYUT]


def en_yakin(v, merkezler):
    return min(range(len(merkezler)), key=lambda c: kare_uzaklik(v, merkezler[c]))


def k_ortalamalar(veriler, k, tur=10):
    merkezler = [list(v) for v in random.sample(veriler, k)]
    for _ in range(tur):
        gruplar = [[] for _ in range(k)]
        for v in veriler:
            gruplar[en_yakin(v, merkezler)].append(v)
        for c, grup in enumerate(gruplar):
            if grup:
                merkezler[c] = [sum(x) / len(grup) for x in zip(*grup)]
    return merkezler


def pq_egit(vektorler):
    return [k_ortalamalar([parca(v, j) for v in vektorler], K) for j in range(m)]


def pq_kodla(v, kitaplar):
    return bytes(en_yakin(parca(v, j), kitaplar[j]) for j in range(m))


def pq_geri_coz(kod, kitaplar):
    return [x for j, c in enumerate(kod) for x in kitaplar[j][c]]
```

`fark` iki vektörün farkını, yani artığı hesaplar. `pq_egit`, `pq_kodla` ve `pq_geri_coz`, [Çarpım nicemleme](./product-quantization) sayfasındaki kodun kod kitaplarını parametre olarak alan halidir.

İkinci blok eğitimi yapar ve artık kodlamanın gerçekten daha az hata bıraktığını ölçer. Aynı boyda iki PQ eğitir: biri eğitim vektörlerinin kendisiyle (`ham_kitaplar`), biri artıklarıyla (`kitaplar`). Sonra 1.000 vektörü her iki yolla kodlayıp geri çözer ve ortalama kare hatayı karşılaştırır.

```python
egitim = random.sample(noktalar, 2000)
kaba_merkezler = k_ortalamalar(egitim, NLIST)
artiklar = [fark(v, kaba_merkezler[en_yakin(v, kaba_merkezler)]) for v in egitim]
kitaplar = pq_egit(artiklar)
ham_kitaplar = pq_egit(egitim)

hata_artik = 0.0
hata_ham = 0.0
for v in noktalar[:1000]:
    c = en_yakin(v, kaba_merkezler)
    artik = fark(v, kaba_merkezler[c])
    yaklasik = [a + b for a, b in zip(kaba_merkezler[c], pq_geri_coz(pq_kodla(artik, kitaplar), kitaplar))]
    hata_artik += kare_uzaklik(v, yaklasik)
    hata_ham += kare_uzaklik(v, pq_geri_coz(pq_kodla(v, ham_kitaplar), ham_kitaplar))
print(f"ortalama kare hata, vektörün kendisi kodlanınca: {hata_ham / 1000:.4f}")
print(f"ortalama kare hata, artık kodlanınca         : {hata_artik / 1000:.4f}")
```

```text
ortalama kare hata, vektörün kendisi kodlanınca: 0.0439
ortalama kare hata, artık kodlanınca         : 0.0335
```

Aynı 4 baytlık kodla, artığı kodlamak hatayı yaklaşık dörtte bir azalttı (0,0439'dan 0,0335'e). Bunun bedeli, hangi merkezin kullanıldığını bilmektir; ama bu bilgi zaten vektörün hangi listede durduğundan bellidir, ayrıca saklanması gerekmez.

Üçüncü blok indeksi kurar ve iki düğmeyi birlikte tarar: nprobe ve yeniden skorlanan aday sayısı. Her liste (kimlik, kod) çiftlerinden oluşur. `ivfpq_ara`, arama adımlarının birebir karşılığıdır ve en iyi adaylarla birlikte kaç kodun tarandığını da döndürür.

```python
listeler = [[] for _ in range(NLIST)]
for i, v in enumerate(noktalar):
    c = en_yakin(v, kaba_merkezler)
    listeler[c].append((i, pq_kodla(fark(v, kaba_merkezler[c]), kitaplar)))


def ivfpq_ara(sorgu, k, nprobe):
    sirali = sorted(range(NLIST), key=lambda c: kare_uzaklik(sorgu, kaba_merkezler[c]))
    adaylar = []
    for c in sirali[:nprobe]:
        artik = fark(sorgu, kaba_merkezler[c])
        tablo = [[kare_uzaklik(parca(artik, j), mk) for mk in kitaplar[j]] for j in range(m)]
        for i, kod in listeler[c]:
            adaylar.append((sum(tablo[j][kc] for j, kc in enumerate(kod)), i))
    adaylar.sort()
    return [i for _, i in adaylar[:k]], len(adaylar)


dogru_komsular = []
for s in sorgular:
    sirali = sorted(range(len(noktalar)), key=lambda i: kare_uzaklik(s, noktalar[i]))
    dogru_komsular.append(set(sirali[:10]))

for nprobe in [1, 2, 4, 8]:
    for aday in [10, 50]:
        bulunan = 0
        taranan = 0
        for s, gercek in zip(sorgular, dogru_komsular):
            adaylar, n = ivfpq_ara(s, aday, nprobe)
            taranan += n
            ilk10 = sorted(adaylar, key=lambda i: kare_uzaklik(s, noktalar[i]))[:10]
            bulunan += len(set(ilk10) & gercek)
        print(f"nprobe={nprobe}  yeniden sıralanan aday={aday:<2}  "
              f"duyarlılık@10={bulunan / 1000:.3f}  taranan kod={taranan / len(sorgular):.0f}")
```

```text
nprobe=1  yeniden sıralanan aday=10  duyarlılık@10=0.432  taranan kod=158
nprobe=1  yeniden sıralanan aday=50  duyarlılık@10=0.511  taranan kod=158
nprobe=2  yeniden sıralanan aday=10  duyarlılık@10=0.545  taranan kod=320
nprobe=2  yeniden sıralanan aday=50  duyarlılık@10=0.726  taranan kod=320
nprobe=4  yeniden sıralanan aday=10  duyarlılık@10=0.610  taranan kod=631
nprobe=4  yeniden sıralanan aday=50  duyarlılık@10=0.907  taranan kod=631
nprobe=8  yeniden sıralanan aday=10  duyarlılık@10=0.623  taranan kod=1258
nprobe=8  yeniden sıralanan aday=50  duyarlılık@10=0.972  taranan kod=1258
```

"Yeniden sıralanan aday = 10" satırları, yalnızca kodlarla yapılan aramadır: en iyi 10 kodun sırası özgün vektörlerle düzeltilir, ama küme değişmez. "50" satırlarında ise kodlarla 50 aday toplanıp özgün vektörlerle yeniden skorlanır.

Tablodan iki ders çıkıyor:

1. **Yalnızca kodlarla bir tavana çarpılır.** nprobe'u 4'ten 8'e çıkarmak taranan kodu iki katına çıkardı, ama duyarlılık 0,610'dan yalnızca 0,623'e çıktı. Kodlar kaba olduğu için, gerçek komşular taranan listelerde olsa bile ilk 10'a giremiyor.
2. **Yeniden skorlama tek başına yetmez.** nprobe = 1 iken 50 aday yeniden skorlansa da duyarlılık 0,511'de kaldı: gerçek komşuların çoğu taranmayan listelerdeydi ve hiçbir yeniden skorlama onları geri getiremez.

İki düğme birlikte açıldığında sonuç iyidir: nprobe = 8 ve 50 aday ile 0,972 duyarlılık. Bu ayarda sorgu başına 1.258 kod tarandı (5.000'in yaklaşık dörtte biri, ama her biri 32 yerine 4 bayt) ve yalnızca 50 özgün vektör okundu. Makale de aynı gözlemi yapar: yeterince hücreye bakılmıyorsa kodu uzatmak işe yaramaz, çünkü bakılmayan hücrelerdeki komşular hiç bulunamaz.

::: tip Akılda tutun
IVF-PQ'nun duyarlılığı iki ayrı sınıra takılır: nprobe bakılan hücreleri, kod boyu ve yeniden skorlama da bakılan hücrelerin içindeki sıralamayı sınırlar. Biri düşükken diğerini artırmak boşa harcamadır.
:::

## Bellek hesabı

FAISS'in indeks tablosuna göre (2026) `IndexIVFPQ`'nun vektör başına belleği şudur:

```text
bellek (bayt) = ceil(m × nbits / 8) + 8
```

`ceil` yukarı yuvarlamadır. `m × nbits / 8` kodun bayt cinsinden boyudur; 8 bitlik kodlarda bu doğrudan m'dir. Fazladan 8 bayt, her listede saklanan vektör kimliğidir. 768 boyutlu vektörler için elle hesaplayalım:

- `PQ64`: 64 + 8 = 72 bayt. Bir milyar vektör: 72 GB.
- `PQ96`: 96 + 8 = 104 bayt. Bir milyar vektör: 104 GB.
- Karşılaştırma için IVF-Flat: 4 × 768 + 8 = 3.080 bayt. Bir milyar vektör: yaklaşık 3,08 TB.

Merkezler ve kod kitapları bunun yanında küçüktür. 4.096 merkez × 768 boyut × 4 bayt = 12.582.912 bayt, yaklaşık 12,6 MB. PQ kod kitapları 1 MB'tan azdır.

<VecIvfPqMemoryDiagram />

Kimliğin 8 baytı küçük kodlarda azımsanmayacak bir paydır. PQ16 (16 bayt) kullanıldığında kimlik, kodun yarısı kadar yer tutar. Yeniden skorlama için özgün vektörleri de saklıyorsanız onlar ayrıca 3.072 bayt/vektör tutar; ama RAM yerine diskte durabilirler.

## FAISS'te IVF-PQ

FAISS indeksleri kısa bir metinle, fabrika dizesiyle (**factory string**) tarif etmeye izin verir. Dizedeki parçalar virgülle ayrılır ve soldan sağa okunur. FAISS wiki'sindeki (2026) örneklere göre:

| Fabrika dizesi | Anlamı |
| --- | --- |
| `IVF4096,PQ64` | 4.096 merkezli IVF; listelerde 64 parçalı, 8 bitlik PQ kodları (64 bayt) |
| `IVF4096,PQ32x4fs` | Aynı fikir, 4 bitlik kodlarla ve SIMD ile hızlı tarayan "fast scan" türüyle |
| `IVF65536_HNSW32,PQ64` | 65.536 merkez; merkez ataması, merkezlerin üzerine kurulmuş bir HNSW ile hızlandırılır |
| `OPQ64_256,IVF4096,PQ64` | Önce OPQ dönüşümü (vektörleri PQ'ya daha uygun hale getiren bir döndürme ve boyut indirme), sonra IVF-PQ |
| `IVF4096,PQ64,RFlat` | IVF-PQ'nun bulduğu adaylar özgün vektörlerle yeniden skorlanır (`IndexRefineFlat`) |

`IVF4096,PQ64` dizesi bir sınıf adı değil, `index_factory` fonksiyonuna verilen bir tariftir. 768 boyutlu vektörlerde PQ64 her parçayı 12 boyutlu yapar (768 / 64 = 12). FAISS PQ'da boyutun parça sayısına tam bölünmesini ister. Fabrika dizelerinin tam listesi ve FAISS'in genel anlatımı [FAISS](./faiss) sayfasındadır.

Aşağıdaki kod FAISS 1.16.0 ile, `faiss-cpu` ve `numpy` paketlerinin kurulu olduğu bir ortamda çalıştırıldı. 64 boyutlu 50.000 vektör, gerçek gömme vektörlerine biraz benzesin diye 500 öbek etrafında üretildi. İndeks `IVF256,PQ16,RFlat` dizesiyle kurulur: 256 merkez, 16 baytlık kodlar ve özgün vektörlerle yeniden skorlama. `k_factor`, yeniden skorlanacak aday sayısının k'ya oranıdır: k = 10 ve `k_factor = 10` için 100 aday.

```python
import faiss
import numpy as np

d = 64
rng = np.random.default_rng(0)
merkezler = rng.normal(size=(500, d))
xb = (merkezler[rng.integers(500, size=50_000)] + 0.3 * rng.normal(size=(50_000, d))).astype("float32")
xq = (merkezler[rng.integers(500, size=200)] + 0.3 * rng.normal(size=(200, d))).astype("float32")

kesin = faiss.IndexFlatL2(d)
kesin.add(xb)
_, gercek = kesin.search(xq, 10)


def duyarlilik(bulunan):
    return np.mean([len(set(b) & set(g)) / 10 for b, g in zip(bulunan, gercek)])


indeks = faiss.index_factory(d, "IVF256,PQ16,RFlat")
indeks.train(xb[:20_000])
indeks.add(xb)
ivf = faiss.extract_index_ivf(indeks)
print("PQ kod boyu:", ivf.code_size, "bayt")

for nprobe in [1, 2, 8]:
    ivf.nprobe = nprobe
    for k_factor in [1, 10]:
        indeks.k_factor = k_factor
        _, bulunan = indeks.search(xq, 10)
        print(f"nprobe={nprobe:<2} k_factor={k_factor:<2} duyarlılık@10={duyarlilik(bulunan):.3f}")
```

```text
PQ kod boyu: 16 bayt
nprobe=1  k_factor=1  duyarlılık@10=0.488
nprobe=1  k_factor=10 duyarlılık@10=0.995
nprobe=2  k_factor=1  duyarlılık@10=0.491
nprobe=2  k_factor=10 duyarlılık@10=1.000
nprobe=8  k_factor=1  duyarlılık@10=0.491
nprobe=8  k_factor=10 duyarlılık@10=1.000
```

`index_factory` dizeyi okuyup indeksi kurar. `train`, kaba merkezleri ve PQ kod kitaplarını ilk 20.000 vektörle öğrenir; `add` bütün vektörleri kodlayıp listelere yazar. `extract_index_ivf`, yeniden skorlama katmanının içindeki IVF indeksini verir; nprobe onun üzerinde ayarlanır.

Bu veride öbekler belirgin olduğu için gerçek komşular hemen hep sorgunun kendi hücresinde: nprobe'u artırmak neredeyse hiçbir şey değiştirmiyor. Ama yalnızca 16 baytlık kodlar, aynı öbekteki birbirine çok yakın vektörleri ayırt edemiyor ve duyarlılık 0,49'da kalıyor. 100 adayı özgün vektörlerle yeniden skorlamak duyarlılığı 1,000'e çıkarıyor.

Aynı kodu öbeksiz, düzgün dağılmış rastgele vektörlerle de çalıştırdık. Orada tablo bambaşka çıktı: nprobe = 4'te duyarlılık yeniden skorlamayla bile 0,164'te kaldı, nprobe = 64 ve `k_factor = 10` ile ancak 0,757'ye ulaştı. Yapısız 64 boyutlu veride komşular birçok hücreye dağılır ve IVF zorlanır. Ders açık: aynı fabrika dizesi farklı verilerde çok farklı sonuç verir; ayarları kendi vektörlerinizle ölçün.

::: warning IVF-PQ eğitilmeden kullanılamaz
`IndexIVFPQ` hem kaba merkezleri hem de PQ kod kitaplarını öğrenmek zorundadır; `train` çağrılmadan `add` çalışmaz. Eğitim örneği gerçek veriye benzemelidir ve yeterince büyük olmalıdır: FAISS rehberi (2026) merkez başına 30 ile 256 vektör önerir. `IVF4096` için bu 122.880 ile 1.048.576 eğitim vektörü demektir. Model ya da veri dağılımı değişince merkezleri ve kod kitaplarını yeniden eğitin; kaymanın etkisi [IVF indeksi](./ivf) sayfasında ölçüldü.
:::

::: warning Varsayılan nprobe 1'dir
FAISS'te IVF indekslerinin nprobe varsayılanı 1'dir (FAISS 1.16.0). Öbekli veride bu yeterli görünebilir, yapısız ya da sınırları kalabalık veride duyarlılık çok düşük kalır. nprobe'u açıkça ayarlayın ve kendi verinizde ölçün.
:::

## Ne zaman IVF-PQ seçilir?

FAISS'in indeks seçme rehberi (2026) seçimi büyük ölçüde belleğe bağlar:

- **Bellek sorun değilse:** HNSW gibi vektörleri sıkıştırmayan bir indeks hem hızlı hem doğrudur ([HNSW indeksi](./hnsw)).
- **Bellek biraz önemliyse:** Vektörleri sıkıştırmadan kümeleyen `IVF...,Flat`.
- **Bellek çok önemliyse:** `OPQ...,IVF...,PQ...` gibi, vektörleri PQ ile sıkıştıran indeksler.

IVF-PQ'nun güçlü olduğu yer, vektör sayısının yüz milyonlarla milyarlar arasında olduğu ve belleğin sınırlayıcı kaynak olduğu sistemlerdir. Örneğin bir milyar 768 boyutlu vektör, sıkıştırılmadan yaklaşık 3 TB tutar; IVF-PQ ile PQ64 kullanıldığında yaklaşık 72 GB. Bedeli, ayarlanması gereken daha çok parametre (nlist, nprobe, m, nbits, yeniden skorlama), eğitim gereksinimi ve kodlardan gelen doğruluk kaybıdır.

Birkaç milyon vektörlük ve belleğe rahatça sığan bir koleksiyonda IVF-PQ'nun karmaşıklığı genellikle gerekmez. Çok büyük indeksleri birden fazla makineye bölmek ise [Vektör veritabanı ölçekleme](./vector-database-scaling) konusundadır.

::: tip Akılda tutun
IVF-PQ, belleğin sınırladığı çok büyük koleksiyonlar içindir. Vektörleri 30–40 kat sıkıştırır, ama nprobe, kod boyu ve yeniden skorlamanın birlikte ayarlanmasını ister.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| IVF-PQ, IVFADC | IVF-PQ, IVFADC | Ters dosya ile çarpım nicemlemenin birleşimi. |
| Kaba nicemleyici | Coarse quantizer | Vektörü en yakın merkeze atayan IVF adımı. |
| Artık vektör | Residual vector | Vektör ile atandığı merkez arasındaki fark. |
| Fabrika dizesi | Factory string | FAISS'te bir indeksi tarif eden kısa metin. |
| Yeniden skorlama | Rescoring, refinement | Kodlarla bulunan adayları özgün vektörlerle yeniden sıralama. |
| OPQ | Optimized product quantization | Vektörleri PQ'dan önce döndürerek kodlama hatasını azaltan dönüşüm. |
| Bakılan hücre sayısı | nprobe (makalede w) | Bir sorguda taranan liste sayısı. |

## Özet

::: tip Özet
- IVF-PQ, IVF'nin aday seçimiyle PQ'nun sıkıştırmasını birleştirir. Jégou, Douze ve Schmid 2011'de IVFADC adıyla tanıttı ve iki milyar vektörlük bir veride denedi.
- PQ vektörün kendisini değil, merkezden farkını (artığı) kodlar. Python deneyinde aynı 4 baytlık kodla ortalama kare hata 0,0439'dan 0,0335'e indi.
- Aramada her taranan liste için sorgunun artığından ayrı bir ADC tablosu kurulur.
- Duyarlılık iki sınıra takılır: nprobe bakılan hücreleri, kod boyu ve yeniden skorlama bakılan hücrelerin içini sınırlar. Deneyde nprobe = 8 ve 50 adayın yeniden skorlanmasıyla 0,972 duyarlılık elde edildi.
- FAISS'e göre bellek vektör başına ceil(m × nbits / 8) + 8 bayttır; 768 boyut ve PQ64 için 72 bayt, bir milyar vektörde yaklaşık 72 GB.
- Fabrika dizeleri indeksi tarif eder: `IVF4096,PQ64`, `IVF65536_HNSW32,PQ64`, `IVF4096,PQ64,RFlat` gibi. Aynı dize farklı verilerde çok farklı duyarlılık verir.
- IVF-PQ eğitim ister, FAISS'te nprobe varsayılanı 1'dir ve asıl yeri belleğin sınırladığı çok büyük koleksiyonlardır.
:::

## Kaynaklar

- [Jégou, Douze ve Schmid (2011): Product Quantization for Nearest Neighbor Search (IEEE TPAMI, PDF kopyası)](https://jatin7gupta.github.io/Product-Quantization/PQ%20NN.pdf)
- [FAISS wiki: The index factory](https://github.com/facebookresearch/faiss/wiki/The-index-factory)
- [FAISS wiki: Faiss indexes](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes)
- [FAISS wiki: Guidelines to choose an index](https://github.com/facebookresearch/faiss/wiki/Guidelines-to-choose-an-index)
- [FAISS kaynak kodu: faiss/IndexIVFPQ.h](https://github.com/facebookresearch/faiss/blob/main/faiss/IndexIVFPQ.h)
- [Douze ve arkadaşları (2024–2025): The Faiss library (arXiv)](https://arxiv.org/abs/2401.08281)
