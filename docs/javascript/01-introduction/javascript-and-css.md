---
title: JavaScript ve CSS ilişkisi
description: CSS'in temel kavramları, CSSOM, JavaScript ile stil değiştirmenin yolları, tarayıcının render hattı, layout thrashing, animasyonlar, CSS-in-JS ve JavaScript gerektirmeyen modern CSS.
---

# JavaScript ve CSS ilişkisi

Bir web sayfasında üç dil birlikte çalışır. HTML sayfanın içeriğini ve yapısını, CSS nasıl görüneceğini, JavaScript ise nasıl davranacağını belirler. Bu konuda JavaScript ile CSS'in nasıl iş birliği yaptığını öğreneceksiniz: JavaScript bir öğenin görünümünü hangi yollarla değiştirebilir, tarayıcı bu değişikliği ekrana nasıl yansıtır ve hangi alışkanlıklar sayfayı yavaşlatır?

Örneklerde önceki konuda, [JavaScript ve HTML ilişkisi](./javascript-and-html) sayfasında tanıdığınız araçları kullanacağız: tarayıcının HTML'den kurduğu nesne ağacı **DOM**, bir öğeyi seçen `document.querySelector()` ve bir olaya tepki vermeyi sağlayan `addEventListener()`.

::: info Bu konuda
- CSS kuralının parçaları, hangi kuralın kazandığı ve "görünüm CSS'te, durum JavaScript'te" ilkesi
- CSSOM: tarayıcının CSS'ten kurduğu nesne modeli
- JavaScript ile stile dokunmanın yolları: `style`, `classList`, `getComputedStyle`, CSS değişkenleri, Constructable Stylesheets, CSS Typed OM
- Geçişler, animasyonlar, Web Animations API ve `requestAnimationFrame`
- `matchMedia` ile medya sorguları ve kullanıcı tercihleri
- Render hattı: JavaScript → Style → Layout → Paint → Composite; reflow ve repaint
- Layout thrashing (zorunlu senkron layout) ve nasıl önleneceği
- CSS-in-JS, CSS Modules ve utility-first yaklaşım
- Artık JavaScript gerektirmeyen CSS özellikleri ve "en az güç ilkesi"
:::

## CSS'in rolü

CSS (**Cascading Style Sheets**, basamaklı stil sayfaları), HTML öğelerinin nasıl görüneceğini tanımlayan bir dildir: renkler, yazı tipleri, boşluklar, öğelerin sayfadaki yerleşimi ve animasyonlar. CSS **bildirimsel** (**declarative**) bir dildir. "Bu başlık lacivert olsun" dersiniz; bunun nasıl yapılacağını tarayıcı bilir.

### Bir CSS kuralının parçaları

```css
.kutu {             /* seçici: kural hangi öğelere uygulanacak? */
  color: navy;      /* bildirim: özellik adı ve değeri */
  padding: 16px;    /* bir bildirim daha */
}
```

- **Seçici** (**selector**): Kuralın hangi öğelere uygulanacağını söyler. `.kutu`, `class="kutu"` niteliği taşıyan bütün öğeler demektir. Başındaki nokta "sınıf" anlamına gelir. `#giris` gibi `#` ile başlayan seçici tek bir `id` değerini, `p` gibi yalın bir ad ise o etiketteki bütün öğeleri seçer.
- **Bildirim** (**declaration**): `özellik: değer;` biçimindeki her satırdır. Yukarıdaki kural, seçtiği öğelerin yazı rengini lacivert yapar ve içine 16 piksel iç boşluk koyar.

### Hangi kural kazanır?

Bir öğeye aynı anda birden çok kural uyabilir. Biri "yazı kırmızı olsun", öteki "yazı mavi olsun" diyorsa tarayıcı birini seçmek zorundadır. CSS'in adındaki "cascading" (basamaklı) sözcüğü, bu seçimin yapıldığı kademeli düzeni anlatır. Tarayıcı sırasıyla şunlara bakar:

1. **Köken ve önem**: Tarayıcının kendi varsayılan stilleri en zayıftır; sitenin yazdığı stiller onları ezer. `!important` ile işaretlenen bildirimler ve `@layer` ile kurulan katmanlar bu sırayı değiştirebilir.
2. **Özgüllük** (**specificity**): Daha belirli bir seçici kazanır. Kabaca `#id` seçicisi `.sinif` seçicisinden, `.sinif` de yalın `etiket` seçicisinden güçlüdür.
3. **Kaynak sırası** (**source order**): Güçleri eşitse sonra yazılan kural kazanır.

Bunlardan ayrı olarak bazı özellikler **kalıtımla** (**inheritance**) aktarılır. `color` ve `font-family` gibi özellikler, kendisi için bir değer yazılmamış alt öğelere ebeveynlerinden geçer. Bir paragrafın içindeki kalın yazının da aynı renkte görünmesi bu yüzdendir.

### İş bölümü: görünüm CSS'te, durum JavaScript'te

JavaScript bir öğenin görünümünü değiştirebilir, ama bunun sağlıklı bir yolu vardır. Bir menü düşünün. Menünün açık mı kapalı mı olduğu bir **durumdur** (**state**). Açıkken nasıl görüneceği (gölgesi, rengi, açılış animasyonu) ise **görünümdür**.

- JavaScript yalnızca durumu bildirir: Menüye "açık" anlamına gelen bir sınıf ekler.
- CSS, o sınıfı taşıyan menünün nasıl görüneceğine karar verir.

Böylece tasarımı değiştirmek isteyen biri yalnızca CSS'e bakar, davranışı değiştirmek isteyen biri yalnızca JavaScript'e. İkisi birbirine karışmaz.

::: tip Akılda tutun
Görünüm CSS'te tanımlanır; JavaScript yalnızca durumu değiştirir. Bunu da bir sınıf, bir nitelik ya da bir CSS değişkeni aracılığıyla yapar.
:::

## CSSOM: CSS'in nesne modeli

Önceki konuda tarayıcının HTML metnini **DOM** adlı bir nesne ağacına çevirdiğini gördünüz. Tarayıcı aynı şeyi CSS için de yapar: Stil sayfalarını, içlerindeki kuralları ve her kuralın bildirimlerini nesnelere çevirir. Bu yapıya **CSSOM** (**CSS Object Model**, CSS nesne modeli) denir.

Tarayıcı ardından iki yapıyı birleştirir. DOM'daki her öğe için CSSOM'daki kurallara bakar ve o öğenin ekranda nasıl görüneceğini hesaplar. Bu birleşimin sonucuna **render ağacı** ya da **layout ağacı** (**render tree / layout tree**) denir. Bu ağaçta yalnızca ekranda yer kaplayacak öğeler bulunur. Örneğin `display: none` ile gizlenmiş bir öğe DOM'da durur ama render ağacına girmez.

Bu düzenin, sayfanın yüklenmesini etkileyen iki önemli sonucu vardır:

- **CSS sayfanın çizilmesini bekletir** (**render-blocking**). Tarayıcı, stil sayfaları inmeden sayfayı ekrana çizmez. Çizseydi, içerik bir an stilsiz görünür, sonra birden biçimlenirdi. Bu rahatsız edici sıçramaya **FOUC** (**Flash of Unstyled Content**, stilsiz içerik parlaması) denir.
- **CSS, kendisinden sonra gelen klasik script'leri de bekletir.** Klasik script, `defer`, `async` ya da `type="module"` almamış sıradan bir `<script>` etiketidir. Bu tür bir script, kendisinden önce gelen stil sayfası yüklenene kadar çalışmaz. Nedeni şudur: Script, bir öğenin rengini ya da genişliğini sorabilir. Doğru cevabı alabilmesi için CSSOM'un hazır olması gerekir.

### CSSOM API'si

JavaScript, CSSOM'a `document.styleSheets` üzerinden erişebilir. Günlük işlerde buna pek ihtiyacınız olmaz; stil sayfalarını inceleyen ya da çalışma anında kural üreten araçlar kullanır. Yine de görmek, CSSOM'un gerçekten bir nesne yapısı olduğunu anlamanızı sağlar.

Aşağıdaki örnekte sayfadaki ilk stil sayfasının ilk kuralının `.kart { padding: 16px; }` olduğunu varsayıyoruz:

```js
// Sayfadaki bütün stil sayfalarını gez: adresini ve kaç kural içerdiğini yaz
for (const sheet of document.styleSheets) {
  console.log(sheet.href, sheet.cssRules.length)
}

const sheet = document.styleSheets[0]  // ilk stil sayfası
const kural = sheet.cssRules[0]        // onun ilk kuralı

console.log(kural.selectorText)        // → '.kart'  (kuralın seçicisi)
console.log(kural.style.padding)       // → '16px'  (kuralın bir bildirimi)

// Çalışma anında stil sayfasının sonuna yeni bir kural ekle...
const i = sheet.insertRule('.vurgu { outline: 2px solid gold; }', sheet.cssRules.length)
// ...ve eklediğin kuralı, insertRule'un verdiği sıra numarasıyla geri sil
sheet.deleteRule(i)
```

`document.styleSheets` sayfadaki stil sayfalarının listesidir. Her stil sayfasının `cssRules` listesi kuralları, her kuralın `style` nesnesi de o kuraldaki bildirimleri tutar. `insertRule` ve `deleteRule` ise stil sayfasının kendisini değiştirir. Bu yüzden eklenen kural, seçiciye uyan bütün öğeleri bir anda etkiler.

::: warning Başka sitelerden yüklenen stil sayfaları
Stil sayfası başka bir adresten geliyorsa (örneğin bir CDN'den), onun `cssRules` listesini okumaya çalışmak `SecurityError` hatası verir. Tarayıcı, başka bir sitenin dosyasının içeriğini o site izin vermedikçe sizin kodunuza göstermez. Bu izin mekanizmasına **CORS** (**Cross-Origin Resource Sharing**, kökenler arası kaynak paylaşımı) denir. Kuralları okuyabilmek için stil sayfasını `<link crossorigin>` ile yüklemeniz ve sunucunun `Access-Control-Allow-Origin` başlığıyla izin vermesi gerekir.
:::

### Oluşturulabilir stil sayfaları

**Constructable Stylesheets** (oluşturulabilir stil sayfaları), sayfaya bir `<style>` öğesi eklemeden, doğrudan JavaScript'te bir stil sayfası nesnesi kurmanızı sağlar. Kurduğunuz stil sayfasını belgeye bağlarsınız; tarayıcı onu belgedeki öteki stil sayfaları gibi uygular.

```js
const sheet = new CSSStyleSheet()                 // boş bir stil sayfası oluştur
sheet.replaceSync('.baslik { font-weight: 600; }') // içine CSS yaz

// Belgenin "benimsediği" stil sayfaları listesine ekle
document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet]
```

Son satır, belgenin mevcut listesini (`...` ile) açıp sonuna yeni stil sayfasını ekler ve listeyi bu yeni haliyle değiştirir.

Bu yöntem asıl olarak **Web Components** için tasarlandı. Web Components, kendi HTML etiketlerinizi (örneğin `<tarih-secici>`) tanımlamanızı sağlayan tarayıcı özellikleridir. Böyle bir bileşen, içini sayfanın geri kalanından yalıtan **Shadow DOM** adlı ayrı bir alt ağaç kullanır. Aynı stil sayfası nesnesi yüzlerce bileşenin Shadow DOM'una bağlanabilir ve bellekte tek kopya olarak durur.

`replaceSync` CSS'i hemen yerleştirir. Aynı işi yapan `replace` ise sonucu bir **Promise** olarak döndürür. Promise, "sonucu ileride hazır olacak bir iş" anlamına gelen bir nesnedir; ilerleyen bölümlerde ayrıntılı anlatılacak.

## JavaScript ile stili değiştirmenin yolları

JavaScript'in bir öğenin stiline dokunmasının birkaç yolu vardır. Önce hepsine kuşbakışı bakalım:

| Yol | Ne yapar? | Ne zaman kullanılır? |
| --- | --- | --- |
| `element.style` | Öğenin kendi üzerine stil yazar | Değer o an hesaplanıyorsa (fare konumu gibi) |
| `classList` | Öğeye sınıf ekler ya da siler | Çoğu durumda: önerilen yol |
| `getComputedStyle()` | Öğenin gerçekte hangi stille çizildiğini okur | Okumak için; yazamaz |
| CSS değişkenleri | Birçok kuralın ortak kullandığı bir değeri değiştirir | Tema rengi, fare konumu gibi paylaşılan değerler |
| CSS Typed OM | Değerleri metin yerine sayı ve birim olarak okur, yazar | İleri düzey; desteği sınırlı |

### 1. `element.style`: satır içi stil

Her öğenin bir `style` özelliği vardır. Bu özellik, öğenin HTML'deki `style="..."` niteliğini temsil eder. Buraya yazılan stile **satır içi stil** (**inline style**) denir.

CSS özellik adları JavaScript'te **camelCase** yazılır: `background-color` yerine `backgroundColor`. Nedeni basittir: JavaScript'te `-` işareti çıkarma operatörüdür. `kutu.style.background-color` yazsaydınız JavaScript bunu "`kutu.style.background` eksi `color`" diye okurdu. Tireli adı olduğu gibi kullanmak isterseniz `setProperty` metodunu kullanırsınız.

```js
const kutu = document.querySelector('.kutu')

kutu.style.backgroundColor = 'lavender'             // CSS'teki background-color
kutu.style.setProperty('border-radius', '8px')      // tireli adla yazma
kutu.style.setProperty('color', 'red', 'important') // !important ile yazma
kutu.style.removeProperty('color')                  // bir özelliği silme

// cssText, satır içi stilin TAMAMINI değiştirir:
// yukarıda yazılan arka plan ve köşe yuvarlaklığı da silinir.
kutu.style.cssText = 'padding: 16px; margin: 0;'

console.log(kutu.style.padding)  // → '16px'
console.log(kutu.style.fontSize) // → ''  (satır içinde yazılmadığı için boş)
```

Son satır, `style` özelliğinin en çok şaşırtan yanını gösterir.

::: warning `style` yalnızca satır içi stili bilir
CSS dosyanızda `.kutu { font-size: 20px; }` yazsa bile `kutu.style.fontSize` boş metin döndürür. `style`, yalnızca öğenin üzerine yazılmış değeri bilir. Öğenin gerçekte hangi değerle çizildiğini öğrenmek için `getComputedStyle()` kullanılır (aşağıda).

Bir sakıncası daha vardır: Satır içi stil, özgüllük açısından neredeyse her kuralı yener. JavaScript'le satır içine yazdığınız bir rengi, stil dosyasındaki karanlık mod kuralı artık değiştiremez.
:::

### 2. `classList`: önerilen yol

En temiz yol, olası her görünümü CSS'te bir sınıf olarak tanımlamak ve JavaScript'ten yalnızca sınıfı açıp kapamaktır. Bir açılır menü örneğiyle görelim. Önce CSS:

```css
/* Kapalı menü: görünmez, biraz yukarıda ve tıklamaları yakalamaz */
.menu {
  opacity: 0;
  transform: translateY(-8px);
  pointer-events: none;
  transition: opacity 150ms ease-out, transform 150ms ease-out;
}

/* "acik" sınıfını da taşıyan menü: görünür, yerinde ve tıklanabilir */
.menu.acik {
  opacity: 1;
  transform: none;
  pointer-events: auto;
}
```

`opacity` saydamlıktır (0 görünmez, 1 tam görünür). `transform: translateY(-8px)` menüyü 8 piksel yukarı kaydırır. `pointer-events: none` görünmeyen menünün altındaki öğelere gelen tıklamaları çalmasını önler. `transition` satırı ise bu iki değerin değişiminin 150 milisaniyede yumuşakça olmasını sağlar. Yani menü aniden belirmez, kayarak açılır.

Şimdi JavaScript:

```js
const menu = document.querySelector('.menu')
const menuBtn = document.querySelector('#menu-btn')

menuBtn.addEventListener('click', () => {
  const acik = menu.classList.toggle('acik') // sınıf yoksa ekle, varsa sil
  menuBtn.setAttribute('aria-expanded', String(acik)) // ekran okuyuculara durumu bildir
})
```

Düğmeye her tıklandığında şu olur:

1. Tarayıcı, `addEventListener`'a verdiğimiz fonksiyonu çağırır. Böyle, sizin değil de başka bir kodun (burada tarayıcının) uygun anda çağırdığı fonksiyona **geri çağırma fonksiyonu** (**callback**) denir. `() => { ... }` yazımı ise kısa bir fonksiyon tanımıdır; buna **ok fonksiyonu** (**arrow function**) denir.
2. `classList.toggle('acik')` menüde `acik` sınıfı yoksa ekler, varsa siler. Sonunda sınıf öğede kaldıysa `true`, kalmadıysa `false` döndürür.
3. Sınıf eklenince menü artık `.menu.acik` kuralına da uyar ve CSS geçişi başlar. JavaScript hiçbir renk ya da konum yazmadı; yalnızca durumu değiştirdi.
4. Son satır, düğmenin `aria-expanded` niteliğini `"true"` ya da `"false"` yapar. Ekran okuyucu kullanan görme engelli bir kullanıcı, menünün açıldığını bu nitelikten öğrenir.

Durumu bir sınıf yerine bir nitelikle de taşıyabilirsiniz. Aşağıdaki satır, sayfanın kök öğesine (`<html>`) `data-tema="koyu"` niteliğini ekler:

```js
document.documentElement.dataset.tema = 'koyu' // sonuç: <html data-tema="koyu">
```

CSS bu niteliği köşeli parantezli **nitelik seçicisiyle** yakalar:

```css
[data-tema='koyu'] {
  color-scheme: dark; /* tarayıcıya form öğelerini ve kaydırma çubuklarını da koyu çizmesini söyler */
  --zemin: #151517;   /* -- ile başlayan adlar CSS değişkenleridir (birazdan anlatılacak) */
  --yazi: #ececea;
}
```

### 3. `getComputedStyle`: öğe gerçekte nasıl çiziliyor?

`getComputedStyle(oge)`, bütün CSS kuralları, kalıtım ve satır içi stil hesaba katıldıktan sonra öğeye uygulanan **son değerleri** verir. Bu değerlere **çözümlenmiş değer** (**resolved value**) denir. Bu fonksiyon yalnızca okumak içindir. Değerler tarayıcının kullandığı mutlak birimlere çevrilmiş olarak gelir:

```js
const stil = getComputedStyle(document.querySelector('h1'))

stil.fontSize   // → '32px'  (CSS'te 2rem yazılmış olsa bile; kök yazı boyutu 16px ise)
stil.color      // → 'rgb(28, 28, 30)'  (CSS'te #1c1c1e yazılmış olsa bile)
stil.display    // → 'block'
stil.getPropertyValue('margin-top') // → '0px'  (tireli adla okuma)
```

İkinci bir argümanla **sözde öğeleri** (**pseudo-elements**) de okuyabilirsiniz. Sözde öğe, HTML'de bulunmayan ama CSS'in `::before` ya da `::after` ile öğenin başına veya sonuna eklediği içeriktir:

```js
const oge = document.querySelector('.link')
getComputedStyle(oge, '::before').content // → '"→"'  (CSS'te content: "→" yazılıysa)
```

`getComputedStyle` ile bir değer okumak ücretsiz değildir. Tarayıcı, doğru cevabı verebilmek için bekleyen stil hesaplarını o anda yapmak zorunda kalabilir. Bir öğenin piksel cinsinden genişliği gibi bazı değerler için sayfanın yerleşimini bile yeniden hesaplar. Bunun neden önemli olduğunu aşağıda, [layout thrashing](#layout-thrashing-zorunlu-senkron-layout) başlığında göreceksiniz.

### 4. CSS özel özellikleri (CSS değişkenleri)

**CSS özel özellikleri** (**custom properties**), günlük dilde CSS değişkenleri, bir değeri bir kez tanımlayıp birçok yerde kullanmanızı sağlar. Adları `--` ile başlar, `var()` ile kullanılır ve kalıtımla alt öğelere geçer. `:root` seçicisi sayfanın kök öğesini seçer; orada tanımlanan değişken bütün sayfada geçerli olur:

```css
:root {
  --vurgu: #7a5c25;  /* sitenin vurgu rengi */
  --isik-x: 50%;     /* kartın üzerindeki ışık lekesinin konumu */
  --isik-y: 50%;
}

.kart {
  border-color: var(--vurgu);
  background: radial-gradient(circle at var(--isik-x) var(--isik-y), #fff8, transparent 40%);
}
```

JavaScript açısından güzelliği şudur: Tek bir değişkenin değerini değiştirdiğinizde, onu kullanan bütün kurallar bir anda güncellenir.

```js
const kok = document.documentElement // <html> öğesi, yani :root

kok.style.setProperty('--vurgu', '#2f5d8a') // bütün kartların kenar rengi değişir

// Fare kartın üzerinde gezindikçe ışık lekesini farenin altına taşı
const kart = document.querySelector('.kart')
kart.addEventListener('pointermove', (e) => {
  const kutu = kart.getBoundingClientRect() // kartın ekrandaki konumu ve boyutu
  kart.style.setProperty('--isik-x', `${e.clientX - kutu.left}px`)
  kart.style.setProperty('--isik-y', `${e.clientY - kutu.top}px`)
})

// Bir değişkenin o anki değerini okuma
getComputedStyle(kok).getPropertyValue('--vurgu').trim() // → '#2f5d8a'
```

Fare hareket ettikçe tarayıcı `pointermove` olayını üretir ve olay nesnesi `e` farenin ekrandaki konumunu (`e.clientX`, `e.clientY`) taşır. Bu değerden kartın sol ve üst kenarının konumunu çıkarınca farenin kartın *içindeki* konumu bulunur. Ters tırnak içindeki `${...}` kalıbı, hesaplanan sayıyı metnin içine yerleştirir; bu yazıma **şablon değişmezi** (**template literal**) denir. JavaScript yalnızca iki sayıyı CSS'e iletir; ışığın nasıl çizileceğine yine CSS karar verir. Son satırdaki `.trim()`, değerin başında kalabilecek boşlukları temizler.

#### Tipi bildirilen değişkenler animasyonlu geçiş yapabilir

Tarayıcı, sıradan bir CSS değişkeninin değerini yalnızca bir metin olarak görür. `--aci` değişkeni `0deg`'den `90deg`'ye değiştiğinde aradaki `45deg` gibi değerleri hesaplayamaz, çünkü elinde iki metin vardır, iki açı değil. Bu yüzden değer yumuşak bir geçiş yapmaz, bir anda değişir.

Çözüm, değişkenin tipini tarayıcıya bildirmektir. Bunu CSS'te `@property` kuralıyla ya da JavaScript'te `CSS.registerProperty()` ile yaparsınız:

```js
CSS.registerProperty({
  name: '--aci',        // değişkenin adı
  syntax: '<angle>',    // tipi: bir açı (başka örnekler: '<color>', '<length>', '<number>')
  inherits: false,      // alt öğelere kalıtımla geçmesin
  initialValue: '0deg'  // başlangıç değeri
})
```

Artık `--aci` kullanan bir `transition` ya da animasyon, açıyı adım adım değiştirebilir.

### 5. CSS Typed OM

Şimdiye kadarki bütün yollarda stil değerleri metin olarak gidip geldi: `'200px'`, `'0.5'`. Sayıyla hesap yapmak için metni parçalamanız, sonra yeniden birim eklemeniz gerekiyordu. **CSS Typed OM** (tipli nesne modeli), değerleri sayı ve birimden oluşan nesneler olarak okumanızı ve yazmanızı sağlar:

```js
const oge = document.querySelector('.kutu')

oge.attributeStyleMap.set('width', CSS.px(200)) // "200px" metni yerine 200 piksel nesnesi
oge.attributeStyleMap.set('opacity', 0.5)

const genislik = oge.computedStyleMap().get('width') // CSSUnitValue nesnesi
genislik.value // → 200   (bir sayı, metin değil)
genislik.unit  // → 'px'
```

::: warning Typed OM desteği
CSS Typed OM, Chromium tabanlı tarayıcılarda (Chrome, Edge) uzun süredir vardır; Safari ve Firefox desteği daha sınırlıdır. Kullanmadan önce MDN'deki uyumluluk tablosuna bakın ve gerekirse `style.setProperty` ile çalışan bir yedek yol yazın.
:::

## Geçişler, animasyonlar ve Web Animations API

### CSS geçişleri ve animasyonları

CSS'te hareketin iki yolu vardır:

- **Geçiş** (**transition**): Bir özelliğin değeri değiştiğinde eski değerden yenisine bir anda atlamak yerine belirli bir sürede yumuşakça geçilmesidir. Yukarıdaki menü örneği bir geçişti.
- **Anahtar kare animasyonu** (**keyframe animation**): `@keyframes` ile adım adım tanımlanan, istenirse tekrar eden bir animasyondur. Örneğin dönen bir yükleniyor simgesi.

JavaScript ikisini de çoğu zaman yalnızca bir sınıf ekleyerek başlatır. Hareketin ne zaman başladığını ve bittiğini ise olaylarla öğrenebilirsiniz:

| Olay | Ne zaman tetiklenir? |
| --- | --- |
| `transitionrun` | Geçiş oluşturulduğunda (varsa gecikme süresi başlamadan) |
| `transitionstart` | Geçiş gerçekten başladığında |
| `transitionend` | Geçiş bittiğinde |
| `transitioncancel` | Geçiş yarıda kesildiğinde |
| `animationstart`, `animationiteration`, `animationend`, `animationcancel` | `@keyframes` animasyonu başladığında, her tekrarda, bittiğinde ve kesildiğinde |

Aşağıdaki örnekte bir bildirim kutusu önce saydamlaşarak kaybolur, geçiş bitince de sayfadan tamamen silinir. CSS'te `.gizleniyor` sınıfının `opacity: 0` ve bir `opacity` geçişi tanımladığını varsayıyoruz:

```js
const bildirim = document.querySelector('.bildirim')

bildirim.classList.add('gizleniyor') // geçiş başlar: kutu yavaşça saydamlaşır

// Geçiş bitince kutuyu DOM'dan sil.
// { once: true }: dinleyici bir kez çalıştıktan sonra kendini kaldırır.
bildirim.addEventListener('transitionend', () => bildirim.remove(), { once: true })
```

::: warning `transitionend` her zaman gelmeyebilir
Geçiş hiç başlamazsa `transitionend` olayı da gelmez ve yukarıdaki kutu sayfada kalır. Bu birkaç durumda olur: Değer zaten aynıysa, öğe aynı anda `display: none` olduysa ya da siteniz hareket azaltma tercihi olan kullanıcılar için geçiş süresini sıfıra indiriyorsa. Bir işin mutlaka yapılması gerekiyorsa yedek olarak bir zaman aşımı kurun ya da aşağıdaki Web Animations API'nin `finished` özelliğini kullanın.
:::

### Web Animations API

**Web Animations API** (WAAPI), CSS animasyonlarını çalıştıran aynı motoru doğrudan JavaScript'ten kullanmanızı sağlar. `element.animate()` iki şey alır: anahtar karelerin listesi ve ayarlar. Sonuç olarak animasyonu denetleyebileceğiniz bir `Animation` nesnesi döndürür:

```js
const top = document.querySelector('.top')

const anim = top.animate(
  // Anahtar kareler: soldan başla, 300 piksel sağa git
  [
    { transform: 'translateX(0)' },
    { transform: 'translateX(300px)' }
  ],
  // Ayarlar
  {
    duration: 600,          // 600 milisaniye sürsün
    easing: 'ease-in-out',  // yavaş başlayıp yavaş bitsin
    iterations: 2,          // iki kez oynasın
    direction: 'alternate', // ikinci turda geri dönsün
    fill: 'forwards'        // bitince son karede kalsın
  }
)

anim.finished.then(() => console.log('Bitti')) // animasyon bitince çalışır
```

`anim.finished` bir Promise'tir. `.then()` içine verilen fonksiyon, animasyon bittiğinde çalışır. `transitionend` olayından farkı, animasyon iptal edilse bile size haber vermesidir (o durumda Promise reddedilir).

Elinizdeki `anim` nesnesiyle animasyonu istediğiniz an denetleyebilirsiniz:

```js
anim.pause()          // duraklat
anim.play()           // kaldığı yerden sürdür
anim.reverse()        // tersine oynat
anim.playbackRate = 2 // iki kat hızlı oynat

document.getAnimations() // sayfada o an çalışan bütün CSS ve WAAPI animasyonları
```

### `requestAnimationFrame`

Ekranınız saniyede belirli sayıda kez yenilenir: çoğu ekranda 60, bazılarında 120 kez. Her yenilemede ekrana çizilen görüntüye **kare** (**frame**) denir. Bir animasyonu JavaScript ile kare kare kendiniz yapmanız gerekiyorsa `setTimeout` ya da `setInterval` kullanmayın. Bu zamanlayıcılar ekranın yenilenme anlarından habersizdir; bazı kareler atlanır, hareket titrek görünür.

Bunun yerine `requestAnimationFrame` (kısaca rAF) kullanın. Tarayıcı, verdiğiniz fonksiyonu **bir sonraki kare çizilmeden hemen önce** çağırır. Böylece kodunuz ekranın yenilenme hızına kendiliğinden uyar. Sekme arka plandayken tarayıcılar bu çağrıları durdurur ya da çok seyrekleştirir; görünmeyen bir animasyon için boşuna işlemci harcanmaz.

Aşağıdaki kod bir topu saniyede 500 piksel hızla sağa kaydırır ve 300 pikselde durdurur:

```js
const top = document.querySelector('.top')
let baslangic // animasyonun başladığı an; henüz bilinmiyor (undefined)

function adim(zaman) {        // tarayıcı, o karenin zamanını milisaniye olarak verir
  baslangic ??= zaman         // ilk karede başlangıç anını kaydet
  const gecen = zaman - baslangic        // başlangıçtan bu yana geçen süre (ms)
  const x = Math.min(gecen / 2, 300)     // her ms'de 0,5 piksel; en fazla 300 piksel
  top.style.transform = `translateX(${x}px)`
  if (x < 300) requestAnimationFrame(adim) // bitmediyse bir sonraki kare için yine çağır
}

requestAnimationFrame(adim) // ilk kareyi iste
```

Kodu adım adım izleyelim:

1. Son satır, tarayıcıdan "bir sonraki kareden önce `adim` fonksiyonunu çağır" diye ister.
2. Tarayıcı `adim`'i çağırırken ona o karenin zaman damgasını verir. `baslangic ??= zaman` satırı, `baslangic` henüz boşsa (`undefined`) ona bu zamanı atar. Sonraki karelerde `baslangic` dolu olduğu için bu satır bir şey yapmaz.
3. Geçen süre ikiye bölünerek konum bulunur. 600 milisaniye sonra konum 300 piksele ulaşır. `Math.min` konumun 300'ü aşmasını engeller.
4. Top 300 piksele varmadıysa `adim` bir sonraki kare için yeniden istenir. Bu döngü her karede bir kez çalışır ve top yerine varınca kendiliğinden durur.

Hızın kare sayısına değil geçen *süreye* göre hesaplandığına dikkat edin. 60 Hz bir ekranda da 120 Hz bir ekranda da top 600 milisaniyede yerine varır.

## Medya sorguları ve kullanıcı tercihleri

**Medya sorgusu** (**media query**), CSS'te bir koşula bağlı stil yazmanızı sağlar: "Ekran 640 pikselden darsa menüyü gizle" gibi. `window.matchMedia()` aynı koşulu JavaScript'te sorar ve koşulun sonucu değiştiğinde size haber verir:

```js
const mobil = matchMedia('(max-width: 640px)') // koşul: pencere en fazla 640px genişlikte mi?
console.log(mobil.matches) // → true ya da false: şu anki durum

// Kullanıcı pencereyi daraltıp genişlettikçe koşulun sonucu değişebilir
mobil.addEventListener('change', (e) => {
  console.log(e.matches ? 'Mobil düzen' : 'Masaüstü düzen')
})
```

Medya sorguları yalnızca ekran boyutunu değil, kullanıcının işletim sisteminde seçtiği tercihleri de sorabilir:

```js
const koyuTema = matchMedia('(prefers-color-scheme: dark)').matches     // koyu tema seçili mi?
const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches // hareket azaltma açık mı?

const oge = document.querySelector('.kart')
if (!azHareket) {
  oge.animate([{ opacity: 0 }, { opacity: 1 }], 300) // yalnızca tercih kapalıysa canlandır
}
```

`prefers-reduced-motion: reduce`, hareketli görüntülerden baş dönmesi ya da mide bulantısı yaşayan kullanıcıların işletim sisteminde açtığı bir ayardır. CSS animasyonlarında olduğu gibi JavaScript animasyonlarında da bu tercihe uyun.

Hangi aracı seçeceğiniz basit bir kurala bağlıdır: Yalnızca görünüm değişecekse medya sorgusunu doğrudan CSS'te yazın. `matchMedia`'yı davranış değişecekse kullanın; örneğin mobilde farklı bir bileşen yükleyecekseniz.

## Render hattı

JavaScript ile bir stili değiştirdiğinizde ekran hemen değişmez. Tarayıcı, ekrana yeni bir kare çizmek için beş aşamalı bir iş hattı çalıştırır. Hangi CSS özelliğini değiştirdiğiniz, bu hattın hangi aşamadan itibaren yeniden çalışacağını belirler. Bu da doğrudan sayfanızın ne kadar akıcı olacağını belirler.

<RenderPipelineDiagram />

1. **JavaScript**: Olay dinleyicileri, zamanlayıcılar ve `requestAnimationFrame` fonksiyonları çalışır; DOM'u ya da stilleri değiştirir.
2. **Style** (**stil hesaplama**, **style recalculation**): Tarayıcı hangi CSS kuralının hangi öğeye uyduğunu bulur ve her öğenin son stilini çıkarır.
3. **Layout** (**yerleşim**; Firefox'taki adıyla **reflow**): Her öğenin boyutu ve sayfadaki konumu, yani geometrisi hesaplanır. Bir öğenin genişliği değişince içindeki öğeler, yanındakiler, hatta bütün sayfa etkilenebilir.
4. **Paint** (**boyama**): Metinler, renkler, kenarlıklar, gölgeler ve görseller piksellere dökülecek çizim komutlarına çevrilir. Sayfa gerekiyorsa birden çok **katmana** (**layer**) ayrılır; tıpkı üst üste konmuş saydam asetatlar gibi.
5. **Composite** (**birleştirme**): Katmanlar doğru sırayla üst üste konup ekrana verilir.

Bu aşamaların çoğu **ana iş parçacığında** (**main thread**) çalışır. **İş parçacığı** (**thread**), bir programın içinde işleri sırayla yürüten bir çalışma hattıdır. Tarayıcıda sayfanızın JavaScript'i, stil hesabı ve yerleşim aynı hatta, sırayla yapılır. Biri uzun sürerse ötekiler bekler. Son aşama olan birleştirme ise ayrı bir **birleştirici iş parçacığında** (**compositor thread**) ve çoğu zaman ekran kartında (GPU) yapılır.

Değiştirdiğiniz özelliğe göre hattın ne kadarının yeniden çalıştığı şöyledir:

| Değişiklik türü | Örnek özellikler | Yeniden çalışan aşamalar | Maliyet |
| --- | --- | --- | --- |
| Geometri | `width`, `height`, `padding`, `margin`, `top`, `left`, `font-size`, `display`, `border-width` | Style → Layout → Paint → Composite | En yüksek |
| Yalnızca görünüm | `color`, `background-color`, `box-shadow`, `outline`, `visibility` | Style → Paint → Composite | Orta |
| Yalnızca birleştirme | `transform`, `opacity` (çoğu durumda `filter`) | Style → Composite | En düşük |

Bu tablonun arkasındaki iki kavram, performans konuşmalarında sık geçer:

- **Reflow** (**yeniden yerleşim**): Geometrinin yeniden hesaplanması. Pahalıdır, çünkü bir öğedeki değişiklik zincirleme olarak başka öğeleri de etkileyebilir.
- **Repaint** (**yeniden boyama**): Geometri aynı kalırken yalnızca piksellerin yeniden çizilmesi. Reflow'dan ucuzdur.

Şimdi bir hesap yapalım: 60 Hz bir ekran saniyede 60 kare gösterir, yani tarayıcının bir kare için yaklaşık 1000 / 60 = **16,7 milisaniyesi** vardır. Tarayıcı bu sürenin bir kısmını kendi işlerine ayırır. JavaScript ve render işleri kalan süreyi aşarsa o kare zamanında hazır olmaz, ekran bir öncekini göstermeye devam eder. Kullanıcı bunu takılma olarak hisseder; bu duruma **jank** denir.

::: tip Akılda tutun: animasyonlarda `transform` ve `opacity` kullanın
Bir öğeyi kaydırmak için `left` yerine `transform: translateX()`, gizlemek için `display` ya da `visibility` yerine `opacity` animasyonu kullanın. Bu iki özellik Layout ve Paint aşamalarını atlar. Birleştirici iş parçacığında çalışabildikleri için ana iş parçacığı meşgulken bile akıcı kalabilirler.
:::

## Layout thrashing: zorunlu senkron layout

Tarayıcı normalde akıllı davranır. JavaScript art arda on stil değiştirse bile tarayıcı Layout'u hemen yapmaz; değişiklikleri biriktirir ve kare çizilmeden hemen önce **bir kez** hesaplar.

Ama JavaScript, bir stil yazdıktan sonra bir geometri bilgisi **okursa** (örneğin bir öğenin genişliğini) tarayıcının bekleme şansı kalmaz. Doğru cevabı verebilmek için Layout'u o anda yapmak zorundadır; aksi halde size eski, artık yanlış olan bir değer söylemiş olur. Buna **zorunlu senkron layout** (**forced synchronous layout**) denir.

Bunu bir odayı yeniden düzenlemeye benzetebilirsiniz. Bütün mobilyaları yerleştirip odayı en sonda bir kez ölçmek ucuzdur. Her mobilyayı taşıdıktan sonra "şimdi oda nasıl görünüyor?" diye sorup odayı baştan ölçmek ise çok yorucudur. Bir döngünün içinde yazma ve okuma art arda gelirse Layout her adımda baştan yapılır. Bu duruma **layout thrashing** (**layout çalkalanması**) denir.

Tarayıcıyı Layout yapmaya zorlayan okumalara bazı örnekler: `offsetWidth`, `offsetHeight`, `offsetTop`, `offsetLeft`, `clientWidth`, `clientHeight`, `scrollTop`, `scrollHeight`, `getBoundingClientRect()`, `getClientRects()`, `innerText`, `getComputedStyle()` ile okunan geometriye bağlı değerler. `scrollIntoView()` ve `focus()` gibi bazı metotlar da Layout'u tetikleyebilir.

Aşağıdaki üç örnekte de amaç aynıdır: Her `.kutu` öğesinin genişliğini, kendisini içeren öğenin (ebeveyninin) genişliğinin yarısı yapmak.

::: code-group

```js [Kötü: her adımda layout]
const kutular = document.querySelectorAll('.kutu')

for (const kutu of kutular) {
  const genislik = kutu.parentElement.offsetWidth // OKU: tarayıcı Layout yapmak zorunda
  kutu.style.width = `${genislik / 2}px`          // YAZ: az önceki Layout artık geçersiz
}
// Döngünün her turu bir öncekinin yazdığını okur: 100 kutu = 100 kez Layout.
```

```js [İyi: önce oku, sonra yaz]
// querySelectorAll'un listesini [...] ile gerçek bir diziye çevir (map kullanabilmek için)
const kutular = [...document.querySelectorAll('.kutu')]

// 1. Önce bütün okumalar: tek bir Layout yeterli
const genislikler = kutular.map((kutu) => kutu.parentElement.offsetWidth)

// 2. Sonra bütün yazmalar: arada okuma olmadığı için Layout zorlanmaz
kutular.forEach((kutu, i) => {
  kutu.style.width = `${genislikler[i] / 2}px`
})
```

```js [İyi: yazmayı bir sonraki kareye ertele]
const kutu = document.querySelector('.kutu')
const genislik = kutu.parentElement.offsetWidth // okuma şimdi

requestAnimationFrame(() => {
  kutu.style.width = `${genislik / 2}px`        // yazma, bir sonraki kare başlarken
})
```

:::

İlk örnekte her turda önce okuma, sonra yazma yapılır. Bir sonraki turun okuması, bir önceki turun yazdığı değişikliği hesaba katmak zorunda olduğu için Layout yeniden çalışır. İkinci örnekte okumalar ve yazmalar ayrı gruplara toplanmıştır: Okumalar sırasında henüz hiçbir şey değişmediği için tarayıcı Layout'u bir kez yapar. Yazmalar biriktirilir ve kare çizilmeden önce yine bir kez hesaplanır. Üçüncü örnek, birbirinden habersiz kod parçaları aynı sayfada çalışırken işe yarar: Herkes okumasını hemen yapar, yazmasını `requestAnimationFrame` ile bir sonraki kareye bırakır.

::: warning Akılda tutun: okumaları bir araya, yazmaları bir araya toplayın
Aynı döngüde stil yazıp geometri okumak, yüzlerce öğede saniyelerce süren donmalara yol açabilir. Chrome DevTools'un **Performance** panelinde bir kayıt aldığınızda bu hata, mor renkli "Layout" bloklarının yanında "Forced reflow" uyarısı olarak görünür.
:::

## Performans için diğer araçlar

- **`will-change`**: Tarayıcıya bir özelliğin yakında değişeceğini önceden bildirir (`will-change: transform`). Tarayıcı öğeyi önceden kendi katmanına alır ve animasyon başladığında hazırlık yapmak zorunda kalmaz. Her katman bellek harcadığı için bunu yalnızca gerçekten hareket edecek öğelerde ve kısa süreliğine kullanın.
- **`contain`**: Bir öğenin içindeki değişikliklerin dışarıyı etkilemeyeceğini tarayıcıya söyler (`contain: layout paint`). Tarayıcı, öğenin içinde bir şey değiştiğinde yalnızca o öğeyi yeniden hesaplar, bütün sayfayı değil.
- **`content-visibility: auto`**: Ekranın dışında kalan bölümlerin Layout ve Paint işini, o bölümler görünür olana kadar erteler. Uzun sayfaların ilk açılışını belirgin biçimde hızlandırabilir.
- **Toplu değişiklik**: Bir öğeye on stili tek tek yazmak yerine o on stili içeren tek bir sınıf ekleyin.
- **DevTools**: Chrome'un Performance panelinde "Recalculate Style", "Layout", "Paint" ve "Composite Layers" olayları, hattın hangi aşamasının ne kadar sürdüğünü gösterir. Rendering sekmesindeki **Paint flashing** seçeneği, yeniden boyanan alanları ekranda yeşil renkle işaretler.

## CSS'i JavaScript dünyasında yazmak

Günümüzde büyük arayüzlerin çoğu **bileşenlerden** (**component**) kurulur. Bileşen, kendi HTML'i, stili ve davranışı olan, yeniden kullanılabilir bir arayüz parçasıdır: bir düğme, bir kart, bir menü. React, Vue ve Svelte gibi **çatılar** (**framework**) bu yaklaşımı kolaylaştırır.

Bileşenlerle çalışırken CSS'in bir özelliği sorun çıkarır: CSS'teki sınıf adları **küreseldir**. Kart bileşeninde yazdığınız `.baslik` kuralı, menü bileşenindeki `.baslik` öğelerini de etkiler. Büyük bir projede bu çakışmalar kaçınılmazdır. Aşağıdaki yaklaşımlar, bu soruna farklı yollardan çözüm arar.

### CSS-in-JS

**CSS-in-JS**, stilleri doğrudan JavaScript dosyalarının içine yazma yaklaşımıdır. Stil, bileşenle aynı dosyada durur ve JavaScript değerlerini doğrudan kullanabilir. Bilinen kütüphaneler **styled-components** ve **Emotion**'dır:

```js
import styled from 'styled-components'

// Dugme: stilleri kendisine bağlı bir <button> bileşeni
const Dugme = styled.button`
  padding: 8px 16px;
  background: ${(props) => (props.$birincil ? '#1c1c1e' : '#f0ede6')};
  color: ${(props) => (props.$birincil ? '#fff' : '#1c1c1e')};
`
```

Ters tırnaklar arasındaki bölüm düz CSS'tir. Tek fark, `${...}` içindeki fonksiyonlardır. Bileşen kullanılırken ona verilen ayarlara **props** denir. Buradaki fonksiyonlar `$birincil` ayarı verilmişse koyu, verilmemişse açık renk seçer. Kütüphane, her farklı renk birleşimi için benzersiz bir sınıf adı üretir; böylece çakışma olmaz.

Bu kütüphanelerin çoğu stili **çalışma anında**, yani kullanıcının tarayıcısında üretip sayfaya ekler. Bunun bedeli ek JavaScript, ek işlem süresi ve sunucuda sayfa üretimiyle (SSR) uyum sorunlarıdır. Bu yüzden son yıllarda stili **derleme sırasında** düz bir CSS dosyasına çeviren "sıfır çalışma zamanı" (**zero-runtime**) çözümlere yönelim vardır: vanilla-extract, Linaria ve Panda CSS gibi.

### CSS Modules

**CSS Modules**, düz CSS dosyaları yazmaya devam etmenizi sağlar. Projeyi derleyen araç (Vite, webpack gibi), dosyadaki her sınıf adını benzersiz bir adla değiştirir. Böylece her sınıf yalnızca kendi bileşeninde geçerli olur; buna **yerel kapsam** (**local scope**) denir.

```css
/* Kart.module.css */
.baslik {
  font-weight: 600;
}
```

```js
import stiller from './Kart.module.css' // derleme aracı, sınıf adlarını içeren bir nesne verir

const h3 = document.createElement('h3')
h3.className = stiller.baslik // → 'Kart_baslik_x7f2a' gibi benzersiz bir ad
```

Menü bileşeninin kendi `.baslik` sınıfı da başka bir benzersiz ada dönüşeceği için ikisi çakışmaz.

### Utility-first CSS

**Tailwind CSS** gibi utility-first (önce yardımcı sınıflar) çatılarda her sınıf yalnızca tek bir iş yapar: `p-4` iç boşluk verir, `text-sm` yazıyı küçültür, `bg-gray-100` arka planı açık gri yapar. Bir öğenin görünümünü, bu küçük sınıfları HTML'de yan yana yazarak kurarsınız:

```html
<button class="px-4 py-2 text-sm bg-gray-100 rounded">Kaydet</button>
```

Derleme aracı dosyalarınızı tarar ve yalnızca kullandığınız sınıfları içeren bir CSS dosyası üretir. Tarayıcıda ek JavaScript çalışmaz.

### Shadow DOM ile stil yalıtımı

Yukarıda Web Components'ten söz etmiştik. Bir bileşenin **Shadow DOM**'u, içindeki stilleri sayfanın geri kalanından, sayfadaki stilleri de bileşenin içinden yalıtır. Derleme aracı gerektirmeyen, tarayıcının kendi yalıtım yöntemidir.

## JavaScript'e gerek kalmadan CSS'in yapabildikleri

Bir zamanlar yalnızca JavaScript ile yapılabilen birçok iş, artık doğrudan HTML ve CSS ile yapılabiliyor:

| İhtiyaç | Eskiden | Bugün |
| --- | --- | --- |
| İçindeki öğeye göre ebeveyni biçimlendirmek | JavaScript ile sınıf ekleme | `:has()` seçicisi: `.kart:has(img)` "içinde görsel olan kart" demektir |
| Bileşenin kendi genişliğine göre düzen | `ResizeObserver` ile genişliği izleyen kod | Kapsayıcı sorguları (**container queries**): `@container (width > 400px)` |
| Kaydırmaya bağlı animasyon | `scroll` olayı ve hesaplama | Kaydırma güdümlü animasyonlar (**scroll-driven animations**): `animation-timeline: scroll()` ya da `view()` |
| Açılır pencere, menü, ipucu | Gösterme, gizleme ve dışarı tıklamayı yakalama kodu | `popover` niteliği; konumlandırma için CSS Anchor Positioning |
| Akordeon | Tıklamayla sınıf değiştirme | `<details>` ve `<summary>`; aynı `name` niteliğiyle "aynı anda yalnızca biri açık" grubu |
| Sayfa geçiş animasyonu | Çatıya özel kütüphaneler | View Transitions: aynı sayfada `document.startViewTransition()`, sayfalar arasında CSS'te `@view-transition` |
| Klavye odağını göstermek | Fare ile klavyeyi ayırt eden kod | `:focus-visible` |
| Kaydırırken öğeye oturma | Kaydırma kütüphaneleri | `scroll-snap-type`, `scroll-snap-align` |
| `display: none` halinden çıkarken giriş animasyonu | Çift `requestAnimationFrame` hileleri | `@starting-style` ve `transition-behavior: allow-discrete` |
| İç içe kurallar | Sass gibi ön işlemciler | CSS'in kendi iç içe yazımı (**CSS nesting**) |

İki örneğe bakalım. İkisinde de tek satır JavaScript yoktur:

```html
<!-- Açılır pencere: düğme, id'si "bilgi" olan pencereyi açıp kapar -->
<button popovertarget="bilgi">Bilgi</button>
<div id="bilgi" popover>
  Esc tuşu ya da pencerenin dışına tıklamak pencereyi kapatır; odağı tarayıcı yönetir.
</div>

<!-- Akordeon: aynı name değerini taşıyan details öğelerinden aynı anda yalnızca biri açık kalır -->
<details name="sss"><summary>Soru 1</summary>Cevap 1</details>
<details name="sss"><summary>Soru 2</summary>Cevap 2</details>
```

İlk örnekte `popovertarget` niteliği, düğmeye tıklanınca hangi pencerenin açılacağını söyler. Pencereyi kapatma, klavye desteği ve odak yönetimi tarayıcıdan hazır gelir. İkinci örnekte `<summary>` her zaman görünen başlıktır; ona tıklanınca `<details>` içindeki metin açılır. Aynı `name` değeri, bir soruyu açınca öbürünün kapanmasını sağlar.

::: tip En az güç ilkesi
**En az güç ilkesi** (**rule of least power**), Tim Berners-Lee'nin ortaya koyduğu ve W3C Teknik Mimari Grubu'nun (TAG) 2006'da bir bulgu belgesi olarak yayımladığı bir ilkedir: Bir işi yapabilen en az güçlü dili seçin. HTML ile yapılabiliyorsa HTML'i, CSS ile yapılabiliyorsa CSS'i tercih edin; JavaScript'i en sona bırakın.

Neden? Daha az güçlü diller tarayıcı tarafından daha iyi optimize edilir, klavye ve ekran okuyucu desteği gibi erişilebilirlik davranışlarını hazır getirir ve JavaScript yüklenemediğinde bile çalışır.
:::

::: warning Yeni CSS özelliklerinin desteği
Tablodaki özelliklerin bazıları (kaydırma güdümlü animasyonlar, Anchor Positioning, sayfalar arası View Transitions gibi) bütün tarayıcılara aynı anda gelmedi. Kullanmadan önce MDN'deki **Baseline** etiketine bakın. Baseline kavramı [JavaScript sürümleri](./versions) sayfasında anlatılır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Basamaklı stil sayfaları | Cascading Style Sheets (CSS) | HTML öğelerinin görünümünü tanımlayan dil. |
| Seçici | Selector | Bir CSS kuralının hangi öğelere uygulanacağını belirten ifade: `.kutu`, `#giris`, `p`. |
| Bildirim | Declaration | Kuraldaki `özellik: değer;` çifti. |
| Basamaklama | Cascade | Bir öğeye uyan kurallardan hangisinin kazanacağını belirleyen düzen. |
| Özgüllük | Specificity | Seçicinin gücü; kabaca `#id` > `.sinif` > `etiket`. |
| Kalıtım | Inheritance | Bazı özelliklerin ebeveyn öğeden alt öğelere geçmesi. |
| CSS nesne modeli | CSS Object Model (CSSOM) | Tarayıcının stil sayfalarından ve kurallardan kurduğu nesne yapısı. |
| Render ağacı | Render tree / layout tree | DOM ile CSSOM'un birleşimi; ekranda yer kaplayacak öğeler. |
| Görüntülemeyi engelleyen | Render-blocking | Yüklenene kadar sayfanın çizilmesini bekleten kaynak. |
| Satır içi stil | Inline style | Öğenin `style` niteliğine doğrudan yazılan stil. |
| Geri çağırma fonksiyonu | Callback | Başka bir kodun (örneğin tarayıcının) uygun anda çağırması için verilen fonksiyon. |
| Çözümlenmiş değer | Resolved value | `getComputedStyle`'ın döndürdüğü, bütün kurallar uygulandıktan sonraki son değer. |
| Sözde öğe | Pseudo-element | CSS'in `::before` ve `::after` ile öğeye eklediği, HTML'de bulunmayan içerik. |
| CSS özel özelliği | Custom property | `--ad` biçiminde tanımlanan, `var()` ile kullanılan CSS değişkeni. |
| Şablon değişmezi | Template literal | Ters tırnakla yazılan, `${...}` ile içine değer yerleştirilebilen metin. |
| Oluşturulabilir stil sayfası | Constructable stylesheet | JavaScript'te `new CSSStyleSheet()` ile kurulan stil sayfası. |
| Tipli nesne modeli | CSS Typed OM | Stil değerlerini sayı ve birimden oluşan nesnelerle okuyup yazmayı sağlayan API. |
| Geçiş | Transition | Bir özelliğin eski değerinden yenisine belirli bir sürede yumuşakça geçmesi. |
| Anahtar kare animasyonu | Keyframe animation | `@keyframes` ile adım adım tanımlanan animasyon. |
| Web Animations API | Web Animations API (WAAPI) | Animasyonları JavaScript'ten oluşturup denetlemeyi sağlayan API. |
| Kare | Frame | Ekranın bir yenilenmesinde gösterilen tek görüntü. |
| Medya sorgusu | Media query | Ekran boyutu ya da kullanıcı tercihi gibi bir koşula bağlı stil. |
| Render hattı | Rendering pipeline | Bir karenin üretim aşamaları: JavaScript → Style → Layout → Paint → Composite. |
| Yerleşim | Layout / reflow | Öğelerin boyut ve konumlarının hesaplanması. |
| Boyama | Paint / repaint | Görsel özelliklerin piksellere dökülmesi. |
| Birleştirme | Compositing | Katmanların üst üste konup ekrana verilmesi. |
| İş parçacığı | Thread | Bir programın içinde işleri sırayla yürüten çalışma hattı. |
| Ana iş parçacığı | Main thread | Tarayıcıda sayfanın JavaScript'inin, stil hesabının ve yerleşimin yapıldığı iş parçacığı. |
| Birleştirici iş parçacığı | Compositor thread | Birleştirmeyi ana iş parçacığından ayrı yapan iş parçacığı. |
| Zorunlu senkron layout | Forced synchronous layout | Stil yazıldıktan sonra geometri okununca Layout'un hemen yapılmak zorunda kalması. |
| Layout çalkalanması | Layout thrashing | Bir döngüde art arda zorunlu Layout yapılması. |
| Takılma | Jank | Kareler zamanında hazırlanamadığı için hissedilen akıcılık kaybı. |
| Bileşen | Component | Kendi HTML'i, stili ve davranışı olan yeniden kullanılabilir arayüz parçası. |
| Yerel kapsam | Local scope | Sınıf adlarının yalnızca kendi bileşeninde geçerli olması (CSS Modules). |
| Kapsayıcı sorgusu | Container query | Öğenin kapsayıcısının boyutuna göre stil uygulama. |
| En az güç ilkesi | Rule of least power | Bir işi yapabilen en az güçlü dili seçme ilkesi. |

## Özet

::: tip Özet
- Görünümü CSS'te tanımlayın; JavaScript'ten yalnızca durumu (sınıf, nitelik, CSS değişkeni) değiştirin.
- Tarayıcı CSS'i CSSOM'a çevirir ve DOM ile birleştirerek render ağacını kurar. CSS, sayfanın çizilmesini ve kendisinden sonra gelen klasik script'leri bekletir.
- `el.style` yalnızca satır içi stili okur; öğenin gerçekte hangi stille çizildiğini `getComputedStyle()` söyler.
- Bir CSS değişkenini JavaScript'ten değiştirmek, onu kullanan bütün kuralları bir anda günceller.
- Kare kare animasyonda `setTimeout` değil `requestAnimationFrame` kullanın; hızı geçen süreye göre hesaplayın.
- Render hattı JavaScript → Style → Layout → Paint → Composite'tir. Geometri değişikliği en pahalı, `transform` ve `opacity` en ucuz olanıdır.
- Stil yazdıktan sonra geometri okumak Layout'u zorlar. Okumaları bir araya, yazmaları bir araya toplayın.
- `prefers-reduced-motion` tercihine JavaScript animasyonlarında da uyun.
- Birçok etkileşim artık JavaScript'siz yapılabiliyor: `:has()`, kapsayıcı sorguları, `popover`, `<details>`, kaydırma güdümlü animasyonlar. En az güç ilkesini uygulayın.
:::

## Kaynaklar

- [MDN: CSS Object Model (CSSOM)](https://developer.mozilla.org/docs/Web/API/CSS_Object_Model)
- [MDN: Window.getComputedStyle()](https://developer.mozilla.org/docs/Web/API/Window/getComputedStyle)
- [MDN: Using CSS custom properties](https://developer.mozilla.org/docs/Web/CSS/Using_CSS_custom_properties)
- [MDN: Web Animations API](https://developer.mozilla.org/docs/Web/API/Web_Animations_API)
- [MDN: CSS Typed Object Model API](https://developer.mozilla.org/docs/Web/API/CSS_Typed_OM_API)
- [web.dev: Rendering performance](https://web.dev/articles/rendering-performance)
- [web.dev: Avoid large, complex layouts and layout thrashing](https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing)
- [web.dev: Baseline](https://web.dev/baseline)
- [W3C TAG: The Rule of Least Power](https://www.w3.org/2001/tag/doc/leastPower.html)
