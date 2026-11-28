---
title: Statik metotlar (Static Methods)
description: Statik metodun this'i olmaması ve CS0120, CS0026 hataları, nesneyi parametre olarak vermek, saf hesaplamalar, fabrika metotları ve statik yardımcı sınıflar, CS0708 ve CA1822, statik yerel fonksiyonlar (C# 8) ve statik lambdalar (C# 9) ile CS8421, CS8820, CS8821, DateTime.Now yerine TimeProvider (.NET 8) ile test edilebilirlik.
---

# Statik metotlar (Static Methods)

Statik metot (**static method**), bir nesneye değil sınıfın kendisine ait olan ve sınıf adıyla çağrılan metottur. Çalışmak için bir nesneye ihtiyaç duymaz; bu yüzden gizli `this` parametresi de yoktur. Bu sayfa bu eksikliğin derleyicide nasıl göründüğünü, statik metodun hangi işler için doğru seçim olduğunu, C#'ın yakalamayı yasaklayan statik fonksiyonlarını ve statik çağrıların test yazarken neden sorun çıkarabildiğini anlatır.

::: info Bu konuda
- `this` yok: CS0120 ve CS0026 hataları
- Nesneyi parametre olarak vermek
- İyi kullanımlar: saf hesaplamalar, fabrika metotları, yardımcı sınıflar
- `static class` için tasarım kuralları, CS0708 ve CA1822
- Statik yerel fonksiyonlar (C# 8) ve statik lambdalar (C# 9)
- Test edilebilirlik: `DateTime.Now` yerine `TimeProvider` (.NET 8)
- Statik mi, örnek mi? Bir karar akışı
:::

## `this` yok: statik metodun sınırı

[Metot](../02-core-concepts/method) sayfasında, örnek metodunun çağrıldığı nesneyi gizli bir `this` parametresiyle aldığını gördünüz. [Örnek](../02-core-concepts/instance#ornek-uyesi-mi-statik-uye-mi) sayfasında da sınıfın **dışından** yapılan iki yanlışı: `Oyuncu.Ad` (CS0120) ve `oyuncu.ToplamOyuncu` (CS0176). Aynı sınır sınıfın **içinde** de geçerlidir. Aşağıdaki statik metot, kendi sınıfının üç örnek üyesine dokunmaya çalışıyor:

```csharp
Console.WriteLine(Hesap.Ozet());

class Hesap
{
    private decimal _bakiye = 100;

    public string Rapor() => $"Bakiye: {_bakiye}";

    public static string Ozet()
    {
        decimal b = _bakiye;
        string r = Rapor();
        return this.Rapor();
    }
}
```

```text
error CS0120: An object reference is required for the non-static field, method, or property 'Hesap._bakiye'
error CS0120: An object reference is required for the non-static field, method, or property 'Hesap.Rapor()'
error CS0026: Keyword 'this' is not valid in a static property, static method, or static field initializer
```

Üç hata aynı nedenden doğar:

- **`_bakiye` (CS0120)**: Her `Hesap` nesnesinin kendi `_bakiye` alanı vardır. `Hesap.Ozet()` çağrısında hiçbir nesne yoktur; derleyici "hangi hesabın bakiyesi?" diye sorar ve "bir nesne referansı gerekiyor" der.
- **`Rapor()` (CS0120)**: Örnek metodu da aynı durumdadır. Bir örnek metodu çağırmak, ona bir `this` vermek demektir. Statik metodun verecek bir `this`'i yoktur.
- **`this` (CS0026)**: Sorunun en doğrudan hali. `this` sözcüğü statik bir metotta, statik bir özellikte ya da statik bir alanın başlatıcısında hiç kullanılamaz.

Microsoft'un belgesi kuralı tek cümleyle söyler: Statik metotlar ve özellikler, içinde bulundukları türün statik olmayan alanlarına erişemez ve herhangi bir nesnenin örnek değişkenine, o nesne bir parametre olarak açıkça verilmedikçe ulaşamaz. Cümlenin sonu çözümü de söylüyor:

```csharp
var ayse = new Hesap("Ayşe", 250);
var mert = new Hesap("Mert", 400);

Console.WriteLine(Hesap.Buyugu(ayse, mert).Rapor());
Console.WriteLine(ayse.BundanBuyukMu(mert));

class Hesap
{
    private readonly string _sahip;
    private readonly decimal _bakiye;

    public Hesap(string sahip, decimal bakiye)
    {
        _sahip = sahip;
        _bakiye = bakiye;
    }

    public string Rapor() => $"{_sahip}: {_bakiye} TL";

    public bool BundanBuyukMu(Hesap diger) => _bakiye > diger._bakiye;

    public static Hesap Buyugu(Hesap x, Hesap y) => x._bakiye >= y._bakiye ? x : y;
}
```

```text
Mert: 400 TL
False
```

- `Buyugu` statiktir, ama iki hesabı parametre olarak alır. `x._bakiye` ve `y._bakiye` yazabilir, çünkü artık hangi nesneden söz edildiği bellidir.
- `_bakiye` `private` olduğu halde okunabildi. [Örnek](../02-core-concepts/instance) sayfasında gördüğünüz gibi `private` erişim nesneye göre değil sınıfa göre belirlenir; `Buyugu` da `Hesap` sınıfının içinde yazılmıştır.
- `BundanBuyukMu` aynı karşılaştırmanın örnek metodu halidir: Bir hesap `this`, öteki parametredir. İki biçim de doğrudur. "İki hesaptan büyüğü" gibi iki nesneye eşit davranan işlemlerde statik biçim daha simetriktir; "bu hesap, şundan büyük mü?" gibi bir nesnenin bakış açısından sorulan sorularda örnek metodu daha doğal okunur.

<OopStaticMethodsReachDiagram />

Ters yön serbesttir: Bir örnek metodu, statik alanlara ve statik metotlara istediği gibi ulaşır. Statik veriler [Statik özellikler](./static-properties) sayfasında anlatılıyor.

::: tip Akılda tutun
Statik metot "hangi nesne?" sorusunun cevabını bilmez. Bir nesnenin verisine ihtiyacı varsa o nesneyi parametre olarak ister; ihtiyacı yoksa zaten statik olmaya adaydır.
:::

## İyi kullanımlar

Bir metodun statik olması, onun herhangi bir nesnenin durumuna bağlı olmadığını söyler. Bu söz üç tür metotta doğal olarak doğrudur.

### Saf hesaplamalar

[Fonksiyonel programlama](../01-introduction/functional-programming#saf-fonksiyonlar-ve-yan-etkiler) sayfasında saf fonksiyonu tanıdınız: Sonucu yalnızca parametrelerine bağlıdır ve dışarıda iz bırakmaz. Saf bir hesaplamanın bir nesneye ihtiyacı yoktur; statik metot onun doğal evidir. .NET'in `Math` sınıfı bunun bilinen örneğidir: `Math.Max(3, 5)` hiçbir nesnenin durumuna bakmaz. Kendi hesaplarınız da böyle yazılabilir:

```csharp
Console.WriteLine(Kdv.Ekle(250));
Console.WriteLine(Kdv.Ayir(300));
Console.WriteLine(Kdv.Ekle(250) == Kdv.Ekle(250));

static class Kdv
{
    public const int OranYuzde = 20;

    public static decimal Ekle(decimal net) => net * (100 + OranYuzde) / 100;

    public static decimal Ayir(decimal brut) => brut * 100 / (100 + OranYuzde);
}
```

```text
300
250
True
```

`Kdv` bir statik sınıftır (`static class`): Bütün üyeleri statiktir ve ondan nesne üretilemez. `Ekle` ve `Ayir` yalnızca parametrelerine ve bir sabite bakar; aynı girdiye her zaman aynı cevabı verirler. Son satır bunu doğrular. Böyle bir metodu test etmek için girdi verip çıktıya bakmak yeterlidir.

Statik sınıfa bir örnek üyesi eklemeye çalışırsanız derleyici izin vermez:

```csharp
Console.WriteLine(Kdv.Ekle(250));

static class Kdv
{
    public static decimal Ekle(decimal net) => net * 120 / 100;

    public decimal Oran() => 20;
}
```

```text
error CS0708: 'Oran': cannot declare instance members in a static class
```

Microsoft'un belgesi `static class` yazmanın avantajını da bu denetimde görür: Derleyici, sınıfa yanlışlıkla bir örnek üyesi eklenmediğini ve sınıftan nesne üretilmediğini garanti eder. Nesne üretme yasağının hatası (CS0712) [Sınıf](../02-core-concepts/class) sayfasında gösterildi.

### Fabrika metotları

Yapıcıyı `private` yapıp nesneyi statik bir metotla üretmeyi [Nesne örnekleme](../02-core-concepts/object-instantiation#fabrika-metotları) sayfasında gördünüz: `Sicaklik.Celsius(21)`. Bu kalıbın statik metotlarla ilgili iki yanı daha var. Fabrika metodunun adı vardır ve fabrika metodu her seferinde yeni bir nesne üretmek zorunda değildir:

```csharp
var fiyat = Para.Tl(150);
var kargo = Para.Tl(30);

Console.WriteLine(fiyat.Topla(kargo));
Console.WriteLine(Para.Usd(10));
Console.WriteLine(ReferenceEquals(Para.Tl(0), Para.Tl(0)));
Console.WriteLine(ReferenceEquals(Para.Tl(5), Para.Tl(5)));

sealed class Para
{
    private static readonly Para _sifirTl = new(0, "TL");

    public decimal Tutar { get; }
    public string Birim { get; }

    private Para(decimal tutar, string birim)
    {
        ArgumentOutOfRangeException.ThrowIfNegative(tutar);
        Tutar = tutar;
        Birim = birim;
    }

    public static Para Tl(decimal tutar) => tutar == 0 ? _sifirTl : new(tutar, "TL");

    public static Para Usd(decimal tutar) => new(tutar, "USD");

    public Para Topla(Para diger)
    {
        if (diger.Birim != Birim)
            throw new InvalidOperationException($"{Birim} ile {diger.Birim} toplanamaz.");
        return new(Tutar + diger.Tutar, Birim);
    }

    public override string ToString() => $"{Tutar} {Birim}";
}
```

```text
180 TL
10 USD
True
False
```

- `Para.Tl(150)` ve `Para.Usd(10)`, birimi adın içinde taşır. Yapıcı dışarıya açık olsaydı, `new Para(150, "TL")` gibi bir yazımda birim yanlış yazılabilirdi ("TRY", "tl"); fabrika metodunda birimi sınıfın kendisi yazar.
- `ReferenceEquals(Para.Tl(0), Para.Tl(0))` `True` döndü: İki çağrı **aynı** nesneyi verdi. `Tl` metodu sıfır tutar için her seferinde önceden üretilmiş `_sifirTl` nesnesini döndürüyor. `Para` değiştirilemez bir sınıf olduğu için bu nesneyi paylaşmak güvenlidir. Bir yapıcı bunu yapamaz: `new` her zaman yeni bir nesne üretir.
- Sıfırdan farklı tutarlarda her çağrı yeni bir nesne üretti; son satır `False`.

.NET'in kendisinde bu kalıp her yerdedir: `TimeSpan.FromMinutes(90)`, `Guid.NewGuid()`, `int.Parse("42")`. Hepsi nesne üreten statik metotlardır. Değiştirilemez sınıfların tasarımı [Değişmez sınıf](./immutable-class) sayfasında anlatılıyor.

### Yardımcı sınıflar

Microsoft'un *Framework Design Guidelines* kitabından (Cwalina ve Abrams, 2. baskı, 2008) Microsoft Learn'e aktarılan "Static Class Design" bölümü, statik sınıfları "saf nesne yönelimli tasarım ile basitlik arasında bir uzlaşma" diye tanımlar ve üç yaygın kullanım sayar: başka işlemlere kısa yol sunmak (`System.IO.File`), genişletme metotlarını barındırmak ve tam bir nesne sarmalayıcısının gereksiz olduğu yetenekler (`System.Environment`). Aynı bölümün iki kuralı şunlardır:

- **Statik sınıfları idareli kullanın.** Statik sınıflar, çerçevenin nesne yönelimli çekirdeğini destekleyen yardımcılar olarak kalmalıdır.
- **Statik sınıfları "çeşitli işler" kutusu olarak kullanmayın.**

::: warning `Yardimcilar` adlı sınıf
Projelerde zamanla `Yardimcilar`, `Utils` ya da `Ortak` adlı bir statik sınıf belirir ve içine birbiriyle ilgisi olmayan her şey girer: tarih biçimlendirme, e-posta doğrulama, KDV hesabı, dosya yolu birleştirme. Böyle bir sınıfın tek bir kavramı yoktur; [Sınıf](../02-core-concepts/class) sayfasında anlatılan uyum ölçüsünü hiç karşılamaz. Statik bir metodu, ilgili olduğu kavramın adını taşıyan küçük bir statik sınıfa koyun (`Kdv`, `EpostaAdresi`) ya da metot bir türün verisiyle çalışıyorsa onu o türün içine taşıyın.
:::

### Nesneye dokunmayan örnek metotları: CA1822

.NET'in kod çözümleyicilerinden **CA1822** ("Mark members as static"), örnek verisine erişmeyen ve örnek metodu çağırmayan bir örnek üyesi gördüğünde, onun statik yapılabileceğini söyler. Microsoft'un kural sayfasına göre kural .NET 10 ve .NET 11'de varsayılan olarak "öneri" düzeyinde açıktır; yani derleme çıktısında görünmez, düzenleyicide bir ipucu olarak görünür.

Kural sayfası iki gerekçe verir. Birincisi performanstır: Statik metot çağrıları, her çağrıda nesnenin `null` olup olmadığını denetleyen koddan kurtulur; belgeye göre bu, performansa duyarlı kodda ölçülebilir bir kazanç sağlayabilir. [Örnek metotları](./instance-methods) sayfasında bu denetimin `NullReferenceException`'ı nasıl ürettiğini gördünüz. İkincisi daha ilginçtir: Belgeye göre bazı durumlarda bir metodun nesneye hiç dokunmaması bir **doğruluk** sorunudur. `Hesap` sınıfında bakiyeyi kullanması gereken bir metot, yanlışlıkla bir parametreyi kullanıyorsa, CA1822'nin uyarısı hatanın ilk ipucu olabilir.

::: tip Akılda tutun
Statik metot, nesnenin durumuna bağlı olmayan işler içindir: saf hesaplamalar, nesne üreten fabrika metotları ve bir kavram etrafında toplanmış küçük yardımcılar. "Çeşitli işler" sınıfı kurmayın.
:::

## Statik yerel fonksiyonlar ve statik lambdalar

Bir metodun içinde tanımlanan fonksiyona yerel fonksiyon (**local function**) denir. [Metot](../02-core-concepts/method) sayfasındaki bir uyarı kutusunda, bu kursun örneklerinde dosyanın üst düzeyine yazılan `static int Kare(...)` gibi fonksiyonların aslında yerel fonksiyon olduğunu gördünüz: Derleyicinin ürettiği gizli `Main` metodunun içinde yaşarlar.

Statik olmayan bir yerel fonksiyon, içinde bulunduğu metodun yerel değişkenlerini kullanabilir. Microsoft'un belgesi buna yakalama (**capture**) der:

```csharp
int kdvYuzde = 20;

Console.WriteLine(KdvEkle(100));
kdvYuzde = 10;
Console.WriteLine(KdvEkle(100));

decimal KdvEkle(decimal tutar) => tutar * (100 + kdvYuzde) / 100;
```

```text
120
110
```

`KdvEkle` aynı argümanla iki farklı sonuç verdi, çünkü dışarıdaki `kdvYuzde` değişkenini okuyor ve değişken arada değişti. Fonksiyonun gerçek girdileri artık yalnızca parametreleri değildir. C# 8.0 (2019) bunu yasaklamanın bir yolunu getirdi: Yerel fonksiyonun önüne `static` yazmak. C# 9 (2020) aynı sözcüğü lambdalara da açtı. Aynı hesabı üç biçimde yazıp derleyelim:

```csharp
int kdvYuzde = 20;

Console.WriteLine(KdvEkle(100));
Console.WriteLine(KdvEkleStatik(100));

Func<decimal, decimal> hesapla = static tutar => tutar * (100 + kdvYuzde) / 100;

decimal KdvEkle(decimal tutar) => tutar * (100 + kdvYuzde) / 100;

static decimal KdvEkleStatik(decimal tutar) => tutar * (100 + kdvYuzde) / 100;
```

```text
error CS8820: A static anonymous function cannot contain a reference to 'kdvYuzde'.
error CS8421: A static local function cannot contain a reference to 'kdvYuzde'.
```

- Statik olmayan `KdvEkle` hatasız derlendi; `kdvYuzde`'yi yakalayabilir.
- `static` yazılan yerel fonksiyon (CS8421) ve `static` yazılan lambda (CS8820, "statik anonim fonksiyon") aynı değişkene dokunamadı.

Bir sınıfın içinde yazılan statik lambda, nesnenin alanlarına da dokunamaz, çünkü bunun için `this`'i yakalaması gerekir:

```csharp
var sepet = new Sepet(10m);
Console.WriteLine(string.Join(", ", sepet.Uygula([100m, 250m])));

class Sepet(decimal indirim)
{
    private readonly decimal _indirim = indirim;

    public IEnumerable<decimal> Uygula(List<decimal> fiyatlar) =>
        fiyatlar.Select(static fiyat => fiyat - _indirim);
}
```

```text
error CS8821: A static anonymous function cannot contain a reference to 'this' or 'base'.
```

Statik bir fonksiyonun kullanabildikleri, statik metodunkilerle aynıdır: parametreleri, sabitler (`const`) ve statik üyeler. Microsoft'un belgesi bunu açıkça sayar. Düzeltilmiş hali:

```csharp
const int KdvYuzde = 20;
decimal[] fiyatlar = [100, 250];

var kdvli = fiyatlar.Select(static f => f * (100 + KdvYuzde) / 100);
Console.WriteLine(string.Join(", ", kdvli));
Console.WriteLine(KdvEkle(100, KdvYuzde));

static decimal KdvEkle(decimal tutar, int yuzde) => tutar * (100 + yuzde) / 100;
```

```text
120, 300
120
```

Lambda, `KdvYuzde` bir sabit olduğu için onu kullanabildi. Statik yerel fonksiyon ise oranı bir parametre olarak açıkça aldı. Microsoft'un belgesi bu iki seçeneği şöyle karşılaştırır: Parametreler verinin nereden geldiğini açıkça gösterir, yakalama ise yardımcı fonksiyonun içinde bulunduğu işlemin bağlamını kullanmasını sağlar.

Statik yazmanın iki faydası vardır. Birincisi okuyana verilen bir sözdür: Bu fonksiyonun bütün girdileri parametrelerinde görünür. İkincisi, belgeye göre yakalama olmadığı için çalışma zamanının bir kapanış (**closure**) nesnesi ayırmasına gerek kalmaz; performansa duyarlı kodda istenmeyen bellek ayırmaları önlenir.

::: tip Akılda tutun
Bir yerel fonksiyonun ya da lambdanın dışarıdaki değişkenlere dokunmaması gerekiyorsa önüne `static` yazın. Derleyici, yanlışlıkla yapılan her yakalamayı hata olarak bildirir.
:::

## Test edilebilirlik: gizli statik bağımlılıklar

Statik metotların kendisi test için bir sorun değildir; `Kdv.Ekle` gibi saf bir metot test edilmesi en kolay koddur. Sorun, bir metodun **içinden** çağrılan statik üyelerin dünyaya bağlı olmasıdır. En yaygın örnek saattir. Sabah 12'den önce yüzde 20 indirim yapan bir kampanya düşünün:

```csharp
var kampanya = new SabahKampanyasi();
Console.WriteLine($"Şu an: {DateTime.Now:HH:mm}");
Console.WriteLine($"Fiyat: {kampanya.Fiyat(200m)}");

class SabahKampanyasi
{
    public decimal Fiyat(decimal liste) =>
        DateTime.Now.Hour < 12 ? liste * 80 / 100 : liste;
}
```

```text
Şu an: 19:42
Fiyat: 200
```

Bu çıktı, programın çalıştırıldığı saate bağlıdır; sabah çalıştırsaydık `160` görürdük. Sorun burada başlar: İndirimin doğru uygulandığını test etmek isteyen biri, testi sabah çalıştırmak zorundadır. `DateTime.Now` statik bir özelliktir ve gerçek saate sabit bağlıdır; `Fiyat` metodunu çağıran kod onu değiştiremez. Metodun parametre listesinde görünmeyen bu tür girdilere gizli bağımlılık (**hidden dependency**) denir.

.NET 8, bu sorun için `TimeProvider` adlı soyut bir sınıf getirdi. Microsoft'un belgesine göre `TimeProvider` zamanın bir soyutlamasıdır ve kodunuzun test edilebilir ve öngörülebilir olmasını sağlar. Saat, sınıfa dışarıdan verilir:

```csharp
var gercek = new SabahKampanyasi(TimeProvider.System);
Console.WriteLine($"Gerçek saat: {gercek.Fiyat(200m)}");

var sabah = new SabahKampanyasi(new SabitSaat(9));
var aksam = new SabahKampanyasi(new SabitSaat(18));
Console.WriteLine($"Saat 09: {sabah.Fiyat(200m)}");
Console.WriteLine($"Saat 18: {aksam.Fiyat(200m)}");

class SabahKampanyasi(TimeProvider saat)
{
    public decimal Fiyat(decimal liste) =>
        saat.GetLocalNow().Hour < 12 ? liste * 80 / 100 : liste;
}

class SabitSaat(int saat) : TimeProvider
{
    public override DateTimeOffset GetUtcNow() => new(2026, 12, 4, saat, 0, 0, TimeSpan.Zero);
    public override TimeZoneInfo LocalTimeZone => TimeZoneInfo.Utc;
}
```

```text
Gerçek saat: 200
Saat 09: 160
Saat 18: 200
```

Programı parça parça okuyalım:

- `SabahKampanyasi` artık saati yapıcıdan bir `TimeProvider` olarak alıyor ve `saat.GetLocalNow()` ile okuyor. Kampanyanın kodu, saatin nereden geldiğini bilmiyor.
- `TimeProvider.System`, .NET'in hazır verdiği ve gerçek saati okuyan nesnedir. Uygulama bunu kullanır; ilk satırın sonucu yine çalıştırılan saate bağlıdır.
- `SabitSaat`, `TimeProvider`'dan türeyen ve her zaman aynı anı söyleyen küçük bir sınıftır. `GetUtcNow` ve `LocalTimeZone` üyelerini ezer; saat dilimini UTC yaptığı için yerel saat de tam istenen saat olur. Test, sabah 9'u ve akşam 6'yı istediği an deneyebildi.

<OopStaticMethodsClockDiagram />

Gerçek projelerde `SabitSaat`'i kendiniz yazmak zorunda değilsiniz: Microsoft'un belgesine göre **Microsoft.Extensions.TimeProvider.Testing** NuGet paketindeki `FakeTimeProvider`, saati belirli bir ana ayarlamayı ve ileri sarmayı sağlar. Bağımlılıkları dışarıdan vermenin genel adı ve bunu otomatikleştiren araçlar SOLID bölümünde ele alınacak.

::: warning Değiştirilebilir statik durum, statik metodu da kirletir
`DateTime.Now` gibi dünyaya bağlı statik üyelerin yanında ikinci bir gizli bağımlılık türü daha vardır: Bir statik metodun okuyup yazdığı değiştirilebilir statik alanlar. Böyle bir metot, saf görünse bile bir önceki çağrının bıraktığı duruma bağlıdır; testlerin sırası sonucu değiştirir. Bu sorun ve iş parçacıklarıyla ilgili tehlikeleri [Statik özellikler](./static-properties) sayfasında anlatılıyor.
:::

::: tip Akılda tutun
Statik bir metot ya da özellik çağırmak, o koda sabit bir kablo çekmektir. Kablonun ucunda saat, dosya sistemi ya da değişen bir statik alan varsa, bu bağımlılığı parametre ya da yapıcıyla dışarıdan verin.
:::

## Statik metotlar ve kalıtım

Statik metotlar alıcıya göre seçilmez; bu yüzden `virtual` olamaz ve türetilmiş sınıfta ezilemezler. Bir alt sınıfta aynı adla yazılan statik metot, taban sınıftakini yalnızca gizler. Bunun gösterimi ve Python'un `@classmethod`'u ile karşılaştırması [Sınıf metotları](./class-methods) sayfasında. "Her türün kendi statik sürümü" gerektiğinde C# 11'in statik soyut arayüz üyeleri kullanılır; o da aynı sayfada anlatılıyor.

## Statik mi, örnek mi?

Yeni bir metot yazarken şu üç soruyu sırayla sorun:

<OopStaticMethodsDecisionDiagram />

| Durum | Seçim | Örnek |
| --- | --- | --- |
| Metot nesnenin alanlarını ya da örnek metotlarını kullanıyor | Örnek metodu | `hesap.ParaYatir(100)` |
| İki ya da daha çok nesneye eşit davranan bir işlem | Parametreli statik metot | `Hesap.Buyugu(a, b)` |
| Saf bir hesaplama, nesne gerekmiyor | Statik metot, gerekiyorsa küçük bir statik sınıfta | `Kdv.Ekle(250)` |
| Nesneyi adı olan bir yolla üretmek | Statik fabrika metodu | `Para.Tl(150)` |
| Türe göre farklı davranış ya da testte değiştirilebilirlik | Bir arayüzün ya da soyut sınıfın arkasında örnek metodu | `TimeProvider.GetUtcNow()` |
| Saat, dosya ya da ağ gibi dış dünyaya bağlı bir işlem | Bağımlılığı dışarıdan alan bir örnek metodu | `SabahKampanyasi(TimeProvider)` |

Sınıfın tamamını tasarlarken hangi üyelerin statik olacağı sorusu [Sınıf tasarımı](./class-design) sayfasında, bölümün diğer kararlarıyla birlikte ele alınıyor.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| statik metot | static method | Sınıfa ait, `this`'i olmayan ve sınıf adıyla çağrılan metot. |
| statik sınıf | static class | Yalnızca statik üyelerden oluşan, nesnesi üretilemeyen sınıf. |
| saf fonksiyon | pure function | Sonucu yalnızca parametrelerine bağlı olan ve yan etkisi olmayan fonksiyon. |
| fabrika metodu | factory method | Nesneyi yapıcı yerine üreten, adı olan statik metot. |
| kod çözümleyici | code analyzer | Kodu derleme sırasında inceleyip `CA1822` gibi kurallarla öneri ya da uyarı veren araç. |
| yerel fonksiyon | local function | Bir metodun içinde tanımlanan fonksiyon. |
| yakalama | capture | Bir yerel fonksiyonun ya da lambdanın dışarıdaki değişkenleri ya da `this`'i kullanması. |
| statik yerel fonksiyon | static local function | Hiçbir şeyi yakalayamayan yerel fonksiyon (C# 8). |
| statik anonim fonksiyon | static anonymous function | Hiçbir şeyi yakalayamayan lambda ya da anonim metot (C# 9). |
| kapanış | closure | Yakalanan değişkenleri taşımak için çalışma zamanının oluşturduğu nesne. |
| gizli bağımlılık | hidden dependency | Metodun parametrelerinde görünmeyen ama sonucunu etkileyen girdi: saat, dosya, statik alan. |
| zaman sağlayıcı | time provider | Saati soyutlayan `TimeProvider` sınıfı (.NET 8). |

## Özet

::: tip Özet
- Statik metodun `this`'i yoktur. Örnek alanına ya da örnek metoduna dokunmak CS0120, `this` yazmak CS0026 hatası verir.
- Bir nesnenin verisi gerekiyorsa nesneyi parametre olarak isteyin; statik metot aynı sınıftaysa o nesnenin `private` üyelerine de ulaşır.
- Statik metotların doğal kullanımları saf hesaplamalar, nesne üreten fabrika metotları ve tek bir kavram etrafında toplanmış küçük yardımcı sınıflardır. Fabrika metodu bir yapıcının aksine var olan bir nesneyi de döndürebilir.
- `static class` yalnızca statik üye içerebilir (CS0708). Statik sınıfları idareli kullanın ve "çeşitli işler" kutusuna çevirmeyin.
- CA1822, nesneye dokunmayan örnek üyelerinin statik yapılabileceğini önerir; bazen de bir hatanın ipucudur.
- `static` yerel fonksiyonlar (C# 8) ve `static` lambdalar (C# 9) hiçbir şey yakalayamaz; derleyici CS8421, CS8820 ve CS8821 hatalarıyla bunu denetler.
- `DateTime.Now` gibi dünyaya bağlı statik çağrılar gizli bağımlılıktır. .NET 8'in `TimeProvider`'ı gibi bir soyutlamayı dışarıdan vermek, kodu test edilebilir yapar.
:::

## Kaynaklar

- [Microsoft Learn: Static Classes and Static Class Members](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/static-classes-and-static-class-members)
- [Microsoft Learn: Static Class Design (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/static-class)
- [Microsoft Learn: CA1822, Mark members as static](https://learn.microsoft.com/en-us/dotnet/fundamentals/code-analysis/quality-rules/ca1822)
- [Microsoft Learn: Local functions](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/building-software/local-functions)
- [Microsoft Learn: Lambda expressions and anonymous functions](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/lambda-expressions)
- [Microsoft Learn: What is the TimeProvider class](https://learn.microsoft.com/en-us/dotnet/standard/datetime/timeprovider-overview)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
