---
title: İç içe sınıf ve iç sınıf (Nested Class and Inner Class)
description: C#'ta iç içe türlerin yazımı, varsayılan private erişim, Dis.Ic adı, dış sınıfın özel üyelerine erişim ve dış nesnenin açıkça verilmesi, List<T>.Enumerator ve kurucu örnekleri, tasarım kuralları ve CA1034; Java'nın iç sınıfları ve statik iç içe sınıfları, iç sınıfların dış nesneyi bellekte tutması ve Python'da iç içe sınıflar.
---

# İç içe sınıf ve iç sınıf (Nested Class and Inner Class)

Bir sınıfın gövdesine alan, özellik ve metot yazdığınız gibi başka bir sınıf da yazabilirsiniz. İçeride tanımlanan bu sınıfa iç içe tür (**nested type**) denir. C#'ta bu tek bir kavramdır; Java'da ise iki ayrı kavrama bölünür: dıştaki nesneden bağımsız statik iç içe sınıf ve dıştaki bir nesneye bağlı yaşayan iç sınıf (**inner class**).

Bu sayfa iç içe sınıfların bir sınıf tanımının içinde nasıl göründüğünü, derleyicinin hangi kuralları uyguladığını ve ne zaman doğru seçim olduklarını anlatıyor.

::: info Bu konuda
- Bir sınıfın içinde sınıf bildirmek: yazım ve `Dis.Ic` adı
- Varsayılan erişim düzeyi: `private`
- Dış sınıfın özel üyelerine erişim ve dış nesnenin açıkça verilmesi
- .NET'ten gerçek bir örnek: `List<T>.Enumerator`
- Kurucu sınıf: dış sınıfın özel yapıcısını kullanmak
- Ne zaman iç içe tür? Tasarım kuralları ve CA1034
- Java'da iç sınıf ve statik iç içe sınıf
- İç sınıfların dış nesneyi bellekte tutması
- Python'da iç içe sınıflar
:::

## Sınıfın içinde sınıf

[Sınıf](../02-core-concepts/class) konusundaki üye tablosunun son satırı iç içe türdü: Bir sınıfın üyesi, kendisi de bir tür olabilir. Bunun en sık nedeni, bir sınıfın yalnızca kendi işini yapmak için kullandığı küçük bir yardımcı türe ihtiyaç duymasıdır.

Bir kuyruk (**queue**) düşünün: İlk giren ilk çıkar, tıpkı bir banka gişesindeki sıra gibi. Kuyruğu, her biri bir değer ve bir sonrakine giden bağlantı tutan düğümlerle (**node**) kurabilirsiniz. Düğüm kavramı yalnızca kuyruğun iç işleyişi için vardır; kuyruğu kullanan kod düğümleri hiç görmemelidir. Bu yüzden `Dugum` sınıfını `Kuyruk`'un içine yazıyoruz:

```csharp
var kuyruk = new Kuyruk();
kuyruk.Ekle("Ayşe");
kuyruk.Ekle("Mert");
kuyruk.Ekle("Can");

Console.WriteLine(kuyruk.Cikar());
Console.WriteLine(kuyruk.Cikar());

class Kuyruk
{
    private Dugum? _bas;
    private Dugum? _son;

    public void Ekle(string deger)
    {
        var yeni = new Dugum(deger);
        if (_son is null)
            _bas = yeni;
        else
            _son.Sonraki = yeni;
        _son = yeni;
    }

    public string Cikar()
    {
        Dugum bas = _bas ?? throw new InvalidOperationException("Kuyruk boş.");
        _bas = bas.Sonraki;
        if (_bas is null)
            _son = null;
        return bas.Deger;
    }

    private sealed class Dugum(string deger)
    {
        public string Deger { get; } = deger;
        public Dugum? Sonraki { get; set; }
    }
}
```

```text
Ayşe
Mert
```

Kodun yeni parçası en alttaki `private sealed class Dugum` bildirimidir:

- `Dugum`, `Kuyruk`'un gövdesinde, alanların ve metotların yanında duran bir **üyedir**. `Kuyruk` onu kendi alanlarının türü olarak (`Dugum? _bas`) ve metotlarında (`new Dugum(deger)`) kullanır.
- `private` olduğu için `Kuyruk`'un dışından görünmez. Kuyruğu kullanan kod yalnızca `Ekle` ve `Cikar` metotlarını bilir.
- `sealed`, bu sınıftan başka bir sınıf türetilemeyeceğini söyler; ayrıntısı [Mühürlü sınıf ve final sınıf](./sealed-class) sayfasında. Adın yanındaki `(string deger)`, [Yapıcı metot](../02-core-concepts/constructor) konusunda gördüğünüz C# 12 birincil yapıcısıdır.

İçerideki türün tam adı `Kuyruk.Dugum`'dur. Dışarıdan bu adla bir düğüm üretmeyi deneyin. Programın üst kısmına şu satırı ekleyin:

```csharp
Kuyruk.Dugum dugum = new Kuyruk.Dugum("Ali");
```

```text
error CS0122: 'Kuyruk.Dugum' is inaccessible due to its protection level
```

Derleyici reddetti, çünkü `Dugum` `private`'tır. `private` yazmasaydınız da sonuç aynı olurdu. Microsoft'un belgesine göre dıştaki tür sınıf, yapı ya da arayüz olsun, iç içe türler varsayılan olarak `private`'tır. Bu, [Sınıf](../02-core-concepts/class) konusunda gördüğünüz "üyeler varsayılan olarak `private`'tır" kuralının aynısıdır: İç içe tür de bir üyedir. Ad alanının içinde doğrudan duran bir sınıf ise varsayılan olarak `internal`'dır.

Bir sınıfın içindeki türe altı erişim düzeyinden biri verilebilir: `public`, `protected`, `internal`, `protected internal`, `private` ve `private protected`. Bu düzeylerin anlamı Erişim Belirleyicileri bölümünde ayrıntılı ele alınacak.

::: tip Akılda tutun
İç içe tür, dıştaki türün bir üyesidir. Öteki üyeler gibi varsayılan olarak `private`'tır ve dışarıdan `Dis.Ic` adıyla anılır.
:::

## Dış sınıfın özel üyelerine erişim

İç içe bir türün sıradan bir sınıftan önemli bir farkı vardır. Microsoft'un belgesi bunu şöyle söyler: İç içe tür, dıştaki türün erişebildiği bütün üyelere erişebilir; dıştaki türün `private` ve `protected` üyeleri de buna dahildir.

Bunu görmek için kuyruğu `foreach` ile gezilebilir hale getirelim. C#'ta `foreach`, bir türde `GetEnumerator()` adında parametresiz bir metot arar. Bu metodun döndürdüğü nesnede de `Current` özelliği ve `bool` döndüren `MoveNext()` metodu olmalıdır. Bu nesneye gezgin (**enumerator**) denir. Gezgin, kuyruğun düğümlerini tek tek dolaşır; bunun için de kuyruğun `private` alanı `_bas`'ı okuması gerekir.

Önceki programda `Kuyruk` sınıfının içine, `Dugum`'un yanına şu iki üyeyi ekleyin:

```csharp
    public Gezgin GetEnumerator() => new Gezgin(this);

    public sealed class Gezgin
    {
        private Dugum? _sonraki;
        private Dugum? _simdiki;

        internal Gezgin(Kuyruk kuyruk) => _sonraki = kuyruk._bas;

        public string Current => _simdiki!.Deger;

        public bool MoveNext()
        {
            _simdiki = _sonraki;
            _sonraki = _sonraki?.Sonraki;
            return _simdiki is not null;
        }
    }
```

Programın başındaki iki `Cikar` satırını da şunlarla değiştirin:

```csharp
Console.WriteLine($"Sıradaki: {kuyruk.Cikar()}");

foreach (string ad in kuyruk)
    Console.WriteLine($"Bekliyor: {ad}");
```

```text
Sıradaki: Ayşe
Bekliyor: Mert
Bekliyor: Can
```

`Gezgin` sınıfının yapıcısındaki `kuyruk._bas` ifadesine dikkat edin. `_bas`, başka bir sınıfın, `Kuyruk`'un `private` alanıdır; sıradan bir sınıf bu satırı yazamazdı. `Gezgin` ise `Kuyruk`'un içinde tanımlandığı için ona erişebilir. Aynı nedenle `Gezgin`, dışarıya kapalı `Dugum` türünü kendi alanlarının türü olarak kullanabilir.

`Gezgin`'in kendisi `public`'tir, çünkü `GetEnumerator()` onu dışarıya döndürür. Yapıcısı ise `internal`'dır: Kuyruğu kullanan kod `new Kuyruk.Gezgin(...)` yazmaz, gezgini her zaman `GetEnumerator()` üzerinden alır. Hiç yazmasa da olur: `foreach` bu çağrıyı kendisi yapar.

<OopNestedClassAccessDiagram />

### Dış nesne kendiliğinden gelmez

`Gezgin` yapıcısının bir `Kuyruk` parametresi aldığını fark ettiniz. Parametreyi kaldırıp alanı doğrudan okumayı deneyin: Yapıcıyı `internal Gezgin() => _sonraki = _bas;`, `GetEnumerator`'ı da `new Gezgin()` olarak değiştirin.

```text
error CS0120: An object reference is required for the non-static field, method, or property 'Kuyruk._bas'
```

Derleyici "hangi kuyruğun `_bas`'ı?" diye soruyor. C#'ta iç içe olmak, iki **tür** arasındaki bir ilişkidir; iki **nesne** arasında değil. Bellekte yüz tane `Kuyruk` nesnesi olabilir ve bir `Gezgin` nesnesi bunlardan hangisine ait olduğunu kendiliğinden bilmez. Gezginin hangi kuyruğa bakacağını siz söylersiniz. Microsoft'un belgesinin önerdiği yol da budur: Dış türün nesnesini, iç içe türün yapıcısına argüman olarak verin. Aynı hatayı [Statik metotlar](./static-methods) konusunda, nesnesi olmayan bir metottan örnek üyesine erişmeye çalışırken de görürsünüz.

::: tip Akılda tutun
C#'ta iç içe tür, dış türün `private` üyelerine erişebilir ama bir dış nesneye sahip değildir. Dış nesneye ihtiyacı varsa onu yapıcısından alır.
:::

## .NET'ten bir örnek: `List<T>.Enumerator`

Kuyruk için yazdığınız `Gezgin`, .NET'in kendi koleksiyonlarında kullanılan kalıbın aynısıdır. `List<T>` sınıfının gezgini, onun içinde tanımlanmış `Enumerator` adlı bir türdür:

```csharp
Type tur = typeof(List<int>.Enumerator);
Console.WriteLine(tur.Name);
Console.WriteLine(tur.IsNested);
Console.WriteLine(tur.DeclaringType);
Console.WriteLine(tur.IsValueType);
Console.WriteLine(typeof(List<>.Enumerator).FullName);

var liste = new List<int> { 10, 20 };
List<int>.Enumerator gezgin = liste.GetEnumerator();
while (gezgin.MoveNext())
    Console.WriteLine(gezgin.Current);
```

```text
Enumerator
True
System.Collections.Generic.List`1[T]
True
System.Collections.Generic.List`1+Enumerator
10
20
```

Çıktının söyledikleri:

- `IsNested` `True` döndü: `Enumerator` iç içe bir türdür ve onu bildiren tür (`DeclaringType`) `List<T>`'dir. Ad içindeki `` `1 ``, `List`'in bir tür parametresi aldığını gösterir; bu yazım [Genel sınıf](./generic-class) konusunda açıklanıyor.
- `IsValueType` `True` döndü: `List<T>.Enumerator` bir sınıf değil, bir `struct`'tır. Microsoft'un API belgesi de onu `public struct List<T>.Enumerator` olarak gösterir. İç içe türün sınıf olması gerekmez; yapılar, arayüzler ve enum'lar da iç içe olabilir.
- Çalışma zamanı, iç içe türün tam adında nokta yerine `+` kullanır: `` List`1+Enumerator ``. C# kodunda ise her zaman `List<int>.Enumerator` yazarsınız.

Son dört satır, `foreach` döngüsünün perde arkasında yaptığı işi elle yapar. Gerçek kodda bunu yazmanıza gerek yoktur. API belgesi de gezgini doğrudan kullanmak yerine `foreach` kullanmayı önerir. Kullanıcının türün adını neredeyse hiç yazmaması, iyi tasarlanmış bir iç içe türün işaretidir; bir sonraki bölümde bu konuya döneceğiz.

## Kurucu: dış sınıfın özel yapıcısını kullanmak

İç içe türün özel üyelere erişebilmesi, bir başka kullanışlı kalıba da kapı açar. Bir nesneyi adım adım hazırlayıp en sonda tek seferde üretmek istediğinizi düşünün. Hazırlama işini yapan sınıfa kurucu (**builder**) denir. Kurucu sınıf, dış sınıfın içinde tanımlanırsa, dış sınıfın yapıcısı `private` kalabilir ve nesne yalnızca kurucu üzerinden üretilebilir:

```csharp
Rapor rapor = Rapor.Hazirla()
    .Baslik("Aylık satış")
    .Satir("Ocak: 120")
    .Satir("Şubat: 95")
    .Bitir();

Console.WriteLine(rapor);

sealed class Rapor
{
    private readonly string _baslik;
    private readonly string[] _satirlar;

    private Rapor(string baslik, string[] satirlar)
    {
        _baslik = baslik;
        _satirlar = satirlar;
    }

    public static Kurucu Hazirla() => new Kurucu();

    public override string ToString() =>
        $"== {_baslik} ==\n{string.Join("\n", _satirlar)}";

    public sealed class Kurucu
    {
        private string _baslik = "Başlıksız";
        private readonly List<string> _satirlar = [];

        internal Kurucu() { }

        public Kurucu Baslik(string baslik)
        {
            _baslik = baslik;
            return this;
        }

        public Kurucu Satir(string satir)
        {
            _satirlar.Add(satir);
            return this;
        }

        public Rapor Bitir() => new Rapor(_baslik, [.. _satirlar]);
    }
}
```

```text
== Aylık satış ==
Ocak: 120
Şubat: 95
```

`Rapor`'un yapıcısı `private`'tır, ama `Kurucu.Bitir()` metodu `new Rapor(...)` yazabiliyor, çünkü `Kurucu` `Rapor`'un içindedir. `Kurucu`'nun her metodu `this` döndürdüğü için çağrılar art arda zincirlenebilir. `Bitir`, biriken satırların bir kopyasını (`[.. _satirlar]`, C# 12 koleksiyon ifadesi) rapora verir; böylece kurucu sonradan değişse bile rapor değişmez.

Programın sonuna `var sahte = new Rapor("Sahte", []);` satırını ekleyip deneyin:

```text
error CS0122: 'Rapor.Rapor(string, string[])' is inaccessible due to its protection level
```

Dışarıdaki kod raporu kurucuyu atlayarak üretemez. Kurucu (Builder) kalıbı, tasarım kalıplarını anlatan bölümlerde ayrıntılı ele alınacak. Burada önemli olan şudur: Bu kalıbı mümkün kılan, iç içe türün dış türün `private` yapıcısına erişebilmesidir.

## Ne zaman iç içe tür?

İç içe türler güçlüdür ama dış türe sıkı sıkıya bağlıdır. Microsoft'un *Framework Design Guidelines* kitabından (Krzysztof Cwalina ve Brad Abrams, 2. baskı, 2008) alınan tasarım kuralları onları idareli kullanmayı önerir ve en uygun kullanımı şöyle tarif eder: İç içe türler, dış türün uygulama ayrıntılarını modellemek içindir. Kullanıcı bu türden nadiren değişken bildirmeli, neredeyse hiç kendisi örnek üretmemelidir. Kitabın verdiği örnek, bir koleksiyonun gezginidir; tam da `Kuyruk.Gezgin` ve `List<T>.Enumerator` gibi.

Kitaptaki kurallar şu tabloda özetleniyor:

| Durum | İç içe tür mü? | Neden |
| --- | --- | --- |
| Tür, dış türün `private` üyelerine erişmeli | Evet | Erişim kuralları tam da bu ilişki için var |
| Tür yalnızca dış türün içinde kullanılıyor (`Dugum`) | Evet, `private` olarak | Uygulama ayrıntısı dışarıya sızmaz |
| Türleri mantıksal olarak gruplamak istiyorsunuz | Hayır | Gruplama için ad alanı (**namespace**) kullanın |
| Tür, dış türün dışında da sık kullanılacak | Hayır | Her kullanımda `Dis.Ic` yazmak gerekir, tür bağımsız yaşayamaz |
| Kullanıcı kodu türden kendisi nesne üretecek | Hayır | Herkese açık yapıcısı olan bir tür kendi başına bir kavramdır |

.NET'in kod çözümleyicisinde (**analyzer**) bu kuralların bir karşılığı vardır: CA1034, "iç içe türler dışarıdan görünmemeli" der. Kural .NET 10 ve .NET 11'de varsayılan olarak kapalıdır. Tek dosyalık bir programda tasarım kategorisindeki kuralları, .NET 10 ile gelen `#:property` yönergesini dosyanın ilk satırına yazarak açabilirsiniz:

```csharp
#:property AnalysisModeDesign=All
using Magaza;

var kalem = new Siparis.Kalem("Defter", 3);
Console.WriteLine($"{kalem.Urun} x {kalem.Adet}");

namespace Magaza
{
    public class Siparis
    {
        public string No { get; } = "S-1";

        public class Kalem(string urun, int adet)
        {
            public string Urun { get; } = urun;
            public int Adet { get; } = adet;
        }
    }
}
```

```text
warning CA1034: Do not nest type Kalem. Alternatively, change its accessibility so that it is not externally visible. (https://learn.microsoft.com/dotnet/fundamentals/code-analysis/quality-rules/ca1034)
Defter x 3
```

Program çalıştı, ama çözümleyici uyardı: `Kalem`, herkese açık bir sınıfın içinde herkese açık bir türdür ve kullanıcı kodu ondan kendisi nesne üretiyor. Çözümleyicinin önerdiği iki yol var: Türü dışarıya kapatmak ya da onu dış türün içinden çıkarıp ad alanında kendi başına tanımlamak. Burada ikincisi doğrudur; `Kalem` bir siparişin parçasıdır ama kendi başına bir kavramdır. CA1034'ün belgesi iç içe enum'ları, `protected` türleri ve kurucu kalıbını bu kuralın dışında tutar.

::: warning İç içe türü ad alanı gibi kullanmak
`Siparis.Kalem`, `Siparis.Durum`, `Siparis.Adres` gibi türleri, "hepsi siparişle ilgili" diye `Siparis`'in içine toplamak caziptir. Ama bu, sınıfı bir klasör gibi kullanmaktır. Her kullanımda dış türün adını yazmak zorunda kalırsınız ve türler dış sınıfa gereksiz yere bağlanır. Microsoft'un tasarım kuralları bu iş için açıkça ad alanlarını önerir: `namespace Magaza.Siparisler` içinde `Kalem`, `Durum` ve `Adres` ayrı ayrı durabilir.
:::

## Java'da iç sınıf ve statik iç içe sınıf

Java, sınıfın içindeki sınıfları ikiye ayırır. Oracle'ın Java eğitim belgesine göre `static` ile bildirilenler statik iç içe sınıftır (**static nested class**); `static` olmayanlara ise iç sınıf (**inner class**) denir. İki tür arasındaki fark, C# ile Java'nın en çok ayrıştığı noktadır:

```java
public class Kasa {
    private final String ad;
    private int bekleyen;

    Kasa(String ad, int bekleyen) {
        this.ad = ad;
        this.bekleyen = bekleyen;
    }

    class Ekran {
        String durum() {
            return ad + ": " + bekleyen + " kişi bekliyor";
        }
    }

    static class Ayar {
        int kapasite = 10;
    }

    public static void main(String[] args) {
        Kasa kasa1 = new Kasa("Kasa 1", 3);
        Kasa kasa2 = new Kasa("Kasa 2", 7);

        Kasa.Ekran ekran1 = kasa1.new Ekran();
        Kasa.Ekran ekran2 = kasa2.new Ekran();
        System.out.println(ekran1.durum());
        System.out.println(ekran2.durum());

        Kasa.Ayar ayar = new Kasa.Ayar();
        System.out.println("Kapasite: " + ayar.kapasite);

        for (var alan : Ekran.class.getDeclaredFields())
            System.out.println("Ekran alanı: " + alan.getName() + " (" + alan.getType().getSimpleName() + ")");
    }
}
```

```text
Kasa 1: 3 kişi bekliyor
Kasa 2: 7 kişi bekliyor
Kapasite: 10
Ekran alanı: this$0 (Kasa)
```

Programı JDK 21 ile `java Kasa.java` komutuyla çalıştırdık. Satır satır bakalım:

- `Ekran` bir **iç sınıftır**. `durum()` metodu `ad` ve `bekleyen` alanlarını hiçbir nesne belirtmeden okuyor. Hangi kasanın alanları? Ekranın ait olduğu kasanınki: `ekran1` "Kasa 1"i, `ekran2` "Kasa 2"yi gösterdi.
- Bu bağ, nesne üretilirken kurulur. `kasa1.new Ekran()` yazımı, "kasa1'e bağlı yeni bir ekran üret" demektir. Bir iç sınıf nesnesi, dış nesne olmadan üretilemez.
- Son satır, bağın nasıl tutulduğunu gösteriyor. Siz `Ekran`'a hiç alan yazmadınız, ama derleyici ona `Kasa` türünde, `this$0` adında gizli bir alan ekledi. İç sınıfın her nesnesi, dış nesnesine giden bir referans taşır. Kodda bu referansa açıkça ulaşmak isterseniz `Kasa.this.ad` yazarsınız.
- `Ayar` ise bir **statik iç içe sınıftır**. `new Kasa.Ayar()` ile, hiçbir kasa nesnesi olmadan üretilir ve dış nesneye bağı yoktur.

Kuralları bozunca Java derleyicisinin ne dediğine bakalım. `Ayar`'ın içinde `ad` alanını okumaya, `main` içinde de `new Ekran()` yazmaya çalışırsanız:

```text
error: non-static variable ad cannot be referenced from a static context
error: non-static variable this cannot be referenced from a static context
```

İlk hata, statik iç içe sınıfın dış nesneyi tanımadığını söyler. Oracle'ın belgesi de statik iç içe sınıfın dış sınıfın örnek üyelerine ancak bir nesne referansı üzerinden ulaşabileceğini belirtir. İkinci hata, `main` statik olduğu için ortada iç sınıfı bağlayacak bir `this` olmadığını söyler. Bu iki hata, C#'ta gördüğünüz CS0120'nin Java'daki karşılığıdır.

<OopNestedClassInnerLinkDiagram />

İki dili yan yana koyalım:

| | C# iç içe sınıf | Java statik iç içe sınıf | Java iç sınıf |
| --- | --- | --- | --- |
| Bildirim | `class Ic` | `static class Ic` | `class Ic` |
| Dış nesneye bağ | Yok; gerekirse yapıcıdan verilir | Yok | Var; gizli alan (`this$0`) |
| Nesne üretmek | `new Dis.Ic()` | `new Dis.Ic()` | `dis.new Ic()` |
| Dış sınıfın özel üyeleri | Erişebilir (nesne üzerinden) | Erişebilir (nesne üzerinden) | Erişebilir (kendi dış nesnesininkilere doğrudan) |

Dikkat edin: Java'da `static` yazmadığınız sınıf iç sınıf olur, C#'ta ise `static` yazmadığınız iç içe sınıf yine dış nesneden bağımsızdır. C#'ın iç içe sınıfı Java'nın statik iç içe sınıfına karşılık gelir; C#'ta Java'nın iç sınıfının doğrudan bir karşılığı yoktur. Bir C# iç içe sınıfının önüne `static` yazmak ise bambaşka bir anlam taşır: Sınıf statik sınıf olur ve hiç nesnesi üretilemez.

## İç sınıflar dış nesneyi bellekte tutar

Java'daki gizli `this$0` alanının bir bedeli vardır. [Yıkıcı metot](../02-core-concepts/destructor) konusunda gördüğünüz gibi çöp toplayıcı bir nesneyi, ona giden referans kalmadığında temizler. İç sınıfın nesnesi yaşadığı sürece dış nesneye giden referans da yaşar; bu yüzden dış nesne bellekten kaldırılamaz. Dış nesne büyükse, küçük bir iç nesne onu gereğinden uzun süre bellekte tutabilir.

Bunu görmek için büyük bir dizi tutan bir rapor nesnesi üretelim, sonra rapora giden değişkeni `null` yapalım. Raporun bellekten kaldırılıp kaldırılmadığını bir zayıf referansla (**weak reference**) izleyeceğiz. Zayıf referans bir nesneyi gösterir ama onu hayatta tutmaz; nesne toplandıysa `get()` `null` döndürür:

```java
import java.lang.ref.WeakReference;

public class Rapor {
    private final byte[] veri = new byte[50_000_000];
    private final String ad;

    Rapor(String ad) { this.ad = ad; }

    class Ozet {
        String metin() { return ad + " özeti"; }
    }

    static class BagimsizOzet {
        private final String metin;
        BagimsizOzet(String metin) { this.metin = metin; }
    }

    public static void main(String[] args) {
        Rapor rapor = new Rapor("Yıllık rapor");
        WeakReference<Rapor> izleyici = new WeakReference<>(rapor);
        Ozet ozet = rapor.new Ozet();
        rapor = null;
        System.gc();
        System.out.println("İç sınıf: rapor bellekte mi? " + (izleyici.get() != null));
        System.out.println(ozet.metin());

        Rapor rapor2 = new Rapor("Yıllık rapor");
        WeakReference<Rapor> izleyici2 = new WeakReference<>(rapor2);
        BagimsizOzet ozet2 = new BagimsizOzet(rapor2.ad + " özeti");
        rapor2 = null;
        System.gc();
        System.out.println("Statik iç içe sınıf: rapor bellekte mi? " + (izleyici2.get() != null));
        System.out.println(ozet2.metin);
    }
}
```

```text
İç sınıf: rapor bellekte mi? true
Yıllık rapor özeti
Statik iç içe sınıf: rapor bellekte mi? false
Yıllık rapor özeti
```

İki durumda da `main`'in rapora giden kendi referansı `null` yapıldı. İlk durumda rapor yine de bellekte kaldı, çünkü `ozet` nesnesinin gizli `this$0` alanı onu gösteriyor; 50 MB'lık dizi de onunla birlikte kaldı. İkinci durumda `BagimsizOzet` yalnızca ihtiyaç duyduğu metni kopyaladı ve rapor toplanabildi. `System.gc()` çöp toplayıcıya yalnızca bir istektir, çalışacağının garantisi yoktur. Bu yüzden sonuç her ortamda aynı olmayabilir; bizim makinemizde üç çalıştırmada da aynı çıktıyı aldık.

Joshua Bloch'un *Effective Java* kitabı (3. baskı, 2018) bu yüzden şu kuralı koyar: Dış nesneye erişmesi gerekmeyen bir iç içe sınıfı her zaman `static` bildirin. Oracle'ın eğitim belgesi de aynı şeyi söyler: Dış nesnenin özel alanlarına ve metotlarına erişmeniz gerekiyorsa iç sınıf, gerekmiyorsa statik iç içe sınıf kullanın.

Bizim kullandığımız JDK 21 derleyicisi, dış nesnenin hiçbir üyesini kullanmayan bir iç sınıfa `this$0` alanını hiç eklemedi. Bu, derleyicinin yaptığı bir iyileştirmedir. Kodunuzu buna güvenerek değil, `static` sözcüğünü yazarak güvenceye alın.

::: warning Java'da `static` yazmayı unutmak
C#'tan Java'ya geçen biri, alışkanlıkla `static` yazmadan iç içe sınıf tanımlar ve farkında olmadan iç sınıf üretir. Bu sınıfın nesneleri artık dış nesne olmadan üretilemez ve dış nesneyi bellekte tutabilir. Java'da iç içe bir sınıfa önce `static` yazın; dış nesnenin üyelerine gerçekten ihtiyaç duyarsanız kaldırın. C#'ta bu tuzak yoktur: İç içe sınıf, siz bir alana koymadıkça dış nesneyi tutmaz.
:::

## Python'da iç içe sınıf

Python'da da bir sınıfın gövdesine başka bir sınıf yazabilirsiniz, ama bu ona hiçbir özel yetki vermez. Python'da `private` diye bir erişim düzeyi zaten yoktur. İçerideki sınıf, dış sınıfın bir sınıf özelliği olarak saklanan sıradan bir sınıftır. Hatta dış sınıfın gövdesindeki adları göremez:

```python
class Siparis:
    KDV_ORANI = 0.20

    class Kalem:
        def __init__(self, fiyat):
            self.fiyat = fiyat

        def kdvli_fiyat(self):
            return self.fiyat * (1 + KDV_ORANI)


kalem = Siparis.Kalem(100)
print(type(kalem).__qualname__)
print(kalem.kdvli_fiyat())
```

```text
Siparis.Kalem
Traceback (most recent call last):
  ...
NameError: name 'KDV_ORANI' is not defined
```

Hata çıktısındaki dosya yolu satırlarını kısalttık. Sınıfın nitelikli adı (`__qualname__`) `Siparis.Kalem` oldu, ama `kdvli_fiyat` metodu `KDV_ORANI`'yı bulamadı. Python belgesinin ad çözümleme kuralı bunu açıklar: Bir sınıf bloğunda tanımlanan adların kapsamı o blokla sınırlıdır ve metotların kod bloklarına uzanmaz. Çözüm, adı açıkça dış sınıf üzerinden yazmaktır: `Siparis.KDV_ORANI`. Bu değişiklikten sonra program `120.0` yazdırır. Python'da iç içe sınıf yalnızca bir adlandırma ve gruplama aracıdır.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| iç içe tür | nested type | Başka bir türün gövdesinde tanımlanan tür; C#'ta dış türün bir üyesidir. |
| dış tür | enclosing type, containing type | İç içe türü içinde barındıran tür. |
| iç sınıf | inner class | Java'da `static` olmayan iç içe sınıf; her nesnesi bir dış nesneye bağlıdır. |
| statik iç içe sınıf | static nested class | Java'da `static` ile bildirilen, dış nesneye bağı olmayan iç içe sınıf. |
| düğüm | node | Bağlı yapılarda bir değeri ve sonraki öğeye bağlantıyı tutan nesne. |
| gezgin | enumerator | Bir koleksiyonun öğelerini sırayla dolaşan nesne; `foreach` onu kullanır. |
| kurucu | builder | Bir nesneyi adım adım hazırlayıp en sonda üreten yardımcı sınıf. |
| ad alanı | namespace | Türleri mantıksal olarak gruplayan ad yapısı. |
| kod çözümleyici | analyzer | Kodu derleme sırasında inceleyip uyarı veren araç (CA1034 gibi kurallar). |
| zayıf referans | weak reference | Bir nesneyi gösteren ama onu çöp toplayıcıdan korumayan referans. |

## Özet

::: tip Özet
- Bir sınıfın gövdesinde tanımlanan tür, o sınıfın bir üyesidir. C#'ta varsayılan erişim düzeyi `private`'tır ve dışarıdan `Dis.Ic` adıyla anılır.
- C#'ta iç içe tür, dış türün `private` ve `protected` üyelerine erişebilir. Ama bir dış nesneye sahip değildir; ihtiyaç duyduğu dış nesneyi yapıcısından alır. Almazsa CS0120 hatası gelir.
- `List<T>.Enumerator` gibi gezginler ve özel yapıcıyı kullanan kurucular, iç içe türlerin tipik kullanımlarıdır.
- Tasarım kuralları iç içe türleri uygulama ayrıntıları için önerir; mantıksal gruplama için ad alanı kullanın. CA1034, dışarıdan görünen iç içe türleri işaretler.
- Java'da `static` iç içe sınıf C#'ın iç içe sınıfına karşılık gelir. `static` olmayan iç sınıfın her nesnesi gizli bir alanla dış nesnesine bağlıdır ve `dis.new Ic()` ile üretilir.
- Java'nın iç sınıfları dış nesneyi bellekte tutabilir. Dış nesneye ihtiyacı olmayan iç içe sınıfı `static` yapın.
- Python'da iç içe sınıf yalnızca gruplamadır; dış sınıfın adlarını bile doğrudan göremez.
:::

## Kaynaklar

- [Microsoft Learn: Nested Types (C# Programming Guide)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/nested-types)
- [Microsoft Learn: Nested Types (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/nested-types)
- [Microsoft Learn: CA1034: Nested types should not be visible](https://learn.microsoft.com/en-us/dotnet/fundamentals/code-analysis/quality-rules/ca1034)
- [Microsoft Learn: List&lt;T&gt;.Enumerator Struct](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.list-1.enumerator)
- [Microsoft Learn: Iteration statements (foreach)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/iteration-statements)
- [Oracle Java Tutorials: Nested Classes](https://docs.oracle.com/javase/tutorial/java/javaOO/nested.html)
- [Oracle Java Tutorials: When to Use Nested Classes, Local Classes, Anonymous Classes, and Lambda Expressions](https://docs.oracle.com/javase/tutorial/java/javaOO/whentouse.html)
- [Python Documentation: Execution model, Resolution of names](https://docs.python.org/3/reference/executionmodel.html)
