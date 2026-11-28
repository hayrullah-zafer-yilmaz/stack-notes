---
title: Süslü parantezler (Curly Braces)
description: Süslü parantezin blok, nesne değişmezi, fonksiyon ve sınıf gövdesi, switch gövdesi, yapı bozma, import/export listesi, şablon yerine koyma, düzenli ifade niceleyicisi ve Unicode kaçışı olarak anlamları; satır başındaki süslü parantez belirsizliği ve ok fonksiyonundan nesne döndürme.
---

# Süslü parantezler (Curly Braces)

**Süslü parantez** (**curly brace**, kısaca **brace**), JavaScript'te en çok görev üstlenen işarettir. Aynı `{` karakteri bir yerde kod bloğu, başka bir yerde nesne, bir başka yerde fonksiyon gövdesi ya da içe aktarılan adların listesi demektir. Motor bu anlamlardan hangisinin geçerli olduğunu işaretin kendisinden değil, **yazıldığı yerden** (**context**) çıkarır. Bu sayfa süslü parantezin bütün anlamlarını, motorun aralarında nasıl seçim yaptığını ve bu seçimin yol açtığı tuzakları anlatır.

::: info Bu konuda
- Süslü parantezin motor için ne olduğu ve anlamının neden konuma bağlı olduğu
- On farklı kullanım: blok, nesne değişmezi, fonksiyon ve sınıf gövdesi, switch gövdesi, yapı bozma, import/export listesi, şablon yerine koyma, düzenli ifade niceleyicisi, Unicode kod noktası kaçışı
- Süslü parantezin zorunlu ve isteğe bağlı olduğu yerler
- Satır başındaki `{` belirsizliği: blok mu, nesne mi?
- `{} + []` örneğinin ve konsolların davranışının açıklaması
- Ok fonksiyonundan nesne döndürme: `() => ({})`
- `return` ile süslü parantezin aynı satırda olmasının önemi
- Eşleşmeyen süslü parantezlerin verdiği hatalar
:::

## Motor için süslü parantez nedir?

Sözcük çözümleyici (**lexer**) kaynak metni token'lara ayırırken `{` ve `}` karakterlerini **noktalama işareti** (**punctuator**) olarak tanır. Bu aşamada `{` yalnızca "açılış süslü parantezi"dir; blok mu nesne mi olduğunu bilmez. Anlamı, ayrıştırıcı (**parser**) bu token'ı dilbilgisinin (**grammar**) hangi kuralı içinde bulduğunda ortaya çıkar. ECMA-262 bu kuralların her birine ayrı bir ad verir: `Block`, `ObjectLiteral`, `FunctionBody`, `ClassBody`, `CaseBlock`, `ObjectBindingPattern`, `NamedImports` ve diğerleri.

Bir benzetme yapalım: Türkçede "yüz" sözcüğü cümleye göre bir sayı, bir organ ya da "yüzmek" fiilinin kökü olur. Sözcüğün kendisi değişmez; anlamını cümledeki yeri belirler. Süslü parantez de böyledir.

<CurlyBraceMeaningsDiagram />

| Kullanım | Örnek | ECMA-262'deki adı | Sürüm |
| --- | --- | --- | --- |
| Blok deyimi | `{ let x = 1 }` | Block | İlk sürümden beri |
| Nesne değişmezi | `{ ad: 'Ada' }` | ObjectLiteral | ES3 (1999) |
| Fonksiyon gövdesi | `function f() { }` | FunctionBody | İlk sürümden beri |
| Sınıf gövdesi | `class A { }` | ClassBody | ES2015 |
| Sınıf statik bloğu | `static { }` | ClassStaticBlock | ES2022 |
| switch gövdesi | `switch (x) { case 1: }` | CaseBlock | ES3 (1999) |
| try / catch / finally gövdesi | `try { } catch { }` | Block | ES3 (1999) |
| Nesne yapı bozma | `const { a } = o` | ObjectBindingPattern, ObjectAssignmentPattern | ES2015 |
| İçe / dışa aktarma listesi | `import { a } from './m.js'` | NamedImports, NamedExports | ES2015 |
| Şablon yerine koyma | `` `Merhaba ${ad}` `` | TemplateSubstitution (sözcük düzeyinde) | ES2015 |
| Düzenli ifade niceleyicisi | `/a{2,4}/` | Quantifier | ES3 (1999) |
| Unicode kod noktası kaçışı | `'\u{1F600}'` | CodePoint kaçışı | ES2015 |

Tablonun son üç satırı ötekilerden farklıdır: orada süslü parantez bir değişmezin (**literal**) içindedir ve kuralını o değişmezin kendi dilbilgisi koyar.

## Blok deyimi

Deyim beklenen bir yerde `{` görülürse **blok deyimi** (**block statement**) başlar. Blok, birden çok deyimi tek bir deyim gibi gruplar ve `let`, `const`, `class` bildirimleri için yeni bir kapsam (**scope**) açar:

```js
{
  const mesaj = 'bloğun içindeyim'
  console.log(mesaj) // → bloğun içindeyim
}

console.log(typeof mesaj) // → undefined (mesaj yalnızca blokta yaşar)
```

Blok kapsamının, bloktaki fonksiyon bildirimlerinin ve etiketli blokların ayrıntıları [Kod blokları (Code Blocks)](./code-blocks) sayfasındadır. Burada önemli olan, `if`, `for`, `while` gibi deyimlerin gövdesine yazdığınız süslü parantezlerin de aynı blok deyimi olmasıdır.

### Süslü parantez nerede zorunlu, nerede isteğe bağlı?

`if`, `else`, `for`, `while`, `do…while` gibi deyimlerin dilbilgisi gövde olarak **tek bir deyim** ister. Blok deyimi de bir deyim olduğu için süslü parantez burada bir zorunluluk değil, birden çok deyimi tek deyime çevirmenin yoludur. Buna karşılık bazı yapılarda süslü parantez dilbilgisinin sabit bir parçasıdır ve atlanamaz:

| Yapı | Süslü parantez | Not |
| --- | --- | --- |
| `if`, `else`, `for`, `while`, `do…while` gövdesi | İsteğe bağlı | Tek deyim yeter: `if (x) f()` |
| Etiketli deyim | İsteğe bağlı | `dis: for (…) …` |
| Fonksiyon ve metot gövdesi | Zorunlu | `function f() return 1` geçersizdir. |
| Ok fonksiyonu gövdesi | İsteğe bağlı | `x => x * 2` kısa gövdedir (**concise body**). |
| `try`, `catch`, `finally` | Zorunlu | `try f() catch (e) {}` geçersizdir. |
| `switch` gövdesi | Zorunlu | `case` etiketleri süslü parantezin içinde olmalıdır. |
| Sınıf gövdesi, statik blok | Zorunlu | Gövde boş olsa bile: `class A {}` |
| Nesne değişmezi | Zorunlu | Süslü parantez nesnenin sınırıdır. |

::: warning Süslü parantezsiz gövdeye satır eklemek
Girinti, motor için hiçbir şey ifade etmez. Aşağıdaki kodda ikinci satır `if` gövdesine ait **değildir**; koşul ne olursa olsun çalışır:

```js
const yetkili = false

if (yetkili)
  console.log('Panel açılıyor')
  console.log('Silme izni verildi') // ✗ her zaman çalışır

// → Silme izni verildi
```

Tek satırlık gövdeyi aynı satıra yazın (`if (x) f()`) ya da her zaman süslü parantez kullanın. ESLint'in `curly` kuralı bu hatayı yakalar. Apple'ın 2014'te ortaya çıkan "goto fail" güvenlik açığı, C dilinde tam olarak bu yüzden oluşmuştu.
:::

## Nesne değişmezi

İfade beklenen bir yerde (atamanın sağında, bir argüman olarak, `return` sonrasında, bir operatörden sonra…) `{` görülürse **nesne değişmezi** (**object literal**, standarttaki adıyla **object initializer**) başlar. İçerik virgülle ayrılmış özelliklerden (**property**) oluşur:

```js
const anahtar = 'rol'
const ad = 'Ada'

const kullanici = {
  ad,                         // kısaltılmış özellik (shorthand), ES2015: ad: ad
  'soyad': 'Lovelace',        // tırnaklı anahtar
  yas: 36,                    // anahtar: değer
  [anahtar]: 'yazar',         // hesaplanan anahtar (computed key), ES2015
  selamla() {                 // metot kısaltması, ES2015
    return 'Merhaba ' + this.ad
  },
  get tamAd() {               // erişici (getter), ES5
    return this.ad + ' ' + this.soyad
  },
  ...{ dil: 'tr' },           // yayma (spread), ES2018
}                             // sondaki virgül serbest, ES5

console.log(kullanici.rol)       // → yazar
console.log(kullanici.tamAd)     // → Ada Lovelace
console.log(kullanici.selamla()) // → Merhaba Ada
```

Nesneler ilerleyen bölümlerde ayrıntılı anlatılacak. Süslü parantez açısından bilmeniz gerekenler şunlardır:

- **Boş nesne** `{}` olarak yazılır ve yeni bir nesne oluşturur. Her değerlendirmede **yeni** bir nesne çıkar: `{} === {}` sonucu `false`'tur.
- Özellikler arasına **virgül** konur. Virgül unutulursa motor bir sonraki adı beklemediği için hata verir: `{ a() {} b() {} }` → `SyntaxError: Unexpected identifier 'b'`.
- **Sondaki virgül** (**trailing comma**) ES5'ten beri serbesttir. Satır eklerken farkın (**diff**) tek satır olmasını sağladığı için birçok kod biçimlendirici (Prettier gibi) sondaki virgülü kendiliğinden ekler. JSON ise sondaki virgüle izin vermez.
- Aynı anahtar iki kez yazılırsa hata oluşmaz, sonraki kazanır: `({ a: 1, a: 2 }).a` → `2`. ES5'in katı modunda bu bir `SyntaxError` idi; ES2015 bu yasağı kaldırdı.
- Değerler herhangi bir ifade olabilir; iç içe nesne yazmak için içte yeni bir süslü parantez açılır: `{ adres: { il: 'Ankara' } }`.

::: tip Nesne değişmezi bir ifadedir
Nesne değişmezi bir değer üretir. Bu yüzden bir ifadenin yazılabildiği her yere yazılabilir: `f({ sessiz: true })`, `return { tamam: true }`, `[{ id: 1 }, { id: 2 }]`. Blok ise bir değer üretmez; bir argümanın ya da atamanın sağ tarafına blok yazılamaz.
:::

## Fonksiyon ve sınıf gövdeleri

Fonksiyonun parametre listesinden sonra gelen süslü parantezler **fonksiyon gövdesini** (**function body**) çevreler. Görünüşü bloğa benzese de standartta ayrı bir kuraldır (`FunctionBody`): gövdenin en başında `'use strict'` gibi yönergeler (**directive**) bulunabilir, `return` yalnızca burada geçerlidir ve gövde boş olsa bile süslü parantezler yazılmak zorundadır.

```js
function bos() {}              // geçerli; çağrıldığında undefined döner
const kare = function (x) { return x * x }
const nesne = { metot() { return 1 } }

console.log(bos())             // → undefined
console.log(kare(4))           // → 16
```

Ok fonksiyonlarında (**arrow function**) iki gövde biçimi vardır:

```js
const ikiKat = x => x * 2           // kısa gövde (concise body): ifade, değeri döndürülür
const ikiKatBlok = x => {           // blok gövde (block body): deyimler, return gerekir
  return x * 2
}

console.log(ikiKat(5), ikiKatBlok(5)) // → 10 10
```

`=>` işaretinden hemen sonra `{` gelirse motor bunu **her zaman** blok gövde sayar. Bu kuralın sonucunu [aşağıda](#ok-fonksiyonundan-nesne-dondurmek) göreceğiz.

### Sınıf gövdesi

`class Ad` yazımından sonraki süslü parantezler **sınıf gövdesi**dir (**class body**, ES2015). Sınıf gövdesi bir nesne değişmezi değildir; bu yüzden üyeler arasına virgül **konmaz**:

```js
class Sayac {
  deger = 0                  // sınıf alanı (class field), ES2022
  static ornekSayisi = 0

  static {                   // statik başlatma bloğu (static initialization block), ES2022
    Sayac.ornekSayisi = 0
  }

  artir() {
    this.deger++
  }
}
```

```js
class Hatali { a() {}, b() {} } // SyntaxError: Unexpected token ','
```

Sınıf gövdesindeki her kod kendiliğinden [katı modda](./strict-mode) çalışır.

## switch gövdesi

`switch (ifade)` başlığından sonraki süslü parantezler `case` ve `default` etiketlerini içeren **case bloğudur** (**case block**). Bütün `case` dalları **tek bir kapsamı** paylaşır; bu yüzden iki dalda aynı adla `let` bildirmek hatadır:

```js
switch (komut) {
  case 'ekle':
    let sonuc = 1
    break
  case 'sil':
    let sonuc = 2 // SyntaxError: Identifier 'sonuc' has already been declared
}
```

Çözüm, her dalın içini ayrıca süslü parantezle bloğa almaktır:

```js
switch (komut) {
  case 'ekle': {
    const sonuc = 1
    break
  }
  case 'sil': {
    const sonuc = 2 // ✓ ayrı blok, ayrı kapsam
    break
  }
}
```

## Yapı bozma kalıpları

Bir bildirimin ya da atamanın **sol tarafındaki** süslü parantez, nesne oluşturmaz; tam tersine var olan bir nesneyi parçalarına ayırır. Buna **yapı bozma** (**destructuring**, ES2015), sol taraftaki yapıya da **kalıp** (**pattern**) denir:

```js
const kullanici = { ad: 'Ada', yas: 36, sehir: 'Londra' }

const { ad, yas } = kullanici                 // ad = 'Ada', yas = 36
const { ad: isim } = kullanici                // yeniden adlandırma: isim = 'Ada'
const { meslek = 'bilinmiyor' } = kullanici   // varsayılan değer
const { sehir, ...kalan } = kullanici         // kalan (rest), ES2018: { ad, yas }

function yazdir({ ad, yas }) {                // parametrede yapı bozma
  console.log(ad, yas)
}
yazdir(kullanici) // → Ada 36
```

::: warning İki nokta üst üstenin yönü tersine döner
Nesne değişmezinde `{ ad: isim }` "ad özelliğinin değeri isim olsun" demektir. Kalıpta ise aynı yazım "ad özelliğini al, isim adlı değişkene koy" demektir. Solda her zaman **özellik adı**, sağda değişkenin (ya da varsayılanın) yeri bulunur.
:::

### Atama biçiminde parantez zorunluluğu

Değişkenler önceden bildirilmişse yapı bozma bir **atama ifadesi** olarak yazılır. Ama deyim `{` ile başlarsa motor bunu blok sanır:

```js
let a, b
const kaynak = { a: 1, b: 2 }

{ a, b } = kaynak    // SyntaxError: Unexpected token '='
;({ a, b } = kaynak) // ✓ parantez, ifade konumu açar
```

Motor önce `{ a, b }` bölümünü bir blok olarak okur (içinde `a, b` ifade deyimi vardır), sonra karşısına çıkan `=` işaretini hiçbir kurala oturtamaz. Parantez, deyimin `{` ile başlamasını engeller. Baştaki noktalı virgül, önceki satır noktalı virgülsüz bittiyse parantezin bir fonksiyon çağrısı sanılmasını önler (bkz. [ASI](./asi)).

## import ve export listeleri

Modüllerde süslü parantez, **adlandırılmış içe aktarma ve dışa aktarma** (**named import / export**, ES2015) listesini çevreler:

```js
import { topla, cikar as eksilt } from './matematik.js'
import varsayilan, { pi } from './sabitler.js'

export { topla, eksilt as cikar }
export { default as Grafik } from './grafik.js'
```

Bu liste bir nesne ya da yapı bozma kalıbı **değildir**: içe aktarılan adlar modüldeki bağlamaya (**binding**) canlı bağlantıdır, varsayılan değer verilemez, iç içe kalıp yazılamaz ve yeniden adlandırma `:` ile değil `as` ile yapılır:

```js
import { a: b } from './m.js' // SyntaxError: Unexpected token ':'
import { a as b } from './m.js' // ✓
```

::: info İçe aktarma öznitelikleri
ES2025 ile gelen **içe aktarma öznitelikleri** (**import attributes**) de süslü parantez kullanır ve görünüşü bir nesne değişmezine benzer: `import veri from './veri.json' with { type: 'json' }`. Buradaki süslü parantez de `import` deyiminin kendi dilbilgisinin parçasıdır; içine yalnızca anahtar ve string değer çiftleri yazılabilir.
:::

## Şablon dizgilerinde `${ }`

Ters tırnakla yazılan **şablon dizgilerinde** (**template literal**, ES2015) `${` ile başlayıp `}` ile biten bölüme **yerine koyma** (**substitution**) denir. Arasına herhangi bir ifade yazılabilir; ifadenin değeri metne çevrilip oraya yerleştirilir:

```js
const ad = 'Ada'
const sepet = [10, 25]

console.log(`Merhaba ${ad}`)                       // → Merhaba Ada
console.log(`Toplam: ${sepet[0] + sepet[1]} TL`)   // → Toplam: 35 TL
console.log(`Durum: ${sepet.length > 0 ? 'dolu' : 'boş'}`) // → Durum: dolu
console.log(`${ { a: 1 }.a }`)                      // → 1 (içte bir nesne değişmezi)
console.log(`dış ${`iç ${1 + 1}`}`)                 // → dış iç 2 (iç içe şablon)
```

::: warning Yerine koyma yalnızca ters tırnakta çalışır
Tek ya da çift tırnaklı string'lerde `${ }` hiçbir anlam taşımaz; olduğu gibi metne yazılır:

```js
const ad = 'Ada'
console.log('Merhaba ${ad}') // → Merhaba ${ad}
console.log(`Merhaba ${ad}`) // → Merhaba Ada
```

Şablonun içinde `${` karakterlerini metin olarak yazmak isterseniz dolar işaretini kaçırın: `` `\${ad}` `` → `${ad}`. Ayrıntılar: [Kaçış karakterleri](./escape-characters).
:::

::: details Motorun bakış açısı: `}` ne zaman şablonu sürdürür?
Bir şablonun ortasındaki `}`, yeni bir token değil, şablonun devam eden parçasının başlangıcıdır (standartta `TemplateMiddle` ya da `TemplateTail`). Sözcük çözümleyici tek başına bir `}` karakterine bakıp bunun bir bloğu mu kapattığını, yoksa şablonu mu sürdürdüğünü bilemez. Bu yüzden ECMA-262, ayrıştırıcının lexer'a "şu an hangi token'ları bekliyorum" bilgisini vermesini ister: `InputElementDiv`, `InputElementRegExp`, `InputElementRegExpOrTemplateTail`, `InputElementTemplateTail` ve `InputElementHashbangOrRegExp` adlı beş ayrı **hedef sembol** (**goal symbol**) vardır. Ayrıştırıcı bir yerine koymanın içindeyken lexer'ı `TemplateTail` kabul eden hedefe geçirir; böylece `}` doğru yorumlanır.
:::

## Düzenli ifadelerde niceleyici

Düzenli ifade (**regular expression**) desenlerinde süslü parantez, kendinden önceki öğenin kaç kez tekrarlanacağını belirten **niceleyicidir** (**quantifier**):

| Yazım | Anlamı | Örnek |
| --- | --- | --- |
| `{n}` | Tam n kez | `/\d{3}/` üç rakam |
| `{n,}` | En az n kez | `/a{2,}/` en az iki a |
| `{n,m}` | n ile m arası | `/\d{2,4}/` iki ile dört rakam |

```js
const telefon = /^\d{3}-\d{3}-\d{4}$/

console.log(telefon.test('555-123-4567')) // → true
console.log(telefon.test('55-123-4567'))  // → false

/a{2,1}/ // SyntaxError: Invalid regular expression: /a{2,1}/: numbers out of order in {} quantifier
```

Desende `\p{...}` biçiminde bir süslü parantez daha görebilirsiniz: bu, **Unicode özellik kaçışıdır** (**Unicode property escape**, ES2018) ve `u` ya da `v` bayrağıyla çalışır: `/\p{L}+/u.test('ğüş')` → `true` (her türlü harf).

::: warning `u` bayrağı olmadan süslü parantez gevşek okunur
Eski web sayfalarıyla uyum için (Annex B), `u` bayrağı olmayan desenlerde niceleyici kuralına uymayan süslü parantez sıradan bir karakter sayılır: `/a{,3}/` deseni `a{,3}` metnini arar. Daha ilginci, `u` bayrağı olmadan `/\u{2}/` deseni bir Unicode kaçışı değil, "u harfi iki kez" demektir: `/\u{2}/.test('uu')` → `true`. `u` ya da `v` bayrağıyla bu gevşeklik kalkar ve hatalı süslü parantez `SyntaxError` verir (`Incomplete quantifier`, `Lone quantifier brackets`). Yeni kodda `u` ya da `v` bayrağını kullanmak daha güvenlidir.
:::

## Unicode kod noktası kaçışı

String'lerde, şablonlarda ve tanımlayıcılarda `\u{...}` biçimi, süslü parantez içindeki on altılık sayıyla belirtilen Unicode karakterini üretir (ES2015). Süslü parantezsiz `\uHHHH` biçimi tam dört basamak isterken bu biçim bir ile altı basamak arasını kabul eder ve 0xFFFF'ten büyük kod noktalarını doğrudan yazmaya izin verir:

```js
console.log('\u{41}')     // → A
console.log('\u{1F600}')  // → 😀
console.log('\u00e7')  // → ç (süslü parantezsiz biçim: tam 4 basamak)
```

Ayrıntılar [Kaçış karakterleri (Escape Characters)](./escape-characters) sayfasındadır.

## Satır başındaki `{`: blok mu, nesne mi?

Şimdi süslü parantezin en sık kafa karıştıran yanına gelelim. Aynı karakter dizisi, yazıldığı yere göre iki tamamen farklı şey olabilir:

<BraceAmbiguityDiagram />

ECMA-262, bir **ifade deyiminin** (**expression statement**) hangi token'larla **başlayamayacağını** açıkça yazar. Bu listenin ilk elemanı `{` işaretidir (diğerleri `function`, `async function`, `class` ve `let [`). Kural şöyle okunur: "Deyim beklenen yerde `{` görürsen bunu ifade olarak deneme, blok olarak oku." Böylece dilbilgisi hiçbir zaman iki yorum arasında kalmaz; ama bu kesinliğin bedeli, kodu yazanın niyetiyle motorun okuyuşunun ayrışabilmesidir.

```js
{ a: 1 }        // ✓ geçerli ama nesne DEĞİL: a: bir etiket (label), 1 bir ifade deyimi
{ a: 1, b: 2 }  // SyntaxError: Unexpected token ':'
```

İkinci satırda motor `a:` kısmını etiket, `1, b` kısmını virgül operatörlü bir ifade olarak okur; ardından gelen `: 2` hiçbir kurala uymaz. Etiketler [Kod blokları](./code-blocks) sayfasında anlatılır.

### `{} + []` neden 0 verir?

İnternette sık paylaşılan bir örnek, bu kuralın sonucudur:

```js
eval('{} + []')   // → 0
eval('({} + [])') // → '[object Object]'
```

İlk satırda deyim `{` ile başladığı için `{}` boş bir **bloktur** ve hiçbir şey yapmaz. Geriye `+[]` ifadesi kalır: tekli artı (**unary plus**) boş diziyi sayıya çevirir ve sonuç `0` olur. İkinci satırda parantez bir ifade konumu açtığı için `{}` boş bir **nesnedir**; nesne ile dizi `+` ile toplanınca ikisi de metne çevrilip birleştirilir.

::: info Konsollar size yardım eder, dosyalar etmez
Chrome DevTools konsolu ve Node.js REPL, `{` ile başlayıp `}` ile biten bir girdiyi kolaylık olsun diye önce parantez içine alarak dener. Bu yüzden konsola `{ a: 1, b: 2 }` yazdığınızda bir nesne görürsünüz. Aynı satırı bir `.js` dosyasına yazıp çalıştırdığınızda ise `SyntaxError` alırsınız. Sözdizimi denerken bu farkı unutmayın; emin olmak için kodu bir dosyada ya da `eval` içinde çalıştırın.
:::

### Ok fonksiyonundan nesne döndürmek

Ok fonksiyonunun kısa gövdesi için de benzer bir kural vardır: kısa gövde `{` ile başlayamaz. `=>` işaretinden sonra `{` gelirse motor blok gövdeye geçer. Bu, ok fonksiyonlarındaki en yaygın hatalardan birine yol açar ve bazen **hiç hata vermez**:

```js
const olustur = () => { ad: 'Ada' }
console.log(olustur()) // → undefined (gövde bir blok; ad: bir etiket)

const olusturIki = () => { ad: 'Ada', yas: 36 } // SyntaxError: Unexpected token ':'

const dogru = () => ({ ad: 'Ada', yas: 36 })
console.log(dogru()) // → { ad: 'Ada', yas: 36 }
```

Nesneyi parantez içine almak gövdenin `(` ile başlamasını sağlar; parantezin içi bir ifade konumu olduğu için `{` artık nesne değişmezi olarak okunur. Dizi yöntemleriyle çalışırken bu kalıbı sık kullanırsınız:

```js
const sayilar = [1, 2]

sayilar.map(x => { deger: x })   // → [undefined, undefined] ✗
sayilar.map(x => ({ deger: x })) // → [{ deger: 1 }, { deger: 2 }] ✓
```

### `return` ile süslü parantez aynı satırda olmalı

`return` anahtar sözcüğünden sonra satır sonu gelirse motor oraya otomatik olarak noktalı virgül koyar (`return` bir **kısıtlı üretimdir**, **restricted production**). Alt satırdaki süslü parantez artık nesne değil, ulaşılamayan bir bloktur:

```js
function ayarlar() {
  return
  {
    tema: 'koyu'
  }
}

console.log(ayarlar()) // → undefined
```

Motor bu kodu `return; { tema: 'koyu' }` olarak okur. Ayrıntılar [Otomatik noktalı virgül ekleme (ASI)](./asi) sayfasındadır. JavaScript topluluğunun açılış süslü parantezini neredeyse her zaman satırın sonuna yazmasının (**K&R tarzı**, **one true brace style**) bir nedeni de budur. Açılış parantezini ayrı satıra yazan **Allman tarzı** C# gibi dillerde yaygındır ama JavaScript'te `return` ile birlikte kullanıldığında bu hataya yol açar.

```js
function ayarlar() {
  return {        // ✓ süslü parantez return ile aynı satırda
    tema: 'koyu'
  }
}
```

## Eşleşme ve hata mesajları

Her `{` karşılık gelen bir `}` ile kapanmalıdır. Ayrıştırıcı süslü parantezleri bir **yığın** (**stack**) mantığıyla eşler: en son açılan, ilk kapanır. Eşleşme bozulduğunda alacağınız hatalar şunlardır (mesajlar V8'e aittir; diğer motorların sözcükleri farklıdır):

```js
function f() {
  if (true) {
    console.log(1)
}
// SyntaxError: Unexpected end of input  (kapanmamış bir { kaldı)
```

```js
function g() {
}
}
// SyntaxError: Unexpected token '}'  (açılmamış bir } var)
```

::: tip Hatanın gerçek yerini bulmak
"Unexpected end of input" hatası dosyanın sonunu gösterir, ama asıl eksik süslü parantez çok daha yukarıda olabilir. Editörünüzün parantez eşleme (**bracket matching**) ve renklendirme (**bracket pair colorization**) özelliklerini açın; Prettier gibi bir biçimlendiricinin girintiyi yeniden düzenlemesi de eksik parantezin yerini hemen gösterir: girintinin beklenmedik biçimde kaydığı yer, hatanın yeridir.
:::

::: details JSX'teki süslü parantezler
React ile yazılan JSX kodunda `<p>{ad}</p>` gibi süslü parantezler görürsünüz. JSX, ECMAScript'in parçası değildir; Babel, TypeScript ya da esbuild gibi araçlar bu kodu tarayıcıya gitmeden önce sıradan JavaScript'e çevirir. JSX'teki süslü parantez "buraya bir JavaScript ifadesi gelecek" demektir ve bu sayfadaki kuralların hiçbirine tabi değildir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Süslü parantez | Curly brace | `{` ve `}` işaretleri. |
| Noktalama işareti | Punctuator | Lexer'ın ürettiği, operatör ve ayraçları kapsayan token türü. |
| Blok deyimi | Block statement | Deyimleri gruplayan ve blok kapsamı açan `{ }`. |
| Nesne değişmezi | Object literal / object initializer | Yeni bir nesne oluşturan `{ anahtar: değer }` ifadesi. |
| Kısaltılmış özellik | Shorthand property | `{ ad }` yazımı; `{ ad: ad }` ile aynıdır. |
| Sondaki virgül | Trailing comma | Son elemandan sonra yazılan, yok sayılan virgül. |
| Fonksiyon gövdesi | Function body | Fonksiyonun çalışacak deyimlerini içeren süslü parantezler. |
| Kısa gövde | Concise body | Ok fonksiyonunun süslü parantezsiz, tek ifadelik gövdesi. |
| Sınıf gövdesi | Class body | Sınıf üyelerini içeren, virgülsüz süslü parantezler. |
| Statik başlatma bloğu | Static initialization block | Sınıf içinde `static { }` ile yazılan, sınıf tanımlanırken bir kez çalışan blok. |
| Case bloğu | Case block | `switch` deyiminin `case` dallarını içeren gövde. |
| Yapı bozma | Destructuring | Nesne ya da dizinin parçalarını değişkenlere ayırma. |
| Kalıp | Pattern | Yapı bozmanın sol tarafındaki yapı. |
| Adlandırılmış içe aktarma | Named import | `import { a } from …` biçimindeki içe aktarma. |
| Yerine koyma | Substitution | Şablon dizgisindeki `${ }` bölümü. |
| Niceleyici | Quantifier | Düzenli ifadede tekrar sayısını belirten `{n,m}` gibi yapı. |
| Etiket | Label | Bir deyimin önüne `ad:` biçiminde yazılan ad. |
| Hedef sembol | Goal symbol | Lexer'a hangi token'ların beklendiğini söyleyen dilbilgisi başlangıç sembolü. |
| Kısıtlı üretim | Restricted production | İçinde satır sonuna izin verilmeyen dilbilgisi kuralı (`return` gibi). |

## Özet

::: tip Özet
- `{` ve `}` lexer için yalnızca noktalama işaretidir; anlamlarını ayrıştırıcı, işaretin yazıldığı yere bakarak belirler.
- Deyim beklenen yerde `{` her zaman blok başlatır; ifade beklenen yerde nesne değişmezi başlatır.
- Fonksiyon, sınıf, `switch`, `try`/`catch`/`finally` gövdelerinde süslü parantez zorunludur; `if`, `for`, `while` gövdelerinde isteğe bağlıdır ama girinti tuzağına karşı kullanılması önerilir.
- Sınıf gövdesinde üyeler arasına virgül konmaz; nesne değişmezinde konur.
- Bildirim ya da atamanın sol tarafındaki süslü parantez yapı bozma kalıbıdır; atama biçiminde `({ a } = o)` gibi parantez gerekir.
- `import`/`export` listesi nesne değildir: yeniden adlandırma `as` ile yapılır.
- `${ }` yalnızca ters tırnaklı şablonlarda çalışır; düzenli ifadede `{n,m}` niceleyicidir; `\u{...}` bir Unicode kod noktası üretir.
- Ok fonksiyonundan nesne döndürmek için nesneyi parantez içine alın: `() => ({ a: 1 })`.
- `return` ile döndürülen nesnenin `{` işaretini `return` ile aynı satıra yazın.
:::

## Kaynaklar

- [MDN: Block statement](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/block)
- [MDN: Object initializer](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/Object_initializer)
- [MDN: Destructuring assignment](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment)
- [MDN: Arrow function expressions](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/Arrow_functions)
- [MDN: Template literals](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Template_literals)
- [MDN: Quantifiers](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Regular_expressions/Quantifiers)
- [MDN: import](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/import)
- [ECMA-262: Block](https://tc39.es/ecma262/#sec-block)
- [ECMA-262: Object Initializer](https://tc39.es/ecma262/#sec-object-initializer)
- [ECMA-262: Expression Statement](https://tc39.es/ecma262/#sec-expression-statement)
- [ECMA-262: Lexical Grammar](https://tc39.es/ecma262/#sec-ecmascript-language-lexical-grammar)
- [javascript.info: Objects](https://javascript.info/object)
