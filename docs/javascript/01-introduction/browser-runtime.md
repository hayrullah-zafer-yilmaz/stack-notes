---
title: Browser Runtime
description: Tarayıcı çalışma zamanı nasıl çalışır? Çok süreçli mimari, ana iş parçacığı, HTML Standardı'ndaki olay döngüsü, görevler, mikro görevler, render fırsatları, worker'lar ve güvenlik sınırları; adım adım örneklerle.
---

# Browser Runtime

Tarayıcı çalışma zamanı (**browser runtime**), JavaScript motorunu sayfayı ekrana çizen bileşenlerle ve Web API'leriyle (sayfa öğeleri, ağ, zamanlayıcılar, depolama…) birleştiren ortamdır. Bir web sayfasındaki her JavaScript satırı bu ortamın kurallarına göre, belirli bir sırayla ve çoğunlukla tek bir iş parçacığında çalışır. Bu sayfa o kuralları adım adım açıyor: tarayıcının hangi parçalardan oluştuğunu, kodunuzun nerede çalıştığını ve olay döngüsünün bir "turda" neler yaptığını.

Bu sayfa, [JavaScript Runtime](./javascript-runtime) sayfasındaki olay döngüsü, görev ve mikro görev kavramlarının üzerine kurulur. O sayfayı henüz okumadıysanız önce onu okumanızı öneririz.

::: info Bu konuda
- Tarayıcının iki motoru: render motoru ve JavaScript motoru (Blink + V8, Gecko + SpiderMonkey, WebKit + JavaScriptCore)
- Chromium'un çok süreçli mimarisi, sandbox ve site izolasyonu
- Ana iş parçacığı, compositor ve raster iş parçacıkları
- HTML Standardı'na göre olay döngüsünün adımları: görev, mikro görev kontrol noktası, render fırsatı, boşta zaman
- Görev kaynakları, zamanlayıcıların ayrıntıları ve mikro görevler
- Uzun görevler, INP ve işi bölme teknikleri (`scheduler.yield()`, `scheduler.postTask()`)
- Web Worker, Service Worker ve worklet'ler
- Güvenlik: sandbox, aynı köken politikası ve çapraz köken izolasyonu
- Çalışma zamanını DevTools Performance paneliyle gözlemleme
:::

## Tarayıcının iki motoru

Bir web sayfası üç dilden oluşur: içeriği ve yapıyı **HTML**, görünümü **CSS**, davranışı **JavaScript** belirler. Tarayıcı bunları işlemek için içinde birlikte çalışan iki ana motor taşır:

- **Render motoru** (**rendering engine**, **browser engine** de denir): HTML'i okur ve sayfanın öğelerinden bir ağaç kurar. Bu ağaca **DOM** (**Document Object Model**) denir; JavaScript sayfayı bu ağaç üzerinden okur ve değiştirir. Render motoru ayrıca CSS kurallarını çözümler, her öğenin stilini hesaplar, öğelerin sayfadaki yerini ve boyutunu belirler (**yerleşim**, **layout**) ve sonunda pikselleri boyar (**paint**).
- **JavaScript motoru** (**JavaScript engine**): JavaScript kodunu ayrıştırır, yorumlar, sık çalışan kısımları derler ve çalıştırır. İç yapısı [JavaScript Engine](./javascript-engine) sayfasında anlatılır.

İkisi birbirine bağlıdır. Render motoru JavaScript motorunu kendi içine **gömer** (**embed**) ve DOM nesnelerini JavaScript'e "bağlar" (**bindings**). Siz `document.querySelector('h1')` yazdığınızda bu çağrı JavaScript motorunun dışına çıkar, render motorunun C++ ile yazılmış koduna ulaşır ve sonucu size bir JavaScript nesnesi olarak getirir.

| Tarayıcı | Render motoru | JavaScript motoru |
| --- | --- | --- |
| Google Chrome, Microsoft Edge, Opera, Brave, Vivaldi | Blink | V8 |
| Mozilla Firefox | Gecko | SpiderMonkey |
| Apple Safari | WebKit | JavaScriptCore (JSC) |

iOS ve iPadOS'ta Apple uzun yıllar boyunca bütün tarayıcıların WebKit kullanmasını şart koştu. Bu yüzden oradaki Chrome ya da Firefox da aslında WebKit ve JavaScriptCore ile çalışır. Son yıllarda bazı bölgelerde (örneğin Avrupa Birliği'nde) yasal düzenlemeler nedeniyle başka motorlara izin verilmeye başlandı.

::: tip Motor ile çalışma zamanı farkı
V8 hem Chrome'da hem Node.js'te çalışır, ama `document` yalnızca Chrome'da vardır. Çünkü `document`'ı motor değil, motorun etrafındaki çalışma zamanı (burada Blink) sağlar.
:::

## Çok süreçli mimari

Bir **süreç** (**process**), işletim sisteminde kendi ayrı belleğiyle çalışan bir programdır. İki süreç birbirinin belleğine doğrudan erişemez.

Eski tarayıcılarda bütün sekmeler tek bir süreçte çalışırdı. Bir sekmedeki hata ya da sonsuz döngü bütün tarayıcıyı çökertirdi. Google Chrome 2008'de **çok süreçli mimari** (**multi-process architecture**) ile çıktı: sekmeleri ve tarayıcının farklı işlerini ayrı süreçlere böldü. Bu model bugün bütün büyük tarayıcıların temelidir.

Bunu bir apartmana benzetebilirsiniz. Her site ayrı bir dairede oturur. Bir dairede yangın çıkarsa (sayfa çökerse) yalnızca o daire etkilenir; diğer daireler ve apartman yönetimi çalışmaya devam eder. Apartman yönetimi de **tarayıcı sürecidir**.

<BrowserProcessesDiagram />

Chromium'daki başlıca süreçler şunlardır (Chromium, Chrome'un ve Edge, Opera, Brave gibi tarayıcıların temelini oluşturan açık kaynaklı projedir):

| Süreç | İngilizce | Görevi |
| --- | --- | --- |
| Tarayıcı süreci | Browser process | Adres çubuğu, sekmeler, yer imleri ve izinler gibi arayüzü yönetir; diğer süreçleri başlatır ve denetler. Disk ve ağ gibi ayrıcalıklı işlere yalnızca bu taraf ve ilgili servisler erişir. |
| Renderer süreci | Renderer process | Bir sitenin sayfalarını çalıştırır: HTML ayrıştırma, JavaScript, stil, yerleşim, boyama. Kısıtlı bir **sandbox** içinde çalışır. |
| GPU süreci | GPU process | Bütün renderer'lardan gelen çizim komutlarını ekran kartına iletir ve son görüntüyü birleştirir. |
| Ağ servisi | Network service | HTTP istekleri, HTTP önbelleği (**HTTP cache**), çerezler, DNS sorguları. |
| Yardımcı süreçler | Utility processes | Ses, video çözme (**decoding**), veri ayrıştırma gibi riskli ya da yalıtılması gereken işler. |
| Eklenti süreçleri | Extension processes | Tarayıcı eklentilerinin arka plan kodu. |

Süreçler birbirinin belleğine dokunamadığı için birbirlerine mesaj göndererek konuşur. Buna **süreçler arası iletişim** (**inter-process communication**, IPC) denir. Chromium'da bunun için Mojo adlı bir altyapı kullanılır.

### Sandbox ve site izolasyonu

- **Sandbox** (kum havuzu): Renderer süreçleri işletim sisteminin koyduğu sıkı kısıtlarla çalışır. Doğrudan dosya açamaz, kendi başına ağ bağlantısı kuramaz; bunları tarayıcı sürecinden istemek zorundadır. Bir saldırgan renderer'daki bir güvenlik açığını kullanmayı başarsa bile bilgisayarınıza ulaşmak için ikinci bir açık bulup sandbox'tan kaçması (**sandbox escape**) gerekir. Apartman benzetmesinde: daireden binanın dışına açılan kapının anahtarı dairede değildir.
- **Site izolasyonu** (**site isolation**): Farklı sitelerin sayfaları farklı renderer süreçlerinde çalışır. `a.com`'daki bir sayfanın içine gömülü bir `iframe` `b.com`'dan geliyorsa o çerçeve de ayrı bir süreçte çalışır (**out-of-process iframe**, OOPIF). Böylece kötü niyetli bir site, aynı sekmede açık olan başka bir sitenin verisini bellekten okuyamaz. Chrome'da masaüstünde 2018'de, Chrome 67 civarında, Spectre işlemci açıklarına karşı bir önlem olarak varsayılan hale geldi.
- Firefox çok süreçli yapıya Electrolysis (e10s) projesiyle, site izolasyonuna ise **Fission** projesiyle geçti; Fission 2021'in sonunda masaüstünde varsayılan oldu. Safari'deki WebKit de sayfa içeriğini (WebContent), ağı ve GPU işlerini ayrı süreçlerde çalıştırır.

::: warning Çok süreç, çok iş parçacıklı JavaScript demek değildir
Tarayıcının çok sayıda süreci ve iş parçacığı olsa da bir sayfadaki JavaScript kodunuz o sayfanın **ana iş parçacığında**, tek başına çalışır. Kodunuzu paralel çalıştırmak istiyorsanız bunu açıkça bir Worker başlatarak yapmanız gerekir (aşağıda).
:::

## Ana iş parçacığı ve yardımcıları

Bir süreç kendi içinde birden çok **iş parçacığı** (**thread**) çalıştırabilir. İş parçacıkları aynı süreç içinde aynı anda yürüyen ayrı çalışma akışlarıdır. Bir renderer sürecinde başlıca şu iş parçacıkları vardır:

- **Ana iş parçacığı** (**main thread**): HTML ayrıştırma, DOM'u kurma, **JavaScript'inizin çalıştırılması**, stil hesaplama, yerleşim, boyama listesinin hazırlanması ve olay işleyicilerinin (**event handlers**) çağrılması burada yapılır. Hepsi aynı iş parçacığını paylaşır; biri uzun sürerse diğerleri bekler.
- **Compositor iş parçacığı** (**compositor thread**): Sayfayı üst üste duran katmanlara (**layers**) ayırır ve birleştirir. Sayfayı kaydırma (**scrolling**) ile yalnızca `transform` ve `opacity` değiştiren animasyonları ana iş parçacığını beklemeden yürütebilir. Bu yüzden ana iş parçacığı meşgulken bile bazı sayfalar kaydırılabilir.
- **Raster iş parçacıkları** (**raster threads**): Katmanları küçük karolara (**tiles**) bölüp piksellere dönüştürür (**rasterization**). Sonuç GPU sürecine gönderilir.
- Bunlara ek olarak ağdan gelen veriyi, ses ve video işlerini ve Worker'ları yürüten başka iş parçacıkları da vardır.

Bu yapının pratik sonucu çok önemlidir. Bir düğmeye tıklandığında çalışan kodunuz ana iş parçacığını 300 ms meşgul ederse, o 300 ms boyunca başka tıklamalar işlenmez, metin kutusuna yazılan harfler görünmez ve ekran güncellenmez. Kullanıcı sayfanın "donduğunu" hisseder.

::: tip Akılda tutun
Tarayıcı çalışma zamanını anlamak, büyük ölçüde **ana iş parçacığını nasıl boş tutacağınızı** anlamaktır. JavaScript'iniz, sayfanın çizimiyle ve kullanıcının tıklamalarıyla aynı iş parçacığını paylaşır.
:::

## Olay döngüsü: HTML Standardı'na göre

JavaScript dilinin standardı (ECMAScript) zamanlayıcıları, tıklamaları ya da ekranı tanımlamaz. Tarayıcıdaki **olay döngüsü** (**event loop**), WHATWG adlı kuruluşun yayımladığı **HTML Standardı**'nda tanımlanır. Standart her pencere için bir olay döngüsü öngörür (aynı kökenden açılan pencereler bir döngüyü paylaşabilir). Her Worker'ın da kendi olay döngüsü vardır.

Önce bir kavram: Ekranlar görüntüyü saniyede belirli sayıda yeniler. 60 Hz bir ekran saniyede 60 kez, yani yaklaşık **16,7 ms**'de bir yeni bir **kare** (**frame**) gösterir. Tarayıcının yeni bir kare çizebileceği bu anlara **render fırsatı** (**rendering opportunity**) denir.

<BrowserEventLoopDiagram />

Olay döngüsünün bir turu kabaca şu adımlardan oluşur:

1. **Bir görev seç ve çalıştır.** Tarayıcı, içinde çalıştırılmayı bekleyen iş olan görev kuyruklarından (**task queues**) birini seçer ve o kuyruktaki **en eski tek görevi** (**task**, eski adıyla **macrotask**) çalıştırır. Hangi kuyruğun seçileceği tarayıcıya bırakılmıştır; örneğin kullanıcı tıklamalarına öncelik verilebilir.
2. **Mikro görev kontrol noktası** (**microtask checkpoint**). Görev bitip çağrı yığını (**call stack**) boşalınca mikro görev kuyruğundaki (**microtask queue**) **bütün** mikro görevler çalıştırılır. Bir mikro görev yeni bir mikro görev eklerse o da aynı kontrol noktasında çalışır. Kuyruk tamamen boşalmadan bir sonraki adıma geçilmez.
3. **Render güncellemesi** (**update the rendering**). Bu an bir render fırsatıysa tarayıcı her belge için sırasıyla şunları yapar:
   - `resize` ve `scroll` olaylarını gönderir, medya sorgularını (**media queries**) yeniden değerlendirir,
   - CSS animasyonlarını ve Web Animations'ı günceller, ilgili olayları gönderir,
   - `requestAnimationFrame` ile kaydedilmiş callback'leri çalıştırır,
   - stilleri (**style recalculation**) ve yerleşimi (**layout**) hesaplar, `ResizeObserver` gözlemlerini iletir,
   - `IntersectionObserver` gözlemlerini günceller,
   - sayfayı boyar (**paint**) ve sonucu compositor'a verir.
4. **Boşta zaman** (**idle period**). Kuyruklarda iş yoksa ve bir sonraki kareye kadar zaman kalmışsa `requestIdleCallback` ile kaydedilmiş callback'ler çalıştırılır.
5. Döngü başa döner.

Burada **callback** (geri çağırma fonksiyonu), bir iş bitince ya da bir an geldiğinde çağrılmak üzere tarayıcıya teslim ettiğiniz fonksiyondur.

Render adımı her turda olmaz. Tarayıcı, bir kare süresi içinde birçok görev çalıştırıp ancak kare zamanı gelince bir kez çizebilir. Sekme arka plandaysa hiç çizmeyebilir.

::: tip Tek cümlelik kural
**Bir görev → bütün mikro görevler → (zamanı geldiyse) render → tekrar.**

Bir görev çalışırken tarayıcı araya asla render ya da başka bir görev sokmaz. Buna **sonuna kadar çalıştırma** (**run-to-completion**) ilkesi denir. Sonuç: kodunuz çalışırken ekran güncellenmez; yaptığınız DOM değişiklikleri kullanıcıya ancak görev ve mikro görevler bittikten sonraki ilk çizimde görünür.
:::

Bu ilkeyi şu küçük örnekle görebilirsiniz:

```js
const baslik = document.querySelector('h1')

baslik.textContent = 'Yükleniyor...'          // ekranda henüz değişmez
const bitis = Date.now() + 2000
while (Date.now() < bitis) {}                 // 2 saniye süren senkron bir döngü
baslik.textContent = 'Hazır'                  // ekranda yalnızca bu görünür
```

Kullanıcı 2 saniye boyunca eski başlığı görür, "Yükleniyor..." yazısını ise **hiç görmez**. İlk satır DOM'u değiştirir ama çizim, görev bitene kadar bekler. Döngü bittiğinde başlık zaten "Hazır" olmuştur ve ilk çizimde o görünür.

### Görev kaynakları

Görevler, standardın **görev kaynağı** (**task source**) dediği farklı yerlerden gelir. Aynı kaynaktan gelen görevler kendi aralarında geliş sırasıyla çalışır:

| Görev kaynağı | İngilizce | Örnekler |
| --- | --- | --- |
| DOM işlemleri | DOM manipulation task source | Bazı DOM olaylarının sonradan gönderilmesi, bir `script` öğesinin yüklenmesi |
| Kullanıcı etkileşimi | User interaction task source | `click`, `keydown`, `input`, `pointermove` olayları |
| Ağ | Networking task source | `fetch` ve `XMLHttpRequest` yanıtlarının işlenmesi, `WebSocket` mesajları |
| Zamanlayıcılar | Timer task source | `setTimeout`, `setInterval` callback'leri |
| Geçmişte gezinme | History traversal task source | `popstate` olayı, geri/ileri düğmeleri |
| Mesajlaşma | Posted message task source | `window.postMessage`, `MessageChannel`, Worker mesajları |

### Zamanlayıcıların ayrıntıları

`setTimeout(fn, ms)` aslında "fonksiyonu tam `ms` milisaniye sonra çalıştır" demez. "En az `ms` milisaniye geçmeden çalıştırma; süre dolunca bir görev olarak kuyruğa koy" der. Bu yüzden gerçek gecikme her zaman yazdığınız değere eşit ya da ondan uzundur:

- **0 ms gerçekten 0 değildir.** Callback ancak çalışmakta olan görev, bütün mikro görevler ve kuyrukta önünde bekleyen işler bittikten sonra çalışır.
- **İç içe zamanlayıcı sınırı.** Bir zamanlayıcının callback'i yeni bir zamanlayıcı kurarsa zamanlayıcılar iç içe geçer. HTML Standardı'na göre bu iç içelik (**nesting level**) 5'i aştıktan sonra 4 ms'den küçük gecikmeler 4 ms'ye yükseltilir (**clamping**).
- **Arka plan sekmeleri.** Görünmeyen sekmelerde tarayıcılar zamanlayıcıları seyreltir (**throttling**): genellikle saniyede en fazla bir kez çalıştırır. Chrome, uzun süre gizli kalan sekmelerde zincirleme kurulan zamanlayıcıları dakikada bire kadar seyreltebilir.
- **Ana iş parçacığı meşgulse** zamanlayıcı, iş bitene kadar bekler.
- **En büyük gecikme** 2³¹ − 1 ms'dir (yaklaşık 24,8 gün). Daha büyük bir değer taşar (**overflow**) ve callback hemen çalışır.

Ana iş parçacığı meşgulken zamanlayıcının nasıl beklediğini ölçelim. `performance.now()`, sayfa açıldığından beri geçen süreyi milisaniye olarak verir:

```js
const baslangic = performance.now()

setTimeout(() => {
  console.log(`Geçen süre: ${Math.round(performance.now() - baslangic)} ms`)
}, 0)

// Ana iş parçacığını 200 ms meşgul eden senkron döngü
while (performance.now() - baslangic < 200) {}

// → Geçen süre: 200 ms (0 değil!)
```

Zamanlayıcının süresi neredeyse hemen doldu, ama callback ancak döngü bittikten sonra, yani yaklaşık 200 ms sonra çalışabildi.

::: warning `setInterval` işin süresini hesaba katmaz
`setInterval(fn, 100)` her 100 ms'de bir `fn`'i çalıştırmak için görev planlar ve `fn`'in ne kadar sürdüğüne bakmaz. JavaScript tek iş parçacıklı olduğu için iki çağrı hiçbir zaman aynı anda çalışmaz. Ama `fn` 150 ms sürüyorsa çağrılar arasında hiç boşluk kalmayabilir ve ana iş parçacığı sürekli meşgul olur. Bir işin bitmesini bekleyip ondan sonra belirli bir süre ara vermek istiyorsanız, işin sonunda bir sonraki çalışmayı `setTimeout` ile planlayın:

```js
function tekrarla() {
  isiYap()                   // iş ne kadar sürerse sürsün...
  setTimeout(tekrarla, 100)  // ...bittikten sonra 100 ms ara verilir
}
tekrarla()
```
:::

### Mikro görevler

**Mikro görev** (**microtask**), çalışmakta olan kod bittikten hemen sonra, bir sonraki görevden ve render'dan **önce** çalışan küçük bir iştir. Mikro görev kuyruğunu dolduran başlıca kaynaklar şunlardır:

- `Promise` tepkileri: `then`, `catch`, `finally` callback'leri ve `await` sonrasında kalan kod,
- `queueMicrotask(fn)`,
- `MutationObserver` callback'leri (DOM'daki değişiklikleri izleyen bir araç).

ECMAScript bu işleri **iş** (**job**) olarak adlandırır ve aralarındaki sırayı belirler. Tarayıcı da bu işleri HTML Standardı'ndaki mikro görev kuyruğuna yerleştirir.

### Sıra örneği

Şimdi bütün kuyrukları bir arada görelim. Her satır, hangi kuyruğa gittiğini kendi metninde söylüyor:

```js
console.log('1: senkron')

setTimeout(() => console.log('5: setTimeout (görev)'), 0)

requestAnimationFrame(() => console.log('6: requestAnimationFrame (render öncesi)'))

Promise.resolve().then(() => console.log('3: Promise (mikro görev)'))

queueMicrotask(() => console.log('4: queueMicrotask (mikro görev)'))

console.log('2: senkron')

// → 1: senkron
// → 2: senkron
// → 3: Promise (mikro görev)
// → 4: queueMicrotask (mikro görev)
// → 5: setTimeout (görev)          (çoğu zaman)
// → 6: requestAnimationFrame       (çoğu zaman)
```

Adım adım:

1. Senkron kod çalışır: `1` ve `2` yazılır. Bu sırada `setTimeout` callback'i zamanlayıcıya, `requestAnimationFrame` callback'i bir sonraki render'a, iki mikro görev de mikro görev kuyruğuna gönderilir.
2. Görev biter ve mikro görev kontrol noktasına gelinir: `3` ve `4`, kuyruğa eklenme sırasıyla yazılır.
3. Bundan sonrası tarayıcının zamanlamasına bağlıdır. Bir sonraki tur zamanlayıcı görevini çalıştırırsa önce `5` yazılır; render fırsatı daha önce gelirse önce `6` yazılır.

İlk dört satırın sırası standart tarafından garanti edilir. 5 ile 6'nın sırası ise **garanti değildir**: `requestAnimationFrame` bir sonraki render fırsatında çalışır ve bu fırsat `setTimeout` görevinden önce de sonra da gelebilir. Çoğu durumda zamanlayıcı daha önce davranır.

Mikro görevlerin, kendilerinden önce planlanmış görevleri bile geçtiğini gösteren bir örnek daha:

```js
setTimeout(() => console.log('görev 1'), 0)
setTimeout(() => console.log('görev 2'), 0)

Promise.resolve()
  .then(() => console.log('mikro görev 1'))
  .then(() => console.log('mikro görev 2'))

// → mikro görev 1
// → mikro görev 2
// → görev 1
// → görev 2
```

İki zamanlayıcı daha önce yazıldığı halde sonra çalıştı. "mikro görev 2", "mikro görev 1" bitince kuyruğa eklendi; ama kontrol noktası kuyruk boşalana kadar sürdüğü için o da görevlerden önce çalıştı. (Bu iki sıralama örneği Node.js 24'te de aynı çıktıyı verir; `requestAnimationFrame` yalnızca tarayıcıda vardır.)

::: warning Mikro görev açlığı
Mikro görev kontrol noktası kuyruk boşalana kadar sürdüğü için, kendini sürekli yeniden kuyruğa ekleyen bir mikro görev ana iş parçacığını kilitler: hiçbir görev çalışmaz, sayfa bir daha çizilmez.

```js
function sonsuz() {
  queueMicrotask(sonsuz) // Sayfa donar. setTimeout ile yazılsaydı donmazdı.
}
```
:::

### `requestAnimationFrame` ve `requestIdleCallback`

Tarayıcı, olay döngüsünün belirli anlarına iş bırakmanız için iki araç sunar:

- `requestAnimationFrame(cb)`: `cb`'yi bir sonraki çizimden hemen önce çağırır. Animasyon gibi görsel güncellemeler için doğru yer burasıdır. Tarayıcı bu callback'leri ekranın yenilenme hızıyla (60 Hz, 120 Hz…) uyumlu çalıştırır ve gizli sekmelerde durdurur. Callback'e o karenin zaman damgası (**timestamp**) milisaniye olarak verilir.
- `requestIdleCallback(cb, { timeout })`: `cb`'yi tarayıcı boşta kaldığında çağırır. Callback'e verilen nesnenin `timeRemaining()` metodu, boş zamanın ne kadarının kaldığını söyler. İstatistik verisi göndermek ya da önbelleği önceden doldurmak gibi acil olmayan işler içindir. Safari'de uzun süre desteklenmediği için kullanmadan önce var olup olmadığını kontrol edin.

```js
const kutu = document.querySelector('#kutu')

function animasyon(zaman) {
  // zaman: sayfa açıldığından beri geçen milisaniye
  kutu.style.transform = `translateX(${(zaman / 10) % 300}px)` // kutuyu sağa kaydır
  requestAnimationFrame(animasyon) // bir sonraki karede yine çalış
}
requestAnimationFrame(animasyon)

const isler = [/* acil olmayan küçük işler (fonksiyonlar) */]

if ('requestIdleCallback' in window) {
  requestIdleCallback((deadline) => {
    // boş zaman bittiği ya da işler tükendiği anda dur
    while (deadline.timeRemaining() > 0 && isler.length) {
      isler.shift()() // sıradaki işi listeden çıkar ve çalıştır
    }
  })
}
```

İlk parça, `#kutu` öğesini her karede biraz sağa kaydırır. `animasyon` fonksiyonu her çalıştığında kendini bir sonraki kare için yeniden kaydeder; böylece saniyede yaklaşık 60 kez çalışan akıcı bir animasyon oluşur. İkinci parça, `isler` listesindeki küçük işleri yalnızca tarayıcının boş zamanında, o boş zaman yettiği kadar çalıştırır.

## Uzun görevler ve yanıt verebilirlik

50 ms'den uzun süren bir göreve **uzun görev** (**long task**) denir. Bu eşik, kullanıcının bir etkileşime 100 ms içinde yanıt görmesi hedefinden gelir. Kullanıcı, bir uzun görevin tam başında tıklarsa tıklaması o görev bitene kadar bekler. Görev en fazla 50 ms sürüyorsa tarayıcının tıklamayı işleyip ekranı güncellemesine yaklaşık 50 ms kalır.

Google'ın web sitelerinin kullanıcı deneyimini ölçmek için önerdiği **Core Web Vitals** ölçütlerinden biri **INP**'dir (**Interaction to Next Paint**). INP, kullanıcının tıklama, dokunma ve tuş basma gibi etkileşimlerinden sonra ekranın ne kadar hızlı güncellendiğini ölçer. Mart 2024'te eski ölçüt FID'nin (**First Input Delay**) yerini aldı. 200 ms ve altı "iyi" kabul edilir. Uzun görevler INP'yi doğrudan kötüleştirir.

### İşi bölme

Çözüm, uzun bir işi tek görevde yapmak yerine parçalara bölmek ve parçaların arasında ana iş parçacığını kısa süreliğine **serbest bırakmaktır** (**yielding**). Böylece tarayıcı aradaki boşluklarda tıklamaları işleyebilir ve ekranı çizebilir:

```js
// Kötü: 10 000 öğe tek görevde işlenir, işlem bitene kadar sayfa donar.
function hepsiniIsle(ogeler) {
  for (const oge of ogeler) agirIs(oge)
}

// İyi: her 50 öğede bir ana iş parçacığı serbest bırakılır.
function anaIsParcaciginiBirak() {
  if (globalThis.scheduler?.yield) {
    return scheduler.yield() // destekleyen tarayıcılarda modern yol
  }
  return new Promise((resolve) => setTimeout(resolve, 0)) // her yerde çalışan yedek yol
}

async function parcaParcaIsle(ogeler) {
  for (let i = 0; i < ogeler.length; i++) {
    agirIs(ogeler[i])
    if ((i + 1) % 50 === 0) await anaIsParcaciginiBirak() // 50 öğede bir ara ver
  }
}
```

Kodu adım adım okuyalım:

1. `anaIsParcaciginiBirak`, kısa bir süre sonra tamamlanan bir Promise döndürür. Tarayıcı `scheduler.yield()`'i destekliyorsa onu kullanır; desteklemiyorsa `setTimeout(resolve, 0)` ile "bir sonraki görevde tamamlan" diyen bir Promise üretir. `?.` operatörü, `scheduler` yoksa hata vermeden `undefined` döner.
2. `parcaParcaIsle` içindeki `await`, fonksiyonun devamını o Promise tamamlanana kadar bekletir. Bu sırada mevcut görev biter ve olay döngüsü bekleyen tıklamaları, zamanlayıcıları ve çizimi işleyebilir.
3. Promise tamamlanınca fonksiyon kaldığı yerden, 51. öğeden devam eder.

İki yolun farkı şudur:

- `setTimeout(resolve, 0)`: Her tarayıcıda çalışan klasik yöntemdir. İşin devamı görev kuyruğunun **sonuna** eklenir; o arada kuyruğa girmiş başka işler varsa önce onlar çalışır.
- `scheduler.yield()`: İşin devamını, aynı öncelikteki diğer görevlerin **önüne** ekler. Böylece ara verirken sıranızı kaybetmezsiniz. Chromium tabanlı tarayıcılarda 2024'ten (Chrome 129) beri vardır. Diğer tarayıcılardaki durumu MDN'deki uyumluluk tablosundan kontrol edin ve yukarıdaki gibi önce var olup olmadığını sınayarak kullanın.
- `scheduler.postTask(fn, { priority })`: Görevleri `user-blocking` (en acil), `user-visible` ve `background` (en az acil) öncelikleriyle planlar. Desteği tarayıcıdan tarayıcıya değişir; kullanmadan önce varlığını denetleyin (**feature detection**).

## Worker'lar: ana iş parçacığının dışında çalışmak

İşi bölmek de yetmiyorsa işi ana iş parçacığından tamamen çıkarabilirsiniz. Tarayıcı bunun için üç tür ayrı çalışma ortamı sunar.

### Web Worker

**Web Worker**, JavaScript'i ayrı bir iş parçacığında, kendi olay döngüsüyle çalıştırır. Mutfağa ikinci bir aşçı almak gibidir: ağır iş onun tezgahında yapılır, ana aşçı müşterilerle ilgilenmeye devam eder. Görüntü işleme, büyük JSON verisini çözme, şifreleme ve sıkıştırma gibi ağır hesaplamalar için uygundur.

Aşağıdaki örnekte ana sayfa worker'dan Fibonacci dizisinin 40. sayısını hesaplamasını istiyor. Bu hesap, yazıldığı biçimiyle bilerek yavaştır ve ana iş parçacığında çalışsaydı sayfayı bir süre dondururdu:

::: code-group

```js [ana.js]
// Yeni bir worker başlat; hesap.js bir ES modülü olarak yüklenecek
const worker = new Worker(new URL('./hesap.js', import.meta.url), { type: 'module' })

worker.postMessage({ n: 40 }) // worker'a işi gönder

worker.addEventListener('message', (olay) => {
  console.log('Sonuç:', olay.data) // → Sonuç: 102334155
})

worker.addEventListener('error', (olay) => {
  console.error('Worker hatası:', olay.message)
})
```

```js [hesap.js]
function fib(n) {
  return n < 2 ? n : fib(n - 1) + fib(n - 2)
}

self.addEventListener('message', (olay) => {
  const sonuc = fib(olay.data.n) // Bu sırada ana iş parçacığı serbesttir.
  self.postMessage(sonuc)        // sonucu ana sayfaya geri gönder
})
```

:::

Akış şöyledir: Ana sayfa `postMessage` ile `{ n: 40 }` mesajını gönderir ve hemen işine devam eder. Worker mesajı alır, saniyeler sürebilecek hesabı kendi iş parçacığında yapar ve sonucu `postMessage` ile geri yollar. Ana sayfadaki `message` dinleyicisi sonucu alır. Bu sürede sayfa tıklamalara yanıt vermeye devam eder.

Worker'ların özellikleri:

- **DOM'a erişemezler.** `document` ve `window` yoktur; küresel nesne `self`'tir (`DedicatedWorkerGlobalScope`). Buna karşılık `fetch`, `setTimeout`, `IndexedDB`, `WebSocket` gibi API'leri kullanabilirler.
- **İletişim mesajlarla olur.** `postMessage` ile gönderilen veri **yapısal klonlama** (**structured clone**) algoritmasıyla kopyalanır. Büyük `ArrayBuffer`'lar kopyalanmak yerine **aktarılabilir** (**transferable**): `worker.postMessage(buf, [buf])`. Ayrıntılar: [JavaScript Runtime](./javascript-runtime).
- **Bellek paylaşımı** için `SharedArrayBuffer` ve `Atomics` kullanılır. Bunlar yalnızca **çapraz köken izolasyonu** (**cross-origin isolation**) açık olan sayfalarda çalışır; bunun için sayfa `Cross-Origin-Opener-Policy: same-origin` ve `Cross-Origin-Embedder-Policy: require-corp` başlıklarıyla sunulmalıdır.
- **Shared Worker** (`SharedWorker`), aynı kökenden açılmış birden çok sekme tarafından ortak kullanılabilen bir worker türüdür.

### Service Worker

**Service Worker**, sayfa ile ağ arasında duran, programlayabildiğiniz bir **vekil sunucudur** (**proxy**). Sayfanın yaptığı her ağ isteği önce ondan geçer; o da isteği ağa iletebilir, önbellekten yanıt verebilir ya da kendi yanıtını üretebilir. Sayfadan bağımsız yaşar; sayfa kapalıyken bile anlık bildirim (**push**) gibi olaylarla uyanabilir. İnternet yokken de çalışabilen web uygulamalarının (**Progressive Web App**, PWA) temelidir.

- Yalnızca **HTTPS** üzerinden sunulan sayfalarda çalışır (geliştirme kolaylığı için `localhost`'ta da).
- Bir **kapsamı** (**scope**) vardır: `/app/sw.js` dosyası varsayılan olarak `/app/` altındaki sayfaları kontrol eder.
- DOM'a erişemez. Ağ isteklerini `fetch` olayıyla yakalar ve yanıtları **Cache API** ile saklar.

Bir Service Worker'ın yaşam döngüsü (**lifecycle**) şu adımlardan oluşur:

1. **Kayıt** (**register**): Sayfa `navigator.serviceWorker.register('/sw.js')` çağırır.
2. **Kurulum** (**install**): Gerekli dosyalar önceden önbelleğe alınır (**precaching**).
3. **Bekleme** (**waiting**): Eski sürüm hala açık sayfaları kontrol ediyorsa yeni sürüm bekler. `self.skipWaiting()` ile bu adım atlanabilir.
4. **Etkinleşme** (**activate**): Eski önbellekler temizlenir. `clients.claim()` ile açık sayfaların kontrolü hemen alınabilir.
5. **Olaylar**: Artık `fetch`, `push`, `sync`, `message` gibi olaylara yanıt verir.

Aşağıdaki küçük Service Worker bu adımlardan üçünü kullanır:

```js
// sw.js
const ONBELLEK = 'v1' // önbelleğin adı; sürüm değişince adını değiştiririz

// 2. Kurulum: üç dosyayı önbelleğe al
self.addEventListener('install', (olay) => {
  olay.waitUntil(caches.open(ONBELLEK).then((c) => c.addAll(['/', '/stil.css', '/uygulama.js'])))
})

// 4. Etkinleşme: adı 'v1' olmayan eski önbellekleri sil
self.addEventListener('activate', (olay) => {
  olay.waitUntil(
    caches.keys().then((adlar) => Promise.all(adlar.filter((a) => a !== ONBELLEK).map((a) => caches.delete(a))))
  )
})

// 5. Her ağ isteğinde: önce önbelleğe bak, yoksa ağa git ("cache first" stratejisi)
self.addEventListener('fetch', (olay) => {
  olay.respondWith(caches.match(olay.request).then((yanit) => yanit ?? fetch(olay.request)))
})
```

`waitUntil`, tarayıcıya "bu Promise bitene kadar kurulumu ya da etkinleşmeyi tamamlanmış sayma" der. `respondWith`, isteğin yanıtını Service Worker'ın vereceğini bildirir. `??` operatörü, solundaki değer `undefined` ya da `null` ise sağındakini kullanır: önbellekte yanıt yoksa ağdan getirilir.

### Worklet'ler

**Worklet**, tarayıcının çizim ya da ses hattının belirli bir noktasına bağlanan, çok hafif ve kısıtlı bir çalışma ortamıdır:

- **AudioWorklet**: Ses işlemeyi ses iş parçacığında, düşük gecikmeyle yapar (Web Audio API).
- **PaintWorklet** (CSS Houdini): CSS'te `paint()` ile kullanılan özel arka planlar çizer.
- **AnimationWorklet** ve **LayoutWorklet**: Deneyseldir; destekleri sınırlıdır.

| | Web Worker | Service Worker | Worklet |
| --- | --- | --- | --- |
| Amaç | Ağır hesaplama | Ağ vekili, çevrimdışı çalışma, bildirimler | Çizim ya da ses hattına kanca |
| DOM erişimi | Yok | Yok | Yok |
| Ömrü | Onu oluşturan sayfa kadar | Sayfadan bağımsız | Bağlı olduğu hat kadar |
| Küresel nesne | `self` (DedicatedWorkerGlobalScope) | `self` (ServiceWorkerGlobalScope) | Worklet'e özgü kapsam |

## Güvenlik sınırları

Tarayıcı, sizin kodunuzu da sayfaya gömülü reklam ya da analiz kodu gibi üçüncü taraf kodları da **güvenilmeyen kod** (**untrusted code**) olarak çalıştırır. Bir web sitesini açmak, o sitenin yazdığı programı bilgisayarınızda çalıştırmak demektir. Bunun için birkaç katmanlı koruma vardır:

- **Süreç sandbox'ı**: Renderer süreçleri işletim sistemi kaynaklarına doğrudan erişemez (yukarıda anlatıldı).
- **Aynı köken politikası** (**same-origin policy**, SOP): Bir **köken** (**origin**), adresin şema + alan adı + port üçlüsüdür. Örneğin `https://a.com:443`. Bir kökenden çalışan kod, başka bir kökenin sayfa içeriğini, çerezlerini ya da `fetch` yanıtlarını izin olmadan okuyamaz. Böylece açık bir sekmedeki kötü niyetli site, başka sekmedeki banka sayfanızı okuyamaz.
- **CORS** (**Cross-Origin Resource Sharing**): Bir sunucunun, `Access-Control-Allow-Origin` gibi HTTP başlıklarıyla başka kökenlerden gelen isteklere kontrollü olarak izin vermesini sağlar.
- **CSP** (**Content Security Policy**): Sayfanın hangi kaynaklardan betik, stil ve resim yükleyebileceğini sınırlayan bir HTTP başlığıdır. Saldırganın sayfaya kötü niyetli betik sokmasına dayanan **XSS** (**cross-site scripting**) saldırılarının etkisini azaltır.
- **Çapraz köken izolasyonu**: COOP ve COEP başlıklarıyla sayfa diğer kökenlerden ayrıştırılır. `SharedArrayBuffer` ve yüksek çözünürlüklü zamanlayıcılar ancak bu durumda açılır.
- **Güvenli bağlam** (**secure context**): Service Worker, konum, kamera gibi güçlü API'ler yalnızca HTTPS ile sunulan sayfalarda kullanılabilir.

::: danger İstemci kodu her zaman görünür ve değiştirilebilir
Tarayıcıda çalışan JavaScript'i kullanıcı DevTools ile okuyabilir, durdurabilir ve değiştirebilir. Bu yüzden doğrulama, yetkilendirme ve gizli anahtarlar sunucuda olmalıdır. Ayrıntılar: [Client-Side JavaScript](./client-side-javascript).
:::

## Çalışma zamanını gözlemlemek: DevTools Performance paneli

Olay döngüsünü teoride değil, kendi sayfanızda görmek için Chrome DevTools'taki **Performance** panelini kullanın:

1. DevTools'u açın (F12 ya da sağ tık → İncele) ve **Performance** sekmesine geçin.
2. Kayıt düğmesine basın, sayfada incelemek istediğiniz etkileşimi yapın ve kaydı durdurun.
3. **Main** satırı ana iş parçacığını gösterir. Her gri **Task** bloğu bir görevdir. Altında, o görev sırasında çağrılan fonksiyonlar alev grafiği (**flame chart**) biçiminde üst üste görünür; bu, çağrı yığınının zaman içindeki resmidir.
4. Sağ üst köşesinde kırmızı üçgen olan görevler **uzun görevlerdir** (50 ms'den uzun).
5. Renkler işin türünü gösterir: sarı **scripting** (JavaScript çalıştırma), mor **rendering** (stil ve yerleşim hesaplama), yeşil **painting** (boyama ve katmanları birleştirme).
6. **Interactions** satırı tıklama ve tuş basma gibi etkileşimleri ve sürelerini gösterir; INP sorunlarını burada bulursunuz.

Firefox'ta aynı işi **Firefox Profiler**, Safari'de **Web Inspector → Timelines** yapar.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Tarayıcı çalışma zamanı | Browser runtime | JavaScript motoru + Web API'leri + render motoru + olay döngüsü. |
| Render motoru | Rendering engine | HTML ve CSS'i işleyip sayfayı çizen motor: Blink, Gecko, WebKit. |
| DOM | Document Object Model | Sayfanın öğelerinden oluşan, JavaScript'ten okunup değiştirilebilen ağaç. |
| Yerleşim | Layout | Öğelerin sayfadaki konumunun ve boyutunun hesaplanması. |
| Boyama | Paint | Öğelerin piksellere dönüştürülmek üzere çizilmesi. |
| Süreç | Process | İşletim sisteminde kendi ayrı belleğiyle çalışan program. |
| İş parçacığı | Thread | Bir süreç içindeki bağımsız çalışma akışı. |
| Ana iş parçacığı | Main thread | Sayfanın JavaScript'inin, stil, yerleşim ve boyamanın çalıştığı iş parçacığı. |
| Süreçler arası iletişim | Inter-process communication (IPC) | Süreçlerin birbirine mesaj göndermesi. |
| Sandbox (kum havuzu) | Sandbox | Kodun sistem kaynaklarına erişimini kısıtlayan yalıtılmış ortam. |
| Site izolasyonu | Site isolation | Farklı sitelerin ayrı süreçlerde çalıştırılması. |
| Görev | Task (macrotask) | Olay döngüsünün bir turda çalıştırdığı tek iş birimi. |
| Görev kaynağı | Task source | Görevin geldiği yer: kullanıcı etkileşimi, ağ, zamanlayıcı… |
| Mikro görev | Microtask | Çalışan koddan hemen sonra, sıradaki görevden ve render'dan önce çalışan iş. |
| Mikro görev kontrol noktası | Microtask checkpoint | Mikro görev kuyruğunun tamamen boşaltıldığı an. |
| Kare | Frame | Ekranda gösterilen tek bir görüntü; 60 Hz ekranda saniyede 60 kare. |
| Render fırsatı | Rendering opportunity | Tarayıcının ekranı güncelleyebileceği an. |
| Sonuna kadar çalıştırma | Run-to-completion | Bir görevin araya başka iş girmeden bitirilmesi ilkesi. |
| Seyreltme | Throttling | Zamanlayıcı gibi işlerin çalışma sıklığının azaltılması. |
| Uzun görev | Long task | 50 ms'den uzun süren görev. |
| Ana iş parçacığını serbest bırakma | Yielding to the main thread | Uzun işi bölüp aralarda tarayıcıya fırsat tanımak. |
| Yapısal klonlama | Structured clone | Mesajla gönderilen verinin derin kopyalanma algoritması. |
| Vekil sunucu | Proxy | İki taraf arasında durup istekleri ileten ya da kendisi yanıtlayan ara katman. |
| Aynı köken politikası | Same-origin policy | Bir kökenin başka kökenin verisine izinsiz erişememesi kuralı. |
| Köken | Origin | Şema + alan adı + port üçlüsü. |

## Özet

::: tip Özet
- Tarayıcı, render motorunu (Blink, Gecko, WebKit) ve JavaScript motorunu (V8, SpiderMonkey, JavaScriptCore) birleştirir. `document` gibi API'leri motor değil, bu çalışma zamanı sağlar.
- Chromium çok süreçlidir: tarayıcı süreci, siteler için sandbox içindeki renderer süreçleri, GPU süreci, ağ servisi ve yardımcı süreçler IPC ile konuşur. Bir sayfanın çökmesi diğerlerini etkilemez.
- Sayfanın JavaScript'i; HTML ayrıştırma, stil, yerleşim ve boyamayla aynı **ana iş parçacığını** paylaşır. Kodunuz çalışırken ekran güncellenmez.
- Olay döngüsünün bir turu: **bir görev → bütün mikro görevler → render fırsatıysa rAF, stil, yerleşim, boyama → boşta kalırsa requestIdleCallback**.
- `setTimeout(fn, 0)` sıfır değildir: callback, çalışan kod ve mikro görevler bitince çalışır; iç içe zamanlayıcılar 4 ms'ye yükseltilir, arka plan sekmelerinde seyreltilir.
- 50 ms'den uzun görevler sayfayı tepkisiz gösterir ve INP'yi bozar. İşi bölün (`setTimeout`, `scheduler.yield()`), ağır hesapları Web Worker'a taşıyın.
- Service Worker ağ vekili ve çevrimdışı çalışma, worklet'ler ise çizim ve ses hattına kanca sağlar.
- Güvenlik; sandbox, aynı köken politikası, CORS, CSP ve çapraz köken izolasyonuna dayanır.
:::

## Kaynaklar

- [HTML Standard: Event loops](https://html.spec.whatwg.org/multipage/webappapis.html#event-loops)
- [HTML Standard: Timers](https://html.spec.whatwg.org/multipage/timers-and-user-prompts.html#timers)
- [Chrome for Developers: Inside look at modern web browser (1–4. bölümler)](https://developer.chrome.com/blog/inside-browser-part1)
- [Chromium: Site Isolation](https://www.chromium.org/Home/chromium-security/site-isolation/)
- [web.dev: Optimize long tasks](https://web.dev/articles/optimize-long-tasks)
- [web.dev: Interaction to Next Paint (INP)](https://web.dev/articles/inp)
- [MDN: In depth: Microtasks and the JavaScript runtime environment](https://developer.mozilla.org/docs/Web/API/HTML_DOM_API/Microtask_guide/In_depth)
- [MDN: Using Web Workers](https://developer.mozilla.org/docs/Web/API/Web_Workers_API/Using_web_workers)
- [MDN: Service Worker API](https://developer.mozilla.org/docs/Web/API/Service_Worker_API)
- [MDN: Scheduler.yield()](https://developer.mozilla.org/docs/Web/API/Scheduler/yield)
- [Chrome for Developers: Performance panel](https://developer.chrome.com/docs/devtools/performance)
- [Jake Archibald: Tasks, microtasks, queues and schedules](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/)
