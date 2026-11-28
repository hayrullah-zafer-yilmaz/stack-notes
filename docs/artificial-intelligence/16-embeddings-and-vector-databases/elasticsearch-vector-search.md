---
title: Elasticsearch vektör araması (Elasticsearch Vector Search)
description: "Elasticsearch'te dense_vector alanı ve benzerlik ölçüleri, hnsw, int8_hnsw, int4_hnsw, bbq_hnsw ve bbq_disk indeks türleri, knn araması ve num_candidates, ön filtre ile son filtre farkı, retriever ve RRF ile BM25 artı vektör hibrit araması, lisanslar, ne zaman seçileceği, istek gövdesini json ile kurmak ve RRF'yi elle hesaplamak."
---

# Elasticsearch vektör araması (Elasticsearch Vector Search)

Elasticsearch uzun yıllardır tam metin araması için kullanılan bir arama motorudur. Bugün aynı indekste metin alanlarının yanında gömme vektörlerini de tutabilir, kNN araması yapabilir ve iki sonucu tek bir istekte birleştirebilir. Bu sayfada Elasticsearch'ün vektör alanını, indeks türlerini, kNN isteğini ve hibrit aramayı göreceksiniz. İstek gövdelerini Python'un `json` modülüyle kendiniz kuracak ve RRF birleştirmesini elle hesaplayacaksınız.

::: info Bu konuda
- Elasticsearch nedir, lisansları ve dağıtım seçenekleri
- `dense_vector` alanı ve benzerlik ölçüleri
- İndeks türleri: HNSW, nicemleme ve diskteki BBQ
- kNN araması: `k`, `num_candidates` ve filtreler
- Retriever ve RRF ile hibrit arama
- İstek gövdesini `json` ile kurmak
- RRF'yi elle hesaplamak
- Elasticsearch ne zaman seçilir?
:::

## Elasticsearch nedir?

Elasticsearch, JSON belgelerini saklayan ve onlarda arama yapan dağıtık bir arama motorudur. Bir indeks (**index**), aynı yapıdaki belgelerin toplandığı yerdir; bir veritabanındaki tabloya benzer. Her belge bir JSON nesnesidir. Belgenin alanlarının tipleri, eşleme (**mapping**) adı verilen bir şemada tanımlanır. Büyük indeksler parçalara (**shards**) bölünür ve parçalar küme (**cluster**) içindeki düğümlere dağıtılır. Parçalamanın genel fikri [Vektör veritabanı parçalama](./vector-database-sharding) konusunda anlatılır.

Bu sayfadaki bilgiler Elastic'in Elasticsearch 9.x belgelerinden alınmıştır (Kasım 2026'da okundu; belgelerdeki sürüm işaretleri 9.5'e kadar uzanıyor, GitHub'daki son sürüm 9.5.7). Vektör özellikleri sürümden sürüme hızla değiştiği için her önemli bilginin yanına sürümünü yazdık.

- **Lisans:** Elastic'in lisans SSS sayfasına göre Elasticsearch'ün kaynak kodu üç lisanstan biriyle kullanılabilir: Server Side Public License (SSPL) 1.0, Elastic License 2.0 (ELv2) ve Eylül 2024'te eklenen, OSI onaylı GNU Affero General Public License v3 (AGPLv3). Bazı özellikler ayrıca ücretli abonelik ister; örneğin `bbq_disk` indeks türü belgelerde Enterprise aboneliği gerektiren bir özellik olarak işaretli.
- **Dağıtım:** Kendi sunucularınızda çalıştırabilir (**self-hosted**) ya da Elastic Cloud üzerinde yönetilen (**managed**) olarak, sunucusuz (**serverless**) seçenek dahil, kullanabilirsiniz.

## dense_vector alanı

Elasticsearch'te bir gömme vektörü, `dense_vector` tipinde bir alanda saklanır. Aşağıdaki eşleme Elasticsearch 9.x belgelerindeki örneğin uyarlamasıdır ve bir Elasticsearch kümesi gerektirir; burada çalıştırılmadı.

```json
PUT urunler
{
  "mappings": {
    "properties": {
      "baslik":   { "type": "text" },
      "kategori": { "type": "keyword" },
      "gomme": {
        "type": "dense_vector",
        "dims": 3,
        "similarity": "cosine",
        "index_options": { "type": "int8_hnsw" }
      }
    }
  }
}
```

`baslik` bir `text` alanıdır: sözcüklere ayrılır ve tam metin aramasında BM25 ile puanlanır. `kategori` bir `keyword` alanıdır: bölünmeden, olduğu gibi saklanır ve tam eşleşme filtreleri için kullanılır. `gomme` ise vektör alanıdır. Parametreleri:

- **`dims`**: boyut sayısı, en çok 4.096. Yazmazsanız ilk gelen vektörün uzunluğundan belirlenir.
- **`element_type`**: her değerin tipi. Varsayılan `float` (4 bayt). Ayrıca `bfloat16` (2 bayt, 9.3'ten beri genel kullanımda), `byte` (1 baytlık tam sayı) ve `bit` (boyut başına 1 bit; boyut sayısı 8'in katı olmalı) var.
- **`index`**: varsayılan `true`. kNN araması için gereklidir.
- **`similarity`**: benzerlik ölçüsü. `l2_norm` (Öklid uzaklığı), `dot_product`, `cosine` ve `max_inner_product`. `bit` dışındaki tiplerde varsayılan `cosine`'dır.

Elasticsearch puanları her zaman "büyük daha iyi" olacak biçimde verir. Belgelere göre uzaklık ve benzerlikler şöyle bir `_score` değerine çevrilir:

```text
l2_norm:  _score = 1 / (1 + l2_norm(sorgu, vektör)²)
cosine:   _score = (1 + kosinüs(sorgu, vektör)) / 2
dot_product (float):  _score = (1 + nokta_çarpımı(sorgu, vektör)) / 2
```

Örneğin kosinüs benzerliği 0.8 olan bir belgenin puanı `(1 + 0.8) / 2 = 0.9` olur. Formüllerin kendisi [Kosinüs benzerliği](./cosine-similarity), [Öklid uzaklığı](./euclidean-distance) ve [Nokta çarpımı benzerliği](./dot-product-similarity) konularında anlatılır.

::: warning dot_product birim uzunlukta vektör ister
Belgelere göre `element_type: float` ile `dot_product` seçtiğinizde hem belge hem sorgu vektörlerinin uzunluğu 1 olmalıdır. `cosine` vektörleri indekslerken kendisi normalleştirir; `dot_product` normalleştirmez. Normalleştirilmemiş vektörlerle `dot_product` kullanırsanız puanlar anlamını yitirir. Vektörlerinizin normalleştirildiğinden emin değilseniz `cosine` seçin; normalleştirilmemiş vektörlerde iç çarpım istiyorsanız `max_inner_product` vardır. Normalleştirme [Vektör normalleştirme](./vector-normalization) konusunda anlatılır.
:::

## İndeks türleri ve nicemleme

`index_options.type`, vektörlerin nasıl indeksleneceğini belirler. Belgelerdeki türler üç gruba ayrılır:

| Tür | Ne yapar | Bellek kazancı |
| --- | --- | --- |
| `hnsw` | Nicemlemesiz HNSW grafiği | yok |
| `int8_hnsw` | Her değeri 1 bayta indirir (skaler nicemleme) | yaklaşık 4 kat |
| `int4_hnsw` | Her değeri yarım bayta indirir (boyut sayısı çift olmalı) | yaklaşık 8 kat |
| `bbq_hnsw` | Her değeri 1 bite indirir (ikili nicemleme; 64'ten fazla boyut ister) | yaklaşık 32 kat |
| `flat`, `int8_flat`, `int4_flat`, `bbq_flat` | Grafik yok; her sorguda bütün vektörlere bakar (kaba kuvvet) | nicemlemeye göre |
| `bbq_disk` | Vektörleri k-means ile kümelere ayırır ve ikili nicemler; HNSW'den az bellek ister | 9.2'de geldi, Enterprise |

HNSW türlerinde `m` (her düğümün bağlantı sayısı) varsayılan 16, `ef_construction` varsayılan 100'dür. HNSW'nin nasıl çalıştığı [HNSW](./hnsw), nicemlemenin ne olduğu [Vektör nicemleme](./vector-quantization) konusunda anlatılır.

Varsayılan tür sürüme göre değişti. `float` vektörler için 9.0'da varsayılan `int8_hnsw` idi. 9.1'den beri 384 ve daha fazla boyutlu vektörlerde `bbq_hnsw`, daha azında `int8_hnsw` varsayılandır. Belgelere göre 9.4'ten beri lisans izin veriyorsa `float` ve `bfloat16` vektörlerde varsayılan `bbq_disk`'tir. Yani aynı eşlemeyi farklı sürümlerde ya da farklı lisanslarda oluşturduğunuzda farklı indeks türleri elde edebilirsiniz. `index_options` değerini açıkça yazmak bu sürprizi önler.

<VecElasticsearchQuantizationDiagram />

Nicemlenmiş vektörler bellekte az yer kaplar, ama bilgi kaybeder ve duyarlık (**recall**) düşebilir. Elasticsearch bu yüzden ham `float` değerleri diskte saklamayı sürdürür. Belgelere göre bu, disk kullanımını `int8` için yaklaşık %25, `int4` için %12.5, `bbq` için %3.1 artırır. Ham değerler, sorgu sırasında yeniden puanlama (**rescoring**) için kullanılır: nicemlenmiş indeksle `k`'dan fazla aday getirilir (aşırı örnekleme, **oversampling**), sonra bu adaylar ham vektörlerle yeniden puanlanır. kNN sorgusundaki `rescore_vector.oversample` parametresi 9.1'den beri genel kullanımdadır.

Bellek hesabını kabaca kendiniz yapabilirsiniz. Aşağıdaki kod, 1 milyon tane 1.024 boyutlu vektörün yalnızca değerlerinin her indeks türünde ne kadar yer tutacağını hesaplıyor. Elastic'in kNN ayar rehberindeki HNSW grafiği formülünü (vektör sayısı × 4 × `m` bayt) de ekliyor.

```python
vektor_sayisi = 1_000_000
boyut = 1024
m = 16
bayt_basina_boyut = {
    "hnsw (float)": 4,
    "int8_hnsw": 1,
    "int4_hnsw": 0.5,
    "bbq_hnsw": 1 / 8,
}
GiB = 1024**3
for tur, bayt in bayt_basina_boyut.items():
    toplam = vektor_sayisi * boyut * bayt
    print(f"{tur:13} {bayt * boyut:6.0f} bayt/vektör  {toplam / GiB:5.2f} GiB")
print(f"HNSW grafiği  {vektor_sayisi * 4 * m / GiB:5.2f} GiB  (vektör sayısı × 4 × m)")
```

```text
hnsw (float)    4096 bayt/vektör   3.81 GiB
int8_hnsw       1024 bayt/vektör   0.95 GiB
int4_hnsw        512 bayt/vektör   0.48 GiB
bbq_hnsw         128 bayt/vektör   0.12 GiB
HNSW grafiği   0.06 GiB  (vektör sayısı × 4 × m)
```

Kod, her tür için bir boyutun kaç bayt tuttuğunu bir sözlükte saklıyor (`1 / 8` bayt, yani 1 bit) ve vektör sayısı × boyut × bayt çarpımını GiB'a (1.024³ bayt) çeviriyor. 3.81 GiB'lık `float` vektörler `bbq_hnsw` ile 0.12 GiB'a iniyor; oran 32'dir. Bu hesap yalnızca vektör değerlerini ve grafiği kapsar. Nicemlemenin vektör başına sakladığı küçük düzeltme sayıları ve diskteki ham kopyalar dahil değildir. Elastic'in ayar rehberi, HNSW'nin ancak vektör verilerinin çoğu bellekte olduğunda verimli çalıştığını ve vektörlerin Java yığınında (**heap**) değil işletim sisteminin sayfa önbelleğinde (**page cache**) durduğunu söyler. Planlama yaparken bu sayıları her kopya için ayrı ayrı düşünmeniz gerekir.

::: tip Akılda tutun
Nicemleme belleği 4 ile 32 kat azaltır ama duyarlıktan ödün verir. Elasticsearch ham değerleri diskte tutar ve aşırı örnekleme ile yeniden puanlama yaparak kaybın bir kısmını geri alır. Varsayılan indeks türü sürüme ve lisansa göre değiştiği için türü eşlemede açıkça yazın.
:::

## kNN araması

Bir vektör alanında arama yapmak için `knn` kullanılır. Aşağıdaki istek Elasticsearch 9.x belgelerindeki filtreli kNN örneğinden alınmıştır ve burada çalıştırılmadı.

```json
POST image-index/_search
{
  "knn": {
    "field": "image-vector",
    "query_vector": [54, 10, -2],
    "k": 5,
    "num_candidates": 50,
    "filter": {
      "term": { "file-type": "png" }
    }
  },
  "fields": ["title"],
  "_source": false
}
```

Alanları tek tek okuyalım:

- **`field`**: aranacak `dense_vector` alanı.
- **`query_vector`**: sorgu vektörü. Boyutu alanın `dims` değerine eşit olmalıdır. Gerçek uygulamada bu vektörü, belgeleri indekslerken kullandığınız aynı gömme modeliyle üretirsiniz.
- **`k`**: döndürülecek en yakın komşu sayısı.
- **`num_candidates`**: her parçada incelenecek aday sayısı. `knn` sorgu başvurusuna göre varsayılanı `k` verilmişse `1.5 × k`'dır ve 10.000'i geçemez; `k` bu değerden büyük olamaz. Bu değeri büyütmek duyarlığı artırır, gecikmeyi (**latency**) de artırır. HNSW'deki `ef_search` ayarının karşılığıdır.
- **`filter`**: yalnızca bu koşula uyan belgeler arasında arama yapar.
- **`fields`** ve **`_source`**: sonuçta hangi alanların döneceği. `_source: false` belgenin tamamını göndermez; vektör gibi büyük alanları geri almamak yanıtı küçültür.

`filter` parametresinin nerede durduğu önemlidir. Belgelere göre `knn` içindeki filtre aramanın **sırasında** uygulanır (ön filtre, **pre-filtering**): Elasticsearch grafikte gezinirken yalnızca koşula uyan belgeleri sonuç olarak toplar ve koşula uyan `k` belge varsa `k` belge döndürür. Aynı koşulu `knn`'in dışına, bir `bool` sorgusunun içine kardeş olarak koyarsanız filtre vektör aramasından **sonra** uygulanır (son filtre, **post-filtering**). Vektör araması filtreyi bilmediği için `k`'dan az sonuç, hatta hiç sonuç alamayabilirsiniz. Belgelere göre 9.1'de önizleme (**preview**) olarak gelen ACORN filtreleme yöntemi, 9.1 ve sonrasında oluşturulan indekslerde varsayılan olarak uygulanır. Filtrelemenin genel sorunları [Üst veri filtreleme](./metadata-filtering) konusunda anlatılır.

::: warning Filtreyi knn'in içine koyun
"Yalnızca stokta olan ürünler" gibi bir koşulu `knn` ile aynı seviyede, ayrı bir `bool` filtresi olarak yazarsanız sorgu çalışır ve hata vermez, ama sonuç sayısı sessizce azalabilir. Vektör aramasıyla birlikte uygulanması gereken koşulları `knn.filter` içine yazın.
:::

Bütün vektörlere bakan kesin kNN de mümkündür: belgeler bunun için `script_score` sorgusunu gösterir. Kesin arama küçük ya da çok sıkı filtrelenmiş belge kümelerinde mantıklıdır. Kavram [Kesin en yakın komşu araması](./exact-nearest-neighbor-search) konusunda anlatılır.

## Retriever ve RRF ile hibrit arama

Elasticsearch'te metin alanları varsayılan olarak BM25 ile puanlanır (belgelere göre varsayılan parametreler `k1 = 1.2`, `b = 0.75`). BM25 tam sözcük eşleşmelerinde güçlüdür; vektör araması anlamı yakalar. İkisini birleştirmek hibrit aramadır (**hybrid search**); neden işe yaradığı [Hibrit arama](./hybrid-search), BM25'in kendisi [BM25](./bm25) konusunda anlatılır.

Sorun şudur: BM25 puanı 12.4 gibi sınırsız bir sayı olabilir, kosinüs puanı ise 0 ile 1 arasındadır. İki puanı doğrudan toplamak anlamsızdır. Karşılıklı Sıra Birleştirme (**Reciprocal Rank Fusion**, RRF) puanlara değil sıralara bakarak bu sorunu çözer. Bir belgenin RRF puanı, göründüğü her listedeki sırasından gelen katkıların toplamıdır:

```text
RRF(belge) = Σ  1 / (rank_constant + sıra)
```

Elasticsearch'te bunu retriever'larla (**retrievers**) yazarsınız. Retriever, bir sonuç listesi üreten bir yapı taşıdır: `standard` retriever sıradan bir sorgu (örneğin BM25'li `match`) çalıştırır, `knn` retriever vektör araması yapar, `rrf` retriever de çocuk retriever'ların listelerini birleştirir. Aşağıdaki istek Elasticsearch 9.x belgelerindeki RRF örneğidir ve burada çalıştırılmadı.

```json
GET /restaurants/_search
{
  "retriever": {
    "rrf": {
      "retrievers": [
        {
          "standard": {
            "query": {
              "multi_match": {
                "query": "Austria",
                "fields": ["city", "region"]
              }
            }
          }
        },
        {
          "knn": {
            "field": "vector",
            "query_vector": [10, 22, 77],
            "k": 10,
            "num_candidates": 10
          }
        }
      ],
      "rank_constant": 1,
      "rank_window_size": 50
    }
  }
}
```

`rrf` retriever'ın parametreleri (belgelere göre):

- **`retrievers`**: birleştirilecek çocuk retriever'lar. 9.2'den beri her birine isteğe bağlı bir `weight` (ağırlık) verilebilir.
- **`rank_constant`**: formüldeki sabit. Varsayılan 60, en az 1. Küçük değerler listelerin en üstündeki belgelere çok daha fazla ağırlık verir. Belgelerdeki örnek sayıları okunaklı kılmak için 1 kullanıyor.
- **`rank_window_size`**: her çocuk listeden kaç sonucun birleştirmeye gireceği. Varsayılan 10; `size` değerinden küçük olamaz.
- **`filter`**: bütün çocuk retriever'lara uygulanan bir filtre.

<VecElasticsearchRrfDiagram />

RRF'nin kökeni ve ayrıntısı [Karşılıklı sıra birleştirme](./reciprocal-rank-fusion) konusunda anlatılır.

## İstek gövdesini Python'la kurmak

Elasticsearch istemcisi kullanmasanız da istekler sonuçta JSON metinleridir. Aşağıdaki kod, hibrit arama gövdesini standart kütüphanedeki `json` modülüyle kuruyor. Hiçbir sunucuya bağlanmıyor; yalnızca gönderilecek metni üretiyor. Böylece her alanın nereye yerleştiğini görebilir ve gövdeyi bir test içinde doğrulayabilirsiniz.

```python
import json


def esleme_govdesi(boyut, benzerlik="cosine", indeks_turu="int8_hnsw"):
    return {
        "mappings": {
            "properties": {
                "baslik": {"type": "text"},
                "kategori": {"type": "keyword"},
                "gomme": {
                    "type": "dense_vector",
                    "dims": boyut,
                    "similarity": benzerlik,
                    "index_options": {"type": indeks_turu},
                },
            }
        }
    }


def hibrit_govdesi(metin, sorgu_vektoru, kategori, k=10, aday=50, pencere=50):
    return {
        "retriever": {
            "rrf": {
                "retrievers": [
                    {"standard": {"query": {"match": {"baslik": metin}}}},
                    {
                        "knn": {
                            "field": "gomme",
                            "query_vector": sorgu_vektoru,
                            "k": k,
                            "num_candidates": aday,
                            "filter": {"term": {"kategori": kategori}},
                        }
                    },
                ],
                "rank_constant": 60,
                "rank_window_size": pencere,
            }
        },
        "size": k,
    }


esleme = esleme_govdesi(3)
print(esleme["mappings"]["properties"]["gomme"])
govde = hibrit_govdesi("kedi maması", [0.9, 0.1, 0.4], "alisveris", k=5)
print("GET urunler/_search")
print(json.dumps(govde, indent=2, ensure_ascii=False))
```

```text
{'type': 'dense_vector', 'dims': 3, 'similarity': 'cosine', 'index_options': {'type': 'int8_hnsw'}}
GET urunler/_search
{
  "retriever": {
    "rrf": {
      "retrievers": [
        {
          "standard": {
            "query": {
              "match": {
                "baslik": "kedi maması"
              }
            }
          }
        },
        {
          "knn": {
            "field": "gomme",
            "query_vector": [
              0.9,
              0.1,
              0.4
            ],
            "k": 5,
            "num_candidates": 50,
            "filter": {
              "term": {
                "kategori": "alisveris"
              }
            }
          }
        }
      ],
      "rank_constant": 60,
      "rank_window_size": 50
    }
  },
  "size": 5
}
```

Kodu okuyalım:

- `esleme_govdesi` yukarıdaki eşlemeyi bir sözlük olarak üretir. Boyut sayısı bir parametredir; gömme modelinizi değiştirdiğinizde tek bir yeri değiştirirsiniz.
- `hibrit_govdesi` iki retriever kurar. Birincisi `baslik` alanında BM25'li bir `match` sorgusudur. İkincisi `gomme` alanında kNN aramasıdır ve kategori filtresi `knn` içindedir, yani ön filtredir.
- `json.dumps(..., ensure_ascii=False)` Türkçe karakterleri `\u0131` gibi kaçış dizilerine çevirmeden yazar. Elasticsearch iki biçimi de kabul eder; bu yalnızca okunabilirlik içindir.
- `rank_window_size` (50), `size` (5) değerinden büyük. Belgelere göre pencere `size` değerinden küçük olamaz.

Bu örnekte kategori filtresi yalnızca kNN tarafında var; BM25 tarafı bütün kategorilerde arıyor. Sonuçta başka kategoriden belgeler, BM25 listesinden gelerek birleşik listeye girebilir. Filtrenin her iki tarafa da uygulanmasını istiyorsanız onu `rrf` retriever'ın `filter` parametresine koyun.

::: danger Erişim filtresini her retriever'a uygulayın
Çok kiracılı (**multi-tenant**) bir uygulamada, yani birden çok müşterinin verisinin aynı indekste durduğu durumda, "yalnızca bu müşterinin belgeleri" filtresini yalnızca kNN tarafına koyarsanız, BM25 tarafı başka müşterilerin belgelerini getirir ve RRF bunları sonuca ekler. Bu bir veri sızıntısıdır. Erişim koşullarını `rrf.filter` ile bütün çocuk retriever'lara aynı anda uygulayın ve bunu otomatik bir testle doğrulayın. Asıl güvenlik sınırı ise Elasticsearch'ün kendi yetkilendirmesi olmalıdır; uygulamanın kurduğu sorgu filtresi tek savunma hattı olmamalıdır.
:::

## RRF'yi elle hesaplamak

RRF'nin ne yaptığını en iyi, küçük bir örneği elle hesaplayarak anlarsınız. Aşağıdaki kod iki hazır sonuç listesini birleştiriyor: biri BM25'ten, biri kNN'den geliyormuş gibi davranan, belge kimliklerinden oluşan listeler. Elasticsearch'ün iç uygulaması değil, formülün doğrudan bir çevirisidir.

```python
def rrf(listeler, rank_constant=60, rank_window_size=10):
    puanlar = {}
    for liste in listeler:
        for sira, belge in enumerate(liste[:rank_window_size], start=1):
            puanlar[belge] = puanlar.get(belge, 0.0) + 1 / (rank_constant + sira)
    return sorted(puanlar.items(), key=lambda cift: cift[1], reverse=True)


bm25_listesi = ["d3", "d7", "d4", "d1", "d9"]
knn_listesi = ["d2", "d3", "d5", "d1", "d8"]

for sabit in (60, 1):
    ilk_dort = rrf([bm25_listesi, knn_listesi], rank_constant=sabit)[:4]
    print(f"rank_constant={sabit}:", [(b, round(p, 4)) for b, p in ilk_dort])

dar = rrf([bm25_listesi, knn_listesi], rank_window_size=3)
print("rank_window_size=3:", [b for b, _ in dar])
```

```text
rank_constant=60: [('d3', 0.0325), ('d1', 0.0312), ('d2', 0.0164), ('d7', 0.0161)]
rank_constant=1: [('d3', 0.8333), ('d2', 0.5), ('d1', 0.4), ('d7', 0.3333)]
rank_window_size=3: ['d3', 'd2', 'd7', 'd4', 'd5']
```

Sayıları elle kontrol edelim:

- `d3` BM25 listesinde 1., kNN listesinde 2. sırada. `rank_constant = 60` ile puanı `1/61 + 1/62 ≈ 0.0164 + 0.0161 = 0.0325`. İki listede de üstlerde olduğu için birinci.
- `d1` iki listede de 4. sırada: `1/64 + 1/64 ≈ 0.0312`. `d2` yalnızca kNN listesinde, ama 1. sırada: `1/61 ≈ 0.0164`. Sabit 60 iken iki listede orta sıralarda görünmek, tek listede birinci olmaktan değerli.
- Sabit 1'e inince denge değişiyor: `d2` için `1/2 = 0.5`, `d1` için `1/5 + 1/5 = 0.4`. Küçük sabit, listelerin en üstüne çok daha fazla ağırlık verir ve `d2` öne geçer.
- `rank_window_size = 3` ile her listeden yalnızca ilk 3 belge birleştirmeye girer. `d1` iki listede de 4. olduğu için tamamen kayboldu.

::: warning rank_window_size, size'dan önce keser
RRF yalnızca her listenin `rank_window_size` kadar başını görür. Bir belge iki listede de bu pencerenin hemen dışında kalırsa, her iki listede de iyi sırada olmasına rağmen sonuçta hiç görünmez. Varsayılan pencere (10) küçüktür; hibrit aramada pencereyi döndürmek istediğiniz sonuç sayısından birkaç kat büyük tutup sonucu kendi değerlendirme kümenizde ölçün.
:::

::: tip Akılda tutun
RRF puanlara değil sıralara bakar, bu yüzden BM25 ve vektör puanlarının ölçeklerini eşitlemeniz gerekmez. `rank_constant` üst sıraların ağırlığını, `rank_window_size` ise birleştirmeye kaç sonucun gireceğini belirler.
:::

## Elasticsearch ne zaman seçilir?

Aşağıdakiler belgelerdeki özelliklere dayanan olgusal ölçütlerdir; bir hız karşılaştırması değildir.

- **Zaten Elasticsearch kullanıyorsanız.** Tam metin araması, günlük (**log**) analizi ya da ürün araması için bir Elasticsearch kümeniz varsa, vektör alanı eklemek yeni bir sistem kurmaktan daha az iş getirir.
- **Hibrit arama işinizin merkezindeyse.** BM25, kNN ve RRF aynı istekte, retriever'larla yazılır. Metin analizi (dil kökleri, eş anlamlılar, vurgulama), toplamalar (**aggregations**) ve filtreler aynı motorda durur.
- **Bellek planlaması gerekir.** HNSW, vektör verilerinin büyük kısmı bellekteyken verimlidir. Nicemleme (`int8_hnsw`, `bbq_hnsw`) ya da `bbq_disk` bu yükü azaltır; `bbq_disk` Enterprise aboneliği ister.
- **Lisansı kontrol edin.** SSPL, ELv2 ve AGPLv3 farklı yükümlülükler getirir. Elasticsearch'ü başkalarına hizmet olarak sunacaksanız hangi lisansın uygun olduğunu hukuk ekibinizle konuşun. Elasticsearch'ün Apache lisanslı eski kodunu içeren ve Apache 2.0 lisansıyla dağıtılan [OpenSearch](./opensearch-vector-search) de bir seçenektir.
- **Yalnızca vektör araması gerekiyorsa** ve metin araması, toplamalar gibi özelliklere ihtiyacınız yoksa, tam bir arama motoru gereğinden ağır olabilir. Bu durumda [Vektör veritabanları](./vector-databases) sayfasındaki seçenekleri ve zaten kullandığınız bir veritabanının eklentisini ([pgvector](./pgvector) gibi) karşılaştırın.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Eşleme | Mapping | Bir indeksteki alanların tiplerini tanımlayan şema. |
| Parça | Shard | Bir indeksin düğümlere dağıtılan bölümü. |
| Yoğun vektör alanı | Dense vector field | Elasticsearch'te gömme vektörünü saklayan `dense_vector` tipi. |
| Aday sayısı | Number of candidates | `num_candidates`; her parçada incelenen yaklaşık komşu sayısı. |
| Ön filtre | Pre-filtering | Filtreyi vektör araması sırasında uygulamak; `knn.filter`. |
| Son filtre | Post-filtering | Filtreyi vektör aramasından sonra uygulamak; sonuç sayısını azaltabilir. |
| Retriever | Retriever | Bir sonuç listesi üreten yapı taşı: `standard`, `knn`, `rrf`. |
| Aşırı örnekleme | Oversampling | Nicemlenmiş indeksten `k`'dan fazla aday alıp ham vektörlerle yeniden puanlamak. |
| Yeniden puanlama | Rescoring | Adayların puanını daha doğru bir hesapla yeniden bulmak. |
| İkili nicemleme | Binary quantization | Her boyutu 1 bite indirmek; `bbq` türleri. |

## Özet

::: tip Özet
- Elasticsearch, gömme vektörlerini `dense_vector` alanında tutar: en çok 4.096 boyut, `float`, `bfloat16`, `byte` ya da `bit` değerler, `l2_norm`, `dot_product`, `cosine` (varsayılan) ya da `max_inner_product` ölçüsü.
- İndeks türleri HNSW (nicemlemesiz, `int8`, `int4`, `bbq`), kaba kuvvet `flat` türleri ve 9.2'de gelen `bbq_disk`'tir. Varsayılan tür sürüme ve lisansa göre değişir; açıkça yazın.
- Nicemlenmiş indekslerde ham değerler diskte kalır ve `rescore_vector.oversample` ile yeniden puanlama yapılır.
- `knn` isteğinde `num_candidates` her parçada incelenen aday sayısıdır (varsayılan `1.5 × k`, en çok 10.000).
- `knn.filter` ön filtredir ve `k` sonuç garanti eder; dışarıdaki `bool` filtresi son filtredir ve sonuç sayısını azaltabilir.
- Hibrit arama `rrf` retriever ile yazılır: `rank_constant` varsayılan 60, `rank_window_size` varsayılan 10, ağırlıklar 9.2'den beri.
- Lisans seçenekleri SSPL 1.0, ELv2 ve (Eylül 2024'ten beri) AGPLv3'tür.
:::

## Kaynaklar

- [Elastic: dense_vector alan tipi](https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/dense-vector)
- [Elastic: kNN araması](https://www.elastic.co/docs/solutions/search/vector/knn)
- [Elastic: Approximate kNN search](https://www.elastic.co/docs/solutions/search/vector/knn/approximate-knn)
- [Elastic: Filter approximate kNN results](https://www.elastic.co/docs/solutions/search/vector/knn/filtered-knn-search)
- [Elastic: knn sorgusu başvurusu](https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-knn-query)
- [Elastic: RRF retriever](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers/rrf-retriever)
- [Elastic: Tune approximate kNN search](https://www.elastic.co/docs/deploy-manage/production-guidance/optimize-performance/approximate-knn-search)
- [Elastic: Similarity ayarları (BM25 varsayılanları)](https://www.elastic.co/docs/reference/elasticsearch/index-settings/similarity)
- [Elastic: Lisans SSS](https://www.elastic.co/pricing/faq/licensing)
