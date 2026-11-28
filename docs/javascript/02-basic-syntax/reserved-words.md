---
title: Ayrılmış sözcükler (Reserved Words)
description: Ayrılmış sözcüğün tanımı ve anahtar sözcükten farkı, her zaman ayrılmış olanlar, gelecek için ayrılmış enum, katı modda ayrılanlar, await ve yield'ın bağlama göre durumu, ES3'ten ES5'e değişen liste, özellik adı olarak serbestlik, undefined/NaN/Infinity gölgeleme tuzağı, arguments ve eval kısıtları.
---

# Ayrılmış sözcükler (Reserved Words)

Bazı sözcükleri değişken, fonksiyon ya da sınıf adı olarak kullanamazsınız: `let if = 1` ya da `function class() {}` daha ayrıştırma aşamasında `SyntaxError` verir. Dilin kendine ayırdığı bu sözcüklere **ayrılmış sözcük** (**reserved word**) denir. Hangi sözcüğün ayrılmış olduğu her zaman sabit değildir: bazıları her yerde, bazıları yalnızca katı modda, bazıları yalnızca modüllerde ya da belirli fonksiyonların içinde ayrılmıştır.

::: info Bu konuda
- Ayrılmış sözcüğün tanımı ve neden gerektiği
- Anahtar sözcük ile ayrılmış sözcük arasındaki fark; standardın beş kategorisi
- Her zaman ayrılmış sözcükler ve hata mesajları
- Gelecek için ayrılmış `enum`
- Yalnızca katı modda ayrılanlar: `implements`, `interface`, `package`, `private`, `protected`, `public`, `let`, `static`, `yield`
- `await`: modüllerde, async fonksiyonlarda ve statik bloklarda
- Bağlama göre tam tablo
- Tarihçe: ES3'te ayrılmış olup ES5'te serbest kalanlar
- Ayrılmış sözcükler özellik adı olarak (ES5'ten beri serbest)
- `undefined`, `NaN`, `Infinity`: ayrılmış değil, küresel özellik; gölgeleme tuzağı
- `arguments` ve `eval`: katı moddaki kısıtlar
:::

## Ayrılmış sözcük nedir?

ECMA-262'nin tanımı kısadır:

> Ayrılmış sözcük, tanımlayıcı olarak kullanılamayan bir IdentifierName'dir.

[Tanımlayıcı (Identifier)](./identifier) sayfasında gördüğünüz gibi standart, tanımlayıcıyı tam olarak bu şekilde kurar: `Identifier : IdentifierName but not ReservedWord`. Yani lexer `if` ile `toplam`'ı aynı türden token olarak okur; parser, ad beklenen bir yerde ayrılmış bir sözcük görürse hata verir.

```js
let if = 1             // ✗ SyntaxError: Unexpected token 'if'
function class() {}    // ✗ SyntaxError: Unexpected token 'class'
const null = 0         // ✗ SyntaxError: Unexpected token 'null'
let true = 1           // ✗ SyntaxError: Unexpected token 'true'
let this = {}          // ✗ SyntaxError: Unexpected token 'this'
var enum = 1           // ✗ SyntaxError: Unexpected reserved word
```

### Neden sözcük ayırmak gerekir?

İki nedeni vardır:

1. **Belirsizliği önlemek.** `if` bir değişken adı olabilseydi `if (x) {}` satırı hem bir koşul deyimi hem de `if` adlı fonksiyonun çağrılıp ardından bir blok yazılması olarak okunabilirdi. Ayrılmış sözcükler parser'ın her sözcüğü tek anlamla okumasını sağlar.
2. **Geleceğe yer açmak.** Bugün kullanılmayan bir sözcüğü ayırmak, ileride o sözcükle yeni bir sözdizimi eklendiğinde mevcut programların bozulmamasını garanti eder. `class`, `const`, `import`, `export` yıllarca hiçbir iş yapmadan ayrılmış olarak bekledi ve ES2015'te görev aldı.

## Anahtar sözcük ile ayrılmış sözcük farkı

[Anahtar sözcük (Keyword)](./keyword), dilbilgisinde görevi olan sözcüktür; ayrılmış sözcük ise ad olarak kullanılamayan sözcüktür. İki küme büyük ölçüde örtüşür ama aynı değildir:

<ReservedWordSetsDiagram />

ECMA-262, adları bu açıdan beş kategoriye ayırır:

| Kategori | Sözcükler | Ad olabilir mi? |
| --- | --- | --- |
| 1. Anahtar sözcük olmayan sıradan adlar | `Math`, `window`, `toString`, `_`, `toplam`… | Her zaman |
| 2. Hiçbir zaman ad olamayanlar | ReservedWord listesindeki her şey (`await` ve `yield` hariç) | Hiçbir zaman |
| 3. Bağlama göre ad olabilenler | `await`, `yield` | Bağlama göre |
| 4. Katı modda ad olamayanlar | `let`, `static`, `implements`, `interface`, `package`, `private`, `protected`, `public` | Yalnızca gevşek (**sloppy**) kodda |
| 5. Her zaman ad olabilen anahtar sözcükler | `as`, `async`, `from`, `get`, `meta`, `of`, `set`, `target` | Her zaman |

Son üç kategorideki sözcüklere standartta **bağlamsal** ya da **koşullu anahtar sözcük** (**contextual / conditional keyword**) denir.

## Her zaman ayrılmış sözcükler

Standardın **ReservedWord** listesinde 38 sözcük vardır. `await` ve `yield` dışındaki 36'sı **koşulsuz** ayrılmıştır; hangi dosyada, hangi modda olursanız olun ad olamazlar:

| Grup | Sözcükler |
| --- | --- |
| Bildirim | `var`, `const`, `function`, `class` |
| Kontrol akışı | `if`, `else`, `switch`, `case`, `default`, `break`, `continue`, `return` |
| Döngü | `for`, `while`, `do` |
| Hata yönetimi | `try`, `catch`, `finally`, `throw` |
| Operatör | `typeof`, `instanceof`, `in`, `new`, `delete`, `void` |
| Modül | `import`, `export` |
| Sınıf | `extends`, `super` |
| Değer | `true`, `false`, `null`, `this` |
| Diğer | `with`, `debugger`, `enum` |
| Bağlama göre | `await`, `yield` |

Her sözcüğün görevi [Anahtar sözcük](./keyword) sayfasında anlatılır.

::: info Mesajlar neden farklı?
V8, bir ayrılmış sözcüğü ad yerine gördüğünde çoğu zaman `Unexpected token 'if'` der; `enum` için `Unexpected reserved word`, katı modda ayrılanlar için `Unexpected strict mode reserved word` der. Farklı mesajlar, motorun hatayı farklı iç kurallarla yakalamasından gelir; hepsi aynı standart kuralının ("Identifier, ayrılmış sözcük olamaz") sonucudur. Mesajların metni standartta tanımlı değildir; Firefox ve Safari farklı ifadeler kullanır.
:::

## Gelecek için ayrılmış: `enum`

`enum`, standartta **gelecek için ayrılmış sözcük** (**future reserved word**) olarak geçen ve her bağlamda ayrılmış olan tek sözcüktür. Dilde hiçbir görevi yoktur; yalnızca ileride bir **numaralandırma** (**enumeration**) sözdizimi eklenebilsin diye ayrılmıştır.

```js
var enum = 1                     // ✗ SyntaxError: Unexpected reserved word
const Renk = { enum: 'özellik' } // ✓ özellik adı olarak serbest
```

TypeScript'teki `enum Renk { Kirmizi, Mavi }` bir TypeScript sözdizimidir; JavaScript motoru bunu çalıştırmaz, TypeScript derleyicisi onu sıradan bir nesneye çevirir. Ayrıntı: [JavaScript ve TypeScript](../01-introduction/javascript-and-typescript).

## Yalnızca katı modda ayrılmış sözcükler

[Katı mod](./strict-mode) (**strict mode**, ES5/2009) açıkken şu dokuz sözcük de ad olarak kullanılamaz:

| Sözcük | Neden ayrıldı? | Bugünkü durumu |
| --- | --- | --- |
| `implements`, `interface`, `package` | Java benzeri bir sınıf sistemi için yer tutucu | JavaScript'te görev almadı; TypeScript `implements` ve `interface`'i kullanır. |
| `private`, `protected`, `public` | Erişim belirleyiciler için yer tutucu | JavaScript özel alanlar için `#` sözdizimini seçti (ES2022); TypeScript üçünü de kullanır. |
| `let` | ES2015 için | ES2015'te bildirim sözcüğü oldu. |
| `static` | Sınıf üyeleri için | ES2015'te sınıflarda bağlamsal anahtar sözcük oldu. |
| `yield` | Üreteçler için | ES2015'te üreteçlerde anahtar sözcük oldu. |

```js
var private = 1            // ✓ gevşek kodda geçerli
var let = 2                // ✓ gevşek kodda geçerli (ama yazmayın)
```

```js
'use strict'               // dosyanın (ya da fonksiyonun) ilk deyimi olmalı
var private = 1            // ✗ SyntaxError: Unexpected strict mode reserved word
var yield = 2              // ✗ SyntaxError: Unexpected strict mode reserved word
```

Katı modun kendiliğinden açık olduğu yerleri unutmayın: **modüller** (`type="module"` betikleri, `.mjs` dosyaları, `import` ile yüklenen dosyalar) ve **sınıf gövdeleri** her zaman katı moddadır. Bu yüzden şu kodlar hiçbir `'use strict'` yazmadan da hata verir:

```js
class let {}               // ✗ SyntaxError: Unexpected strict mode reserved word
class A {
  m() { var static = 1 }   // ✗ SyntaxError: Unexpected strict mode reserved word
}
```

Katı modun nasıl açıldığı [`"use strict"` yönergesi](./use-strict) sayfasında anlatılır.

### `let`'in özel durumu

`let` gevşek kodda bile `let`, `const` ve `class` bildirimlerinde ad olamaz:

```js
let let = 1     // ✗ SyntaxError: let is disallowed as a lexically bound name
const let = 1   // ✗ SyntaxError: let is disallowed as a lexically bound name
var let = 1     // ✓ yalnızca gevşek kodda
```

Bu kural, `let let = 1` gibi okunması imkansız satırları baştan engeller. `var let` ise ES2015 öncesi kodlar bozulmasın diye serbest bırakılmıştır.

## `await`: modüllerde ve async fonksiyonlarda

`await` bugün ReservedWord listesindedir ama standart onu **bağlama göre** serbest bırakır:

| Bağlam | `await` ad olabilir mi? | Örnek hata |
| --- | --- | --- |
| Klasik betik, async fonksiyon dışında (gevşek ya da katı) | Evet | — |
| Modül (her yerde) | Hayır | `SyntaxError: Unexpected reserved word` |
| `async` fonksiyon ve `async` ok fonksiyonu içinde | Hayır | `SyntaxError: Unexpected reserved word` |
| `async` fonksiyonun parametre listesinde | Hayır | `async function f(await) {}` → `SyntaxError: Unexpected reserved word`; ok fonksiyonunda (`async (await) => 1`) V8 `'await' is not a valid identifier name in an async function` der |
| Sınıf statik başlatma bloğu (`static {}`, ES2022) | Hayır | `SyntaxError: Unexpected reserved word` |

```js
// klasik betik (script)
var await = 1
console.log(await)        // → 1  (eski kodlar bozulmasın diye geçerli)

async function getir() {
  let await = 2           // ✗ SyntaxError: Unexpected reserved word
}
```

Modüllerde ES2015'ten beri ayrılmış olması ileriye dönük bir karardı: modüller yeni olduğu için eski kod yoktu, bozulacak bir şey de yoktu. Bu öngörü ES2022'de karşılığını buldu: **üst düzey await** (**top-level await**) ile modülün en üst düzeyinde `await` yazılabilir hale geldi; `await` modülde zaten ayrılmış olduğu için bu ekleme hiçbir kodu bozmadı.

```js
// veri.mjs (modül)
const yanit = await fetch('/api/ayarlar') // ✓ ES2022: üst düzey await
export const ayarlar = await yanit.json()
```

## `yield`: üreteçlerde ve katı modda

`yield` iki durumda ad olamaz: katı modda ve üreteç fonksiyonlarının (`function*`) içinde.

```js
var yield = 1             // ✓ gevşek kod, üreteç dışı

function* sayilar() {
  var yield = 1           // ✗ SyntaxError: Unexpected identifier 'yield'
}
```

Üreteç içindeki hata mesajı ilginçtir: V8 `yield`'ı burada bir anahtar sözcük olarak okur ve `var`'dan sonra bir ad beklediği için "beklenmeyen ad" der.

## Bağlama göre tam tablo

Buraya kadar anlatılanların hepsi tek tabloda:

<ReservedContextMatrixDiagram />

Tabloyu okurken şunu hatırlayın: sınıf gövdeleri modül gibi her zaman katı moddadır; bir fonksiyonun içine `'use strict'` yazarsanız o fonksiyon da "katı kod" sütununa geçer.

## Tarihçe: ES3'ten bugüne

Ayrılmış sözcük listesi dilin tarihi boyunca büyük ölçüde değişti:

<ReservedWordsHistoryDiagram />

### ES3 (1999): uzun "gelecek" listesi

ES3, ileride Java benzeri bir tip sistemi gelebilir düşüncesiyle Java'nın anahtar sözcüklerinin büyük bölümünü ayırmıştı:

```text
abstract  boolean  byte  char  class  const  debugger  double  enum  export
extends  final  float  goto  implements  import  int  interface  long  native
package  private  protected  public  short  static  super  synchronized
throws  transient  volatile
```

Yani ES3'te `var int = 5` ya da `function goto() {}` yazamazdınız. Daha önemlisi, ES3'te ayrılmış sözcükler **özellik adı olarak da** kullanılamıyordu; nesne değişmezlerinin anahtarı ve noktadan sonraki ad bir **Identifier** olmak zorundaydı.

### ES5 (2009): liste kısaldı

ES4 projesi 2008'de terk edilmişti ve Java tarzı bir tip sistemi artık gündemde değildi. ES5:

- Java tipi sözcükleri serbest bıraktı: `abstract`, `boolean`, `byte`, `char`, `double`, `final`, `float`, `goto`, `int`, `long`, `native`, `short`, `synchronized`, `throws`, `transient`, `volatile`. Bugün `let int = 5` geçerlidir.
- `class`, `const`, `enum`, `export`, `extends`, `import`, `super` sözcüklerini her yerde ayrılmış olarak tuttu.
- `implements`, `interface`, `let`, `package`, `private`, `protected`, `public`, `static`, `yield` sözcüklerini yalnızca yeni getirdiği katı moda ayırdı.
- `debugger`'ı gerçek bir deyim yaptı.
- Özellik adlarını **IdentifierName** yaparak ayrılmış sözcükleri özellik adı olarak serbest bıraktı.

### ES2015 ve sonrası

ES2015 yıllardır bekleyen sözcüklere görev verdi (`let`, `const`, `class`, `extends`, `super`, `import`, `export`, `yield`) ve yeni sözcükleri (`of`, `static`, `as`, `from`, `target`) bağlamsal olarak ekledi. ES2017'de `async` ve `await` geldi; `async` hiç ayrılmadı, `await` yalnızca async fonksiyonlarda (ve modüllerde) ayrıldı.

## Ayrılmış sözcükler özellik adı olarak

ES5'ten beri nokta gösteriminde, nesne değişmezlerinin anahtarlarında ve sınıf üyesi adlarında herhangi bir IdentifierName kullanılabilir:

```js
const etiket = { class: 'kirmizi', for: 'eposta', new: true, default: 0 }
console.log(etiket.class)           // → 'kirmizi'

class Liste {
  delete(oge) { /* ... */ }         // ✓ metod adı olarak delete
  static new() { return new Liste() }
}

fetch('/api').catch(console.error)  // Promise.prototype.catch
```

Bu serbestlik, DOM ile çalışırken de işe yarar. HTML'deki `class` ve `for` özniteliklerinin DOM karşılıkları ise ES3 döneminde tasarlandığı için hala farklı adlar taşır: `element.className` ve `label.htmlFor`. ES3'te `element.class` yazılamazdı.

::: warning Eski kodda `p['catch']` görürseniz
ES3'ü uygulayan eski tarayıcılar (özellikle Internet Explorer 8 ve öncesi) `promise.catch(...)` ya da `{ default: 1 }` satırında `SyntaxError` veriyordu. Bu yüzden eski kütüphanelerde `promise['catch'](...)` ve `{ 'default': 1 }` yazımlarına rastlarsınız; Babel'in `transform-member-expression-literals` ve `transform-property-literals` eklentileri de kodu bu biçime çevirmek için vardı. Bugünkü motorlar için bu yazıma gerek yoktur.
:::

### Kısaltılmış yazımda ve yapı bozmada dikkat

Özellik adı serbest olsa da, aynı sözcüğün bir **değişkene** dönüştüğü yerlerde yine Identifier kuralı geçerlidir:

```js
const o = { if }                       // ✗ SyntaxError: Unexpected token 'if'
                                       //   { if } kısaltması { if: if } demektir; ikinci if bir değişken olmalı.

const { class } = etiket               // ✗ SyntaxError: Unexpected token 'class'
const { class: sinif } = etiket        // ✓ özelliği başka bir adla bağlayın
console.log(sinif)                     // → 'kirmizi'
```

Modüllerde de aynı mantık vardır: dışa aktarılan **dış ad** bir IdentifierName olabilir ama içe aktarılan **yerel ad** bir Identifier olmalıdır:

```js
// modul.mjs
const x = 1
export { x as if, x as default }       // ✓ dış adlar: if ve default

// ana.mjs
import { if as kosul } from './modul.mjs'  // ✓ yerel ad: kosul
import { if } from './modul.mjs'           // ✗ SyntaxError: Unexpected reserved word
```

## `undefined`, `NaN`, `Infinity` ayrılmış değildir

Bu üç ad çoğu zaman `null` ve `true` gibi dilin sabitleri sanılır. Değildirler: üçü de **küresel nesnenin** (**global object**) özellikleridir; ne anahtar sözcüktür ne de ayrılmış.

```js
console.log(Object.getOwnPropertyDescriptor(globalThis, 'undefined'))
// → { value: undefined, writable: false, enumerable: false, configurable: false }
```

ES5'ten beri bu özellikler **salt okunur** (`writable: false`) ve **silinemez** (`configurable: false`) yapılmıştır. Küresel düzeyde değiştirmeye çalıştığınızda:

```js
undefined = 5               // gevşek kod: sessizce yok sayılır
console.log(undefined)      // → undefined
```

```js
'use strict'
undefined = 5               // ✗ TypeError: Cannot assign to read only property 'undefined' of object '#<Window>'
```

Klasik bir betiğin en üst düzeyinde `let undefined` ya da `let NaN` yazmak da hata verir, çünkü küresel nesnedeki silinemez bir özellikle çakışır:

```js
let undefined = 1           // ✗ SyntaxError: Identifier 'undefined' has already been declared
```

### Gölgeleme tuzağı

Ancak bir fonksiyonun ya da bloğun **içinde** bu adlarla yeni bir değişken tanımlamak tamamen serbesttir, katı modda bile:

```js
function kontrol(deger) {
  'use strict'
  var undefined = 'tanımlı'   // ✓ hata yok! Küresel undefined'ı bu fonksiyonda gölgeler.
  let NaN = 0
  return deger === undefined  // artık 'tanımlı' ile karşılaştırılıyor
}
console.log(kontrol())        // → false  (beklenen: true)
```

Bu bir **gölgeleme** (**shadowing**) örneğidir: iç kapsamdaki ad, dış kapsamdakini gizler. Hiçbir hata mesajı almazsınız; kod yalnızca yanlış çalışır.

::: details Tarih: `void 0` ve `(function (undefined) { ... })()`
ES3'te küresel `undefined` yazılabilirdi. Herhangi bir betiğin `undefined = true` yazması, sayfadaki bütün `x === undefined` karşılaştırmalarını bozabilirdi. Bu yüzden iki savunma kalıbı yaygınlaştı:

- `x === void 0`: `void` bir operatördür ve her zaman gerçek `undefined` değerini verir; gölgelenemez.
- `(function (window, undefined) { ... })(window)`: jQuery'nin de kullandığı bu kalıpta fonksiyona ikinci argüman verilmez, dolayısıyla `undefined` parametresi kesinlikle gerçek `undefined` olur.

ES5'ten beri küresel `undefined` salt okunur olduğu için bu kalıplara gerek kalmadı. Küçültücüler `void 0`'ı hala kullanır, çünkü `undefined`'dan kısadır.
:::

::: tip Kural
`undefined`, `NaN`, `Infinity`, `eval`, `arguments` adlarını hiçbir zaman değişken ya da parametre adı olarak kullanmayın. ESLint'in `no-shadow-restricted-names` kuralı bunu sizin için denetler.
:::

### Tarayıcının küresel adları

Tarayıcıda küresel nesne `window`'dur ve onun yüzlerce özelliği vardır. Klasik bir betiğin en üst düzeyinde `var` ile bu adları kullanırsanız şaşırtıcı sonuçlar alabilirsiniz:

```js
// tarayıcıda, klasik betiğin en üst düzeyi
var name = 123
console.log(typeof name)   // → 'string'  (window.name her değeri metne çevirir)

let ad = 123               // let küresel nesnenin özelliğini oluşturmaz
console.log(typeof ad)     // → 'number'
```

`name`, `status`, `length`, `top`, `parent`, `origin` gibi adlar ayrılmış değildir ama küresel düzeyde tehlikelidir. Kodunuzu modüllerde yazmak ya da `let`/`const` kullanmak bu sorunu büyük ölçüde ortadan kaldırır. Ayrıntı: [Betik yapısı (Script Structure)](./script-structure).

## `arguments` ve `eval`: katı moddaki kısıtlar

`arguments` ve `eval` de ayrılmış sözcük değildir. Gevşek kodda ad olarak kullanılabilirler (ama bunu yapmak çok kötü bir fikirdir: `var eval = 1` küresel `eval` fonksiyonunu gölgeler). Katı modda ise ikisi için özel kurallar vardır:

| Kısıt | Örnek | Hata |
| --- | --- | --- |
| Bağlama adı olamaz | `let eval = 1`, `var arguments` | `SyntaxError: Unexpected eval or arguments in strict mode` |
| Parametre adı olamaz | `function f(arguments) {}` | `SyntaxError: Unexpected eval or arguments in strict mode` |
| Atama hedefi olamaz | `eval = 1`, `arguments = []` | `SyntaxError: Unexpected eval or arguments in strict mode` |
| Fonksiyon ya da sınıf adı olamaz | `function eval() {}` | `SyntaxError: Unexpected eval or arguments in strict mode` |

Ek olarak, **her modda**, sınıf alanı başlatıcılarında ve statik bloklarda `arguments` kullanılamaz:

```js
class A {
  x = arguments   // ✗ SyntaxError: 'arguments' is not allowed in class field initializer or static initialization block
}
```

Bu adların kısıtlanmasının nedeni, motorun onlara özel davranmasıdır: `eval` çağrıldığı kapsamın değişkenlerine erişebilir, `arguments` ise fonksiyonun parametreleriyle bağlantılı özel bir nesnedir. Bu adları başka şeylere bağlamak hem okuyucuyu hem motorun optimizasyonlarını şaşırtır. Kuralların tamamı [Katı mod](./strict-mode) sayfasındadır.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Ayrılmış sözcük | Reserved word | Tanımlayıcı olarak kullanılamayan IdentifierName. |
| Gelecek için ayrılmış sözcük | Future reserved word | Henüz görevi olmayan ama ileride kullanılmak üzere ayrılan sözcük (`enum`). |
| Bağlamsal anahtar sözcük | Contextual keyword | Yalnızca belirli bir konumda ya da bağlamda anahtar sözcük olan sözcük. |
| Katı mod | Strict mode | ES5 ile gelen, daha sıkı kurallar uygulayan çalışma modu. |
| Gevşek mod | Sloppy mode | Katı mod açık değilken geçerli olan varsayılan mod. |
| Üst düzey await | Top-level await | Modülün en üst düzeyinde `await` kullanılabilmesi (ES2022). |
| Statik başlatma bloğu | Static initialization block | Sınıf içindeki `static {}` bloğu (ES2022). |
| Küresel nesne | Global object | Küresel değişkenleri ve yerleşik değerleri tutan nesne (`globalThis`, tarayıcıda `window`). |
| Gölgeleme | Shadowing | İç kapsamdaki bir adın dış kapsamdaki aynı adı gizlemesi. |
| Kısaltılmış özellik | Shorthand property | `{ ad }` yazımı; `{ ad: ad }` anlamına gelir. |
| Yapı bozma | Destructuring | `const { a } = nesne` biçiminde özellikleri değişkenlere ayırma. |

## Özet

::: tip Özet
- Ayrılmış sözcük, ad olarak kullanılamayan sözcüktür. Anahtar sözcükle büyük ölçüde örtüşür ama aynı değildir: `async`, `of` anahtar sözcüktür ama ayrılmış değildir; `enum` ayrılmıştır ama görevi yoktur.
- ReservedWord listesindeki 38 sözcükten `await` ve `yield` dışındakiler her yerde ayrılmıştır.
- `implements`, `interface`, `package`, `private`, `protected`, `public`, `let`, `static`, `yield` katı modda ayrılır. Modüller ve sınıf gövdeleri her zaman katı moddadır.
- `await` modüllerde, async fonksiyonlarda ve statik bloklarda ayrılmıştır; klasik betikte ad olabilir. `let` hiçbir zaman `let`/`const`/`class` adı olamaz.
- ES3'teki uzun Java kökenli liste ES5'te kısaldı; ES5'ten beri ayrılmış sözcükler özellik adı olarak serbesttir (`obj.class`, `p.catch()`).
- `undefined`, `NaN`, `Infinity` ayrılmış değildir; küresel nesnenin salt okunur özellikleridir ve fonksiyon içinde sessizce gölgelenebilir.
- `arguments` ve `eval` katı modda bağlama adı, parametre adı ya da atama hedefi olamaz.
:::

## Kaynaklar

- [MDN: Lexical grammar, Reserved words](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Lexical_grammar#reserved_words)
- [MDN: Strict mode](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Strict_mode)
- [MDN: undefined](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/undefined)
- [MDN: await](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/await)
- [ECMA-262: Keywords and Reserved Words](https://tc39.es/ecma262/#sec-keywords-and-reserved-words)
- [ECMA-262: Identifiers, Static Semantics: Early Errors](https://tc39.es/ecma262/#sec-identifiers-static-semantics-early-errors)
- [ECMA-262: Value Properties of the Global Object](https://tc39.es/ecma262/#sec-value-properties-of-the-global-object)
