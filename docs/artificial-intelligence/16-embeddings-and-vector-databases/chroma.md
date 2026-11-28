---
title: Chroma veritabanı (Chroma)
description: "Chroma: lisansı ve sürümü, yerel, tek düğüm ve dağıtık (Chroma Cloud) dağıtım biçimleri, kiracı, veritabanı ve koleksiyon modeli, l2, cosine ve ip uzaklıkları, HNSW ve SPANN indeksleri, where ve where_document filtreleri, hibrit aramanın Cloud'a özgü olması, chromadb ile çalıştırılmış örnek, standart kütüphaneyle koleksiyon ve where filtresi taklidi, ne zaman seçileceği."
---

# Chroma veritabanı (Chroma)

Chroma, gömme vektörlerini üst verileri ve belge metinleriyle birlikte saklayan açık kaynak bir vektör veritabanıdır. En bilinen özelliği, hiçbir sunucu kurmadan bir Python paketinin içinde çalışabilmesidir: `pip install chromadb` yazıp iki satırla ilk koleksiyonunuzu oluşturursunuz. Bu sayfada Chroma'nın veri modelini, indekslerini ve filtrelerini görecek, gerçek `chromadb` paketiyle küçük bir örnek çalıştıracak, sonra aynı fikri standart kütüphaneyle kendiniz kuracaksınız.

::: info Bu konuda
- Chroma nedir, lisansı ve sürümü
- Üç dağıtım biçimi: yerel, tek düğüm, dağıtık ve Chroma Cloud
- Veri modeli: kiracı, veritabanı, koleksiyon, kayıt
- Uzaklık ölçüleri ve indeksler: HNSW ve SPANN
- Üst veri filtreleri: `where` ve `where_document`
- Seyrek vektörler ve hibrit arama
- `chromadb` ile en küçük örnek
- Koleksiyonu ve `where` filtresini standart kütüphaneyle taklit etmek
- Chroma ne zaman seçilir, ne zaman seçilmez?
:::

## Chroma nedir?

Vektör veritabanının genel görevini [Vektör veritabanları](./vector-databases) konusunda gördünüz: gömme vektörlerini saklamak, onlara bir indeks kurmak ve bir sorgu vektörüne en yakın kayıtları hızla getirmek. Chroma bu görevi geliştiricinin işini en kısa yoldan görmeye odaklanarak yapar.

- **Geliştiren:** Chroma şirketi; kod `chroma-core` GitHub kuruluşunda geliştirilir. PyPI'da paketin yazarı olarak Jeff Huber görünür.
- **Lisans:** Apache 2.0. Yani kodu ticari projelerde de kullanabilir, değiştirebilir ve dağıtabilirsiniz.
- **Sürüm:** Bu sayfa yazılırken (Kasım 2026) PyPI'daki son `chromadb` sürümü 1.5.9'dur (Mayıs 2026). Python 3.9 ve sonrasını destekler. Python, JavaScript ve Rust istemcileri vardır.
- **Kendi tanımı:** Chroma'nın belgeleri ürünü "yapay zeka için açık kaynak veri altyapısı" diye tanımlar ve yoğun, seyrek ve hibrit vektör aramasını, anahtar sözcük aramasını ve üst veri filtrelemesini sayar. Bu özelliklerin bir kısmı yalnızca bulut sürümünde vardır; aşağıda hangisinin nerede olduğunu ayrı ayrı göreceksiniz.

::: tip Akılda tutun
Chroma'yı bir sunucu değil, önce bir Python kütüphanesi olarak düşünün. Prototipte uygulamanızın içinde çalışır; büyüyünce aynı API ile bir sunucuya ya da buluta taşınır.
:::

## Üç dağıtım biçimi

Chroma'nın mimari belgesi (2026) üç dağıtım biçimi tanımlar ve üçünün de aynı API'yi kullandığını vurgular.

<VecChromaDeploymentDiagram />

| Biçim | Python istemcisi | Nerede çalışır? | İndeks |
| --- | --- | --- | --- |
| Yerel (gömülü) | `EphemeralClient` (bellekte), `PersistentClient` (diskte) | Uygulamanızın kendi sürecinde | HNSW |
| Tek düğüm | `HttpClient` (`chroma run` ile başlatılan sunucuya bağlanır) | Ayrı bir süreç ya da konteyner | HNSW |
| Dağıtık ve Chroma Cloud | `CloudClient` | Çok servisli kurulum; Cloud yönetilen halidir | SPANN |

Gömülü (**embedded**) çalışma, veritabanının ayrı bir sunucu olarak değil, programınızın içinde bir kütüphane olarak çalışması demektir. `EphemeralClient` veriyi yalnızca bellekte tutar: program kapanınca her şey silinir, bu yüzden denemeler ve testler için uygundur. `PersistentClient` veriyi verdiğiniz klasöre yazar (varsayılan `./chroma`) ve bir sonraki açılışta oradan okur.

Belgeler tek düğüm biçimini "küçük ve orta yükler için tek bir sunucu" diye tanımlar ve bunun tipik olarak birkaç koleksiyona dağılmış 10 milyondan az kayıt anlamına geldiğini yazar. Daha büyük yükler için dağıtık biçim vardır: bileşenler ayrı servislere bölünür, veri nesne depolamada (**object storage**, Amazon S3 gibi dosya depolama hizmetleri) durur ve SSD önbellekleriyle hızlandırılır. Chroma Cloud bu dağıtık biçimin şirket tarafından işletilen, kullandıkça ödenen (**serverless**) halidir.

::: warning Yerel biçimi paylaşılan bir sunucu sanmayın
Belgeler yerel biçimi "prototip ve deneme için gömülü bir kütüphane" diye tanımlar. Aynı klasörün birden çok süreç tarafından aynı anda açılabileceğine dair bir garanti belgelerde yer almaz. Bir web uygulamasını birden çok işçi süreciyle çalıştırıyorsanız, her işçide aynı klasöre `PersistentClient` açmak yerine tek düğüm sunucuyu başlatın ve bütün işçileri `HttpClient` ile ona bağlayın. Böylece veriye tek bir süreç yazar.
:::

## Veri modeli

Chroma'da veriler iç içe üç kapta durur. Mimari belgesindeki tanımlar şöyledir:

- **Kiracı (tenant):** En üst düzey. Bir kullanıcıyı, ekibi ya da hesabı temsil eder. Erişim denetimi, kotalar ve faturalama bu düzeyde tanımlanır.
- **Veritabanı (database):** Koleksiyonları mantıksal bir ad alanında toplar. Koleksiyon adları bir veritabanı içinde benzersiz olmalıdır.
- **Koleksiyon (collection):** Asıl saklama ve sorgu birimi. Her koleksiyon kendi vektör indeksine, tam metin indeksine ve üst veri indeksine sahiptir.

Yerel ve tek düğüm kullanımda bu katmanları çoğu zaman görmezsiniz. İstemciler varsayılan olarak `default_tenant` kiracısına ve `default_database` veritabanına bağlanır; bu adlar `PersistentClient` ve `HttpClient` fonksiyonlarının parametrelerinde varsayılan değer olarak yazılıdır.

<VecChromaDataModelDiagram />

Koleksiyondaki her kayıt dört parçadan oluşur:

- **`id`:** Benzersiz bir metin kimlik. Kaydı güncellemek ya da silmek için bunu kullanırsınız.
- **`embedding`:** Gömme vektörü. Bir koleksiyondaki bütün vektörler aynı boyutta olmalıdır.
- **`metadata`:** İsteğe bağlı üst veri, yani anahtar-değer çiftleri (`{"kategori": "teknoloji", "yil": 2026}`). Filtreler bunlara uygulanır.
- **`document`:** İsteğe bağlı belge metni. Vektörün üretildiği parçanın (**chunk**) kendisini burada tutarsınız; arama sonucunda kullanıcıya bu metni gösterirsiniz.

Chroma'ya vektör vermeden yalnızca `documents` da gönderebilirsiniz. O zaman koleksiyona bağlı gömme fonksiyonu (**embedding function**) metinleri vektöre çevirir. Bu sayfadaki örneklerde vektörleri hep kendimiz veriyoruz; gerçek bir gömme modelinin nasıl seçileceği [Gömme modelleri](./embedding-models) konusundadır.

::: tip Akılda tutun
Chroma'da her kayıt dört şey taşır: kimlik, vektör, üst veri ve belge metni. Vektör aramayı, üst veri filtrelemeyi, belge metni de sonucu göstermeyi sağlar.
:::

## Uzaklık ölçüleri ve indeksler

Bir koleksiyonun hangi uzaklık ölçüsünü kullanacağını oluştururken `configuration` içindeki `space` alanıyla seçersiniz. Chroma'nın yapılandırma belgesine göre (2026) üç seçenek vardır:

| `space` | Ölçü | Not |
| --- | --- | --- |
| `l2` | Öklid uzaklığının karesi | Varsayılan |
| `cosine` | Kosinüs uzaklığı, yani `1 - kosinüs benzerliği` | Metin gömme modellerinin çoğu bunun için eğitilir |
| `ip` | İç çarpım (nokta çarpımı) | Vektörler normalleştirilmişse kosinüsle aynı sırayı verir |

Ölçülerin kendisi [Kosinüs benzerliği](./cosine-similarity), [Öklid uzaklığı](./euclidean-distance) ve [Nokta çarpımı benzerliği](./dot-product-similarity) konularında anlatılır. Chroma sonuçları her zaman bir **uzaklık** olarak döndürür: sayı ne kadar küçükse kayıt sorguya o kadar yakındır.

İndeks türü dağıtım biçimine bağlıdır:

- **Yerel ve tek düğüm: HNSW.** Katmanlı bir yakınlık grafı kuran yaklaşık en yakın komşu algoritmasıdır; ayrıntıları [HNSW](./hnsw) konusundadır. Chroma şu ayarları açar: `ef_construction` (indeks kurulurken aday listesinin boyu, varsayılan 100), `ef_search` (arama sırasında aday listesinin boyu, varsayılan 100; sonradan değiştirilebilir) ve `max_neighbors` (her düğümün en çok bağlantı sayısı, varsayılan 16). Büyük değerler duyarlılığı (**recall**) artırır ama bellek ve süre maliyetini de artırır.
- **Dağıtık ve Cloud: SPANN.** Belgelerdeki varsayılan ayarlar arasında `search_nprobe` ve `write_nprobe` (ikisi de 64) bulunur. Bu adlar, [IVF](./ivf) indeksinde olduğu gibi vektörlerin kümelere ayrıldığı ve aramada belirli sayıda kümeye bakıldığı bir yaklaşıma işaret eder. Belgeler SPANN ayarlarının şu an değiştirilemediğini, verdiğiniz değerlerin sunucuda yok sayıldığını açıkça yazar.

::: warning Varsayılan uzaklık l2'dir
Koleksiyonu `space` vermeden oluşturursanız Chroma `l2` kullanır. Bunu kendi kurulumumuzda da gördük: `chromadb` 1.5.9 ile `space` vermeden oluşturulan bir koleksiyonun yapılandırması `'space': 'l2'` olarak döndü. Gömme modeliniz kosinüs benzerliği için eğitildiyse ve vektörleri normalleştirmiyorsa, sonuç sırası beklediğinizden farklı çıkabilir. Uzaklık ölçüsü koleksiyon oluşturulurken seçilir; sonradan değiştirmek için koleksiyonu yeniden kurmanız gerekir. Bu yüzden `space` değerini her zaman açıkça yazın.
:::

## Üst veri filtreleri

Chroma'da sorguyu iki tür filtreyle daraltırsınız. Filtrelemenin genel fikri ve neden zor olduğu [Üst veri filtreleme](./metadata-filtering) konusunda anlatılır; burada Chroma'nın sözdizimine bakıyoruz.

**`where` üst veriye uygulanır.** Chroma'nın belgelerinde (2026) şu operatörler geçer:

- Eşitlik: `{"sayfa": 10}` yazmak `{"sayfa": {"$eq": 10}}` yazmanın kısaltmasıdır.
- Karşılaştırma: `$gt`, `$gte`, `$lte` gibi operatörler (`{"yil": {"$gte": 2025}}`).
- Liste: `$in` ve `$nin` (`{"yazar": {"$in": ["Ayşe", "Mehmet"]}}`).
- Dizi üyeliği: `$contains` ve `$not_contains`, üst veri değeri bir dizi olduğunda kullanılır.
- Mantıksal birleştirme: `$and` ve `$or`, koşul listesi alır.

**`where_document` belge metnine uygulanır.** Örneğin `{"$contains": "kargo"}` yalnızca metninde "kargo" geçen kayıtları bırakır. Bu bir anahtar sözcük filtresidir, puanlama yapmaz: eşleşen kayıtlar yine vektör uzaklığına göre sıralanır.

## Seyrek vektörler ve hibrit arama

Seyrek vektörler (**sparse vectors**) ve yoğun vektörle anahtar sözcük aramasını birleştiren hibrit arama [Seyrek gömme vektörleri](./sparse-embeddings) ve [Hibrit arama](./hybrid-search) konularında anlatılır. Chroma bu özellikleri yeni Search API'si üzerinden sunar: sorguda birden çok sıralamayı Reciprocal Rank Fusion (RRF) ile birleştirebilirsiniz (`k` varsayılanı 60). RRF'in kendisi [Karşılıklı sıra birleştirme](./reciprocal-rank-fusion) konusundadır.

Ancak Chroma'nın belgeleri burada net bir sınır koyar: Search API yalnızca Chroma Cloud'da vardır ve tek düğüm sürümüne desteğin ileride geleceği yazılıdır (Kasım 2026 itibarıyla). Yerel ya da tek düğüm Chroma'da hibrit arama istiyorsanız, anahtar sözcük sıralamasını ayrı bir araçla yapıp sonuçları kendiniz birleştirmeniz gerekir.

::: warning Belgedeki her özellik yerelde çalışmaz
Chroma'nın belgeleri yerel ve bulut özelliklerini aynı sitede anlatır. Hibrit arama ve seyrek vektör sayfalarındaki örnekler `CloudClient` kullanır. Bir özelliği planınıza katmadan önce sayfanın `cloud` bölümünde olup olmadığına ve bir "yalnızca Chroma Cloud" notu taşıyıp taşımadığına bakın.
:::

## `chromadb` ile en küçük örnek

Aşağıdaki kod `chromadb` 1.5.9 belgelerindeki istemci, yapılandırma ve filtre örneklerine göre yazılmıştır ve paketin kurulu olmasını gerektirir. Kodu ayrı bir Python 3.12 sanal ortamında (`venv`) `pip install chromadb` ile kurup çalıştırdık; aşağıdaki çıktı o çalıştırmadan alınmıştır. Vektörler 3 boyutlu ve elle yazılmıştır: eksenleri kabaca "teknoloji", "spor" ve "yemek" diye düşünebilirsiniz. Gerçek gömme modelleri yüzlerce ya da binlerce boyutlu, veriden öğrenilmiş vektörler üretir.

```python
import chromadb

client = chromadb.EphemeralClient()
koleksiyon = client.create_collection(
    name="notlar",
    configuration={"hnsw": {"space": "cosine"}},
)

koleksiyon.add(
    ids=["n1", "n2", "n3", "n4"],
    embeddings=[
        [0.9, 0.1, 0.0],
        [0.8, 0.0, 0.3],
        [0.1, 0.9, 0.1],
        [0.0, 0.2, 0.9],
    ],
    documents=[
        "Python ile ilk program",
        "Yapay zeka haftalık bülteni",
        "Derbi maçının özeti",
        "Mercimek çorbası tarifi",
    ],
    metadatas=[
        {"kategori": "teknoloji", "yil": 2024},
        {"kategori": "teknoloji", "yil": 2026},
        {"kategori": "spor", "yil": 2026},
        {"kategori": "yemek", "yil": 2025},
    ],
)

sonuc = koleksiyon.query(
    query_embeddings=[[1.0, 0.0, 0.1]],
    n_results=2,
    where={"$and": [{"kategori": "teknoloji"}, {"yil": {"$gte": 2025}}]},
)
print(sonuc["ids"])
print(sonuc["documents"])
print([[round(d, 4) for d in satir] for satir in sonuc["distances"]])
print(koleksiyon.count())
```

```text
[['n2']]
[['Yapay zeka haftalık bülteni']]
[[0.0334]]
4
```

Kodu adım adım okuyalım:

- `EphemeralClient()` veritabanını bellekte açar; disk kullanılmaz.
- `create_collection` koleksiyonu kosinüs uzaklığıyla oluşturur. `configuration` vermeseydik `l2` kullanılırdı.
- `add` dört kaydı tek çağrıda ekler. Dört liste aynı sırayla eşleşir: ilk kimlik, ilk vektör, ilk belge ve ilk üst veri aynı kayda aittir.
- `query` sorgu vektörüne en yakın 2 kaydı ister, ama `where` koşulu yalnızca 2025 ve sonrasındaki teknoloji kayıtlarını bırakır. Bu koşulu yalnızca `n2` sağladığı için tek sonuç döndü, `n_results=2` olsa bile.
- Sonuçlar iç içe listelerdir, çünkü `query_embeddings` birden çok sorgu alabilir; dıştaki listenin her elemanı bir sorgunun sonuçlarıdır.

Uzaklığın 0.0334 çıkmasını elle doğrulayabilirsiniz. Sorgu `q = [1.0, 0.0, 0.1]`, kayıt `n2 = [0.8, 0.0, 0.3]`:

```text
q · n2  = 1.0×0.8 + 0.0×0.0 + 0.1×0.3 = 0.83
|q|     = √(1.0² + 0.0² + 0.1²) = √1.01 ≈ 1.0050
|n2|    = √(0.8² + 0.0² + 0.3²) = √0.73 ≈ 0.8544
kosinüs = 0.83 / (1.0050 × 0.8544) ≈ 0.9666
uzaklık = 1 − 0.9666 = 0.0334
```

Filtre olmasaydı ilk sonuç `n1` olurdu (uzaklığı 0.0110); `n1` 2024 tarihli olduğu için filtre onu eledi.

::: warning add var olan kimliği sessizce atlayabilir
Aynı denemede `n1` kimliğiyle ikinci kez `add` çağırdık. `chromadb` 1.5.9 hata vermedi, uyarı da yazdırmadı; ama kayıt değişmedi, ilk metin yerinde kaldı. Aynı çağrıyı `upsert` ile yaptığımızda kayıt güncellendi. Belgelerinizi yeniden işleyip koleksiyona tekrar yazan bir iş akışında `add` kullanırsanız, güncellemeler hiç uygulanmadan kaybolabilir. Var olan kaydı değiştirmek istediğiniz her yerde `upsert` kullanın.
:::

## Standart kütüphaneyle taklit

Chroma'nın temel fikri basittir: bir koleksiyon, kimliklere bağlı (vektör, belge, üst veri) üçlülerinden oluşur; sorgu önce üst veri koşulunu sağlayan kayıtları seçer, sonra onları vektör uzaklığına göre sıralar. Aşağıdaki kod bu fikri yalnızca `math` ile kurar. Gerçek Chroma uzaklığı bir HNSW indeksiyle yaklaşık olarak hesaplar; bizim kodumuz her kaydı tek tek dener, yani [Kesin en yakın komşu araması](./exact-nearest-neighbor-search) yapar. Dört kayıtta sonuç aynıdır.

```python
import math


def kosinus_uzakligi(a, b):
    nokta = sum(x * y for x, y in zip(a, b))
    boy_a = math.sqrt(sum(x * x for x in a))
    boy_b = math.sqrt(sum(y * y for y in b))
    return 1 - nokta / (boy_a * boy_b)


def kosul_saglanir_mi(ust_veri, kosul):
    if "$and" in kosul:
        return all(kosul_saglanir_mi(ust_veri, k) for k in kosul["$and"])
    if "$or" in kosul:
        return any(kosul_saglanir_mi(ust_veri, k) for k in kosul["$or"])
    alan, beklenen = next(iter(kosul.items()))
    deger = ust_veri.get(alan)
    if not isinstance(beklenen, dict):
        beklenen = {"$eq": beklenen}
    operator, hedef = next(iter(beklenen.items()))
    if deger is None:
        return False
    if operator == "$eq":
        return deger == hedef
    if operator == "$gte":
        return deger >= hedef
    if operator == "$lt":
        return deger < hedef
    if operator == "$in":
        return deger in hedef
    raise ValueError(f"bilinmeyen operatör: {operator}")


class Koleksiyon:
    def __init__(self, ad):
        self.ad = ad
        self.kayitlar = {}

    def add(self, ids, embeddings, documents, metadatas):
        atlananlar = []
        for kimlik, vektor, belge, ust_veri in zip(ids, embeddings, documents, metadatas):
            if kimlik in self.kayitlar:
                atlananlar.append(kimlik)
                continue
            self.kayitlar[kimlik] = (vektor, belge, ust_veri)
        return atlananlar

    def upsert(self, ids, embeddings, documents, metadatas):
        for kimlik, vektor, belge, ust_veri in zip(ids, embeddings, documents, metadatas):
            self.kayitlar[kimlik] = (vektor, belge, ust_veri)

    def query(self, sorgu, n_results, where=None):
        adaylar = []
        for kimlik, (vektor, belge, ust_veri) in self.kayitlar.items():
            if where is None or kosul_saglanir_mi(ust_veri, where):
                adaylar.append((round(kosinus_uzakligi(sorgu, vektor), 4), kimlik, belge))
        adaylar.sort()
        return adaylar[:n_results]


notlar = Koleksiyon("notlar")
notlar.add(
    ids=["n1", "n2", "n3", "n4"],
    embeddings=[[0.9, 0.1, 0.0], [0.8, 0.0, 0.3], [0.1, 0.9, 0.1], [0.0, 0.2, 0.9]],
    documents=["Python ile ilk program", "Yapay zeka haftalık bülteni",
               "Derbi maçının özeti", "Mercimek çorbası tarifi"],
    metadatas=[{"kategori": "teknoloji", "yil": 2024}, {"kategori": "teknoloji", "yil": 2026},
               {"kategori": "spor", "yil": 2026}, {"kategori": "yemek", "yil": 2025}],
)

sorgu = [1.0, 0.0, 0.1]
for uzaklik, kimlik, belge in notlar.query(sorgu, n_results=2):
    print(f"{kimlik} {uzaklik:.4f} {belge}")
print()
kosul = {"$and": [{"kategori": "teknoloji"}, {"yil": {"$gte": 2025}}]}
print(notlar.query(sorgu, n_results=2, where=kosul))
print(notlar.query(sorgu, n_results=2, where={"$or": [{"kategori": "spor"}, {"yil": {"$lt": 2025}}]}))
print(notlar.query(sorgu, n_results=2, where={"kategori": {"$in": ["spor", "yemek"]}}))
print()
print(notlar.add(ids=["n1"], embeddings=[[0.0, 0.0, 1.0]], documents=["Yeni metin"], metadatas=[{}]))
print(notlar.kayitlar["n1"][1])
notlar.upsert(ids=["n1"], embeddings=[[0.0, 0.0, 1.0]], documents=["Yeni metin"], metadatas=[{}])
print(notlar.kayitlar["n1"][1])
```

```text
n1 0.0110 Python ile ilk program
n2 0.0334 Yapay zeka haftalık bülteni

[(0.0334, 'n2', 'Yapay zeka haftalık bülteni')]
[(0.011, 'n1', 'Python ile ilk program'), (0.8799, 'n3', 'Derbi maçının özeti')]
[(0.8799, 'n3', 'Derbi maçının özeti'), (0.9029, 'n4', 'Mercimek çorbası tarifi')]

['n1']
Python ile ilk program
Yeni metin
```

Kodu parça parça okuyalım:

- `kosinus_uzakligi`, Chroma'nın `cosine` ölçüsünün yaptığı gibi `1 - kosinüs benzerliği` hesaplar. Sonuçlar gerçek Chroma çıktısıyla aynı: `n2` için 0.0334.
- `kosul_saglanir_mi` bir `where` sözlüğünü özyinelemeli olarak değerlendirir. `$and` ve `$or` koşul listesi alır; öteki durumda sözlükte tek bir `alan: koşul` çifti vardır. Koşul bir sözlük değilse (`{"kategori": "teknoloji"}`) eşitlik sayılır. Üst veride alan hiç yoksa kayıt elenir.
- `Koleksiyon.query` önce filtreyi uygular, sonra yalnızca filtreyi geçen kayıtların uzaklığını hesaplar ve küçükten büyüğe sıralar. İlk sorgu filtresizdir; ikinci sorgu gerçek Chroma örneğiyle aynı sonucu verir.
- `$or` sorgusu "spor kategorisi ya da 2025'ten eski" kayıtları seçer: `n3` spor, `n1` 2024 tarihli.
- `add`, gerçek Chroma'da gözlediğimiz davranışı taklit eder: var olan kimliği atlar ve atladığı kimlikleri döndürür. `upsert` ise her zaman üzerine yazar.

Bu taklit, Chroma'nın sözdizimini anlamanıza yardım eder ama iki önemli şeyi yapmaz: indeks kullanmaz (her sorguda bütün kayıtları dolaşır) ve diske yazmaz. Kayıt sayısı on binleri geçince bu tür bir kaba kuvvet arama yavaşlar; o noktada gerçek bir ANN indeksi gerekir. Nedeni [Yaklaşık en yakın komşu](./approximate-nearest-neighbor) konusunda anlatılır.

::: tip Akılda tutun
Chroma'nın sorgusu iki adımdır: `where` ile üst veriye göre aday seç, sonra adayları vektör uzaklığına göre sırala. Sonuç her zaman bir uzaklıktır; küçük sayı daha yakın demektir.
:::

## Ne zaman seçilir, ne zaman seçilmez?

Bu bölüm bir öneri değil, karar verirken bakmanız gereken ölçütlerin listesidir. Rakamlar Chroma'nın kendi belgelerinden alınmıştır; bağımsız bir karşılaştırmalı ölçüm (**benchmark**) burada verilmiyor.

**Chroma'yı düşünebileceğiniz durumlar:**

- Bir prototip, bir not defteri (**notebook**) ya da bir test ortamı kuruyorsunuz ve ayrı bir sunucu işletmek istemiyorsunuz. `EphemeralClient` ya da `PersistentClient` hiçbir altyapı gerektirmez.
- Veriniz tek düğüm sınırları içinde, yani Chroma belgelerine göre birkaç koleksiyonda 10 milyondan az kayıt.
- Filtreleriniz basit eşitlik, aralık ve liste koşullarından oluşuyor.
- Sonradan büyürseniz kodu değiştirmeden yönetilen bir hizmete (Chroma Cloud) geçebilmek istiyorsunuz.

**Chroma'nın uygun olmayabileceği durumlar:**

- Yerelde ya da kendi sunucunuzda hibrit arama ya da seyrek vektör araması gerekiyor. Kasım 2026 itibarıyla bunlar Search API ile yalnızca Chroma Cloud'da vardır.
- Kendi sunucularınızda çok düğümlü, yüksek erişilebilirlikli bir kurulum işletmeniz gerekiyor ve indeks ayarlarını ince ayarlamak istiyorsunuz. Dağıtık biçimde SPANN ayarları değiştirilemez.
- Çarpım nicemleme, disk tabanlı indeks seçimi gibi ayrıntılı indeks denetimine ihtiyaç duyuyorsunuz. Chroma'nın açtığı ayarlar HNSW'nin birkaç parametresiyle sınırlıdır; bu tür seçenekler [Milvus](./milvus) ve [Qdrant](./qdrant) gibi sistemlerde daha geniştir.
- Verileriniz zaten bir ilişkisel veritabanında duruyor ve vektörleri aynı işlem (**transaction**) içinde güncellemek istiyorsunuz. O durumda [pgvector](./pgvector) gibi bir eklenti daha doğal olabilir.

## Güvenlik

::: danger Tek düğüm sunucuyu korumasız ağa açmayın
`chroma run` ile başlattığınız sunucu koleksiyonları okumaya, değiştirmeye ve silmeye yarayan bir HTTP API'si sunar. Sunucuyla ağ arasında bir kimlik doğrulama katmanı yoksa, sunucuya ulaşabilen herkes bu işlemleri yapabilir. Bu sunucuyu yalnızca güvendiğiniz bir iç ağda çalıştırın ya da önüne kimlik doğrulama yapan bir ağ geçidi koyun. Koleksiyonlarınızda müşteri belgeleri ya da kişisel veriler varsa, korumasız bir sunucu bu verilerin tamamını dışarı açar.
:::

::: danger Kiracı ayrımını yalnızca filtreye bırakmayın
Birden çok müşterinin belgelerini aynı koleksiyona koyup her sorguda `where={"musteri": ...}` yazmak, tek bir unutulmuş filtrenin bir müşterinin belgelerini başka bir müşteriye göstermesi demektir. Mümkünse her müşteriye ayrı koleksiyon ya da ayrı veritabanı verin; filtre kullanmak zorundaysanız, filtreyi sorguyu kuran tek bir yardımcı fonksiyona koyup doğrudan `query` çağrılarını yasaklayın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Gömülü çalışma | Embedded mode | Veritabanının ayrı bir sunucu değil, programın içinde bir kütüphane olarak çalışması. |
| Kiracı | Tenant | Chroma'da en üst düzey kap; bir kullanıcıyı, ekibi ya da hesabı temsil eder. |
| Koleksiyon | Collection | Kayıtların saklandığı ve sorgulandığı birim; kendi indeksleri vardır. |
| Üst veri | Metadata | Kayda eklenen anahtar-değer çiftleri; filtreler bunlara uygulanır. |
| Gömme fonksiyonu | Embedding function | Koleksiyona bağlı, metni vektöre çeviren fonksiyon. |
| Nesne depolama | Object storage | Dosyaları ağ üzerinden saklayan hizmet (S3 gibi). |
| Kullandıkça öde | Serverless | Sunucu yönetmeden, kullanım kadar ödenen bulut hizmeti modeli. |
| Ekle ya da güncelle | Upsert | Kimlik yoksa ekleyen, varsa üzerine yazan işlem. |

## Özet

::: tip Özet
- Chroma, Apache 2.0 lisanslı açık kaynak bir vektör veritabanıdır; Kasım 2026'daki son Python paketi `chromadb` 1.5.9'dur.
- Üç dağıtım biçimi aynı API'yi kullanır: yerel gömülü (`EphemeralClient`, `PersistentClient`), tek düğüm sunucu (`HttpClient`) ve dağıtık kurulum ya da yönetilen Chroma Cloud (`CloudClient`).
- Veri modeli kiracı, veritabanı ve koleksiyondan oluşur; her kayıt kimlik, vektör, üst veri ve belge metni taşır.
- Uzaklık ölçüsü `l2` (varsayılan), `cosine` ya da `ip` olabilir; sonuçlar her zaman uzaklıktır. `space` değerini açıkça yazın.
- Yerel ve tek düğümde indeks HNSW'dir ve birkaç parametresi ayarlanabilir; dağıtık ve bulutta indeks SPANN'dir ve ayarları değiştirilemez.
- `where` üst veriye (`$eq`, `$gte`, `$in`, `$and`, `$or` ...), `where_document` belge metnine filtre uygular.
- Hibrit ve seyrek arama Search API ile yalnızca Chroma Cloud'da vardır (Kasım 2026).
- Var olan kaydı güncellerken `add` değil `upsert` kullanın.
:::

## Kaynaklar

- [Chroma belgeleri: Introduction](https://docs.trychroma.com/docs/overview/introduction)
- [Chroma belgeleri: Architecture](https://docs.trychroma.com/docs/overview/architecture)
- [Chroma belgeleri: Chroma Clients](https://docs.trychroma.com/docs/run-chroma/clients)
- [Chroma belgeleri: Configure Collections](https://docs.trychroma.com/docs/collections/configure)
- [Chroma belgeleri: Metadata Filtering](https://docs.trychroma.com/docs/querying-collections/metadata-filtering)
- [Chroma belgeleri: Search API Overview](https://docs.trychroma.com/cloud/search-api/overview)
- [Chroma belgeleri: Hybrid Search with RRF](https://docs.trychroma.com/cloud/search-api/hybrid-search)
- [Chroma belgeleri: Sparse Vector Search](https://docs.trychroma.com/cloud/schema/sparse-vector-search)
- [chroma-core/chroma (GitHub)](https://github.com/chroma-core/chroma)
- [chromadb (PyPI)](https://pypi.org/project/chromadb/)
