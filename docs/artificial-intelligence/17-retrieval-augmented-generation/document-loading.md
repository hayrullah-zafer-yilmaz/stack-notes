---
title: Belge yükleme (Document Loading)
description: RAG veri alımının ilk adımı olan belge yükleme; yükleyicinin görevi ve ayrıştırmadan farkı, dosyalarda türü uzantıdan değil imza baytlarından bulmak, boyut sınırı, karakter kodlaması (UTF-8, BOM, cp1254) ve bozuk Türkçe karakterler, web sayfalarında robots.txt (RFC 9309) ve urllib.robotparser, veritabanı satırlarını belgeye çevirmek ve anahtar tabanlı sayfalama, API'lerde sayfalama ve hız sınırı, LangChain yükleyicileri (Aralık 2026), tuzaklar ve güvenlik.
---

# Belge yükleme (Document Loading)

Veri alımının ilk adımı, belgeyi bulunduğu yerden almaktır. Kulağa basit gelir: dosyayı aç, oku. Ama bir şirketin bilgisi tek bir klasörde durmaz; paylaşılan klasörlere, bir wiki'ye, bir ürün veritabanına ve bir destek sisteminin API'sine dağılmıştır. Her kaynağın kendi sorunları vardır: yanlış uzantılı dosyalar, eski Windows kodlamasıyla yazılmış metinler, taranmaması istenen sayfalar, sayfa sayfa gelen API cevapları. Bu sayfada bu kaynakların her birinden belgeyi doğru okumayı ve bütün kaynakları aynı biçimde bir belge kaydına çevirmeyi göreceksiniz.

::: info Bu konuda
- Yükleyici ne yapar, ne yapmaz?
- Dosyalardan yüklemek: türü içerikten bulmak
- Karakter kodlaması ve bozuk Türkçe harfler
- Web sayfalarından yüklemek: robots.txt
- Veritabanlarından yüklemek: satırdan belgeye
- API'lerden yüklemek
- Hazır yükleyiciler: tarihli not
- Tuzaklar ve güvenlik
:::

## Yükleyici ne yapar, ne yapmaz?

Yükleyici (**loader**), bir kaynaktan belgenin baytlarını ya da metnini alıp [Veri alımı](./data-ingestion) sayfasında tanımlanan belge kaydına çeviren bileşendir. Görevleri şunlardır: belgeyi bulmak, türünü tespit etmek, metinse karakter kodlamasını çözmek, kaynak kimliğini, adresini, değişiklik zamanını ve yetki bilgisini kayda yazmak.

<RagDocumentLoadingSourcesDiagram />

Yükleyici belgenin **yapısıyla** ilgilenmez. Bir PDF'in başlıklarını, bir HTML sayfasının paragraflarını ya da bir Word dosyasının tablolarını çıkarmak [Belge ayrıştırma](./document-parsing) adımının işidir. Bu ayrım bilinçlidir: aynı PDF bir klasörden de, bir web adresinden de, bir API'den de gelebilir; yükleme yolu farklıdır, ayrıştırma aynıdır. İkisini ayrı tutmak, yeni bir kaynak eklediğinizde ayrıştırıcıya dokunmamanızı sağlar.

::: tip Akılda tutun
Yükleyici "belge nerede ve baytları ne?" sorusuna, ayrıştırıcı "belgenin içinde ne var?" sorusuna cevap verir. Her kaynak için bir yükleyici, her biçim için bir ayrıştırıcı yazın.
:::

## Dosyalardan yüklemek: türü içerikten bulmak

Dosya sistemindeki belgeler için yükleyici klasörü dolaşır ve her dosyayı açar. Burada ilk tuzak dosya uzantısıdır. Uzantı yalnızca dosyanın adının bir parçasıdır; içeriği hakkında bir garanti vermez. Bir kullanıcı bir Word belgesini `.pdf` uzantısıyla kaydedebilir ya da bir sistem uzantısız dosyalar üretebilir. Güvenilir yol, dosyanın ilk birkaç baytına, yani imzasına (**magic bytes**) bakmaktır: PDF dosyaları `%PDF-` ile başlar; DOCX, XLSX ve PPTX dosyaları birer ZIP arşividir ve ZIP imzası olan `PK\x03\x04` ile başlar.

Aşağıdaki kod geçici bir klasöre üç dosya yazıyor, sonra klasörü dolaşıp her dosyanın türünü ilk sekiz baytından buluyor. Üçüncü dosyanın uzantısı `.pdf`, ama içeriği bir ZIP arşivi.

```python
import io
import pathlib
import tempfile
import zipfile

IMZALAR = [
    (b"%PDF-", "pdf"),
    (b"PK\x03\x04", "zip (docx, xlsx, pptx olabilir)"),
    (b"\xef\xbb\xbf", "metin (UTF-8, BOM'lu)"),
]
EN_BUYUK_BAYT = 50_000_000


def tur_bul(bas_baytlar):
    for imza, tur in IMZALAR:
        if bas_baytlar.startswith(imza):
            return tur
    return "bilinmiyor"


def klasoru_yukle(kok):
    for yol in sorted(pathlib.Path(kok).rglob("*")):
        if not yol.is_file():
            continue
        boyut = yol.stat().st_size
        if boyut > EN_BUYUK_BAYT:
            yield {"yol": yol.name, "atlandi": "çok büyük"}
            continue
        with open(yol, "rb") as f:
            bas = f.read(8)
        yield {"yol": yol.name, "uzanti": yol.suffix, "tur": tur_bul(bas), "bayt": boyut}


with tempfile.TemporaryDirectory() as kok:
    k = pathlib.Path(kok)
    (k / "iade.txt").write_bytes("\ufeffİade süresi 14 gündür.".encode("utf-8"))
    (k / "katalog.pdf").write_bytes(b"%PDF-1.7\n...")
    tampon = io.BytesIO()
    with zipfile.ZipFile(tampon, "w") as z:
        z.writestr("word/document.xml", "<w:document/>")
    (k / "sozlesme.pdf").write_bytes(tampon.getvalue())  # uzantısı yanlış: aslında zip
    for kayit in klasoru_yukle(kok):
        print(kayit)
```

```text
{'yol': 'iade.txt', 'uzanti': '.txt', 'tur': "metin (UTF-8, BOM'lu)", 'bayt': 29}
{'yol': 'katalog.pdf', 'uzanti': '.pdf', 'tur': 'pdf', 'bayt': 12}
{'yol': 'sozlesme.pdf', 'uzanti': '.pdf', 'tur': 'zip (docx, xlsx, pptx olabilir)', 'bayt': 145}
```

`pathlib.Path.rglob("*")` klasörü alt klasörleriyle birlikte dolaşıyor; `sorted` sırayı her çalıştırmada aynı tutuyor. `klasoru_yukle` bir üreteç (**generator**) fonksiyonudur: `return` yerine `yield` kullandığı için bütün dosyaları belleğe toplamaz, her seferinde bir kayıt üretir. Bu, yüz binlerce dosyalık bir klasörde önemlidir. Dosya önce boyutuna bakılarak süzülüyor, sonra yalnızca ilk sekiz baytı okunuyor; dosyanın tamamını okumak ayrıştırma adımına kalıyor.

`sozlesme.pdf` uzantısına rağmen ZIP olarak tanındı. Bu dosya PDF ayrıştırıcısına gönderilseydi hata verir ya da boş metin döndürürdü. ZIP imzası tek başına "DOCX" demek değildir; arşivin içinde `word/document.xml` olup olmadığına bakmak ayrıştırıcının işidir. Metin dosyalarının çoğunun bir imzası yoktur; `iade.txt` yalnızca başındaki UTF-8 bayt sırası işareti (aşağıda anlatılıyor) sayesinde tanındı.

## Karakter kodlaması ve bozuk Türkçe harfler

Bir metin dosyası, karakterlerin baytlara nasıl çevrildiğini anlatan bir karakter kodlamasıyla (**character encoding**) yazılır. Bugün metinlerin çoğu UTF-8'dir. Ama eski sistemlerden gelen Türkçe belgeler hala başka kodlamalarla karşınıza çıkar. Python belgelerinin standart kodlamalar tablosu Türkçe için üç kodlama listeler: `cp1254` (Windows'un Türkçe kod sayfası, diğer adı `windows-1254`), `iso8859_9` (diğer adı `latin5`) ve DOS döneminden kalma `cp857`.

Yanlış kodlamayla çözülen metin hata vermeyebilir; sessizce bozulur. Aşağıdaki kod aynı cümleyi üç biçimde baytlara çeviriyor ve yanlış çözüldüğünde ne olduğunu gösteriyor.

```python
metin = "Işık ve şeker ürünlerinde iade süresi 14 gündür."

utf8 = metin.encode("utf-8")
utf8_bom = metin.encode("utf-8-sig")
eski = metin.encode("cp1254")  # Türkçe Windows kod sayfası

print(len(metin), len(utf8), len(utf8_bom), len(eski))
print("UTF-8 baytları cp1254 sanılırsa:", utf8.decode("cp1254")[:24])
try:
    eski.decode("utf-8")
except UnicodeDecodeError as h:
    print("cp1254 baytları UTF-8 sanılırsa:", h.reason, "konum", h.start)
print("errors='replace' ile:", eski.decode("utf-8", errors="replace")[:24])
print("BOM'lu metin 'utf-8' ile:", repr(utf8_bom.decode("utf-8")[:4]))
print("BOM'lu metin 'utf-8-sig' ile:", repr(utf8_bom.decode("utf-8-sig")[:4]))


def coz(bayt):
    try:
        return bayt.decode("utf-8-sig"), "utf-8"
    except UnicodeDecodeError:
        return bayt.decode("cp1254"), "cp1254 (yedek, kontrol edilmeli)"


for b in (utf8, utf8_bom, eski):
    cozulen, kodlama = coz(b)
    print(cozulen == metin, kodlama)
```

```text
48 56 59 48
UTF-8 baytları cp1254 sanılırsa: IÅŸÄ±k ve ÅŸeker Ã¼rÃ¼nl
cp1254 baytları UTF-8 sanılırsa: invalid start byte konum 1
errors='replace' ile: I��k ve �eker �r�nlerind
BOM'lu metin 'utf-8' ile: '\ufeffIşı'
BOM'lu metin 'utf-8-sig' ile: 'Işık'
True utf-8
True utf-8
True cp1254 (yedek, kontrol edilmeli)
```

Satır satır bakalım:

- **Uzunluklar:** 48 karakterlik metin UTF-8'de 56 bayt tutuyor, çünkü "ş", "ı", "ü" gibi harfler UTF-8'de ikişer bayttır. cp1254'te her karakter tek bayttır (48). BOM'lu UTF-8, başa üç bayt ekliyor (59).
- **UTF-8 baytlarını cp1254 sanmak:** "Işık", "IÅŸÄ±k" oluyor. Hata yok, yalnızca çöp metin var. Bu bozulmaya Japonca kökenli bir sözcükle mojibake denir ve "Ã¼", "ÅŸ" gibi kalıplarla kendini belli eder. Bu metin indekse girerse "şeker" araması onu hiç bulmaz.
- **cp1254 baytlarını UTF-8 sanmak:** Katı (**strict**) çözme ilk Türkçe harfte (`ş`, konum 1) hata veriyor. Bu iyi bir şeydir: hata, yanlış kodlamayı fark etmenizi sağlar.
- **`errors="replace"`:** Python belgelerine göre çözülemeyen her bayt U+FFFD (yerine geçme karakteri, ekranda `�`) ile değiştirilir. Hata kaybolur, ama bilgi de kaybolur. Yükleyicide bu ayarı kullanırsanız, en azından metindeki `�` sayısını sayıp kayda yazın.
- **BOM:** Bayt sırası işareti (**byte order mark**, BOM), bazı Windows programlarının UTF-8 dosyaların başına koyduğu üç bayttır (`EF BB BF`). `utf-8` ile çözülürse metnin başında görünmez bir `\ufeff` karakteri kalır; ilk sözcük artık aramada eşleşmez. Python belgelerine göre `utf-8-sig` çözerken bu baytları varsa atlar. Aynı belgeler UTF-8'de BOM kullanımının önerilmediğini de not eder; siz yazarken eklemeyin, okurken toleranslı olun.

`coz` fonksiyonu bu dersleri bir sıraya koyuyor: önce `utf-8-sig` ile katı çözmeyi deniyor (BOM'u da halleder), başarısız olursa cp1254'e düşüyor ve bunu kayda işaretliyor. cp1254'ün sonda olmasının nedeni şudur: tek baytlı bir kodlama olduğu için neredeyse her bayt dizisini hatasız çözer, yani "çözüldü" demek "doğru çözüldü" demek değildir. Katı UTF-8 ise rastgele baytlarda çok hızlı hata verir; başarılı olduysa metin büyük olasılıkla gerçekten UTF-8'dir.

<RagDocumentLoadingEncodingDiagram />

Web sayfalarında ve e-postalarda kaynak, kodlamayı kendisi bildirir: HTTP cevabının `Content-Type` başlığındaki `charset` değeri ya da HTML'in içindeki beyan gibi. Bildirilen kodlamayı denemek iyi bir başlangıçtır, ama yanlış da olabilir; çözme başarısız olursa bir sonraki adıma geçin. Hangi yolu izlerseniz izleyin, kullanılan kodlamayı belge kaydına yazın. Bozuk karakterli bir cevap gördüğünüzde ilk bakacağınız yer burasıdır.

::: tip Akılda tutun
Önce BOM'a, sonra bildirilen kodlamaya, sonra katı UTF-8'e bakın; eski kod sayfalarını en sona bırakın ve işaretleyin. `errors="replace"` kullanıyorsanız `�` sayısını kaydedin; sessiz bozulma, gürültülü hatadan kötüdür.
:::

## Web sayfalarından yüklemek: robots.txt

Web sayfalarını yüklerken başkasının sunucusunu kullanırsınız; bunun kuralları vardır. Robots Exclusion Protocol, Eylül 2022'de RFC 9309 olarak standartlaştı. RFC'ye göre kurallar sitenin kök dizinindeki `robots.txt` dosyasında durur. Dosya, `user-agent` satırlarıyla başlayan gruplardan ve her grubun `allow` ve `disallow` kurallarından oluşur. Bir tarayıcının adıyla eşleşen bir grup varsa o grubun kuralları uygulanır; hiçbir grup eşleşmezse `*` grubu uygulanır. Bir yol için en uzun eşleşen kural kazanır.

RFC'nin hata durumlarındaki kuralları da önemlidir: `robots.txt` 400'lü bir hata verirse (örneğin 404) dosya "yok" sayılır ve tarayıcı her yere erişebilir; 500'lü bir hata verirse tarayıcı **her şeyin yasak olduğunu** varsaymalıdır. Dosya önbelleğe alınabilir, ama erişilemediği durumlar dışında 24 saatten eski bir kopyaya dayanılmamalıdır.

Python'un `urllib.robotparser` modülü bu dosyayı okur. Aşağıdaki kod ağ kullanmadan, `parse` metoduyla satırları doğrudan veriyor. Dosyada iki grup var: herkes için bir genel grup ve `OrnekRAGBotu` adlı tarayıcıya özel bir grup.

```python
import urllib.robotparser

robots_txt = """
User-agent: *
Disallow: /hesabim/
Disallow: /arama
Allow: /yardim/
Crawl-delay: 2

User-agent: OrnekRAGBotu
Disallow: /yardim/arsiv/
""".splitlines()

rp = urllib.robotparser.RobotFileParser()
rp.parse(robots_txt)

for yol in ["/yardim/iade", "/yardim/arsiv/2019-iade", "/hesabim/siparisler", "/arama?q=iade"]:
    adres = "https://destek.example.com" + yol
    print(f"{yol:28} genel={rp.can_fetch('*', adres)!s:5}  OrnekRAGBotu={rp.can_fetch('OrnekRAGBotu', adres)}")
print("genel bekleme (sn):", rp.crawl_delay("*"))
```

```text
/yardim/iade                 genel=True   OrnekRAGBotu=True
/yardim/arsiv/2019-iade      genel=True   OrnekRAGBotu=False
/hesabim/siparisler          genel=False  OrnekRAGBotu=True
/arama?q=iade                genel=False  OrnekRAGBotu=True
genel bekleme (sn): 2
```

`can_fetch(tarayici_adi, adres)` bir adresin taranıp taranamayacağını söylüyor. Sonuçların ilginç kısmı üçüncü ve dördüncü satırlar: genel tarayıcılar için yasak olan `/hesabim/` ve `/arama`, `OrnekRAGBotu` için serbest. Nedeni RFC'deki kuraldır: tarayıcının adıyla eşleşen bir grup varsa **yalnızca** o grup uygulanır; `*` grubu onun üzerine eklenmez. Site sahibi `OrnekRAGBotu` grubunu yazarken genel kuralları tekrarlamayı unutmuş. Bu bir sitenin hatasıdır, ama tarayıcınızın davranışını anlamak için bilmeniz gerekir. `crawl_delay` ise sitenin istekler arasında beklenmesini istediği saniye sayısını döndürüyor; `Crawl-delay` RFC 9309'un tanımladığı bir alan değildir, ama yaygındır ve uymak sunucuya karşı nazik bir davranıştır.

RFC 9309'un güvenlik bölümü bir şeyi açıkça söyler: bu kurallar bir erişim yetkilendirmesi değildir. `robots.txt` size "girme" dese de sayfa açık olabilir, "gir" dese de sayfayı indekslemeniz uygun olmayabilir (kişisel veri, telif hakkı, kullanım koşulları). Kendi şirketinizin sitesini indeksliyorsanız tarayıcınıza adıyla bir grup açın; başka sitelerde kullanım koşullarını da okuyun.

Web sayfası yüklemenin iki pratik sorunu daha vardır. Birincisi, bazı sayfaların içeriği HTML'de değil, tarayıcıda çalışan JavaScript ile sonradan yüklenir; düz bir HTTP isteği bu sayfalarda boş bir iskelet getirir. İkincisi, aynı sayfa farklı adreslerle gelebilir (`?utm_source=...` gibi izleme parametreleri, sonda `/` olan ve olmayan adresler). Adresi kanonik bir biçime getirmeden kaynak kimliği yaparsanız aynı sayfa indekse birkaç kez girer ([Belge tekilleştirme](./document-deduplication)).

## Veritabanlarından yüklemek: satırdan belgeye

Ürün bilgisi, sipariş kuralları ya da SSS cevapları çoğu zaman bir veritabanında durur. Bir satır tek başına belge değildir; sütun adları ve değerlerden, getirmede eşleşebilecek ve modelin okuyabileceği bir metin kurmanız gerekir. Aşağıdaki kod bellekte bir SQLite tablosu kuruyor, her satırı bir cümle şablonuyla metne çeviriyor ve tabloyu sayfa sayfa okuyor.

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE urun (id INTEGER PRIMARY KEY, ad TEXT, kategori TEXT, "
           "garanti_ay INTEGER, iade_gun INTEGER, guncelleme TEXT)")
db.executemany("INSERT INTO urun VALUES (?, ?, ?, ?, ?, ?)", [
    (101, "Kablosuz kulaklık", "elektronik", 24, 14, "2026-11-02"),
    (102, "Çelik termos", "mutfak", 12, 30, "2026-10-18"),
    (103, "Hediye kartı", "dijital", None, None, "2026-09-30"),
])


def satirdan_belge(satir):
    id_, ad, kategori, garanti, iade, guncelleme = satir
    cumleler = [f"{ad} ({kategori} kategorisi)."]
    if garanti is not None:
        cumleler.append(f"Garanti süresi {garanti} aydır.")
    if iade is not None:
        cumleler.append(f"İade süresi {iade} gündür.")
    else:
        cumleler.append("Bu ürün iade edilemez.")
    return {
        "kimlik": f"db:urun/{id_}",
        "metin": " ".join(cumleler),
        "ust_veri": {"tablo": "urun", "guncelleme": guncelleme},
    }


def sayfa_sayfa_oku(db, son_guncelleme, sayfa_boyu=2):
    son_id = 0
    while True:
        satirlar = db.execute(
            "SELECT * FROM urun WHERE guncelleme > ? AND id > ? ORDER BY id LIMIT ?",
            (son_guncelleme, son_id, sayfa_boyu)).fetchall()
        if not satirlar:
            return
        for satir in satirlar:
            yield satirdan_belge(satir)
        son_id = satirlar[-1][0]


for belge in sayfa_sayfa_oku(db, "2026-09-01"):
    print(belge["kimlik"], "|", belge["metin"], "|", belge["ust_veri"]["guncelleme"])
print("---")
print([b["kimlik"] for b in sayfa_sayfa_oku(db, "2026-10-31")])
```

```text
db:urun/101 | Kablosuz kulaklık (elektronik kategorisi). Garanti süresi 24 aydır. İade süresi 14 gündür. | 2026-11-02
db:urun/102 | Çelik termos (mutfak kategorisi). Garanti süresi 12 aydır. İade süresi 30 gündür. | 2026-10-18
db:urun/103 | Hediye kartı (dijital kategorisi). Bu ürün iade edilemez. | 2026-09-30
---
['db:urun/101']
```

Üç ayrıntıya dikkat edin. **Boş değerler anlamlıdır:** hediye kartının `iade_gun` değeri `NULL`; şablon bunu "Bu ürün iade edilemez." diye yazıyor. Boş alanı metinden atlamak, "hediye kartı iade edilir mi?" sorusunu cevapsız bırakırdı. Ama bu çeviri bir iş kuralıdır; `NULL` değerinin "iade edilemez" mi yoksa "bilgi girilmemiş" mi demek olduğunu veritabanının sahibine sorun. **Kimlik tablodan ve birincil anahtardan gelir:** `db:urun/101`, satır güncellendiğinde aynı kalır, böylece [Belge güncelleme](./document-updates) eski parçaları bulup değiştirebilir. **Artımlı okuma:** `guncelleme > ?` koşulu yalnızca son alımdan sonra değişen satırları getiriyor; ikinci çağrıda yalnızca Kasım'da güncellenen kulaklık geldi.

`sayfa_sayfa_oku`, tabloyu ikişer satırlık sayfalarla okuyor. Her sayfada `id > son_id` koşulu kullanılıyor; buna anahtar tabanlı sayfalama (**keyset pagination**) denir. `OFFSET` ile sayfalamanın aksine, okuma sırasında tabloya yeni satır eklense bile satır atlanmaz ya da iki kez okunmaz. Fonksiyon bir üreteç olduğu için milyonlarca satırlık bir tablo da bellekte tutulmadan işlenir.

## API'lerden yüklemek

Destek sistemleri, wiki'ler ve proje yönetim araçları içeriklerini genellikle bir HTTP API'siyle sunar. Yukarıdaki veritabanı örneğinin üç fikri burada da geçerlidir: sayfa sayfa okuma (API'ler genellikle bir sonraki sayfanın imlecini döndürür), değişiklik zamanına göre artımlı okuma ve kalıcı bir kaynak kimliği.

API'lere özgü olan hız sınırlarıdır. Çok fazla istek gönderdiğinizde API genellikle HTTP 429 (**Too Many Requests**) döndürür ve çoğu zaman ne kadar beklemeniz gerektiğini bir başlıkla bildirir. Bu bir geçici hatadır; [Veri alımı](./data-ingestion) sayfasındaki yeniden deneme kalıbıyla ele alınır. API'nin döndürdüğü JSON'da belgenin metni genellikle tek bir alandadır, ama başlık, yazar, etiketler ve yetki bilgisi başka alanlardadır. Bu alanları atmayın; [Belge üst verisi](./document-metadata) olarak kayda yazın.

## Hazır yükleyiciler: tarihli not

RAG çerçeveleri çok sayıda hazır yükleyici sunar. LangChain belgelerine göre (Aralık 2026) her yükleyici aynı arayüzü uygular: `load()` bütün belgeleri bir kerede yükler, `lazy_load()` onları akış halinde, birer birer verir ve büyük veri kümeleri için önerilir. Yukarıdaki üreteç fonksiyonları `lazy_load()` fikrinin aynısıdır. Aynı belgeler, `langchain_community` paketindeki `PyPDFLoader`, `TextLoader` ve `JSONLoader` gibi eski yükleyicilerin bakımının yapılmadığını ve yeni işlerde kullanılmaması gerektiğini, bunların yerine `langchain-docling` ve `langchain-unstructured` gibi ortak paketlerin önerildiğini yazar. Bir yükleyici seçerken bakımının sürüp sürmediğine bakın; yükleyiciler, kaynak sistemlerin API'leri değiştikçe en sık bozulan bileşenlerdir.

## Tuzaklar ve güvenlik

::: warning Kodlamayı varsaymak
`open(yol)` kodlama belirtilmeden çağrıldığında kullanılan kodlama Python sürümüne ve işletim sistemine bağlıdır. PEP 686'ya göre UTF-8 modu ancak Python 3.15'te varsayılan oldu; daha eski sürümlerde varsayılan kodlama platforma bağlıydı ve bu değişiklik en çok Windows kullanıcılarını etkiledi. Bu sitenin örnekleri Python 3.10 ve sonrasında çalışacak biçimde yazıldığı için, bir makinede doğru okunan dosya başka bir makinede bozuk okunabilir. Metin dosyalarını her zaman `open(yol, encoding="utf-8")` gibi kodlamayı açıkça belirterek okuyun ve kullanılan kodlamayı kayda yazın.
:::

::: warning Aynı belgeyi iki yoldan yüklemek
Aynı PDF hem paylaşılan klasörde hem wiki'de ek olarak durabilir; aynı web sayfası iki adresten gelebilir. Kaynak kimliği yalnızca yükleme yolundan türetilirse, belge indekse iki kez girer ve getirmede ilk k sonucun iki yerini aynı metin kaplar. Kimliği kanonik bir biçime getirin (adres parametrelerini ayıklayın) ve içerik özetiyle [Belge tekilleştirme](./document-deduplication) yapın.
:::

::: danger Kullanıcının verdiği adresleri yüklemek (SSRF)
"Bu adresteki belgeyi de indeksle" özelliği, sunucunuzun kullanıcının seçtiği bir adrese istek göndermesi demektir. Saldırgan bu özelliği iç ağdaki adreslere (`http://localhost`, `10.x.x.x`) ya da bulut sağlayıcısının üst veri adresine (`169.254.169.254`) istek göndermek için kullanabilir; buna sunucu taraflı istek sahteciliği (**server-side request forgery**, SSRF) denir ve yüklenen cevap indekse, oradan da cevaplara girer. OWASP'ın SSRF önleme rehberi şunları önerir: mümkünse yalnızca izin verilen alan adlarına istek gönderin; adresi çözdükten sonra çıkan IP adresinin özel, döngü ya da bağlantı yerel (**link-local**) bir adres olmadığını denetleyin ve bağlantıyı bu denetlenmiş adrese kurun; yönlendirmeleri izlemeyin ya da her yönlendirmede denetimi tekrarlayın; yalnızca `http` ve `https` şemalarına izin verin. Bu önlemler, isteğin gideceği yeri kullanıcının değil, sizin kuralınızın belirlemesini sağlar.
:::

::: danger Bağlayıcı kimlik bilgileri ve yetkiler
Bir bağlayıcının kaynak sisteme bağlanmak için kullandığı hesap, çoğu zaman bütün belgeleri okuyabilen güçlü bir hesaptır. Bu hesabın anahtarı sızarsa saldırgan bütün kaynağa erişir; yetkisi fazlaysa (yazma, silme) zarar büyür. Bağlayıcıya yalnızca okuma yetkisi verin, anahtarları kodda değil bir gizli bilgi deposunda tutun ve düzenli olarak yenileyin. Bağlayıcının her şeyi okuyabilmesi, kullanıcının her şeyi görebileceği anlamına gelmez: her belgenin kaynaktaki yetki listesini de yükleyip kayda yazın, getirme bu listeyle filtrelenmelidir ([Veri alımı](./data-ingestion), [RAG'de üst veri filtreleme](./metadata-filtering)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Yükleyici | loader | Bir kaynaktan belgenin baytlarını ya da metnini alan bileşen. |
| İmza baytları | magic bytes | Dosya türünü belirten, dosyanın başındaki sabit baytlar. |
| Karakter kodlaması | character encoding | Karakterlerin baytlara çevrilme kuralı (UTF-8, cp1254). |
| Bayt sırası işareti | byte order mark (BOM) | Bazı UTF-8 dosyaların başındaki `EF BB BF` baytları. |
| Mojibake | mojibake | Yanlış kodlamayla çözülmüş, bozuk görünen metin. |
| Üreteç | generator | Değerleri `yield` ile birer birer üreten fonksiyon. |
| Anahtar tabanlı sayfalama | keyset pagination | Bir sonraki sayfayı son görülen anahtardan sonrası olarak istemek. |
| Sunucu taraflı istek sahteciliği | server-side request forgery (SSRF) | Sunucuyu saldırganın seçtiği bir adrese istek göndermeye zorlamak. |

## Özet

::: tip Özet
- Yükleyici belgeyi kaynağından alır ve bir belge kaydına çevirir; belgenin yapısını çıkarmak ayrıştırmanın işidir.
- Dosya türünü uzantıdan değil imza baytlarından bulun (`%PDF-`, `PK\x03\x04`); boyut sınırı koyun; dosyaları üreteçlerle birer birer işleyin.
- Kodlamayı şu sırayla seçin: BOM, bildirilen kodlama, katı UTF-8, en sonda işaretlenmiş bir cp1254 yedeği. Yanlış kodlama hata vermeden metni bozar.
- Web'de `robots.txt` kurallarına (RFC 9309) uyun: tarayıcınıza özel bir grup varsa yalnızca o uygulanır; 500'lü hata "her şey yasak" demektir. Bu kurallar yetkilendirme değildir.
- Veritabanı satırlarını anlamlı cümlelere çevirin, boş değerlerin anlamını kaynağa sorun, birincil anahtarla kalıcı kimlik verin ve anahtar tabanlı sayfalamayla okuyun.
- API'lerde sayfalama imleçlerini ve 429 hız sınırını ele alın; başlık, yazar ve yetki alanlarını kayda yazın.
- Kullanıcının verdiği adresleri SSRF'e karşı denetleyin; bağlayıcılara yalnızca okuma yetkisi verin ve belge yetkilerini kayda yazın.
:::

## Kaynaklar

- [Python belgeleri: codecs, Standard Encodings](https://docs.python.org/3/library/codecs.html)
- [Python belgeleri: urllib.robotparser](https://docs.python.org/3/library/urllib.robotparser.html)
- [PEP 686: Make UTF-8 mode default](https://peps.python.org/pep-0686/)
- [RFC 9309: Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309.html)
- [LangChain: Document loaders](https://docs.langchain.com/oss/python/integrations/document_loaders)
- [OWASP: Server-Side Request Forgery Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html)
