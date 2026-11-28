---
title: JavaScript Engine
description: JavaScript motoru nedir, kodu nasıl okur ve çalıştırır? Ayrıştırma, bytecode, JIT katmanları, gizli sınıflar, satır içi önbellekler, deoptimizasyon ve çöp toplama; benzetmeler ve adım adım örneklerle.
---

# JavaScript Engine

**JavaScript motoru** (**JavaScript engine**), yazdığınız JavaScript metnini okuyup bilgisayarın çalıştırabileceği hale getiren ve çalıştıran programdır. Chrome ile Node.js'te **V8**, Firefox'ta **SpiderMonkey**, Safari ile Bun'da **JavaScriptCore** bu işi yapar. Bu sayfada bir motorun içine girip kodunuzun başına neler geldiğini baştan sona izleyeceğiz.

::: info Bu konuda
- Motor neden gerekir: makine kodu, yorumlayıcı ve derleyici
- Motorun görevleri ve motorun yapmadığı işler
- Başlıca motorlar ve kısa tarihçeleri
- Çalıştırma hattı: lexer, token, parser, AST, tembel ayrıştırma, bytecode
- V8'in katmanları: Ignition, Sparkplug, Maglev, TurboFan
- Tip geri bildirimi, spekülatif optimizasyon ve deoptimizasyon
- Gizli sınıflar (Map / Shape) ve satır içi önbellekler (inline cache)
- SpiderMonkey ve JavaScriptCore'un katmanları
- Bellek: call stack ve heap; çöp toplama ve V8 Orinoco
- Bellek sızıntıları ve pratik performans önerileri
- Motor sürümünü öğrenme
:::

## Motor neden gerekir?

Bilgisayarın işlemcisi (**CPU**) JavaScript bilmez. İşlemcinin anladığı tek dil, sayılarla kodlanmış çok basit komutlardan oluşan **makine kodudur** (**machine code**): "şu iki sayıyı topla", "şu bellek adresindeki değeri oku" gibi. Sizin yazdığınız `fiyat * adet` gibi insan için okunaklı bir metni işlemcinin anlayacağı komutlara birinin çevirmesi gerekir. Bu çevirmen JavaScript motorudur.

Bir metni çevirmenin iki klasik yolu vardır. İkisini bir benzetmeyle tanıyalım:

- **Yorumlayıcı** (**interpreter**) bir **sözlü çevirmen** gibidir. Konuşmacı bir cümle söyler, çevirmen hemen o cümleyi çevirir. Hazırlık gerektirmez, hemen başlar. Ama aynı cümle yüz kez söylense yüz kez yeniden çevirir; bu yüzden yavaştır.
- **Derleyici** (**compiler**) bir **kitap çevirmeni** gibidir. Önce bütün metni oturup çevirir, sonra okur çeviriyi hızla okur. Başlaması uzun sürer ama ortaya çıkan çeviri hızlı "okunur".

Web sayfaları hemen açılmak zorunda olduğu için JavaScript motorları işe **sözlü çevirmen gibi** başlar. Kod çalışırken motor hangi parçaların sık tekrarlandığını izler ve yalnızca o parçaları **kitap çevirmeni gibi** özenle derler. Kod çalışırken, ihtiyaç anında yapılan bu derlemeye **anında derleme** (**just-in-time compilation**, kısaca **JIT**) denir. Sayfanın geri kalanı bu fikrin ayrıntılarıdır.

::: tip Akılda tutun
Motor önce hızlı başlamak için kodu **yorumlar**, sonra sık çalışan parçaları hızlanmak için **derler**. Modern JavaScript motorlarının bütün tasarımı bu ikisi arasındaki dengedir.
:::

## Motorun görevleri

Bir JavaScript motoru yalnızca kodu çevirip çalıştırmaz. Sorumlulukları şunlardır:

| Görev | Açıklama |
| --- | --- |
| Ayrıştırma | Kaynak metni okuyup yapısını çıkarmak. Kurallara uymayan kodda sözdizimi hatası (`SyntaxError`) vermek. |
| Derleme ve yorumlama | Kodu ara koda (bytecode) çevirip çalıştırmak, sık çalışan kısımları makine koduna derlemek. |
| Kodun bağlamını yönetmek | Hangi değişkenin nerede görülebildiğini (**kapsam**, **scope**), o anda hangi fonksiyonların çalıştığını (**çağrı yığını**, **call stack**) ve `this`'in değerini takip etmek. Bu kavramlar ilerleyen bölümlerde anlatılacak. |
| Yerleşik nesneleri sağlamak | Dilin standardı ECMAScript'te tanımlı `Array`, `String`, `Math`, `JSON`, `Promise`, `Map`, `Date` gibi hazır nesneleri sunmak. |
| Bellek yönetimi | Yeni nesneler için bellekte yer ayırmak ve artık kullanılmayan nesnelerin yerini **çöp toplayıcıyla** (**garbage collector**) geri almak. |
| Promise işlerini sıraya koymak | Bir `Promise` tamamlandığında çalışacak kodu sıraya koymak ve bunu, motoru barındıran programa (host) bildirmek. |
| Gömülme arayüzü | Tarayıcı ya da Node.js gibi bir programın motoru kendi içine yerleştirmesini ve ona kendi özelliklerini eklemesini sağlayan C/C++ arayüzünü (**embedder API**) sunmak. |

::: tip Motorun yapmadığı işler
Motor ekrana bir şey çizmez, internete bağlanmaz, dosya okumaz ve zamanlayıcı tutmaz. `setTimeout`, `fetch`, `document`, `fs` gibi araçlar motorun değil, motoru içinde barındıran programın, yani **host**'un (tarayıcı, Node.js) özellikleridir. Motor ile host'un birleşimine [çalışma zamanı](./javascript-runtime) (**runtime**) denir.

Bunu kendiniz görebilirsiniz: aynı V8 motoru hem Chrome'da hem Node.js'te çalışır ama `document` yalnızca Chrome'da vardır. Çünkü `document`'ı V8 değil, Chrome sağlar.
:::

## Başlıca motorlar ve tarihçesi

Bu tabloyu ezberlemeniz gerekmez. Bilmeniz gereken üç ad vardır: **V8** (Chrome, Edge, Node.js), **SpiderMonkey** (Firefox) ve **JavaScriptCore** (Safari). Diğerleri belirli amaçlar için yazılmış motorlardır.

| Motor | Geliştiren | İlk çıkış | Kullanıldığı yerler | Not |
| --- | --- | --- | --- | --- |
| SpiderMonkey | Netscape, sonra Mozilla | 1995 | Firefox, GNOME (GJS) | Brendan Eich'in Netscape'te yazdığı ilk JavaScript motorunun devamı. C++ ve kısmen Rust ile yazılır. |
| JScript | Microsoft | 1996 | Internet Explorer 3–8 | Microsoft'un, Netscape'in dilini kendisi yeniden yazarak oluşturduğu uygulama. |
| Chakra / ChakraCore | Microsoft | 2011 (IE9), 2015 (Edge) | Internet Explorer 9–11, eski Edge | ChakraCore Ocak 2016'da açık kaynak oldu. Edge, Ocak 2020'de Chromium'a, dolayısıyla V8'e geçti. |
| V8 | Google | Eylül 2008 | Chrome, Edge, Opera, Brave, Node.js, Deno, Electron, Cloudflare Workers | Danimarka'da Lars Bak liderliğindeki ekip geliştirdi. JIT dönemini başlatan motorlardan biridir. C++ ile yazılır. |
| JavaScriptCore (JSC) | Apple (WebKit) | 2002–2003 | Safari, iOS/iPadOS tarayıcıları, Bun | KDE'nin KJS motorundan türedi. 2008'deki SquirrelFish ve SquirrelFish Extreme sürümleri "Nitro" adıyla tanıtıldı. |
| Hermes | Meta | 2019 | React Native | Mobil için tasarlandı. Kodu uygulama paketlenirken önceden bytecode'a çevirir (**ahead-of-time**, AOT); hızlı açılış ve düşük bellek hedefler. |
| QuickJS | Fabrice Bellard, Charlie Gordon | 2019 | Gömülü sistemler, eklenti ortamları | Küçük ve başka programlara kolayca gömülebilir. Topluluk çatalı: QuickJS-ng. |
| Rhino | Netscape, sonra Mozilla | 1997 | Java uygulamaları | Java ile yazılmış motor. Google Apps Script eskiden bunu kullanıyordu. |
| Nashorn | Oracle | 2014 (Java 8) | JVM | JDK 11'de kullanımdan kaldırılacağı duyuruldu (**deprecated**), JDK 15'te JDK'dan çıkarıldı. Ayrı bir OpenJDK projesi olarak sürüyor. |
| GraalJS | Oracle (GraalVM) | 2018 | GraalVM | Birden çok dili bir arada çalıştıran (**polyglot**) uygulamalar için. |
| LibJS | SerenityOS / Ladybird | 2020 | Ladybird tarayıcısı | Sıfırdan yazılan bağımsız bir tarayıcının motoru. |
| Boa | Topluluk | 2019 | Rust uygulamaları | Rust ile yazılmış deneysel motor. |
| Engine262 | Topluluk (TC39 üyeleri) | 2018 | Standart çalışmaları | JavaScript ile yazılmış, standarda birebir uymayı hedefleyen motor. Dile yeni özellik önerilerini denemek için kullanılır. |

Bir motorun standarda ne kadar uyduğu, dili geliştiren komite TC39'un resmi test seti **Test262** ile ölçülür. Bu set on binlerce küçük testten oluşur.

## Çalıştırma hattı

Şimdi bir kod parçasının motorun içindeki yolculuğunu adım adım izleyelim. Örnekler V8 üzerinden anlatılıyor; diğer motorlar aynı fikirleri farklı adlarla uygular. Aşağıdaki şekil yolculuğun tamamını gösterir. Her kutuyu ilerleyen başlıklarda tek tek açacağız.

<EnginePipelineDiagram />

### 1. Kaynak kodun yüklenmesi

Motor kodu önce düz bir metin olarak alır. Tarayıcıda bu metin internetten indirilir ve karakterlere çözülür (örneğin UTF-8 kodlamasından). Node.js'te ise diskten okunur. Bu aşamada motor için kodunuz, anlamı henüz bilinmeyen uzun bir harf dizisidir.

### 2. Sözcük analizi: lexer ve token'lar

Bir cümleyi anlamak için önce onu sözcüklere ayırırsınız. Motor da aynısını yapar. **Sözcük çözümleyici** (**lexer**; **scanner** ya da **tokenizer** da denir) metni soldan sağa okur ve anlamlı en küçük parçalara ayırır. Bu parçalara **token** (belirteç) denir. Boşluklar ve yorumlar bu aşamada atılır, çünkü kodun anlamına katkıları yoktur.

Şu satırı ele alalım:

```js
const x = 1 + 2;
```

Lexer bu satırdan yedi token çıkarır:

| Token | Türü | Anlamı |
| --- | --- | --- |
| `const` | Anahtar sözcük (**keyword**) | Dilin ayrılmış sözcüğü: "sabit bir değişken tanımlıyorum". |
| `x` | Tanımlayıcı (**identifier**) | Sizin seçtiğiniz bir ad. |
| `=` | Noktalama (**punctuator**) | Atama operatörü. |
| `1` | Sayısal değişmez (**numeric literal**) | Kodun içine doğrudan yazılmış bir sayı. |
| `+` | Noktalama | Toplama operatörü. |
| `2` | Sayısal değişmez | Bir sayı daha. |
| `;` | Noktalama | Deyimin sonu. |

Lexer bu parçaların birbiriyle uyumlu olup olmadığına bakmaz. Yalnızca "bu bir sözcük, bu bir sayı, bu bir işaret" der.

### 3. Sözdizimi analizi: parser ve AST

Okulda "cümlenin ögelerini bulun" diye bir alıştırma yapmışsınızdır: özne hangisi, yüklem hangisi? **Ayrıştırıcı** (**parser**) token'lara tam olarak bunu yapar. Token dizisini dilin dilbilgisi kurallarına (**grammar**) göre inceler ve hangi parçanın hangi parçaya ait olduğunu gösteren bir ağaç kurar. Bu ağaca **soyut sözdizimi ağacı** (**Abstract Syntax Tree**, kısaca **AST**) denir.

`const x = 1 + 2` satırının AST'si, JavaScript araçlarının ortak kullandığı ESTree biçiminde şöyledir:

```text
Program
└─ VariableDeclaration (kind: "const")      ← bir değişken tanımı, türü const
   └─ VariableDeclarator                    ← tanımlanan tek değişken
      ├─ id:   Identifier (name: "x")       ← adı x
      └─ init: BinaryExpression (operator: "+")   ← başlangıç değeri: bir toplama
               ├─ left:  Literal (value: 1)
               └─ right: Literal (value: 2)
```

Ağacı yukarıdan aşağı okuyun: "Bu program bir `const` tanımı içerir. Tanımlanan değişkenin adı `x`'tir. Başlangıç değeri, sol tarafı `1`, sağ tarafı `2` olan bir toplamadır." Ağaç, metinde yan yana duran token'ların **ilişkisini** ortaya koyar.

Kurallara uymayan kod bu aşamada yakalanır. Önemli bir sonuç: sözdizimi hatası varsa dosyanın **hiçbir satırı** çalışmaz, hatasız olan ilk satır bile:

```js
console.log('başladı') // Bu satır bile çalışmaz.
const x = ;            // = işaretinden sonra bir değer bekleniyordu.
```

Node.js'te bu dosya ekrana `başladı` yazmaz, doğrudan şu hatayı verir: `SyntaxError: Unexpected token ';'`. Çünkü motor önce bütün dosyayı ayrıştırır, ağaç kurulamazsa çalıştırmaya hiç geçmez. Bu konu Bölüm 2'de [Çalışma sırası](../02-basic-syntax/execution-order) sayfasında ayrıntılı anlatılır.

AST'yi yalnızca motorlar kullanmaz. Kod denetleyicisi ESLint, biçimlendirici Prettier, dönüştürücüler Babel ve TypeScript, paketleyiciler (**bundler**) de kodu önce AST'ye çevirip onun üzerinde çalışır. [AST Explorer](https://astexplorer.net/) sitesine herhangi bir kod yapıştırıp ağacını görebilirsiniz. V8'in içerideki ağaç yapısı ESTree'den farklıdır ama fikir aynıdır.

### 4. Tembel ayrıştırma (lazy parsing)

Bir yemek kitabını elinize aldığınızda bütün tarifleri satır satır okumazsınız. İçindekiler sayfasına göz atar, bir tarifi ancak o yemeği yapacağınız zaman dikkatle okursunuz. V8 de fonksiyonlara böyle davranır.

Bir web sayfası çoğu zaman yüzlerce fonksiyon içerir ama açılışta bunların küçük bir kısmı çağrılır. Hepsini baştan tam ayrıştırmak zaman ve bellek kaybı olurdu. Bu yüzden V8 **tembel ayrıştırma** (**lazy parsing**) uygular:

1. Dosyanın en üst düzeydeki kodu tam ayrıştırılır.
2. Fonksiyonların gövdeleri yalnızca **ön ayrıştırıcıdan** (**preparser**) geçer. Ön ayrıştırıcı hızlıca göz gezdirir: sözdizimi hatası var mı, fonksiyon dışarıdaki hangi değişkenleri kullanıyor? Ama ağaç ve ara kod üretmez.
3. Fonksiyon ilk kez çağrıldığında gövdesi tam ayrıştırılır ve derlenir.

```js
function hesapla() {
  // Bu gövde, hesapla() ilk kez çağrılana kadar yalnızca ön ayrıştırılır.
  return 42
}

// Parantez içine alınıp hemen çağrılan fonksiyonu V8 "nasılsa şimdi çalışacak"
// diye tahmin eder ve doğrudan tam ayrıştırır.
;(function () {
  console.log('hemen çalıştım')
})()
```

Burada iki farklı durum var. `hesapla` tanımlanmış ama çağrılmamıştır; V8 onun gövdesini erteler. İkinci parçada ise bir fonksiyon parantez içinde yazılıp sondaki `()` ile hemen çağrılıyor. V8, parantezle başlayan fonksiyon ifadesini gördüğünde bu kalıbın genellikle hemen çalıştırıldığını bilir ve iki kez ayrıştırmamak için onu doğrudan tam ayrıştırır.

Bu ayrımı kodunuzdan göremezsiniz; sonuç her iki durumda da aynıdır. Tembel ayrıştırma yalnızca sayfanın daha hızlı açılmasını sağlar.

### 5. Bytecode üretimi ve Ignition

Ağaç hazır olduğunda V8 onu doğrudan çalıştırmaz, önce **bytecode** adlı ara bir dile çevirir. Bytecode, makine kodundan daha basit ve taşınabilir, ağaçtan ise daha düz ve sıkı bir komut listesidir. Bu tür ara biçimlere genel olarak **ara gösterim** (**intermediate representation**, IR) denir. V8'in **Ignition** adlı **yorumlayıcısı** bu komutları tek tek çalıştırır.

Şu küçük fonksiyonu ele alalım:

```js
function topla(a, b) {
  return a + b
}
```

Node.js 24'te `node --print-bytecode --print-bytecode-filter=topla dosya.js` komutu bu fonksiyon için şu üç komutu gösterir (çıktının biçimi sürüme göre değişebilir, açıklamalar bizim):

```text
Ldar a1        ; b'nin değerini akümülatöre yükle
Add a0, [0]    ; akümülatöre a'yı ekle; gelen tipleri 0 numaralı yuvaya not et
Return         ; akümülatördeki değeri döndür
```

Ignition değerleri **yazmaç** (**register**) denen numaralı küçük gözlerde tutar. `a0` birinci parametrenin (`a`), `a1` ikinci parametrenin (`b`) gözüdür. Bunların yanında özel bir göz daha vardır. Bir hesap makinesi düşünün: ekranında her zaman tek bir sayı durur ve her işlem o sayının üzerinde yapılır. Ignition'da bu ekranın adı **akümülatördür** (**accumulator**).

`topla(1, 2)` çağrısını adım adım yürütelim:

| Komut | Ne yapar? | Akümülatör |
| --- | --- | --- |
| `Ldar a1` | "Load accumulator from register": `b`'yi (2) ekrana yazar. | 2 |
| `Add a0, [0]` | Ekrandaki sayıya `a`'yı (1) ekler. Ayrıca bu toplamada hangi tiplerin geldiğini 0 numaralı yuvaya not eder. | 3 |
| `Return` | Ekrandaki sayıyı fonksiyonun sonucu olarak döndürür. | 3 |

Bytecode'u yorumlamak, makine kodunu çalıştırmaktan yavaştır. Ama bytecode çok hızlı üretilir ve az bellek kaplar. Sayfanın hızlı açılması için bu, karlı bir takastır.

Ignition 2016'da kullanılmaya başlandı. 2017'de (V8 5.9, Chrome 59) TurboFan ile birlikte varsayılan çalıştırma hattı oldu ve eski Full-codegen ile Crankshaft derleyicilerinin yerini aldı.

### 6. Tip geri bildirimi (type feedback)

JavaScript'te bir değişkenin tipi önceden yazılmaz. Aynı `a + b` ifadesi iki sayıyı toplayabilir (`1 + 2` → `3`), iki metni birleştirebilir (`'Java' + 'Script'` → `'JavaScript'`) ya da bir sayıyla bir metni birleştirebilir (`1 + '2'` → `'12'`). Motor kod yazıldığında hangisinin olacağını bilemez.

Bu yüzden Ignition çalışırken **gözlem yapar**. Her toplama, her özellik okuma gibi işlem noktası için "buraya şimdiye kadar hangi tipler geldi?" sorusunun cevabını not eder. Bu notların tutulduğu deftere **geri bildirim vektörü** (**feedback vector**), defterin her satırına **yuva** (**slot**) denir. Yukarıdaki `Add a0, [0]` komutundaki `[0]`, bu defterin 0 numaralı satırıdır.

`topla(1, 2)`, `topla(5, 7)`, `topla(10, 20)` çağrılarından sonra 0 numaralı yuvada şu not yazar: "Buraya hep küçük tamsayılar geldi." Bu not birazdan çok işe yarayacak.

### 7. JIT katmanları: Sparkplug, Maglev, TurboFan

Bir fonksiyon çok sık çağrılmaya başladığında ya da içindeki bir döngü çok kez döndüğünde V8 onu **sıcak** (**hot**) kabul eder. Sıcak kod, daha hızlı çalışan bir katmana yükseltilir (**tier-up**). Sözlü çevirmen benzetmesine dönersek: aynı cümle defalarca söylenince çevirmen onun özenli bir yazılı çevirisini hazırlar ve artık her seferinde onu okur.

V8'de dört katman vardır:

| Katman | Türü | Yıl | Ne yapar? |
| --- | --- | --- | --- |
| Ignition | Yorumlayıcı | 2016–2017 | Bytecode'u yorumlar, tip geri bildirimi toplar. Her kod buradan başlar. |
| Sparkplug | Temel derleyici (**baseline compiler**), optimizasyon yapmaz | 2021 (V8 9.1, Chrome 91) | Bytecode'u, hiçbir analiz yapmadan doğrudan makine koduna çevirir. Çok hızlı derler; yorumlamanın getirdiği yükü ortadan kaldırır. |
| Maglev | Orta katman optimize edici derleyici (**mid-tier optimizing compiler**) | 2023 (Chrome 117) | Tip geri bildirimini kullanarak hızlıca "yeterince iyi" makine kodu üretir. TurboFan'dan çok daha hızlı derler. |
| TurboFan | Üst katman optimize edici derleyici (**top-tier optimizing compiler**) | 2017'den beri ana optimize edici | En kapsamlı optimizasyonları yapar. Örneğin çağrılan küçük bir fonksiyonun gövdesini çağıran koda yerleştirir (**inlining**), gereksiz hesapları atar, gereksiz tip kontrollerini kaldırır. Derlemesi en pahalı katmandır. |

Katmanlar arasında bir denge vardır: üst katman daha hızlı kod üretir ama derlemesi daha uzun sürer. Bir kez çalışacak bir fonksiyon için TurboFan'ın uzun derlemesini beklemek, fonksiyonu yorumlayıp geçmekten daha pahalıdır. Bu yüzden yalnızca gerçekten sık çalışan kod üst katmanlara çıkar.

::: info TurboFan'ın yeni iç yapısı
V8 ekibi son yıllarda TurboFan'ın içinde kullandığı ara gösterimi, uzun süre kullanılan "Sea of Nodes" yaklaşımından **Turboshaft** adlı, daha geleneksel bir yapıya (kontrol akış grafiği, **control-flow graph**) taşıdı ve 2025'te bu geçişi anlatan bir yazı yayımladı. Bu bir iç mimari değişikliğidir; yazdığınız kodu etkilemez.
:::

### 8. Spekülatif optimizasyon ve deoptimizasyon

Optimize edici derleyiciler, tip geri bildirimine bakarak bir **tahminde** bulunur. "Bu fonksiyona şimdiye kadar hep küçük tamsayılar geldi, bundan sonra da öyle olacak" der ve yalnızca tamsayı toplayabilen, çok hızlı bir makine kodu üretir. Bu yaklaşıma **spekülatif optimizasyon** (**speculative optimization**) denir. Spekülasyon, kanıtlanmamış bir tahmine dayanarak hareket etmek demektir.

Tahmin yanlış çıkabilir. Bu yüzden derleyici, hızlı kodun başına küçük **koruma kontrolleri** (**guards**) koyar: "Gelen değer gerçekten küçük bir tamsayı mı?" Kontrol başarısız olursa optimize kod bir kenara atılır ve çalışma, bytecode'da kaldığı yerden yorumlayıcıyla devam eder. Buna **deoptimizasyon** (**deoptimization**, kısaca **deopt**; **bailout** da denir) denir.

Bir benzetme: Bir market kasasında hep nakit ödeme yapıldığını gören müdür, "yalnızca nakit" yazan çok hızlı bir kasa açar. Kasanın girişinde bir görevli durur ve müşteriye "nakit mi?" diye sorar. Kartla ödemek isteyen biri gelirse görevli onu normal kasaya yönlendirir. Hızlı kasa yanlış ödeme almaz; sadece o müşteri için normal yola dönülür.

```js
function topla(a, b) {
  return a + b
}

for (let i = 0; i < 1_000_000; i++) {
  topla(i, 1) // Hep küçük tamsayı geliyor: topla "sıcak" hale gelir ve optimize edilir.
}

topla('Java', 'Script') // Metin geldi: "tamsayı" tahmini bozuldu → deoptimizasyon
```

Kodda neler olduğunu adım adım izleyelim:

1. Döngünün ilk turlarında `topla` Ignition'da yorumlanır. 0 numaralı yuvaya "hep küçük tamsayı" notu düşülür.
2. Birkaç bin çağrıdan sonra `topla` sıcak sayılır ve optimize edici derleyiciye gönderilir. Derleyici yalnızca tamsayı toplayan bir makine kodu üretir.
3. Döngünün kalanı bu hızlı kodla çalışır.
4. Son satırda iki metin gelir. Koruma kontrolü "bu bir tamsayı değil" der. Optimize kod atılır, çağrı yorumlayıcıda tamamlanır ve sonuç doğru olarak `'JavaScript'` çıkar.

Bunu V8'in izleme bayraklarıyla kendiniz görebilirsiniz:

```sh
node --trace-opt --trace-deopt topla.js
```

Node.js 24'te (V8 13.6) çıktıdaki ilgili satırlar kısaltılmış olarak şöyledir:

```text
[marking ... <JSFunction topla ...> for optimization to MAGLEV, ..., reason: hot and stable]
[completed compiling ... <JSFunction topla ...> (target MAGLEV) ...]
[bailout (kind: deopt-eager, reason: not a Smi): begin. deoptimizing ... <JSFunction topla ...> ...]
```

İlk satır `topla`'nın "sıcak ve kararlı" olduğu için Maglev ile optimize edilmek üzere işaretlendiğini söyler. Son satırda deoptimizasyonun nedeni yazar: `not a Smi`. **Smi** (**small integer**), V8'in küçük tamsayılar için kullandığı özel ve hızlı gösterimdir; yani "gelen değer küçük bir tamsayı değil". Hangi katmanın seçildiği ve satırların biçimi V8 sürümüne göre değişir.

Deoptimizasyon bir hata değildir; dinamik bir dili hem hızlı hem doğru çalıştırmanın bedelidir. Ama aynı fonksiyon sürekli optimize edilip geri alınırsa (**deopt loop**) performans düşer. Bu yüzden sık çağrılan fonksiyonlara hep aynı tipte değerler vermek iyi bir alışkanlıktır.

::: tip Akılda tutun
Optimize edici, geçmişe bakıp geleceği tahmin eder. Tahmin tuttukça kod hızlıdır; tutmadığında motor güvenli yola, yani yorumlayıcıya döner. Sonuç her durumda doğrudur, değişen yalnızca hızdır.
:::

## Gizli sınıflar ve satır içi önbellekler

### Nesne şekilleri (hidden classes)

JavaScript'te bir **nesne** (**object**), adlandırılmış değerleri bir arada tutan yapıdır. `{ x: 1, y: 2 }` nesnesinin `x` ve `y` adlı iki **özelliği** (**property**) vardır. Nesnelere kod çalışırken yeni özellik eklenebilir ya da özellik silinebilir.

Motor `nokta.x` gibi bir okumayı her seferinde "bu nesnede `x` adlı bir şey var mı?" diye arayarak yapsaydı çok yavaş olurdu. Bunun yerine motorlar, aynı özelliklere **aynı sırayla** sahip nesneleri gruplayan gizli bir kayıt tutar. Bunu matbu bir forma benzetebilirsiniz: Formun şablonu "1. kutu: ad, 2. kutu: soyad" diye bellidir. Her doldurulan form yalnızca kutulara yazılan değerleri taşır; hangi bilginin hangi kutuda olduğunu şablon söyler.

- V8'de bu şablonun adı **Map**'tir. JavaScript'teki `Map` nesnesiyle hiçbir ilgisi yoktur; aynı adı taşımaları talihsiz bir rastlantıdır. Genel literatürde **gizli sınıf** (**hidden class**) denir.
- SpiderMonkey'de **Shape**, JavaScriptCore'da **Structure** adını taşır.

Bir şekil "`x` özelliği 0. sırada, `y` özelliği 1. sırada" gibi bilgileri tutar. Bu sıra numarasına **ofset** (**offset**) denir. Nesnenin kendisi yalnızca değerleri saklar. Nesneye yeni bir özellik eklendiğinde nesne, bir **geçiş** (**transition**) ile yeni bir şekle geçer:

<HiddenClassDiagram />

Şekli adım adım izleyelim: `const p = {}` boş bir nesne oluşturur (şekil M0: özellik yok). `p.x = 1` satırı nesneyi M1'e geçirir (`x` → ofset 0). `p.y = 2` satırı M2'ye geçirir (`x` → 0, `y` → 1). Daha sonra `q` adlı başka bir nesneye de önce `x`, sonra `y` eklenirse motor aynı geçiş yolunu izler ve `q` da M2'yi kullanır. Ama `r` nesnesine önce `y`, sonra `x` eklenirse yol farklıdır ve `r` başka bir şekle düşer.

Bunu V8'e sorabilirsiniz. `%HaveSameMap`, V8'in yalnızca deney amaçlı açılabilen iç fonksiyonlarından biridir; iki nesnenin aynı şekli kullanıp kullanmadığını söyler:

```js
// Çalıştırmak için: node --allow-natives-syntax sekil.js
const a = { x: 1, y: 2 }
const b = { x: 3, y: 4 }
const c = { y: 4, x: 3 }

console.log(%HaveSameMap(a, b)) // → true  (aynı özellikler, aynı sıra)
console.log(%HaveSameMap(a, c)) // → false (aynı özellikler, farklı sıra)
```

`a` ile `b`'nin değerleri farklıdır ama ikisi de "önce `x`, sonra `y`" şablonunu kullanır. `c`'de özellikler aynıdır ama sırası farklıdır; bu yüzden şablonu da farklıdır.

`%` ile başlayan bu sözdizimi normal JavaScript değildir. Yalnızca `--allow-natives-syntax` bayrağıyla, motoru incelemek için çalışır; gerçek kodda kullanılmaz.

### Satır içi önbellek (inline cache)

Şekillerin asıl faydası burada ortaya çıkar. Motor, kodda `p.x` gibi bir özellik okumanın yapıldığı **her nokta** için küçük bir hafıza tutar: "Bu noktaya en son şu şekilde bir nesne geldi ve `x` onun 0. kutusundaydı." Buna **satır içi önbellek** (**inline cache**, IC) denir. Bir dahaki seferde gelen nesnenin şekli aynıysa motor aramaz, değeri doğrudan 0. kutudan alır.

Bir postacı düşünün. Bir apartmana ilk geldiğinde Ayşe Hanım'ın kutusunu bulmak için bütün isimleri okur. Ama her gün aynı apartmana geliyorsa bir süre sonra "Ayşe Hanım, soldan üçüncü kutu" diye bilir ve hiç okumadan mektubu atar. Apartmanın kutu düzeni değişirse yeniden okuması gerekir.

Bir erişim noktasının kaç farklı şekil gördüğüne göre dört durumu vardır:

| IC durumu | Anlamı | Hız |
| --- | --- | --- |
| Başlatılmamış (**uninitialized**) | Bu satır henüz hiç çalışmadı. | — |
| Tek biçimli (**monomorphic**) | Hep aynı şekil geldi. | En hızlı: tek kontrol, doğrudan okuma. |
| Çok biçimli (**polymorphic**) | Birkaç farklı şekil geldi (V8'de en fazla 4). | Hızlı: bilinen şekiller sırayla denenir. |
| Aşırı çok biçimli (**megamorphic**) | Çok sayıda farklı şekil geldi. | Yavaş: motor genel bir aramaya döner. |

```js
function uzunluk(p) {
  return Math.sqrt(p.x * p.x + p.y * p.y) // p.x ve p.y okumaları birer IC kullanır
}

class Nokta {
  constructor(x, y) {
    this.x = x // her Nokta önce x'i,
    this.y = y // sonra y'yi alır: hepsi aynı şekli paylaşır
  }
}

for (let i = 0; i < 1e5; i++) uzunluk(new Nokta(i, i)) // hep aynı şekil: monomorphic

uzunluk({ y: 1, x: 1 })       // farklı sıra, farklı şekil → polymorphic
uzunluk({ x: 1, y: 1, z: 1 }) // bir şekil daha
```

Döngü boyunca `uzunluk` fonksiyonuna 100 000 kez `Nokta` nesnesi gelir. Hepsi `constructor` içinde aynı sırayla oluşturulduğu için aynı şekli taşır; IC tek biçimli kalır ve okuma en hızlı yoldan yapılır. Son iki satır farklı şekiller getirir ve IC çok biçimli hale gelir. Burada `class`, aynı yapıda nesneler üretmeye yarayan bir kalıptır; sınıflar ilerleyen bölümlerde anlatılacak.

### Şekli bozan durumlar

Bu bilgilerden doğrudan üç pratik kural çıkar. Bunlar yalnızca sık çalışan (sıcak) kodda fark yaratır; sıradan kodda bunları dert etmenize gerek yoktur.

::: warning Özellikleri farklı sırayla eklemek
`{ x, y }` ile `{ y, x }` motor için farklı şekillerdir. Aynı türden nesneleri hep aynı yerde (tercihen bir `constructor`'da ya da tek bir nesne değişmeziyle) ve aynı sırayla oluşturun.
:::

::: warning Sıcak kodda `delete` kullanmak
`delete nesne.x` çoğu zaman nesneyi şekil sisteminden çıkarır ve yavaş **sözlük moduna** (**dictionary mode**) geçirir. Bu modda özellikler, form şablonu yerine her seferinde aranan bir listede tutulur. Node.js'te `%HasFastProperties` ile denendiğinde `delete` sonrası nesnenin hızlı özelliklerini kaybettiği, değeri `undefined` yapılan nesnenin ise kaybetmediği görülür. Sık çalışan kodda bir özelliği silmek yerine değerini `undefined` ya da `null` yapmak genellikle daha iyidir.
:::

::: warning Nesneye sonradan rastgele özellik eklemek
Oluşturulduktan sonra duruma göre farklı özellikler eklenen nesneler çok sayıda farklı şekle bölünür. Bu nesneleri okuyan satırlar aşırı çok biçimli hale gelir. Bütün alanları başlangıçta, varsayılan değerleriyle tanımlayın: `{ ad: '', yas: 0, eposta: null }`.
:::

## Diğer motorların katmanları

Bütün modern motorlar "önce hızlı başla, sık çalışan kodu sonra optimize et" fikrini katmanlı (**tiered**) bir mimariyle uygular. Adlar farklıdır ama yapı benzerdir:

| Motor | Katmanlar (yavaştan hızlıya) |
| --- | --- |
| V8 | Ignition (yorumlayıcı) → Sparkplug (temel JIT) → Maglev (orta katman) → TurboFan (üst katman) |
| SpiderMonkey | C++ yorumlayıcı → Baseline Interpreter → Baseline Compiler → Warp (WarpMonkey; Firefox 83, 2020; IonMonkey'nin arka ucunu kullanır) |
| JavaScriptCore | LLInt (Low Level Interpreter) → Baseline JIT → DFG JIT (Data Flow Graph) → FTL JIT (Faster Than Light, B3 arka ucu) |
| Hermes | Uygulama paketlenirken önceden üretilen bytecode → çalışma anında yorumlayıcı (JIT yerine hızlı açılışa odaklanır) |

SpiderMonkey'in Warp'ı tip bilgisini **CacheIR** adlı ortak bir ara gösterimden alır. JavaScriptCore'un DFG ve FTL katmanları da tip tahmini ve deoptimizasyon kullanır; JSC belgelerinde deoptimizasyona **OSR exit** denir.

::: details Motorların diğer bileşenleri
- **Düzenli ifade motoru**: Metin içinde desen aramaya yarayan düzenli ifadeleri (**regular expression**) çalıştırır. V8'de Irregexp; SpiderMonkey Firefox 78'den beri Irregexp'in bir uyarlamasını kullanır; JavaScriptCore'da YARR.
- **Uluslararasılaştırma**: Tarih, sayı ve metinleri dile göre biçimlendiren `Intl` API'leri (ECMA-402) için genellikle ICU kütüphanesi kullanılır.
- **WebAssembly**: Motorlar JavaScript'in yanında WebAssembly modüllerini de çalıştırır. V8'de bu iş için Liftoff temel derleyicisi ve TurboFan kullanılır.
- **OSR** (**on-stack replacement**, yığın üzerinde değiştirme): Çok uzun süren bir döngü çalışırken, fonksiyonun bitmesini beklemeden döngünün ortasında optimize koda geçme tekniği.
:::

## Bellek: call stack ve heap

Motor, programın verilerini iki ayrı bölgede tutar. Bir mutfak benzetmesiyle:

- **Çağrı yığını** (**call stack**) tezgahtaki tabak yığınına benzer. Bir fonksiyon çağrıldığında yığının üstüne o çağrının bilgilerini taşıyan bir **çerçeve** (**stack frame**) konur: parametreler, yerel değişkenler, işi bitince nereye dönüleceği. Fonksiyon bitince çerçeve üstten alınır. Son konan ilk alınır (**LIFO**, **last in, first out**). Tezgah küçüktür: yığın çok yükselirse (örneğin kendini durmadan çağıran bir fonksiyonla) motor `RangeError: Maximum call stack size exceeded` hatası verir. Ayrıntılar: [JavaScript Runtime](./javascript-runtime).
- **Bellek yığını** (**heap**) arka taraftaki geniş depoya benzer. Nesneler, diziler, fonksiyonlar ve metinler burada yaşar. Boyutu ihtiyaca göre büyür; düzenini çöp toplayıcı sağlar.

Türkçede ikisine de "yığın" denmesi kafa karıştırabilir. Bu yüzden bu notlarda ikincisi için çoğunlukla İngilizce adı **heap** kullanılır.

```js
function kullanici() {
  const ad = 'Ada'               // basit bir değer: çerçevede durabilir
  const profil = { ad, yas: 36 } // nesne heap'te; çerçevede yalnızca ona bir başvuru var
  return profil
}

const p = kullanici() // çerçeve yığından kalktı ama nesne heap'te yaşamaya devam eder
console.log(p)        // → { ad: 'Ada', yas: 36 }
```

Kodu adım adım izleyelim:

1. `kullanici()` çağrılınca çağrı yığınına onun çerçevesi konur.
2. `{ ad, yas: 36 }` nesnesi heap'te oluşturulur. Çerçevedeki `profil` değişkeni nesnenin kendisini değil, nesnenin heap'teki yerini gösteren bir **başvuru** (**reference**) tutar. Bunu deponun raf numarası gibi düşünün.
3. `return profil` bu başvuruyu dışarı verir ve çerçeve yığından kaldırılır.
4. Nesne hala heap'tedir, çünkü dışarıdaki `p` değişkeni artık aynı raf numarasını tutar.

## Çöp toplama

JavaScript'te işiniz biten bir nesneyi bellekten elle silmezsiniz. **Çöp toplayıcı** (**garbage collector**, GC) artık hiçbir yerden ulaşılamayan nesneleri bulur ve yerlerini geri alır. Peki "ulaşılamayan" ne demek?

### Erişilebilirlik (reachability)

Elinizde ipleri tuttuğunuz bir demet balon düşünün. Bazı balonlar doğrudan elinizdeki iplere, bazıları da başka balonlara bağlıdır. Bir ipi bıraktığınızda o balon ve yalnızca ona bağlı olan balonlar uçup gider.

Çöp toplayıcı için "el" **köklerdir** (**roots**): küresel değişkenler, o anda çağrı yığınında çalışan fonksiyonların yerel değişkenleri ve host'un tuttuğu başvurular (örneğin bir düğmeye bağlı olay dinleyicileri). Bir nesneye köklerden başlayan bir başvuru zinciriyle ulaşılabiliyorsa nesne "canlı"dır. Hiçbir kökten ulaşılamayan nesne "çöp"tür.

```js
let kullanici = { ad: 'Ada' } // nesneye 'kullanici' değişkeni üzerinden ulaşılabiliyor
kullanici = null              // ip bırakıldı: nesneye artık hiçbir yerden ulaşılamıyor
```

İkinci satırdan sonra `{ ad: 'Ada' }` nesnesi çöptür. Hemen silinmez; çöp toplayıcı bir sonraki çalışmasında onun yerini geri alır. Çöp toplayıcının ne zaman çalışacağına motor karar verir.

### İşaretle ve süpür (mark-and-sweep)

Modern motorların temel algoritmasının adı **işaretle ve süpür**dür (**mark-and-sweep**):

1. **İşaretleme** (**marking**): Köklerden başlanır ve ulaşılan her nesne "canlı" diye işaretlenir. O nesnenin başvurduğu nesnelere de geçilir ve bu böyle sürer. Balon benzetmesinde: elinizden başlayıp her ipi takip ederek ulaştığınız her balona bir çıkartma yapıştırmak.
2. **Süpürme** (**sweeping**): İşaretlenmemiş, yani çıkartması olmayan nesnelerin yerleri boş olarak kaydedilir.
3. **Sıkıştırma** (**compaction**, her seferinde yapılmaz): Canlı nesneler bir araya taşınır. Böylece bellekteki küçük boşluklar birleşir; buna bellek parçalanmasını (**fragmentation**) azaltmak denir.

Daha eski bir yöntem olan **başvuru sayma** (**reference counting**), her nesneye kaç başvuru olduğunu sayar ve sayı sıfıra inince nesneyi siler. Bu yöntemin bir zayıflığı vardır: Birbirine başvuran ama dışarıdan ulaşılamayan iki nesnenin sayısı hiç sıfıra inmez. Buna **döngüsel başvuru** (**circular reference**) denir. Eski Internet Explorer sürümlerindeki ünlü bellek sızıntılarının bir kısmı bu yüzdendi. İşaretle ve süpür bu sorunu yaşamaz, çünkü sayıya değil köklerden ulaşılabilirliğe bakar:

```js
function dongu() {
  const a = {}
  const b = {}
  a.b = b // a, b'ye başvuruyor
  b.a = a // b de a'ya başvuruyor: döngüsel başvuru
}

dongu() // fonksiyon bitince a ve b'ye hiçbir kökten ulaşılamaz → ikisi de toplanır
```

Fonksiyon çalışırken `a` ve `b`'ye çağrı yığınındaki çerçeveden ulaşılabilir. Fonksiyon bitip çerçeve kaldırılınca birbirlerini tutsalar bile köklerle bağları kopar. Başvuru sayma bunları silemezdi; işaretle ve süpür siler.

### Kuşak hipotezi ve V8 Orinoco

Çöp toplayıcıların dayandığı önemli bir gözlem vardır: **kuşak hipotezi** (**generational hypothesis**), yani "nesnelerin çoğu genç ölür". Bir fonksiyonun içinde oluşturulan geçici nesnelerin büyük kısmı, fonksiyon biter bitmez çöpe dönüşür. Uzun yaşayan nesneler ise azınlıktadır ama gerçekten uzun yaşar.

Bu yüzden V8 heap'i iki kuşağa ayırır:

- **Genç kuşak** (**young generation**): Yeni nesneler burada doğar. Bu bölge küçüktür ve iki yarıya (**semi-space**) bölünmüştür. **Scavenger** adlı toplayıcı yalnızca canlı nesneleri bir yarıdan diğerine kopyalar; geride kalan her şeyi tek hamlede çöp sayar. Canlı nesne az olduğu için bu işlem çok hızlıdır ve sık yapılır (**minor GC**).
- **Yaşlı kuşak** (**old generation**): İki toplamadan sağ çıkan nesneler buraya taşınır (**promotion**, terfi). Burada işaretle, süpür ve sıkıştır yöntemi kullanılır (**major GC**). Daha seyrek ama daha uzun süren bir toplamadır.

Çöp toplama çalışırken JavaScript kodunun bir süre durması gerekebilir. Buna **dünyayı durdur** duraklaması (**stop-the-world pause**) denir. Bu duraklama uzarsa animasyonlar takılır, sayfa tepkisizleşir. V8'in çöp toplayıcı projesinin adı **Orinoco**'dur ve amacı bu duraklamayı en aza indirmektir:

| Teknik | Açıklama |
| --- | --- |
| Paralel (**parallel**) | Duraklama sırasındaki işi birden çok yardımcı iş parçacığı birlikte yapar; durma süresi kısalır. |
| Artımlı (**incremental**) | İşaretleme küçük parçalara bölünür ve JavaScript'in çalışması arasına serpiştirilir. Tek büyük duraklama yerine birçok küçük duraklama olur. |
| Arka planda (**concurrent**) | İşaretleme ve süpürmenin bir kısmı, JavaScript ana iş parçacığında çalışmayı sürdürürken arka plandaki iş parçacıklarında yapılır. |
| Boşta toplama (**idle-time GC**) | Chrome, ekrana iki kare çizimi arasında boş zaman kalırsa bu zamanı çöp toplamaya ayırır. |

Burada **iş parçacığı** (**thread**), bir programın içinde aynı anda yürüyebilen ayrı bir çalışma akışıdır. JavaScript kodunuz tek bir iş parçacığında çalışır, ama motor kendi işleri için arka planda başka iş parçacıkları kullanabilir.

SpiderMonkey de kuşaklı, artımlı ve sıkıştırmalı bir çöp toplayıcı kullanır. JavaScriptCore'un arka planda çalışan toplayıcısının adı **Riptide**'dır. Tarayıcıda sayfa öğelerinin (DOM) C++ tarafındaki nesneleri ayrıca yönetilir; Chrome'da bu C++ toplayıcısının adı **Oilpan**'dır.

### Bellek sızıntıları

Çöp toplayıcı yalnızca **ulaşılamayan** nesneleri toplayabilir. Artık ihtiyacınız olmayan ama hala bir yerden başvurulan nesneler bellekte kalır. Buna **bellek sızıntısı** (**memory leak**) denir. Balon benzetmesiyle: uçmasını istediğiniz balonun ipini farkında olmadan hala tutuyorsunuzdur. Sızıntı sayfa açık kaldıkça büyür ve sonunda sayfayı ya da sunucuyu yavaşlatır.

En sık görülen dört sızıntı kaynağı şunlardır:

::: warning Unutulan zamanlayıcılar ve dinleyiciler
```js
const buyukVeri = new Array(1e6).fill('*') // bir milyon elemanlı büyük bir dizi
const id = setInterval(() => console.log(buyukVeri.length), 1000)
// Zamanlayıcı her saniye çalışır ve buyukVeri'yi kullanır.
// clearInterval(id) çağrılmazsa zamanlayıcı hiç durmaz, buyukVeri de hiç toplanmaz.

window.addEventListener('resize', yenidenCiz) // tarayıcıda: pencere boyutu değişince çalışır
// Bu dinleyiciye artık gerek kalmadığında
// window.removeEventListener('resize', yenidenCiz) ile kaldırılmalıdır.
```
Çalışmaya devam eden bir zamanlayıcı ya da kayıtlı bir dinleyici host tarafından tutulur, yani bir köktür. Kullandığı her şey de onunla birlikte canlı kalır.
:::

::: warning Sayfadan kaldırılmış ama hala tutulan öğeler
Sayfadan kaldırdığınız bir öğeye bir değişkende başvuru tutmaya devam ederseniz, öğe ekranda görünmez ama kendisi ve içindeki bütün alt öğeler bellekte kalır. Buna kopuk DOM ağacı (**detached DOM tree**) denir.
:::

::: warning Sınırsız büyüyen önbellekler
```js
const onbellek = new Map()

function getir(nesne) {
  if (!onbellek.has(nesne)) onbellek.set(nesne, pahaliHesap(nesne))
  return onbellek.get(nesne)
}
// Map, anahtarlarını sıkıca tutar: anahtar olarak verilen nesneler
// programın başka hiçbir yerinde kullanılmasa bile toplanmaz.
// Anahtar bir nesneyse WeakMap kullanın: anahtara başka yerden
// ulaşılamaz hale gelince kayıt da kendiliğinden silinir.
```
Önbellek (**cache**), pahalı bir hesabın sonucunu tekrar kullanmak için saklamaktır. Saklanan her şey bir yerden tutulduğu için, sınırı olmayan bir önbellek zamanla bir sızıntıya dönüşür.
:::

::: warning Yanlışlıkla oluşan küresel değişkenler
Katı mod (**strict mode**) kapalıyken, hiç tanımlanmamış bir ada değer atarsanız JavaScript sessizce yeni bir küresel değişken oluşturur. Küresel değişkenler köklerdir ve sayfa kapanana kadar yaşar. Katı mod bu atamayı hataya çevirir; ayrıntılar [Katı mod](../02-basic-syntax/strict-mode) sayfasında. Benzer biçimde, uzun yaşayan bir fonksiyon dışarıdaki büyük bir değişkeni kullanıyorsa o değişken de fonksiyon kadar yaşar. Bu davranışın adı **kapanış**tır (**closure**) ve ilerleyen bölümlerde anlatılacak.
:::

Bellek sorunlarını Chrome DevTools'un **Memory** panelinde bellek anlık görüntüsü (**heap snapshot**) alıp iki anlık görüntüyü karşılaştırarak bulabilirsiniz. Node.js'te `node --inspect` ile aynı araçlara bağlanabilir, `process.memoryUsage()` ile o anki bellek kullanımını görebilir, `--max-old-space-size` bayrağıyla yaşlı kuşağın sınırını değiştirebilirsiniz.

## Pratik performans önerileri

Bu sayfadaki bilgilerden doğan öneriler aşağıdadır. Her birinin nedenini yukarıda gördünüz:

- **Nesne şekillerini tutarlı tutun.** Aynı türden nesneleri aynı yerde, aynı alanlarla ve aynı sırayla oluşturun. Böylece erişim noktaları tek biçimli kalır. Sınıflar (`class`) ve nesne üreten fonksiyonlar bunun için uygundur.
- **Sık çalışan kodda `delete` kullanmayın.** Alanı `undefined` yapın ya da yeni bir nesne oluşturun. `delete` nesneyi yavaş sözlük moduna düşürebilir.
- **Fonksiyonlara hep aynı tipte değer verin.** Sık çağrılan bir fonksiyon bazen sayı, bazen metin alırsa optimize edici tahminde bulunamaz ya da tahmini sık sık bozulur.
- **Dizileri tek tipli ve boşluksuz tutun.** Yalnızca tamsayı, yalnızca ondalıklı sayı ya da yalnızca nesne içeren diziler daha verimli saklanır. `dizi[1000] = x` gibi aradaki konumları boş bırakan atamalar diziyi daha yavaş bir saklama biçimine geçirebilir.
- **`eval` ve `with` kullanmayın.** Bu ikisi, motorun kodu önceden çözümlemesini engeller ve optimizasyonu zorlaştırır; ayrıca güvenlik ve okunabilirlik sorunları yaratır.
- **Erken optimizasyon yapmayın.** Motorlar her sürümde değişir; dün geçerli olan bir hile bugün işe yaramayabilir. Önce okunabilir kod yazın. Sonra DevTools'un **Performance** paneliyle ya da `node --cpu-prof` ile ölçün ve yalnızca gerçekten yavaş olan yeri düzeltin.

::: tip Akılda tutun
Motorun en sevdiği kod **tahmin edilebilir** koddur: aynı şekilde nesneler, aynı tipte değerler. Ama ölçmeden optimizasyon yapmayın; okunabilir kod her zaman önce gelir.
:::

## Motor sürümünü öğrenme

Kullandığınız motorun sürümünü şöyle öğrenebilirsiniz:

```sh
# Node.js'in kullandığı V8 sürümü
node -p process.versions.v8
# → örneğin 13.6.233.17-node.63

# Node.js'in bütün bileşenlerinin sürümleri (v8, uv, openssl, icu…)
node -p process.versions

# Deno, kendi sürümüyle birlikte V8 ve TypeScript sürümünü yazdırır
deno --version
```

Chrome'da adres çubuğuna `chrome://version` yazarak V8 sürümünü görebilirsiniz. Tarayıcıda çalışan kodun hangi motorla çalıştığını kodun içinden öğrenmeye çalışmanız genellikle gerekmez. Bunun yerine kullanmak istediğiniz özelliğin var olup olmadığını denetlemek doğru yoldur; buna [özellik tespiti](./environments#ortam-tespiti) denir.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| JavaScript motoru | JavaScript engine | Kodu ayrıştırıp çalıştıran ve belleği yöneten program. |
| Makine kodu | Machine code | İşlemcinin doğrudan çalıştırdığı sayısal komutlar. |
| Yorumlayıcı | Interpreter | Kodu adım adım okuyup hemen çalıştıran bileşen. Hızlı başlar, yavaş çalışır. |
| Derleyici | Compiler | Kodu önceden makine koduna çeviren bileşen. Geç başlar, hızlı çalışır. |
| Anında derleme | Just-in-time (JIT) compilation | Kodun, program çalışırken ihtiyaç anında makine koduna derlenmesi. |
| Sözcük çözümleyici | Lexer / scanner / tokenizer | Metni token'lara ayıran bileşen. |
| Belirteç | Token | Dilin anlamlı en küçük birimi: anahtar sözcük, tanımlayıcı, operatör, değişmez. |
| Ayrıştırıcı | Parser | Token'ları dilbilgisi kurallarına göre inceleyip AST üreten bileşen. |
| Soyut sözdizimi ağacı | Abstract Syntax Tree (AST) | Kodun parçalarının birbiriyle ilişkisini gösteren ağaç. |
| Tembel ayrıştırma | Lazy parsing | Fonksiyon gövdelerini çağrılana kadar tam ayrıştırmama tekniği. |
| Ön ayrıştırıcı | Preparser | Fonksiyon gövdesine yalnızca hızlıca göz gezdiren ayrıştırıcı. |
| Ara kod | Bytecode | Yorumlayıcının çalıştırdığı sıkı, düz komut listesi. |
| Ara gösterim | Intermediate representation (IR) | Kaynak kod ile makine kodu arasında kullanılan iç biçim. |
| Akümülatör | Accumulator | Ignition'da işlemlerin üzerinde yapıldığı özel yazmaç; hesap makinesinin ekranı gibi. |
| Sıcak kod | Hot code | Sık çalışan fonksiyon ya da döngü. |
| Katman yükseltme | Tier-up | Sıcak kodun daha hızlı bir derleme katmanına geçirilmesi. |
| Tip geri bildirimi | Type feedback | Kod çalışırken hangi tiplerin geldiğine dair toplanan bilgi. |
| Geri bildirim vektörü | Feedback vector | V8'de tip geri bildiriminin saklandığı yapı. |
| Spekülatif optimizasyon | Speculative optimization | Gözlenen tiplerin değişmeyeceği tahminiyle hızlı kod üretme. |
| Koruma kontrolü | Guard / check | Optimize kodun, tahminin hala geçerli olup olmadığını denetleyen küçük kontrolü. |
| Deoptimizasyon | Deoptimization (deopt, bailout) | Tahmin bozulunca optimize koddan yorumlayıcıya geri dönme. |
| Satır içi açma | Inlining | Çağrılan fonksiyonun gövdesini çağıran koda yerleştirme. |
| Gizli sınıf / şekil | Hidden class / Map / Shape / Structure | Aynı özelliklere aynı sırayla sahip nesneleri gruplayan iç şablon. |
| Satır içi önbellek | Inline cache (IC) | Bir erişim noktasında görülen şekilleri hatırlayan küçük hafıza. |
| Tek / çok / aşırı çok biçimli | Monomorphic / polymorphic / megamorphic | Bir erişim noktasının gördüğü şekil sayısına göre durumu. |
| Sözlük modu | Dictionary mode | Nesnenin özelliklerinin şablon yerine yavaş bir sözlükte tutulduğu durum. |
| Yığın üzerinde değiştirme | On-stack replacement (OSR) | Çalışmakta olan bir döngüyü ortasında optimize koda taşıma. |
| Çağrı yığını | Call stack | Çalışan fonksiyon çağrılarının çerçevelerini tutan, son giren ilk çıkar yapı. |
| Yığın çerçevesi | Stack frame | Bir fonksiyon çağrısının çağrı yığınındaki kaydı. |
| Bellek yığını | Heap | Nesnelerin yaşadığı, boyutu ihtiyaca göre büyüyen bellek bölgesi. |
| Başvuru | Reference | Bir nesnenin heap'teki yerini gösteren değer. |
| Çöp toplayıcı | Garbage collector (GC) | Ulaşılamayan nesnelerin belleğini geri alan bileşen. |
| Erişilebilirlik | Reachability | Bir nesneye köklerden bir başvuru zinciriyle ulaşılabilmesi. |
| Kök | Root | Çöp toplayıcının aramaya başladığı başlangıç noktaları: küresel değişkenler, yığındaki yerel değişkenler… |
| İşaretle ve süpür | Mark-and-sweep | Canlı nesneleri işaretleyip kalanları temizleyen algoritma. |
| Başvuru sayma | Reference counting | Her nesneye kaç başvuru olduğunu sayan eski yöntem; döngüsel başvuruları toplayamaz. |
| Kuşak hipotezi | Generational hypothesis | Nesnelerin çoğunun genç öldüğü gözlemi. |
| Genç / yaşlı kuşak | Young / old generation | Heap'in yeni ve uzun yaşayan nesneler için ayrılmış bölgeleri. |
| Dünyayı durdur duraklaması | Stop-the-world pause | Çöp toplama sırasında JavaScript'in durduğu süre. |
| İş parçacığı | Thread | Bir programın içinde aynı anda yürüyebilen ayrı çalışma akışı. |
| Bellek sızıntısı | Memory leak | Artık gerekmeyen ama hala başvurulan nesnelerin bellekte kalması. |
| Uyumluluk test seti | Test262 | Bir motorun ECMAScript standardına uyumunu ölçen resmi test seti. |

## Özet

::: tip Özet
- İşlemci yalnızca makine kodunu anlar. JavaScript motoru, metin olarak yazdığınız kodu işlemcinin çalıştırabileceği hale getirir ve çalıştırır.
- Motor kodu önce token'lara, token'ları AST'ye, AST'yi bytecode'a çevirir. Bytecode'u yorumlayarak hızlı başlar; sık çalışan kodu JIT ile makine koduna derleyerek hızlanır.
- Sözdizimi hatası ayrıştırma aşamasında yakalanır; o zaman dosyanın hiçbir satırı çalışmaz.
- V8'in katmanları: Ignition (yorumlayıcı) → Sparkplug (temel JIT, 2021) → Maglev (orta katman, 2023) → TurboFan (üst katman). SpiderMonkey'de Baseline ve Warp, JavaScriptCore'da LLInt, Baseline, DFG ve FTL vardır.
- Optimize ediciler, toplanan tip geri bildirimine dayanarak tahminde bulunur. Tahmin bozulursa deoptimizasyon olur ve kod yorumlayıcıda doğru biçimde devam eder.
- Gizli sınıflar (Map / Shape) ve satır içi önbellekler özellik okumayı hızlandırır. Özellikleri aynı sırayla eklemek ve sık çalışan kodda `delete` kullanmamak bu yüzden önemlidir.
- Fonksiyon çağrıları çağrı yığınında, nesneler heap'te tutulur. Çöp toplayıcı, köklerden ulaşılamayan nesneleri işaretle ve süpür yöntemiyle toplar; V8 Orinoco kuşaklı, paralel, artımlı ve arka planda çalışır.
- Bellek sızıntıları unutulan zamanlayıcılardan, dinleyicilerden, sayfadan kaldırılmış ama tutulan öğelerden ve sınırsız önbelleklerden doğar.
:::

## Kaynaklar

- [V8 blog: Launching Ignition and TurboFan](https://v8.dev/blog/launching-ignition-and-turbofan)
- [V8 blog: Sparkplug, a non-optimizing JavaScript compiler](https://v8.dev/blog/sparkplug)
- [V8 blog: Maglev, V8's fastest optimizing JIT](https://v8.dev/blog/maglev)
- [V8 blog: Land ahoy: leaving the Sea of Nodes](https://v8.dev/blog/leaving-the-sea-of-nodes)
- [V8 blog: Blazingly fast parsing, part 2: lazy parsing](https://v8.dev/blog/preparser)
- [V8 blog: Fast properties in V8](https://v8.dev/blog/fast-properties)
- [V8 blog: Trash talk: the Orinoco garbage collector](https://v8.dev/blog/trash-talk)
- [SpiderMonkey belgeleri](https://firefox-source-docs.mozilla.org/js/index.html)
- [Mozilla Hacks: Warp, improved JS performance in Firefox 83](https://hacks.mozilla.org/2020/11/warp-improved-js-performance-in-firefox-83/)
- [WebKit blog: Speculation in JavaScriptCore](https://webkit.org/blog/10308/speculation-in-javascriptcore/)
- [MDN: Memory management](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Memory_management)
- [Test262](https://github.com/tc39/test262)
