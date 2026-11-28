---
title: Otomatik noktalı virgül ekleme (ASI)
description: ECMA-262'deki üç ASI kuralı ve üstün koşul, kısıtlı üretimler (return, break, continue, throw, yield, ok fonksiyonu, async, ++/--), (, [, `, +, -, / ile başlayan satırların tehlikesi, for başlığı, sınıf alanları, yorumların etkisi ve savunmacı noktalı virgül.
---

# Otomatik noktalı virgül ekleme (ASI)

**Otomatik noktalı virgül ekleme** (**Automatic Semicolon Insertion**, ASI), JavaScript ayrıştırıcısının (**parser**) eksik bırakılmış noktalı virgülleri belirli kurallara göre kendisinin tamamlamasıdır. Noktalı virgül yazmadığınız kodun çoğu zaman sorunsuz çalışmasının nedeni budur. Ama ASI, "her satır sonuna noktalı virgül koy" demek değildir: motor noktalı virgülü yalnızca kodu başka türlü ayrıştıramadığında ya da standardın açıkça istediği birkaç özel noktada ekler. Bu sayfa, ECMA-262'deki kuralları tek tek ve örnekleriyle anlatır.

::: info Bu konuda
- ASI'nin ne olduğu, neden var olduğu ve ne olmadığı
- Motorun bakış açısı: "ancak hata olursa" mantığı ve hatalı token (**offending token**)
- Kural 1 ve üç koşulu: satır sonu, `}` ve `do...while`
- Kural 2: girdinin sonu
- Kural 3: kısıtlı üretimler (**restricted productions**): `return`, `break`, `continue`, `throw`, `yield`, ok fonksiyonu, `async`, `++` / `--`
- Üstün koşul: boş deyim ve `for` başlığı için ekleme yapılmaz
- ASI'nin devreye girmediği tehlikeli satır başları: `(`, `[`, `` ` ``, `+`, `-`, `/`
- Sınıf alanlarında ASI, yorumların ASI'ye etkisi
- Savunmacı noktalı virgül (**defensive semicolon**) ve yardımcı araçlar
:::

## ASI nedir?

[Noktalı virgül](./semicolon) sayfasında gördüğünüz gibi, ECMA-262'nin dilbilgisinde birçok deyim `;` ile biter: bildirimler, ifade deyimleri, `return`, `break`, `throw` ve diğerleri. Standart bu noktalı virgüllerin her zaman açıkça yazılabileceğini söyler; ama kolaylık olsun diye bazı durumlarda kaynak metinde atlanmalarına da izin verir. Bu durumlar "noktalı virgül, token akışına otomatik olarak eklenir" şeklinde tanımlanır.

Bu kolaylık dilin ilk gününden beri vardır. Netscape'in 1995'teki ilk JavaScript uygulaması, programcı olmayan sayfa yazarlarına karşı hoşgörülü olmak için eksik noktalı virgülleri tamamlıyordu. Davranış, ilk ECMAScript sürümüyle (ES1, 1997) standarda girdi ve kuralları o günden bu yana küçük eklemelerle korunuyor.

### ASI ne değildir?

ASI hakkındaki yanlış bilgilerin çoğu, onun "satır sonlarını noktalı virgüle çeviren" bir mekanizma sanılmasından doğar. Bu yanlıştır:

```js
const toplam = 1 +
  2 +
  3
console.log(toplam) // → 6
```

Burada iki satır sonu vardır ama ikisinden önce de `;` eklenmez, çünkü `+` operatöründen sonra deyimin devam etmesi gerektiği açıktır. ASI'yi doğru anlamak için şunları aklınızda tutun:

| Yanlış inanış | Gerçek |
| --- | --- |
| Her satır sonuna `;` eklenir. | Yalnızca sıradaki token ayrıştırılamadığında ya da kısıtlı bir üretimde eklenir. |
| ASI kaynak dosyanızı değiştirir. | Dosyanıza dokunmaz; ayrıştırıcının token akışında, bellekte çalışır. |
| ASI çalışma anında olur. | Ayrıştırma (**parsing**) sırasında, kod çalışmadan önce olur. |
| Katı mod (**strict mode**) ASI'yi kapatır. | Kapatmaz. ASI kuralları katı modda ve modüllerde de aynıdır. |
| Noktalı virgül yazarsanız ASI sizi etkilemez. | Kısıtlı üretimlerde (`return` sonrası satır sonu gibi) noktalı virgüllü kodu da etkiler. |

## Motorun bakış açısı: ancak hata olursa

Ayrıştırıcı token'ları soldan sağa okur ve her token'ı o ana kadar kurduğu yapıya eklemeye çalışır. Sıradaki token dilbilgisine uyuyorsa okumaya devam eder; satır sonu olup olmaması bu kararı değiştirmez. ASI, ancak şu iki durumdan birinde gündeme gelir:

1. Sıradaki token **hiçbir dilbilgisi kuralına uymuyorsa**. Standart bu token'a **hatalı token** (**offending token**) der.
2. Token dilbilgisine uyuyor ama **kısıtlı bir üretimde** (**restricted production**), satır sonunun yasak olduğu bir noktaya düşüyorsa.

Aşağıdaki akış, standarttaki üç kuralı ve onları sınırlayan üstün koşulu bir arada gösterir:

<AsiDecisionDiagram />

Basit bir örnekle izleyelim:

```js
let a = 1
let b = a + 1
```

Ayrıştırıcı `let`, `a`, `=`, `1` token'larını okur ve bir bildirim kurmaya başlar. Sıradaki token ikinci satırdaki `let`'tir. `1 let` hiçbir kurala uymaz; `let` hatalı token'dır. Önünde bir satır sonu bulunduğu için Kural 1 uygulanır ve `let`'ten önce `;` eklenir. Ayrıştırıcı aynı `let` token'ıyla, bu kez yeni bir deyimin başı olarak devam eder.

Şimdi ikinci satırı değiştirelim:

```js
let a = 1
+ 2
console.log(a) // → 3
```

`1`'den sonra gelen `+` dilbilgisine uyar: `1 + 2` geçerli bir toplama ifadesidir. Hata olmadığı için ASI devreye girmez ve iki satır tek deyim olur. ASI'yi anlamanın anahtarı budur: **motor sizin niyetinize değil, dilbilgisine bakar.**

## Kural 1: Hatalı token

Standarttaki ilk kural şöyledir: Kaynak metin soldan sağa ayrıştırılırken dilbilgisinin hiçbir üretimine uymayan bir token (hatalı token) ile karşılaşılırsa, aşağıdaki koşullardan **en az biri** doğruysa bu token'dan önce otomatik olarak `;` eklenir:

1. Hatalı token, önceki token'dan **en az bir satır sonu** (**LineTerminator**) ile ayrılmıştır.
2. Hatalı token **`}`** işaretidir.
3. Önceki token **`)`** işaretidir ve eklenecek noktalı virgül bir **`do...while`** deyiminin sonlandırıcısı olarak ayrıştırılacaktır.

Koşullardan hiçbiri doğru değilse noktalı virgül eklenmez ve `SyntaxError` oluşur.

### Koşul 1: Satır sonu

En sık karşılaşılan durumdur; noktalı virgülsüz yazılan kodun neredeyse tamamı bu koşulla çalışır.

```js
const ad = 'Ada'         // "const" hatalı token, önünde satır sonu var → ; eklenir
const soyad = 'Lovelace'
console.log(ad, soyad)   // → Ada Lovelace
```

Satır sonu yoksa ekleme de yoktur:

```js
const ad = 'Ada' const soyad = 'Lovelace' // SyntaxError: Unexpected token 'const'
```

Satır sonu sayılan karakterler şunlardır: LF (`\n`, U+000A), CR (`\r`, U+000D), satır ayırıcı LS (U+2028) ve paragraf ayırıcı PS (U+2029). CR LF dizisi tek bir satır sonudur. Ayrıntı: [Boşluk karakterleri (Whitespace)](./whitespace).

### Koşul 2: Kapanış süslü parantezi

Hatalı token `}` ise, önünde satır sonu olmasa bile `;` eklenir. Bu sayede tek satırlık bloklar ve fonksiyonlar noktalı virgülsüz yazılabilir:

```js
function kare(x) { return x * x }   // → { return x * x; }
if (hazir) { baslat() }             // → { baslat(); }
```

Standarttaki örnek bu koşulun sınırını iyi gösterir:

```js
{ 1 2 } 3
// SyntaxError: 2, 1'den satır sonu ile ayrılmamış ve } değil
```

```js
{ 1
2 } 3
// ✓ Geçerli. Motorun gördüğü:
// { 1
// ;2 ;} 3;
```

İkinci örnekte üç ekleme yapılır: `2`'den önce (satır sonu, Koşul 1), `}`'den önce (Koşul 2) ve dosyanın sonunda (Kural 2).

### Koşul 3: do...while sonrası

`do...while` deyimi dilbilgisinde `;` ile biter. ES2015'ten beri, `while (...)` parantezi kapandıktan sonra gelen token aynı satırda olsa bile bu noktalı virgül eklenir. Bu koşul, tarayıcıların zaten uyguladığı davranışı standarda taşımak için eklenmiştir:

```js
let i = 0
do i++; while (i < 3) console.log(i) // → 3
// Motorun gördüğü: do i++; while (i < 3); console.log(i)
```

Bu koşul yalnızca `do...while` için geçerlidir. Bir `while` ya da `if` parantezinden sonra aynı satırda gelen ifade, o deyimin gövdesi olarak okunur.

## Kural 2: Girdinin sonu

İkinci kural: Ayrıştırıcı token akışının **sonuna** ulaştığında girdiyi tam bir program olarak ayrıştıramıyorsa, girdinin sonuna `;` eklenir.

```js
console.log('son satır') // dosya burada bitiyor → sona ; eklenir
```

Aynı kural, kodu metin olarak alan yapılar için de geçerlidir:

```js
console.log(eval('1 + 2'))           // → 3       ("1 + 2" → "1 + 2;")
console.log(new Function('return 7')()) // → 7
```

Kural, yalnızca eksik kalan sonlandırıcıyı tamamlar. Yarım kalmış bir ifadeyi tamamlayamaz:

```js
let toplam =
// SyntaxError: Unexpected end of input
```

## Kural 3: Kısıtlı üretimler

Üçüncü kural, ilk ikisinden farklı olarak **hata olmadığı halde** noktalı virgül ekler. ECMA-262, bazı dilbilgisi kurallarının belirli noktalarına `[no LineTerminator here]` ("burada satır sonu olamaz") işaretini koyar. Bu işareti taşıyan kurallara **kısıtlı üretim** (**restricted production**) denir:

```text
ReturnStatement  : return [no LineTerminator here] Expression ;
ThrowStatement   : throw [no LineTerminator here] Expression ;
BreakStatement   : break [no LineTerminator here] LabelIdentifier ;
UpdateExpression : LeftHandSideExpression [no LineTerminator here] ++
```

Kural şöyledir: Bir token dilbilgisine uyuyor ama kısıtlı bir üretimde `[no LineTerminator here]` işaretinden hemen sonra gelen ilk token ise (standart buna **kısıtlı token**, **restricted token** der) ve önceki token'dan en az bir satır sonu ile ayrılmışsa, kısıtlı token'dan önce `;` eklenir.

Basitçe: aşağıdaki sözcüklerden ya da işlenenden sonra **satır sonu koyarsanız, motor orada deyimi bitirir.**

| Kısıtlı üretim | Satır sonu nerede olamaz? | Satır sonu olursa |
| --- | --- | --- |
| `return` ifade | `return` ile ifade arasında | `return;` → fonksiyon `undefined` döndürür. |
| `throw` ifade | `throw` ile ifade arasında | `throw;` geçersizdir → `SyntaxError`. |
| `break` etiket | `break` ile etiket arasında | Etiketsiz `break;` + ayrı bir ifade deyimi. |
| `continue` etiket | `continue` ile etiket arasında | Etiketsiz `continue;` + ayrı bir ifade deyimi. |
| `yield` ifade, `yield*` ifade | `yield` ile ifade (ya da `*`) arasında | `yield;` → `undefined` üretir. |
| Son ek `++` / `--` | İşlenen ile operatör arasında | Operatör sonraki satıra **önek** olarak bağlanır. |
| Ok fonksiyonu (ES2015) | Parametre listesi ile `=>` arasında | `SyntaxError`. |
| `async` fonksiyon, metot ve ok fonksiyonu (ES2017) | `async` ile `function`, metot adı ya da parametreler arasında | `async` sıradan bir ad olarak ayrı deyim olur. |

Standart bu kuralın pratik sonuçlarını şöyle özetler: son ek `++` / `--` işleneniyle aynı satırda olmalı; `return`, `throw` ya da `yield` ile döndürülen ifade aynı satırda başlamalı; `break` ve `continue`'nun etiketi aynı satırda olmalıdır.

### return

ASI'nin en bilinen ve en tehlikeli sonucu budur, çünkü çoğu zaman **hiçbir hata vermez**:

<AsiRestrictedDiagram />

```js
function ayarlar() {
  return
  {
    tema: 'koyu'
  }
}
console.log(ayarlar()) // → undefined
```

Motor `return`'den sonra satır sonu görür ve `return;` yapar. Alttaki `{ ... }` artık bir nesne değişmezi değildir: deyim başında yer aldığı için bir **blok** olarak okunur. İçindeki `tema:` bir **etiket** (**label**), `'koyu'` ise bir ifade deyimidir. Bu blok, `return`'den sonra geldiği için hiç çalışmaz.

Nesnede iki özellik olsaydı, kod bu kez hata verirdi; çünkü virgülden sonraki `kod: 200` bir blok içinde geçerli değildir:

```js
function yanit() {
  return
  { tamam: true, kod: 200 } // SyntaxError: Unexpected token ':'
}
```

::: warning return ile değeri ayrı satıra yazmak
Döndürülecek ifade **`return` ile aynı satırda başlamalıdır.** Uzun bir ifadeyi bölmek istiyorsanız açılış işaretini `return` satırında bırakın:
```js
function ayarlar() {
  return {          // ✓ { return satırında
    tema: 'koyu'
  }
}

function tutar(fiyat, adet) {
  return (          // ✓ ( return satırında
    fiyat * adet
  )
}
```
Bu kural noktalı virgüllü yazım tarzında da geçerlidir; `;` yazmak sizi korumaz.
:::

### throw

`throw`'dan sonra bir ifade zorunludur. Satır sonu araya girince `;` eklenir, ama `throw;` geçersiz olduğu için sonuç bir sözdizimi hatasıdır. Bu, kısıtlı üretimin sessiz değil, gürültülü başarısız olduğu bir örnektir:

```js
throw
  new Error('Bağlantı koptu')
// SyntaxError: Illegal newline after throw
```

### break ve continue

Etiketli `break` ve `continue`'da etiket aynı satırda olmalıdır. Aksi halde etiketsiz bir `break;` ya da `continue;` elde edersiniz ve etiket ayrı bir deyime dönüşür:

```js
dis: for (let i = 0; i < 2; i++) {
  for (let j = 0; j < 2; j++) {
    if (j === 1) break
      dis               // → "break;" ve ayrı bir "dis;" deyimi
    console.log(i, j)
  }
}
// ✗ ReferenceError: dis is not defined
```

`if (j === 1) break;` deyiminden sonra gelen `dis;` artık bir etiket değil, bir değişken okumasıdır. `j` sıfırken çalışır ve `dis` adında bir değişken olmadığı için `ReferenceError` oluşur. Etiketler değişken değildir; yalnızca `break` ve `continue` tarafından aynı satırda kullanılabilir.

### Son ek ++ ve --

`++` ve `--` operatörleri işlenenden sonra (son ek, **postfix**) ya da önce (önek, **prefix**) yazılabilir. Son ek biçimi kısıtlı bir üretimdir: işlenen ile operatör arasında satır sonu olamaz. Satır sonu varsa operatör, bir sonraki satırın **öneki** olarak okunur:

```js
let a = 1
let b = 1
a
++b
console.log(a, b) // → 1 2
// Motorun gördüğü: a;
//                  ++b;
```

Kısıt olmasaydı bu kod `a++; b;` şeklinde de okunabilirdi. Standart belirsizliği, son ek biçimini aynı satıra zorlayarak çözer.

### yield

Generator fonksiyonlarında `yield` ile üretilecek değer de aynı satırda başlamalıdır:

```js
function* uret() {
  yield
    42                 // → "yield;" ve ayrı bir "42;" deyimi
}
console.log(uret().next()) // → { value: undefined, done: false }
```

Generator'lar ilerleyen bölümlerde ayrıntılı anlatılacak; burada önemli olan, `yield`'in `return` ile aynı kurala uymasıdır.

### Ok fonksiyonu

Ok fonksiyonunun (**arrow function**, ES2015) parametre listesi ile `=>` arasında satır sonu olamaz. `=>` kısıtlı token olduğu için önüne `;` eklenir ve `=>` ile başlayan bir deyim olamayacağından hata oluşur:

```js
const topla = (a, b)
  => a + b
// SyntaxError: Unexpected token '=>'
```

`=>`'dan **sonra** satır sonu koymak ise serbesttir:

```js
const topla = (a, b) =>
  a + b                // ✓
```

### async

`async` (ES2017) ile `function` anahtar sözcüğü, metot adı ya da ok fonksiyonunun parametreleri arasında satır sonu olamaz. Satır sonu varsa `async`, `async` fonksiyonun parçası sayılmaz; sıradan bir tanımlayıcı (**identifier**) olarak tek başına bir ifade deyimi olur:

```js
async
function yukle() {}
// Motorun gördüğü: async;
//                  function yukle() {}
// ✗ ReferenceError: async is not defined
```

`async` ayrılmış bir sözcük değildir, bu yüzden tek başına bir ad olarak okunabilir ([Ayrılmış sözcükler](./reserved-words)). Bu adla bir değişken olmadığı için `ReferenceError` oluşur; olsaydı, kod hiçbir uyarı vermeden `yukle`'yi `async` olmayan sıradan bir fonksiyon olarak tanımlardı.

## Üstün koşul: boş deyim ve for başlığı

Standart, üç kuralın üzerinde bir **üstün koşul** (**overriding condition**) tanımlar: Eklenen noktalı virgül bir **boş deyim** (**empty statement**) olarak ayrıştırılacaksa ya da bir **`for` deyiminin başlığındaki iki noktalı virgülden biri** olacaksa, noktalı virgül asla otomatik olarak eklenmez.

ASI'nin amacı yarım kalan bir deyimi bitirmektir; olmayan bir deyimi uydurmak değil. İki örnek, standardın kendi örnekleridir:

```js
if (a > b)
else c = d
// SyntaxError: Unexpected token 'else'
```

`if (a > b)` bir gövde bekler. `else`'ten önce `;` eklenseydi bu `;` gövde yerine geçen bir boş deyim olurdu; üstün koşul bunu yasaklar.

```js
for (a; b
)
// SyntaxError
```

Burada ikinci `;` eksiktir ve ASI onu eklemez. `for` başlığındaki noktalı virgüllerin yazılması her zaman sizin sorumluluğunuzdadır ([Noktalı virgül](./semicolon#for-basligindaki-noktali-virguller) sayfasına bakın).

## ASI'nin devreye girmediği yerler

En çok hata, ASI'nin noktalı virgül **eklemediği** yerlerde yapılır. Bir satır, önceki satırın devamı olarak geçerli biçimde okunabiliyorsa hata yoktur, dolayısıyla ASI de yoktur. ECMA-262 bu durumu ayrıca not eder: bir satır ifadeyle bitiyor ve sonraki satır aşağıdaki işaretlerden biriyle başlıyorsa, önceki satırın sonuna noktalı virgül konması **gerekir**.

<AsiLineJoinDiagram />

### ( ile başlayan satır

Parantez, önceki satırdaki değeri bir **fonksiyon çağrısına** dönüştürür. En klasik örnek, noktalı virgülsüz bir satırdan sonra gelen hemen çağrılan fonksiyon ifadesidir (**IIFE**, Immediately Invoked Function Expression):

```js
const mesaj = 'Merhaba'
(function () {
  console.log('çalıştım')
})()
// ✗ TypeError: "Merhaba" is not a function
// Motorun gördüğü: const mesaj = 'Merhaba'(function () { ... })()
```

### [ ile başlayan satır

Köşeli parantez, önceki satırdaki değerde bir **özellik erişimine** dönüşür. İçerideki virgül de virgül operatörü olarak okunur:

```js
const renkler = ['kırmızı', 'mavi']
const ilk = renkler[0]
['yeşil', 'sarı'].forEach((r) => console.log(r))
// ✗ TypeError: Cannot read properties of undefined (reading 'forEach')
// Motorun gördüğü: const ilk = renkler[0]['yeşil', 'sarı'].forEach(...)
//                  → 'kırmızı'['sarı'] → undefined → undefined.forEach
```

### ` ile başlayan satır

Şablon değişmezi (**template literal**, ES2015) bir değerin hemen arkasına gelirse, o değeri **etiket fonksiyonu** (**tag function**) olarak çağıran bir **etiketli şablona** (**tagged template**) dönüşür:

```js
const ad = 'Ada'
`Merhaba`.length
// ✗ TypeError: "Ada" is not a function
// Motorun gördüğü: const ad = 'Ada'`Merhaba`.length
```

### + ve - ile başlayan satır

Önek `+` ve `-` (sayıya çevirme ve işaret değiştirme) satır başında yer alırsa, önceki satırla birleşerek **toplama** ya da **çıkarmaya** dönüşür:

```js
const a = 10
const b = a
-5
console.log(b) // → 5 (beklenen: 10)
// Motorun gördüğü: const b = a - 5
```

Bu durumun `++` ve `--` ile farkına dikkat edin: satır başındaki `++b` önceki satırdan **ayrılır** (son ek `++` kısıtlı üretimdir), ama satır başındaki `-5` önceki satıra **bağlanır**.

### / ile başlayan satır

Satır başındaki düzenli ifade değişmezi (**regular expression literal**), önceki satırla birleşince **bölme** operatörüne dönüşür. Standarttaki örneğin bir benzeri:

```js
const metin = 'bir ara bak'
let sonuc = metin
/ara/g.exec(metin)
// Motorun gördüğü: let sonuc = metin / ara / g.exec(metin)
// ✗ ReferenceError: ara is not defined
```

### Bu kural işinize de yarar

Aynı kural, uzun ifadeleri satırlara bölmeyi mümkün kılar. Bir satır `.`, `?.`, ikili bir operatör (`+`, `*`, `&&`, `??` …), `?` ya da `:` ile başlıyorsa önceki satırın devamıdır:

```js
const sonuc = [3, 1, 2]
  .sort()
  .map((n) => n * 10)
console.log(sonuc) // → [10, 20, 30]

const gorunenAd = kullanici.takmaAd
  ?? kullanici.ad
  ?? 'Misafir'
```

Zincirleme metot çağrıları (**method chaining**) bu sayede satırlara bölünebilir. Yani tehlike ile kolaylık aynı kuraldan doğar: **satır sonu, tek başına bir deyim sınırı değildir.**

## Sınıf alanları {#sinif-alanlari}

ES2022 ile gelen sınıf alanları (**class fields**) dilbilgisinde `;` ile biter ve noktalı virgülsüz yazıldıklarında ASI ile tamamlanır. Alanın değeri bir ifade olduğu için, sonraki satırın başındaki işaret bu ifadeye bağlanabilir. Sınıf gövdesinde iki işaret özellikle tehlikelidir: hesaplanan özellik adları (**computed property names**) için kullanılan `[` ve generator metotları başlatan `*`.

```js
class Ornek {
  ad = 'x'
  ['anahtar'] = 1
}
new Ornek()
// ✗ TypeError: Cannot create property 'anahtar' on string 'x'
// Motorun gördüğü: ad = 'x'['anahtar'] = 1
```

Bu kod sözdizimi açısından geçerli olduğu için hata ancak bir nesne oluşturulurken, çalışma anında ortaya çıkar. Sınıf gövdesi her zaman katı modda çalıştığından ilkel bir değere özellik atamak `TypeError` verir.

```js
class Liste {
  ogeler = []
  *[Symbol.iterator]() {
    yield* this.ogeler
  }
}
// SyntaxError: Unexpected token '{'
// Motorun gördüğü: ogeler = [] * [Symbol.iterator]() { ...
```

::: tip Sınıf alanlarında noktalı virgül
Noktalı virgülsüz tarzda yazıyorsanız, `[` ya da `*` ile başlayan bir sınıf öğesinden önceki alanı `;` ile bitirin. Prettier `semi: false` ayarında bile bu durumda alanın sonuna `;` ekler.
:::

## Yorumların ASI'ye etkisi

Yorumlar motor için boşluk sayılır, ama satır sonu içerip içermemeleri ASI açısından önemlidir:

- **Tek satırlık yorum** (`//`) satır sonunda biter; satır sonunun kendisi yerinde kaldığı için ASI'yi etkilemez.
- **Çok satırlı yorum** (`/* */`) **içinde en az bir satır sonu varsa**, standarda göre bütün yorum, sözdizimi ayrıştırması açısından bir satır sonu sayılır.

```js
function f() {
  return /* açıklama
  */ 42
}
console.log(f()) // → undefined (yorum bir satır sonu sayıldı)

function g() {
  return /* tek satırda kalan yorum */ 42
}
console.log(g()) // → 42
```

Ayrıntılar: [Çok satırlı yorumlar (Multi-line Comments)](./multi-line-comments).

## Savunmacı noktalı virgül

Noktalı virgülsüz yazılan kodda, `(`, `[` ya da `` ` `` ile başlayan bir satırın başına `;` konur. Bu `;`, önceki deyim hangi tarzda yazılmış olursa olsun onu kesin olarak bitirir; önceki deyim zaten bitmişse bir boş deyim olarak zararsızdır.

```js
const ad = 'Ada'
;[ad, 'Grace'].forEach((k) => console.log(k)) // → Ada, Grace
;(function () { console.log('IIFE') })()        // → IIFE
;`${ad}`.length
```

### Dosya birleştirme dönemi

Bu alışkanlığın kökü, betiklerin araçsız biçimde art arda eklendiği (**concatenation**) yıllara uzanır. Bir dosya noktalı virgülsüz bitiyor, sonraki dosya bir IIFE ile başlıyorsa, birleşik dosyada iki deyim tek bir çağrıya dönüşüyordu:

```js
// a.js
const surum = 1

// b.js
(function () { /* eklenti */ })()

// a.js + b.js → const surum = 1(function () { ... })()
// ✗ TypeError: 1 is not a function
```

Bu yüzden eski kütüphanelerin çoğu `;(function ($) { ... })(jQuery)` gibi bir `;` ile başlar. Bugünkü paketleyiciler (**bundler**) modülleri ayrıştırıp ayrı kapsamlara yerleştirdiği için bu sorun büyük ölçüde ortadan kalktı; ama elle birleştirilen ya da HTML içine yapıştırılan kodlarda hala karşınıza çıkabilir.

### Yardımcı araçlar

| Araç | Ne yapar? |
| --- | --- |
| Prettier | Varsayılan olarak (`semi: true`) her deyimin sonuna `;` koyar. `semi: false` ayarında yalnızca gerekli yerlere, yani tehlikeli satır başlarının önüne `;` ekler. |
| ESLint `no-unexpected-multiline` | İki satırın beklenmedik biçimde tek ifadeye birleştiği durumları (`(`, `[`, `` ` `` ve `/` ile başlayan satırlar) hata olarak bildirir. ESLint'in önerilen (**recommended**) kural setindedir. |
| TypeScript | Bir metni fonksiyon gibi çağırmak gibi birçok birleşme hatasını tip denetimiyle yakalar. |

## Örneklerle bütün kurallar

| Yazdığınız | Motorun gördüğü | Uygulanan kural |
| --- | --- | --- |
| `a = 1` ⏎ `b = 2` | `a = 1; b = 2;` | Kural 1 (satır sonu) + Kural 2 |
| `{ x() }` | `{ x(); }` | Kural 1 (`}`) |
| `do i++; while (i < 3) f()` | `do i++; while (i < 3); f();` | Kural 1 (`do...while`) |
| `{ 1 2 } 3` | — | `SyntaxError`: hiçbir koşul sağlanmaz |
| `return` ⏎ `a + b` | `return; a + b;` | Kural 3 (`return`) |
| `a = b` ⏎ `++c` | `a = b; ++c;` | Kural 3 (son ek `++`) |
| `throw` ⏎ `new Error()` | — | `SyntaxError`: `throw;` geçersiz |
| `if (a > b)` ⏎ `else c = d` | — | `SyntaxError`: üstün koşul (boş deyim) |
| `for (a; b` ⏎ `)` | — | `SyntaxError`: üstün koşul (`for` başlığı) |
| `a = b + c` ⏎ `(d + e).yaz()` | `a = b + c(d + e).yaz();` | ASI yok: `(` önceki satıra bağlanır |
| `a = b` ⏎ `/hi/g.exec(c)` | `a = b / hi / g.exec(c);` | ASI yok: `/` bölme olur |

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Otomatik noktalı virgül ekleme | Automatic Semicolon Insertion (ASI) | Ayrıştırıcının eksik `;`'yi belirli kurallarla token akışına eklemesi. |
| Hatalı token | Offending token | Dilbilgisinin hiçbir kuralına uymayan, ASI'yi tetikleyebilen token. |
| Satır sonu | Line terminator | LF, CR, LS, PS ve CR LF; ASI kararlarının temel girdisi. |
| Kısıtlı üretim | Restricted production | İçinde `[no LineTerminator here]` işareti bulunan dilbilgisi kuralı. |
| Kısıtlı token | Restricted token | Kısıtlı üretimde satır sonunun yasak olduğu noktadan sonra gelen ilk token. |
| Üstün koşul | Overriding condition | Boş deyim ya da `for` başlığı noktalı virgülü olacaksa ASI'yi engelleyen koşul. |
| Boş deyim | Empty statement | Tek başına `;`. |
| Son ek / önek operatör | Postfix / prefix operator | İşlenenden sonra (`a++`) ya da önce (`++a`) yazılan operatör. |
| Hemen çağrılan fonksiyon ifadesi | Immediately Invoked Function Expression (IIFE) | Tanımlandığı yerde çağrılan fonksiyon ifadesi: `(function () {})()`. |
| Etiketli şablon | Tagged template | Bir fonksiyonun ardından yazılan şablon değişmezi; fonksiyonu çağırır. |
| Sınıf alanı | Class field | Sınıf gövdesinde `ad = deger` biçiminde tanımlanan özellik (ES2022). |
| Savunmacı noktalı virgül | Defensive semicolon | Satır başına konup önceki deyimi kesin olarak bitiren `;`. |
| Dosya birleştirme | Concatenation | Betik dosyalarını art arda ekleyerek tek dosya yapma. |

## Özet

::: tip Özet
- ASI, ayrıştırma sırasında token akışına eksik noktalı virgülü ekler; kaynak dosyayı değiştirmez, çalışma anında bir maliyeti yoktur, katı modda da aynı çalışır.
- **Kural 1:** Dilbilgisine uymayan bir token'ın önüne, ancak önünde satır sonu varsa, token `}` ise ya da `do...while`'ın `)`'sinden sonra geliyorsa `;` eklenir. Hiçbiri yoksa `SyntaxError` oluşur.
- **Kural 2:** Girdi bittiğinde program eksikse sona `;` eklenir.
- **Kural 3:** Kısıtlı üretimlerde (`return`, `throw`, `break`, `continue`, `yield`, son ek `++`/`--`, `=>`, `async`) satır sonu tek başına `;` ekletir. `return` ⏎ `{ ... }` sessizce `undefined` döndürür.
- **Üstün koşul:** Eklenecek `;` boş deyim ya da `for` başlığının parçası olacaksa ekleme yapılmaz.
- Satır `(`, `[`, `` ` ``, `+`, `-` ya da `/` ile başlıyorsa ASI çalışmaz; satır önceki satıra bağlanır. Noktalı virgülsüz tarzda bu satırların başına savunmacı `;` koyun.
- Sınıf alanlarından sonra `[` ya da `*` ile başlayan satırlar, ve satır sonu içeren `/* */` yorumları da ASI'yi etkiler.
- Prettier, ESLint `no-unexpected-multiline` ve TypeScript bu hataların çoğunu sizin yerinize yakalar.
:::

## Kaynaklar

- [ECMA-262: Automatic Semicolon Insertion](https://tc39.es/ecma262/#sec-automatic-semicolon-insertion)
- [ECMA-262: Rules of Automatic Semicolon Insertion](https://tc39.es/ecma262/#sec-rules-of-automatic-semicolon-insertion)
- [MDN: Lexical grammar, Automatic semicolon insertion](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Lexical_grammar#automatic_semicolon_insertion)
- [MDN: return](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/return)
- [MDN: Arrow function expressions](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/Arrow_functions)
- [MDN: Template literals](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Template_literals)
- [javascript.info: Code structure](https://javascript.info/structure)
