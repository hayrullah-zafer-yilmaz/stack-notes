---
title: Bildirim (Declaration)
description: Ad tanıtan yapılar (var, let, const, function, function*, async function, class, import), bildirim ile ilk değer verme ve atama farkı, ECMA-262'de Statement ve Declaration ayrımı, bildirimlerin yazılabildiği ve yazılamadığı yerler, yukarı taşımaya (hoisting) kısa giriş ve aynı adı iki kez bildirme kuralları.
---

# Bildirim (Declaration)

**Bildirim** (**declaration**), programa yeni bir **ad** tanıtan yapıdır: "Bundan sonra `sayac` diye bir şey var", "`selamla` adında bir fonksiyon var", "`Nokta` adında bir sınıf var." JavaScript'te `var`, `let`, `const`, `function`, `class` ve `import` birer bildirimdir. Bu sayfa, bildirimleri sözdizimi açısından ele alır: hangi yapılar ad tanıtır, bir adı tanıtmak ile ona değer vermek arasındaki fark nedir, bildirimler nereye yazılabilir ve aynı ad iki kez bildirilirse ne olur.

::: info Bu konuda
- Bildirimin tanımı: ad tanıtmak ve bağlama (**binding**)
- Ad tanıtan bütün yapılar: `var`, `let`, `const`, `function`, `function*`, `async function`, `class`, `import`
- Bildirim, ilk değer verme (**initialization**) ve atama (**assignment**) farkı
- ECMA-262'de **Statement** ve **Declaration** ayrımı
- Bildirimlerin yazılabildiği ve yazılamadığı yerler: `if (x) let y = 1` neden hata verir?
- Yukarı taşımaya (**hoisting**) kısa bir giriş
- Aynı adı iki kez bildirme kuralları
:::

::: tip Bu sayfa değişkenleri anlatmıyor
Değişkenlerin kapsamı (**scope**), `var`/`let`/`const` arasındaki bütün farklar, fonksiyonlar ve sınıflar ilerleyen bölümlerde kendi konularında ayrıntılı anlatılacak. Burada yalnızca bildirimlerin **dilbilgisindeki yerini** ve motorun onları nasıl gördüğünü öğreneceksiniz.
:::

## Bildirim nedir?

Bir programda bir ada başvurabilmek için o adın önce bir yerde **bildirilmiş** olması gerekir. Bildirilmemiş bir adı okumaya çalışırsanız motor onu bulamaz:

```js
console.log(sepetToplami)
// ✗ ReferenceError: sepetToplami is not defined
```

Bildirim, motora bir adı ve o adın geçerli olduğu bölgeyi, yani **kapsamı** (**scope**) söyler. Motor her kapsam için bir ad tablosu tutar; standartta bu tablonun adı **ortam kaydıdır** (**Environment Record**). Bir bildirim bu tabloya bir satır ekler: bir ad ile bir değer arasında bir **bağ** (**binding**) kurar.

```js
let sayac = 0                 // ad: sayac → değer: 0
function selamla(ad) {        // ad: selamla → değer: bir fonksiyon nesnesi
  return `Merhaba, ${ad}!`
}
class Nokta {}                // ad: Nokta → değer: bir sınıf (constructor fonksiyonu)
```

Bildirimin kendisi bir değer üretmez; bu yüzden bir [ifade (expression)](./expression) değildir ve bir ifadenin içine yazılamaz:

```js
console.log(let x = 1)    // ✗ SyntaxError: missing ) after argument list
const y = (let z = 1)     // ✗ SyntaxError: Unexpected identifier 'z'
```

## Ad tanıtan yapılar

| Bildirim | Örnek | Tanıttığı ad | İlk sürüm | Not |
| --- | --- | --- | --- | --- |
| `var` | `var sayac = 0` | Değişken | ES1 (1997) | Fonksiyon kapsamlı; standartta bir deyimdir (VariableStatement). |
| `let` | `let toplam = 0` | Değişken | ES2015 | Blok kapsamlı. |
| `const` | `const PI = 3.14` | Sabit bağ | ES2015 | Blok kapsamlı; ilk değeri zorunlu, sonradan atanamaz. |
| `function` | `function f() {}` | Fonksiyon | ES1 | Bütünüyle yukarı taşınır. |
| `function*` | `function* say() {}` | Üreteç (**generator**) fonksiyon | ES2015 | |
| `async function` | `async function getir() {}` | Eşzamansız fonksiyon | ES2017 | |
| `async function*` | `async function* akis() {}` | Eşzamansız üreteç | ES2018 | |
| `class` | `class Nokta {}` | Sınıf | ES2015 | Blok kapsamlı. |
| `import` | `import { a } from './a.js'` | İçe aktarılan bağ | ES2015 | Yalnızca modüllerin en üst düzeyinde. |

`export` da çoğu zaman bir bildirimle birlikte yazılır (`export const x = 1`, `export function f() {}`) ve o bildirimin adını dışa açar. Modüller [Betik yapısı (Script Structure)](./script-structure) konusunda ve ileride kendi bölümlerinde anlatılacak.

```js
var eski = 'fonksiyon kapsamlı'
let yeni = 'blok kapsamlı'
const SABIT = 42

function topla(a, b) { return a + b }
function* sayilar() { yield 1; yield 2 }
async function veriGetir(url) { return fetch(url) }

class Hesap {
  constructor(bakiye) { this.bakiye = bakiye }
}
```

### Bildirim olmadan ad tanıtan yerler

Bazı yapılar dilbilgisinde "bildirim" diye geçmez ama yine de bir kapsama ad tanıtır:

```js
function alan(genislik, yukseklik) { }   // parametreler: genislik, yukseklik
try { } catch (hata) { }                 // catch parametresi: hata
for (const harf of 'abc') { }            // döngü değişkeni: harf (her tur için yeni)
const f = function faktoriyel(n) { }     // adlı fonksiyon ifadesi: faktoriyel yalnızca kendi gövdesinde görünür
```

Son satırdaki `faktoriyel` adı dışarıdan görünmez; çünkü bu bir fonksiyon **bildirimi** değil, adlı bir fonksiyon **ifadesidir**. Aynı yazımın konuma göre bildirim ya da ifade olması [İfade (Expression)](./expression) konusunda anlatılmıştı.

::: info Yeni bir bildirim türü: `using`
Açık kaynak yönetimi (**explicit resource management**) özelliği, `using` ve `await using` adlı iki yeni bildirim getirir. Bu bildirimlerle tanıtılan değer, blok bittiğinde kendiliğinden "kapatılır" (`[Symbol.dispose]()` yöntemi çağrılır). V8 tabanlı ortamlarda, örneğin Chrome 134 (2025) ve Node.js 24'te kullanılabilir; diğer ortamlarda desteği kontrol edin. `let` ve `const` gibi bu bildirimler de tek deyim konumuna yazılamaz.
:::

## Bildirim, ilk değer verme ve atama

Bu üç kavram çoğu zaman aynı satırda yan yana durduğu için karıştırılır:

- **Bildirim** (**declaration**): Adı kapsama tanıtmak. `let sayac` kısmı.
- **İlk değer verme** (**initialization**): Bağa ilk değerini koymak. `let sayac = 0` satırındaki `= 0` kısmı. Bu `=`, atama operatörü değil, bildirimin bir parçasıdır (standartta **Initializer**).
- **Atama** (**assignment**): Zaten var olan bir bağın değerini değiştirmek. `sayac = 5` satırı. Bu bir [ifadedir](./expression).

<DeclarationLifecycleDiagram />

```js
let sayac          // bildirim; ilk değer yazılmadığı için undefined ile başlar
console.log(sayac) // → undefined
sayac = 5          // atama
sayac = sayac + 1  // atama
console.log(sayac) // → 6

const PI = 3.14    // bildirim ve ilk değer: const için ikisi birlikte zorunlu
PI = 3             // ✗ TypeError: Assignment to constant variable.
```

`const` bildiriminde ilk değer zorunludur ve bu bir **sözdizimi** kuralıdır: ilk değer yazılmazsa kod hiç çalışmaz. `const` bir bağa ikinci kez değer yazılması ise bir **çalışma zamanı** hatasıdır: satır çalıştığında `TypeError` fırlatılır.

```js
const VERGI_ORANI     // SyntaxError: Missing initializer in const declaration
let [a, b]            // SyntaxError: Missing initializer in destructuring declaration
```

Bir bildirimde virgülle birden çok ad tanıtabilirsiniz; her birinin kendi ilk değeri olur:

```js
let x = 1, y = 2, z     // üç bildirim; z → undefined
const EN = 800, BOY = 600
```

::: warning Bildirilmemiş bir ada atama
```js
function hesapla() {
  sonuc = 42        // let/const/var yok!
}
hesapla()
console.log(sonuc)  // → 42   katı olmayan modda yanlışlıkla küresel bir değişken oluştu
```
Katı olmayan (**sloppy**) modda, hiç bildirilmemiş bir ada atama yapmak sessizce küresel nesnede bir özellik oluşturur. Bu, bir yazım hatasının (`sonuc` yerine `sounc`) fark edilmeden programın her yerine sızması demektir. Katı modda (`'use strict'`, modüller ve sınıflar) aynı satır `ReferenceError: sonuc is not defined` fırlatır. Her adı mutlaka bir bildirimle tanıtın. Bkz. [Katı mod (Strict Mode)](./strict-mode).
:::

::: warning `let x = y = 1` iki bildirim değildir
```js
let x = y = 1
```
Bu satır yalnızca `x`'i bildirir. İlk değer `y = 1` atama ifadesidir; `y` bildirilmemişse katı olmayan modda küresel bir değişken olur, katı modda `ReferenceError` verir. İki değişken istiyorsanız `let x = 1, y = 1` yazın.
:::

## ECMA-262'de Statement ve Declaration

Standart, bir deyim listesindeki öğeleri iki gruba ayırır:

```text
StatementListItem :
    Statement
    Declaration

Declaration :
    HoistableDeclaration      // function, function*, async function, async function*
    ClassDeclaration          // class
    LexicalDeclaration        // let, const

Statement :
    BlockStatement
    VariableStatement         // var  ← dikkat: Declaration değil, Statement
    EmptyStatement
    ExpressionStatement
    IfStatement
    BreakableStatement        // döngüler ve switch
    ContinueStatement
    BreakStatement
    ReturnStatement
    WithStatement
    LabelledStatement
    ThrowStatement
    TryStatement
    DebuggerStatement
```

`import` ve `export` bu iki grubun ikisinde de yoktur; yalnızca modüllerin üst düzeyinde geçerli olan ayrı bir üst grupta, **ModuleItem** içinde tanımlıdır:

```text
ModuleItem :
    ImportDeclaration
    ExportDeclaration
    StatementListItem
```

<DeclarationGrammarDiagram />

### Bu ayrım neden var?

`if`, `while`, `for`, `do` ve etiketli deyimlerin gövdesi dilbilgisinde bir **Statement** olarak tanımlıdır, **StatementListItem** olarak değil. Yani bu konumlara yalnızca deyim yazılabilir, bildirim yazılamaz. Standart bunu bilerek böyle kurar:

- **Kapsam anlamsız olurdu.** `let`, `const` ve `class` blok kapsamlıdır. `if (x) let y = 1` yazılabilseydi, `y` yalnızca o tek deyimlik "gövdede" yaşar ve hemen yok olurdu; hiçbir kod ona erişemezdi. Bu neredeyse her zaman bir hata olurdu.
- **Belirsizlik doğardı.** Katı olmayan modda `let` ayrılmış bir sözcük değildir ve değişken adı olabilir. Bildirim konumu kısıtlanmasaydı `let` ile başlayan bazı satırların ne anlama geldiğini çözmek çok daha zor olurdu.
- **`var` tarihsel bir istisnadır.** `var` ES1'den (1997) beri vardır ve o zamanlar blok kapsamı yoktu; `if (x) var y = 1` her zaman geçerliydi. ES2015, eski kodu bozmamak için `var`'ı Statement grubunda bıraktı ve yeni blok kapsamlı bildirimleri ayrı bir gruba koydu.

## Bildirimler nereye yazılabilir?

Bir bildirim, bir **deyim listesinin** (**StatementList**) doğrudan öğesi olabileceği her yere yazılabilir:

| Yer | Örnek |
| --- | --- |
| Betiğin ya da modülün en üst düzeyi | `let ayarlar = {}` |
| Fonksiyon gövdesi | `function f() { const x = 1 }` |
| Blok | `if (x) { let y = 1 }`, `{ class A {} }` |
| `switch` içindeki `case` ve `default` maddeleri | `case 1: let a = 1` (dikkat: aşağıya bakın) |
| Sınıfın statik başlatma bloğu (ES2022) | `static { let gecici = hesapla() }` |

Bir **tek deyim konumuna** (**single-statement context**) ise yazılamaz:

```js
if (giris) let mesaj = 'merhaba'
// SyntaxError: Lexical declaration cannot appear in a single-statement context

if (giris) const ID = 7
// SyntaxError: Unexpected token 'const'

if (giris) class Panel {}
// SyntaxError: Unexpected token 'class'

for (const k of liste) let kopya = k
// SyntaxError: Lexical declaration cannot appear in a single-statement context

while (devam) function adim() {}
// SyntaxError: In non-strict mode code, functions can only be declared at top level,
//              inside a block, or as the body of an if statement.

etiket: let x = 1
// SyntaxError: Lexical declaration cannot appear in a single-statement context
```

Çözüm her zaman aynıdır: gövdeyi bir bloğa alın. Blok bir **Statement**'tır ve içi bir **StatementList**'tir; dolayısıyla bildirim kabul eder.

```js
if (giris) {
  let mesaj = 'merhaba'    // ✓
  console.log(mesaj)
}
```

`var` ise bir Statement olduğu için tek deyim konumunda da geçerlidir; ancak blok kapsamı olmadığından değişken `if`'in dışında da görünür:

```js
if (true) var gecici = 1   // ✓ geçerli
console.log(gecici)        // → 1
```

::: warning `if` gövdesinde fonksiyon bildirimi: tarihsel istisna
```js
if (giris) function selamla() {}     // katı olmayan modda geçerli
```
```js
'use strict'
if (giris) function selamla() {}
// SyntaxError: In strict mode code, functions can only be declared at top level or inside a block.
```
Eski tarayıcıların farklı davranışlarıyla uyumluluk için standardın web uyumluluğu ekinde (**Annex B**) katı olmayan modda `if` gövdesine doğrudan fonksiyon bildirimi yazılmasına izin verilir; motor bunu bir bloğun içindeymiş gibi işler. Etiketli fonksiyon bildirimi (`etiket: function f() {}`) de aynı şekilde yalnızca katı olmayan modda geçerlidir. Bu istisnalara güvenmeyin; fonksiyonu her zaman bir bloğun içinde ya da üst düzeyde bildirin.
:::

::: warning `switch` maddeleri tek bir kapsamı paylaşır
```js
switch (komut) {
  case 'basla':
    let mesaj = 'başladı'
    break
  case 'dur':
    let mesaj = 'durdu'     // SyntaxError: Identifier 'mesaj' has already been declared
    break
}
```
Bütün `case` maddeleri, `switch`'in süslü parantezlerinin oluşturduğu **tek bir blok** içindedir. Her madde için ayrı bir kapsam istiyorsanız maddenin gövdesini kendi bloğuna alın: `case 'basla': { let mesaj = '...'; break }`.
:::

### `import` yalnızca en üst düzeyde

`import` bildirimi bir modülün yalnızca en üst düzeyine yazılabilir; bir bloğun, fonksiyonun ya da `if`'in içine yazılamaz. Klasik bir betikte ise hiç yazılamaz:

```js
if (gerekli) import { a } from './a.js'
// SyntaxError: Cannot use import statement outside a module   (klasik betikte)
// SyntaxError: Unexpected token '{'                           (modülde; mesaj motora göre değişir)
```

Koşula bağlı ya da sonradan modül yüklemek için **dinamik içe aktarma** (**dynamic import**, ES2020) kullanılır. `import('./a.js')` bir bildirim değil, bir Promise döndüren bir **ifadedir**; bu yüzden ifade yazılabilen her yerde kullanılabilir:

```js
if (gerekli) {
  const modul = await import('./a.js')   // ✓ (modülde ya da async fonksiyonda)
}
```

## Yukarı taşıma (hoisting): kısa bir giriş

Motor bir kapsamı çalıştırmaya başlamadan **önce**, o kapsamdaki bütün bildirimleri tarar ve adları ortam kaydına ekler. Kod henüz bildirimin satırına gelmemiş olsa da ad o kapsamda zaten **vardır**. Bu davranışa yaygın olarak **yukarı taşıma** (**hoisting**) denir; ama hiçbir satır gerçekte yer değiştirmez. Adların hangi durumla başladığı bildirim türüne göre değişir:

| Bildirim | Kapsama girerken adın durumu | Bildirimden önce kullanmak |
| --- | --- | --- |
| `function` (ve türevleri) | Fonksiyon nesnesi hazır | Çalışır |
| `var` | `undefined` | Hata vermez, `undefined` okunur |
| `let`, `const`, `class` | **Başlatılmamış** (**uninitialized**) | `ReferenceError` |
| `import` | Modül bağlanırken hazırlanır | Çalışır (değer, dışa aktaran modül çalıştıysa hazırdır) |

```js
selamla()                       // → Merhaba   fonksiyon bildirimi hazır
function selamla() { console.log('Merhaba') }

console.log(adet)               // → undefined
var adet = 3

console.log(fiyat)              // ✗ ReferenceError: Cannot access 'fiyat' before initialization
let fiyat = 10
```

Kapsamın başından `let`/`const`/`class` bildirim satırına kadar olan bölgeye **geçici ölü bölge** (**temporal dead zone**, TDZ) denir. Hata mesajındaki "before initialization" ifadesine dikkat edin: motor `fiyat` adını tanıyor, ama bağ henüz başlatılmadı. Bildirilmemiş bir adın mesajı ise farklıdır: `is not defined`. Bu aşamaların tamamı ve sıraları [Çalışma sırası (Execution Order)](./execution-order) konusunda ayrıntılı anlatılır.

## Aynı adı iki kez bildirmek

Aynı kapsamda bir adın iki kez bildirilip bildirilemeyeceği, bildirim türüne bağlıdır. Kural kısaca şudur: **`let`, `const` ve `class` aynı kapsamda başka hiçbir bildirimle aynı adı paylaşamaz.** Bu bir erken hatadır; kod hiç çalışmaz.

```js
let toplam = 10
let toplam = 20         // SyntaxError: Identifier 'toplam' has already been declared

var sayac = 1
let sayac = 2           // SyntaxError: Identifier 'sayac' has already been declared

function hesapla() {}
const hesapla = 1       // SyntaxError: Identifier 'hesapla' has already been declared

class Panel {}
var Panel               // SyntaxError: Identifier 'Panel' has already been declared
```

`var` ve fonksiyon bildirimleri ise tarihsel nedenlerle daha gevşektir:

```js
var a = 1
var a = 2               // ✓ ikinci bildirim yok sayılır, yalnızca atama yapılır
console.log(a)          // → 2

function f() { return 1 }
function f() { return 2 }   // ✓ üst düzeyde: sonraki tanım öncekini geçersiz kılar
console.log(f())            // → 2

var g
function g() {}             // ✓ var ile function aynı adı paylaşabilir
```

| Aynı kapsamda | Sonuç |
| --- | --- |
| `var` + `var` | Geçerli |
| `var` + `function` | Geçerli (betik ya da fonksiyon üst düzeyinde) |
| `function` + `function` (betik ya da fonksiyon üst düzeyinde) | Geçerli; sonraki kazanır |
| `function` + `function` (blok içinde) | Katı olmayan modda geçerli (Annex B), katı modda `SyntaxError` |
| `function` + `function` (modülün üst düzeyinde) | `SyntaxError` (modülde üst düzey fonksiyonlar sözcüksel bildirim gibi davranır) |
| `let` / `const` / `class` + herhangi bir bildirim | `SyntaxError` |
| Parametre + `var` | Geçerli: `function f(a) { var a }` |
| Parametre + `let` / `const` | `SyntaxError`: `function f(a) { let a }` |
| `catch (e)` + `var e` / `let e` | `var` geçerli, `let` `SyntaxError` |
| Bloktaki `var` + aynı fonksiyonda (ya da betikte) dışarıdaki `let` | `SyntaxError`: `var` bloğu aşıp `let`'in kapsamına çıkar |
| Farklı kapsamlarda aynı ad | Geçerli: içteki ad dıştakini gölgeler (**shadowing**) |

```js
let x = 1
{ var x = 2 }      // SyntaxError: Identifier 'x' has already been declared
                   // var bloğu aşıp x'in bildirildiği kapsama çıkar ve çakışır

let renk = 'mavi'
{
  let renk = 'kırmızı'   // ✓ farklı kapsam: dıştakini gölgeler
  console.log(renk)      // → kırmızı
}
console.log(renk)        // → mavi
```

::: warning Farklı betik etiketleri aynı küresel kapsamı paylaşır
Tarayıcıda klasik betikler (`type="module"` olmayanlar) aynı küresel kapsamda çalışır. Birinci betikte `let ayar = 1`, ikinci betikte `let ayar = 2` yazarsanız ikinci betik `SyntaxError: Identifier 'ayar' has already been declared` verir ve **hiç çalışmaz**. Bu hata, ikinci betiğin kendi içinde değil, betik çalışmaya başlamadan hemen önce küresel adlar hazırlanırken oluşur. Modüllerin her biri kendi kapsamına sahip olduğu için bu sorunu yaşamaz. Ayrıntılar: [Betik yapısı (Script Structure)](./script-structure).
:::

::: info Konsoldaki istisna
Chrome DevTools konsolu, deneme yapmayı kolaylaştırmak için ayrı ayrı girilen satırlarda aynı adı `let` ya da `class` ile yeniden bildirmenize izin verir (Chrome 80, 2020). Bu yalnızca konsola özgü bir kolaylıktır; aynı kod bir dosyada `SyntaxError` verir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Bildirim | Declaration | Bir kapsama yeni bir ad tanıtan yapı. |
| Bağ | Binding | Bir ad ile değeri arasındaki ilişki. |
| Kapsam | Scope | Bir adın geçerli olduğu kod bölgesi. |
| Ortam kaydı | Environment Record | Bir kapsamdaki adları ve değerlerini tutan standart yapı. |
| İlk değer verme | Initialization | Bağa ilk değerinin konması; bildirimdeki `= değer`. |
| İlk değer | Initializer | Bildirimdeki `=` ve arkasından gelen ifade. |
| Atama | Assignment | Var olan bir bağın değerini değiştiren ifade. |
| Sözcüksel bildirim | Lexical declaration | `let` ve `const` bildirimleri. |
| Yukarı taşınabilir bildirim | Hoistable declaration | Fonksiyon, üreteç ve eşzamansız fonksiyon bildirimleri. |
| Değişken deyimi | Variable statement | `var` bildirimi; standartta bir Statement'tır. |
| Tek deyim konumu | Single-statement context | `if`, `for`, `while` gövdesi gibi yalnızca bir Statement kabul eden yer. |
| Yukarı taşıma | Hoisting | Bildirimlerin kapsam çalışmadan önce işlenmesi. |
| Geçici ölü bölge | Temporal dead zone (TDZ) | `let`/`const`/`class` adının var olduğu ama başlatılmadığı bölge. |
| Gölgeleme | Shadowing | İç kapsamdaki bir adın dıştaki aynı adı gizlemesi. |
| Dinamik içe aktarma | Dynamic import | `import()` ifadesi; modülü çalışma anında yükler. |
| Üreteç | Generator | `function*` ile tanımlanan, duraklatılabilen fonksiyon. |

## Özet

::: tip Özet
- Bildirim, bir kapsama yeni bir ad tanıtır ve bir bağ kurar: `var`, `let`, `const`, `function`, `function*`, `async function`, `async function*`, `class`, `import`.
- Bildirim, ilk değer verme ve atama farklı şeylerdir. Bildirimdeki `=` atama değil ilk değer vermedir; `const`'ta ilk değer zorunludur.
- ECMA-262'de `let`, `const`, `function` ve `class` birer **Declaration**, `var` ise bir **Statement**'tır; `import`/`export` yalnızca modüllerde geçerli **ModuleItem**'lardır.
- `if`, `for`, `while`, `do` ve etiketli deyimlerin gövdesi tek bir Statement'tır; buraya bildirim yazılamaz (`if (x) let y = 1` → `SyntaxError`). Çözüm, gövdeyi bloğa almaktır.
- Bildirimler kapsam çalışmadan önce işlenir (yukarı taşıma): fonksiyonlar hazırdır, `var` `undefined`'dır, `let`/`const`/`class` ise bildirim satırına kadar TDZ'dedir.
- `let`, `const` ve `class` aynı kapsamda hiçbir bildirimle ad paylaşamaz; `var` ve üst düzey fonksiyon bildirimleri tekrar edilebilir.
- Bildirilmemiş bir ada atama, katı olmayan modda sessizce küresel değişken oluşturur; katı modda `ReferenceError` verir.
:::

## Kaynaklar

- [MDN: Statements and declarations](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements)
- [MDN: let](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/let)
- [MDN: const](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/const)
- [MDN: var](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/var)
- [MDN: Hoisting (sözlük)](https://developer.mozilla.org/docs/Glossary/Hoisting)
- [ECMA-262: ECMAScript Language: Statements and Declarations](https://tc39.es/ecma262/#sec-ecmascript-language-statements-and-declarations)
- [ECMA-262: Let and Const Declarations](https://tc39.es/ecma262/#sec-let-and-const-declarations)
- [ECMA-262: Variable Statement](https://tc39.es/ecma262/#sec-variable-statement)
- [ECMA-262: Modules](https://tc39.es/ecma262/#sec-modules)
- [javascript.info: Variables](https://javascript.info/variables)
