---
title: Parantezler (Parentheses)
description: Normal parantezin gruplama ve öncelik, fonksiyon çağrısı, parametre listesi, deyim başlığı, ok fonksiyonu, IIFE, new, virgül operatörü, void, opsiyonel çağrı ve düzenli ifade grubu olarak görevleri; gruplamanın değerlendirme sırasına etkisi ve parantezin zorunlu olduğu operatör birleşimleri.
---

# Parantezler (Parentheses)

**Normal parantez** (**parenthesis**, çoğulu **parentheses**; İngilizcede **round brackets** da denir), `(` ve `)` işaretleridir. JavaScript'te bu iki işaret, birbirine hiç benzemeyen işler yapar: bir ifadenin hangi sırayla hesaplanacağını belirler, bir fonksiyonu çağırır, bir fonksiyonun parametrelerini listeler, `if` ve `while` gibi deyimlerin koşulunu çevreler. Motor bu görevlerden hangisinin geçerli olduğunu parantezin **önünde ne olduğuna** bakarak anlar. Bu sayfa parantezin bütün görevlerini, motorun aralarında nasıl seçim yaptığını ve parantezin bir şeyi değiştirdiği ve değiştirmediği durumları anlatır.

::: info Bu konuda
- Parantezin görevleri ve motorun bunları nasıl ayırt ettiği
- Gruplama operatörü: öncelik (**precedence**) ve birleşme yönü (**associativity**)
- Gruplamanın değerlendirme sırasını neden değiştirmediği
- Gruplamanın etkisiz olduğu yerler ve referansı koruması
- Parantezin zorunlu olduğu birleşimler: `**` ile tekli eksi, `??` ile `||` ve `&&`
- Fonksiyon çağrısı, argüman ve parametre listeleri, ok fonksiyonları
- Deyim başlıkları: `if`, `while`, `for`, `switch`, `catch`
- Hemen çağrılan fonksiyon ifadesi (IIFE) ve `(function(){})()` yazımının nedeni
- `new Foo` ile `new Foo()` farkı, virgül operatörü, `void (0)`, opsiyonel çağrı `?.()`
:::

## Parantezin görevleri

Lexer için `(` ve `)` yalnızca birer noktalama işaretidir (**punctuator**). Görevleri ayrıştırma (**parsing**) sırasında, dilbilgisindeki konumlarına göre belirlenir:

| Görev | Örnek | ECMA-262'deki adı |
| --- | --- | --- |
| Gruplama | `(2 + 3) * 4` | ParenthesizedExpression (gruplama operatörü) |
| Fonksiyon çağrısı | `topla(1, 2)` | Arguments (CallExpression içinde) |
| Kurucu çağrısı | `new Date(2026, 0, 1)` | Arguments (NewExpression / MemberExpression içinde) |
| Parametre listesi | `function topla(a, b) {}` | FormalParameters |
| Ok fonksiyonu parametreleri | `(a, b) => a + b` | ArrowParameters |
| Deyim başlığı | `if (x > 0)`, `while (devam)` | IfStatement, WhileStatement… |
| `catch` bağlaması | `catch (hata) {}` | Catch |
| Opsiyonel çağrı | `f?.()` | OptionalChain |
| `super` ve dinamik `import` | `super(ad)`, `import('./m.js')` | SuperCall, ImportCall |
| Düzenli ifade grubu | `/(\d+)-(\d+)/` | Atom (düzenli ifade dilbilgisi) |

<ParenRolesDiagram />

::: details Motorun bakış açısı: örtü dilbilgisi (cover grammar)
Ayrıştırıcı bir ifadenin başında `(` gördüğünde iki olasılık vardır: bu bir gruplama, örneğin `(a, b)`, ya da bir ok fonksiyonunun parametre listesi, örneğin `(a, b) => a + b`. İkisini ayıran `=>` işareti ancak kapanan `)` okunduktan sonra görünür. Parametre listesi istenildiği kadar uzun olabileceği için ayrıştırıcının önceden bakarak karar vermesi pratik değildir.

ECMA-262 bu sorunu **örtü dilbilgisi** (**cover grammar**) ile çözer: parantezin içi önce her iki anlama da uyan geniş bir kuralla (`CoverParenthesizedExpressionAndArrowParameterList`) okunur. Ardından `=>` gelirse aynı token'lar parametre listesi olarak **yeniden yorumlanır** ve parametre kurallarına uyup uymadığı denetlenir; gelmezse gruplama ifadesi olarak kabul edilir. `({ a } = obj)` ile `({ a }) => a` örneklerindeki süslü parantezlerin de nesne değişmezi gibi okunup sonradan kalıba (**pattern**) çevrilmesi aynı tekniğe dayanır.
:::

## Gruplama operatörü

Bir ifadenin başında (ya da bir operatörden sonra) yazılan ve ardından `=>` gelmeyen parantez, **gruplama operatörüdür** (**grouping operator**). Tek işi, içindeki ifadeyi diğer operatörlerden önce tek bir birim olarak değerlendirmektir. Gruplama, JavaScript'in en yüksek öncelikli yapısıdır.

### Öncelik ve birleşme yönü

Her operatörün bir **önceliği** (**precedence**) vardır: `*` işlemi `+` işleminden önce yapılır. Aynı öncelikteki operatörlerin hangi yönden gruplanacağını ise **birleşme yönü** (**associativity**) belirler: `-` soldan sağa, `**` ve atama `=` sağdan sola birleşir. Parantez bu iki kuralı ezer:

```js
console.log(2 + 3 * 4)     // → 14  (önce 3 * 4)
console.log((2 + 3) * 4)   // → 20  (önce 2 + 3)

console.log(10 - 4 - 3)    // → 3   ((10 - 4) - 3, soldan sağa)
console.log(10 - (4 - 3))  // → 9

console.log(2 ** 3 ** 2)   // → 512 (2 ** (3 ** 2), sağdan sola)
console.log((2 ** 3) ** 2) // → 64
```

Motor bu ifadeleri bir **soyut sözdizimi ağacına** (**AST**) çevirir. Parantez, ağacın şeklini değiştirir:

<ParenGroupingTreeDiagram />

Öncelik yalnızca sayılarda değil, tip dönüşümünün devreye girdiği her yerde sonucu değiştirir:

```js
console.log(1 + 2 + '3')   // → '33'  ((1 + 2) + '3' → 3 + '3')
console.log(1 + (2 + '3')) // → '123' (1 + '23')

console.log((0.1 + 0.2) + 0.3) // → 0.6000000000000001
console.log(0.1 + (0.2 + 0.3)) // → 0.6
```

Son örnek, ondalıklı sayılarda toplamanın **birleşme özelliği taşımadığını** gösterir: matematikte `(a + b) + c` ile `a + (b + c)` eşittir, kayan noktalı sayılarda (**floating point**) her ara sonuç yuvarlandığı için eşit olmayabilir. Sayılar ilerleyen bölümlerde ayrıntılı anlatılacak.

### Gruplama değerlendirme sırasını değiştirmez

Parantez **hangi işlemin hangisinin içinde olduğunu** belirler; işlenenlerin (**operand**) **hangi sırayla hesaplanacağını** değiştirmez. JavaScript'te işlenenler her zaman soldan sağa değerlendirilir:

```js
const sira = []
const kaydet = (n) => {
  sira.push(n)
  return n
}

kaydet(1) * (kaydet(2) + kaydet(3)) // → 5

console.log(sira) // → [1, 2, 3]
```

Parantez toplamanın çarpmadan önce **yapılmasını** sağladı, ama `kaydet(1)` yine de ilk çağrıldı. Motor önce soldaki işleneni (`kaydet(1)`), sonra sağdaki işleneni, yani parantezli ifadeyi hesaplar; parantezli ifadenin içinde de yine soldan sağa gider. İşlemlerin yapılma sırası ile işlenenlerin değerlendirilme sırası ayrı kavramlardır; birçok programcı bu ikisini karıştırır.

::: warning Yan etkili ifadeleri parantezle sıralamaya çalışmayın
`a() + (b() * c())` yazmak `b` ile `c` fonksiyonlarının `a`'dan önce çalışmasını sağlamaz. Fonksiyonların çağrılma sırası önemliyse, sonuçlarını önce ayrı değişkenlere alın.
:::

### Gruplamanın etkisiz olduğu yerler

Gruplama yeni bir değer üretmez; içindeki ifadenin sonucunu olduğu gibi döndürür. Önceliği zaten aynı olan bir yapıyı parantezle çevrelemek sonucu değiştirmez:

```js
const a = 2, b = 3, c = 4

console.log((a * b) + c === a * b + c) // → true
console.log((a))                        // → 2
```

Bazı yazımlar bir fonksiyon çağrısına benzer ama değildir. `typeof`, `void` ve `delete` birer **tekli operatördür** (**unary operator**); arkalarındaki parantez yalnızca bir gruplamadır:

```js
typeof(42)          // → 'number'  (typeof 42 ile aynı)
void(0)             // → undefined (void 0 ile aynı)

typeof (1 + 2)      // → 'number'
typeof 1 + 2        // → 'number2' (önce typeof 1, sonra 'number' + 2)
```

`return (x)` ve `throw (hata)` yazımları da aynıdır; `return` bir fonksiyon değildir. Burada parantez zararsızdır, ama `return` ile parantez arasına satır sonu koymayın: `return` kısıtlı bir üretim (**restricted production**) olduğu için motor satır sonuna noktalı virgül ekler (bkz. [ASI](./asi)).

::: info Parantez ağaçta kalmaz
Gruplama parantezleri ayrıştırmadan sonra iz bırakmaz. Araçların ortak AST biçimi ESTree'de `ParenthesizedExpression` diye bir düğüm yoktur: `(2 + 3)` doğrudan bir `BinaryExpression` olur (Acorn gibi ayrıştırıcılar bunu yalnızca `preserveParens` seçeneğiyle saklar). Bu yüzden parantezin çalışma anında bir maliyeti yoktur ve Prettier gibi biçimlendiriciler gereksiz parantezleri silebilir.
:::

### Gruplama referansı korur

ECMA-262'ye göre gruplama, içindeki ifadenin **referansını** (**reference**) olduğu gibi geçirir; değere çevirmez. Bunun iki ilginç sonucu vardır.

Birincisi, parantezli bir ad atamanın sol tarafında kullanılabilir:

```js
let sayac
;(sayac) = 5          // ✓ sayac = 5 ile aynı
console.log(sayac)    // → 5

;(sayac + 1) = 5      // SyntaxError: Invalid left-hand side in assignment
```

İkincisi, bir metodu parantez içinde çağırmak `this` bağlantısını korur. Ama parantezin içinde bir **işlem** yapılırsa (virgül operatörü, atama, mantıksal operatör) sonuç artık bir referans değil, düz bir değerdir ve `this` kaybolur:

```js
const kutu = {
  ad: 'kutu',
  kim() {
    return this === kutu
  },
}

console.log(kutu.kim())       // → true
console.log((kutu.kim)())     // → true  (gruplama referansı korur)
console.log((0, kutu.kim)())  // → false (virgül operatörü düz değer verir; this kaybolur)
```

`this` kuralları ilerleyen bölümlerde ayrıntılı anlatılacak. Şimdilik şu kadarını bilmeniz yeter: `(0, nesne.metot)()` kalıbını derleyicilerin ve paketleyicilerin (**bundler**) çıktısında görürseniz, bu bilerek `this` bağlantısını koparmak için yazılmıştır.

::: warning Parantez opsiyonel zinciri böler
Opsiyonel zincirleme (**optional chaining**, ES2020) `?.` ile başlayan zincirin tamamını kısa devre yaptırır. Zinciri parantezle bölerseniz kısa devre parantezde biter:

```js
const ayar = undefined

console.log(ayar?.tema.renk)   // → undefined (zincirin tamamı atlanır)
console.log((ayar?.tema).renk) // TypeError: Cannot read properties of undefined (reading 'renk')
```
:::

### Parantezin zorunlu olduğu birleşimler

Çoğu durumda parantez isteğe bağlıdır; öncelik tablosu belirsizliği çözer. İki yerde ise dilin tasarımcıları (TC39) öncelik tablosuna güvenmek yerine parantezi **zorunlu** kılmıştır, çünkü hangi önceliği seçerlerse seçsinler programcıların bir kısmı yanlış anlayacaktı.

**Üs alma ile tekli operatörler (ES2016).** Matematikte `-2²` ifadesi `-(2²) = -4` diye okunur; bazı programcılar ise `(-2)² = 4` bekler. Python'da `-2 ** 2` sonucu `-4`'tür; başka dillerde farklıdır. JavaScript bu belirsizliği yasaklayarak çözer:

```js
-2 ** 2       // SyntaxError: Unary operator used immediately before exponentiation expression. Parenthesis must be used to disambiguate operator precedence
typeof 2 ** 2 // SyntaxError (aynı hata: typeof da tekli operatördür)

(-2) ** 2     // → 4
-(2 ** 2)     // → -4
```

Kural yalnızca `**` işleminin **solundaki** tekli operatörü kapsar; `2 ** -2` geçerlidir ve `0.25` verir.

**`??` ile `||` ve `&&` (ES2020).** Boş birleştirme operatörü (**nullish coalescing**, `??`) yalnızca `null` ve `undefined` için sağdaki değere geçer; `||` ise bütün "yanlışımsı" (**falsy**) değerler için geçer. İkisinin parantezsiz birlikte kullanılması yasaktır:

```js
const a = null, b = 0, c = 5

a || b ?? c     // SyntaxError: Unexpected token '??'
a ?? b || c     // SyntaxError: Unexpected token '||'
a ?? b && c     // SyntaxError: Unexpected token '&&'

(a || b) ?? c   // → 0  (a || b → 0; 0 null değildir)
a || (b ?? c)   // → 0  (b ?? c → 0)
(a ?? b) || c   // → 5  (a ?? b → 0; 0 yanlışımsı)
```

Hata mesajı V8'e aittir. Firefox aynı durumda, `??` operatörünün `||` ve `&&` ile parantezsiz kullanılamayacağını doğrudan söyleyen daha açıklayıcı bir mesaj verir.

## Fonksiyon çağrısı

Bir ifadenin hemen arkasından gelen parantez, o ifadenin değerini **fonksiyon olarak çağırır** (**call**). Parantezin içine virgülle ayrılmış **argümanlar** (**arguments**) yazılır:

```js
function topla(a, b) {
  return a + b
}

console.log(topla)       // → [Function: topla]  (Node.js çıktısı; fonksiyonun kendisi, çağrılmadı)
console.log(topla(2, 3)) // → 5                  (çağrıldı)
console.log(topla (2, 3)) // → 5                 (ad ile parantez arasında boşluk serbest)
```

Bilmeniz gereken kurallar:

- Parantezsiz ad, fonksiyonun **kendisidir**; parantez onu **çalıştırır**. `dugme.onclick = kaydet` fonksiyonu verir, `dugme.onclick = kaydet()` ise fonksiyonu hemen çalıştırıp dönüş değerini verir. Yeni başlayanların en sık yaptığı hatalardan biri budur.
- Çağrılan şey herhangi bir ifade olabilir: `islemler[0](5)`, `fabrika()()`, `nesne.metot()`.
- Argümanlar, fonksiyon çağrılmadan önce **soldan sağa** değerlendirilir.
- Sondaki virgül (**trailing comma**) argüman listesinde ES2017'den beri serbesttir: `topla(1, 2,)`.
- `...` ile bir dizi argümanlara yayılabilir (ES2015): `Math.max(...[3, 7, 1])` → `7`.
- Fonksiyon olmayan bir değeri çağırmak çalışma anında hata verir: `const ad = 'Ada'; ad()` → `TypeError: ad is not a function`.

::: warning Satır başındaki `(` önceki satırı çağırır
Motor, bir satırın sonunda deyimi bitirmek zorunda değilse noktalı virgül eklemez. Bir sonraki satır `(` ile başlarsa, önceki satırın sonundaki değer fonksiyon olarak çağrılır:

```js
const b = 5
(function () {
  console.log('çalıştım')
})()
// TypeError: 5 is not a function
```

Motor bunu `const b = 5(function () { … })()` olarak okur. Noktalı virgül kullanmıyorsanız `(` ile başlayan satırın başına `;` koyun. Ayrıntılar: [Otomatik noktalı virgül ekleme (ASI)](./asi).
:::

::: details Parantezsiz çağrılar ve çağrıya benzeyen yapılar
- **Etiketli şablon** (**tagged template**, ES2015): `` etiket`metin ${x}` `` yazımı, `etiket` fonksiyonunu parantez olmadan çağırır.
- **`super(...)`**: Bir alt sınıfın kurucusunda üst sınıfın kurucusunu çağırır.
- **`import(...)`** (ES2020): Bir modülü çalışma anında yükler ve bir Promise döndürür. Bir fonksiyon çağrısına benzer ama `import` bir fonksiyon değil, sözdiziminin parçasıdır; `const yukle = import` yazılamaz.
:::

## Parametre listesi

Bir fonksiyon bildiriminde ya da ifadesinde adın arkasından gelen parantez, **parametre listesidir** (**formal parameter list**). Fonksiyon hiç parametre almasa bile bu parantezler yazılmak zorundadır:

```js
function selamla() {}                     // parametresiz: parantez yine zorunlu
function topla(a, b = 0, ...kalan) {}     // varsayılan değer ve kalan parametre (ES2015)
function yazdir({ ad, yas }) {}           // yapı bozma (ES2015)
function uzun(
  birinciParametre,
  ikinciParametre,                        // sondaki virgül (ES2017)
) {}

const nesne = {
  metot(x) { return x },                  // metot kısaltmasında da parantez zorunlu
}
```

Parametre ile argüman farklı şeylerdir: **parametre** (**parameter**) fonksiyonun tanımında yazılan addır, **argüman** (**argument**) çağrı sırasında verilen değerdir. Fonksiyonlar ilerleyen bölümlerde ayrıntılı anlatılacak.

### Ok fonksiyonlarında parametre parantezi

Ok fonksiyonlarında (**arrow function**, ES2015) parametre parantezi yalnızca bir durumda atlanabilir: tam olarak **bir** parametre varsa ve bu parametre **sade bir ad** ise.

| Yazım | Geçerli mi? | Neden |
| --- | --- | --- |
| `x => x * 2` | ✓ | Tek, sade parametre |
| `(x) => x * 2` | ✓ | Parantez her zaman yazılabilir |
| `() => 42` | ✓ | Parametresiz: parantez zorunlu |
| `=> 42` | ✗ | Parametre yeri boş kalamaz |
| `(a, b) => a + b` | ✓ | Birden çok parametre: parantez zorunlu |
| `a, b => a + b` | ✗ | Virgül operatörü gibi okunur |
| `(x = 1) => x` | ✓ | Varsayılan değer: parantez zorunlu |
| `(...xs) => xs` | ✓ | Kalan parametre: parantez zorunlu |
| `({ ad }) => ad` | ✓ | Yapı bozma: parantez zorunlu |
| `async x => x` | ✓ | `async` ile de tek sade parametre parantezsiz olabilir |

Ok fonksiyonunda kapanan `)` ile `=>` arasına satır sonu konamaz:

```js
const topla = (a, b)
  => a + b
// SyntaxError: Unexpected token '=>'
```

Ok fonksiyonundan bir nesne döndürmek için nesneyi parantez içine almak gerekir: `() => ({ ad: 'Ada' })`. Nedenini [Süslü parantezler](./curly-braces#ok-fonksiyonundan-nesne-dondurmek) sayfası anlatır.

## Deyim başlıkları

`if`, `while`, `do…while`, `for`, `switch`, `catch` ve `with` deyimlerinde parantez, deyimin **başlığını** (**head**) çevreler. Bu parantezler dilbilgisinin sabit parçasıdır; gruplama değildir ve atlanamaz:

```js
if (puan > 50) console.log('geçti')
while (kuyruk.length > 0) kuyruk.shift()
do { sayac++ } while (sayac < 3)
for (let i = 0; i < 3; i++) {}
for (const anahtar in nesne) {}
for (const eleman of dizi) {}
switch (gun) { case 'pazar': break }
try { riskli() } catch (hata) { console.error(hata) }
```

```js
if puan > 50 { } // SyntaxError: Unexpected identifier 'puan'
```

Başlık parantezi ile ilgili ayrıntılar:

- `for` başlığında parantezin içi noktalı virgülle üç bölüme ayrılır: `for (başlangıç; koşul; artış)`. Bu noktalı virgüller ASI ile eklenemez; elle yazılmalıdır (bkz. [Noktalı virgül](./semicolon)).
- `catch` parantezi ES2019'dan beri **isteğe bağlıdır** (**optional catch binding**): hatanın kendisine ihtiyacınız yoksa `catch { … }` yazabilirsiniz.
- `with (nesne)` deyimi [katı modda](./strict-mode) yasaktır ve yeni kodda kullanılmamalıdır.
- Bir koşulun içinde bilerek atama yapıyorsanız, bunu çift parantezle belirtmek yaygın bir gelenektir: `while ((satir = oku()) !== null)`. İçteki parantez burada gerçekten gereklidir: `!==` işlemi `=` işleminden önce yapıldığı için parantezsiz yazım `satir = (oku() !== null)` anlamına gelir.

## Hemen çağrılan fonksiyon ifadesi (IIFE)

**Hemen çağrılan fonksiyon ifadesi** (**Immediately Invoked Function Expression**, **IIFE**, "iffy" diye okunur), tanımlandığı yerde hemen çalıştırılan bir fonksiyondur:

```js
;(function () {
  const gizli = 'yalnızca burada görünür'
  console.log(gizli) // → yalnızca burada görünür
})()

console.log(typeof gizli) // → undefined
```

### Neden iki parantez?

Sondaki `()` fonksiyonu çağırır; bu kolay kısımdır. Peki fonksiyonu neden parantez içine alıyoruz? Çünkü bir deyim `function` sözcüğüyle başlarsa motor onu bir **fonksiyon bildirimi** (**function declaration**) olarak okur. Bildirim bir değer üretmez, bu yüzden çağrılamaz; üstelik bildirimin bir adı olmak zorundadır:

```js
function () {}()   // SyntaxError: Function statements require a function name
function f() {}()  // SyntaxError: Unexpected token ')'
```

İkinci satırda motor `function f() {}` bildirimini bitirir, ardından `()` ile karşılaşır. Bu artık boş bir gruplama parantezidir ve içi boş gruplama geçersizdir. ECMA-262'deki kural açıktır: ifade deyimi `function` ile başlayamaz. Parantez, deyimin `function` ile başlamasını engeller ve içerisi bir **fonksiyon ifadesi** (**function expression**) olur. İfade bir değer, yani bir fonksiyon nesnesi üretir ve bu nesne hemen çağrılabilir.

<IifeParseDiagram />

Aynı amaca ulaşan başka yazımlar da vardır. Hepsinin ortak noktası, `function` sözcüğünü ifade konumuna taşımaktır:

```js
;(function () { console.log('A') })()    // en yaygın biçim
;(function () { console.log('B') }())    // çağrı parantezin içinde (Douglas Crockford'un önerdiği biçim)
!function () { console.log('C') }()      // tekli ! operatörü; dönüş değeri tersine çevrilip atılır
void function () { console.log('D') }()  // void operatörü; dönüş değeri atılır

;(() => { console.log('E') })()          // ok fonksiyonu: yalnızca bu biçim çalışır
;(async () => {                          // async IIFE
  const yanit = await fetch('/api')
})()
```

Ok fonksiyonu IIFE'sinde sondaki `()` mutlaka dış parantezin **dışında** olmalıdır. `() => {}()` yazımında ok fonksiyonu blok gövdeyle biter; ardından gelen `(` hiçbir kurala uymaz ve `SyntaxError: Unexpected token '('` verir.

### IIFE ne işe yarar?

ES2015'ten önce JavaScript'te blok kapsamı (`let`, `const`) ve modüller yoktu; `var` ile bildirilen her değişken fonksiyonun ya da küresel kapsamın malıydı. Bir kütüphanenin değişkenlerini küresel kapsamdan gizlemenin tek yolu, kodu bir fonksiyonun içine koyup hemen çalıştırmaktı. jQuery gibi kütüphaneler ve "modül deseni" (**module pattern**) bu yüzden IIFE ile yazılırdı.

Bugün aynı yalıtımı bir blokla (`{ … }` ve içinde `let`/`const`) ya da ES modülleriyle sağlayabilirsiniz. Modüllerde üst düzey `await` (**top-level await**, ES2022) da desteklendiği için async IIFE'ye eskisi kadar ihtiyaç kalmadı. IIFE yine de paketleyici çıktılarında, klasik betiklerde ve bir ifadenin ortasında birkaç deyim çalıştırmak gerektiğinde karşınıza çıkar.

::: tip Baştaki noktalı virgül
Yukarıdaki örneklerde IIFE'lerin başına `;` koyduk. Önceki satır noktalı virgülsüz biterse, IIFE'nin açılış parantezi önceki satırın sonundaki değeri çağırmaya çalışır. Bu **savunmacı noktalı virgül** (**defensive semicolon**), dosyalar birleştirildiğinde de koruma sağlar.
:::

::: info V8 ve parantezli fonksiyonlar
V8, parantez içine alınmış bir fonksiyon ifadesini "büyük olasılıkla hemen çalışacak" diye kabul eder ve tembel ayrıştırma yerine doğrudan tam ayrıştırır (**PIFE**, **parenthesized function expression** sezgisi). Ayrıntılar: [JavaScript Engine](../01-introduction/javascript-engine).
:::

## `new Foo` ile `new Foo()`

`new` operatörü bir kurucu (**constructor**) fonksiyonu çağırıp yeni bir nesne oluşturur. Argüman yoksa parantez yazılmayabilir; `new Date` ile `new Date()` aynı sonucu verir. Fark, **öncelikte** ortaya çıkar. Argüman listeli `new X()`, üye erişimi (`.`) ile aynı düzeydedir; argümansız `new X` ise ondan bir kademe düşüktür:

```js
new Date().getFullYear()  // ✓ (new Date()).getFullYear()
new Date.getTime()        // TypeError: Date.getTime is not a constructor
```

İkinci satırda motor, nokta erişimini `new` işleminden önce yapar ve ifadeyi `new (Date.getTime)()` olarak okur. `Date.getTime` diye bir kurucu olmadığı için hata alınır. Kural şöyle özetlenebilir: `new` sözcüğü, kendisinden sonra gelen **ilk argüman listesine kadar** olan bütün nokta zincirini kurucu olarak alır.

```js
new uygulama.modeller.Kullanici('Ada') // new (uygulama.modeller.Kullanici)('Ada')
new (sinifiGetir())()                  // kurucuyu bir çağrıdan almak için parantez gerekir
```

Okunabilirlik için argüman olmasa bile `new Foo()` yazmak yaygın bir gelenektir; ESLint'in `new-parens` kuralı bu biçimi denetler.

## Virgül operatörü: `(a, b)`

**Virgül operatörü** (**comma operator**), işlenenlerini soldan sağa değerlendirir ve **sonuncusunun** değerini döndürür. Önceliği bütün operatörlerden düşüktür; bu yüzden neredeyse her zaman parantezle birlikte görülür:

```js
const x = (1, 2, 3)
console.log(x) // → 3

const y = 1, 2 // SyntaxError: Unexpected number
```

İkinci satırdaki virgül, operatör değil **bildirim ayırıcısıdır**: motor `2` adlı ikinci bir değişken bekler. Benzer biçimde argüman listesindeki virgüller de operatör değil ayırıcıdır. Virgül operatörünü argüman içinde kullanmak için ek parantez gerekir:

```js
function sayac(...argumanlar) {
  return argumanlar.length
}

console.log(sayac(1, 2))   // → 2 (iki argüman)
console.log(sayac((1, 2))) // → 1 (tek argüman: 2)
```

Virgül operatörünü göreceğiniz başlıca yerler:

```js
for (let i = 0, j = 10; i < j; i++, j--) {} // i++, j-- bir virgül operatörüdür
const ikiKat = x => (console.log(x), x * 2) // önce yazdır, sonra değeri döndür
;(0, nesne.metot)()                          // this bağlantısını koparmak için
;(0, eval)('kod')                            // dolaylı eval: kod küresel kapsamda çalışır
```

`for` başlığındaki `let i = 0, j = 10` bölümü ise bir bildirim listesidir, virgül operatörü değildir. Virgül operatörü kodu okumayı zorlaştırdığı için bu birkaç kalıp dışında kullanılması önerilmez.

## `void (0)` ve `void 0`

`void` operatörü işlenenini değerlendirir ve sonucu atıp her zaman `undefined` döndürür. `void(0)` yazımı bir fonksiyon çağrısına benzese de parantez yalnızca gruplamadır; `void 0` ile aynıdır:

```js
console.log(void 0)        // → undefined
console.log(void (0))      // → undefined
console.log(void 'merhaba') // → undefined
```

`void 0`, ES5'ten (2009) önce yaygınlaştı: o zamanlar küresel `undefined` değişkeninin üzerine yazılabiliyordu ve `void 0` her koşulda gerçek `undefined` değerini veren kısa bir yoldu. ES5'te küresel `undefined` salt okunur oldu. Bugün `void 0` en çok küçültülmüş (**minified**) kodda, `undefined` yerine daha kısa olduğu için görülür. HTML'deki `href="javascript:void(0)"` kalıbı da bağlantıya tıklandığında sayfanın değişmemesi için kullanılırdı; günümüzde bunun yerine `<button>` ya da `preventDefault()` tercih edilir.

## Opsiyonel çağrı: `?.()`

ES2020'de gelen opsiyonel zincirlemenin (**optional chaining**) çağrı biçimi, fonksiyonu yalnızca `null` ya da `undefined` değilse çağırır. Değer `null` ya da `undefined` ise çağrı yapılmaz ve ifade `undefined` olur:

```js
const ayarlar = {
  kaydet() { return 'kaydedildi' },
}

console.log(ayarlar.kaydet?.())   // → kaydedildi
console.log(ayarlar.yukle?.())    // → undefined (yukle yok; çağrı atlanır)
console.log(ayarlar.yukle())      // TypeError: ayarlar.yukle is not a function
```

`?.` işaretinin **nerede** olduğu önemlidir:

| Yazım | Neyi denetler? |
| --- | --- |
| `nesne?.metot()` | Yalnızca `nesne` değerinin `null`/`undefined` olup olmadığını. `metot` yoksa yine `TypeError`. |
| `nesne.metot?.()` | Yalnızca `metot` değerinin `null`/`undefined` olup olmadığını. |
| `nesne?.metot?.()` | İkisini de. |

İki ayrıntı daha:

- `?.()` değerin fonksiyon olup olmadığını denetlemez. Değer `null`/`undefined` değil ama fonksiyon da değilse (örneğin bir sayıysa) yine `TypeError` alırsınız: `({ a: 1 }).a?.()` → `TypeError`.
- `new` ile opsiyonel çağrı kullanılamaz: `new Sinif?.()` → `SyntaxError: Invalid optional chain from new expression`.

## Düzenli ifadelerde parantez

Düzenli ifade desenlerinde parantez **grup** (**group**) oluşturur. Desenin dilbilgisi JavaScript'inkinden ayrıdır; ayrıntılar ilerleyen bölümlerde anlatılacak:

| Yazım | Anlamı | Sürüm |
| --- | --- | --- |
| `(...)` | Yakalayan grup (**capturing group**) | ES3 (1999) |
| `(?:...)` | Yakalamayan grup (**non-capturing group**) | ES3 |
| `(?<ad>...)` | Adlandırılmış grup (**named group**) | ES2018 |
| `(?=...)`, `(?!...)` | İleriye bakma (**lookahead**) | ES3 |
| `(?<=...)`, `(?<!...)` | Geriye bakma (**lookbehind**) | ES2018 |

```js
const tarih = /(?<yil>\d{4})-(?<ay>\d{2})/
console.log('2026-11'.match(tarih).groups.yil) // → 2026
```

## Eşleşmeyen parantezler

Her `(` bir `)` ile kapanmalıdır. V8'in verdiği tipik hatalar:

```js
console.log('merhaba'   // SyntaxError: missing ) after argument list
console.log('merhaba')) // SyntaxError: Unexpected token ')'
```

"missing ) after argument list" hatası çoğu zaman gerçekten kapanmamış bir paranteze değil, argüman listesinin ortasındaki başka bir yazım hatasına işaret eder: unutulmuş bir virgül, kapanmamış bir tırnak ya da yanlış yerde bir süslü parantez. Hatanın gösterdiği satırın biraz öncesine bakın.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Normal parantez | Parenthesis / parentheses | `(` ve `)` işaretleri. |
| Gruplama operatörü | Grouping operator | İçindeki ifadeyi tek bir birim olarak önce değerlendiren parantez. |
| Öncelik | Precedence | Hangi operatörün önce uygulanacağını belirleyen sıra. |
| Birleşme yönü | Associativity | Aynı öncelikteki operatörlerin soldan mı sağdan mı gruplanacağı. |
| İşlenen | Operand | Bir operatörün üzerinde çalıştığı değer. |
| Değerlendirme sırası | Evaluation order | İşlenenlerin hesaplanma sırası; JavaScript'te soldan sağa. |
| Referans | Reference | Bir değerin nerede durduğunu (ad ya da nesne + özellik) gösteren iç kavram. |
| Argüman | Argument | Çağrı sırasında fonksiyona verilen değer. |
| Parametre | Parameter | Fonksiyon tanımında argümanı karşılayan ad. |
| Örtü dilbilgisi | Cover grammar | Önce iki anlama da uyan geniş kuralla okuyup sonra yeniden yorumlama tekniği. |
| Deyim başlığı | Statement head | `if`, `while`, `for` gibi deyimlerin parantezli koşul bölümü. |
| Hemen çağrılan fonksiyon ifadesi | Immediately Invoked Function Expression (IIFE) | Tanımlandığı yerde çalıştırılan fonksiyon ifadesi. |
| Fonksiyon ifadesi | Function expression | Bir ifade konumunda yazılan ve değer üreten fonksiyon. |
| Kurucu | Constructor | `new` ile çağrılan ve yeni nesne oluşturan fonksiyon. |
| Virgül operatörü | Comma operator | İşlenenlerini sırayla değerlendirip sonuncuyu döndüren operatör. |
| Opsiyonel zincirleme | Optional chaining | `?.`, `?.[]`, `?.()` ile null/undefined güvenli erişim. |
| Boş birleştirme | Nullish coalescing | Soldaki değer `null`/`undefined` ise sağdakini veren `??` operatörü. |
| Savunmacı noktalı virgül | Defensive semicolon | `(` ya da `[` ile başlayan satırın başına konan `;`. |

## Özet

::: tip Özet
- Parantezin görevi, önünde ne olduğuna bağlıdır: ifadeden sonra çağrı, `function` adından sonra parametre listesi, `if`/`while`/`for`/`switch`/`catch` sonrasında deyim başlığı, ifade başında gruplama ya da (`=>` gelirse) ok fonksiyonu parametreleri.
- Gruplama öncelik ve birleşme yönünü değiştirir; işlenenlerin soldan sağa değerlendirilme sırasını değiştirmez.
- Gruplama referansı korur: `(a) = 1` geçerlidir ve `(nesne.metot)()` `this` bağlantısını korur; `(0, nesne.metot)()` korumaz.
- `-2 ** 2` ve `a || b ?? c` yazımları `SyntaxError` verir; parantezle niyetinizi açıkça yazmanız gerekir.
- `typeof(x)`, `void(0)`, `return (x)` fonksiyon çağrısı değildir; parantez yalnızca gruplamadır.
- IIFE'de dış parantez, `function` sözcüğünü deyim başından uzaklaştırıp bir fonksiyon ifadesi oluşturur; ok fonksiyonunda yalnızca `(() => {})()` biçimi çalışır.
- `new Foo.bar()` ifadesi `new (Foo.bar)()` olarak okunur; `new Foo().bar` için parantezli biçim gerekir.
- `?.()` yalnızca `null`/`undefined` için çağrıyı atlar; fonksiyon olmayan bir değer yine `TypeError` verir.
- `(` ile başlayan bir satır önceki satırın devamı sayılabilir; noktalı virgülsüz tarzda başına `;` koyun.
:::

## Kaynaklar

- [MDN: Grouping operator ( )](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/Grouping)
- [MDN: Operator precedence](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/Operator_precedence)
- [MDN: Comma operator](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/Comma_operator)
- [MDN: void operator](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/void)
- [MDN: new operator](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/new)
- [MDN: Optional chaining](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/Optional_chaining)
- [MDN: Nullish coalescing operator](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)
- [MDN: IIFE](https://developer.mozilla.org/docs/Glossary/IIFE)
- [ECMA-262: The Grouping Operator](https://tc39.es/ecma262/#sec-grouping-operator)
- [ECMA-262: Expression Statement](https://tc39.es/ecma262/#sec-expression-statement)
- [ECMA-262: Arrow Function Definitions](https://tc39.es/ecma262/#sec-arrow-function-definitions)
- [V8 blog: Blazingly fast parsing, part 2: lazy parsing](https://v8.dev/blog/preparser)
