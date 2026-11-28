---
title: Sınıf ifadesi (Class Expression)
description: "JavaScript'te sınıfı bir ifade olarak yazmak; adsız ve adlı sınıf ifadeleri, sınıfları değer gibi saklamak, parametre olarak vermek ve fonksiyondan döndürmek, karışımlar (mixins), C#'ta sınıf ifadesinin neden olmadığı ve en yakın araçlar: Type nesneleri, Activator.CreateInstance, lambdalar ve new() kısıtı."
---

# Sınıf ifadesi (Class Expression)

[Sınıf bildirimi](./class-declaration) sayfasında `class Kitap { ... }` yazımı, programa yeni bir ad ekleyen bir bildirimdi. JavaScript'te `class` sözcüğü bir ifade olarak da yazılabilir: Bir değer üretir, o değer bir değişkene atanır, bir fonksiyona verilir ya da bir fonksiyondan döner. Bu yazıma sınıf ifadesi (**class expression**) denir.

Bu sayfa sınıf ifadesini, sınıfları değer gibi kullanmanın açtığı kapıları ve bunların en bilineni olan karışımları (**mixins**) ele alır. Sonra aynı soruyu C# için sorar: C#'ta neden sınıf ifadesi yoktur ve aynı ihtiyaç hangi araçlarla karşılanır? JavaScript örnekleri Node.js 24 ile çalıştırıldı.

::: info Bu konuda
- Deyim ile ifade farkı ve sınıf ifadesinin yazımı
- Adsız ve adlı sınıf ifadeleri; adın yalnızca sınıfın içinde görünmesi
- Sınıfları değer gibi kullanmak: saklamak, parametre olarak vermek, fonksiyondan döndürmek
- Karışımlar: bir taban sınıf alıp yeni bir sınıf döndüren fonksiyonlar
- C#'ta neden sınıf ifadesi yok
- C#'taki en yakın araçlar: `Type` nesneleri, `Activator.CreateInstance`, lambdalar ve `new()` kısıtı
:::

## Deyim ve ifade

Bir programdaki satırlar kabaca iki türlüdür. Deyim (**statement**) bir iş yapar: bir değişken tanımlar, bir döngü kurar, bir fonksiyonu bildirir. İfade (**expression**) ise bir değer üretir: `2 + 3`, `ad.length`, `topla(1, 2)`. İfadeler, bir değerin beklendiği her yere yazılabilir: atamanın sağına, bir fonksiyonun argümanına, `return`'ün arkasına.

JavaScript'te `function` sözcüğünün iki biçimi vardır. `function topla(a, b) { ... }` bir fonksiyon bildirimidir; `const topla = function (a, b) { ... }` ise bir fonksiyon ifadesidir. ES2015 ile gelen `class` da aynı ikiliğe sahiptir:

```javascript
const Kitap = class {
  constructor(ad) {
    this.ad = ad
  }
}

const Dergi = class Yayin {
  constructor(ad) {
    this.ad = ad
  }
  kopya() {
    return new Yayin(this.ad)
  }
}

console.log(typeof Kitap, Kitap.name)
console.log(typeof Dergi, Dergi.name)
console.log(JSON.stringify((class {}).name))
console.log(new Dergi('Bilim ve Teknik').kopya().ad)
console.log(typeof Yayin)
new Yayin('Kafa')
```

```text
function Kitap
function Yayin
""
Bilim ve Teknik
undefined
ReferenceError: Yayin is not defined
```

Çıktıyı satır satır okuyalım:

1. `Kitap`'a atanan sınıfın kendi adı yok; buna adsız sınıf ifadesi (**anonymous class expression**) denir. JavaScript, değişkenin adını sınıfa ad olarak verdi: `Kitap.name` → `'Kitap'`. `typeof` sonucu, [Prototip tabanlı programlama](../01-introduction/prototype-based-programming#yapıcı-fonksiyonlar-ve-class-sozdizimi) sayfasında gördüğünüz gibi `'function'`'dır.
2. `Dergi`'ye atanan sınıfın kendi adı var: `Yayin`. Buna adlı sınıf ifadesi (**named class expression**) denir. Sınıfın `name` özelliği değişkenin adını değil, kendi adını taşır.
3. Hiçbir değişkene atanmayan `class {}` ifadesinin adı boş bir metindir. Ad çıkarılacak bir yer yoksa sınıf gerçekten adsız kalır.
4. `kopya()` metodu `new Yayin(...)` yazabildi: Adlı sınıf ifadesinin adı, sınıfın **gövdesinin içinde** görünür.
5. Gövdenin dışında ise `Yayin` diye bir ad yoktur. `typeof Yayin` sonucu `'undefined'`, `new Yayin(...)` ise `ReferenceError` oldu.

MDN bunu şöyle özetler: Sınıf ifadesinin adı, yalnızca sınıf ifadesinin kendi kapsamında görünür. Adlı sınıf ifadesi, sınıfın kendisine gövdenin içinden güvenle başvurmak istediğinizde işe yarar: Dışarıdaki `Dergi` değişkenine sonradan başka bir değer atansa bile `Yayin` hep aynı sınıfı gösterir. Ayrıca hata ayıklayıcıda ve hata yığınlarında görünen adı belirler; bunun önemini karışımlar bölümünde göreceksiniz.

`class` sözcüğü, satırın başında yazıldığında her zaman bildirimdir. MDN'ye göre `class` ancak deyim kabul etmeyen bir yerde, örneğin atamanın sağında ya da bir argümanın yerinde, ifade başlatır.

::: tip Akılda tutun
Sınıf ifadesi, sınıf bildiriminin değer üreten biçimidir. Adsız olabilir; adı varsa o ad yalnızca sınıfın içinden görünür.
:::

## Sınıflar değerdir

Bir sınıf ifadesi değer ürettiğine göre, JavaScript'te sınıflarla değerlerle yapılan her şey yapılabilir. Aşağıdaki program üç kullanımı bir arada gösteriyor:

```javascript
class Daire {
  constructor(r) { this.r = r }
  alan() { return Math.round(Math.PI * this.r ** 2) }
}

class Kare {
  constructor(a) { this.a = a }
  alan() { return this.a ** 2 }
}

// 1. Sınıfı bir nesnede saklamak
const sekiller = { daire: Daire, kare: Kare }

// 2. Sınıfı parametre olarak almak
function uret(Sinif, olcu) {
  return new Sinif(olcu)
}

for (const [ad, Sinif] of Object.entries(sekiller)) {
  console.log(ad, uret(Sinif, 3).alan())
}

// 3. Sınıfı fonksiyondan döndürmek
function birimliSinif(birim) {
  return class {
    constructor(deger) { this.deger = deger }
    toString() { return `${this.deger} ${birim}` }
  }
}

const Kilo = birimliSinif('kg')
const Metre = birimliSinif('m')
console.log(`${new Kilo(5)}`, `${new Metre(12)}`)
console.log(birimliSinif('kg') === birimliSinif('kg'))
console.log(new Kilo(5) instanceof birimliSinif('kg'))
```

```text
daire 28
kare 9
5 kg 12 m
false
false
```

1. **Saklamak.** `sekiller` nesnesi, sınıfları adlara göre tutan bir kayıt defteridir. Bir ayar dosyasından ya da kullanıcıdan gelen `'daire'` metnine göre doğru sınıfı seçmenin kısa bir yoludur.
2. **Parametre olarak vermek.** `uret` fonksiyonu hangi sınıftan nesne üreteceğini bilmez; onu parametre olarak alır. `new Sinif(olcu)` yazımı, sınıfın bir değişkende durduğu durumda da çalışır.
3. **Fonksiyondan döndürmek.** `birimliSinif`, her çağrıldığında yeni bir sınıf ifadesi çalıştırıp sonucu döndürür. Döndürülen sınıfın `toString` metodu, dıştaki fonksiyonun `birim` parametresini hatırlar. Bu hatırlama, fonksiyonların kapanım (**closure**) özelliğidir; sınıf ifadesi de bir fonksiyonun içinde yazıldığı için ondan yararlanır.

Son iki satır önemli bir sonucu gösteriyor: `birimliSinif('kg')` iki kez çağrıldığında **iki ayrı sınıf** üretildi. Aynı kaynak kodundan çıkmış olsalar da `===` ile karşılaştırıldıklarında eşit değiller ve birinin nesnesi ötekinin `instanceof` denetiminden geçmiyor.

::: warning Fonksiyonun içinde üretilen sınıf her çağrıda yenidir
Bir sınıf ifadesi her çalıştığında yeni bir sınıf nesnesi oluşur. Bir fonksiyonun içinde sınıf üretiyorsanız ve o sınıfın nesnelerini `instanceof` ile tanımanız gerekiyorsa, sınıfı bir kez üretip bir değişkende saklayın (yukarıdaki `Kilo` gibi) ve hep o değişkeni kullanın. Her ihtiyaçta fonksiyonu yeniden çağırmak, birbirini tanımayan ikiz sınıflar doğurur.
:::

## Karışımlar (mixins)

JavaScript'te bir sınıfın yalnızca bir üst sınıfı (**superclass**) olabilir. Diyelim ki bir belge yönetim uygulamasında bazı sınıflara "zaman damgası basabilme", bazılarına "etiketlenebilme" yeteneği vermek istiyorsunuz; bazı sınıflar ikisine birden ihtiyaç duyuyor. Tek bir üst sınıf zinciriyle bütün birleşimleri kurmak zordur.

MDN'nin önerdiği çözüm, sınıfların değer olmasından yararlanır: Bir taban sınıfı parametre olarak alıp ondan türeyen yeni bir sınıf döndüren bir fonksiyon yazarsınız. Böyle bir fonksiyona karışım (**mixin**) denir. MDN aynı kalıba soyut alt sınıf (**abstract subclass**) da der.

```javascript
const Zamanli = (Taban) => class extends Taban {
  damgala() {
    this.zaman = '2026-12-04 10:30'
    return this
  }
}

const Etiketli = (Taban) => class extends Taban {
  etiketle(...etiketler) {
    this.etiketler = etiketler
    return this
  }
}

class Belge {
  constructor(baslik) { this.baslik = baslik }
}

class Rapor extends Zamanli(Etiketli(Belge)) {}

const rapor = new Rapor('Aylık satış').etiketle('satış', 'aralık').damgala()
console.log(rapor)
console.log(rapor instanceof Belge)

let p = Object.getPrototypeOf(rapor)
const zincir = []
while (p !== Object.prototype) {
  zincir.push(p.constructor.name || '(adsız)')
  p = Object.getPrototypeOf(p)
}
console.log(zincir.join(' -> '))
```

```text
Rapor {
  baslik: 'Aylık satış',
  etiketler: [ 'satış', 'aralık' ],
  zaman: '2026-12-04 10:30'
}
true
Rapor -> (adsız) -> (adsız) -> Belge
```

Örnekteki zaman damgasını, çıktı her çalıştırmada aynı olsun diye sabit yazdık. Kodun önemli satırı şudur:

```javascript
class Rapor extends Zamanli(Etiketli(Belge)) {}
```

`extends`'in sağında bir sınıf adı değil, bir fonksiyon çağrısı var. MDN'ye göre `extends`'in sağ tarafı bir tanımlayıcı olmak zorunda değildir; bir yapıcı fonksiyona (sınıf dahil) ya da `null`'a değerlendirilen her ifade yazılabilir. İçeriden dışarıya doğru:

1. `Etiketli(Belge)`, `Belge`'den türeyen ve `etiketle` metodunu ekleyen yeni bir sınıf döndürür.
2. `Zamanli(...)`, bu yeni sınıftan türeyen ve `damgala` metodunu ekleyen bir sınıf daha döndürür.
3. `Rapor`, en dıştaki sınıftan türer.

Programın son kısmı `rapor`'un prototip zincirini yürüyerek her halkanın sınıf adını yazdırdı. `Rapor` ile `Belge` arasında iki halka var, ama adları boş: Karışımların içindeki `class extends Taban { ... }` ifadeleri adsız ve doğrudan `return` edildikleri için bir değişkenden ad da alamadılar. Hata ayıklarken "bu metot hangi katmandan geliyor?" sorusunun cevabını bulmak bu yüzden zorlaşır. Çözüm, adlı sınıf ifadeleri kullanmaktır:

```javascript
// Yalnızca bu iki satır değişti:
const Zamanli = (Taban) => class ZamanliKarisim extends Taban {
const Etiketli = (Taban) => class EtiketliKarisim extends Taban {
```

```text
Rapor -> ZamanliKarisim -> EtiketliKarisim -> Belge
```

<OopClassExpressionMixinChainDiagram />

Karışımlar sırayla üst üste konduğu için **sıra önemlidir**. İki karışım aynı adlı bir metodu tanımlarsa, dıştaki karışım içtekini ezer; içtekine `super` ile ulaşabilir. Aynı `Belge` sınıfına `ozet()` metodunu eklemek isteyen iki karışımı iki farklı sırayla uygulayalım:

```javascript
const Zamanli = (Taban) => class ZamanliKarisim extends Taban {
  ozet() { return `zaman damgalı ${super.ozet()}` }
}

const Etiketli = (Taban) => class EtiketliKarisim extends Taban {
  ozet() { return `etiketli ${super.ozet()}` }
}

class Belge {
  ozet() { return 'belge' }
}

class Rapor extends Zamanli(Etiketli(Belge)) {}
class Not extends Etiketli(Zamanli(Belge)) {}

console.log(new Rapor().ozet())
console.log(new Not().ozet())
```

```text
zaman damgalı etiketli belge
etiketli zaman damgalı belge
```

::: warning Karışımlar da kalıtımdır
Karışım, birden çok kalıtımın etkisini tek üst sınıflı bir dilde taklit eder, ama sonuçta yine bir kalıtım zinciri kurar. Katmanlar birbirinin metotlarını sessizce ezebilir ve zincir uzadıkça bir metodun nereden geldiğini izlemek zorlaşır. MDN'nin `extends` sayfası da kalıtımın çok güçlü bir bağımlılık ilişkisi olduğunu, çok iyi bir neden yoksa bileşimin (**composition**) tercih edilmesi gerektiğini hatırlatır. Bileşim [Nesne bileşimi](../02-core-concepts/object-composition) sayfasında anlatıldı; karışımlar Kalıtım bölümünde ayrıntılı ele alınacak.
:::

## C#'ta neden sınıf ifadesi yok?

Aynı fikri C#'ta denemek iki farklı hata verir. Önce bir sınıf ifadesini bir değişkene atamayı deneyelim:

```csharp
var Kitap = class { };
```

```text
error CS1525: Invalid expression term 'class'
error CS1002: ; expected
error CS1001: Identifier expected
```

Derleyici, atamanın sağında bir ifade bekliyordu ve `class` sözcüğünü bir ifadenin başlangıcı olarak tanımadı (CS1525). Arkadan gelen iki hata, ayrıştırıcının şaşırıp kalan parçaları anlamlandıramamasından doğar. Şimdi var olan bir sınıfın adını bir değer gibi kullanmayı deneyelim:

```csharp
var tur = Kitap;
Console.WriteLine(tur);

class Kitap { }
```

```text
error CS0119: 'Kitap' is a type, which is not valid in the given context
```

Bu mesaj, farkın özünü tek cümleyle söylüyor: C#'ta `Kitap` bir **türdür**, bir değer değildir. Bir tür adı ancak tür yazılması gereken yerlerde geçebilir: değişken ve parametre türünde, `new Kitap()` ifadesinde, `typeof(Kitap)` gibi özel yazımlarda.

Bunun nedeni C#'ın sınıflara bakışıdır. [Sınıf tabanlı programlama](../01-introduction/class-based-programming) sayfasında gördüğünüz gibi C#'ta bir sınıfın üyeleri ve taban sınıfı derleme anında sabitlenir. Derleyici her sınıfı, kodla birlikte derlemenin tür bilgisine (**metadata**) yazar; program çalışırken .NET bu bilgiyi okuyarak türleri yükler. Sıradan C# kodunda program çalışırken yeni bir sınıf üreten bir ifade yoktur. Derleyici, programda kullanılabilecek bütün sınıfları daha program çalışmadan bilir; bu da ona her `new`, her üye erişimi ve her atama için tür denetimi yapma imkanı verir.

<OopClassExpressionValueDiagram />

## C#'taki en yakın araçlar

C#'ta sınıfın kendisi bir değer olmasa da, JavaScript'te sınıfları değer olarak kullanarak çözülen ihtiyaçların her biri için bir araç vardır.

### `Type` nesneleri: sınıfın tarifi

`typeof` operatörü, bir türün çalışma anındaki tarifini, yani bir `System.Type` nesnesini verir. Bu nesne bir değerdir: Bir değişkende, bir sözlükte ya da bir parametrede tutulabilir. `Activator.CreateInstance` ise bir `Type` nesnesinden, verilen argümanlara en iyi uyan yapıcıyı çağırarak yeni bir nesne üretir. JavaScript'teki `sekiller` kayıt defterinin bu araçlarla yazılmış hali:

```csharp
Type tur = typeof(Daire);
Console.WriteLine(tur.Name);
Console.WriteLine(tur.GetType().Name);

var sekiller = new Dictionary<string, Type>
{
    ["daire"] = typeof(Daire),
    ["kare"] = typeof(Kare),
};

foreach (var (ad, sekilTuru) in sekiller)
{
    var sekil = (Sekil)Activator.CreateInstance(sekilTuru, 3.0)!;
    Console.WriteLine($"{ad} {sekil.Alan():F0}");
}

abstract class Sekil
{
    public abstract double Alan();
}

class Daire(double r) : Sekil
{
    public override double Alan() => Math.PI * r * r;
}

class Kare(double a) : Sekil
{
    public override double Alan() => a * a;
}
```

```text
warning IL2067: 'type' argument does not satisfy 'DynamicallyAccessedMemberTypes.PublicConstructors' in call to 'System.Activator.CreateInstance(Type, params Object[])'. The parameter 'value' of method 'System.Collections.Generic.KeyValuePair<TKey, TValue>.Deconstruct(out TKey, out TValue)' does not have matching annotations. The source value must declare at least the same requirements as those declared on the target location it is assigned to.
Daire
RuntimeType
daire 28
kare 9
```

Program çalıştı, ama dikkat edilmesi gereken üç şey var:

- **`Type` sınıfın kendisi değildir.** `tur.GetType().Name` sonucu `RuntimeType` oldu: Elimizdeki değer `Daire` sınıfı değil, .NET'in `Daire`'yi tarif etmek için oluşturduğu bir nesne. Onunla sınıfı değiştiremez, ona üye ekleyemezsiniz.
- **Tür denetimi kayboldu.** `Activator.CreateInstance` bir `object` döndürür; onu `(Sekil)` ile dönüştürmek zorunda kaldık. Yapıcıya hangi argümanların gittiğini de derleyici denetleyemez.
- **Derleyici uyardı.** Microsoft'un belgesine göre `dotnet run dosya.cs` ile çalıştırılan dosya tabanlı uygulamalarda yerel AOT (**native AOT**) yayımlama varsayılan olarak açıktır. Bu ayar, derleme sırasında da çözümleyicileri çalıştırır ve yerel AOT, kullanılmayan kodun programdan kırpılmasını (**trimming**) gerektirir. IL2067 uyarısı, kırpma çözümleyicisinin sözlükteki `Type` değerlerine hangi yapıcıların gerekeceğini göremediğini, yani bu yapıcıların yayımlanan programdan silinebileceğini söyler.

İkinci maddenin sonucunu görmek için yapıcısı parametre isteyen bir sınıfı argümansız üretmeyi deneyelim:

```csharp
object sekil = Activator.CreateInstance(typeof(Daire))!;
Console.WriteLine(sekil);

class Daire(double r)
{
    public double Alan() => Math.PI * r * r;
}
```

```text
Unhandled exception. System.MissingMethodException: Cannot dynamically create an instance of type 'Daire'. Reason: No parameterless constructor defined.
```

`new Daire()` yazsaydınız derleyici bu hatayı program çalışmadan yakalardı. `Activator.CreateInstance` ile hata, program çalışırken bir istisna olarak ortaya çıktı.

### Lambdalar: üretme tarifini saklamak

Çoğu zaman sınıfın kendisine değil, "bu türden bir nesne nasıl üretilir?" bilgisine ihtiyaç vardır. C#'ta bu bilgi bir lambda ifadesiyle, yani değer olarak taşınabilen küçük bir fonksiyonla saklanır. Aynı kayıt defteri, `Type` yerine `Func<double, Sekil>` tutarak:

```csharp
var sekiller = new Dictionary<string, Func<double, Sekil>>
{
    ["daire"] = r => new Daire(r),
    ["kare"] = a => new Kare(a),
};

foreach (var (ad, uret) in sekiller)
{
    Sekil sekil = uret(3);
    Console.WriteLine($"{ad} {sekil.Alan():F0}");
}

// Sekil, Daire ve Kare önceki örnekteki gibi
```

```text
daire 28
kare 9
```

Çıktı aynı, ama artık uyarı yok, dönüşüm yok, `Activator` yok. `new Daire(r)` sıradan bir `new` ifadesi olduğu için derleyici yapıcının parametresini denetler; `Func<double, Sekil>` türü de sözlüğe yalnızca bir `double` alıp `Sekil` döndüren fonksiyonların konabileceğini garanti eder. JavaScript'teki `{ daire: Daire, kare: Kare }` kalıbının C#'taki doğal karşılığı budur.

### Genel türler: sınıfı tür argümanı olarak vermek

JavaScript'teki `uret(Sinif, olcu)` fonksiyonu, sınıfı bir parametre olarak alıyordu. C#'ta bir metoda bir türü, değer olarak değil, tür argümanı (**type argument**) olarak verirsiniz. `new()` kısıtı, verilen türün parametresiz bir yapıcısı olmasını şart koşar:

```csharp
Sekil ucgen = Uret<Ucgen>();
Sekil kare = Uret<Kare>();
Console.WriteLine($"{ucgen.Ad}, {kare.Ad}");

static T Uret<T>() where T : Sekil, new() => new T();

abstract class Sekil
{
    public abstract string Ad { get; }
}

class Ucgen : Sekil
{
    public override string Ad => "üçgen";
}

class Kare : Sekil
{
    public override string Ad => "kare";
}
```

```text
üçgen, kare
```

Burada da derleyici her şeyi program çalışmadan denetler. Yapıcısı parametre isteyen bir `Daire` sınıfıyla `Uret<Daire>()` yazarsanız:

```text
error CS0310: 'Daire' must be a non-abstract type with a public parameterless constructor in order to use it as parameter 'T' in the generic type or method 'Uret<T>()'
```

Bu, önceki örnekteki `MissingMethodException`'ın derleme anındaki karşılığıdır: Aynı yanlış, bu kez program hiç çalışmadan yakalandı. Tür parametreleri ve kısıtlar [Genel sınıf](./generic-class) sayfasında anlatılıyor.

### Karışımlar ve anonim türler

C#'ta bir sınıfın tek bir taban sınıfı olabilir ve çalışma anında taban sınıfı seçilen bir sınıf üretilemez; bu yüzden JavaScript'teki gibi karışım da yoktur. Birden çok sınıfa ortak bir yetenek kazandırmak için C# arayüzleri, C# 8.0 (2019) ile gelen varsayılan arayüz üyelerini ve bileşimi kullanır. Bu araçların karşılaştırması Kalıtım ve Soyutlama bölümlerinde yapılacak.

C#'ta adı yazılmayan bir sınıfa en çok benzeyen şey anonim türdür (**anonymous type**): `new { Ad = "Nutuk", Yil = 1927 }` yazdığınızda derleyici sizin yerinize bir sınıf üretir. Ama bu bir sınıf ifadesi değildir: Sınıf yine derleme anında üretilir ve adı olmadığı için bir metodun parametre ya da dönüş türü olarak yazılamaz. Ayrıntılar [Anonim sınıf](./anonymous-class) sayfasında.

| İhtiyaç | JavaScript | C# |
| --- | --- | --- |
| Sınıfı bir değişkende tutmak | `const K = class { }` | Sınıf tutulmaz; tarifi tutulur: `Type t = typeof(K)` |
| Ada göre nesne üretmek | `new sekiller[ad](3)` | `Dictionary<string, Func<double, Sekil>>` |
| Sınıfı bir fonksiyona vermek | `uret(Daire, 3)` | Tür argümanı: `Uret<Ucgen>()` |
| Sınıfı fonksiyondan döndürmek | `return class { ... }` | Yok; sınıflar derleme anında yazılır |
| Karışım | `Taban => class extends Taban { }` | Yok; arayüzler ve bileşim |

::: tip Akılda tutun
JavaScript'te sınıf bir değerdir; C#'ta sınıf bir türdür. C#'ta "sınıfı bir değer gibi taşımak" istediğinizde çoğu zaman aslında ya bir üretme tarifine (lambda) ya da bir tür argümanına (genel tür) ihtiyacınız vardır. `Type` ve `Activator` son çaredir, çünkü derleyicinin denetimini kaybettirir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| deyim | statement | Bir iş yapan program parçası: bildirim, döngü, koşul. |
| ifade | expression | Bir değer üreten program parçası. |
| sınıf ifadesi | class expression | JavaScript'te değer olarak bir sınıf üreten `class { ... }` yazımı. |
| adsız sınıf ifadesi | anonymous class expression | Kendi adı yazılmamış sınıf ifadesi. |
| adlı sınıf ifadesi | named class expression | Kendi adı olan, adı yalnızca gövdesinden görünen sınıf ifadesi. |
| kapanım | closure | Bir fonksiyonun, tanımlandığı yerdeki değişkenleri hatırlaması. |
| karışım | mixin | Bir taban sınıf alıp ondan türeyen yeni bir sınıf döndüren fonksiyon. |
| üst sınıf | superclass | Bir sınıfın `extends` ile türediği sınıf. |
| tür bilgisi | metadata | Derlemenin içinde, türleri ve üyelerini tarif eden bilgi. |
| `Type` nesnesi | Type object | Bir türün çalışma anındaki tarifi; `typeof` ile elde edilir. |
| kırpma | trimming | Yayımlarken kullanılmayan kodu programdan çıkarma. |
| lambda ifadesi | lambda expression | Değer olarak taşınabilen kısa, adsız fonksiyon. |
| tür argümanı | type argument | Genel bir türe ya da metoda verilen gerçek tür: `Uret<Ucgen>()` içindeki `Ucgen`. |
| anonim tür | anonymous type | Derleyicinin `new { ... }` yazımından ürettiği adsız sınıf. |

## Özet

::: tip Özet
- JavaScript'te `class` hem bildirim hem ifade olarak yazılabilir. Sınıf ifadesi bir değer üretir ve bir değişkene atanabilir.
- Adsız sınıf ifadesi adını atandığı değişkenden alır. Adlı sınıf ifadesinin adı yalnızca sınıfın gövdesinin içinden görünür; dışarıda `ReferenceError` verir.
- Sınıflar değer olduğu için nesnelerde saklanabilir, parametre olarak verilebilir ve fonksiyonlardan döndürülebilir. Bir fonksiyonun içinde üretilen sınıf her çağrıda yenidir; iki ikiz sınıf birbirini `instanceof` ile tanımaz.
- Karışım, bir taban sınıf alıp ondan türeyen yeni bir sınıf döndüren fonksiyondur. `extends`'in sağına her ifade yazılabildiği için çalışır. Karışımların sırası önemlidir; adlı sınıf ifadeleri hata ayıklamayı kolaylaştırır.
- C#'ta sınıf bir türdür, değer değildir (CS0119). Sınıflar derleme anında sabitlenir; çalışma anında yeni sınıf üreten bir ifade yoktur.
- C#'ta `typeof` bir `Type` nesnesi verir ve `Activator.CreateInstance` ondan nesne üretebilir, ama tür denetimi kaybolur; hatalar çalışma anına kalır.
- Aynı ihtiyaçların çoğu C#'ta lambdalarla (`Func<double, Sekil>`) ya da tür argümanlarıyla (`Uret<T>() where T : new()`) güvenli biçimde karşılanır.
:::

## Kaynaklar

- [MDN: class expression](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/class)
- [MDN: class](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class)
- [MDN: extends](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/extends)
- [Microsoft Learn: Type-testing operators and cast expressions (typeof)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/type-testing-and-cast)
- [Microsoft Learn: Activator.CreateInstance Method](https://learn.microsoft.com/en-us/dotnet/api/system.activator.createinstance)
- [Microsoft Learn: File-based apps](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps)
- [Microsoft Learn: Native AOT deployment overview](https://learn.microsoft.com/en-us/dotnet/core/deploying/native-aot/)
- [Microsoft Learn: IL2067](https://learn.microsoft.com/en-us/dotnet/core/deploying/trimming/trim-warnings/il2067)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
