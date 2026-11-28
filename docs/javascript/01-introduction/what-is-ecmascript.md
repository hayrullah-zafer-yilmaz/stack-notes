---
title: ECMAScript nedir?
description: Ecma International, ECMA-262 şartnamesi, ilgili standartlar, TC39 komitesi, öneri aşamaları, Test262, yıllık sürüm döngüsü ve şartname okumaya giriş.
---

# ECMAScript nedir?

**ECMAScript**, JavaScript dilinin kurallarını yazılı olarak tanımlayan uluslararası standarttır. Hangi sözcüklerin dilde anlamı olduğunu, hangi veri tiplerinin bulunduğunu, kodun nasıl çalıştırılacağını ve dille birlikte hazır gelen nesneleri (`Array`, `Math`, `JSON` gibi) bu standart belirler.

Standardın resmi belge numarası **ECMA-262**'dir. Belgeyi **Ecma International** adlı kuruluş yayımlar, kuruluşun **TC39** adlı teknik komitesi de yazar. Chrome'daki V8 ya da Firefox'taki SpiderMonkey gibi JavaScript motorları (kodu okuyup çalıştıran programlar) bu belgeye göre yazılır. Bu yüzden aynı kod her tarayıcıda aynı sonucu verir.

Bu sayfa standardı kimin, hangi süreçle geliştirdiğini ve şartnamenin nasıl okunduğunu anlatır. JavaScript ile ECMAScript arasındaki farkı henüz okumadıysanız önce [JavaScript ve ECMAScript ilişkisi](./javascript-and-ecmascript) sayfasına bakın.

::: info Bu konuda
- Ecma International'ın kökeni ve yayımladığı diğer standartlar
- ECMA-262'nin içeriği, yaşayan taslak ve yıllık baskılar
- İlgili standartlar: ECMA-402, ECMA-404, ECMA-414, ECMA-419, ECMA-426 ve ISO karşılıkları
- TC39 komitesi: üyeler, toplantılar, oy birliği ve çalışma grupları
- Öneri aşamaları: 0, 1, 2, 2.7, 3 ve 4
- Test262 ve yıllık sürüm döngüsü
- Şartnameyi okumaya giriş: soyut işlemler, iç yuvalar, realm ve diğer kavramlar
:::

## Ecma International

**Ecma International**, 1961'de İsviçre'nin Cenevre şehrinde **ECMA** (**European Computer Manufacturers Association**, Avrupa Bilgisayar Üreticileri Derneği) adıyla kuruldu. Kuruluş 1994'te adını **Ecma International** olarak değiştirdi. Amaç, artık yalnızca Avrupalı üreticileri temsil etmediğini göstermekti. Bu tarihten sonra "Ecma" bir kısaltma değil, özel addır; bu yüzden büyük harflerle değil, "Ecma" diye yazılır.

Ecma, bilgi ve iletişim teknolojileri alanında standartlar üretir. Tanınmış Ecma standartlarından bazıları şunlardır:

| Numara | Konu |
| --- | --- |
| ECMA-119 | CD-ROM dosya sistemi (ISO 9660 olarak da bilinir) |
| **ECMA-262** | **ECMAScript dili** |
| ECMA-334 | C# dili |
| ECMA-335 | Common Language Infrastructure (.NET'in temeli) |
| ECMA-376 | Office Open XML (`.docx`, `.xlsx` biçimleri) |
| ECMA-402 | ECMAScript Uluslararasılaştırma API'si (`Intl`) |
| ECMA-404 | JSON veri değişim biçimi |
| ECMA-408 | Dart dili |

Ecma'da işler **teknik komiteler** (**Technical Committee**, TC) aracılığıyla yürür. Her komite bir konudan sorumludur:

- **TC39**: ECMAScript dili.
- **TC53**: Gömülü sistemler, yani mikrodenetleyici gibi küçük cihazlar için ECMAScript API'leri (ECMA-419).
- **TC55** (**WinterTC**): Node.js, Deno gibi sunucu tarafı JavaScript çalışma zamanlarının (**runtime**) ortak API'leri.

## ECMA-262: dilin şartnamesi

**Şartname** (**specification**, kısaca **spec**), bir şeyin nasıl davranması gerektiğini kesin ve ayrıntılı olarak tarif eden teknik belgedir. ECMA-262 de JavaScript motorlarının uyması gereken kuralları içeren, yüzlerce sayfalık böyle bir belgedir. İçeriği kabaca şöyle bölümlenir:

| Bölüm | İçerik | Örnek |
| --- | --- | --- |
| Gösterim kuralları | Şartnamenin kendi yazım dilinin nasıl okunacağı | Dil bilgisi gösterimi, algoritma adımları |
| Veri tipleri ve değerler | Dilin tipleri ve yalnızca şartnamede kullanılan tipler | Undefined, Null, Boolean, String, Symbol, Number, BigInt, Object |
| Soyut işlemler | Şartnamenin kendi iç fonksiyonları | `ToPrimitive`, `ToNumber`, `ToString`, `ToBoolean` |
| Yürütülebilir kod ve bağlamlar | Kodun nasıl çalıştırıldığı | Execution context, Environment Record, Realm, Job |
| Sıradan ve egzotik nesneler | Nesnelerin iç davranışları | `[[Get]]`, `[[Set]]`, dizi ve Proxy nesnelerinin özel davranışları |
| Sözcük dil bilgisi | Kaynak kodun parçalara ayrılması | Belirteçler (**token**), yorumlar, otomatik noktalı virgül ekleme (**ASI**) |
| Sözdizimi ve anlam | İfadeler, deyimler, fonksiyonlar, sınıflar, modüller | `if`, `for`, `class`, `import` |
| Yerleşik nesneler | Dille birlikte hazır gelen kütüphane | `Object`, `Function`, `Array`, `String`, `Promise`, `Map`, `Proxy`, `JSON`, `Math` |
| Ek B | Yalnızca tarayıcılar için tutulan eski özellikler | `escape`, `__proto__`, `substr` |

Bu tablodaki terimlerin çoğu, bu sayfanın sonundaki "Şartnameyi okumak" bölümünde açıklanır. Şimdilik bilmeniz gereken şu: Şartname, dilin hem görünen yüzünü (yazdığınız kod) hem de görünmeyen yüzünü (motorun o kodu nasıl çalıştıracağı) tarif eder.

### Yaşayan taslak ve yıllık baskılar

ECMA-262'nin iki biçimi vardır:

- **Yaşayan taslak** (**living draft**): [tc39.es/ecma262](https://tc39.es/ecma262/) adresinde bulunan, sürekli güncellenen metindir. Bir öneri kabul edildiğinde (Aşama 4'e ulaştığında) kısa süre içinde bu metne eklenir. Kaynağı [github.com/tc39/ecma262](https://github.com/tc39/ecma262) deposundadır ve **ecmarkup** adlı bir biçimlendirme diliyle yazılır.
- **Yıllık baskı** (**edition**): Her yıl Haziran'da yayımlanan, dondurulmuş resmi sürümdür. Bugün itibarıyla en son baskı **17. baskı, yani ECMAScript 2026**'dır. Ecma Genel Kurulu bu baskıyı 30 Haziran 2026'da onayladı.

Pratikte motor geliştiricileri ve araç yazarları yaşayan taslağı izler. Yıllık baskı ise "şu tarihte standart buydu" diyebilmek için tutulan resmi bir kayıttır.

::: tip Akılda tutun
Dilin güncel hali her zaman yaşayan taslaktır. "ES2026" gibi yıllık baskılar, o taslağın belli bir andaki fotoğrafıdır.
:::

## İlgili standartlar

ECMA-262 tek başına değildir. JavaScript'in parçası saydığımız bazı özellikler kardeş standartlarda tanımlanır:

| Standart | Kapsam | İlk baskı | Notlar |
| --- | --- | --- | --- |
| **ECMA-262** | ECMAScript dili | 1997 | Ana şartname |
| **ECMA-402** | Uluslararasılaştırma (**internationalization**, i18n) API'si: tarihleri, sayıları ve metinleri dile ve ülkeye göre biçimlendiren `Intl.DateTimeFormat`, `Intl.NumberFormat`, `Intl.Collator`, `Intl.PluralRules`, `Intl.Segmenter` | 2012 | Her yıl ECMA-262 ile birlikte yeni baskısı çıkar |
| **ECMA-404** | JSON metin biçiminin sözdizimi | 2013 | IETF'in RFC 8259 belgesiyle uyumludur. `JSON.parse` ve `JSON.stringify` fonksiyonları ise ECMA-262'de tanımlıdır |
| **ECMA-414** | ECMAScript şartname paketi (**specification suite**) | 2015 civarı | Hangi belgelerin ECMAScript'in resmi parçası olduğunu listeler |
| **ECMA-419** | Gömülü sistemler için ECMAScript API'leri (TC53) | 2021 | Mikrodenetleyicilerde dosya, ağ ve donanım pinlerine (GPIO) erişim |
| **ECMA-426** | Kaynak haritaları (**source maps**): sıkıştırılmış ya da dönüştürülmüş kodu, hata ayıklarken asıl kaynak koda eşleyen dosyalar | 2024 | TC39'un TG4 grubu hazırladı |
| **ISO/IEC 16262** | ECMA-262'nin ISO karşılığı | 1998 | Son baskısı (2011) ES5.1 ile aynıdır |
| **ISO/IEC 22275** | ECMAScript şartname paketinin ISO karşılığı | 2018 | ECMA-414'e karşılık gelir |

::: tip ES2 ve ES5.1 neden var?
ES2 (1998) ve ES5.1 (2011) yeni özellik getirmedi. İkisi de ECMA-262'yi ISO/IEC 16262 ile birebir aynı hale getirmek için yapılmış düzenleme baskılarıdır.
:::

## TC39

**TC39** (**Technical Committee 39**), ECMAScript'i geliştiren Ecma komitesidir. Dile hangi özelliğin ekleneceğine bu komite karar verir.

### Kimler katılır?

- **Üye kuruluşların delegeleri** (**delegate**): Tarayıcı üreticileri (Google, Mozilla, Apple, Microsoft), büyük yazılım şirketleri (Meta, Bloomberg, Salesforce, Shopify gibi), JavaScript motorlarına katkı veren Igalia gibi danışmanlık şirketleri ve daha küçük şirketler.
- **Davetli uzmanlar** (**invited expert**): Bir kuruluşa bağlı olmayan ama alanında uzman kişiler.
- **Editörler** (**editor**): Şartname metninin bütünlüğünden sorumlu küçük bir grup. Önerilerin metnini gözden geçirir, şartnameye ekler ve yıllık baskıyı hazırlar.

### Nasıl karar verir?

- TC39 yılda yaklaşık **altı genel toplantı** (**plenary**) yapar. Toplantılar genellikle iki ayda bir yapılır ve üç-dört gün sürer. Bir kısmı uzaktan, bir kısmı yüz yüze gerçekleşir.
- Kararlar oylamayla değil **oy birliğiyle** (**consensus**) alınır. Bir öneri ancak toplantıdaki hiçbir delege itiraz etmezse bir sonraki aşamaya geçer. Tek bir delegenin gerekçeli itirazı bile bir öneriyi durdurabilir.
- Toplantı notları herkese açıktır: [github.com/tc39/notes](https://github.com/tc39/notes).
- Bütün öneriler GitHub'da, herkesin görebileceği biçimde geliştirilir: [github.com/tc39/proposals](https://github.com/tc39/proposals).

Oy birliği yavaş bir yöntemdir, ama bilinçli bir tercihtir. Dile giren bir özellik bir daha neredeyse hiç çıkarılamaz. Bu yüzden komite, yanlış bir özelliği eklemektense iyi bir özelliği geciktirmeyi göze alır.

### Çalışma grupları

TC39'un içinde belirli konular üzerinde çalışan görev grupları (**task group**, TG) vardır:

| Grup | Konu |
| --- | --- |
| TG1 | ECMAScript dili (ECMA-262); komitenin ana gövdesi |
| TG2 | Uluslararasılaştırma (ECMA-402) |
| TG3 | Güvenlik |
| TG4 | Kaynak haritaları (ECMA-426) |
| TG5 | Programlama dili standardizasyonu üzerine deneyler ve araştırma |

## Öneri süreci: aşamalar

Dile yeni bir özellik eklemek için bir **öneri** (**proposal**) hazırlanır. Öneriyi komitede savunan ve yürüten kişiye **şampiyon** (**champion**) denir. Öneri aşağıdaki **aşamalardan** (**stages**) sırayla geçer ve her geçiş komitenin oy birliğini gerektirir.

<Tc39StagesDiagram />

| Aşama | Adı | Bu aşamaya geçmek için ne gerekir? | Bu aşamada ne olur? |
| --- | --- | --- | --- |
| 0 | Strawperson (fikir) | Hiçbir şey; bir TC39 üyesinin fikri olması yeterli | Fikir tartışılır |
| 1 | Proposal (öneri) | Bir şampiyon; yazılı bir sorun tanımı, çözüm taslağı ve örnekler; olası zorlukların belirlenmesi | Komite, sorunun çözülmeye değer olduğunu kabul eder. Tasarım hala büyük ölçüde değişebilir |
| 2 | Draft (taslak) | Sözdiziminin ve davranışın şartname diliyle yazılmış ilk taslağı | Komite, özelliğin dile gireceğini bekler; ayrıntılar değişebilir |
| 2.7 | Approved in principle (ilke olarak onaylı) | Şartname metninin tamamlanması; atanan gözden geçirenlerin ve editörlerin onayı | Tasarım biter, Test262 testleri yazılır |
| 3 | Candidate (aday) | Test262 testlerinin eklenmiş olması | Motorlar özelliği uygular, çoğu zaman önce bir ayarın arkasında. Öneri artık yalnızca uygulamada çıkan ciddi sorunlar yüzünden değişir |
| 4 | Finished (tamamlandı) | Testleri geçen en az iki uyumlu uygulama; gerçek kullanım deneyimi; şartnameye eklenecek değişikliğin editörlerce onaylanması | Öneri yaşayan taslağa eklenir ve bir sonraki yıllık baskıda yayımlanır |

Aşama 2.7, 2023–2024 döneminde eklenen bir ara aşamadır. Eskiden "testleri yazmak" işi Aşama 3'ün içindeydi. Artık test yazımı ayrı bir aşamaya ayrıldı. Böylece motorlar bir özelliği uygulamaya başladığında testleri de hazır olur.

Bir öneri her aşamada geri çekilebilir (**withdrawn**) ya da uzun süre bekletilebilir. Aşamalar bir özelliğin ne kadar olgun olduğunu gösterir. Yıl numarası ise yalnızca hangi baskıda yayımlandığını söyler.

### İki örnek yolculuk

| Özellik | Yolculuk | Yayımlandığı baskı |
| --- | --- | --- |
| İsteğe bağlı zincirleme (**optional chaining**, `a?.b`) | 2017'de Aşama 1, Aralık 2019'da Aşama 4 | ES2020 |
| `Temporal` (yeni tarih ve saat API'si) | 2017'de Aşama 1, Mart 2021'de Aşama 3, Mart 2026'da Aşama 4 | ES2027'de bekleniyor |

`Temporal`'ın Aşama 3'ten Aşama 4'e geçmesi beş yıl sürdü. Çünkü bu çok büyük bir API'ydi ve Aşama 3'te tarayıcıların onu uygulaması, gerçek kullanımdan çıkan sorunların da düzeltilmesi gerekiyordu.

::: warning Aşama 2 ve altındaki önerileri gerçek projelerde kullanmayın
Bu aşamalardaki öneriler büyük ölçüde değişebilir ya da tamamen terk edilebilir. Babel gibi araçlarla erken önerileri denemek mümkündür, ama yazdığınız kod ileride geçersiz hale gelebilir. Üretim kodunda (gerçek kullanıcıların çalıştırdığı kodda) en az Aşama 3, tercihen Aşama 4 olmuş ve hedef ortamlarınızda desteklenen özellikleri kullanın.
:::

::: warning Aşama 3 "her yerde var" demek değildir
Aşama 3, bir özelliğin tasarımının bittiğini gösterir; motorların onu kullanıcılara sunduğunu göstermez. Bir motor Aşama 3'teki bir özelliği aylarca bir ayarın arkasında, varsayılan olarak kapalı tutabilir. Desteği her zaman özellik özellik denetleyin: [JavaScript sürümleri](./versions).
:::

## Test262

**Test262**, ECMAScript'in resmi **uyumluluk test paketidir** (**conformance test suite**). Bir motorun şartnameye ne kadar uyduğunu ölçer. [github.com/tc39/test262](https://github.com/tc39/test262) deposunda bulunur ve şartnamedeki kuralları tek tek sınayan on binlerce küçük JavaScript dosyasından oluşur.

- Bir önerinin Aşama 3'e geçebilmesi için testlerinin Test262'ye eklenmiş olması gerekir.
- Motorlar Test262'yi kendi test altyapılarında sürekli çalıştırır.
- [test262.fyi](https://test262.fyi) sitesi, motorların hangi testleri geçtiğini karşılaştırmalı olarak gösterir.

Bir Test262 testi şuna benzer:

```js
/*---
esid: sec-array.prototype.at
description: Negatif indeks dizinin sonundan sayılır
features: [Array.prototype.at]
---*/

var dizi = [1, 2, 3];
assert.sameValue(dizi.at(-1), 3, 'at(-1) son öğeyi döndürmeli');
assert.sameValue(dizi.at(5), undefined, 'aralık dışı indeks undefined döndürmeli');
```

En üstteki yorum bloğu testin künyesidir: Şartnamenin hangi bölümünü sınadığını (`esid`), neyi sınadığını (`description`) ve hangi özelliğe ihtiyaç duyduğunu (`features`) söyler. Alttaki `assert.sameValue(gerçek, beklenen, mesaj)` satırları da "bu ifadenin sonucu şu olmalı" der. Sonuç beklenenden farklıysa test başarısız olur.

## Yıllık sürüm döngüsü

ES2015'ten beri ECMAScript her yıl yeni bir baskıyla güncellenir. Döngü kabaca şöyle işler:

1. Yıl boyunca öneriler Aşama 4'e ulaştıkça yaşayan taslağa eklenir.
2. Yılın ilk aylarında editörler o yılın baskısını **dondurur**. O ana kadar Aşama 4'e ulaşmış öneriler baskıya girer, sonra gelenler bir sonraki yıla kalır.
3. Ecma'nın telif ücretsiz kullanım (**royalty-free**) politikası gereği, üyelere itiraz için yaklaşık iki aylık bir inceleme süresi tanınır. Bu süre, hiçbir üyenin baskıdaki bir özellik için sonradan patent ya da telif hakkı talep etmemesini güvenceye alır.
4. **Ecma Genel Kurulu** (**General Assembly**) baskıyı Haziran'da onaylar ve yayımlar.

Bu yüzden Mart 2026'da Aşama 4'e ulaşan `Temporal`, 30 Haziran 2026'da onaylanan ES2026'ya yetişemedi ve ES2027'de bekleniyor.

::: tip Yıllık döngünün faydası
ES2015'ten önce bir baskının hazırlanması yıllar sürüyordu. Tek bir tartışmalı özellik bütün sürümü geciktirebiliyordu; ES4 bu yüzden hiç çıkamadı. Yıllık "tren" modelinde hazır olan özellik o yılın trenine biner, hazır olmayan bir sonrakini bekler. Hiçbir özellik ötekileri bekletmez. Ayrıntılar: [ES5, ES6 ve sonrası](./es5-es6-and-beyond).
:::

## Şartnameyi okumak

::: info Bu bölüm ileri düzeydir
JavaScript öğrenmeye yeni başladıysanız bu bölümü ilk okumada atlayabilirsiniz. Burada amaç şartnameyi şimdi okumanız değil, ileride bir davranışın "neden böyle" olduğunu merak ettiğinizde nereye bakacağınızı bilmenizdir.
:::

ECMA-262 bir ders kitabı değil, bir **şartnamedir**. Öğretmeyi değil, motor yazanlar için kesin ve eksiksiz olmayı hedefler. Yine de temel kavramlarını bilmek, JavaScript'in ilk bakışta tuhaf görünen davranışlarının nedenini anlamanızı sağlar.

### Dil tipleri ve şartname tipleri

Şartname iki tür tip kullanır:

- **Dil tipleri** (**language types**): Kodunuzda kullandığınız değerlerin tipleridir: Undefined, Null, Boolean, String, Symbol, Number, BigInt ve Object.
- **Şartname tipleri** (**specification types**): Yalnızca şartnamenin içinde, algoritmaları anlatmak için kullanılan kavramlardır. List, Record, Completion Record, Environment Record bunlardan bazılarıdır. Bunlara kodunuzdan doğrudan erişemezsiniz. Bir yemek tarifindeki "orta ateş" gibi düşünün: Tarifi anlatmak için gereklidir, ama tabakta görünmez.

### Temel kavramlar

Şartnameyi açtığınızda en sık karşılaşacağınız kavramlar şunlardır. Her birinin İngilizce adını da veriyoruz, çünkü şartnamede bu adlarla geçerler.

**Soyut işlem** (**abstract operation**): Şartnamenin kendi iç fonksiyonudur. Kodunuzdan çağrılamaz, ama etkisini her yerde görürsünüz. Örneğin `ToNumber` bir değeri sayıya, `ToString` string'e, `ToBoolean` doğru/yanlış değerine çevirir. `ToPrimitive` ise bir nesneyi sayı ya da string gibi basit bir değere indirger. `'5' * 2` işleminin `10` vermesinin nedeni, `*` operatörünün iki tarafa da `ToNumber` uygulamasıdır.

**İç yuva** (**internal slot**) ve **iç metot** (**internal method**): Her nesnenin kodla doğrudan erişemediğiniz gizli verileri ve gizli davranışları vardır. Şartname bunları çift köşeli parantezle yazar. Örneğin `[[Prototype]]` yuvası, nesnenin özellik miras aldığı nesneyi tutar. Chrome konsolunda bir nesneyi açtığınızda gördüğünüz `[[Prototype]]` satırı buradan gelir. `[[Get]]` ve `[[Set]]` iç metotları ise bir özellik okunduğunda ya da yazıldığında ne olacağını tanımlar. `Proxy` nesneleri bu iç metotlara araya girmenizi sağlar.

**Tamamlanma kaydı** (**Completion Record**): Şartnamedeki her adım bir sonuç üretir. Bu sonuç ya normal bir değerdir ya da `throw` (hata), `return`, `break`, `continue` gibi akışı değiştiren bir durumdur. Algoritmalarda bir adımın önündeki **`?`** işareti "burada hata çıkarsa hemen yukarı ilet", **`!`** işareti ise "burada hata çıkamaz" demektir.

**Yürütme bağlamı** (**execution context**): O anda çalışan kodun durumudur: hangi fonksiyonun çalıştığı, hangi değişkenlerin görünür olduğu, `this`'in değeri. Bir fonksiyon başka bir fonksiyonu çağırdığında yeni bir bağlam oluşur ve öncekinin üstüne konur. Bağlamların üst üste dizildiği bu yığın, hata mesajlarında gördüğünüz **çağrı yığınının** (**call stack**) şartnamedeki karşılığıdır.

**Ortam kaydı** (**Environment Record**): Bir **kapsamdaki** (**scope**), yani kodun belirli bir bölgesindeki değişken adlarını ve değerlerini tutan yapıdır. Her fonksiyon çağrısının, her bloğun ve her modülün kendi ortam kaydı olabilir. Bir fonksiyonun, kendisini çevreleyen kapsamdaki değişkenleri hatırlamasına **kapanış** (**closure**) denir; kapanışlar bu kayıtlar sayesinde çalışır. Kapanışlar ilerleyen bölümlerde anlatılacak.

**Realm**: Kendi global nesnesi ve kendi yerleşik nesneleri (kendi `Array`'i, kendi `Object`'i…) olan bağımsız bir JavaScript dünyasıdır. Bir sayfanın içindeki her `iframe` ve her Web Worker ayrı bir realm'dir. Aşağıdaki Örnek 3 bunun neden önemli olduğunu gösterir.

**Agent**: Kodu çalıştıran bağımsız bir yürütücüdür. Her agent'ın kendi yürütme bağlamı yığını vardır ve aynı anda yalnızca tek bir iş parçacığında (**thread**) çalışır. Tarayıcıda ana sayfa bir agent'tır, her Web Worker da ayrı bir agent'tır.

**İş** (**Job**): Başka hiçbir kod çalışmıyorken başlatılan bir hesaplama birimidir. Örneğin bir Promise tamamlandığında `.then`'e verdiğiniz geri çağırma fonksiyonu (**callback**) hemen değil, sıradaki bir iş olarak çalışır. Tarayıcılar bu işleri **mikro görev** (**microtask**) adıyla çalıştırır.

**Host tarafından tanımlanan** (**host-defined**): Şartnamenin bilerek ortama, yani tarayıcıya ya da Node.js'e bıraktığı davranışlardır. Modüllerin nereden ve nasıl yükleneceği bunun bir örneğidir.

**Erken hata** (**early error**): Kod hiç çalışmadan, yalnızca okunurken bildirilen hatadır. Örneğin aynı blokta `let x` satırını iki kez yazmak `SyntaxError: Identifier 'x' has already been declared` hatası verir ve dosyanın hiçbir satırı çalışmaz.

**İyi bilinen semboller** (**well-known symbols**): `Symbol.iterator`, `Symbol.toPrimitive` gibi, dilin kendi davranışlarında kullandığı özel anahtarlardır. Örneğin `for...of` döngüsü bir nesnenin nasıl dolaşılacağını `Symbol.iterator`'dan öğrenir. Eski baskılarda `@@iterator`, güncel taslakta `%Symbol.iterator%` biçiminde yazılır.

### Örnek 1: Bir metodun algoritması

Şartname, dizilerin `at` metodunu (`[10, 20, 30].at(-1)` gibi kullanılır) şöyle tanımlar:

```text
Array.prototype.at ( index )
1. Let O be ? ToObject(this value).
2. Let len be ? LengthOfArrayLike(O).
3. Let relativeIndex be ? ToIntegerOrInfinity(index).
4. If relativeIndex ≥ 0, then
     a. Let k be relativeIndex.
5. Else,
     a. Let k be len + relativeIndex.
6. If k < 0 or k ≥ len, return undefined.
7. Return ? Get(O, ! ToString(𝔽(k))).
```

Adım adım Türkçesi şöyledir:

1. Metodun çağrıldığı değeri (`this`) nesneye çevir.
2. Bu nesnenin uzunluğunu oku.
3. Verilen indeksi tam sayıya çevir; ondalık kısmı at.
4. İndeks 0 ya da pozitifse olduğu gibi kullan.
5. Negatifse uzunluğa ekle. Böylece `-1` son öğeyi gösterir.
6. Sonuç dizinin sınırları dışındaysa `undefined` döndür.
7. Değilse o konumdaki değeri döndür.

Bu adımlardan, hiç denemeden şu sonuçları kesin olarak çıkarabilirsiniz:

```js
[10, 20, 30].at(-1)    // → 30  (adım 5: 3 + (-1) = 2. konum)
[10, 20, 30].at(1.9)   // → 20  (adım 3: 1.9 → 1)
[10, 20, 30].at('2')   // → 30  (adım 3: '2' → 2)
[10, 20, 30].at(9)     // → undefined (adım 6: sınır dışı)
Array.prototype.at.call('abc', 0) // → 'a' (adım 1: string nesneye çevrilir)
```

Son satırdaki `call`, bir metodu istediğiniz bir değer üzerinde çalıştırmanızı sağlar. Burada `at` metodu bir dizi yerine `'abc'` string'i üzerinde çalışır. Algoritma yalnızca "uzunluğu ve sıra numaralı öğeleri olan" bir nesne beklediği için string'le de sorunsuz çalışır.

### Örnek 2: `+` operatörünün iki yüzü

`+` operatörü hem sayıları toplar hem de string'leri birleştirir. Hangisini yapacağına şartnamedeki şu adımlarla karar verir (kısaltılmış hali):

```text
1. Sol ve sağ değeri ToPrimitive ile basit değere indir.
2. İkisinden biri String ise:
     ikisini de ToString ile string'e çevir ve uç uca ekle.
3. Değilse:
     ikisini de ToNumeric ile sayıya çevir;
     biri Number, diğeri BigInt ise TypeError fırlat;
     ikisi de Number ise sayı olarak topla, ikisi de BigInt ise BigInt olarak topla.
```

Bu adımlar, ilk bakışta tuhaf görünen sonuçları açıklar:

```js
1 + 2       // → 3            (adım 3: ikisi de sayı)
1 + '2'     // → '12'         (adım 2: biri string, birleştirilir)
[] + {}     // → '[object Object]' (adım 1: [] → '', {} → '[object Object]'; sonra adım 2)
true + 1    // → 2            (adım 3: true sayıya çevrilince 1 olur)
1n + 1      // TypeError: Cannot mix BigInt and other types, use explicit conversions
```

::: tip Akılda tutun
`+` operatörünün iki tarafından biri string ise sonuç her zaman string'dir. Sayı toplamak istiyorsanız iki tarafın da gerçekten sayı olduğundan emin olun.
:::

### Örnek 3: Realm farkı

Bu örnek tarayıcıda çalışır. Her `iframe` ayrı bir realm olduğu için, oradaki `Array` sizin sayfanızdaki `Array` ile aynı nesne değildir:

```js
const iframe = document.createElement('iframe') // sayfaya yeni bir iframe oluştur
document.body.append(iframe)

const BaskaArray = iframe.contentWindow.Array   // iframe'in kendi Array'i
const dizi = new BaskaArray(1, 2, 3)

dizi instanceof Array // → false (dizi, başka bir realm'in Array'inden üretildi)
Array.isArray(dizi)   // → true  (realm'den bağımsız denetim)
```

`instanceof Array` sorusu aslında "bu nesne **benim** realm'imdeki `Array`'den mi üretildi?" demektir. `Array.isArray` ise "bu bir dizi mi?" diye sorar. Bu yüzden dizi denetimi için `Array.isArray` önerilir. ES2026 ile gelen `Error.isError` de aynı sorunu hata nesneleri için çözer.

### Dil bilgisi gösterimi

Şartname, dilin sözdizimini **dil bilgisi kurallarıyla** (**grammar productions**) yazar. Örneğin `if` deyiminin kuralı şudur:

```text
IfStatement[Yield, Await, Return] :
  if ( Expression[+In, ?Yield, ?Await] ) Statement[?Yield, ?Await, ?Return] else Statement[?Yield, ?Await, ?Return]
  if ( Expression[+In, ?Yield, ?Await] ) Statement[?Yield, ?Await, ?Return] [lookahead ≠ else]
```

Bu kural şöyle okunur:

- İki noktanın solundaki `IfStatement`, tanımlanan yapının adıdır. Sağdaki her satır, bu yapının yazılabileceği bir biçimdir. İlk satır `else`'li `if`'i, ikinci satır `else`'siz `if`'i tanımlar.
- Köşeli parantez içindeki `Yield`, `Await`, `Return` sözcükleri kurala bağlam bilgisi taşır: Kod bir üretecin (**generator**) ya da `async` fonksiyonun içinde mi, `return` yazılabilecek bir yerde mi? `?Yield` "dışarıdaki bilgiyi aynen aktar", `+In` "bu seçeneği aç" demektir.
- `[lookahead ≠ else]` bir **ileri bakma kısıtıdır** (**lookahead restriction**): İkinci biçim ancak arkasından `else` gelmiyorsa seçilir. İç içe iki `if` ve tek bir `else` olduğunda `else`'in hangi `if`'e ait olduğu belirsizliği (**dangling else**) böyle çözülür: `else` her zaman en yakın `if`'e bağlanır.

### Okumaya nereden başlanır?

- Önce şartnamenin "Notational Conventions" (gösterim kuralları) bölümünü okuyun. Algoritmaların ve dil bilgisi kurallarının nasıl yazıldığını burada açıklar.
- [tc39.es/ecma262](https://tc39.es/ecma262/) adresindeki HTML sürümünde terimlere tıkladığınızda tanımlarına gidebilirsiniz. Bir metodu adresle doğrudan da bulabilirsiniz: `tc39.es/ecma262/#sec-array.prototype.at`.
- V8 ekibinin [Understanding the ECMAScript spec](https://v8.dev/blog/understanding-ecmascript-part-1) yazı dizisi, şartname okumaya iyi bir giriştir.
- **engine262**, şartnameyi adım adım JavaScript ile uygulayan bir yorumlayıcıdır. Bir algoritmanın nasıl işlediğini denemek için kullanılabilir.

::: warning Şartname bir ders kitabı değildir
ECMA-262 öğretmek için değil, kesin olmak için yazılır. Bir özelliği öğrenmek için önce MDN gibi kaynakları okuyun. Şartnameye, bir davranışın neden öyle olduğunu ya da sıra dışı bir durumda ne olacağını merak ettiğinizde başvurun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Şartname | Specification (spec) | Bir şeyin nasıl davranması gerektiğini kesin olarak tarif eden teknik belge. |
| Teknik komite | Technical Committee (TC) | Ecma'da bir standardı geliştiren komite; ECMAScript için TC39. |
| Delege | Delegate | Bir üye kuruluşu TC39'da temsil eden kişi. |
| Genel toplantı | Plenary | TC39'un yılda yaklaşık altı kez yaptığı karar toplantısı. |
| Oy birliği | Consensus | Hiçbir delegenin itiraz etmemesiyle karar alma yöntemi. |
| Öneri | Proposal | Dile yeni bir özellik ekleme teklifi. |
| Şampiyon | Champion | Öneriyi yürüten ve komitede savunan kişi. |
| Aşama | Stage | Önerinin olgunluk düzeyi: 0, 1, 2, 2.7, 3, 4. |
| Yaşayan taslak | Living draft | Sürekli güncellenen şartname metni: tc39.es/ecma262. |
| Baskı | Edition | Her Haziran onaylanan resmi sürüm. |
| Uyumluluk test paketi | Conformance test suite | Test262; motorların şartnameye uyumunu sınar. |
| Soyut işlem | Abstract operation | Şartnamenin iç fonksiyonu: `ToPrimitive`, `ToNumber`. |
| İç yuva | Internal slot | Nesnenin koddan erişilemeyen gizli verisi: `[[Prototype]]`. |
| İç metot | Internal method | Nesnenin gizli davranışı: `[[Get]]`, `[[Set]]`. |
| Tamamlanma kaydı | Completion Record | Bir adımın sonucunu ve türünü (normal, hata…) taşıyan kayıt. |
| Yürütme bağlamı | Execution context | Çalışan kodun durumu; bağlamlar yığında tutulur. |
| Ortam kaydı | Environment Record | Bir kapsamdaki değişken adlarını ve değerlerini tutan yapı. |
| Realm | Realm | Kendi global nesnesi ve yerleşik nesneleri olan bağımsız ortam. |
| Agent | Agent | Kendi yığını olan, tek iş parçacığında çalışan yürütücü. |
| İş | Job | Promise callback'i gibi, sırası geldiğinde çalışan hesaplama. |
| Erken hata | Early error | Kod çalışmadan, okunurken bildirilen hata. |
| Uluslararasılaştırma | Internationalization (i18n) | Dile ve bölgeye göre biçimlendirme; ECMA-402 `Intl`. |

## Özet

::: tip Özet
- ECMAScript, JavaScript'in standardıdır. Belge numarası ECMA-262'dir ve Cenevre merkezli Ecma International tarafından yayımlanır.
- ECMA-402 (`Intl`), ECMA-404 (JSON), ECMA-414 (şartname paketi), ECMA-419 (gömülü API'ler) ve ECMA-426 (kaynak haritaları) ilgili standartlardır; ISO/IEC 16262 ve 22275 bunların ISO karşılıklarıdır.
- Standardı TC39 komitesi yazar. Komite yılda yaklaşık altı toplantı yapar ve oy birliğiyle karar verir.
- Öneriler 0, 1, 2, 2.7, 3 ve 4 aşamalarından geçer. Aşama 4'e ulaşan öneri bir sonraki yıllık baskıya girer. Motorların uyumu Test262 ile denetlenir.
- Her yıl Haziran'da yeni bir baskı onaylanır. En güncel baskı ES2026'dır (17. baskı, 30 Haziran 2026).
- Şartname; soyut işlemler, iç yuvalar, yürütme bağlamları, ortam kayıtları ve realm gibi kavramlarla yazılır. Bu kavramlar JavaScript'in birçok "tuhaf" davranışını açıklar.
:::

## Kaynaklar

- [ECMA-262 (güncel taslak)](https://tc39.es/ecma262/)
- [Ecma International: ECMA-262](https://ecma-international.org/publications-and-standards/standards/ecma-262/)
- [ECMA-402 (güncel taslak)](https://tc39.es/ecma402/)
- [TC39 süreç belgesi](https://tc39.es/process-document/)
- [TC39 önerileri](https://github.com/tc39/proposals) ve [tamamlanan öneriler](https://github.com/tc39/proposals/blob/main/finished-proposals.md)
- [Test262](https://github.com/tc39/test262)
- [V8: Understanding the ECMAScript spec](https://v8.dev/blog/understanding-ecmascript-part-1)
- [MDN: JavaScript technologies overview](https://developer.mozilla.org/docs/Web/JavaScript/Reference/JavaScript_technologies_overview)
