---
title: '"use strict" yönergesi'
description: 'Yönergenin yazılışı, yönerge önsözü, dosya ve fonksiyon kapsamı, modüllerde ve sınıflarda kendiliğinden açılan katı mod, eval ve Function kuralları, dosya birleştirme tuzağı, basit olmayan parametre listesi yasağı, Node.js ve paketleyici gerçekleri ve katı modun nasıl test edileceği.'
---

# "use strict" yönergesi

`"use strict"`, bir betiği ya da fonksiyonu [katı moda (strict mode)](./strict-mode) geçiren **yönergedir** (**directive**). Görünüşte sıradan bir metin değeridir; ama kodun en başında, belirli kurallara uyarak yazıldığında motor onu bir talimat olarak okur. Bu sayfa yönergenin nereye, nasıl yazılacağını, neyi kapsadığını ve hangi durumlarda hiç yazmanıza gerek olmadığını anlatır.

::: info Bu konuda
- Yönergenin neden bir metin değeri olarak tasarlandığı
- Yönerge önsözü (**directive prologue**) ve yönergenin geçerli sayılma koşulları
- Dosya kapsamı ve fonksiyon kapsamı; iç içe fonksiyonlarda kalıtım
- Kendiliğinden katı olan kodlar: modüller, sınıflar, `eval`, `Function`
- Basit olmayan parametre listesiyle yönerge yasağı (ES2016)
- Dosya birleştirme tuzağı ve paketleyicilerin (**bundler**) davranışı
- Tarayıcıda, Node.js'te ve TypeScript'te pratik durum
- Bir kodun katı modda çalışıp çalışmadığını test etmek
:::

## Neden bir metin?

ES5 (2009) katı modu tasarlarken bir sorunla karşılaştı: katı modu açan işaret, onu tanımayan **eski motorlarda hata vermemeliydi**. Yeni bir anahtar sözcük (örneğin `strict;`) ya da yeni bir sözdizimi eski motorlarda `SyntaxError` üretir ve bütün betiği çalışmaz hale getirirdi.

Çözüm, dilde zaten geçerli olan bir yapıyı kullanmaktı: tek başına duran bir metin değeri. `'use strict'` aslında bir **ifade deyimidir** (**expression statement**): bir metin değeri üretir ve sonucu hiçbir yere atanmadığı için hiçbir şey yapmaz. ES3 motoru bu satırı okur, değerini hesaplar ve geçer. ES5 ve sonrasını uygulayan motor ise aynı satırı tanır ve katı modu açar.

```js
'use strict'  // ES5+ motor: katı mod açılır
              // ES3 motor: zararsız bir metin değeri, hiçbir şey yapmaz
```

Bu tasarım sayesinde aynı dosya hem eski hem yeni tarayıcılarda çalışabildi. Bedeli ise yönergenin yerinin ve yazılışının çok katı kurallara bağlı olmasıdır; aşağıdaki bölümler bu kuralları anlatır.

## Yönerge önsözü

ECMA-262, bir betiğin ya da fonksiyon gövdesinin **en başındaki** ardışık metin deyimlerine **yönerge önsözü** (**directive prologue**) adını verir. Önsözdeki her deyim bir **yönergedir**. Önsöz, metin değerinden oluşmayan ilk deyimle biter.

Önsözdeki metinlerden biri tam olarak `'use strict'` ya da `"use strict"` ise bu bir **katı mod yönergesidir** (**Use Strict Directive**) ve önsözün ait olduğu kodun tamamı katı moda geçer.

<DirectivePrologueDiagram />

```js
// Yorumlar ve boş satırlar önsözü bozmaz.

'use strict'          // ✓ önsözde: katı mod açık

const sayi = 1
```

```js
'use asm'             // önsözde başka bir yönerge (motor tanımasa da sorun değil)
'use strict'          // ✓ hala önsözde: katı mod açık
```

```js
const sayi = 1
'use strict'          // ✗ önsöz bitmişti: bu sadece bir metin değeri, katı mod kapalı
```

### Geçerli sayılma koşulları

Yönergenin tanınması için metin **karakteri karakterine** `use strict` olmalı ve tek başına bir deyim oluşturmalıdır:

| Yazım | Katı mod açılır mı? | Neden? |
| --- | --- | --- |
| `'use strict'` | Evet | Tek tırnaklı metin değeri |
| `"use strict";` | Evet | Çift tırnaklı; noktalı virgül isteğe bağlı |
| `'use strict'` (hemen ardından yeni satırda başka deyim) | Evet | ASI deyimi sonlandırır |
| `'Use Strict'` | Hayır | Büyük-küçük harf duyarlıdır |
| `'use  strict'` | Hayır | Fazladan boşluk var |
| `'use\x20strict'` | Hayır | Kaçış dizisi içeren metin yönerge sayılmaz |
| `` `use strict` `` | Hayır | Şablon metni (**template literal**) bir metin değeri (**string literal**) değildir |
| `('use strict')` | Hayır | Parantezli ifade, metin değeri değildir |
| `'use strict' + ''` | Hayır | Deyimin tamamı metin değeri olmalıdır |
| `'use strict'.length` | Hayır | Aynı nedenle |

Kaçış dizisi kuralı ilginçtir: `'use\x20strict'` çalışma anında `'use strict'` ile **aynı değeri** üretir, ama yönerge değildir. Çünkü standart, yönergeyi metnin değerine değil, **kaynak koddaki yazılışına** bakarak tanır. Motor bu kararı kod çalışmadan, ayrıştırma sırasında verir.

::: warning Satır başındaki ayraç tuzağı
Noktalı virgül kullanmıyorsanız yönergeden sonraki satır `(`, `[` ya da `` ` `` ile başlamamalıdır. Aksi halde ASI devreye girmez ve iki satır tek ifade olarak okunur:

```js
'use strict'
;[1, 2].forEach(n => console.log(n)) // ✓ baştaki ; satırları ayırır
```

Noktalı virgül olmadan iki satır `'use strict'[1, 2].forEach(...)` biçiminde tek ifade olarak okunur. Deyim artık tek başına bir metin değeri olmadığı için yönerge sayılmaz ve katı mod açılmaz. Bu örnekte üstelik `'use strict'[2]` ifadesi `'s'` harfini verdiği için `TypeError` da alırsınız; ama başka bir yazımda hata çıkmayabilir ve katı modun kapalı kaldığını fark etmeyebilirsiniz. Ayrıntılar: [Otomatik noktalı virgül ekleme (ASI)](./asi).
:::

### Önsözdeki diğer yönergeler

Standart yalnızca `'use strict'` yönergesine anlam verir. Ama önsöz mekanizması başka araçlar tarafından da kullanılır:

- `'use asm'`: asm.js (2013) kodunu işaretlerdi; bugün tarihi bir örnektir.
- `'use client'` ve `'use server'`: React Server Components ve onu kullanan çatıların (Next.js gibi) koyduğu kurallardır. Motor için anlamsız bir metin değeridir; anlamını **paketleyici** (**bundler**) verir.

Bu yönergeler de önsözde olmalıdır; aynı önsözde `'use strict'` ile birlikte bulunabilirler.

::: details Önsözdeki eski sekizli kaçışlar
Katı mod, `'\012'` gibi eski sekizli kaçış dizilerini yasaklar. Peki bu kaçış, `'use strict'`'ten **önce**, aynı önsözdeki bir metinde geçerse? Standart açıktır: önsözde katı mod yönergesi varsa önsözün tamamı katı mod kodudur ve bu bir `SyntaxError`'dır. Motor, yönergeyi görünce önceki metinleri de yeniden denetlemek zorundadır.

```js
'\012'
'use strict'
// SyntaxError: Octal escape sequences are not allowed in strict mode.
```
:::

## Kapsam: dosya ve fonksiyon

Yönergenin etkisi, içinde bulunduğu önsözün ait olduğu kodla sınırlıdır.

**Dosya düzeyinde**: Bir klasik betiğin (**script**) en başındaki yönerge bütün betiği, içindeki bütün fonksiyonlar dahil, katı moda geçirir.

**Fonksiyon düzeyinde**: Bir fonksiyon gövdesinin en başındaki yönerge yalnızca o fonksiyonu ve onun içinde tanımlanan fonksiyonları katı moda geçirir. Dışarıdaki kod gevşek kalır.

```js
// Bu dosya gevşek modda

function gevsek() {
  return this === undefined
}

function kati() {
  'use strict'
  function ic() {
    return this === undefined // ic de katı: kalıtım
  }
  return ic()
}

console.log(gevsek()) // → false (this === globalThis)
console.log(kati())   // → true
```

<StrictScopeDiagram />

Üç kural akılda tutulmalıdır:

1. **Katılık içeri doğru kalıtılır.** Katı kodun içinde tanımlanan her fonksiyon, ok fonksiyonu, metot ve sınıf katıdır.
2. **Katılık dışarı sızmaz.** Bir fonksiyonun içindeki yönerge, o fonksiyonun dışını etkilemez.
3. **Katılık kapatılamaz.** Katı kodun içinde gevşek bir bölge açmanın yolu yoktur.

### Bloklarda yönerge olmaz

Yönerge önsözü yalnızca betiklerin, modüllerin ve fonksiyon gövdelerinin başında vardır. Bir blok (`{ }`), `if` gövdesi ya da sınıf gövdesi önsöz taşımaz:

```js
if (true) {
  'use strict' // ✗ etkisiz: sıradan bir metin değeri
  sayac = 1    // gevşek modda: küresel 'sayac' oluşur, hata yok
}
```

### Yönerge, fonksiyonun başını da kapsar

Fonksiyon gövdesindeki yönerge, fonksiyonun **adını ve parametrelerini** de katı kurallara bağlar; oysa bunlar gövdeden önce yazılmıştır:

```js
function f(a, a) {
  'use strict'
}
// SyntaxError: Duplicate parameter name not allowed in this context

function eval() {
  'use strict'
}
// SyntaxError: Unexpected eval or arguments in strict mode
```

Bu, ayrıştırıcının parametreleri okuduktan sonra gövdedeki yönergeyi görünce **geri dönüp** onları yeniden denetlemesini gerektirir. Bu geriye dönük denetim, bir sonraki bölümdeki yasağın da nedenidir.

## Basit olmayan parametre listesi yasağı

ES2016'dan beri, parametre listesi **basit olmayan** (**non-simple parameter list**) bir fonksiyon gövdesinde `'use strict'` yazamazsınız. Basit olmayan liste; varsayılan değer, kalan parametre (`...`) ya da yapı bozma içeren listedir:

```js
function f(a = 1) {
  'use strict'
}
// SyntaxError: Illegal 'use strict' directive in function with non-simple parameter list

const g = (...sayilar) => {
  'use strict'
}
// SyntaxError: (aynı hata)

function h({ ad }) {
  'use strict'
}
// SyntaxError: (aynı hata)
```

**Neden?** Varsayılan değerler kod içerir ve bu kod fonksiyon çağrıldığında çalışır. Varsayılan değer ifadesinin katı modda mı yoksa gevşek modda mı ayrıştırılacağı, gövdedeki yönergeye bağlı olurdu; ama ayrıştırıcı o yönergeye ancak parametreleri bitirdikten sonra ulaşır. Geri dönüp karmaşık ifadeleri farklı kurallarla yeniden ayrıştırmak hem motorlar için zor hem de hataya açıktı. TC39 belirsizliği kökten kaldırmak için bu birleşimi yasakladı.

**Çözüm**: Yönergeyi bir üst düzeye, dosyanın başına taşıyın; ya da fonksiyonu katı bir dış fonksiyonun içine alın. Modül kullanıyorsanız sorun yoktur; modül zaten katıdır.

```js
'use strict' // ✓ dosya başında

function f(a = 1) {
  return a
}
```

## Kendiliğinden katı olan kodlar

ECMA-262 hangi kodun katı mod kodu (**strict mode code**) olduğunu açıkça listeler. Yönerge yazmanıza gerek kalmayan durumlar şunlardır:

| Kod türü | Katı mı? | Not |
| --- | --- | --- |
| ES modülü (ES2015) | Her zaman | `type="module"`, `.mjs`, `"type": "module"`. Yönerge yazmak zararsız ama gereksizdir. |
| Sınıf bildirimi ve sınıf ifadesi (ES2015) | Her zaman | `extends` ifadesi, hesaplanmış adlar ve bütün metotlar dahil. |
| Katı koddaki doğrudan `eval` | Evet | `eval('...')` çağrısı katı kodun içindeyse. |
| Dolaylı `eval` | Yalnızca metin yönergeyle başlarsa | `(0, eval)('...')`, `globalThis.eval('...')` küresel kapsamda ve gevşek çalışır. |
| `new Function(...)` | Yalnızca gövde yönergeyle başlarsa | Katı kodun içinde oluşturulsa bile kalıtım yoktur. |
| Katı kod içindeki fonksiyon | Evet | İçeri doğru kalıtım. |
| Klasik betik, CommonJS dosyası | Hayır | Yönerge yazılmadıkça gevşektir. |

```js
class Sayac {
  artir() {
    return this // sınıf gövdesi katıdır
  }
}

const artir = new Sayac().artir
console.log(artir()) // → undefined (gevşek modda globalThis olurdu)
```

```js
'use strict'

const f = new Function('return this')
console.log(f() === globalThis) // → true: Function gövdesi katılığı kalıtmaz

const g = new Function("'use strict'; return this")
console.log(g()) // → undefined
```

::: warning Gevşek kalan yerler
Katı bir dosyanın içinden bile gevşek kod çalışabilir: `new Function(...)` gövdeleri, dolaylı `eval`, `setTimeout('kod metni')` gibi metin alan zamanlayıcılar ve HTML'deki `onclick="..."` gibi satır içi olay işleyicileri kendi başına değerlendirilir. Bu yapıları zaten kullanmamanız önerilir; kullanıyorsanız gevşek modda çalıştıklarını bilin.
:::

## Dosya birleştirme tuzağı

2010'larda performans için birçok küçük betik tek dosyada birleştirilirdi (**concatenation**). Dosya düzeyindeki yönerge bu işlemde iki farklı biçimde sorun çıkarır:

<StrictConcatTrapDiagram />

- **Katı dosya önce gelirse**: Birleşik dosyanın başındaki `'use strict'`, gevşek yazılmış ikinci dosyayı da katı moda geçirir. İkinci dosyada `with`, `010` ya da bildirilmemiş atama varsa birleşik dosya ya hiç çalışmaz ya da çalışırken kırılır.
- **Gevşek dosya önce gelirse**: İkinci dosyanın yönergesi artık dosyanın başında değildir; önsöz bitmiştir. Katı olması beklenen kod sessizce gevşek çalışır. Hata yoktur, ama katı modun koruması da yoktur.

Eski çözüm, her dosyayı **hemen çağrılan bir fonksiyon ifadesine** (**immediately invoked function expression**, IIFE) sarmak ve yönergeyi fonksiyon düzeyinde yazmaktı:

```js
;(function () {
  'use strict'
  // dosyanın bütün kodu burada; katılık dışarı taşmaz, dışarıdan da etkilenmez
})()
```

Baştaki `;`, bir önceki dosya noktalı virgülsüz bitmişse iki dosyanın tek ifade gibi okunmasını önleyen **savunmacı noktalı virgüldür**.

::: tip Bugün paketleyiciler bu işi yapar
Modern projelerde dosyaları elle birleştirmezsiniz. Rollup, esbuild, webpack ve Vite gibi paketleyiciler ES modülleriyle çalışır ve her modülün kapsamını korur. Çıktı ES modülü biçimindeyse yönerge gerekmez, çünkü çıktı da bir modüldür. Çıktı klasik betik ya da CommonJS biçimindeyse paketleyiciler genellikle katılığı korumak için çıktıya kendileri `'use strict'` ekler (Rollup'ta `output.strict` ayarı, varsayılanı `true`). Paketleyicinizin ürettiği dosyanın başına bakarak bunu doğrulayabilirsiniz.
:::

## Ortamlara göre pratik durum

| Ortam | Varsayılan | Katı mod için |
| --- | --- | --- |
| Tarayıcı, klasik `<script>` | Gevşek | Her `<script>` öğesinin başına ayrı ayrı yönerge yazın; her öğe ayrı bir betiktir, yönerge bir sonrakine geçmez. |
| Tarayıcı, `<script type="module">` | Katı | Bir şey gerekmez. |
| Tarayıcı konsolu (DevTools) | Gevşek | Kodu `(() => { 'use strict'; ... })()` içine alın. |
| Node.js, CommonJS (`.cjs` ya da `"type"` yoksa `.js`) | Gevşek | Dosya başına yönerge yazın. |
| Node.js, ES modülü (`.mjs` ya da `"type": "module"`) | Katı | Bir şey gerekmez. |
| Node.js REPL | Gevşek | Konsoldaki gibi fonksiyona sarın. |
| TypeScript | `alwaysStrict` açıksa katı | `strict: true` bu ayarı da açar; derleyici dosyaları katı kurallarla denetler ve ES modülü olmayan çıktılara (klasik betik, CommonJS) yönergeyi ekler. |

Satır içi `<script>` etiketleri için örnek:

```html
<script>
  'use strict'
  // bu betik katı
</script>
<script>
  // bu betik GEVŞEK: önceki etiketin yönergesi buraya geçmez
</script>
```

::: info Node.js'te CommonJS neden gevşek?
Node.js, her CommonJS dosyasını görünmez bir fonksiyonun içine sararak çalıştırır (modül sarmalayıcı, **module wrapper**). Dosyanın başındaki `'use strict'` aslında bu fonksiyonun gövdesinin başına denk gelir; bu yüzden fonksiyon düzeyinde bir yönerge gibi çalışır ve yalnızca o dosyayı etkiler. Klasik betik birleştirme tuzağı burada yaşanmaz. Ayrıntılar: [Betik yapısı (Script Structure)](./script-structure) ve [Node.js Runtime](../01-introduction/nodejs-runtime).
:::

## Katı modu test etmek

Kodun o anda katı modda çalışıp çalışmadığını öğrenmenin en güvenilir yolu, düz çağrılan bir fonksiyonun `this` değerine bakmaktır. İç fonksiyon, çevresindeki kodun katılığını kalıtır:

```js
const katiMi = (function () {
  return this === undefined
})()

console.log(katiMi) // gevşek kodda → false, katı kodda → true
```

Modül olup olmadığını anlamak için üst düzeydeki `this`'e de bakabilirsiniz: modülde üst düzey `this` `undefined`'dır, klasik betikte küresel nesnedir.

Katı modun gerçekten açık olduğunu görmenin pratik yolu, bilerek bir katı mod hatası tetiklemektir:

```js
'use strict'
try {
  undefined = 1
  console.log('gevşek mod: atama sessizce yok sayıldı')
} catch (hata) {
  console.log('katı mod:', hata.constructor.name) // → katı mod: TypeError
}
```

::: tip Test kodunda yönergeyi unutmayın
Bir kütüphanenin katı modda doğru çalıştığını doğrulamak istiyorsanız test dosyalarınızı da modül olarak (ya da yönergeyle) yazın. Gevşek bir test dosyası, katı moda özgü hataları gizleyebilir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Yönerge | Directive | Önsözdeki, motora ya da araca talimat veren metin deyimi. |
| Yönerge önsözü | Directive prologue | Betiğin, modülün ya da fonksiyon gövdesinin başındaki ardışık metin deyimleri. |
| Katı mod yönergesi | Use Strict Directive | Önsözdeki, tam olarak `use strict` yazan metin. |
| İfade deyimi | Expression statement | Bir ifadeden oluşan deyim; sonucu kullanılmayabilir. |
| Metin değeri | String literal | Tırnak içinde yazılmış metin: `'abc'`, `"abc"`. |
| Şablon metni | Template literal | Ters tırnakla yazılan metin: `` `abc` ``. |
| Basit olmayan parametre listesi | Non-simple parameter list | Varsayılan değer, kalan parametre ya da yapı bozma içeren parametre listesi. |
| Doğrudan / dolaylı eval | Direct / indirect eval | `eval(...)` adıyla doğrudan çağrı / başka bir yoldan yapılan çağrı. |
| Hemen çağrılan fonksiyon ifadesi | IIFE | Tanımlandığı yerde çağrılan, kendi kapsamını oluşturan fonksiyon ifadesi. |
| Dosya birleştirme | Concatenation | Birden çok betiği tek dosyada art arda eklemek. |
| Paketleyici | Bundler | Modülleri çözüp dağıtıma hazır dosyalar üreten araç (Rollup, esbuild, webpack, Vite). |
| Modül sarmalayıcı | Module wrapper | Node.js'in her CommonJS dosyasını sardığı görünmez fonksiyon. |

## Özet

::: tip Özet
- `'use strict'`, eski motorlarda zararsız bir metin değeri olduğu için yönerge olarak seçildi; ES5+ motorlar onu tanıyıp katı modu açar.
- Yönerge yalnızca betiğin ya da fonksiyon gövdesinin başındaki **yönerge önsözünde** geçerlidir. Önünde yalnızca yorumlar, boşluklar ve başka yönergeler olabilir.
- Yazılış birebir olmalıdır: büyük harf, kaçış dizisi, ters tırnak ya da parantez yönergeyi geçersiz kılar ve katı mod sessizce açılmaz.
- Katılık içeri kalıtılır, dışarı sızmaz, kapatılamaz. Bloklarda ve sınıf gövdelerinde yönerge önsözü yoktur.
- Modüller ve sınıflar her zaman katıdır; `new Function` ve dolaylı `eval` katılığı kalıtmaz.
- Basit olmayan parametre listesi olan fonksiyonda yönerge yasaktır (ES2016); yönergeyi dışarı taşıyın.
- Dosya birleştirme katılığı bozabilir; IIFE ya da modül ve paketleyici kullanın.
:::

## Kaynaklar

- [MDN: Strict mode](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Strict_mode)
- [ECMA-262: Directive Prologues and the Use Strict Directive](https://tc39.es/ecma262/#sec-directive-prologues-and-the-use-strict-directive)
- [ECMA-262: Strict mode code](https://tc39.es/ecma262/#sec-strict-mode-code)
- [MDN: Errors: "use strict" not allowed in function with non-simple parameters](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Errors/Strict_non_simple_params)
- [javascript.info: The modern mode, "use strict"](https://javascript.info/strict-mode)
- [Node.js: Modules: CommonJS modules](https://nodejs.org/api/modules.html)
