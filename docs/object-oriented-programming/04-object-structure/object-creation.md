---
title: Nesne oluşturma (Object Creation)
description: Bir nesnenin ortaya çıkabileceği yolların haritası; fabrika metotlarının alt tür döndürmesi ve TryOlustur biçimi, Activator ile çalışma anında türden nesne üretmek ve new T(), yapıcıyı hiç çalıştırmayan GetUninitializedObject, Python'da __new__ ve __init__, JavaScript'te nesne değişmezleri ve Reflect.construct, nesneyi kimin oluşturması gerektiği ve oluşturmanın bellek maliyeti.
---

# Nesne oluşturma (Object Creation)

[Nesne örnekleme](../02-core-concepts/object-instantiation) sayfasında bir nesnenin `new` ile nasıl doğduğunu adım adım gördünüz. Ama `new` tek yol değildir. Nesneler bir fabrika metodundan, çalışma anında elde edilen bir `Type` nesnesinden, bir kopyadan, bir JSON metninden, hatta hiçbir yapıcı çalışmadan da ortaya çıkabilir. Bu sayfa bu yolların haritasını çıkarır, her birinde yapıcının çalışıp çalışmadığını gösterir ve oluşturmanın bir bedeli olduğunu ölçer.

::: info Bu konuda
- Bir nesnenin doğabileceği yollar ve hangilerinin yapıcıyı çalıştırdığı
- Fabrika metotları: alt tür döndürmek ve `TryOlustur` biçimi
- Çalışma anında türden nesne: `Activator.CreateInstance` ve `new T()`
- Yapıcısız nesne: `RuntimeHelpers.GetUninitializedObject`
- Python'da iki aşama: `__new__` ve `__init__`
- JavaScript'te nesne değişmezleri ve `Reflect.construct`
- Nesneyi kim oluşturmalı?
- Oluşturmanın maliyeti: ölçmek ve yeniden kullanmak
:::

## Bir nesnenin doğduğu yollar

C#'ta bir sınıfın nesnesi hangi yoldan gelirse gelsin yönetilen heap'te doğar. Yollar arasındaki asıl fark, nesne için yer ayrıldıktan sonra **hangi kodun çalıştığıdır**. `new` ifadesinin dört adımı (yer ayırma, sıfırlama, yapıcı, referans) [Nesne örnekleme](../02-core-concepts/object-instantiation#new-ifadesinin-dort-adımı) sayfasında anlatıldı. Aşağıdaki tablo, aynı soruyu öteki yollar için sorar:

| Yol | Örnek | Yapıcı çalışır mı? | Ayrıntı |
| --- | --- | --- | --- |
| `new` ifadesi | `new Hesap("Ayşe", 100)` | Evet | [Nesne örnekleme](../02-core-concepts/object-instantiation) |
| Nesne başlatıcı | `new Hesap { Sahip = "Ayşe" }` | Evet; ardından özellikler atanır | [Nesne başlatma](../02-core-concepts/object-initialization) |
| Fabrika metodu | `Sicaklik.Celsius(21)` | Evet; sınıfın içindeki `new` ile | Aşağıda |
| Türden üretme | `Activator.CreateInstance(tur)` | Evet; hangi yapıcının çalışacağı çalışma anında seçilir | Aşağıda |
| Kopyalama | `MemberwiseClone()`, `with` | `MemberwiseClone` yapıcı çalıştırmaz; `with` derleyicinin ürettiği kopyalama yapıcısını çalıştırır | [Nesne kopyalama](./object-cloning) |
| Ters serileştirme | `JsonSerializer.Deserialize<Hesap>(json)` | System.Text.Json'da evet; başka serileştiricilerde değişir | [Ters serileştirme](./object-deserialization) |
| Yapıcısız oluşturma | `RuntimeHelpers.GetUninitializedObject(tur)` | Hayır | Aşağıda |

Bu soru önemlidir, çünkü yapıcı sınıfın ilk kapısıdır. [Sınıf](../02-core-concepts/class#sınıf-degismezi-sınıfın-her-zaman-korudugu-kural) sayfasında gördüğünüz gibi, sınıf değişmezi (**class invariant**) önce yapıcıda denetlenir. Yapıcıyı atlayan bir yol, o denetimi de atlar.

<OopObjectCreationPathsDiagram />

::: tip Akılda tutun
Bir nesnenin nereden geldiğini sorarken asıl soru şudur: Yapıcı çalıştı mı? Çalışmadıysa, sınıfın kuralını o yolu kullanan kod korumak zorundadır.
:::

## Fabrika metodu ne ekler?

Yapıcıyı gizleyip nesneyi statik bir metotla üretmek, yani fabrika metodu (**factory method**), [Statik metotlar](../03-class-structure/static-methods#fabrika-metotları) sayfasında anlatıldı. Orada fabrika metodunun bir adı olduğunu ve her çağrıda yeni nesne üretmek yerine önceden hazırlanmış bir nesneyi döndürebildiğini gördünüz. Bir yapıcının yapamadığı iki şey daha var: Fabrika metodu bir **alt tür** döndürebilir ve geçersiz girdide hata fırlatmak yerine **başarısız olduğunu bildirebilir**.

```csharp
using System.Diagnostics.CodeAnalysis;

Kanal birinci = Kanal.Olustur("ayse@ornek.com");
Kanal ikinci = Kanal.Olustur("5550001122");
Console.WriteLine($"{birinci.GetType().Name}: {birinci.Gonder("Toplantı saat 10'da")}");
Console.WriteLine($"{ikinci.GetType().Name}: {ikinci.Gonder("Toplantı saat 10'da")}");

foreach (string girdi in new[] { "mert@ornek.com", "mert.ornek.com" })
{
    if (Eposta.TryOlustur(girdi, out Eposta? eposta))
        Console.WriteLine($"Geçerli: {eposta.Deger}");
    else
        Console.WriteLine($"Geçersiz: {girdi}");
}

abstract class Kanal
{
    public static Kanal Olustur(string adres) =>
        adres.Contains('@') ? new EpostaKanali(adres) : new SmsKanali(adres);

    public abstract string Gonder(string mesaj);

    private sealed class EpostaKanali(string adres) : Kanal
    {
        public override string Gonder(string mesaj) => $"{adres} adresine e-posta: {mesaj}";
    }

    private sealed class SmsKanali(string numara) : Kanal
    {
        public override string Gonder(string mesaj) => $"{numara} numarasına SMS: {mesaj}";
    }
}

sealed class Eposta
{
    public string Deger { get; }

    private Eposta(string deger) => Deger = deger;

    public static bool TryOlustur(string metin, [NotNullWhen(true)] out Eposta? eposta)
    {
        int at = metin.IndexOf('@');
        eposta = at > 0 && at == metin.LastIndexOf('@') && at < metin.Length - 1 ? new Eposta(metin) : null;
        return eposta is not null;
    }
}
```

```text
EpostaKanali: ayse@ornek.com adresine e-posta: Toplantı saat 10'da
SmsKanali: 5550001122 numarasına SMS: Toplantı saat 10'da
Geçerli: mert@ornek.com
Geçersiz: mert.ornek.com
```

- **Alt tür döndürmek.** `Kanal.Olustur`'un dönüş türü `Kanal`'dır, ama gelen nesne adrese göre ya `EpostaKanali` ya da `SmsKanali` oldu. Bu iki sınıf `Kanal`'ın içinde `private` olarak tanımlandığı için dışarıdaki kod onların adını bile yazamaz; yalnızca `Kanal` sözleşmesini görür. `new` bunu yapamaz: `new X(...)` her zaman tam olarak `X` türünden bir nesne üretir. .NET'te de aynı kalıp vardır. Bu sayfa için yapılan bir denemede `Encoding.GetEncoding("utf-8")` çağrısı, dönüş türü `Encoding` olduğu halde `UTF8EncodingSealed` adlı iç bir alt türün nesnesini verdi.
- **Başarısızlığı bildirmek.** `TryOlustur`, geçersiz bir adres için istisna fırlatmak yerine `false` döndürür. Kullanıcının yazdığı bir metnin hatalı olması beklenen bir durumdur. .NET tasarım kılavuzu, sık başarısız olan işlerde istisnanın performansı ciddi biçimde düşürebileceğini söyler ve bu iş için Try-Parse kalıbını önerir: adı `Try` ile başlayan, `bool` döndüren ve sonucu `out` parametresiyle veren bir metot. `int.TryParse` ve `DateTime.TryParse` bu kalıbı izler. Kılavuz, her `Try` metodunun yanında hata fırlatan bir eşinin de bulunmasını ister; örneği kısa tutmak için burada yazılmadı. `[NotNullWhen(true)]` niteliği derleyiciye "metot `true` döndürdüyse `eposta` `null` değildir" der; bu yüzden `eposta.Deger` satırı hiçbir boş değer uyarısı vermedi.

Bu sayfadaki "fabrika metodu", nesne üreten bir metottur. Aynı adı taşıyan Fabrika Metodu tasarım kalıbı (alt sınıfların hangi nesnenin üretileceğine karar verdiği bir yapı) Yaratımsal Tasarım Kalıpları bölümünde ayrıntılı ele alınacak.

## Çalışma anında türden nesne: `Activator`

Bazen hangi sınıfın nesnesini üreteceğinizi program yazılırken bilmezsiniz: Sınıfın adı bir ayar dosyasından, bir eklentiden ya da bir veritabanı kaydından gelir. [Sınıf ifadesi](../03-class-structure/class-expression#type-nesneleri-sınıfın-tarifi) sayfasında `Activator.CreateInstance`'ın bir `Type` nesnesinden nesne ürettiğini ve parametresiz yapıcı bulamayınca `MissingMethodException` fırlattığını gördünüz. Burada adı bir metin olarak gelen türü bulalım ve neyin ters gidebileceğine bakalım.

Bu sayfadaki yansıma (**reflection**) kullanan örneklerin ilk satırında `#:property PublishAot=false` yazar. `dotnet run dosya.cs` ile çalışan programlarda yerel AOT varsayılan olarak açıktır ve yansıma çağrıları için uyarı üretir; bu satır onu kapatır. Nedeni [Nesne serileştirme](./object-serialization#yansıma-kaynak-uretimi-ve-publishaot) sayfasında anlatılıyor.

```csharp
#:property PublishAot=false

string[] ayardakiAdlar = ["Daire", "Kare", "Altigen"];

foreach (string ad in ayardakiAdlar)
{
    Type? tur = Type.GetType(ad);
    if (tur is null)
        Console.WriteLine($"{ad}: böyle bir tür yok");
    else
        Console.WriteLine($"{ad}: alan {((Sekil)Activator.CreateInstance(tur, 2.0)!).Alan():F0}");
}

abstract class Sekil { public abstract double Alan(); }
class Daire(double r) : Sekil { public override double Alan() => Math.PI * r * r; }
class Kare(double a) : Sekil { public override double Alan() => a * a; }
```

```text
Daire: alan 13
Kare: alan 4
Altigen: böyle bir tür yok
```

`Type.GetType("Daire")`, adı verilen türü bulursa onun `Type` nesnesini, bulamazsa `null` döndürür; belgesine göre istisna fırlatmaz. Microsoft'un belgesi, tür o anda çalışan derlemedeyse ad alanıyla birlikte adının yeterli olduğunu, başka bir derlemedeki tür için derleme adını da içeren tam adın gerektiğini söyler. `Altigen` diye bir sınıf olmadığı için program onu atladı.

Derleyici `new Daire(2.0)` yazdığınızda yapıcıyı denetler. `Activator` ise her şeyi çalışma anına bırakır. Yarıçapı negatifse istisna fırlatan bir `Daire` ve yalnızca `private` yapıcısı olan bir `Ayarlar` sınıfıyla dört deneme yapalım:

```csharp
#:property PublishAot=false

Dene("Yanlış türde argüman", () => Activator.CreateInstance(typeof(Daire), "iki"));
Dene("Yapıcı hata fırlatırsa", () => Activator.CreateInstance(typeof(Daire), -1.0));
Dene("Gizli yapıcı", () => Activator.CreateInstance(typeof(Ayarlar)));
Dene("Gizli yapıcı, nonPublic: true", () => Activator.CreateInstance(typeof(Ayarlar), nonPublic: true));

static void Dene(string baslik, Func<object?> uret)
{
    try
    {
        Console.WriteLine($"{baslik}: {uret()}");
    }
    catch (Exception hata)
    {
        Console.WriteLine($"{baslik}: {hata.GetType().Name}: {hata.Message}");
        if (hata.InnerException is { } ic)
            Console.WriteLine($"  İç hata: {ic.GetType().Name}: {ic.Message}");
    }
}

class Daire
{
    public Daire(double r) => ArgumentOutOfRangeException.ThrowIfNegative(r);
}

class Ayarlar { private Ayarlar() { } }
```

```text
Yanlış türde argüman: MissingMethodException: Constructor on type 'Daire' not found.
  İç hata: MissingMethodException: Member not found.
Yapıcı hata fırlatırsa: TargetInvocationException: Exception has been thrown by the target of an invocation.
  İç hata: ArgumentOutOfRangeException: r ('-1') must be a non-negative value. (Parameter 'r')
Actual value was -1.
Gizli yapıcı: MissingMethodException: No parameterless constructor defined for type 'Ayarlar'.
Gizli yapıcı, nonPublic: true: Ayarlar
```

- **Yanlış argüman.** `new Daire("iki")` derlenmezdi. `Activator` ise bir `string` alan yapıcı aradı, bulamadı ve program çalışırken `MissingMethodException` fırlattı.
- **Yapıcının kendi hatası.** Yapıcı `ArgumentOutOfRangeException` fırlattı, ama dışarıya `TargetInvocationException` çıktı. Yansıma, çağırdığı kodun hatasını bu istisnanın içine sarar; asıl neden `InnerException`'dadır. `catch (ArgumentOutOfRangeException)` yazan kod bu hatayı hiç yakalayamaz.
- **Kapalı kapı.** `Ayarlar`'ın yapıcısı `private`'tır; sınıf "beni dışarıdan üretmeyin" demiştir. Varsayılan çağrı buna uydu. `nonPublic: true` ise, belgesindeki tanımla, gizli bir parametresiz yapıcının da eşleşmesine izin verir ve kapıyı açtı. Yansıma erişim belirleyicilerinin sınırını aşabilir; bunu yapan kod, sınıfın tasarımını bilerek çiğner.

### `new T()` aslında `Activator`'dır

Genel bir metotta `new T()` yazabilmek için `where T : new()` kısıtı gerekir; kısıt [Genel sınıf](../03-class-structure/generic-class#kısıtlar-tur-argumanından-ne-beklendigi) sayfasında anlatıldı. Microsoft'un `Activator.CreateInstance<T>()` belgesi, derleyicilerin tür parametresiyle belirtilen türleri örneklemek için bu metodu kullandığını ve `new T()` ifadesinin uygulamasının onu çağırdığını söyler. Yapıcının içinden çağrı yığınına bakarak bunu görebilirsiniz:

```csharp
#:property PublishAot=false
using System.Diagnostics;

Uret<Kayit>();
Activator.CreateInstance<Daire>();

static T Uret<T>() where T : new() => new T();

class Kayit
{
    public Kayit()
    {
        foreach (StackFrame cerceve in new StackTrace().GetFrames().Take(3))
            Console.WriteLine($"  {cerceve.GetMethod()!.DeclaringType!.Name}.{cerceve.GetMethod()!.Name}");
    }
}

class Daire(double r) { public double R => r; }
```

```text
  Kayit..ctor
  RuntimeType.CreateInstanceOfT
  Activator.CreateInstance
Unhandled exception. System.MissingMethodException: Cannot dynamically create an instance of type 'Daire'. Reason: No parameterless constructor defined.
```

İlk üç satır, `Kayit`'ın yapıcısını (`.ctor`) çağıranın `Activator.CreateInstance` olduğunu gösteriyor; kaynak kodda ise yalnızca `new T()` yazıyor. Son satır farkı gösteriyor: `Activator.CreateInstance<Daire>()` doğrudan çağrıldığında kısıt yoktur ve parametresiz yapıcısı olmayan `Daire` için hata program çalışırken çıktı. Aynı türle `Uret<Daire>()` yazsaydınız, `new()` kısıtı sayesinde derleyici bunu CS0310 hatasıyla program çalışmadan reddederdi.

::: tip Akılda tutun
Tür derleme anında biliniyorsa `new` yazın; tür bir tür parametresiyse `new()` kısıtını kullanın. `Activator`'a yalnızca türün adı gerçekten çalışma anında geldiğinde başvurun ve hatalarının da çalışma anında geleceğini bilin.
:::

## Yapıcısız nesne: `GetUninitializedObject`

`System.Runtime.CompilerServices` ad alanındaki `RuntimeHelpers.GetUninitializedObject`, bir türün nesnesini **hiçbir yapıcı ve hiçbir alan başlatıcısı çalıştırmadan** oluşturur. Bellek ayrılır, sıfırlanır ve referans döner; `new`'un dört adımından üçüncüsü hiç olmaz:

```csharp
using System.Runtime.CompilerServices;

var normal = new Hesap("Ayşe");
Console.WriteLine($"new ile   : {normal}");

var yapicisiz = (Hesap)RuntimeHelpers.GetUninitializedObject(typeof(Hesap));
Console.WriteLine($"yapıcısız : {yapicisiz}");

yapicisiz.ParaYatir(50);

class Hesap
{
    private readonly List<decimal> _hareketler = new();

    public string Sahip { get; }

    public Hesap(string sahip)
    {
        Console.WriteLine("(yapıcı çalıştı)");
        ArgumentException.ThrowIfNullOrWhiteSpace(sahip);
        Sahip = sahip;
    }

    public void ParaYatir(decimal tutar) => _hareketler.Add(tutar);

    public override string ToString() =>
        $"Sahip = {Sahip ?? "null"}, _hareketler = {(_hareketler is null ? "null" : "liste")}";
}
```

```text
(yapıcı çalıştı)
new ile   : Sahip = Ayşe, _hareketler = liste
yapıcısız : Sahip = null, _hareketler = null
Unhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.
   at Hesap.ParaYatir(Decimal tutar)
```

İkinci nesne için "(yapıcı çalıştı)" satırı hiç yazılmadı ve sonuç sınıfın sözünü iki yerden bozuyor:

- `Sahip`, yapıcıdaki `ThrowIfNullOrWhiteSpace` denetimine rağmen `null`'dır. Normalde imkansız olan bir şey, sahibi olmayan bir hesap ortaya çıktı.
- `_hareketler` alanının başlatıcısı (`= new()`) da çalışmadı. `readonly` alan `null` kaldı ve ilk `ParaYatir` çağrısı `NullReferenceException` ile çöktü. Sınıfın hiçbir metodu, kendi alanının `null` olabileceğini hesaba katmamıştı; katması da gerekmiyordu.

Bu metot neden var? Microsoft'un eski `FormatterServices.GetUninitializedObject` belgesi cevabı verir: Nesne sıfırlanmış olarak gelir ve hiçbir yapıcı çalışmaz, bu yüzden nesne kendi gözünde geçerli bir durumda olmayabilir; metot yalnızca, bütün alanların hemen ardından doldurulacağı **ters serileştirme** için kullanılmalıdır. Baytlardan nesne kuran bir serileştirici, yapıcının hangi argümanları istediğini bilmeden alanları doğrudan veriden doldurmak ister. `FormatterServices` .NET 8'de eskimiş (**obsolete**) ilan edildi (`SYSLIB0050`); belgesi yerine `RuntimeHelpers.GetUninitializedObject`'i önerir. Metodun sınırları da vardır: Bu sayfa için yapılan denemede `typeof(string)` verildiğinde `ArgumentException: Uninitialized Strings cannot be created.`, soyut bir sınıf verildiğinde `MemberAccessException: Cannot create an abstract class.` fırlattı.

::: warning Yapıcıyı atlayan oluşturma, sınıfın kuralını da atlar
`GetUninitializedObject` ile ya da onu kullanan eski bir serileştiriciyle oluşan nesne, yapıcıdaki hiçbir denetimden geçmemiştir. Uygulama kodunda bu metodu kullanmayın. Kullandığınız bir kütüphane nesneleri böyle oluşturuyorsa, nesne geldikten sonra kuralları kendiniz denetleyin. Güvenilmeyen veriden nesne kurmanın tehlikeleri [Ters serileştirme](./object-deserialization) sayfasında anlatılıyor.
:::

## Python'da iki aşama: `__new__` ve `__init__`

C#'ta yer ayırmayı ve sıfırlamayı çalışma zamanı yapar, siz yalnızca yapıcıyı yazarsınız. Python ise iki aşamayı da size açar. Python'un veri modeli belgesine göre `__new__` yeni nesneyi **oluşturur**, `__init__` onu **özelleştirir**; ikisi birlikte çalışır. Sırayı yazdıralım:

```python
class Nokta:
    def __new__(cls, *args):
        print(f"1. __new__ çağrıldı, cls = {cls.__name__}, args = {args}")
        nesne = super().__new__(cls)
        print(f"2. __new__ nesneyi oluşturdu, id = {id(nesne)}")
        return nesne

    def __init__(self, x, y):
        print(f"3. __init__ çağrıldı, self id = {id(self)}")
        self.x = x
        self.y = y


n = Nokta(3, 4)
print(f"4. Çağıran nesneyi aldı, id = {id(n)}, x = {n.x}")
```

```text
1. __new__ çağrıldı, cls = Nokta, args = (3, 4)
2. __new__ nesneyi oluşturdu, id = 4386621824
3. __init__ çağrıldı, self id = 4386621824
4. Çağıran nesneyi aldı, id = 4386621824, x = 3
```

Kod Python 3.15 ile çalıştırıldı; `id` değeri her çalıştırmada farklıdır, ama üç satırda da aynı olması önemlidir. `Nokta(3, 4)` çağrısı önce `__new__`'u sınıfın kendisiyle (`cls`) çağırdı. `__new__` asıl işi `super().__new__(cls)` ile, yani `object`'e yaptırdı ve boş nesneyi döndürdü. Python sonra aynı nesneyi `self` olarak `__init__`'e verdi ve en sonunda çağırana döndürdü. Belgenin kuralı açıktır: `__new__`'un döndürdüğü şey `cls`'nin bir örneği değilse `__init__` hiç çağrılmaz.

<OopObjectCreationPythonPhasesDiagram />

### `__new__` ne zaman gerekir?

Belge, `__new__`'un asıl amacını da söyler: `int`, `str` ve `tuple` gibi **değişmez** türlerden türeyen sınıfların oluşturmayı özelleştirebilmesi. Değişmez bir nesnenin içeriği oluşturulduğu anda belli olmalıdır; `__init__` çalıştığında artık çok geçtir. Yalnızca `__init__(self, enlem, boylam)` yazan bir `Koordinat(tuple)` sınıfı denendiğinde `Koordinat(41.0, 29.0)` çağrısı `TypeError: tuple expected at most 1 argument, got 2` hatasıyla durur: İki argüman önce `tuple`'ın kendi `__new__`'una gider ve o tek bir dizi bekler. Doğru yol, argümanları `__new__`'da karşılamaktır:

```python
class Koordinat(tuple):
    def __new__(cls, enlem, boylam):
        if not -90 <= enlem <= 90:
            raise ValueError(f"enlem -90 ile 90 arasında olmalı: {enlem}")
        return super().__new__(cls, (enlem, boylam))


k = Koordinat(41.0, 29.0)
print(k, k[0], isinstance(k, tuple))
```

```text
(41.0, 29.0) 41.0 True
```

`__new__` argümanları doğruladı ve tek bir demet olarak `tuple.__new__`'a verdi. Doğrulama da burada, nesne doğmadan önce yapıldı; doğduktan sonra demetin elemanları zaten değiştirilemez.

`__new__`'un ikinci kullanımı, yeni nesne yerine **var olan** bir nesneyi döndürmektir. Bu, C#'taki önbellekli fabrika metodunun Python'daki karşılığıdır, ama bir tuzağı vardır:

```python
class Renk:
    _onbellek = {}

    def __new__(cls, ad):
        anahtar = ad.lower()
        if anahtar not in cls._onbellek:
            cls._onbellek[anahtar] = super().__new__(cls)
        return cls._onbellek[anahtar]

    def __init__(self, ad):
        print(f"  __init__: {ad}")
        self.ad = ad


a = Renk("Kirmizi")
b = Renk("KIRMIZI")
print(a is b, a.ad)
```

```text
  __init__: Kirmizi
  __init__: KIRMIZI
True KIRMIZI
```

İkinci çağrı yeni nesne üretmedi, önbellekteki nesneyi döndürdü (`a is b` `True`). Ama döndürülen nesne yine `Renk`'in bir örneği olduğu için Python `__init__`'i **yeniden** çağırdı ve `ad` "KIRMIZI" ile ezildi. `a.ad` artık ilk verdiğiniz değer değil. Önbellekli bir `__new__` yazarken başlatmayı da `__new__`'un içine alın ya da `__init__`'i her çağrıda güvenle yeniden çalışabilecek biçimde yazın.

## JavaScript: nesne değişmezleri ve `Reflect.construct`

JavaScript'te bir nesne oluşturmak için sınıf gerekmez. Süslü parantezlerle yazılan bir nesne değişmezi (**object literal**) doğrudan bir nesne üretir; prototipi `Object.prototype`'tır. Prototipi kendiniz seçmek isterseniz `Object.create` kullanırsınız; bu [Prototip tabanlı programlama](../01-introduction/prototype-based-programming#javascript-te-object-create-ve-prototip-zinciri) sayfasında anlatıldı. C#'taki `Activator`'ın karşılığı ise ES2015 ile gelen `Reflect.construct`'tır. MDN'ye göre `Reflect.construct(hedef, argumanlar)`, `new hedef(...argumanlar)` çağrısına denktir; `new` operatörünün bir fonksiyon olarak yazılmış halidir:

```javascript
const nokta = { x: 3, y: 4 }
console.log(Object.getPrototypeOf(nokta) === Object.prototype)

class Daire {
  constructor(r) { this.r = r }
}
const sekiller = { daire: Daire }
const sekil = Reflect.construct(sekiller['daire'], [2])
console.log(sekil instanceof Daire, sekil.r)

for (const dene of [() => Daire(2), () => Reflect.construct(Math.max, [1, 2])]) {
  try {
    dene()
  } catch (hata) {
    console.log(`${hata.name}: ${hata.message}`)
  }
}
```

```text
true
true 2
TypeError: Class constructor Daire cannot be invoked without 'new'
TypeError: function max() { [native code] } is not a constructor
```

Dosya `.mjs` uzantılı bir modül olarak Node.js 24 ile çalıştırıldı. JavaScript'te sınıflar değer olduğu için ([Sınıf ifadesi](../03-class-structure/class-expression#sınıflar-degerdir)) `sekiller['daire']` doğrudan bir sınıftır; C#'taki gibi önce ada göre bir `Type` aramak gerekmez. Aynı işi `new sekiller['daire'](2)` de yapardı. `Reflect.construct`, argümanlar zaten bir dizi olarak elinizdeyken ya da bir `Proxy`'nin içinde `new` çağrısını başka bir hedefe yönlendirirken işe yarar. İki hata da çalışma anında geldi: Bir sınıf `new` olmadan çağrılamaz, `Math.max` gibi sıradan bir fonksiyon da yapıcı olarak kullanılamaz.

## Nesneyi kim oluşturmalı?

Bir nesnenin nasıl oluşturulduğu kadar, onu **kimin** oluşturduğu da önemlidir. Bir sınıf, işbirlikçisini kendi içinde `new` ile üretirse, o işbirlikçinin somut sınıfına kalıcı olarak bağlanır: Testte sahtesiyle değiştiremez, başka bir uygulamaya geçmek için kendi kodunu değiştirmek zorunda kalır. Bu sorun ve çözümü, yani işbirlikçiyi yapıcıdan bir soyutlama olarak istemek, [Somut sınıf](../03-class-structure/concrete-class#somut-sınıfa-bagımlılıgın-maliyeti) sayfasında gösterildi. Nesneleri tek bir yerde oluşturup ihtiyacı olanlara dağıtan yapı Dependency Injection bölümünde, oluşturmayı kendi sınıflarına taşıyan Factory Method, Builder ve Prototype gibi kalıplar da Yaratımsal Tasarım Kalıpları bölümünde ayrıntılı ele alınacak.

## Oluşturmanın maliyeti

Bir sınıf nesnesi oluşturmak ucuzdur, ama bedava değildir. `new` yönetilen heap'te yer ayırır; [Nesne örnekleme](../02-core-concepts/object-instantiation#new-ifadesinin-dort-adımı) sayfasında gördüğünüz gibi bu ayırma çoğunlukla bir işaretçiyi ilerletmekten ibarettir. Asıl bedel sonra gelir: Her nesne, işi bittiğinde çöp toplayıcının bulup temizlemesi gereken bir iştir ([Nesne yaşam döngüsü](../02-core-concepts/object-lifecycle)). Sık çalışan bir döngüde her turda yeni bir nesne üretmek, çöp toplayıcıyı da sık çalıştırır.

`GC.GetAllocatedBytesForCurrentThread()`, belgesine göre o iş parçacığının ömrü boyunca yönetilen heap'te ayrılan toplam bayt sayısını verir. İki ölçüm arasındaki fark, aradaki kodun ne kadar bellek ayırdığını gösterir. Her biri 1 KB'lık geçici bir tampona ihtiyaç duyan on bin işlemi üç farklı yoldan yapalım:

```csharp
using System.Buffers;

byte[] ortak = new byte[1024];

Olc("Her turda new byte[1024]  ", () => Isle(new byte[1024]));
Olc("Tek tamponu yeniden kullan", () => Isle(ortak));
Olc("ArrayPool'dan kirala      ", () =>
{
    byte[] kiralik = ArrayPool<byte>.Shared.Rent(1024);
    try
    {
        Isle(kiralik);
    }
    finally
    {
        ArrayPool<byte>.Shared.Return(kiralik);
    }
});

static void Olc(string ad, Action islem)
{
    long once = GC.GetAllocatedBytesForCurrentThread();
    for (int i = 0; i < 10_000; i++)
        islem();
    long fark = GC.GetAllocatedBytesForCurrentThread() - once;
    Console.WriteLine($"{ad}: {fark,9} bayt");
}

static void Isle(byte[] tampon) => tampon[^1]++;
```

```text
Her turda new byte[1024]  :  10480000 bayt
Tek tamponu yeniden kullan:         0 bayt
ArrayPool'dan kirala      :      2264 bayt
```

`Olc` verilen işi on bin kez çalıştırır ve bu sırada ayrılan belleği yazar.

- **Her turda `new`.** On bin dizi, her biri 1048 bayt: 1024 baytlık veri ve çalışma zamanının diziye eklediği 24 baytlık başlık. Toplam yaklaşık 10 MB, hepsi bir tur sonra çöp.
- **Tek tamponu yeniden kullanmak.** Dizi ölçümden önce bir kez ayrıldı ve on bin turda da kullanıldı; ölçülen ayırma sıfır. İşler sırayla yapıldığı ve tampon hiçbir yerde saklanmadığı için bu güvenlidir.
- **`ArrayPool<T>.Shared`.** Belgesine göre bu sınıf, dizilerin sık oluşturulup atıldığı ve çöp toplayıcının üzerinde ciddi bir bellek baskısı oluşan durumlarda dizileri kiralayıp geri vererek (`Rent`, `Return`) performansı artırabilir. Ölçülen 2264 bayt, havuzun ilk kiralamada oluşturduğu dizi ve kendi iç yapılarıdır; sonraki turlar aynı diziyi geri aldı. Tampon birden çok metot ya da iş parçacığı arasında dolaşıyorsa havuz, tek bir ortak diziden daha güvenli bir seçimdir.

Sayılar bu sayfa için .NET 11 ile 64 bit bir Mac'te yapılan çalıştırmalardan alındı. Üç çalıştırmada da aynı çıktı, ama başka sürümlerde ve makinelerde farklı olabilir. Küçük ve kısa ömürlü değerler için bir başka yol `struct` kullanmaktır; `struct` için `new`'un heap'e dokunmadığı [Nesne örnekleme](../02-core-concepts/object-instantiation#struct-orneklemek-heap-e-dokunmayan-new) sayfasında ölçüldü. Pahalı nesneleri (veritabanı bağlantıları gibi) yeniden kullanmanın genel adı nesne havuzudur (**object pool**); Ek Tasarım Kalıpları ve OOP ve Performans bölümlerinde ayrıntılı ele alınacak.

::: warning Kiralanan diziyi geri verin, sonra dokunmayın
`ArrayPool<T>.Shared.Rent(1024)`, belgesine göre en az istenen uzunlukta bir dizi verir; dizi daha uzun olabilir, bu yüzden `kiralik.Length`'e değil kendi uzunluğunuza güvenin. Diziyi `finally` içinde `Return` ile geri verin. Geri verdikten sonra o diziyi kullanmak, artık onu kiralamış başka bir kodun verisini bozmak demektir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| nesne oluşturma | object creation | Bir nesnenin hangi yoldan olursa olsun ortaya çıkması. |
| fabrika metodu | factory method | Nesneyi yapıcı yerine üreten, çoğunlukla statik metot. |
| yansıma | reflection | Programın tür bilgisini çalışma anında okuyup kullanması. |
| sarılmış istisna | wrapped exception | Yansımanın, çağırdığı kodun hatasını `TargetInvocationException` içine koyması. |
| başlatılmamış nesne | uninitialized object | Yer ayrılıp sıfırlanmış, ama hiçbir yapıcısı çalışmamış nesne. |
| oluşturma ve başlatma | creation and initialization | Python'da `__new__`'un ve `__init__`'in ayrı ayrı yaptığı iki iş. |
| nesne değişmezi | object literal | JavaScript'te `{ x: 3 }` biçiminde, sınıf olmadan yazılan nesne. |
| nesne havuzu | object pool | Nesneleri atmak yerine saklayıp yeniden kullanan yapı. |

## Özet

::: tip Özet
- Bir nesne `new`, nesne başlatıcı, fabrika metodu, `Activator`, kopyalama, ters serileştirme ya da `GetUninitializedObject` ile doğabilir. Asıl soru, yapıcının çalışıp çalışmadığıdır.
- Fabrika metodu bir yapıcının yapamadıklarını yapar: Dışarıdan görünmeyen bir alt tür döndürebilir ve `TryOlustur` biçiminde geçersiz girdide `false` döndürebilir.
- `Type.GetType` ve `Activator.CreateInstance` türü çalışma anında seçer; hatalar da çalışma anında gelir (`MissingMethodException`, içi sarılmış `TargetInvocationException`). `new T()` da `Activator` üzerinden çalışır, ama `new()` kısıtı hatayı derleme anına taşır.
- `RuntimeHelpers.GetUninitializedObject` hiçbir yapıcıyı ve alan başlatıcısını çalıştırmaz; sınıfın kuralı bozuk bir nesne çıkabilir. Yalnızca serileştiriciler içindir.
- Python'da `__new__` nesneyi oluşturur, `__init__` başlatır. Değişmez türlerden türetirken ve var olan nesneyi döndürürken `__new__` gerekir; döndürülen nesne sınıfın örneğiyse `__init__` yeniden çalışır.
- JavaScript'te nesne değişmezi sınıfsız bir nesne üretir; `Reflect.construct` (ES2015), `new`'un fonksiyon biçimidir.
- Her nesne çöp toplayıcıya iş çıkarır. Sıcak döngülerde önce ölçün, sonra yeniden kullanın ya da `ArrayPool<T>` gibi bir havuz seçin.
:::

## Kaynaklar

- [Microsoft Learn: Activator.CreateInstance Method](https://learn.microsoft.com/en-us/dotnet/api/system.activator.createinstance)
- [Microsoft Learn: Exceptions and Performance (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/exceptions-and-performance)
- [Microsoft Learn: Type.GetType Method](https://learn.microsoft.com/en-us/dotnet/api/system.type.gettype)
- [Microsoft Learn: RuntimeHelpers.GetUninitializedObject(Type) Method](https://learn.microsoft.com/en-us/dotnet/api/system.runtime.compilerservices.runtimehelpers.getuninitializedobject)
- [Microsoft Learn: FormatterServices.GetUninitializedObject(Type) Method](https://learn.microsoft.com/en-us/dotnet/api/system.runtime.serialization.formatterservices.getuninitializedobject)
- [Microsoft Learn: SYSLIB0050, Formatter-based serialization is obsolete](https://learn.microsoft.com/en-us/dotnet/fundamentals/syslib-diagnostics/syslib0050)
- [Microsoft Learn: `ArrayPool<T>` Class](https://learn.microsoft.com/en-us/dotnet/api/system.buffers.arraypool-1)
- [Microsoft Learn: GC.GetAllocatedBytesForCurrentThread Method](https://learn.microsoft.com/en-us/dotnet/api/system.gc.getallocatedbytesforcurrentthread)
- [Python documentation: Data model, `object.__new__` and `object.__init__`](https://docs.python.org/3/reference/datamodel.html#object.__new__)
- [MDN: Reflect.construct()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/construct)
