---
title: pgvector eklentisi (pgvector)
description: "PostgreSQL'e vektör araması ekleyen pgvector: vector, halfvec, bit ve sparsevec tipleri, <->, <=> ve <#> operatörleri, HNSW ve IVFFlat indeksleri, filtreli sorgular ve yinelemeli tarama, yarım duyarlık ve ikili nicemleme, tam metin aramayla hibrit arama, ne zaman seçileceği, sqlite3 ile operatör taklidi."
---

# pgvector eklentisi (pgvector)

pgvector, PostgreSQL'e vektör tipi, uzaklık operatörleri ve vektör indeksleri ekleyen bir eklentidir. Gömme vektörlerinizi ayrı bir sistemde değil, zaten kullandığınız tablolarda, satırın öteki sütunlarının yanında tutarsınız. Bu sayfada pgvector'ün veri modelini, operatörlerini ve indekslerini göreceksiniz. Operatörlerin ne yaptığını standart kütüphanedeki `sqlite3` ile taklit edip kendiniz çalıştıracaksınız.

::: info Bu konuda
- pgvector nedir, lisansı ve sürümü
- Vektör sütunu: `vector`, `halfvec`, `bit` ve `sparsevec`
- Uzaklık operatörleri: `<->`, `<=>`, `<#>` ve ötekiler
- Operatörleri `sqlite3` ile taklit etmek
- HNSW ve IVFFlat indeksleri
- Filtreli sorgular ve yinelemeli tarama
- Yarım duyarlık, ikili nicemleme ve hibrit arama
- pgvector ne zaman seçilir?
:::

## pgvector nedir?

PostgreSQL'de bir eklenti (**extension**), veritabanına yeni tipler, fonksiyonlar ve indeks yöntemleri ekleyen bir pakettir. pgvector böyle bir eklentidir: kurduktan sonra bir tabloya `vector(3)` tipinde bir sütun ekleyebilir ve satırları bir sorgu vektörüne olan uzaklıklarına göre sıralayabilirsiniz.

Bunun pratik sonucu şudur: vektörler ayrı bir [vektör veritabanında](./vector-databases) değil, sıradan bir tablonun içindedir. Bir ürünün adı, fiyatı, stok durumu ve gömme vektörü aynı satırdadır. Bu yüzden vektör araması, `WHERE` koşulları, `JOIN`, işlemler (**transactions**) ve yedekler, PostgreSQL'in zaten bildiğiniz kurallarıyla birlikte çalışır.

Bu sayfadaki bilgiler pgvector'ün GitHub deposundaki belgelerden ve değişiklik kaydından (Kasım 2026) alınmıştır:

- **Sürüm:** Son yayımlanmış sürüm 0.8.7'dir (1 Ekim 2026).
- **PostgreSQL desteği:** Kaynaktan kurulum için PostgreSQL 13 ve üstü gerekir.
- **Lisans:** PostgreSQL License. Bu, BSD tarzı, serbest (**permissive**) bir lisanstır.

Bazı önemli özellikler belli sürümlerde geldi: HNSW indeksi 0.5.0'da (Ağustos 2023), `halfvec` ve `sparsevec` tipleri ile `bit` tipinin indekslenmesi 0.7.0'da (Nisan 2024), yinelemeli indeks taraması 0.8.0'da (Ekim 2024). Kullandığınız sürüm eskiyse bu özelliklerden bazıları olmayabilir.

## Vektör sütunu ve tipler

pgvector dört tip ekler. Hepsinde parantez içindeki sayı, sütundaki vektörlerin boyut (**dimension**) sayısıdır.

| Tip | Her değer | En çok boyut | İndekslenebilen en çok boyut |
| --- | --- | --- | --- |
| `vector(n)` | 4 baytlık kayan noktalı sayı (tek duyarlık) | 16.000 | 2.000 |
| `halfvec(n)` | 2 baytlık kayan noktalı sayı (yarım duyarlık) | 16.000 | 4.000 |
| `bit(n)` | 1 bit | | 64.000 |
| `sparsevec(n)` | yalnızca sıfır olmayan değerler | 16.000 sıfır olmayan değer | 1.000 sıfır olmayan değer (HNSW) |

Değerleri metin olarak yazarsınız. Yoğun (**dense**) bir vektör köşeli parantezle yazılır: `'[1,2,3]'`. Seyrek (**sparse**) bir vektörde yalnızca sıfır olmayan değerler, konumlarıyla birlikte yazılır: `'{1:1,3:2,5:3}/5'`, "5 boyutlu bir vektör; 1. konumda 1, 3. konumda 2, 5. konumda 3 var, gerisi sıfır" demektir. Konumlar 1'den başlar. Seyrek vektörlerin nereden geldiği [Seyrek gömme vektörleri](./sparse-embeddings) konusunda anlatılır.

Tablodaki "indekslenebilen en çok boyut" sütunu önemlidir. `vector` tipinde 16.000 boyutlu bir vektör saklayabilirsiniz, ama HNSW ya da IVFFlat indeksi en çok 2.000 boyuta kadar kurulabilir. Gömme modeliniz 3.072 boyutlu vektörler üretiyorsa ve indeks istiyorsanız, `halfvec` kullanmanız gerekir. Bunu aşağıda göreceksiniz.

::: warning Boyut sayısı sütunun bir parçasıdır
`vector(3)` olarak tanımlanmış bir sütuna 4 boyutlu bir vektör yazamazsınız ve farklı boyutlu iki vektör arasında uzaklık hesaplanamaz. Gömme modelinizi değiştirirseniz (örneğin 768 boyuttan 1.024 boyuta geçerseniz), eski sütunu yeni boyutla değiştirmeniz ve bütün satırların vektörlerini yeniden üretmeniz gerekir. Eski ve yeni modelin vektörlerini aynı sütunda karıştırmayın; boyutları aynı olsa bile aynı uzaya ait değillerdir. Bu konu [Gömme vektörü kayması](./embedding-drift) sayfasında anlatılır.
:::

## Uzaklık operatörleri

pgvector, iki vektör arasındaki uzaklığı veren altı operatör ekler. Hepsinde **küçük sayı daha yakın** demektir. Böylece `ORDER BY uzaklık LIMIT k` her zaman en yakın `k` satırı verir.

| Operatör | Ölçü | Ayrıntılı anlatım |
| --- | --- | --- |
| `<->` | L2, yani Öklid uzaklığı (**Euclidean distance**) | [Öklid uzaklığı](./euclidean-distance) |
| `<#>` | Negatif iç çarpım (**negative inner product**) | [Nokta çarpımı benzerliği](./dot-product-similarity) |
| `<=>` | Kosinüs uzaklığı (**cosine distance**) | [Kosinüs benzerliği](./cosine-similarity) |
| `<+>` | L1 uzaklığı (**taxicab distance**) | [Manhattan uzaklığı](./manhattan-distance) |
| `<~>` | Hamming uzaklığı, `bit` vektörleri için | |
| `<%>` | Jaccard uzaklığı, `bit` vektörleri için | |

İki operatörün işareti kafa karıştırabilir:

- **`<#>` neden negatif?** İç çarpımda (nokta çarpımında) büyük sayı daha benzer demektir. Ama PostgreSQL'in indeks taramaları yalnızca artan sırada (küçükten büyüğe) çalışır. pgvector bu yüzden iç çarpımın eksi işaretlisini döndürür: en büyük iç çarpım en küçük `<#>` değeri olur. Gerçek iç çarpımı görmek için sonucu `-1` ile çarparsınız.
- **`<=>` benzerlik değil, uzaklıktır.** Kosinüs benzerliği 1'e yaklaştıkça vektörler aynı yöne bakar. `<=>` ise `1 - kosinüs benzerliği` değerini verir, yani aynı yöndeki iki vektör için 0'a yakındır. Benzerliği görmek için `1 - (a <=> b)` yazarsınız.

Üç operatör aynı veride farklı sonuç verebilir. Aşağıdaki şekilde bir sorgu vektörü `q`, ona yakın kısa bir `a` vektörü ve yönü biraz farklı ama çok daha uzun bir `b` vektörü var.

<VecPgvectorOperatorsDiagram />

`<->` ve `<=>` için kazanan `a`'dır: `a`'nın ucu `q`'nun ucuna yakındır ve yönleri neredeyse aynıdır. `<#>` için kazanan `b`'dir, çünkü iç çarpım vektörün uzunluğunu da hesaba katar ve `b` çok uzundur. Vektörleriniz normalleştirilmişse, yani hepsinin uzunluğu 1 ise, bu fark ortadan kalkar ve üç ölçü aynı sıralamayı verir. Normalleştirme [Vektör normalleştirme](./vector-normalization) konusunda anlatılır.

::: tip Akılda tutun
pgvector'ün bütün operatörlerinde küçük sayı daha yakındır. `<#>` iç çarpımın eksi işaretlisidir, `<=>` ise `1 - kosinüs benzerliği`dir. Gömme modelinizin önerdiği ölçüyü seçin.
:::

## Operatörleri sqlite3 ile taklit etmek

pgvector'ü çalıştırmak için bir PostgreSQL sunucusu gerekir. Fikri anlamak için ise standart kütüphanedeki `sqlite3` yeter. `sqlite3`, Python'la gelen küçük, dosya tabanlı bir SQL veritabanıdır; `":memory:"` adıyla açtığınızda hiçbir dosya yazmadan bellekte çalışır.

`create_function` ile SQL içinden çağrılabilen kendi fonksiyonlarınızı tanımlayabilirsiniz. Aşağıdaki kod pgvector'ün üç operatörünü birer SQL fonksiyonu olarak yazıyor. Vektörleri pgvector'deki gibi `'[0.9, 0.1, 0.0]'` biçiminde metin olarak saklıyor ve `json.loads` ile listeye çeviriyor. Vektörler elle seçilmiş 3 boyutlu sayılardır: ilk eksen kabaca "hayvanlarla ilgili", ikincisi "teknolojiyle ilgili", üçüncüsü "alışverişle ilgili" anlamı taşısın. Gerçek gömme modelleri veriden öğrenilmiş yüzlerce ya da binlerce boyut üretir ve eksenlerin böyle okunabilir adları yoktur.

```python
import json
import math
import sqlite3


def vektor_oku(metin):
    return json.loads(metin)


def l2_uzaklik(a_metin, b_metin):
    a, b = vektor_oku(a_metin), vektor_oku(b_metin)
    if len(a) != len(b):
        raise ValueError(f"farklı boyutlar: {len(a)} ve {len(b)}")
    return math.sqrt(sum((x - y) ** 2 for x, y in zip(a, b)))


def negatif_ic_carpim(a_metin, b_metin):
    a, b = vektor_oku(a_metin), vektor_oku(b_metin)
    return -sum(x * y for x, y in zip(a, b))


def kosinus_uzakligi(a_metin, b_metin):
    a, b = vektor_oku(a_metin), vektor_oku(b_metin)
    nokta = sum(x * y for x, y in zip(a, b))
    boy_a = math.sqrt(sum(x * x for x in a))
    boy_b = math.sqrt(sum(y * y for y in b))
    return 1 - nokta / (boy_a * boy_b)


baglanti = sqlite3.connect(":memory:")
baglanti.create_function("l2", 2, l2_uzaklik, deterministic=True)
baglanti.create_function("ic_carpim", 2, negatif_ic_carpim, deterministic=True)
baglanti.create_function("kosinus", 2, kosinus_uzakligi, deterministic=True)

baglanti.execute("CREATE TABLE belgeler (id INTEGER PRIMARY KEY, baslik TEXT, kategori TEXT, gomme TEXT)")
baglanti.executemany(
    "INSERT INTO belgeler (baslik, kategori, gomme) VALUES (?, ?, ?)",
    [
        ("Kedi bakımı", "hayvan", "[0.9, 0.1, 0.0]"),
        ("Köpek eğitimi", "hayvan", "[0.8, 0.3, 0.1]"),
        ("Kedi maması fiyatları", "alisveris", "[0.7, 0.1, 0.6]"),
        ("Laptop incelemesi", "teknoloji", "[0.0, 0.9, 0.4]"),
        ("Telefon kılıfı", "alisveris", "[0.1, 0.6, 0.8]"),
        ("Hayvanlar ansiklopedisi", "hayvan", "[2.0, 1.5, 1.0]"),
    ],
)

sorgu = "[1.0, 0.2, 0.1]"
for ad, fonksiyon in (("<->", "l2"), ("<#>", "ic_carpim"), ("<=>", "kosinus")):
    satirlar = baglanti.execute(
        f"SELECT baslik, {fonksiyon}(gomme, ?) AS d FROM belgeler ORDER BY d LIMIT 3",
        (sorgu,),
    ).fetchall()
    print(ad, [(baslik, round(d, 3)) for baslik, d in satirlar])
```

```text
<-> [('Kedi bakımı', 0.173), ('Köpek eğitimi', 0.224), ('Kedi maması fiyatları', 0.592)]
<#> [('Hayvanlar ansiklopedisi', -2.4), ('Kedi bakımı', -0.92), ('Köpek eğitimi', -0.87)]
<=> [('Kedi bakımı', 0.009), ('Köpek eğitimi', 0.013), ('Hayvanlar ansiklopedisi', 0.13)]
```

Kodu parça parça okuyalım:

- `create_function("l2", 2, l2_uzaklik, deterministic=True)` SQL'e iki argüman alan `l2` adlı bir fonksiyon ekler. `deterministic=True`, aynı girdinin hep aynı sonucu verdiğini söyler ve SQLite'ın buna göre ek iyileştirmeler yapmasına izin verir. pgvector'de bu işi `<->` operatörü yapar; burada operatör yerine fonksiyon adı kullanıyoruz.
- Sorgu vektörü SQL metnine yapıştırılmıyor, `?` yer tutucusuyla parametre olarak veriliyor. Bunun neden önemli olduğunu aşağıdaki güvenlik kutusunda göreceksiniz.
- "Kedi bakımı" ile sorgu arasındaki L2 uzaklığını elle hesaplayalım. Farklar `1.0 - 0.9 = 0.1`, `0.2 - 0.1 = 0.1` ve `0.1 - 0.0 = 0.1`. Karelerinin toplamı `0.01 + 0.01 + 0.01 = 0.03`, karekökü yaklaşık `0.173`. Çıktıdaki sayı budur.
- `<#>` satırında "Hayvanlar ansiklopedisi" birinci geldi. Bu vektörün sorguyla iç çarpımı `1.0 × 2.0 + 0.2 × 1.5 + 0.1 × 1.0 = 2.4`'tür ve eksi işaretiyle `-2.4` en küçük değerdir. Vektör uzun olduğu için kazandı; yönü sorgudan biraz farklı olduğu için `<=>` sıralamasında ancak üçüncü, `<->` sıralamasında ise ilk üçte bile yok.

Şekilde gördüğünüz durum burada sayılarla tekrar etti. Hangi operatörü seçeceğiniz, gömme modelinizin hangi ölçüyle eğitildiğine bağlıdır.

## pgvector'ün kendi SQL'i

Aşağıdaki SQL, pgvector 0.8.x belgelerindeki hızlı başlangıç örneğidir ve bir PostgreSQL sunucusunda eklentinin kurulu olmasını gerektirir. Burada çalıştırılmadı; bu yüzden çıktı gösterilmiyor.

```sql
CREATE EXTENSION vector;

CREATE TABLE items (id bigserial PRIMARY KEY, embedding vector(3));

INSERT INTO items (embedding) VALUES ('[1,2,3]'), ('[4,5,6]');

SELECT * FROM items ORDER BY embedding <-> '[3,1,2]' LIMIT 5;

SELECT embedding <-> '[3,1,2]' AS distance FROM items;
SELECT (embedding <#> '[3,1,2]') * -1 AS inner_product FROM items;
SELECT 1 - (embedding <=> '[3,1,2]') AS cosine_similarity FROM items;
```

- `CREATE EXTENSION vector` eklentiyi o veritabanında etkinleştirir. Eklentinin sunucuya önceden kurulmuş olması gerekir.
- `vector(3)` 3 boyutlu vektör sütunudur.
- `ORDER BY embedding <-> '[3,1,2]' LIMIT 5` satırları sorgu vektörüne L2 uzaklığına göre sıralar ve en yakın 5 satırı alır. Bu, k en yakın komşu (**k-nearest neighbors**, kNN) sorgusunun SQL hali.
- Son üç satır, yukarıda anlatılan dönüşümleri gösterir: uzaklığın kendisi, iç çarpımı geri almak için `-1` ile çarpmak ve kosinüs benzerliği için `1 -` yazmak.

## İndeksler: HNSW ve IVFFlat

İndeks yoksa PostgreSQL her sorguda bütün satırların uzaklığını hesaplar ve sıralar. Bu kesin en yakın komşu araması (**exact nearest neighbor search**) demektir: sonuç her zaman doğrudur ama satır sayısıyla birlikte yavaşlar. Ayrıntısı [Kesin en yakın komşu araması](./exact-nearest-neighbor-search) konusundadır.

pgvector iki yaklaşık en yakın komşu (**approximate nearest neighbor**, ANN) indeksi sunar. Yaklaşık indeks, bütün satırlara bakmadan hızla iyi adaylar bulur; karşılığında bazen gerçek en yakın komşulardan birini kaçırabilir. Kaçırılan komşu oranını ölçen duyarlık (**recall**) kavramı [İndeks duyarlılığı](./index-recall) konusunda anlatılır.

```sql
CREATE INDEX ON items USING hnsw (embedding vector_l2_ops);
CREATE INDEX ON items USING hnsw (embedding vector_l2_ops) WITH (m = 16, ef_construction = 64);
SET hnsw.ef_search = 100;

CREATE INDEX ON items USING ivfflat (embedding vector_l2_ops) WITH (lists = 100);
```

Bu SQL de pgvector belgelerinden alınmıştır ve burada çalıştırılmadı.

- **HNSW** (0.5.0'dan beri) katmanlı bir komşuluk grafiği kurar. `m` her düğümün bağlantı sayısını (varsayılan 16), `ef_construction` kurarken incelenen aday sayısını (varsayılan 64) belirler. Sorgu sırasında `hnsw.ef_search` (varsayılan 40) kaç adayın inceleneceğini söyler; büyüttükçe duyarlık artar, sorgu yavaşlar. Belgelere göre HNSW, IVFFlat'ten daha iyi bir hız ve duyarlık dengesi verir, ama daha yavaş kurulur ve daha çok bellek kullanır. Eğitim adımı gerekmez, bu yüzden boş tabloya da kurulabilir. Belgelere göre indeks, graf `maintenance_work_mem` ayarına sığdığında çok daha hızlı kurulur; ama bu ayarı sunucunun belleğini tüketecek kadar büyütmemeniz gerekir. Algoritmanın kendisi [HNSW](./hnsw) konusunda anlatılır.
- **IVFFlat** vektörleri `lists` kadar kümeye ayırır ve sorguda yalnızca en yakın birkaç kümeye bakar. Kaç kümeye bakılacağını `ivfflat.probes` (varsayılan 1) belirler. Belgelerin önerdiği başlangıç değerleri: 1 milyon satıra kadar `lists` için satır sayısı / 1.000, daha büyük tablolarda satır sayısının karekökü; `probes` için `lists` değerinin karekökü. Kümeler mevcut verilerden çıkarıldığı için indeksi tablo dolduktan sonra kurmanız gerekir. Algoritma [IVF](./ivf) konusunda anlatılır.

İndeks kurarken bir operatör sınıfı (**operator class**) seçersiniz: `vector_l2_ops` (`<->` için), `vector_ip_ops` (`<#>` için), `vector_cosine_ops` (`<=>` için), `vector_l1_ops` (`<+>` için) ve `halfvec`, `bit`, `sparsevec` tiplerinin karşılıkları.

::: warning İndeks yalnızca kendi operatörüne hizmet eder
`vector_l2_ops` ile kurulmuş bir indeks yalnızca `<->` ile sıralanan sorgularda kullanılabilir. Sorgunuz `ORDER BY embedding <=> ...` diyorsa PostgreSQL o indeksi kullanamaz ve bütün tabloyu tarar; sorgu yine doğru sonuç verir, yalnızca yavaştır. Hangi ölçüyle sorgulayacaksanız indeksi o ölçünün operatör sınıfıyla kurun. Sorgunun indeksi kullanıp kullanmadığını `EXPLAIN` ile kontrol edebilirsiniz.
:::

::: warning IVFFlat indeksini boş tabloya kurmayın
IVFFlat kümelerini indeksin kurulduğu andaki verilerden çıkarır. Tablo boşken ya da çok az satır varken kurulan indeksin kümeleri gerçek veriyi temsil etmez ve duyarlık düşük kalır. Önce verileri yükleyin, sonra indeksi kurun. Verilerin dağılımı zamanla çok değişirse indeksi yeniden kurmayı düşünün.
:::

## Filtreli sorgular ve yinelemeli tarama

Gerçek sorguların çoğunda bir koşul vardır: "yalnızca alışveriş kategorisindeki belgeler arasında, sorguya en yakın 10 belge". SQL'de bu doğal biçimde yazılır:

```sql
SELECT * FROM items WHERE category_id = 123 ORDER BY embedding <-> '[3,1,2]' LIMIT 5;
```

İndeks yoksa bu sorgu kesindir: PostgreSQL önce koşula uyan satırları bulur, sonra onları sıralar. Yaklaşık bir indeks varsa durum değişir. pgvector belgelerine göre yaklaşık indekslerde filtre, indeks taramasından **sonra** uygulanır. HNSW varsayılan olarak `hnsw.ef_search = 40` aday getirir; satırların yalnızca %10'u koşula uyuyorsa, bu 40 adaydan ortalama 4'ü kalır. `LIMIT 10` istemiş olsanız bile 4 satır alırsınız. Üst veri filtrelemenin genel sorunları [Üst veri filtreleme](./metadata-filtering) konusunda anlatılır.

<VecPgvectorFilterDiagram />

pgvector 0.8.0 bunun için yinelemeli indeks taramasını (**iterative index scan**) ekledi. `SET hnsw.iterative_scan = strict_order;` (ya da `relaxed_order`) dediğinizde indeks, yeterli satır bulunamadığında taramayı sürdürür ve daha çok aday getirir. IVFFlat için karşılığı `ivfflat.iterative_scan` ayarıdır. `strict_order` sonuçları kesin uzaklık sırasıyla verir; `relaxed_order` sırada küçük kaymalara izin verir.

Aşağıdaki kod önceki bloğun devamıdır ve aynı `baglanti` ile `sorgu` değişkenlerini kullanır. Önce kesin filtreli sorguyu çalıştırıyor. Sonra yaklaşık bir indeksin davranışını kaba bir biçimde taklit ediyor: "indeks" filtreye bakmadan yalnızca en yakın `ef_arama` adayı getiriyor, filtre sonra uygulanıyor. Son olarak yinelemeli taramayı, aday sayısını her turda artırarak taklit ediyor.

```python
k = 2
kesin = baglanti.execute(
    "SELECT baslik FROM belgeler WHERE kategori = ? ORDER BY l2(gomme, ?) LIMIT ?",
    ("alisveris", sorgu, k),
).fetchall()
print("kesin arama:", [b for (b,) in kesin])


def indeks_taramasi(ef_arama):
    return baglanti.execute(
        "SELECT baslik, kategori FROM belgeler ORDER BY l2(gomme, ?) LIMIT ?",
        (sorgu, ef_arama),
    ).fetchall()


adaylar = indeks_taramasi(ef_arama=3)
sonuc = [b for b, kategori in adaylar if kategori == "alisveris"][:k]
print("önce indeks, sonra filtre:", sonuc)

ef_arama = 3
while True:
    adaylar = indeks_taramasi(ef_arama)
    sonuc = [b for b, kategori in adaylar if kategori == "alisveris"][:k]
    if len(sonuc) == k or len(adaylar) < ef_arama:
        break
    ef_arama += 3
print(f"yinelemeli tarama ({ef_arama} aday):", sonuc)
```

```text
kesin arama: ['Kedi maması fiyatları', 'Telefon kılıfı']
önce indeks, sonra filtre: ['Kedi maması fiyatları']
yinelemeli tarama (6 aday): ['Kedi maması fiyatları', 'Telefon kılıfı']
```

Üç satırı karşılaştırın:

- **Kesin arama** iki alışveriş belgesini de buldu, çünkü önce filtreledi, sonra sıraladı.
- **Önce indeks, sonra filtre** yalnızca bir belge döndürdü. Sorguya en yakın 3 belge "Kedi bakımı", "Köpek eğitimi" ve "Kedi maması fiyatları"ydı; bunlardan yalnızca biri alışveriş kategorisindeydi. 2 satır istediniz, 1 satır aldınız ve hiçbir hata mesajı görmediniz.
- **Yinelemeli tarama** aday sayısını 3'ten 6'ya çıkardı ve ikinci belgeyi de buldu.

Gerçek HNSW taraması bu taklitten çok daha akıllıdır; grafikte kaldığı yerden devam eder ve her turda baştan başlamaz. Ama sorun ve çözüm aynıdır.

pgvector belgeleri iki yol daha önerir. Filtre az sayıda farklı değer alıyorsa kısmi indeks (**partial index**) kurabilirsiniz; bu indeks yalnızca koşula uyan satırları içerir:

```sql
CREATE INDEX ON items USING hnsw (embedding vector_l2_ops) WHERE (category_id = 123);
```

Filtre çok sayıda farklı değer alıyorsa (örneğin binlerce müşteri kimliği), tabloyu o sütuna göre bölümlemek (**partitioning**) önerilir.

::: warning Yaklaşık indeksle filtreli sorgu sessizce az satır döndürebilir
`LIMIT 10` yazmak 10 satır alacağınızı garanti etmez. Seçici bir filtre (satırların küçük bir kısmına uyan bir koşul) ile yaklaşık indeks birleşince, pgvector'ün eski sürümlerinde ve yinelemeli tarama kapalıyken daha az satır dönebilir. 0.8.0 ve üstünde `hnsw.iterative_scan` ayarını açın; seçici ve sık kullanılan filtreler için kısmi indeks ya da bölümleme düşünün; dönen satır sayısını izleyin.
:::

::: tip Akılda tutun
pgvector'de filtre, yaklaşık indeks taramasından sonra uygulanır. Seçici filtrelerde yinelemeli taramayı açın ya da filtreye özel bir kısmi indeks kurun.
:::

## Yarım duyarlık ve ikili nicemleme

Vektörlerin bellekte ve diskte kapladığı yer, büyük tablolarda asıl maliyettir. 1.536 boyutlu bir `vector`, yalnızca değerleri için 1.536 × 4 = 6.144 bayt tutar. pgvector bu boyutu küçültmek için iki yol sunar. İkisi de bir ifade indeksi (**expression index**) kullanır: indeks sütunun kendisine değil, sütundan hesaplanan bir ifadeye kurulur.

**Yarım duyarlık.** Her değeri 4 yerine 2 baytla tutan `halfvec`, indeksin boyutunu yarıya indirir ve 4.000 boyuta kadar indekslemeye izin verir. Sütunu `halfvec(3)` olarak tanımlayabilir ya da tam duyarlıklı sütunu koruyup yalnızca indeksi yarım duyarlıkla kurabilirsiniz.

**İkili nicemleme.** `binary_quantize` (0.7.0'dan beri) vektörün her boyutunu tek bir bite indirir; 1.536 boyutlu bir vektör 6.144 bayt yerine 192 bayt tutar. İkili vektörler arasında Hamming uzaklığı (`<~>`, farklı bitlerin sayısı) çok hızlı hesaplanır ama kaba bir ölçüdür. Bu yüzden belgeler iki adımlı bir sorgu önerir: önce ikili vektörlerle bol aday alın, sonra bu adayları tam duyarlıklı vektörlerle yeniden sıralayın.

```sql
CREATE INDEX ON items USING hnsw ((embedding::halfvec(3)) halfvec_l2_ops);

CREATE INDEX ON items USING hnsw ((binary_quantize(embedding)::bit(3)) bit_hamming_ops);

SELECT * FROM (
    SELECT * FROM items ORDER BY binary_quantize(embedding)::bit(3) <~> binary_quantize('[1,-2,3]') LIMIT 20
) ORDER BY embedding <=> '[1,-2,3]' LIMIT 5;
```

Bu SQL pgvector belgelerinden alınmıştır ve burada çalıştırılmadı. Son sorguda içteki `SELECT` ikili indeksle 20 aday getiriyor; dıştaki `ORDER BY` bu 20 adayı tam vektörlerle `<=>` kullanarak yeniden sıralıyor ve en iyi 5'ini alıyor. Bu kalıbın genel adı yeniden sıralamadır (**reranking**); [Yeniden sıralama](./reranking) konusunda anlatılır. Nicemlemenin kendisi [Vektör nicemleme](./vector-quantization) konusundadır.

## Hibrit arama

Anlamsal arama anlamı yakalar ama tam sözcük eşleşmelerinde (ürün kodları, özel adlar) zayıf kalabilir. Sözcük tabanlı tam metin araması (**full-text search**) ise tersidir. İkisini birleştirmeye hibrit arama (**hybrid search**) denir; neden işe yaradığı [Hibrit arama](./hybrid-search) konusunda anlatılır.

pgvector'ün kendi hibrit arama özelliği yoktur. Belgeleri, pgvector'ü PostgreSQL'in yerleşik tam metin aramasıyla birlikte kullanmayı ve iki sonuç listesini Karşılıklı Sıra Birleştirme (**Reciprocal Rank Fusion**, RRF) ya da bir çapraz kodlayıcıyla (**cross-encoder**) birleştirmeyi önerir. Yani iki ayrı sorgu çalıştırırsınız (biri `tsvector` sütununda tam metin, biri vektör sütununda kNN), sonra sonuçları uygulamanızda ya da tek bir SQL sorgusunda birleştirirsiniz. RRF'nin nasıl çalıştığı [Karşılıklı sıra birleştirme](./reciprocal-rank-fusion) konusunda anlatılır.

PostgreSQL 19 belgelerine göre yerleşik sıralama fonksiyonları `ts_rank` (eşleşen sözcüklerin sıklığına bakar) ve `ts_rank_cd`'dir (sözcüklerin birbirine yakınlığını da hesaba katan "cover density" sıralaması). Belgeler BM25'ten söz etmez; bu iki fonksiyon kendi sıralama formülleridir. BM25 ile sıralama istiyorsanız PostgreSQL'in yerleşik fonksiyonlarının dışına çıkmanız gerekir. BM25'in kendisi [BM25](./bm25) konusunda anlatılır.

## pgvector ne zaman seçilir?

Aşağıdakiler, belgelerdeki özelliklere dayanan olgusal ölçütlerdir; bir hız karşılaştırması değildir.

- **Zaten PostgreSQL kullanıyorsanız.** En güçlü neden budur. Ayrı bir sistemi kurmak, izlemek, yedeklemek ve onunla veritabanınızı eşzamanlı tutmak zorunda kalmazsınız. Bir satır silindiğinde vektörü de aynı işlemde silinir.
- **Vektör araması başka verilerle iç içeyse.** "Bu müşterinin erişebildiği, son 30 günde güncellenmiş belgeler arasında en benzer 10 belge" gibi sorgular SQL'de `JOIN` ve `WHERE` ile doğal biçimde yazılır.
- **Boyut sınırlarına dikkat edin.** `vector` en çok 2.000 boyuta kadar indekslenir; daha büyük vektörlerde `halfvec` (4.000) ya da ikili nicemleme gerekir.
- **Hibrit arama yerleşik değildir.** Tam metin araması ve vektör araması ayrı sorgulardır; birleştirmeyi siz yazarsınız ve yerleşik sıralama BM25 değildir. Hibrit arama işinizin merkezindeyse, bunu yerleşik sunan [Elasticsearch](./elasticsearch-vector-search), [OpenSearch](./opensearch-vector-search) ya da [Vespa](./vespa) gibi sistemlerle karşılaştırın.
- **Ölçeklemeyi PostgreSQL'in yollarıyla yaparsınız.** pgvector belgeleri, dikey ölçeklemeyi (tek sunucuya daha çok bellek, işlemci ve disk), okuma kopyalarıyla (**replicas**) yatay ölçeklemeyi ve parçalama (**sharding**) için Citus ya da PgDog gibi araçları önerir. Çalışma kümesini küçültmek için de `halfvec` ve ikili nicemlemeyi gösterir. Ölçeklemenin genel yolları [Vektör veritabanı ölçekleme](./vector-database-scaling) konusunda anlatılır.

Yönetilen (**managed**) bir PostgreSQL hizmeti kullanıyorsanız, hizmetin pgvector'ü sunup sunmadığını ve hangi sürümünü sunduğunu kontrol edin. Yinelemeli tarama gibi özellikler sürüme bağlıdır.

::: tip Akılda tutun
pgvector'ün en büyük avantajı yeni bir sistem gerektirmemesidir: vektörler satırın yanında yaşar ve PostgreSQL'in bütün araçlarıyla birlikte çalışır. Boyut sınırlarını ve filtre davranışını baştan bilin.
:::

## Güvenlik

::: danger Sorgu vektörünü SQL metnine yapıştırmayın
Vektör `'[0.1, 0.2, ...]'` biçiminde bir metin olduğu için, onu f-string ya da metin birleştirmeyle SQL'e eklemek kolay görünür. Vektör ya da onunla birlikte gelen bir filtre değeri kullanıcıdan geliyorsa, bu SQL enjeksiyonuna (**SQL injection**) kapı açar: kötü niyetli bir girdi sorguyu bitirip yeni bir komut ekleyebilir. Yukarıdaki örneklerde olduğu gibi her değeri yer tutucuyla (`?` ya da sürücünüzün `%s` gibi biçimi) parametre olarak verin. Sütun ya da fonksiyon adı gibi parametre olamayan parçaları ise yalnızca sizin tanımladığınız sabit bir listeden seçin.
:::

::: danger Vektörler, kaynak metin kadar hassastır
Morris ve arkadaşları (2023), bir metin gömme vektöründen kaynak metni geri üreten bir yöntemle 32 token'lık girdilerin %92'sini birebir geri elde ettiklerini bildirdi. Bu yüzden bir vektörü "zaten okunamaz" diye korumasız bırakmayın. Vektörleri, üretildikleri metinle aynı erişim kurallarına bağlayın. PostgreSQL'de bu, aynı tabloya uyguladığınız yetkilerin ve satır düzeyi güvenlik (**row-level security**) kurallarının vektör sütununu da kapsaması demektir. Vektör sorgusu `WHERE` koşulunu atlayamaz, ama vektör sütununu okuma yetkisi olan herkes vektörleri dışarı aktarabilir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Eklenti | Extension | PostgreSQL'e yeni tip, fonksiyon ve indeks yöntemi ekleyen paket. |
| Operatör sınıfı | Operator class | Bir indeksin hangi operatörü hızlandıracağını belirleyen tanım, örneğin `vector_l2_ops`. |
| Negatif iç çarpım | Negative inner product | `<#>` operatörünün döndürdüğü, eksi işaretli nokta çarpımı. |
| Kosinüs uzaklığı | Cosine distance | `1 - kosinüs benzerliği`; `<=>` operatörü. |
| Yinelemeli indeks taraması | Iterative index scan | Filtreden sonra yeterli satır kalmazsa indeks taramasını sürdürmek (0.8.0). |
| Kısmi indeks | Partial index | Yalnızca bir koşula uyan satırları içeren indeks. |
| İfade indeksi | Expression index | Sütunun kendisine değil, ondan hesaplanan bir ifadeye kurulan indeks. |
| Yarım duyarlık | Half precision | Her değeri 2 baytla tutmak; `halfvec` tipi. |
| İkili nicemleme | Binary quantization | Her boyutu tek bir bite indirerek vektörü küçültmek. |
| Bölümleme | Partitioning | Bir tabloyu bir sütunun değerine göre parçalara ayırmak. |

## Özet

::: tip Özet
- pgvector, PostgreSQL'e vektör tipi, uzaklık operatörleri ve ANN indeksleri ekleyen, PostgreSQL License ile dağıtılan bir eklentidir (son sürüm 0.8.7, Ekim 2026).
- Dört tip vardır: `vector` (2.000 boyuta kadar indekslenir), `halfvec` (4.000), `bit` (64.000) ve `sparsevec` (1.000 sıfır olmayan değer).
- Bütün operatörlerde küçük sayı daha yakındır: `<->` L2, `<#>` negatif iç çarpım, `<=>` kosinüs uzaklığı, `<+>` L1.
- HNSW (`m`, `ef_construction`, `hnsw.ef_search`) daha iyi hız ve duyarlık dengesi verir; IVFFlat (`lists`, `ivfflat.probes`) daha hızlı kurulur ama verilerle doldurulmuş tabloya kurulmalıdır.
- İndeks yalnızca kendi operatör sınıfının operatörüne hizmet eder.
- Yaklaşık indekste filtre taramadan sonra uygulanır; seçici filtrelerde yinelemeli taramayı (0.8.0) ya da kısmi indeksi kullanın.
- `halfvec` ifade indeksi ve `binary_quantize` ile yeniden sıralama bellek maliyetini düşürür.
- Hibrit arama yerleşik değildir; PostgreSQL tam metin aramasıyla birleştirip RRF uygularsınız.
- En güçlü seçilme nedeni, zaten PostgreSQL kullanıyor olmaktır.
:::

## Kaynaklar

- [pgvector: GitHub deposu ve belgeleri](https://github.com/pgvector/pgvector)
- [pgvector: CHANGELOG.md](https://github.com/pgvector/pgvector/blob/master/CHANGELOG.md)
- [pgvector: LICENSE](https://github.com/pgvector/pgvector/blob/master/LICENSE)
- [PostgreSQL 19 belgeleri: Controlling Text Search (ts_rank, ts_rank_cd)](https://www.postgresql.org/docs/current/textsearch-controls.html)
- [Python belgeleri: sqlite3, Connection.create_function](https://docs.python.org/3/library/sqlite3.html#sqlite3.Connection.create_function)
- [Morris ve arkadaşları (2023): Text Embeddings Reveal (Almost) As Much As Text (arXiv)](https://arxiv.org/abs/2310.06816)
