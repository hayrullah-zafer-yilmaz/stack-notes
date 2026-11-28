---
title: Kısmi sınıf (Partial Class)
description: Bir sınıfı partial ile birden çok parçaya ve dosyaya bölmek; parçaların birleşme kuralları ve derleyici hataları, üretilen kodla elle yazılan kodu ayırmak, klasik (C# 3.0) ve genişletilmiş (C# 9) kısmi metotlar, kısmi özellikler (C# 13), kısmi yapıcılar ve olaylar (C# 14), kaynak üreteçleri ve GeneratedRegex, büyük bir sınıfı parçalara bölüp saklama tuzağı.
---

# Kısmi sınıf (Partial Class)

C#'ta bir sınıfın tanımını birden çok parçaya, hatta birden çok dosyaya bölebilirsiniz. Her parçanın başına `partial` yazılır ve derleyici derleme sırasında bütün parçaları tek bir sınıfta birleştirir. Böyle bir sınıfa kısmi sınıf (**partial class**) denir.

Kısmi sınıflar C# 2.0 (2005) ile geldi. Asıl amaçları, bir aracın ürettiği kod ile sizin elle yazdığınız kodu aynı sınıfta ama ayrı dosyalarda tutmaktır. Bu sayfa parçaların nasıl birleştiğini, derleyicinin hangi kuralları uyguladığını, kısmi metotları ve özellikleri ve bugün en çok karşılaşacağınız kullanımı, kaynak üreteçlerini anlatıyor.

::: info Bu konuda
- Bir sınıf, birden çok parça: `partial`
- Parçaların birleşme kuralları ve derleyici hataları
- Neden var? Üretilen kod ile sizin kodunuzu ayırmak
- Kısmi metotlar: klasik (C# 3.0) ve genişletilmiş (C# 9)
- Kısmi özellikler (C# 13), yapıcılar ve olaylar (C# 14)
- Kaynak üreteçleri: `[GeneratedRegex]` ve üretilen dosya
- Tuzak: büyük bir sınıfı parçalara bölüp saklamak
:::

## Bir sınıf, birden çok parça

[Sınıf](../02-core-concepts/class) konusundaki tabloda `partial` sözcüğünü "sınıfın tanımı birden çok parçaya bölünebilir" diye görmüştünüz. Bir müşteri sınıfının iki parçadan oluştuğunu düşünün: Verileri ve yapıcıyı tutan parçayı bir araç üretmiş, davranışı ise siz yazıyorsunuz. Gerçek bir projede bu iki parça `Musteri.cs` ve `Musteri.Veri.cs` gibi iki ayrı dosyada durur. `dotnet run dosya.cs` ile çalıştırılan tek dosyalık programlarda bütün kod bir dosyada olduğu için parçaları alt alta yazıyoruz; yorum satırları hangi parçanın hangi dosyada duracağını gösteriyor:

```csharp
var musteri = new Musteri("Ayşe Yılmaz", "ayse@ornek.com");
Console.WriteLine(musteri.Etiket());
Console.WriteLine(musteri.EpostaGecerliMi());
Console.WriteLine(typeof(Musteri).IsSealed);

// Musteri.cs: sizin yazdığınız parça
sealed partial class Musteri
{
    public string Etiket() => $"{Ad} <{Eposta}>";

    public bool EpostaGecerliMi() => Eposta.Contains('@');
}

// Musteri.Veri.cs: bir aracın ürettiği parça
partial class Musteri
{
    public string Ad { get; }
    public string Eposta { get; }

    public Musteri(string ad, string eposta)
    {
        Ad = ad;
        Eposta = eposta;
    }
}
```

```text
Ayşe Yılmaz <ayse@ornek.com>
True
True
```

Gözlemler:

- İki parça, tek bir `Musteri` sınıfı oluşturdu. `new Musteri(...)` ikinci parçadaki yapıcıyı, `Etiket()` birinci parçadaki metodu çağırdı.
- Birinci parçadaki `Etiket` metodu, ikinci parçada bildirilen `Ad` ve `Eposta` özelliklerini sanki kendi yanında duruyormuş gibi kullandı. Microsoft'un belgesine göre bir parçada bildirilen üyeler bütün parçalara açıktır; derleme sonunda ortada yalnızca birleşmiş sınıf vardır.
- `sealed` yalnızca birinci parçada yazıyor, ama `IsSealed` `True` döndü. Belgeye göre bir parça `sealed` ya da `abstract` ise bütün tür öyledir.

<OopPartialClassMergeDiagram />

::: tip Akılda tutun
Kısmi sınıf yalnızca kaynak kodda parçalıdır. Derleyici parçaları birleştirir; çalışma anında ortada tek bir sınıf vardır ve hangi üyenin hangi dosyada yazıldığının bir önemi kalmaz.
:::

## Parçaların birleşme kuralları

Parçalar birleşirken birbiriyle çelişmemelidir. Microsoft'un belgesindeki kurallar şöyle özetlenebilir:

- Aynı türün bütün parçaları `partial` ile işaretlenmelidir.
- Bütün parçalar derleme anında elde olmalı ve aynı derlemede (aynı `.dll` ya da `.exe`) bulunmalıdır. Bu yüzden başka bir derlemedeki, örneğin .NET kütüphanesindeki bir sınıfa `partial` ile üye ekleyemezsiniz.
- Adlar ve tür parametreleri bütün parçalarda aynı olmalıdır.
- Erişim belirleyicileri (`public`, `internal`...) bir parçada yazıldıysa öteki parçalarda da aynısı yazılmalıdır.
- Taban sınıf yazan parçalar aynı taban sınıfı yazmalıdır. Taban sınıf yazmayan parçalar da o taban sınıftan türemiş sayılır.
- Arayüzler ve nitelikler birleşir: Her parça farklı arayüzler sayabilir ve sonuçtaki tür hepsini uygular.

Aşağıdaki programda dört kural çiğneniyor:

```csharp
class Kisi { }
class Kurum { }

partial class Musteri : Kisi { }
partial class Musteri : Kurum { }

public partial class Siparis { }
internal partial class Siparis { }

partial class Fatura { }
class Fatura { }

partial class Urun { public string Ad { get; } = ""; }
partial class Urun { public string Ad { get; } = ""; }
```

```text
error CS0262: Partial declarations of 'Siparis' have conflicting accessibility modifiers
error CS0260: Missing partial modifier on declaration of type 'Fatura'; another partial declaration of this type exists
error CS0263: Partial declarations of 'Musteri' must not specify different base classes
error CS0102: The type 'Urun' already contains a definition for 'Ad'
```

| Hata | Çiğnenen kural |
| --- | --- |
| CS0262 | Parçaların erişim düzeyleri çelişiyor: biri `public`, öteki `internal` |
| CS0260 | Parçalardan biri `partial` değil; derleyici aynı adlı ikinci bir sınıf görüyor |
| CS0263 | Parçalar farklı taban sınıflar yazıyor; bir sınıfın tek bir taban sınıfı olabilir |
| CS0102 | İki parça aynı üyeyi bildiriyor; birleşince sınıfta iki `Ad` olurdu |

Son hata önemlidir: Parçalar birbirinin üyelerini görür, bu yüzden aynı adı iki kez bildiremez. Parçalara bölmek, sınıfın içinde ayrı ad alanları açmaz.

## Neden var? Üretilen kod ile sizin kodunuz

Microsoft'un belgesi bir sınıfı bölmenin üç durumda işe yaradığını söyler: Birden çok kişinin aynı sınıf üzerinde aynı anda çalışması, otomatik üretilen kaynak kodun bulunduğu dosyayı yeniden oluşturmak zorunda kalmadan sınıfa kod eklemek ve kaynak üreteçlerinin sınıfa yeni yetenekler eklemesi.

İkinci durum, kısmi sınıfların doğuş nedenidir. Visual Studio bir Windows Forms penceresi oluşturduğunda, düğmelerin ve kutuların yerleşimini tutan kodu `Form1.Designer.cs` gibi ayrı bir dosyaya üretir. Pencereyi tasarımcıda her değiştirdiğinizde araç bu dosyayı baştan yazar. Düğmeye tıklanınca ne olacağını ise siz `Form1.cs` dosyasına yazarsınız. İki dosya, aynı `Form1` sınıfının iki parçasıdır. Kodunuz üretilen dosyada olsaydı araç onu her seferinde silerdi; ayrı bir parçada olduğu için dokunulmaz kalır.

Bugün aynı fikrin en yaygın kullanıcısı kaynak üreteçleridir. Onlara gelmeden önce, parçaların birbirleriyle nasıl konuştuğuna bakalım.

## Kısmi metotlar

Üretilen kod bazen size bir kanca (**hook**) bırakmak ister: "Bir ürün eklendiğinde haber vermek istersen, şu metodu yaz." Bunun aracı kısmi metotlardır (**partial method**). Bir parça metodun imzasını gövdesiz olarak bildirir; başka bir parça gövdeyi yazar ya da yazmaz.

### Klasik kısmi metotlar (C# 3.0)

C# 3.0 (2007) ile gelen ilk biçimde kısmi metodun uygulanması isteğe bağlıdır. Aşağıdaki `Sepet` sınıfını bir araç üretmiş olsun; her ürün eklendiğinde `UrunEklendi` kancasını çağırıyor, ama siz henüz o metodu yazmadınız:

```csharp
var sepet = new Sepet();
sepet.Ekle("Defter");
sepet.Ekle("Kalem");
Console.WriteLine($"Ürün sayısı: {sepet.Sayi}");
Console.WriteLine($"Kayıt fonksiyonu kaç kez çalıştı: {Gunluk.CagriSayisi}");

// Sepet.Uretilen.cs: bir aracın ürettiği parça
partial class Sepet
{
    private readonly List<string> _urunler = [];

    public int Sayi => _urunler.Count;

    public void Ekle(string urun)
    {
        _urunler.Add(urun);
        UrunEklendi(Gunluk.Yaz(urun));
    }

    partial void UrunEklendi(string mesaj);
}

static class Gunluk
{
    public static int CagriSayisi;

    public static string Yaz(string urun)
    {
        CagriSayisi++;
        return $"{urun} eklendi";
    }
}
```

```text
Ürün sayısı: 2
Kayıt fonksiyonu kaç kez çalıştı: 0
```

`partial void UrunEklendi(string mesaj);` satırı gövdesiz bir bildirimdir ve program yine de derlendi. Microsoft'un belgesine göre kısmi bir metodun uygulaması yoksa, derleyici metodu da ona yapılan bütün çağrıları da derleme anında kaldırır. Daha da dikkat çekici olan ikinci satırdır: `Gunluk.Yaz` hiç çalışmadı. Çağrı kaldırılınca, argümanların hesaplanması da onunla birlikte kaldırıldı.

Şimdi kancayı uygulayan parçayı ekleyin. Bu parça sizin dosyanızdadır, örneğin `Sepet.cs`:

```csharp
partial class Sepet
{
    partial void UrunEklendi(string mesaj) => Console.WriteLine($"[günlük] {mesaj}");
}
```

```text
[günlük] Defter eklendi
[günlük] Kalem eklendi
Ürün sayısı: 2
Kayıt fonksiyonu kaç kez çalıştı: 2
```

Aynı `Ekle` metodu artık kancayı çağırıyor ve argümanlar hesaplanıyor. Uygulama isteğe bağlı olduğu için bu biçimin sıkı kuralları vardır. Belgeye göre bir kısmi metodun uygulaması ancak şu koşulların hepsi sağlanırsa isteğe bağlıdır: Erişim belirleyicisi yoktur (metot örtük olarak `private`'tır), dönüş türü `void`'dir, `out` parametresi yoktur ve `virtual`, `override`, `sealed`, `new` ya da `extern` sözcüklerinden birini taşımaz. Bu koşullar mantıklıdır: Kaldırılabilecek bir çağrının dönüş değeri ya da `out` ile verdiği bir sonuç olamaz.

::: warning Uygulanmamış kısmi metodun argümanları hiç hesaplanmaz
`UrunEklendi(Gunluk.Yaz(urun))` satırına bakan biri `Gunluk.Yaz`'ın her seferinde çalıştığını varsayar. Kısmi metot uygulanmamışsa çalışmaz. Bir kısmi metoda yan etkisi olan bir ifade (sayaç artırmak, dosyaya yazmak, bir veritabanı çağrısı) vermeyin. Gereken değeri önce bir değişkende hesaplayın, sonra o değişkeni argüman olarak verin.
:::

### Genişletilmiş kısmi metotlar (C# 9)

C# 9 (2020), kısmi metotlara erişim belirleyicisi, `void` dışında dönüş türü ve `out` parametresi verilmesine izin verdi. Karşılığında bir şart koydu: Bu metotların uygulaması artık zorunludur. Uygulamasız bırakırsanız:

```csharp
partial class Sepet
{
    public partial decimal Toplam();
    private partial bool Dogrula(string urun);
    partial void Bildir(out string mesaj);
}
```

```text
error CS8795: Partial method 'Sepet.Toplam()' must have an implementation part because it has accessibility modifiers.
error CS8795: Partial method 'Sepet.Dogrula(string)' must have an implementation part because it has accessibility modifiers.
error CS8797: Partial method 'Sepet.Bildir(out string)' must have accessibility modifiers because it has 'out' parameters.
```

`private` yazmak bile metodu bu sınıfa sokar: `Dogrula` için de uygulama istendi. `out` parametresi olan `Bildir` ise önce bir erişim belirleyicisi ister. Bu biçimin amacı klasik kancalardan farklıdır: Siz metodun imzasını bildirir ve onu çağırırsınız, gövdeyi bir araç, çoğunlukla bir kaynak üreteci yazar. Bunu birazdan `[GeneratedRegex]` ile göreceksiniz.

## Kısmi özellikler, yapıcılar ve olaylar

C# 13 (Kasım 2024) özelliklerin ve dizinleyicilerin, C# 14 (Kasım 2025) ise yapıcıların ve olayların da kısmi olmasına izin verdi. Bunların hepsi genişletilmiş kısmi metotlar gibidir: Bir bildiren parça (**declaring declaration**) ve bir uygulayan parça (**implementing declaration**) vardır ve uygulama zorunludur:

```csharp
partial class Urun
{
    public partial string Ad { get; set; }
}
```

```text
error CS9248: Partial property 'Urun.Ad' must have an implementation part.
```

Kısmi bir özelliğin uygulayan parçası otomatik özellik (`{ get; set; }`) olamaz. Belge nedenini açıklar: Derleyici bir otomatik özelliği, kısmi bir özelliğin bildiren parçasından ayırt edemez. Uygulayan parça en az bir erişimciye gövde yazmalıdır. [Özellik](../02-core-concepts/property) konusunda gördüğünüz C# 14'ün `field` sözcüğü bunu kısaltır:

```csharp
var urun = new Urun("  Defter  ");
Console.WriteLine($"[{urun.Ad}]");
urun.Ad = "Kalem   ";
Console.WriteLine($"[{urun.Ad}]");

// Urun.cs: bildiren parça
partial class Urun
{
    public partial string Ad { get; set; }
}

// Urun.Uygulama.cs: uygulayan parça
partial class Urun
{
    public Urun(string ad) => Ad = ad;

    public partial string Ad
    {
        get;
        set => field = value.Trim();
    }
}
```

```text
[Defter]
[Kalem]
```

Uygulayan parçada `get;` gövdesiz kaldı, ama `set` bir gövdeye sahip; `field`, derleyicinin ürettiği gizli alanı gösteriyor. Bu program C# 14 gerektirir: Aynı kodu `#:property LangVersion=13` satırıyla derlediğimizde `error CS9260: Feature 'field keyword' is not available in C# 13.0. Please use language version 14.0 or greater.` hatasını aldık. C# 13'te uygulayan parçayı açık bir alanla (`private string _ad = "";`) yazmanız gerekir.

Kısmi yapıcılar da aynı biçimde yazılır:

```csharp
var sayac = new Sayac(5);
Console.WriteLine(sayac.Deger);

partial class Sayac
{
    public int Deger { get; private set; }
    public partial Sayac(int baslangic);
}

partial class Sayac
{
    public partial Sayac(int baslangic) => Deger = baslangic;
}
```

```text
5
```

C# 14'ün yenilikler belgesine göre kısmi yapıcılarda ve olaylarda tam olarak bir bildiren ve bir uygulayan parça bulunur. Yalnızca uygulayan parça `this(...)` ya da `base(...)` ile başka bir yapıcıyı çağırabilir ve birincil yapıcı yalnızca bir parçada yazılabilir. Kısmi bir olayın uygulayan parçası `add` ve `remove` erişimcilerini yazmak zorundadır. Bu üyeleri kendiniz nadiren bölersiniz; asıl kullanıcıları, bildirimi sizin yaptığınız ve gövdeyi kendilerinin yazdığı kaynak üreteçleridir.

| Kısmi üye | Geldiği sürüm | Uygulama |
| --- | --- | --- |
| Tür (`partial class`) | C# 2.0 | Parçalar birleşir |
| Metot, klasik biçim | C# 3.0 | İsteğe bağlı; yoksa çağrılar kaldırılır |
| Metot, genişletilmiş biçim | C# 9 | Zorunlu |
| Özellik ve dizinleyici | C# 13 | Zorunlu; otomatik özellik olamaz |
| Yapıcı ve olay | C# 14 | Zorunlu |

## Kaynak üreteçleri: `[GeneratedRegex]`

Kaynak üreteci (**source generator**), derleyiciye takılan ve derleme sırasında çalışan bir bileşendir. Microsoft'un belgesi amacını derleme anında üst programlama (**compile-time metaprogramming**) olarak tanımlar: Üreteç sizin kodunuzu okur ve derlemeye yeni kaynak dosyaları ekler. Var olan dosyalarınızı değiştirmez; yalnızca yeni dosyalar ekler. Bir sınıfa üye eklemenin tek yolu, o sınıfın yeni bir parçasını yazmaktır. Kısmi sınıflar ve kısmi üyeler bu yüzden üreteçlerin temel taşıdır.

.NET 7 ile gelen düzenli ifade (**regular expression**) üreteci iyi bir örnektir. Bir kısmi metodun üzerine `[GeneratedRegex]` niteliğini yazarsınız; üreteç, o deseni eşleştiren kodu derleme anında C# olarak üretir:

```csharp
using System.Text.RegularExpressions;

string[] kodlar = ["TR34", "tr06", "TR6", "DE10"];
foreach (string kod in kodlar)
    Console.WriteLine($"{kod}: {Dogrulayici.PlakaKoduMu(kod)}");

Console.WriteLine(Dogrulayici.Desen().GetType() == typeof(Regex));
Console.WriteLine(Dogrulayici.Desen().GetType().BaseType);

static partial class Dogrulayici
{
    [GeneratedRegex(@"^TR\d{2}$", RegexOptions.IgnoreCase)]
    public static partial Regex Desen();

    public static bool PlakaKoduMu(string kod) => Desen().IsMatch(kod);
}
```

```text
TR34: True
tr06: True
TR6: False
DE10: False
False
System.Text.RegularExpressions.Regex
```

`public static partial Regex Desen();` gövdesiz bir genişletilmiş kısmi metottur: Erişim belirleyicisi ve dönüş değeri olduğu için uygulaması zorunludur, ama siz yazmadınız ve program derlendi. Uygulamayı üreteç yazdı. Son iki satır bunun izini gösteriyor: `Desen()`'in döndürdüğü nesne düz bir `Regex` değil, `Regex`'ten türemiş, üretilmiş bir sınıfın nesnesidir.

Üretilen kodu görmek için dosyanın en üstüne `#:property EmitCompilerGeneratedFiles=true` satırını ekleyip programı yeniden çalıştırın. Derleyici üretilen dosyaları derleme klasöründeki `obj/debug/generated` altına yazar. `RegexGenerator.g.cs` dosyasının başı şöyledir (uzun açıklama satırlarını ve öznitelikleri `// ...` ile kısalttık):

```csharp
// <auto-generated/>
#nullable enable
#pragma warning disable

partial class Dogrulayici
{
    // ...
    public static partial global::System.Text.RegularExpressions.Regex Desen() => global::System.Text.RegularExpressions.Generated.Desen_0.Instance;
}

namespace System.Text.RegularExpressions.Generated
{
    // ...
    file sealed class Desen_0 : Regex
    {
        // ...
```

İşte `Dogrulayici`'nin ikinci parçası: Üreteç `partial class Dogrulayici` yazdı ve `Desen()`'in uygulama parçasını ekledi. Asıl eşleştirme kodu, `Regex`'ten türeyen `Desen_0` sınıfındadır. Bu sınıf [Mühürlü sınıf ve final sınıf](./sealed-class) konusundaki `sealed` ile mühürlü ve C# 11 ile gelen `file` erişim düzeyiyle yalnızca bu dosyanın içinde görünür; `file` türleri [Sınıf bildirimi ve tanımı](./class-declaration) konusunda anlatılıyor.

`Dogrulayici`'nin önündeki `partial` sözcüğünü silip deneyin:

```text
error CS0260: Missing partial modifier on declaration of type 'Dogrulayici'; another partial declaration of this type exists
```

Bu hata, üretecin gerçekten ikinci bir parça eklediğinin kanıtıdır: Derleyici "bu türün başka bir kısmi bildirimi var" diyor, ama o bildirimi siz yazmadınız. Microsoft'un belgesine göre .NET 9'dan beri `[GeneratedRegex]` kısmi bir özelliğe de yazılabilir; bu, C# 13'ün kısmi özellikleriyle mümkün oldu.

<OopPartialClassGeneratorDiagram />

## Tuzak: büyük bir sınıfı parçalara bölüp saklamak

::: warning `partial` büyük bir sınıfı küçültmez
Binlerce satırlık bir `Siparis` sınıfını `Siparis.Kayit.cs`, `Siparis.Fatura.cs` ve `Siparis.Eposta.cs` diye üç dosyaya bölmek dosyaları kısaltır, ama sınıfı küçültmez. Ortada hala aynı alanları paylaşan, kayıttan da faturadan da e-postadan da sorumlu tek bir sınıf vardır. Her parça öteki parçaların `private` alanlarına dokunabildiği için parçalar arasında hiçbir sınır yoktur; dosyalara bölmek yalnızca sorunu görünmez kılar. [Sınıf](../02-core-concepts/class) konusundaki "tek bir kavram" ölçüsünü karşılamayan bir sınıfı, birlikte çalışan ayrı sınıflara bölün. Bu ayrıştırma [Sınıfın sorumluluğu](./class-responsibility) konusunda, parçaların birbirini kullanması [Nesne bileşimi](../02-core-concepts/object-composition) konusunda anlatılıyor.
:::

Kendi elinizle yazdığınız bir sınıfı `partial` yapmak için iyi nedenler azdır. Belgedeki "birden çok kişinin aynı sınıf üzerinde çalışması" gerekçesi bile çoğu zaman sınıfın çok büyüdüğünün bir işaretidir. `partial` gördüğünüzde ilk sorunuz şu olsun: Öteki parçayı kim yazıyor? Cevap bir araçsa kullanım yerindedir.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| kısmi sınıf | partial class | Tanımı birden çok parçaya bölünmüş, derlemede tek sınıfa birleşen sınıf. |
| kısmi metot | partial method | İmzası bir parçada, gövdesi başka bir parçada yazılan metot. |
| bildiren parça | declaring declaration | Kısmi bir üyenin gövdesiz bildirimi. |
| uygulayan parça | implementing declaration | Kısmi bir üyenin gövdesini veren bildirimi. |
| kanca | hook | Üretilen kodun, isterseniz doldurmanız için bıraktığı çağrı noktası. |
| kaynak üreteci | source generator | Derleme sırasında çalışıp derlemeye yeni kaynak kod ekleyen bileşen. |
| derleme anında üst programlama | compile-time metaprogramming | Kodu üreten kodun derleme sırasında çalışması. |
| düzenli ifade | regular expression | Metinde aranacak bir deseni tarif eden dil (`^TR\d{2}$`). |
| tasarımcı dosyası | designer file | Görsel bir tasarım aracının ürettiği ve her değişiklikte yeniden yazdığı kaynak dosya. |
| derleme | assembly | Derlenen kodun oluşturduğu `.dll` ya da `.exe` dosyası. |

## Özet

::: tip Özet
- `partial` ile bir sınıfın tanımı birden çok parçaya ve dosyaya bölünür; derleyici parçaları tek bir sınıfta birleştirir. Çalışma anında yalnızca o sınıf vardır.
- Bütün parçalar `partial` olmalı, aynı derlemede bulunmalı ve erişim düzeyinde, taban sınıfta çelişmemelidir (CS0260, CS0262, CS0263). Bir parçadaki `sealed` ya da `abstract` bütün sınıfa geçer; arayüzler ve nitelikler birleşir.
- Kısmi sınıfların asıl amacı, bir aracın ürettiği kodla elle yazılan kodu ayrı dosyalarda tutmaktır; araç kendi dosyasını yeniden yazınca sizin kodunuz kaybolmaz.
- Klasik kısmi metotların (C# 3.0) uygulaması isteğe bağlıdır; uygulama yoksa çağrılar argümanlarıyla birlikte kaldırılır. Erişim belirleyicisi, dönüş değeri ya da `out` parametresi olan genişletilmiş kısmi metotların (C# 9) uygulaması zorunludur.
- C# 13 kısmi özellikleri ve dizinleyicileri, C# 14 kısmi yapıcıları ve olayları getirdi; bunların da uygulaması zorunludur.
- Kaynak üreteçleri var olan dosyaları değiştiremez, yalnızca yeni parçalar ekler. `[GeneratedRegex]` bunun .NET 7'den beri kullanılan örneğidir.
- `partial`, büyük bir sınıfı küçültmez; yalnızca dosyalarını böler. Sorumluluğu fazla olan bir sınıfı ayrı sınıflara bölün.
:::

## Kaynaklar

- [Microsoft Learn: Partial Classes and Members (C# Programming Guide)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/partial-classes-and-methods)
- [Microsoft Learn: Partial members (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/partial-member)
- [Microsoft Learn: What's new in C# 14](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-14)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Microsoft Learn: .NET regular expression source generators](https://learn.microsoft.com/en-us/dotnet/standard/base-types/regular-expression-source-generators)
- [Microsoft Learn: The .NET Compiler Platform SDK (Roslyn APIs)](https://learn.microsoft.com/en-us/dotnet/csharp/roslyn-sdk/)
