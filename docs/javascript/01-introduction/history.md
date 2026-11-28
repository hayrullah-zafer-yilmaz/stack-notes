---
title: JavaScript'in tarihçesi
description: 1995'te Netscape'te on günde yazılan prototipten bugünkü yıllık ECMAScript sürümlerine kadar JavaScript'in tarihçesi ve her dönemin dile bıraktığı izler.
---

# JavaScript'in tarihçesi

JavaScript, 1995 baharında Netscape şirketinde yaklaşık on günde yazılmış bir prototip olarak doğdu. O günden bu yana tarayıcı savaşlarından, uzun bir durgunluk döneminden, hiç yayımlanmayan bir sürümden ve birkaç büyük kırılma noktasından geçti. Bugün her yıl yeni sürümü yayımlanan, dünyanın en yaygın programlama dillerinden biridir.

Bu tarihi bilmek yalnızca kültür meselesi değildir. JavaScript'in bugün size tuhaf gelecek birçok davranışının nedeni bu tarihtedir. Sayfa boyunca her dönemin dile bıraktığı izi de göreceksiniz.

::: info Bu konuda
- JavaScript'ten önceki web ve Netscape'in ihtiyacı
- 1995: Mocha, LiveScript ve JavaScript adları
- Tarayıcı savaşları, JScript ve standartlaşma (ECMA-262)
- ES4'ün iptali ve "Harmony" uzlaşması
- Ajax, kütüphaneler dönemi ve JSON
- V8 ile başlayan performans yarışı ve Node.js
- ES2015 ve yıllık sürüm dönemi; Deno, Bun ve günümüz
- Tarihte öne çıkan kişiler
:::

Aşağıdaki zaman çizelgesi bütün hikayeyi tek bakışta gösterir. Sayfanın geri kalanında her dönemi sırayla açacağız.

<HistoryTimelineDiagram />

## Öncesi: Web'in ilk yılları (1989–1994)

Hikayeyi anlamak için iki temel kavrama ihtiyacınız var. **Tarayıcı** (**browser**), web sayfalarını açıp gösteren programdır: bugünkü Chrome, Firefox ya da Safari gibi. **Sunucu** (**server**) ise sayfaları saklayan ve isteyen tarayıcıya gönderen bilgisayardır.

- **1989–1991:** Tim Berners-Lee, İsviçre'deki araştırma merkezi CERN'de World Wide Web'i önerdi. İlk tarayıcıyı (WorldWideWeb), tarayıcı ile sunucunun konuşma kurallarını (**HTTP**) ve sayfaların yazıldığı dili (**HTML**) geliştirdi. Web, birbirine bağlantılarla (**hyperlink**) bağlanan **statik belgelerden** oluşuyordu. Statik, "kendi kendine değişmeyen" demektir.
- **1993:** NCSA'da Marc Andreessen ve Eric Bina, resimleri metnin arasında gösterebilen **Mosaic** tarayıcısını yayımladı. Web, akademinin dışına taştı.
- **1994:** Andreessen ve Jim Clark, **Netscape Communications** şirketini kurdu. Aralık 1994'te çıkan **Netscape Navigator 1.0**, kısa sürede pazarın büyük kısmını ele geçirdi.

Bu dönemde sayfada bir şeyin değişmesi için tarayıcının sunucudan yepyeni bir sayfa istemesi gerekiyordu. Örneğin bir formu gönderdiğinizde sunucuda **CGI** (**Common Gateway Interface**) adı verilen ve çoğunlukla Perl ya da C ile yazılan bir program çalışır, sonucu yeni bir sayfa olarak geri gönderirdi. Tarayıcının kendisi hiçbir şey hesaplayamıyordu.

Netscape, tarayıcının içinde çalışacak ve HTML'in arasına yazılabilecek basit bir dile ihtiyaç duydu. Bu ihtiyacın ayrıntıları [JavaScript neden geliştirilmiştir?](./why-javascript) konusunda anlatılır.

## 1995: On günde bir dil

- **Nisan–Mayıs 1995:** Netscape, programcı Brendan Eich'i işe aldı. Eich'e başta tarayıcıya **Scheme** dilini yerleştirme işi vaat edilmişti. Ama aynı günlerde Netscape, Sun Microsystems ile Java dilini tarayıcıya koymak için anlaşıyordu. Yönetim, yeni dilin Scheme'e değil **Java'ya benzemesini** istedi.
- **Mayıs 1995:** Eich, dilin ilk çalışan prototipini yaklaşık **on günde** yazdı. Dilin kod adı **Mocha**'ydı.
- **Eylül 1995:** Navigator 2.0'ın deneme (**beta**) sürümünde dilin adı **LiveScript** oldu.
- **4 Aralık 1995:** Netscape ve Sun, ortak bir basın bülteniyle dilin yeni adını duyurdu: **JavaScript**. Ad, o yıllarda büyük heyecan yaratan Java'nın popülerliğinden yararlanmak için seçildi. Bu teknik değil, tamamen pazarlamaya dayalı bir karardı.
- **1996 başı:** **Netscape Navigator 2.0**, **JavaScript 1.0** ile birlikte yayımlandı.

### Dilin etkilendiği diller

Eich, yeni dili sıfırdan icat etmedi. Başka dillerden fikirler aldı ve bunları birleştirdi:

| Dil | JavaScript'e kattığı |
| --- | --- |
| Java | Sözdizimi, yani kodun yazılış biçimi: süslü parantezler, `if`, `for`, `while`. Ayrıca `Math` ve `Date` nesnelerinin adları ve davranışları. |
| Scheme | Fonksiyonların sayı ya da metin gibi bir değer olarak kullanılabilmesi (**birinci sınıf fonksiyonlar**) ve bir fonksiyonun, tanımlandığı yerdeki değişkenleri hatırlaması (**kapanış**, **closure**). |
| Self | Nesnelerin bir sınıftan değil, doğrudan başka bir nesneden özellik alması (**prototip tabanlı** nesne modeli). |
| C | İfadelerin ve operatörlerin (`+`, `==`, `&&` gibi) yapısı. |
| Perl, Python | Metin (**string**) ve dizi kullanımıyla ilgili bazı fikirler. Metin içinde desen aramaya yarayan **düzenli ifadeler** (**regular expressions**) de daha sonra Perl'den esinlenerek eklendi. |
| HyperTalk (HyperCard) | Eich'in anlatımına göre `onclick` gibi **olay işleyici** (**event handler**) fikri: "Tıklanınca şunu yap." |

Bu kavramların hepsi ilerleyen bölümlerde ayrıntılı anlatılacak. Şimdilik bilmeniz gereken şudur: JavaScript dışarıdan Java'ya benzer, ama iç işleyişi Scheme ve Self'e çok daha yakındır.

::: tip Aceleyle verilen kararların mirası
On günlük geliştirme süresi, dilin bazı tuhaflıklarını açıklar. Örneğin `typeof null` ifadesi `'object'` sonucunu verir, oysa `null` bir nesne değildir. `==` operatörü, karşılaştırmadan önce değerleri karmaşık kurallarla dönüştürür. Bu davranışlar bugün de değiştirilmeden korunur; çünkü değiştirilirse onlara güvenerek yazılmış milyonlarca eski sayfa bozulur. Bu ilkeye **"web'i bozma"** (**don't break the web**) denir.
:::

## 1996–1999: Tarayıcı savaşları ve standartlaşma

### Microsoft JScript

**Ağustos 1996**'da Microsoft, **Internet Explorer 3.0** ile **JScript** adlı kendi JavaScript uygulamasını yayımladı. JScript, JavaScript'in davranışı incelenerek yeniden yazılmış bir kopyasıydı. Bir ürünün içini görmeden, dışarıdan davranışını inceleyerek yeniden üretmeye **tersine mühendislik** (**reverse engineering**) denir. "JavaScript" adı Sun'ın markası olduğu için Microsoft başka bir ad kullanmak zorundaydı. Aynı tarayıcıda Microsoft'un **VBScript** adlı ikinci bir betik dili de vardı.

İki tarayıcı aynı dilin birbirinden farklı sürümlerini çalıştırınca geliştiriciler sayfalarını her tarayıcı için ayrı ayrı yazmak zorunda kaldı. Sitelerin altında "En iyi Netscape ile görüntülenir" ya da "Internet Explorer için optimize edilmiştir" yazıları belirdi. Netscape ile Microsoft arasındaki bu sert rekabet dönemine **tarayıcı savaşları** (**browser wars**) denir.

### Ecma International'a başvuru

Dilin tek bir şirketin elinde kalmaması ve bütün tarayıcıların aynı kurallara uyması için bir **standart** gerekiyordu. Standart, bir dilin nasıl davranacağını ayrıntılarıyla yazan ve herkesin uymayı kabul ettiği belgedir.

- **Kasım 1996:** Netscape, dili bağımsız bir standart kuruluşu olan **Ecma International**'a sundu. Standardı hazırlamak için **TC39** (**Technical Committee 39**, 39 numaralı teknik kurul) kuruldu. TC39 bugün de dili geliştiren kuruldur.
- **Haziran 1997:** **ECMA-262** standardının 1. baskısı (**ES1**) yayımlandı. "JavaScript" adı başka bir şirketin markası olduğu için standarda **ECMAScript** adı verildi.
- **Haziran 1998:** **ES2**, standardı uluslararası ISO/IEC 16262 standardıyla uyumlu hale getiren küçük bir düzenlemeydi.
- **Aralık 1999:** **ES3**; düzenli ifadeleri, `try`/`catch` ile hata yakalamayı, `switch` ve `do...while` yapılarını, daha gelişmiş metin işlemlerini ve sayı biçimlendirmeyi getirdi. ES3, sonraki on yıl boyunca dilin fiilen kullanılan temeli oldu.

Standart ile dil arasındaki ilişki [JavaScript ve ECMAScript ilişkisi](./javascript-and-ecmascript) konusunda ayrıntılı anlatılır.

### DHTML ve uyumsuz DOM'lar

JavaScript'in sayfayı değiştirebilmesi için sayfadaki öğelere ulaşabilmesi gerekir. Tarayıcının sayfayı JavaScript'e bir nesneler ağacı olarak sunduğu yapıya **DOM** (**Document Object Model**, belge nesne modeli) denir.

1997'de Netscape Navigator 4 ve Internet Explorer 4 ile **Dinamik HTML** (**DHTML**) dönemi başladı. Fikir, JavaScript ve CSS'i birlikte kullanarak sayfayı yeniden yüklemeden değiştirmekti. Ancak iki tarayıcının DOM'ları birbirinden tamamen farklıydı. Aşağıdaki kod, sayfadaki `kutu` adlı bir öğeyi görünür yapmak için o dönemde yazılan tipik koddur:

```js
// 1997-1999 döneminde tarayıcıya göre dallanan tipik kod
if (document.layers) {
  // Netscape 4'teysek
  document.layers['kutu'].visibility = 'show'
} else if (document.all) {
  // Internet Explorer 4 ya da sonrasındaysak
  document.all['kutu'].style.visibility = 'visible'
}
```

Kod önce "Bu tarayıcıda `document.layers` var mı?" diye sorar. Bu nesne yalnızca Netscape 4'te vardı. Yoksa `document.all` nesnesine bakar; o da yalnızca Internet Explorer'da vardı. Aynı tek iş için iki ayrı yol yazmak gerekiyordu: Öğeye ulaşma biçimi de, "görünür" demenin yolu da (`'show'` ve `'visible'`) farklıydı.

W3C bu karmaşayı çözmek için 1998'de **DOM Level 1** standardını yayımladı. Bugün kullandığımız `document.getElementById` bu standarttan gelir. Aynı yıl Netscape, tarayıcısının kaynak kodunu herkese açtı ve bugünkü Firefox'un kökü olan **Mozilla** projesi başladı.

::: tip Akılda tutun
Tarayıcı savaşları, JavaScript'in bir standarda kavuşmasının nedenidir: Dilin kuralları ECMAScript'te (ECMA-262), sayfaya erişim kuralları DOM standardında yazılıdır.
:::

## 2000–2007: Durgunluk, ES4 ve Ajax

### Internet Explorer'ın hakimiyeti

2000'lerin başında Internet Explorer, pazarın yaklaşık %90'ını ele geçirdi. 2001'de çıkan **IE6** yıllarca yerine yenisi gelmeden kullanıldı. Rakibi kalmayan tarayıcıda yenilik yapma baskısı da kalmadı; dil ve tarayıcı yenilikleri neredeyse durdu. Kasım 2004'te Mozilla'nın **Firefox 1.0** tarayıcısı, standartlara uyumu ve sekmeli gezinmesiyle bu durgunluğu kırmaya başladı.

### ES4: İptal edilen sürüm

TC39, 2000'lerde çok iddialı bir **ES4** üzerinde çalıştı. ES4; sınıflar (**classes**), kodu dosyalara bölmeye yarayan modüller, ad alanları (**namespaces**), paketler ve isteğe bağlı **statik tipler** getirecekti. Statik tip, bir değişkenin türünün kod yazılırken belirtilmesi demektir. Adobe'nin Flash için geliştirdiği **ActionScript 3** (2006) ve Microsoft'un **JScript .NET** dili, ES4 taslaklarından etkilendi.

Microsoft ve Yahoo (Douglas Crockford dahil), değişikliklerin web'i bölecek kadar büyük olduğunu savundu ve daha küçük bir **ES3.1** önerdi. Taraflar **Temmuz 2008**'de Oslo'daki bir toplantıda uzlaştı:

- ES4 tamamen **iptal edildi**.
- ES3.1, eski kodu bozmayan küçük bir güncelleme olarak sürdürüldü ve daha sonra **ES5** adıyla yayımlandı.
- Sınıflar ve modüller gibi büyük fikirler, uzun vadeli **"Harmony"** (uyum) gündemine alındı. Bu gündem yıllar sonra ES2015 olarak hayata geçti.

Bu yüzden ECMAScript'in **4. baskısı hiç yoktur**: ES3'ten sonra doğrudan ES5 gelir.

### XMLHttpRequest ve Ajax

O güne kadar sunucudan yeni bir bilgi almak, sayfanın tamamen yenilenmesi demekti. Bunu değiştiren araç **XMLHttpRequest** oldu: JavaScript'in, sayfa olduğu yerde dururken arka planda sunucudan veri istemesini sağlayan bir nesne.

- **1999:** Microsoft'un Outlook Web Access ekibi, e-postaları sayfayı yenilemeden alabilmek için Internet Explorer 5'e XMLHttpRequest'i ekledi. Mozilla (2002), Safari (2004) ve Opera da bunu kendi tarayıcılarına ekledi.
- **2004–2005:** Google'ın **Gmail** (Nisan 2004) ve **Google Maps** (Şubat 2005) uygulamaları bu tekniği yoğun biçimde kullandı. Haritayı sürüklediğinizde sayfa yenilenmiyor, yeni harita parçaları arka planda geliyordu. İnsanlar ilk kez bir web sayfasının masaüstü programı kadar akıcı olabileceğini gördü.
- **18 Şubat 2005:** Jesse James Garrett, "Ajax: A New Approach to Web Applications" adlı makalesiyle bu tekniğe **Ajax** (**Asynchronous JavaScript and XML**) adını verdi. "Asenkron" (**asynchronous**) burada "sonucu beklemeden" demektir: Tarayıcı veriyi isterken kullanıcı sayfayı kullanmaya devam eder. Kullanıcıların içerik ürettiği, etkileşimli sitelerin çağı olan "Web 2.0" dönemi böyle başladı.

### JSON

Sunucu ile tarayıcı veri alışverişi yaparken ortak bir veri biçimine ihtiyaç duyar. Douglas Crockford, 2001 civarında JavaScript'in nesne yazımının sade bir alt kümesini bu iş için önerdi ve json.org sitesiyle yaygınlaştırdı: **JSON** (**JavaScript Object Notation**). Bir kullanıcının JSON ile yazılmış hali şöyle görünür:

```json
{ "ad": "Ada", "yas": 36, "aktif": true }
```

Bu yazım hem insanlar hem programlar için kolay okunur. JSON zamanla, daha ağır ve uzun bir biçim olan XML'in yerini alarak web'de veri alışverişinin standart biçimi oldu. 2009'da ES5 ile dile `JSON.parse` (metni nesneye çevirir) ve `JSON.stringify` (nesneyi metne çevirir) olarak girdi. 2013'te de kendi başına bir standart oldu: **ECMA-404**.

### Kütüphaneler dönemi

Tarayıcılar arasındaki farklar hala büyüktü. Geliştiriciler bu farkları gizleyen **kütüphaneler** (**libraries**) yazdı. Kütüphane, başkalarının sık karşılaşılan işler için yazdığı ve sizin kendi kodunuzda kullanabildiğiniz hazır kod topluluğudur.

| Yıl | Kütüphane | Öne çıkan özelliği |
| --- | --- | --- |
| 2004–2005 | Dojo Toolkit | Kapsamlı bir araç seti ve modül sistemi |
| 2005 | Prototype.js | Dilin yerleşik nesnelerine yeni yetenekler ekleyen yardımcılar |
| 2006 | **jQuery** (John Resig, Ocak 2006) | `$('seçici')` ile kısa ve her tarayıcıda aynı çalışan sayfa işlemleri |
| 2006 | YUI (Yahoo), MooTools | Hazır arayüz bileşenleri |

jQuery'nin vaadi basitti: "Daha az yaz, daha çok yap." Örneğin `$('#kutu').hide()` satırı, kimliği `kutu` olan öğeyi her tarayıcıda gizliyordu; tarayıcıya göre dallanan kodu jQuery sizin yerinize yazıyordu. jQuery 2010'larda web sitelerinin büyük çoğunluğunda kullanılır hale geldi.

Bu dönemin iki önemli gelişmesi daha vardır. 2006'da çıkan **Firebug** eklentisi, tarayıcıda JavaScript hatalarını bulmayı kolaylaştıran ilk yaygın araçlardandı ve bugünkü geliştirici araçlarının (**DevTools**) öncüsü oldu. 2008'de Crockford'un "JavaScript: The Good Parts" kitabı, dilin iyi taraflarını öne çıkararak JavaScript'in ciddi bir dil olarak görülmesine katkıda bulundu.

::: tip Akılda tutun
Ajax, JavaScript'i "sayfaya süs ekleyen dil" olmaktan çıkarıp "uygulama yazılan dil" yaptı. JSON da bu uygulamaların veri dili oldu.
:::

## 2008–2014: Performans devrimi ve sunucu

### V8 ve JIT dönemi

Web uygulamaları büyüdükçe JavaScript'in yavaşlığı bir sorun haline geldi. Kodu çalıştıran **JavaScript motorları** (**JavaScript engines**) o güne kadar kodu çoğunlukla satır satır yorumluyordu.

**2 Eylül 2008**'de Google, **Chrome** tarayıcısını ve onunla birlikte Lars Bak liderliğindeki ekibin Danimarka'nın Aarhus kentinde geliştirdiği **V8** motorunu yayımladı. V8, JavaScript'i yorumlamak yerine çalışma sırasında doğrudan makine koduna derliyordu (**JIT compilation**). Bu sayede dönemin motorlarından kat kat hızlıydı. Diğer tarayıcılar da hızla kendi hızlı motorlarını çıkardı:

- Mozilla: **TraceMonkey** (Firefox 3.5, 2009), ardından JägerMonkey ve IonMonkey
- Apple (WebKit): **SquirrelFish** (2008), ardından SquirrelFish Extreme, pazarlama adıyla **Nitro**

Bu hız yarışı, JavaScript'i büyük uygulamalar yazmaya yetecek kadar hızlı hale getirdi. Motorların iç yapısı [JavaScript Engine](./javascript-engine) konusunda anlatılır.

### ES5 (2009) ve ES5.1 (2011)

ES4'ün iptalinden sonra gelen **ES5**, **Aralık 2009**'da yayımlandı. Getirdiği başlıca yenilikler şunlardır:

- **Katı mod** (**strict mode**): Dosyanın ya da fonksiyonun başına `"use strict"` yazınca dilin hataya açık bazı eski davranışları kapanır ve sessizce geçiştirilen hatalar görünür hale gelir. Ayrıntılar: [Katı mod (Strict Mode)](../02-basic-syntax/strict-mode).
- **Yerleşik JSON desteği**: `JSON.parse` ve `JSON.stringify`.
- Dizilerin elemanları üzerinde kolayca işlem yapmaya yarayan **dizi metotları**: `forEach`, `map`, `filter`, `reduce` gibi.
- Nesneleri daha ayrıntılı denetlemeye yarayan araçlar: `Object.create`, `Object.defineProperty`, okuma ve yazma anında çalışan özellikler (**getter/setter**) ve `Function.prototype.bind`.

**Haziran 2011**'de çıkan ES5.1, standardın metnini ISO standardıyla aynı hale getiren küçük bir güncellemeydi. Sürümlerin ayrıntıları: [ES5, ES6 ve sonrası](./es5-es6-and-beyond).

### Node.js ve npm

- **2009:** Ryan Dahl, V8 motorunu tarayıcının dışına çıkardı ve onu bilgisayardaki dosyalara ve ağa erişebilen bir ortamla birleştirdi: **Node.js**. Node.js'i 8 Kasım 2009'da JSConf EU konferansında tanıttı. Node.js'in en önemli özelliği, dosya okuma ya da ağdan veri bekleme gibi **giriş/çıkış** (**G/Ç**, **I/O**) işlerinde programı durdurmamasıdır. Buna **engellemeyen G/Ç** (**non-blocking I/O**) denir. Böylece tek bir sunucu aynı anda binlerce isteğe yanıt verebiliyordu. Aynı yıl, tarayıcı dışındaki JavaScript için ortak bir modül biçimi arayan **CommonJS** girişimi başladı (`require`, `module.exports`).
- **2010:** Isaac Z. Schlueter, Node.js'in **paket yöneticisi** **npm**'i yayımladı. **Paket** (**package**), başkalarının yazıp paylaştığı ve tek komutla projenize ekleyebildiğiniz hazır koddur. Paket yöneticisi de bu paketleri indiren ve güncelleyen araçtır. npm zamanla dünyanın en büyük yazılım paketi deposu oldu.
- **2014–2015:** Node.js'in yönetimine itiraz eden geliştiriciler, projenin kodunu kopyalayıp **io.js** adıyla ayrı bir proje olarak sürdürdü. Buna **çatallama** (**fork**) denir. 2015'te iki proje **Node.js Foundation** çatısı altında yeniden birleşti. 2019'da bu vakıf, JS Foundation ile birleşerek **OpenJS Foundation** oldu.

Ayrıntılar: [Server-Side JavaScript](./server-side-javascript), [Node.js Runtime](./nodejs-runtime).

### HTML5 ve Flash'ın sonu

O yıllarda tarayıcıda video oynatmak, oyun çalıştırmak ya da zengin animasyonlar göstermek için Adobe Flash gibi **eklentiler** (**plugins**) kurmak gerekiyordu. Eklenti, tarayıcıya sonradan eklenen ve kendi içinde çalışan ayrı bir programdır.

İlk taslağı 2008'de yayımlanan **HTML5**, tarayıcıya bu işleri kendi başına yapma yeteneği kazandırdı: çizim için `canvas`, ses ve video için `audio` ve `video`, tarayıcıda veri saklamak için Web Storage, ağır işleri arka planda yürütmek için Web Workers ve konum bilgisi için Geolocation. Bu API'lerin hepsi JavaScript ile kullanılır. **API** (**Application Programming Interface**), bir programın başka bir programa sunduğu, "beni şu komutlarla kullanabilirsin" diyen arayüzdür. HTML5, Ekim 2014'te W3C tarafından resmi standart (**Recommendation**) olarak onaylandı.

Apple'ın Nisan 2010'da yayımladığı "Thoughts on Flash" mektubu ve iPhone'un Flash'ı hiç desteklememesi, eklentilerin yerini JavaScript ve açık web standartlarının almasını hızlandırdı. Adobe Flash Player'ın desteği 31 Aralık 2020'de sona erdi.

### JavaScript'e derlenen diller ve framework'ler

Uygulamalar büyüdükçe iki yeni araç türü ortaya çıktı:

- **JavaScript'e derlenen diller**: Başka bir sözdizimiyle yazılan ve çalıştırılmadan önce bir araçla JavaScript'e çevrilen diller. Tarayıcı yalnızca JavaScript anladığı için sonunda çalışan yine JavaScript'tir.
- **Framework'ler**: Bir uygulamanın nasıl düzenleneceğini baştan belirleyen hazır iskeletler. Kütüphaneyi siz gerektiğinde çağırırsınız; framework ise uygulamanın genel akışını yönetir ve sizin kodunuzu uygun yerde kendisi çağırır.

| Yıl | Gelişme |
| --- | --- |
| 2009 | **CoffeeScript**: Daha kısa bir sözdizimiyle yazılıp JavaScript'e derlenen dil |
| 2010 | **Backbone.js**, **AngularJS**, Knockout: Tarayıcıda çalışan büyük uygulamaları düzenlemeye yarayan ilk popüler framework'ler |
| 2011 | Ember.js; Google'ın Dart dili |
| Ekim 2012 | **TypeScript** (Microsoft): JavaScript'e tip bildirimi ekleyen ve JavaScript'e derlenen dil |
| 2013 | **React** (Facebook, Mayıs 2013); Mozilla'nın asm.js'i; Atom Shell (sonradan **Electron**) |
| 2014 | **Vue.js** (Evan You, Şubat 2014); **6to5** derleyicisi (sonradan **Babel**) |

Bu araçların bir kısmı (TypeScript, React, Vue, Electron, Babel) bugün de yaygın biçimde kullanılır. TypeScript'in JavaScript ile ilişkisi [JavaScript ve TypeScript ilişkisi](./javascript-and-typescript) konusunda anlatılır.

::: tip Akılda tutun
V8 (2008) JavaScript'i hızlandırdı, Node.js (2009) onu tarayıcının dışına çıkardı, npm (2010) de herkesin kodunu paylaşabileceği bir ekosistem kurdu.
:::

## 2015 ve sonrası: Modern JavaScript

### ES2015 (ES6) ve yıllık sürümler

**Haziran 2015**'te yayımlanan **ES2015**, dilin tarihindeki en büyük güncellemedir. Standardın 6. baskısı olduğu için yaygın olarak **ES6** diye de anılır. Harmony gündeminde yıllarca bekleyen fikirler bu sürümle dile girdi. Başlıcaları şunlardır:

- Değişken tanımlamanın yeni ve daha güvenli yolları: `let` ve `const`
- Fonksiyon yazmanın kısa bir yolu: ok fonksiyonları (**arrow functions**, `=>`)
- Sınıflar (`class`) ve kodu dosyalara bölmeye yarayan modüller (`import`/`export`)
- Sonucu daha sonra gelecek işleri temsil eden `Promise`
- İçine değişken yerleştirilebilen şablon metinleri (**template literals**)
- Nesnelerden ve dizilerden değerleri tek satırda çıkarmaya yarayan **yapı bozma** (**destructuring**)
- Yeni veri yapıları (`Map`, `Set`) ve `Symbol`, `Proxy`, üreteçler (**generators**) gibi ileri düzey araçlar

Bu listedeki kavramların hepsini şimdi anlamanız beklenmiyor; her biri ilerleyen bölümlerde ayrıntılı anlatılacak. Bugün "modern JavaScript" denince büyük ölçüde ES2015 ve sonrasında yazılan kod kastedilir.

ES2015 ile TC39 çalışma biçimini de değiştirdi. Yıllarca biriktirilen büyük sürümler yerine **her yıl haziranda** yeni bir sürüm yayımlamaya başladı. Sürümler de baskı numarası yerine yayımlandıkları yılla adlandırıldı: ES2016, ES2017 ve bugünkü ES2026'ya kadar. Bu modelde yeni bir özellik önerisi, olgunlaşınca bir sonraki yılın sürümüne girer. Süreç [ECMAScript nedir?](./what-is-ecmascript) konusunda anlatılır.

Yeni sürümler yayımlansa da eski tarayıcılar onları hemen anlamaz. Bu boşluğu iki araç türü doldurdu. **Babel** gibi **transpiler**'lar, modern kodu eski tarayıcıların anlayacağı ES5 koduna çevirdi. **webpack** gibi **paketleyiciler** (**bundlers**) de onlarca modül dosyasını tarayıcıya gönderilecek birkaç dosyada birleştirdi.

### Ekosistemden önemli olaylar

| Tarih | Olay |
| --- | --- |
| Mart 2016 | **left-pad** olayı: Bir geliştiricinin 11 satırlık paketini npm'den kaldırması, bu pakete dolaylı olarak bağlı binlerce projenin derlenmesini durdurdu. Başkalarının paketlerine bağımlı olmanın riskleri ilk kez geniş çapta tartışıldı. |
| 2017 | **async/await** (ES2017) beklemeli kodu adım adım okunur kıldı. Tarayıcıda C, C++ ya da Rust ile yazılmış kodu hızlıca çalıştırmaya yarayan **WebAssembly**, dört büyük tarayıcıda kullanılabilir oldu. |
| Haziran 2018 | Ryan Dahl, "10 Things I Regret About Node.js" (Node.js hakkında pişman olduğum 10 şey) konuşmasında yeni çalışma ortamı **Deno**'yu tanıttı. |
| Ocak 2020 | Microsoft, Chrome'un açık kaynak temeli Chromium üzerine kurulu yeni **Edge**'i yayımladı ve kendi motoru Chakra'yı tarayıcıda kullanmayı bıraktı. |
| Mayıs 2020 | **Deno 1.0** |
| 2020 | **Vite** ve **esbuild** ile çok daha hızlı geliştirme araçları dönemi başladı. |
| Haziran 2022 | Microsoft, **Internet Explorer 11**'in desteğini sonlandırdı. |
| Temmuz 2022 | JavaScriptCore motorunu kullanan yeni çalışma ortamı **Bun**, beta olarak duyuruldu. 1.0 sürümü Eylül 2023'te çıktı. |
| 2023 | Tarayıcı üreticilerinin de katıldığı bir çalışma grubu, bir özelliğin bütün büyük tarayıcılarda güvenle kullanılabileceğini gösteren **Baseline** etiketini başlattı. |
| Ekim 2024 | **Deno 2.0** |
| Kasım 2024 | Deno şirketi, "JavaScript" markasının iptali için ABD Patent ve Marka Ofisi'ne başvurdu. Ayrıntılar: [JavaScript nedir?](./what-is-javascript#isim-ve-marka) |
| Mart 2025 | Microsoft, TypeScript derleyicisini daha hızlı çalışması için Go diline taşıma çalışmasını duyurdu. |
| Eylül 2025 | npm'de geniş çaplı **tedarik zinciri saldırıları** yaşandı: Saldırganlar, ele geçirdikleri hesaplar üzerinden çok kullanılan paketlere zararlı kod ekledi. Bunlara kendi kendini yayan "Shai-Hulud" solucanı da dahildi. |
| Haziran 2026 | **ES2026** (17. baskı) Ecma Genel Kurulu'nda onaylandı. |

::: tip Akılda tutun
2015'ten beri JavaScript'in yeni bir sürümü her yıl haziranda yayımlanır ve sürümler yılla adlandırılır. ES6 ile ES2015 aynı sürümün iki adıdır.
:::

## Tarihte öne çıkan kişiler

| Kişi | Katkısı |
| --- | --- |
| Brendan Eich | JavaScript'in yaratıcısı; ilk JavaScript motorunun (sonradan SpiderMonkey) yazarı; Mozilla'nın kurucularından |
| Marc Andreessen | Mosaic tarayıcısının geliştiricilerinden ve Netscape'in kurucularından |
| Douglas Crockford | JSON'u yaygınlaştırdı; kod denetleme aracı JSLint'in ve "JavaScript: The Good Parts" kitabının yazarı |
| Jesse James Garrett | "Ajax" terimini ortaya attı |
| John Resig | jQuery'nin yaratıcısı |
| Lars Bak | V8 motorunu geliştiren ekibin lideri |
| Ryan Dahl | Node.js (2009) ve Deno (2018) çalışma ortamlarının yaratıcısı |
| Isaac Z. Schlueter | npm'in yaratıcısı |
| Anders Hejlsberg | TypeScript'in baş tasarımcısı; daha önce Turbo Pascal, Delphi ve C# dillerini de tasarladı |
| Allen Wirfs-Brock | ES5 ve ES2015 baskılarının editörlerinden |

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Tarayıcı | Browser | Web sayfalarını açıp gösteren program. |
| Sunucu | Server | Sayfaları ve verileri saklayıp isteyenlere gönderen bilgisayar. |
| Tarayıcı savaşları | Browser wars | 1990'ların sonunda Netscape ile Microsoft arasındaki pazar rekabeti. |
| Tersine mühendislik | Reverse engineering | Bir ürünü, dışarıdan davranışını inceleyerek yeniden üretmek. |
| Standart | Standard | Bir teknolojinin nasıl davranacağını yazan ve herkesin uymayı kabul ettiği belge. |
| Belge nesne modeli | Document Object Model (DOM) | Tarayıcının sayfayı JavaScript'e bir nesneler ağacı olarak sunduğu yapı. |
| Dinamik HTML | Dynamic HTML (DHTML) | JavaScript, CSS ve DOM'u birlikte kullanarak sayfayı yenilemeden değiştirme yaklaşımı. |
| Ajax | Asynchronous JavaScript and XML | Sayfayı yenilemeden sunucuyla arka planda veri alışverişi. |
| JSON | JavaScript Object Notation | JavaScript nesne yazımından türeyen, metin tabanlı veri biçimi. |
| Kütüphane | Library | Kendi kodunuzda gerektiğinde çağırdığınız hazır kod topluluğu. |
| Framework | Framework | Uygulamanın düzenini belirleyen ve sizin kodunuzu uygun yerde çağıran hazır iskelet. |
| Anında derleme | Just-in-time (JIT) compilation | Kodun program çalışırken makine koduna çevrilmesi. |
| Engellemeyen G/Ç | Non-blocking I/O | Dosya ya da ağ işlemini beklerken programın durmaması. |
| Paket yöneticisi | Package manager | Hazır kod paketlerini indiren, güncelleyen ve projeye ekleyen araç. |
| Çatallama | Fork | Bir projenin kaynak kodunu kopyalayıp ayrı bir proje olarak sürdürmek. |
| Eklenti | Plugin | Tarayıcıya sonradan eklenen Flash, Java applet'i gibi ayrı çalışma ortamları. |
| API | Application Programming Interface | Bir programın başka programlara sunduğu kullanım arayüzü. |
| Transpiler | Transpiler | Bir dildeki ya da sürümdeki kodu başka bir dile ya da sürüme çeviren araç. |
| Paketleyici | Bundler | Modül dosyalarını tarayıcıya gönderilecek birkaç dosyada birleştiren araç. |
| Tedarik zinciri saldırısı | Supply chain attack | Bir uygulamaya, kullandığı paketler üzerinden zararlı kod sokma. |

## Özet

::: tip Özet
- JavaScript, 1995'te Netscape'te Brendan Eich tarafından yaklaşık on günde yazıldı. Adı Mocha → LiveScript → JavaScript olarak değişti; son ad bir pazarlama kararıydı.
- Sözdizimini Java'dan, fonksiyon anlayışını Scheme'den, nesne modelini Self'ten aldı. Aceleyle verilen kararlar "web'i bozma" ilkesi yüzünden bugün de korunur.
- Microsoft'un JScript'i tarayıcı savaşlarını kızıştırdı. Netscape dili Ecma'ya sundu ve 1997'de ECMA-262 (ES1) yayımlandı; standardın adı marka sorunu yüzünden ECMAScript oldu.
- ES3 (1999) on yıl boyunca temel kaldı. İddialı ES4 2008'de iptal edildi; bu yüzden 4. baskı yoktur ve ES3'ten sonra ES5 (2009) gelir.
- Ajax (2005), jQuery (2006) ve JSON, JavaScript'i uygulama geliştirme diline dönüştürdü.
- V8 (2008) performans yarışını başlattı. Node.js (2009) ve npm (2010) JavaScript'i sunucuya taşıdı.
- ES2015 (ES6) en büyük güncellemedir. O yıldan beri her haziran yeni bir sürüm yayımlanır; en son sürüm ES2026'dır.
:::

## Kaynaklar

- [Allen Wirfs-Brock, Brendan Eich: "JavaScript: The First 20 Years" (HOPL IV, 2020)](https://dl.acm.org/doi/10.1145/3386327)
- [Ecma International: ECMA-262](https://ecma-international.org/publications-and-standards/standards/ecma-262/)
- [Jesse James Garrett: Ajax: A New Approach to Web Applications](https://web.archive.org/web/2008/http://www.adaptivepath.com/ideas/essays/archives/000385.php)
- [V8 blog](https://v8.dev/blog)
- [Node.js: About](https://nodejs.org/en/about)
- [MDN: JavaScript technologies overview](https://developer.mozilla.org/docs/Web/JavaScript/JavaScript_technologies_overview)
