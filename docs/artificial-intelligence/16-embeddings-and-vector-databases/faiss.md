---
title: FAISS kütüphanesi (FAISS)
description: Meta'nın vektör arama kütüphanesi FAISS'in ne olduğu ve ne olmadığı, lisansı ve sürümü, kurulumu, add ve search arayüzünü taklit eden standart kütüphaneli bir düz indeks, faiss-cpu ile gerçek örnekler, Flat, IVF, HNSW, PQ, IVFPQ, SQ ve GPU indeksleri, index_factory metinleri, train, add ve search, IndexIDMap ile kendi kimlikleriniz, kosinüs benzerliği, write_index ile kaydetme, sık hatalar ve FAISS'in ne zaman seçileceği.
---

# FAISS kütüphanesi (FAISS)

FAISS, vektör aramasının en çok kullanılan araçlarından biridir. Birçok vektör veritabanının içinde onun algoritmaları ya da onun izinden giden kodlar çalışır. Ama FAISS bir veritabanı değil, bir kütüphanedir: programınızın içinde çalışır ve size yalnızca vektörleri ekleme ve arama işini verir. Bu sayfada FAISS'in modelini, indeks türlerini ve gerçek kodunu, çalıştırılmış çıktılarıyla birlikte göreceksiniz.

::: info Bu konuda
- FAISS nedir, ne değildir? Lisans, sürüm ve kurulum
- Standart kütüphaneyle FAISS benzeri küçük bir düz indeks
- `faiss-cpu` ile ilk arama
- İndeks türleri: Flat, IVF, HNSW, PQ, IVFPQ, SQ ve GPU
- `index_factory` metinleri
- `train`, `add`, `search`: indeksleri ölçerek karşılaştırmak
- `IndexIDMap`, kosinüs benzerliği ve `write_index`
- Sık hatalar ve FAISS'in ne zaman seçileceği
:::

## FAISS nedir?

FAISS (Facebook AI Similarity Search), yoğun vektörlerde verimli benzerlik araması ve kümeleme için yazılmış bir kütüphanedir. Belleğe sığmayacak kadar büyük vektör kümelerinde arama yapabilen yöntemler, değerlendirme araçları ve parametre ayarlama araçları içerir. Projenin GitHub sayfasına göre (Kasım 2026) FAISS ağırlıklı olarak Meta'nın Temel Yapay Zeka Araştırmaları grubunda (FAIR) geliştirilir, C++ ile yazılmıştır ve Python ile numpy için eksiksiz sarmalayıcılara (**wrapper**) sahiptir. Lisansı MIT'dir; ticari projelerde de kullanılabilen, izin veren bir açık kaynak lisansıdır.

Kütüphane 2017'de, GPU uygulamasını anlatan bir makaleyle eş zamanlı olarak açık kaynak yayımlandı. Bu makale, "Billion-scale similarity search with GPUs" adıyla 2019'da IEEE Transactions on Big Data'da çıktı (Johnson, Douze ve Jégou). Kütüphanenin bütününü anlatan "The Faiss library" makalesi ise Ocak 2024'te arXiv'de yayımlandı (Douze ve arkadaşları); makalenin son sürümü Ekim 2025 tarihlidir. Makale FAISS'i "vektörleri aramak, kümelemek, sıkıştırmak ve dönüştürmek için kullanılan indeksleme yöntemleri ve ilgili yapı taşlarından oluşan bir araç takımı" olarak tanımlar.

**Kurulum.** FAISS'in GitHub sayfası Anaconda için hazır derlenmiş paketler sunar: `faiss-cpu`, `faiss-gpu` ve NVIDIA'nın cuVS kütüphanesini kullanan `faiss-gpu-cuvs`. GPU desteği CUDA ya da AMD ROCm ile sağlanır. pip ile kurmak için PyPI'daki `faiss-cpu` paketi vardır. Bu paket uzun süre topluluk tarafından derlendi; derleyen depo Haziran 2026'da arşivlendi ve PyPI dağıtımını artık FAISS projesinin kendisi üstlendi. Kasım 2026'da PyPI'daki son sürüm 10 Kasım 2026 tarihli 1.16.0'dır ve Python 3.10 ya da sonrasını ister.

```sh
pip install faiss-cpu numpy
```

FAISS'in Python arayüzü numpy dizileriyle çalışır. numpy, Python'da çok boyutlu sayı dizileri için kullanılan, standart kütüphanenin dışındaki temel pakettir. Bu sayfadaki FAISS örnekleri bu yüzden iki paketin kurulu olmasını gerektirir; öğretim örnekleri ise yalnızca standart kütüphaneyle yazılmıştır.

## Kütüphane mi, veritabanı mı?

"The Faiss library" makalesi FAISS'in ne olmadığını açıkça yazar: FAISS bir veritabanı değildir; eşzamanlı yazma erişimi, yük dengeleme, parçalama, işlem (**transaction**) yönetimi ya da sorgu iyileştirme sağlamaz. Vektörlerle birlikte istediğiniz üst veriyi de saklamaz. FAISS'in bir indeksi, sizin programınızın belleğindeki bir nesnedir. Program kapanınca, siz dosyaya kaydetmediyseniz, indeks de gider.

<VecFaissLibraryVsDatabaseDiagram />

Bir [vektör veritabanı](./vector-databases) ise bu eksik katmanların hepsini sunar: bir ağ arayüzü, üst veri ve filtreler, kalıcılık, [kopyalama](./vector-database-replication) ve [parçalama](./vector-database-sharding). En alttaki indeks katmanında ise çoğu zaman FAISS'tekine benzer algoritmalar çalışır. Makaleye göre Milvus, FAISS'i çekirdek motorlarından biri olarak kullanan Knowhere kütüphanesine dayanır; Pinecone ise başlangıçta FAISS'e dayanıyordu, sonra motorunu Rust ile yeniden yazdı.

Bu ayrım şu soruya cevap verir: FAISS mi, veritabanı mı? Vektörleri bir kez hesaplayıp toplu olarak arıyorsanız (bir araştırma deneyi, gece çalışan bir kopya tespit işi, bir modelin değerlendirmesi), FAISS yalın ve hızlı bir seçimdir. Sürekli yazma alan, birden çok kullanıcıya hizmet veren ve filtreli arama yapan bir uygulama için ise o eksik katmanları ya kendiniz yazarsınız ya da bir vektör veritabanı kullanırsınız.

::: tip Akılda tutun
FAISS bir kütüphanedir: indeks programınızın belleğinde yaşar, yalnızca vektörleri ekler, eğitir ve arar. Üst veri, kalıcılık, eşzamanlı yazma, kopyalama ve parçalama sizin işinizdir.
:::

## Fikir: standart kütüphaneyle küçük bir düz indeks

FAISS'in arayüzü birkaç basit kurala dayanır. Gerçek kütüphaneye geçmeden önce bu kuralları standart kütüphaneyle taklit edelim. Aşağıdaki `MiniDuzIndeks` sınıfı, FAISS'in en basit indeksi olan `IndexFlatL2`'nin davranışını kopyalıyor:

- Kurulurken boyut verilir ve bütün vektörler bu boyutta olmalıdır.
- `add` vektörleri ekler ve onlara eklenme sırasına göre 0, 1, 2 … kimliklerini verir. `add_with_ids` ise kimlikleri sizden alır.
- `search(sorgular, k)` iki liste döndürür: `D` uzaklıklar, `I` kimlikler. Her sorgu için bir satır vardır.
- Uzaklık, Öklid uzaklığının karesidir. FAISS de L2 indekslerinde karekökü almaz, çünkü sıralamayı değiştirmez.
- Yeterli vektör yoksa eksik yerler `-1` kimliğiyle doldurulur.

`heapq.nsmallest`, bir listenin en küçük k öğesini bütün listeyi sıralamadan bulur. Öklid uzaklığı [Öklid uzaklığı](./euclidean-distance), düz (kesin) arama ise [Kesin en yakın komşu araması](./exact-nearest-neighbor-search) konusunda anlatılır.

```python
import heapq


class MiniDuzIndeks:
    def __init__(self, boyut):
        self.d = boyut
        self.is_trained = True
        self.vektorler = []
        self.kimlikler = []

    @property
    def ntotal(self):
        return len(self.vektorler)

    def add(self, vektorler):
        self.add_with_ids(vektorler, range(self.ntotal, self.ntotal + len(vektorler)))

    def add_with_ids(self, vektorler, kimlikler):
        for v, kimlik in zip(vektorler, kimlikler):
            assert len(v) == self.d, "boyut uyuşmuyor"
            self.vektorler.append(list(v))
            self.kimlikler.append(kimlik)

    def search(self, sorgular, k):
        D, I = [], []
        for q in sorgular:
            puanlar = (
                (sum((a - b) ** 2 for a, b in zip(q, v)), kimlik)
                for v, kimlik in zip(self.vektorler, self.kimlikler)
            )
            en_iyiler = heapq.nsmallest(k, puanlar)
            eksik = k - len(en_iyiler)
            D.append([round(u, 3) for u, _ in en_iyiler] + [float("inf")] * eksik)
            I.append([kimlik for _, kimlik in en_iyiler] + [-1] * eksik)
        return D, I


indeks = MiniDuzIndeks(3)
indeks.add([[0.9, 0.1, 0.0], [0.8, 0.3, 0.1], [0.0, 0.2, 0.9]])
print("ntotal:", indeks.ntotal)
D, I = indeks.search([[1.0, 0.2, 0.0]], 2)
print(I, D)
D, I = indeks.search([[1.0, 0.2, 0.0]], 5)
print(I, D)

urunler = MiniDuzIndeks(3)
urunler.add_with_ids([[0.9, 0.1, 0.0], [0.1, 0.9, 0.2]], [1001, 3001])
print(urunler.search([[1.0, 0.2, 0.0]], 1)[1])
urunler.add([[1.0, 0.0]])  # ✗ AssertionError: boyut uyuşmuyor
```

```text
ntotal: 3
[[0, 1]] [[0.02, 0.06]]
[[0, 1, 2, -1, -1]] [[0.02, 0.06, 1.81, inf, inf]]
[[1001]]
```

Çıktıyı elle doğrulayalım. Sorgu `[1.0, 0.2, 0.0]`, 0 numaralı vektör `[0.9, 0.1, 0.0]`. Farklar 0,1, 0,1 ve 0; karelerinin toplamı `0,01 + 0,01 + 0 = 0,02`. Bu, ilk uzaklıktır. 2 numaralı vektör `[0.0, 0.2, 0.9]` ise sorgudan uzaktır: `1 + 0 + 0,81 = 1,81`.

İkinci aramada 5 komşu istedik ama indekste yalnızca 3 vektör var. Eksik iki yer `-1` kimliği ve sonsuz uzaklıkla dolduruldu. `urunler` indeksinde kimlikleri kendimiz verdik ve arama 1001'i döndürdü. Son satır, iki boyutlu bir vektörü üç boyutlu indekse eklemeye çalışıyor ve `assert` bunu durduruyor.

FAISS'in düz indeksi bunun aynısını yapar; farkı, C++ ile yazılmış olması, uzaklıkları işlemcinin vektör komutlarıyla toplu hesaplaması ve aynı anda birçok sorguyu işleyebilmesidir. Bu yüzden aynı işi bu döngüden kat kat hızlı yapar. Ama arayüz aynıdır ve FAISS'in daha karmaşık indeksleri de aynı arayüzü kullanır.

## faiss-cpu ile ilk arama

Aşağıdaki kod `faiss-cpu` 1.16.0 ve `numpy` 2.5.5 ile çalıştırılmıştır ve iki paketin kurulu olmasını gerektirir. 64 boyutlu 10.000 rastgele vektörü bir düz indekse ekler ve 3 sorgu için en yakın 4 komşuyu arar.

```python
import faiss
import numpy as np

print("faiss", faiss.__version__)

d = 64
rng = np.random.default_rng(42)
veriler = rng.random((10_000, d), dtype="float32")
sorgular = rng.random((3, d), dtype="float32")

duz = faiss.IndexFlatL2(d)
print("eğitim gerekli mi:", not duz.is_trained)
duz.add(veriler)
print("vektör sayısı:", duz.ntotal)

D, I = duz.search(sorgular, 4)
print("kimlikler:\n", I)
print("uzaklıklar:\n", D.round(2))
```

```text
faiss 1.16.0
eğitim gerekli mi: False
vektör sayısı: 10000
kimlikler:
 [[8577 3257 7432 7560]
 [2077 8381 1382 6061]
 [8320 7790 4230 4151]]
uzaklıklar:
 [[4.99 5.91 6.07 6.07]
 [5.5  5.68 5.83 6.26]
 [6.58 6.6  6.66 6.7 ]]
```

- `rng.random((10_000, d), dtype="float32")` 10.000 satırlı, 64 sütunlu bir dizi üretir: her satır bir vektördür. FAISS'in çekirdeği 32 bitlik kayan noktalı sayılarla (float32) çalışır.
- `IndexFlatL2(d)` bir düz indeks kurar. Düz indeks eğitim istemez, bu yüzden `is_trained` baştan doğrudur.
- `add` bütün diziyi tek çağrıda ekler; `ntotal` indeksteki vektör sayısıdır.
- `search` iki dizi döndürür. `I`'nin her satırı bir sorgunun komşularının kimlikleri, `D`'nin her satırı da aynı sıradaki uzaklıklardır. Uzaklıklar küçükten büyüğe sıralıdır ve Öklid uzaklığının karesidir.

## İndeks türleri

Düz indeks her sorguda her vektörle karşılaştırma yapar. Sonucu kesindir, ama veri büyüdükçe yavaşlar. FAISS'in diğer indeksleri, bu karşılaştırmaların çoğundan kaçınarak ya da vektörleri sıkıştırarak hız ve bellek kazanır; karşılığında bazı doğru komşuları kaçırabilir. Bu takasa yaklaşık en yakın komşu araması (**approximate nearest neighbor**, ANN) denir ve [Yaklaşık en yakın komşu](./approximate-nearest-neighbor) konusunda anlatılır.

Aşağıdaki tablo FAISS'in temel indeks ailelerini özetliyor. Bellek sütunu, FAISS'in "Guidelines to choose an index" sayfasındaki formüllerden alınmıştır (`d` boyut).

| Aile | Sınıf örneği | Ne yapar? | Eğitim? | Vektör başına bellek |
| --- | --- | --- | --- | --- |
| Flat | `IndexFlatL2`, `IndexFlatIP` | Her vektörle karşılaştırır; kesin sonuç | Hayır | `d × 4` bayt |
| IVF | `IndexIVFFlat` | Vektörleri kümelere ayırır, sorguyu yalnızca en yakın `nprobe` kümede arar | Evet (küme merkezleri) | `d × 4` bayt (sıkıştırma yok) |
| HNSW | `IndexHNSWFlat` | Komşuluk grafında, yakın komşulardan atlayarak arar | Hayır | `d × 4 + M × 2 × 4` bayt |
| PQ | `IndexPQ` | Vektörü alt parçalara böler, her parçayı kısa bir kodla saklar | Evet (kod kitapları) | `M` bayt (M alt kod, 8 bit) |
| IVFPQ | `IndexIVFPQ` | IVF kümeleri + PQ kodları | Evet | PQ kodu + kimlik |
| SQ | `IndexScalarQuantizer` | Her sayıyı daha az bitle saklar (örneğin 8 bit) | Evet (değer aralıkları) | SQ8 için `d` bayt |
| GPU | `GpuIndexFlat`, `GpuIndexIVF…` | Aynı indeksleri GPU'da çalıştırır | Aileye göre | Aileye göre |

Bu ailelerin algoritmaları kendi sayfalarında ayrıntılı anlatılır: [HNSW](./hnsw), [IVF](./ivf), [Çarpım nicemleme](./product-quantization), [IVF-PQ](./ivf-pq) ve skaler nicemleme için [Vektör nicemleme](./vector-quantization). FAISS belgelerine göre Flat ve IVF indeksleri GPU'da desteklenir, HNSW ise desteklenmez; GPU'da HNSW yerine IVF önerilir.

FAISS belgeleri veri boyuna göre başlangıç önerileri de verir. Yalnızca 1.000 ile 10.000 arasında arama yapacaksanız, indeks kurma süresi kendini amorti etmez ve düz indeks en verimli seçimdir. Bir milyonun altındaki veride IVF için küme sayısının (K) `4 × √N` ile `16 × √N` arasında seçilmesi önerilir (N vektör sayısı); eğitim için K'nın 30 ile 256 katı kadar vektör gerekir. Bir ile on milyon arası için önerilen başlangıç `IVF65536_HNSW32` biçiminde bir kaba nicemleyicidir.

## index_factory metinleri

FAISS'te bir indeksi sınıflarını tek tek kurarak oluşturabilirsiniz, ama genellikle daha kısa bir yol kullanılır: `faiss.index_factory(d, "metin")`. Metin, virgülle ayrılmış bileşenlerden oluşur. FAISS belgelerine göre bu metin genellikle bir ön işleme bileşeni, bir ters dosya (IVF) ve bir kodlama bileşeni içerir.

<VecFaissIndexFactoryDiagram />

Belgelerdeki örneklerden bazıları:

| Metin | Anlamı |
| --- | --- |
| `Flat` | Vektörleri sıkıştırmadan saklar, kesin arama (`IndexFlat`) |
| `HNSW32` | Her düğümde 32 bağlantılı HNSW grafı, vektörler düz saklanır |
| `IVF4096` | 4.096 merkezli bir IVF indeksi |
| `PQ16` | 16 alt kodlu çarpım nicemleme; bit sayısı verilmezse 8 |
| `SQ8` | Skaler nicemleme; kod boyu `d` bayt |
| `PCA80,Flat` | Vektörleri PCA ile 80 boyuta indirir, sonra kesin arar |
| `IDMap` | Bir indeksi sarar ve `add_with_ids` ile kendi kimliklerinizi kullanmanızı sağlar |
| `OPQ16_64` | Vektörleri PQ'ya uygun hale getirmek için döndürür; çıktı 64 boyut |

Bu sayfanın örneklerinde kullandığımız `IVF100,Flat`, 100 kümeli ve vektörleri sıkıştırmadan saklayan bir IVF indeksidir; `IVF100,PQ8` ise aynı kümeleri 8 baytlık PQ kodlarıyla birleştirir.

::: tip Akılda tutun
index_factory metni indeksin tarifidir: ön işleme, kaba nicemleyici ve kodlama, virgülle ayrılır. Aynı kodu farklı metinlerle çalıştırıp indeksleri kolayca karşılaştırabilirsiniz.
:::

## train, add, search: indeksleri ölçerek karşılaştırmak

Bazı indeksler eklemeden önce eğitilmelidir. IVF'nin küme merkezlerini, PQ'nun kod kitaplarını öğrenmesi gerekir; bunu `train` ile, verinizi temsil eden bir örnek üzerinde yaparsınız. Sıra her zaman aynıdır: `train`, sonra `add`, sonra `search`. `is_trained` bir indeksin eğitime ihtiyacı olup olmadığını söyler.

Aşağıdaki kod (`faiss-cpu` 1.16.0 ve `numpy` 2.5.5 ile çalıştırıldı, iki paketin kurulu olmasını gerektirir) dört indeksi aynı veride karşılaştırıyor. Bu kez veriler düzgün rastgele değil, kümeli: 50 merkez etrafına serpilmiş 10.000 vektör. Gerçek gömme vektörleri de konulara göre kümelenir. Düz indeksin sonucu doğru cevap kabul ediliyor ve her indeksin duyarlılığı, yani doğru 10 komşunun kaçını bulduğu ölçülüyor. `faiss.serialize_index`, bir indeksi bayt dizisine çevirir; boyu, indeksin bellekte ne kadar yer tuttuğuna iyi bir yaklaşımdır.

```python
import faiss
import numpy as np

d = 64
rng = np.random.default_rng(42)
merkezler = rng.random((50, d), dtype="float32")
veriler = merkezler[rng.integers(0, 50, 10_000)] + 0.05 * rng.standard_normal((10_000, d), dtype="float32")
sorgular = merkezler[rng.integers(0, 50, 100)] + 0.05 * rng.standard_normal((100, d), dtype="float32")
k = 10

duz = faiss.IndexFlatL2(d)
duz.add(veriler)
_, dogru = duz.search(sorgular, k)


def duyarlilik(bulunan):
    ortak = sum(len(set(a) & set(b)) for a, b in zip(bulunan, dogru))
    return ortak / dogru.size


ivf = faiss.index_factory(d, "IVF100,Flat")
print("eğitimden önce:", ivf.is_trained)
ivf.train(veriler)
print("eğitimden sonra:", ivf.is_trained)
ivf.add(veriler)
for nprobe in (1, 4, 16):
    ivf.nprobe = nprobe
    _, I = ivf.search(sorgular, k)
    print(f"IVF100,Flat nprobe={nprobe:<2}  duyarlılık {duyarlilik(I):.2f}")

hnsw = faiss.index_factory(d, "HNSW32")
hnsw.add(veriler)
_, I = hnsw.search(sorgular, k)
print(f"HNSW32                duyarlılık {duyarlilik(I):.2f}")

ivfpq = faiss.index_factory(d, "IVF100,PQ8")
ivfpq.train(veriler)
ivfpq.add(veriler)
ivfpq.nprobe = 16
_, I = ivfpq.search(sorgular, k)
print(f"IVF100,PQ8 nprobe=16  duyarlılık {duyarlilik(I):.2f}")

for ad, indeks in [("Flat", duz), ("IVF100,Flat", ivf), ("HNSW32", hnsw), ("IVF100,PQ8", ivfpq)]:
    bayt = faiss.serialize_index(indeks).size
    print(f"{ad:12} {bayt / 1_000_000:5.2f} MB")
```

```text
eğitimden önce: False
eğitimden sonra: True
IVF100,Flat nprobe=1   duyarlılık 0.74
IVF100,Flat nprobe=4   duyarlılık 0.99
IVF100,Flat nprobe=16  duyarlılık 1.00
HNSW32                duyarlılık 1.00
IVF100,PQ8 nprobe=16  duyarlılık 0.42
Flat          2.56 MB
IVF100,Flat   2.67 MB
HNSW32        5.28 MB
IVF100,PQ8    0.25 MB
```

Sonuçları okuyalım:

- **IVF eğitim ister.** `is_trained` eğitimden önce `False`, sonra `True`. Eğitim, verileri 100 kümeye ayıran merkezleri öğrendi.
- **`nprobe` duyarlılığı belirler.** Sorgu yalnızca en yakın 1 kümeye bakınca doğru komşuların %74'ünü buluyor; 4 kümeye bakınca %99'unu, 16 kümeye bakınca hepsini. Bakılan küme arttıkça arama da yavaşlar; bu takas [İndeks duyarlılığı](./index-recall) ve [İndeks gecikmesi](./index-latency) konularında ölçülür.
- **HNSW32** bu küçük veride bütün komşuları buldu, ama bellekte düz indeksin iki katını kaplıyor. Formülle doğrulayalım: vektör başına `64 × 4 + 32 × 2 × 4 = 256 + 256 = 512` bayt; 10.000 vektör için 5,12 MB. Ölçülen 5,28 MB'ın kalanı grafın üst katmanlarından ve yapının kendisinden gelir.
- **IVF100,PQ8** belleği onda bire indirdi: her vektör 256 bayt yerine 8 baytlık bir kodla saklanıyor. Bedeli büyük: duyarlılık 0,42. 64 boyutu 8 bayta sıkıştırmak bu veride çok fazla bilgi kaybettiriyor. Aynı denemede kod boyunu `IVF100,PQ32` ile 32 bayta çıkarınca duyarlılığı 0,82, skaler nicemleme `IVF100,SQ8` ile (vektör başına 64 bayt) 0,98 ölçtük.

Bu sayılar bu küçük, yapay veriye aittir. Kendi verinizde aynı ölçümü yapın; doğru indeks, verinin boyuna, boyutuna ve kabul edebileceğiniz duyarlılığa göre değişir. Ayar yolları [İndeks iyileştirme](./index-optimization) konusunda anlatılır.

::: tip Akılda tutun
FAISS'te sıra her zaman `train`, `add`, `search`'tür; düz ve HNSW indeksleri eğitim istemez. Bir indeksi seçmeden önce, düz indeksin sonucunu doğru kabul edip duyarlılığı ve belleği kendi verinizde ölçün.
:::

## Kendi kimlikleriniz, kosinüs benzerliği ve kaydetme

Gerçek bir uygulamada vektörlerin 0, 1, 2 … gibi sıra numaraları değil, ürün ya da belge kimlikleri olur. `IndexIDMap` bir indeksi sarar ve `add_with_ids` ile kendi 64 bitlik tamsayı kimliklerinizi vermenizi sağlar. Aynı sarmalayıcı `remove_ids` ile silmeyi de destekler. `index_factory` ile aynı şeyi `"IDMap,Flat"` metniyle de kurabilirsiniz.

Kosinüs benzerliği için FAISS'te ayrı bir indeks yoktur. FAISS belgelerine göre yol şudur: vektörleri ve sorguları `faiss.normalize_L2` ile birim uzunluğa getirmek ve nokta çarpımı (iç çarpım, **inner product**) kullanan bir indeks (`IndexFlatIP`) kurmak. Birim uzunluktaki vektörlerde nokta çarpımı, kosinüs benzerliğine eşittir. Bunun nedeni [Kosinüs benzerliği](./cosine-similarity) ve [Vektör normalleştirme](./vector-normalization) konularında anlatılır. FAISS'in temel ölçüleri L2 ve iç çarpımdır; belgelere göre L1 ve L∞ gibi ek ölçüler yalnızca düz, HNSW ve GPU düz indekslerinde desteklenir.

Bir indeksi kaydetmek için `faiss.write_index`, yüklemek için `faiss.read_index` kullanılır. Aşağıdaki kod (`faiss-cpu` 1.16.0 ile çalıştırıldı) dört ürün vektörünü kendi kimlikleriyle ekliyor, kosinüs benzerliğiyle arıyor, bir ürünü siliyor ve indeksi bulunduğunuz klasördeki bir dosyaya kaydedip geri yüklüyor. Vektörler 3 boyutlu ve elle yazılmış; boyutları kabaca "elektronik, giyim, mutfak" olarak düşünebilirsiniz.

```python
import faiss
import numpy as np

vektorler = np.array([
    [0.9, 0.1, 0.0],
    [0.8, 0.3, 0.1],
    [0.0, 0.2, 0.9],
    [0.1, 0.9, 0.2],
], dtype="float32")
urun_kimlikleri = np.array([1001, 1002, 2001, 3001], dtype="int64")

faiss.normalize_L2(vektorler)
taban = faiss.IndexFlatIP(3)
indeks = faiss.IndexIDMap(taban)
indeks.add_with_ids(vektorler, urun_kimlikleri)

sorgu = np.array([[1.0, 0.2, 0.0]], dtype="float32")
faiss.normalize_L2(sorgu)
D, I = indeks.search(sorgu, 3)
print(I, D.round(3))

indeks.remove_ids(np.array([1002], dtype="int64"))
print("silindikten sonra:", indeks.ntotal)

faiss.write_index(indeks, "urunler.faiss")
yuklenen = faiss.read_index("urunler.faiss")
D, I = yuklenen.search(sorgu, 3)
print(I, D.round(3))
```

```text
[[1001 1002 3001]] [[0.996 0.98  0.296]]
silindikten sonra: 3
[[1001 3001 2001]] [[0.996 0.296 0.043]]
```

- `normalize_L2` diziyi yerinde değiştirir: her satırı kendi uzunluğuna böler. Yeni bir dizi döndürmez, bu yüzden sonucu bir değişkene atamadık.
- `IndexFlatIP` iç çarpımla arar. Burada büyük değer daha benzer demektir, bu yüzden `D` büyükten küçüğe sıralıdır: 0,996 neredeyse aynı yöndeki ürün, 0,296 farklı bir kategoriden.
- Kimlikler artık bizim verdiğimiz 1001, 1002, 3001'dir. 1002 silinince `ntotal` 3'e indi ve sonraki aramada 1002'nin yerine, sıradaki ürün 2001 geldi.
- Kaydedilip yüklenen indeks aynı sonucu verdi. Dosya yalnızca indeksi taşır; ürün adları, fiyatlar gibi üst veriyi ayrı bir yerde (bir sözlükte, bir SQL tablosunda) kimlikle eşleştirerek saklamanız gerekir.

::: warning Kosinüs için normalleştirmeyi unutmak
`IndexFlatIP` iç çarpımı hesaplar, kosinüs benzerliğini değil. Vektörleri `normalize_L2` ile normalleştirmeden eklerseniz, uzun vektörler kısa olanlardan sırf boyları yüzünden daha "benzer" çıkar. Hem eklenen vektörleri hem de her sorguyu normalleştirin; ikisinden birini unutmak, hata vermeden yanlış sıralama üretir.
:::

## Sık hatalar

**Eğitilmemiş indekse eklemek.** IVF ya da PQ indeksine `train` çağırmadan `add` çağırırsanız FAISS bir C++ hatası fırlatır. Python'da bu bir `RuntimeError` olarak görünür; mesajın sonu, hangi koşulun sağlanmadığını söyler. Aşağıdaki parça önceki örneklerdeki `faiss` ve `numpy` içe aktarmalarını varsayar; 1.16.0'daki uzun mesaj `...` ile kısaltıldı:

```python
iv = faiss.index_factory(3, "IVF2,Flat")
iv.add(np.eye(3, dtype="float32"))
# ✗ RuntimeError: Error in virtual void faiss::IndexIVFFlat::add_core(...) at .../IndexIVFFlat.cpp:85: Error: 'is_trained' failed
```

**Yanlış boyutta vektör.** 3 boyutlu bir düz indekse 4 sütunlu bir dizi eklemek, 1.16.0'da mesajsız bir `AssertionError` verdi. Mesaj boş olduğu için sorunun boyut olduğunu tahmin etmeniz gerekir; dizilerin `shape` değerini her zaman denetleyin.

**Eksik sonuçlar.** İndekste k'dan az vektör varsa (ya da IVF'de bakılan kümelerde yeterli vektör yoksa), FAISS eksik yerleri `-1` kimliğiyle doldurur. Uzaklık olarak da L2 indekslerinde float32'nin en büyük değerine yakın bir sayı (`3.4028235e+38`) döner. Bir düz indekse 3 vektör ekleyip 5 komşu istediğimizde dönen kimlikler `[0, 1, 2, -1, -1]` oldu. `-1`'i bir kimlik gibi kullanıp üst veri tablonuzda ararsanız, Python'da negatif indeks listenin son elemanını verir ve sessizce yanlış bir kayıt alırsınız.

::: warning -1 kimliklerini süzmemek
FAISS'in döndürdüğü `I` dizisinde `-1` "sonuç yok" demektir. Sonuçları üst veriyle eşleştirmeden önce `-1` değerlerini atın. Özellikle IVF'de küçük bir `nprobe` ile ya da filtrelenmiş küçük bir indeksle bu durum sanıldığından sık yaşanır.
:::

**Rastgele verilerle karar vermek.** Aşağıdaki kod (`faiss-cpu` 1.16.0 ile çalıştırıldı) aynı IVF indeksini aynı ayarla iki veride deniyor: yukarıdaki kümeli veride ve 0 ile 1 arasında düzgün dağılmış rastgele vektörlerde.

```python
import faiss
import numpy as np

d, k = 64, 10
rng = np.random.default_rng(42)
merkezler = rng.random((50, d), dtype="float32")


def kumeli(n):
    return merkezler[rng.integers(0, 50, n)] + 0.05 * rng.standard_normal((n, d), dtype="float32")


def duzgun(n):
    return rng.random((n, d), dtype="float32")


for ad, uret in [("kümeli", kumeli), ("düzgün rastgele", duzgun)]:
    veriler, sorgular = uret(10_000), uret(100)
    duz = faiss.IndexFlatL2(d)
    duz.add(veriler)
    _, dogru = duz.search(sorgular, k)
    ivf = faiss.index_factory(d, "IVF100,Flat")
    ivf.train(veriler)
    ivf.add(veriler)
    ivf.nprobe = 4
    _, I = ivf.search(sorgular, k)
    oran = sum(len(set(a) & set(b)) for a, b in zip(I, dogru)) / dogru.size
    print(f"{ad:16} IVF100,Flat nprobe=4 duyarlılık {oran:.2f}")
```

```text
kümeli           IVF100,Flat nprobe=4 duyarlılık 0.99
düzgün rastgele  IVF100,Flat nprobe=4 duyarlılık 0.24
```

Aynı indeks, aynı ayarla, kümeli veride %99, düzgün rastgele veride %24 duyarlılık verdi. Düzgün rastgele 64 boyutlu vektörlerde her noktanın komşuları uzayın her yanına dağılır; kümelere bölmenin bir anlamı kalmaz. Gerçek gömme vektörleri ise kümeli olduğu için yaklaşık arama onlarda iyi çalışır. İndeks seçerken ve ayarlarken, rastgele vektörlerle değil, kendi verinizden alınmış bir örnekle ölçün.

## FAISS ne zaman seçilir?

FAISS'in güçlü olduğu durumlar:

- **Toplu ve çevrimdışı işler.** Milyonlarca vektörü bir kez indeksleyip çok sayıda sorguyu toplu çalıştırmak: kopya belge tespiti, kümeleme, bir gömme modelinin değerlendirilmesi ([Gömme değerlendirme](./embedding-evaluation)).
- **Araştırma ve deneme.** İndeks türlerini ve ayarlarını hızla karşılaştırmak. `index_factory` metinleri bu iş için tasarlanmıştır.
- **Bir hizmetin içine gömülü arama.** Veri seyrek değişiyorsa, indeksi bir dosyadan yükleyip bellekte arayan küçük bir hizmet yazmak yalın bir çözümdür. Güncellemeler için indeksi periyodik olarak yeniden kurup değiştirirsiniz.
- **GPU ile çok büyük toplu aramalar.** FAISS'in GPU indeksleri, aynı işi CPU indekslerinin yerine geçerek GPU'da yapar.

Bir vektör veritabanının daha uygun olduğu durumlar ise sürekli ve eşzamanlı yazmalar, üst veriyle filtreli arama, birden çok kullanıcı ve kiracı, yüksek erişilebilirlik ve yedekleme gerektiren uygulamalardır. Bu araçlar bu bölümün sonraki sayfalarında tanıtılır: [Chroma](./chroma), [Qdrant](./qdrant), [Milvus](./milvus), [Weaviate](./weaviate), [Pinecone](./pinecone), [LanceDB](./lancedb) ve mevcut veritabanlarına eklenen [pgvector](./pgvector) gibi çözümler.

::: danger FAISS'te erişim kontrolü yoktur
Bir FAISS indeksinde, içindeki her vektör her aramaya açıktır; kullanıcı, kiracı ya da izin kavramı yoktur. Birden çok müşterinin vektörlerini tek bir indekse koyup sonuçları sonradan uygulama kodunda süzerseniz, süzme kodundaki tek bir hata başka müşterinin belgelerini gösterir; k sonucun çoğu başka müşterilere ait çıkarsa da kullanıcıya eksik sonuç döner. Çok kiracılı bir uygulamada her kiracıya ayrı bir indeks verin ya da filtrelemeyi ve yetkiyi bir veritabanı katmanına bırakın. İndeks dosyalarını da veri gibi koruyun: gömme vektörleri, ürettikleri metnin anlamını taşır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Kütüphane | Library | Programınızın içinde çalışan, kendi sunucusu olmayan kod paketi. |
| Sarmalayıcı | Wrapper | Bir dilde yazılmış kodu başka bir dilden çağrılabilir kılan ince katman. |
| Düz indeks | Flat index | Her vektörü sıkıştırmadan saklayıp her sorguda hepsiyle karşılaştıran kesin indeks. |
| İç çarpım | Inner product | İki vektörün karşılıklı elemanlarının çarpımlarının toplamı; nokta çarpımı. |
| Kaba nicemleyici | Coarse quantizer | IVF'de bir vektörün hangi kümeye düştüğünü bulan bileşen. |
| İndeks fabrikası | Index factory | Bir indeksi kısa bir metinden kuran FAISS fonksiyonu (`index_factory`). |
| Eğitim | Training | IVF merkezlerini ya da PQ kod kitaplarını örnek veriden öğrenme adımı (`train`). |
| Duyarlılık | Recall | Doğru en yakın komşuların ne kadarının bulunduğu. |
| Yaklaşık en yakın komşu | Approximate nearest neighbor (ANN) | Bazı doğru komşuları kaçırma pahasına hızlı arama. |
| Kalıcılık | Persistence | Verinin program kapandıktan sonra da korunması. |

## Özet

::: tip Özet
- FAISS, ağırlıklı olarak Meta FAIR'de geliştirilen, C++ ile yazılmış ve Python arayüzü olan, MIT lisanslı bir vektör arama kütüphanesidir. 2017'de açık kaynak oldu; PyPI'daki `faiss-cpu` sürümü Kasım 2026'da 1.16.0'dır.
- FAISS bir veritabanı değildir: eşzamanlı yazma, yük dengeleme, parçalama, işlem yönetimi ve üst veri saklama sağlamaz ("The Faiss library", 2024).
- Arayüz basittir: `train`, `add`, `search`. `search` uzaklıkları (`D`) ve kimlikleri (`I`) döndürür; L2 uzaklıkları karedir, eksik sonuçlar `-1`'dir.
- Temel indeks aileleri Flat, IVF, HNSW, PQ, IVFPQ ve SQ'dur; `index_factory` metinleri bunları birleştirir. GPU'da Flat ve IVF desteklenir, HNSW desteklenmez.
- Örneğimizde IVF100,Flat `nprobe=4` ile %99, HNSW32 %100 duyarlılık verdi; IVF100,PQ8 belleği onda bire indirdi ama duyarlılığı 0,42'ye düşürdü.
- `IndexIDMap` kendi kimliklerinizi, `normalize_L2` + `IndexFlatIP` kosinüs benzerliğini, `write_index` ve `read_index` kaydetmeyi sağlar. Üst veri ve erişim kontrolü sizin işinizdir.
- İndeksleri rastgele değil, gerçek verinizden alınmış örneklerle ölçün: aynı IVF indeksi kümeli veride %99, düzgün rastgele veride %24 duyarlılık verdi.
:::

## Kaynaklar

- [Douze ve arkadaşları (2024): The Faiss library (arXiv)](https://arxiv.org/abs/2401.08281)
- [The Faiss library (arXiv, HTML sürümü v4)](https://arxiv.org/html/2401.08281v4)
- [FAISS GitHub deposu](https://github.com/facebookresearch/faiss)
- [FAISS wiki: The index factory](https://github.com/facebookresearch/faiss/wiki/The-index-factory)
- [FAISS wiki: Guidelines to choose an index](https://github.com/facebookresearch/faiss/wiki/Guidelines-to-choose-an-index)
- [FAISS wiki: MetricType and distances](https://github.com/facebookresearch/faiss/wiki/MetricType-and-distances)
- [PyPI: faiss-cpu](https://pypi.org/project/faiss-cpu/)
- [faiss-wheels deposu (arşivlendi)](https://github.com/faiss-wheels/faiss-wheels)
