---
title: JavaScript ve ECMAScript ilişkisi
description: Standart ile uygulama arasındaki fark, JavaScript'in ECMAScript ve host API'lerinden oluşması, ECMAScript adının nedeni ve diğer ECMAScript uygulamaları.
---

# JavaScript ve ECMAScript ilişkisi

"JavaScript" ve "ECMAScript" adları çoğu zaman aynı anlamda kullanılır, ama aynı şeyi anlatmazlar:

- **ECMAScript**, dilin kurallarını yazan **standarttır**. Bir belgedir; kendi başına çalışmaz.
- **JavaScript** ise bu standardı hayata geçiren ve üzerine çalıştığı ortamın (tarayıcının ya da Node.js'in) ek araçlarını koyan, gündelik hayatta kullandığımız dildir.

Bu sayfa iki kavramın sınırını çizer ve bu sınırın pratikte neden önemli olduğunu anlatır. Örneğin `console.log`'un neden "JavaScript'in bir parçası" olduğu halde dilin standardında yer almadığını burada öğreneceksiniz.

::: info Bu konuda
- Şartname (standart) ile uygulama arasındaki fark
- "JavaScript = ECMAScript + host API'leri" formülü ve hangi API'nin hangi standarttan geldiği
- Standardın bilerek host ortamına bıraktığı konular ve Ek B (**Annex B**)
- Standardın neden "JavaScript" değil "ECMAScript" adını taşıdığı
- Diğer ECMAScript uygulamaları ve lehçeleri: JScript, ActionScript, ExtendScript ve diğerleri
- ECMAScript'in kapsamadığı şeyler: `console`, zamanlayıcılar, `fetch`, modül yükleme
- Motorların standardı nasıl uyguladığı ve Test262 ile uyumluluk denetimi
:::

## Standart ve uygulama

Bir **şartname** (**specification**, kısaca **spec**), bir şeyin nasıl davranması gerektiğini kesin ve ayrıntılı bir dille tarif eden belgedir. Bir standart kuruluşunun yayımladığı ve herkesin uyması beklenen şartnameye **standart** (**standard**) denir. Şartname tek başına bir işe yaramaz; onu okuyup yazılım olarak hayata geçiren bir **uygulama** (**implementation**) gerekir.

ECMAScript ile JavaScript arasındaki ilişki tam olarak budur. ECMAScript'in şartnamesi **ECMA-262** numaralı belgedir. Bu belgeyi okuyup uygulayan yazılımlara **JavaScript motoru** (**JavaScript engine**) denir: Chrome'daki V8, Firefox'taki SpiderMonkey, Safari'deki JavaScriptCore.

| | ECMAScript | JavaScript |
| --- | --- | --- |
| Nedir? | Dilin şartnamesi (ECMA-262 belgesi) | Bu şartnamenin uygulaması ve çalıştığı ortamın ek araçları |
| Kim geliştirir? | Ecma International bünyesindeki TC39 komitesi | Motor geliştiricileri (Google, Mozilla, Apple...) ve çalışma ortamları |
| Biçimi | Okunacak bir belge (HTML ya da PDF) | Çalışan yazılım: V8, SpiderMonkey, JavaScriptCore... |
| Sürümleri | Baskılar (**edition**): ES5, ES2015, ES2026... | Motorların ve programların kendi sürümleri: Chrome 1xx, Node.js 24... |
| Kapsamı | Sözdizimi, veri tipleri, kuralların anlamı, yerleşik nesneler | Bunların hepsi ve ek olarak DOM, `fetch`, `setTimeout`, `fs`, `process`... |

Bu ayrımı iki benzetmeyle düşünebilirsiniz:

- **Tarif ve yemek:** ECMAScript bir yemek tarifidir; malzemeleri, ölçüleri ve adımları yazar. V8, SpiderMonkey ve JavaScriptCore aynı tarifi farklı mutfaklarda pişiren aşçılardır. Tarife sadık kaldıkları sürece yemeğin tadı aynıdır. Ama tabak, sunum ve yanındaki garnitür, yani ortamın ek araçları, mutfağa göre değişir.
- **USB standardı ve cihazlar:** USB standardı fişin şeklini ve elektrik kurallarını belirler. Farklı üreticilerin kabloları bu kurallara uyduğu için birbirinin yerine kullanılabilir. Aynı şekilde, ECMAScript'e uyan her motorda `[1, 2, 3].map((x) => x * 2)` aynı sonucu, `[2, 4, 6]` dizisini verir.

Aşağıdaki şekil, standarttan sizin kodunuza uzanan katmanları gösterir:

<EcmaRelationshipDiagram />

::: tip Akılda tutun
ECMAScript tariftir, JavaScript yemektir. Tarif tektir; mutfaklar (motorlar ve ortamlar) çoktur.
:::

## JavaScript = ECMAScript + host API'leri

Bir motor tek başına bir program değildir; her zaman daha büyük bir programın içine gömülü çalışır. Motoru içinde barındıran bu programa **host ortamı** (**host environment**) denir. Tarayıcılar ve Node.js en bilinen host ortamlarıdır.

Host ortamı, motora kendi **API**'lerini ekler. **API** (**Application Programming Interface**, uygulama programlama arayüzü), bir programın başka bir programa sunduğu, hazır kullanılabilen fonksiyon ve nesnelerdir. Tarayıcı sayfayı değiştirmek, ağdan veri çekmek, zamanlayıcı kurmak için API'ler sunar; Node.js ise dosya okumak, sunucu açmak için.

Tarayıcıda yazdığınız tek bir kod parçasının bile bir kısmı ECMAScript'ten, bir kısmı tarayıcının kendi API'lerinden gelir. Aşağıdaki örnekte her satırın yanında, kullanılan parçanın hangi standartta tanımlandığı yazıyor:

```js
const yanit = await fetch('/api/kullanicilar')     // fetch → WHATWG Fetch Standard; await → ECMAScript
const kullanicilar = await yanit.json()            // Promise → ECMAScript

const adlar = kullanicilar.map((k) => k.ad)        // Array.prototype.map → ECMAScript
document.querySelector('#liste').textContent =     // document, querySelector, textContent → WHATWG DOM
  adlar.join(', ')                                 // Array.prototype.join → ECMAScript

setTimeout(() => console.log('bitti'), 1000)       // setTimeout → WHATWG HTML; console → WHATWG Console
```

Kod sunucudan bir kullanıcı listesi ister, her kullanıcının adını alır, adları virgülle birleştirip sayfadaki bir öğeye yazar ve bir saniye sonra konsola `bitti` yazdırır. Bu işlerin hiçbiri tek bir standarttan gelmez: Değişkenler, fonksiyonlar, diziler ve Promise'ler ECMAScript'tendir; ağ, sayfa ve zamanlayıcı ise tarayıcınındır.

Aynı ECMAScript çekirdeği Node.js'te başka API'lerle birleşir:

```js
import { readFile } from 'node:fs/promises'        // fs → Node.js API'si

const metin = await readFile('notlar.txt', 'utf8') // await → ECMAScript; readFile → Node.js
const satirSayisi = metin.split('\n').length       // String.prototype.split → ECMAScript
console.log(process.argv, satirSayisi)             // process → Node.js API'si
```

Bu kod bir dosyayı okur ve kaç satır olduğunu sayar. `process.argv`, programın komut satırından hangi bilgilerle başlatıldığını gösterir. Tarayıcıda dosya sistemine doğrudan erişen bir `readFile` olmadığı gibi, Node.js'te de sayfa olmadığı için `document` yoktur. İki ortamda ortak olan, yalnızca ECMAScript çekirdeğidir.

<JsEqualsEcmaDiagram />

::: tip Akılda tutun
JavaScript = ECMAScript (her yerde aynı olan dil) + host API'leri (ortama göre değişen araçlar).
:::

### Hangi API hangi standarttan gelir?

| Örnek | Tanımlandığı yer | Standardı yazan |
| --- | --- | --- |
| `let`, `class`, `async`/`await`, `=>` | ECMA-262 | TC39 (Ecma International) |
| `Array.prototype.map`, `Promise`, `Map`, `JSON.parse`, `Math.max` | ECMA-262 | TC39 |
| `Intl.DateTimeFormat`, `Intl.NumberFormat`, `toLocaleString` | ECMA-402 | TC39 (TG2 çalışma grubu) |
| JSON metin biçiminin kendisi | ECMA-404 (ayrıca IETF RFC 8259) | Ecma / IETF |
| `document`, `querySelector`, `addEventListener`, `Node`, `Element` | DOM Standard | WHATWG |
| `setTimeout`, `setInterval`, `localStorage`, `structuredClone`, `script` öğesi | HTML Standard | WHATWG |
| `fetch`, `Request`, `Response`, `Headers` | Fetch Standard | WHATWG |
| `console.log`, `console.table` | Console Standard | WHATWG |
| `URL`, `URLSearchParams` | URL Standard | WHATWG |
| `TextEncoder`, `TextDecoder` | Encoding Standard | WHATWG |
| `WebSocket` | WebSockets Standard | WHATWG |
| CSSOM, Web Audio, WebRTC, Geolocation, Service Workers | Çeşitli şartnameler | W3C |
| WebGL | WebGL şartnamesi | Khronos Group |
| `fs`, `path`, `process`, `Buffer`, `require` | Node.js belgeleri | Node.js projesi (OpenJS Foundation) |
| Sunucu çalışma zamanları için ortak web API alt kümesi | Minimum Common API | WinterTC (Ecma TC55) |

Tablodaki son satır, Node.js, Deno, Bun ve Cloudflare Workers gibi tarayıcı dışı ortamların hepsinde bulunması beklenen ortak web API'lerini (`fetch`, `URL` gibi) belirleyen yeni bir çalışmadır.

::: tip WHATWG ve W3C
**WHATWG** (**Web Hypertext Application Technology Working Group**) 2004'te Apple, Mozilla ve Opera tarafından kuruldu. Bugün HTML, DOM, Fetch, URL ve Console gibi standartları **yaşayan standart** (**living standard**) olarak sürdürür: Bu standartların sürüm numarası yoktur, sürekli güncellenirler. **W3C** (**World Wide Web Consortium**) ise CSS ve başka birçok web şartnamesini yayımlar. İki kuruluş arasında 2019'da yapılan anlaşmadan beri HTML ve DOM için tek kaynak WHATWG'dir.
:::

### Host ortamına bırakılan konular

::: info İleri düzey bir bölüm
Bu bölüm ve sonraki Ek B bölümü şartnamenin iç işleyişine biraz girer. İlk okumada ana fikri almanız yeterli: Standart bazı kararları bilerek host ortamına bırakır.
:::

ECMAScript bazı konuları bilerek host ortamına bırakır. Örneğin `import './a.js'` satırının anlamı ECMAScript'te tanımlıdır: "Bu modülü yükle ve içindekileri kullanılabilir yap." Ama dosyanın **nereden ve nasıl** getirileceğini ECMAScript söylemez. Tarayıcıda dosya ağdan indirilir, Node.js'te diskten okunur. Bu kararı ancak host ortamı verebilir.

Şartname bu tür konuları **host-defined** (host tarafından tanımlanan) olarak işaretler. Bu noktalarda, host ortamının kendi davranışını "takacağı" adlandırılmış boşluklar bırakır. Bunlara **host kancası** (**host hook**) denir:

| Konu | Şartnamedeki kanca | Kim doldurur? |
| --- | --- | --- |
| Bir modülün nereden ve nasıl yükleneceği | `HostLoadImportedModule` | Tarayıcıda HTML Standard, Node.js'te Node'un modül çözümleyicisi |
| Promise işlerinin (**job**) ne zaman çalışacağı | `HostEnqueuePromiseJob` | Tarayıcıda HTML'in mikro görev kuyruğu (**microtask queue**), Node.js'te V8 ve Node birlikte |
| Yakalanmayan Promise hatalarının bildirilmesi | `HostPromiseRejectionTracker` | Tarayıcıda `unhandledrejection` olayı, Node.js'te `process.on('unhandledRejection')` |
| Küresel nesnenin ek özellikleri | Küresel nesneyi oluşturma adımları | Tarayıcıda `window`, Node.js'te `global` |
| `import.meta` nesnesinin içeriği | `HostGetImportMetaProperties` | Tarayıcıda `import.meta.url`, Node.js'te ek olarak `import.meta.dirname` gibi özellikler |

### Ek B: Web tarayıcıları için ek özellikler

ECMA-262'nin sonunda **Ek B** (**Annex B: Additional ECMAScript Features for Web Browsers**) adlı bir bölüm vardır. Burada, dilin ilk yıllarından kalan ve eski web siteleri bozulmasın diye tarayıcıların hala desteklemek zorunda olduğu davranışlar tanımlanır. Standart, bunların yeni kodda kullanılmamasını önerir:

- `escape()` ve `unescape()` fonksiyonları
- `String.prototype.substr` ile `anchor`, `bold` gibi HTML üreten metin metotları
- `Object.prototype.__proto__` erişimcisi ve `__defineGetter__` gibi metotlar
- Betik içinde HTML benzeri yorumlar (`<!--` ve `-->`)
- Düzenli ifadelerde eski sözdizimi esneklikleri
- Blok içindeki fonksiyon bildirimlerinin gevşek moddaki eski anlamı

Ek B tarayıcılar için zorunludur, tarayıcı dışı uygulamalar için isteğe bağlıdır. Pratikte V8, Node.js'te de bu özellikleri destekler.

## Standardın adı neden "ECMAScript"?

JavaScript, 1995'te Netscape şirketinde ortaya çıktı. Kasım 1996'da Netscape, dilini bağımsız bir standart haline getirmek için Avrupa merkezli standart kuruluşu **Ecma International**'a başvurdu.

Ortada bir sorun vardı: "JavaScript" adı Sun Microsystems'in tescilli markasıydı (bu marka bugün Oracle'a aittir). Bir standart kuruluşu, başka bir şirkete ait bir markayı standardın adı yapamazdı. Aynı nedenle, standardın hazırlanmasına katılan Microsoft da kendi uygulamasına JavaScript değil, **JScript** adını vermişti.

Uzlaşma, kuruluşun adı ile "script" kelimesini birleştiren **ECMAScript** oldu. İlk baskı Haziran 1997'de ECMA-262 adıyla yayımlandı. Dilin yaratıcısı Brendan Eich bu adı hiç sevmedi. 2006'daki bir e-postasında ECMAScript'i "istenmeyen bir ticari ad" olarak nitelendirdi ve kulağa bir deri hastalığının adı gibi geldiğini yazdı.

Bugün iki ad yan yana kullanılır:

- **ECMAScript**, standardın resmi adıdır. Dilin sürümlerinden ve standarttaki kurallardan söz ederken kullanılır: "Sınıf alanları ES2022 ile geldi."
- **JavaScript**, dilin herkesçe kullanılan adıdır. Koddan, programlardan ve ekosistemden söz ederken kullanılır: "Bu sitenin JavaScript'i çok büyük."
- **ES**, ECMAScript'in kısaltmasıdır: ES5, ES6, ES2015, ESNext.

::: tip Akılda tutun
"ECMAScript" adı, "JavaScript" adının bir şirketin markası olmasından doğdu. İkisi aynı dili anlatır; biri standardın, öteki gündelik kullanımın adıdır.
:::

## Diğer ECMAScript uygulamaları ve lehçeleri

ECMAScript'i temel alan tek dil JavaScript değildir. Standardı temel alıp üzerine kendi eklentilerini yapan dillere **lehçe** (**dialect**) denir.

| Ad | Geliştiren | Dönem | Notlar |
| --- | --- | --- | --- |
| **JScript** | Microsoft | 1996 (IE 3.0) – 2010'lar | Netscape'in dilini **tersine mühendislikle** (**reverse engineering**), yani dışarıdan inceleyip benzerini üreterek ortaya çıkan uygulama. Internet Explorer'da ve Windows Script Host'ta çalıştı. IE 9'da yerini, JScript 9.0 adıyla da anılan yeni Chakra motoruna bıraktı. |
| **ActionScript** | Macromedia, sonra Adobe | 2000 – 2020 | Flash animasyon ve uygulamalarının dili. ActionScript 3.0 (2006), sonradan iptal edilen ES4 taslaklarına dayanıyordu: sınıflar, paketler, isteğe bağlı tipler. Flash Player desteği 31 Aralık 2020'de sona erdi. |
| **ExtendScript** | Adobe | 2000'ler – bugün | Photoshop, Illustrator, InDesign gibi uygulamaları betiklerle otomatikleştirmek için kullanılan, ES3 tabanlı lehçe. Adobe yeni eklentilerde modern JavaScript kullanan UXP platformuna geçiyor. |
| **JScript .NET** | Microsoft | 2002 | .NET platformu için derlenen, ES4 taslaklarından etkilenmiş sürüm. Yaygınlaşmadı. |
| **QML / Qt JavaScript** | Qt | 2010 – bugün | Qt'nin arayüz dili QML, mantık kısmında ECMAScript kullanır. |
| **JavaScript for Automation (JXA)** | Apple | 2014 (OS X 10.10) – bugün | macOS uygulamalarını JavaScript ile otomatikleştirmek için. |
| **Google Apps Script** | Google | 2009 – bugün | Google Workspace uygulamalarını otomatikleştirmek için; 2020'den beri V8 tabanlı modern bir çalışma zamanı kullanır. |

Bunların dışında, küçük cihazlar ve uygulamalar için ECMAScript'i uygulayan başka motorlar da vardır: QuickJS, Duktape, Hermes (React Native), Moddable XS, Espruino. Bunlar ayrı lehçeler değil, aynı dilin farklı uygulamalarıdır. Ayrıntılar: [JavaScript Engine](./javascript-engine).

::: details TypeScript bir ECMAScript lehçesi midir?
Tam olarak değil. TypeScript, ECMAScript'in sözdizimine tip bilgisi ekleyen bir **üst kümedir** (**superset**). TypeScript kodu çalışmadan önce tipleri silinerek düz JavaScript'e dönüştürülür; motorun çalıştırdığı kod her zaman standart ECMAScript'tir. Ayrıntılar: [JavaScript ve TypeScript ilişkisi](./javascript-and-typescript).
:::

## ECMAScript'te olmayanlar

ECMAScript yalnızca **hesaplama** dilini tanımlar: değişkenler, fonksiyonlar, sayılar, metinler, nesneler ve bunlarla yapılan işlemler. Programın dış dünyayla etkileşimi, yani ekrana bir şey yazmak, ağa bağlanmak, dosya okumak ya da belirli bir süre beklemek için şartnamede tek bir fonksiyon bile yoktur. Bu tür dış dünya işlemlerine **giriş/çıkış** (**input/output**, kısaca **I/O**) denir ve ECMA-262'de I/O API'si bulunmaz.

Bu yüzden, çok iyi bilinen şu araçların hiçbiri ECMAScript'in parçası değildir:

| Araç | Gerçekte nerede tanımlı? | Sonuç |
| --- | --- | --- |
| `console.log` | WHATWG Console Standard | Her ortam kendi `console` nesnesini sağlar; çıktının biçimi ortama göre değişir. |
| `setTimeout`, `setInterval` | WHATWG HTML Standard (zamanlayıcılar) | Node.js kendi uyumlu sürümünü sağlar; dönüş değeri tarayıcıda bir sayı, Node.js'te bir `Timeout` nesnesidir. |
| `fetch` | WHATWG Fetch Standard | Tarayıcılara 2015'ten itibaren gelmeye başladı. Node.js'te 18. sürümde deneysel olarak varsayılan hale geldi, 21. sürümde kararlı sayıldı. |
| `document`, `window` | WHATWG DOM ve HTML | Node.js'te yoktur; kullanmaya çalışmak `ReferenceError: document is not defined` hatası verir. |
| Tarayıcıda modül yükleme, `script type="module"` | WHATWG HTML Standard | `import` sözdizimi ECMAScript'te, dosyanın bulunup getirilmesi HTML'de tanımlıdır. |
| `alert`, `prompt`, `confirm` | WHATWG HTML Standard | Yalnızca tarayıcıda bulunur. |
| `require`, `module.exports` | Node.js (CommonJS modül sistemi) | ECMAScript'in modül sistemi `import`/`export`'tur; `require` Node.js'e özgüdür. |

Bir aracın hangi ortamda bulunduğunu, `typeof` operatörüyle o ortamda sorarak hızlıca öğrenebilirsiniz. `typeof`, var olmayan bir ad için hata vermez, `'undefined'` döndürür:

```js
typeof Array.prototype.map // → 'function'  (her yerde: ECMAScript)
typeof document            // → tarayıcıda 'object', Node.js'te 'undefined'
typeof process             // → tarayıcıda 'undefined', Node.js'te 'object'
typeof globalThis          // → 'object'    (her yerde: küresel nesneye standart erişim, ES2020)
```

::: tip Akılda tutun
ECMAScript hesap yapar, dış dünyayla konuşmaz. Ekrana, ağa, dosyaya ve zamana dokunan her şey host ortamından gelir.
:::

## Motorlar ECMAScript'i nasıl uygular?

JavaScript motorları ECMA-262'yi ve çoğunlukla uluslararasılaştırma (tarih, sayı ve para birimi biçimlendirme) standardı olan ECMA-402'yi uygular:

| Motor | Geliştiren | Kullanıldığı yerler |
| --- | --- | --- |
| **V8** | Google | Chrome, Edge, Opera, Brave, Node.js, Deno, Electron |
| **SpiderMonkey** | Mozilla | Firefox; Netscape'te Brendan Eich'in 1995'te yazdığı ilk JavaScript motorunun devamı |
| **JavaScriptCore** (JSC) | Apple | Safari, iOS'taki tarayıcılar (AB gibi birkaç bölgedeki istisnalar dışında), Bun |
| **Hermes** | Meta | React Native |
| **QuickJS** | Fabrice Bellard | Küçük, gömülü uygulamalar |

Bir özelliğin standarda girmeden önce geçtiği bir öneri süreci vardır; öneriler aşama aşama olgunlaşır. Motorlar yeni bir özelliği genellikle öneri **Aşama 3**'e (**Stage 3**) ulaştığında uygulamaya başlar. Çoğu zaman önce bir **bayrağın** (**flag**) arkasında, yani yalnızca özel bir ayarla açılabilen deneysel bir özellik olarak. Öneri süreci [ECMAScript nedir?](./what-is-ecmascript) sayfasında anlatılır.

### Test262: uyumluluk test paketi

Birçok bağımsız motorun aynı kurallara uyduğundan nasıl emin olunur? **Test262**, TC39'un resmi **uyumluluk test paketidir** (**conformance test suite**). On binlerce küçük test dosyasından oluşur ve şartnamedeki her kuralın doğru uygulanıp uygulanmadığını denetler. Bir önerinin standarda girebilmesi (Aşama 4'e geçebilmesi) için Test262 testlerinin yazılmış olması gerekir. Motorların bu testlerden geçme oranlarını [test262.fyi](https://test262.fyi) sitesinde karşılaştırabilirsiniz.

### Standardın bıraktığı serbestlikler

Şartname bazı ayrıntıları bilerek motorların seçimine bırakır. Bunlara **implementation-defined** (uygulamaya bırakılmış) davranışlar denir. En kolay görülen örnek, hata mesajlarının metnidir. `null` bir nesne olmadığı için onun bir özelliğini okumaya çalışmak hata verir, ama her motor bu hatayı kendi sözleriyle anlatır:

```js
null.ad
// V8 (Chrome, Node.js):     TypeError: Cannot read properties of null (reading 'ad')
// SpiderMonkey (Firefox):   TypeError: null has no properties
// JavaScriptCore (Safari):  TypeError: null is not an object (evaluating 'null.ad')
```

Hatanın **tipi** (`TypeError`) standarttır; **mesajı** değildir. Bu yüzden kodunuzda hata mesajının metnine göre karar vermeyin, hatanın tipine bakın.

Benzer bir serbestlik `Array.prototype.sort` metodunda vardır. ES2019'dan beri sıralamanın **kararlı** (**stable**) olması zorunludur: Eşit sayılan elemanlar, sıralamadan önceki sıralarını korur. Ama hangi sıralama algoritmasının kullanılacağı motora bırakılmıştır; örneğin V8 2018'den beri TimSort adlı algoritmayı kullanır.

## Kavramları karıştırmamak için

| Terim | Ne anlama gelir? |
| --- | --- |
| JavaScript | Dilin genel adı; ECMAScript'in uygulaması ve host API'leri |
| ECMAScript | Dilin standardı |
| ECMA-262 | ECMAScript şartnamesinin belge numarası |
| ES6, ES2015 | ECMAScript'in 6. baskısı (2015); iki ad da aynı sürümü gösterir |
| ESNext | Henüz yayımlanmamış, sıradaki özellikler için kullanılan gayriresmi ad |
| TC39 | ECMAScript'i geliştiren Ecma komitesi |
| Ecma International | Cenevre merkezli standart kuruluşu |
| WHATWG | HTML, DOM, Fetch gibi web standartlarını yazan grup |
| Web API'leri | Tarayıcının sağladığı, ECMAScript dışındaki API'ler |
| V8, SpiderMonkey, JSC | ECMAScript'i uygulayan motorlar |

::: warning "ES2025 destekli tarayıcı" diye bir şey yoktur
Motorlar bir baskıyı topluca değil, özellik özellik uygular. Bir tarayıcı ES2025'in bazı özelliklerini desteklerken bazılarını henüz desteklemeyebilir. Tersine, henüz hiçbir baskıya girmemiş Aşama 3 özelliklerini destekliyor olabilir. Bu yüzden uyumluluğu baskı adıyla değil, özellik özellik denetleyin: [JavaScript sürümleri](./versions).
:::

::: warning `console.log` her ortamda aynı davranmaz
`console` WHATWG'nin Console Standard'ında tanımlıdır, ECMAScript'in parçası değildir. Bu standart da çıktının nasıl görüneceğini büyük ölçüde ortama bırakır. Aynı nesne tarayıcı konsolunda tıklanarak açılıp kapanan bir ağaç olarak, Node.js'te ise düz metin olarak görünebilir.
:::

::: warning Web API'lerini Node.js'te var saymayın
`document`, `window`, `localStorage` gibi tarayıcı nesneleri Node.js'te yoktur. Hem tarayıcıda hem sunucuda çalışacak kod yazıyorsanız küresel nesneye `window` ya da `global` yerine her ortamda bulunan `globalThis` ile erişin ve bir API'yi kullanmadan önce var olup olmadığını denetleyin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Şartname | Specification (spec) | Bir şeyin nasıl davranacağını kesin dille tarif eden belge. |
| Standart | Standard | Bir standart kuruluşunca yayımlanan, uyulması beklenen şartname. |
| Uygulama | Implementation | Şartnameyi hayata geçiren yazılım; örneğin V8. |
| JavaScript motoru | JavaScript engine | ECMAScript şartnamesini uygulayan ve JavaScript kodunu çalıştıran program. |
| Host ortamı | Host environment | Motoru içinde barındıran ve ona kendi API'lerini ekleyen program: tarayıcı, Node.js. |
| Uygulama programlama arayüzü | Application Programming Interface (API) | Bir programın başka programlara sunduğu hazır fonksiyon ve nesneler. |
| Baskı | Edition | Şartnamenin yayımlanan sürümü: 5. baskı (ES5), 17. baskı (ES2026). |
| Lehçe | Dialect | Standardı temel alıp kendi eklentilerini yapan dil: JScript, ActionScript. |
| Host tarafından tanımlanan | Host-defined | Şartnamenin bilerek host ortamına bıraktığı davranış. |
| Host kancası | Host hook | Şartnamede, host ortamının kendi davranışını bağladığı adlandırılmış nokta. |
| Uygulamaya bırakılan | Implementation-defined | Şartnamenin motorların seçimine bıraktığı ayrıntı; örneğin hata mesajı metni. |
| Ek B | Annex B | Eski web sitelerinin çalışması için tarayıcılara zorunlu kılınan eski özellikler. |
| Yaşayan standart | Living standard | Sürüm numarası olmadan sürekli güncellenen standart; WHATWG'nin yöntemi. |
| Uyumluluk test paketi | Conformance test suite | Bir uygulamanın şartnameye uyup uymadığını denetleyen testler; Test262. |
| Giriş/çıkış | Input/output (I/O) | Programın dış dünyayla veri alışverişi: ekran, ağ, dosya. |
| Tersine mühendislik | Reverse engineering | Bir ürünün nasıl çalıştığını dışarıdan inceleyip benzerini üretmek. |

## Özet

::: tip Özet
- ECMAScript dilin standardıdır (ECMA-262; TC39 yazar). JavaScript, bu standardın uygulaması ile host ortamının API'lerinin birleşimidir.
- Aynı ECMAScript çekirdeği tarayıcıda web API'leriyle (DOM, `fetch`, `setTimeout`), Node.js'te sistem API'leriyle (`fs`, `process`) birleşir.
- `console`, zamanlayıcılar, `fetch`, `document` ve tarayıcıda modül yükleme ECMAScript'te değil, WHATWG standartlarında tanımlıdır; ECMAScript'te hiç I/O yoktur.
- Standart, "JavaScript" markası Sun'a (bugün Oracle'a) ait olduğu için "ECMAScript" adını taşır.
- JScript, ActionScript ve ExtendScript ECMAScript'in diğer lehçeleridir; V8, SpiderMonkey ve JavaScriptCore ise aynı dilin farklı uygulamalarıdır.
- Motorların standarda uyumu Test262 ile denetlenir; hata mesajları gibi bazı ayrıntılar motorlara bırakılmıştır.
:::

## Kaynaklar

- [ECMA-262 (güncel taslak)](https://tc39.es/ecma262/)
- [Ecma International: ECMA-262](https://ecma-international.org/publications-and-standards/standards/ecma-262/)
- [MDN: JavaScript technologies overview](https://developer.mozilla.org/docs/Web/JavaScript/Reference/JavaScript_technologies_overview)
- [WHATWG standartları](https://spec.whatwg.org/)
- [Test262](https://github.com/tc39/test262) ve [test262.fyi](https://test262.fyi)
- [WinterTC (Ecma TC55)](https://wintertc.org/)
