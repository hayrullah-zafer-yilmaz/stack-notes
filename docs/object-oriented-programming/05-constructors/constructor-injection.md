---
title: Yapıcı enjeksiyonu (Constructor Injection)
description: Bağımlılıkları yapıcı parametresi olarak almak; new ve statik çağrılar yerine parametre, readonly alanlar ve null denetimi, bileşim kökünde elle bağlamak, Microsoft.Extensions.DependencyInjection ile kayıt ve çözümleme, kapsayıcının yapıcı seçme kuralı, kayıtsız bağımlılık hatası, ActivatorUtilities, birincil yapıcılı servisler, çok parametreli yapıcılar ve sahte nesnelerle test.
---

# Yapıcı enjeksiyonu (Constructor Injection)

Bir nesnenin işini yapabilmek için kullandığı başka nesnelere onun bağımlılıkları (**dependency**) denir. Yapıcı enjeksiyonu (**constructor injection**), bu bağımlılıkları sınıfın kendi içinde `new` ile üretmek yerine yapıcı parametresi olarak dışarıdan almaktır. Bu sayfa konuya yapıcının tarafından bakar: Bağımlılık alan bir yapıcı nasıl yazılır, nesneler nerede birbirine bağlanır ve .NET'in bağımlılık enjeksiyonu (**dependency injection**, DI) kapsayıcısı hangi yapıcıyı nasıl çağırır?

::: info Bu konuda
- Bağımlılığını kendisi kuran sınıfın sorunu
- Bağımlılıkları yapıcıdan almak: arayüz parametreleri, `readonly` alanlar, null denetimi
- Zorunlu ve isteğe bağlı bağımlılıklar
- Elle bağlamak: bileşim kökü (composition root)
- `Microsoft.Extensions.DependencyInjection` ile kayıt ve çözümleme
- Kapsayıcının yapıcı seçmesi, kayıtsız bağımlılık ve `ActivatorUtilities`
- Birincil yapıcılı servisler
- Çok parametreli yapıcılar ve sahte nesnelerle test
:::

## Sorun: bağımlılığını kendisi kuran sınıf

Bir kliniğin, yarın randevusu olan hastalara SMS ile hatırlatma gönderen servisini düşünün. İlk akla gelen yazımda servis ihtiyaç duyduğu her şeyi kendisi kurar:

```csharp
class HatirlatmaServisi
{
    private readonly SqlRandevuDeposu _depo = new("Host=db;Database=klinik");
    private readonly SmsGonderici _gonderici = new("KLINIK");

    public void YarinkileriHatirlat()
    {
        var yarin = DateOnly.FromDateTime(DateTime.Now).AddDays(1);
        foreach (var randevu in _depo.Tarihtekiler(yarin))
            _gonderici.Gonder(randevu.Hasta, "Yarın randevunuz var.");
    }
}
```

Sınıfın üç bağımlılığı var: bir veritabanı, bir SMS servisi ve saat. Üçü de dışarıdan görünmez. `new HatirlatmaServisi()` yazan kişi bu nesnenin veritabanına bağlanıp SMS göndereceğini bilemez; bir test de onların yerine sahtelerini koyamaz. `DateTime.Now` yüzünden sonuç, programın çalıştığı güne bağlıdır. Bu sorunlar önceki bölümlerde anlatıldı: `new` ile somut sınıfa bağlanmanın bedeli [Somut sınıf](../03-class-structure/concrete-class#somut-sınıfa-bagımlılıgın-maliyeti), `DateTime.Now` gibi gizli statik bağımlılıklar ve `TimeProvider` ise [Statik metotlar](../03-class-structure/static-methods#test-edilebilirlik-gizli-statik-bagımlılıklar) sayfasında. Çözüm her ikisinde de aynıydı: bağımlılığı yapıcıdan istemek. Şimdi bunu yapıcının gözünden ayrıntılı yazalım.

## Bağımlılıkları yapıcıdan almak

Aynı servis, bağımlılıklarını yapıcısından alacak biçimde:

```csharp
var bugun = DateOnly.FromDateTime(TimeProvider.System.GetLocalNow().DateTime);

IRandevuDeposu depo = new BellekRandevuDeposu(
[
    new Randevu("Ayşe", bugun.AddDays(1)),
    new Randevu("Mert", bugun.AddDays(3)),
    new Randevu("Can", bugun.AddDays(1)),
]);
IBildirimGonderici gonderici = new SmsGonderici(new SmsAyarlari("KLINIK"));
var servis = new HatirlatmaServisi(depo, gonderici, TimeProvider.System);

servis.YarinkileriHatirlat();

try
{
    new HatirlatmaServisi(depo, null!, TimeProvider.System);
}
catch (ArgumentNullException hata)
{
    Console.WriteLine($"{hata.GetType().Name}: {hata.Message}");
}

record Randevu(string Hasta, DateOnly Tarih);

interface IRandevuDeposu
{
    IEnumerable<Randevu> Tarihtekiler(DateOnly tarih);
}

interface IBildirimGonderici
{
    void Gonder(string alici, string mesaj);
}

class BellekRandevuDeposu(List<Randevu> randevular) : IRandevuDeposu
{
    public IEnumerable<Randevu> Tarihtekiler(DateOnly tarih) => randevular.Where(r => r.Tarih == tarih);
}

record SmsAyarlari(string Baslik);

class SmsGonderici(SmsAyarlari ayarlar) : IBildirimGonderici
{
    public void Gonder(string alici, string mesaj) => Console.WriteLine($"[{ayarlar.Baslik}] {alici}: {mesaj}");
}

class HatirlatmaServisi
{
    private readonly IRandevuDeposu _depo;
    private readonly IBildirimGonderici _gonderici;
    private readonly TimeProvider _saat;

    public HatirlatmaServisi(IRandevuDeposu depo, IBildirimGonderici gonderici, TimeProvider saat)
    {
        ArgumentNullException.ThrowIfNull(depo);
        ArgumentNullException.ThrowIfNull(gonderici);
        ArgumentNullException.ThrowIfNull(saat);

        _depo = depo;
        _gonderici = gonderici;
        _saat = saat;
    }

    public void YarinkileriHatirlat()
    {
        var yarin = DateOnly.FromDateTime(_saat.GetLocalNow().DateTime).AddDays(1);
        foreach (var randevu in _depo.Tarihtekiler(yarin))
            _gonderici.Gonder(randevu.Hasta, "Yarın randevunuz var.");
    }
}
```

```text
[KLINIK] Ayşe: Yarın randevunuz var.
[KLINIK] Can: Yarın randevunuz var.
ArgumentNullException: Value cannot be null. (Parameter 'gonderici')
```

`HatirlatmaServisi`'nin yapıcısı, yapıcı enjeksiyonunun dört alışkanlığını bir arada gösteriyor:

- **Parametre türleri soyutlamadır.** Servis `SqlRandevuDeposu`'nu ya da `SmsGonderici`'yi tanımıyor; yalnızca `IRandevuDeposu` ve `IBildirimGonderici` arayüzlerini ve .NET 8'in soyut `TimeProvider` sınıfını biliyor. Örnekte depo bellekte, ama aynı yapıcıya bir veritabanı deposu da verilebilir.
- **Bağımlılıklar `private readonly` alanlarda durur.** `readonly` bir alana yalnızca tanımında ya da yapıcıda değer verilebilir ([Alan](../02-core-concepts/field)). Yapıcıdan çıkan servis eksiksizdir ve bağımlılıkları ömrü boyunca değişmez.
- **Yapıcı `null`'ı kapıda durdurur.** `ArgumentNullException.ThrowIfNull` (.NET 6), parametre `null` ise istisna fırlatır ve parametrenin adını kendisi bulur: Mesajdaki `'gonderici'` bu yüzden doğru. Koruma ifadeleri ve diğer hazır doğrulama yardımcıları [Parametreli yapıcı](./parameterized-constructor) sayfasında. Bu denetim olmasaydı hata yapıcıda değil, ilk SMS gönderilirken bir `NullReferenceException` olarak ortaya çıkardı.
- **Yapıcı iş yapmaz.** Yalnızca denetler ve saklar. Veritabanına bağlanmak ya da mesaj göndermek metotların işidir; [Yapıcı metot](../02-core-concepts/constructor#yapıcıda-yapılmaması-gerekenler) sayfasındaki kural burada da geçerli.

`SmsGonderici`'nin de kendi bağımlılığı var: `SmsAyarlari`. Bağımlılıklar böylece bir ağaç, daha doğrusu bir nesne grafiği oluşturur ve grafiğin her düğümü bağımlılıklarını yapıcısından alır.

::: tip Akılda tutun
Bir sınıfın işini yapmak için mutlaka ihtiyaç duyduğu her nesne, türü bir soyutlama olan bir yapıcı parametresidir. Yapıcı onu `null`'a karşı denetler, `private readonly` bir alana koyar ve başka bir şey yapmaz.
:::

### Zorunlu ve isteğe bağlı bağımlılıklar

Yapıcı, nesnenin onsuz çalışamayacağı bağımlılıklar içindir. Bir bağımlılık gerçekten isteğe bağlıysa, örneğin verilmediğinde hiçbir şey yazmayan bir günlükçü, onu sonradan atanabilen bir özellikten almak da mümkündür; buna özellik enjeksiyonu (**property injection**) denir. Spring Framework belgesi de aynı ayrımı önerir: Zorunlu bağımlılıklar için yapıcıları, isteğe bağlı bağımlılıklar için ayarlayıcı (**setter**) metotları kullanmak. Özellik ve metot enjeksiyonu Dependency Injection bölümünde (Bölüm 19) ayrıntılı ele alınacak.

## Elle bağlamak: bileşim kökü

Önceki programda `HatirlatmaServisi` kendi bağımlılıklarını kurmayı bıraktı. Peki onları kim kuruyor? Programın ilk satırları: `BellekRandevuDeposu`, `SmsAyarlari`, `SmsGonderici` ve en son servisin kendisi orada `new` ile oluşturulup birbirine verildi. Bütün `new` çağrılarının toplandığı bu yerin adı bileşim köküdür (**composition root**). Mark Seemann'ın 2011 tarihli yazısındaki tanıma göre bileşim kökü, bir uygulamada modüllerin bir araya getirildiği, tercihen tek olan bir yerdir ve uygulamanın giriş noktasına olabildiğince yakın durur. Bir .NET programında bu, `Program.cs`'teki üst düzey deyimlerdir.

<OopConstructorInjectionGraphDiagram />

Bu yaklaşımın sonucu, hangi somut sınıfın kullanılacağı kararının tek bir yerde toplanmasıdır. SMS yerine e-posta göndermek isteyen kişi `HatirlatmaServisi`'ne dokunmaz; bileşim kökünde `new SmsGonderici(...)` yerine `new EpostaGonderici(...)` yazar. Küçük programlarda bu elle bağlama yeterlidir ve hiçbir kütüphane gerektirmez. Grafik büyüdükçe, örneğin onlarca servis birbirine bağlandığında, bu satırları yazmak bir kütüphaneye bırakılır.

## .NET'in DI kapsayıcısı

DI kapsayıcısı (**DI container**), her soyutlama için hangi somut türün kullanılacağını bilen ve istenen nesneyi, yapıcılarını çağırarak bağımlılıklarıyla birlikte kuran bir kütüphanedir. .NET'in kendi kapsayıcısı `Microsoft.Extensions.DependencyInjection` paketindedir. Tek dosyalı bir programa `#:package` yönergesiyle eklenir; örnekler .NET 10'da da çalışsın diye 10.0.0 sürümü kullanıldı. Aynı servisi kapsayıcıyla kuralım. Bu kez yapıcılar, ne zaman çalıştıklarını yazdırıyor:

```csharp
#:package Microsoft.Extensions.DependencyInjection@10.0.0
using Microsoft.Extensions.DependencyInjection;

var bugun = DateOnly.FromDateTime(TimeProvider.System.GetLocalNow().DateTime);

var services = new ServiceCollection();
services.AddSingleton(TimeProvider.System);
services.AddSingleton(new SmsAyarlari("KLINIK"));
services.AddSingleton<IRandevuDeposu>(new BellekRandevuDeposu(
[
    new Randevu("Ayşe", bugun.AddDays(1)),
    new Randevu("Mert", bugun.AddDays(3)),
]));
services.AddSingleton<IBildirimGonderici, SmsGonderici>();
services.AddTransient<HatirlatmaServisi>();

using ServiceProvider saglayici = services.BuildServiceProvider();

Console.WriteLine("Servis isteniyor");
var servis = saglayici.GetRequiredService<HatirlatmaServisi>();
servis.YarinkileriHatirlat();

var ikinci = saglayici.GetRequiredService<HatirlatmaServisi>();
Console.WriteLine($"Aynı servis mi? {ReferenceEquals(servis, ikinci)}");
Console.WriteLine($"Aynı gönderici mi? {ReferenceEquals(saglayici.GetRequiredService<IBildirimGonderici>(), saglayici.GetRequiredService<IBildirimGonderici>())}");

// Randevu, IRandevuDeposu, IBildirimGonderici, BellekRandevuDeposu ve SmsAyarlari önceki programdaki gibi

class SmsGonderici : IBildirimGonderici
{
    private readonly SmsAyarlari _ayarlar;

    public SmsGonderici(SmsAyarlari ayarlar)
    {
        Console.WriteLine("  SmsGonderici kuruldu");
        _ayarlar = ayarlar;
    }

    public void Gonder(string alici, string mesaj) => Console.WriteLine($"[{_ayarlar.Baslik}] {alici}: {mesaj}");
}

// HatirlatmaServisi önceki programdaki gibi; yapıcısının ilk satırı:
//     Console.WriteLine("  HatirlatmaServisi kuruldu");
```

```text
Servis isteniyor
  SmsGonderici kuruldu
  HatirlatmaServisi kuruldu
[KLINIK] Ayşe: Yarın randevunuz var.
  HatirlatmaServisi kuruldu
Aynı servis mi? False
Aynı gönderici mi? True
```

Program üç adımda çalıştı:

- **Kayıt.** `ServiceCollection` bir kayıt listesidir. `AddSingleton<IBildirimGonderici, SmsGonderici>()`, "biri `IBildirimGonderici` isterse `SmsGonderici` kur" demektir. `AddSingleton(TimeProvider.System)` ise hazır bir nesneyi kaydeder.
- **Sağlayıcı.** `BuildServiceProvider()`, kayıtlardan nesne kuran bir `ServiceProvider` üretir. Kapsayıcının kendisi budur.
- **Çözümleme.** `GetRequiredService<HatirlatmaServisi>()`, servisin yapıcısına baktı ve üç parametresini tek tek çözdü. `SmsGonderici`'yi kurabilmek için önce onun yapıcısına `SmsAyarlari`'yı verdi; çıktıda `SmsGonderici`'nin servisten önce kurulması bu yüzden. En son servisin yapıcısını çağırdı. `HatirlatmaServisi`'nin kodunda tek satır değişmedi; değişen yalnızca bileşim köküdür.

Son iki satır, kayıtta seçilen yaşam süresinin (**lifetime**) etkisini gösteriyor. `ServiceLifetime` belgesine göre `Singleton` hizmetin tek bir örneğinin, `Scoped` her kapsam (**scope**) için yeni bir örneğin, `Transient` her istendiğinde yeni bir örneğin oluşturulacağını söyler. `HatirlatmaServisi` geçici (`AddTransient`) kaydedildiği için ikinci istekte yeniden kuruldu; gönderici tekil (`AddSingleton`) olduğu için iki istek aynı nesneyi aldı. Kapsamlar ve yaşam sürelerinin tuzakları Dependency Injection bölümünde (Bölüm 19) ele alınacak.

### Kapsayıcı hangi yapıcıyı seçer?

Bir sınıfın birden çok yapıcısı varsa kapsayıcı bir seçim yapmak zorundadır. Microsoft'un belgesindeki kural şudur: Parametrelerinin türleri DI ile çözülebilen yapıcılar arasından en çok parametreli olan seçilir. Aynı sınıfı iki farklı kayıt listesiyle isteyelim:

```csharp
#:package Microsoft.Extensions.DependencyInjection@10.0.0
using Microsoft.Extensions.DependencyInjection;

var yalnizDepo = new ServiceCollection();
yalnizDepo.AddSingleton<IRandevuDeposu, BosDepo>();
yalnizDepo.AddTransient<RaporServisi>();
yalnizDepo.BuildServiceProvider().GetRequiredService<RaporServisi>();

var ikisi = new ServiceCollection();
ikisi.AddSingleton<IRandevuDeposu, BosDepo>();
ikisi.AddSingleton<IBildirimGonderici, KonsolGonderici>();
ikisi.AddTransient<RaporServisi>();
ikisi.BuildServiceProvider().GetRequiredService<RaporServisi>();

interface IRandevuDeposu { }
interface IBildirimGonderici { }
class BosDepo : IRandevuDeposu { }
class KonsolGonderici : IBildirimGonderici { }

class RaporServisi
{
    public RaporServisi() => Console.WriteLine("parametresiz yapıcı");

    public RaporServisi(IRandevuDeposu depo) => Console.WriteLine("RaporServisi(depo)");

    public RaporServisi(IRandevuDeposu depo, IBildirimGonderici gonderici) => Console.WriteLine("RaporServisi(depo, gonderici)");
}
```

```text
RaporServisi(depo)
RaporServisi(depo, gonderici)
```

İlk listede `IBildirimGonderici` kayıtlı değildi. İki parametreli yapıcı daha uzun olduğu halde çözülemediği için elendi ve kapsayıcı tek parametreli yapıcıyı seçti. İkinci listede iki parametre de çözülebildi ve en uzun yapıcı kazandı. Parametresiz yapıcı hiçbir zaman seçilmedi, çünkü her iki durumda da ondan uzun ve çözülebilen bir aday vardı.

Belgeye göre seçim belirsiz kalırsa istisna fırlatılır. `RaporServisi`'nin yalnızca `RaporServisi(IRandevuDeposu)` ve `RaporServisi(IBildirimGonderici)` yapıcıları olsaydı ve ikisi de çözülebilseydi, ikisi de bir parametreli olurdu ve hiçbiri ötekinden uzun olmazdı:

```text
Unhandled exception. System.InvalidOperationException: Unable to activate type 'RaporServisi'. The following constructors are ambiguous:
Void .ctor(IRandevuDeposu)
Void .ctor(IBildirimGonderici)
```

<OopConstructorInjectionSelectionDiagram />

Yapıcı aşırı yüklemenin genel kuralları [Yapıcı aşırı yükleme ve zincirleme](./constructor-overloading) sayfasında. DI ile kurulan bir servis için en sade yol yine de tek bir yapıcı yazmaktır: Hangi yapıcının çalışacağını okuyucu da, kapsayıcı da tahmin etmek zorunda kalmaz.

### Kayıtlı olmayan bağımlılık

Kapsayıcı bir parametreyi hiçbir yapıcıda çözemezse ne olur? `HatirlatmaServisi`'nin yalnızca deposunu kaydedip göndericisini unutalım:

```csharp
#:package Microsoft.Extensions.DependencyInjection@10.0.0
using Microsoft.Extensions.DependencyInjection;

var services = new ServiceCollection();
services.AddSingleton<IRandevuDeposu, BosDepo>();
services.AddTransient<HatirlatmaServisi>();

using var saglayici = services.BuildServiceProvider();
Console.WriteLine("Sağlayıcı hazır, servis isteniyor");
var servis = saglayici.GetRequiredService<HatirlatmaServisi>();

interface IRandevuDeposu { }
interface IBildirimGonderici { }
class BosDepo : IRandevuDeposu { }

class HatirlatmaServisi(IRandevuDeposu depo, IBildirimGonderici gonderici)
{
    public IRandevuDeposu Depo { get; } = depo;
    public IBildirimGonderici Gonderici { get; } = gonderici;
}
```

```text
Sağlayıcı hazır, servis isteniyor
Unhandled exception. System.InvalidOperationException: Unable to resolve service for type 'IBildirimGonderici' while attempting to activate 'HatirlatmaServisi'.
```

Mesaj iki şeyi söylüyor: hangi türün bulunamadığını (`IBildirimGonderici`) ve hangi türü kurarken ona ihtiyaç duyulduğunu (`HatirlatmaServisi`). Sağlayıcı sorunsuz kuruldu; hata ancak servis istendiğinde geldi. Gerçek bir uygulamada bu, hatanın günler sonra, o servisi kullanan ilk istekte ortaya çıkması demektir. `BuildServiceProvider(new ServiceProviderOptions { ValidateOnBuild = true })` ile aynı program, sağlayıcı kurulurken durdu: Aynı mesaj bu kez bir `AggregateException` içinde geldi ve "Sağlayıcı hazır" satırı hiç yazılmadı.

::: warning Kapsayıcıyı servisin içine taşımayın
Bir bağımlılığı yapıcıdan almak yerine servise `IServiceProvider` verip ihtiyaç duyduğunu `GetService` ile istemek kolay görünür. Bu yazımın adı servis bulucudur (**service locator**) ve Microsoft'un DI kılavuzu ondan kaçınmayı söyler: DI kullanabileceğiniz yerde örnek almak için `GetService` çağırmayın. Servis bulucu, yapıcının listelediği bağımlılıkları yeniden gizler: Sınıfın neye ihtiyaç duyduğu yine ancak kodu okunarak anlaşılır ve eksik kayıt ancak o satır çalıştığında ortaya çıkar. Seemann'ın yazısı da kapsayıcıya yalnızca bileşim kökünden başvurulmasını önerir.
:::

### `ActivatorUtilities`: verilen ve çözülen argümanları karıştırmak

Bazen bir nesnenin bazı argümanları kapsayıcıda değildir; çağıran kod onları o an bilir. Örneğin her rapor farklı bir başlık alır, ama depo kapsayıcıdan gelmelidir. `ActivatorUtilities.CreateInstance`, belgesindeki tanımıyla bir türü, argümanların bir kısmı doğrudan, bir kısmı bir `IServiceProvider`'dan gelecek biçimde oluşturur. Türün kendisinin kayıtlı olması da gerekmez:

```csharp
#:package Microsoft.Extensions.DependencyInjection@10.0.0
using Microsoft.Extensions.DependencyInjection;

var services = new ServiceCollection();
services.AddSingleton<IRandevuDeposu, BellekRandevuDeposu>();
using var saglayici = services.BuildServiceProvider();

var haftalik = ActivatorUtilities.CreateInstance<RaporOlusturucu>(saglayici, "Haftalık rapor");
var aylik = ActivatorUtilities.CreateInstance<RaporOlusturucu>(saglayici, "Aylık rapor");
Console.WriteLine(haftalik.Olustur());
Console.WriteLine(aylik.Olustur());

interface IRandevuDeposu
{
    int Sayi { get; }
}

class BellekRandevuDeposu : IRandevuDeposu
{
    public int Sayi => 12;
}

class RaporOlusturucu(IRandevuDeposu depo, string baslik)
{
    public string Olustur() => $"{baslik}: {depo.Sayi} randevu";
}
```

```text
Haftalık rapor: 12 randevu
Aylık rapor: 12 randevu
```

`RaporOlusturucu` kayıtlı değil. `CreateInstance` yapıcısına baktı: `string` parametresini verilen argümanla, `IRandevuDeposu` parametresini sağlayıcıdan doldurdu. Yapıcının parametre sırasını `(string baslik, IRandevuDeposu depo)` olarak değiştirdiğimizde de aynı çıktı geldi; verilen argümanlar sıraya göre değil, türe göre eşleştirildi.

## Birincil yapıcılarla servisler

C# 12'nin birincil yapıcıları, bağımlılık alan servisleri çok kısaltır; kuralları [Birincil ve ikincil yapıcılar](./primary-constructor) sayfasında. Ama bir farkı unutmamak gerekir: Birincil yapıcı parametreleri `readonly` değildir ve sınıfın içinden değiştirilebilir:

```csharp
var servis = new HatirlatmaServisi(new KonsolGonderici());
servis.Gonder("Ayşe");
servis.Bozuk();
servis.Gonder("Mert");

interface IBildirimGonderici { void Gonder(string alici, string mesaj); }

class KonsolGonderici : IBildirimGonderici
{
    public void Gonder(string alici, string mesaj) => Console.WriteLine($"{alici}: {mesaj}");
}

class HatirlatmaServisi(IBildirimGonderici gonderici)
{
    public void Gonder(string hasta) => gonderici.Gonder(hasta, "Yarın randevunuz var.");

    public void Bozuk() => gonderici = null!;
}
```

```text
Ayşe: Yarın randevunuz var.
Unhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.
   at HatirlatmaServisi.Gonder(String hasta)
```

`Bozuk` metodu yakalanan parametreye `null` atadı ve derleyici buna hiçbir şey demedi. Bağımlılığı değişmez tutmak ve `null` denetimini yapıcıda yapmak istiyorsanız, parametreyi açık bir `readonly` alana aktarın: `private readonly IBildirimGonderici _gonderici = gonderici ?? throw new ArgumentNullException(nameof(gonderici));`. Bu alana bir metotta değer atamayı denediğimizde derleyici durdu: `error CS0191: A readonly field cannot be assigned to (except in a constructor or init-only setter of the type in which the field is defined or a variable initializer)`. Bu düzende metotlarda parametreyi değil, yalnızca `_gonderici` alanını kullanın. Bir metotta `gonderici` yazarsanız derleyici parametreyi de gizli bir alanda saklar ve aynı bağımlılığın iki kopyası oluşur. Başlatıcı `?? throw` içerdiği için CS9124 uyarısı da gelmez; bu tuzak [Birincil ve ikincil yapıcılar](./primary-constructor#readonly-alana-aktarmak-servisler) sayfasında gösterildi. Kısa servislerde birincil yapıcı, `readonly` güvencesi istenen ya da doğrulama yapan servislerde açık alanlar daha doğru seçimdir.

## Çok parametreli yapıcı: bir uyarı işareti

Yapıcı enjeksiyonunun bir yan etkisi, sınıfın bütün bağımlılıklarını tek satırda görünür kılmasıdır. Bazen o satır uzar:

```csharp
public SiparisServisi(
    ISiparisDeposu siparisler, IMusteriDeposu musteriler, IStokServisi stok,
    IOdemeServisi odeme, IFaturaOlusturucu fatura, IKargoServisi kargo,
    IBildirimGonderici bildirim, IIndirimHesaplayici indirim, TimeProvider saat)
```

Dokuz bağımlılık, dokuz ayrı işbirlikçi demektir. Microsoft'un DI kılavuzu bunu açıkça bir işaret sayar: Bir sınıfın çok sayıda enjekte edilmiş bağımlılığı varsa, bu sınıfın fazla sorumluluk taşıdığının ve tek sorumluluk ilkesini çiğnediğinin işareti olabilir. Kılavuz, sorumlulukların bir kısmını yeni sınıflara taşımayı önerir. Spring Framework belgesi de çok sayıda yapıcı argümanını kötü bir kod kokusu (**code smell**) olarak anar. Sorunun kaynağı yapıcı değil, sınıftır: Yapıcı enjeksiyonu yalnızca onu görünür kılar. Ödeme, fatura ve kargo birlikte değişen bir akışsa onları kendi sınıfına toplamak, `SiparisServisi`'nin parametre listesini de kısaltır. Yükü fazla bir sınıfı bölmek [Sınıfın sorumluluğu](../03-class-structure/class-responsibility#yuku-fazla-bir-sınıfı-bolmek) sayfasında gösterildi; ilkenin kendisi SOLID bölümünde (Bölüm 16) ele alınacak.

::: warning Uzun yapıcıyı gizlemek sorunu çözmez
Dokuz parametreyi bir "ayarlar" nesnesine sarmak ya da bir kısmını özellik enjeksiyonuna taşımak listeyi kısaltır, ama sınıfın dokuz şeye bağımlı olduğu gerçeğini değiştirmez; yalnızca görünmez kılar. Parametre listesi uzadığında ilk soru "bunu nasıl kısaltırım?" değil, "bu sınıf kaç iş yapıyor?" olmalıdır.
:::

## Test: sahte nesneleri elle vermek

Yapıcı enjeksiyonunun en somut kazancı testtedir. Birim testinde kapsayıcıya gerek yoktur: Test, bileşim kökünün işini kendisi yapar ve gerçek bağımlılıklar yerine sahtelerini verir. Aşağıdaki kodu, ilk programdaki `HatirlatmaServisi`, `Randevu`, arayüzler ve `BellekRandevuDeposu` ile birlikte çalıştırdık:

```csharp
var saat = new SabitSaat(new DateTimeOffset(2026, 12, 5, 9, 0, 0, TimeSpan.Zero));
var depo = new BellekRandevuDeposu(
[
    new Randevu("Ayşe", new DateOnly(2026, 12, 6)),
    new Randevu("Mert", new DateOnly(2026, 12, 8)),
]);
var sahte = new SahteGonderici();

var servis = new HatirlatmaServisi(depo, sahte, saat);
servis.YarinkileriHatirlat();

Dogrula(sahte.Gonderilenler.Count == 1, "yalnızca bir hatırlatma gönderildi");
Dogrula(sahte.Gonderilenler[0] == "Ayşe", "hatırlatma yarınki hastaya gitti");

static void Dogrula(bool kosul, string aciklama) =>
    Console.WriteLine($"{(kosul ? "✓" : "✗")} {aciklama}");

class SahteGonderici : IBildirimGonderici
{
    public List<string> Gonderilenler { get; } = [];

    public void Gonder(string alici, string mesaj) => Gonderilenler.Add(alici);
}

class SabitSaat(DateTimeOffset an) : TimeProvider
{
    public override DateTimeOffset GetUtcNow() => an;
    public override TimeZoneInfo LocalTimeZone => TimeZoneInfo.Utc;
}
```

```text
✓ yalnızca bir hatırlatma gönderildi
✓ hatırlatma yarınki hastaya gitti
```

`SahteGonderici` hiçbir yere SMS göndermez, kime gönderileceğini bir listeye yazar. `SabitSaat`, [Statik metotlar](../03-class-structure/static-methods#test-edilebilirlik-gizli-statik-bagımlılıklar) sayfasındaki gibi her zaman aynı anı söyleyen bir `TimeProvider`'dır; test bu yüzden hangi gün çalıştırılırsa çalıştırılsın aynı sonucu verir. Gerçek bir projede `Dogrula` yerine xUnit gibi bir test çatısının denetimleri kullanılır, ama düzen aynıdır: sahteleri kur, yapıcıya ver, sonucu sahtelerin üzerinden denetle.

::: tip Akılda tutun
Yapıcı enjeksiyonunda bütün bağlantılar tek bir yerde, bileşim kökünde kurulur. Uygulama orada gerçek nesneleri, test ise sahtelerini verir; sınıfın kendisi hiçbir zaman değişmez.
:::

## Java ve Python

Spring Framework belgesine göre Spring ekibi genellikle yapıcı enjeksiyonunu savunur, çünkü bu yol bileşenleri değişmez nesneler olarak yazmayı sağlar ve zorunlu bağımlılıkların `null` olmamasını güvenceye alır. Python'un standart kütüphanesinde bir DI kapsayıcısı yoktur; bağımlılıklar çoğunlukla `__init__` parametresi olarak elle verilir ve testte sahteler de aynı yoldan geçer.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| bağımlılık | dependency | Bir nesnenin işini yapmak için kullandığı başka bir nesne. |
| yapıcı enjeksiyonu | constructor injection | Bağımlılıkları yapıcı parametresi olarak dışarıdan almak. |
| özellik enjeksiyonu | property injection | İsteğe bağlı bir bağımlılığı sonradan atanan bir özellikten almak. |
| bileşim kökü | composition root | Nesne grafiğinin kurulup bağlandığı, giriş noktasına yakın tek yer. |
| DI kapsayıcısı | DI container | Kayıtlara bakarak nesneleri yapıcılarını çağırıp bağımlılıklarıyla birlikte kuran kütüphane. |
| yaşam süresi | lifetime | Kapsayıcının bir servis için ne zaman yeni örnek üreteceği: `Singleton`, `Scoped`, `Transient`. |
| servis bulucu | service locator | Bağımlılıkları yapıcıdan almak yerine bir kapsayıcıdan isteyen, önerilmeyen yazım. |
| sahte nesne | fake | Testte gerçek bağımlılığın yerine verilen, davranışı denetlenebilen basit uygulama. |
| kod kokusu | code smell | Kodda daha derin bir tasarım sorununa işaret eden belirti. |

## Özet

::: tip Özet
- Bağımlılığını `new` ile ya da `DateTime.Now` gibi statik üyelerle kendisi kuran sınıf, onları gizler ve test edilemez hale gelir.
- Yapıcı enjeksiyonunda zorunlu bağımlılıklar, türü bir soyutlama olan yapıcı parametreleridir. Yapıcı onları `ArgumentNullException.ThrowIfNull` ile denetler ve `private readonly` alanlarda saklar. İsteğe bağlı bağımlılıklar için özellik enjeksiyonu vardır.
- Bütün `new` çağrıları giriş noktasına yakın tek bir yerde, bileşim kökünde toplanır. Küçük programlarda elle bağlamak yeterlidir.
- `Microsoft.Extensions.DependencyInjection`'da servisler `ServiceCollection`'a `AddSingleton`, `AddScoped` ya da `AddTransient` ile kaydedilir, `BuildServiceProvider` ve `GetRequiredService` ile çözülür.
- Kapsayıcı, parametreleri çözülebilen yapıcılar arasından en uzununu seçer; eşit uzunlukta iki aday kalırsa istisna fırlatır. Kayıtsız bir bağımlılık `Unable to resolve service for type ...` hatası verir; `ValidateOnBuild` bunu başlangıca çeker.
- `ActivatorUtilities.CreateInstance`, verilen argümanlarla kapsayıcıdan çözülenleri türe göre karıştırır.
- Birincil yapıcı parametreleri `readonly` değildir; değişmez bağımlılık için açık `readonly` alan kullanın.
- Çok parametreli bir yapıcı, sınıfın fazla iş yaptığının işaretidir. Test, sahte nesneleri yapıcıya elle verir.
:::

## Kaynaklar

- [Microsoft Learn: Dependency injection in .NET](https://learn.microsoft.com/en-us/dotnet/core/extensions/dependency-injection/overview)
- [Microsoft Learn: Dependency injection guidelines](https://learn.microsoft.com/en-us/dotnet/core/extensions/dependency-injection/guidelines)
- [Microsoft Learn: ServiceLifetime Enum](https://learn.microsoft.com/en-us/dotnet/api/microsoft.extensions.dependencyinjection.servicelifetime)
- [Microsoft Learn: ActivatorUtilities.CreateInstance Method](https://learn.microsoft.com/en-us/dotnet/api/microsoft.extensions.dependencyinjection.activatorutilities.createinstance)
- [Microsoft Learn: ArgumentNullException.ThrowIfNull Method](https://learn.microsoft.com/en-us/dotnet/api/system.argumentnullexception.throwifnull)
- [Mark Seemann: Composition Root (2011)](https://blog.ploeh.dk/2011/07/28/CompositionRoot/)
- [Spring Framework: Dependency Injection](https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html)
