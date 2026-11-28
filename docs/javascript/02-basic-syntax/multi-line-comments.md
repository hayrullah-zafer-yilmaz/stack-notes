---
title: Çok satırlı yorumlar (Multi-line Comments)
description: /* */ yorumlarının kuralları, iç içe yazılamamaları ve ilk */ dizisinde bitmeleri, glob, regex ve metin kaynaklı */ tuzakları, satır sonu içeren yorumun ASI'ye etkisi, satır içi yorumlar, araç açıklamaları, JSDoc /** */ ve lisans yorumları /*! */.
---

# Çok satırlı yorumlar (Multi-line Comments)

**Çok satırlı yorum** (**multi-line comment**), `/*` ile açılıp `*/` ile kapanan yorumdur. Adı "çok satırlı" olsa da tek satırda, hatta iki token'ın arasında da kullanılabilir; bu yüzden **blok yorum** (**block comment**) adıyla da anılır. JavaScript bu biçimi C dilinden almıştır ve onun tuzaklarını da birlikte getirmiştir: yorum iç içe yazılamaz ve gördüğü ilk `*/` dizisinde biter.

::: info Bu konuda
- `/* */` yorumunun yazılışı ve kullanılabildiği yerler
- Yorumun ilk `*/` dizisinde bitmesi ve iç içe yazılamaması
- `*/` tuzakları: glob desenleri, düzenli ifadeler, metinler
- Kapanmamış yorum hatası
- Satır sonu içeren yorumun ASI ve kısıtlı üretimlere etkisi
- Satır içi yorumlar ve araç açıklamaları (`@__PURE__`, webpack, ESLint, kapsam araçları)
- JSDoc belge yorumları (`/** */`): etiketler, editör desteği, TypeScript ile tip denetimi
- Lisans ve önemli yorumlar (`/*! */`) ve küçültmede korunmaları
- `//` ile `/* */` arasında seçim
:::

## Yazılışı

Lexer `/*` dizisini görünce bir yorum başlatır ve `*/` dizisini görene kadar her karakteri (satır sonları dahil) yorumun parçası sayar:

```js
/*
  Sipariş modülü
  Siparişleri oluşturur, doğrular ve kaydeder.
*/
const siparisler = []

/* Tek satırda da kullanılabilir. */
const enFazlaUrun = 50
```

ECMA-262'deki kural şudur:

```text
MultiLineComment ::
    /* MultiLineCommentChars(opt) */
```

`MultiLineCommentChars`, `*/` dizisini oluşturmayan herhangi karakterlerdir. Bu kural iki şey söyler: yorum içinde her karakter (satır sonu da) bulunabilir; ama `*/` dizisi bulunamaz, çünkü ilk `*/` yorumu kapatır.

Kenar durumlar:

```js
/**/        // boş yorum: geçerli
/***/       // geçerli: "/*" + "*" + "*/"
/* * / */   // geçerli: "* /" arasında boşluk var, kapanış değil
/* a */ /* b */ console.log('iki yorum yan yana') // → iki yorum yan yana
```

### Satır içinde kullanım

Çok satırlı yorum boşluk yazılabilen her yere yazılabilir. Bu, `//` ile yapılamayan bir şeyi mümkün kılar: bir satırın **ortasına** not düşmek.

```js
function baglan(adres, /* zaman aşımı (ms) */ sure = 3000) {
  // ...
}

baglan('db.local', /* sure= */ 10_000) // argümanın anlamını çağrı yerinde göstermek

const toplam = fiyat /* TL */ * adet
```

Çağrı yerindeki `/* sure= */` gibi yorumlar, özellikle `true`, `false`, `null` gibi tek başına anlamsız argümanlarda okunabilirliği artırır: `kaydet(veri, /* uzerineYaz= */ true)`.

## Yorum ilk `*/` dizisinde biter

Lexer bir yorumun içindeyken yalnızca tek bir şey arar: `*/` dizisi. İçerideki `/*` dizileri, tırnaklar, regex'ler ya da kod parçaları onun için anlamsızdır. Bunun iki büyük sonucu vardır.

<MultiLineCommentEndDiagram />

### İç içe yazılamaz

```js
/*
  Eski sürüm, geçici olarak kapatıldı:
  function hesapla(x) {
    /* karesini al */
    return x * x
  }
*/
// SyntaxError: Illegal return statement
```

Dıştaki yorum, içteki `/* karesini al */` yorumunun `*/` dizisinde biter. Ardından gelen `return x * x`, `}` ve son `*/` artık koddur. `function hesapla(x) {` satırı yorumun içinde kaldığı için `return` bir fonksiyonun dışında görünür ve motor ilk olarak onu reddeder. Kapatılan kod farklı olsaydı hata da farklı olurdu (`Unexpected token '}'`, `Unexpected token '*'` gibi); ortak nokta, yorumun yazarın sandığı yerde bitmemesidir.

Neden iç içe yorum yok? Lexer, düzenli dilbilgisi (**regular grammar**) ile tanımlanan basit bir makinedir ve kaç tane açık yorum olduğunu saymaz. JavaScript bu davranışı C'den, C de daha eski dillerden devraldı; Java ve C# de aynı kuralı uygular. Rust ve Swift ise iç içe blok yorumlara bilerek izin verir. JavaScript'in kuralı geriye dönük uyumluluk (**backward compatibility**) nedeniyle değişmez.

::: tip Kodu kapatmak için `//` kullanın
İçinde `/* */` bulunabilecek bir kodu kapatacaksanız her satırın başına `//` koyun (VS Code: `Ctrl + /` ya da `Cmd + /`). `//` yorumları içerikten bağımsızdır ve iç içe geçme sorunu yaşatmaz.
:::

### `*/` tuzakları

`*/` dizisi yalnızca yorum kapatmak için yazılmaz; başka yerlerde de doğal olarak ortaya çıkabilir. Yorumun içine girdiğinde yorumu erken kapatır.

**Glob desenleri.** Dosya yollarını eşlemek için kullanılan `**/` deseni bir `*/` içerir:

```js
/*
  Derleme şu dosyaları tarar: src/**/*.js
*/
// SyntaxError: Unexpected token '*'
```

Yorum `src/**/` kısmındaki `*/` dizisinde biter; `*.js` ve sonraki `*/` kod olarak okunur.

**Düzenli ifadeler.** `*` niceleyicisinden (**quantifier**) sonra `/` ile biten bir regex, yoruma alındığında yorumu kapatır:

```js
/* const bosluklar = /\s*/g; */
// SyntaxError: Unexpected token '*'
```

**Metinler.** Yorum içindeki tırnaklar metin başlatmaz. Metnin içindeki `*/` yine yorumu kapatır:

```js
/* const kapanis = '*/' */
// SyntaxError: Invalid or unexpected token
```

Yorum `'*/` kısmında biter; geride kapanmamış bir metin (`' */`) kalır.

::: warning Belge yorumunda `*/` yazmanız gerekirse
JSDoc ya da açıklama içinde `*/` göstermeniz gerekiyorsa diziyi bölün: `*\/` ya da `* /` yazın, ya da o kısmı `//` yorumlarıyla anlatın:

```js
/**
 * Verilen klasördeki dosyaları bulur.
 * Örnek desen: src/**\/*.js
 */
```

Ters bölü yorum içinde kaçış karakteri değildir; okura bir işaret olarak kalır. Okurun deseni kopyalarken `\` işaretini silmesi gerektiğini belirtin.
:::

### Kapanmamış yorum

Bir `/*` açıp kapatmayı unutursanız, lexer dosyanın sonuna kadar her şeyi yorum sayar ve dosya sonuna geldiğinde hata verir:

```js
/* Bu yorum hiç kapanmıyor
const a = 1
console.log(a)
// SyntaxError: Invalid or unexpected token
```

Hata mesajı ve gösterilen satır motora göre değişir (V8'in mesajı yukarıdaki gibidir). Editörlerin sözdizimi renklendirmesi bu hatayı hemen gösterir: yorumdan sonraki bütün kod yorum rengine boyanır.

## Satır sonu içeren yorum ve ASI

[Yorum satırları](./comments) sayfasında, yorumların boşluk gibi davrandığını gördünüz. ECMA-262 bu kurala bir istisna koyar:

> Çok satırlı bir yorum en az bir satır sonu karakteri içeriyorsa, yorumun tamamı sözdizimi açısından tek bir **satır sonu** (**LineTerminator**) sayılır.

Yani yorumun içinde satır kırılıyorsa, motor yorumun yerinde bir boşluk değil, bir satır sonu görür. [Otomatik noktalı virgül ekleme](./asi) (ASI) satır sonlarına baktığı için bu fark davranışı değiştirebilir.

<CommentLineTerminatorDiagram />

```js
function a() {
  return /* tek satırlık not */ 5
}

function b() {
  return /* bu not
  iki satıra yayılıyor */ 5
}

console.log(a()) // → 5
console.log(b()) // → undefined  (yorum satır sonu sayıldı: return;)
```

Aynı kural ASI'nin noktalı virgül eklediği öteki durumlarda da geçerlidir:

```js
let x, y
x = 1 /* satır sonu
yok sayılmaz */ y = 2   // ✓ geçerli: yorum satır sonu sayıldı, ASI "x = 1;" yaptı

x = 1 /* aynı satır */ y = 2
// ✗ SyntaxError: Unexpected identifier 'y'  (yorum boşluk sayıldı: "x = 1 y = 2")
```

```js
let c = 1, d = 1
c /*
*/ ++d
console.log(c, d) // → 1 2  ("c; ++d" olarak okundu; c değişmedi)
```

Son örnekte `++` artırma operatörü bir **kısıtlı üretimdir** (**restricted production**): sonek (**postfix**) `++` ile işleneni arasında satır sonu olamaz. Satır sonu içeren yorum bu yasağı tetikler ve `++` bir sonraki satıra, `d`'ye bağlanır.

::: warning `return` ile değer arasına çok satırlı yorum koymayın
Açıklamayı `return` satırından önceye yazın. Yorum satırlara yayılacaksa ASI onu satır sonu sayar ve fonksiyon sessizce `undefined` döndürür; hiçbir hata mesajı almazsınız.
:::

## Araçlar için satır içi açıklamalar

Çok satırlı yorumun bir ifadenin ortasına girebilmesi, onu araçlara bilgi vermenin doğal yolu yapmıştır. Motor için bunlar yine sıradan yorumlardır.

| Yorum | Okuyan araç | Ne yapar? |
| --- | --- | --- |
| `/* @__PURE__ */` ya da `/*#__PURE__*/` | Terser, Rollup, esbuild, webpack | Ardından gelen çağrının yan etkisiz olduğunu bildirir; sonucu kullanılmıyorsa çağrı silinebilir (**tree shaking**). |
| `/* webpackChunkName: "grafik" */` | webpack | Dinamik `import()` ile oluşan parçaya (**chunk**) ad verir. |
| `/* @vite-ignore */` | Vite | Dinamik `import()` için çözümlenemeyen yol uyarısını kapatır. |
| `/* eslint-disable */` … `/* eslint-enable */` | ESLint | Aradaki bölgede (ya da dosyanın kalanında) kuralları kapatır. |
| `/* global jQuery */` | ESLint | Bir küresel değişkenin var olduğunu bildirir. |
| `/* istanbul ignore next */`, `/* c8 ignore next */` | Kod kapsamı (**coverage**) araçları | Sonraki kodu kapsam ölçümünün dışında tutar. |

```js
// Ağaç sallama (tree shaking): sonuç kullanılmazsa çağrı tümüyle silinebilir.
const tema = /* @__PURE__ */ temaOlustur({ renk: 'mavi' })

// Dinamik import ile ayrı bir dosya parçası; adı "grafik" olur.
const grafik = await import(/* webpackChunkName: "grafik" */ './grafik.js')

/* eslint-disable no-console */
console.log('hata ayıklama 1')
console.log('hata ayıklama 2')
/* eslint-enable no-console */
```

ESLint'te yalnızca `eslint-disable-line` ve `eslint-disable-next-line` yönergeleri `//` ile yazılabilir. `eslint-disable`, `eslint-enable`, `global` ve `eslint kural: ...` yönergeleri yalnızca blok yorum (`/* */`) içinde tanınır; `//` ile yazılırlarsa sessizce yok sayılırlar.

## JSDoc belge yorumları (`/** */`)

**JSDoc**, fonksiyonları, sınıfları ve değişkenleri belgelemek için kullanılan bir yorum biçimi ve bu yorumlardan belge üreten bir araçtır. JSDoc yorumu `/**` ile (tam olarak iki yıldızla) başlar ve hemen altındaki bildirime aittir.

<JsdocAnatomyDiagram />

```js
/**
 * İki sayının toplamını döndürür.
 *
 * @param {number} a - İlk sayı
 * @param {number} b - İkinci sayı
 * @returns {number} Toplam
 * @example
 * topla(2, 3) // → 5
 */
function topla(a, b) {
  return a + b
}
```

Satır başlarındaki `*` işaretleri zorunlu değildir, okunabilirlik için konan bir gelenektir; JSDoc araçları bunları ve önlerindeki boşlukları yok sayar.

### Sık kullanılan etiketler

| Etiket | Anlamı | Örnek |
| --- | --- | --- |
| `@param` | Parametrenin tipi, adı ve açıklaması | `@param {string} ad - Kullanıcı adı` |
| `@param` (isteğe bağlı) | Köşeli parantez isteğe bağlı parametreyi, `=` varsayılanı gösterir | `@param {number} [adet=1]` |
| `@returns` | Dönüş değerinin tipi ve açıklaması | `@returns {boolean} Geçerliyse true` |
| `@type` | Bir değişkenin tipi | `/** @type {string[]} */` |
| `@typedef` | Yeniden kullanılabilir bir tip adı tanımlar | `@typedef {Object} Kisi` |
| `@property` | `@typedef` ile tanımlanan tipin bir özelliği | `@property {string} ad` |
| `@throws` | Fırlatılabilecek hata | `@throws {RangeError} Sayı negatifse` |
| `@deprecated` | Kullanımdan kaldırılmış | `@deprecated 2.0'da kaldırılacak; yeniTopla kullanın.` |
| `@example` | Kullanım örneği | Etiketin altındaki satırlar örnek kod olarak gösterilir. |
| `@see` | İlgili belge ya da kod | `@see https://ornek.com/belge` |

::: warning `/***` ile başlayan yorum JSDoc değildir
JSDoc yalnızca tam olarak `/**` ile başlayan yorumları belge sayar. `/*` (tek yıldız) ve `/***` (üç ya da daha fazla yıldız) ile başlayan yorumlar yok sayılır. Bu yüzden süs olarak `/*********` ile başlayan bir başlık bloğu belge olarak işlenmez.
:::

### Editör desteği ve tip denetimi

VS Code gibi editörler JSDoc yorumlarını okuyarak fonksiyonun üzerine geldiğinizde açıklamasını, parametrelerini ve tiplerini gösterir; `@deprecated` ile işaretlenmiş bir fonksiyonun adını üstü çizili gösterir. Dosyanın başına `// @ts-check` yazarsanız TypeScript, düz JavaScript dosyasında JSDoc tiplerini **denetler** de:

```js
// @ts-check

/**
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function topla(a, b) {
  return a + b
}

topla(2, '3')
// Editörde ve tsc'de: Argument of type 'string' is not assignable to parameter of type 'number'.
```

Bu hata yalnızca editörde ve TypeScript denetleyicisinde görünür. Motor kodu çalıştırırken JSDoc'u hiç görmez; `topla(2, '3')` çağrısı çalışır ve `"23"` döndürür. Tipler ve tip dönüşümü ilerleyen bölümlerde ayrıntılı anlatılacak; JavaScript ile TypeScript ilişkisi için [JavaScript ve TypeScript](../01-introduction/javascript-and-typescript) sayfasına bakın.

::: info Tipler yorum olarak
TC39'da 2022'de Aşama 1'e (**Stage 1**) kabul edilen "Type Annotations" önerisi, TypeScript benzeri tip yazımını motorun yorum gibi atlayacağı bir sözdizimi olarak dile eklemeyi tartışıyor. Öneri henüz standart değildir; bugün JavaScript dosyasında tip bilgisi vermenin standart dışı ama yaygın yolu JSDoc yorumlarıdır.
:::

## Lisans ve önemli yorumlar (`/*! */`)

Kütüphaneler genellikle dosyanın başına lisans ve telif bilgisini yazar. Bu bilgi, kod küçültüldüğünde de korunmalıdır; çünkü birçok açık kaynak lisansı (ör. MIT) dağıtılan her kopyada telif bildiriminin bulunmasını ister.

```js
/*!
 * Kitaplik v2.4.1
 * (c) 2024 Kitaplik geliştiricileri
 * MIT Lisansı
 */
```

Kod küçültücüler yorumları silerken bazı yorumları **önemli** (**important / legal comment**) sayıp korur. Yaygın kabul gören işaretler şunlardır:

- `/*!` ile başlayan yorumlar
- İçinde `@license` ya da `@preserve` geçen yorumlar

Terser, esbuild ve SWC gibi araçlar bu yorumları varsayılan olarak korur; bazıları onları dosyanın sonuna ya da ayrı bir lisans dosyasına taşıyabilir, bu ayarlarla değiştirilebilir. Motor açısından `/*!` sıradan bir çok satırlı yorumdur: `!` işaretinin hiçbir dil anlamı yoktur.

## `//` mı, `/* */` mı?

| Durum | Tercih | Neden |
| --- | --- | --- |
| Kısa açıklama, satır sonu notu | `//` | Kapatma işareti yok, hata riski yok. |
| Birden çok satırlık açıklama | İkisi de olur | Ekip geleneğine uyun; çoğu stil rehberi `//` satırlarını tercih eder. |
| Kodu geçici olarak kapatmak | `//` | İç içe geçme ve `*/` tuzağı yaşatmaz. |
| Fonksiyon, sınıf, modül belgesi | `/** */` | JSDoc ve editörler yalnızca bu biçimi tanır. |
| Lisans ve telif başlığı | `/*! */` | Küçültmede korunur. |
| Satırın ortasına not, araç açıklaması | `/* */` | `//` satırın kalanını yutar. |
| Tek satıra birleşebilecek kod (bookmarklet vb.) | `/* */` | `//` yorumu, ardından gelen bütün kodu yutar. |

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Çok satırlı yorum / blok yorum | Multi-line comment / block comment | `/*` ile açılıp ilk `*/` dizisinde kapanan yorum. |
| İç içe yorum | Nested comment | Yorum içinde yorum; JavaScript'te desteklenmez. |
| Düzenli dilbilgisi | Regular grammar | Lexer'ın kullandığı, sayma gerektirmeyen basit dilbilgisi. |
| Niceleyici | Quantifier | Regex'te `*`, `+`, `?`, `{n}` gibi tekrar sayısı belirten işaret. |
| Glob deseni | Glob pattern | `src/**/*.js` gibi dosya yolu eşleme deseni. |
| Satır sonu | Line terminator | Çok satırlı yorum satır kırıyorsa yorumun tamamı bir satır sonu sayılır. |
| Kısıtlı üretim | Restricted production | Belirli bir yerde satır sonuna izin vermeyen dilbilgisi kuralı (`return`, sonek `++`…). |
| Belge yorumu | Documentation comment / JSDoc | `/**` ile başlayan, API belgesi ve tip bilgisi taşıyan yorum. |
| Etiket | Tag | JSDoc'ta `@param`, `@returns` gibi `@` ile başlayan işaretler. |
| Önemli yorum / lisans yorumu | Important / legal comment | `/*!` ile başlayan ya da `@license` içeren, küçültmede korunan yorum. |
| Ağaç sallama | Tree shaking | Kullanılmayan kodu paketten çıkarma tekniği. |
| Kod kapsamı | Code coverage | Testlerin kodun ne kadarını çalıştırdığının ölçümü. |

## Özet

::: tip Özet
- `/* */` yorumu ilk `*/` dizisinde biter; içinde satır sonu dahil her karakter olabilir ama `*/` olamaz.
- İç içe yazılamaz: içteki `*/` dıştaki yorumu da kapatır ve kalan kısım kod olarak okunur.
- `src/**/*.js` gibi glob desenleri, `/\s*/` gibi regex'ler ve `'*/'` gibi metinler yorumu erken kapatır; gerekirse `*\/` yazın.
- Kapanmamış `/*` dosya sonuna kadar her şeyi yutar ve `SyntaxError` verir.
- Satır sonu içeren çok satırlı yorum bir satır sonu sayılır: `return /*⏎*/ 5` → `undefined`.
- Çok satırlı yorum satırın ortasına girebilir; `@__PURE__`, webpack, ESLint ve kapsam araçları bu yolla bilgi alır.
- `/**` ile başlayan yorum JSDoc belgesidir; editörler gösterir, `// @ts-check` ile TypeScript tipleri denetler. Motor için sıradan yorumdur.
- `/*!` ya da `@license` içeren yorumlar küçültmede korunur.
:::

## Kaynaklar

- [MDN: Lexical grammar, Comments](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Lexical_grammar#comments)
- [ECMA-262: Comments](https://tc39.es/ecma262/#sec-comments)
- [ECMA-262: Automatic Semicolon Insertion](https://tc39.es/ecma262/#sec-automatic-semicolon-insertion)
- [JSDoc](https://jsdoc.app/)
- [TypeScript: JSDoc Reference](https://www.typescriptlang.org/docs/handbook/jsdoc-supported-types.html)
- [TypeScript: JS projects utilizing TypeScript](https://www.typescriptlang.org/docs/handbook/intro-to-js-ts.html)
- [ESLint: Configure rules (yorumlarla yapılandırma)](https://eslint.org/docs/latest/use/configure/rules)
- [Terser](https://terser.org/)
- [javascript.info: Comments](https://javascript.info/comments)
