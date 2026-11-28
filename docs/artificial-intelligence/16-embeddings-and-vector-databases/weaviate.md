---
title: Weaviate veritabanı (Weaviate)
description: "Weaviate: lisansı (BSD-3-Clause ve kurumsal klasör), sürümü, Docker, Kubernetes, Weaviate Cloud ve gömülü dağıtım, koleksiyon, nesne, özellik ve adlandırılmış vektör modeli, çapraz başvurular, vektörleştirici modüller, uzaklık ölçüleri, HNSW, flat, dynamic ve HFresh indeksleri, nicemleme, ön filtreleme ve ACORN, alpha ile hibrit arama ve iki birleştirme yöntemi, çok kiracılık, Python v4 istemci örneği, standart kütüphaneyle alpha taklidi, ne zaman seçileceği."
---

# Weaviate veritabanı (Weaviate)

Weaviate, nesneleri ve vektörlerini birlikte saklayan, Go ile yazılmış açık kaynak bir vektör veritabanıdır. Her kayıt şemalı bir nesnedir: özellikleri, bir UUID'si ve bir ya da daha çok vektörü vardır. Weaviate'ın öne çıkan özelliği, anahtar sözcük aramasıyla vektör aramasını tek bir `alpha` ayarıyla karıştıran hibrit aramasıdır. Bu sayfada Weaviate'ın veri modelini, indekslerini ve filtrelerini görecek, Python istemcisinin API'sine bakacak ve `alpha`'nın sonuçları nasıl değiştirdiğini standart kütüphaneyle kendiniz hesaplayacaksınız.

::: info Bu konuda
- Weaviate nedir, lisansı ve sürümü
- Dağıtım biçimleri
- Veri modeli: koleksiyon, nesne, özellik, adlandırılmış vektör, çapraz başvuru
- Vektörleştirici modüller ya da kendi vektörleriniz
- Uzaklık ölçüleri, indeks türleri ve nicemleme
- Ön filtreleme ve filtre stratejileri
- Hibrit arama: `alpha` ve iki birleştirme yöntemi
- Çok kiracılık
- Python v4 istemcisiyle örnek
- `alpha`'yı standart kütüphaneyle hesaplamak
- Weaviate ne zaman seçilir, ne zaman seçilmez?
:::

## Weaviate nedir?

Weaviate'ın GitHub sayfası ürünü "nesneleri ve vektörleri birlikte saklayan, bulut için tasarlanmış bir vektör veritabanı" diye tanımlar. Vektör veritabanlarının genel görevi [Vektör veritabanları](./vector-databases) konusundadır.

- **Geliştiren:** Weaviate şirketi; kod `weaviate` GitHub kuruluşunda geliştirilir.
- **Dil:** Sunucu Go ile yazılmıştır.
- **Sürüm:** Kasım 2026'da en son sunucu sürümü 1.41.0'dır. Python istemcisi `weaviate-client` 4.25.0'dır (Kasım 2026) ve Python 3.11 ya da sonrasını ister. Belgelere göre v4 Python istemcisi Weaviate 1.27.0 ve sonrasıyla çalışır.
- **Lisans:** README'ye göre (Kasım 2026) deponun büyük kısmı BSD 3-Clause lisanslıdır. Ancak `wl/` klasöründeki dosyalar Kurumsal Sürüm'e (Enterprise Edition) aittir ve yalnızca şirketin verdiği bir lisans anahtarıyla, ticari lisansla kullanılabilir. Bu dosyaları depoda okuyabilirsiniz ama açık kaynak lisansıyla kullanamazsınız.

::: warning "Açık kaynak" her özellik için geçerli olmayabilir
Weaviate'ın deposu Topluluk Sürümü ile Kurumsal Sürüm'ü birlikte barındırır. Bir özelliği kendi sunucunuzda kullanmayı planlıyorsanız, o özelliğin kurumsal bir lisans anahtarı gerektirip gerektirmediğini belgeden ve README'deki lisans tablosundan kontrol edin. Lisans koşulları sürümden sürüme değişebilir; bu sayfadaki bilgi Kasım 2026 tarihlidir.
:::

## Dağıtım biçimleri

Weaviate'ın dağıtım belgesi (2026) şu seçenekleri sayar:

| Biçim | Belgedeki tanımı |
| --- | --- |
| Weaviate Cloud | Altyapısı Weaviate tarafından yönetilen bulut hizmeti |
| Docker | Yerel değerlendirme ve geliştirme için |
| Kubernetes (Helm) | Geliştirmeden üretime; kendi kurulumunuz ya da bulut pazar yerleri (AWS, GCP) |
| Gömülü Weaviate | Deneysel; istemci tabanlı bir araç, Windows'ta yerel desteği yok |

Gömülü (**embedded**) Weaviate'ı belgeler deneysel ve "istemci tabanlı bir araç" olarak tanımlar. Deneysel olduğu için üretimde ona güvenmeyin; Windows kullanıcılarına Docker ya da WSL önerilir.

## Veri modeli

Weaviate'ın veri modeli belgesi şu kavramları tanımlar:

- **Koleksiyon (collection):** Aynı şemayı paylaşan nesnelerin grubu. Eski belgelerde ve eski istemcilerde aynı kavrama sınıf (**class**) denir. Koleksiyon adları büyük harfle, özellik adları küçük harfle başlar.
- **Nesne (object):** Bir JSON belgesi gibi saklanan kayıt. Her nesnenin bütün koleksiyonlar arasında benzersiz bir UUID'si vardır; UUID'yi siz verebilir ya da Weaviate'a ürettirebilirsiniz.
- **Özellikler (properties):** Nesnenin adlandırılmış alanları: metin, sayı, tarih, mantıksal değer ve ötekiler.
- **Vektörler:** Her koleksiyonun kendi gömme uzayı vardır. Adlandırılmış vektörler (**named vectors**) sayesinde bir koleksiyonda birden çok vektör tutabilirsiniz; her birinin kendi indeksi, sıkıştırması ve vektörleştiricisi olur. 1.31'den beri var olan bir koleksiyona yeni adlandırılmış vektör eklenebilir, ama eski nesneler yeniden yazılana kadar o vektörü taşımaz.
- **Çapraz başvuru (cross-reference):** Bir nesneden başka bir nesneye, başka bir koleksiyondaki nesne dahil, yönlü bir bağlantı. Belgeler bunların nesnelerin vektörlerini değiştirmediğini ve sorguları yavaşlatabileceğini yazar; mümkünse ilgili veriyi nesnenin içine koymayı önerir.
- **Şema ve otomatik şema:** Şema koleksiyonları, özellikleri, çapraz başvuruları, vektörleştiricileri ve indeks ayarlarını tanımlar. Şema vermezseniz Weaviate gelen veriden bir şema üretir.

<VecWeaviateDataModelDiagram />

**Vektörleştirici modüller.** Weaviate'ın kendine özgü bir yanı, gömme modelini veritabanına bağlayabilmenizdir. Bir koleksiyona bir vektörleştirici (**vectorizer**) tanımlarsanız (örneğin Ollama ile çalışan bir `text2vec` modülü), nesneyi yazarken Weaviate metni o modele gönderir ve vektörü kendisi üretir; sorgu metnini de aynı modelle vektöre çevirir. Vektörleri kendiniz üretiyorsanız `Configure.Vectors.self_provided()` kullanırsınız; belgeler bu durumda uzaklık ölçüsünü açıkça belirtmenizi önerir. Gömme modeli seçimi [Gömme modelleri](./embedding-models) konusundadır.

::: warning Otomatik şema yazım hatalarını da şemaya ekler
Otomatik şema açıkken, bir nesnede `kategori` yerine yanlışlıkla `katagori` yazarsanız Weaviate bunu bir hata olarak görmeyebilir ve gelen veriden şemayı genişletip yeni bir `katagori` özelliği ekleyebilir. Sonra `kategori` alanına filtre uyguladığınızda o nesne hiç bulunmaz. Üretimde koleksiyonların özelliklerini açıkça tanımlayın ve veri girişini bu tanıma göre doğrulayın.
:::

## Uzaklık ölçüleri, indeksler ve nicemleme

Weaviate'ın uzaklık belgesi beş ölçü sayar: `cosine` (varsayılan), `dot` (nokta çarpımının negatifi, böylece küçük sayı daha yakın olur), `l2-squared` (Öklid uzaklığının karesi), `hamming` ve `manhattan`. Ölçülerin kendisi [Kosinüs benzerliği](./cosine-similarity), [Nokta çarpımı benzerliği](./dot-product-similarity), [Öklid uzaklığı](./euclidean-distance) ve [Manhattan uzaklığı](./manhattan-distance) konularında anlatılır.

Vektör indeksi türleri (2026):

- **HNSW:** Varsayılan indeks. Sorguda hızlıdır, ekleme, güncelleme ve silmeyi tam destekler; bellek kullanımı vektör sayısıyla artar. Ayrıntılar [HNSW](./hnsw) konusundadır.
- **Flat:** Tek katmanlı, bellek kullanımı çok küçük bir indeks; arama süresi nesne sayısıyla doğrusal artar. Belgeler onu küçük koleksiyonlar, örneğin çok kiracılı bir kurulumda kiracı başına küçük veri için önerir.
- **Dynamic (1.25, deneysel):** Flat olarak başlar, nesne sayısı bir eşiği (varsayılan 10.000) geçince HNSW'ye döner. Geçiş tek yönlüdür ve eşzamansız indeksleme gerektirir.
- **HFresh (1.36):** Kümeleme tabanlı bir indeks; küme merkezleri için HNSW kullanır, verinin çoğunu diskte tutar. Yalnızca `cosine` ve `l2-squared` ölçülerini destekler.

Nicemleme seçenekleri çarpım nicemleme (PQ), ikili nicemleme (BQ, 32 kat), skaler nicemleme (SQ, 4 kat) ve dönmeli nicemlemedir (**rotational quantization**, RQ): 8 bitlik RQ 4 kat, 4 bitlik RQ (1.40) yaklaşık 8 kat sıkıştırır, 1 bitlik RQ yüksek boyutta 32 kata yaklaşır. Belgeye göre yeni koleksiyonlarda nicemleme varsayılan olarak açık değildir; 1.33'te gelen `DEFAULT_QUANTIZATION` ayarıyla bunu kendiniz açabilirsiniz. Nicemlemenin kendisi [Vektör nicemleme](./vector-quantization) ve [Çarpım nicemleme](./product-quantization) konularında anlatılır.

## Ön filtreleme ve filtre stratejileri

Weaviate filtreyi vektör aramasından önce uygular. Her parçada (**shard**) HNSW indeksinin yanında bir ters indeks (**inverted index**) durur. Filtre önce bu ters indeksten uygun nesnelerin kimliklerini içeren bir izin listesi (**allow-list**) çıkarır; HNSW araması da sonuç kümesine yalnızca bu listedeki kimlikleri alır. Filtrelemenin genel sorunları [Üst veri filtreleme](./metadata-filtering) konusundadır.

Filtre çok sıkıysa, HNSW grafında uygun düğümler seyrekleşir ve arama neredeyse bütün grafı dolaşmak zorunda kalır. Weaviate bunun için üç strateji sunar:

- **Sweeping:** Grafı olağan şekilde dolaşır, filtreye uymayan düğümleri sonuca almaz.
- **ACORN:** Filtreye uymayan düğümler için uzaklık hesaplamaz, birkaç adım ötedeki komşulara da bakar ve aramaya filtreye uyan ek giriş noktalarıyla başlar. 1.34'ten beri varsayılan stratejidir. Belgeler özellikle filtrenin sorgu vektörüyle ilişkisi zayıf olduğunda yararlı olduğunu yazar.
- **PathSeer (1.40):** İsteğe bağlı bir başka strateji; varsayılan değildir.

Ayrıca filtreye uyan nesneler veri kümesinin yaklaşık yüzde 15'inden azsa, Weaviate grafı bırakıp uygun nesneleri kaba kuvvetle tarayabilir. Bu eşik koleksiyon başına `vectorIndexConfig` içinde ayarlanır.

## Hibrit arama: `alpha`

Hibrit arama, BM25 anahtar sözcük aramasının ve vektör aramasının sonuçlarını tek bir listede birleştirir. Genel fikir [Hibrit arama](./hybrid-search), BM25 [BM25](./bm25) konusundadır. Weaviate'ta iki aramanın payını `alpha` belirler:

- `alpha = 0`: yalnızca anahtar sözcük araması.
- `alpha = 1`: yalnızca vektör araması.
- `alpha = 0.5`: ikisine eşit ağırlık.
- Sunucu varsayılanı `0.75`'tir. Belgeler bu varsayılanın yalnızca istek `alpha` taşımadığında uygulandığını, istemcilerin farklı davranabileceğini yazar. `weaviate-client` 4.25.0'da `hybrid` fonksiyonunun `alpha` parametresinin varsayılanı `None`'dır, yani değer vermezseniz sunucu varsayılanı uygulanır.

İki birleştirme (**fusion**) yöntemi vardır:

- **`relativeScoreFusion` (1.24'ten beri varsayılan):** Her aramanın puanları kendi içinde 0 ile 1 arasına ölçeklenir: en yüksek puan 1, en düşük 0 olur. Sonra ölçeklenmiş puanlar `alpha` ile ağırlıklı toplanır. Puanların büyüklüğündeki bilgiyi korur.
- **`rankedFusion` (1.23 ve öncesinde varsayılan):** Puanlara değil sıralara bakar. Her sonuç, her aramadaki sırası için `1/(sıra + 60)` kadar puan alır ve bunlar toplanır. Bu, [Karşılıklı sıra birleştirme](./reciprocal-rank-fusion) yönteminin bir biçimidir.

<VecWeaviateHybridDiagram />

## Çok kiracılık

Weaviate'ta çok kiracılık koleksiyon düzeyinde açılır. Açık bir koleksiyonda her kiracı kendi parçasında (**shard**) durur; bir kiracıyı silmek bütün nesnelerini siler. Kiracıların üç durumu vardır:

- **ACTIVE:** Sorgulanabilir (varsayılan).
- **INACTIVE:** Diskte durur ama sorgulanamaz.
- **OFFLOADED:** Bulut depolamaya taşınmıştır, sorgulanamaz.

Durumlar 1.21'den beri vardır; 1.26'da eski `HOT` adı `ACTIVE`, `COLD` adı `INACTIVE` olarak değişti. Kullanılmayan kiracıları `INACTIVE` yapıp yalnızca diskte, `OFFLOADED` yapıp bulut depoda bekletebilirsiniz; ihtiyaç olunca yeniden `ACTIVE` yaparsınız. Otomatik kiracı oluşturma açıksa, olmayan bir kiracıya yazılan nesne o kiracıyı kendiliğinden oluşturur. Parçalamanın genel anlatımı [Vektör veritabanı parçalama](./vector-database-sharding) konusundadır.

::: warning OFFLOADED kiracılar yedeğe girmez
Belgelere göre yedekler 1.37.0'dan beri `INACTIVE` kiracıları da içerir, ama `OFFLOADED` kiracılar hiçbir sürümde yedeğe dahil edilmez. Yedeğinize güveniyorsanız, yedek almadan önce bu kiracıları etkinleştirin ya da bulut depodaki kopyalarını ayrıca yedekleyin.
:::

## Python v4 istemcisiyle örnek

Aşağıdaki kod `weaviate-client` 4.x belgelerindeki koleksiyon oluşturma, kendi vektörünü verme, nesne ekleme ve hibrit arama örneklerinden birleştirilmiştir. Çalışan bir Weaviate sunucusu (örneğin Docker ile yerelde) ve paketin kurulu olmasını gerektirir. **Burada çalıştırılmadı**, bu yüzden çıktı gösterilmiyor. Yalnızca sunucu gerektirmeyen kısımları, yani içe aktarmaları, filtre ve yapılandırma nesnelerinin oluşturulmasını `weaviate-client` 4.25.0 ile denedik.

```python
import weaviate
from weaviate.classes.config import Configure, DataType, Property, VectorDistances
from weaviate.classes.query import Filter, HybridFusion, MetadataQuery

client = weaviate.connect_to_local()

notlar = client.collections.create(
    name="Not",
    properties=[
        Property(name="baslik", data_type=DataType.TEXT),
        Property(name="kategori", data_type=DataType.TEXT),
        Property(name="yil", data_type=DataType.INT),
    ],
    vector_config=Configure.Vectors.self_provided(
        vector_index_config=Configure.VectorIndex.hnsw(distance_metric=VectorDistances.COSINE),
    ),
)

notlar.data.insert(
    properties={"baslik": "Yapay zeka haftalık bülteni", "kategori": "teknoloji", "yil": 2026},
    vector=[0.8, 0.0, 0.3],
)

cevap = notlar.query.hybrid(
    query="yapay zeka bülteni",
    vector=[1.0, 0.0, 0.1],
    alpha=0.75,
    fusion_type=HybridFusion.RELATIVE_SCORE,
    filters=Filter.by_property("kategori").equal("teknoloji")
    & Filter.by_property("yil").greater_or_equal(2025),
    limit=2,
    return_metadata=MetadataQuery(score=True, explain_score=True),
)
for nesne in cevap.objects:
    print(nesne.properties["baslik"], nesne.metadata.score)

client.close()
```

Kodu adım adım okuyalım:

- `connect_to_local()` yerel bir sunucuya bağlanır. 4.25.0'daki varsayılanlar HTTP için 8080, gRPC için 50051 numaralı portlardır; Docker ile sunucu başlatırken iki portu da açmanız gerekir.
- `collections.create` koleksiyonu üç özellik ve kendi verdiğimiz bir vektörle tanımlar. `self_provided` "vektörü ben vereceğim" demektir; uzaklık ölçüsünü HNSW ayarında açıkça `COSINE` yapıyoruz.
- `data.insert` tek bir nesneyi özellikleri ve vektörüyle yazar; UUID'yi Weaviate üretir.
- `query.hybrid` hem sorgu metnini (BM25 için) hem sorgu vektörünü alır. `alpha=0.75` vektör tarafına dörtte üç ağırlık verir. `filters` iki koşulu `&` ile birleştirir; Weaviate bu filtreyi aramadan önce uygular.
- `MetadataQuery(score=True, explain_score=True)` her sonucun birleşik puanını ve puanın nasıl oluştuğunu açıklayan metni de ister.

Bu örnekte vektörü kendimiz verdik. Koleksiyonda bir vektörleştirici tanımlı olsaydı `vector=` parametresini hiç yazmaz, Weaviate'ın sorgu metnini kendisi vektöre çevirmesini beklerdik.

## `alpha`'yı standart kütüphaneyle hesaplamak

`alpha`'nın sonuçları nasıl değiştirdiğini görmek için `relativeScoreFusion` yöntemini standart kütüphaneyle hesaplayalım. Beş kısa belgemiz ve bir sorgumuz var: "kargo iade süresi". Gerçek bir sistemde BM25 puanlarını bir arama motoru hesaplar; burada onları BM25'in verebileceği değerlere benzeyen, elle yazılmış sayılar olarak alıyoruz. "d3" belgesi sorguyla hiçbir sözcüğü paylaşmıyor ama aynı anlamı taşıyor ("iki hafta" ile "14 gün"); bu yüzden BM25 listesinde yok, vektör listesinde ise en üstte. Vektörler 3 boyutlu ve elle yazılmıştır; gerçek gömme modelleri yüzlerce ya da binlerce boyut üretir.

```python
import math

belgeler = {
    "d1": ("İade süresi 14 gündür.", [0.9, 0.3, 0.1]),
    "d2": ("Kargo ücreti iade edilmez.", [0.6, 0.6, 0.1]),
    "d3": ("Ürünü geri göndermek için iki haftanız var.", [0.95, 0.1, 0.1]),
    "d4": ("Kargo takip numarası SMS ile gelir.", [0.1, 0.9, 0.2]),
    "d5": ("Mağaza pazar günü kapalıdır.", [0.1, 0.1, 0.9]),
}
anahtar_puanlari = {"d1": 2.1, "d2": 3.4, "d4": 1.2}
sorgu_vektoru = [1.0, 0.15, 0.05]


def kosinus(a, b):
    nokta = sum(x * y for x, y in zip(a, b))
    return nokta / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


vektor_puanlari = {k: kosinus(sorgu_vektoru, v) for k, (_, v) in belgeler.items()}


def normallestir(puanlar):
    en_kucuk, en_buyuk = min(puanlar.values()), max(puanlar.values())
    aralik = en_buyuk - en_kucuk
    return {k: (p - en_kucuk) / aralik if aralik else 1.0 for k, p in puanlar.items()}


def hibrit(alpha):
    vektor_n = normallestir(vektor_puanlari)
    anahtar_n = normallestir(anahtar_puanlari)
    toplam = {}
    for kimlik in belgeler:
        toplam[kimlik] = alpha * vektor_n.get(kimlik, 0.0) + (1 - alpha) * anahtar_n.get(kimlik, 0.0)
    return sorted(toplam.items(), key=lambda cift: cift[1], reverse=True)


print({k: round(p, 3) for k, p in vektor_puanlari.items()})
for alpha in (0.0, 0.5, 0.75, 1.0):
    sira = hibrit(alpha)
    print(f"alpha={alpha:<4}", " ".join(f"{k}:{p:.2f}" for k, p in sira))
```

```text
{'d1': 0.984, 'd2': 0.803, 'd3': 0.998, 'd4': 0.261, 'd5': 0.173}
alpha=0.0  d2:1.00 d1:0.41 d3:0.00 d4:0.00 d5:0.00
alpha=0.5  d2:0.88 d1:0.70 d3:0.50 d4:0.05 d5:0.00
alpha=0.75 d1:0.84 d2:0.82 d3:0.75 d4:0.08 d5:0.00
alpha=1.0  d3:1.00 d1:0.98 d2:0.76 d4:0.11 d5:0.00
```

Kodu parça parça okuyalım:

- `vektor_puanlari` her belge için kosinüs benzerliğini hesaplar; ilk satır bu değerleri gösteriyor. d3 (0.998) ve d1 (0.984) sorguya en yakın iki belge.
- `normallestir` en küçük-en büyük ölçeklemesi (**min-max scaling**) yapar: `(puan - en küçük) / (en büyük - en küçük)`. Böylece BM25'in 1.2 ile 3.4 arasındaki puanları ve kosinüsün 0.173 ile 0.998 arasındaki puanları aynı 0-1 ölçeğine gelir. Örneğin d1'in BM25 puanı: `(2.1 - 1.2) / (3.4 - 1.2) = 0.9 / 2.2 ≈ 0.41`.
- `hibrit` her belge için `alpha × vektör + (1 - alpha) × anahtar` toplamını hesaplar. Bir belge bir listede hiç yoksa (d3 BM25'te yok) o listeden 0 alır.

Elle bir satırı doğrulayalım. `alpha = 0.75` için d1: vektör tarafı `(0.984 - 0.173) / (0.998 - 0.173) ≈ 0.983`, anahtar tarafı 0.41. Toplam `0.75 × 0.983 + 0.25 × 0.41 ≈ 0.737 + 0.102 ≈ 0.84`. Çıktıdaki değerle aynı.

Asıl ders sıralamanın değişmesindedir. `alpha = 0` ve `0.5`'te "kargo" ve "iade" sözcüklerinin ikisini de içeren d2 birinci; `0.75`'te iki listede de iyi olan d1 öne geçiyor; `1.0`'da sözcük paylaşmayan ama anlamca en yakın d3 birinci. Hangi `alpha`'nın doğru olduğu sorgularınıza bağlıdır: ürün kodları, adlar ve kısaltmalar gibi tam eşleşmenin önemli olduğu sorgular düşük `alpha`'dan, eş anlamlı ifadelerle sorulan sorular yüksek `alpha`'dan yararlanır.

::: warning Ölçekleme uç değerlere duyarlıdır
`relativeScoreFusion` her listeyi kendi en küçük ve en büyük puanına göre ölçekler. Bu yüzden listedeki en zayıf sonuç her zaman 0 alır; yukarıdaki çıktıda BM25'te 1.2 puan alan d4, `alpha = 0`'da hiç eşleşmeyen d3 ve d5 ile aynı 0 puanı aldı. Ayrıca listeye giren tek bir aşırı yüksek puan, ötekilerin hepsini 0'a yakın sıkıştırır. `alpha` ayarlarken birkaç örnek sorgunun `explain_score` çıktısına bakın ve kararı bir değerlendirme kümesiyle verin.
:::

::: tip Akılda tutun
`alpha` iki aramanın payını belirler: 0 yalnızca anahtar sözcük, 1 yalnızca vektör. Varsayılan 0.75 bir başlangıç noktasıdır; doğru değeri kendi sorgularınızla ölçerek bulun ve istemcide açıkça yazın.
:::

## Ne zaman seçilir, ne zaman seçilmez?

Aşağıdaki ölçütler Weaviate belgelerindeki özelliklerden çıkarılmıştır; bağımsız bir hız karşılaştırması burada verilmiyor.

**Weaviate'ı düşünebileceğiniz durumlar:**

- Verileriniz şemalı nesnelerden oluşuyor ve nesneler arasında ilişkiler (çapraz başvurular) var.
- Anahtar sözcük ve vektör aramasını tek bir ayarla karıştıran, kutudan çıktığı gibi çalışan bir hibrit arama istiyorsunuz.
- Gömme modelini veritabanına bağlayıp vektör üretimini veritabanına bırakmak istiyorsunuz (vektörleştirici modüller).
- Çok sayıda kiracınız var ve kullanılmayan kiracıları diske ya da bulut depoya çekmek (INACTIVE, OFFLOADED) istiyorsunuz.
- Kendi Kubernetes kümenizde çalıştırmak ile yönetilen bulut hizmeti arasında seçim yapabilmek istiyorsunuz.

**Weaviate'ın uygun olmayabileceği durumlar:**

- Sunucu olmadan, uygulamanın içinde çalışan bir kütüphane istiyorsunuz. Gömülü Weaviate deneyseldir; bu ihtiyaç için [Chroma](./chroma) ya da [LanceDB](./lancedb) daha doğrudan bir seçenektir.
- Projenizin lisans politikası yalnızca tamamen açık kaynak bileşenlere izin veriyor ve kullanacağınız özellikler kurumsal klasöre düşüyor. Bunu önce lisans tablosundan doğrulayın.
- Python 3.10 ya da daha eski bir ortamda çalışmanız gerekiyor: `weaviate-client` 4.25.0 Python 3.11 ister.
- Vektörleri ilişkisel verilerle aynı işlemde güncellemeniz gerekiyor; bu durumda [pgvector](./pgvector) daha basit olabilir.

## Güvenlik

::: danger Vektörleştirici modüller metninizi dışarı gönderebilir
Bir koleksiyona harici bir gömme hizmetine bağlanan bir vektörleştirici tanımlarsanız, yazdığınız her nesnenin metni ve her sorgu metni o hizmete gönderilir. Kişisel ya da gizli veri taşıyan koleksiyonlarda hangi vektörleştiricinin kullanıldığını ve metnin nereye gittiğini bilin; gerekirse vektörleri kendi ağınızda çalışan bir modelle üretip `self_provided` kullanın.
:::

::: danger Kiracı kimliğini kullanıcıdan almayın
`with_tenant("...")` çağrısına verilen kiracı adı yalıtımın tek anahtarıdır. Bu adı bir istek parametresinden ya da kullanıcının değiştirebileceği bir alandan doğrudan alırsanız, bir kullanıcı başka bir kiracının adını yazıp onun verisini okuyabilir. Kiracı adını her zaman sunucu tarafında, doğrulanmış oturum bilgisinden üretin. Otomatik kiracı oluşturma açıksa, yanlış bir ad sessizce yeni ve boş bir kiracı da oluşturabilir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Koleksiyon | Collection (eski adıyla class) | Aynı şemayı paylaşan nesnelerin grubu. |
| Nesne | Object | UUID'si, özellikleri ve vektörleri olan kayıt. |
| Özellik | Property | Nesnenin adlandırılmış alanı. |
| Çapraz başvuru | Cross-reference | Bir nesneden başka bir nesneye yönlü bağlantı. |
| Vektörleştirici | Vectorizer | Metni veritabanının içinden bir gömme modeline gönderip vektör üreten modül. |
| İzin listesi | Allow-list | Filtreye uyan nesnelerin kimlik listesi; vektör araması yalnızca bunları sonuca alır. |
| Birleştirme | Fusion | İki aramanın sonuçlarını tek listede toplama yöntemi. |
| En küçük-en büyük ölçekleme | Min-max scaling | Puanları en küçük 0, en büyük 1 olacak şekilde ölçeklemek. |
| Dönmeli nicemleme | Rotational quantization (RQ) | Weaviate'ın vektörleri döndürüp az bitle sakladığı nicemleme yöntemi. |

## Özet

::: tip Özet
- Weaviate, Go ile yazılmış, nesneleri ve vektörleri birlikte saklayan bir vektör veritabanıdır. Kasım 2026'da sunucu 1.41.0, Python istemcisi 4.25.0 sürümündedir.
- Deponun büyük kısmı BSD 3-Clause lisanslıdır; `wl/` klasöründeki Kurumsal Sürüm kodu ticari lisans ister.
- Dağıtım: Weaviate Cloud, Docker, Kubernetes ve deneysel gömülü mod.
- Her nesnenin UUID'si, özellikleri ve bir ya da daha çok adlandırılmış vektörü vardır; çapraz başvurular nesneleri bağlar.
- Ölçüler `cosine` (varsayılan), `dot`, `l2-squared`, `hamming`, `manhattan`; indeksler HNSW (varsayılan), flat, dynamic ve HFresh. Nicemleme varsayılan olarak kapalıdır.
- Filtre aramadan önce bir izin listesiyle uygulanır; 1.34'ten beri varsayılan filtre stratejisi ACORN'dur.
- Hibrit aramada `alpha` 0 (yalnızca BM25) ile 1 (yalnızca vektör) arasındadır, sunucu varsayılanı 0.75'tir; varsayılan birleştirme yöntemi `relativeScoreFusion`'dır.
- Çok kiracılıkta her kiracı kendi parçasındadır ve ACTIVE, INACTIVE ya da OFFLOADED durumunda olabilir.
:::

## Kaynaklar

- [weaviate/weaviate (GitHub)](https://github.com/weaviate/weaviate)
- [weaviate/weaviate README: License](https://github.com/weaviate/weaviate/blob/main/README.md)
- [weaviate/weaviate sürümleri (GitHub)](https://github.com/weaviate/weaviate/releases)
- [Weaviate belgeleri: Data structure](https://docs.weaviate.io/weaviate/concepts/data)
- [Weaviate belgeleri: Distance metrics](https://docs.weaviate.io/weaviate/config-refs/distances)
- [Weaviate belgeleri: Vector indexing](https://docs.weaviate.io/weaviate/concepts/vector-index)
- [Weaviate belgeleri: Vector quantization](https://docs.weaviate.io/weaviate/concepts/vector-quantization)
- [Weaviate belgeleri: Filtering](https://docs.weaviate.io/weaviate/concepts/filtering)
- [Weaviate belgeleri: Hybrid search (kavram)](https://docs.weaviate.io/weaviate/concepts/search/hybrid-search)
- [Weaviate belgeleri: Hybrid search (nasıl yapılır)](https://docs.weaviate.io/weaviate/search/hybrid)
- [Weaviate belgeleri: Multi-tenancy](https://docs.weaviate.io/weaviate/manage-collections/multi-tenancy)
- [Weaviate belgeleri: Vector configuration](https://docs.weaviate.io/weaviate/manage-collections/vector-config)
- [Weaviate belgeleri: Create objects](https://docs.weaviate.io/weaviate/manage-objects/create)
- [Weaviate belgeleri: Python client](https://docs.weaviate.io/weaviate/client-libraries/python)
- [Weaviate belgeleri: Deployment](https://docs.weaviate.io/deploy)
