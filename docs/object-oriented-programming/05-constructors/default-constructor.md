---
title: Varsayılan ve parametresiz yapıcı (Default and No-Argument Constructor)
description: Derleyicinin verdiği varsayılan yapıcı ile sizin yazdığınız parametresiz yapıcının farkı, varsayılan yapıcının içi ve yansımayla görünüşü, parametresiz yapıcıyı bilerek korumak, struct'larda parametresiz yapıcı ve default ile atlanması, new() kısıtı, XmlSerializer, System.Text.Json ve EF Core'un beklentileri, Java, C++ ve Python'daki karşılıkları.
---

# Varsayılan ve parametresiz yapıcı (Default and No-Argument Constructor)

Bir sınıftan argümansız bir `new` ile nesne üretebilmenin iki yolu vardır: Ya derleyici sizin yerinize bir yapıcı yazar ya da siz parametre almayan bir yapıcıyı kendiniz yazarsınız. İkisi de `new Not()` diye çağrılır, ama biri koşullu bir hediye, öteki bilinçli bir tasarım kararıdır.

[Yapıcı metot](../02-core-concepts/constructor#derleyicinin-verdigi-yapıcı) sayfasında derleyicinin verdiği yapıcıyı ve sınıfa başka bir yapıcı eklenince nasıl kaybolduğunu gördünüz. Bu sayfa oradan devam eder: O yapıcının içinde ne olduğunu, `struct`'larda parametresiz yapıcının neden farklı davrandığını ve hangi kütüphanelerin parametresiz yapıcı istediğini çalışan programlarla gösterir.

::: info Bu konuda
- Varsayılan yapıcı (default constructor) ile parametresiz yapıcı (parameterless constructor) farkı
- Derleyicinin yazdığı yapıcının içi ve yansımayla görünüşü
- Parametresiz yapıcıyı bilerek yazmak
- `struct`'larda parametresiz yapıcı: C# 10 ve C# 11 değişiklikleri
- Parametresiz yapıcı isteyenler: `new()` kısıtı, `XmlSerializer`, System.Text.Json, EF Core ve JPA
- Java, C++ ve Python'da varsayılan yapıcı
:::

## İki ad, iki ayrı şey

Günlük konuşmada iki terim birbirinin yerine kullanılır, ama C# belirtimi ikisini ayırır:

- **Varsayılan yapıcı** (**default constructor**): Sınıfta hiç örnek yapıcısı yazılmamışsa derleyicinin kendiliğinden eklediği yapıcıdır. Kaynak kodda görünmez.
- **Parametresiz yapıcı** (**parameterless constructor**): Parametre almayan yapıcıdır. Bu sayfada çoğunlukla sizin açıkça yazdığınız yapıcıyı anlatır. .NET'in Framework Tasarım Kılavuzu (**Framework Design Guidelines**) da parametre almayan örnek yapıcılarına çoğunlukla bu adın verildiğini söyler.

Ayrım önemlidir, çünkü ikisinin ömrü farklıdır. Varsayılan yapıcı, sınıfa ilk yapıcıyı yazdığınız anda kaybolur. Sizin yazdığınız parametresiz yapıcı ise siz silene kadar orada kalır. Terimlerin anlamı dilden dile de kayar; başka bir dilin belgesini okurken bu tabloyu akılda tutun:

| Dil | "Varsayılan yapıcı" ne demek? | Siz yazdığınızda adı |
| --- | --- | --- |
| C# | Hiç örnek yapıcısı olmayan sınıfa derleyicinin eklediği yapıcı | parametresiz yapıcı |
| Java | Hiç yapıcısı olmayan sınıfa derleyicinin eklediği yapıcı | argümansız yapıcı (no-arg constructor) |
| C++ | Argümansız çağrılabilen her yapıcı; kullanıcı yazmış olsa bile | yine varsayılan yapıcı |

<OopDefaultConstructorKindsDiagram />

## Derleyicinin yazdığı yapıcı

C# belirtiminin "Default constructors" bölümü (§15.11.5) kuralı açıkça yazar: Bir sınıfta hiç örnek yapıcısı bildirimi yoksa kendiliğinden bir varsayılan yapıcı eklenir. Bu yapıcı yalnızca doğrudan taban sınıfın yapıcısını, `base()` biçiminde bir yapıcı başlatıcısı yazılmış gibi çağırır. Sınıf soyutsa (`abstract`) yapıcının erişim düzeyi `protected`, değilse `public` olur. Yani derleyicinin yazdığı yapıcı, sıradan bir sınıfta `public Not() : base() { }`, soyut bir sınıfta `protected Sekil() : base() { }` biçimindedir.

Gövde boş görünür, ama bu yapıcı iki iş yapar. Belirtimin "Instance variable initializers" bölümüne (§15.11.3) göre, yapıcı başlatıcısı olmayan ya da `base(...)` başlatıcısı olan her yapıcı sınıfın alan başlatıcılarını da çalıştırır; bu atamalar yapıcıya girer girmez ve taban sınıfın yapıcısından önce yapılır:

```csharp
var not1 = new Not();
Console.WriteLine($"Sonuç: {not1.Baslik}");

class Kayit
{
    public Kayit() => Console.WriteLine("2) Kayit(): taban sınıfın yapıcısı");
}

class Not : Kayit
{
    public string Baslik = Yaz("1) alan başlatıcısı: Baslik", "Başlıksız");

    private static string Yaz(string mesaj, string deger)
    {
        Console.WriteLine(mesaj);
        return deger;
    }
}
```

```text
1) alan başlatıcısı: Baslik
2) Kayit(): taban sınıfın yapıcısı
Sonuç: Başlıksız
```

`Not`'ta tek satır yapıcı yok, ama `new Not()` iki adım çalıştırdı: önce `Baslik`'in başlatıcısı, sonra taban sınıf `Kayit`'in parametresiz yapıcısı. Derleyicinin yazdığı yapıcı, `public Not() : base() { }` yazsaydınız olacak olanı yaptı. Bu sıranın nedeni [Nesne başlatma](../02-core-concepts/object-initialization#baslatma-sırası) sayfasında, taban ve türetilmiş sınıfların bütün adımları [Yapıcının çalışma sırası](./constructor-execution-order) sayfasında anlatılıyor.

### Yansımayla görmek

Derleyicinin eklediği yapıcı kaynak kodda yoktur, ama derlenmiş programda gerçek bir metot olarak bulunur. Bunu yansımayla (**reflection**), yani programın kendi türlerini çalışırken incelemesiyle görebilirsiniz. `Type.GetConstructors` bir türün yapıcılarını listeler. İlk satırdaki `#:property PublishAot=false`, dosya tabanlı programlarda açık gelen yerel AOT ayarını kapatıp yansıma uyarılarını susturur; nedeni [Nesne serileştirme](../04-object-structure/object-serialization#yansıma-kaynak-uretimi-ve-publishaot) sayfasında anlatıldı.

```csharp
#:property PublishAot=false
using System.Reflection;

foreach (Type tur in new[] { typeof(Not), typeof(Sekil), typeof(Nokta) })
{
    ConstructorInfo[] yapicilar = tur.GetConstructors(BindingFlags.Instance | BindingFlags.Public | BindingFlags.NonPublic);
    if (yapicilar.Length == 0)
        Console.WriteLine($"{tur.Name}: örnek yapıcısı yok");
    foreach (ConstructorInfo yapici in yapicilar)
        Console.WriteLine($"{tur.Name}: {yapici}, public: {yapici.IsPublic}, protected: {yapici.IsFamily}");
}

class Not { public string Baslik = "Başlıksız"; }
abstract class Sekil { }
struct Nokta { public int X { get; set; } }
```

```text
Not: Void .ctor(), public: True, protected: False
Sekil: Void .ctor(), public: False, protected: True
Nokta: örnek yapıcısı yok
```

`.ctor`, .NET'in örnek yapıcıları için kullandığı iç addır. Her satır belirtimin bir kuralını doğruluyor:

- **`Not`** hiç yapıcı yazmadı ve derleyiciden `public` bir parametresiz yapıcı aldı.
- **`Sekil`** soyut olduğu için varsayılan yapıcısı `protected` oldu (`IsFamily`, yansımanın `protected` için kullandığı addır). Soyut bir sınıfı zaten yalnızca türeyen sınıflar kurabilir. Elle yazılan yapıcılar için aynı kural [Soyut sınıf](../03-class-structure/abstract-class#korumalı-yapıcı) sayfasında anlatıldı.
- **`Nokta`** için hiç yapıcı yok, ama `new Nokta()` yine de derlenir. Nedeni aşağıdaki `struct` bölümünde.
- **`static class`** olarak tanımlanan bir sınıfa ise belirtime göre varsayılan yapıcı hiç eklenmez; statik sınıfın örnek yapıcısı olmaz.

::: tip Akılda tutun
Varsayılan yapıcı boş görünür ama iki iş yapar: Sınıfın alan başlatıcılarını çalıştırır ve taban sınıfın parametresiz yapıcısını çağırır. Sıradan sınıfta `public`, soyut sınıfta `protected` olur.
:::

## Parametresiz yapıcıyı bilerek yazmak

Sınıfa ilk parametreli yapıcıyı yazdığınızda varsayılan yapıcı kaybolur. Framework Tasarım Kılavuzu bu yüzden açık bir kural koyar: Bir sınıfın `public` parametresiz yapıcısı gerekiyorsa onu açıkça yazın. Kılavuzun gerekçesi, parametreli bir yapıcı eklemenin derleyicinin parametresiz yapıcıyı eklemesini engellemesi ve bunun çoğu zaman kazara bozulan kodlara (**breaking change**) yol açmasıdır.

Açıkça yazılan parametresiz yapıcı boş olmak zorunda da değildir. `Ayarlar`'ın parametresiz yapıcısı anlamlı varsayılanlar verir ve onları `this(...)` ile asıl yapıcıya iletir ([Yapıcı metot](../02-core-concepts/constructor#birden-cok-yapıcı-ve-zincirleme)):

```csharp
Console.WriteLine(new Ayarlar());
Console.WriteLine(new Ayarlar("en-US", 50));
Console.WriteLine(Yukle<Ayarlar>());

static T Yukle<T>() where T : new() => new T();

class Ayarlar
{
    public Ayarlar() : this("tr-TR", 20) { }

    public Ayarlar(string dil, int sayfaBoyutu)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(dil);
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(sayfaBoyutu);
        Dil = dil;
        SayfaBoyutu = sayfaBoyutu;
    }

    public string Dil { get; }
    public int SayfaBoyutu { get; }

    public override string ToString() => $"{Dil}, sayfa başına {SayfaBoyutu} kayıt";
}
```

```text
tr-TR, sayfa başına 20 kayıt
en-US, sayfa başına 50 kayıt
tr-TR, sayfa başına 20 kayıt
```

Hiçbir şey vermeyen kod geçerli bir nesne aldı. Varsayılanlar da diğer değerlerle aynı doğrulamadan geçti, çünkü parametresiz yapıcı kendi atamasını yapmıyor, asıl yapıcıya devrediyor. `where T : new()` kısıtlı genel kod da `Ayarlar`'ı kabul etti. Parametresiz yapıcıyı silerseniz ilk satır CS7036 ile, son satır da şu hatayla derlenmez:

```text
error CS0310: 'Ayarlar' must be a non-abstract type with a public parameterless constructor in order to use it as parameter 'T' in the generic type or method 'Yukle<T>()'
```

Birden çok yapıcıyı birbirine bağlamanın kuralları [Yapıcı aşırı yükleme ve zincirleme](./constructor-overloading) sayfasında ele alınıyor.

::: warning Yalnızca bir kütüphane istediği için eklenen parametresiz yapıcı
Bir sınıfın nesnesi verisiz anlamsızsa (adı olmayan bir müşteri, tarihi olmayan bir izin talebi), `public` bir parametresiz yapıcı geçersiz nesnelere kapı açar. Bu yapıcıyı bir serileştirici ya da ORM istediği için eklediyseniz onu olabildiğince dar tutun: Kütüphane kabul ediyorsa `private` ya da `protected` yazın; aşağıda göreceğiniz gibi `XmlSerializer` ve EF Core buna izin verir. Parametresiz yapıcıyla kurulup değerleri sonradan yazılan bir nesnenin yapıcıdaki denetimi nasıl atladığı [Ters serileştirme](../04-object-structure/object-deserialization#gecerli-durum-yapıcıdaki-denetim-atlanabilir) sayfasında gösterildi.
:::

## `struct`'larda parametresiz yapıcı

Yansıma programında `Nokta` için hiç yapıcı bulunamadı, ama `new Nokta()` derlenir. Microsoft'un `struct` belgesine göre her `struct`'ın `public` bir parametresiz yapıcısı vardır. Belge bu yapıcının ne yaptığını da söyler: `new` ile oluşturulan bir `struct` önce bütün bitleri sıfır olan bir değere getirilir, ardından varsa alan başlatıcıları ve yapıcı çalışır. Hiç yapıcı yazılmamış bir `struct` için `new Nokta()` sıfırlanmış değerden ibarettir; çağrılacak bir yapıcı metodu yoktur. `default(Nokta)` de aynı değeri verir ([Nesne örnekleme](../02-core-concepts/object-instantiation#varsayılan-degerler)).

### C# 10: kendi parametresiz yapıcınız

C# 10'a (Kasım 2021) kadar bir `struct`'a parametresiz yapıcı yazamazdınız. C# 10 buna izin verdi, ama yazdığınız yapıcı değer üreten her yolda çalışmaz. `Olcum` yapısının parametresiz yapıcısı birimi `°C` yapıyor ve çalıştığını ekrana yazıyor; aynı yapıya beş yoldan değer üretelim:

```csharp
var a = new Olcum();
Console.WriteLine($"new Olcum()     : {a}");

Olcum b = default;
Console.WriteLine($"default(Olcum)  : {b}");

var dizi = new Olcum[2];
Console.WriteLine($"new Olcum[2][0] : {dizi[0]}");

var sensor = new Sensor();
Console.WriteLine($"sensor.Son      : {sensor.Son}");

Console.WriteLine($"Uret<Olcum>()   : {Uret<Olcum>()}");

static T Uret<T>() where T : new() => new T();

struct Olcum
{
    public Olcum()
    {
        Console.WriteLine("  Olcum() çalıştı");
        Birim = "°C";
    }

    public double Deger { get; set; }
    public string Birim { get; set; }

    public override string ToString() => $"{Deger} {Birim ?? "(birim yok)"}";
}

class Sensor { public Olcum Son { get; set; } }
```

```text
  Olcum() çalıştı
new Olcum()     : 0 °C
default(Olcum)  : 0 (birim yok)
new Olcum[2][0] : 0 (birim yok)
sensor.Son      : 0 (birim yok)
  Olcum() çalıştı
Uret<Olcum>()   : 0 °C
```

Yapıcı beş yoldan yalnızca ikisinde çalıştı:

- **`new Olcum()`** yapıcıyı çağırdı ve birim `°C` oldu. **`Uret<Olcum>()`** içindeki `new T()` de çağırdı; genel kodda `new T()`'nin aslında `Activator.CreateInstance<T>()` olduğu [Nesne oluşturma](../04-object-structure/object-creation#new-t-aslında-activator-dır) sayfasında gösterildi.
- **`default(Olcum)`**, **dizi elemanları** ve **bir sınıfın alanı** yapıcıyı hiç çalıştırmadı; belleği sıfırlamakla yetindi ve `Birim` `null` kaldı. Microsoft'un belgesi bunu açıkça yazar: `default` ifadesi ve `struct` dizisi oluşturmak parametresiz yapıcıyı yok sayar.
- **`Birim`'in türü `string`**, yani "hiçbir zaman `null` değil" sözü verilmiş. Üç satırda yine de `null` oldu ve derleyici uyarmadı. Microsoft'un boş olabilen referans türleri belgesi bunu bilinen bir sınır olarak sayar.

<OopDefaultConstructorStructPathsDiagram />

İki kural daha vardır: Parametresiz `struct` yapıcısı `public` olmak zorundadır, alan başlatıcısı olan bir `struct` da en az bir yapıcıyı (parametreli olabilir) açıkça yazmak zorundadır. İki kuralı ayrı ayrı çiğneyen denemelerin çıktısı:

```text
error CS8958: The parameterless struct constructor must be 'public'.
error CS8983: A 'struct' with field initializers must include an explicitly declared constructor.
```

::: warning `default`, `struct`'ın yapıcısını atlar
Bir `struct`'ın kuralını yapıcısında koruyorsanız (birim boş olamaz, payda sıfır olamaz), `default(T)`, `new T[n]` ve başlatılmamış alanlar bu kuralı her zaman deler. Framework Tasarım Kılavuzu'nun 2008 tarihli ikinci baskısından gelen "`struct`'lara açıkça parametresiz yapıcı yazmaktan kaçının" kuralı bu yüzden hala yol gösterir. Kılavuzun gerekçesi o zaman başkaydı (tanımlı bir parametresiz yapıcı yoksa dizinin her hücresi için çalıştırılması gerekmez), ama sonuç aynıdır: `struct`'ı sıfır değeri de geçerli ve anlamlı olacak biçimde tasarlayın.
:::

### C# 11: otomatik varsayılan struct'lar

C# 11'e (Kasım 2022) kadar bir `struct` yapıcısı yapının bütün alanlarına değer vermek zorundaydı. Dosyanın ilk satırına `#:property LangVersion=10` yazarak programı C# 10 kurallarıyla derleyebilirsiniz; bu yönerge dosya tabanlı programlarda bir MSBuild ayarını değiştirir:

```csharp
#:property LangVersion=10
var a = new Olcum(21);
Console.WriteLine($"Deger: {a.Deger}, Birim: {a.Birim ?? "null"}");

struct Olcum
{
    public Olcum(int deger) => Deger = deger;

    public int Deger { get; }
    public string? Birim { get; }
}
```

```text
error CS0843: Auto-implemented property 'Olcum.Birim' must be fully assigned before control is returned to the caller. Consider updating to language version '11.0' to auto-default the property.
```

Hata mesajı çözümü kendisi söylüyor. İlk satırı silip .NET 11'in varsayılan dil sürümüyle derlediğinizde program çalışır ve `Deger: 21, Birim: null` yazar. C# 11 ile gelen otomatik varsayılan yapılar (**auto-default structs**) kuralı değiştirdi: Belgeye göre bir `struct`'ın bütün alanlarına değer vermezseniz, derleyici yapıcıya o alanları varsayılan değerlerine getiren kodu kendisi ekler.

::: tip Akılda tutun
Bir `struct`'ın parametresiz yapıcısını yalnızca `new` çalıştırır. `default`, diziler ve başlatılmamış alanlar her zaman sıfır değerini üretir; `struct`'ınızı sıfır değeri de geçerli olacak biçimde tasarlayın.
:::

## Kim parametresiz yapıcı ister?

Bir nesneyi oluşturan kod, yapıcıya ne vereceğini her zaman bilmez. Genel bir metot `T`'nin ne olduğunu bilmez. Bir serileştirici ya da ORM (**object-relational mapper**, veritabanı satırlarını nesnelere çeviren kütüphane) sınıfı yalnızca türünü görerek kurar. Bu kodların en kolay yolu parametresiz yapıcıdır, ama hepsi aynı şeyi istemez.

**`XmlSerializer`.** .NET'in XML serileştirme belgesi kuralı kısaca söyler: Bir sınıfın `XmlSerializer` ile serileştirilebilmesi için parametresiz bir yapıcısı olmalıdır. Yalnızca parametreli yapıcısı olan `Dergi` ile parametresiz yapıcısı `private` olan `Gazete`'yi deneyelim:

```csharp
#:property PublishAot=false
using System.Xml.Serialization;

try
{
    new XmlSerializer(typeof(Dergi));
}
catch (InvalidOperationException hata)
{
    Console.WriteLine(hata.Message);
}

var seri = new XmlSerializer(typeof(Gazete));
var gazete = (Gazete)seri.Deserialize(new StringReader("<Gazete><Ad>Haber</Ad></Gazete>"))!;
Console.WriteLine($"Okundu: {gazete.Ad}");

public class Dergi { public Dergi(string ad) => Ad = ad; public string Ad { get; set; } }

public class Gazete
{
    private Gazete() => Console.WriteLine("private Gazete() çalıştı");
    public Gazete(string ad) => Ad = ad;
    public string Ad { get; set; } = "";
}
```

```text
Dergi cannot be serialized because it does not have a parameterless constructor.
private Gazete() çalıştı
Okundu: Haber
```

`Dergi` daha serileştiricinin kendisi oluşturulurken reddedildi. `Gazete` ise, parametresiz yapıcısı `private` olduğu halde, bu sayfa için yapılan denemede .NET 11'de okundu. Böylece dışarıdaki kod `new Gazete()` yazamaz, ama serileştirici nesneyi kurabilir. Sınıflar `public` yazıldı, çünkü belgeye göre yalnızca `public` sınıfların okunup yazılabilen `public` özellikleri ve alanları serileştirilir.

**System.Text.Json** belgesine göre varsayılan olarak `public` parametresiz yapıcıyı kullanır. Sınıfın tek yapıcısı parametreliyse onu kullanır; birden çok yapıcı varsa seçimi `[JsonConstructor]` niteliği yapar. .NET 8'den beri yansıma kullanan modda `[JsonConstructor]` ile işaretli `public` olmayan yapıcılar da kullanılabilir. Seçimin sırası [Ters serileştirme](../04-object-structure/object-deserialization#serilestirici-nesneyi-nasıl-kurar) sayfasında çalışan bir programla gösterildi.

**EF Core** belgesine göre veritabanından nesne kurarken normalde parametresiz yapıcıyı çağırır ve özellikleri tek tek yazar. Parametre adları ve türleri eşlenen özelliklerle uyuşan bir parametreli yapıcı bulursa onun yerine o yapıcıyı çağırır. Belge yapıcının `public`, `private` ya da başka bir erişim düzeyinde olabileceğini söyler; tek koşul, tembel yükleme (**lazy loading**) vekil sınıflarının yapıcıya erişebilmesidir, bu da çoğu zaman `public` ya da `protected` demektir.

| Nesneyi kuran | Parametresiz yapıcı şart mı? | `public` olmayan yapıcı yeter mi? |
| --- | --- | --- |
| `where T : new()` kısıtı | Evet | Hayır, `public` olmalı (CS0310) |
| `Activator.CreateInstance(tur)` | Evet, argümansız çağrıda | Yalnızca `nonPublic: true` ile |
| `XmlSerializer` | Evet | Bu sayfadaki denemede `private` yetti (.NET 11) |
| System.Text.Json | Hayır, parametreli yapıcıyı da kullanır | .NET 8'den beri `[JsonConstructor]` ile evet |
| EF Core | Hayır, eşleşen parametreli yapıcıyı kullanır | Evet; tembel yükleme vekilleri için `public` ya da `protected` |
| JPA (Java) | Evet | `protected` yeter, `private` yetmez |

`Activator`'ın `nonPublic: true` ile gizli bir yapıcıyı nasıl açtığı [Nesne oluşturma](../04-object-structure/object-creation#calısma-anında-turden-nesne-activator) sayfasında gösterildi. `new()` kısıtının bir sınırı daha vardır: `required` belgesine göre `required` üyeleri olan bir tür bu kısıtı sağlayamaz, çünkü derleyici genel kodda bütün zorunlu üyelerin atandığını denetleyemez. `Kullanici`'nın `required` bir özelliği olduğunda `Yukle<Kullanici>()` çağrısının hatası şudur (mesajdaki "or or" tekrarı derleyicinin kendi metnindedir):

```text
error CS9040: 'Kullanici' cannot satisfy the 'new()' constraint on parameter 'T' in the generic type or or method 'Yukle<T>()' because 'Kullanici' has required members.
```

`required` üyeler [Nesne başlatma](../02-core-concepts/object-initialization#required-baslatılması-zorunlu-uyeler) sayfasında anlatıldı; yapıcı parametresiyle `required` arasındaki seçim [Parametreli yapıcı](./parameterized-constructor) sayfasının konusu.

::: tip Akılda tutun
Parametresiz yapıcıyı bir kütüphane için ekliyorsanız, önce o kütüphanenin parametreli yapıcıyla ya da gizli bir parametresiz yapıcıyla çalışıp çalışmadığına bakın. Yalnızca gerçekten gerekiyorsa `public` yazın.
:::

## Java'da varsayılan yapıcı

Java dil belirtiminin (JLS) 8.8.9 bölümüne göre bir sınıfta hiç yapıcı bildirimi yoksa örtük bir varsayılan yapıcı bildirilir; bu yapıcı taban sınıfın argümansız yapıcısını çağırır. Erişim kuralı C#'tan farklıdır: Varsayılan yapıcı sınıfla aynı erişim belirleyiciyi alır, sınıfın erişim belirleyicisi yoksa paket erişimli olur.

```java
public class VarsayilanYapici {
    public static void main(String[] args) {
        Not not = new Not();
        System.out.println(not.baslik + ", " + not.oncelik);
    }
}

class Not {
    String baslik = "Başlıksız";
    int oncelik;
}
```

```text
Başlıksız, 0
```

Programı JDK 21 ile `java VarsayilanYapici.java` komutuyla çalıştırdık. Derleyicinin eklediği yapıcıları görmek için dosyayı `javac` ile derleyip `javap -p Not VarsayilanYapici` komutuyla sınıf dosyalarını listeleyebilirsiniz:

```text
Compiled from "VarsayilanYapici.java"
class Not {
  java.lang.String baslik;
  int oncelik;
  Not();
}
Compiled from "VarsayilanYapici.java"
public class VarsayilanYapici {
  public VarsayilanYapici();
  public static void main(java.lang.String[]);
}
```

İki sınıfa da yapıcı eklendi ve erişim düzeyleri belirtime uydu: `public` sınıfın yapıcısı `public`, erişim belirleyicisi olmayan `Not`'unki paket erişimli. `Not`'a bir `Not(String baslik)` yapıcısı eklediğinizde varsayılan yapıcı C#'taki gibi kaybolur ve `javac` `new Not()` satırını reddeder:

```text
VarsayilanYapici.java:3: error: constructor Not in class Not cannot be applied to given types;
        Not not = new Not();
                  ^
  required: String
  found:    no arguments
  reason: actual and formal argument lists differ in length
1 error
```

Java dünyasında parametresiz yapıcıyı en çok isteyen kütüphane JPA'dır (**Jakarta Persistence**). Belirtiminin 3.1 sürümündeki 2.1 bölümüne göre bir varlık (**entity**) sınıfının argümansız bir yapıcısı olmalıdır; başka yapıcıları da olabilir ve argümansız yapıcı `public` ya da `protected` olmalıdır. Bu yüzden çoğu JPA varlığı, yalnızca JPA için yazılmış `protected` bir argümansız yapıcı taşır.

## C++'ta varsayılan yapıcı

C++'ta "varsayılan yapıcı" daha geniş bir terimdir. cppreference'ın tanımıyla argümansız çağrılabilen her yapıcı varsayılan yapıcıdır; onu sizin yazmanız ya da bütün parametrelerinin varsayılan değeri olması fark etmez. Sınıfta kullanıcının bildirdiği hiç yapıcı yoksa derleyici `inline public` bir varsayılan yapıcı bildirir. C++11 ile gelen iki yazım bu yapıcıyı açıkça yönetir: `= default` onu derleyiciye geri yazdırır, `= delete` yasaklar.

```cpp
#include <iostream>
#include <string>
#include <type_traits>

struct Nokta { int x; int y; };
struct Etiket { std::string metin; Etiket(std::string m) : metin(m) {} };
struct Ayar { int boyut; Ayar(int b) : boyut(b) {} Ayar() = default; };
struct Kimlik { int no; Kimlik(int n) : no(n) {} Kimlik() = delete; };

int main() {
    std::cout << std::boolalpha
              << std::is_default_constructible_v<Nokta> << " "
              << std::is_default_constructible_v<Etiket> << " "
              << std::is_default_constructible_v<Ayar> << " "
              << std::is_default_constructible_v<Kimlik> << "\n";

    Nokta a{};
    Ayar b{};
    std::cout << a.x << ", " << a.y << ", " << b.boyut << "\n";
}
```

```text
true false true false
0, 0, 0
```

Program `clang++ -std=c++20` ile derlendi. `std::is_default_constructible_v` bir türün argümansız kurulup kurulamayacağını derleme anında söyler. `Nokta` derleyiciden varsayılan yapıcı aldı. `Etiket` bir yapıcı yazdığı için onu kaybetti; C# ve Java'daki kuralın aynısı. `Ayar`, `= default` ile onu geri istedi. `Kimlik` ise `= delete` ile yasakladı: Numarası olmayan bir kimlik kurulamaz. `Etiket e;` ve `Kimlik k;` satırları bu yüzden derlenmez (kaynak satırlarını gösteren kısımları çıkardık):

```text
error: no matching constructor for initialization of 'Etiket'
note: candidate constructor not viable: requires single argument 'm', but no arguments were provided
note: candidate constructor (the implicit copy constructor) not viable: requires 1 argument, but 0 were provided
note: candidate constructor (the implicit move constructor) not viable: requires 1 argument, but 0 were provided
error: call to deleted constructor of 'Kimlik'
note: 'Kimlik' has been explicitly marked deleted here
```

Notlardaki iki satır ilginçtir: `Etiket` varsayılan yapıcısını kaybetti, ama derleyici ona kopyalama (**copy**) ve taşıma (**move**) yapıcılarını yine verdi. Bu yapıcılar [Kopyalama yapıcısı](./copy-constructor) sayfasında ele alınıyor.

### `T x;` ile `T x{};` aynı değildir

`Nokta a{};` bir değer başlatmadır (**value-initialization**): cppreference'a göre yapıcı kullanıcı tarafından sağlanmamışsa (örtükse ya da ilk bildiriminde `= default` yazılmışsa) nesne önce sıfırlanır. Programdaki üç sıfır bu yüzden güvenilirdir. `Nokta c;` ise bir varsayılan başlatmadır (**default-initialization**): `int` gibi sınıf olmayan üyelere hiçbir değer verilmez, değerleri belirsiz (**indeterminate**) kalır. cppreference'a göre böyle bir değeri kullanmak C++26'ya kadar tanımsız davranıştır (**undefined behavior**), yani program her şeyi yapabilir; C++26 bunu hatalı davranış (**erroneous behavior**) olarak yeniden tanımlar. Bu yüzden `c.x`'i okuyan bir programın çıktısını göstermiyoruz. Derleyici her zaman uyarmaz da: Hem `Nokta c;`'nin `c.x`'ini hem de başlatılmamış bir `int sayi;`'yı okuyan bir dosyayı `-Wall` ile derlediğimizde clang yalnızca ikincisi için uyardı: `warning: variable 'sayi' is uninitialized when used here [-Wuninitialized]`. C#'ta bu sorun yoktur: Nesnelerin alanları her zaman sıfırlanır, yerel değişkenler ise değer atanmadan okunamaz.

## Python: `__init__` yoksa

Python'da bir sınıf `__init__` tanımlamazsa, nesne `object` sınıfından miras kalan `object.__init__` ile kurulur. Python'un veri modeli belgesine göre `__init__`, nesne `__new__` ile oluşturulduktan sonra çağrılır; iki aşama [Nesne oluşturma](../04-object-structure/object-creation#python-da-iki-asama-new-ve-init) sayfasında anlatıldı.

```python
class Not:
    baslik = "Başlıksız"


print(Not.__init__ is object.__init__)

n = Not()
print(n.baslik, n.__dict__)

try:
    Not("Alışveriş listesi")
except TypeError as hata:
    print(f"TypeError: {hata}")
```

```text
True
Başlıksız {}
TypeError: Not() takes no arguments
```

Çıktıyı Python 3.15 üretti. `Not`'un kendi `__init__`'i yok, `object`'inkini kullanıyor. `n.__dict__` boş, çünkü `baslik` nesneye değil sınıfa ait bir özelliktir. `object.__init__` argüman kabul etmediği için `Not("...")` reddedildi. Python'da aşırı yükleme olmadığı için, `__init__` yazan bir sınıfın argümansız da kurulabilmesinin yolu ikinci bir yapıcı değil, varsayılan değerli bir parametredir: `def __init__(self, metin=""):`. Bu, C++'ın "argümansız çağrılabilen yapıcı" tanımına çok benzer.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| varsayılan yapıcı | default constructor | C# ve Java'da hiç yapıcısı olmayan sınıfa derleyicinin eklediği yapıcı; C++'ta argümansız çağrılabilen her yapıcı. |
| parametresiz yapıcı | parameterless constructor | Parametre almayan yapıcı; çoğunlukla açıkça yazılanı anlatır. |
| yansıma | reflection | Programın türlerini ve üyelerini çalışma anında incelemesi. |
| otomatik varsayılan yapılar | auto-default structs | C# 11 ile atanmayan `struct` alanlarının derleyici tarafından sıfırlanması. |
| değer başlatma | value-initialization | C++'ta `T x{};` biçimi; örtük yapıcılı türlerde nesneyi önce sıfırlar. |
| varsayılan başlatma | default-initialization | C++'ta `T x;` biçimi; sınıf olmayan üyeleri başlatmaz. |
| tanımsız davranış | undefined behavior | C++'ta standardın sonucunu tanımlamadığı durum. |
| ORM | object-relational mapper | Veritabanı satırlarını nesnelere ve nesneleri satırlara çeviren kütüphane. |

## Özet

::: tip Özet
- Varsayılan yapıcı, hiç örnek yapıcısı olmayan bir sınıfa derleyicinin eklediği yapıcıdır. Parametresiz yapıcı ise sizin yazdığınız ve siz silene kadar kalan yapıcıdır.
- C# belirtimine göre varsayılan yapıcı alan başlatıcılarını çalıştırır ve `base()`'i çağırır; sıradan sınıfta `public`, soyut sınıfta `protected` olur. Yansıma onu gerçek bir `.ctor` olarak gösterir.
- Parametresiz yapıcı sınıfın sözleşmesinin parçasıysa onu açıkça yazın ve asıl yapıcıya zincirleyin. Yalnızca bir kütüphane için gerekiyorsa erişimini daraltın.
- `struct`'lara C# 10 ile parametresiz yapıcı yazılabilir, ama onu yalnızca `new` çalıştırır; `default`, diziler ve başlatılmamış alanlar sıfır değerini üretir. C# 11'den beri atanmayan `struct` alanları otomatik sıfırlanır.
- `new()` kısıtı `public` bir parametresiz yapıcı ister ve `required` üyeli türleri kabul etmez (CS9040). `XmlSerializer` parametresiz yapıcı ister; System.Text.Json ve EF Core parametreli yapıcıyla da çalışır.
- Java'da varsayılan yapıcı sınıfın erişim düzeyini alır; JPA `public` ya da `protected` bir argümansız yapıcı ister. C++'ta `= default` ve `= delete` varsayılan yapıcıyı yönetir; `T x{}` sıfırlar, `T x;` sıfırlamaz. Python'da `__init__` yoksa `object.__init__` kullanılır.
:::

## Kaynaklar

- [Microsoft Learn: C# language specification, Classes (§15.11.3, §15.11.5)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/classes)
- [Microsoft Learn: Structure types (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/struct)
- [Microsoft Learn: Constructor Design, Framework Design Guidelines](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/constructor)
- [Microsoft Learn: Nullable reference types](https://learn.microsoft.com/en-us/dotnet/csharp/nullable-references)
- [Microsoft Learn: required modifier (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/required)
- [Microsoft Learn: Details of XML serialization](https://learn.microsoft.com/en-us/dotnet/standard/serialization/introducing-xml-serialization)
- [Microsoft Learn: Use immutable types and properties (System.Text.Json)](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/immutability)
- [Microsoft Learn: Entity types with constructors (EF Core)](https://learn.microsoft.com/en-us/ef/core/modeling/constructors)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Java Language Specification, Java SE 21: Chapter 8, Classes](https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html)
- [Jakarta Persistence 3.1 Specification](https://jakarta.ee/specifications/persistence/3.1/jakarta-persistence-spec-3.1)
- [cppreference: Default constructors](https://en.cppreference.com/w/cpp/language/default_constructor)
- [cppreference: Value-initialization](https://en.cppreference.com/w/cpp/language/value_initialization)
- [cppreference: Default-initialization](https://en.cppreference.com/w/cpp/language/default_initialization)
- [Python docs: Data model](https://docs.python.org/3/reference/datamodel.html)
