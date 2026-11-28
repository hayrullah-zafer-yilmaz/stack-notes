---
title: Vektör depolama (Vector Storage)
description: Bir vektörün float32, float16, int8 ve ikili biçimde kaç bayt tuttuğu, bayt, bit ve GiB hesapları, array ve struct ile vektörü bayta çevirmek, bellek tahmini hesaplayıcısı, bellek eşlemeli dosyalar ve DiskANN tarzı SSD indeksleri, sqlite3 ile vektörleri üst veriyle saklamak, üst veri ve metnin yeri, yedekleme, tuzaklar ve güvenlik.
---

# Vektör depolama (Vector Storage)

Bir milyon belgeyi vektöre çevirdiniz. Bu vektörler nerede duracak, ne kadar yer kaplayacak ve sunucu yeniden başladığında nasıl geri gelecek? Bu sayfada bir vektörün bayt cinsinden boyutunu hesaplamayı, bellek ile disk arasındaki seçimi, vektörleri standart kütüphaneyle bir dosyaya ya da SQLite veritabanına yazmayı ve yedekleme konusunu göreceksiniz.

::: info Bu konuda
- Bir vektör kaç bayt? float32, float16, int8 ve ikili
- Python'da vektörü bayta çevirmek
- Bellek tahmini hesaplayıcısı
- Bellek mi, disk mi? Bellek eşlemeli dosyalar ve SSD indeksleri
- sqlite3 ile vektörleri üst veriyle saklamak
- Üst veri ve metin nerede durmalı?
- Yedekleme, tuzaklar ve güvenlik
:::

## Bir vektör kaç bayt?

Bilgisayar belleğinin en küçük birimi bittir: 0 ya da 1. Sekiz bit bir bayt eder. Bir vektörün kapladığı yer, iki sayının çarpımıdır: boyut sayısı ve her sayının kaç bayt tuttuğu.

Gömme modelleri genellikle her sayıyı 32 bitlik kayan noktalı sayı (**floating point**) olarak üretir. Bu türe `float32` denir ve her sayı 4 bayt tutar. 768 boyutlu bir vektör: 768 × 4 = 3072 bayt. 1536 boyutlu bir vektör: 1536 × 4 = 6144 bayt, yani 6 KiB.

Daha küçük türler de kullanılır:

- **float16**, her sayıyı 16 bitle, yani 2 baytla saklar. Yer yarıya iner, ama sayılar daha az hassastır ve en büyük değer yaklaşık 65.000'dir. Gömme vektörlerindeki sayılar genellikle küçük olduğu için bu sınır pek sorun olmaz.
- **int8**, her sayıyı -128 ile 127 arasında bir tam sayıya yuvarlar ve 1 bayt kullanır. Bu bir nicemleme (**quantization**) işlemidir: sayıların aralığı 256 basamağa bölünür.
- **İkili** (**binary**) biçimde her boyut tek bir bittir: sayı pozitifse 1, değilse 0. Yer 32'de bire iner, ama bilginin çoğu kaybolur; genellikle hızlı bir ön eleme için kullanılır.

<VecStorageBytesDiagram />

Nicemlemenin nasıl yapıldığı ve doğruluğa etkisi [Vektör nicemleme](./vector-quantization) konusunda anlatılır. Bir başka seçenek de vektörün kendisini kısaltmaktır: bazı modeller, vektörün yalnızca ilk birkaç yüz boyutunu kullanmaya izin verecek biçimde eğitilir ([Gömme boyutları](./embedding-dimensions)).

Gerçek sistemlerde her kaydın küçük bir sabit ek yükü de olur. Örneğin pgvector README'sine göre (sürüm 0.8.x, 2026) bir `halfvec` (float16 vektör) `2 * boyut + 8` bayt, bir `bit` vektörü `boyut / 8 + 8` bayt yer kaplar; buradaki 8 bayt her değerin başlığıdır.

## Python'da vektörü bayta çevirmek

Python listesindeki her sayı ayrı bir nesnedir ve sayının kendisinden çok daha fazla yer kaplar. Vektörleri saklamak ya da bir dosyaya yazmak için onları düz bir bayt dizisine çevirmek gerekir. Standart kütüphanede bunun iki yolu vardır:

- `array` modülü, aynı türden sayıları sıkışık bir dizi olarak tutar. `array("f", ...)` her sayıyı 4 baytlık float32, `array("d", ...)` 8 baytlık float64 olarak saklar. `tobytes()` diziyi baytlara, `frombytes()` baytları diziye çevirir.
- `struct` modülü, sayıları belirli bir biçimde paketler. `"<4f"` biçimi "küçük uçlu (**little-endian**) sırayla 4 tane float32" demektir. `e` harfi float16 içindir; Python belgelerine göre bu biçim Python 3.6'dan beri vardır ve IEEE 754 standardındaki yarı hassasiyetli sayı türünü kullanır.

```python
import struct
from array import array

vektor = [0.12345678, -0.98765432, 0.5, 0.0001234]

liste_baytlari = struct.pack("<4d", *vektor)
f32 = array("f", vektor)
f16 = struct.pack("<4e", *vektor)

print("float64:", len(liste_baytlari), "bayt")
print("float32:", len(f32.tobytes()), "bayt", [round(x, 8) for x in f32])
print("float16:", len(f16), "bayt", [round(x, 8) for x in struct.unpack("<4e", f16)])

geri = array("f")
geri.frombytes(f32.tobytes())
print("geri okunan float32:", geri == f32)

try:
    struct.pack("<e", 70000.0)
except OverflowError as hata:
    print("OverflowError:", hata)
```

```text
float64: 32 bayt
float32: 16 bayt [0.12345678, -0.98765433, 0.5, 0.0001234]
float16: 8 bayt [0.12347412, -0.98779297, 0.5, 0.00012338]
geri okunan float32: True
OverflowError: float too large to pack with e format
```

Dört sayılık vektör float64 olarak 32, float32 olarak 16, float16 olarak 8 bayt tuttu: her adımda yarıya indi. Hassasiyete bakın: float32'de `-0.98765432` sayısı `-0.98765433` olarak geri geldi, yani sekizinci basamakta küçük bir yuvarlama oldu. float16'da aynı sayı `-0.98779297` oldu; fark dördüncü basamakta başlıyor. `0.5` her iki türde de tam saklandı, çünkü ikilik tabanda tam yazılabilen bir sayıdır.

`frombytes` ile geri okunan dizi orijinaliyle birebir aynı çıktı. Son satırda 70.000 sayısı float16'ya sığmadı ve `OverflowError` verdi. Python belgeleri bu türün yaklaşık `6.5e+04`, yani 65.000 civarına kadar sayıları tam hassasiyetle tutabildiğini yazar.

::: warning Bayt sırası
`array.tobytes()` sayıları makinenin kendi bayt sırasıyla yazar. Bugünkü bilgisayarların çoğu küçük uçlu olsa da, dosyayı başka bir mimaride okuyacaksanız sorun çıkabilir. Kalıcı dosyalarda bayt sırasını açıkça belirtin: `struct.pack("<...")` ile `<` işaretini kullanın ya da dosyanın başına biçimi yazın. Yanlış bayt sırasıyla okunan bir vektör hata vermez, yalnızca anlamsız sayılara dönüşür.
:::

## Bellek tahmini hesaplayıcısı

Bir sistemi kurmadan önce ne kadar belleğe ihtiyacınız olacağını kabaca hesaplamak, yanlış donanım seçmekten korur. Toplam yer üç parçadan oluşur: vektörler, indeksin ek yapıları ve üst veri.

Aşağıdaki fonksiyon bu üç parçayı ayrı ayrı hesaplıyor. İndeks payı için FAISS belgelerindeki HNSW formülünün bağlantı kısmını kullanıyor: her vektör için `M * 2 * 4` bayt. Burada `M`, her vektörün çizgede kaç komşuya bağlandığıdır. Başka sistemlerin HNSW uygulamaları farklı miktarda ek yük taşıyabilir; bu yüzden sonuç bir tahmindir.

```python
BAYT = {"float32": 4, "float16": 2, "int8": 1, "ikili": 1 / 8}


def bellek_tahmini(vektor_sayisi, boyut, tur="float32", hnsw_m=0, ust_veri_bayt=0):
    vektor = vektor_sayisi * boyut * BAYT[tur]
    cizge = vektor_sayisi * hnsw_m * 2 * 4
    ust_veri = vektor_sayisi * ust_veri_bayt
    return vektor, cizge, ust_veri


def gib(bayt):
    return f"{bayt / 1024 ** 3:6.2f} GiB"


print("1 milyon vektör, 768 boyut:")
for tur in BAYT:
    vektor, _, _ = bellek_tahmini(1_000_000, 768, tur)
    print(f"  {tur:8}", gib(vektor))

vektor, cizge, ust_veri = bellek_tahmini(10_000_000, 1536, "float32", hnsw_m=32, ust_veri_bayt=500)
print("10 milyon vektör, 1536 boyut, HNSW M=32, kayıt başına 500 bayt üst veri:")
print("  vektörler", gib(vektor))
print("  çizge    ", gib(cizge))
print("  üst veri ", gib(ust_veri))
print("  toplam   ", gib(vektor + cizge + ust_veri))
```

```text
1 milyon vektör, 768 boyut:
  float32    2.86 GiB
  float16    1.43 GiB
  int8       0.72 GiB
  ikili      0.09 GiB
10 milyon vektör, 1536 boyut, HNSW M=32, kayıt başına 500 bayt üst veri:
  vektörler  57.22 GiB
  çizge       2.38 GiB
  üst veri    4.66 GiB
  toplam     64.26 GiB
```

İlk satırı elle doğrulayalım: 1.000.000 × 768 × 4 = 3.072.000.000 bayt. Bu yaklaşık 3,07 GB eder, ama çıktı 2,86 diyor. Fark birimden geliyor. GB (gigabayt) 1000³ bayt, GiB (gibibayt) ise 1024³ = 1.073.741.824 bayttır. 3.072.000.000 / 1.073.741.824 ≈ 2,86. Bellek miktarları genellikle 1024'ün katlarıyla, disk boyutları ise çoğu zaman 1000'in katlarıyla verilir; hesap yaparken hangisini kullandığınıza dikkat edin.

İkinci örnekte vektörler toplamın büyük kısmını oluşturuyor: 64 GiB'ın 57 GiB'ı. Çizge bağlantıları 10 milyon × 32 × 2 × 4 = 2,56 milyar bayt, yani 2,38 GiB. Kayıt başına 500 baytlık üst veri (birkaç alan ve kısa bir metin) 4,66 GiB tuttu. Gerçek kullanımda buna işletim sisteminin, veritabanı sürecinin ve sorgu sırasında kullanılan geçici belleğin payını da eklemelisiniz. Bu hesabın ölçek kararlarına nasıl dönüştüğü [Vektör veritabanını ölçekleme](./vector-database-scaling) konusunda anlatılır.

::: tip Akılda tutun
Bellek tahmini = vektör sayısı × boyut × sayı başına bayt, artı indeks ek yükü, artı üst veri. Vektörler çoğu zaman en büyük kalemdir; onları küçültmenin yolu daha küçük bir sayı türü ya da daha kısa vektörlerdir.
:::

## Bellek mi, disk mi?

RAM hızlıdır ama pahalıdır ve sınırlıdır. SSD diskler RAM'den yavaştır, ama aynı paraya çok daha fazla yer verir. Vektör sistemleri bu iki katmanı farklı biçimlerde birleştirir.

**Her şey RAM'de.** En basit ve en hızlı yoldur. FAISS belgeleri bütün FAISS indekslerinin RAM'de tutulduğunu yazar. Veriyi kalıcı yapmak için indeks ayrıca dosyaya kaydedilir ve başlangıçta geri yüklenir.

**Bellek eşlemeli dosya (memory-mapped file, mmap).** Vektörler diskteki bir dosyada durur. İşletim sistemi bu dosyayı programın adres alanına "eşler": program dosyayı bellekteymiş gibi okur, işletim sistemi de yalnızca dokunulan sayfaları (genellikle 4 KiB'lık parçaları) diskten RAM'e getirir. Bu sayfalar sayfa önbelleğinde (**page cache**) kalır; bellek daralınca uzun süredir kullanılmayanlar atılır. Sık okunan vektörler böylece RAM hızında, seyrek okunanlar disk hızında okunur. Python'un standart kütüphanesinde de bu iş için bir `mmap` modülü vardır.

Örneğin Qdrant belgeleri (2026) vektörlerin her zaman bellek eşlemeli bir dosyada durduğunu, bir bellek katmanı ayarının ise dosyanın başlangıçta önbelleğe ön yüklenip yüklenmeyeceğini belirlediğini anlatır. Ön yüklenmeyen soğuk katmanda ilk istekler diskten okunduğu için daha yavaş olabilir.

**SSD için tasarlanmış indeksler.** Bazı indeksler baştan disk üzerinde çalışacak biçimde tasarlanır. Bunun bilinen bir örneği, Microsoft araştırmacılarının NeurIPS 2019'da yayımladığı DiskANN'dir (Subramanya ve arkadaşları). Makaleye göre DiskANN, bir milyar noktalık bir veri kümesini yalnızca 64 GB RAM'i ve ucuz bir SSD'si olan tek bir iş istasyonunda indeksleyip arayabiliyordu. SIFT1B adlı bir milyar vektörlük veri kümesinde, 16 çekirdekli bir makinede saniyede 5000'den fazla sorguya, ortalama 3 milisaniyenin altında gecikmeyle ve %95'in üzerinde 1-recall@1 duyarlılıkla cevap verdi (1-recall@1, en yakın tek komşunun bulunduğu sorguların oranıdır). Fikrin özü şudur: RAM'de vektörlerin sıkıştırılmış kodları durur ve adaylar bunlarla seçilir; tam vektörler ve çizge SSD'de durur ve yalnızca seçilen adaylar için okunur.

<VecStorageMemoryDiskDiagram />

::: warning Disk tabanlı çalışma gecikmeyi oynatır
Bellek eşlemeli dosyalarda bir sorgunun hızı, ihtiyaç duyduğu sayfaların o anda RAM'de olup olmamasına bağlıdır. Sunucu yeni başladığında ya da sık kullanılmayan bir bölgeye sorgu geldiğinde gecikme birden artabilir. Ortalama gecikmeye değil, yavaş sorgulara (yüzdelik dilimlere) bakın; ölçüm yöntemi [İndeks gecikmesi](./index-latency) konusundadır.
:::

## sqlite3 ile vektörleri üst veriyle saklamak

Standart kütüphanedeki `sqlite3` modülü, tek bir dosyada çalışan tam bir SQL veritabanı sunar. Vektörleri bir `BLOB` (ikili veri) sütununda, üst veriyi JSON metni olarak, belgenin adını ve parça metnini de ayrı sütunlarda saklayabiliriz. Aşağıdaki örnek veritabanını `:memory:` ile bellekte açıyor; gerçek kullanımda buraya bir dosya adı yazarsınız.

Vektörler 3 boyutlu ve elle yazılmış; gerçek bir modelin vektörü yüzlerce boyutlu olurdu, ama saklama biçimi aynıdır.

```python
import json
import math
import sqlite3
import struct

BOYUT = 3


def paketle(vektor):
    return struct.pack(f"<{BOYUT}f", *vektor)


def ac(blob):
    return struct.unpack(f"<{BOYUT}f", blob)


baglanti = sqlite3.connect(":memory:")
baglanti.execute("""
    CREATE TABLE parcalar (
        kimlik TEXT PRIMARY KEY,
        belge TEXT NOT NULL,
        metin TEXT NOT NULL,
        ust_veri TEXT NOT NULL,
        vektor BLOB NOT NULL
    )
""")

kayitlar = [
    ("p1", "kilavuz.pdf", "Cihazı şarj etmek için...", {"yil": 2024}, [0.9, 0.1, 0.1]),
    ("p2", "kilavuz.pdf", "Garanti süresi iki yıldır.", {"yil": 2024}, [0.1, 0.9, 0.2]),
    ("p3", "sss.md", "Pil ne kadar dayanır?", {"yil": 2025}, [0.8, 0.2, 0.3]),
]
with baglanti:
    baglanti.executemany(
        "INSERT INTO parcalar VALUES (?, ?, ?, ?, ?)",
        [(k, b, m, json.dumps(u), paketle(v)) for k, b, m, u, v in kayitlar],
    )

sorgu = [1.0, 0.0, 0.2]
satirlar = baglanti.execute("SELECT kimlik, belge, vektor, length(vektor) FROM parcalar").fetchall()
sonuclar = sorted(
    ((math.dist(sorgu, ac(blob)), kimlik, belge, boy) for kimlik, belge, blob, boy in satirlar)
)
for uzaklik, kimlik, belge, boy in sonuclar[:2]:
    print(kimlik, belge, f"uzaklık={uzaklik:.3f}", f"blob={boy} bayt")

yedek = sqlite3.connect(":memory:")
baglanti.backup(yedek)
print("yedekteki kayıt:", yedek.execute("SELECT count(*) FROM parcalar").fetchone()[0])
```

```text
p1 kilavuz.pdf uzaklık=0.173 blob=12 bayt
p3 sss.md uzaklık=0.300 blob=12 bayt
yedekteki kayıt: 3
```

Kodda olanlar:

- `paketle`, 3 sayılık vektörü küçük uçlu float32 baytlarına çevirir; `ac` tersini yapar. Her vektör 3 × 4 = 12 bayt tuttu; SQL'in `length` fonksiyonu da bunu doğruladı.
- Üst veri `json.dumps` ile metne çevrilip saklandı. SQLite'ın JSON fonksiyonlarıyla bu alanlar üzerinde sorgu da yazabilirsiniz.
- `with baglanti:` bloğu bir işlem (**transaction**) açar. Bloktaki bütün eklemeler ya birlikte kaydedilir ya da bir hata olursa hiçbiri kaydedilmez.
- Arama, bütün satırları okuyup Python'da Öklid uzaklığını hesaplıyor; yani bir düz indeks. SQLite'ın kendisinde vektör indeksi yoktur. Sorgu `[1.0, 0.0, 0.2]` şarj ve pil konusuna yakın, bu yüzden `p1` ve `p3` en yakın iki parça çıktı.
- `backup` metodu, çalışan veritabanının tutarlı bir kopyasını başka bir bağlantıya aldı. Yedekte de 3 kayıt var.

Bu yapı birkaç on bin vektörlük bir uygulama için yeterli olabilir: tek dosya, işlem güvencesi, yedekleme ve SQL ile üst veri sorguları. Vektör sayısı büyüdüğünde bir ANN indeksine ihtiyaç duyarsınız. O noktada aynı fikri PostgreSQL ve [pgvector](./pgvector) ile ya da bir vektör veritabanıyla sürdürebilirsiniz.

::: tip Akılda tutun
Vektörü saklamak, onu sabit biçimli bir bayt dizisine çevirmektir: boyut, sayı türü ve bayt sırası bilinmelidir. Bu üç bilgiyi vektörün yanında ya da şemada açıkça kaydedin.
:::

## Üst veri ve metin nerede durmalı?

Vektör veritabanlarında üst veriye çoğu zaman **payload** denir. Üst veriyi vektörle aynı kayıtta tutmak, filtreli aramayı ve sonuçları göstermeyi kolaylaştırır. Ama üst veri de yer kaplar ve sık filtrelenen alanlar için ayrıca bir indeks gerekir ([Üst veri filtreleme](./metadata-filtering)).

Uygulamada üç düzen yaygındır. Birincisinde her şey (vektör, üst veri, parça metni) vektör veritabanında durur; tek sorguyla her şey gelir. İkincisinde vektör veritabanında yalnızca vektör, kimlik ve filtrelenecek alanlar durur; metin ve diğer ayrıntılar ilişkisel bir veritabanında ya da dosya deposunda tutulur ve sonuçlar kimlikle oradan getirilir. Üçüncüsünde ise vektörler doğrudan ilişkisel veritabanında, sıradan sütunların yanında durur (pgvector bunun örneğidir).

Hangisini seçerseniz seçin, bir şeyi mutlaka saklayın: vektörün hangi metinden ve hangi modelle üretildiğini. Model değiştiğinde bütün vektörleri yeniden üretmeniz gerekir ve bunun için kaynak metne ihtiyacınız vardır ([Gömme kayması](./embedding-drift)).

## Yedekleme

Vektörler kaynak metinden yeniden üretilebilir, bu yüzden yedeklemeye gerek yokmuş gibi görünebilir. Ama milyonlarca vektörü yeniden üretmek saatler sürebilir ve bir API kullanıyorsanız para tutar. Ayrıca üst veri, kimlikler ve yetki bilgileri çoğu zaman yalnızca veritabanında vardır.

İyi bir yedekleme planında şunlar bulunur. Veritabanının kendi anlık görüntü (**snapshot**) ya da yedekleme aracı düzenli çalışır; çalışan bir veritabanının dosyalarını sıradan bir kopyalama komutuyla almak, yazma ortasında yakalanırsa bozuk bir kopya üretebilir. Yedekler ayrı bir yerde durur. Yedekten geri yüklemek düzenli olarak denenir; hiç denenmemiş bir yedek, var olduğu bilinmeyen bir sorundur. Kaynak metinler ve hangi modelle vektöre çevrildikleri ayrıca saklanır, böylece yedek de kaybolursa her şey yeniden üretilebilir.

::: warning İndeks ile verinin tutarlılığı
Bazı düzenlerde vektörler bir yerde, indeks başka bir dosyada durur. Biri yedeklenip diğeri yedeklenmezse ya da farklı anlarda yedeklenirse, geri yükledikten sonra indeks var olmayan kayıtları gösterebilir ya da yeni kayıtları hiç bulamaz. Veritabanının kendi yedekleme yolunu kullanın; kendi düzeninizi kurduysanız ikisini aynı anda ve birlikte yedekleyin.
:::

::: danger Yedekler de silinmesi gereken veriyi taşır
Bir kullanıcı verisinin silinmesini istediğinde, onu yalnızca canlı veritabanından silmek yetmeyebilir. Eski yedeklerde, anlık görüntülerde ve mezar taşı olarak işaretlenip henüz temizlenmemiş kayıtlarda hala durabilir. Yedekleri şifreleyin, erişimini sınırlayın, ne kadar süre tutulacaklarını belirleyin ve silme isteklerinin yedeklere nasıl yansıtılacağını önceden planlayın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Bit, bayt | Bit, byte | 0 ya da 1 değerli en küçük birim; 8 bit 1 bayttır. |
| Kayan noktalı sayı | Floating-point number | Ondalıklı sayıların bilgisayarda saklanma biçimi (float32, float16). |
| Yarı hassasiyet | Half precision (float16) | Sayı başına 2 bayt kullanan kayan noktalı tür. |
| Nicemleme | Quantization | Sayıları daha az bitle, daha kaba basamaklarla saklamak. |
| Bayt sırası | Byte order, endianness | Çok baytlı bir sayının baytlarının bellekteki sırası. |
| GiB | Gibibyte | 1024³ bayt; GB ise 1000³ bayttır. |
| Bellek eşlemeli dosya | Memory-mapped file (mmap) | Dosyayı bellekteymiş gibi okumayı sağlayan, sayfaları gerektikçe yükleyen yöntem. |
| Sayfa önbelleği | Page cache | İşletim sisteminin diskten okuduğu sayfaları RAM'de tuttuğu alan. |
| İşlem | Transaction | Ya tamamı ya hiçbiri kaydedilen işlemler grubu. |
| Anlık görüntü | Snapshot | Veritabanının belirli bir andaki tutarlı kopyası. |

## Özet

::: tip Özet
- Bir vektörün yeri, boyut × sayı başına bayttır: 768 boyutlu float32 vektör 3072 bayt, float16 1536, int8 768, ikili 96 bayt tutar.
- Python'da `array("f")` ve `struct.pack("<...f")` vektörü sıkışık baytlara çevirir; `struct` biçimindeki `e` float16'dır (Python 3.6+). Bayt sırasını açıkça belirtin.
- Bellek tahmini vektörler, indeks ek yükü ve üst verinin toplamıdır; GB ile GiB'ı karıştırmayın.
- Bellek eşlemeli dosyalarda işletim sistemi gereken sayfaları RAM'e getirir. DiskANN (2019) gibi SSD indeksleri sıkıştırılmış kodları RAM'de, tam vektörleri ve çizgeyi SSD'de tutar.
- `sqlite3` ile vektörleri BLOB, üst veriyi JSON olarak saklayıp küçük ölçekte düz arama yapabilirsiniz; `backup` tutarlı bir kopya alır.
- Kaynak metni ve model adını her zaman saklayın; yedekleri düzenli alın, geri yüklemeyi deneyin ve yedeklerdeki hassas veriyi koruyun.
:::

## Kaynaklar

- [Python belgeleri: struct](https://docs.python.org/3/library/struct.html)
- [Python belgeleri: array](https://docs.python.org/3/library/array.html)
- [FAISS wiki: Guidelines to choose an index](https://github.com/facebookresearch/faiss/wiki/Guidelines-to-choose-an-index)
- [pgvector README (GitHub)](https://github.com/pgvector/pgvector)
- [Qdrant belgeleri: Storage](https://qdrant.tech/documentation/concepts/storage/)
- [Subramanya ve arkadaşları (2019): DiskANN: Fast Accurate Billion-point Nearest Neighbor Search on a Single Node (NeurIPS)](https://papers.nips.cc/paper/2019/hash/09853c7fb1d3f8ee67a61b6bf4a7f8e6-Abstract.html)
