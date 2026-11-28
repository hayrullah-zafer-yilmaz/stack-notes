---
title: JavaScript'in kullanım alanları
description: Web ön yüzden sunucuya, mobilden masaüstüne, oyunlardan yapay zekaya ve gömülü sistemlere JavaScript'in kullanıldığı alanlar, her alanın öne çıkan araçları ve kısa örnekler.
---

# JavaScript'in kullanım alanları

JavaScript bir tarayıcı dili olarak doğdu. Bugün ise bir JavaScript motorunun yerleştirilebildiği hemen her yerde çalışır. Aynı dil web sayfalarında, sunucularda, telefon ve masaüstü uygulamalarında, dünyanın dört bir yanındaki veri merkezlerinde, geliştiricilerin kullandığı araçlarda, hatta parmak büyüklüğündeki elektronik kartlarda kullanılır.

Bu sayfa, bu alanları tek tek tanıtır. Her alanda öne çıkan araçların adlarını göreceksiniz. Bunları şimdi öğrenmeniz ya da ezberlemeniz gerekmez. Amaç, JavaScript öğrendiğinizde hangi kapıların açılacağını görmenizdir.

::: info Bu konuda
- Sayfada sık geçen birkaç temel kavram
- JavaScript'in bu kadar çok alana yayılmasının nedeni
- Web ön yüz, sunucu ve full-stack geliştirme
- Mobil, masaüstü, oyun ve grafik
- Edge ve sunucusuz fonksiyonlar, tarayıcı eklentileri
- Geliştirici araçları, test ve otomasyon
- Yapay zeka, veri görselleştirme, IoT ve uygulama içi betikleme
- Her alan için öne çıkan araçlar ve kısa örnekler
:::

## Önce birkaç kavram

Sayfa boyunca şu kavramlar sık geçecek:

- **İstemci** (**client**) ve **sunucu** (**server**): İstemci, hizmet isteyen taraftır; çoğu zaman kullanıcının tarayıcısı ya da telefonundaki uygulamadır. Sunucu ise isteği karşılayan, veriyi saklayan ve yanıtı gönderen bilgisayardır.
- **Ön yüz** (**front-end**) ve **arka uç** (**back-end**): Ön yüz, bir uygulamanın kullanıcının gördüğü ve dokunduğu kısmıdır: ekranlar, düğmeler, formlar. Arka uç ise perde arkasında, sunucuda çalışan kısımdır: verileri saklamak, kullanıcıyı tanımak, siparişi işlemek gibi.
- **Kütüphane** (**library**) ve **framework**: Kütüphane, belirli bir iş için hazırlanmış ve kendi kodunuzda gerektiğinde çağırdığınız hazır koddur. Framework ise uygulamanın nasıl düzenleneceğini baştan belirleyen bir iskelettir; siz parçaları yazarsınız, framework onları uygun zamanda çağırır.
- **API** (**Application Programming Interface**): Bir programın ya da ortamın başka programlara sunduğu kullanım arayüzüdür. Örneğin tarayıcının "konum bilgisini ver" komutu bir API'dir. Bir sunucunun "bana ürün listesini gönder" isteklerine yanıt veren adresleri de bir API oluşturur.

## Neden bu kadar çok alan?

JavaScript'i yeni bir alana taşımak için iki şey yeterlidir:

1. Kodu çalıştıracak bir **JavaScript motoru** (**JavaScript engine**).
2. O alana özgü araçları sağlayan bir **host ortamı** (**host environment**).

Dilin kendisi her yerde aynıdır; değişen, host ortamının sunduğu araçlardır. Tarayıcı JavaScript'e sayfayı (**DOM**) sunar. Node.js dosya sistemini, React Native telefonun kendi arayüz bileşenlerini, Espruino ise bir elektronik kartın bacaklarını (**pin**) sunar. Bu yapı [JavaScript çalışma ortamları](./environments) konusunda ayrıntılı anlatılır.

JavaScript'in yayılmasının üç nedeni daha vardır:

- **Her tarayıcıda zaten vardır.** Web, dünyanın en büyük uygulama dağıtım platformudur ve tarayıcılarda doğrudan yazılıp çalıştırılabilen tek programlama dili JavaScript'tir. W3Techs verilerine göre web sitelerinin %98'inden fazlası JavaScript kullanır.
- **Hazır kod deposu çok büyüktür.** JavaScript paketlerinin paylaşıldığı **npm**, dünyanın en büyük açık kaynak paket deposudur. Hemen her iş için başkasının yazıp paylaştığı bir paket bulunur.
- **Bir kez öğrenip birçok yerde kullanırsınız.** JavaScript bilen bir geliştirici, aynı bilgiyle web, sunucu, mobil ve masaüstü uygulamaları yazabilir.

<UsageAreasDiagram />

::: tip Akılda tutun
Dil her yerde aynıdır; değişen, host ortamının sunduğu araçlardır. JavaScript öğrendiğinizde bütün bu alanlarda ortak olan çekirdeği öğrenirsiniz.
:::

## Web ön yüz (front-end)

JavaScript'in ilk ve hala en büyük kullanım alanıdır. Tarayıcıda çalışan JavaScript, sayfanın yapısını temsil eden **DOM**'u (**Document Object Model**) değiştirir, kullanıcının tıklamalarına ve yazdıklarına tepki verir ve sunucuyla veri alışverişi yapar.

- **Etkileşimli sayfalar**: Açılır menüler, sekmeler, sayfanın üzerinde açılan pencereler (**modal**), form kontrolü ve yazarken öneri getiren arama kutuları.
- **Tek sayfa uygulamaları** (**Single Page Application**, **SPA**): Sayfa bir kez yüklenir. Sonra bir bağlantıya tıkladığınızda tarayıcı yeni bir sayfa istemez; yeni ekranı JavaScript çizer. Gmail, Google Docs, Figma'nın arayüzü ve Trello bu yaklaşımın örnekleridir.
- **İlerici web uygulamaları** (**Progressive Web App**, **PWA**): Uygulama mağazasına gerek kalmadan telefonun ana ekranına eklenebilen, bildirim gönderebilen ve internet bağlantısı yokken de çalışabilen web uygulamalarıdır. Çevrimdışı çalışmayı, arka planda çalışan **Service Worker** adlı bir JavaScript dosyası sağlar.
- **Arayüz kütüphaneleri ve framework'ler**: Büyük arayüzleri küçük, yeniden kullanılabilir parçalarla (**bileşenlerle**) kurmayı sağlar. En yaygınları React, Vue, Angular, Svelte, Solid, Preact ve Lit'tir.

Aşağıdaki kod, tarayıcıda çalışan küçük bir örnektir. Sayfada bir arama kutusu ve altında bir liste olduğunu düşünün. Kullanıcı kutuya yazdıkça, yazılan metni içermeyen satırlar gizlenir:

```js
const kutu = document.querySelector('#arama')         // arama kutusunu bul
const satirlar = document.querySelectorAll('#liste li') // listenin bütün satırlarını bul

kutu.addEventListener('input', () => {                // kutuya her harf yazıldığında:
  const aranan = kutu.value.toLocaleLowerCase('tr')   // yazılanı küçük harfe çevir
  for (const satir of satirlar) {                     // satırları tek tek dolaş
    const eslesti = satir.textContent.toLocaleLowerCase('tr').includes(aranan)
    satir.hidden = !eslesti                           // eşleşmeyen satırı gizle
  }
})
```

1. İlk iki satır, sayfadaki arama kutusunu ve listenin bütün satırlarını bulup birer değişkende saklar.
2. `addEventListener('input', ...)`, kutunun içeriği her değiştiğinde, yani her tuşa basıldığında, verilen fonksiyonun çalışmasını sağlar.
3. Fonksiyon önce kutuya yazılan metni küçük harfe çevirir. Böylece "Elma" ile "elma" aynı sayılır.
4. `for ... of` döngüsü satırları sırayla dolaşır. Her satırın metninin, aranan metni içerip içermediğine `includes` ile bakılır.
5. `satir.hidden = !eslesti` satırı, eşleşmeyen satırı gizler, eşleşeni gösterir. `!` işareti değeri tersine çevirir: Eşleşme yoksa `hidden` (gizli) `true` olur.

Küçük harfe çevirirken neden `toLowerCase()` değil de `toLocaleLowerCase('tr')` kullandığımızı Türkçe bir sözcükle görebilirsiniz:

```js
console.log('İSTANBUL'.toLowerCase())           // → i̇stanbul  (i'nin üstünde fazladan bir nokta işareti kalır)
console.log('İSTANBUL'.toLocaleLowerCase('tr')) // → istanbul  (Türkçe kurallarıyla doğru sonuç)
```

`toLowerCase()` dilden bağımsız, genel kurallarla çalışır ve Türkçedeki "İ → i" dönüşümünü bilmez. `'tr'` parametresi ise JavaScript'e Türkçenin büyük-küçük harf kurallarını kullanmasını söyler. Aksi halde "İstanbul" araması, listedeki "istanbul" satırını bulamayabilir.

## Sunucu (back-end)

2009'da Node.js'in çıkmasıyla JavaScript sunucuya taşındı. Bugün sunucuda JavaScript çalıştıran üç büyük ortam vardır: **Node.js**, **Deno** ve **Bun**.

Sunucuda JavaScript ile şunlar yapılır:

- **Web sunucuları ve API'ler**: Uygulamaların veri istediği adresler. Bunlar çoğunlukla **REST** ya da **GraphQL** adı verilen düzenlerle kurulur. Kullanıcıların kim olduğunu doğrulamak (**authentication**) ve oturumlarını yönetmek de sunucunun işidir.
- **Gerçek zamanlı uygulamalar** (**real-time applications**): Sohbet uygulamaları, anlık bildirimler, çok oyunculu oyunlar ve birden çok kişinin aynı belgeyi aynı anda düzenlediği uygulamalar. Bu uygulamalarda tarayıcı ile sunucu arasındaki bağlantı sürekli açık tutulur; bunun için **WebSocket** protokolü ya da **Socket.IO** kütüphanesi kullanılır.
- **Mikroservisler** (**microservices**): Büyük bir uygulamayı, her biri tek bir işi yapan küçük ve bağımsız servislere bölme yaklaşımı.
- **Framework'ler**: Sunucu yazmayı kolaylaştıran Express, Fastify, Koa, NestJS, Hono ve AdonisJS.

Aşağıdaki kod, Node.js ile yazılabilecek en basit web sunucularından biridir. Her isteğe küçük bir JSON yanıtıyla karşılık verir:

```js
import { createServer } from 'node:http'

const sunucu = createServer((istek, yanit) => {
  yanit.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' })
  yanit.end(JSON.stringify({ mesaj: 'Merhaba' }))
})

sunucu.listen(3000, () => {
  console.log('Sunucu http://localhost:3000 adresinde çalışıyor')
})
```

1. İlk satır, Node.js'in web sunucusu kurmaya yarayan `node:http` modülünden `createServer` fonksiyonunu alır. Bu modül tarayıcıda yoktur; onu Node.js sağlar.
2. `createServer`'a verilen fonksiyon, sunucuya her istek geldiğinde çalışır. `istek` gelen isteği, `yanit` ise geri göndereceğimiz yanıtı temsil eder.
3. `writeHead(200, ...)` yanıtın başlığını yazar: `200` "her şey yolunda" anlamına gelen durum kodudur. `Content-Type` ise gönderdiğimiz verinin türünün JSON olduğunu söyler.
4. `JSON.stringify(...)` nesneyi JSON metnine çevirir, `end` de bu metni gönderip yanıtı tamamlar.
5. `listen(3000, ...)` sunucuyu bilgisayarınızın 3000 numaralı **bağlantı noktasında** (**port**) dinlemeye başlatır ve hazır olunca bir mesaj yazdırır.

Bu kodu `sunucu.js` adıyla kaydedip `node sunucu.js` komutuyla çalıştırın. Ardından tarayıcınızda `http://localhost:3000` adresini açın; sayfada `{"mesaj":"Merhaba"}` yazısını görürsünüz. Sunucuyu durdurmak için terminalde Ctrl + C tuşlarına basın.

Ayrıntılar: [Server-Side JavaScript](./server-side-javascript), [Node.js Runtime](./nodejs-runtime).

## Full-stack ve meta-framework'ler

Bir uygulamanın hem ön yüzünü hem arka ucunu yazmaya **full-stack** geliştirme denir. Her iki tarafta da JavaScript kullanıldığında buna **full-stack JavaScript** denir. Geliştirici iki ayrı dil öğrenmek zorunda kalmaz; bazı kodları iki tarafta ortak kullanabilir.

**Meta-framework**'ler bu işi kolaylaştırır. Meta-framework, React ya da Vue gibi bir arayüz kütüphanesinin üzerine, sayfalar arası geçişi (**routing**), sayfaları sunucuda hazırlamayı ve veri yüklemeyi ekleyen daha kapsamlı bir framework'tür:

| Meta-framework | Üzerine kurulduğu kütüphane |
| --- | --- |
| Next.js | React |
| React Router (framework modu; Remix'in devamı) | React |
| Nuxt | Vue |
| SvelteKit | Svelte |
| SolidStart | Solid |
| Astro | Birden çok kütüphane (React, Vue ve Svelte bileşenleri aynı projede kullanılabilir) |
| Angular (SSR ile) | Angular |

Bu araçların kullandığı üç temel teknik şunlardır:

- **Sunucu tarafı render** (**Server-Side Rendering**, **SSR**): Sayfanın HTML'i her istekte sunucuda hazırlanır ve tarayıcıya hazır gönderilir. Kullanıcı içeriği JavaScript yüklenmeden de görür.
- **Statik site üretimi** (**Static Site Generation**, **SSG**): Sayfaların HTML'i bir kez, site yayımlanmadan önce üretilir. Okuduğunuz bu site de böyle üretilir.
- **Hydration**: Sunucudan hazır gelen HTML'in, tarayıcıda JavaScript yüklenince tıklamalara tepki verir hale getirilmesi. Sözcük anlamıyla "suya kavuşturmak"; kuru HTML'e hayat vermek gibi düşünebilirsiniz.

Ayrıntılar: [Client-Side JavaScript](./client-side-javascript).

## Mobil uygulamalar

JavaScript ile telefon uygulaması yazmanın birkaç yolu vardır:

| Yaklaşım | Araç | Nasıl çalışır? |
| --- | --- | --- |
| Yerel arayüzlü | **React Native** (Meta), Expo | JavaScript kodu, telefonun kendi (**native**) arayüz bileşenlerini kullanır; düğmeler ve listeler gerçek iOS ve Android bileşenleridir. Kodu çalıştıran motor varsayılan olarak **Hermes**'tir. |
| Yerel arayüzlü | NativeScript | JavaScript'ten iOS ve Android'in kendi API'lerine doğrudan erişilir. |
| Web görünümü tabanlı | **Ionic** + **Capacitor**, Apache Cordova | Uygulama, telefon uygulamasının içine gömülü bir tarayıcı penceresinde (**WebView**) çalışan bir web sayfasıdır. Kamera gibi telefon özelliklerine eklentilerle erişilir. |
| Web | PWA | Uygulama mağazası olmadan, tarayıcı üzerinden kurulabilen web uygulaması. |

Instagram, Discord ve Shopify gibi şirketler mobil uygulamalarının bir kısmında ya da tamamında React Native kullanır.

## Masaüstü uygulamalar

- **Electron**: Chrome'un temeli olan Chromium'u (arayüzü çizmek için) ve Node.js'i (dosyalara ve işletim sistemine erişmek için) tek bir uygulamada birleştirir. **Visual Studio Code**, Slack, Discord'un masaüstü uygulaması ve Obsidian Electron ile yazılmıştır. Microsoft Teams'in ilk sürümü de Electron kullanıyordu.
- **Tauri**: Arayüz yine HTML, CSS ve JavaScript ile yazılır. Ama Tauri, uygulamanın içine koca bir Chromium koymak yerine işletim sisteminin hazır web görünümünü ve Rust diliyle yazılmış küçük bir çekirdeği kullanır. Bu yüzden uygulamalar Electron'dakilerden çok daha küçüktür.
- **NW.js**: Electron'a benzeyen, daha eski bir proje.

Aşağıdaki kod, bir Electron uygulamasının ana dosyasıdır. Uygulama hazır olunca bir pencere açar ve içine bir HTML dosyası yükler:

```js
import { app, BrowserWindow } from 'electron'

app.whenReady().then(() => {
  const pencere = new BrowserWindow({ width: 1000, height: 700 })
  pencere.loadFile('index.html')
})
```

`app.whenReady().then(...)` "uygulama başlamaya hazır olduğunda şunu yap" demektir. `new BrowserWindow(...)` 1000 piksel genişliğinde ve 700 piksel yüksekliğinde yeni bir pencere oluşturur, `loadFile` de pencereye uygulamanın arayüzünü içeren `index.html` dosyasını yükler. Electron'da bu dosyanın çalıştığı kısma **ana süreç** (**main process**) denir.

## Oyun ve grafik

Tarayıcı bugün oyun ve grafik için güçlü araçlar sunar. Bunların hepsi JavaScript ile kullanılır:

- **Canvas 2D API**: Sayfadaki bir alana piksel piksel 2B çizim yapmayı sağlar. Phaser ve PixiJS gibi 2B oyun motorları bunun ve WebGL'in üzerine kuruludur.
- **WebGL**: Ekran kartının (**GPU**) gücünü kullanarak 3B grafik çizmeyi sağlar. **Three.js**, **Babylon.js** ve PlayCanvas bu alanın öne çıkan kütüphaneleridir.
- **WebGPU**: WebGL'in yerini almaya aday, daha modern bir GPU API'sidir. Hem grafik çizmeyi hem de ekran kartında genel amaçlı hesaplama yapmayı sağlar. Chrome'da 2023'te kullanıma girdi; diğer büyük tarayıcılara daha sonra gelmeye başladı.
- **SVG** ve **CSS animasyonları**: Ölçeklendikçe bozulmayan vektör grafikler ve arayüz animasyonları.
- **WebAssembly**: C, C++ ya da Rust ile yazılmış kodun tarayıcıda neredeyse yerel hızla çalışmasını sağlayan bir biçimdir. Unity ve Godot gibi oyun motorları, oyunları web'e bu yolla taşır. Bu modülleri sayfaya yükleyen ve yöneten yine JavaScript'tir.

## Edge ve sunucusuz fonksiyonlar

**Sunucusuz** (**serverless**) modelde sunucunun kurulumu, bakımı ve güncellenmesiyle siz uğraşmazsınız. Yalnızca bir fonksiyon yazarsınız; bulut sağlayıcısı bu fonksiyonu bir istek geldiğinde çalıştırır. Adına rağmen sunucu yine vardır, ama onu siz yönetmezsiniz.

**Edge** modelinde ise bu fonksiyon, dünyanın dört bir yanına dağılmış veri merkezlerinden kullanıcıya **coğrafi olarak en yakın** olanında çalışır. İstanbul'daki bir kullanıcının isteği, okyanusun öbür yakasına gitmeden yakındaki bir merkezde yanıtlanır ve sayfa daha hızlı açılır.

- AWS Lambda, Google Cloud Functions ve Azure Functions, JavaScript fonksiyonlarını Node.js ortamında çalıştırır.
- **Cloudflare Workers**, Vercel Functions, Netlify Functions ve Deno Deploy gibi platformlar edge'de çalışır. Cloudflare Workers, her uygulamayı V8 motorunun **izolat** (**isolate**) adı verilen, birbirinden yalıtılmış hafif bölmelerinde çalıştırır. Bu bölmeler milisaniyeler içinde başlatılabilir.

Bu platformların çoğu, istek ve yanıtları tarayıcıdaki ile aynı web standartlarıyla (`Request`, `Response`, `URL`) temsil eder. Aşağıdaki kod Cloudflare Workers biçiminde yazılmış bir istek işleyicidir; Deno (`deno serve` komutuyla) ve Bun da aynı biçimi destekler:

```js
export default {
  fetch(istek) {
    const url = new URL(istek.url)
    return Response.json({ yol: url.pathname, saat: new Date().toISOString() })
  }
}
```

`export default { ... }` bu dosyanın dışarıya sunduğu nesneyi tanımlar. Platform, her istek geldiğinde bu nesnenin `fetch` fonksiyonunu çağırır ve ona isteği (`istek`) verir. `new URL(istek.url)` istenen adresi parçalarına ayırır. `Response.json(...)` ise verilen nesneyi JSON biçiminde bir yanıta çevirir. Örneğin `https://ornek.com/merhaba` adresine gelen bir istek, içinde `"yol": "/merhaba"` ve o anki saat bulunan bir yanıt alır.

## Tarayıcı eklentileri

Chrome, Edge, Firefox ve Safari eklentileri HTML, CSS ve JavaScript ile yazılır. Tarayıcıların ortak olarak desteklediği eklenti arayüzüne **WebExtensions** denir. Eklentiler ziyaret ettiğiniz sayfaların içeriğini değiştirebilir (bunu yapan dosyaya **content script** denir), sekmeleri yönetebilir ve arka planda çalışan bir **service worker** barındırabilir. Reklam engelleyiciler ve şifre yöneticileri en bilinen örneklerdir.

Her eklentinin kimliği, `manifest.json` adlı bir tanım dosyasında yazılıdır. Chrome, 2024–2025 döneminde bu dosyanın eski biçimi olan **Manifest V2** ile yazılmış eklentileri kapatıp **Manifest V3**'e geçti. Aşağıda küçük bir Manifest V3 dosyası görüyorsunuz:

```json
{
  "manifest_version": 3,
  "name": "Sayfa Sayacı",
  "version": "1.0",
  "content_scripts": [{ "matches": ["<all_urls>"], "js": ["sayac.js"] }]
}
```

Dosya, eklentinin Manifest V3 biçiminde yazıldığını, adını ve sürümünü belirtir. Son satır ise tarayıcıya şunu söyler: "Açılan her sayfada (`<all_urls>`) `sayac.js` dosyasını çalıştır."

## Geliştirici araçları, test ve otomasyon

Bugün web geliştirmede kullanılan araçların büyük kısmı JavaScript ya da TypeScript ile yazılmıştır ve Node.js'te çalışır:

| Alan | Ne işe yarar? | Araçlar |
| --- | --- | --- |
| Paket yönetimi | Hazır paketleri indirir, günceller ve projeye ekler. | npm, pnpm, Yarn |
| Derleme ve paketleme | Kodu tarayıcıya gönderilecek hale getirir, dosyaları birleştirir ve küçültür. | Vite, webpack, Rollup, Parcel. Bazıları hız için başka dillerle yazılmıştır ama JavaScript'ten kullanılır: esbuild Go ile, SWC ve Rolldown Rust ile. |
| Kod kalitesi | Hatalı ya da riskli kodu yakalar, kodu tek tip biçime sokar. | ESLint, Prettier |
| Birim testi | Kodun küçük parçalarının doğru çalıştığını otomatik olarak sınar. | Vitest, Jest, Mocha, Node.js'in yerleşik `node:test` modülü |
| Tarayıcı otomasyonu ve uçtan uca test | Gerçek bir tarayıcıyı programla yönetir; uygulamayı bir kullanıcı gibi baştan sona dener. | Playwright, Puppeteer, Cypress, WebdriverIO |
| Komut satırı araçları | Terminalde çalışan programlar yazmayı kolaylaştırır. | Commander, yargs |

Aşağıdaki **uçtan uca test** (**end-to-end test**), Playwright ile gerçek bir tarayıcı açar, bir sayfaya gider ve sayfanın başlığında "Example" sözcüğünün geçtiğini kontrol eder:

```js
import { test, expect } from '@playwright/test'

test('ana sayfa başlığı', async ({ page }) => {
  await page.goto('https://example.com')
  await expect(page).toHaveTitle(/Example/)
})
```

`test(...)` bir testi adıyla birlikte tanımlar. `page`, Playwright'ın açtığı tarayıcı sekmesidir. `page.goto(...)` sekmede verilen adresi açar, `expect(page).toHaveTitle(/Example/)` de sayfa başlığının "Example" içerdiğini doğrular. İçermiyorsa test başarısız olur. Satırların başındaki `await`, "bu iş bitene kadar bekle, sonra devam et" demektir. Sayfanın açılması zaman aldığı için gereklidir. `async` ve `await` ilerleyen bölümlerde ayrıntılı anlatılacak.

## Yapay zeka ve makine öğrenmesi

- **TensorFlow.js**: Makine öğrenmesi modellerini tarayıcıda ya da Node.js'te eğitmeyi ve çalıştırmayı sağlar.
- **ONNX Runtime Web** ve **Transformers.js**: Önceden eğitilmiş hazır modelleri (metin sınıflandırma, çeviri, görüntü tanıma gibi) WebGPU ya da WebAssembly ile doğrudan tarayıcıda çalıştırır. Model kullanıcının cihazında çalıştığı için veri cihazdan dışarı çıkmaz.
- **Büyük dil modeli** (**Large Language Model**, **LLM**) uygulamaları: Yapay zeka sağlayıcılarının resmi JavaScript/TypeScript kütüphaneleri (**SDK**), Vercel AI SDK ve LangChain.js gibi araçlarla sohbet arayüzleri yazılır. Bu araçlarla ayrıca araç kullanarak çok adımlı işleri kendi başına yürüten **ajanlar** (**agents**) ve modelin yanıtını sizin belgelerinizden bulunan bilgilere dayandıran **RAG** (**Retrieval-Augmented Generation**) uygulamaları kurulur.

## Veri görselleştirme

**D3.js**, Chart.js, Apache ECharts, Observable Plot ve Highcharts gibi kütüphaneler, verileri etkileşimli grafiklere dönüştürür. Grafikler SVG, Canvas ya da WebGL ile çizilir. Gazetelerin üzerine gelince ayrıntı gösteren haber grafikleri ve şirketlerin verilerini tek ekranda toplayan panolar (**dashboards**) çoğunlukla bu araçlarla yapılır.

## IoT ve gömülü sistemler

**Nesnelerin interneti** (**Internet of Things**, **IoT**), sensörler, akıllı prizler ve benzeri küçük cihazların internete bağlanmasıdır. Bu cihazların beyni çoğunlukla bir **mikrodenetleyicidir** (**microcontroller**): işlemciyi, belleği ve giriş/çıkış bacaklarını tek bir yongada birleştiren, çok az belleği olan küçük bir bilgisayar. Küçük ve hafif JavaScript motorları bu cihazlarda bile çalışabilir:

- **Espruino**: Mikrodenetleyiciler için bir JavaScript yorumlayıcısıdır. Aynı adı taşıyan, JavaScript ile programlanmaya hazır kartlar da vardır.
- **Moddable SDK** (XS motoru): ESP32 gibi kartlar için ECMAScript standardına uyan bir ortam.
- **Kaluma**: Raspberry Pi Pico kartı için bir JavaScript ortamı.
- **Johnny-Five**: Kartın içinde değil, bir bilgisayardaki Node.js'te çalışır ve kabloyla bağlı Arduino gibi kartları oradan yönetir.

Aşağıdaki Espruino kodu, karttaki bir ışığı (**LED**) yarım saniyede bir yakıp söndürür:

```js
let acik = false             // ışık şu an kapalı

setInterval(() => {          // aşağıdaki fonksiyonu her 500 milisaniyede bir çalıştır
  acik = !acik               // durumu tersine çevir: kapalıysa açık, açıksa kapalı
  digitalWrite(LED1, acik)   // LED1'e yeni durumu gönder: true yakar, false söndürür
}, 500)
```

`setInterval`, bir fonksiyonu belirli aralıklarla tekrar tekrar çalıştırır; buradaki aralık 500 milisaniye, yani yarım saniyedir. `digitalWrite` ve `LED1` ise JavaScript'in parçası değildir; onları Espruino ortamı sağlar. Bu da yukarıda gördüğünüz kuralın küçük bir örneğidir: Dil aynıdır, araçları host ortamı verir.

## Uygulama içi betikleme

Birçok uygulama, kullanıcıların uygulamayı otomatikleştirebilmesi ya da ona yeni özellikler ekleyebilmesi için JavaScript'i betik dili olarak sunar:

| Uygulama | JavaScript ile ne yapılır? |
| --- | --- |
| Google Apps Script | Gmail, Sheets, Docs ve Drive'daki işleri otomatikleştirme (V8 motoruyla) |
| Microsoft Office eklentileri (Office.js) | Word, Excel ve Outlook'a eklenti yazma |
| Adobe uygulamaları (ExtendScript, UXP) | Photoshop, InDesign ve Illustrator'da tekrarlanan işleri otomatikleştirme |
| Adobe Acrobat | PDF formlarında hesaplama ve doğrulama |
| Figma | Eklentiler (**plugins**) ve widget'lar yazma |
| MongoDB Shell (mongosh) | Veritabanı sorguları ve yönetim betikleri |
| Postman | İstek göndermeden önce ve yanıt geldikten sonra çalışan test betikleri |

## Özet tablo

| Alan | Öne çıkan araçlar | Bilinen örnekler |
| --- | --- | --- |
| Web ön yüz | React, Vue, Angular, Svelte | Gmail, Figma (arayüz), YouTube |
| Sunucu | Node.js, Deno, Bun, Express, NestJS | API'ler, gerçek zamanlı servisler |
| Full-stack | Next.js, Nuxt, SvelteKit, Astro | İçerik siteleri, e-ticaret |
| Mobil | React Native, Expo, Ionic, Capacitor | Discord ve Shopify uygulamaları |
| Masaüstü | Electron, Tauri | VS Code, Slack, Obsidian |
| Oyun ve grafik | Canvas, WebGL, WebGPU, Three.js, Phaser | Tarayıcı oyunları, 3B ürün görüntüleyiciler |
| Edge ve sunucusuz | Cloudflare Workers, AWS Lambda, Vercel | API uç noktaları, yönlendirme, A/B testleri |
| Tarayıcı eklentileri | WebExtensions (Manifest V3) | Reklam engelleyiciler, şifre yöneticileri |
| Araçlar ve test | Vite, ESLint, Prettier, Vitest, Playwright | Modern web projelerinin derleme ve test süreci |
| Yapay zeka | TensorFlow.js, Transformers.js, LLM SDK'ları | Tarayıcıda çalışan modeller, sohbet uygulamaları |
| Veri görselleştirme | D3.js, ECharts, Chart.js | Etkileşimli haber grafikleri, panolar |
| IoT ve gömülü | Espruino, Moddable, Kaluma, Johnny-Five | Sensör ve LED projeleri |
| Uygulama içi betikleme | Apps Script, Office.js, UXP, Figma eklentileri | Ofis otomasyonu, tasarım eklentileri |

::: warning Her iş için en iyi dil değildir
JavaScript'in her yerde çalışabilmesi, her yerde en iyi seçim olduğu anlamına gelmez. Bazı işlerde başka diller daha uygundur:

- yoğun sayısal hesaplamalar,
- işletim sistemi ya da donanım sürücüsü yazmak gibi donanıma yakın programlama,
- gecikmenin milisaniyelerle ölçüldüğü gerçek zamanlı ses işleme.

Bu tür işlerde C, C++, Rust ya da Go gibi diller tercih edilir. Tarayıcıda ise bu dillerle yazılıp WebAssembly'ye çevrilen kod kullanılabilir. Ayrıntılar: [JavaScript'in dezavantajları](./disadvantages).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| İstemci | Client | Hizmet isteyen taraf; çoğu zaman tarayıcı ya da telefon uygulaması. |
| Ön yüz | Front-end | Uygulamanın kullanıcının gördüğü ve etkileşime girdiği kısmı. |
| Arka uç | Back-end | Sunucuda çalışan, veriyi ve iş kurallarını yöneten kısım. |
| Kütüphane | Library | Kendi kodunuzda gerektiğinde çağırdığınız hazır kod. |
| Framework | Framework | Uygulamanın düzenini belirleyen ve sizin kodunuzu uygun yerde çağıran iskelet. |
| Tek sayfa uygulaması | Single Page Application (SPA) | Bir kez yüklenip ekranlarını JavaScript ile çizen web uygulaması. |
| İlerici web uygulaması | Progressive Web App (PWA) | Kurulabilen, bildirim gönderebilen ve çevrimdışı çalışabilen web uygulaması. |
| Meta-framework | Meta-framework | Bir arayüz kütüphanesine sayfa geçişleri, SSR ve veri yükleme ekleyen framework. |
| Sunucu tarafı render | Server-Side Rendering (SSR) | Sayfanın HTML'inin her istekte sunucuda hazırlanması. |
| Statik site üretimi | Static Site Generation (SSG) | Sayfaların HTML'inin yayımlanmadan önce bir kez üretilmesi. |
| Hydration | Hydration | Sunucudan gelen hazır HTML'in tarayıcıda etkileşimli hale getirilmesi. |
| Web görünümü | WebView | Bir telefon ya da masaüstü uygulamasının içine gömülü tarayıcı bileşeni. |
| Sunucusuz | Serverless | Sunucuyu yönetmeden, istek geldikçe çalışan fonksiyonlar. |
| Edge | Edge computing | Kodun kullanıcıya en yakın veri merkezinde çalıştırılması. |
| İzolat | Isolate | V8'de kendi belleği olan, diğerlerinden yalıtılmış hafif çalışma bölmesi. |
| Uçtan uca test | End-to-end (E2E) test | Uygulamayı gerçek bir tarayıcıda, kullanıcı gibi baştan sona deneyen test. |
| Nesnelerin interneti | Internet of Things (IoT) | Sensör ve benzeri küçük cihazların internete bağlanması. |
| Mikrodenetleyici | Microcontroller | İşlemci, bellek ve giriş/çıkışları tek yongada birleştiren küçük bilgisayar. |

## Özet

::: tip Özet
- JavaScript, bir motor ve bir host ortamı bulunan her yerde çalışır. Dil aynı kalır, araçlar ortama göre değişir.
- En büyük alan web ön yüzdür: etkileşimli sayfalar, tek sayfa uygulamaları (SPA) ve kurulabilen web uygulamaları (PWA).
- Node.js, Deno ve Bun ile sunucu; Next.js, Nuxt ve SvelteKit gibi meta-framework'lerle full-stack geliştirme yapılır.
- React Native ve Ionic ile mobil, Electron ve Tauri ile masaüstü uygulamaları yazılır.
- Edge ve sunucusuz fonksiyonlar, tarayıcı eklentileri, geliştirici araçları, test otomasyonu, yapay zeka, veri görselleştirme, IoT ve uygulama içi betikleme de JavaScript'in alanlarıdır.
- Her yerde çalışması, her iş için en iyi dil olduğu anlamına gelmez; yoğun hesaplama ve donanıma yakın işlerde başka diller daha uygundur.
:::

## Kaynaklar

- [MDN: JavaScript](https://developer.mozilla.org/docs/Web/JavaScript)
- [W3Techs: Usage statistics of client-side programming languages](https://w3techs.com/technologies/overview/client_side_language)
- [Node.js](https://nodejs.org) · [Deno](https://deno.com) · [Bun](https://bun.sh)
- [React Native](https://reactnative.dev) · [Electron](https://www.electronjs.org) · [Tauri](https://tauri.app)
- [Cloudflare Workers](https://developers.cloudflare.com/workers/)
- [Chrome Extensions: Manifest V3](https://developer.chrome.com/docs/extensions/develop/migrate/what-is-mv3)
- [TensorFlow.js](https://www.tensorflow.org/js) · [Transformers.js](https://huggingface.co/docs/transformers.js)
- [Espruino](https://www.espruino.com) · [Moddable](https://www.moddable.com)
