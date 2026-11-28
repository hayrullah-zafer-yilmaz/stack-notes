---
title: Node.js Runtime
description: Node.js çalışma zamanı nasıl çalışır? Tarihçe, V8 + libuv mimarisi, iş parçacığı havuzu, olay döngüsü fazları, process.nextTick ve setImmediate, modül sistemleri, çekirdek modüller, npm ve sürüm takvimi; Node.js'te doğrulanmış örneklerle.
---

# Node.js Runtime

Node.js, JavaScript'i tarayıcının dışında, doğrudan bilgisayarın işletim sistemi üzerinde çalıştıran açık kaynaklı bir çalışma zamanıdır (**runtime**). Chrome'un JavaScript motoru V8'i, bekleme gerektiren işleri yürütmek için yazılmış **libuv** kütüphanesiyle birleştirir. Böylece JavaScript'e dosya okuma, ağ bağlantısı kurma, başka programları başlatma ve şifreleme gibi yetenekler kazandırır. Bu sayfa Node.js'in nereden geldiğini, içeride hangi katmanlardan oluştuğunu ve kodunuzun olay döngüsünde hangi sırayla çalıştığını anlatıyor.

Bu sayfa, [JavaScript Runtime](./javascript-runtime) sayfasındaki çağrı yığını, olay döngüsü, görev ve mikro görev kavramlarının üzerine kurulur. O sayfayı henüz okumadıysanız önce onu okumanızı öneririz.

::: info Bu konuda
- Node.js'in tarihçesi: Ryan Dahl, npm, io.js ayrılığı ve OpenJS Foundation
- Mimari: çekirdek kütüphane, C++ bağlamaları, V8, libuv ve diğer bağımlılıklar
- libuv: işletim sisteminin asenkron G/Ç mekanizmaları ve iş parçacığı havuzu
- Olay döngüsünün altı fazı, `process.nextTick` ve Promise mikro görevleri
- `setTimeout`, `setImmediate`, `process.nextTick` ve Promise sıralaması
- Olay döngüsünü engellememek: `worker_threads`, `child_process`, `cluster`
- Modül sistemleri: CommonJS ve ES modülleri, `require(esm)`, `node:` öneki
- Çekirdek modüller, küresel nesneler, npm ve `package.json`
- Modern yerleşik özellikler: `fetch`, test çalıştırıcısı, `--watch`, `--env-file`, izin modeli, TypeScript desteği
- Sürüm takvimi: Current, Active LTS, Maintenance ve Node.js 27 ile gelen yıllık model
- Node.js, Deno ve Bun karşılaştırması
:::

## Kısa tarihçe

Node.js'in neden böyle tasarlandığını anlamak için çözmeye çalıştığı soruna bakmak gerekir. Bir lokantadaki garsonları düşünün.

- **Eski usul:** Her masaya bir garson verilir. Müşteri menüyü okurken garson masanın başında bekler. Yüz masa için yüz garson gerekir ve çoğu zamanlarını beklemekle geçirir. 2000'lerin pek çok web sunucusu böyle çalışıyordu: her bağlantı için ayrı bir **iş parçacığı** (**thread**) açılıyor, bu iş parçacığı veritabanından ya da diskten yanıt gelmesini boşta bekliyordu.
- **Node.js usulü:** Tek bir garson siparişi alır, mutfağa iletir ve **beklemeden** sonraki masaya geçer. Mutfak "yemek hazır" diye seslendiğinde gelip yemeği götürür. Tek garson yüzlerce masaya bakabilir, çünkü hiç boşta beklemez.

İkinci modele **engellemeyen G/Ç** (**non-blocking I/O**) denir. **G/Ç** (giriş/çıkış, **I/O**), programın dış dünyayla veri alışverişidir: dosya okumak, ağdan veri almak, veritabanına sorgu göndermek. "Engellemeyen", programın bu işlerin bitmesini beklerken durmadığı anlamına gelir. Programın akışı da gelen olaylara ("yemek hazır", "yeni müşteri geldi") tepki vererek ilerlediği için bu modele **olay güdümlü** (**event-driven**) model de denir.

- **2009**: Ryan Dahl, Node.js'in ilk sürümünü yayımladı ve 8 Kasım 2009'da Berlin'deki **JSConf EU** konferansında tanıttı. Hedefi, yukarıdaki ikinci modelle çok sayıda bağlantıyı tek bir iş parçacığıyla karşılayabilen bir sunucu yapmaktı. Dahl JavaScript'i seçti, çünkü dilin o zamana kadar dosya ya da ağ için "bekleyen" (**engelleyen**) bir kütüphanesi yoktu; her şeyi en baştan engellemeyen biçimde kurmak mümkündü. Ayrıca JavaScript'te fonksiyonları başka fonksiyonlara değer olarak vermek, yani **geri çağırma fonksiyonu** (**callback**) kullanmak dilin doğal bir parçasıydı.
- **2010**: Isaac Z. Schlueter, Node.js'in paket yöneticisi **npm**'i yayımladı. Joyent şirketi projenin sponsoru oldu.
- **2011**: Windows desteği için Node.js'in işletim sistemiyle konuşan katmanı yeniden yazıldı; bu çalışmadan **libuv** doğdu.
- **2014**: Projenin yönetiminden memnun olmayan çekirdek geliştiriciler Node.js'in kodunu alıp **io.js** adıyla ayrı bir proje başlattı. Bir projenin kodundan bağımsız yeni bir proje türetmeye **çatallama** (**fork**) denir.
- **2015**: İki proje **Node.js Foundation** çatısı altında yeniden birleşti. Birleşik ilk sürüm Node.js 4.0 oldu ve düzenli uzun süreli destek (LTS) takvimi başladı.
- **2019**: Node.js Foundation ile JS Foundation birleşerek **OpenJS Foundation**'ı kurdu. Node.js bugün bu vakfın projesidir.
- **2020**: npm, Inc. şirketi GitHub tarafından satın alındı.

Ryan Dahl, 2018'de Node.js'teki tasarım pişmanlıklarını anlattığı konuşmasında yeni bir çalışma zamanı olan **Deno**'yu duyurdu (aşağıdaki karşılaştırmaya bakın).

## Mimari

Node.js tek parça bir program değildir; birlikte paketlenmiş katmanlardan oluşur. Yukarıdaki katmanlar aşağıdakileri kullanır:

<NodeArchitectureDiagram />

| Katman | Ne yapar? |
| --- | --- |
| **Uygulama kodu** | Sizin JavaScript dosyalarınız ve `node_modules` klasöründeki, npm'den indirilmiş paketler. |
| **Çekirdek kütüphane** (**core library**, `lib/*.js`) | Node.js ile birlikte gelen `node:fs`, `node:http`, `node:events` gibi modüller. Büyük kısmı JavaScript ile yazılmıştır. |
| **C++ bağlamaları** (**bindings**) | JavaScript'ten yapılan çağrıları C/C++ fonksiyonlarına bağlayan köprü. C/C++ ile yazılmış kendi eklentileriniz (**native addons**) de **Node-API** (N-API) adlı arayüz üzerinden bu katmana bağlanır. |
| **V8** | JavaScript'i ayrıştıran, derleyen ve çalıştıran motor. Bellek yönetimi ve çöp toplama da onun işidir. Ayrıntılar: [JavaScript Engine](./javascript-engine). |
| **libuv** | Olay döngüsü, asenkron dosya ve ağ işlemleri, zamanlayıcılar, alt süreçler, işletim sistemi sinyalleri ve iş parçacığı havuzu. |
| **Diğer bağımlılıklar** | **llhttp** (HTTP mesajlarını çözümler), **c-ares** (asenkron DNS sorguları), **OpenSSL** (TLS şifrelemesi ve `node:crypto`), **zlib** (sıkıştırma), **simdutf** (hızlı UTF-8/UTF-16 dönüşümleri), **undici** (`fetch` ve HTTP istemcisi), **ICU** (`Intl` ve Unicode), **nghttp2** (HTTP/2), **Ada** (URL ayrıştırıcı). |
| **İşletim sistemi** | Dosya sistemi, ağ, süreçler ve "iş bitince haber verme" mekanizmaları. |

Katmanların birlikte nasıl çalıştığını tek bir satırla izleyelim:

```js
fs.readFile('veri.txt', (hata, icerik) => {
  // Dosya okununca çalışır
})
```

1. `lib/fs.js` içindeki JavaScript kodu, verdiğiniz argümanları denetler (dosya adı metin mi, callback bir fonksiyon mu?).
2. C++ bağlaması, libuv için bir "dosya oku" isteği oluşturur.
3. libuv bu işi iş parçacığı havuzundaki boş bir yardımcı iş parçacığına verir. Bu sırada JavaScript beklemez; `fs.readFile` satırı hemen biter ve kodunuzun bir sonraki satırı çalışır.
4. Yardımcı iş parçacığı dosyayı diskten okur.
5. Okuma bitince libuv, olay döngüsüne "bu iş tamamlandı" diye haber verir.
6. Olay döngüsü sırası gelince callback'inizi V8 üzerinde çalıştırır ve dosyanın içeriği `icerik` parametresiyle elinize ulaşır.

## libuv: asenkron G/Ç'nin kalbi

libuv, Node.js için yazılmış ama bugün Julia dili gibi başka projelerin de kullandığı, farklı işletim sistemlerinde aynı biçimde çalışan bir C kütüphanesidir. "Beklemeden iş yaptırmak" için iki farklı yöntemi tek bir olay döngüsünün arkasında birleştirir.

### 1. İşletim sisteminin "hazır olunca haber veririm" mekanizması

Bazı lokantalar siparişinizi aldıktan sonra elinize titreşimli bir çağrı cihazı verir. Masanıza oturursunuz; yemeğiniz hazır olunca cihaz titrer. Kimse sizin için bekleyip durmaz.

Ağ bağlantıları için işletim sistemleri tam olarak bu hizmeti sunar: "Bu bağlantılardan birine veri gelince bana haber ver." libuv her platformun kendi mekanizmasını kullanır:

| İşletim sistemi | Mekanizma |
| --- | --- |
| Linux | `epoll` (yeni libuv sürümleri bazı dosya işlemleri için `io_uring`'i de kullanabilir) |
| macOS, FreeBSD ve diğer BSD'ler | `kqueue` |
| Windows | IOCP (**I/O Completion Ports**) |
| SunOS/illumos | event ports |

Bu sayede ağ işleri için ek iş parçacığı gerekmez: tek bir iş parçacığı on binlerce açık bağlantıyı aynı anda takip edebilir.

### 2. İş parçacığı havuzu

Bazı işlerin işletim sisteminde böyle bir "haber verme" karşılığı yoktur (örneğin dosya okumanın çoğu platformda) ya da iş, işlemciyi yoğun biçimde kullanır (örneğin şifreleme). libuv bu işleri arka planda bekleyen birkaç yardımcı iş parçacığına verir. Bu yardımcılar grubuna **iş parçacığı havuzu** (**thread pool**) denir. Lokanta benzetmesinde bunlar mutfaktaki aşçı yardımcılarıdır.

- Havuzda varsayılan olarak **4** iş parçacığı vardır. Bu sayıyı `UV_THREADPOOL_SIZE` ortam değişkeniyle (en fazla 1024) değiştirebilirsiniz. Değer, havuz ilk kez kullanılmadan önce okunur; bu yüzden onu programı başlatırken verin:

  ```sh
  UV_THREADPOOL_SIZE=8 node sunucu.js
  ```

- Havuzu kullanan başlıca işler:
  - `node:fs` modülünün asenkron fonksiyonları (`fs.readFile`, `fs.promises.writeFile`…),
  - `dns.lookup()`. Bu fonksiyon işletim sisteminin `getaddrinfo` fonksiyonunu kullanır. `dns.resolve*()` fonksiyonları ise c-ares ile doğrudan ağ üzerinden çalışır ve havuzu kullanmaz.
  - `node:crypto`'nun ağır asenkron işleri: `pbkdf2`, `scrypt`, callback'li `randomBytes`, `randomFill`, `generateKeyPair`,
  - `node:zlib`'in asenkron sıkıştırma işleri.

Havuzun sınırını kendi gözünüzle görebilirsiniz. Aşağıdaki program aynı anda 8 tane ağır şifreleme işi başlatır. `pbkdf2`, bir paroladan şifreleme anahtarı türeten ve bilerek yavaş çalışan bir fonksiyondur:

```js
// havuz.cjs
const crypto = require('node:crypto')
const baslangic = Date.now()

for (let i = 1; i <= 8; i++) {
  crypto.pbkdf2('parola', 'tuz', 1_000_000, 64, 'sha512', () => {
    console.log(`İş ${i} bitti: ${Date.now() - baslangic} ms`)
  })
}
```

Bir bilgisayarda Node.js 24 ile alınan örnek çıktı şöyledir (süreler makineye göre değişir, işlerin bitiş sırası da karışık olabilir):

```text
İş 1 bitti: 205 ms
İş 4 bitti: 206 ms
İş 3 bitti: 206 ms
İş 2 bitti: 212 ms
İş 5 bitti: 410 ms
İş 7 bitti: 411 ms
İş 6 bitti: 415 ms
İş 8 bitti: 422 ms
```

İşler iki dalga halinde bitti. Havuzda 4 yardımcı olduğu için ilk 4 iş birlikte çalıştı ve yaklaşık 200 ms'de bitti. Diğer 4 iş sırada bekledi ve ancak yardımcılar boşalınca başlayabildi; onlar da yaklaşık 400 ms'de bitti. Aynı programı `UV_THREADPOOL_SIZE=8 node havuz.cjs` ile çalıştırınca (bilgisayarda en az 8 işlemci çekirdeği varsa) 8 işin hepsi yaklaşık aynı anda biter.

::: warning Havuz 4 iş parçacığıyla sınırlı
Havuz paylaşılan bir kaynaktır. Aynı anda 10 tane `crypto.pbkdf2()` başlatırsanız ilk 4'ü çalışır, diğerleri sırada bekler. Bu sırada havuzu kullanan `fs` işleri de gecikir: şifreleme yüzünden dosya okumaları yavaşlar. Yoğun şifreleme ya da dosya işi yapan sunucularda havuz boyutunu ölçerek ayarlayın.
:::

## Olay döngüsü

Node.js'teki olay döngüsü (**event loop**) libuv'nin döngüsüdür. Tarayıcıdaki gibi HTML Standardı'na değil, libuv'nin tasarımına dayanır. Ekrana çizim yapılmadığı için render adımı yoktur. Onun yerine döngü, her biri farklı türden işlerle ilgilenen **fazlardan** (**phases**) oluşur.

Fazları bir halka otobüs hattının duraklarına benzetebilirsiniz. Otobüs sırayla altı durağa uğrar. Her durakta yalnızca o durağın yolcuları (o türden callback'ler) biner; sonra otobüs bir sonraki durağa geçer. Son duraktan sonra hat başa döner.

<NodeEventLoopDiagram />

Program başladığında önce ana dosyanız baştan sona senkron olarak çalışır. Ardından döngüye girilir. Döngünün her turu şu fazlardan geçer:

| Faz | İngilizce | Bu fazda çalışanlar |
| --- | --- | --- |
| 1. Zamanlayıcılar | timers | Süresi dolmuş `setTimeout` ve `setInterval` callback'leri. |
| 2. Bekleyen callback'ler | pending callbacks | Bir önceki tura ertelenmiş bazı sistem callback'leri (örneğin bazı TCP bağlantı hataları). |
| 3. Boşta / hazırlık | idle, prepare | Yalnızca Node.js'in kendi iç işleri içindir. |
| 4. Yoklama | poll | Yeni G/Ç olayları alınır ve G/Ç callback'leri çalıştırılır (okunan dosya, gelen ağ verisi). Bekleyen başka iş yoksa döngü burada yeni bir olay gelmesini **bekler**. |
| 5. Kontrol | check | `setImmediate()` ile kaydedilmiş callback'ler. |
| 6. Kapanış callback'leri | close callbacks | `socket.on('close', …)` gibi kapanış olayları. |

Her fazın kendi **FIFO** (**first in, first out**, ilk giren ilk çıkar) kuyruğu vardır. Döngü bir faza girdiğinde o fazın kuyruğundaki callback'leri, kuyruk boşalana ya da bir üst sınıra ulaşılana kadar çalıştırır, sonra sonraki faza geçer.

Bekleyen bir zamanlayıcı, açık bir bağlantı ya da dinlenen bir olay gibi hiçbir iş kalmadığında döngü biter ve program kendiliğinden kapanır. `console.log('merhaba')` yazan bir dosyanın hemen kapanması, bir web sunucusunun ise siz durdurana kadar açık kalması bu yüzdendir: sunucu yeni bağlantıları beklediği için döngünün yapacak işi hiç bitmez.

### `process.nextTick` ve mikro görevler

İki kuyruk fazların **dışındadır** ve her callback'ten sonra boşaltılır. Otobüs benzetmesinde bunlar, her yolcu bindikten sonra şoförün baktığı iki "öncelikli" listedir:

1. **`process.nextTick` kuyruğu**: Node.js'e özgüdür. `process.nextTick(fn)` ile eklenen işler, çalışan kod biter bitmez, olay döngüsü bir adım bile ilerlemeden çalışır. Promise'lerden de önce gelir.
2. **Promise mikro görev kuyruğu** (**microtask queue**): `then`, `catch`, `finally` callback'leri, `await` sonrasında kalan kod ve `queueMicrotask` ile eklenen işler.

Node.js 11'den beri bu iki kuyruk, tarayıcıdaki davranışla uyumlu olarak **her bir** `setTimeout` ya da `setImmediate` callback'inden sonra boşaltılır. Daha önceki sürümlerde bir fazdaki bütün callback'ler bittikten sonra boşaltılıyordu. Bunu bir örnekle görelim:

```js
setTimeout(() => {
  console.log('zamanlayıcı 1')
  process.nextTick(() => console.log('  nextTick (1. zamanlayıcıdan)'))
  Promise.resolve().then(() => console.log('  Promise (1. zamanlayıcıdan)'))
}, 0)

setTimeout(() => console.log('zamanlayıcı 2'), 0)

// → zamanlayıcı 1
// →   nextTick (1. zamanlayıcıdan)
// →   Promise (1. zamanlayıcıdan)
// → zamanlayıcı 2
```

İki zamanlayıcı da aynı timers fazında çalışır. Ama birinci zamanlayıcı biter bitmez, ikincisine geçilmeden önce onun eklediği `nextTick` ve Promise işleri çalıştırılır: önce `nextTick`, sonra Promise.

### Sıralama örnekleri

Şimdi bütün araçları bir arada görelim:

```js
// siralama.cjs
console.log('1: senkron')

setTimeout(() => console.log('setTimeout'), 0)
setImmediate(() => console.log('setImmediate'))

Promise.resolve().then(() => console.log('3: Promise'))
process.nextTick(() => console.log('2: nextTick'))

console.log('1b: senkron')

// → 1: senkron
// → 1b: senkron
// → 2: nextTick
// → 3: Promise
// → setTimeout ve setImmediate: sıra garanti DEĞİL
```

Adım adım:

1. Ana dosya senkron çalışır: `1: senkron` ve `1b: senkron` yazılır. Bu sırada zamanlayıcı libuv'ye, `setImmediate` check fazının kuyruğuna, Promise callback'i mikro görev kuyruğuna, `nextTick` callback'i de nextTick kuyruğuna konur.
2. Ana dosya biter. Döngüye girmeden önce öncelikli kuyruklar boşaltılır: önce `2: nextTick`, sonra `3: Promise`. Promise satırının kodda daha önce yazıldığına dikkat edin; `nextTick` yine de önce çalışır.
3. Döngü başlar. `setTimeout` ile `setImmediate`'in sırası bir sonraki bölümde anlatılan nedenle belirsizdir.

#### `setTimeout(fn, 0)` mı, `setImmediate(fn)` mi önce?

Ana dosyada yazıldıklarında bu ikisinin sırası **belirsizdir** (**nondeterministic**). Nedeni şudur: Node.js'te `setTimeout(fn, 0)` aslında en az 1 ms'lik bir zamanlayıcıdır. Döngü ilk kez timers fazına girdiğinde:

- o 1 ms dolmuşsa `setTimeout` timers fazında hemen çalışır, `setImmediate` ise daha sonra check fazında;
- dolmamışsa timers fazında çalışacak bir şey yoktur, döngü check fazına gelince önce `setImmediate` çalışır, `setTimeout` bir sonraki tura kalır.

1 ms'nin dolup dolmadığı, programın ne kadar hızlı başladığına bağlıdır. Bunu kendiniz deneyebilirsiniz. Aşağıdaki iki satır, testlerimizde kullanılan bilgisayarda 40 çalıştırmanın 40'ında `setImmediate`'i önce yazdı. Ama sona 5 ms süren bir bekleme eklenince her seferinde `setTimeout` önce geldi, çünkü döngü başladığında 1 ms çoktan dolmuştu:

```js
setTimeout(() => console.log('setTimeout'), 0)
setImmediate(() => console.log('setImmediate'))

// Bu iki satırı eklerseniz sıra tersine döner:
// const t = Date.now()
// while (Date.now() - t < 5) {} // 5 ms boyunca meşgul ol
```

Başka bir bilgisayarda ilk durumda bile sıra değişebilir. Sonuç: kodunuz bu ikisinin sırasına **güvenmemelidir**.

Bir G/Ç callback'inin **içinde** ise sıra kesindir. G/Ç callback'leri poll fazında çalışır ve poll fazından hemen sonra check fazı gelir. Bu yüzden `setImmediate` her zaman önce çalışır; `setTimeout` bir sonraki turun timers fazını beklemek zorundadır:

```js
const fs = require('node:fs')

fs.readFile(__filename, () => {
  // Bu callback poll fazında çalışıyor.
  setTimeout(() => console.log('setTimeout'), 0)
  setImmediate(() => console.log('setImmediate'))
})

// → setImmediate
// → setTimeout
```

::: warning ES modüllerinde nextTick ile Promise'in sırası değişebilir
Yukarıdaki `siralama.cjs` örneğini `.mjs` uzantılı bir dosyada (ya da `package.json`'ında `"type": "module"` olan bir projede) çalıştırırsanız `3: Promise` satırı `2: nextTick` satırından **önce** yazılır. Node.js 24'te bu böyle gözlenmiştir. Nedeni, ES modüllerinin değerlendirilmesinin kendisinin bir Promise işi olarak yürütülmesidir: kodunuz zaten bir mikro görevin içinde çalışır ve mikro görev kuyruğu boşalmadan nextTick kuyruğuna sıra gelmez. Bu ayrıntıya güvenen kod yazmayın.
:::

::: warning `process.nextTick` ile döngüyü aç bırakmak
`process.nextTick` kuyruğu tamamen boşalmadan olay döngüsü ilerlemez. Kendini sürekli yeniden `nextTick` ile planlayan bir fonksiyon, G/Ç işlerini ve zamanlayıcıları beklemede bırakır (**I/O starvation**, G/Ç açlığı). Bunu kendiniz deneyebilirsiniz:

```js
setTimeout(() => console.log('zamanlayıcı çalıştı'), 0)

let n = 0
function zincir() {
  if (++n < 1_000_000) process.nextTick(zincir) // kendini yeniden planla
  else console.log('nextTick zinciri bitti:', n)
}
zincir()

// → nextTick zinciri bitti: 1000000
// → zamanlayıcı çalıştı
```

Zamanlayıcının süresi neredeyse hemen doldu, ama bir milyon `nextTick` işinin hepsi bitene kadar çalışamadı. Aynı zinciri `setImmediate(zincir)` ile kurarsanız önce `zamanlayıcı çalıştı` yazılır: her `setImmediate` döngünün bir turuna denk gelir ve turlar arasında diğer fazlar da sıra alır. `queueMicrotask` de mikro görev olduğu için `nextTick` ile aynı tehlikeyi taşır. Uzun bir işi parçalara bölerken `setImmediate` kullanın.
:::

::: tip Akılda tutun
Node.js'te sıra şöyledir: **senkron kod → nextTick kuyruğu → Promise mikro görevleri → döngünün fazları (timers → … → poll → check → close)**. Her callback'ten sonra yeniden önce nextTick, sonra Promise kuyrukları boşaltılır.
:::

## Olay döngüsünü engellememek

Node.js'te JavaScript kodunuz tek bir ana iş parçacığında çalışır. Lokantadaki tek garson bir masada 2 saniye oyalanırsa, o 2 saniye boyunca başka hiçbir masaya bakamaz. Aynı şekilde bir istek işleyicisi işlemciyi 2 saniye meşgul ederse, sunucu o 2 saniye boyunca **diğer bütün isteklere** yanıt veremez. Döngüyü engelleyen (**blocking**) tipik işler şunlardır:

- Bir istek işlenirken adı `Sync` ile biten fonksiyonları kullanmak: `fs.readFileSync`, `crypto.pbkdf2Sync`, `zlib.gzipSync`. Bunlar işi havuza devretmez, işi ana iş parçacığında yapar ve bitene kadar bekler.
- Çok büyük verilerle `JSON.parse` ya da `JSON.stringify` çağırmak.
- Kötü yazılmış bir düzenli ifadenin (**regular expression**, metin içinde desen arama aracı) uygun olmayan bir girdi karşısında çok uzun sürmesi. Saldırganların bunu bilerek tetiklemesine **ReDoS** (**regular expression denial of service**) denir.
- Ağır döngüler, görüntü işleme, büyük dizileri sıralama.

```js
const http = require('node:http')

http
  .createServer((req, res) => {
    // Her istekte çalışır
    if (req.url === '/agir') {
      const bitis = Date.now() + 2000
      while (Date.now() < bitis) {} // 2 saniye boyunca bütün sunucu kilitlenir
    }
    res.end('tamam')
  })
  .listen(3000) // 3000 numaralı portu dinle
```

Bu sunucuyu çalıştırıp tarayıcıda önce `http://localhost:3000/agir`, hemen ardından başka bir sekmede `http://localhost:3000/` adresini açarsanız, ikinci istek de 2 saniye bekler. Oysa ikinci istek hiçbir ağır iş yapmıyordur; sadece garsonun boşalmasını beklemek zorundadır.

Çözüm yolları:

| Araç | Ne zaman kullanılır? |
| --- | --- |
| `node:worker_threads` | İşlemciyi yoğun kullanan JavaScript işini aynı süreç içinde ayrı bir iş parçacığına taşımak için. Her worker'ın kendi V8 örneği (**isolate**) ve kendi olay döngüsü vardır; `SharedArrayBuffer` ile bellek paylaşabilir. |
| `node:child_process` | Ayrı bir program ya da betik çalıştırmak için: `spawn`, `exec`, `execFile` ve Node.js betikleri için ana süreçle mesajlaşabilen `fork`. |
| `node:cluster` | Aynı sunucuyu işlemci çekirdeği sayısı kadar süreçte çalıştırıp hepsinin aynı portu paylaşmasını sağlamak için. Lokantaya yeni garsonlar almak gibidir. |
| İşi bölmek | Uzun bir döngüyü `setImmediate` ile parçalara ayırıp araya G/Ç işlerinin girmesine fırsat vermek için. |

Aşağıda Fibonacci dizisinin 40. sayısı, bilerek yavaş bir yöntemle bir worker'da hesaplanıyor. Ana iş parçacığı bu sırada serbesttir:

```js
// ana.mjs
import { Worker } from 'node:worker_threads'

// fib.mjs dosyasını ayrı bir iş parçacığında başlat ve ona 40 değerini ver
const worker = new Worker(new URL('./fib.mjs', import.meta.url), { workerData: 40 })
worker.on('message', (sonuc) => console.log('Sonuç:', sonuc))

console.log('Ana iş parçacığı serbest')

// → Ana iş parçacığı serbest
// → Sonuç: 102334155
```

```js
// fib.mjs
import { parentPort, workerData } from 'node:worker_threads'

const fib = (n) => (n < 2 ? n : fib(n - 1) + fib(n - 2))
parentPort.postMessage(fib(workerData)) // sonucu ana iş parçacığına gönder
```

`Ana iş parçacığı serbest` satırı sonuçtan önce yazılır: ana dosya worker'ı başlatır ve beklemeden devam eder. Worker hesabı bitirince `postMessage` ile sonucu gönderir ve ana taraftaki `message` dinleyicisi çalışır.

## Modül sistemleri

Büyük bir programı tek dosyaya yazmak yerine parçalara bölersiniz. Her parçaya **modül** (**module**) denir. Bir modül bazı değerleri dışarıya verir (**export**), başka bir modül bunları içeri alır (**import**). Node.js iki modül sistemini birlikte destekler.

### CommonJS (CJS)

Node.js'in 2009'dan beri kullandığı sistemdir. Dışarı vermek için `module.exports`, içeri almak için `require()` kullanılır:

```js
// matematik.cjs
function topla(a, b) {
  return a + b
}
module.exports = { topla } // topla fonksiyonunu dışarı ver
```

```js
// uygulama.cjs
const { topla } = require('./matematik.cjs') // matematik.cjs'ten topla'yı al
console.log(topla(2, 3))           // → 5
console.log(__dirname, __filename) // bu dosyanın klasörü ve tam yolu
```

- `require()` **senkron** çalışır: modül yüklenip çalıştırılana kadar bir sonraki satıra geçilmez. Yüklenen modül önbelleğe alınır (`require.cache`); aynı modülü ikinci kez `require` ettiğinizde yeniden çalıştırılmaz.
- Node.js her CommonJS modülünü görünmez bir fonksiyonun içine sarar (**module wrapper**). `exports`, `require`, `module`, `__filename` ve `__dirname` bu fonksiyonun parametreleridir. Bu yüzden her dosyada kullanılabilirler ama gerçek küresel değişkenler değildirler.

### ES modülleri (ESM)

ECMAScript 2015 ile dile eklenen standart modül sistemidir; tarayıcılarda da aynı biçimde çalışır. Dışarı vermek için `export`, içeri almak için `import` kullanılır:

```js
// matematik.mjs
export function topla(a, b) {
  return a + b
}
```

```js
// uygulama.mjs
import { topla } from './matematik.mjs'
import { readFile } from 'node:fs/promises'

console.log(topla(2, 3)) // → 5
console.log(import.meta.dirname, import.meta.filename) // bu dosyanın klasörü ve tam yolu

// Üst düzey await: bir fonksiyonun içinde olmadan beklenebilir
const icerik = await readFile(new URL('./veri.txt', import.meta.url), 'utf8')
```

Node.js bir dosyanın hangi sistemi kullandığına şöyle karar verir:

| Durum | Sistem |
| --- | --- |
| `.mjs` uzantısı | ESM |
| `.cjs` uzantısı | CommonJS |
| `.js` + en yakın `package.json` içinde `"type": "module"` | ESM |
| `.js` + `"type"` alanı yok ya da `"type": "commonjs"` | CommonJS. `"type"` hiç yazılmamışsa yeni sürümler dosyada `import`/`export` görünce onu ESM olarak yeniden dener. |

Önemli farklar:

- ESM'de göreli içe aktarmalarda **dosya uzantısı zorunludur**: `import './matematik.js'` yazmalısınız, `import './matematik'` çalışmaz.
- ESM'de `__dirname` ve `__filename` yoktur. Yerine `import.meta.dirname` ve `import.meta.filename` (v20.11 ve v21.2'den beri) ya da `import.meta.url` kullanılır.
- ESM, CommonJS modüllerini `import` ile yükleyebilir.
- **`require(esm)`**: CommonJS içinden ES modüllerini `require()` ile yükleyebilme. Node.js 23'te varsayılan olarak açıldı ve bayrak gerektirmeden v22.12 ile v20.19'a da taşındı. Üst düzey `await` içeren modüller bu yolla yüklenemez, çünkü `require` senkron çalışır ve beklemeyi bilmez.

### `node:` öneki

Node.js ile birlikte gelen modülleri `node:` önekiyle içe aktarmak, npm'deki aynı adlı bir paketle karışmalarını önler ve kodu okuyana "bu Node.js'in yerleşik modülü" der:

```js
import fs from 'node:fs'
import { setTimeout as bekle } from 'node:timers/promises' // Promise döndüren setTimeout

await bekle(1000) // 1 saniye bekler
```

`node:test`, `node:sqlite` ve `node:sea` gibi bazı yeni modüller **yalnızca** önekle kullanılabilir; `require('test')` yazarsanız Node.js modülü bulamaz.

## Çekirdek modüller

Node.js ile birlikte gelen ve kurulum gerektirmeyen başlıca modüller:

| Modül | Görevi |
| --- | --- |
| `node:fs` / `node:fs/promises` | Dosya sistemi: okuma, yazma, klasörler, değişiklikleri izleme (`fs.watch`). |
| `node:path` | Dosya yollarını birleştirme ve ayrıştırma; işletim sistemine göre `/` ya da `\` ayracını kullanır. |
| `node:http` / `node:https` | HTTP ve HTTPS sunucusu ve istemcisi. |
| `node:events` | `EventEmitter`: Node.js API'lerinin çoğunun temelindeki olay yayıcı sınıf. |
| `node:stream` | Akışlar (**streams**): veriyi bir seferde değil parça parça işleyen Readable, Writable, Duplex ve Transform akışları. |
| `node:buffer` | `Buffer`: ham ikili veri (**binary data**). `Uint8Array`'in bir alt sınıfıdır. |
| `node:crypto` | Özet (**hash**), HMAC, şifreleme, rastgele sayılar, Web Crypto API. |
| `node:os` | İşletim sistemi bilgisi: işlemci sayısı, bellek, bilgisayarın adı. |
| `node:url` | URL ayrıştırma; `fileURLToPath`, `pathToFileURL`. |
| `node:util` | `promisify`, `inspect`, `parseArgs`, `styleText` gibi yardımcılar. |
| `node:child_process` | Alt süreç başlatma. |
| `node:worker_threads` | İş parçacıkları. |
| `node:timers` / `node:timers/promises` | Zamanlayıcılar ve Promise döndüren sürümleri. |
| `node:test` | Yerleşik test çalıştırıcısı. |
| `node:sqlite` | Yerleşik SQLite veritabanı istemcisi. |

## Küresel nesneler

Node.js'te küresel nesne `globalThis`'tir (eski adıyla `global`). Tarayıcıdaki `window` ve `document` **yoktur**, çünkü ortada bir pencere ya da web sayfası yoktur.

| Küresel | Açıklama |
| --- | --- |
| `process` | Çalışan program (süreç) hakkında bilgi ve denetim: `process.argv` (komut satırı argümanları), `process.env` (ortam değişkenleri), `process.exit()`, `process.cwd()`, `process.memoryUsage()`, `process.versions`. |
| `Buffer` | İkili veri sınıfı. |
| `globalThis` | Her ortamda küresel nesneyi veren standart ad (ES2020). |
| `setTimeout`, `setInterval`, `setImmediate` | Zamanlayıcılar; `setImmediate` Node.js'e özgüdür. Node.js'te `setTimeout` bir `Timeout` nesnesi döndürür (tarayıcıda bir sayı döner). |
| `queueMicrotask`, `structuredClone` | Mikro görev ekleme ve derin kopyalama. |
| `fetch`, `Request`, `Response`, `Headers`, `FormData` | Tarayıcıyla uyumlu HTTP istemcisi (undici tabanlı). |
| `URL`, `URLSearchParams`, `TextEncoder`, `TextDecoder`, `AbortController`, `crypto`, `WebSocket` | Tarayıcılarla ortak Web API'leri. |

```js
console.log(typeof window)         // → 'undefined'
console.log(typeof document)       // → 'undefined'
console.log(process.versions.node) // → örneğin '24.22.3'
console.log(process.versions.v8)   // Node.js'in içindeki V8 sürümü
```

## npm ve `package.json`

Node.js kurulumuyla birlikte **npm** (Node Package Manager) de gelir. npm iki şeyin adıdır: başkalarının yazdığı kod paketlerini projenize indiren bir komut satırı aracı ve bu paketlerin tutulduğu, dünyanın en büyük açık kaynak paket deposu olan **npm registry**.

Her Node.js projesinin kökünde, projeyi tanıtan bir `package.json` dosyası bulunur:

```json
{
  "name": "ornek-uygulama",
  "version": "1.0.0",
  "type": "module",
  "main": "./src/index.js",
  "scripts": {
    "start": "node src/index.js",
    "dev": "node --watch src/index.js",
    "test": "node --test"
  },
  "dependencies": {
    "express": "^5.1.0"
  },
  "devDependencies": {
    "typescript": "^5.9.0"
  },
  "engines": {
    "node": ">=22"
  }
}
```

| Kavram | Açıklama |
| --- | --- |
| `package.json` | Paketin kimliği: adı, sürümü, modül tipi (`"type"`), çalıştırılabilir komutları (`"scripts"`), bağımlılıkları ve desteklediği Node.js sürümleri (`"engines"`). |
| `dependencies` / `devDependencies` | Program çalışırken gereken paketler / yalnızca geliştirme sırasında gereken paketler (derleyiciler, test araçları). |
| `package-lock.json` | Kurulan her paketin tam sürümünü kaydeder. Böylece ekipteki herkes birebir aynı paketleri kurar. Depoya (git) eklenmelidir. |
| `node_modules` | Paketlerin indirildiği klasör. `require` ve `import`, aradıkları paketi bulundukları klasörden başlayıp yukarı doğru `node_modules` klasörlerinde arar. |
| `npx` | Bir paketin komutunu, kurulu değilse indirip, kuruluysa yerel `node_modules/.bin` içinden çalıştırır: `npx vitepress dev docs`. |
| Anlamsal sürümleme | **Semantic Versioning** (semver): `MAJOR.MINOR.PATCH`, yani `büyük.küçük.yama`. Büyük sürüm uyumsuz değişiklik, küçük sürüm yeni özellik, yama hata düzeltmesi demektir. `^5.1.0`, "5.x içinde 5.1.0 ya da daha yeni" anlamına gelir. |

```sh
npm init -y          # package.json oluşturur
npm install express  # express'i indirir ve dependencies'e ekler
npm install -D vite  # vite'ı indirir ve devDependencies'e ekler
npm ci               # package-lock.json'a birebir uyarak temiz kurulum yapar (CI sunucuları için)
npm run dev          # scripts içindeki "dev" komutunu çalıştırır
```

pnpm, Yarn ve Bun da aynı registry'yi kullanan alternatif paket yöneticileridir.

## Modern yerleşik özellikler

Son sürümlerde Node.js, eskiden ayrı paketlerle yapılan birçok işi kendisi yapar hale geldi:

| Özellik | Kullanım | Durum |
| --- | --- | --- |
| `fetch` | `await fetch('https://…')` | v18'de deneysel olarak geldi, v21'de kararlı oldu. |
| Test çalıştırıcısı | `import { test } from 'node:test'`, `node --test` | v18'de geldi, v20'de kararlı oldu. |
| İzleme modu | `node --watch app.js` | Dosya değişince programı yeniden başlatır. v18.11'de geldi, v22'de kararlı oldu. |
| `.env` dosyası | `node --env-file=.env app.js` | Ortam değişkenlerini bir dosyadan okur; `dotenv` paketine gerek bırakmaz. v20.6'da geldi. |
| İzin modeli | `node --permission --allow-fs-read=./veri app.js` | Programın dosya sistemine, alt süreçlere ve worker'lara erişimini kısıtlar. v20'de `--experimental-permission` adıyla geldi; v23.5 ve v22.13'ten beri `--permission` adıyla kararlıdır. |
| WebSocket istemcisi | `new WebSocket('wss://…')` | v22'den beri küresel. |
| SQLite | `import { DatabaseSync } from 'node:sqlite'` | v22.5'te eklendi; kararlılık durumunu belgelerden kontrol edin. |
| TypeScript tip silme | `node app.ts` | **Type stripping**: TypeScript dosyasındaki tip bilgilerini silip kalanı JavaScript olarak çalıştırır. v22.6'da `--experimental-strip-types` bayrağıyla geldi; v23.6 ve v22.18'den beri bayraksız çalışır. Yalnızca silinebilen sözdizimi desteklenir (`enum`, `namespace` gibi JavaScript kodu üreten yapılar hariç) ve tip denetimi yapılmaz. |
| REPL | `node` | Komutları tek tek yazıp sonucunu hemen gördüğünüz etkileşimli kabuk: `.help`, `.editor`, `.exit`; son sonuç `_` değişkenindedir. |

```js
// toplam.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'

test('topla iki sayıyı toplar', () => {
  assert.equal(2 + 3, 5) // eşit değilse test başarısız olur
})
```

```ts
// selam.ts: Node.js 22.18+ ya da 23.6+ ile doğrudan çalışır
function selam(ad: string): string {
  return `Merhaba, ${ad}!`
}
console.log(selam('Node.js'))
```

```sh
node selam.ts
# → Merhaba, Node.js!
```

`ad: string` ve `: string` kısımları TypeScript tip bilgileridir. Node.js bunları siler ve kalan kodu çalıştırır; tiplerin doğru olup olmadığını denetlemez. TypeScript ile ilişki için [JavaScript ve TypeScript ilişkisi](./javascript-and-typescript) konusuna bakın.

## Sürüm takvimi

Node.js sürümleri `MAJOR.MINOR.PATCH` biçimindedir. Node.js 26'ya kadar geçerli olan modelde:

- Her yıl iki ana sürüm (**major release**) çıkar: Nisan'da çift numaralı, Ekim'de tek numaralı.
- Her yeni ana sürüm yaklaşık 6 ay boyunca **Current** durumundadır: en yeni özellikler gelir, uyumsuz (kırıcı) değişiklikler olabilir.
- **Tek numaralı** sürümler LTS olmaz; kısa bir süre sonra desteği biter.
- **Çift numaralı** sürümler Ekim'de **LTS**'e (**Long-Term Support**, uzun süreli destek) geçer. Önce yaklaşık 12 ay **Active LTS** dönemi (hata düzeltmeleri ve geriye uyumlu iyileştirmeler), ardından yaklaşık 18 ay **Maintenance LTS** dönemi (yalnızca kritik hata ve güvenlik düzeltmeleri) gelir. Toplam LTS desteği yaklaşık 30 aydır.
- LTS sürümlerin kod adları vardır: Node.js 20 "Iron", Node.js 22 "Jod", Node.js 24 "Krypton", Node.js 26 "Lithium".

<NodeReleaseDiagram />

### Yeni model: yılda tek ana sürüm

Node.js projesi sürüm takvimini değiştirdiğini duyurdu:

- **Node.js 26** (Mayıs 2026), eski tek/çift modelinin **son** sürüm hattıdır. Takvime göre 28 Ekim 2026'da LTS'e geçti ve Nisan 2029'a kadar desteklenecek.
- **Node.js 27**'den itibaren her yıl **tek** ana sürüm çıkar: Ekim'de bir **alfa** dönemi başlar, ana sürüm Nisan'da yayımlanır ve Ekim'de LTS'e geçer. Böylece **her sürüm LTS** olur ve tek/çift ayrımı ortadan kalkar. Eskiden tek numaralı sürümlerin gördüğü "erken deneme" işini artık alfa sürümleri görür.
- Node.js 27 için takvim: alfa dönemi Ekim 2026'da başlıyor, 27.0.0 Nisan 2027'de, LTS'e geçiş Ekim 2027'de, destek sonu Nisan 2030'da. İlk Current sürümden destek sonuna kadar toplam süre yaklaşık 36 aydır; bunun 30 ayı LTS'tir.
- Proje takvimin değişebileceğini belirtir. Kesin tarihlerin kaynağı, Node.js'in Release deposundaki `schedule.json` dosyasıdır.

### Kasım 2026 itibarıyla durum (takvime göre)

| Sürüm | Durum | Destek sonu |
| --- | --- | --- |
| Node.js 26 "Lithium" | Active LTS (28 Ekim 2026'dan beri) | 30 Nisan 2029 |
| Node.js 24 "Krypton" | Maintenance LTS (20 Ekim 2026'dan beri) | 30 Nisan 2028 |
| Node.js 22 "Jod" | Maintenance LTS | 30 Nisan 2027 |
| Node.js 20 "Iron" | Desteği bitti | 30 Nisan 2026 |

Güncel durumu her zaman [nodejs.org/en/about/previous-releases](https://nodejs.org/en/about/previous-releases) sayfasından kontrol edin. Bu projenin kökündeki `.nvmrc` dosyası Node.js 24'ü belirtir.

::: warning Üretimde Current sürüm kullanmayın
Current sürümler yeni özellikleri ilk alan ve kırıcı değişiklik içerebilen sürümlerdir. Gerçek kullanıcılara hizmet veren (**production**) sunucularda her zaman Active ya da Maintenance LTS durumundaki bir sürüm kullanın ve destek sonu yaklaşan sürümleri zamanında yükseltin. Desteği biten sürümler güvenlik düzeltmesi almaz.
:::

```sh
node --version       # → v24.x.x
nvm install --lts    # en güncel LTS sürümünü kurar (nvm sürüm yöneticisiyle)
nvm use              # .nvmrc dosyasındaki sürüme geçer
```

## Node.js, Deno ve Bun

Node.js tek sunucu tarafı JavaScript çalışma zamanı değildir. Ayrıntılı bakış için [Server-Side JavaScript](./server-side-javascript) ve [JavaScript çalışma ortamları](./environments) konularına bakın.

| | Node.js | Deno | Bun |
| --- | --- | --- | --- |
| İlk sürüm | 2009 | 1.0: Mayıs 2020 · 2.0: Ekim 2024 | 1.0: Eylül 2023 |
| JavaScript motoru | V8 | V8 | JavaScriptCore |
| Çalışma zamanının yazıldığı dil | C++ ve JavaScript (libuv: C) | Rust (Tokio) | Zig ve C++ |
| TypeScript | Tip silme ile doğrudan çalıştırma (v22.18+/v23.6+), tip denetimi yok | Yerleşik; `deno check` ile tip denetimi | Yerleşik çeviri, tip denetimi yok |
| Paket yönetimi | npm (pnpm, Yarn) | `deno add`, JSR, `npm:` belirteçleri ve `package.json` desteği | `bun install` (npm uyumlu) |
| Web standardı API'ler | `fetch`, Web Streams, `WebSocket`, Web Crypto… sonradan eklendi | Tasarımın merkezinde | Geniş destek |
| İzinler | Varsayılan olarak tam erişim; isteğe bağlı `--permission` | Varsayılan olarak **kapalı**: `--allow-net`, `--allow-read` gibi bayraklarla açılır | Varsayılan olarak tam erişim |
| Yerleşik araçlar | Test, izleme modu, `.env` | Biçimlendirici, kod denetleyici (linter), test, paketleyici | Paket yöneticisi, test, paketleyici |

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Çalışma zamanı | Runtime | Motor + sistem API'leri + olay döngüsü. |
| Giriş/çıkış (G/Ç) | Input/output (I/O) | Programın dış dünyayla veri alışverişi: dosya, ağ, veritabanı. |
| Engellemeyen G/Ç | Non-blocking I/O | G/Ç işi sürerken programın beklemeden başka işe geçmesi. |
| Olay güdümlü | Event-driven | Programın akışının gelen olaylara göre ilerlemesi. |
| Geri çağırma fonksiyonu | Callback | Bir iş bitince çağrılmak üzere verilen fonksiyon. |
| İş parçacığı | Thread | Bir program içindeki bağımsız çalışma akışı. |
| Bağlamalar | Bindings | JavaScript'ten C/C++ koduna köprü kuran katman. |
| Yerel eklenti | Native addon | Node-API ile yazılmış, derlenmiş C/C++ modülü. |
| İş parçacığı havuzu | Thread pool | libuv'nin engelleyen işleri yürüttüğü, varsayılan olarak 4 iş parçacıklı yardımcı grubu. |
| Faz | Phase | Olay döngüsü turunun her bir aşaması: timers, poll, check… |
| Tur | Tick | Olay döngüsünün bir tam dönüşü. |
| Mikro görev kuyruğu | Microtask queue | Promise devamlarının ve `queueMicrotask` işlerinin kuyruğu. |
| Belirsiz | Nondeterministic | Her çalıştırmada aynı sonucu vermesi garanti olmayan. |
| G/Ç açlığı | I/O starvation | Sürekli eklenen işler yüzünden G/Ç callback'lerinin hiç sıra alamaması. |
| Engelleyen | Blocking | Bitene kadar iş parçacığını meşgul eden, başka işin araya girmesine izin vermeyen. |
| Modül | Module | Değerleri dışarı veren ve başka modüllerden değer alabilen kod dosyası. |
| Modül sarmalayıcısı | Module wrapper | CommonJS modüllerini saran ve `require`, `module` gibi değişkenleri veren fonksiyon. |
| Uzun süreli destek | Long-Term Support (LTS) | Uzun süre hata ve güvenlik düzeltmesi alan sürüm hattı. |
| Anlamsal sürümleme | Semantic Versioning (semver) | `MAJOR.MINOR.PATCH` sürüm numaralandırma kuralı. |
| Tip silme | Type stripping | TypeScript tip bilgilerinin silinerek kodun JavaScript olarak çalıştırılması. |
| Çatallama | Fork | Bir projenin kodundan bağımsız yeni bir proje türetilmesi. |

## Özet

::: tip Özet
- Node.js, V8 motorunu libuv ve OpenSSL, llhttp, c-ares, zlib, undici gibi kütüphanelerle birleştirerek JavaScript'i işletim sistemi üzerinde çalıştırır. 2009'da Ryan Dahl tarafından tanıtıldı; bugün OpenJS Foundation projesidir.
- Temel fikir engellemeyen G/Ç'dir: tek garson gibi, JavaScript hiçbir işin bitmesini beklemez; bekleme işini libuv yapar, sonuç hazır olunca callback çalışır.
- libuv ağ işlerini işletim sisteminin haber verme mekanizmalarıyla (epoll, kqueue, IOCP), dosya, `dns.lookup`, ağır şifreleme ve zlib işlerini varsayılan olarak 4 iş parçacıklı havuzla yürütür.
- Olay döngüsünün altı fazı vardır: **timers → pending callbacks → idle/prepare → poll → check → close callbacks**. Her callback'ten sonra önce `process.nextTick`, sonra Promise mikro görev kuyruğu boşaltılır.
- Ana dosyada `setTimeout(0)` ile `setImmediate`'in sırası belirsizdir; bir G/Ç callback'inin içinde `setImmediate` her zaman önce çalışır.
- JavaScript tek iş parçacığında çalışır. Uzun senkron işler bütün sunucuyu kilitler; işlemciyi yoğun kullanan işleri `worker_threads`, `child_process` ya da `cluster` ile döngünün dışına taşıyın.
- CommonJS (`require`) ve ES modülleri (`import`) birlikte desteklenir; çekirdek modülleri `node:` önekiyle kullanın.
- Üretimde LTS sürüm kullanın. Node.js 26 eski modelin son hattıdır; Node.js 27'den itibaren yılda bir ana sürüm çıkar ve her sürüm LTS olur.
:::

## Kaynaklar

- [Node.js: The Node.js Event Loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick)
- [Node.js: Don't Block the Event Loop (or the Worker Pool)](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop)
- [Node.js: Understanding process.nextTick()](https://nodejs.org/en/learn/asynchronous-work/understanding-processnexttick)
- [Node.js belgeleri: Modules (CommonJS ve ECMAScript modules)](https://nodejs.org/api/modules.html)
- [Node.js belgeleri: Running TypeScript natively](https://nodejs.org/en/learn/typescript/run-natively)
- [Node.js: Previous Releases ve sürüm durumu](https://nodejs.org/en/about/previous-releases)
- [Node.js blog: Evolving the Node.js Release Schedule](https://nodejs.org/en/blog/announcements/evolving-the-nodejs-release-schedule)
- [nodejs/Release: schedule.json](https://github.com/nodejs/Release/blob/main/schedule.json)
- [libuv belgeleri: Design overview](https://docs.libuv.org/en/v1.x/design.html)
- [Deno](https://deno.com/) ve [Bun](https://bun.sh/)
