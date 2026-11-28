---
title: Yapıcı ve kalıtım (Constructor Inheritance)
description: "Yapıcıların neden devralınmadığı, örtük base() çağrısı ve taban sınıfın yapıcısını seçmenin yolları, özel istisna sınıflarındaki geçiren yapıcılar ve CA1032, required üyeler ve CS9039, kayıtlarda kalıtım, C++11 yapıcı devralma, Python'da devralınan __init__ ve super().__init__, Swift'in koşullu devralması, Java'nın super kuralı ve Kotlin."
---

# Yapıcı ve kalıtım (Constructor Inheritance)

Bir sınıf başka bir sınıftan türediğinde taban sınıfın alanlarını, özelliklerini ve metotlarını devralır, ama yapıcılarını devralmaz. [Türetilmiş sınıf](../03-class-structure/derived-class#yapıcılar-devralınmaz) sayfası bu kuralı CS1729 ve CS7036 hatalarıyla, `: base(...)` çağrısını da [kurulum sırasıyla](../03-class-structure/derived-class#base-ve-kurulum-sırası) gösterdi.

Bu sayfa oradan devam ediyor: Kuralın nedenini, taban sınıfın yapıcılarıyla çalışmanın yollarını ve geçiren yapıcıların getirdiği tekrarı ele alıyor. Aynı soruya C++, Python, Swift, Java ve Kotlin'in verdiği farklı cevapları da çalışan programlarla gösteriyor.

::: info Bu konuda
- Yapıcılar neden devralınmaz?
- Örtük `base()` çağrısı ve taban sınıfın yapıcısını seçmek
- Geçiren yapıcılar: özel istisna sınıfları ve CA1032
- `required` üyeler ve türetilmiş yapıcılar (CS9039)
- Kayıtlarda (record) kalıtım
- C++11 yapıcı devralma: `using Taban::Taban;`
- Python'da devralınan `__init__` ve `super().__init__()`
- Swift, Java ve Kotlin'in kuralları
:::

## Yapıcılar neden devralınmaz?

C# belirtimi kuralı tek cümleyle koyar: Örnek yapıcıları, sonlandırıcılar ve statik yapıcılar devralınmaz; diğer bütün üyeler devralınır. Bunu yansıma (**reflection**) ile de görebilirsiniz. `Type.GetConstructors()`, bir türün dışarıya açık yapıcılarını listeler:

```csharp
foreach (var yapici in typeof(Hesap).GetConstructors())
    Console.WriteLine($"Hesap: {yapici}");

foreach (var yapici in typeof(VadeliHesap).GetConstructors())
    Console.WriteLine($"VadeliHesap: {yapici}");

class Hesap
{
    public Hesap(string no) => No = no;

    public Hesap(string no, decimal bakiye) : this(no) => Bakiye = bakiye;

    public string No { get; }
    public decimal Bakiye { get; }
}

class VadeliHesap : Hesap
{
    public VadeliHesap(string no, int vadeGun) : base(no)
    {
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(vadeGun);
        VadeGun = vadeGun;
    }

    public int VadeGun { get; }
}
```

```text
Hesap: Void .ctor(System.String)
Hesap: Void .ctor(System.String, System.Decimal)
VadeliHesap: Void .ctor(System.String, Int32)
```

`Hesap`'ın iki yapıcısı var, `VadeliHesap`'ın yalnızca bir. `Hesap(string, decimal)` yapıcısı `VadeliHesap`'ın listesinde görünmüyor: Türetilmiş sınıfın yapıcıları, yalnızca kendi yazdıklarıdır. `Void .ctor(...)` ise .NET'in yapıcıyı gösterme biçimidir: adı `.ctor` olan ve değer döndürmeyen özel bir metot.

Kuralın nedenini, kural olmasaydı ne olacağını düşünerek görebilirsiniz. `Hesap(string no, decimal bakiye)` devralınsaydı `new VadeliHesap("TR-1", 100m)` yazılabilirdi. Bu yapıcı yalnızca `Hesap`'ın bildiği alanları doldururdu ve `VadeGun` 0'da kalırdı. Oysa `VadeliHesap`'ın yapıcısı "vade pozitiftir" diye bir değişmez koşul (**invariant**) koruyor. Devralınan yapıcı bu kuralı hiç çalıştırmadan bir nesne doğururdu.

Türetilmiş sınıf taban sınıfa yeni durum ve yeni kurallar ekler; taban sınıfın yapıcısı bunlardan habersizdir. Bu yüzden her sınıf kendi yapıcılarını yazar ve hangi taban yapıcının hangi argümanlarla çağrılacağına türetilmiş sınıf karar verir. Java dil belirtimi (JLS §8.2) aynı kuralı başka bir yoldan söyler: Yapıcılar, statik ve örnek başlatıcılar sınıfın üyesi değildir, bu yüzden devralınmaz.

<OopConstructorInheritanceWhyDiagram />

::: tip Akılda tutun
Bir yapıcı yalnızca kendi sınıfının değişmez koşullarını bilir. Türetilmiş sınıf yeni durum eklediği için, onu kuran yapıcıyı da kendisi yazar.
:::

## Örtük `base()` ve taban sınıfın yapıcısını seçmek

C# belirtimine göre yapıcı başlatıcısı (`: base(...)` ya da `: this(...)`) yazılmamış her örnek yapıcısına derleyici `base()` ekler. Taban sınıfın birden çok yapıcısı varsa, hangisinin çalışacağını türetilmiş sınıf seçer. Aşağıdaki üç bildirim sınıfı aynı taban sınıfa üç farklı yoldan bağlanıyor:

```csharp
Bildirim[] bildirimler =
[
    new EpostaBildirimi("ayse@ornek.com"),
    new SmsBildirimi("0555 000 00 00"),
    new AnlikBildirim("mobil", "cihaz-42")
];

foreach (var bildirim in bildirimler)
    Console.WriteLine($"{bildirim.GetType().Name}: kanal = {bildirim.Kanal}");

abstract class Bildirim
{
    protected Bildirim() => Kanal = "genel";

    protected Bildirim(string kanal) => Kanal = kanal;

    public string Kanal { get; }
}

class EpostaBildirimi : Bildirim
{
    public EpostaBildirimi(string alici) => Alici = alici;

    public string Alici { get; }
}

class SmsBildirimi : Bildirim
{
    public SmsBildirimi(string numara) : base("sms") => Alici = numara;

    public string Alici { get; }
}

class AnlikBildirim(string kanal, string cihaz) : Bildirim(kanal)
{
    public string Alici { get; } = cihaz;
}
```

```text
EpostaBildirimi: kanal = genel
SmsBildirimi: kanal = sms
AnlikBildirim: kanal = mobil
```

- **`EpostaBildirimi` hiç başlatıcı yazmadı.** Derleyici `: base()` ekledi, `Bildirim()` çalıştı ve kanal "genel" oldu.
- **`SmsBildirimi` taban sınıfa sabit bir değer verdi:** `: base("sms")`. Kanal bu sınıfın kimliğinin parçası olduğu için dışarıdan sorulmuyor.
- **`AnlikBildirim` aldığı argümanı olduğu gibi iletti:** `: Bildirim(kanal)`. Bu, C# 12 birincil yapıcı yazımıdır ve [Birincil ve ikincil yapıcılar](./primary-constructor) sayfasında anlatılıyor.

`Bildirim`'in parametresiz yapıcısı olmasaydı `EpostaBildirimi` derlenmezdi (CS7036). Taban sınıfın yalnızca parametreli yapıcıları varsa türetilmiş sınıfın önünde dört yol vardır:

| Yol | Ne zaman uygun? | Örnek |
| --- | --- | --- |
| Argümanı iletmek | Değeri, nesneyi oluşturan kod bilir | `: base(kanal)` |
| Sabit bir değer vermek | Değer, türetilmiş sınıfın kimliğinin parçasıdır | `: base("sms")` |
| Değeri statik bir metotla hesaplamak | Argüman dönüştürülmeli ya da doğrulanmalı | `: base(NoDuzelt(no))` |
| Taban sınıfa parametresiz yapıcı eklemek | Taban sınıf sizindir ve anlamlı bir varsayılanı vardır | `protected Bildirim()` |

Üçüncü yol ve `base(...)` içinde örnek üyelerinin neden kullanılamadığı (CS0120) [Türetilmiş sınıf](../03-class-structure/derived-class#base-ve-kurulum-sırası) sayfasında gösterildi. Dördüncü yol yalnızca parametresiz bir nesne gerçekten geçerliyse doğrudur. Türetilmiş sınıflar derlensin diye anlamsız bir varsayılan eklemek, taban sınıfın değişmez koşulunu zayıflatır.

`Bildirim`'in yapıcıları `protected`, çünkü sınıf soyut ve onu yalnızca türetilmiş sınıflar çağırabilir. Bu tercihin gerekçesi ve onu denetleyen CA1012 kuralı [Soyut sınıf](../03-class-structure/abstract-class#korumalı-yapıcı) sayfasında anlatıldı.

## Geçiren yapıcılar: özel istisna sınıfları

Yapıcılar devralınmadığı için türetilmiş sınıf bazen taban sınıfın yapıcılarını yalnızca aynen iletmek için yeniden yazar. Hiçbir iş yapmayan, aldığı argümanları `: base(...)` ile olduğu gibi taban sınıfa ileten bu yapıcılara bu sayfada geçiren yapıcı (**pass-through constructor**) diyeceğiz.

En sık göründükleri yer özel istisna sınıflarıdır. Microsoft'un istisnalar için en iyi uygulamalar belgesi, kendi istisna sınıfınızda en az üç yapıcı bulunmasını ister: parametresiz yapıcı, bir mesaj alan yapıcı ve bir mesajla birlikte iç istisna (**inner exception**) alan yapıcı. Bunu **CA1032** ("Implement standard exception constructors") kuralı denetler. Belgesine göre kural .NET 10 ve .NET 11'de varsayılan olarak kapalıdır. Dosyanın başına `#:property AnalysisMode=All` yazıp bütün kuralları açalım ve yalnızca mesaj alan bir istisna sınıfı yazalım:

```csharp
#:property AnalysisMode=All
var hata = new BakiyeYetersizException("Bakiye 120 TL, istenen tutar 500 TL.");
Console.WriteLine(hata.Message);

internal sealed class BakiyeYetersizException : Exception
{
    public BakiyeYetersizException(string message) : base(message) { }
}
```

```text
warning CA1032: Add the following constructor to BakiyeYetersizException: public BakiyeYetersizException() (https://learn.microsoft.com/dotnet/fundamentals/code-analysis/quality-rules/ca1032)
warning CA1032: Add the following constructor to BakiyeYetersizException: public BakiyeYetersizException(string message, Exception innerException) (https://learn.microsoft.com/dotnet/fundamentals/code-analysis/quality-rules/ca1032)
Bakiye 120 TL, istenen tutar 500 TL.
```

Uyarı programı durdurmadı, ama eksik yapıcılar gerçek bir eksikliktir. CA1032 belgesine göre `(string, Exception)` yapıcısı olmadan, başka bir istisnadan doğan bir hatayı asıl nedenini içine koyarak fırlatamazsınız. Üç yapıcılı biçimde bu mümkün olur:

```csharp
#:property AnalysisMode=All
using System.Globalization;

try
{
    TutarOku("on iki");
}
catch (TutarGecersizException hata)
{
    Console.WriteLine(hata.Message);
    Console.WriteLine($"İç hata: {hata.InnerException?.GetType().Name}");
}

static decimal TutarOku(string metin)
{
    try
    {
        return decimal.Parse(metin, CultureInfo.InvariantCulture);
    }
    catch (FormatException hata)
    {
        throw new TutarGecersizException($"'{metin}' bir tutar değil.", hata);
    }
}

internal sealed class TutarGecersizException : Exception
{
    public TutarGecersizException() { }

    public TutarGecersizException(string message) : base(message) { }

    public TutarGecersizException(string message, Exception innerException) : base(message, innerException) { }
}
```

```text
'on iki' bir tutar değil.
İç hata: FormatException
```

Bu kez hiçbir uyarı gelmedi ve asıl neden olan `FormatException` yeni istisnanın `InnerException` özelliğinde saklandı. Ama üç yapıcının üçü de hiçbir iş yapmıyor; yalnızca argümanlarını `Exception`'ın aynı imzalı yapıcısına iletiyor. C#'ta (C# 15 dahil) taban sınıfın yapıcılarını topluca devralan bir yazım olmadığı için bu tekrar her istisna sınıfında yeniden yazılır. C++ aynı sorunu bir dil özelliğiyle çözer; bunu aşağıda göreceksiniz.

<OopConstructorInheritancePassThroughDiagram />

## `required` üyeler ve türetilmiş yapıcılar

[Nesne başlatma](../02-core-concepts/object-initialization) sayfasında `required` üyeleri (C# 11) ve bir yapıcının bütün zorunlu üyeleri atadığını derleyiciye bildiren `[SetsRequiredMembers]` niteliğini gördünüz. Kalıtımda bu niteliğin bir kuralı daha vardır. Taban sınıfın nitelikli yapıcısına bağlanan, ama kendisi nitelik taşımayan bir türetilmiş yapıcı yazalım:

```csharp
using System.Diagnostics.CodeAnalysis;

var vadeli = new VadeliHesap("TR-6", 30);
Console.WriteLine($"{vadeli.No}, {vadeli.VadeGun}");

class Hesap
{
    [SetsRequiredMembers]
    public Hesap(string no) => No = no;

    public required string No { get; init; }
}

class VadeliHesap : Hesap
{
    public VadeliHesap(string no, int vadeGun) : base(no) => VadeGun = vadeGun;

    public int VadeGun { get; }
}
```

```text
error CS9039: This constructor must add 'SetsRequiredMembers' because it chains to a constructor that has that attribute.
error CS9035: Required member 'Hesap.No' must be set in the object initializer or attribute constructor.
```

`VadeliHesap`'ın yapıcısı `No`'yu `base(no)` üzerinden gerçekten atıyor, ama derleyici bunu kodu inceleyerek değil, nitelikten anlar. Nitelik olmayınca `new VadeliHesap("TR-6", 30)` satırı da `No`'yu nesne başlatıcıda istedi (CS9035). Microsoft'un `required` belgesi kuralı açıkça yazar: `this()` ya da `base()` ile `[SetsRequiredMembers]` taşıyan bir yapıcıya bağlanan yapıcı, bu niteliği kendisi de taşımalıdır. Türetilmiş yapıcıya `[SetsRequiredMembers]` eklediğinizde program derlenir ve `TR-6, 30` yazar. Niteliğin bir iddia olduğunu unutmayın: Türetilmiş sınıf kendi `required` üyelerini eklerse, onları da o yapıcının atadığından siz emin olmalısınız.

## Kayıtlarda kalıtım

Konumsal (**positional**) bir kayıt, birincil yapıcısını ve özelliklerini parametre listesinden üretir. Türetilmiş bir kayıt, taban kaydın parametrelerini kendi listesinde tekrar eder ve onları taban kayda iletir:

```csharp
var vadeli = new VadeliHesap("TR-5", 30);
Console.WriteLine(vadeli);

record Hesap(string No);

record VadeliHesap(string No, int VadeGun) : Hesap(No);
```

```text
VadeliHesap { No = TR-5, VadeGun = 30 }
```

Microsoft'un kayıt belgesine göre türetilmiş kayıt, taban kayıtta zaten bulunan özellikleri gizlemez; yalnızca taban kayıtta olmayan parametreler (burada `VadeGun`) için yeni özellik üretir. Yapıcılar burada da devralınmadı: `: Hesap(No)` yazımı taban kaydın yapıcısını açıkça çağırıyor. Aynı belgeye göre bir kayıt yalnızca bir kayıttan türeyebilir, bir sınıf da bir kayıttan türeyemez. Kayıtların ve sınıfların birincil yapıcıları arasındaki farklar [Birincil ve ikincil yapıcılar](./primary-constructor) sayfasında karşılaştırılıyor.

## C++11: yapıcı devralma

C++ da yapıcıları kendiliğinden devralmaz. Ama C++11 ile gelen bir bildirim, taban sınıfın yapıcılarını türetilmiş sınıfa açmanızı sağlar: `using Taban::Taban;`. Buna yapıcı devralma (**inheriting constructors**) denir:

```cpp
#include <iostream>
#include <string>

struct Hesap {
    std::string no;
    double bakiye;

    explicit Hesap(std::string n) : no(n), bakiye(0) { std::cout << "  Hesap(no)\n"; }
    Hesap(std::string n, double b) : no(n), bakiye(b) { std::cout << "  Hesap(no, bakiye)\n"; }
};

struct VadeliHesap : Hesap {
    using Hesap::Hesap;

    int vadeGun = 30;
    std::string etiket;

    explicit VadeliHesap(std::string n) : Hesap(n), vadeGun(90) { std::cout << "  VadeliHesap(no)\n"; }
};

int main() {
    VadeliHesap a("TR-1", 500);
    std::cout << a.no << ", " << a.bakiye << ", " << a.vadeGun << " gün, etiket '" << a.etiket << "'\n";

    VadeliHesap b("TR-2");
    std::cout << b.no << ", " << b.bakiye << ", " << b.vadeGun << " gün\n";
}
```

```text
  Hesap(no, bakiye)
TR-1, 500, 30 gün, etiket ''
  Hesap(no)
  VadeliHesap(no)
TR-2, 0, 90 gün
```

Program `clang++ -std=c++20` ile derlendi. Çıktıda üç şey var:

- **`VadeliHesap a("TR-1", 500)` derlendi**, oysa `VadeliHesap`'ta iki parametreli bir yapıcı yazılmadı. `Hesap(no, bakiye)` devralındı ve çalıştı. `using Hesap::Hesap;` satırını silerseniz derleyici bu satırda durur: `error: no matching constructor for initialization of 'VadeliHesap'`.
- **Türetilmiş sınıfın kendi üyeleri yalnızca başlatıcılarından değer aldı.** cppreference'a göre devralınan bir yapıcı seçildiğinde taban parça o yapıcıyla kurulur, türetilmiş sınıfın diğer üyeleri ise varsayılan yapıcıdaki gibi başlatılır: Üye başlatıcısı varsa o kullanılır (`vadeGun` 30), yoksa varsayılan başlatma yapılır (`etiket` boş metin). Başlatıcısı olmayan bir `int` üye olsaydı değeri belirsiz kalırdı ve onu okumak tanımsız davranış (**undefined behavior**) olurdu.
- **`VadeliHesap b("TR-2")` devralınan yapıcıyı değil, `VadeliHesap`'ın kendi yapıcısını seçti.** cppreference'a göre devralınan bir yapıcı, türetilmiş sınıfta aynı imzalı bir yapıcı varsa gizlenir.

::: warning Yapıcı devralma, türetilmiş sınıfın kurallarını atlayabilir
`using Taban::Taban;` en çok, türetilmiş sınıfın yeni durumu olmadığında ya da yeni üyelerin hepsinin güvenli bir başlatıcısı olduğunda işe yarar; C#'taki istisna sınıfları gibi. Türetilmiş sınıfın korunması gereken bir kuralı varsa, devralınan yapıcılar bu kuralı çalıştırmadan nesne kurar. O durumda yapıcıları kendiniz yazın.
:::

## Python: `__init__` devralınır

Python'da `__init__` sıradan bir metottur ve diğer metotlar gibi devralınır. Alt sınıf kendi `__init__`'ini yazmazsa, taban sınıfınki kullanılır:

```python
class Hesap:
    def __init__(self, no, bakiye=0):
        self.no = no
        self.bakiye = bakiye


class VadesizHesap(Hesap):
    pass


h = VadesizHesap("TR-1", 100)
print(h.no, h.bakiye)
print(VadesizHesap.__init__ is Hesap.__init__)
VadesizHesap()
```

```text
TR-1 100
True
Traceback (most recent call last):
  ...
TypeError: Hesap.__init__() missing 1 required positional argument: 'no'
```

`VadesizHesap.__init__ is Hesap.__init__` ifadesi `True` verdi: Alt sınıfın `__init__`'i, taban sınıfın aynı fonksiyonudur. Son satırdaki hata mesajı da `VadesizHesap()` çağrısının `Hesap.__init__`'e gittiğini söylüyor. Python'da bir nesnenin iki aşamada (`__new__` ve `__init__`) oluşturulduğu [Nesne oluşturma](../04-object-structure/object-creation#python-da-iki-asama-new-ve-init) sayfasında anlatıldı.

Alt sınıf kendi `__init__`'ini yazdığı anda taban sınıfınki kendiliğinden çalışmaz olur. `Hesap` aynı kalsın:

```python
class VadeliHesap(Hesap):
    def __init__(self, no, vade_gun):
        self.vade_gun = vade_gun


v = VadeliHesap("TR-2", 30)
print(v.vade_gun)
print(v.no)
```

```text
30
Traceback (most recent call last):
  ...
AttributeError: 'VadeliHesap' object has no attribute 'no'
```

Nesne hatasız oluşturuldu; hata ancak `v.no` okunduğunda geldi, çünkü `Hesap.__init__` hiç çalışmadı. C# bu durumda örtük bir `base()` ekler ya da derlemeyi durdurur; Python ise sessizce yarım bir nesne üretir. Python belgesi bu yüzden açık bir kural koyar: Taban sınıfın bir `__init__()` metodu varsa, türetilmiş sınıfın `__init__()` metodu onu açıkça çağırmalıdır, örneğin `super().__init__([args...])` ile. `VadeliHesap`'ı düzeltelim:

```python
class VadeliHesap(Hesap):
    def __init__(self, no, vade_gun):
        if vade_gun <= 0:
            raise ValueError("Vade pozitif olmalı.")
        super().__init__(no.upper())
        self.vade_gun = vade_gun


v = VadeliHesap("tr-2", 30)
print(v.no, v.bakiye, v.vade_gun)
```

```text
TR-2 0 30
```

`super().__init__(...)` çağrısının ilk satırda olması gerekmez: Python, doğrulamayı ve argümanı hazırlamayı taban sınıf çağrısından önce yapmanıza izin verir. Örnekler Python 3.15 ile çalıştırıldı; Python 3.10'da da geçerli bir sözdizimi kullanıyorlar.

## Swift: koşullu devralma

Swift ikisinin arasında durur. Swift kitabına göre Swift alt sınıfları üst sınıflarının başlatıcılarını varsayılan olarak devralmaz. Ama kitaptaki ilk otomatik devralma kuralı bunu değiştirir: Alt sınıfın eklediği her yeni özelliğin varsayılan bir değeri varsa ve alt sınıf hiç asıl başlatıcı (**designated initializer**) tanımlamazsa, üst sınıfın bütün asıl başlatıcılarını kendiliğinden devralır. `class VadesizHesap: Hesap { var limit = 0 }` sınıfı bu yüzden `VadesizHesap(no: "TR-1")` ile oluşturulabilir. Kendi `init(no:vadeGun:)` başlatıcısını yazan bir `VadeliHesap` ise `init(no:)`'yu devralmaz; `VadeliHesap(no: "TR-2")` çağrısı `error: missing argument for parameter 'vadeGun' in call` hatası verir (Swift 6.4 ile denendi). Swift'in kuralı, C#'ta elle verdiğiniz kararı dile bırakır: Yeni durum güvenli bir varsayılanla geliyorsa devral, gelmiyorsa yapıcıyı kendin yaz.

## Java ve Kotlin

Java'da yapıcılar devralınmaz ve türetilmiş yapıcı taban sınıfınkini `super(...)` ile çağırır. Java dil belirtimine (JLS §8.8.7) göre açık bir yapıcı çağrısıyla başlamayan her yapıcı gövdesi, örtük bir `super();` çağrısıyla başlar; C#'taki örtük `base()`'in karşılığı budur. Java 21'de bu çağrı yapıcının ilk deyimi olmak zorundadır. Argümanı önce bir yerel değişkende hazırlamayı deneyelim:

```java
import java.util.Locale;

public class SuperKurali {
    public static void main(String[] args) {
        VadeliHesap v = new VadeliHesap("tr-3", 30);
        System.out.println(v.no + ", " + v.vadeGun + " gün");
    }
}

class Hesap {
    final String no;

    Hesap(String no) {
        this.no = no;
    }
}

class VadeliHesap extends Hesap {
    final int vadeGun;

    VadeliHesap(String no, int vadeGun) {
        String duzgunNo = no.toUpperCase(Locale.ROOT);
        super(duzgunNo);
        this.vadeGun = vadeGun;
    }
}
```

```text
error: call to super must be first statement in constructor
```

Java 21'de çözüm, hesaplamayı argümanın içine taşımaktır: `super(no.toUpperCase(Locale.ROOT));`. Bu haliyle program `java SuperKurali.java` ile çalışır ve `TR-3, 30 gün` yazar. JDK 25'te kalıcı hale gelen esnek yapıcı gövdeleri (**flexible constructor bodies**, JEP 513) bu kuralı gevşetir: Oracle'ın belgesine göre, kurulmakta olan nesneye başvurmayan deyimler artık `super(...)`'dan önce yazılabilir. Yukarıdaki `duzgunNo` hazırlığı bu türden bir deyimdir; bu makinede JDK 21 kurulu olduğu için JDK 25 davranışı çalıştırılarak gösterilmiyor.

Kotlin taban sınıf çağrısını sınıfın başlığına taşır. Kotlin belgesine göre türetilmiş sınıfın birincil yapıcısı varsa, taban sınıf orada ve onun parametreleriyle başlatılmak zorundadır. Birincil yapıcı yoksa her ikincil yapıcı taban sınıfı `super` ile başlatır ya da bunu yapan başka bir yapıcıya devreder:

```kotlin
open class Hesap(val no: String)

class VadeliHesap(no: String, val vadeGun: Int) : Hesap(no)

class KrediHesabi : Hesap {
    val limit: Int

    constructor(no: String) : this(no, 0)

    constructor(no: String, limit: Int) : super(no) {
        this.limit = limit
    }
}
```

Bu makinede Kotlin kurulu olmadığı için örneğin çıktısı gösterilmiyor. `open` sözcüğü sınıfın türetilmeye açık olduğunu söyler; Kotlin sınıfları varsayılan olarak türetilmeye kapalıdır.

<OopConstructorInheritanceLanguagesDiagram />

::: tip Akılda tutun
C#, Java ve Kotlin yapıcıları hiç devralmaz. C++ istenirse (`using Taban::Taban;`), Swift yeni asıl başlatıcı yazılmazsa devralır. Python'da `__init__` sıradan bir metot gibi devralınır; alt sınıf kendi `__init__`'ini yazarsa `super().__init__()` çağrısı sizin sorumluluğunuzdadır.
:::

Yapıcıların hangi sırayla çalıştığı, kurulum sırasında sanal metot çağrıları ve kurulumun ortasında fırlatılan istisnalar [Yapıcının çalışma sırası](./constructor-execution-order) sayfasında ele alınıyor. Kalıtımın kendisi Kalıtım bölümünde ayrıntılı anlatılacak.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| yapıcı başlatıcısı | constructor initializer | Yapıcı başlığından sonra gelen `: base(...)` ya da `: this(...)` kısmı; yazılmazsa derleyici `base()` ekler. |
| geçiren yapıcı | pass-through constructor | Hiçbir iş yapmadan aldığı argümanları taban sınıfın aynı imzalı yapıcısına ileten yapıcı. |
| iç istisna | inner exception | Bir istisnanın nedeni olan ve `InnerException` özelliğinde saklanan önceki istisna. |
| yapıcı devralma | inheriting constructors | C++11'de `using Taban::Taban;` ile taban sınıfın yapıcılarını türetilmiş sınıfa açmak. |
| tanımsız davranış | undefined behavior | C++'ta dilin sonucunu belirlemediği işlem; örneğin başlatılmamış bir `int`'i okumak. |
| asıl başlatıcı | designated initializer | Swift'te sınıfın kendi özelliklerini başlatıp üst sınıfın başlatıcısını çağıran başlatıcı. |
| esnek yapıcı gövdeleri | flexible constructor bodies | JDK 25'te kalıcı olan, `super(...)`'dan önce deyim yazmaya izin veren Java özelliği (JEP 513). |

## Özet

::: tip Özet
- C#'ta örnek yapıcıları devralınmaz. Türetilmiş sınıf yeni durum ve yeni kurallar eklediği için, onu kuran yapıcıyı kendisi yazar.
- Başlatıcısı yazılmamış her yapıcıya derleyici `base()` ekler. Taban sınıfın yalnızca parametreli yapıcıları varsa türetilmiş sınıf argümanı iletir, sabit bir değer verir ya da değeri statik bir metotla hesaplar.
- Yapıcılar devralınmadığı için geçiren yapıcılar yazılır. Özel istisna sınıflarında beklenen üç yapıcıyı CA1032 denetler.
- `[SetsRequiredMembers]` taşıyan bir yapıcıya bağlanan türetilmiş yapıcı, niteliği kendisi de taşımalıdır (CS9039).
- Türetilmiş konumsal kayıt, taban kaydın parametrelerini tekrar eder ve yalnızca yeni parametreler için özellik üretir.
- C++11 `using Taban::Taban;` ile yapıcıları devralır; türetilmiş sınıfın üyeleri yalnızca kendi başlatıcılarından değer alır.
- Python'da `__init__` devralınır; alt sınıf kendi `__init__`'ini yazıp `super().__init__()` çağırmazsa nesne yarım kalır. Swift, alt sınıf asıl başlatıcı yazmazsa devralır. Java 21'de `super(...)` ilk deyimdir; JDK 25 bu kuralı gevşetti.
:::

## Kaynaklar

- [Microsoft Learn: C# language specification, Classes](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/classes)
- [Microsoft Learn: Best practices for exceptions](https://learn.microsoft.com/en-us/dotnet/standard/exceptions/best-practices-for-exceptions)
- [Microsoft Learn: CA1032, Implement standard exception constructors](https://learn.microsoft.com/en-us/dotnet/fundamentals/code-analysis/quality-rules/ca1032)
- [Microsoft Learn: required modifier (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/required)
- [Microsoft Learn: Records (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/record)
- [Microsoft Learn: What's new in C# 15](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-15)
- [cppreference: Using-declaration, Inheriting constructors](https://en.cppreference.com/w/cpp/language/using_declaration.html)
- [Python docs: Data model, object.__init__](https://docs.python.org/3/reference/datamodel.html)
- [The Swift Programming Language: Initialization (kaynak dosyası)](https://raw.githubusercontent.com/swiftlang/swift-book/main/TSPL.docc/LanguageGuide/Initialization.md)
- [Java Language Specification, Java SE 21: Chapter 8, Classes](https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html)
- [Oracle: Java SE 25, Flexible Constructor Bodies](https://docs.oracle.com/en/java/javase/25/language/flexible-constructor-bodies.html)
- [Kotlin docs: Inheritance](https://kotlinlang.org/docs/inheritance.html)
