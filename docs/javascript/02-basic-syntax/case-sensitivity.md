---
title: Büyük-küçük harf duyarlılığı (Case Sensitivity)
description: JavaScript'in büyük-küçük harfe duyarlılığı; adlar, anahtar sözcükler, yerleşik nesne ve metod adları, string karşılaştırması, HTML/CSS ile farkı ve tagName, dosya adları ve CI'da patlayan import yolları, Türkçe İ/ı sorunu ve toLocaleUpperCase, localeCompare, JSON anahtarları ve HTTP başlıkları.
---

# Büyük-küçük harf duyarlılığı (Case Sensitivity)

JavaScript **büyük-küçük harfe duyarlı** (**case-sensitive**) bir dildir: `kullaniciAdi`, `kullaniciadi` ve `KullaniciAdi` üç ayrı addır; `if` bir anahtar sözcükken `If` sıradan bir addır. Kural basittir ama etkisi geniştir: adlardan metod çağrılarına, metin karşılaştırmasından dosya adlarına ve Türkçedeki `i`/`İ`/`ı`/`I` harflerine kadar uzanır.

::: info Bu konuda
- Büyük-küçük harf duyarlılığının ne demek olduğu ve motorun adları nasıl karşılaştırdığı
- Adlar ve anahtar sözcükler: yazım hatası nasıl sessiz bir küresel değişkene dönüşür?
- Yerleşik nesne ve metod adları: `Math` ile `math`, `getElementById` ile `getElementByID`
- HTML ve CSS duyarsızken JavaScript'in duyarlı olması; `tagName`'in büyük harf dönmesi
- String karşılaştırması: `===`, sıralama, `localeCompare` ve `sensitivity`
- Türkçe `İ`/`ı` sorunu: `toUpperCase` ile `toLocaleUpperCase('tr-TR')` farkı
- Dosya adları ve import yolları: macOS/Windows ile Linux farkı, CI'da patlayan import
- JSON anahtarları ve HTTP başlıkları
:::

## Ne demek?

Bilgisayar için harfler sayılardır. `a` harfi Unicode'da U+0061, `A` harfi U+0041 kod noktasıdır. JavaScript, kaynak kodu bir Unicode kod noktaları dizisi olarak okur ve iki adı **kod noktası kod noktası** karşılaştırır. Arada hiçbir harf katlama (**case folding**) ya da dönüştürme yapılmaz. Dolayısıyla `a` ile `A` motor için `a` ile `b` kadar farklıdır.

```js
let ad = 'Ada'
let Ad = 'Grace'
let AD = 'Linus'
console.log(ad, Ad, AD) // → Ada Grace Linus  (üç ayrı değişken)
```

Bu tutum C, Java, Python ve çoğu modern dille aynıdır. HTML, CSS, SQL anahtar sözcükleri ve Windows dosya adları ise duyarsızdır. Bu yüzden web geliştirirken iki dünya arasında sürekli gidip gelirsiniz:

<CaseSensitivityMapDiagram />

## Adlar

Bir adı bildirdiğiniz yazılışla kullanmalısınız. Tek bir harfin düzeni bile adı değiştirir:

```js
const kullaniciAdi = 'Ada'
console.log(kullaniciadi) // ✗ ReferenceError: kullaniciadi is not defined
console.log(KullaniciAdi) // ✗ ReferenceError: KullaniciAdi is not defined
```

Okurken hata almak iyidir; sorun hemen görünür. Asıl tehlike **atama** sırasındadır:

```js
let kullaniciAdi = 'Ada'
kullaniciadi = 'Bob'           // gevşek mod: hata yok! Yeni bir küresel değişken oluştu.
console.log(kullaniciAdi)      // → 'Ada'  (değişmedi)
console.log(globalThis.kullaniciadi) // → 'Bob'
```

Gevşek modda (**sloppy mode**) bildirilmemiş bir ada atama yapmak, sessizce küresel nesnede yeni bir özellik oluşturur. Kodunuz hatasız çalışır ama yanlış değişkeni günceller. [Katı mod](./strict-mode) bu sessiz hatayı gerçek bir hataya çevirir:

```js
'use strict'
let kullaniciAdi = 'Ada'
kullaniciadi = 'Bob'           // ✗ ReferenceError: kullaniciadi is not defined
```

::: tip Harf düzeni hatalarını erken yakalayın
- Modüllerde ve sınıflarda katı mod kendiliğinden açıktır; yeni kodu modül olarak yazın.
- Düzenleyicinin otomatik tamamlamasını kullanın; adları elle yeniden yazmayın.
- ESLint'in `no-undef` kuralı, bildirilmemiş bir adın kullanıldığını kod çalışmadan bildirir.
- [Adlandırma geleneklerine](./identifier#adlandırma-gelenekleri) uyun: bir ad camelCase'se her yerde camelCase'tir. `kullaniciID` ile `kullaniciId` arasında gidip gelmek bu tür hataların ana kaynağıdır.
:::

## Anahtar sözcükler

Bütün [anahtar sözcükler](./keyword) küçük harflidir ve yalnızca bu yazılışla tanınır. Büyük harfli halleri sıradan adlardır:

```js
If (x > 1) { }     // ✗ SyntaxError: Unexpected token '{'  (If(x > 1) bir fonksiyon çağrısı sanılır)
Return 5           // ✗ SyntaxError: Unexpected number
const True = 1     // ✓ geçerli ama yanıltıcı bir ad
TRUE               // ✗ ReferenceError: TRUE is not defined
```

Başka dillerden gelenlerin sık yaptığı hatalar: Python'daki `True`/`False`/`None` JavaScript'te `true`/`false`/`null`'dır; SQL alışkanlığıyla yazılan `NULL` ya da Visual Basic alışkanlığıyla yazılan `If ... Then` JavaScript'te geçersizdir.

## Yerleşik nesne ve metod adları

Dilin ve tarayıcının sağladığı adların da kesin bir yazılışı vardır. Bu adlar belirli bir geleneği izler: constructor ve ad alanı (**namespace**) nesneleri PascalCase ya da büyük harf (`Math`, `JSON`, `Array`, `Date`, `Intl`), fonksiyon ve metodlar camelCase'tir (`parseInt`, `isArray`, `toUpperCase`), sabitler büyük harftir (`Math.PI`, `Number.MAX_SAFE_INTEGER`).

| Yanlış | Hata | Doğru |
| --- | --- | --- |
| `math.max(1, 2)` | `ReferenceError: math is not defined` | `Math.max(1, 2)` |
| `Math.Max(1, 2)` | `TypeError: Math.Max is not a function` | `Math.max(1, 2)` |
| `Json.parse(s)` | `ReferenceError: Json is not defined` | `JSON.parse(s)` |
| `JSON.Parse(s)` | `TypeError: JSON.Parse is not a function` | `JSON.parse(s)` |
| `new date()` | `ReferenceError: date is not defined` | `new Date()` |
| `Array.isarray(x)` | `TypeError: Array.isarray is not a function` | `Array.isArray(x)` |
| `parseint('42')` | `ReferenceError: parseint is not defined` | `parseInt('42')` |
| `console.Log('x')` | `TypeError: console.Log is not a function` | `console.log('x')` |
| `'abc'.toUppercase()` | `TypeError: "abc".toUppercase is not a function` | `'abc'.toUpperCase()` |
| `document.getElementByID('x')` | `TypeError: document.getElementByID is not a function` | `document.getElementById('x')` |

Hata türlerinin farkına dikkat edin: Ad hiç yoksa (`math`) `ReferenceError` alırsınız. Nesne var ama özellik yoksa (`Math.Max`) özellik okuması `undefined` döner ve onu çağırmaya çalışınca `TypeError` oluşur.

::: warning Hata vermeyen yazım hataları
Özellik **okumak** ya da özelliğe **yazmak** hiçbir zaman hata vermez; yanlış yazılmış bir özellik adı sessizce `undefined` döner ya da yeni bir özellik oluşturur:

```js
console.log(Math.pi)              // → undefined  (doğrusu Math.PI; hata yok!)
const alan = Math.pi * 2 ** 2     // → NaN

const kutu = document.querySelector('#kutu')
kutu.innerHtml = '<b>Merhaba</b>' // hata yok ama ekranda hiçbir şey değişmez
                                  // doğrusu: innerHTML. innerHtml adında yeni bir özellik oluştu.
kutu.onClick = () => {}           // hata yok ama tıklamada çalışmaz; DOM özelliği onclick'tir
kutu.addEventListener('Click', f) // hata yok ama hiç tetiklenmez; olay adı 'click'tir
```

Bu tür hataları dilin kendisi yakalamaz. TypeScript ya da dosyanın başına `// @ts-check` yazılan JavaScript, düzenleyicide `innerHtml` gibi var olmayan özellikleri hemen işaretler.
:::

::: info React'teki `onClick` neden büyük harfli?
React'in JSX'te kullandığı `onClick`, `className` gibi adlar DOM özellikleri değil, React'in kendi bileşen özellikleridir (**props**). React bunları DOM'a kendisi bağlar. Düz DOM kodunda ise doğru adlar `onclick` ve `className`'dir.
:::

## HTML ve CSS duyarsız, JavaScript duyarlı

### HTML

HTML belgelerinde etiket ve öznitelik adları harf düzenine duyarsızdır. Tarayıcının HTML ayrıştırıcısı bunları küçük harfe çevirerek saklar:

```html
<DIV ID="Menu" ONCLICK="ac()">...</DIV>
<!-- tarayıcı için bu, <div id="Menu" onclick="ac()"> ile aynıdır -->
```

Ancak öznitelik **değerleri** (`"Menu"`) olduğu gibi kalır ve JavaScript'e geçtiğinizde duyarlı dünyaya girersiniz:

```js
document.getElementById('Menu')  // ✓ öğe
document.getElementById('menu')  // → null  (id değerleri duyarlıdır)

const kutu = document.createElement('DIV') // HTML belgesinde küçük harfe çevrilir: <div>
console.log(kutu.tagName)    // → 'DIV'
console.log(kutu.localName)  // → 'div'
console.log(kutu.tagName === 'div') // → false  ✗ yaygın hata
```

`tagName` ve `nodeName`, HTML belgesindeki HTML öğeleri için **büyük harf** döner. Bu, HTML'in eski, büyük harfli yazım geleneğinden kalan bir DOM kuralıdır. Güvenli karşılaştırma yolları:

```js
if (kutu.localName === 'div') { }       // ✓ her zaman küçük harf
if (kutu.matches('div')) { }            // ✓ CSS seçicisiyle
if (kutu instanceof HTMLDivElement) { } // ✓ tip ile
```

::: info SVG ve XML duyarlıdır
HTML belgesinin içindeki SVG öğeleri başka bir ad alanındadır ve harf düzenleri korunur: `viewBox`, `foreignObject`, `linearGradient`. Bir SVG öğesinin `tagName`'i büyük harfe çevrilmez (`'svg'`, `'foreignObject'`). XML ve XHTML belgelerinde ise her şey duyarlıdır.
:::

`getAttribute` HTML öğelerinde öznitelik adını küçük harfe çevirerek arar; JavaScript özellikleri ise duyarlıdır:

```js
// <input id="eposta" data-kullanici-id="42">
const girdi = document.getElementById('eposta')
girdi.getAttribute('ID')         // → 'eposta'  (HTML öznitelik adı, duyarsız)
girdi.id                         // → 'eposta'
girdi.ID                         // → undefined  (JavaScript özelliği, duyarlı)
girdi.dataset.kullaniciId        // → '42'  (data-kullanici-id → kullaniciId)
```

### CSS

CSS'te özellik adları ve anahtar değerler duyarsızdır (`COLOR: RED` geçerlidir) ama sınıf ve id adları duyarlıdır:

```css
.Kart { color: red; }   /* class="kart" olan öğeyi seçmez */
```

```js
kutu.classList.add('Aktif')
kutu.classList.contains('aktif') // → false
document.querySelector('.aktif') // → null
```

::: details Uyumluluk modu (quirks mode)
`<!DOCTYPE html>` satırı olmayan eski sayfalar tarayıcıda "uyumluluk modunda" (**quirks mode**) çalışır. Bu modda CSS sınıf ve id seçicileri ASCII harflerde duyarsızdır. Modern sayfalar her zaman doctype ile başlamalıdır; bu notlar standart modu (**standards mode**) esas alır.
:::

## String karşılaştırması

`===` iki metni karakter karakter (UTF-16 kod birimi olarak) karşılaştırır. Harf düzeni farkı, farklı metin demektir:

```js
console.log('ankara' === 'Ankara')  // → false
console.log('a' === 'A')            // → false
```

`<`, `>` ve varsayılan `sort()` da kod birimlerinin sayısal değerine bakar. Unicode'da bütün büyük Latin harfleri (65–90) küçüklerden (97–122) önce gelir, Türkçe harfler ise çok daha ileridedir (`Ç` 199, `ı` 305):

```js
console.log('Z' < 'a')                       // → true  (90 < 97)
console.log(['b', 'a', 'C'].sort())          // → ['C', 'a', 'b']
console.log(['Elma', 'armut', 'Çilek', 'ayva'].sort())
// → ['Elma', 'armut', 'ayva', 'Çilek']  (ne alfabetik ne Türkçe)
```

### Dile duyarlı karşılaştırma: `localeCompare`

İnsanların beklediği sıralama ve karşılaştırma için `localeCompare` ya da `Intl.Collator` kullanılır. İkisi de ECMA-402 (Intl API) üzerinden dilin kurallarını uygular:

```js
const meyveler = ['Elma', 'armut', 'Çilek', 'ayva']
meyveler.sort((a, b) => a.localeCompare(b, 'tr'))
console.log(meyveler) // → ['armut', 'ayva', 'Çilek', 'Elma']
```

Harf düzenini yok sayarak eşitlik sınamak için `sensitivity` seçeneği kullanılır:

| `sensitivity` | Neyi ayırt eder? | `'a'` / `'A'` | `'a'` / `'á'` |
| --- | --- | --- | --- |
| `'base'` | Yalnızca temel harfleri | eşit (0) | eşit (0) |
| `'accent'` | Temel harf + aksan | eşit (0) | farklı |
| `'case'` | Temel harf + harf düzeni | farklı | eşit (0) |
| `'variant'` (varsayılan, sıralamada) | Her şeyi | farklı | farklı |

```js
const ayniMi = (a, b) => a.localeCompare(b, 'tr', { sensitivity: 'accent' }) === 0

console.log(ayniMi('Çiçek', 'çiçek'))  // → true
console.log(ayniMi('IŞIK', 'ışık'))    // → true   (Türkçe kurallarla I ↔ ı)
console.log(ayniMi('ışık', 'isik'))    // → false  (ı ile i, ş ile s farklı harfler)

// Çok sayıda karşılaştırma yapacaksanız karşılaştırıcıyı bir kez oluşturun:
const karsilastir = new Intl.Collator('tr', { sensitivity: 'accent' }).compare
```

::: warning `toLowerCase()` ile karşılaştırmak her dilde doğru değildir
`a.toLowerCase() === b.toLowerCase()` İngilizce metin ve program içi anahtarlar için iyi çalışır. Türkçe kullanıcı metninde ise aşağıda anlatılan `İ`/`I` sorunu yüzünden yanlış sonuç verebilir: `'IŞIK'.toLowerCase()` sonucu `'işik'`tir, `'ışık'` değil. Kullanıcıya ait metinleri karşılaştırırken `localeCompare` kullanın.
:::

### Düzenli ifadelerde `i` bayrağı

Düzenli ifadelerdeki `i` bayrağı harf düzenini yok sayar, ancak dilden bağımsız, basit bir eşleme kullanır:

```js
console.log(/ankara/i.test('ANKARA'))  // → true
console.log(/i/i.test('İ'))            // → false  (İ, Türkçe kuralını bilmeyen eşlemede i'nin büyüğü değildir)
console.log(/ı/i.test('I'))            // → false
```

## Türkçe İ/ı sorunu

Türkçe alfabede `i` ve `ı` iki ayrı harftir ve büyük halleri de ayrıdır: `i` ↔ `İ`, `ı` ↔ `I`. İngilizce ve Unicode'un varsayılan eşlemesi ise tek bir `i` ↔ `I` çifti varsayar. Sonuç:

<TurkishCaseMappingDiagram />

```js
// Dilden bağımsız (Unicode varsayılanı)
'i'.toUpperCase()                  // → 'I'        ✗ Türkçede 'İ'
'çiçek'.toUpperCase()              // → 'ÇIÇEK'    ✗ Türkçede 'ÇİÇEK'
'I'.toLowerCase()                  // → 'i'        ✗ Türkçede 'ı'
'IŞIK'.toLowerCase()               // → 'işik'     ✗ Türkçede 'ışık'
'ı'.toUpperCase()                  // → 'I'        ✓

// Türkçe kurallarla
'i'.toLocaleUpperCase('tr-TR')     // → 'İ'
'istanbul'.toLocaleUpperCase('tr-TR') // → 'İSTANBUL'
'IŞIK'.toLocaleLowerCase('tr-TR')  // → 'ışık'
'İ'.toLocaleLowerCase('tr-TR')     // → 'i'
```

### Gizli karakter: `'İ'.toLowerCase()`

`İ` harfini dilden bağımsız olarak küçültürseniz Unicode, noktanın kaybolmaması için `i`'nin arkasına bir **birleşen nokta** (**combining dot above**, U+0307) ekler:

```js
const kucuk = 'İ'.toLowerCase()
console.log(kucuk)                 // → 'i̇' (ekranda i gibi, bazı yazı tiplerinde iki noktalı görünür)
console.log(kucuk.length)          // → 2
console.log(kucuk === 'i')         // → false
console.log('İstanbul'.toLowerCase().length) // → 9  ('İstanbul' 8 karakterdir)
```

Bu, `'İstanbul'.toLowerCase() === 'istanbul'` karşılaştırmasını `false` yapar, metin uzunluğunu değiştirir ve arama kutularında "bulunamadı" sonuçlarına yol açar.

### "Türkiye testi" (Turkey test)

Yazılım dünyasında "Türkiye testi" diye bilinen bir sorun vardır: dile duyarlı fonksiyonları dil **belirtmeden** çağırırsanız, sonuç kodun çalıştığı makinenin dil ayarına bağlı olur.

```js
function baslikMi(etiket) {
  return etiket.toLocaleLowerCase() === 'title' // ✗ dil belirtilmemiş
}

baslikMi('TITLE')
// İngilizce ayarlı makinede → true
// Türkçe ayarlı bir tarayıcıda ya da sunucuda → false  ('TITLE' → 'tıtle')
```

Kural şudur:

| Metnin türü | Doğru araç |
| --- | --- |
| Program içi anahtarlar: HTML etiket adı, HTTP başlığı, dosya uzantısı, sabit değerler (`'POST'`, `'json'`) | `toLowerCase()` / `toUpperCase()`: dilden bağımsızdır, her makinede aynı sonucu verir. |
| Kullanıcıya gösterilen Türkçe metin: başlık, ad soyad, menü | `toLocaleUpperCase('tr-TR')` / `toLocaleLowerCase('tr-TR')`: dili **açıkça** yazın. |
| Kullanıcı metinlerini karşılaştırma, arama, sıralama | `localeCompare(b, 'tr', { sensitivity })` ya da `Intl.Collator('tr')`. |

::: danger Dil belirtmeden `toLocale...` kullanmayın
`toLocaleLowerCase()` ve `toLocaleUpperCase()` argümansız çağrıldığında çalışma ortamının varsayılan dilini kullanır. Bu, aynı kodun geliştiricinin makinesinde, kullanıcının tarayıcısında ve sunucuda farklı sonuç vermesi demektir. Ya dili açıkça yazın ya da dilden bağımsız `toLowerCase()` kullanın.
:::

::: tip CSS'te büyük harfe çevirme
Yalnızca görünüm için büyük harf gerekiyorsa CSS'teki `text-transform: uppercase` kullanılabilir. Tarayıcılar bu dönüşümde öğenin dilini dikkate alır; `<html lang="tr">` yazılı bir sayfada `i` harfi `İ` olarak gösterilir. Sayfanın `lang` özniteliğini doğru yazmak bu yüzden önemlidir.
:::

::: details Uzunluğu değişen başka dönüşümler
Harf dönüşümü her zaman bir karakteri bir karaktere eşlemez:

```js
'ß'.toUpperCase()  // → 'SS'  (Almanca)
'ﬁ'.toUpperCase()  // → 'FI'  (bağlı harf, ligature)
```

Dönüşümden sonra metnin uzunluğunun değişmeyeceğini varsaymayın.
:::

## Dosya adları ve import yolları

JavaScript'te modül yolları birer metindir ve dosyayı bulma işi işletim sisteminin dosya sistemine düşer. Dosya sistemleri ise harf düzeni konusunda farklı davranır:

| Sistem | Varsayılan dosya sistemi | Harf düzeni |
| --- | --- | --- |
| Linux | ext4 (ve çoğu Linux dosya sistemi) | Duyarlı: `Utils.js` ile `utils.js` iki ayrı dosyadır. |
| macOS | APFS | Duyarsız ama harf düzenini korur (**case-insensitive, case-preserving**). Duyarlı biçimde de biçimlendirilebilir. |
| Windows | NTFS | Duyarsız ama harf düzenini korur. Klasör bazında duyarlılık açılabilir (WSL için). |

Bu farkın en bilinen sonucu, geliştiricinin makinesinde çalışan kodun CI sunucusunda ya da Docker kapsayıcısında (ikisi de çoğunlukla Linux) çalışmamasıdır:

<CaseImportCiDiagram />

```js
// Dosya: src/utils.js
// src/main.js içinde:
import { formatla } from './Utils.js'
```

```text
# macOS'ta: çalışır
# Linux'ta:
Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/app/src/Utils.js' imported from /app/src/main.js
```

CommonJS'te (`require('./Utils.js')`) aynı durumda `Error: Cannot find module './Utils.js'` hatası alırsınız.

### Git ve yalnızca harf düzenini değiştiren yeniden adlandırmalar

macOS ve Windows'ta Git, depoyu klonlarken `core.ignorecase` ayarını `true` yapar. Bu durumda bir dosyayı yalnızca harf düzenini değiştirerek yeniden adlandırırsanız (`utils.js` → `Utils.js`) Git değişikliği fark etmeyebilir; depoda eski ad kalır ve Linux'taki herkesin import'u bozulur. Yeniden adlandırmayı Git'e yaptırın:

```sh
git mv utils.js gecici.js
git mv gecici.js Utils.js
git commit -m "utils.js dosyasını Utils.js olarak yeniden adlandır"
```

::: tip Kalıcı çözüm
- Dosya adlarında tek bir düzen seçin; en güvenlisi hep küçük harf ve kebab-case'tir (`kullanici-karti.js`).
- Import yolunu dosya adıyla harfi harfine aynı yazın; düzenleyicinin otomatik import özelliğini kullanın.
- TypeScript'te `forceConsistentCasingInFileNames` seçeneği (güncel sürümlerde varsayılan olarak açık), ESLint'te `import/no-unresolved` kuralı bu hataları yerel makinede yakalar.
- Testleri CI'da Linux üzerinde de çalıştırın.
:::

### URL'ler

URL'nin alan adı (**domain**) kısmı duyarsızdır: `Ornek.COM` ile `ornek.com` aynı yerdir. Yol (**path**) kısmının duyarlı olup olmadığına ise sunucu karar verir; Linux üzerinde çalışan sunucuların çoğunda duyarlıdır:

```js
await fetch('/api/urunler')  // ✓ 200
await fetch('/API/Urunler')  // çoğu sunucuda 404 Not Found
```

## JSON anahtarları ve HTTP başlıkları

JSON bir JavaScript alt kümesinden doğduğu için anahtarları da duyarlıdır. Yanlış harf düzeniyle okunan bir anahtar hata vermez, `undefined` döner:

```js
const kullanici = JSON.parse('{"Ad": "Ada", "userID": 7}')
console.log(kullanici.ad)      // → undefined
console.log(kullanici.Ad)      // → 'Ada'
console.log(kullanici.userId)  // → undefined  (anahtar: userID)

console.log(Object.keys({ ad: 1, Ad: 2, AD: 3 })) // → ['ad', 'Ad', 'AD']  (üç ayrı anahtar)
```

Farklı dillerle yazılmış sunucular farklı gelenekler kullanabilir (C# tarafında `UserId`, Python tarafında `user_id`, JavaScript tarafında `userId`). Sunucuyla anlaştığınız biçimi bir yerde belgeleyin ve veriyi sınırda (API katmanında) tek bir biçime çevirin.

HTTP başlık (**header**) adları ise standart gereği duyarsızdır. Araçlar bunu sizin için halleder ama her biri farklı yoldan:

```js
// Tarayıcı ve Node.js fetch API'si: Headers nesnesi duyarsızdır
const yanit = await fetch('https://ornek.com/api')
yanit.headers.get('content-type')  // ✓
yanit.headers.get('Content-Type')  // ✓ aynı sonuç

// Node.js http sunucusu: gelen başlık adları küçük harfe çevrilmiş sıradan bir nesnedir
import http from 'node:http'
http.createServer((istek, cevap) => {
  istek.headers['content-type']    // → 'application/json'
  istek.headers['Content-Type']    // → undefined  ✗
})
```

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Büyük-küçük harf duyarlılığı | Case sensitivity | Büyük ve küçük harflerin farklı karakter sayılması. |
| Harf düzenine duyarsız | Case-insensitive | Büyük ve küçük harflerin aynı sayılması (HTML etiketleri, CSS özellikleri). |
| Harf düzenini koruyan | Case-preserving | Adı yazıldığı gibi saklayıp karşılaştırmada harf düzenini yok sayan (macOS, Windows dosya sistemleri). |
| Harf katlama | Case folding | Karşılaştırma için metni harf düzeninden bağımsız tek bir biçime getirme. |
| Harf dönüşümü | Case mapping / case conversion | Metni büyük ya da küçük harfe çevirme (`toUpperCase`, `toLowerCase`). |
| Dile duyarlı | Locale-sensitive | Sonucu dil ve bölge kurallarına göre değişen işlem (`toLocaleUpperCase`, `localeCompare`). |
| Dil etiketi | Locale / language tag | `'tr-TR'`, `'en-US'` gibi dil ve bölge kimliği. |
| Karşılaştırıcı | Collator | Metinleri dil kurallarına göre sıralayan ve karşılaştıran nesne (`Intl.Collator`). |
| Birleşen nokta | Combining dot above | `İ` küçültülünce `i`'nin arkasına eklenen U+0307 karakteri. |
| Uyumluluk modu | Quirks mode | Doctype'sız eski sayfalarda tarayıcının eski davranışları taklit ettiği mod. |
| Sürekli tümleştirme | Continuous integration (CI) | Her değişiklikte kodu otomatik derleyip test eden sunucu süreci. |

## Özet

::: tip Özet
- JavaScript adları kod noktası kod noktası karşılaştırır: `ad`, `Ad`, `AD` üç ayrı addır; `If`, `TRUE` anahtar sözcük değildir.
- Bildirilmemiş bir ada (yanlış harf düzeniyle) atama, gevşek modda sessizce küresel değişken oluşturur; katı mod bunu `ReferenceError` yapar.
- Yerleşik adların kesin yazılışı vardır (`Math`, `JSON`, `getElementById`, `innerHTML`). Yanlış yazılmış özellik okumak `undefined`, yazmak yeni bir özellik üretir; hata vermez.
- HTML etiket/öznitelik adları ve CSS özellik adları duyarsızdır; id ve sınıf değerleri duyarlıdır. `tagName` HTML öğeleri için büyük harf döner; `localName` ya da `matches` kullanın.
- `===`, `<` ve varsayılan `sort` kod birimlerine bakar. İnsan metni için `localeCompare` ve `Intl.Collator` kullanın; harf düzenini `sensitivity` ile yok sayın.
- Türkçede `i` ↔ `İ`, `ı` ↔ `I`'dır. `toUpperCase`/`toLowerCase` bunu bilmez; Türkçe metin için `toLocaleUpperCase('tr-TR')` kullanın. Program içi anahtarlarda dilden bağımsız sürümleri kullanın; `toLocale...`'i asla dil belirtmeden çağırmayın.
- macOS ve Windows dosya sistemleri duyarsız, Linux duyarlıdır. Harf düzeni yanlış bir import yolu yerelde çalışır, CI'da patlar.
- JSON anahtarları duyarlıdır; HTTP başlık adları duyarsızdır ama Node.js onları küçük harfe çevirerek verir.
:::

## Kaynaklar

- [MDN: Lexical grammar](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Lexical_grammar)
- [MDN: String.prototype.toLocaleUpperCase()](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/toLocaleUpperCase)
- [MDN: String.prototype.toLowerCase()](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/toLowerCase)
- [MDN: String.prototype.localeCompare()](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/localeCompare)
- [MDN: Intl.Collator](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator)
- [MDN: Element.tagName](https://developer.mozilla.org/docs/Web/API/Element/tagName)
- [MDN: HTMLElement.dataset](https://developer.mozilla.org/docs/Web/API/HTMLElement/dataset)
- [ECMA-262: String.prototype.toLowerCase](https://tc39.es/ecma262/#sec-string.prototype.tolowercase)
- [ECMA-262: String.prototype.toLocaleUpperCase](https://tc39.es/ecma262/#sec-string.prototype.tolocaleuppercase)
- [Node.js: ECMAScript modules](https://nodejs.org/api/esm.html)
