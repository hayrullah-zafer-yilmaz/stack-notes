---
title: Tek satırlık yorumlar (Single-line Comments)
description: // ile başlayan yorumların kuralları, yorumun hangi satır sonu karakterinde bittiği, // işaretinin yorum başlatmadığı yerler, TODO ve FIXME işaretleri, ESLint, TypeScript ve kaynak eşleme gibi araç yorumları ve kodu geçici olarak kapatma.
---

# Tek satırlık yorumlar (Single-line Comments)

**Tek satırlık yorum** (**single-line comment**), iki eğik çizgiyle (`//`) başlayan ve bulunduğu satırın sonuna kadar süren yorumdur. JavaScript'te en sık kullanılan yorum biçimidir: kısa bir açıklama, satır sonuna eklenen bir not, bir `TODO` işareti ya da bir araca verilen yönerge çoğu zaman bu biçimde yazılır. Kuralı basit görünür ama "satırın sonu" ifadesinin motor için tam olarak ne demek olduğu, bazı şaşırtıcı sonuçlar doğurur.

::: info Bu konuda
- `//` yorumunun yazılışı: tam satır ve satır sonu yorumları
- Yorum tam olarak nerede biter: dört satır sonu karakteri
- Satır sonunun yoruma dahil olmaması ve ASI ile ilişkisi
- `//` dizisinin yorum başlatmadığı yerler ve "boş regex" sorunu
- `TODO`, `FIXME`, `HACK`, `NOTE` gibi işaretler
- Araç yorumları: ESLint, TypeScript, Prettier, kaynak eşleme, editör bölgeleri
- Kodu geçici olarak kapatmak (yoruma almak)
- Tek satıra sıkıştırılan kodda `//` tuzağı
:::

## Yazılışı

Lexer `//` dizisini gördüğü anda bir yorum başlatır ve satır sonu karakterine kadar her şeyi yorumun parçası sayar. Yorum iki biçimde kullanılır:

```js
// Tam satır yorumu: satırda yorumdan başka bir şey yok.
const enFazlaDeneme = 3

const zamanAsimi = 5000 // satır sonu yorumu: kodun ardından gelir (milisaniye)
```

İlk biçime **tam satır yorumu** (**full-line comment**), ikincisine **satır sonu yorumu** (**trailing comment** ya da **end-of-line comment**) denir. Satır sonu yorumunda `//` işaretinden önceki kısım normal koddur ve normal çalışır; yalnızca `//` ile satır sonu arasındaki kısım atılır.

Birden çok satırlık bir açıklamayı her satırın başına `//` koyarak yazabilirsiniz:

```js
// Bu fonksiyon iki tarihi karşılaştırır.
// Saat bilgisi dikkate alınmaz; yalnızca gün, ay ve yıl karşılaştırılır.
// Geçersiz tarih verilirse false döner.
function ayniGunMu(a, b) {
  return a.toDateString() === b.toDateString()
}
```

ECMA-262'deki dilbilgisi kuralı şudur:

```text
SingleLineComment ::
    // SingleLineCommentChars(opt)

SingleLineCommentChar ::
    SourceCharacter but not LineTerminator
```

Yani yorum, `//` ile başlar; ardından satır sonu karakteri (**LineTerminator**) **olmayan** herhangi sayıda karakter gelir. İlk satır sonu karakteri yorumu bitirir.

## Yorum nerede biter?

"Satır sonu" denince akla Enter tuşunun ürettiği karakter gelir. JavaScript ise dört karakteri satır sonu sayar:

| Kod noktası | Kısaltma | Adı | Nereden gelir? |
| --- | --- | --- | --- |
| U+000A | LF | Line Feed | Unix, Linux, macOS satır sonu |
| U+000D | CR | Carriage Return | Eski Mac OS; Windows'ta CRLF çiftinin ilk yarısı |
| U+2028 | LS | Line Separator | Unicode satır ayıracı; metin kopyalarken gelebilir |
| U+2029 | PS | Paragraph Separator | Unicode paragraf ayıracı |

Windows'taki CRLF (`\r\n`) çifti tek bir satır sonu dizisi (**LineTerminatorSequence**) sayılır. Yorum CR'de biter, LF de bir sonraki satırın değil aynı satır sonunun parçasıdır. Bu karakterlerin bütün ayrıntısı [Boşluk karakterleri](./whitespace) sayfasındadır.

<SingleLineCommentEndDiagram />

### Satır sonu yoruma dahil değildir

Kurala dikkatle bakın: yorum satır sonu karakterine **kadar** sürer, onu içine almaz. Satır sonu karakteri yerinde kalır ve ayrıştırıcı onu görür. Bu yüzden satır sonu yorumu, otomatik noktalı virgül eklemeyi ([ASI](./asi)) engellemez:

```js
let a = 1 // ilk değer
let b = 2 // ikinci değer
console.log(a + b) // → 3
```

Noktalı virgül yazılmamış olsa da her satırın sonunda ASI çalışır, çünkü yorumların ardından gelen satır sonları kaybolmamıştır. Aynı nedenle `return` ile değeri arasına bir satır sonu yorumu koymak, değeri koparır:

```js
function puan() {
  return // hesaplanan puan
    42
}

console.log(puan()) // → undefined
```

Yorum `42`'yi kurtarmaz: `return` satırında yorumdan sonra bir satır sonu vardır, ASI `return;` yapar ve `42` hiç çalışmayan bir ifadeye dönüşür. Bu davranış `return`'ün **kısıtlı üretim** (**restricted production**) olmasından kaynaklanır ve [ASI](./asi) sayfasında ayrıntılı anlatılır.

::: warning LS ve PS de yorumu bitirir
U+2028 (LS) ve U+2029 (PS) birçok editörde satır kırmadan, görünmez ya da küçük bir simgeyle gösterilir. Motor için ise ikisi de tam bir satır sonudur ve yorumu bitirir:

```js
function sil() { console.log('silindi!') }

// eval'e verilen kaynak metinde \u2028 kaçışı gerçek bir LS karakterine dönüşür.
// Bu metin bir dosyada tek satır gibi görünürdü; ama sil() yorumun dışındadır:
eval('// kapatıldı:\u2028 sil()') // → silindi!
```

Bu karakterler genellikle bir web sayfasından, PDF'ten ya da sohbet uygulamasından kopyalanan metinle gelir. VS Code gibi editörler alışılmadık satır sonlarını bulduğunda sizi uyarabilir (`editor.unusualLineTerminators` ayarı).
:::

::: info Ters bölü satırı sürdürmez
C ve C++'ta bir satırın sonundaki `\` karakteri, ön işlemci (**preprocessor**) sayesinde satırı bir sonrakine bağlar; bu yüzden `// yol: C:\temp\` gibi bir yorum, alttaki satırı da yoruma katabilir. JavaScript'te böyle bir ön işlemci yoktur. Yorumun sonundaki `\` sıradan bir karakterdir ve alt satır her zaman koddur.

```js
// Geçici klasör: C:\temp\
const klasor = 'C:\\temp' // bu satır normal çalışır
```
:::

## `//` nerede yorum başlatmaz?

Lexer, `//` dizisini yalnızca token'ların arasında, yani boşluk yazılabilecek bir yerde gördüğünde yorum başlatır. Bir token'ın içindeyken bu dizi sıradan karakterlerdir:

```js
const site = 'https://ornek.com'       // metin içinde: yorum değil
const sablon = `yol: //sunucu/paylasim` // şablon içinde: yorum değil
const desen = /https?:\/\//            // regex içinde: \/\/ iki eğik çizgi demek

console.log(site)                      // → https://ornek.com
console.log(desen.test('http://a.b'))  // → true
```

Bölme operatörüyle de karışmaz; lexer `/` karakterinin bir operatör mü, bir regex başlangıcı mı, bir yorum başlangıcı mı olduğuna, hemen ardından gelen karaktere ve bağlama bakarak karar verir:

```js
const a = 10, b = 2, c = 5
console.log(a / b / c) // → 1   (iki ayrı bölme)
console.log(a / b)     // → 5
console.log(a //b
)                      // → 10  (//b satır sonuna kadar yorum oldu)
```

### Boş düzenli ifade yazılamaz

Düzenli ifade değişmezi (**regular expression literal**) iki eğik çizgi arasına yazılır: `/abc/`. Peki boş bir regex nasıl yazılır? `//` yazamazsınız, çünkü lexer bunu her zaman bir yorum başlangıcı sayar. Bu yüzden boş bir desen başka bir yolla ifade edilir:

```js
const bos1 = new RegExp('')
const bos2 = /(?:)/

console.log(bos1.source) // → "(?:)"
console.log(bos2.test('herhangi bir metin')) // → true
```

`(?:)` boş bir **yakalamayan grup** (**non-capturing group**) demektir ve her yerde boş metinle eşleşir. `RegExp` boş desenin kaynak metnini (`source`) bile `(?:)` olarak verir; yazdırılınca `//` olarak çıkıp yoruma dönüşmesin diye.

## Kullanım yerleri ve yazım biçimi

### Satır sonu yorumu ne zaman uygundur?

Satır sonu yorumu, kısa ve o satıra özgü bir not için uygundur: bir birimin adı, sihirli bir sayının (**magic number**) anlamı, beklenen çıktı.

```js
const zamanAsimi = 30_000 // ms; sunucu 30 saniyeden sonra bağlantıyı keser
const izinler = 0o644     // sahibi okur/yazar, diğerleri yalnızca okur
```

Açıklama uzunsa yorumu kodun **üstüne** alın. Uzun satır sonu yorumları satırı ekrandan taşırır ve kod satırının kendisini okumayı zorlaştırır.

Bazı geliştiriciler satır sonu yorumlarını boşluklarla aynı sütuna hizalar. Bu hiza, bir değişkenin adı değiştiğinde bozulur ve bütün satırları değiştiren gereksiz farklar (**diff**) üretir; Prettier gibi biçimlendiriciler de bu hizayı korumayabilir. Hizalamaya güvenmeyin.

### Yazım biçimi

Yaygın gelenekler şunlardır; ESLint gibi araçlarla denetlenebilir:

- `//` işaretinden sonra bir boşluk bırakın: `// yorum`, `//yorum` değil. Araç yönergeleri (`//# sourceMappingURL`, `/// <reference …/>`) bu kuralın istisnasıdır.
- Yorumu cümle gibi yazın: büyük harfle başlayın, gerekiyorsa noktayla bitirin. Kısa satır sonu notlarında bu serbesttir.
- Yorumu açıkladığı kodla aynı girintiye koyun.

```js
function indirimUygula(fiyat) {
  // Kampanya yalnızca 100 TL ve üzeri sepetlerde geçerli.
  if (fiyat < 100) {
    return fiyat
  }
  return fiyat * 0.9 // %10 indirim
}
```

### Bölge işaretleri

VS Code, `// #region` ve `// #endregion` yorumlarını katlanabilir (**foldable**) bir bölge olarak tanır. Uzun dosyalarda ilgili kodları gruplamak için kullanılır; motor için bunlar sıradan yorumlardır.

```js
// #region Yardımcı fonksiyonlar
function topla(a, b) { return a + b }
function carp(a, b) { return a * b }
// #endregion
```

Bir dosya bölgelere ayrılmayı gerektirecek kadar uzunsa, çoğu zaman onu birkaç dosyaya (modüle) bölmek daha iyi bir çözümdür.

## Özel işaretler: TODO, FIXME ve diğerleri

Yorumlarda belirli büyük harfli sözcükler, yapılacak bir işi ya da bilinen bir sorunu işaretlemek için gelenekselleşmiştir. Editörler bunları renklendirebilir, eklentiler listeleyebilir, ESLint'in `no-warning-comments` kuralı bunları uyarıya dönüştürebilir.

| İşaret | Anlamı | Örnek |
| --- | --- | --- |
| `TODO` | Yapılması gereken, eksik bir iş | `// TODO: sayfalama eklenince sınırı kaldırın.` |
| `FIXME` | Bilinen ve düzeltilmesi gereken bir hata | `// FIXME: negatif tutarda yanlış sonuç veriyor.` |
| `HACK` | Geçici, kirli ama bilerek yapılmış çözüm | `// HACK: tarayıcı hatası düzelene kadar 0 ms bekleniyor.` |
| `XXX` | Dikkat edilmesi gereken, tehlikeli kod | `// XXX: bu sıra değişirse önbellek bozulur.` |
| `NOTE` | Okurun bilmesi gereken önemli bilgi | `// NOTE: API tarihleri UTC döndürür.` |

```js
// TODO(#214): Sunucu sayfalama desteği gelince bu sınırı kaldırın.
const enFazlaKayit = 500
```

::: tip TODO'yu bir kayda bağlayın
Sahipsiz `TODO`'lar yıllarca dosyada kalır. İşaretin yanına bir iş kaydı (**issue**) numarası ya da bağlantısı yazın: `// TODO(#214): …`. Böylece işin takibi kodda değil, iş takip sisteminde yapılır ve iş bitince yorum da silinir.
:::

## Araç yorumları

Bazı yorumlar insanlar için değil, araçlar için yazılır. Bunlara **yönerge yorumu** (**directive comment**) ya da **pragma** denir. Motor için hepsi sıradan yorumlardır; anlamlarını yalnızca onları okuyan araç bilir.

<ToolCommentsDiagram />

| Yorum | Okuyan araç | Ne yapar? |
| --- | --- | --- |
| `// eslint-disable-next-line kural` | ESLint | Bir sonraki satırda belirtilen kuralı kapatır. |
| `// eslint-disable-line kural` | ESLint | Bulunduğu satırda kuralı kapatır. |
| `// @ts-check` | TypeScript, VS Code | JavaScript dosyasında tip denetimini açar. Dosyanın başına yazılır. |
| `// @ts-nocheck` | TypeScript | Dosyada tip denetimini kapatır. |
| `// @ts-ignore` | TypeScript | Bir sonraki satırdaki tip hatasını gizler. |
| `// @ts-expect-error` | TypeScript (3.9, 2020) | Bir sonraki satırda hata bekler; hata yoksa kendisi hata verir. |
| `/// <reference types="node" />` | TypeScript | Üç eğik çizgili yönerge (**triple-slash directive**); dosyanın en başında tip tanımı ekler. |
| `// prettier-ignore` | Prettier | Bir sonraki sözdizimi düğümünü biçimlendirmeden bırakır. |
| `//# sourceMappingURL=app.js.map` | Tarayıcı DevTools, Node.js | Küçültülmüş kodun kaynak eşleme (**source map**) dosyasını gösterir. |
| `//# sourceURL=dinamik.js` | Tarayıcı DevTools | `eval` ile çalışan koda hata ayıklayıcıda görünecek bir ad verir. |
| `// #region` / `// #endregion` | VS Code | Katlanabilir bölge tanımlar. |

### ESLint yönergeleri

```js
// eslint-disable-next-line no-console -- Bu betik bir komut satırı aracı; çıktı istenen davranış.
console.log('Rapor hazır.')

const sonuc = eval(ifade) // eslint-disable-line no-eval -- Yalnızca güvenilir yapılandırma dosyası.
```

`--` işaretinden sonraki açıklama ESLint tarafından yok sayılır ama okura kuralın **neden** kapatıldığını söyler. Kuralı her zaman adıyla kapatın; adsız `// eslint-disable-next-line` o satırdaki bütün kuralları kapatır ve gelecekte ortaya çıkacak gerçek hataları da gizler.

### TypeScript yönergeleri

```js
// @ts-check

/** @type {number} */
let sayac = 0

sayac = 'on' // VS Code ve tsc: Type 'string' is not assignable to type 'number'.

// @ts-expect-error: Eski API'nin tip tanımı eksik, sürüm 3'te düzeltilecek.
eskiApi.gizliYontem()
```

`// @ts-check` sayesinde düz bir `.js` dosyası, TypeScript'e geçmeden tip denetiminden yararlanır. Tip bilgisi JSDoc yorumlarından okunur (bkz. [Çok satırlı yorumlar](./multi-line-comments)).

::: warning `@ts-ignore` yerine `@ts-expect-error`
`// @ts-ignore` altındaki satırda hata olsun ya da olmasın sessiz kalır. Hata ileride düzelirse yorum boşuna orada kalır; daha kötüsü, aynı satırda yeni ve gerçek bir hata ortaya çıkarsa onu da gizler. `// @ts-expect-error` ise altındaki satırda hata yoksa kendisi hata verir (`Unused '@ts-expect-error' directive.`), böylece gereksizleştiğinde fark edilir.
:::

### Kaynak eşleme yorumu

Küçültücüler ve derleyiciler, ürettikleri dosyanın sonuna şöyle bir satır ekler:

```js
function a(n){return n*n}
//# sourceMappingURL=app.min.js.map
```

Tarayıcının geliştirici araçları (DevTools) bu yorumu okur, eşleme dosyasını indirir ve hata ayıklarken size küçültülmüş kodu değil, özgün kaynak kodunuzu gösterir. Eski araçlarda `//@ sourceMappingURL` biçimi de kullanılırdı; bu biçim, Internet Explorer'ın koşullu derleme yorumlarıyla (`//@cc_on`) karıştığı için `//#` biçimine geçildi.

::: warning Yönergedeki yazım hatası sessizce yok sayılır
Araç yönergeleri motor için yorum olduğundan, yazım hatası yaptığınızda hiçbir yerden `SyntaxError` gelmez. `// eslint-disable-nextline` (tire eksik) ya da `// @ts-chek` yazarsanız araç yönergeyi tanımaz, siz de çalıştığını sanırsınız. Yönergeleri kopyalayıp yapıştırın ya da editörün otomatik tamamlamasını kullanın.
:::

## Kodu geçici olarak kapatmak

Bir satırı denemek için devre dışı bırakmanın en hızlı yolu, başına `//` koymaktır. Buna kodu **yoruma almak** (**commenting out**) denir.

```js
function kaydet(veri) {
  dogrula(veri)
  // gunlukYaz(veri)   // geçici olarak kapatıldı
  return veritabani.ekle(veri)
}
```

Editörlerin bunun için bir kısayolu vardır. VS Code'da seçili satırları `//` ile yoruma alıp geri açmak için Windows ve Linux'ta `Ctrl + /`, macOS'te `Cmd + /` kullanılır.

Kod kapatmak için `//`, `/* */` biçiminden daha güvenlidir: `/* */` iç içe yazılamaz ve kapattığınız kodda zaten bir `/* */` yorumu varsa erken kapanır (bkz. [Çok satırlı yorumlar](./multi-line-comments)). Her satırın başına konan `//` ise içerikten bağımsız olarak her satırı güvenle kapatır.

::: tip Yoruma alınan kodu kalıcı hale getirmeyin
Yoruma alma deneme ve hata ayıklama içindir. İşiniz bitince ya kodu geri açın ya da tamamen silin. Kalıcı olarak kapatılmış kodun yeri sürüm kontrol geçmişidir; nedenleri için [Yorum satırları](./comments) sayfasına bakın.
:::

## Tek satıra sıkıştırılan kodda `//` tuzağı

Tek satırlık yorum satırın **sonuna kadar** sürdüğü için, kod satır sonları kaldırılarak tek satıra birleştirilirse yorumdan sonraki her şey yoruma dönüşür:

```js
// Özgün kod (çok satırlı):
let toplam = 0 // başlangıç
toplam += 5
console.log(toplam)

// Satır sonları silinip tek satıra birleştirilince:
let toplam = 0 // başlangıç toplam += 5 console.log(toplam)
// Artık yalnızca "let toplam = 0" kaldı; gerisi yorum.
```

Bu durumla şu yerlerde karşılaşırsınız:

- **Yer imi betikleri** (**bookmarklet**): Tarayıcı yer imine yazılan `javascript:` adresi tek satırdır. İçindeki her `//` yorumu, adresin geri kalanını yok eder.
- **Komut satırına yapıştırılan kod**: `node -e "..."` ile verilen kodu tek satıra dizerken.
- **Satır sonlarını silen eski araçlar ve şablonlar**: Bazı sunucu şablonları ya da elle yazılmış "küçültme" betikleri.

Gerçek kod küçültücüler (Terser, esbuild, SWC) bu hatayı yapmaz, çünkü kodu metin olarak değil, ayrıştırarak işler ve yorumları satırları birleştirmeden önce siler. Böyle bir ortama kod yazacaksanız `/* */` yorumlarını kullanın ya da yorumları tamamen kaldırın.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Tek satırlık yorum | Single-line comment | `//` ile başlayıp ilk satır sonunda biten yorum. |
| Tam satır yorumu | Full-line comment | Satırda yalnızca yorumun bulunduğu kullanım. |
| Satır sonu yorumu | Trailing / end-of-line comment | Kodun ardından aynı satıra yazılan yorum. |
| Satır sonu karakteri | Line terminator | LF, CR, LS ya da PS; yorumu bitirir. |
| Satır ayıracı / paragraf ayıracı | Line separator / paragraph separator | U+2028 ve U+2029; görünmez satır sonları. |
| Yönerge yorumu | Directive comment / pragma | Bir araca talimat veren yorum. |
| Üç eğik çizgili yönerge | Triple-slash directive | TypeScript'in `///` ile başlayan dosya başı yönergeleri. |
| Kaynak eşleme | Source map | Dönüştürülmüş kodu özgün kaynağa bağlayan dosya. |
| Yoruma almak | Commenting out | Kodu silmeden geçici olarak devre dışı bırakmak. |
| Yer imi betiği | Bookmarklet | Yer imine `javascript:` adresi olarak yazılan tek satırlık betik. |
| Yakalamayan grup | Non-capturing group | Regex'te `(?:...)`; eşleşmeyi saklamayan grup. |

## Özet

::: tip Özet
- `//` yorumu, bulunduğu yerden ilk satır sonu karakterine kadar sürer; öncesindeki kod normal çalışır.
- Satır sonu karakterleri LF, CR, LS (U+2028) ve PS (U+2029)'dur; CRLF tek satır sonu sayılır. LS ve PS görünmez olabilir ama yorumu bitirir.
- Satır sonu yoruma dahil değildir; bu yüzden ASI yorumlardan sonra da çalışır ve `return // not` satırı yine `return;` olur.
- Metin, şablon ve regex içindeki `//` yorum değildir. `//` her zaman yorum olduğundan boş regex `/(?:)/` ya da `new RegExp('')` ile yazılır.
- Sonundaki `\` yorumu alt satıra taşımaz; JavaScript'te ön işlemci yoktur.
- `TODO`, `FIXME`, `HACK`, `NOTE` gelenekseldir; `TODO`'ları bir iş kaydına bağlayın.
- ESLint, TypeScript, Prettier ve DevTools kendi yönerge yorumlarını okur; motor için bunlar sıradan yorumdur ve yazım hataları sessizce yok sayılır.
- Kodu geçici kapatmak için `//` güvenlidir; tek satıra birleştirilecek kodda ise `//` yorumdan sonraki her şeyi yutar.
:::

## Kaynaklar

- [MDN: Lexical grammar, Comments](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Lexical_grammar#comments)
- [MDN: Lexical grammar, Line terminators](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Lexical_grammar#line_terminators)
- [ECMA-262: Comments](https://tc39.es/ecma262/#sec-comments)
- [ECMA-262: Line Terminators](https://tc39.es/ecma262/#sec-line-terminators)
- [ESLint: Configure rules (yorumlarla kural kapatma)](https://eslint.org/docs/latest/use/configure/rules)
- [ESLint: no-warning-comments](https://eslint.org/docs/latest/rules/no-warning-comments)
- [TypeScript: JS projects utilizing TypeScript](https://www.typescriptlang.org/docs/handbook/intro-to-js-ts.html)
- [MDN: Source map](https://developer.mozilla.org/docs/Glossary/Source_map)
- [javascript.info: Code structure](https://javascript.info/structure)
