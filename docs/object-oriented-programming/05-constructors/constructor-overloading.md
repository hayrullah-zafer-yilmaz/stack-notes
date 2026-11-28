---
title: Yapıcı aşırı yükleme ve zincirleme (Constructor Overloading and Chaining)
description: Bir sınıfa birden çok yapıcı yazmak ve onları zincirlemek; derleyicinin yapıcı seçimi ve CS0121 belirsizliği, aynı imzalı yapıcılar yerine fabrika metotları, doğrulamayı tek yapıcıda toplamak, zincirin kuralları, teleskop yapıcılar, isteğe bağlı parametrelerin sürüm riski ve Java, C++ ve Swift'te zincirleme.
---

# Yapıcı aşırı yükleme ve zincirleme (Constructor Overloading and Chaining)

Bir sınıfa birden çok yapıcı yazmaya yapıcı aşırı yükleme (**constructor overloading**), bu yapıcıların birbirini çağırmasına yapıcı zincirleme (**constructor chaining**) denir. [Yapıcı metot](../02-core-concepts/constructor#birden-cok-yapıcı-ve-zincirleme) sayfası `this(...)` ile temel zincirlemeyi gösterdi: Asıl iş en çok parametre alan yapıcıda durur, diğerleri ona devreder.

Bu sayfa oradan devam eder. Derleyicinin birden çok yapıcı arasından nasıl seçim yaptığını, zincirin kurallarını, yapıcı sayısı arttıkça çıkan sorunları ve aynı fikrin Java, C++ ve Swift'te nasıl yazıldığını çalışan programlarla gösterir.

::: info Bu konuda
- Derleyici hangi yapıcıyı seçer; belirsiz çağrı (CS0121)
- Aynı imzalı iki yapıcı (CS0111) ve adlı fabrika metotları
- Doğrulamayı tek yapıcıda toplamak; zincirde alan başlatıcıları
- Zincirin kuralları: kendini çağırma, döngü, örnek üyeleri
- Teleskop yapıcılar ve alternatifleri
- Aşırı yükleme mi, isteğe bağlı parametre mi? Sürüm riski
- Java, C++ ve Swift'te zincirleme
:::

## Derleyici hangi yapıcıyı seçer?

Yapıcılar, metotlarla aynı aşırı yükleme kurallarına uyar: Parametre listeleri farklı olmalıdır ve seçim derleme sırasında yapılır ([Metot](../02-core-concepts/method#asırı-yukleme-aynı-ad-farklı-parametreler) sayfasında anlatıldı). C# belirtimine göre `new Olcu(...)` yazdığınızda derleyici sınıfın bütün yapıcılarını aday sayar, argümanlarla çağrılabilenleri ayırır ve aralarından en iyisini seçer. Bu işe aşırı yükleme çözümlemesi (**overload resolution**) denir:

```csharp
Console.WriteLine(new Olcu(5).Aciklama);
Console.WriteLine(new Olcu(5.0).Aciklama);
Console.WriteLine(new Olcu(5L).Aciklama);
Console.WriteLine(new Olcu('A').Aciklama);

class Olcu
{
    public Olcu(int deger) => Aciklama = $"int yapıcısı: {deger}";
    public Olcu(double deger) => Aciklama = $"double yapıcısı: {deger}";

    public string Aciklama { get; }
}
```

```text
int yapıcısı: 5
double yapıcısı: 5
double yapıcısı: 5
int yapıcısı: 65
```

- **`5` ve `5.0`** türüne tam uyan yapıcıyı buldu.
- **`5L` bir `long`'dur.** `long` alan bir yapıcı yok; `long`'dan `int`'e örtük dönüşüm de yok, çünkü değer sığmayabilir. Geriye tek uygulanabilir aday kaldı: `double`.
- **`'A'` bir `char`'dır** ve hem `int`'e hem `double`'a örtük olarak dönüşebilir; iki aday da uygulanabilir. Belirtimdeki daha iyi dönüşüm hedefi (**better conversion target**) kuralı burada devreye girer: İki tür arasında birinden ötekine örtük dönüşüm varsa ve tersi yoksa, ilki daha iyi hedeftir. `int` `double`'a dönüşebilir, `double` `int`'e örtük dönüşemez; bu yüzden `int` kazandı. 65, `'A'` karakterinin sayısal kodudur.

Hiç uygulanabilir aday kalmazsa derleyici durur: Tür uymazsa `error CS1503: Argument 1: cannot convert from 'string' to 'int'`, argüman sayısı uymazsa `error CS1729: 'Olcu' does not contain a constructor that takes 2 arguments` gelir.

### Belirsiz çağrı: CS0121

Aynı derecede iyi iki aday kalırsa derleyici seçim yapmaz. En sık rastlanan örnek, iki farklı referans türü alan yapıcılara `null` vermektir. Aşağıdaki `Rapor` sınıfında `new Rapor(null)` yazmak şu hatayı verir:

```text
error CS0121: The call is ambiguous between the following methods or properties: 'Rapor.Rapor(string?)' and 'Rapor.Rapor(System.IO.Stream?)'
```

`null` hem `string`'e hem `Stream`'e dönüşebilir, ama `string` ile `Stream` arasında hiçbir yönde örtük dönüşüm yoktur; ikisi de ötekinden iyi değildir. Çağıran taraf belirsizliği iki yolla giderir: `null`'ı bir türe dönüştürerek ya da argümanı parametrenin adıyla vererek. İki yapıcının parametre adları farklı olduğu için adlandırılmış argüman burada işe yarar:

```csharp
var r1 = new Rapor((string?)null);
var r2 = new Rapor(akis: null);

class Rapor
{
    public Rapor(string? dosyaYolu) => Console.WriteLine($"dosya yolu yapıcısı: '{dosyaYolu}'");
    public Rapor(Stream? akis) => Console.WriteLine("akış yapıcısı");
}
```

```text
dosya yolu yapıcısı: ''
akış yapıcısı
```

`object` ve `string` alan iki yapıcıda ise `null` belirsiz değildir: `string`'den `object`'e örtük dönüşüm vardır, tersi yoktur; `string` yapıcısı seçilir.

::: warning Yeni bir yapıcı, eski çağrıları belirsiz yapabilir
`Rapor` bir süre yalnızca `Rapor(string? dosyaYolu)` yapıcısıyla yaşamış ve projede `new Rapor(null)` yazan yerler birikmiş olsun. `Rapor(Stream? akis)` yapıcısını eklediğiniz gün bu satırların hepsi CS0121 ile derlenmez hale gelir. Microsoft'un kütüphane rehberi bunu kaynak kırılması (**source breaking change**) örneği olarak verir: Yeni bir aşırı yükleme, daha önce belirsiz olmayan çağrıları belirsiz yapabilir.
:::

<OopConstructorOverloadingResolutionDiagram />

## Aynı imzayla iki yapıcı olmaz

Bir sıcaklığı hem Celsius hem Fahrenheit olarak alan iki yapıcı yazmak isteyelim:

```csharp
var oda = new Sicaklik(21);

class Sicaklik
{
    private readonly double _celsius;

    public Sicaklik(double celsius) => _celsius = celsius;
    public Sicaklik(double fahrenheit) => _celsius = (fahrenheit - 32) * 5 / 9;
}
```

```text
error CS0111: Type 'Sicaklik' already defines a member called 'Sicaklik' with the same parameter types
```

Parametre adları imzanın parçası değildir; iki yapıcının imzası da `Sicaklik(double)`'dır. Derleyici `new Sicaklik(21)` çağrısında hangisini kastettiğinizi bilemezdi, bu yüzden ikinci tanımı daha yazıldığı anda reddeder. Yapıcının adı her zaman sınıfın adıdır; ona "Celsius" diye ad veremezsiniz.

Çözüm, yapıcıyı `private` yapıp adı olan statik metotlar açmaktır: `Sicaklik.Celsius(21)` ve `Sicaklik.Fahrenheit(77)`. İkisi de tek `private` yapıcıyı çağırır; Fahrenheit sürümü önce dereceyi çevirir. Örneğin tamamı [Nesne örnekleme](../02-core-concepts/object-instantiation#fabrika-metotları), fabrika metotlarının önbellek gibi ek yetenekleri [Statik metotlar](../03-class-structure/static-methods#fabrika-metotları) sayfasında anlatıldı. Microsoft'un tasarım kılavuzu da aynı konumda benzer türde ama farklı anlamda parametre taşıyan aşırı yüklemelere karşı uyarır. Python'da ise aşırı yükleme hiç yoktur. Bir sınıfa ikinci bir `__init__` yazarsanız ilkinin yerine geçer: Parametresiz ve tek parametreli iki `__init__` yazılmış bir sınıfta `Sicaklik()` çağrısı `TypeError: Sicaklik.__init__() missing 1 required positional argument: 'celsius'` verir. Python'da alternatif yapıcılar `@classmethod` ile yazılır (`Sicaklik.fahrenheitten(77)` gibi); Python belgesi `@classmethod`'u bu iş için yararlı bir araç olarak anar.

## Doğrulama tek kapıdan geçmeli

Birden çok yapıcının en sinsi hatası, yapıcılardan birinin doğrulamayı atlamasıdır. Bir randevu sınıfı, başlangıç ve bitiş saatini ya da başlangıç ve süreyi alabiliyor. `Dene`, oluşturulan randevuyu ya da hata mesajını yazdıran küçük bir yardımcıdır:

```csharp
using System.Globalization;

Dene(() => new Randevu(new TimeOnly(9, 0), new TimeOnly(9, 45)));
Dene(() => new Randevu(new TimeOnly(9, 0), -30));
Dene(() => new Randevu(new TimeOnly(23, 30), 60));

static void Dene(Func<Randevu> olustur)
{
    try { Console.WriteLine(olustur()); }
    catch (ArgumentException hata) { Console.WriteLine($"Reddedildi: {hata.Message}"); }
}

class Randevu
{
    public Randevu(TimeOnly baslangic, TimeOnly bitis)
    {
        if (bitis <= baslangic)
            throw new ArgumentException("Bitiş, başlangıçtan sonra olmalı.", nameof(bitis));

        Baslangic = baslangic;
        Bitis = bitis;
    }

    public Randevu(TimeOnly baslangic, int dakika)
    {
        Baslangic = baslangic;
        Bitis = baslangic.AddMinutes(dakika);
    }

    public TimeOnly Baslangic { get; }
    public TimeOnly Bitis { get; }

    public override string ToString() => string.Create(CultureInfo.InvariantCulture, $"{Baslangic:HH:mm}-{Bitis:HH:mm}");
}
```

```text
09:00-09:45
09:00-08:30
23:30-00:30
```

Saat dokuzda başlayıp sekiz buçukta biten bir randevu oluştu. İlk yapıcı kuralı denetliyor, ama ikinci yapıcı alanlara kendisi yazıyor ve kuralı hiç görmüyor. Üçüncü satırda ise `TimeOnly.AddMinutes` gece yarısında başa sardı: 23.30'a 60 dakika eklemek 00.30 verdi. Sınıfın [değişmez koşulu](../02-core-concepts/state#gecerli-ve-gecersiz-durumlar) ancak bütün yapıcılar onu koruyorsa geçerlidir; tek bir yan kapı yeter. İkinci yapıcıyı alanlara dokunmak yerine birinciye devredecek biçimde değiştirince aynı program aşağıdaki çıktıyı verir:

```csharp
public Randevu(TimeOnly baslangic, int dakika) : this(baslangic, baslangic.AddMinutes(dakika))
{
}
```

```text
09:00-09:45
Reddedildi: Bitiş, başlangıçtan sonra olmalı. (Parameter 'bitis')
Reddedildi: Bitiş, başlangıçtan sonra olmalı. (Parameter 'bitis')
```

Gece yarısı sorununu düşünmemiştiniz bile, ama doğrulama tek yerde durduğu için o da kurala takıldı. Swift belgesi sınıfın asıl başlatıcılarını tam bu yüzden "huni noktaları" (**funnel points**) diye tanımlar: Her kurulum yolu bunlardan birinden geçer.

<OopConstructorOverloadingFunnelDiagram />

::: tip Akılda tutun
Bir sınıfta alanlara ve doğrulamaya dokunan tek bir yapıcı olsun. Diğer bütün yapıcılar girdilerini o yapıcının istediği biçime çevirip `this(...)` ile ona devretsin; böylece yeni bir yapıcı eklemek yeni bir yan kapı açmaz.
:::

### Zincirde alan başlatıcıları bir kez çalışır

Zincirleme alan başlatıcılarını da tek yerde tutar. Üç yapıcılı bir sayaçta alan başlatıcısının kaç kez çalıştığını sayalım; `YeniListe`, çalıştığını yazdıran statik bir yardımcıdır:

```csharp
var s = new Sayac();

class Sayac
{
    private readonly List<int> _gecmis = YeniListe();

    public Sayac() : this(0) => Console.WriteLine("Sayac() gövdesi");
    public Sayac(int baslangic) : this(baslangic, 1) => Console.WriteLine("Sayac(int) gövdesi");
    public Sayac(int baslangic, int adim) => Console.WriteLine("Sayac(int, int) gövdesi");

    private static List<int> YeniListe()
    {
        Console.WriteLine("alan başlatıcısı");
        return [];
    }
}
```

```text
alan başlatıcısı
Sayac(int, int) gövdesi
Sayac(int) gövdesi
Sayac() gövdesi
```

Zincirden üç yapıcı geçti, ama alan başlatıcısı bir kez çalıştı. C# belirtimi kuralı açıkça söyler: Alan başlatıcılarını yalnızca yapıcı başlatıcısı olmayan ya da `base(...)` ile başlayan yapıcılar çalıştırır. `this(...)` ile başlayan bir yapıcı bu işi zincirin sonundaki yapıcıya bırakır; liste iki kez oluşturulup ilki çöpe gitmez.

## Zincirin kuralları

Derleyici zincirin iki biçimde kopmasına izin vermez: Bir yapıcı kendini çağıramaz ve yapıcılar bir döngü kuramaz. İkisi de çalışma sırasında sonsuz bir çağrıya dönüşürdü:

```csharp
var s = new Sayac();

class Sayac
{
    public Sayac() : this(0) { }
    public Sayac(int baslangic) : this(baslangic, 1) { }
    public Sayac(int baslangic, int adim) : this() { }
    public Sayac(string ad) : this(ad) { }
}
```

```text
error CS0768: Constructor 'Sayac.Sayac(int, int)' cannot call itself through another constructor
error CS0516: Constructor 'Sayac.Sayac(string)' cannot call itself
```

CS0516 doğrudan kendini çağıran yapıcıyı, CS0768 ise üç yapıcının kurduğu döngüyü yakaladı. Üçüncü kural `this(...)` içindeki argümanlarla ilgilidir. Bu argümanlar hesaplanırken nesne henüz kurulmamıştır; belirtime göre yapıcı başlatıcısı oluşturulmakta olan örneğe erişemez:

```csharp
var s = new Sayac();

class Sayac
{
    private int _varsayilanAdim = 1;

    public Sayac() : this(0, _varsayilanAdim) { }
    public Sayac(string ad) : this(ad.Length, this.GetHashCode()) { }
    public Sayac(int baslangic, int adim) { }
}
```

```text
error CS0120: An object reference is required for the non-static field, method, or property 'Sayac._varsayilanAdim'
error CS0027: Keyword 'this' is not available in the current context
```

Yapıcının kendi parametreleri (`ad.Length`) ve statik üyeler kullanılabilir; örnek alanları, örnek metotları ve `this` kullanılamaz. Alanı `private const int VarsayilanAdim = 1` yapmak ya da hesabı `static` bir yardımcı metoda taşımak sorunu çözer. Aynı kural `base(...)` argümanları için de geçerlidir ve [Türetilmiş sınıf](../03-class-structure/derived-class#base-ve-kurulum-sırası) sayfasında `static` bir `NoDuzelt` metoduyla gösterildi.

## Teleskop yapıcılar

İsteğe bağlı ayarları çok olan bir sınıfta yapıcı sayısı hızla artar. Her yeni yapıcının bir öncekine bir parametre eklediği bu dizilime teleskop yapıcı (**telescoping constructor**) denir; adını iç içe uzayan bir dürbünden alır:

```csharp
new Kahve("orta");
new Kahve("büyük", 2);
new Kahve("orta", 1, "inek", 2);

class Kahve
{
    public Kahve(string boy) : this(boy, 1) { }
    public Kahve(string boy, int shot) : this(boy, shot, "inek") { }
    public Kahve(string boy, int shot, string sut) : this(boy, shot, sut, 0) { }

    public Kahve(string boy, int shot, string sut, int seker)
    {
        ArgumentOutOfRangeException.ThrowIfLessThan(shot, 1);
        ArgumentOutOfRangeException.ThrowIfNegative(seker);
        Console.WriteLine($"{boy}, {shot} shot, {sut} sütü, {seker} şeker");
    }
}
```

```text
orta, 1 shot, inek sütü, 0 şeker
büyük, 2 shot, inek sütü, 0 şeker
orta, 1 shot, inek sütü, 2 şeker
```

Zincirleme doğru yapılmış, doğrulama tek yerde. Yine de iki sorun var. Okumak zor: `new Kahve("büyük", 2)` satırındaki 2'nin shot mu şeker mi olduğunu anlamak için sınıfa bakmanız gerekir. Yazmak zor: Yalnızca şekeri değiştirmek isteyen çağıran, son satırdaki gibi `1` ve `"inek"` varsayılanlarını da tekrar yazmak zorundadır; varsayılanlar sınıftan çıkıp çağıranların koduna dağılır. Joshua Bloch, *Effective Java* (3. baskı, 2018) kitabının 2. maddesinde bu kalıbı teleskop yapıcı kalıbı (**telescoping constructor pattern**) diye adlandırır ve çok parametrede ölçeklenmediğini söyler.

### Alternatifler

**Tek yapıcı, isteğe bağlı parametreler.** C# 4.0 (2010) ile gelen isteğe bağlı parametreler ve adlandırılmış argümanlar ([Metot](../02-core-concepts/method#istege-baglı-parametreler-ve-adlandırılmıs-argumanlar) sayfasında anlatıldı) dört yapıcıyı bire indirir:

```csharp
new Kahve("orta");
new Kahve("orta", seker: 2);
new Kahve("büyük", sut: "yulaf", shot: 2);

class Kahve
{
    public Kahve(string boy, int shot = 1, string sut = "inek", int seker = 0)
    {
        ArgumentOutOfRangeException.ThrowIfLessThan(shot, 1);
        ArgumentOutOfRangeException.ThrowIfNegative(seker);
        Console.WriteLine($"{boy}, {shot} shot, {sut} sütü, {seker} şeker");
    }
}
```

```text
orta, 1 shot, inek sütü, 0 şeker
orta, 1 shot, inek sütü, 2 şeker
büyük, 2 shot, yulaf sütü, 0 şeker
```

`seker: 2` hem okunur hem kısadır ve aradaki varsayılanları yazmak gerekmez. Bu yolun bir bedeli var; bir sonraki bölümde. **`required` özellikler ve nesne başlatıcı** da bir yoldur: Ayarlar `{ Boy = "orta", Seker = 2 }` biçiminde verilir ([Nesne başlatma](../02-core-concepts/object-initialization#required-baslatılması-zorunlu-uyeler)). Bu yolda yapıcı değerleri görmez; birden çok özelliği ilgilendiren bir kuralı denetleyecek tek bir yer kalmaz. Hangi değerin yapıcı parametresi, hangisinin `required` özellik olacağı [Parametreli yapıcı](./parameterized-constructor) sayfasında karşılaştırılıyor. Parametreler daha da çoğalırsa ayarları adım adım toplayıp nesneyi sonunda tek seferde kuran Builder kalıbı kullanılır; Bloch'un aynı maddedeki çözümü de budur. Builder, Yaratımsal Tasarım Kalıpları bölümünde (Bölüm 20) ele alınacak. Birlikte gezen parametreleri tek bir türde toplamak ise [Parametreli yapıcı](./parameterized-constructor) sayfasının konusu.

## Aşırı yükleme mi, isteğe bağlı parametre mi?

İsteğe bağlı parametrenin göze görünmeyen bir özelliği vardır: Varsayılan değer çağrılan yapıcının içinde değil, **çağıranın** derlenmiş kodunda durur. `new Baglanti("db.local")` yazdığınızda derleyici bu satırı `new Baglanti("db.local", 30)` olarak derler. C# derleyici ekibinden Eric Lippert bunu "varsayılan değer çağırana gömülür" diye anlatır ve ciddi bir sürümleme sorunu olarak niteler.

Bunu iki ayrı projeyle denedik: `Kutuphane` adlı bir sınıf kütüphanesi ve ona başvuran `Uygulama` adlı bir konsol programı. Kütüphanenin ilk sürümündeki `Baglanti.cs` ve uygulamanın `Program.cs` dosyası:

```csharp
namespace Kutuphane;

public class Baglanti(string sunucu, int zamanAsimiSaniye = 30)
{
    public string Sunucu { get; } = sunucu;
    public int ZamanAsimiSaniye { get; } = zamanAsimiSaniye;
}
```

```csharp
using Kutuphane;

var baglanti = new Baglanti("db.local");
Console.WriteLine($"Zaman aşımı: {baglanti.ZamanAsimiSaniye} sn");
```

Üç adımda olanlar:

1. İki proje birlikte derlenip çalıştırıldı. Çıktı: `Zaman aşımı: 30 sn`.
2. Kütüphanede varsayılan değer `60` yapıldı. Yalnızca kütüphane derlendi ve yeni DLL, uygulamanın klasöründeki eskisinin yerine kopyalandı. Yansımayla bakınca yeni DLL'deki varsayılan gerçekten 60'tı. Çıktı yine: `Zaman aşımı: 30 sn`.
3. Uygulama da yeniden derlendi. Çıktı: `Zaman aşımı: 60 sn`.

Derlenmiş uygulama `30` sabitini kendi içinde taşıyordu; yeni varsayılanı ancak yeniden derlenince öğrendi. Varsayılanı değiştirmek yerine yapıcıya yeni bir isteğe bağlı parametre (`bool sifreli = true`) eklediğimizde ise yeniden derlenmeyen uygulama hiç çalışmadı: `Unhandled exception. System.MissingMethodException: Method not found: 'Void Kutuphane.Baglanti..ctor(System.String, Int32)'.` Eski uygulama `(string, int)` imzalı yapıcıyı arıyor; yeni kütüphanede yalnızca `(string, int, bool)` var. İsteğe bağlı parametre eklemek yapıcının imzasını değiştirir. .NET'in uyumluluk kuralları parametre eklemeyi, çıkarmayı ya da sırasını değiştirmeyi izin verilmeyen değişiklikler arasında sayar. Bir parametrenin varsayılan değerini değiştirmeyi de, yeniden derlemeden sonra davranışı değiştirebileceği için yasaklar.

<OopConstructorOverloadingDefaultValueDiagram />

Aşırı yükleme iki sorunu birden önler. `public Baglanti(string sunucu) : this(sunucu, 30)` yazdığınızda `30` kütüphanenin içinde kalır; kütüphane güncellenince eski çağıranlar da yeni değeri alır. Yeni bir ayar gerektiğinde eski yapıcıyı silmeden yenisini eklersiniz; eski imza yerinde durduğu için derlenmiş uygulamalar çalışmaya devam eder. Lippert'in önerisi de budur: Varsayılanı ileride değiştirebilecekseniz iki aşırı yükleme yazın ve az parametreli olan çok parametreliyi çağırsın. Microsoft'un tasarım kılavuzu da (2008 baskısından alınmış bir sayfa) varsayılan argümanlar yerine aşırı yüklemeyi önerir ve kısa aşırı yüklemelerin daha uzun olana devretmesini ister.

::: tip Akılda tutun
Bütün çağıranların her seferinde birlikte derlendiği tek bir uygulamanın içinde isteğe bağlı parametreler rahat ve güvenlidir. Başka projelerin derlenmiş halde kullandığı bir kütüphanede ise varsayılanları aşırı yüklenmiş yapıcıların içinde tutun.
:::

## Başka dillerde zincirleme

Dört dil de zincirlemeye izin verir; farkları, zincirin nereye yazıldığında ve ondan önce ne yapılabildiğindedir.

### Java: `this(...)` ilk deyim olmalı

Java'da başka bir yapıcıyı çağırmak gövdenin içinde `this(...)` diye yazılır. JDK 25'ten önceki sürümlerde, önizleme özellikleri açılmadıkça, bu çağrı yapıcının ilk deyimi olmak zorundadır. Saati metin olarak alan bir yapıcı önce metni dakikaya çevirmek isterse:

```java
public class Randevu {
    final int baslangic, bitis;

    Randevu(int baslangic, int bitis) {
        this.baslangic = baslangic;
        this.bitis = bitis;
    }

    Randevu(String saat, int dakika) {
        int dk = Integer.parseInt(saat.substring(0, 2)) * 60 + Integer.parseInt(saat.substring(3));
        this(dk, dk + dakika);
    }

    public static void main(String[] args) {
        Randevu r = new Randevu("09:00", 45);
        System.out.println(r.baslangic + "-" + r.bitis);
    }
}
```

```text
Randevu.java:11: error: call to this must be first statement in constructor
        this(dk, dk + dakika);
            ^
1 error
error: compilation failed
```

Program `java Randevu.java` ile, Temurin 21 üzerinde çalıştırıldı. Geçici çözüm C#'taki gibidir: Hesabı `static int dakikaya(String saat)` adlı bir yardımcıya taşıyıp argümanın içinde çağırmak, `this(dakikaya(saat), dakikaya(saat) + dakika)`. Bu sürüm `540-585` yazdırır. JDK 25 (16 Eylül 2025) ile kalıcılaşan JEP 513 (Flexible Constructor Bodies) kuralı kaldırdı: Artık `this(...)` ya da `super(...)` çağrısından önce, oluşturulan nesneye dokunmayan deyimler yazılabilir. Yukarıdaki ilk sürüm JDK 25 ve sonrasında derlenir; bu makinede Java 21 olduğu için deneyemedik.

### C++11: devreden yapıcılar

C++ zincirlemeyi C++11 ile aldı. Başka bir yapıcıyı çağıran yapıcıya devreden yapıcı (**delegating constructor**) denir ve çağrı üye başlatıcı listesine (**member initializer list**) yazılır:

```cpp
#include <iostream>

class Randevu {
public:
    Randevu(int baslangic, int bitis) : baslangic_(baslangic), bitis_(bitis) {
        std::cout << "asıl yapıcı: " << baslangic_ << "-" << bitis_ << "\n";
    }

    Randevu(int baslangic) : Randevu(baslangic, baslangic + 30) {
        std::cout << "devreden yapıcının gövdesi\n";
    }

private:
    int baslangic_;
    int bitis_;
};

int main() {
    Randevu r(540);
}
```

```text
asıl yapıcı: 540-570
devreden yapıcının gövdesi
```

Program `clang++ -std=c++20` ile derlendi. Sıra C#'takiyle aynıdır: Hedef yapıcı önce çalışır, sonra devredenin gövdesi. cppreference'a göre listede sınıfın kendi adı geçiyorsa liste yalnızca o tek başlatıcıdan oluşmalıdır. Devreden yapıcı aynı listede bir üyeyi de başlatmaya kalkarsa (`: Randevu(baslangic, baslangic + 30), bitis_(570)`) clang `error: an initializer for a delegating constructor must appear alone` ile reddeder. cppreference devreden yapıcıların özyinelemeli olamayacağını da söyler; döngü kuran iki yapıcıyı clang `error: constructor for 'Sayac' creates a delegation cycle [-Wdelegating-ctor-cycles]` ile yakalar.

### Swift: kolaylık başlatıcıları

Swift yapıcılara başlatıcı (**initializer**) der ve sınıflarda iki türünü ayırır. Asıl başlatıcı (**designated initializer**) sınıfın bütün özelliklerini başlatır. `convenience` sözcüğüyle yazılan kolaylık başlatıcısı (**convenience initializer**) ise Swift belgesinin kuralına göre aynı sınıfın başka bir başlatıcısını çağırmak zorundadır:

```swift
class Randevu {
    var baslangic: Int
    var bitis: Int

    init(baslangic: Int, bitis: Int) {
        self.baslangic = baslangic
        self.bitis = bitis
        print("asıl başlatıcı: \(baslangic)-\(bitis)")
    }

    convenience init(baslangic: Int) {
        self.init(baslangic: baslangic, bitis: baslangic + 30)
        print("kolaylık başlatıcısının gövdesi")
    }
}

let r = Randevu(baslangic: 540)
```

```text
asıl başlatıcı: 540-570
kolaylık başlatıcısının gövdesi
```

Swift'in kuralı C#'tan sıkıdır: Kolaylık başlatıcısı özellikleri kendisi atayamaz. Gövdesini `self.init(...)` yerine `self.baslangic = baslangic` ve `self.bitis = baslangic + 30` satırlarıyla yazınca Swift 6.4 her atama için `error: 'self' used before 'self.init' call or assignment to 'self'`, sonunda da `error: 'self.init' isn't called on all paths before returning from initializer` verir. Ters yön de yasaktır: `convenience` yazılmamış bir başlatıcı `self.init(...)` çağırırsa `error: designated initializer for 'Randevu' cannot delegate (with 'self.init'); did you mean this to be a convenience initializer?` gelir. Belge kuralları şöyle özetler: Asıl başlatıcılar yukarıya (taban sınıfa), kolaylık başlatıcıları yana (aynı sınıfa) devreder. C#'taki "tek kapı" önerisi, Swift'te dilin kuralıdır.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| yapıcı aşırı yükleme | constructor overloading | Bir sınıfa parametre listeleri farklı birden çok yapıcı yazmak. |
| yapıcı zincirleme | constructor chaining | Bir yapıcının aynı sınıfın başka bir yapıcısını çağırması. |
| aşırı yükleme çözümlemesi | overload resolution | Derleyicinin adaylar arasından argümanlara en iyi uyan yapıcıyı seçmesi. |
| daha iyi dönüşüm hedefi | better conversion target | İki aday tür arasında, ötekine örtük dönüşebilen ve tersi mümkün olmayan tür. |
| teleskop yapıcı | telescoping constructor | Her birinin bir öncekine bir parametre eklediği yapıcı dizisi. |
| devreden yapıcı | delegating constructor | C++11'de üye başlatıcı listesinde aynı sınıfın başka bir yapıcısını çağıran yapıcı. |
| asıl başlatıcı | designated initializer | Swift'te bir sınıfın bütün özelliklerini başlatan başlatıcı. |
| kolaylık başlatıcısı | convenience initializer | Swift'te aynı sınıfın başka bir başlatıcısına devretmek zorunda olan başlatıcı. |

## Özet

::: tip Özet
- Derleyici yapıcıyı derleme sırasında seçer: Bütün yapıcılar aday olur, uygulanabilir olanlar ayrılır ve en iyi dönüşümü sağlayan kazanır. `char` ve `byte` argümanları `double` yerine `int` yapıcısını seçer.
- Eşit iki aday kalırsa çağrı belirsizdir (CS0121); `null` argümanında tür dönüşümü ya da adlandırılmış argüman belirsizliği giderir. Yeni bir yapıcı eski çağrıları belirsiz yapabilir.
- Parametre adları imzaya girmez; aynı türleri alan iki yapıcı yazılamaz (CS0111). Anlam farkını adlı fabrika metotlarına taşıyın.
- Alanlara ve doğrulamaya dokunan tek bir yapıcı olsun, diğerleri `this(...)` ile ona devretsin. Alan başlatıcıları zincirde bir kez çalışır.
- Bir yapıcı kendini çağıramaz (CS0516), yapıcılar döngü kuramaz (CS0768), `this(...)` argümanlarında örnek üyeleri kullanılamaz (CS0120, CS0027). Teleskop yapıcılar okunması ve yazılması zor çağrılar üretir; isteğe bağlı parametreler, `required` özellikler ya da Builder alternatiftir.
- İsteğe bağlı parametrenin varsayılanı çağıranın koduna derlenir. Kütüphanelerde varsayılanı değiştirmek derlenmiş çağıranlara ulaşmaz, parametre eklemek `MissingMethodException` üretir; aşırı yüklenmiş yapıcılar bu riski taşımaz.
- Java 21'de `this(...)` ilk deyimdir (JDK 25'te JEP 513 gevşetti); C++11'de devreden yapıcı listede yalnız durur; Swift'te kolaylık başlatıcısı `self.init(...)` çağırmak zorundadır.
:::

## Kaynaklar

- [C# standardı (taslak v8): Expressions, Overload resolution](https://github.com/dotnet/csharpstandard/blob/draft-v8/standard/expressions.md)
- [C# standardı (taslak v8): Classes, Constructor initializers](https://github.com/dotnet/csharpstandard/blob/draft-v8/standard/classes.md)
- [Microsoft Learn: Named and Optional Arguments](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/named-and-optional-arguments)
- [Microsoft Learn: Member Overloading, Framework Design Guidelines](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/member-overloading)
- [Microsoft Learn: Breaking changes and .NET libraries](https://learn.microsoft.com/en-us/dotnet/standard/library-guidance/breaking-changes)
- [Microsoft Learn: .NET API changes that affect compatibility](https://learn.microsoft.com/en-us/dotnet/core/compatibility/library-change-rules)
- [Eric Lippert: Optional argument corner cases, part four (2011)](https://learn.microsoft.com/en-us/archive/blogs/ericlippert/optional-argument-corner-cases-part-four)
- [Joshua Bloch: Effective Java, 3. baskı, kaynak kodu (Item 2)](https://github.com/jbloch/effective-java-3e-source-code)
- [Python docs: Built-in Functions, classmethod](https://docs.python.org/3/library/functions.html#classmethod)
- [OpenJDK: JEP 513, Flexible Constructor Bodies](https://openjdk.org/jeps/513)
- [OpenJDK: JDK 25](https://openjdk.org/projects/jdk/25/)
- [cppreference: Constructors and member initializer lists](https://en.cppreference.com/w/cpp/language/initializer_list.html)
- [The Swift Programming Language: Initialization](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/initialization/)
