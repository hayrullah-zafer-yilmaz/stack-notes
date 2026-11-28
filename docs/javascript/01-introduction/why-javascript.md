---
title: JavaScript neden geliştirilmiştir?
description: 1995 web'inin sorunları, Netscape'in "yapıştırıcı dil" stratejisi, tasarım hedefleri ve bu hedeflerin dile etkisi, JavaScript'in ilk kullanım amaçları ve 1996 ile bugünün form doğrulama kodu.
---

# JavaScript neden geliştirilmiştir?

JavaScript, 1995'te kendi kendine hiç değişmeyen web sayfalarına, **tarayıcının içinde çalışan** bir davranış katmanı eklemek için geliştirildi. Hedef kitle profesyonel programcılar değildi. Amaç, programlamayı bilmeyen bir web tasarımcısının bile HTML'in arasına birkaç satır yazarak bir formu kontrol edebilmesi, sayfayı kullanıcının hareketlerine göre değiştirebilmesi ve sayfadaki Java programcıklarını birbirine bağlayabilmesiydi.

Bu sayfa, o günün web'inin hangi sorunları olduğunu, Netscape'in bunları nasıl çözmeye çalıştığını ve o dönemde verilen kararların bugün yazdığınız kodu nasıl etkilediğini anlatır.

::: info Bu konuda
- 1995'te web'in teknik sınırları ve "her şey sunucuda" modeli
- Çözülmesi gereken somut sorunlar: form doğrulama, etkileşim, ağ gecikmesi
- Netscape'in iki dilli stratejisi: Java bileşenler için, JavaScript yapıştırıcı olarak
- Rekabet baskısı ve on günlük geliştirme süresi
- Tasarım hedefleri ve bu hedeflerin dile etkisi
- İlk kullanım amaçları; 1996 tarzı ve bugünkü form doğrulama kodu
- Amacın zamanla nasıl genişlediği
:::

## 1995'te web nasıl çalışıyordu?

1995'teki web, büyük ölçüde okunacak **belgelerden** (**documents**) oluşuyordu. Bugünkü anlamda "uygulama" yoktu:

- **HTML 2.0** (1995) yalnızca başlık, paragraf, liste, bağlantı, resim ve basit form öğelerini tanımlıyordu. Sayfanın görünümünü belirleyen CSS henüz yoktu; ilk sürümü CSS1, Aralık 1996'da yayımlandı.
- Sayfalar **statikti**. Sunucu bir HTML dosyası gönderir, tarayıcı onu gösterirdi. Sayfa yüklendikten sonra üzerinde hiçbir şey değişmezdi.
- Etkileşim tamamen **sunucuda** kuruluyordu. Bir form gönderildiğinde sunucuda bir **CGI betiği** (**CGI script**) çalışırdı. CGI (**Common Gateway Interface**), web sunucusunun gelen bir isteğe karşılık bir program çalıştırmasını sağlayan yöntemdir. Bu program formu inceler ve sonucu **yepyeni bir sayfa** olarak geri gönderirdi.
- Kullanıcıların çoğu internete telefon hattı üzerinden, saniyede 14.400 ya da 28.800 bit aktarabilen **çevirmeli modemlerle** (**dial-up modems**) bağlanıyordu. Bugünkü bağlantılardan binlerce kat yavaş olan bu hızla her yeni sayfanın gelmesi saniyeler, bazen onlarca saniye sürüyordu.

Bu modelde en basit kontrol bile pahalıydı. Örneğin "E-posta alanı boş mu?" sorusunun cevabını almak için şu adımlardan geçmek gerekiyordu:

1. Kullanıcı formu doldurur ve gönderir.
2. Form, yavaş modem bağlantısı üzerinden sunucuya gider.
3. Sunucudaki CGI betiği alanın boş olduğunu fark eder ve bir hata sayfası hazırlar.
4. Hata sayfası yine yavaş bağlantı üzerinden tarayıcıya geri gelir.
5. Kullanıcı hatayı okur, geri döner ve çoğu zaman formu baştan doldurur.

Bir isteğin sunucuya gidip yanıtının geri gelmesine **gidiş-dönüş** (**round trip**) denir. Aşağıdaki şekil, aynı kontrolün JavaScript'ten önce ve sonra nasıl yapıldığını karşılaştırır.

<RoundTripDiagram />

::: tip Akılda tutun
JavaScript'ten önce tarayıcı yalnızca gösteriyordu, düşünen ise sunucuydu. JavaScript, tarayıcıya da düşünme yeteneği kazandırdı.
:::

## Çözülmesi gereken sorunlar

| Sorun | 1995'teki durum | JavaScript'in getirdiği çözüm |
| --- | --- | --- |
| Form doğrulama | Her kontrol için sunucuya gidip gelmek gerekir. | Kontrol, form gönderilmeden önce tarayıcıda yapılır. |
| Etkileşim | Sayfa yüklendikten sonra hiç değişmez. | Fareye ve klavyeye anında tepki verilir. |
| Ağ ve sunucu yükü | Her işlem yeni bir istek ve baştan sona yeni bir sayfa demektir. | Hatalı formlar sunucuya hiç gönderilmez. |
| Dinamik içerik | İçerik yalnızca sunucuda üretilebilir. | Sayfa yüklenirken tarayıcıda da içerik üretilebilir (`document.write`). |
| Bileşenleri bağlamak | Sayfadaki Java programcıkları ve eklentiler, sayfadan ve birbirinden kopuk kutulardır. | JavaScript, bu parçaları sayfayla ve birbirleriyle konuşturur (**LiveConnect**). |
| Öğrenme kolaylığı | Program yazmak için C, Perl ya da Java bilmek gerekir. | HTML'in içine birkaç satır yazmak yeterlidir. |

## Netscape'in stratejisi: iki dil, iki kitle

1995'te Netscape, Sun Microsystems ile Java dilini tarayıcısına eklemek için anlaştı. Java güçlü ama ağır bir dildi:

- Yazılan kodun önce ayrı bir adımda **derlenmesi** gerekiyordu.
- Sayfaya gömülen küçük Java programlarına **applet** deniyordu. Bir applet'in açılabilmesi için önce tarayıcının içinde **Java Sanal Makinesi**'nin (**Java Virtual Machine**, **JVM**) başlaması gerekiyordu. Bu da o yılların bilgisayarlarında uzun bir bekleme demekti.
- Java ile program yazmak için profesyonel bir programcı olmak gerekiyordu.

Netscape'in çözümü, iki farklı kitleye iki farklı dil sunmaktı:

- **Java**, profesyonel programcılar içindi. Derlenen bu dil, sağlam **bileşenler** (**components**) yazmak için kullanılacaktı. Bileşen, kendi içinde bütün olan ve başka yerlerde yeniden kullanılabilen bir yazılım parçasıdır; örneğin sayfaya gömülen bir hesap makinesi.
- **JavaScript** ise web tasarımcıları, meraklı amatörler ve programlamayı ara sıra yapanlar içindi. HTML'in içine doğrudan yazılacak, derleme gerektirmeyecek ve küçük hataları hoş görecekti. Görevi, sayfadaki öğeleri, formları, resimleri ve Java bileşenlerini birbirine bağlamaktı. Bu yüzden bir **yapıştırıcı dil** (**glue language**) olarak düşünüldü.

O yılların Microsoft dünyasından bir benzetmeyle: Java, C++ gibi bileşenleri yazan dil; JavaScript ise Visual Basic gibi o bileşenleri birleştiren betik dili olarak konumlandırılmıştı.

::: tip Yapıştırıcı dil ne demek?
Yapıştırıcı dil, büyük sistemleri kendisi kurmak yerine var olan parçaları (sayfa öğelerini, eklentileri, servisleri) birbirine bağlayan dildir. Bir marangoz benzetmesiyle: Java tahtaları biçer, JavaScript onları birbirine tutturur. Bugün JavaScript bu rolün çok ötesine geçti. Ama "sayfayı ve tarayıcının sunduğu araçları birbirine bağlamak" hala en temel işlerinden biridir.
:::

## Rekabet ve zaman baskısı

Netscape'in acele etmesi için güçlü nedenleri vardı:

- Microsoft, Ağustos 1995'te **Internet Explorer 1.0**'ı yayımladı ve tarayıcı pazarına güçlü bir rakip olarak girdi.
- Netscape, Navigator 2.0'ı bir an önce piyasaya çıkarmak istiyordu. Hedefi, "tarayıcı yalnızca sayfa gösteren bir program değil, üzerinde uygulama çalışan bir platformdur" fikrini Microsoft'tan önce hayata geçirmekti.
- Netscape'in sunucu ürünlerinde de JavaScript'in kullanılması planlanıyordu. Şirket, **LiveWire** adlı ürünüyle (Netscape Enterprise Server) aynı dili hem tarayıcıda hem sunucuda çalıştırmayı hedefliyordu.

Bu baskı altında Brendan Eich, Mayıs 1995'te dilin ilk çalışan prototipini yaklaşık **on günde** yazdı. Dilden iki şey bekleniyordu: Yönetimin isteğiyle Java'ya benzeyecek, Eich'in tercihiyle de Scheme ve Self gibi dillerden gelen güçlü fikirleri taşıyacaktı. Bu dönemin ayrıntıları için [JavaScript'in tarihçesi](./history) konusuna bakın.

## Tasarım hedefleri ve sonuçları

Dilin hedefleri, bugün JavaScript'in neden böyle davrandığını açıklar. Her hedef bir karar doğurdu, her karar da bugüne bir iz bıraktı:

| Hedef | Bu hedef için alınan karar | Bugüne yansıması |
| --- | --- | --- |
| Java'ya benzemek | C ve Java tarzı sözdizimi; `Math` ve `Date` nesneleri Java'dan örnek alındı. | Java bilenlere tanıdık gelen bir yazım. Java'dan gelen bir tuhaflık da kaldı: `Date`'te aylar 0'dan başlar, yani Ocak 0'dır. |
| Yeni başlayanlar için kolay olmak | Değişkenlerin tipi belirtilmez, derleme adımı yoktur. | Hızlı başlangıç; ama tip hataları ancak kod çalışırken ortaya çıkar. |
| Hoşgörülü olmak | Farklı tipler kendiliğinden dönüştürülür; unutulan noktalı virgüller motor tarafından eklenir (**otomatik noktalı virgül ekleme**, **ASI**). | `'5' + 1` işleminin sonucu `'51'` metnidir; `==` ile yapılan karşılaştırmalar şaşırtıcı sonuçlar verebilir. |
| HTML'e gömülmek | `script` öğesi ve `onclick` gibi olay öznitelikleri. | "Şu olunca şunu yap" diye düşünülen olay güdümlü programlama modeli. |
| Küçük ve esnek olmak | Prototip tabanlı nesneler; değer gibi kullanılabilen fonksiyonlar. | Birden çok yazım tarzını destekleyen, çok esnek bir dil. |
| Tarayıcıyı yönlendirmek | Tarayıcının JavaScript'e sunduğu `window`, `document`, `navigator` nesneleri. | Bugünkü sayfa ve tarayıcı API'lerinin (**DOM** ve **BOM**) temeli. |

Tablodaki iki tuhaflığı kendiniz görebilirsiniz:

```js
console.log('5' + 1)                       // → 51   sayı metne çevrildi ve metinler birleşti
console.log(new Date(2026, 0, 1).getMonth()) // → 0    1 Ocak 2026'nın ayı: 0, yani Ocak
```

İlk satırda `+` operatörü, iki taraftan biri metin olduğu için toplama değil birleştirme yapar. İkinci satırda `new Date(2026, 0, 1)` 1 Ocak 2026 tarihini oluşturur; ay için `1` değil `0` yazılır. `getMonth()` de Ocak için `0` döndürür.

::: warning Geri alınamayan kararlar
Bir dil milyonlarca sayfada kullanılmaya başladıktan sonra davranışını değiştirmek, o davranışa güvenen sayfaları bozmak anlamına gelir. Bu yüzden 1995'te aceleyle verilen kararlar (`typeof null` ifadesinin `'object'` vermesi, `==` operatörünün dönüşüm kuralları gibi) bugün de geçerlidir.

Dil bu sorunları eski davranışı değiştirerek değil, **yanına daha güvenli bir seçenek ekleyerek** çözer: `==` operatörünün yanına dönüşüm yapmayan `===`, `var`'ın yanına `let` ve `const`, eski gevşek modun yanına da [katı mod](../02-basic-syntax/strict-mode) (**strict mode**) eklendi. Modern kodda yeni seçenekleri kullanırsınız.
:::

## İlk kullanım amaçları

1996–1998 yıllarında JavaScript çoğunlukla şu işler için kullanılıyordu:

- **Form doğrulama** (**form validation**): Form gönderilmeden önce alanların boş olup olmadığını ve doğru biçimde doldurulup doldurulmadığını kontrol etmek.
- **Resim değiştirme efektleri** (**image rollover**): Fare bir düğmenin üzerine gelince düğmenin resmini değiştirmek.
- **Durum çubuğu mesajları**: `window.status` ile tarayıcının alt kenarındaki çubukta kayan yazılar göstermek. Bu yöntem kötüye kullanıldığı için bugünkü tarayıcıların çoğu onu dikkate almaz.
- **Açılır pencereler** (**pop-up windows**): `window.open` ile yeni bir tarayıcı penceresi açmak.
- **Uyarı ve onay kutuları**: `alert` ile mesaj göstermek, `confirm` ile evet/hayır sorusu sormak, `prompt` ile kullanıcıdan metin istemek.
- **Basit hesaplamalar**: Örneğin bir sipariş formunda toplam tutarı hesaplamak.
- **Sayfa yüklenirken içerik üretmek**: `document.write` ile sayfaya o günün tarihini ya da kullanıcıya özel bir metni yazmak.
- **Java applet'lerini ve eklentileri yönetmek**: LiveConnect köprüsü aracılığıyla.

### 1996 tarzı bir form doğrulama

Aşağıdaki kod, o dönemin tipik yaklaşımını gösterir: Kullanıcı formu gönderdiğinde e-posta alanını kontrol eder. Alan boşsa ya da içinde `@` işareti yoksa bir uyarı gösterir ve formun gönderilmesini durdurur.

```html
<form name="kayit" action="/cgi-bin/kayit.pl" onsubmit="return dogrula()">
  E-posta: <input type="text" name="eposta" />
  <input type="submit" value="Gönder" />
</form>

<script language="JavaScript">
  function dogrula() {
    var eposta = document.forms['kayit'].eposta.value
    if (eposta == '' || eposta.indexOf('@') == -1) {
      alert('Lütfen geçerli bir e-posta adresi girin.')
      return false // formun gönderilmesini durdurur
    }
    return true
  }
</script>
```

Kodu adım adım izleyelim:

1. `form` öğesinin `action` özniteliği, formun sunucudaki hangi CGI betiğine gönderileceğini söyler. `onsubmit` özniteliği ise "form gönderilmek üzereyken bu kodu çalıştır" demektir. Buradaki kod `return dogrula()`, yani "`dogrula` fonksiyonunu çalıştır ve onun cevabını tarayıcıya ilet" anlamına gelir.
2. Kullanıcı "Gönder" düğmesine bastığında tarayıcı formu hemen göndermez, önce `dogrula()` fonksiyonunu çağırır.
3. `document.forms['kayit'].eposta.value` satırı, `kayit` adlı formdaki `eposta` alanına yazılan metni okur ve `eposta` değişkenine koyar. `var`, o dönemde değişken tanımlamanın tek yoluydu.
4. `if` satırı iki şeyi kontrol eder. `eposta == ''` alanın boş olup olmadığına bakar. `eposta.indexOf('@') == -1` ise metinde `@` işaretinin geçip geçmediğine bakar: `indexOf` aradığı işareti bulamazsa `-1` verir. Aradaki `||` "ya da" demektir; iki koşuldan biri doğruysa e-posta geçersiz sayılır.
5. E-posta geçersizse `alert` bir uyarı kutusu gösterir ve fonksiyon `false` döndürür. `onsubmit` içinden `false` dönünce tarayıcı formu göndermekten vazgeçer.
6. E-posta geçerliyse fonksiyon `true` döndürür ve form sunucuya gönderilir.

Bu yaklaşımda iki sorun vardır: Davranış (JavaScript) yapının (HTML) içine, `onsubmit` özniteliğine karışmıştır. Kontrol de çok kabadır; içinde `@` olan her metni geçerli sayar.

### Aynı işin bugünkü karşılığı

Bugün aynı iş, HTML'in yerleşik doğrulama özelliği (**constraint validation**) ve davranışı HTML'den ayıran `addEventListener` ile yapılır:

```html
<form id="kayit" action="/kayit" novalidate>
  <label>
    E-posta
    <input type="email" name="eposta" required />
  </label>
  <p id="hata" role="alert"></p>
  <button>Gönder</button>
</form>

<script type="module">
  const form = document.querySelector('#kayit')
  const hata = document.querySelector('#hata')

  form.addEventListener('submit', (olay) => {
    if (!form.checkValidity()) {
      olay.preventDefault() // gönderimi durdur
      hata.textContent = 'Lütfen geçerli bir e-posta adresi girin.'
    }
  })
</script>
```

Bu kez kuralları HTML koyar, JavaScript yalnızca sonucu yönetir:

1. `type="email"` alana e-posta biçiminde bir değer girilmesi gerektiğini, `required` ise alanın boş bırakılamayacağını söyler. Tarayıcı bu kuralları kendisi bilir; biçim kontrolünü sizin yazmanız gerekmez.
2. `novalidate`, tarayıcının kendi hazır uyarı balonunu göstermesini kapatır. Böylece hata mesajını sayfada nasıl göstereceğinize siz karar verirsiniz. Kurallar ise çalışmaya devam eder.
3. `role="alert"` özniteliği, paragrafın içeriği değiştiğinde ekran okuyucuların bunu görme engelli kullanıcılara sesli okumasını sağlar.
4. `script type="module"` ile yüklenen kod, sayfanın HTML'i tamamen okunduktan sonra çalışır. Bu yüzden form ve paragraf hazırdır.
5. `form.addEventListener('submit', ...)` tarayıcıya "Form gönderilmek üzereyken bu fonksiyonu çalıştır" der. Buradaki `(olay) => { ... }` yazımı kısa bir fonksiyon tanımıdır. Tarayıcı bu fonksiyonu çağırırken ona, olayı anlatan bir nesne verir: `olay`.
6. `form.checkValidity()` formdaki bütün kurallara bakar ve hepsi sağlanıyorsa `true`, sağlanmıyorsa `false` verir. Başındaki `!` sonucu tersine çevirir; yani `if` bloğu yalnızca form **geçersizse** çalışır.
7. Form geçersizse `olay.preventDefault()` tarayıcının olağan davranışını, yani formu göndermeyi durdurur. Ardından hata mesajı paragrafa yazılır. Form geçerliyse hiçbir şey yapılmaz ve form normal biçimde gönderilir.

1996 kodundaki `return false` ile bugünkü `olay.preventDefault()` aynı işi görür. Fark, bugünkü kodun HTML'e karışmaması ve kuralların tarayıcının kendi bilgisine dayanmasıdır.

::: danger İstemci doğrulaması tek başına yeterli değildir
Tarayıcıdaki doğrulama yalnızca kullanıcıya hızlı geri bildirim vermek içindir; bir güvenlik önlemi değildir. Kullanıcı JavaScript'i kapatabilir, geliştirici araçlarıyla sayfayı değiştirebilir ya da tarayıcıyı hiç kullanmadan sunucuya doğrudan istek gönderebilir. Veriyi her zaman **sunucuda da** doğrulayın. Ayrıntılar: [Client-Side JavaScript](./client-side-javascript).
:::

## Amacın genişlemesi

JavaScript'in görevi zaman içinde katman katman genişledi. Her dönem öncekini ortadan kaldırmadı, onun üzerine yeni bir kat ekledi:

| Dönem | Temel görev |
| --- | --- |
| 1995–1999 | Form doğrulama, basit efektler, applet'leri bağlama |
| 1997–2004 | DHTML: açılır menüler, sayfayı yenilemeden değişen içerik |
| 2005–2010 | Ajax ile masaüstü programı hissi veren web uygulamaları (Gmail, Google Maps) |
| 2009 ve sonrası | Node.js ile sunucular, komut satırı araçları ve geliştirici araçları |
| 2013 ve sonrası | Bir kez yüklenip ekranlarını JavaScript ile çizen tek sayfa uygulamaları (**SPA**), React Native ile mobil, Electron ile masaüstü uygulamaları |
| Bugün | Bulutta istek geldikçe çalışan sunucusuz (**serverless**) fonksiyonlar, yapay zeka uygulamaları, gömülü cihazlar |

Bugünkü kullanım alanları [JavaScript'in kullanım alanları](./use-cases) konusunda ayrıntılı anlatılır.

::: tip Akılda tutun
JavaScript, sayfaya küçük davranışlar eklemek için yapılmış hoşgörülü bir yapıştırıcı dil olarak doğdu. Bugünkü tuhaflıklarının çoğu bu hedeflerden ve on günlük aceleden gelir; bugünkü gücü ise aynı esneklikten.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Statik sayfa | Static page | Sunucudan geldiği haliyle gösterilen, kendi kendine değişmeyen sayfa. |
| CGI betiği | CGI script | Web sunucusunun bir istek geldiğinde çalıştırdığı, çıktısı bir sayfa olan program. |
| Gidiş-dönüş | Round trip | İsteğin sunucuya gidip yanıtın geri gelmesi; süresi gecikmeyi (**latency**) belirler. |
| Çevirmeli modem | Dial-up modem | Bilgisayarı telefon hattı üzerinden internete bağlayan, yavaş bağlantı cihazı. |
| Yapıştırıcı dil | Glue language | Var olan bileşenleri birbirine bağlamak için kullanılan dil. |
| Bileşen | Component | Kendi içinde bütün, yeniden kullanılabilir yazılım parçası. |
| Java applet'i | Java applet | Web sayfasına gömülen, tarayıcıdaki JVM'de çalışan küçük Java programı (artık kullanılmıyor). |
| Java Sanal Makinesi | Java Virtual Machine (JVM) | Derlenmiş Java programlarını çalıştıran yazılım. |
| LiveConnect | LiveConnect | Netscape'te JavaScript'in Java applet'leri ve eklentilerle konuşmasını sağlayan köprü. |
| Form doğrulama | Form validation | Kullanıcının girdiği verinin kurallara uyup uymadığını kontrol etmek. |
| Yerleşik doğrulama | Constraint validation | `required`, `type="email"` gibi HTML kurallarıyla tarayıcının yaptığı doğrulama. |
| Olay işleyici | Event handler | Bir olay (tıklama, form gönderimi) gerçekleştiğinde çalışan fonksiyon. |
| Otomatik noktalı virgül ekleme | Automatic Semicolon Insertion (ASI) | Motorun bazı satır sonlarına noktalı virgülü kendisinin eklemesi. |

## Özet

::: tip Özet
- 1995'te web statikti: Her etkileşim sunucuya gidiş-dönüş ve yeni bir sayfa demekti, modemler de çok yavaştı.
- Netscape, tarayıcıda çalışan, HTML'e gömülen ve öğrenmesi kolay bir yapıştırıcı dile ihtiyaç duydu. Java profesyonel programcıların bileşenleri için, JavaScript ise bu bileşenleri ve sayfayı birbirine bağlamak için düşünüldü.
- Microsoft rekabeti nedeniyle dil çok kısa sürede, yaklaşık on günde tasarlandı. Java'ya benzemesi istendi; Scheme ve Self'ten güçlü fikirler aldı.
- Kolaylık ve hoşgörü hedefleri dinamik tipleri, tip zorlamasını ve ASI'yi getirdi. Bu kararlar geriye dönük uyumluluk nedeniyle bugün de geçerlidir; dil, eskilerin yanına `===`, `let`/`const` ve katı mod gibi daha güvenli seçenekler ekler.
- İlk görevler form doğrulama, efektler ve applet'leri bağlamaktı. Bugün JavaScript uygulama geliştirmenin hemen her alanında kullanılır.
- Tarayıcıdaki doğrulama kullanıcıya kolaylık sağlar ama güvenlik sağlamaz; veriyi her zaman sunucuda da doğrulayın.
:::

## Kaynaklar

- [Allen Wirfs-Brock, Brendan Eich: "JavaScript: The First 20 Years" (HOPL IV, 2020)](https://dl.acm.org/doi/10.1145/3386327)
- [W3C: A history of HTML](https://www.w3.org/People/Raggett/book4/ch02.html)
- [MDN: Client-side form validation](https://developer.mozilla.org/docs/Learn_web_development/Extensions/Forms/Form_validation)
- [MDN: Constraint validation API](https://developer.mozilla.org/docs/Web/HTML/Constraint_validation)
