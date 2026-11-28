---
title: Sınıf bildirimi ve tanımı (Class Declaration and Definition)
description: Bir C# sınıf bildiriminin bütün parçaları ve sırası, derleyicinin sıra kuralları, sınıfın bildirilebileceği yerler, dosyaya özel türler (file), her türe bir dosya geleneği, C++'ta ön bildirim, eksik tür ve başlık dosyaları, JavaScript'te sınıf bildiriminin yukarı taşınmaması.
---

# Sınıf bildirimi ve tanımı (Class Declaration and Definition)

Bir sınıfı kullanabilmek için önce onu derleyiciye tanıtmanız gerekir. Bir adın var olduğunu ve bir sınıf olduğunu söyleyen koda sınıf bildirimi (**class declaration**), sınıfın içinde neler bulunduğunu veren koda sınıf tanımı (**class definition**) denir. C#'ta ikisi tek bir yazımdır; C++'ta ise çoğu zaman ayrı dosyalarda durur.

[Sınıf](../02-core-concepts/class#bir-sınıf-tanımının-parcaları) sayfasında bir sınıf tanımını başlık ve gövde olarak ikiye ayırdınız. Bu sayfa başlığa yakından bakar: `class` sözcüğünün önüne ve arkasına neler yazılabilir, hangi sırayla yazılır ve bir sınıf dosyanın neresinde durabilir.

::: info Bu konuda
- Bildirim ile tanım farkı
- Bir C# sınıf bildiriminin parçaları ve derleyicinin sıra kuralları
- Bir sınıfın bildirilebileceği yerler
- Dosyaya özel türler (`file`, C# 11)
- Her türe bir dosya geleneği
- C++'ta ön bildirim, eksik tür ve başlık dosyaları; C#'ta neden gerekmedikleri
- JavaScript'te sınıf bildiriminin yukarı taşınmaması
:::

## Bildirim ve tanım: iki ayrı soru

Bir derleyici, kodda bir sınıf adıyla karşılaştığında iki ayrı soru sorar:

1. **Bu ad nedir?** `Ogrenci` bir sınıf mı, bir değişken mi, bir yazım hatası mı? Bu soruyu bildirim cevaplar.
2. **Bu sınıfın içinde ne var?** Hangi alanları ve metotları var, bir nesnesi bellekte ne kadar yer tutar? Bu soruyu tanım cevaplar.

| | Bildirim | Tanım |
| --- | --- | --- |
| Cevapladığı soru | Bu ad nedir? | Bu sınıfın içinde ne var? |
| C++'ta | `class Ogrenci;` | `class Ogrenci { ... };` |
| C#'ta | `class Ogrenci { ... }` | Aynı yazım |

C++'ta ilk soruyu tek başına cevaplayan bir yazım vardır: `class Ogrenci;`. C#'ta böyle bir yazım yoktur. C#'ın dil belirtimi `class Ogrenci { ... }` yazımının tamamına "sınıf bildirimi" der; Microsoft'un belgeleri aynı koda yer yer "tür tanımı" da der. C#'ta iki sözcük aynı kodu anlatır. Farkın neden önemli olduğunu sayfanın sonundaki C++ bölümünde göreceksiniz.

## Bir C# sınıf bildiriminin parçaları

Bir sınıf bildiriminde yalnızca üç şey zorunludur: `class` sözcüğü, sınıfın adı ve gövde. Geri kalan her parça isteğe bağlıdır. Aşağıdaki program, isteğe bağlı parçaların hepsini tek bir sınıfta kullanıyor:

```csharp
var elma = new Kutu<int>("elma", 12);
var armut = new Kutu<int>("armut", 7);
Console.WriteLine(elma);
Console.WriteLine(armut);
Console.WriteLine(elma.CompareTo(armut) > 0 ? "elma kutusu daha dolu" : "armut kutusu daha dolu");

[Serializable]
public sealed partial class Kutu<T>(string etiket, T icerik) : Esya(etiket), IComparable<Kutu<T>>
    where T : IComparable<T>
{
    public T Icerik { get; } = icerik;

    public int CompareTo(Kutu<T>? diger) => diger is null ? 1 : Icerik.CompareTo(diger.Icerik);

    public override string ToString() => $"{Etiket}: {Icerik}";
}

public abstract class Esya(string etiket)
{
    public string Etiket { get; } = etiket;
}
```

```text
elma: 12
armut: 7
elma kutusu daha dolu
```

`Kutu` sınıfının ilk iki satırı uzun ve yoğun. Şekil aynı bildirimi parçalarına ayırıyor:

<OopClassDeclarationGrammarDiagram />

| Parça | Örnekte | Ne söyler? | Ayrıntı |
| --- | --- | --- | --- |
| Nitelikler (attributes) | `[Serializable]` | Sınıfa eklenen üst veri | [Nitelik](../02-core-concepts/attribute) |
| Belirleyiciler (modifiers) | `public sealed` | Kim erişebilir, sınıf nasıl kullanılabilir? | [Sınıf](../02-core-concepts/class#sınıfın-davranısını-degistiren-sozcukler) |
| `partial` | `partial` | Sınıfın başka parçaları da olabilir | [Kısmi sınıf](./partial-class) |
| `class` ve ad | `class Kutu` | Zorunlu: bu bir sınıftır, adı `Kutu`'dur | |
| Tür parametreleri (type parameters) | `<T>` | Sınıf, kullanılırken bir tür alır | [Genel sınıf](./generic-class) |
| Birincil yapıcı parametreleri | `(string etiket, T icerik)` | C# 12 (2023): yapıcı parametreleri ad satırında | [Yapıcı metot](../02-core-concepts/constructor#birincil-yapıcılar-c-12) |
| Taban listesi (base list) | `: Esya(etiket), IComparable<Kutu<T>>` | Taban sınıf ve uygulanan arayüzler | [Taban sınıf](./base-class) |
| Kısıtlar (constraints) | `where T : IComparable<T>` | Tür parametresine konan şartlar | [Genel sınıf](./generic-class) |
| Gövde (body) | `{ ... }` | Zorunlu: sınıfın üyeleri | [Sınıf üyeleri](./class-members) |

Birkaç parça ilk bakışta şaşırtabilir:

- **Tek parçalı `partial`.** `Kutu`'nun başka parçası yok, ama derleyici şikayet etmedi. C# belirtimine göre `partial`, başka parçaların olabileceğini söyler; var olmalarını şart koşmaz.
- **Taban listesindeki parantez.** `Esya(etiket)`, `Kutu`'nun birincil yapıcısına gelen `etiket` değerini `Esya`'nın yapıcısına iletir. Taban listesi hiç yazılmazsa sınıfın taban sınıfı `object`'tir.
- **Satır sonları.** C# satır sonlarını önemsemez; `where` satırını okunsun diye ayrı yazdık. Şekildeki dokuz satırlık yazım da geçerli bir C# kodudur.
- **Gövdesiz sınıf.** C# 12, birincil yapıcılarla birlikte gövdenin yerine yalnızca noktalı virgül yazmaya izin verdi: `class Isaret;` üyesi olmayan bir sınıf bildirir. C# belirtimine göre `{}`, `{};` ve `;` gövdeleri birbirine denktir; C++'tan alışkanlıkla yazılan `};` de derlenir.

## Sıra kuralları

Parçaların sırası serbest değildir, ama derleyicinin her sıra kuralı aynı sıkılıkta değildir.

**Belirleyicilerin kendi arasındaki sırası serbesttir.** `sealed public class Para` yazabilirsiniz; derleyici kabul eder. Yine de ekipler tek bir sıraya uyar. .NET çalışma zamanı ekibinin kodlama kuralları erişim düzeyinin her zaman ilk sözcük olmasını ister: `abstract public` değil, `public abstract`. IDE0036 adlı kod stili kuralı belirleyici sırasını denetleyebilir; varsayılan sırasında erişim düzeyleri en baştadır.

**`partial`, `class` sözcüğünden hemen önce gelir:**

```csharp
partial public class Kutu { }
```

```text
error CS0267: The 'partial' modifier can only appear immediately before 'class', 'record', 'struct', 'interface', 'event', an instance constructor name, or a method or property return type.
```

Mesajın listesinde `event` ve yapıcı adını da görüyorsunuz: C# 14 (2025), olaylar ve yapıcılar için de `partial` yazımını getirdi. Kısmi üyeler [Kısmi sınıf](./partial-class) sayfasında anlatılıyor.

**Taban listesinde önce sınıf, sonra arayüzler gelir:**

```csharp
class Esya { }
interface IEtiketli { }
class Kutu : IEtiketli, Esya { }
```

```text
error CS1722: Base class 'Esya' must come before any interfaces
```

Bu kural belirtimin dilbilgisinden gelir: Taban listesi ya bir sınıfla, ya bir arayüz listesiyle, ya da bir sınıf ve ardından gelen arayüzlerle yazılır. Bir sınıfın tek bir taban sınıfı olabildiği için onun yeri listenin başıdır. `where` kısıtlarını taban listesinden önce yazmak ise bir sözdizimi hatası (**syntax error**) verir.

::: tip Akılda tutun
Sıra şudur: nitelikler, belirleyiciler (erişim düzeyi başta), `partial`, `class`, ad, tür parametreleri, birincil yapıcı parametreleri, taban listesi (önce sınıf), kısıtlar, gövde.
:::

## Bir sınıf nerede bildirilebilir?

C#'ta bir sınıf üç yerde bildirilebilir: bir ad alanının (**namespace**) içinde, hiçbir ad alanı yazılmamışsa genel ad alanında (**global namespace**) ve başka bir türün içinde. Aşağıdaki program üçünü birden kullanıyor:

```csharp
using Okul;

var ders = new Ders("OOP 101");
var sinav = new Ders.Sinav(ders, new DateOnly(2027, 1, 15));

Console.WriteLine(typeof(Kitap).FullName);
Console.WriteLine(typeof(Ders).FullName);
Console.WriteLine(typeof(Ders.Sinav).FullName);
Console.WriteLine(sinav);

class Kitap { }

namespace Okul
{
    class Ders(string kod)
    {
        public string Kod { get; } = kod;

        public class Sinav(Ders ders, DateOnly tarih)
        {
            public override string ToString() => $"{ders.Kod} sınavı: {tarih:dd.MM.yyyy}";
        }
    }
}
```

```text
Kitap
Okul.Ders
Okul.Ders+Sinav
OOP 101 sınavı: 15.01.2027
```

- `Kitap` hiçbir ad alanının içinde değil, bu yüzden genel ad alanındadır. Tam adı (**fully qualified name**) yalnızca `Kitap`'tır.
- `Ders`, `Okul` ad alanının içindedir; tam adı `Okul.Ders`'tir. Programın başındaki `using Okul;` sayesinde kısaca `Ders` yazabildik.
- `Sinav`, `Ders`'in içinde bildirilmiş bir iç içe türdür (**nested type**). C# kodunda ona `Ders.Sinav` diye erişilir; .NET çalışma zamanı ise iç içe türleri `+` işaretiyle adlandırır: `Okul.Ders+Sinav`. Kuralları [İç içe sınıf ve iç sınıf](./nested-class) sayfasında.

<OopClassDeclarationPlacesDiagram />

### Üst düzey deyimler önce gelir

Bu sitedeki örneklerin çoğu üst düzey deyimler (**top-level statements**) kullanır: `Main` metodu yazmadan, dosyanın en üstüne doğrudan çalıştırılacak kodu yazarsınız. Bu yazım C# 9 (2020) ile geldi. Microsoft'un belgesine göre böyle bir dosya ad alanı ve tür bildirimleri de içerebilir, ama bu bildirimler deyimlerden **sonra** gelmelidir. Sırayı tersine çevirelim:

```csharp
class Kitap { }
Console.WriteLine(new Kitap());
```

```text
error CS8803: Top-level statements must precede namespace and type declarations.
```

Derleyici, üst düzey deyimlerden programın giriş noktası olan bir metot üretir. Deyimlerin hepsi o metodun gövdesine girer; bu yüzden dosyanın başında, tek parça durmaları gerekir.

### Dosya kapsamlı ad alanı (C# 10)

Klasik ad alanı bildirimi süslü parantez açar ve bütün sınıflar bir girinti içeride yazılır. C# 10 (2021) ile gelen dosya kapsamlı ad alanı (**file-scoped namespace**) bildirimi noktalı virgülle biter ve dosyanın geri kalanının tamamını o ad alanına koyar:

```csharp
namespace Okul;

class Ders { }
class Ogrenci { }
```

Gerçek projelerde en sık görülen biçim budur: Her dosyanın başında tek bir `namespace Okul;` satırı ve ardından o dosyanın sınıfı. Bir dosyada yalnızca bir tane olabilir, içine başka ad alanı yazılamaz ve dosyadaki bütün üyelerden önce gelmelidir. Son kural, onu üst düzey deyimlerle aynı dosyada kullanamayacağınız anlamına gelir:

```csharp
Console.WriteLine(new Okul.Kitap());
namespace Okul;
class Kitap { }
```

```text
error CS8956: File-scoped namespace must precede all other members in a file.
```

Üst düzey deyimler de dosya kapsamlı ad alanı da en başta durmak ister; ikisi aynı dosyada yan yana duramaz. Bu yüzden tek dosyalık örneklerde sınıflar ya genel ad alanında ya da yukarıdaki gibi deyimlerden sonra açılan süslü parantezli bir `namespace` bloğunda durur.

### Bir metodun içinde sınıf bildirilemez

C# 7.0 (2017) metotların içinde yerel fonksiyon (**local function**) yazmaya izin verir, ama yerel sınıfa izin vermez:

```csharp
Yaz();

static void Yaz()
{
    class Yerel { }
    Console.WriteLine("x");
}
```

```text
error CS1513: } expected
error CS8803: Top-level statements must precede namespace and type declarations.
error CS1022: Type or namespace definition, or end-of-file expected
```

Hata mesajları gerçek sorunu adıyla söylemiyor. Derleyici metodun gövdesinde `class` sözcüğünü görünce metodun bittiğini varsaydı ve bir `}` bekledi (CS1513). Ardından gelen `Console.WriteLine` satırını sınıftan sonra yazılmış bir üst düzey deyim sandı (CS8803). En sondaki fazla `}` için de "burada bir tür ya da dosya sonu bekliyordum" dedi (CS1022). Art arda gelen anlamsız görünen hatalar çoğu zaman tek bir yanlış yerleştirilmiş bildirimden doğar; ilk hatadan başlayın.

Java bu konuda farklıdır: Bir metodun gövdesinde yerel sınıf (**local class**) bildirmeye izin verir. C#'ta yalnızca bir metodun içinde kullanılacak küçük bir veri grubu gerekiyorsa demetler (**tuple**) ya da [anonim türler](./anonymous-class) kullanılır.

### Aynı ad alanında aynı ad iki kez kullanılamaz

```csharp
Console.WriteLine(new Kitap());
class Kitap { }
class Kitap { }
```

```text
error CS0101: The namespace '<global namespace>' already contains a definition for 'Kitap'
```

Hatadaki `<global namespace>`, iki `Kitap`'ın da genel ad alanında olduğunu söylüyor. Farklı ad alanlarındaki aynı adlı sınıflar (`Okul.Kitap` ve `Kutuphane.Kitap`) birbirine karışmaz. Aynı adı ikinci kez yazmanın tek meşru yolu, iki bildirimin de `partial` olmasıdır; o zaman ikisi tek bir sınıfın parçaları sayılır.

## Dosyaya özel türler: `file` (C# 11)

C#'ta en dıştaki bir sınıfın varsayılan erişim düzeyi `internal`'dır: Aynı derlemedeki bütün dosyalar onu görür. Bazen bir sınıfın yalnızca tek bir dosyadaki koda yardım etmesini istersiniz. C# 11 (2022) bunun için `file` belirleyicisini getirdi: `file` ile bildirilen bir tür yalnızca bildirildiği dosyada görünür.

Bu davranış tek dosyayla gösterilemez. `dotnet new console` ile bir proje oluşturduk ve içine iki dosya koyduk:

```csharp
// Fatura.cs
static class Fatura
{
    public static string Baslik(string musteri) => new Bicimleyici().Bicimle(musteri);
}

file class Bicimleyici
{
    public string Bicimle(string metin) => $"FATURA | {metin}";
}
```

```csharp
// Program.cs
Console.WriteLine(Fatura.Baslik("Ayşe Yılmaz"));
Console.WriteLine(new Bicimleyici().Bicimle("Ayşe Yılmaz"));
```

`dotnet build` çıktısı:

```text
error CS0246: The type or namespace name 'Bicimleyici' could not be found (are you missing a using directive or an assembly reference?)
```

`Fatura`, kendi dosyasındaki `Bicimleyici`'yi rahatça kullandı; `Program.cs` ise onu hiç göremedi. Şimdi `Program.cs`'in sonuna aynı adla kendi sınıfını ekleyelim:

```csharp
class Bicimleyici
{
    public string Bicimle(string metin) => $"<{metin}>";
}
```

```text
FATURA | Ayşe Yılmaz
<Ayşe Yılmaz>
```

Aynı derlemede iki `Bicimleyici` var, ama CS0101 hatası yok. Microsoft'un belgesine göre dosyaya özel tür, kendi dosyasında aynı adlı başka türlere göre öncelik kazanır; `Fatura.cs` içindeki `Bicimleyici` her zaman kendi dosyasındaki türü gösterir.

`file` türlerinin iki kuralı vardır. Aşağıdaki dosya ikisini birden çiğniyor:

```csharp
public class Fatura
{
    public Yuvarlayici Araci { get; } = new();
}

file public class Yuvarlayici { }
```

```text
error CS9052: File-local type 'Yuvarlayici' cannot use accessibility modifiers.
error CS9051: File-local type 'Yuvarlayici' cannot be used in a member signature in non-file-local type 'Fatura'.
```

Birinci kural açıktır: `file` zaten bir erişim düzeyidir, yanına ikinci bir erişim düzeyi yazılamaz. İkinci kural, dosyaya özel türün dosya dışına sızmasını engeller. `Fatura` her yerden görünen bir sınıftır; `Araci` özelliği `Yuvarlayici` döndürseydi, `Yuvarlayici`'yi hiç göremeyen bir dosya o değeri elinde tutmak zorunda kalırdı.

Microsoft'un belgesi bu belirleyicinin en çok kaynak üreteçleri (**source generator**) tarafından kullanıldığını söyler: Bir kütüphanenin derleme sırasında ürettiği yardımcı sınıfların adları, sizin sınıflarınızın adlarıyla çakışmamalıdır. Elle yazdığınız kodda bir yardımcıyı gizlemek için çoğu zaman `private` bir iç içe sınıf yeterlidir.

::: tip Akılda tutun
`file` bir türü tek bir dosyaya kapatır. Başka dosyalar onu göremez, aynı adı kendileri için kullanabilir ve dosya dışına açılan hiçbir üyenin imzasında yer alamaz.
:::

## Her türe bir dosya

C# bir dosyadaki tür sayısını sınırlamaz ve dosyanın adının içindeki türle aynı olmasını istemez. C# dil belirtiminin eski giriş bölümü bunu açıkça yazar: C#, bir kaynak dosyayı tek bir public tür bildirmekle sınırlamaz ve dosya adının dosyadaki bir türle eşleşmesini şart koşmaz.

Java ise `public` bir sınıfın, adıyla aynı adlı bir dosyada durmasını ister. `public class Kitap`'ı `Kutuphane.java` adlı bir dosyaya yazıp `javac` ile derleyelim:

```java
public class Kitap {
}
```

```text
error: class Kitap is public, should be declared in a file named Kitap.java
```

Java dil belirtimi bu kısıtı uygulayıp uygulamamayı, paketleri dosya sisteminde saklayan ortama bırakır; `javac` onu uygular. `public` olmayan başka sınıflar aynı dosyada durabilir.

C#'ta kural yoktur, ama güçlü bir gelenek vardır: **Her türe bir dosya, dosyanın adı da türün adı.** `Ders` sınıfı `Ders.cs`'te, `Ogrenci` sınıfı `Ogrenci.cs`'te durur. Yaygın StyleCop çözümleyicileri bu geleneği iki kuralla denetler: SA1402 bir dosyada birden çok tür bulunmasını, SA1649 dosya adının dosyadaki ilk türün adıyla eşleşmemesini bildirir. Geleneğin faydası basittir: Bir sınıfı bulmak için dosya ağacına bakmak yeter ve bir sınıftaki değişiklik, sürüm kontrolünde tek bir dosyanın değişikliği olarak görünür. Bilinen istisnalar da vardır: Bir `partial` sınıfın parçaları farklı dosyalarda durabilir ve SA1402 aynı kısmi türün birden çok parçasının tek dosyada durmasına izin verir.

::: info Bu sitedeki örnekler
Bu sitedeki C# örnekleri, `dotnet run dosya.cs` ile tek komutta çalışabilsin diye birden çok sınıfı tek dosyada toplar. Bu bir öğretim kolaylığıdır. Gerçek bir projede `Ders`, `Ogrenci` ve `Kutu` ayrı dosyalarda dururdu.
:::

## C++'ta bildirim ve tanım ayrıdır

Bildirim ile tanım farkının gerçekten önemli olduğu dil C++'tır. C++ derleyicisi bir kaynak dosyayı yukarıdan aşağı okur ve her `.cpp` dosyasını diğerlerinden bağımsız derler. Bir adı kullanabilmesi için onu daha önce görmüş olması gerekir.

### Ön bildirim ve eksik tür

C++'ta bir sınıfın yalnızca adını önceden duyurabilirsiniz. Gövdesi olmayan `class Ogrenci;` satırına ön bildirim (**forward declaration**) denir. cppreference'a göre bu satırdan sonra, tanım görülene kadar `Ogrenci` bir eksik türdür (**incomplete type**): Derleyici adın bir sınıf olduğunu bilir, ama içinde ne olduğunu bilmez.

Ön bildirimin asıl işi, birbirini kullanan iki sınıfı mümkün kılmaktır. `Ders`, öğrencilerinin listesini tutar; `Ogrenci` de bir derse kaydolabilir. Örnekleri `clang++ -std=c++20` ile derledik:

```cpp
#include <iostream>
#include <string>
#include <vector>

class Ogrenci;                                  // ön bildirim

class Ders {
public:
    explicit Ders(std::string kod) : kod_(std::move(kod)) {}
    void ekle(Ogrenci* ogrenci) { ogrenciler_.push_back(ogrenci); }
    void listele() const;                       // yalnızca bildirim
private:
    std::string kod_;
    std::vector<Ogrenci*> ogrenciler_;          // işaretçi: eksik tür yeterli
};

class Ogrenci {
public:
    explicit Ogrenci(std::string ad) : ad_(std::move(ad)) {}
    void kaydol(Ders& ders) { ders.ekle(this); }
    const std::string& ad() const { return ad_; }
private:
    std::string ad_;
};

void Ders::listele() const {                    // tanım: Ogrenci artık tam
    for (const Ogrenci* ogrenci : ogrenciler_)
        std::cout << kod_ << ": " << ogrenci->ad() << "\n";
}

int main() {
    Ders oop("OOP 101");
    Ogrenci ayse("Ayşe");
    Ogrenci mert("Mert");
    ayse.kaydol(oop);
    mert.kaydol(oop);
    oop.listele();
}
```

```text
OOP 101: Ayşe
OOP 101: Mert
```

Kodun düzeni rastlantı değildir. Bunu görmek için onu iki yerden bozalım.

**Ön bildirimi silmek.** `class Ogrenci;` satırını silerseniz `Ders`, henüz hiç duymadığı bir adı kullanmaya çalışır:

```text
error: unknown type name 'Ogrenci'
error: use of undeclared identifier 'Ogrenci'
error: expected expression
```

**Eksik türün üyesine erişmek.** `listele`'nin gövdesi, öğrencinin `ad()` metodunu çağırır; bunun için `Ogrenci`'nin tamamını bilmek gerekir. Bu yüzden `listele` sınıfın içinde yalnızca bildirildi, gövdesi `Ogrenci` tanımlandıktan sonra `Ders::listele` adıyla yazıldı. Gövdeyi `Ders`'in içine taşırsanız:

```text
error: member access into incomplete type 'const Ogrenci'
note: forward declaration of 'Ogrenci'
```

Derleyici hatanın yanına ön bildirimin yerini gösteren bir not ekledi: "Bu adı bir sınıf olarak tanıyorum, ama içini henüz görmedim." Eksik türle bir değişken tanımlamayı denediğinizde de (`Ogrenci ayse;`) `variable has incomplete type 'Ogrenci'` hatası alırsınız, çünkü derleyici nesne için ne kadar yer ayıracağını bilmez. İşaretçiler (`Ogrenci*`) ve başvurular (`Ogrenci&`) ise eksik türle çalışır; bir işaretçinin boyutu, gösterdiği sınıfın boyutundan bağımsızdır.

### Başlık ve kaynak dosyaları

C++ projelerinde bir sınıf çoğunlukla iki dosyaya bölünür. Başlık dosyası (**header file**, `.h`) sınıf tanımını ve üyelerin bildirimlerini, kaynak dosyası (`.cpp`) üyelerin gövdelerini içerir. Aşağıdaki blok üç ayrı dosyayı gösteriyor:

```cpp
// ders.h
#pragma once
#include <string>

class Ders {
public:
    explicit Ders(std::string kod);
    const std::string& kod() const;
private:
    std::string kod_;
};

// ders.cpp
#include "ders.h"

Ders::Ders(std::string kod) : kod_(std::move(kod)) {}
const std::string& Ders::kod() const { return kod_; }

// main.cpp
#include <iostream>
#include "ders.h"

int main() {
    Ders oop("OOP 101");
    std::cout << oop.kod() << "\n";
}
```

`clang++ -std=c++20 main.cpp ders.cpp -o ders` ile derleyip çalıştırınca `OOP 101` yazar.

`#include "ders.h"` satırı, başlık dosyasının metnini olduğu gibi `main.cpp`'nin içine kopyalar. `main.cpp` derlenirken derleyici `Ders`'in hangi üyeleri olduğunu bilir, ama yapıcının gövdesini hiç görmez; o gövdeyi `ders.cpp`'nin derlenmesi üretir. İki ayrı derlemenin çıktısını bağlayıcı (**linker**) adlı ayrı bir araç birleştirir. `ders.cpp`'yi komuttan çıkarırsanız derleme geçer, ama bağlama aşamasında tanımlar bulunamaz. macOS'taki bağlayıcının çıktısından bir bölüm:

```text
Undefined symbols for architecture arm64:
  "Ders::kod() const", referenced from:
      _main in main-de96ce.o
ld: symbol(s) not found for architecture arm64
```

Derleyici bildirimlere güvendi; tanımların gerçekten var olup olmadığını ancak bağlayıcı denetleyebildi.

<OopClassDeclarationCompileModelDiagram />

## C#'ta bildirim tanımın kendisidir

Aynı iki sınıfı C#'ta yazalım. `Ders`, kendisinden sonra yazılan `Ogrenci`'yi kullanıyor; ön bildirim yok:

```csharp
var oop = new Ders("OOP 101");
new Ogrenci("Ayşe").Kaydol(oop);
new Ogrenci("Mert").Kaydol(oop);
oop.Listele();

class Ders(string kod)
{
    private readonly List<Ogrenci> _ogrenciler = [];

    public void Ekle(Ogrenci ogrenci) => _ogrenciler.Add(ogrenci);

    public void Listele()
    {
        foreach (Ogrenci ogrenci in _ogrenciler)
            Console.WriteLine($"{kod}: {ogrenci.Ad}");
    }
}

class Ogrenci(string ad)
{
    public string Ad { get; } = ad;

    public void Kaydol(Ders ders) => ders.Ekle(this);
}
```

```text
OOP 101: Ayşe
OOP 101: Mert
```

C# dil belirtiminin eski giriş bölümü bunun nedenini açıkça anlatır:

- Çok dosyalı bir C# programı derlenirken bütün kaynak dosyalar **birlikte** işlenir ve dosyalar birbirine serbestçe başvurabilir. Kavramsal olarak, sanki bütün dosyalar işlenmeden önce tek bir büyük dosyada birleştirilmiş gibidir.
- C#'ta ön bildirim hiçbir zaman gerekmez, çünkü çok az istisnayla bildirimlerin sırası önemsizdir.
- Bir derleme (**assembly**) hem kodu hem de tür bilgisini (**metadata**) taşıyan, kendini tarif eden bir birimdir. Bu yüzden C#'ta `#include` yönergesine ve başlık dosyalarına gerek yoktur.

`List<T>`'nin başlık dosyasını hiç görmemenizin nedeni budur: Derleyici başka bir derlemedeki türün üyelerini, o derlemenin taşıdığı tür bilgisinden okur.

| | C++ | C# |
| --- | --- | --- |
| Adı kullanmadan önce bildirmek | Gerekir | Gerekmez; sıra önemsiz |
| Yalnızca bildirim yazımı | `class Ogrenci;` | Yok |
| Sınıf tanımı ve üye gövdeleri | Çoğunlukla `.h` ve `.cpp` olarak ayrı | Aynı bildirimin içinde |
| Başka dosyadaki sınıfı görmek | `#include` ile başlığı kopyalamak | Aynı projedeyse kendiliğinden |
| Başka kütüphanedeki sınıfı görmek | Başlık dosyası ve bağlama | Derlemeye başvuru |

::: tip Akılda tutun
C++'ta bir sınıfı önce bildirir, sonra kullanırsınız; tanımın bir kısmı başka bir dosyada olabilir. C#'ta bildirim ve tanım tek bir yazımdır, sıra önemsizdir ve başlık dosyası yoktur.
:::

## JavaScript: sınıf bildirimi yukarı taşınmaz

JavaScript'te sıra yeniden önem kazanır, ama başka bir nedenle. JavaScript'te fonksiyon bildirimleri yukarı taşınır (**hoisting**): Bir fonksiyonu, bildirildiği satırdan önce çağırabilirsiniz. Sınıf bildirimleri böyle davranmaz:

```javascript
console.log(selamla('Ayşe'))

function selamla(ad) {
  return `Merhaba ${ad}`
}

const kitap = new Kitap('Nutuk')

class Kitap {
  constructor(ad) {
    this.ad = ad
  }
}
```

```text
Merhaba Ayşe
ReferenceError: Cannot access 'Kitap' before initialization
```

`selamla` çağrısı çalıştı, `new Kitap(...)` ise hata verdi. MDN'ye göre bir sınıf bildirimine ancak bildirimin bulunduğu yere ulaşıldıktan sonra erişilebilir; o yere kadar ad, geçici ölü bölgededir (**temporal dead zone**, TDZ). Bu yüzden sınıf bildirimleri `let` ve `const` gibi, yukarı taşınmayan bildirimler arasında sayılır.

Kural, kodun **yazıldığı** sırayla değil, **çalıştığı** sırayla ilgilidir. Sınıfı kullanan bir fonksiyon sınıftan önce yazılabilir; yeter ki sınıfın satırı çalıştıktan sonra çağrılsın:

```javascript
function yeniKitap(ad) {
  return new Kitap(ad)
}

class Kitap {
  constructor(ad) {
    this.ad = ad
  }
}

console.log(yeniKitap('Nutuk').ad) // → Nutuk
```

Aynı kapsamda aynı adla ikinci bir sınıf bildirimi de `SyntaxError: Identifier 'Kitap' has already been declared` hatası verir; C#'taki CS0101'in karşılığıdır. JavaScript bu hatayı kod çalışmaya başlamadan, dosyayı ayrıştırırken (**parsing**) verir; ama ayrı bir derleme adımı olmadığı için onu ancak programı çalıştırmayı denediğinizde görürsünüz. JavaScript'te sınıf oluşturmanın ikinci yolu [Sınıf ifadesi](./class-expression) sayfasında, `class` sözdiziminin prototiplerle ilişkisi [Prototip tabanlı programlama](../01-introduction/prototype-based-programming#yapıcı-fonksiyonlar-ve-class-sozdizimi) sayfasında anlatılıyor.

::: warning JavaScript'te sınıfı kullanmadan önce tanımlayın
Fonksiyon bildirimlerine alışkın biri, dosyanın sonuna yazdığı sınıfı en üstte kullanmaya çalışabilir. C#'ta sorunsuz çalışan bu düzen JavaScript'te `ReferenceError` verir. Sınıfları, onları kullanan üst düzey koddan önce yazın ya da ayrı bir modüle taşıyıp `import` ile alın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| sınıf bildirimi | class declaration | Bir adın sınıf olduğunu derleyiciye tanıtan kod. C#'ta tanımın kendisidir. |
| sınıf tanımı | class definition | Sınıfın üyelerini veren kod. |
| belirleyici | modifier | Bildirimin önüne yazılan `public`, `sealed`, `static` gibi sözcükler. |
| taban listesi | base list | İki noktadan sonra yazılan taban sınıf ve arayüzler. |
| ad alanı | namespace | Türleri gruplayan ve tam adlarının ilk kısmını veren kapsam. |
| genel ad alanı | global namespace | Hiçbir ad alanı yazılmadığında türlerin bulunduğu adsız ad alanı. |
| dosya kapsamlı ad alanı | file-scoped namespace | `namespace Okul;` biçimi; dosyanın tamamını o ad alanına koyar (C# 10). |
| üst düzey deyimler | top-level statements | `Main` metodu yazmadan dosyanın başına yazılan çalıştırılabilir kod (C# 9). |
| dosyaya özel tür | file-local type | `file` ile bildirilen, yalnızca kendi dosyasında görünen tür (C# 11). |
| ön bildirim | forward declaration | C++'ta yalnızca sınıfın adını duyuran `class Ogrenci;` satırı. |
| eksik tür | incomplete type | Bildirilmiş ama tanımı henüz görülmemiş C++ türü. |
| başlık dosyası | header file | C++'ta bildirimleri taşıyan, `#include` ile kopyalanan dosya. |
| bağlayıcı | linker | Ayrı derlenmiş C++ dosyalarını birleştirip tanımları eşleyen araç. |
| yukarı taşıma | hoisting | JavaScript'te bir bildirimin, yazıldığı satırdan önce kullanılabilmesi. |
| geçici ölü bölge | temporal dead zone | JavaScript'te bir `let`, `const` ya da `class` adının, bildirimi çalışana kadar erişilemez olduğu aralık. |

## Özet

::: tip Özet
- Bildirim "bu ad nedir?", tanım "bu sınıfın içinde ne var?" sorusunu cevaplar. C#'ta ikisi aynı yazımdır.
- Bir C# sınıf bildiriminde yalnızca `class`, ad ve gövde zorunludur. Tam sıra: nitelikler, belirleyiciler, `partial`, `class`, ad, tür parametreleri, birincil yapıcı parametreleri, taban listesi, kısıtlar, gövde.
- Belirleyicilerin sırası derleyici için serbesttir, ama erişim düzeyi geleneksel olarak başta yazılır. `partial` hemen `class`'tan önce gelir (CS0267); taban listesinde sınıf arayüzlerden önce gelir (CS1722).
- Sınıf genel ad alanında, bir ad alanında ya da başka bir türün içinde bildirilebilir. Üst düzey deyimlerden önce (CS8803) ya da bir metodun içinde bildirilemez. Dosya kapsamlı ad alanı (C# 10) üst düzey deyimlerle aynı dosyada kullanılamaz (CS8956).
- `file` (C# 11) bir türü tek dosyaya kapatır; en çok kaynak üreteçleri kullanır.
- C# dosya başına tür sayısını ve dosya adını sınırlamaz; Java `public` sınıfın adını dosya adına bağlar. C#'ta gelenek, her türe adıyla aynı adlı bir dosyadır.
- C++'ta önce bildirmek gerekir. Ön bildirim bir eksik tür yaratır; işaretçi ve başvuru için yeterlidir, nesne ve üye erişimi için yetmez. Ayrı derlenen dosyaların tanımlarını bağlayıcı eşleştirir.
- C#'ta bütün dosyalar birlikte derlenir ve sıra önemsizdir; derlemeler kendi tür bilgisini taşıdığı için başlık dosyası yoktur.
- JavaScript'te sınıf bildirimleri yukarı taşınmaz; bildirim çalışmadan sınıfı kullanmak `ReferenceError` verir.
:::

## Kaynaklar

- [Microsoft Learn: C# language specification, Classes](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/classes)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Microsoft Learn: Top-level statements](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/program-structure/top-level-statements)
- [Microsoft Learn: The namespace keyword](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/namespace)
- [Microsoft Learn: The file keyword](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/file)
- [Microsoft Learn: IDE0036, Order modifiers](https://learn.microsoft.com/en-us/dotnet/fundamentals/code-analysis/style-rules/ide0036)
- [dotnet/runtime: C# Coding Style](https://github.com/dotnet/runtime/blob/main/docs/coding-guidelines/coding-style.md)
- [dotnet/csharplang: C# language specification, Introduction (eski sürüm)](https://github.com/dotnet/csharplang/blob/3211a34eac9adf8f911e02eba6b4b1c2c97eb421/spec/introduction.md)
- [StyleCop Analyzers: SA1402, FileMayOnlyContainASingleType](https://github.com/DotNetAnalyzers/StyleCopAnalyzers/blob/master/documentation/SA1402.md)
- [StyleCop Analyzers: SA1649, FileNameMustMatchTypeName](https://github.com/DotNetAnalyzers/StyleCopAnalyzers/blob/master/documentation/SA1649.md)
- [Java Language Specification (Java SE 21), Chapter 7: Packages and Modules](https://docs.oracle.com/javase/specs/jls/se21/html/jls-7.html)
- [cppreference: Class declaration](https://en.cppreference.com/w/cpp/language/class)
- [MDN: class](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/class)
