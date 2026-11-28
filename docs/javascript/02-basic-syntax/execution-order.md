---
title: Çalışma sırası (Execution Order)
description: Bir JavaScript dosyasının satırlarının hangi sırayla çalıştığı; ayrıştırma, hazırlık ve yürütme aşamaları, yukarı taşıma (hoisting) ve geçici ölü bölge, fonksiyon çağrısıyla atlama, hatanın akışı kesmesi, birden çok script ve modülün sırası, eşzamanlı kod, mikro görevler ve görevler.
---

# Çalışma sırası (Execution Order)

"JavaScript kodu yukarıdan aşağıya çalışır" cümlesi çoğu zaman doğrudur ama eksiktir. Bir fonksiyonu tanımından önceki satırda çağırabilirsiniz; ama aynı şeyi `let` ile tanımlanmış bir değişkene yaparsanız hata alırsınız. Dosyanın 50. satırındaki bir yazım hatası 1. satırın çalışmasını engeller. `setTimeout(..., 0)` ile verdiğiniz kod, kendisinden sonra yazılmış satırlardan sonra çalışır. Bu sayfa, **çalışma sırasını** (**execution order**) belirleyen kuralları "dosyadaki satırlar hangi sırayla çalışır?" sorusu üzerinden adım adım anlatır.

::: info Bu konuda
- Bir dosyanın üç aşaması: ayrıştırma, hazırlık ve yürütme
- Sözdizimi hatasının neden hiçbir satırı çalıştırmadığı
- Yukarı taşıma (**hoisting**): `function`, `var`, `let`, `const` ve `class` farkı
- Geçici ölü bölge (**temporal dead zone**, TDZ)
- Yürütme: yukarıdan aşağıya akış, fonksiyon çağrısıyla atlama ve geri dönme
- Hatanın akışı kesmesi
- Bir sayfadaki birden çok script'in sırası
- Modüllerin sırası: önce bağımlılıklar
- Eşzamanlı kod, mikro görevler ve görevler: geri çağrılar ne zaman çalışır?
:::

## Üç aşama

Motor bir dosyayı aldığında satır satır okuyup hemen çalıştırmaz. ECMA-262'ye göre bir betik üç aşamadan geçer:

1. **Ayrıştırma** (**parsing**): Dosyanın **tamamı** okunur, sözdizimi denetlenir ve bir sözdizimi ağacı (**AST**) kurulur.
2. **Hazırlık** (**declaration instantiation**): Kodun en üst düzeyindeki bildirimler bulunur ve her ad için bellekte bir yer açılır. Bu, eğitim kaynaklarında genellikle **oluşturma aşaması** (**creation phase**) diye anılır; "yukarı taşıma" denen davranışın kaynağı budur.
3. **Yürütme** (**evaluation**): Deyimler yukarıdan aşağıya, sırayla çalıştırılır.

<ExecutionPhasesDiagram />

Her fonksiyon çağrısında son iki aşama o fonksiyon için küçük ölçekte tekrarlanır: fonksiyonun parametreleri ve iç bildirimleri hazırlanır, sonra gövdesi çalıştırılır.

| Aşama | ECMA-262'deki karşılığı | Bu aşamada fırlatılabilecek hatalar |
| --- | --- | --- |
| Ayrıştırma | `ParseScript`, `ParseModule` ve erken hatalar (**early errors**) | `SyntaxError` |
| Hazırlık | `GlobalDeclarationInstantiation`, fonksiyonlar için `FunctionDeclarationInstantiation` | `SyntaxError` (küresel ad çakışması) |
| Yürütme | `ScriptEvaluation`, deyimlerin değerlendirilmesi | `ReferenceError`, `TypeError`, `RangeError`… |

Bu aşamaların motorun içinde nasıl gerçekleştiği (token'lar, AST, bytecode, JIT) [JavaScript Engine](../01-introduction/javascript-engine) sayfasında anlatıldı. Burada sizi ilgilendiren, her aşamanın kodunuzun **görünür davranışına** etkisidir.

## Aşama 1: Ayrıştırma

Motor tek satırı bile çalıştırmadan önce dosyanın tamamının sözdizimine uygun olduğundan emin olur. Dosyanın herhangi bir yerinde bir sözdizimi hatası varsa betiğin **hiçbir satırı çalışmaz**:

```js
console.log('1. satır') // yazılmaz
console.log('2. satır') // yazılmaz

let toplam = ;          // SyntaxError: Unexpected token ';'
```

Konsolda yalnızca hata mesajı görünür. Bu davranış, "kod yukarıdan aşağıya çalışır" sezgisiyle çelişir; çünkü hata 3. satırdadır ama 1. satır da çalışmamıştır. Neden böyle olduğu açıktır: motor, yarım kalacağını bildiği bir programı başlatmaz.

Ayrıştırma sırasında yakalanan hatalara **erken hata** (**early error**) denir. Yalnızca yanlış yazılmış kod değil, dilbilgisine uyan ama kurallarca yasaklanmış yapılar da bu gruptadır:

```js
console.log('başladı') // yazılmaz

let ad = 'Ada'
let ad = 'Alan' // SyntaxError: Identifier 'ad' has already been declared
```

[Katı mod (Strict Mode)](./strict-mode) yasaklarının çoğu (`with`, `010`, yinelenen parametreler) da erken hatadır.

::: info Tembel ayrıştırma bu kuralı değiştirmez
Motorlar hızlı açılış için fonksiyon gövdelerini çağrılana kadar tam olarak derlemez (**lazy parsing**). Ama bu gövdeleri yine de bir **ön ayrıştırıcıdan** (**preparser**) geçirir ve sözdizimi hatalarını hemen bildirir. Hiç çağrılmayacak bir fonksiyondaki yazım hatası da bütün dosyayı durdurur.
:::

## Aşama 2: Hazırlık ve yukarı taşıma

Ayrıştırma başarılı olursa motor, ilk satırı çalıştırmadan önce kodun üst düzeyindeki bütün bildirimleri bulur ve her ad için bir **bağ** (**binding**), yani adla değeri bağlayan bir kayıt oluşturur. Bildirimin türüne göre bu bağın başlangıç durumu farklıdır:

| Bildirim | Hazırlıkta ne olur? | Bildirim satırından önce kullanılırsa |
| --- | --- | --- |
| `function selamla() {}` | Bağ oluşturulur ve **fonksiyonun kendisiyle** başlatılır. | Çalışır: fonksiyon çağrılabilir. |
| `var sayac = 1` | Bağ oluşturulur ve **`undefined`** ile başlatılır. Atama (`= 1`) kendi satırında yapılır. | Hata yok, değer `undefined`. |
| `let ad = 'Ada'` | Bağ oluşturulur ama **başlatılmaz** (**uninitialized**). | `ReferenceError` |
| `const PI = 3.14` | `let` ile aynı. | `ReferenceError` |
| `class Nokta {}` | `let` ile aynı. | `ReferenceError` |
| `import { a } from './a.js'` | Modül bağlanırken bağ oluşturulur ve dışa aktaran modüldeki değere bağlanır. | Bağımlı modül çoktan çalıştığı için genellikle kullanılabilir. |

Bu davranışa **yukarı taşıma** (**hoisting**) denir; sanki bildirimler kapsamın en üstüne taşınmış gibi görünür. Gerçekte hiçbir satır yer değiştirmez: yalnızca adlar, kod çalışmaya başlamadan önce oluşturulmuştur.

```js
console.log(typeof selamla) // → 'function'
console.log(sayac)          // → undefined
console.log(ad)             // ReferenceError: Cannot access 'ad' before initialization

var sayac = 1
let ad = 'Ada'
function selamla() { return 'merhaba' }
```

<HoistingStatesDiagram />

Değişkenler, fonksiyonlar ve sınıflar ilerleyen bölümlerde ayrıntılı anlatılacak. Burada önemli olan, bu farkların **çalışma sırasından** doğduğunu görmektir: hazırlık aşaması bağları oluşturur, yürütme aşaması onlara değer verir.

### Geçici ölü bölge (TDZ)

`let`, `const` ve `class` bağlarının, kapsamın başından bildirim satırı çalışana kadar geçen süre içindeki durumuna **geçici ölü bölge** (**temporal dead zone**, TDZ) denir. Bu sürede ad vardır ama ona dokunulamaz: okumak da yazmak da `ReferenceError` fırlatır.

Adındaki "geçici" (**temporal**) sözcüğü önemlidir: TDZ kodun **yazılış sırasına** değil, **çalışma sırasına** bağlıdır. Bildirimden önce yazılmış bir fonksiyon, bildirim çalıştıktan sonra çağrılırsa sorun yoktur:

```js
function goster() {
  return mesaj // bu satır yazılış olarak bildirimden önce
}

let mesaj = 'hazır'
console.log(goster()) // → hazır: çağrı anında mesaj çoktan başlatılmıştı
```

```js
function goster() {
  return mesaj
}

console.log(goster()) // ReferenceError: Cannot access 'mesaj' before initialization
let mesaj = 'hazır'
```

::: warning `typeof` TDZ'de güvenli değildir
Hiç bildirilmemiş bir ad için `typeof` hata vermez ve `'undefined'` döndürür. Ama TDZ'deki bir ad için `typeof` da `ReferenceError` fırlatır:

```js
console.log(typeof hicYok) // → 'undefined'
console.log(typeof sonra)  // ReferenceError: Cannot access 'sonra' before initialization
let sonra = 1
```
:::

::: warning Fonksiyon ifadesi yukarı taşınmaz
Yalnızca `function ad() {}` biçimindeki **fonksiyon bildirimi** (**function declaration**) hazır olarak yukarı taşınır. Bir değişkene atanan **fonksiyon ifadesi** (**function expression**) ya da ok fonksiyonu, o değişkenin kurallarına uyar:

```js
selamla()  // TypeError: selamla is not a function  (var: değer henüz undefined)
var selamla = function () { return 'merhaba' }

hesapla()  // ReferenceError: Cannot access 'hesapla' before initialization  (const: TDZ)
const hesapla = () => 42
```

Bildirim ile ifade arasındaki fark [Bildirim (Declaration)](./declaration) ve [İfade (Expression)](./expression) konularında anlatılır.
:::

::: tip TDZ neden var?
`var`'ın `undefined` ile başlaması, bir değişkeni değer almadan kullanmanıza sessizce izin verir ve hataları gizler. ES2015, `let` ve `const` için bunun yerine yüksek sesle hata vermeyi seçti. `const` için bu zorunluydu: bir sabitin önce `undefined`, sonra başka bir değer görünmesi "sabit" kavramıyla çelişirdi.
:::

## Aşama 3: Yürütme

Hazırlık bitince deyimler **yukarıdan aşağıya**, birer birer çalıştırılır. Bir deyim tamamen bitmeden sonrakine geçilmez. Bu temel sırayı yalnızca üç şey değiştirir:

- **Denetim akışı deyimleri** (**control flow statements**): `if`, `for`, `while`, `switch`, `break`, `continue`, `return`, `throw`. Bunlar bazı satırları atlatır ya da tekrar ettirir; ilerleyen bölümlerde anlatılacak.
- **Fonksiyon çağrıları**: Akış, çağrılan fonksiyonun gövdesine atlar ve fonksiyon bitince çağrının yapıldığı yere döner.
- **Hatalar**: Yakalanmayan bir hata akışı keser.

### Fonksiyon çağrısıyla atlama

Bir fonksiyon bildirimi, yürütme sırasında üzerinden geçildiğinde **çalışmaz**; çünkü hazırlık aşamasında zaten oluşturulmuştur. Gövde ancak fonksiyon çağrıldığında çalışır:

```js
console.log('A')

function hesapla(x) {
  console.log('B')
  return x * 2
}

console.log('C')
const sonuc = hesapla(5)
console.log('D', sonuc)

// Çıktı:
// → A
// → C
// → B
// → D 10
```

<CallJumpDiagram />

Akışın nereye döneceğini motor **çağrı yığını** (**call stack**) ile izler: her çağrı yığına bir çerçeve ekler, `return` (ya da gövdenin sonu) bu çerçeveyi çıkarır ve akış bir alttaki çerçevede, kaldığı yerden devam eder. Bir fonksiyon başka bir fonksiyonu çağırırsa yığın büyür; bu yüzden akış istediği kadar iç içe atlayıp geri dönebilir. Çağrı yığınının adım adım çalışması ve yığın taşması [JavaScript Runtime](../01-introduction/javascript-runtime) sayfasında anlatıldı.

### Hata akışı keser

Yürütme sırasında yakalanmayan bir hata fırlatılırsa betiğin **geri kalanı çalışmaz**. Hatadan önceki satırlar çalışmış ve etkilerini bırakmıştır; geri alınmazlar:

```js
console.log('1')        // → 1
const ayar = null
console.log(ayar.tema)  // TypeError: Cannot read properties of null (reading 'tema')
console.log('3')        // çalışmaz
```

Ayrıştırma hatasıyla farkı şudur: burada dosya geçerlidir, sorun yalnızca o satır çalıştığında ortaya çıkar. Hata bir fonksiyonun içinde fırlatılırsa, çağrı yığınındaki fonksiyonlar birer birer terk edilir (**stack unwinding**) ta ki hatayı yakalayan bir `try...catch` bulunana ya da yığın boşalana kadar. Hata yakalama ilerleyen bölümlerde anlatılacak.

::: warning Hata yalnızca o betiği durdurur
Bir betikteki yakalanmamış hata, sayfadaki **diğer** script'leri ya da sonradan çalışacak olay işleyicilerini durdurmaz. Uygulamanız yarım başlatılmış bir durumda çalışmaya devam edebilir: düğmeler görünür ama dinleyicileri hiç eklenmemiştir. Konsoldaki hataları her zaman ciddiye alın.
:::

## Bir sayfada birden çok script

Bir HTML sayfasındaki her `<script>` öğesi **ayrı bir betiktir**: kendi başına ayrıştırılır, hazırlanır ve yürütülür. Bunun üç sonucu vardır:

1. **Yukarı taşıma betik sınırını aşmaz.** Sonraki bir betikteki fonksiyon bildirimi, önceki betik çalışırken henüz yoktur.
2. **Bir betikteki sözdizimi hatası diğerlerini etkilemez.** Yalnızca o betik atlanır.
3. **Küresel kapsam ortaktır.** Önceki betiklerin küresel bildirimleri sonrakilerde görünür; ayrıntısı [Betik yapısı (Script Structure)](./script-structure) konusunda.

```html
<script>
  console.log(typeof kaydet) // → 'undefined': ikinci betik henüz ayrıştırılmadı
  // kaydet()               // ReferenceError: kaydet is not defined
</script>
<script>
  function kaydet() {}
  console.log(typeof kaydet) // → 'function'
</script>
<script>
  console.log('üçüncü' // SyntaxError: missing ) after argument list
</script>
<script>
  console.log('dördüncü') // → dördüncü: önceki betiğin hatası buna dokunmaz
</script>
```

Betiklerin **hangi sırayla** çalışacağını öğelerin nitelikleri belirler:

| Tür | Ne zaman çalışır? | Kendi aralarındaki sıra |
| --- | --- | --- |
| Klasik `<script>` | Ayrıştırıcı ona ulaşınca, hemen | Belgedeki sıra |
| `<script defer>` | HTML ayrıştırması bitince, `DOMContentLoaded`'dan önce | Belgedeki sıra |
| `<script type="module">` | `defer` gibi; bağımlılıkları da yüklendikten sonra | Belgedeki sıra |
| `<script async>` | İndirmesi biter bitmez | Garanti yok: önce inen önce çalışır |

<ScriptLoadingDiagram />

Bu stratejilerin ayrıntıları ve sayfa yaşam döngüsü [JavaScript ve HTML ilişkisi](../01-introduction/javascript-and-html) sayfasında anlatıldı.

::: info Betikler arasında mikro görevler çalışır
Tarayıcı, her betik bittiğinde ve çağrı yığını boşaldığında mikro görev kuyruğunu boşaltır (HTML Standardı'nda "clean up after running script" adımı). Bu yüzden bir betiğin `Promise` geri çağrısı, bir sonraki betikten **önce** çalışır:

```html
<script>
  Promise.resolve().then(() => console.log('mikro görev'))
  console.log('birinci betik')
</script>
<script>
  console.log('ikinci betik')
</script>
<!-- Çıktı: birinci betik → mikro görev → ikinci betik -->
```
:::

## Modüllerde sıra

ES modülleri sırayı farklı belirler. Tarayıcı ya da Node.js bir modülü çalıştırmadan önce:

1. **Yükleme**: Modülün `import` ettiği bütün dosyaları ve onların bağımlılıklarını bulur, indirir ve ayrıştırır. Sonuç bir **modül grafiğidir** (**module graph**).
2. **Bağlama** (**linking**): Her modülün dışa aktardığı adları, onları içe aktaran modüllerdeki bağlara bağlar. Bu, modüller için hazırlık aşamasıdır.
3. **Yürütme**: Modülleri **önce bağımlılıklar** sırasıyla çalıştırır: bir modül, içe aktardığı bütün modüller çalıştıktan sonra çalışır. Kardeş bağımlılıklar `import` satırlarının yazılış sırasıyla ele alınır. Her modül yalnızca **bir kez** çalışır.

```js
// main.js
console.log('main gövdesi')
import './a.js'
import './b.js'

// a.js
import './c.js'
console.log('a')

// b.js
console.log('b')

// c.js
console.log('c')
```

```text
c
a
b
main gövdesi
```

`main.js` içindeki `console.log`, `import` satırlarından **önce** yazılmıştır ama en son çalışır. Çünkü `import` bildirimleri yürütme sırasında değil, yükleme ve bağlama aşamalarında işlenir; gövdenin ilk satırı çalıştığında bütün bağımlılıklar çoktan çalışmıştır. Bu yüzden `import`'ları dosyanın başına yazmak gelenektir: kod, gerçekte olan sırayı göstersin.

::: warning Döngüsel içe aktarma ve TDZ
`a.js` `b.js`'yi, `b.js` de `a.js`'yi içe aktarırsa (**döngüsel bağımlılık**, **circular dependency**) birinin gövdesi, ötekinin gövdesi henüz bitmeden çalışır. Bu durumda henüz çalışmamış modülün `let`, `const` ya da `class` ile dışa aktardığı bir ada erişmek, TDZ yüzünden `ReferenceError` fırlatır. Döngüsel bağımlılıklardan kaçının ya da paylaşılan kodu üçüncü bir modüle taşıyın.
:::

::: details Üst düzey `await` ve sıra
ES2022'den beri modüllerin üst düzeyinde `await` kullanılabilir. Bir modül üst düzeyde bir `Promise`'i beklerken, onu içe aktaran modüller de bekler: `main.js`'nin gövdesi, `a.js`'nin bütün üst düzey `await`'leri tamamlanmadan başlamaz. Bu güçlü ama dikkat isteyen bir araçtır; yavaş bir ağ isteğini üst düzeyde beklemek bütün uygulamanın açılışını geciktirir.
:::

## Eşzamanlı kod, mikro görevler, görevler

Şimdiye kadar anlatılanların hepsi **eşzamanlı** (**synchronous**) kodla ilgiliydi: satırlar birbirini bekleyerek sırayla çalışır. Ama bazı satırlar bir işi **sonraya bırakır**: bir zamanlayıcı kurar, bir `Promise`'e geri çağrı bağlar, bir olay dinleyicisi ekler. Bu geri çağrılar, onları kaydeden satırda değil, daha sonra çalışır.

Sırayı belirleyen kural Bölüm 1'de [JavaScript Runtime](../01-introduction/javascript-runtime) ve [Browser Runtime](../01-introduction/browser-runtime) sayfalarında olay döngüsüyle (**event loop**) birlikte anlatıldı. Dosyadaki satırlar açısından özeti şudur:

1. Önce betiğin **bütün eşzamanlı kodu** sonuna kadar çalışır. Hiçbir geri çağrı bu kodu yarıda kesemez (**run-to-completion**).
2. Çağrı yığını boşalınca **bütün mikro görevler** (**microtasks**) çalışır: `Promise` geri çağrıları (`then`, `catch`, `finally`), `await`'ten sonraki kod, `queueMicrotask`. Bir mikro görev yeni bir mikro görev eklerse o da bu turda çalışır.
3. Sonra sıradaki **tek bir görev** (**task**, makro görev) çalışır: bir `setTimeout`/`setInterval` geri çağrısı, bir olay işleyicisi, bir ağ yanıtı. Ardından yine bütün mikro görevler, sonra bir sonraki görev…

```js
console.log('1: eşzamanlı, başta')

setTimeout(() => console.log('5: görev'), 0)

Promise.resolve().then(() => console.log('3: mikro görev'))

queueMicrotask(() => console.log('4: mikro görev'))

console.log('2: eşzamanlı, sonda')

// → 1: eşzamanlı, başta
// → 2: eşzamanlı, sonda
// → 3: mikro görev
// → 4: mikro görev
// → 5: görev
```

<OutputOrderTimelineDiagram />

Yazılış sırası 1, 5, 3, 4, 2'dir; çalışma sırası 1, 2, 3, 4, 5'tir. `setTimeout(..., 0)`'daki sıfır, "hemen" değil "en erken bir sonraki görev olarak" demektir.

### `async` fonksiyonlar ikiye bölünür

Bir `async` fonksiyonun gövdesi ilk `await`'e kadar **eşzamanlı** çalışır. `await`'ten sonraki kısım bir mikro görev olarak sonraya bırakılır ve çağıran kod bu arada devam eder:

```js
async function yukle() {
  console.log('B') // eşzamanlı: çağrı anında çalışır
  await null
  console.log('D') // mikro görev: eşzamanlı kod bitince
}

console.log('A')
yukle()
console.log('C')

// → A
// → B
// → C
// → D
```

`async`, `await` ve `Promise` ilerleyen bölümlerde ayrıntılı anlatılacak. Şimdilik akılda tutmanız gereken: **satırın yazıldığı yer, çalıştığı anı her zaman belirlemez**; bir satır bir geri çağrının içindeyse, o geri çağrının ne zaman çağrıldığına bakmanız gerekir.

::: warning Uzun eşzamanlı kod her şeyi bekletir
Eşzamanlı kod bitmeden hiçbir mikro görev, zamanlayıcı ya da olay işleyicisi çalışamaz; tarayıcıda sayfa da yeniden çizilemez. Üst düzeyde ya da bir olay işleyicisinde saniyeler süren bir döngü, sayfayı donmuş gibi gösterir. Çözümler [Browser Runtime](../01-introduction/browser-runtime) sayfasında anlatıldı.
:::

## Hepsi bir arada

Bir betiğin satırlarının çalışma sırasını tahmin etmek için şu soruları sırayla sorun:

1. **Dosya ayrıştırılabiliyor mu?** Hayırsa hiçbir satır çalışmaz.
2. **Hazırlıkta hangi adlar oluştu?** `function` bildirimleri hazır, `var`'lar `undefined`, `let`/`const`/`class` TDZ'de.
3. **Yürütme yukarıdan aşağıya ilerliyor.** Fonksiyon bildirimlerinin üzerinden geçiliyor; çağrılar gövdeye atlıyor ve geri dönüyor.
4. **Yakalanmayan bir hata var mı?** Varsa betiğin kalanı çalışmaz.
5. **Hangi satırlar bir geri çağrının içinde?** Bunlar eşzamanlı kod bittikten sonra çalışır: önce mikro görevler, sonra görevler.
6. **Birden çok betik ya da modül mü var?** Klasik betikler belge sırasıyla, `defer` ve modüller ayrıştırma bitince, `async` indikçe; modüllerde bağımlılıklar önce.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Çalışma sırası | Execution order | Kodun parçalarının gerçekte çalıştığı sıra. |
| Ayrıştırma | Parsing | Kaynak metnin sözdizimi denetlenerek ağaç yapısına çevrilmesi. |
| Erken hata | Early error | Ayrıştırma sırasında bildirilen, hiçbir satırın çalışmasına izin vermeyen `SyntaxError`. |
| Hazırlık / oluşturma aşaması | Declaration instantiation / creation phase | Yürütmeden önce kapsamdaki bildirimler için bağların oluşturulması. |
| Bağ | Binding | Bir adı bir değere bağlayan kayıt. |
| Yukarı taşıma | Hoisting | Bildirimlerin, kapsam çalışmaya başlamadan önce oluşturulması sonucu ortaya çıkan davranış. |
| Geçici ölü bölge | Temporal dead zone (TDZ) | `let`, `const`, `class` bağının oluşturulduğu an ile başlatıldığı an arasındaki süre. |
| Başlatılmamış | Uninitialized | Oluşturulmuş ama henüz değer almamış, erişilemeyen bağ durumu. |
| Yürütme | Evaluation / execution | Deyimlerin sırayla çalıştırılması. |
| Çağrı yığını | Call stack | Çalışan fonksiyonların çerçevelerini tutan, son giren ilk çıkar yapısı. |
| Yığın çözülmesi | Stack unwinding | Yakalanmayan hatada çerçevelerin birer birer terk edilmesi. |
| Modül grafiği | Module graph | Modüllerin ve aralarındaki içe aktarma ilişkilerinin oluşturduğu yapı. |
| Bağlama | Linking | Modüllerin dışa ve içe aktarılan adlarının birbirine bağlanması. |
| Döngüsel bağımlılık | Circular dependency | İki ya da daha çok modülün birbirini içe aktarması. |
| Eşzamanlı | Synchronous | Satırların birbirini bekleyerek sırayla çalışması. |
| Sonuna kadar çalışma | Run-to-completion | Çalışan kodun, bitmeden başka bir geri çağrı tarafından kesilmemesi ilkesi. |
| Mikro görev | Microtask | Eşzamanlı kod bittikten hemen sonra çalışan iş: `Promise` geri çağrıları, `await` sonrası. |
| Görev (makro görev) | Task (macrotask) | Olay döngüsünün her turda tek tek aldığı iş: zamanlayıcılar, olaylar. |

## Özet

::: tip Özet
- Bir betik üç aşamadan geçer: ayrıştırma, hazırlık, yürütme. Sözdizimi hatası varsa hiçbir satır çalışmaz.
- Hazırlıkta `function` bildirimleri hazır fonksiyonla, `var`'lar `undefined` ile oluşturulur; `let`, `const` ve `class` başlatılmadan bırakılır ve bildirim satırı çalışana kadar TDZ'dedir. Bu davranışa yukarı taşıma denir; hiçbir satır gerçekten yer değiştirmez.
- TDZ yazılış sırasına değil çalışma sırasına bağlıdır; TDZ'deki ad için `typeof` bile `ReferenceError` fırlatır.
- Yürütme yukarıdan aşağıya ilerler; fonksiyon bildirimlerinin üzerinden geçilir, çağrılar gövdeye atlar ve çağrı yığını sayesinde geri döner. Yakalanmayan hata betiğin kalanını durdurur.
- Her `<script>` ayrı bir betiktir: yukarı taşıma ve sözdizimi hataları betik sınırını aşmaz; sırayı `defer`, `async` ve `type="module"` belirler.
- Modüllerde bağımlılıklar önce ve bir kez çalışır; `import`'lar gövdeden önce işlenir.
- Geri çağrılar sonra çalışır: önce bütün eşzamanlı kod, sonra bütün mikro görevler, sonra tek bir görev.
:::

## Kaynaklar

- [MDN: Hoisting](https://developer.mozilla.org/docs/Glossary/Hoisting)
- [MDN: let, temporal dead zone](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/let)
- [MDN: JavaScript execution model](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Execution_model)
- [MDN: Using microtasks in JavaScript with queueMicrotask()](https://developer.mozilla.org/docs/Web/API/HTML_DOM_API/Microtask_guide)
- [ECMA-262: GlobalDeclarationInstantiation](https://tc39.es/ecma262/#sec-globaldeclarationinstantiation)
- [ECMA-262: Modules](https://tc39.es/ecma262/#sec-modules)
- [javascript.info: Variable scope, closure](https://javascript.info/closure)
- [javascript.info: Event loop: microtasks and macrotasks](https://javascript.info/event-loop)
- [V8 blog: Blazingly fast parsing, part 2: lazy parsing](https://v8.dev/blog/preparser)
