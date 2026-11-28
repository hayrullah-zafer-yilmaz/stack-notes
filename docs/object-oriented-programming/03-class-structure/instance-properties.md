---
title: Örnek özellikleri (Instance Properties)
description: Her nesnede ayrı tutulan veriler; paylaşılan referans tuzağı, bir nesnenin bellekte taşıdıkları ve ölçülen boyutu, C#'ın derleme anında sabit nesne şekli, Python'un __dict__ ve __slots__'u, JavaScript'te çalışma anında eklenen özellikler, self ve this unutulunca ortaya çıkan hatalar, dynamic ve ExpandoObject.
---

# Örnek özellikleri (Instance Properties)

Bir sınıftan yüz nesne ürettiğinizde, her nesne kendi verisini taşır: Ayşe'nin hesabındaki bakiye, Mert'inkinden bağımsızdır. Bu nesneye özgü verilere örnek özellikleri (**instance properties**) denir. Bu sayfa bu verilerin nerede durduğunu, bir nesneye hangi verilerin ait olabileceğine kimin karar verdiğini ve bu kararın C#, Python ve JavaScript'te neden çok farklı zamanlarda verildiğini anlatıyor.

::: info Bu konuda
- Her nesne kendi verisini taşır
- Kendi kopyası, kendi nesnesi değildir: değer ve referans alanları
- Bir nesne bellekte neyi taşır? Bir ölçüm
- C#'ta nesnenin şekli derleme anında sabittir
- Python: her nesnede bir sözlük ve `__slots__`
- JavaScript: çalışma anında eklenen özellikler ve `Object.seal`
- `self` ve `this` unutulunca
- Bir karşılaştırma: `dynamic` ve `ExpandoObject`
:::

## Her nesne kendi verisini taşır

[Örnek](../02-core-concepts/instance#metot-kodu-tek-veri-her-ornekte-ayrı) konusunda temel kuralı gördünüz: Bir sınıfın metotları bellekte bir kez bulunur, her örnekte ayrı olan şey alanların değerleridir. C# dil belirtimi bunu şöyle ifade eder: Bir sınıfın her örneği, o sınıfın bütün örnek alanlarının ayrı bir takımını içerir.

"Örnek özelliği" burada geniş anlamda kullanılıyor: nesneye özgü her veri. C#'ta bu veri her zaman bir **örnek alanında** durur. `public int Puan { get; set; }` gibi bir otomatik özellik yazdığınızda da derleyici arka planda gizli bir alan üretir ve değer o alanda saklanır ([Sınıf özellikleri](./class-properties)). Python ve JavaScript'te ise nesnenin verisine doğrudan "özellik" ya da "nitelik" denir. Bütün nesnelerin paylaştığı, sınıfa ait veriler ise [Statik özellikler](./static-properties) sayfasının konusu.

## Kendi kopyası, kendi nesnesi değildir

"Her nesne kendi alanlarını taşır" cümlesinin bir inceliği var. Alanın türü bir değer türüyse (`int`, `decimal`, `bool`), değerin kendisi nesnenin içinde durur ve gerçekten her nesnede ayrıdır. Alanın türü bir referans türüyse, nesnenin taşıdığı şey başka bir nesnenin **referansıdır**, o nesnenin kendisi değil. Referans her nesnede ayrıdır, ama gösterdiği nesne paylaşılıyor olabilir.

[OOP'nin dezavantajları](../01-introduction/disadvantages#_4-paylasılan-degistirilebilir-durum) sayfasındaki ürün örneği tam olarak bunu gösteriyordu: Kalem ile defter yapıcıda aynı `List<string>` nesnesini aldı ve yalnızca kaleme eklenen "indirimde" etiketi defterde de göründü. İki nesnenin `Etiketler` özellikleri ayrıydı; ikisi de aynı listeyi gösteriyordu. [Referans](../02-core-concepts/reference#takma-adlar-aynı-nesneye-iki-referans) konusunda gördüğünüz takma ad (**alias**) durumu, bu kez iki nesnenin alanları arasında oluştu. Alanı `readonly` yapmak da bunu engellemez; `readonly` yalnızca alanın başka bir listeyi göstermesini engeller ([Alan](../02-core-concepts/field#readonly-degismezlik-demek-degildir)).

<OopInstancePropertiesSharedRefDiagram />

Aynı sayfadaki düzeltme, bu sayfanın konusu açısından da doğru kuraldır: Nesne, dışarıdan gelen değiştirilebilir bir koleksiyonu saklamadan önce kopyalamalıdır. C# 12 ile gelen koleksiyon ifadesindeki `[.. etiketler]` yazımı yeni bir liste oluşturur ve böylece her nesne kendi listesine sahip olur.

::: tip Akılda tutun
Değer türündeki bir alan her nesnede gerçekten ayrıdır. Referans türündeki bir alan ise her nesnede ayrı bir **referanstır**; gösterdiği nesne paylaşılıyor olabilir. Bir nesnenin verisinin gerçekten "kendine ait" olması için, dışarıdan gelen değiştirilebilir nesneleri kopyalayarak saklayın. Bu kalıp [Değişmez sınıf](./immutable-class) sayfasında yeniden karşınıza çıkacak.
:::

## Bir nesne bellekte neyi taşır?

Bir nesnenin bellekte yalnızca alanlarından oluştuğunu düşünmek kolaydır, ama .NET çalışma zamanı her nesneye kendi bilgilerini de ekler. Sergey Tepliakov'un Microsoft'un geliştirici blogundaki yazısına göre (2017) yönetilen bir nesne üç parçadan oluşur:

- **Nesne başlığı** (**object header**): Çalışma zamanının nesne hakkında tuttuğu yardımcı bilgiler. Yazı, buraya yazılabilecek bilgilere örnek olarak `lock` için gereken bilgileri ve ezilmemiş `GetHashCode` için üretilen değeri sayar.
- **Tür işaretçisi**: Nesnenin türünü anlatan yapıyı, yani metot tablosunu (**method table**) gösteren bir işaretçi. Bir nesnenin hangi sınıftan olduğunu, metotlarının nerede bulunduğunu çalışma zamanı buradan bilir.
- **Örnek verileri**: Sınıfın örnek alanları.

Yazı ilginç bir ayrıntıyı da anlatır: Bir referans nesnenin başını değil ortasını gösterir; başlık, referansın gösterdiği yerin hemen öncesinde, negatif bir uzaklıktadır.

<OopInstancePropertiesLayoutDiagram />

Bu parçaların ne kadar yer tuttuğunu bir ölçümle görelim. Aşağıdaki program her sınıftan 100.000 nesne üretiyor ve `GC.GetAllocatedBytesForCurrentThread()` ile o sırada ayrılan toplam belleği nesne sayısına bölüyor:

```csharp
Console.WriteLine($"Bos           : {Olc(() => new Bos())} bayt");
Console.WriteLine($"BirInt        : {Olc(() => new BirInt())} bayt");
Console.WriteLine($"IkiInt        : {Olc(() => new IkiInt())} bayt");
Console.WriteLine($"UcInt         : {Olc(() => new UcInt())} bayt");
Console.WriteLine($"UcDouble      : {Olc(() => new UcDouble())} bayt");
Console.WriteLine($"MetinVeInt    : {Olc(() => new MetinVeInt())} bayt");
Console.WriteLine($"MetotluIkiInt : {Olc(() => new MetotluIkiInt())} bayt");
Console.WriteLine($"StatikliIkiInt: {Olc(() => new StatikliIkiInt())} bayt");

static long Olc(Func<object> uret)
{
    const int adet = 100_000;
    var nesneler = new object[adet];
    long once = GC.GetAllocatedBytesForCurrentThread();
    for (int i = 0; i < adet; i++)
        nesneler[i] = uret();
    long sonra = GC.GetAllocatedBytesForCurrentThread();
    return (sonra - once) / adet;
}

class Bos { }
class BirInt { public int A { get; set; } }
class IkiInt { public int A { get; set; } public int B { get; set; } }
class UcInt { public int A { get; set; } public int B { get; set; } public int C { get; set; } }
class UcDouble { public double X { get; set; } public double Y { get; set; } public double Z { get; set; } }
class MetinVeInt { public string Ad { get; set; } = "Ayşe"; public int Yas { get; set; } }

class MetotluIkiInt
{
    public int A { get; set; }
    public int B { get; set; }
    public int Topla() => A + B;
    public int Carp() => A * B;
    public int Fark() => A - B;
}

class StatikliIkiInt
{
    public static int[] Tablo { get; } = new int[1000];
    public int A { get; set; }
    public int B { get; set; }
}
```

```text
Bos           : 24 bayt
BirInt        : 24 bayt
IkiInt        : 24 bayt
UcInt         : 32 bayt
UcDouble      : 40 bayt
MetinVeInt    : 32 bayt
MetotluIkiInt : 24 bayt
StatikliIkiInt: 24 bayt
```

Bu ölçüm .NET 11 ile, 64 bit bir Mac'te alındı ve iki çalıştırmada da aynı çıktı. Sonuçlardan şunlar okunabilir:

- **Hiç alanı olmayan bir nesne bile 24 bayt tuttu.** Bir ya da iki `int` eklemek bu sayıyı değiştirmedi; üçüncü `int` 32'ye çıkardı. Sayılar, 64 bit bir makinede her nesnenin alanlarından bağımsız olarak yaklaşık 16 baytlık bir ek yük taşıdığıyla, boyutların 8'in katlarına yuvarlandığıyla ve bir nesnenin 24 bayttan küçük olmadığıyla tutarlıdır.
- **Üç `double` 40 bayt tuttu**: 24 bayt veri ve ek yük.
- **`MetinVeInt` 32 bayt tuttu.** `Ad` alanında metnin kendisi değil, ona giden bir referans durur. "Ayşe" metni ayrı bir nesnedir.
- **Metotlar ve statik alanlar nesneyi büyütmedi.** `MetotluIkiInt` üç metot, `StatikliIkiInt` 1000 elemanlı statik bir dizi taşıdığı halde ikisi de `IkiInt` kadar yer tuttu. Metot kodu ve statik veri türe aittir.

Buradaki sayılar bir ölçümdür, .NET'in bir sözleşmesi değildir. Blog yazısı da başlığın negatif uzaklıkta durmasını, boyutu ileride değişebilecek bir uygulama ayrıntısı olmasına bağlar. Kodunuz bu sayılara dayanmamalıdır. Akılda tutulacak olan, her nesnenin alanlarının ötesinde sabit bir ek yük taşımasıdır. Bu ek yükün milyonlarca nesnede neye mal olduğunu, `class` ile `struct`'ı karşılaştıran ölçümle [OOP'nin dezavantajları](../01-introduction/disadvantages#her-nesne-ayrı-bir-bellek-ayırmasıdır) sayfasında görmüştünüz.

## C#'ta nesnenin şekli sabittir

Bir nesnenin hangi özelliklere sahip olduğuna, kısaca nesnenin **şekli** (**shape**) denir. C#'ta şekli sınıf tanımı belirler ve derleme anında kesinleşir. Program çalışırken bir nesneye sınıfında olmayan bir özellik eklenemez:

```csharp
var ayse = new Oyuncu("Ayşe");
ayse.Lakap = "Kaptan";

class Oyuncu(string ad)
{
    public string Ad { get; } = ad;
    public int Puan { get; set; }
}
```

```text
error CS1061: 'Oyuncu' does not contain a definition for 'Lakap' and no accessible extension method 'Lakap' accepting a first argument of type 'Oyuncu' could be found (are you missing a using directive or an assembly reference?)
```

Derleyici `Oyuncu` sınıfının üye listesine baktı, `Lakap` adında bir üye bulamadı ve programı derlemedi. Mesajın ikinci yarısındaki "genişletme metodu" ihtimali, [Örnek metotları](./instance-methods) sayfasında anlatılan bir özellikle ilgilidir. Burada önemli olan, hatanın program çalışmadan bulunmasıdır.

Aynı sabitlik, sınıfın içindeki yazım hatalarını da yakalar. Bir metotta alanın adını yanlış yazdığınızda:

```csharp
new Hesap(100).Yatir(50);

class Hesap(decimal bakiye)
{
    private decimal _bakiye = bakiye;

    public void Yatir(decimal tutar) => _bakiy += tutar;
}
```

```text
error CS0103: The name '_bakiy' does not exist in the current context
```

Bu iki hata küçük görünür, ama aşağıdaki iki dilde aynı yazım hataları programı durdurmaz.

## Python: her nesnede bir sözlük

Python bir nesnenin verisini, nesneye bağlı bir sözlükte tutar. Python'un veri modeli belgesi `object.__dict__`'i "nesnenin (yazılabilir) niteliklerini saklamak için kullanılan bir sözlük ya da başka bir eşleme nesnesi" olarak tanımlar. Bu sözlüğe doğrudan bakabilirsiniz:

```python
class Hesap:
    def __init__(self, sahip):
        self.sahip = sahip
        self.bakiye = 0


ayse = Hesap("Ayşe")
mert = Hesap("Mert")

print(ayse.__dict__)

ayse.etiket = "VIP müşteri"
print(ayse.__dict__)
print(mert.__dict__)

mert.bakiy = 500
print(mert.bakiye, mert.__dict__)
```

```text
{'sahip': 'Ayşe', 'bakiye': 0}
{'sahip': 'Ayşe', 'bakiye': 0, 'etiket': 'VIP müşteri'}
{'sahip': 'Mert', 'bakiye': 0}
0 {'sahip': 'Mert', 'bakiye': 0, 'bakiy': 500}
```

- `__init__` içindeki `self.sahip = sahip` ve `self.bakiye = 0` satırları, sözlüğe iki anahtar ekledi. Python'da sınıf gövdesinde alan bildirmek gerekmez; nesnenin şekli, `__init__`'te hangi atamaların yapıldığına göre oluşur.
- `ayse.etiket = ...` yalnızca Ayşe'nin sözlüğüne yeni bir anahtar ekledi. Mert'in sözlüğü değişmedi. Aynı sınıfın iki nesnesi artık farklı şekillere sahip.
- `mert.bakiy = 500` bir yazım hatasıydı. Python hata vermedi, `bakiy` adında yeni bir nitelik oluşturdu. `bakiye` 0'da kaldı. C#'ta derleme hatası olan şey, burada sessizce yanlış sonuç veren bir program oldu.

Python'un sınıfa bile çalışma anında metot eklemeye izin verdiğini [Sınıf tabanlı programlama](../01-introduction/class-based-programming#python-sınıf-tabanlı-ama-dinamik) sayfasında görmüştünüz.

### `__slots__` ile şekli sabitlemek

Python, bir sınıfın nesnelerinin şeklini sabitlemek için `__slots__`'u sunar. Sınıf gövdesinde nitelik adlarını listelediğinizde, Python'un belgesine göre nesneler için `__dict__` oluşturulmaz; listede olmayan bir ada değer atamak `AttributeError` fırlatır. Belge, bunun ayrıca kayda değer bir bellek tasarrufu sağlayabileceğini söyler.

```python
class Hesap:
    __slots__ = ("sahip", "bakiye")

    def __init__(self, sahip):
        self.sahip = sahip
        self.bakiye = 0


mert = Hesap("Mert")
print(hasattr(mert, "__dict__"))
mert.bakiy = 500
```

```text
False
AttributeError: 'Hesap' object has no attribute 'bakiy' and no __dict__ for setting new attributes. Did you mean '.bakiye' instead of '.bakiy'?
```

Nesnenin artık `__dict__`'i yok ve yazım hatası bir hataya dönüştü. Çıktıda yalnızca hatanın son satırını gösteriyoruz; mesajın ayrıntıları Python sürümüne göre değişir, bu çıktı Python 3.15 ile alındı. Hata yine de program **çalışırken**, o satıra gelindiğinde ortaya çıktı; C#'taki gibi derleme anında değil.

Belgenin bir uyarısı daha var: `__slots__` tanımlamayan bir alt sınıf, nesnelerine yeniden `__dict__` kazandırır. Şekli sabitlemek istiyorsanız alt sınıflarda da `__slots__` yazmalısınız.

## JavaScript: çalışma anında eklenen özellikler

JavaScript'te bir nesne, adları değerlere bağlayan bir özellik koleksiyonudur ve `class` ile üretilmiş olsa bile çalışma anında genişletilebilir:

```javascript
class Hesap {
  constructor(sahip) {
    this.sahip = sahip
    this.bakiye = 0
  }
}

const ayse = new Hesap('Ayşe')
ayse.etiket = 'VIP müşteri'
ayse.bakiy = 500

console.log(ayse)
console.log(Object.keys(new Hesap('Mert')))
delete ayse.etiket
console.log(Object.keys(ayse))
```

```text
Hesap { sahip: 'Ayşe', bakiye: 0, etiket: 'VIP müşteri', bakiy: 500 }
[ 'sahip', 'bakiye' ]
[ 'sahip', 'bakiye', 'bakiy' ]
```

Python'daki tablonun aynısı: `etiket` yalnızca Ayşe'nin nesnesine eklendi, `bakiy` yazım hatası sessizce yeni bir özellik oldu. JavaScript bir adım daha ileri gider: `delete` ile bir özellik nesneden **silinebilir**. Bir nesnenin şekli, ömrü boyunca hem büyüyüp hem küçülebilir.

Nesneyi yeni özelliklere kapatmak için `Object.seal` kullanılır. MDN'ye göre mühürlenmiş bir nesneye özellik eklenemez, var olan özellikler silinemez, ama var olan özelliklerin değerleri değiştirilebilir. Yapıcının sonunda çağrıldığında nesnenin şekli sınıfın belirlediği şekilde kalır:

```javascript
class Hesap {
  constructor(sahip) {
    this.sahip = sahip
    this.bakiye = 0
    Object.seal(this)
  }
}

const mert = new Hesap('Mert')
mert.bakiye = 100
console.log(mert.bakiye)
mert.bakiy = 500
```

```text
100
TypeError: Cannot add property bakiy, object is not extensible
```

Dosya `.mjs` uzantılı bir modüldür ve modüller her zaman katı modda (**strict mode**) çalışır. MDN'ye göre katı modun dışında aynı atama hata vermeden, sessizce başarısız olur. Nesneyi tamamen değiştirilemez yapan `Object.freeze` ise [Nesne dondurma](../04-object-structure/object-freezing) konusunda anlatılıyor.

### Şekil, motor için de önemlidir

Nesnelerin şekli yalnızca hataları değil, hızı da etkiler. V8 ekibinden Camillo Bruni'nin yazısına (2017) göre V8'de her JavaScript nesnesinin bir gizli sınıfı (**hidden class**) vardır ve bu gizli sınıf nesnenin şeklini tanımlar. Aynı özellikleri aynı sırayla taşıyan nesneler aynı gizli sınıfı paylaşır. Nesneye her yeni adlı özellik eklendiğinde yeni bir gizli sınıf oluşur. Bir nesneye çok sayıda özellik eklenip silindiğinde V8 onu, özellikleri kendi sözlüğünde tutan "yavaş özellikler" (**slow properties**) düzenine geçirebilir; yazıya göre bu düzende ekleme ve silme kolaydır ama erişim daha yavaştır.

Pratik sonuç C#'ın kuralına benzer: Bir nesnenin bütün özelliklerini yapıcıda ya da [sınıf alanı](./class-fields) olarak, her zaman aynı sırayla oluşturun ve nesneye sonradan özellik eklemeyin. Böylece motor da sizin gibi nesnenin şeklini önceden bilir.

<OopInstancePropertiesShapeDiagram />

## `self` ve `this` unutulunca

C#'ta bir örnek metodunun içinde bir alanın adını tek başına yazdığınızda derleyici onu çağrıyı alan nesnenin alanı olarak anlar; `this.` yazmak isteğe bağlıdır. Parametre adı alanın adıyla aynıysa ortaya çıkan `x = x` tuzağını [Örnek](../02-core-concepts/instance#this-olmadan-ortaya-cıkan-bir-tuzak) konusunda gördünüz. Python'daki `self.bakiye = bakiye` ve JavaScript'teki `this.bakiye = bakiye` satırları da aynı ayrımı yapar: Soldaki nesnenin niteliği, sağdaki parametredir.

Python ve JavaScript'te ise nesnenin verisine **yalnızca** `self` ya da `this` üzerinden ulaşılır. Bunu unuttuğunuzda iki dil farklı hatalar verir:

```python
class Hesap:
    def __init__(self, bakiye):
        self.bakiye = bakiye

    def yatir(self, tutar):
        bakiye += tutar


Hesap(100).yatir(50)
```

```text
UnboundLocalError: cannot access local variable 'bakiye' where it is not associated with a value
```

```javascript
class Hesap {
  constructor(bakiye) {
    this.bakiye = bakiye
  }

  yatir(tutar) {
    bakiye += tutar
  }
}

new Hesap(100).yatir(50)
```

```text
ReferenceError: bakiye is not defined
```

- **Python**, metodun içinde `bakiye`'ye atama yapıldığını gördüğü için onu metodun **yerel değişkeni** saydı. `+=` önce okumak zorunda olduğundan ve yerel değişkenin henüz bir değeri olmadığından `UnboundLocalError` fırlattı. Nesnenin `bakiye` niteliğine hiç bakmadı.
- **JavaScript**, `bakiye` adını metodun ve çevresinin değişkenleri arasında aradı. Nesnenin özellikleri bu aramanın parçası değildir; bulamayınca `ReferenceError` fırlattı.

İki hata da çalışma anında, o metot çağrıldığında ortaya çıktı. Doğru yazımlar `self.bakiye += tutar` ve `this.bakiye += tutar`'dır. `this` ve `self` sözcükleri, this, super ve self bölümünde ayrıntılı ele alınacak.

## Bir karşılaştırma: `dynamic` ve `ExpandoObject`

C# 4.0 (2010) ile gelen `dynamic` türü, derleyicinin tür denetimini bir değişken için kapatır; Microsoft'un belgesine göre bu durumda hatalar derleme anında değil çalışma anında ortaya çıkar. `System.Dynamic.ExpandoObject` ise belgesindeki tanımıyla üyeleri çalışma anında eklenip çıkarılabilen bir nesnedir. İkisi birlikte, C#'ta JavaScript nesnesine benzeyen bir şey verir:

```csharp
#:property PublishAot=false

using System.Dynamic;

dynamic oyuncu = new ExpandoObject();
oyuncu.Ad = "Ayşe";
oyuncu.Puan = 10;
oyuncu.Lakap = "Kaptan";
oyuncu.Puan += 5;

Console.WriteLine($"{oyuncu.Ad} ({oyuncu.Lakap}): {oyuncu.Puan}");

foreach (var uye in (IDictionary<string, object?>)oyuncu)
    Console.WriteLine($"  {uye.Key} = {uye.Value}");

Console.WriteLine(oyuncu.Puann);
```

```text
Ayşe (Kaptan): 15
  Ad = Ayşe
  Puan = 15
  Lakap = Kaptan
Unhandled exception. Microsoft.CSharp.RuntimeBinder.RuntimeBinderException: 'System.Dynamic.ExpandoObject' does not contain a definition for 'Puann'
```

- `Lakap` gibi hiçbir yerde bildirilmemiş üyeler atama anında eklendi. `ExpandoObject` içeride bir sözlüktür: `IDictionary<string, object?>`'ye çevrilince üyeleri sırasıyla listelendi.
- `oyuncu.Puann` yazım hatası, `Oyuncu` sınıfındaki `CS1061` derleme hatasının aynısıdır. Ama bu kez derleyici bir şey söylemedi; program çalıştı ve hatayı o satırda `RuntimeBinderException` olarak fırlattı.
- İlk satırdaki `#:property PublishAot=false`, `dotnet run` ile çalışan tek dosyalık programın varsayılan ayarını kapatır. Bu satır olmadan program yine çalışır, ama `dynamic` her kullanıldığında derleyici bir yığın IL2026 ve IL3050 uyarısı basar; nedeni [Nesne serileştirme](../04-object-structure/object-serialization#yansıma-kaynak-uretimi-ve-publishaot) konusunda anlatılıyor.

Microsoft'un belgesi `dynamic`'in kullanıldığı yerlere örnek olarak COM API'lerinden, IronPython gibi dinamik dillerden ve HTML belge nesne modelinden (DOM) gelen değerleri sayar. Yani `dynamic`, şeklini derleme anında bilemediğiniz dış dünyayla konuşmak içindir; kendi sınıflarınızın yerine kullanılacak bir şey değildir: Sabit şeklin size verdiği her şeyi, yani derleme anındaki denetimi, düzenleyicinin önerilerini ve güvenli yeniden adlandırmayı kaybedersiniz. `dynamic`, Static ve Dynamic Kavramları bölümünde yeniden ele alınacak.

::: warning Sabit şekil bir kısıt değil, bir güvencedir
Python ve JavaScript'te bir nesneye istediğiniz zaman özellik ekleyebilmek esneklik gibi görünür, ama aynı esneklik yazım hatalarını sessiz hatalara çevirir. C#'ta nesnenin şekli sınıf tanımında yazılıdır; sınıfı okuyan herkes nesnenin hangi verileri taşıyabileceğini bilir. Dinamik dillerde aynı güvenceyi istiyorsanız bütün nitelikleri yapıcıda oluşturun; gerekirse `__slots__` ya da `Object.seal` kullanın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| örnek özelliği | instance property | Her nesnede ayrı tutulan, nesneye özgü veri. |
| örnek alanı | instance field | C#'ta nesneye özgü verinin saklandığı alan; otomatik özelliklerin de gizli bir alanı vardır. |
| takma ad | alias | Aynı nesneyi gösteren birden fazla referans. |
| nesne başlığı | object header | Çalışma zamanının her nesnede tuttuğu yardımcı bilgiler. |
| metot tablosu | method table | .NET'te bir türü anlatan yapı; her nesne onu gösteren bir işaretçi taşır. |
| nesnenin şekli | object shape | Bir nesnenin sahip olduğu özelliklerin kümesi. |
| `__dict__` | `__dict__` | Python'da bir nesnenin niteliklerini tutan sözlük. |
| `__slots__` | `__slots__` | Python'da nesnelerin nitelik adlarını sabitleyen ve `__dict__`'i kaldıran sınıf niteliği. |
| mühürlemek | seal | JavaScript'te `Object.seal` ile nesneyi yeni özelliklere ve silmeye kapatmak. |
| katı mod | strict mode | JavaScript'in sessiz hataları hataya çeviren çalışma kipi; modüllerde her zaman açıktır. |
| gizli sınıf | hidden class | V8'in bir nesnenin şeklini tanımlamak için kullandığı iç yapı. |
| dinamik tür | dynamic | C#'ta tür denetimini çalışma anına bırakan tür (C# 4.0). |

## Özet

::: tip Özet
- Her nesne kendi örnek verilerini taşır; C#'ta bu veri her zaman bir örnek alanında, otomatik özelliklerde ise derleyicinin ürettiği gizli bir alanda durur.
- Referans türündeki bir alan, her nesnede ayrı bir referanstır; gösterdiği nesne paylaşılıyor olabilir. Dışarıdan gelen değiştirilebilir koleksiyonları kopyalayarak saklayın.
- .NET'te her nesne alanlarının yanında bir başlık ve bir tür işaretçisi taşır. Ölçümümüzde 64 bit bir makinede en küçük nesne 24 bayt tuttu; metotlar ve statik alanlar nesneyi büyütmedi.
- C#'ta nesnenin şekli derleme anında sabittir: Olmayan bir üyeye atama `CS1061`, yanlış yazılmış bir alan adı `CS0103` verir.
- Python nesnenin verisini `__dict__` sözlüğünde tutar ve yeni adları sessizce ekler; `__slots__` şekli sabitler ve yazım hatasını `AttributeError`'a çevirir.
- JavaScript nesnelerine çalışma anında özellik eklenip silinebilir; `Object.seal` bunu kapatır. V8, aynı şekildeki nesneler için aynı gizli sınıfı kullanır.
- Python ve JavaScript'te nesnenin verisine yalnızca `self` ve `this` üzerinden ulaşılır; unutulduğunda `UnboundLocalError` ve `ReferenceError` alınır.
- `dynamic` ve `ExpandoObject`, C#'ta çalışma anında genişleyen nesneler verir, ama derleme anındaki denetimi kaybettirir.
:::

## Kaynaklar

- [Microsoft Learn: C# language specification, Classes](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/classes)
- [Microsoft Developer Blogs: Managed object internals, Part 1. The layout (Sergey Tepliakov, 2017)](https://devblogs.microsoft.com/premier-developer/managed-object-internals-part-1-layout/)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Microsoft Learn: Using type dynamic](https://learn.microsoft.com/en-us/dotnet/csharp/advanced-topics/interop/using-type-dynamic)
- [Microsoft Learn: ExpandoObject Class](https://learn.microsoft.com/en-us/dotnet/api/system.dynamic.expandoobject)
- [Python: Data model, `__slots__`](https://docs.python.org/3/reference/datamodel.html#slots)
- [MDN: Object.seal()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/seal)
- [V8: Fast properties in V8 (Camillo Bruni, 2017)](https://v8.dev/blog/fast-properties)
