---
title: Noktalı virgül (Semicolon)
description: Noktalı virgülün deyim sonlandırıcı rolü, hangi deyimlerin noktalı virgülle bitip hangilerinin bitmediği, boş deyim, for başlığındaki noktalı virgüller, sınıf alanları, yanlış yerde noktalı virgül ve iki yazım tarzı.
---

# Noktalı virgül (Semicolon)

**Noktalı virgül** (**semicolon**, `;`), JavaScript'te bir deyimin (**statement**) bittiğini gösteren noktalama işaretidir. Türkçede nokta bir cümleyi nasıl bitiriyorsa, `;` de bir deyimi bitirir ve motora "sıradaki token yeni bir deyime aittir" der. Ancak her deyim `;` ile bitmez ve `;` her yerde sonlandırıcı değildir: `for` başlığında ayırıcıdır, tek başına yazıldığında ise kendisi bir deyimdir.

::: info Bu konuda
- Noktalı virgülün deyim sonlandırıcı (**statement terminator**) rolü ve standarttaki karşılığı
- Hangi deyimler `;` ile biter, hangileri bitmez; kapanış süslü parantezinin rolü
- Aynı satırda birden çok deyim yazmak
- Boş deyim (**empty statement**): kullanım yerleri ve tuzakları
- `for` başlığındaki iki noktalı virgül
- Sınıf alanlarında (**class fields**) noktalı virgül; nesne değişmezinde neden virgül kullanıldığı
- Yanlış yerde noktalı virgül ve aldığı hata mesajları
- Motorun noktalı virgülü nasıl gördüğü
- İki yazım tarzı: her zaman yazmak ya da otomatik eklemeye (ASI) bırakmak
:::

## Noktalı virgül ne işe yarar?

Bir JavaScript programı, art arda dizilmiş deyimlerden oluşur. Motorun kaynak metni doğru parçalara ayırabilmesi için bir deyimin nerede bitip sonrakinin nerede başladığını bilmesi gerekir. Noktalı virgül bu sınırı açıkça işaretler.

<SemicolonTerminatorDiagram />

```js
let toplam = 0; toplam += 5; console.log(toplam); // → 5
```

Bu satırda üç ayrı deyim vardır: bir bildirim (**declaration**) ve iki ifade deyimi (**expression statement**). Satır sonu, boşluk ya da girinti bu deyimleri ayırmaz; ayıran şey noktalı virgüllerdir. Aynı kod alt alta da yazılabilir; motor için iki yazım aynıdır:

```js
let toplam = 0;
toplam += 5;
console.log(toplam); // → 5
```

### Standartta noktalı virgül

ECMA-262, dilin dilbilgisini (**grammar**) üretim (**production**) adı verilen kurallarla tanımlar. Noktalı virgülle biten deyimlerin kuralında `;` açıkça yazılıdır:

```text
VariableStatement   : var VariableDeclarationList ;
LexicalDeclaration  : LetOrConst BindingList ;
ExpressionStatement : Expression ;
ReturnStatement     : return ;
                      return Expression ;
ThrowStatement      : throw Expression ;
DebuggerStatement   : debugger ;
EmptyStatement      : ;
```

(Kurallar sadeleştirilmiştir; standarttaki asıl hallerinde `[Yield, Await]` gibi parametreler ve ek kısıtlar bulunur.)

Yani dilbilgisine göre bu deyimlerin sonunda `;` **zorunludur**. Peki noktalı virgülsüz yazılan kod neden çalışıyor? Çünkü standart, belirli durumlarda eksik noktalı virgülü ayrıştırıcının (**parser**) kendisinin eklemesini öngörür. Bu mekanizmaya **otomatik noktalı virgül ekleme** (**Automatic Semicolon Insertion**, ASI) denir. ASI'nin hangi kurallarla çalıştığını ve nerede sizi yanılttığını [Otomatik noktalı virgül ekleme (ASI)](./asi) sayfası ayrıntılı anlatır. Bu sayfada bilmeniz gereken tek şey şudur: ASI "satır sonu gördüğü her yere `;` koyar" **değildir**; yalnızca kod başka türlü ayrıştırılamadığında devreye girer.

```js
let a = 1
let b = 2        // ✓ satır sonu + ayrıştırma hatası → ASI araya ; ekler
console.log(a + b) // → 3
```

::: tip Noktalı virgül cümle noktasından farklıdır
Türkçede noktayı unutursanız okur cümlenin bittiğini yine anlar. JavaScript'te ise motor, noktalı virgülü yalnızca "kural dışı" bir durumla karşılaştığında kendisi tamamlar. Sonraki satır önceki satırın devamı gibi okunabiliyorsa, iki satırı tek deyim sayar. Bu yüzden noktalı virgülü yazmasanız bile nereye gerektiğini bilmeniz gerekir.
:::

## Hangi deyimler noktalı virgülle biter?

Kural kısaca şudur: **bir iş yapıp biten basit deyimler** `;` ile biter; **gövdesi blokla biten bileşik deyimler** (**compound statements**) ve **fonksiyon ile sınıf bildirimleri** `;` istemez, çünkü kapanış süslü parantezi `}` sınırı zaten belirler.

### Noktalı virgülle bitenler

| Deyim | Örnek | Not |
| --- | --- | --- |
| `var` bildirimi | `var sayac = 0;` | |
| `let` / `const` bildirimi | `const pi = 3.14;` | Değer bir fonksiyon ya da nesne olsa da `;` bildirime aittir. |
| İfade deyimi | `sayac++;` · `selamla();` · `x = 5;` | Bir ifadenin deyim olarak kullanılması. |
| `return` | `return sonuc;` | |
| `break` / `continue` | `break;` · `continue dis;` | Etiketli (**labeled**) biçimleri de dahil. |
| `throw` | `throw new Error('hata');` | |
| `do...while` | `do { i++ } while (i < 3);` | Sondaki `;` için ASI'de özel bir kural vardır. |
| `debugger` | `debugger;` | Geliştirici araçları açıksa yürütmeyi durdurur. |
| `import` / `export` (çoğu biçim) | `import { a } from './a.js';` · `export { a };` · `export default 42;` | Modüllerde. |
| Sınıf alanı (ES2022) | `deger = 0;` | Sınıf gövdesinde, aşağıda ayrıca anlatılıyor. |
| Boş deyim | `;` | Noktalı virgülün kendisi bir deyimdir. |

### Noktalı virgülle bitmeyenler

| Yapı | Örnek | Neden? |
| --- | --- | --- |
| Blok (**block**) | `{ a(); b(); }` | `}` bloğu kapatır. Ayrıntı: [Kod blokları](./code-blocks). |
| `if` / `else` | `if (x) { … } else { … }` | Gövde ne ise deyim onunla biter. |
| `for`, `for...in`, `for...of`, `while` | `for (const x of liste) { … }` | Aynı şekilde gövdeyle biter. |
| `switch` | `switch (x) { case 1: … }` | Kendi süslü parantezleri vardır. |
| `try` / `catch` / `finally` | `try { … } catch { … }` | Gövdeleri her zaman bloktur. |
| Fonksiyon bildirimi | `function topla(a, b) { … }` | Bildirim `}` ile biter. Generator ve `async` biçimleri de dahil. |
| Sınıf bildirimi | `class Nokta { … }` | |
| Sınıf metodu | `artir() { … }` | Sınıf gövdesinin içinde. |
| `export` + bildirim | `export function f() { … }` · `export default class { … }` | İçindeki bildirim gibi biter. |

### Kapanış süslü parantezi her zaman yeterli değildir

En çok karıştırılan durum budur: `}` ile biten her satır `;` istemez diye bir kural yoktur. Belirleyici olan, o `}`'nin bir **deyimi** mi yoksa bir **ifadenin parçasını** mı kapattığıdır.

```js
function selamla() {
  return 'Merhaba';
}                           // fonksiyon BİLDİRİMİ: ; gerekmez

const selamla2 = function () {
  return 'Merhaba';
};                          // const bildirimi: } fonksiyon İFADESİNİ kapatır, ; bildirimi kapatır

const ayar = { tema: 'koyu' };             // nesne değişmezi bir ifadedir: ; bildirime aittir
const kare = (x) => { return x * x; };     // ok fonksiyonu da bir ifadedir

[1, 2, 3].forEach((n) => {
  console.log(n);
});                         // ; çağrı ifadesini (ifade deyimini) bitirir
```

Gövdesi tek bir deyim olan `if` ya da `for` yazdığınızda, sondaki `;` bileşik deyime değil, içerideki basit deyime aittir:

```js
if (sayac > 10) sayac = 0;   // ; "sayac = 0" ifade deyimini bitirir
for (const n of [1, 2]) console.log(n); // ; console.log(...) deyimini bitirir
```

::: info Neden bloktan sonra noktalı virgül gerekmez?
Dilbilgisinde blok `{ StatementList }` biçiminde tanımlanır; sonunda `;` yoktur. Kapanış süslü parantezi bloğun nerede bittiğini zaten kesin olarak gösterdiği için ek bir işarete ihtiyaç yoktur. Fonksiyon bildiriminin gövdesi ve sınıf gövdesi için de aynı şey geçerlidir.
:::

### Fazladan noktalı virgül

Bir bloktan ya da fonksiyon bildiriminden sonra yazılan fazladan `;` hata değildir; motor onu ayrı bir **boş deyim** olarak okur ve hiçbir şey yapmaz:

```js
function f() {
  return 1;
};          // ✓ geçerli: fonksiyon bildirimi + boş deyim

if (true) {
  console.log('evet');
};          // ✓ geçerli: if deyimi + boş deyim
```

Zararsız görünen bu alışkanlık bir yerde gerçek hataya dönüşür: `if` bloğu ile `else` arasında.

::: warning `if { … };` ile `else` arasına noktalı virgül koymak
```js
if (puan >= 50) {
  console.log('geçti');
}; else {               // SyntaxError: Unexpected token 'else'
  console.log('kaldı');
}
```
`;` boş bir deyim olarak `if` deyimini sonlandırır. Ardından gelen `else`, ona bağlanabileceği bir `if` bulamaz. Çözüm: `}` ile `else` arasına hiçbir şey yazmayın.
:::

::: info Hata mesajları hakkında
Bu sayfadaki hata mesajları V8'e (Chrome, Edge, Node.js) aittir. Firefox (SpiderMonkey) ve Safari (JavaScriptCore) aynı hatayı farklı sözcüklerle bildirir; hatanın türü (`SyntaxError`, `TypeError`) ise standart tarafından belirlendiği için aynıdır.
:::

## Aynı satırda birden çok deyim

ASI'nin noktalı virgül ekleyebilmesi için çoğu durumda iki deyim arasında **satır sonu** (**line terminator**) bulunmalıdır. Bu yüzden aynı satıra yazılan deyimleri noktalı virgülle ayırmak zorunludur:

```js
let a = 1; let b = 2; console.log(a + b); // ✓ → 3

const x = 1 const y = 2                    // SyntaxError: Unexpected token 'const'
console.log('a') console.log('b')          // SyntaxError: Unexpected identifier 'console'
```

Motor `1`'den sonra gelen `const`'u bir önceki bildirimin devamı olarak yerleştirmeye çalışır, beceremez ve aynı satırda olduğu için noktalı virgül de ekleyemez. Sonuç, kod hiç çalışmadan alınan bir `SyntaxError`'dır.

Tek istisna kapanış süslü parantezidir: `}`'den önce satır sonu olmasa da noktalı virgül eklenir.

```js
function bir() { return 1 } // ✓ "return 1" ile "}" arasına ; eklenir
```

::: tip Okunabilirlik için bir satıra bir deyim
Aynı satırda birden çok deyim yazmak geçerlidir ama okumayı, hata ayıklamayı ve sürüm kontrolündeki farkları (**diff**) zorlaştırır. Kesme noktası (**breakpoint**) koymak ve hata mesajındaki satır numarasını yorumlamak da güçleşir. Birden çok deyimi aynı satıra yazmayı küçültülmüş (**minified**) koda bırakın.
:::

## Boş deyim (Empty statement)

Tek başına yazılmış noktalı virgül, ECMA-262'de **boş deyim** (**empty statement**) olarak tanımlanır: `EmptyStatement : ;`. Hiçbir iş yapmaz, değer üretmez. Dilbilgisinin bir deyim beklediği ama sizin hiçbir şey yaptırmak istemediğiniz yerlerde kullanılır.

```js
;          // geçerli bir program: tek bir boş deyim
;;;        // üç boş deyim
```

### Nerede işe yarar?

**1. Bütün işi başlığında yapılan döngüler.** Döngünün gövdesine ihtiyaç yoksa gövde olarak boş deyim yazılabilir:

```js
const sayilar = [4, 8, 15, 16, 23];
let i;
for (i = 0; sayilar[i] !== 15; i++);   // gövde: boş deyim
console.log(i); // → 2
```

**2. Savunmacı noktalı virgül (defensive semicolon).** Noktalı virgülsüz yazılan kodda, `(`, `[` ya da `` ` `` ile başlayan bir satırın önceki satıra yapışmasını önlemek için satırın başına `;` konur:

```js
const ad = 'Ada'
;[1, 2, 3].forEach((n) => console.log(n)) // ; önceki deyimi kesin olarak bitirir
```

Önceki deyim zaten noktalı virgülle bitmişse bu `;` bir boş deyimdir; bitmemişse onu sonlandırır. Her iki durumda da sonuç doğrudur. Neden gerektiği [ASI sayfasında](./asi) anlatılır.

### Boş deyim tuzakları

Boş deyim, yanlışlıkla yazıldığında da geçerli olduğu için motor sizi uyarmaz. Kod sessizce yanlış çalışır.

::: warning `if (...)` satırının sonuna noktalı virgül koymak
```js
const bakiye = 0;
if (bakiye > 100); {
  console.log('Ödeme onaylandı'); // ✗ koşul ne olursa olsun çalışır
}
```
`if`'in gövdesi, parantezden hemen sonraki `;`, yani boş deyimdir. Alttaki blok `if`'e bağlı değildir; ayrı bir deyim olarak her zaman çalışır.
:::

::: warning `for` ve `while` satırının sonuna noktalı virgül koymak
```js
for (let i = 0; i < 3; i++); {
  console.log(i); // ✗ ReferenceError: i is not defined
}

let n = 0;
while (n < 3); {  // ✗ sonsuz döngü: gövde boş deyim, n hiç artmaz
  n++;
}
```
İlk örnekte döngü boş gövdeyle üç kez döner; blok döngüden sonra bir kez çalışır. `let i` yalnızca döngünün kapsamında olduğu için blok `i`'yi bulamaz. İkinci örnekte koşul hep `true` kalır ve program kilitlenir.
:::

::: tip Bilerek boş gövde yazıyorsanız bunu belli edin
Boş deyim yerine boş bir blok ve açıklayıcı bir yorum, niyetinizi okura gösterir:
```js
for (i = 0; sayilar[i] !== 15; i++) {
  // aranan öğe bulunana kadar ilerle; iş başlıkta yapılıyor
}
```
ESLint'in `no-empty` kuralı boş blokları, `no-extra-semi` kuralı gereksiz noktalı virgülleri işaretler (ESLint 8.53'ten itibaren biçimle ilgili kurallar kullanımdan kaldırılıp `@stylistic` eklentisine taşınmıştır).
:::

## for başlığındaki noktalı virgüller {#for-basligindaki-noktali-virguller}

`for` deyiminin başlığındaki iki noktalı virgül, şu ana kadar anlattığımız sonlandırıcı rolünden farklı bir iş görür: başlığı üç bölüme **ayırır**.

<SemicolonForHeaderDiagram />

```js
for (let i = 0; i < 3; i++) {
  console.log(i); // → 0, 1, 2
}
```

| Bölüm | Örnekte | Ne zaman çalışır? |
| --- | --- | --- |
| Başlatma (**initialization**) | `let i = 0` | Döngü başlamadan önce bir kez. |
| Koşul (**condition**) | `i < 3` | Her turdan önce; `false` olursa döngü biter. |
| Güncelleme (**update** / **afterthought**) | `i++` | Her turun gövdesinden sonra. |

Bu iki noktalı virgül hakkında bilmeniz gerekenler:

- **Her zaman ikisi de yazılır.** Bölümlerin hepsi boş bırakılabilir ama noktalı virgüller kalır. `for (;;)` hiç bitmeyen bir döngüdür; koşul boşsa `true` sayılır.
- **Bir bölümde birden çok iş yapılacaksa virgül kullanılır**, noktalı virgül değil:
  ```js
  for (let i = 0, j = 10; i < j; i++, j--) {
    // i ve j aynı anda ilerler
  }
  ```
- **ASI bu noktalı virgülleri asla eklemez.** Standart bunu özel olarak yasaklar; başlığı satırlara bölüp noktalı virgülleri atlarsanız `SyntaxError` alırsınız:
  ```js
  for (let i = 0
       i < 3
       i++) {}      // SyntaxError: Unexpected identifier 'i'
  ```
- **`for...of` ve `for...in` başlığında noktalı virgül yoktur:**
  ```js
  for (const renk of ['kırmızı', 'mavi']) console.log(renk); // ✓
  for (const renk; of ['kırmızı']) {}                       // SyntaxError
  ```

::: details Dilbilgisi açısından ilk noktalı virgül
ECMA-262'deki kurallardan biri `for ( LexicalDeclaration Expression ; Expression ) Statement` biçimindedir. Burada `LexicalDeclaration` (yani `let i = 0;`) kendi noktalı virgülünü içerir. Başka bir deyişle, `for (let i = 0; ...)` yazdığınızda ilk `;` teknik olarak `let` bildiriminin sonlandırıcısıdır. `var` ve ifade biçimlerinde ise iki noktalı virgül de doğrudan `for` kuralında yazılıdır. Sonuç sizin için aynıdır: başlıkta tam olarak iki noktalı virgül bulunur.
:::

## Sınıf gövdesinde noktalı virgül

Sınıf gövdesi (**class body**) kendine özgü kurallara sahiptir. Metotlar `}` ile biter ve `;` istemez. ES2022 ile gelen **sınıf alanları** (**class fields**) ise birer bildirime benzer ve dilbilgisinde `;` ile biter. Bu noktalı virgül de ASI ile tamamlanabilir.

```js
class Sayac {
  deger = 0;          // genel alan (public field): ; ile biter
  static adet = 0;    // statik alan
  #adim = 1;          // özel alan (private field)

  artir() {           // metot: ; gerekmez
    this.deger += this.#adim;
  }
}

const s = new Sayac();
s.artir();
console.log(s.deger); // → 1
```

Sınıf gövdesinde tek başına `;` yazmak da geçerlidir ve yok sayılır. Ama bu, nesne değişmezlerinde (**object literal**) geçerli değildir:

::: warning Nesne değişmezinde noktalı virgül kullanmak
```js
const kullanici = {
  ad: 'Ada';            // SyntaxError: Unexpected token ';'
  yas: 36
};
```
Nesne değişmezi bir deyim listesi değil, bir **ifadedir**; özellikleri birbirinden **virgül** ayırır: `{ ad: 'Ada', yas: 36 }`. Sınıf gövdesinde ise öğeler virgülle ayrılmaz; `class A { x = 1, y = 2 }` yazmak da `SyntaxError` verir.
:::

::: warning Noktalı virgülsüz alanların ardından `[` ya da `*`
Noktalı virgül koymadığınız bir alanın ardından gelen satır `[` (hesaplanan ad, **computed key**) ya da `*` (generator metot) ile başlıyorsa, iki satır birleşebilir. Bu durumun ayrıntısı [ASI sayfasında](./asi#sinif-alanlari) anlatılır.
:::

## Yanlış yerde noktalı virgül

Noktalı virgül **deyimleri** ayırır. İfadelerin içinde, yani bir değerin hesaplandığı yerde kullanılamaz. Aşağıdaki hatalar bu ayrımı bilmeyince ortaya çıkar:

```js
console.log(1; 2)          // SyntaxError: missing ) after argument list
const t = (1; 2)           // SyntaxError: Unexpected token ';'
const dizi = [1; 2; 3]     // SyntaxError: Unexpected token ';'
if (x > 0;) {}             // SyntaxError: Unexpected token ';'
```

İfade düzeyinde noktalı virgüle en çok benzeyen işaret **virgül operatörüdür** (**comma operator**): iki ifadeyi soldan sağa hesaplar ve sağdakinin değerini verir.

```js
const t = (1, 2); // ✓ virgül operatörü: t → 2
```

| İşaret | Düzey | Görevi |
| --- | --- | --- |
| `;` | Deyim | Bir deyimi sonlandırır; `for` başlığında bölümleri ayırır. |
| `,` | İfade | Argümanları, dizi öğelerini, nesne özelliklerini ayırır; virgül operatörü olarak ifadeleri sıralar. |

İfadeler ve deyimler arasındaki farkın tamamı [Deyim (Statement)](./statement) ve [İfade (Expression)](./expression) sayfalarında anlatılır.

## Motor noktalı virgülü nasıl görür?

[JavaScript Engine](../01-introduction/javascript-engine) sayfasında gördüğünüz gibi motor kaynak metni önce token'lara ayırır. `;`, bu aşamada bir **noktalama token'ı** (**punctuator**) olarak tanınır. Önündeki ya da arkasındaki boşlukların, yorumların bir önemi yoktur:

```js
let a = 1     ;        // ✓
let b = 2
;                      // ✓ noktalı virgül bir sonraki satırda da olabilir
```

Ayrıştırıcı token dizisini dilbilgisine göre işlerken `;` token'ını "bu deyim burada bitti" işareti olarak kullanır ve deyimi soyut sözdizimi ağacına (**AST**) ekler. Noktalı virgülün kendisi ağaçta ayrı bir düğüm olarak yer almaz; yalnızca boş deyim `EmptyStatement` adlı bir düğüm üretir.

```text
let a = 1; a++;              let a = 1
                             a++
       │                            │
       ▼                            ▼
Program                      Program
├─ VariableDeclaration       ├─ VariableDeclaration
└─ ExpressionStatement       └─ ExpressionStatement
```

Bunun önemli bir sonucu vardır: **elle yazılmış noktalı virgül ile ASI'nin eklediği noktalı virgül aynı ağacı üretir.** Aradaki fark çalışma anında değil, yalnızca ayrıştırma sırasındadır ve ölçülebilir bir performans farkı yaratmaz. Noktalı virgül kullanma kararı performansla değil, okunabilirlik ve hata riskiyle ilgilidir.

::: info Küçültücüler (minifier) ne yapar?
Terser, esbuild gibi küçültücüler kodu AST'ye çevirip yeniden yazar ve çıktıda deyimleri gerekli yerlerde `;` ile ayırır. Kaynakta noktalı virgül yazmamış olmanız küçültülmüş çıktıyı bozmaz; çünkü araç, motorla aynı kurallarla ayrıştırır. Sorun, eskiden dosyaların araçsız biçimde art arda eklendiği (**concatenation**) dönemde çıkıyordu; bunu [ASI sayfası](./asi) anlatıyor.
:::

## İki yazım tarzı

JavaScript topluluğunda noktalı virgül konusunda iki yerleşik tarz vardır. İkisi de standarda uygun, ikisi de yaygın olarak kullanılan geçerli JavaScript'tir.

**1. Her deyimin sonuna noktalı virgül yazmak.** Airbnb ve Google JavaScript stil kılavuzları bu tarzı ister. Prettier biçimlendiricisinin varsayılanı (`semi: true`) budur; TypeScript derleyicisinin ürettiği JavaScript de noktalı virgüllüdür.

```js
const ad = 'Ada';
const selam = `Merhaba ${ad}`;
console.log(selam);
```

**2. Noktalı virgülü yalnızca gerektiği yerde yazmak.** StandardJS stili ve Prettier'ın `semi: false` ayarı bu tarzı kullanır. Satır sonları ASI'ye bırakılır; yalnızca `(`, `[` ya da `` ` `` ile başlayan satırların başına savunmacı `;` konur.

```js
const ad = 'Ada'
const selam = `Merhaba ${ad}`
console.log(selam)
;[ad, selam].forEach((s) => console.log(s))
```

| | Her zaman yazmak | Gerektiğinde yazmak |
| --- | --- | --- |
| Açıklık | Deyim sınırı her zaman görünür. | Daha az işaret, daha sade görünüm. |
| Risk | Unutulan bir `;` çoğu zaman ASI ile kurtarılır; ama ASI tuzaklarını bilmek yine gerekir (ör. `return` sonrası satır sonu). | `(`, `[`, `` ` `` ile başlayan satırları bilmek ve önlemek gerekir. |
| Araç desteği | Prettier varsayılanı, birçok stil kılavuzu. | Prettier `semi: false`, StandardJS; ikisi de gerekli `;`'leri kendisi ekler. |

::: tip Hangisini seçmeli?
Takımınızın ya da projenizin seçtiği tarzı tutarlı biçimde uygulayın ve kararı bir biçimlendiriciye (**formatter**) bırakın. Prettier gibi bir araç, hangi tarzı seçerseniz seçin gereken noktalı virgülleri doğru yere koyar; `semi: false` ayarında bile tehlikeli satırların başına `;` ekler. ESLint'in çekirdekte kalan `no-unexpected-multiline` kuralı da iki satırın beklenmedik biçimde birleştiği durumları yakalar.

```json
{
  "semi": false
}
```
:::

::: warning Noktalı virgül yazmak ASI'yi kapatmaz
Her deyimi noktalı virgülle bitirmek, ASI'nin **kısıtlı üretimlerdeki** davranışını değiştirmez. `return` ile döndürülecek değer arasına satır sonu koyarsanız, noktalı virgüllü tarzda da fonksiyon `undefined` döndürür:
```js
function ayar() {
  return          // ← ASI buraya ; ekler
    { tema: 'koyu' };
}
console.log(ayar()); // → undefined
```
Bu kuralların tamamı [ASI sayfasındadır](./asi).
:::

## Yaygın hatalar

| Kod | Sonuç | Neden |
| --- | --- | --- |
| `const x = 1 const y = 2` | `SyntaxError: Unexpected token 'const'` | Aynı satırdaki iki deyim arasında `;` yok; ASI satır sonu olmadan eklemez. |
| `if (x); { … }` | Blok her zaman çalışır | `;` `if`'in gövdesi olan boş deyimdir. |
| `for (...); { … }` | Blok döngüden sonra bir kez çalışır | Döngünün gövdesi boş deyimdir. |
| `} ; else {` | `SyntaxError: Unexpected token 'else'` | `;` `if`'i kapatır, `else` sahipsiz kalır. |
| `{ ad: 'Ada'; yas: 36 }` | `SyntaxError: Unexpected token ';'` | Nesne değişmezinde ayırıcı virgüldür. |
| `for (let i = 0 i < 3 i++)` | `SyntaxError` | `for` başlığındaki `;` zorunludur, ASI eklemez. |
| `f(1; 2)` | `SyntaxError: missing ) after argument list` | Argümanlar virgülle ayrılır. |

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Noktalı virgül | Semicolon | Deyimleri sonlandıran `;` işareti. |
| Deyim sonlandırıcı | Statement terminator | Bir deyimin bittiğini gösteren işaret. |
| Deyim | Statement | Bir iş yaptıran tam komut. |
| İfade deyimi | Expression statement | Bir ifadenin tek başına deyim olarak kullanılması (`selamla();`). |
| Bileşik deyim | Compound statement | İçinde başka deyimler barındıran deyim (`if`, `for`, blok). |
| Boş deyim | Empty statement | Tek başına `;`; hiçbir şey yapmaz. |
| Savunmacı noktalı virgül | Defensive semicolon | Satır başına konan ve önceki deyimi kesin olarak bitiren `;`. |
| Satır sonu | Line terminator | LF, CR, LS, PS karakterleri ve CR LF dizisi. |
| Noktalama token'ı | Punctuator | `;`, `,`, `{`, `(` gibi işaretlerin token türü. |
| Sınıf alanı | Class field | Sınıf gövdesinde `ad = deger;` biçiminde tanımlanan özellik (ES2022). |
| Virgül operatörü | Comma operator | İfadeleri sırayla hesaplayıp sonuncunun değerini veren `,`. |
| Otomatik noktalı virgül ekleme | Automatic Semicolon Insertion (ASI) | Ayrıştırıcının eksik `;`'yi belirli kurallarla kendisinin eklemesi. |
| Biçimlendirici | Formatter | Kodu belirli bir tarza göre yeniden yazan araç (Prettier). |

## Özet

::: tip Özet
- Noktalı virgül bir deyimin bittiğini gösterir; dilbilgisinde basit deyimlerin (bildirimler, ifade deyimleri, `return`, `break`, `continue`, `throw`, `do...while`, `debugger`, `import`/`export`, sınıf alanları) sonunda yazılıdır.
- Bloklar, blok gövdeli bileşik deyimler (`if`, `for`, `while`, `switch`, `try`) ve fonksiyon/sınıf bildirimleri `}` ile biter, `;` istemez. `}` bir ifadeyi (fonksiyon ifadesi, nesne değişmezi) kapatıyorsa deyim yine `;` ister.
- Aynı satırdaki deyimler arasında `;` zorunludur; ASI çoğu durumda satır sonu olmadan ekleme yapmaz.
- Tek başına `;` boş deyimdir. `if (...);`, `for (...);` ve `while (...);` yazımları sessiz hatalara yol açar.
- `for` başlığındaki iki `;` ayırıcıdır, her zaman yazılır ve ASI tarafından eklenmez. `for...of` / `for...in` başlığında `;` yoktur.
- Nesne değişmezinde ayırıcı virgüldür; sınıf alanları ise `;` ile biter.
- Yazılan ve ASI'nin eklediği noktalı virgül aynı AST'yi üretir; tarz seçimi performansı değil, okunabilirliği ve hata riskini etkiler. Bir tarz seçin ve biçimlendiriciye bırakın.
:::

## Kaynaklar

- [MDN: Lexical grammar, Automatic semicolon insertion](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Lexical_grammar#automatic_semicolon_insertion)
- [MDN: Empty statement](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/Empty)
- [MDN: for](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/for)
- [MDN: Public class fields](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Classes/Public_class_fields)
- [ECMA-262: ECMAScript Language: Statements and Declarations](https://tc39.es/ecma262/#sec-ecmascript-language-statements-and-declarations)
- [ECMA-262: Empty Statement](https://tc39.es/ecma262/#sec-empty-statement)
- [ECMA-262: The for Statement](https://tc39.es/ecma262/#sec-for-statement)
- [ECMA-262: Automatic Semicolon Insertion](https://tc39.es/ecma262/#sec-automatic-semicolon-insertion)
- [javascript.info: Code structure](https://javascript.info/structure)
