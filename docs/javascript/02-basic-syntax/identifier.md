---
title: Tanımlayıcı (Identifier)
description: Tanımlayıcının ne olduğu, ilk ve sonraki karakter kuralları, Unicode ID_Start/ID_Continue, Türkçe karakterli ve \u kaçışlı adlar, $ ve _ gelenekleri, geçersiz adların hata mesajları, adlandırma gelenekleri, özel alan adları (#ad) ve tanımlayıcı ile özellik adı farkı.
---

# Tanımlayıcı (Identifier)

Programda bir değere, fonksiyona ya da sınıfa ulaşmak için ona bir ad verirsiniz. Bu adlara **tanımlayıcı** (**identifier**) denir: `let toplam = 0` satırındaki `toplam`, `function selamla() {}` satırındaki `selamla` birer tanımlayıcıdır. Motor için bir tanımlayıcı, belirli kurallara uyan bir karakter dizisinden ibarettir; anlamını ona siz verirsiniz.

::: info Bu konuda
- Tanımlayıcının ne olduğu ve motorun onu nasıl gördüğü
- Yazım kuralları: ilk karakter, sonraki karakterler ve standarttaki dilbilgisi
- Unicode: `ID_Start` ve `ID_Continue`, emoji, normalleştirme
- Türkçe karakterli adlar neden geçerli ama neden önerilmez?
- `\u` kaçışıyla yazılan adlar
- `$` ve `_` karakterlerinin gelenekleri
- Geçersiz ad örnekleri ve aldıkları hata mesajları
- Adlandırma gelenekleri: camelCase, PascalCase, UPPER_SNAKE_CASE; kebab-case neden olmaz?
- Özel alan adları: `#ad`
- Tanımlayıcı ile özellik adı (**property name**) farkı: `obj.class` neden geçerli?
- İyi ad seçme ilkeleri
:::

## Tanımlayıcı nedir?

Tanımlayıcı, programdaki bir şeye verilen addır. Aşağıdaki satırların hepsinde tanımlayıcılar vardır:

```js
let kullaniciAdi = 'Ada'          // değişken adı
const KDV_ORANI = 0.2             // sabit adı
function fiyatHesapla(tutar) {    // fonksiyon adı ve parametre adı
  return tutar * (1 + KDV_ORANI)  // ada başvuru (reference)
}
class Sepet {}                    // sınıf adı
dis: for (const x of [1, 2]) {    // etiket (label) adı ve döngü değişkeni
  break dis
}
```

Tanımlayıcılar programda üç rolde görünür:

| Rol | Açıklama | Örnek |
| --- | --- | --- |
| Bağlama adı (**binding identifier**) | Bir adı ilk kez ortaya çıkarır; bildirim (**declaration**) ya da parametre. | `let toplam`, `function selamla(ad)` |
| Başvuru (**identifier reference**) | Daha önce tanıtılmış bir ada başvurur ve değerini okur ya da değiştirir. | `toplam + 1`, `selamla('Ada')` |
| Etiket (**label identifier**) | Bir döngüyü ya da bloğu adlandırır; `break` ve `continue` ile kullanılır. | `dis: for (...)` |

Bildirimlerin ayrıntısı [Bildirim (Declaration)](./declaration) sayfasında anlatılır.

### Motorun gözünden tanımlayıcı

[JavaScript Engine](../01-introduction/javascript-engine) sayfasında gördüğünüz gibi motor, kaynak metni önce token'lara ayırır. Sözcük çözümleyici (**lexer**) bir harf ya da `$`, `_` gördüğünde, kurala uyan karakterler bitene kadar okumayı sürdürür ve elde ettiği dizgiyi tek bir **IdentifierName** token'ı yapar. Ardından ayrıştırıcı (**parser**) bu token'ın ayrılmış bir sözcük mü, yoksa gerçek bir tanımlayıcı mı olduğuna karar verir.

```js
const toplamFiyat = birimFiyat * adet
```

| Token | Lexer'ın gördüğü | Parser'ın kararı |
| --- | --- | --- |
| `const` | IdentifierName | Anahtar sözcük (**keyword**) |
| `toplamFiyat` | IdentifierName | Tanımlayıcı (bağlama adı) |
| `=` | Noktalama (**punctuator**) | Atama işareti |
| `birimFiyat` | IdentifierName | Tanımlayıcı (başvuru) |
| `*` | Noktalama | Çarpma operatörü |
| `adet` | IdentifierName | Tanımlayıcı (başvuru) |

Yani `const` ile `toplamFiyat` sözcük düzeyinde aynı türden token'dır; ikisini ayıran, `const`'un ayrılmış sözcükler listesinde olmasıdır. Bu ayrım [Anahtar sözcük (Keyword)](./keyword) ve [Ayrılmış sözcükler (Reserved Words)](./reserved-words) sayfalarında ayrıntılanır.

Çalışma anında bir başvuru, adın kendisiyle (standarttaki adıyla **StringValue**) kapsam zincirinde aranır. Ad hiçbir kapsamda bulunamazsa `ReferenceError` oluşur:

```js
let sayac = 1
console.log(sayac)  // → 1
console.log(sayaç)  // ✗ ReferenceError: sayaç is not defined
console.log(Sayac)  // ✗ ReferenceError: Sayac is not defined
```

Son iki satır, iki önemli gerçeği gösterir: `c` ile `ç` farklı karakterlerdir ve harf düzeni önemlidir. Ayrıntı: [Büyük-küçük harf duyarlılığı](./case-sensitivity).

::: tip Ad, insan içindir
Motor için `toplamFiyat` ile `t` arasında fark yoktur. Bunu küçültücüler (**minifier**) kanıtlar: Terser ya da esbuild, yayına çıkan kodda yerel değişken adlarını `a`, `b`, `n` gibi tek harflere çevirir ve program aynı şekilde çalışır. İyi ad seçmenin bütün amacı kodu okuyan insanlardır. (Nesne özellik adları ise küçültülmez; nedenini aşağıda, "Tanımlayıcı ve özellik adı" bölümünde göreceksiniz.)
:::

## Yazım kuralları

Bir tanımlayıcı şu iki kurala uyar:

1. **İlk karakter** bir Unicode harfi, `$` (dolar) ya da `_` (alt çizgi) olmalıdır.
2. **Sonraki karakterler** bunlara ek olarak rakam da olabilir (ve birkaç özel Unicode karakteri; aşağıda).

Bunun yanında tanımlayıcı bir ayrılmış sözcükle (`if`, `class`, `return`…) birebir aynı olamaz ve içinde boşluk bulunamaz.

<IdentifierGrammarDiagram />

```js
let toplam = 0        // ✓ harfle başlıyor
let $fiyat = 10       // ✓ $ ile başlıyor
let _gecici = null    // ✓ _ ile başlıyor
let adres2 = 'Ankara' // ✓ rakam ilk karakter değil
let _1 = 'bir'        // ✓
let $ = 'dolar'       // ✓ tek başına $ da bir addır
let _ = 'alt çizgi'   // ✓ tek başına _ da
let MAKS_DENEME = 3   // ✓ büyük harf ve _ serbest
```

Tanımlayıcının uzunluğu için standart bir üst sınır koymaz. Ancak her karakter anlamlıdır: `kullaniciAdi` ile `kullaniciAd` iki ayrı addır.

### Standarttaki tanım

ECMA-262, tanımlayıcıyı sözcük dilbilgisinde (**lexical grammar**) şöyle tanımlar (sadeleştirilmiş):

```text
IdentifierName ::
    IdentifierStart
    IdentifierName IdentifierPart

IdentifierStart ::
    IdentifierStartChar
    \ UnicodeEscapeSequence

IdentifierPart ::
    IdentifierPartChar
    \ UnicodeEscapeSequence

IdentifierStartChar ::  UnicodeIDStart  |  $  |  _
IdentifierPartChar  ::  UnicodeIDContinue  |  $

Identifier :
    IdentifierName but not ReservedWord
```

Okuması şöyledir: bir **IdentifierName**, bir başlangıç karakteriyle başlar ve ardından istediğiniz kadar devam karakteri gelir. Sözdizimsel dilbilgisindeki **Identifier** ise "ayrılmış sözcük olmayan IdentifierName"dir. Bu ayrım önemlidir: `class` geçerli bir IdentifierName'dir ama geçerli bir Identifier değildir.

`_` karakterinin IdentifierPartChar satırında ayrıca yazılmamasının nedeni, Unicode'un onu zaten `ID_Continue` kümesine dahil etmesidir.

## Unicode: ID_Start ve ID_Continue

ES2015'ten bu yana "harf" ve "rakam" kavramları, Unicode'un tanımlayıcılar için önerdiği iki özelliğe (**property**) dayanır. Bu özellikler Unicode Standard Annex #31'de (UAX #31, **Identifier and Pattern Syntax**) tanımlanır:

| Özellik | Neyi kapsar? | Örnek karakterler |
| --- | --- | --- |
| `ID_Start` | Bütün yazı sistemlerinin harfleri (büyük, küçük, başlık harfi, değiştirici harfler, diğer harfler) ve harf niteliğindeki sayılar | `a`, `Z`, `ç`, `ş`, `ı`, `İ`, `é`, `ß`, `π`, `Ж`, `名`, `Ⅻ` (Roma rakamı) |
| `ID_Continue` | `ID_Start`'taki her şey + rakamlar + birleşen işaretler + bağlayıcı noktalama | `0–9`, `٣` (Arapça-Hint rakamı), U+0301 (birleşen vurgu işareti), `_` |

```js
let π = 3.14159   // ✓ Yunan harfi
let Ⅻ = 12        // ✓ Roma rakamı Unicode'da "harf sayı" sayılır
let 名前 = 'Ada'   // ✓ Japonca
let ab٣ = 3       // ✓ Arapça-Hint rakamı ilk karakter değil
let ٣ab = 3       // ✗ SyntaxError: Invalid or unexpected token
```

Standart, motorların Unicode'un en güncel sürümünü kullanmasını ister; motorlar daha yeni Unicode sürümlerinde eklenen karakterleri de tanıyabilir. Bu yüzden çok yeni bir alfabeden bir harf, eski bir motorda hata verebilir.

::: info ZWNJ ve ZWJ
Farsça, Hintçe gibi bazı yazı sistemlerinde harflerin birleşip birleşmeyeceğini görünmez iki karakter belirler: sıfır genişlikli birleştirmeyen (**ZWNJ**, U+200C) ve sıfır genişlikli birleştirici (**ZWJ**, U+200D). Eski ECMAScript sürümleri bu ikisini IdentifierPart'a ayrıca ekliyordu. Unicode 15.1 (2023) bunları `ID_Continue` kümesine aldığı için güncel standart artık ayrıca saymaz. Sonuç aynıdır: ikisi de ilk karakter olamaz, sonraki karakter olabilir. Görünmez oldukları için Latin harfli kodda bir adın içine kazara girerlerse iki "aynı görünen" ad oluşur.
:::

### Emoji ve semboller

Emoji, matematik işaretleri ve noktalama karakterleri `ID_Start` ya da `ID_Continue` kümesinde değildir; tanımlayıcıda kullanılamazlar:

```js
let 😀 = 1        // ✗ SyntaxError: Invalid or unexpected token
let fiyat€ = 10   // ✗ SyntaxError: Invalid or unexpected token
let x² = 4        // ✗ SyntaxError: Invalid or unexpected token
```

`€` ve `²` gibi işaretler yazılabilir ama metin (string) içinde: `'10 €'`.

### Normalleştirme yapılmaz

Bazı harfler Unicode'da iki şekilde yazılabilir. `é`, tek bir kod noktası (U+00E9) olabileceği gibi `e` + birleşen vurgu işareti (U+0301) olarak da yazılabilir. Ekranda ikisi aynı görünür; Unicode bunlara **kanonik eşdeğer** (**canonically equivalent**) der. ECMA-262 ise tanımlayıcıları **normalleştirmez** (**normalization**): iki ad, ancak kod noktaları birebir aynıysa aynıdır.

```js
let caf\u00e9 = 'tek kod noktası'
let cafe\u0301 = 'e + birleşen işaret'
// Ekranda ikisi de "café" görünür ama iki ayrı değişkendir.
```

::: warning Aynı görünen farklı adlar
Metni farklı bir düzenleyiciden, bir web sayfasından ya da bir dosya adından kopyaladığınızda (macOS'un eski HFS+ dosya sistemi, dosya adlarını ayrıştırılmış biçimde saklardı) aynı görünen iki ad farklı kod noktaları taşıyabilir. Motor bunları ayrı ad sayar ve `ReferenceError` alırsınız. Latin dışı ya da aksanlı harf kullanmamanın en somut gerekçelerinden biri budur.
:::

## Türkçe karakterli adlar

`ç, ğ, ı, ö, ş, ü` ve büyük karşılıkları `ID_Start` kümesindedir. Dolayısıyla şu kod tamamen geçerlidir:

```js
const şehir = 'İzmir'
let öğrenciSayısı = 30
function güncelle(değer) {
  return değer * 2
}
console.log(şehir, güncelle(öğrenciSayısı)) // → İzmir 60
```

Geçerli olması, önerildiği anlamına gelmez. Bu notlardaki bütün örneklerde adların Türkçe ama ASCII (`sehir`, `ogrenciSayisi`, `guncelle`) yazılmasının nedenleri şunlardır:

| Sorun | Açıklama |
| --- | --- |
| Klavye | Ekipteki herkes Türkçe klavye kullanmaz. `ğ` ya da `ı` yazamayan biri adı arayamaz, otomatik tamamlamayla da olsa zorlanır. |
| `ı` / `i` karışıklığı | `sayısı` ile `sayisi` ekranda dikkatsiz bir göze benzer görünür ama iki ayrı addır. Türkçe klavyede `i` ile `ı` tuşlarının yanlış basılması çok kolaydır. |
| Kodlama (**encoding**) | Dosya UTF-8 dışında bir kodlamayla (ör. Windows-1254) kaydedilip yanlış okunursa `ş` karakteri bozulur ve kod `SyntaxError` verir. Metin içindeki bozulma görüntüyü bozar; ad içindeki bozulma programı bozar. |
| Normalleştirme | Yukarıda anlatıldığı gibi, aynı görünen ama farklı kod noktalarından oluşan adlar oluşabilir. |
| Benzer görünen harfler (**homoglyph**) | Kiril `а` (U+0430) ile Latin `a` (U+0061) aynı görünür. Unicode adlar, kötü niyetli ya da kazara oluşan bu tür karışıklıklara kapı açar. |
| Araçlar ve ekosistem | Kütüphanelerin, API'lerin, JSON alanlarının neredeyse tamamı ASCII ve İngilizce adlar kullanır. Bazı eski araçlar (kod üreteçleri, eski derleyiciler) ASCII dışı adlarda sorun çıkarabilir. |

::: tip Önerilen yol
Adlarda yalnızca ASCII harf, rakam, `$` ve `_` kullanın. Türkçe ya da İngilizce adlardan birini seçin ve bir projede tutarlı olun. Türkçe karakterleri metinlerde (`'Şehir seçiniz'`) ve yorumlarda özgürce kullanın; oralarda hiçbir sakıncası yoktur. ESLint'in `id-match` kuralıyla adlara bir düzenli ifade (ör. yalnızca ASCII) dayatabilirsiniz.
:::

## Unicode kaçışlı adlar

Bir tanımlayıcının içindeki herhangi bir karakter `\u` ile başlayan bir **Unicode kaçış dizisi** (**Unicode escape sequence**) olarak da yazılabilir. İki biçim vardır:

| Biçim | Açıklama | Örnek |
| --- | --- | --- |
| `\uXXXX` | Tam dört onaltılık (**hexadecimal**) basamak | `\u0061` → `a`, `\u015F` → `ş` |
| `\u{X...}` | Süslü parantez içinde 1–6 basamak (ES2015) | `\u{61}` → `a`, `\u{1D44E}` → `𝑎` |

```js
var \u0061 = 7
console.log(a)        // → 7  (\u0061 ile a aynı addır)

let \u{62}ilgi = 'b'
console.log(bilgi)    // → 'b'

let \u015Fehir = 'İzmir'
console.log(şehir)    // → 'İzmir' (U+015F = ş)
```

Kaçış yalnızca bir yazılış biçimidir; motor adı kod noktalarına çözdükten sonra karşılaştırır. Bu yüzden iki kural vardır:

1. Kaçış, o konumda zaten geçerli olacak bir karaktere çözülmelidir. Boşluğu ya da bir rakamı ilk karakter olarak "kaçırarak" sokamazsınız.
2. Kaçışla bir anahtar sözcük "gizlenemez". Kaçışlar çözüldükten sonra ad ayrılmış bir sözcüğe eşitse yine hatadır.

```js
var a\u0020b = 1   // ✗ SyntaxError: Invalid or unexpected token  (U+0020 boşluktur)
var \u0031a = 1    // ✗ SyntaxError: Invalid or unexpected token  (U+0031 = '1', ilk karakter olamaz)
var \u0069f = 1    // ✗ SyntaxError: Keyword must not contain escaped characters  (\u0069f = if)
let \u006cet = 1   // ✗ SyntaxError: let is disallowed as a lexically bound name
```

Kaçışlı adlar, kaynak dosyaların yalnızca ASCII olmasının zorunlu olduğu eski ortamlar ve bazı kod üreteçleri için vardır. Elle yazılan kodda kullanmanız için hiçbir neden yoktur; okunabilirliği öldürür.

::: info Kaçış her yerde aynı değildir
`\u` kaçışı tanımlayıcıların ve metinlerin (`'\u0061'`) içinde çalışır; kodun başka bir yerinde (ör. operatörlerde) çalışmaz. Metinlerdeki kaçışlar [Kaçış karakterleri (Escape Characters)](./escape-characters) sayfasında anlatılır.
:::

## `$` ve `_` gelenekleri

Standart için `$` ve `_` sıradan ad karakterleridir; harften farkları yoktur. Anlamlarını topluluğun gelenekleri verir:

| Kullanım | Örnek | Anlamı |
| --- | --- | --- |
| Kütüphane adı olarak `$` | `$('#menu')` | jQuery'nin ana fonksiyonu. Kısa olduğu için seçildi. |
| Kütüphane adı olarak `_` | `_.debounce(fn, 300)` | Lodash ve Underscore kütüphaneleri. |
| `$` ön eki: DOM öğesi | `const $dugme = document.querySelector('button')` | "Bu değişken bir DOM öğesi tutuyor" işareti (jQuery döneminden kalma). |
| `$` son eki: akış | `kullanici$` | RxJS'te "bu bir Observable'dır" geleneği. |
| `$` ön eki: çatı API'si | `this.$emit(...)`, `this.$refs` | Vue gibi çatıların kendi özelliklerini kullanıcı özelliklerinden ayırması. |
| `_` ön eki: "dokunma" | `this._sayac` | ES2022'deki gerçek özel alanlardan (`#`) önce "bu iç ayrıntıdır" anlamında kullanılan gelenek. Erişimi engellemez. |
| Tek başına `_`: kullanılmayan | `dizi.map((_, i) => i)` | "Bu parametreye ihtiyacım yok" anlamı. |
| Çift alt çizgi | `__proto__`, `__dirname` | Dilin ya da ortamın özel adları. `__proto__` eski bir uyumluluk özelliğidir; `__dirname` CommonJS modüllerinde Node.js'in sağladığı değişkendir. Kendi adlarınızda çift alt çizgiden kaçının. |

```js
const $ = (secici) => document.querySelector(secici) // kendi küçük $ fonksiyonunuz
const $baslik = $('h1')
```

::: info Benzer görünen ama tanımlayıcı olmayanlar
- `1_000_000` içindeki `_` bir **sayısal ayırıcıdır** (**numeric separator**, ES2021); tanımlayıcıyla ilgisi yoktur.
- Şablon metnindeki `${ad}` ifadesinde `$` bir ad karakteri değil, şablonun yerleştirme işaretinin parçasıdır.
- Tarayıcı konsolundaki `$0` (son seçilen öğe) ve `$$()` gibi kısayollar, DevTools'un konsola eklediği yardımcılardır; sayfanızın kodunda yoktur.
:::

## Geçersiz adlar ve hata mesajları

Kuralları çiğneyen bir ad, kod çalışmadan önce ayrıştırma aşamasında `SyntaxError` verir; dosyanın hiçbir satırı çalışmaz. Aşağıdaki mesajlar V8'in (Chrome, Node.js) mesajlarıdır:

| Kod | Hata | Neden? |
| --- | --- | --- |
| `let 2kat = 1` | `SyntaxError: Invalid or unexpected token` | Lexer `2` ile bir sayı okumaya başlar; sayının hemen ardından harf gelemez. |
| `let ad-soyad = 1` | `SyntaxError: Unexpected token '-'` | `-` çıkarma operatörüdür; lexer `ad`, `-`, `soyad` diye üç token üretir. |
| `let ad soyad = 1` | `SyntaxError: Unexpected identifier 'soyad'` | Boşluk token'ları ayırır; `let ad` bildiriminden sonra ikinci bir ad beklenmez. |
| `let e@posta = 1` | `SyntaxError: Invalid or unexpected token` | `@` hiçbir JavaScript token'ının parçası değildir. |
| `let ad.soyad = 1` | `SyntaxError: Unexpected token '.'` | `.` özellik erişimi işaretidir; bildirimde ad olarak kullanılamaz. |
| `let class = 1` | `SyntaxError: Unexpected token 'class'` | `class` ayrılmış sözcüktür. |
| `let let = 1` | `SyntaxError: let is disallowed as a lexically bound name` | `let`, `let`/`const`/`class` ile ad olarak bildirilemez. |
| `var enum = 1` | `SyntaxError: Unexpected reserved word` | `enum` gelecek için ayrılmıştır. |
| `'use strict'; var static = 1` | `SyntaxError: Unexpected strict mode reserved word` | Katı modda ayrılan sözcüklerden biri. |
| `let 😀 = 1` | `SyntaxError: Invalid or unexpected token` | Emoji `ID_Start` kümesinde değildir. |

Başka motorlar farklı ama aynı anlamı taşıyan mesajlar verir. Örneğin Firefox (SpiderMonkey), `let 2kat = 1` için `SyntaxError: identifier starts immediately after numeric literal` der. Mesajın metni standartta tanımlı değildir; yalnızca hatanın türü (`SyntaxError`) ve hangi kodun hatalı olduğu tanımlıdır.

::: warning Kebab-case sessizce çalışabilir
Bildirimde `ad-soyad` hemen hata verir. Ancak bir ifadenin içinde yazarsanız durum değişir:

```js
let ad = 'Ada'
let soyad = 'Lovelace'
console.log(ad-soyad) // → NaN  (hata yok! 'Ada' - 'Lovelace' bir çıkarma işlemidir)
console.log(ad-yas)   // ✗ ReferenceError: yas is not defined
```

Motor `ad-soyad` yazısında bir ad değil, bir çıkarma işlemi görür. İki taraf da tanımlıysa sonuç sessizce `NaN` olur.
:::

## Adlandırma gelenekleri

Dil size yalnızca hangi karakterleri kullanabileceğinizi söyler; harf düzenini nasıl kuracağınızı gelenekler belirler. Birden çok sözcükten oluşan adlar için JavaScript dünyasının ortak düzeni şudur:

<NamingConventionsDiagram />

| Gelenek | Yazılış | Kullanım | Platformdaki örnekler |
| --- | --- | --- | --- |
| camelCase (deve hörgücü) | `kullaniciAdi` | Değişken, fonksiyon, parametre, metod, nesne özelliği | `getElementById`, `toUpperCase`, `addEventListener` |
| PascalCase | `KullaniciAdi` | Sınıf, constructor fonksiyonu, React/Vue bileşeni, TypeScript tipi | `Date`, `Promise`, `HTMLElement`, `Intl.DateTimeFormat` |
| UPPER_SNAKE_CASE | `KULLANICI_ADI` | Değeri hiç değişmeyen, genellikle modül düzeyindeki yapılandırma sabitleri | `Math.PI`, `Number.MAX_SAFE_INTEGER`, `Node.ELEMENT_NODE` |
| snake_case | `kullanici_adi` | JavaScript'te yaygın değil; sunucudan gelen JSON alanlarında, veritabanı sütunlarında görülür | — |
| kebab-case | `kullanici-adi` | Tanımlayıcı olarak **geçersiz**. Dosya adlarında, CSS sınıflarında, HTML özniteliklerinde, npm paket adlarında kullanılır | `background-color`, `data-kullanici-id` |

```js
const MAKS_DENEME = 3                // UPPER_SNAKE_CASE: sabit yapılandırma

class SiparisServisi {               // PascalCase: sınıf
  siparisGetir(siparisNo) {          // camelCase: metod ve parametre
    const sonuc = { siparisNo }      // camelCase: yerel değişken
    return sonuc
  }
}
```

::: tip `const` her zaman BÜYÜK_HARF demek değildir
`const` ile bildirilen her şeyi büyük harfle yazmayın. `const kullanici = await kullaniciGetir()` her çalışmada farklı bir değer alır; yalnızca "yeniden atanamaz" demektir. UPPER_SNAKE_CASE, programın her çalışmasında aynı kalan, kodun içine gömülü değerler (`MAKS_DENEME`, `VARSAYILAN_DIL`) için ayrılır.
:::

### Kısaltmalar ve camelCase

Platformun kendisi bu konuda tutarsızdır: `XMLHttpRequest` içinde `XML` büyük, `Http` ise sözcük gibi yazılır; `getElementById` içinde `Id`, `innerHTML` içinde `HTML` vardır; `encodeURIComponent` içinde `URI` büyüktür. Kendi kodunuz için yaygın öneri (ör. Google JavaScript Style Guide), kısaltmaları sıradan bir sözcük gibi yazmaktır:

```js
let kullaniciId = 42        // ✓ okunaklı
let kullaniciID = 42        // geçerli ama "ID" ile bir sonraki sözcüğü ayırmak zorlaşır
let htmlIcerik = '<p>'      // ✓
let parseJson = JSON.parse  // ✓  (parseJSON da olur; önemli olan projede tutarlılık)
```

### HTML ve CSS adlarıyla köprü

Web platformu kebab-case adları JavaScript'e camelCase olarak taşır:

```js
// <div id="kart" data-kullanici-adi="ada"> için
const kart = document.getElementById('kart')
console.log(kart.dataset.kullaniciAdi) // → 'ada'  (data-kullanici-adi → kullaniciAdi)

kart.style.backgroundColor = 'gold'    // CSS'teki background-color
kart.style.setProperty('background-color', 'gold') // aynı iş, CSS adıyla
```

## Özel alan adları: `#ad`

ES2022 ile sınıflara **özel alanlar** (**private fields**) ve özel metodlar geldi. Bunların adı `#` ile başlar. Standartta bunlar ayrı bir token'dır: **PrivateIdentifier**, yani `#` + IdentifierName. Sınıflar ilerleyen bölümlerde ayrıntılı anlatılacak; burada yalnızca adın kurallarına bakıyoruz.

```js
class Sayac {
  #deger = 0                    // özel alan
  artir() { this.#deger++ }
  get deger() { return this.#deger }
}

const s = new Sayac()
s.artir()
console.log(s.deger)            // → 1
console.log(s['#deger'])        // → undefined  ('#deger' adında sıradan bir özellik yok)
console.log(s.#deger)           // ✗ SyntaxError: Private field '#deger' must be declared in an enclosing class
```

Özel adların kuralları:

- `#` adın bir parçasıdır: `this.#deger` ile `this.deger` iki ayrı şeydir; aynı sınıfta ikisi birlikte bulunabilir.
- `#` ile boşluk arasına bir şey giremez: `# deger` geçersizdir.
- `#`'ten sonraki kısım bir **IdentifierName** olduğu için ayrılmış sözcükler de kullanılabilir: `#class`, `#if` geçerlidir.
- Tek istisna `#constructor`'dır: `SyntaxError: Classes may not have a field named 'constructor'`.
- Özel ad yalnızca onu bildiren sınıfın gövdesinde yazılabilir; dışarıda yazmak, kod çalışmadan önce `SyntaxError` verir. `_sayac` geleneğinden farkı budur: erişim gerçekten engellenir.
- Bir nesnenin özel alana sahip olup olmadığı `#deger in nesne` ile denetlenebilir (ES2022).

## Tanımlayıcı ve özellik adı

Şu kod ilk bakışta yasak gibi görünür ama tamamen geçerlidir:

```js
const kayit = { class: 'A', if: true, new: 3 }
console.log(kayit.class)  // → 'A'
console.log(kayit.if)     // → true
console.log(kayit.new)    // → 3
```

Sebep, dilbilgisinin iki ayrı ad konumu tanımlamasıdır:

<IdentifierPositionsDiagram />

| Konum | Beklenen | Ayrılmış sözcük olabilir mi? | Örnek |
| --- | --- | --- | --- |
| Bildirim, parametre, başvuru, etiket | **Identifier** | Hayır | `let toplam`, `toplam + 1` |
| Nokta ile özellik erişimi | **IdentifierName** | Evet | `kayit.class`, `sozluk.delete()` |
| Nesne değişmezi anahtarı | **IdentifierName**, metin ya da sayı | Evet | `{ if: 1, 'ad-soyad': 2, 3: 'c' }` |
| Sınıf üyesi adı | **IdentifierName** | Evet | `class A { static new() {} }` |
| Özel alan | `#` + **IdentifierName** | Evet | `#class` |
| `import`/`export` içindeki dış ad | **IdentifierName** ya da metin | Evet | `export { yerel as default }` |

Bir ad, bağlama oluşturduğu ya da bağlamaya başvurduğu konumda belirsizlik yaratır: `let if = 1` yazılabilseydi `if (x)` bir fonksiyon çağrısı mı, bir `if` deyimi mi olurdu? Noktadan sonra ise belirsizlik yoktur; orada ancak bir özellik adı gelebilir. Dilin kendi API'leri de bundan yararlanır: `Promise.prototype.catch`, `Promise.prototype.finally`, `Map.prototype.delete`, `Set.prototype.delete`, modüllerdeki `default` dışa aktarımı. Bu serbestlik ES5'ten (2009) beri vardır; tarihçesi [Ayrılmış sözcükler](./reserved-words) sayfasındadır.

### Özellik adı, tanımlayıcı kuralına uymak zorunda değildir

Nokta gösterimi (**dot notation**) yalnızca IdentifierName kabul eder. Kurala uymayan özellik adları için köşeli parantez gösterimi (**bracket notation**) ve tırnaklı anahtarlar kullanılır:

```js
const ayarlar = { 'arka-plan': 'mavi', '2kat': true, 'ad soyad': 'Ada L.' }

console.log(ayarlar['arka-plan'])  // → 'mavi'
console.log(ayarlar['2kat'])       // → true
console.log(ayarlar.arka-plan)     // ✗ ReferenceError: plan is not defined  (ayarlar.arka - plan)
console.log(ayarlar.2kat)          // ✗ SyntaxError: Invalid or unexpected token
```

Çünkü özellik adları aslında metinlerdir (ya da `Symbol`'dür); tanımlayıcı kuralı yalnızca nokta gösteriminin yazılış kısıtıdır. Küçültücülerin özellik adlarına dokunmamasının nedeni de budur: `kayit.class` ile `kayit['class']` aynı şeydir ve bir özellik adı kodun başka bir yerinde metin olarak hesaplanıyor olabilir.

## Gölgeleme: var olan bir adı yeniden kullanmak

Bir tanımlayıcı, dış kapsamdaki aynı adı **gölgeleyebilir** (**shadowing**). Bu yasak değildir ama kafa karıştırır, özellikle de gölgelenen ad yerleşik bir nesne ise:

```js
function yazdir() {
  const String = 'metin'     // yerleşik String fonksiyonunu bu fonksiyonda gölgeler
  return String(42)          // ✗ TypeError: String is not a function
}
```

`String`, `Array`, `Object`, `Number`, `Date`, `Map` gibi yerleşik adlar ayrılmış değildir; aynı adı kullanmanızı dil engellemez, siz kaçınmalısınız. Tarayıcıda küresel kapsamdaki `name`, `status`, `top`, `parent`, `length` gibi adlar `window` nesnesinin özellikleriyle çakışabilir; bu tuzaklar ve `undefined`'ın gölgelenmesi [Ayrılmış sözcükler](./reserved-words) sayfasında anlatılır.

## İyi ad seçme ilkeleri

Ad, kodun en kısa belgesidir. Okuyan kişi bir adı gördüğünde, tanımına gitmeden ne olduğunu anlayabilmelidir.

| İlke | ✗ Kaçının | ✓ Tercih edin |
| --- | --- | --- |
| Ne olduğunu söyleyin, nasıl tutulduğunu değil | `dizi`, `veri`, `obj`, `tmp` | `siparisler`, `kullanici`, `secilenUrun` |
| Fonksiyonlara fiil verin | `kullanici()`, `toplam()` | `kullaniciGetir()`, `toplamHesapla()` |
| Mantıksal değerler soru gibi okunsun | `durum`, `aktif` (belirsiz), `gorunurDegil` | `aktifMi`, `yetkisiVar`, `gosterilsin`; olumsuz ad yerine olumlu ad |
| Dizilere çoğul ad verin | `urun = [...]` | `urunler = [...]`, tek eleman için `urun` |
| Birimi ada katın | `gecikme = 500`, `boyut = 2` | `gecikmeMs = 500`, `boyutMb = 2` |
| Sihirli sayıya ad verin | `if (deneme > 3)` | `if (deneme > MAKS_DENEME)` |
| Kapsam büyüdükçe ad uzasın | Modül düzeyinde `x`, `n` | Kısa döngüde `i`, modül düzeyinde `aktifKullaniciSayisi` |
| Kısaltmayı abartmayın | `kllncAd`, `hsp` | `kullaniciAdi`, `hesap` |
| Tutarlı olun | Aynı kavrama `getir`, `al`, `cek` | Bir projede tek bir sözcük |
| Dili karıştırmayın | `getKullanici`, `userSayisi` | `kullaniciGetir` ya da `getUser` |

```js
// ✗ Ne yaptığını anlamak için gövdeyi okumak gerekiyor
function f(a, b) {
  return a.filter((x) => x.d > b)
}

// ✓ Ad, gövdeyi okumadan anlatıyor
function sonTarihiGecenleriBul(gorevler, bugun) {
  return gorevler.filter((gorev) => gorev.sonTarih > bugun)
}
```

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Tanımlayıcı | Identifier | Değişken, fonksiyon, sınıf, parametre ya da etikete verilen ad; ayrılmış sözcük olamaz. |
| Tanımlayıcı adı | IdentifierName | Tanımlayıcı kuralına uyan her sözcük; ayrılmış sözcükler dahil. |
| Bağlama adı | Binding identifier | Bir adı ilk kez ortaya çıkaran konum (bildirim, parametre). |
| Ad başvurusu | Identifier reference | Daha önce tanıtılmış bir adın kullanıldığı konum. |
| Ayrılmış sözcük | Reserved word | Tanımlayıcı olarak kullanılamayan sözcük. |
| Unicode kaçış dizisi | Unicode escape sequence | `\u0061` ya da `\u{61}` biçiminde yazılan karakter. |
| ID_Start / ID_Continue | ID_Start / ID_Continue | Unicode'un, adın ilk ve sonraki karakterleri için tanımladığı karakter kümeleri. |
| Normalleştirme | Normalization | Kanonik eşdeğer Unicode dizilerini tek biçime çevirme; tanımlayıcılarda yapılmaz. |
| Benzer görünen harf | Homoglyph | Farklı kod noktası olup aynı görünen karakter (Latin `a` ve Kiril `а`). |
| Özel tanımlayıcı | Private identifier | Sınıf özel alanlarının `#` ile başlayan adı. |
| Özellik adı | Property name | Bir nesne özelliğinin adı; nokta gösteriminde IdentifierName olmalıdır. |
| Gölgeleme | Shadowing | İç kapsamdaki bir adın, dış kapsamdaki aynı adı gizlemesi. |
| Küçültücü | Minifier | Kodu küçültmek için yerel adları kısaltan araç. |

## Özet

::: tip Özet
- Tanımlayıcı, bir şeye verdiğiniz addır. Lexer onu bir IdentifierName token'ı olarak okur; parser ayrılmış sözcük olmadığını doğrular.
- İlk karakter Unicode harfi (`ID_Start`), `$` ya da `_`; sonraki karakterler bunlara ek olarak rakam ve birleşen işaret (`ID_Continue`) olabilir. Boşluk, tire, `@`, `%`, emoji kullanılamaz.
- Türkçe karakterli adlar geçerlidir ama klavye, kodlama, `ı`/`i` karışıklığı ve normalleştirme sorunları yüzünden ASCII adlar tercih edilir.
- `\u` kaçışıyla yazılan ad, çözüldükten sonraki adla aynıdır; kaçışla geçersiz karakter sokulamaz, anahtar sözcük gizlenemez.
- `$` ve `_` sıradan ad karakterleridir; anlamlarını gelenekler verir.
- Değişken ve fonksiyonlarda camelCase, sınıflarda PascalCase, sabit yapılandırma değerlerinde UPPER_SNAKE_CASE kullanılır; kebab-case bir çıkarma işlemidir.
- `#ad` biçimindeki özel adlar ES2022 ile geldi; `#` adın parçasıdır.
- Noktadan sonra ve nesne anahtarlarında IdentifierName beklendiği için `obj.class`, `{ if: 1 }` geçerlidir.
:::

## Kaynaklar

- [MDN: Lexical grammar, Identifiers](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Lexical_grammar#identifiers)
- [MDN: Identifier (sözlük)](https://developer.mozilla.org/docs/Glossary/Identifier)
- [MDN: Private elements](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Classes/Private_elements)
- [ECMA-262: Names and Keywords](https://tc39.es/ecma262/#sec-names-and-keywords)
- [ECMA-262: Identifier Names](https://tc39.es/ecma262/#sec-identifier-names)
- [ECMA-262: Identifiers](https://tc39.es/ecma262/#sec-identifiers)
- [Unicode Standard Annex #31: Identifier and Pattern Syntax](https://www.unicode.org/reports/tr31/)
- [javascript.info: Variables](https://javascript.info/variables)
