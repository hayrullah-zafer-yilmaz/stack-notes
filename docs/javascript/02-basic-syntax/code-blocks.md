---
title: Kod blokları (Code Blocks)
description: Blok deyiminin yapısı ve motorun onu nasıl gördüğü, if/for/while gövdesi olarak bloklar, blok kapsamı (let, const, class), gölgeleme, TDZ, döngülerde blok kapsamı, switch tuzağı, bloktaki fonksiyon bildirimleri, etiketli bloklar ve boş blok.
---

# Kod blokları (Code Blocks)

**Blok** (**block**) ya da tam adıyla **blok deyimi** (**block statement**), süslü parantezler arasına yazılmış sıfır ya da daha çok deyimdir. Motor bir bloğu, içinde kaç deyim olursa olsun **tek bir deyim** olarak görür; bu sayede dilbilgisinin yalnızca bir deyime izin verdiği yerlere (örneğin `if`'in gövdesine) birden çok deyim yerleştirebilirsiniz. ES2015'ten beri bloklar bir görev daha üstlenir: her blok, `let`, `const` ve `class` ile bildirilen adlar için kendi **kapsamını** (**scope**) açar.

::: info Bu konuda
- Blok deyiminin dilbilgisi ve motorun bloğu nasıl gördüğü
- Blokların `if`, `else`, `for`, `while` gövdesi olarak kullanımı; girinti tuzağı ve sahipsiz `else`
- Blok kapsamı (**block scope**): `let`, `const`, `class` ve `var` farkı
- Gölgeleme (**shadowing**), geçici ölü bölge (**TDZ**) ve yeniden bildirim hataları
- Döngülerde blok kapsamı: her tur için yeni bağlama
- `switch` gövdesindeki ortak kapsam tuzağı
- Bloktaki fonksiyon bildirimleri: katı modda ve Annex B kurallarıyla
- Etiketli bloklar ve `break`
- Boş blok ve bloğun tamamlanma değeri
:::

## Blok nedir?

ECMA-262 bloğu şöyle tanımlar:

```text
BlockStatement : Block
Block          : { StatementList(isteğe bağlı) }
```

Yani bir blok, bir açılış süslü parantezi `{`, isteğe bağlı bir deyim listesi ve bir kapanış süslü parantezi `}` içerir. Bir blok, başka hiçbir yapıya bağlı olmadan da yazılabilir:

```js
{
  const selam = 'Merhaba'
  console.log(selam) // → Merhaba
}
```

Bu kod, programın akışında sıradan bir deyim gibi çalışır: motor bloğa girer, içindeki deyimleri yukarıdan aşağıya çalıştırır ve bloktan çıkar.

### Motorun gözünden blok

Ayrıştırıcı bir bloğu soyut sözdizimi ağacında (**AST**) tek bir düğüm olarak temsil eder; içindeki deyimler bu düğümün çocuklarıdır. ESTree biçiminde:

```text
{ const selam = 'Merhaba'; console.log(selam) }

BlockStatement
└─ body
   ├─ VariableDeclaration (kind: "const")
   └─ ExpressionStatement
      └─ CallExpression (console.log)
```

Bloğun deyim olarak yazımı hakkında iki şeyi hatırlatalım:

- **Bloktan sonra noktalı virgül yazılmaz.** Kapanış `}` bloğun sınırını kesin olarak belirler. Fazladan yazılan `;` bir boş deyimdir ([Noktalı virgül](./semicolon)).
- **Deyim başındaki `{` her zaman bloktur.** Dilbilgisi, bir ifade deyiminin `{` ile başlamasına izin vermez; bu yüzden satır başındaki `{` hiçbir zaman nesne değişmezi olarak okunmaz.

```js
{ ad: 'Ada' }            // blok: içinde "ad" adlı bir etiket ve 'Ada' ifadesi var
const k = { ad: 'Ada' }  // nesne değişmezi: "=" işaretinden sonra ifade beklenir
```

Süslü parantezin blok dışındaki bütün anlamları (nesne, fonksiyon gövdesi, yapı bozma, şablon) [Süslü parantezler (Curly Braces)](./curly-braces) sayfasında anlatılır.

## Blok bir gövde olarak

Blokların en yaygın kullanımı, `if`, `else`, `for`, `while` ve `do...while` deyimlerinin gövdesi olmaktır. Bu deyimlerin dilbilgisinde gövde **tek bir deyimdir**:

```text
IfStatement    : if ( Expression ) Statement else Statement
                 if ( Expression ) Statement
WhileStatement : while ( Expression ) Statement
```

Gövdeye birden çok deyim yazmak istediğinizde onları bir bloğa koyarsınız. Blok da bir deyim olduğu için kurala uyar.

<CodeBlockBodyDiagram />

```js
const girisYapti = false

if (girisYapti)
  console.log('Hoş geldiniz')
  console.log('Menü gösteriliyor') // ✗ koşul false olsa da çalışır

if (girisYapti) {
  console.log('Hoş geldiniz')
  console.log('Menü gösteriliyor') // ✓ ikisi de koşula bağlı
}
```

::: warning Girinti blok yerine geçmez
JavaScript'te girintinin (**indentation**) hiçbir sözdizimsel anlamı yoktur; Python'dan farklı olarak satır başındaki boşluklar bir gövde oluşturmaz. Süslü parantez yoksa koşula yalnızca **ilk deyim** bağlanır. Bu hata türü gerçek dünyada da pahalıya patlamıştır: Apple'ın 2014'te düzelttiği "goto fail" güvenlik açığı (CVE-2014-1266), C dilinde süslü parantezsiz bir `if`'in altına yanlışlıkla iki kez yazılmış bir satırdan doğmuştu.
:::

### Sahipsiz else

İç içe `if` deyimlerinde süslü parantez kullanmazsanız, `else`'in hangi `if`'e ait olduğu girintiden değil dilbilgisinden belirlenir: `else` her zaman **kendisine en yakın**, henüz `else`'i olmayan `if`'e bağlanır. Bu duruma **sahipsiz else** (**dangling else**) sorunu denir.

```js
const a = false
const b = true

if (a)
  if (b) console.log('a ve b')
else
  console.log('a değil') // ✗ hiç yazdırılmaz: bu else iç if'e (b) aittir
```

Girinti `else`'in dıştaki `if (a)`'ya ait olduğunu düşündürür, ama motor onu `if (b)`'ye bağlar. `a` false olduğu için iç `if` hiç çalışmaz ve hiçbir şey yazdırılmaz. Bloklar niyeti açıkça gösterir:

```js
if (a) {
  if (b) console.log('a ve b')
} else {
  console.log('a değil') // ✓ → a değil
}
```

::: tip Her zaman süslü parantez kullanın
Gövde tek satır olsa bile blok kullanmak, sonradan satır eklendiğinde oluşacak hataları önler. ESLint'in `curly` kuralı bu alışkanlığı zorunlu kılabilir. Tek satırlık kısa koşullar (`if (!veri) return`) birçok stil kılavuzunda kabul görür; ama gövde alt satıra geçiyorsa süslü parantez kullanın.
:::

### Bloğun zorunlu olduğu yerler

Bazı yapılar herhangi bir deyimi değil, yalnızca blok kabul eder:

| Yapı | Gövde | Örnek |
| --- | --- | --- |
| `if`, `else`, `for`, `while`, `do...while` | Herhangi bir deyim (blok da olabilir) | `if (x) f()` · `if (x) { f() }` |
| `try`, `catch`, `finally` | Her zaman blok | `try { … } catch (hata) { … }` |
| Fonksiyon gövdesi | Her zaman süslü parantez (dilbilgisinde ayrı bir yapı: **FunctionBody**) | `function f() { … }` |
| Sınıf gövdesi | Her zaman süslü parantez (**ClassBody**) | `class A { … }` |
| `switch` | Her zaman süslü parantez (**CaseBlock**) | `switch (x) { case 1: … }` |

Fonksiyon gövdesi teknik olarak bir blok değildir ama benzer davranır: kendi kapsamını açar ve içindeki deyimleri sırayla çalıştırır. Fonksiyonlar ilerleyen bölümlerde ayrıntılı anlatılacak.

### Gövde olarak yazılamayan bildirimler

`let`, `const` ve `class` bildirimleri tek deyimlik bir gövde olamaz. Bir adı yalnızca kendi içinde geçerli bir kapsamda bildirip hemen kaybetmenin anlamı olmadığı için dilbilgisi buna izin vermez:

```js
if (hazir) let durum = 'açık'
// SyntaxError: Lexical declaration cannot appear in a single-statement context

if (hazir) { let durum = 'açık' } // ✓ blok içinde geçerli
```

## Blok kapsamı (Block scope)

ES2015'ten önce JavaScript'te yalnızca iki kapsam vardı: **küresel kapsam** (**global scope**) ve **fonksiyon kapsamı** (**function scope**). `var` ile bildirilen bir değişken, bir bloğun içinde de yazılsa bütün fonksiyona aitti. ES2015 ile gelen `let`, `const` ve `class` bildirimleri ise **blok kapsamlıdır** (**block-scoped**): yalnızca bildirildikleri bloğun içinde görünürler.

<CodeBlockScopeDiagram />

```js
{
  let gecici = 2
  const oran = 0.5
  class Nokta {}
  console.log(gecici * oran) // → 1
}

console.log(typeof gecici) // → 'undefined'
console.log(oran)          // ✗ ReferenceError: oran is not defined
```

`var` ise bloğu tanımaz; bildirimi en yakın fonksiyonun kapsamına (fonksiyon dışındaysa üst düzey kapsama) bağlanır:

```js
{
  var sonuc = 42
}
console.log(sonuc) // → 42
```

| Bildirim | Kapsam | Bloktan dışarı sızar mı? |
| --- | --- | --- |
| `var` | Fonksiyon (ya da üst düzey) | Evet |
| `let` | Blok | Hayır |
| `const` | Blok | Hayır |
| `class` | Blok | Hayır |
| `function` (katı modda) | Blok | Hayır (katı olmayan modda özel kurallar var, aşağıda) |

Değişken bildirimleri ilerleyen bölümlerde ayrıntılı anlatılacak; burada önemli olan, blokların bu adlar için bir **sınır** oluşturmasıdır.

### Motor bir bloğu nasıl çalıştırır?

ECMA-262'ye göre içi boş olmayan bir blok çalıştırılırken motor şu adımları izler:

1. Mevcut **sözcüksel ortamı** (**lexical environment**) bir kenara kaydeder.
2. Yeni bir **bildirimsel ortam kaydı** (**declarative Environment Record**) oluşturur; bu kaydın dış ortamı, kaydettiği mevcut ortamdır.
3. Bloktaki `let`, `const` ve `class` adlarını bu kayda **başlatılmamış** (**uninitialized**) olarak ekler. Bloktaki fonksiyon bildirimlerini ise hemen değerleriyle oluşturur.
4. Bloğun deyimlerini bu yeni ortamda sırayla çalıştırır.
5. Blok bittiğinde, bir hata fırlatılmış olsa bile, kaydettiği eski ortama geri döner.

Bir ad arandığında motor önce en içteki ortama, bulamazsa onun dış ortamına bakar ve bu zinciri küresel kapsama kadar izler. Hiçbir yerde bulamazsa `ReferenceError` oluşur.

Bu adımlar **bloğun her çalışmasında** yeniden yapılır: bir döngünün gövdesindeki blok her turda yeni bir ortam alır. İçi boş bir blok (`{}`) için ortam oluşturulmaz.

::: info Optimizasyon notu
Yukarıdaki adımlar standardın tarif ettiği davranıştır. V8 gibi motorlar, bloktaki değişkenleri hiçbir kapanış (**closure**) yakalamıyorsa onları ayrı bir ortam nesnesi kurmadan doğrudan yazmaçlarda ya da yığın çerçevesinde tutabilir. Bu bir optimizasyondur; gözlemlenebilir davranışı değiştirmez.
:::

### Gölgeleme (Shadowing)

İç blokta, dış kapsamdaki bir adla aynı adı taşıyan bir bildirim yapabilirsiniz. Bloğun içinde iç bildirim geçerlidir; dıştaki ad görünmez olur ama değişmez. Buna **gölgeleme** (**shadowing**) denir:

```js
const mesaj = 'dış'
{
  const mesaj = 'iç'
  console.log(mesaj) // → iç
}
console.log(mesaj)   // → dış
```

### Geçici ölü bölge (TDZ)

Adım 3'te gördüğünüz gibi, bloktaki `let`, `const` ve `class` adları blok başladığı anda **oluşturulur** ama bildirimin satırına gelinene kadar **başlatılmaz**. Bloğun başından bildirim satırına kadar olan bölgeye **geçici ölü bölge** (**Temporal Dead Zone**, TDZ) denir. Bu bölgede ada erişmek `ReferenceError` verir; dıştaki aynı adlı değişkene de ulaşılamaz, çünkü iç ad onu daha bloğun ilk satırında gölgelemiştir:

```js
const x = 'dış'
{
  console.log(x) // ✗ ReferenceError: Cannot access 'x' before initialization
  const x = 'iç'
}
```

Yukarı taşıma (**hoisting**) ve TDZ'nin ayrıntıları [Çalışma sırası (Execution Order)](./execution-order) sayfasında anlatılır.

### Aynı blokta yeniden bildirim

Aynı blokta bir adı `let`, `const` ya da `class` ile iki kez bildiremezsiniz. Bu bir **erken hatadır** (**early error**): kod çalışmadan, ayrıştırma sırasında bildirilir.

```js
{
  let a = 1
  let a = 2 // SyntaxError: Identifier 'a' has already been declared
}
```

`var`, bloğun dışına taşındığı için dıştaki bir `let` ile de çakışabilir:

```js
let sayac = 0
{
  var sayac = 1 // SyntaxError: Identifier 'sayac' has already been declared
}
```

Farklı bloklarda aynı adı kullanmak ise serbesttir; her blok kendi ortamına sahiptir:

```js
{ const sonuc = 'A'; console.log(sonuc) } // → A
{ const sonuc = 'B'; console.log(sonuc) } // → B
```

## Döngülerde blok kapsamı

`for` başlığında `let` ile bildirilen değişken, döngünün **her turu için yeniden oluşturulur** ve bir önceki turun değeriyle başlatılır. Gövdedeki blok da her turda yeni bir ortam aldığı için, her tur kendi kopyasını görür. Bu fark, değişkeni daha sonra çalışacak bir fonksiyonun içinde kullandığınızda ortaya çıkar:

```js
const yeni = []
for (let i = 0; i < 3; i++) {
  yeni.push(() => i)        // her fonksiyon kendi turunun i'sini hatırlar
}
console.log(yeni.map((f) => f())) // → [0, 1, 2]

const eski = []
for (var j = 0; j < 3; j++) {
  eski.push(() => j)        // hepsi aynı, fonksiyon kapsamındaki tek j'yi görür
}
console.log(eski.map((f) => f())) // → [3, 3, 3]
```

`var j` bütün döngü boyunca tek bir değişkendir; fonksiyonlar çağrıldığında döngü bitmiş ve `j` 3 olmuştur. `let i` ise her turda ayrı bir bağlamadır (**binding**). Fonksiyonların dış değişkenleri nasıl hatırladığı (kapanışlar) ilerleyen bölümlerde ayrıntılı anlatılacak.

Aynı nedenle `for...of` ve `for...in` başlığında `const` kullanılabilir; her tur yeni bir `const` bağlaması oluşturur:

```js
for (const renk of ['kırmızı', 'mavi']) {
  console.log(renk) // → kırmızı, sonra mavi
}
```

Klasik `for (const i = 0; i < 3; i++)` ise ilk güncellemede `TypeError: Assignment to constant variable.` verir; çünkü `i++` aynı sabite değer atamaya çalışır.

## Blokları ne için kullanırız?

Gövde olmanın dışında, tek başına yazılan bloklar iki iş için kullanılır:

**1. Geçici değişkenlerin ömrünü sınırlamak.** Uzun bir fonksiyonda yalnızca birkaç satır için gereken ara değişkenleri bir bloğa almak, adların geri kalan kodla çakışmasını önler ve okura "bu değişkenler burada bitiyor" mesajı verir:

```js
let ortalama
{
  const notlar = [70, 85, 90]
  let toplam = 0
  for (const n of notlar) toplam += n
  ortalama = toplam / notlar.length
}
console.log(ortalama) // → 81.66666666666667
// notlar ve toplam burada erişilemez
```

**2. IIFE yerine kapsam açmak.** ES2015 öncesinde yalnızca fonksiyonlar kapsam açtığı için, değişkenleri dışarıdan gizlemek amacıyla hemen çağrılan fonksiyon ifadeleri (**IIFE**) kullanılırdı. Amaç yalnızca kapsam ise bugün bir blok yeterlidir:

```js
// ES5 dönemi
;(function () {
  var gizli = 'yalnızca burada'
})()

// ES2015 ve sonrası
{
  const gizli = 'yalnızca burada'
}
```

Bloğun açtığı kapsam yalnızca `let`, `const` ve `class` için geçerlidir; içine `var` yazarsanız değişken yine dışarı sızar. Modüller (`type="module"`) ise dosyanın tamamı için zaten ayrı bir kapsam açar ([Betik yapısı](./script-structure)).

## switch gövdesi tek bir bloktur

`switch` deyiminin süslü parantezleri bütün `case` dalları için **tek bir kapsam** oluşturur. Dallar ayrı bloklar değildir. Bu yüzden farklı dallarda aynı adı `let` ya da `const` ile bildirmek hata verir:

```js
switch (komut) {
  case 'basla':
    const mesaj = 'Başlıyor'
    break
  case 'dur':
    const mesaj = 'Duruyor' // SyntaxError: Identifier 'mesaj' has already been declared
    break
}
```

Daha sinsi bir durum, bir dalda bildirilen adın başka bir dalda kullanılmasıdır: ad bütün `switch` boyunca vardır ama bildirim satırı çalışmadığı için TDZ'dedir.

```js
switch (2) {
  case 1:
    let sonuc = 'bir'
    break
  case 2:
    sonuc = 'iki' // ✗ ReferenceError: Cannot access 'sonuc' before initialization
}
```

::: tip Her case için ayrı blok
Bir `case` dalında `let`, `const` ya da `class` kullanacaksanız dalın gövdesini kendi bloğuna alın:
```js
switch (komut) {
  case 'basla': {
    const mesaj = 'Başlıyor'
    console.log(mesaj)
    break
  }
  case 'dur': {
    const mesaj = 'Duruyor'
    console.log(mesaj)
    break
  }
}
```
ESLint'in `no-case-declarations` kuralı bu hatayı yakalar.
:::

## Bloktaki fonksiyon bildirimleri

Bir bloğun içinde fonksiyon bildirimi yapmak ES5'te (2009) standart dışıydı; tarayıcılar buna yine de izin veriyor ama her biri farklı davranıyordu. ES2015 bu durumu iki kurala bağladı.

### Katı modda: blok kapsamlı

Katı modda (ve her zaman katı çalışan modüllerde) bloktaki bir fonksiyon bildirimi **blok kapsamlıdır**. Ayrıca blok başladığında hemen oluşturulduğu için, bloğun içinde bildirim satırından önce de çağrılabilir:

```js
'use strict'
{
  console.log(kare(3)) // → 9 (blok içinde yukarı taşınır)
  function kare(x) { return x * x }
}
console.log(typeof kare) // → 'undefined'
```

### Katı olmayan modda: Annex B kuralları

Katı olmayan (**sloppy**) modda, eski web sayfalarını bozmamak için ECMA-262'nin Annex B ekindeki "web uyumluluğu" kuralları uygulanır. Fonksiyon yine blokta bildirilir, ama ayrıca çevreleyen fonksiyonda (ya da betiğin üst düzeyinde) `var` benzeri bir bağlama oluşturulur. Bu bağlama başta `undefined`'dır; fonksiyon bildirimine sıra geldiğinde değeri dışarıya kopyalanır:

```js
// Katı olmayan modda çalışan klasik bir betik
console.log(typeof selamla) // → 'undefined' (ad var ama değeri yok)
{
  function selamla() { return 'merhaba' }
}
console.log(typeof selamla) // → 'function' (blok çalıştıktan sonra dışarıda da görünür)
```

Aynı kod katı modda çalışsaydı ikinci `typeof` de `'undefined'` verirdi; yani bir dosyanın başındaki tek bir yönerge, adın bloktan dışarı sızıp sızmadığını değiştirir. Bu belirsizlikten kaçınmanın en kolay yolu katı mod ya da modül kullanmak ve blok içindeki fonksiyonları `const` ile bir fonksiyon ifadesine atamaktır:

```js
{
  const selamla = () => 'merhaba' // her modda blok kapsamlı, TDZ kurallarına uyar
}
```

::: warning Katı modda tek deyimlik gövdede fonksiyon bildirimi
```js
'use strict'
if (hazir) function baslat() {}
// SyntaxError: In strict mode code, functions can only be declared at top level or inside a block.
```
Katı olmayan modda Annex B buna da izin verir, ama sonuç okunması zor bir koddur. Fonksiyonu bir bloğun içine alın: `if (hazir) { function baslat() {} }`.
:::

Katı modun bütün kuralları [Katı mod (Strict Mode)](./strict-mode) sayfasında anlatılır.

## Etiketli bloklar

Bir deyimin önüne `ad:` yazarak ona bir **etiket** (**label**) verebilirsiniz. Etiketler çoğunlukla döngülerle kullanılır, ama bir blok da etiketlenebilir. Etiketli bir bloğun içinden `break etiket` ile bloğun sonuna atlanır:

```js
const form = { ad: 'Ada', eposta: '' }

dogrula: {
  if (!form.ad) {
    console.log('Ad eksik')
    break dogrula
  }
  if (!form.eposta) {
    console.log('E-posta eksik')
    break dogrula         // → bloğun kalanı atlanır
  }
  console.log('Form geçerli')
}
// → E-posta eksik
```

Etiketli bloklar için iki kural vardır:

```js
dogrula: {
  continue dogrula
  // SyntaxError: Illegal continue statement: 'dogrula' does not denote an iteration statement
}

{
  break
  // SyntaxError: Illegal break statement
}
```

- `continue` yalnızca döngülerle kullanılabilir; bir blok etiketine `continue` yapılamaz.
- Etiketsiz `break` yalnızca bir döngünün ya da `switch`'in içinde geçerlidir. Sıradan bir bloktan çıkmak için bloğun etiketli olması gerekir.

::: tip Etiketli blok yerine fonksiyon
Etiketli bloklar geçerli ama nadir kullanılan bir yapıdır; okuyanların çoğu ilk bakışta tanımaz. Aynı işi erken dönüş (**early return**) yapan küçük bir fonksiyon daha anlaşılır biçimde görür. Etiketler döngülerle birlikte ilerleyen bölümlerde ayrıntılı anlatılacak.
:::

## Boş blok

İçinde hiçbir deyim olmayan blok (`{}`) geçerlidir ve hiçbir şey yapmaz. Standarda göre boş blok yeni bir ortam bile oluşturmaz. Boş deyimden (`;`) farkı yalnızca okunabilirliktir: `{}` "burada bilerek hiçbir şey yapılmıyor" niyetini daha açık gösterir.

```js
function bosIslem() {}              // hiçbir şey yapmayan fonksiyon (fonksiyon gövdesi)
while (kuyruktanAl() !== undefined) {} // bütün iş koşulda yapılıyor

try {
  JSON.parse(metin)
} catch {
  // ES2019: hata değişkeni olmadan catch; geçersiz JSON bilerek yok sayılıyor
}
```

::: warning Hataları sessizce yutmak
Boş bir `catch` bloğu, oluşan hatayı tamamen görünmez kılar. Bir hatayı bilerek yok sayıyorsanız bloğun içine nedenini anlatan bir yorum yazın. ESLint'in `no-empty` kuralı boş blokları işaretler; içinde yorum bulunan blokları ise kabul eder.
:::

## Bloğun tamamlanma değeri

ECMA-262'de her deyimin bir **tamamlanma değeri** (**completion value**) vardır. Bir bloğun tamamlanma değeri, içinde değer üreten son deyimin değeridir. Bu değeri normal kodda göremezsiniz; yalnızca `eval` ve konsol gibi değeri gösteren ortamlarda ortaya çıkar:

```js
console.log(eval('{ 1; 2; }'))  // → 2
console.log(eval('{ }'))        // → undefined
```

Tarayıcı konsoluna ya da Node.js REPL'ine bir blok yazdığınızda ekranda görülen değer bu tamamlanma değeridir. Gündelik kodda bunu kullanmanız gerekmez ama konsolun bazen "beklenmedik" bir değer yazdırmasının nedenini açıklar.

## Yaygın hatalar

| Kod | Sonuç | Neden |
| --- | --- | --- |
| `if (x)` ⏎ `a()` ⏎ `b()` | `b()` her zaman çalışır | Süslü parantez yoksa gövde yalnızca ilk deyimdir. |
| `if (x) let y = 1` | `SyntaxError: Lexical declaration cannot appear in a single-statement context` | `let`/`const`/`class` tek deyimlik gövde olamaz. |
| `{ let a; let a }` | `SyntaxError: Identifier 'a' has already been declared` | Aynı kapsamda yeniden bildirim. |
| `{ console.log(x); let x = 1 }` | `ReferenceError: Cannot access 'x' before initialization` | TDZ. |
| `{ let x = 1 }` sonra `x` | `ReferenceError: x is not defined` | `let` blok kapsamlıdır. |
| `switch` içinde iki `case`'de `const mesaj` | `SyntaxError: Identifier 'mesaj' has already been declared` | `switch` gövdesi tek kapsamdır. |
| `{ break }` | `SyntaxError: Illegal break statement` | Etiketsiz `break` yalnızca döngü ve `switch` içinde. |

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Blok, blok deyimi | Block, block statement | Süslü parantezler arasındaki deyim listesi; tek bir deyim sayılır. |
| Kapsam | Scope | Bir adın görünür olduğu kod bölgesi. |
| Blok kapsamı | Block scope | Bir bloğun `let`, `const`, `class` için açtığı kapsam (ES2015). |
| Fonksiyon kapsamı | Function scope | Bir fonksiyonun açtığı kapsam; `var` buna bağlanır. |
| Sözcüksel ortam | Lexical environment | Adların değerlerini tutan ve dış ortama bağlanan yapı. |
| Bildirimsel ortam kaydı | Declarative Environment Record | Standartta bir bloğun ya da fonksiyonun adlarını tutan kayıt. |
| Gölgeleme | Shadowing | İç kapsamdaki bir adın dıştaki aynı adı görünmez kılması. |
| Geçici ölü bölge | Temporal Dead Zone (TDZ) | Bir `let`/`const`/`class` adının oluşturulduğu ama henüz başlatılmadığı bölge. |
| Erken hata | Early error | Kod çalışmadan, ayrıştırma sırasında bildirilen hata. |
| Bağlama | Binding | Bir ad ile değeri arasındaki bağ. |
| Sahipsiz else | Dangling else | İç içe `if`'lerde `else`'in hangi `if`'e ait olduğu belirsizliği. |
| Etiket | Label | Bir deyimin önüne yazılan `ad:`; `break`/`continue` ile kullanılır. |
| Tamamlanma değeri | Completion value | Bir deyimin standarttaki sonuç değeri; `eval` ve konsolda görünür. |
| Katı olmayan mod | Sloppy mode | Katı mod açık değilken geçerli olan varsayılan mod. |

## Özet

::: tip Özet
- Blok, `{ }` içindeki sıfır ya da daha çok deyimdir ve motor için tek bir deyimdir. Deyim başındaki `{` her zaman bloktur; bloktan sonra `;` yazılmaz.
- `if`, `else`, `for`, `while` tek bir deyim bekler; birden çok deyim için blok gerekir. Girinti gövde oluşturmaz; sahipsiz `else` en yakın `if`'e bağlanır. Her zaman süslü parantez kullanın.
- `try`/`catch`/`finally` her zaman blok ister; `let`, `const`, `class` tek deyimlik gövde olamaz.
- ES2015'ten beri her blok, `let`, `const` ve `class` için yeni bir kapsam açar; `var` bloğu tanımaz. İç adlar dıştakileri gölgeler; bildirimden önce erişim TDZ nedeniyle `ReferenceError` verir.
- Döngüde `let` her tur için yeni bir bağlama oluşturur; `var` ise tektir.
- `switch` gövdesi tek bir kapsamdır; `case` dallarını bildirimler için kendi bloklarına alın.
- Bloktaki fonksiyon bildirimi katı modda blok kapsamlıdır; katı olmayan modda Annex B nedeniyle dışarı da sızar.
- Etiketli bir bloktan `break etiket` ile çıkılır; `continue` bloklarla kullanılamaz.
- Boş blok hiçbir şey yapmaz; boş `catch` bloklarına neden boş olduklarını anlatan bir yorum yazın.
:::

## Kaynaklar

- [MDN: Block statement](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/block)
- [MDN: let](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/let)
- [MDN: switch](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/switch)
- [MDN: Labeled statement](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/label)
- [MDN: function declaration](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/function)
- [ECMA-262: Block](https://tc39.es/ecma262/#sec-block)
- [ECMA-262: Block-Level Function Declarations Web Legacy Compatibility Semantics](https://tc39.es/ecma262/#sec-block-level-function-declarations-web-legacy-compatibility-semantics)
- [javascript.info: Variable scope, closure](https://javascript.info/closure)
