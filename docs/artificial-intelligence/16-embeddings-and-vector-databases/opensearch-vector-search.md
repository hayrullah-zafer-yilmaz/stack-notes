---
title: OpenSearch vektör araması (OpenSearch Vector Search)
description: "OpenSearch'ün k-NN eklentisi: knn_vector alanı, uzay tipleri ve puan dönüşümleri, Faiss, Lucene ve kullanımdan kaldırılan NMSLIB motorları, HNSW ve IVF, disk tabanlı arama, verimli filtreleme, sinirsel arama ve ML Commons modelleri, hybrid sorgusu ile normalleştirme ve RRF, ne zaman seçileceği, Python ile eşleme denetimi ve belge örneğini elle yeniden hesaplamak."
---

# OpenSearch vektör araması (OpenSearch Vector Search)

OpenSearch, Apache 2.0 lisansıyla dağıtılan bir arama ve analiz motorudur. Vektör araması, k-NN eklentisi (**k-NN plugin**) adıyla gelen bir bileşenle yapılır: bir indekste `knn_vector` alanı tanımlar, bir motor ve bir yöntem seçer, sonra `knn` sorgusuyla en yakın komşuları ararsınız. Bu sayfada bu yapı taşlarını, OpenSearch'ün gömme vektörlerini kendisinin ürettiği sinirsel aramayı (**neural search**) ve hibrit aramayı göreceksiniz. Belgelerdeki bir hibrit arama örneğini Python'la elle yeniden hesaplayacaksınız.

::: info Bu konuda
- OpenSearch nedir, lisansı ve sürümü
- `knn_vector` alanı ve uzay tipleri
- Motorlar ve yöntemler: Faiss, Lucene ve NMSLIB
- Disk tabanlı vektör araması
- k-NN sorgusu ve filtreleme
- Sinirsel arama: vektörleri OpenSearch'e ürettirmek
- Hibrit arama: normalleştirme ve RRF
- OpenSearch ne zaman seçilir?
:::

## OpenSearch nedir?

OpenSearch, JSON belgelerini indeksleyen ve arayan dağıtık bir arama motorudur. GitHub deposundaki README'ye göre Apache 2.0 lisansıyla dağıtılır ve Elasticsearch B.V.'nin Apache lisanslı kodunun bir kısmını içerir. Bu yüzden indeks, eşleme (**mapping**), parça (**shard**) ve sorgu dili gibi temel kavramları [Elasticsearch](./elasticsearch-vector-search) ile büyük ölçüde ortaktır; ama vektör özellikleri ayrı ayrı geliştirildi ve API'leri farklıdır.

- **Yönetim:** Linux Foundation, Eylül 2024'te OpenSearch Software Foundation'ı kurduğunu duyurdu. Proje 2021'de kuruldu ve o tarihe kadar AWS tarafından barındırılıyordu.
- **Sürüm:** Bu sayfa OpenSearch belgelerinin 3.10 sürümüne dayanır (Kasım 2026). GitHub'daki son sürüm 3.10.1'dir (24 Kasım 2026).
- **Dağıtım:** Kendi sunucularınızda çalıştırabilir ya da bulut sağlayıcılarının yönetilen hizmetlerini kullanabilirsiniz. Yönetilen bir hizmette hangi OpenSearch sürümünün ve hangi eklentilerin sunulduğunu ayrıca kontrol edin; aşağıdaki özelliklerin çoğu sürüme bağlıdır.

## knn_vector alanı

Bir indekste vektör alanı kullanmak için indeks ayarlarında `index.knn` değerini `true` yapar ve alanı `knn_vector` tipiyle tanımlarsınız. Aşağıdaki istek OpenSearch belgelerindeki en küçük eşleme örneğidir ve bir OpenSearch kümesi gerektirir; burada çalıştırılmadı.

```json
PUT /test-index
{
  "settings": {
    "index": {
      "knn": true
    }
  },
  "mappings": {
    "properties": {
      "my_vector": {
        "type": "knn_vector",
        "dimension": 3,
        "space_type": "l2"
      }
    }
  }
}
```

Belgelere göre `knn_vector` alanının önemli parametreleri şunlardır:

- **`dimension`** (zorunlu): boyut sayısı, 1 ile 16.000 arası.
- **`data_type`**: `float` (varsayılan), `half_float`, `byte` ya da `binary`.
- **`space_type`**: uzaklık ölçüsü. OpenSearch buna uzay (**space**) der: `l2`, `l1`, `linf`, `cosinesimil`, `innerproduct`, `hamming` ve `hammingbit`.
- **`mode`**: `in_memory` (varsayılan) ya da `on_disk`. Disk tabanlı arama aşağıda anlatılıyor.
- **`compression_level`**: `1x`, `2x`, `4x`, `8x`, `16x` ya da `32x`.
- **`method`**: hangi algoritmanın (`hnsw`, `ivf`) hangi motorla (`faiss`, `lucene`) kullanılacağı ve parametreleri.

Uzayların bir özelliği şaşırtıcı olabilir. Benzerlik kütüphaneleri "küçük uzaklık daha iyi" diye çalışır, OpenSearch ise "büyük puan daha iyi" diye sıralar. Bu yüzden her uzaklık bir puana çevrilir. Belgelerdeki dönüşümlerden ikisi:

```text
l2:           d = Σ (xᵢ - yᵢ)²         puan = 1 / (1 + d)
cosinesimil:  d = 1 - kosinüs(x, y)    puan = (2 - d) / 2   (yani (1 + kosinüs) / 2)
```

Dikkat edin: OpenSearch'ün `l2` uzayı karekök **almaz**, uzaklığın karesini kullanır. Belgelerdeki örneğe göre `[0, 0]` ile `[3, 4]` arasındaki `l2` değeri 5 değil 25'tir ve puan `1 / (1 + 25) ≈ 0.0385` olur. Karekök sıralamayı değiştirmediği için en yakın komşular aynı kalır, ama puanları başka bir sistemin puanlarıyla karşılaştırırken bu farkı bilmeniz gerekir. Öklid uzaklığının kendisi [Öklid uzaklığı](./euclidean-distance), kosinüs [Kosinüs benzerliği](./cosine-similarity) konusunda anlatılır.

::: warning cosinesimil sıfır vektörü kabul etmez
Belgelere göre `cosinesimil` uzayında sıfır vektörü (`[0, 0, ...]`) geçersizdir, çünkü uzunluğu 0 olan bir vektörle kosinüs hesaplarken sıfıra bölmek gerekir; bu tür istekler reddedilir. Boş metinler ya da hatalı bir gömme adımı sıfır vektörü üretebilir. Vektörleri indekse göndermeden önce uzunluklarını kontrol edin.
:::

## Motorlar ve yöntemler

OpenSearch'te yaklaşık en yakın komşu (**approximate nearest neighbor**, ANN) aramasını gerçekleştiren kütüphaneye motor (**engine**) denir. Belgelere göre (3.10):

- **Faiss** varsayılan motordur. HNSW ve IVF yöntemlerini destekler. Kodlayıcılar (**encoders**) ile vektörleri sıkıştırabilir: `flat` (sıkıştırmasız, varsayılan), `sq` (skaler nicemleme; `fp16` ya da `bf16` tip, 1, 2, 4 ya da 16 bit) ve `pq` (çarpım nicemleme, eğitim ister). Faiss kütüphanesinin kendisi [FAISS](./faiss) konusunda anlatılır.
- **Lucene**, Java arama kütüphanesi Lucene'in yerleşik HNSW uygulamasıdır. `l2`, `cosinesimil` ve 2.13'ten beri `innerproduct` uzaylarını destekler.
- **NMSLIB**, OpenSearch'ün ilk vektör arama uygulamalarından biridir. OpenSearch 3.0'ın değişiklik notlarına göre kullanımdan kaldırıldı (**deprecated**); hala destekleniyor ama belgeler yerine Faiss ya da Lucene kullanmayı önerir.
- **JVector**, ayrı bir eklentiyle (`opensearch-jvector`) gelen ve `disk_ann` yöntemini sunan bir motordur.

<VecOpensearchEnginesDiagram />

İki yöntem vardır:

- **HNSW**: `m` (varsayılan 16), `ef_construction` (varsayılan 100; 2.11 ve öncesinde oluşturulan indekslerde 512) ve sorgu sırasında `ef_search` (Faiss'te varsayılan 100). Lucene motoru `ef_search` yerine sorgudaki `k` değerini kullanır. Algoritma [HNSW](./hnsw) konusunda anlatılır.
- **IVF**: vektörleri `nlist` (varsayılan 4) kümeye ayırır ve sorguda `nprobes` (varsayılan 1) kümeye bakar. Kümeleri öğrenmek için önce Train API ile bir model eğitmeniz gerekir; belgelere göre eğitim verisi en az `nlist` kadar vektör içermelidir. Algoritma [IVF](./ivf), çarpım nicemleme [Çarpım nicemleme](./product-quantization) konusunda anlatılır.

Her motor her uzayı desteklemez. Aşağıdaki kod, belgelerdeki tabloyu bir sözlüğe çevirip eşleme gövdesini göndermeden önce denetliyor. Sunucu bu hatayı zaten verirdi; amaç, hatayı indeks oluşturma sırasında değil, kodunuzun testlerinde yakalamaktır.

```python
import json

desteklenen_uzaylar = {
    ("faiss", "hnsw"): {"l2", "innerproduct", "hamming", "cosinesimil"},
    ("faiss", "ivf"): {"l2", "innerproduct", "hamming", "cosinesimil"},
    ("lucene", "hnsw"): {"l2", "cosinesimil", "innerproduct"},
    ("nmslib", "hnsw"): {"l2", "innerproduct", "cosinesimil", "l1", "linf"},
}


def vektor_alani(boyut, uzay="l2", motor="faiss", yontem="hnsw"):
    if (motor, yontem) not in desteklenen_uzaylar:
        raise ValueError(f"bilinmeyen motor/yöntem: {motor}/{yontem}")
    if uzay not in desteklenen_uzaylar[(motor, yontem)]:
        raise ValueError(f"{motor}/{yontem} '{uzay}' uzayını desteklemiyor")
    if motor == "nmslib":
        print("uyarı: nmslib OpenSearch 3.0'dan beri önerilmiyor (deprecated)")
    return {
        "type": "knn_vector",
        "dimension": boyut,
        "space_type": uzay,
        "method": {"name": yontem, "engine": motor},
    }


indeks = {
    "settings": {"index.knn": True},
    "mappings": {
        "properties": {
            "baslik": {"type": "text"},
            "gomme": vektor_alani(2, uzay="l2", motor="lucene"),
        }
    },
}
print(json.dumps(indeks["mappings"]["properties"]["gomme"], ensure_ascii=False))

for motor, uzay in (("lucene", "l1"), ("nmslib", "l1")):
    try:
        alan = vektor_alani(2, uzay=uzay, motor=motor)
        print(motor, uzay, "kabul edildi")
    except ValueError as hata:
        print("✗", hata)
```

```text
{"type": "knn_vector", "dimension": 2, "space_type": "l2", "method": {"name": "hnsw", "engine": "lucene"}}
✗ lucene/hnsw 'l1' uzayını desteklemiyor
uyarı: nmslib OpenSearch 3.0'dan beri önerilmiyor (deprecated)
nmslib l1 kabul edildi
```

Kodu okuyalım:

- `desteklenen_uzaylar` sözlüğünün anahtarları `(motor, yöntem)` çiftleridir, değerleri o çiftin desteklediği uzayların kümesidir. Tablo belgelerden sadeleştirildi: Faiss'te `cosinesimil` 2.19'dan beri, `hamming` yalnızca ikili vektörlerle çalışır.
- `vektor_alani` önce çiftin bilinip bilinmediğine, sonra uzayın desteklenip desteklenmediğine bakar ve sorun varsa `ValueError` fırlatır. Sorun yoksa eşlemedeki alan tanımını bir sözlük olarak döndürür.
- `lucene` ile `l1` reddedildi, çünkü Lucene motoru L1 uzayını desteklemez. `nmslib` ile `l1` kabul edildi ama bir uyarı yazıldı: L1 uzayını isteyen tek motor, kullanımdan kaldırılmış olandır. Yeni bir indeks tasarlıyorsanız bu, ölçünüzü gözden geçirmeniz için bir işarettir.

::: warning Kullanımdan kaldırılan motorla yeni indeks kurmayın
NMSLIB hala çalışıyor diye yeni indekslerde kullanmak, gelecekteki bir sürüm yükseltmesinde indeksi yeniden kurmak zorunda kalma riskini taşır. Mevcut NMSLIB indeksleriniz varsa, bir sonraki büyük yükseltmeden önce onları Faiss ya da Lucene ile yeniden kurmayı planlayın.
:::

## Disk tabanlı vektör araması

Bellek kısıtlı ortamlar için OpenSearch 2.17'de disk tabanlı vektör araması geldi. Alanın `mode` parametresini `on_disk` yaptığınızda belgelere göre varsayılan olarak Faiss motoru ve HNSW yöntemi kullanılır, sıkıştırma düzeyi `32x` olur ve yeniden puanlama (**rescoring**) açılır. Arama iki aşamada çalışır: önce sıkıştırılmış indeks aranır, sonra sonuçlar diskten okunan tam duyarlıklı vektörlerle yeniden puanlanır. `on_disk` yalnızca `float` ve `half_float` tipleriyle çalışır. Sıkıştırmanın ne olduğu [Vektör nicemleme](./vector-quantization) konusunda anlatılır.

Bu yöntem, Elasticsearch'teki nicemleme ve yeniden puanlama fikrine benzer: belleğe sığan küçük bir temsil ile hızla adaylar bulunur, diskteki tam vektörlerle sıralama düzeltilir. Bedeli, diskten okumanın getirdiği ek gecikmedir (**latency**).

## k-NN sorgusu ve filtreleme

Arama, `knn` sorgusuyla yapılır. Aşağıdaki istek OpenSearch belgelerindeki hibrit arama örneğinin vektör kısmıdır ve burada çalıştırılmadı:

```json
GET /products/_search
{
  "_source": ["item_name"],
  "query": {
    "knn": {
      "item_vector": {
        "vector": [0.9, 0.1],
        "k": 3
      }
    }
  }
}
```

- **`vector`**: sorgu vektörü; tipi alanın `data_type` değerine uymalıdır.
- **`k`**: döndürülecek komşu sayısı, 1 ile 10.000 arası.
- **`filter`**: yalnızca `faiss` ve `lucene` motorlarında çalışır.
- **`method_parameters`**: bu sorgu için `ef_search` (HNSW) ya da `nprobes` (IVF).
- **`rescore`**: `oversample_factor` ile yeniden puanlanacak aday sayısı; `in_memory` alanlarda varsayılan kapalı, `on_disk` alanlarda açık.
- **`min_score`** ya da **`max_distance`**: `k` yerine bir eşik vererek "şu kadar yakın olan her şey" aramasını (**radial search**) yapar.

Filtreleme için belgeler üç yol anlatır:

- **Verimli filtreleme** (**efficient filtering**): filtre, vektör aramasının **sırasında** uygulanır. Lucene HNSW'de 2.4'ten, Faiss HNSW'de 2.9'dan, Faiss IVF'de 2.10'dan beri vardır. `knn` sorgusunun `filter` parametresiyle kullanılır.
- **Son filtreleme**: önce ANN araması, sonra filtre. Belgeler, seçici bir filtrede bu yolun `k`'dan "belirgin biçimde az" sonuç döndürebileceği konusunda uyarır.
- **Puanlama betiği filtresi** (**scoring script filter**): önce filtre, sonra kalan belgeler üzerinde kesin k-NN. Filtrelenmiş küme büyükse yavaştır ve ölçeklenmez.

Üst veri filtrelemenin genel ödünleşimleri [Üst veri filtreleme](./metadata-filtering) konusunda anlatılır.

::: tip Akılda tutun
OpenSearch'te filtreyi `knn` sorgusunun `filter` parametresine koyduğunuzda (Faiss ya da Lucene ile) verimli filtreleme kullanılır ve `k` sonuca ulaşma şansınız en yüksektir. Filtre dışarıda kalırsa sonuç sayısı sessizce azalabilir.
:::

## Sinirsel arama: vektörleri OpenSearch'e ürettirmek

Şimdiye kadarki örneklerde sorgu vektörünü siz verdiniz. Yani gömme modelini uygulamanızda çalıştırıp hem belgelerin hem sorguların vektörlerini kendiniz ürettiniz. OpenSearch'ün yapay zeka araması (**AI search**) özellikleri bu adımı OpenSearch'e taşır. Belgeler buna sinirsel arama (**neural search**) da der.

Önce ML Commons bileşenine bir model tanıtırsınız. Belgelere göre üç seçenek var: OpenSearch'ün sunduğu önceden eğitilmiş bir model, kendi yüklediğiniz bir model ya da dış bir platformda barındırılan bir modele bağlantı (**connector**). Sonra bir alım işlem hattı (**ingest pipeline**) kurarsınız; bu hat, belge indekslenirken metni modele gönderir ve dönen vektörü bir `knn_vector` alanına yazar. Aşağıdaki iki istek OpenSearch belgelerindeki anlamsal arama örneğinden kısaltılmıştır ve burada çalıştırılmadı.

```json
PUT /_ingest/pipeline/nlp-ingest-pipeline
{
  "description": "A text embedding pipeline",
  "processors": [
    {
      "text_embedding": {
        "model_id": "bQ1J8ooBpBj3wT4HVUsb",
        "field_map": {
          "passage_text": "passage_embedding"
        }
      }
    }
  ]
}
```

```json
GET /my-nlp-index/_search
{
  "query": {
    "neural": {
      "passage_embedding": {
        "query_text": "Hi world",
        "model_id": "bQ1J8ooBpBj3wT4HVUsb",
        "k": 100
      }
    }
  }
}
```

- `text_embedding` işlemcisi, `passage_text` alanındaki metni `model_id` ile belirtilen modele gönderir ve sonucu `passage_embedding` alanına yazar.
- `neural` sorgusu, `query_text` metnini aynı modelle vektöre çevirir ve `passage_embedding` alanında `k` en yakın komşuyu arar. Uygulamanız vektörlerle hiç uğraşmaz.

Bu kolaylığın önemli bir yan etkisi vardır: belgelerin ve sorguların vektöre çevrildiği model tek bir yerde, OpenSearch'te tanımlıdır. Bu, belgeler ile sorguların farklı modellerle vektöre çevrilmesi hatasını önler. Model değiştiğinde bütün belgeleri yeniden indekslemeniz gerektiği gerçeği ise değişmez. Belgeler ayrıca seyrek vektörlerle çalışan sinirsel seyrek aramayı (**neural sparse search**) da anlatır; seyrek gömme vektörleri [Seyrek gömme vektörleri](./sparse-embeddings) konusundadır.

::: danger Dış model bağlantıları belge metnini dışarı gönderir
Dış bir platformda barındırılan bir modele bağlantı kurduğunuzda, indekslenen her belgenin metni ve her arama sorgusu o platforma gönderilir. Belgeleriniz kişisel veri ya da ticari sır içeriyorsa bu bir veri aktarımıdır: sağlayıcının veriyi nasıl sakladığını ve işlediğini, sözleşmenizin buna izin verip vermediğini kontrol edin. OpenSearch 3.10'un değişiklik notları, bağlantıların özel ve iç ağ adreslerine erişimini sınırlayan kuralların sıkılaştırıldığını gösterir; bağlantı ayarlarını bir sürüm yükseltmesinden sonra yeniden gözden geçirin.
:::

## Hibrit arama: normalleştirme ve RRF

OpenSearch'te hibrit arama (**hybrid search**) 2.11'de gelen `hybrid` sorgusuyla yazılır. `hybrid` sorgusunun `queries` dizisine birden çok alt sorgu koyarsınız: örneğin BM25 ile puanlanan bir `match` ve bir `knn`. Alt sorguların sonuçlarını birleştirme işi bir arama işlem hattına (**search pipeline**) bırakılır. Belgelere göre iki işlemci vardır:

| | Normalleştirme işlemcisi | Puan sıralayıcı işlemcisi |
| --- | --- | --- |
| Ad | `normalization-processor` | `score-ranker-processor` |
| Girdi | Belgelerin puanları | Belgelerin sıraları |
| Teknikler | `min_max`, `l2` ya da `z_score` normalleştirme, ardından `arithmetic_mean`, `geometric_mean` ya da `harmonic_mean` | `rrf` |
| Ayarlar | Normalleştirme tekniği, birleştirme tekniği, `weights` | `rank_constant` (varsayılan 60), isteğe bağlı `weights` |
| Geldiği sürüm | 2.10 | 2.19 |

Normalleştirme, farklı ölçekteki puanları önce aynı aralığa çeker, sonra ortalamasını alır. RRF ise puanları bir kenara bırakıp yalnızca sıralara bakar; ayrıntısı [Karşılıklı sıra birleştirme](./reciprocal-rank-fusion) konusundadır. Belgeler, işlem hattı kurmadan `hybrid` sorgusunun içine bir `fusion` nesnesi ekleyerek de birleştirme yapılabildiğini anlatır.

<VecOpensearchHybridDiagram />

Aşağıdaki iki istek OpenSearch belgelerindeki RRF örneğidir ve burada çalıştırılmadı. İlki işlem hattını oluşturur, ikincisi hibrit sorguyu bu hatla çalıştırır.

```json
PUT /_search/pipeline/rrf-pipeline
{
  "description": "Post processor for hybrid RRF search",
  "phase_results_processors": [
    {
      "score-ranker-processor": {
        "combination": {
          "technique": "rrf",
          "rank_constant": 1
        }
      }
    }
  ]
}
```

```json
GET /products/_search?search_pipeline=rrf-pipeline
{
  "_source": {
    "excludes": ["item_vector"]
  },
  "query": {
    "hybrid": {
      "queries": [
        { "match": { "item_name": "running shoes" } },
        { "knn": { "item_vector": { "vector": [0.9, 0.1], "k": 3 } } }
      ]
    }
  }
}
```

Belgelerdeki örnek beş ürünlük, iki boyutlu vektörlü küçük bir indeks kullanır ve her adımın sonucunu gösterir. Anahtar sözcük sorgusu iki belge bulur: 1 numara ("kids running shoes", BM25 puanı 0.81676) ve 2 numara ("mens lightweight running shoes for road racing", 0.53566). Vektör sorgusu üç belge bulur: 2, 3 ve 4. RRF ile birleşik sonuç 2, 1, 3, 4 sırasıdır.

Aşağıdaki kod bu örneği standart kütüphaneyle yeniden hesaplıyor. Vektör puanlarını `l2` uzayının `1 / (1 + d)` formülüyle (d, uzaklığın karesi) kendisi buluyor. BM25 puanlarını hesaplamak indeksin tamamını bilmeyi gerektirdiği için belgelerdeki değerleri kullanıyor. Sonra sonuçları hem RRF ile hem de basit bir min-max normalleştirme ve ortalamayla birleştiriyor.

```python
urunler = {
    "1": [0.2, 0.8],
    "2": [0.9, 0.1],
    "3": [0.8, 0.2],
    "4": [0.5, 0.5],
    "5": [0.0, 1.0],
}
sorgu = [0.9, 0.1]


def l2_puani(a, b):
    kare_uzaklik = sum((x - y) ** 2 for x, y in zip(a, b))
    return 1 / (1 + kare_uzaklik)


knn = sorted(urunler, key=lambda kimlik: l2_puani(urunler[kimlik], sorgu), reverse=True)[:3]
print("knn:", [(k, round(l2_puani(urunler[k], sorgu), 5)) for k in knn])

bm25 = {"1": 0.81676, "2": 0.53566}
anahtar = sorted(bm25, key=bm25.get, reverse=True)


def rrf(listeler, rank_constant):
    puanlar = {}
    for liste in listeler:
        for sira, kimlik in enumerate(liste, start=1):
            puanlar[kimlik] = puanlar.get(kimlik, 0) + 1 / (rank_constant + sira)
    return sorted(puanlar.items(), key=lambda c: c[1], reverse=True)


print("rrf:", [(k, round(p, 4)) for k, p in rrf([anahtar, knn], rank_constant=1)])
print("rrf, size=1:", rrf([anahtar[:1], knn[:1]], rank_constant=1))


def min_max(puanlar):
    en_kucuk, en_buyuk = min(puanlar.values()), max(puanlar.values())
    return {k: (p - en_kucuk) / (en_buyuk - en_kucuk) for k, p in puanlar.items()}


knn_puanlari = {k: l2_puani(urunler[k], sorgu) for k in knn}
n_bm25, n_knn = min_max(bm25), min_max(knn_puanlari)
ortalama = {
    k: (n_bm25.get(k, 0) + n_knn.get(k, 0)) / 2 for k in sorted(set(n_bm25) | set(n_knn))
}
sirali = sorted(ortalama.items(), key=lambda c: (-c[1], c[0]))
print("min-max + ortalama:", [(k, round(p, 3)) for k, p in sirali])
```

```text
knn: [('2', 1.0), ('3', 0.98039), ('4', 0.75758)]
rrf: [('2', 0.8333), ('1', 0.5), ('3', 0.3333), ('4', 0.25)]
rrf, size=1: [('1', 0.5), ('2', 0.5)]
min-max + ortalama: [('1', 0.5), ('2', 0.5), ('3', 0.46), ('4', 0.0)]
```

Satırları belgelerle karşılaştıralım:

- **knn** satırı belgelerdeki puanlarla aynı. Örneğin 3 numaralı ürün için uzaklığın karesi `(0.9 - 0.8)² + (0.1 - 0.2)² = 0.01 + 0.01 = 0.02`, puan `1 / 1.02 ≈ 0.98039`.
- **rrf** satırı belgelerdeki yanıtla aynı: 2 numara `1/(1+2) + 1/(1+1) ≈ 0.8333` ile birinci, çünkü iki listede de görünen tek belge o. 1 numara yalnızca anahtar sözcük listesinde birinci (`1/2 = 0.5`).
- **rrf, size=1** satırı, belgelerin uyardığı bir tuzağı gösteriyor. Belgelere göre varsayılan olarak her alt sorgu birleştirmeden önce `size` kadar sonuca kesilir. `size` 1 olunca her listeden yalnızca birinci belge kalır; 1 ve 2 numara 0.5 ile berabere kalır ve iki listenin 2 numarada anlaşması kaybolur. Belgelerdeki aynı deneyde de sonuç 1 numaraya döner.
- **min-max + ortalama** satırı bizim basitleştirilmiş normalleştirmemizdir; OpenSearch'ün `min_max` uygulamasının birebir kopyası değildir. Min-max her listedeki en düşük puanı 0'a çeker: 2 numara anahtar sözcük listesinde sonuncu olduğu için oradan 0 aldı ve birinciliği 1 numarayla paylaştı. 4 numara da vektör listesinde sonuncu olduğu için hiç puan alamadı. Puanların büyüklüğü bu yöntemde sonucu doğrudan etkiler.

::: warning size, birleştirmeye kaç sonucun gireceğini de belirler
Sayfa başına az sonuç göstermek için `size` değerini küçültmek, hibrit aramada birleştirmenin derinliğini de küçültür. Belgeler, bu ikisini ayırmak için `hybrid` sorgusundaki `pagination_depth` parametresini önerir: her alt sorgunun kaç sonuçla birleştirmeye katılacağını `size`'dan bağımsız olarak belirler.
:::

::: tip Akılda tutun
OpenSearch'te hibrit arama iki parçadır: alt sorguları içeren `hybrid` sorgusu ve onları birleştiren arama işlem hattı. Puanların ölçeklerini bilmiyorsanız RRF'yle başlayın; puan farklarının anlamlı olduğu durumlarda normalleştirmeyi kendi verinizde deneyin.
:::

## OpenSearch ne zaman seçilir?

Aşağıdakiler belgelerdeki özelliklere dayanan olgusal ölçütlerdir; bir hız karşılaştırması değildir.

- **Apache 2.0 lisansı istiyorsanız.** OpenSearch'ün lisansı serbesttir ve proje bir vakfın (OpenSearch Software Foundation) çatısı altındadır. Elasticsearch'ün lisans seçenekleri (SSPL, ELv2, AGPLv3) sizin kullanımınıza uymuyorsa bu önemli bir ölçüttür.
- **Zaten OpenSearch kullanıyorsanız.** Günlük analizi ya da metin araması için bir kümeniz varsa, aynı kümeye vektör alanı eklemek yeni bir sistemden daha az iş getirir.
- **Motor seçmek istiyorsanız.** Faiss ile IVF, PQ ve skaler nicemleme; Lucene ile Java içinde HNSW; disk tabanlı arama ile düşük bellek arasında seçim yapabilirsiniz. Bu esneklik, doğru seçimi yapma sorumluluğunu da size bırakır.
- **Gömme modelini arama motorunda çalıştırmak istiyorsanız.** ML Commons ve sinirsel arama, vektör üretimini OpenSearch'e taşır.
- **Yalnızca vektör araması gerekiyorsa**, tam bir arama motoru gereğinden ağır olabilir. [Vektör veritabanları](./vector-databases) sayfasındaki seçenekleri ve zaten kullandığınız bir veritabanının eklentisini ([pgvector](./pgvector) gibi) karşılaştırın.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| k-NN eklentisi | k-NN plugin | OpenSearch'e vektör alanı ve k-NN araması ekleyen bileşen. |
| Uzay | Space | OpenSearch'te uzaklık ölçüsü: `l2`, `cosinesimil`, `innerproduct` gibi. |
| Motor | Engine | ANN aramasını yapan kütüphane: Faiss, Lucene, NMSLIB. |
| Kodlayıcı | Encoder | Faiss'te vektörleri sıkıştırma yöntemi: `flat`, `sq`, `pq`. |
| Verimli filtreleme | Efficient filtering | Filtreyi vektör araması sırasında uygulamak. |
| Disk tabanlı arama | Disk-based vector search | Sıkıştırılmış indeksle arayıp diskteki tam vektörlerle yeniden puanlamak (2.17). |
| Sinirsel arama | Neural search | Vektörleri OpenSearch'teki bir modelle üreten arama. |
| Alım işlem hattı | Ingest pipeline | Belgeler indekslenirken çalışan işlem adımları. |
| Arama işlem hattı | Search pipeline | Arama sonuçlarını işleyen adımlar; hibrit birleştirme burada yapılır. |
| Kullanımdan kaldırılmış | Deprecated | Hala çalışan ama önerilmeyen ve ileride kaldırılabilecek özellik. |

## Özet

::: tip Özet
- OpenSearch, Apache 2.0 lisanslı bir arama motorudur (son sürüm 3.10.1, Kasım 2026); Eylül 2024'ten beri OpenSearch Software Foundation çatısı altındadır.
- Vektörler `knn_vector` alanında tutulur (1 ile 16.000 boyut); indeks ayarında `index.knn: true` gerekir.
- `l2` uzayı uzaklığın karesini kullanır ve puan `1 / (1 + d)` olur.
- Motorlar: Faiss (varsayılan; HNSW, IVF, `sq`, `pq`), Lucene (HNSW) ve 3.0'dan beri kullanımdan kaldırılan NMSLIB.
- `mode: on_disk` (2.17) varsayılan olarak 32x sıkıştırır ve diskteki tam vektörlerle yeniden puanlar.
- Verimli filtreleme için filtreyi `knn.filter` içine koyun (Faiss ya da Lucene).
- Sinirsel arama, ML Commons'taki bir modelle vektörleri indeksleme ve sorgu sırasında OpenSearch'e ürettirir.
- Hibrit arama `hybrid` sorgusu ve bir arama işlem hattıyla yapılır: puan normalleştirme (2.10) ya da RRF (2.19, `rank_constant` varsayılan 60). `size` birleştirme derinliğini de keser.
:::

## Kaynaklar

- [OpenSearch belgeleri: k-NN vector alan tipi](https://docs.opensearch.org/latest/mappings/supported-field-types/knn-vector/)
- [OpenSearch belgeleri: Methods and engines](https://docs.opensearch.org/latest/mappings/supported-field-types/knn-methods-engines/)
- [OpenSearch belgeleri: Spaces](https://docs.opensearch.org/latest/mappings/supported-field-types/knn-spaces/)
- [OpenSearch belgeleri: Disk-based vector search](https://docs.opensearch.org/latest/vector-search/optimizing-storage/disk-based-vector-search/)
- [OpenSearch belgeleri: k-NN query](https://docs.opensearch.org/latest/query-dsl/specialized/k-nn/index/)
- [OpenSearch belgeleri: Filtering data (vector search)](https://docs.opensearch.org/latest/vector-search/filter-search-knn/index/)
- [OpenSearch belgeleri: AI search](https://docs.opensearch.org/latest/vector-search/ai-search/index/)
- [OpenSearch belgeleri: Semantic search](https://docs.opensearch.org/latest/vector-search/ai-search/semantic-search/)
- [OpenSearch belgeleri: Hybrid search](https://docs.opensearch.org/latest/vector-search/ai-search/hybrid-search/index/)
- [OpenSearch belgeleri: Reciprocal rank fusion](https://docs.opensearch.org/latest/vector-search/ai-search/hybrid-search/rrf/)
- [OpenSearch belgeleri: Breaking changes](https://docs.opensearch.org/latest/breaking-changes/)
- [OpenSearch: GitHub deposu (README ve lisans)](https://github.com/opensearch-project/OpenSearch)
- [Linux Foundation: OpenSearch Software Foundation duyurusu (Eylül 2024)](https://www.linuxfoundation.org/press/linux-foundation-announces-opensearch-software-foundation-to-foster-open-collaboration-in-search-and-analytics)
