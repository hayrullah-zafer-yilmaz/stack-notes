---
title: Yapıcı metot (Constructor)
description: Yapıcının görevi ve yazım kuralları, derleyicinin verdiği parametresiz yapıcı ve ne zaman kaybolduğu, parametreli yapıcılarda doğrulama, birden çok yapıcı ve this ile zincirleme, C# 12 birincil yapıcıları ve tuzakları, statik yapıcılar ve TypeInitializationException.
---

# Yapıcı metot (Constructor)

Bir nesne `new` ile üretildiği anda çalışan özel metoda yapıcı (**constructor**) denir. Yapıcının tek bir görevi vardır: yeni nesneyi kullanılmaya hazır, geçerli bir başlangıç durumuna getirmek. İyi yazılmış bir yapıcıdan çıkan her nesneye, programın geri kalanı hiç denetlemeden güvenebilir.

Yapıcıyla ilk kez [Nesne yönelimli programlama](../01-introduction/object-oriented-programming) ve [Sınıf tabanlı programlama](../01-introduction/class-based-programming) konularında karşılaştınız. Bu sayfa yapıcıları daha yakından ele alıyor: derleyicinin sizin yerinize yazdığı yapıcıyı, birden çok yapıcının birbirini nasıl çağırdığını, C# 12'nin birincil yapıcılarını ve sınıfın kendisini hazırlayan statik yapıcıyı.

::: info Bu konuda
- Yapıcı nedir, ne zaman çalışır ve nasıl yazılır?
- Derleyicinin verdiği parametresiz yapıcı ve ne zaman kaybolduğu
- Parametreli yapıcılar ve doğrulama
- Birden çok yapıcı ve `this(...)` ile zincirleme
- Birincil yapıcılar (C# 12) ve tuzakları
- Statik yapıcılar
- Yapıcıda yapılmaması gerekenler
:::

## Yapıcı ne zaman çalışır?

`new Urun("Kalem", 25m)` yazdığınızda arka planda kabaca üç şey olur:

1. Çalışma zamanı, bellekte yeni nesne için yer ayırır ve bütün alanları varsayılan değerlerle (sayılar için 0, referanslar için `null`, `bool` için `false`) doldurur.
2. Yapıcı, verdiğiniz argümanlarla çalışır ve alanlara gerçek değerlerini verir.
3. `new` ifadesi, hazır nesneye giden referansı geri verir; siz onu bir değişkene atarsınız.

Bu adımların ayrıntısı, özellikle bellekte neler olduğu [Nesne örnekleme](./object-instantiation) konusunda, alan başlatıcıların ve nesne başlatıcıların hangi sırayla çalıştığı ise [Nesne başlatma](./object-initialization) konusunda anlatılıyor. Bu sayfa ikinci adıma, yapıcının kendisine odaklanıyor.

Yapıcının yazım kuralları kısadır:

- Adı, sınıfın adıyla aynıdır.
- Dönüş tipi yoktur; `void` bile yazılmaz. Yapıcı bir değer döndürmez, nesneyi hazırlar.
- Diğer metotlar gibi parametre alabilir ve aşırı yüklenebilir; bir sınıfın birden çok yapıcısı olabilir.
- Doğrudan çağrılamaz. Yalnızca `new` ile ya da başka bir yapıcıdan çalıştırılır.

## Derleyicinin verdiği yapıcı

Hiç yapıcı yazmadığınız bir sınıftan da nesne üretebilirsiniz:

```csharp
var not1 = new Not();
Console.WriteLine($"'{not1.Baslik}', {not1.Oncelik}, {not1.Etiket ?? "null"}");

class Not
{
    public string Baslik = "Başlıksız";
    public int Oncelik;
    public string? Etiket;
}
```

```text
'Başlıksız', 0, null
```

`Not` sınıfında yapıcı yok, ama `new Not()` çalıştı. Microsoft'un belgesine göre bir sınıfta hiç örnek yapıcısı yazılmamışsa, C# ona parametresiz bir yapıcı verir. Bu yapıcı alanlara yalnızca başlatıcılarında yazan değerleri verir: `Baslik` için `"Başlıksız"`. Başlatıcısı olmayan alanlar varsayılan değerlerinde kalır: `Oncelik` 0, `Etiket` `null`. (Örnekte alanları kısa olsun diye `public` yazdık; gerçek kodda alanlar `private` olur, [Alan](./field) konusuna bakın.)

Bu yapıcı bir hediye gibidir, ama koşullu bir hediye. Sınıfa kendi yapıcınızı eklediğiniz anda geri alınır:

```csharp
var not1 = new Not();  // ✗ CS7036

class Not
{
    public string Baslik;

    public Not(string baslik)
    {
        Baslik = baslik;
    }
}
```

```text
error CS7036: There is no argument given that corresponds to the required parameter 'baslik' of 'Not.Not(string)'
```

Sınıfa parametreli bir yapıcı yazdınız. Derleyici bunu "bu sınıfın nesnesi bir başlık olmadan oluşturulmamalı" diye okur ve parametresiz yapıcıyı artık vermez. `new Not()` yazan her satır derleme hatası alır. Bu bir hata değil, istenen davranıştır: başlıksız not oluşturmanın yolu kapanmıştır. Parametresiz oluşturmaya da izin vermek istiyorsanız, o yapıcıyı kendiniz yazarsınız.

::: warning Var olan bir sınıfa yapıcı eklemek kodu kırabilir
Projede `new Not()` yazan on yer varsa ve siz `Not` sınıfına parametreli bir yapıcı eklerseniz, on yerin hepsi birden derlenmez hale gelir. Ortak kullanılan bir sınıfa yapıcı eklerken, eski kullanımı korumak isteyip istemediğinize karar verin. Korumak istiyorsanız parametresiz yapıcıyı da açıkça yazın.
:::

## Parametreli yapıcılar ve doğrulama

Yapıcının asıl gücü, geçersiz bir nesnenin hiç doğmamasını sağlamasıdır. Bunu [Sınıf tabanlı programlama](../01-introduction/class-based-programming) konusunda `Kitap` sınıfıyla gördünüz: Ad boşsa yapıcı bir istisna fırlatır, `new` hiçbir zaman bir nesne döndürmez ve programda "adı boş kitap" diye bir şey var olamaz.

Bu düşünceyi bir adım ileri götürelim. Bir nesnenin **her zaman** doğru olması gereken kurallarına değişmez koşul (**invariant**) ya da sınıf değişmezi denir: "Dikdörtgenin eni ve boyu pozitiftir", "Hesabın sahibi boş değildir" gibi. [Sınıf](./class) ve [Durum](./state) konuları bu kavramı ayrıntılı anlatıyor. Yapıcı, bu kuralların ilk kez sağlandığı yerdir. Yapıcıdan geçerli bir nesne çıkar, metotlar da onu geçerli tutarsa, nesne hayatı boyunca geçersiz bir duruma düşmez.

## Birden çok yapıcı ve zincirleme

Bir dikdörtgeni üç biçimde oluşturmak isteyebilirsiniz: hiçbir şey vermeden (birim kare), tek bir kenarla (kare) ya da en ve boyla. Üç ayrı yapıcı yazıp her birine aynı doğrulamayı kopyalamak yerine, yapıcılar birbirini `this(...)` ile çağırabilir. Buna **yapıcı zincirleme** (**constructor chaining**) denir:

```csharp
var a = new Dikdortgen();
Console.WriteLine(a);

var b = new Dikdortgen(4);
Console.WriteLine(b);

var c = new Dikdortgen(3, 5);
Console.WriteLine(c);

class Dikdortgen
{
    public double En { get; }
    public double Boy { get; }

    public Dikdortgen() : this(1)
    {
        Console.WriteLine("  3) parametresiz yapıcının gövdesi");
    }

    public Dikdortgen(double kenar) : this(kenar, kenar)
    {
        Console.WriteLine("  2) kare yapıcısının gövdesi");
    }

    public Dikdortgen(double en, double boy)
    {
        if (en <= 0 || boy <= 0)
            throw new ArgumentOutOfRangeException(nameof(en), "Kenarlar pozitif olmalı.");

        En = en;
        Boy = boy;
        Console.WriteLine("  1) asıl yapıcının gövdesi");
    }

    public override string ToString() => $"{En} x {Boy}";
}
```

```text
  1) asıl yapıcının gövdesi
  2) kare yapıcısının gövdesi
  3) parametresiz yapıcının gövdesi
1 x 1
  1) asıl yapıcının gövdesi
  2) kare yapıcısının gövdesi
4 x 4
  1) asıl yapıcının gövdesi
3 x 5
```

Yapıcının başlığından sonra gelen `: this(...)` kısmına **yapıcı başlatıcısı** (**constructor initializer**) denir. "Gövdeme girmeden önce, bu sınıfın şu argümanları alan yapıcısını çalıştır" anlamına gelir.

- `new Dikdortgen()` parametresiz yapıcıyı seçer. O, gövdesine girmeden önce `this(1)` ile kare yapıcısını çağırır. Kare yapıcısı da `this(kenar, kenar)` ile asıl yapıcıyı çağırır.
- Zincirin en sonundaki asıl yapıcı **ilk** çalışır: doğrulamayı yapar ve özellikleri atar. Sonra kontrol geri döner ve önce kare yapıcısının, en son da parametresiz yapıcının gövdesi çalışır. Çıktıdaki 1, 2, 3 sırası bunu gösteriyor.
- `new Dikdortgen(3, 5)` doğrudan asıl yapıcıyı çağırdığı için yalnızca bir satır yazılır.

Sonuç olarak doğrulama tek bir yerde durur. İleride "kenarlar 1000'den büyük olamaz" diye yeni bir kural eklerseniz, onu yalnızca asıl yapıcıya yazarsınız ve üç oluşturma yolu da kuralı otomatik olarak uygular.

<OopConstructorChainingDiagram />

Bir sınıf başka bir sınıftan türetildiğinde, yapıcı `this(...)` yerine `base(...)` ile üst sınıfın yapıcısını da çağırabilir. Bu konu kalıtım bölümünde ele alınacak.

::: tip Akılda tutun
Asıl işi ve doğrulamayı en çok parametre alan tek bir yapıcıya koyun. Diğer yapıcılar eksik değerleri tamamlayıp `this(...)` ile ona devretsin.
:::

## Birincil yapıcılar (C# 12)

C# 12 (Kasım 2023), yapıcı parametrelerini sınıfın adının hemen yanına yazmanıza izin veren **birincil yapıcıları** (**primary constructor**) getirdi. Aynı `Dikdortgen` sınıfı bu yazımla çok daha kısa olur:

```csharp
var kare = new Dikdortgen(4);
Console.WriteLine($"{kare.En} x {kare.Boy}, alan {kare.Alan()}");

var hatali = new Dikdortgen(-2, 3);

class Dikdortgen(double en, double boy)
{
    public double En { get; } = en > 0 ? en : throw new ArgumentOutOfRangeException(nameof(en), "En pozitif olmalı.");
    public double Boy { get; } = boy > 0 ? boy : throw new ArgumentOutOfRangeException(nameof(boy), "Boy pozitif olmalı.");

    public Dikdortgen(double kenar) : this(kenar, kenar)
    {
    }

    public double Alan() => En * Boy;
}
```

```text
4 x 4, alan 16
Unhandled exception. System.ArgumentOutOfRangeException: En pozitif olmalı. (Parameter 'en')
   at Dikdortgen..ctor(Double en, Double boy) in ...
```

- `class Dikdortgen(double en, double boy)` satırı, iki parametreli bir yapıcı tanımlar. Bu parametreler sınıfın gövdesinin her yerinde kullanılabilir.
- `En` ve `Boy` özellikleri, başlatıcılarında bu parametreleri kullanır. Başlatıcıdaki `koşul ? değer : throw ...` ifadesi, değer geçersizse istisna fırlatır; böylece doğrulama birincil yapıcıda da yapılabilir.
- Tek kenar alan ek yapıcı, `this(kenar, kenar)` ile birincil yapıcıyı çağırır. Bu çağrı zorunludur: Microsoft'un belgesine göre birincil yapıcısı olan bir sınıfta açıkça yazılan her yapıcı, `this(...)` ile birincil yapıcıyı çağırmak zorundadır. Bu sayede parametrelerin her zaman bir değeri olur. Çağrıyı unutursanız derleyici reddeder: `error CS8862: A constructor declared in a type with parameter list must have 'this' constructor initializer.`
- Hata mesajındaki `Dikdortgen..ctor`, .NET'in yapıcılar için kullandığı iç addır.

Birincil yapıcı parametrelerinin `record` tiplerinden önemli bir farkı vardır: Sıradan bir `class`'ta bu parametreler dışarıya açık özelliğe dönüşmez. `kare.en` yazamazsınız; dışarıya açmak istediğiniz değeri yukarıdaki gibi bir özelliğe kendiniz atarsınız. Otomatik özellik yalnızca `record` tiplerinde üretilir.

::: warning Birincil yapıcı parametresi bir alan değildir, ama alan gibi davranabilir
Bir parametreyi hem bir özelliği başlatmak için hem de bir metodun içinde kullanırsanız, aynı değerin iki ayrı kopyası oluşur:

```csharp
var s = new Sayac(10);
s.Artir();
s.Artir();
Console.WriteLine($"Baslangic: {s.Baslangic}, Deger: {s.Deger}");

class Sayac(int baslangic)
{
    public int Baslangic { get; } = baslangic;

    public int Deger => baslangic;

    public void Artir() => baslangic++;
}
```

```text
Baslangic: 10, Deger: 12
```

`Baslangic` özelliği nesne oluşturulurken parametrenin o anki değerini (10) kopyaladı. `Artir` ve `Deger` ise parametrenin kendisini kullandığı için derleyici onu gizli bir alanda sakladı ve `Artir` bu gizli alanı artırdı. Sonuçta aynı adı taşıyan iki ayrı değer var: biri 10, biri 12. Program derlenirken derleyici bu durumu bir uyarıyla bildirir: `warning CS9124: Parameter 'int baslangic' is captured into the state of the enclosing type and its value is also used to initialize a field, property, or event.` Bu uyarıyı görmezden gelmeyin: Ya her yerde özelliği kullanın ya da açık bir `private` alan tanımlayın. Uyarının gelmemesi de iki kopya olmadığını göstermez: Derleyici yalnızca başlatıcı parametrenin kendisi olduğunda (`= baslangic`) uyarır. `= baslangic * 2` ya da `= Math.Max(0, baslangic)` yazılsaydı iki kopya yine oluşurdu, ama uyarı gelmezdi.
:::

Birincil yapıcı, birkaç değeri alıp saklayan kısa sınıflar için idealdir. Yapıcıda birden çok adımlı bir doğrulama ya da hazırlık gerekiyorsa, klasik yapıcı ne olduğunu daha açık gösterir.

## Statik yapıcılar

Şimdiye kadarki yapıcılar her nesne için bir kez çalışan **örnek yapıcılarıydı** (**instance constructor**). Bazen hazırlanması gereken şey tek bir nesne değil, sınıfın kendisidir: bütün nesnelerin paylaşacağı bir tablo, bir ayar, bir önbellek. Bunun için **statik yapıcı** (**static constructor**) kullanılır:

```csharp
Console.WriteLine("Program başladı");

var dolar = new Doviz("USD", 100m);
var euro = new Doviz("EUR", 50m);

Console.WriteLine(dolar.TlKarsiligi());
Console.WriteLine(euro.TlKarsiligi());

class Doviz
{
    private static readonly Dictionary<string, decimal> _kurlar;

    private readonly string _kod;
    private readonly decimal _tutar;

    static Doviz()
    {
        Console.WriteLine("Statik yapıcı: kur tablosu yükleniyor");
        _kurlar = new() { ["USD"] = 34.50m, ["EUR"] = 37.25m };
    }

    public Doviz(string kod, decimal tutar)
    {
        Console.WriteLine($"Örnek yapıcı: {kod}");
        _kod = kod;
        _tutar = tutar;
    }

    public string TlKarsiligi() => $"{_tutar} {_kod} = {_tutar * _kurlar[_kod]} TL";
}
```

```text
Program başladı
Statik yapıcı: kur tablosu yükleniyor
Örnek yapıcı: USD
Örnek yapıcı: EUR
100 USD = 3450,00 TL
50 EUR = 1862,50 TL
```

Kurlar örnek amaçlı uydurulmuş sabit değerlerdir. Çıktıda üç şeye dikkat edin:

- Statik yapıcı program başlarken değil, `Doviz` sınıfı **ilk kez kullanılmadan hemen önce** çalıştı: "Program başladı" yazısından sonra, ilk `new Doviz(...)` çağrısında.
- Statik yapıcı **yalnızca bir kez** çalıştı. İkinci nesne oluşturulurken yalnızca örnek yapıcısı çalıştı.
- Statik yapıcı, örnek yapıcısından önce çalıştı. İlk nesnenin yapıcısı çalıştığında kur tablosu çoktan hazırdı.

<OopConstructorStaticOnceDiagram />

Microsoft'un belgesi statik yapıcıların kurallarını şöyle sayar: Erişim belirleyici ve parametre almazlar, bir sınıfın en fazla bir statik yapıcısı olur, doğrudan çağrılamazlar ve ne zaman çalışacaklarını siz değil çalışma zamanı belirler. `static readonly` bir alana da yalnızca tanımında ya da statik yapıcıda değer verilebilir; `_kurlar` bu yüzden statik yapıcıda dolduruldu.

::: warning Statik yapıcıdaki hata sınıfı kullanılmaz hale getirir
Statik yapıcı bir istisna fırlatırsa, .NET onu `TypeInitializationException` içine sarar. Daha kötüsü, belgeye göre çalışma zamanı statik yapıcıyı ikinci kez denemez; sınıf, uygulama boyunca başlatılmamış kalır. Aşağıdaki sınıf, döviz kurunu bir ortam değişkeninden okumaya çalışıyor, ama değişken tanımlı değil:

```csharp
try
{
    var d = new Doviz("USD");
}
catch (Exception hata)
{
    Console.WriteLine(hata.GetType().Name);
    Console.WriteLine(hata.Message);
    Console.WriteLine(hata.InnerException?.Message);
}

try
{
    var d = new Doviz("EUR");
}
catch (Exception hata)
{
    Console.WriteLine(hata.GetType().Name);
}

class Doviz
{
    private static readonly decimal _kur;

    static Doviz()
    {
        _kur = decimal.Parse(Environment.GetEnvironmentVariable("USD_KURU") ?? throw new InvalidOperationException("USD_KURU tanımlı değil."));
    }

    public Doviz(string kod) { }
}
```

```text
TypeInitializationException
The type initializer for 'Doviz' threw an exception.
USD_KURU tanımlı değil.
TypeInitializationException
```

Asıl sebep, `InnerException` içinde saklıdır; dış mesaj yalnızca "tür başlatıcısı hata verdi" der. İkinci deneme de aynı hatayı alır, ortam değişkenini sonradan tanımlasanız bile. Statik yapıcıda dosya, ağ ya da ortam değişkeni gibi başarısız olabilecek işler yapmaktan kaçının; böyle bir hazırlığı açıkça çağrılan bir metoda taşıyın.
:::

## Yapıcıda yapılmaması gerekenler

Yapıcının işi nesneyi hazırlamaktır, nesneyle iş yapmak değil. Şu alışkanlıklar ileride sorun çıkarır:

- **Uzun süren işler.** Yapıcıda bir dosyanın tamamını okumak, ağdan veri indirmek ya da veritabanına bağlanmak, `new` yazmayı pahalı ve öngörülemez hale getirir. Bir nesne oluşturmak hızlı olmalıdır. Uzun işi açıkça çağrılan bir metoda (`Yukle()`, `Baglan()`) koyun; çağıran ne zaman bekleyeceğini bilsin.
- **Yarım kalan hazırlık.** Yapıcı ortasında bir istisna fırlatırsa nesne hiç oluşmaz, ama yapıcının o ana kadar açtığı bir dosya açık kalabilir. Kaynak açan yapıcılarda, hata olursa o kaynağı kapatın. Kaynakların kapatılması [Yıkıcı metot](./destructor) konusunda anlatılıyor.
- **Her şeyi yapıcıya almak.** Bir nesnenin on bağımlılığı varsa ve yapıcısı on parametre alıyorsa, sınıf büyük ihtimalle birden çok iş yapıyordur. Bu bir yapıcı sorunu değil, bir tasarım sorunudur.

::: tip Akılda tutun
Yapıcı, nesnenin kapısıdır: Kuralları burada denetleyin, işi metotlara bırakın. Yapıcıdan çıkan her nesne geçerli olmalı ve onu oluşturmak ucuz olmalıdır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| yapıcı | constructor | Nesne `new` ile üretilirken çalışan ve onu geçerli bir başlangıç durumuna getiren özel metot. |
| parametresiz yapıcı | parameterless constructor | Argüman almayan yapıcı; sınıfta hiç yapıcı yoksa derleyici tarafından verilir. |
| örnek yapıcısı | instance constructor | Her nesne için bir kez çalışan yapıcı. |
| statik yapıcı | static constructor | Sınıf ilk kez kullanılmadan önce, bir kez çalışan ve statik verileri hazırlayan yapıcı. |
| yapıcı zincirleme | constructor chaining | Bir yapıcının `this(...)` ile aynı sınıfın başka bir yapıcısını çağırması. |
| yapıcı başlatıcısı | constructor initializer | Yapıcı başlığından sonra gelen `: this(...)` ya da `: base(...)` kısmı. |
| birincil yapıcı | primary constructor | Parametreleri sınıf adının yanına yazılan yapıcı (C# 12). |
| değişmez koşul | invariant | Bir nesne için her zaman doğru olması gereken kural. |
| tür başlatıcısı | type initializer | .NET'in statik yapıcı için kullandığı ad. |

## Özet

::: tip Özet
- Yapıcı, `new` ile çalışan, sınıfla aynı adı taşıyan ve dönüş tipi olmayan özel metottur. Görevi, nesneyi geçerli bir başlangıç durumuna getirmektir.
- Sınıfta hiç yapıcı yoksa derleyici parametresiz bir yapıcı verir. Kendi yapıcınızı yazdığınız anda bu yapıcı kaybolur.
- Yapıcıda fırlatılan istisna, nesnenin hiç oluşmamasını sağlar. Geçersiz nesneyi kapıda durdurmanın yolu budur.
- Birden çok yapıcı `this(...)` ile zincirlenir. Doğrulama tek bir asıl yapıcıda durur; zincirin sonundaki yapıcı ilk çalışır.
- Birincil yapıcılar (C# 12) kısa sınıfları kısaltır. Ek yapıcılar `this(...)` ile onu çağırmak zorundadır. Bir parametreyi hem başlatıcıda hem bir üyede kullanmak aynı değerin iki kopyasını oluşturur; `CS9124` uyarısı bunu yalnızca başlatıcı parametrenin kendisiyse haber verir.
- Statik yapıcı, sınıf ilk kez kullanılmadan önce bir kez çalışır. İçindeki bir hata `TypeInitializationException` olarak döner ve sınıfı uygulama boyunca kullanılmaz bırakır.
:::

## Kaynaklar

- [Microsoft Learn: Constructors (C#)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/constructors)
- [Microsoft Learn: Instance constructors (C#)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/instance-constructors)
- [Microsoft Learn: Static constructors (C#)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/static-constructors)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
