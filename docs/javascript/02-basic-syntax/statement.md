---
title: Deyim (Statement)
description: Deyimin tanımı, ECMA-262'deki deyim türleri (ifade deyimi, bildirimler, blok, boş deyim, if, switch, döngüler, atlama deyimleri, try, etiketli deyim, debugger), deyimlerin yukarıdan aşağı çalışması, bir satırda birden çok deyim, birden çok satıra yayılan deyimler ve deyim sonlandırma.
---

# Deyim (Statement)

**Deyim** (**statement**), motora bir iş yaptıran tam bir komuttur: bir değişken oluştur, bir koşulu sına, bir döngüyü döndür, bir fonksiyondan çık. Doğal dildeki cümleye benzer; bir JavaScript programı, yukarıdan aşağı dizilmiş deyimlerden oluşur. Bu sayfada deyimin ne olduğunu, standardın tanımladığı deyim türlerini ve motorun deyimleri hangi sırayla, nasıl ayırarak okuduğunu göreceksiniz.

::: info Bu konuda
- Deyimin tanımı ve ifadeden (**expression**) farkı
- ECMA-262'deki bütün deyim türleri, her biri için kısa bir örnek
- Deyimlerin yukarıdan aşağı çalışması ve bu sırayı değiştiren deyimler
- Tek deyim beklenen yerler ve süslü parantezsiz `if` tuzağı
- Bir satırda birden çok deyim, birden çok satıra yayılan bir deyim
- Deyimlerin nasıl sonlandırıldığı
- Tamamlanma değeri (**completion value**): konsol neden `undefined` yazar?
:::

## Deyim nedir?

Bir deyim, kendi başına anlamlı olan, motorun "yap" diye anladığı en küçük tam birimdir:

```js
let fiyat = 120                    // bir değişken oluştur ve ilk değerini ver
if (fiyat > 100) {                 // bir koşulu sına
  fiyat = fiyat * 0.9              // değeri değiştir
}
console.log(fiyat)                 // bir fonksiyonu çağır → 108
```

Bu kodda üç üst düzey parça vardır: bir `let` bildirimi, bir `if` deyimi ve bir fonksiyon çağrısı deyimi; `if`'in içinde de ayrıca bir atama deyimi bulunur. Deyimler iç içe geçebilir: `if` deyimi, gövdesinde başka deyimler taşır.

### Deyim ve ifade

Deyimi en iyi, kardeş kavramı [İfade (Expression)](./expression) ile karşılaştırarak anlarsınız:

- **İfade** bir **değer üretir**: `fiyat * 0.9`, `fiyat > 100`, `'Ada'`, `topla(1, 2)`.
- **Deyim** bir **iş yaptırır**: `if (...) { ... }`, `for (...) { ... }`, `return x`.

Pratik bir sınama yolu: bir kod parçasını bir değişkene atamayı deneyin. Atanabiliyorsa ifadedir, atanamıyorsa deyimdir.

```js
let a = fiyat > 100              // ✓ fiyat > 100 bir ifadedir
let b = if (fiyat > 100) { }     // ✗ SyntaxError: Unexpected token 'if'
let c = for (;;) { }             // ✗ SyntaxError: Unexpected token 'for'
```

Bir ifade, sonuna noktalı virgül konularak deyim olarak kullanılabilir (**ifade deyimi**); bir deyim ise ifade yerine kullanılamaz. Bu tek yönlü ilişki [İfade (Expression)](./expression) konusunda ayrıntılı anlatılır.

### Standarttaki yeri

ECMA-262'ye göre bir betik (**script**), bir **deyim listesidir** (**StatementList**). Listedeki her öğe ya bir deyim (**Statement**) ya da bir bildirimdir (**Declaration**):

```text
Script        : StatementList
StatementList : StatementListItem StatementListItem ...
StatementListItem :
    Statement
    Declaration
```

Günlük konuşmada `let`, `const`, `function` ve `class` da "deyim" diye anılır (MDN de bunları "Statements and declarations" sayfasında birlikte listeler). Ancak standart bunları ayrı bir grup olarak, **bildirim** (**declaration**) diye tanımlar. Bu ayrımın neden önemli olduğu [Bildirim (Declaration)](./declaration) konusunda anlatılır; bu sayfada "deyim" sözcüğünü geniş anlamda, ikisini de kapsayacak şekilde kullanacağız ve fark gerektiğinde belirteceğiz.

## Deyim türleri

<StatementTypesDiagram />

| Tür | Standarttaki adı | Örnek | Ne yapar? |
| --- | --- | --- | --- |
| İfade deyimi | ExpressionStatement | `toplam = a + b;` | Bir ifadeyi değerlendirir, sonucu atar; yan etkisi için yazılır. |
| Değişken deyimi | VariableStatement | `var sayac = 0;` | `var` ile değişken bildirir. Standartta bir deyimdir, bildirim değildir. |
| Sözcüksel bildirim | LexicalDeclaration | `let x = 1;` `const PI = 3.14;` | Blok kapsamlı değişken ya da sabit bildirir. |
| Fonksiyon / sınıf bildirimi | HoistableDeclaration, ClassDeclaration | `function f() {}` `class A {}` | Adlı bir fonksiyon ya da sınıf tanıtır. |
| Blok deyimi | BlockStatement | `{ ... }` | Birden çok deyimi tek deyim gibi gruplar. |
| Boş deyim | EmptyStatement | `;` | Hiçbir şey yapmaz. |
| Koşul deyimi | IfStatement | `if (x) { } else { }` | Koşula göre bir daldan birini çalıştırır. |
| Seçim deyimi | SwitchStatement | `switch (gun) { case 1: ... }` | Bir değeri `case` etiketleriyle karşılaştırır. |
| Döngü deyimleri | IterationStatement | `for`, `for...in`, `for...of`, `for await...of`, `while`, `do...while` | Bir gövdeyi tekrar tekrar çalıştırır. |
| Dönüş deyimi | ReturnStatement | `return sonuc;` | Fonksiyondan çıkar, bir değer döndürür. |
| Kesme deyimi | BreakStatement | `break;` | Döngüden ya da `switch`'ten çıkar. |
| Devam deyimi | ContinueStatement | `continue;` | Döngünün o turunu bitirip sonrakine geçer. |
| Fırlatma deyimi | ThrowStatement | `throw new Error('...');` | Bir hata (istisna) fırlatır. |
| Hata yakalama deyimi | TryStatement | `try { } catch (e) { } finally { }` | Fırlatılan hatayı yakalar, temizlik kodu çalıştırır. |
| Etiketli deyim | LabelledStatement | `dis: for (...) { }` | Bir deyime ad verir; `break`/`continue` bu adı kullanabilir. |
| Hata ayıklayıcı deyimi | DebuggerStatement | `debugger;` | Geliştirici araçları açıksa yürütmeyi o noktada durdurur. |
| `with` deyimi | WithStatement | `with (nesne) { }` | Eski bir yapı; katı modda (**strict mode**) yasaktır. |
| İçe/dışa aktarma | ImportDeclaration, ExportDeclaration | `import x from './x.js'` | Yalnızca modüllerde, en üst düzeyde yazılabilir. |

Döngüler, koşullar, fonksiyonlar ve hata yönetimi ilerleyen bölümlerde kendi konularında ayrıntılı anlatılacak. Aşağıda her türü, sözdizimi açısından tanımanız için kısaca görüyorsunuz.

### İfade deyimi (expression statement)

Bir ifadenin yalnız başına, sonuna noktalı virgül eklenerek deyim olarak kullanılmasıdır. Programlarda en sık görülen deyim türüdür: atamalar, fonksiyon çağrıları, artırma işlemleri hep ifade deyimidir.

```js
toplam = fiyat * adet;      // atama ifadesi → deyim
console.log(toplam);        // çağrı ifadesi → deyim
sayac++;                    // artırma ifadesi → deyim
fiyat * adet;               // geçerli ama işe yaramaz: değer hesaplanır ve atılır
```

Son satır geçerlidir ama hesaplanan değer hiçbir yerde kullanılmadığı için bir etkisi yoktur. ESLint'in `no-unused-expressions` kuralı bu tür satırları uyarır. İfade deyiminin `{`, `function`, `class` ve `let [` ile başlayamaması gibi kuralları [İfade (Expression)](./expression) konusunda anlatılır.

### Bildirimler

Bir ad tanıtan yapılardır. `var` standartta bir deyimdir (**VariableStatement**); `let`, `const`, `function`, `class` ise bildirimdir (**Declaration**):

```js
var eskiTarz = 1
let sayac = 0
const PI = 3.14159
function selamla(ad) { return 'Merhaba ' + ad }
class Nokta { }
```

Bildirimlerin nereye yazılabildiği, aynı adın iki kez bildirilmesi ve ad tanıtma ile değer atamanın farkı [Bildirim (Declaration)](./declaration) konusundadır. Değişkenler ayrıca ilerleyen bölümlerde ayrıntılı işlenecek.

### Blok deyimi ve boş deyim

**Blok** (**block statement**), süslü parantezler arasına yazılmış sıfır ya da daha fazla deyimdir. Dilbilgisi açısından bütün blok **tek bir deyim** sayılır; bu sayede "tek deyim" beklenen bir yere birden çok deyim yazılabilir. Ayrıntılar: [Kod blokları (Code Blocks)](./code-blocks).

```js
{
  let mesaj = 'blok içinde'
  console.log(mesaj)
}
```

**Boş deyim** (**empty statement**) tek başına bir noktalı virgüldür ve hiçbir şey yapmaz. Dilbilgisi bir deyim istediği halde yapılacak bir iş olmadığında kullanılır:

```js
let i = 0
for (; i < 3; i++);     // gövde boş deyim: döngü yalnızca i'yi artırır
console.log(i)          // → 3

;;;                     // üç tane boş deyim: geçerli, zararsız
```

::: warning Yanlış yere konan noktalı virgül
```js
let indirim = 0
if (false); {           // ; boş deyimdir ve if'in gövdesi odur
  indirim = 10          // bu blok if'e ait değil: her zaman çalışır
}
console.log(indirim)    // → 10
```
`if (...)`, `for (...)` ve `while (...)` başlığından hemen sonra gelen `;`, o yapının gövdesini boş deyim yapar. Ardından gelen blok bağımsız bir deyim olarak her zaman çalışır. Motor bu durumda hata vermez. ESLint'in `curly` kuralı (gövdenin her zaman süslü parantezle yazılmasını ister) ve Prettier gibi biçimlendiriciler bu hatayı görünür kılar.
:::

### Koşul ve seçim: `if`, `switch`

```js
let not = 72

if (not >= 50) {
  console.log('geçti')
} else {
  console.log('kaldı')
}

switch (new Date().getDay()) {
  case 0:
  case 6:
    console.log('hafta sonu')
    break
  default:
    console.log('hafta içi')
}
```

`if` deyiminde koşul her zaman parantez içinde yazılır; parantezler sözdiziminin zorunlu parçasıdır. `else` kendi başına bir deyim değildir, `if` deyiminin parçasıdır; bu yüzden önünde bir `if` yoksa `SyntaxError: Unexpected token 'else'` alırsınız.

### Döngüler

```js
for (let i = 0; i < 3; i++) { console.log(i) }        // → 0, 1, 2
for (const harf of 'abc') { console.log(harf) }        // → a, b, c
for (const anahtar in { x: 1, y: 2 }) { console.log(anahtar) } // → x, y

let n = 3
while (n > 0) { n-- }
do { n++ } while (n < 2)
```

`for await...of` (ES2018) eşzamansız (**asynchronous**) veri kaynakları için kullanılır ve yalnızca `async` fonksiyonların içinde ya da modüllerin en üst düzeyinde yazılabilir. Döngüler kendi bölümünde ayrıntılı anlatılacak.

### Akışı değiştiren deyimler: `return`, `break`, `continue`, `throw`

Bu dört deyim, "bir sonraki deyime geç" düzenini bozar ve yürütmeyi başka bir noktaya aktarır:

```js
function ilkCift(sayilar) {
  for (const s of sayilar) {
    if (s % 2 !== 0) continue    // bu turu atla
    return s                     // fonksiyondan çık, değeri döndür
  }
  throw new Error('çift sayı yok') // hata fırlat
}

console.log(ilkCift([3, 7, 8, 10])) // → 8
```

Bu deyimlerin her birinin sözdizimsel kısıtları vardır ve ihlalleri erken hatadır (**early error**):

```js
break             // SyntaxError: Illegal break statement
continue          // SyntaxError: Illegal continue statement: no surrounding iteration statement
return 1          // SyntaxError: Illegal return statement (fonksiyon dışında)
```

Ayrıca `return`, `break`, `continue` ve `throw` ile aynı satırda gelmesi gereken parçalar vardır: `return` ile döndürülecek değerin arasına satır sonu girerse fonksiyon `undefined` döndürür, `throw`'dan sonra satır sonu gelirse `SyntaxError: Illegal newline after throw` alırsınız. Bunlar [ASI](./asi) konusundaki kısıtlı üretimlerdir (**restricted productions**).

### Hata yakalama: `try`

```js
try {
  JSON.parse('{ bozuk json')
} catch (hata) {
  console.log(hata.name)       // → 'SyntaxError'
} finally {
  console.log('her durumda çalışır')
}
```

`try` bloğundan sonra en az bir `catch` ya da `finally` gelmelidir; yalnız `try {}` yazmak `SyntaxError: Missing catch or finally after try` verir. ES2019'dan beri hata nesnesine ihtiyacınız yoksa `catch { }` biçiminde parantezsiz yazabilirsiniz.

### Etiketli deyim ve `debugger`

**Etiketli deyim** (**labelled statement**), bir deyimin önüne `ad:` yazarak ona bir etiket verir. Etiketler genellikle iç içe döngülerde, dıştaki döngüyü hedefleyen `break` ve `continue` için kullanılır:

```js
dis: for (let a = 0; a < 3; a++) {
  for (let b = 0; b < 3; b++) {
    if (b === 1) continue dis    // içteki döngüyü değil, dıştakini sürdür
    if (a === 2) break dis       // iki döngüden birden çık
    console.log(a, b)
  }
}
// → 0 0
// → 1 0
```

Var olmayan bir etikete atlamak erken hatadır: `continue ic` yazıp `ic` etiketini tanımlamamışsanız `SyntaxError: Undefined label 'ic'` alırsınız.

**`debugger`** deyimi, tarayıcının geliştirici araçları (DevTools) ya da Node.js'in denetleyicisi (`node --inspect`) bağlıysa yürütmeyi o satırda durdurur, tıpkı bir kesme noktası (**breakpoint**) gibi. Bağlı bir hata ayıklayıcı yoksa hiçbir etkisi yoktur.

```js
function hesapla(x) {
  debugger          // DevTools açıksa burada durur
  return x * 2
}
```

::: details `with` deyimi
`with (nesne) { ... }` deyimi, gövdedeki adları önce `nesne`'nin özellikleri arasında arar. Hangi adın nereden geldiği ancak çalışma anında anlaşılabildiği için hem okunabilirliği hem de motor optimizasyonlarını bozar. ES5'te (2009) katı modda yasaklandı: `'use strict'` olan kodda `SyntaxError: Strict mode code may not include a with statement` verir. Modüller ve sınıf gövdeleri kendiliğinden katı mod olduğu için modern kodda `with` kullanılamaz. Bkz. [Katı mod (Strict Mode)](./strict-mode).
:::

## Deyimler yukarıdan aşağı çalışır

Motor, ayrıştırma bittikten sonra deyimleri **yazıldıkları sırayla**, yukarıdan aşağı ve her deyim tamamen bitince bir sonrakine geçerek çalıştırır. Bir deyim bitmeden sonraki başlamaz; JavaScript'in tek iş parçacıklı (**single-threaded**) yapısı bunu garanti eder.

<StatementFlowDiagram />

Bu doğrusal sıra yalnızca şu durumlarda değişir:

| Durum | Sırayı nasıl değiştirir? |
| --- | --- |
| Koşul deyimleri (`if`, `switch`) | Bazı deyimleri atlar. |
| Döngüler | Bazı deyimleri tekrar çalıştırır. |
| `return`, `break`, `continue`, `throw` | Yürütmeyi başka bir noktaya aktarır. |
| Fonksiyon çağrısı | Fonksiyonun gövdesine gider, bitince çağrının yapıldığı yere döner. |
| Eşzamansız işler | `setTimeout`, Promise gibi işlerin geri çağrıları, o anki kod bitince olay döngüsü tarafından çalıştırılır. |

Yukarı taşıma (**hoisting**) da sırayla ilgili sık bir yanılgıdır: bir fonksiyon bildirimini tanımından önce çağırabilirsiniz. Bu, deyimlerin sırasının bozulması değil, bildirimlerin yürütme başlamadan önce hazırlanmasıdır. Bütün bu aşamalar [Çalışma sırası (Execution Order)](./execution-order) konusunda birlikte ele alınır.

## Tek deyim beklenen yerler

`if`, `else`, `for`, `while`, `do` ve etiketli deyimlerin gövdesi dilbilgisinde **tek bir Statement** olarak tanımlıdır:

```text
IfStatement    : if ( Expression ) Statement else Statement
WhileStatement : while ( Expression ) Statement
```

Bu yüzden süslü parantez kullanmazsanız gövdeye yalnızca **bir** deyim girer:

```js
if (kullanici) console.log('hoş geldiniz')   // ✓ tek deyim, süslü parantez gerekmez
```

::: warning Girinti motoru kandırmaz
```js
let giris = false
if (giris)
  console.log('hoş geldiniz')
  console.log('profil yüklendi')   // bu satır if'e ait DEĞİL: her zaman çalışır
// → profil yüklendi
```
Girinti (**indentation**) motor için yalnızca boşluktur. `if`'in gövdesi ilk deyimle biter; ikinci `console.log` bağımsız bir deyimdir. Birden çok deyimi gövdeye almak için blok kullanın. Pek çok stil rehberi ve ESLint'in `curly` kuralı, tek deyim olsa bile her zaman süslü parantez yazmayı önerir.
:::

Gövdenin tek bir **Statement** olması, bildirimlerin bu konuma yazılamamasının da sebebidir:

```js
if (giris) let mesaj = 'merhaba'
// SyntaxError: Lexical declaration cannot appear in a single-statement context

if (giris) { let mesaj = 'merhaba' }   // ✓ blok içinde serbest
```

Kuralın ayrıntıları ve `var`'ın neden bu kurala uymadığı [Bildirim (Declaration)](./declaration) konusundadır.

## Bir satırda birden çok deyim

Satır sonları motor için genellikle bir anlam taşımaz; deyimleri ayıran şey **noktalı virgüldür** (`;`). Aynı satıra birden çok deyim yazabilirsiniz, yeter ki aralarına noktalı virgül koyun:

```js
let a = 1; let b = 2; console.log(a + b)   // → 3
```

Noktalı virgülü unutursanız, motor iki deyimin nerede ayrıldığını bilemez:

```js
let a = 1 let b = 2                 // SyntaxError: Unexpected identifier 'let'
console.log(1) console.log(2)       // SyntaxError: Unexpected identifier 'console'
if (a) b else c                     // SyntaxError: Unexpected token 'else'
if (a) b; else c                    // ✓
```

Otomatik noktalı virgül ekleme (**ASI**) noktalı virgülü yalnızca belirli durumlarda, örneğin bir **satır sonu** ya da kapanan `}` önünde ekler. Aynı satırdaki iki deyimin arasında satır sonu olmadığı için ASI devreye girmez. Kuralların tamamı [Otomatik noktalı virgül ekleme (ASI)](./asi) konusundadır.

::: tip Okunabilirlik
Aynı satırda birden çok deyim geçerlidir ama okumayı zorlaştırır; hata mesajlarındaki satır numarası da sorunun hangi deyimde olduğunu artık tek başına söylemez. Kısa ve gerçekten birbirine ait deyimler (örneğin `let x = 0, y = 0`) dışında her deyimi kendi satırına yazın.
:::

## Bir deyimin birden çok satıra yayılması

Tersi de mümkündür: tek bir deyim birden çok satıra yayılabilir. Satır sonu boşluk gibi davrandığı için motor, deyimi tamamlanana kadar okumaya devam eder:

```js
const toplam =
  fiyat * adet +
  kargoUcreti -
  indirim

const sonuc = [3, 1, 2]
  .filter((x) => x > 1)
  .map((x) => x * 10)       // → [30, 20]

if (
  kullanici !== null &&
  kullanici.aktif &&
  kullanici.yas >= 18
) {
  console.log('erişim izni verildi')
}
```

Motor bir satırın sonuna geldiğinde, o ana kadar okuduğu token'lar tam bir deyim oluşturmuyorsa (örneğin satır `+` ya da `=` ile bitiyorsa) bir sonraki satırla devam eder. Uzun deyimleri bölerken satırı bir operatörle **bitirmek**, deyimin sürdüğünü hem okura hem motora açıkça gösterir.

::: warning `return` ile değer aynı satırda olmalı
```js
function kullaniciGetir() {
  return            // ASI burada ; ekler: return;
    { ad: 'Ada' }   // bu satıra hiç ulaşılmaz
}
console.log(kullaniciGetir())   // → undefined
```
Birkaç deyim, satır sonuna özellikle duyarlıdır: `return`, `break`, `continue`, `throw`, `yield`, son ek `++`/`--` ve `async` ok fonksiyonları. Bunlardan sonra satır sonu gelirse ASI deyimi orada bitirir. Döndürülecek değeri `return` ile aynı satırda başlatın: `return {` yazıp nesneyi alt satırlarda sürdürün.
:::

::: warning Satır başındaki `(` ve `[`
```js
const a = 1
const b = a
(function () { console.log('hemen çalış') })()
// ✗ TypeError: a is not a function
```
İkinci satırın sonunda ASI çalışmaz, çünkü `a(` geçerli bir devam (fonksiyon çağrısı) olabilir. Motor bu üç satırı tek deyim olarak okur: `const b = a(function () {...})()`. Satıra `(`, `[` ya da `` ` `` ile başlıyorsanız önceki satırı noktalı virgülle bitirin. Ayrıntılar: [ASI](./asi).
:::

## Deyim sonlandırma

Her deyim türünün nerede bittiği dilbilgisinde bellidir. Kabaca iki grup vardır:

| `;` ile biten deyimler | Kendi süslü paranteziyle biten deyimler (sonuna `;` gerekmez) |
| --- | --- |
| İfade deyimi: `x = 1;` `f();` | Blok: `{ ... }` |
| `var`, `let`, `const`: `let x = 1;` | `if`, `for`, `while` (gövdesi blok ise) |
| `do { ... } while (x);` | `switch (x) { ... }` |
| `return;` `break;` `continue;` `throw e;` | `try { } catch { }` |
| `debugger;` | Fonksiyon bildirimi: `function f() { }` |
| `import ...;` `export ...;` | Sınıf bildirimi: `class A { }` |

İkinci gruptaki bir deyimin sonuna `;` koyarsanız hata almazsınız; o `;` ayrı bir boş deyim olur. `if`, `for` ve `while` ise gövdeleri neyle bitiyorsa onunla biter: `if (x) f();` ifadesindeki `;`, `if`'in değil gövdedeki ifade deyiminin noktalı virgülüdür.

Birinci gruptaki deyimlerde noktalı virgülü yazmazsanız, ASI çoğu durumda onu satır sonuna sizin yerinize ekler; ama yukarıda gördüğünüz gibi her durumda değil. Noktalı virgülü her zaman yazmak ya da hiç yazmamak iki yaygın stildir; ikisinin kuralları [Noktalı virgül (Semicolon)](./semicolon) konusundadır.

## Tamamlanma değeri (completion value)

Konsola `let x = 5` yazıp Enter'a bastığınızda neden `undefined` görürsünüz? Çünkü konsol, son çalışan deyimin **tamamlanma değerini** (**completion value**) gösterir. Standarda göre her deyim çalıştığında bir **tamamlanma kaydı** (**Completion Record**) üretir. Bu kayıt, deyimin normal mi bittiğini yoksa `return`, `break`, `continue` ya da `throw` ile mi sonlandığını ve varsa bir değeri taşır.

```js
// Tarayıcı konsolunda ya da Node.js REPL'de deneyin:
let x = 5        // → undefined   bildirimlerin değeri yoktur
x = 5            // → 5           atama ifadesinin değeri
5; let y = 1     // → 5           değer üretmeyen bildirim, önceki değeri değiştirmez
if (true) { 'evet' }  // → 'evet'
```

`eval` de aynı kuralı kullanır: `eval('if (true) { "a" } else { "b" }')` sonucu `'a'`dır. Günlük kodda tamamlanma değerini doğrudan kullanmazsınız; ama konsolun davranışını ve `return`, `break` gibi deyimlerin standartta nasıl tanımlandığını anlamak için bu kavramı bilmek işe yarar.

::: info Neden `undefined` "hata" değildir?
Konsoldaki `undefined`, kodunuzun yanlış çalıştığı anlamına gelmez. Yalnızca son deyimin ekrana yazılacak bir değeri olmadığını söyler. `console.log('merhaba')` yazdığınızda önce `merhaba`, ardından `undefined` görmeniz de bundandır: `console.log` çağrısı ekrana yazar ama bir değer döndürmez.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Deyim | Statement | Motora bir iş yaptıran tam komut. |
| Deyim listesi | StatementList | Bir betiğin, bloğun ya da fonksiyon gövdesinin içeriği. |
| Bildirim | Declaration | Bir ad tanıtan yapı: `let`, `const`, `function`, `class`. |
| İfade deyimi | Expression statement | Tek başına deyim olarak kullanılan ifade. |
| Değişken deyimi | Variable statement | `var` ile yapılan bildirim; standartta bir deyimdir. |
| Blok deyimi | Block statement | Süslü parantezlerle gruplanmış deyimler; tek deyim sayılır. |
| Boş deyim | Empty statement | Tek başına `;`; hiçbir şey yapmaz. |
| Koşul deyimi | Conditional statement | `if`, `switch`: koşula göre dal seçer. |
| Döngü deyimi | Iteration statement | `for`, `while`, `do...while` ve türevleri. |
| Akış aktarımı | Control transfer | `return`, `break`, `continue`, `throw` ile yürütmenin başka yere geçmesi. |
| Etiketli deyim | Labelled statement | Önüne `ad:` yazılarak adlandırılmış deyim. |
| Kesme noktası | Breakpoint | Hata ayıklayıcının yürütmeyi durdurduğu nokta. |
| Tek deyim bağlamı | Single-statement context | `if`, `for`, `while` gövdesi gibi yalnızca tek bir Statement kabul eden konum. |
| Tamamlanma kaydı / değeri | Completion record / value | Bir deyimin nasıl bittiğini ve ürettiği değeri tutan kayıt. |
| Girinti | Indentation | Satır başındaki boşluklar; motor için anlamı yoktur. |

## Özet

::: tip Özet
- Deyim, bir iş yaptıran tam komuttur; ifade ise bir değer üretir. Bir parça değişkene atanabiliyorsa ifadedir.
- Standarda göre bir betik deyim (**Statement**) ve bildirimlerden (**Declaration**) oluşan bir listedir. `var` bir deyim, `let`/`const`/`function`/`class` bildirimdir.
- Deyim türleri: ifade deyimi, değişken deyimi, blok, boş deyim, `if`, `switch`, döngüler, `return`/`break`/`continue`/`throw`, `try`, etiketli deyim, `debugger`, `with` (katı modda yasak) ve modüllerde `import`/`export`.
- Deyimler yukarıdan aşağı, her biri bitince sonraki başlayarak çalışır; koşullar, döngüler, atlama deyimleri ve fonksiyon çağrıları bu sırayı değiştirir.
- `if`, `for`, `while` gövdesi tek bir deyimdir; birden çok deyim için blok gerekir. Girinti bir anlam taşımaz.
- Aynı satırdaki deyimler `;` ile ayrılmalıdır. Bir deyim birden çok satıra yayılabilir; ama `return`/`throw` sonrası satır sonu ve satır başındaki `(`, `[` tuzaklarına dikkat edin.
- Konsolun yazdığı `undefined`, son deyimin tamamlanma değeridir; bir hata değildir.
:::

## Kaynaklar

- [MDN: Statements and declarations](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements)
- [MDN: Expression statement](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/Expression_statement)
- [MDN: Empty statement](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/Empty)
- [MDN: Labeled statement](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/label)
- [MDN: debugger](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/debugger)
- [ECMA-262: ECMAScript Language: Statements and Declarations](https://tc39.es/ecma262/#sec-ecmascript-language-statements-and-declarations)
- [ECMA-262: The Completion Record Specification Type](https://tc39.es/ecma262/#sec-completion-record-specification-type)
- [javascript.info: Code structure](https://javascript.info/structure)
