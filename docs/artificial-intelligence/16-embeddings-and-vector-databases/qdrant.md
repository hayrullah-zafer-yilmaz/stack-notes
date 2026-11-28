---
title: Qdrant veritabanı (Qdrant)
description: "Qdrant: lisansı ve sürümü, yerel mod, Docker sunucusu, Qdrant Cloud ve Qdrant Edge, koleksiyon, nokta ve payload modeli, adlandırılmış ve seyrek vektörler, Dot, Cosine, Euclid ve Manhattan ölçüleri, HNSW ve payload indeksleri, nicemleme seçenekleri, must, should ve must_not filtreleri, Query API ile hibrit arama, çok kiracılık, qdrant-client ile çalıştırılmış örnek, standart kütüphaneyle filtre taklidi, ne zaman seçileceği."
---

# Qdrant veritabanı (Qdrant)

Qdrant, Rust ile yazılmış, açık kaynak bir vektör veritabanıdır. Öne çıkan özelliği, vektör aramasını zengin üst veri filtreleriyle birlikte, filtreyi aramanın dışına değil içine alarak yapmasıdır. Bu sayfada Qdrant'ın veri modelini, indekslerini, filtre dilini ve hibrit aramasını görecek, `qdrant-client` paketinin sunucusuz yerel moduyla küçük bir örnek çalıştıracak ve filtreli aramanın neden zor olduğunu standart kütüphaneyle kendiniz göreceksiniz.

::: info Bu konuda
- Qdrant nedir, lisansı ve sürümü
- Dağıtım biçimleri: yerel mod, sunucu, Qdrant Cloud, Qdrant Edge
- Veri modeli: koleksiyon, nokta, adlandırılmış vektörler ve payload
- Uzaklık ölçüleri, HNSW ve nicemleme
- Payload filtreleri ve payload indeksleri
- Query API ile hibrit arama
- Çok kiracılık
- `qdrant-client` ile en küçük örnek
- Filtreyi standart kütüphaneyle taklit etmek
- Qdrant ne zaman seçilir, ne zaman seçilmez?
:::

## Qdrant nedir?

Qdrant, Qdrant şirketinin geliştirdiği bir vektör veritabanıdır. Vektör veritabanlarının genel görevi [Vektör veritabanları](./vector-databases) konusunda anlatıldı; burada Qdrant'a özgü olanlara bakıyoruz.

- **Lisans:** Apache 2.0. Sunucu da Python istemcisi de bu lisansla dağıtılır.
- **Dil:** Sunucu Rust ile yazılmıştır. Python, JavaScript/TypeScript, Go, Rust, .NET ve Java için resmi istemciler vardır.
- **Sürüm:** Kasım 2026'da sunucunun son sürümü 1.20.2'dir; 1.20.0 Ekim 2026'da yayımlandı. Python istemcisi `qdrant-client` 1.20.0'dır (Ekim 2026).
- **Arayüz:** Belgelerdeki Docker komutu sunucuyu 6333 numaralı portta, HTTP üzerinden çalışan bir REST API'siyle başlatır.

Qdrant'ın belgeleri birçok özelliğin hangi sürümle geldiğini yazar. Bu sayfada da bir özelliğin yanında sürüm numarası görürseniz, o özellik o sürümden önceki sunucularda yoktur.

## Dağıtım biçimleri

Qdrant'ı dört biçimde çalıştırabilirsiniz:

| Biçim | Nasıl? | Ne için? |
| --- | --- | --- |
| Yerel mod | `QdrantClient(":memory:")` ya da `QdrantClient(path="...")` | Geliştirme, test, not defterleri |
| Sunucu | `docker run -p 6333:6333 qdrant/qdrant`, Kubernetes | Kendi altyapınızda üretim |
| Qdrant Cloud | Şirketin işlettiği yönetilen hizmet (ücretsiz katmanı vardır) | Sunucu işletmek istemeyenler |
| Qdrant Edge | Uygulamanın süreci içinde çalışan hafif sürüm | Uç cihazlarda yerel arama, isteğe bağlı sunucuyla eşitleme |

Yerel mod (**local mode**) Python istemcisinin bir özelliğidir: aynı API'yi bir sunucu olmadan, Python'un içinde çalıştırır. `":memory:"` verileri yalnızca bellekte tutar; `path` verirseniz değişiklikler o klasöre yazılır. İstemcinin README'si bu modu "geliştirme, prototipleme ve test" için önerir ve ölçek gerekince sunucu moduna geçmeyi söyler. `qdrant-client` 1.20.0'ın kaynak kodunda da bir sınır yazılıdır: koleksiyondaki nokta sayısı 20.000'i geçince "Local mode is not recommended for collections with more than 20,000 points" uyarısı gösterilir.

::: tip Akılda tutun
Yerel mod sunucu kurmadan aynı kodu denemenizi sağlar, ama üretim için değildir. Testleri yerel modda yazın; gerçek veriyle sunucuya ya da Qdrant Cloud'a geçin. Kodunuzda değişen tek şey `QdrantClient(...)` satırıdır.
:::

## Veri modeli: koleksiyon, nokta, payload

Qdrant'ta veriler koleksiyonlarda (**collection**) durur. Koleksiyonun her kaydına nokta (**point**) denir. Belgelerin tanımıyla bir nokta, "bir vektör ve isteğe bağlı bir payload'dan oluşan kayıttır".

<VecQdrantPointDiagram />

- **Kimlik:** 64 bit işaretsiz tam sayı ya da UUID olabilir. Rastgele bir metin kimlik kabul edilmez.
- **Vektörler:** Bir noktanın bir ya da daha çok vektörü olabilir. Adlandırılmış vektörler (**named vectors**, 0.10.0 sürümünden beri) sayesinde aynı noktada örneğin bir "baslik" ve bir "icerik" vektörü tutabilirsiniz; her birinin boyutu, uzaklık ölçüsü ve indeks ayarı ayrı olabilir. Seyrek vektörler (**sparse vectors**) 1.7.0'dan beri desteklenir. Bir vektör alanı, ColBERT gibi modellerin ürettiği "her token için bir vektör" yapısını, yani çoklu vektörü (**multivector**) de tutabilir.
- **Payload:** Noktaya eklenen JSON biçimindeki üst veri. Metin, sayı, mantıksal değer, tarih, coğrafi konum ve iç içe nesneler içerebilir. Qdrant'ın filtreleri bu payload'a uygulanır.

Qdrant'ta bütün yazma API'leri eş etkilidir (**idempotent**): aynı kimlikle bir noktayı yeniden yüklemek eskisinin üzerine yazar. Bu yüzden yükleme işlemi `upsert` adını taşır ve yarıda kalan bir yükleme işini baştan çalıştırmak güvenlidir.

::: warning Metin kimlikler hata verir
Belgelerinizi "doc-42" gibi kimliklerle tanıyorsanız bunları doğrudan nokta kimliği yapamazsınız. Yerel modda `id="abc"` ile denediğimizde `ValueError: Point id abc is not a valid UUID` hatası aldık. Kendi kimliğinizi payload'a bir alan olarak koyun ve nokta kimliği olarak bir tam sayı ya da UUID kullanın. Aynı belgenin her zaman aynı UUID'yi alması için `uuid.uuid5` gibi ada dayalı bir UUID üretebilirsiniz.
:::

## Uzaklık ölçüleri, HNSW ve nicemleme

Her vektör alanı için koleksiyonu oluştururken bir uzaklık ölçüsü seçersiniz. Qdrant'ın koleksiyon belgesi (2026) dört ölçü sayar: `Dot`, `Cosine`, `Euclid` ve `Manhattan`. Ölçülerin kendisi [Nokta çarpımı benzerliği](./dot-product-similarity), [Kosinüs benzerliği](./cosine-similarity), [Öklid uzaklığı](./euclidean-distance) ve [Manhattan uzaklığı](./manhattan-distance) konularında anlatılır. Seyrek vektörlerde ölçü her zaman `Dot`'tur.

Qdrant `Cosine` ölçüsünü özel bir yolla uygular: vektörleri yüklerken normalleştirir, sonra aramada nokta çarpımı kullanır. Normalleştirmenin neden kosinüsü nokta çarpımına indirdiği [Vektör normalleştirme](./vector-normalization) konusundadır.

::: warning Cosine koleksiyonundan okuduğunuz vektör yazdığınız vektör değildir
`[3.0, 4.0]` vektörünü `Cosine` ölçülü bir koleksiyona yazıp geri okuduğumuzda `[0.6, 0.8]` döndü (yerel modda, `qdrant-client` 1.20.0). Qdrant vektörü saklamadan önce normalleştirdiği için asıl uzunluk kaybolur. Vektörün asıl uzunluğu sizin için bir anlam taşıyorsa (örneğin başka bir sistemde nokta çarpımıyla kullanacaksanız), onu ayrıca saklayın ya da kaynağından yeniden üretin.
:::

**Vektör indeksi HNSW'dir.** Qdrant yoğun vektörler için HNSW grafı kurar; algoritma [HNSW](./hnsw) konusunda anlatılır. Belgelerdeki örnek yapılandırmada `m` 16, `ef_construct` 100 ve `full_scan_threshold` 10000'dir. Son ayar kilobayt cinsindendir (belgelere göre 1 KB, 256 boyutlu bir vektöre denk gelir): bir filtreye uyabilecek noktaların vektörlerinin tahmini toplam boyutu bu eşiğin altındaysa, sorgu planlayıcı grafı hiç kullanmadan bu noktaları tek tek tarar. HNSW ayarlarını koleksiyon oluşturulduktan sonra da değiştirebilirsiniz; Qdrant indeksi arka planda yeniden kurar.

**Nicemleme bellek kullanımını azaltır.** Nicemleme (**quantization**) vektörleri daha az bitle saklamaktır; temel fikir [Vektör nicemleme](./vector-quantization), çarpım nicemleme ise [Çarpım nicemleme](./product-quantization) konusunda anlatılır. Qdrant'ın nicemleme belgesi (2026) şu seçenekleri sayar:

| Yöntem | Sıkıştırma | Sürüm |
| --- | --- | --- |
| Skaler (float32'den 8 bitlik tam sayıya) | Yaklaşık 4 kat | 1.1.0 |
| Çarpım nicemleme | 64 kata kadar | 1.2.0 |
| İkili (boyut başına 1 bit) | 32 kat | 1.5.0 |
| 1.5 bitlik ve 2 bitlik ikili, asimetrik nicemleme | 21 ve 16 kat | 1.15.0 |
| TurboQuant | 4 ile 32 kat arası | 1.18.0 |

Sıkıştırılmış vektörlerle yapılan arama biraz isabet kaybettirir. Qdrant bunu iki ayarla dengeler: aşırı örnekleme (**oversampling**) sıkıştırılmış indeksten istenenden fazla aday getirir (örneğin `limit` 100 ve oversampling 2.4 ise 240 aday), yeniden puanlama (**rescoring**) da bu adayları asıl vektörlerle yeniden sıralar. Bu, [Yeniden sıralama](./reranking) fikrinin vektör düzeyindeki bir örneğidir.

## Payload filtreleri

Qdrant'ın filtre dili üç cümlecikten (**clause**) kurulur:

- **`must`:** Listedeki bütün koşullar sağlanmalı (VE).
- **`should`:** Listedeki koşullardan en az biri sağlanmalı (VEYA).
- **`must_not`:** Listedeki koşulların hiçbiri sağlanmamalı (DEĞİL).

Cümlecikler birlikte kullanılabilir ve iç içe yazılabilir. Koşul türleri arasında tam eşleşme (`match`), değerlerden herhangi biri (`match any`, SQL'deki `IN` gibi), hariç tutma (`match except`), sayı ve tarih aralıkları (`range`, `datetime range`), coğrafi kutu, yarıçap ve çokgen, iç içe nesneler için `nested`, tam metin koşulları ve kimlik listesi (`has_id`) bulunur.

**Payload indeksi filtreyi hızlandırır.** Bir payload alanına filtre uygulayacaksanız o alana bir payload indeksi kurarsınız. Belgelerdeki türler: `keyword`, `integer`, `float`, `bool`, `geo`, `datetime`, `text` ve `uuid`. Filtrenin genel sorunları [Üst veri filtreleme](./metadata-filtering) konusunda anlatılır; Qdrant'ın bu soruna cevabı filtreye duyarlı HNSW'dir. Payload indeksleri varken kurulan HNSW grafı, filtreye uyan noktaları birbirine bağlayan ek kenarlar kazanır. Böylece sıkı bir filtre grafı parçalasa bile arama uygun noktalara ulaşabilir.

::: warning Payload indeksini veriyi yüklemeden önce kurun
Qdrant'ın indeksleme belgesi bunu açıkça yazar: filtreye duyarlı ek kenarlar ancak HNSW grafı payload indekslerinden sonra kurulursa eklenir. Önce milyonlarca noktayı yükleyip sonra payload indeksi kurarsanız, filtreli aramanın bu indeksten yararlanması için HNSW'nin yeniden kurulması gerekir. Filtreleyeceğiniz alanları koleksiyonu tasarlarken belirleyin ve indekslerini ilk yüklemeden önce oluşturun.
:::

## Query API ile hibrit arama

1.10.0 sürümüyle gelen Query API, birden çok aramayı tek istekte birleştirmenizi sağlar. Temel yapı taşı ön getirmedir (**prefetch**): ana sorgu çalışmadan önce bir ya da daha çok alt sorgu aday getirir, ana sorgu bu adayları birleştirir ya da yeniden puanlar.

Hibrit arama (**hybrid search**) bu yapıyla kurulur: bir ön getirme yoğun vektörle, bir ötekisi seyrek vektörle ya da BM25 tam metin aramasıyla aday getirir, ana sorgu da sonuçları birleştirir. Hibrit aramanın genel fikri [Hibrit arama](./hybrid-search), BM25 ise [BM25](./bm25) konusundadır. Qdrant'ın birleştirme seçenekleri:

- **RRF (Reciprocal Rank Fusion):** Sonuçları puanlarına değil sıralarına göre birleştirir. Qdrant'ta sabit `k` varsayılan olarak 2'dir ve 1.16.0'dan beri değiştirilebilir. Pek çok kaynakta bu sabit 60 alınır; Qdrant'ın varsayılanı farklıdır. RRF'in kendisi [Karşılıklı sıra birleştirme](./reciprocal-rank-fusion) konusundadır.
- **Ağırlıklı RRF (1.17.0):** Her ön getirmeye bir ağırlık verirsiniz. Belgeler ağırlıkları bir değerlendirme kümesinde ayarlamayı, böyle bir küme yoksa varsayılanlarda bırakmayı önerir.
- **DBSF (Distribution-Based Score Fusion, 1.11.0):** Her aramanın puanlarını ortalaması ve standart sapmasıyla ölçekleyip toplar.
- **Formül sorguları (1.14.0):** Son puanı ön getirme puanından, payload alanlarından ve zamanla azalan fonksiyonlardan kurar; örneğin yeni belgeleri öne çıkarmak için.

## Çok kiracılık

Çok kiracılık (**multi-tenancy**), aynı sistemi birçok müşterinin ya da kullanıcının, birbirinin verisini görmeden paylaşmasıdır. Qdrant'ın çok kiracılık rehberinin ilk önerisi şudur: her kiracı için ayrı koleksiyon açmak "nadiren en verimli yoldur". Bunun yerine:

1. **Payload ile bölme.** Her noktaya bir kiracı alanı (`group_id` gibi) koyar, her sorguda bu alana filtre uygularsınız. Alan için `is_tenant: true` ile bir `keyword` payload indeksi kurmak (1.11.0) Qdrant'a aynı kiracının noktalarını diskte yan yana tutmasını söyler. HNSW ayarında `m` değerini 0, `payload_m` değerini sıfırdan büyük yaparsanız genel graf kurulmaz, her kiracı için ayrı bağlantılar kurulur; bu indekslemeyi hızlandırır, ama kiracı filtresi olmayan sorguları yavaşlatır.
2. **Kullanıcı tanımlı parçalama (1.7.0).** Her büyük kiracıya ayrı bir parça (**shard**) verirsiniz. Yalıtım güçlenir ama kaynak maliyeti artar; rehber bu yolu az sayıda büyük kiracı için önerir.
3. **Katmanlı çok kiracılık (1.16.0).** Küçük kiracılar ortak bir parçada durur; bir kiracı büyüyünce (rehber yaklaşık 20.000 noktayı eşik olarak verir) kendi parçasına taşınır.

Parçalamanın genel anlatımı [Vektör veritabanı parçalama](./vector-database-sharding) konusundadır.

## `qdrant-client` ile en küçük örnek

Aşağıdaki kod `qdrant-client` 1.20 belgelerindeki koleksiyon, nokta ve filtre örneklerine göre yazılmıştır ve paketin kurulu olmasını gerektirir. Kodu ayrı bir Python 3.12 sanal ortamında `pip install qdrant-client` ile kurup yerel modda (`":memory:"`) çalıştırdık; çıktı o çalıştırmadan alınmıştır. Vektörler 3 boyutlu ve elle yazılmıştır; gerçek gömme modelleri yüzlerce ya da binlerce boyut üretir.

```python
from qdrant_client import QdrantClient, models

client = QdrantClient(":memory:")
client.create_collection(
    collection_name="notlar",
    vectors_config=models.VectorParams(size=3, distance=models.Distance.COSINE),
)

client.upsert(
    collection_name="notlar",
    points=[
        models.PointStruct(id=1, vector=[0.9, 0.1, 0.0],
                           payload={"baslik": "Python ile ilk program", "kategori": "teknoloji", "yil": 2024}),
        models.PointStruct(id=2, vector=[0.8, 0.0, 0.3],
                           payload={"baslik": "Yapay zeka haftalık bülteni", "kategori": "teknoloji", "yil": 2026}),
        models.PointStruct(id=3, vector=[0.1, 0.9, 0.1],
                           payload={"baslik": "Derbi maçının özeti", "kategori": "spor", "yil": 2026}),
        models.PointStruct(id=4, vector=[0.0, 0.2, 0.9],
                           payload={"baslik": "Mercimek çorbası tarifi", "kategori": "yemek", "yil": 2025}),
    ],
)

filtre = models.Filter(
    must=[
        models.FieldCondition(key="kategori", match=models.MatchValue(value="teknoloji")),
        models.FieldCondition(key="yil", range=models.Range(gte=2025)),
    ]
)
cevap = client.query_points(
    collection_name="notlar",
    query=[1.0, 0.0, 0.1],
    query_filter=filtre,
    limit=2,
)
for nokta in cevap.points:
    print(nokta.id, round(nokta.score, 4), nokta.payload["baslik"])

filtresiz = client.query_points(collection_name="notlar", query=[1.0, 0.0, 0.1], limit=2)
print([n.id for n in filtresiz.points])
```

```text
2 0.9666 Yapay zeka haftalık bülteni
[1, 2]
```

Kodu adım adım okuyalım:

- `create_collection` 3 boyutlu, kosinüs ölçülü tek bir vektör alanı tanımlar. Adlandırılmış vektör istemediğimiz için `vectors_config` doğrudan bir `VectorParams` alır.
- `upsert` dört noktayı yükler. Her `PointStruct` bir tam sayı kimlik, bir vektör ve bir payload sözlüğü taşır.
- `Filter(must=[...])` iki koşulun birlikte sağlanmasını ister: `kategori` tam olarak "teknoloji" olmalı, `yil` 2025 ya da sonrası olmalı.
- `query_points` Query API'nin Python karşılığıdır. Filtre arama sırasında uygulanır; bu yüzden `limit=2` olsa da filtreyi yalnızca 2 numaralı nokta sağladığı için tek sonuç döner.
- Filtresiz aramada en yakın iki nokta 1 ve 2'dir.

Puanın 0.9666 olmasına dikkat edin. Bu, [Chroma](./chroma) sayfasındaki aynı örnekte gördüğünüz 0.0334 uzaklığın tümleyenidir: Qdrant kosinüs ölçüsünde benzerliği döndürür (büyük sayı daha yakın), Chroma uzaklığı döndürür (küçük sayı daha yakın). İki veritabanı arasında geçiş yaparken eşik değerlerinizi buna göre çevirmeniz gerekir.

## Filtreyi standart kütüphaneyle taklit etmek

Filtreyi aramanın içine almak neden önemlidir? Aşağıdaki kod 1000 noktalık rastgele bir koleksiyon üretir ve aynı filtreyi iki yolla uygular. Önce Qdrant'ın `must` ve `should` cümleciklerini yalnızca standart kütüphaneyle taklit ediyoruz, sonra iki stratejiyi karşılaştırıyoruz. Kod `random.Random(16)` ile sabit bir tohum kullanır; bu yüzden her çalıştırmada aynı sonucu verir.

```python
import math
import random


def kosul_tutar_mi(payload, kosul):
    alan, tur, hedef = kosul
    deger = payload.get(alan)
    if deger is None:
        return False
    if tur == "esit":
        return deger == hedef
    if tur == "herhangi":
        return deger in hedef
    if tur == "aralik":
        alt, ust = hedef
        return (alt is None or deger >= alt) and (ust is None or deger <= ust)
    raise ValueError(tur)


def filtre_tutar_mi(payload, must=(), should=(), must_not=()):
    if not all(kosul_tutar_mi(payload, k) for k in must):
        return False
    if should and not any(kosul_tutar_mi(payload, k) for k in should):
        return False
    if any(kosul_tutar_mi(payload, k) for k in must_not):
        return False
    return True


def kosinus(a, b):
    nokta = sum(x * y for x, y in zip(a, b))
    return nokta / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


rastgele = random.Random(16)
sehirler = ["İstanbul", "Ankara", "İzmir", "Bursa"]
noktalar = []
for kimlik in range(1, 1001):
    vektor = [rastgele.uniform(-1, 1) for _ in range(4)]
    payload = {
        "sehir": rastgele.choice(sehirler),
        "fiyat": rastgele.randint(100, 2000),
        "stokta": rastgele.random() < 0.3,
    }
    noktalar.append((kimlik, vektor, payload))

sorgu = [0.5, -0.2, 0.8, 0.1]
filtre = {
    "must": [("sehir", "esit", "İzmir"), ("stokta", "esit", True)],
    "should": [("fiyat", "aralik", (None, 500)), ("fiyat", "aralik", (1800, None))],
}

uygunlar = [n for n in noktalar if filtre_tutar_mi(n[2], **filtre)]
print("filtreye uyan nokta:", len(uygunlar))

en_iyi_10 = sorted(noktalar, key=lambda n: kosinus(sorgu, n[1]), reverse=True)[:10]
sonradan = [n for n in en_iyi_10 if filtre_tutar_mi(n[2], **filtre)]
print("önce ara, sonra filtrele:", [n[0] for n in sonradan])

birlikte = sorted(uygunlar, key=lambda n: kosinus(sorgu, n[1]), reverse=True)[:3]
for kimlik, vektor, payload in birlikte:
    print(kimlik, round(kosinus(sorgu, vektor), 3), payload)
```

```text
filtreye uyan nokta: 27
önce ara, sonra filtrele: []
112 0.86 {'sehir': 'İzmir', 'fiyat': 1912, 'stokta': True}
433 0.841 {'sehir': 'İzmir', 'fiyat': 412, 'stokta': True}
558 0.79 {'sehir': 'İzmir', 'fiyat': 314, 'stokta': True}
```

Kodu parça parça okuyalım:

- Her koşul `(alan, tür, hedef)` üçlüsüdür. `"aralik"` türünde hedef bir `(alt, üst)` çiftidir ve `None` o tarafın sınırsız olduğunu söyler; Qdrant'taki `Range(gte=..., lte=...)` gibi.
- `filtre_tutar_mi` üç cümleciği sırayla dener: `must` koşullarının hepsi, `should` koşullarından en az biri (liste boş değilse), `must_not` koşullarının hiçbiri.
- Örnek filtre "İzmir'de, stokta olan ve fiyatı ya 500'den düşük ya da 1800'den yüksek olan ürünler" der. 1000 noktadan yalnızca 27'si, yani yüzde 2.7'si bunu sağlıyor.
- **Önce ara, sonra filtrele** stratejisi vektöre en yakın 10 noktayı bulup filtreyi sonra uygular. 10 noktanın hiçbiri filtreyi geçmediği için sonuç boş liste.
- **Filtreyle birlikte ara** stratejisi yalnızca 27 uygun nokta arasında en yakınları arar ve istenen 3 sonucu verir.

<VecQdrantFilterDiagram />

Gerçek bir sistemde "önce ara" stratejisi 10 yerine örneğin 100 aday getirerek bu sorunu azaltmaya çalışabilir, ama filtre ne kadar sıkıysa o kadar çok aday gerekir ve bunun bir üst sınırı yoktur. Bizim kodumuz "birlikte ara" stratejisini kaba kuvvetle, 27 noktanın hepsini deneyerek uyguluyor. Qdrant aynı sonucu milyonlarca noktada, payload indeksiyle uygun noktaları bulup filtreye duyarlı HNSW grafında yalnızca bu noktalar arasında gezinerek elde eder. Uygun noktaların tahmini boyutu `full_scan_threshold` eşiğinin altındaysa da grafı bırakıp uygun noktaları tek tek tarar.

::: tip Akılda tutun
Sıkı bir filtrede "önce ara, sonra filtrele" boş ya da eksik sonuç verebilir. Qdrant filtreyi aramanın içinde uygular; bunun tam işe yaraması için filtrelenen alanlara veriyi yüklemeden önce payload indeksi kurun.
:::

## Ne zaman seçilir, ne zaman seçilmez?

Aşağıdaki ölçütler Qdrant'ın belgelerinde yazan özelliklerden çıkarılmıştır; bağımsız bir hız karşılaştırması burada verilmiyor.

**Qdrant'ı düşünebileceğiniz durumlar:**

- Sorgularınızın çoğu vektör aramasıyla birlikte karmaşık filtreler içeriyor (aralıklar, coğrafi koşullar, iç içe nesneler, `should` ve `must_not` birleşimleri).
- Aynı noktada birden çok vektör (adlandırılmış vektörler), seyrek vektörler ya da ColBERT tarzı çoklu vektörler tutmanız gerekiyor.
- Hibrit aramayı veritabanının içinde, tek istekte yapmak istiyorsunuz (Query API, RRF, DBSF).
- Belleği nicemlemeyle azaltmanız gerekiyor ve farklı nicemleme seçeneklerini denemek istiyorsunuz.
- Açık kaynak bir sunucuyu kendiniz işletmek ya da aynı yazılımın yönetilen halini kullanmak arasında seçim yapabilmek istiyorsunuz.

**Qdrant'ın uygun olmayabileceği durumlar:**

- Hiç sunucu işletmek istemiyorsunuz ve verileriniz 20.000 noktayı geçecek. Yerel mod bu boyutta önerilmez; ya sunucu işletirsiniz ya da yönetilen hizmete geçersiniz.
- Vektörleriniz ilişkisel verilerinizle aynı işlemde güncellenmeli. Qdrant ayrı bir sistemdir; iki sistem arasındaki tutarlılığı sizin kurmanız gerekir. Bu durumda [pgvector](./pgvector) daha basit olabilir.
- Kimlik olarak keyfi metinler kullanmak zorundasınız ve bunları UUID'ye çevirecek bir katman eklemek istemiyorsunuz.
- Analitik sorgular (gruplama, toplama, sütun taraması) vektör aramasından daha önemli. Qdrant bir arama motorudur; bu tür işler için [LanceDB](./lancedb) gibi sütunlu bir biçim ya da bir veri ambarı daha uygun olabilir.

## Güvenlik

::: danger Sunucuyu kimlik doğrulamasız açmayın
Qdrant'ın güvenlik belgesi bunu açıkça yazar: kendi kurduğunuz açık kaynak bir Qdrant, varsayılan olarak ona ulaşabilen herkesten gelen istekleri kabul eder ve bağlantılar şifresizdir. Docker ile hızlıca başlattığınız bir sunucuyu açık bir portta bırakırsanız, verilerinizi herkes okuyabilir ve silebilir. Sunucuyu iç ağda tutun, `api_key` ile bir yönetici anahtarı (gerekirse `read_only_api_key` ile salt okunur bir anahtar) tanımlayın, TLS'i açın ve anahtarları kodun içine değil bir gizli değer deposuna koyun. Qdrant Cloud'da API anahtarıyla kimlik doğrulama varsayılan olarak açıktır.
:::

::: danger Kiracı filtresini her sorguya zorla ekleyin
Payload ile çok kiracılık kurduğunuzda yalıtım tamamen sorgudaki filtreye bağlıdır. Tek bir uç noktada `group_id` filtresi unutulursa, o uç nokta bütün kiracıların verisini döndürür. Sorguları her zaman kiracı filtresini ekleyen tek bir yardımcı fonksiyon üzerinden kurun ve filtresiz bir sorgunun hata vermesini sağlayan testler yazın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Nokta | Point | Qdrant'ta bir kayıt: kimlik, bir ya da daha çok vektör ve payload. |
| Payload | Payload | Noktaya eklenen JSON biçimindeki üst veri. |
| Adlandırılmış vektör | Named vector | Aynı noktada ada göre ayrılan birden çok vektör alanı. |
| Çoklu vektör | Multivector | Bir alanda tek vektör yerine bir vektör listesi tutulması. |
| Yerel mod | Local mode | Python istemcisinin sunucusuz, süreç içi çalışma biçimi. |
| Eş etkili | Idempotent | Aynı işlemi birden çok kez yapmanın sonucu değiştirmemesi. |
| Payload indeksi | Payload index | Filtrelenen payload alanı için kurulan indeks. |
| Ön getirme | Prefetch | Ana sorgudan önce aday getiren alt sorgu. |
| Aşırı örnekleme | Oversampling | Nicemlenmiş indeksten istenenden fazla aday getirmek. |
| Yeniden puanlama | Rescoring | Adayları asıl vektörlerle yeniden sıralamak. |
| Çok kiracılık | Multi-tenancy | Birçok müşterinin aynı sistemi verileri ayrı kalarak paylaşması. |

## Özet

::: tip Özet
- Qdrant, Rust ile yazılmış, Apache 2.0 lisanslı bir vektör veritabanıdır; Kasım 2026'da sunucu 1.20.2, `qdrant-client` 1.20.0 sürümündedir.
- Yerel mod geliştirme ve test içindir (20.000 noktanın üstü önerilmez); üretimde Docker veya Kubernetes sunucusu, Qdrant Cloud ya da uç cihazlarda Qdrant Edge kullanılır.
- Bir nokta kimlik (tam sayı ya da UUID), bir ya da daha çok vektör (adlandırılmış, seyrek, çoklu) ve JSON payload taşır. Yazmalar eş etkilidir.
- Ölçüler `Dot`, `Cosine`, `Euclid`, `Manhattan`; `Cosine` vektörleri yüklerken normalleştirir. Arama sonucu benzerlik puanıdır, büyük sayı daha yakındır.
- Vektör indeksi HNSW'dir; skaler, ürün, ikili, 1.5/2 bitlik ve TurboQuant nicemleme seçenekleri vardır.
- Filtreler `must`, `should` ve `must_not` ile kurulur ve aramanın içinde uygulanır. Filtrelenen alanların payload indekslerini veriyi yüklemeden önce kurun.
- Query API (1.10.0) ön getirmelerle hibrit arama yapar; RRF'in `k` varsayılanı 2'dir.
- Çok kiracılıkta önerilen yol, `is_tenant` indeksli bir kiracı alanıyla tek koleksiyondur; büyük kiracılar kendi parçalarına taşınabilir.
:::

## Kaynaklar

- [qdrant/qdrant (GitHub)](https://github.com/qdrant/qdrant)
- [qdrant/qdrant sürümleri (GitHub)](https://github.com/qdrant/qdrant/releases)
- [qdrant/qdrant-client (GitHub)](https://github.com/qdrant/qdrant-client)
- [Qdrant belgeleri: Collections](https://qdrant.tech/documentation/concepts/collections/)
- [Qdrant belgeleri: Points](https://qdrant.tech/documentation/manage-data/points/)
- [Qdrant belgeleri: Filtering](https://qdrant.tech/documentation/concepts/filtering/)
- [Qdrant belgeleri: Indexing](https://qdrant.tech/documentation/concepts/indexing/)
- [Qdrant belgeleri: Quantization](https://qdrant.tech/documentation/guides/quantization/)
- [Qdrant belgeleri: Hybrid Queries](https://qdrant.tech/documentation/concepts/hybrid-queries/)
- [Qdrant belgeleri: Multitenancy](https://qdrant.tech/documentation/guides/multiple-partitions/)
- [Qdrant belgeleri: Security](https://qdrant.tech/documentation/security/)
