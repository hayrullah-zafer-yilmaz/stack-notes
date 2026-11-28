---
title: İfade (Expression)
description: İfadenin tanımı, değişmezler, adlar, operatörlü ifadeler, çağrılar ve atama; iç içe ifadeler ve değerlendirme ağacı, soldan sağa değerlendirme sırası, yan etkiler, ifade deyimi ve kısıtları, ifade ile deyimi ayırt etme, ifade beklenen yerler, virgül operatörü ve kısa devre.
---

# İfade (Expression)

**İfade** (**expression**), değerlendirildiğinde (**evaluate**) bir **değer** üreten her kod parçasıdır. `42` bir ifadedir, `fiyat` bir ifadedir, `fiyat * adet + kargo` da bir ifadedir; hatta `toplam = 0` ataması bile bir ifadedir ve değeri `0`'dır. [Deyim (Statement)](./statement) bir iş yaptırırken ifade bir soruya cevap verir: "Bunun değeri ne?" Bu sayfada ifadelerin türlerini, motorun iç içe ifadeleri hangi sırayla değerlendirdiğini ve ifadelerin deyimlerle nasıl bir araya geldiğini göreceksiniz.

::: info Bu konuda
- İfadenin tanımı: değer üreten her şey
- İfade türleri: değişmezler (**literals**), adlar, operatörlü ifadeler, çağrılar, atama
- İç içe ifadeler ve değerlendirme ağacı
- Soldan sağa değerlendirme sırası
- Yan etkili (**side effect**) ifadeler
- İfade deyimi (**expression statement**) ve neden `{` ya da `function` ile başlayamadığı
- İfade ile deyimi ayırt etmenin pratik yolu
- İfade beklenen yerler: koşullar, argümanlar, şablon metinlerindeki `${}`...
- Virgül operatörü ve kısa devre (**short-circuit**) değerlendirme
:::

## İfade nedir?

Konsol, ifadeleri anlamanın en iyi aracıdır: bir ifade yazıp Enter'a bastığınızda değerini hemen gösterir.

```js
42                  // → 42
'Ada'               // → 'Ada'
3 * 4               // → 12
3 * 4 > 10          // → true
Math.max(3, 9, 5)   // → 9
[1, 2, 3].length    // → 3
```

Her satır motorun "değerlendirip" tek bir değere indirdiği bir ifadedir. Değer bir sayı, metin, mantıksal değer (`true`/`false`), `null`, `undefined`, bir nesne, bir dizi ya da bir fonksiyon olabilir; ama her zaman **bir** değerdir.

Standart (ECMA-262), her ifade türü için bir **değerlendirme** (**Evaluation**) kuralı tanımlar. Bu kurallar adım adım "önce sol tarafı değerlendir, sonra sağ tarafı değerlendir, sonra ikisini topla" gibi talimatlar verir. Bir ifadenin değerlendirilmesi ya bir değerle sonuçlanır ya da bir hata fırlatır (**throw**); deyimlerin aksine "değeri olmayan" bir ifade yoktur.

::: info Değer ve başvuru (reference)
Bazı ifadeler standartta önce bir **başvuru** (**Reference Record**) üretir: `fiyat` ya da `kullanici.ad` yazdığınızda motor önce "hangi değişken, hangi nesnenin hangi özelliği?" bilgisini tutar, değeri ancak gerekince okur. Atamanın sol tarafına (`fiyat = 10`) değer değil, bu başvuru gerekir. `10 = fiyat` yazamamanızın nedeni budur: `10` bir başvuru değildir, `SyntaxError: Invalid left-hand side in assignment` alırsınız.
:::

## İfade türleri

| Tür | Örnekler | Değeri |
| --- | --- | --- |
| Sayı, metin, mantıksal değişmezler | `42`, `3.14`, `10n`, `'Ada'`, `true`, `null` | Yazılan değerin kendisi |
| Şablon metni | `` `Toplam: ${toplam} TL` `` | İçindeki ifadeler yerleştirilmiş metin (ES2015) |
| Düzenli ifade değişmezi | `/a+b/g` | Yeni bir `RegExp` nesnesi |
| Dizi ve nesne başlatıcılar | `[1, 2, 3]`, `{ ad: 'Ada', yas: 36 }` | Yeni bir dizi / nesne |
| Ad (tanımlayıcı başvurusu) | `fiyat`, `console`, `undefined` | O adın şu anki değeri |
| `this` | `this` | Bağlama göre belirlenen nesne |
| Gruplama | `(a + b)` | İçindeki ifadenin değeri |
| Üye erişimi | `kullanici.ad`, `dizi[0]`, `kullanici?.adres` | Özelliğin değeri |
| Çağrı | `topla(1, 2)`, `dizi.map(f)` | Fonksiyonun döndürdüğü değer |
| `new` ifadesi | `new Date()`, `new Map()` | Yeni oluşturulan nesne |
| Tekli (unary) operatörler | `-x`, `!aktif`, `typeof x`, `void 0`, `delete o.a` | İşlemin sonucu |
| Artırma / azaltma | `i++`, `--i` | Eski ya da yeni değer |
| İkili (binary) operatörler | `a + b`, `a ** 2`, `a === b`, `a < b`, `'ad' in o` | İşlemin sonucu |
| Mantıksal operatörler | `a && b`, `a \|\| b`, `a ?? b` | İşlenenlerden (**operand**) biri |
| Koşul operatörü | `yas >= 18 ? 'yetişkin' : 'çocuk'` | Seçilen dalın değeri |
| Atama | `x = 5`, `x += 2`, `x ??= 0` | Atanan değer |
| Fonksiyon ve sınıf ifadeleri | `function () {}`, `(a) => a * 2`, `class {}` | Yeni bir fonksiyon / sınıf |
| `await`, `yield` | `await fetch(url)`, `yield deger` | Beklenen ya da gönderilen değer |
| Virgül operatörü | `(a++, b++, a + b)` | Son ifadenin değeri |

Bu operatörlerin her biri ilerleyen bölümlerde ayrıntılı anlatılacak. Burada önemli olan ortak noktaları: hepsi bir değer üretir ve hepsi başka bir ifadenin parçası olabilir.

### Değişmezler (literals)

**Değişmez** (**literal**), değeri doğrudan kaynak kodda yazılı olan ifadedir. Motor `42` token'ını gördüğünde hesap yapmaz; değer zaten oradadır. Sayı, metin, `true`/`false`, `null` ve düzenli ifade değişmezleri ayrı token'lardır (bkz. [Sözdizimi (Syntax) nedir?](./what-is-syntax)).

Dizi ve nesne başlatıcılar (**array / object initializers**) günlük dilde "dizi değişmezi", "nesne değişmezi" diye anılır ama aslında birer ifade ağacıdır; içlerinde başka ifadeler taşırlar ve her değerlendirildiklerinde **yeni** bir nesne üretirler:

```js
const a = { x: 1 }
const b = { x: 1 }
console.log(a === b)    // → false   iki ayrı değerlendirme, iki ayrı nesne

const fiyat = 50
const sepet = [fiyat, fiyat * 2, Math.round(fiyat / 3)]
console.log(sepet)      // → [50, 100, 17]
```

`undefined` ise bir değişmez değildir; küresel nesnenin `undefined` adlı bir özelliğine başvuran bir **addır**. Bu ayrıntı [Ayrılmış sözcükler](./reserved-words) konusunda önem kazanır.

### Atama da bir ifadedir

Pek çok dilde atama bir deyimdir; JavaScript'te ise bir **ifadedir** ve değeri, atanan değerdir. Zincirleme atama bu sayede çalışır:

```js
let a, b
a = b = 5            // önce b = 5 (değeri 5), sonra a = 5
console.log(a, b)    // → 5 5

let sayac = 0
console.log(sayac += 3)  // → 3   bileşik atamanın değeri de yeni değerdir
```

Atama sağdan sola gruplanır (**right-associative**): `a = b = 5` ifadesi `a = (b = 5)` olarak ayrıştırılır.

::: warning Koşulda `=` ile `===` karışıklığı
```js
let yetki = 'misafir'
if (yetki = 'admin') {        // atama! koşulun değeri 'admin' → doğru sayılır
  console.log('yönetici paneli açıldı')   // her zaman çalışır
}
console.log(yetki)            // → 'admin'   değişken de değişti
```
Atama bir ifade olduğu için koşul yerine yazılabilir ve motor hata vermez. Karşılaştırma için `===` kullanın. ESLint'in `no-cond-assign` kuralı bu hatayı yakalar. Atamayı bilerek koşulda kullanıyorsanız, niyetinizi göstermek için fazladan parantez yazın: `while ((satir = oku()) !== null)`.
:::

## İç içe ifadeler ve değerlendirme ağacı

Büyük ifadeler küçük ifadelerden kurulur. `fiyat * adet + kargo` ifadesinin içinde `fiyat * adet` ifadesi, onun içinde de `fiyat` ve `adet` ifadeleri vardır. Ayrıştırıcı bu iç içe yapıyı bir ağaç olarak kurar; motor da ağacı **yapraklardan köke doğru** değerlendirir: önce en içteki ifadelerin değerleri bulunur, sonra bu değerler bir üst düğümde birleştirilir.

<ExpressionTreeDiagram />

Ağacın şeklini iki kural belirler:

- **Öncelik** (**precedence**): Hangi operatörün daha sıkı bağlandığı. `*`, `+`'dan önceliklidir; bu yüzden `fiyat * adet + kargo` ifadesi `(fiyat * adet) + kargo` olarak ayrıştırılır ve `*` düğümü ağaçta daha aşağıda yer alır.
- **Birleşme yönü** (**associativity**): Aynı öncelikteki operatörlerin hangi yönden gruplandığı. `10 - 4 - 3` soldan gruplanır: `(10 - 4) - 3` → `3`. `2 ** 3 ** 2` ve atama sağdan gruplanır: `2 ** (3 ** 2)` → `512`.

Bu kurallara uymayan bir gruplama istiyorsanız parantez kullanırsınız. Parantez ağacın şeklini değiştirir ama ağaçta düğüm olarak kalmaz: `(fiyat + kargo) * adet` yazınca `+` düğümü `*`'ın altına iner. Bkz. [Parantezler (Parentheses)](./parentheses). Operatör önceliği tablosunun tamamı operatörler bölümünde anlatılacak.

```js
const fiyat = 20, adet = 3, kargo = 15

console.log(fiyat * adet + kargo)    // → 75
console.log(fiyat * (adet + kargo))  // → 360
console.log(10 - 4 - 3)              // → 3
console.log(2 ** 3 ** 2)             // → 512
```

## Değerlendirme sırası soldan sağadır

Öncelik, **hangi işlemin önce yapılacağını** değil, **ağacın nasıl kurulacağını** belirler. İşlenenlerin (**operand**) değerlendirilme sırası ise ayrı bir kuraldır ve JavaScript'te nettir: işlenenler **soldan sağa** değerlendirilir.

```js
function goster(ad, deger) {
  console.log(ad)
  return deger
}

const sonuc = goster('f', 1) + goster('g', 2) * goster('h', 3)
// → f
// → g
// → h
console.log(sonuc) // → 7
```

Çarpma toplamadan öncelikli olduğu halde ekrana önce `f` yazılır. Motor `+`'nın sol işlenenini (`goster('f', 1)`) değerlendirir, sonra sağ işlenene geçer; sağ işlenen bir `*` ifadesidir, onun da önce solunu (`g`) sonra sağını (`h`) değerlendirir. Ardından çarpar, en son toplar.

Bu kural her yerde geçerlidir:

```js
let i = 1
console.log(i + (i = 5) + i)   // → 11   1 + 5 + 5: soldaki i, atamadan önce okundu

const dizi = [10, 20, 30]
let k = 0
dizi[k++] = k                  // önce sol taraf: indeks 0, k artık 1; sonra sağ taraf: 1
console.log(dizi)              // → [1, 20, 30]

topla(birinci(), ikinci(), ucuncu())  // argümanlar da soldan sağa değerlendirilir
```

::: tip Sıraya güvenmeyin, sırayı görünür kılın
Değerlendirme sırası standartta kesin olarak tanımlıdır ve her motorda aynıdır (bazı dillerde, örneğin C'de, bu sıra tanımlı değildir). Yine de `i + (i = 5) + i` gibi, aynı değişkeni hem okuyup hem değiştiren ifadeler okuru yorar. Yan etkisi olan işlemleri ayrı satırlara alın.
:::

## Yan etkiler (side effects)

Bir ifade değer üretmenin yanında dünyayı da değiştirebilir: bir değişkenin değerini değiştirmek, ekrana yazmak, ağa istek göndermek, bir diziye eleman eklemek. Bunlara **yan etki** (**side effect**) denir.

| İfade | Değeri | Yan etkisi |
| --- | --- | --- |
| `3 * 4` | `12` | Yok |
| `x = 5` | `5` | `x` değişir |
| `sayac++` | Eski değer | `sayac` bir artar |
| `dizi.push(4)` | Yeni uzunluk | Diziye eleman eklenir |
| `console.log('a')` | `undefined` | Konsola yazılır |
| `delete nesne.ad` | `true` / `false` | Özellik silinir |

İfade deyimlerini çoğunlukla bu yan etkiler için yazarız: `sayac++` satırında değerle değil, `sayac`'ın artmasıyla ilgileniriz. Yan etkisi olmayan bir ifadeyi tek başına deyim olarak yazmak (`fiyat * adet;`) değer hesaplanıp atıldığı için genellikle bir hatanın işaretidir.

Yan etkisi olmayan ve aynı girdiyle her zaman aynı değeri üreten ifadeler ve fonksiyonlar **saf** (**pure**) diye adlandırılır. Saf ifadelerin sırası ve tekrar sayısı sonucu değiştirmez; yan etkili ifadelerde ise bu sayfadaki değerlendirme sırası ve kısa devre kuralları doğrudan programın davranışını belirler.

## İfade deyimi (expression statement)

Deyim beklenen bir yere bir ifade yazdığınızda, o ifade bir **ifade deyimine** (**expression statement**) dönüşür. Dilbilgisindeki tanımı şöyledir:

```text
ExpressionStatement :
    [lookahead ∉ { {, function, async function, class, let [ }] Expression ;
```

Köşeli parantez içindeki kısım bir **ileri bakış kısıtıdır** (**lookahead restriction**): bir ifade deyimi `{`, `function`, `async function`, `class` ya da `let [` ile **başlayamaz**. Neden?

<ExpressionStatementDiagram />

Çünkü bu token'larla başlayan bir deyim, deyim konumunda zaten başka bir anlama gelir ve ayrıştırıcının iki yorum arasında kalmaması gerekir:

| Satırın başı | Deyim konumunda anlamı | İfade olarak anlamı |
| --- | --- | --- |
| `{` | Blok deyimi | Nesne başlatıcı |
| `function` | Fonksiyon bildirimi | Fonksiyon ifadesi |
| `async function` | Eşzamansız fonksiyon bildirimi | Eşzamansız fonksiyon ifadesi |
| `class` | Sınıf bildirimi | Sınıf ifadesi |
| `let [` | Dizi yapı bozmalı `let` bildirimi | `let` adlı değişkenin indekslenmesi (katı olmayan modda) |

Standart her durumda deyim yorumunu seçer. Bunun sonuçları:

```js
{ ad: 'Ada', yas: 36 }
// SyntaxError: Unexpected token ':'
```

Motor `{`'yu bir blok başlangıcı sayar. İçinde `ad:` bir **etiket** (bkz. [Deyim (Statement)](./statement)), `'Ada', yas` bir virgül ifadesi olarak okunur; ikinci `:` ise hiçbir kurala uymadığı için hata verir. Tek özellikli `{ ad: 'Ada' }` ise hata vermez: bir etiket ve bir metin ifadesi içeren geçerli bir bloktur, ama nesne oluşturmaz.

```js
function () { console.log('hemen') }()
// SyntaxError: Function statements require a function name
```

Satır başındaki `function` bir bildirim başlatır ve bildirimin bir adı olmalıdır. Hemen çağrılan fonksiyon ifadesi (**IIFE**, **immediately invoked function expression**) yazmak için ifadeyi parantezle başlatın; parantezden sonra gelen her şey ifade bağlamındadır:

```js
(function () { console.log('hemen') })()   // → hemen
;({ ad: 'Ada' }).ad                         // ✓ parantez içindeki { nesne başlatıcıdır
```

::: warning Konsol ile dosya farklı davranabilir
Chrome DevTools ve Node.js REPL gibi konsollar, kolaylık olsun diye `{` ile başlayıp `}` ile biten bir girdiyi önce nesne olarak (parantez içine alınmış gibi) yorumlamaya çalışır. Bu yüzden konsolda `{ ad: 'Ada', yas: 36 }` yazınca bir nesne görebilirsiniz; aynı satır bir `.js` dosyasında `SyntaxError` verir. Standart davranışı görmek için kodu bir dosyada çalıştırın.
:::

::: warning Ok fonksiyonundan nesne döndürmek
```js
const yap = () => { ad: 'Ada' }
console.log(yap())          // → undefined   gövde bir blok, ad: bir etiket

const yap2 = () => ({ ad: 'Ada' })
console.log(yap2())         // → { ad: 'Ada' }
```
Ok fonksiyonunda `=>`'dan sonra gelen `{` bir fonksiyon gövdesi olarak okunur. Nesne döndürmek için nesneyi parantez içine alın. Ayrıntılar: [Süslü parantezler (Curly Braces)](./curly-braces).
:::

## İfade mi, deyim mi?

En güvenilir pratik sınama şudur: **Bu parçayı bir değişkene atayabilir ya da bir fonksiyona argüman olarak verebilir miyim?** Evetse ifadedir.

```js
const a = 3 > 2                       // ✓ ifade
const b = yas >= 18 ? 'evet' : 'hayır' // ✓ ifade (koşul operatörü)
const c = function () {}              // ✓ ifade (fonksiyon ifadesi)
const d = (x = 10)                    // ✓ ifade (atama)

const e = if (yas >= 18) 'evet'       // ✗ SyntaxError: Unexpected token 'if'
console.log(let x = 1)                // ✗ SyntaxError: missing ) after argument list
const f = { let y = 1 }               // ✗ SyntaxError: Unexpected identifier 'y'
```

| Kod | İfade mi? | Neden? |
| --- | --- | --- |
| `x = 5` | Evet | Atama bir ifadedir; değeri `5`. |
| `x > 5 ? 'a' : 'b'` | Evet | Koşul operatörü değer üretir. |
| `if (x > 5) { ... }` | Hayır | Bir deyimdir; değer üretmez. |
| `let x = 5` | Hayır | Bir bildirimdir; `=` burada atama değil ilk değer verme (**initialization**) işaretidir. |
| `function f() {}` (deyim konumunda) | Hayır | Fonksiyon bildirimi. |
| `const g = function f() {}` | Evet | Aynı yazım, ifade konumunda: fonksiyon ifadesi. |
| `{ }` (deyim konumunda) | Hayır | Blok deyimi. |
| `const o = { }` | Evet | Nesne başlatıcı. |
| `for (...) { }`, `while`, `try`, `return` | Hayır | Deyimler. |

Son tablo önemli bir şeyi gösterir: **aynı yazım, bulunduğu konuma göre farklı şeyler olabilir.** `function f() {}` deyim konumunda bir bildirim, `=`'den sonra bir ifadedir. Ayrıştırıcı bir token'ın ne anlama geldiğine o noktada **ne beklediğine** bakarak karar verir.

::: tip Deyim yerine ifade: koşul operatörü
`if` bir ifade olmadığı için değer gereken yerde kullanılamaz. İki değerden birini seçmek için koşul operatörünü (`? :`) kullanın:
```js
const yas = 20
const durum = yas >= 18 ? 'yetişkin' : 'çocuk'
console.log(`Durum: ${durum}`)   // → Durum: yetişkin
```
:::

## İfade beklenen yerler

Dilbilgisi pek çok konumda bir deyim değil, bir **ifade** ister. Bu konumlara deyim yazamazsınız:

| Konum | Örnek |
| --- | --- |
| `if`, `while`, `do...while` koşulu | `if (sepet.length > 0)` |
| `for` başlığının parçaları | `for (let i = 0; i < n; i++)`: `i < n` ve `i++` ifade |
| `switch` değeri ve `case` değerleri | `switch (gun) { case 1 + 1: ... }` |
| Fonksiyon argümanları | `Math.max(a, b * 2)` |
| `return`, `throw` ve `yield`'den sonrası | `return a + b` |
| Atamanın ve ilk değerin sağ tarafı | `const toplam = a + b` |
| Dizi elemanları, nesne özellik değerleri | `[a, b + 1]`, `{ ad: ad.trim() }` |
| Hesaplanmış özellik adı | `{ [onEk + 'Ad']: 'Ada' }` |
| Şablon metnindeki `${}` | `` `Toplam: ${fiyat * adet} TL` `` |
| Varsayılan parametre değeri | `function f(x = Date.now()) {}` |
| Ok fonksiyonunun kısa gövdesi | `(x) => x * 2` |

Şablon metinlerinde (**template literals**, ES2015) `${` ve `}` arasına yalnızca bir ifade yazılabilir:

```js
const adet = 3
console.log(`Sepette ${adet} ürün var`)                // → Sepette 3 ürün var
console.log(`Sepet ${adet > 0 ? 'dolu' : 'boş'}`)     // → Sepet dolu
console.log(`Sepet ${if (adet > 0) 'dolu'}`)          // ✗ SyntaxError: Unexpected token 'if'
```

## Virgül operatörü

**Virgül operatörü** (**comma operator**), iki ya da daha fazla ifadeyi soldan sağa değerlendirir ve **sonuncunun** değerini döndürür:

```js
const x = (1, 2, 3)
console.log(x)                  // → 3

const y = (console.log('önce'), 42)
// → önce
console.log(y)                  // → 42
```

Parantezler burada gereklidir: `const x = 1, 2, 3` yazarsanız virgüller bildirim listesinin ayırıcısı olarak okunur ve `2` bir ad olmadığı için `SyntaxError: Unexpected number` alırsınız.

Virgül operatörü en çok `for` döngüsünün başlığında, iki değişkeni birlikte güncellemek için kullanılır:

```js
for (let i = 0, j = 4; i < j; i++, j--) {
  console.log(i, j)   // → 0 4, ardından 1 3
}
```

Bu örnekte iki farklı virgül vardır: `let i = 0, j = 4` içindeki virgül bildirim listesinin ayırıcısıdır; `i++, j--` içindeki ise virgül operatörüdür.

::: warning Her virgül operatör değildir
Fonksiyon argümanlarını (`f(a, b)`), dizi elemanlarını (`[a, b]`), nesne özelliklerini (`{ a, b }`), parametreleri ve bildirim listelerini ayıran virgüller **ayırıcıdır** (**separator**), operatör değildir. `Math.max(1, 2)` iki argüman alır; `Math.max((1, 2))` ise tek argüman alır ve değeri `2`'dir.
:::

## Kısa devre değerlendirme

Değerlendirme kuralının bir istisnası vardır: bazı operatörler, sonucun sol işlenenden belli olduğu durumlarda sağ işleneni **hiç değerlendirmez**. Buna **kısa devre** (**short-circuit evaluation**) denir.

<ShortCircuitDiagram />

```js
function pahali() {
  console.log('pahalı hesap çalıştı')
  return 42
}

false && pahali()      // → false   pahali çalışmaz
true || pahali()       // → true    pahali çalışmaz
'Ada' ?? pahali()      // → 'Ada'   pahali çalışmaz

true && pahali()       // → pahalı hesap çalıştı, sonra 42
```

| Operatör | Sağ taraf ne zaman atlanır? | Sonuç |
| --- | --- | --- |
| `a && b` | `a` yanlış sayılan (**falsy**) bir değerse | Atlandıysa `a`, yoksa `b` |
| `a \|\| b` | `a` doğru sayılan (**truthy**) bir değerse | Atlandıysa `a`, yoksa `b` |
| `a ?? b` (ES2020) | `a`, `null` ya da `undefined` **değilse** | Atlandıysa `a`, yoksa `b` |
| `a ? b : c` | Her zaman iki daldan biri | Seçilen dalın değeri |
| `a?.b` (ES2020) | `a`, `null` ya da `undefined` ise zincirin geri kalanı | `undefined` |
| `a &&= b`, `a \|\|= b`, `a ??= b` (ES2021) | Yukarıdaki kurallara göre; atlanırsa atama da yapılmaz | `a`'nın son değeri |

Falsy değerler şunlardır: `false`, `0`, `-0`, `0n`, `''` (boş metin), `null`, `undefined` ve `NaN`. Geri kalan her şey truthy'dir. `&&` ve `||` operatörlerinin sonucu her zaman `true`/`false` değil, **işlenenlerden biridir**:

```js
console.log(0 || 'varsayılan')     // → 'varsayılan'
console.log('' ?? 'varsayılan')    // → ''            '' null/undefined değil
console.log(1 && 'ikinci')         // → 'ikinci'

const kullanici = null
console.log(kullanici?.adres.sehir) // → undefined    kullanici null olduğu için zincirin tamamı atlanır
```

Kısa devre, yan etkili ifadelerle birlikte kullanıldığında bir **denetim akışı** (**control flow**) aracına dönüşür: `kosul && islemYap()` satırı, `if (kosul) islemYap()` ile aynı işi yapar. Kısa ve yaygın bir kalıptır, ama uzun mantıkta `if` daha okunaklıdır.

::: warning `??` ile `||` ve `&&` parantezsiz karıştırılamaz
```js
a ?? b || c      // SyntaxError: Unexpected token '||'
a && b ?? c      // SyntaxError: Unexpected token '??'
(a ?? b) || c    // ✓
```
`??` operatörü ES2020'de eklenirken, okurun hangi operatörün önce uygulandığını tahmin etmek zorunda kalmaması için bu karışım bilerek yasaklandı. Parantezle niyetinizi açıkça yazmanız gerekir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| İfade | Expression | Değerlendirildiğinde bir değer üreten kod parçası. |
| Değerlendirme | Evaluation | Bir ifadenin değerinin hesaplanması. |
| Değişmez | Literal | Değeri doğrudan kodda yazılı olan ifade: `42`, `'Ada'`. |
| Başlatıcı | Initializer | Dizi ya da nesne oluşturan `[...]`, `{...}` ifadeleri; bildirimde `=`'den sonraki ilk değer. |
| İşlenen | Operand | Bir operatörün üzerinde çalıştığı değer. |
| Başvuru | Reference | Bir adın ya da özelliğin "nerede" olduğunu tutan, atamanın sol tarafı için gereken kayıt. |
| Öncelik | Precedence | Operatörlerin ne kadar sıkı bağlandığı; ağacın şeklini belirler. |
| Birleşme yönü | Associativity | Aynı öncelikteki operatörlerin soldan mı sağdan mı gruplandığı. |
| Yan etki | Side effect | İfadenin değer üretmek dışında yaptığı değişiklik. |
| Saf | Pure | Yan etkisi olmayan, aynı girdiyle hep aynı değeri üreten. |
| İfade deyimi | Expression statement | Deyim olarak kullanılan ifade. |
| İleri bakış kısıtı | Lookahead restriction | Bir yapının hangi token'larla başlayamayacağını söyleyen dilbilgisi kuralı. |
| Hemen çağrılan fonksiyon ifadesi | IIFE | Tanımlandığı yerde hemen çağrılan fonksiyon ifadesi. |
| Virgül operatörü | Comma operator | İfadeleri sırayla değerlendirip sonuncunun değerini döndüren operatör. |
| Kısa devre | Short-circuit evaluation | Sonuç belli olunca sağ işlenenin değerlendirilmemesi. |
| Doğru / yanlış sayılan | Truthy / falsy | Mantıksal bağlamda `true` ya da `false` gibi davranan değerler. |
| Şablon metni | Template literal | Ters tırnaklı, `${}` ile ifade gömülebilen metin. |

## Özet

::: tip Özet
- İfade, değerlendirildiğinde bir değer üreten her kod parçasıdır: değişmezler, adlar, operatörlü ifadeler, çağrılar, `new`, fonksiyon ifadeleri ve atamalar.
- Atama da bir ifadedir; değeri atanan değerdir ve sağdan sola gruplanır. Koşulda `=` ile `===`'ü karıştırmayın.
- İfadeler iç içe geçer ve bir ağaç oluşturur. Öncelik ve birleşme yönü ağacın şeklini, parantezler gruplamayı belirler.
- İşlenenler her zaman soldan sağa değerlendirilir; öncelik bu sırayı değiştirmez.
- Yan etkili ifadeler dünyayı değiştirir; ifade deyimleri çoğunlukla bu yan etkiler için yazılır.
- İfade deyimi `{`, `function`, `async function`, `class` ve `let [` ile başlayamaz; bu token'lar deyim konumunda blok ya da bildirim anlamına gelir. Gerekirse parantezle başlayın.
- Bir parça değişkene atanabiliyorsa ifadedir. Koşullar, argümanlar, `return` sonrası ve şablon metnindeki `${}` yalnızca ifade kabul eder.
- Virgül operatörü son ifadenin değerini döndürür; argüman ve dizi virgülleri ise ayırıcıdır.
- `&&`, `||`, `??`, `?.` ve `? :` kısa devre yapar: gerekmeyen işlenen hiç değerlendirilmez.
:::

## Kaynaklar

- [MDN: Expressions and operators (rehber)](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Expressions_and_operators)
- [MDN: Expressions and operators (başvuru)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators)
- [MDN: Operator precedence](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/Operator_precedence)
- [MDN: Expression statement](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/Expression_statement)
- [MDN: Comma operator](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/Comma_operator)
- [MDN: Nullish coalescing operator](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)
- [ECMA-262: ECMAScript Language: Expressions](https://tc39.es/ecma262/#sec-ecmascript-language-expressions)
- [ECMA-262: Expression Statement](https://tc39.es/ecma262/#sec-expression-statement)
- [javascript.info: Logical operators](https://javascript.info/logical-operators)
