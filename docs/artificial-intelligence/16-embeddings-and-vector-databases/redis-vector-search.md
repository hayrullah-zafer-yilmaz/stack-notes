---
title: Redis vektör araması (Redis Vector Search)
description: "Redis'te vektör araması: Redis 8 ile çekirdeğe giren Redis Search, hash ve JSON'da vektör saklamak, FT.CREATE ile FLAT, HNSW ve SVS-VAMANA indeksleri, FT.SEARCH ile KNN ve aralık sorguları, filtre modları, FT.HYBRID ile RRF, vektör kümeleri (VADD, VSIM), lisanslar ve ACL tuzakları, ne zaman seçileceği, struct ile bayt dizisi ve etiket filtreli KNN."
---

# Redis vektör araması (Redis Vector Search)

Redis, verileri bellekte tutan ve bu yüzden çok düşük gecikmeyle (**latency**) cevap veren bir veri deposudur. Redis 8 ile birlikte arama ve sorgu motoru Redis'in kendisine dahil oldu: aynı sunucuda vektörleri saklayabilir, onlar üzerinde bir indeks kurabilir ve etiket filtreli kNN araması yapabilirsiniz. Bu sayfada Redis'in iki vektör yolunu, yani arama motorunun vektör alanlarını ve yeni vektör kümesi (**vector set**) veri tipini göreceksiniz. Vektörlerin bayt dizisi olarak nasıl saklandığını `struct` modülüyle, filtreli aramanın iki stratejisini de küçük bir simülasyonla kendiniz deneyeceksiniz.

::: info Bu konuda
- Redis'te vektör aramasının iki yolu
- Vektörleri hash ve JSON içinde saklamak
- `FT.CREATE`: FLAT, HNSW ve SVS-VAMANA indeksleri
- `FT.SEARCH` ile KNN ve aralık sorguları
- Filtreli arama: gruplar ve kaba kuvvet
- `FT.HYBRID` ile hibrit arama
- Vektör kümeleri: `VADD` ve `VSIM`
- Redis ne zaman seçilir?
:::

## Redis'te vektör aramasının iki yolu

Redis'in değişiklik notlarına göre Redis Open Source 8.0 (Mayıs 2025) iki önemli değişiklik getirdi:

- Daha önce ayrı modüller (RediSearch, RedisJSON) ya da Redis Stack dağıtımı olarak gelen arama motoru (**Redis Search**, belgelerde Redis Query Engine olarak da geçer) ve JSON veri tipi Redis'in parçası oldu.
- Vektör benzerliği araması için tasarlanmış yeni bir veri tipi, vektör kümesi (**vector set**), önizleme (**preview**) olarak eklendi.

Bu yüzden Redis'te vektör aramasının iki yolu vardır:

1. **Redis Search ile vektör alanları.** Vektörleri hash ya da JSON belgelerinde, öteki alanların yanında saklarsınız. `FT.CREATE` ile bu belgeler üzerinde bir indeks kurar, `FT.SEARCH` ile metin, etiket, sayı ve vektör koşullarını birleştiren sorgular yazarsınız. Bu sayfanın büyük kısmı bu yolu anlatır.
2. **Vektör kümeleri.** `VADD` ile bir anahtara eleman ve vektör ekler, `VSIM` ile benzerlerini sorarsınız. Ayrı bir indeks tanımı yoktur; anahtarın kendisi bir HNSW grafiğidir.

Bu sayfadaki bilgiler redis.io belgelerinden (Kasım 2026'da okundu) alınmıştır. GitHub'daki son sürüm Redis 8.12.0'dır (22 Kasım 2026).

- **Lisans:** Redis'in lisans sayfasına göre Redis Open Source 8.0 ve sonrası üç lisanstan biriyle kullanılabilir: Redis Source Available License 2.0 (RSALv2), Server Side Public License v1 (SSPLv1) ve Redis 8 ile eklenen, OSI onaylı GNU AGPLv3.
- **Dağıtım:** Redis Open Source'u kendiniz çalıştırabilir ya da Redis Software ve Redis Cloud gibi ticari sürümleri kullanabilirsiniz. Belgelerdeki uyumluluk tabloları bazı komutların her yapılandırmada çalışmadığını gösterir; örneğin vektör kümesi komutları Active-Active veritabanlarında desteklenmez.

## Vektörleri hash ve JSON içinde saklamak

Redis Search'te indeks, verinin kendisi değil, verinin üzerine kurulan ikincil bir yapıdır. Veriyi her zamanki gibi hash ya da JSON anahtarlarına yazarsınız; indeks, belirli bir önekle (**prefix**) başlayan anahtarları izler ve onları kendiliğinden indeksler.

**Hash** içinde vektör, ham bir bayt dizisi (**blob**) olarak saklanır: her değer 4 baytlık `FLOAT32` sayıdır ve değerler arka arkaya dizilir. Belgelerdeki örnek şöyledir:

```text
HSET docs:01 doc_embedding <vector_bytes> category sports
```

`<vector_bytes>`, vektörün bellekteki baytlarıdır. Belgelere göre bayt dizisinin uzunluğu, indekste tanımlı boyut sayısı ile değer tipinin çarpımına uymalıdır; uymazsa o belge indekslenemez. Vektör kümelerinin belgeleri ayrıca `FP32` bayt dizilerinin küçük sonlu (**little-endian**) bayt sırasıyla yazılması gerektiğini söyler.

**JSON** içinde ise vektör, sıradan bir sayı dizisidir:

```text
JSON.SET docs:01 $ '{"doc_embedding":[0.34,0.63,-0.54,-0.69,0.98,0.61], "category": "sports"}'
```

Python'da bir vektörü bu bayt biçimine çevirmek için standart kütüphanedeki `struct` modülü yeter. `struct.pack("<3f", ...)` üç sayıyı küçük sonlu (`<`), 4 baytlık kayan noktalı (`f`) değerler olarak paketler. Aşağıdaki kod beş belgeyi hash'lere benzeyen sözlüklerde saklıyor ve Redis'in `COSINE` ölçüsüyle, isteğe bağlı bir etiket filtresi uygulayarak kNN araması yapıyor. Vektörler elle seçilmiş 3 boyutlu sayılardır; gerçek gömme vektörleri yüzlerce ya da binlerce boyutludur.

```python
import math
import struct

BOYUT = 3


def baytlara_cevir(vektor):
    return struct.pack(f"<{len(vektor)}f", *vektor)


def vektore_cevir(blob):
    if len(blob) != BOYUT * 4:
        raise ValueError(f"blob {len(blob)} bayt, {BOYUT * 4} bekleniyordu")
    return list(struct.unpack(f"<{BOYUT}f", blob))


hashler = {
    "doc:1": {"baslik": "Derbi özeti", "etiket": "spor", "gomme": baytlara_cevir([0.9, 0.1, 0.1])},
    "doc:2": {"baslik": "Transfer haberi", "etiket": "spor", "gomme": baytlara_cevir([0.7, 0.6, 0.0])},
    "doc:3": {"baslik": "Seçim sonuçları", "etiket": "haber", "gomme": baytlara_cevir([0.1, 0.9, 0.3])},
    "doc:4": {"baslik": "Maç bileti", "etiket": "alisveris", "gomme": baytlara_cevir([0.8, 0.2, 0.5])},
    "doc:5": {"baslik": "Hava durumu", "etiket": "haber", "gomme": baytlara_cevir([0.2, 0.3, 0.9])},
}

print(len(hashler["doc:1"]["gomme"]), "bayt:", hashler["doc:1"]["gomme"].hex())
print(vektore_cevir(hashler["doc:1"]["gomme"]))

sayac = {"uzaklik": 0}


def kosinus_uzakligi(a, b):
    sayac["uzaklik"] += 1
    nokta = sum(x * y for x, y in zip(a, b))
    return 1 - nokta / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


def knn_ara(sorgu_blob, k, etiketler=None):
    sorgu = vektore_cevir(sorgu_blob)
    adaylar = [
        (anahtar, alanlar) for anahtar, alanlar in hashler.items()
        if etiketler is None or alanlar["etiket"] in etiketler
    ]
    puanli = [(kosinus_uzakligi(vektore_cevir(a["gomme"]), sorgu), anahtar) for anahtar, a in adaylar]
    return [(anahtar, round(uzaklik, 4)) for uzaklik, anahtar in sorted(puanli)[:k]]


sorgu_blob = baytlara_cevir([1.0, 0.3, 0.2])
print("*=>[KNN 2]          ", knn_ara(sorgu_blob, 2), sayac)
sayac["uzaklik"] = 0
print("(@etiket:{haber})=> ", knn_ara(sorgu_blob, 2, {"haber"}), sayac)
try:
    knn_ara(baytlara_cevir([1.0, 0.3]), 2)
except ValueError as hata:
    print("✗ ValueError:", hata)
```

```text
12 bayt: 6666663fcdcccc3dcdcccc3d
[0.8999999761581421, 0.10000000149011612, 0.10000000149011612]
*=>[KNN 2]           [('doc:1', 0.0191), ('doc:4', 0.0635)] {'uzaklik': 5}
(@etiket:{haber})=>  [('doc:5', 0.544), ('doc:3', 0.576)] {'uzaklik': 2}
✗ ValueError: blob 8 bayt, 12 bekleniyordu
```

Çıktıyı satır satır okuyalım:

- **12 bayt.** 3 boyut × 4 bayt = 12 bayt. Onaltılık gösterimdeki her 8 karakter (4 bayt) bir sayıdır; `6666663f` küçük sonlu yazılmış `0.9`'dur.
- **`0.8999999761581421`.** `0.9`, 4 baytlık kayan noktalı sayıyla tam olarak gösterilemez; en yakın değer saklanır. Python'un kendi `float` tipi 8 bayttır, bu yüzden geri okuyunca küçük farkı görürsünüz. Benzerlik hesabı için bu fark önemsizdir, ama "yazdığım vektör ile okuduğum vektör birebir aynı mı" diye test yazarken yuvarlama payı bırakmanız gerekir.
- **`*=>[KNN 2]`.** Redis sorgu dilinde `*` "bütün belgeler" demektir. Filtre yokken beş belgenin hepsinin uzaklığı hesaplandı (`'uzaklik': 5`) ve en yakın iki belge döndü. Redis'in `COSINE` ölçüsü bir uzaklıktır: belgelere göre `1 - kosinüs benzerliği`; küçük sayı daha yakın.
- **`(@etiket:{haber})=>`.** Filtre önce uygulandı ve yalnızca iki "haber" belgesinin uzaklığı hesaplandı. Sorgu vektörü spor belgelerine çok daha yakın olsa bile sonuçlar haber belgeleri arasından geldi; filtre bir koşuldur, bir öneri değil.
- **`ValueError`.** 2 boyutlu bir sorgu vektörü 8 bayt tutar. Redis'te de sorgu vektörünün bayt uzunluğu alanın boyutuna ve tipine uymazsa sorgu başarısız olur.

::: warning Bayt sırası ve tip uyumu
Vektörü bayt dizisi olarak saklarken iki şey uyuşmalıdır: değer tipi (`FLOAT32` için 4 bayt) ve bayt sırası. Bir istemci `float64` paketlerse ya da büyük sonlu (**big-endian**) bir sırayla yazarsa, bayt uzunluğu tutmadığı için belge indekslenmez ya da uzunluk tutsa bile sayılar anlamsız olur ve sessizce yanlış sonuçlar alırsınız. Vektörü her zaman aynı yardımcı fonksiyonla paketleyin ve yazdığınız bir vektörü geri okuyup karşılaştıran bir test ekleyin.
:::

## FT.CREATE: indeksi tanımlamak

`FT.CREATE`, hangi anahtarların indeksleneceğini ve alanların tiplerini tanımlar. Aşağıdaki komut redis.io belgelerindeki HNSW örneğidir; bir Redis 8 sunucusu gerektirir ve burada çalıştırılmadı.

```text
FT.CREATE documents
  ON HASH
  PREFIX 1 docs:
  SCHEMA doc_embedding VECTOR HNSW 10
    TYPE FLOAT64
    DIM 1536
    DISTANCE_METRIC COSINE
    M 40
    EF_CONSTRUCTION 250
```

- `ON HASH` ve `PREFIX 1 docs:`: `docs:` ile başlayan bütün hash anahtarlarını indeksle. `1`, ardından gelen önek sayısıdır.
- `doc_embedding VECTOR HNSW 10`: `doc_embedding` alanı bir vektör alanıdır, HNSW algoritmasıyla indekslenir. `10`, ardından gelen öznitelik adı ve değerlerinin **toplam sayısıdır** (5 ad + 5 değer). Redis komutlarında bu "sayı önekli" yazım çok sık geçer.
- `TYPE`, `DIM` ve `DISTANCE_METRIC` zorunludur.

Belgelere göre seçenekler:

- **Algoritmalar:** `FLAT` (kaba kuvvet; belgeler 1 milyondan az vektörlü küçük veri kümeleri ya da kesin sonucun gecikmeden önemli olduğu durumlar için önerir), `HNSW` ve Redis 8.2'de gelen `SVS-VAMANA` (Intel'in Scalable Vector Search projesinden, sıkıştırmayla birlikte çalışmak üzere optimize edilmiş bir graf algoritması).
- **Değer tipleri:** `FLOAT32`, `FLOAT64`, `BFLOAT16` ve `FLOAT16` (Redis Search v2.10'dan beri), `INT8` ve `UINT8` (8.0'dan beri).
- **Uzaklık ölçüleri:** `L2` (Öklid uzaklığı), `IP` (`1 - iç çarpım`) ve `COSINE` (`1 - kosinüs benzerliği`). Üçünde de küçük sayı daha yakındır.
- **HNSW ayarları:** `M` (varsayılan 16; en alt katmanda bağlantı sayısı `2 × M`), `EF_CONSTRUCTION` (varsayılan 200), `EF_RUNTIME` (sorgu sırasında tutulan aday sayısı, varsayılan 10), `EPSILON` (aralık sorgularının genişliği, varsayılan 0.01). Redis 8.12'den beri `COMPRESSION SQ8` ile 8 bitlik skaler nicemleme de seçilebilir.
- **SVS-VAMANA sıkıştırması:** `LVQ` ve `LeanVec` seçenekleri. Belgelere göre Intel'e özel bu iyileştirmeler Redis Open Source'ta yoktur; orada sıkıştırma, basit 8 bitlik skaler nicemlemeye geri düşer.

Algoritmaların kendisi [HNSW](./hnsw), [Kesin en yakın komşu araması](./exact-nearest-neighbor-search) ve [Vektör nicemleme](./vector-quantization) konularında anlatılır.

<VecRedisIndexDiagram />

## FT.SEARCH ile KNN ve aralık sorguları

Bir vektör sorgusu `FT.SEARCH` ile yazılır. Belgelere göre vektör sorgularında `DIALECT 2` ya da üstü zorunludur. Aşağıdaki komutlar redis.io belgelerinden alınmıştır ve burada çalıştırılmadı.

```text
FT.SEARCH documents "*=>[KNN 10 @doc_embedding $BLOB]" PARAMS 2 BLOB "\x12\xa9\xf5\x6c" SORTBY __vector_score DIALECT 2

FT.SEARCH documents "*=>[KNN $K @doc_embedding $BLOB EF_RUNTIME $EF]" PARAMS 6 BLOB "\x12\xa9\xf5\x6c" K 10 EF 150 DIALECT 2

FT.SEARCH movies "(@category:{action} ~@category:{drama})=>[KNN 10 @doc_embedding $BLOB AS movie_distance]" PARAMS 2 BLOB "\x12\xa9\xf5\x6c" SORTBY movie_distance DIALECT 2

FT.SEARCH products "@description_vector:[VECTOR_RANGE 5 $BLOB]" PARAMS 2 BLOB "\x12\xa9\xf5\x6c" LIMIT 0 100 DIALECT 2
```

Sorgunun yapısı şöyledir:

- **`=>` işaretinin solu** ön filtre sorgusudur (**primary filter query**). `*` filtre yok demektir. `@category:{action}` bir etiket (**TAG**) alanının "action" değerini taşıması, `~@category:{drama}` ise "drama" değerini taşımaması demektir. Metin, sayı aralığı ve coğrafi koşullar da yazılabilir.
- **`=>` işaretinin sağı** vektör kısmıdır: `[KNN 10 @doc_embedding $BLOB]`, `doc_embedding` alanında sorgu vektörüne en yakın 10 belge.
- **`PARAMS 2 BLOB "..."`**: sorgu vektörü metne gömülmez, parametre olarak gönderilir. `2`, ardından gelen parça sayısıdır (ad ve değer). Belgelerdeki `"\x12\xa9\xf5\x6c"` yalnızca yer tutucudur; gerçek bir vektör `DIM × 4` bayt tutar.
- **`AS movie_distance`** ve **`SORTBY`**: uzaklığın sonuçta hangi adla döneceği ve sonuçların ona göre sıralanması. Ad vermezseniz alanın adı `__<alan>_score` olur.
- **`VECTOR_RANGE 5 $BLOB`**: "en yakın k" yerine "uzaklığı en çok 5 olan her şey". Kaç sonuç beklediğinizi bilmediğiniz, ama ne kadar yakın olmaları gerektiğini bildiğiniz durumlar için (belgeler dolandırıcılık ve anomali tespitini örnek verir).

::: warning KNN 10 yazmak 10 sonuç almak demek değildir
Belgelere göre `FT.SEARCH` sonuçları varsayılan olarak sayfalar ve sayfa boyutu (`LIMIT`) 10'dur. `KNN 50` yazıp `LIMIT 0 50` eklemezseniz yalnızca 10 sonuç alırsınız. Ayrıca sonuçlar varsayılan olarak belge puanına göre sıralanır; vektör uzaklığına göre sıralamak için `SORTBY <uzaklık alanı>` eklemeniz gerekir.
:::

## Filtreli arama: gruplar ve kaba kuvvet

Filtreli bir KNN sorgusunu çalıştırmanın iki yolu vardır ve belgelere göre Redis aralarından kendisi seçer:

- **Gruplar modu** (**batches**): HNSW indeksinden en yakın komşular küçük gruplar halinde çekilir; filtreye uyanlar tutulur. `k` uyan belge bulununca ya da bütün vektörler bitince durulur. Filtreye çok belge uyuyorsa birkaç grup yeter.
- **Anlık kaba kuvvet modu** (**ad-hoc brute force**): filtreye uyan her belgenin uzaklığı tek tek hesaplanır ve en iyi `k` seçilir. Filtreye az belge uyuyorsa daha ucuzdur ve sonuç, indeks yaklaşık olsa bile kesindir.

Redis, sorgunun ve indeksin özelliklerine bakan sezgilerle (**heuristics**) bir mod seçer ve çalışırken gruplar modundan kaba kuvvete geçebilir. İsterseniz `HYBRID_POLICY BATCHES` ya da `HYBRID_POLICY ADHOC_BF` ile modu kendiniz belirleyebilirsiniz. Belgeler bu filtreli aramaya da "hybrid" der; bunu aşağıdaki metin artı vektör hibrit aramasıyla karıştırmayın.

<VecRedisFilterModesDiagram />

Aşağıdaki kod iki modun maliyetini kaba bir simülasyonla karşılaştırıyor. 1.000 belge var; her belgenin sorguya uzaklığı rastgele bir sayıyla temsil ediliyor ve belgelerin yaklaşık %2'si "nadir" etiketini taşıyor, gerisi "spor" ya da "haber". `indeks_sirasi`, HNSW'nin belgeleri uzaklık sırasıyla verebildiğini varsayan bir kısayoldur. Ölçtüğümüz şey saniye değil, her modun kaç vektöre dokunduğudur.

```python
import random

random.seed(7)
belgeler = []
for i in range(1000):
    etiket = "nadir" if random.random() < 0.02 else random.choice(["spor", "haber"])
    belgeler.append({"id": i, "etiket": etiket, "uzaklik": random.random()})

indeks_sirasi = sorted(belgeler, key=lambda b: b["uzaklik"])


def gruplarla(etiket, k, grup_boyu=10):
    bulunan, cekilen = [], 0
    while len(bulunan) < k and cekilen < len(indeks_sirasi):
        grup = indeks_sirasi[cekilen:cekilen + grup_boyu]
        cekilen += len(grup)
        bulunan += [b["id"] for b in grup if b["etiket"] == etiket]
    return bulunan[:k], cekilen


def kaba_kuvvet(etiket, k):
    gecenler = [b for b in belgeler if b["etiket"] == etiket]
    en_yakinlar = sorted(gecenler, key=lambda b: b["uzaklik"])[:k]
    return [b["id"] for b in en_yakinlar], len(gecenler)


for etiket in ("spor", "nadir"):
    g_sonuc, g_maliyet = gruplarla(etiket, k=5)
    b_sonuc, b_maliyet = kaba_kuvvet(etiket, k=5)
    print(f"{etiket:5} BATCHES: {g_maliyet:4} vektör  ADHOC_BF: {b_maliyet:4} vektör  aynı sonuç: {g_sonuc == b_sonuc}")
```

```text
spor  BATCHES:   10 vektör  ADHOC_BF:  495 vektör  aynı sonuç: True
nadir BATCHES:  220 vektör  ADHOC_BF:   26 vektör  aynı sonuç: True
```

- **"spor"** belgelerin yaklaşık yarısında var. Gruplar modunda ilk 10'luk grupta 5 spor belgesi bulundu; yalnızca 10 vektöre dokunuldu. Kaba kuvvet ise 495 spor belgesinin hepsinin uzaklığını hesapladı.
- **"nadir"** yalnızca 26 belgede var. Gruplar modunda 5 nadir belge bulmak için 22 grup, yani 220 vektör çekmek gerekti. Kaba kuvvet yalnızca 26 uzaklık hesapladı.
- İki modun sonucu da aynı, çünkü simülasyondaki "indeks" kesindir. Gerçek HNSW yaklaşık olduğu için gruplar modunda bir komşuyu kaçırma olasılığı vardır; kaba kuvvet modunda yoktur.

Seçici (az belgeye uyan) filtrelerde kaba kuvvet, geniş filtrelerde gruplar modu ucuzdur. Redis'in sezgileri bu kararı sizin yerinize verir; ama bir sorgu beklenmedik biçimde yavaşsa, bu iki modu bilmek nedenini anlamanıza yardım eder. Filtrelemenin genel sorunları [Üst veri filtreleme](./metadata-filtering) konusunda anlatılır.

::: tip Akılda tutun
Redis filtreli KNN'de iki strateji arasında seçim yapar: seçici filtrelerde filtreye uyan her vektörü tek tek hesaplamak (kesin), geniş filtrelerde indeksten gruplar halinde komşu çekip filtrelemek. `HYBRID_POLICY` ile seçimi elle de yapabilirsiniz.
:::

## FT.HYBRID ile hibrit arama

Redis 8.4'te gelen `FT.HYBRID` komutu, tam metin araması ile vektör aramasını tek bir sorguda birleştirir. Metin tarafı varsayılan olarak `BM25STD` ile puanlanır; birleştirme varsayılan olarak Karşılıklı Sıra Birleştirme (**Reciprocal Rank Fusion**, RRF) ile yapılır. Aşağıdaki komut redis.io belgelerinden alınmıştır ve burada çalıştırılmadı.

```text
FT.HYBRID products-idx
  SEARCH "@category:electronics"
  SCORER 4 BM25 1.5 0.8
  YIELD_SCORE_AS text_score
  VSIM @features_vector $query_vec
  KNN 4 K 20 EF_RUNTIME 200
  YIELD_SCORE_AS vector_score
  COMBINE RRF 4 WINDOW 50 CONSTANT 80
  YIELD_SCORE_AS hybrid_score
  SORTBY 2 hybrid_score DESC
  LIMIT 0 20
  PARAMS 2 query_vec <vector_blob>
```

- **`SEARCH`**: metin araması; `FT.SEARCH` ile aynı sorgu dilini kullanır. `SCORER 4 BM25 1.5 0.8`, BM25'i `k1 = 1.5` ve `b = 0.8` ile çalıştırır.
- **`VSIM ... KNN 4 K 20`**: vektör tarafı; en yakın 20 komşu. `4`, ardından gelen parça sayısıdır (`K 20 EF_RUNTIME 200`).
- **`COMBINE RRF 4 WINDOW 50 CONSTANT 80`**: iki listenin ilk 50'sini, sabiti 80 olan RRF ile birleştir. Belgelere göre varsayılanlar `WINDOW 20` ve `CONSTANT 60`'tır. RRF yerine `COMBINE LINEAR` ile puanların ağırlıklı toplamı (`ALPHA` ve `BETA`) da seçilebilir.
- **`FILTER`**: vektör tarafına ön filtre uygular; puanı etkilemez.

Redis 8.10'dan beri `EXPLAINSCORE` seçeneği her sonucun birleşik puanının nasıl hesaplandığını gösterir. Belgelerdeki örnekte iki listede de birinci olan bir belge için açıklama şöyledir: `1 / (constant 60.00 + rank 1) + 1 / (constant 60.00 + rank 1) = 0.0327...`. RRF'nin kendisi [Karşılıklı sıra birleştirme](./reciprocal-rank-fusion), BM25 [BM25](./bm25), hibrit aramanın neden işe yaradığı [Hibrit arama](./hybrid-search) konusunda anlatılır.

## Vektör kümeleri: VADD ve VSIM

Vektör kümesi (**vector set**), Redis 8.0'da eklenen ve belgelere göre sıralı kümelere (**sorted sets**) benzeyen bir veri tipidir: her elemanın bir puanı yerine bir vektörü vardır. Ayrı bir indeks tanımı ya da şema yoktur. Aşağıdaki oturum redis.io belgelerindeki örnekten kısaltılmıştır; çıktılar belgelerdeki çıktılardır, burada çalıştırılmadı.

```text
> VADD points VALUES 2 1.0 1.0 pt:A
(integer) 1
> VADD points VALUES 2 1.0 0 pt:E
(integer) 1
> VSIM points ELE pt:A WITHSCORES COUNT 4
1) "pt:A"
2) "1"
3) "pt:E"
4) "0.8535534143447876"
5) "pt:C"
6) "0.5"
7) "pt:D"
8) "0.5"
> VSIM points ELE pt:A FILTER '.size == "large" && .price > 20.00'
1) "pt:C"
2) "pt:B"
```

Belgelerdeki örnekte beş nokta var: A (1, 1), B (-1, -1), C (-1, 1), D (1, -1) ve E (1, 0). Oturumu okuyalım:

- **`VADD points VALUES 2 1.0 1.0 pt:A`**: `points` anahtarına `pt:A` adlı, 2 boyutlu `(1.0, 1.0)` vektörlü bir eleman ekler. Anahtar yoksa oluşturur.
- **`VSIM points ELE pt:A WITHSCORES COUNT 4`**: `pt:A`'ya en benzer 4 elemanı puanlarıyla getirir. Belgelere göre puan 1 ile 0 arasındadır: 1 aynı, 0 tam ters yön demektir. Bu puanlar `(1 + kosinüs) / 2` ile tutarlıdır: A ile E arasındaki açı 45°, `cos 45° ≈ 0.7071` ve `(1 + 0.7071) / 2 ≈ 0.8536`. A ile C arasındaki açı 90° olduğu için puanları 0.5'tir.
- **`FILTER '.size == "large" && .price > 20.00'`**: elemanlara `VSETATTR` ile eklenmiş JSON özniteliklerine göre filtreler.

`VADD` komutunun belgelere göre önemli seçenekleri:

- Varsayılan olarak vektörler 8 bitlik tam sayılara nicemlenir (`Q8`). `NOQUANT` nicemlemeyi kapatır, `BIN` ikili nicemleme kullanır (çok daha hızlı ve küçük, ama duyarlık düşer).
- `REDUCE` rastgele izdüşümle (**random projection**) boyut sayısını azaltır.
- `M` (varsayılan 16) ve `EF` (varsayılan 200), HNSW grafiğinin bağlantı sayısı ve kurma çabasıdır.

`VSIM` komutundaki `TRUTH` seçeneği grafiği atlayıp bütün elemanları tek tek tarar. Bu yavaştır, ama yaklaşık sonuçların duyarlığını (**recall**) ölçmek için idealdir. Duyarlığın nasıl ölçüldüğü [İndeks duyarlılığı](./index-recall) konusunda anlatılır.

::: tip Akılda tutun
Belgeleriniz zaten hash ya da JSON olarak duruyorsa ve metin, etiket ve sayı koşullarıyla birlikte aranacaksa Redis Search'ün vektör alanlarını kullanın. Yalnızca "bu elemana benzeyenler" sorusu varsa, vektör kümesi daha az tanım gerektirir.
:::

## Redis ne zaman seçilir?

Aşağıdakiler belgelerdeki özelliklere dayanan olgusal ölçütlerdir; bir hız karşılaştırması değildir.

- **Zaten Redis kullanıyorsanız.** Önbellek, oturum ya da kuyruk için bir Redis sunucunuz varsa, Redis 8 ile vektör araması aynı sunucuda ek modül kurmadan gelir.
- **Düşük gecikme gerekiyorsa.** Redis verileri bellekte tutar. Belgelerin örnek verdiği kullanım alanlarından biri anlamsal önbellektir (**semantic caching**): bir dil modeline gelen soruya anlamca çok benzeyen bir soru daha önce cevaplandıysa, modeli yeniden çağırmadan o cevabı dönmek.
- **Bellek maliyetini hesaplayın.** Vektörler bellekte durduğu için büyük veri kümelerinde maliyet hızla artar. Belgelerdeki tip seçimi (`FLOAT16`, `BFLOAT16`, `INT8`) ve sıkıştırma seçenekleri (`COMPRESSION SQ8`, SVS-VAMANA) bunu azaltır. Belgeler ayrıca disk tabanlı vektör indekslerinden söz eder; bunların hangi dağıtımda ve sürümde bulunduğunu kendi kurulumunuzun belgelerinde kontrol edin.
- **Hibrit arama gerekiyorsa sürümü kontrol edin.** `FT.HYBRID` 8.4'te, `EXPLAINSCORE` 8.10'da geldi.
- **Lisansı kontrol edin.** RSALv2, SSPLv1 ve AGPLv3 farklı yükümlülükler getirir. Redis'i başkalarına hizmet olarak sunacaksanız hangisinin uygun olduğunu hukuk ekibinizle konuşun.

Başka seçeneklerle karşılaştırmak için [Vektör veritabanları](./vector-databases) sayfasına bakın.

## Güvenlik

::: danger Redis 8'de @read yetkisi FT.SEARCH'ü de kapsar
Redis 8.0'ın değişiklik notlarına göre arama ve JSON komutları artık `@read` ve `@write` gibi mevcut ACL kategorilerine dahildir. Örneğin `+@read` yetkisi olan bir kullanıcı artık `FT.SEARCH` çalıştırabilir ve bu komut, indeksin öneklerine uyan bütün belgelerden veri döndürebilir. Redis 7'den yükseltirken ACL kurallarınızı yeniden inceleyin: eskiden yalnızca anahtar okumaya izinli bir kullanıcı, yükseltmeden sonra bütün indekste vektör ve metin araması yapabilir hale gelebilir. Belgelere göre bir indeksi oluşturmak, değiştirmek ya da okumak için kullanıcının anahtar izinlerinin, indeksin bütün öneklerini kapsaması gerekir; erişim sınırlarınızı önekler üzerinden tasarlayın.
:::

::: danger Bellekteki vektörler de hassas veridir
Gömme vektörleri kaynak metin hakkında bilgi taşır; Morris ve arkadaşları (2023), bir metin gömme vektöründen 32 token'lık girdilerin %92'sini birebir geri elde edebildiklerini bildirdi. Redis'i ağa açık bırakmayın, kimlik doğrulamayı ve ACL'leri etkinleştirin, kalıcılık dosyalarını (RDB, AOF) ve yedekleri kaynak metinle aynı özenle koruyun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Arama motoru | Redis Search (Query Engine) | Redis 8 ile çekirdeğe giren indeksleme ve sorgu bileşeni. |
| Vektör kümesi | Vector set | Redis 8.0'daki, elemanlarının vektörü olan veri tipi. |
| Bayt dizisi | Blob | Vektörün ham baytları; hash içinde saklama biçimi. |
| Küçük sonlu | Little-endian | Çok baytlı sayıların en düşük baytının önce yazıldığı bayt sırası. |
| Önek | Prefix | Bir indeksin izlediği anahtar adlarının başlangıcı, örneğin `docs:`. |
| Ön filtre sorgusu | Primary filter query | `FT.SEARCH`'te `=>` işaretinin solundaki koşul. |
| Aralık sorgusu | Range query | Belli bir uzaklığın içindeki bütün vektörleri getiren sorgu (`VECTOR_RANGE`). |
| Gruplar modu | Batches mode | Filtreli KNN'de indeksten komşuları gruplar halinde çekip filtrelemek. |
| Anlık kaba kuvvet | Ad-hoc brute force | Filtreye uyan her vektörün uzaklığını tek tek hesaplamak. |
| Anlamsal önbellek | Semantic caching | Anlamca benzer bir soru daha önce cevaplandıysa saklı cevabı dönmek. |

## Özet

::: tip Özet
- Redis Open Source 8.0 (Mayıs 2025) ile Redis Search ve JSON çekirdeğe girdi, vektör kümeleri eklendi; lisans RSALv2, SSPLv1 ya da AGPLv3. Son sürüm 8.12.0 (Kasım 2026).
- Redis Search'te vektörler hash içinde küçük sonlu bayt dizisi, JSON içinde sayı dizisi olarak saklanır; bayt uzunluğu `DIM` × tip boyutuna uymalıdır.
- `FT.CREATE` ile `FLAT`, `HNSW` ya da `SVS-VAMANA` (8.2) indeksi kurulur; ölçüler `L2`, `IP` ve `COSINE`'dır ve hepsi uzaklıktır.
- `FT.SEARCH "(filtre)=>[KNN k @alan $BLOB]"` filtreli KNN yapar; `DIALECT 2` zorunludur, varsayılan `LIMIT` 10'dur.
- Filtreli KNN'de Redis gruplar modu ile kaba kuvvet arasında seçim yapar; `HYBRID_POLICY` ile elle seçebilirsiniz.
- `FT.HYBRID` (8.4) BM25 ile vektör aramasını RRF (varsayılan `WINDOW 20`, `CONSTANT 60`) ya da doğrusal birleştirmeyle birleştirir.
- Vektör kümeleri `VADD` ve `VSIM` ile çalışır; varsayılan 8 bit nicemleme, 1 ile 0 arası puan ve JSON öznitelik filtreleri sunar.
- Redis 8'de `@read` yetkisi `FT.SEARCH`'ü de kapsar; yükseltmede ACL'leri gözden geçirin.
:::

## Kaynaklar

- [Redis belgeleri: Vector search concepts](https://redis.io/docs/latest/develop/ai/search-and-query/vectors/)
- [Redis belgeleri: FT.HYBRID](https://redis.io/docs/latest/commands/ft.hybrid/)
- [Redis belgeleri: Vector sets](https://redis.io/docs/latest/develop/data-types/vector-sets/)
- [Redis belgeleri: VADD](https://redis.io/docs/latest/commands/vadd/)
- [Redis belgeleri: VSIM](https://redis.io/docs/latest/commands/vsim/)
- [Redis Open Source 8.0 değişiklik notları](https://redis.io/docs/latest/operate/oss_and_stack/stack-with-enterprise/release-notes/redisce/redisos-8.0-release-notes/)
- [Redis: Lisanslar](https://redis.io/legal/licenses/)
- [Python belgeleri: struct modülü](https://docs.python.org/3/library/struct.html)
- [Morris ve arkadaşları (2023): Text Embeddings Reveal (Almost) As Much As Text (arXiv)](https://arxiv.org/abs/2310.06816)
