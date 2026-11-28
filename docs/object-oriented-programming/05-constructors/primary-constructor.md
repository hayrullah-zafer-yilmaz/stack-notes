---
title: Birincil ve ikincil yapıcılar (Primary and Secondary Constructors)
description: Kotlin ve Scala'da sınıf başlığındaki birincil yapıcı, init blokları ve ikincil ya da yardımcı yapıcılar; C# 12 birincil yapıcılarının sınıf, struct ve kayıtlardaki farkı, parametrenin gizli alana dönüşmesi, değiştirilebilir parametreler ve readonly alternatifi, taban sınıfa argüman geçmek, servislerde kullanım ve doğrulama.
---

# Birincil ve ikincil yapıcılar (Primary and Secondary Constructors)

Birincil yapıcı (**primary constructor**), parametreleri sınıfın başlığına, adının hemen yanına yazılan yapıcıdır. Sınıfın gövdesinde ayrıca yazılan yapıcılara ikincil yapıcı (**secondary constructor**) denir ve bu yapıcılar işi birincil yapıcıya devretmek zorundadır.

[Yapıcı metot](../02-core-concepts/constructor#birincil-yapıcılar-c-12) sayfası C# 12'nin birincil yapıcısını, ek yapıcıların zorunlu `this(...)` çağrısını ve aynı değerin iki kopyasını haber veren CS9124 uyarısını tanıttı. Bu sayfa birincil yapıcıyı dilin merkezine koyan Kotlin ve Scala'dan başlar, sonra C#'taki birincil yapıcının sınıf, struct ve kayıtlarda neden farklı davrandığını derleyicinin ürettiği koda bakarak gösterir.

::: info Bu konuda
- Kotlin: başlıktaki birincil yapıcı, `init` blokları, `val` ve `var` parametreler, ikincil yapıcılar
- Scala: sınıf parametreleri ve yardımcı yapıcılar
- C#: sınıf ve struct'ta birincil yapıcı ile konumsal kayıt farkı (CS1061)
- Parametre ne zaman gizli bir alana dönüşür?
- Parametreler değiştirilebilir ve `readonly` yapılamaz (CS9190)
- Servislerde `readonly` alana aktarmak
- Taban sınıfa argüman geçmek ve CS9107
- Doğrulama: başlatıcıda mı, açık yapıcıda mı? IDE0290
:::

## Kotlin: birincil yapıcı ve `init` blokları

Kotlin belgesine göre birincil yapıcı, sınıf başlığında sınıf adından sonra yazılır ve sınıfı başlatmanın ana yoludur. Belge, kurulum sırasında yapılacak daha karmaşık işlerin sınıf gövdesindeki başlatıcı bloklarına (**initializer block**), yani `init` bloklarına konmasını söyler:

```kotlin
class Urun(val ad: String, var fiyat: Double, stokKodu: String) {
    val etiket = "$ad ($stokKodu)"

    init {
        if (fiyat < 0) throw IllegalArgumentException("Fiyat negatif olamaz.")
        println("init bloğu: $etiket")
    }

    constructor(ad: String) : this(ad, 0.0, "GENEL") {
        println("ikincil yapıcının gövdesi")
    }
}

fun main() {
    val defter = Urun("Defter")
    println(defter.ad)
}
```

Bu makinede Kotlin kurulu olmadığı için programı çalıştıramadık; davranışını Kotlin belgesine dayanarak anlatıyoruz:

- **`val ad` ve `var fiyat`** başlıkta tanımlanan özelliklerdir. Belgeye göre `val` salt okunur, `var` değiştirilebilir bir özellik bildirir; bu özellikler nesnede saklanır ve dışarıdan erişilebilir: `defter.ad`.
- **`stokKodu`** önünde `val` ya da `var` olmayan yalın bir parametredir. Belgeye göre böyle parametreler nesnede saklanmaz ve yalnızca sınıf gövdesinde, örneğin `etiket` gibi bir özelliğin başlatıcısında ya da `init` bloğunda kullanılabilir. Sonradan kullanmak için bir özelliğe atanmaları gerekir.
- **`init` blokları** belgeye göre özellik başlatıcılarıyla birlikte, sınıf gövdesinde yazıldıkları sırayla çalışır ve birincil yapıcının parametrelerini kullanabilir.
- **`constructor(ad: String)`** ikincil yapıcıdır. Kotlin'de ikincil yapıcılar `: this(...)` ile birincil yapıcıya devretmek zorundadır. Belgeye göre bu devretme, birincil yapıcıya ait bütün kurulum mantığının ikincil yapıcının kodundan önce çalışmasını sağlar. `etiket` başlatıcısı ve `init` bloğu bu kurulumun parçası olduğundan `Urun("Defter")` önce `init bloğu: Defter (GENEL)`, sonra `ikincil yapıcının gövdesi` yazdırır.

C#'ta aynı sınıf neredeyse satır satır yazılabilir. `init` bloğu olmadığı için iş özellik başlatıcılarına düşer:

```csharp
var defter = new Urun("Defter");
Console.WriteLine($"{defter.Ad}: {defter.Fiyat} TL");

class Urun(string ad, decimal fiyat, string stokKodu)
{
    public string Ad { get; } = ad;
    public decimal Fiyat { get; set; } = fiyat >= 0 ? fiyat : throw new ArgumentOutOfRangeException(nameof(fiyat));
    public string Etiket { get; } = Yaz($"başlatıcı: {ad} ({stokKodu})");

    public Urun(string ad) : this(ad, 0m, "GENEL") => Console.WriteLine("ikincil yapıcının gövdesi");

    private static string Yaz(string metin)
    {
        Console.WriteLine(metin);
        return metin;
    }
}
```

```text
başlatıcı: Defter (GENEL)
ikincil yapıcının gövdesi
Defter: 0 TL
```

Sıra Kotlin'dekiyle aynı: Önce birincil yapıcıya ait başlatıcılar, sonra ikincil yapıcının gövdesi. İkincil yapıcının neden birincile devretmek zorunda olduğu (CS8862) [Yapıcı metot](../02-core-concepts/constructor#birincil-yapıcılar-c-12) sayfasında, zincirlemenin genel kuralları [Yapıcı aşırı yükleme ve zincirleme](./constructor-overloading) sayfasında anlatıldı. İki dil arasındaki asıl fark, `val` sözcüğünün karşılığının C#'ta olmamasıdır: Dışarıya açılacak her değer için `Ad` gibi bir özelliği kendiniz yazarsınız.

### Scala: sınıf parametreleri ve yardımcı yapıcılar

Scala'da da sınıfın parametreleri başlıkta yazılır ve sınıfın gövdesindeki deyimler birincil yapıcının parçası olarak çalışır. Ek yapıcılara yardımcı yapıcı (**auxiliary constructor**) denir ve `def this(...)` ile yazılır:

```scala
class Urun(val ad: String, var fiyat: Double) {
  println(s"sınıf gövdesi: $ad")

  def this(ad: String) = {
    this(ad, 0.0)
    println("yardımcı yapıcının gövdesi")
  }
}
```

Scala da bu makinede kurulu değil. Scala 2.13 belirtimine göre yardımcı yapıcının gövdesi başka bir yapıcıyı çağırarak başlamak zorundadır ve bu çağrı yalnızca kendisinden **önce** tanımlanmış bir yapıcıya, yani birincil yapıcıya ya da daha yukarıda yazılmış bir yardımcı yapıcıya yapılabilir. Belirtim bu kuralın amacını da söyler: sonsuz yapıcı döngülerini önlemek. C# aynı döngüyü CS0768 hatasıyla yakalar; Scala ise kuralı tanım sırasına bağlayarak döngüyü baştan imkansız kılar.

<OopPrimaryConstructorSecondaryChainDiagram />

## C#: sınıf ve struct'ta birincil yapıcı, kayıtta konumsal parametre

C# 12 (Kasım 2023) birincil yapıcıyı sınıflara ve struct'lara getirdi. Ama aynı yazım C# 9'dan beri kayıtlarda (`record`) vardı ve orada başka bir anlam taşıyordu. Üç türü yan yana deneyelim:

```csharp
var k = new UrunKayit("Kalem", 25m);
Console.WriteLine($"{k.Ad}, {k.Fiyat}");

var s = new UrunSinif("Kalem", 25m);
Console.WriteLine(s.ad);

var y = new UrunYapi("Kalem", 25m);
Console.WriteLine(y.Ad);

record UrunKayit(string Ad, decimal Fiyat);

class UrunSinif(string ad, decimal fiyat)
{
    public override string ToString() => $"{ad}: {fiyat}";
}

struct UrunYapi(string ad, decimal fiyat)
{
    public override string ToString() => $"{ad}: {fiyat}";
}
```

```text
error CS1061: 'UrunSinif' does not contain a definition for 'ad' and no accessible extension method 'ad' accepting a first argument of type 'UrunSinif' could be found (are you missing a using directive or an assembly reference?)
error CS1061: 'UrunYapi' does not contain a definition for 'Ad' and no accessible extension method 'Ad' accepting a first argument of type 'UrunYapi' could be found (are you missing a using directive or an assembly reference?)
```

Hatalı iki satırı silince program `Kalem, 25` yazdırır. Kayıt başlığındaki parametrelere konumsal parametre (**positional parameter**) denir; derleyici kayıt için her konumsal parametreye karşılık bir `public` özellik üretti, sınıf ve struct için hiçbir şey üretmedi. Microsoft'un belgesi kuralı iki cümleyle söyler: Birincil yapıcı parametreleri sınıfın üyesi değildir ve `record` türleri dışında özelliğe dönüşmez. Üye olmadıkları için sınıfın içinden bile `this.ad` diye erişilemez; bu da aynı CS1061 hatasını verir.

| Bildirim | Geldiği sürüm | Parametreler ne olur? |
| --- | --- | --- |
| `class C(int x)` | C# 12 | Yalnızca parametre; dışarıdan görünmez, gerekirse gizli alana konur |
| `struct S(int x)` | C# 12 | Sınıftaki gibi |
| `record R(int X)` | C# 9 | `public` ve `init` özellik, ayrıca `Deconstruct` |
| `readonly record struct R(int X)` | C# 10 | `public` ve `init` özellik |
| `record struct R(int X)` | C# 10 | `public`, `get` ve `set` özellik |

Kayıtların temelleri [Sınıf tabanlı programlama](../01-introduction/class-based-programming#c-ta-class-struct-ve-record) ve [Değişmez sınıf](../03-class-structure/immutable-class#kayıtlar-ve-with) sayfalarında anlatıldı. Bu sayfanın geri kalanı sınıf ve struct'taki birincil yapıcıyla ilgilidir.

::: warning Struct'ın birincil yapıcısı her zaman çalışmaz
Microsoft'un belgesine göre her struct'ın `public` bir parametresiz yapıcısı vardır. `struct Olcum(int deger)` birincil yapıcısında `deger > 0` denetimi yapsanız bile `new Olcum()` ve `default(Olcum)` bu denetimi atlar. Denediğimizde `new Olcum(5)`, `new Olcum()` ve `default(Olcum)` için `5, 0, 0` yazdırdı. Struct'larda parametresiz yapıcının kuralları [Varsayılan ve parametresiz yapıcı](./default-constructor) sayfasında anlatılıyor.
:::

## Parametre ne zaman alana dönüşür?

Sınıftaki birincil yapıcı parametresi bir alan değildir, ama bazen alana dönüşür. Microsoft'un belgesi kuralı şöyle koyar: Derleyici parametre için ancak bir üyenin gövdesinde kullanıldığında depo oluşturur; yalnızca başlatıcılarda kullanılan parametre nesnede saklanmaz. Bunu yansımayla (**reflection**) nesnenin alanlarını listeleyerek görelim. İlk satırdaki `#:property PublishAot=false`, `dotnet run dosya.cs` ile çalışan programlarda açık olan yerel AOT'u kapatır ve yansıma uyarılarını susturur; nedeni [Nesne serileştirme](../04-object-structure/object-serialization#yansıma-kaynak-uretimi-ve-publishaot) sayfasında anlatıldı:

```csharp
#:property PublishAot=false
using System.Reflection;

AlanlariYaz(typeof(Kitap));
AlanlariYaz(typeof(Sayac));

static void AlanlariYaz(Type tur)
{
    var alanlar = tur.GetFields(BindingFlags.Instance | BindingFlags.Public | BindingFlags.NonPublic);
    Console.WriteLine($"{tur.Name}: {string.Join(", ", alanlar.Select(a => $"{a.FieldType.Name} {a.Name}"))}");
}

class Kitap(string ad, string yazar)
{
    public string Kunye { get; } = $"{ad}, {yazar}";
}

class Sayac(int baslangic)
{
    public int Deger => baslangic;

    public void Artir() => baslangic++;
}
```

```text
Kitap: String <Kunye>k__BackingField
Sayac: Int32 <baslangic>P
```

- **`Kitap`** iki parametre aldı, ama nesnede bu parametreler için alan yok. `ad` ve `yazar` yalnızca `Kunye`'nin başlatıcısında kullanıldı; yapıcı bitince işleri bitti. Tek alan, `Kunye` özelliğinin derleyicinin ürettiği destek alanıdır.
- **`Sayac`**'ın `baslangic` parametresi `Deger` ve `Artir` üyelerinin gövdesinde kullanıldığı için derleyici onu `<baslangic>P` adlı gizli bir alana koydu. Bu ad C#'ta geçerli bir tanımlayıcı değildir; belgenin deyişiyle derleyicinin ürettiği adlar geçerli IL adlarıdır, ama geçerli C# adları değildir. Böylece sizin yazdığınız hiçbir üyeyle çakışamaz. Böyle bir parametreye yakalanan parametre (**captured parameter**) denir; derleyici uyarılarındaki "captured into the state of the enclosing type" ifadesi bu durumu anlatır.

Bir parametreyi hem başlatıcıda hem bir üyede kullanırsanız iki kopya oluşur. Derleyici CS9124 uyarısını yalnızca başlatıcı parametrenin kendisiyse (`= x`) verir; `= x * 2` gibi bir ifadede kopyalar yine oluşur ama uyarı gelmez. İki kopyanın nasıl ayrıştığı [Yapıcı metot](../02-core-concepts/constructor#birincil-yapıcılar-c-12) sayfasında gösterildi. Kotlin'le karşılaştırınca fark açıktır: Kotlin yalın parametreyi hiç saklamaz ve sonradan kullanmak için bir özelliğe atamanızı ister; C# ise ihtiyaç olduğunda parametreyi sessizce bir alana dönüştürür.

<OopPrimaryConstructorCaptureDiagram />

## Parametreler değiştirilebilir

Gizli alana dönüşen parametre, sıradan bir yerel değişken gibi değiştirilebilir. Belge bunu açıkça söyler: Birincil yapıcı parametrelerine atama yapılabilir. Her çağrıda metni köşeli paranteze alan bir etiket:

```csharp
var etiket = new Etiket("indirim");
Console.WriteLine(etiket.Yazdir());
Console.WriteLine(etiket.Yazdir());
Console.WriteLine(etiket.Yazdir());

class Etiket(string metin)
{
    public string Yazdir()
    {
        metin = $"[{metin}]";
        return metin;
    }
}
```

```text
[indirim]
[[indirim]]
[[[indirim]]]
```

`Yazdir` her çağrıldığında gizli alanı değiştirdi. Burada niyet belki de yalnızca metni süslemekti; ama derleyici açısından `metin = ...` ataması tamamen geçerlidir ve hiçbir uyarı vermez. Sınıfın her metodu, yapıcıdan gelen değeri değiştirebilir.

Parametreyi `readonly` yapmanın bir yolu yok. C# 15 (.NET 11) ile `class Etiket(readonly string metin)` yazdığımızda derleyici şunu verdi:

```text
error CS9190: 'readonly' modifier must be specified after 'ref'.
```

Parametrelerde `readonly` sözcüğü yalnızca `ref readonly` biçiminde vardır; birincil yapıcı parametresini salt okunur yapan bir değiştirici yoktur. C# 15'in yenilikler listesinde de böyle bir özellik yer almıyor. Değerin değişmemesi gerekiyorsa açık yol, parametreyi bir `readonly` alana ya da yalnızca `get` içeren bir özelliğe atamaktır ([Alan](../02-core-concepts/field#readonly-alanlar)). Bunu bir sonraki bölümde, birincil yapıcının en yaygın kullanıldığı yerde göreceğiz.

::: tip Akılda tutun
Birincil yapıcı parametresi bir alan değildir. Yalnızca başlatıcılarda kullanılırsa nesnede iz bırakmaz; bir üyede kullanılırsa değiştirilebilir, gizli bir alana dönüşür. Değişmemesi gereken değeri açıkça bir `readonly` alana ya da `get` özelliğine atayın.
:::

## `readonly` alana aktarmak: servisler

Birincil yapıcının en çok kullanıldığı yer, bağımlılıklarını yapıcıdan alan servis sınıflarıdır; Microsoft'un belgesi de bunu yaygın bir kullanım olarak gösterir. Parametrenin değiştirilebilir olması en çok burada can sıkar: [Yapıcı enjeksiyonu](./constructor-injection#birincil-yapıcılarla-servisler) sayfasında bir metodun servisin bağımlılığına `null` atadığı ve sonraki çağrının `NullReferenceException` ile çöktüğü gösteriliyor. Birincil yapıcıyı bırakmadan bu kazayı önlemenin yolu, parametreyi bir `readonly` alana aktarmaktır. Aktarmanın gizli alan kuralıyla nasıl birleştiğini yansımayla görelim:

```csharp
#:property PublishAot=false
using System.Reflection;

var servis = new SiparisServisi(new KonsolBildirimi());
servis.Onayla("S-1042");

var alanlar = typeof(SiparisServisi).GetFields(BindingFlags.Instance | BindingFlags.NonPublic);
Console.WriteLine($"Alanlar: {string.Join(", ", alanlar.Select(a => a.Name))}");

interface IBildirim
{
    void Gonder(string mesaj);
}

class KonsolBildirimi : IBildirim
{
    public void Gonder(string mesaj) => Console.WriteLine($"Bildirim: {mesaj}");
}

class SiparisServisi(IBildirim bildirim)
{
    private readonly IBildirim _bildirim = bildirim ?? throw new ArgumentNullException(nameof(bildirim));

    public void Onayla(string siparisNo) => _bildirim.Gonder($"{siparisNo} onaylandı.");
}
```

```text
Bildirim: S-1042 onaylandı.
Alanlar: _bildirim
```

`bildirim` parametresi yalnızca alan başlatıcısında kullanıldığı için gizli alana dönüşmedi; nesnede tek bir alan var, o da sizin yazdığınız `_bildirim`. `null` denetimi de yapıcıda, nesne oluşmadan yapılıyor. Sınıfa `public void Sifirla() => _bildirim = null!;` ekleyince derleyici durdu:

```text
error CS0191: A readonly field cannot be assigned to (except in a constructor or init-only setter of the type in which the field is defined or a variable initializer)
```

Bu düzende bir metotta yanlışlıkla `_bildirim` yerine `bildirim` yazarsanız parametre bir üyede kullanılmış olur ve ikinci bir kopya doğar. Burada derleyiciye güvenmeyin. Sınıfa `public void Yaz() => bildirim.Gonder("yanlış alan");` ekleyince alan listesi `Alanlar: <bildirim>P, _bildirim` oldu ve hiçbir uyarı gelmedi. CS9124 ancak başlatıcıyı `bildirim ?? throw ...` yerine doğrudan `= bildirim;` yaptığımızda geldi: `warning CS9124: Parameter 'IBildirim bildirim' is captured into the state of the enclosing type and its value is also used to initialize a field, property, or event.` Gizli alan adayı olan parametreleri üyelerde kullanmamak, uyarıya güvenmekten daha sağlamdır. Bağımlılıkları yapıcıdan almanın nedenleri ve .NET'in DI kapsayıcısının yapıcıyı nasıl seçtiği [Yapıcı enjeksiyonu](./constructor-injection) sayfasında anlatılıyor.

## Taban sınıfa argüman geçmek

Birincil yapıcısı olan bir sınıf, taban sınıfın yapıcısını başlığında çağırır: `class VadeliHesap(string no, int faizOrani) : Hesap(no)`. Bu, klasik yapıcıdaki `: base(no)` çağrısının karşılığıdır ([Türetilmiş sınıf](../03-class-structure/derived-class#base-ve-kurulum-sırası)). Aynı yazım kayıtlarda da kullanılır; türetilmiş kaydın hangi özellikleri ürettiği [Yapıcı ve kalıtım](./constructor-inheritance#kayıtlarda-kalıtım) sayfasında gösteriliyor. Sınıflarda ise gizli alan kuralı yeni bir tuzak açar:

```csharp
var hesap = new VadeliHesap("TR-01", 3);
Console.WriteLine(hesap.Ozet());

class Hesap(string no)
{
    public string No { get; } = no;
}

class VadeliHesap(string no, int faizOrani) : Hesap(no)
{
    public string Ozet() => $"{no}, faiz %{faizOrani}";
}
```

```text
warning CS9107: Parameter 'string no' is captured into the state of the enclosing type and its value is also passed to the base constructor. The value might be captured by the base class as well.
TR-01, faiz %3
```

`VadeliHesap`, `no` parametresini hem taban yapıcıya verdi hem de `Ozet` metodunda kullandı. Metotta kullanıldığı için derleyici `no`'yu `VadeliHesap`'ın gizli alanına koydu; taban sınıfta da `No` özelliği aynı değeri tutuyor. Aynı değerin iki kopyası oluştu ve biri değişirse öteki bunu görmez. Microsoft'un belgesi de bu tehlikeye dikkat çeker: Türetilmiş sınıftaki kopya, taban sınıftaki özellikten ayrıdır. Çözüm, metotta taban sınıfın özelliğini kullanmaktır: `$"{No}, faiz %{faizOrani}"` yazınca uyarı kaybolur ve çıktı aynı kalır.

## Doğrulama: başlatıcıda mı, açık yapıcıda mı?

Birincil yapıcının gövdesi olmadığı için doğrulama özellik ve alan başlatıcılarında yapılır; `koşul ? değer : throw ...` kalıbı [Yapıcı metot](../02-core-concepts/constructor#birincil-yapıcılar-c-12) sayfasında gösterildi. Bu kalıbın bir tuzağı var: Denetimi `=` ile yazılan bir başlatıcıya değil, `=>` ile yazılan bir özelliğe koyarsanız denetim kurulumda çalışmaz:

```csharp
var kullanici = new Kullanici("gecersiz-adres");
Console.WriteLine("Nesne oluştu.");
Console.WriteLine(kullanici.Eposta);

class Kullanici(string eposta)
{
    public string Eposta => eposta.Contains('@')
        ? eposta
        : throw new ArgumentException("Geçersiz e-posta.", nameof(eposta));
}
```

```text
Nesne oluştu.
Unhandled exception. System.ArgumentException: Geçersiz e-posta. (Parameter 'eposta')
   at Kullanici.get_Eposta()
   at Program.<Main>$(String[] args)
```

Geçersiz kullanıcı oluştu ve hata ancak `Eposta` okunduğunda, `get_Eposta` içinden geldi. `=>` her okumada çalışan bir hesaplamadır; `eposta` bir üyede kullanıldığı için gizli alana kondu ve geçersiz değer nesnede yaşadı. Microsoft'un belgesi de bunu söyler: Bir alanı başlatmak için kullanılmayan parametrenin istisnaları, parametreye ilk erişildiğinde fırlar. `public string Eposta { get; } = eposta.Contains('@') ? ...` biçiminde bir başlatıcıya çevirince istisna `Kullanici..ctor(String eposta)` içinden, nesne oluşmadan gelir.

Birincil yapıcı, birkaç değeri alıp saklayan ve kuralları tek bir ifadeye sığan sınıflarda okunaklıdır. Açık bir yapıcı şu durumlarda daha iyi okunur:

- **Birden çok parametreyi birlikte ilgilendiren kurallar.** "Bitiş başlangıçtan sonra olmalı" gibi bir kuralı tek bir başlatıcıya sıkıştırmak, onu okuyanın gözünden kaçırır.
- **Birkaç adımlı hazırlık.** Değeri önce temizleyip sonra denetlemek ya da bir koleksiyonu kopyalamak gibi işler, yapıcı gövdesinde sırayla yazıldığında anlaşılır.
- **Birden çok yapıcı.** Her ek yapıcının birincile devretmesi gerekir; yapıcılar birbirinden çok farklı girdiler alıyorsa [Yapıcı aşırı yükleme ve zincirleme](./constructor-overloading) sayfasındaki tek kapılı klasik yapı daha açıktır.

.NET kod analizi **IDE0290** (Use primary constructor) önerisini gösterir. Belgeye göre kural, ayrı bir yapıcı yerine birincil yapıcı kullanabilecek sınıfları işaretler, C# 12 ve sonrasında geçerlidir ve `csharp_style_prefer_primary_constructors` seçeneğiyle yönetilir; varsayılan değeri `true`'dur. Belgedeki örnek yalnızca `class C { public C(int i) { } }` sınıfını `class C(int i) { }` biçimine çevirir. Öneriyi uygularken bu sayfadaki iki farkı düşünün: `readonly` alanları kaldırıp parametreleri doğrudan üyelerde kullanırsanız değiştirilebilir gizli alanlara geçmiş olursunuz, yapıcı gövdesindeki doğrulama da başlatıcılara taşınmak zorundadır. Ekip olarak klasik yapıcıyı tercih ediyorsanız seçeneği `.editorconfig` dosyasında `false` yapabilirsiniz.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| birincil yapıcı | primary constructor | Parametreleri sınıf başlığına yazılan yapıcı (Kotlin, Scala; C#'ta sınıf ve struct için C# 12). |
| ikincil yapıcı | secondary constructor | Sınıf gövdesinde yazılan ve birincil yapıcıya devretmek zorunda olan yapıcı. |
| yardımcı yapıcı | auxiliary constructor | Scala'da `def this(...)` ile yazılan ikincil yapıcı. |
| başlatıcı bloğu | initializer block | Kotlin'de `init { }` ile yazılan, nesne kurulurken özellik başlatıcılarıyla birlikte sırayla çalışan kod. |
| konumsal parametre | positional parameter | Kayıt başlığındaki, derleyicinin özelliğe dönüştürdüğü parametre. |
| yakalanan parametre | captured parameter | Bir üyede kullanıldığı için derleyicinin gizli bir alana koyduğu birincil yapıcı parametresi. |
| yansıma | reflection | Bir türün alanlarını, özelliklerini ve yapıcılarını çalışma anında inceleme. |

## Özet

::: tip Özet
- Birincil yapıcı parametreleri sınıf başlığına yazılır; ikincil yapıcılar birincile devretmek zorundadır. Bu yüzden birincil yapıcıya ait başlatıcılar, ikincil yapıcının gövdesinden önce çalışır.
- Kotlin'de `val` ve `var` parametreleri özelliğe dönüşür, yalın parametreler saklanmaz; `init` blokları birincil yapıcının parçasıdır. Scala'da yardımcı yapıcı (`def this`) yalnızca kendisinden önce tanımlanmış bir yapıcıyı çağırabilir.
- C#'ta konumsal kayıtlar (C# 9) parametreler için `public` özellik üretir; sınıf ve struct'taki birincil yapıcı (C# 12) üretmez: `nesne.parametre` CS1061 verir. Struct'ta `new S()` ve `default` birincil yapıcıyı atlar.
- Parametre yalnızca bir üyede kullanılırsa gizli bir alana (`<ad>P`) dönüşür; yalnızca başlatıcılarda kullanılırsa nesnede saklanmaz.
- Parametreler değiştirilebilir ve `readonly` yapılamaz (C# 15'te `readonly` yalnızca `ref readonly` olarak var). Değişmemesi gereken değeri `readonly` bir alana atayın: Parametre yalnızca başlatıcıda kullanıldığı için gizli alan oluşmaz ve alana sonradan atama CS0191 verir. Parametreyi bir üyede de kullanırsanız ikinci kopya doğar; başlatıcı `?? throw` gibi bir ifadeyse CS9124 uyarısı gelmez.
- `class B(int x) : A(x)` taban yapıcıyı çağırır. Parametreyi taban sınıfa verip bir üyede de kullanmak iki kopya üretir (CS9107); üyede taban sınıfın özelliğini kullanın.
- Doğrulamayı `=` başlatıcılarına koyun, `=>` özelliklerine değil. Çok parametreli kurallar ve çok adımlı hazırlık için açık yapıcı daha okunaklıdır; IDE0290 önerisini buna göre değerlendirin.
:::

## Kaynaklar

- [Kotlin docs: Classes](https://kotlinlang.org/docs/classes.html)
- [Scala 3 Book: Domain Modeling Tools](https://docs.scala-lang.org/scala3/book/domain-modeling-tools.html)
- [Scala Language Specification 2.13: Classes and Objects, Constructor Definitions](https://www.scala-lang.org/files/archive/spec/2.13/05-classes-and-objects.html)
- [Microsoft Learn: Declare C# primary constructors for classes and structs](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/tutorials/primary-constructors)
- [Microsoft Learn: Records (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/record)
- [Microsoft Learn: Structure types (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/struct)
- [Microsoft Learn: What's new in C# 15](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-15)
- [Microsoft Learn: IDE0290, Use primary constructor](https://learn.microsoft.com/en-us/dotnet/fundamentals/code-analysis/style-rules/ide0290)
