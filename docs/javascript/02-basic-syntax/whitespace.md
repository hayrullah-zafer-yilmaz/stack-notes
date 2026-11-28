---
title: Boşluk karakterleri (Whitespace)
description: ECMA-262'deki WhiteSpace ve LineTerminator sınıfları, motorun boşlukları token ayırıcı olarak kullanıp atması, boşluğun ve satır sonunun anlam değiştirdiği yerler, metin, şablon ve regex içindeki boşluk, girinti ve biçimlendirme araçları, NBSP ve sıfır genişlikli karakter tuzakları, trim() ve küçültme.
---

# Boşluk karakterleri (Whitespace)

**Boşluk karakterleri** (**whitespace**), ekranda görünür bir iz bırakmayan ama metni bölen karakterlerdir: boşluk tuşunun ürettiği karakter, sekme (**tab**), satır sonu ve birkaç Unicode karakteri. JavaScript motoru için boşluk çoğu zaman yalnızca bir **ayırıcıdır**: token'ları birbirinden ayırır, sonra atılır. Bu yüzden aynı kodu tek satıra sıkıştırabilir ya da bol boşlukla yayabilirsiniz. Ama "çoğu zaman" önemli bir kayıttır: boşluğun ve özellikle satır sonunun anlamı değiştirdiği yerler vardır ve görünmez bazı karakterler, en deneyimli geliştiriciyi bile saatlerce uğraştırabilir.

::: info Bu konuda
- Motorun boşlukları nasıl gördüğü: token ayırıcı olarak kullanıp atması
- ECMA-262'deki iki sınıf: boşluk (**WhiteSpace**) ve satır sonu (**LineTerminator**)
- Boşluğun zorunlu olduğu yerler ve en uzun eşleşme kuralı: `a + +b` ile `a++b`, `1 .toString()`
- Satır sonunun anlam değiştirdiği yerler: `return`, `throw`, sonek `++`, `=>`
- Metin, şablon ve düzenli ifade içindeki boşluk
- Girinti, sekme-boşluk tartışması, `.editorconfig` ve Prettier
- Görünmez karakter tuzakları: NBSP, sıfır genişlikli karakterler, BOM, yön denetim karakterleri
- `trim()`, `Number()` ve `JSON.parse()` hangi boşlukları tanır?
- Küçültme (**minification**): hangi boşluklar silinir, hangileri kalır?
:::

## Motorun gözünde boşluk

Motor kaynak kodu bir Unicode karakter dizisi olarak alır ve **sözcük çözümleyici** (**lexer**) ile token'lara ayırır (bkz. [JavaScript Engine](../01-introduction/javascript-engine)). Lexer bir boşluk karakterine geldiğinde o an okuduğu token'ı bitirir, boşluğu atlar ve bir sonraki token'a başlar. Boşluk hiçbir zaman token'ın kendisi olmaz.

Bu yüzden aşağıdaki üç yazım motor için birebir aynıdır:

```js
let toplam = 1 + 2

let    toplam   =   1   +   2

let toplam=1+2
```

Üçü de aynı altı token'ı üretir: `let`, `toplam`, `=`, `1`, `+`, `2`. Bir deyimi birden çok satıra yaymak da serbesttir:

```js
const sonuc = Math.max(
  10,
  20,
  30,
)

console.log(sonuc) // → 30
```

[Yorum satırları](./comments) da lexer için boşluk gibidir: yorum atılır ama iki token arasında ayırıcı olarak kalır.

## ECMA-262'deki iki sınıf

Standart, görünmez karakterleri iki ayrı sınıfa ayırır. Bu ayrım önemlidir, çünkü dilbilgisinin birçok kuralı yalnızca satır sonlarına bakar.

<WhitespaceClassesDiagram />

### Boşluk karakterleri (WhiteSpace)

| Kod noktası | Kısaltma | Adı | Kaçış dizisi | Not |
| --- | --- | --- | --- | --- |
| U+0009 | TAB | Character Tabulation (yatay sekme) | `\t` | Girintide kullanılan sekme. |
| U+000B | VT | Line Tabulation (dikey sekme) | `\v` | Pratikte neredeyse hiç kullanılmaz. |
| U+000C | FF | Form Feed (sayfa ilerletme) | `\f` | Eski yazıcı denetim karakteri. |
| U+FEFF | ZWNBSP | Zero Width No-Break Space | `\uFEFF` | Dosya başında bayt sırası işareti (**BOM**) olarak görülür. |
| Zs kategorisi | USP | Unicode "Space_Separator" kategorisindeki her karakter | | Aşağıdaki tablo. |

Unicode'un **Zs** (**Space_Separator**, boşluk ayıracı) genel kategorisindeki on yedi karakterin tamamı JavaScript'te boşluk sayılır:

| Kod noktası | Adı | Nereden gelir? |
| --- | --- | --- |
| U+0020 | Space (SP) | Boşluk tuşu. En sık kullanılan boşluk. |
| U+00A0 | No-Break Space (NBSP) | HTML'deki `&nbsp;`, kelime işlemciler, bazı klavye düzenleri. |
| U+1680 | Ogham Space Mark | Ogam yazısı. |
| U+2000 – U+200A | En Quad, Em Space, Thin Space, Hair Space… | Dizgi (**typography**) boşlukları; metin kopyalarken gelebilir. |
| U+202F | Narrow No-Break Space | Fransızcada noktalama öncesi; bazı tarih/saat biçimlendirmeleri. |
| U+205F | Medium Mathematical Space | Matematik dizgisi. |
| U+3000 | Ideographic Space | Çince, Japonca ve Korece metinlerde tam genişlik boşluk. |

ECMA-262'nin eski sürümleri SP ve NBSP'yi ayrı satırlarda sayardı; güncel sürümlerde ikisi de "Zs kategorisindeki her karakter" (USP) maddesinin içindedir. Sonuç aynıdır.

```js
// Bunların hepsi geçerli kod; aradaki karakterler sırasıyla NBSP ve U+3000:
eval('let\u00A0a = 1; a')  // → 1
eval('let\u3000b = 2; b')  // → 2
```

::: details U+180E: boşluk olmaktan çıkan karakter
Moğolca ünlü ayıracı (U+180E, Mongolian Vowel Separator) Unicode 6.3'e (2013) kadar Zs kategorisindeydi, dolayısıyla JavaScript'te de boşluktu. Unicode 6.3 onu biçim karakterlerine (**Cf**) taşıdı; ECMAScript Unicode'un güncel sürümünü izlediği için motorlar da onu boşluk saymayı bıraktı. Bugün `/\s/.test('\u180E')` sonucu `false`'tur. Boşluk tanımının, standardın izlediği Unicode sürümüne bağlı olduğunu gösteren küçük bir örnektir.
:::

### Satır sonu karakterleri (LineTerminator)

| Kod noktası | Kısaltma | Adı | Kaçış dizisi | Nerede? |
| --- | --- | --- | --- | --- |
| U+000A | LF | Line Feed | `\n` | Unix, Linux, macOS |
| U+000D | CR | Carriage Return | `\r` | Eski Mac OS; Windows'ta CRLF'nin ilk yarısı |
| U+2028 | LS | Line Separator | `\u2028` | Unicode satır ayıracı |
| U+2029 | PS | Paragraph Separator | `\u2029` | Unicode paragraf ayıracı |

Windows'un kullandığı **CRLF** (`\r\n`) çifti, dilbilgisinde tek bir **satır sonu dizisi** (**LineTerminatorSequence**) sayılır; iki ayrı satır sonu değildir. Unicode'un satır sonu saydığı U+0085 (NEL, Next Line) ise JavaScript'te ne satır sonu ne de boşluktur.

Satır sonları neden ayrı bir sınıftır? Çünkü dilin birçok kuralı yalnızca onlara bakar:

- [Otomatik noktalı virgül ekleme](./asi) (ASI) satır sonlarına göre çalışır.
- `return`, `throw`, `break`, `continue`, sonek `++`/`--`, `=>` gibi yerlerde satır sonu yasaktır ya da anlamı değiştirir.
- [Tek satırlık yorum](./single-line-comments) ilk satır sonunda biter.
- Tek ya da çift tırnaklı bir metnin içinde LF ve CR doğrudan bulunamaz.

## Boşluk nerede zorunludur?

İki token arasında boşluk ancak lexer onları başka türlü ayıramıyorsa zorunludur. En sık görülen durum, iki **ad benzeri** token'ın (anahtar sözcük, tanımlayıcı, sayı) yan yana gelmesidir:

```js
let x = 5           // ✓ "let" ve "x" ayrı token
letx = 5            // ✗ tek bir ad: "letx" adlı (bildirilmemiş) bir değişkene atama

typeof x            // ✓ → "number"
typeofx             // ✗ ReferenceError: typeofx is not defined
```

`letx = 5` satırı bir sözdizimi hatası bile vermez: katı olmayan modda `letx` adlı küresel bir değişken oluşturur, [katı modda](./strict-mode) `ReferenceError: letx is not defined` verir. Boşluğun eksikliği hatayı başka bir yere taşımıştır.

Noktalama işaretleri (**punctuator**: `=`, `(`, `[`, `;`, `+`…) ise kendiliğinden ayrılır; çevrelerinde boşluk gerekmez:

```js
for(const sayi of[1,2,3])console.log(sayi) // geçerli, ama okunmaz
```

### En uzun eşleşme kuralı

Lexer her adımda, o noktadan başlayarak oluşturabileceği **en uzun** token'ı seçer. Bu kurala **en uzun eşleşme** (**longest match** ya da **maximal munch**) denir. Boşluğun anlamı değiştirdiği yerlerin çoğu bu kuraldan doğar.

<WhitespaceTokenSplitDiagram />

```js
let a = 5, b = 2

a + +b    // → 7    token'lar: a  +  +  b     → a + (+b)
a++b      // ✗ SyntaxError: Unexpected identifier 'b'  token'lar: a  ++  b
a+++b     // → 7    token'lar: a  ++  +  b    → (a++) + b, sonra a = 6

a - -b    // → 8    a - (-b)  (a şimdi 6)
a--b      // ✗ SyntaxError: Unexpected identifier 'b'
```

`a++b` yazdığınızda lexer `+` gördükten sonra bir `+` daha görür ve `++` token'ını seçer; ardından gelen `b`, `a++` ifadesinin yanında anlamsız kalır. `a + +b` yazınca aradaki boşluk iki `+` işaretini ayırır: biri toplama, diğeri **tekli artı** (**unary plus**) operatörüdür.

Aynı kural token'ın içine boşluk koymanızı da engeller; bir operatörü bölerseniz iki ayrı token elde edersiniz:

```js
a === b   // ✓ tek token: ===
a = = b   // ✗ SyntaxError: Unexpected token '='
a => b    // ✓ tek token: => (ok fonksiyonu, arrow function)
a = > b   // ✗ SyntaxError
```

### Sayı ve nokta: `1.toString()`

Lexer bir sayı okurken ardından gelen `.` karakterini **ondalık noktası** sayar, çünkü `1.` geçerli bir sayıdır (`1.0` ile aynı). Bu yüzden bir tamsayının hemen arkasına yöntem çağrısı yazamazsınız:

```js
1.toString()     // ✗ SyntaxError: Invalid or unexpected token
                 //   lexer "1." sayısını okur, sonra "toString" ile karşılaşır

1 .toString()    // ✓ → "1"   boşluk sayıyı bitirdi; "." artık özellik erişimi
1..toString()    // ✓ → "1"   ilk nokta ondalık, ikincisi özellik erişimi
(1).toString()   // ✓ → "1"   en okunaklı yol
1.5.toString()   // ✓ → "1.5" sayının zaten bir ondalık noktası var
```

Sayıların içine boşluk da konamaz. Büyük sayıları okunur kılmak için ES2021'den beri **sayısal ayırıcı** (**numeric separator**) `_` kullanılır:

```js
const nufus = 85 000 000  // ✗ SyntaxError: Unexpected number
const nufus = 85_000_000  // ✓ → 85000000
```

### `?.` ve rakam

İsteğe bağlı zincirleme (**optional chaining**, ES2020) operatörü `?.` için standart özel bir kural koyar: `?.` ardından bir rakam geliyorsa token `?.` olarak okunmaz. Böylece ES2020'den önce yazılmış `a?.5:1` gibi kodlar eskisi gibi koşul operatörü olarak çalışmaya devam eder:

```js
const kosul = true
kosul?.5:1    // → 0.5  (kosul ? .5 : 1)

const p = null
p?.ad         // → undefined
p? .ad        // ✗ SyntaxError: Unexpected token '.'  (boşluk ?. token'ını böldü)
```

## Boşluğun serbest olduğu yerler

Token'lar zaten ayrılabiliyorsa aralarına istediğiniz kadar boşluk, sekme ya da satır sonu koyabilirsiniz. Bu serbestlik, okunaklı biçimlendirmenin temelidir:

```js
// Özellik erişiminde noktanın çevresi: yöntem zinciri her satıra bir adım
const sonuc = [5, 3, 8, 1]
  .filter((n) => n > 2)
  .map((n) => n * 10)
  .sort((a, b) => a - b)

console.log(sonuc) // → [30, 50, 80]
```

Bu tarz, `.` ile başlayan satırın bir önceki satıra bağlanacağını bilen ASI kuralları sayesinde güvenlidir. Satır başı `(`, `[`, `` ` `` ile başladığında ise durum tehlikelidir; ayrıntılar [ASI](./asi) sayfasındadır.

## Satır sonunun anlam değiştirdiği yerler

Boşluk ile satır sonu çoğu yerde aynı işi görür. Ama bazı dilbilgisi kuralları "burada satır sonu olamaz" der. Standart bu kurallara **kısıtlı üretim** (**restricted production**) adını verir. Satır sonunu bu noktalara koyarsanız kod ya başka anlama gelir ya da hata verir:

```js
function puan() {
  return
    42
}
puan()                       // → undefined  (ASI: "return;")

throw
  new Error('olmadı')        // ✗ SyntaxError: Illegal newline after throw

let i = 0
i
++
i                            // "i; ++i;" olarak okunur, i → 1

const kare = (x)
  => x * x                   // ✗ SyntaxError: Unexpected token '=>'
```

Kuralların tam listesi ve nedenleri [Otomatik noktalı virgül ekleme (ASI)](./asi) sayfasında anlatılır. Burada akılda tutulacak ilke şudur: `return`, `throw`, `break`, `continue` ve `yield` anahtar sözcüklerinden sonraki değeri aynı satıra yazın; `++` ve `--` operatörlerini işleneninden ayırmayın; `=>` okunu parametrelerle aynı satırda başlatın.

## Metin, şablon ve regex içindeki boşluk

Lexer bir token'ın içindeyken boşluk ayırıcı değildir; token'ın bir parçasıdır ve olduğu gibi korunur.

### Metin değişmezleri

```js
'ab' === 'a b'     // → false
'a b'.length       // → 3
'a\tb'             // sekme karakteri içeren metin
```

Tek ya da çift tırnaklı bir metne doğrudan satır sonu (LF ya da CR) yazamazsınız:

```js
const mesaj = 'birinci satır
ikinci satır'
// ✗ SyntaxError: Invalid or unexpected token
```

Bunun yerine `\n` kaçış dizisini ya da şablon değişmezini kullanın. Kaçış dizilerinin tamamı [Kaçış karakterleri](./escape-characters) sayfasındadır.

::: info LS ve PS metinde: ES2019
U+2028 ve U+2029 satır sonu sayıldığı için ES2019'dan önce metin değişmezlerinin içine doğrudan yazılamıyordu. JSON ise bu karakterlere izin veriyordu; yani geçerli bir JSON metni, JavaScript koduna yapıştırıldığında hata verebiliyordu. ES2019 ("JSON superset" önerisi) bu iki karakteri metin değişmezlerinde serbest bıraktı. LF ve CR için yasak sürüyor.
:::

### Şablon değişmezleri

Şablon değişmezi (**template literal**, ES2015) satır sonlarını ve girintiyi olduğu gibi metne katar. Bu bazen istenmeyen boşluklara yol açar:

```js
function mesajOlustur(ad) {
  return `Merhaba ${ad},
    hesabınız oluşturuldu.`
}

console.log(JSON.stringify(mesajOlustur('Ayşe')))
// → "Merhaba Ayşe,\n    hesabınız oluşturuldu."  (kod girintisi metne girdi)
```

Şablon değişmezinde bir ayrıntı daha vardır: kaynak dosya Windows biçiminde (CRLF) kaydedilmiş olsa bile şablondaki her satır sonu `\n` olarak gelir. Standart, şablon içindeki CRLF ve tek CR'yi LF'ye **normalleştirir**; bu, `String.raw` ile alınan ham metin için de geçerlidir. Böylece aynı kod her işletim sisteminde aynı metni üretir.

### Düzenli ifadeler

Düzenli ifadede boşluk, eşleşmesi gereken bir karakterdir:

```js
/a b/.test('ab')     // → false
/a b/.test('a b')    // → true

// Herhangi bir boşluk karakteri için \s sınıfı:
'  bir   iki  '.trim().split(/\s+/) // → ["bir", "iki"]
```

Bazı dillerdeki (Perl, Python) boşlukları yok sayan "genişletilmiş mod" (`x` bayrağı) ES2025 itibarıyla JavaScript'te yoktur; desenin içine okunurluk için boşluk koyarsanız o boşluk da aranır. `\s` sınıfı, JavaScript'in boşluk ve satır sonu saydığı karakterlerin tamamıyla eşleşir.

## Girinti ve okunabilirlik

**Girinti** (**indentation**), satırların başına konan boşluklarla kodun yapısını gösterme biçimidir. Python'da girinti dilbilgisinin parçasıdır; JavaScript'te ise motor girintiye hiç bakmaz. Yapıyı süslü parantezler belirler, girinti yalnızca okura yöneliktir. Bu, girintinin yanıltabileceği anlamına gelir:

```js
let girisYapti = false

if (girisYapti)
  hosgeldinDe()
  menuyuGoster()  // ✗ girinti if'in içinde gösteriyor, ama her zaman çalışır
```

Süslü parantez olmadan `if` yalnızca hemen ardından gelen tek deyimi kapsar; `menuyuGoster()` girintisine rağmen `if`'in dışındadır. Çözüm, her zaman blok kullanmak ve girintiyi bir araca bırakmaktır. Bloklar [Kod blokları](./code-blocks) sayfasında anlatılır.

### İki boşluk, dört boşluk ya da sekme

| Seçenek | Kimler kullanır? | Artısı | Eksisi |
| --- | --- | --- | --- |
| 2 boşluk | Prettier varsayılanı; Google, Airbnb ve Standard stil rehberleri | JavaScript'te en yaygın; iç içe kod ekrana sığar | Derin iç içe yapıları ayırt etmek zorlaşabilir |
| 4 boşluk | Bazı ekipler ve başka dillerden gelen gelenekler | Yapı daha belirgin | Satırlar çabuk uzar |
| Sekme | Bazı projeler; Go dilinin `gofmt` aracı gibi gelenekler | Her okur genişliği kendi editöründe seçer; görme güçlüğü olan geliştiriciler için erişilebilirlik avantajı | Farklı ortamlarda (terminal, kod inceleme aracı) farklı genişlikte görünür |

Hangisini seçtiğinizden çok, bir projede **tek bir** seçeneğin tutarlı biçimde uygulanması önemlidir. Sekme ile boşluğu karıştırmak en kötü seçenektir: kod bir editörde düzgün, ötekinde dağınık görünür.

### Kuralı araçlara bırakın: `.editorconfig` ve Prettier

**EditorConfig**, proje kökündeki `.editorconfig` dosyasıyla editörlere temel biçim kurallarını bildirir. VS Code (eklentiyle), JetBrains editörleri ve birçok başka editör bu dosyayı okur:

```ini
# .editorconfig
root = true

[*]
charset = utf-8
end_of_line = lf
indent_style = space
indent_size = 2
insert_final_newline = true
trim_trailing_whitespace = true

[*.md]
trim_trailing_whitespace = false
```

Son bölüm Markdown dosyaları içindir: Markdown'da satır sonundaki iki boşluk bir satır kırma anlamına gelir, silinmemelidir.

**Prettier** ise bir **kod biçimlendiricidir** (**code formatter**): kodu ayrıştırır, AST'ye çevirir ve kendi kurallarıyla yeniden yazar. Girinti, satır uzunluğu, boşluklar ve satır kırmaları hakkındaki bütün tartışmayı tek bir araca devreder. Varsayılan değerleri `tabWidth: 2`, `useTabs: false`, `printWidth: 80` ve (Prettier 2.0'dan, 2020'den beri) `endOfLine: "lf"` biçimindedir:

```json
{
  "useTabs": false,
  "tabWidth": 2,
  "printWidth": 80,
  "endOfLine": "lf"
}
```

Prettier kodu yeniden yazdığı için yukarıdaki yanıltıcı girinti örneğini de düzeltir: `menuyuGoster()` satırını `if` ile aynı hizaya çeker ve gerçek yapıyı görünür kılar.

::: tip Satır sonlarını depoda sabitleyin
Windows kullanan ve kullanmayan geliştiricilerin aynı depoda çalıştığı projelerde, satır sonları kendiliğinden CRLF ile LF arasında değişip her satırı "değişmiş" gösterebilir. Bunu önlemek için `.editorconfig`'teki `end_of_line = lf` ayarını Git tarafında `.gitattributes` dosyasıyla destekleyin (`* text=auto eol=lf`). Yalnızca boşluk değişikliklerini gizleyerek fark görmek için `git diff -w` kullanabilirsiniz.
:::

### Diğer boşluk gelenekleri

- **Satır sonundaki boşluklar** (**trailing whitespace**) hiçbir işe yaramaz ve gereksiz farklar üretir; editörünüze sildirin.
- **Dosya sonu satırı** (**final newline**): Dosyanın bir satır sonuyla bitmesi Unix geleneğidir; birçok araç son satırı ancak böyle doğru işler.
- **Boş satırlar**: Mantıksal bölümleri ayırmak için tek boş satır yeterlidir. Prettier art arda gelen boş satırları teke indirir.
- **Operatör çevresi**: `a + b`, `x = 1`, `{ ad: 'Ali' }` gibi, ikili operatörlerin çevresinde ve virgülden sonra boşluk bırakmak yaygın gelenektir.

## Görünmez karakter tuzakları

Kopyala-yapıştır, boşluk sorunlarının en büyük kaynağıdır. Bir web sayfasından, PDF'ten, sohbet uygulamasından ya da kelime işlemciden kopyalanan kod, gözle ayırt edilemeyen karakterler taşıyabilir. Bu karakterlerin davranışı, hangi sınıfa girdiklerine ve **nerede** durduklarına göre tamamen değişir.

<InvisibleCharsDiagram />

### NBSP (U+00A0): kodda zararsız, metinde sinsi

NBSP JavaScript'te bir boşluk karakteri olduğundan, kodun token'ları arasında durduğunda hiçbir sorun çıkarmaz. Sorun, bir metnin içine girdiğinde başlar; normal boşluktan farklı bir karakter olduğu için karşılaştırmalar ve bölmeler beklenmedik sonuç verir:

```js
const ad = 'Ayşe\u00A0Yılmaz' // bir web sayfasından kopyalandı; ekranda "Ayşe Yılmaz"

ad === 'Ayşe Yılmaz'   // → false
ad.split(' ')          // → ["Ayşe Yılmaz"]  (bölünmedi: içinde U+0020 yok)
ad.split(/\s/)         // → ["Ayşe", "Yılmaz"]  (\s, NBSP'yi de tanır)
```

JSON ise yalnızca dört boşluk karakterini tanır: SP, TAB, LF ve CR. NBSP ile başlayan bir JSON metni geçersizdir:

```js
JSON.parse('\u00A0{"a": 1}') // ✗ SyntaxError: Unexpected token ...
```

### Sıfır genişlikli boşluk (U+200B): adına rağmen boşluk değil

U+200B (**Zero Width Space**, ZWSP) adında "boşluk" geçmesine rağmen Zs kategorisinde değildir; bir biçim karakteridir (**Cf**). JavaScript onu ne boşluk ne de satır sonu sayar. Tanımlayıcıların içinde bulunmasına da izin verilmez. Kod içinde bir yerde duruyorsa lexer onu hiçbir token'a yerleştiremez:

```js
// "let" ile "sayac" arasında görünmeyen bir U+200B var:
eval('let\u200Bsayac = 1')
// ✗ SyntaxError: Invalid or unexpected token
```

Bu hata mesajı, karakteri göremediğiniz için çok kafa karıştırır: satır kusursuz görünür. Metin içinde ise ZWSP hata vermez, sessizce metni değiştirir:

```js
const kod = 'TR42\u200B'      // sohbet uygulamasından kopyalandı
kod === 'TR42'                // → false
kod.length                    // → 5
kod.trim().length             // → 5  (trim() ZWSP'yi silmez!)
```

### ZWNJ ve ZWJ (U+200C, U+200D): tanımlayıcının içine sızanlar

İki sıfır genişlikli karakter ise tanımlayıcıların içinde bilerek serbest bırakılmıştır: **ZWNJ** (U+200C, Zero Width Non-Joiner) ve **ZWJ** (U+200D, Zero Width Joiner). Farsça, Hintçe gibi dillerde harflerin birleşip birleşmeyeceğini belirledikleri için ECMA-262 bunlara tanımlayıcının ilk karakteri dışındaki her yerde izin verir. Sonuç olarak gözle aynı görünen iki ad, motor için farklı iki ad olabilir:

```js
eval('var sa\u200Dyac = 10')   // adın ortasında görünmez bir ZWJ var

typeof sayac                   // → "undefined"  (bu ad hiç bildirilmedi)
// Editörde ikisi de "sayac" görünür; ama biri 5, diğeri 6 karakterlik bir ad.
```

Bu tuzak hata vermediği için en tehlikelisidir: kod çalışır, ama yanlış değişkene bakar.

### BOM (U+FEFF)

U+FEFF, dosyanın başında **bayt sırası işareti** (**byte order mark**, BOM) olarak bulunur; bazı Windows editörleri UTF-8 dosyaların başına onu ekler. JavaScript onu boşluk saydığı için kodun başındaki BOM sorun çıkarmaz. Ama BOM bir metnin ortasına ya da bir JSON dosyasının başına karışırsa (ör. dosyayı `fs.readFileSync` ile okuyup `JSON.parse`'a verdiğinizde) hata ya da beklenmedik eşitsizlik görebilirsiniz.

::: danger Görünmez karakterlerle kod gizleme (Trojan Source)
2021'de yayımlanan "Trojan Source" araştırması (CVE-2021-42574), Unicode **yön denetim karakterlerinin** (**bidirectional control characters**, U+202A–U+202E ve U+2066–U+2069) yorumların ve metinlerin içine yerleştirilerek, kodun editörde göründüğünden farklı bir sırayla çalıştırılabileceğini gösterdi. Bu karakterler boşluk değildir ama aynı şekilde görünmezdir. Güvenmediğiniz kaynaklardan kod kopyalarken dikkatli olun; GitHub ve güncel editörler bu karakterleri artık uyarıyla işaretler.
:::

### Görünmez karakterleri bulmak ve temizlemek

```js
// Bir metnin her karakterini kod noktasıyla listeleyin:
const supheli = 'a\u00A0b\u200Bc'
console.log([...supheli].map((k) => 'U+' + k.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')))
// → ["U+0061", "U+00A0", "U+0062", "U+200B", "U+0063"]

// Sıfır genişlikli karakterleri ve BOM'u silin, NBSP'yi normal boşluğa çevirin:
const temiz = supheli.replace(/[\u200B-\u200D\uFEFF]/g, '').replace(/\u00A0/g, ' ')
console.log(temiz) // → "a bc"
```

Araçlar da yardım eder:

- **VS Code**: `editor.renderWhitespace` ayarı boşlukları ve sekmeleri gösterir; `editor.unicodeHighlight.invisibleCharacters` görünmez karakterleri çerçeveyle işaretler (VS Code 1.63, 2021).
- **ESLint**: `eslint:recommended` içindeki `no-irregular-whitespace` kuralı, kod içindeki NBSP, ZWSP gibi alışılmadık boşlukları hata olarak bildirir.
- **Terminal**: `hexdump -C dosya.js` dosyanın baytlarını gösterir. UTF-8'de NBSP `c2 a0`, ZWSP `e2 80 8b`, BOM `ef bb bf` olarak görünür.

## `trim()` neleri siler?

`String.prototype.trim()` (ES5, 2009), bir metnin **başındaki ve sonundaki** boşlukları siler; `trimStart()` ve `trimEnd()` (ES2019) yalnızca bir ucu temizler. "Boşluk" burada tam olarak JavaScript'in tanımıdır: WhiteSpace ve LineTerminator sınıflarındaki her karakter.

```js
'  merhaba  '.trim()          // → "merhaba"
'\t\n merhaba \r\n'.trim()    // → "merhaba"
'\u00A0\uFEFF\u3000merhaba\u2028'.trim() // → "merhaba"  (NBSP, BOM, U+3000, LS)

'  merhaba  '.trimStart()     // → "merhaba  "
'  merhaba  '.trimEnd()       // → "  merhaba"

'mer haba'.trim()             // → "mer haba"  (ortadaki boşluğa dokunmaz)
'\u200Bmerhaba'.trim().length // → 8  (ZWSP silinmez)
'\u0085merhaba'.trim().length // → 8  (NEL silinmez)
```

| Karakter | `trim()` siler mi? | `\s` eşleşir mi? |
| --- | --- | --- |
| SP, TAB, VT, FF | Evet | Evet |
| NBSP, U+3000 ve diğer Zs | Evet | Evet |
| BOM (U+FEFF) | Evet | Evet |
| LF, CR, LS, PS | Evet | Evet |
| ZWSP, ZWNJ, ZWJ (U+200B–U+200D) | Hayır | Hayır |
| U+180E | Hayır (Unicode 6.3'ten beri) | Hayır |
| NEL (U+0085) | Hayır | Hayır |

`trim()` ve `\s` aynı karakter kümesini kullanır. Unicode'un kendi `White_Space` özelliği ise biraz farklıdır: `/\p{White_Space}/u` NEL ile eşleşir, BOM ile eşleşmez. Kullanıcı girdisini temizlerken hangi tanıma ihtiyacınız olduğunu bilerek seçin.

### Sayıya çevirirken boşluk

Metni sayıya çeviren `Number()` de baştaki ve sondaki boşlukları aynı kurallarla yok sayar. Bu kullanışlıdır ama bir tuzağı vardır:

```js
Number('  42\n')     // → 42
Number('\u00A042')   // → 42      (NBSP boşluktur)
Number('\u200B42')   // → NaN     (ZWSP boşluk değildir)
Number('4 2')        // → NaN     (ortadaki boşluk sayıyı böler)
Number('')           // → 0
Number('   ')        // → 0       (dikkat: yalnızca boşluktan oluşan metin 0 olur!)
parseInt('  42px')   // → 42      (baştaki boşluğu atlar, rakam olmayanda durur)
```

Bir form alanının boş bırakılıp bırakılmadığını `Number(girdi) === 0` ile anlayamazsınız; önce `girdi.trim() === ''` kontrolü yapın. Tip dönüşümleri ilerleyen bölümlerde ayrıntılı anlatılacak.

## Küçültme (minification)

Boşluklar ve yorumlar motor için gereksiz olduğundan, tarayıcıya gönderilen kod genellikle bir **kod küçültücüden** (**minifier**: Terser, esbuild, SWC gibi) geçirilir. Küçültücü kodu metin olarak değil, ayrıştırarak işler: yorumları ve gereksiz boşlukları siler, yerel değişken adlarını kısaltır (**mangling**), bazı ifadeleri sadeleştirir.

```js
// Kaynak kod
// Sepetteki ürünlerin toplam tutarını hesaplar.
function sepetToplami(urunler) {
  let toplam = 0

  for (const urun of urunler) {
    toplam += urun.fiyat * urun.adet
  }

  return toplam
}
```

```js
// Küçültülmüş hali (kabaca; çıktı araca ve ayarlara göre değişir)
function sepetToplami(t){let n=0;for(const o of t)n+=o.fiyat*o.adet;return n}
```

Küçültülmüş kodda kalan boşluklara bakın: `function sepetToplami`, `let n`, `const o`, `o of t`, `return n`. Bunların her biri iki ad benzeri token'ı ayırır; silinirlerse kod bozulur. Aynı nedenle küçültücüler `a + +b` ifadesini `a+ +b` biçiminde yazar ve ortadaki boşluğu korur. Metin ve şablon değişmezlerinin içindeki boşluklara ise hiç dokunulmaz; onlar kodun değil, verinin parçasıdır.

Küçültme, kodun çalışma hızını değil **indirme ve ayrıştırma** boyutunu etkiler. Sunucunun uyguladığı gzip ya da Brotli sıkıştırması boşlukları zaten iyi sıkıştırır; küçültme bunun üzerine ek kazanç sağlar. Küçültülmüş kodda hata ayıklamak için araçlar bir **kaynak eşleme** (**source map**) dosyası üretir (bkz. [Tek satırlık yorumlar](./single-line-comments)).

::: tip Kaynak kodda boşluktan tasarruf etmeyin
Okunaklı girinti, boş satırlar ve açıklayıcı yorumlar üretim koduna hiçbir maliyet getirmez; küçültücü onları siler. Kaynak kodu insanlar için yazın, makine için sıkıştırmayı araçlara bırakın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Boşluk karakteri | White space | Token'ları ayıran, satır kırmayan görünmez karakter (TAB, VT, FF, ZWNBSP, Zs). |
| Satır sonu | Line terminator | LF, CR, LS ya da PS; ASI ve kısıtlı üretimleri etkiler. |
| Satır sonu dizisi | Line terminator sequence | Satır sonu karakteri ya da CRLF çifti. |
| Boşluk ayıracı kategorisi | Space_Separator (Zs) | Unicode'un boşluk karakterleri kategorisi. |
| Bölünmez boşluk | No-break space (NBSP) | U+00A0; satır kırmayı engelleyen boşluk. |
| Sıfır genişlikli boşluk | Zero width space (ZWSP) | U+200B; JavaScript'te boşluk sayılmayan görünmez karakter. |
| Bayt sırası işareti | Byte order mark (BOM) | Dosya başındaki U+FEFF. |
| Biçim karakteri | Format character (Cf) | Görünmeyen, metnin işlenişini etkileyen Unicode karakteri. |
| En uzun eşleşme | Longest match / maximal munch | Lexer'ın her adımda en uzun token'ı seçmesi. |
| Tekli artı | Unary plus | İşlenenini sayıya çeviren `+x` operatörü. |
| Sayısal ayırıcı | Numeric separator | Sayılarda okunurluk için `_` (ES2021). |
| Kısıtlı üretim | Restricted production | Belirli bir yerde satır sonuna izin vermeyen dilbilgisi kuralı. |
| Girinti | Indentation | Satır başındaki, yapıyı gösteren boşluklar. |
| Kod biçimlendirici | Code formatter | Kodu kurallara göre yeniden yazan araç (ör. Prettier). |
| Satır sonu boşluğu | Trailing whitespace | Satırın sonunda kalan gereksiz boşluklar. |
| Yön denetim karakteri | Bidirectional control character | Metnin görüntülenme yönünü değiştiren görünmez karakter. |
| Kod küçültme | Minification | Yorum ve gereksiz boşlukları silip adları kısaltarak dosyayı küçültme. |
| Ad kısaltma | Mangling | Küçültmede yerel adların kısa adlarla değiştirilmesi. |

## Özet

::: tip Özet
- Lexer boşlukları token'ları ayırmak için kullanır ve atar; aynı kod tek satırda da yüz satırda da aynı token'ları üretir.
- ECMA-262 iki sınıf tanımlar: WhiteSpace (TAB, VT, FF, ZWNBSP/BOM ve SP ile NBSP dahil bütün Zs karakterleri) ve LineTerminator (LF, CR, LS, PS; CRLF tek satır sonu sayılır).
- Boşluk, iki ad benzeri token arasında zorunludur (`let x`, `return x`). En uzun eşleşme kuralı yüzünden `a++b` hata, `a + +b` geçerlidir; `1.toString()` hata, `1 .toString()` geçerlidir.
- Satır sonu `return`, `throw`, sonek `++`/`--` ve `=>` gibi kısıtlı üretimlerde anlamı değiştirir.
- Metin, şablon ve regex içindeki boşluk verinin parçasıdır; şablonlar girintiyi de metne katar ve CRLF'yi LF'ye çevirir.
- Girintinin motor için anlamı yoktur; yanıltabilir. Tutarlılığı `.editorconfig` ve Prettier'a bırakın.
- NBSP kodda zararsız ama metinde sinsidir; ZWSP (U+200B) kodda `SyntaxError` verir, metinde sessizce kalır; ZWNJ/ZWJ ise tanımlayıcının içine sızıp farklı adlar oluşturur.
- `trim()` ve `\s`, WhiteSpace ile LineTerminator karakterlerini tanır; ZWSP ve NEL'i tanımaz. `Number('   ')` sonucu `0`'dır.
- Küçültücüler yalnızca gereksiz boşlukları siler; token ayıran boşluklar ve metin içindeki boşluklar kalır.
:::

## Kaynaklar

- [MDN: Lexical grammar, White space](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Lexical_grammar#white_space)
- [MDN: Lexical grammar, Line terminators](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Lexical_grammar#line_terminators)
- [MDN: String.prototype.trim()](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/trim)
- [MDN: Character class escape (\s)](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Regular_expressions/Character_class_escape)
- [ECMA-262: White Space](https://tc39.es/ecma262/#sec-white-space)
- [ECMA-262: Line Terminators](https://tc39.es/ecma262/#sec-line-terminators)
- [V8: Subsume JSON a.k.a. JSON ⊂ ECMAScript](https://v8.dev/features/subsume-json)
- [V8: Numeric separators](https://v8.dev/features/numeric-separators)
- [ESLint: no-irregular-whitespace](https://eslint.org/docs/latest/rules/no-irregular-whitespace)
- [EditorConfig](https://editorconfig.org/)
- [Prettier](https://prettier.io/)
- [Trojan Source](https://trojansource.codes/)
