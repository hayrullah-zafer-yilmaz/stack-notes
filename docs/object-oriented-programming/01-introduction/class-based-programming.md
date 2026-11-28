---
title: Sınıf tabanlı programlama (Class-Based Programming)
description: Nesneleri sınıf adı verilen kalıplardan üretmek; örnek ve statik üyeler, yapıcılar, derleme anında tip denetimi, C#'ta class, struct ve record farkı, Java, C++ ve Python'da sınıflar ve yaklaşımın güçlü ve zayıf yanları.
---

# Sınıf tabanlı programlama (Class-Based Programming)

Nesne yönelimli dillerin çoğunda bir nesne oluşturmak için önce onun **sınıfını** (**class**) yazarsınız. Sınıf, o türden bütün nesnelerin hangi verileri tutacağını ve neler yapabileceğini tarif eden bir kalıptır; nesneler bu kalıptan `new` ile üretilir. Bu yaklaşıma **sınıf tabanlı programlama** (**class-based programming**) denir. C#, Java ve C++ sınıf tabanlıdır.

Sınıf ve nesne kavramları [Nesne yönelimli programlama](./object-oriented-programming) sayfasında tanıtıldı. Bu sayfa sınıf tabanlı yaklaşımın kurallarına daha yakından bakar: Bir sınıfta neler bulunur, hangi üyeler nesneye, hangileri sınıfın kendisine aittir, derleyici sınıfları nasıl denetler. Sonraki konu olan [Prototip tabanlı programlama](./prototype-based-programming), sınıf kullanmadan nesne üreten öbür yaklaşımı anlatır.

::: info Bu konuda
- Sınıf tabanlı yaklaşımın üç kuralı
- Bir sınıfın parçaları: alanlar, özellikler, yapıcı, metotlar
- Örnek üyeleri ve statik üyeler
- Yapıcılar ve birincil yapıcılar
- Derleme anında tip denetimi
- C#'ta `class`, `struct` ve `record`
- Java, C++ ve Python'da sınıflar
- Yaklaşımın güçlü ve zayıf yanları
:::

## Sınıf tabanlı yaklaşımın üç kuralı

1. **Her nesne bir sınıftan üretilir.** Sınıfı olmayan bir nesne yoktur. Bir nesneye "sen nesin?" diye sorduğunuzda cevap her zaman bir sınıf adıdır.
2. **Bir nesnenin neye sahip olduğunu sınıfı belirler.** Bir sınıftan üretilen bütün nesneler aynı alanlara ve aynı metotlara sahiptir; yalnızca alanlardaki değerler farklıdır. C# gibi dillerde bir nesne, sonradan sınıfında olmayan bir üye kazanamaz.
3. **Sınıflar arasındaki ilişkiler de sınıflarda yazılıdır.** Bir sınıfın hangi sınıftan türediği ve hangi arayüzleri uyguladığı, sınıf tanımının bir parçasıdır.

Bu kuralların sonucu şudur: Programın yapısı, program çalışmadan önce, kodu okuyarak bilinebilir. Derleyici de bu bilgiyi hataları erkenden yakalamak için kullanır.

## Bir sınıfın parçaları

Bir kütüphanedeki kitapları modelleyen bir sınıf yazalım. Her kitabın bir adı ve yazarı vardır, ödünç verilebilir ve geri alınabilir. Kütüphane ayrıca toplam kaç kitap kaydedildiğini bilmek istiyor.

```csharp
var sefiller = new Kitap("Sefiller", "Victor Hugo");
var nutuk = new Kitap("Nutuk", "Mustafa Kemal Atatürk");

sefiller.OduncVer("Ayşe");

Console.WriteLine(sefiller.Durum());
Console.WriteLine(nutuk.Durum());
Console.WriteLine($"Kütüphanedeki kitap: {Kitap.ToplamKitapSayisi}");

sefiller.OduncVer("Mehmet");

class Kitap
{
    public static int ToplamKitapSayisi { get; private set; }

    public string Ad { get; }
    public string Yazar { get; }
    public string? Okuyucu { get; private set; }

    public Kitap(string ad, string yazar)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(ad);
        Ad = ad;
        Yazar = yazar;
        ToplamKitapSayisi++;
    }

    public void OduncVer(string kisi)
    {
        if (Okuyucu is not null)
        {
            throw new InvalidOperationException($"{Ad} şu an {Okuyucu} adlı okuyucuda.");
        }
        Okuyucu = kisi;
    }

    public void IadeAl() => Okuyucu = null;

    public string Durum() => Okuyucu is null ? $"{Ad}: rafta" : $"{Ad}: {Okuyucu} okuyor";
}
```

```text
Sefiller: Ayşe okuyor
Nutuk: rafta
Kütüphanedeki kitap: 2
Unhandled exception. System.InvalidOperationException: Sefiller şu an Ayşe adlı okuyucuda.
   at Kitap.OduncVer(String kisi) in ...
```

`Kitap` sınıfının parçalarını sırayla inceleyelim:

- **Özellikler** (**property**): `Ad`, `Yazar` ve `Okuyucu`, dışarıdan okunabilen değerlerdir. `{ get; }` yalnızca okunabilir demektir; değer yalnızca yapıcıda verilebilir. `{ get; private set; }` ise dışarıdan okunabilir, ama yalnızca sınıfın kendi metotlarınca değiştirilebilir demektir. `string?` içindeki soru işareti, `Okuyucu`'nun boş (`null`) olabileceğini, yani kitabın rafta durabileceğini söyler.
- **Yapıcı** (**constructor**): `public Kitap(string ad, string yazar)` sınıfla aynı adı taşıyan ve dönüş türü olmayan özel metottur. `new Kitap(...)` her çalıştığında bir kez çağrılır ve yeni nesneyi kullanıma hazırlar.
- **Metotlar** (**method**): `OduncVer`, `IadeAl` ve `Durum`, nesnenin davranışlarıdır. `OduncVer` kitabın zaten birinde olup olmadığını denetler; programın son satırı bu kuralı çiğnediği için hata fırlatıldı.
- **Statik özellik**: `ToplamKitapSayisi`, `static` sözcüğüyle işaretlenmiştir. Bu, onun tek bir kitaba değil, `Kitap` sınıfının kendisine ait olduğu anlamına gelir. Aşağıdaki bölüm bu farkı açıklar.

Sınıfın içinde doğrudan değer tutan değişkenlere **alan** (**field**) denir. Bu örnekte alanları ayrıca yazmadık: `{ get; }` gibi kısa özellikler, değeri saklayacak gizli bir alanı derleyiciye kendisi oluşturtur.

::: tip Akılda tutun
Bir sınıf; verileri (alanlar ve özellikler), nesneyi hazırlayan yapıcıyı ve davranışları (metotlar) tek bir tanımda toplar. `new` her çağrıldığında bu tanımdan yeni bir nesne üretilir.
:::

## Örnek üyeleri ve statik üyeler

Bir sınıftan üretilen her nesneye o sınıfın bir **örneği** (**instance**) denir. Sınıfın üyeleri ikiye ayrılır:

- **Örnek üyeleri** (**instance members**) her nesnede ayrı ayrı bulunur. `sefiller.Okuyucu` ile `nutuk.Okuyucu` birbirinden bağımsızdır; birini değiştirmek ötekini etkilemez. Örnek üyelerine nesnenin adıyla erişilir: `sefiller.Durum()`.
- **Statik üyeler** (**static members**) sınıfın kendisine aittir ve kaç nesne oluşturulursa oluşturulsun bellekte yalnızca bir kopyaları vardır. Statik üyelere sınıfın adıyla erişilir: `Kitap.ToplamKitapSayisi`. Microsoft'un belgesine göre statik üyelerin iki yaygın kullanımı, oluşturulan nesneleri saymak ve bütün örneklerin paylaşması gereken bir değeri tutmaktır.

<OopStaticInstanceMembersDiagram />

İki üye türü arasında bir sınır vardır: Statik bir metot, örnek alanlarına doğrudan erişemez, çünkü hangi nesnenin alanından söz edildiğini bilemez. `Kitap` sınıfına `public static string Ilk() => Ad;` yazsaydınız derleyici `error CS0120: An object reference is required for the non-static field, method, or property 'Kitap.Ad'` hatasıyla reddederdi; `Ad` hangi kitabın adıdır? Ters yön ise serbesttir: Yapıcı, bir örnek üyesi olarak statik `ToplamKitapSayisi`'yi artırabildi.

Yalnızca statik üyelerden oluşan bir sınıfı `static class` olarak işaretleyebilirsiniz. Böyle bir sınıftan nesne üretilemez. .NET'in `Math` sınıfı bunun bilinen örneğidir: `Math.Abs(-3)` yazarsınız, `new Math()` yazamazsınız. Bu tür sınıflar, nesne yönelimli bir dilde prosedürel fonksiyonları bir araya toplamanın yoludur.

| | Örnek üyesi | Statik üye |
| --- | --- | --- |
| Kime ait? | Her nesneye ayrı ayrı | Sınıfın kendisine |
| Kaç kopya? | Nesne sayısı kadar | Bir tane |
| Nasıl erişilir? | `sefiller.Okuyucu` | `Kitap.ToplamKitapSayisi` |
| Örnek alanlarına erişebilir mi? | Evet | Hayır, bir nesne verilmedikçe |
| Tipik kullanım | Nesnenin durumu ve davranışı | Sayaçlar, ortak sabitler, yardımcı fonksiyonlar |

::: warning Statik alanlar paylaşılan durumdur
Değiştirilebilir bir statik alan, programın her yerinden erişilebilen bir küresel değişken gibidir. Birden çok yerin onu değiştirmesi, [OOP'nin dezavantajları](./disadvantages) sayfasında anlatılan paylaşılan durum sorunlarını doğurur. Statik üyeleri sabitler, sayaçlar ve durumsuz yardımcı fonksiyonlar için kullanın; nesneye özgü her veri örnek üyesi olmalıdır.
:::

## Yapıcılar: nesnenin geçerli doğması

Yapıcının en önemli işi, nesnenin **geçerli bir durumda** doğmasını sağlamaktır. `Kitap`'ın yapıcısı, adın boş olmadığını denetler:

```csharp
var bos = new Kitap("", "Bilinmiyor");

class Kitap
{
    public string Ad { get; }
    public string Yazar { get; }

    public Kitap(string ad, string yazar)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(ad);
        Ad = ad;
        Yazar = yazar;
    }
}
```

```text
Unhandled exception. System.ArgumentException: The value cannot be an empty string or composed entirely of whitespace. (Parameter 'ad')
   at Kitap..ctor(String ad, String yazar) in ...
```

`ArgumentException.ThrowIfNullOrWhiteSpace(ad)`, `ad` boşsa ya da yalnızca boşluklardan oluşuyorsa hata fırlatır. Hata yapıcıda fırlatıldığı için adı boş bir kitap nesnesi hiç oluşmaz. Hata mesajındaki `Kitap..ctor`, .NET'in yapıcılar için kullandığı iç addır (**ctor**, **constructor** kısaltması). Böylece programın geri kalanı, elindeki her `Kitap` nesnesinin bir adı olduğuna güvenebilir.

### Birincil yapıcı

C# 12 (2023), yapıcı parametrelerini doğrudan sınıf adının yanına yazmanıza izin veren **birincil yapıcı** (**primary constructor**) yazımını getirdi:

```csharp
var kitap = new Kitap("Nutuk", "Mustafa Kemal Atatürk");
Console.WriteLine(kitap.Kunye());

class Kitap(string ad, string yazar)
{
    public string Kunye() => $"{ad}, {yazar}";
}
```

```text
Nutuk, Mustafa Kemal Atatürk
```

`ad` ve `yazar` parametreleri sınıfın bütün gövdesinde kullanılabilir. Bu yazım kısa sınıflar için pratiktir. Ama yukarıdaki gibi bir doğrulama ya da dışarıya açık özellikler gerektiğinde, klasik yapıcı ne olduğunu daha açık gösterir. Microsoft'un belgesine göre birincil yapıcı parametreleri için otomatik olarak dışarıya açık özellik yalnızca `record` türlerinde üretilir.

::: tip Akılda tutun
Yapıcı, nesnenin kapısıdır: Geçersiz bir nesnenin oluşmasını burada engellerseniz, programın geri kalanında aynı denetimi tekrar yapmanız gerekmez.
:::

## Derleme anında tip denetimi

C# **statik tipli** (**statically typed**) bir dildir: Her değişkenin türü derleme sırasında bilinir. Derleyici bir sınıfın hangi üyelere sahip olduğunu da bildiği için, nesne üzerinde yapılan her işlemi program çalışmadan önce denetleyebilir. Aşağıdaki programda üç hata var:

```csharp
var kitap = new Kitap("Sefiller");
kitap.Okuyucu = "Ayşe";
kitap.Renk = "mavi";
kitap.OduncVer(42);

class Kitap
{
    public string Ad { get; }
    public string? Okuyucu { get; private set; }

    public Kitap(string ad) => Ad = ad;

    public void OduncVer(string kisi) => Okuyucu = kisi;
}
```

```text
error CS0272: The property or indexer 'Kitap.Okuyucu' cannot be used in this context because the set accessor is inaccessible
error CS1061: 'Kitap' does not contain a definition for 'Renk' and no accessible extension method 'Renk' ...
error CS1503: Argument 1: cannot convert from 'int' to 'string'

The build failed. Fix the build errors and run again.
```

Program hiç çalışmadı; `dotnet run` derleme aşamasında durdu. Üç hatayı tek tek okuyalım:

1. **CS0272**: `Okuyucu`'nun `set` erişimcisi `private`'tır. Kitabı ödünç vermenin tek yolu `OduncVer` metodudur; dışarıdan atama yapılamaz. Kapsülleme burada derleyici tarafından korunur.
2. **CS1061**: `Kitap` sınıfında `Renk` diye bir üye yoktur. Sınıf tabanlı yaklaşımın ikinci kuralı burada görülür: Nesne, sınıfında olmayan bir üyeyi sonradan kazanamaz.
3. **CS1503**: `OduncVer` bir `string` bekler; ona `int` verilemez.

Üç hatanın üçü de, program kullanıcıya ulaşmadan, hatta tek satırı çalışmadan yakalandı. JavaScript gibi dinamik tipli bir dilde aynı yanlışlar program çalışırken ortaya çıkar ya da hiç fark edilmez: `kitap.Renk = "mavi"` satırı JavaScript'te nesneye sessizce yeni bir özellik ekler. Bu fark, [Prototip tabanlı programlama](./prototype-based-programming) sayfasının konusudur.

::: info Bir istisna: `dynamic`
C# 4.0 (2010), derleme anındaki tip denetimini bilinçli olarak devre dışı bırakan `dynamic` sözcüğünü ekledi. `dynamic` türündeki bir değişkenin üyeleri ancak çalışma anında aranır. Bu araç başka dillerle ve dinamik verilerle çalışmak için vardır; sıradan C# kodunda kullanılmaz.
:::

::: tip Akılda tutun
Sınıf tabanlı ve statik tipli bir dilde sınıf, derleyiciyle yapılan bir sözleşmedir. Sözleşmeye uymayan her satır, program çalışmadan reddedilir.
:::

## C#'ta `class`, `struct` ve `record`

C#'ta bir tür tanımlamanın üç yaygın yolu vardır. Üçü de alan, özellik, yapıcı ve metot içerebilir; farkları, kopyalanma ve karşılaştırılma biçimlerindedir.

- **`class`** bir **başvuru türüdür** (**reference type**): Değişken nesnenin kendisini değil, bellekteki yerini tutar. Bir değişkeni ötekine atamak, aynı nesneye ikinci bir ad vermektir. İki değişken, aynı nesneyi gösteriyorsa eşittir.
- **`struct`** bir **değer türüdür** (**value type**): Değişken değerin kendisini tutar. Atama, değerin tamamını kopyalar. İki `struct`, aynı türdeyse ve değerleri aynıysa eşittir. `struct`'lar kalıtımı desteklemez, ama arayüz uygulayabilir.
- **`record`**, C# 9 (2020) ile geldi. `record` (ya da `record class`) bir başvuru türüdür, `record struct` (C# 10, 2021) ise bir değer türüdür. İkisinin de farkı, derleyicinin eşitliği değerlere göre karşılaştıran kodu, okunabilir bir `ToString`'i ve `with` ile kopyalama desteğini kendiliğinden yazmasıdır. Konumsal (`record Nokta(int X, int Y)`) biçimde yazılan bir `record class`'ın özellikleri değiştirilemez.

```csharp
var s1 = new NoktaSinif(1, 2);
var s2 = s1;
s2.X = 99;
Console.WriteLine($"class : s1.X = {s1.X}, eşit mi? {new NoktaSinif(1, 2) == new NoktaSinif(1, 2)}");

var y1 = new NoktaYapi(1, 2);
var y2 = y1;
y2.X = 99;
Console.WriteLine($"struct: y1.X = {y1.X}, eşit mi? {new NoktaYapi(1, 2).Equals(new NoktaYapi(1, 2))}");

var k1 = new NoktaKayit(1, 2);
var k2 = k1 with { X = 99 };
Console.WriteLine($"record: k1.X = {k1.X}, eşit mi? {new NoktaKayit(1, 2) == new NoktaKayit(1, 2)}");
Console.WriteLine(k2);

class NoktaSinif
{
    public int X;
    public int Y;
    public NoktaSinif(int x, int y) { X = x; Y = y; }
}

struct NoktaYapi
{
    public int X;
    public int Y;
    public NoktaYapi(int x, int y) { X = x; Y = y; }
}

record NoktaKayit(int X, int Y);
```

```text
class : s1.X = 99, eşit mi? False
struct: y1.X = 1, eşit mi? True
record: k1.X = 1, eşit mi? True
NoktaKayit { X = 99, Y = 2 }
```

Üç satırı karşılaştırın:

- **`class`**: `s2 = s1` yeni bir nokta oluşturmadı; `s2`, `s1`'in gösterdiği nesnenin ikinci adı oldu. Bu yüzden `s2.X = 99` ataması `s1.X`'i de değiştirdi. Aynı değerlerle oluşturulan iki ayrı nesne de eşit sayılmadı (`False`), çünkü `==` burada "aynı nesne mi?" diye sorar.
- **`struct`**: `y2 = y1` değerin bir kopyasını aldı. `y2`'yi değiştirmek `y1`'i etkilemedi. Değerleri aynı iki `struct` eşit sayıldı.
- **`record`**: `k1` değiştirilemez; `with { X = 99 }` onun bir kopyasını, yalnızca `X`'i farklı olarak üretti. Değerleri aynı iki `record` eşit sayıldı ve derleyicinin yazdığı `ToString`, nesneyi okunabilir biçimde yazdırdı.

<OopClassStructRecordDiagram />

Hangisini ne zaman seçeceğinize dair kaba bir kural:

| Tür | Ne zaman? | Örnek |
| --- | --- | --- |
| `class` | Kimliği olan, durumu zamanla değişen, davranışı ağır basan şeyler | `Kitap`, `Sepet`, `BankaHesabi` |
| `record` | Değeriyle anlamlı, değişmez veri taşıyıcıları | `Para`, `Adres`, bir API cevabı |
| `struct` | Tek bir değeri temsil eden, küçük ve kısa ömürlü türler | `int`, `DateTime` gibi değerler |

Microsoft'un tasarım kılavuzu da bir çerçevedeki türlerin çoğunun `class` olması gerektiğini, `struct`'ın ise küçük, değişmez ve tek bir değeri temsil eden türler için düşünülmesi gerektiğini söyler.

::: tip Akılda tutun
`class` kimliğe, `record` ve `struct` değere göre karşılaştırılır. Bir türü seçerken "bu şeyin bir kimliği var mı, yoksa yalnızca değeri mi önemli?" diye sorun.
:::

## Kalıtım: sınıftan sınıf türetmek

Sınıf tabanlı dillerde davranış paylaşmanın ana yolu **kalıtımdır** (**inheritance**): Bir sınıf başka bir sınıftan türer ve onun üyelerini devralır. C#'ta kuralları şunlardır:

- Bir sınıfın yalnızca **bir** doğrudan taban sınıfı olabilir, ama istediği kadar **arayüz** (**interface**) uygulayabilir.
- Yapıcılar devralınmaz; her sınıf kendi yapıcısını yazar.
- `struct`'lar kalıtımı desteklemez.
- `sealed` ile işaretlenen bir sınıftan türetilemez.

Bütün bu ilişkiler sınıfların tanımında yazılıdır ve derleme anında sabitlenir. Program çalışırken bir nesnenin sınıfını ya da bir sınıfın taban sınıfını değiştiremezsiniz. Kalıtımın ayrıntıları ve tuzakları kalıtım bölümünde ele alınacak; tuzaklardan bazılarını [OOP'nin dezavantajları](./disadvantages) sayfasında gördünüz.

## Diğer sınıf tabanlı diller

### Java

Java'da sınıf yazmak C#'takine çok benzer. Aynı `Kitap` örneğinin kısa bir Java sürümü:

```java
public class Kitap {
    private static int toplamKitapSayisi = 0;

    private final String ad;
    private String okuyucu;

    public Kitap(String ad) {
        this.ad = ad;
        toplamKitapSayisi++;
    }

    public void oduncVer(String kisi) {
        okuyucu = kisi;
    }

    public String durum() {
        return okuyucu == null ? ad + ": rafta" : ad + ": " + okuyucu + " okuyor";
    }

    public static void main(String[] args) {
        Kitap sefiller = new Kitap("Sefiller");
        Kitap nutuk = new Kitap("Nutuk");
        sefiller.oduncVer("Ayşe");
        System.out.println(sefiller.durum());
        System.out.println(nutuk.durum());
        System.out.println("Kütüphanedeki kitap: " + toplamKitapSayisi);
    }
}
```

```text
Sefiller: Ayşe okuyor
Nutuk: rafta
Kütüphanedeki kitap: 2
```

Bu programı JDK 21 ile `java Kitap.java` komutuyla çalıştırdık. Statik sayaç, `private` alanlar, yapıcı ve metotlar C# sürümüyle birebir örtüşür. En görünür farklar adlandırmadadır: Java'da metot adları küçük harfle başlar (`oduncVer`) ve C#'taki özellikler yerine çoğunlukla alanlar ve metotlar kullanılır.

### C++

C++ da sınıf tabanlıdır ve sınıflarını derleme anında sabitler. C#'tan farklı olarak bir sınıfın birden çok taban sınıfı olabilir ve nesneler çöp toplayıcı yerine çoğunlukla programcının denetiminde yaşar. Bu dillerin tarihsel yeri [OOP'nin tarihçesi](./history) sayfasında anlatılır.

### Python: sınıf tabanlı ama dinamik

Sınıf tabanlı olmak, her zaman "sınıflar derleme anında sabittir" anlamına gelmez. Python da nesneleri sınıflardan üretir, ama dinamik tiplidir ve sınıfları program çalışırken değiştirmeye izin verir:

```python
class Kitap:
    def __init__(self, ad):
        self.ad = ad


sefiller = Kitap("Sefiller")

Kitap.kunye = lambda self: f"«{self.ad}»"
print(sefiller.kunye())

sefiller.raf = "B-12"
print(sefiller.raf)
```

```text
«Sefiller»
B-12
```

`Kitap.kunye = ...` satırı, sınıfa program çalışırken yeni bir metot ekledi; daha önce oluşturulmuş `sefiller` nesnesi de onu hemen kullanabildi. `sefiller.raf = "B-12"` ise yalnızca bu nesneye, sınıfında olmayan bir alan ekledi. C#'ta ikisi de derleme hatası verirdi. Python bu açıdan sınıf tabanlı diller ile bir sonraki sayfadaki prototip tabanlı diller arasında bir yerde durur.

## Güçlü ve zayıf yanlar

| Güçlü yan | Neden? |
| --- | --- |
| Hatalar erken yakalanır | Derleyici nesnenin yapısını bilir; olmayan üyeye erişimi ve yanlış türleri reddeder. |
| Kod kendini belgeler | Bir nesnenin neler yapabileceğini görmek için sınıfına bakmak yeterlidir. |
| Araç desteği güçlüdür | Düzenleyiciler otomatik tamamlama, güvenli yeniden adlandırma ve "tanıma git" özelliklerini sınıf bilgisiyle sunar. |
| Performans öngörülebilirdir | Nesnenin düzeni sabit olduğu için çalışma zamanı alanlara doğrudan erişebilir. |

| Zayıf yan | Neden? |
| --- | --- |
| Esneklik azdır | Bir nesneye çalışma anında yeni davranış eklenemez; her şey önceden sınıfta yazılmalıdır. |
| Tek seferlik nesneler için tören gerekir | Yalnızca bir kez kullanılacak bir nesne için bile önce bir sınıf yazmak gerekir. |
| Hiyerarşi baştan tasarlanır | Sınıflar arasındaki ilişkiler erken sabitlenir; yanlış kurulan bir hiyerarşiyi sonradan değiştirmek pahalıdır. |

::: tip Akılda tutun
Sınıf tabanlı yaklaşım esnekliği güvenlikle takas eder: Nesnelerin yapısını önceden sabitler, karşılığında hataları erken yakalar ve büyük kod tabanlarını okunur tutar.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Sınıf tabanlı programlama | Class-based programming | Nesneleri, önceden tanımlanmış sınıflardan üreten yaklaşım. |
| Sınıf | Class | Bir türden nesnelerin verisini ve davranışını tarif eden kalıp. |
| Örnek | Instance | Bir sınıftan `new` ile üretilmiş nesne. |
| Alan | Field | Sınıfın içinde doğrudan değer tutan değişken. |
| Özellik | Property | Alan gibi okunan, arkasında erişim kuralları olabilen üye. |
| Yapıcı | Constructor | Nesne oluşturulurken bir kez çalışan, onu hazırlayan özel metot. |
| Birincil yapıcı | Primary constructor | Yapıcı parametrelerinin sınıf adının yanına yazıldığı C# 12 yazımı. |
| Örnek üyesi | Instance member | Her nesnede ayrı bulunan alan, özellik ya da metot. |
| Statik üye | Static member | Sınıfın kendisine ait, tek kopyası olan üye. |
| Statik tipli | Statically typed | Değişken türlerinin derleme anında bilinip denetlendiği. |
| Başvuru türü | Reference type | Değişkenin nesnenin yerini tuttuğu tür (`class`, `record`). |
| Değer türü | Value type | Değişkenin değerin kendisini tuttuğu tür (`struct`, `record struct`). |
| Kalıtım | Inheritance | Bir sınıfın başka bir sınıfın üyelerini devralması. |

## Özet

::: tip Özet
- Sınıf tabanlı programlamada her nesne bir sınıftan üretilir ve neye sahip olduğunu sınıfı belirler. C#, Java ve C++ sınıf tabanlıdır.
- Bir sınıf; alanları ve özellikleri, nesneyi geçerli bir durumda doğuran yapıcıyı ve davranışları (metotlar) bir arada tanımlar.
- Örnek üyeleri her nesnede ayrı, statik üyeler sınıfta tek kopyadır. Değiştirilebilir statik alanlar paylaşılan durumdur; dikkatli kullanın.
- Yapıcı, geçersiz nesnelerin oluşmasını engellemenin yeridir. C# 12 (2023) kısa sınıflar için birincil yapıcıyı getirdi.
- C# statik tiplidir: Olmayan bir üyeye erişim, erişilemeyen bir `set` ve yanlış türde argüman, program çalışmadan derleme hatası verir.
- `class` kimliğe göre, `struct` ve `record` değere göre karşılaştırılır; `record` (C# 9, 2020) değişmez veri taşıyıcıları için kısa bir yazım sunar.
- Kalıtım ilişkileri sınıf tanımında yazılı ve derleme anında sabittir; C#'ta bir sınıfın tek taban sınıfı, çok sayıda arayüzü olabilir.
- Python gibi dinamik diller de sınıf tabanlı olabilir, ama sınıfları çalışma anında değiştirmeye izin verir.
:::

## Kaynaklar

- [Microsoft Learn: C# classes](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/classes)
- [Microsoft Learn: Static Classes and Static Class Members](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/static-classes-and-static-class-members)
- [Microsoft Learn: Object-oriented programming, inheritance (C#)](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/inheritance)
- [Microsoft Learn: Records (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/record)
- [Microsoft Learn: Choosing Between Class and Struct](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/choosing-between-class-and-struct)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
