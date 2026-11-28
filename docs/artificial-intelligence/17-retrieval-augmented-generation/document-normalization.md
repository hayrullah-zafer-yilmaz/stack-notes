---
title: Belge normalleştirme (Document Normalization)
description: "RAG veri alımında belge normalleştirme; temizlemeden farkı, metin farklarının kaynakları (bitişik harfler, yumuşak tire, bölünmez boşluk, satır sonları, ayrık Unicode biçimi), saklanan metinde NFC ve yalnızca eşleşme anahtarında NFKC (UAX #15), boşluk ve satır sonu normalleştirmesi ve satır sonu tireleri, Türkçe İ ve I harflerinin küçük ve büyük harfe çevrilmesi ve İngilizce metinde yan etkisi, normalleştirmenin karakter konumlarını kaydırması ve konum haritası, hangi kopyaya hangi normalleştirme, görünmez karakterler."
---

# Belge normalleştirme (Document Normalization)

İki metin ekranda birebir aynı görünebilir ama bilgisayar için farklı olabilir: birinde "ş" tek bir karakterdir, ötekinde "s" ile ayrı bir çengel işaretidir; birinde sözcükler sıradan boşlukla, ötekinde bölünmez boşlukla ayrılmıştır. Bu farklar RAG'de sessiz hatalara yol açar: anahtar sözcük araması eşleşmez, tekilleştirme aynı belgeyi iki kez alır, atıf doğrulaması doğru bir alıntıyı "bulunamadı" diye reddeder. Belge normalleştirme, bu farkları tek bir düzene indirir. Bu sayfada farkların nereden geldiğini, hangisinin nasıl giderileceğini ve hangi metin kopyasına ne kadar normalleştirme uygulanacağını göreceksiniz.

::: info Bu konuda
- Normalleştirme nedir, temizlemeden farkı
- Farklar nereden gelir?
- Unicode biçimleri: saklamada NFC, eşleşmede NFKC
- Boşluklar ve satır sonları
- Türkçe büyük ve küçük harf
- Normalleştirme konumları kaydırır
- Hangi kopyaya hangi normalleştirme?
- Tuzaklar ve güvenlik
:::

## Normalleştirme nedir, temizlemeden farkı

Belge normalleştirme (**document normalization**), aynı içeriğin farklı yazımlarını tek bir biçime getirmektir. Normalleştirme metnin **anlamını değiştirmez**, yalnızca yazımını tek tipe indirir: "ş"nin iki farklı kodlanışı tek kodlamaya, üç ardışık boşluk tek boşluğa, Windows satır sonu tek bir satır sonu karakterine iner.

[Belge temizleme](./document-cleaning) ise metnin bir kısmını **atar**: sayfa numaralarını, menüleri, her sayfada tekrar eden alt bilgileri. İkisi sık karıştırılır ama sıraları ve riskleri farklıdır. Normalleştirme önce gelir, çünkü temizleme kuralları (örneğin "bu satır her sayfada tekrar ediyor mu?") ancak aynı metin aynı baytlarla yazıldığında güvenilir çalışır. Adımların sırası [Belge ön işleme](./document-preprocessing) sayfasında ele alınıyor.

Bu sayfadaki konuların bir kısmını önceki bölümlerde gördünüz: NFC ve NFD biçimleri [Tokenizasyon hattı](../10-large-language-models/tokenization-pipeline), NFKC ve görünmez karakterler [Düşmanca prompt'lar](../15-prompt-engineering/adversarial-prompting), Türkçe İ ve I sorunu [Tam metin araması](../16-embeddings-and-vector-databases/full-text-search) sayfasında anlatıldı. Burada bunları kısaca hatırlatıp RAG'in veri alımına özgü sorulara odaklanıyoruz: hangi metne, ne kadar ve hangi sırayla?

::: tip Akılda tutun
Normalleştirme yazımı tek tipe indirir, anlamı değiştirmez; temizleme metnin bir kısmını atar. Önce normalleştirin, sonra temizleyin.
:::

## Farklar nereden gelir?

Aynı metnin farklı baytlarla gelmesinin nedenleri çoğu zaman belgenin geçtiği araçlardır:

<RagDocumentNormalizationSourcesDiagram />

- **PDF'ler:** Dizgi programları "fi", "fl" gibi harf çiftlerini tek bir bitişik glifle (**ligature**) yazabilir; metin çıkarıldığında "fiyat" sözcüğü `U+FB01` karakteriyle başlar ve "fiyat" aramasıyla eşleşmez. Satır sonunda bölünen sözcükler "için-" ve "de" diye iki parçaya ayrılır. Sayfa sınırları çoğu zaman sayfa sonu karakteriyle (`\f`) işaretlenir.
- **Word belgeleri:** Yumuşak tire (`U+00AD`, **soft hyphen**) yalnızca satır sonuna denk gelirse görünen, sözcüğün içindeki bir bölme önerisidir; metinde görünmez ama karşılaştırmayı bozar. "5 TL" gibi ifadelerde bölünmez boşluk (`U+00A0`) sık kullanılır.
- **Windows araçları:** Satır sonunu iki karakterle (`\r\n`) yazar; Unix kökenli araçlar tek karakterle (`\n`).
- **Ayrık biçim:** Bazı araçlar "ş" harfini "s" ile birleşen çengel (`U+0327`) olarak, yani NFD biçiminde üretir.
- **Web sayfaları:** `&nbsp;` bölünmez boşluğa dönüşür; sıfır genişlikli boşluk (`U+200B`) gibi görünmez karakterler metne karışabilir.

Bu farkların ortak özelliği, ekranda görünmemeleridir. Bir sorunu ararken metne gözle bakmak yetmez; şüpheli metnin karakterlerini kod noktalarıyla yazdırın.

## Unicode biçimleri: saklamada NFC, eşleşmede NFKC

Unicode, aynı görünen metnin birden çok kod noktası dizisiyle yazılabildiğini kabul eder ve bunları tek biçime indirmek için dört normalleştirme biçimi tanımlar. Unicode'un bu konudaki teknik raporu UAX #15'tir (Unicode 18.0.0 için 58. revizyon, Ağustos 2026). Rapordaki tanımlar şöyledir: NFD kanonik ayrıştırma, NFC kanonik ayrıştırmanın ardından kanonik birleştirme, NFKD uyumluluk ayrıştırması, NFKC uyumluluk ayrıştırmasının ardından kanonik birleştirmedir.

RAG için önemli olan ayrım "kanonik" ile "uyumluluk" arasındadır. Kanonik eşdeğerlik, aynı karakterin farklı kodlanışlarıdır ("ş" ile "s" + çengel); bunları birleştirmek hiçbir bilgiyi kaybettirmez. Uyumluluk normalleştirmesi ise daha ileri gider: UAX #15'e göre NFKC ve NFKD'de birçok biçimlendirme farkı silinir. Raporun örneklerinde üst simgenin kaybolması ve "fi" bitişik harfinin "f" ve "i"ye ayrılması geçer. Aynı rapor, uyumluluk biçimlerinin rastgele metinlere "körü körüne uygulanmaması gerektiğini" açıkça yazar.

Aşağıdaki kod altı tipik girdiyi iki biçimden geçiriyor. `goster` fonksiyonu harfleri olduğu gibi, ASCII dışındaki diğer karakterleri `\uXXXX` biçiminde yazıyor; böylece görünmez farklar görünür oluyor.

```python
import unicodedata


def goster(metin):
    # Harfleri olduğu gibi, ASCII dışındaki diğer karakterleri \uXXXX olarak yazar.
    return "".join(k if k.isascii() or unicodedata.category(k).startswith("L")
                   else f"\\u{ord(k):04x}" for k in metin)


ornekler = [
    "\ufb01yat",            # "fi" bitişik harfi (PDF'lerden sık gelir)
    "s\u0327eker",          # "ş" ayrık biçimde: s + birleşen çengel
    "\uff21\uff14 kağıt",   # tam genişlikli "A4"
    "x\u00b2 + 1",          # üst simge iki
    "\u00bd kg",            # bir bölü iki kesri
    "5\u00a0TL",            # bölünmez boşluk
]

print(f"{'girdi':16} {'uzunluk':>7}  {'NFC':16} NFKC")
for metin in ornekler:
    nfc = unicodedata.normalize("NFC", metin)
    nfkc = unicodedata.normalize("NFKC", metin)
    print(f"{goster(metin):16} {len(metin):>7}  {goster(nfc):16} {goster(nfkc)}")
```

```text
girdi            uzunluk  NFC              NFKC
ﬁyat                   4  ﬁyat             fiyat
s\u0327eker            6  şeker            şeker
Ａ\uff14 kağıt          8  Ａ\uff14 kağıt    A4 kağıt
x\u00b2 + 1            6  x\u00b2 + 1      x2 + 1
\u00bd kg              4  \u00bd kg        1\u20442 kg
5\u00a0TL              4  5\u00a0TL        5 TL
```

NFC yalnızca ikinci satırı değiştirdi: ayrık yazılmış "ş" (s ile birleşen çengel; bu yüzden girdi 6 karakter) tek karaktere birleşti. Diğer satırlara dokunmadı, çünkü onlar kanonik değil, uyumluluk farklarıdır. NFKC ise hepsini değiştirdi. Bunların bir kısmı istenen sonuçtur: bitişik "ﬁ" düz "fi" oldu, tam genişlikli "Ａ4" düz "A4" oldu, bölünmez boşluk sıradan boşluk oldu. Ama iki satırda anlam değişti: "x² + 1" ifadesi "x2 + 1" oldu ve artık başka bir şey söylüyor; "½" ise "1⁄2" oldu (ortadaki karakter sıradan bölü işareti değil, `U+2044` kesir çizgisidir).

Buradan çıkan kural şudur. **Saklanan ve kullanıcıya gösterilen metne NFC uygulayın.** NFC bilgi kaybettirmez; UAX #15'in aktardığına göre W3C de web içeriği için bütün içerikte NFC'yi önerir. **NFKC'yi yalnızca eşleşme için üretilen anahtarlarda kullanın**: anahtar sözcük indeksine giren terimlerde, tekilleştirme özetinde. Böylece "ﬁyat" araması "fiyat" ile eşleşir, ama kullanıcıya gösterilen ve modele verilen metindeki "x²" bozulmaz. Bitişik harfler gibi bazı uyumluluk karakterlerini saklanan metinde de düzeltmek isteyebilirsiniz; bunu NFKC'nin tamamını uygulayarak değil, bu karakterleri tek tek çevirerek yapın.

::: tip Akılda tutun
Saklanan metin NFC, eşleşme anahtarı NFKC. NFKC bitişik harfleri ve tam genişlikli harfleri düzeltir, ama üst simgeleri ve kesirleri de değiştirir; anlamın önemli olduğu metne uygulamayın.
:::

## Boşluklar ve satır sonları

Python'un `str.splitlines` belgesi, satır sınırı sayılan karakterleri tek tek listeler: `\n`, `\r`, `\r\n` ile birlikte dikey sekme (`\x0b`), sayfa sonu (`\x0c`), üç ayırıcı kontrol karakteri (`\x1c`, `\x1d`, `\x1e`), `\x85` ve Unicode'un satır ayırıcısı (`\u2028`) ile paragraf ayırıcısı (`\u2029`). Bu karakterlerin hepsi gerçek belgelerde karşınıza çıkabilir. Satır sonlarını tek bir biçime (`\n`) indirmezseniz, satırlara ya da paragraflara göre bölen bir [parçalayıcı](./document-chunking) aynı metni farklı yerlerden böler.

Aşağıdaki fonksiyon bir Word belgesinden ya da PDF'ten gelmiş gibi görünen bir metni adım adım normalleştiriyor:

```python
import re
import unicodedata

ham = ("İade  ve\u00a0değişim\r\n"
       "Ürünler teslimattan sonra 14 gün için-\r\n"
       "de iade edilebilir. Değişim tale\u00adbi\u200b sipariş\r\n"
       "sayfasından açılır.\u2028\r\n\r\n\r\n"
       "Ankara-\r\nİstanbul arası kargo 2 gündür.   \r\n")


def normallestir(metin):
    metin = unicodedata.normalize("NFC", metin)
    metin = metin.replace("\r\n", "\n").replace("\r", "\n")
    metin = metin.replace("\u2028", "\n").replace("\u2029", "\n\n")
    metin = metin.replace("\u00ad", "").replace("\u200b", "")   # yumuşak tire, sıfır genişlikli boşluk
    metin = metin.replace("\u00a0", " ")                        # bölünmez boşluk
    metin = re.sub(r"(?<=[a-zçğıöşü])-\n(?=[a-zçğıöşü])", "", metin)  # satır sonu tiresi
    metin = re.sub(r"[ \t]+", " ", metin)
    metin = re.sub(r" *\n *", "\n", metin)
    metin = re.sub(r"\n{3,}", "\n\n", metin)
    return metin.strip()


temiz = normallestir(ham)
print(len(ham), "->", len(temiz))
print(repr(temiz))
```

```text
174 -> 155
'İade ve değişim\nÜrünler teslimattan sonra 14 gün içinde iade edilebilir. Değişim talebi sipariş\nsayfasından açılır.\n\nAnkara-\nİstanbul arası kargo 2 gündür.'
```

Adımların sırası önemlidir:

1. **NFC** en başta, çünkü sonraki düzenli ifadeler (`[a-zçğıöşü]` gibi) birleşik harfleri arar; ayrık "ş" bu sınıfa uymaz.
2. **Satır sonları** `\n`'e iniyor. `\r\n` önce değiştiriliyor; tek başına `\r` önce değiştirilseydi `\r\n` iki satır sonuna dönüşürdü.
3. **Görünmez karakterler** atılıyor: `"tale\u00adbi"` artık "talebi". Yumuşak tire kalsaydı "talebi" araması bu metni bulamazdı.
4. **Satır sonu tiresi** birleştiriliyor: "için-\nde" artık "içinde". Düzenli ifade, tirenin iki yanında da **küçük harf** olmasını şart koşuyor. Bu yüzden "Ankara-\nİstanbul" dokunulmadan kaldı: tireden sonra büyük harf geliyor ve bu tire sözcük bölme değil, metnin kendi tiresi. Bu kural bir sezgiseldir; "e-\nposta" gibi bir durumda tireyi yanlışlıkla silebilir. Hata oranını kendi belgelerinizde kontrol edin.
5. **Boşluklar** teke iniyor, satır başı ve sonundaki boşluklar siliniyor, üç ve daha fazla satır sonu paragraf arasına (iki satır sonu) iniyor.

Çıktıda bir şey bilerek bırakıldı: "sipariş\nsayfasından" arasındaki satır sonu. Bu, PDF'in satırı kaydırdığı yerdir ve aslında paragrafın içindedir. Tek satır sonlarını boşluğa çevirmek cazip görünür, ama aynı işlem "İade ve değişim" başlığını da altındaki paragrafa yapıştırırdı. Paragraf sınırlarını normalleştirme düzenli ifadeleriyle tahmin etmeye çalışmayın; bu bilgi [Belge ayrıştırma](./document-parsing) adımında, yapı olarak elde edilmelidir.

## Türkçe büyük ve küçük harf

Türkçede "I"nın küçüğü "ı", "İ"nin küçüğü "i"dir. Python'un `str.lower()` metodu ise belgelerine göre Unicode Standardı'nın 3.13.2 numaralı bölümündeki "varsayılan büyük küçük harf dönüşümünü" uygular; bu dönüşüm dilden bağımsızdır. Unicode'un özel harf dönüşümleri dosyası SpecialCasing.txt (18.0.0, Mayıs 2026) iki tür kural içerir. Dilden bağımsız kural, "İ" harfini (`U+0130`) "i" ile birleşen üst noktaya (`U+0069 U+0307`) çevirir. Türkçe ve Azerice için koşullu kurallar ise "İ"yi düz "i"ye, "I"yı "ı"ya çevirir ve küçük "i"nin büyüğünü "İ" yapar. Python'un dize metotları koşullu kuralları uygulamaz; sonucu [Tam metin araması](../16-embeddings-and-vector-databases/full-text-search) sayfasında gördünüz.

RAG'in veri alımında bu sorun, metnin küçük harfe çevrildiği her yerde ortaya çıkar: anahtar sözcük indeksinde, tekilleştirme anahtarlarında, üst veri değerlerinde ("İK" ve "ik" aynı departman mı?). Aşağıdaki kod üç durumu gösteriyor: tekilleştirme özeti, büyük harfe çevirme ve Türkçe kuralın İngilizce metne uygulanması.

```python
import hashlib
import unicodedata


def tr_kucuk(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


def tr_buyuk(metin):
    return metin.replace("i", "İ").replace("ı", "I").upper()


def anahtar(metin, dil):
    metin = unicodedata.normalize("NFC", metin)
    metin = tr_kucuk(metin) if dil == "tr" else metin.lower()
    return " ".join(metin.split())


def ozet(metin):
    return hashlib.sha256(metin.encode("utf-8")).hexdigest()[:8]


a, b = "İADE POLİTİKASI", "iade politikası"
print("lower()  :", ozet(" ".join(a.lower().split())), ozet(" ".join(b.lower().split())))
print("tr_kucuk :", ozet(anahtar(a, "tr")), ozet(anahtar(b, "tr")))
print("upper()  :", "istanbul ıhlamur".upper(), "| tr_buyuk:", tr_buyuk("istanbul ıhlamur"))
print("İngilizce metne Türkçe kural:", tr_kucuk("WIFI SETTINGS"), "|", anahtar("WIFI SETTINGS", "en"))
```

```text
lower()  : 9b5615b3 02cf7f66
tr_kucuk : 02cf7f66 02cf7f66
upper()  : ISTANBUL IHLAMUR | tr_buyuk: İSTANBUL IHLAMUR
İngilizce metne Türkçe kural: wıfı settıngs | wifi settings
```

- **Tekilleştirme:** "İADE POLİTİKASI" ve "iade politikası" aynı başlıktır. `lower()` ile üretilen anahtarlar farklı özetler verdi, çünkü "İ" iki karaktere (i + üst nokta) dönüştü ve "I" da "ı" yerine "i" oldu. `tr_kucuk` ile ikisi aynı özete indi. Yalnızca `lower()` kullanan bir [tekilleştirme](./document-deduplication) adımı, büyük harfle yazılmış her Türkçe başlığı ayrı bir belge sanar.
- **Büyük harf:** `upper()` "istanbul" sözcüğünü "ISTANBUL" yaptı; Türkçe okuyan biri bunu "ıstanbul"un büyüğü olarak okur. `tr_buyuk` önce "i"yi "İ"ye, "ı"yı "I"ya çeviriyor. Büyük harfe çevirme RAG'de daha seyrek gerekir (örneğin başlık karşılaştırmalarında), ama gerektiğinde aynı sorun vardır.
- **İngilizce metin:** Son satır madalyonun öbür yüzü. "WIFI SETTINGS" Türkçe kuralla "wıfı settıngs" oldu; İngilizce bir sorgudaki "wifi" artık bu metinle eşleşmez. Türkçe kuralları yalnızca Türkçe metne uygulayın. Bunun için her belgenin ya da parçanın dili [Belge üst verisi](./document-metadata) olarak saklanmalı ve `anahtar` fonksiyonundaki gibi kullanılmalıdır. Türkçe ve İngilizcenin karıştığı belgelerde (ürün adları, teknik terimler) kusursuz bir çözüm yoktur; dil tespitini paragraf ya da parça düzeyinde yapmak hatayı azaltır.

::: tip Akılda tutun
Küçük harf anahtarlarında `lower()` değil, dile duyarlı bir fonksiyon kullanın: Türkçe metinde "I"yı "ı"ya, "İ"yi "i"ye önce çevirin. Ama bu kuralı yalnızca dili Türkçe olan metne uygulayın.
:::

## Normalleştirme konumları kaydırır

Normalleştirme metnin uzunluğunu değiştirir: yukarıdaki örnekte 174 karakterlik metin 155 karaktere indi. Bu, karakter konumlarına dayanan her şeyi etkiler. [Kaynak gösterme](./source-attribution) sayfasında her parçanın belgedeki karakter aralığını sakladınız; [Atıf üretme](./citation-generation) sayfasında alıntıların parçada geçip geçmediğini denetlediniz. Aralıklar normalleştirilmiş metinde hesaplandıysa ham metinde yanlış yeri gösterir, ya da tersi.

İki çözüm vardır. En basiti, **normalleştirilmiş metni belgenin tek resmi metni yapmaktır**: parçalama, aralıklar, gösterim ve atıf doğrulaması hep bu metin üzerinde yapılır; ham metin yalnızca arşivde durur. Ham belgede bir yeri göstermeniz gerekiyorsa (örneğin PDF'te vurgulamak için), normalleştirme sırasında bir konum haritası tutun: normalleştirilmiş metnin her karakterinin ham metindeki konumu.

```python
def bosluk_daralt(ham):
    # Her boşluk dizisini tek boşluğa indirir ve her çıktı karakterinin
    # ham metindeki konumunu bir listede tutar.
    cikti, harita = [], []
    onceki_bosluk = False
    for i, k in enumerate(ham):
        if k.isspace():
            if onceki_bosluk:
                continue
            k, onceki_bosluk = " ", True
        else:
            onceki_bosluk = False
        cikti.append(k)
        harita.append(i)
    return "".join(cikti), harita


ham = "İade\u00a0süresi:\n\n   teslimattan sonra   14 gün."
temiz, harita = bosluk_daralt(ham)

alinti = "teslimattan sonra 14 gün"
bas = temiz.index(alinti)
son = bas + len(alinti)
ham_bas, ham_son = harita[bas], harita[son - 1] + 1

print(repr(temiz))
print("normal metinde :", (bas, son))
print("ham metinde    :", (ham_bas, ham_son), repr(ham[ham_bas:ham_son]))
```

```text
'İade süresi: teslimattan sonra 14 gün.'
normal metinde : (13, 37)
ham metinde    : (17, 43) 'teslimattan sonra   14 gün'
```

`bosluk_daralt` her karakteri tek tek geziyor. Boşluk dizisinin ilk karakterini tek bir sıradan boşluk olarak yazıyor, gerisini atlıyor; her yazdığı karakterin ham metindeki konumunu (`i`) `harita` listesine ekliyor. `str.isspace()` bölünmez boşluğu ve satır sonlarını da boşluk sayıyor; Python belgelerine göre bir karakter, Unicode veritabanında genel kategorisi `Zs` ise ya da çift yönlü sınıfı `WS`, `B` veya `S` ise boşluktur.

Alıntı normalleştirilmiş metinde 13 ile 37 arasında bulundu. Harita, bu aralığın ham metinde 17 ile 43 arasına karşılık geldiğini söylüyor; ham dilim üç boşluğu da içeriyor, yani doğru yeri gösteriyor. Bitiş konumu için `harita[son - 1] + 1` kullanıldı: son karakterin ham konumunu bulup bir ekliyoruz, çünkü dilimin bitişi dahil değildir. Gerçek bir normalleştirmede her adım (NFC, tire birleştirme, karakter silme) haritayı güncellemelidir; bu yüzden harita tutmak, normalleştirilmiş metni resmi metin yapmaktan daha zahmetlidir.

## Hangi kopyaya hangi normalleştirme?

Tek bir normalleştirme her işe uymaz. Gösterime uygun bir metin aramaya fazla katıdır; aramaya uygun bir anahtar gösterime fazla bozuktur. Bu yüzden aynı metnin, her biri kendi amacına göre normalleştirilmiş birkaç kopyası tutulur:

<RagDocumentNormalizationCopiesDiagram />

| Kopya | Normalleştirme | Kullanıldığı yer |
| --- | --- | --- |
| Saklanan metin | NFC, satır sonu, boşluk, görünmez karakterler, satır sonu tiresi | Kullanıcıya gösterim, parçalama, gömme, prompt, atıf doğrulaması |
| Eşleşme anahtarı | Saklanan metin + dile duyarlı küçük harf + gerekirse NFKC | Anahtar sözcük indeksi ve sorgu |
| Tekilleştirme anahtarı | Eşleşme anahtarı + noktalama ve bütün boşluk farkları silinir, özeti alınır | Yinelenen belgeleri bulmak |

Gömme modeline hangi kopyanın verileceği bir tercihtir. Çoğu sistemde saklanan metin verilir: sorgu da doğal metin olarak gömülür ve önemli olan iki tarafın aynı biçimde olmasıdır. Hangi kopyanın sizin verinizde daha iyi getirdiğini kendi değerlendirme setinizle ölçün. Eşleşme anahtarı ise [Anahtar sözcükle getirme](./keyword-retrieval) gibi tam eşleşmeye dayanan yöntemler içindir.

Tablodaki en önemli kural tablonun dışında kalıyor: **sorguya da aynı fonksiyon uygulanır.** Belgeler `tr_kucuk` ile, sorgu `lower()` ile işlenirse "İade" sorgusu yine eşleşmez. Normalleştirme fonksiyonlarını tek bir modülde tanımlayın ve hem veri alımı hem [Sorgu işleme](./query-processing) aynı modülü çağırsın. Fonksiyona bir sürüm numarası verin ve bu sürümü her parçanın üst verisine yazın. Fonksiyonu değiştirdiğinizde eski anahtarlar yeni sorgularla eşleşmeyebilir; etkilenen parçaları yeniden işlemeniz gerekir ([Yeniden indeksleme](./re-indexing)).

## Tuzaklar ve güvenlik

::: warning NFKC'yi saklanan metne uygulamak
NFKC, "H₂O" formülünü "H2O", "m²" birimini "m2", "x²" ifadesini "x2" yapar. Teknik, matematiksel ya da kimyasal içerik barındıran belgelerde saklanan metne NFKC uygulamak, modelin göreceği metnin anlamını değiştirir ve cevap bu bozulmuş metne dayanır. NFKC'yi yalnızca eşleşme ve tekilleştirme anahtarlarında kullanın.
:::

::: warning Türkçe kuralları her metne uygulamak
`tr_kucuk` gibi bir fonksiyonu dili bilinmeyen bütün metinlere uygulamak, İngilizce terimleri bozar: "WIFI" "wıfı", "LINUX" "lınux" olur ve bu terimlerle yapılan aramalar sessizce başarısız olur. Dil bilgisini belge ya da parça düzeyinde saklayın ve dile duyarlı dönüşümü bu bilgiye göre seçin.
:::

::: warning Normalleştirme fonksiyonunu sessizce değiştirmek
Normalleştirme fonksiyonuna "küçük bir düzeltme" eklemek (örneğin yeni bir görünmez karakteri silmek), o andan sonra üretilen anahtarları eskilerinden farklı yapar. İndeksin bir kısmı eski, bir kısmı yeni anahtarla kalırsa, aynı sorgu bazı belgeleri bulur bazılarını bulamaz; tekilleştirme de aynı belgeyi "değişmiş" sanar. Fonksiyona sürüm verin, sürümü üst veriye yazın ve değişiklikten sonra etkilenen parçaları yeniden işleyin.
:::

::: danger Görünmez karakterler ve benzer görünen harfler
Sıfır genişlikli karakterler, etiket karakterleri ve başka alfabelerden benzer görünen harfler (Kiril "а" ile Latin "a" gibi), bir belgenin içine insanın göremeyeceği talimatlar saklamak ya da bir süzgeci atlatmak için kullanılabilir. Normalleştirmenin görünmez karakterleri silmesi işe yarar, ama tek başına yetmez: Kiril harfleri NFKC'den sonra da Latin harfe dönmez. Veri alımında Unicode'un biçimlendirme kategorisindeki (`Cf`) karakterleri sayıp kaydedin, bir sözcükte alfabe karışımı olan belgeleri işaretleyin ve bu belgeleri incelemeye gönderin. Silmeden önce saymak önemlidir: silinen bir saldırı izi bırakmaz, sayılan bir saldırı fark edilir. Teknikler ve tespit kodu [Düşmanca prompt'lar](../15-prompt-engineering/adversarial-prompting) sayfasında; bu tür metnin modele ulaştıktan sonraki etkisi [İstem enjeksiyonu](../15-prompt-engineering/prompt-injection) sayfasında anlatılıyor.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Belge normalleştirme | document normalization | Aynı içeriğin farklı yazımlarını tek biçime getirmek. |
| Kanonik eşdeğerlik | canonical equivalence | Aynı karakterin farklı kod noktası dizileriyle yazılması. |
| Uyumluluk normalleştirmesi | compatibility normalization | Biçimlendirme farklarını da silen NFKC ve NFKD biçimleri. |
| Bitişik harf | ligature | "fi" gibi iki harfin tek glif olarak yazılması. |
| Yumuşak tire | soft hyphen | Yalnızca satır sonunda görünen bölme önerisi (U+00AD). |
| Satır sonu tiresi | end-of-line hyphenation | Satır sonunda bölünen sözcüğün tiresi. |
| Konum haritası | offset map | Normalleştirilmiş metnin karakterlerini ham metindeki konumlara bağlayan liste. |
| Eşleşme anahtarı | match key | Arama ve karşılaştırma için daha sert normalleştirilmiş kopya. |

## Özet

::: tip Özet
- Normalleştirme yazımı tek tipe indirir, anlamı değiştirmez; temizleme ise metnin bir kısmını atar. Önce normalleştirme gelir.
- Farklar araçlardan gelir: PDF'ten bitişik harfler ve satır sonu tireleri, Word'den yumuşak tire ve bölünmez boşluk, Windows'tan `\r\n`, bazı araçlardan ayrık "ş", web'den görünmez karakterler.
- Saklanan metne NFC, eşleşme anahtarlarına gerekirse NFKC uygulayın. UAX #15'e göre uyumluluk biçimleri rastgele metne körü körüne uygulanmamalıdır; NFKC "x²"yi "x2" yapar.
- Satır sonlarını `\n`'e indirin, görünmez karakterleri atın, boşlukları teke indirin, satır sonu tirelerini yalnızca iki yanda küçük harf varken birleştirin. Paragraf sınırlarını ayrıştırmadan alın.
- Python'un `lower()` ve `upper()` metotları dilden bağımsızdır; Türkçe metinde İ ve I'yı önce elle çevirin, ama bu kuralı İngilizce metne uygulamayın.
- Normalleştirme konumları kaydırır. Normalleştirilmiş metni resmi metin yapın ya da bir konum haritası tutun.
- Saklanan metin, eşleşme anahtarı ve tekilleştirme anahtarı için ayrı kopyalar tutun; sorguya aynı fonksiyonu uygulayın ve fonksiyona sürüm verin.
- Görünmez karakterleri silmeden önce sayıp kaydedin; alfabe karışımı olan belgeleri inceleyin.
:::

## Kaynaklar

- [Unicode: UAX #15, Unicode Normalization Forms](https://unicode.org/reports/tr15/)
- [Unicode: SpecialCasing.txt](https://www.unicode.org/Public/UCD/latest/ucd/SpecialCasing.txt)
- [Python belgeleri: Built-in Types (str.lower, str.splitlines, str.isspace)](https://docs.python.org/3/library/stdtypes.html)
