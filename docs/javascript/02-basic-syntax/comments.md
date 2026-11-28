---
title: Yorum satırları (Comments)
description: Yorumların ne olduğu, motorun onları nasıl gördüğü, yorum türlerine genel bakış, hashbang ve HTML benzeri yorumlar, ne zaman yorum yazılıp ne zaman yazılmayacağı ve yorumların performansa etkisi.
---

# Yorum satırları (Comments)

**Yorum** (**comment**), kaynak kodun içine insanlar ve araçlar için yazılan, motorun çalıştırmadığı metindir. JavaScript motoru yorumları okur ama hiçbir şey yaptırmaz: kodu parçalara ayırırken onları boşluk gibi görür ve atar. Yorumun bütün değeri, kodu okuyan kişiye (yarın kendinize de) kodun tek başına söyleyemediği şeyi anlatmasındadır.

::: info Bu konuda
- Yorumun tanımı ve motorun yorumu nasıl gördüğü
- ECMA-262'deki yorum kuralı: "yorum, boşluk gibi davranır"
- Yorum türlerine genel bakış: `//`, `/* */`, `/** */`, `/*! */`
- Hashbang (`#!`) yorumu ve komut satırı betikleri
- HTML benzeri yorumlar (Annex B) ve tarihi nedenleri
- Yorumun yazılamadığı yerler: metin, şablon, regex ve JSON içi
- Ne zaman yorum yazılır, ne zaman yazılmaz
- Yorumların performansa ve dosya boyutuna etkisi
:::

## Yorum nedir?

Aşağıdaki kodda iki yorum vardır. Biri `//` ile başlar ve satır sonuna kadar sürer, diğeri `/*` ile açılır ve `*/` ile kapanır:

```js
// Sepetteki ürünlerin toplam fiyatını hesaplar.
const fiyatlar = [120, 45, 80]

/* KDV oranı 2024 düzenlemesine göre sabittir;
   değişirse yalnızca bu satırı güncelleyin. */
const kdvOrani = 0.2

let toplam = 0 // başlangıç değeri
for (const fiyat of fiyatlar) {
  toplam += fiyat
}

console.log(toplam * (1 + kdvOrani)) // → 294
```

Yorumları silseniz de program aynı sonucu verir. Bu, yorumun tanımıdır: programın davranışını değiştirmeyen, yalnızca okura yönelik metin.

Yorumlar herhangi bir Unicode karakteri içerebilir. Türkçe harfler, başka alfabeler, emoji ve matematik işaretleri yorumda serbesttir. Kod adlarında ASCII kullanmanızı öneren kurallar (bu notlarda olduğu gibi) yorumlar için geçerli değildir; yorumları rahatça Türkçe yazabilirsiniz.

## Motor yorumları nasıl görür?

[JavaScript Engine](../01-introduction/javascript-engine) konusunda gördüğünüz gibi motorun ilk işi, kaynak metni **sözcük çözümleyici** (**lexer**) ile **token**'lara ayırmaktır. Lexer karakterleri tek tek okurken dört tür **girdi öğesi** (**input element**) tanır: boşluk (**white space**), satır sonu (**line terminator**), yorum (**comment**) ve token. Bunlardan yalnızca token'lar ayrıştırıcıya (**parser**) gider; boşluklar ve yorumlar atılır.

<CommentLexerDiagram />

ECMA-262 bu davranışı tek cümleyle tanımlar: yorumlar boşluk gibi davranır ve atılır; tek istisna, içinde satır sonu karakteri bulunan çok satırlı yorumdur, o da ayrıştırma açısından bir satır sonu sayılır. Bu kuralın sonuçları beklenenden geniştir:

```js
console.log(1/**/+2)      // → 3   (yorum boşluk gibi: 1 + 2)
console.log(typeof/**/42) // → "number"  (typeof 42)

let a = 1, b = 2
a/**/b                    // SyntaxError: Unexpected identifier 'b'  (a b gibi)
```

Son satır ilginçtir: `a/**/b` yazınca yorum ortadan kalkar ama `a` ile `b` yapışmaz. Yorum, tıpkı bir boşluk gibi iki token'ı birbirinden ayırır. Sonuç `a b` olur ve iki tanımlayıcının arka arkaya gelmesi sözdizimi hatasıdır.

Aynı nedenle bir yorum bir token'ın içine giremez. `ret/**/urn` yazarsanız motor `return` anahtar sözcüğünü değil, `ret` ve `urn` adlı iki ayrı tanımlayıcıyı görür.

### Yorum, metin değerinin içinde yorum değildir

Lexer bir metin değişmezine (**string literal**) girdiğinde kapanış tırnağına kadar her karakteri metnin parçası sayar. Yorum işaretleri orada sıradan karakterdir:

```js
const adres = 'https://ornek.com' // `//` burada yorum değil, metnin parçası
const desen = '/* bu da yorum değil */'

console.log(adres.length) // → 17
console.log(desen)        // → "/* bu da yorum değil */"
```

Aynı kural şablon değişmezleri (**template literal**) ve düzenli ifadeler (**regular expression**) için de geçerlidir. Tersi de doğrudur: bir yorumun içinde tırnak işareti açmak metin başlatmaz. Bu, [çok satırlı yorumlarda](./multi-line-comments) bir tuzağa yol açar.

### Yorumlar kaynak metinde kalır

Motor yorumları çalıştırmaz ama kaynak metni saklar. ES2019'dan beri `Function.prototype.toString()` bir fonksiyonun kaynak metnini yorumları ve boşlukları da dahil olmak üzere birebir döndürür:

```js
function kare(x) {
  /* x'in karesini döndürür */
  return x * x
}

console.log(kare.toString())
// → "function kare(x) {\n  /* x'in karesini döndürür */\n  return x * x\n}"
```

Yani yorumlar "hiç yokmuş gibi" değildir; yalnızca anlam taşımazlar.

## Yorum türlerine genel bakış

JavaScript dilinde iki temel yorum türü vardır: **tek satırlık yorum** (**single-line comment**) ve **çok satırlı yorum** (**multi-line comment**). Bunlara dosyanın en başında kullanılan **hashbang yorumu** (**hashbang comment**) ve yalnızca eski web uyumluluğu için korunan **HTML benzeri yorumlar** (**HTML-like comments**) eklenir.

<CommentTypesDiagram />

| Tür | Yazılış | Nerede biter? | Standart | Ayrıntı |
| --- | --- | --- | --- | --- |
| Tek satırlık | `// …` | Satır sonunda | ES1 (1997) | [Tek satırlık yorumlar](./single-line-comments) |
| Çok satırlı | `/* … */` | İlk `*/` dizisinde | ES1 (1997) | [Çok satırlı yorumlar](./multi-line-comments) |
| JSDoc belge yorumu | `/** … */` | İlk `*/` dizisinde | Dil kuralı değil, araç geleneği | [Çok satırlı yorumlar](./multi-line-comments) |
| Önemli (lisans) yorumu | `/*! … */` | İlk `*/` dizisinde | Dil kuralı değil, araç geleneği | [Çok satırlı yorumlar](./multi-line-comments) |
| Hashbang | `#! …` | Satır sonunda; yalnızca dosyanın ilk karakterlerinde | ES2023 | Aşağıda |
| HTML benzeri | `<!--` ve `-->` | Satır sonunda | ES2015, Annex B | Aşağıda |

Tablodaki `/** */` ve `/*! */` motor açısından sıradan çok satırlı yorumlardır. Fark yalnızca onları okuyan araçlar için vardır: JSDoc ve editörler `/**` ile başlayan yorumu belge olarak işler, kod küçültücüler `/*!` ile başlayan yorumu silmez.

::: tip Hangisini ne zaman?
Kısa açıklamalar, satır sonu notları ve kodu geçici olarak kapatmak için `//`; fonksiyon belgeleri (JSDoc), lisans başlıkları ve iki token arasına sıkıştırılan satır içi notlar için `/* */` kullanın. Ayrıntılı karşılaştırma [Çok satırlı yorumlar](./multi-line-comments) sayfasındadır.
:::

## Hashbang yorumu (#!)

Unix benzeri sistemlerde (Linux, macOS) çalıştırılabilir bir betiğin ilk satırına, betiği hangi programın çalıştıracağını söyleyen bir satır yazılır. Bu satıra **shebang** ya da **hashbang** denir:

```js
#!/usr/bin/env node
// selam.js
console.log('Merhaba, komut satırı!')
```

```sh
chmod +x selam.js   # dosyayı çalıştırılabilir yap
./selam.js          # → Merhaba, komut satırı!
```

İşletim sistemi `#!` satırını okuyup dosyayı `node` ile çalıştırır. Ama Node.js dosyayı okuduğunda ilk satırda yine `#!/usr/bin/env node` metni durur ve `#` karakteri JavaScript'te geçerli bir token başlatmaz. Node.js bu satırı uzun yıllar kendisi temizledi; ES2023 ile **hashbang dilbilgisi** (**hashbang grammar**) standarda girdi ve bu satır artık dilin kendisi tarafından bir yorum olarak tanınıyor. Böylece tarayıcılar, Deno, Bun ve Node.js aynı kuralı uyguluyor.

Kurallar katıdır:

- `#!` dosyanın (ya da `eval` gibi yollarla verilen kaynak metnin) **ilk iki karakteri** olmalıdır. Önünde boşluk, boş satır ya da başka bir yorum olamaz.
- Hashbang yorumu satır sonuna kadar sürer, tıpkı `//` gibi.
- Klasik betikte (**script**) de modülde (**module**) de geçerlidir.

```js
// Dosyanın ilk karakteri bir boşluksa:
 #!/usr/bin/env node
// SyntaxError: Invalid or unexpected token

// Dosyanın ortasında:
const x = 1
#!/usr/bin/env node
// SyntaxError: Invalid or unexpected token
```

::: info Neden `//` yeterli değildi?
`//` ile başlayan bir satırı işletim sistemi tanımaz; çekirdek yalnızca `#!` dizisine bakar. JavaScript'in yorum dilbilgisi ise `#` karakterini tanımıyordu. İki dünyayı uzlaştırmanın yolu, `#!` ile başlayan ilk satırı dilde de yorum saymaktı. Sınıfların özel alanlarındaki `#` kullanımıyla (`#sayac` gibi) karışmaz, çünkü hashbang yalnızca dosyanın en başında tanınır.
:::

## HTML benzeri yorumlar (Annex B)

1995–1996'da `<script>` etiketini tanımayan tarayıcılar vardı. Bu tarayıcılar etiketin içindeki JavaScript kodunu sayfa metni sanıp ekrana basıyordu. Geliştiriciler bunu önlemek için kodu HTML yorumuyla sarardı:

```html
<script>
<!--
  document.write('Merhaba')
//-->
</script>
```

Eski tarayıcı `<!--` ile `-->` arasını HTML yorumu sayıp göstermez. JavaScript'i bilen tarayıcı ise bu satırları kod olarak okur; bu yüzden JavaScript, `<!--` ve `-->` dizilerini de tek satırlık yorum başlangıcı olarak kabul etmeye başladı. Bu davranış web'i bozmamak için bugün de korunur ve ECMA-262'nin tarayıcılara özgü eki **Annex B**'de (ES2015'ten beri) "HTML-like Comments" adıyla tanımlıdır.

| Dizi | Kural |
| --- | --- |
| `<!--` | Satırın herhangi bir yerinde, satır sonuna kadar süren bir yorum başlatır. |
| `-->` | Yalnızca satırın başında (önünde yalnızca boşluk ya da yorum varsa) yorum başlatır. |

```js
// Klasik betikte (Node.js'te CommonJS dosyasında da) çalışır:
<!-- bu satır bir yorumdur
--> bu da bir yorumdur
console.log('çalıştı') // → çalıştı
```

Modüllerde HTML benzeri yorumlar yasaktır:

```js
// app.mjs ya da <script type="module">
<!-- yorum
// SyntaxError: HTML comments are not allowed in modules
```

::: warning `<!--` bir karşılaştırmayı yutabilir
Klasik betikte `a<!--b` yazarsanız bunu `a < !(--b)` diye okumayı bekleyebilirsiniz. Motor ise `<!--` dizisini görür görmez satırın geri kalanını yorum sayar ve ifade yalnızca `a` olur:

```js
let a = 1, b = 2
const sonuc = a<!--b;
console.log(sonuc) // → 1  (yalnızca a; "!--b;" yorumun içinde kaldı)
console.log(b)     // → 2  (b hiç azaltılmadı)
```

Satırın sonundaki `;` bile yorumun içinde kalır; deyimi bir sonraki satırdaki ASI bitirir. Satırda kapanış parantezi olsaydı (`console.log(a<!--b)`), `)` da yutulur ve kod `SyntaxError` verirdi.

Bu tür işaretlere hiç ihtiyacınız yok. Karşılaştırma ile `!` ve `--` operatörlerini yan yana yazacaksanız aralarına boşluk koyun: `a < !--b`.
:::

::: details "Goes to" operatörü bir yorum değildir
İnternette şaka olarak dolaşan `while (x --> 0)` kodunda bir HTML yorumu yoktur. `-->` yalnızca satır başında yorum başlatır; burada satırın ortasındadır ve lexer onu `--` ile `>` olarak okur. İfade `(x--) > 0` demektir. Kafa karıştırdığı için bu yazımı kullanmayın.
:::

## Yorumun yazılamadığı yerler

Yorumlar yalnızca iki token'ın arasına, yani boşluk yazılabilecek her yere yazılabilir. Aşağıdaki yerlerde yorum işaretleri yorum başlatmaz:

| Yer | Örnek | Sonuç |
| --- | --- | --- |
| Metin değişmezi | `'a // b'` | `//` metnin parçasıdır. |
| Şablon değişmezi | `` `a /* b */` `` | `/* b */` metnin parçasıdır. `${ }` içindeki ifadede ise yorum yazılabilir. |
| Düzenli ifade | `/https?:\/\//` | `\/\/` iki eğik çizgiyle eşleşir; yorum değildir. |
| Token'ın içi | `ret/**/urn` | İki ayrı ad olur: `ret` ve `urn`. |
| JSON | `{ /* not */ "a": 1 }` | JSON yorum desteklemez; `JSON.parse` hata verir. |

```js
JSON.parse('{ /* not */ "a": 1 }')
// SyntaxError: Expected property name or '}' in JSON at position 2 ...
```

::: info JSON ve yorum
JSON, JavaScript'ten türemiş olsa da yorumu bilerek dışarıda bırakan ayrı bir veri biçimidir. `package.json` gibi dosyalara yorum yazamazsınız. `tsconfig.json` ya da VS Code ayar dosyaları ise yorumlara izin veren genişletilmiş bir biçimle (**JSONC**, JSON with Comments) okunur; bu, o araçların kendi ayrıştırıcısının özelliğidir, `JSON.parse`'ın değil.
:::

## Yorumlar ne işe yarar?

Yorum yazmanın meşru amaçları şunlardır:

| Amaç | Örnek |
| --- | --- |
| Nedeni açıklamak | `// API sayfa numarasını 1'den başlatıyor, 0 göndermeyin.` |
| Uyarmak | `// Bu fonksiyon dizinin kendisini değiştirir (kopyalamaz).` |
| Kısıt ya da kaynak göstermek | `// Algoritma: RFC 4122, bölüm 4.4` |
| Belgelemek (API) | Fonksiyonun parametrelerini ve dönüş değerini anlatan JSDoc bloğu |
| Araçlara yönerge vermek | `// eslint-disable-next-line`, `// @ts-check`, `//# sourceMappingURL=` |
| Yapılacak işi işaretlemek | `// TODO: sayfalama eklenince bu sınırı kaldırın.` |
| Lisans ve telif bilgisi | Dosya başındaki `/*! … */` bloğu |
| Karmaşık bir deseni çözmek | Bir düzenli ifadenin parçalarını tek tek açıklamak |

Araç yönergeleri [Tek satırlık yorumlar](./single-line-comments), JSDoc ve lisans yorumları [Çok satırlı yorumlar](./multi-line-comments) sayfalarında ayrıntılı anlatılır.

## Ne zaman yorum yazılır, ne zaman yazılmaz?

İyi yorumun temel ilkesi şudur: **kod ne yapıldığını, yorum neden yapıldığını anlatır.** Kodun zaten açıkça söylediği şeyi tekrar eden yorum, okura bilgi katmaz; üstelik kod değiştiğinde güncellenmezse yalan söylemeye başlar.

<CommentDecisionDiagram />

### Kodu tekrar eden yorumlar

```js
// ✗ Yorum kodu tekrar ediyor
let i = 0 // i'yi sıfıra eşitle
i++       // i'yi bir artır

// ✗ Yorum, kötü bir adı telafi etmeye çalışıyor
const d = 86400 // bir gündeki saniye sayısı

// ✓ Ad kendini açıklıyor, yoruma gerek kalmadı
const birGundekiSaniye = 24 * 60 * 60
```

Bir yorum yazmak üzereyken önce şunu sorun: "Bu açıklamayı bir ada ya da küçük bir fonksiyona dönüştürebilir miyim?"

```js
// ✗ Yorumla açıklanan koşul
// Kullanıcı reşit ve hesabı onaylanmış mı?
if (kullanici.yas >= 18 && kullanici.onayli) {
  // ...
}

// ✓ Koşul bir ada kavuştu
const islemYapabilir = kullanici.yas >= 18 && kullanici.onayli
if (islemYapabilir) {
  // ...
}
```

### Değerli yorumlar

Kodun hiçbir zaman kendi başına söyleyemeyeceği şeyler vardır: bir kararın nedeni, dış bir sistemin tuhaflığı, denenip vazgeçilen bir yol, performans gerekçesi. Bunlar en değerli yorumlardır:

```js
// Sunucu saat dilimini göndermiyor; tarihler her zaman UTC kabul edilmeli.
// (Bkz. destek kaydı #482.) Yerel saate çevirmeyin.
const tarih = new Date(yanit.olusturulma + 'Z')

// sort() varsayılan olarak öğeleri metne çevirip karşılaştırır:
// [10, 9, 1].sort() → [1, 10, 9]. Bu yüzden karşılaştırma fonksiyonu şart.
puanlar.sort((a, b) => a - b)
```

::: warning Eskimiş yorum, yorumsuzluktan kötüdür
Kod değişir, yorum çoğu zaman olduğu gibi kalır. Okur yoruma güvenir ve yanlış yöne gider:

```js
// Kullanıcıya 3 deneme hakkı verilir.
const enFazlaDeneme = 5
```

Bir satırı değiştirirken üstündeki yorumu da okuyun ve gerekiyorsa güncelleyin. Kod incelemesinde (**code review**) yorumların kodla tutarlı olup olmadığına bakın.
:::

::: warning Yoruma alınmış eski kodu bırakmayın
"Belki lazım olur" diye yoruma alınıp unutulan kod blokları dosyayı kalabalıklaştırır ve kimse onların neden orada olduğunu bilmez. Eski hal sürüm kontrol sisteminde (**version control**, ör. Git) zaten saklanır; gerekirse `git log` ve `git show` ile geri getirebilirsiniz. Yoruma alınmış kod ayrıca motor tarafından hiç ayrıştırılmadığı için içindeki hatalar da fark edilmez; yıllar sonra açıldığında çoğu zaman çalışmaz.
:::

### İyi bir yorumun özellikleri

- **Doğru**: Kodla çelişmez. Kod değişince yorum da değişir.
- **Gerekli**: Kodun söyleyemediğini söyler; tekrar etmez.
- **Kısa ve kesin**: Tam cümlelerle, ama gereğinden uzun değil.
- **Yerinde**: Anlattığı kodun hemen üstünde ya da yanında durur.
- **Kalıcı bilgiye dayanır**: "Dün eklendi", "Ahmet'e sorun" gibi zamanla anlamını yitiren ifadeler yerine kayıt numarası, belge bağlantısı gibi kalıcı referanslar kullanır.

## Yorumlar ve performans

Yorumların çalışma hızına etkisi yok denecek kadar azdır. Lexer bir yorumla karşılaşınca kapanışını arar ve atlar; ortaya bytecode ya da makine kodu çıkmaz. Yorumlar ayrıştırıcıya hiç ulaşmaz.

Yorumların gerçek maliyeti **dosya boyutu**dur. Tarayıcıya gönderilen her bayt ağdan indirilir. Bu yüzden üretim (**production**) ortamına gönderilen kod, kod küçültücülerden (**minifier**: Terser, esbuild, SWC gibi) geçirilir; bu araçlar yorumları ve gereksiz boşlukları siler, yalnızca `/*!` ile başlayan ya da `@license`, `@preserve` gibi işaretler taşıyan lisans yorumlarını korur. Kaynak kodda yorumları kısmak için bir neden yoktur; küçültme sizin yerinize bunu yapar. Ayrıntı için [Boşluk karakterleri](./whitespace) sayfasındaki küçültme bölümüne bakın.

::: details Eski V8'de yorumlar hız etkiliyordu
V8'in 2017'ye kadar kullandığı Crankshaft derleyicisi, bir fonksiyonu satır içi açıp açmayacağına (**inlining**) karar verirken fonksiyonun kaynak metninin uzunluğuna bakıyordu. Bu uzunluğa yorumlar da dahildi; uzun bir yorum, küçük bir fonksiyonun satır içi açılmasını engelleyebiliyordu. Bugünkü TurboFan bu kararı bytecode boyutuna göre verir, yorumların böyle bir etkisi kalmadı.
:::

## Yaygın hatalar

| Hata | Belirti | Çözüm |
| --- | --- | --- |
| Kapanmamış `/*` | `SyntaxError: Invalid or unexpected token` | Her `/*` için bir `*/` yazın. |
| İç içe `/* */` | `kalan */` kısmı kod sayılır, `SyntaxError` | Kodu kapatmak için `//` kullanın. |
| Dosya ortasında `#!` | `SyntaxError: Invalid or unexpected token` | Hashbang yalnızca ilk satırda olur. |
| Modülde `<!--` | `SyntaxError: HTML comments are not allowed in modules` | HTML benzeri yorum kullanmayın. |
| JSON içinde yorum | `JSON.parse` hatası | Yorumu kaldırın ya da JSONC destekleyen bir araç kullanın. |
| Tek satıra birleştirilen kodda `//` | Yorumdan sonraki bütün kod kaybolur | Ayrıntı: [Tek satırlık yorumlar](./single-line-comments) |

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Yorum | Comment | Motorun çalıştırmadığı, okur ve araçlar için yazılan metin. |
| Tek satırlık yorum | Single-line comment | `//` ile başlayıp satır sonunda biten yorum. |
| Çok satırlı yorum | Multi-line comment | `/*` ile açılıp `*/` ile kapanan yorum. |
| Belge yorumu | Documentation comment (JSDoc) | `/**` ile başlayan, API belgesi için kullanılan yorum. |
| Hashbang / shebang | Hashbang comment | Dosyanın ilk satırındaki `#!` yorumu (ES2023). |
| HTML benzeri yorum | HTML-like comment | `<!--` ve `-->` ile başlayan, Annex B'deki eski yorum biçimi. |
| Sözcük çözümleyici | Lexer | Kaynak metni token'lara ayıran, yorumları atan bileşen. |
| Girdi öğesi | Input element | Lexer'ın tanıdığı birim: boşluk, satır sonu, yorum ya da token. |
| Kod küçültücü | Minifier | Yorumları ve gereksiz boşlukları silerek dosyayı küçülten araç. |
| Sürüm kontrolü | Version control | Kodun geçmiş hallerini saklayan sistem (ör. Git). |
| JSONC | JSON with Comments | Yorumlara izin veren, bazı araçların kullandığı JSON çeşidi. |

## Özet

::: tip Özet
- Yorum, motorun çalıştırmadığı, okura ve araçlara yönelik metindir; programın davranışını değiştirmez.
- Lexer yorumları boşluk gibi görür ve atar: `1/**/+2` → `3`, `a/**/b` → `a b` (hata). İçinde satır sonu olan çok satırlı yorum bir satır sonu sayılır.
- Metin, şablon ve regex içindeki `//` ya da `/* */` yorum değildir; JSON yorum desteklemez.
- Dilde iki temel tür vardır: `//` ve `/* */`. `/** */` (JSDoc) ve `/*! */` (lisans) araç gelenekleridir.
- `#!` hashbang yorumu ES2023'ten beri standarttır ve yalnızca dosyanın ilk karakterlerinde geçerlidir.
- `<!--` ve `-->` Annex B'de tanımlı eski bir mirastır; modüllerde yasaktır, kullanmayın.
- Kod "ne"yi, yorum "neden"i anlatır. Kodu tekrar eden, eskimiş ya da yoruma alınmış kod içeren yorumlardan kaçının.
- Yorumların çalışma hızına etkisi yoktur; dosya boyutunu küçültme araçları halleder.
:::

## Kaynaklar

- [MDN: Lexical grammar, Comments](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Lexical_grammar#comments)
- [MDN: Lexical grammar, Hashbang comments](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Lexical_grammar#hashbang_comments)
- [ECMA-262: Comments](https://tc39.es/ecma262/#sec-comments)
- [ECMA-262: Hashbang Comments](https://tc39.es/ecma262/#sec-hashbang)
- [ECMA-262: HTML-like Comments (Annex B)](https://tc39.es/ecma262/#sec-html-like-comments)
- [V8: Hashbang grammar](https://v8.dev/features/hashbang)
- [V8: Function.prototype.toString revision](https://v8.dev/features/function-tostring)
- [javascript.info: Comments](https://javascript.info/comments)
