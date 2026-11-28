---
title: JavaScript çalışma ortamları
description: JavaScript'in çalıştığı ortamlar; tarayıcılar, sunucu çalışma zamanları, edge, mobil, masaüstü, gömülü sistemler ve uygulama içi betikler; globalThis ve ortam tespiti.
---

# JavaScript çalışma ortamları

JavaScript kodu kendi başına hiçbir şey yapamaz. Onu okuyup çalıştıracak bir programa ve dış dünyaya (ekrana, dosyalara, ağa) erişim veren bir ortama ihtiyaç duyar. Bu ortama **çalışma ortamı** (**execution environment**) denir.

Dil her ortamda aynıdır. Bir listenin her elemanını dönüştüren `map` metodu Chrome'da da, bir sunucuda da, bir akıllı saatte de aynı çalışır. Ama ortamların sunduğu imkanlar farklıdır. Örneğin sayfadaki öğelere erişmenizi sağlayan `document` nesnesi yalnızca tarayıcıda, dosya okuyup yazmanızı sağlayan `fs` modülü ise yalnızca Node.js gibi sunucu ortamlarında vardır. Bu konu, JavaScript'in bugün çalıştığı ortamların haritasını çıkarır ve kodunuzun hangi ortamda çalıştığını nasıl anlayacağınızı anlatır.

::: info Bu konuda
- Çalışma ortamının üç parçası: motor, host API'leri ve olay döngüsü
- Tarayıcılar ve kullandıkları motorlar
- Tarayıcı içindeki ayrı ortamlar: Web Worker, Service Worker ve diğerleri
- Sunucu çalışma zamanları: Node.js, Deno, Bun
- Edge ve serverless ortamlar: Cloudflare Workers, Vercel, Deno Deploy, AWS Lambda
- Mobil, masaüstü, gömülü sistemler ve uygulama içi betik ortamları
- Küresel nesne farkları ve `globalThis`
- Kodun hangi ortamda çalıştığını tespit etme; özellik tespiti
- Ortamlar arası ortak API çalışması: WinterTC (Ecma TC55)
:::

## Çalışma ortamı nedir?

Bir çalışma ortamı üç parçadan oluşur:

1. **JavaScript motoru** (**JavaScript engine**): Kodunuzu okuyan, makinenin anlayacağı biçime çeviren ve çalıştıran programdır. Chrome'daki V8 ve Firefox'taki SpiderMonkey birer motordur. Dilin kendisine ait her şeyi motor sağlar: değişkenler, fonksiyonlar, `if` ve `for` gibi yapılar, `Math`, `JSON`, `Map`, `Promise` gibi yerleşik nesneler. Ayrıntılar: [JavaScript Engine](./javascript-engine).
2. **Host API'leri** (**host APIs**): Ortamın JavaScript'e sunduğu ek yeteneklerdir. **API** (**Application Programming Interface**), bir programın başka kodların kullanması için sunduğu hazır fonksiyon ve nesnelerin bütünüdür. "Host" ise JavaScript'i barındıran, yani motoru içine yerleştiren programdır. Tarayıcı, JavaScript'e sayfadaki öğeleri yöneten DOM'u, ağdan veri çeken `fetch`'i ve verileri tarayıcıda saklayan `localStorage`'ı sunar. Node.js ise dosya sistemi (`fs`), sunucu kurma (`http`) ve çalışan programın kendisi hakkında bilgi (`process`) gibi yetenekler sunar. Bir mikrodenetleyicide host API'leri, cihazın pinlerine, sensörlerine ve Wi-Fi bağlantısına erişim demektir.
3. **Olay döngüsü** (**event loop**) ve görev kuyrukları: JavaScript bir dosyanın okunmasını ya da bir sunucunun cevap vermesini beklerken durmaz; işi ortama devredip yoluna devam eder. Biten işlerin sonuçları bir kuyrukta bekler. Olay döngüsü, bu sonuçları sırayla koda geri veren mekanizmadır. Ayrıntılar: [JavaScript Runtime](./javascript-runtime).

Motor ile bu parçaları bir araya getiren yazılıma çoğu zaman **çalışma zamanı** (**runtime**) denir: Node.js, Deno ve Bun birer çalışma zamanıdır. "Ortam" ise daha geniş bir kavramdır: Bir tarayıcı sekmesi, bir Node.js süreci, bulutta çalışan bir Cloudflare Worker ya da bir mikrodenetleyici çipi birer ortamdır.

<EnvironmentsDiagram />

::: tip Akılda tutun: aynı dil, farklı yetenekler
ECMAScript standardı yalnızca dili tanımlar. Dosya okumak, ekrana çizmek, ağa bağlanmak gibi işlerin hiçbiri bu standardın parçası değildir; onları ortam sağlar. Bu yüzden "JavaScript dosya okuyabilir mi?" sorusunun cevabı ortama göre değişir: Node.js'te evet; tarayıcıda yalnızca kullanıcının kendisinin seçtiği dosyalar için (File API); Cloudflare Workers'ta hayır.
:::

## Tarayıcılar

JavaScript'in doğduğu ve hala en yaygın çalıştığı ortam web tarayıcısıdır (**web browser**). Her tarayıcının içinde iki ayrı motor bulunur: HTML ve CSS'i işleyip sayfayı ekrana çizen bir **render motoru** (**rendering engine**) ve bir **JavaScript motoru**.

| Tarayıcı | Render motoru | JavaScript motoru | Not |
| --- | --- | --- | --- |
| Google Chrome | Blink | V8 | Google'ın açık kaynak Chromium projesine dayanır. |
| Microsoft Edge | Blink | V8 | Ocak 2020'den beri Chromium tabanlıdır; öncesinde Microsoft'un kendi EdgeHTML ve Chakra motorlarını kullanıyordu. |
| Opera, Brave, Vivaldi, Samsung Internet | Blink | V8 | Hepsi Chromium tabanlıdır. Opera, 2013'te kendi Presto motorundan Blink'e geçti. |
| Mozilla Firefox | Gecko | SpiderMonkey | SpiderMonkey, 1995'te Netscape'te yazılan ilk JavaScript motorunun devamıdır. |
| Apple Safari | WebKit | JavaScriptCore (JSC) | iOS ve iPadOS'ta, Avrupa Birliği gibi bazı bölgeler dışında, bütün tarayıcılar WebKit kullanmak zorundadır. |
| Ladybird | LibWeb | LibJS | Sıfırdan yazılan, geliştirilmesi süren bağımsız ve açık kaynak bir tarayıcı. |

Tabloya dikkatli bakınca bir şey göze çarpar: Bugün kullanılan tarayıcıların büyük çoğunluğu, aynı Chromium temeli üzerine kuruludur ve V8 motorunu kullanır. Safari'nin satırındaki not da önemlidir: iPhone'da Chrome ya da Firefox kurduğunuzda bile (birkaç bölge dışında) sayfalar perde arkasında Safari'nin motoruyla çalışır.

Tarayıcının JavaScript'e sunduğu API'lerin bütününe **Web API'leri** (**Web APIs**) ya da web platformu denir. DOM (sayfadaki öğeler), CSSOM (stiller), `fetch` ve `XMLHttpRequest` (ağ istekleri), Web Storage ve IndexedDB (veri saklama), Canvas, WebGL ve WebGPU (çizim ve grafik), Web Audio (ses), WebSocket ve WebRTC (gerçek zamanlı iletişim), Geolocation (konum), Notifications (bildirimler) ve Clipboard (pano) bunlardan yalnızca birkaçıdır. Bu API'ler ECMAScript'te değil, WHATWG ve W3C adlı kuruluşların standartlarında tanımlanır. Ayrıntılar: [Browser JavaScript](./browser-javascript) ve [Browser Runtime](./browser-runtime).

### Tarayıcı içindeki ayrı ortamlar: Worker'lar

Tek bir tarayıcı sekmesinin içinde bile birden çok JavaScript ortamı bulunabilir. Bunu anlamak için bir kavrama ihtiyacımız var: **İş parçacığı** (**thread**), bir programın içinde komutları sırayla yürüten bir çalışma hattıdır. Bir iş parçacığı uzun bir işle meşgulse, aynı hattaki başka işler sırasını bekler.

- **Ana iş parçacığı** (**main thread**): Sayfanın kendi JavaScript'inin çalıştığı yerdir. DOM'a erişebilir. Küresel nesnesi `window`'dur (küresel nesne aşağıda anlatılıyor). Tarayıcı, sayfayı çizme işlerinin çoğunu da bu hatta yapar. Bu yüzden burada uzun süren bir hesaplama, sayfanın donmasına yol açar.
- **Web Worker** (**Dedicated Worker**): `new Worker('is.js')` ile açılan ve ayrı bir iş parçacığında çalışan bir ortamdır. DOM'a erişemez. Ana sayfayla yalnızca mesajlaşarak (`postMessage`) haberleşir. Küresel nesnesi `self`'tir. Ağır hesaplamaları ana iş parçacığını dondurmadan yapmak için kullanılır.
- **Shared Worker**: Aynı siteye ait birden çok sekme ya da çerçeve tarafından paylaşılan bir worker'dır. Tarayıcı bir sitenin kimliğini **köken** (**origin**) adı verilen protokol, alan adı ve port üçlüsüyle belirler; Shared Worker aynı kökenden açılan sayfalar arasında paylaşılır.
- **Service Worker**: Sayfa ile ağ arasında duran bir ara katmandır. Sayfanın yaptığı ağ isteklerini yakalayabilir ve önceden kaydettiği bir yanıtı verebilir. Sayfa kapalıyken bile tarayıcı tarafından uyandırılabilir. İnternet yokken de çalışan (**offline**) siteler, anlık bildirimler (**push notifications**) ve telefona uygulama gibi kurulabilen **ilerleyici web uygulamaları** (**Progressive Web Apps**, PWA) bunun üzerine kurulur.
- **Worklet**: Tarayıcının çizim ya da ses hattının belirli bir noktasına bağlanan, çok hafif ve kısıtlı ortamlardır. CSS Paint API ve Audio Worklet bunlara örnektir.
- **Tarayıcı eklentileri** (**browser extensions**): WebExtensions API'siyle yazılır ve `chrome.*` ya da `browser.*` gibi yalnızca eklentilere açık API'lere erişir. Chrome'un güncel eklenti kural seti Manifest V3'te, eklentinin arka planda çalışan kodu bir Service Worker olarak çalışır.

## Sunucu çalışma zamanları

**Sunucu** (**server**), başka bilgisayarlardan gelen istekleri karşılayan bir programdır: Bir web sitesini açtığınızda sayfayı size gönderen, bir uygulamada giriş yaptığınızda şifrenizi kontrol eden program bir sunucuda çalışır. JavaScript 2009'dan beri sunucuda da çalışıyor. Sunucu ortamlarında DOM yoktur, çünkü çizilecek bir sayfa yoktur. Onun yerine işletim sisteminin yetenekleri vardır: dosya sistemi, ağ bağlantıları, çalışan süreçlerin yönetimi ve ortam değişkenleri.

| Çalışma zamanı | İlk sürüm | Motor | Yazıldığı dil ve temel bileşenler | Öne çıkan özellikler |
| --- | --- | --- | --- | --- |
| Node.js | 2009 (Ryan Dahl) | V8 | C++ ve JavaScript; dosya ve ağ işlemleri için libuv | En büyük paket ekosistemi (npm), hem CommonJS hem ES Modules desteği, geniş yerleşik modül seti. |
| Deno | 2018'de duyuruldu; 1.0: Mayıs 2020; 2.0: Ekim 2024 | V8 | Rust; beklemeli işler için Tokio | Varsayılan olarak güvenli izin modeli (`--allow-read`, `--allow-net`…), yerleşik TypeScript desteği, web standardı API'ler, `npm:` önekiyle npm paketleri. |
| Bun | 1.0: Eylül 2023 | JavaScriptCore | Zig ve C++ | Hızlı açılış; yerleşik paket yöneticisi, paketleyici (**bundler**) ve test aracı; yerleşik TypeScript desteği; yüksek Node.js uyumluluğu. |

Tablodaki birkaç terimi açalım:

- **libuv** ve **Tokio**, sırasıyla Node.js'in ve Deno'nun dosya okuma, ağ isteği gibi işleri programı durdurmadan yapabilmesini sağlayan kütüphanelerdir. Olay döngüsünü de bunlar yürütür.
- **İzin modeli**: Deno'da bir betik, siz açıkça izin vermedikçe (örneğin `--allow-read` ile) dosya okuyamaz ve ağa çıkamaz. Node.js'te ise betikler varsayılan olarak bu yetkilere sahiptir.
- **CommonJS** ve **ES Modules**, bir dosyanın başka bir dosyadaki kodu nasıl kullanacağını belirleyen iki **modül sistemidir**. ES Modules (`import` / `export`) dilin standart sistemidir. CommonJS (`require` / `module.exports`) ise Node.js'in standarttan önce kullandığı eski sistemdir ve hala çok yaygındır.

Ayrıntılar: [Server-Side JavaScript](./server-side-javascript) ve [Node.js Runtime](./nodejs-runtime).

## Edge ve serverless ortamlar

Geleneksel yöntemde bir sunucu kiralar, ona işletim sistemi ve Node.js kurar, onu güncel tutar ve sürekli çalışır halde tutarsınız. Son yıllarda yaygınlaşan iki model bu yükü azaltır:

- **Serverless** (sunucusuz) modelde sunucuyu siz yönetmezsiniz. Yalnızca kodunuzu yüklersiniz. Kod, bir istek geldiğinde bulut sağlayıcısının altyapısında çalıştırılır ve çoğu zaman yalnızca çalıştığı süre kadar ücretlendirilir. Adına rağmen sunucu yine vardır; yalnızca sizin sorununuz değildir.
- **Edge** (uç) ortamlarda kod, dünyanın dört bir yanına dağılmış veri merkezlerinden kullanıcıya en yakın olanında çalışır. İstanbul'daki bir kullanıcının isteği Amerika'ya gitmek yerine yakındaki bir merkezde karşılanır. Böylece isteğin gidip gelmesi için geçen süre, yani **gecikme** (**latency**) azalır.

Bu alandaki başlıca ortamlar şunlardır:

- **Cloudflare Workers**: V8 **isolate**'leri üzerinde çalışır. Isolate, aynı V8 programının içinde kendi belleği ve kendi küresel nesnesi olan yalıtılmış bir çalışma alanıdır. Birçok müşterinin kodu, birbirini göremeden aynı programın içinde güvenle çalışabilir. Her istek için yeni bir süreç ya da **konteyner** (bir uygulamayı bağımlılıklarıyla birlikte paketleyen yalıtılmış çalışma kutusu) açılmadığı için kodun ilk isteğe hazır hale gelme süresi, yani **soğuk başlangıç** (**cold start**) süresi, milisaniyeler düzeyindedir. Çalışma zamanı `workerd` adıyla Eylül 2022'de açık kaynak yapıldı. API'leri büyük ölçüde web standartlarına dayanır: `fetch`, `Request`, `Response`, `URL`, `crypto.subtle`, Streams.
- **Vercel Functions ve Edge Runtime**, **Netlify Edge Functions** (Deno tabanlı) ve **Deno Deploy**: Benzer biçimde V8 isolate'leri ya da Deno üzerinde, web standardı API'lerle çalışır.
- **AWS Lambda**: Kodunuz, Amazon'un yönettiği bir Node.js çalışma zamanı içinde, kısa ömürlü küçük sanal makinelerde çalışır. Tam Node.js API'leri kullanılabilir. Lambda@Edge ve CloudFront Functions, AWS'nin uç seçenekleridir.

::: warning Edge ortamı Node.js değildir
Edge ortamlarında `fs` (dosya sistemi) ya da `child_process` (başka programları çalıştırma) gibi Node.js modülleri ya hiç yoktur ya da yalnızca kısmen taklit edilir. Ayrıca işlem süresi, bellek ve kod boyutu sınırlıdır. Bir npm paketini edge ortamına taşımadan önce onun Node.js'e özgü API'ler kullanıp kullanmadığını kontrol edin.
:::

## Mobil uygulamalar

Telefon uygulamaları normalde her platformun kendi diliyle yazılır: iOS için Swift, Android için Kotlin. JavaScript ile mobil uygulama yazmanın iki ana yolu vardır.

- **React Native** (Meta, 2015): Arayüzü React kütüphanesiyle JavaScript'te yazarsınız, ama ekranda bir web sayfası görünmez. Bileşenleriniz, platformun gerçek **yerel** (**native**) iOS ve Android bileşenlerine dönüşür; bir düğme, iPhone'da gerçek bir iOS düğmesi olarak çizilir. Varsayılan motor, Meta'nın mobil cihazlar için geliştirdiği **Hermes**'tir (React Native 0.70, 2022'den beri). Hermes, kodu uygulama derlenirken önceden bytecode'a çevirir; buna **önceden derleme** (**ahead-of-time**, AOT) denir. Telefonda kodu çözümleme işi yapılmadığı için uygulama daha hızlı açılır ve daha az bellek kullanır.
- **Ionic / Capacitor ve Apache Cordova**: Burada uygulama aslında bir **WebView** içinde çalışan bir web sayfasıdır. WebView, bir uygulamanın içine gömülmüş, adres çubuğu olmayan bir tarayıcı penceresidir. Kodu çalıştıran motor, platformun WebView'una göre değişir: iOS'ta JavaScriptCore, Android'de V8. Kamera ve konum gibi telefon yeteneklerine eklentiler (**plugins**) aracılığıyla erişilir.
- **NativeScript**: JavaScript ya da TypeScript kodundan platformun yerel API'lerine doğrudan erişim sağlar.
- **Expo**: React Native üzerine kurulmuş, uygulamayı derleme, güncelleme ve mağazalarda yayınlama işlerini kolaylaştıran bir platformdur.

## Masaüstü uygulamalar

- **Electron** (GitHub, 2013; ilk adı Atom Shell): Chromium tarayıcısı ile Node.js'i tek bir uygulamada birleştirir. Arayüz HTML, CSS ve JavaScript ile bir web sayfası gibi yazılır; dosya sistemi gibi yeteneklere Node.js ile erişilir. VS Code, Slack, Discord, Obsidian ve Figma'nın masaüstü uygulaması Electron ile yazılmıştır. Bir Electron uygulamasında iki tür süreç vardır: Node.js'e erişen tek bir **ana süreç** (**main process**) ve her pencere için bir Chromium **render süreci** (**renderer process**).
- **NW.js** (eski adı node-webkit, 2011): Electron gibi Chromium ile Node.js'i birleştirir.
- **Tauri**: Arayüz yine web teknolojileriyle yazılır, ancak uygulama kendi Chromium kopyasını yanında taşımaz. Bunun yerine işletim sisteminin hazır WebView'unu kullanır: Windows'ta WebView2, macOS'ta WKWebView, Linux'ta WebKitGTK. Uygulamanın arka uç kısmı Rust ile yazılır. Kendi tarayıcısını taşımadığı için Tauri uygulamaları Electron uygulamalarından çok daha küçüktür. Tauri 2.0 (Ekim 2024) mobil desteği de getirdi.

## Gömülü sistemler ve IoT

**Nesnelerin interneti** (**Internet of Things**, IoT), internete bağlanan akıllı cihazlardır: akıllı prizler, sensörler, ev otomasyonu cihazları. Bu cihazların çoğunun beyni bir **mikrodenetleyicidir** (**microcontroller**): işlemcisi, belleği ve giriş-çıkış pinleri tek bir küçük çipte bulunan, düşük güçlü bir bilgisayar.

Bu cihazlarda bellek gigabaytlarla değil, kilobaytlarla ölçülür. V8 gibi büyük motorlar buraya sığmaz. Bunun yerine başka programların ya da cihazların içine yerleştirilmek için tasarlanmış küçük, **gömülebilir** (**embeddable**) motorlar kullanılır:

| Motor / platform | Özellik |
| --- | --- |
| Espruino | Mikrodenetleyiciler için yazılmış bir JavaScript yorumlayıcısı ve donanım ailesi; kod doğrudan cihazın üzerinde çalışır. |
| Moddable XS | ESP32 gibi çiplerde modern ECMAScript'i destekleyen gömülü motor. Ecma'nın gömülü sistemler komitesi TC53'te (ECMA-419 standardı) referans olarak kullanılır. |
| Kaluma | Raspberry Pi Pico (RP2040) için bir JavaScript çalışma zamanı; JerryScript motorunu kullanır. |
| JerryScript | Samsung'un başlattığı, çok düşük bellekli cihazlar için hafif motor. |
| QuickJS | Fabrice Bellard'ın 2019'da yayımladığı küçük, gömülebilir ve modern ECMAScript destekli motor. Bir de topluluk tarafından sürdürülen QuickJS-ng çatalı vardır. |
| Duktape | C ile yazılmış uygulamalara kolayca gömülen, ES5.1 tabanlı küçük bir motor. |
| Elk | Çok küçük cihazlar için JavaScript'in sınırlı bir alt kümesini çalıştıran minik motor. |

Johnny-Five gibi kütüphaneler ise farklı bir yol izler: Kod cihazın üzerinde değil, ona kabloyla bağlı bir bilgisayarda Node.js ile çalışır ve Arduino gibi bir kartı seri bağlantı üzerinden yönetir.

## Uygulama içi betik ortamları

JavaScript, başka uygulamaların içine de **betik dili** (**scripting language**) olarak yerleştirilir. Betik dili, var olan bir uygulamayı küçük kod parçalarıyla genişletmek ya da otomatikleştirmek için kullanılan dildir. Bu durumda host, o uygulamanın kendisidir ve JavaScript'e yalnızca o uygulamanın yeteneklerini açar:

- **Veritabanları**: MongoDB'nin komut satırı aracı `mongosh` Node.js üzerine kuruludur ve sorgular JavaScript sözdizimiyle yazılır. PostgreSQL'in PLV8 eklentisi, veritabanının içinde çalışan fonksiyonları (**stored procedure**) V8 ile JavaScript'te yazmayı sağlar. CouchDB'de verilerin nasıl listeleneceğini belirleyen görünümler (**views**) JavaScript fonksiyonlarıyla tanımlanır.
- **Google Apps Script**: Google E-Tablolar, Dokümanlar ve Gmail gibi ürünleri otomatikleştirmek için kullanılan bulut ortamıdır. Şubat 2020'den beri V8 üzerinde çalışır.
- **Adobe**: Photoshop ve InDesign gibi uygulamaların yeni eklenti platformu UXP modern JavaScript kullanır; eski betik sistemi ExtendScript ise ES3 tabanlıdır. Adobe Acrobat'ta PDF formlarındaki hesaplama ve doğrulamalar Acrobat JavaScript ile yazılır.
- **Figma eklentileri**: Eklenti kodu, Figma'nın geri kalanından yalıtılmış bir **korumalı alanda** (**sandbox**) çalışır; eklentinin arayüzü ise ayrı bir `iframe` içindedir.
- **Microsoft Office eklentileri** (Office Add-ins, Office.js) ve **Excel'de JavaScript ile yazılan özel fonksiyonlar**.
- **Sunucu yazılımları**: Web sunucusu Nginx'in `njs` modülü, gelen istekleri işleme mantığını JavaScript'in bir alt kümesiyle yazmayı sağlar.

## Büyük karşılaştırma tablosu

Aşağıdaki tablo, yaygın ortamları yan yana koyar. "Küresel nesne" sütunu bir sonraki bölümde anlatılıyor.

| Ortam | Motor | Küresel nesne | Modül sistemi | Tipik API'ler | Tipik kullanım |
| --- | --- | --- | --- | --- | --- |
| Tarayıcı, ana iş parçacığı | V8, SpiderMonkey, JSC | `window` | ES Modules (`type="module"`) ve klasik betikler | DOM, `fetch`, Storage, Canvas | Web arayüzleri |
| Web Worker | Tarayıcının motoru | `self` | ES Modules, `importScripts` | `fetch`, `postMessage`, IndexedDB; DOM yok | Ağır hesaplama |
| Service Worker | Tarayıcının motoru | `self` | ES Modules (desteği tarayıcıya göre değişir), `importScripts` | Cache API, Push, `fetch` olayı | Çevrimdışı çalışma, PWA |
| Node.js | V8 | `global` | CommonJS ve ES Modules | `fs`, `http`, `net`, `process`, `Buffer` | Sunucu, komut satırı araçları |
| Deno | V8 | `globalThis` | ES Modules (npm paketleri için CommonJS uyumluluğu) | Web API'leri, `Deno.*`, Node.js uyumluluk katmanı | Sunucu, betikler, edge |
| Bun | JavaScriptCore | `globalThis` (`global` da var) | ES Modules ve CommonJS | `Bun.*`, Node.js API'leri, Web API'leri | Sunucu, araçlar, test |
| Cloudflare Workers | V8 (isolate) | `globalThis` | ES Modules | `fetch`, `Request`/`Response`, KV, Durable Objects | Edge API'leri |
| React Native | Hermes (varsayılan) | `global` | Paketleyici (Metro) üzerinden ES Modules | Yerel bileşenler, `fetch` | Mobil uygulama |
| Electron | V8 (Chromium ve Node.js) | Ana süreçte `global`, pencerede `window` | CommonJS ve ES Modules | Node.js, Web ve Electron API'leri | Masaüstü uygulama |
| Gömülü (XS, Espruino…) | XS, Espruino, JerryScript… | Motora göre değişir | Motora göre değişir | Pin, I²C, SPI, Wi-Fi | IoT cihazları |

## Küresel nesne ve `globalThis`

Bir değişkeni hiçbir fonksiyonun ya da bloğun içine koymadan, dosyanın en dış düzeyinde tanımladığınızda, o değişken programın her yerinden erişilebilir. Böyle değişkenlere **küresel değişken** (**global variable**) denir. Her ortamda, küresel değerlerin bağlı olduğu bir **küresel nesne** (**global object**) vardır. `setTimeout`, `console` ya da `fetch` gibi her yerden erişebildiğiniz adlar aslında bu nesnenin özellikleridir.

Uzun yıllar sorun şuydu: Bu nesnenin adı her ortamda farklıydı.

| Ortam | Küresel nesnenin adı |
| --- | --- |
| Tarayıcı, ana iş parçacığı | `window` (ayrıca `self` ve `frames`) |
| Web Worker, Service Worker | `self` |
| Node.js | `global` |
| Hepsi (ES2020 ve sonrası) | `globalThis` |

Her ortamda çalışması gereken bir kütüphane, ES2020 öncesinde küresel nesneyi bulmak için şöyle bir kod yazmak zorundaydı:

```js
// ES2020 öncesinde yaygın olan, kırılgan yöntem
var kuresel =
  typeof window !== 'undefined' ? window :  // window varsa onu al
  typeof self !== 'undefined' ? self :      // yoksa self varsa onu al
  typeof global !== 'undefined' ? global :  // yoksa global varsa onu al
  Function('return this')()                 // hiçbiri yoksa son çare
```

Buradaki `koşul ? a : b` yazımı "koşul doğruysa `a`, değilse `b`" demektir; zincir halinde yazıldığında adayları sırayla dener. Son satırdaki hile ise metinden kod üreterek küresel nesneyi bulur. Ama birçok site, güvenlik için metinden kod üretmeyi yasaklayan bir **İçerik Güvenliği Politikası** (**Content Security Policy**, CSP) kullanır; o sitelerde bu satır hata verir. Kısacası yöntem hem uzun hem de her yerde çalışmıyordu.

ES2020 ile gelen `globalThis`, bu sorunu bitirdi. Hangi ortamda olursanız olun, küresel nesne her zaman bu adla erişilebilir:

```js
globalThis.uygulamaAdi = 'StackNotes'  // küresel nesneye bir özellik ekle
console.log(globalThis.uygulamaAdi)    // → 'StackNotes' (her ortamda)

// Tarayıcıda:
globalThis === window // → true
// Node.js'te:
globalThis === global // → true
```

::: warning Küresel nesneyi kirletmeyin
`globalThis`'e bir değer eklemek, programdaki bütün kodun paylaştığı tek bir alanı değiştirmek demektir. İki ayrı kütüphane aynı adı kullanırsa biri ötekinin değerini ezer ve izi sürülmesi çok zor hatalar ortaya çıkar. Kodun farklı parçaları arasında değer paylaşmak için modülleri (`export` / `import`) kullanın. `globalThis`'i yalnızca gerçekten küresel olması gereken durumlar için kullanın; örneğin eski bir ortamda eksik bir özelliği ekleyen bir **polyfill** yazarken.
:::

## Ortam tespiti

Bazen kodunuzun hangi ortamda çalıştığını bilmeniz gerekir. Örneğin hem tarayıcıda hem Node.js'te kullanılacak bir kütüphane yazıyorsunuzdur. Bunun için yalnızca o ortamda bulunan bir küresel değerin var olup olmadığına bakılır:

```js
function ortamiBul() {
  if (typeof Deno !== 'undefined') return 'deno'
  if (typeof Bun !== 'undefined') return 'bun'
  if (typeof process !== 'undefined' && process.versions?.node) return 'node'
  if (typeof window !== 'undefined' && typeof document !== 'undefined') return 'tarayıcı'
  if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) return 'worker'
  return 'bilinmiyor'
}

console.log(ortamiBul()) // Node.js'te → 'node'
```

Fonksiyon, ortamları sırayla dener ve ilk uyan ortamın adını döndürür. Kodun iki ayrıntısı önemlidir:

- **Neden `typeof`?** Tanımlanmamış bir değişkeni doğrudan kullanmak hata verir. Node.js'te `window` yazarsanız `ReferenceError: window is not defined` hatası alırsınız ve kod durur. `typeof` operatörü ise tanımlanmamış bir ad için hata fırlatmaz, yalnızca `'undefined'` metnini döndürür. Bu yüzden bu tür kontroller her ortamda güvenle çalışır.
- **Neden bu sıra?** Deno ve Bun, Node.js için yazılmış paketlerle uyumlu olabilmek için kendilerinde de bir `process` nesnesi bulundurur. Önce `process`'e baksaydık Deno'yu ve Bun'ı da Node.js sanardık. Bu yüzden önce yalnızca onlarda bulunan `Deno` ve `Bun` adlarına bakılır.

Bu yöntemin ne kadar kırılgan olduğunu bir örnek gösterir: Node.js 21'den beri Node.js'te de tarayıcıdaki gibi bir `navigator` nesnesi vardır. "`navigator` varsa tarayıcıdayım" diye düşünen eski bir kod, Node.js'i tarayıcı sanar.

::: tip Akılda tutun: ortamı değil, özelliği tespit edin
Çoğu durumda doğru soru "Hangi ortamdayım?" değil, "İhtiyacım olan özellik burada var mı?" sorusudur. Buna **özellik tespiti** (**feature detection**) denir:

```js
if ('fetch' in globalThis) {
  // fetch bu ortamda var: kullanabilirim
}

if (typeof structuredClone === 'function') {
  const kopya = structuredClone({ a: 1, b: [2, 3] }) // nesnenin derin bir kopyası
}
```

Özellik tespiti, yeni ortamlar çıktıkça bozulmaz. Ortam adına göre yazılmış kodu ise her yeni ortamda yeniden elden geçirmek gerekir.
:::

## Ortak API çabası: WinterCG ve WinterTC

Sunucu ve edge ortamları çoğaldıkça bir sorun büyüdü: Her ortam aynı işi farklı API'lerle yapıyordu. Node.js için yazılmış bir kod Cloudflare Workers'ta, Deno için yazılmış bir kod Bun'da çalışmayabiliyordu. Aynı kodun bütün bu ortamlarda çalışabilmesi için 2022'de Cloudflare, Deno, Vercel, Shopify ve Node.js katkıcılarının katıldığı **WinterCG** (**Web-interoperable Runtimes Community Group**) kuruldu. Grup, Aralık 2024'te Ecma International'a taşınarak **TC55 (WinterTC)** adlı bir teknik komiteye dönüştü. Ecma International, ECMAScript standardını da yayımlayan kuruluştur.

WinterTC'nin temel çıktısı **Minimum Common Web API** adlı listedir. Bu liste, tarayıcıda zaten bulunan web API'lerinden hangilerinin sunucu tarafındaki ortamlarda da bulunması gerektiğini belirler. Listede `fetch`, `Request`, `Response`, `Headers`, `URL`, `URLSearchParams`, `AbortController`, `TextEncoder` / `TextDecoder`, `ReadableStream` ve diğer Streams API'leri, `Blob`, `crypto.getRandomValues` ve `crypto.subtle`, `structuredClone`, `setTimeout`, `queueMicrotask`, `atob` / `btoa` gibi API'ler yer alır.

Bu çabanın sonucu olarak, örneğin `fetch` ile yazılmış bir ağ isteği bugün tarayıcıda, Node.js 18 ve sonrasında (Node.js 21'den beri kararlı), Deno'da, Bun'da ve Cloudflare Workers'ta aynı biçimde çalışır:

```js
// Tarayıcı, Node.js 18+, Deno, Bun ve Workers'ta aynı biçimde çalışır
const yanit = await fetch('https://api.github.com/repos/nodejs/node') // isteği gönder, yanıtı bekle
const veri = await yanit.json()                                       // yanıtı JSON olarak çözümle
console.log(veri.stargazers_count)                                    // deponun yıldız sayısı
```

`await` sözcüğü "bu işin bitmesini bekle, sonra devam et" demektir; ilerleyen bölümlerde ayrıntılı anlatılacak. Bu örnekte olduğu gibi bir fonksiyonun dışında kullanılabilmesi için kodun bir ES modülü olarak (örneğin `.mjs` uzantılı bir dosyada) çalıştırılması gerekir.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Çalışma ortamı | Execution environment | JavaScript kodunu çalıştıran motor, host API'leri ve olay döngüsünün bütünü. |
| Çalışma zamanı | Runtime | Motoru, host API'lerini ve olay döngüsünü bir araya getiren yazılım: Node.js, Deno, Bun. |
| JavaScript motoru | JavaScript engine | JavaScript kodunu okuyup çalıştıran program: V8, SpiderMonkey, JavaScriptCore. |
| API | Application Programming Interface | Bir programın başka kodların kullanması için sunduğu hazır fonksiyon ve nesneler. |
| Host API'leri | Host APIs | Ortamın sağladığı, ECMAScript'te tanımlı olmayan yetenekler: DOM, `fs`, `fetch`. |
| Olay döngüsü | Event loop | Biten işlerin sonuçlarını sırayla koda geri veren mekanizma. |
| Render motoru | Rendering engine | HTML ve CSS'i işleyip sayfayı çizen tarayıcı bileşeni: Blink, Gecko, WebKit. |
| İş parçacığı | Thread | Bir programın içinde komutları sırayla yürüten çalışma hattı. |
| Ana iş parçacığı | Main thread | Tarayıcıda sayfanın JavaScript'inin, stil hesabının ve çizimin yapıldığı iş parçacığı. |
| Köken | Origin | Bir sitenin protokol, alan adı ve port üçlüsüyle belirlenen kimliği. |
| Web Worker | Web Worker | Ayrı bir iş parçacığında çalışan, DOM'a erişemeyen tarayıcı ortamı. |
| Service Worker | Service Worker | Ağ isteklerini yakalayabilen, çevrimdışı çalışmayı sağlayan arka plan worker'ı. |
| Modül sistemi | Module system | Bir dosyanın başka bir dosyadaki kodu nasıl kullanacağını belirleyen düzen: ES Modules, CommonJS. |
| Sunucusuz | Serverless | Sunucuyu sağlayıcının yönettiği, kodun istek geldikçe çalıştırıldığı model. |
| Uç bilişim | Edge computing | Kodun kullanıcıya en yakın veri merkezinde çalıştırılması. |
| Gecikme | Latency | Bir isteğin gidip yanıtının gelmesi için geçen süre. |
| Isolate | Isolate | V8 içinde kendi belleği ve küresel nesnesi olan yalıtılmış çalışma alanı. |
| Soğuk başlangıç | Cold start | Serverless bir fonksiyonun ilk istekte ortamı hazırlamak için harcadığı ek süre. |
| WebView | WebView | Bir uygulamanın içine gömülmüş, adres çubuğu olmayan tarayıcı bileşeni. |
| Önceden derleme | Ahead-of-time (AOT) compilation | Kodun çalıştırılmadan önce, derleme aşamasında bytecode'a ya da makine koduna çevrilmesi. |
| Mikrodenetleyici | Microcontroller | İşlemcisi, belleği ve giriş-çıkış pinleri tek çipte bulunan küçük, düşük güçlü bilgisayar. |
| Gömülebilir motor | Embeddable engine | Başka bir uygulamanın ya da cihazın içine yerleştirilebilen küçük JavaScript motoru. |
| Betik dili | Scripting language | Var olan bir uygulamayı küçük kod parçalarıyla genişletmek ya da otomatikleştirmek için kullanılan dil. |
| Korumalı alan | Sandbox | Kodun erişebileceği kaynakların sınırlandırıldığı yalıtılmış ortam. |
| Küresel nesne | Global object | Küresel değerlerin bağlı olduğu nesne: `window`, `self`, `global`, `globalThis`. |
| İçerik Güvenliği Politikası | Content Security Policy (CSP) | Bir sitenin hangi kodların çalışabileceğini sınırlayan güvenlik kuralları. |
| Özellik tespiti | Feature detection | Bir API'nin varlığını, ortamın adına bakmadan doğrudan kontrol etme. |

## Özet

::: tip Özet
- Çalışma ortamı = JavaScript motoru + host API'leri + olay döngüsü. Dil her yerde aynıdır; yetenekler ortama göre değişir.
- Tarayıcılar: Chrome, Edge ve Opera (Blink + V8), Firefox (Gecko + SpiderMonkey), Safari (WebKit + JavaScriptCore). Bir sekmede ana iş parçacığının yanında Web Worker, Service Worker ve worklet ortamları da bulunabilir.
- Sunucuda Node.js (V8 + libuv), Deno (V8 + Rust/Tokio) ve Bun (JavaScriptCore + Zig) kullanılır. Edge'de Cloudflare Workers gibi V8 isolate tabanlı ortamlar öne çıkar; bu ortamlar Node.js değildir.
- Mobilde React Native (Hermes) ve WebView tabanlı Ionic/Capacitor; masaüstünde Electron (Chromium + Node.js) ve Tauri (işletim sisteminin WebView'u + Rust); gömülü sistemlerde XS, Espruino, JerryScript ve QuickJS gibi küçük motorlar kullanılır.
- `globalThis` (ES2020) her ortamda küresel nesneyi verir.
- Ortam tespitinde `typeof` kullanılır, çünkü tanımsız bir ad için hata fırlatmaz. Yine de ortamın adına göre değil, özellik tespitiyle kod yazmak daha sağlamdır.
- WinterTC (Ecma TC55), sunucu ve edge ortamlarının ortak web API'lerini standartlaştırır; bu yüzden `fetch` gibi API'ler bugün hemen her ortamda aynı çalışır.
:::

## Kaynaklar

- [MDN: globalThis](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/globalThis)
- [MDN: Web Workers API](https://developer.mozilla.org/docs/Web/API/Web_Workers_API)
- [MDN: Service Worker API](https://developer.mozilla.org/docs/Web/API/Service_Worker_API)
- [Node.js belgeleri](https://nodejs.org/docs/latest/api/)
- [Deno belgeleri](https://docs.deno.com/)
- [Bun belgeleri](https://bun.sh/docs)
- [Cloudflare Workers: How Workers works](https://developers.cloudflare.com/workers/reference/how-workers-works/)
- [Electron: Process Model](https://www.electronjs.org/docs/latest/tutorial/process-model)
- [Hermes](https://hermesengine.dev/)
- [WinterTC (Ecma TC55)](https://wintertc.org/)
