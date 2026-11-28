---
title: Genel sınıf (Generic Class)
description: Tür parametresi alan sınıflar; object ile yazılmış sınıfın sorunları, tür parametresi ve tür argümanı, açık ve kapalı türler, where kısıtları ve derleyici hataları, default(T), .NET'te tür argümanlarının çalışma anında korunması, Java'nın tür silmesi ve genel sınıfların invaryant olması.
---

# Genel sınıf (Generic Class)

Bir kutu, bir liste ya da bir önbellek yazdığınızı düşünün. Bu sınıfların yaptığı iş, içlerinde ne sakladıklarına bağlı değildir: Kutuya kalem de koysanız sayı da koysanız "koy" ve "al" aynı şekilde çalışır. Genel sınıf (**generic class**), saklayacağı ya da işleyeceği türü bir parametre olarak alan sınıftır. Bir kez yazılır; `Kutu<int>`, `Kutu<string>` gibi her tür için ayrı ve tür güvenli bir sınıf olarak kullanılır.

[Sınıf](../02-core-concepts/class) konusundan beri `List<Ders>` ve `Dictionary<string, int>` gibi genel türleri (**generic types**) kullanıyorsunuz. Bu sayfa işin öteki tarafına geçer: Genel bir sınıfı kendiniz yazmayı, derleyicinin tür parametrelerine koyduğu kuralları ve .NET'in genel türleri program çalışırken nasıl tuttuğunu anlatır.

::: info Bu konuda
- Genel sınıf neden var: `object` ile yazılmış bir sınıfın sorunları
- Tür parametresi ve tür argümanı
- Açık ve kapalı türler
- Kısıtlar (`where`) ve derleyicinin verdiği hatalar
- `default(T)`: henüz bilinmeyen bir türün varsayılan değeri
- .NET'te tür argümanları çalışma anında da vardır: kutulama yok, her kapalı tür için ayrı statik veri
- Java'nın tür silmesi (type erasure)
- Genel sınıflar invaryanttır: `List<string>` bir `List<object>` değildir
- Ne zaman genel sınıf yazmalı?
:::

## Neden genel sınıf?

C# 1.0'da (2002) genel türler yoktu ([Tarihçe](../01-introduction/history)); Microsoft'un C# tarihçesine göre C# 2.0 (2005) ile geldiler. O zamana kadar "her türü tutabilen" bir sınıf yazmanın tek yolu, her şeyi `object` olarak saklamaktı. C#'ta her tür `object`'ten türediği için bu çalışır, ama bir bedeli vardır:

```csharp
var kutu = new Kutu("kalem");
string icerik = (string)kutu.Icerik;
Console.WriteLine(icerik.ToUpper());

var sayiKutusu = new Kutu(42);
string yanlis = (string)sayiKutusu.Icerik;
Console.WriteLine(yanlis);

class Kutu
{
    public object Icerik { get; }
    public Kutu(object icerik) => Icerik = icerik;
}
```

```text
KALEM
Unhandled exception. System.InvalidCastException: Unable to cast object of type 'System.Int32' to type 'System.String'.
```

İlk kutu sorunsuz çalıştı. İkinci kutuda ise program çöktü. Bu küçük programda üç sorun var:

- **Derleyici hatayı göremedi.** `Icerik` bir `object` olduğu için derleyici içinde ne olduğunu bilmez. `(string)` dönüşümünü (**cast**) kabul etti; hata ancak program çalışırken, o satıra gelindiğinde ortaya çıktı.
- **Her okuma bir dönüşüm ister.** Kutudan bir şey alan her satır `(string)` ya da `(int)` yazmak zorundadır. Unutulan ya da yanlış yazılan her dönüşüm, yukarıdaki gibi bir çalışma anı hatasıdır.
- **Değer türleri kutulanır.** `42` bir `int`'tir, yani bir değer türüdür. `object` türündeki bir özelliğe konabilmesi için heap'te ayrı bir nesnenin içine kopyalanır. Bu işleme kutulama (**boxing**) denir ve [Kimlik](../02-core-concepts/identity) konusunda kısaca geçti.

Aynı sınıfın genel sürümü, saklanacak türü `T` adlı bir parametreyle alır:

```csharp
var kalemKutusu = new Kutu<string>("kalem");
Console.WriteLine(kalemKutusu.Icerik.ToUpper());

var sayiKutusu = new Kutu<int>(42);
int iki = sayiKutusu.Icerik * 2;
Console.WriteLine(iki);

Console.WriteLine(kalemKutusu);
Console.WriteLine(sayiKutusu);

class Kutu<T>
{
    public T Icerik { get; }

    public Kutu(T icerik) => Icerik = icerik;

    public override string ToString() => $"Kutu<{typeof(T).Name}>: {Icerik}";
}
```

```text
KALEM
84
Kutu<String>: kalem
Kutu<Int32>: 42
```

Artık hiçbir satırda dönüşüm yok. `kalemKutusu.Icerik`'in türü `string`, `sayiKutusu.Icerik`'in türü `int`'tir ve derleyici bunu bilir. `sayiKutusu.Icerik * 2` doğrudan bir sayı işlemidir. Aynı yanlışı şimdi yapmayı deneyelim. `Kutu<T>` sınıfı aynı kalsın, sınıfın üstündeki satırları şunlarla değiştirin:

```csharp
var sayiKutusu = new Kutu<int>(42);
string yanlis = sayiKutusu.Icerik;
var bos = new Kutu<int>("kırk iki");
```

```text
error CS0029: Cannot implicitly convert type 'int' to 'string'
error CS1503: Argument 1: cannot convert from 'string' to 'int'
```

Önceki programda çalışma anında patlayan hata, şimdi derleme anında yakalandı. Bir `Kutu<int>`'ten metin çıkmaz, içine metin de girmez.

::: tip Akılda tutun
Bir sınıf her türle aynı işi yapıyorsa, türü `object` yerine bir tür parametresiyle alın. Dönüşümler kaybolur, hatalar derleme anına taşınır ve değer türleri kutulanmaz.
:::

## Tür parametresi ve tür argümanı

`class Kutu<T>` bildirimindeki `T`, bir tür parametresidir (**type parameter**): "Kullanıldığı yerde belli olacak tür" için bir yer tutucu. `new Kutu<int>(42)` yazdığınızda verdiğiniz `int` ise bir tür argümanıdır (**type argument**). Ayrım, [Metot](../02-core-concepts/method#parametreler-ve-argumanlar) konusundaki parametre ve argüman ayrımının aynısıdır; tek fark, burada metoda bir değer değil, sınıfa bir tür veriyor olmanızdır.

Sınıfın gövdesinde `T`, herhangi bir türün yazılabileceği her yerde kullanılabilir: alan ve özellik türlerinde, parametre ve dönüş türlerinde, hatta başka bir genel türün argümanı olarak (`List<T>`). Bir sınıf birden çok tür parametresi alabilir; `Dictionary<TKey, TValue>` iki tane alır.

Tür parametrelerinin adı için Microsoft'un adlandırma kuralları iki seçenek önerir. Tek parametre varsa ve anlamı açıksa yalnızca `T` yeterlidir. Birden çok parametre varsa ya da tek harf yetmiyorsa açıklayıcı bir ad seçilir ve başına `T` eklenir: `TAnahtar`, `TDeger`. Böylece `TAnahtar`'ın bir sınıf değil, bir tür parametresi olduğu adından anlaşılır.

Bir ayrıntı: Genel bir sınıfın içindeki metot, `T`'yi kullandığı için genel bir metot olmaz. Microsoft'un belgesine göre bir metot, ancak kendi tür parametresi listesi varsa geneldir (`T Ilk<T>(List<T> liste)` gibi). Genel metotlar ve tür parametreleriyle yazılan kodun "çok biçimli" olması Çok Biçimlilik bölümünde ayrıntılı ele alınacak.

## Açık ve kapalı türler

`Kutu<T>` tek başına kullanılabilecek bir tür değildir; bir tür kalıbıdır. Tür argümanı verilmemiş bu hale genel tür tanımı (**generic type definition**) ya da açık tür (**open type**) denir. Tür argümanı verildiğinde ortaya çıkan `Kutu<int>` ise kapalı bir türdür (**closed type**). Nesneler her zaman kapalı bir türden üretilir: `new Kutu<>()` yazmak derleyiciden `error CS7003: Unexpected use of an unbound generic name` hatasını alır.

İkisini yansıma (**reflection**), yani bir programın kendi türlerini çalışırken incelemesi yoluyla görebilirsiniz:

```csharp
Type acik = typeof(Kutu<>);
Type kapali = typeof(Kutu<int>);

Console.WriteLine($"{acik.Name}  tanım mı? {acik.IsGenericTypeDefinition}");
Console.WriteLine($"{kapali.Name}  tanım mı? {kapali.IsGenericTypeDefinition}  argümanı: {kapali.GetGenericArguments()[0]}");
Console.WriteLine(kapali.GetGenericTypeDefinition() == acik);
Console.WriteLine(typeof(Kutu<int>) == typeof(Kutu<string>));

class Kutu<T>
{
    public T? Icerik { get; set; }
}
```

```text
Kutu`1  tanım mı? True
Kutu`1  tanım mı? False  argümanı: System.Int32
True
False
```

Çıktıdan okunacaklar:

- İki türün de adı ``Kutu`1``'dir. Ters tırnaktan sonraki sayı, türün kaç tür parametresi aldığını gösterir; `Dictionary<TKey, TValue>`'nun çalışma anındaki adı ``Dictionary`2``'dir.
- `typeof(Kutu<>)`, açılı parantezlerin içi boş bırakılarak yazılan açık türdür. Kapalı tür `Kutu<int>` ise kendi tür argümanını (`System.Int32`) ve hangi tanımdan üretildiğini bilir.
- `Kutu<int>` ile `Kutu<string>` farklı türlerdir. Aynı tanımdan çıktılar, ama birbirlerinin yerine kullanılamazlar.

<OopGenericClassClosedTypesDiagram />

## Kısıtlar: tür argümanından ne beklendiği

Kısıtsız bir `T` hakkında derleyici hiçbir şey bilmez. Microsoft'un belgesi bunu şöyle söyler: Kısıt yoksa tür argümanı herhangi bir tür olabilir ve derleyici yalnızca `System.Object`'in üyelerini varsayabilir. Eklenen değerlerin en büyüğünü hatırlayan bir `EnBuyukTakipcisi<T>` sınıfı yazmak isteyelim. `Ekle` metodunun kalbi tek bir karşılaştırmadır: `if (_bos || deger > _enBuyuk)`. Sınıfı kısıtsız, yani `class EnBuyukTakipcisi<T>` diye yazarsanız derleyici bu satırı reddeder:

```text
error CS0019: Operator '>' cannot be applied to operands of type 'T' and 'T'
```

Derleyici haklıdır: `T` bir `Musteri` sınıfı da olabilir ve iki müşteri `>` ile karşılaştırılamaz. Sınıfın gerçekten ihtiyaç duyduğu şey "karşılaştırılabilen bir tür"dür. Bunu bir kısıtla (**constraint**) söylersiniz. Kısıt, `where` sözcüğüyle sınıf başlığının sonuna yazılır:

```csharp
var notlar = new EnBuyukTakipcisi<int>();
foreach (int not in new[] { 72, 95, 88 })
    notlar.Ekle(not);
Console.WriteLine($"En yüksek not: {notlar.EnBuyuk}");

var adlar = new EnBuyukTakipcisi<string>();
foreach (string ad in new[] { "Mert", "Ayşe", "Zeynep", "Can" })
    adlar.Ekle(ad);
Console.WriteLine($"Alfabede en sondaki: {adlar.EnBuyuk}");

class EnBuyukTakipcisi<T> where T : IComparable<T>
{
    private T? _enBuyuk;
    private bool _bos = true;

    public T EnBuyuk => _bos ? throw new InvalidOperationException("Henüz değer yok.") : _enBuyuk!;

    public void Ekle(T deger)
    {
        if (_bos || deger.CompareTo(_enBuyuk!) > 0)
        {
            _enBuyuk = deger;
            _bos = false;
        }
    }
}
```

```text
En yüksek not: 95
Alfabede en sondaki: Zeynep
```

`where T : IComparable<T>` şunu söyler: "`T`, kendisini başka bir `T` ile karşılaştırabilen bir tür olmalıdır." `IComparable<T>` bir arayüzdür (**interface**): Bir türün hangi metotları sağladığını söyleyen bir sözleşme. `int` ve `string` bu arayüzü uygular, bu yüzden ikisi de kabul edildi. Derleyici artık `deger.CompareTo(...)` çağrısına izin verir, çünkü kısıt bu metodun var olduğunu garanti eder. Arayüzler Soyutlama bölümünde ayrıntılı ele alınacak.

Kısıt iki yönlü bir sözleşmedir. Sınıfın içinde, kısıtın garanti ettiği üyeleri kullanmanıza izin verir. Sınıfın dışında ise kısıtı sağlamayan bir tür argümanını reddeder. C#'ın başlıca kısıtları ve çiğnendiklerinde derleyicinin verdiği gerçek hatalar şunlardır:

| Kısıt | Tür argümanı ne olmalı? | Çiğnenince |
| --- | --- | --- |
| `where T : class` | Bir referans türü | `new ReferansKutusu<int>()` → CS0452 |
| `where T : struct` | `null` olamayan bir değer türü | `new DegerKutusu<string>()` → CS0453 |
| `where T : new()` | Parametresiz `public` yapıcısı olan, soyut olmayan bir tür | `new Fabrika<Sekil>()` → CS0310 |
| `where T : notnull` | `null` olamayan bir tür | `new Anahtarli<string?>()` → CS8714 uyarısı |
| `where T : Sekil` | `Sekil` ya da ondan türeyen bir sınıf | `new Cizici<string>()` → CS0311 |
| `where T : IComparable<T>` | Arayüzü uygulayan bir tür | `new EnBuyukTakipcisi<object>()` → CS0311 |

Tablodaki satırların hepsini tek bir programda çiğneyen denemenin çıktısı:

```text
error CS0311: The type 'object' cannot be used as type parameter 'T' in the generic type or method 'EnBuyukTakipcisi<T>'. There is no implicit reference conversion from 'object' to 'System.IComparable<object>'.
error CS0452: The type 'int' must be a reference type in order to use it as parameter 'T' in the generic type or method 'ReferansKutusu<T>'
error CS0453: The type 'string' must be a non-nullable value type in order to use it as parameter 'T' in the generic type or method 'DegerKutusu<T>'
error CS0310: 'Sekil' must be a non-abstract type with a public parameterless constructor in order to use it as parameter 'T' in the generic type or method 'Fabrika<T>'
error CS0311: The type 'string' cannot be used as type parameter 'T' in the generic type or method 'Cizici<T>'. There is no implicit reference conversion from 'string' to 'Sekil'.
warning CS8714: The type 'string?' cannot be used as type parameter 'T' in the generic type or method 'Anahtarli<T>'. Nullability of type argument 'string?' doesn't match 'notnull' constraint.
```

`notnull` ötekilerden farklıdır: Belgeye göre çiğnendiğinde hata değil uyarı verir ve yalnızca boş olabilen referans türleri (**nullable reference types**) açıkken etkilidir. Bu özellik [Referans](../02-core-concepts/reference#bos-olabilen-referans-turleri) konusunda anlatıldı.

Kısıtlar sınıfın içinde de işe yarar. Kısıtsız bir `T` için `new T()` yazamaz, `null` da döndüremezsiniz:

```csharp
var havuz = new Havuz<int>();

class Havuz<T>
{
    public T Uret() => new T();
    public T Bos() => null;
}
```

```text
error CS0304: Cannot create an instance of the variable type 'T' because it does not have the new() constraint
error CS0403: Cannot convert null to type parameter 'T' because it could be a non-nullable value type. Consider using 'default(T)' instead.
warning CS8603: Possible null reference return.
```

İlk satır `where T : new()` kısıtıyla derlenir. İkinci hatanın mesajı ise çözümü kendisi söylüyor: `default(T)`. Uyarı da aynı satırla ilgilidir: `T` bir referans türü olsa bile `null` olmaması gereken bir dönüş türüne `null` verilmektedir.

Birkaç kısıt birlikte de yazılabilir: `where T : Sekil, IComparable<T>, new()`. Belgedeki sıra kuralına göre `class`, `struct`, `notnull` gibi kısıtlar en başa, `new()` en sona yazılır. Microsoft'un genel sınıf rehberi, işinizi görecek en çok kısıtı koymayı önerir: Kısıt hem sınıfın içinde daha çok şey yapmanıza izin verir hem de sınıfın yanlış türlerle kullanılmasını derleme anında engeller.

::: tip Akılda tutun
Kısıtsız `T` yalnızca bir `object`'tir. Sınıfınız `T` ile karşılaştırma, nesne üretme ya da belli bir metodu çağırma gibi bir şey yapacaksa, o yeteneği `where` ile isteyin. Derleyici hem içeriye izin verir hem dışarıyı denetler.
:::

## `default(T)`: bilinmeyen türün varsayılan değeri

Genel bir sınıf bazen "boş" bir değere ihtiyaç duyar: rafın boş bir gözü, bulunamayan bir sonuç. `T` bir referans türüyse bu `null`, `int` ise `0`, `bool` ise `false` olmalıdır. Hangisi olduğunu sınıf yazılırken bilemezsiniz. `default(T)` ifadesi bu soruyu çalışma anına bırakır: Her kapalı tür için o türün varsayılan değerini verir. Varsayılan değerler [Alan](../02-core-concepts/field#varsayılan-degerler) konusunda anlatıldı.

```csharp
var notlar = new Raf<int>(3);
notlar.Koy(0, 85);
Console.WriteLine($"int raf    : [{notlar.Al(0)}] [{notlar.Al(1)}] [{notlar.Al(2)}]");

var adlar = new Raf<string>(3);
adlar.Koy(0, "Ayşe");
adlar.Bosalt(0);
Console.WriteLine($"string raf : [{adlar.Al(0) ?? "null"}] [{adlar.Al(1) ?? "null"}]");

Console.WriteLine($"bool raf   : [{new Raf<bool>(1).Al(0)}]");

class Raf<T>
{
    private readonly T?[] _gozler;

    public Raf(int boyut) => _gozler = new T?[boyut];

    public void Koy(int goz, T esya) => _gozler[goz] = esya;

    public T? Al(int goz) => _gozler[goz];

    public void Bosalt(int goz) => _gozler[goz] = default(T);
}
```

```text
int raf    : [85] [0] [0]
string raf : [null] [null]
bool raf   : [False]
```

Yeni oluşturulan `T` dizisi zaten her gözde `default(T)` ile başlar; `Bosalt` aynı değeri bilerek yazar. C# 7.1'den (2017) beri tür derleyici tarafından çıkarılabiliyorsa yalnızca `default` yazmak da yeterlidir.

::: warning Kısıtsız `T?`, değer türlerinde `null` olamaz
`Raf<T>` içindeki `T?` yazımı C# 9 ile mümkün oldu, ama sezgiye ters bir anlamı vardır: `T` bir referans türüyse "`null` olabilir" demektir, `T` `int` ise yine düz `int` demektir, `int?` değil. Bu sayfa için yapılan denemede `Raf<int>`'in dizisinin türü `Int32[]` çıktı. Bu yüzden `int` rafındaki boş göz `null` değil `0` döndürdü ve 0 puan almış bir öğrenciyle ayırt edilemez. Boşluğu ayrıca bilmeniz gerekiyorsa bir `bool` bayrağı tutun (yukarıdaki `EnBuyukTakipcisi`'nin `_bos` alanı gibi) ya da `TryAl(int goz, out T esya)` biçiminde bir metot yazın.
:::

## .NET'te tür argümanları çalışma anında da vardır

C# derleyicisi genel bir sınıfı derlediğinde tür parametresi bilgisini silmez. Microsoft'un "Generics in the runtime" belgesine göre derlenmiş kod, türün tür parametreleri olduğunu söyleyen bilgiyi taşır ve program çalışırken hem gerçek tür hem de tür argümanı yansımayla sorgulanabilir:

```csharp
var adlar = new List<string>();
var sayilar = new List<int>();

Console.WriteLine(adlar.GetType());
Console.WriteLine(sayilar.GetType());
Console.WriteLine(adlar.GetType() == sayilar.GetType());

var suzgec = new TurSuzgeci<string>();
Console.WriteLine(suzgec.Uyuyor("kalem"));
Console.WriteLine(suzgec.Uyuyor(42));

class TurSuzgeci<T>
{
    public bool Uyuyor(object deger) => deger is T;
}
```

```text
System.Collections.Generic.List`1[System.String]
System.Collections.Generic.List`1[System.Int32]
False
True
False
```

İki liste, çalışma anında da iki ayrı türdür. `TurSuzgeci<T>` içindeki `deger is T` denetimi çalışır, çünkü `T`'nin `string` olduğu bilgisi program çalışırken de oradadır. Bunun üç pratik sonucu vardır.

### Değer türleri kutulanmaz

`List<int>`, sayıları `object` olarak değil, `int` olarak saklar. Bunu, genel türlerden önceki `ArrayList` sınıfıyla karşılaştırarak ölçebilirsiniz. `GC.GetAllocatedBytesForCurrentThread()`, o ana kadar heap'te ayrılan bayt sayısını verir:

```csharp
using System.Collections;

const int adet = 1_000_000;

var eski = new ArrayList(adet);
long once = GC.GetAllocatedBytesForCurrentThread();
for (int i = 0; i < adet; i++)
    eski.Add(i);
Console.WriteLine($"ArrayList : {GC.GetAllocatedBytesForCurrentThread() - once:N0} bayt");

var yeni = new List<int>(adet);
once = GC.GetAllocatedBytesForCurrentThread();
for (int i = 0; i < adet; i++)
    yeni.Add(i);
Console.WriteLine($"List<int> : {GC.GetAllocatedBytesForCurrentThread() - once:N0} bayt");
```

```text
ArrayList : 24.001.472 bayt
List<int> : 0 bayt
```

İki liste de baştan bir milyon elemanlık yerle oluşturuldu, yani döngü sırasında büyümediler. Buna rağmen `ArrayList` döngüsü yaklaşık 24 milyon bayt ayırdı: Her `int`, `object` olarak saklanabilmek için ayrı bir kutu nesnesine kopyalandı. `List<int>` hiç bellek ayırmadı; sayılar doğrudan listenin kendi `int` dizisine yazıldı. Sayılar bu sayfa için .NET 11 ile yapılan bir çalıştırmadan alındı; son basamaklar çalıştırmadan çalıştırmaya biraz değişebilir. Microsoft'un genel türler belgesi de genel koleksiyonların değer türlerinde daha iyi çalışmasının nedenini kutulamaya gerek kalmamasıyla açıklar.

### Her kapalı türün kendi kodu ve kendi statik verisi vardır

Aynı belgeye göre çalışma zamanı, bir genel türü bir değer türüyle ilk kez kullandığınızda o değer türü için özel bir sürüm üretir: `Kutu<int>` ile `Kutu<long>` ayrı kod alır. Referans türlerinde ise bütün referanslar aynı boyutta olduğu için tek bir ortak sürüm üretilir ve `Kutu<string>`, `Kutu<Ogrenci>` gibi bütün referans türlü kapalı türler onu paylaşır.

Kod paylaşılsa bile **veri** paylaşılmaz. Her kapalı tür, kendi statik alanlarına sahip ayrı bir türdür:

```csharp
new Kutu<int>(1);
new Kutu<int>(2);
new Kutu<string>("a");
new Kutu<Ogrenci>(new Ogrenci());

Console.WriteLine($"Kutu<int>     : {Kutu<int>.Uretilen}");
Console.WriteLine($"Kutu<string>  : {Kutu<string>.Uretilen}");
Console.WriteLine($"Kutu<Ogrenci> : {Kutu<Ogrenci>.Uretilen}");
Console.WriteLine($"Kutu<double>  : {Kutu<double>.Uretilen}");

class Kutu<T>
{
    public static int Uretilen { get; private set; }

    public T Icerik { get; }

    public Kutu(T icerik)
    {
        Icerik = icerik;
        Uretilen++;
    }
}

class Ogrenci { }
```

```text
Kutu<int>     : 2
Kutu<string>  : 1
Kutu<Ogrenci> : 1
Kutu<double>  : 0
```

`Uretilen` tek bir sayaç değildir; her kapalı türün kendi sayacı vardır. Hiç kullanılmayan `Kutu<double>`'ın sayacı 0'da duruyor. Bütün kutuları saymak istiyorsanız sayacı genel olmayan ayrı bir sınıfa koymanız gerekir. Statik verinin genel davranışı [Statik özellikler](./static-properties) sayfasında anlatılıyor.

::: warning Genel sınıftaki statik alan "bütün kutular için" değildir
`Kutu<T>` içine yazdığınız bir statik alan, her `T` için ayrı bir kopya olarak yaşar. Bir önbelleği ya da bir sayacı genel bir sınıfın statik alanında tutuyorsanız, `Kutu<int>` ile `Kutu<string>`'in onu paylaşmadığını bilerek tasarlayın.
:::

## Java'da tür silme

Java'ya genel türler JDK 5.0 ile geldi, ama başka bir yoldan. Java derleyicisi genel türleri denetledikten sonra tür argümanlarını siler. Oracle'ın Java eğitim belgesine göre derleyici tür silme (**type erasure**) sırasında tür parametrelerini kısıtlarıyla ya da kısıt yoksa `Object` ile değiştirir, tür güvenliği için gereken yerlere dönüşüm kodu ekler ve parametreli türler için yeni sınıf oluşturmaz.

Sonucu C#'taki denemenin Java karşılığıyla görebilirsiniz:

```java
import java.util.ArrayList;

public class Silme {
    public static void main(String[] args) {
        ArrayList<String> adlar = new ArrayList<>();
        ArrayList<Integer> sayilar = new ArrayList<>();

        System.out.println(adlar.getClass().getName());
        System.out.println(sayilar.getClass().getName());
        System.out.println(adlar.getClass() == sayilar.getClass());
    }
}
```

```text
java.util.ArrayList
java.util.ArrayList
true
```

C#'ta `False` dönen karşılaştırma Java'da `true` döndü. Program çalışırken iki liste de aynı `ArrayList` sınıfının nesneleridir; `<String>` ve `<Integer>` bilgisi derlemeden sonra yoktur. Silmenin sınıf tanımına yansıyan sonuçları, Oracle'ın "Restrictions on Generics" sayfasında listelenir. En çok karşılaşılan ikisi şunlardır:

- **Tür argümanı ilkel bir tür olamaz.** Java 21 derleyicisi `ArrayList<int> sayilar` yazan bir satırı `error: unexpected type` hatasıyla ve "required: reference, found: int" açıklamasıyla reddeder. Sayılar için `ArrayList<Integer>` yazılır ve her sayı bir `Integer` nesnesine kutulanır.
- **Tür parametresinden nesne üretilemez.** `return new T();` satırı aynı hatayı "required: class, found: type parameter T" açıklamasıyla alır, çünkü çalışma anında `T`'nin ne olduğu bilinmez. Derleyicinin mesajı ayrıca "T extends Object" der: Kısıtsız `T`'nin sınırı `Object`'tir ve silme sırasında `T`'nin yerine geçen tür de budur.

C#'ta ikisi de mümkündür: `List<int>` kutulama yapmaz, `new T()` ise `new()` kısıtıyla yazılır.

<OopGenericClassErasureDiagram />

| | C# ve .NET | Java |
| --- | --- | --- |
| Tür argümanı çalışma anında | Korunur: ``List`1[System.String]`` | Silinir: `ArrayList` |
| `List<int>` / `ArrayList<int>` | Yazılır, kutulama yok | Yazılamaz, `Integer` kullanılır |
| `new T()` | `where T : new()` ile yazılır | Yazılamaz |
| `x is T` / `instanceof T` | Çalışır | Derlenmez |
| Statik alan | Her kapalı tür için ayrı | Bütün parametreli türler için tek; türü `T` olamaz |

Silmenin bir avantajı da vardır: Oracle'ın belgesine göre parametreli türler için yeni sınıf oluşturulmadığından genel türlerin çalışma anında ek bir maliyeti olmaz. .NET ise her değer türü için ayrı kod üretmeyi, buna karşılık kutulamadan ve tür bilgisinden vazgeçmemeyi seçti. İki dil, aynı soruya farklı bedeller ödeyerek cevap verdi.

## Genel sınıflar invaryanttır

`string` bir `object`'tir. O halde bir `List<string>` de bir `List<object>` midir? Derleyiciye soralım:

```csharp
List<string> adlar = ["Ayşe", "Mert"];
List<object> nesneler = adlar;
nesneler.Add(42);
```

```text
error CS0029: Cannot implicitly convert type 'System.Collections.Generic.List<string>' to 'System.Collections.Generic.List<object>'
```

Cevap hayır. Üçüncü satır nedenini gösteriyor: Dönüşüme izin verilseydi `nesneler` üzerinden bir metin listesine `42` eklenebilirdi ve `adlar[2]`'yi okuyan kod bir metin yerine sayı bulurdu. Microsoft'un belgesi bu kuralı şöyle adlandırır: Genel sınıflar invaryanttır (**invariant**). Tür argümanları arasındaki kalıtım ilişkisi, kapalı türlere taşınmaz; `List<string>` ile `List<object>` birbirinden bağımsız iki türdür. Buradaki "invaryant" sözcüğünün [sınıf değişmezi](../02-core-concepts/class#sınıf-degismezi-sınıfın-her-zaman-korudugu-kural) ya da [Değişmez sınıf](./immutable-class) ile ilgisi yoktur; yalnızca tür dönüşümleriyle ilgilidir.

Yalnızca okuma yapılan yerlerde bu dönüşüm güvenlidir ve izin verilir: `IEnumerable<object> okunur = adlar;` derlenir, çünkü `IEnumerable<T>` üzerinden listeye eleman eklenemez. Bu esnekliğe kovaryans (**covariance**) denir ve belgeye göre yalnızca genel arayüzlerde ve temsilcilerde (**delegate**) tanımlanabilir. Bir sınıfın tür parametresini kovaryant yapmaya çalışırsanız (`class Kutu<out T>`) derleyici `error CS1960: Invalid variance modifier. Only interface and delegate type parameters can be specified as variant.` hatasını verir.

Dizilerin durumu farklıdır. C#'ta diziler kovaryanttır: `object[] dizi = new string[2];` derlenir. Microsoft'un belgesi bu dönüşümün tür güvenli olmadığını açıkça söyler. Ardından `dizi[1] = 42;` yazarsanız program derlenir, ama o satırda `System.ArrayTypeMismatchException: Attempted to access an element as a type incompatible with the array.` istisnasıyla durur. Genel sınıfların invaryant olması, bu çalışma anı hatasını derleme anı hatasına çevirir.

<OopGenericClassInvarianceDiagram />

Kovaryans ve karşıt yönlü kardeşi kontravaryans (**contravariance**), çok biçimlilikle birlikte Çok Biçimlilik bölümünde ayrıntılı ele alınacak.

## Ne zaman genel sınıf yazmalı?

Microsoft'un genel sınıf rehberi, genel sınıfların en yaygın kullanımının koleksiyonlar olduğunu söyler ve iki öneride bulunur. Birincisi, koleksiyon gerekiyorsa önce .NET'in hazır genel koleksiyonlarına (`List<T>`, `Dictionary<TKey, TValue>`, `Queue<T>`) bakın; kendi listenizi yazmanız nadiren gerekir. İkincisi, kendi genel sınıfınızı yazacaksanız önce somut bir sınıfla başlayın ve türleri birer birer tür parametresine çevirin. Rehbere göre ne kadar çok türü parametre yaparsanız kod o kadar esnek olur, ama aşırı genelleştirme kodu okunması zor hale getirir.

Genel sınıfın doğru seçim olduğu durumlar, işin türden bağımsız olduğu yerlerdir: bir kap (`Raf<T>`), bir işlemin sonucunu ya da hatasını taşıyan sarmalayıcı (`Sonuc<T>`), bir önbellek (`Onbellek<TAnahtar, TDeger>`), aynı kalıpta çalışan veri erişim sınıfları (`Depo<TVarlik>`).

::: warning Türe göre dallanan genel sınıf
Genel bir sınıfın içinde `if (typeof(T) == typeof(int)) ... else if (typeof(T) == typeof(string)) ...` gibi satırlar görüyorsanız, sınıf aslında türden bağımsız değildir. Her tür için farklı davranış gerekiyorsa o davranışı bir kısıtla (`where T : IOlculebilir`) türün kendisine taşıyın ya da ayrı sınıflar yazın. Genel sınıf, her `T` için aynı kodun doğru çalıştığı yerde anlamlıdır.
:::

::: warning Çok fazla tür parametresi
`Islem<TGirdi, TCikti, THata, TBaglam, TAyar>` gibi bir sınıfı kullanmak için okuyucunun beş türü aklında tutması gerekir. Tür parametresi sayısı arttıkça sınıf esnekleşir, ama kullanımı zorlaşır. Bir tür parametresi her zaman aynı türle kullanılıyorsa onu parametre olmaktan çıkarıp somut türü yazın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| genel tür | generic type | Bir ya da daha çok tür parametresi alan tür (`List<T>` gibi). |
| genel sınıf | generic class | Tür parametresi alan sınıf. |
| tür parametresi | type parameter | Genel bir türün tanımındaki yer tutucu tür (`T`). |
| tür argümanı | type argument | Kullanım yerinde tür parametresine verilen gerçek tür (`Kutu<int>`'teki `int`). |
| genel tür tanımı, açık tür | generic type definition, open type | Tür argümanı verilmemiş tür (`Kutu<>`). |
| kapalı tür | closed type | Bütün tür argümanları verilmiş tür (`Kutu<int>`). |
| kısıt | constraint | `where` ile yazılan, tür argümanının sağlaması gereken koşul. |
| dönüşüm | cast | Bir değeri başka bir türe çevirme isteği (`(string)x`). |
| kutulama | boxing | Bir değer türünün heap'teki bir nesnenin içine kopyalanması. |
| yansıma | reflection | Programın kendi türlerini çalışma anında incelemesi. |
| tür silme | type erasure | Java derleyicisinin tür argümanlarını derlemeden sonra kaldırması. |
| invaryans | invariance | Tür argümanları arasındaki kalıtımın kapalı türlere taşınmaması. |
| kovaryans | covariance | Daha çok türemiş tür argümanlı bir türün, daha az türemiş olanın yerine kullanılabilmesi. |
| arayüz | interface | Bir türün sağlaması gereken üyeleri tanımlayan sözleşme. |

## Özet

::: tip Özet
- Genel sınıf, türü bir parametre olarak alır. `object` ile yazılmış bir sınıfın dönüşümlerini, çalışma anı hatalarını ve kutulamasını ortadan kaldırır.
- `class Kutu<T>`'deki `T` tür parametresi, `Kutu<int>`'teki `int` tür argümanıdır. Tür parametrelerinin adı `T` ya da `T` ile başlayan açıklayıcı bir addır.
- `Kutu<>` açık tür, `Kutu<int>` kapalı türdür. Aynı tanımdan çıkan kapalı türler birbirinin yerine kullanılamaz.
- Kısıtsız `T` yalnızca `object`'in üyelerini bilir. `where` ile yazılan kısıtlar sınıfın içinde daha çok işleme izin verir, dışarıda uygun olmayan tür argümanlarını reddeder (CS0452, CS0453, CS0310, CS0311).
- `default(T)`, henüz bilinmeyen türün varsayılan değerini verir. Kısıtsız `T?`, değer türlerinde `null` anlamına gelmez.
- .NET tür argümanlarını çalışma anında korur: `List<int>` kutulama yapmaz, `is T` çalışır, her kapalı türün kendi statik verisi vardır.
- Java tür argümanlarını siler: `ArrayList<String>` ile `ArrayList<Integer>` aynı sınıftır, `ArrayList<int>` ve `new T()` yazılamaz.
- Genel sınıflar invaryanttır: `List<string>` bir `List<object>` değildir. Kovaryans yalnızca arayüzlerde ve temsilcilerde vardır.
:::

## Kaynaklar

- [Microsoft Learn: Generic classes (C# Programming Guide)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/generics/generic-classes)
- [Microsoft Learn: Generic type parameters (C# Programming Guide)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/generics/generic-type-parameters)
- [Microsoft Learn: Constraints on type parameters](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/generics/constraints-on-type-parameters)
- [Microsoft Learn: Generics in the runtime](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/generics/generics-in-the-run-time)
- [Microsoft Learn: Generics in .NET](https://learn.microsoft.com/en-us/dotnet/standard/generics/)
- [Microsoft Learn: Covariance and contravariance in generics](https://learn.microsoft.com/en-us/dotnet/standard/generics/covariance-and-contravariance)
- [Microsoft Learn: Covariance and contravariance (C#)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/concepts/covariance-contravariance/)
- [Microsoft Learn: Identifier names, type parameter naming guidelines](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/coding-style/identifier-names)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Oracle Java Tutorials: Type Erasure](https://docs.oracle.com/javase/tutorial/java/generics/erasure.html)
- [Oracle Java Tutorials: Restrictions on Generics](https://docs.oracle.com/javase/tutorial/java/generics/restrictions.html)
- [Oracle Java Tutorials: Generics, Introduction](https://docs.oracle.com/javase/tutorial/extra/generics/intro.html)
