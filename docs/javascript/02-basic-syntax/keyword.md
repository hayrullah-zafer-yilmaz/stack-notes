---
title: Anahtar sözcük (Keyword)
description: Anahtar sözcüğün tanımı, motorun anahtar sözcükleri nasıl tanıdığı, ECMA-262'deki bütün anahtar sözcüklerin görevlerine göre gruplanmış listesi, bağlamsal anahtar sözcükler ve neden ad olarak kullanılabildikleri, büyük-küçük harf duyarlılığı ve kaçışlı yazım yasağı.
---

# Anahtar sözcük (Keyword)

`if`, `for`, `return`, `class` gibi sözcükler sizin verdiğiniz adlar değildir; dilin kendi yapı taşlarıdır. Bu sözcüklere **anahtar sözcük** (**keyword**) denir. Her biri dilbilgisinde belirli bir yerde, belirli bir görevle geçer: `if` bir koşul deyimi başlatır, `return` fonksiyondan değer döndürür, `typeof` bir değerin tipini sorar.

::: info Bu konuda
- Anahtar sözcüğün standarttaki tanımı ve motorun onu nasıl tanıdığı
- Anahtar sözcük ile ayrılmış sözcük arasındaki fark (kısaca)
- ECMA-262'deki anahtar sözcüklerin görevlerine göre tam listesi
- Bildirim, kontrol akışı, döngü, hata, operatör, modül, sınıf ve değer sözcükleri
- Bağlamsal anahtar sözcükler: `let`, `static`, `yield`, `await`, `async`, `of`, `get`, `set`, `as`, `from`, `target`, `meta`
- Bağlamsal sözcüklerin neden ad olarak kullanılabildiği
- Anahtar sözcüklerin büyük-küçük harfe duyarlılığı ve kaçışla yazılamaması
:::

## Anahtar sözcük nedir?

ECMA-262 anahtar sözcüğü şöyle tanımlar:

> Anahtar sözcük, IdentifierName kuralına uyan ama aynı zamanda sözdizimsel bir görevi olan token'dır; yani dilbilgisinin bir kuralında harfi harfine geçer.

Bu tanımın iki yarısı da önemlidir:

1. **Biçim olarak** bir anahtar sözcük, bir tanımlayıcıdan farksızdır: harflerden oluşur, [Tanımlayıcı (Identifier)](./identifier) kuralına uyar.
2. **Görev olarak** dilbilgisi onu bir yerde bekler. Örneğin `IfStatement` kuralı şöyledir:

```text
IfStatement :
    if ( Expression ) Statement else Statement
    if ( Expression ) Statement
```

Buradaki `if` ve `else`, kuralın içinde sabit yazılmış (**terminal**) sözcüklerdir. Parser bu sözcüğü gördüğünde hangi kuralı uygulayacağını anlar.

### Motorun gözünden

Lexer, kaynak metinde bir harf dizisi okuduğunda önce onun bir anahtar sözcük olup olmadığına bakar. Bu kontrol çok sık yapıldığı için hızlı olmalıdır. V8'in sözcük çözümleyicisi (**scanner**), her ad için en fazla bir aday anahtar sözcük veren **kusursuz bir özet fonksiyonu** (**perfect hash function**) kullanır; böylece bir sözcüğün anahtar sözcük olup olmadığını tek bir tablo bakışı ve karşılaştırmayla öğrenir.

```js
if (typeof deger === 'string') return deger
```

| Token | Tür |
| --- | --- |
| `if` | Anahtar sözcük: koşul deyimini başlatır |
| `(` | Noktalama |
| `typeof` | Anahtar sözcük: tekli (**unary**) operatör |
| `deger` | Tanımlayıcı |
| `===` | Noktalama: katı eşitlik operatörü |
| `'string'` | Metin değişmezi (**string literal**) |
| `)` | Noktalama |
| `return` | Anahtar sözcük: dönüş deyimi |
| `deger` | Tanımlayıcı |

Ayrıştırılmış ağaçta (AST) anahtar sözcükler genellikle ayrı bir düğüm olarak görünmez; düğümün türüne dönüşür. `if` bir `IfStatement` düğümü, `typeof` bir `UnaryExpression` düğümünün `operator` alanı olur. Bu yapı [Deyim (Statement)](./statement) ve [İfade (Expression)](./expression) sayfalarında anlatılır.

## Anahtar sözcük ile ayrılmış sözcük

Bu iki kavram çoğu zaman karıştırılır ama aynı şey değildir:

- **Anahtar sözcük** (**keyword**): Dilbilgisinde görevi olan sözcük.
- **Ayrılmış sözcük** (**reserved word**): Tanımlayıcı (değişken, fonksiyon adı…) olarak kullanılamayan sözcük.

Çoğu anahtar sözcük aynı zamanda ayrılmıştır (`if`, `while`, `class`). Ama `async`, `of`, `get` gibi bazı anahtar sözcükler ayrılmış değildir; ad olarak da kullanılabilir. Tersine, `enum` ayrılmıştır ama dilde henüz bir görevi yoktur. Bütün ayrıntılar [Ayrılmış sözcükler (Reserved Words)](./reserved-words) sayfasındadır; bu sayfa anahtar sözcüklerin **görevlerine** odaklanır.

## Anahtar sözcüklerin listesi

ECMA-262'nin **ReservedWord** listesi 38 sözcükten oluşur:

```text
await  break  case  catch  class  const  continue  debugger  default  delete
do  else  enum  export  extends  false  finally  for  function  if  import  in
instanceof  new  null  return  super  switch  this  throw  true  try  typeof
var  void  while  with  yield
```

Bunlara dilbilgisinde görev alan ama listede olmayan **bağlamsal** sözcükler eklenir: `let`, `static`, `async`, `of`, `get`, `set`, `as`, `from`, `target`, `meta`. Aşağıdaki şekil hepsini görevlerine göre gruplar:

<KeywordGroupsDiagram />

Aşağıdaki tablolarda her grubu ayrı ayrı inceleyeceğiz. Bu sözcüklerin çoğu ilerleyen bölümlerde kendi konularında ayrıntılı anlatılacak; burada amaç, her sözcüğün ne işe yaradığını bir kez görmek ve tanımaktır.

### Bildirim sözcükleri

Bir ad ortaya çıkaran sözcüklerdir. Ayrıntı: [Bildirim (Declaration)](./declaration).

| Sözcük | Görevi | Örnek |
| --- | --- | --- |
| `var` | Fonksiyon kapsamlı değişken bildirir (eski yöntem). | `var sayac = 0` |
| `let` | Blok kapsamlı, yeniden atanabilir değişken bildirir (ES2015). Bağlamsal. | `let toplam = 0` |
| `const` | Blok kapsamlı, yeniden atanamaz bağlama bildirir (ES2015). | `const PI = 3.14` |
| `function` | Fonksiyon bildirir; `function*` üreteç (**generator**) bildirir. | `function selamla() {}` |
| `class` | Sınıf bildirir (ES2015). | `class Sepet {}` |
| `async` | `async function` ile eşzamansız fonksiyon bildirir (ES2017). Bağlamsal. | `async function getir() {}` |

### Kontrol akışı sözcükleri

Kodun hangi sırayla çalışacağını değiştiren sözcüklerdir.

| Sözcük | Görevi | Örnek |
| --- | --- | --- |
| `if` / `else` | Koşula göre dallanma. | `if (x > 0) {} else {}` |
| `switch` | Bir değeri birden çok olasılıkla karşılaştırma. | `switch (gun) {}` |
| `case` | `switch` içindeki bir olasılık. | `case 'pzt':` |
| `default` | `switch`'te hiçbir `case` uymazsa çalışan dal; modüllerde varsayılan dışa aktarım. | `default:` |
| `break` | Döngüden ya da `switch`'ten çıkma; etiketli bloktan çıkma. | `break` |
| `continue` | Döngünün sonraki turuna geçme. | `continue` |
| `return` | Fonksiyondan çıkma ve değer döndürme. | `return toplam` |

### Döngü sözcükleri

| Sözcük | Görevi | Örnek |
| --- | --- | --- |
| `for` | Sayaçlı döngü; `for...in` ve `for...of` biçimleri de vardır. | `for (let i = 0; i < 3; i++) {}` |
| `while` | Koşul doğru olduğu sürece dönen döngü. | `while (kuyruk.length) {}` |
| `do` | Gövdeyi en az bir kez çalıştıran `do...while` döngüsü. | `do {} while (x)` |
| `in` | `for...in` ile nesnenin numaralandırılabilir anahtarlarında dolaşma. | `for (const k in nesne) {}` |
| `of` | `for...of` ile yinelenebilir (**iterable**) değerlerde dolaşma (ES2015). Bağlamsal. | `for (const x of dizi) {}` |
| `await` | `for await...of` ile eşzamansız yinelenebilirlerde dolaşma (ES2018). | `for await (const p of akis) {}` |

### Hata yönetimi sözcükleri

| Sözcük | Görevi | Örnek |
| --- | --- | --- |
| `try` | Hata çıkabilecek kodu sarar. | `try { riskli() }` |
| `catch` | `try` içinde atılan hatayı yakalar; ES2019'dan beri parametresiz yazılabilir. | `catch (hata) {}` |
| `finally` | Hata olsa da olmasa da en sonda çalışır. | `finally { kapat() }` |
| `throw` | Bir hata (ya da herhangi bir değer) fırlatır. | `throw new Error('Geçersiz')` |

### Operatör sözcükleri

Bazı operatörler işaretle değil sözcükle yazılır. Bunlar deyim değil, bir değer üreten [ifadelerdir](./expression).

| Sözcük | Görevi | Örnek ve sonuç |
| --- | --- | --- |
| `typeof` | Değerin tipini metin olarak verir. | `typeof 42` → `'number'` |
| `instanceof` | Nesnenin bir sınıfın (prototip zincirinin) örneği olup olmadığını sınar. | `[] instanceof Array` → `true` |
| `in` | Bir özelliğin nesnede (ya da prototip zincirinde) olup olmadığını sınar. | `'x' in { x: 1 }` → `true` |
| `new` | Bir constructor'dan yeni nesne oluşturur. | `new Date()` |
| `delete` | Nesneden bir özelliği siler. | `delete o.x` → `true` |
| `void` | İfadeyi çalıştırır ve her zaman `undefined` döndürür. | `void 0` → `undefined` |
| `await` | Bir Promise'in sonuçlanmasını bekler (async fonksiyon ve modül içinde). | `await getir()` |
| `yield` | Üreteçte bir değer verir ve durur; `yield*` başka bir yinelenebilire devreder. | `yield 1` |

```js
console.log(typeof 'Ada')      // → 'string'
console.log(typeof null)       // → 'object'  (dilin ilk sürümünden kalan, düzeltilemeyen bir hata)
console.log(typeof tanimsiz)   // → 'undefined' (bildirilmemiş ada typeof hata vermez)
console.log(void 'herhangi')   // → undefined
```

::: tip Sözcük operatörlerinde parantez gerekmez
`typeof`, `void`, `delete` birer fonksiyon değil operatördür: `typeof x` yazılır. `typeof(x)` da çalışır ama oradaki parantez fonksiyon çağrısı değil, yalnızca `x` ifadesini gruplayan bir paranteze dönüşür. Ayrıntı: [Parantezler (Parentheses)](./parentheses).
:::

### Modül sözcükleri

| Sözcük | Görevi | Örnek |
| --- | --- | --- |
| `import` | Başka bir modülden değer alır; `import()` ifadesi dinamik yükleme yapar (ES2020); `import.meta` modül bilgisini verir. | `import { topla } from './matematik.js'` |
| `export` | Modülden değer dışa aktarır. | `export function topla() {}` |
| `default` | Varsayılan dışa aktarım. | `export default Sepet` |
| `as` | İçe ya da dışa aktarımda yeniden adlandırma. Bağlamsal. | `import { topla as ekle } from './m.js'` |
| `from` | Kaynak modülü belirtir. Bağlamsal. | `import x from './x.js'` |

`import` ve `export` bildirimleri yalnızca modüllerde (**module**) yazılabilir; klasik betikte (**script**) `SyntaxError: Cannot use import statement outside a module` hatası verir. Ayrıntı: [Betik yapısı (Script Structure)](./script-structure).

### Sınıf sözcükleri

| Sözcük | Görevi | Örnek |
| --- | --- | --- |
| `class` | Sınıf bildirimi ya da ifadesi. | `class Kedi {}` |
| `extends` | Kalıtım: başka bir sınıftan türetme. | `class Kedi extends Hayvan {}` |
| `super` | Üst sınıfın constructor'ına ya da metodlarına erişim. | `super(ad)`, `super.konus()` |
| `static` | Sınıfa ait (örneğe değil) üye; `static {}` statik başlatma bloğu (ES2022). Bağlamsal. | `static olustur() {}` |
| `get` / `set` | Erişimci (**accessor**) özellik tanımlar (ES5). Bağlamsal. | `get alan() { return 1 }` |

::: info `constructor` bir anahtar sözcük değildir
Sınıflardaki `constructor` yalnızca özel anlamı olan bir **metod adıdır**. Dilbilgisinde sabit bir sözcük olarak geçmez; `var constructor = 5` geçerli bir koddur. Özel alanlardaki `#` işareti de bir anahtar sözcük değil, adın parçasıdır ([Tanımlayıcı](./identifier#ozel-alan-adları-ad)).
:::

### Değer sözcükleri

| Sözcük | Görevi | Örnek |
| --- | --- | --- |
| `true` / `false` | Mantıksal (**Boolean**) değişmezler. | `let acik = true` |
| `null` | "Bilerek boş bırakılmış" değeri temsil eden değişmez. | `let secim = null` |
| `this` | Çalışan kodun bağlam nesnesine başvurur. | `this.ad` |
| `super` | Üst sınıf ya da prototipe başvurur (sınıf ve nesne metodlarında). | `super.toString()` |

Standart, `true`, `false` ve `null`'ı ayrı token türleri olarak tanımlar: **BooleanLiteral** ve **NullLiteral**. Yani teknik olarak bunlar birer **değişmezdir** (**literal**), tıpkı `42` ya da `'metin'` gibi; ayrılmış sözcükler listesinde de oldukları için ad olarak kullanılamazlar.

::: warning `undefined`, `NaN` ve `Infinity` anahtar sözcük değildir
Bu üçü değişmez de değildir; küresel nesnenin salt okunur özellikleridir. Bu yüzden bir fonksiyonun içinde `let undefined = 5` yazılabilir ve tehlikeli sonuçlar doğurur. Ayrıntı: [Ayrılmış sözcükler](./reserved-words).
:::

### Eşzamansızlık ve üreteç sözcükleri

| Sözcük | Görevi | Sürüm |
| --- | --- | --- |
| `function*` / `yield` / `yield*` | Üreteç fonksiyonu ve değer verme. | ES2015 |
| `async` / `await` | Eşzamansız fonksiyon ve Promise bekleme. | ES2017 |
| `for await...of` | Eşzamansız yineleme. | ES2018 |
| Üst düzey `await` (**top-level await**) | Modülün en üst düzeyinde `await` kullanma. | ES2022 |

```js
async function veriGetir() {
  const yanit = await fetch('/api/urunler') // await: Promise sonuçlanana kadar bekle
  return yanit.json()
}

function* sayilar() {
  yield 1 // değer ver ve dur
  yield 2
}
console.log([...sayilar()]) // → [1, 2]
```

### Diğer sözcükler

| Sözcük | Görevi |
| --- | --- |
| `with` | Bir nesnenin özelliklerini kapsam gibi kullanır. Kodun anlamını belirsizleştirdiği için [katı modda](./strict-mode) yasaktır: `SyntaxError: Strict mode code may not include a with statement`. |
| `debugger` | Geliştirici araçları açıksa kodu o satırda durdurur (bir kesme noktası, **breakpoint**). Araçlar kapalıysa hiçbir şey yapmaz. ES5'te deyim oldu. |
| `enum` | Gelecek için ayrılmıştır, dilde görevi yoktur. TypeScript'teki `enum` bir TypeScript özelliğidir. |
| `new.target` | Fonksiyonun `new` ile çağrılıp çağrılmadığını verir (ES2015). `target` burada bağlamsal sözcüktür. |
| `import.meta` | Modülün URL'si gibi bilgileri tutan nesne (ES2020). `meta` burada bağlamsal sözcüktür. |

```js
function Nokta() {
  if (!new.target) throw new Error('Nokta, new ile çağrılmalı')
}
new Nokta() // ✓
Nokta()     // ✗ Error: Nokta, new ile çağrılmalı
```

## Bağlamsal anahtar sözcükler

Bazı sözcükler yalnızca dilbilgisinin onları beklediği **bir konumda** anahtar sözcük olur; başka her yerde sıradan bir tanımlayıcıdır. Bunlara **bağlamsal anahtar sözcük** (**contextual keyword**) ya da **koşullu anahtar sözcük** (**conditional keyword**) denir.

<KeywordClassifierDiagram />

### Neden var?

Cevap tek sözcük: **geriye uyumluluk** (**backward compatibility**). Web'in temel kuralı "web'i bozma"dır (**don't break the web**): 1999'da yazılmış bir sayfa bugün de çalışmalıdır. ES2015'ten önce birçok program `let`, `of`, `get`, `async` gibi sözcükleri değişken adı olarak kullanıyordu:

```js
// 2010'larda yazılmış, hala çalışması gereken kod
var async = require('async')   // popüler bir npm paketi
var of = 'Ali of Babylon'
function get(url) { /* ... */ }
```

TC39 bu sözcükleri ayrılmış yapsaydı, bu programlar yeni tarayıcılarda `SyntaxError` verip tamamen dururdu. Bunun yerine sözcükler yalnızca **yeni sözdiziminin geçtiği konumda** anahtar sözcük yapıldı. Eski kodda bu konumlar zaten hiç yoktu (eski kod `for (x of y)` yazamazdı), dolayısıyla eski programların anlamı değişmedi.

### Bağlamsal sözcüklerin tablosu

| Sözcük | Anahtar sözcük olduğu yer | Ad olarak kullanılabilir mi? |
| --- | --- | --- |
| `let` | Bildirimin başında | Gevşek kodda `var let` olur; katı modda olmaz; `let`/`const`/`class` adı olarak asla. |
| `static` | Sınıf gövdesinde | Gevşek kodda olur, katı modda olmaz. |
| `yield` | Üreteç fonksiyonunun içinde | Üreteç dışında, gevşek kodda olur. |
| `await` | `async` fonksiyonların ve modüllerin içinde | Klasik betikte, `async` fonksiyon dışında olur. |
| `async` | `async function`, `async () =>`, `async` metod | Her yerde olur. |
| `of` | `for (... of ...)` | Her yerde olur. |
| `get`, `set` | Nesne değişmezi ve sınıf içinde erişimci tanımı | Her yerde olur. |
| `as`, `from` | `import` / `export` bildirimleri | Her yerde olur, modülde bile. |
| `target` | `new.target` | Her yerde olur. |
| `meta` | `import.meta` | Her yerde olur. |

Son altısı her yerde ad olabildiği için standart onları ayrılmış sözcük saymaz. İlk dördü ise bazı bağlamlarda ayrılır; bu bağlamların tam tablosu [Ayrılmış sözcükler](./reserved-words) sayfasındadır.

```js
const of = [1, 2, 3]
for (const x of of) console.log(x)   // → 1, 2, 3  (ilk of anahtar sözcük, ikinci of ad)

const get = 'getir', set = 'ayarla'
const nesne = {
  get get() { return 'erişimci' }    // ilk get anahtar sözcük, ikinci get özellik adı
}
console.log(nesne.get)               // → 'erişimci'

let async = 2
console.log(async + 1)               // → 3
```

::: warning Okunabilirlik başka şeydir
Yukarıdaki kodların hepsi geçerlidir ama hiçbirini kendi kodunuzda yazmayın. `for (const x of of)` gibi bir satırı okuyan kişi, hangi `of`'un ne olduğunu çözmek için durmak zorunda kalır. Bağlamsal sözcüklerin ad olabilmesi eski kodun çalışması içindir, yeni kodda kullanılması için değil.
:::

### Parser bağlamı nasıl anlar?

Bağlamsal sözcüklerde parser, sözcüğün **çevresine** bakar:

- `async` bir anahtar sözcük sayılmak için hemen ardından, **aynı satırda**, `function`, bir ok fonksiyonu parametresi ya da bir metod adı gelmelidir. Arada satır sonu varsa `async` sıradan bir ad olur:

```js
var async = 1
async
function f() { return 2 }
// async burada bir ifade deyimidir (değeri 1), f ise sıradan bir fonksiyondur.
```

- `let` bir deyimin başında ve ardından bir ad, `[` ya da `{` geliyorsa bildirim olarak okunur. Bu yüzden gevşek kodda `let` adında bir değişkeniniz olsa bile `let[0]` yazamazsınız:

```js
var let = [1]
let[0]      // ✗ SyntaxError: Invalid destructuring assignment target
            // Parser "let [ ..." görünce yapı bozmalı (destructuring) bir let bildirimi bekler.
```

- `of` yalnızca `for (` başlığının içinde, sol taraftan sonra anahtar sözcüktür.
- `get`/`set`, ardından bir özellik adı geliyorsa erişimci; ardından `(`, `:` ya da `,` geliyorsa sıradan bir özellik adıdır.

Satır sonunun parser kararlarını nasıl etkilediği [Otomatik noktalı virgül ekleme (ASI)](./asi) sayfasında ayrıntılanır.

::: info Gelecekteki sözcükler
TC39 dile yeni bir sözcük eklerken (örneğin açık kaynak yönetimi, **Explicit Resource Management** önerisindeki `using`) hemen hemen her zaman bağlamsal yolu seçer. Yeni ayrılmış sözcük eklemek eski kodu bozacağı için ES2015'ten bu yana dile giren sözcüklerin (`of`, `async`, `target`, `meta` gibi) hiçbiri her bağlamda ayrılmış yapılmadı.
:::

## Anahtar sözcükler büyük-küçük harfe duyarlıdır

Bütün anahtar sözcükler küçük harfle yazılır ve yalnızca bu yazılışlarıyla anahtar sözcüktür. `If`, `TRUE`, `Null`, `Return` anahtar sözcük değil, sıradan tanımlayıcıdır:

```js
If (true) { }    // ✗ SyntaxError: Unexpected token '{'
                 //   If(true) bir fonksiyon çağrısı olarak okunur; ardından gelen { beklenmez.
TRUE             // ✗ ReferenceError: TRUE is not defined
Null             // ✗ ReferenceError: Null is not defined
const If = 1     // ✓ geçerli bir değişken adı (ama yazmayın)
```

İlk satırdaki hata mesajı öğreticidir: motor `If` sözcüğünde değil, `{` işaretinde hata verir. Çünkü `If (true)` kendi başına geçerli bir ifadedir: `If` adlı bir fonksiyonu `true` ile çağırmak. Hata ancak ardından `{` gelince ortaya çıkar.

Dikkat: Bazı büyük harfli sözcükler gerçekten vardır ama anahtar sözcük değil, **yerleşik nesnedir**. `function` bir anahtar sözcüktür; `Function` ise fonksiyon oluşturan yerleşik bir constructor'dır. `Object`, `Boolean`, `Symbol` da öyle. Ayrıntı: [Büyük-küçük harf duyarlılığı](./case-sensitivity).

### Anahtar sözcükler kaçışla yazılamaz

[Tanımlayıcılarda](./identifier#unicode-kacıslı-adlar) gördüğünüz `\u` kaçışı anahtar sözcüklerde kullanılamaz. Standart, anahtar sözcüklerin kaynak metinde harfi harfine geçmesini ister:

```js
\u0069f (true) {}   // ✗ SyntaxError: Keyword must not contain escaped characters
var \u0069f = 1     // ✗ SyntaxError: Keyword must not contain escaped characters
```

Bu kural sayesinde bir sözcüğün anahtar sözcük olup olmadığı yalnızca yazılışına bakılarak anlaşılır; kodu okuyan kişi ya da araç, `\u0069f`'in aslında `if` olduğunu çözmek zorunda kalmaz.

## Anahtar sözcükler özellik adı olabilir

Nokta işaretinden sonra ve nesne değişmezinin anahtarlarında herhangi bir IdentifierName kullanılabilir. Bu yüzden dilin kendi API'lerinde anahtar sözcük adlı metodlar vardır:

```js
fetch('/api')
  .then((yanit) => yanit.json())
  .catch((hata) => console.error(hata))  // Promise.prototype.catch
  .finally(() => console.log('bitti'))   // Promise.prototype.finally

const sozluk = new Map([['a', 1]])
sozluk.delete('a')                       // Map.prototype.delete

const ayar = { default: true, new: false, class: 'koyu' }
```

Kuralın arkasındaki mantık ve ES3 dönemindeki kısıtlar [Tanımlayıcı ve özellik adı](./identifier#tanımlayıcı-ve-ozellik-adı) ile [Ayrılmış sözcükler](./reserved-words) sayfalarında anlatılır.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Anahtar sözcük | Keyword | Dilbilgisinde sabit olarak geçen, sözdizimsel görevi olan sözcük. |
| Ayrılmış sözcük | Reserved word | Tanımlayıcı olarak kullanılamayan sözcük. |
| Bağlamsal anahtar sözcük | Contextual keyword | Yalnızca belirli bir dilbilgisi konumunda anahtar sözcük olan, başka yerlerde ad olabilen sözcük. |
| Koşullu anahtar sözcük | Conditional keyword | Bağlamsal anahtar sözcüğün standartta geçen öbür adı. |
| Değişmez | Literal | Değeri doğrudan kaynakta yazılan token: `true`, `null`, `42`, `'metin'`. |
| Tekli operatör | Unary operator | Tek bir işlenen alan operatör: `typeof`, `void`, `delete`, `!`. |
| Erişimci | Accessor | `get`/`set` ile tanımlanan, okunduğunda ya da yazıldığında fonksiyon çalıştıran özellik. |
| Üreteç | Generator | `function*` ile tanımlanan, `yield` ile durup devam edebilen fonksiyon. |
| Kesme noktası | Breakpoint | Hata ayıklayıcının kodu durdurduğu nokta; `debugger` deyimi bir kesme noktası koyar. |
| Geriye uyumluluk | Backward compatibility | Eski kodun yeni sürümlerde de aynı şekilde çalışması. |
| Kusursuz özet fonksiyonu | Perfect hash function | Bilinen bir sözcük kümesindeki her sözcüğü çakışmasız bir yuvaya eşleyen fonksiyon. |

## Özet

::: tip Özet
- Anahtar sözcük, biçim olarak bir tanımlayıcıya benzeyen ama dilbilgisinde sabit görevi olan sözcüktür. Lexer onu tanır, parser hangi kuralı uygulayacağına onunla karar verir.
- Standardın ayrılmış sözcük listesinde 38 sözcük vardır; bunlara `let`, `static`, `async`, `of`, `get`, `set`, `as`, `from`, `target`, `meta` gibi bağlamsal sözcükler eklenir.
- Gruplar: bildirim, kontrol akışı, döngü, hata yönetimi, operatör sözcükleri (`typeof`, `instanceof`, `in`, `new`, `delete`, `void`), modül, sınıf, değer sözcükleri ve eşzamansızlık.
- `true`, `false`, `null` teknik olarak değişmezdir; `undefined`, `NaN`, `Infinity` ise anahtar sözcük bile değildir.
- Bağlamsal anahtar sözcükler geriye uyumluluk için vardır: eski kodda ad olarak kullanılan sözcükler, yalnızca yeni sözdiziminin geçtiği yerde anahtar sözcük olur.
- Anahtar sözcükler küçük harflidir ve harf düzenine duyarlıdır: `If`, `TRUE` sıradan addır. Kaçışla (`\u0069f`) yazılamazlar.
:::

## Kaynaklar

- [MDN: Lexical grammar, Keywords](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Lexical_grammar#keywords)
- [MDN: Keyword (sözlük)](https://developer.mozilla.org/docs/Glossary/Keyword)
- [MDN: Statements and declarations](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements)
- [MDN: Expressions and operators](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators)
- [ECMA-262: Keywords and Reserved Words](https://tc39.es/ecma262/#sec-keywords-and-reserved-words)
- [ECMA-262: Identifiers (static semantics)](https://tc39.es/ecma262/#sec-identifiers)
- [V8 blog: Blazingly fast parsing, part 1: optimizing the scanner](https://v8.dev/blog/scanner)
