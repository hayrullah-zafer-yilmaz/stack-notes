---
title: JavaScript'in avantajları
description: JavaScript'i güçlü kılan yönler; her yerde kurulumsuz çalışması, tek dille full-stack geliştirme, ekosistem, hızlı motorlar, asenkron model, açık standart ve diğerleri.
---

# JavaScript'in avantajları

JavaScript'in bu kadar yaygınlaşmasının tek nedeni, tarayıcıların doğrudan çalıştırabildiği tek programlama dili olması değildir. Kurulum gerektirmeden çalışır; uygulamanın her katmanını tek dille yazmanıza izin verir; dünyanın en büyük paket ekosistemine sahiptir; motorları hızlıdır ve kuralları tek bir şirketin değil, açık bir standardın elindedir. Bu sayfa bu avantajları tek tek ele alır. Her birinin neden önemli olduğunu ve nerede sınırına dayandığını da gösterir.

::: info Bu konuda
- Erişim: her tarayıcıda, kurulumsuz çalışma
- Verimlilik: hızlı başlangıç, tek dille full-stack geliştirme, kod paylaşımı
- Ekosistem: npm, framework'ler, araçlar, topluluk
- Teknik güçler: hızlı motorlar, asenkron giriş/çıkış, esneklik, JSON
- Kullanıcı deneyimi: anında geri bildirim, zengin arayüzler, daha az sunucu yükü
- Platform güvenceleri: açık standart, birden çok uygulama, geriye dönük uyumluluk, kum havuzu
- Her avantajın sınırı
:::

## 1. Her yerde, kurulumsuz çalışır

Bir JavaScript kodunu çalıştıran programa **JavaScript motoru** (**JavaScript engine**) denir. Her modern tarayıcının (Chrome, Edge, Firefox, Safari, Opera, Samsung Internet) içinde böyle bir motor hazır olarak bulunur.

Bunun sonucu çok güçlüdür: Kullanıcının uygulamanızı çalıştırmak için hiçbir şey kurmasına gerek yoktur. Bir bağlantıya tıklamak yeterlidir. Bir masaüstü programını ya da telefon uygulamasını kullanıcıya ulaştırmak için kurulum dosyaları, uygulama mağazaları ve her işletim sistemi için ayrı sürümler gerekir. Web uygulaması ise yalnızca bir adrestir. Bu, web'i dünyanın en geniş dağıtım platformu yapar.

- **Tek kod, her cihaz.** Masaüstü bilgisayardaki, telefondaki, tabletteki, hatta televizyon ve oyun konsolundaki tarayıcılar aynı kodu çalıştırır.
- **Anında güncelleme.** Uygulamayı güncellemek için sunucudaki dosyayı değiştirmeniz yeterlidir; kullanıcı sayfayı bir sonraki açışında yeni sürümü alır. Uygulama mağazasının onayını beklemeniz ya da kullanıcının "güncelle" düğmesine basması gerekmez.

::: tip Akılda tutun
Web uygulamasının kurulumu, adresine tıklamaktır.
:::

**Sınırı:** Tarayıcılar arasında, özellikle yeni API'lerde küçük farklar sürer. Ayrıntılar: [JavaScript'in dezavantajları](./disadvantages).

## 2. Hızlı başlangıç ve kısa geri bildirim döngüsü

JavaScript öğrenmeye ya da küçük bir proje başlatmaya başlamak için çok az şey gerekir:

- **Bir metin düzenleyici ve bir tarayıcı yeterlidir.** Ayrı bir derleyici, büyük bir geliştirme ortamı (**IDE**) ya da karmaşık bir proje kurulumu şart değildir.
- **Tarayıcının konsolu hazır bir deneme alanıdır.** Tarayıcının geliştirici araçlarını açıp (çoğunda F12 tuşu) Console sekmesine bir satır kod yazdığınızda sonucu hemen görürsünüz. Komutu okuyup çalıştıran ve sonucu yazdıran bu tür etkileşimli ortamlara **REPL** (**Read-Eval-Print Loop**: oku, çalıştır, yazdır döngüsü) denir. Node.js'i terminalde tek başına çalıştırdığınızda da bir REPL açılır.
- **"Yaz, kaydet, yenile" döngüsü saniyeler sürer.** Kodu çalıştırmadan önce derlemeniz gerekmediği için bir değişikliğin sonucunu hemen görürsünüz. Vite gibi modern geliştirme sunucuları bir adım daha ileri gider: Değiştirdiğiniz dosyayı, sayfayı yenilemeden ve sayfadaki durumu (formda yazdıklarınızı, açık menüleri) kaybetmeden yerine koyar. Buna **sıcak modül değişimi** (**Hot Module Replacement**, **HMR**) denir.
- **Küçük denemeler hızlı yazılır.** JavaScript'te değişkenlerin tipini önceden yazmak gerekmez (**dinamik tipleme**). Bu, bir fikri hızlıca denemeyi kolaylaştırır.

**Sınırı:** Aynı esneklik büyük projelerde tip hatalarının gözden kaçmasına yol açar. Bu yüzden büyük projelerde genellikle TypeScript tercih edilir (13. bölüm).

## 3. Tek dille full-stack geliştirme

Bir web uygulamasının iki ana tarafı vardır:

- **Ön yüz** (**frontend**): Kullanıcının tarayıcısında çalışan, ekranda gördüğü kısım.
- **Arka yüz** (**backend**): Sunucuda çalışan, verileri saklayan ve işleyen kısım.

İkisini birden yazabilen geliştiriciye ya da bu yaklaşıma **full-stack** denir. Eskiden ön yüz JavaScript'le, arka yüz ise PHP, Java ya da Python gibi başka bir dille yazılırdı. Bugün tarayıcı dışında JavaScript çalıştıran ortamlar sayesinde her iki taraf da aynı dille yazılabilir:

- **Sunucu:** Node.js, Deno ve Bun, JavaScript'i sunucuda çalıştırır.
- **Mobil:** React Native ile iOS ve Android uygulamaları yazılır.
- **Masaüstü:** Electron ile Windows, macOS ve Linux uygulamaları yazılır (VS Code, Slack ve Discord'un masaüstü uygulamaları Electron'la yapılmıştır).
- **Edge:** Cloudflare Workers gibi platformlar, kodu kullanıcıya coğrafi olarak en yakın sunucuda çalıştırır.

<FullStackDiagram />

Bu yaklaşımın getirileri:

- **Bağlam değiştirme maliyeti azalır.** Bir geliştirici gün içinde iki farklı dil, iki farklı araç seti ve iki farklı paket yöneticisi arasında gidip gelmek zorunda kalmaz. Ekip içinde herkes kodun her yerini okuyabilir.
- **Kod paylaşılabilir.** Doğrulama kuralları, yardımcı fonksiyonlar ve sabitler bir kez yazılıp hem tarayıcıda hem sunucuda kullanılabilir. Her iki tarafta da çalışan bu tür koda **izomorfik** ya da **evrensel JavaScript** (**isomorphic / universal JavaScript**) denir.
- **Sayfa sunucuda hazırlanabilir.** Aynı arayüz bileşeni önce sunucuda çalıştırılıp HTML'e çevrilir; kullanıcı içeriği hemen görür. Ardından tarayıcıda aynı bileşen bu HTML'i devralıp etkileşimli hale getirir. Birinci adıma **sunucu tarafında oluşturma** (**server-side rendering**, **SSR**), ikincisine **hydration** denir.

### Örnek: tek doğrulama kodu, iki kullanım

Bir kayıt formunun e-posta alanını düşünün. Kullanıcıya hızlı geri bildirim vermek için adres tarayıcıda denetlenir. Ama tarayıcıdaki denetim atlatılabileceği için sunucuda da yeniden denetlenmesi gerekir. İki dil kullanılsaydı aynı kuralı iki kez, iki ayrı dilde yazmanız ve ikisini hep uyumlu tutmanız gerekirdi. Tek dille kural bir kez yazılır:

```js
// ortak/dogrula.js — hem tarayıcıda hem sunucuda kullanılır
export function epostaGecerliMi(eposta) {
  return typeof eposta === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta)
}
```

Fonksiyon iki şeyi denetler: Değerin bir metin (**string**) olup olmadığını ve "boşluk içermeyen bir ad, `@`, bir alan adı, nokta ve bir uzantı" biçimine uyup uymadığını. `/.../` arasındaki ifade, metinlerde desen aramaya yarayan bir **düzenli ifadedir** (**regular expression**); `.test(eposta)` metnin bu desene uyup uymadığını söyler. `epostaGecerliMi('ada@ornek.com')` sonucu `true`, `epostaGecerliMi('ada@ornek')` sonucu `false` olur. Başındaki `export`, fonksiyonun başka dosyalardan kullanılabilmesini sağlar.

Şimdi aynı fonksiyonu iki tarafta da kullanalım:

::: code-group

```js [istemci.js]
import { epostaGecerliMi } from './ortak/dogrula.js'

const form = document.querySelector('#kayit-formu') // sayfadaki kayıt formu
const hata = document.querySelector('#hata')        // hata mesajının yazılacağı alan

form.addEventListener('submit', (olay) => {   // form gönderilmek üzereyken
  if (!epostaGecerliMi(form.eposta.value)) {  // e-posta alanı geçersizse
    olay.preventDefault()                     // formun gönderilmesini durdur
    hata.textContent = 'Geçersiz e-posta'     // kullanıcıya hemen bildir
  }
})
```

```js [sunucu.js]
import { epostaGecerliMi } from './ortak/dogrula.js'

// Express adlı sunucu kütüphanesiyle: /kayit adresine gönderilen formları karşıla
app.post('/kayit', (istek, yanit) => {
  if (!epostaGecerliMi(istek.body.eposta)) {
    // 400: "isteğiniz hatalı" anlamına gelen HTTP durum kodu
    return yanit.status(400).json({ hata: 'Geçersiz e-posta' })
  }
  // ... kullanıcıyı kaydet
})
```

:::

- **Tarayıcıda** kod, form gönderilmeden hemen önce çalışır. Adres geçersizse `preventDefault()` gönderimi durdurur ve kullanıcı hatayı, sunucuya hiç gitmeden, anında görür.
- **Sunucuda** aynı kural, tarayıcıdaki denetimi atlatıp doğrudan sunucuya istek gönderen biri için ikinci bir güvenlik kapısıdır.

Kural değişirse (örneğin belirli alan adlarını yasaklamak isterseniz) tek bir dosyayı değiştirirsiniz; iki taraf da otomatik olarak güncellenir.

::: tip Akılda tutun
Tek dil, tek kural: Bir kez yazdığınız kod hem tarayıcıda hem sunucuda çalışabilir.
:::

**Sınırı:** JavaScript her katman için en iyi seçim olmayabilir. Yoğun hesaplama, veri bilimi ya da çok düşük gecikme isteyen sistemlerde başka diller daha uygun olabilir.

## 4. Dev bir ekosistem: npm

Başkalarının yazıp herkesin kullanımına açtığı hazır kod parçalarına **paket** (**package**) denir. **npm** (Node Package Manager), JavaScript paketlerinin toplandığı depo ve bu paketleri projenize kuran araçtır. Milyonlarca paketle dünyanın en büyük açık kaynak paket deposudur.

Tarih hesaplamak, form doğrulamak, grafik çizmek, ödeme almak, kullanıcı girişi yapmak, kodu test etmek gibi hemen her yaygın ihtiyaç için hazır ve olgun bir paket bulunur. Bir paketi kurmak tek bir komuttur:

```sh
npm install zod        # zod adlı şema doğrulama paketini projeye ekle
npm install -D vitest  # vitest test aracını yalnızca geliştirme sırasında kullanılmak üzere ekle
```

`-D` seçeneği, paketin yalnızca geliştirme sırasında gerektiğini, kullanıcıya giden uygulamanın parçası olmadığını belirtir. Böyle paketlere **geliştirme bağımlılığı** (**development dependency**) denir.

Paketlerin yanında ekosistemin başka parçaları da vardır:

- **Framework'ler ve kütüphaneler:** **Kütüphane** (**library**), belirli bir iş için çağırdığınız hazır kod toplamıdır. **Framework** ise uygulamanın genel yapısını belirleyen ve sizin kodunuzu kendi düzeni içinde çalıştıran daha kapsamlı bir iskelettir. Arayüz tarafında React, Vue, Angular, Svelte ve Solid; sunucu tarafında Express, Fastify, NestJS ve Hono yaygındır.
- **Araçlar:** Vite (geliştirme sunucusu ve paketleyici), ESLint (hata denetimi), Prettier (kod biçimlendirme), TypeScript (tip denetimi), Playwright ve Vitest (test).
- **Topluluk ve belgeler:** MDN Web Docs, javascript.info gibi kapsamlı başvuru kaynakları; Stack Overflow'da milyonlarca soru ve yanıt; konferanslar ve açık kaynak projeler. Takıldığınız bir sorunu büyük olasılıkla sizden önce biri yaşamış ve çözmüştür.
- **İş imkanları:** JavaScript ve TypeScript, iş ilanlarında en sık aranan becerilerdendir.

**Sınırı:** Her paket, sizin adınıza çalışan yabancı bir koddur. Çok sayıda bağımlılık, güvenlik ve bakım riski getirir. Ayrıntılar: [JavaScript'in dezavantajları](./disadvantages).

## 5. Hızlı motorlar

İlk yıllarında JavaScript yavaş bir dil olarak bilinirdi. 2008'de Google, Chrome ile birlikte **V8** motorunu yayımladı ve tarayıcılar arasında bir hız yarışı başladı. Bugünkü motorlar, ilk motorlardan kat kat hızlıdır. Bunu birkaç teknikle başarırlar:

- **Çok katmanlı JIT derleme** (**tiered JIT compilation**): Motor kodu önce hızlıca çalıştırmaya başlar, çalışırken izler ve sık çalışan kısımları adım adım daha optimize makine koduna çevirir. **JIT** (**just-in-time**, "tam zamanında"), bu çevirinin program çalışırken yapıldığını anlatır.
- **Gizli sınıflar** (**hidden classes**) ve **satır içi önbellekler** (**inline caches**): JavaScript nesnelerinin biçimi çalışırken değişebildiği için bir özelliğin bellekte nerede durduğunu bulmak normalde yavaştır. Motor, aynı biçimdeki nesneleri gizlice aynı grupta toplar ve bir özelliğin yerini bir kez bulduktan sonra hatırlar. Böylece aynı tür erişim sonraki seferlerde çok hızlanır.
- **Eş zamanlı ve artımlı çöp toplama** (**concurrent / incremental garbage collection**): Artık kullanılmayan belleği temizleyen **çöp toplayıcı**, işini küçük parçalara böler ya da bir kısmını ayrı iş parçacıklarında yapar. Böylece programın duraklama süreleri kısalır.

Sonuç olarak çoğu web ve sunucu uygulamasında darboğaz JavaScript'in hızı değil, ağın ya da veritabanının yanıt süresidir. Ayrıntılar: [JavaScript Engine](./javascript-engine).

**Sınırı:** Yoğun sayısal hesaplamada JavaScript, C++ ya da Rust gibi önceden derlenen dillerin gerisinde kalır.

## 6. Asenkron ve engellemeyen giriş/çıkış

Programın dış dünyayla veri alışverişine **giriş/çıkış** (**input/output**, kısaca **G/Ç** ya da **I/O**) denir: ağdan veri istemek, diske dosya yazmak, veritabanını sorgulamak. Bu işlerin ortak özelliği, programın zamanının çoğunu hesap yaparak değil, yanıt **bekleyerek** geçirmesidir. Böyle işlere **G/Ç ağırlıklı** (**I/O-bound**) işler denir. Web sunucularının yaptığı işin büyük kısmı böyledir.

Bazı sunucu teknolojileri, gelen her bağlantı için ayrı bir **iş parçacığı** (**thread**) açar; her iş parçacığı bellek tüketir ve yanıt beklerken boşta durur. JavaScript ise farklı çalışır: Tek bir iş parçacığı bir isteği başlatır, yanıtı beklemeden diğer isteklere geçer ve yanıt gelince kaldığı yerden devam eder. Bu modele **asenkron** (**asynchronous**) ya da **engellemeyen** (**non-blocking**) model denir. Bu sayede tek bir Node.js süreci, binlerce eş zamanlı bağlantıyı az bellekle yönetebilir.

`async` ve `await` sözcükleri, bu asenkron kodu sıradan, yukarıdan aşağıya okunan kod gibi yazmanızı sağlar. Aşağıdaki örnek, birbirinden bağımsız üç isteği aynı anda başlatıp hepsinin bitmesini bekler:

```js
// Bir async fonksiyonun ya da modülün içinde:
const [kullanici, siparisler, bildirimler] = await Promise.all([
  fetch('/api/kullanici').then((y) => y.json()),
  fetch('/api/siparisler').then((y) => y.json()),
  fetch('/api/bildirimler').then((y) => y.json())
])
```

- `fetch`, ağdan veri ister ve ileride gelecek yanıtı temsil eden bir **Promise** döndürür. `.then((y) => y.json())`, yanıt gelince onu JavaScript nesnesine çevirir.
- `Promise.all`, kendisine verilen üç işi aynı anda yürütür ve hepsi bitince üç sonucu aynı sırayla bir liste olarak verir.
- `await`, bu listenin hazır olmasını bekler; köşeli parantezli sol taraf da listedeki üç değeri sırayla üç ayrı değişkene dağıtır.

Üç isteğin her biri bir saniye sürüyorsa, sırayla yapılsalar toplam üç saniye beklenirdi. Aynı anda başlatıldıkları için toplam bekleme yaklaşık bir saniyedir.

::: tip Akılda tutun
JavaScript beklemez; işi başlatır, başka işlere bakar ve sonuç gelince geri döner. Bu yüzden beklemesi çok olan işlerde çok verimlidir.
:::

**Sınırı:** Bu model bekleme ağırlıklı işler için idealdir, ama ağır hesaplamalar için değildir. Uzun bir hesap tek iş parçacığını meşgul eder ve o sırada diğer bütün istekler bekler.

## 7. Esnek ve çok paradigmalı

Bir **programlama paradigması** (**programming paradigm**), programı düşünme ve düzenleme tarzıdır. JavaScript tek bir tarz dayatmaz: Kodu adım adım komutlar halinde (**prosedürel**), nesneler etrafında (**nesne yönelimli**) ya da küçük fonksiyonların birleşimi olarak (**fonksiyonel**) yazabilirsiniz. Örnekleri [JavaScript'in özellikleri](./features) sayfasında bulabilirsiniz.

Dilin birkaç yeteneği bu esnekliği mümkün kılar: Fonksiyonların sayılar gibi birer değer olması (**birinci sınıf fonksiyonlar**), fonksiyonların oluşturuldukları yerin değişkenlerini hatırlaması (**kapanışlar**), nesnelerin çalışırken değiştirilebilmesi (**dinamik nesneler**) ve nesnelerin davranışını denetlemeye yarayan `Proxy` ve `Reflect` gibi araçlar.

Bu esneklik, birbirinden çok farklı yaklaşımların aynı dil üzerinde var olmasını sağlar. React, arayüzü küçük fonksiyonlardan kurar; Angular ise sınıf tabanlı bir yapı kullanır. İkisi de aynı dilde, aynı ekosistemde yaşar.

**Sınırı:** Her şeyin birkaç yolu olduğu için aynı projede birbirine benzemeyen kod tarzları ortaya çıkabilir. Ekiplerin ortak kurallar belirlemesi ve ESLint, Prettier gibi araçlarla bu kuralları otomatik uygulaması gerekir.

## 8. HTML, CSS ve JSON ile doğal uyum

JavaScript, web'in öteki iki temel teknolojisiyle birlikte çalışmak için tasarlanmıştır:

- **HTML ile:** Tarayıcı bir HTML sayfasını yüklediğinde, sayfadaki her öğeyi (başlık, paragraf, düğme) JavaScript'in erişebildiği bir nesneye çevirir ve bunları bir ağaç yapısında düzenler. Bu yapıya **DOM** (**Document Object Model**) denir. JavaScript DOM aracılığıyla sayfaya öğe ekleyebilir, öğe silebilir, metinleri değiştirebilir.
- **CSS ile:** JavaScript, öğelerin CSS sınıflarını ve stillerini değiştirerek görünümlerini de yönetir; örneğin bir menüyü açıp kapatır ya da bir uyarıyı kırmızıya boyar.
- **JSON ile:** **JSON** (**JavaScript Object Notation**), JavaScript'in nesne yazımından türemiş bir veri biçimidir. Bugün hangi dille yazılmış olursa olsun web API'lerinin çoğu veriyi JSON olarak gönderir. JavaScript bu biçimi yerleşik olarak tanır: `JSON.parse` gelen metni nesneye, `JSON.stringify` nesneyi metne çevirir. Ek bir kütüphaneye gerek yoktur.

Ayrıntılar: [JavaScript ve HTML ilişkisi](./javascript-and-html), [JavaScript ve CSS ilişkisi](./javascript-and-css).

**Sınırı:** DOM işlemleri yanlış yapılırsa (örneğin bir döngüde sayfayı yüzlerce kez yeniden düzenlemek) sayfa yavaşlar.

## 9. Daha iyi kullanıcı deneyimi ve daha az sunucu yükü

JavaScript'ten önce web sayfaları durağandı: Bir forma her tıklamada istek sunucuya gider, sunucu yeni bir sayfa hazırlar, tarayıcı da sayfanın tamamını baştan yüklerdi. Tarayıcıda, yani **istemci tarafında** (**client-side**) çalışan JavaScript bu döngüyü kırar. İstemci tarafında çalışan kod:

- **Form hatalarını anında gösterir.** Kullanıcı yanlış bir e-posta adresi yazdığında, formu göndermesini ve sunucunun yanıtını beklemesine gerek kalmadan uyarı görür.
- **Sayfayı yenilemeden veri çeker.** Bir e-posta uygulamasında yeni bir mesaja tıkladığınızda yalnızca o mesajın içeriği indirilir; sayfanın geri kalanı yerinde kalır.
- **Arayüzü kullanıcının hareketlerine göre hemen günceller.** Sürükle-bırak, açılır menüler, canlı arama önerileri bu sayede mümkündür.
- **Sunucu yükünü ve ağ trafiğini azaltır.** Sıralama, filtreleme gibi işlerin bir kısmı kullanıcının cihazında yapıldığı için sunucuya daha az istek gider ve her seferinde sayfanın tamamı değil, yalnızca gereken veri taşınır.
- **Çevrimdışı çalışabilir.** **Service Worker**, sayfayla ağ arasında duran özel bir betiktir. Gerekli dosyaları önceden saklayıp internet bağlantısı yokken bile uygulamanın açılmasını sağlayabilir.

**Sınırı:** Gereğinden fazla JavaScript, sayfanın açılmasını yavaşlatır ve yavaş cihazları zorlar.

## 10. Açık standart ve birden fazla uygulama

JavaScript dilinin kuralları, **ECMA-262** adlı bir belgede yazılıdır. Bu belgeyi tek bir şirket değil, **Ecma International** adlı standart kuruluşunun **TC39** komitesi yönetir. Google, Mozilla, Apple, Microsoft ve daha birçok kurum bu komitede birlikte çalışır. Böyle, herkesin okuyabildiği ve birden çok kurumun birlikte geliştirdiği belgelere **açık standart** (**open standard**) denir.

Standart herkese açık olduğu için onu uygulayan birbirinden bağımsız birçok motor vardır: Chrome'daki V8, Firefox'taki SpiderMonkey, Safari'deki JavaScriptCore ve daha küçük başka motorlar. Bunun iki önemli sonucu vardır:

- **Tek bir şirkete bağımlı kalmazsınız.** Bir şirket motorunu geliştirmeyi bıraksa ya da kurallarını değiştirmeye kalksa bile dil yaşamaya devam eder. Tek bir şirketin ürününe mahkum kalma durumuna **üreticiye bağımlılık** (**vendor lock-in**) denir; açık standart bunu önler.
- **Motorlar aynı kurallara uyar.** Motorların standarda uyup uymadığı **Test262** adlı ortak ve büyük bir test paketiyle denetlenir. Bu sayede aynı kod farklı motorlarda aynı sonucu verir.

Ayrıntılar: [ECMAScript nedir?](./what-is-ecmascript), [JavaScript ve ECMAScript ilişkisi](./javascript-and-ecmascript).

**Sınırı:** Yeni bir özelliğin standarda girmesi ve bütün motorlara ulaşması zaman alır.

## 11. Geriye dönük uyumluluk ve düzenli gelişim

JavaScript hem eskiyi korur hem de düzenli olarak yenilenir:

- **Eski kod çalışmaya devam eder.** Dili geliştiren komite **"web'i bozma"** (**don't break the web**) ilkesine uyar: Var olan bir davranış, eski siteleri bozacaksa değiştirilmez. Yıllar önce yazılmış bir site bugünkü tarayıcılarda da çalışır.
- **Dil her yıl güncellenir.** 2015'ten beri her yıl haziran ayında standardın yeni bir sürümü yayımlanır (ES2015, ES2016, ...). Her sürüm birkaç yeni özellik getirir.
- **Yenilikler açık bir süreçle olgunlaşır.** Yeni bir özellik önerisi, aşama 0'dan aşama 4'e kadar ilerleyen ve herkesin izleyebildiği bir süreçten geçer. Her aşamada tasarım tartışılır, denenir ve testleri yazılır. Ancak son aşamaya ulaşan öneri standarda girer.
- **Yeniliklere hızla ulaşılır.** Bugünkü tarayıcılar kullanıcıya sormadan kendilerini otomatik olarak günceller. Böyle tarayıcılara **evergreen** (her zaman güncel) tarayıcılar denir. Bu sayede yeni özellikler kısa sürede kullanıcıların çoğuna ulaşır.

**Sınırı:** Eskiyi korumanın bedeli, eski tasarım hatalarının da dilde kalmasıdır (`typeof null` sonucunun `'object'` olması gibi).

## 12. Güvenli bir yürütme ortamı (kum havuzu)

Bilinmeyen bir programı bilgisayarınıza kurup çalıştırmak risklidir: Program dosyalarınızı okuyabilir, silebilir, başka programları etkileyebilir. Bir web sitesini açmak ise çok daha güvenlidir. Bunun nedeni, tarayıcıdaki JavaScript'in bir **kum havuzu** (**sandbox**) içinde çalışmasıdır. Kum havuzu, kodun erişebileceği kaynakları sıkı biçimde sınırlayan yalıtılmış bir ortamdır:

- Bir sitenin JavaScript kodu bilgisayarınızdaki dosyalara kendiliğinden erişemez. Bir dosyayı ancak siz bir dosya seçme penceresinden seçerseniz okuyabilir.
- İşletim sistemine ya da öteki programlara doğrudan komut veremez.
- **Aynı köken politikası** (**same-origin policy**) nedeniyle bir sitenin kodu, açık olan başka bir sitenin verilerini (örneğin bankanızın sayfasındaki bilgileri) okuyamaz. Bir sitenin **kökeni** (**origin**), adresindeki protokol, alan adı ve bağlantı noktasının birleşimidir.
- Kamera, mikrofon ve konum gibi hassas özellikler için tarayıcı her zaman önce kullanıcıdan izin ister.

**Sınırı:** Aynı kısıtlamalar, bazı sistem özelliklerine erişim gerektiren uygulamaları tarayıcıda yazmayı zorlaştırır ya da imkansız kılar.

## 13. TypeScript ile ölçeklenebilirlik

JavaScript'te değişkenlerin tipi önceden yazılmaz ve kod çalışmadan denetlenmez. Küçük projelerde bu bir hızdır, ama binlerce dosyalık bir projede tip hataları gözden kaçar ve kodu değiştirmek riskli hale gelir.

**TypeScript**, bu zayıflığı büyük ölçüde gideren bir dildir. JavaScript'e tip bilgisi ekler ve kod çalışmadan önce, siz yazarken hataları gösterir. TypeScript, JavaScript'in **üst kümesidir** (**superset**): Her geçerli JavaScript kodu aynı zamanda geçerli TypeScript kodudur. Bunun iki faydası vardır:

- Var olan bir JavaScript projesine birdenbire değil, dosya dosya tip eklenebilir.
- JavaScript için yazılmış bütün paketler, araçlar ve bilgi birikimi kullanılmaya devam eder.

Ayrıntılar: [JavaScript ve TypeScript ilişkisi](./javascript-and-typescript).

**Sınırı:** TypeScript kodu çalıştırılmadan önce JavaScript'e dönüştürülmesi gereken ek bir adım ve öğrenilmesi gereken ek bir araç getirir.

## Özet tablo

| Avantaj | Neden önemli? | Sınırı |
| --- | --- | --- |
| Her tarayıcıda çalışır | Kurulum gerekmez, güncelleme anında ulaşır | Tarayıcılar arası küçük farklar sürer |
| Hızlı başlangıç | Derleme adımı yok; konsol (REPL), HMR | Büyük projede tip güvenliği eksik kalır |
| Tek dille full-stack | Kod paylaşımı, ortak bilgi birikimi, tek araç seti | Her katman için en iyi dil olmayabilir |
| npm ekosistemi | Neredeyse her iş için hazır paket | Bağımlılık ve tedarik zinciri riskleri |
| Hızlı motorlar | JIT, gizli sınıflar, modern çöp toplama | Yoğun hesaplamada derlenen dillerin gerisinde |
| Asenkron G/Ç | Binlerce eş zamanlı bağlantı, az bellek | Ağır hesaplama tek iş parçacığını kilitler |
| Esneklik | Birden çok programlama tarzı, güçlü soyutlamalar | Tutarsız kod tarzları ortaya çıkabilir |
| HTML, CSS ve JSON uyumu | DOM ve web API'leriyle doğal bütünleşme | Yanlış yapılan DOM işlemleri sayfayı yavaşlatır |
| Kullanıcı deneyimi | Anında geri bildirim, yenilemeden güncelleme, çevrimdışı çalışma | Fazla JavaScript sayfanın açılmasını yavaşlatır |
| Açık standart | Tek bir şirkete bağımlılık yok, birden çok motor | Yeni özelliklerin bütün tarayıcılara ulaşması zaman alır |
| Geriye dönük uyumluluk | Eski kod çalışmaya devam eder, dil her yıl gelişir | Eski tasarım hataları dilde kalır |
| Kum havuzu | Kullanıcı için güvenli yürütme | Bazı sistem özelliklerine erişim kısıtlı |
| TypeScript | Büyük projelerde tip güvenliği | Ek araç ve dönüştürme adımı |

Bu sınırların her biri bir sonraki konuda, [JavaScript'in dezavantajları](./disadvantages) sayfasında ayrıntılı ele alınır.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| JavaScript motoru | JavaScript engine | JavaScript kodunu çalıştıran program; örneğin V8. |
| Oku-çalıştır-yazdır döngüsü | Read-Eval-Print Loop (REPL) | Yazılan komutu hemen çalıştırıp sonucunu gösteren etkileşimli ortam. |
| Sıcak modül değişimi | Hot Module Replacement (HMR) | Değişen modülün, sayfa yenilenmeden ve sayfadaki durum kaybolmadan yerine konması. |
| Ön yüz / arka yüz | Frontend / backend | Uygulamanın tarayıcıda çalışan kısmı / sunucuda çalışan kısmı. |
| İzomorfik JavaScript | Isomorphic / universal JavaScript | Hem sunucuda hem tarayıcıda çalışan kod. |
| Sunucu tarafında oluşturma | Server-side rendering (SSR) | Sayfanın HTML'inin sunucuda üretilip tarayıcıya hazır gönderilmesi. |
| Hydration | Hydration | Sunucuda üretilen HTML'in tarayıcıda devralınıp etkileşimli hale getirilmesi. |
| Paket | Package | Başkalarının yazıp paylaştığı, projeye eklenebilen hazır kod. |
| Paket yöneticisi | Package manager | Paketleri indiren ve sürümlerini yöneten araç (npm, pnpm, Yarn). |
| Kütüphane | Library | Belirli bir iş için çağırdığınız hazır kod toplamı. |
| Framework | Framework | Uygulamanın yapısını belirleyen ve sizin kodunuzu kendi düzeni içinde çalıştıran iskelet. |
| Katmanlı JIT derleme | Tiered JIT compilation | Kodun, ne kadar sık çalıştığına göre giderek daha optimize biçimde derlenmesi. |
| Giriş/çıkış | Input/output (I/O) | Programın dış dünyayla veri alışverişi: ağ, disk, veritabanı. |
| G/Ç ağırlıklı iş | I/O-bound work | Zamanının çoğunu ağ, disk gibi dış kaynakları bekleyerek geçiren iş. |
| Açık standart | Open standard | Herkesin okuyabildiği ve birden çok kurumun birlikte geliştirdiği standart. |
| Üreticiye bağımlılık | Vendor lock-in | Tek bir şirketin ürününe mahkum kalma durumu. |
| Kendini güncelleyen tarayıcı | Evergreen browser | Kullanıcıya sormadan otomatik güncellenen tarayıcı. |
| Kum havuzu | Sandbox | Kodun sistem kaynaklarına erişiminin kısıtlandığı yalıtılmış ortam. |
| Aynı köken politikası | Same-origin policy | Bir kökenden gelen kodun başka bir kökenin verisine erişimini sınırlayan kural. |
| Üst küme | Superset | Başka bir dilin bütün geçerli kodunu kapsayan ve üzerine yenilik ekleyen dil. |

## Özet

::: tip Özet
- JavaScript her tarayıcıda kurulumsuz çalışır; bu, web'i dünyanın en geniş dağıtım platformu yapar.
- Derleme adımı gerektirmemesi, hızlı başlangıç ve kısa bir "yaz, gör" döngüsü sağlar.
- Node.js, Deno, Bun, React Native ve Electron ile tek dille full-stack geliştirme ve kod paylaşımı mümkündür.
- npm, framework'ler, araçlar ve topluluk dünyanın en büyük ekosistemlerinden birini oluşturur.
- JIT motorları ve asenkron G/Ç modeli, bekleme ağırlıklı çoğu uygulama için fazlasıyla yeterli performans sunar.
- Açık standart, birden çok motor, geriye dönük uyumluluk, kum havuzu ve TypeScript desteği uzun vadeli güvence sağlar.
- Her avantajın bir sınırı vardır; bunları bilmek, JavaScript'i doğru yerde kullanmanın ön koşuludur.
:::

## Kaynaklar

- [MDN: JavaScript](https://developer.mozilla.org/docs/Web/JavaScript)
- [npm Docs: About npm](https://docs.npmjs.com/about-npm)
- [V8 blog](https://v8.dev/blog)
- [web.dev: Rendering on the Web](https://web.dev/articles/rendering-on-the-web)
- [MDN: Same-origin policy](https://developer.mozilla.org/docs/Web/Security/Same-origin_policy)
