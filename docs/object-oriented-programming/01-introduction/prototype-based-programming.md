---
title: Prototip tabanlı programlama (Prototype-Based Programming)
description: Sınıf olmadan, var olan nesnelerden yeni nesneler türetmek; Self dilindeki kökeni, JavaScript'te prototip zinciri, Object.create, çalışma anında değişen nesneler, class sözdiziminin prototiplerle ilişkisi ve C# sınıflarıyla karşılaştırma.
---

# Prototip tabanlı programlama (Prototype-Based Programming)

[Sınıf tabanlı programlama](./class-based-programming) sayfasında her nesnenin önceden yazılmış bir sınıftan üretildiğini gördünüz. Prototip tabanlı programlama aynı soruya farklı bir cevap verir: Sınıf yoktur, yalnızca nesneler vardır. Yeni bir nesne, var olan bir nesneyi model alarak oluşturulur ve kendisinde bulunmayan şeyleri o nesneden ister. Model alınan nesneye **prototip** (**prototype**) denir.

Bu yaklaşım 1980'lerin ortasında Self dilinde doğdu ve bugün en çok JavaScript sayesinde kullanılır. Bu sayfada fikri önce kavram olarak, sonra JavaScript örnekleriyle görecek ve en sonda C#'ın sınıflarıyla karşılaştıracaksınız. JavaScript örnekleri Node.js ile çalıştırıldı; her birini bir `.js` dosyasına kaydedip `node dosya.js` komutuyla deneyebilirsiniz.

::: info Bu konuda
- Sınıfsız nesne fikri: kopyalama ve devretme
- Self: fikrin doğduğu dil
- JavaScript'te `Object.create` ve prototip zinciri
- Okuma zincirde aranır, yazma nesnenin kendisine yapılır
- Çalışma anında değişen nesneler ve prototipler
- Yapıcı fonksiyonlar ve `class` sözdizimi
- C# sınıflarıyla karşılaştırma
:::

## Sınıfsız nesne fikri

Sınıf tabanlı bir dilde iki tür varlık vardır: **sınıflar** (kalıplar) ve onlardan üretilen **örnekler** (nesneler). Bir kitabı modellemek için önce `Kitap` sınıfını yazarsınız, sonra `new Kitap(...)` ile kitaplar üretirsiniz. Kalıp ile ürün farklı türden şeylerdir.

Prototip tabanlı bir dilde tek tür varlık vardır: **nesne**. Kitapların ortak davranışını taşıyan şey de bir nesnedir, tek tek kitaplar da. Yeni bir kitap iki yoldan biriyle oluşturulur:

- **Kopyalama** (**cloning**): Var olan bir nesnenin kopyası alınır ve kopya değiştirilir.
- **Devretme** (**delegation**): Yeni ve boş bir nesne oluşturulur ve bir prototipe bağlanır. Nesneden kendisinde olmayan bir şey istendiğinde, istek prototipe devredilir.

JavaScript ağırlıklı olarak ikinci yolu kullanır. Örneğin `sefiller` nesnesinden `durum()` metodu istendiğinde, `sefiller`'in kendisinde böyle bir metot yoksa, JavaScript onu `sefiller`'in prototipinde arar.

<OopClassVsPrototypeModelDiagram />

::: tip Akılda tutun
Sınıf tabanlı dillerde nesneler kalıplardan üretilir. Prototip tabanlı dillerde nesneler başka nesnelerden türer ve bilmediklerini onlara sorar.
:::

## Self: fikrin doğduğu dil

Prototip tabanlı programlamanın ilk ve en saf örneği **Self** dilidir. Self'in resmi sitesine göre dilin ilk sürümü 1986'da Xerox PARC'ta David Ungar ve Randall B. Smith tarafından tasarlandı; çalışmalar daha sonra Stanford Üniversitesi'nde ve 1995'e kadar Sun Microsystems'ta sürdü. İki tasarımcı dili, 1987'de OOPSLA konferansında sundukları "Self: The Power of Simplicity" (Self: Sadeliğin Gücü) makalesiyle tanıttı.

Makalenin özeti Self'i üç basit fikre dayandırır: **prototipler**, **yuvalar** (**slot**) ve **davranış**. Yazarlara göre prototipler, kalıtım ile örnek oluşturmayı tek bir kavramda birleştirerek çoğu nesne yönelimli dilden daha sade ve esnek bir çerçeve sunar.

Self'in temel kuralları şöyle özetlenebilir:

- **Sınıf yoktur.** Self'te ne sınıflar ne de sınıfların sınıfları vardır. Yeni bir nesne, var olan bir nesnenin kopyalanıp değiştirilmesiyle oluşturulur.
- **Her şey yuvalardan oluşur.** Self'in dil kılavuzuna göre bir yuva bir ad-değer çiftidir ve başka bir nesneye başvuru tutar. Bir nesnenin verileri de metotları da yuvalardadır.
- **Ebeveyn yuvaları devretmeyi sağlar.** Adının sonuna yıldız (`*`) konan bir yuva bir **ebeveyn yuvasıdır** (**parent slot**). Bir mesajın karşılığı aranırken arama önce nesnenin kendisinde başlar, sonra ebeveynlerde sürer. Kılavuz, ebeveyn yuvalarının atanabilir olabileceğini ve bunun dinamik kalıtıma izin verdiğini belirtir: Bir nesnenin neyden "kalıtım aldığı" program çalışırken değişebilir.

Self, kendisinden sonraki dillerde iki büyük iz bıraktı. Birincisi, Self'i hızlı çalıştırmak için geliştirilen derleme teknikleri daha sonra Java'nın HotSpot sanal makinesinde kullanıldı. İkincisi, prototip fikri JavaScript'e geçti. JavaScript'in yaratıcısı Brendan Eich, 2008'de yazdığı bir yazıda dilin ana malzemeleri için şunu söyler: "I'm happy that I chose Scheme-ish first-class functions and Self-ish (albeit singular) prototypes as the main ingredients." (Ana malzeme olarak Scheme'e benzeyen birinci sınıf fonksiyonları ve Self'e benzeyen, ama tekil prototipleri seçtiğime seviniyorum.) "Tekil" sözü, JavaScript'te bir nesnenin yalnızca bir prototipi olabildiğini anlatır; Self'te bir nesnenin birden çok ebeveyn yuvası olabilir. JavaScript'in tarihi [JavaScript'in tarihçesi](../../javascript/01-introduction/history) sayfasında anlatılır.

## JavaScript'te `Object.create` ve prototip zinciri

JavaScript'te prototip mekanizmasının temeli [JavaScript'in özellikleri](../../javascript/01-introduction/features) sayfasının 4. bölümünde tanıtıldı. Burada aynı mekanizmayı kütüphane örneğiyle, biraz daha derinden ele alacağız.

Önce bütün kitapların ortak davranışını taşıyan bir `kitap` nesnesi yazıyoruz, sonra `sefiller`'i ondan türetiyoruz:

```js
const kitap = {
  okuyucu: null,
  oduncVer(kisi) {
    this.okuyucu = kisi
  },
  durum() {
    return this.okuyucu === null ? `${this.ad}: rafta` : `${this.ad}: ${this.okuyucu} okuyor`
  }
}

const sefiller = Object.create(kitap)
sefiller.ad = 'Sefiller'

console.log(sefiller.durum())
sefiller.oduncVer('Ayşe')
console.log(sefiller.durum())

console.log(Object.hasOwn(sefiller, 'okuyucu'))
console.log(kitap.okuyucu)
console.log(Object.getPrototypeOf(sefiller) === kitap)
```

```text
Sefiller: rafta
Sefiller: Ayşe okuyor
true
null
true
```

Satır satır izleyelim:

1. `kitap` sıradan bir nesnedir. Bir varsayılan değer (`okuyucu: null`) ve iki metot taşır. Sınıf tanımı yoktur.
2. `Object.create(kitap)`, içi boş yeni bir nesne oluşturur ve onun prototipini `kitap` yapar. Ona `ad` özelliğini ekleyip `sefiller` diyoruz.
3. İlk `sefiller.durum()` çağrısında JavaScript `durum`'u önce `sefiller`'in kendisinde arar, bulamaz, prototipe (`kitap`'a) bakar ve orada bulur. Metodun içinde `this`, noktanın solundaki `sefiller`'dir. `this.okuyucu` da aynı biçimde aranır: `sefiller`'de yoktur, `kitap`'taki `null` bulunur. Sonuç "rafta" olur.
4. `sefiller.oduncVer('Ayşe')` içindeki `this.okuyucu = kisi` bir **yazmadır**. Yazma zincirde aranmaz; değer doğrudan `sefiller`'in kendisine yazılır.
5. Son üç satır bunu doğrular: `okuyucu` artık `sefiller`'in **kendi** özelliğidir (`Object.hasOwn` → `true`), `kitap.okuyucu` ise hala `null`'dır. Yani `sefiller`'e kitap vermek, öbür bütün kitapları etkilemedi. `Object.getPrototypeOf(sefiller)` de prototipin gerçekten `kitap` olduğunu gösterir.

Bu, prototip tabanlı programlamanın en önemli kuralıdır: **Okuma zincir boyunca aranır, yazma nesnenin kendisine yapılır.** Nesnenin kendi özelliği, prototipteki aynı adlı özelliği gölgeler; MDN buna **özellik gölgeleme** (**property shadowing**) der.

::: tip Akılda tutun
Bir özelliği okurken JavaScript önce nesneye, sonra prototipine, sonra onun prototipine bakar. Bir özelliğe yazarken ise prototipe dokunmaz, değeri nesnenin kendisine koyar.
:::

### Zincirin sonu

Prototipin de bir prototipi olabilir. Bu bağlantılar dizisine **prototip zinciri** (**prototype chain**) denir. Zincir sonsuza gitmez:

```js
const kitap = { durum() { return 'rafta' } }
const sefiller = Object.create(kitap)

console.log(Object.getPrototypeOf(kitap) === Object.prototype)
console.log(Object.getPrototypeOf(Object.prototype))
console.log(sefiller.toString())
console.log(sefiller.sayfaSayisi)

const sade = Object.create(null)
console.log(typeof sade.toString)
```

```text
true
null
[object Object]
undefined
undefined
```

- `{ ... }` ile yazılan her nesnenin prototipi, JavaScript'in yerleşik `Object.prototype` nesnesidir. `Object.prototype`'ın prototipi ise `null`'dır; zincir orada biter.
- `sefiller.toString()` çalıştı, çünkü `toString` zincirin üçüncü halkasında, `Object.prototype`'ta bulundu.
- `sefiller.sayfaSayisi` zincirin hiçbir halkasında yoktur. Arama `null`'a ulaşınca durur ve sonuç `undefined` olur. Hata verilmez.
- `Object.create(null)` hiç prototipi olmayan bir nesne üretir. Böyle bir nesnede `toString` bile yoktur.

<OopPrototypeChainLookupDiagram />

::: warning Olmayan özellik hata vermez
C#'ta olmayan bir üyeye erişmek derleme hatasıdır. JavaScript'te ise zincirde bulunmayan bir özelliği okumak sessizce `undefined` verir. `sefiller.sayfSayisi` gibi bir yazım hatası, program çalışırken bile fark edilmeyebilir ve `undefined` değeri programın çok başka bir yerinde soruna yol açabilir. Bu riski azaltmak için JavaScript'e statik tip denetimi ekleyen TypeScript kullanılabilir; ayrıntılar [JavaScript ve TypeScript](../../javascript/01-introduction/javascript-and-typescript) sayfasında.
:::

## Çalışma anında değişen nesneler

Prototipler sıradan nesneler olduğu için, program çalışırken değiştirilebilirler. Bir prototipe eklenen metot, o prototipe bağlı **bütün** nesnelerde, daha önce oluşturulmuş olanlarda bile, anında görünür:

```js
const kitap = {
  durum() { return `${this.ad}: rafta` }
}

const sefiller = Object.create(kitap)
sefiller.ad = 'Sefiller'
const nutuk = Object.create(kitap)
nutuk.ad = 'Nutuk'

kitap.kunye = function () { return `«${this.ad}»` }
console.log(nutuk.kunye())

sefiller.durum = function () { return `${this.ad}: onarımda` }
console.log(sefiller.durum())
console.log(nutuk.durum())

delete sefiller.durum
console.log(sefiller.durum())
```

```text
«Nutuk»
Sefiller: onarımda
Nutuk: rafta
Sefiller: rafta
```

- `kitap.kunye = ...` satırı, `nutuk` oluşturulduktan **sonra** çalıştı. Yine de `nutuk.kunye()` çalıştı, çünkü `nutuk` metotlarını kopyalamamıştı; her çağrıda prototipine soruyor.
- `sefiller.durum = ...` yalnızca `sefiller`'e özel bir `durum` metodu ekledi. Bu metot prototiptekini gölgeler; `nutuk` ise hala prototipteki `durum`'u kullanır. Tek bir nesneye, sınıf yazmadan, kendine özgü davranış vermek bu kadar kolaydır.
- `delete sefiller.durum` nesnenin kendi metodunu siler. Gölge kalkınca prototipteki `durum` yeniden görünür.

::: warning Yerleşik prototipleri değiştirmeyin
Aynı mekanizma, `Array.prototype` ya da `Object.prototype` gibi yerleşik prototiplere de metot eklemenize izin verir; bu metot programdaki bütün dizilerde ya da bütün nesnelerde görünür. Kendi kodunuzda bunu yapmak, aynı adı kullanan başka bir kütüphaneyle ya da dile ileride eklenecek aynı adlı bir standart metotla çakışma riski taşır. Tek kabul gören istisna, eski ortamlarda eksik olan standart bir metodu standarda uygun biçimde ekleyen **dolgu kodudur** (**polyfill**); [JavaScript sürümleri](../../javascript/01-introduction/versions) sayfası bunu anlatır.
:::

### `__proto__` ve `Object.setPrototypeOf`

Bir nesnenin prototipi de program çalışırken değiştirilebilir:

```js
const basili = { bicim() { return 'basılı kitap' } }
const elektronik = { bicim() { return 'e-kitap' } }

const sefiller = Object.create(basili)
console.log(sefiller.__proto__ === basili)
console.log(Object.getPrototypeOf(sefiller) === basili)
console.log(sefiller.bicim())

Object.setPrototypeOf(sefiller, elektronik)
console.log(sefiller.bicim())
```

```text
true
true
basılı kitap
e-kitap
```

`Object.setPrototypeOf`, `sefiller`'in prototipini `basili`'den `elektronik`'e çevirdi; aynı `bicim()` çağrısı artık başka bir sonuç veriyor. Bu, Self'teki değiştirilebilir ebeveyn yuvalarının JavaScript'teki karşılığıdır.

Eski kodlarda prototipe `nesne.__proto__` ile erişildiğini görürsünüz. MDN, `Object.prototype.__proto__` erişimcisinin standart dışı ve kullanımdan kaldırılmış (**deprecated**) olduğunu belirtir; okumak için `Object.getPrototypeOf`, değiştirmek için `Object.setPrototypeOf` kullanın. Nesne değişmezi içinde yazılan `{ __proto__: basili }` biçimi ise farklıdır; MDN'ye göre o standarttır ve kullanımdan kaldırılmamıştır.

## Yapıcı fonksiyonlar ve `class` sözdizimi

Her nesneyi `Object.create` ile tek tek kurmak büyük programlarda zahmetlidir. JavaScript bunun için başından beri **yapıcı fonksiyonları** (**constructor function**) sunar. Bir fonksiyon `new` ile çağrıldığında, JavaScript yeni bir nesne oluşturur, onun prototipini fonksiyonun `prototype` özelliğindeki nesne yapar ve fonksiyonu bu yeni nesneyle (`this`) çalıştırır:

```js
function Kitap(ad) {
  this.ad = ad
}
Kitap.prototype.durum = function () {
  return `${this.ad}: rafta`
}

const nutuk = new Kitap('Nutuk')
console.log(nutuk.durum())
console.log(Object.getPrototypeOf(nutuk) === Kitap.prototype)
```

```text
Nutuk: rafta
true
```

`Kitap.prototype`, `kitap` nesnesinin yaptığı işi yapar: Ortak metotları taşıyan prototiptir. `new Kitap('Nutuk')`, prototipi `Kitap.prototype` olan bir nesne üretir.

ES2015 (Haziran 2015'te yayımlanan 6. baskı), Java ve C# kullananlara tanıdık gelecek bir `class` sözdizimi ekledi. Aynı kütüphane örneği bu sözdizimiyle şöyle yazılır:

```js
class Kitap {
  constructor(ad) {
    this.ad = ad
    this.okuyucu = null
  }
  oduncVer(kisi) {
    this.okuyucu = kisi
  }
  durum() {
    return this.okuyucu === null ? `${this.ad}: rafta` : `${this.ad}: ${this.okuyucu} okuyor`
  }
}

const sefiller = new Kitap('Sefiller')

console.log(typeof Kitap)
console.log(Object.getPrototypeOf(sefiller) === Kitap.prototype)
console.log(Object.hasOwn(sefiller, 'durum'))
console.log(Object.getOwnPropertyNames(Kitap.prototype))

Kitap.prototype.kunye = function () { return `«${this.ad}»` }
console.log(sefiller.kunye())
```

```text
function
true
false
[ 'constructor', 'oduncVer', 'durum' ]
«Sefiller»
```

Görünüş sınıf tabanlı dillere benziyor, ama dile sorduğumuzda prototipleri görüyoruz:

- `typeof Kitap` sonucu `'function'`'dır. MDN'nin ifadesiyle sınıflar aslında "özel fonksiyonlardır".
- `sefiller`'in prototipi `Kitap.prototype`'tır; `durum` metodu `sefiller`'in kendisinde değil (`false`), `Kitap.prototype`'ta durur.
- `Kitap.prototype`'a sonradan eklenen `kunye`, daha önce oluşturulmuş `sefiller`'de hemen çalıştı. C#'ta bir sınıfa çalışma anında metot eklemek mümkün değildir.

MDN bu ilişkiyi açıkça yazar: JavaScript'te sınıflar prototipler üzerine kuruludur, ama sınıflara özgü bazı yazım ve anlam kuralları da vardır. Kalıtım rehberi de sınıfların yeni bir kalıtım modeli getirmediğini, yapıcı fonksiyonlar üzerine bir **sözdizimsel kolaylık** (**syntactic sugar**) olduğunu söyler. "Sınıflara özgü kurallar" için bir örnek: Bir `class` bildirimi, `let` ve `const` gibi, tanımlandığı satırdan önce kullanılamaz.

::: tip Akılda tutun
JavaScript'teki `class`, prototip mekanizmasının üzerine kurulmuş daha okunur bir yazımdır. Metotlar yine prototipte durur ve prototip yine çalışma anında değiştirilebilir.
:::

## C# sınıflarıyla karşılaştırma

C#'ta bir sınıfın üyeleri derleme anında sabittir. Bir nesneye sonradan yeni bir üye eklemeyi denemek, program çalışmadan derleme hatası verir:

```csharp
var kitap = new Kitap("Sefiller");
kitap.Uzat = (int gun) => gun;

class Kitap
{
    public string Ad { get; }
    public Kitap(string ad) => Ad = ad;
}
```

```text
error CS1061: 'Kitap' does not contain a definition for 'Uzat' and no accessible extension method 'Uzat' ...

The build failed. Fix the build errors and run again.
```

Hata mesajındaki **genişletme metodu** (**extension method**) ilginç bir ipucu verir. C# 3.0 (2007) ile gelen genişletme metotları, bir sınıfa dışarıdan metot eklenmiş gibi görünen bir yazım sağlar:

```csharp
var kitap = new Kitap("Sefiller", "Victor Hugo");
Console.WriteLine(kitap.Kunye());
Console.WriteLine(typeof(Kitap).GetMethod("Kunye") is null);

class Kitap
{
    public string Ad { get; }
    public string Yazar { get; }

    public Kitap(string ad, string yazar)
    {
        Ad = ad;
        Yazar = yazar;
    }
}

static class KitapUzantilari
{
    public static string Kunye(this Kitap kitap) => $"{kitap.Ad}, {kitap.Yazar}";
}
```

```text
Sefiller, Victor Hugo
True
```

`kitap.Kunye()` çalıştı, ama ikinci satır `Kitap` sınıfında `Kunye` adında bir metot **olmadığını** gösteriyor (`GetMethod` `null` döndü, yani `True`). Genişletme metodu, `this Kitap kitap` parametresi alan sıradan bir statik metottur. Derleyici `kitap.Kunye()` yazımını derleme sırasında `KitapUzantilari.Kunye(kitap)` çağrısına çevirir. Sınıf değişmez, nesne değişmez; yalnızca yazım kolaylaşır. C# 14 (2025) bu fikri genişleten **genişletme üyelerini** (**extension members**) ekledi; onlar da sınıfı değiştirmez, derleme anında çözülür.

JavaScript'teki `Kitap.prototype.kunye = ...` ise gerçekten çalışma anında, gerçekten prototip nesnesini değiştirir. İki dil arasındaki farkı şöyle toplayabiliriz:

| Soru | Sınıf tabanlı (C#) | Prototip tabanlı (JavaScript) |
| --- | --- | --- |
| Nesneler nereden gelir? | Bir sınıftan, `new` ile | Başka bir nesneden (`Object.create`) ya da yapıcı fonksiyondan |
| Kaç tür varlık var? | İki: sınıflar ve örnekler | Bir: nesneler |
| Ortak davranış nerede durur? | Sınıfta | Prototip nesnesinde |
| Nesneye çalışma anında yeni üye eklenebilir mi? | Hayır (CS1061) | Evet, bir atamayla |
| Kalıtım ilişkisi değişebilir mi? | Hayır, sınıf tanımında sabittir | Evet, `Object.setPrototypeOf` ile |
| Olmayan üyeye erişim | Derleme hatası | Çalışma anında `undefined` |
| Tek bir nesneye özel davranış | Yeni bir sınıf ya da alt sınıf gerekir | Nesneye doğrudan metot atanır |

## Güçlü ve zayıf yanlar

Prototip tabanlı yaklaşımın güçlü yanları sadelik ve esnekliktir. Öğrenilecek tek kavram nesnedir. Tek seferlik nesneler için kalıp yazmanız gerekmez. Var olan nesnelerin davranışını program çalışırken genişletebilir ya da değiştirebilirsiniz; bu, eklentiler ve dolgu kodları için çok kullanışlıdır.

Zayıf yanları aynı esneklikten gelir. Bir nesnenin hangi özelliklere sahip olduğu koda bakarak her zaman bilinemez; bir prototipe programın herhangi bir yerinde metot eklenmiş olabilir. Olmayan bir özelliği okumak hata vermediği için yazım hataları geç fark edilir. Paylaşılan bir prototipi değiştirmek, ona bağlı bütün nesneleri etkiler; bu, [OOP'nin dezavantajları](./disadvantages) sayfasındaki paylaşılan durum sorununun bir başka biçimidir.

Bu yüzden büyük JavaScript projeleri çoğunlukla `class` sözdizimini ve TypeScript'in statik tiplerini kullanarak sınıf tabanlı dillerin öngörülebilirliğine yaklaşır. Prototip mekanizması ise perde arkasında çalışmaya devam eder.

::: tip Akılda tutun
Prototip tabanlı yaklaşım esnekliği, sınıf tabanlı yaklaşım güvenliği öne koyar. JavaScript'te `class` yazarken bile, arkada nesnelerin birbirine devrettiği bir prototip zinciri olduğunu unutmayın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Prototip tabanlı programlama | Prototype-based programming | Nesneleri sınıflardan değil, başka nesnelerden türeten yaklaşım. |
| Prototip | Prototype | Bir nesnenin, kendisinde olmayan özellikleri sorduğu nesne. |
| Kopyalama | Cloning | Var olan bir nesnenin kopyasını alıp değiştirerek yeni nesne oluşturmak. |
| Devretme | Delegation | Nesnenin, bilmediği bir isteği prototipine iletmesi. |
| Yuva | Slot | Self'te bir nesnenin ad-değer çiftlerinden her biri. |
| Ebeveyn yuvası | Parent slot | Self'te aramanın devredildiği nesneyi gösteren yuva. |
| Prototip zinciri | Prototype chain | Bir nesneden başlayıp `null`'a kadar uzanan prototip bağlantıları. |
| Özellik gölgeleme | Property shadowing | Nesnenin kendi özelliğinin, prototipteki aynı adlı özelliği örtmesi. |
| Yapıcı fonksiyon | Constructor function | `new` ile çağrılıp yeni nesneler üreten JavaScript fonksiyonu. |
| Sözdizimsel kolaylık | Syntactic sugar | Yeni bir yetenek getirmeyen, var olanı daha okunur yazmayı sağlayan sözdizimi. |
| Dolgu kodu | Polyfill | Eksik bir standart özelliği eski ortamlara JavaScript ile ekleyen kod. |
| Genişletme metodu | Extension method | C#'ta bir türe dışarıdan eklenmiş gibi çağrılan, derleme anında çözülen statik metot. |

## Özet

::: tip Özet
- Prototip tabanlı programlamada sınıf yoktur; nesneler başka nesnelerden türer ve kendilerinde olmayanı prototiplerine sorar.
- Fikir, 1986'da Xerox PARC'ta David Ungar ve Randall B. Smith'in tasarladığı Self dilinde doğdu ve 1987'de OOPSLA'da "Self: The Power of Simplicity" makalesiyle tanıtıldı. Self'te nesneler yuvalardan oluşur ve ebeveyn yuvaları devretmeyi sağlar.
- JavaScript, Brendan Eich'in deyişiyle Self'e benzeyen ama tekil prototipleri benimsedi.
- `Object.create(p)`, prototipi `p` olan yeni bir nesne üretir. Okuma zincir boyunca aranır ve `null`'da biter; yazma nesnenin kendisine yapılır ve prototipi gölgeler.
- Prototipler ve nesneler çalışma anında değiştirilebilir; bir prototipe eklenen metot ona bağlı bütün nesnelerde görünür. Yerleşik prototipleri değiştirmekten kaçının; `__proto__` erişimcisi yerine `Object.getPrototypeOf` ve `Object.setPrototypeOf` kullanın.
- ES2015 ile gelen `class`, yapıcı fonksiyonlar ve prototipler üzerine bir sözdizimsel kolaylıktır; metotlar yine prototipte durur.
- C#'ta sınıflar derleme anında sabittir. Genişletme metotları (C# 3.0) ve genişletme üyeleri (C# 14) bile sınıfı değiştirmez, derleme anında çözülür.
:::

## Kaynaklar

- [MDN: Inheritance and the prototype chain](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain)
- [MDN: Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes)
- [MDN: class](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class)
- [Ecma International: ECMAScript 2015 Language Specification (6. baskı)](https://262.ecma-international.org/6.0/)
- [Self dilinin resmi sitesi](https://selflanguage.org/)
- [Self bibliyografyası: Ungar ve Smith (1987), Self: The Power of Simplicity](https://bibliography.selflanguage.org/self-power.html)
- [Self Handbook: Language Reference](https://handbook.selflanguage.org/2024.1/langref.html)
- [Wikipedia: Self (programming language)](https://en.wikipedia.org/wiki/Self_(programming_language))
- [Brendan Eich (2008): Popularity](https://brendaneich.com/2008/04/popularity/)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
