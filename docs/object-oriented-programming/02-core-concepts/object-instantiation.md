---
title: Nesne örnekleme (Object Instantiation)
description: Bir sınıftan new ile nesne üretmek; örneklemenin adımları (yer ayırma, sıfırlama, yapıcı, referans), varsayılan değerler, bildirme ile örnekleme farkı, hedef türlü new, struct ile class'ın örneklenmesi, örneklenemeyen türler ve fabrika metotları.
---

# Nesne örnekleme (Object Instantiation)

Bir sınıf tek başına hiçbir şey yapmaz; yalnızca bir tariftir. Program çalışırken o tariften somut bir nesne üretmeye **nesne örnekleme** (**object instantiation**) denir. C#'ta örneklemenin anahtar sözcüğü `new`'dur: `new Kitap("Sefiller", 560)` yazdığınızda bellekte yeni bir `Kitap` nesnesi oluşur.

Bu tek satır, arka planda dört ayrı iş yapar. Bu sayfa o işleri sırayla açar, yeni nesnenin alanlarının hangi değerlerle başladığını gösterir ve `new`'un ne zaman yazılamayacağını anlatır.

::: info Bu konuda
- Örnekleme nedir: sınıftan örneğe
- `new` ifadesinin dört adımı
- Varsayılan değerler
- Değişken bildirmek ile nesne örneklemek arasındaki fark
- `new`'un yazım biçimleri: hedef türlü `new()`
- Her `new` yeni bir nesnedir
- `struct` örneklemek: heap'e dokunmayan `new`
- Örneklenemeyen türler ve fabrika metotları
:::

## Sınıftan örneğe

[Sınıf](./class) konusunda gördüğünüz gibi bir sınıf, o türden nesnelerin hangi alanlara ve metotlara sahip olacağını söyler. Sınıftan üretilen her nesneye o sınıfın bir [örneği](./instance) (**instance**) denir. "Örnekleme" sözcüğü de buradan gelir: Sınıfın bir örneğini oluşturmak.

Bir benzetmeyle: Sınıf bir kurabiye kalıbı, örnekleme kalıbı hamura bastırmaktır. Her bastırışta yeni bir kurabiye çıkar. Kurabiyelerin şekli aynıdır, ama her biri ayrı bir kurabiyedir; birine çikolata sürmek ötekini değiştirmez.

C#'ta bir sınıfı örneklemenin temel yolu `new` ifadesidir:

```csharp
var kitap = new Kitap("Sefiller", 560);
```

Bu satırın sağ tarafı (`new Kitap("Sefiller", 560)`) nesneyi üretir; sol tarafı (`var kitap =`) üretilen nesneye giden [referansı](./reference) bir değişkene koyar.

## `new` ifadesinin dört adımı

`new Kitap("Sefiller", 560)` çalıştığında sırayla şunlar olur:

1. **Yer ayırma.** Çalışma zamanı, yönetilen heap'te bir `Kitap` nesnesinin alanlarını ve kendi kullandığı küçük başlığı alacak kadar yer ayırır. Microsoft'un belgesine göre bu işlem çok hızlıdır: Heap, bir sonraki nesnenin konacağı adresi gösteren bir işaretçi tutar; yer ayırmak çoğunlukla bu işaretçiye nesnenin boyunu eklemekten ibarettir.
2. **Sıfırlama.** Ayrılan bellek temizlenmiş olarak gelir. Nesnenin bütün alanları, türlerinin **varsayılan değeriyle** (**default value**) başlar: sayılar 0, `bool` `false`, referanslar `null`.
3. **Yapıcıyı çalıştırma.** Ardından, `new`'un yanındaki argümanlara uyan [yapıcı](./constructor) çağrılır. Yapıcı alanlara anlamlı ilk değerlerini verir.
4. **Referansı döndürme.** Yapıcı bittiğinde `new` ifadesinin değeri, yeni nesneye giden referanstır. Bu referans `kitap` değişkenine atanır.

İlk iki adımı çalışma zamanı yapar; üçüncü adım sizin yazdığınız koddur. Aşağıdaki program, yapıcının başında ve sonunda nesnenin alanlarını yazdırarak ikinci ve üçüncü adımı görünür kılar:

```csharp
var kitap = new Kitap("Sefiller", 560);
Console.WriteLine($"Dönen nesne:    {kitap}");

class Kitap
{
    private string _ad;
    private int _sayfaSayisi;
    private bool _oduncte;

    public Kitap(string ad, int sayfaSayisi)
    {
        Console.WriteLine($"Yapıcının başı: {this}");
        _ad = ad;
        _sayfaSayisi = sayfaSayisi;
        Console.WriteLine($"Yapıcının sonu: {this}");
    }

    public void OduncVer() => _oduncte = true;

    public override string ToString() =>
        $"ad = {_ad ?? "null"}, sayfa = {_sayfaSayisi}, ödünçte = {_oduncte}";
}
```

```text
Yapıcının başı: ad = null, sayfa = 0, ödünçte = False
Yapıcının sonu: ad = Sefiller, sayfa = 560, ödünçte = False
Dönen nesne:    ad = Sefiller, sayfa = 560, ödünçte = False
```

Çıktıyı adımlarla eşleştirelim:

- **"Yapıcının başı" satırı** yapıcının ilk satırında yazıldı. Nesne bu noktada zaten vardır (`this` onu gösterir), ama alanlarına henüz hiçbir şey atanmamıştır. Gördüğünüz `null`, `0` ve `False`, ikinci adımın, yani sıfırlamanın sonucudur.
- **"Yapıcının sonu" satırı**, yapıcı `_ad` ve `_sayfaSayisi` alanlarına değer verdikten sonra yazıldı. `_oduncte` alanına yapıcı dokunmadı; o yüzden hala varsayılan değeri olan `False`'tur.
- **"Dönen nesne" satırı**, `new` ifadesi bitip referans `kitap`'a atandıktan sonra yazıldı. Değerler yapıcının bıraktığı gibidir.

`ToString`, her nesnenin sahip olduğu ve nesneyi metne çeviren metottur. Burada onu yeniden yazdık (`override`), böylece `{this}` ve `{kitap}` nesnenin alanlarını gösterdi.

<OopInstantiationStepsDiagram />

::: tip Akılda tutun
`new` önce temizlenmiş bir nesne üretir, sonra yapıcıyı çalıştırır, en son referansı verir. Yapıcının ilk satırı çalıştığında nesne vardır, ama bütün alanları varsayılan değerlerindedir.
:::

## Varsayılan değerler

Bir alana hiç değer vermezseniz, ikinci adımda aldığı varsayılan değerde kalır. Hangi türün hangi değerle başladığını bir programla görelim:

```csharp
var ornek = new Varsayilanlar();
ornek.Yazdir();

class Varsayilanlar
{
    private int _sayi;
    private double _oran;
    private decimal _tutar;
    private bool _bayrak;
    private char _harf;
    private string? _metin;
    private int[]? _dizi;
    private Varsayilanlar? _baska;

    public void Yazdir()
    {
        Console.WriteLine($"int:     {_sayi}");
        Console.WriteLine($"double:  {_oran}");
        Console.WriteLine($"decimal: {_tutar}");
        Console.WriteLine($"bool:    {_bayrak}");
        Console.WriteLine($"char:    {(int)_harf}");
        Console.WriteLine($"string:  {_metin is null}");
        Console.WriteLine($"int[]:   {_dizi is null}");
        Console.WriteLine($"sınıf:   {_baska is null}");
    }
}
```

```text
int:     0
double:  0
decimal: 0
bool:    False
char:    0
string:  True
int[]:   True
sınıf:   True
```

Sayısal türler 0, `bool` `false` ile başladı. `char`'ı sayıya çevirerek yazdırdık, çünkü varsayılan değeri ekranda görünmeyen 0 numaralı karakterdir (`'\0'`). Referans türlerinin üçü de (`string`, dizi, sınıf) `null` ile başladı. Derleyici bu programı derlerken her alan için **CS0649** uyarısı verir: "alana hiç atama yapılmadı, her zaman varsayılan değerinde kalacak." Uyarı, değer vermeyi unuttuğunuz alanları yakalamanın kolay bir yoludur.

| Tür | Varsayılan değer |
| --- | --- |
| `int`, `long`, `double`, `decimal` ve diğer sayılar | `0` |
| `bool` | `false` |
| `char` | `'\0'` (0 numaralı karakter) |
| `enum` | Değeri 0 olan üye |
| `struct` | Bütün alanları kendi varsayılan değerinde |
| Her referans türü (`string`, diziler, sınıflar) | `null` |

Bu değerleri koda doğrudan yazmak için `default` sözcüğü kullanılır: `int x = default;` 0'dır, `string? s = default;` `null`'dur.

::: warning `null` ile başlayan liste alanları
Sınıfınızda bir `List<string>` alanı varsa ve ona değer vermediyseniz, liste boş değil, `null`'dur. İlk `Add` çağrısı `NullReferenceException` fırlatır. Koleksiyon alanlarına her zaman bir başlangıç değeri verin (`private readonly List<string> _etiketler = [];`). Bunun yolları [Nesne başlatma](./object-initialization) konusunda anlatılır.
:::

## Bildirmek ile örneklemek farklıdır

Yeni başlayanların sık karıştırdığı iki şey vardır: bir değişken **bildirmek** (**declare**) ve bir nesne **örneklemek**.

```csharp
Kitap kitap;
Console.WriteLine(kitap.Ad);

class Kitap
{
    public string Ad { get; } = "Sefiller";
}
```

```text
inst3.cs(2,19): error CS0165: Use of unassigned local variable 'kitap'

The build failed. Fix the build errors and run again.
```

`Kitap kitap;` satırı yalnızca `Kitap` türünde bir referans tutabilecek bir değişken bildirir. Ortada henüz bir kitap nesnesi yoktur; `new` çalışmamıştır. C# derleyicisi, değer verilmemiş bir yerel değişkeni okumanıza izin vermez ve **CS0165** hatasıyla programı durdurur. Bu denetim yalnızca yerel değişkenler içindir; bir sınıfın alanı olan `Kitap` referansı ise hata vermeden `null` ile başlar.

Bir değişken ile nesne arasındaki ilişki birden çoğa da olabilir: Bir nesneyi hiçbir değişken göstermeyebilir (örneğin bir listenin içinde durur) ya da birçok değişken aynı nesneyi gösterebilir. Değişken bildirmek nesne üretmez; nesne üretmek de değişken gerektirmez.

::: tip Akılda tutun
Değişkeni bildirmek kutuyu hazırlar, `new` nesneyi üretir. Nesne yalnızca `new` (ya da `new`'u sizin yerinize çağıran bir metot) çalıştığında oluşur.
:::

## `new`'un yazım biçimleri

Aynı nesneyi üç biçimde örnekleyebilirsiniz:

```csharp
Kitap a = new Kitap("Nutuk", 600);
var b = new Kitap("Nutuk", 600);
Kitap c = new("Nutuk", 600);
```

- **Açık yazım:** Türü hem solda hem sağda yazar. Eski kodlarda sık görülür.
- **`var`:** Türü yalnızca sağda yazar; derleyici değişkenin türünü `new`'dan çıkarır.
- **Hedef türlü `new`** (**target-typed new**): Türü yalnızca solda yazar; derleyici `new()`'un hangi türü üreteceğini, sonucun atandığı yerden çıkarır. C# 9 (2020) ile geldi.

Hedef türlü `new` en çok, tür zaten başka bir yerde yazılı olduğunda işe yarar: alanlarda (`private readonly List<Kitap> _raf = new();`), metot argümanlarında (`raf.Add(new("Nutuk", 600));`) ve uzun genel türlerde (`Dictionary<string, List<Kitap>> dizin = new();`). Microsoft'un belgesi bu yazımda parantezlerin her zaman yazılması gerektiğini belirtir.

Hedef türlü `new`, adı üstünde, bir hedef türe ihtiyaç duyar. Tür hiçbir yerde yazılı değilse derleyici neyi üreteceğini bilemez:

```csharp
var x = new();
```

```text
inst4.cs(1,9): error CS8754: There is no target type for 'new()'
```

`var` türü sağdan, `new()` türü soldan bekler; ikisi bir arada kullanılamaz. Hangisini seçeceğiniz bir stil kararıdır. Önemli olan, bir dosyanın içinde tutarlı olmaktır.

## Her `new` yeni bir nesnedir

`new` her çalıştığında bellekte yeni ve ayrı bir nesne oluşur; aynı argümanlarla çağrılsa bile. Bunu, kaç nesne üretildiğini sayan bir sınıfla görelim:

```csharp
var raf = new List<Kitap>();

for (int i = 0; i < 3; i++)
{
    raf.Add(new Kitap("Sefiller"));
}

Console.WriteLine($"Rafta {raf.Count} kitap, {Kitap.Uretilen} nesne üretildi");
Console.WriteLine(ReferenceEquals(raf[0], raf[1]));

Kitap tekKitap = new("Nutuk");
raf.Add(tekKitap);
raf.Add(tekKitap);
Console.WriteLine($"Rafta {raf.Count} kitap, {Kitap.Uretilen} nesne üretildi");
Console.WriteLine(ReferenceEquals(raf[3], raf[4]));

class Kitap
{
    public static int Uretilen { get; private set; }

    public string Ad { get; }

    public Kitap(string ad)
    {
        Ad = ad;
        Uretilen++;
    }
}
```

```text
Rafta 3 kitap, 3 nesne üretildi
False
Rafta 5 kitap, 4 nesne üretildi
True
```

- Döngü `new Kitap("Sefiller")` satırını üç kez çalıştırdı. Üç ayrı nesne oluştu; adları aynı olsa da `ReferenceEquals(raf[0], raf[1])` `False` verdi. Statik `Uretilen` sayacı, yapıcının her çağrıda bir kez çalıştığını gösteriyor.
- `tekKitap` için `new` bir kez çalıştı; aynı referans rafa iki kez eklendi. Rafta 5 eleman var, ama nesne sayısı 4'tür. Son iki eleman aynı nesneyi gösterdiği için `ReferenceEquals` `True` verdi.

"Kaç tane nesne var?" sorusunun cevabı, değişkenleri ya da liste elemanlarını sayarak değil, kaç kez `new` çalıştığını sayarak bulunur. İki nesnenin aynı nesne mi yoksa yalnızca eşit mi olduğu [Kimlik](./identity) konusunun sorusudur.

::: warning Döngüde gereksiz nesne üretmek
Her `new` heap'te yer ayırır ve o nesne bir gün çöp toplayıcıya iş çıkarır. Döngünün her turunda aynı değerleri taşıyan bir nesneyi yeniden üretiyorsanız (örneğin aynı ayarlarla bir biçimlendirici ya da aynı kalıpla bir düzenli ifade), onu döngünün dışında bir kez oluşturup içeride kullanın. Çoğu programda bu fark küçüktür; milyonlarca turu olan döngülerde ise ölçülebilir hale gelir. Konunun ayrıntısı [OOP'nin dezavantajları](../01-introduction/disadvantages) sayfasında "Bellek ve çağrı maliyeti" başlığı altındadır.
:::

## `struct` örneklemek: heap'e dokunmayan `new`

`new` yazımı `struct`'larda da aynıdır, ama anlamı farklıdır. Bir `struct` değer türüdür; `new NoktaYapi(1, 2)` heap'te nesne oluşturmaz, değeri doğrudan atandığı yere (bir yerel değişkene, bir dizinin elemanına ya da bir nesnenin alanına) yerleştirir. Bunu, her iki türden bin kez `new` çalıştırıp heap'te ne kadar yer ayrıldığını ölçerek görebilirsiniz:

```csharp
const int adet = 1000;
var yapilar = new NoktaYapi[adet];
var siniflar = new NoktaSinif[adet];

long once = GC.GetAllocatedBytesForCurrentThread();
for (int i = 0; i < adet; i++)
{
    yapilar[i] = new NoktaYapi(i, i);
}
long yapiBayt = GC.GetAllocatedBytesForCurrentThread() - once;

once = GC.GetAllocatedBytesForCurrentThread();
for (int i = 0; i < adet; i++)
{
    siniflar[i] = new NoktaSinif(i, i);
}
long sinifBayt = GC.GetAllocatedBytesForCurrentThread() - once;

Console.WriteLine($"1000 kez new NoktaYapi(...):  {yapiBayt} bayt");
Console.WriteLine($"1000 kez new NoktaSinif(...): {sinifBayt} bayt");

struct NoktaYapi(int x, int y)
{
    public int X = x;
    public int Y = y;
}

class NoktaSinif(int x, int y)
{
    public int X = x;
    public int Y = y;
}
```

```text
1000 kez new NoktaYapi(...):  0 bayt
1000 kez new NoktaSinif(...): 24000 bayt
```

İki diziyi ölçümden önce oluşturduk, böylece yalnızca döngülerin içindeki `new`'lar ölçüldü. `GC.GetAllocatedBytesForCurrentThread()`, o ana kadar heap'te ayrılan toplam bayt sayısını verir.

- **`struct`:** Bin `new` heap'te hiç yer ayırmadı. Her `new NoktaYapi(i, i)` iki `int`'i doğrudan dizinin o elemanına yazdı. Dizinin kendisi heap'tedir, ama o önceden oluşturulmuştu.
- **`class`:** Bin `new`, bin ayrı nesne üretti; her biri 24 bayt. Bunun 8 baytı iki `int`'tir, geri kalan 16 bayt çalışma zamanının her nesneye eklediği bilgilerdir (nesnenin türü gibi). Dizinin elemanlarına da nesnelerin kendisi değil, referansları yazıldı. Rakamlar .NET 11 ile 64 bit bir Mac'te alındı.

<OopNewClassVsStructDiagram />

`struct`'ın yapıcısı da `new` ile çalışır ve alanları aynı biçimde başlatır. Ama `struct`'ın her zaman parametresiz bir yolu da vardır: `default(NoktaYapi)` bütün alanları sıfır olan bir değer üretir. `new NoktaYapi()` de, `struct` kendi parametresiz yapıcısını yazmadıkça aynı sonucu verir. Bu yüzden bir `struct`'ın yapıcısındaki doğrulama, onu atlayan bu yollarla delinebilir. Bir türün `class` mı `struct` mı olacağına dair kural, ilk bölümdeki [Sınıf tabanlı programlama](../01-introduction/class-based-programming) sayfasında anlatıldı: Küçük, değişmez ve tek bir değeri temsil eden türler için `struct`, geri kalan çoğu tür için `class`.

::: info Çalışma zamanının eniyilemesi
Son .NET sürümlerinde JIT derleyicisi, bir metodun dışına hiç çıkmadığını kanıtlayabildiği bazı küçük nesneleri heap yerine stack'te oluşturabilir. Microsoft'un .NET 10 belgesi buna **kaçış analizi** (**escape analysis**) adını verir. Bu bir eniyilemedir; programın davranışını değiştirmez. Siz bir sınıfın örneklerini her zaman heap'te yaşayan, referansla ulaşılan nesneler olarak düşünün.
:::

## Örneklenemeyen türler

Her türden `new` ile nesne üretilemez. Aşağıdaki program dört yasak örneklemeyi bir araya getirir:

```csharp
var a = new Yardimci();
var b = new Sekil();
var c = new IKaydedilebilir();
var d = new Ayarlar();

static class Yardimci
{
    public static int Kare(int x) => x * x;
}

abstract class Sekil
{
    public abstract double Alan();
}

interface IKaydedilebilir
{
    void Kaydet();
}

class Ayarlar
{
    private Ayarlar() { }
}
```

```text
inst6.cs(1,9): error CS0712: Cannot create an instance of the static class 'Yardimci'
inst6.cs(1,1): error CS0723: Cannot declare a variable of static type 'Yardimci'
inst6.cs(2,9): error CS0144: Cannot create an instance of the abstract type or interface 'Sekil'
inst6.cs(3,9): error CS0144: Cannot create an instance of the abstract type or interface 'IKaydedilebilir'
inst6.cs(4,13): error CS0122: 'Ayarlar.Ayarlar()' is inaccessible due to its protection level

The build failed. Fix the build errors and run again.
```

Dört durumun her birinin bir nedeni var:

- **Statik sınıf** (`static class`): Yalnızca statik üyelerden oluşur, örnek üyesi yoktur; üretilecek bir nesne de yoktur. Derleyici bu türden bir değişken bildirmeye bile izin vermez (CS0723). `Math` sınıfı bunun bilinen örneğidir.
- **Soyut sınıf** (`abstract class`): Eksik bırakılmış bir tariftir. `Alan()` metodunun gövdesi yoktur; hangi şeklin alanı olduğunu alt sınıflar söyler. Soyut sınıftan türeyen somut bir sınıfı (`Daire` gibi) örnekleyebilirsiniz, soyut sınıfın kendisini örnekleyemezsiniz. Ayrıntısı [Soyut sınıf](../03-class-structure/abstract-class) konusunda.
- **Arayüz** (`interface`): Yalnızca bir sözleşmedir; "bu türler `Kaydet` metoduna sahiptir" der. Arayüz türünde bir değişken bildirebilirsiniz (`IKaydedilebilir k = new Belge();`), ama nesnenin kendisi arayüzü uygulayan bir sınıftan üretilir.
- **Erişilemeyen yapıcı:** `Ayarlar` sınıfının tek yapıcısı `private`'tır, yani yalnızca sınıfın kendi içinden çağrılabilir. Dışarıdaki kod `new Ayarlar()` yazamaz.

### Fabrika metotları

Yapıcıyı `private` yapmak bir yasak değil, bir tasarım aracıdır: Nesnenin nasıl üretileceğini sınıf kendisi denetler. Dışarıya yapıcı yerine, nesneyi üreten statik metotlar açılır. Bunlara **fabrika metodu** (**factory method**) denir.

Bir sıcaklık türü düşünün. `new Sicaklik(25)` yazıldığında 25'in Celsius mu Fahrenheit mı olduğu belli değildir. Fabrika metotlarının adları bu belirsizliği ortadan kaldırır:

```csharp
var oda = Sicaklik.Celsius(21);
var yaz = Sicaklik.Fahrenheit(77);

Console.WriteLine(oda);
Console.WriteLine(yaz);

var imkansiz = Sicaklik.Celsius(-300);

sealed class Sicaklik
{
    private const decimal MutlakSifir = -273.15m;

    private readonly decimal _celsius;

    private Sicaklik(decimal celsius)
    {
        ArgumentOutOfRangeException.ThrowIfLessThan(celsius, MutlakSifir);
        _celsius = celsius;
    }

    public static Sicaklik Celsius(decimal derece) => new(derece);

    public static Sicaklik Fahrenheit(decimal derece) => new((derece - 32) * 5 / 9);

    public override string ToString() => $"{_celsius} °C";
}
```

```text
21 °C
25 °C
Unhandled exception. System.ArgumentOutOfRangeException: celsius ('-300') must be greater than or equal to '-273,15'. (Parameter 'celsius')
Actual value was -300.
   at ...
```

- `Sicaklik.Celsius(21)` ve `Sicaklik.Fahrenheit(77)` aynı `private` yapıcıyı çağırır; Fahrenheit sürümü önce dereceyi Celsius'a çevirir. 77 °F, 25 °C'ye eşittir.
- Örnekleme yine `new` ile yapılır, ama `new` yalnızca sınıfın içinde yazılıdır. Dışarıdaki kod hangi birimle çalıştığını metot adıyla söylemek zorundadır.
- Doğrulama tek yerde, yapıcıda durur. -300 °C mutlak sıfırın altında olduğu için nesne hiç oluşmadı. Hata mesajındaki `-273,15`'teki virgül, makinenin Türkçe bölge ayarından gelir.

.NET'in kendi kütüphanesinde de bu kalıp yaygındır: `TimeSpan.FromMinutes(90)`, `DateTime.Parse("2026-11-29")` ya da `Guid.NewGuid()` yeni bir değer üreten fabrika metotlarıdır.

::: tip Akılda tutun
`new` her zaman bir yapıcıyı çalıştırır, ama hangi kodun `new` yazabileceğine sınıf karar verir. Yapıcıyı gizleyip fabrika metodu açmak, nesnenin nasıl üretileceğini adlandırmanın ve denetlemenin yoludur.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Nesne örnekleme | Object instantiation | Bir sınıftan çalışma anında somut bir nesne üretmek. |
| Örnek | Instance | Bir sınıftan üretilmiş nesne. |
| Yer ayırma | Allocation | Yeni nesne için heap'te bellek ayrılması. |
| Varsayılan değer | Default value | Değer verilmemiş bir alanın başladığı değer: 0, `false`, `null`. |
| Bildirmek | Declare | Bir değişkeni adı ve türüyle tanıtmak; nesne üretmez. |
| Hedef türlü new | Target-typed new | Türün atandığı yerden çıkarıldığı `new()` yazımı (C# 9). |
| Statik sınıf | Static class | Yalnızca statik üyeleri olan, örneklenemeyen sınıf. |
| Soyut sınıf | Abstract class | Eksik üyeleri olan, yalnızca alt sınıfları örneklenebilen sınıf. |
| Fabrika metodu | Factory method | Nesneyi yapıcı yerine üreten, çoğunlukla statik metot. |
| Kaçış analizi | Escape analysis | JIT'in, metodun dışına çıkmayan nesneleri stack'te oluşturabilmek için yaptığı inceleme. |

## Özet

::: tip Özet
- Örnekleme, bir sınıftan somut bir nesne üretmektir. C#'ta bunun anahtar sözcüğü `new`'dur.
- `new` dört adımda çalışır: heap'te yer ayırır, alanları varsayılan değerlere sıfırlar, yapıcıyı çalıştırır ve yeni nesnenin referansını döndürür.
- Değer verilmemiş alanlar sayılarda 0, `bool`'da `false`, referans türlerinde `null` olarak kalır.
- Değişken bildirmek nesne üretmez. Değer verilmemiş yerel değişkeni okumak CS0165 derleme hatasıdır.
- Hedef türlü `new()` (C# 9, 2020), türü atandığı yerden çıkarır; `var` ile birlikte kullanılamaz.
- Her `new` yeni ve ayrı bir nesne üretir. Nesneleri saymak için değişkenleri değil, `new`'ları sayın.
- `struct` için `new` heap'te yer ayırmaz; değeri doğrudan atandığı yere yazar.
- Statik sınıflar, soyut sınıflar, arayüzler ve yapıcısı erişilemeyen sınıflar dışarıdan `new` ile örneklenemez. Yapıcıyı gizleyip fabrika metodu açmak, örneklemeyi denetlemenin yoludur.
:::

## Kaynaklar

- [Microsoft Learn: new operator](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/new-operator)
- [Microsoft Learn: Instance constructors](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/instance-constructors)
- [Microsoft Learn: Fundamentals of garbage collection](https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/fundamentals)
- [Microsoft Learn: The C# type system](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/)
- [Microsoft Learn: What's new in .NET 10 runtime](https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-10/runtime)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
