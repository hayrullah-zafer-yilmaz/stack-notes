---
title: LanceDB veritabanı (LanceDB)
description: "LanceDB: lisansı ve sürümü, gömülü kütüphane ve LanceDB Enterprise, Lance sütunlu biçimi, yerel klasör ve nesne depolama adresleri, tablo ve şema modeli, l2, cosine, dot ve hamming ölçüleri, IVF ve HNSW tabanlı vektör indeksleri, skaler ve tam metin indeksleri, SQL where filtreleri ve ön filtreleme, hibrit arama, tablo sürümleri ve checkout, lancedb ile çalıştırılmış örnek, standart kütüphaneyle sütunlu tablo taklidi, ne zaman seçileceği."
---

# LanceDB veritabanı (LanceDB)

LanceDB, Lance adlı açık kaynak sütunlu dosya biçiminin üzerine kurulmuş, gömülü çalışan bir vektör veritabanıdır. Ayrı bir sunucu kurmazsınız: tablolarınız yerel bir klasörde ya da S3 gibi bir nesne depolamada duran dosyalardır ve uygulamanız onları doğrudan okur. Vektörler, tablonun öteki sütunlarıyla yan yana bir sütun olarak saklanır. Bu sayfada LanceDB'nin veri modelini, indekslerini, filtrelerini ve tablo sürümlerini görecek, gerçek `lancedb` paketiyle bir örnek çalıştıracak ve sütunlu saklamanın neden işe yaradığını standart kütüphaneyle kendiniz göreceksiniz.

::: info Bu konuda
- LanceDB nedir, lisansı ve sürümü
- Gömülü kütüphane ve LanceDB Enterprise
- Lance biçimi: sütunlu saklama ve sürümler
- Veri modeli: tablolar, şema, vektör sütunu
- Uzaklık ölçüleri ve indeks türleri
- SQL filtreleri, ön filtreleme ve hibrit arama
- `lancedb` ile en küçük örnek
- Sütunlu tabloyu standart kütüphaneyle taklit etmek
- LanceDB ne zaman seçilir, ne zaman seçilmez?
:::

## LanceDB nedir?

LanceDB'nin GitHub deposu projeyi "çok modlu yapay zeka için geliştirici dostu, açık kaynak, gömülü bir getirme kütüphanesi" diye tanımlar. Vektör veritabanlarının genel görevi [Vektör veritabanları](./vector-databases) konusundadır; LanceDB bu görevi bir sunucu olarak değil, uygulamanın içinde çalışan bir kütüphane olarak yapar.

- **Geliştiren:** LanceDB ekibi; kod `lancedb` GitHub kuruluşunda geliştirilir.
- **Lisans:** Apache 2.0. Altındaki Lance biçimi de Apache 2.0 lisanslı, ayrı bir açık kaynak projedir.
- **Sürüm:** Kasım 2026'da Python paketi `lancedb` 0.41.0'dır (Ekim 2026). Belgeler Rust paketini de aynı sürüm numarasıyla kurar (`cargo add lancedb@0.41.0`); TypeScript istemcisi de vardır.
- **Çok modlu veri:** "Çok modlu" (**multimodal**), aynı tabloda metin, görüntü, ses gibi farklı türde verilerin ve onların gömme vektörlerinin birlikte tutulması demektir. Çok modlu gömme vektörleri [Çok modlu gömme vektörleri](./multimodal-embeddings) konusundadır.

## Gömülü kütüphane ve LanceDB Enterprise

LanceDB'nin belgeleri (2026) iki biçim tanımlar:

| Biçim | Nedir? | Bağlantı adresi |
| --- | --- | --- |
| LanceDB Embedded | Uygulamanızın içinde çalışan açık kaynak kütüphane | Yerel klasör (`"veri/lancedb"`) ya da nesne depolama (`s3://...`, `gs://...`, `az://...`) |
| LanceDB Enterprise | Dağıtık bir "çok modlu göl evi" (**lakehouse**); kendi bulutunuzda ya da LanceDB'nin işlettiği bir kurulumda | `db://veritabani-adi`, API anahtarı ve bölge ile |

Gömülü kullanımda veritabanı, verdiğiniz adresteki bir klasördür. Her tablo bu klasörün içinde `.lance` uzantılı bir alt klasördür. Adres bir S3 yolu olduğunda da aynı kod çalışır; dosyalar o zaman nesne depolamada durur. Enterprise belgesine göre bu sürümün kalıcı durumu yalnızca nesne depolamaya dayanır; NVMe diskler ve bellek yalnızca önbellek olarak kullanılır.

::: tip Akılda tutun
LanceDB'de "veritabanı" bir klasör, "tablo" o klasördeki bir Lance veri kümesidir. Klasör yerel diskte de, S3'te de olabilir; kod aynı kalır, değişen yalnızca adrestir.
:::

## Lance biçimi: sütunlu saklama ve sürümler

Lance'in kendi sitesi onu "çok modlu yapay zeka için açık kaynak, sütunlu bir biçim" diye tanımlar. İki özelliği LanceDB'nin davranışını belirler.

**Sütunlu saklama.** Satır düzeninde (**row-oriented**) bir satırın bütün alanları diskte yan yana durur. Sütunlu düzende (**columnar**) ise her sütunun değerleri ayrı ayrı, yan yana durur. Bir filtre yalnızca `yil` sütununa bakıyorsa, sütunlu düzende yalnızca o sütun okunur; satırların büyük vektörleri ya da görüntü verileri hiç okunmaz. LanceDB belgeleri Lance'in hem tek tek satırları okumayı (getirme ve eğitim için) hem de sütun taramayı (analiz için) desteklediğini, ayrıca sütunların bağımsız güncellenebildiğini yazar: örneğin bir tabloya yeni bir gömme sütunu eklemek mevcut görüntü ya da metin sütunlarını yeniden yazmayı gerektirmez.

<VecLancedbColumnarDiagram />

**Sürümler.** LanceDB'nin sürüm belgesi kuralı tek cümleyle verir: her yazma bir sürüm oluşturur, böylece okumalar geçmişe dönebilir. Ekleme, güncelleme, silme ve şema değişiklikleri yeni bir sürüm üretir; `optimize()` gibi bakım işlemleri ve indeks güncellemeleri de sürüm numarasını artırır. Okuma işlemleri ve `checkout` ise sürüm oluşturmaz. `checkout(n)` tabloyu n. sürüme götürür, `checkout_latest()` en yeni sürüme döner, `restore` eski bir sürümü yeni bir sürüm olarak geri yükler. Etiketlenmiş (**tag**) sürümler hiç budanmaz; etiketsiz eski sürümler `optimize()` tarafından saklama ayarına göre budanabilir.

<VecLancedbVersionsDiagram />

::: warning Eski sürümler disk kullanır
Her yazma yeni dosyalar ekler ve eski dosyalar eski sürümler için yerinde kalır. Sık sık küçük eklemeler yapan bir uygulama zamanla çok sayıda küçük dosya ve uzun bir sürüm geçmişi biriktirir. Bu hem disk kullanımını hem okuma süresini artırır. `optimize()` çağrısını düzenli bir bakım işi olarak çalıştırın; geri dönmek istediğiniz sürümleri de etiketleyin, yoksa budanabilirler.
:::

## Veri modeli: tablolar ve vektör sütunu

LanceDB'de veriler tablolarda durur. Bir tablonun şeması Apache Arrow tipleriyle tanımlanır; Arrow, bellekte sütunlu veri tutmak için yaygın bir standarttır. Tabloyu bir sözlük listesinden, bir pandas tablosundan ya da bir Arrow tablosundan oluşturabilirsiniz; şema verilerden çıkarılır.

- **Vektör sütunu:** Sabit uzunluklu bir sayı listesi (`fixed_size_list<float>[3]` gibi). Aşağıdaki örnekte bu sütunun adı `vector`'dür; belgelerin hızlı başlangıcındaki gibi başka bir ad (`embedding`) da verebilirsiniz.
- **Öteki sütunlar:** Metin, sayı, tarih, listeler, hatta görüntülerin kendi baytları. Ayrı bir "üst veri" kavramı yoktur: üst veri, tablonun sıradan sütunlarıdır.

Çok kiracılık için LanceDB'de ayrı bir kavram yoktur. İki yaygın tasarım vardır: her kiracıya ayrı bir tablo (ya da ayrı bir klasör) vermek veya tek tabloda bir kiracı sütunu tutup her sorguda o sütuna filtre uygulamak. Birincisi yalıtımı dosya düzeyine indirir; ikincisi tablo sayısını küçük tutar ama yalıtımı filtreye bırakır.

## Uzaklık ölçüleri ve indeksler

LanceDB'nin indeks belgesi (2026) dört ölçü sayar:

| Ölçü | Belgedeki kullanım önerisi |
| --- | --- |
| `l2` | Genel amaçlı, varsayılan |
| `cosine` | Normalleştirilmemiş gömme vektörleri |
| `dot` | Zaten normalleştirilmiş vektörler; en iyi başarım |
| `hamming` | İkili vektörler |

Ölçülerin kendisi [Öklid uzaklığı](./euclidean-distance), [Kosinüs benzerliği](./cosine-similarity) ve [Nokta çarpımı benzerliği](./dot-product-similarity) konularında anlatılır. LanceDB sonuçları `_distance` sütununda bir uzaklık olarak döndürür; küçük sayı daha yakındır.

**Vektör indeksleri** IVF ailesindendir: vektörler kümelere ayrılır, her küme içinde de düz, nicemlenmiş ya da HNSW grafı tabanlı bir arama yapılır. Belgedeki türler IVF_FLAT, IVF_SQ, IVF_PQ, IVF_RQ, IVF_HNSW_FLAT, IVF_HNSW_SQ ve IVF_HNSW_PQ'dür. Belge bunlardan IVF_SQ, IVF_HNSW_FLAT ve IVF_HNSW_PQ'nün yalnızca gömülü kütüphane tarafından kurulduğunu yazar. İndeks algoritmaları [IVF](./ivf), [IVF-PQ](./ivf-pq), [HNSW](./hnsw) ve [Çarpım nicemleme](./product-quantization) konularında anlatılır.

**Skaler indeksler** filtreleri hızlandırır: BTREE (varsayılan), BITMAP ve LABEL_LIST; alt metin araması için FM ve NGram. **Tam metin indeksi** (FTS) BM25 sıralaması kullanır; BM25 [BM25](./bm25) konusundadır.

::: warning Ölçü indeksle birlikte sabitlenir
Belgelere göre uzaklık ölçüsü indeks kurulurken seçilir ve indeksin parçası olur. Sorguda indeksten farklı bir ölçü isterseniz LanceDB indeksi kullanamaz ve tabloyu kaba kuvvetle taramaya geçer. Bu küçük bir tabloda fark edilmez, ama milyonlarca satırda sorgu süresini büyük ölçüde artırır. İndeksi kurarken kullandığınız ölçüyü bir yere yazın ve bütün sorgularda aynısını kullanın.
:::

## Filtreler, ön filtreleme ve hibrit arama

**SQL filtreleri.** LanceDB'de filtre bir SQL ifadesidir ve `where` metoduna metin olarak verilir: `"kategori = 'teknoloji' AND yil >= 2025"`. Belgedeki operatörler arasında karşılaştırmalar (`>`, `>=`, `<`, `<=`, `=`), `AND`, `OR`, `NOT`, `IS NULL`, `IN`, `LIKE`, `CAST` ve `regexp_match` bulunur. Aynı ifadeler güncelleme ve silme işlemlerinde satır seçmek için de kullanılır. Birden çok `where` çağrısı `AND` ile birleşir.

**Ön filtreleme ve son filtreleme.** Belgelere göre varsayılan ön filtrelemedir (**prefiltering**): filtre, aramanın aday seçmesinden önce uygun satırları sınırlar. Son filtrelemede (**postfiltering**) ise filtre adaylar seçildikten sonra uygulanır; bu yüzden `limit` değerinden az, hatta sıfır sonuç dönebilir. Bu farkın neden önemli olduğu [Üst veri filtreleme](./metadata-filtering) ve [Qdrant](./qdrant) sayfasındaki örnekte gösterilir.

**Hibrit arama.** Bir tam metin indeksi kurduktan sonra (`table.create_index("text", config=FTS())`) `table.search(..., query_type="hybrid")` ile vektör ve tam metin aramasını birlikte çalıştırabilirsiniz. Belgelere göre sonuçları birleştiren varsayılan yeniden sıralayıcı RRF'tir; model tabanlı yeniden sıralayıcılar da kullanılabilir ve yeniden sıralama uygulamanızın içinde çalışır. Hibrit aramanın genel fikri [Hibrit arama](./hybrid-search), RRF ise [Karşılıklı sıra birleştirme](./reciprocal-rank-fusion) konusundadır.

## `lancedb` ile en küçük örnek

Aşağıdaki kod `lancedb` 0.41 belgelerindeki bağlantı, tablo oluşturma, filtreli arama ve sürüm örneklerine göre yazılmıştır ve paketin kurulu olmasını gerektirir. Kodu ayrı bir Python 3.12 sanal ortamında `pip install lancedb` ile kurup çalıştırdık; çıktı o çalıştırmadan alınmıştır. Kod, çalıştığı yerde `lance-veri` adlı bir klasör oluşturur. Vektörler 3 boyutlu ve elle yazılmıştır; gerçek gömme modelleri yüzlerce ya da binlerce boyut üretir.

```python
import lancedb

db = lancedb.connect("./lance-veri")
tablo = db.create_table(
    "notlar",
    data=[
        {"id": 1, "vector": [0.9, 0.1, 0.0], "baslik": "Python ile ilk program", "kategori": "teknoloji", "yil": 2024},
        {"id": 2, "vector": [0.8, 0.0, 0.3], "baslik": "Yapay zeka haftalık bülteni", "kategori": "teknoloji", "yil": 2026},
        {"id": 3, "vector": [0.1, 0.9, 0.1], "baslik": "Derbi maçının özeti", "kategori": "spor", "yil": 2026},
        {"id": 4, "vector": [0.0, 0.2, 0.9], "baslik": "Mercimek çorbası tarifi", "kategori": "yemek", "yil": 2025},
    ],
    mode="overwrite",
)
print(tablo.schema)

sonuc = (
    tablo.search([1.0, 0.0, 0.1])
    .distance_type("cosine")
    .where("kategori = 'teknoloji' AND yil >= 2025")
    .select(["id", "baslik", "_distance"])
    .limit(2)
    .to_list()
)
for satir in sonuc:
    print(satir["id"], round(satir["_distance"], 4), satir["baslik"])

tablo.add([{"id": 5, "vector": [0.7, 0.1, 0.4], "baslik": "Gömme vektörleri notu", "kategori": "teknoloji", "yil": 2026}])
print("sürüm:", tablo.version, "satır:", tablo.count_rows())
tablo.checkout(1)
print("sürüm 1'de satır:", tablo.count_rows())
tablo.checkout_latest()
print("fragment:", tablo.stats()["fragment_stats"]["num_fragments"])
tablo.optimize()
print("sürüm:", tablo.version, "fragment:", tablo.stats()["fragment_stats"]["num_fragments"])
```

```text
id: int64
vector: fixed_size_list<item: float>[3]
  child 0, item: float
baslik: string
kategori: string
yil: int64
2 0.0334 Yapay zeka haftalık bülteni
sürüm: 2 satır: 5
sürüm 1'de satır: 4
fragment: 2
sürüm: 4 fragment: 1
```

Kodu adım adım okuyalım:

- `lancedb.connect("./lance-veri")` yerel bir klasörü veritabanı olarak açar; klasör yoksa oluşturulur.
- `create_table` tabloyu sözlük listesinden kurar. Yazdırılan şema, LanceDB'nin tipleri verilerden çıkardığını gösterir: `vector` sütunu 3 elemanlı sabit uzunluklu bir `float` listesi, `yil` 64 bitlik bir tam sayıdır. `mode="overwrite"` aynı adlı tablo varsa onu değiştirir.
- Arama zincirinde `distance_type("cosine")` ölçüyü seçer, `where` SQL filtresini uygular, `select` dönecek sütunları, `limit` sonuç sayısını belirler. Tabloya indeks kurmadık; dört satırlık bir tabloda arama bütün satırlara bakar.
- Sonuç 2 numaralı satır ve 0.0334 uzaklıktır; [Chroma](./chroma) sayfasındaki aynı örnekle birebir aynı. İki sistem de kosinüs uzaklığını `1 - kosinüs benzerliği` olarak verir.
- `add` beşinci satırı ekler ve sürüm 2'ye geçilir. `checkout(1)` tabloyu ilk sürüme döndürür; orada yalnızca 4 satır görünür.
- `checkout_latest()` en yeni sürüme döner. İki yazma iki ayrı veri grubu (**fragment**) oluşturmuştu; `optimize()` bunları tek fragment'ta birleştirdi. Bizim denememizde (`lancedb` 0.41.0) bu bakım işlemi sürümü 2'den 4'e çıkardı, yani tek çağrı iki sürüm oluşturdu.

::: warning Arama sonucuna _distance sütununu ekleyin
`select` ile sütun seçip `_distance` sütununu listeye yazmadığımız ilk denemede, `lancedb` 0.41.0 bir kullanımdan kaldırma uyarısı yazdırdı: şu an `_distance` yine de ekleniyor, ama uyarıya göre bu davranış ileride değişecek. Kodunuz uzaklığı kullanıyorsa `_distance` sütununu `select` listesine açıkça yazın; yoksa bir sürüm güncellemesinden sonra `KeyError` ile karşılaşabilirsiniz.
:::

## Sütunlu tabloyu standart kütüphaneyle taklit etmek

Lance'in iki fikrini, sütunlu saklamayı ve sürümleri, standart kütüphaneyle modelleyelim. Aşağıdaki kodda bir tablo, veri gruplarından oluşur; her `add` çağrısı yeni bir veri grubu (fragment) ekler ve yeni bir sürüm kaydeder. Her veri grubunda sütunlar ayrı dizilerde tutulur. `array` modülü, aynı tipteki sayıları Python listesinden çok daha sıkışık, ardışık bir bellek bloğunda saklar: `"q"` 64 bitlik tam sayı, `"f"` 32 bitlik ondalık sayı demektir. Vektör sütunu, Lance'teki sabit uzunluklu liste gibi, bütün vektörlerin uç uca eklendiği tek bir dizidir.

```python
import math
from array import array


class VeriGrubu:
    def __init__(self, satirlar, boyut):
        self.boyut = boyut
        self.kimlik = array("q", (s["id"] for s in satirlar))
        self.yil = array("q", (s["yil"] for s in satirlar))
        self.kategori = [s["kategori"] for s in satirlar]
        self.vektor = array("f")
        for s in satirlar:
            self.vektor.extend(s["vector"])

    def __len__(self):
        return len(self.kimlik)


class Tablo:
    def __init__(self, boyut):
        self.boyut = boyut
        self.gruplar = []
        self.surumler = []

    def add(self, satirlar):
        self.gruplar.append(VeriGrubu(satirlar, self.boyut))
        self.surumler.append(list(range(len(self.gruplar))))
        return len(self.surumler)

    def ara(self, sorgu, yil_en_az, kategori, k, surum=None):
        gorunen = self.surumler[(surum or len(self.surumler)) - 1]
        okunan = {"yil": 0, "kategori": 0, "vektor": 0}
        adaylar = []
        for sira_no in gorunen:
            grup = self.gruplar[sira_no]
            for i in range(len(grup)):
                okunan["yil"] += 1
                if grup.yil[i] < yil_en_az:
                    continue
                okunan["kategori"] += 1
                if grup.kategori[i] != kategori:
                    continue
                v = grup.vektor[i * self.boyut:(i + 1) * self.boyut]
                okunan["vektor"] += self.boyut
                nokta = sum(a * b for a, b in zip(sorgu, v))
                boy = math.sqrt(sum(a * a for a in sorgu)) * math.sqrt(sum(b * b for b in v))
                adaylar.append((round(1 - nokta / boy, 4), grup.kimlik[i]))
        adaylar.sort()
        return adaylar[:k], okunan


tablo = Tablo(boyut=3)
tablo.add([
    {"id": 1, "vector": [0.9, 0.1, 0.0], "kategori": "teknoloji", "yil": 2024},
    {"id": 2, "vector": [0.8, 0.0, 0.3], "kategori": "teknoloji", "yil": 2026},
    {"id": 3, "vector": [0.1, 0.9, 0.1], "kategori": "spor", "yil": 2026},
    {"id": 4, "vector": [0.0, 0.2, 0.9], "kategori": "yemek", "yil": 2025},
])
tablo.add([{"id": 5, "vector": [0.7, 0.1, 0.4], "kategori": "teknoloji", "yil": 2026}])

sorgu = [1.0, 0.0, 0.1]
print(tablo.ara(sorgu, yil_en_az=2025, kategori="teknoloji", k=2))
print(tablo.ara(sorgu, yil_en_az=2025, kategori="teknoloji", k=2, surum=1))
print("sürümler:", tablo.surumler)
satir_satir = 5 * (1 + 1 + 1 + 3)
print("satır düzeninde okunacak değer:", satir_satir)
```

```text
([(0.0334, 2), (0.0936, 5)], {'yil': 5, 'kategori': 4, 'vektor': 6})
([(0.0334, 2)], {'yil': 4, 'kategori': 3, 'vektor': 3})
sürümler: [[0], [0, 1]]
satır düzeninde okunacak değer: 30
```

Kodu parça parça okuyalım:

- `VeriGrubu` gelen satırları sütunlara ayırır: kimlikler bir dizide, yıllar bir dizide, kategoriler bir listede, bütün vektörler de tek bir `float` dizisinde uç uca. i. satırın vektörü bu dizinin `i × boyut` ile `(i + 1) × boyut` arasındaki dilimidir.
- `Tablo.add` yeni bir veri grubu ekler ve o anda görünen grupların listesini yeni sürüm olarak kaydeder. `surumler` çıktısı bunu gösteriyor: sürüm 1 yalnızca 0. grubu, sürüm 2 hem 0. hem 1. grubu görür. Eski grup hiç değiştirilmedi; bu yüzden eski sürüm hala okunabilir.
- `ara` sütunları sırayla ve yalnızca gerektiğinde okur. Önce `yil` sütununa bakar; koşulu sağlamayan satır için kategoriye ve vektöre hiç dokunmaz. Sonra `kategori` sütununa bakar. Vektör ancak iki koşulu da geçen satırlar için okunur.
- `okunan` sözlüğü kaç değer okunduğunu sayar. En yeni sürümde 5 yıl, 4 kategori ve 2 satırın 3'er boyutlu vektörü, yani 6 sayı okundu: toplam 15 değer. Satır düzeninde her satırın dört alanının (kimlik, yıl, kategori ve 3 sayılık vektör) tamamı okunurdu: `5 × 6 = 30` değer.
- `surum=1` ile yapılan arama yalnızca ilk veri grubunu gördü ve 5 numaralı satırı bulmadı; gerçek LanceDB'deki `checkout(1)` ile aynı davranış.

Bu örnekte fark küçük, çünkü vektörler 3 boyutlu. Gerçek bir gömme vektörü 768 ya da 1536 boyutlu olabilir ve tablo görüntü baytları gibi büyük sütunlar da taşıyabilir. O zaman bir filtrenin bu büyük sütunları hiç okumaması, okunan veri miktarını çok büyük oranda azaltır. Vektör saklamanın genel sorunları [Vektör saklama](./vector-storage) konusundadır.

::: tip Akılda tutun
Sütunlu bir biçimde filtre yalnızca ihtiyaç duyduğu sütunları okur; büyük vektörler yalnızca filtreyi geçen satırlar için okunur. Lance her yazmada yeni dosyalar ekleyip eskilerini yerinde bıraktığı için, eski sürümler `checkout` ile okunabilir.
:::

## Ne zaman seçilir, ne zaman seçilmez?

Aşağıdaki ölçütler LanceDB ve Lance belgelerinden çıkarılmıştır; bağımsız bir hız karşılaştırması burada verilmiyor.

**LanceDB'yi düşünebileceğiniz durumlar:**

- Sunucu işletmeden, uygulamanın içinde çalışan bir vektör araması istiyorsunuz ve verinin bir dosya klasöründe ya da doğrudan S3 gibi bir nesne depolamada durması işinize geliyor.
- Vektörlerin yanında görüntü, ses ya da uzun metin gibi büyük sütunlar tutuyorsunuz; aynı tabloyu hem arama hem analiz hem de model eğitimi için okumak istiyorsunuz.
- Veri kümenizin geçmiş sürümlerine dönebilmek (deneyleri yeniden üretmek, hatalı bir yüklemeyi geri almak) önemli.
- Filtreleri SQL ile yazmak ve pandas ya da Arrow ile çalışan bir veri işleme akışına doğrudan bağlanmak istiyorsunuz.

**LanceDB'nin uygun olmayabileceği durumlar:**

- Birçok istemcinin ağ üzerinden aynı anda yazdığı, kimlik doğrulamalı, merkezi bir arama hizmeti gerekiyor. Gömülü kütüphanede erişim denetimi, dosyaların durduğu disk ya da nesne depolamanın izinleriyle sınırlıdır; dağıtık hizmet ihtiyacı için Enterprise sürüm ya da [Qdrant](./qdrant), [Milvus](./milvus), [Weaviate](./weaviate) gibi sunucu tabanlı sistemler düşünülür.
- Çok sık, çok küçük yazmalar yapıyorsunuz ve düzenli bakım (`optimize()`) çalıştırmak istemiyorsunuz; her yazma yeni bir sürüm ve yeni dosyalar oluşturur.
- Kiracı yalıtımını veritabanının kendisinin sağlamasını istiyorsunuz; LanceDB'de bunu tablo düzeninizle ya da filtrelerle kendiniz kurarsınız.
- Vektörlerinizi bir ilişkisel veritabanındaki kayıtlarla aynı işlemde güncellemeniz gerekiyor; bu durumda [pgvector](./pgvector) daha basit olabilir.

## Güvenlik

::: danger Filtre ifadesine kullanıcı girdisini yapıştırmayın
`where` bir SQL ifadesi aldığı için, kullanıcının yazdığı bir değeri f-string ile ifadeye eklemek SQL enjeksiyonuna benzer bir açık doğurur: `teknoloji' OR '1'='1` gibi bir değer filtreyi anlamsız hale getirir ve tablonun tamamını döndürebilir. Aynı ifadeler silme ve güncellemede de kullanıldığı için zarar yalnızca okumayla sınırlı kalmayabilir. Kullanıcı girdisini izin verilen değerler listesiyle karşılaştırın, sayıları önce `int` ile çevirin ve metin değerlerinde tek tırnakları güvenli biçimde kaçırın.
:::

::: danger Tablolar sıradan dosyalardır
Gömülü LanceDB'de verinin korunması tamamen dosyaların durduğu yerin izinlerine bağlıdır. Klasörü okuyabilen herkes tabloyu açıp bütün satırları ve vektörleri okuyabilir; S3'teki bir klasörün yanlış ayarlanmış bir erişim politikası bütün veritabanını dışarı açar. Ayrıca silinen satırlar eski sürümlerde durmaya devam eder: kişisel bir veriyi gerçekten silmeniz gerekiyorsa, silme işleminden sonra eski sürümleri budamanız gerekir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Sütunlu biçim | Columnar format | Her sütunun değerlerini ayrı ve ardışık saklayan dosya biçimi. |
| Satır düzeni | Row-oriented layout | Bir satırın bütün alanlarını yan yana saklayan düzen. |
| Veri grubu | Fragment | Lance tablosunda bir yazmanın oluşturduğu veri dosyaları grubu. |
| Sürüm | Version | Her yazmadan sonra tablonun o anki görünümü. |
| Etiket | Tag | Bir sürüme verilen, onu budanmaktan koruyan ad. |
| Ön filtreleme | Prefiltering | Filtrenin aday seçiminden önce uygulanması. |
| Son filtreleme | Postfiltering | Filtrenin adaylar seçildikten sonra uygulanması. |
| Göl evi | Lakehouse | Nesne depolamadaki dosyalar üzerine kurulan, analiz ve sorgu yapan veri platformu. |
| Çok modlu | Multimodal | Metin, görüntü, ses gibi farklı veri türlerini birlikte işleyen. |

## Özet

::: tip Özet
- LanceDB, Apache 2.0 lisanslı, gömülü çalışan bir vektör veritabanıdır; Kasım 2026'da Python paketi `lancedb` 0.41.0 sürümündedir. Dağıtık ihtiyaçlar için LanceDB Enterprise vardır.
- Tablolar Lance biçiminde dosyalardır; veritabanı yerel bir klasör ya da `s3://`, `gs://`, `az://` adresindeki bir nesne depolama yoludur.
- Lance sütunludur: filtreler yalnızca gereken sütunları okur, büyük vektörler yalnızca filtreyi geçen satırlar için okunur.
- Her yazma yeni bir sürüm oluşturur; `checkout` ile eski sürümler okunur, `optimize()` küçük dosyaları birleştirir ve eski sürümleri budayabilir.
- Ölçüler `l2` (varsayılan), `cosine`, `dot` ve `hamming`'dir; ölçü indeksle birlikte sabitlenir. Vektör indeksleri IVF ailesindendir (IVF_PQ, IVF_HNSW_SQ ...).
- Filtreler SQL ifadeleridir ve varsayılan olarak aramadan önce uygulanır; hibrit arama bir FTS indeksi ve varsayılan olarak RRF ile yapılır.
- Çok kiracılık için ayrı bir kavram yoktur; tablo düzeni ya da filtrelerle kendiniz kurarsınız.
:::

## Kaynaklar

- [lancedb/lancedb (GitHub)](https://github.com/lancedb/lancedb)
- [LanceDB belgeleri: ana sayfa](https://docs.lancedb.com/)
- [LanceDB belgeleri: Quickstart](https://docs.lancedb.com/quickstart)
- [LanceDB belgeleri: Indexing](https://docs.lancedb.com/indexing)
- [LanceDB belgeleri: Filtering](https://docs.lancedb.com/search/filtering)
- [LanceDB belgeleri: Hybrid search](https://docs.lancedb.com/search/hybrid-search)
- [LanceDB belgeleri: Versioning](https://docs.lancedb.com/tables/versioning)
- [LanceDB belgeleri: Lance format](https://docs.lancedb.com/lance)
- [Lance (lance.org)](https://lance.org/)
