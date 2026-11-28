---
title: Sözdizimi (Syntax) nedir?
description: Sözdiziminin tanımı, dilbilgisi benzetmesi, sözdizimi ile anlam farkı, sözcük yapısı ve sözdizimsel dilbilgisi, token türleri, AST, erken hatalar, sözdizimi hatası ile çalışma zamanı hatası farkı ve bölümün yol haritası.
---

# Sözdizimi (Syntax) nedir?

**Sözdizimi** (**syntax**), bir programlama dilinde hangi karakterlerin, hangi sırayla ve hangi biçimde yan yana gelebileceğini belirleyen kurallar bütünüdür. Bir JavaScript dosyası motor için önce yalnızca bir karakter dizisidir; motor bu diziyi sözdizimi kurallarına göre parçalara ayırır, parçaları bir ağaca dizer ve ancak bu iş hatasız biterse kodu çalıştırır. Bu sayfa, sözdiziminin ne olduğunu, anlamdan (**semantics**) nasıl ayrıldığını ve motorun kaynak kodu nasıl "okuduğunu" anlatır.

::: info Bu konuda
- Sözdiziminin tanımı ve dilbilgisi benzetmesi
- Sözdizimi ile anlam (semantik) arasındaki fark
- ECMA-262'deki iki katman: sözcük yapısı (**lexical grammar**) ve sözdizimsel dilbilgisi (**syntactic grammar**)
- Token türleri ve motorun kodu token'lara ayırması
- Soyut sözdizimi ağacı (AST) ve astexplorer.net ile AST'yi görmek
- Erken hatalar (**early errors**): bir satır hatalıysa neden hiçbir satır çalışmaz?
- Sözdizimi hatası ile çalışma zamanı hatası arasındaki fark
- Bu bölümün yol haritası
:::

## Dilbilgisi benzetmesi

Türkçede "Kedi süt içti." cümlesi doğrudur. "İçti süt kedi." cümlesindeki sözcüklerin hepsi Türkçedir ama dizilişleri alışılmışın dışındadır; "Kedi süt içti" ise noktası olmadığı için yazım kurallarına tam uymaz. Dilbilgisi; sözcüklerin hangi eklerle, hangi sırayla ve hangi noktalama işaretleriyle bir araya geleceğini söyler. Cümlenin **doğru kurulmuş** olup olmadığı, **ne anlama geldiğinden** ayrı bir sorudur.

Programlama dillerinde de durum aynıdır:

| Doğal dil | JavaScript | Örnek |
| --- | --- | --- |
| Harf | Karakter (**code point**) | `l`, `e`, `t`, ` `, `=` |
| Sözcük | Token | `let`, `toplam`, `=`, `10` |
| Noktalama işareti | Noktalama (**punctuator**) | `;`, `,`, `(`, `)`, `{`, `}` |
| Cümle | Deyim (**statement**) | `let toplam = 10;` |
| Cümlenin öğesi (özne, nesne) | İfade (**expression**) | `fiyat * adet` |
| Paragraf | Blok (**block**) | `{ ... }` |
| Metin | Program: betik (**script**) ya da modül (**module**) | Bir `.js` dosyası |

Benzetmenin bir sınırı vardır: insan, kurallara tam uymayan bir cümleyi de çoğu zaman anlar. Motor anlamaz. Tek bir eksik parantez, motor için bütün dosyanın okunamaz olması demektir.

## Sözdizimi ve anlam (semantik)

Bir dilin kuralları iki ayrı katmanda ele alınır:

- **Sözdizimi** (**syntax**): Kod **doğru yazılmış mı?** Hangi parçalar hangi sırayla gelebilir? `if`'ten sonra parantez gelmek zorunda mı? Bu soruların cevabı, kod hiç çalıştırılmadan, yalnızca metne bakılarak verilir.
- **Anlam** ya da **semantik** (**semantics**): Doğru yazılmış kod **ne yapar?** `+` iki sayıyı mı toplar, iki metni mi birleştirir? Bir değişkenin değeri nedir? Bu sorular kodun çalışmasıyla ilgilidir.

Dilbilimci Noam Chomsky'nin ünlü örneği bu farkı iyi gösterir: "Renksiz yeşil fikirler öfkeyle uyur." Cümlenin dilbilgisi kusursuzdur ama anlamı yoktur. JavaScript'te de sözdizimi açısından kusursuz olup çalışırken anlamsız bir sonuç üreten ya da hata veren kod yazılabilir:

```js
// Sözdizimi doğru, anlamı şaşırtıcı ama geçerli:
console.log('5' - 2)   // → 3     (metin sayıya dönüştürülür)
console.log('5' + 2)   // → '52'  (sayı metne dönüştürülür)
console.log([] + {})   // → '[object Object]'

// Sözdizimi doğru, ama çalışırken hata:
const kullanici = null
console.log(kullanici.ad) // ✗ TypeError: Cannot read properties of null (reading 'ad')
```

Son örnekte motor `kullanici.ad` yazımına itiraz etmez: "bir ad, nokta, bir ad" kurallara uygun bir dizilimdir. Sorun, çalışma anında `kullanici`'nın değerinin `null` olduğu ortaya çıkınca doğar. Bunun tersi de vardır:

```js
let toplam = ;   // SyntaxError: Unexpected token ';'
```

Burada motor değişkenin ne olacağını hiç düşünmez; `=` işaretinden sonra bir değer beklerken `;` gördüğü için metni okumayı bırakır.

::: tip Neden ayrım önemli?
Sözdizimi hatası, kodun **bütününü** etkiler ve kod çalışmadan önce bulunur. Anlam hatası ise yalnızca **o satır çalıştığında** ortaya çıkar; o satıra hiç ulaşılmazsa hiç fark edilmeyebilir. İkisinin belirtileri, bulunma zamanları ve düzeltme yolları farklıdır.
:::

## Motor kodu nasıl okur?

[JavaScript Engine](../01-introduction/javascript-engine) konusunda motorun çalıştırma hattını gördünüz. Sözdizimi açısından bu hattın ilk iki adımı önemlidir: **sözcük analizi** (**lexical analysis**) ve **sözdizimi analizi** (**syntax analysis**, **parsing**). İkisi birlikte "ayrıştırma" olarak anılır ve ikisi de kod çalışmadan önce yapılır.

<SyntaxLayersDiagram />

1. **Kaynak metin**: Motor, dosyayı bir karakter dizisi olarak alır. Henüz ortada ne bir deyim ne de bir değişken vardır.
2. **Sözcük analizi**: **Sözcük çözümleyici** (**lexer**, **scanner** ya da **tokenizer**) karakterleri anlamlı en küçük birimlere, **token**'lara ayırır. Boşluklar ve yorumlar burada ayıklanır.
3. **Sözdizimi analizi**: **Ayrıştırıcı** (**parser**), token dizisini dilin dilbilgisine göre inceler ve **soyut sözdizimi ağacını** (**Abstract Syntax Tree**, AST) kurar. Ardından ağaç üzerinde ek kurallar (erken hatalar) denetlenir.
4. **Yürütme**: Ancak ilk üç adım hatasız biterse kod çalıştırılmaya başlanır. Değerler, yan etkiler ve çalışma zamanı hataları bu aşamaya aittir.

## ECMA-262'deki iki katman

ECMAScript standardı (ECMA-262) dili **bağlamdan bağımsız dilbilgileri** (**context-free grammars**) ile tanımlar. Standartta birkaç dilbilgisi vardır; sözdizimi için en önemli ikisi şunlardır:

| Katman | Standarttaki adı | Neyi tanımlar? | Girdisi → çıktısı |
| --- | --- | --- | --- |
| Sözcük yapısı | Lexical grammar | Karakterlerin hangi token'ları oluşturduğunu: bir sayı nasıl yazılır, bir ad hangi karakterlerle başlar, bir metin nerede biter. | Karakterler → token'lar |
| Sözdizimsel dilbilgisi | Syntactic grammar | Token'ların hangi sırayla dizilerek deyim, ifade, fonksiyon, betik ve modül oluşturduğunu. | Token'lar → ayrıştırma ağacı |

Bunların yanında düzenli ifadeler (**regular expressions**) için ayrı bir dilbilgisi ve metinlerin sayıya dönüştürülmesi için küçük bir sayısal metin dilbilgisi (**numeric string grammar**) de vardır. Güncel standartta sözcük yapısı "ECMAScript Language: Lexical Grammar" başlıklı bölümde, sözdizimsel dilbilgisi ise ifadeler (**Expressions**), deyimler ve bildirimler (**Statements and Declarations**), fonksiyonlar ve sınıflar (**Functions and Classes**), betikler ve modüller (**Scripts and Modules**) bölümlerinde anlatılır.

### Dilbilgisi kuralları nasıl yazılır?

Standart, kuralları **üretim** (**production**) adı verilen satırlarla yazar. Sol tarafta tanımlanan yapının adı, sağ tarafta o yapının nelerden oluşabileceği bulunur. `if` deyiminin kuralı (sadeleştirilmiş haliyle) şöyledir:

```text
IfStatement :
    if ( Expression ) Statement else Statement
    if ( Expression ) Statement
```

Bu satırları şöyle okuyun: "Bir `IfStatement`, `if` sözcüğü, açılan parantez, bir `Expression`, kapanan parantez ve bir `Statement`'tan oluşur; isteğe bağlı olarak arkasından `else` ve bir `Statement` daha gelir."

- `if`, `(`, `)`, `else` gibi doğrudan yazılan parçalar **uç simgelerdir** (**terminal symbols**): bunlar token'dır.
- `Expression`, `Statement` gibi italik adlar **ara simgelerdir** (**nonterminal symbols**): her biri başka bir kuralla tanımlanır.

Bu kural, bu bölümün ilerleyen konularında karşılaşacağınız birçok davranışın kaynağıdır. Örneğin `if`'in gövdesi bir `Statement`'tır; [Bildirim (Declaration)](./declaration) konusunda göreceğiniz gibi `let` ise bir `Statement` değil bir `Declaration`'dır. Bu yüzden `if (x) let y = 1` yazılamaz.

## Token'lar

**Token** (Türkçe metinlerde **belirteç** ya da **sözcük birimi** de denir), dilin bölünemeyen en küçük anlamlı birimidir. `const toplam = fiyat * 2;` satırını motorun gözüyle görelim:

<TokenStreamDiagram />

### Token türleri

| Tür | İngilizce (standarttaki ad) | Örnekler | Not |
| --- | --- | --- | --- |
| Ad | IdentifierName | `toplam`, `console`, `$el`, `_gizli` | Anahtar sözcükler de sözcük düzeyinde birer addır; ayrımı ayrıştırıcı yapar. Bkz. [Tanımlayıcı (Identifier)](./identifier), [Anahtar sözcük (Keyword)](./keyword). |
| Özel ad | PrivateIdentifier | `#sayac` | Sınıfların özel alanları için (ES2022). |
| Noktalama | Punctuator | `{ } ( ) [ ] ; , . ... < >= === => ?. ?? + ++ &&=` | Operatörler ve ayraçlar bu gruptadır. |
| Sayısal değişmez | NumericLiteral | `42`, `3.14`, `0xff`, `0b1010`, `1_000`, `10n` | `1_000` (sayısal ayırıcı) ES2021, `10n` (BigInt) ES2020. |
| Metin değişmezi | StringLiteral | `'merhaba'`, `"dünya"` | Kaçış dizileri: [Kaçış karakterleri](./escape-characters). |
| Şablon parçaları | Template | `` `toplam: ${ `` ... `` } TL` `` | Şablon metni (ES2015) birkaç token'a bölünür. |
| Düzenli ifade değişmezi | RegularExpressionLiteral | `/ab+c/gi` | `/` işaretinin bölme mi düzenli ifade mi olduğuna bağlam karar verir. |

Token **olmayan** ama sözcük çözümleyicinin tanıdığı öğeler de vardır:

| Öğe | İngilizce | Rolü |
| --- | --- | --- |
| Boşluk | WhiteSpace | Token'ları ayırır, kendisi atılır. Bkz. [Boşluk karakterleri](./whitespace). |
| Satır sonu | LineTerminator | Atılır ama **iz bırakır**: otomatik noktalı virgül ekleme (ASI) ve bazı kurallar satır sonuna bakar. Bkz. [ASI](./asi). |
| Yorum | Comment | Atılır; içinde satır sonu olan çok satırlı yorum, satır sonu gibi davranır. Bkz. [Yorum satırları](./comments). |

### En uzun eşleşme kuralı

Sözcük çözümleyici metni soldan sağa okur ve her adımda **olabilecek en uzun** karakter dizisini bir sonraki öğe olarak alır. Bu kural (**longest match**, halk arasında **maximal munch**) bazen şaşırtıcı sonuçlar doğurur:

```js
let a = 1
let b = 2

console.log(a+++b) // → 3   a ++ + b olarak okunur: önce a++ (sonra a = 2), sonra + b
console.log(a, b)  // → 2 2

console.log(1.toString())  // SyntaxError: Invalid or unexpected token
console.log(1..toString()) // → '1'
console.log(1 .toString()) // → '1'
```

`1.toString()` satırında sözcük çözümleyici `1.` kısmını "ondalık noktalı bir sayı" olarak yutar; arkasından gelen `toString` sayının parçası olamayacağı için hata verir. `1..toString()` yazınca ilk nokta sayıya, ikinci nokta özellik erişimine ait olur. Araya boşluk koymak da sayıyı erken bitirir.

### Sözcük hatası ve sözdizimi hatası

Hatanın hangi katmanda yakalandığı, mesajından çoğu zaman anlaşılır. V8 (Chrome, Node.js) sözcük düzeyindeki hatalar için genellikle `Invalid or unexpected token`, sözdizimi düzeyindeki hatalar için `Unexpected token '...'` ya da daha açıklayıcı bir mesaj verir:

```js
let x = 3 #            // SyntaxError: Invalid or unexpected token   (# bu konumda hiçbir token'ın başı olamaz)
let 2x = 1             // SyntaxError: Invalid or unexpected token   (2x geçerli bir sayı da ad da değil)
let s = 'kapanmadı     // SyntaxError: Invalid or unexpected token   (metin değişmezi satır sonunda bitemez)

let y = 5 6            // SyntaxError: Unexpected number             (token'lar doğru, dizilişleri yanlış)
if (a { }              // SyntaxError: Unexpected token '{'
console.log('a'        // SyntaxError: missing ) after argument list
let z = [1, 2          // SyntaxError: Unexpected end of input       (dosya, yapı tamamlanmadan bitti)
```

::: info Hata mesajları motora göre değişir
Bu sayfadaki mesajlar Node.js 24'ün (V8) mesajlarıdır. Hata türü (`SyntaxError`) standartta tanımlıdır ama mesaj metni değildir. Örneğin Firefox (SpiderMonkey) aynı `let x = ;` hatası için `expected expression, got ';'` yazar; Safari (JavaScriptCore) da kendi ifadelerini kullanır. Hata mesajını ararken motoru da hesaba katın.
:::

### Bağlama duyarlı bir durum: `/` işareti

Sözcük yapısı ile sözdizimsel dilbilgisi tamamen bağımsız değildir. `/` karakteri bir bölme işareti de olabilir, bir düzenli ifadenin başlangıcı da. Karakterlere bakarak bunu bilmek mümkün değildir:

```js
let x = 10 / 2 / 5   // → 1         iki bölme işareti
let r = /2/          // düzenli ifade değişmezi: "2" karakterini arar
```

Standart bu yüzden sözcük yapısı için birden çok başlangıç simgesi (**goal symbol**) tanımlar (`InputElementDiv`, `InputElementRegExp` gibi). Hangisinin kullanılacağına ayrıştırıcı karar verir: bir değer beklenen yerde `/` düzenli ifade başlatır, bir değerden sonra gelen `/` bölmedir. Bu yüzden pratikte motorlar önce bütün token'ları bir liste olarak üretip sonra ayrıştırmaz; ayrıştırıcı ihtiyaç duydukça sözcük çözümleyiciden **bir sonraki** token'ı ister. Aynı durum şablon metinlerindeki `}` için de geçerlidir.

## Soyut sözdizimi ağacı (AST)

Ayrıştırıcı token'ları sırayla tüketirken dilbilgisi kurallarını uygular ve kodun yapısını bir ağaç olarak kurar. Standartta bu yapıya **ayrıştırma ağacı** (**parse tree**) denir; motorlar ve araçlar gereksiz ayrıntıları atılmış, sade bir halini kullanır: **soyut sözdizimi ağacı** (**Abstract Syntax Tree**, AST).

<SyntaxAstDiagram />

Ağaca bakınca birkaç şey dikkat çeker:

- **Noktalama yok olmuştur.** `=` ve `;` ağaçta düğüm olarak yer almaz; görevlerini yapıyı belirleyerek tamamlamışlardır. Parantezler de öyle: `(a + b) * c` yazdığınızda parantezler ağacın biçimini değiştirir ama ağaçta görünmez.
- **İç içelik açıkça görünür.** `fiyat * 2` bir ifadedir ve `const` bildiriminin içine yerleşmiştir. Metinde yan yana duran parçalar ağaçta alt-üst ilişkisine girer.
- **Operatör önceliği ağacın biçimine gömülür.** `1 + 2 * 3` ifadesinde `*` düğümü `+` düğümünün altında yer alır; bu yüzden önce çarpma yapılır. Öncelik bir "kural listesi" olarak değil, ağacın şekli olarak saklanır.

### AST'yi kendiniz görün

[AST Explorer](https://astexplorer.net/) sitesi, yazdığınız kodun AST'sini anında gösterir:

1. Siteyi açın; üst çubukta dil olarak **JavaScript** seçili olsun.
2. Ayrıştırıcı olarak `acorn`, `espree` (ESLint'in kullandığı) ya da `@babel/parser` seçin.
3. Sol panele `const toplam = fiyat * 2;` yazın. Sağ panelde `Program` → `VariableDeclaration` → `VariableDeclarator` ağacını göreceksiniz.
4. Sol paneldeki bir parçaya tıklayın; sağda karşılık gelen düğüm işaretlenir. Tersi de çalışır.

Bu sitedeki ağaçlar, araçların ortak kullandığı **ESTree** biçimindedir. ESLint (kod denetimi), Prettier (biçimlendirme), Babel ve TypeScript (dönüştürme) ve paketleyiciler (**bundler**) kodunuzu bu tür ağaçlar üzerinden okur. V8'in içerideki AST'si ESTree'den farklıdır ama fikir aynıdır.

::: tip Bir deney
AST Explorer'da `1 + 2 * 3` ile `(1 + 2) * 3` ifadelerinin ağaçlarını karşılaştırın. Sonra `a = b = c` yazın ve atamanın sağdan sola nasıl iç içe geçtiğine bakın. [İfade (Expression)](./expression) konusu bu ağaçları ayrıntılı işler.
:::

## Erken hatalar (early errors)

Dilbilgisi kuralları her şeyi yakalayamaz. `let a = 1; let a = 2;` satırı dilbilgisine tam uyar: iki tane düzgün `let` bildirimi vardır. Yine de JavaScript'te aynı kapsamda bir adı `let` ile iki kez bildirmek yasaktır. Standart bu tür kuralları **erken hatalar** (**early errors**) olarak tanımlar. Erken hata, ayrıştırma ağacı kurulduktan sonra, kod **çalıştırılmadan önce** denetlenen ek bir kuraldır ve ihlali her zaman bir `SyntaxError`'dır.

```js
let a = 1
let a = 2            // SyntaxError: Identifier 'a' has already been declared

const PI             // SyntaxError: Missing initializer in const declaration

if (x) let y = 1     // SyntaxError: Lexical declaration cannot appear in a single-statement context

break                // SyntaxError: Illegal break statement   (döngü ya da switch dışında)
return 5             // SyntaxError: Illegal return statement  (fonksiyon dışında)

1 = 2                // SyntaxError: Invalid left-hand side in assignment
```

Motorlar bu denetimlerin çoğunu ayrıştırmayla aynı anda yapar; sizin açınızdan sonuç değişmez: hepsi kod çalışmadan önce ortaya çıkar. (Node.js, CommonJS dosyalarını bir fonksiyonla sarıp çalıştırdığı için bu dosyalarda üst düzeyde `return` yazılabilir; tarayıcıdaki betiklerde ve ES modüllerinde bu bir hatadır.) Katı moda (**strict mode**) özgü yasakların çoğu da erken hatadır; bkz. [Katı mod (Strict Mode)](./strict-mode).

### Bir satır hatalıysa hiçbir satır çalışmaz

Bu, sözdizimi hatalarının en önemli ve yeni başlayanları en çok şaşırtan özelliğidir. Bir betikte (**script**) ya da modülde (**module**) tek bir sözdizimi hatası varsa, standart o betiğin **hiçbir kısmının** çalıştırılmamasını ister. Motor önce dosyanın tamamını ayrıştırır; hata bulursa `SyntaxError` bildirir ve yürütme aşamasına hiç geçmez.

<EarlyErrorDiagram />

```js
// sozdizimi.js
console.log('bir')
console.log('iki')
let x = ;
```

```sh
node sozdizimi.js
# sozdizimi.js:3
# let x = ;
#         ^
# SyntaxError: Unexpected token ';'
```

Hata üçüncü satırda olduğu halde `bir` ve `iki` de yazılmadı. Şimdi aynı yapıda bir çalışma zamanı hatasına bakın:

```js
// calisma.js
console.log('bir')
bilinmeyen()
console.log('uc')
```

```sh
node calisma.js
# bir
# calisma.js:2
# bilinmeyen()
# ^
# ReferenceError: bilinmeyen is not defined
```

Bu kez dosya ayrıştırılabildi ve çalışmaya başladı; ilk satır çalıştı, ikinci satırda hata fırlatıldı (**throw**) ve yakalanmadığı için betik durdu. Üçüncü satıra hiç sıra gelmedi.

::: warning Hata satırı her zaman sorunun olduğu satır değildir
Motor, hatayı **fark ettiği** yeri gösterir; bu, hatanın **yapıldığı** yer olmayabilir. Kapatılmamış bir süslü parantez ya da parantez, motor dosyanın sonuna gelene kadar fark edilmeyebilir ve mesaj `Unexpected end of input` olur. Böyle bir mesajı gördüğünüzde dosyanın sonuna değil, en son açtığınız ayraçlara bakın. Editörünüzün ayraç eşleştirme özelliği burada çok işe yarar.
:::

::: warning Tarayıcıda bir dosya, bütün sayfa değildir
Tarayıcıda her `<script>` etiketi ayrı bir betiktir. Bir betikteki sözdizimi hatası yalnızca **o** betiğin çalışmasını engeller; sayfadaki diğer betikler çalışmaya devam eder. Bu yüzden hata konsolda görünür ama sayfanın "bir kısmı çalışıyor" olabilir. Modüllerde ise (`type="module"`) bir modüldeki sözdizimi hatası, onu `import` eden bütün modül grafiğinin çalışmasını engeller; çünkü modüller önce birlikte yüklenip ayrıştırılır. Ayrıntılar: [Betik yapısı (Script Structure)](./script-structure).
:::

### Tembel ayrıştırma erken hataları ertelemez

[JavaScript Engine](../01-introduction/javascript-engine) konusunda V8'in iç fonksiyonları tembel ayrıştırdığını (**lazy parsing**) gördünüz. Bu, sözdizimi hatalarının fonksiyon çağrılana kadar beklediği anlamına gelmez. Ön ayrıştırıcı (**preparser**) fonksiyon gövdesini de tarar ve sözdizimi hatalarını bulur; standart, hatanın hiç çağrılmayan bir fonksiyonun içinde olmasına bakmaksızın betiğin çalışmamasını ister:

```js
console.log('başladı')     // bu satır da çalışmaz

function hicCagrilmayan() {
  let a = 1
  let a = 2                // SyntaxError: Identifier 'a' has already been declared
}
```

### Çalışma anında oluşan SyntaxError

`SyntaxError` her zaman "dosya hiç çalışmadı" demek değildir. Kod çalışırken **başka bir metni** ayrıştıran işlemler de `SyntaxError` fırlatabilir. Bu durumda hata, o işlemi çağıran satırda, çalışma anında oluşur ve `try...catch` ile yakalanabilir:

```js
try {
  JSON.parse('{ ad: "Ada" }') // JSON'da anahtarlar çift tırnaklı olmalı
} catch (hata) {
  console.log(hata.name)      // → 'SyntaxError'
}

eval('let = ;')               // ✗ SyntaxError (eval'e verilen metin ayrıştırılamadı)
new Function('return )')      // ✗ SyntaxError
new RegExp('[a-')             // ✗ SyntaxError: Invalid regular expression ...
```

Burada sözdizimi hatası, çalışan betiğin değil, çalışma anında ayrıştırılmak istenen metnin hatasıdır.

## Sözdizimi hatası ve çalışma zamanı hatası

| Özellik | Sözdizimi hatası | Çalışma zamanı hatası |
| --- | --- | --- |
| Hata türü | `SyntaxError` | `TypeError`, `ReferenceError`, `RangeError`, kendi fırlattığınız hatalar… |
| Ne zaman oluşur? | Ayrıştırmada, kod çalışmadan önce | Hatalı satır çalıştığı anda |
| Hatadan önceki satırlar | Hiçbiri çalışmaz | Çalışmış olur |
| Hiç çalışmayan bir daldaysa | Yine de hata verir | Hiç fark edilmez |
| `try...catch` ile yakalanabilir mi? | Aynı betik içinden hayır | Evet |
| Kim bulabilir? | Motor, editör, ESLint, TypeScript; kodu çalıştırmadan | Çoğunlukla ancak kod çalışınca (testler, gözlem) |

İkinci ve dördüncü satırın sonucu şudur: çalışma zamanı hataları, nadir çalışan bir `if` dalında yıllarca saklanabilir; sözdizimi hataları saklanamaz.

```js
if (Math.random() > 2) {    // bu koşul hiçbir zaman doğru olmaz
  tanimsizFonksiyon()       // çalışma zamanı hatası: hiç ortaya çıkmaz
}

if (Math.random() > 2) {
  let = ;                   // sözdizimi hatası: dal hiç çalışmasa da dosya çalışmaz
}
```

::: warning try...catch sözdizimi hatasını yakalayamaz
```js
try {
  let x = ;
} catch (hata) {
  console.log('yakaladım')  // hiçbir zaman çalışmaz
}
// SyntaxError: Unexpected token ';'
```
`try` bir deyimdir ve çalışma anında etkili olur. Kod çalışmaya hiç başlamadığı için `try` da hiç devreye girmez. Bir metnin geçerli JavaScript olup olmadığını denetlemek istiyorsanız, onu çalışma anında ayrıştıran `new Function(metin)` ya da `eval` çağrısını `try` içine almanız gerekir; bu da güvenlik açısından dikkat ister.
:::

::: tip Hataları erken yakalayın
Kodu kaydettiğiniz anda sözdizimi hatalarını gösteren bir editör (VS Code gibi) ve ESLint kullanın. Bu araçlar da motorlar gibi kodu ayrıştırır; dosyayı çalıştırmadan, hatalı satırın altını çizerler.
:::

## Bölümün yol haritası

Bu bölümün diğer konuları, bu sayfada gördüğünüz katmanları tek tek açar:

| Katman | Konu | Ne öğreneceksiniz? |
| --- | --- | --- |
| Sözdizimsel yapı | [Deyim (Statement)](./statement) | Bir işi yaptıran tam komutlar ve türleri |
| | [İfade (Expression)](./expression) | Değer üreten kod parçaları ve değerlendirme ağacı |
| | [Bildirim (Declaration)](./declaration) | Ad tanıtan yapılar ve nereye yazılabildikleri |
| Token: adlar | [Tanımlayıcı (Identifier)](./identifier) | Ad verme kuralları |
| | [Anahtar sözcük (Keyword)](./keyword) | Dilin kendine ayırdığı sözcükler |
| | [Ayrılmış sözcükler (Reserved Words)](./reserved-words) | Ad olarak kullanılamayan sözcükler |
| Token olmayan öğeler | [Yorum satırları (Comments)](./comments) | Motorun yok saydığı açıklamalar |
| | [Tek satırlık yorumlar](./single-line-comments), [Çok satırlı yorumlar](./multi-line-comments) | İki yorum türünün ayrıntıları |
| | [Boşluk karakterleri (Whitespace)](./whitespace) | Boşlukların ve satır sonlarının rolü |
| Deyimleri ayırmak | [Noktalı virgül (Semicolon)](./semicolon) | Deyim sonlandırıcı |
| | [Otomatik noktalı virgül ekleme (ASI)](./asi) | Motorun noktalı virgülü kendisinin eklediği durumlar |
| Sözcük kuralları | [Büyük-küçük harf duyarlılığı](./case-sensitivity) | `toplam` ile `Toplam`'ın farkı |
| | [Kaçış karakterleri](./escape-characters) | Metinlerde özel karakterler |
| Noktalama | [Kod blokları](./code-blocks), [Süslü parantezler](./curly-braces), [Parantezler](./parentheses), [Köşeli parantezler](./square-brackets) | Ayraçların anlamları ve belirsizlikleri |
| Kurallar ve sıra | [Katı mod](./strict-mode), [`"use strict"` yönergesi](./use-strict) | Daha sıkı sözdizimi ve anlam kuralları |
| | [Betik yapısı](./script-structure) | Betik ve modül hedefi, dosya düzeni |
| | [Çalışma sırası](./execution-order) | Ayrıştırma, oluşturma ve yürütme aşamaları |

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Sözdizimi | Syntax | Kodun hangi parçalardan, hangi sırayla oluşabileceğini belirleyen kurallar. |
| Anlam, semantik | Semantics | Doğru yazılmış kodun çalışınca ne yaptığı. |
| Dilbilgisi | Grammar | Bir dilin yapı kurallarının biçimsel tanımı. |
| Sözcük yapısı | Lexical grammar | Karakterlerden token'ların nasıl oluştuğunu tanımlayan dilbilgisi. |
| Sözdizimsel dilbilgisi | Syntactic grammar | Token'lardan deyim, ifade ve programların nasıl kurulduğunu tanımlayan dilbilgisi. |
| Üretim | Production | Bir dilbilgisi kuralı: bir yapının nelerden oluşabileceği. |
| Uç / ara simge | Terminal / nonterminal symbol | Doğrudan token olan simge / başka kuralla tanımlanan simge. |
| Token, belirteç | Token | Dilin bölünemeyen en küçük anlamlı birimi. |
| Sözcük çözümleyici | Lexer / scanner / tokenizer | Karakterleri token'lara ayıran bileşen. |
| Ayrıştırıcı | Parser | Token'ları dilbilgisine göre inceleyip ağaç kuran bileşen. |
| Ayrıştırma | Parsing | Kaynak metni yapısal bir ağaca dönüştürme işi. |
| Soyut sözdizimi ağacı | Abstract Syntax Tree (AST) | Kodun yapısını gösteren, noktalaması ayıklanmış ağaç. |
| Değişmez | Literal | Değeri doğrudan kodda yazılan token: `42`, `'metin'`, `/ab/`. |
| Noktalama | Punctuator | Operatör ve ayraç token'ları: `+`, `===`, `{`, `;`. |
| En uzun eşleşme | Longest match (maximal munch) | Sözcük çözümleyicinin her seferinde en uzun geçerli diziyi alması. |
| Erken hata | Early error | Kod çalışmadan önce denetlenen ek kural; ihlali `SyntaxError`'dır. |
| Sözdizimi hatası | Syntax error (`SyntaxError`) | Kod kurallara uymadığı için ayrıştırılamaması. |
| Çalışma zamanı hatası | Runtime error | Kod çalışırken oluşan hata: `TypeError`, `ReferenceError`… |

## Özet

::: tip Özet
- Sözdizimi, kodun **nasıl yazılacağını**; anlam (semantik), doğru yazılmış kodun **ne yapacağını** belirler.
- ECMA-262 iki ana katman tanımlar: **sözcük yapısı** karakterleri token'lara, **sözdizimsel dilbilgisi** token'ları deyim ve ifadelere dönüştürür.
- Token türleri: adlar, özel adlar, noktalama işaretleri, sayısal, metin, şablon ve düzenli ifade değişmezleri. Boşluklar, satır sonları ve yorumlar token değildir ama satır sonu ASI için iz bırakır.
- Ayrıştırıcı kodun yapısını bir AST olarak kurar; operatör önceliği ve iç içelik ağacın şeklinde saklanır. AST'yi astexplorer.net ile görebilirsiniz.
- Dilbilgisinin yakalayamadığı kurallar (aynı adı iki kez `let` ile bildirmek gibi) **erken hata** olarak, kod çalışmadan önce denetlenir.
- Bir betikte tek bir sözdizimi hatası varsa **hiçbir satır çalışmaz**; çalışma zamanı hatasında ise hatadan önceki satırlar çalışmış olur.
- Aynı betikteki `try...catch` sözdizimi hatasını yakalayamaz; `JSON.parse`, `eval`, `new Function`, `new RegExp` ise çalışma anında yakalanabilir `SyntaxError` fırlatabilir.
:::

## Kaynaklar

- [MDN: Lexical grammar](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Lexical_grammar)
- [MDN: SyntaxError](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/SyntaxError)
- [MDN: JavaScript error reference](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Errors)
- [ECMA-262: Notational Conventions](https://tc39.es/ecma262/#sec-notational-conventions)
- [ECMA-262: ECMAScript Language: Lexical Grammar](https://tc39.es/ecma262/#sec-ecmascript-language-lexical-grammar)
- [ECMA-262: ECMAScript Language: Statements and Declarations](https://tc39.es/ecma262/#sec-ecmascript-language-statements-and-declarations)
- [V8 blog: Blazingly fast parsing, part 1: optimizing the scanner](https://v8.dev/blog/scanner)
- [V8 blog: Blazingly fast parsing, part 2: lazy parsing](https://v8.dev/blog/preparser)
- [AST Explorer](https://astexplorer.net/)
- [ESTree belirtimi](https://github.com/estree/estree)
- [javascript.info: Code structure](https://javascript.info/structure)
