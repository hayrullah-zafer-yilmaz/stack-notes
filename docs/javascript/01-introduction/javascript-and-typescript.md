---
title: JavaScript ve TypeScript ilişkisi
description: Tip kavramı, TypeScript'in tanımı ve tarihçesi, üst küme kavramı, statik tip denetimi, temel özellikler, tsconfig, tip silme, Node.js/Deno/Bun'da TypeScript, JSDoc, .d.ts dosyaları ve TypeScript'in geleceği.
---

# JavaScript ve TypeScript ilişkisi

TypeScript, JavaScript'in üzerine bir **tip sistemi** ekleyen bir dildir. TypeScript ile yazdığınız kod çalıştırılmadan önce düz JavaScript'e dönüştürülür. Tarayıcılar ve Node.js TypeScript'i değil, ondan üretilen JavaScript'i çalıştırır. Bu yüzden TypeScript öğrenmek için önce JavaScript'i bilmek gerekir; tersi gerekmez.

Bu konunun amacı size TypeScript öğretmek değil. Amaç, TypeScript'in ne olduğunu, JavaScript ile ilişkisini ve hangi sorunu çözdüğünü anlamanız; bir TypeScript dosyası gördüğünüzde neye baktığınızı tanıyabilmenizdir.

::: info Bu konuda
- Tip nedir; dinamik ve statik tip denetimi
- TypeScript'in ne olduğu, kim tarafından ve ne zaman geliştirildiği
- "Üst küme" (superset) kavramı ve tip silme (type erasure)
- TypeScript'in derleme anında yakaladığı hatalar
- Temel özellikler: tip notları, çıkarım, `interface`, `type`, birleşim tipleri, generics, `any`, `unknown`, `never`, `enum`, dekoratörler, yardımcı tipler
- Yapısal tipleme (structural typing)
- `tsc` ve `tsconfig.json`
- TypeScript'i çalıştırmanın yolları: `tsc`, esbuild/SWC/Babel, Node.js'te tip ayıklama, Deno, Bun
- JSDoc ile düz JavaScript'te tip denetimi, `.d.ts` dosyaları ve DefinitelyTyped
- TC39'daki "Type Annotations" önerisi ve TypeScript 7 (yerel derleyici)
:::

## Önce temel kavram: tip nedir?

Programdaki her değerin bir **tipi** (**type**) vardır. Tip, değerin ne tür bir şey olduğunu ve onunla neler yapılabileceğini belirler:

| Değer | Tipi | Onunla ne yapabilirsiniz? |
| --- | --- | --- |
| `42`, `3.14` | sayı (**number**) | Toplamak, çarpmak, karşılaştırmak |
| `'Ali'` | metin (**string**) | Harflerini büyütmek, parçalamak, birleştirmek |
| `true`, `false` | mantıksal değer (**boolean**) | Bir koşulun doğru mu yanlış mı olduğunu tutmak |

Bir değeri tipine uymayan biçimde kullanmak hatadır. Örneğin bir sayının "harflerini büyütmek" anlamsızdır. Bir programlama dilinin bu tür hataları ne zaman fark ettiği çok önemlidir:

- **JavaScript** tipleri **çalışma anında** (**at runtime**), yani kod çalışırken denetler. Bir değişkene önce sayı, sonra metin koyabilirsiniz; dil buna itiraz etmez. Hatalı bir kullanım ancak o satır gerçekten çalıştığında ortaya çıkar. Bu yüzden JavaScript'e **dinamik tipli** (**dynamically typed**) bir dil denir.
- **TypeScript** tipleri **derleme anında** (**at compile time**), yani kod çalışmadan önce denetler. **Derleyici** (**compiler**), kodunuzu okuyup başka bir biçime çeviren programdır. TypeScript'in derleyicisi bu çeviriyi yaparken her değerin tipini izler ve uyumsuz bir kullanım gördüğünde sizi uyarır. Kod daha kullanıcıya ulaşmadan hata yakalanır. Bu yaklaşıma **statik tip denetimi** (**static type checking**) denir.

::: tip Akılda tutun
JavaScript bir tip hatasını kod çalışırken, TypeScript kod çalışmadan önce fark eder. TypeScript'in bütün değeri bu zaman farkından gelir.
:::

## TypeScript nedir?

TypeScript, Microsoft'un geliştirdiği açık kaynaklı (Apache 2.0 lisanslı) bir programlama dilidir. Baş tasarımcısı, daha önce Turbo Pascal, Delphi ve C# dillerini tasarlamış olan **Anders Hejlsberg**'dir. Önemli dönüm noktaları şunlardır:

- **Ekim 2012**: İlk kamuya açık sürüm, TypeScript 0.8.
- **Nisan 2014**: TypeScript 1.0.
- **Eylül 2016**: TypeScript 2.0. Bir değerin `null` ya da `undefined` (boş) olabileceğini hesaba katmayan kodu yakalayan katı null denetimi (`strictNullChecks`) bu sürümle geldi.
- **Mart 2023**: TypeScript 5.0. TC39'da standartlaşma yolundaki (Stage 3) dekoratörler desteklendi.
- Yeni sürümler yaklaşık üç ayda bir yayımlanır.

Resmi tanımı uzun yıllar şuydu: "JavaScript'in tipli bir üst kümesi; düz JavaScript'e derlenir" (*typed superset of JavaScript that compiles to plain JavaScript*). Bugünkü sloganı daha kısadır: "tip sözdizimi eklenmiş JavaScript" (*JavaScript with syntax for types*).

### Neden ortaya çıktı?

TypeScript'in çıkış nedeni büyük JavaScript uygulamalarıdır. Birkaç satırlık bir betikte her şeyi aklınızda tutabilirsiniz. Ama yüz binlerce satırlık bir kod tabanında şu soruların cevabını yalnızca kodu okuyarak bulmak zordur:

- Bu fonksiyon hangi bilgileri bekliyor, geriye ne döndürüyor?
- Bu nesnenin hangi alanları var?
- Bir alanın adını değiştirirsem kodun hangi yerleri bozulur?

JavaScript bu soruların hiçbirini kodu çalıştırmadan cevaplayamaz. TypeScript bu bilgiyi koda yazdırır ve derleyiciyle denetler. Böylece cevaplar, kod daha çalışmadan elinizde olur.

<TsSupersetDiagram />

## Üst küme ne demek?

**Üst küme** (**superset**), bir dilin başka bir dilin bütün sözdizimini kapsaması demektir. TypeScript, JavaScript'in üst kümesidir. Sözdizimi açısından geçerli her JavaScript programı aynı zamanda geçerli bir TypeScript programıdır. Bir `.js` dosyasının uzantısını `.ts` yaparsanız TypeScript onu okuyabilir.

Ancak "okuyabilmek" ile "onaylamak" aynı şey değildir. TypeScript'in **tip denetleyicisi** (**type checker**), JavaScript'te sorunsuz çalışan bazı kodlara itiraz eder:

```ts
let sayi = 1    // TypeScript, ilk değere bakarak sayi'nin tipini "number" olarak belirler
sayi = 'bir'    // error TS2322: Type 'string' is not assignable to type 'number'.
```

Bu iki satır JavaScript'te sorunsuz çalışır; `sayi` önce `1`, sonra `'bir'` olur. TypeScript ise ilk satırda değişkenin tipini ilk değerinden kendisi bulur. Buna **tip çıkarımı** (**type inference**) denir. İkinci satırda bu değişkene bir metin konduğunu görünce hata verir. Hata mesajı "string tipi, number tipine atanamaz" demektir.

Önemli bir ayrıntı: Bu hata verilse bile TypeScript derleyicisi `tsc` varsayılan olarak JavaScript çıktısını yine üretir. Tip hataları, kodun çalışmasını engelleyen bir yasak değil, bir uyarı listesi gibidir. Hata varken çıktı üretilmesini istemiyorsanız `noEmitOnError` seçeneğini açarsınız.

### Tip silme

TypeScript'in temel tasarım ilkesi şudur: **Tipler yalnızca derleme anında vardır; çalışma anında yoktur.** Derleyici, koddaki tip bilgilerini (tip notlarını, `interface` ve `type` tanımlarını) çıktıdan siler. Buna **tip silme** (**type erasure**) denir. Geriye kalan, sizin yazdığınız JavaScript'in ta kendisidir.

Aşağıda solda bir TypeScript dosyası, sağda derleyicinin ondan ürettiği JavaScript var. `interface`, bir nesnenin hangi alanlara sahip olması gerektiğini tarif eder. `k: Kullanici` ise "k parametresi bu tarife uymalı" demektir:

::: code-group

```ts [kullanici.ts]
interface Kullanici {   // tarif: her kullanıcının bir adı (metin) ve yaşı (sayı) olur
  ad: string
  yas: number
}

function selamla(k: Kullanici): string { // bir Kullanici alır, bir metin döndürür
  return `Merhaba, ${k.ad}`
}

const ali: Kullanici = { ad: 'Ali', yas: 30 }
console.log(selamla(ali))
```

```js [kullanici.js (çıktı)]
function selamla(k) {
  return `Merhaba, ${k.ad}`
}

const ali = { ad: 'Ali', yas: 30 }
console.log(selamla(ali))
```

:::

Çıktıda `interface` tamamen kaybolmuş, `: Kullanici` ve `: string` gibi tip notları silinmiştir. Bunun iki önemli sonucu vardır:

- TypeScript, çalışan programa **hiçbir ek yük getirmez**. Çalışan kod düz JavaScript olduğu için hızı da JavaScript ile aynıdır.
- TypeScript, çalışma anında gelen veriyi **denetleyemez**. Program çalışırken tip bilgisi ortada olmadığı için, bir sunucudan gelen verinin gerçekten `Kullanici` tarifine uyduğunu hiçbir şey kontrol etmez.

::: warning Tipler, gelen veriyi doğrulamaz
TypeScript'te `veri as Kullanici` yazımı, derleyiciye yalnızca "bu verinin bir `Kullanici` olduğuna güven" der; hiçbir şeyi kontrol etmez. Sunucu farklı biçimde bir veri gönderirse hata çalışma anında, belki bambaşka bir satırda ortaya çıkar.

Dışarıdan gelen her veriyi (sunucu yanıtı, form girdisi, dosya içeriği, `localStorage`) çalışma anında ayrıca doğrulayın. Zod ve Valibot gibi şema kütüphaneleri bu iş için yazılmıştır: Hem veriyi çalışma anında doğrular hem de ona karşılık gelen TypeScript tipini üretir.
:::

### Silinemeyen sözdizimi

Birkaç TypeScript özelliği, silinip geçilemez. Çünkü bunlar yalnızca tip bilgisi değildir; çıktıda **çalışan bir JavaScript kodu** üretirler.

En bilinen örnek `enum`'dur. `enum`, birbiriyle ilgili sabit değerlere ad vermenizi sağlar: Aşağıdaki `Yon.Yukari` aslında `0`, `Yon.Asagi` ise `1` değerini taşır.

```ts
enum Yon {
  Yukari,  // 0
  Asagi    // 1
}
```

`tsc` bu kısa tanımdan şu JavaScript'i üretir:

```js
var Yon;
(function (Yon) {
    Yon[Yon["Yukari"] = 0] = "Yukari";
    Yon[Yon["Asagi"] = 1] = "Asagi";
})(Yon || (Yon = {}));
```

Ayrıntılarını anlamanız gerekmiyor. Görmeniz gereken şu: Bu bir tip bilgisi değil, çalışma anında bir nesne kuran gerçek bir koddur. Silinseydi program bozulurdu. Bu tür özelliklerin listesi şöyledir:

| Özellik | Neden silinemez? |
| --- | --- |
| `enum` | Çalışma anında bir nesne üretir. |
| `namespace` (değer içeren) | Bir nesne ve onu dolduran kod üretir. |
| Parametre özellikleri: `constructor(private ad: string)` | Atama kodu (`this.ad = ad`) üretir. |
| Eski dekoratörler (`experimentalDecorators`) ve `emitDecoratorMetadata` | Yardımcı fonksiyonlar ve ek bilgi üreten kod üretir. |
| `import x = require('...')`, `export =` | Node.js'in eski modül sistemi CommonJS'in koduna çevrilir. |

Bu ayrım neden önemli? Bir sonraki bölümlerde göreceğiniz bazı hızlı araçlar (ve Node.js) TypeScript'i "yalnızca tipleri silerek" çalıştırır. Silinemeyen sözdizimi bu araçlarda çalışmaz. TypeScript 5.8 ile gelen `erasableSyntaxOnly` seçeneği, bu özellikleri kullandığınızda hata verir; böylece kodunuzun yalnızca tipleri silinerek çalıştırılabileceğinden emin olursunuz.

`enum` yerine çoğu zaman sıradan bir JavaScript nesnesi kullanılabilir. Aşağıdaki iki satırın ilki çalışma anında var olan bir nesnedir; ikincisi o nesnenin değerlerinden `'yukari' | 'asagi'` tipini türetir ve derleme sırasında silinir:

```ts
const Yon = { Yukari: 'yukari', Asagi: 'asagi' } as const
type Yon = (typeof Yon)[keyof typeof Yon] // 'yukari' | 'asagi'
```

## Statik ve dinamik tip denetimi

İki yaklaşımı yan yana koyalım:

| | Dinamik tip denetimi (JavaScript) | Statik tip denetimi (TypeScript) |
| --- | --- | --- |
| Denetim ne zaman yapılır? | Kod **çalışırken** | Kod **yazılırken ya da derlenirken** |
| Hata nerede görülür? | Tarayıcı konsolunda, belki de kullanıcının ekranında | Editörde kırmızı bir çizgi olarak, derleme çıktısında |
| Tip nereden gelir? | Değerin kendisinden | Tip notlarından ve çıkarımdan |
| Örnek diller | JavaScript, Python, Ruby | TypeScript, Java, C#, Go, Rust |

Farkı bir örnekte görelim. Bir alışveriş sepetinin toplam tutarını hesaplayan bir fonksiyon yazıyoruz. Sepetteki her ürünün bir adı, fiyatı ve adedi var. Ama sepete iki hata sızmış: Defterin fiyatı sayı yerine metin olarak (`'40'`) yazılmış, silginin `fiyat` alanının adı ise `fyat` diye yanlış yazılmış. Üstüne, son satırda `toUpperCase` (harfleri büyüt) metodunun adı da yanlış yazılmış.

`reduce` metodu, bir listenin elemanlarını tek tek gezip bir sonuç biriktirir. Burada her ürün için `fiyat * adet` hesaplanıp toplama eklenir.

::: code-group

```js [sepet.js: hatalar çalışma anında]
function toplam(urunler) {
  return urunler.reduce((t, u) => t + u.fiyat * u.adet, 0)
}

const sepet = [
  { ad: 'Kalem', fiyat: 12.5, adet: 2 },
  { ad: 'Defter', fiyat: '40', adet: 1 },  // fiyat yanlışlıkla metin
  { ad: 'Silgi', fyat: 5, adet: 3 }        // "fiyat" yanlış yazılmış
]

console.log(toplam(sepet))            // → NaN  (hata yok; sessizce yanlış sonuç)
console.log(sepet[0].ad.toUpperCas()) // TypeError: sepet[0].ad.toUpperCas is not a function
```

```ts [sepet.ts: hatalar derleme anında]
interface Urun {
  ad: string
  fiyat: number
  adet: number
}

function toplam(urunler: Urun[]): number {   // Urun[]: Urun'lardan oluşan bir liste
  return urunler.reduce((t, u) => t + u.fiyat * u.adet, 0)
}

const sepet: Urun[] = [
  { ad: 'Kalem', fiyat: 12.5, adet: 2 },
  { ad: 'Defter', fiyat: '40', adet: 1 },
  // error TS2322: Type 'string' is not assignable to type 'number'.
  { ad: 'Silgi', fyat: 5, adet: 3 }
  // error TS2561: Object literal may only specify known properties,
  //   but 'fyat' does not exist in type 'Urun'. Did you mean to write 'fiyat'?
]

sepet[0].ad.toUpperCas()
// error TS2551: Property 'toUpperCas' does not exist on type 'string'.
//   Did you mean 'toUpperCase'?
```

:::

JavaScript tarafında neler olduğunu adım adım izleyelim:

1. Kalem: `12.5 * 2 = 25`. Toplam 25.
2. Defter: `'40' * 1`. JavaScript, çarpma işleminde metni kendiliğinden sayıya çevirir (buna **tip zorlaması**, **type coercion** denir). Sonuç `40`, toplam 65. Hata burada gizlenmiş oldu; sonuç tesadüfen doğru çıktı.
3. Silgi: `u.fiyat` yok, çünkü alanın adı `fyat`. Var olmayan bir alanı okumak JavaScript'te hata değildir; sonuç `undefined` olur. `undefined * 3` ise `NaN`'dır (**Not a Number**, "sayı değil" anlamına gelen özel değer). `65 + NaN` da `NaN`'dır.
4. Fonksiyon hiçbir hata vermeden `NaN` döndürür. Bu yanlış sonuç belki ekranda "Toplam: NaN TL" olarak görünür, belki de fark edilmeden veritabanına yazılır.
5. Son satırdaki yazım hatası ise ancak o satır çalıştığında `TypeError` olarak ortaya çıkar. O satır nadiren çalışan bir yerdeyse hata aylarca fark edilmeyebilir.

TypeScript tarafında üç hatanın üçü de kod hiç çalışmadan, siz daha dosyayı kaydederken editörde işaretlenir. Hata mesajları doğru yazımı bile önerir: "`fiyat` mı demek istediniz?", "`toUpperCase` mi demek istediniz?"

::: tip Editör desteği
TypeScript'in en görünür faydası çoğu zaman editördedir: otomatik tamamlama (**IntelliSense**), bir adın tanımlandığı yere gitme (**go to definition**), bir adı projenin her yerinde güvenle değiştirme (**rename symbol**) ve fare imleci altında beliren belgeler. VS Code, bu özellikleri düz `.js` dosyalarında da TypeScript'in dil servisiyle sağlar. Yani TypeScript yazmasanız bile ondan yararlanıyor olabilirsiniz.
:::

## Temel TypeScript özellikleri

Bu bölüm, TypeScript kodunda en sık karşılaşacağınız yapıları tanıtır. Hepsini şimdi öğrenmeniz gerekmiyor; amaç, gördüğünüzde tanıyabilmeniz.

### Tip notları ve çıkarım

**Tip notu** (**type annotation**), bir adın yanına iki nokta üst üste ve bir tip yazmaktır: `ad: string`. Çoğu yerde tip notu yazmanız gerekmez, çünkü TypeScript tipi değerden çıkarır.

```ts
let ad: string = 'Ali'        // açık tip notu: ad bir metin olmalı
let yas = 30                  // tip notu yok; TypeScript tipi değerden çıkarır: number
const aktif = true            // const ile tanımlandığı için tipi yalnızca "true" olur
let notlar: number[] = [90, 85]          // sayılardan oluşan bir liste
let cift: [string, number] = ['x', 1]    // demet (tuple): sırası ve uzunluğu sabit liste

function kare(x: number): number {  // parametre de dönüş değeri de number
  return x * x
}

const topla = (a: number, b: number) => a + b // dönüş tipi çıkarılır: number

interface Ayar {
  readonly id: number      // readonly: sonradan değiştirilemez
  tema?: 'acik' | 'koyu'   // ?: bu alan isteğe bağlı (optional); yazılmayabilir
}
```

`const aktif = true` satırına dikkat edin. `const` ile tanımlanan değişken bir daha değiştirilemeyeceği için TypeScript onun tipini genel olarak "boolean" değil, tam olarak `true` kabul eder. Tek bir değerden oluşan bu tür tiplere **değişmez tip** (**literal type**) denir.

### `interface` ve `type`

İkisi de bir tipe ad vermenin yoludur ve nesnelerin biçimini tarif etmek için ikisi de kullanılabilir. Farkları şunlardır:

- `interface` yalnızca nesne biçimlerini tarif eder. `extends` ile başka bir `interface`'i genişletebilir. Aynı adla iki kez tanımlanırsa iki tanım birleşir (**declaration merging**).
- `type` her türlü tip ifadesine ad verebilir: birleşimlere, kesişimlere, tek bir değişmez değere.

```ts
interface Hayvan {
  ad: string
}
interface Kopek extends Hayvan { // Kopek, Hayvan'ın her şeyine ek olarak bir de irk taşır
  irk: string
}

type Kimlik = string | number          // birleşim (union): ya metin ya sayı
type Zamanli = { olusturma: Date }
type KayitliKopek = Kopek & Zamanli    // kesişim (intersection): ikisinin bütün alanları
```

### Birleşim tipleri ve daraltma

**Birleşim tipi** (**union type**) "bu ya da şu" demektir ve `|` ile yazılır. `string | number` tipindeki bir değer metin de olabilir, sayı da. Peki böyle bir değerle nasıl çalışırsınız? Metinse metin işlemleri, sayıysa sayı işlemleri yapabilmek için önce hangisi olduğunu kontrol edersiniz. TypeScript bu kontrolü anlar ve kontrolün içinde tipi **daraltır** (**narrowing**):

```ts
function yazdir(deger: string | number) {
  if (typeof deger === 'string') {
    return deger.toUpperCase() // bu blokta TypeScript deger'in metin olduğunu bilir
  }
  return deger.toFixed(2)      // buraya yalnızca sayılar gelebilir; deger: number
}
```

`typeof deger === 'string'` sıradan bir JavaScript kontrolüdür. TypeScript, `if` bloğunun içine yalnızca metinlerin girebileceğini, bloğun dışına da yalnızca sayıların kalacağını kendisi çıkarır. Kontrolü yazmadan `deger.toUpperCase()` derseniz hata alırsınız, çünkü sayılarda böyle bir metot yoktur.

Değişmez tiplerin birleşimi, bir değerin alabileceği seçenekleri sınırlamanın çok kullanılan bir yoludur. Ortak bir alanla (aşağıda `tur`) birbirinden ayrılan nesne tiplerine **ayırt edici birleşim** (**discriminated union**) denir:

```ts
type Durum = 'yukleniyor' | 'basarili' | 'hata' // bu üç metinden başka değer alamaz

type Sonuc =
  | { tur: 'basarili'; veri: string[] }
  | { tur: 'hata'; mesaj: string }

function goster(s: Sonuc) {
  switch (s.tur) {
    case 'basarili':
      return s.veri.join(', ') // TypeScript burada s'nin veri alanı olduğunu bilir
    case 'hata':
      return s.mesaj           // burada da mesaj alanı olduğunu
  }
}
```

### Generics

Bir listenin ilk elemanını döndüren bir fonksiyon düşünün. Liste metinlerden oluşuyorsa sonuç metin, sayılardan oluşuyorsa sonuç sayı olmalıdır. Her tip için ayrı fonksiyon yazmak yerine tipi bir **parametre** olarak alabilirsiniz. Bu yapıya **generics** (**soysal tipler**) denir. Açılı ayraçlar (`<` ve `>`) içindeki `T`, "kullanıldığı yerde belli olacak bir tip" için yer tutucudur:

```ts
function ilk<T>(dizi: T[]): T | undefined { // T tipinde bir liste alır, T ya da undefined döndürür
  return dizi[0]
}

const s = ilk(['a', 'b']) // T = string → s'nin tipi: string | undefined
const n = ilk([1, 2, 3])  // T = number → n'nin tipi: number | undefined
```

Fonksiyonu çağırırken `T`'yi yazmadınız; TypeScript onu verdiğiniz listeden çıkardı. Dönüş tipindeki `| undefined`, liste boşsa sonucun `undefined` olacağını hatırlatır.

Tipler de tip parametresi alabilir. Örneğin her sunucu yanıtında bir veri ve bir hata alanı varsa, verinin tipini parametre yaparsınız:

```ts
interface ApiYaniti<T> {
  veri: T
  hata: string | null
}

const yanit: ApiYaniti<string[]> = { veri: ['elma', 'armut'], hata: null }
```

JavaScript'in kendi yapılarının tipleri de generics ile yazılır: `Array<string>` metin listesi, `Promise<number>` ileride bir sayı üretecek bir iş demektir.

### `any`, `unknown`, `never`, `void`

Bu dört özel tip, sık görülür ve birbirine karıştırılır:

| Tip | Anlamı |
| --- | --- |
| `any` | Tip denetimini **kapatır**; o değerle her şeyi yapmanıza izin verir. Hataları gizler ve bulaştığı her yere yayılır. Kaçının. |
| `unknown` | "Ne olduğunu bilmiyorum." Her değer atanabilir, ama kullanmadan önce kontrol edip daraltmanız gerekir. `any`'nin güvenli karşılığıdır. |
| `never` | Hiçbir değerin olamayacağı tip. Örneğin her zaman hata fırlatan bir fonksiyonun dönüş tipidir. |
| `void` | Fonksiyonun anlamlı bir değer döndürmediğini belirtir. |

`unknown` ile `any` arasındaki farkı şu örnek gösterir:

```ts
function isle(girdi: unknown) {
  // girdi.toUpperCase()  // error TS18046: 'girdi' is of type 'unknown'.
  if (typeof girdi === 'string') {
    girdi.toUpperCase()   // kontrolden sonra serbest: girdi artık string
  }
}
```

`girdi` tipi `any` olsaydı yorum satırındaki çağrı hiç uyarı vermeden derlenir, çalışma anında `girdi` bir sayıysa program çökerdi. `unknown` sizi önce kontrol etmeye zorlar.

`never`'ın pratik bir kullanımı, bir birleşimin bütün seçeneklerini ele aldığınızdan emin olmaktır. Buna **eksiksizlik kontrolü** (**exhaustiveness check**) denir. Yukarıdaki `Sonuc` tipine üçüncü bir seçenek (`{ tur: 'bekliyor' }`) eklediğinizi ama `goster` fonksiyonunu güncellemeyi unuttuğunuzu düşünün:

```ts
function goster(s: Sonuc) {
  switch (s.tur) {
    case 'basarili':
      return s.veri.join(', ')
    case 'hata':
      return s.mesaj
    default: {
      // Bütün seçenekler yukarıda ele alındıysa buraya hiçbir değer gelemez: s'nin tipi never olur.
      // Unutulan bir seçenek varsa s o seçeneğin tipini taşır ve bu satır hata verir:
      // error TS2322: Type '{ tur: "bekliyor"; }' is not assignable to type 'never'.
      const kontrol: never = s
      return kontrol
    }
  }
}
```

### Sınıflar ve erişim belirleyiciler

**Sınıf** (**class**), aynı yapıda nesneler üretmek için kullanılan bir kalıptır. TypeScript, sınıf üyelerinin dışarıdan erişilip erişilemeyeceğini belirten **erişim belirleyicileri** (**access modifiers**) ekler: `public` (herkes erişir), `private` (yalnızca sınıfın içi), `protected` (sınıfın içi ve ondan türeyen sınıflar).

```ts
class Hesap {
  #bakiye = 0                       // # ile: JavaScript'in kendi gizli alanı (çalışma anında da gizli)

  constructor(
    public readonly sahip: string,  // parametre özelliği: kısaca this.sahip = sahip demektir
    private limit: number           // yalnızca derleme anında "private"
  ) {}
}
```

::: warning TypeScript'in `private` sözcüğü çalışma anında koruma sağlamaz
`private` ve `protected` yalnızca derleme anında denetlenir. Tip silme sırasında bu sözcükler de silinir ve alanlar sıradan özelliklere dönüşür. Örneğin `hesap['limit']` yazarak derleyiciyi atlatabilir, `limit` değerini okuyabilirsiniz. Çalışma anında da gerçekten gizli kalması gereken veriler için JavaScript'in ES2022'de eklenen `#gizli` alanlarını kullanın.
:::

### Dekoratörler

**Dekoratör** (**decorator**), bir sınıfa ya da sınıfın bir metoduna `@ad` biçiminde iliştirilen ve ona ek davranış kazandıran bir fonksiyondur. Aşağıdaki `@kaydet` dekoratörü, `getir` metodu her çağrıldığında konsola bir not düşer:

```ts
// Dekoratör: süslediği metodu, önce bir not yazıp sonra asıl metodu çağıran yeni bir fonksiyonla değiştirir
function kaydet(metot: (...args: any[]) => any, baglam: ClassMethodDecoratorContext) {
  return function (this: unknown, ...args: any[]) {
    console.log(`${String(baglam.name)} çağrıldı`)
    return metot.apply(this, args)
  }
}

class Servis {
  @kaydet
  getir() {
    return 42
  }
}

new Servis().getir() // konsola "getir çağrıldı" yazar, sonra 42 döndürür
```

Dekoratörlerin iki farklı sürümü vardır ve birbirine karıştırılmamalıdır. TypeScript 5.0'dan beri desteklenen sürüm, TC39'da standartlaşma yolundaki dekoratörlerdir (yukarıdaki örnek). Angular ve NestJS gibi çatıların yıllardır kullandığı eski sürüm ise `experimentalDecorators` seçeneğiyle açılır ve farklı çalışır.

### Yardımcı tipler ve `satisfies`

TypeScript, var olan bir tipten yeni tipler türeten hazır **yardımcı tipler** (**utility types**) sunar. En sık kullanılanlar `Partial<T>`, `Required<T>`, `Readonly<T>`, `Pick<T, K>`, `Omit<T, K>`, `Record<K, V>`, `ReturnType<F>`, `Parameters<F>`, `Awaited<T>` ve `NonNullable<T>`'dir. Yukarıdaki `Urun` tipiyle birkaç örnek:

```ts
type Guncelleme = Partial<Urun>         // Urun'un bütün alanları isteğe bağlı hale gelir
type Ozet = Pick<Urun, 'ad' | 'fiyat'>  // yalnızca ad ve fiyat alanları
type Fiyatlar = Record<string, number>  // anahtarları metin, değerleri sayı olan bir nesne
```

TypeScript 4.9'da eklenen `satisfies` operatörü ise bir değerin bir tipe uyup uymadığını denetler, ama değerin kendi, daha ayrıntılı tipini korur. Farkı görmek için aynı nesneyi iki biçimde yazalım:

```ts
// 1. Tip notuyla: TypeScript artık yalnızca tip notunu bilir
const renkler1: Record<string, string | number[]> = { zemin: [251, 250, 247] }
renkler1.zemin.map((x) => x / 255)
// error TS2339: Property 'map' does not exist on type 'string | number[]'.

// 2. satisfies ile: uygunluk denetlenir, ama zemin'in bir sayı listesi olduğu unutulmaz
const renkler2 = { zemin: [251, 250, 247] } satisfies Record<string, string | number[]>
renkler2.zemin.map((x) => x / 255) // sorun yok
```

İlk yazımda TypeScript `zemin`'in "metin ya da sayı listesi" olabileceğini düşünür; metinlerde `map` olmadığı için itiraz eder. İkincisinde değerin tarife uyduğunu yine denetler ama `zemin`'in gerçekte bir sayı listesi olduğunu da hatırlar.

## Yapısal tipleme

TypeScript, iki tipin uyumlu olup olmadığına karar verirken onların **adına** değil **yapısına** bakar. Bir nesne beklenen alanların hepsine doğru tiplerle sahipse, adı ne olursa olsun kabul edilir. Bu yaklaşıma **yapısal tipleme** (**structural typing**) denir.

Bu, JavaScript'in **ördek tiplemesi** (**duck typing**) anlayışının derleme anındaki karşılığıdır: "Ördek gibi yürüyor ve ördek gibi ötüyorsa, o bir ördektir." Java ve C# ise **nominal tipleme** (**nominal typing**) kullanır: İki sınıfın alanları birebir aynı olsa bile adları farklıysa birbirinin yerine kullanılamaz.

```ts
interface Nokta {
  x: number
  y: number
}

class Piksel {
  constructor(public x: number, public y: number, public renk: string) {}
}

function uzaklik(p: Nokta) {
  return Math.hypot(p.x, p.y) // başlangıç noktasına uzaklık
}

uzaklik(new Piksel(3, 4, 'kırmızı')) // → 5: Piksel'in de x ve y alanları var, fazlası sorun değil
uzaklik({ x: 3, y: 4 })              // → 5: sıradan bir nesne de olur
```

`Piksel` sınıfı hiçbir yerde "ben bir `Nokta`'yım" demiyor. Ama `uzaklik` fonksiyonunun istediği `x` ve `y` alanlarına sahip olduğu için TypeScript onu kabul eder.

## `tsc` ve `tsconfig.json`

TypeScript'in resmi derleyicisinin adı `tsc`'dir. Bir projeye **npm** (Node.js'in paket yöneticisi) ile kurulur ve `npx` komutuyla çalıştırılır:

```sh
npm install --save-dev typescript  # TypeScript'i projeye geliştirme aracı olarak kur
npx tsc --init                     # varsayılan ayarlarla bir tsconfig.json dosyası oluştur
npx tsc                            # projeyi denetle ve JavaScript'e derle
npx tsc --noEmit                   # yalnızca denetle, dosya üretme
npx tsc --watch                    # dosyalar değiştikçe yeniden derle
```

Derleyicinin nasıl davranacağı, projenin kök klasöründeki `tsconfig.json` dosyasında belirlenir. Tipik bir örnek:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "nodenext",
    "lib": ["ES2023", "DOM"],
    "strict": true,
    "outDir": "dist",
    "rootDir": "src",
    "sourceMap": true,
    "skipLibCheck": true,
    "verbatimModuleSyntax": true
  },
  "include": ["src"]
}
```

En sık karşılaşacağınız seçenekler şunlardır:

| Seçenek | Ne işe yarar? |
| --- | --- |
| `target` | Çıktının hangi ECMAScript sürümüne göre üretileceğini belirler. Eski bir sürüm seçilirse `class` ya da ok fonksiyonu gibi yeni sözdizimi eski karşılıklarına çevrilir (**downleveling**). Yeni yerleşik fonksiyonlar (örneğin dizilerdeki `at` metodu) ise çevrilmez; onlar için eksik özelliği sonradan ekleyen bir **polyfill** gerekir. |
| `module` | Çıktının modül biçimi: `nodenext`, `esnext`, `commonjs`, `preserve`. |
| `moduleResolution` | `import` ile yazılan dosya yollarının nasıl bulunacağı: `nodenext` (Node.js kuralları) ya da `bundler` (Vite, webpack gibi paketleyicilerin kuralları). |
| `lib` | Hangi yerleşik API'lerin tiplerinin bilineceği: `ES2023`, `DOM` (tarayıcı), `WebWorker`. |
| `strict` | Bir grup katı denetimi birlikte açar: `strictNullChecks`, `noImplicitAny`, `strictFunctionTypes`, `strictPropertyInitialization` ve diğerleri. Yeni projelerde mutlaka açık olmalıdır. |
| `noEmit` | Dosya üretmez, yalnızca denetler. Derlemeyi Vite ya da esbuild gibi başka bir aracın yaptığı projelerde kullanılır. |
| `outDir`, `rootDir` | Çıktının yazılacağı ve kaynak kodun bulunduğu klasörler. |
| `declaration` | Kütüphaneler için `.d.ts` tip bildirim dosyaları üretir (aşağıda anlatılıyor). |
| `sourceMap` | Hata ayıklarken üretilen `.js` satırları yerine sizin yazdığınız `.ts` satırlarının görünmesi için kaynak eşlemi (**source map**) dosyaları üretir. |
| `isolatedModules`, `verbatimModuleSyntax` | Her dosyanın, öteki dosyalara bakmadan tek başına dönüştürülebilmesini garanti eder. esbuild ve SWC gibi araçlarla uyum için gereklidir. |
| `erasableSyntaxOnly` | (TypeScript 5.8 ve sonrası) Silinemeyen sözdizimini yasaklar. |
| `allowJs`, `checkJs` | `.js` dosyalarını da projeye katar ve denetler. |

## TypeScript'i çalıştırmanın yolları

Tarayıcılar TypeScript çalıştırmaz. Bir `.ts` dosyası her zaman önce JavaScript'e dönüştürülür. Değişen tek şey bu dönüşümü kimin, ne zaman yaptığı ve dönüştürürken tip denetimi yapılıp yapılmadığıdır:

| Yol | Tip denetimi yapar mı? | Not |
| --- | --- | --- |
| `tsc` | Evet | Resmi derleyici. Hem denetler hem dönüştürür. |
| esbuild, SWC, Babel (`@babel/preset-typescript`) | Hayır | Yalnızca tipleri siler, bu yüzden çok hızlıdır. Vite ve Next.js gibi araçlar bunları kullanır. Denetim için ayrıca `tsc --noEmit` çalıştırılır. |
| Node.js'te tip ayıklama (**type stripping**) | Hayır | Node.js 22.6'da `--experimental-strip-types` bayrağıyla geldi. 23.6'da varsayılan olarak açıldı, 22.18'e de bayraksız olarak taşındı. Yalnızca silinebilir sözdizimini çalıştırır. |
| `tsx` | Hayır | Node.js için bir çalıştırıcı; tipleri siler ve çalıştırır. |
| `ts-node` | Varsayılan olarak evet | Node.js için bir çalıştırıcı; istenirse denetim kapatılabilir. |
| Deno | `deno check` ile evet | TypeScript'i doğrudan çalıştırır; `deno run` varsayılan olarak tip denetimi yapmaz. |
| Bun | Hayır | TypeScript'i doğrudan çalıştırır, yalnızca dönüştürür. |

Tablodaki kritik ayrıma dikkat edin: Tipleri yalnızca silen araçlar, yanlış tipli kodu da hiç itiraz etmeden çalıştırır. Bu araçları kullanan projeler, tip denetimini ayrı bir adımda `tsc --noEmit` ile yapar.

Basit bir dosyayla deneyelim:

```ts
// selam.ts
const ad: string = 'dünya'
console.log(`Merhaba, ${ad}!`)
```

```sh
node selam.ts     # Node.js 22.18+ ve 23.6+: tipler silinir, kod çalışır → Merhaba, dünya!
deno run selam.ts
bun selam.ts
```

::: warning Node.js'te tip ayıklamanın sınırları
Node.js `.ts` dosyalarındaki tipleri yalnızca **siler**. Tip denetimi yapmaz ve `tsconfig.json` dosyasını okumaz. `enum`, `namespace` ve parametre özellikleri gibi silinemeyen sözdizimi hata verir:

```text
SyntaxError [ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX]: TypeScript enum is not supported in strip-only mode
```

Bunlar için ayrı bir `--experimental-transform-types` bayrağı vardır. Ayrıca `import` satırlarında dosya uzantısını açıkça yazmanız (`import { x } from './yardimci.ts'`) ve yalnızca tip getiren içe aktarmaları `import type` ile işaretlemeniz gerekir. Özelliğin hangi sürümde kararlı hale geldiğini Node.js sürüm notlarından kontrol edin.
:::

## JavaScript dosyalarında tip denetimi: JSDoc

TypeScript'in faydalarından yararlanmak için TypeScript yazmak zorunda değilsiniz. **JSDoc**, JavaScript kodunu belgelemek için kullanılan, `/** ... */` biçimindeki özel yorumlardır. TypeScript derleyicisi bu yorumlara yazılmış tipleri de anlar.

Bir `.js` dosyasının en üstüne `// @ts-check` yazarsanız, editörünüz o dosyayı TypeScript kurallarıyla denetlemeye başlar. Kod düz JavaScript olarak kalır; derleme adımı gerekmez:

```js
// @ts-check

/**
 * @typedef {Object} Urun   -- "Urun" adında bir nesne tipi tanımla
 * @property {string} ad
 * @property {number} fiyat
 */

/**
 * @param {Urun[]} urunler  -- parametre: Urun listesi
 * @returns {number}        -- dönüş değeri: sayı
 */
function toplam(urunler) {
  return urunler.reduce((t, u) => t + u.fiyat, 0)
}

toplam([{ ad: 'Kalem', fiyat: '12' }])
// Editörde: Type 'string' is not assignable to type 'number'.
```

Bütün projede açmak için `tsconfig.json` (ya da `jsconfig.json`) dosyasında `"allowJs": true` ve `"checkJs": true` kullanılır. Svelte gibi bazı büyük açık kaynak projeler, kodlarını bu yöntemle `.js` olarak tutup TypeScript denetiminden yararlanır.

## Tip bildirim dosyaları ve DefinitelyTyped

Bir JavaScript kütüphanesini TypeScript projesinde kullandığınızı düşünün. Kütüphane düz JavaScript ile yazıldıysa TypeScript, fonksiyonlarının hangi tipleri aldığını nereden bilecek?

Cevap **tip bildirim dosyalarıdır** (**declaration files**). Uzantıları `.d.ts`'dir; içlerinde çalışan kod değil, yalnızca tip bilgisi bulunur. Bir kütüphanenin "kullanım kılavuzunu" TypeScript'in anlayacağı dilde yazarlar.

- Kütüphane tiplerini kendisi getiriyorsa, `package.json` dosyasındaki `"types"` alanı `.d.ts` dosyasını gösterir ve hiçbir şey yapmanız gerekmez.
- Getirmiyorsa, topluluğun yazdığı tipler **DefinitelyTyped** deposundan `@types/` önekli paketlerle kurulur. Örneğin Node.js'in tipleri için: `npm install -D @types/node`.
- Tarayıcı API'lerinin tipleri TypeScript'le birlikte gelir. `lib.dom.d.ts` dosyası `document`, `fetch`, `HTMLElement` gibi bütün Web API'lerini tanımlar.
- `declare` sözcüğü, "bu ad başka bir yerde zaten var, ben yalnızca tipini bildiriyorum" demektir. Örneğin derleme aracının koda eklediği bir sabit için: `declare const __SURUM__: string`.

Aşağıdaki dosya, tarayıcının küresel `window` nesnesine sayfaya sonradan eklenen bir `analitik` alanını tanıtır. Bu dosya sayesinde `window.analitik` yazdığınızda TypeScript itiraz etmez:

```ts
// global.d.ts
declare global {
  interface Window {
    analitik?: { izle(olay: string): void } // isteğe bağlı; izle adında bir metodu var
  }
}
export {} // bu dosyayı bir modül yapar; declare global'in çalışması için gerekli
```

## JavaScript'e tipler gelecek mi?

TC39'da **Type Annotations** (günlük dilde *types as comments*, "yorum olarak tipler") adlı bir öneri bulunuyor. Öneriye göre tip sözdizimi JavaScript'in kendisine eklenecek, ama JavaScript motorları bu tipleri **yorum satırı gibi yok sayacak**. Yani tip denetimi yine TypeScript gibi harici araçlarda kalacak; değişen tek şey, `.ts` dosyasını `.js`'ye çevirme adımının gereksiz hale gelmesi olacak.

Öneri Mart 2022'de Stage 1'e geçti ve 2025 itibarıyla hala bu aşamadaydı. Kabul edilip edilmeyeceği ve son biçimi belirsizdir. Önerilerin aşama süreci [ECMAScript nedir?](./what-is-ecmascript) sayfasında anlatılır.

## TypeScript'in geleceği: yerel derleyici

Mart 2025'te TypeScript ekibi, derleyiciyi ve editör desteğini sağlayan dil servisini JavaScript'ten **Go** diline taşıdığını duyurdu. Go, doğrudan makine koduna derlenen bir dildir; böyle derlenen programlara **yerel** (**native**) program denir. Kod adı **Project Corsa** olan bu sürüm için ekibin açıkladığı hedefler şunlardı: Büyük projelerde derlemenin yaklaşık **10 kat** hızlanması, editörün projeyi çok daha hızlı açması ve bellek kullanımının azalması.

Ekibin planına göre JavaScript ile yazılmış mevcut derleyici (kod adı **Strada**) TypeScript 6.x serisiyle sürecek, Go ile yazılan yerel derleyici ise **TypeScript 7** olarak yayımlanacaktı. Yerel derleyicinin önizleme sürümleri `@typescript/native-preview` paketiyle (`tsgo` komutu) denenmeye açıldı. Güncel durumu TypeScript'in resmi blogundan takip edin.

Bu değişiklik dili değiştirmez. Yazdığınız TypeScript kodu aynı kalır; değişen, onu denetleyen programın hangi dille yazıldığıdır.

## JavaScript ve TypeScript karşılaştırması

| | JavaScript | TypeScript |
| --- | --- | --- |
| Geliştiren | Brendan Eich, Netscape (1995); bugün TC39 | Microsoft, Anders Hejlsberg (2012) |
| Standart | ECMA-262 (Ecma International, TC39) | Resmi bir standardı yok; davranışını derleyici ve belgeleri belirler |
| Tip sistemi | Dinamik, zayıf | Statik, isteğe bağlı (**gradual typing**), yapısal |
| Hatalar ne zaman görülür? | Çalışma anında | Tip hataları derleme anında ve editörde |
| Çalıştırma | Doğrudan motorda | Önce JavaScript'e dönüştürülür ya da tipleri silinir |
| Dosya uzantıları | `.js`, `.mjs`, `.cjs`, `.jsx` | `.ts`, `.mts`, `.cts`, `.tsx`, `.d.ts` |
| Derleme adımı | Gerekmez (paketleme isteğe bağlı) | Gerekir (`tsc`, esbuild, SWC) ya da tipleri silen bir çalışma zamanı kullanılır |
| Çalışma anı performansı | — | JavaScript ile aynı; tipler silinir |
| Öğrenme | Daha kolay başlangıç | JavaScript bilgisine ek olarak tip sistemini öğrenmek gerekir |
| Uygun olduğu yer | Küçük betikler, hızlı denemeler, her yer | Orta ve büyük projeler, ekipler, kütüphaneler, uzun ömürlü kod |

Tablodaki "isteğe bağlı" (**gradual typing**, kademeli tipleme) şu anlama gelir: Tipleri koda adım adım ekleyebilirsiniz. Bir JavaScript projesini bir günde değil, dosya dosya TypeScript'e taşıyabilirsiniz.

::: tip Ne zaman TypeScript?
Kod tabanı büyüdükçe, üzerinde birden fazla kişi çalıştıkça ve kod uzun yıllar yaşayacaksa TypeScript'in kazandırdıkları, eklediği derleme adımının maliyetinden çok daha değerlidir: güvenle yeniden düzenleme (**refactoring**), kendini belgeleyen kod ve hataların erken yakalanması. Küçük betiklerde ise JSDoc ve `// @ts-check` iyi bir ara yoldur.
:::

::: warning Tip jimnastiği
TypeScript'in tip sistemi çok güçlüdür; koşullu tipler ve kendi kendine başvuran tiplerle son derece karmaşık tipler yazılabilir. Ama okunamayan bir tip, okunamayan bir kod kadar zararlıdır. Tipleri, kodun niyetini anlatacak kadar basit tutun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Tip | Type | Bir değerin ne tür bir şey olduğu ve onunla neler yapılabileceği: number, string, boolean. |
| Derleyici | Compiler | Kodu okuyup başka bir biçime çeviren program; TypeScript'te `tsc`. |
| Dinamik tipleme | Dynamic typing | Tiplerin çalışma anında denetlendiği yaklaşım (JavaScript). |
| Statik tip denetimi | Static type checking | Tiplerin kod çalışmadan önce, derleme anında denetlenmesi (TypeScript). |
| Üst küme | Superset | Başka bir dilin bütün sözdizimini kapsayan dil. |
| Tip denetleyicisi | Type checker | Kodun tip kurallarına uyup uymadığını denetleyen araç. |
| Tip notu | Type annotation | Bir değişkenin, parametrenin ya da dönüş değerinin tipini açıkça yazmak: `ad: string`. |
| Tip çıkarımı | Type inference | Derleyicinin tipi değerden kendisinin bulması. |
| Tip silme | Type erasure | Derleme sırasında tip bilgisinin çıktıdan kaldırılması. |
| Tip ayıklama | Type stripping | Tiplerin, denetim yapılmadan yalnızca silinmesi (Node.js, esbuild). |
| Tip zorlaması | Type coercion | JavaScript'in bir işlem sırasında değeri kendiliğinden başka bir tipe çevirmesi. |
| Birleşim tipi | Union type | "Bu ya da şu" anlamına gelen tip: `string \| number`. |
| Kesişim tipi | Intersection type | İki tipin bütün alanlarını taşıyan tip: `A & B`. |
| Değişmez tip | Literal type | Tek bir değerden oluşan tip: `'acik'`, `true`. |
| Daraltma | Narrowing | Bir kontrolden sonra tipin o bloğun içinde daha dar hale gelmesi. |
| Ayırt edici birleşim | Discriminated union | Ortak bir alanla birbirinden ayrılan nesne tiplerinin birleşimi. |
| Soysal tipler | Generics | Tip parametresi alan fonksiyonlar ve tipler. |
| Eksiksizlik kontrolü | Exhaustiveness check | Bir birleşimin bütün seçeneklerinin ele alındığını `never` ile denetleme. |
| Erişim belirleyici | Access modifier | Bir sınıf üyesine kimin erişebileceğini belirten sözcük: `public`, `private`, `protected`. |
| Dekoratör | Decorator | Sınıfa ya da sınıf üyesine `@ad` ile iliştirilip ona davranış ekleyen fonksiyon. |
| Yardımcı tipler | Utility types | `Partial`, `Pick`, `Omit` gibi var olan tiplerden yeni tip türeten hazır tipler. |
| Yapısal tipleme | Structural typing | Tip uyumluluğunun ada değil yapıya göre belirlenmesi. |
| Nominal tipleme | Nominal typing | Tip uyumluluğunun tip adına göre belirlenmesi (Java, C#). |
| Kademeli tipleme | Gradual typing | Tiplerin koda adım adım eklenebilmesi. |
| Tip bildirim dosyası | Declaration file (`.d.ts`) | Yalnızca tip bilgisi içeren, çalışan kod içermeyen dosya. |
| Kaynak eşlemi | Source map | Üretilen koddaki satırları kaynak koddaki satırlara bağlayan dosya. |
| Eski sözdizimine çevirme | Downleveling | Yeni sözdizimini eski bir ECMAScript sürümündeki karşılığına dönüştürme. |
| Yerel program | Native program | Doğrudan işlemcinin çalıştırdığı makine koduna derlenmiş program. |

## Özet

::: tip Özet
- Her değerin bir tipi vardır. JavaScript tip hatalarını kod çalışırken, TypeScript kod çalışmadan önce fark eder.
- TypeScript, Microsoft'un 2012'de yayımladığı, JavaScript'e statik bir tip sistemi ekleyen bir üst kümedir; baş tasarımcısı Anders Hejlsberg'dir.
- Her JavaScript programı sözdizimi olarak TypeScript'tir, ama tip denetleyicisi bazılarına itiraz eder.
- Tipler derleme sırasında silinir. Çalışma anında ek yük yoktur, ama dışarıdan gelen veri de tiplerle doğrulanmaz; onu ayrıca denetlemeniz gerekir.
- `enum`, `namespace` ve parametre özellikleri, çalışan kod ürettikleri için silinemez; `erasableSyntaxOnly` bunları yasaklar.
- TypeScript yapısal tipleme kullanır: Uyumluluk için tipin adına değil yapısına bakılır.
- `tsc` hem denetler hem derler. esbuild, SWC, Babel, Node.js, Deno ve Bun ise yalnızca tipleri siler; denetim için ayrıca `tsc --noEmit` çalıştırılır.
- Düz JavaScript'te `// @ts-check` ve JSDoc ile tip denetimi yapılabilir. `.d.ts` dosyaları ve `@types` paketleri, kütüphanelerin tiplerini sağlar.
- TC39'daki Type Annotations önerisi erken aşamadadır. Derleyicinin Go ile yazılan yerel sürümü TypeScript 7 olarak planlanmıştır.
:::

## Kaynaklar

- [TypeScript: Resmi belgeler](https://www.typescriptlang.org/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [TypeScript: TSConfig Reference](https://www.typescriptlang.org/tsconfig/)
- [TypeScript: JSDoc Reference](https://www.typescriptlang.org/docs/handbook/jsdoc-supported-types.html)
- [TypeScript blogu: A 10x Faster TypeScript](https://devblogs.microsoft.com/typescript/typescript-native-port/)
- [Node.js: Running TypeScript Natively](https://nodejs.org/en/learn/typescript/run-natively)
- [TC39: Type Annotations önerisi](https://github.com/tc39/proposal-type-annotations)
- [DefinitelyTyped](https://github.com/DefinitelyTyped/DefinitelyTyped)
