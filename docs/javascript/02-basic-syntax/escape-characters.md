---
title: Kaçış karakterleri (Escape Characters)
description: Ters eğik çizgiyle yazılan kaçış dizileri; tek karakterlik kaçışlar, \x, \u ve \u{} kaçışları, vekil çiftler, satır devamı, tanınmayan ve sekizli kaçışlar, şablon dizgileri ve String.raw, düzenli ifadelerde iki kat kaçış, JSON kaçışları, satır içi script öğesinde kapanış etiketi tuzağı, Windows yolları ve tanımlayıcılarda Unicode kaçışı.
---

# Kaçış karakterleri (Escape Characters)

Bir string'in içine tırnak işaretinin kendisini, bir satır sonunu ya da klavyede bulunmayan bir karakteri nasıl yazarsınız? JavaScript bunun için **ters eğik çizgiyi** (**backslash**, `\`) kullanır. Ters eğik çizgi, **kaçış karakteridir** (**escape character**): kendisinden sonra gelen karakterlerin olağan anlamından "kaçmasını" sağlar. Ters eğik çizgi ile arkasındaki karakterlerin oluşturduğu bütüne **kaçış dizisi** (**escape sequence**) denir. Bu sayfa kaçış dizilerinin hepsini, motorun onları ne zaman ve nasıl çözdüğünü ve kaçışların birden çok katmandan geçtiği durumlardaki tuzakları anlatır.

::: info Bu konuda
- Kaçış dizilerine neden ihtiyaç duyulduğu
- Motorun kaçışları ne zaman çözdüğü: kaynak metin ile string değeri farkı
- Tek karakterlik kaçışlar: `\n`, `\t`, `\r`, `\\`, `\'`, `\"`, `\b`, `\f`, `\v`, `\0`
- Sayısal kaçışlar: `\xHH`, `\uHHHH`, `\u{H…}` ve vekil çiftler (**surrogate pairs**)
- Satır devamı (**line continuation**)
- Tanınmayan kaçışlar ve sekizli kaçışların katı modda yasaklanması
- Şablon dizgilerinde kaçış ve `String.raw`
- Düzenli ifadelerde kaçış ve iki kat ters eğik çizgi
- JSON'daki kaçışlar
- HTML içinde `</script>` tuzağı ve Windows dosya yolları
- Tanımlayıcılarda Unicode kaçışı
:::

## Neden kaçış gerekir?

Bir **string değişmezi** (**string literal**) tırnakla başlar ve aynı tırnakla biter. Bu basit kural birkaç sorun doğurur:

1. **Sınırlayıcı karakter**: Tek tırnaklı bir string'in içine tek tırnak yazarsanız motor string'in bittiğini sanar.
2. **Satır sonu**: Tek ve çift tırnaklı string'ler satır sonu karakteri içeremez. Satırı string'in ortasında bölerseniz kod geçersiz olur.
3. **Görünmeyen ya da yazılması zor karakterler**: Sekme (**tab**), boş karakter (**NUL**), sıfır genişlikli boşluk gibi karakterler ekranda görünmez; bazı karakterler ise klavyede yoktur.
4. **Ters eğik çizginin kendisi**: Kaçış karakteri özel bir anlam taşıdığına göre, onu metin olarak yazmak için de bir yol gerekir.

```js
const a = 'Ali'nin kitabı'  // SyntaxError: Unexpected identifier 'nin'
const b = 'birinci satır
ikinci satır'               // SyntaxError: Invalid or unexpected token
```

Kaçış dizileri bu dört sorunu aynı mekanizmayla çözer:

```js
const a = 'Ali\'nin kitabı'           // → Ali'nin kitabı
const b = 'birinci satır\nikinci satır' // \n: satır sonu
const c = 'Klasör: C:\\Kullanıcılar'  // \\: tek bir ters eğik çizgi

console.log(b)
// → birinci satır
//   ikinci satır
```

::: tip Kaçış yerine öbür tırnağı seçin
Metinde kesme işareti (`'`) çoksa string'i çift tırnakla, çift tırnak çoksa tek tırnakla yazın; ikisi de varsa ters tırnaklı bir şablon kullanın. Böylece kaçışa gerek kalmaz ve kod daha okunur olur: `"Ali'nin kitabı"`, `'Ona "merhaba" dedi'`, `` `Ali'nin "kitabı"` ``.
:::

## Motor kaçışı ne zaman çözer?

Kaçış dizileri **kod çalışırken değil, ayrıştırılırken** çözülür. Sözcük çözümleyici (**lexer**) bir string değişmezini okurken her kaçış dizisini karşılık gelen karaktere çevirir ve string'in **değerini** (standarttaki adıyla **SV**, **String Value**) bu çevrilmiş karakterlerden oluşturur. Çalışma anında string'in içinde artık ters eğik çizgi yoktur:

<EscapeDecodeDiagram />

Bu ayrım iki önemli sonuç doğurur:

```js
console.log('A\nB'.length) // → 3 (kaynakta 6 karakter: ' A \ n B ')
console.log('\\'.length)   // → 1 (kaynakta 4 karakter, değerde tek bir \)

const sahte = '\\' + 'n'    // çalışma anında birleştirme
console.log(sahte)          // → \n  (iki karakter: ters eğik çizgi ve n; satır sonu DEĞİL)
console.log(sahte.length)   // → 2
```

Kaçış dizilerini çalışma anında parçaları birleştirerek "üretemezsiniz". Kaçış yalnızca kaynak koddaki bir değişmezin içinde anlam taşır. Bir kod noktasından çalışma anında karakter üretmek için `String.fromCodePoint(0x41)` gibi yöntemler kullanılır.

::: info Konsol neden ters eğik çizgi gösteriyor?
Node.js REPL'i ya da tarayıcı konsolu bir string'i **değer olarak** gösterirken onu tekrar kaynak koda benzer biçimde, kaçışlarıyla yazar: REPL'de `'a\tb'` yazdığınızda yanıt olarak `'a\tb'` görürsünüz. `console.log('a\tb')` ise string'in kendisini yazdırır ve gerçek bir sekme görürsünüz. String'in içinde ters eğik çizgi olduğunu sanmayın; gösterim yalnızca okunabilirlik içindir.
:::

## Tek karakterlik kaçış dizileri

ECMA-262 dokuz **tek karakterlik kaçış** (**single escape character**) tanımlar: `'`, `"`, `\`, `b`, `f`, `n`, `r`, `t`, `v`. Bunlara `\0` eklenir:

| Kaçış | Karakter | Kod noktası | Açıklama |
| --- | --- | --- | --- |
| `\n` | Satır sonu (**line feed**, LF) | U+000A | Yeni satır. Unix, Linux ve macOS'ta satır sonu karakteri. |
| `\r` | Satır başı (**carriage return**, CR) | U+000D | Windows'ta satır sonu `\r\n` (CRLF) çiftidir; HTTP başlıkları da CRLF kullanır. |
| `\t` | Yatay sekme (**horizontal tab**) | U+0009 | Sütun hizalamada kullanılır. |
| `\\` | Ters eğik çizgi (**backslash**) | U+005C | Kaçış karakterinin kendisi. |
| `\'` | Tek tırnak (**apostrophe**) | U+0027 | Tek tırnaklı string içinde. |
| `\"` | Çift tırnak (**quotation mark**) | U+0022 | Çift tırnaklı string içinde. |
| `\b` | Geri silme (**backspace**) | U+0008 | Eski terminal denetim karakteri; nadiren kullanılır. |
| `\f` | Sayfa ilerletme (**form feed**) | U+000C | Eski yazıcı denetim karakteri; JavaScript'te boşluk karakteri sayılır. |
| `\v` | Dikey sekme (**vertical tab**) | U+000B | Eski denetim karakteri; boşluk karakteri sayılır. |
| `\0` | Boş karakter (**null character**, NUL) | U+0000 | Ardından **rakam gelmiyorsa** geçerlidir. |

```js
console.log('Ad:\tAda\nYaş:\t36')
// → Ad:     Ada
//   Yaş:    36

console.log('C:\\temp')          // → C:\temp
console.log("Ona \"dur\" dedi")  // → Ona "dur" dedi
console.log('\0'.length)         // → 1
```

`\f` ve `\v` ile yazılan karakterler JavaScript kaynak kodunda **boşluk** (**whitespace**) sayılır; bu karakterler [Boşluk karakterleri (Whitespace)](./whitespace) sayfasında anlatılır.

::: warning `\b` string'de ve düzenli ifadede farklı şeydir
String'de `\b` geri silme karakteridir (U+0008). Düzenli ifade deseninde ise **sözcük sınırı** (**word boundary**) anlamına gelir: `/\bkedi\b/` "kedi" sözcüğünü tek başına arar. Yalnızca karakter sınıfının içinde, `/[\b]/` biçiminde, düzenli ifadede de geri silme karakterini gösterir.
:::

## Sayısal kaçışlar

Her karakteri kod noktasıyla da yazabilirsiniz. Bunun üç biçimi vardır:

| Biçim | Basamak | Aralık | Örnek | Sürüm |
| --- | --- | --- | --- | --- |
| `\xHH` | Tam 2 on altılık basamak | U+0000 – U+00FF | `'\x41'` → `A` | ES1 |
| `\uHHHH` | Tam 4 on altılık basamak | U+0000 – U+FFFF | `'\u00e7'` → `ç` | ES1 |
| `\u{H…}` | 1 ya da daha çok basamak, değeri en fazla 10FFFF | U+0000 – U+10FFFF | `'\u{1F600}'` → 😀 | ES2015 |

```js
console.log('\x41\x42\x43')         // → ABC
console.log('\u0131\u011f\u015f')   // → ığş
console.log('\u{41}')               // → A (süslü parantezli biçimde basamak sayısı serbest)
console.log('\u{1F600}')            // → 😀
```

Basamak sayısı kurala uymazsa ya da değer sınırı aşarsa kod hiç çalışmaz:

```js
'\x4'          // SyntaxError: Invalid hexadecimal escape sequence
'\u12'         // SyntaxError: Invalid Unicode escape sequence
'\u{110000}'   // SyntaxError: Undefined Unicode code-point
```

### Vekil çiftler (surrogate pairs)

JavaScript string'leri UTF-16 **kod birimlerinden** (**code unit**) oluşur ve bir kod birimi 16 bittir, yani en fazla 0xFFFF değerini tutabilir. Unicode'da ise 0x10FFFF'e kadar kod noktası vardır. 0xFFFF'ten büyük bir **kod noktası** (**code point**), iki kod biriminden oluşan bir **vekil çiftiyle** (**surrogate pair**) saklanır:

<SurrogatePairDiagram />

```js
console.log('\uD83D\uDE00')                  // → 😀
console.log('\uD83D\uDE00' === '\u{1F600}')  // → true (aynı iki kod birimi)
console.log('😀'.length)                     // → 2 (kod birimi sayısı)
console.log([...'😀'].length)                // → 1 (kod noktası sayısı)
console.log('😀'.charCodeAt(0).toString(16)) // → d83d (ilk kod birimi)
console.log('😀'.codePointAt(0).toString(16)) // → 1f600 (kod noktası)
```

`\u{…}` biçimi bu hesabı sizin yerinize yapar; ES2015'ten önce emoji yazmak için iki ayrı `\uHHHH` kaçışını elle hesaplamak gerekiyordu. Çiftin yalnızca yarısını içeren bir string'e **tek başına vekil** (**lone surrogate**) denir ve "iyi biçimli" (**well-formed**) değildir; ES2024'te gelen `isWellFormed()` ve `toWellFormed()` yöntemleri bunu denetler: `'\uD83D'.isWellFormed()` → `false`.

::: details Aynı görünen iki farklı string
Bazı karakterler hem tek bir kod noktasıyla hem de bir temel harf ve bir **birleşen işaretle** (**combining mark**) yazılabilir. `'\u00e9'` (é) ile `'e\u0301'` (e + birleşen akut vurgu) ekranda aynı görünür ama farklı string'lerdir: `'e\u0301' === '\u00e9'` → `false`, `'e\u0301'.length` → `2`. Karşılaştırmadan önce `normalize()` kullanın: `'e\u0301'.normalize() === '\u00e9'` → `true`.
:::

## Satır devamı (line continuation)

Ters eğik çizginin hemen ardından satır sonu gelirse, ikisi birlikte **hiçbir şey** üretmez. Buna **satır devamı** (**line continuation**, ES5) denir; uzun bir string'i kaynakta birden çok satıra bölmenizi sağlar:

```js
const uzun = 'Bu cümle kaynakta iki satıra bölündü \
ama değerinde tek satırdır.'

console.log(uzun) // → Bu cümle kaynakta iki satıra bölündü ama değerinde tek satırdır.
```

::: warning Satır devamının iki tuzağı
**Ters eğik çizgiden sonra görünmez bir boşluk** bırakırsanız satır devamı oluşmaz: `\` + boşluk tanınmayan bir kaçış sayılır, ardından gelen satır sonu ise string'in içinde yasak olduğu için `SyntaxError: Invalid or unexpected token` alırsınız. Hatanın nedeni ekranda görünmez.

**Sonraki satırın girintisi** string'e dahil olur. Kodu düzenli görünsün diye ikinci satırı girintilerseniz, o boşluklar değere girer.

Çok satırlı metin için şablon dizgisi, `+` ile birleştirme ya da bir dizinin `join()` yöntemi daha güvenlidir.
:::

## Tanınmayan kaçışlar

Ters eğik çizgiden sonra yukarıdaki listede olmayan bir karakter gelirse ne olur? ECMA-262 buna **kaçış olmayan karakter** (**NonEscapeCharacter**) der ve ters eğik çizgiyi sessizce atar; karakterin kendisi kalır:

```js
console.log('\a\d\q')  // → adq
console.log('\/')      // → /
console.log('\é')      // → é
```

Bu kural, hatalı kaçışların **hiç hata vermeden** yanlış sonuç üretmesine yol açar. Birisi `'\d+'` yazdığında bir rakam deseni yazdığını düşünür ama string'in değeri `d+` olur. Aşağıdaki "Düzenli ifadelerde kaçış" bölümü bu tuzağın sonucunu gösterir. ESLint'in `no-useless-escape` kuralı gereksiz kaçışları işaretler.

Kuralın istisnaları şunlardır:

| Ters eğik çizgiden sonra | Davranış |
| --- | --- |
| `x` | Ardından tam iki on altılık basamak gelmeli; yoksa `SyntaxError`. |
| `u` | Ardından dört basamak ya da `{…}` gelmeli; yoksa `SyntaxError`. |
| `1`–`7` ya da `0` + rakam | Eski sekizli kaçış (aşağıya bakın). |
| `8`, `9` | Gevşek modda `8`, `9`; katı modda `SyntaxError` (ES2021'de standartta netleştirildi). |
| Satır sonu | Satır devamı: hiçbir şey üretmez. |

## Sekizli kaçışlar ve katı mod

Eski JavaScript sürümleri, C dilinden alınan **sekizli** (**octal**) kaçışları destekliyordu: `'\101'` 8 tabanında 101, yani 65, yani `A` demekti. Bu yazım ECMA-262'nin ana metninden çıkarıldı ve yalnızca eski web sayfalarıyla uyum için **Annex B**'de (**LegacyOctalEscapeSequence**) bırakıldı:

```js
console.log('\101') // → A (yalnızca gevşek modda)
```

```js
'use strict'
'\101'  // SyntaxError: Octal escape sequences are not allowed in strict mode.
'\00'   // SyntaxError: Octal escape sequences are not allowed in strict mode.
'\8'    // SyntaxError: \8 and \9 are not allowed in strict mode.
'\0'    // ✓ ardından rakam gelmeyen \0 serbesttir
```

Sekizli kaçışlar [katı modda](./strict-mode) (ES5, 2009) ve şablon dizgilerinde her zaman yasaktır. Yasağın nedeni okunabilirliktir: `'\08'` gibi bir yazımın NUL karakteri ile `8` mi, yoksa başka bir şey mi olduğunu bilmek zordur (gevşek modda cevap: NUL ve `8`). Modüller ve sınıflar kendiliğinden katı modda çalıştığı için modern kodda sekizli kaçış yazamazsınız. Bir karakteri sayısal olarak yazmanız gerekiyorsa `\x` ya da `\u` kullanın: `'\x41'`, `'\u0041'`.

## Şablon dizgilerinde kaçış

Ters tırnaklı **şablon dizgileri** (**template literal**, ES2015) bütün kaçış dizilerini aynı anlamla destekler. Bunlara ek olarak:

- Ters tırnağın kendisi `` \` `` ile yazılır.
- Yerine koymayı başlatmayan bir `${` yazmak için `\${` kullanılır. Tek başına `$` ya da tek başına `{` kaçış gerektirmez.
- Satır sonu karakteri **olduğu gibi** yazılabilir; `\n` kullanmak zorunlu değildir.
- Kaynaktaki `\r\n` (CRLF) ve `\r` satır sonları, değerde her zaman `\n`'e (LF) çevrilir. Dosyanız Windows satır sonlarıyla kaydedilmiş olsa bile şablonun değeri aynıdır.
- Sekizli kaçışlar her zaman yasaktır: `` `\101` `` → `SyntaxError: Octal escape sequences are not allowed in template strings.`

```js
const ad = 'Ada'

console.log(`Ters tırnak: \``)             // → Ters tırnak: `
console.log(`Metin olarak: \${ad}`)        // → Metin olarak: ${ad}
console.log(`Değer olarak: ${ad}`)         // → Değer olarak: Ada
console.log(`birinci satır
ikinci satır`)                             // → iki satır (gerçek satır sonu)
```

### `String.raw` ve ham metin

Bir şablonun önüne bir fonksiyon adı yazarsanız (**etiketli şablon**, **tagged template**), o fonksiyon şablonun parçalarını iki biçimde alır: kaçışları çözülmüş **pişmiş** (**cooked**) metin ve kaynakta yazıldığı gibi **ham** (**raw**) metin. Yerleşik `String.raw` etiketi ham metni döndürür, yani kaçışları **çözmez**:

```js
console.log(`C:\new\table`)            // → C: + satır sonu + ew + sekme + able
console.log(String.raw`C:\new\table`)  // → C:\new\table
console.log(String.raw`\n`.length)     // → 2 (ters eğik çizgi ve n)
console.log(String.raw`\d+-${1 + 1}`)  // → \d+-2 (yerine koyma yine çalışır)
```

ES2018'den beri etiketli şablonlar geçersiz kaçışlara da izin verir. Etiketsiz `` `C:\users` `` yazımı `\u` geçerli bir Unicode kaçışı olmadığı için `SyntaxError` verir; `` String.raw`C:\users` `` ise sorunsuz çalışır. Bu durumda pişmiş metin `undefined` olur, ham metin korunur.

::: warning `String.raw` tek ters eğik çizgiyle bitemez
`` String.raw`C:\` `` yazımında son ters eğik çizgi, kapanış ters tırnağını kaçırır ve şablon hiç kapanmaz: `SyntaxError`. Ham metin bile şablonun sözdizimine uymak zorundadır. Sonda ters eğik çizgi gerekiyorsa onu ayrıca ekleyin: `` String.raw`C:` + '\\' ``.
:::

## Düzenli ifadelerde kaçış

Düzenli ifade (**regular expression**) desenlerinin kendi kaçış dizileri vardır: `\d` (rakam), `\w` (sözcük karakteri), `\s` (boşluk), `\b` (sözcük sınırı) ve özel karakterlerin kendisini aramak için `\.`, `\*`, `\(`, `\[`, `\\`. Düzenli ifade değişmezinde (`/…/`) bölü işaretinin kendisi de `\/` ile yazılır:

```js
console.log(/\d{3}/.test('a123'))      // → true
console.log(/3\.14/.test('3x14'))      // → false (\. nokta karakterinin kendisi)
console.log(/a\/b/.test('a/b'))        // → true
```

Sorun, deseni bir string'den kurduğunuzda başlar. `RegExp` kurucusuna verilen string önce JavaScript'in string kurallarından geçer; ters eğik çizgilerin bir katı orada tüketilir. Desen motoruna ancak geriye kalan ulaşır:

<EscapeLayersDiagram />

```js
new RegExp('\d+').test('123')    // → false: string değeri 'd+'; desen "bir ya da çok d harfi"
new RegExp('\\d+').test('123')   // → true:  string değeri '\d+'
/\d+/.test('123')                // → true:  değişmezde string katmanı yok
```

Ters eğik çizginin kendisini aramak dört kat ters eğik çizgi gerektirir:

```js
/\\/.test('C:\\temp')              // → true (desen: \\ → bir ters eğik çizgi)
new RegExp('\\\\').test('C:\\temp') // → true (string: \\ → desen: \\ → bir ters eğik çizgi)
new RegExp(String.raw`\\`).test('C:\\temp') // → true (String.raw string katmanını atlar)
```

::: tip Deseni string'den kurarken `String.raw` kullanın
`` new RegExp(String.raw`\d+\.\d+`) `` yazımı, desenin değişmezdeki haliyle birebir aynı görünmesini sağlar ve kat hesabını ortadan kaldırır.
:::

::: warning `u` bayrağıyla gereksiz kaçış hata olur
`u` ya da `v` bayrağı olmayan desenlerde tanınmayan bir kaçış, string'lerdeki gibi sessizce karakterin kendisine döner: `/\a/` deseni `a` harfini arar. `u` ya da `v` bayrağıyla bu gevşeklik kalkar: `/\a/u` → `SyntaxError: Invalid regular expression: /\a/u: Invalid escape`. Bu sıkılık, yazım hatalarını erken yakalamanızı sağlar.
:::

::: details Kullanıcı girdisinden desen üretmek: `RegExp.escape`
Kullanıcının yazdığı bir metni düzenli ifadenin içinde aramak istiyorsanız, metindeki `.`, `*`, `(` gibi özel karakterlerin kaçırılması gerekir; yoksa `'1.5'` aranırken `'1x5'` de eşleşir. ES2025 bu iş için `RegExp.escape()` yöntemini ekledi: `new RegExp(RegExp.escape(arananMetin))`. Yöntem güncel tarayıcılarda ve Node.js 24'te bulunur; eski ortamlarda kendi kaçırma fonksiyonunuzu yazmanız ya da bir kütüphane kullanmanız gerekir.
:::

## JSON'daki kaçışlar

JSON (**JavaScript Object Notation**, ECMA-404 ve RFC 8259), JavaScript'ten doğmuş ama ondan **daha katı** bir veri biçimidir. JSON string'leri yalnızca çift tırnakla yazılır ve yalnızca şu kaçışları kabul eder:

| JSON'da geçerli | JSON'da geçersiz (JavaScript'te geçerli) |
| --- | --- |
| `\"`, `\\`, `\/`, `\b`, `\f`, `\n`, `\r`, `\t`, `\uHHHH` | `\'`, `\xHH`, `\u{…}`, `\v`, `\0`, satır devamı, tanınmayan kaçışlar (`\a`) |

Ayrıca U+0000 – U+001F arasındaki denetim karakterleri (satır sonu, sekme…) JSON string'inde **olduğu gibi** bulunamaz; mutlaka kaçırılmalıdır:

```js
JSON.parse('"\\u00e7"')   // → 'ç'
JSON.parse('"\\/"')       // → '/'
JSON.parse("'tek tırnak'") // SyntaxError: Unexpected token ''', "'tek tırnak'" is not valid JSON
JSON.parse('"\\x41"')     // SyntaxError: Bad escaped character in JSON at position 2 (line 1 column 3)
```

### JSON'u JavaScript string'inin içine yazmak

JSON metnini bir JavaScript string değişmezinin içine yazdığınızda kaçışlar yine **iki kattan** geçer: önce JavaScript, sonra `JSON.parse`. Değeri `C:\temp` olan bir yolu JSON içinde göstermek için JSON metninde `C:\\temp`, bunu JavaScript string'inde yazmak için `C:\\\\temp` gerekir:

```js
const metin = '{"yol": "C:\\\\temp"}' // JS katmanı → {"yol": "C:\\temp"}
console.log(JSON.parse(metin).yol)    // JSON katmanı → C:\temp
```

Bu hesapla uğraşmayın. JSON'u elle string olarak yazmak yerine bir nesne oluşturup `JSON.stringify` ile üretin; kaçışları o sizin için doğru yapar:

```js
console.log(JSON.stringify({ yol: 'C:\\temp', not: 'a\nb' }))
// → {"yol":"C:\\temp","not":"a\nb"}
```

::: info ES2019'un iki JSON düzeltmesi
**JSON üst kümesi** (**JSON superset**, ES2019): U+2028 (satır ayırıcı) ve U+2029 (paragraf ayırıcı) karakterleri JSON'da string içinde serbestti ama JavaScript string değişmezlerinde yasaktı. ES2019 bu yasağı kaldırdı; artık her geçerli JSON metni geçerli bir JavaScript ifadesidir. **İyi biçimli `JSON.stringify`** (**well-formed JSON.stringify**, ES2019): tek başına vekiller artık bozuk karakter olarak değil, `\ud800` gibi kaçışlarla yazılır.
:::

## HTML içinde `</script>` tuzağı

JavaScript'i doğrudan bir HTML sayfasının içine, satır içi (**inline**) bir `<script>` etiketiyle yazdığınızda, kodunuzu önce **HTML ayrıştırıcısı** okur. HTML ayrıştırıcısı JavaScript bilmez; `<script>` öğesinin nerede bittiğini bulmak için yalnızca `</script>` karakter dizisini arar. Bu dizi bir JavaScript string'inin içinde olsa bile öğe orada kapanır:

```html
<script>
  const sablon = '</script><p>merhaba</p>'
  console.log(sablon)
</script>
```

Tarayıcı `<script>` öğesini string'in ortasında kapatır. JavaScript motoruna yalnızca `const sablon = '` kısmı ulaşır ve `SyntaxError: Invalid or unexpected token` (kapanmamış string) alınır; geri kalan `<p>merhaba</p>'` metni ise sayfada HTML olarak görünür. Etiket büyük harfle yazılmış olsa da (`</SCRIPT>`) sonuç aynıdır.

Çözüm, eğik çizgiyi kaçırmaktır. `\/` JavaScript'te tanınmayan bir kaçıştır ve değeri `/` olur; ama HTML ayrıştırıcısı artık `</script>` dizisini görmez:

```html
<script>
  const sablon = '<\/script><p>merhaba</p>' // ✓ değer yine '</script><p>merhaba</p>'
</script>
```

HTML standardı daha da güvenli bir kural önerir: script içeriğinde geçen `<!--`, `<script` ve `</script` dizilerini `\x3C!--`, `\x3Cscript` ve `\x3C/script` olarak yazın (`\x3C`, `<` karakteridir). En temiz çözüm ise kodu ayrı bir `.js` dosyasına koymaktır; dış dosyadaki kodu HTML ayrıştırıcısı okumaz.

::: danger Sunucuda üretilen veriyi sayfaya gömmek
Sunucu tarafında bir nesneyi `JSON.stringify` ile satır içi `<script>` etiketine gömmek yaygın bir kalıptır. Ancak `JSON.stringify`, `<` ve `/` karakterlerini kaçırmaz. Kullanıcıdan gelen bir alan `</script><script>kotuKod()</script>` içeriyorsa, sayfanıza saldırganın kodu enjekte edilir (**XSS**, **cross-site scripting**). Gömmeden önce en azından `<` karakterlerini `\u003c` ile değiştirin (`json.replace(/</g, '\\u003c')`) ya da bu işi yapan bir kütüphane kullanın. `\u003c` JSON'da da JavaScript'te de geçerli bir kaçış olduğu için verinin değeri değişmez.
:::

## Windows dosya yolları

Windows dosya yolları ayırıcı olarak ters eğik çizgi kullanır. Bir yolu string'e olduğu gibi yazmak, kaçış kurallarıyla çakışır:

```js
console.log('C:\new\table')   // ✗ C: + satır sonu + ew + sekme + able
console.log('C:\yedek')       // ✗ C:yedek (\y tanınmayan kaçış, sessizce y olur)
console.log('C:\users')       // ✗ SyntaxError: Invalid Unicode escape sequence
console.log('C:\x64\veri')    // ✗ C:d + dikey sekme + eri (\x64 = 'd')
```

Hataların üçü sessizdir; yalnızca `\u` ile başlayan klasör adı kodun çalışmasını durdurur. Doğru yazımlar:

```js
'C:\\new\\table'            // ✓ her ters eğik çizgiyi ikiye katlayın
String.raw`C:\new\table`    // ✓ ham metin (sonda tek \ olmamalı)
'C:/new/table'              // ✓ Windows API'lerinin çoğu ve Node.js eğik çizgiyi de kabul eder
```

Node.js'te yolları elle birleştirmek yerine `path.join('C:', 'new', 'table')` gibi `node:path` modülünün fonksiyonlarını kullanmak, hem kaçış sorununu hem de işletim sistemleri arasındaki ayırıcı farkını ortadan kaldırır.

## Tanımlayıcılarda Unicode kaçışı

Kaçış dizileri yalnızca string'lerde değil, **tanımlayıcılarda** (**identifier**) da kullanılabilir. Bir değişken ya da özellik adındaki herhangi bir karakter `\uHHHH` ya da `\u{…}` ile yazılabilir:

```js
const \u0061 = 5          // a adlı değişken
console.log(a)            // → 5

const nesne = { \u0062: 1 } // b adlı özellik
console.log(nesne.b)      // → 1

const \u00e7ay = 'demli'  // çay adlı değişken
console.log(çay)          // → demli
```

Bu özellik, kaynak dosyanın yalnızca ASCII karakterlerle kaydedilmesi gerektiği eski ortamlar için vardır. Kurallar:

- Kaçışla yazılan karakter, o konumda tanımlayıcıda **zaten geçerli** bir karakter olmalıdır. Emoji tanımlayıcıda geçerli değildir; `const \u{1F600} = 1` → `SyntaxError: Invalid or unexpected token`. Hangi karakterlerin geçerli olduğu [Tanımlayıcı (Identifier)](./identifier) sayfasında anlatılır.
- **Anahtar sözcükler** kaçışla yazılamaz: `\u0069f (x) {}` ne bir `if` deyimi ne de geçerli bir ad olur; `const \u0069f = 1` `SyntaxError: Keyword must not contain escaped characters` verir. Böylece kaçış, bir ayrılmış sözcüğü gizlemenin yolu olamaz (bkz. [Anahtar sözcük (Keyword)](./keyword)).
- Kaçışlar yalnızca string, şablon, düzenli ifade ve tanımlayıcılarda çözülür. Operatörlerde, sayılarda ve yorumlarda ters eğik çizginin özel bir anlamı yoktur.

::: tip Okunabilirlik
Tanımlayıcılarda kaçış kullanmak, kodu okuyan herkesi yanıltır. Modern araçların hepsi UTF-8 kaynak dosyalarını destekler; bu özelliği yalnızca otomatik üretilmiş kodda görmeyi bekleyin.
:::

## Bağlamlara göre kaçış kuralları

| Bağlam | Kaçışları kim çözer? | Dikkat edilecek nokta |
| --- | --- | --- |
| `'…'`, `"…"` string | JavaScript lexer'ı | Satır sonu yazılamaz; tanınmayan kaçış sessizce atılır; katı modda sekizli kaçış yasak. |
| `` `…` `` şablon | JavaScript lexer'ı | Satır sonu serbest; `` \` `` ve `\${` gerekir; sekizli kaçış her zaman yasak. |
| `` String.raw`…` `` | Hiç kimse (ham metin) | Sonda tek ters eğik çizgi olamaz. |
| `/…/` düzenli ifade değişmezi | Düzenli ifade ayrıştırıcısı | `/` için `\/` gerekir; `u`/`v` bayrağıyla gereksiz kaçış hatadır. |
| `new RegExp('…')` | Önce JS lexer'ı, sonra düzenli ifade ayrıştırıcısı | Ters eğik çizgiler iki katına çıkar. |
| `JSON.parse('…')` | Önce JS lexer'ı, sonra JSON ayrıştırıcısı | JSON kaçış listesi daha dardır; tek tırnak geçersizdir. |
| Satır içi `<script>` | Önce HTML ayrıştırıcısı, sonra JS lexer'ı | `</script>` dizisi string içinde bile öğeyi kapatır; `<\/script>` yazın. |
| Tanımlayıcı | JavaScript lexer'ı | Anahtar sözcükler kaçışla yazılamaz. |

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Kaçış karakteri | Escape character | Ardındaki karakterlerin özel anlamla okunmasını sağlayan `\`. |
| Kaçış dizisi | Escape sequence | `\` ile başlayan ve tek bir karaktere çevrilen yazım, örneğin `\n`. |
| Ters eğik çizgi | Backslash | `\` karakteri (U+005C). |
| String değişmezi | String literal | Kaynak kodda tırnakla yazılan string. |
| String değeri | String value (SV) | Kaçışlar çözüldükten sonra string'in gerçek içeriği. |
| Satır sonu | Line feed (LF) | U+000A; `\n`. |
| Satır başı | Carriage return (CR) | U+000D; `\r`. |
| Kod noktası | Code point | Unicode'da bir karaktere verilen sayı (U+0000 – U+10FFFF). |
| Kod birimi | Code unit | UTF-16'da 16 bitlik birim; string'in `length` değeri bunu sayar. |
| Vekil çift | Surrogate pair | 0xFFFF'ten büyük bir kod noktasını saklayan iki kod birimi. |
| Tek başına vekil | Lone surrogate | Çiftin yalnızca bir yarısı; iyi biçimli olmayan string. |
| Birleşen işaret | Combining mark | Önceki harfin üzerine eklenen vurgu gibi karakter. |
| Satır devamı | Line continuation | `\` + satır sonu; değere hiçbir şey eklemez. |
| Kaçış olmayan karakter | NonEscapeCharacter | Tanınmayan kaçışta ters eğik çizgisi atılan karakter. |
| Sekizli kaçış | Octal escape sequence | `\101` gibi eski kaçış; katı modda yasak. |
| Etiketli şablon | Tagged template | Önünde bir fonksiyon adı bulunan şablon dizgisi. |
| Pişmiş / ham metin | Cooked / raw string | Şablon parçasının kaçışları çözülmüş ve çözülmemiş halleri. |
| Siteler arası betik çalıştırma | Cross-site scripting (XSS) | Sayfaya saldırganın kodunun enjekte edilmesi. |

## Özet

::: tip Özet
- Ters eğik çizgi kaçış karakteridir; kaçış dizileri kaynak koddaki bir değişmezin içinde, ayrıştırma sırasında tek bir karaktere çevrilir. Çalışma anında `'\\' + 'n'` birleştirmek satır sonu üretmez.
- Tek karakterlik kaçışlar: `\n`, `\t`, `\r`, `\\`, `\'`, `\"`, `\b`, `\f`, `\v` ve ardından rakam gelmeyen `\0`.
- `\xHH` tam iki, `\uHHHH` tam dört basamak ister; `\u{…}` (ES2015) U+10FFFF'e kadar her kod noktasını yazar. 0xFFFF'ten büyük karakterler iki kod birimi (vekil çift) kaplar ve `length` değerleri 2'dir.
- `\` + satır sonu satır devamıdır; arkasında görünmez boşluk bırakmayın.
- Tanınmayan kaçışlar sessizce karakterin kendisine döner: `'\d'` → `'d'`. Sekizli kaçışlar katı modda ve şablonlarda yasaktır.
- Şablonlarda `` \` `` ve `\${` kullanılır; `String.raw` kaçışları çözmeden ham metni verir.
- Deseni string'den kurarken ters eğik çizgiler iki katına çıkar: `new RegExp('\\d')`; `String.raw` bunu ortadan kaldırır.
- JSON yalnızca çift tırnak ve dar bir kaçış listesi kabul eder; JSON'u elle yazmak yerine `JSON.stringify` kullanın.
- Satır içi `<script>` içinde `</script>` yazmayın; `<\/script>` ya da `\x3C/script` yazın. Gömülü JSON'da `<` karakterini `\u003c` ile kaçırın.
- Windows yollarında ters eğik çizgileri ikiye katlayın, `String.raw` ya da `/` kullanın.
- Tanımlayıcılarda `\u` kaçışı geçerlidir ama anahtar sözcükler kaçışla yazılamaz.
:::

## Kaynaklar

- [MDN: String](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String)
- [MDN: Lexical grammar](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Lexical_grammar)
- [MDN: Template literals](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Template_literals)
- [MDN: String.raw()](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/raw)
- [MDN: Regular expressions](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Regular_expressions)
- [MDN: JSON](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/JSON)
- [MDN: The script element](https://developer.mozilla.org/docs/Web/HTML/Element/script)
- [ECMA-262: String Literals](https://tc39.es/ecma262/#sec-literals-string-literals)
- [ECMA-262: Template Literal Lexical Components](https://tc39.es/ecma262/#sec-template-literal-lexical-components)
- [ECMA-262: Additional ECMAScript Features for Web Browsers (Annex B)](https://tc39.es/ecma262/#sec-additional-ecmascript-features-for-web-browsers)
- [javascript.info: Strings](https://javascript.info/string)
- [javascript.info: Escaping, special characters](https://javascript.info/regexp-escaping)
