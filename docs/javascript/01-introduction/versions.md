---
title: JavaScript sürümleri
description: Netscape ve Mozilla JavaScript 1.x sürümleri, JScript sürümleri, ECMAScript baskılarının adlandırılması, tarayıcıların özellikleri nasıl çıkardığı, özellik algılama, Baseline, transpiler, polyfill, katı mod ve Node.js'te ES desteği.
---

# JavaScript sürümleri

"JavaScript'in hangi sürümünü kullanıyorsunuz?" sorusunun cevabı zaman içinde değişti. 1996–2011 arasında Netscape ve Mozilla'nın verdiği **JavaScript 1.x** sürüm numaraları vardı. Bugün "sürüm" denince ECMAScript **baskıları** (ES2015, ES2026…) kastedilir. Ama kodunuzun gerçekten çalışıp çalışmayacağını, kullanıcının **tarayıcısının ve JavaScript motorunun sürümü** belirler.

Bu sayfa bu üç kavramı birbirinden ayırır. Ardından modern bir projede "kodum eski tarayıcılarda da çalışsın" sorununun nasıl çözüldüğünü anlatır.

::: info Bu konuda
- "Sürüm" kelimesinin üç farklı anlamı
- Netscape/Mozilla JavaScript 1.0–1.8.5 ve Microsoft JScript sürümleri
- ECMAScript baskılarının adlandırılması: ES6 = ES2015, ESNext
- Tarayıcıların özellikleri tek tek çıkarması ve kendini güncelleyen tarayıcılar
- Özellik algılama (**feature detection**)
- Uyumluluk kaynakları: MDN BCD, caniuse, compat-table, node.green
- Baseline: "Newly available" ve "Widely available"
- Transpiler, polyfill ve Browserslist
- Katı mod: sürüm benzeri bir anahtar
- Node.js sürümleri, V8 ve ECMAScript desteği
:::

## "Sürüm" kelimesinin üç anlamı

Önce bir kavram: **JavaScript motoru** (**JavaScript engine**), JavaScript kodunu okuyup çalıştıran programdır. Her tarayıcının içinde bir motor bulunur: Chrome ve Edge'de **V8**, Firefox'ta **SpiderMonkey**, Safari'de **JavaScriptCore**. Node.js de V8 motorunu kullanır. Motorlar [JavaScript motoru](./javascript-engine) sayfasında ayrıntılı anlatılır.

"JavaScript sürümü" dendiğinde üç farklı şeyden biri kastediliyor olabilir:

| Kavram | Örnek | Kim belirler? | Bugün ne anlama gelir? |
| --- | --- | --- | --- |
| **JavaScript 1.x sürümleri** | JavaScript 1.5, 1.8.5 | Netscape, sonra Mozilla | Tarihi bir kavramdır; 2011'den beri kullanılmıyor. |
| **ECMAScript baskıları** | ES5, ES2015, ES2026 | TC39 komitesi ve Ecma International | Dilin hangi özelliklerinin standart olduğunu gösterir. |
| **Motor ve çalışma zamanı sürümleri** | V8 13.6, Chrome 14x, Firefox 14x, Safari 26, Node.js 24 | Motor ve tarayıcı üreticileri | Kodunuzun gerçekte çalışıp çalışmayacağını belirler. |

::: tip Akılda tutun
Standart, dilde neyin **olması gerektiğini** söyler. Kullanıcının tarayıcısı ise neyin **gerçekten var olduğunu** belirler. Kod yazarken sorulacak soru "Bu özellik hangi ES sürümünde?" değil, "Bu özellik kullanıcılarımın tarayıcılarında var mı?" sorusudur.
:::

## Netscape ve Mozilla sürümleri: JavaScript 1.0 – 1.8.5

JavaScript'in ilk yıllarında sürüm numaralarını dili yaratan Netscape verdi. Netscape'in tarayıcısı önce Mozilla'ya, oradan da Firefox'a dönüşünce numaralandırmayı Mozilla sürdürdü.

| Sürüm | Tarayıcı | Tarih | Öne çıkanlar |
| --- | --- | --- | --- |
| 1.0 | Netscape Navigator 2.0 | Mart 1996 | İlk sürüm |
| 1.1 | Netscape Navigator 3.0 | Ağustos 1996 | ES1'in temel aldığı sürüm |
| 1.2 | Netscape Navigator 4.0–4.05 | Haziran 1997 | Düzenli ifadeler, `switch` |
| 1.3 | Netscape Navigator 4.06–4.7x | Ekim 1998 | ECMA-262 1. baskıyla uyum |
| 1.4 | Yalnızca Netscape'in sunucu ürünleri | 1999 | Sunucu tarafı JavaScript |
| 1.5 | Netscape 6.0, Mozilla; Firefox 1.0 (2004) | Kasım 2000 | ES3 uyumu |
| 1.6 | Firefox 1.5 | Kasım 2005 | Dizi metotları (`indexOf`, `forEach`, `map`, `filter`, `every`, `some`), E4X |
| 1.7 | Firefox 2 | Ekim 2006 | Üreteçler, `let`, yapı bozma |
| 1.8 | Firefox 3 | Haziran 2008 | `reduce`, `reduceRight`, ifade kapanışları |
| 1.8.1 | Firefox 3.5 | Haziran 2009 | Yerleşik JSON, TraceMonkey JIT derleyicisi |
| 1.8.2 | Firefox 3.6 | Ocak 2010 | Küçük değişiklikler |
| 1.8.5 | Firefox 4 | Mart 2011 | ES5 uyumu |

Firefox 4'ten sonra Mozilla, JavaScript'e ayrı sürüm numarası vermeyi bıraktı. O tarihten beri Firefox doğrudan ECMAScript baskılarını izler.

Tablodaki ilginç bir ayrıntı şudur: Dizi metotları, `let` ve üreteçler gibi bazı özellikler Firefox'ta, standarda girmelerinden yıllar önce vardı. Tarayıcılar yeni fikirleri önce kendi başlarına denedi; başarılı olanlar sonradan standartlaştı.

::: details Mozilla'ya özgü özelliklerin akıbeti
JavaScript 1.6–1.8 sürümlerindeki bazı özellikler yalnızca Firefox'ta vardı ve sonradan kaldırıldı: XML'i dilin içine gömen **E4X** (**ECMAScript for XML**), ifade kapanışları (**expression closures**), dizi kavrayışları (**array comprehensions**) ve eski tip üreteçler. Bu sürümleri kullanmak için betik etiketine `type="application/javascript;version=1.7"` gibi bir öznitelik yazılıyordu; Firefox bu sürüm seçme desteğini de zamanla kaldırdı. `let`, yapı bozma ve üreteçler gibi bazı fikirler ise ES2015 ile standart halde geri döndü.
:::

### Microsoft JScript sürümleri

Microsoft, Internet Explorer için JavaScript'in kendi uygulamasını yazdı ve buna **JScript** adını verdi. JScript de kendi sürüm numaralarını kullandı. Başlıcaları şunlardır:

| JScript | Internet Explorer | Yıl | Not |
| --- | --- | --- | --- |
| 1.0 | IE 3.0 | 1996 | Netscape JavaScript 1.0 ile uyumlu olacak biçimde yazıldı |
| 3.0 | IE 4.0 | 1997 | ES1 uyumu |
| 5.0 | IE 5.0 | 1999 | |
| 5.5 | IE 5.5 | 2000 | ES3 uyumu |
| 5.6 | IE 6.0 | 2001 | Uzun yıllar en yaygın sürüm |
| 5.7 | IE 7.0 | 2006 | |
| 5.8 | IE 8.0 | 2009 | Yerleşik JSON |
| 9.0 (Chakra) | IE 9.0 | 2011 | Yeni motor, ES5 desteği |

Internet Explorer'ın desteği 15 Haziran 2022'de sona erdi. Microsoft'un yeni tarayıcısı Edge, 2020'den beri Chrome ile aynı altyapıyı (Chromium) ve aynı motoru (V8) kullanır.

## ECMAScript baskılarının adlandırılması

ECMAScript baskılarının iki adı vardır: **baskı numarası** (**edition number**) ve **yıl adı**. ES5'e kadar yalnızca baskı numarası kullanılıyordu. 2015'te TC39 her yıl yeni baskı çıkarmaya karar verince yıl adını resmi ad yaptı.

- **ES6 = ES2015**, ES7 = ES2016, ES8 = ES2017… ES17 = ES2026.
- ES2015'ten itibaren kural basittir: **yıl = baskı numarası + 2009**. Örneğin 17 + 2009 = 2026.
- **ESNext**, "henüz yayımlanmamış, sıradaki özellikler" anlamında kullanılan gayriresmi bir addır. Derleme araçlarındaki `target: 'esnext'` ayarı ise "kodu dönüştürme, en yeni sözdizimini olduğu gibi bırak" anlamına gelir.

| Baskı no | Resmi ad | Gündelik ad | Yayım |
| --- | --- | --- | --- |
| 1 | ECMAScript 1 | ES1 | Haziran 1997 |
| 2 | ECMAScript 2 | ES2 | Haziran 1998 |
| 3 | ECMAScript 3 | ES3 | Aralık 1999 |
| 4 | — | ES4 | İptal edildi (2008) |
| 5 | ECMAScript 5 | ES5 | Aralık 2009 |
| 5.1 | ECMAScript 5.1 | ES5.1 | Haziran 2011 |
| 6 | ECMAScript 2015 | ES6 | Haziran 2015 |
| 7 | ECMAScript 2016 | ES7 | Haziran 2016 |
| 8 | ECMAScript 2017 | ES8 | Haziran 2017 |
| 9 | ECMAScript 2018 | ES9 | Haziran 2018 |
| 10 | ECMAScript 2019 | ES10 | Haziran 2019 |
| 11 | ECMAScript 2020 | ES11 | Haziran 2020 |
| 12 | ECMAScript 2021 | ES12 | Haziran 2021 |
| 13 | ECMAScript 2022 | ES13 | Haziran 2022 |
| 14 | ECMAScript 2023 | ES14 | Haziran 2023 |
| 15 | ECMAScript 2024 | ES15 | Haziran 2024 |
| 16 | ECMAScript 2025 | ES16 | Haziran 2025 |
| 17 | ECMAScript 2026 | ES17 | Haziran 2026 |

Her baskının getirdiği özellikler: [ES5, ES6 ve sonrası](./es5-es6-and-beyond).

::: warning "ES7", "ES8" gibi adlardan kaçının
ES6'dan sonraki baskılar için numaralı adlar resmi değildir ve karışıklığa yol açar. Örneğin "ES7'de async vardı" cümlesi yanlıştır: `async`, ES2017'de, yani 8. baskıda geldi. Belgelerde ve konuşmalarda yıl adını kullanın: ES2017. "ES6" adı ise o kadar yaygınlaştı ki ES2015 yerine hala sıkça kullanılır.
:::

## Tarayıcılar özellikleri nasıl çıkarır?

Motorlar bir ECMAScript baskısını toplu halde çıkarmaz. Her özellik ayrı ayrı uygulanır, test edilir ve hazır olduğunda kullanıcılara sunulur. Bu yüzden bir tarayıcı, ES2025'in bir özelliğini desteklerken bir ES2024 özelliğini henüz desteklemiyor olabilir. "Bu tarayıcı ES2024'ü destekliyor" gibi cümleler bu yüzden pek bir şey söylemez.

Bir özelliğin tarayıcıya ulaşma yolu genellikle şöyledir:

1. Öneri TC39'da **Aşama 3**'e ulaşır; yani tasarımı biter.
2. Motor özelliği uygular ve önce bir **bayrak** (**flag**) arkasında sunar. Bayrak, bir özelliği varsayılan olarak kapalı tutan bir ayardır; yalnızca isteyenler açıp dener. Chrome'da `chrome://flags` sayfası, V8'de ve Node.js'te `--harmony-...` ya da `--js-...` ile başlayan komut satırı seçenekleri kullanılır.
3. Özellik kararlı hale gelince varsayılan olarak açılır ve bir tarayıcı sürümüyle birlikte yayımlanır.
4. Öneri **Aşama 4**'e ulaşır ve bir sonraki ECMAScript baskısına girer.

3. ve 4. adımların sırası değişebilir. Ama Aşama 4 için en az iki motorun özelliği uygulamış olması gerekir. Yani bir özellik standarda girdiğinde, en azından bazı tarayıcılarda zaten vardır.

### Kendini güncelleyen tarayıcılar

Chrome, Edge, Firefox ve Safari bugün **evergreen** (**her daim güncel**) tarayıcılardır: Kullanıcıya sormadan, arka planda kendilerini günceller.

| Tarayıcı | Motor | Ana sürüm sıklığı |
| --- | --- | --- |
| Chrome | V8 | 4 haftada bir (Chrome 94'ten, 2021'den beri) |
| Edge | V8 | Chrome ile aynı tempoda; Chromium tabanlıdır |
| Firefox | SpiderMonkey | 4 haftada bir |
| Safari | JavaScriptCore | Yılda bir büyük sürüm, arada ara sürümler; işletim sistemi güncellemelerine bağlıdır |

Evergreen tarayıcılar sayesinde, standarda giren bir özelliğin kullanıcıların büyük çoğunluğuna ulaşması aylar sürer. Internet Explorer döneminde bu süre yıllardı. Yine de "her kullanıcının tarayıcısı güncel" varsayımı güvenli değildir. Safari'nin güncellenmesi işletim sistemine bağlıdır ve eski telefonlar ya da şirket bilgisayarları uzun süre güncellenmeyebilir.

## Özellik algılama

Bir özelliği kullanmadan önce kullanıcının tarayıcısında olup olmadığını denetlemek isteyebilirsiniz. Doğru yol, tarayıcının adına ve sürümüne bakmak değil, **özelliğin kendisinin var olup olmadığını** sınamaktır. Buna **özellik algılama** (**feature detection**) denir.

Aşağıdaki örneklerde `typeof x === 'function'` "x bir fonksiyon mu?", `'ad' in nesne` ise "nesnede bu adda bir özellik var mı?" diye sorar:

```js
// Yerleşik bir metot var mı?
if (typeof Object.groupBy === 'function') {
  const gruplar = Object.groupBy(urunler, (u) => u.tur)
} else {
  // yedek yol: gruplamayı elle yap ya da bir polyfill yükle
}

// Global bir fonksiyon var mı?
if ('structuredClone' in globalThis) {
  const kopya = structuredClone(veri)
}

// Bir Set metodu var mı? (ES2025)
const setMetotlariVar = typeof Set.prototype.union === 'function'
```

Bu yöntemin bir sınırı vardır: **Sözdizimi** özellikleri bu yolla denetlenemez. Önce farkı netleştirelim:

- **Yerleşik API**, dille hazır gelen bir fonksiyon, metot ya da nesnedir: `Object.groupBy`, `Array.prototype.at`. Bunlar sıradan değerlerdir; var olup olmadıklarına kodla bakılabilir.
- **Sözdizimi** (**syntax**), kodun yazılış kurallarıdır: `?.` operatörü, `=>` ok fonksiyonu, `class` sözcüğü gibi.

Motor, tanımadığı bir sözdizimini gördüğünde dosyanın tek bir satırını bile çalıştırmaz; dosyanın tamamını `SyntaxError` ile reddeder. Yani "bu sözdizimi var mı?" diye soracak kodunuz hiç çalışma fırsatı bulamaz. Bu yüzden yeni sözdizimini eski tarayıcılara ulaştırmak için kod önceden **transpiler** ile dönüştürülür (aşağıda anlatılıyor).

Çok nadiren, sözdizimi desteğini çalışma anında denemek gerekir. Bunun için kod bir string olarak derlenmeye çalışılır:

```js
function sozdizimiDestekleniyorMu(kod) {
  try {
    new Function(kod) // kodu derler ama çalıştırmaz
    return true
  } catch {
    return false      // derlenemediyse SyntaxError oluşmuştur
  }
}

sozdizimiDestekleniyorMu('a?.b') // → modern motorlarda true
```

Burada sözdizimi hatası yalnızca string'in içinde oluşur; bu yüzden dosyanın geri kalanı etkilenmez ve hata `catch` ile yakalanabilir.

::: warning `new Function` güvenlik politikasına takılabilir
`new Function` ve `eval`, string'i kod olarak çalıştırdıkları için risklidir. Sayfada sıkı bir **İçerik Güvenlik Politikası** (**Content Security Policy**, CSP) varsa ve bu politika `unsafe-eval` iznini vermiyorsa, tarayıcı bu iki fonksiyonu engeller. Sözdizimi denetimine çok nadir ihtiyaç duyulur. Tercih edilen yol, derleme adımında hedef tarayıcılara uygun kod üretmektir.
:::

Modül desteğine göre iki ayrı dosya sunmak için kullanılan tarihi bir yöntem de vardır. Modern tarayıcılar `type="module"` özniteliği olan betiği çalıştırır, `nomodule` özniteliği olan betiği atlar. Modülleri tanımayan eski tarayıcılar ise tam tersini yapar. Böylece her tarayıcı kendine uygun dosyayı çalıştırır.

::: warning Kullanıcı aracısı metnine güvenmeyin
Her tarayıcı, kendini tanıtan bir metin taşır: `navigator.userAgent`. Buna **kullanıcı aracısı metni** (**user agent string**) denir. Bu metne bakıp "bu Safari 16, demek ki X özelliği yok" gibi sonuçlar çıkarmaya **kullanıcı aracısı koklama** (**user agent sniffing**) denir ve bu yöntem kırılgandır. Metin değiştirilebilir, tarayıcılar uyumluluk için birbirlerinin adını taklit eder ve hangi sürümde hangi özelliğin olduğu zamanla değişir. Bunun yerine doğrudan özelliğin varlığını sınayın.
:::

## Uyumluluk kaynakları

Bir özelliğin hangi tarayıcıda, hangi sürümden itibaren bulunduğunu öğrenmek için şu kaynaklara bakılır:

| Kaynak | Ne sunar? |
| --- | --- |
| [MDN Browser Compatibility Data (BCD)](https://github.com/mdn/browser-compat-data) | Her API ve dil özelliği için tarayıcı ve sürüm bazında destek verisi. MDN sayfalarının altındaki uyumluluk tabloları bu veriden üretilir; pek çok araç da bu veriyi kullanır. |
| [caniuse.com](https://caniuse.com) | Özellik bazında tarayıcı desteği ve dünya genelindeki kullanım oranları. "Bu özelliği kullanıcıların yüzde kaçı destekliyor?" sorusunun en hızlı cevabı. |
| [compat-table](https://compat-table.github.io/compat-table/es6/) | ECMAScript özelliklerinin motor, tarayıcı ve araç bazında ayrıntılı destek tablosu. İlk olarak Juriy "kangax" Zaytsev hazırladı. |
| [node.green](https://node.green) | Node.js sürümlerinin ECMAScript özellik desteği. |
| [test262.fyi](https://test262.fyi) | Motorların Test262 uyumluluk testlerinden geçme oranları. |
| [web.dev/baseline](https://web.dev/baseline) | Özelliklerin Baseline durumu (aşağıda anlatılıyor). |

## Baseline

Uyumluluk tablolarını okumak zaman alır: Onlarca tarayıcı, yüzlerce sürüm vardır. **Baseline**, "Bu web özelliğini bugün güvenle kullanabilir miyim?" sorusunu tek bir etiketle cevaplamak için geliştirilmiş bir sınıflandırmadır. W3C bünyesindeki **WebDX Community Group** tarafından tanımlanır ve Google, Mozilla, Apple ile Microsoft'un katılımıyla 2023'te duyuruldu. MDN, caniuse ve birçok geliştirici aracı Baseline etiketlerini gösterir.

Baseline, **çekirdek tarayıcı kümesine** (**core browser set**) bakar: Chrome (masaüstü ve Android), Edge, Firefox (masaüstü ve Android) ve Safari (macOS ve iOS).

| Durum | Anlamı |
| --- | --- |
| **Limited availability** (sınırlı erişim) | Özellik, çekirdek tarayıcıların en az birinde henüz yok. |
| **Newly available** (yeni erişilebilir) | Özellik, çekirdek tarayıcıların hepsinin en son sürümlerinde var. Bu durumun başladığı yıl özelliğin "Baseline yılı" olur: "Baseline 2024" gibi. |
| **Widely available** (yaygın erişilebilir) | Özellik "Newly available" olduktan **30 ay** sonra bu duruma geçer. Bu süre, tarayıcılarını geç güncelleyen kullanıcıların da büyük kısmının özelliğe kavuşması için tanınır. |

Pratik kural şudur: Projeniz özel olarak eski bir tarayıcıyı desteklemek zorunda değilse **Widely available** özellikleri doğrudan kullanabilirsiniz. **Newly available** özellikler için özellik algılama ya da polyfill kullanmayı düşünün.

## Transpiler ve polyfill

Eski tarayıcıları desteklemeniz gerektiğinde modern kodu iki araçla uyumlu hale getirirsiniz. Hangisinin gerektiği, yukarıda gördüğünüz ayrıma bağlıdır: Eksik olan **sözdizimi** mi, yoksa **yerleşik API** mi?

**Transpiler** (kaynaktan kaynağa derleyici, **source-to-source compiler**), yeni **sözdizimini** eski tarayıcıların anlayacağı eski sözdizimine çevirir. Örneğin ok fonksiyonunu ve şablon metnini ES5'e çevirir:

```js
// Sizin yazdığınız kod
const selamla = (ad) => `Selam ${ad}`

// Transpiler'ın ürettiği ES5 kodu
var selamla = function selamla(ad) {
  return 'Selam '.concat(ad)
}
```

İki kod aynı işi yapar; ikincisi yalnızca eski tarayıcıların tanıdığı sözcüklerle yazılmıştır.

**Polyfill** (dolgu kodu), eksik **yerleşik API'leri** JavaScript ile yazıp ortama ekleyen koddur. Mantığı basittir: "Bu metot yoksa, onu ben tanımlayayım." Örneğin `Array.prototype.at` metodu olmayan bir tarayıcı için basitleştirilmiş bir polyfill şöyle yazılabilir:

```js
if (!Array.prototype.at) {                 // metot yoksa...
  Array.prototype.at = function (indeks) { // ...kendimiz ekleyelim
    const i = Math.trunc(indeks) || 0       // ondalık kısmı at
    const k = i >= 0 ? i : this.length + i  // negatifse sondan say
    return this[k]                          // sınır dışıysa zaten undefined döner
  }
}

;[10, 20, 30].at(-1) // → 30. Artık her tarayıcıda çalışır
```

Gerçek projelerde polyfill'leri kendiniz yazmazsınız; aşağıdaki tablodaki core-js gibi hazır ve sınanmış kütüphaneler kullanılır.

<CompatPipelineDiagram />

| Araç | Tür | Notlar |
| --- | --- | --- |
| **Babel** | Transpiler | 2014'te "6to5" adıyla doğdu; eklenti sistemiyle en esnek araçtır. `@babel/preset-env` ayarı, hedef tarayıcılara göre hangi dönüşümlerin gerektiğini kendisi seçer. |
| **SWC** | Transpiler | Rust ile yazılmış, çok hızlı bir araçtır; Next.js başta olmak üzere pek çok araç kullanır. |
| **esbuild** | Paketleyici + transpiler | Go ile yazılmış, çok hızlı bir araçtır; Vite gibi araçların altyapısında uzun süre kullanıldı. |
| **TypeScript (`tsc`)** | Tip denetleyici + transpiler | `target` ayarıyla çıktının hangi ECMAScript sürümüne göre üretileceğini seçer (`ES2022`, `ESNext`…). |
| **core-js** | Polyfill kütüphanesi | ECMAScript'in yerleşik nesneleri için en kapsamlı polyfill koleksiyonu. Babel ile birlikte, yalnızca kodunuzda kullanılan özelliklerin polyfill'lerini ekleyebilir. |

::: tip Akılda tutun
Eksik olan yeni bir **yazım** biçimiyse (`?.`, `=>`, `class`) transpiler gerekir. Eksik olan yeni bir **fonksiyon ya da metotsa** (`Array.prototype.at`, `Object.groupBy`) polyfill gerekir.
:::

### Browserslist

Transpiler ve polyfill araçlarının "hangi tarayıcılar için dönüştüreyim?" sorusuna bir cevap alması gerekir. **Browserslist**, desteklemek istediğiniz tarayıcıları tek bir yerde tanımlamanızı sağlayan yapılandırma biçimidir. Babel, SWC, CSS'e tarayıcı öneklerini ekleyen Autoprefixer, ESLint eklentileri ve daha pek çok araç bu listeyi okuyup çıktısını buna göre üretir.

Liste genellikle projenin `package.json` dosyasına yazılır:

```json
{
  "browserslist": [
    "> 0.5%",
    "last 2 versions",
    "not dead"
  ]
}
```

Bu üç satır şunu söyler: dünya genelinde kullanım oranı %0,5'ten fazla olan tarayıcılar, her tarayıcının son iki sürümü ve resmi desteği bitmemiş tarayıcılar.

Aynı liste proje kökündeki `.browserslistrc` dosyasına da yazılabilir. Browserslist'in yeni sürümleri `baseline widely available` gibi Baseline'a dayalı sorguları da destekler. Listenin hangi tarayıcıları seçtiğini görmek için terminalde şu komutu çalıştırın:

```sh
npx browserslist
```

Babel'e bu listeye göre dönüşüm ve polyfill seçtirmek için Babel'in ayar dosyasına şunu yazarsınız:

```json
{
  "presets": [
    ["@babel/preset-env", { "useBuiltIns": "usage", "corejs": "3.40" }]
  ]
}
```

`"useBuiltIns": "usage"` ayarıyla Babel, kodunuzda kullandığınız ve hedef tarayıcılarda eksik olan her yerleşik API için gereken core-js parçasını kendiliğinden ekler. `"corejs"` ise projede kurulu core-js sürümünü belirtir.

::: warning Polyfill ile her şey eklenemez
Sözdizimi polyfill ile eklenemez; bunun için transpiler gerekir. Bazı yerleşik özellikler ise ne polyfill ne de transpiler ile tam olarak taklit edilebilir: `Proxy`, `WeakRef`, BigInt aritmetiği ve uygun kuyruk çağrıları motorun kendisinin desteğini gerektirir. Bu özellikleri kullanan kodu çok eski motorlarda çalıştıramazsınız.
:::

::: danger Üçüncü taraf polyfill sunucularına dikkat
Bir zamanlar yaygın bir yöntem, polyfill'leri `polyfill.io` gibi başka birinin sunucusundan, sayfa açılırken yüklemekti. Bu alan adı 2024'ün başında el değiştirdi ve Haziran 2024'te buradan betik yükleyen çok sayıda siteye kötü amaçlı kod dağıtıldığı ortaya çıktı. Kullandığınız bir hizmet ya da bağımlılık üzerinden yapılan bu tür saldırılara **tedarik zinciri saldırısı** (**supply chain attack**) denir. Polyfill'leri kendi derleme adımınızda paketleyin ya da kendi sunucunuzda barındırın. Kontrolü başkasında olan bir adresten, çalışma anında kod yüklemeyin.
:::

::: warning Gereksiz eski hedefler kodu büyütür
Browserslist'e artık kimsenin kullanmadığı tarayıcıları yazarsanız, her ok fonksiyonu ve her `class` tanımı dönüştürülür, yüzlerce polyfill eklenir. Sonuç daha büyük, daha geç yüklenen ve çoğu zaman daha yavaş çalışan bir koddur. Hedef listesini gerçek kullanıcılarınızın verisine göre düzenli olarak güncelleyin.
:::

## Katı mod: sürüm benzeri bir anahtar

Bazı dillerde dosyanın başına "bu dosya şu sürüme göre çalışsın" yazabilirsiniz. ECMAScript'te böyle bir sürüm seçme mekanizması yoktur. TC39'un ilkesi **tek JavaScript**tir (**1JS**): Bütün kod aynı dilde yazılır ve yeni özellikler eski kodu bozmayacak şekilde eklenir. Bu ilkeye "web'i bozma" (**don't break the web**) da denir. Çünkü bugün eklenen bir özellik, 20 yıl önce yazılmış ve hala yayında olan bir sayfayı bozmamalıdır.

Bu ilkenin tek önemli istisnası, ES5 ile gelen **katı moddur** (**strict mode**). Dosyanın ya da fonksiyonun en başına yazılan `'use strict'` ifadesi, dilin hataya açık bazı eski davranışlarını kapatır. Eski davranışlar silinmez; yalnızca katı modu açan kod için devre dışı kalır. Böylece eski kod bozulmadan çalışmaya devam eder. Katı mod dışındaki varsayılan çalışma biçimine **gevşek mod** (**sloppy mode**) denir.

| Davranış | Gevşek modda | Katı modda |
| --- | --- | --- |
| Tanımlanmamış bir değişkene değer atamak | Sessizce yeni bir global değişken oluşur | `ReferenceError` |
| Salt okunur bir özelliğe değer atamak | Atama sessizce yok sayılır | `TypeError` |
| Bir nesneye bağlı olmadan çağrılan fonksiyonda `this` | Global nesne (tarayıcıda `window`) | `undefined` |
| Aynı adlı iki parametre: `function f(a, a)` | İzin verilir | `SyntaxError` |
| `with` deyimi | İzin verilir | `SyntaxError` |
| `010` gibi eski sekizlik sayı yazımı | `8` olarak okunur | `SyntaxError` |
| `eval` içinde tanımlanan değişkenler | Çevreleyen koda sızar | `eval`'in kendi içinde kalır |
| `arguments` ile parametre arasındaki bağ | Biri değişince diğeri de değişir | Bağımsızdır |
| Gelecek için ayrılmış sözcükler | `implements`, `interface`, `let`, `package`, `private`, `protected`, `public`, `static`, `yield` değişken adı olabilir | Değişken adı olarak kullanılamaz |

Aşağıdaki kod, tablonun ilk ve üçüncü satırlarını gösterir:

```js
'use strict'

function hesapla() {
  sonuc = 42 // ReferenceError: sonuc is not defined
}

function kim() {
  return this
}
kim() // → undefined (gevşek modda global nesne olurdu)
```

`hesapla` fonksiyonunda `sonuc` değişkeni hiç tanımlanmamıştır. Gevşek mod bu yazım hatasını sessizce bir global değişkene çevirirdi; katı mod ise hemen hata verir. `kim` fonksiyonu da bir nesneye bağlı olmadan çağrıldığı için katı modda `this` değeri `undefined` olur.

::: tip Modüller ve sınıflar zaten katıdır
ES modüllerinin (`import`/`export` kullanan dosyaların, `type="module"` ile yüklenen betiklerin) ve `class` gövdelerinin içi **kendiliğinden** katı moddadır; `'use strict'` yazmanıza gerek yoktur. Modern bir projede yazdığınız kodun neredeyse tamamı bu yüzden zaten katı modda çalışır.
:::

Katı modun bütün ayrıntıları [Katı mod (Strict Mode)](../02-basic-syntax/strict-mode) konusunda anlatılır.

## Node.js sürümleri ve ECMAScript desteği

Tarayıcılarda olduğu gibi Node.js'te de hangi ECMAScript özelliklerini kullanabileceğinizi motor belirler. Node.js'in her ana sürümü belirli bir V8 sürümüyle gelir:

| Node.js | Çıkış | İçerdiği V8 (ilk sürümde) |
| --- | --- | --- |
| 20 | Nisan 2023 | 11.3 |
| 22 | Nisan 2024 | 12.4 |
| 24 | Mayıs 2025 | 13.6 |
| 26 | Mayıs 2026 | 14.6 |

Node.js ara sürümlerinde V8'i de güncelleyebildiği için kesin bilgiyi kendi bilgisayarınızdan alın. Terminalde şu komutları çalıştırın:

```sh
node --version                   # Node.js sürümü, ör. v24.x.x
node -p process.versions.v8      # içerdiği V8 sürümü, ör. 13.6.x
node --v8-options | grep harmony # bayrak arkasında bekleyen dil özellikleri
```

[node.green](https://node.green) sitesi, her Node.js sürümünün hangi ECMAScript özelliklerini desteklediğini tablo halinde gösterir. Node.js'in sürüm takvimi ve uzun süreli destek (LTS) süreci [Node.js Runtime](./nodejs-runtime) sayfasında anlatılır.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| JavaScript motoru | JavaScript engine | JavaScript kodunu çalıştıran program: V8, SpiderMonkey, JavaScriptCore. |
| Baskı numarası | Edition number | ECMAScript baskısının sıra numarası: 17. baskı. |
| Yıl adı | Year-based name | ES2015'ten beri resmi ad: ECMAScript 2026. |
| ESNext | ESNext | Henüz yayımlanmamış özellikler için gayriresmi ad. |
| Bayrak | Flag | Bir özelliği varsayılan olarak kapalı tutan ayar. |
| Evergreen tarayıcı | Evergreen browser | Kendini otomatik olarak güncelleyen tarayıcı. |
| Özellik algılama | Feature detection | Bir API'nin varlığını doğrudan sınayarak denetlemek. |
| Sözdizimi | Syntax | Kodun yazılış kuralları: `?.`, `=>`, `class`. |
| Kullanıcı aracısı metni | User agent string | Tarayıcının kendini tanıttığı metin: `navigator.userAgent`. |
| Kullanıcı aracısı koklama | User agent sniffing | Tarayıcıyı bu metinden tahmin etmek; önerilmez. |
| Transpiler | Transpiler, source-to-source compiler | Yeni sözdizimini eskisine çeviren araç: Babel, SWC. |
| Polyfill | Polyfill | Eksik yerleşik API'yi JavaScript ile ekleyen kod: core-js. |
| Hedef tarayıcı listesi | Browserslist | Desteklenen tarayıcıların ortak yapılandırması. |
| Baseline | Baseline | Bir web özelliğinin tarayıcılar arası erişilebilirlik etiketi. |
| Çekirdek tarayıcı kümesi | Core browser set | Baseline'ın baktığı tarayıcılar: Chrome, Edge, Firefox, Safari. |
| Katı mod | Strict mode | `'use strict'` ile açılan, hataya açık davranışları kapatan mod. |
| Gevşek mod | Sloppy mode | Katı mod dışındaki varsayılan çalışma modu. |
| İçerik güvenlik politikası | Content Security Policy (CSP) | Sayfanın hangi kaynaklardan kod çalıştırabileceğini kısıtlayan güvenlik mekanizması. |
| Tedarik zinciri saldırısı | Supply chain attack | Kullandığınız bir bağımlılık ya da hizmet üzerinden yapılan saldırı. |

## Özet

::: tip Özet
- "JavaScript sürümü" üç anlama gelir: tarihi JavaScript 1.x sürümleri, ECMAScript baskıları ve motor/tarayıcı sürümleri. Kodunuzun çalışıp çalışmayacağını sonuncusu belirler.
- Netscape ve Mozilla 1996–2011 arasında JavaScript 1.0'dan 1.8.5'e kadar sürüm numarası verdi; Firefox 4'ten beri ECMAScript baskıları izlenir.
- ES6 = ES2015. ES2015'ten beri yıl = baskı numarası + 2009. Numaralı adlar (ES7, ES8) yerine yıl adlarını kullanın.
- Motorlar özellikleri tek tek çıkarır. Uyumluluğu özellik bazında denetleyin: özellik algılamayla ve MDN BCD, caniuse, Baseline gibi kaynaklarla.
- Eski ortamlar için eksik sözdizimi transpiler ile (Babel, SWC, esbuild, tsc), eksik API'ler polyfill ile (core-js) tamamlanır. Hedef tarayıcıları Browserslist belirler.
- ECMAScript'te sürüm seçme yoktur (1JS ilkesi). Tek istisna katı moddur; modüller ve sınıflar kendiliğinden katı moddadır.
- Node.js'te kullanılabilir ECMAScript özelliklerini içerdiği V8 sürümü belirler: `node -p process.versions.v8`.
:::

## Kaynaklar

- [MDN: JavaScript language overview](https://developer.mozilla.org/docs/Web/JavaScript/Language_overview)
- [MDN: Strict mode](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Strict_mode)
- [web.dev: Baseline](https://web.dev/baseline)
- [MDN Browser Compatibility Data](https://github.com/mdn/browser-compat-data)
- [caniuse.com](https://caniuse.com) ve [compat-table](https://compat-table.github.io/compat-table/es6/)
- [node.green](https://node.green)
- [Browserslist](https://browsersl.ist/)
- [Babel: @babel/preset-env](https://babeljs.io/docs/babel-preset-env)
- [core-js](https://github.com/zloirock/core-js)
