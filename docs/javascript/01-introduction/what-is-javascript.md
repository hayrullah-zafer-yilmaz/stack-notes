---
title: JavaScript nedir?
description: JavaScript'in sade ve teknik tanımı, tanımdaki terimlerin anlamı, web'in üç katmanı, betik dili ve host ortamı kavramları, kodun nasıl çalıştığı ve ilk JavaScript kodunuz.
---

# JavaScript nedir?

**Programlama dili**, bilgisayara ne yapacağını adım adım anlatmak için kullanılan yazılı bir dildir. **JavaScript** de bir programlama dilidir. Web sayfalarına davranış kazandırmak için doğdu: bir düğmeye tıklandığında bir şey olması, bir formun gönderilmeden önce kontrol edilmesi ya da sayfanın yenilenmeden değişmesi JavaScript'in işidir. Bugün aynı dil tarayıcının dışında da çalışır: sunucularda, telefon ve masaüstü uygulamalarında, hatta küçük elektronik kartlarda.

JavaScript'in kurallarını tek bir şirket değil, **ECMAScript** adlı uluslararası bir standart belirler. Standardın resmi adı **ECMA-262**'dir. JavaScript, bu standardın en yaygın uygulamasıdır.

::: info Bu konuda
- JavaScript'in sade ve teknik tanımı, tanımdaki her terimin anlamı
- Web'in üç katmanı: HTML, CSS ve JavaScript
- "Betik dili", "host ortamı" ve "dilin çekirdeği" kavramları
- Bir JavaScript kodunun en genel haliyle nasıl çalıştığı
- İlk JavaScript kodunuz: tarayıcı konsolu, Node.js ve bir HTML sayfası
- JavaScript hakkındaki yaygın yanlış anlamalar ve isim/marka meselesi
:::

## Tanım

Önce sade bir tanım verelim:

> JavaScript, web sayfalarını etkileşimli hale getirmek için tasarlanmış, bugün tarayıcıda, sunucuda ve daha birçok ortamda çalışan, öğrenmesi kolay ama çok güçlü bir programlama dilidir.

Kitaplarda ve belgelerde karşınıza daha teknik bir tanım çıkar:

> JavaScript; **yüksek seviyeli**, **yorumlanan** ve **JIT ile derlenen**, **dinamik** ve **zayıf tipli**, **çok paradigmalı**, **prototip tabanlı**, **birinci sınıf fonksiyonlara** sahip, **tek iş parçacıklı** ve **olay güdümlü** bir programlama dilidir.

Bu cümle ilk okumada ağır gelebilir. Her terimi aşağıda tek tek, sade bir dille açıklıyoruz. Şimdilik hepsini ezberlemeniz gerekmez; amaç, bu sözcükleri duyduğunuzda neyi anlattıklarını kabaca bilmenizdir. Ayrıntıları [JavaScript'in özellikleri](./features) konusunda ve ilerleyen bölümlerde göreceksiniz.

### Yüksek seviyeli ve çöp toplamalı

Bilgisayarın işlemcisi yalnızca sayılardan oluşan **makine kodunu** (**machine code**) anlar. Bir dil makine diline ne kadar uzaksa, insan diline o kadar yakındır. Bu yakınlığa **yüksek seviye** (**high-level**) denir.

JavaScript yüksek seviyeli bir dildir. Verinin bellekte hangi adreste durduğunu ya da işlemcinin hangi parçasını kullanacağınızı düşünmezsiniz. Belleği de siz yönetmezsiniz: Bir veri artık hiçbir yerde kullanılmıyorsa, **çöp toplayıcı** (**garbage collector**) adlı bir mekanizma onun kapladığı belleği kendiliğinden geri alır. Buna **çöp toplama** (**garbage collection**) denir.

### Yorumlanan ve JIT ile derlenen

Yazdığınız kodun işlemcide çalışabilmesi için bir şekilde makine koduna çevrilmesi gerekir. Bunun iki temel yolu vardır:

- **Derleme** (**compilation**): Kodun tamamı, program çalışmadan önce makine koduna çevrilir. Bir kitabın baştan sona çevrilip basılması gibidir.
- **Yorumlama** (**interpretation**): Kod, çalışırken satır satır okunup yürütülür. Bir konuşmanın simultane tercümanla anında aktarılması gibidir.

JavaScript ikisini birleştirir. Kodu çalıştıran yazılıma **JavaScript motoru** (**JavaScript engine**) denir. Motor kodu önce hızlıca yorumlayarak çalıştırmaya başlar. Sık çalışan kısımları fark edince onları, program çalışırken makine koduna derler. Bu yönteme **anında derleme** (**just-in-time compilation**, kısaca **JIT**) denir. Sizin açınızdan sonuç basittir: Ayrı bir derleme adımı yoktur, kodu yazar ve doğrudan çalıştırırsınız.

### Dinamik ve zayıf tipli

Programdaki her değerin bir **tipi** (**type**), yani türü vardır: `42` bir sayıdır, `'merhaba'` bir metindir (**string**). JavaScript'te tırnak içine yazılan her şey string'dir.

**Dinamik tipli** (**dynamically typed**) olmak, tipin kod yazılırken değil, kod çalışırken belirlenmesi demektir. Bir değişkenin tipini önceden bildirmezsiniz. Aynı değişken önce bir sayı, sonra bir metin tutabilir:

```js
let x = 5          // x adında bir değişken oluştur ve içine 5 sayısını koy
console.log(typeof x) // → number  (typeof, bir değerin tipini söyler)

x = 'beş'          // aynı değişkene bu kez bir metin koy
console.log(typeof x) // → string
```

`console.log(...)` parantez içindeki değeri ekrana yazar. `typeof` ise bir değerin tipini metin olarak verir. Java ya da C# gibi **statik tipli** dillerde bu kod çalışmaz; çünkü orada `x`'in tipi baştan sayı olarak sabitlenir.

**Zayıf tipli** (**weakly typed**) olmak ise farklı tiplerdeki değerler bir işlemde karşılaştığında JavaScript'in hata vermek yerine birini kendiliğinden diğerine dönüştürmesidir. Buna **tip zorlaması** (**type coercion**) denir:

```js
console.log('5' * 2)  // → 10    metin '5', sayı 5'e dönüştürüldü ve çarpıldı
console.log('5' + 1)  // → 51    sayı 1, metin '1'e dönüştürüldü ve iki metin yan yana eklendi
```

İkinci satırın sonucu bir sayı değil, `'51'` metnidir. Bunun nedeni `+` operatörünün iki işi olmasıdır: Sayıları toplar, metinleri birleştirir. İki taraftan biri metinse JavaScript birleştirmeyi seçer. `*` operatörünün ise tek işi çarpmaktır; bu yüzden metni sayıya çevirir. Bu esneklik kolaylık sağlar ama dikkatsiz kullanıldığında şaşırtıcı hatalara yol açar. Konu [JavaScript'in dezavantajları](./disadvantages) sayfasında ayrıntılı anlatılır.

### Çok paradigmalı

**Paradigma**, program yazmanın genel tarzıdır. Bazı diller sizi tek bir tarza yönlendirir. JavaScript ise üç yaygın tarzın hepsine izin verir:

- **Prosedürel** (**procedural**): Programı, sırayla çalışan adımlar olarak yazmak.
- **Nesne yönelimli** (**object-oriented**): Birbiriyle ilgili verileri ve işlemleri **nesneler** (**objects**) içinde toplamak.
- **Fonksiyonel** (**functional**): Programı, küçük ve birbirine bağlanan fonksiyonlardan kurmak.

### Prototip tabanlı

**Nesne** (**object**), birbiriyle ilgili verileri tek bir adın altında toplayan yapıdır. Örneğin bir kullanıcının adı ve yaşı bir nesnede tutulabilir. Nesne yönelimli dillerin çoğunda nesneler bir **sınıftan** (**class**) üretilir; sınıf, nesnenin kalıbı gibidir. JavaScript'te ise bir nesne, kalıba gerek kalmadan başka bir nesneyi örnek alabilir ve onun özelliklerini kullanabilir. Örnek alınan bu nesneye **prototip** (**prototype**) denir.

JavaScript'te 2015'ten beri `class` sözcüğü de vardır. Ama bu, prototip modelinin yerini almaz. Arka planda yine prototipler çalışır; `class` yalnızca daha tanıdık bir yazım biçimi sunar. Prototipler ilerleyen bölümlerde ayrıntılı anlatılacak.

### Birinci sınıf fonksiyonlar

**Fonksiyon** (**function**), bir işi yapan ve adıyla tekrar tekrar çağrılabilen kod parçasıdır. JavaScript'te fonksiyonlar **birinci sınıf** (**first-class**) değerlerdir. Yani bir sayıyla ya da metinle ne yapabiliyorsanız fonksiyonla da yapabilirsiniz: bir değişkene koyabilir, başka bir fonksiyona verebilir, bir fonksiyondan sonuç olarak döndürebilirsiniz.

```js
function selamla() {        // selamla adında bir fonksiyon tanımla
  return 'Merhaba!'         // çağrıldığında 'Merhaba!' değerini geri ver
}

const baskaAd = selamla     // fonksiyonu çağırmadan, kendisini başka bir değişkene koy
console.log(baskaAd())      // → Merhaba!  (parantezler fonksiyonu çağırır)
```

Burada `selamla` yazmak fonksiyonun kendisi demektir; `selamla()` yazmak ise onu çalıştırmaktır. Bu ayrım, aşağıdaki düğme örneğinde de karşınıza çıkacak.

### Tek iş parçacıklı ve olay güdümlü

**İş parçacığı** (**thread**), bir programın içinde işleri sırayla yürüten tek bir yürütme hattıdır. JavaScript kodunuz **tek bir iş parçacığında** (**single-threaded**) çalışır. Yani aynı anda yalnızca tek bir satırınız çalışır.

Bu, tek garsonlu bir lokantaya benzer. Garson bir müşterinin yemeğinin pişmesini mutfak kapısında beklemez. Siparişi mutfağa iletir, diğer masalara bakar, yemek hazır olunca da onu masaya götürür. JavaScript de ağdan veri gelmesi ya da bir zamanlayıcının dolması gibi uzun süren işleri beklerken durmaz. Bu işleri tarayıcıya ya da Node.js'e bırakır, başka kodları çalıştırmayı sürdürür. İş bitince çalıştırılacak kod sıraya alınır ve sırası gelince çalışır.

Programın akışını tıklama, tuşa basma, verinin gelmesi gibi **olaylara** (**events**) verilen tepkilerin belirlediği bu modele **olay güdümlü** (**event-driven**) programlama denir. Bekleyen işleri sırayla çalıştıran mekanizmanın adı **olay döngüsü**dür (**event loop**). Olay döngüsü [JavaScript Runtime](./javascript-runtime) konusunda ayrıntılı anlatılır.

::: tip Akılda tutun
JavaScript'te tipler çalışırken belirlenir ve gerektiğinde kendiliğinden dönüştürülür. Kodunuz aynı anda tek bir iş yapar, ama uzun süren işleri beklemeden yoluna devam eder.
:::

## Web'in üç katmanı

Bir web sayfası, üç ayrı dilin birlikte çalışmasıyla oluşur. Bunu bir eve benzetebilirsiniz: HTML evin duvarları ve odalarıdır, CSS boyası ve döşemesidir, JavaScript ise elektrik tesisatıdır; düğmeye basınca ışığın yanmasını o sağlar.

- **HTML** (**HyperText Markup Language**): Sayfada **ne olduğunu**, yani yapıyı ve içeriği tanımlar. Başlık, paragraf, düğme ve form gibi öğeler HTML ile yazılır.
- **CSS** (**Cascading Style Sheets**): Bu öğelerin **nasıl göründüğünü** belirler. Renk, yazı tipi, boşluklar, yerleşim (**layout**) ve animasyonlar CSS'in işidir.
- **JavaScript**: Sayfanın **ne yaptığını**, yani davranışını belirler. Tıklamaya tepki vermek, formu kontrol etmek, sunucudan veri çekmek ve sayfanın bir bölümünü değiştirmek JavaScript ile yapılır.

Her dilin kendi işini yapması ve ayrı dosyalarda tutulması ilkesine **sorumlulukların ayrılması** (**separation of concerns**) denir. Bu ayrım, kodu okumayı ve değiştirmeyi kolaylaştırır.

<WebLayersDiagram />

Aşağıda aynı "Kaydet" düğmesi üç katmanıyla birlikte gösteriliyor. Sekmelere tıklayarak dosyalar arasında geçebilirsiniz.

::: code-group

```html [index.html]
<link rel="stylesheet" href="stil.css" />

<button id="btn">Kaydet</button>
<p id="durum"></p>

<script src="uygulama.js" defer></script>
```

```css [stil.css]
#btn {
  color: navy;
  padding: 8px 16px;
}
```

```js [uygulama.js]
const btn = document.querySelector('#btn')
const durum = document.querySelector('#durum')

function kaydet() {
  durum.textContent = 'Kaydedildi.'
}

btn.addEventListener('click', kaydet)
```

:::

Dosyaları sırayla okuyalım:

- **index.html**: `link` satırı tarayıcıya `stil.css` dosyasını yüklemesini söyler. Ardından `btn` kimliğine (**id**) sahip bir düğme ve şimdilik boş olan, `durum` kimlikli bir paragraf gelir. Son satırdaki `script` öğesi `uygulama.js` dosyasını yükler. Sondaki `defer` sözcüğü, "bu kodu sayfanın HTML'i tamamen okunduktan sonra çalıştır" demektir. Böylece JavaScript çalıştığında düğme ve paragraf sayfada hazır olur.
- **stil.css**: `#btn` seçicisi "kimliği `btn` olan öğe" demektir. Kural, düğmenin yazısını lacivert yapar ve kenarlarına iç boşluk verir.
- **uygulama.js**:
  1. `document.querySelector('#btn')` sayfada kimliği `btn` olan öğeyi bulur. `const btn = ...` bu öğeyi `btn` adıyla saklar. İkinci satır aynısını paragraf için yapar. Buradaki `document`, tarayıcının JavaScript'e sunduğu ve sayfanın kendisini temsil eden nesnedir.
  2. `function kaydet() { ... }` bir fonksiyon tanımlar. Fonksiyon çağrıldığında paragrafın metnini (`textContent`) "Kaydedildi." yapar. Tanımlamak onu çalıştırmaz; yalnızca hazırda bekletir.
  3. `btn.addEventListener('click', kaydet)` tarayıcıya şunu söyler: "Bu düğmeye tıklandığında `kaydet` fonksiyonunu çalıştır." `kaydet`'in parantezsiz yazıldığına dikkat edin. Fonksiyonu şimdi çalıştırmıyoruz, tıklama anında çalıştırılsın diye tarayıcıya teslim ediyoruz.

Sonuç olarak sayfada lacivert yazılı bir "Kaydet" düğmesi görünür. Tıkladığınızda altında "Kaydedildi." yazısı belirir. HTML olmasaydı JavaScript'in üzerinde çalışacağı bir düğme olmazdı. JavaScript olmasaydı düğme görünür ama tıklandığında hiçbir şey olmazdı.

Üç katman arasındaki ilişki [JavaScript ve HTML ilişkisi](./javascript-and-html) ve [JavaScript ve CSS ilişkisi](./javascript-and-css) konularında ayrıntılı anlatılır.

::: tip Akılda tutun
HTML sayfada **ne olduğunu**, CSS **nasıl göründüğünü**, JavaScript ise **ne yaptığını** belirler.
:::

## "Betik dili" ne demek?

JavaScript, tarihsel olarak bir **betik dili** (**scripting language**) diye anılır. Betik dili, tek başına çalışan büyük programlar yazmaktan çok, başka bir uygulamanın içinde çalışıp o uygulamayı yönlendiren dildir. "Betik" sözcüğü burada senaryo anlamındadır: Uygulama sahneyi kurar, betik ise sahnede ne olacağını yazar. 1995'te JavaScript'in görevi, Netscape Navigator tarayıcısını ve içinde açılan sayfayı yönlendirmekti.

Bu fikirden iki önemli kavram çıkar:

- **Host ortamı** (**host environment**): JavaScript kodunu çalıştıran ve ona dış dünyaya erişim imkanı veren ortamdır. "Host" ev sahibi demektir. Tarayıcı bir host ortamıdır; sayfaya erişmek için `document`, internetten veri almak için `fetch` gibi araçları o sağlar. Node.js de bir host ortamıdır; dosya okumak için `fs` modülünü, çalışan programla ilgili bilgiler için `process` nesnesini o sağlar.
- **Dilin çekirdeği** (**core language**): Değişkenler, fonksiyonlar, nesneler, diziler ve `Math` gibi hazır nesneler her ortamda aynıdır. Dilin bu kısmı ECMAScript standardında tanımlıdır.

Farkı görmek için `document` nesnesini Node.js'te kullanmayı deneyelim:

```js
console.log(Math.max(4, 9, 2)) // → 9   Math dilin çekirdeğindedir, her ortamda vardır
console.log(document)          // Tarayıcıda: sayfanın kendisi
                               // Node.js'te: ReferenceError: document is not defined
```

İlk satır her yerde aynı sonucu verir; çünkü `Math` ECMAScript'in parçasıdır. İkinci satır tarayıcıda çalışır ama Node.js'te hata verir. Node.js'te gösterilecek bir sayfa olmadığı için `document` adlı bir şey de tanımlı değildir. `ReferenceError`, "bu adda bir şey bulamadım" anlamına gelen hatadır.

::: tip Önemli ayrım
`console.log`, `setTimeout`, `document` ve `fetch` ECMAScript'in parçası değildir; bunları host ortamı sağlar. Bu yüzden `document` tarayıcıda vardır ama Node.js'te yoktur. Bu ayrım, [JavaScript ve ECMAScript ilişkisi](./javascript-and-ecmascript) ve [JavaScript Runtime](./javascript-runtime) konularının temelidir.
:::

Bugün "betik dili" etiketi JavaScript'i tam olarak anlatmaz. Modern motorlar kodu makine koduna derler. VS Code, Figma'nın arayüzü ve Gmail gibi milyonlarca satırlık uygulamalar JavaScript ile ya da JavaScript'e çevrilen [TypeScript](./javascript-and-typescript) ile yazılır. JavaScript artık genel amaçlı bir dildir.

## JavaScript nasıl çalışır? (ilk bakış)

Bir JavaScript dosyası, yazıldığı andan sonuç verdiği ana kadar en genel haliyle şu yolu izler:

1. **Kaynak kod** (**source code**): Sizin yazdığınız `.js` dosyasıdır. Bilgisayar için yalnızca düz bir metindir.
2. **JavaScript motoru** (**JavaScript engine**): Kodu okur ve kurallara uygun yazılıp yazılmadığını denetler. Bu adıma **ayrıştırma** (**parsing**) denir. Ardından kodu, motorun kendi çalıştırabileceği ara bir koda (**bytecode**) çevirir ve çalıştırmaya başlar. Sık çalışan kısımları JIT ile makine koduna derleyerek hızlandırır. Chrome ve Node.js'te **V8**, Firefox'ta **SpiderMonkey**, Safari'de **JavaScriptCore** motoru kullanılır.
3. **Çalışma zamanı** (**runtime**): Motorun çevresindeki ortamdır. Motor tek başına yalnızca dilin çekirdeğini bilir. Zamanlayıcılar, ağ, dosyalar ve sayfa gibi dış dünyaya ait araçları ve olay döngüsünü çalışma zamanı sağlar. Tarayıcı ve Node.js birer çalışma zamanıdır.
4. **Sonuç**: Ekrana yazılan bir metin, değişen bir sayfa ya da sunucunun gönderdiği bir yanıt.

Bu adımlar [JavaScript Engine](./javascript-engine), [JavaScript Runtime](./javascript-runtime), [Browser Runtime](./browser-runtime) ve [Node.js Runtime](./nodejs-runtime) konularında ayrıntılı işlenir.

::: tip Akılda tutun
Motor kodu **çalıştırır**, çalışma zamanı ise koda dış dünyaya açılan **araçları** verir. Aynı motor (V8) hem Chrome'da hem Node.js'te çalışır; farklı olan, çevresindeki çalışma zamanıdır.
:::

## İlk JavaScript kodu

JavaScript'i denemek için hiçbir şey kurmanız gerekmez. Her modern tarayıcının içinde bir JavaScript konsolu vardır.

### Tarayıcı konsolunda

1. Herhangi bir sayfadayken tarayıcının **geliştirici araçlarını** (**Developer Tools**, kısaca **DevTools**) açın. Konsolu doğrudan açan kısayollar şunlardır:
   - Chrome ve Edge: Windows ve Linux'ta Ctrl + Shift + J, macOS'ta ⌥ ⌘ J.
   - Firefox: Windows ve Linux'ta Ctrl + Shift + K, macOS'ta ⌥ ⌘ K.
   - F12 tuşu da geliştirici araçlarını açar; açılan pencerede **Console** sekmesini seçin.
2. Konsola aşağıdaki satırı yazıp Enter'a basın:

```js
console.log('Merhaba, dünya!') // → Merhaba, dünya!
```

`console.log`, parantez içine yazdığınız değeri konsola yazdırır. `'Merhaba, dünya!'` tırnak içinde olduğu için bir metindir (string). Satırın sonundaki `//` ile başlayan kısım bir **yorumdur** (**comment**). Motor yorumları okumaz; yorumlar yalnızca kodu okuyan insanlar içindir. Bu sitedeki örneklerde `// →` işareti, o satırın ürettiği sonucu gösterir. Siz yazarken yorumları atlayabilirsiniz.

Konsol, yazdığınız her ifadeyi hemen çalıştırıp sonucunu gösterir. Bu tür ortamlara **REPL** denir (**Read–Eval–Print Loop**: oku, çalıştır, sonucu yazdır ve baştan başla). Bu yüzden konsolda `console.log` yazmanıza bile gerek yoktur:

```js
2 + 3              // → 5
'Java' + 'Script'  // → 'JavaScript'   iki metin birleştirildi
typeof 42          // → 'number'       42'nin tipi sayıdır
typeof 'merhaba'   // → 'string'       tırnak içindeki her şey metindir
```

Konsol metin sonuçlarını tırnak içinde gösterir; böylece `'JavaScript'` sonucunun bir metin olduğunu anlarsınız.

::: warning Konsola kod yapıştırırken dikkat
Chrome, konsola ilk kez kod yapıştırdığınızda güvenliğiniz için sizden `allow pasting` yazmanızı isteyebilir. Bunun nedeni, dolandırıcıların insanları kötü amaçlı kodu konsola yapıştırmaya ikna etmesidir. Konsola yalnızca ne yaptığını bildiğiniz kodu yapıştırın.
:::

### Node.js ile

[Node.js](https://nodejs.org), JavaScript'i tarayıcı olmadan, doğrudan bilgisayarınızda çalıştıran bir ortamdır. Kuruluysa kodunuzu bir dosyaya yazıp terminalden çalıştırabilirsiniz. Aşağıdaki iki satırı `merhaba.js` adlı bir dosyaya kaydedin:

```js
const ad = 'dünya'             // ad adında bir değişkene 'dünya' metnini koy
console.log(`Merhaba, ${ad}!`) // metnin içine değişkenin değerini yerleştir
```

İkinci satırdaki metin, tek tırnakla değil, **ters tırnakla** (`` ` ``) yazılmıştır. Ters tırnaklı metinlere **şablon metni** (**template literal**) denir. Bunların içinde `${ad}` yazdığınızda, oraya `ad` değişkeninin değeri yerleştirilir.

Ardından terminalde dosyanın bulunduğu klasörde şu komutu çalıştırın:

```sh
node merhaba.js
# → Merhaba, dünya!
```

İlk satır çalıştıracağınız komuttur. `#` ile başlayan satır ise yalnızca ekranda göreceğiniz çıktıyı gösterir; onu yazmayın.

Terminale dosya adı vermeden yalnızca `node` yazarsanız Node.js'in REPL ortamı açılır. Bu ortam da tarayıcı konsolu gibi çalışır. Çıkmak için `.exit` yazın ya da Ctrl + C tuşlarına iki kez basın.

### Bir HTML sayfasında

JavaScript'in asıl doğduğu yer, bir web sayfasıdır. Aşağıdaki kodu `ilk-sayfa.html` adıyla kaydedip dosyayı tarayıcıda açın:

```html
<!doctype html>
<html lang="tr">
  <head>
    <meta charset="utf-8" />
    <title>İlk sayfa</title>
  </head>
  <body>
    <h1 id="baslik">Merhaba</h1>
    <script>
      const baslik = document.getElementById('baslik')
      baslik.textContent = 'Merhaba, JavaScript!'
    </script>
  </body>
</html>
```

Tarayıcı dosyayı yukarıdan aşağıya okur. Önce "Merhaba" yazan `h1` başlığını sayfaya ekler. Sonra `script` öğesine gelir ve içindeki JavaScript'i çalıştırır. Kodun ilk satırı `baslik` kimlikli öğeyi bulur, ikinci satırı da onun metnini "Merhaba, JavaScript!" yapar. Bütün bunlar çok hızlı olduğu için ekranda doğrudan "Merhaba, JavaScript!" yazısını görürsünüz.

`script` öğesinin başlıktan **sonra** yazıldığına dikkat edin. Aynı kodu `head` içine, yani başlıktan önceye koysaydınız kod çalıştığı anda başlık henüz sayfada olmayacaktı. `getElementById` bir şey bulamayıp `null` (boş) değerini döndürecek ve ikinci satır `TypeError` hatası verecekti. Bu sıralama sorunu ve çözümleri [JavaScript ve HTML ilişkisi](./javascript-and-html) konusunda ayrıntılı anlatılır.

## Yaygın yanlış anlamalar

::: warning "JavaScript, Java'nın hafif sürümüdür"
Değildir. İki dil farklı şirketlerde ve farklı amaçlarla tasarlandı. Adlarının benzemesi, 1995'teki bir pazarlama kararının sonucudur. Ayrıntılar: [JavaScript ve Java arasındaki farklar](./javascript-vs-java).
:::

::: warning "JavaScript yalnızca tarayıcıda çalışır"
2009'da Node.js'in çıkmasıyla JavaScript sunucuya taşındı. Bugün Deno ve Bun gibi sunucu ortamlarında, Cloudflare Workers gibi bulut platformlarında, React Native ile telefon uygulamalarında ve Electron ile masaüstü uygulamalarında da çalışır. Ayrıntılar: [JavaScript çalışma ortamları](./environments).
:::

::: warning "JavaScript yorumlanır, bu yüzden yavaştır"
Bu, 2000'lerin başında doğruydu. 2008'de Chrome'un V8 motoru ve aynı dönemde rakip tarayıcıların yeni motorları JIT derlemeyi yaygınlaştırdı. Bugünkü motorlar sık çalışan kodu optimize edilmiş makine koduna çevirir; JavaScript çoğu iş için yeterince hızlıdır. Ayrıntılar: [JavaScript Engine](./javascript-engine).
:::

::: warning "JavaScript ile ECMAScript ayrı dillerdir"
ECMAScript bir standarttır, yani dilin kurallarını yazan belgedir. JavaScript ise bu kuralları uygulayan dildir. "ES2015 özelliği" denince JavaScript'e 2015 tarihli standartla gelen bir özellik kastedilir. Ayrıntılar: [JavaScript ve ECMAScript ilişkisi](./javascript-and-ecmascript).
:::

## İsim ve marka

"JavaScript" adı, ABD'de tescilli bir **ticari markadır** (**trademark**). Ticari marka, bir adın ya da işaretin hukuken bir şirkete ait olması demektir. Marka Sun Microsystems adına tescil edilmişti. Oracle 2010'da Sun'ı satın alınca marka da Oracle'a geçti. İşin ilginç yanı, Oracle'ın JavaScript adlı bir ürünü yoktur.

Dilin standardının "JavaScript" değil "ECMAScript" adını taşımasının nedeni de bu markadır. Standardı hazırlayan kuruluş, başka bir şirkete ait bir markayı standardın adı olarak kullanamazdı.

Marka konusu bugün de tartışılıyor. Node.js'in ve Deno'nun yaratıcısı Ryan Dahl, 2022'de Oracle'a markayı serbest bırakması çağrısında bulunan açık bir mektup yayımladı. Kasım 2024'te Deno şirketi, ABD Patent ve Marka Ofisi'ne (**USPTO**) başvurarak markanın iptalini istedi. Başvurunun gerekçesi, "JavaScript" adının herkesin kullandığı genel bir dil adına dönüştüğü ve Oracle'ın bu adla bir ürün sunmadığıdır.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Programlama dili | Programming language | Bilgisayara ne yapacağını anlatmak için kullanılan yazılı dil. |
| Makine kodu | Machine code | İşlemcinin doğrudan çalıştırabildiği, sayılardan oluşan komutlar. |
| Derleme | Compilation | Kodun, çalışmadan önce makine koduna çevrilmesi. |
| Yorumlama | Interpretation | Kodun, çalışırken adım adım okunup yürütülmesi. |
| Anında derleme | Just-in-time (JIT) compilation | Sık çalışan kodun, program çalışırken makine koduna derlenmesi. |
| Çöp toplayıcı | Garbage collector | Artık kullanılmayan belleği kendiliğinden geri alan mekanizma. |
| Tip | Type | Bir değerin türü: sayı, metin (string) vb. |
| Tip zorlaması | Type coercion | Bir değerin, işlem sırasında kendiliğinden başka bir tipe dönüştürülmesi. |
| Paradigma | Paradigm | Program yazmanın genel tarzı: prosedürel, nesne yönelimli, fonksiyonel. |
| Prototip | Prototype | Bir nesnenin örnek aldığı ve özelliklerini kullandığı başka bir nesne. |
| İş parçacığı | Thread | Bir programın içinde işleri sırayla yürüten tek bir yürütme hattı. |
| Olay döngüsü | Event loop | Bekleyen işleri sırası gelince çalıştıran mekanizma. |
| Betik dili | Scripting language | Başka bir uygulamanın içinde çalışıp onu yönlendiren dil. |
| Host ortamı | Host environment | JavaScript'i çalıştıran ve ona dış dünyaya erişim veren ortam: tarayıcı, Node.js. |
| Dilin çekirdeği | Core language | ECMAScript'te tanımlı, her ortamda aynı olan kısım. |
| JavaScript motoru | JavaScript engine | Kodu ayrıştırıp çalıştıran yazılım: V8, SpiderMonkey, JavaScriptCore. |
| Çalışma zamanı | Runtime | Motorun çevresindeki ortam: dış dünyaya ait araçlar ve olay döngüsü. |
| Sorumlulukların ayrılması | Separation of concerns | Yapı, görünüm ve davranışın ayrı dillerde ve dosyalarda tutulması. |
| Geliştirici araçları | Developer Tools (DevTools) | Tarayıcıya yerleşik konsol, hata ayıklayıcı ve inceleme araçları. |
| REPL | Read–Eval–Print Loop | Yazılan ifadeyi hemen çalıştırıp sonucunu gösteren etkileşimli ortam. |
| Ticari marka | Trademark | Bir adın ya da işaretin hukuken bir sahibe ait olması. |

## Özet

::: tip Özet
- JavaScript, web sayfalarına davranış kazandırmak için doğmuş, bugün tarayıcının dışında da çalışan bir programlama dilidir. Kuralları ECMAScript standardında (ECMA-262) yazılıdır.
- Yüksek seviyelidir: Belleği siz yönetmezsiniz, çöp toplayıcı yönetir. Ayrı bir derleme adımı yoktur; motor kodu yorumlar, sık çalışan kısımları JIT ile derler.
- Dinamik ve zayıf tiplidir: Tipler çalışırken belirlenir, gerektiğinde kendiliğinden dönüştürülür (`'5' * 2` → `10`, `'5' + 1` → `'51'`).
- Fonksiyonlar birinci sınıf değerlerdir. Kodunuz tek iş parçacığında çalışır, ama uzun süren işleri beklemeden olaylara tepki verir.
- Web'de HTML yapıyı, CSS görünümü, JavaScript davranışı belirler.
- Dilin çekirdeği her ortamda aynıdır. `document`, `fetch`, `setTimeout` gibi araçları ise host ortamı sağlar; bu yüzden `document` Node.js'te yoktur.
- JavaScript'i denemek için tarayıcı konsolu yeterlidir. JavaScript, Java ile akraba değildir ve yalnızca tarayıcıda çalışmaz.
:::

## Kaynaklar

- [MDN: JavaScript](https://developer.mozilla.org/docs/Web/JavaScript)
- [MDN: What is JavaScript?](https://developer.mozilla.org/docs/Learn_web_development/Core/Scripting/What_is_JavaScript)
- [ECMA-262 (güncel taslak)](https://tc39.es/ecma262/)
- [javascript.info: An Introduction to JavaScript](https://javascript.info/intro)
- [Chrome DevTools: Console overview](https://developer.chrome.com/docs/devtools/console)
- [Deno: JavaScript trademark](https://javascript.tm/)
