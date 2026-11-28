---
title: Browser JavaScript
description: Tarayıcıdaki JavaScript; ECMAScript çekirdeği ve Web API'leri, DOM, BOM, CSSOM, API kategorileri, standart kuruluşları, küresel nesne, sayfaya ekleme yolları, DevTools ve güvenlik modeli.
---

# Browser JavaScript

**Browser JavaScript** (tarayıcı JavaScript'i), tarayıcının içinde çalışan JavaScript'tir. Tek bir formülle özetlenebilir: **ECMAScript çekirdeği + Web API'leri**. Dilin kendisi, yani değişkenler, fonksiyonlar, sayılar, listeler (`Array`) her ortamda aynıdır. Sayfaya erişmeyi sağlayan `document`, pencereyi temsil eden `window`, ağdan veri getiren `fetch`, veri saklayan `localStorage` ve zamanlayıcı kuran `setTimeout` gibi araçları ise dil değil, tarayıcı sağlar.

::: info Bu konuda
- Browser JavaScript = ECMAScript + Web API'leri formülü; hangi aracın hangi standarttan geldiği
- DOM'a ilk bakış: sayfanın JavaScript'teki karşılığı
- BOM: `window`, `navigator`, `location`, `history`, `screen`
- CSSOM: stillere JavaScript'ten erişim
- Web API'lerinin kategorilere ayrılmış listesi
- Bu API'leri kimin standartlaştırdığı: WHATWG, W3C ve diğerleri
- Küresel nesne: `window`, `self` ve `globalThis`
- JavaScript'i sayfaya eklemenin yolları (özet)
- Geliştirici araçları (DevTools) ve tarayıcının güvenlik modeli
:::

## Formül: ECMAScript + Web API'leri

[JavaScript nedir?](./what-is-javascript) konusunda iki kavramı ayırmıştık:

- **Dilin çekirdeği**: ECMAScript standardının tanımladığı kurallar ve yerleşik nesneler. Değişken tanımlamak, toplama yapmak, bir listeyi sıralamak, metinle (**string**) çalışmak bu çekirdeğin işidir.
- **Host ortamı** (**host environment**): JavaScript'i çalıştıran ve ona dış dünyaya erişim veren program. Tarayıcı bir host ortamıdır, Node.js de öyle.

Bunu bir aşçı ve mutfak gibi düşünebilirsiniz. Aşçının bildikleri (doğrama, pişirme, tat verme) hangi mutfakta çalışırsa çalışsın aynıdır; bu, dilin çekirdeğidir. Ama elindeki aletler mutfağa göre değişir: bir mutfakta fırın, ötekinde ızgara vardır. Tarayıcı mutfağının aletleri sayfa, pencere, ağ ve depolamayla ilgilidir. Bu aletlerin her birine **Web API'si** denir. API (**Application Programming Interface**, programlama arayüzü), bir yazılımın başka kodlara sunduğu hazır komutlar ve nesneler topluluğudur.

<BrowserJsDiagram />

"Client-side JavaScript" ile "browser JavaScript" çoğu zaman aynı anlamda kullanılır, ama vurguladıkları şey farklıdır:

- **Client-side JavaScript**, kodun **nerede** çalıştığını anlatır: sunucuda değil, kullanıcının cihazında. Bu, telefonda çalışan bir React Native uygulamasını ya da bir masaüstü uygulamasını da kapsayabilir. Ayrıntılar: [Client-Side JavaScript](./client-side-javascript).
- **Browser JavaScript**, kodun **hangi host ortamında** çalıştığını ve **hangi API'lere** erişebildiğini anlatır: tarayıcı ve onun Web API'leri.

### Bir özellik nereden geliyor?

Bir özelliğin dilden mi, tarayıcıdan mı geldiğini bilmek, kodunuzun başka bir ortamda (örneğin Node.js'te) çalışıp çalışmayacağını önceden kestirmenizi sağlar. Aşağıdaki tabloda sık kullanılan araçların hangi standartta tanımlandığı ve Node.js 24'te bulunup bulunmadığı görülüyor. Tabloyu ezberlemeniz gerekmiyor; mantığını görmeniz yeterli:

| Kullandığınız şey | Tanımlandığı standart | Kuruluş | Node.js'te var mı? |
| --- | --- | --- | --- |
| `Array.prototype.map`, `Promise`, `class`, `JSON` | ECMA-262 (ECMAScript) | Ecma TC39 | Evet (dilin parçası) |
| `Intl.DateTimeFormat`, `Intl.NumberFormat` | ECMA-402 (Internationalization API) | Ecma TC39 | Evet |
| `document.querySelector`, `Element`, `addEventListener` | DOM Standard | WHATWG | Hayır (`EventTarget` var, DOM yok) |
| `window`, `location`, `history` | HTML Standard | WHATWG | Hayır |
| `setTimeout`, `structuredClone` | HTML Standard | WHATWG | Evet (Node.js kendisi sağlar) |
| `localStorage`, `sessionStorage` | HTML Standard | WHATWG | Node.js 24'te varsayılan olarak yok |
| `fetch`, `Request`, `Response`, `Headers` | Fetch Standard | WHATWG | Evet (Node.js 18'den beri küresel) |
| `URL`, `URLSearchParams` | URL Standard | WHATWG | Evet |
| `console.log`, `console.table` | Console Standard | WHATWG | Evet |
| `ReadableStream`, `WritableStream` | Streams Standard | WHATWG | Evet |
| `TextEncoder`, `TextDecoder` | Encoding Standard | WHATWG | Evet |
| `crypto.subtle` | Web Cryptography API | W3C | Evet |
| `WebAssembly.instantiate` | WebAssembly JavaScript Interface | W3C | Evet |
| `getComputedStyle`, `matchMedia`, `scrollTo` | CSSOM / CSSOM View | W3C (CSS çalışma grubu) | Hayır |

Tabloda ilginç bir şey var: `fetch`, `URL` ve `console` gibi bazı Web API'leri o kadar kullanışlıdır ki Node.js onları da sunar. Yani "Web API'si" demek "yalnızca tarayıcıda var" demek değildir; "tarayıcı için tanımlanmış, dilin parçası olmayan" demektir.

Farkı kendiniz deneyebilirsiniz. Aynı satır tarayıcı konsolunda `'object'`, Node.js'te `'undefined'` sonucunu verir:

```sh
node -e "console.log(typeof document)"
# → undefined   (Node.js'te document diye bir şey yok)
```

::: tip Intl bir Web API'si değildir
Tarih, sayı ve para birimi biçimlendirme, sıralama gibi işleri yapan `Intl`, ECMAScript'in kardeş standardı **ECMA-402**'de tanımlıdır. Bu yüzden tarayıcıda da Node.js'te de aynı sonucu verir:

```js
new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(1234.5)
// → '₺1.234,50'
```

Bu satır, `1234.5` sayısını Türkiye'nin (`tr-TR`) biçimlendirme kurallarına göre Türk lirası olarak yazar: binlik ayırıcı nokta, ondalık ayırıcı virgül olur.
:::

::: tip Akılda tutun
Dilin kendisi her yerde aynıdır; değişen, ortamın verdiği aletlerdir. `document` gibi bir araç çalışmıyorsa önce "bu araç dilden mi, ortamdan mı geliyor?" diye sorun.
:::

## DOM: sayfanın JavaScript'teki karşılığı

**Belge Nesne Modeli** (**Document Object Model**, DOM), tarayıcının HTML belgesinden kurduğu ve JavaScript'e sunduğu **düğüm ağacıdır** (**node tree**). Sayfadaki her öğe, her metin parçası, hatta her HTML yorumu bu ağaçta bir **düğümdür** (**node**). Ağacın kökü `document` nesnesidir. `document.documentElement` en üstteki `html` öğesini, `document.head` ve `document.body` da adlarındaki öğeleri verir.

JavaScript sayfayı değiştirmek istediğinde HTML dosyasını değil, bu ağacı değiştirir. Ağaç değişince tarayıcı ekranı da günceller. DOM ile yapılan işler üç başlıkta toplanır: öğeyi **bulmak**, öğeyi **değiştirmek** ve öğede olan **olaylara tepki vermek**. Aşağıdaki küçük örnek üçünü birden gösteriyor. Sayfada bir başlık ve bir düğme olduğunu varsayalım:

```html
<h1>Merhaba</h1>
<button id="degistir">Başlığı değiştir</button>
```

```js
const baslik = document.querySelector('h1')       // 1. Bul: sayfadaki ilk <h1> öğesi
const dugme = document.querySelector('#degistir') //    ve id'si "degistir" olan düğme

dugme.addEventListener('click', () => {           // 3. Tepki ver: düğmeye tıklanınca
  baslik.textContent = 'Merhaba, DOM!'            // 2. Değiştir: başlığın metnini yenile
  baslik.classList.add('vurgulu')                 //    ve ona "vurgulu" CSS sınıfını ekle
})
```

İlk iki satır öğeleri bulur ve `baslik` ile `dugme` adlarıyla saklar. `querySelector`, CSS'ten tanıdığınız seçicileri kullanır: `h1` "ilk `<h1>` öğesi", `#degistir` "id'si degistir olan öğe" demektir. Üçüncü satır, düğmeye bir **olay dinleyicisi** (**event listener**) bağlar: "tıklama olduğunda şu fonksiyonu çalıştır". Kullanıcı tıklayınca tarayıcı fonksiyonu çağırır; başlığın metni değişir ve yeni bir CSS sınıfı eklenir.

**Olay** (**event**), tarayıcıda olan bir şeyin bildirimidir: tıklama, tuşa basma, sayfanın kaydırılması, bir dosyanın yüklenmesi, ağdan yanıt gelmesi. Bir olay gerçekleşince tarayıcı onu ağaçta bir yol boyunca dolaştırır: önce en tepeden hedefe doğru iner (**yakalama**, **capturing**), sonra hedefe ulaşır, sonra hedeften yukarı çıkar (**kabarcıklanma**, **bubbling**). Bu yüzden bir düğmeye tıklandığında, düğmenin içinde bulunduğu kutu da bu tıklamayı duyabilir.

DOM'un ayrıntıları, yani düğüm türleri, ağaçta gezinme, öğe oluşturma ve silme, öznitelikler, olay akışı ve formlar [JavaScript ve HTML ilişkisi](./javascript-and-html) konusunda adım adım anlatılır.

## BOM: tarayıcının kendisi

**Tarayıcı Nesne Modeli** (**Browser Object Model**, BOM), belgenin dışında kalan şeylerle ilgili nesnelerin genel adıdır: tarayıcı penceresi, adres çubuğu, geri ve ileri düğmeleri, ekran ve tarayıcının kendisi hakkındaki bilgiler. DOM sayfanın *içini*, BOM ise sayfanın *çevresini* temsil eder.

| Nesne | Neyi temsil eder? | Örnek özellikler ve metotlar |
| --- | --- | --- |
| `window` | Tarayıcı penceresi; aynı zamanda küresel nesne | `innerWidth`, `innerHeight`, `scrollY`, `scrollTo()`, `open()`, `alert()`, `confirm()`, `prompt()` |
| `navigator` | Tarayıcı ve cihaz hakkında bilgi; cihaz API'lerinin girişi | `language`, `onLine`, `userAgent`, `clipboard`, `geolocation`, `serviceWorker`, `share()` |
| `location` | Sayfanın adresi | `href`, `origin`, `pathname`, `search`, `hash`, `assign()`, `replace()`, `reload()` |
| `history` | Sekmenin ziyaret geçmişi | `back()`, `forward()`, `go(-2)`, `pushState()`, `replaceState()`, `state` |
| `screen` | Fiziksel ekran | `width`, `height`, `availWidth`, `colorDepth`, `orientation` |

Tablodaki "özellik" (**property**), bir nesnenin taşıdığı bilgidir (`location.pathname` gibi). "Metot" (**method**) ise nesnenin yapabildiği iştir ve parantezle çağrılır (`history.back()` gibi).

Aşağıdaki satırları bu sayfadayken konsola yazdığınızı düşünelim. Adres çubuğunda `.../browser-javascript?sayfa=2` yazdığını varsayıyoruz:

```js
console.log(location.pathname)        // → '/javascript/01-introduction/browser-javascript'
console.log(navigator.language)       // → 'tr-TR' (tarayıcınızın dil ayarı)
console.log(innerWidth, innerHeight)  // Pencerenin görünür alanının boyutu (piksel)

const parametreler = new URLSearchParams(location.search) // Adresteki ?sayfa=2 kısmını çözümle
console.log(parametreler.get('sayfa'))                    // → '2'

if (navigator.onLine === false) {     // Tarayıcı internet bağlantısı olmadığını söylüyorsa
  console.warn('Çevrimdışısınız')     // konsola sarı bir uyarı yaz
}
```

`location.pathname`, adresin alan adından sonraki yol kısmını verir. `location.search` ise soru işaretinden başlayan kısmı (`?sayfa=2`) verir; `URLSearchParams` bu metni parçalarına ayırır ve `get('sayfa')` ile `sayfa` adlı değeri okursunuz. `innerWidth` gibi bazı özellikleri başına `window.` yazmadan kullanabilirsiniz, çünkü `window` küresel nesnedir; bunu aşağıda "Küresel nesne" başlığında açıklayacağız.

::: info BOM tek bir standart değildir
"BOM" adı, DOM gibi tek bir belgede tanımlanmış resmi bir standardın adı değildir. 1990'larda tarayıcıların kendi aralarında oluşturduğu fiili (**de facto**) bir kümeyi anlatır. Bugün bu nesnelerin büyük kısmı HTML Standard'da (`window`, `location`, `history`, `navigator`), bir kısmı da CSSOM View Module'de (`screen`, `innerWidth`, `scrollTo`) tanımlıdır.
:::

::: warning alert, confirm ve prompt sayfayı dondurur
Bu üç fonksiyon tarayıcının kendi iletişim kutusunu açar ve kullanıcı yanıt verene kadar sayfadaki bütün JavaScript'i durdurur. Görünümleri de değiştirilemez. Hata ayıklarken hızlı bir deneme dışında kullanmayın; sayfa içi bir iletişim kutusu tercih edin (örneğin `<dialog>` öğesi).
:::

## CSSOM: stillere JavaScript'ten erişim

**CSS Nesne Modeli** (**CSS Object Model**, CSSOM), DOM'un stil tarafındaki karşılığıdır. Tarayıcı CSS dosyalarını da okuyup nesnelere çevirir; JavaScript bu nesneler sayesinde bir öğenin son halini, yani tarayıcının ona uyguladığı stili okuyabilir, yeni stil kuralları ekleyebilir ve öğelerin ekrandaki boyutunu ve konumunu ölçebilir.

```js
// 1. Bir öğenin hesaplanmış (tarayıcının uyguladığı son) stilini okumak
const stil = getComputedStyle(document.body)
console.log(stil.fontSize)            // → '16px'

// 2. Sayfanın ilk stil dosyasına yeni bir kural eklemek
const sayfa = document.styleSheets[0]
sayfa.insertRule('.vurgu { outline: 2px solid gold; }', sayfa.cssRules.length)

// 3. JavaScript'te sıfırdan bir stil sayfası oluşturup belgeye eklemek
const tema = new CSSStyleSheet()
tema.replaceSync(':root { --vurgu: gold; }')
document.adoptedStyleSheets = [...document.adoptedStyleSheets, tema]

// 4. Ölçmek ve sormak (CSSOM View)
const kutu = document.querySelector('.kart').getBoundingClientRect()
console.log(kutu.top, kutu.width)     // Kartın ekrandaki üst konumu ve genişliği (piksel)
const koyuTema = matchMedia('(prefers-color-scheme: dark)').matches // Kullanıcı koyu tema mı seçmiş?
```

Birinci bölümdeki `getComputedStyle`, CSS dosyalarından, tarayıcının varsayılanlarından ve öğenin kendi stilinden gelen bütün kuralların sonucunu verir. İkinci bölüm var olan bir stil dosyasının sonuna yeni bir kural ekler. Üçüncü bölümdeki **oluşturulabilir stil sayfası** (**constructable stylesheet**), hiçbir dosyaya bağlı olmadan JavaScript'te oluşturulan bir stil sayfasıdır. Dördüncü bölüm ise CSSOM View adlı ek standarttan gelir: `getBoundingClientRect` bir öğenin ekrandaki yerini ölçer, `matchMedia` da bir medya sorgusunun (örneğin "koyu tema tercih ediliyor mu?") şu an doğru olup olmadığını söyler.

Ayrıntılar: [JavaScript ve CSS ilişkisi](./javascript-and-css).

## Web API kategorileri

Tarayıcılar yüzlerce API sunar. Hepsini öğrenmeniz gerekmez; ne tür işler için hazır bir araç olduğunu bilmeniz yeterlidir. Aşağıdaki tablo bunları işlevlerine göre gruplar:

| Kategori | API'ler | Ne işe yarar? |
| --- | --- | --- |
| Belge | DOM, CSSOM, HTML öğe arayüzleri, `<template>`, Web Components | Sayfayı okumak, değiştirmek, kendi bileşenlerinizi tanımlamak |
| Ağ | `fetch`, `XMLHttpRequest`, WebSocket, Server-Sent Events (`EventSource`), WebRTC, Beacon (`navigator.sendBeacon`) | Sunucuyla ve başka kullanıcılarla veri alışverişi |
| Depolama | Çerezler, Web Storage (`localStorage`, `sessionStorage`), IndexedDB, Cache API, Storage API (`navigator.storage`), Origin Private File System | Veriyi kullanıcının cihazında saklamak |
| Grafik | Canvas 2D, WebGL, WebGPU, SVG DOM, `OffscreenCanvas` | 2B ve 3B çizim, oyun, veri görselleştirme, ekran kartıyla (GPU) hesaplama |
| Medya | `<video>` ve `<audio>` arayüzleri, Web Audio API, Media Capture (`navigator.mediaDevices.getUserMedia`), MediaRecorder, Media Source Extensions, WebCodecs | Ses ve görüntü oynatmak, işlemek, kaydetmek |
| Cihaz | Geolocation, Clipboard, Notifications, Vibration, Screen Wake Lock, Device Orientation, Web Share, Gamepad | Konum, pano, bildirim, titreşim gibi cihaz yetenekleri |
| Performans ve gözlemciler | `IntersectionObserver`, `ResizeObserver`, `MutationObserver`, `PerformanceObserver`, Performance API (`performance.now()`, `performance.mark()`) | Bir öğenin görünür olup olmadığını, boyut ve DOM değişikliklerini izlemek; süre ölçmek |
| Zamanlama | `setTimeout`, `setInterval`, `requestAnimationFrame`, `requestIdleCallback`, `queueMicrotask` | Bir işi ileri bir zamana ya da uygun bir ana bırakmak |
| Arka plan iş parçacıkları | Web Workers, Shared Workers, Service Workers, Worklets (Audio, Paint) | Sayfayı dondurmadan ağır iş yapmak; çevrimdışı çalışma, anlık bildirim (push) |
| Güvenlik ve kimlik | Web Crypto (`crypto.subtle`, `crypto.randomUUID()`), Credential Management, WebAuthn (passkey) | Şifreleme, rastgele değer üretme, parolasız giriş |
| Yardımcılar | URL, Encoding (`TextEncoder`), Streams, `structuredClone`, `BroadcastChannel`, `AbortController` | Adres çözümleme, metin kodlama, akış, kopyalama, sekmeler arası mesaj, iptal |

Tablodaki "iş parçacığı" (**thread**), bir programın içinde kendi başına ilerleyen bir iş hattıdır. Sayfanızın JavaScript'i normalde tek bir iş hattında, **ana iş parçacığında** (**main thread**) çalışır; tıklamalara tepki vermek ve ekranı güncellemek de bu hattın işidir. Bu yüzden uzun süren bir hesap sayfayı dondurur. Worker'lar ağır işi ayrı bir hatta taşımanın yoludur. Ayrıntılar: [Browser Runtime](./browser-runtime).

Aşağıda birkaç API'nin nasıl kullanıldığını görüyorsunuz. Hepsinde ortak bir kalıp var: bir nesne oluşturulur ya da bir metot çağrılır ve sonuç hazır olduğunda çalışacak bir fonksiyon verilir.

**1. Görsel ekrana gelince yüklemek (`IntersectionObserver`).** Uzun bir sayfadaki bütün görselleri en başta indirmek yerine, her görseli kullanıcı ona yaklaştığında indirmek sayfayı hızlandırır. Buna **tembel yükleme** (**lazy loading**) denir. HTML'de görselin gerçek adresi `src` yerine `data-src` özniteliğine yazılır: `<img data-src="kedi.jpg" alt="Kedi">`.

```js
const gozlemci = new IntersectionObserver((girdiler) => {   // Görünürlük değişince bu fonksiyon çalışır
  for (const girdi of girdiler) {                            // Değişen her görsel için:
    if (girdi.isIntersecting) {                              //   ekrana girdiyse
      girdi.target.src = girdi.target.dataset.src            //   gerçek adresi src'ye yaz (indirme başlar)
      gozlemci.unobserve(girdi.target)                       //   ve bu görseli izlemeyi bırak
    }
  }
})
document.querySelectorAll('img[data-src]').forEach((img) => gozlemci.observe(img)) // Bütün görselleri izle
```

Bugün basit durumlarda aynı işi HTML'deki `loading="lazy"` özniteliği tek başına yapar; `IntersectionObserver` ise "öğe göründüğünde herhangi bir şey yap" demenin genel yoludur.

**2. Çizim yapmak (Canvas 2D).** `<canvas>` öğesi boş bir tuvaldir; JavaScript onun üzerine piksel piksel çizer.

```js
const ctx = document.querySelector('canvas').getContext('2d') // Tuvalin 2B çizim aracını al
ctx.fillStyle = 'goldenrod'                                    // Dolgu rengini seç
ctx.fillRect(20, 20, 120, 60)                                  // (20, 20) noktasından 120×60'lık bir dikdörtgen çiz
```

**3. Ağır işi ayrı bir iş parçacığına vermek (Web Worker).** `isci.js` adlı ayrı bir dosya, ana iş parçacığından bağımsız çalışır. İki taraf birbirine mesaj göndererek konuşur.

```js
const isci = new Worker(new URL('./isci.js', import.meta.url), { type: 'module' }) // İşçiyi başlat
isci.postMessage({ sayilar: [3, 1, 2] })                                           // Ona iş gönder
isci.addEventListener('message', (olay) => console.log('Sonuç:', olay.data))       // Cevabını dinle
```

**4. Panoya kopyalamak (Clipboard).** Kullanıcının izni olmadan panosuna bir şey yazılmasın diye bu API yalnızca bir kullanıcı etkileşiminin (burada tıklamanın) ardından çalışır.

```js
document.querySelector('#kopyala').addEventListener('click', async () => {
  await navigator.clipboard.writeText('Kopyalanan metin') // Tıklanınca metni panoya yaz
})
```

**5. Konum almak (Geolocation).** Tarayıcı önce kullanıcıya izin sorar. Bu yüzden iki fonksiyon verilir: biri izin verilip konum bulunursa, öteki bir sorun çıkarsa çalışır.

```js
navigator.geolocation.getCurrentPosition(
  (konum) => console.log(konum.coords.latitude, konum.coords.longitude), // Başarılı: enlem ve boylam
  (hata) => console.warn('Konum alınamadı:', hata.message)               // Başarısız: izin yok ya da bulunamadı
)
```

::: warning Güvenli bağlam ve kullanıcı izni
Güçlü API'lerin çoğu (Service Workers, Geolocation, Clipboard, `crypto.subtle`, kamera ve mikrofon, bildirimler) yalnızca **güvenli bağlamda** (**secure context**) çalışır: HTTPS ile sunulan sayfalarda ya da kendi bilgisayarınızda (`localhost`). Konum, kamera, mikrofon ve bildirim gibi yetenekler ayrıca kullanıcının açık iznini ister; kullanıcı reddederse API hata verir. Sayfanın güvenli bağlamda olup olmadığını `window.isSecureContext` ile öğrenebilirsiniz.
:::

::: warning Her API her tarayıcıda yoktur
Web API'leri tarayıcılara farklı zamanlarda gelir; bazıları bir tarayıcıda hiç bulunmaz. Örneğin Safari, telefonu titreştiren Vibration API'yi desteklemez. Bir API'yi kullanmadan önce var olup olmadığını kontrol edin; bu yönteme **özellik algılama** (**feature detection**) denir:

```js
if ('vibrate' in navigator) {  // navigator nesnesinde vibrate diye bir metot var mı?
  navigator.vibrate(200)       // Varsa telefonu 200 milisaniye titreştir
}
```

Hangi API'nin hangi tarayıcıda olduğunu MDN'deki uyumluluk tablolarından ve **Baseline** etiketlerinden izleyebilirsiniz. Ayrıntılar: [JavaScript sürümleri](./versions).
:::

## Bu API'leri kim standartlaştırır?

Farklı şirketlerin yaptığı tarayıcılarda aynı kodun çalışabilmesi için her API'nin ortak bir belgede, yani bir **standartta** tanımlanması gerekir. Tarayıcı API'leri tek bir kuruluşun işi değildir:

- **WHATWG** (**Web Hypertext Application Technology Working Group**): 2004'te Apple, Mozilla ve Opera'nın kurduğu, bugün tarayıcı üreticilerinin yönettiği gruptur. Standartlarını sürüm numarası vermeden sürekli günceller; bu tür standartlara **yaşayan standart** (**living standard**) denir. HTML, DOM, Fetch, URL, Console, Streams, Encoding, Storage, Notifications, Fullscreen ve XMLHttpRequest standartları WHATWG'dedir. 2019'da W3C ile yapılan anlaşmayla HTML ve DOM'un geçerli sürümü WHATWG'nin sürümü oldu.
- **W3C** (**World Wide Web Consortium**): Web'in mucidi Tim Berners-Lee'nin 1994'te kurduğu kuruluştur. CSS standartları, CSSOM, Web Cryptography, IndexedDB, Service Workers, Web Audio, WebRTC (IETF ile birlikte), WebGPU, Geolocation, Pointer Events ve WebAssembly gibi standartlar W3C çalışma gruplarındadır.
- **Khronos Group**: 3B grafik API'si WebGL'i tanımlar (OpenGL ES tabanlı).
- **IETF** (**Internet Engineering Task Force**): Ağ protokollerini, yani bilgisayarların ağ üzerinde nasıl konuşacağının kurallarını tanımlar: HTTP, TLS, WebSocket protokolü (RFC 6455).
- **Ecma International (TC39)**: Dilin kendisini (ECMA-262) ve `Intl` API'sini (ECMA-402) tanımlar. Ayrıntılar: [ECMAScript nedir?](./what-is-ecmascript).

Pratikte standart belgelerini okumak yerine en çok **MDN Web Docs**'a başvurulur. MDN her API'yi örneklerle anlatır ve her sayfada hangi tarayıcıların o API'yi desteklediğini gösteren bir tablo bulunur.

## Küresel nesne: window, self ve globalThis

Her JavaScript ortamında, kodun her yerinden erişilebilen özel bir nesne vardır: **küresel nesne** (**global object**). Tarayıcıda, sayfanın ana iş parçacığında bu nesne `window`'dur. `document`, `location`, `alert`, `setTimeout` gibi adları başına `window.` yazmadan kullanabilmenizin nedeni budur: hepsi aslında `window`'un özellikleridir (`window.document`, `window.alert`...).

Kendi tanımladığınız adların `window`'a eklenip eklenmeyeceği, onları nasıl tanımladığınıza bağlıdır. JavaScript'te değişken tanımlamanın üç yolu vardır: eski `var`, modern `let` ve `const`. Bunların farkı [Bildirim (Declaration)](../02-basic-syntax/declaration) konusunda anlatılır. Küresel nesneyle ilişkileri şöyledir:

```js
var eskiStil = 1           // var ile tanımlanan değişken
let yeniStil = 2           // let ile tanımlanan değişken
function selamla() {}      // fonksiyon bildirimi

console.log(window.eskiStil)        // → 1: var, window'un özelliği oldu
console.log(window.yeniStil)        // → undefined: let, window'a eklenmedi
console.log(typeof window.selamla)  // → 'function': fonksiyon bildirimi de eklendi

console.log(window.window === window) // → true: window kendisini de gösterir
```

Bu kod bir klasik betiğin en dış katmanında çalıştırıldığında, `var` ile tanımlanan değişken ve fonksiyon bildirimi `window`'un özelliği olur; `let`, `const` ve `class` ile tanımlananlar olmaz. `undefined`, "böyle bir değer yok" anlamına gelen özel bir değerdir.

Her ortamda küresel nesnenin adı farklıdır. Web Worker'larda `window` yoktur, küresel nesneye `self` ile ulaşılır. Node.js'te eskiden `global` kullanılırdı. Hangi ortamda olursanız olun aynı adı kullanabilmeniz için ES2020'de **`globalThis`** eklendi; her ortamda o ortamın küresel nesnesini verir:

```js
console.log(globalThis === window) // Tarayıcının ana iş parçacığında → true
// Bir Worker'da globalThis === self, Node.js'te globalThis === global olur
```

::: warning Küresel değişkenlerden kaçının
Bütün klasik betikler aynı küresel nesneyi paylaşır. İki farklı betik `var ayarlar` tanımlarsa ikincisi birincinin üzerine yazar ve hata mesajı bile görmezsiniz. Bir tuzak daha vardır: bir öğeye `id="ayarlar"` verdiğinizde tarayıcı `window.ayarlar` adıyla o öğeye erişim tanımlar (**named access on the Window object**). ES modülleri (`type="module"`) kendi kapsamlarına sahiptir; modülde tanımladığınız adlar küresel nesneye karışmaz.
:::

## JavaScript'i sayfaya ekleme yolları

JavaScript sayfaya `<script>` öğesiyle eklenir. Hangi yöntemi seçtiğiniz, kodun ne zaman indirilip ne zaman çalışacağını belirler. Kısaca:

```html
<!-- Sayfanın kendi kodu: HTML okunduktan sonra, sırayla çalışır -->
<script src="/js/app.js" defer></script>

<!-- Modül olarak yazılmış modern kod: defer gibi davranır, kendi kapsamı vardır -->
<script type="module" src="/js/main.js"></script>

<!-- Sayfadan bağımsız üçüncü taraf kodu: iner inmez, sıra gözetmeden çalışır -->
<script src="/js/analitik.js" async></script>
```

| Yöntem | Ne zaman kullanılır? |
| --- | --- |
| `<script src defer>` | Sayfanın kendi kodu için varsayılan tercih |
| `<script type="module">` | Modüllerle (`import` / `export`) yazılmış modern kod |
| `<script src async>` | Sayfadan bağımsız üçüncü taraf betikler (analitik, reklam) |
| Satır içi `<script>` | Çok küçük, sayfaya özel başlangıç kodu (sıkı bir CSP varsa izin için nonce ya da hash gerekir) |
| İçe aktarma haritası (`type="importmap"`) | Modüllerde kısa adlar (`'yardimci'`) kullanmak |
| `nomodule` | Modülleri tanımayan çok eski tarayıcılara yedek kod (bugün gereksiz) |
| JavaScript ile eklenen `<script>` ya da `import()` | Yalnızca ihtiyaç duyulduğunda yüklenecek özellikler |
| `onclick="…"`, `javascript:` adresleri | Kullanılmamalı |

Son satırdaki iki yöntem eskiden yaygındı ama bugün önerilmez:

```html
<!-- Satır içi olay özniteliği: önerilmez -->
<button onclick="kaydet()">Kaydet</button>

<!-- javascript: adresi: önerilmez -->
<a href="javascript:kaydet()">Kaydet</a>
```

`onclick="…"` gibi öznitelikler davranışı HTML'in içine karıştırır ve kodu küresel kapsamda çalıştırır; yani çağırdığınız fonksiyonun `window` üzerinde bulunması gerekir. Sitenin güvenlik ayarı (İçerik Güvenliği Politikası, CSP) satır içi kodu yasaklıyorsa hiç çalışmazlar. `javascript:` adresleri de aynı sorunları taşır; ayrıca bağlantıyı bağlantı olmaktan çıkarır ve ekran okuyucu kullananların işini zorlaştırır. Bunların yerine JavaScript dosyasında `addEventListener` kullanın; bir yere gitmeyen, yalnızca bir iş yapan şey için de bağlantı yerine `<button>` öğesi seçin.

Her yöntemin HTML'in okunmasını nasıl etkilediği, `defer` ile `async` farkı, modüllerin özellikleri, içe aktarma haritası ve dinamik yükleme [JavaScript ve HTML ilişkisi](./javascript-and-html) konusunda örneklerle anlatılır.

## Geliştirici araçları (DevTools)

Bütün büyük tarayıcılar yerleşik **geliştirici araçları** (**Developer Tools**, DevTools) sunar. Bu araçlarla sayfanın DOM ağacını görebilir, JavaScript çalıştırabilir, hataları bulabilir ve ağ trafiğini izleyebilirsiniz. Açmak için F12 tuşuna basın; Windows ve Linux'ta Ctrl + Shift + I, macOS'ta ⌥ + ⌘ + I da kullanılabilir. Aşağıdaki panel adları Chrome ve Edge'e göredir. Firefox'ta bazıları farklıdır: Elements yerine Inspector, Sources yerine Debugger, Application yerine Storage.

| Panel | Ne için kullanılır? |
| --- | --- |
| Elements | Canlı DOM ağacını ve öğelere uygulanan CSS kurallarını incelemek, anında değiştirmek |
| Console | Günlükleri ve hataları görmek; JavaScript yazıp hemen sonucunu görmek |
| Sources | Kaynak dosyaları görmek; kesme noktası (**breakpoint**) koyup kodu adım adım çalıştırmak |
| Network | Sayfanın yaptığı bütün istekleri, başlıkları, yanıtları ve sürelerini görmek; yavaş bir bağlantıyı taklit etmek (**throttling**) |
| Performance | Ana iş parçacığının zaman çizelgesini kaydetmek; uzun süren işleri ve çizim maliyetini bulmak |
| Memory | Belleğin anlık görüntüsünü (**heap snapshot**) alıp gereksiz yere bellekte kalan verileri (**memory leak**, bellek sızıntısı) bulmak |
| Application | Çerezleri, `localStorage`'ı, IndexedDB'yi, önbelleği, Service Worker'ları ve web uygulaması bildirim dosyasını (**manifest**) incelemek |
| Lighthouse | Performans, erişilebilirlik, arama motoru uyumu (SEO) ve iyi uygulamalar için otomatik denetim |

**Console** paneli, yazdığınız her satırı hemen çalıştırıp sonucunu gösterir. Bu tür "oku, çalıştır, yazdır, tekrarla" ortamına **REPL** (**Read–Eval–Print Loop**) denir. JavaScript denemek için en hızlı yerdir. Konsolun sık kullanılan olanakları:

```js
console.log('Bilgi', { id: 1 })  // Normal bir günlük satırı
console.warn('Uyarı')            // Sarı uyarı satırı
console.error('Hata')            // Kırmızı hata satırı
console.table([{ ad: 'Ada', yas: 36 }, { ad: 'Alan', yas: 41 }]) // Listeyi tablo olarak gösterir

console.time('döngü')                 // "döngü" adlı bir kronometre başlat
for (let i = 0; i < 1e6; i++) {}      // Bir milyon kez boş dön
console.timeEnd('döngü')              // Kronometreyi durdur → örneğin "döngü: 1.2 ms" (makineye göre değişir)

// Yalnızca DevTools konsolunda geçerli kısayollar (Console Utilities)
$0      // Elements panelinde o an seçili olan öğe
$('h1') // document.querySelector('h1') ile aynı
$$('a') // document.querySelectorAll('a') sonucunu dizi olarak verir
```

Son üç kısayol JavaScript'in değil, DevTools'un olanağıdır; kendi kodunuzda kullanamazsınız. Sayfa kendisi `$` adında bir şey tanımlamışsa (örneğin jQuery kütüphanesi), konsoldaki `$` onu gösterir.

Kodu belirli bir satırda durdurup o anki değerleri incelemek için `debugger` sözcüğü kullanılır. DevTools açıksa çalışma o satırda durur ve değişkenlerin değerlerini tek tek görebilirsiniz; DevTools kapalıysa satırın hiçbir etkisi olmaz:

```js
function toplamHesapla(sepet) {
  debugger // DevTools açıksa çalışma burada durur; sepet'in içini inceleyebilirsiniz
  return sepet.reduce((toplam, urun) => toplam + urun.fiyat * urun.adet, 0) // Sepet tutarını hesapla
}
```

## Güvenlik modeli

Bir web sitesini açtığınızda, hiç tanımadığınız birinin yazdığı JavaScript kodu bilgisayarınızda çalışır. Tarayıcı bu yüzden internetten gelen hiçbir koda güvenmemek üzere tasarlanmıştır. Koruma birkaç katmandan oluşur:

- **Kum havuzu** (**sandbox**): Sayfadaki JavaScript kendi sınırları içinde oynar. İşletim sistemine, dosyalarınıza ve diğer programlara doğrudan erişemez. Modern tarayıcılarda her site ayrı ve yetkileri kısıtlanmış bir süreçte (**renderer process**) çalışır. Böylece bir sitedeki kötü kod başka bir sitenin verisine ulaşamaz; buna **site yalıtımı** (**site isolation**) denir. Ayrıntılar: [Browser Runtime](./browser-runtime).
- **Aynı köken politikası** (**same-origin policy**): Bir siteden gelen betik, başka bir sitenin sayfasını, depoladığı verileri ve sunucu yanıtlarını varsayılan olarak okuyamaz. Örneğin açık bir sekmedeki kötü niyetli site, banka sekmenizdeki bakiyenizi okuyamaz. Sunucu isterse CORS adlı bir mekanizmayla bu kuralı kendi verileri için kontrollü biçimde gevşetebilir.
- **İzinler** (**permissions**): Kamera, mikrofon, konum ve bildirim gibi yetenekler kullanıcının onayını ister. İzin durumu `navigator.permissions.query({ name: 'geolocation' })` ile sorgulanabilir.
- **Kullanıcı etkinleştirmesi** (**user activation**): Açılır pencere açmak, tam ekrana geçmek ya da sesli video oynatmaya başlamak gibi işler yalnızca kullanıcının bir tıklamasından ya da tuşa basmasından hemen sonra yapılabilir. Böylece bir site siz farkında olmadan pencere açamaz.
- **Güvenli bağlam** (**secure context**): Güçlü API'ler yalnızca HTTPS (ya da `localhost`) üzerinden kullanılabilir. Böylece aradaki biri bağlantıyı dinleyip sayfaya kod sokamaz.

Köken, CORS, İçerik Güvenliği Politikası (CSP) ve XSS saldırıları [Client-Side JavaScript](./client-side-javascript) konusunda ayrıntılı anlatılır.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Tarayıcı JavaScript'i | Browser JavaScript | ECMAScript çekirdeği ile tarayıcının Web API'lerinin birleşimi. |
| Host ortamı | Host environment | JavaScript'i çalıştıran ve ona dış dünyaya erişim veren program (tarayıcı, Node.js). |
| Programlama arayüzü | API (Application Programming Interface) | Bir yazılımın başka kodlara sunduğu hazır komutlar ve nesneler. |
| Web API'leri | Web APIs | Tarayıcı için tanımlanmış, dilin parçası olmayan arayüzler. |
| Belge Nesne Modeli | Document Object Model (DOM) | HTML belgesinin JavaScript'e sunulan düğüm ağacı. |
| Düğüm | Node | DOM ağacındaki her öğe, metin ya da yorum. |
| Olay | Event | Tarayıcıda olan bir şeyin (tıklama, yükleme) bildirimi. |
| Tarayıcı Nesne Modeli | Browser Object Model (BOM) | `window`, `navigator`, `location`, `history`, `screen` gibi tarayıcı nesneleri. |
| CSS Nesne Modeli | CSS Object Model (CSSOM) | Stil sayfalarının ve kuralların nesne modeli. |
| Özellik / metot | Property / method | Bir nesnenin taşıdığı bilgi / yapabildiği iş. |
| İş parçacığı | Thread | Bir programın içinde kendi başına ilerleyen iş hattı. |
| Ana iş parçacığı | Main thread | Sayfanın JavaScript'inin, olayların ve ekran güncellemesinin yürüdüğü hat. |
| Tembel yükleme | Lazy loading | Bir kaynağı ancak gerektiğinde yüklemek. |
| Küresel nesne | Global object | Kodun her yerinden erişilebilen nesne: `window`, `self`, `globalThis`. |
| Yaşayan standart | Living standard | Sürüm numarası olmadan sürekli güncellenen standart (WHATWG). |
| Özellik algılama | Feature detection | Bir API'yi kullanmadan önce var olup olmadığını kontrol etmek. |
| Güvenli bağlam | Secure context | HTTPS ya da `localhost` üzerinden sunulan sayfa. |
| Kesme noktası | Breakpoint | Hata ayıklayıcının çalışmayı durdurduğu satır. |
| REPL | Read–Eval–Print Loop | Yazılan kodu hemen çalıştırıp sonucunu gösteren ortam (konsol). |
| Kum havuzu | Sandbox | Kodun işletim sisteminden yalıtılmış, kısıtlı bir ortamda çalışması. |
| Site yalıtımı | Site isolation | Her sitenin ayrı bir tarayıcı sürecinde çalıştırılması. |
| Kullanıcı etkinleştirmesi | User activation | Bazı API'lerin yalnızca kullanıcı etkileşiminden hemen sonra çalışabilmesi. |

## Özet

::: tip Özet
- Browser JavaScript = ECMAScript çekirdeği + tarayıcının Web API'leri. Çekirdek her ortamda aynıdır; `document`, `window`, `localStorage` gibi araçları tarayıcı sağlar.
- Bir aracın dilden mi ortamdan mı geldiğini bilmek, kodun Node.js gibi başka bir ortamda çalışıp çalışmayacağını gösterir. `fetch`, `URL`, `console` gibi bazı Web API'leri Node.js'te de vardır.
- DOM, belgenin düğüm ağacıdır: JavaScript öğeleri bulur, değiştirir ve olaylarına tepki verir. Ayrıntılar bir sonraki konudadır.
- BOM (`window`, `navigator`, `location`, `history`, `screen`) tek bir standart değildir; büyük kısmı HTML Standard'dadır. CSSOM stillere erişim sağlar.
- Web API'leri ağ, depolama, grafik, medya, cihaz, gözlemciler, worker'lar ve güvenlik gibi gruplara ayrılır; çoğunu WHATWG ve W3C standartlaştırır. `Intl` ise ECMA-402'dedir.
- Küresel nesne ana iş parçacığında `window`, worker'larda `self`'tir; her ortamda geçerli ad `globalThis`'tir.
- Sayfanın kendi kodu için `defer` ya da `type="module"` tercih edilir; satır içi olay öznitelikleri ve `javascript:` adresleri kullanılmaz.
- Tarayıcı; kum havuzu, aynı köken politikası, izinler, kullanıcı etkinleştirmesi ve güvenli bağlam kurallarıyla kullanıcıyı korur.
:::

## Kaynaklar

- [MDN: Web APIs](https://developer.mozilla.org/docs/Web/API)
- [MDN: Introduction to the DOM](https://developer.mozilla.org/docs/Web/API/Document_Object_Model/Introduction)
- [MDN: Window](https://developer.mozilla.org/docs/Web/API/Window)
- [MDN: CSS Object Model (CSSOM)](https://developer.mozilla.org/docs/Web/API/CSS_Object_Model)
- [MDN: The script element](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/script)
- [MDN: Secure contexts](https://developer.mozilla.org/docs/Web/Security/Secure_Contexts)
- [HTML Standard](https://html.spec.whatwg.org/)
- [DOM Standard](https://dom.spec.whatwg.org/)
- [WHATWG: Standards](https://spec.whatwg.org/)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools)
