---
title: Nesne (Object)
description: Nesnenin gerçek dünyadaki bir şeyin modeli olması, durum, davranış ve kimlik, bellekte nesne ile değişkenin farkı, C#'ta her türün System.Object'ten gelmesi, veri torbası ile nesne farkı ve nesnelerin birlikte çalışması.
---

# Nesne (Object)

Nesne yönelimli bir program çalışırken bellekte yüzlerce, bazen milyonlarca küçük parça yaşar. Her biri kendi verisini taşır, kendi işlerini bilir ve ötekilerden ayrı bir varlıktır. Bu parçalara nesne (**object**) denir. Bu bölümdeki bütün kavramlar, sınıftan referansa kadar, nesneyi daha iyi anlamak için vardır.

[Nesne yönelimli programlama](../01-introduction/object-oriented-programming) sayfasında nesnenin durum ve davranıştan oluştuğunu gördünüz. Bu sayfa o tanımı genişletir: Nesnenin neyi modellediğini, onu ötekilerden ayıran üçüncü özelliği, bellekte nerede durduğunu ve C#'ta neden "her şeyin bir nesne" olduğunu anlatır.

::: info Bu konuda
- Gerçek dünyadaki bir şeyden programdaki nesneye geçmek
- Nesnenin üç yüzü: durum, davranış ve kimlik
- İlk nesneler: iki termostat, iki ayrı durum
- Değişken ile nesnenin farkı ve `null`
- C#'ta her türün `System.Object`'ten gelmesi
- Veri torbası ile nesnenin farkı
- Nesnelerin birbirine iş yaptırarak birlikte çalışması
:::

## Gerçek dünyadan programa: neyi modelliyoruz?

Bir akıllı ev uygulaması yazdığınızı düşünün. Evde birkaç oda, her odada bir termostat var. Gerçek bir termostatın rengi, ağırlığı, üretim yılı, vidalarının sayısı vardır. Uygulamanız bunların çoğuyla ilgilenmez. Onun için önemli olan üç şeydir: termostatın hangi odada olduğu, hedef sıcaklığın kaç derece olduğu ve cihazın açık mı kapalı mı olduğu.

Programdaki termostat nesnesi, gerçek termostatın bu **bağlamda önemli olan** yanlarının bir modelidir. Model kurarken iki soru sorarsınız:

- **Bu şeyin hangi bilgilerini tutmam gerekiyor?** Termostat için oda adı, hedef sıcaklık ve açık olup olmadığı.
- **Bu şeyle hangi işleri yapacağım?** Hedefi bir derece artırmak, cihazı kapatmak, durumunu ekrana yazmak.

Aynı gerçek şey, farklı programlarda farklı modellenir. Termostat üreten bir fabrikanın stok programında aynı cihazın seri numarası, depo rafı ve maliyeti önemlidir; hedef sıcaklık hiç önemli değildir. Yalnızca gerekeni seçip gerisini dışarıda bırakmaya soyutlama (**abstraction**) denir. Bu ilkeyi [Nesne yönelimli programlama](../01-introduction/object-oriented-programming) sayfasında tanıdınız; burada onu her nesnenin doğduğu yer olarak görüyorsunuz.

Nesneler her zaman elle tutulan şeyleri modellemez. Bir sipariş, bir banka havalesi, bir randevu, bir oyun turu da nesne olabilir. Ölçüt "dokunulabilir mi?" değil, "programda kendi bilgisi ve kendi kuralları olan bir kavram mı?" sorusudur.

::: tip Akılda tutun
Nesne, gerçek ya da kavramsal bir şeyin programdaki modelidir. Modele yalnızca programın o şeyle ilgili ihtiyaç duyduğu bilgiler ve işler girer.
:::

## Nesnenin üç yüzü: durum, davranış ve kimlik

Nesne yönelimli tasarım üzerine yazılmış kaynaklarda nesne genellikle üç özellikle tanımlanır: Bir nesnenin **durumu**, **davranışı** ve **kimliği** vardır.

- **Durum** (**state**): Nesnenin belli bir anda taşıdığı verilerin toplamıdır. Salondaki termostatın durumu "oda: Salon, hedef: 23 °C, açık" olabilir. Durum zamanla değişir; hedef bir derece artınca durum da değişmiş olur. Ayrıntısı [Durum](./state) konusunda.
- **Davranış** (**behavior**): Nesnenin yapabildiği işlerdir. Termostat hedefini artırabilir, kapanabilir, durumunu bildirebilir. Davranış, durumu değiştirmenin ve okumanın meşru yoludur. Ayrıntısı [Davranış](./behavior) konusunda.
- **Kimlik** (**identity**): Bir nesneyi, aynı verileri taşısa bile başka her nesneden ayıran şeydir. İki odadaki iki termostatın hedefi aynı gün 21 °C olabilir; yine de iki ayrı cihazdırlar. Birini kapatmak ötekini kapatmaz. Ayrıntısı [Kimlik](./identity) konusunda.

<OopObjectFacetsDiagram />

İlk iki özellik, Bölüm 1'de gördüğünüz "veri ile davranış bir arada" fikridir. Üçüncüsü ilk bakışta gereksiz görünür: Değerleri aynı olan iki şey neden farklı olsun? Ama gerçek dünyada da böyledir. Aynı model, aynı renk iki arabanın plakası farklıdır; birine yapılan tamir ötekini düzeltmez. Programda da bir nesneyi değiştirdiğinizde **hangi** nesneyi değiştirdiğiniz önemlidir. Kimlik, bu sorunun cevabıdır.

::: tip Akılda tutun
Bir nesneyi üç soruyla tanırsınız: Şu an ne biliyor (durum)? Ne yapabiliyor (davranış)? Hangisi (kimlik)?
:::

## İlk nesneler: iki termostat

Şimdi bu üç özelliği çalışan bir programda görelim. Aşağıdaki program bir `Termostat` sınıfı tanımlıyor ve ondan iki nesne üretiyor. Sınıf, nesnelerin hangi verileri ve işleri taşıyacağını söyleyen kalıptır; ayrıntısı bir sonraki konu olan [Sınıf](./class) sayfasında. Programı `termostat.cs` adıyla kaydedip `dotnet run termostat.cs` komutuyla çalıştırabilirsiniz (.NET 10 ve sonrası).

```csharp
var salon = new Termostat("Salon", 21);
var yatakOdasi = new Termostat("Yatak odası", 19);

salon.HedefiArtir();
salon.HedefiArtir();
yatakOdasi.Kapat();

Console.WriteLine(salon.Durum());
Console.WriteLine(yatakOdasi.Durum());

class Termostat
{
    private int _hedefSicaklik;
    private bool _acik = true;

    public string Oda { get; }

    public Termostat(string oda, int hedefSicaklik)
    {
        Oda = oda;
        _hedefSicaklik = hedefSicaklik;
    }

    public void HedefiArtir()
    {
        if (_hedefSicaklik < 30)
            _hedefSicaklik++;
    }

    public void Kapat() => _acik = false;

    public string Durum() => _acik ? $"{Oda}: açık, hedef {_hedefSicaklik} °C" : $"{Oda}: kapalı";
}
```

```text
Salon: açık, hedef 23 °C
Yatak odası: kapalı
```

Önce sınıfın içine, sonra programın akışına bakalım.

**Durum** üç parçadan oluşur: `_hedefSicaklik` ve `_acik` adlı iki **alan** (**field**) ile `Oda` adlı bir **özellik** (**property**). Alan, nesnenin içinde değer tutan değişkendir; özellik ise dışarıdan alan gibi okunan ama erişimi denetlenebilen bir üyedir. Bu ikisi [Alan](./field) ve [Özellik](./property) konularında ayrıntılı anlatılıyor. `private` sözcüğü alanların yalnızca sınıfın kendi kodundan görülebileceğini söyler.

**Davranış** üç **metottan** (**method**) oluşur: `HedefiArtir`, `Kapat` ve `Durum`. Metot, nesneye ait olan ve onun verisiyle çalışan fonksiyondur ([Metot](./method)). `HedefiArtir` bir kuralı da korur: hedef 30 dereceye ulaştıysa daha fazla artırmaz. `=>` ile yazılan metotlar, tek bir ifadeden oluşan gövdelerin kısa yazımıdır.

`public Termostat(string oda, int hedefSicaklik)` bölümü **yapıcıdır** (**constructor**): `new Termostat(...)` her çalıştığında bir kez çağrılır ve yeni nesneye ilk değerlerini verir ([Yapıcı metot](./constructor)).

Programın akışı:

1. İlk iki satır iki ayrı `new` ile iki ayrı nesne üretir. `salon` nesnesi 21 °C ile, `yatakOdasi` nesnesi 19 °C ile başlar. İkisinin de `_acik` alanı başlangıçta `true`'dur.
2. `salon.HedefiArtir()` iki kez çağrılır. Salonun hedefi 21'den 23'e çıkar. Yatak odasının hedefi bu sırada hiç değişmez, çünkü onun `_hedefSicaklik` alanı ayrı bir yerde durur.
3. `yatakOdasi.Kapat()` yalnızca yatak odasındaki termostatın `_acik` alanını `false` yapar. Salon açık kalır.
4. Son iki satır her nesneye durumunu sorar. Aynı `Durum()` metodu, iki nesnede iki farklı cevap verir, çünkü her biri kendi verisine bakar.

Burada nesnenin üç yüzü de görünür. Durum: her nesnenin kendi oda adı, hedefi ve açık bilgisi. Davranış: üç metot. Kimlik: `salon` ve `yatakOdasi` aynı sınıftan gelse de iki ayrı nesnedir; birine yapılan şey ötekine yansımaz.

## Değişken nesnenin kendisi değildir

`var salon = new Termostat("Salon", 21);` satırını okurken "`salon` bir termostattır" demek doğaldır. Daha kesin söylemek gerekirse `salon` bir **değişkendir** ve bellekteki bir termostat nesnesini **gösterir**.

C#'ta `class` ile tanımlanan türlerin nesneleri, programın nesneler için ayırdığı bir bellek bölgesinde, yönetilen heap'te (**managed heap**) oluşturulur. Değişken ise nesnenin kendisini değil, o nesneye giden yolu, yani bir **referansı** (**reference**) tutar. Microsoft'un C# belgeleri bunu şöyle söyler: Sınıf türünden bir değişken bir nesneye başvurur; nesnenin durumunun ayrı bir kopyasını içermez.

<OopObjectHeapDiagram />

Bu ayrımın iki sonucu vardır:

- **İki değişken aynı nesneyi gösterebilir.** `var ayni = salon;` yeni bir termostat üretmez; `ayni` da salondaki termostatı gösterir. `ayni.Kapat()` dediğinizde salon kapanır. Bu davranış [Referans](./reference) konusunda ayrıntılı anlatılıyor.
- **Bir değişken hiçbir nesneyi göstermeyebilir.** Bu durumu `null` değeri anlatır. `null` bir değişkenin üzerinden metot çağırmak, var olmayan bir nesneden iş istemek demektir:

```csharp
Termostat? termostat = null;
termostat.Kapat();

class Termostat
{
    public void Kapat() => Console.WriteLine("Kapandı.");
}
```

```text
warning CS8602: Dereference of a possibly null reference.
Unhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.
   at Program.<Main>$(String[] args) in ...
```

Tür adının sonundaki `?` (`Termostat?`), bu değişkenin `null` olabileceğini söyler. Derleyici bunu bildiği için önce `CS8602` uyarısını verdi: "Burada `null` olabilecek bir değerin üyesine erişiyorsunuz." Uyarı programı durdurmaz. Program çalıştı ve ikinci satırda `NullReferenceException` ile çöktü. Hata mesajı durumu tam olarak anlatıyor: Nesne referansı bir nesnenin örneğine ayarlanmamış.

::: warning Değişkeni nesneyle karıştırmayın
"Termostatı kapattım" derken aslında "bu değişkenin gösterdiği termostatı kapattım" demiş olursunuz. Değişken `null` ise kapatılacak bir termostat yoktur; iki değişken aynı nesneyi gösteriyorsa ikisi de kapanmış görünür. Bir nesneyle ilgili şaşırtıcı bir sonuç gördüğünüzde ilk sorunuz "bu değişken şu anda hangi nesneyi gösteriyor?" olsun.
:::

Nesnenin bellekte nasıl oluşturulduğu [Nesne örnekleme](./object-instantiation), ne zaman ortadan kalktığı da [Nesne yaşam döngüsü](./object-lifecycle) konusunda anlatılıyor.

## C#'ta her şey bir nesnedir: `System.Object`

C#'ta yazdığınız her tür, sizin yazdığınız `Termostat` da, dilin hazır sunduğu `int` ve `string` de, tek bir ortak atadan gelir: `System.Object`. Microsoft'un belgelerine göre bütün türler sonunda `System.Object`'ten türer; değer türleri de araya giren `System.ValueType` üzerinden ona bağlanır. C#'taki `object` sözcüğü bu türün kısa adıdır.

Bunun pratik anlamı şudur: Hiçbir şey yazmasanız da her nesne birkaç ortak metotla doğar. En sık kullanılanları `ToString()`, `GetType()`, `Equals(...)` ve `GetHashCode()`'dur.

```csharp
var salon = new Termostat("Salon");
var nokta = new Nokta(3, 4);
int sayi = 42;

Console.WriteLine(salon.ToString());
Console.WriteLine(salon.GetType());
Console.WriteLine(nokta);
Console.WriteLine(sayi.GetType());
Console.WriteLine(sayi.ToString());

object herhangiBiri = salon;
Console.WriteLine(herhangiBiri is Termostat);

class Termostat(string oda)
{
    public string Oda { get; } = oda;
}

class Nokta(int x, int y)
{
    public override string ToString() => $"({x}, {y})";
}
```

```text
Termostat
Termostat
(3, 4)
System.Int32
42
True
```

Satır satır:

- `Termostat` ve `Nokta`, C# 12 ile gelen **birincil yapıcı** (**primary constructor**) yazımıyla tanımlandı: Sınıf adının yanındaki parantezler, yapıcının parametreleridir.
- `salon.ToString()` için `Termostat` sınıfında hiçbir şey yazmadık. Metot `System.Object`'ten geldi ve varsayılan olarak türün adını döndürdü.
- `salon.GetType()` nesnenin **gerçek türünü** verir. Program çalışırken bir nesneye "sen nesin?" diye sormanın yolu budur. [Örnek](./instance) konusunda bu soruyu daha ayrıntılı soracağız.
- `Nokta` sınıfı `ToString()`'i kendi istediği gibi yeniden yazdı. `override` sözcüğü, "atadan gelen bu metodun yerine benimkini kullan" demektir. `Console.WriteLine(nokta)` bir nesneyi yazdırırken onun `ToString()` metodunu çağırdığı için ekrana `(3, 4)` çıktı. Bu, Bölüm 1'de tanıdığınız çok biçimliliğin (**polymorphism**) gündelik bir örneğidir.
- `sayi` bir `int` değişkenidir, ama onun da `GetType()` ve `ToString()` metotları vardır. `int`, .NET'teki `System.Int32` türünün C#'taki adıdır.
- `object herhangiBiri = salon;` satırı bir termostatı `object` türünden bir değişkene koydu. Her termostat bir `object` olduğu için bu atama geçerlidir. `is` operatörü de nesnenin gerçekte bir `Termostat` olduğunu doğruladı.

::: tip Akılda tutun
C#'ta her tür `System.Object`'ten gelir. Bu yüzden her nesnenin `ToString()`, `GetType()` ve `Equals(...)` gibi ortak metotları vardır; bir sınıf bunları kendi ihtiyacına göre yeniden yazabilir.
:::

## Veri torbası mı, nesne mi?

Her `class` tanımı aynı ölçüde nesne yönelimli değildir. Aşağıdaki iki tür aynı bilgiyi, hedef sıcaklığı tutuyor. Birincisi yalnızca bir veri torbasıdır; ikincisi kendi kuralını koruyan bir nesnedir:

```csharp
var veri = new SicaklikVerisi();
veri.Hedef = -500;
Console.WriteLine($"Veri torbası: {veri.Hedef}");

var termostat = new Termostat();
try
{
    termostat.HedefiAyarla(-500);
}
catch (ArgumentOutOfRangeException hata)
{
    Console.WriteLine($"Reddedildi: {hata.Message}");
}
Console.WriteLine($"Termostat: {termostat.Hedef}");

class SicaklikVerisi
{
    public int Hedef;
}

class Termostat
{
    public int Hedef { get; private set; } = 20;

    public void HedefiAyarla(int derece)
    {
        if (derece is < 5 or > 30)
            throw new ArgumentOutOfRangeException(nameof(derece), $"Hedef 5 ile 30 arasında olmalı, {derece} verildi.");
        Hedef = derece;
    }
}
```

```text
Veri torbası: -500
Reddedildi: Hedef 5 ile 30 arasında olmalı, -500 verildi. (Parameter 'derece')
Termostat: 20
```

- `SicaklikVerisi` içinde `public` bir alan var. Programın herhangi bir yeri ona herhangi bir değer yazabilir. Eksi 500 derece hiçbir termostat için anlamlı değildir, ama tür bunu bilmez ve kabul eder.
- `Termostat` ise hedefi dışarıya yalnızca okunur olarak açar (`private set`). Hedefi değiştirmenin tek yolu `HedefiAyarla` metodudur. Metot önce kuralı denetler: `derece is < 5 or > 30`, "derece 5'ten küçük ya da 30'dan büyükse" demektir. Kural çiğnenirse bir **istisna** (**exception**) fırlatır ve hedefe dokunmaz. Son satır, hedefin hala başlangıçtaki 20 derece olduğunu gösterir.

İlk tür, prosedürel programlamadaki "veri bir yerde, kurallar başka yerde" düzeninin bir sınıf kılığına girmiş halidir ([Prosedürel programlama](../01-introduction/procedural-programming)). Kuralı uygulamak, bu veriyi kullanan her kodun kendi sorumluluğudur ve biri unuttuğunda geçersiz değer sisteme girer. İkinci türde kural nesnenin içindedir; nesneyi kim kullanırsa kullansın aynı kural çalışır.

::: warning `public` alanlı sınıf, nesne değil veri torbasıdır
Bir sınıfın bütün alanları `public` ise, o sınıfın nesneleri kendi durumlarını koruyamaz. Bu bazen bilinçli bir tercihtir: Yalnızca veri taşıyan, kuralı olmayan küçük türler için C# `record` tipini sunar. Ama kuralı olan bir kavramı (hesap, sipariş, termostat) böyle yazarsanız kurallar kodun her yerine dağılır. Durumu `private` tutun ve değiştirmeyi metotlara bırakın.
:::

## Nesneler birlikte çalışır

Gerçek bir programda nesneler tek başına durmaz; birbirlerinden iş isterler. Termostatın görevi ısıtıcıyı yönetmektir: Oda soğuksa ısıtıcıyı çalıştırır, yeterince ısındıysa durdurur. Bu iş için termostat, bir `Isitici` nesnesini tanır ve ona mesaj gönderir:

```csharp
var isitici = new Isitici();
var termostat = new Termostat(isitici, 21);

termostat.OlcumAl(18);
termostat.OlcumAl(19);
termostat.OlcumAl(22);

class Isitici
{
    public bool Calisiyor { get; private set; }

    public void Calistir()
    {
        Calisiyor = true;
        Console.WriteLine("  Isıtıcı çalıştı.");
    }

    public void Durdur()
    {
        Calisiyor = false;
        Console.WriteLine("  Isıtıcı durdu.");
    }
}

class Termostat(Isitici isitici, int hedef)
{
    public void OlcumAl(int olculen)
    {
        Console.WriteLine($"Ölçülen: {olculen} °C");
        if (olculen < hedef && !isitici.Calisiyor)
            isitici.Calistir();
        else if (olculen >= hedef && isitici.Calisiyor)
            isitici.Durdur();
    }
}
```

```text
Ölçülen: 18 °C
  Isıtıcı çalıştı.
Ölçülen: 19 °C
Ölçülen: 22 °C
  Isıtıcı durdu.
```

Termostat, yapıcısında bir `Isitici` nesnesi aldı ve onu sakladı. Her ölçümde karar veriyor:

1. **18 °C:** Hedefin altında ve ısıtıcı çalışmıyor. Termostat `isitici.Calistir()` mesajını gönderiyor.
2. **19 °C:** Hala hedefin altında, ama ısıtıcı zaten çalışıyor. Termostat hiçbir şey yapmıyor.
3. **22 °C:** Hedefe ulaşıldı ve ısıtıcı çalışıyor. Termostat `isitici.Durdur()` mesajını gönderiyor.

Termostat, ısıtıcının içinin nasıl çalıştığını bilmez. Yalnızca hangi mesajları anladığını (`Calistir`, `Durdur`, `Calisiyor`) bilir. Isıtıcının kendisi de kendi durumunu (`Calisiyor`) dışarıdan değiştirilemez biçimde tutar. Bölüm 1'de tanıdığınız Smalltalk bakış açısı tam olarak budur: Program, birbirine mesaj gönderen nesnelerden oluşan bir ağdır.

Bir nesnenin başka bir nesneyi parçası olarak taşımasına bileşim (**composition**) denir. Büyük nesnelerin küçük nesnelerden nasıl kurulduğu [Nesne bileşimi](./object-composition) konusunda anlatılıyor.

::: tip Akılda tutun
Bir nesne, başka bir nesnenin verisini değiştirmez; ondan bir iş yapmasını ister. Her nesne kendi durumundan ve kendi kurallarından sorumludur.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| nesne | object | Durumu, davranışı ve kimliği olan, programın çalışan parçası. |
| soyutlama | abstraction | Bir şeyin yalnızca bağlamda önemli olan yanlarını modele almak. |
| durum | state | Nesnenin belli bir anda taşıdığı verilerin toplamı. |
| davranış | behavior | Nesnenin yapabildiği işler; metotlarla tanımlanır. |
| kimlik | identity | Bir nesneyi, aynı verileri taşısa bile diğerlerinden ayıran şey. |
| alan | field | Nesnenin içinde değer tutan değişken. |
| özellik | property | Dışarıdan alan gibi okunan, erişimi denetlenebilen üye. |
| metot | method | Nesneye ait, onun verisiyle çalışan fonksiyon. |
| yapıcı | constructor | Nesne oluşturulurken çalışan ve ona ilk değerlerini veren özel metot. |
| referans | reference | Bir değişkenin tuttuğu, bellekteki nesneye giden yol. |
| yönetilen heap | managed heap | .NET'te sınıf nesnelerinin oluşturulduğu, çöp toplayıcının yönettiği bellek bölgesi. |
| istisna | exception | Bir işlemin yapılamadığını bildiren, normal akışı kesen hata nesnesi. |
| bileşim | composition | Bir nesnenin başka nesneleri parçası olarak taşıması. |

## Özet

::: tip Özet
- Nesne, gerçek ya da kavramsal bir şeyin programdaki modelidir. Modele yalnızca programın ihtiyaç duyduğu bilgiler ve işler girer.
- Her nesnenin durumu (o anki verileri), davranışı (yapabildiği işler) ve kimliği (onu ötekilerden ayıran şey) vardır.
- Aynı sınıftan üretilen nesnelerin durumları birbirinden bağımsızdır; birine yapılan iş ötekine yansımaz.
- Değişken nesnenin kendisi değildir; bellekteki nesneyi gösteren bir referans tutar. `null` bir değişkenden iş istemek `NullReferenceException` ile sonuçlanır.
- C#'ta her tür `System.Object`'ten gelir; bu yüzden her nesnenin `ToString()` ve `GetType()` gibi ortak metotları vardır.
- `public` alanlarla dolu bir sınıf, kendi kuralını koruyamayan bir veri torbasıdır. Nesne, durumunu gizler ve değiştirmeyi metotlarına bırakır.
- Nesneler birbirine mesaj göndererek birlikte çalışır; her biri yalnızca kendi durumundan sorumludur.
:::

## Kaynaklar

- [Microsoft Learn: Objects, create instances of types](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/objects)
- [Microsoft Learn: C# classes](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/classes)
- [Microsoft Learn: The C# type system](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Wikipedia: Object (computer science)](https://en.wikipedia.org/wiki/Object_(computer_science))
