---
title: JavaScript'in özellikleri
description: JavaScript'i tanımlayan dil özellikleri; tip sistemi, prototipler, fonksiyonlar, kapsam, asenkron model, bellek yönetimi, modüller ve diğerleri, sıfırdan başlayan biri için.
---

# JavaScript'in özellikleri

Her programlama dilinin bir "karakteri" vardır: Değerlere nasıl davrandığı, kodu nasıl çalıştırdığı, hangi yazım tarzlarına izin verdiği. Bu sayfa JavaScript'in karakterini oluşturan temel özellikleri tek tek tanıtır. Her özellik için önce gereken kavramları açıklar, sonra küçük bir örnekle nasıl göründüğünü gösterir ve konunun ilerleyen bölümlerde nerede ayrıntılı işleneceğini söyler.

Bu sayfadaki her şeyi ilk okumada ezberlemeniz gerekmez. Amaç, dilin genel haritasını görmeniz ve ileride bir kavramla karşılaştığınızda "bunu daha önce duymuştum" diyebilmenizdir.

::: info Bu konuda
- Kodun çalıştırılması: yorumlama ve JIT derleme
- Tip sistemi: dinamik ve zayıf tipleme, sekiz veri tipi, tip zorlaması
- Nesne modeli: prototipler ve `class` sözdizimi
- Fonksiyonlar: birinci sınıf ve yüksek mertebeden fonksiyonlar, kapanışlar
- Kapsam, yukarı taşıma (hoisting) ve geçici ölü bölge
- Tek iş parçacığı, asenkron ve olay güdümlü model
- Otomatik bellek yönetimi, dinamik nesneler, çok paradigmalılık
- Modüller, katı mod, ASI, Unicode metinler, sayı tipleri, geriye dönük uyumluluk
:::

## Kod örneklerini okumadan önce

Bu sayfadaki örnekleri okuyabilmeniz için birkaç temel parçayı tanıyalım:

```js
// İki eğik çizgiyle başlayan satırlar yorumdur; JavaScript onları yok sayar.

let yas = 30            // "yas" adında bir değişken oluştur, içine 30 koy
const ad = 'Ada'        // "ad" adında, sonradan başka değer atanamayan bir değişken
console.log(ad)         // değeri konsola yazdırır: Ada

yas + 1                 // → 31
```

- **Değer** (**value**): Programın üzerinde çalıştığı veridir: `30` bir sayı, `'Ada'` bir **metin** (**string**). String'ler tırnak içinde yazılır.
- **Değişken** (**variable**): Bir değere verilen addır. Üzerinde ad yazan bir kutu gibi düşünebilirsiniz. `let` ile oluşturulan değişkene sonradan yeni bir değer atanabilir; `const` ile oluşturulana atanamaz.
- **`console.log(...)`**: Parantez içindeki değeri ekrana, geliştirici konsoluna yazdırır.
- **`// →`**: Bu sayfada, bir satırın **sonucunu** göstermek için kullanılan bir gösterimdir. `yas + 1 // → 31`, "bu ifadenin sonucu 31'dir" demektir. Bu sonuçları tarayıcı konsolunda ya da Node.js'te kendiniz deneyerek görebilirsiniz.

::: info İki farklı "özellik"
Bu sayfanın başlığındaki "özellik", dilin bir niteliği (**feature**) anlamındadır. İlerleyen bölümlerde "nesnenin özelliği" ifadesiyle de karşılaşacaksınız; o, bir nesnenin içinde adıyla saklanan bir değerdir (**property**). İkisi farklı kavramlardır.
:::

## Genel bakış

| # | Özellik | İngilizce | Tek cümlede |
| --- | --- | --- | --- |
| 1 | Yorumlanan ve JIT derlenen | Interpreted & JIT-compiled | Ayrı bir derleme adımı yoktur; motor kodu çalıştırırken makine koduna çevirir. |
| 2 | Dinamik tipli | Dynamically typed | Tip değişkene değil değere aittir ve kod çalışırken denetlenir. |
| 3 | Zayıf tipli | Weakly typed | Farklı tipler bir işlemde karşılaşınca kendiliğinden dönüştürülür. |
| 4 | Prototip tabanlı | Prototype-based | Nesneler, başka nesnelerin yeteneklerini doğrudan kullanabilir. |
| 5 | Birinci sınıf fonksiyonlar | First-class functions | Fonksiyonlar da sayılar gibi birer değerdir. |
| 6 | Kapanışlar | Closures | Bir fonksiyon, oluşturulduğu yerdeki değişkenleri hatırlar. |
| 7 | Sözcüksel kapsam | Lexical scope | Bir değişkenin nereden görülebileceği, kodun yazıldığı yere göre belirlenir. |
| 8 | Tek iş parçacıklı | Single-threaded | Kodunuz tek bir işçi tarafından, adım adım çalıştırılır. |
| 9 | Asenkron, engellemeyen | Asynchronous, non-blocking | Uzun işler beklenmez; sonuçları hazır olunca işlenir. |
| 10 | Olay güdümlü | Event-driven | Program, tıklama gibi olaylara tepki vererek ilerler. |
| 11 | Otomatik bellek yönetimi | Garbage collection | Artık kullanılamayan bellek kendiliğinden geri alınır. |
| 12 | Dinamik nesneler | Dynamic objects | Nesnelere kod çalışırken özellik eklenip silinebilir. |
| 13 | Çok paradigmalı | Multi-paradigm | Aynı problem farklı programlama tarzlarıyla çözülebilir. |
| 14 | Modüler | Modules (ESM) | Kod, `import` ve `export` ile dosyalara bölünür. |
| 15 | Katı mod | Strict mode | Hataya açık eski davranışları kapatan çalışma biçimi. |
| 16 | Otomatik noktalı virgül | ASI | JavaScript bazı noktalı virgülleri kendisi ekler. |
| 17 | Unicode metinler | UTF-16 strings | String'ler UTF-16 kod birimlerinden oluşur. |
| 18 | İki sayı tipi | Number & BigInt | Ondalıklı sayılar için `Number`, çok büyük tam sayılar için `BigInt`. |
| 19 | Büyük/küçük harfe duyarlı | Case-sensitive | `ad` ile `Ad` iki farklı addır. |
| 20 | Geriye dönük uyumlu | Backward compatible | Eski kod yeni tarayıcılarda da çalışır. |
| 21 | Platformdan bağımsız | Platform-independent | Motoru olan her ortamda aynı kod çalışır. |

## 1. Yorumlanan ve JIT derlenen

Sizin yazdığınız, insanların okuyabildiği koda **kaynak kod** (**source code**) denir. İşlemci ise kaynak kodu anlamaz; yalnızca kendi dili olan **makine kodunu** (**machine code**) çalıştırır. Bu yüzden her programlama dilinde kaynak kodu bir şekilde makine diline çeviren bir ara adım vardır. İki temel yol bulunur:

- **Derleme** (**compilation**): Bir **derleyici** (**compiler**), programın tamamını çalıştırılmadan önce makine koduna çevirir. Bir kitabı baştan sona çevirip basılı halini okura vermeye benzer. C, C++ ve Rust böyle çalışır.
- **Yorumlama** (**interpretation**): Bir **yorumlayıcı** (**interpreter**), kodu satır satır okuyup o anda çalıştırır. Bir konuşmayı anında çeviren tercümana benzer. Başlamak hızlıdır, ama çeviri her seferinde yeniden yapıldığı için yavaştır.

JavaScript'te sizin yapmanız gereken ayrı bir derleme adımı yoktur: Kaynak kodu doğrudan tarayıcıya ya da Node.js'e verirsiniz. Kodu çalıştıran programa **JavaScript motoru** (**JavaScript engine**) denir; Chrome'daki ve Node.js'teki motorun adı V8'dir.

Modern motorlar iki yolu birleştirir. Kodu önce **bytecode** adı verilen ara bir biçime çevirip bir yorumlayıcıyla hemen çalıştırmaya başlarlar. Çalışırken kodu izler ve sık çalışan fonksiyonları tespit ederler. Bu "sıcak" (**hot**) fonksiyonları da bir **JIT derleyicisi** (**just-in-time compiler**, "tam zamanında" derleyici) ile hızlı makine koduna dönüştürürler. Böylece hem hızlı başlanır hem de uzun süre çalışan kod hızlanır.

::: tip Akılda tutun
JavaScript'i "yalnızca yorumlanan bir dil" diye tanımlamak eksiktir. Doğrusu: Yorumlanarak çalışmaya başlar, sık çalışan kısımları çalışırken derlenir.
:::

Motorun iç yapısı [JavaScript Engine](./javascript-engine) konusunda anlatılır.

## 2. Dinamik tipleme

Bir değerin **tipi** (**type**), onun ne tür bir veri olduğunu söyler: `42` bir sayıdır (number), `'merhaba'` bir string'dir, `true` bir mantıksal değerdir (boolean). Tip, o değerle neler yapılabileceğini belirler: Sayılar çarpılabilir, string'ler büyük harfe çevrilebilir.

**Dinamik tipli** (**dynamically typed**) dillerde tip, değişkene değil **değere** aittir. Değişken oluştururken onun tipini yazmazsınız ve aynı değişken farklı zamanlarda farklı tipte değerler tutabilir. JavaScript'in `typeof` operatörü, bir değerin tipini metin olarak söyler:

```js
let deger = 42
typeof deger // → 'number'  (içinde bir sayı var)

deger = 'kırk iki'
typeof deger // → 'string'  (aynı değişken, şimdi bir metin tutuyor)

deger = { sayi: 42 }
typeof deger // → 'object'  (şimdi de bir nesne)
```

Burada `deger` adlı kutuya önce bir sayı, sonra bir metin, sonra bir nesne koyduk. JavaScript buna itiraz etmez, çünkü kutunun bir tipi yoktur; yalnızca içindeki değerin vardır. Tipler, ancak kod çalışırken, yani **çalışma anında** (**at runtime**) denetlenir.

Java, C# ve TypeScript gibi **statik tipli** (**statically typed**) dillerde ise değişkenin tipi baştan bellidir ve kod çalıştırılmadan önce, **derleme anında** (**compile time**) denetlenir. Sayı tutacağı söylenen bir değişkene metin koymaya çalışırsanız program hiç çalışmaz, hata baştan bildirilir. TypeScript, JavaScript'e tam olarak bu denetimi ekler: [JavaScript ve TypeScript ilişkisi](./javascript-and-typescript).

::: tip Akılda tutun
JavaScript'te tip kutuda (değişkende) değil, kutunun içindekinde (değerde) yazılıdır.
:::

### Sekiz veri tipi

JavaScript'te sekiz veri tipi vardır. Bunların yedisi **ilkel tiptir** (**primitive type**): Tek bir yalın değeri temsil ederler. Sekizincisi olan **nesne** (**object**) ise birden çok değeri bir arada tutabilen yapıdır.

| Tip | Örnek | `typeof` sonucu | Ne işe yarar? |
| --- | --- | --- | --- |
| Undefined | `undefined` | `'undefined'` | "Henüz değer verilmedi." Değer atanmamış değişkenin değeridir. |
| Null | `null` | `'object'` | "Bilerek boş bırakıldı." `typeof` sonucunun `'object'` olması dilin ilk sürümünden kalan bir hatadır. |
| Boolean | `true`, `false` | `'boolean'` | Mantıksal değer: doğru ya da yanlış. |
| Number | `42`, `3.14`, `NaN`, `Infinity` | `'number'` | Tam ve ondalıklı bütün sayılar (64 bit kayan noktalı sayı). |
| BigInt | `9007199254740993n` | `'bigint'` | Çok büyük tam sayılar (ES2020'den beri). |
| String | `'metin'`, `` `şablon` `` | `'string'` | Metinler. |
| Symbol | `Symbol('id')` | `'symbol'` | Benzersiz bir anahtar; ileri bir konudur (ES2015'ten beri). |
| Object | `{}`, `[]`, `function () {}`, `new Date()` | `'object'` ya da `'function'` | Birden çok değeri bir arada tutan yapılar. Diziler, fonksiyonlar ve tarihler de birer nesnedir. |

Tablodaki "ES2015", "ES2020" gibi adlar dilin sürümleridir; bu özelliğin dile hangi yıl eklendiğini gösterir.

### İlkel değerler kopyalanır, nesneler paylaşılır

İlkel tiplerle nesneler arasındaki en önemli fark, bir değişkenden ötekine aktarılırken ortaya çıkar. Önce bir string ile deneyelim:

```js
let a = 'merhaba'
let b = a       // b'ye a'nın değerinin bir kopyası konur
b = 'selam'     // yalnızca b değişir
a // → 'merhaba'
```

İkinci satırda `b`, `a`'nın değerinin bağımsız bir kopyasını alır. Sonra `b`'yi değiştirmek `a`'yı etkilemez. İlkel değerler böyle **değerle** (**by value**) aktarılır.

Şimdi aynısını bir nesneyle yapalım:

```js
const x = { ad: 'Ada' }
const y = x     // y'ye nesnenin kopyası değil, nesnenin "adresi" konur
y.ad = 'Can'    // y üzerinden nesneyi değiştir
x.ad // → 'Can' (x de aynı nesneyi gösterdiği için değişikliği görür)
```

Bu kez ikinci satırda yeni bir nesne oluşmaz. `x` ve `y` aynı nesneyi gösteren iki ayrı ad olur. Bu yüzden `y` üzerinden yapılan değişiklik `x` üzerinden de görünür. Nesneler böyle **referansla** (**by reference**) paylaşılır. Bir benzetmeyle: İlkel değer aktarmak bir belgenin fotokopisini vermek, nesne aktarmak ise bir evin adresini vermek gibidir. Adresi bilen herkes aynı eve girer.

Ayrıca ilkel değerler **değiştirilemezdir** (**immutable**). `'Ada'.toUpperCase()` yeni bir string (`'ADA'`) üretir; `'Ada'`'nın kendisi değişmez.

::: tip Akılda tutun
İlkel değer verirseniz kopyasını vermiş olursunuz; nesne verirseniz kendisini paylaşmış olursunuz.
:::

## 3. Zayıf tipleme ve tip zorlaması

**Zayıf tipli** (**weakly typed**) bir dilde, farklı tipteki iki değer bir işlemde karşılaştığında dil hata vermez; birini ötekine **kendiliğinden** çevirir ve işleme devam eder. Bu otomatik dönüşüme **örtük tip dönüşümü** ya da **tip zorlaması** (**type coercion**) denir.

```js
'5' * 2        // → 10    (* yalnızca sayılarla çalışır: '5' sayıya çevrildi)
'5' + 2        // → '52'  (+ metinleri birleştirir: 2 metne çevrildi)
'5' - 2        // → 3     (- yalnızca sayılarla çalışır: '5' sayıya çevrildi)
true + 1       // → 2     (true sayıya çevrilince 1 olur)
null + 1       // → 1     (null sayıya çevrilince 0 olur)
undefined + 1  // → NaN   (undefined sayıya çevrilemez: NaN, "sayı değil")
```

İlk üç satır en sık karşılaşılan tuzağı gösterir. `*` ve `-` operatörlerinin tek görevi aritmetiktir; bu yüzden JavaScript metni sayıya çevirir. `+` operatörünün ise iki görevi vardır: toplama ve metin birleştirme. Taraflardan biri string ise birleştirmeyi seçer.

Bu sürprizlerden kaçınmanın yolu, dönüşümü kendiniz, **açıkça** (**explicit conversion**) yapmaktır. `Number()`, `String()` ve `Boolean()` fonksiyonları bir değeri istediğiniz tipe çevirir:

```js
Number('42')    // → 42
Number('42px')  // → NaN (sayıya çevrilemeyen metin)
String(42)      // → '42'
Boolean('')     // → false
```

Tip zorlamasının yol açtığı hatalar ve önlemleri [JavaScript'in dezavantajları](./disadvantages) sayfasında ayrıntılı anlatılır.

### `==` ve `===`

İki değerin eşit olup olmadığını sormanın iki yolu vardır:

- `==` (**gevşek eşitlik**, **loose equality**): Tipler farklıysa önce tip zorlaması yapar, sonra karşılaştırır.
- `===` (**katı eşitlik**, **strict equality**): Hiçbir dönüşüm yapmaz. Tipler farklıysa doğrudan `false` döndürür.

```js
0 == ''             // → true   ('' sayıya çevrilince 0 olur)
0 == '0'            // → true   ('0' sayıya çevrilince 0 olur)
'' == '0'           // → false  (ikisi de string; dönüşüm yok, metinler farklı)
null == undefined   // → true   (== için bu ikisi birbirine eşit sayılır)
null === undefined  // → false  (tipleri farklı)
0 === ''            // → false  (tipleri farklı)
```

İlk üç satıra dikkat edin: `0`, `''`'ya eşit; `0`, `'0'`'a eşit; ama `''`, `'0'`'a eşit değil. Matematikte A = B ve A = C ise B = C olur. `==` bu kurala uymaz; kuralları ezberlenmesi zor bir dönüşüm tablosuna dayanır.

::: warning Her zaman `===` kullanın
Kodunuzda eşitlik için `===`, eşitsizlik için `!==` kullanın. Yaygın tek istisna, bir değerin `null` ya da `undefined` olup olmadığını tek seferde soran `deger == null` ifadesidir.
:::

### Truthy ve falsy

`if` gibi bir koşul, içindeki değerin doğru mu yanlış mı olduğuna bakar. Değer `true` ya da `false` değilse, JavaScript onu bir mantıksal değere çevirir. Mantıksal bağlamda `false` gibi davranan değerlere **falsy**, `true` gibi davrananlara **truthy** denir.

Falsy değerlerin listesi kısadır ve ezberlemeye değer. Bunların dışındaki her değer truthy'dir:

| Falsy değer | Açıklama |
| --- | --- |
| `false` | Mantıksal yanlış |
| `0`, `-0` | Sıfır |
| `0n` | BigInt sıfır |
| `''` | Boş string |
| `null` | Bilerek boş bırakılmış değer |
| `undefined` | Değer verilmemiş |
| `NaN` | "Sayı değil" |

Listede olmayan bazı değerler şaşırtabilir: Boş dizi, boş nesne ve `'0'` metni truthy'dir.

```js
if ([]) console.log('boş dizi truthy')  // → yazdırılır
if ({}) console.log('boş nesne truthy') // → yazdırılır
if ('0') console.log("'0' truthy")      // → yazdırılır (boş olmayan bir string)
```

::: tip Akılda tutun
Falsy değerler şunlardır: `false`, `0`, `-0`, `0n`, `''`, `null`, `undefined` ve `NaN`. Geri kalan her şey truthy'dir.
:::

## 4. Prototip tabanlı nesne yönelimi

Önce iki kavram:

- **Nesne** (**object**): Birbiriyle ilgili verileri bir arada tutan yapıdır. Süslü parantezlerle yazılır: `{ ad: 'Tekir', yas: 3 }`. Nesnenin içindeki her adlandırılmış değere **özellik** (**property**) denir; burada `ad` ve `yas` birer özelliktir.
- **Metot** (**method**): Bir nesnenin içinde duran fonksiyondur. Metodun içinde yazılan **`this`**, "bu metodu çağıran nesne" anlamına gelir. (`this`'in inceliklerini [JavaScript'in dezavantajları](./disadvantages) sayfasının 7. bölümü anlatır.)

**Nesne yönelimli programlama** (**object-oriented programming**), programı bu tür nesneler etrafında düzenleyen bir yaklaşımdır. Bu yaklaşımda sık sorulan bir soru şudur: Birçok nesne aynı yeteneğe sahip olacaksa (her kedi ses çıkarabilecekse), bu yeteneği her nesneye ayrı ayrı mı yazacağız?

Java ve C# gibi diller bunu **sınıflarla** (**class**) çözer: Önce bir kalıp tanımlanır, nesneler bu kalıptan üretilir. JavaScript ise **prototiplerle** (**prototype**) çözer: Bir nesne, başka bir nesneyi kendine "yedek" olarak bağlayabilir. Kendisinde bulunmayan bir özellik istendiğinde, o yedek nesneye bakılır. Bu yedek nesneye nesnenin **prototipi** denir.

```js
const hayvan = {
  sesVer() {
    return `${this.ad} ses çıkarıyor`
  }
}

const kedi = Object.create(hayvan) // prototipi hayvan olan yeni, boş bir nesne
kedi.ad = 'Tekir'                  // kedi'nin kendi özelliği

kedi.sesVer()                          // → 'Tekir ses çıkarıyor'
Object.getPrototypeOf(kedi) === hayvan // → true  (kedi'nin prototipi gerçekten hayvan)
Object.hasOwn(kedi, 'ad')              // → true  (ad, kedi'nin kendisinde)
Object.hasOwn(kedi, 'sesVer')          // → false (sesVer kedi'de değil, prototipinde)
```

Satır satır izleyelim:

1. `hayvan` nesnesinin tek bir metodu var: `sesVer`. Metot, `this.ad` ile kendisini çağıran nesnenin adını kullanır. (`` `${...}` `` yazımı, bir değeri metnin içine yerleştirir.)
2. `Object.create(hayvan)`, içi boş yeni bir nesne oluşturur ve onun prototipini `hayvan` yapar. Bu nesneye `kedi` diyoruz ve ona `ad` özelliğini ekliyoruz.
3. `kedi.sesVer()` çağrıldığında JavaScript önce `kedi`'nin kendisinde `sesVer` arar ve bulamaz. Sonra `kedi`'nin prototipine, yani `hayvan`'a bakar ve orada bulur. Metot çalışırken `this`, noktanın solundaki `kedi`'dir; bu yüzden `this.ad` değeri `'Tekir'` olur.

Prototipin de bir prototipi olabilir. Arama, özellik bulunana ya da zincir bitene kadar bu bağlantılar boyunca sürer. Bu bağlantılar dizisine **prototip zinciri** (**prototype chain**) denir. Şartnamede her nesnenin prototip bağlantısı `[[Prototype]]` adıyla anılır.

::: tip Akılda tutun
Bir nesnede bulunmayan özellik, prototipinde aranır; orada da yoksa onun prototipinde. Zincir `null` ile biter.
:::

### `class` sözdizimi

Prototipleri doğrudan `Object.create` ile kurmak büyük programlarda zahmetlidir. ES2015 ile dile, Java ve C#'tan tanıdık gelen bir `class` yazımı eklendi:

```js
class Hayvan {
  constructor(ad) {   // new ile nesne oluşturulurken çalışır
    this.ad = ad      // yeni nesneye ad özelliğini ekler
  }
  sesVer() {
    return `${this.ad} ses çıkarıyor`
  }
}

class Kopek extends Hayvan {  // Kopek, Hayvan'ın yeteneklerini devralır
  havla() {
    return 'Hav!'
  }
}

const karabas = new Kopek('Karabaş') // Kopek kalıbından yeni bir nesne üret
karabas.havla()  // → 'Hav!'                 (Kopek'ten geliyor)
karabas.sesVer() // → 'Karabaş ses çıkarıyor' (Hayvan'dan geliyor)
```

- `class Hayvan { ... }` bir kalıp tanımlar. `constructor`, bu kalıptan nesne üretilirken çalışan özel metottur.
- `extends Hayvan`, `Kopek` kalıbının `Hayvan`'ın metotlarını devralmasını sağlar. Buna **kalıtım** (**inheritance**) denir.
- `new Kopek('Karabaş')` yeni bir nesne üretir. `Kopek` kendi `constructor`'ını tanımlamadığı için `Hayvan`'ınki çalışır ve nesneye `ad` özelliği eklenir.

Görünüş sınıf tabanlı dillere benzese de perde arkasında yine prototipler çalışır. `class`, var olan prototip modelini daha okunur yazmayı sağlayan bir **sözdizimsel kolaylıktır** (**syntactic sugar**). Bunu dilin kendisine sorarak doğrulayabiliriz:

```js
typeof Hayvan // → 'function' (sınıf aslında özel bir fonksiyondur)
Object.getPrototypeOf(karabas) === Kopek.prototype                // → true
Object.getPrototypeOf(Kopek.prototype) === Hayvan.prototype       // → true
```

Yani `karabas`'ın prototipi `Kopek.prototype`, onun prototipi de `Hayvan.prototype`'tır. `havla` metodu birincisinde, `sesVer` ikincisinde durur. `karabas.sesVer()` çağrısının zincirde nasıl arandığını aşağıdaki şekil gösterir:

<PrototypeChainDiagram />

Nesneler ve prototipler ilerleyen bölümlerde ayrıntılı işlenecek; nesne yönelimli programlamanın genel kavramları ise ayrı bir derste ele alınacak.

## 5. Birinci sınıf ve yüksek mertebeden fonksiyonlar

Bir **fonksiyon** (**function**), adı olan ve istendiğinde çalıştırılabilen bir kod parçasıdır; bir yemek tarifi gibi düşünebilirsiniz. Fonksiyona dışarıdan verilen değerlere **argüman** (**argument**), fonksiyonun bu değerleri karşıladığı adlara **parametre** (**parameter**) denir. Fonksiyon işini bitirince `return` ile bir sonuç döndürebilir.

```js
function kare(x) {   // x bir parametre
  return x * x       // sonucu döndür
}
kare(5)              // → 25 (5 bir argüman)
```

Aynı fonksiyon daha kısa bir yazımla da tanımlanabilir. `=>` ile yazılan bu biçime **ok fonksiyonu** (**arrow function**) denir:

```js
const kare = (x) => x * x  // "x'i al, x * x'i döndür"
```

**Birinci sınıf fonksiyon** (**first-class function**), fonksiyonların dilde sayılar ve string'lerle aynı haklara sahip olması demektir. JavaScript'te bir fonksiyon:

- bir değişkene atanabilir (yukarıdaki `const kare = ...` gibi),
- başka bir fonksiyona argüman olarak verilebilir,
- bir fonksiyondan sonuç olarak döndürülebilir,
- bir nesnenin ya da dizinin içinde saklanabilir.

Başka bir fonksiyonu argüman olarak alan ya da sonuç olarak fonksiyon döndüren fonksiyonlara **yüksek mertebeden fonksiyon** (**higher-order function**) denir. Başka bir fonksiyona verilip daha sonra onun tarafından çağrılan fonksiyona da **geri çağırma fonksiyonu** (**callback**) denir.

Dizilerin `map`, `filter` ve `reduce` metotları, yüksek mertebeden fonksiyonların en sık görülen örnekleridir. **Dizi** (**array**), köşeli parantez içinde yazılan sıralı bir değer listesidir:

```js
const sayilar = [1, 2, 3, 4, 5]

sayilar.map(kare)                      // → [1, 4, 9, 16, 25]
sayilar.filter((x) => x % 2 === 0)     // → [2, 4]
sayilar.reduce((top, x) => top + x, 0) // → 15
```

- `map`, dizinin her elemanını verilen fonksiyondan geçirir ve sonuçlardan yeni bir dizi yapar. Burada `kare` fonksiyonunu **çağırmadan**, parantezsiz olarak `map`'e verdik; onu her eleman için `map` çağırır.
- `filter`, yalnızca verilen fonksiyonun `true` döndürdüğü elemanları tutar. `x % 2 === 0`, "x'in 2'ye bölümünden kalan 0 mı?", yani "x çift mi?" sorusudur.
- `reduce`, diziyi tek bir değere indirger. `0`'dan başlar ve her elemanı toplama ekler: 0+1, 1+2, 3+3, 6+4, 10+5.

Fonksiyon döndüren bir fonksiyon da yazabiliriz:

```js
function carpan(n) {
  return (x) => x * n  // yeni bir fonksiyon döndür
}

const ikiKati = carpan(2) // ikiKati artık "x'i al, x * 2'yi döndür" fonksiyonudur
ikiKati(21)               // → 42
```

`carpan(2)` çağrısı bir sayı değil, bir fonksiyon döndürür. Biz de onu `ikiKati` adına koyup istediğimiz zaman çağırırız.

::: tip Akılda tutun
JavaScript'te fonksiyon da bir değerdir: Bir yere konabilir, bir yere verilebilir, bir yerden döndürülebilir. Parantezsiz `kare` fonksiyonun kendisi, `kare(5)` ise onu çalıştırmanın sonucudur.
:::

## 6. Kapanışlar (closures)

Bir önceki örnekte ilginç bir şey oldu: `carpan(2)` çağrısı bitti, ama döndürdüğü fonksiyon `n` değerini (2'yi) hala biliyordu. Bunun adı **kapanıştır** (**closure**): Bir fonksiyon, oluşturulduğu yerdeki değişkenleri hatırlar ve o yerdeki kodun çalışması bittikten sonra bile onlara erişebilir.

Kapanışlar en çok, dışarıdan doğrudan değiştirilememesi gereken verileri korumak için kullanılır:

```js
function sayacOlustur() {
  let sayi = 0 // yalnızca bu fonksiyonun içinde görünen bir değişken
  return {
    artir: () => ++sayi, // sayi'yı bir artırır ve yeni değeri döndürür
    deger: () => sayi    // sayi'nın o anki değerini döndürür
  }
}

const sayac = sayacOlustur()
sayac.artir()
sayac.artir()
sayac.deger() // → 2
sayac.sayi    // → undefined (sayi'ya dışarıdan doğrudan erişilemez)
```

Adım adım:

1. `sayacOlustur()` çağrılır. İçinde `sayi` adlı bir değişken oluşur ve değeri `0`'dır.
2. Fonksiyon, iki küçük fonksiyon içeren bir nesne döndürür ve çalışması biter. Normalde `sayi` değişkeninin de bu noktada yok olmasını beklersiniz.
3. Ama döndürülen `artir` ve `deger` fonksiyonları `sayi`'yı kullanır. Her ikisi de `sayi`'yı hatırlar, bu yüzden değişken yaşamaya devam eder.
4. `sayac.artir()` iki kez çağrılınca `sayi` 2 olur; `sayac.deger()` bunu okur.
5. `sayac.sayi` ise `undefined` verir: `sayi`, döndürülen nesnenin bir özelliği değildir. Ona yalnızca `artir` ve `deger` üzerinden ulaşılabilir.

`sayacOlustur()`'u ikinci kez çağırırsanız, birincisinden tamamen bağımsız, kendi `sayi` değişkeni olan yeni bir sayaç elde edersiniz.

Bir benzetmeyle: Bir fonksiyon oluşturulduğu yerden çıkarken yanına bir sırt çantası alır ve o yerdeki değişkenleri bu çantaya koyar. Nereye giderse gitsin, çantadakilere erişebilir.

::: tip Akılda tutun
Kapanış, fonksiyonun doğduğu yerin değişkenlerini yanında taşımasıdır.
:::

Kapanışlar; verileri dışarıdan korumanın (**encapsulation**), belli ayarlarla fonksiyon üreten "fabrika" fonksiyonlarının ve olay dinleyicilerinin temelidir. İlerleyen bölümlerde ayrıntılı işlenecek.

## 7. Sözcüksel kapsam, yukarı taşıma ve geçici ölü bölge

### Kapsam

Bir değişkenin programın hangi bölümlerinden görülebildiğine o değişkenin **kapsamı** (**scope**) denir. JavaScript'te kapsam, kodun **yazıldığı yere** göre belirlenir; buna **sözcüksel kapsam** (**lexical scope**) denir. Kural basittir: İçerideki kod dışarıdakileri görür, dışarıdaki kod içeridekileri göremez.

```js
const sehir = 'İzmir'      // en dışta: her yerden görünür

function selamla() {
  const mesaj = 'Merhaba'  // yalnızca selamla'nın içinde görünür
  return `${mesaj}, ${sehir}` // içeriden dışarıdaki sehir'i görebilir
}

selamla() // → 'Merhaba, İzmir'
// Burada mesaj'a erişmeye çalışırsanız: ReferenceError: mesaj is not defined
```

Kapanışların (önceki bölüm) çalışabilmesi de bu kurala dayanır: İçteki fonksiyon, dıştaki fonksiyonun değişkenlerini kodun yazılışı gereği görür.

Süslü parantezlerle çevrili her bölüme **blok** (**block**) denir: `if`'in ve `for`'un gövdeleri birer bloktur. Değişkenin hangi kapsama ait olduğu, onu oluşturan sözcüğe bağlıdır.

### Üç bildirim sözcüğü

Bir değişkeni ilk kez tanıtmaya **bildirim** (**declaration**) denir. JavaScript'te bunun üç yolu vardır:

| Bildirim | Kapsamı | Yeniden değer atanabilir mi? | Aynı adla yeniden bildirilebilir mi? | Bildirimden önce kullanılırsa |
| --- | --- | --- | --- | --- |
| `var` | Fonksiyon | Evet | Evet | Hata vermez, değeri `undefined`'dır |
| `let` | Blok (ES2015) | Evet | Hayır | `ReferenceError` |
| `const` | Blok (ES2015) | Hayır | Hayır | `ReferenceError` |

`var`, dilin ilk sürümünden kalan eski yoldur. Blokları tanımaz: Bir `if` ya da `for` bloğunun içinde oluşturulan `var` değişkeni, bloğun dışından da görünür. `let` ve `const` ise 2015'te bu sorunu çözmek için eklendi ve bloğun içinde kalır.

### Yukarı taşıma (hoisting) ve geçici ölü bölge

JavaScript bir kapsamı çalıştırmaya başlamadan önce, o kapsamdaki bütün bildirimleri tarar ve değişkenleri baştan oluşturur. Kodda daha aşağıda yazılmış bir değişken, kapsamın en başından beri "vardır". Bu davranışa **yukarı taşıma** (**hoisting**) denir. Ama üç sözcük, bildirim satırına gelinmeden önce farklı davranır:

```js
console.log(a) // → undefined (var oluşturulmuş ama değeri henüz verilmemiş)
var a = 1
```

`var` ile bildirilen `a`, kapsamın başında `undefined` değeriyle oluşturulur. Bu yüzden bildirimden önce okunduğunda hata vermez, `undefined` verir. Bu, hataları gizleyen bir davranıştır.

```js
console.log(b) // → ReferenceError: Cannot access 'b' before initialization
let b = 2
```

`let` ve `const` ile bildirilen değişkenler de kapsamın başında oluşturulur, ama bildirim satırı çalışana kadar **kullanılamaz** durumdadır. Kapsamın başından bildirim satırına kadar olan bu bölgeye **geçici ölü bölge** (**Temporal Dead Zone**, **TDZ**) denir. Bu bölgede değişkene erişmeye çalışmak açık bir hata verir. Hatayı gizlemek yerine bildirdiği için bu, `var`'ın davranışından daha güvenlidir.

```js
selamla() // → 'Merhaba' yazdırılır (fonksiyon bildirimleri tamamen taşınır)

function selamla() {
  console.log('Merhaba')
}
```

`function` sözcüğüyle yapılan fonksiyon bildirimleri ise gövdeleriyle birlikte taşınır; bu yüzden tanımlandıkları satırdan önce de çağrılabilir.

::: warning `var` yerine `let` ve `const`
Yeni kodda `var` kullanmayın. Varsayılan olarak `const` kullanın; değeri sonradan değişecek bir değişken için `let` seçin.
:::

Bildirim ve yukarı taşıma [Bildirim (Declaration)](../02-basic-syntax/declaration) konusunda daha ayrıntılı anlatılır.

## 8. Tek iş parçacığı

Bir **iş parçacığı** (**thread**), komutları sırayla, birer birer yürüten bir çalışma birimidir; bir "işçi" gibi düşünebilirsiniz. JavaScript kodunuz **tek bir iş parçacığında** çalışır: Aynı anda yalnızca tek bir komut çalışır.

JavaScript o anda hangi fonksiyonun içinde olduğunu bir **çağrı yığını** (**call stack**) ile takip eder. Üst üste konmuş tabaklar gibi düşünün: Bir fonksiyon çağrıldığında yığının en üstüne bir tabak konur, fonksiyon bitince o tabak kaldırılır. Çalışan her zaman en üstteki fonksiyondur.

Bunun önemli bir sonucu vardır: Bir fonksiyon çalışmaya başladığında, bitene kadar araya başka hiçbir JavaScript kodu giremez. Bu ilkeye **sonuna kadar çalışma** (**run-to-completion**) denir.

Bu modelin iki yüzü vardır:

- **Avantajı:** Birden çok iş parçacığı olan dillerde iki işçi aynı veriyi aynı anda değiştirmeye çalışabilir ve veri bozulabilir. Bunu önlemek için **kilit** (**lock**) gibi karmaşık mekanizmalar gerekir. Sıradan JavaScript kodunda bu sorun yaşanmaz, çünkü işçi tektir.
- **Dezavantajı:** Uzun süren bir hesaplama, o sırada başka hiçbir şeyin yapılmasına izin vermez. Tarayıcıda sayfa tıklamalara yanıt vermez ve donar. Ayrıntılar: [JavaScript'in dezavantajları](./disadvantages).

Gerçekten paralel çalışma gerektiğinde ek iş parçacıkları açılabilir: tarayıcıda **Web Worker**, Node.js'te `worker_threads` modülü. Bu işçiler ana iş parçacığıyla aynı değişkenleri paylaşmaz, birbirlerine mesaj göndererek haberleşir.

::: tip Akılda tutun
JavaScript'te tek bir işçi vardır ve bir işi bitirmeden ötekine geçmez.
:::

## 9. Asenkron ve engellemeyen model

Tek işçili bir model şu soruyu doğurur: Sunucudan veri indirmek iki saniye sürecekse, işçi bu iki saniye boyunca bekleyecek mi? Beklerse sayfa iki saniye donar.

JavaScript'in yanıtı **beklememektir**. Ağ isteği, zamanlayıcı ya da dosya okuma gibi işler, JavaScript'i çalıştıran **çalışma ortamına** (**host environment**), yani tarayıcıya ya da Node.js'e devredilir. Bu işler JavaScript'in dışında yürür. JavaScript beklemeden bir sonraki satıra geçer. İş bitince, sonucu işleyecek fonksiyon bir **kuyruğa** (**queue**) konur. **Olay döngüsü** (**event loop**) adı verilen mekanizma da çağrı yığını boşaldığında kuyruktaki işi alıp çalıştırır.

Bir restoran benzetmesi: Tek garson (iş parçacığı) siparişi mutfağa (tarayıcıya) iletir ve yemeğin pişmesini beklemeden başka masalarla ilgilenir. Yemek hazır olunca tezgaha (kuyruğa) konur; garson elindeki işi bitirince onu alıp masaya götürür.

Bir işi başlatıp beklemeden devam eden koda **asenkron** (**asynchronous**), işin bitmesini bekleyen koda **senkron** (**synchronous**) denir. Asenkron model ana iş parçacığını kilitlemediği için **engellemeyen** (**non-blocking**) diye de anılır.

Aşağıdaki örnek, asenkron işlerin sırasını gösterir:

```js
console.log('1: başla')

setTimeout(() => console.log('4: zamanlayıcı'), 0)

Promise.resolve().then(() => console.log('3: promise'))

console.log('2: bitti')

// Çıktı:
// 1: başla
// 2: bitti
// 3: promise
// 4: zamanlayıcı
```

- `setTimeout`, verilen fonksiyonu belirtilen milisaniye kadar sonra çalıştırması için çalışma ortamına (tarayıcıya ya da Node.js'e) bırakır. Burada süre `0` olsa bile fonksiyon hemen çalışmaz, kuyruğa girer ve sırasını bekler.
- `Promise`, ileride gelecek bir sonucu temsil eden bir nesnedir. `Promise.resolve().then(...)`, "sonuç hazır; şu fonksiyonu çalıştır" der. Bu fonksiyon da kuyruğa girer, ama Promise işleri ayrı ve öncelikli bir kuyrukta bekler.
- Senkron satırlar (`1` ve `2`) her zaman önce biter, çünkü çalışmakta olan kod sonuna kadar çalışır (sonuna kadar çalışma ilkesi). Ardından öncelikli kuyruktaki Promise işi (`3`), en son da zamanlayıcı (`4`) çalışır.

Bu sıranın tam nedeni [JavaScript Runtime](./javascript-runtime) konusunda adım adım açıklanır.

::: tip Akılda tutun
Asenkron bir iş "şimdi" değil, "çalışmakta olan kod bittikten sonra" sonuçlanır.
:::

### Asenkron kod yazmanın üç kuşağı

JavaScript'te asenkron kod yazma biçimi yıllar içinde gelişti. Üç kuşak da bugün kodlarda karşınıza çıkar:

```js
// 1) Geri çağırma fonksiyonu (callback)
dosyaOku('veri.txt', (hata, icerik) => {
  if (hata) return console.error(hata)
  console.log(icerik)
})
```

En eski yöntemde, iş bitince çağrılacak fonksiyon doğrudan verilir. (`dosyaOku` burada örnek için uydurulmuş bir fonksiyondur.) Birbirine bağlı işler arttıkça geri çağırmalar iç içe girer ve kod okunmaz hale gelir.

```js
// 2) Promise (ES2015)
fetch('/api/kullanici')
  .then((yanit) => yanit.json())
  .then((veri) => console.log(veri))
  .catch((hata) => console.error(hata))
```

`fetch`, tarayıcının ağdan veri isteyen fonksiyonudur ve bir Promise döndürür. `.then(...)` "sonuç gelince şunu yap" der ve adımlar iç içe değil, alt alta zincirlenir. `.catch(...)` zincirin herhangi bir yerinde oluşan hatayı yakalar.

```js
// 3) async/await (ES2017)
async function kullaniciyiGetir() {
  try {
    const yanit = await fetch('/api/kullanici')
    const veri = await yanit.json()
    console.log(veri)
  } catch (hata) {
    console.error(hata)
  }
}
```

`async` ile işaretlenen bir fonksiyonun içinde `await`, "bu Promise'in sonucu gelene kadar bu fonksiyonu duraklat" anlamına gelir. Duraklayan yalnızca bu fonksiyondur; ana iş parçacığı bu sırada başka işlere devam eder. Sonuç olarak asenkron kod, senkron kod gibi yukarıdan aşağıya okunur. Hatalar da sıradan `try`/`catch` bloğuyla yakalanır.

## 10. Olay güdümlü programlama

Bir **olay** (**event**), programın tepki verebileceği bir şeyin gerçekleşmesidir: kullanıcının bir düğmeye tıklaması, bir tuşa basması, bir ağ yanıtının gelmesi, bir zamanlayıcının dolması.

**Olay güdümlü** (**event-driven**) programlamada program, sırayla yazılmış adımları baştan sona yürütmekten çok, bu olaylara tepki vererek ilerler. Bir olay için önceden bir **dinleyici** (**listener**) kaydedilir: "Bu olay olduğunda şu fonksiyonu çalıştır." Olay gerçekleşince dinleyici çağrılır.

Tarayıcıda sayfadaki HTML öğeleri, JavaScript'in erişebildiği bir nesne ağacı olarak temsil edilir. Bu ağaca **DOM** (**Document Object Model**) denir. Olaylar çoğunlukla bu öğeler üzerinde dinlenir:

```js
const dugme = document.querySelector('#kaydet') // sayfadaki id'si "kaydet" olan öğeyi bul

dugme.addEventListener('click', () => {         // tıklanınca çalışacak dinleyiciyi kaydet
  console.log('Kaydedildi')
})
```

Bu kod çalıştığında ekrana hiçbir şey yazılmaz; yalnızca dinleyici kaydedilir. `'Kaydedildi'` yazısı, kullanıcı düğmeye her tıkladığında bir kez görünür.

Node.js'te de aynı fikir `EventEmitter` ile uygulanır. Burada olayı kendimiz adlandırır ve kendimiz tetikleriz:

```js
import { EventEmitter } from 'node:events'

const siparisler = new EventEmitter()

siparisler.on('yeni', (siparis) => {         // 'yeni' olayını dinle
  console.log('Yeni sipariş:', siparis.no)
})

siparisler.emit('yeni', { no: 1001 })        // 'yeni' olayını tetikle
// → Yeni sipariş: 1001
```

`on` dinleyiciyi kaydeder, `emit` olayı tetikler ve yanına verilen nesneyi dinleyiciye iletir.

::: tip Akılda tutun
Olay güdümlü kodda "ne zaman" sorusunu siz değil, olaylar yanıtlar. Siz yalnızca "olunca ne yapılacağını" yazarsınız.
:::

## 11. Otomatik bellek yönetimi

Programın oluşturduğu her değer, bilgisayarın **belleğinde** (**memory**) yer kaplar. C gibi dillerde programcı belleği elle ayırır ve işi bitince elle serbest bırakır (`malloc` ve `free` fonksiyonlarıyla). Serbest bırakmayı unutmak belleğin dolmasına, erken bırakmak programın çökmesine yol açar.

JavaScript'te bunların hiçbirini yapmazsınız. Bir nesne oluşturduğunuzda bellek kendiliğinden ayrılır. Programın hiçbir yerinden o nesneye ulaşılamaz hale geldiğinde ise **çöp toplayıcı** (**garbage collector**) adlı bileşen belleği geri alır:

```js
let kullanici = { ad: 'Ada' } // nesne oluştu; kullanici değişkeni ona ulaşıyor
kullanici = null              // artık nesneye ulaşan hiçbir yol kalmadı
// Çöp toplayıcı uygun bir anda bu nesnenin belleğini geri alır
```

Çöp toplayıcının ölçütü "bu nesne kullanılıyor mu?" değil, "bu nesneye bir yoldan **ulaşılabiliyor** (**reachable**) mu?" sorusudur. Bu yüzden otomatik yönetim bellek sorunlarını tamamen ortadan kaldırmaz. Unutulmuş bir olay dinleyicisi ya da durdurulmamış bir zamanlayıcı, artık işe yaramayan nesneleri ulaşılabilir tutabilir. Buna **bellek sızıntısı** (**memory leak**) denir. Ayrıntılar: [JavaScript'in dezavantajları](./disadvantages) ve [JavaScript Engine](./javascript-engine).

::: tip Akılda tutun
Çöp toplayıcı, ulaşılamayan nesneleri siler. Bir nesneye hala bir yoldan ulaşılabiliyorsa, ona dokunmaz.
:::

## 12. Dinamik nesneler

JavaScript'te nesnelerin biçimi sabit değildir. Program çalışırken bir nesneye yeni özellikler eklenebilir, var olanlar silinebilir:

```js
const ayarlar = { tema: 'koyu' }

ayarlar.dil = 'tr'       // yeni özellik ekleme → { tema: 'koyu', dil: 'tr' }
delete ayarlar.tema      // özellik silme       → { dil: 'tr' }
```

`ayarlar` bir `const` değişkeni olduğu halde içeriği değişebildi. `const`, değişkenin başka bir nesneye bağlanmasını engeller; nesnenin içinin değişmesini engellemez.

Özelliğin adı kod çalışırken hesaplanabilir. Köşeli parantez içine yazılan ifadenin değeri, özelliğin adı olur:

```js
const alan = 'boyut'
const kutu = { [alan]: 12 } // → { boyut: 12 } (hesaplanmış özellik adı, ES2015)
```

Bir özellik, okunduğu anda hesaplanan bir değer de olabilir. `get` ile tanımlanan bu tür özelliğe **erişimci** (**getter**) denir:

```js
const kisi = {
  ad: 'Ada',
  soyad: 'Lovelace',
  get tamAd() {                     // okunduğu anda çalışır
    return `${this.ad} ${this.soyad}`
  }
}

kisi.tamAd // → 'Ada Lovelace' (parantez olmadan, bir özellik gibi okunur)
```

Daha ileri düzeyde, nesnelerin davranışı da denetlenebilir. `Object.freeze` bir nesneyi dondurup değiştirilemez yapar. `Proxy` ise bir nesnenin önüne bir "aracı" koyar ve nesne üzerindeki işlemleri yakalamanızı sağlar:

```js
const izlenen = new Proxy({}, {
  set(hedef, anahtar, deger) {          // nesneye her değer yazıldığında çalışır
    console.log(`${String(anahtar)} = ${deger}`)
    hedef[anahtar] = deger              // değeri asıl nesneye yaz
    return true                         // yazma işleminin başarılı olduğunu bildir
  }
})

izlenen.puan = 10 // → konsola "puan = 10" yazar
```

Burada `izlenen.puan = 10` sıradan bir atama gibi görünür, ama araya giren `set` fonksiyonu önce bir kayıt yazar, sonra değeri asıl nesneye koyar. Programın kendi yapısını ve davranışını inceleyip değiştirmesine **üst programlama** (**metaprogramming**) denir. `Proxy` ve onunla birlikte kullanılan `Reflect`, JavaScript'in bu alandaki araçlarıdır; ilerleyen bölümlerde ele alınacak.

## 13. Çok paradigmalı

Bir **programlama paradigması** (**programming paradigm**), programı düşünme ve düzenleme tarzıdır. Bazı diller tek bir tarzı dayatır; JavaScript ise birkaçına izin verir:

- **Prosedürel** (**procedural**): Programı, sırayla yürütülen adımlar ve değeri değişen değişkenler olarak yazarsınız.
- **Nesne yönelimli** (**object-oriented**): Veriyi ve o veri üzerinde çalışan metotları nesnelerde bir araya getirirsiniz.
- **Fonksiyonel** (**functional**): Programı, değerleri değiştirmek yerine yenilerini üreten küçük fonksiyonların birleşimi olarak kurarsınız.

Aynı problemi üç tarzla çözelim: Bir listedeki çift sayıların karelerinin toplamı. Üç örnekte de `const sayilar = [1, 2, 3, 4, 5]` olduğunu varsayın; sonuç her üçünde de `20`'dir (2² + 4² = 4 + 16).

::: code-group

```js [Prosedürel]
let toplam = 0
for (let i = 0; i < sayilar.length; i++) { // diziyi baştan sona dolaş
  if (sayilar[i] % 2 === 0) {              // eleman çiftse
    toplam += sayilar[i] * sayilar[i]      // karesini toplama ekle
  }
}
toplam // → 20
```

```js [Nesne yönelimli]
class SayiListesi {
  constructor(sayilar) {
    this.sayilar = sayilar // veriyi nesnede sakla
  }
  ciftKareToplami() {      // veriyle çalışan metot
    let toplam = 0
    for (const s of this.sayilar) {
      if (s % 2 === 0) toplam += s * s
    }
    return toplam
  }
}

new SayiListesi(sayilar).ciftKareToplami() // → 20
```

```js [Fonksiyonel]
const toplam = sayilar
  .filter((s) => s % 2 === 0) // [2, 4]
  .map((s) => s * s)          // [4, 16]
  .reduce((a, b) => a + b, 0) // 20
```

:::

Hiçbiri tek doğru değildir. Gerçek projelerde bu tarzlar çoğu zaman bir arada kullanılır.

## 14. Modüller

Küçük bir betik tek dosyaya sığar, ama binlerce satırlık bir uygulama sığmaz. Büyük programlar, her biri belirli bir işten sorumlu dosyalara bölünür. Bu dosyalara **modül** (**module**) denir. Her modülün kendi kapsamı vardır: İçinde tanımlanan bir değişken, siz açıkça dışarı vermedikçe öteki dosyalardan görünmez. Böylece iki dosyada aynı adı kullanmak birbirini bozmaz.

ES2015 ile dile standart bir modül sistemi eklendi: **ECMAScript modülleri** (**ECMAScript Modules**, **ESM**). Bir modül, dışarıya vermek istediğini `export` ile işaretler; başka bir modül onu `import` ile alır:

```js
// matematik.js
export const PI = 3.14159
export function alan(r) {   // yarıçapı r olan dairenin alanı
  return PI * r * r
}
```

```js
// uygulama.js
import { alan } from './matematik.js' // matematik.js'ten yalnızca alan'ı al

console.log(alan(2)) // → 12.56636
```

ESM'den önce Node.js kendi modül sistemini kullanıyordu: **CommonJS**. Bu sistemde `import` yerine `require`, `export` yerine `module.exports` yazılır. CommonJS bugün de birçok Node.js projesinde karşınıza çıkar. Tarayıcıda bir dosyanın modül olarak yüklenmesi için `script` öğesine `type="module"` verilir.

Ayrıntılar: [Node.js Runtime](./nodejs-runtime), [JavaScript ve HTML ilişkisi](./javascript-and-html).

## 15. Katı mod (strict mode)

JavaScript'in ilk sürümleri, hataları programcıya bildirmek yerine sessizce yutan ya da tahmin yürüterek "düzelten" davranışlarla doluydu. Bu davranışlar, geriye dönük uyumluluk nedeniyle (20. bölüm) dilden çıkarılamaz. Bunun yerine ES5 ile isteğe bağlı bir çalışma biçimi eklendi: **katı mod** (**strict mode**). Katı modda bu eski davranışlar kapanır ve sessiz hatalar açık hatalara dönüşür. Katı olmayan normal çalışma biçimine de **gevşek mod** (**sloppy mode**) denir.

Katı mod, dosyanın ya da fonksiyonun en başına `'use strict'` yazılarak açılır. **Modüllerin ve sınıfların içi ise her zaman katı moddadır**; orada ayrıca bir şey yazmanız gerekmez.

Katı modun üç tipik etkisi:

```js
'use strict'

sayi = 5 // → ReferenceError: sayi is not defined
```

`sayi` daha önce `let`, `const` ya da `var` ile bildirilmemiştir. Gevşek modda bu satır sessizce yeni bir küresel değişken oluşturur; bir yazım hatası böylece fark edilmeden kalır. Katı mod bunu hata olarak bildirir.

```js
'use strict'

function f() {
  return this
}
f() // → undefined
```

Bir fonksiyon bir nesne üzerinden değil, tek başına çağrıldığında içindeki `this` katı modda `undefined` olur. Gevşek modda ise **küresel nesneye** (**global object**: tarayıcıda `window`) işaret ederdi; bu da yanlışlıkla küresel veriyi değiştirmeye yol açabiliyordu.

```js
'use strict'

const nesne = Object.freeze({ a: 1 }) // değiştirilemez hale getirilmiş nesne
nesne.a = 2 // → TypeError: Cannot assign to read only property 'a' of object '#<Object>'
```

Dondurulmuş bir nesneye yazmak gevşek modda sessizce yok sayılır: Kod çalışıyor gibi görünür ama hiçbir şey değişmez. Katı mod bunu da hata olarak bildirir.

Katı mod ayrıca eski `with` deyimini yasaklar, aynı adı taşıyan iki parametreye izin vermez ve ileride anahtar sözcük olabilecek bazı adları (`implements`, `interface`, `package` gibi) değişken adı olarak kullanmayı engeller.

::: tip Akılda tutun
Katı mod, JavaScript'in sessizce yuttuğu hataları yüksek sesle söylemesini sağlar.
:::

Ayrıntılar: [Katı mod (Strict Mode)](../02-basic-syntax/strict-mode).

## 16. Otomatik noktalı virgül ekleme (ASI)

JavaScript'te bir komutun, yani bir **deyimin** (**statement**), bittiğini noktalı virgül (`;`) gösterir. Ama noktalı virgülü yazmak çoğu zaman zorunlu değildir: Kodu okuyan **ayrıştırıcı** (**parser**), bazı kurallara göre satır sonlarına noktalı virgülü kendisi ekler. Buna **otomatik noktalı virgül ekleme** (**Automatic Semicolon Insertion**, **ASI**) denir. Bu sayfadaki örneklerde noktalı virgül kullanılmamasının nedeni de budur.

ASI çoğu zaman beklediğiniz gibi çalışır, ama bir tuzağı iyi bilinmelidir:

::: warning `return` satırını bölmeyin
`return` sözcüğünden hemen sonra satır biterse, ASI oraya noktalı virgül ekler. Aşağıdaki fonksiyon nesneyi değil, `undefined` döndürür:

```js
function ayarlar() {
  return        // ASI burayı "return;" olarak okur: fonksiyon burada biter
  {
    tema: 'koyu' // bu satırlara hiç ulaşılmaz
  }
}
ayarlar() // → undefined
```

Döndürülecek değeri `return` ile aynı satırda başlatın: `return {`.
:::

Noktalı virgül kullanmayan bir yazım tarzı seçerseniz, satırı `(`, `[` ya da `` ` `` ile başlatmamaya dikkat edin. Bu karakterlerle başlayan satır, önceki satırın devamı sayılabilir ve iki satır beklenmedik biçimde birleşir. Bu kuralları kendiniz izlemek yerine bir kod biçimlendiricisine (**formatter**, örneğin Prettier) bırakabilirsiniz.

Ayrıntılar: [Otomatik noktalı virgül ekleme (ASI)](../02-basic-syntax/asi).

## 17. Unicode ve UTF-16 metinler

Bilgisayar harfleri de sayı olarak saklar. **Unicode**, dünyadaki neredeyse bütün yazı sistemlerinin karakterlerine birer numara veren bir standarttır. Bir karakterin Unicode'daki numarasına **kod noktası** (**code point**) denir; örneğin 😀 emojisinin kod noktası 128512'dir.

Bu numaraların bellekte nasıl saklanacağını ise bir **kodlama** (**encoding**) belirler. JavaScript string'leri **UTF-16** kodlamasını kullanır. Bu kodlamada her karakter bir ya da iki adet 16 bitlik parçayla saklanır; bu parçalara **kod birimi** (**code unit**) denir:

- Türkçe karakterler dahil yaygın harflerin hepsi **tek** kod birimine sığar.
- Emojilerin çoğu ve bazı nadir karakterler **iki** kod birimi kaplar. Bu ikiliye **vekil çift** (**surrogate pair**) denir.

Bunun pratik bir sonucu vardır: `length` özelliği karakter sayısını değil, **kod birimi** sayısını verir.

```js
'çiğdem'.length      // → 6 (her harf tek kod birimi)
'😀'.length          // → 2 (tek bir emoji, ama iki kod birimi)
[...'😀'].length     // → 1 (... ile parçalayınca kod noktası olarak sayılır)
'😀'.codePointAt(0)  // → 128512 (emojinin Unicode numarası)
```

`[...'😀']` yazımı, string'i kod noktalarına ayırıp bir diziye koyar. Bu yüzden emoji tek eleman olarak sayılır.

### Türkçe harflerde büyük/küçük dönüşümü

Türkçe, büyük/küçük harf dönüşümünde özel kuralları olan birkaç dilden biridir: `i` büyüyünce `İ`, `ı` büyüyünce `I` olur. Varsayılan dönüşüm fonksiyonları ise İngilizce gibi dillerin kurallarını uygular:

```js
'istanbul'.toUpperCase()           // → 'ISTANBUL' (noktasız I: Türkçe için yanlış)
'istanbul'.toLocaleUpperCase('tr') // → 'İSTANBUL' (doğru)

'İSTANBUL'.toLowerCase()           // → 'i̇stanbul' (i ve üstünde ayrı bir nokta işareti)
'İSTANBUL'.toLocaleLowerCase('tr') // → 'istanbul' (doğru)
```

Üçüncü satırdaki sonuç ekranda doğru görünebilir, ama `i` harfinden sonra görünmez bir "üst nokta" işareti içerir. Bu yüzden uzunluğu 8 değil 9'dur ve `'istanbul'` ile karşılaştırıldığında eşit çıkmaz.

::: warning Türkçe metinlerde dil kodunu verin
Türkçe metinlerde `toUpperCase` ve `toLowerCase` yerine `toLocaleUpperCase('tr')` ve `toLocaleLowerCase('tr')` kullanın. Türkçe sıralama ve karşılaştırma için de `localeCompare` ya da `Intl.Collator('tr')` kullanın; varsayılan `sort`, `ç`, `ı`, `ş` gibi harfleri alfabenin sonuna atar.
:::

## 18. Sayı tipleri: Number ve BigInt

Birçok dilde tam sayılar ve ondalıklı sayılar için ayrı tipler vardır. JavaScript'te ise sıradan sayıların hepsi tek bir tiptedir: **`Number`**. `42` ile `42.0` aynı değerdir.

`Number`, **IEEE 754** standardındaki **64 bit çift duyarlıklı kayan noktalı sayı** (**double-precision floating-point number**) biçimidir. Bu biçim çok geniş bir aralığı kapsar, ama sınırlı sayıda basamağı tam tutabilir. Bilgisayar sayıları ikili tabanda sakladığı için `0.1` gibi bazı ondalık sayılar tam değil, çok yakın bir değerle temsil edilir:

```js
0.1 + 0.2                 // → 0.30000000000000004
0.1 + 0.2 === 0.3         // → false
Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON // → true ("yeterince yakın" mı?)
```

Son satır, ondalıklı sayıları karşılaştırmanın güvenli bir yolunu gösterir: İki sayının farkının çok küçük bir eşikten (`Number.EPSILON`) az olup olmadığına bakılır.

Tam sayılar da ancak belli bir büyüklüğe kadar tam tutulabilir:

```js
Number.MAX_SAFE_INTEGER               // → 9007199254740991 (2⁵³ − 1)
9007199254740992 === 9007199254740993 // → true (!)
```

`Number.MAX_SAFE_INTEGER` değerinden büyük tam sayılarda bazı değerler temsil edilemez; ikinci satırdaki iki farklı sayı aynı değere yuvarlandığı için eşit çıkar.

`Number` tipinin iki özel değeri daha vardır:

```js
1 / 0              // → Infinity (sonsuz)
'abc' * 2          // → NaN ("Not a Number": geçersiz bir sayısal işlemin sonucu)
NaN === NaN        // → false (NaN kendisine bile eşit değildir)
Number.isNaN(NaN)  // → true (NaN olup olmadığını sormanın doğru yolu)
```

Güvenli sınırdan büyük tam sayılar için ES2020 ile **BigInt** tipi eklendi. BigInt sayıları sonlarına `n` harfi eklenerek yazılır ve istenen büyüklükte tam sayıyı hatasız tutar:

```js
const buyuk = 9007199254740993n
buyuk + 1n     // → 9007199254740994n
typeof buyuk   // → 'bigint'
1n + 1         // → TypeError: Cannot mix BigInt and other types, use explicit conversions
```

Son satırdaki hata bilinçli bir tasarımdır: BigInt ile Number bir işlemde kendiliğinden karıştırılmaz, çünkü dönüşüm sırasında hassasiyet kaybolabilir. İkisini birlikte kullanmak için birini açıkça ötekine çevirmeniz gerekir.

::: tip Akılda tutun
`Number` ondalıklı sayılarda küçük yuvarlama hataları yapabilir ve tam sayıları ancak 2⁵³'e kadar tam tutar. Bu sınırı aşan tam sayılar için `BigInt` kullanın.
:::

Para hesapları gibi hassasiyetin önemli olduğu durumlar için öneriler: [JavaScript'in dezavantajları](./disadvantages).

## 19. Büyük/küçük harf duyarlılığı

JavaScript **büyük/küçük harfe duyarlıdır** (**case-sensitive**): `kullanici`, `Kullanici` ve `KULLANICI` üç ayrı addır. Bu yüzden bir değişkeni `toplam` diye oluşturup `Toplam` diye kullanmaya çalışırsanız JavaScript onu bulamaz ve `ReferenceError` verir. Dilin kendi sözcükleri de küçük harflidir: `function`, `return`, `class`; `Function` ya da `RETURN` yazarsanız başka bir şey anlamına gelir ya da hata alırsınız.

Adların nasıl yazılacağını dil zorunlu tutmaz, ama JavaScript topluluğunda yerleşmiş kurallar vardır. Bu kurallara uymak, kodunuzu başkalarının kolayca okumasını sağlar:

| Kural | Nerede kullanılır? | Örnek |
| --- | --- | --- |
| camelCase (ilk kelime küçük, sonrakiler büyük harfle başlar) | Değişkenler ve fonksiyonlar | `kullaniciAdi`, `toplamHesapla` |
| PascalCase (her kelime büyük harfle başlar) | Sınıflar | `Kullanici`, `HttpIstemcisi` |
| UPPER_SNAKE_CASE (hepsi büyük, kelimeler alt çizgiyle ayrılır) | Hiç değişmeyen yapılandırma değerleri | `MAKS_DENEME`, `API_ADRESI` |
| `#` ön eki | Sınıfın dışarıdan erişilemeyen özel alanları (ES2022) | `#sifre` |

Ayrıntılar: [Büyük-küçük harf duyarlılığı (Case Sensitivity)](../02-basic-syntax/case-sensitivity).

## 20. Geriye dönük uyumluluk

JavaScript'in en güçlü taahhütlerinden biri **geriye dönük uyumluluktur** (**backward compatibility**): Yıllar önce standarda uygun yazılmış bir kod, bugünkü tarayıcılarda da büyük ölçüde aynı biçimde çalışır.

Bunun nedeni, dili geliştiren TC39 komitesinin izlediği **"web'i bozma"** (**don't break the web**) ilkesidir. Web'de yıllardır güncellenmeyen milyonlarca site vardır. Dilin var olan bir davranışı değiştirilirse bu sitelerin bir kısmı bir gecede bozulur. Bu yüzden yeni özellikler eklenir, ama eski davranışlar değiştirilmez. Dilin bu yüzden tek bir sürüm çizgisi vardır; eskisiyle uyumsuz ayrı bir "JavaScript 2" yoktur. Bu yaklaşıma **"1JS"** (tek JavaScript) denir.

Bu ilkenin bedeli, eski tasarım hatalarının dilde kalmasıdır:

```js
typeof null        // → 'object' (null nesne değildir; ilk sürümden kalan bir hata)
[10, 9, 1].sort()  // → [1, 10, 9] (varsayılan sıralama sayıları metin gibi sıralar)
```

Çözüm, eskiyi bozmak değil, yanına doğru çalışan yeniyi eklemektir. Sayıları doğru sıralamak için `sort`'a bir karşılaştırma fonksiyonu verilir; ES2023 ile gelen `toSorted` ise asıl diziyi değiştirmeden sıralanmış yeni bir dizi döndürür:

```js
[10, 9, 1].sort((a, b) => a - b)     // → [1, 9, 10]
[10, 9, 1].toSorted((a, b) => a - b) // → [1, 9, 10] (asıl dizi olduğu gibi kalır)
```

::: tip Akılda tutun
JavaScript'te eski davranış silinmez; yanına daha iyisi eklenir.
:::

## 21. Platformdan bağımsızlık ve JSON

JavaScript kodu belirli bir işletim sistemine ya da işlemciye bağlı değildir. Windows'ta, macOS'ta, Linux'ta, telefonda; JavaScript motoru olan her ortamda aynı kod çalışır. Değişen yalnızca ortamın sunduğu ek araçlardır: Tarayıcıda sayfayı değiştiren araçlar, Node.js'te dosya okuyan araçlar bulunur.

JavaScript'in nesne yazımından türeyen **JSON** (**JavaScript Object Notation**) biçimi de bugün programlar arasında veri alışverişinin ortak dilidir. Hangi dille yazılmış olursa olsun, web'deki sunucuların çoğu veriyi JSON olarak gönderir. JSON dilin yerleşik bir parçasıdır:

```js
const metin = JSON.stringify({ ad: 'Ada', diller: ['tr', 'en'] })
// → '{"ad":"Ada","diller":["tr","en"]}' (nesne, JSON metnine çevrildi)

const nesne = JSON.parse(metin) // JSON metni yeniden nesneye çevrildi
nesne.diller[0] // → 'tr'
```

`JSON.stringify` bir nesneyi ağdan gönderilebilecek ya da dosyaya yazılabilecek bir metne çevirir. `JSON.parse` ise bu metni yeniden nesneye dönüştürür.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Metin | String | Tırnak içinde yazılan karakter dizisi; JavaScript'te ilkel bir tip. |
| Motor | Engine | JavaScript kodunu çalıştıran program; örneğin V8. |
| Yorumlayıcı | Interpreter | Kodu önceden çevirmeden, okudukça çalıştıran program. |
| JIT derleyicisi | Just-in-time compiler | Sık çalışan kodu, program çalışırken makine koduna çeviren derleyici. |
| Dinamik tipleme | Dynamic typing | Tiplerin değerlere ait olması ve çalışma anında denetlenmesi. |
| Zayıf tipleme | Weak typing | Farklı tiplerin işlemlerde kendiliğinden dönüştürülmesi. |
| Tip zorlaması | Type coercion | Bir değerin örtük olarak başka bir tipe çevrilmesi. |
| İlkel tip | Primitive type | Nesne olmayan, değiştirilemez, tek bir yalın değeri temsil eden tip. |
| Özellik | Property | Bir nesnenin içinde adıyla saklanan değer. |
| Metot | Method | Bir nesnenin içinde duran fonksiyon. |
| Prototip zinciri | Prototype chain | Bir özellik aranırken izlenen `[[Prototype]]` bağlantıları dizisi. |
| Sözdizimsel kolaylık | Syntactic sugar | Var olan bir yapıyı daha okunur yazmayı sağlayan sözdizimi. |
| Ok fonksiyonu | Arrow function | `=>` ile yazılan kısa fonksiyon biçimi. |
| Birinci sınıf fonksiyon | First-class function | Değer gibi atanabilen, aktarılabilen, döndürülebilen fonksiyon. |
| Yüksek mertebeden fonksiyon | Higher-order function | Fonksiyon alan ya da fonksiyon döndüren fonksiyon. |
| Geri çağırma fonksiyonu | Callback | Başka bir fonksiyona verilip daha sonra onun tarafından çağrılan fonksiyon. |
| Kapanış | Closure | Fonksiyonun oluşturulduğu yerdeki değişkenleri hatırlaması. |
| Kapsam | Scope | Bir değişkenin programın hangi bölümlerinden görülebildiği. |
| Sözcüksel kapsam | Lexical scope | Kapsamın, kodun yazıldığı yere göre belirlenmesi. |
| Yukarı taşıma | Hoisting | Bildirimlerin, kapsam çalışmaya başlamadan önce oluşturulması. |
| Geçici ölü bölge | Temporal Dead Zone (TDZ) | `let`/`const` değişkenine bildirim satırından önce erişilemeyen bölge. |
| İş parçacığı | Thread | Komutları sırayla yürüten çalışma birimi. |
| Çağrı yığını | Call stack | O anda çalışmakta olan fonksiyonların üst üste tutulduğu yapı. |
| Sonuna kadar çalışma | Run-to-completion | Başlayan bir fonksiyonun, araya başka JavaScript kodu girmeden bitmesi. |
| Olay döngüsü | Event loop | Çağrı yığını boşaldığında kuyruktaki işleri sırayla çalıştıran mekanizma. |
| Dinleyici | Listener | Bir olay gerçekleşince çağrılmak üzere kaydedilen fonksiyon. |
| Çöp toplayıcı | Garbage collector | Ulaşılamayan nesnelerin belleğini geri alan bileşen. |
| Erişimci | Getter | Okunduğu anda değeri hesaplanan özellik. |
| Üst programlama | Metaprogramming | Programın kendi yapısını ve davranışını incelemesi ya da değiştirmesi (`Proxy`, `Reflect`). |
| Modül | Module | Kendi kapsamı olan, `import`/`export` ile bağlanan kod dosyası. |
| Katı mod | Strict mode | Hataya açık eski davranışları kapatan çalışma biçimi; karşıtı gevşek mod. |
| Otomatik noktalı virgül ekleme | Automatic Semicolon Insertion (ASI) | Ayrıştırıcının bazı satır sonlarına noktalı virgül eklemesi. |
| Kod noktası | Code point | Unicode'da bir karaktere verilen numara. |
| Kod birimi | Code unit | UTF-16'da 16 bitlik saklama birimi; bazı karakterler iki birim kaplar. |
| Kayan noktalı sayı | Floating-point number | IEEE 754 standardına göre, sınırlı hassasiyetle saklanan ondalıklı sayı. |

## Özet

::: tip Özet
- JavaScript yorumlanarak çalışmaya başlar, sık çalışan kısımları JIT ile derlenir; sizin yapmanız gereken ayrı bir derleme adımı yoktur.
- Dinamik tiplidir: Tip değişkende değil değerdedir. Zayıf tiplidir: Farklı tipler kendiliğinden dönüştürülür. Bu yüzden `===` kullanın ve dönüşümleri açıkça yapın.
- Yedi ilkel tip ve nesne tipi vardır. İlkel değerler kopyalanır, nesneler paylaşılır.
- Nesne modeli prototiplere dayanır; `class` bu modelin üzerindeki sözdizimsel kolaylıktır.
- Fonksiyonlar birer değerdir; başka fonksiyonlara verilebilir, döndürülebilir ve oluşturuldukları yerin değişkenlerini hatırlar (kapanış).
- Kapsam kodun yazıldığı yere göre belirlenir; `var` yerine `let` ve `const` kullanın.
- Kod tek bir iş parçacığında çalışır; uzun işler beklenmez, olay döngüsüyle asenkron olarak sonuçlanır.
- Bellek otomatik yönetilir; nesneler çalışırken değiştirilebilir; dil birden çok programlama tarzına izin verir.
- ES modülleri, katı mod, ASI, UTF-16 string'ler, Number/BigInt ve geriye dönük uyumluluk dilin diğer belirleyici özellikleridir.
:::

## Kaynaklar

- [MDN: JavaScript data types and data structures](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Data_structures)
- [MDN: Inheritance and the prototype chain](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain)
- [MDN: Closures](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Closures)
- [MDN: Strict mode](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Strict_mode)
- [MDN: Equality comparisons and sameness](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness)
- [ECMA-262: ECMAScript Data Types and Values](https://tc39.es/ecma262/#sec-ecmascript-data-types-and-values)
