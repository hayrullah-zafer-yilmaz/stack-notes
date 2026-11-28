---
title: Katı mod (Strict Mode)
description: Katı modun ne olduğu, ES5 ile neden geldiği, sessiz hataları nasıl hataya çevirdiği, with, this, arguments, eval, delete, sekizli sayılar ve ayrılmış sözcüklerle ilgili değiştirdiği bütün kurallar.
---

# Katı mod (Strict Mode)

**Katı mod** (**strict mode**), JavaScript'in daha sıkı kurallarla çalışan bir çeşididir. ES5 (2009) ile gelen bu mod, dilin ilk yıllarından kalan hatalı tasarımları kapatır: sessizce yutulan hataları gerçek hatalara çevirir, motorun kodu önceden çözümlemesini zorlaştıran yapıları yasaklar ve `this` gibi kafa karıştıran davranışları sadeleştirir. Katı modda olmayan koda standart **katı olmayan kod** (**non-strict code**) der; topluluk ise ona gayriresmi olarak **gevşek mod** (**sloppy mode**) adını verir.

::: info Bu konuda
- Katı modun ne olduğu ve neden "isteğe bağlı" olarak eklendiği
- Katı modu açmanın yolları (kısaca; ayrıntısı bir sonraki konuda)
- Sessiz hataların hataya dönüşmesi: bildirilmemiş değişkene atama, salt okunur özellikler, `delete`
- Sözdizimi düzeyindeki yasaklar: `with`, sekizli sayılar, yinelenen parametre adları, ayrılmış sözcükler
- `this` değerinin katı modda nasıl değiştiği
- `arguments` ve `eval` üzerindeki kısıtlamalar
- Hatanın ne zaman fırlatıldığı: ayrıştırma anı ve çalışma anı
- Katı modun yapmadıkları ve gevşek koddan katı moda geçiş
:::

## Katı mod neden var?

JavaScript 1995'te on günde tasarlandı ve hızla bütün web'e yayıldı. İlk sürümlerdeki bazı kararların hatalı olduğu kısa sürede anlaşıldı: yazım hatası yapılmış bir değişken adı sessizce yeni bir küresel değişken oluşturuyor, `with` deyimi bir adın hangi değişkene karşılık geldiğini çalışma anına kadar belirsiz bırakıyor, bazı atamalar hiçbir uyarı vermeden yok sayılıyordu.

Bu hataları düzeltmenin önünde büyük bir engel vardı: **web'i bozmamak** (**don't break the web**). Milyonlarca sayfa bu davranışlara dayanıyordu. Dilin kuralları doğrudan değiştirilseydi, eski sayfalar yeni tarayıcılarda çalışmaz hale gelirdi. Bu yüzden ECMAScript 5 (Aralık 2009) çözümü **isteğe bağlı** (**opt-in**) yaptı: eski kurallar varsayılan olarak kaldı, yeni ve sıkı kuralları isteyen kod bunu açıkça belirtti.

Katı mod üç amaca hizmet eder:

| Amaç | Örnek |
| --- | --- |
| Sessiz hataları görünür kılmak | Bildirilmemiş bir değişkene atama küresel değişken oluşturmaz, `ReferenceError` fırlatır. |
| Motorun işini kolaylaştırmak | `with` yasaklanır, `eval` çevresine değişken sızdıramaz; böylece adların hangi değişkene karşılık geldiği kod çalışmadan, yalnızca okunarak (**statik olarak**, **statically**) belirlenebilir. |
| Geleceğe yer açmak | `let`, `static`, `yield`, `private` gibi sözcükler ayrılır; dilin sonraki sürümleri bu sözcükleri anahtar sözcük olarak kullanabilir. |

::: info Katı mod ayrı bir dil değildir
Katı mod, aynı dilin bir **alt kümesine** yakındır. Katı modda geçerli olan kodun neredeyse tamamı gevşek modda da aynı şekilde çalışır. Fark iki yönlüdür: bazı yapılar katı modda yasaktır, birkaç yapı da (`this`, `arguments`, `eval`) iki modda farklı anlam taşır. Bu sayfadaki her kural ECMA-262'nin "The Strict Mode of ECMAScript" başlıklı Ek C'sinde (**Annex C**) listelenir.
:::

## Katı mod nasıl açılır?

Katı modu açmanın iki yolu vardır:

1. **Açıkça**: Bir betiğin ya da fonksiyonun en başına `"use strict"` yönergesini (**directive**) yazarak.
2. **Kendiliğinden**: ES modülleri (`import`/`export` kullanan dosyalar, ES2015) ve sınıf (`class`) gövdeleri her zaman katı moddadır. Bunlar için yönerge yazmanız gerekmez.

```js
'use strict' // dosyanın ilk deyimi: bütün dosya katı modda

function topla(a, b) {
  return a + b // bu fonksiyon da katı modda
}
```

Yönergenin tam olarak nereye yazılabileceği, neden bir metin olduğu, fonksiyon kapsamı ve dosya birleştirme tuzağı gibi ayrıntılar bir sonraki konunun işidir: ["use strict" yönergesi](./use-strict).

::: tip Bugün çoğu zaman zaten katı moddasınız
`type="module"` ile yüklenen script'ler, `.mjs` dosyaları, `package.json` içinde `"type": "module"` bulunan Node.js projeleri ve sınıf gövdeleri katı moddadır. TypeScript'in `strict` seçeneği de `alwaysStrict` ayarını açar. Yine de katı modun kurallarını bilmeniz gerekir: konsol, eski betikler, CommonJS dosyaları ve satır içi olay işleyicileri hala gevşek modda çalışır.
:::

## Hatanın ne zaman fırlatıldığı

Katı modun getirdiği hatalar iki gruba ayrılır ve bu ayrım hatayı anlamanız için önemlidir:

- **Erken hatalar** (**early errors**): Motor kodu **ayrıştırırken** (**parse**) fark ettiği hatalardır ve her zaman `SyntaxError` türündedir. `with` kullanmak, `010` yazmak, aynı parametre adını iki kez kullanmak bu gruptadır. Erken hata varsa betiğin **hiçbir satırı çalışmaz**; hatalı satırdan önceki satırlar da çalışmaz.
- **Çalışma anı hataları** (**runtime errors**): Hatalı satır **çalıştığında** fırlatılır; tür olarak `ReferenceError` ya da `TypeError`'dır. Bildirilmemiş değişkene atama ve salt okunur bir özelliğe yazma bu gruptadır. Hatalı satıra kadar olan kod çalışmış olur; o satır hiç çalışmazsa hata da hiç görülmez.

<StrictErrorTimingDiagram />

```js
'use strict'
console.log('başladı') // hiç yazılmaz: dosya ayrıştırılamadı

function f(a, a) {} // SyntaxError: Duplicate parameter name not allowed in this context
```

```js
'use strict'
console.log('başladı') // → başladı

if (Math.random() > 2) {
  sayac = 1 // bu satır hiç çalışmadığı için hiçbir zaman ReferenceError fırlatmaz
}
```

Bu fark, kodun ayrıştırma ve yürütme aşamalarına ayrılmasından gelir; ayrıntısı [Çalışma sırası (Execution Order)](./execution-order) konusundadır.

## Sessiz hatalar hataya dönüşür

Gevşek modda bazı hatalı işlemler hiçbir şey olmamış gibi devam eder. Katı mod bunları hataya çevirir.

<StrictModeChangesDiagram />

### Bildirilmemiş değişkene atama

Gevşek modda, hiç bildirilmemiş bir ada değer atamak küresel nesne (**global object**) üzerinde yeni bir özellik oluşturur. Yazım hatası yapılmış bir değişken adı böylece fark edilmeden yeni bir küresel değişkene dönüşür:

```js
// Gevşek mod
let toplam = 0
toplm = 10            // yazım hatası: hata yok, küresel 'toplm' oluştu
console.log(toplam)   // → 0
console.log(globalThis.toplm) // → 10
```

```js
'use strict'
let toplam = 0
toplm = 10 // ReferenceError: toplm is not defined
```

Bu kural yalnızca **atamayı** etkiler. Bildirilmemiş bir adı **okumak** her iki modda da `ReferenceError` fırlatır. `typeof` ise iki modda da hata vermez:

```js
console.log(typeof tanimsizAd) // → 'undefined' (iki modda da)
console.log(tanimsizAd)        // ReferenceError: tanimsizAd is not defined (iki modda da)
```

::: warning Bu kuralın atladığı durum
Katı mod yalnızca **çıplak adlara** (**unqualified identifiers**) yapılan atamayı denetler. `globalThis.yeniAd = 1` ya da `window.yeniAd = 1` gibi açık bir özellik ataması katı modda da çalışır ve küresel bir değer oluşturur; çünkü bu bir değişken ataması değil, sıradan bir özellik atamasıdır.
:::

### Salt okunur özelliğe yazma

Bir özellik yazılamaz (**non-writable**) olarak tanımlanabilir. Gevşek modda böyle bir özelliğe atama sessizce yok sayılır; katı modda `TypeError` fırlatır:

```js
'use strict'
const ayar = {}
Object.defineProperty(ayar, 'surum', { value: 1, writable: false })

ayar.surum = 2
// TypeError: Cannot assign to read only property 'surum' of object '#<Object>'
```

Dilin kendi salt okunur değerleri de aynı kurala uyar. `NaN`, `Infinity` ve `undefined` küresel nesnenin yazılamaz özellikleridir:

```js
// Gevşek mod
undefined = 42
console.log(undefined) // → undefined (atama sessizce yok sayıldı)
```

```js
'use strict'
undefined = 42
// TypeError: Cannot assign to read only property 'undefined' of object '#<Window>'
// (Node.js'te: ... of object '#<Object>')
```

### Yalnızca okunabilen erişimci, dondurulmuş nesne

Aynı ilke iki benzer durumda da geçerlidir:

```js
'use strict'
const daire = {
  r: 2,
  get alan() { return 3.14 * this.r * this.r } // yalnızca okuyan (getter) erişimci
}
daire.alan = 10
// TypeError: Cannot set property alan of #<Object> which has only a getter

const sabit = Object.freeze({ ad: 'Ada' })
sabit.yas = 36
// TypeError: Cannot add property yas, object is not extensible
sabit.ad = 'Alan'
// TypeError: Cannot assign to read only property 'ad' of object '#<Object>'
```

Gevşek modda bu üç atama da hiçbir şey yapmadan geçer; nesne değişmez ama programınız değiştiğini sanır.

### İlkel değere özellik ekleme

Metin, sayı ve mantıksal değerler gibi **ilkel değerler** (**primitive values**) özellik tutamaz. Gevşek modda `'abc'.renk = 'mavi'` geçici bir sarmalayıcı nesneye yazılır ve kaybolur. Katı modda bu bir hatadır:

```js
'use strict'
const ad = 'Ada'
ad.renk = 'mavi'
// TypeError: Cannot create property 'renk' on string 'Ada'
```

### `delete` ile silinemeyen özellik

`delete` operatörü bir nesnenin özelliğini siler. Silinemeyen (**non-configurable**) bir özellik için gevşek modda `false` döner; çoğu kod bu dönüş değerine hiç bakmadığı için hata fark edilmez:

```js
// Gevşek mod
console.log(delete Object.prototype) // → false (sessiz başarısızlık)
```

```js
'use strict'
delete Object.prototype
// TypeError: Cannot delete property 'prototype' of function Object() { [native code] }
```

Bir de çıplak bir adı silmeye çalışmak vardır. Gevşek modda `delete x` değişkenleri silemez ama (yanlışlıkla oluşmuş küresel özellikler gibi) bazı adları silebilir; bu belirsizlik yüzünden katı modda bu yazım tamamen yasaktır ve ayrıştırma anında yakalanır:

```js
'use strict'
let sayi = 1
delete sayi // SyntaxError: Delete of an unqualified identifier in strict mode.
```

## Sözdizimi düzeyindeki yasaklar

Bu gruptaki kuralların hepsi erken hatadır: dosya ayrıştırılırken yakalanır ve dosyanın hiçbir satırı çalışmaz.

### `with` deyimi

`with`, bir nesnenin özelliklerini geçici olarak değişken gibi kullanmayı sağlar:

```js
// Gevşek mod
const nokta = { x: 1, y: 2 }
with (nokta) {
  console.log(x + y) // → 3
}
```

Sorun şudur: `with` bloğundaki `x` adının `nokta.x` mi yoksa dışarıdaki bir `x` değişkeni mi olduğu, nesnenin o anda hangi özelliklere sahip olduğuna bağlıdır. Bu da ancak **çalışma anında** bilinebilir. Ne okuyan kişi ne de motor koda bakarak adın neye karşılık geldiğini söyleyebilir; motor bu yüzden bu bloktaki ad erişimlerini optimize edemez.

```js
'use strict'
with (Math) {} // SyntaxError: Strict mode code may not include a with statement
```

Yerine kısa bir değişken ya da yapı bozma (**destructuring**, ileride anlatılacak) kullanın:

```js
'use strict'
const nokta = { x: 1, y: 2 }
const { x, y } = nokta
console.log(x + y) // → 3
```

### Eski sekizli sayı yazımı

Gevşek modda başında `0` olan bir tam sayı **sekizli** (**octal**, 8 tabanlı) olarak okunur. Bu, özellikle tarih ya da kod listelerinde sinsi hatalara yol açar:

```js
// Gevşek mod
console.log(010) // → 8, on değil!
console.log(019) // → 19 (9 sekizli rakam olmadığı için ondalık okunur)
```

Katı mod bu yazımları yasaklar. Sekizli sayı gerekiyorsa ES2015'ten beri `0o` ön ekini kullanın:

```js
'use strict'
console.log(0o10) // → 8 (açık ve okunaklı)

010    // SyntaxError: Octal literals are not allowed in strict mode.
019    // SyntaxError: Decimals with leading zeros are not allowed in strict mode.
'\012' // SyntaxError: Octal escape sequences are not allowed in strict mode.
'\8'   // SyntaxError: \8 and \9 are not allowed in strict mode.
```

Metinlerdeki `\0` (null karakteri) bir istisnadır: arkasından rakam gelmediği sürece katı modda da geçerlidir. Kaçış dizilerinin bütünü [Kaçış karakterleri (Escape Characters)](./escape-characters) konusunda anlatılır.

### Yinelenen parametre adları

```js
// Gevşek mod
function topla(a, a) {
  return a + a
}
console.log(topla(1, 2)) // → 4 (ikinci 'a' birinciyi gölgeler)
```

```js
'use strict'
function topla(a, a) {}
// SyntaxError: Duplicate parameter name not allowed in this context
```

Varsayılan değerli, `...rest` ya da yapı bozmalı parametre kullanan fonksiyonlarda ve ok fonksiyonlarında (**arrow function**) yinelenen parametre adı **gevşek modda bile** yasaktır (ES2015).

::: details Yinelenen özellik adları artık serbest
ES5 katı modu, bir nesne değişmezinde aynı özellik adının iki kez yazılmasını (`{ a: 1, a: 2 }`) da `SyntaxError` sayıyordu. ES2015 bu kısıtlamayı kaldırdı; çünkü hesaplanmış özellik adlarıyla (`{ [ad]: 1 }`) bu denetim zaten ayrıştırma anında yapılamıyordu. Bugün iki modda da geçerlidir ve son yazılan kazanır. Eski kitaplarda bu kuralı görürseniz şaşırmayın.
:::

### `eval` ve `arguments` adları

Katı modda `eval` ve `arguments` sıradan bir ad gibi kullanılamaz: değişken, parametre ya da fonksiyon adı yapılamaz, onlara değer atanamaz.

```js
'use strict'
let eval = 1          // SyntaxError: Unexpected eval or arguments in strict mode
function arguments() {} // SyntaxError: Unexpected eval or arguments in strict mode
function f(eval) {}   // SyntaxError: Unexpected eval or arguments in strict mode
arguments = []        // SyntaxError: Unexpected eval or arguments in strict mode
```

### Geleceğe ayrılmış sözcükler

Katı modda dokuz sözcük daha ayrılmıştır ve ad olarak kullanılamaz: `implements`, `interface`, `let`, `package`, `private`, `protected`, `public`, `static`, `yield`.

```js
// Gevşek mod
var let = 1     // geçerli (ama kesinlikle önerilmez)
var static = 2  // geçerli
```

```js
'use strict'
var static = 2 // SyntaxError: Unexpected strict mode reserved word
```

Bu sözcüklerin hangilerinin hangi bağlamda ayrıldığı [Ayrılmış sözcükler (Reserved Words)](./reserved-words) konusunda tablo halinde verilir.

## `this` değeri değişir

Katı modun en çok fark edilen değişikliği `this` ile ilgilidir. Fonksiyonların ve `this`'in ayrıntısı ilerleyen bölümlerde anlatılacak; burada yalnızca katı modun neyi değiştirdiğine bakacağız.

Bir fonksiyon çağrıldığında ona bir `this` değeri verilir. Bu değer `nesne.metot()` biçiminde çağrıda `nesne`'dir. Ama fonksiyon düz çağrılırsa (`f()`) ya da `call` ile açıkça `undefined`, `null` veya ilkel bir değer verilirse iki mod farklı davranır:

- **Gevşek modda** `this` "düzeltilir": `undefined` ve `null` yerine küresel nesne (`globalThis`, tarayıcıda `window`) konur; ilkel değerler sarmalayıcı nesneye (`Number`, `String`…) dönüştürülür.
- **Katı modda** `this`'e dokunulmaz: fonksiyon ne verildiyse onu alır.

<StrictThisBindingDiagram />

```js
function gevsek() {
  return this
}

function kati() {
  'use strict'
  return this
}

console.log(gevsek() === globalThis) // → true
console.log(kati())                  // → undefined

console.log(typeof gevsek.call(5))   // → 'object' (5, Number nesnesine sarıldı)
console.log(typeof kati.call(5))     // → 'number'
console.log(kati.call(null))         // → null
```

Bu değişikliğin iki faydası vardır:

1. **Güvenlik**: Gevşek modda yanlışlıkla düz çağrılan bir fonksiyon `this` üzerinden küresel nesneye yazabilir. Katı modda `this.ad = 'x'` satırı `TypeError` fırlatır ve hata hemen görülür.
2. **Performans ve sadelik**: İlkel değerleri her çağrıda nesneye sarmak gereksiz bir iştir.

```js
function Kullanici(ad) {
  'use strict'
  this.ad = ad
}

const k = Kullanici('Ada') // 'new' unutuldu
// TypeError: Cannot set properties of undefined (setting 'ad')
// Gevşek modda bu satır sessizce globalThis.ad = 'Ada' yapardı.
```

::: warning Metodu yerinden koparmak
```js
'use strict'
const sayac = {
  deger: 0,
  artir() { this.deger++ }
}

const artir = sayac.artir // metot nesneden koparıldı
artir()
// TypeError: Cannot read properties of undefined (reading 'deger')
```
Gevşek modda aynı kod hata vermez ama `globalThis.deger` üzerinde çalışır (`NaN` üretir); sayaç hiç artmaz. Katı mod hatayı görünür yapar. Çözüm, metodu nesneyle birlikte çağırmak ya da `sayac.artir.bind(sayac)` kullanmaktır.
:::

## `arguments` nesnesi sadeleşir

Gevşek modda `arguments` nesnesi ile parametreler birbirine **bağlıdır** (**mapped arguments object**): birini değiştirmek ötekini de değiştirir. Katı modda bu bağ yoktur; `arguments` çağrı anındaki değerlerin bağımsız bir kopyasıdır:

```js
function gevsek(a) {
  a = 99
  return arguments[0]
}

function kati(a) {
  'use strict'
  a = 99
  return arguments[0]
}

console.log(gevsek(1)) // → 99 (arguments[0] da değişti)
console.log(kati(1))   // → 1  (arguments bağımsız)
```

Ayrıca katı modda `arguments.callee` (çalışan fonksiyonun kendisi) ve fonksiyonların `caller` ile `arguments` özellikleri kullanılamaz. Bunlar çağrı yığınındaki başka fonksiyonlara erişim sağlayarak hem güvenlik açığı hem de optimizasyon engeli oluşturuyordu:

```js
'use strict'
function f() {
  return arguments.callee
}
f()
// TypeError: 'caller', 'callee', and 'arguments' properties may not be accessed
//            on strict mode functions or the arguments objects for calls to them
```

`arguments.callee` yerine fonksiyona bir ad verin; adlı fonksiyon ifadesi kendi gövdesinde kendi adıyla çağrılabilir. Modern kodda `arguments` yerine de kalan parametre (**rest parameter**, `...args`, ES2015) tercih edilir.

## `eval` kendi kapsamında kalır

`eval` bir metni JavaScript kodu olarak çalıştırır. Gevşek modda `eval` içindeki `var` bildirimleri çevredeki kapsama eklenir; yani bir metin, çevresindeki kodun hangi değişkenlere sahip olduğunu çalışma anında değiştirebilir:

```js
// Gevşek mod
function f() {
  eval('var gizli = 42')
  return gizli
}
console.log(f()) // → 42: 'gizli' fonksiyonun kapsamına sızdı
```

Katı modda `eval` kendi kapsamını oluşturur; içindeki bildirimler dışarı çıkmaz:

```js
'use strict'
function f() {
  eval('var gizli = 42')
  return gizli
}
f() // ReferenceError: gizli is not defined
```

Motor açısından anlamı büyüktür: katı modda bir fonksiyonun hangi yerel değişkenlere sahip olduğu, gövdesi okunarak kesin olarak bilinir. `with` yasağıyla birlikte bu kural, adların **sözcüksel olarak** (**lexically**), yani yalnızca kodun yazılışına bakılarak çözülmesini sağlar.

::: danger eval'i katı modda da kullanmayın
Katı mod `eval`'in kapsamını daraltır ama tehlikesini ortadan kaldırmaz. Kullanıcıdan ya da ağdan gelen bir metni `eval` ile çalıştırmak, saldırganın kodunu sizin yetkilerinizle çalıştırmak demektir (**code injection**). Veri ayrıştırmak için `JSON.parse` kullanın.
:::

## Bloktaki fonksiyon bildirimleri

ES2015'ten beri katı modda bir blok (`{ ... }`) içinde bildirilen fonksiyon **yalnızca o blokta** görünür. Gevşek modda ise eski tarayıcılarla uyum için Ek B'deki (**Annex B**) özel kurallar geçerlidir ve fonksiyon bloğun dışına da sızar:

```js
// Gevşek mod
{
  function selamla() { return 'merhaba' }
}
console.log(typeof selamla) // → 'function'
```

```js
'use strict'
{
  function selamla() { return 'merhaba' }
}
console.log(typeof selamla) // → 'undefined'
```

Bu konu [Kod blokları (Code Blocks)](./code-blocks) sayfasında ayrıntılı işlenir.

## Bütün değişikliklerin listesi

| Durum | Gevşek mod | Katı mod | Ne zaman? |
| --- | --- | --- | --- |
| Bildirilmemiş ada atama | Küresel özellik oluşur | `ReferenceError` | Çalışma anı |
| Yazılamaz özelliğe atama (`NaN = 1`) | Yok sayılır | `TypeError` | Çalışma anı |
| Yalnızca getter olan özelliğe atama | Yok sayılır | `TypeError` | Çalışma anı |
| Genişletilemez nesneye özellik ekleme | Yok sayılır | `TypeError` | Çalışma anı |
| İlkel değere özellik ekleme | Yok sayılır | `TypeError` | Çalışma anı |
| Silinemeyen özelliği `delete` | `false` döner | `TypeError` | Çalışma anı |
| Çıplak adı `delete x` | Çalışır | `SyntaxError` | Ayrıştırma |
| `with` deyimi | Çalışır | `SyntaxError` | Ayrıştırma |
| `010`, `09`, `'\012'`, `'\8'` | Sekizli/ondalık okunur | `SyntaxError` | Ayrıştırma |
| Yinelenen parametre adı | Sonuncu kazanır | `SyntaxError` | Ayrıştırma |
| `eval`/`arguments` ad olarak | Geçerli | `SyntaxError` | Ayrıştırma |
| `let`, `static`, `yield`, `public`… ad olarak | Geçerli | `SyntaxError` | Ayrıştırma |
| Düz çağrıda `this` | `globalThis` | `undefined` | — |
| İlkel `this` (`f.call(5)`) | Nesneye sarılır | Olduğu gibi kalır | — |
| `arguments` ile parametre bağı | Bağlı | Bağımsız | — |
| `arguments.callee`, `f.caller` | Çalışır | `TypeError` | Çalışma anı |
| `eval` içindeki `var` | Çevreye sızar | `eval` içinde kalır | — |
| Bloktaki fonksiyon bildirimi | Dışarı sızar (Annex B) | Blok kapsamlı | — |

## Katı modun yapmadıkları

Katı mod güçlü bir emniyet kemeridir ama her şeyi yakalamaz:

- **Tip denetimi yapmaz.** `'5' * 2` katı modda da `10`'dur; `[] + {}` yine çalışır. Tipleri denetlemek için TypeScript gibi araçlar gerekir.
- **Özellik adı yazım hatalarını yakalamaz.** `kullanici.adi` (doğrusu `ad`) okumak iki modda da `undefined` döndürür; yeni bir özelliğe atama da (`kullanici.adi = 'x'`) iki modda da serbesttir.
- **Hızı garanti etmez.** Katı mod bazı optimizasyonların önündeki engelleri kaldırır, ama modern motorlar gevşek kodu da çok iyi optimize eder. Katı modu performans için değil, doğruluk için kullanın.
- **Kapatılamaz.** Bir kod parçası katı moda girdiyse onun içinde gevşek moda dönmenin bir yolu yoktur; `"use sloppy"` diye bir yönerge yoktur.

::: tip Linter ile birlikte kullanın
Katı modun yakalamadığı pek çok hatayı (kullanılmayan değişken, `==` yerine `===`, erişilemeyen kod) ESLint gibi bir **statik çözümleme aracı** (**linter**) kod çalışmadan yakalar. ESLint'in `strict` kuralı, eski kodda yönergenin eksik ya da gereksiz olduğu yerleri de bildirir.
:::

## Eski koddan katı moda geçiş

Yıllar önce yazılmış gevşek bir betiği katı moda taşırken şu sırayı izleyin:

1. **Erken hataları temizleyin.** Dosyanın başına `'use strict'` ekleyip çalıştırın. `with`, sekizli sayılar, yinelenen parametreler ve ayrılmış sözcükler hemen `SyntaxError` olarak görünür; hepsini düzeltin.
2. **Bildirilmemiş atamaları bulun.** Her değişkenin `let`, `const` (ya da eski kodda `var`) ile bildirildiğinden emin olun. Linter'ın `no-undef` kuralı bu işi kod çalışmadan yapar.
3. **`this` kullanımına bakın.** Düz çağrılan ve `this` kullanan fonksiyonlar, katı modda `undefined` alır. Bu fonksiyonların gerçekten küresel nesneye mi yazdığını kontrol edin.
4. **`arguments` ve `eval` kullanımını gözden geçirin.** Parametre ile `arguments` bağına dayanan ya da `eval` ile değişken oluşturan kod davranış değiştirir ve bu değişiklik hata vermeden olur.
5. **Testleri çalıştırın.** Çalışma anı hataları yalnızca ilgili satır çalıştığında ortaya çıkar; ancak iyi bir test kapsamı bunları yakalar.

::: warning Davranışı sessizce değişen kurallar
Listedeki çoğu değişiklik bir hata fırlatır ve kendini belli eder. Ama üç değişiklik **hata vermeden** sonucu değiştirir: `this`'in `undefined` olması (ondan sonra gelen bir erişim hata verebilir), `arguments`'in parametrelerden kopması ve `eval`'in değişken sızdırmaması. Geçiş sırasında en dikkatli bakmanız gereken yerler bunlardır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Katı mod | Strict mode | ES5 ile gelen, daha sıkı kurallarla çalışan dil çeşidi. |
| Gevşek mod | Sloppy mode | Katı olmayan kod için kullanılan gayriresmi ad; standart "non-strict code" der. |
| Yönerge | Directive | Kodun başına yazılan ve motora özel bir talimat veren metin deyimi (`'use strict'`). |
| İsteğe bağlı | Opt-in | Varsayılan olarak kapalı olan, açıkça istenince devreye giren özellik. |
| Erken hata | Early error | Kod çalışmadan, ayrıştırma sırasında bildirilen `SyntaxError`. |
| Çalışma anı hatası | Runtime error | Hatalı satır çalıştığında fırlatılan hata. |
| Küresel nesne | Global object | Küresel değişkenlerin ve yerleşik değerlerin özellik olarak durduğu nesne (`globalThis`). |
| Yazılamaz özellik | Non-writable property | Değeri değiştirilemeyen özellik. |
| Silinemeyen özellik | Non-configurable property | `delete` ile silinemeyen, tanımı değiştirilemeyen özellik. |
| Genişletilemez nesne | Non-extensible object | Yeni özellik eklenemeyen nesne (`Object.freeze`, `Object.preventExtensions`). |
| İlkel değer | Primitive value | Nesne olmayan temel değer: metin, sayı, mantıksal değer, `null`, `undefined`, `bigint`, `symbol`. |
| Sekizli sayı | Octal literal | 8 tabanlı sayı; modern yazımı `0o17`. |
| Bağlı arguments nesnesi | Mapped arguments object | Parametrelerle eşzamanlı değişen, gevşek moda özgü `arguments` nesnesi. |
| Sözcüksel çözümleme | Lexical resolution | Bir adın neye karşılık geldiğinin kodun yazılışına bakılarak belirlenmesi. |
| Kod enjeksiyonu | Code injection | Dışarıdan gelen metnin kod olarak çalıştırılmasıyla oluşan güvenlik açığı. |

## Özet

::: tip Özet
- Katı mod, ES5 (2009) ile gelen ve web'i bozmamak için isteğe bağlı bırakılan sıkı kurallar kümesidir. Modüller ve sınıf gövdeleri kendiliğinden katı moddadır.
- Sessiz hatalar hataya dönüşür: bildirilmemiş ada atama `ReferenceError`; salt okunur, yalnızca getter'lı ya da dondurulmuş nesneye yazma ve silinemeyen özelliği silme `TypeError` fırlatır.
- `with`, eski sekizli sayılar, yinelenen parametreler, `delete x`, `eval`/`arguments` ve ayrılmış sözcükleri ad olarak kullanmak ayrıştırma anında `SyntaxError` verir; bu durumda dosyanın hiçbir satırı çalışmaz.
- Düz çağrılan fonksiyonda `this` `undefined` olur; ilkel `this` sarılmaz.
- `arguments` parametrelerden bağımsızdır, `callee`/`caller` yasaktır; `eval` değişken sızdıramaz.
- Katı mod tip denetimi yapmaz, hızı garanti etmez ve açıldığı yerde kapatılamaz.
:::

## Kaynaklar

- [MDN: Strict mode](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Strict_mode)
- [ECMA-262: Strict mode code](https://tc39.es/ecma262/#sec-strict-mode-code)
- [ECMA-262: The Strict Mode of ECMAScript (Annex C)](https://tc39.es/ecma262/#sec-strict-mode-of-ecmascript)
- [javascript.info: The modern mode, "use strict"](https://javascript.info/strict-mode)
- [MDN: with](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/with)
- [MDN: this](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/this)
