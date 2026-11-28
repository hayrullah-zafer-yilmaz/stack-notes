---
title: JavaScript Runtime
description: JavaScript çalışma zamanı nedir? Motor ile çalışma zamanı farkı, çağrı yığını, olay döngüsü, görev ve mikro görev kuyrukları, çalıştırma sırası ve worker'lar; benzetmeler ve adım adım örneklerle.
---

# JavaScript Runtime

**Çalışma zamanı** (**runtime**), JavaScript motorunu içine alıp onu gerçek programların çalışabileceği bir ortama dönüştüren yazılımdır. Motor dili çalıştırır. Çalışma zamanı ise ona zamanlayıcı, ağ, dosya, sayfa öğeleri gibi yetenekler ekler ve sonradan biten işlerin sonuçlarını kodunuza sırayla teslim eden **olay döngüsünü** (**event loop**) işletir. Tarayıcılar, Node.js, Deno ve Bun birer çalışma zamanıdır.

::: info Bu konuda
- Motor ile çalışma zamanı arasındaki fark
- Senkron ve asenkron kod, geri çağırma fonksiyonu
- Çalışma zamanının parçaları: heap, call stack, host API'leri, kuyruklar, olay döngüsü
- Tek iş parçacığı ve "sonuna kadar çalıştır" ilkesi
- Çağrı yığını adım adım ve yığın taşması
- Asenkron kodun çalıştırma sırası: görevler ve mikro görevler
- Mikro görevlerle aç bırakma ve olay döngüsünü kilitleme
- ECMAScript'in terimleri: Agent, Realm, Job
- Tarayıcı, Node.js, Deno ve Bun çalışma zamanlarının karşılaştırması
- Worker'lar, mesajlaşma, SharedArrayBuffer ve Atomics
:::

## Motor ve çalışma zamanı

Bir arabayı düşünün. Motor arabanın en önemli parçasıdır ama tek başına bir yere gidemez. Tekerlek, direksiyon, gösterge paneli ve yakıt deposu onu bir arabaya dönüştürür. JavaScript'te de [motor](./javascript-engine) (V8, SpiderMonkey, JavaScriptCore) kodu çalıştırır; çalışma zamanı ise motoru taşıyan arabanın kendisidir. Aynı V8 motoru hem Chrome'da hem Node.js'te çalışır, ama bu iki "araba" çok farklıdır: Chrome'da web sayfasını değiştirebilirsiniz, Node.js'te diskteki dosyaları okuyabilirsiniz.

| | JavaScript motoru (engine) | Çalışma zamanı (runtime) |
| --- | --- | --- |
| Örnekler | V8, SpiderMonkey, JavaScriptCore, Hermes | Chrome, Firefox, Safari, Node.js, Deno, Bun, Cloudflare Workers |
| Sorumluluğu | Kodu ayrıştırmak, derlemek, çalıştırmak; belleği yönetmek | Motoru içine almak, ek araçlar (API) sağlamak, olay döngüsünü işletmek, işletim sistemiyle konuşmak |
| Kuralları yazan standart | ECMAScript (ECMA-262) | Tarayıcıda HTML Standardı ve Web API standartları; Node.js'te kendi belgeleri |
| Sağladıkları | `Array`, `Promise`, `Map`, `JSON`, `Math` | `setTimeout`, `fetch`, `console`, `document`, `fs`, `process` |
| Asenkron işlerdeki rolü | Promise'lerden doğan işleri üretir | Bu işlerin ve diğer bütün işlerin ne zaman çalışacağına karar verir |

Motoru içine alan programa **host** (ev sahibi) da denir. Çalışma zamanının JavaScript'e eklediği araçlara da **host API'leri** denir. **API** (**application programming interface**), bir yazılımın başka kodların kullanması için sunduğu fonksiyon ve nesnelerin bütünüdür.

## Önce iki kavram: senkron ve asenkron

Bu sayfanın geri kalanı iki basit fikre dayanır.

**Senkron** (eşzamanlı, **synchronous**) kod, yazıldığı sırayla, satır satır çalışır. Bir satır bitmeden sonraki başlamaz:

```js
console.log('bir')
console.log('iki')
// → bir
// → iki
```

**Asenkron** (eşzamansız, **asynchronous**) kod ise bir işi **sonraya bırakır**. Aşağıdaki `setTimeout`, "bir saniye sonra şu fonksiyonu çalıştır" demektir:

```js
setTimeout(function () {
  console.log('1 saniye geçti')
}, 1000)

console.log('zamanlayıcı kuruldu')

// → zamanlayıcı kuruldu
// → 1 saniye geçti
```

`setTimeout` satırı yukarıda yazılı olduğu halde önce `zamanlayıcı kuruldu` yazıldı. Çünkü `setTimeout` beklemez: zamanlayıcıyı kurar ve hemen bir sonraki satıra geçilir. Bir saniye dolunca verdiğimiz fonksiyon çağrılır.

Bir işin sonunda çağrılmak üzere başka bir koda teslim edilen fonksiyona **geri çağırma fonksiyonu** (**callback**) denir. Yukarıdaki `function () { console.log('1 saniye geçti') }` bir callback'tir. Bu sayfadaki örneklerde callback'ler çoğunlukla daha kısa olan ok fonksiyonu biçimiyle yazılır: `() => console.log('...')`. İkisi burada aynı işi görür.

Örneklerde sık geçecek bir araç daha var: **Promise**. Promise, "henüz hazır olmayan ama ileride gelecek bir sonucu" temsil eden bir nesnedir. `.then(fn)` ile ona "sonuç gelince `fn`'i çalıştır" dersiniz. `Promise.resolve()` ise sonucu baştan hazır olan bir Promise üretir. `async`/`await` de Promise'lerle çalışmanın daha okunaklı bir yazımıdır. Bunlar ilerleyen bölümlerde ayrıntılı anlatılacak; bu sayfada yalnızca **ne zaman çalıştıklarıyla** ilgileneceğiz.

## Çalışma zamanının parçaları

Çalışma zamanını bir lokanta mutfağına benzeterek tanıyalım. Mutfakta **tek bir aşçı** vardır ve aynı anda yalnızca bir yemekle uğraşabilir. Fırın, ocak ve kuryeler ise aşçıyı beklemeden kendi işlerini yürütür.

<RuntimeModelDiagram />

| Parça | İngilizce | Mutfaktaki karşılığı | Görevi |
| --- | --- | --- | --- |
| Bellek yığını | Heap | Kiler | Nesnelerin, dizilerin ve fonksiyonların tutulduğu bellek. Motora aittir. |
| Çağrı yığını | Call stack | Aşçının tezgahı | O anda çalışan fonksiyonların kaydı. Motora aittir. Tek bir tane vardır. |
| Host API'leri | Host APIs (Web APIs, Node.js APIs) | Fırın, zamanlayıcı, kuryeler | Zamanlayıcı, ağ, dosya, kullanıcı olayları gibi işleri motorun dışında yürüten yetenekler. |
| Görev kuyruğu | Task queue (macrotask queue) | Sipariş fişlerinin asıldığı ray | Biten host işlerinin callback'lerinin sıra beklediği yer. |
| Mikro görev kuyruğu | Microtask queue | Aşçının önündeki "acil notlar" panosu | Promise callback'lerinin, `await` sonrasındaki kodun ve `queueMicrotask` işlerinin sıra beklediği yer. |
| Olay döngüsü | Event loop | Aşçının çalışma kuralı | Çağrı yığını boşaldığında kuyruklardan sıradaki işi alıp çalıştıran düzen. |

Aşçının çalışma kuralı şudur:

1. Elindeki işi **sonuna kadar** bitir.
2. Panodaki **bütün** acil notları sırayla bitir. Bu sırada yeni acil not eklenirse onu da bitir.
3. Raydan **bir** sipariş fişi al ve 1. adıma dön.

Bu üç adım, sayfanın geri kalanında göreceğiniz bütün sıralamaları açıklar.

## Tek iş parçacığı, birçok iş

Bir programın içindeki bağımsız çalışma akışına **iş parçacığı** (**thread**) denir. JavaScript'in çalışma biçimi dört ilkeye dayanır:

- **Tek iş parçacığı** (**single-threaded**): Kodunuz tek bir çağrı yığını üzerinde çalışır. Aynı anda iki JavaScript fonksiyonu yan yana çalışmaz. Mutfakta tek aşçı vardır.
- **Sonuna kadar çalıştır** (**run-to-completion**): Başlayan bir iş bitene kadar başka hiçbir iş araya giremez. Bu sayede bir fonksiyonun ortasında değişkenlerinizin başka bir kod tarafından değiştirilmesinden korkmanız gerekmez.
- **Engellemeyen G/Ç** (**non-blocking I/O**): **G/Ç** (giriş/çıkış, **I/O**), programın dış dünyayla veri alışverişidir: ağ isteği, dosya okuma, klavye girişi. Bu tür uzun işler beklenmez; host'a devredilir. Sonuç hazır olunca callback kuyruğa girer. Aşçı fırının başında beklemez; fırın ötünce yemeğe döner.
- **Olay güdümlü** (**event-driven**): Program, gelen olaylara (tıklama, ağ yanıtı, zamanlayıcı) tepki veren küçük parçalardan oluşur.

"Sonuna kadar çalıştır" ilkesini bir örnekle görelim. Zamanlayıcının süresi 0 olsa bile, çalışmakta olan döngüyü kesemez:

```js
setTimeout(() => console.log('zamanlayıcı: döngü bittikten sonra'), 0)

const bitis = Date.now() + 1000 // şu andan 1 saniye sonrası
while (Date.now() < bitis) {}   // 1 saniye boyunca hiçbir şey yapmadan dön

console.log('döngü bitti')

// → döngü bitti
// → zamanlayıcı: döngü bittikten sonra
```

Zamanlayıcının süresi neredeyse hemen doldu ve callback'i kuyruğa girdi. Ama aşçı o sırada elindeki işi (ana kodu) bitirmekle meşguldü. Callback, ana kod tamamen bitene kadar sırada bekledi.

Bu model, "tek iş parçacıklı bir dil aynı anda binlerce isteği nasıl karşılar?" sorusunun da cevabıdır: JavaScript beklemez. Bekleme işini host yapar; JavaScript yalnızca hazır olan sonuçları sırayla işler.

## Çağrı yığını adım adım

**Çağrı yığını** (**call stack**), "şu anda hangi fonksiyonun içindeyiz ve iş bitince nereye döneceğiz?" sorusunun cevabını tutar. Bir fonksiyon çağrıldığında yığının üstüne o çağrıya ait bir **çerçeve** (**stack frame**) konur (**push**). Fonksiyon bitince çerçeve üstten alınır (**pop**). Üst üste konan tabaklar gibi: en son konan tabak ilk alınır (**LIFO**, last in, first out).

Şu programı izleyelim:

```js
function kare(n) {
  return n * n
}

function hipotenus(a, b) {
  return Math.sqrt(kare(a) + kare(b)) // Math.sqrt: karekök alır
}

function yazdir() {
  console.log(hipotenus(3, 4))
}

yazdir() // → 5
```

<CallStackDiagram />

1. Program başlar. Yığında dosyanın kendi kodunu temsil eden **ana kod** çerçevesi (**global execution context**) vardır.
2. `yazdir()` çağrılır. Yığının üstüne `yazdir` çerçevesi konur.
3. `yazdir`, `hipotenus(3, 4)`'ü çağırır. Üste `hipotenus` çerçevesi konur. `yazdir` artık onun bitmesini bekler.
4. `hipotenus`, `kare(3)`'ü çağırır. Üste `kare` çerçevesi konur. `kare` `9` döndürür ve çerçevesi alınır.
5. Aynısı `kare(4)` için olur ve `16` döner.
6. `Math.sqrt(25)` çağrılır ve `5` döner. `hipotenus` işini bitirir, çerçevesi alınır.
7. Sıra `yazdir`'a döner: `console.log(5)` çalışır. Ardından `yazdir`'ın çerçevesi de alınır.
8. Program biter, yığın boşalır. Olay döngüsü artık kuyruklardaki işlere bakabilir.

Bir hata oluştuğunda ekranda gördüğünüz **yığın izi** (**stack trace**), hatanın oluştuğu andaki çağrı yığınının dökümüdür. En üstteki satır hatanın oluştuğu fonksiyondur; aşağı indikçe onu kimin çağırdığını görürsünüz:

```js
function c() {
  throw new Error('bir sorun var') // bilerek bir hata fırlatıyoruz
}
function b() { c() }
function a() { b() }
a()
// Error: bir sorun var
//     at c (dosya.js:2:9)
//     at b (dosya.js:4:16)
//     at a (dosya.js:5:16)
//     ...
```

Okuması kolaydır: hata `c`'de, 2. satırın 9. karakterinde oluştu; `c`'yi `b` çağırmıştı, `b`'yi de `a`.

### Yığın taşması

Çağrı yığınının boyutu sınırlıdır; tezgaha sonsuz tabak sığmaz. Kendini durma koşulu olmadan çağıran bir fonksiyon yığını doldurur ve **yığın taşmasına** (**stack overflow**) yol açar:

```js
function sonsuz() {
  return sonsuz() // her çağrı yeni bir çerçeve ekler, hiçbiri bitmez
}

sonsuz()
// V8 (Chrome, Node.js) ve JavaScriptCore (Safari):
//   RangeError: Maximum call stack size exceeded
// SpiderMonkey (Firefox):
//   InternalError: too much recursion
```

Bir fonksiyonun kendini çağırmasına **özyineleme** (**recursion**) denir. Özyineleme yararlı bir tekniktir ama bir noktada durması gerekir.

::: warning Derin özyineleme
Yığının sınırı motora, platforma ve çerçevelerin büyüklüğüne göre değişir. Örneğin Node.js 24'te çok basit bir fonksiyon yaklaşık on bin kez iç içe çağrılabildi; daha çok yerel değişkeni olan fonksiyonlarda bu sayı düşer. ES2015 standardı, fonksiyonun son işi olarak yapılan çağrıların (**proper tail calls**) yığını büyütmemesini öngörür, ama bunu yalnızca Safari'nin JavaScriptCore'u uygular. Çok derin olabilecek özyinelemeleri döngüye çevirin.
:::

## Asenkron kodun çalıştırma sırası

### Temel örnek

Şimdi mutfak kuralını gerçek kodda görelim. Aşağıdaki satırların hangi sırayla yazılacağını tahmin edin:

```js
console.log('1')

setTimeout(() => console.log('2'), 0)

Promise.resolve().then(() => console.log('3'))

console.log('4')

// Çıktı: 1, 4, 3, 2
```

Adım adım:

| Adım | Olan | Çağrı yığını | Mikro görev kuyruğu | Görev kuyruğu | Çıktı |
| --- | --- | --- | --- | --- | --- |
| 1 | `console.log('1')` çalışır. | ana kod | — | — | 1 |
| 2 | `setTimeout` zamanlayıcıyı host'a devreder. Süre (0 ms) dolunca host callback'i görev kuyruğuna koyar. | ana kod | — | `log('2')` | |
| 3 | Promise baştan hazır olduğu için `then` callback'i hemen mikro görev kuyruğuna girer. | ana kod | `log('3')` | `log('2')` | |
| 4 | `console.log('4')` çalışır. | ana kod | `log('3')` | `log('2')` | 4 |
| 5 | Ana kod biter, yığın boşalır. Olay döngüsü önce **bütün** mikro görevleri çalıştırır. | `log('3')` | — | `log('2')` | 3 |
| 6 | Mikro görevler bitti. Görev kuyruğundan **bir** görev alınır. | `log('2')` | — | — | 2 |

`2` ile `3` neden ters sırada? Çünkü Promise callback'i "acil not" panosuna, zamanlayıcı callback'i ise "sipariş fişi" rayına gider. Aşçı yeni bir fişe geçmeden önce panodaki bütün notları bitirir.

::: tip Akılda tutun
**Senkron kod → bütün mikro görevler → bir görev → bütün mikro görevler → bir görev → …**

Tarayıcıda görevlerin arasına gerektiğinde ekranın yeniden çizilmesi (**render**) de girer. Ayrıntılar: [Browser Runtime](./browser-runtime).
:::

::: warning `setTimeout(fn, 0)` "hemen" demek değildir
Sıfır milisaniye, "en erken bir sonraki görev olarak" demektir. Önce o anki senkron kodun, sonra bütün mikro görevlerin bitmesi gerekir. Ayrıca gerçek gecikme hiçbir zaman sıfır değildir: Node.js'te en küçük gecikme 1 ms'dir. Tarayıcılar iç içe kurulan zamanlayıcılarda, beş seviyeyi aştıktan sonra gecikmeyi en az 4 ms'ye yükseltir; arka plandaki sekmelerde zamanlayıcıları daha da yavaşlatır.
:::

### Daha zor bir alıştırma

Şimdi daha karışık bir örnek. Çıktıyı kağıda yazarak tahmin edin, sonra açıklamayı açın. Burada iki yeni araç var: `queueMicrotask(fn)` doğrudan mikro görev kuyruğuna bir iş ekler. `async` ile işaretli bir fonksiyondaki `await` ise "fonksiyonun geri kalanını sonraya bırak" demektir; geri kalan kısım bir mikro görev olarak kuyruğa girer.

```js
console.log('A')

setTimeout(() => console.log('B'), 0)

queueMicrotask(() => console.log('C'))

Promise.resolve()
  .then(() => {
    console.log('D')
    setTimeout(() => console.log('E'), 0)
  })
  .then(() => console.log('F'))

;(async () => {
  console.log('G')
  await null
  console.log('H')
})()

console.log('I')
```

`.then(...).then(...)` zincirinde ikinci `then`, birincinin **bitmesini** bekler. Sondaki `(async () => { ... })()` ise bir `async` fonksiyonu tanımlayıp hemen çağırır.

::: details Cevap: A, G, I, C, D, H, F, B, E
**1. Senkron aşama (ana kod)**

- `A` yazılır.
- `B`'nin callback'i zamanlayıcıya verilir; süre dolunca görev kuyruğuna girer.
- `C` mikro görev kuyruğuna girer.
- Promise hazır olduğu için ilk `then` (`D`) mikro görev kuyruğuna girer. İkinci `then` (`F`) birincinin bitmesini bekler; henüz hiçbir kuyrukta değildir.
- `async` fonksiyon çağrılır. Gövdesi ilk `await`'e kadar senkron çalışır: `G` yazılır. `await null` fonksiyonun geri kalanını (`H`) mikro görev kuyruğuna koyar ve fonksiyondan çıkılır.
- `I` yazılır.

Durum: çıktı `A G I` · mikro görevler `[C, D, H]` · görevler `[B]`

**2. Mikro görevler (kuyruk boşalana kadar)**

- `C` yazılır.
- `D` yazılır. İçindeki `setTimeout`, `E`'yi görev kuyruğuna gönderir. İlk `then` bittiği için ikinci `then` (`F`) mikro görev kuyruğunun **sonuna** eklenir. Kuyruk artık `[H, F]`.
- `H` yazılır.
- Kuyruk henüz boş değil: `F` yazılır.

Durum: çıktı `C D H F` · görevler `[B, E]`

**3. Görevler (her seferinde bir tane)**

- `B` çalışır. Ardından mikro görev kuyruğuna bakılır: boş.
- `E` çalışır.

Durum: çıktı `B E`

Çıktı, Node.js 24'te kod ister CommonJS (`.js`) ister ES modülü (`.mjs`) olarak çalışsın aynıdır; tarayıcılarda da değişmez.
:::

### Görev ve mikro görev kaynakları

Hangi aracın hangi kuyruğa iş gönderdiğini bilmek, sırayı tahmin etmenin anahtarıdır:

| Görev (task, makro görev) kaynakları | Mikro görev (microtask) kaynakları |
| --- | --- |
| `setTimeout`, `setInterval` callback'leri | `Promise`'in `then`, `catch`, `finally` callback'leri |
| Kullanıcı olayları: `click`, `keydown`, `input` | `await` ifadesinden sonra kalan kod |
| Ağ ve G/Ç olayları: WebSocket mesajı, Node.js'te dosya ve soket callback'leri | `queueMicrotask(fn)` |
| `MessageChannel` ve `postMessage` mesajları | `MutationObserver` callback'leri (tarayıcı) |
| Node.js'te `setImmediate` | Node.js'te `process.nextTick` (ayrı ve daha öncelikli bir kuyruk) |
| Tarayıcıda HTML ayrıştırma, bir betiğin çalıştırılması | |

Görev kuyruğu aslında tek bir kuyruk olmak zorunda değildir. HTML standardı, tarayıcının farklı kaynaklar için farklı görev kuyrukları tutmasına ve örneğin kullanıcı tıklamalarına öncelik vermesine izin verir. Mikro görev kuyruğu ise tektir ve her görevden sonra **tamamen** boşaltılır.

### Mikro görevlerle aç bırakma

Mutfak kuralının ikinci adımını hatırlayın: aşçı, panodaki acil notlar **bitene kadar** yeni fişe geçmez. Peki her acil not, bitince panoya yeni bir acil not asıyorsa? Aşçı sonsuza kadar notlarla uğraşır, siparişler hiç pişmez. Buna **aç bırakma** (**starvation**) denir:

```js
function sonsuzMikro() {
  queueMicrotask(sonsuzMikro) // her çalıştığında kendini yeniden kuyruğa koyar
}
sonsuzMikro()
// Sayfa donar: tıklamalar, zamanlayıcılar ve ekran çizimi hiç sıra alamaz.
```

Aynı fikri `setTimeout(sonsuzGorev, 0)` ile yazsaydınız sayfa donmazdı. Çünkü her görev bir fiştir ve iki fiş arasında diğer fişler (tıklamalar, çizim) de sıra alabilir. Yine de boşuna işlemci harcamış olurdunuz.

### Olay döngüsünü kilitlemek

Olay döngüsü ancak çağrı yığını boşaldığında çalışabilir. Uzun süren senkron bir iş, yığını boşaltmadığı için olay döngüsünü tamamen durdurur:

```js
const bitis = Date.now() + 3000
while (Date.now() < bitis) {
  // 3 saniye boyunca: tıklamalara tepki yok, zamanlayıcılar çalışmaz,
  // tarayıcıda ekran güncellenmez; Node.js'te gelen istekler bekler.
}
```

::: warning Ağır hesaplamaları ana iş parçacığında yapmayın
Çok büyük bir JSON verisini çözmek, büyük bir diziyi sıralamak, görüntü işlemek gibi işler çağrı yığınını uzun süre meşgul eder. Üç çözüm vardır:

1. **İşi parçalara bölmek.** Her parçadan sonra kısa bir ara verip olay döngüsünün diğer işlere bakmasına fırsat tanırsınız. Bunun için bir sonraki parçayı `setTimeout` ile planlayabilir ya da tarayıcıda `scheduler.yield()` kullanabilirsiniz.
2. **İşi bir worker'a taşımak.** Worker, kendi iş parçacığında çalışan ayrı bir JavaScript ortamıdır (aşağıda anlatılıyor). Mutfağa ikinci bir aşçı almak gibidir.
3. **Node.js'te** aynı amaçla `worker_threads` modülünü kullanmak.
:::

## ECMAScript'in terimleri: Agent, Realm, Job

Bu bölüm dilin standardının kullandığı terimleri tanıtır. İlk okumada atlayabilirsiniz; ileride standart metinlerini ya da ayrıntılı makaleleri okurken işinize yarayacak.

İlginç bir gerçek: JavaScript dilinin standardı ECMAScript, olay döngüsünü **tanımlamaz**. Bu işi host'a bırakır. Standart yalnızca, olay döngüsünün üzerine oturacağı soyut kavramları tanımlar:

| Kavram | Tanım | Örnek |
| --- | --- | --- |
| **Agent** | Kendi çağrı yığını olan (standardın diliyle **execution context stack**), tek iş parçacığında kod çalıştıran soyut birim. Mutfak benzetmesinde bir aşçı. | Bir sekmenin ana iş parçacığı bir agent'tır; her Web Worker ayrı bir agent'tır. |
| **Agent cluster** | Belleği paylaşabilen agent'lar grubu. | `SharedArrayBuffer` yalnızca aynı küme içindeki agent'lar arasında paylaşılabilir. |
| **Realm** | Bir küresel nesne, yerleşik nesnelerin (`Array`, `Object`…) bir kopyası ve küresel kapsamdan oluşan ayrı bir "dünya". | Sayfaya gömülü her `iframe` ayrı bir realm'dir. Bu yüzden başka bir iframe'den gelen bir dizi için `dizi instanceof Array` sonucu `false` olabilir: o dizi, öbür dünyanın `Array`'iyle üretilmiştir. `Array.isArray(dizi)` ise her durumda `true` döner. |
| **Execution context** | Çalışan kodun durumunu (değişkenler, `this`, hangi realm'de olduğu) tutan kayıt. Çağrı yığınının elemanlarıdır. | Her fonksiyon çağrısı yeni bir yürütme bağlamı oluşturur; yukarıdaki "çerçeve" budur. |
| **Job** | Başka hiçbir kod çalışmıyorken başlatılan soyut iş birimi. | Promise callback'leri birer "Promise job"dır. |

Standart, işleri host'a teslim etmek için **host kancaları** (**host hooks**) tanımlar. Örneğin **HostEnqueuePromiseJob**, "bu Promise işini sıraya koy" isteğini host'a iletir. Tarayıcılar bu işi mikro görev kuyruğuna koyar; Node.js de V8'in mikro görev kuyruğunu kullanır. Kısaca: **standart işleri tanımlar, host olay döngüsünü tanımlar.** Tarayıcının olay döngüsü HTML Standardı'nın "event loops" bölümünde, Node.js'in olay döngüsü ise libuv ve Node.js belgelerinde anlatılır.

## Çalışma zamanlarının karşılaştırması

| | Tarayıcı | Node.js | Deno | Bun |
| --- | --- | --- | --- | --- |
| Motor | V8, SpiderMonkey, JavaScriptCore | V8 | V8 | JavaScriptCore |
| Olay döngüsü | HTML Standardı'na göre: görevler, mikro görevler, render adımları | libuv; fazlar (timers, poll, check…) | Rust ile yazılmış, Tokio kütüphanesi üzerinde | Kendi uygulaması (Zig) |
| Küresel nesne | `window` (worker'larda `self`) | `globalThis` (eski adı `global`) | `globalThis` | `globalThis` |
| Öne çıkan API'ler | DOM, Fetch, Storage, Canvas | `fs`, `http`, `net`, `process`, `Buffer` | Web API'leri, `Deno.*`, Node.js uyumluluğu | `Bun.*`, Node.js API'leri, Web API'leri |
| Ek kuyruklar | Render fırsatları, `requestAnimationFrame` | `process.nextTick`, `setImmediate` | Node.js uyumluluğu için `process.nextTick` | Node.js uyumluluğu için `process.nextTick`, `setImmediate` |
| Güvenlik modeli | Aynı köken politikası, sandbox | Varsayılan olarak tam erişim; isteğe bağlı izin modeli (`--permission`) | Varsayılan olarak erişim yok; izinler bayraklarla verilir | Varsayılan olarak tam erişim |
| TypeScript | Önce JavaScript'e çevrilmesi gerekir | Tip bilgisini silerek doğrudan çalıştırma (**type stripping**) | Yerleşik | Yerleşik |

`globalThis` her ortamda küresel nesneyi verir; ortamlar arası taşınabilir kod için bunu kullanın. Ayrıntılar: [Browser Runtime](./browser-runtime) ve [Node.js Runtime](./nodejs-runtime).

## Worker'lar: birden fazla iş parçacığı

"Tek iş parçacığı" kuralı bir **agent** içindir. Bir çalışma zamanı birden fazla agent çalıştırabilir; mutfağa ikinci, üçüncü aşçıyı almak gibi:

- Tarayıcıda **Web Worker**, **Shared Worker**, **Service Worker**
- Node.js'te `worker_threads` modülü
- Deno ve Bun'da web standardındaki `Worker`

Her worker'ın kendi çağrı yığını, kendi heap'i, kendi olay döngüsü ve kendi küresel nesnesi vardır. Bu yüzden worker'lar birbirinin değişkenlerine erişemez. Haberleşmek için birbirlerine **mesaj gönderirler** (**message passing**). Aşçılar birbirinin tezgahına uzanmaz, birbirine not yollar.

Aşağıdaki örnekte ana sayfa bir worker'a bir dizi gönderiyor, worker diziyi sıralayıp geri yolluyor:

```js
// ana.js (tarayıcı)
const worker = new Worker('hesap.js', { type: 'module' }) // yeni bir aşçı işe başlar

worker.postMessage({ sayilar: [3, 1, 2] }) // worker'a mesaj gönder

worker.addEventListener('message', (olay) => {
  // worker'dan mesaj gelince çalışır
  console.log('Sonuç:', olay.data) // → Sonuç: [1, 2, 3]
})
```

```js
// hesap.js (worker)
self.addEventListener('message', (olay) => {
  // ana sayfadan mesaj gelince çalışır
  const sirali = olay.data.sayilar.toSorted((a, b) => a - b) // küçükten büyüğe sırala
  self.postMessage(sirali) // sonucu geri gönder
})
```

İki dosya da aynı kalıbı kullanır: `postMessage` ile mesaj gönderilir, `message` olayıyla mesaj alınır. Worker'daki `self`, worker'ın kendi küresel nesnesidir. Mesajlar görev olarak karşı tarafın görev kuyruğuna girer.

`postMessage` ile gönderilen veri karşı tarafa **kopyalanarak** gider. Bunun için **yapısal klonlama** (**structured clone**) adlı bir algoritma kullanılır. Nesneler, diziler, `Map`, `Set`, `Date`, `RegExp`, `ArrayBuffer` ve typed array'ler kopyalanabilir. Fonksiyonlar ve sayfa öğeleri (DOM düğümleri) kopyalanamaz; denerseniz `DataCloneError` hatası alırsınız. Sınıf örnekleri kopyalanır ama sınıfını kaybeder ve düz bir nesneye dönüşür. Aynı algoritmayı `structuredClone()` fonksiyonuyla kendiniz de kullanabilirsiniz.

Büyük ikili veriyi kopyalamak yavaş olabilir. Bunun yerine veriyi **aktarabilirsiniz** (**transferable objects**): `postMessage(veri, [veri.buffer])` çağrısında `ArrayBuffer`'ın sahipliği karşı tarafa geçer. Gönderen taraf ona artık erişemez, ama kopyalama maliyeti de olmaz. Bir kutuyu fotokopisini çekip göndermek yerine kutunun kendisini teslim etmek gibidir.

### SharedArrayBuffer ve Atomics

Bazen kopyalamak ya da aktarmak yetmez ve birden fazla agent'ın **aynı belleği** gerçekten paylaşması gerekir. **SharedArrayBuffer** bunu sağlar. Ama iki aşçı aynı deftere aynı anda yazarsa karışıklık çıkar: sonuç, kimin önce yazdığına bağlı olarak değişebilir. Bu tür hatalara **yarış koşulu** (**race condition**) denir. **Atomics** nesnesi, yarıda kesilemeyen (**atomic**) okuma ve yazma işlemleri sunarak bunu önler:

```js
const paylasilan = new SharedArrayBuffer(4) // 4 baytlık paylaşılan bellek
const sayac = new Int32Array(paylasilan)    // bu belleği tamsayı dizisi olarak kullan

Atomics.add(sayac, 0, 1)   // sayac[0]'ı, araya kimse giremeyecek şekilde 1 artır
Atomics.load(sayac, 0)     // → 1
// Atomics.wait / Atomics.notify: bir agent'ı bekletip başka bir agent'tan uyandırma
```

::: warning SharedArrayBuffer ve köken yalıtımı
İşlemcilerdeki Spectre güvenlik açıkları ortaya çıktıktan sonra tarayıcılar `SharedArrayBuffer`'ı yalnızca **köken yalıtımlı** (**cross-origin isolated**) sayfalarda etkinleştirir. Bunun için sayfanın `Cross-Origin-Opener-Policy: same-origin` ve `Cross-Origin-Embedder-Policy: require-corp` (destekleyen tarayıcılarda `credentialless` da olur) HTTP başlıklarıyla sunulması gerekir. Sayfanın bu durumda olup olmadığını `crossOriginIsolated` küresel değeri gösterir. Node.js'te böyle bir kısıtlama yoktur.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Çalışma zamanı | Runtime | Motoru içine alan, API sağlayan ve olay döngüsünü işleten yazılım. |
| Host (ev sahibi) | Host | Motoru içinde barındıran program: tarayıcı, Node.js… |
| Senkron (eşzamanlı) | Synchronous | Satırların birbirini bekleyerek sırayla çalışması. |
| Asenkron (eşzamansız) | Asynchronous | Bir işin sonraya bırakılması; sonucun hazır olunca işlenmesi. |
| Geri çağırma fonksiyonu | Callback | Bir iş bitince çağrılmak üzere başka bir koda verilen fonksiyon. |
| Olay döngüsü | Event loop | Çağrı yığını boşaldığında kuyruklardan sıradaki işi alan düzen. |
| Görev | Task (macrotask) | Zamanlayıcı, olay, G/Ç gibi kaynaklardan gelen iş birimi. Her turda bir tane çalışır. |
| Mikro görev | Microtask | Promise callback'leri, `await` sonrası ve `queueMicrotask` işleri. Her görevden sonra hepsi çalışır. |
| İş parçacığı | Thread | Bir program içindeki bağımsız çalışma akışı. |
| Sonuna kadar çalıştır | Run-to-completion | Başlayan bir işin araya başka iş girmeden bitmesi ilkesi. |
| Giriş/çıkış (G/Ç) | Input/output (I/O) | Programın dış dünyayla veri alışverişi: ağ, dosya, klavye. |
| Engellemeyen G/Ç | Non-blocking I/O | Uzun G/Ç işlerinin beklenmeden host'a devredilmesi. |
| Olay güdümlü | Event-driven | Programın gelen olaylara tepki veren parçalardan oluşması. |
| Yığın çerçevesi | Stack frame | Bir fonksiyon çağrısının çağrı yığınındaki kaydı. |
| Yığın izi | Stack trace | Hata anındaki çağrı yığınının dökümü. |
| Yığın taşması | Stack overflow | Çağrı yığınının sınırının aşılması. |
| Özyineleme | Recursion | Bir fonksiyonun kendini çağırması. |
| Aç bırakma | Starvation | Bir kuyruğun sürekli dolu kalıp diğer işlerin hiç sıra alamaması. |
| Ajan | Agent | Kendi çağrı yığınıyla tek iş parçacığında kod çalıştıran soyut birim. |
| Alem | Realm | Küresel nesne, yerleşik nesneler ve küresel kapsamdan oluşan bütün. |
| Yürütme bağlamı | Execution context | Çalışan kodun değişken, `this` ve realm bilgisini tutan kayıt. |
| İş | Job | ECMAScript'te, başka kod çalışmıyorken başlatılan soyut iş birimi. |
| Host kancası | Host hook | Standardın, belirli kararları host'a bıraktığı soyut işlem (HostEnqueuePromiseJob gibi). |
| Mesajlaşma | Message passing | Agent'ların veriyi kopyalayarak ya da aktararak haberleşmesi. |
| Yapısal klonlama | Structured clone | `postMessage` ve `structuredClone` tarafından kullanılan derin kopyalama algoritması. |
| Aktarılabilir nesne | Transferable object | Kopyalanmadan sahipliği başka agent'a geçirilebilen nesne (`ArrayBuffer` gibi). |
| Yarış koşulu | Race condition | Sonucun işlemlerin zamanlamasına bağlı olarak değiştiği hata durumu. |
| Köken yalıtımı | Cross-origin isolation | `SharedArrayBuffer` gibi güçlü özellikleri açan güvenlik durumu. |

## Özet

::: tip Özet
- Motor dili çalıştırır; çalışma zamanı motoru içine alır, host API'lerini ve olay döngüsünü ekler. Aynı V8, Chrome'da ve Node.js'te farklı yeteneklerle çalışır.
- Senkron kod sırayla çalışır. Asenkron araçlar (`setTimeout`, Promise, ağ istekleri) işi sonraya bırakır ve sonucu bir callback ile teslim eder.
- Çalışma zamanının parçaları: heap, call stack, host API'leri, görev kuyruğu, mikro görev kuyruğu ve olay döngüsü.
- JavaScript tek iş parçacıklıdır ve "sonuna kadar çalıştır" ilkesine uyar: çalışan kodu hiçbir callback yarıda kesemez. Uzun beklemeler host'a devredilir.
- Sıra: **senkron kod → bütün mikro görevler → bir görev → bütün mikro görevler → …** Bu yüzden `1`, `setTimeout(2)`, `then(3)`, `4` sırasıyla yazılan kodun çıktısı `1 4 3 2` olur.
- Mikro görev kuyruğu boşalmadan döngü ilerlemez. Kendini sürekli yeniden kuyruğa koyan bir mikro görev ya da uzun bir senkron döngü bütün çalışma zamanını kilitler.
- ECMAScript işleri (job) tanımlar, olay döngüsünü host tanımlar. Agent, Realm ve Job standardın soyut kavramlarıdır.
- Worker'lar ayrı agent'lardır: mesajlaşma ve yapısal klonlamayla haberleşir, `SharedArrayBuffer` ve `Atomics` ile bellek paylaşabilir.
:::

## Kaynaklar

- [MDN: JavaScript execution model](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Execution_model)
- [MDN: In depth: Microtasks and the JavaScript runtime environment](https://developer.mozilla.org/docs/Web/API/HTML_DOM_API/Microtask_guide/In_depth)
- [MDN: Using microtasks with queueMicrotask()](https://developer.mozilla.org/docs/Web/API/HTML_DOM_API/Microtask_guide)
- [HTML Standard: Event loops](https://html.spec.whatwg.org/multipage/webappapis.html#event-loops)
- [ECMA-262: Jobs and Host Operations to Enqueue Jobs](https://tc39.es/ecma262/#sec-jobs)
- [ECMA-262: Agents](https://tc39.es/ecma262/#sec-agents)
- [Jake Archibald: Tasks, microtasks, queues and schedules](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/)
- [Node.js: The Node.js Event Loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick)
- [MDN: Structured clone algorithm](https://developer.mozilla.org/docs/Web/API/Web_Workers_API/Structured_clone_algorithm)
- [MDN: SharedArrayBuffer](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer)
