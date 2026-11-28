---
title: Örnek metotları (Instance Methods)
description: Örnek metodunun gizli this parametresi ve açık örnek temsilcisi, null alıcıyla çağrıda NullReferenceException'ın ne zaman fırlatıldığı, ?. operatörü, metodu temsilciye bağlamak (Target ve Method), metot grubu ile lambda farkı, genişletme metotları ve null alıcı, örnek metodunun önceliği ve C# 14 genişletme blokları.
---

# Örnek metotları (Instance Methods)

Bir örnek metodu (**instance method**), bir nesne üzerinde çağrılan ve o nesnenin verisiyle çalışan metottur. [Metot](../02-core-concepts/method) konusunda örnek metodunun gizli bir `this` parametresi aldığını ve statik metotlardan bu yüzden ayrıldığını gördünüz. Bu sayfa çağrının kenarlarına bakar: Gizli parametre gerçekten nerede durur, nesne yerine `null` gelince ne olur, bir metodu değişkene koyduğunuzda nesneye ne olur ve örnek metodu gibi görünen ama aslında statik olan genişletme metotları nasıl çalışır?

::: info Bu konuda
- Alıcı ve gizli `this` parametresi: açık örnek temsilcisiyle görmek
- `null` alıcı: `NullReferenceException` ne zaman ve nerede fırlatılır?
- `?.` ile çağrı ve hiç hesaplanmayan argümanlar
- Metodu temsilciye bağlamak: `Target` ve `Method`
- Metot grubu ile lambda arasındaki fark
- Genişletme metotları (extension methods): örnek metodu gibi görünen statik metotlar
- C# 14 genişletme blokları (extension blocks)
- Hangisini ne zaman kullanmalı?
:::

## Alıcı ve gizli `this`

`mutfak.Artir(5)` çağrısında noktanın solundaki nesneye çağrının alıcısı (**receiver**) denir. Metodun içinde bu nesneye `this` ile ulaşılır. [Metot](../02-core-concepts/method#metot-hangi-nesne-icin-calıstıgını-nasıl-bilir) sayfasında bunu "gizli ilk parametre" diye anlattık. Bu benzetme yalnızca bir anlatım kolaylığı değildir; .NET'in kendisi de örnek metodunu böyle görür. Aşağıdaki program bunu yansıma (**reflection**), yani programın kendi türlerini çalışırken incelemesi yoluyla gösteriyor:

```csharp
using System.Reflection;

var mutfak = new Sayac("Mutfak");
var salon = new Sayac("Salon");

MethodInfo artir = typeof(Sayac).GetMethod(nameof(Sayac.Artir))!;
Console.WriteLine($"Statik mi? {artir.IsStatic}");
Console.WriteLine($"Parametreleri: {string.Join(", ", artir.GetParameters().Select(p => p.Name))}");

Action<Sayac, int> acikHali = artir.CreateDelegate<Action<Sayac, int>>();
acikHali(mutfak, 5);
acikHali(salon, 2);

Console.WriteLine(mutfak.Rapor());
Console.WriteLine(salon.Rapor());

class Sayac(string ad)
{
    private int _deger;

    public void Artir(int miktar) => _deger += miktar;

    public string Rapor() => $"{ad}: {_deger}";
}
```

```text
Statik mi? False
Parametreleri: miktar
Mutfak: 5
Salon: 2
```

Programı adım adım okuyalım:

- `typeof(Sayac).GetMethod(...)` metodun tarifini, bir `MethodInfo` nesnesi olarak verir. Bu tarife göre `Artir` statik değildir ve yalnızca bir parametresi vardır: `miktar`.
- `Action<Sayac, int>` ise "bir `Sayac` ve bir `int` alan, bir şey döndürmeyen fonksiyon" demektir. Tek parametreli bir metottan **iki** parametreli bir fonksiyon üretebildik.
- Fazladan gelen ilk parametre, gizli `this`'tir. `acikHali(mutfak, 5)` çağrısı, `mutfak.Artir(5)` ile aynı işi yaptı; nesneyi bu kez noktanın solunda değil, ilk argüman olarak verdik.

Microsoft'un `Delegate.CreateDelegate` belgesi bu biçime açık örnek temsilcisi (**open instance delegate**) der ve ilk argümanın metodun "gizli örnek parametresine", yani C#'taki `this`'e geçirildiğini söyler. Günlük kodda bu temsilciyi pek yazmazsınız, ama örnek metodunun ne olduğunu açıkça gösterir: Alıcısı ayrı bir yere yazılan, ilk parametresi gizlenmiş bir fonksiyon.

::: tip Akılda tutun
Bir örnek metodu, ilk parametresi gizli olan bir fonksiyondur. `nesne.Metot(x)` yazdığınızda nesne o gizli parametreye, `x` ise görünen parametreye gider.
:::

## `null` alıcı: nesnesi olmayan çağrı

Gizli parametreye bir nesne yerine `null` gelirse ne olur? [Referans](../02-core-concepts/reference#null-hicbir-nesneyi-gostermeyen-referans) sayfasında `null` bir referansın özelliğine erişince programın durduğunu gördünüz. Metot çağrısında da aynısı olur, hem de metot alıcıya hiç dokunmasa bile:

```csharp
Sayac? sayac = null;
sayac.Selamla();

class Sayac
{
    public void Selamla() => Console.WriteLine("Merhaba!");
}
```

```text
warning CS8602: Dereference of a possibly null reference.
Unhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.
   at Program.<Main>$(String[] args) in ...:line 2
```

`Selamla` hiçbir alan kullanmıyor; ekrana sabit bir metin yazıyor. Yine de çalışmadı. Yığın izinde (**stack trace**), yani hatanın hangi metot çağrıları içinden geldiğini gösteren satırlarda, `Sayac.Selamla` hiç görünmüyor; hata `Main`'deki çağrı satırında fırlatıldı. Metoda girilmedi bile.

Bunun nedeni C# dil belirtiminde yazılıdır. Bir örnek metodu çağrısında sıra şöyledir: Önce alıcı hesaplanır, sonra argüman listesi hesaplanır, sonra alıcının `null` olup olmadığına bakılır. `null` ise `NullReferenceException` fırlatılır ve metot çalıştırılmaz. Microsoft'un statik üyeler sayfası da aynı şeyi derleyicinin ürettiği koddan söyler: Örnek metodu çağrısı, `null` denetimi de yapan `callvirt` komutuna derlenir.

Sıradaki ayrıntı, "önce argümanlar, sonra `null` denetimi" sırasının sonucudur. Aşağıdaki programda argüman, ekrana bir satır yazan bir fonksiyondan geliyor. Aynı çağrıyı bir kez `?.` ile, bir kez de nokta ile yapalım:

```csharp
Sayac? sayac = null;

sayac?.Artir(Hesapla());
Console.WriteLine("?. ile çağrı atlandı");

int? deger = sayac?.Deger();
Console.WriteLine(deger is null ? "deger: null" : $"deger: {deger}");

sayac!.Artir(Hesapla());

static int Hesapla()
{
    Console.WriteLine("Hesapla() çalıştı");
    return 5;
}

class Sayac
{
    private int _deger;

    public void Artir(int miktar) => _deger += miktar;
    public int Deger() => _deger;
}
```

```text
?. ile çağrı atlandı
deger: null
Hesapla() çalıştı
Unhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.
   at Program.<Main>$(String[] args) in ...:line 9
```

Üç çağrının sonucu farklı:

- `sayac?.Artir(Hesapla())` satırında `?.`, yani null koşullu operatör (**null-conditional operator**), önce `sayac`'a baktı. `null` olduğunu görünce çağrının geri kalanını tümüyle atladı. Ekranda "Hesapla() çalıştı" yazısı yok: Argüman da hesaplanmadı. Microsoft'un belgesi bunu kısa devre (**short-circuiting**) diye adlandırır.
- `sayac?.Deger()` bir `int` döndüren metodu çağırıyor. Alıcı `null` olabileceği için ifadenin türü `int?` oldu ve değeri `null` geldi.
- `sayac!.Artir(Hesapla())` satırındaki `!`, derleyicinin `null` uyarısını susturur; çalışma anında hiçbir şeyi değiştirmez. Bu kez "Hesapla() çalıştı" yazısı göründü, **sonra** program durdu. Argüman, `null` denetiminden önce hesaplandı.

<OopInstanceMethodsCallStepsDiagram />

::: warning Argümanın yan etkisi `?.` ile kaybolur
`sayac?.Artir(SiradakiNumara())` gibi bir satırda `SiradakiNumara()` bir sayacı ilerletiyor, bir dosyaya yazıyor ya da bir siparişi kaydediyorsa, alıcı `null` olduğunda bu iş hiç yapılmaz. Nokta ile yazılmış aynı satır ise işi yapar ve ardından hata fırlatır. İki davranış da sürpriz olabilir. Yan etkisi olan bir işi argümanın içine gömmeyin; önce ayrı bir satırda yapın, sonucu bir değişkene koyun, sonra metodu çağırın.
:::

::: warning Her çağrıya `?.` eklemek hatayı gizler
`?.` "burada nesne olmayabilir ve bu normaldir" demektir. Nesnenin mutlaka olması gereken bir yerde `?.` kullanırsanız, programın bir hatası yüzünden gelen `null` sessizce yutulur ve işlem yapılmadan devam edilir. Hata, çok daha uzakta ve anlaşılması güç bir belirtiyle ortaya çıkar. `null` olamayacak referansları `?` olmadan bildirin, `null` olabilecekleri `?` ile bildirin ve `?.`'yı yalnızca ikinci gruptakiler için kullanın.
:::

::: tip Akılda tutun
Örnek metodu çağrısında sıra şudur: alıcı, argümanlar, `null` denetimi, metot. `?.` ise önce alıcıya bakar; alıcı `null` ise argümanlar da hesaplanmaz.
:::

## Metodu temsilciye bağlamak

C#'ta bir metodu çağırmadan, bir değer gibi bir değişkene koyabilirsiniz. Metodu taşıyan bu değere temsilci (**delegate**) denir. [Fonksiyonel programlama](../01-introduction/functional-programming) sayfasında `Func` ve `Action` türlerini lambda ifadeleriyle kullandınız. Bir temsilciye lambda yerine doğrudan bir metodun adını, parantezsiz olarak da verebilirsiniz: `Action bagli = sayac.Artir;`. Parantezsiz yazılan bu metot adına metot grubu (**method group**) denir.

Bir örnek metodu temsilciye konunca bir soru doğar: Temsilci yalnızca metodu mu hatırlar, yoksa nesneyi de mi? Aşağıdaki programda aynı işi bir metot grubu ve bir lambda ile yapıyoruz, sonra `sayac` değişkenine başka bir nesne veriyoruz:

```csharp
var sayac = new Sayac("Mutfak");

Action bagli = sayac.Artir;
Action lambda = () => sayac.Artir();

Console.WriteLine($"bagli.Target: {bagli.Target}");
Console.WriteLine($"bagli.Method: {bagli.Method.Name}");

sayac = new Sayac("Salon");

bagli();
lambda();

Console.WriteLine($"bagli.Target: {bagli.Target}");
Console.WriteLine($"sayac:        {sayac}");
Console.WriteLine($"lambda.Target türü: {lambda.Target?.GetType().Name}");

Action statik = Sayac.Sifirla;
Console.WriteLine($"Statik metotta Target null mu? {statik.Target is null}");

class Sayac(string ad)
{
    private int _deger;

    public void Artir() => _deger++;
    public static void Sifirla() { }

    public override string ToString() => $"{ad} ({_deger})";
}
```

```text
bagli.Target: Mutfak (0)
bagli.Method: Artir
bagli.Target: Mutfak (1)
sayac:        Salon (1)
lambda.Target türü: <>c__DisplayClass0_0
Statik metotta Target null mu? True
```

Bir temsilci nesnesi iki şey taşır. `Method` hangi metodun çalışacağını, `Target` ise metodun hangi nesne üzerinde çalışacağını söyler. Microsoft'un belgesine göre `Target`, temsilci bir örnek metodunu temsil ediyorsa o metodun çağrılacağı nesnedir; statik bir metodu temsil ediyorsa `null`'dur. Son satır bunu doğruladı.

İki temsilcinin farkı programın ortasında ortaya çıkıyor:

- **Metot grubu nesneyi yakalar.** `Action bagli = sayac.Artir;` satırı çalıştığı anda `sayac` değişkeni Mutfak'ı gösteriyordu; temsilcinin `Target`'ı Mutfak oldu. Değişkene sonradan Salon'u vermek temsilciyi etkilemedi: `bagli()` Mutfak'ı artırdı.
- **Lambda değişkeni yakalar.** `() => sayac.Artir()` lambda'sı nesneyi değil, `sayac` değişkeninin kendisini hatırlar. Derleyici bunun için değişkeni gizli bir kapanış (**closure**) nesnesine taşır; lambda'nın `Target`'ı bu nesnedir ve adı `<>c__DisplayClass0_0` gibi derleyicinin ürettiği bir addır. Değişken Salon'u gösterdiği için `lambda()` Salon'u artırdı.

<OopInstanceMethodsDelegateTargetDiagram />

### JavaScript ile karşılaştırma

JavaScript'te bir metodu nesneden koparıp bir değişkene koyduğunuzda nesne geride kalır:

```javascript
class Sayac {
  deger = 0;
  artir() { this.deger++; return this.deger; }
}

const sayac = new Sayac();
const bagli = sayac.artir.bind(sayac);
console.log(bagli()); // → 1

const kopuk = sayac.artir;
console.log(kopuk()); // ✗ TypeError: Cannot read properties of undefined (reading 'deger')
```

JavaScript'te `kopuk`, yalnızca fonksiyonu taşır; çağrıldığında `this` tanımsızdır. Nesneyi bağlamak için `bind` gerekir. C#'taki metot grubu ise her zaman `bind` edilmiş gibidir: `Action bagli = sayac.Artir;` nesneyi de temsilciye koyar. C#'ta "nesnesini kaybetmiş metot" diye bir şey yoktur.

Bu kuralın bir sonucu daha var: Bağlanacak nesne yoksa temsilci hiç oluşturulamaz. `Sayac? sayac = null;` iken `Action a = sayac!.Artir;` satırı, temsilci çağrılmadan, daha oluşturulurken durur:

```text
Unhandled exception. System.ArgumentException: Delegate to an instance method cannot have null 'this'.
```

::: warning Temsilci nesneyi canlı tutar
`Target` özelliği bir referanstır. Bir temsilci yaşadıkça, bağlı olduğu nesne de çöp toplayıcı için erişilebilir kalır. En sık görülen biçimi olaylardır: `Tema.Degisti += TemaDegisti;` satırı, aboneliğin sahibine `Target`'ı pencere olan bir temsilci verir. Abonelik bırakılmazsa pencere hiç temizlenmez. Bu sızıntının tamamı [Nesne yaşam döngüsü](../02-core-concepts/object-lifecycle#yonetilen-kodda-bellek-sızıntısı) sayfasında çalışan bir örnekle gösterildi.
:::

::: tip Akılda tutun
`sayac.Artir` yazıp bir temsilciye verdiğinizde temsilci hem metodu hem o anki nesneyi taşır. Değişkeni hatırlamasını istiyorsanız lambda kullanın; nesneyi sabitlemek istiyorsanız metot grubu kullanın.
:::

## Genişletme metotları: örnek metodu kılığında statik metotlar

[Prototip tabanlı programlama](../01-introduction/prototype-based-programming#calısma-anında-degisen-nesneler) sayfasında genişletme metodunu (**extension method**) tanıdınız: Bir statik sınıfta, ilk parametresinin önünde `this` yazan bir statik metot. Derleyici `kitap.Kunye()` yazımını `KitapUzantilari.Kunye(kitap)` çağrısına çevirir. Microsoft'un tanımı da budur: Genişletme metotları statik metotlardır, ama genişletilen türün örnek metotlarıymış gibi çağrılırlar.

Yazım aynı olsa da çağrı farklıdır. Yukarıda örnek metodunun `null` alıcıda metoda girmeden durduğunu gördünüz. Genişletme metodunda alıcı sıradan bir argümandır:

```csharp
string? ad = null;

Console.WriteLine(ad.BosMu());
Console.WriteLine(MetinUzantilari.BosMu(ad));
Console.WriteLine("Ayşe".BosMu());

List<int>? notlar = null;
var gecenler = notlar.Where(n => n >= 50);

static class MetinUzantilari
{
    public static bool BosMu(this string? metin) => string.IsNullOrWhiteSpace(metin);
}
```

```text
warning CS8604: Possible null reference argument for parameter 'source' in 'IEnumerable<int> Enumerable.Where<int>(IEnumerable<int> source, Func<int, bool> predicate)'.
True
True
False
Unhandled exception. System.ArgumentNullException: Value cannot be null. (Parameter 'source')
   at System.Linq.ThrowHelper.ThrowArgumentNullException(ExceptionArgument argument)
   at System.Linq.Enumerable.Where[TSource](IEnumerable`1 source, Func`2 predicate)
   at Program.<Main>$(String[] args) in ...:line 8
```

Çıktıda üç ipucu var:

- `ad.BosMu()` `null` bir alıcıyla **çalıştı** ve `True` döndü. İkinci satır, derleyicinin aslında ne çağırdığını açıkça yazıyor; ikisi aynı sonucu verdi. `null` denetimi yapan bir `callvirt` yok, çünkü ortada bir örnek metodu yok.
- `notlar.Where(...)` LINQ'in genişletme metodudur. Derleyicinin uyarısı CS8602 ("null bir referansa erişim") değil, **CS8604**: "`source` parametresine `null` olabilecek bir argüman veriliyor". Derleyici için noktanın solundaki `notlar`, `source` adlı bir argümandır.
- `Where` çalıştı ve `null` geleni kendisi yakaladı: `NullReferenceException` değil, `ArgumentNullException` fırlattı. Bu kez yığın izinde `Enumerable.Where` satırı var. Metoda girildi; kuralı metot kendisi uyguladı.

Genişletme metotları için iki kural daha bilmeniz gerekir. Birincisi, Microsoft'un belgesine göre genişletme metodu, türün kendi üyeleriyle yarışamaz: Aynı ad ve imzaya sahip bir örnek metodu varsa derleyici her zaman onu seçer.

```csharp
var kitap = new Kitap("Nutuk");

Console.WriteLine(kitap.Ozet());
Console.WriteLine(KitapUzantilari.Ozet(kitap));

class Kitap(string ad)
{
    public string Ad { get; } = ad;
    public string Ozet() => $"örnek metodu: {Ad}";
}

static class KitapUzantilari
{
    public static string Ozet(this Kitap kitap) => $"genişletme metodu: {kitap.Ad}";
}
```

```text
örnek metodu: Nutuk
genişletme metodu: Nutuk
```

`kitap.Ozet()` yazımı genişletme metoduna hiç ulaşmadı. Derleyici önce `Kitap`'ın kendi üyelerine bakar, uygun bir üye bulursa orada durur. Genişletme metoduna yalnızca açıkça, sınıf adıyla ulaşılabildi.

İkincisi, genişletme metodu sınıfın içinde değil, başka bir statik sınıfta yazıldığı için sınıfın `private` üyelerini göremez:

```csharp
var hesap = new Hesap();
Console.WriteLine(hesap.Gizli());

class Hesap
{
    private decimal _bakiye = 100;
}

static class HesapUzantilari
{
    public static decimal Gizli(this Hesap hesap) => hesap._bakiye;
}
```

```text
error CS0122: 'Hesap._bakiye' is inaccessible due to its protection level
warning CS0414: The field 'Hesap._bakiye' is assigned but its value is never used
```

Microsoft'un belgesi bunu "genişletme üyeleri kapsüllemeyi bozmaz" diye özetler. Genişletme metodu, sınıfın dışındaki herhangi bir kodun yapabildiğinden fazlasını yapamaz; yalnızca yazımı bir örnek metoduna benzer.

::: warning Genişletme metodunda `null`'ı siz ele alın
Bir genişletme metodu yazdığınızda, alıcının `null` gelebileceğini unutmayın. `BosMu` gibi `null`'ı anlamlı bir cevaba çeviren bir metot yazmıyorsanız, metodun ilk satırında `ArgumentNullException.ThrowIfNull(kitap);` yazın. LINQ metotları da böyle davranır: `null` bir kaynakla çağrıldıklarında hangi parametrenin `null` geldiğini söyleyen bir `ArgumentNullException` fırlatırlar. Bu hata, metodun derinlerinde bir yerde çıkan bir `NullReferenceException`'dan çok daha kolay okunur.
:::

## C# 14 genişletme blokları

C# 3.0'dan (2007) beri genişletme metotları yalnızca metot olabiliyordu. C# 14 (2025), `extension` bloklarını ekledi. Bir statik sınıfın içinde `extension(Tur alici)` yazıp süslü parantezler içine üyeler koyarsınız. Microsoft'un belgesine göre bloklarda metotlar, özellikler ve operatörler bildirilebilir; üyeler örnek üyesi gibi de, statik üye gibi de görünebilir.

```csharp
var kitap = new Kitap("Sefiller", 1463);

Console.WriteLine(kitap.Kunye());
Console.WriteLine(kitap.UzunMu);
Console.WriteLine(Kitap.Ornek().Kunye());

Kitap? kayip = null;
Console.WriteLine(kayip.Kunye());
Console.WriteLine(kayip.UzunMu);

class Kitap(string ad, int sayfa)
{
    public string Ad { get; } = ad;
    public int Sayfa { get; } = sayfa;
}

static class KitapUzantilari
{
    extension(Kitap? kitap)
    {
        public string Kunye() => kitap is null ? "(kitap yok)" : $"{kitap.Ad}, {kitap.Sayfa} sayfa";

        public bool UzunMu => kitap is { Sayfa: > 500 };
    }

    extension(Kitap)
    {
        public static Kitap Ornek() => new("Nutuk", 600);
    }
}
```

```text
Sefiller, 1463 sayfa
True
Nutuk, 600 sayfa
(kitap yok)
False
```

Bu programda üç yeni şey var:

- `extension(Kitap? kitap)` bloğu, alıcıya bir ad verir: `kitap`. Bloğun içindeki her üye bu adı kullanabilir. Alıcının türü `Kitap?` olduğu için üyeler `null` bir kitapla da çağrılabilir; `kayip.Kunye()` bu yüzden hata vermedi.
- `UzunMu` bir **genişletme özelliğidir**. C# 14'ten önce bunu yazmanın yolu yoktu; `UzunMu()` diye bir metot yazmak zorundaydınız.
- `extension(Kitap)` bloğunda alıcının adı yok, çünkü içindeki üye statiktir. `Kitap.Ornek()`, `Kitap` sınıfının kendi statik metoduymuş gibi çağrıldı.

Peki derleyici bunları nasıl üretiyor? Statik sınıfın içine yansımayla bakalım:

```csharp
using System.Reflection;

var bayraklar = BindingFlags.Public | BindingFlags.Static | BindingFlags.DeclaredOnly;
foreach (MethodInfo m in typeof(KitapUzantilari).GetMethods(bayraklar))
{
    var parametreler = m.GetParameters().Select(p => $"{p.ParameterType.Name} {p.Name}");
    Console.WriteLine($"static {m.ReturnType.Name} {m.Name}({string.Join(", ", parametreler)})");
}

// Kitap ve KitapUzantilari önceki programdakiyle aynı
```

```text
static String Kunye(Kitap kitap)
static Boolean get_UzunMu(Kitap kitap)
static Kitap Ornek()
```

Üç üyenin üçü de sıradan statik metotlara dönüştü. Örnek üyesi gibi görünen `Kunye` ve `UzunMu`, alıcıyı ilk parametre olarak alır. Özellik, [Özellik](../02-core-concepts/property) sayfasında gördüğünüz gibi `get_UzunMu` adlı bir metot oldu. Microsoft'un belgesi iki yazımın (`this` parametreli eski yazım ve `extension` blokları) aynı ara dil kodunu ürettiğini, çağıranın aradaki farkı göremeyeceğini söyler. Yazım değişti; mekanizma aynı kaldı.

::: info Genişletme dizinleyicileri
Microsoft'un belgesine göre C# 15 (Kasım 2026), `extension` bloklarına dizinleyicileri (**indexer**) de ekledi. Bu kursun örnekleri .NET 10 ve C# 14 ile de çalışacak biçimde yazıldığı için bu özellik burada kullanılmıyor.
:::

::: tip Akılda tutun
Genişletme üyesi, hangi yazımla tanımlanırsa tanımlansın, alıcıyı ilk parametre olarak alan bir statik metottur. Alıcıya `null` gelebilir, sınıfın `private` üyelerine erişemez ve aynı imzalı bir örnek üyesi her zaman ondan önce seçilir.
:::

## Hangisini ne zaman?

Bir davranışı bir türe eklemek istediğinizde üç seçeneğiniz var:

| Seçenek | Ne zaman? | Nesnenin `private` verisine erişir mi? |
| --- | --- | --- |
| Örnek metodu | Davranış nesnenin kendi durumuyla çalışıyor ve sınıfın kodu sizin elinizde | Evet |
| Genişletme metodu ya da üyesi | Türün kaynak kodu sizde değil (`string`, `IEnumerable<T>`, başka bir kütüphanenin türü) ya da davranış yalnızca bir katmanda gerekiyor | Hayır |
| Statik metot | Davranış belirli bir nesneye ait değil; ya hiç nesne gerekmiyor ya da birden çok nesneyi eşit şekilde kullanıyor | Aynı sınıftaysa, parametre olarak verilen nesnelerinkine |

Microsoft'un genel önerisi de bu sıraya uyar: Mümkünse davranışı türün kendi koduna ekleyin; genişletme üyelerini, kaynak kod sizin denetiminizde olmadığında ya da eklenen davranış dar bir alanda kullanıldığında tercih edin. Statik metotlar [Statik metotlar](./static-methods) sayfasında, "sınıf metodu" kavramının dillere göre anlamı ise [Sınıf metotları](./class-methods) sayfasında anlatılıyor.

Bu sayfada anlatılmayan önemli bir örnek metodu türü daha var: Türetilmiş sınıflarda yeniden yazılabilen sanal (`virtual`) metotlar. Bir `virtual` metot çağrısında hangi kodun çalışacağı, alıcının çalışma anındaki türüne göre seçilir. Bu konu Metot Kavramları ve Çok Biçimlilik bölümlerinde ayrıntılı ele alınacak.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| örnek metodu | instance method | Bir nesne üzerinde çağrılan ve o nesneye `this` ile erişen metot. |
| alıcı | receiver | Çağrıda noktanın solundaki, metodun üzerinde çalışacağı nesne. |
| yansıma | reflection | Programın kendi türlerini ve üyelerini çalışma anında incelemesi. |
| temsilci | delegate | Bir metodu, gerekiyorsa üzerinde çalışacağı nesneyle birlikte taşıyan değer. |
| açık örnek temsilcisi | open instance delegate | Alıcıyı ilk parametre olarak alan, nesneye bağlanmamış temsilci. |
| metot grubu | method group | Parantezsiz yazılan metot adı: `sayac.Artir`. |
| kapanış | closure | Lambda'nın yakaladığı değişkenleri taşıyan, derleyicinin ürettiği nesne. |
| null koşullu operatör | null-conditional operator | Alıcı `null` ise çağrının geri kalanını atlayan `?.` operatörü. |
| kısa devre | short-circuiting | Bir ifadenin geri kalanının hiç hesaplanmadan atlanması. |
| yığın izi | stack trace | Bir hatanın hangi çağrılar içinden geldiğini gösteren satırlar. |
| genişletme metodu | extension method | Bir türün örnek metodu gibi çağrılan statik metot. |
| genişletme üyesi | extension member | C# 14'te `extension` bloklarıyla tanımlanan metot, özellik ya da operatör. |

## Özet

::: tip Özet
- Örnek metodu, alıcıyı gizli ilk parametre (`this`) olarak alan bir fonksiyondur; açık örnek temsilcisi bu parametreyi görünür kılar.
- Örnek metodu çağrısında sıra alıcı, argümanlar, `null` denetimi ve metottur. Alıcı `null` ise metot hiç çalışmadan `NullReferenceException` fırlatılır.
- `?.` alıcıyı en başta denetler; alıcı `null` ise argümanlar da hesaplanmaz ve değer döndüren çağrının türü `int?` gibi boş olabilen bir tür olur.
- Bir örnek metodunu temsilciye verdiğinizde temsilci metodu (`Method`) ve o anki nesneyi (`Target`) taşır; lambda ise değişkeni bir kapanış nesnesinde yakalar.
- Temsilci, bağlı olduğu nesneyi canlı tutar; bırakılmayan olay abonelikleri bu yüzden bellek sızıntısına yol açar.
- Genişletme metotları ve C# 14 genişletme üyeleri, alıcıyı ilk parametre olarak alan statik metotlardır: `null` alıcıyla çalışabilir, `private` üyelere erişemez ve aynı imzalı örnek üyesine yenilir.
- Davranışı mümkünse türün kendisine örnek metodu olarak ekleyin; genişletme üyelerini kaynak kodu sizde olmayan türler için kullanın.
:::

## Kaynaklar

- [Microsoft Learn: Extension members (C# Programming Guide)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/extension-methods)
- [Microsoft Learn: Extension member declarations (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/extension)
- [Microsoft Learn: Member access and null-conditional operators](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/member-access-operators)
- [Microsoft Learn: C# language specification, Expressions (function member invocation)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/expressions)
- [Microsoft Learn: Delegate.Target Property](https://learn.microsoft.com/en-us/dotnet/api/system.delegate.target)
- [Microsoft Learn: Delegate.CreateDelegate Method](https://learn.microsoft.com/en-us/dotnet/api/system.delegate.createdelegate)
- [Microsoft Learn: Static Classes and Static Class Members](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/static-classes-and-static-class-members)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
