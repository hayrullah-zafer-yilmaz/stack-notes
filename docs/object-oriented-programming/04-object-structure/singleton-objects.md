---
title: Tekil nesneler (Singleton Objects)
description: Programda tek örneği olan nesneler; Kotlin ve Scala'nın object bildirimi, JavaScript ve Python modüllerinin tek kez çalışması, Python'un None ve Enum üyeleri, Java'da enum ile tekil nesne, C#'ta statik sınıf ile tek örnekli sınıfın farkı, Lazy<T> ve .NET'teki hazır tekil nesneler.
---

# Tekil nesneler (Singleton Objects)

Bazı nesnelerden programda yalnızca bir tane bulunur: uygulamanın ayarları, sistem saati, boş dizi ya da Python'daki `None`. Türünden programda tek bir örnek bulunan nesneye tekil nesne (**singleton**) denir. Bu sayfa tekil nesneye bir tasarım kalıbı olarak değil, dillerin ve çalışma ortamlarının sunduğu bir araç olarak bakar; Singleton kalıbının çeşitleri Yaratımsal Tasarım Kalıpları bölümünde ayrıntılı ele alınacak.

::: info Bu konuda
- Kotlin ve Scala: dilin kendisinde tekil nesne (`object`)
- JavaScript ve Python: modül bir kez çalışır
- Python'un hazır tekilleri ve `is None`
- Java: `enum` ile tekil nesne
- C#: statik sınıf bir nesne değildir; `static readonly` örnek, tür başlatma, `Lazy<T>`
- .NET'teki hazır tekil nesneler
- Durumsuz ve durumlu tekil nesneler, bağımlılık eklemedeki singleton yaşam süresi
:::

## Dilin kendisinde tekil nesne: Kotlin ve Scala

Bazı dillerde tekil nesne bir sözdizimidir. Kotlin'de `class` yerine `object` yazarsanız, bir tür ve onun tek örneği aynı anda tanımlanır. Kotlin derleyicisi bu bilgisayarda kurulu olmadığı için aşağıdaki kodlar çalıştırılmadı; davranışları Kotlin belgesinden aktarılıyor:

```kotlin
object Ayarlar {
    var dil = "tr-TR"
    fun yazdir() = println("Dil: $dil")
}

interface Fabrika<T> {
    fun olustur(ad: String): T
}

class Kullanici(val ad: String) {
    companion object : Fabrika<Kullanici> {
        override fun olustur(ad: String): Kullanici = Kullanici(ad)
    }
}

fun main() {
    Ayarlar.yazdir()
    val fabrika: Fabrika<Kullanici> = Kullanici
    println(fabrika.olustur("Ayşe").ad)
}
```

`Ayarlar` hem bir türün adı hem de o türün tek nesnesidir; `new` ya da yapıcı çağrısı yoktur. Kotlin belgesine göre bir `object` bildiriminin başlatılması iş parçacığı açısından güvenlidir ve ilk erişimde yapılır.

İkinci yapı, eşlik eden nesnedir (**companion object**): Bir sınıfın içinde `companion object` ile tanımlanan tekil nesne. Üyeleri sınıfın adıyla çağrılır (`Kullanici.olustur(...)`) ve diğer dillerdeki statik üyelere benzer. Belge, farkı açıkça söyler: Bunlar aslında eşlik eden nesnenin örnek üyeleridir ve bu sayede eşlik eden nesne bir arayüzü uygulayabilir. Sınıfın adı tek başına kullanıldığında eşlik eden nesneyi gösterir; bu yüzden `val fabrika: Fabrika<Kullanici> = Kullanici` satırı geçerlidir. C#'ta bunun karşılığının neden derlenmediğini aşağıda göreceksiniz.

Scala'da da aynı fikir `object` anahtar sözcüğüyle yazılır (Scala 3 sözdizimi; Scala da kurulu değil):

```scala
object Sayac:
  private var deger = 0
  def artir(): Int =
    deger += 1
    deger
```

Scala turu bir `object`'i "tam olarak bir örneği olan bir sınıf" diye tanımlar ve onun, bir `lazy val` gibi, ilk başvurulduğunda tembel olarak oluşturulduğunu söyler. Bir sınıfla aynı adı taşıyan `object` o sınıfın eşlik eden nesnesidir ve sınıfın `private` üyelerine erişebilir.

## Modül bir kez çalışır: JavaScript

JavaScript'te tekil nesne için özel bir sözdizimi yoktur, çünkü modül sistemi bu işi zaten yapar. Aşağıdaki dört dosya `.mjs` uzantılı ES modülleridir:

```javascript
// ayarlar.mjs
console.log("ayarlar.mjs değerlendiriliyor");
export const ayarlar = { dil: "tr-TR", tema: "koyu" };

// sepet.mjs
import { ayarlar } from "./ayarlar.mjs";
export const sepetAyarlari = ayarlar;

// profil.mjs
import { ayarlar } from "./ayarlar.mjs";
ayarlar.tema = "açık";
export const profilAyarlari = ayarlar;

// ana.mjs
import { sepetAyarlari } from "./sepet.mjs";
import { profilAyarlari } from "./profil.mjs";

console.log(sepetAyarlari === profilAyarlari);
console.log(sepetAyarlari.tema);

const tekrar = await import("./ayarlar.mjs");
console.log(tekrar.ayarlar === sepetAyarlari);
```

`node ana.mjs` çıktısı:

```text
ayarlar.mjs değerlendiriliyor
true
açık
true
```

`ayarlar.mjs` üç kez içe aktarıldı, ama iletisi bir kez yazıldı. MDN'nin modül grafiği sayfasına göre motor aynı modülün yalnızca bir kez değerlendirileceğini garanti eder ve bir modülü içe aktaranlar onun bağlamalarını, değerlendirmeden sonra yapılan değişiklikler dahil, paylaşır. Bu yüzden `sepet.mjs` ile `profil.mjs` aynı nesneyi gördü ve `profil.mjs`'in yaptığı tema değişikliği sepette de göründü.

<OopSingletonObjectsModuleOnceDiagram />

Modülün tekliği, adresinin tekliğine bağlıdır. MDN'ye göre tarayıcılarda ve Node.js'te modüller çözümlenmiş adreslerine göre önbelleğe alınır. Aynı dosyayı `import("./ayarlar.mjs?surum=2")` ile ikinci bir adresten yüklediğimizde ileti iki kez yazıldı ve iki `ayarlar` nesnesi `===` ile karşılaştırılınca `false` verdi.

Node.js'in CommonJS modül sistemi de aynı biçimde çalışır:

```javascript
// ayarlar.cjs içinde: console.log("ayarlar.cjs yükleniyor"); module.exports = { dil: "tr-TR" };
const a = require("./ayarlar.cjs");
const b = require("./ayarlar.cjs");
console.log(a === b);
console.log(Object.keys(require.cache).map((yol) => require("node:path").basename(yol)));

delete require.cache[require.resolve("./ayarlar.cjs")];
const c = require("./ayarlar.cjs");
console.log(a === c);
```

```text
ayarlar.cjs yükleniyor
true
[ 'ana.cjs', 'ayarlar.cjs' ]
ayarlar.cjs yükleniyor
false
```

Node.js belgesine göre modüller ilk yüklendikten sonra önbelleğe alınır ve aynı dosyaya çözümlenen her `require` çağrısı tam olarak aynı nesneyi döndürür. Önbellek `require.cache` nesnesidir; bir girdiyi silerseniz sonraki `require` modülü yeniden yükler. Belge bir uyarı da ekler: Önbellek çözümlenmiş dosya adına göre tutulduğu için, farklı dosyalara çözümlenen iki `require('foo')` çağrısının aynı nesneyi döndüreceği garanti değildir.

## Python: modüller ve hazır tekiller

Python'da da modül tekil bir nesnedir. `ayarlar.py` dosyası yalnızca `print("ayarlar modülü çalışıyor")` ve `dil = "tr-TR"` satırlarını içeriyor:

```python
import sys
import ayarlar
import ayarlar as yine
from ayarlar import dil

print(ayarlar is yine)
print(sys.modules["ayarlar"] is ayarlar)
yine.dil = "en-US"
print(ayarlar.dil, dil)
```

```text
ayarlar modülü çalışıyor
True
True
en-US tr-TR
```

Python belgesine göre içe aktarma sırasında ilk bakılan yer `sys.modules`'tur; bu sözlük daha önce içe aktarılmış bütün modüllerin önbelleğidir. Modül orada varsa doğrudan o nesne döndürülür. Son satır bir ayrıntıyı gösteriyor: `from ayarlar import dil`, içe aktarma anındaki değeri yeni bir ada bağlar. Modülün `dil` değişkeni sonradan değişti, ama `dil` adı eski metni göstermeye devam etti.

Python'un kendisi de birkaç hazır tekil nesneyle gelir:

```python
from enum import Enum


class Renk(Enum):
    KIRMIZI = 1
    YESIL = 2


print(type(None)() is None)
print(type(...)() is Ellipsis)
print(bool(1) is True)
print(Renk(1) is Renk.KIRMIZI, Renk["KIRMIZI"] is Renk.KIRMIZI)


class HerSeyeEsit:
    def __eq__(self, diger):
        return True


x = HerSeyeEsit()
print(x == None)
print(x is None)
```

```text
True
True
True
True True
True
False
```

Python'un veri modeli belgesi `None` ve `Ellipsis` için aynı cümleyi kullanır: Bu türün tek bir değeri vardır ve bu değere sahip tek bir nesne vardır. `True` ve `False` için de "tek Boolean nesneleri" der. Bu yüzden `type(None)()` yeni bir nesne kurmadı, var olan `None`'u döndürdü. Enum HOWTO belgesi de enum üyelerinin tekil olduğunu söyler: Üyeler sınıf oluşturulurken kurulur ve değerle (`Renk(1)`) ya da adla (`Renk["KIRMIZI"]`) aranınca hep aynı nesne döner.

Son iki satır, PEP 8'in "`None` gibi tekil nesnelerle karşılaştırmalar her zaman `is` ya da `is not` ile yapılmalı, eşitlik operatörleriyle asla" kuralının nedenini gösteriyor: `==` nesnenin kendi `__eq__` metoduna sorar ve o metot yalan söyleyebilir. `is` ise kimliği karşılaştırır; tek bir `None` olduğu için `x is None` her zaman doğru cevabı verir. Kimlik ve eşitlik farkı [Kimlik](../02-core-concepts/identity#aynılık-ve-esitlik) konusunda anlatıldı.

## Java: `enum` ile tekil nesne

Java'da sınıf tabanlı bir tekil nesne `private` yapıcı ve `static final` bir alanla yazılabilir. Joshua Bloch'un *Effective Java* kitabının üçüncü baskısında (2018) Madde 3'ün başlığı bu iki yolu birlikte anar: "Enforce the singleton property with a private constructor or an enum type". Aşağıdaki program ikisini karşılaştırıyor:

```java
import java.lang.reflect.Constructor;

public class Tekil {
    public static void main(String[] args) throws Exception {
        System.out.println(EnumAyarlar.ORNEK == EnumAyarlar.valueOf("ORNEK"));
        System.out.println(EnumAyarlar.ORNEK.dil());

        Constructor<SinifAyarlar> y1 = SinifAyarlar.class.getDeclaredConstructor();
        y1.setAccessible(true);
        System.out.println(y1.newInstance() == SinifAyarlar.ORNEK);

        Constructor<EnumAyarlar> y2 = EnumAyarlar.class.getDeclaredConstructor(String.class, int.class);
        y2.setAccessible(true);
        y2.newInstance("IKINCI", 1);
    }
}

final class SinifAyarlar {
    static final SinifAyarlar ORNEK = new SinifAyarlar();
    private SinifAyarlar() { }
}

enum EnumAyarlar {
    ORNEK;
    String dil() { return "tr-TR"; }
}
```

```text
true
tr-TR
false
Exception in thread "main" java.lang.IllegalArgumentException: Cannot reflectively create enum objects
```

`private` yapıcı, sınıfın dışından `new` yazılmasını engeller, ama yansımayı engellemez: `setAccessible(true)` ile yapıcıya ulaşan kod ikinci bir `SinifAyarlar` kurdu (`false`). Aynı deneme enum'da istisnayla bitti. Java Dil Belirtimi (JLS, Java SE 21, 8.9) bunu bir kural olarak koyar: Bir enum sınıfının, enum sabitlerinin tanımladıkları dışında hiçbir örneği yoktur; onu açıkça örneklemeye çalışmak derleme hatasıdır, yansımayla örneklemek yasaktır, `clone` metodu sabitlerin kopyalanmasını engeller ve serileştirme mekanizması ters serileştirmede kopya örnek oluşmamasını sağlar.

## C#: tek örnekli sınıf

C#'ta Kotlin'deki gibi bir `object` anahtar sözcüğü yoktur. İlk akla gelen araç statik sınıftır, ama statik sınıf bir nesne değildir.

### Statik sınıf bir nesne değildir

Microsoft'un belgesine göre statik sınıf örneklenemez, mühürlüdür ve `object` dışında hiçbir sınıftan ya da arayüzden türeyemez. Yalnızca türü vardır; nesnesi olmadığı için onu bir değer gibi kullanamazsınız:

```csharp
Yazdir(Ayarlar);
var liste = new List<Ayarlar>();

static void Yazdir(object ayarlar) => Console.WriteLine(ayarlar);
static void Kullan(Ayarlar ayarlar) { }

static class Ayarlar
{
    public static string Dil => "tr-TR";
}
```

```text
error CS0119: 'Ayarlar' is a type, which is not valid in the given context
error CS0718: 'Ayarlar': static types cannot be used as type arguments
error CS0721: 'Ayarlar': static types cannot be used as parameters
```

Sınıfa bir arayüz eklemeyi denediğimizde (`static class Ayarlar : IAyarlar`) derleyici `error CS0714: 'Ayarlar': static classes cannot implement interfaces` dedi. Statik sınıf bir metoda verilemediği ve bir arayüzün arkasına konamadığı için, onu kullanan kod onu testte başka bir şeyle değiştiremez; bu sorun [Statik metotlar](../03-class-structure/static-methods#test-edilebilirlik-gizli-statik-bagımlılıklar) sayfasında anlatıldı. Statik üyelerin genel kuralları [Statik özellikler](../03-class-structure/static-properties) sayfasındadır.

<OopSingletonObjectsStaticVsInstanceDiagram />

### `static readonly` örnek ve tür başlatma

C#'ta tekil nesne, sıradan bir sınıfın kendi tek örneğini tutmasıyla yazılır:

```csharp
Console.WriteLine("Program başladı");
Console.WriteLine($"Sürüm: {Ayarlar.Surum}");

var gorulen = new Ayarlar[8];
Parallel.For(0, 8, i => gorulen[i] = Ayarlar.Ornek);

Console.WriteLine($"Farklı nesne sayısı: {gorulen.Distinct().Count()}");
Console.WriteLine(Ayarlar.Ornek.Dil);

sealed class Ayarlar
{
    public static readonly Ayarlar Ornek = new();

    public static string Surum => "2026.12";

    public string Dil { get; } = "tr-TR";

    private Ayarlar()
    {
        Console.WriteLine("Ayarlar nesnesi oluşturuldu");
        Thread.Sleep(100);
    }
}
```

```text
Program başladı
Sürüm: 2026.12
Ayarlar nesnesi oluşturuldu
Farklı nesne sayısı: 1
tr-TR
```

Üç parça birlikte çalışıyor: `private` yapıcı dışarıdan `new` yazılmasını, `sealed` alt sınıf türetilmesini engeller; `static readonly` alan da tek örneği tutar. `Parallel.For` sekiz yinelemeyi paralel çalıştırdı ve hepsi aynı nesneyi aldı; yapıcı, 100 milisaniye beklemesine rağmen bir kez çalıştı. Statik alan başlatıcıları türün başlatılması sırasında, bir kez çalışır; Microsoft'un statik sınıflar belgesi de statik yapıcının yalnızca bir kez çağrıldığını söyler.

Çıktıdaki sıra da bir şey söylüyor: `Sürüm` satırı, nesne oluşturulmadan önce yazıldı. C# belirtimine (§15.5.6.2) göre sınıfın statik yapıcısı yoksa statik alan başlatıcıları, sınıfın bir statik alanı ilk kullanılmadan önce, uygulamaya bağlı bir zamanda çalışır. `Surum` bir alana dokunmadığı için nesneyi kurdurmadı. Sınıfa boş bir statik yapıcı (`static Ayarlar() { }`) ekleyince sıra değişti:

```text
Program başladı
Ayarlar nesnesi oluşturuldu
Sürüm: 2026.12
Farklı nesne sayısı: 1
tr-TR
```

Belirtime göre statik yapıcı varsa alan başlatıcıları onun hemen öncesinde çalışır; statik yapıcı da sınıfa ilk başvurulduğunda çalıştığı için `Ayarlar.Surum` satırı nesneyi kurdurdu. Statik yapıcılar [Statik yapıcı](../05-constructors/static-constructor) konusunda ayrıntılı anlatılıyor.

### Tembel oluşturma ve `Lazy<T>`

Nesne pahalıysa ve belki hiç gerekmeyecekse, onu ilk istendiğinde kurmak istenir. İlk akla gelen yazım ise iş parçacıkları arasında güvenli değildir:

```csharp
var gorulen = new Katalog[8];
Parallel.For(0, 8, i => gorulen[i] = Katalog.Ornek);

Console.WriteLine($"Yapıcı {Katalog.YapiciCagrisi} kez çalıştı");
Console.WriteLine($"Farklı nesne sayısı: {gorulen.Distinct().Count()}");

sealed class Katalog
{
    private static Katalog? _ornek;
    private static int _yapiciCagrisi;

    public static int YapiciCagrisi => _yapiciCagrisi;

    public static Katalog Ornek
    {
        get
        {
            if (_ornek is null)
                _ornek = new Katalog();
            return _ornek;
        }
    }

    private Katalog()
    {
        Interlocked.Increment(ref _yapiciCagrisi);
        Thread.Sleep(100);
    }
}
```

```text
Yapıcı 8 kez çalıştı
Farklı nesne sayısı: 8
```

Sonuç her çalıştırmada değişebilir; başka denemelerde 6 ve 7 nesne çıktı. Birden fazla görev `_ornek`'i aynı anda `null` gördü ve her biri kendi nesnesini kurdu:

<OopSingletonObjectsRaceDiagram />

`Lazy<T>` bu işi doğru yapar. Onu [Sınıf özellikleri](../03-class-structure/class-properties#lazy-t-ile-tembel-baslatma) sayfasında tembel bir özellik için gördünüz; burada tekil nesneyi tutuyor:

```csharp
Console.WriteLine($"Sürüm: {Katalog.Surum}");
Console.WriteLine("Katalog henüz istenmedi");

var gorulen = new Katalog[8];
Parallel.For(0, 8, i => gorulen[i] = Katalog.Ornek);

Console.WriteLine($"Yapıcı {Katalog.YapiciCagrisi} kez çalıştı");
Console.WriteLine($"Farklı nesne sayısı: {gorulen.Distinct().Count()}");

sealed class Katalog
{
    private static readonly Lazy<Katalog> _ornek = new(() => new Katalog());
    private static int _yapiciCagrisi;

    public static Katalog Ornek => _ornek.Value;
    public static int YapiciCagrisi => _yapiciCagrisi;
    public static string Surum => "2026.12";

    private Katalog()
    {
        Interlocked.Increment(ref _yapiciCagrisi);
        Console.WriteLine("Katalog yükleniyor...");
        Thread.Sleep(100);
    }
}
```

```text
Sürüm: 2026.12
Katalog henüz istenmedi
Katalog yükleniyor...
Yapıcı 1 kez çalıştı
Farklı nesne sayısı: 1
```

`Lazy<T>` belgesindeki örneğe göre yalnızca bir fabrika fonksiyonu alan yapıcı, `LazyThreadSafetyMode.ExecutionAndPublication` kipini seçmekle aynıdır: Fabrika bir kez çalışır, aynı anda gelen diğer iş parçacıkları onun sonucunu bekler. Belgedeki örnek bir sınırı da vurgular: Tembel başlatma iş parçacıkları açısından güvenlidir, ama oluşturulan nesneyi korumaz. Nesnenin kendisi değiştirilebilirse ona erişimi ayrıca korumanız gerekir.

## .NET'teki hazır tekil nesneler

.NET kitaplığı, tekrar tekrar kurulması gereksiz olan birçok nesneyi tekil olarak sunar:

```csharp
Console.WriteLine(ReferenceEquals(StringComparer.Ordinal, StringComparer.Ordinal));
Console.WriteLine(ReferenceEquals(EqualityComparer<string>.Default, EqualityComparer<string>.Default));
Console.WriteLine(ReferenceEquals(Comparer<int>.Default, Comparer<int>.Default));
Console.WriteLine(ReferenceEquals(Array.Empty<int>(), Array.Empty<int>()));
Console.WriteLine(ReferenceEquals(new int[0], new int[0]));
Console.WriteLine(ReferenceEquals(DBNull.Value, DBNull.Value));
Console.WriteLine(ReferenceEquals(TimeProvider.System, TimeProvider.System));
Console.WriteLine(ReferenceEquals(Array.Empty<int>(), Array.Empty<string>()));
```

```text
True
True
True
True
False
True
True
False
```

Karşılaştırıcılar (`StringComparer.Ordinal`, `EqualityComparer<T>.Default`, `Comparer<T>.Default`) durumsuz nesnelerdir; birini bir sözlüğe ya da sıralamaya vermek için yenisini kurmaya gerek yoktur. `Array.Empty<T>()` her çağrıda aynı boş diziyi döndürür, `new int[0]` ise her seferinde yeni bir dizi kurar. Boş bir dizinin hiçbir elemanı değiştirilemeyeceği için bu paylaşım güvenlidir. Son satır, tekilliğin her kapalı genel tür için ayrı olduğunu gösteriyor: `int` ve `string` için iki ayrı boş dizi var. Bu denemede `int[] bos = [];` koleksiyon ifadesi (C# 12) de `Array.Empty<int>()` ile aynı nesneyi verdi.

`DBNull.Value` belgede "DBNull sınıfının tek örneği" diye tanımlanır ve belge `DBNull`'ın bir tekil sınıf olduğunu açıkça söyler. `TimeProvider.System` (.NET 8) ise sistem saatine dayanan hazır `TimeProvider` nesnesidir. Bu son örnek tekil nesnenin statik sınıfa üstünlüğünü gösterir: `TimeProvider` soyut bir sınıftır (`GetUtcNow` gibi metotları sanaldır), `TimeProvider.System` onun bir alt sınıfından (`SystemTimeProvider`) hazır bir örnektir ve saate ihtiyaç duyan bir sınıf bu nesneyi parametre olarak alabilir. Testte onun yerine, sabit bir zaman döndüren kendi alt sınıfınızı verebilirsiniz; `DateTime.Now` gibi statik bir üyeyle bu yapılamaz.

## Durumsuz ve durumlu tekil nesneler

Yukarıdaki hazır tekil nesnelerin ortak bir özelliği var: Hiçbirinin değiştirilebilir durumu yok. [Durum](../02-core-concepts/state#durumsuz-nesneler) konusunda gördüğünüz gibi durumsuz nesneler, kaç iş parçacığından kullanılırsa kullanılsın aynı girdiye aynı cevabı verir ve güvenle paylaşılır. Tekil nesnenin en iyi kullanımı budur.

Değiştirilebilir durum taşıyan bir tekil nesne ise kılık değiştirmiş bir küresel değişkendir. JavaScript örneğinde `profil.mjs` temayı değiştirdi ve `sepet.mjs` bunu hiç istemeden gördü. Küresel durumun yol açtığı gizli bağımlılıklar ve test sorunları [Statik özellikler](../03-class-structure/static-properties#kuresel-durum-tuzakları) sayfasında, iş parçacığı sorunları aynı sayfanın [İş parçacığı güvenliği](../03-class-structure/static-properties#is-parcacıgı-guvenligi) bölümünde anlatıldı; tekil nesne bu sorunların hiçbirini çözmez, yalnızca onları bir nesnenin arkasına koyar.

Gerçek uygulamalarda tekil nesneleri çoğu zaman sınıfın kendisi değil, bağımlılık ekleme (**dependency injection**) kapsayıcısı yönetir. Microsoft'un servis yaşam süreleri belgesine göre singleton yaşam süresiyle kaydedilen bir servis ilk istendiğinde oluşturulur ve sonraki her istekte aynı örnek kullanılır. Belge, uygulama tekil davranış istiyorsa yaşam süresini kapsayıcıya bırakmayı, Singleton kalıbını kendiniz uygulayıp tekil nesneyi kendiniz temizlemeye çalışmamayı önerir ve singleton servislerin iş parçacığı açısından güvenli olması gerektiğini, çoğu zaman durumsuz servisler için kullanıldığını söyler. Bu yaklaşımda sınıf sıradan bir sınıftır, `private` yapıcıya ya da `static` alana ihtiyaç duymaz. Bu konu Dependency Injection bölümünde ayrıntılı ele alınacak.

::: tip Akılda tutun
Tekil nesne bir nesnedir: değişkene atanabilir, parametre olarak verilebilir, bir arayüzü uygulayabilir. Statik sınıf bunların hiçbirini yapamaz. Tekil nesneyi durumsuz tutun; değiştirilebilir durum taşıyorsa elinizde bir küresel değişken vardır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| tekil nesne | singleton | Türünden programda tek bir örnek bulunan nesne. |
| Singleton kalıbı | Singleton pattern | Bir sınıfın tek örneğini garanti eden ve ona erişim noktası veren tasarım kalıbı. |
| nesne bildirimi | object declaration | Kotlin ve Scala'da bir türü ve onun tek örneğini birlikte tanımlayan `object` yazımı. |
| eşlik eden nesne | companion object | Bir sınıfa bağlı, sınıfın adıyla erişilen tekil nesne. |
| modül önbelleği | module cache | Bir modülün ikinci içe aktarmada yeniden çalışmamasını sağlayan kayıt (`sys.modules`, `require.cache`). |
| tür başlatma | type initialization | Bir türün statik alanlarının ve statik yapıcısının bir kez çalıştırılması. |
| tembel başlatma | lazy initialization | Bir nesneyi ilk istendiği ana kadar kurmama. |
| iş parçacığı güvenli | thread-safe | Aynı anda birden çok iş parçacığından kullanıldığında doğru çalışan. |
| bağımlılık ekleme | dependency injection | Bir nesnenin bağımlılıklarını kendisinin kurmak yerine dışarıdan alması. |

## Özet

::: tip Özet
- Tekil nesne, türünden programda tek bir örnek bulunan nesnedir. Bu sayfa onu bir dil aracı olarak ele aldı; Singleton kalıbı daha sonraki bir bölümün konusu.
- Kotlin ve Scala'da `object` bir türü ve onun tek örneğini birlikte tanımlar. Kotlin'in eşlik eden nesnesi bir arayüzü uygulayabilir ve sınıfın adıyla bir değer gibi kullanılabilir.
- JavaScript'te bir ES modülü bir kez değerlendirilir; dışa aktardığı nesne bütün içe aktaranlarca paylaşılır. CommonJS'te `require.cache` aynı işi yapar. Önbellek çözümlenmiş adrese göre tutulur.
- Python'da modüller `sys.modules` ile tekildir. `None`, `True`, `False`, `Ellipsis` ve enum üyeleri tekil nesnelerdir; bu yüzden `None` ile karşılaştırma `is` ile yapılır.
- Java'da enum ile yazılan tekil nesne yansımaya karşı da korumalıdır (`Cannot reflectively create enum objects`); `private` yapıcılı sınıf değildir.
- C#'ta statik sınıf bir nesne değildir: değişkene atanamaz, parametre ya da tür argümanı olamaz, arayüz uygulayamaz. Tekil nesne `sealed` sınıf, `private` yapıcı ve `static readonly` alanla yazılır; tür başlatma onu bir kez kurar.
- Saf `if (_ornek is null)` kontrolü iş parçacıkları arasında birden çok nesne kurabilir; `Lazy<T>` fabrikayı bir kez çalıştırır.
- .NET'in hazır tekilleri (`StringComparer.Ordinal`, `EqualityComparer<T>.Default`, `Array.Empty<T>()`, `DBNull.Value`, `TimeProvider.System`) durumsuzdur. Durumlu tekil nesne bir küresel değişkendir.
:::

## Kaynaklar

- [Kotlin: Object declarations and expressions](https://kotlinlang.org/docs/object-declarations.html)
- [Scala: Tour of Scala, Singleton Objects](https://docs.scala-lang.org/tour/singleton-objects.html)
- [MDN: Understanding the module graph](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Module_graph)
- [Node.js: Modules: CommonJS modules](https://nodejs.org/api/modules.html)
- [Python: The import system](https://docs.python.org/3/reference/import.html)
- [Python: Data model](https://docs.python.org/3/reference/datamodel.html)
- [Python: Enum HOWTO](https://docs.python.org/3/howto/enum.html)
- [PEP 8: Style Guide for Python Code](https://peps.python.org/pep-0008/)
- [Java Language Specification, Java SE 21, Chapter 8: Classes](https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html)
- [InformIT: Effective Java, 3rd Edition (Joshua Bloch, 2018), içindekiler](https://informit.com/title/9780134686059)
- [Microsoft Learn: Static classes and static class members](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/static-classes-and-static-class-members)
- [Microsoft Learn: C# language specification, Classes](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/classes)
- [Microsoft Learn: Lazy&lt;T&gt; Class](https://learn.microsoft.com/en-us/dotnet/api/system.lazy-1)
- [Microsoft Learn: Array.Empty&lt;T&gt;](https://learn.microsoft.com/en-us/dotnet/api/system.array.empty)
- [Microsoft Learn: DBNull.Value](https://learn.microsoft.com/en-us/dotnet/api/system.dbnull.value)
- [Microsoft Learn: TimeProvider.System](https://learn.microsoft.com/en-us/dotnet/api/system.timeprovider.system)
- [Microsoft Learn: Service lifetimes](https://learn.microsoft.com/en-us/dotnet/core/extensions/dependency-injection/service-lifetimes)
