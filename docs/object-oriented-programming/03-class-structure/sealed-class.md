---
title: Mühürlü sınıf ve final sınıf (Sealed Class and Final Class)
description: C#'ta sealed sınıflar ve sealed override üyeler, derleyicinin sealed kuralları, neden ve ne zaman mühürlemeli (uygulama kodu ve herkese açık kütüphaneler için iki görüş, CA1852), mühürlü string; Java'da final sınıflar ve metotlar, Java 17'nin izin listeli sealed sınıfları ve Java 21'in kapsamlı switch'i, C# 15'in closed sınıfları, Kotlin ve C++11'de final.
---

# Mühürlü sınıf ve final sınıf (Sealed Class and Final Class)

Bir sınıftan başka sınıfların türetilmesini yasaklayabilirsiniz. Böyle bir sınıfa C#'ta mühürlü sınıf (**sealed class**), Java'da final sınıf (**final class**) denir. Mühür, sınıfın kalıtım ağacında bir yaprak olduğunu söyler: Sınıf kullanılabilir, nesnesi üretilebilir, kendisi başka bir sınıftan türeyebilir, ama ondan türetilemez.

Java 17 ile `sealed` sözcüğü Java'ya da girdi, ama bambaşka bir anlamla: "kimse türetemez" değil, "yalnızca şu sınıflar türetebilir". Bu sayfa iki anlamı da bir sınıf tanımının içinde gösteriyor ve bir sınıfı ne zaman mühürlemeniz gerektiği sorusunu cevaplıyor.

::: info Bu konuda
- `sealed` sınıf ve `sealed override`: türetmeyi ve ezmeyi durdurmak
- Derleyicinin mühürlü sınıflarla ilgili kuralları
- Neden mühürlemeli? Uygulama kodu ve herkese açık kütüphaneler için iki görüş
- .NET'te mühürlü türler: `string`
- Java'da `final` sınıflar ve metotlar, Kotlin ve C++'ta durum
- Java 17'nin izin listeli `sealed` sınıfları ve Java 21'in kapsamlı `switch`'i
- C# 15'in `closed` sınıfları
:::

## `sealed` sınıf: türetmeyi yasaklamak

[Sınıf](../02-core-concepts/class) konusunda `sealed class Para` tanımından bir sınıf türetmeye çalıştığınızda derleyicinin CS0509 hatası verdiğini gördünüz. Microsoft'un `sealed` belgesi kuralı şöyle özetler: `sealed` uygulanan bir sınıftan başka hiçbir sınıf türetilemez. Mühürlü bir sınıfın kendisi bir taban sınıftan türeyebilir; `sealed class B : A` geçerlidir. Mühür yalnızca ağacın o daldan aşağı uzamasını durdurur.

Mühürlü sınıflar C#'ta sandığınızdan daha yaygındır. Belgeye göre yapılar (`struct`) zaten örtük olarak mühürlüdür; onlardan hiç türetilemez. Derleyicinin ürettiği anonim türler de mühürlüdür; bunu [Anonim sınıf](./anonymous-class) sayfasında gördünüz.

## `sealed override`: tek bir üyenin ezilmesini durdurmak

Mühür bütün bir sınıfa değil, tek bir üyeye de vurulabilir. Bunu anlamak için kalıtımın bir mekanizmasını kısaca hatırlayalım: Taban sınıfta sanal (**virtual**) ya da soyut (`abstract`) olarak bildirilen bir metodu, türetilmiş sınıf `override` ile yeniden yazabilir. Buna ezmek (**override**) ya da geçersiz kılmak denir. Ayrıntıları Metot Kavramları ve Çok Biçimlilik bölümlerinde ele alınacak; taban sınıf tarafından nasıl göründüğü [Taban sınıf](./base-class) konusunda anlatılıyor.

Bir bildirim sistemi düşünün. Her bildirimin bir kanalı var ve mesajlar kanala göre biçimleniyor. E-posta ile giden her mesajın sonunda abonelikten çıkma bağlantısı bulunmak zorunda olsun. E-posta sınıfından türeyecek yeni sınıfların bu satırı kaldıramaması gerekir:

```csharp
Bildirim[] bildirimler = [new SmsBildirimi(), new EpostaBildirimi(), new KampanyaEpostasi()];
foreach (Bildirim b in bildirimler)
    Console.WriteLine(b.Bicimle("Siparişiniz kargoya verildi."));

abstract class Bildirim
{
    public abstract string Kanal { get; }

    public virtual string Bicimle(string mesaj) => $"[{Kanal}] {mesaj}";
}

class SmsBildirimi : Bildirim
{
    public override string Kanal => "SMS";
}

class EpostaBildirimi : Bildirim
{
    public override string Kanal => "E-posta";

    public sealed override string Bicimle(string mesaj) =>
        $"[{Kanal}] {mesaj} (Abonelikten çıkmak için: ornek.com/iptal)";
}

class KampanyaEpostasi : EpostaBildirimi
{
    public override string Kanal => "Kampanya";
}
```

```text
[SMS] Siparişiniz kargoya verildi.
[E-posta] Siparişiniz kargoya verildi. (Abonelikten çıkmak için: ornek.com/iptal)
[Kampanya] Siparişiniz kargoya verildi. (Abonelikten çıkmak için: ornek.com/iptal)
```

`EpostaBildirimi`, `Bicimle` metodunu ezdi ve aynı satırda mühürledi: `sealed override`. `EpostaBildirimi` mühürlü bir sınıf değildir; `KampanyaEpostasi` ondan türeyebildi ve `Kanal` özelliğini kendi değeriyle ezebildi. Ama `Bicimle`'ye dokunamaz. `KampanyaEpostasi`'nin içine `public override string Bicimle(string mesaj) => $"[{Kanal}] {mesaj}";` satırını ekleyip deneyin:

```text
error CS0239: 'KampanyaEpostasi.Bicimle(string)': cannot override inherited member 'EpostaBildirimi.Bicimle(string)' because it is sealed
```

Belge bu kullanımı şöyle tarif eder: Geliştiricilerin sınıfınızdan türetmesine izin verirken belirli sanal metotları ya da özellikleri ezmelerini engellersiniz. Mühür, zincirin o noktasından sonrası için geçerlidir: `Bildirim`'den doğrudan türeyen `SmsBildirimi` hala kendi `Bicimle`'sini yazabilir.

<OopSealedClassHierarchyDiagram />

::: tip Akılda tutun
`sealed class` bütün sınıfın türetilmesini, `sealed override` ise tek bir üyenin daha aşağıda yeniden ezilmesini durdurur. İkincisinde sınıf türetilmeye açık kalır.
:::

## Derleyicinin kuralları

`sealed` sözcüğü, anlamsız birleşimlere izin vermeyen birkaç kuralla gelir. Aşağıdaki programda dört kural çiğneniyor:

```csharp
class Bildirim
{
    public virtual string Bicimle(string mesaj) => mesaj;
    public sealed string Imza() => "Ekip";
}

abstract sealed class Arac { }

sealed class Para
{
    public virtual decimal Yuvarla(decimal tutar) => Math.Round(tutar, 2);
    protected long _kurus;
}
```

```text
error CS0418: 'Arac': an abstract type cannot be sealed or static
error CS0238: 'Bildirim.Imza()' cannot be sealed because it is not an override
warning CS0628: 'Para._kurus': new protected member declared in sealed type
error CS0549: 'Para.Yuvarla(decimal)' is a new virtual member in sealed type 'Para'
```

Her birinin mantığı aynıdır: Mühür, türetmenin olmayacağını söyler; türetmeye dayanan her şey bununla çelişir.

| Hata | Ne yapıldı? | Neden anlamsız? |
| --- | --- | --- |
| CS0418 | Sınıf hem `abstract` hem `sealed` | Soyut sınıf türetilmek için vardır, mühürlü sınıf türetilemez |
| CS0238 | Ezmeyen bir metoda `sealed` yazıldı | `virtual` olmayan yeni bir metot zaten ezilemez; mühür yalnızca `override` ile birlikte anlamlıdır |
| CS0549 | Mühürlü sınıfa yeni bir `virtual` metot eklendi | Ezecek bir alt sınıf hiç olmayacak |
| CS0628 (uyarı) | Mühürlü sınıfa `protected` üye eklendi | `protected`, alt sınıflara açılan bir kapıdır; alt sınıf olmayacağına göre üye fiilen `private`'tır |

Son iki kural, Microsoft'un tasarım kılavuzundaki "mühürlü türlerde `protected` ya da `virtual` üye bildirmeyin" kuralının derleyicideki karşılığıdır.

İlginç bir ayrıntı: C#'ta `abstract sealed` yazamazsınız, ama statik sınıflar derlenmiş kodda tam olarak böyle işaretlenir. `typeof(Math).IsSealed` ve `typeof(Math).IsAbstract` ikisi de `True` döndürür: Statik sınıftan ne nesne üretilebilir ne de türetilebilir.

## Neden mühürlemeli?

Bir sınıfı türetilmeye açık bırakmak bir taahhüttür. Türetilmiş sınıflar taban sınıfın `virtual` metotlarına, `protected` üyelerine ve bu metotların birbirini hangi sırayla çağırdığına bağlanır. Taban sınıfta yapılan masum görünen bir değişiklik, hiç görmediğiniz bir alt sınıfı bozabilir. Bu tuzağa kırılgan taban sınıf sorunu denir; [OOP'nin dezavantajları](../01-introduction/disadvantages) ve [Taban sınıf](./base-class) sayfalarında örnekleriyle anlatıldı. Joshua Bloch'un *Effective Java* kitabı bu yüzden "kalıtım için tasarlayın ve belgeleyin, yoksa yasaklayın" der.

Microsoft'un `sealed` belgesi kararı iki soruya bağlar: Türetilmiş sınıfların sınıfınızı özelleştirebilmekten kazanacağı fayda nedir ve türetilmiş sınıfların sınıfınızı artık doğru çalışmayacak biçimde değiştirme olasılığı ne kadardır? Bu soruların cevabı, sınıfı kimin kullandığına göre değişir. Bu yüzden iki görüş vardır ve ikisi de kendi bağlamında doğrudur.

**Uygulama kodu ve iç türler.** Bir uygulamanın içindeki sınıfın bütün kullanıcıları sizin elinizdedir. .NET çalışma zamanı ekibinin kodlama kurallarının 19. maddesi, türetilmesi gerekmeyen bütün `internal` ve `private` türlerin `static` ya da `sealed` yapılmasını ister. .NET 7 ile gelen CA1852 çözümleyici kuralı da aynı yönü gösterir: Derlemenin dışından görünmeyen ve derleme içinde alt türü olmayan bir türü mühürlemeyi önerir. Kural Performans kategorisindedir ve .NET 10 ile .NET 11'de varsayılan olarak kapalıdır. Tek dosyalık bir programda bu kategoriyi açıp görebilirsiniz:

```csharp
#:property AnalysisModePerformance=All
var sepet = new Sepet();
sepet.Ekle(120m);
Console.WriteLine(sepet.Toplam);

class Sepet
{
    public decimal Toplam { get; private set; }
    public void Ekle(decimal tutar) => Toplam += tutar;
}
```

```text
warning CA1852: Type 'Sepet' can be sealed because it has no subtypes in its containing assembly and is not externally visible (https://learn.microsoft.com/dotnet/fundamentals/code-analysis/quality-rules/ca1852)
120
```

`Sepet`'in önünde erişim belirleyici olmadığı için `internal`'dır ve programda ondan türeyen bir sınıf yoktur. CA1852'nin belgesi mühürlemenin performansı artırabileceğini söyler; bunun nedeni [OOP'nin dezavantajları](../01-introduction/disadvantages) sayfasındaki sanal çağrılar bölümünde anlatıldı. Çoğu programda bu fark küçüktür; asıl kazanç tasarımdadır.

**Herkese açık kütüphaneler.** Microsoft'un *Framework Design Guidelines* kitabının (Krzysztof Cwalina ve Brad Abrams, 2. baskı, 2008) mühürleme bölümü ise ters yönden bakar: "İyi bir nedeniniz olmadan sınıfları mühürlemeyin." Gerekçesi, kütüphaneyi kullanan geliştiricilerin bir sınıftan kitabın yazarlarının öngörmediği ama meşru nedenlerle, örneğin kolaylık üyeleri eklemek için türetmek isteyebilmesidir. "Bir genişletme senaryosu düşünemedim" demek, kitaba göre mühürlemek için iyi bir neden değildir. Kitabın saydığı iyi nedenler şunlardır: Sınıf statiktir; sınıf güvenlik açısından hassas sırları kalıtılan `protected` üyelerde tutar; sınıf çok sayıda sanal üye kalıtır ve onları tek tek mühürlemek sınıfı açık bırakmanın faydasından pahalıya gelir; sınıf, çalışma anında çok hızlı aranması gereken bir niteliktir (**attribute**). Kitap ayrıca ezdiğiniz üyeleri mühürlemeyi düşünmenizi önerir; yukarıdaki `sealed override` tam olarak budur.

İki görüş, sınıfın kullanıcılarını tanıyıp tanımadığınızda ayrışır. Bir de kararın geri alınabilirliği vardır: Mühürlü bir sınıfın `sealed` sözcüğünü sonradan kaldırmak hiçbir kodu bozmaz, çünkü yalnızca yeni bir izin verir. Mühürlü olmayan bir sınıfı sonradan mühürlemek ise ondan türemiş her sınıfı derlenmez hale getirir. Bu kararın bir tasarım sürecindeki yeri [Sınıf tasarımı](./class-design) sayfasında ele alınıyor.

::: warning "Her şeyi mühürle" tek kural değildir
Uygulama kodunda kalıtım için tasarlamadığınız sınıfları mühürlemek iyi bir varsayılandır. Ama aynı alışkanlığı herkese açık bir kütüphaneye taşırsanız, kullanıcılarınızın meşru genişletme yollarını kapatırsınız ve bu kararı sonradan geri almak zorunda kalabilirsiniz. Önce sorun: Bu sınıfı kim kullanacak, ve ondan türetmek isteyen biri sınıfın doğru çalışmasını bozabilir mi?
:::

## .NET'te mühürlü türler: `string`

.NET kütüphanesinin bazı türleri mühürlüdür, bazıları değildir. Yansıma (**reflection**) ile bakalım:

```csharp
Console.WriteLine(typeof(string).IsSealed);
Console.WriteLine(typeof(Uri).IsSealed);
Console.WriteLine(typeof(List<int>).IsSealed);
Console.WriteLine(typeof(Exception).IsSealed);
Console.WriteLine(typeof(Math).IsSealed);
Console.WriteLine(typeof(Math).IsAbstract);
```

```text
True
False
False
False
True
True
```

`string` mühürlüdür; `class BenimMetnim : string { }` yazmayı denerseniz `error CS0509: 'BenimMetnim': cannot derive from sealed type 'string'` hatasını alırsınız. `List<T>` ve `Exception` ise mühürlü değildir; özellikle `Exception`'dan türetmek, kendi hata türlerinizi yazmanın olağan yoludur.

`string`'in mühürlü olmasının en önemli sonucu, ona güvenebilmenizdir. [Referans](../02-core-concepts/reference) konusunda gördüğünüz gibi `string` değişmezdir. Türetilebilseydi, bir alt sınıf değiştirilebilir bir alan ekleyebilir ya da `ToString` ve `Equals` gibi metotları ezip `string` bekleyen her kodu şaşırtabilirdi. Oracle'ın Java belgesi de bir sınıfı `final` yapmanın özellikle Java'nın `String` sınıfı gibi değişmez sınıflar oluştururken yararlı olduğunu söyler.

## Java'da `final` sınıflar ve metotlar

Java'da C#'ın `sealed`'ının karşılığı `final`'dır ve hem sınıflara hem metotlara yazılır:

```java
final class Para {
    final long kurus;
    Para(long kurus) { this.kurus = kurus; }
}

class YabanciPara extends Para {
    YabanciPara() { super(0); }
}

class Bildirim {
    final String altBilgi() { return "ornek.com/iptal"; }
}

class Kampanya extends Bildirim {
    String altBilgi() { return ""; }
}

class BenimMetnim extends String { }
```

```text
error: cannot inherit from final Para
error: cannot inherit from final String
error: altBilgi() in Kampanya cannot override altBilgi() in Bildirim
  overridden method is final
```

Java'nın `String` sınıfı da `final`'dır. Java'da bir metodun ezilebilmesi için hiçbir şey yazmanız gerekmez; bir alt sınıf aynı imzalı metodu yazdığında taban sınıfınkini ezer. C#'ta ise metotlar varsayılan olarak `virtual` değildir. Bu yüzden Java'da metotlara `final` yazmak, C#'ta `sealed override` yazmaktan çok daha sık görülür. Oracle'ın belgesi bir öneri daha ekler: Yapıcıdan çağrılan metotlar genellikle `final` olmalıdır; yoksa bir alt sınıf o metodu ezip beklenmedik sonuçlara yol açabilir. Bu tuzağın C# hali [Nesne başlatma](../02-core-concepts/object-initialization) konusunda, yapıcıda sanal metot çağırmayı anlatan bölümde gösterildi.

Başka dillerde de durum benzerdir, yalnızca varsayılan değişir:

- **Kotlin**'de sınıflar ve üyeleri varsayılan olarak `final`'dır. Kotlin belgesine göre bir sınıfın türetilebilmesi için onu `open` ile işaretlemeniz gerekir. Ezilen bir üye ise varsayılan olarak açıktır; daha aşağıda ezilmesini istemiyorsanız `final override` yazarsınız.
- **C++**'ta `final` belirteci C++11 ile geldi ve hem sınıflara hem sanal fonksiyonlara yazılır. cppreference'a göre `final` ayrılmış bir sözcük değil, yalnızca sınıf başlığında ve üye fonksiyon bildiriminde özel anlam taşıyan bir tanımlayıcıdır. `clang++ -std=c++20` ile `struct Para final { };` tanımından türetmeyi denediğimizde `error: base 'Para' is marked 'final'`, `final` bir fonksiyonu ezmeyi denediğimizde `error: declaration of 'altBilgi' overrides a 'final' function` hatasını aldık.

| Dil | Sınıfı mühürlemek | Üyeyi mühürlemek | Varsayılan |
| --- | --- | --- | --- |
| C# | `sealed class` | `sealed override` | Sınıflar açık, metotlar `virtual` değil |
| Java | `final class` | `final` metot | Sınıflar ve metotlar açık |
| Kotlin | (varsayılan) | `final override` | Sınıflar ve üyeler `final`; açmak için `open` |
| C++ | `class X final` | `void f() final` | Sınıflar açık, fonksiyonlar `virtual` değil |

## Java 17: izin listeli `sealed` sınıflar

Java'nın `sealed` sözcüğü C#'takiyle aynı yazılır ama başka bir soruyu cevaplar. C#'ın `sealed`'ı "bu sınıftan kimse türetemez" der. Java'nın `sealed`'ı ise "bu sınıftan yalnızca şu sınıflar türetebilir" der. Oracle'ın belgesine göre özellik Java SE 15'te önizleme olarak geldi ve Java SE 17'de kalıcı hale geldi (JEP 409).

Bu, bir alanın olası durumlarını kapalı bir liste olarak modellemek için kullanılır. Bir ödeme ya nakit, ya kart, ya da havaledir; dördüncü bir seçenek yoktur:

```java
public class Odemeler {
    static String aciklama(Odeme odeme) {
        return switch (odeme) {
            case Nakit n -> "Nakit: " + n.tutar + " TL";
            case Kart k -> "Kart: " + k.tutar + " TL, " + k.taksit + " taksit";
            case Havale h -> "Havale: " + h.tutar + " TL, " + h.iban;
        };
    }

    public static void main(String[] args) {
        Odeme[] odemeler = { new Nakit(150), new Kart(1200, 3), new Havale(800, "TR00 0001") };
        for (Odeme odeme : odemeler)
            System.out.println(aciklama(odeme));
    }
}

sealed abstract class Odeme permits Nakit, Kart, Havale {
    final double tutar;
    Odeme(double tutar) { this.tutar = tutar; }
}

final class Nakit extends Odeme {
    Nakit(double tutar) { super(tutar); }
}

final class Kart extends Odeme {
    final int taksit;
    Kart(double tutar, int taksit) { super(tutar); this.taksit = taksit; }
}

final class Havale extends Odeme {
    final String iban;
    Havale(double tutar, String iban) { super(tutar); this.iban = iban; }
}
```

```text
Nakit: 150.0 TL
Kart: 1200.0 TL, 3 taksit
Havale: 800.0 TL, TR00 0001
```

`sealed abstract class Odeme permits Nakit, Kart, Havale` satırı izin listesini verir. Oracle'ın belgesi izinli alt sınıflar için şu kuralları koyar: Taban sınıfı doğrudan genişletmeliler, aynı modülde (adsız modülde aynı pakette) olmalılar ve mühürlemeyi nasıl sürdüreceklerini söyleyen tam olarak bir belirteç taşımalılar: `final` (daha fazla türetilemez), `sealed` (yalnızca kendi izinli alt sınıflarınca türetilir) ya da `non-sealed` (herkese açılır). Alt sınıflar aynı dosyadaysa `permits` yazılmayabilir.

Kuralları bozunca alınan hatalar şunlar. Listede olmayan bir `Cek` sınıfı `Odeme`'den türemeye çalışırsa:

```text
error: class is not allowed to extend sealed class: Odeme (as it is not listed in its 'permits' clause)
```

`Havale`'nin önündeki `final` silinirse:

```text
error: sealed, non-sealed or final modifiers expected
```

Kapalı listenin asıl ödülü `aciklama` metodundadır. `switch` ifadesinde `default` dalı yok, ama derleyici bunu kabul etti: `Odeme`'nin bütün alt sınıflarını bildiği için üç dalın bütün olasılıkları kapsadığını kanıtlayabiliyor. Türe göre `switch` yazımı Java SE 21'de kalıcı hale geldi (JEP 441). `case Havale h` satırını silerseniz derleyici kapsamın eksik olduğunu yakalar:

```text
error: the switch expression does not cover all possible input values
```

Yarın listeye `Cek` eklendiğinde, ödemeleri işleyen her `switch` derleme hatasıyla size kendini gösterir. Açık bir hiyerarşide bu güvence yoktur; gözden kaçan bir dal ancak çalışma anında ortaya çıkar.

<OopSealedClassClosedListDiagram />

## C# 15: `closed` sınıflar

C#'ın `sealed`'ı, sınıfı tamamen kapattığı için bu işi göremez. C# 14'e kadar kapalı bir liste kurmanın dilde bir yolu yoktu. Aynı ödeme modelini C# 14'te soyut bir kayıtla kurup her alt türü `switch`'te ele alsanız bile derleyici uyarır:

```text
warning CS8509: The switch expression does not handle all possible values of its input type (it is not exhaustive). For example, the pattern '_' is not covered.
```

Derleyiciye göre başka bir derlemede yarın yeni bir `Odeme` türetilebilir; bu yüzden bir `_` (geri kalan her şey) dalı ister.

C# 15 (Kasım 2026, .NET 11 SDK) bu boşluğu `closed` sözcüğüyle doldurdu. Bu kurs .NET 10 ve sonrasını hedeflediği için aşağıdaki örnek .NET 11 SDK gerektirir:

```csharp
Odeme[] odemeler = [new Nakit(150), new Kart(1200, 3), new Havale(800, "TR00 0001")];
foreach (Odeme odeme in odemeler)
    Console.WriteLine(Aciklama(odeme));

static string Aciklama(Odeme odeme) => odeme switch
{
    Nakit n => $"Nakit: {n.Tutar} TL",
    Kart k => $"Kart: {k.Tutar} TL, {k.Taksit} taksit",
    Havale h => $"Havale: {h.Tutar} TL, {h.Iban}",
};

closed record Odeme(decimal Tutar);
sealed record Nakit(decimal Tutar) : Odeme(Tutar);
sealed record Kart(decimal Tutar, int Taksit) : Odeme(Tutar);
sealed record Havale(decimal Tutar, string Iban) : Odeme(Tutar);
```

```text
Nakit: 150 TL
Kart: 1200 TL, 3 taksit
Havale: 800 TL, TR00 0001
```

Bu kez uyarı yok. `Havale h` dalını silerseniz derleyici eksik dalın adını verir: `warning CS8509: ... For example, the pattern 'Havale' is not covered.` Java'dan farklı olarak bu bir hata değil uyarıdır; program derlenir ve bir `Havale` geldiğinde çalışma anında `SwitchExpressionException` fırlatır.

Microsoft'un belgesine göre `closed` kuralları şunlardır: `closed` bir sınıf örtük olarak soyuttur ve `sealed`, `static` ya da açıkça yazılmış `abstract` ile birlikte kullanılamaz. Doğrudan alt türleri yalnızca aynı derlemede bildirilebilir. Kural aşağıya doğru geçişli değildir: `closed` bir sınıfın alt sınıfı kendiliğinden kapalı olmaz; bu yüzden örnekteki alt kayıtlar `sealed` yazıldı. Java'yla en büyük fark sınırın yeridir: Java bir izin listesi ister, C# ise derlemenin kendisini sınır kabul eder.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| mühürlü sınıf | sealed class | C#'ta kendisinden başka sınıf türetilemeyen sınıf. |
| final sınıf | final class | Java'da kendisinden başka sınıf türetilemeyen sınıf; C#'ın `sealed`'ının karşılığı. |
| ezmek (geçersiz kılmak) | override | Taban sınıftaki sanal bir üyeyi türetilmiş sınıfta yeniden yazmak. |
| sanal | virtual | Türetilmiş sınıfların ezebileceği biçimde bildirilmiş üye. |
| kırılgan taban sınıf | fragile base class | Taban sınıftaki masum bir değişikliğin alt sınıfları bozması sorunu. |
| izin listesi | permits clause | Java'da `sealed` bir sınıftan hangi sınıfların türeyebileceğini sayan liste. |
| kapalı hiyerarşi | closed hierarchy | Alt türlerinin kümesi derleme anında sabit olan sınıf hiyerarşisi. |
| kapsamlı switch | exhaustive switch | Bütün olası değerleri ele aldığı derleyici tarafından kanıtlanabilen `switch`. |
| yansıma | reflection | Bir programın çalışırken kendi türlerini ve üyelerini incelemesi. |
| nitelik | attribute | C#'ta koda eklenen, köşeli parantezle yazılan üst veri. |

## Özet

::: tip Özet
- C#'ta `sealed` bir sınıftan türetilemez (CS0509). `sealed override`, tek bir üyenin daha aşağıda ezilmesini durdurur (CS0239) ve sınıfı türetilmeye açık bırakır.
- Mühür türetmenin olmayacağını söyler; derleyici bununla çelişen `abstract sealed`, yeni `virtual` üye ve ezmeyen bir üyede `sealed` gibi birleşimleri reddeder.
- Mühürlemenin iki görüşü vardır. Uygulama kodunda ve iç türlerde .NET çalışma zamanı ekibinin kuralları ve CA1852, türetilmeyen sınıfları mühürlemeyi önerir. Herkese açık kütüphanelerde *Framework Design Guidelines* iyi bir neden olmadan mühürlememeyi önerir.
- `sealed`'ı sonradan kaldırmak kimseyi bozmaz; sonradan eklemek türetilmiş sınıfları bozar.
- `string` mühürlüdür; değişmezliğine bir alt sınıf dokunamaz.
- Java'da karşılığı `final`'dır ve metotlar varsayılan olarak ezilebildiği için metotlarda da sık kullanılır. Kotlin'de sınıflar varsayılan olarak `final`'dır, C++11'de `final` belirteci vardır.
- Java 17'nin `sealed ... permits` yapısı başka bir şeydir: kapalı bir alt sınıf listesi. Java 21'in `switch`'i bu listeyi `default` olmadan kapsayabilir.
- C# 15'in `closed` sınıfları benzer bir kapalı hiyerarşiyi derleme sınırıyla kurar.
:::

## Kaynaklar

- [Microsoft Learn: sealed modifier (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/sealed)
- [Microsoft Learn: Sealing (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/sealing)
- [Microsoft Learn: CA1852: Seal internal types](https://learn.microsoft.com/en-us/dotnet/fundamentals/code-analysis/quality-rules/ca1852)
- [dotnet/runtime: C# Coding Style](https://github.com/dotnet/runtime/blob/main/docs/coding-guidelines/coding-style.md)
- [Microsoft Learn: What's new in C# 15](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-15)
- [Microsoft Learn: closed modifier (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/closed)
- [Oracle Java Tutorials: Writing Final Classes and Methods](https://docs.oracle.com/javase/tutorial/java/IandI/final.html)
- [Oracle: Sealed Classes and Interfaces (Java SE 17)](https://docs.oracle.com/en/java/javase/17/language/sealed-classes-and-interfaces.html)
- [Oracle: Pattern Matching for switch (Java SE 21)](https://docs.oracle.com/en/java/javase/21/language/pattern-matching-switch.html)
- [Oracle: Java Language Changes by Release (Java SE 21)](https://docs.oracle.com/en/java/javase/21/language/java-language-changes-release.html)
- [Kotlin Documentation: Inheritance](https://kotlinlang.org/docs/inheritance.html)
- [cppreference: final specifier (since C++11)](https://en.cppreference.com/w/cpp/language/final)
