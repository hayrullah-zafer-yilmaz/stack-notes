---
title: Alan (Field)
description: Alanın tanımı, yerel değişkenle yaşam süresi farkı, varsayılan değerler, alan başlatıcıları, erişim belirleyiciler ve adlandırma, readonly alanlar ve readonly'nin değişmezlik olmaması, const ve static readonly farkı.
---

# Alan (Field)

Bir nesnenin durumu bir yerde saklanmalıdır. C#'ta bu yer alandır (**field**): doğrudan sınıfın içinde, herhangi bir metodun dışında tanımlanan değişken. Bir termostatın hedef sıcaklığı, bir dersin öğrenci listesi, bir oyuncunun puanı alanlarda durur.

[Nesne](./object) ve [Sınıf](./class) konularında alanları kullandınız ama yakından incelemediniz. Bu sayfa alanın ne kadar yaşadığını, ilk değerini nereden aldığını, kimlerin ona erişebildiğini ve `readonly` ile `const` sözcüklerinin bir alanı nasıl kısıtladığını anlatır.

::: info Bu konuda
- Alan nedir, ne zaman alan, ne zaman yerel değişken kullanılır?
- Alanın ve yerel değişkenin yaşam süresi
- Alanların varsayılan değerleri
- Alan başlatıcıları ve kısıtları
- Erişim belirleyiciler ve `_camelCase` adlandırma
- `readonly` alanlar ve `readonly`'nin değişmezlik olmaması
- `const` ile `static readonly` farkı
:::

## Alan nedir?

Microsoft'un tanımına göre alan, bir sınıfın ya da yapının (`struct`) içinde doğrudan bildirilen, herhangi bir türden değişkendir. Alan, o türün bir **üyesidir**.

Bir alanın yazımı üç parçadan oluşur: erişim düzeyi, tür ve ad. İsteğe bağlı olarak sonuna bir başlangıç değeri eklenebilir:

```csharp
class Termostat
{
    private int _hedefSicaklik = 20;
    private bool _acik;
    private readonly string _oda;
}
```

Burada üç alan var. `_hedefSicaklik` bir `int` tutar ve 20 ile başlar. `_acik` bir `bool` tutar ve başlangıç değeri yazılmadığı için varsayılan değeri alır (aşağıda göreceksiniz). `_oda` ise `readonly` olduğu için yalnızca bir kez, nesne oluşturulurken değer alabilir.

Bir değişkeni alan mı yoksa bir metodun içinde yerel değişken mi yapmalısınız? Microsoft'un belgesi bunun ölçüsünü verir: Alanlar genellikle **birden çok metodun** erişmesi gereken ve **herhangi bir metodun çalışma süresinden daha uzun** saklanması gereken verileri tutar. Yalnızca tek bir metodun içinde kullanılan değişkenler o metodun yerel değişkeni olmalıdır.

## Yerel değişken ile alan: kim ne kadar yaşar?

Bu ölçünün ne demek olduğunu bir sayaçla görelim. Aşağıdaki sınıfta biri alan, biri yerel değişken olan iki sayaç var:

```csharp
var sayac = new TiklamaSayaci();
sayac.Tikla();
sayac.Tikla();
sayac.Tikla();

class TiklamaSayaci
{
    private int _toplam;

    public void Tikla()
    {
        int buSefer = 0;
        buSefer++;
        _toplam++;
        Console.WriteLine($"yerel değişken: {buSefer}, alan: {_toplam}");
    }
}
```

```text
yerel değişken: 1, alan: 1
yerel değişken: 1, alan: 2
yerel değişken: 1, alan: 3
```

İki sayaç aynı işlemi görüyor (`++`), ama sonuçları çok farklı:

- **`buSefer` bir yerel değişkendir.** `Tikla()` her çağrıldığında yeniden oluşur, 0 ile başlar, 1 olur ve metot bitince ortadan kalkar. Bir sonraki çağrı önceki çağrıdan hiçbir şey hatırlamaz. Bu yüzden her satırda 1 görünür.
- **`_toplam` bir alandır.** Nesneyle birlikte oluşur ve nesne yaşadığı sürece yaşar. Her `Tikla()` çağrısı aynı `_toplam`'ı bir artırır. Değer, çağrılar arasında korunur: 1, 2, 3.

<OopFieldLifetimeDiagram />

Nesnenin "durumu" denince kastedilen budur: Metot çağrıları arasında hatırlanması gereken her şey. Durumun ne olduğu ve nasıl değiştiği [Durum](./state) konusunda ayrıntılı anlatılıyor.

::: tip Akılda tutun
Yerel değişken bir metot çağrısı kadar, alan nesne kadar yaşar. Bir değer metot çağrıları arasında hatırlanmalıysa alan, yalnızca bir çağrının içinde gerekiyorsa yerel değişken olmalıdır.
:::

## Varsayılan değerler

Yerel değişkenler ile alanlar arasında ikinci bir fark var: Başlangıç değeri verilmemiş bir alan, türünün **varsayılan değerini** (**default value**) alır. Sayılar için bu 0, `bool` için `false`, referans türleri (`string` ve sınıflar) için `null`'dır:

```csharp
var ornek = new Varsayilanlar();
ornek.Yazdir();

class Varsayilanlar
{
    private int _sayi;
    private bool _bayrak;
    private decimal _tutar;
    private string? _metin;
    private DateTime _tarih;

    public void Yazdir()
    {
        Console.WriteLine($"int     : {_sayi}");
        Console.WriteLine($"bool    : {_bayrak}");
        Console.WriteLine($"decimal : {_tutar}");
        Console.WriteLine($"string? : {_metin ?? "null"}");
        Console.WriteLine($"DateTime: {_tarih:yyyy-MM-dd HH:mm:ss}");
    }
}
```

```text
warning CS0649: Field 'Varsayilanlar._tarih' is never assigned to, and will always have its default value
warning CS0649: Field 'Varsayilanlar._bayrak' is never assigned to, and will always have its default value false
warning CS0649: Field 'Varsayilanlar._metin' is never assigned to, and will always have its default value null
warning CS0649: Field 'Varsayilanlar._sayi' is never assigned to, and will always have its default value 0
warning CS0649: Field 'Varsayilanlar._tutar' is never assigned to, and will always have its default value 0
int     : 0
bool    : False
decimal : 0
string? : null
DateTime: 0001-01-01 00:00:00
```

Program çalıştı ve her alan kendi türünün varsayılan değerini yazdırdı. `DateTime`'ın varsayılanı, .NET'in tarih türünün en küçük değeri olan 1 Ocak 0001 gece yarısıdır. `_metin ?? "null"` ifadesi "`_metin` `null` ise yerine `"null"` metnini kullan" demektir; `??` operatörüne **null birleştirme operatörü** (**null-coalescing operator**) denir.

Derleyici beş alanın her biri için bir `CS0649` uyarısı da verdi: "Bu alana hiç değer atanmıyor, hep varsayılan değerinde kalacak." Uyarıların sırası, alanların yazılış sırasıyla aynı olmak zorunda değildir. Gerçek bir sınıfta bu uyarı çoğu zaman bir hatanın işaretidir: Değer vermeyi unuttuğunuz bir alan.

Yerel değişkenlerde ise varsayılan değer yoktur. Değer verilmeden okunan bir yerel değişkeni derleyici reddeder:

```csharp
int adet;
Console.WriteLine(adet);
```

```text
error CS0165: Use of unassigned local variable 'adet'
```

Bu farkın nedeni, derleyicinin bir metodun içini baştan sona izleyip değişkenin okunmadan önce mutlaka bir değer alıp almadığını denetleyebilmesidir. Bir alan ise nesnenin yaşamı boyunca birçok metottan, hangi sırayla olacağı bilinmeden okunabilir. Bu yüzden C#, her alanı nesne oluşturulduğu anda güvenli bir varsayılan değerle başlatır.

::: warning Varsayılan değer her zaman geçerli değer değildir
`_hedefSicaklik` alanına değer vermeyi unutursanız termostat 0 °C hedefle doğar. Program çalışır, ama nesne geçersiz bir durumdadır. Varsayılan değerin anlamlı olmadığı her alana, yapıcıda ya da bir başlatıcıyla bilinçli bir başlangıç değeri verin. Referans türündeki alanların varsayılanı olan `null`'ın riskleri [Referans](./reference) konusunda anlatılıyor.
:::

## Alan başlatıcıları

Bir alana bildirildiği satırda değer vermeye **alan başlatıcısı** (**field initializer**) denir:

```csharp
class Sepet
{
    private int _urunSiniri = 50;
    private readonly List<string> _urunler = [];
}
```

Microsoft'un belgesine göre alan başlatıcıları, yapıcı çalışmadan **hemen önce** çalışır. Yapıcı aynı alana bir değer atarsa, başlatıcının verdiği değerin üzerine yazar. Bir nesnenin hangi adımlarla ve hangi sırayla başlatıldığı [Nesne başlatma](./object-initialization) konusunda ayrıntılı anlatılıyor.

Başlatıcıların önemli bir kısıtı vardır: Bir alan başlatıcısı, aynı nesnenin başka bir örnek alanını kullanamaz.

```csharp
var sepet = new Sepet();

class Sepet
{
    private int _urunSiniri = 50;
    private int _uyariSiniri = _urunSiniri - 5;
}
```

```text
error CS0236: A field initializer cannot reference the non-static field, method, or property 'Sepet._urunSiniri'
```

Başlatıcılar çalışırken nesne henüz yapım aşamasındadır ve derleyici, bir alanın ötekinden önce hazır olacağını garanti etmek istemez. Bir alanın değeri başka bir alana bağlıysa hesabı yapıcının içinde yapın. Değer tamamen sabitse, aşağıda göreceğiniz `const` bir çözüm olabilir.

## Erişim belirleyiciler ve adlandırma

Her alanın bir erişim düzeyi vardır. C#'taki altı düzeyin anlamı, Microsoft'un belgesindeki tanımlarla şöyledir:

| Belirleyici | Kim erişebilir? |
| --- | --- |
| `private` | Yalnızca aynı sınıfın içindeki kod. Sınıf üyelerinin varsayılanıdır. |
| `protected` | Aynı sınıf ve ondan türeyen sınıflar. |
| `internal` | Aynı derlemedeki (aynı `.dll` ya da `.exe`) bütün kod. |
| `protected internal` | Aynı derlemedeki kod **ya da** başka derlemedeki türeyen sınıflar. |
| `private protected` | Aynı derlemedeki **ve** aynı sınıftan ya da türeyen sınıftan gelen kod (C# 7.2, 2017). |
| `public` | Her yerdeki kod. |

Alanlar için önerilen düzey açıktır. Microsoft'un belgesi, alanların genellikle `private` ya da `protected` tanımlanması gerektiğini, türün dışarıya açtığı verinin ise metotlar ve özellikler üzerinden sunulmasını söyler. Gerekçesi de belgede yazılıdır: `public` bir alan tanımlarsanız, türünüzü kullanan kodun o alana geçersiz bir değer yazmasını engelleyemezsiniz.

Dışarıya açılan bir özelliğin verisini arka planda tutan `private` alana **destek alanı** (**backing field**) denir. `Termostat`'ın `Hedef` özelliği ile onun arkasındaki `_hedef` alanı bu ilişkinin örneğidir; ayrıntısı [Özellik](./property) konusunda.

Adlandırma konusunda .NET'in yerleşik bir alışkanlığı vardır ve bu kurs da onu izler:

- `private` ve `internal` alanlar `_camelCase` yazılır: alt çizgiyle başlar, ilk sözcük küçük, sonrakiler büyük harfle: `_hedefSicaklik`, `_ogrenciler`. .NET çalışma zamanı ekibinin kodlama kuralları da özel örnek alanlarının başına `_` konmasını ister.
- `public` üyeler (bunlar çoğunlukla özelliklerdir) `PascalCase` yazılır: `Hedef`, `Kontenjan`.

Alt çizgi, bir adın alan olduğunu ilk bakışta gösterir ve [Örnek](./instance) konusunda gördüğünüz parametre-alan ad çakışmasını baştan önler.

::: warning Alanı `public` yapmak, kuralı herkese bırakmaktır
`public int Hedef;` yazdığınız anda, programın her yerindeki her satır o alana her değeri yazabilir. Bir gün "hedef 5 ile 30 arasında olmalı" kuralı gerekirse, alanı kullanan bütün kodu bulup değiştirmeniz gerekir. Alanı baştan `private` yapıp bir özellik ya da metotla açarsanız, kuralı tek bir yere eklersiniz.
:::

## `readonly` alanlar

`readonly` sözcüğü, bir alana yalnızca iki yerde değer verilebileceğini söyler: alanın bildirildiği satırda (başlatıcıyla) ve aynı sınıfın yapıcısında. Yapıcı bittikten sonra alan bir daha değiştirilemez.

```csharp
var fatura = new Fatura("F-1001");
fatura.NumarayiDegistir("F-9999");

class Fatura
{
    private readonly string _numara;

    public Fatura(string numara)
    {
        _numara = numara;
    }

    public void NumarayiDegistir(string yeni)
    {
        _numara = yeni;
    }
}
```

```text
error CS0191: A readonly field cannot be assigned to (except in a constructor or init-only setter of the type in which the field is defined or a variable initializer)
```

Yapıcıdaki atama geçerlidir; `NumarayiDegistir` içindeki atama ise reddedildi. Hata mesajı kuralın tamamını sayıyor: Bir `readonly` alana yapıcıda, alanın bildirildiği satırdaki başlatıcıda ya da aynı türün bir `init` erişimcisinde değer verilebilir. `init` erişimcisi [Özellik](./property) konusunda anlatılıyor.

`readonly`, "bu değer nesnenin ömrü boyunca değişmeyecek" diye düşündüğünüz her alan için doğru seçimdir: bir faturanın numarası, bir dersin öğrenci listesini tutan kap, bir termostatın bağlı olduğu ısıtıcı. Derleyici bu niyeti korur ve kodu okuyan kişiye de duyurur. .NET çalışma zamanı ekibinin kodlama kuralları da `readonly`'nin mümkün olan her yerde kullanılmasını önerir.

### `readonly`, değişmezlik demek değildir

`readonly` bir alanın neyi kilitlediğini tam olarak bilmek gerekir. Alanın türü bir değer türüyse (`int`, `decimal`, `DateTime`), alan değerin kendisini tutar; `readonly` değeri tamamen kilitler. Ama alanın türü bir referans türüyse (bir liste, bir sınıf), alan nesnenin kendisini değil ona giden referansı tutar. Microsoft'un belgesi bunu şöyle anlatır: `readonly` alanın başka bir nesneyi göstermesini engeller, ama o nesnenin içindeki verinin değiştirilmesini engellemez.

Bunun nasıl bir açık doğurabileceğini görelim:

```csharp
var sinif = new Sinif();
sinif.Kaydet("Ayşe");
sinif.Kaydet("Mert");

sinif.Ogrenciler.Clear();
sinif.Ogrenciler.Add("Davetsiz");

Console.WriteLine(string.Join(", ", sinif.Ogrenciler));

class Sinif
{
    private readonly List<string> _ogrenciler = [];

    public List<string> Ogrenciler => _ogrenciler;

    public void Kaydet(string ad)
    {
        if (_ogrenciler.Count >= 30)
            throw new InvalidOperationException("Sınıf dolu.");
        _ogrenciler.Add(ad);
    }
}
```

```text
Davetsiz
```

Sınıfın bütün önlemleri yerinde görünüyor: Alan `private`, üstelik `readonly`. Kayıt yapmanın yolu `Kaydet` metodudur ve 30 kişilik kuralı denetler. Ama `Ogrenciler` özelliği listenin **kendisini** dışarı veriyor. Dışarıdaki kod listeyi silip içine istediği adı ekledi; `Kaydet`'in kuralı hiç çalışmadı. `readonly` bunu engellemedi, çünkü alan hala aynı listeyi gösteriyor. Değişen, listenin içeriği.

<OopFieldReadonlyRefDiagram />

Çözüm, listeyi dışarıya yalnızca okunabilir bir görünüm olarak vermektir:

```csharp
class Sinif
{
    private readonly List<string> _ogrenciler = [];

    public IReadOnlyList<string> Ogrenciler => _ogrenciler.AsReadOnly();

    public void Kaydet(string ad)
    {
        if (_ogrenciler.Count >= 30)
            throw new InvalidOperationException("Sınıf dolu.");
        _ogrenciler.Add(ad);
    }
}
```

`IReadOnlyList<string>`, yalnızca okuma işlemlerini (`Count`, sırayla dolaşma, `[i]` ile erişim) içeren bir arayüzdür. `AsReadOnly()` ise listenin etrafına, değiştirme işlemlerini reddeden ince bir kılıf sarar. Dışarıdaki kod artık `sinif.Ogrenciler.Add(...)` yazamaz:

```text
error CS1061: 'IReadOnlyList<string>' does not contain a definition for 'Add' and no accessible extension method 'Add' accepting a first argument of type 'IReadOnlyList<string>' could be found ...
```

Yalnızca dönüş türünü `IReadOnlyList<string>` yapıp `AsReadOnly()` çağırmasaydınız, kararlı bir kod nesneyi tekrar `List<string>`'e dönüştürüp değiştirebilirdi. Kılıf bu kapıyı da kapatır.

::: warning `readonly` referansı kilitler, nesneyi değil
`private readonly List<string> _liste` yazmak, listenin içeriğini korumaz. Listeyi bir özellik ya da metotla dışarı veriyorsanız, dışarıdaki kod onu değiştirebilir. Değiştirilebilir bir koleksiyonu dışarıya hiçbir zaman olduğu gibi vermeyin; salt okunur bir görünüm ya da bir kopya verin. Microsoft'un çözümleyicileri dışarıya açık, değiştirilebilir referans türünde `readonly` alanlar için `CA2104` uyarısını tanımlar.
:::

## `const` ve `static readonly`

Bazı değerler bir nesneye değil, bütün programa aittir ve hiç değişmez: KDV oranı, bir dersin azami kontenjanı, pi sayısı. C# bunlar için iki araç sunar.

- **`const`** bir **sabittir** (**constant**). Değeri derleme anında bilinmelidir ve bildirildiği satırda verilir. Sabitin önüne `static` yazılmaz, ama sabit yine de tek tek nesnelere değil sınıfa aittir ve sınıfın adıyla okunur. Microsoft'un belgesine göre sabitler sayı, `bool`, `string` ya da `null` olabilir.
- **`static readonly`** bir statik alandır ve yalnızca bir kez, program çalışırken değer alır. Değeri derleme anında bilinmek zorunda değildir; bir hesaplamadan, bir dosyadan ya da o anki tarihten gelebilir.

```csharp
var ilk = new Fatura(100m);
var ikinci = new Fatura(250m);

Console.WriteLine($"KDV oranı: {Fatura.KdvOrani}");
Console.WriteLine($"{ilk.Numara}: {ilk.Toplam()} TL");
Console.WriteLine($"{ikinci.Numara}: {ikinci.Toplam()} TL");
Console.WriteLine($"Kesilen fatura: {Fatura.KesilenSayisi}");

class Fatura
{
    public const decimal KdvOrani = 0.20m;
    public static readonly string Onek = $"F{DateTime.Today:yy}-";

    private readonly decimal _tutar;

    public static int KesilenSayisi { get; private set; }
    public string Numara { get; }

    public Fatura(decimal tutar)
    {
        _tutar = tutar;
        KesilenSayisi++;
        Numara = $"{Onek}{KesilenSayisi:000}";
    }

    public decimal Toplam() => _tutar * (1 + KdvOrani);
}
```

```text
KDV oranı: 0,20
F26-001: 120,00 TL
F26-002: 300,00 TL
Kesilen fatura: 2
```

Programdaki dört veri dört farklı kapsamda yaşıyor:

- `KdvOrani` bir `const`'tur. Değeri kaynak kodda yazılıdır ve derleyici onu kullanıldığı her yere doğrudan yerleştirir. `Fatura.KdvOrani` diye sınıf adıyla okunur.
- `Onek` bir `static readonly` alandır. Değeri program başlarken o günün tarihinden hesaplanır; bu çıktı 2026'da üretildiği için `F26-` oldu. Bu değer derleme anında bilinemeyeceği için `const` olamazdı.
- `_tutar` bir örnek alanıdır ve `readonly`'dir. Her faturanın kendi tutarı vardır ve fatura kesildikten sonra değişmez.
- `KesilenSayisi` statik bir özelliktir ve her yeni faturada bir artar. Bütün faturalar aynı sayacı paylaşır.

Sayılardaki virgül, programın Türkçe bölge ayarıyla çalıştırılmasından gelir. Derleme anında bilinemeyen bir değeri `const` yapmaya çalışırsanız derleyici reddeder:

```csharp
class Ayarlar
{
    public const string Baslangic = DateTime.Now.ToString();
}
```

```text
error CS0133: The expression being assigned to 'Ayarlar.Baslangic' must be constant
```

Üç seçeneği yan yana koyalım:

| | `const` | `static readonly` | `readonly` |
| --- | --- | --- | --- |
| Kime ait? | Sınıfa | Sınıfa | Her örneğe ayrı |
| Değeri ne zaman belli olur? | Derleme anında | Program çalışırken, bir kez | Her nesne oluşturulurken |
| Nerede değer alır? | Yalnızca bildirildiği satırda | Bildirimde ya da statik yapıcıda | Bildirimde ya da yapıcıda |
| Hangi türler? | Sayılar, `bool`, `string`, `null` | Her tür | Her tür |
| Örnek | `KdvOrani` | `Onek` | `_tutar` |

::: warning Zamanla değişebilecek bir değeri `const` yapmayın
Derleyici bir sabitin değerini, onu kullanan her yere doğrudan kopyalar. Microsoft'un belgesi bu yüzden bir hizmetin fiyatı, bir ürünün sürüm numarası ya da bir şirketin marka adı gibi zamanla değişebilecek bilgileri sabit yapmamayı öğütler: Değer değiştiğinde, sizin kütüphanenizi kullanan bütün kodun yeniden derlenmesi gerekir. Yukarıdaki `KdvOrani` de aslında böyle bir değerdir; vergi oranları yasayla değişebilir. Gerçek bir uygulamada onu `static readonly` yapar ya da bir ayar dosyasından okursunuz. `const`'u pi sayısı, bir haftadaki gün sayısı gibi gerçekten hiç değişmeyecek değerlere ayırın.
:::

::: tip Akılda tutun
Hiç değişmeyen ve derleme anında bilinen değer `const`, program başlarken bir kez hesaplanan değer `static readonly`, her nesnede farklı ama nesne doğduktan sonra değişmeyen değer `readonly` olur.
:::

::: warning Değiştirilebilir statik alan, küresel değişkendir
`readonly` olmayan bir `static` alan, programın her yerinden okunup yazılabilen tek bir değerdir. Bu, prosedürel programlamadaki küresel değişkenin aynısıdır ve aynı sorunları getirir: Değeri kimin, ne zaman değiştirdiğini izlemek zorlaşır. Statik alanları sabitler ve sayaçlar gibi gerçekten paylaşılması gereken değerlerle sınırlayın. Bu sorunun ayrıntısı [Sınıf tabanlı programlama](../01-introduction/class-based-programming) sayfasında anlatılıyor.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| alan | field | Sınıfın içinde doğrudan bildirilen, nesnenin verisini tutan değişken. |
| yerel değişken | local variable | Bir metodun içinde bildirilen, metot çağrısı bitince ortadan kalkan değişken. |
| varsayılan değer | default value | Başlangıç değeri verilmeyen bir alanın aldığı değer: 0, `false`, `null`... |
| alan başlatıcısı | field initializer | Alanın bildirildiği satırda verilen başlangıç değeri. |
| null birleştirme operatörü | null-coalescing operator | Soldaki değer `null` ise sağdakini kullanan `??` operatörü. |
| erişim belirleyici | access modifier | Bir üyeye hangi kodun erişebileceğini belirleyen sözcük. |
| destek alanı | backing field | Bir özelliğin verisini arka planda tutan özel alan. |
| salt okunur alan | readonly field | Yalnızca bildirimde ya da yapıcıda değer alabilen alan. |
| sabit | constant | Değeri derleme anında bilinen, hiç değişmeyen `const` üye. |
| statik alan | static field | Sınıfa ait, bütün örneklerin paylaştığı tek kopya alan. |
| salt okunur görünüm | read-only view | Bir koleksiyonun değiştirme işlemlerini reddeden kılıfı. |

## Özet

::: tip Özet
- Alan, sınıfın içinde doğrudan bildirilen ve nesnenin durumunu tutan değişkendir.
- Yerel değişken bir metot çağrısı kadar, alan nesne kadar yaşar. Çağrılar arasında hatırlanması gereken veri alana konur.
- Başlangıç değeri verilmeyen alanlar türlerinin varsayılan değerini alır; yerel değişkenler ise değer verilmeden okunamaz.
- Alan başlatıcıları yapıcıdan hemen önce çalışır ve başka örnek alanlarını kullanamaz.
- Alanları `private` tutun ve `_camelCase` adlandırın; dışarıya açılacak veriyi özellik ya da metotla verin.
- `readonly` alan yalnızca bildirimde ya da yapıcıda değer alır. Referans türlerinde yalnızca referansı kilitler; nesnenin içeriği hala değiştirilebilir.
- `const` derleme anında bilinen sabitler, `static readonly` program başlarken bir kez hesaplanan değerler içindir.
:::

## Kaynaklar

- [Microsoft Learn: Fields (C# Programming Guide)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/fields)
- [Microsoft Learn: readonly keyword](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/readonly)
- [Microsoft Learn: const keyword](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/const)
- [Microsoft Learn: Access Modifiers (C# Programming Guide)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/access-modifiers)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [dotnet/runtime: C# Coding Style](https://github.com/dotnet/runtime/blob/main/docs/coding-guidelines/coding-style.md)
