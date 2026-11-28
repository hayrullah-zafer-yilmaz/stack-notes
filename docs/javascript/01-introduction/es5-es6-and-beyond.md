---
title: ES5, ES6 ve sonrası
description: ES1'den ES2026'ya her ECMAScript baskısının getirdiği özellikler; her özelliğin ne işe yaradığı ve öncesinde nasıl yazıldığı, örnek kodlarla. İptal edilen ES4, ES2015 devrimi, yıllık sürümler ve ES2027 için beklenenler.
---

# ES5, ES6 ve sonrası

ECMAScript standardı 1997'den bu yana 17 baskı (**edition**) yayımladı. Her baskı dile yeni özellikler ekler; eskileri ise neredeyse hiç kaldırmaz. Bu baskılardan ikisi dilin tarihini ikiye böler. **ES5** (2009), on yıllık bir durgunluğu bitirip dili daha güvenilir hale getirdi. **ES2015** (diğer adıyla **ES6**) ise dili baştan aşağı yeniledi ve her yıl yeni bir baskı çıkaran bugünkü düzeni başlattı.

Bu sayfa her baskıyı sırayla anlatır. Her önemli özellik için iki soruya cevap verir: **Bu özellik ne işe yarar?** ve **Bu özellik gelmeden önce aynı iş nasıl yapılıyordu?**

::: info Bu konuda
- Sayfayı okumak için gereken birkaç temel kavram
- ECMAScript baskılarının zaman çizelgesi
- ES1, ES2 ve ES3: dilin ilk standartları
- ES4: neden iptal edildi ve geride ne bıraktı
- ES5: katı mod, JSON, dizi metotları, nesneleri koruma
- ES2015 (ES6): `let`/`const`, ok fonksiyonları, sınıflar, modüller, Promise ve daha fazlası
- ES2016'dan ES2026'ya her yılın yenilikleri
- ES2027 için beklenen özellikler: `Temporal`, `using`
:::

## Bu sayfa nasıl okunmalı?

Bu sayfa ezberlemek için değil, **yön bulmak** için yazıldı. İleride bir kodda `?.` ya da `async` gördüğünüzde "Bu nereden çıktı, ondan önce insanlar ne yazıyordu?" diye merak ederseniz cevabı burada bulursunuz. Her özelliğin ayrıntısı ilerleyen bölümlerde kendi konusunda anlatılacak. Şimdilik özelliğin **hangi sorunu çözdüğünü** anlamanız yeterli.

### Örnekleri okumak için gereken kavramlar

Kod örneklerinde birkaç temel kavram sürekli geçer. Bunları şimdiden tanıyalım:

- **Değişken** (**variable**): Bir değeri bir ad altında saklayan kutudur. `var sayi = 5` satırı, `sayi` adlı kutuya 5 değerini koyar.
- **Metin** (**string**): Tırnak içine yazılan yazıdır: `'Merhaba'`. Bu sayfada bundan sonra "string" diyeceğiz.
- **Fonksiyon** (**function**): Bir işi yapan, adı olan kod parçasıdır. Ona değer verirsiniz, o da bir sonuç döndürür.
- **Nesne** (**object**): Birbiriyle ilgili değerleri tek bir adın altında toplar: `{ ad: 'Ada', yas: 36 }`. Nesnenin içindeki her `ad: değer` çiftine **özellik** (**property**) denir. Özelliğe nokta ile erişilir: `kisi.ad`.
- **Dizi** (**array**): Sıralı bir listedir: `['kırmızı', 'mavi']`. Her elemana **öğe** denir ve öğeler 0'dan başlayan sıra numarasıyla (**indeks**) okunur: `renkler[0]`.
- **Metot** (**method**): Bir nesneye ya da diziye ait fonksiyondur. `renkler.push('yeşil')` çağrısı, dizinin `push` metodunu çalıştırır.

```js
var sayi = 5                       // değişken: "sayi" kutusunda 5 var
var kisi = { ad: 'Ada', yas: 36 }  // nesne: ad ve yas adlı iki özellik
var renkler = ['kırmızı', 'mavi']  // dizi: iki öğeli bir liste

function ikiKati(n) {              // fonksiyon: n'yi alır...
  return n * 2                     // ...iki katını geri döndürür
}

ikiKati(sayi)        // → 10
kisi.ad              // → 'Ada'
renkler[0]           // → 'kırmızı'
renkler.push('yeşil') // metot çağrısı: dizinin sonuna yeni öğe ekler
```

Örneklerde göreceğiniz **`// →`** işareti, o satırın ürettiği değeri gösterir. Örneğin `ikiKati(sayi) // → 10`, "bu çağrının sonucu 10'dur" demektir. `console.log(x)` ise `x` değerini geliştirici konsoluna yazdırır.

## Genel bakış

<EsTimelineDiagram />

ES5'e kadar baskılar sıra numarasıyla anıldı: ES1, ES3, ES5. 2015'ten itibaren resmi adlarda yıl kullanılır: ES2015, ES2016… Adlandırmanın ayrıntıları [JavaScript sürümleri](./versions) sayfasında anlatılır.

| Baskı | Ad | Yayım | Öne çıkanlar |
| --- | --- | --- | --- |
| 1 | ES1 | Haziran 1997 | İlk standart |
| 2 | ES2 | Haziran 1998 | ISO standardıyla hizalama; yeni özellik yok |
| 3 | ES3 | Aralık 1999 | Düzenli ifadeler, `try/catch`, `switch`, `===` |
| 4 | ES4 | — | İptal edildi (2008) |
| 5 | ES5 | Aralık 2009 | Katı mod, JSON, dizi metotları, `Object.defineProperty` |
| 5.1 | ES5.1 | Haziran 2011 | ISO standardıyla hizalama |
| 6 | ES2015 (ES6) | Haziran 2015 | `let`/`const`, ok fonksiyonları, sınıflar, modüller, Promise |
| 7 | ES2016 | Haziran 2016 | `includes`, `**` |
| 8 | ES2017 | Haziran 2017 | `async`/`await` |
| 9 | ES2018 | Haziran 2018 | Nesnelerde `...`, `finally` |
| 10 | ES2019 | Haziran 2019 | `flat`, `Object.fromEntries` |
| 11 | ES2020 | Haziran 2020 | `?.`, `??`, BigInt, dinamik `import()` |
| 12 | ES2021 | Haziran 2021 | `replaceAll`, `??=`, `Promise.any` |
| 13 | ES2022 | Haziran 2022 | Sınıf alanları, `#özel` alanlar, `at()` |
| 14 | ES2023 | Haziran 2023 | `toSorted`, `findLast` |
| 15 | ES2024 | Haziran 2024 | `Object.groupBy`, `Promise.withResolvers` |
| 16 | ES2025 | Haziran 2025 | Yineleyici yardımcıları, Set metotları, JSON modülleri |
| 17 | ES2026 | Haziran 2026 | `Array.fromAsync`, `Math.sumPrecise`, Base64, `getOrInsert` |

## Erken dönem: ES1, ES2, ES3

### ES1 (Haziran 1997)

İlk baskı, Netscape Navigator 3.0 tarayıcısındaki JavaScript 1.1'i temel alır. Dilin çekirdeği bu baskıda kuruldu:

- Temel veri tipleri: Undefined, Null, Boolean (doğru/yanlış), Number (sayı), String ve Object.
- Fonksiyonlar ve **prototip** (**prototype**) tabanlı nesneler. Prototip, bir nesnenin özelliklerini başka bir nesneden miras almasını sağlayan, JavaScript'e özgü bir mekanizmadır; ilerleyen bölümlerde anlatılacak.
- Hazır gelen nesneler: `Object`, `Function`, `Array`, `String`, `Boolean`, `Number`, `Math` ve `Date`.
- `if`, `for`, `while`, `for...in` gibi temel deyimler.

### ES2 (Haziran 1998)

ES2 yeni özellik getirmedi. ECMA-262'yi uluslararası **ISO/IEC 16262** standardıyla birebir aynı hale getirmek için yapılmış bir düzenleme baskısıdır.

### ES3 (Aralık 1999)

ES3, dilin on yıl boyunca fiili sürümü olarak kaldı. Internet Explorer 6 döneminde yazılan kodun neredeyse tamamı ES3'tür. Getirdiği başlıca yenilikler şunlardır:

- **Düzenli ifadeler** (**regular expressions**): Bir string içinde desen aramak için kullanılan küçük bir dildir. Örneğin `/\d{4}/` deseni "art arda dört rakam" anlamına gelir.
- **Hata yakalama** (**exception handling**): `try`, `catch`, `finally` ve `throw`. Bunlardan önce çalışma sırasında bir hata oluştuğunda betik dururdu ve programcının bu durumu yakalayıp düzeltme şansı yoktu.
- **Katı eşitlik** (**strict equality**) operatörü `===`: Eski `==` operatörü karşılaştırmadan önce tipleri dönüştürür; bu yüzden `'5' == 5` sonucu `true` çıkar. `===` dönüştürme yapmaz; `'5' === 5` sonucu `false` olur.
- `switch` ve `do...while` deyimleri; `instanceof` ve `in` operatörleri.
- Sayıları biçimlendiren `toFixed` gibi metotlar: `(3.14159).toFixed(2)` → `'3.14'`.
- Dizi ve nesne **değişmezleri** (**literal**), yani `[1, 2]` ve `{ ad: 'Ada' }` yazımı standarda bu baskıyla girdi. Dizilere `push`, `pop`, `splice` gibi metotlar eklendi.

Aşağıdaki kod tipik bir ES3 kodudur. Bir string içinde "yıl-ay" desenini arar; bulamazsa kendi hatasını fırlatır ve bu hatayı yakalar:

```js
try {
  var eslesme = /(\d{4})-(\d{2})/.exec('Tarih: 2026-11') // deseni arar
  if (eslesme === null) {
    throw new Error('Tarih bulunamadı') // bulunamazsa hata fırlatır
  }
  var yil = eslesme[1]                  // → '2026' (ilk parantezin yakaladığı kısım)
} catch (hata) {
  alert(hata.message)                   // hata olursa kullanıcıya gösterir
}
```

`try` bloğundaki herhangi bir satırda hata oluşursa çalışma hemen `catch` bloğuna atlar. `alert`, tarayıcının küçük mesaj penceresini açan fonksiyondur.

## ES4: iptal edilen sürüm

ES3'ten sonra TC39 komitesi çok iddialı bir dördüncü baskı üzerinde çalıştı. ES4 taslakları dili neredeyse yeni bir dile dönüştürüyordu: sınıflar ve arayüzler (**interfaces**), isteğe bağlı statik tipler, paketler ve ad alanları (**namespaces**), üreteçler (**generators**), yapı bozma (**destructuring**), `let` ve daha fazlası.

Komite bu konuda ikiye bölündü:

- Mozilla, Adobe ve Opera ES4'ü destekliyordu. Adobe'nin Flash için geliştirdiği ActionScript 3.0 (2006) ES4 taslaklarına dayanıyordu.
- Microsoft ve Yahoo (başta Douglas Crockford), değişikliğin web için fazla büyük ve riskli olduğunu savundu. Bunun yerine **ES3.1** adında daha küçük bir güncelleme önerdiler.

Temmuz 2008'deki Oslo toplantısında uzlaşmaya varıldı. Uzlaşma Ağustos 2008'de **Harmony** adıyla duyuruldu ve üç karar içeriyordu:

1. ES4 terk edilecekti.
2. Küçük güncelleme ES3.1 hemen tamamlanacaktı. Bu baskı sonradan **ES5** adını aldı.
3. ES4'ün en iyi fikirleri, daha uzun vadeli "Harmony" çalışmasında yeniden ele alınacaktı.

Harmony çalışmasının ilk büyük ürünü ES2015 oldu. Sınıflar, `let`, yapı bozma ve üreteçler gibi pek çok ES4 fikri sonunda ES2015'te daha sade bir biçimde dile girdi. İsteğe bağlı statik tipler ise ECMAScript'e hiç girmedi; bu boşluğu sonradan TypeScript doldurdu.

::: tip Akılda tutun
ES4'ün başarısızlığından çıkan ders, sonraki bütün baskılara yön verdi: Dili tek bir dev adımla değil, küçük ve güvenli adımlarla geliştir.
:::

## ES5 (Aralık 2009)

ES5, on yıllık bir aradan sonra gelen ilk yeni baskıdır. Sözdizimini pek değiştirmedi. Bunun yerine dili daha güvenilir ve öngörülebilir kılan araçlar ekledi.

### Katı mod: sessiz hatalara son

**Önce:** Eski JavaScript, birçok hatayı sessizce geçiştirirdi. En bilineni şudur: Bir değişken adını yanlış yazarsanız JavaScript hata vermez, o adla yeni bir **global değişken** (programın her yerinden erişilebilen değişken) oluşturur.

```js
function hesapla() {
  var toplam = 0
  toplma = 10   // yazım hatası: "toplam" yerine "toplma"
  return toplam
}

hesapla() // → 0. Hata yok, ama "toplma" adlı yeni bir global değişken oluştu.
```

**ES5 ile:** Dosyanın ya da fonksiyonun en başına `'use strict'` yazarsanız kod **katı modda** (**strict mode**) çalışır. Katı mod, bu tür sessiz hataları gerçek hatalara çevirir. Aynı kod katı modda `toplma = 10` satırında durur ve `ReferenceError: toplma is not defined` hatasını verir. Böylece yazım hatanızı hemen fark edersiniz.

Katı mod dışında kalan varsayılan çalışma biçimine **gevşek mod** (**sloppy mode**) denir. Katı modun ayrıntıları [Katı mod (Strict Mode)](../02-basic-syntax/strict-mode) konusunda, gevşek modla farkları ise [JavaScript sürümleri](./versions) sayfasında anlatılır.

### JSON: veriyi metne, metni veriye çevirmek

**JSON** (**JavaScript Object Notation**), veriyi metin olarak yazmak için kullanılan bir biçimdir: `{"ad":"Ada","yas":36}`. Sunucuyla tarayıcı arasında veri gönderip almak için bugün en yaygın biçimdir.

**Önce:** Dilde JSON'u okuyan hazır bir araç yoktu. Programcılar ya JSON metnini `eval` ile çalıştırıyordu ya da Douglas Crockford'un `json2.js` gibi bir kütüphanesini sayfaya ekliyordu. `eval`, kendisine verilen metni kod olarak çalıştırır. Metnin içinde zararlı kod varsa o kod da çalışır; bu yüzden tehlikelidir.

**ES5 ile:** `JSON.stringify` bir nesneyi JSON metnine, `JSON.parse` ise JSON metnini yeniden nesneye çevirir. `JSON.parse` metni kod olarak çalıştırmaz, yalnızca veri olarak okur.

```js
var metin = JSON.stringify({ ad: 'Ada', yas: 36 }) // → '{"ad":"Ada","yas":36}'
var nesne = JSON.parse(metin)                       // → { ad: 'Ada', yas: 36 }
nesne.yas                                           // → 36
```

### Dizi metotları: döngü yazmadan dizi işlemek

**Önce:** Bir dizinin öğeleri üzerinde işlem yapmak için her seferinde bir `for` döngüsü yazmanız gerekirdi. Örneğin bir dizideki çift sayıları alıp her birini 10 ile çarpmak şöyle yazılırdı:

```js
var sayilar = [1, 2, 3, 4]
var sonuc = []
for (var i = 0; i < sayilar.length; i++) {  // i: 0, 1, 2, 3
  if (sayilar[i] % 2 === 0) {               // % kalanı verir; kalan 0 ise sayı çifttir
    sonuc.push(sayilar[i] * 10)
  }
}
sonuc // → [20, 40]
```

**ES5 ile:** Diziler, bu tür işleri tek satırda yapan metotlar kazandı. Bu metotlara bir fonksiyon verirsiniz; metot o fonksiyonu dizinin her öğesi için sırayla çağırır. Başka bir fonksiyona verilen ve onun tarafından çağrılan bu tür fonksiyonlara **geri çağırma fonksiyonu** (**callback**) denir.

```js
var sonuc = [1, 2, 3, 4]
  .filter(function (n) { return n % 2 === 0 }) // çiftleri süz:  [2, 4]
  .map(function (n) { return n * 10 })         // her birini dönüştür: [20, 40]

sonuc // → [20, 40]
```

`filter`, callback'in `true` döndürdüğü öğeleri tutar. `map`, her öğeyi callback'in döndürdüğü değerle değiştirerek yeni bir dizi üretir. Kod artık "nasıl yapılacağını" değil, "ne yapılacağını" anlatır: önce süz, sonra dönüştür.

ES5 ile gelen başlıca dizi metotları:

| Metot | Ne yapar? |
| --- | --- |
| `forEach(fn)` | Her öğe için `fn`'i çalıştırır; yeni dizi üretmez. |
| `map(fn)` | Her öğeyi dönüştürerek yeni bir dizi üretir. |
| `filter(fn)` | Koşulu sağlayan öğelerden yeni bir dizi üretir. |
| `reduce(fn, baslangic)` | Bütün öğeleri tek bir değerde toplar; örneğin toplam almak için. |
| `some(fn)` / `every(fn)` | En az bir öğe / bütün öğeler koşulu sağlıyor mu? |
| `indexOf(x)` | `x` değerinin dizideki sırasını verir; yoksa `-1`. |
| `Array.isArray(x)` | `x` bir dizi mi? |

### Nesneleri koruma: özellik tanımlayıcıları ve `Object.freeze`

**Önce:** Bir nesnenin her özelliği her zaman değiştirilebilir, silinebilir ve döngülerde görünürdü. "Bu değer değiştirilmesin" demenin yolu yoktu.

**ES5 ile:** Her özelliğin arka planda birkaç ayarı olduğu açıkça tanımlandı. Bu ayarlara **özellik tanımlayıcısı** (**property descriptor**) denir:

- `writable`: Değer değiştirilebilir mi?
- `enumerable`: Özellik, özellikleri sayan döngülerde ve `Object.keys` sonucunda görünür mü?
- `configurable`: Özellik silinebilir ya da ayarları değiştirilebilir mi?

Bu ayarları `Object.defineProperty` ile tek tek belirleyebilirsiniz. Bütün bir nesneyi kilitlemek için ise `Object.freeze` kullanılır:

```js
'use strict'

var ayarlar = Object.freeze({ dil: 'tr' }) // nesneyi dondur: artık değişmez

ayarlar.dil = 'en' // TypeError: Cannot assign to read only property 'dil' of object '#<Object>'
```

Bu kod katı modda olduğu için değiştirme girişimi hemen hata verir. Gevşek modda ise atama **sessizce yok sayılır**: Hata çıkmaz, ama `ayarlar.dil` yine `'tr'` kalır. Katı modun neden faydalı olduğunu bu örnek de gösterir.

Daha hafif kilitler de vardır: `Object.preventExtensions` yeni özellik eklenmesini, `Object.seal` ayrıca özellik silinmesini engeller.

### `bind`: `this` değerini sabitlemek

JavaScript'te bir metodun içindeki `this` sözcüğü, metodun nasıl çağrıldığına göre değişir. Bu, yeni başlayanların en çok takıldığı konulardan biridir ve [JavaScript'in dezavantajları](./disadvantages) sayfasında örnekleriyle anlatılır. ES5 ile gelen `Function.prototype.bind`, bir fonksiyonun `this` değeri kalıcı olarak sabitlenmiş bir kopyasını üretir. Önceden aynı iş için fonksiyonu elle başka bir fonksiyonun içine sarmak gerekiyordu.

### Diğer ES5 eklemeleri

| Ekleme | Ne işe yarar? | Öncesinde nasıl yapılıyordu? |
| --- | --- | --- |
| `Object.keys(nesne)` | Nesnenin özellik adlarını dizi olarak verir. | `for...in` döngüsüyle tek tek toplanırdı. |
| `Object.create(proto)` | Prototipi belirli bir nesne olan yeni bir nesne oluşturur. | Geçici bir kurucu fonksiyon yazmak gerekirdi. |
| `get` / `set` erişimcileri | Okunduğunda ya da yazıldığında fonksiyon çalıştıran özellik tanımlar. | Standart bir yolu yoktu. |
| `'  metin  '.trim()` | Baştaki ve sondaki boşlukları siler. | `replace(/^\s+\|\s+$/g, '')` gibi bir düzenli ifadeyle. |
| `Date.now()` | Şu anı milisaniye olarak verir. | `new Date().getTime()` |
| `toISOString()` | Tarihi `'2026-11-28T09:00:00.000Z'` biçiminde yazar. | Elle biçimlendirilirdi. |
| Nesne değişmezinde sondaki virgül | `{ a: 1, b: 2, }` artık geçerli. | Bazı tarayıcılarda (özellikle eski IE) hata verirdi. |
| Ayrılmış sözcükler özellik adı olabilir | `nesne.class` yazılabilir. | `nesne['class']` yazmak gerekirdi. |
| `undefined`, `NaN`, `Infinity` salt okunur | Bu global değerlerin üzerine yazılamaz. | `undefined = 5` gibi bir satır başka kodları bozabilirdi. |

::: tip Neden önemli?
ES5'in dizi metotları ve yerleşik `JSON` desteği, o dönemde jQuery ve Underscore gibi kütüphanelerin yaptığı işlerin bir kısmını dilin kendisine taşıdı. Katı mod ise dilin en hataya açık davranışlarını kapatmanın yolunu açtı.
:::

### ES5.1 (Haziran 2011)

ES5.1 yeni özellik getirmedi. ECMA-262'yi **ISO/IEC 16262:2011** ile hizalayan ve birkaç hatayı düzelten bir düzenleme baskısıdır.

## ES2015 (ES6)

Haziran 2015'te yayımlanan altıncı baskı, JavaScript tarihinin açık ara en büyük güncellemesidir. Geliştirme sürecinde **ES6** ya da **ES Harmony** olarak anılan sürüm, yayımdan önce **ECMAScript 2015** adını aldı. TC39 bu adla, artık her yıl yeni bir baskı çıkacağını da duyurmuş oldu. "ES6" ile "ES2015" aynı sürümün iki adıdır.

Bugün yazılan JavaScript kodunun görünüşünü büyük ölçüde bu baskı belirler. Özellikleri, günlük kodda en sık karşınıza çıkacaklardan başlayarak sıralıyoruz.

### `let` ve `const`: blok kapsamlı değişkenler

Önce bir kavram: Süslü parantezlerle `{ }` çevrili kod bölgesine **blok** (**block**) denir. Bir değişkenin kullanılabildiği bölgeye ise **kapsam** (**scope**) denir.

**Önce:** Değişkenler yalnızca `var` ile tanımlanırdı. `var` bloğu tanımaz; bir `for` döngüsünün ya da `if` bloğunun içinde tanımlanan değişken, bloğun dışına "sızar":

```js
for (var i = 0; i < 3; i++) { }
console.log(i) // → 3. Döngü bitti ama i hala yaşıyor.
```

**ES2015 ile:** `let` ve `const` ile tanımlanan değişkenler yalnızca içinde bulundukları blokta yaşar. Buna **blok kapsamı** (**block scope**) denir:

```js
for (let j = 0; j < 3; j++) { }
console.log(j) // ReferenceError: j is not defined. j yalnızca döngünün içinde vardı.
```

İkisinin farkı şudur: `let` ile tanımlanan değişkene sonradan yeni bir değer atanabilir; `const` ile tanımlanana atanamaz.

```js
let sayac = 0
sayac = 1          // geçerli

const PI = 3.14159
PI = 3             // TypeError: Assignment to constant variable.
```

::: tip Akılda tutun
Varsayılan olarak `const` kullanın; değeri sonradan değişecekse `let` kullanın. Yeni kodda `var` kullanmanız için bir neden yoktur.
:::

::: warning `let` ve `const` tanımlanmadan önce kullanılamaz
`var` ile tanımlanan bir değişkeni, tanımlandığı satırdan önce okursanız hata almazsınız; değeri `undefined` çıkar. `let` ve `const` ile tanımlanan değişkenler ise tanım satırına gelene kadar erişilemez durumdadır. Bloğun başından tanım satırına kadar olan bu aralığa **geçici ölü bölge** (**temporal dead zone**, TDZ) denir. Bu aralıkta değişkene erişmek `ReferenceError: Cannot access 'x' before initialization` hatası verir. Yani hata, yanlış sıradaki kodu size hemen gösterir.
:::

### Ok fonksiyonları

**Önce:** Her fonksiyon `function` sözcüğüyle yazılırdı. Bir diziyi dönüştürmek gibi kısa işlerde bile kod kalabalıklaşırdı:

```js
var kareler = [1, 2, 3].map(function (n) { return n * n })
```

**ES2015 ile:** **Ok fonksiyonu** (**arrow function**), aynı fonksiyonu `=>` işaretiyle çok daha kısa yazar. Gövde tek bir ifadeyse `return` ve süslü parantezler de gerekmez:

```js
const kareler = [1, 2, 3].map((n) => n * n) // → [1, 4, 9]
```

`(n) => n * n` şöyle okunur: "`n`'yi al, `n * n`'yi döndür."

::: warning Ok fonksiyonlarının kendi `this` değeri yoktur
Ok fonksiyonu, `this` değerini kendisinin yazıldığı yerden alır. Bu, metotları başka bir koda teslim ederken çok işe yarar ([JavaScript'in dezavantajları](./disadvantages) sayfasındaki `this` bölümüne bakın). Ama aynı nedenle, `this` ile kendi nesnesine erişmesi gereken bir nesne metodunu ok fonksiyonu olarak yazmayın. Ok fonksiyonları `new` ile de çağrılamaz.
:::

### Şablon metinleri

**Önce:** Bir string'in içine değişken yerleştirmek için parçaları `+` ile birleştirmek gerekirdi. Çok satırlı metin yazmak da zahmetliydi:

```js
var ad = 'Ada'
var mesaj = 'Merhaba, ' + ad + '! Bugün ' + 3 + ' yeni mesajınız var.'
```

**ES2015 ile:** Ters tırnakla (`` ` ``) yazılan **şablon metinlerinde** (**template literals**) değerler `${...}` içine doğrudan yazılır. Metin birden çok satıra da yayılabilir:

```js
const ad = 'Ada'
const mesaj = `Merhaba, ${ad}! Bugün ${1 + 2} yeni mesajınız var.`
// → 'Merhaba, Ada! Bugün 3 yeni mesajınız var.'
```

### Varsayılan ve geri kalan parametreler

**Önce:** Bir parametre verilmediğinde varsayılan değer atamak için fonksiyonun içinde `ad = ad || 'misafir'` gibi bir satır yazılırdı. Bu yöntemin bir kusuru vardı: Boş string `''` ya da `0` gibi geçerli değerler de "verilmemiş" sayılıp varsayılanla değiştirilirdi. Sayısı belli olmayan argümanları toplamak için de her fonksiyonda kendiliğinden bulunan, diziye benzeyen ama dizi olmayan `arguments` nesnesi kullanılırdı.

**ES2015 ile:**

```js
function selamla(ad = 'misafir') {     // varsayılan parametre
  return `Merhaba, ${ad}!`
}
selamla()       // → 'Merhaba, misafir!'
selamla('Ada')  // → 'Merhaba, Ada!'

function topla(...sayilar) {           // geri kalan parametre: bütün argümanları diziye toplar
  return sayilar.reduce((a, b) => a + b, 0)
}
topla(1, 2, 3)  // → 6
```

Varsayılan değer yalnızca argüman hiç verilmediğinde (yani `undefined` olduğunda) kullanılır. `...sayilar` yazımı, gelen bütün argümanları gerçek bir diziye toplar. Buna **geri kalan parametre** (**rest parameter**) denir.

### Yapı bozma

**Önce:** Bir nesnenin ya da dizinin parçalarını ayrı değişkenlere almak için her birini tek tek yazmak gerekirdi:

```js
var kisi = { ad: 'Ada', sehir: 'İzmir' }
var ad = kisi.ad
var sehir = kisi.sehir
```

**ES2015 ile:** **Yapı bozma** (**destructuring**), aynı işi tek satırda yapar. Sol taraftaki kalıp, sağdaki değerin hangi parçasının hangi değişkene gideceğini söyler:

```js
const { ad, sehir } = { ad: 'Ada', sehir: 'İzmir' }   // ad → 'Ada', sehir → 'İzmir'
const { yas = 18 } = { ad: 'Ada' }                    // yas özelliği yok: varsayılan 18
const [ilk, ikinci] = [10, 20, 30]                    // ilk → 10, ikinci → 20
```

Nesnede parçalar **özellik adına** göre, dizide ise **sıraya** göre eşleşir.

### Yayma: `...` ile açmak

**Önce:** İki diziyi birleştirmek için `concat`, bir dizinin en büyük öğesini bulmak için `Math.max.apply(null, dizi)` gibi dolambaçlı yazımlar kullanılırdı.

**ES2015 ile:** **Yayma** (**spread**) yazımı `...`, bir dizinin öğelerini bulunduğu yere tek tek "döker":

```js
const a = [1, 2]
const b = [3, 4]
const hepsi = [...a, ...b, 5]   // → [1, 2, 3, 4, 5]
Math.max(...hepsi)              // → 5. Math.max(1, 2, 3, 4, 5) ile aynı
```

::: tip Akılda tutun
Aynı `...` işareti iki zıt iş yapar. Parametre listesinde ya da yapı bozmanın sol tarafında **toplar** (rest). Dizi içinde ya da fonksiyon çağrısında **açar** (spread).
:::

### Kısa nesne yazımı

**Önce:** Bir değişkeni aynı adlı özellik olarak nesneye koymak için adı iki kez yazmak gerekirdi. Metotlar da `function` sözcüğüyle yazılırdı:

```js
var ad = 'kalem'
var urun = {
  ad: ad,
  yazdir: function () { return this.ad }
}
```

**ES2015 ile:**

```js
const ad = 'kalem'
const anahtar = 'renk'
const urun = {
  ad,                    // ad: ad ile aynı
  [anahtar]: 'mavi',     // hesaplanan ad: özelliğin adı 'renk' olur
  yazdir() { return this.ad } // kısa metot yazımı
}
urun.renk // → 'mavi'
```

### Sınıflar

Bir **sınıf** (**class**), aynı yapıda çok sayıda nesne üretmek için kullanılan bir kalıptır. Örneğin her hayvanın bir adı ve ses çıkarma davranışı vardır; sınıf bu ortak yapıyı bir kez tanımlar.

**Önce:** JavaScript'te sınıf sözdizimi yoktu. Aynı iş bir **kurucu fonksiyon** (**constructor function**) ve onun `prototype` nesnesiyle yapılırdı. Bir sınıftan başka bir sınıf türetmek (kalıtım) ise birkaç satırlık, hataya açık bir kalıp gerektirirdi:

```js
function Hayvan(ad) {
  this.ad = ad
}
Hayvan.prototype.sesCikar = function () {
  return this.ad + ' ses çıkarıyor'
}
```

**ES2015 ile:** `class` sözdizimi aynı yapıyı okunaklı bir biçimde yazar. `extends` bir sınıftan yeni bir sınıf türetir, `super` ise üst sınıfın metoduna ulaşır:

```js
class Hayvan {
  constructor(ad) { this.ad = ad }          // new Hayvan('...') denince çalışır
  sesCikar() { return `${this.ad} ses çıkarıyor` }
}

class Kopek extends Hayvan {                // Kopek, Hayvan'ın her şeyini miras alır
  sesCikar() { return `${super.sesCikar()}: hav!` }
}

new Kopek('Karabaş').sesCikar() // → 'Karabaş ses çıkarıyor: hav!'
```

`class` yeni bir nesne modeli getirmedi. Arka planda yine prototip mekanizması çalışır; `class` yalnızca onun daha okunaklı bir yazımıdır.

### Modüller: `import` ve `export`

**Önce:** Tarayıcıda her `<script>` dosyası aynı global alanı paylaşırdı. İki dosyada aynı adlı bir değişken varsa biri diğerini ezerdi. Bu yüzden programcılar kodlarını hemen çalışan fonksiyonların içine sarmak gibi hilelerle birbirinden ayırırdı. Node.js ise kendi modül sistemini (CommonJS, `require`) kullanıyordu; tarayıcıda standart bir çözüm yoktu.

**ES2015 ile:** Her dosya kendi başına bir **modül** (**module**) olabilir. Modülün içindeki adlar dışarıya kapalıdır; yalnızca `export` ile işaretlenenler paylaşılır, başka modüller de bunları `import` ile alır. Bu sisteme **ES modülleri** (**ES Modules**, ESM) denir.

```js
// matematik.js
export const kare = (x) => x * x                   // adlandırılmış dışa aktarma
export default function kup(x) { return x * x * x } // varsayılan dışa aktarma

// uygulama.js
import kup, { kare } from './matematik.js'
kare(3) // → 9
kup(2)  // → 8
```

Tarayıcıda bir dosyanın modül olarak yüklenmesi için `<script type="module">` etiketi kullanılır.

### Promise: sonradan gelecek bir değer

Bazı işlemler hemen bitmez. Sunucudan veri istemek ya da bir süre beklemek gibi işler zaman alır. JavaScript bu sırada durup beklemez, başka işlere devam eder. İşlem bitince sonucu alıp ne yapılacağını önceden söylemeniz gerekir. Bu tür işlemlere **asenkron** (**asynchronous**) işlem denir.

**Önce:** Asenkron işlemlerde "iş bitince bunu çalıştır" diye callback'ler verilirdi. Birbirine bağlı birkaç işlem olduğunda callback'ler iç içe girer, kod sağa doğru kayar ve hata yönetimi her katmanda tekrarlanırdı. Buna **callback cehennemi** (**callback hell**) denir:

```js
kullaniciyiGetir(1, function (kullanici) {
  siparisleriGetir(kullanici, function (siparisler) {
    ayrintiyiGetir(siparisler[0], function (ayrinti) {
      console.log(ayrinti)
    })
  })
})
```

**ES2015 ile:** **Promise**, "sonucu henüz hazır olmayan ama ileride gelecek bir değeri" temsil eden nesnedir. Promise döndüren fonksiyonlar `.then` ile art arda zincirlenir. Zincirin herhangi bir yerindeki hata, sondaki tek bir `.catch` ile yakalanır:

```js
kullaniciyiGetir(1)
  .then((kullanici) => siparisleriGetir(kullanici))
  .then((siparisler) => ayrintiyiGetir(siparisler[0]))
  .then((ayrinti) => console.log(ayrinti))
  .catch((hata) => console.error(hata))
```

Bu iki örnekteki `kullaniciyiGetir` gibi fonksiyonlar, yapıyı göstermek için uydurulmuş adlardır. Promise'i kendiniz de oluşturabilirsiniz. Aşağıdaki `bekle` fonksiyonu, verilen süre dolunca tamamlanan bir Promise döndürür:

```js
const bekle = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

bekle(500).then(() => console.log('yarım saniye geçti'))
```

`setTimeout(resolve, ms)`, `ms` milisaniye sonra `resolve` fonksiyonunu çağırır. `resolve` çağrılınca Promise tamamlanır ve `.then`'e verilen fonksiyon çalışır. Promise'in üzerine kurulan daha da okunaklı yazım `async`/`await` ES2017'de geldi.

### `Map` ve `Set`: yeni veri yapıları

**Önce:** Anahtar–değer eşlemesi (sözlük) için düz nesne kullanılırdı. Ama nesne anahtarları her zaman string'e çevrilir; `1` anahtarı `'1'` olur, bir nesneyi anahtar olarak kullanamazsınız. Bir dizideki tekrar eden öğeleri ayıklamak için de el yapımı döngüler yazılırdı.

**ES2015 ile:**

- **`Map`**, her tipten değeri anahtar olarak kabul eden bir sözlüktür.
- **`Set`**, her değeri yalnızca bir kez tutan bir kümedir.

```js
const notlar = new Map()
notlar.set('ali', 85)
notlar.set(1, 'bir')      // sayı anahtar, sayı olarak kalır
notlar.get('ali')         // → 85
notlar.size               // → 2

const benzersiz = new Set([1, 1, 2, 3, 3])
benzersiz.size            // → 3
benzersiz.has(2)          // → true
;[...benzersiz]           // → [1, 2, 3]. Tekrarları ayıklamanın kısa yolu
```

Örnekteki satır başı `;` işareti bir hata değildir; `[` ile başlayan satırların bir önceki satırla birleşmesini önler. Nedeni [Otomatik noktalı virgül ekleme](../02-basic-syntax/asi) konusunda anlatılır.

`WeakMap` ve `WeakSet` adlı iki türevi de vardır. Bunlar yalnızca nesneleri anahtar olarak tutar ve o nesneleri bellekte tutmaya zorlamaz. İleri düzey kullanımlar içindir.

### Yineleme: `for...of`, yineleyiciler ve üreteçler

**Önce:** Bir dizinin öğelerini dolaşmak için sayaçlı `for` döngüsü yazılırdı. Kısa görünen `for...in` ise diziler için tuzaktı: Öğeleri değil, sıra numaralarını string olarak verir (`'0'`, `'1'`…).

**ES2015 ile:** `for...of` döngüsü doğrudan değerleri verir:

```js
for (const renk of ['kırmızı', 'mavi']) {
  console.log(renk) // → 'kırmızı', sonra 'mavi'
}
```

`for...of` yalnızca dizilerle değil, string'ler, `Map` ve `Set` ile de çalışır. Bunu mümkün kılan, ES2015'in tanımladığı **yineleyici protokolüdür** (**iterator protocol**). **Yineleyici** (**iterator**), değerleri istendikçe birer birer veren bir nesnedir. Bu ortak kurala uyan her nesne `for...of` ile dolaşılabilir. Bu tür nesnelere **yinelenebilir** (**iterable**) denir.

**Üreteç** (**generator**), yineleyici yazmanın kısa yoludur. `function*` ile tanımlanır; her `yield` satırında bir değer verir ve bir sonraki değer istenene kadar bekler:

```js
function* sayilar() {
  yield 1
  yield 2
  yield 3
}

for (const n of sayilar()) console.log(n) // → 1, 2, 3
```

### Daha az görünen ama önemli eklemeler

Aşağıdaki özellikleri günlük kodda daha seyrek yazarsınız, ama dilin altyapısında önemli yer tutarlar:

- **`Symbol`**: Her biri benzersiz olan yeni bir ilkel tiptir. Çoğunlukla dilin kendi iç işleyişinde kullanılır. Örneğin `for...of`, bir nesnenin nasıl dolaşılacağını `Symbol.iterator` adlı özel anahtardan öğrenir.
- **`Proxy` ve `Reflect`**: Bir nesneye yapılan okuma, yazma gibi işlemleri araya girip yakalamayı sağlar. Vue gibi framework'ler, verideki değişiklikleri fark etmek için `Proxy` kullanır. Dilin kendi davranışını kodla değiştirmeye **üst programlama** (**metaprogramming**) denir.
- **Tipli diziler** (**typed arrays**) ve `ArrayBuffer`: Ham ikili veriyi (resim, ses, dosya baytları) verimli biçimde işlemek için kullanılır: `Uint8Array`, `Float64Array` gibi.
- Yeni sayı yazımları: ikilik `0b1010` (10) ve sekizlik `0o17` (15).
- Düzenli ifadelerde `u` (Unicode) ve `y` (yapışkan, **sticky**) bayrakları.
- **Uygun kuyruk çağrıları** (**proper tail calls**): Şartnamede vardır, ama yalnızca Safari'nin motoru uyguladı.

### Yeni küçük metotlar

ES2015, sık yapılan işler için birçok küçük metot da ekledi:

| Metot | Ne işe yarar? | Öncesinde nasıl yapılıyordu? |
| --- | --- | --- |
| `dizi.find(fn)`, `findIndex(fn)` | Koşulu sağlayan ilk öğeyi ya da sırasını bulur. | `for` döngüsü ve `break` |
| `'metin'.includes('et')` | String'in içinde başka bir string var mı? | `indexOf('et') !== -1` |
| `startsWith`, `endsWith` | String belirli bir parçayla başlıyor ya da bitiyor mu? | `indexOf(x) === 0` gibi hesaplar |
| `'ab'.repeat(3)` | String'i tekrarlar: `'ababab'`. | `new Array(4).join('ab')` hilesi |
| `Object.assign(hedef, kaynak)` | Bir nesnenin özelliklerini başka nesneye kopyalar. | `for...in` ile tek tek kopyalama |
| `Array.from(x)` | Diziye benzeyen bir şeyden gerçek dizi üretir. | `Array.prototype.slice.call(x)` |
| `Number.isNaN(x)` | `x` gerçekten `NaN` mı? | Global `isNaN`, değeri önce sayıya çevirdiği için `isNaN('abc')` bile `true` verirdi. |
| `Number.isInteger(x)` | `x` tam sayı mı? | `x % 1 === 0` gibi denetimler |
| `Math.trunc(x)` | Ondalık kısmı atar: `Math.trunc(-4.7)` → `-4`. | `x < 0 ? Math.ceil(x) : Math.floor(x)` |

## Yıllık sürümler: ES2016 – ES2026

ES2015'ten sonra her yıl Haziran'da yeni bir baskı çıkar. Her baskı, o yıla kadar TC39 sürecinin son aşaması olan Aşama 4'e ulaşmış önerileri içerir. Bu yüzden yıllık baskılar ES2015'e göre çok daha küçüktür. Süreç [ECMAScript nedir?](./what-is-ecmascript) sayfasında anlatılır.

Her yıl için önce o yılın en çok kullanılan özelliklerini "önce / şimdi" karşılaştırmasıyla anlatıyoruz. Daha az kullanılan eklemeler, her bölümün sonundaki kısa tabloda yer alıyor.

### ES2016

ES2016 yalnızca iki özellik getirdi.

**`includes`: Dizide bu değer var mı?** Önceden bunun için `indexOf` kullanılır ve sonucun `-1` olup olmadığına bakılırdı. Bu hem dolambaçlıydı hem de bir açığı vardı: `indexOf`, "sayı değil" anlamına gelen özel `NaN` değerini bulamaz.

```js
const dizi = [1, 2, NaN]
dizi.indexOf(2) !== -1 // → true  (eski yol)
dizi.includes(2)       // → true  (yeni yol, doğrudan okunur)
dizi.indexOf(NaN)      // → -1    (eski yol NaN'ı bulamaz)
dizi.includes(NaN)     // → true
```

**Üs alma operatörü `**`:** Önceden `2` üzeri `10`'u hesaplamak için `Math.pow(2, 10)` yazılırdı. Artık `2 ** 10` yazılır. Kısaltılmış atama biçimi de vardır: `x **= 2`, `x = x ** 2` ile aynıdır.

```js
2 ** 10     // → 1024
let x = 3
x **= 2     // x artık 9
```

::: warning `-2 ** 2` bir sözdizimi hatasıdır
Bu ifade iki türlü anlaşılabilir: `(-2) ** 2` yani `4` ya da `-(2 ** 2)` yani `-4`. JavaScript tahmin yürütmek yerine bu yazımı yasaklar ve `SyntaxError` verir. Niyetinizi parantezle belirtin: `(-2) ** 2` → `4`, `-(2 ** 2)` → `-4`.
:::

### ES2017

**`async` / `await`: asenkron kodu düz okunur yazmak.** ES2015'in Promise zinciri callback cehennemini çözmüştü, ama `.then` zincirleri de uzadıkça okunması zorlaşıyordu. ES2017 iki anahtar sözcük getirdi:

- Bir fonksiyonun başına yazılan **`async`**, o fonksiyonun içinde `await` kullanılabileceğini söyler. Böyle bir fonksiyon her zaman bir Promise döndürür.
- **`await`**, bir Promise'in sonucu gelene kadar o fonksiyonun çalışmasını bekletir ve sonucu verir. Bu sırada program donmaz; JavaScript başka işlere devam eder.

Aşağıdaki iki fonksiyon aynı işi yapar. İkisi de sunucudan bir kullanıcıyı ister. Buradaki `fetch`, tarayıcıların ve Node.js'in sunduğu, ağdan veri isteyen ve Promise döndüren bir fonksiyondur.

```js
// Önce: .then zinciri
function kullaniciGetir(id) {
  return fetch(`/api/kullanicilar/${id}`)
    .then((yanit) => yanit.json())
    .catch((hata) => console.error('İstek başarısız:', hata))
}
```

```js
// ES2017: async / await
async function kullaniciGetir(id) {
  try {
    const yanit = await fetch(`/api/kullanicilar/${id}`) // yanıt gelene kadar bekle
    return await yanit.json()                            // gövdeyi JSON olarak oku
  } catch (hata) {
    console.error('İstek başarısız:', hata)              // hata olursa buraya düşer
  }
}
```

İkinci yazımda kod yukarıdan aşağıya, sıradan bir kod gibi okunur. Hatalar da ES3'ten tanıdığınız `try` / `catch` ile yakalanır.

**`Object.values` ve `Object.entries`:** ES5'teki `Object.keys` yalnızca özellik adlarını veriyordu; değerlere ulaşmak için `Object.keys(o).map((k) => o[k])` gibi bir ara adım gerekiyordu. Artık değerleri ya da ad–değer çiftlerini doğrudan alabilirsiniz:

```js
const fiyatlar = { elma: 10, armut: 20 }
Object.values(fiyatlar)  // → [10, 20]
Object.entries(fiyatlar) // → [['elma', 10], ['armut', 20]]
```

**`padStart` ve `padEnd`:** Bir string'i belirli bir uzunluğa tamamlar. Önceden `('00' + n).slice(-3)` gibi hileler kullanılırdı.

```js
'7'.padStart(3, '0') // → '007'
'ad'.padEnd(6, '.')  // → 'ad....'
```

| Diğer eklemeler | Ne işe yarar? |
| --- | --- |
| `Object.getOwnPropertyDescriptors` | Bir nesnenin bütün özellik tanımlayıcılarını verir; erişimcileri bozmadan kopyalamak için. |
| Parametre listesinde sondaki virgül | `function f(a, b,) {}` artık geçerli. Satır eklerken farkları sadeleştirir. |
| `SharedArrayBuffer` ve `Atomics` | Birden çok iş parçacığı (**thread**) arasında bellek paylaşmak için. İleri düzey bir konudur. |

### ES2018

**Nesnelerde yayma ve geri kalan.** ES2015'teki `...` yalnızca dizilerde çalışıyordu. Bir nesneyi kopyalayıp bir özelliğini değiştirmek için `Object.assign({}, eski, { rol: 'editör' })` yazmak gerekiyordu. ES2018 ile `...` nesnelerde de kullanılabilir:

```js
const kullanici = { id: 7, ad: 'Ada', rol: 'admin' }

const kopya = { ...kullanici, rol: 'editör' } // kopyala, rol'ü değiştir
// → { id: 7, ad: 'Ada', rol: 'editör' }

const { id, ...geriKalan } = kullanici        // id'yi ayır, kalanları topla
// id → 7, geriKalan → { ad: 'Ada', rol: 'admin' }
```

**`Promise.prototype.finally`:** Bir işlem başarılı da olsa başarısız da olsa çalışması gereken bir adım vardır; örneğin "yükleniyor" göstergesini kapatmak. Önceden bu kod hem `.then`'in hem `.catch`'in içine ayrı ayrı yazılırdı. Artık `.finally` ile bir kez yazılır:

```js
fetch('/api/veri')
  .then((yanit) => yanit.json())
  .catch((hata) => console.error(hata))
  .finally(() => console.log('İstek bitti')) // her durumda çalışır
```

**Asenkron yineleme:** `for await...of` döngüsü, değerleri asenkron olarak, yani zamanla gelen bir kaynağı dolaşır. Örneğin bir dosyayı satır satır okumak için kullanılır.

**Düzenli ifade iyileştirmeleri.** Bu yıl düzenli ifadeler dört önemli yenilik aldı:

| Yenilik | Ne işe yarar? | Örnek |
| --- | --- | --- |
| Adlandırılmış yakalama grupları (**named capture groups**) | Yakalanan parçaya sıra numarası yerine adla ulaşmak. Önceden `eslesme[1]` yazılırdı. | `/(?<yil>\d{4})/` → `eslesme.groups.yil` |
| Geriye bakma (**lookbehind**) | "Önünde şu olan" metni bulmak. | `/(?<=₺)\d+/` → `₺`'den sonraki sayı |
| `s` (**dotAll**) bayrağı | `.` karakterinin satır sonlarıyla da eşleşmesi. | `/a.b/s` |
| Unicode özellik kaçışları | Harf, rakam ya da belirli bir alfabeyi tanımak. | `/\p{Letter}/u`, `/\p{Script=Greek}/u` |

```js
const tarih = /(?<yil>\d{4})-(?<ay>\d{2})/.exec('2026-11')
tarih.groups.yil                    // → '2026'
/(?<=₺)\d+/.exec('Fiyat: ₺250')[0]  // → '250'
/\p{Script=Greek}/u.test('α')       // → true
```

### ES2019

**`flat` ve `flatMap`: iç içe dizileri düzleştirmek.** Önceden bir seviye iç içe diziyi düzleştirmek için `[].concat.apply([], dizi)` gibi okunması zor bir hile kullanılırdı. Artık:

```js
[1, [2, [3, [4]]]].flat()          // → [1, 2, [3, [4]]]  (bir seviye)
[1, [2, [3, [4]]]].flat(Infinity)  // → [1, 2, 3, 4]      (bütün seviyeler)
['a b', 'c'].flatMap((s) => s.split(' ')) // → ['a', 'b', 'c'] (önce map, sonra flat)
```

**`Object.fromEntries`:** `Object.entries`'in tersidir; `[ad, değer]` çiftlerinden nesne üretir. İkisi birlikte, bir nesnenin bütün değerlerini dönüştürmenin kısa yoludur. Önceden aynı iş `reduce` ile ya da boş bir nesneye döngüyle özellik ekleyerek yapılırdı.

```js
const fiyatlar = { elma: 10, armut: 20 }
const indirimli = Object.fromEntries(
  Object.entries(fiyatlar).map(([ad, fiyat]) => [ad, fiyat / 2])
) // → { elma: 5, armut: 10 }
```

Bu kod üç adımda çalışır: `Object.entries` nesneyi `[['elma', 10], ['armut', 20]]` dizisine çevirir, `map` her fiyatı yarıya indirir, `Object.fromEntries` de sonucu yeniden nesneye dönüştürür.

**İsteğe bağlı `catch` bağlaması:** Önceden hata nesnesini kullanmayacak olsanız bile `catch (e)` yazmak zorundaydınız. Artık parantez yazılmayabilir:

```js
try {
  JSON.parse('{bozuk')
} catch {
  console.log('Geçersiz JSON')
}
```

| Diğer eklemeler | Ne işe yarar? |
| --- | --- |
| `trimStart`, `trimEnd` | String'in yalnızca başındaki ya da sonundaki boşlukları siler. |
| `Symbol.prototype.description` | Bir sembolün açıklama metnini okur: `Symbol('etiket').description` → `'etiket'`. |
| Kararlı sıralama | `sort` artık eşit öğelerin kendi aralarındaki sırasını korur. Örneğin yaşa göre sıralanan kişilerden aynı yaştakiler eski sıralarında kalır. |
| `Function.prototype.toString` düzeltmesi | Bir fonksiyonun kaynak kodunu, yorumları ve boşluklarıyla birlikte aynen verir. |
| İyi biçimli `JSON.stringify` | Bozuk Unicode karakterleri geçersiz metin üretmek yerine kaçış dizisiyle yazar. |
| JSON üst kümesi | Görünmez iki satır ayırıcı karakter (U+2028, U+2029) artık string değişmezlerinde geçerli. Böylece her geçerli JSON metni aynı zamanda geçerli JavaScript olur. |

### ES2020

ES2020, günlük kodu en çok etkileyen yıllık baskılardan biridir.

**İsteğe bağlı zincirleme `?.`:** İç içe nesnelerde, aradaki bir parça eksikse kod hata verir. `kullanici.adres.sehir` satırında `adres` yoksa `TypeError: Cannot read properties of undefined (reading 'sehir')` alırsınız. Önceden her adımı tek tek denetlemek gerekirdi:

```js
const kullanici = { ad: 'Ada' } // adres bilgisi yok

// Önce
const sehir1 = kullanici && kullanici.adres && kullanici.adres.sehir // → undefined

// ES2020
const sehir2 = kullanici?.adres?.sehir // → undefined
```

`?.` şöyle çalışır: Solundaki değer `null` ya da `undefined` ise zincirin geri kalanını hiç denemez ve doğrudan `undefined` döndürür. `a?.[i]` (köşeli parantezle erişim) ve `f?.()` (fonksiyon varsa çağır) biçimleri de vardır.

**Boş değer birleştirme `??`:** "Değer yoksa varsayılanı kullan" demek için önceden `||` kullanılırdı. Ama `||`, `0`, `''` ve `false` gibi geçerli değerleri de "yok" sayar. `??` ise yalnızca `null` ve `undefined` için varsayılana geçer:

```js
const ayarlar = { port: 0 }  // 0 bilinçli olarak seçilmiş geçerli bir değer

ayarlar.port || 3000 // → 3000. Yanlış: 0 "yok" sayıldı
ayarlar.port ?? 3000 // → 0. Doğru: değer var, olduğu gibi kullanıldı
```

::: tip Akılda tutun
`||` "değer boş görünüyorsa", `??` "değer gerçekten yoksa" varsayılana geçer. Varsayılan değer verirken çoğu zaman istediğiniz `??`'dir.
:::

::: warning `??`, `||` ya da `&&` ile parantezsiz karıştırılamaz
`a || b ?? c` yazmak `SyntaxError` verir. Dil, hangi operatörün önce çalışacağı konusunda yanlış anlaşılma olmaması için bu yazımı yasaklar. Niyetinizi parantezle belirtin: `(a || b) ?? c`.
:::

**`BigInt`: çok büyük tam sayılar.** JavaScript'in sıradan sayıları (Number), 2⁵³'ten (yaklaşık 9 katrilyon) büyük tam sayıları tam olarak gösteremez; son basamaklar kayar. Önceden bu tür sayılar için ayrı kütüphaneler kullanılır ya da sayılar string olarak saklanırdı. BigInt, sonuna `n` eklenerek yazılır ve istenen büyüklükte tam sayıyı tam olarak tutar:

```js
9007199254740993    // → 9007199254740992. Number son basamağı tutamadı
9007199254740993n   // → 9007199254740993n. BigInt tam olarak tuttu
2n ** 64n           // → 18446744073709551616n
typeof 10n          // → 'bigint'
```

**Dinamik `import()`:** ES2015'in `import` satırları, sayfa açılırken bütün modülleri yükler. Bazı modüllere ise yalnızca belirli bir anda ihtiyaç duyulur; örneğin kullanıcı "Grafik göster" düğmesine bastığında. `import()` bir modülü tam ihtiyaç duyulduğu anda yükler ve bir Promise döndürür:

```js
dugme.addEventListener('click', async () => {
  const { cizGrafik } = await import('./grafik.js') // grafik kodu ancak şimdi indirilir
  cizGrafik()
})
```

**`Promise.allSettled`:** ES2015'teki `Promise.all`, birden çok işlemi birlikte bekler, ama içlerinden biri başarısız olursa hemen hata verir ve diğerlerinin sonucunu kaybettirir. `Promise.allSettled` ise hepsinin bitmesini bekler ve her birinin sonucunu (başarılı mı, başarısız mı) ayrı ayrı bildirir.

**`globalThis`:** Global nesnenin adı ortama göre değişir: tarayıcıda `window`, Web Worker'da `self`, Node.js'te `global`. Her ortamda çalışacak kod yazmak için önceden bu adları tek tek denetleyen bir kod yazılırdı. Artık her ortamda `globalThis` yazmak yeterlidir.

| Diğer eklemeler | Ne işe yarar? |
| --- | --- |
| `String.prototype.matchAll` | Bir düzenli ifadenin bütün eşleşmelerini, grup bilgileriyle birlikte sırayla verir. |
| `import.meta` | Modülün kendisi hakkında bilgi verir; örneğin `import.meta.url` modül dosyasının adresidir. |
| `export * as ad from '...'` | Başka bir modülün her şeyini tek bir ad altında yeniden dışa aktarır. |
| `for...in` sırası | Özelliklerin dolaşılma sırası kısmen standartlaştı. |

### ES2021

**`replaceAll`:** Bir string'deki **bütün** eşleşmeleri değiştirir. `replace` metoduna string verildiğinde yalnızca ilk eşleşme değişir. Önceden hepsini değiştirmek için `/-/g` gibi bir düzenli ifade ya da `split('-').join('/')` hilesi kullanılırdı:

```js
'a-b-c'.replace('-', '/')    // → 'a/b-c'  (yalnızca ilki)
'a-b-c'.split('-').join('/') // → 'a/b/c'  (eski hile)
'a-b-c'.replaceAll('-', '/') // → 'a/b/c'
```

**Mantıksal atama operatörleri `??=`, `||=`, `&&=`:** "Değişkenin değeri yoksa şunu ata" gibi sık yazılan kalıpları kısaltır. Önceden `if (ayar === null || ayar === undefined) ayar = 'varsayılan'` yazılırdı.

```js
let ayar = null
ayar ??= 'varsayılan' // ayar null olduğu için atandı → 'varsayılan'

let adet = 0
adet ||= 10           // 0 "boş" sayıldığı için atandı → 10

let isim = 'Ada'
isim &&= isim.toUpperCase() // değer dolu olduğu için atandı → 'ADA'
```

`a ??= b`, "`a` `null` ya da `undefined` ise `a`'ya `b`'yi ata" demektir. `||=` değer "boş görünüyorsa" (`0`, `''`, `false`, `null`, `undefined`, `NaN`), `&&=` ise değer "dolu görünüyorsa" atar.

**Sayısal ayırıcılar:** Uzun sayıları okumak için basamaklar alt çizgiyle gruplanabilir. Alt çizgiler sayının değerini değiştirmez:

```js
const milyar = 1_000_000_000 // → 1000000000
```

**`Promise.any`:** Birden çok işlemden **ilk başarılı** olanın sonucunu verir. Hepsi başarısız olursa bütün hataları bir arada tutan bir `AggregateError` fırlatır. Örneğin aynı dosyayı birkaç yedek sunucudan isteyip en hızlı yanıt vereni kullanmak için idealdir.

| Diğer eklemeler | Ne işe yarar? |
| --- | --- |
| `WeakRef` ve `FinalizationRegistry` | Bir nesneyi bellekte tutmaya zorlamadan ona başvurmak ve nesne bellekten silinince haber almak. İleri düzey ve nadir kullanılan bir araçtır. |

### ES2022

**Sınıf alanları ve özel alanlar.** Önceden bir sınıfın verileri yalnızca `constructor` içinde `this.bakiye = 0` diye tanımlanabiliyordu. "Bu alana dışarıdan dokunulmasın" demenin de gerçek bir yolu yoktu; programcılar adın başına alt çizgi koyarak (`_bakiye`) yalnızca rica ediyordu. Alan yine de herkese açıktı. ES2022 ile:

- Alanlar doğrudan sınıf gövdesine yazılabilir: `adet = 0`.
- Adı `#` ile başlayan alanlar ve metotlar gerçekten **özeldir** (**private**): Sınıfın dışından okunamaz, yazılamaz.
- `static` alanlar ve `static { }` başlatma blokları, sınıfın kendisine ait (her nesneye değil) veriler tanımlar.

```js
class Hesap {
  #bakiye = 0              // özel alan: yalnızca sınıfın içinden erişilebilir
  static hesapSayisi = 0   // statik alan: Hesap.hesapSayisi

  constructor() {
    Hesap.hesapSayisi++
  }

  yatir(miktar) {
    this.#bakiye += miktar
    return this.#bakiye
  }

  static hesapMi(x) {
    return #bakiye in x    // x'te bu özel alan var mı? Yani x bir Hesap mı?
  }
}

const h = new Hesap()
h.yatir(100)       // → 100
Hesap.hesapSayisi  // → 1
Hesap.hesapMi(h)   // → true
h.bakiye           // → undefined. #bakiye ile bakiye farklı adlardır
// h.#bakiye       // SyntaxError: özel alana sınıf dışından erişilemez
```

**`at()`: sondan saymak.** Bir dizinin son öğesini almak için önceden `dizi[dizi.length - 1]` yazılırdı. `at` negatif sayıları sondan sayar:

```js
const dizi = [10, 20, 30]
dizi[dizi.length - 1] // → 30 (eski yol)
dizi.at(-1)           // → 30
dizi.at(-2)           // → 20
```

**`Object.hasOwn`:** Bir özelliğin nesnenin kendisine ait olup olmadığını (prototipten miras gelmediğini) denetler. Önceden güvenli olması için `Object.prototype.hasOwnProperty.call(nesne, 'ad')` gibi uzun bir yazım gerekiyordu. Artık `Object.hasOwn(nesne, 'ad')` yazılır.

**Hata nedeni (`cause`):** Bir hatayı yakalayıp daha anlaşılır bir hatayla yeniden fırlatırken asıl hatanın kaybolmaması için `new Error(mesaj, { cause: asilHata })` yazılır. Önceden asıl hata, elle eklenen bir özellikte saklanırdı.

**Üst düzey `await`:** Modüllerin en üst seviyesinde, yani bir `async` fonksiyonun içinde olmadan da `await` kullanılabilir. Önceden bunun için kodu hemen çalışan bir `async` fonksiyona sarmak gerekiyordu:

```js
// Önce
;(async () => {
  const ayarlar = await fetch('/ayarlar.json').then((r) => r.json())
})()

// ES2022: modülün en üstünde, doğrudan
const ayarlar = await fetch('/ayarlar.json').then((r) => r.json())
```

| Diğer eklemeler | Ne işe yarar? |
| --- | --- |
| `String.prototype.at` | String'lerde de sondan sayma: `'abc'.at(-1)` → `'c'`. |
| Düzenli ifadelerde `d` bayrağı | Her eşleşmenin metindeki başlangıç ve bitiş konumunu verir. |

### ES2023

**Kopyalayarak değiştirme.** Dizilerin `sort` (sırala), `reverse` (ters çevir) ve `splice` (öğe sil/ekle) metotları diziyi **yerinde** (**in place**) değiştirir. Yani asıl dizi bozulur. Asıl diziyi korumak istiyorsanız önce kopyalamanız gerekirdi: `[...dizi].sort()`. ES2023 bu metotların, asıl diziye dokunmayıp yeni bir dizi döndüren kardeşlerini getirdi:

```js
const sayilar = [3, 1, 2]

sayilar.toSorted()      // → [1, 2, 3]
sayilar.toReversed()    // → [2, 1, 3]
sayilar.toSpliced(1, 1) // → [3, 2]   (1. sıradan başlayıp 1 öğe sil)
sayilar.with(0, 9)      // → [9, 1, 2] (0. sıradaki öğeyi 9 yap)
sayilar                 // → [3, 1, 2] asıl dizi hiç değişmedi
```

::: warning `sort` ve `reverse` asıl diziyi değiştirir
Bir diziyi `sort()` ile sıraladığınızda o diziyi kullanan her yer sıralanmış hali görür. React'in durum (**state**) verisi gibi değişmemesi gereken verilerde `toSorted()`, `toReversed()` ve `toSpliced()` kullanın.
:::

**`findLast` ve `findLastIndex`:** Aramaya dizinin sonundan başlar. Önceden diziyi kopyalayıp ters çevirmek ve sonra aramak gerekirdi.

```js
;[1, 2, 3, 4].findLast((n) => n % 2 === 1) // → 3 (sondan ilk tek sayı)
```

| Diğer eklemeler | Ne işe yarar? |
| --- | --- |
| Hashbang satırı | Dosyanın ilk satırındaki `#!/usr/bin/env node` artık dilin parçası. Komut satırı betiklerinde dosyanın hangi programla çalıştırılacağını söyler. |
| `WeakMap` anahtarı olarak semboller | Kayıtlı olmayan semboller de `WeakMap` gibi zayıf koleksiyonlarda anahtar olabilir. |

### ES2024

**`Object.groupBy`: öğeleri gruplamak.** Bir listeyi bir özelliğe göre gruplamak çok sık yapılan bir iştir. Önceden bunun için `reduce` ile birkaç satırlık bir kod yazılır ya da Lodash gibi bir kütüphanenin `groupBy` fonksiyonu kullanılırdı. Artık dilde var:

```js
const urunler = [
  { ad: 'elma', tur: 'meyve' },
  { ad: 'havuç', tur: 'sebze' },
  { ad: 'armut', tur: 'meyve' }
]

Object.groupBy(urunler, (u) => u.tur)
// → { meyve: [{ ad: 'elma', … }, { ad: 'armut', … }], sebze: [{ ad: 'havuç', … }] }
```

Callback her öğe için bir grup adı döndürür; `Object.groupBy` da öğeleri bu adlara göre toplar. Sonucu `Map` olarak almak isterseniz `Map.groupBy` kullanılır.

**`Promise.withResolvers`:** Bazen bir Promise'i oluşturduğunuz yerde değil, başka bir yerde tamamlamak istersiniz. Önceden bunun için `resolve` fonksiyonunu Promise'in içinden dışarı taşıyan bir kalıp yazılırdı. Artık Promise ve onu tamamlayan fonksiyonlar tek çağrıyla birlikte alınır:

```js
// Önce
let resolve
const promise1 = new Promise((r) => { resolve = r })

// ES2024
const { promise, resolve: tamamla } = Promise.withResolvers()
setTimeout(() => tamamla('hazır'), 100)
await promise // → 'hazır'
```

| Diğer eklemeler | Ne işe yarar? |
| --- | --- |
| Düzenli ifadelerde `v` bayrağı | Karakter kümeleriyle fark (`--`) ve kesişim (`&&`) işlemleri: `/[\p{L}--[a-z]]/v` "a–z dışındaki harfler". |
| Boyutu değiştirilebilir `ArrayBuffer` | İkili veri tamponunu yeniden oluşturmadan büyütüp küçültmek: `resize()`. |
| `ArrayBuffer.prototype.transfer` | Tampon içeriğini kopyalamadan yeni bir tampona aktarmak. |
| `isWellFormed`, `toWellFormed` | String'de bozuk Unicode karakter var mı, denetlemek ve düzeltmek. |
| `Atomics.waitAsync` | Paylaşılan bellekte, programı durdurmadan beklemek. İleri düzey. |

### ES2025

**Yineleyici yardımcıları** (**iterator helpers**). ES2015 bölümünde gördüğünüz gibi yineleyici, değerleri istendikçe birer birer veren bir nesnedir. Ama yineleyicilerde dizilerdeki `map` ve `filter` gibi metotlar yoktu. Önceden yineleyiciyi önce diziye çevirmek gerekirdi: `Array.from(yineleyici).filter(...)`. Bu, bütün değerleri baştan belleğe yükler. Sonsuz bir kaynakta ise hiç işe yaramaz, çünkü dizi hiç bitmez.

ES2025 ile yineleyicilerde `map`, `filter`, `take` (ilk n değeri al), `drop` (ilk n değeri atla), `flatMap`, `reduce`, `toArray`, `forEach`, `some`, `every` ve `find` metotları var. Bu metotlar **tembel** (**lazy**) çalışır: Bir değer ancak gerçekten istendiğinde üretilir.

```js
function* dogalSayilar() {        // 1, 2, 3, ... diye sonsuza kadar sayar
  let n = 1
  while (true) yield n++
}

dogalSayilar()
  .filter((n) => n % 2 === 0)     // yalnızca çiftler
  .map((n) => n * 10)             // her birini 10 ile çarp
  .take(3)                        // ilk 3 tanesinden sonra dur
  .toArray()                      // → [20, 40, 60]
```

Kaynak sonsuz olduğu halde kod takılmaz. `take(3)` üç değer aldıktan sonra yeni değer istemeyi bırakır.

**Yeni `Set` metotları:** İki kümenin birleşimi, kesişimi ve farkı gibi işlemler için önceden `new Set([...a].filter((x) => b.has(x)))` gibi kodlar yazılırdı. Artık bu işlemlerin her biri tek bir metottur:

```js
const a = new Set([1, 2, 3])
const b = new Set([3, 4])

a.union(b)               // birleşim  → Set {1, 2, 3, 4}
a.intersection(b)        // kesişim   → Set {3}
a.difference(b)          // fark      → Set {1, 2} (a'da olup b'de olmayanlar)
a.symmetricDifference(b) // yalnızca birinde olanlar → Set {1, 2, 4}
a.isSubsetOf(new Set([1, 2, 3, 4])) // a, bu kümenin alt kümesi mi? → true
a.isDisjointFrom(new Set([9]))      // ortak öğe yok mu? → true
```

**JSON modülleri ve içe aktarma öznitelikleri:** Bir JSON dosyasını önceden `fetch` ile indirip ayrıştırmak ya da bunu yapan bir derleme aracı kullanmak gerekiyordu. Artık JSON dosyası doğrudan modül olarak içe aktarılabilir. Sondaki `with { type: 'json' }` kısmına **içe aktarma özniteliği** (**import attribute**) denir; motora "bu dosyayı kod olarak değil, JSON verisi olarak oku" der:

```js
import ayarlar from './ayarlar.json' with { type: 'json' }
```

Bu öznitelik güvenlik için zorunludur. Sunucu beklenmedik biçimde JSON yerine çalıştırılabilir kod gönderirse motor dosyayı reddeder.

**`RegExp.escape`:** Kullanıcının yazdığı bir metni düzenli ifade içinde aramak istediğinizde, metindeki `.`, `*`, `?` gibi karakterler özel anlam taşır ve aramayı bozar. Önceden bu karakterlerin önüne ters bölü koyan `metin.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')` gibi ezbere bir satır kopyalanırdı. Artık:

```js
const aranan = 'a.b*c'                         // kullanıcının yazdığı metin
const desen = new RegExp(RegExp.escape(aranan))

desen.test('a.b*c')  // → true
desen.test('axbbbc') // → false. Nokta ve yıldız artık özel anlam taşımıyor
```

**`Promise.try`:** Bir fonksiyon bazen hemen hata fırlatır, bazen Promise döndürür. İki durumu tek bir `.catch` ile yakalamak için önceden `new Promise((resolve) => resolve(f()))` yazılırdı. `Promise.try(f)` aynı işi doğrudan yapar:

```js
const metin = '{bozuk'

Promise.try(() => JSON.parse(metin))  // JSON.parse hemen hata fırlatır...
  .then((veri) => console.log(veri))
  .catch(() => console.error('Geçersiz JSON')) // ...ama hata burada yakalanır
```

| Diğer eklemeler | Ne işe yarar? |
| --- | --- |
| Düzenli ifade değiştiricileri (**RegExp modifiers**) | Bir bayrağı desenin yalnızca bir bölümünde açmak: `/^(?i:merhaba) Dünya$/` yalnızca "merhaba" kısmında büyük/küçük harfe aldırmaz. |
| Yinelenen adlandırılmış gruplar | Desenin farklı seçeneklerinde aynı grup adını kullanmak: hem `2026-11` hem `11-2026` biçiminde `yil` grubunu yakalamak. |
| `Float16Array`, `Math.f16round` | 16 bitlik ondalıklı sayılar. Grafik ve makine öğrenmesi uygulamalarında bellek kazandırır. |
| Global `eval` değişkenlerinin yeniden bildirilebilmesi | Çok özel bir uyumluluk düzeltmesi; günlük kodu etkilemez. |

### ES2026

17. baskı, Ecma Genel Kurulu tarafından 30 Haziran 2026'da onaylandı. Bu baskı **yeni sözdizimi getirmez**. Yedi eklentinin hepsi, dilin hazır gelen kütüphanesine yeni fonksiyon ve metotlar ekler.

**`Array.fromAsync`:** ES2015'teki `Array.from`'un asenkron kardeşidir. Değerleri zamanla gelen bir kaynağı (örneğin bir API'den sayfa sayfa gelen kayıtları) diziye toplar. Önceden bunun için bir `for await` döngüsü ve boş bir dizi gerekiyordu:

```js
async function* sayfalar() {   // değerleri asenkron olarak üreten bir kaynak
  yield 'sayfa 1'
  yield 'sayfa 2'
}

// Önce
const sonuc = []
for await (const s of sayfalar()) sonuc.push(s)

// ES2026
await Array.fromAsync(sayfalar()) // → ['sayfa 1', 'sayfa 2']
```

**`Error.isError`:** Bir değerin gerçek bir hata nesnesi olup olmadığını söyler. Önceden `x instanceof Error` yazılırdı. Ama bu denetim iki durumda yanılır. Birincisi, sayfadaki bir `iframe` (sayfa içindeki ayrı sayfa) kendi `Error`'ına sahiptir; oradan gelen hata `instanceof Error` denetiminden geçemez. İkincisi, prototipi elle değiştirilmiş sahte bir nesne denetimi kandırabilir. `Error.isError` her iki durumda da doğru cevap verir.

```js
Error.isError(new TypeError('x'))              // → true
Error.isError({ name: 'Error', message: 'x' }) // → false (hataya benzeyen düz nesne)
```

**`Math.sumPrecise`:** Bilgisayarlar ondalıklı sayıları ikilik sistemde yaklaşık olarak saklar. Bu yüzden `0.1 + 0.2` işleminin sonucu `0.30000000000000004` çıkar. Çok sayıda sayıyı tek tek topladığınızda bu küçük hatalar birikir. `Math.sumPrecise`, toplamı ara adımlarda yuvarlama yapmadan hesaplar ve yalnızca en sonda bir kez yuvarlar:

```js
;[0.1, 0.2, 0.3].reduce((a, b) => a + b)    // → 0.6000000000000001
Math.sumPrecise([0.1, 0.2, 0.3])            // → 0.6

;[1e20, 0.1, -1e20].reduce((a, b) => a + b) // → 0. 0.1 çok büyük sayının yanında kayboldu
Math.sumPrecise([1e20, 0.1, -1e20])         // → 0.1
```

::: tip `Math.sumPrecise` ayrıntıları
`Math.sumPrecise` bir dizi ya da başka bir yinelenebilir alır. İçinde sayı olmayan bir değer varsa `TypeError` fırlatır. Boş bir dizi için `-0` döndürür. Sonuç, sayıların matematiksel olarak tam toplamına en yakın kayan noktalı sayıdır.
:::

**Base64 ve onaltılık dönüşümler:** **Base64**, ikili veriyi (bir resmin baytları gibi) yalnızca harf ve rakamlardan oluşan bir metne çevirme yöntemidir. Önceden tarayıcıdaki `btoa` ve `atob` fonksiyonları kullanılıyordu. Ama bunlar bayt dizisiyle değil string'le çalıştığı için `btoa(String.fromCharCode(...baytlar))` gibi dolambaçlı dönüşümler gerekiyordu. Artık `Uint8Array` (bayt dizisi) bu dönüşümleri kendisi yapar:

```js
const baytlar = new Uint8Array([72, 105])  // 'Hi' metninin baytları

baytlar.toBase64()               // → 'SGk='
baytlar.toHex()                  // → '4869' (onaltılık gösterim)
Uint8Array.fromBase64('SGk=')    // → Uint8Array [72, 105]
Uint8Array.fromHex('4869')       // → Uint8Array [72, 105]
baytlar.toBase64({ alphabet: 'base64url', omitPadding: true }) // → 'SGk' (URL'de güvenli biçim)
```

**`Iterator.concat`:** Birden çok yinelenebiliri (dizi, `Set`, üreteç…) art arda bağlayıp tek bir yineleyici gibi dolaşmayı sağlar. Önceden bunun için `yield*` kullanan küçük bir üreteç yazılırdı.

```js
function* dortBes() { yield 4; yield 5 }

Iterator.concat([1, 2], new Set([3]), dortBes()).toArray() // → [1, 2, 3, 4, 5]
```

**`JSON.parse` kaynak metin erişimi:** JSON metnindeki çok büyük bir sayı, JavaScript sayısına çevrilirken son basamaklarını kaybeder. Önceden bunu önlemenin yolu yoktu; çünkü `JSON.parse` sayının orijinal metnini hiç göstermiyordu. Artık `JSON.parse`'a verilen dönüştürücü fonksiyon (**reviver**), üçüncü parametresinde değerin metindeki asıl yazılışını (`baglam.source`) da alır:

```js
const metin = '{"id": 12345678901234567890}'

JSON.parse(metin).id // → 12345678901234567000 (son basamaklar kayboldu)

JSON.parse(metin, (anahtar, deger, baglam) =>
  anahtar === 'id' ? BigInt(baglam.source) : deger // asıl metinden BigInt üret
).id // → 12345678901234567890n
```

Ters yönde, `JSON.rawJSON('12345678901234567890')` ile hazırlanan bir değer `JSON.stringify` tarafından olduğu gibi, basamak kaybı olmadan yazılır.

**`getOrInsert` ve `getOrInsertComputed`:** "Bu anahtar `Map`'te varsa değerini al, yoksa önce bir başlangıç değeri koy" kalıbı çok sık yazılır. Önceden üç adım gerekirdi: `has` ile denetle, yoksa `set` ile ekle, sonra `get` ile oku. Artık tek bir çağrı yeterli:

```js
const gruplar = new Map()

for (const kelime of ['elma', 'armut', 'erik']) {
  // Önce:
  // if (!gruplar.has(kelime[0])) gruplar.set(kelime[0], [])
  // gruplar.get(kelime[0]).push(kelime)

  gruplar.getOrInsert(kelime[0], []).push(kelime) // ES2026
}
// gruplar → Map { 'e' => ['elma', 'erik'], 'a' => ['armut'] }
```

`getOrInsertComputed` aynı işi yapar, ama başlangıç değerini bir fonksiyonla ve yalnızca gerektiğinde hesaplar. Başlangıç değerini hesaplamak pahalıysa bu sürüm kullanılır. Her iki metot `WeakMap`'te de vardır. Bu özelliğin öneri adı "Upsert"tür (İngilizce **update** ve **insert** sözcüklerinden).

## Sırada ne var? ES2027 ve sonrası

Aşağıdaki öneriler TC39 sürecinin son aşaması olan Aşama 4'e ulaştı, ama ES2026 baskısı dondurulduktan sonra. TC39'un tamamlanan öneriler listesinde bu yüzden **ES2027 baskısında yayımlanmaları bekleniyor**. Kesin liste, ES2027 onaylandığında (beklenen tarih Haziran 2027) belli olacak.

**`Temporal`: yeni tarih ve saat API'si.** JavaScript'in 1995'ten kalma `Date` nesnesinin bilinen birçok sorunu vardır. Ayları 0'dan sayar (`new Date(2026, 0, 1)` Ocak demektir), nesneler sonradan değiştirilebilir ve saat dilimleriyle çalışmak zordur. Bu yüzden yıllarca Moment.js gibi kütüphaneler kullanıldı. `Temporal`, değiştirilemez (**immutable**) nesneleri olan, ayları 1'den sayan, saat dilimlerini ve takvimleri tanıyan yeni bir API'dir:

```js
const bugun = Temporal.PlainDate.from('2026-11-28') // saatsiz, saat dilimsiz bir tarih
bugun.add({ days: 5 }).toString()                   // → '2026-12-03'
bugun.month                                         // → 11 (Kasım; 1'den sayılır)
Temporal.Now.zonedDateTimeISO('Europe/Istanbul')    // İstanbul'da şu an
```

`add` asıl tarihi değiştirmez, yeni bir tarih döndürür.

**Açık kaynak yönetimi: `using`.** Dosya, ağ bağlantısı ya da veritabanı bağlantısı gibi kaynaklar, işiniz bitince kapatılmalıdır. Önceden bunu garanti etmek için `try { ... } finally { kaynak.kapat() }` yazılırdı. Unutulursa kaynak açık kalırdı. `using` ile tanımlanan bir değişken, bloğun sonunda (hata olsa bile) kendiliğinden kapatılır. Kaynağın nasıl kapatılacağını, nesnenin `Symbol.dispose` adlı özel metodu söyler:

```js
function kaynakAc(ad) {
  console.log(`${ad} açıldı`)
  return {
    [Symbol.dispose]() { console.log(`${ad} kapatıldı`) } // kapatma işlemi
  }
}

{
  using dosya = kaynakAc('kayit.txt') // → 'kayit.txt açıldı'
  // ... dosya ile çalış
} // blok bitti → 'kayit.txt kapatıldı' (hata olsa bile)
```

`await using` biçimi, asenkron olarak kapatılan kaynaklar içindir.

Bu listede ayrıca şunlar var:

| Öneri | Ne işe yarar? |
| --- | --- |
| `Atomics.pause` | Paylaşılan bellekte döngüyle beklerken işlemciye "kısa bir süre bekliyorum" ipucu vermek. İleri düzey. |
| Yineleyici parçalama (**iterator chunking**) | Bir yineleyicinin değerlerini sabit boyutlu gruplara bölmek. |
| Iterator Includes | Bir yineleyicide belirli bir değerin olup olmadığına bakmak. |
| Iterator Join | Bir yineleyicinin öğelerini tek bir string'de birleştirmek. |
| Ortak yineleme (**joint iteration**) | Birden çok yineleyiciyi yan yana, adım adım birlikte dolaşmak (başka dillerdeki `zip` gibi). |
| Dinamik kod marka denetimleri (**dynamic code brand checks**) | `eval` ve `new Function` kullanımını, sayfanın güvenlik politikalarıyla daha ince denetlemek. |

::: warning "Aşama 4" ile "her yerde var" aynı şey değildir
Bir özelliğin Aşama 4'e ulaşması, en az iki JavaScript motorunda uygulandığını gösterir; her tarayıcıda ve her Node.js sürümünde olduğunu değil. Örneğin `using`, Node.js 24'te kullanılabilir; `Temporal` ise Node.js 26'da varsayılan olarak açıktır. Ama bu iki özellik her tarayıcıda henüz bulunmayabilir. Kullanmadan önce hedef ortamlarınızdaki desteği denetleyin: [JavaScript sürümleri](./versions).
:::

## Hangi özelliği ne zaman kullanabilirim?

Bir özelliğin hangi baskıda yayımlandığı, onu kullanıp kullanamayacağınızı tek başına söylemez. Belirleyici olan, kodunuzun çalışacağı tarayıcıların ve çalışma zamanlarının (**runtime**) o özelliği destekleyip desteklemediğidir. Özellik bazında uyumluluk denetimi, Baseline, transpiler ve polyfill kullanımı [JavaScript sürümleri](./versions) sayfasında anlatılır.

::: tip Akılda tutun
Yeni özelliklerin neredeyse hepsi, eskiden elle yazılan bir kalıbı kısaltır ya da güvenli hale getirir. Bir özelliği öğrenirken "Bu, eskiden yazılan hangi kodun yerini alıyor?" diye sorun; hem özelliği hem de eski kodlarda karşılaşacağınız kalıbı birlikte öğrenmiş olursunuz.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Baskı | Edition | ECMAScript'in yayımlanan sürümü: 5. baskı = ES5. |
| Katı mod | Strict mode | Hataya açık eski davranışları kapatan çalışma modu (ES5). |
| Gevşek mod | Sloppy mode | Katı mod dışındaki varsayılan çalışma modu. |
| Geri çağırma fonksiyonu | Callback | Başka bir fonksiyona verilen ve onun tarafından çağrılan fonksiyon. |
| Özellik tanımlayıcısı | Property descriptor | Bir özelliğin `value`, `writable`, `enumerable`, `configurable` ayarları. |
| Blok kapsamı | Block scope | Değişkenin yalnızca tanımlandığı `{ }` bloğu içinde geçerli olması. |
| Geçici ölü bölge | Temporal dead zone (TDZ) | `let`/`const` değişkeninin tanım satırına kadar erişilemez olduğu aralık. |
| Ok fonksiyonu | Arrow function | `(x) => x * 2` biçimindeki kısa fonksiyon; kendi `this` değeri yoktur. |
| Şablon metni | Template literal | Ters tırnaklı, `${}` ile değer yerleştirilebilen string. |
| Yapı bozma | Destructuring | Dizi ya da nesneden değerleri ayrı değişkenlere almak. |
| Yayma / geri kalan | Spread / rest | `...` yazımı: açma (spread) ya da toplama (rest). |
| Sınıf | Class | Aynı yapıda nesneler üretmek için kalıp. |
| Modül | Module | Kendi kapsamı olan, `import` ve `export` ile paylaşım yapan dosya. |
| Asenkron | Asynchronous | Sonucu hemen değil, ileride gelen işlem. |
| Promise | Promise | İleride gelecek bir sonucu temsil eden nesne. |
| Yineleyici | Iterator | Değerleri istendikçe birer birer veren nesne. |
| Yinelenebilir | Iterable | `for...of` ile dolaşılabilen nesne: dizi, string, `Map`, `Set`. |
| Üreteç | Generator | `function*` ile tanımlanan, `yield` ile değer verip bekleyen fonksiyon. |
| Üst programlama | Metaprogramming | Dilin kendi davranışını kodla değiştirmek: `Proxy`, `Reflect`. |
| Tipli dizi | Typed array | Sabit tipte ikili veri tutan dizi: `Uint8Array`. |
| İsteğe bağlı zincirleme | Optional chaining | `?.`: zincirde `null`/`undefined` varsa hata yerine `undefined`. |
| Boş değer birleştirme | Nullish coalescing | `??`: yalnızca `null`/`undefined` için varsayılan değer. |
| Özel alan | Private field | `#` ile başlayan, sınıf dışından erişilemeyen alan. |
| Üst düzey await | Top-level await | Modülün en üst seviyesinde `await` kullanmak. |
| Yineleyici yardımcıları | Iterator helpers | Yineleyiciler üzerinde tembel `map`, `filter`, `take`… (ES2025). |
| İçe aktarma öznitelikleri | Import attributes | `with { type: 'json' }` ile modül türünü belirtmek (ES2025). |
| Açık kaynak yönetimi | Explicit resource management | `using` ile kaynakların otomatik kapatılması (ES2027 bekleniyor). |

## Özet

::: tip Özet
- ES1 (1997), ES2 (1998) ve ES3 (1999) dilin ilk standartlarıdır; ES3 on yıl boyunca web'in fiili sürümü oldu.
- ES4 çok iddialıydı ve komitedeki anlaşmazlık yüzünden 2008'de terk edildi. Harmony uzlaşmasıyla küçük güncelleme ES3.1, ES5 adıyla yayımlandı.
- ES5 (2009) katı mod, JSON, dizi metotları ve nesneleri koruma araçlarını getirdi; ES5.1 (2011) yalnızca düzenleme baskısıdır.
- ES2015 (ES6) en büyük güncellemedir: `let`/`const`, ok fonksiyonları, şablon metinleri, sınıflar, modüller, Promise, `Map`/`Set`. Bu baskıdan sonra her yıl Haziran'da yeni bir baskı çıkar.
- ES2016–ES2024 arası `async`/`await`, `?.`, `??`, BigInt, özel sınıf alanları, `toSorted`, `Object.groupBy` gibi özellikler getirdi.
- ES2025 yineleyici yardımcıları, Set metotları, JSON modülleri, `RegExp.escape` ve `Promise.try` getirdi. ES2026 yeni sözdizimi olmadan yedi kütüphane eklentisi getirdi.
- `Temporal` ve `using` Aşama 4'tedir ve ES2027'de yayımlanmaları bekleniyor.
- Yeni özelliklerin çoğu, eskiden elle yazılan bir kalıbın kısa ve güvenli halidir.
:::

## Kaynaklar

- [ECMA-262 (güncel taslak)](https://tc39.es/ecma262/)
- [TC39: Tamamlanan öneriler ve yayım yılları](https://github.com/tc39/proposals/blob/main/finished-proposals.md)
- [Ecma International: ECMA-262 baskıları](https://ecma-international.org/publications-and-standards/standards/ecma-262/)
- [MDN: JavaScript Reference](https://developer.mozilla.org/docs/Web/JavaScript/Reference)
- [MDN: Temporal](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Temporal)
- [Exploring JS: ECMAScript sürümlerindeki yenilikler](https://exploringjs.com/js/book/ch_new-javascript-features.html)
