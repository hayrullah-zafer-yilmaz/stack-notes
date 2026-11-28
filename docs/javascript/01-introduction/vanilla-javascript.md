---
title: Vanilla JavaScript
description: Framework ya da kütüphane kullanmadan, yalnızca dilin kendisi ve standart Web API'leriyle yazılan JavaScript; terimin kökeni, kütüphane ile framework farkı, jQuery karşılaştırması, Web Components ve ne zaman tercih edileceği.
---

# Vanilla JavaScript

**Vanilla JavaScript** (saf JavaScript, **plain JavaScript**), hiçbir framework ya da üçüncü taraf kütüphane kullanmadan yazılan JavaScript'tir. Yalnızca iki şeye dayanır: dilin kendisine (ECMAScript) ve kodun çalıştığı ortamın, örneğin tarayıcının, hazır sunduğu araçlara.

"Vanilla" sözcüğü İngilizcede, üzerine hiçbir ek malzeme konmamış sade vanilyalı dondurmadan gelir ve "olduğu gibi, varsayılan, değiştirilmemiş" anlamında kullanılır. Vanilla JavaScript de JavaScript'in "sade" halidir.

::: info Bu konuda
- Vanilla JavaScript'in tanımı ve neyi kapsayıp neyi kapsamadığı
- Terimin kökeni: 2012'deki "Vanilla JS framework" şakası
- Kütüphane ile framework arasındaki fark ve kontrolün tersine çevrilmesi (**inversion of control**)
- Katman yığını: uygulama kodu, framework, vanilla JavaScript ve tarayıcı
- jQuery ile vanilla JavaScript'in yan yana karşılaştırması
- Web Components: tarayıcının yerleşik bileşen modeli
- Baştan sona vanilla bir "yapılacaklar listesi" uygulaması
- Ne zaman vanilla, ne zaman framework; performans ve öğrenme açısından değeri
:::

## Önce birkaç kavram

Bu sayfada sık geçecek birkaç kavramı tanıyalım:

- **API** (**Application Programming Interface**, uygulama programlama arayüzü): Bir yazılımın başka kodlara sunduğu hazır fonksiyonlar ve nesneler topluluğudur. "Şu fonksiyonu çağırırsan sana şunu yaparım" diyen bir hizmet menüsü gibi düşünün.
- **Web API'leri** (**Web APIs**): Tarayıcının JavaScript'e sunduğu API'lerdir. Sayfadaki öğeleri değiştirmek, ağdan veri istemek (`fetch`), tarayıcıda veri saklamak (`localStorage`) gibi işler bu API'lerle yapılır. Dilin kendisinin parçası değildirler; tarayıcıyla birlikte gelirler.
- **DOM** (**Document Object Model**, belge nesne modeli): Tarayıcının, bir HTML sayfasını JavaScript'in okuyup değiştirebileceği nesneler ağacına dönüştürmüş halidir. Sayfadaki her başlık, paragraf ve düğme bu ağaçta bir nesnedir. JavaScript bu nesneleri değiştirdiğinde sayfa da değişir.
- **Olay** (**event**): Sayfada gerçekleşen bir şeydir: düğmeye tıklanması, bir tuşa basılması, formun gönderilmesi gibi. JavaScript bir olayı **dinleyebilir** (**listen**), yani "bu olay olduğunda şu fonksiyonu çalıştır" diyebilir. Olay gerçekleşince çalışan bu fonksiyon bir **geri çağırma fonksiyonudur** (**callback**).
- **Kütüphane** (**library**) ve **framework**: Başkalarının yazdığı, sizin işinizi kolaylaştıran hazır kod paketleridir. Aralarındaki fark aşağıda ayrıca anlatılıyor.

## Tanım

Vanilla JavaScript iki parçadan oluşur:

1. **Dilin çekirdeği** (**core language**): Değişkenler, fonksiyonlar, sınıflar, `Array`, `Map`, `Promise`, `JSON`, modüller (`import` / `export`) gibi ECMAScript standardında tanımlı her şey.
2. **Ortamın standart API'leri**: Tarayıcıda `document.querySelector`, `addEventListener`, `fetch`, `localStorage`, `classList`, Web Components gibi Web API'leri. Node.js'te ise `node:fs` (dosya işlemleri) ve `node:http` (web sunucusu) gibi yerleşik modüller.

Vanilla JavaScript'i tanımlayan şey, sayfa çalışırken yüklenen ek bir framework ya da kütüphanenin **olmamasıdır**. Hangi durumların vanilla sayıldığı sık karıştırılır:

| Durum | Vanilla sayılır mı? | Açıklama |
| --- | --- | --- |
| Modern sözdizimi (`class`, `async`/`await`, ok fonksiyonları) | Evet | Vanilla "eski JavaScript" demek değildir; dilin güncel hali de vanilladır. |
| Tarayıcının yerleşik API'leri (`fetch`, Web Components, `IntersectionObserver`) | Evet | Bunlar tarayıcıyla birlikte gelir, ayrıca indirilmez. |
| React, Vue, Angular, Svelte, jQuery | Hayır | Sayfa çalışırken araya ek bir katman girer. |
| Lodash, Axios, Moment.js gibi yardımcı kütüphaneler | Hayır | Küçük olsalar da başkasının yazdığı, ayrıca yüklenen koddur. |
| Paketleyici (**bundler**; Vite, webpack gibi) ya da TypeScript derleyicisi | Gri alan | Bunlar kodu yayımlamadan önce hazırlayan araçlardır; ürettikleri çıktı çoğu zaman yine vanilla JavaScript'tir. Terim asıl olarak sayfa çalışırken yüklenen kütüphaneleri hedefler. |

::: tip Akılda tutun
Hangi framework'ü kullanırsanız kullanın, tarayıcıda en sonunda çalışan şey yine vanilla JavaScript'tir. React da Vue da sayfayı değiştirmek için alttaki aynı DOM API'lerini çağırır. Framework, bu API'lerin üstüne kurulmuş bir kolaylık katmanıdır.
:::

## Terimin kökeni

İngilizce yazılım jargonunda "vanilla", bir şeyin değiştirilmemiş, varsayılan halini anlatır. "Vanilla Linux kernel" dağıtımların yamalarını içermeyen çekirdek, "vanilla Minecraft" ise eklentisiz (modsuz) oyun demektir.

"Vanilla JS" ifadesi JavaScript dünyasında 2012'de yayına giren **vanilla-js.com** sitesiyle yaygınlaştı. Site, "Vanilla JS" adlı hızlı, hafif ve her platformda çalışan bir **framework**'ü tanıtıyormuş gibi yapan bir şakaydı. İndirme sayfasında hangi modülleri seçerseniz seçin dosya boyutu 0 bayt kalıyordu. "Kurulum" için sayfaya hiçbir şey eklemeniz gerekmiyordu. Site, `document.getElementById` çağrısının hızını jQuery'nin `$('#id')` yazımıyla karşılaştırıp saniyedeki işlem sayılarını gösteriyordu. Esprinin sonunda okur, bu "framework"ün aslında tarayıcıda zaten bulunan JavaScript olduğunu anlıyordu.

Şakanın verdiği mesaj ciddiydi. O yıllarda en basit iş için bile sayfaya jQuery eklemek alışkanlık haline gelmişti. Oysa tarayıcılar hızla standartlaşıyor, jQuery'nin çözdüğü sorunların çoğu tarayıcının kendi API'leriyle çözülebilir hale geliyordu.

## Kütüphane ile framework arasındaki fark

Vanilla JavaScript'in karşısına konan iki kavram vardır: kütüphane (**library**) ve framework (**framework**; Türkçede bazen "çatı" ya da "uygulama çatısı" denir). İkisi de başkasının yazdığı hazır koddur. Aralarındaki fark, **kontrolün kimde olduğudur**:

- **Kütüphaneyi siz çağırırsınız.** Akışın kontrolü sizdedir. Kütüphane, ihtiyaç duyduğunuzda elinizi uzattığınız bir alet çantasıdır.
- **Framework sizi çağırır.** Uygulamanın iskeleti, akışı ve hangi kodun ne zaman çalışacağı framework'ün elindedir. Siz yalnızca framework'ün size ayırdığı yerlere kendi kodunuzu yerleştirirsiniz.

İkinci duruma **kontrolün tersine çevrilmesi** (**inversion of control**, IoC) denir. Sık kullanılan bir benzetmeyle buna "Hollywood ilkesi" (**Hollywood principle**) de denir: "Bizi aramayın, biz sizi ararız."

Aşağıdaki iki örnek bu farkı gösterir. İlkinde arama kutusuna yazılan her harfte aramayı hemen yapmak yerine, kullanıcı yazmayı 300 milisaniye bırakana kadar bekleyen bir fonksiyon, Lodash kütüphanesinin `debounce` fonksiyonuyla üretiliyor:

```js
// Kütüphane: Kontrol sizde. Fonksiyonu siz, istediğiniz yerde çağırırsınız.
import { debounce } from 'lodash-es'

const aramaKutusu = document.querySelector('#arama')
const aramaYap = debounce((metin) => console.log('Aranıyor:', metin), 300)

aramaKutusu.addEventListener('input', (olay) => aramaYap(olay.target.value))
```

İkinci örnek bir Vue bileşenidir. Burada `mounted` fonksiyonunu siz hiçbir yerde çağırmazsınız. Vue, bileşeni sayfaya eklediği anda onu kendisi çağırır:

```js
// Framework: Kontrol framework'te. Siz parçaları tanımlarsınız,
// ne zaman çalışacaklarına framework karar verir.
export default {
  data() {
    return { sayi: 0 }       // bileşenin verisi
  },
  mounted() {
    console.log('Bileşen sayfaya eklendi') // bu fonksiyonu Vue çağırır
  }
}
```

| | Kütüphane | Framework |
| --- | --- | --- |
| Kontrol | Sizin kodunuzda | Framework'te (IoC) |
| Kapsam | Belirli bir sorun (DOM, tarih, HTTP, grafik) | Uygulamanın tamamı (yapı, sayfalar arası geçiş, veri yönetimi, derleme) |
| Başka bir araçla değiştirmek | Görece kolay | Genellikle büyük bir yeniden yazım gerektirir |
| Örnekler | jQuery, Lodash, D3.js, Axios, Chart.js | Angular, Ember, Next.js, Nuxt, SvelteKit |

React kendini "kullanıcı arayüzü kütüphanesi", Vue ise "aşamalı framework" (**progressive framework**) olarak tanımlar. Pratikte ikisi de sayfalar arası geçiş, veri yönetimi ve derleme araçlarıyla birlikte kullanılır ve bir framework gibi davranır.

## Katman yığını

Bir tarayıcı uygulamasını üst üste duran katmanlar olarak düşünebilirsiniz. Framework ya da kütüphane katmanı isteğe bağlıdır. Vanilla yaklaşımda uygulama kodu bu katmanı atlar ve doğrudan alttaki katmanla konuşur.

<VanillaStackDiagram />

## jQuery ile vanilla JavaScript karşılaştırması

**jQuery**, John Resig'in 2006'da yayımladığı ve 2010'lu yıllarda web'in en yaygın JavaScript kütüphanesi olan bir DOM kütüphanesidir. jQuery'nin neden bu kadar yayıldığını anlamak için o dönemin tarayıcılarına bakmak gerekir. Tarayıcılar arasında büyük farklar vardı:

- Internet Explorer 6–8 olay dinlemek için standart `addEventListener` yerine kendine özgü `attachEvent` metodunu kullanıyordu.
- Sunucudan sayfayı yenilemeden veri istemek (**AJAX**) için IE 6 ve öncesinde ActiveX adlı Microsoft teknolojisi, diğer tarayıcılarda `XMLHttpRequest` gerekiyordu.
- CSS seçicisiyle (`#menu .bağlantı` gibi) sayfada öğe bulmanın yerleşik bir yolu yoktu. jQuery bunu kendi seçici motoru **Sizzle** ile sağlıyordu.

Programcılar aynı işi her tarayıcı için ayrı ayrı yazmak zorundaydı. jQuery bu farkları tek bir API'nin arkasına sakladı. Sloganı da buydu: "Write less, do more" (daha az yaz, daha çok yap).

Zamanla standartlar jQuery'nin fikirlerini benimsedi: `querySelector` / `querySelectorAll`, `classList`, `fetch` (2015 civarı), `Promise` (ES2015), `element.closest()`, `append()` ve `remove()` gibi metotlar tarayıcılara girdi. Bugün jQuery hala çok sayıda sitede bulunur, ancak yeni projelerde DOM işleri için çoğu zaman gerekmez. Bu düşünceyi yaygınlaştıran kaynaklardan biri, her jQuery kalıbının vanilla karşılığını listeleyen **You Might Not Need jQuery** (youmightnotneedjquery.com) sitesidir.

Aşağıdaki tabloda jQuery'nin `$` fonksiyonu, "sayfada şu seçiciye uyan öğeleri bul" anlamına gelir. `el` ise daha önce seçilmiş tek bir sayfa öğesini temsil eder.

| İş | jQuery | Vanilla JavaScript |
| --- | --- | --- |
| Tek öğe seçmek | `$('#menu')` | `document.querySelector('#menu')` |
| Birden çok öğe seçmek | `$('.kart')` | `document.querySelectorAll('.kart')` |
| Sayfa hazır olunca kod çalıştırmak | `$(function () { … })` | `document.addEventListener('DOMContentLoaded', fn)` ya da betik etiketinde `defer` |
| Olay dinlemek | `$(el).on('click', fn)` | `el.addEventListener('click', fn)` |
| Olay devretmek (aşağıda anlatılıyor) | `$(liste).on('click', 'li', fn)` | `liste.addEventListener('click', (e) => e.target.closest('li') …)` |
| CSS sınıfı eklemek / değiştirmek | `.addClass('acik')`, `.toggleClass('acik')` | `el.classList.add('acik')`, `el.classList.toggle('acik')` |
| Metin yazmak | `.text('Merhaba')` | `el.textContent = 'Merhaba'` |
| HTML yazmak | `.html(s)` | `el.innerHTML = s` (aşağıdaki güvenlik uyarısına bakın) |
| Öznitelik okumak | `.attr('href')` | `el.getAttribute('href')` |
| `data-*` özniteliğini okumak | `.data('id')` | `el.dataset.id` |
| Stil vermek | `.css('color', 'red')` | `el.style.color = 'red'` |
| Gizlemek / göstermek | `.hide()`, `.show()` | `el.hidden = true`, `el.hidden = false` |
| Öğe eklemek | `.append(cocuk)` | `el.append(cocuk)` |
| Öğe silmek | `.remove()` | `el.remove()` |
| Öğe oluşturmak | `$('<li>').text('Yeni')` | `const li = document.createElement('li'); li.textContent = 'Yeni'` |
| Döngü | `$('li').each(fn)`, `$.each(dizi, fn)` | `document.querySelectorAll('li').forEach(fn)`, `dizi.forEach(fn)` |
| Sunucudan veri istemek | `$.ajax({ url })`, `$.getJSON(url)` | `fetch(url).then((r) => r.json())` |
| Animasyon | `.fadeIn()`, `.animate()` | CSS geçişleri ya da `el.animate()` (**Web Animations API**) |

Aynı özelliği iki farklı yazımla görelim: Bir düğmeye basılınca sunucudan ürün listesini çekip sayfadaki listeye eklemek.

::: code-group

```js [jquery.js]
$(function () {                                   // sayfa hazır olunca
  $('#yukle').on('click', function () {           // düğmeye tıklanınca
    $.getJSON('/api/urunler', function (urunler) { // ürünleri iste
      const $liste = $('#liste').empty()           // listeyi boşalt
      $.each(urunler, function (i, urun) {         // her ürün için
        $('<li>').text(urun.ad).addClass('urun').appendTo($liste)
      })
    })
  })
})
```

```js [vanilla.js]
const yukle = document.querySelector('#yukle')
const liste = document.querySelector('#liste')

yukle.addEventListener('click', async () => {      // düğmeye tıklanınca
  try {
    const yanit = await fetch('/api/urunler')      // ürünleri iste
    if (!yanit.ok) throw new Error(`HTTP ${yanit.status}`)
    const urunler = await yanit.json()             // yanıtı JSON olarak oku

    liste.replaceChildren(                         // listenin içeriğini değiştir
      ...urunler.map((urun) => {                   // her ürün için bir li üret
        const li = document.createElement('li')
        li.textContent = urun.ad
        li.classList.add('urun')
        return li
      })
    )
  } catch (hata) {
    console.error('Ürünler yüklenemedi:', hata)
  }
})
```

:::

İki kod aynı işi yapar. jQuery sürümü daha kısadır, ama çalışması için önce yaklaşık 30 KB'lık jQuery dosyasının indirilmesi gerekir. Vanilla sürüm biraz daha uzundur, ama tarayıcının kendisinden başka hiçbir şeye ihtiyaç duymaz. Vanilla sürümde ayrıca sunucunun hata döndürdüğü durum (`yanit.ok` kontrolü) açıkça ele alınır.

::: warning NodeList bir dizi değildir
`querySelectorAll`, bir `NodeList` döndürür. Bu nesne bir diziye benzer, ama dizi değildir: `forEach` metodu vardır, ama `map`, `filter` ve `reduce` yoktur. Dizi metotlarını kullanmak için önce diziye çevirin: `Array.from(liste)` ya da `[...liste]`.
:::

::: warning Canlı ve statik koleksiyonlar
`querySelectorAll` **statik** (**static**) bir `NodeList` döndürür. Bu liste, çağrıldığı andaki öğeleri içerir; sonradan sayfaya eklenen öğeler listeye girmez. `getElementsByClassName` ve `getElementsByTagName` ise **canlı** (**live**) bir `HTMLCollection` döndürür. Bu koleksiyon sayfa değiştikçe kendiliğinden güncellenir. Canlı bir koleksiyon üzerinde döngü kurarken öğe silerseniz koleksiyon döngünün altında küçülür ve bazı öğeler atlanır.
:::

::: danger innerHTML ve kullanıcı girdisi
`el.innerHTML = kullaniciGirdisi` yazmak, kullanıcının yazdığı metni HTML olarak yorumlatır. Kötü niyetli biri metnin içine HTML ve olay öznitelikleri (örneğin bir `img` öğesinin `onerror` özniteliği) koyarsa, kendi kodunu sizin sayfanızda çalıştırabilir. Bu saldırıya **siteler arası betik çalıştırma** (**Cross-Site Scripting**, XSS) denir. Kullanıcıdan gelen metni her zaman `textContent` ile yazın; `textContent` metni HTML olarak değil, düz yazı olarak ekler. HTML üretmeniz gerekiyorsa öğeleri `createElement` ile oluşturun ya da güvenilir bir temizleyici (**sanitizer**) kullanın.
:::

## Web Components: tarayıcının yerleşik bileşen modeli

Framework'lerin en büyük katkılarından biri **bileşen** (**component**) kavramıdır. Bileşen, kendi HTML yapısı, stili ve davranışı olan, sayfanın farklı yerlerinde tekrar tekrar kullanılabilen bir arayüz parçasıdır. Örneğin bir "beğen" düğmesi ya da bir ürün kartı birer bileşen olabilir.

Tarayıcılar bu fikrin standart karşılığını **Web Components** adıyla sunar. Böylece framework olmadan da kendi HTML etiketlerinizi yazabilirsiniz. Web Components tek bir API değil, birlikte kullanılan birkaç standarttır:

| Parça | İngilizce | Görevi |
| --- | --- | --- |
| Özel öğeler | Custom Elements | `customElements.define()` ile kendi HTML etiketinizi tanımlamak. Etiketin adında mutlaka tire bulunmalıdır: `sayac-dugmesi`. Böylece tarayıcının kendi etiketleriyle çakışmaz. |
| Gölge DOM | Shadow DOM | `attachShadow()` ile bileşene ait, sayfanın geri kalanından yalıtılmış bir DOM ağacı ve stil alanı oluşturmak. |
| HTML şablonları | HTML Templates | `template` öğesinin içindeki HTML sayfada görünmez; kopyalanarak (`cloneNode`) tekrar tekrar kullanılır. |
| Yuvalar | Slots | `slot` öğesiyle, bileşeni kullanan kişinin kendi içeriğini yerleştirebileceği noktalar tanımlamak. |
| ES modülleri | ES Modules | Bileşeni `import` ile dağıtmak ve yüklemek. |

Bir özel öğenin hayatındaki önemli anlarda tarayıcı, öğenin belirli metotlarını kendiliğinden çağırır. Bu metotlara **yaşam döngüsü geri çağırmaları** (**lifecycle callbacks**) denir:

| Metot | Tarayıcı ne zaman çağırır? |
| --- | --- |
| `constructor()` | Öğe oluşturulduğunda ya da sayfadaki etiket bileşen tanımına "yükseltildiğinde" (**upgrade**). |
| `connectedCallback()` | Öğe sayfaya eklendiğinde. |
| `disconnectedCallback()` | Öğe sayfadan çıkarıldığında. Dinleyicileri temizlemek için uygun yerdir. |
| `attributeChangedCallback(ad, eski, yeni)` | `static observedAttributes` listesindeki bir öznitelik değiştiğinde. |
| `adoptedCallback()` | Öğe başka bir belgeye (örneğin bir `iframe`'e) taşındığında. |

Aşağıda, tıklandıkça artan ve başlangıç değeri bir öznitelikle verilebilen bir sayaç bileşeni var. Bu örnek, henüz öğrenmediğiniz sınıf (`class`) ve özel alan (`#sayi`) gibi kavramlar içerir. Şimdilik ayrıntılara takılmadan, yorumlardan yararlanarak genel yapıyı izleyin: Bileşen kendi içeriğini oluşturur, tıklamayı dinler ve sayıyı günceller.

::: code-group

```js [sayac-dugmesi.js]
class SayacDugmesi extends HTMLElement {      // HTML öğesinden türeyen yeni bir öğe
  static observedAttributes = ['baslangic']   // izlenecek öznitelik

  #sayi = 0                                   // sayacın değeri; dışarıdan erişilemez

  constructor() {
    super()
    const kok = this.attachShadow({ mode: 'open' }) // bileşenin kendi gölge DOM'u
    kok.innerHTML = `
      <style>
        button { font: inherit; padding: 6px 12px; border-radius: 6px; }
      </style>
      <button part="dugme"><slot>Sayaç</slot>: <span>0</span></button>
    `
    this.dugme = kok.querySelector('button')
    this.cikti = kok.querySelector('span')
  }

  connectedCallback() {                       // sayfaya eklenince tıklamayı dinle
    this.dugme.addEventListener('click', this.#artir)
  }

  disconnectedCallback() {                    // sayfadan çıkınca dinlemeyi bırak
    this.dugme.removeEventListener('click', this.#artir)
  }

  attributeChangedCallback(ad, eski, yeni) {  // baslangic özniteliği değişince
    if (ad === 'baslangic') {
      this.#sayi = Number(yeni) || 0
      this.#ciz()
    }
  }

  #artir = () => {                            // tıklanınca sayıyı bir artır
    this.#sayi++
    this.#ciz()
    this.dispatchEvent(new CustomEvent('degisti', { detail: this.#sayi })) // dışarıya haber ver
  }

  #ciz() {                                    // sayıyı ekrana yaz
    this.cikti.textContent = String(this.#sayi)
  }
}

customElements.define('sayac-dugmesi', SayacDugmesi) // yeni etiketi tarayıcıya tanıt
```

```html [index.html]
<script type="module" src="./sayac-dugmesi.js"></script>

<sayac-dugmesi baslangic="5">Beğeni</sayac-dugmesi>

<script type="module">
  document
    .querySelector('sayac-dugmesi')
    .addEventListener('degisti', (olay) => console.log('Yeni değer:', olay.detail))
</script>
```

:::

`index.html` dosyasında `sayac-dugmesi` artık sıradan bir HTML etiketi gibi kullanılır. Etiketin içine yazılan "Beğeni" metni, bileşendeki `slot` öğesinin yerine geçer; düğmede "Beğeni: 5" yazar. Her tıklamada sayı artar ve bileşen, dışarıdaki kodun dinleyebileceği `degisti` adlı bir olay yayar.

Bileşenin içindeki `button` stili sayfanın geri kalanına sızmaz. Sayfadaki stiller de, yazı tipi gibi miras alınan birkaç özellik dışında, bileşenin içine girmez. Buna **stil kapsülleme** (**style encapsulation**) denir. `part="dugme"` özniteliği ise bu kurala bilinçli bir kapı açar: Dışarıdan `sayac-dugmesi::part(dugme)` seçicisiyle düğmeye stil verilebilir.

Sunucuda üretilen HTML'de gölge DOM'u JavaScript çalışmadan tanımlamak için **bildirimsel gölge DOM** (**Declarative Shadow DOM**) kullanılır: Bileşenin içine `shadowrootmode="open"` özniteliği olan bir `template` öğesi yazılır. Bu özellik 2024'ten beri bütün büyük tarayıcılarda desteklenir.

::: warning Web Components bir framework değildir
Web Components bileşen sınırlarını ve yalıtımı sağlar. Ama veri değiştiğinde arayüzü kendiliğinden güncelleyen bir sistem, veriyi HTML'e bağlayan şablonlar (**data binding**) ya da sayfalar arası geçiş sunmaz. Bu ihtiyaçlar için ya kendi kodunuzu yazarsınız ya da Lit gibi, Web Components üzerine kurulu küçük kütüphaneler kullanırsınız.
:::

## Baştan sona bir vanilla uygulama

Aşağıdaki "yapılacaklar listesi" uygulaması hiçbir kütüphane kullanmaz. Görev ekler, görevleri tamamlandı olarak işaretler, siler ve listeyi tarayıcıda saklar; sayfa kapanıp açılsa bile görevler kaybolmaz.

Kodu okumadan önce iki kavramı bilmeniz işinizi kolaylaştırır:

- **Durum** (**state**): Uygulamanın o anki verisidir. Burada durum, görevlerin listesidir: her görevin metni ve bitip bitmediği.
- **Çizim** (**render**): Arayüzün bu veriden üretilmesidir.

Kodun bütün düzeni tek bir kurala dayanır: **Önce durumu değiştir, sonra arayüzü durumdan yeniden çiz.** Arayüzü hiçbir zaman doğrudan elle düzeltmezsiniz. Framework'lerin otomatikleştirdiği temel kalıp da budur.

::: code-group

```html [index.html]
<!doctype html>
<html lang="tr">
  <head>
    <meta charset="utf-8" />
    <title>Yapılacaklar</title>
    <style>
      .bitti span { text-decoration: line-through; opacity: 0.6; }
      li { display: flex; gap: 8px; align-items: center; cursor: pointer; }
    </style>
    <script src="app.js" defer></script>
  </head>
  <body>
    <h1>Yapılacaklar</h1>
    <form id="form">
      <input id="girdi" placeholder="Yeni görev" autocomplete="off" required />
      <button>Ekle</button>
    </form>
    <ul id="liste"></ul>
    <p id="sayac"></p>
  </body>
</html>
```

```js [app.js]
const form = document.querySelector('#form')
const girdi = document.querySelector('#girdi')
const liste = document.querySelector('#liste')
const sayac = document.querySelector('#sayac')

const ANAHTAR = 'yapilacaklar'

// Durum (state): uygulamanın tek doğruluk kaynağı
let gorevler = JSON.parse(localStorage.getItem(ANAHTAR) ?? '[]')

function kaydet() {
  localStorage.setItem(ANAHTAR, JSON.stringify(gorevler))
}

// Çizim (render): arayüzü durumdan baştan üretir
function ciz() {
  liste.replaceChildren(
    ...gorevler.map((gorev) => {
      const li = document.createElement('li')
      li.dataset.id = gorev.id
      li.classList.toggle('bitti', gorev.bitti)

      const etiket = document.createElement('span')
      etiket.textContent = gorev.metin // textContent: XSS'e karşı güvenli

      const sil = document.createElement('button')
      sil.type = 'button'
      sil.dataset.islem = 'sil'
      sil.textContent = 'Sil'

      li.append(etiket, sil)
      return li
    })
  )

  const kalan = gorevler.filter((g) => !g.bitti).length
  sayac.textContent = `${kalan} görev kaldı`
}

form.addEventListener('submit', (olay) => {
  olay.preventDefault() // Formun sayfayı yeniden yüklemesini engeller
  const metin = girdi.value.trim()
  if (!metin) return

  gorevler.push({ id: Date.now().toString(36), metin, bitti: false })
  girdi.value = ''
  kaydet()
  ciz()
})

// Olay devretme (event delegation): tek dinleyici bütün satırları yönetir
liste.addEventListener('click', (olay) => {
  const li = olay.target.closest('li')
  if (!li) return
  const id = li.dataset.id

  if (olay.target.dataset.islem === 'sil') {
    gorevler = gorevler.filter((g) => g.id !== id)
  } else {
    gorevler = gorevler.map((g) => (g.id === id ? { ...g, bitti: !g.bitti } : g))
  }
  kaydet()
  ciz()
})

ciz()
```

:::

`app.js` dosyasını yukarıdan aşağıya şöyle okuyabilirsiniz:

1. **Öğeleri bulmak:** İlk dört satır, sayfadaki formu, metin kutusunu, listeyi ve sayaç paragrafını bulup değişkenlere koyar. HTML'deki `defer` özniteliği, betiğin sayfa tamamen okunduktan sonra çalışmasını sağlar; bu yüzden öğeler bulunabilir.
2. **Durumu yüklemek:** `localStorage`, tarayıcıda sayfa kapansa da kalan küçük bir depodur, ama yalnızca string saklar. Bu yüzden görev listesi kaydedilirken `JSON.stringify` ile string'e, okunurken `JSON.parse` ile yeniden diziye çevrilir. Depoda henüz bir şey yoksa `getItem` `null` döndürür; `?? '[]'` bu durumda boş bir liste kullanılmasını sağlar.
3. **`ciz` fonksiyonu:** Görev listesindeki her görev için bir `li` (liste satırı) öğesi üretir; içine görev metnini ve bir "Sil" düğmesi koyar. Tamamlanmış görevlere `bitti` CSS sınıfını ekler; bu sınıf metnin üstünü çizer. `replaceChildren`, listenin eski içeriğini tek seferde silip yerine yenilerini koyar. En sonda kalan görev sayısını yazar.
4. **Görev eklemek:** Form gönderildiğinde tarayıcı normalde sayfayı yeniden yükler; `preventDefault()` bunu engeller. Metin boş değilse listeye yeni bir görev eklenir. Ardından her zamanki iki adım gelir: `kaydet()` ve `ciz()`.
5. **Tıklamaları yönetmek:** Listenin tamamına tek bir tıklama dinleyicisi eklenmiştir. Tıklanan yer "Sil" düğmesiyse görev listeden çıkarılır, değilse görevin `bitti` değeri tersine çevrilir. Yine `kaydet()` ve `ciz()` çağrılır.
6. **İlk çizim:** En alttaki `ciz()` çağrısı, sayfa ilk açıldığında kayıtlı görevleri ekrana getirir.

Bu örnekte iki önemli teknik daha var:

- **Olay devretme** (**event delegation**): Her satıra ayrı bir tıklama dinleyicisi eklemek yerine, bütün listeye tek bir dinleyici eklenir. Bu, olayların **kabarcıklanması** (**bubbling**) sayesinde çalışır: Bir satıra tıklandığında olay o satırda kalmaz, sırayla üstündeki öğelere, yani `ul` listesine kadar yükselir. Dinleyici olayı orada yakalar ve `olay.target.closest('li')` ile tıklanan satırı bulur. Böylece sonradan eklenen satırlar için de yeni dinleyici gerekmez.
- **Durumdan çizim:** `ciz()` her seferinde listeyi baştan üretir. Küçük listeler için bu basit ve hataya kapalı bir yöntemdir. Liste büyüdükçe yalnızca değişen satırları güncellemek gerekir. Framework'lerin **sanal DOM** (**virtual DOM**) ya da **ince taneli reaktivite** (**fine-grained reactivity**) gibi tekniklerle otomatikleştirdiği iş tam olarak budur.

## Ne zaman vanilla, ne zaman framework?

| | Vanilla JavaScript | Framework / kütüphane |
| --- | --- | --- |
| İndirilecek ek kod | Yok | Framework'ün kendisi ve bağımlılıkları |
| Öğrenme | Web platformunun kendisi; bilgi uzun ömürlüdür | Framework'e özgü kavramlar; sürümlerle değişebilir |
| Küçük, az etkileşimli sayfalar | Çok uygun | Çoğu zaman gereğinden ağır |
| Karmaşık veri ve çok sayıda ekran | Zahmetli; kendi düzeninizi kurmanız gerekir | Güçlü yanı: bileşenler, otomatik güncelleme, sayfalar arası geçiş |
| Ekip çalışması | Ortak kuralları sizin yazıp belgelemeniz gerekir | Framework, herkesin uyduğu ortak bir yapı dayatır |
| Ekosistem | Standart API'ler | Hazır bileşen kütüphaneleri, eklentiler, araçlar |
| Bakım | Bağımlılık güncellemesi yok | Sürüm yükseltmeleri, eski kodu bozan değişiklikler (**breaking changes**) |
| Sunucuda sayfa üretme (SSR), sayfalar arası geçiş, kodu parçalara bölme | Elle kurulur | Next.js, Nuxt, SvelteKit gibi araçlarda hazır gelir |

Vanilla JavaScript'in öne çıktığı durumlar:

- Tanıtım sayfaları, bloglar, belgeler gibi içerik ağırlıklı ve az etkileşimli siteler.
- Var olan bir sayfaya küçük bir davranış eklemek: menü açıp kapamak, form doğrulamak, sekmeler.
- Tarayıcı eklentileri, gömülü pencere öğeleri (**widget**) ve başka sitelere eklenecek betikler.
- Her kilobaytın önemli olduğu, yavaş ağlarda çalışması gereken sayfalar.
- Framework'ten bağımsız, uzun ömürlü bileşenler (Web Components).

Framework'ün öne çıktığı durumlar:

- Çok sayıda ekranı, karmaşık verisi ve ortak bileşenleri olan uygulamalar: yönetim panelleri, e-ticaret siteleri, çevrim içi hizmet (SaaS) ürünleri.
- Büyük ekiplerin aynı kod tabanında çalıştığı projeler.
- Sunucuda sayfa üretme, sayfalar arası geçiş, veri çekme ve kodu parçalara bölmenin birlikte gerektiği uygulamalar.

::: tip Akılda tutun
Soru "vanilla mı, framework mü?" değil, "bu iş için framework'ün getirdiği yük gerçekten gerekli mi?" sorusudur. Küçük bir iş için framework fazla, büyük bir uygulama için vanilla yorucudur.
:::

## Performans ve paket boyutu

Vanilla JavaScript'te tarayıcının indirmesi, okuması (**parse**), derlemesi ve çalıştırması gereken bir framework yoktur. Bu fark özellikle düşük güçlü telefonlarda ve yavaş bağlantılarda, sayfanın kullanılabilir hale gelme süresini belirgin biçimde etkiler. Örneğin sıkıştırılmış haliyle jQuery 3 yaklaşık 30 KB, React ile React DOM birlikte birkaç on KB tutar. Vanilla bir çözümde bu maliyet sıfırdır.

::: warning Vanilla otomatik olarak hızlı demek değildir
Dikkatsiz yazılmış vanilla kod, iyi optimize edilmiş bir framework'ten yavaş olabilir. Örneğin bir döngüde sayfadan bir ölçü okuyup hemen ardından bir stil yazmak, tarayıcıyı sayfanın yerleşimini her adımda yeniden hesaplamaya zorlar. Buna **yerleşim çırpınması** (**layout thrashing**) denir. Çok sayıda öğe eklerken her birini ayrı ayrı eklemek yerine `DocumentFragment` ya da tek bir `append(...ogeler)` / `replaceChildren(...)` çağrısı kullanın. Sayfadan okuma ve sayfaya yazma işlemlerini kendi aralarında gruplayın.
:::

::: warning Olay dinleyicilerini temizleyin
Sayfadan kaldırdığınız öğelere bağlı dinleyiciler, başka yerlerden de bu öğelere başvuru varsa, belleğin geri alınmasını engelleyebilir. Bu duruma **bellek sızıntısı** (**memory leak**) denir. Dinleyicilere artık ihtiyaç kalmadığında `removeEventListener` ile kaldırın. Birden çok dinleyiciyi topluca kaldırmak için onları bir `AbortController` sinyaline bağlayabilirsiniz: `el.addEventListener('click', fn, { signal: denetleyici.signal })` yazdıktan sonra tek bir `denetleyici.abort()` çağrısı, bu sinyale bağlı bütün dinleyicileri kaldırır.
:::

## Öğrenme açısından değeri

- **Framework'ler değişir, web platformu kalır.** DOM, olaylar, `fetch`, modüller ve tarayıcı API'leri on yıllardır geriye dönük uyumlu biçimde çalışır. Bugün öğrendiğiniz vanilla bilgisi yıllar sonra da geçerli olur.
- **Sihir, aslında alttaki API'lerdir.** Framework'lerin sihir gibi görünen yanları (otomatik güncelleme, sanal DOM, bileşen yaşam döngüsü, olay sistemi) vanilla API'lerin üzerine kurulmuş soyutlamalardır. Alttakini bilen, üstündekini daha iyi kullanır ve hatasını daha hızlı bulur.
- **Hata ayıklarken gördüğünüz şey vanilladır.** Hata ayıklarken (**debugging**) hata mesajlarındaki çağrı listelerinde (**stack trace**) ve tarayıcının geliştirici araçlarında gördüğünüz şey yine DOM öğeleri ve JavaScript fonksiyonlarıdır.
- **Platform bilgisi taşınabilir.** İş görüşmelerinde ve bir framework'ten ötekine geçerken en çok işe yarayan bilgi, platformun kendisidir.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Saf JavaScript | Vanilla / plain JavaScript | Framework ya da kütüphane olmadan, yalnızca dil ve standart API'lerle yazılan JavaScript. |
| Uygulama programlama arayüzü | Application Programming Interface (API) | Bir yazılımın başka kodlara sunduğu hazır fonksiyon ve nesneler. |
| Belge nesne modeli | Document Object Model (DOM) | HTML sayfasının JavaScript'in değiştirebileceği nesneler ağacı. |
| Olay | Event | Sayfada gerçekleşen tıklama, tuşa basma gibi bir şey. |
| Kütüphane | Library | Kodunuzun ihtiyaç duyduğunda çağırdığı hazır fonksiyonlar topluluğu. |
| Framework (çatı) | Framework | Uygulamanın iskeletini ve akışını belirleyen, sizin kodunuzu çağıran yapı. |
| Kontrolün tersine çevrilmesi | Inversion of Control (IoC) | Akışın kontrolünün uygulama kodundan framework'e geçmesi. |
| Bileşen | Component | Kendi HTML yapısı, stili ve davranışı olan, tekrar kullanılabilir arayüz parçası. |
| Özel öğe | Custom Element | `customElements.define` ile tanımlanan, adında tire bulunan HTML öğesi. |
| Gölge DOM | Shadow DOM | Bileşene ait, sayfanın geri kalanından yalıtılmış DOM ağacı ve stil alanı. |
| Yuva | Slot | Bileşene dışarıdan içerik yerleştirme noktası. |
| Yaşam döngüsü geri çağırması | Lifecycle callback | Öğe eklendiğinde, çıkarıldığında, özniteliği değiştiğinde tarayıcının çağırdığı metot. |
| Olay devretme | Event delegation | Olayları tek tek öğeler yerine ortak bir üst öğede dinlemek. |
| Kabarcıklanma | Bubbling | Olayın tıklanan öğeden başlayıp üst öğelere doğru yükselmesi. |
| Durum | State | Arayüzün o anki verisi; arayüz bu veriden çizilir. |
| Çizim | Render | Arayüzü durumdan üretmek. |
| Sanal DOM | Virtual DOM | Gerçek DOM'un bellekteki hafif kopyası; değişiklikler karşılaştırılarak gerçek DOM'a uygulanır. |
| Siteler arası betik çalıştırma | Cross-Site Scripting (XSS) | Saldırganın sayfaya kendi betiğini sokup çalıştırması. |
| Yerleşim çırpınması | Layout thrashing | Art arda okuma ve yazmalarla tarayıcının sayfa yerleşimini tekrar tekrar hesaplamak zorunda kalması. |
| Bellek sızıntısı | Memory leak | Artık gerekmeyen verinin bellekten silinememesi. |

## Özet

::: tip Özet
- Vanilla JavaScript, sayfa çalışırken framework ya da kütüphane yüklemeden; dilin çekirdeği ve ortamın standart API'leriyle yazılan JavaScript'tir. Modern sözdizimi de vanilladır.
- Terim, 2012'deki 0 baytlık "Vanilla JS framework" şakasıyla yaygınlaştı.
- Kütüphaneyi siz çağırırsınız; framework sizi çağırır. Bu ikinci duruma kontrolün tersine çevrilmesi denir.
- jQuery'nin çözdüğü tarayıcı farklarının çoğu bugün `querySelector`, `classList`, `fetch`, `closest` gibi standart API'lerle çözülür.
- Web Components (Custom Elements, Shadow DOM, şablonlar, yuvalar) tarayıcının yerleşik bileşen modelidir.
- Vanilla bir uygulamanın temel kalıbı şudur: Önce durumu değiştir, sonra arayüzü durumdan yeniden çiz.
- Küçük ve içerik ağırlıklı işlerde vanilla, karmaşık verili büyük uygulamalarda framework öne çıkar. Hangisini seçerseniz seçin, alttaki platformu bilmek kalıcı bir kazançtır.
:::

## Kaynaklar

- [vanilla-js.com](http://vanilla-js.com/)
- [You Might Not Need jQuery](https://youmightnotneedjquery.com/)
- [MDN: Web Components](https://developer.mozilla.org/docs/Web/API/Web_components)
- [MDN: Using custom elements](https://developer.mozilla.org/docs/Web/API/Web_components/Using_custom_elements)
- [MDN: Introduction to the DOM](https://developer.mozilla.org/docs/Web/API/Document_Object_Model/Introduction)
- [HTML Standard: Custom elements](https://html.spec.whatwg.org/multipage/custom-elements.html)
- [web.dev: Declarative Shadow DOM](https://web.dev/articles/declarative-shadow-dom)
