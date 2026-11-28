---
title: Betik yapısı (Script Structure)
description: Bir JavaScript dosyasının tipik bölümleri, ECMA-262'nin Script ve Module hedefleri, ortamın dosyayı nasıl sınıflandırdığı, iki hedef arasındaki farklar, üst düzey kod, küresel kapsam ve küresel nesne, CommonJS sarmalayıcısı ve dosya düzeni önerileri.
---

# Betik yapısı (Script Structure)

Bir JavaScript dosyası, motorun baştan sona okuduğu bir deyimler dizisidir. Ama aynı metin, ortamın onu nasıl yüklediğine göre iki farklı biçimde ayrıştırılabilir: **klasik betik** (**script**) ya da **modül** (**module**) olarak. Bu sayfa bir dosyanın hangi bölümlerden oluştuğunu, bu iki türün birbirinden nasıl ayrıldığını ve dosyanın en dış katmanında, yani **üst düzeyde** (**top level**) yazılan kodun nerede yaşadığını anlatır.

::: info Bu konuda
- Bir dosyanın tipik bölümleri ve hangilerinin yerinin zorunlu olduğu
- ECMA-262'nin iki hedef sembolü: `Script` ve `Module`
- Tarayıcının ve Node.js'in bir dosyayı betik mi modül mü sayacağına nasıl karar verdiği
- İki hedef arasındaki bütün farklar
- Üst düzey kod ve yan etkiler
- Küresel kapsam, küresel nesne ve `globalThis`; `var` ile `let` arasındaki küresel fark
- Klasik betiklerin ortak kapsamından doğan çakışmalar
- Node.js'in CommonJS sarmalayıcısı
- İyi bir dosya düzeni için öneriler
:::

## Bir dosyanın bölümleri

Küçük bir Node.js komut satırı aracının giriş dosyası, bir JavaScript dosyasında görebileceğiniz bölümlerin neredeyse hepsini içerir:

```js
#!/usr/bin/env node
/*!
 * satir-say v1.0.0 | MIT Lisansı
 * Bir metin dosyasındaki satırları sayar.
 */

// İçe aktarmalar
import { readFile } from 'node:fs/promises'
import { bicimlendir } from './bicim.js'

// Sabitler ve ayarlar
const VARSAYILAN_DOSYA = 'notlar.txt'
const SATIR_SONU = '\n'

// Fonksiyonlar
export function satirlariSay(metin) {
  return metin.split(SATIR_SONU).length
}

async function main(dosyaAdi = VARSAYILAN_DOSYA) {
  const metin = await readFile(dosyaAdi, 'utf8')
  console.log(bicimlendir(satirlariSay(metin)))
}

// Ana kod
await main(process.argv[2])
```

<ScriptAnatomyDiagram />

| Sıra | Bölüm | Yeri zorunlu mu? | Açıklama |
| --- | --- | --- | --- |
| 1 | Hashbang (`#!`) | Evet: dosyanın ilk iki karakteri | Unix sistemlerinde dosyanın hangi programla çalıştırılacağını söyler. ES2023'ten beri standarttır; motor onu bir yorum gibi atlar. Ayrıntı: [Yorum satırları (Comments)](./comments). |
| 2 | Başlık yorumu | Hayır | Lisans (`/*! */`), dosyanın amacı, yazar bilgisi. |
| 3 | Yönergeler | Evet: yorumlardan sonraki ilk deyimler | `'use strict'` yalnızca klasik betikte ve CommonJS'de gerekir. Ayrıntı: ["use strict" yönergesi](./use-strict). |
| 4 | İçe aktarmalar | Hayır (gelenek) | `import` bildirimleri modülün üst düzeyinde herhangi bir yerde olabilir, ama her zaman en başa yazılır. |
| 5 | Sabitler ve ayarlar | Hayır | Dosya boyunca kullanılan, değişmeyen değerler. |
| 6 | Fonksiyonlar ve sınıflar | Hayır | Dosyanın asıl işini yapan tanımlar. |
| 7 | Ana kod | Hayır | Dosya yüklendiğinde çalışacak çağrılar: `main()`, olay dinleyicisi ekleme. |
| 8 | Dışa aktarmalar | Hayır | `export { ... }` listesi sona yazılabilir ya da bildirimin önüne `export` konabilir. |

Yalnızca iki bölümün yeri dil tarafından belirlenmiştir: hashbang dosyanın **ilk satırı** olmalıdır, yönergeler de **önsözde** (dosyanın ilk deyimleri) bulunmalıdır. Geri kalan düzen bir gelenektir; ama bu gelenek o kadar yaygındır ki okuyucu dosyayı açtığında neyi nerede bulacağını bilir.

::: warning Hashbang yalnızca en başta
```js
// açıklama
#!/usr/bin/env node // SyntaxError: Invalid or unexpected token
```
Hashbang'den önce boşluk, boş satır ya da yorum bile olmamalıdır. Tarayıcıda çalışan dosyalara hashbang yazmanın bir anlamı yoktur ama hata da vermez.
:::

## İki hedef: Script ve Module

ECMA-262'nin dilbilgisi, bir kaynak metni ayrıştırırken hangi kuralla başlanacağını bir **hedef sembolü** (**goal symbol**) ile belirler. Bir dosya için iki hedef vardır:

- **`Script`**: 1995'ten beri var olan klasik betik. Tarayıcıdaki sıradan `<script>` öğesi, Node.js'teki CommonJS dosyası (sarmalayıcının içinde) ve konsola yazdığınız kod bu hedefle ayrıştırılır.
- **`Module`**: ES2015 ile gelen ES modülü (**ECMAScript module**, ESM). `import` ve `export` yalnızca bu hedefte geçerlidir.

Motor, bir dosyanın hangi hedefle ayrıştırılacağını **metne bakarak tahmin etmez**; bunu motoru çalıştıran ortam (**host**) söyler. Aynı metin iki hedefte farklı sonuç verebilir:

```js
var await = 1        // Script: geçerli    · Module: SyntaxError
<!-- eski yorum      // Script: geçerli    · Module: SyntaxError (Annex B)
import x from './x.js' // Script: SyntaxError · Module: geçerli
```

### Ortam karar verir

<ScriptGoalDiagram />

**Tarayıcıda** karar `<script>` öğesinin `type` niteliğindedir:

```html
<script src="eski.js"></script>                 <!-- Script -->
<script type="module" src="uygulama.js"></script> <!-- Module -->
```

Web Worker'larda aynı seçim `new Worker('isci.js', { type: 'module' })` ile yapılır. Dosya uzantısının tarayıcı için bir önemi yoktur; `.mjs` uzantılı bir dosya da `type="module"` olmadan klasik betik olarak yüklenir.

**Node.js'te** karar şu sırayla verilir:

1. Dosya uzantısı `.mjs` ise ES modülü, `.cjs` ise CommonJS.
2. Uzantı `.js` ise en yakın `package.json` dosyasının `"type"` alanına bakılır: `"module"` ise ES modülü, `"commonjs"` ise CommonJS.
3. `"type"` alanı yoksa varsayılan CommonJS'dir. Node.js 22.7'den (2024) beri, dosya CommonJS olarak ayrıştırılamıyor ve `import`/`export` gibi modül sözdizimi içeriyorsa, Node.js onu ES modülü olarak yeniden dener (**sözdizimi algılama**, **syntax detection**). Bu ek bir ayrıştırma maliyeti getirir ve bir uyarı yazdırır.

```json
{
  "name": "satir-say",
  "type": "module"
}
```

::: tip `"type"` alanını her zaman yazın
Sözdizimi algılamaya güvenmeyin. `package.json` dosyasına `"type": "module"` (ya da `"commonjs"`) yazmak hem belirsizliği ortadan kaldırır hem de Node.js'in dosyayı iki kez ayrıştırmasını önler. Komut satırında metin olarak verdiğiniz kod için `node --input-type=module -e "..."` kullanılır.
:::

### Yanlış hedefin hata mesajları

Bir dosya yanlış hedefle ayrıştırılırsa motor çoğu zaman açık bir mesaj verir:

```js
// Klasik betik olarak yüklenmiş bir dosyada:
import { a } from './a.js'
// SyntaxError: Cannot use import statement outside a module

export const b = 1
// SyntaxError: Unexpected token 'export'

console.log(import.meta.url)
// SyntaxError: Cannot use 'import.meta' outside a module

await fetch('/veri.json')
// SyntaxError: await is only valid in async functions and the top level bodies of modules
```

Bu hataların hepsi ayrıştırma anında, yani dosyanın tek satırı bile çalışmadan önce fırlatılır. Çözüm kodu değiştirmek değil, dosyanın türünü ortama doğru bildirmektir.

::: info Dinamik içe aktarma her iki hedefte çalışır
`import('./a.js')` biçimindeki **dinamik içe aktarma** (**dynamic import**, ES2020) bir bildirim değil, bir `Promise` döndüren ifadedir. Bu yüzden klasik betiklerde ve CommonJS dosyalarında da kullanılabilir.
:::

### Farkların tam listesi

| Özellik | Klasik betik (`Script`) | ES modülü (`Module`) |
| --- | --- | --- |
| Katı mod | Yalnızca yönergeyle | Her zaman |
| `import` / `export` bildirimleri | `SyntaxError` | Geçerli |
| Dinamik `import()` | Geçerli | Geçerli |
| Üst düzey `await` (ES2022) | `SyntaxError` | Geçerli |
| `import.meta` (ES2020) | `SyntaxError` | Geçerli |
| `await` adını tanımlayıcı olarak kullanmak | Geçerli | `SyntaxError` |
| HTML benzeri yorum (`<!--`) | Geçerli (Annex B) | `SyntaxError` |
| Üst düzey `this` | Küresel nesne | `undefined` |
| Üst düzey `var` ve fonksiyon bildirimleri | Küresel nesnenin özelliği olur | Modül kapsamında kalır |
| Üst düzey `let`, `const`, `class` | Bütün betiklerin paylaştığı küresel kapsamda | Modül kapsamında kalır |
| Kaç kez çalışır? | Her yüklendiğinde | Aynı adres için bir kez |
| Tarayıcıda yükleme | Varsayılan olarak ayrıştırıcıyı engeller | Varsayılan olarak ertelenir (`defer` gibi) |
| Başka kökenden yükleme | CORS gerekmez | CORS gerekir |
| `file://` adresinden açılan sayfada | Çalışır | Çalışmaz; yerel sunucu gerekir |

Tarayıcıdaki yükleme farkları [JavaScript ve HTML ilişkisi](../01-introduction/javascript-and-html) sayfasında, çalışma sırasına etkileri [Çalışma sırası (Execution Order)](./execution-order) konusunda anlatılır.

## Üst düzey kod

Hiçbir fonksiyonun ya da sınıfın gövdesinde olmayan, dosyanın en dış katmanındaki kod **üst düzey koddur** (**top-level code**). Bu kod dosya yüklendiğinde **bir kez**, yukarıdan aşağıya çalışır.

```js
// üst düzey: dosya yüklenince çalışır
const BASLANGIC = Date.now()

function sure() {
  // fonksiyon gövdesi: yalnızca sure() çağrılınca çalışır
  return Date.now() - BASLANGIC
}

console.log('yüklendi') // üst düzey: yan etki
```

Üst düzeyde yalnızca bildirim yapmayan, dış dünyayı değiştiren kod (konsola yazmak, DOM'u değiştirmek, ağ isteği atmak, küresel bir değer ayarlamak) **yan etki** (**side effect**) üretir. Bir modülün yan etkileri, o modül **ilk kez içe aktarıldığında** çalışır; sonraki içe aktarmalar aynı, zaten çalışmış modülü kullanır:

```js
// sayac.js
console.log('sayac.js çalıştı')
export let deger = 0
export function artir() { deger++ }
```

```js
// main.js
import { artir, deger } from './sayac.js' // → sayac.js çalıştı
import './sayac.js'                        // tekrar çalışmaz

artir()
console.log(deger) // → 1
```

::: tip Üst düzeyi ince tutun
Üst düzeyde yalnızca içe aktarmalar, sabitler, fonksiyon ve sınıf tanımları ve tek bir başlatma çağrısı (`main()` ya da `baslat()`) bulunsun. Kütüphane dosyalarında yan etki hiç olmasın. Böylece dosyayı test etmek için içe aktardığınızda istenmeyen işler çalışmaz ve paketleyiciler kullanılmayan kodu güvenle atabilir (**ağaç sallama**, **tree shaking**).
:::

## Küresel kapsam

Her JavaScript ortamında bir **küresel kapsam** (**global scope**) ve bir **küresel nesne** (**global object**) vardır. Küresel nesne, `Math`, `JSON`, `Array`, `setTimeout` gibi yerleşik değerlerin özellik olarak durduğu nesnedir. Ortama göre farklı adları vardır: tarayıcıda `window` (ve `self`), Web Worker'da `self`, Node.js'te `global`. ES2020'den beri her ortamda geçerli ortak ad `globalThis`'tir.

```js
console.log(globalThis === window) // tarayıcıda → true
console.log(globalThis === global) // Node.js'te → true
console.log(globalThis.Math === Math) // → true
```

### Küresel kapsamın iki katmanı

ECMA-262'ye göre küresel kapsam iki katmandan oluşur:

- **Nesne katmanı** (**object environment record**): Küresel nesnenin kendisidir. Yerleşik değerler ve klasik betiğin üst düzeyindeki `var` ve `function` bildirimleri buraya, yani küresel nesnenin özellikleri olarak eklenir.
- **Bildirim katmanı** (**declarative environment record**): Klasik betiğin üst düzeyindeki `let`, `const` ve `class` bildirimleri buraya eklenir. Bunlar küreseldir, yani bütün betikler onları görür, ama küresel nesnenin özelliği **olmazlar**.

<ScriptGlobalScopeDiagram />

```js
// Klasik betik (tarayıcı)
var a = 1
function f() {}
let b = 2
const c = 3
class K {}

console.log(window.a)        // → 1
console.log(typeof window.f) // → 'function'
console.log(window.b)        // → undefined
console.log(window.K)        // → undefined
console.log(b)               // → 2: yine de küresel, her betik görür
```

Modüllerde durum farklıdır: her modülün kendi **modül kapsamı** (**module scope**) vardır. Modülün üst düzeyindeki `var` dahil hiçbir bildirim küresel kapsama eklenmez. Bir değeri başka bir modülle paylaşmanın doğru yolu `export` ve `import`'tur.

```js
// Modül (type="module")
var a = 1
let b = 2
console.log(window.a) // → undefined
console.log(this)     // → undefined
```

### Klasik betikler kapsamı paylaşır

Bir sayfadaki bütün klasik `<script>` öğeleri **aynı** küresel kapsamı paylaşır. Bu hem bir kolaylık hem de bir çakışma kaynağıdır:

```html
<script>
  let sayac = 0
  var surum = '1.0'
</script>
<script>
  sayac++                // ✓ önceki betiğin let değişkenine erişir
  console.log(surum)     // → 1.0
</script>
<script>
  let sayac = 10
  // SyntaxError: Identifier 'sayac' has already been declared
  // Bu betiğin HİÇBİR satırı çalışmaz.
</script>
```

Son betikteki hata dikkat çekicidir: çakışma, betik çalışmaya başlamadan önce, küresel bildirimlerin hazırlandığı aşamada fark edilir ve betiğin tamamı atlanır. Önceki betikler bundan etkilenmez. Bu aşamanın ayrıntısı [Çalışma sırası (Execution Order)](./execution-order) konusundadır.

::: warning Küresel adların gizli sahipleri
Tarayıcının küresel nesnesi zaten yüzlerce özellik taşır ve bazıları sürpriz yapar:

```js
// Klasik betik, tarayıcı
var name = 42
console.log(typeof name) // → 'string': window.name her değeri metne çevirir

var status = false
console.log(status)      // → 'false' (metin): window.status da öyle
```

Ayrıca HTML'de `id` niteliği olan her öğe, aynı adla küresel olarak erişilebilir (**named access on the Window object**): `<div id="sepet">` varsa `sepet` adı o öğeyi gösterir. Bunlara güvenmeyin; adlarınızı modül kapsamında tutun.
:::

### Küresel kirlilikten kaçınmak

Modüllerden önce her klasik betiğin bildirimleri ortak kapsama dökülürdü; iki kütüphanenin aynı adı kullanması birini bozabilirdi. Buna **küresel kirlilik** (**global namespace pollution**) denir. Eski çözüm, kodu **hemen çağrılan bir fonksiyon ifadesine** (**IIFE**) sarmaktı:

```js
;(function () {
  'use strict'
  var gizli = 'yalnızca burada' // fonksiyon kapsamında kalır
  window.Kutuphanem = { surum: '2.0' } // dışarıya bilerek tek bir ad açılır
})()
```

Bugün aynı yalıtımı ES modülleri kendiliğinden sağlar. Yeni kodda IIFE'ye nadiren ihtiyaç duyarsınız.

## CommonJS: Node.js'in sarmalayıcısı

Node.js, ES modüllerinden önce kendi modül sistemini kullanıyordu: **CommonJS** (CJS). `require` ile içe aktarır, `module.exports` ile dışa aktarır. Bu sistem dilin değil, Node.js'in bir özelliğidir ve bir hileye dayanır: Node.js her CommonJS dosyasını çalıştırmadan önce görünmez bir fonksiyonun içine sarar (**modül sarmalayıcı**, **module wrapper**):

```js
;(function (exports, require, module, __filename, __dirname) {
  // dosyanızın içeriği buraya gelir
})
```

Bu sarmalayıcı CommonJS dosyalarının bütün davranışını açıklar:

- `require`, `module`, `__dirname` gibi adlar küresel değildir; fonksiyonun parametreleridir.
- Üst düzey `var` bile küresel nesneye eklenmez, çünkü aslında bir fonksiyonun yerel değişkenidir.
- Üst düzey `this`, `module.exports` nesnesidir.
- Dosya başındaki `'use strict'` fonksiyon gövdesinin başına düşer ve yalnızca o dosyayı etkiler.
- `require` eşzamanlıdır (**synchronous**): dosya o satırda yüklenip çalıştırılır ve sonuç önbelleğe alınır.

```js
// sayac.cjs
var yerel = 1
console.log(this === module.exports) // → true
console.log(globalThis.yerel)        // → undefined

module.exports = { yerel }
```

| Ortam | Hedef | Katı mod | Üst düzey `this` | Üst düzey `var` küresel mi? |
| --- | --- | --- | --- | --- |
| Tarayıcı, klasik `<script>` | Script | Yönergeyle | `window` | Evet |
| Tarayıcı, `<script type="module">` | Module | Her zaman | `undefined` | Hayır |
| Node.js, CommonJS | Script (sarmalayıcı içinde) | Yönergeyle | `module.exports` | Hayır |
| Node.js, ES modülü | Module | Her zaman | `undefined` | Hayır |

## Dosya düzeni için öneriler

- **Yeni kodu modül olarak yazın.** Katı mod, kendi kapsam, açık bağımlılıklar ve paketleyici desteği kendiliğinden gelir.
- **Bir dosya, bir sorumluluk.** Dosya adı içindekini anlatsın (`tarih-bicimi.js`, `sepet.js`).
- **İçe aktarmalar en üstte.** Dil `import`'ları zaten kodun geri kalanından önce işler (bkz. [Çalışma sırası](./execution-order)); onları en üste yazmak okuyucuyu yanıltmaz. `eslint-plugin-import` eklentisinin `import/first` kuralı bunu denetler.
- **Sabitler içe aktarmalardan hemen sonra.** Sihirli sayılar ve metinler (`'notlar.txt'`, `60 * 1000`) adlandırılmış sabitlere dönüşsün.
- **Önce kullanılan, sonra tanımlanan ya da tam tersi; ama tutarlı.** Bazı ekipler ana fonksiyonu en üste, yardımcıları alta yazar; fonksiyon bildirimlerinin yukarı taşınması (**hoisting**) bunu mümkün kılar. Hangisini seçerseniz bütün projede aynısını kullanın.
- **Ana kodu tek bir çağrıda toplayın.** Dosyanın sonunda `main()` gibi tek bir giriş noktası olsun.
- **Küresel nesneye yazmayın.** Paylaşılan durum için modül dışa aktarımlarını kullanın.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Betik / klasik betik | Script / classic script | `Script` hedefiyle ayrıştırılan, modül olmayan kaynak metin. |
| Modül | Module (ECMAScript module, ESM) | `Module` hedefiyle ayrıştırılan, `import`/`export` kullanabilen kaynak metin. |
| Hedef sembolü | Goal symbol | Dilbilgisinde ayrıştırmanın başlayacağı kural: `Script` ya da `Module`. |
| Ortam | Host | Motoru çalıştıran ve ona dosyanın türünü bildiren yazılım (tarayıcı, Node.js). |
| Üst düzey kod | Top-level code | Hiçbir fonksiyon ya da sınıf gövdesinde olmayan, dosya yüklenince bir kez çalışan kod. |
| Yan etki | Side effect | Kodun bir değer üretmek dışında dış dünyada yaptığı değişiklik. |
| Küresel kapsam | Global scope | Bütün klasik betiklerin paylaştığı en dış kapsam. |
| Küresel nesne | Global object | Yerleşik değerlerin ve küresel `var`'ların özellik olarak durduğu nesne (`globalThis`). |
| Modül kapsamı | Module scope | Her modülün üst düzey bildirimlerinin yaşadığı, ona özel kapsam. |
| Hashbang | Hashbang / shebang | Dosyanın ilk satırındaki, çalıştırılacak programı gösteren `#!` satırı. |
| Sözdizimi algılama | Syntax detection | Node.js'in türü belirtilmemiş dosyada modül sözdizimini görüp ESM'e geçmesi. |
| Modül sarmalayıcı | Module wrapper | Node.js'in her CommonJS dosyasını sardığı görünmez fonksiyon. |
| Küresel kirlilik | Global namespace pollution | Ortak küresel kapsamın birbirine çarpan adlarla dolması. |
| Ağaç sallama | Tree shaking | Paketleyicinin kullanılmayan dışa aktarımları çıktıdan atması. |

## Özet

::: tip Özet
- Tipik bir dosya şu sırayı izler: hashbang, başlık yorumu, yönergeler, içe aktarmalar, sabitler, fonksiyonlar ve sınıflar, ana kod, dışa aktarmalar. Yalnızca hashbang'in ve yönergelerin yeri zorunludur.
- ECMA-262 bir dosyayı iki hedeften biriyle ayrıştırır: `Script` ya da `Module`. Hangisi olacağına motor değil ortam karar verir: tarayıcıda `type="module"`, Node.js'te uzantı ve `package.json` içindeki `"type"` alanı.
- Modüller her zaman katıdır; `import`/`export`, üst düzey `await` ve `import.meta` kullanabilir; üst düzey `this` `undefined`'dır; kendi kapsamları vardır ve bir kez çalışırlar.
- Klasik betikte üst düzey `var` ve `function` küresel nesnenin özelliği olur; `let`, `const` ve `class` küresel ama küresel nesnenin dışında kalır. Bütün klasik betikler bu kapsamı paylaşır.
- CommonJS dosyaları görünmez bir fonksiyona sarılır; bu yüzden üst düzey değişkenleri yereldir ve `this` `module.exports`'tur.
- Üst düzeyi ince tutun, yeni kodu modül olarak yazın, küresel nesneye yazmayın.
:::

## Kaynaklar

- [MDN: JavaScript modules](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Modules)
- [MDN: globalThis](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/globalThis)
- [ECMA-262: Scripts](https://tc39.es/ecma262/#sec-scripts)
- [ECMA-262: Modules](https://tc39.es/ecma262/#sec-modules)
- [ECMA-262: Global Environment Records](https://tc39.es/ecma262/#sec-global-environment-records)
- [Node.js: Modules: Packages, determining module system](https://nodejs.org/api/packages.html#determining-module-system)
- [Node.js: Modules: CommonJS modules, the module wrapper](https://nodejs.org/api/modules.html#the-module-wrapper)
- [javascript.info: Modules, introduction](https://javascript.info/modules-intro)
