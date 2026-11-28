---
title: Milvus veritabanı (Milvus)
description: "Milvus: geliştiricisi, lisansı ve sürümleri, Milvus Lite, Standalone, Distributed ve Zilliz Cloud, dört katmanlı mimari, şemalı koleksiyonlar, bölümler ve segmentler, vektör tipleri ve uzaklık ölçüleri, indeks türleri, tutarlılık seviyeleri, BM25 tam metin ve hibrit arama, çok kiracılık seçenekleri, pymilvus ile çalıştırılmış Milvus Lite örneği, bölüm ve tutarlılık taklidi, ne zaman seçileceği."
---

# Milvus veritabanı (Milvus)

Milvus, milyarlarca vektöre kadar ölçeklenmek için tasarlanmış, açık kaynak ve dağıtık bir vektör veritabanıdır. Hesaplama ile depolamayı birbirinden ayırır, işi farklı türde düğümlere böler ve veriyi nesne depolamada tutar. Aynı API'yi bir dizüstü bilgisayarda tek bir Python paketi olarak da çalıştırabilirsiniz. Bu sayfada Milvus'un mimarisini, veri modelini ve iki önemli kavramını, bölümleri ve tutarlılık seviyelerini görecek, Milvus Lite ile gerçek bir örnek çalıştıracak, sonra bu iki kavramı standart kütüphaneyle kendiniz modelleyeceksiniz.

::: info Bu konuda
- Milvus nedir, kim geliştirir, lisansı ve sürümü
- Dört dağıtım biçimi: Lite, Standalone, Distributed, Zilliz Cloud
- Mimari: erişim, koordinatör, işçi düğümleri, depolama
- Veri modeli: şema, alanlar, bölümler ve segmentler
- Vektör tipleri, uzaklık ölçüleri ve indeks türleri
- Tutarlılık seviyeleri
- Tam metin arama, hibrit arama ve çok kiracılık
- `pymilvus` ve Milvus Lite ile en küçük örnek
- Bölümleri ve tutarlılığı standart kütüphaneyle modellemek
- Milvus ne zaman seçilir, ne zaman seçilmez?
:::

## Milvus nedir?

Milvus'u Zilliz şirketi geliştirdi ve sonra Linux Foundation'a bağlı LF AI & Data Foundation'a bağışladı. Proje bugün bu vakfın çatısı altında geliştirilir. Vektör veritabanlarının genel görevi [Vektör veritabanları](./vector-databases) konusundadır.

- **Lisans:** Apache 2.0.
- **Sürüm:** Kasım 2026'da GitHub'daki en son sunucu sürümü 3.0.6'dır; 2.6 serisi de bakım sürümleri almaya devam ediyor (2.6.27). Python istemcisi `pymilvus` 3.0.3, yerel çalışma paketi `milvus-lite` 3.2.2'dir. Bu sayfadaki indeks listesi 3.0.x belgelerinden, mimari anlatımı 2.6 dönemi belgelerinden alınmıştır.
- **Kendi tanımı:** Belgeler Milvus'u gömme vektörlerini yapılandırılmış üst verilerle birlikte saklayan bir vektör veritabanı olarak tanımlar.

## Dört dağıtım biçimi

| Biçim | Nedir? | Ne için? |
| --- | --- | --- |
| Milvus Lite | `pymilvus` ile kullanılan bir Python kütüphanesi; veriyi yerel bir klasörde tutar | Not defterleri, dizüstü bilgisayar, prototip, uç cihazlar |
| Milvus Standalone | Tek bir Docker imajı olarak gelen tek makineli sunucu | Tek makineye sığan yükler |
| Milvus Distributed | Kubernetes üzerinde çalışan, bileşenleri ayrı ölçeklenen küme | Belgelere göre milyar ölçeğindeki yükler |
| Zilliz Cloud | Zilliz'in işlettiği yönetilen hizmet | Küme işletmek istemeyenler |

Üçünde de aynı `pymilvus` API'sini kullanırsınız. Fark, `MilvusClient(...)` fonksiyonuna verdiğiniz adrestedir: `"./notlar.db"` gibi `.db` ile biten yerel bir yol Milvus Lite'ı açar, bir `http://...` adresi ise çalışan bir Milvus sunucusuna bağlanır.

Milvus Lite'ın belgeleri (3.2.2) sınırlarını açıkça listeler. Bir veritabanı klasörünü aynı anda yalnızca bir süreç açabilir. Aynı koleksiyona eşzamanlı yazma güvenli değildir. Kimlik doğrulama, kullanıcılar, roller ve TLS yoktur. İkili, float16, bfloat16 ve int8 vektör alanları ile çarpım nicemleme indeksleri desteklenmez. Desteklenen vektör indeksleri FLAT, IVF_FLAT, IVF_SQ8, HNSW, HNSW_SQ ve AUTOINDEX gibi temel türlerdir. Belgeler büyük ölçekli üretim için Standalone, Distributed ya da Zilliz Cloud'u önerir.

::: tip Akılda tutun
Milvus Lite ile yazdığınız kod, adres satırını değiştirince bir Milvus sunucusunda da çalışır. Ama Lite'ın kendisi tek süreçli, kimlik doğrulamasız bir geliştirme aracıdır; üretim için değildir.
:::

## Mimari

Milvus'un mimari belgesi dört katman tanımlar ve hesaplama ile depolamanın ayrı olduğunu vurgular. Her katman ayrı ölçeklenir ve ayrı toparlanır.

<VecMilvusArchitectureDiagram />

- **Erişim katmanı:** Durumsuz (**stateless**) proxy'lerden oluşur. İstekleri doğrular, işçilerden gelen ara sonuçları birleştirip istemciye döndürür. Durumsuz olmaları, birini kapatıp yenisini açmanın veri kaybettirmemesi demektir.
- **Koordinatör:** Belgeler onu "Milvus'un beyni" diye anar ve kümede her an tek bir koordinatörün etkin olduğunu yazar. Şema işlemlerini, zaman damgalarını, sorgu yönlendirmeyi ve sıkıştırma ile indeks kurma görevlerini yönetir.
- **İşçi düğümleri:** Streaming node yeni gelen veriyi ve parça düzeyindeki tutarlılığı yönetir, büyüyen veriyi mühürlü segmentlere dönüştürür. Query node mühürlü veriyi nesne depolamadan yükleyip sorgular. Data node sıkıştırma ve indeks kurma gibi arka plan işlerini yapar.
- **Depolama:** Meta depolama (etcd) şemaları ve kontrol noktalarını tutar. Yazma öncesi günlük (**write-ahead log**, WAL) her yazıyı kalıcı hale gelmeden önce kaydeder; Woodpecker, Kafka ya da Pulsar kullanılabilir. Nesne depolama (MinIO, Amazon S3, Azure Blob) veri ve indeks dosyalarını tutar.

Bu tasarımın pratik sonucu şudur: sorgu yükü artınca yalnızca query node ekler, yazma yükü artınca streaming node ekler, verinin kendisini taşımazsınız. Bedeli de işletme karmaşıklığıdır: Distributed kurulum etcd, bir WAL sistemi ve bir nesne depolama hizmeti gerektirir. Dağıtık aramanın genel sorunları [Dağıtık vektör araması](./distributed-vector-search) ve [Vektör veritabanı ölçekleme](./vector-database-scaling) konularında anlatılır.

## Veri modeli: şema, bölümler, segmentler

Milvus ilişkisel veritabanlarına benzer biçimde şemalıdır (**schema**). Bir koleksiyon oluştururken alanlarını tanımlarsınız:

- **Birincil anahtar alanı:** Her kaydın benzersiz kimliği, tam sayı ya da metin.
- **Vektör alanları:** Bir koleksiyonda birden çok vektör alanı olabilir (örneğin bir yoğun ve bir seyrek vektör).
- **Skaler alanlar:** Tam sayı, ondalık sayı, metin (`VARCHAR`), mantıksal değer, dizi ve JSON. Belgeler 3.0'da coğrafi konum ve metin gibi gelişmiş tipler de sayar.
- **Dinamik alan:** Açıksa, şemada tanımlanmamış anahtarlar da kabul edilir ve gizli bir JSON alanında saklanır.

Hızlı kurulumda (`create_collection` fonksiyonuna yalnızca `dimension` vermek) Milvus `id` (INT64, birincil anahtar) ve `vector` alanlarını kendisi oluşturur ve dinamik alanı açar. Aşağıdaki örnekte bunu kullanıyoruz; `describe_collection` çıktısında `enable_dynamic_field: True` olduğunu gördük.

**Bölümler (partitions)** bir koleksiyonu mantıksal parçalara ayırır. Her koleksiyonda kendiliğinden bir `_default` bölümü vardır ve çok kiracılık belgesine göre bir koleksiyonda en çok 1.024 bölüm olabilir. Aramada `partition_names` verirseniz yalnızca o bölümler taranır.

**Segmentler** verinin fiziksel birimleridir. Yeni yazılar önce büyüyen (**growing**) veriye girer ve streaming node tarafından sorgulanır; streaming node bu veriyi zamanla mühürlü (**sealed**) segmentlere dönüştürür. Mühürlü segmentleri query node'lar sorgular, indekslerini de data node'lar kurar.

<VecMilvusPartitionDiagram />

::: warning Bölüm anahtarı ile bölüm aynı şey değildir
Bölümleri elle oluşturmak (`create_partition`) ve aramada adlarını vermek küçük, sabit gruplar için uygundur. Kiracı sayınız binlerce ya da milyonlarca olacaksa, 1.024 bölüm sınırına çarparsınız. Bunun için Milvus'un bölüm anahtarı (**partition key**) özelliği vardır: şemadaki bir alanı bölüm anahtarı yaparsınız, Milvus bu alanın değerinden bir özet (**hash**) değeri hesaplayıp kaydı ona göre bir bölüme koyar. Belgelere göre Milvus bu durumda varsayılan olarak 16 bölüm oluşturur (`num_partitions` ile değiştirilebilir) ve filtrede bölüm anahtarı alanını kullandığınızda aramayı ilgili bölümlerle sınırlar. Bir kiracının verisi başka kiracılarla aynı bölüme düşebilir; ayrımı yine filtre sağlar.
:::

## Vektör tipleri, uzaklık ölçüleri ve indeksler

Milvus'ta uzaklık ölçüsü (**metric type**) vektör tipine bağlıdır:

| Vektör tipi | Ölçüler |
| --- | --- |
| Yoğun ondalıklı (`FLOAT_VECTOR`, `FLOAT16_VECTOR`, `BFLOAT16_VECTOR`, `INT8_VECTOR`) | `L2`, `IP`, `COSINE` |
| İkili (`BINARY_VECTOR`) | `JACCARD`, `HAMMING` |
| Seyrek (`SPARSE_FLOAT_VECTOR`) | `IP`; tam metin aramada `BM25` |

Ölçülerin kendisi [Öklid uzaklığı](./euclidean-distance), [Nokta çarpımı benzerliği](./dot-product-similarity) ve [Kosinüs benzerliği](./cosine-similarity) konularında anlatılır.

Milvus'un en geniş tarafı indeks seçenekleridir. 3.0.x belgelerindeki "Index Explained" tablosuna göre `FLOAT_VECTOR` alanları için şu indeksler vardır:

- **Kaba kuvvet:** FLAT (kesin arama, [Kesin en yakın komşu araması](./exact-nearest-neighbor-search)).
- **Kümeleme tabanlı:** IVF_FLAT, IVF_SQ8, IVF_PQ, IVF_RABITQ ([IVF](./ivf), [IVF-PQ](./ivf-pq)).
- **Graf tabanlı:** HNSW ve nicemlenmiş türevleri HNSW_SQ, HNSW_PQ, HNSW_PRQ ([HNSW](./hnsw)).
- **Disk tabanlı:** DISKANN. Belgelerine göre grafı ve asıl vektörleri diskte, çarpım nicemlemeyle sıkıştırılmış kodları bellekte tutar ve hızlı bir NVMe SSD önerir.
- **Öteki:** SCANN, AISAQ ve FAISS indeksleri.
- **GPU:** GPU_CAGRA, GPU_IVF_FLAT, GPU_IVF_PQ, GPU_BRUTE_FORCE.

Seyrek vektörler için SPARSE_INVERTED_INDEX, ikili vektörler için BIN_FLAT, BIN_IVF_FLAT ve MINHASH_LSH vardır. Skaler alanlar için de INVERTED, BITMAP, STL_SORT ve Trie gibi indeksler kurarak filtreleri hızlandırırsınız. Hangi indeksi seçeceğinizden emin değilseniz `AUTOINDEX` Milvus'un seçmesine izin verir; aşağıdaki Lite örneğinde `describe_index` çıktısı `AUTOINDEX` ve `COSINE` gösterdi.

::: tip Akılda tutun
Milvus'ta indeks seçimi bir ödünleşim seçimidir: HNSW hızlı ama bellek ister, IVF ailesi ve nicemleme belleği azaltır, DISKANN vektörleri diske taşır, GPU indeksleri yüksek verim için GPU kullanır. Bu ödünleşimler [İndeks optimizasyonu](./index-optimization) konusunda anlatılır.
:::

## Tutarlılık seviyeleri

Dağıtık bir sistemde bir kaydı yazdığınız an ile o kaydın aramada göründüğü an arasında bir gecikme olabilir. Milvus bu gecikmeyi ne kadar tolere edeceğinizi bir tutarlılık seviyesiyle (**consistency level**) seçmenizi sağlar. Belgeler dört seviye tanımlar:

| Seviye | Anlamı | Bedeli |
| --- | --- | --- |
| `Strong` | Arama her zaman en son yazılan veriyi görür | En yüksek arama gecikmesi |
| `Bounded` | Veri en fazla belirli bir süre geriden gelebilir | Orta; Milvus'un varsayılanı |
| `Session` | Aynı oturumda yaptığınız yazmaları hemen görürsünüz | Başkalarının yeni yazıları gecikebilir |
| `Eventually` | Hiç beklemez; kopyalar zamanla aynı hale gelir | En düşük gecikme, en eski veri |

Tutarlılık seviyesini tek bir arama, hibrit arama ya da sorgu için ayarlayabilirsiniz. Kopyalar arasındaki tutarlılık sorunu [Vektör veritabanı kopyalama](./vector-database-replication) konusunda genel olarak anlatılır.

::: warning Yazıp hemen aradığınız kayıt görünmeyebilir
Varsayılan seviye `Bounded` olduğu için, bir belgeyi ekleyip hemen aynı belgeyle arama yapan bir test bazen o belgeyi bulamaz. Bu bir hata değil, seçilmiş bir tutarlılık seviyesinin sonucudur. Testlerde ya da "yükle ve hemen göster" akışlarında o aramaya `Strong` ya da `Session` seviyesini verin; yüksek trafikli arama uç noktalarında ise varsayılanı koruyun.
:::

## Tam metin arama, hibrit arama, çok kiracılık

**Tam metin arama.** Milvus, BM25 puanlamasını bir fonksiyon olarak sunar. Şemada analiz edilen bir metin alanı (`enable_analyzer=True`) ve bir `SPARSE_FLOAT_VECTOR` alanı tanımlarsınız; `FunctionType.BM25` fonksiyonu metni yazarken seyrek vektöre çevirir. Bu alana `SPARSE_INVERTED_INDEX` indeksini `metric_type="BM25"` ile kurarsınız. Aramada düz metin gönderirsiniz; Milvus onu da seyrek vektöre çevirir. BM25'in kendisi [BM25](./bm25), tam metin arama [Tam metin arama](./full-text-search) konusundadır.

**Hibrit arama.** Milvus'ta hibrit arama birden çok vektör alanı üzerinde ayrı ANN aramaları yapıp sonuçları birleştirmektir. Her arama bir `AnnSearchRequest` ile tanımlanır (kendi filtresi olabilir); `hybrid_search` bunları çalıştırır ve bir sıralayıcıyla birleştirir: RRF (`RRFRanker`) ya da ağırlıklı toplama (`WeightedRanker`). Hibrit aramanın genel fikri [Hibrit arama](./hybrid-search), RRF [Karşılıklı sıra birleştirme](./reciprocal-rank-fusion) konusundadır.

**Çok kiracılık.** Milvus'un çok kiracılık belgesi dört düzey sayar:

| Düzey | En çok kiracı (varsayılan) | Yalıtım | Kiracılar arası arama |
| --- | --- | --- | --- |
| Veritabanı | 64 | Fiziksel, rol tabanlı erişim denetimi var | Yok |
| Koleksiyon | 65.536 | Fiziksel, rol tabanlı erişim denetimi var | Yok |
| Bölüm | Koleksiyon başına 1.024 | Fiziksel, şema ortak | Var |
| Bölüm anahtarı | Milyonlar | Fiziksel ve mantıksal karışık, daha zayıf | Var |

Kiracı sayınız arttıkça yalıtım zayıflar, esneklik azalır. Az sayıda büyük müşteri için veritabanı ya da koleksiyon, çok sayıda küçük kullanıcı için bölüm anahtarı uygundur. Veritabanı ve koleksiyon sınırları `milvus.yaml` ayarlarıyla yükseltilebilir.

## `pymilvus` ve Milvus Lite ile en küçük örnek

Aşağıdaki kod `pymilvus` 3.0 ve Milvus Lite 3.2.2 belgelerindeki hızlı başlangıç ve bölüm örneklerine göre yazılmıştır ve `pip install "pymilvus[milvus-lite]"` ile kurulmuş paketleri gerektirir. Kodu ayrı bir Python 3.12 sanal ortamında, `pymilvus` 3.0.3 ve `milvus-lite` 3.2.2 ile çalıştırdık; çıktı o çalıştırmadan alınmıştır. Vektörler 3 boyutlu ve elle yazılmıştır; gerçek gömme modelleri yüzlerce ya da binlerce boyut üretir.

```python
from pymilvus import MilvusClient

client = MilvusClient("./milvus-veri/notlar.db")
if client.has_collection("notlar"):
    client.drop_collection("notlar")

client.create_collection(
    collection_name="notlar",
    dimension=3,
    metric_type="COSINE",
)
client.create_partition(collection_name="notlar", partition_name="tr")
client.create_partition(collection_name="notlar", partition_name="en")

client.insert(collection_name="notlar", partition_name="tr", data=[
    {"id": 1, "vector": [0.9, 0.1, 0.0], "baslik": "Python ile ilk program", "kategori": "teknoloji", "yil": 2024},
    {"id": 2, "vector": [0.8, 0.0, 0.3], "baslik": "Yapay zeka haftalık bülteni", "kategori": "teknoloji", "yil": 2026},
    {"id": 3, "vector": [0.1, 0.9, 0.1], "baslik": "Derbi maçının özeti", "kategori": "spor", "yil": 2026},
])
client.insert(collection_name="notlar", partition_name="en", data=[
    {"id": 4, "vector": [0.85, 0.05, 0.2], "baslik": "AI weekly digest", "kategori": "teknoloji", "yil": 2026},
])

sonuc = client.search(
    collection_name="notlar",
    data=[[1.0, 0.0, 0.1]],
    filter='kategori == "teknoloji" and yil >= 2025',
    partition_names=["tr"],
    limit=2,
    output_fields=["baslik"],
)
for isabet in sonuc[0]:
    print(isabet["id"], round(isabet["distance"], 4), isabet["entity"]["baslik"])

tumu = client.search(
    collection_name="notlar",
    data=[[1.0, 0.0, 0.1]],
    filter='kategori == "teknoloji" and yil >= 2025',
    limit=2,
    output_fields=["baslik"],
)
print([isabet["id"] for isabet in tumu[0]])
client.close()
```

```text
2 0.9666 Yapay zeka haftalık bülteni
[4, 2]
```

Kodu adım adım okuyalım:

- `MilvusClient("./milvus-veri/notlar.db")` yerel bir yol aldığı için Milvus Lite'ı açar. Lite 3.2.2'de bu yol tek bir dosya değil, depolama dosyalarını tutan bir klasördür.
- `create_collection` hızlı kurulum yapar: `id` ve `vector` alanlarını oluşturur, dinamik alanı açar ve vektör alanına kosinüs ölçüsüyle bir indeks kurar.
- `create_partition` iki bölüm ekler: `tr` ve `en`. `insert` çağrılarında `partition_name` vererek her kaydı kendi bölümüne yazarız. `baslik`, `kategori` ve `yil` şemada tanımlı değil; dinamik alana girerler ve yine de filtrelenebilirler.
- `filter` parametresi Milvus'un ifade dilindedir: `'kategori == "teknoloji" and yil >= 2025'`. Bu, Chroma'nın sözlük tabanlı `where` filtresinden farklı olarak bir metin ifadesidir.
- İlk arama yalnızca `tr` bölümüne bakar: koşulu sağlayan tek Türkçe kayıt 2 numaralıdır. İkinci arama bütün bölümlere bakar ve İngilizce bülten (4) daha yakın olduğu için önce onu getirir.
- `distance` alanı kosinüs ölçüsünde bir benzerliktir (0.9666); büyük sayı daha yakın demektir. [Qdrant](./qdrant) örneğindeki puanla aynıdır.

::: warning Filtre ifadesine kullanıcı girdisini yapıştırmayın
`filter` bir metin ifadesi olduğu için, kullanıcının yazdığı bir değeri f-string ile ifadeye yapıştırmak, SQL'deki enjeksiyona benzer bir sorun doğurur: `kategori == "x" or 1 == 1` gibi bir değer filtreyi anlamsız hale getirebilir. Kullanıcı girdisini izin verilen değerler listesiyle karşılaştırın ya da Milvus'un filtre şablonlarını kullanın: ifadeye `kategori == {kat}` gibi bir yer tutucu yazar, değeri `filter_params={"kat": ...}` ile ayrı gönderirsiniz.
:::

## Bölümleri ve tutarlılığı standart kütüphaneyle modellemek

Milvus'un iki fikrini, bölüm budamasını ve tutarlılık seviyelerini, küçük bir modelle görelim. Aşağıdaki kod gerçek Milvus'un nasıl çalıştığını birebir taklit etmez; yalnızca iki fikri görünür kılar:

- Bir koleksiyon bölümlerden oluşur. Arama yalnızca istenen bölümlere bakarsa daha az uzaklık hesaplar.
- Her yazı bir günlüğe bir zaman damgasıyla girer. Arka plandaki işlem bu günlüğü belli bir hızla aranabilir veriye çevirir. Arama, tutarlılık seviyesine göre bir "garanti zamanı" seçer ve verinin o zamana kadar işlenmesini bekler.

```python
import random


class Koleksiyon:
    def __init__(self):
        self.bolumler = {"_default": []}
        self.gunluk = []
        self.saat = 0
        self.islenen_saat = 0

    def bolum_ekle(self, ad):
        self.bolumler[ad] = []

    def ekle(self, bolum, kimlik, vektor):
        self.saat += 1
        self.gunluk.append((self.saat, bolum, kimlik, vektor))
        return self.saat

    def arka_planda_isle(self, adim):
        hedef = min(self.islenen_saat + adim, self.saat)
        for saat, bolum, kimlik, vektor in self.gunluk:
            if self.islenen_saat < saat <= hedef:
                self.bolumler[bolum].append((kimlik, vektor))
        self.islenen_saat = hedef

    def ara(self, sorgu, k, bolumler=None, tutarlilik="Bounded", oturum_saati=0, tolerans=2):
        if tutarlilik == "Strong":
            garanti = self.saat
        elif tutarlilik == "Session":
            garanti = oturum_saati
        elif tutarlilik == "Bounded":
            garanti = max(self.saat - tolerans, 0)
        else:
            garanti = 0
        bekleme = 0
        while self.islenen_saat < garanti:
            self.arka_planda_isle(1)
            bekleme += 1
        hesap = 0
        adaylar = []
        for ad in bolumler or self.bolumler:
            for kimlik, vektor in self.bolumler[ad]:
                hesap += 1
                uzaklik = sum((a - b) ** 2 for a, b in zip(sorgu, vektor))
                adaylar.append((uzaklik, kimlik))
        adaylar.sort()
        return [kimlik for _, kimlik in adaylar[:k]], hesap, bekleme


def koleksiyon_kur():
    rastgele = random.Random(3)
    koleksiyon = Koleksiyon()
    for ad in ("tr", "en", "de"):
        koleksiyon.bolum_ekle(ad)
    for i in range(300):
        bolum = ("tr", "en", "de")[i % 3]
        koleksiyon.ekle(bolum, f"{bolum}-{i}", [rastgele.random() for _ in range(4)])
    koleksiyon.arka_planda_isle(300)
    return koleksiyon


sorgu = [0.2, 0.9, 0.4, 0.1]
koleksiyon = koleksiyon_kur()
_, hesap_tum, _ = koleksiyon.ara(sorgu, k=3)
_, hesap_tr, _ = koleksiyon.ara(sorgu, k=3, bolumler=["tr"])
print("bütün koleksiyon:", hesap_tum, "uzaklık hesabı")
print("yalnızca tr bölümü:", hesap_tr, "uzaklık hesabı")
print()

for seviye in ("Eventually", "Bounded", "Session", "Strong"):
    koleksiyon = koleksiyon_kur()
    benim_yazim = koleksiyon.ekle("tr", "tr-yeni", sorgu)
    for _ in range(4):
        koleksiyon.ekle("en", "en-baska", [0.0, 0.0, 0.0, 0.0])
    sonuc, _, bekleme = koleksiyon.ara(sorgu, k=1, bolumler=["tr"], tutarlilik=seviye, oturum_saati=benim_yazim)
    print(f"{seviye:10} ilk sonuç: {sonuc[0]:8} bekleme adımı: {bekleme}")
```

```text
bütün koleksiyon: 300 uzaklık hesabı
yalnızca tr bölümü: 100 uzaklık hesabı

Eventually ilk sonuç: tr-228   bekleme adımı: 0
Bounded    ilk sonuç: tr-yeni  bekleme adımı: 3
Session    ilk sonuç: tr-yeni  bekleme adımı: 1
Strong     ilk sonuç: tr-yeni  bekleme adımı: 5
```

Kodu parça parça okuyalım:

- `ekle` kaydı hemen bölüme koymaz; önce `gunluk` listesine bir zaman damgasıyla (`saat`) yazar. Bu, Milvus'taki WAL'ın basit bir karşılığıdır.
- `arka_planda_isle` günlükteki kayıtları sırayla bölümlere taşır ve `islenen_saat` değerini ilerletir. Gerçek Milvus'ta bu işi streaming node yapar.
- `ara` önce tutarlılık seviyesine göre bir `garanti` zamanı seçer. `Strong` en son yazının saatini, `Session` bu oturumun kendi son yazısının saatini, `Bounded` en son saatten `tolerans` kadar gerisini, `Eventually` ise sıfırı seçer. Sonra veri bu saate kadar işlenene dek bekler; `bekleme` kaç adım beklendiğini sayar.
- İlk iki satır bölüm budamasını gösterir: 300 kayıt üç bölüme eşit dağıldığı için yalnızca `tr` bölümünde arama 100 uzaklık hesabı yapar.
- Döngüde her seviye için koleksiyonu yeniden kurarız. Sonra sorgu vektörünün kendisini `tr-yeni` adıyla ekleriz; yani bu kayıt aramada kesinlikle birinci çıkmalıdır. Ardından başka bir oturumun yazdığını varsaydığımız 4 kayıt daha gelir.

Sonuçları okuyalım. `Eventually` hiç beklemedi ve yeni kaydı göremedi; eski bir kayıt (`tr-228`) birinci çıktı. `Session` yalnızca kendi yazısına kadar bekledi (1 adım) ve onu gördü. `Bounded` en son saatten 2 adım geriye kadar bekledi (3 adım); yeni kayıt o aralıkta kaldığı için göründü. `Strong` bütün yazılar işlenene kadar bekledi (5 adım). Gerçek sistemde her "adım" bir gecikmedir; daha güçlü tutarlılık, daha uzun bekleme demektir.

::: tip Akılda tutun
Bölüm budaması taranan veriyi azaltır; tutarlılık seviyesi ise tazelik ile gecikme arasında bir seçimdir. Kendi yazdığını hemen görmesi gereken akışlarda `Session`, her şeyi görmesi gerekenlerde `Strong` kullanın; geri kalanında varsayılan `Bounded` yeterlidir.
:::

## Ne zaman seçilir, ne zaman seçilmez?

Aşağıdaki ölçütler Milvus belgelerinde yazan özelliklerden çıkarılmıştır; bağımsız bir hız karşılaştırması burada verilmiyor.

**Milvus'u düşünebileceğiniz durumlar:**

- Veriniz tek bir makinenin belleğini aşacak kadar büyük ya da büyüyecek; okuma ve yazma yükünü ayrı ayrı ölçeklemek istiyorsunuz.
- Geniş bir indeks yelpazesine ihtiyacınız var: disk tabanlı (DISKANN), GPU tabanlı (CAGRA) ya da farklı nicemleme seçenekleri.
- Aynı koleksiyonda birden çok vektör alanı, seyrek vektörler ve BM25 tam metin arama gerekiyor.
- Kiracı sayınız çok büyük ve bölüm anahtarı gibi bir mekanizmaya ihtiyacınız var.
- Açık kaynak bir sistemi kendiniz işletmek ile yönetilen bir hizmet (Zilliz Cloud) arasında seçim yapabilmek istiyorsunuz.

**Milvus'un uygun olmayabileceği durumlar:**

- Küçük bir veri kümeniz var ve ekibiniz Kubernetes, etcd, bir WAL sistemi ve nesne depolamayı işletmek istemiyor. Distributed kurulumun işletme yükü küçük projelerde kazancını aşabilir; Standalone ya da daha basit bir sistem yeterli olabilir.
- Uygulamanız Milvus Lite ile üretime çıkacak. Lite tek süreçlidir, kimlik doğrulaması yoktur ve bazı vektör tiplerini ve indeksleri desteklemez.
- Şemasız, her kaydı farklı alanlarla yazdığınız bir veri modeli istiyorsunuz. Dinamik alan bunu kısmen sağlar, ama Milvus'un indeksleri ve filtreleri tanımlı alanlarda daha iyi çalışır.
- Vektörlerinizi ilişkisel verilerle aynı işlemde güncellemeniz gerekiyor; bu durumda [pgvector](./pgvector) daha basit olabilir.

## Güvenlik

::: danger Milvus Lite'ı ağa açmayın
Milvus Lite'ın belgeleri kimlik doğrulama, kullanıcılar, roller ve TLS desteklemediğini yazar ve yerel sunucuyu güvenilmeyen bir ağa açmamayı açıkça söyler. Lite'ı bir web sunucusunun arkasında çok kullanıcılı bir hizmet gibi kullanmayın. Kullanıcı verisi taşıyan her kurulumda kimlik doğrulaması ve rol tabanlı erişim denetimi olan Standalone, Distributed ya da Zilliz Cloud kullanın.
:::

::: danger Bölüm anahtarı yalıtımı zayıftır
Çok kiracılık belgesine göre bölüm anahtarı düzeyinde rol tabanlı erişim denetimi yoktur ve yalıtım veritabanı ya da koleksiyon düzeyine göre daha zayıftır. Kiracılar arasında yasal ya da sözleşmeye dayalı bir veri ayrımı gerekiyorsa (örneğin sağlık ya da finans verisi), bu kiracıları ayrı veritabanlarına ya da koleksiyonlara koyun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Bölüm | Partition | Bir koleksiyonun mantıksal alt parçası; aramada adıyla seçilebilir. |
| Bölüm anahtarı | Partition key | Kayıtları bir alanın değerine göre bölümlere kendiliğinden dağıtan şema özelliği. |
| Segment | Segment | Verinin fiziksel birimi; büyüyen ya da mühürlü olabilir. |
| Durumsuz | Stateless | Kalıcı veri tutmayan; kapatılıp yeniden açılabilen bileşen. |
| Yazma öncesi günlük | Write-ahead log (WAL) | Her yazının kalıcı hale gelmeden önce kaydedildiği günlük. |
| Tutarlılık seviyesi | Consistency level | Aramanın ne kadar yeni veriyi görmesi gerektiğini belirleyen ayar. |
| Dinamik alan | Dynamic field | Şemada tanımsız anahtarları saklayan gizli JSON alanı. |
| Şema | Schema | Koleksiyonun alanlarının adları ve tipleri. |

## Özet

::: tip Özet
- Milvus'u Zilliz geliştirdi ve LF AI & Data Foundation'a bağışladı; lisansı Apache 2.0'dır. Kasım 2026'da sunucu 3.0.6, `pymilvus` 3.0.3, `milvus-lite` 3.2.2 sürümündedir.
- Dağıtım biçimleri Milvus Lite, Standalone, Distributed ve Zilliz Cloud'dur; hepsi aynı `MilvusClient` API'sini kullanır.
- Mimari dört katmanlıdır: durumsuz proxy'ler, tek etkin koordinatör, streaming, query ve data node'lar, depolama (etcd, WAL, nesne depolama).
- Koleksiyonlar şemalıdır; bölümler mantıksal, segmentler fiziksel birimlerdir. `partition_names` aramayı bölümlerle sınırlar.
- Ölçüler vektör tipine bağlıdır (`L2`, `IP`, `COSINE`, `JACCARD`, `HAMMING`, `BM25`); indeks yelpazesi FLAT'tan HNSW, IVF, DISKANN ve GPU indekslerine kadar uzanır.
- Tutarlılık seviyeleri `Strong`, `Bounded` (varsayılan), `Session` ve `Eventually`'dir; tazelik ile gecikme arasında seçim yaparsınız.
- BM25 tam metin arama bir fonksiyonla seyrek vektöre dönüşür; hibrit arama birden çok `AnnSearchRequest`'i RRF ya da ağırlıklı toplamayla birleştirir.
- Çok kiracılık veritabanı, koleksiyon, bölüm ya da bölüm anahtarı düzeyinde kurulabilir; kiracı sayısı arttıkça yalıtım zayıflar.
:::

## Kaynaklar

- [Milvus belgeleri: Overview](https://milvus.io/docs/overview.md)
- [Milvus belgeleri: Architecture Overview](https://milvus.io/docs/architecture_overview.md)
- [Milvus belgeleri: Milvus Lite](https://milvus.io/docs/milvus_lite.md)
- [Milvus belgeleri: Index Explained](https://milvus.io/docs/index-explained.md)
- [Milvus belgeleri: Metric Types](https://milvus.io/docs/metric.md)
- [Milvus belgeleri: Consistency Level](https://milvus.io/docs/consistency.md)
- [Milvus belgeleri: Multi-tenancy Strategies](https://milvus.io/docs/multi_tenancy.md)
- [Milvus belgeleri: Full Text Search](https://milvus.io/docs/full-text-search.md)
- [Milvus belgeleri: Multi-Vector Hybrid Search](https://milvus.io/docs/multi-vector-search.md)
- [Milvus belgeleri: Use Partition Key](https://milvus.io/docs/use-partition-key.md)
- [Milvus belgeleri: Filter Templating](https://milvus.io/docs/filtering-templating.md)
- [Milvus belgeleri: DISKANN](https://milvus.io/docs/diskann.md)
- [milvus-io/milvus sürümleri (GitHub)](https://github.com/milvus-io/milvus/releases)
