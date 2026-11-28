---
title: Soyut sınıf (Abstract Class)
description: Soyut sınıfın çözdüğü problem, soyut üyeler ve derleyicinin kuralları, soyut sınıfın alanları, yapıcıları ve somut üyeleri, korumalı yapıcı ve CA1012 kuralı, şablon metoda ilk bakış, soyut sınıf ile arayüz farkı ve Python'daki abc.ABC.
---

# Soyut sınıf (Abstract Class)

Bir ödeme sisteminde kartla ödeme ve havale var. İkisinin de tutarı aynı şekilde doğrulanır, makbuzu aynı biçimde yazılır; yalnızca komisyonun nasıl hesaplandığı farklıdır. "Yalnızca ödeme" diye bir nesne ise yoktur: Her ödeme ya karttır ya havaledir. Soyut sınıf (**abstract class**) tam bu durumun aracıdır: Ortak kodu bir kez yazar, değişen parçayı bilerek eksik bırakır ve eksik bir tariften nesne üretilmesini yasaklar.

[Sınıf](../02-core-concepts/class#sınıfın-davranısını-degistiren-sozcukler) sayfasında `abstract` sözcüğünü bir tabloda gördünüz ve soyut bir sınıftan `new` ile nesne üretmenin `CS0144` hatası verdiğini öğrendiniz. Bu sayfa soyut sınıfın içine bakar: Hangi üyeler eksik bırakılabilir, derleyici hangi kuralları uygular ve soyut sınıf ne zaman doğru seçimdir?

::: info Bu konuda
- Soyut sınıfın çözdüğü problem: ortak kod ve eksik parça
- Soyut üyeler ve derleyicinin kuralları
- Soyut sınıfın içinde neler bulunabilir?
- Korumalı yapıcı (protected constructor) ve CA1012 kuralı
- Şablon metot (template method) kalıbına ilk bakış
- Soyut sınıf mı, arayüz mü?
- Python'da soyut sınıf: `abc.ABC`
:::

## Ortak kod, eksik parça

Ödeme örneğini kodla yazalım. `Odeme` sınıfı tutarı tutar, doğrular ve makbuzu üretir. Komisyonu ise hesaplamaz; yalnızca "her ödemenin bir komisyonu vardır" der:

```csharp
List<Odeme> odemeler = [new KartOdemesi(500), new HavaleOdemesi(500)];

foreach (Odeme odeme in odemeler)
    Console.WriteLine(odeme.Makbuz());

abstract class Odeme
{
    public int Tutar { get; }

    protected Odeme(int tutar)
    {
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(tutar);
        Tutar = tutar;
    }

    public abstract int Komisyon();

    public string Makbuz() => $"{GetType().Name}: {Tutar} TL + {Komisyon()} TL komisyon = {Tutar + Komisyon()} TL";
}

class KartOdemesi(int tutar) : Odeme(tutar)
{
    public override int Komisyon() => Tutar * 2 / 100;
}

class HavaleOdemesi(int tutar) : Odeme(tutar)
{
    public override int Komisyon() => 5;
}
```

```text
KartOdemesi: 500 TL + 10 TL komisyon = 510 TL
HavaleOdemesi: 500 TL + 5 TL komisyon = 505 TL
```

Programı parça parça okuyalım:

- `abstract class Odeme`, sınıfın eksik olduğunu söyler. Derleyici bu sınıftan doğrudan nesne üretilmesine izin vermez.
- `public abstract int Komisyon();` bir soyut üyedir (**abstract member**). Dönüş türü, adı ve parametre listesi vardır, ama gövdesi yoktur: Süslü parantez yerine noktalı virgülle biter. Bu satır bir sözdür: "Bu türden her nesnenin bir `Komisyon()` metodu olacak."
- `Tutar`, yapıcı ve `Makbuz()` tamamlanmış, yani somut (**concrete**) üyelerdir. Bütün ödeme türleri bu kodu paylaşır. `Makbuz()` kendisi soyut değildir ama soyut `Komisyon()`'u çağırır. Hangi komisyonun hesaplanacağını çalışma anında nesnenin gerçek türü belirler.
- `KartOdemesi` ve `HavaleOdemesi`, `Odeme`'den türer ve eksik parçayı `override` ile tamamlar. `(int tutar) : Odeme(tutar)` yazımı tutarı taban sınıfın yapıcısına iletir; bu yazım [Türetilmiş sınıf](./derived-class) sayfasında anlatılıyor.
- `List<Odeme>` listesinin eleman türü soyut bir sınıftır. Bu serbesttir: Soyut bir sınıf değişkenlerin, parametrelerin ve listelerin türü olabilir. Yasak olan yalnızca `new Odeme(...)` yazmaktır.

<OopAbstractClassFillDiagram />

Soyut sınıfı somut bir sınıftan ayıran, `abstract` sözcüğüyle gelen iki kuraldır. Birincisi: Soyut sınıftan nesne üretilemez. İkincisi: Ondan türeyen her somut sınıf, bütün soyut üyeleri tamamlamak zorundadır. İki kural birlikte, eksik bir nesnenin hiçbir zaman var olamamasını sağlar. Birinci kuralı bir kez daha görelim:

```csharp
Odeme odeme = new KartOdemesi(500);   // ✓ değişkenin türü soyut olabilir
var yalnizcaOdeme = new Odeme(500);  // ✗ nesnenin kendisi soyut olamaz

abstract class Odeme
{
    public int Tutar { get; }
    protected Odeme(int tutar) => Tutar = tutar;
    public abstract int Komisyon();
}

class KartOdemesi(int tutar) : Odeme(tutar)
{
    public override int Komisyon() => Tutar * 2 / 100;
}
```

```text
error CS0144: Cannot create an instance of the abstract type or interface 'Odeme'
```

İlk satır derlendi: `odeme` değişkeninin türü `Odeme`, içindeki nesne ise bir `KartOdemesi`'dir. Hata yalnızca ikinci satırda, soyut sınıfın kendisinden nesne üretilmek istendiğinde geldi.

::: tip Akılda tutun
Soyut sınıf, "bu kavramın bir kısmını biliyorum, kalanını alt sınıflar bilir" demektir. Bildiğiniz kısmı bir kez yazarsınız; bilmediğiniz kısım soyut üye olarak kalır ve derleyici onu alt sınıflara tamamlatır.
:::

## Soyut üyeler ve derleyicinin kuralları

Metotlar, özellikler, dizinleyiciler ve olaylar soyut olabilir. Microsoft'un `abstract` belgesine göre soyut bir metot örtük olarak sanaldır (**virtual**); alt sınıf onu bu yüzden `override` ile tamamlar. Derleyici soyut üyeler için birkaç kural uygular. Aşağıdaki programda dört kural birden çiğneniyor:

```csharp
abstract class Odeme
{
    public abstract int Komisyon() { return 0; }
    private abstract string Kanal();
}

class Fatura
{
    public abstract int Toplam();
}

abstract sealed class Taslak { }
```

```text
error CS0418: 'Taslak': an abstract type cannot be sealed or static
error CS0500: 'Odeme.Komisyon()' cannot declare a body because it is marked abstract
error CS0513: 'Fatura.Toplam()' is abstract but it is contained in non-abstract type 'Fatura'
error CS0621: 'Odeme.Kanal()': virtual or abstract members cannot be private
```

Her hata bir kuralı anlatır:

| Hata | Kural | Neden? |
| --- | --- | --- |
| CS0500 | Soyut üyenin gövdesi olamaz | Gövde yazdıysanız üye zaten tamamdır. Alt sınıfın isterse değiştirebileceği bir varsayılan istiyorsanız `abstract` değil `virtual` yazın. |
| CS0513 | Soyut üye yalnızca soyut sınıfta bulunabilir | Eksik üyesi olan sınıf kendisi de eksiktir; ondan nesne üretilmemelidir. |
| CS0621 | Soyut üye `private` olamaz | `private` üyeyi alt sınıf göremez; göremediği üyeyi de tamamlayamaz. |
| CS0418 | Soyut sınıf `sealed` ya da `static` olamaz | `sealed` türetmeyi yasaklar, `abstract` türetmeyi gerektirir; ikisi birbirini dışlar. |

Ters yön serbesttir: Soyut bir sınıfın soyut üyesi olmak zorunda değildir. Microsoft'un kalıtım öğreticisindeki `Publication` sınıfı bunun örneğidir: Bütün üyeleri tamamdır, ama "yalnızca yayın" diye bir nesne anlamsız olduğu için sınıf `abstract` işaretlenmiştir.

### `override` yazmayı unutmak

En sık yapılan hata, alt sınıfta metodu aynı adla yazıp `override` sözcüğünü unutmaktır:

```csharp
Odeme odeme = new HavaleOdemesi(500);
Console.WriteLine(odeme.Komisyon());

abstract class Odeme
{
    public int Tutar { get; }
    protected Odeme(int tutar) => Tutar = tutar;
    public abstract int Komisyon();
}

class HavaleOdemesi(int tutar) : Odeme(tutar)
{
    public int Komisyon() => 5;
}
```

```text
warning CS0114: 'HavaleOdemesi.Komisyon()' hides inherited member 'Odeme.Komisyon()'. To make the current member override that implementation, add the override keyword. Otherwise add the new keyword.
error CS0534: 'HavaleOdemesi' does not implement inherited abstract member 'Odeme.Komisyon()'
```

Derleyici iki şey söylüyor. Uyarı: `HavaleOdemesi.Komisyon()`, taban sınıftaki metodu tamamlamıyor, onu **gizliyor**; aynı adı taşıyan ama onunla ilgisi olmayan yeni bir metot tanımlıyor. Hata: Soyut `Odeme.Komisyon()` hala tamamlanmamış. `override` eklediğinizde ikisi birden kaybolur. Gizleme ile ezme arasındaki fark [Türetilmiş sınıf](./derived-class) sayfasında, somut bir sınıfın bütün soyut üyeleri tamamlama zorunluluğu [Somut sınıf](./concrete-class) sayfasında ele alınıyor.

## Soyut sınıfın içinde neler bulunabilir?

Soyut sınıf yalnızca eksik üyelerden oluşmaz. Microsoft'un belgesine göre soyut bir sınıf, soyut üyelerin yanında tamamlanmış metotlar, özellikler, alanlar ve yapıcılar da içerebilir. `Odeme` örneğinde bunların çoğunu gördünüz:

| Üye | Örnek | Ne işe yarar? |
| --- | --- | --- |
| Alan ve özellik | `Tutar` | Bütün alt sınıfların ortak verisi tek yerde tutulur. |
| Yapıcı | `protected Odeme(int tutar)` | Ortak doğrulama tek yerde yapılır; hiçbir alt sınıf onu atlayamaz. |
| Somut metot | `Makbuz()` | Ortak davranış bir kez yazılır. |
| Soyut üye | `Komisyon()` | Değişen parça; her alt sınıf kendi sürümünü yazmak zorundadır. |
| Sanal üye | `virtual` bir metot | Varsayılan bir davranış; alt sınıf isterse değiştirir. |
| Statik üye | `Odeme.Olustur(...)` gibi bir fabrika metodu | Nesne gerektirmez, soyut sınıfın adıyla çağrılır. |

Veri ve doğrulama taşıyabilmesi, soyut sınıfı arayüzden ayıran en önemli özelliktir. `Odeme`'nin yapıcısı tutar sıfır ya da negatifse hata fırlatır. `KartOdemesi` de, ileride yazılacak bir `KapidaOdeme` de bu kuraldan kaçamaz, çünkü her alt sınıfın yapıcısı önce taban sınıfın yapıcısını çağırmak zorundadır.

::: warning Yapıcıdan soyut metot çağırmayın
`Odeme`'nin yapıcısında `Komisyon()`'u çağırmak cazip görünebilir. Ama taban sınıfın yapıcısı çalışırken alt sınıfın yapıcı gövdesi henüz çalışmamıştır; alt sınıfın `Komisyon()` sürümü yarım hazırlanmış bir nesneyle karşılaşır. Bu tuzak [Nesne başlatma](../02-core-concepts/object-initialization#yapıcıda-sanal-metot-cagırmak) sayfasında gerçek bir `NullReferenceException` ile gösterildi. Soyut metotlar örtük olarak sanal olduğu için aynı kural onlar için de geçerlidir.
:::

## Korumalı yapıcı

`Odeme`'nin yapıcısı `public` değil, `protected`'dır. Korumalı (**protected**) bir üyeye yalnızca sınıfın kendisi ve ondan türeyen sınıflar erişebilir. Soyut bir sınıfın yapıcısını zaten yalnızca türeyen sınıfların yapıcıları çağırabilir; `new Odeme(...)` yazmak her durumda `CS0144` verir. Yapıcıyı `public` yazmak bu yüzden hiçbir şey kazandırmaz, ama okuyana yanlış bir mesaj verir: "Bu sınıftan nesne üretebilirsiniz."

.NET'in Framework Tasarım Kılavuzu (**Framework Design Guidelines**) bunu açık bir kural olarak yazar: Soyut türlerde `public` ya da `protected internal` yapıcı tanımlamayın; `protected` ya da `internal` bir yapıcı tanımlayın. Kılavuza göre `protected` yapıcı yaygın olanıdır. `internal` yapıcı ise soyut sınıftan türetmeyi, onu tanımlayan derlemeyle sınırlar.

Aynı kuralı denetleyen bir kod çözümleme kuralı (**code analysis rule**) da vardır: **CA1012**, "Abstract types should not have public constructors". Microsoft'un belgesine göre bu kural .NET 10 ve .NET 11'de varsayılan olarak kapalıdır ve varsayılan ayarında yalnızca derlemenin dışından görülebilen türlere bakar. Tek dosyalık bir programda bütün kuralları açmak için dosyanın en üstüne `#:property AnalysisMode=All` yönergesini yazabilirsiniz (dosya tabanlı uygulamalarla .NET 10'da gelen bir yönerge). Türleri `public` yapıp yapıcıyı da `public` bırakalım:

```csharp
#:property AnalysisMode=All
Odeme odeme = new KartOdemesi(500);
Console.WriteLine(odeme.Tutar);

public abstract class Odeme
{
    public int Tutar { get; }
    public Odeme(int tutar) => Tutar = tutar;
    public abstract int Komisyon();
}

public sealed class KartOdemesi(int tutar) : Odeme(tutar)
{
    public override int Komisyon() => Tutar * 2 / 100;
}
```

```text
warning CA1012: Abstract type 'Odeme' should not have public constructors (https://learn.microsoft.com/dotnet/fundamentals/code-analysis/quality-rules/ca1012)
500
```

Bütün kurallar açık olduğu için çıktıda konumuzla ilgisi olmayan iki öneri daha (CA1515 ve CA1050) görünür; burada yalnızca CA1012 satırını bıraktık. Uyarı programı durdurmaz, program çalıştı ve `500` yazdı. Düzeltme tek sözcüktür: `public Odeme(...)` yerine `protected Odeme(...)`.

Hiç yapıcı yazmazsanız sorun çıkmaz. C# belirtimine göre derleyicinin eklediği varsayılan yapıcı, sınıf soyutsa `protected`, değilse `public` olur.

::: tip Akılda tutun
Soyut sınıfın yapıcısını `protected` yazın. Yapıcıyı yalnızca alt sınıflar çağırabilir; erişim düzeyi de bunu söylemelidir.
:::

## Şablon metot: iskeleti taban sınıf çizer

`Odeme.Makbuz()` küçük ama önemli bir şey yapıyordu: Kendisi tamamlanmış bir metottu, ama içinde soyut bir adımı çağırıyordu. Bu fikrin adı şablon metot (**template method**) kalıbıdır. 1994 tarihli *Design Patterns* kitabında (Gamma, Helm, Johnson, Vlissides) tanımlanan kalıp şunu söyler: Bir işin adımlarının sırasını taban sınıftaki bir metot belirler, bazı adımları ise alt sınıflara bırakır.

Çay ve kahve hazırlamak aynı iskeleti izler: su kaynatılır, içecek demlenir, bardağa dökülür, belki bir şey eklenir. Değişen yalnızca demleme ve ek malzemedir:

```csharp
Icecek[] siparisler = [new Cay(), new Kahve()];

foreach (Icecek icecek in siparisler)
{
    icecek.Hazirla();
    Console.WriteLine();
}

abstract class Icecek
{
    public void Hazirla()
    {
        Console.WriteLine($"--- {GetType().Name} ---");
        Console.WriteLine("Su kaynatılıyor");
        Demle();
        Console.WriteLine("Bardağa dökülüyor");
        string? ek = EkMalzeme();
        if (ek is not null)
            Console.WriteLine($"Ekleniyor: {ek}");
    }

    protected abstract void Demle();

    protected virtual string? EkMalzeme() => null;
}

class Cay : Icecek
{
    protected override void Demle() => Console.WriteLine("Çay demliğe konuyor, 15 dakika bekleniyor");
}

class Kahve : Icecek
{
    protected override void Demle() => Console.WriteLine("Kahve süzgeçten geçiriliyor");

    protected override string? EkMalzeme() => "süt";
}
```

```text
--- Cay ---
Su kaynatılıyor
Çay demliğe konuyor, 15 dakika bekleniyor
Bardağa dökülüyor

--- Kahve ---
Su kaynatılıyor
Kahve süzgeçten geçiriliyor
Bardağa dökülüyor
Ekleniyor: süt
```

Dört ayrıntı kalıbı oluşturur:

- **`Hazirla()` sanal değildir.** Alt sınıflar adımların sırasını değiştiremez. Hiçbir içecek, bardağa dökülmeden önce demlenmeyi atlayamaz.
- **`Demle()` soyuttur.** Her içecek kendi demleme yöntemini yazmak zorundadır; unutursa derleyici `CS0534` verir.
- **`EkMalzeme()` sanaldır ve varsayılan olarak `null` döndürür.** Böyle isteğe bağlı adımlara kanca (**hook**) denir. `Cay` onu hiç ezmez; `Kahve` süt ekler.
- **Adımlar `protected`'dır.** Dışarıdaki kod yalnızca `Hazirla()`'yı çağırabilir; `Demle()`'yi tek başına ya da yanlış sırada çağıramaz.

<OopAbstractClassTemplateDiagram />

Soyut sınıfın asıl gücü burada görünür: Sıra ve ortak adımlar bir kez, taban sınıfta yazılır; alt sınıflar yalnızca farklı olan küçük parçaları yazar. Şablon metot kalıbı tasarım kalıpları bölümlerinde (Bölüm 20–23) ayrıntılı ele alınacak. Türetilmeye açık bir sınıfta hangi üyelerin `virtual` ve `protected` olacağına nasıl karar verileceği ise [Taban sınıf](./base-class) sayfasının konusu.

## Soyut sınıf mı, arayüz mü?

Arayüz (**interface**) de bir sözleşme tanımlar: "Bu türü uygulayan her sınıfın şu üyeleri olur." Soyut sınıfa benzer, ama önemli farkları vardır:

| | Soyut sınıf | Arayüz |
| --- | --- | --- |
| Bir sınıf kaç tanesini kullanabilir? | Yalnızca bir taban sınıf | İstediği kadar arayüz |
| Örnek alanları (nesnenin verisi) | Olabilir | Olamaz (CS0525) |
| Örnek yapıcısı | Olabilir | Olamaz (CS0526) |
| Gövdeli üyeler | Her zaman | C# 8'den beri varsayılan uygulama olarak |
| Anlattığı ilişki | "türüdür": ortak bir çekirdek | "yapabilir": bir yetenek |
| .NET'ten örnek | `Stream` | `IDisposable`, `IComparable<T>` |

Tablodaki iki hata, bir arayüze alan ve yapıcı yazmaya çalıştığınızda derleyicinin verdiği cevaplardır:

```csharp
interface IOdeme
{
    int _tutar;
    IOdeme(int tutar) { }
}
```

```text
error CS0525: Interfaces cannot contain instance fields
error CS0526: Interfaces cannot contain instance constructors
```

Microsoft'un kalıtım öğreticisi farkı ilişki üzerinden anlatır: Kalıtım bir "türüdür" (**is a**) ilişkisi kurar, arayüz uygulamak ise bir "yapabilir" (**can do**) ilişkisi. Basit bir ölçü kullanabilirsiniz:

- Alt sınıflar **ortak veri ve ortak kod** paylaşıyorsa ve hepsi aynı kavramın çeşitleriyse soyut sınıf seçin. Bütün ödemeler bir tutar taşır ve aynı makbuzu yazar.
- Paylaşılan şey yalnızca **bir yetenekse** ve birbiriyle ilgisiz sınıflar da bu yeteneğe sahip olabiliyorsa arayüz seçin. Bir dosya da, bir veritabanı bağlantısı da kapatılabilir (`IDisposable`), ama ikisi aynı şeyin çeşidi değildir.

İkisi birlikte de kullanılır. [OOP'nin dezavantajları](../01-introduction/disadvantages#yanlıs-turudur-iliskisi) sayfasındaki kuş örneğinde bütün kuşların ortak adı soyut `Kus` sınıfındaydı; uçmak ve yüzmek ise `IUcabilen` ve `IYuzebilen` arayüzlerindeydi. Soyut sınıf ile arayüzün ayrıntılı karşılaştırması ve "arayüze göre programlama" Soyutlama bölümünde (Bölüm 11) ele alınacak.

## Python'da soyut sınıf: `abc.ABC`

Python'da `abstract` diye bir sözcük yoktur. Standart kütüphanedeki `abc` modülü aynı fikri sunar; `ABC` yardımcı sınıfı Python 3.4'te eklendi. Aynı ödeme örneği:

```python
from abc import ABC, abstractmethod


class Odeme(ABC):
    def __init__(self, tutar):
        self.tutar = tutar

    @abstractmethod
    def komisyon(self):
        ...

    def makbuz(self):
        return f"{type(self).__name__}: {self.tutar} TL + {self.komisyon()} TL komisyon"


class KartOdemesi(Odeme):
    def komisyon(self):
        return self.tutar * 2 // 100


class HavaleOdemesi(Odeme):
    pass


print(KartOdemesi(500).makbuz())
print("HavaleOdemesi sınıfı tanımlandı, hata yok")
HavaleOdemesi(500)
```

```text
KartOdemesi: 500 TL + 10 TL komisyon
HavaleOdemesi sınıfı tanımlandı, hata yok
Traceback (most recent call last):
  ...
TypeError: Can't instantiate abstract class HavaleOdemesi without an implementation for abstract method 'komisyon'
```

`@abstractmethod`, C#'taki `abstract` üyenin karşılığıdır. Python belgesi kuralı şöyle koyar: Metasınıfı `ABCMeta`'dan türeyen bir sınıf, bütün soyut metotları ve özellikleri ezilmedikçe örneklenemez. `ABC`'den türemek bu metasınıfı kullanmanın kısa yoludur.

Asıl fark hatanın **ne zaman** geldiğidir. C# eksik üyeyi derleme anında, sınıfın tanımında yakalar (`CS0534`); program hiç çalışmaz. Python ise `komisyon`'u tamamlamayan `HavaleOdemesi` sınıfının tanımlanmasına itiraz etmedi. Hata yalnızca bu sınıftan nesne üretilmek istendiği anda, program çalışırken geldi. Çıktı Python 3.15 ile alındı; mesajın metni Python sürümüne göre değişebilir. Java'da ise `abstract class` ve `abstract` metotlar, C#'takine çok benzer kurallarla derleme anında denetlenir.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| soyut sınıf | abstract class | Doğrudan örneklenemeyen, eksik üyeler bırakabilen ve türetilmek için var olan sınıf. |
| soyut üye | abstract member | Gövdesi olmayan, somut alt sınıfların tamamlamak zorunda olduğu üye. |
| somut üye | concrete member | Gövdesi yazılmış, tamamlanmış üye. |
| sanal üye | virtual member | Varsayılan bir gövdesi olan, alt sınıfın isterse ezebildiği üye. |
| ezmek (geçersiz kılmak) | override | Taban sınıftaki sanal ya da soyut bir üyeyi alt sınıfta yeniden yazmak. |
| gizlemek | hide | Alt sınıfta aynı adla ilgisiz yeni bir üye tanımlamak; taban sınıftaki üyeyi ezmez. |
| korumalı | protected | Yalnızca sınıfın kendisinin ve ondan türeyen sınıfların erişebildiği erişim düzeyi. |
| şablon metot | template method | Adımların sırasını taban sınıfta sabitleyip bazı adımları alt sınıflara bırakan kalıp. |
| kanca | hook | Varsayılanı boş olan, alt sınıfın isterse ezdiği sanal adım. |
| arayüz | interface | Uygulayan türlerin sahip olması gereken üyeleri tanımlayan sözleşme. |
| kod çözümleme kuralı | code analysis rule | Derleyicinin yanında çalışan ve CA ile başlayan kimliklerle uyarı veren denetim. |

## Özet

::: tip Özet
- Soyut sınıf, ortak kodu bir kez yazan ve değişen parçayı soyut üye olarak alt sınıflara bırakan sınıftır. Ondan `new` ile nesne üretilemez (CS0144), ama değişken, parametre ve liste türü olabilir.
- Soyut üyenin gövdesi yoktur (CS0500), yalnızca soyut sınıfta bulunabilir (CS0513), `private` olamaz (CS0621). Soyut sınıf `sealed` ya da `static` olamaz (CS0418).
- Alt sınıf soyut üyeyi `override` ile tamamlar. `override` unutulursa metot taban üyeyi gizler (CS0114) ve soyut üye eksik kalır (CS0534).
- Soyut sınıf alan, yapıcı, somut ve statik üye taşıyabilir. Ortak doğrulamayı yapıcıda bir kez yapmak, hiçbir alt sınıfın onu atlayamamasını sağlar.
- Soyut sınıfın yapıcısını `protected` yazın; `public` yapıcı yanıltıcıdır ve CA1012 kuralı onu bildirir.
- Şablon metot kalıbında taban sınıftaki sanal olmayan bir metot adımların sırasını sabitler; soyut adımları ve isteğe bağlı kancaları alt sınıflar yazar.
- Ortak veri ve kod paylaşan çeşitler için soyut sınıf, ilgisiz türlerin paylaştığı yetenekler için arayüz seçin.
- Python'da `abc.ABC` ve `@abstractmethod` aynı fikri sunar, ama eksik üye ancak nesne üretilirken, çalışma anında yakalanır.
:::

## Kaynaklar

- [Microsoft Learn: abstract (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/abstract)
- [Microsoft Learn: Abstract and Sealed Classes and Class Members](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/abstract-and-sealed-classes-and-class-members)
- [Microsoft Learn: Tutorial: Introduction to Inheritance](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/inheritance)
- [Microsoft Learn: Abstract Class Design (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/abstract-class)
- [Microsoft Learn: CA1012: Abstract types should not have public constructors](https://learn.microsoft.com/en-us/dotnet/fundamentals/code-analysis/quality-rules/ca1012)
- [Microsoft Learn: C# language specification, Classes](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/classes)
- [Microsoft Learn: interface (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/interface)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Python documentation: abc, Abstract Base Classes](https://docs.python.org/3/library/abc.html)
