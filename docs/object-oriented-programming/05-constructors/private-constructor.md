---
title: Özel yapıcı (Private Constructor)
description: Özel yapıcının kapattığı ve açık bıraktığı yollar, örneklenemeyen sınıflar ve statik sınıf, Java'da AssertionError, doğrulayan ve önbelleğe alan fabrika metotları, tekil nesneler, özel huni yapıcı, iç içe türler ve kapalı hiyerarşi, yansıma ve JsonConstructor, protected, internal ve private protected yapıcılar, Python'daki karşılığı.
---

# Özel yapıcı (Private Constructor)

Özel yapıcı (**private constructor**), yalnızca kendi sınıfının içinden çağrılabilen yapıcıdır. Sınıfın dışındaki kod `new` yazamaz; nesnenin nasıl, ne zaman ve kaç tane üretileceğine sınıfın kendisi karar verir.

`private` bir yapıcının dışarıdan çağrılamadığını ve fabrika metotlarının bunu nasıl kullandığını [Nesne örnekleme](../02-core-concepts/object-instantiation#orneklenemeyen-turler) ve [Statik metotlar](../03-class-structure/static-methods#fabrika-metotları) sayfalarında gördünüz. Bu sayfa özel yapıcının tam olarak neyi kapattığını ve neyi açık bıraktığını gösterir. Ardından onu kullanan kalıpları, kapıyı zorlayan yansımayı ve öteki erişim düzeylerini ele alır.

::: info Bu konuda
- Özel yapıcı neyi kapatır, neyi açık bırakır?
- Örneklenemeyen sınıflar: özel yapıcı ve statik sınıf; Java'da `AssertionError`
- Fabrika metotları ve tekil nesneler için tek kapı
- Özel huni yapıcı
- İç içe türler ve kapalı hiyerarşi
- Yansıma ve serileştiriciler kapıyı açar
- `protected`, `internal` ve `private protected` yapıcılar
- Python'da özel yapıcı yerine geçenler
:::

## Neyi kapatır, neyi açık bırakır?

Microsoft'un "Private Constructors" belgesine göre bir sınıfın bir ya da daha fazla özel yapıcısı varsa ve hiç `public` yapıcısı yoksa, öteki sınıflar (iç içe sınıflar dışında) o sınıfın nesnesini oluşturamaz. Belge iki ayrıntı daha ekler: Boş bir `private Kdv() { }` yazmak derleyicinin vereceği parametresiz yapıcıyı engeller ([Yapıcı metot](../02-core-concepts/constructor#derleyicinin-verdigi-yapıcı)); erişim belirleyicisi yazılmayan bir yapıcı da zaten `private`'tır, ama niyeti göstermek için sözcüğü açıkça yazmak yaygındır.

`new`'u engellemek bilinen sonuçtur. Aynı yapıcı başka iki kapıyı da kapatır:

```csharp
var a = new Kdv();
var b = Uret<Kdv>();

static T Uret<T>() where T : new() => new T();

class Kdv
{
    private Kdv() { }

    public static decimal Hesapla(decimal tutar, int oran) => tutar * oran / 100;
}

class IndirimliKdv : Kdv
{
}
```

```text
error CS0122: 'Kdv.Kdv()' is inaccessible due to its protection level
error CS0122: 'Kdv.Kdv()' is inaccessible due to its protection level
error CS0310: 'Kdv' must be a non-abstract type with a public parameterless constructor in order to use it as parameter 'T' in the generic type or method 'Uret<T>()'
```

Derleyici hataları satır sırasıyla vermedi; ilk CS0122 en alttaki `IndirimliKdv` sınıfı için.

- **`new Kdv()`, CS0122.** Dışarıdaki kod yapıcıyı göremez.
- **`Uret<Kdv>()`, CS0310.** `new()` kısıtı ([Genel sınıf](../03-class-structure/generic-class)) `public` bir parametresiz yapıcı ister. Özel yapıcı bu şartı karşılamaz.
- **`class IndirimliKdv : Kdv`, CS0122.** Türetilmiş sınıfın derleyicinin verdiği yapıcısı örtük bir `base()` çağrısı yapar ([Türetilmiş sınıf](../03-class-structure/derived-class#yapıcılar-devralınmaz)) ve bu çağrı da dışarıdan yapılmış sayılır. Yalnızca özel yapıcıları olan bir sınıftan dışarıda türetme yapılamaz.

Açık kalan kapılar ise sınıfın içindedir. Sınıfın statik metotları ve öteki yapıcıları (`this(...)` ile) özel yapıcıyı çağırabilir. Sınıfın içinde tanımlanmış iç içe türler de çağırabilir. Bir de yansıma vardır; o, erişim kurallarını bilerek çiğner. Bu sayfanın geri kalanı bu açık kapıları kullanan kalıplardır.

<OopPrivateConstructorAccessDiagram />

## Örneklenemeyen sınıflar

Yalnızca statik üyelerden oluşan bir sınıfın nesnesine ihtiyaç yoktur. C# 2.0'dan (2005) önce bu tür sınıfları kapatmanın tek yolu özel bir yapıcıydı. C# 2.0 statik sınıfları (`static class`) getirdi ve Microsoft'un belgesi ikisini şöyle karşılaştırır: Statik sınıf oluşturmak, temelde yalnızca statik üyeleri ve özel bir yapıcısı olan bir sınıf oluşturmakla aynıdır; statik sınıfın avantajı, derleyicinin yanlışlıkla bir örnek üyesi eklenmediğini denetleyebilmesidir.

Fark tam olarak budur. Özel yapıcılı `Kdv` sınıfına bir örnek alanı ve kendi nesnesini üreten bir metot ekleyelim:

```csharp
Console.WriteLine(Kdv.Hesapla(1000, 20));
Console.WriteLine(Kdv.Ornek().GetType().Name);

class Kdv
{
    private Kdv() { }

    public static decimal Hesapla(decimal tutar, int oran) => tutar * oran / 100;

    public static object Ornek() => new Kdv();

    public int SonOran;
}
```

```text
200
Kdv
```

Program derlendi; derleyici yalnızca hiç atanmayan alan için `warning CS0649` verdi. "Örneklenemez" diye yazılan sınıf kendi içinden örneklendi ve bir örnek alanı taşıyor. Aynı sınıfı `static class Kdv` yapıp özel yapıcıyı silince derleyici iki hatayı da yakaladı: önce `error CS0708: 'Kdv.SonOran': cannot declare instance members in a static class`, alan silinince de `error CS0712: Cannot create an instance of the static class 'Kdv'`. Statik sınıf ayrıca mühürlüdür; değişken, parametre ya da tür argümanı olarak bile kullanılamaz ([Tekil nesneler](../04-object-structure/singleton-objects#statik-sınıf-bir-nesne-degildir)).

### Java: özel yapıcı ve `AssertionError`

Java'da üst düzey bir sınıf `static` olamaz, bu yüzden özel yapıcı hala standart yoldur. Joshua Bloch'un *Effective Java* (3. baskı, 2018) kitabının 4. maddesinin başlığı bunu söyler: "Enforce noninstantiability with a private constructor". Java'da yaygın bir ek önlem, yapıcının içine `throw new AssertionError()` yazmaktır. Böylece sınıfın kendi kodu bile yanlışlıkla nesne üretemez:

```java
public class Kdv {
    private Kdv() {
        throw new AssertionError("Kdv örneklenemez");
    }

    public static long hesapla(long tutar, int oran) {
        return tutar * oran / 100;
    }

    public static void main(String[] args) {
        System.out.println(Kdv.hesapla(1000, 20));
        Kdv k = new Kdv();
    }
}
```

```text
200
Exception in thread "main" java.lang.AssertionError: Kdv örneklenemez
	at Kdv.<init>(Kdv.java:3)
	at Kdv.main(Kdv.java:12)
```

Program `java Kdv.java` komutuyla, Java 21 ile çalıştırıldı. `main` sınıfın içinde olduğu için `new Kdv()` derlendi; nesneyi durduran yapıcının içindeki istisna oldu. Başka bir sınıftan `new Kdv()` yazmak ya da `class OzelKdv extends Kdv` ile türetmek ise derlenmez; ikisi için de `javac` aynı hatayı verdi: `error: Kdv() has private access in Kdv`.

::: tip Akılda tutun
C#'ta yalnızca statik üyelerden oluşan bir sınıfı `static class` yapın; özel yapıcı numarasına gerek yoktur. Statik sınıfların ne zaman doğru araç olduğu [Statik metotlar](../03-class-structure/static-methods#yardımcı-sınıflar) sayfasında.
:::

## Fabrika metotları ve tekil nesneler için tek kapı

Özel yapıcının en yaygın kullanımı, nesneyi bir statik metotla üretmektir. Fabrika metodunun bir adı olduğu ve önceden hazırlanmış bir nesneyi döndürebildiği [Statik metotlar](../03-class-structure/static-methods#fabrika-metotları), bir alt tür döndürebildiği ve başarısızlığı `Try` kalıbıyla bildirebildiği [Nesne oluşturma](../04-object-structure/object-creation#fabrika-metodu-ne-ekler) sayfasında gösterildi.

Özel yapıcının burada sağladığı asıl güvence şudur: Fabrika metodu tek kapı olduğu için sınıf, her değerden **kaç nesne** olacağına karar verebilir. Aşağıdaki plaka kodu sınıfı her il kodu için tek bir nesne üretir ve sonra hep onu verir:

```csharp
using System.Collections.Concurrent;

PlakaKodu ankara = PlakaKodu.Al(6);
Console.WriteLine($"{ankara}: aynı nesne mi? {ReferenceEquals(ankara, PlakaKodu.Al(6))}");
Console.WriteLine($"{PlakaKodu.Al(34)}: aynı nesne mi? {ReferenceEquals(PlakaKodu.Al(34), PlakaKodu.Al(34))}");

try
{
    PlakaKodu.Al(82);
}
catch (ArgumentOutOfRangeException hata)
{
    Console.WriteLine(hata.Message);
}

sealed class PlakaKodu
{
    private static readonly ConcurrentDictionary<int, PlakaKodu> _onbellek = new();

    public int Kod { get; }

    private PlakaKodu(int kod)
    {
        ArgumentOutOfRangeException.ThrowIfLessThan(kod, 1);
        ArgumentOutOfRangeException.ThrowIfGreaterThan(kod, 81);
        Kod = kod;
    }

    public static PlakaKodu Al(int kod) => _onbellek.GetOrAdd(kod, k => new PlakaKodu(k));

    public override string ToString() => $"Plaka kodu {Kod:00}";
}
```

```text
Plaka kodu 06: aynı nesne mi? True
Plaka kodu 34: aynı nesne mi? True
kod ('82') must be less than or equal to '81'. (Parameter 'kod')
Actual value was 82.
```

- **Her kod için tek nesne.** `GetOrAdd`, kod sözlükte varsa var olan nesneyi döndürür, yoksa yapıcıyı çağırıp sonucu ekler. İki ayrı `Al(6)` çağrısı aynı nesneyi verdi. Sınıf değişmez olduğu için bu nesneyi paylaşmak güvenlidir.
- **Doğrulama yapıcıda.** Geçersiz kod yapıcıda durdu ve önbelleğe hiçbir şey girmedi. Doğrulamayı fabrika metoduna değil yapıcıya koymanın nedeni aşağıdaki yansıma bölümünde görünecek.
- **Yapıcı yan etkisiz olmalı.** `GetOrAdd` belgesine göre metot farklı iş parçacıklarından aynı anda çağrılırsa yapıcıyı çağıran fonksiyon birden çok kez çalışabilir, ama sözlüğe yalnızca bir nesne eklenir. Fazladan kurulan nesne atılır; yapıcısı bir sayaç artırıyor ya da bir dosya açıyorsa bu iş boşa yapılmış olur.

Yapıcı dışarıya açık olsaydı herkes `new PlakaKodu(6)` yazıp ikinci bir Ankara üretebilirdi ve "aynı kod, aynı nesne" güvencesi kalmazdı.

**Tekil nesneler** bu fikrin uç noktasıdır: Sınıfın tek bir nesnesi vardır. C#'taki yazımı, yani özel yapıcı, `static readonly` bir alan ve `sealed`, iş parçacığı güvenliği ve `Lazy<T>` ile tembel oluşturma [Tekil nesneler](../04-object-structure/singleton-objects#static-readonly-ornek-ve-tur-baslatma) sayfasında anlatıldı. Singleton tasarım kalıbının kendisi Yaratımsal Tasarım Kalıpları bölümünde ele alınacak.

## Özel huni yapıcı

Özel yapıcının daha sessiz bir kullanımı, sınıfın **iç gösterimini** alan yapıcıyı gizlemektir. Aşağıdaki `Para` sınıfı tutarı kuruş olarak, bir `long` içinde saklar. Dışarıya TL alan bir yapıcı açar; bütün yollar ise kuruş alan özel yapıcıya akar:

```csharp
using System.Globalization;

var fiyat = new Para(149.90m);
var kargo = new Para(30m);
Console.WriteLine(fiyat.Topla(kargo));
Console.WriteLine(fiyat.Carp(3));

try
{
    var hatali = new Para(9.999m);
}
catch (ArgumentException hata)
{
    Console.WriteLine(hata.Message);
}

sealed class Para
{
    private static readonly CultureInfo _tr = new("tr-TR");

    private readonly long _kurus;

    public Para(decimal tl) : this(KurusaCevir(tl))
    {
    }

    private Para(long kurus)
    {
        ArgumentOutOfRangeException.ThrowIfNegative(kurus);
        _kurus = kurus;
    }

    private static long KurusaCevir(decimal tl)
    {
        if (decimal.Round(tl, 2) != tl)
            throw new ArgumentException("Tutar en fazla iki ondalık basamak taşıyabilir.", nameof(tl));
        return (long)(tl * 100);
    }

    public Para Topla(Para diger) => new(_kurus + diger._kurus);

    public Para Carp(int adet) => new(_kurus * adet);

    public override string ToString() => (_kurus / 100m).ToString("N2", _tr) + " TL";
}
```

```text
179,90 TL
449,70 TL
Tutar en fazla iki ondalık basamak taşıyabilir. (Parameter 'tl')
```

Biçimlendirme `tr-TR` kültürüyle açıkça yapıldığı için ondalık ayırıcı virgüldür. Yapıcıların görevleri ayrıldı:

- **Herkese açık yapıcı** kullanıcının dilini konuşur: TL alır, en fazla iki ondalık basamak denetler ve kuruşa çevirir.
- **Özel yapıcı** iç gösterimi alır ve her yolun uyması gereken tek kuralı denetler: tutar negatif olamaz. `Topla` ve `Carp` zaten kuruş cinsinden hesap yaptığı için doğrudan onu çağırır; TL'ye çevirip geri dönmeye gerek kalmaz.
- **İç gösterim gizli kalır.** Yarın kuruş yerine başka bir gösterim seçilirse yalnızca sınıfın içi değişir.

Özel yapıcı `public` olsaydı ne olurdu? Sınıfa dokunmadan yalnızca `private Para(long kurus)` satırını `public` yaptık ve programın başına `Console.WriteLine(new Para(150));` ekledik. Çıktı `1,50 TL` oldu: 150 TL yazmak isteyen kod 1,50 TL üretti ve hiçbir uyarı almadı. `150` bir `int`'tir; `int`'ten hem `long`'a hem `decimal`'e örtük dönüşüm vardır ve aşırı yükleme çözümlemesi `long`'u daha iyi aday sayar ([Yapıcı aşırı yükleme ve zincirleme](./constructor-overloading)). İç gösterimi alan yapıcıyı gizlemek bu karışıklığı derleme anında imkansız kılar. Yapıcılar arasındaki zincirlemenin genel kuralları da aynı sayfada.

::: warning İç gösterimi alan yapıcıyı açmayın
Aynı türden iki farklı birim alan (TL ve kuruş, saniye ve milisaniye, derece ve radyan) iki yapıcı, çağıranın yanlış olanı seçmesine kapı açar. İç birimi alan yapıcıyı `private` yapın; dışarıya birimi adında taşıyan yapıcılar ya da fabrika metotları açın.
:::

## İç içe türler ve kapalı hiyerarşi

Bir sınıfın içinde tanımlanan tür, dış sınıfın özel üyelerine, özel yapıcısı da dahil, erişebilir ([İç içe sınıf](../03-class-structure/nested-class#dıs-sınıfın-ozel-uyelerine-erisim)). Kurucu sınıfın dış sınıfın özel yapıcısını kullanması [İç içe sınıf](../03-class-structure/nested-class#kurucu-dıs-sınıfın-ozel-yapıcısını-kullanmak) sayfasında gösterildi.

Erişim türetmeyi de kapsar: Yalnızca özel yapıcıları olan bir sınıftan dışarıda türetilemez, ama içeride tanımlanan bir sınıf türetebilir. Sonuç, alt türlerinin listesi sınıfın kendi gövdesinde kapanan bir hiyerarşidir:

```csharp
Sonuc[] sonuclar = [Sonuc.Basarili(42), Sonuc.Hatali("Bağlantı kesildi")];

foreach (Sonuc sonuc in sonuclar)
{
    string metin = sonuc switch
    {
        Sonuc.Basari b => $"Başarılı: {b.Deger}",
        Sonuc.Hata h => $"Hata: {h.Mesaj}",
    };
    Console.WriteLine(metin);
}

abstract class Sonuc
{
    private Sonuc() { }

    public static Sonuc Basarili(int deger) => new Basari(deger);
    public static Sonuc Hatali(string mesaj) => new Hata(mesaj);

    public sealed class Basari(int deger) : Sonuc
    {
        public int Deger { get; } = deger;
    }

    public sealed class Hata(string mesaj) : Sonuc
    {
        public string Mesaj { get; } = mesaj;
    }
}
```

```text
warning CS8509: The switch expression does not handle all possible values of its input type (it is not exhaustive). For example, the pattern '_' is not covered.
Başarılı: 42
Hata: Bağlantı kesildi
```

`Basari` ve `Hata`, `Sonuc`'un içinde olduğu için onun özel yapıcısını `base()` ile çağırabildi. Dosyanın sonuna `class Iptal : Sonuc { }` eklemek ise derlenmez: `error CS0122: 'Sonuc.Sonuc()' is inaccessible due to its protection level`. Üçüncü bir sonuç türü ancak `Sonuc`'un kaynak kodu değiştirilerek eklenebilir; aynı derlemedeki başka bir dosya bile ekleyemez.

<OopPrivateConstructorClosedHierarchyDiagram />

Uyarı satırı bu yöntemin sınırını gösteriyor. Hiyerarşi gerçekte kapalı, ama derleyici bunu bir kural olarak bilmiyor ve `switch`'in her durumu kapsadığını kabul etmiyor; bir `_` kolu istiyor. Java 17'nin `sealed ... permits` yazımı ve C# 15'in (Kasım 2026, .NET 11 SDK) `closed` sınıfları bu bilgiyi dile taşır ve eksik kolları derleyiciye yakalatır ([Mühürlü sınıf](../03-class-structure/sealed-class#c-15-closed-sınıflar)). .NET 10'u hedefleyen kodda özel yapıcı hala hiyerarşiyi kapatmanın yoludur; yalnızca `_` kolunu kendiniz yazarsınız.

## Yansıma ve serileştiriciler kapıyı açar

Erişim belirleyicileri derleyicinin kurallarıdır. Yansıma bu kuralları çalışma anında aşabilir: `Activator.CreateInstance(tur, nonPublic: true)` gizli bir parametresiz yapıcıyı da kullanır ([Nesne oluşturma](../04-object-structure/object-creation#calısma-anında-turden-nesne-activator)). Bunun özel yapıcıya dayanan kalıplara etkisine bakalım:

```csharp
using System.Collections.Concurrent;
using System.Reflection;

var ikinci = (Ayarlar)Activator.CreateInstance(typeof(Ayarlar), nonPublic: true)!;
Console.WriteLine($"Tekil nesne korundu mu? {ReferenceEquals(Ayarlar.Ornek, ikinci)}");

ConstructorInfo gizli = typeof(PlakaKodu).GetConstructor(BindingFlags.Instance | BindingFlags.NonPublic, [typeof(int)])!;
var sahte = (PlakaKodu)gizli.Invoke([6]);
Console.WriteLine($"Önbellek korundu mu? {ReferenceEquals(sahte, PlakaKodu.Al(6))}");

try
{
    gizli.Invoke([99]);
}
catch (TargetInvocationException hata)
{
    Console.WriteLine($"{hata.InnerException!.GetType().Name}: {hata.InnerException.Message}");
}

sealed class Ayarlar
{
    public static readonly Ayarlar Ornek = new();

    private Ayarlar() { }
}

// PlakaKodu: fabrika metodu bölümündeki sınıfın aynısı
```

```text
Tekil nesne korundu mu? False
Önbellek korundu mu? False
ArgumentOutOfRangeException: kod ('99') must be less than or equal to '81'. (Parameter 'kod')
Actual value was 99.
```

Yansıma tekil nesnenin ikinci bir örneğini üretti ve önbelleği atlayıp ikinci bir 6 numaralı plaka kurdu: Fabrika metodunun verdiği bütün güvenceler gitti. Ama 99 numaralı plaka kurulamadı, çünkü doğrulama yapıcının içindeydi ve yansıma da yapıcıyı çalıştırır. Kural şudur: Nesnenin geçerliliğini yapıcıda denetleyin; fabrika metodu yalnızca kaç nesne üretileceğine karar versin. Yapıcıyı hiç çalıştırmayan `GetUninitializedObject` ise bu son kapıyı da atlar ([Nesne oluşturma](../04-object-structure/object-creation#yapıcısız-nesne-getuninitializedobject)).

### `System.Text.Json` ve `[JsonConstructor]`

Serileştiriciler de yansıma kullanır, ama varsayılan olarak erişim kurallarına uyar. Microsoft'un belgesine göre .NET 7 ve öncesinde `[JsonConstructor]` niteliği yalnızca `public` yapıcılarda kullanılabiliyordu; .NET 8'den beri yansıma modu bu nitelikle işaretlenmiş `public` olmayan yapıcıları da destekler, .NET 11'den beri kaynak üretme modu da. Örnek `JsonSerializer`'ı yansımayla kullandığı için ilk satırda `#:property PublishAot=false` var ([Nesne serileştirme](../04-object-structure/object-serialization#yansıma-kaynak-uretimi-ve-publishaot)):

```csharp
#:property PublishAot=false
using System.Text.Json;
using System.Text.Json.Serialization;

var urun = JsonSerializer.Deserialize<Urun>("""{"Ad":"Kalem","Stok":12}""")!;
Console.WriteLine($"{urun.Ad}: {urun.Stok} adet");

var hatali = JsonSerializer.Deserialize<Urun>("""{"Ad":"Silgi","Stok":-3}""");

sealed class Urun
{
    public string Ad { get; }
    public int Stok { get; }

    [JsonConstructor]
    private Urun(string ad, int stok)
    {
        ArgumentOutOfRangeException.ThrowIfNegative(stok);
        Ad = ad;
        Stok = stok;
    }

    public static Urun Yeni(string ad) => new(ad, 0);
}
```

```text
Kalem: 12 adet
Unhandled exception. System.ArgumentOutOfRangeException: stok ('-3') must be a non-negative value. (Parameter 'stok')
Actual value was -3.
```

Serileştirici özel yapıcıyı kullandı ve değerleri parametre olarak verdi; negatif stok yapıcıda durdu. Niteliği silince aynı program ilk satırda durdu: `System.NotSupportedException: Deserialization of types without a parameterless constructor, a singular parameterized constructor, or a parameterized constructor annotated with 'JsonConstructorAttribute' is not supported. Type 'Urun'.` Tek yapıcı özel olduğu için serileştirici onu "tek parametreli yapıcı" saymadı. Yani özel yapıcıyı serileştiriciye açmak bilinçli bir karardır. Serileştiricinin yapıcı seçme kuralları [Ters serileştirme](../04-object-structure/object-deserialization#serilestirici-nesneyi-nasıl-kurar) sayfasında.

## Öteki erişim düzeyleri

Yapıcı, bir üyenin alabileceği bütün erişim düzeylerini alabilir. Bir yapıcı için soru iki tanedir: `new` ile kim nesne üretebilir ve `: base(...)` ile kim ondan türetebilir? Microsoft'un erişim belirleyicileri tablosundan yapıcıya uyarlanmış hali:

| Yapıcı | `new` ile kim üretebilir? | Kim türetebilir? |
| --- | --- | --- |
| `public` | Herkes | Herkes |
| `protected internal` | Aynı derleme | Herkes |
| `internal` | Aynı derleme | Aynı derleme |
| `protected` | Yalnızca sınıfın kendisi (ve iç içe türleri) | Herkes |
| `private protected` (C# 7.2) | Yalnızca sınıfın kendisi (ve iç içe türleri) | Aynı derlemedeki sınıflar |
| `private` | Yalnızca sınıfın kendisi (ve iç içe türleri) | Yalnızca iç içe türler |

Derleme (**assembly**), tek seferde derlenen bir `.dll` ya da `.exe` dosyasıdır. Soyut sınıflarda `protected` yapıcının neden doğru seçim olduğu ve .NET'in tasarım kılavuzunun kuralı [Soyut sınıf](../03-class-structure/abstract-class#korumalı-yapıcı) sayfasında anlatıldı. `internal` yapıcı, türü herkese gösterip nesnesini yalnızca kendi kitaplığınızın üretmesini istediğinizde kullanılır: Dışarıdaki kod türü değişken olarak kullanır, ama nesneyi kitaplığın bir metodundan alır. Erişim belirleyicilerinin tamamı Erişim Belirleyicileri bölümünde ele alınacak.

## Python: özel yapıcı yoktur

Python'da erişim belirleyicisi yoktur. Python belgesi bunu açıkça söyler: Yalnızca nesnenin içinden erişilebilen "özel" örnek değişkenleri Python'da yoktur; ama Python kodunun çoğunun uyduğu bir gelenek vardır: Alt çizgiyle başlayan bir ad (`_spam`), API'nin herkese açık olmayan bir parçası sayılmalıdır. Özel yapıcının yerini bu gelenek, `__init__` içinde bir denetim ve bir sınıf metodu (`@classmethod`) olarak yazılan fabrika birlikte tutar:

```python
_ANAHTAR = object()


class PlakaKodu:
    _onbellek = {}

    def __init__(self, kod, *, _anahtar=None):
        if _anahtar is not _ANAHTAR:
            raise TypeError("PlakaKodu.al(kod) kullanın")
        if not 1 <= kod <= 81:
            raise ValueError(f"geçersiz plaka kodu: {kod}")
        self.kod = kod

    @classmethod
    def al(cls, kod):
        if kod not in cls._onbellek:
            cls._onbellek[kod] = cls(kod, _anahtar=_ANAHTAR)
        return cls._onbellek[kod]


print(PlakaKodu.al(6) is PlakaKodu.al(6))

try:
    PlakaKodu(6)
except TypeError as hata:
    print("TypeError:", hata)

kacak = PlakaKodu(6, _anahtar=_ANAHTAR)
print(kacak is PlakaKodu.al(6))
```

```text
True
TypeError: PlakaKodu.al(kod) kullanın
False
```

`_ANAHTAR` modülün içinde bir nesnedir ve yalnızca `al` onu yapıcıya verir. Doğrudan `PlakaKodu(6)` yazan kod `TypeError` aldı. Ama son satır sınırı gösteriyor: Anahtarı bilen ya da modülden alan kod yine ikinci bir nesne üretti. Python'da bu bir güvence değil, bir uyarıdır; C#'taki derleme hatasının yerini çalışma anında bir istisna alır. Python'ın nesne üretimini `__new__` ile ele geçirme yolu [Nesne oluşturma](../04-object-structure/object-creation#python-da-iki-asama-new-ve-init) sayfasında.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| özel yapıcı | private constructor | Yalnızca kendi sınıfının içinden (ve iç içe türlerinden) çağrılabilen yapıcı. |
| örneklenemeyen sınıf | noninstantiable class | Nesnesi üretilmesi istenmeyen, yalnızca statik üyeleri olan sınıf. |
| statik sınıf | static class | Örneklenemeyen, türetilemeyen ve örnek üyesi olamayan C# sınıfı (C# 2.0). |
| fabrika metodu | factory method | Nesneyi yapıcı yerine üreten ve döndüren statik metot. |
| iç gösterim | internal representation | Sınıfın veriyi içeride sakladığı biçim; örneğin tutarı kuruş olarak tutmak. |
| kapalı hiyerarşi | closed hierarchy | Alt türlerinin listesi önceden belli olan ve dışarıdan genişletilemeyen sınıf hiyerarşisi. |
| yansıma | reflection | Türlerin üyelerini çalışma anında bulup kullanmayı sağlayan, erişim kurallarını aşabilen araç. |
| derleme | assembly | Tek seferde derlenen `.dll` ya da `.exe` dosyası; `internal` erişimin sınırı. |

## Özet

::: tip Özet
- Özel yapıcı dışarıdaki `new`'u, `new()` kısıtını (CS0310) ve dışarıdan türetmeyi (CS0122) kapatır. Sınıfın statik metotları, öteki yapıcıları ve iç içe türleri onu çağırabilir; boş bir özel yapıcı derleyicinin vereceği yapıcıyı da engeller.
- Yalnızca statik üyeleri olan bir sınıf için C#'ta `static class` özel yapıcıdan iyidir: Derleyici örnek üyelerini (CS0708) ve sınıfın içinden `new`'u (CS0712) da yakalar. Java'da özel yapıcı ve içine `AssertionError` hala standart yoldur.
- Fabrika metodu tek kapı olunca sınıf her değerden kaç nesne olacağına karar verebilir; tekil nesne bunun uç noktasıdır. Doğrulamayı yapıcıda tutun, çünkü yansıma fabrikayı atlar ama yapıcıyı çalıştırır.
- İç gösterimi alan yapıcıyı `private` yapıp herkese açık yapıcıları ona zincirlemek, birim karışıklığını derleme anında engeller.
- Yalnızca özel yapıcıları olan bir sınıftan yalnızca iç içe türler türetebilir; bu, kapalı bir hiyerarşi kurar. Derleyici bunu bilmediği için `switch` bir `_` kolu ister; C# 15 `closed` bu boşluğu doldurur.
- `System.Text.Json` özel bir yapıcıyı yalnızca `[JsonConstructor]` ile işaretlenirse kullanır (yansıma modunda .NET 8'den beri).
- `protected`, `internal`, `protected internal` ve `private protected` (C# 7.2) yapıcılar üretmeyi ve türetmeyi farklı sınırlarla açar. Python'da özel yapıcı yoktur; alt çizgi geleneği, `__init__` içinde denetim ve sınıf metodu fabrikası onun yerini tutar.
:::

## Kaynaklar

- [Microsoft Learn: Private Constructors (C# Programming Guide)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/private-constructors)
- [Microsoft Learn: Static Classes and Static Class Members](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/static-classes-and-static-class-members)
- [Microsoft Learn: Access Modifiers (C# Programming Guide)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/access-modifiers)
- [Microsoft Learn: ConcurrentDictionary.GetOrAdd Method](https://learn.microsoft.com/en-us/dotnet/api/system.collections.concurrent.concurrentdictionary-2.getoradd)
- [Microsoft Learn: Use immutable types and properties (System.Text.Json)](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/immutability)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- Joshua Bloch, *Effective Java*, 3. baskı, Addison-Wesley, 2018, Madde 4: "Enforce noninstantiability with a private constructor" ([InformIT](https://www.informit.com/store/effective-java-9780134685991))
- [Error Prone: PrivateConstructorForUtilityClass](https://errorprone.info/bugpattern/PrivateConstructorForUtilityClass)
- [Python docs: Classes, Private Variables](https://docs.python.org/3/tutorial/classes.html#private-variables)
