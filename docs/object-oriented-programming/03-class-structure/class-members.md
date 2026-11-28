---
title: Sınıf üyeleri (Class Members)
description: C#'ta bir sınıfın içinde bulunabilecek bütün üye türleri; veri ve davranış, örnek ve statik eksenleri, üyelerin derleyicideki karşılıkları, dizinleyiciler, operatörler ve olaylar, üye adlarının kuralları, statik üyeye örnek üzerinden erişim ve üyelerin sırası.
---

# Sınıf üyeleri (Class Members)

Bir sınıfın gövdesinde yazılan her bildirim, o sınıfın bir üyesidir (**member**). [Sınıf](../02-core-concepts/class#bir-sınıf-tanımının-parcaları) sayfasında başlıca üyeleri bir tabloda gördünüz; alanları, özellikleri, metotları ve yapıcıları kendi sayfalarında öğrendiniz. Bu sayfa listeyi tamamlar: C#'ın bir sınıfta izin verdiği bütün üye türlerini bir arada gösterir, onları iki eksende sınıflandırır ve henüz kendi sayfası olmayan üç üyeyi, dizinleyicileri, operatörleri ve olayları çalışan örneklerle tanıtır.

::: info Bu konuda
- C#'ta bir sınıfın içinde bulunabilecek bütün üye türleri
- Derleyicinin gözünde üyeler: alanlar, metotlar ve iç içe türler
- İki eksen: veri ve davranış, örnek ve statik
- Dizinleyiciler (indexers)
- Operatörler (operator overloading)
- Olaylar (events)
- Üye adlarının kuralları ve statik üyeye örnek üzerinden erişim
- Üyelerin sırası
:::

## C#'ta üye türleri

C# dil belirtimi bir sınıfın içinde bulunabilecek üyeleri tek tek sayar. Aşağıdaki tabloda her birinin bir satırlık örneği var; örneklerin hepsi biraz sonra çalıştıracağımız `Sicaklik` sınıfından alındı:

| Üye | Bir satırlık örnek | Ne işe yarar? | Ayrıntı |
| --- | --- | --- | --- |
| Sabit (constant) | `public const double MutlakSifir = -273.15;` | Derleme anında bilinen, hiç değişmeyen değer | [Alan](../02-core-concepts/field#const-ve-static-readonly) |
| Alan (field) | `private double _derece;` | Verinin kendisini tutar | [Alan](../02-core-concepts/field), [Sınıf alanları](./class-fields) |
| Özellik (property) | `public double Derece => _derece;` | Veriye denetimli erişim | [Özellik](../02-core-concepts/property), [Sınıf özellikleri](./class-properties) |
| Metot (method) | `public void Artir(double fark) { ... }` | Davranış | [Metot](../02-core-concepts/method) |
| Olay (event) | `public event EventHandler? Degisti;` | "Şu oldu" haberini abonelere iletir | Bu sayfa |
| Dizinleyici (indexer) | `public double this[string birim] => ...;` | Nesneye `[...]` ile erişim | Bu sayfa |
| Operatör (operator) | `public static Sicaklik operator +(Sicaklik s, double fark) => ...;` | `+`, `==` gibi operatörlere anlam verir | Bu sayfa |
| Yapıcı (constructor) | `public Sicaklik(double derece) { ... }` | Yeni nesneyi hazırlar | [Yapıcı metot](../02-core-concepts/constructor) |
| Statik yapıcı (static constructor) | `static Sicaklik() { }` | Sınıfın kendisini bir kez hazırlar | [Yapıcı metot](../02-core-concepts/constructor#statik-yapıcılar) |
| Sonlandırıcı (finalizer) | `~Sicaklik() { }` | Nesne bellekten kaldırılmadan önce çalışabilir | [Yıkıcı metot](../02-core-concepts/destructor#sonlandırıcılar) |
| İç içe tür (nested type) | `public class Olcer { }` | Sınıfa ait yardımcı bir tür | [İç içe sınıf ve iç sınıf](./nested-class) |
| Genişletme bloğu (extension block) | `extension(string metin) { ... }` | C# 14: başka bir türe üye ekliyormuş gibi görünür | [Örnek metotları](./instance-methods#c-14-genisletme-blokları) |

Son satır özel bir durumdur. C# 14 (2025) ile gelen genişletme blokları belirtimin üye listesinde yer alır, ama sıradan bir sınıfa yazılamaz:

```text
error CS9283: Extensions must be declared in a top-level, non-generic, static class
```

Bu yüzden bu sayfanın geri kalanı ilk on bir üye türünü ele alır.

## Derleyicinin gözünde üyeler

On bir üye türü, kaynak kodda on bir farklı yazım demektir. Peki derleyici bunları derlemeye nasıl yazar? Aşağıdaki program, her üye türünden birini içeren `Sicaklik` sınıfını yazıyor ve sonra yansıma (**reflection**) ile, yani programın kendi tür bilgisini çalışma anında okuyarak, sınıfta gerçekte hangi üyelerin bulunduğunu listeliyor:

```csharp
using System.Reflection;

var bayraklar = BindingFlags.Public | BindingFlags.NonPublic | BindingFlags.Instance
              | BindingFlags.Static | BindingFlags.DeclaredOnly;

foreach (MemberInfo uye in typeof(Sicaklik).GetMembers(bayraklar))
    Console.WriteLine($"{uye.MemberType,-12} {uye.Name}");

class Sicaklik
{
    public const double MutlakSifir = -273.15;                // sabit
    public static int OlcumSayisi;                            // statik alan
    private double _derece;                                   // alan

    static Sicaklik() { }                                     // statik yapıcı

    public Sicaklik(double derece)                            // yapıcı
    {
        _derece = derece;
        OlcumSayisi++;
    }

    ~Sicaklik() { }                                           // sonlandırıcı

    public double Derece => _derece;                          // özellik

    public double this[string birim] =>                       // dizinleyici
        birim == "F" ? _derece * 9 / 5 + 32 : _derece;

    public event EventHandler? Degisti;                       // olay

    public void Artir(double fark)                            // metot
    {
        _derece += fark;
        Degisti?.Invoke(this, EventArgs.Empty);
    }

    public static Sicaklik operator +(Sicaklik s, double fark) // operatör
        => new(s._derece + fark);

    public class Olcer { }                                    // iç içe tür
}
```

```text
Method       Finalize
Method       get_Derece
Method       get_Item
Method       add_Degisti
Method       remove_Degisti
Method       Artir
Method       op_Addition
Constructor  .cctor
Constructor  .ctor
Property     Derece
Property     Item
Event        Degisti
Field        _derece
Field        Degisti
Field        OlcumSayisi
Field        MutlakSifir
NestedType   Olcer
```

Kaynak kodda yalnızca bir tane "metot" yazdık (`Artir`), ama listede yedi metot var. Derleyici beş üye türünü metotlara çevirdi:

- **Özellik** `Derece`, `get_Derece` adlı bir metoda dönüştü. [Özellik](../02-core-concepts/property#ozelligin-ici-iki-gizli-metot) sayfasında gördüğünüz iki gizli metottan biri budur.
- **Dizinleyici** `this[string birim]`, `Item` adlı bir özelliğe ve onun `get_Item` metoduna dönüştü.
- **Olay** `Degisti`, `add_Degisti` ve `remove_Degisti` metotlarına ve aynı adlı gizli bir alana dönüştü. `+=` ve `-=` bu iki metodu çağırır.
- **Operatör** `+`, `op_Addition` adlı statik bir metot oldu.
- **Sonlandırıcı** `~Sicaklik`, `Finalize` adlı bir metot oldu.

Yapıcılar `.ctor`, statik yapıcı `.cctor` adını aldı. Sabit `MutlakSifir` ise bir alan olarak listelendi; değeri derleme anında bilindiği için derlemenin tür bilgisine yazılmıştır.

<OopClassMembersLoweringDiagram />

::: tip Akılda tutun
C#'taki üye türlerinin çoğu, aslında metotların okunaklı bir yazımıdır. Çalışma anında kodu metotlar ve yapıcılar, veriyi alanlar taşır; özellikler, dizinleyiciler ve olaylar bu metotları bir ad altında gruplayan tür bilgisidir.
:::

## İki eksen: veri ve davranış, örnek ve statik

Bu kadar üye türünü akılda tutmanın kolay bir yolu, her üyeye iki soru sormaktır.

**Birinci soru: veri mi, davranış mı?** Alanlar ve sabitler veri tutar; metotlar, yapıcılar ve operatörler iş yapar. Özellikler ve dizinleyiciler arada durur: Kullanan kod için veri gibi okunur, içeride yukarıda gördüğünüz gibi metottur. Olaylar bir davranışın parçasıdır: Nesne bir şey yaptığında başkalarına haber verir.

**İkinci soru: örnek üyesi mi, statik üye mi?** [Sınıf tabanlı programlama](../01-introduction/class-based-programming#ornek-uyeleri-ve-statik-uyeler) sayfasında gördüğünüz gibi örnek üyeleri her nesnede ayrı ayrı bulunur, statik üyeler sınıfın kendisine aittir ve tek kopyadır. Her üye türü her iki tarafta da bulunamaz:

| Üye | Veri mi, davranış mı? | Örnek üyesi olabilir mi? | Statik olabilir mi? |
| --- | --- | --- | --- |
| Sabit | Veri | Hayır | Her zaman statiktir; `static` yazılamaz |
| Alan | Veri | Evet | Evet |
| Özellik | Dışarıdan veri, içeride metot | Evet | Evet |
| Dizinleyici | Dışarıdan veri, içeride metot | Evet | Hayır |
| Metot | Davranış | Evet | Evet |
| Olay | Davranış (haber verme) | Evet | Evet |
| Operatör | Davranış | Yalnızca bileşik atama ve `++`/`--` (C# 14) | Evet; çoğu operatör statik olmak zorunda |
| Yapıcı | Davranış | Evet | Statik yapıcı olarak |
| Sonlandırıcı | Davranış | Evet | Hayır |
| İç içe tür | Eksenlerin dışında | | |

Tablonun "hayır" hücrelerini derleyici uygular. Bir sabite `static` yazmayı, sonlandırıcıyı ve dizinleyiciyi statik yapmayı denedik:

```text
error CS0504: The constant 'Sinir' cannot be marked static
error CS0106: The modifier 'static' is not valid for this item
```

İkinci mesajı hem `static ~Kaynak()` hem de `public static string this[int i]` için aldık. Sabitin statik yazılamamasının nedeni, zaten statik olmasıdır: Değeri her nesnede aynı olan bir şeyin her nesnede ayrı bir kopyası olmaz. Sonlandırıcı ise tek bir nesnenin bellekten kaldırılmasına bağlıdır; bu yüzden yalnızca bir örnek üyesi olarak anlamlıdır.

<OopClassMembersAxesDiagram />

İç içe türler bu iki eksenin dışında kalır. Bir iç içe tür bir nesneye ait değildir; dış sınıfın adıyla anılan ayrı bir türdür (`Sicaklik.Olcer`). Kuralları [İç içe sınıf ve iç sınıf](./nested-class) sayfasında.

Bölümün sonraki sayfaları bu iki ekseni tek tek ele alır:

| | Veri | Davranış |
| --- | --- | --- |
| Genel bakış | [Sınıf özellikleri](./class-properties), [Sınıf alanları](./class-fields) | [Sınıf metotları](./class-methods) |
| Örnek | [Örnek özellikleri](./instance-properties) | [Örnek metotları](./instance-methods) |
| Statik | [Statik özellikler](./static-properties) | [Statik metotlar](./static-methods) |

## Dizinleyiciler

Bir nesne tek bir değer değil bir değerler kümesi sunuyorsa, kümenin bir elemanına dizideki gibi köşeli parantezle ulaşmak doğal görünür: `raf[1]`. Bunu sağlayan üyeye dizinleyici (**indexer**) denir. Microsoft'un belgesi dizinleyiciyi, erişimcileri parametre alan bir özellik olarak tanımlar:

```csharp
var raf = new Raf();
raf.Ekle("Sefiller");
raf.Ekle("Nutuk");
raf.Ekle("Kuyucaklı Yusuf");

Console.WriteLine(raf[1]);
raf[1] = "Nutuk (2. baskı)";
Console.WriteLine(raf[1]);
Console.WriteLine(raf["Kuyucaklı Yusuf"]);
Console.WriteLine(raf["Çalıkuşu"]);
Console.WriteLine(raf[5]);

class Raf
{
    private readonly List<string> _kitaplar = [];

    public void Ekle(string kitap) => _kitaplar.Add(kitap);

    public string this[int sira]
    {
        get => _kitaplar[sira];
        set => _kitaplar[sira] = value;
    }

    public int this[string ad] => _kitaplar.IndexOf(ad);
}
```

```text
Nutuk
Nutuk (2. baskı)
2
-1
Unhandled exception. System.ArgumentOutOfRangeException: Index was out of range. Must be non-negative and less than the size of the collection. (Parameter 'index')
   at System.Collections.Generic.List`1.get_Item(Int32 index)
   at Raf.get_Item(Int32 sira) in ...
```

Dizinleyicinin yazımı bir özelliğe çok benzer:

- Adın yerine `this` yazılır, ardından köşeli parantez içinde parametreler gelir: `this[int sira]`.
- `get` erişimcisi değeri döndürür, `set` erişimcisi gelen değeri `value` adıyla alır. `raf[1] = "Nutuk (2. baskı)"` satırı `set`'i çalıştırdı.
- Yalnızca okunabilen bir dizinleyici, özellikler gibi `=>` ile tek satırda yazılabilir.
- Bir sınıfta parametre listeleri farklı olduğu sürece birden çok dizinleyici olabilir. `Raf`'ın iki dizinleyicisi var: `int` alan sıraya göre kitabı, `string` alan kitabın adına göre sırasını verir. Belgenin dediği gibi dizinleyicinin parametresinin tam sayı olması gerekmez.

Son satır var olmayan bir sırayı istedi ve `List<string>`'in kendi dizinleyicisi hata fırlattı. Hata yığınındaki `Raf.get_Item(Int32 sira)` satırı, az önce yansımayla gördüğümüz şeyi bir kez daha doğruluyor: `raf[5]` aslında `get_Item(5)` adlı bir metot çağrısıdır.

`raf["Çalıkuşu"]` ise hata vermedi, `-1` döndürdü. Bu bir tasarım kararıdır ve tartışmaya açıktır; dizinleyicinin istisna fırlatmasının ne zaman doğru olduğu, dizinleyiciyi ne zaman yazmanız gerektiği ve .NET tasarım kılavuzunun kuralları [Sınıf özellikleri](./class-properties#dizinleyiciler-parametre-alan-ozellikler) sayfasında anlatılıyor.

::: tip Akılda tutun
Dizinleyici, adı `this` olan ve parametre alan bir özelliktir. Yalnızca nesneniz gerçekten bir koleksiyon gibi davranıyorsa yazın.
:::

## Operatörler

`int` ve `string` için `+` operatörünün anlamını dil verir. Kendi sınıfınız için bu anlamı siz verebilirsiniz; buna operatör aşırı yükleme (**operator overloading**) denir. Tutarları tam TL olarak tutan bir `Para` sınıfı yazalım:

```csharp
var fiyat = new Para(150);
var kargo = new Para(30);
Para toplam = fiyat + kargo;

Console.WriteLine(toplam);
Console.WriteLine(toplam * 2);
Console.WriteLine(fiyat > kargo);
Console.WriteLine(new Para(180) == toplam);

sealed class Para(int tl)
{
    public int Tl { get; } = tl;

    public static Para operator +(Para a, Para b) => new(a.Tl + b.Tl);
    public static Para operator *(Para a, int carpan) => new(a.Tl * carpan);
    public static bool operator >(Para a, Para b) => a.Tl > b.Tl;
    public static bool operator <(Para a, Para b) => a.Tl < b.Tl;

    public override string ToString() => $"{Tl} TL";
}
```

```text
180 TL
360 TL
True
False
```

Bir operatör bildirimi, adı `operator` sözcüğü ve operatörün kendisi olan bir statik metottur. Microsoft'un belgesine göre kurallar şunlardır: Bildirim `public` ve (birazdan göreceğiniz istisnalar dışında) `static` olmalıdır, ikili bir operatör iki, tekli bir operatör tek parametre alır ve parametrelerden en az biri operatörü bildiren sınıfın türünde olmalıdır. `fiyat + kargo` yazdığınızda derleyici `Para.op_Addition(fiyat, kargo)` çağrısı üretir.

Son satırın `False` sonucu bir tuzaktır. `180 TL` ile `180 TL` eşit görünüyor, ama `Para` için `==` operatörünü tanımlamadık. `class` türlerinde `==`, aksi söylenmedikçe iki değişkenin **aynı nesneyi** gösterip göstermediğine bakar; [Kimlik](../02-core-concepts/identity#aynılık-ve-esitlik) sayfasında gördüğünüz aynılık ile eşitlik farkı budur. `+`'yı aşırı yüklemek, `==`'nın anlamını değiştirmez.

Derleyici bazı operatörlerin çift olarak tanımlanmasını şart koşar. `>` tanımlayıp `<`'yu unutursanız:

```text
error CS0216: The operator 'Para.operator >(Para, Para)' requires a matching operator '<' to also be defined
```

Belgeye göre `==` ile `!=`, `<` ile `>` ve `<=` ile `>=` her zaman birlikte tanımlanır. `static` sözcüğünü unutursanız:

```text
error CS0558: User-defined operator 'Para.operator +(Para, Para)' must be declared static and public
```

C# 14 (2025) bu kurala iki istisna getirdi. Bileşik atama operatörleri (`+=`, `-=` gibi) ve `++` ile `--`, artık `void` döndüren örnek üyeleri olarak da tanımlanabilir. Belgeye göre örnek operatörleri, yeni bir nesne oluşturmaktan kaçınarak performansı artırabilir. C# 14'ten önce `+=` ayrıca tanımlanamaz, `+`'dan kendiliğinden türetilirdi.

::: warning Operatörü yalnızca anlamı açıksa tanımlayın
`Para + Para` herkesin aynı şekilde anladığı bir işlemdir. `Sepet + Urun` ya da `Kullanici * 2` ise okuyanı düşündürür: Sepet mi değişti, yeni bir sepet mi oluştu? Anlamı tartışmalı bir işlemi operatörle değil, adı ne yaptığını söyleyen bir metotla (`sepet.Ekle(urun)`) yazın. Değere göre eşitlik gereken veri taşıyıcıları için `==`'yı elle yazmak yerine `record` kullanmayı düşünün; derleyici eşitliği sizin yerinize yazar. Operatör aşırı yüklemenin ayrıntıları Çok Biçimlilik bölümünde ele alınacak.
:::

## Olaylar

Bazen bir nesne, kendisinde olan bir şeyi başkalarına haber vermek ister: Raf doldu, sipariş kargoya verildi, düğmeye basıldı. Haberi kimin dinleyeceğini nesnenin bilmesi gerekmez. Bunu sağlayan üyeye olay (**event**) denir. Microsoft'un belgesine göre olayı tetikleyen sınıfa yayıncı (**publisher**), olayı dinleyen ve karşılayan sınıflara abone (**subscriber**) denir; yayıncı olayın ne zaman tetikleneceğine, aboneler de karşılığında ne yapılacağına karar verir.

```csharp
var raf = new Raf(kapasite: 2);

EventHandler<string> gorevli = (gonderen, kitap) =>
    Console.WriteLine($"  Görevli: {kitap} son yeri aldı, yeni raf getirin.");

raf.Doldu += gorevli;
raf.Doldu += (gonderen, kitap) => Console.WriteLine("  Ekran  : Roman rafı dolu.");

raf.Ekle("Sefiller");
raf.Ekle("Nutuk");

raf.Doldu -= gorevli;
raf.Bosalt();
raf.Ekle("Çalıkuşu");
raf.Ekle("Kuyucaklı Yusuf");

class Raf(int kapasite)
{
    private readonly List<string> _kitaplar = [];

    public event EventHandler<string>? Doldu;

    public void Ekle(string kitap)
    {
        _kitaplar.Add(kitap);
        Console.WriteLine($"Eklendi: {kitap}");
        if (_kitaplar.Count == kapasite)
            Doldu?.Invoke(this, kitap);
    }

    public void Bosalt() => _kitaplar.Clear();
}
```

```text
Eklendi: Sefiller
Eklendi: Nutuk
  Görevli: Nutuk son yeri aldı, yeni raf getirin.
  Ekran  : Roman rafı dolu.
Eklendi: Çalıkuşu
Eklendi: Kuyucaklı Yusuf
  Ekran  : Roman rafı dolu.
```

Parçaları sırayla okuyalım:

- `public event EventHandler<string>? Doldu;` olayı bildirir. `EventHandler<string>`, olayın türüdür: Bir olay, bir temsilci (**delegate**), yani metotlara başvuru tutabilen bir tür üzerine kurulur. Bu temsilci "`object gonderen` ve bir `string` alan, değer döndürmeyen metot" demektir.
- `raf.Doldu += ...` bir aboneyi listeye ekler, `-=` listeden çıkarır. İkinci turda yalnızca ekran mesajı yazıldı, çünkü görevli `-=` ile ayrılmıştı. Görevliyi çıkarabilmek için onun lambdasını `gorevli` değişkeninde sakladık; Microsoft'un belgesi de sonradan ayrılması gereken aboneleri adsız bir fonksiyonla doğrudan eklememeyi önerir, çünkü o zaman `-=` ile verecek bir başvurunuz kalmaz.
- `Doldu?.Invoke(this, kitap)` olayı tetikler. Hiç abone yoksa `Doldu` `null`'dır; `?.` bu durumda çağrıyı atlar. Belgenin ifadesiyle abonesi olmayan olaylar hiç tetiklenmez.
- Aboneler, eklendikleri sırayla ve aynı iş parçacığında, birbiri ardına çağrıldı. Belge de birden çok abone olduğunda olay karşılayıcılarının eşzamanlı (**synchronous**) çağrıldığını söyler: `Ekle` metodu, bütün aboneler bitene kadar bekler.

<OopClassMembersEventFlowDiagram />

### `event` sözcüğü neyi korur?

`event` sözcüğünü silseydik `Doldu` sıradan bir public temsilci alanı olurdu ve program yine derlenirdi. Fark, dışarıdaki kodun neler yapabildiğindedir. Önce `event` ile:

```csharp
var raf = new Raf();
raf.Doldu += (gonderen, kitap) => Console.WriteLine("Ekran: raf dolu.");
raf.Doldu?.Invoke(raf, "sahte");
raf.Doldu = null;

class Raf
{
    public event EventHandler<string>? Doldu;
}
```

```text
error CS0070: The event 'Raf.Doldu' can only appear on the left hand side of += or -= (except when used from within the type 'Raf')
error CS0070: The event 'Raf.Doldu' can only appear on the left hand side of += or -= (except when used from within the type 'Raf')
```

Şimdi aynı satırlar, `event` sözcüğü olmadan, yani `public EventHandler<string>? Doldu;` alanıyla:

```text
Ekran: raf dolu.
Bütün aboneler silindi.
```

Program derlendi ve iki kötü şey oldu. Dışarıdaki kod, raf dolmadığı halde olayı tetikleyip aboneyi kandırdı. Sonra `= null` ile, başka birinin eklemiş olabileceği bütün aboneleri tek satırda sildi. `event` sözcüğü bu iki yetkiyi yalnızca yayıncıya bırakır: Dışarıdaki kod yalnızca kendini ekleyebilir (`+=`) ve çıkarabilir (`-=`). Bu, [Sınıf](../02-core-concepts/class#sınıf-degismezi-sınıfın-her-zaman-korudugu-kural) sayfasındaki sınıf değişmezi fikrinin bir uygulamasıdır: "Raf doldu" haberini yalnızca rafın kendisi verebilir.

.NET tasarım kılavuzu, olaylar için kendi temsilci türünüzü yazmak yerine `EventHandler<TEventArgs>` kullanmanızı ister. Kılavuz ayrıca olay verisi için `EventArgs`'tan türeyen bir sınıf kullanmayı önerir. Bu örnekteki `string`, kısa olsun diye seçildi; bir kütüphane yazıyorsanız `RafDolduEventArgs` gibi bir sınıf, olaya ileride yeni bir bilgi eklemeyi uyumluluğu bozmadan mümkün kılar.

::: warning Aboneyi çıkarmayı unutmayın
Microsoft'un belgesine göre bir aboneyi `-=` ile çıkarana kadar yayıncının olay listesi, abonenin karşılayıcısına bir başvuru tutar ve bu başvuru durdukça çöp toplayıcı aboneyi silmez. Uygulama boyunca yaşayan bir yayıncıya (örneğin bir ayar nesnesine) abone olan kısa ömürlü bir nesne, ayrılmazsa yayıncı yaşadıkça bellekte kalır. Belge, kaynak sızıntılarını önlemek için bir abone nesnesinden kurtulmadan önce olaylarından ayrılmayı önerir.
:::

## Üye adlarının kuralları

C# belirtimi bir sınıftaki üye adları için iki temel kural koyar. Birincisi, bir sabitin, alanın, özelliğin ya da olayın adı aynı sınıftaki bütün diğer üyelerin adlarından farklı olmalıdır:

```csharp
class Kitap
{
    public string Ad = "Nutuk";

    public string Ad() => "Nutuk";
}
```

```text
error CS0102: The type 'Kitap' already contains a definition for 'Ad'
```

İkincisi, yapıcılar ve sonlandırıcı dışındaki hiçbir üye, içinde bulunduğu sınıfla aynı adı taşıyamaz:

```csharp
class Kitap
{
    public string Kitap { get; } = "Nutuk";
}
```

```text
error CS0542: 'Kitap': member names cannot be the same as their enclosing type
```

Bu kural mantıklıdır: Sınıfın içinde `Kitap` yazıldığında, sınıfın adı mı yoksa özellik mi kastedildiği belirsiz olurdu; yapıcıların adı da zaten sınıfın adıdır.

Metotlar ise aynı adı paylaşabilir: Aynı adı taşıyan birden çok metot, parametre listeleri farklıysa bir arada bulunabilir. Yapıcılar ve yukarıdaki `Raf`'ın iki dizinleyicisi de aynı kurala uyar. [Metot](../02-core-concepts/method#asırı-yukleme-aynı-ad-farklı-parametreler) sayfasında gördüğünüz aşırı yükleme budur:

```csharp
var kitap = new Kitap();
Console.WriteLine(kitap.Ozet());
Console.WriteLine(kitap.Ozet(kisa: true));

class Kitap
{
    public string Ozet() => "Nutuk, Mustafa Kemal Atatürk, 1927";
    public string Ozet(bool kisa) => kisa ? "Nutuk" : Ozet();
}
```

```text
Nutuk, Mustafa Kemal Atatürk, 1927
Nutuk
```

## Statik üyeye örnek üzerinden erişmek

Statik bir üye sınıfa aittir ve sınıfın adıyla kullanılır. Onu bir nesnenin üzerinden kullanmayı deneyelim:

```csharp
var sefiller = new Kitap();
var nutuk = new Kitap();
Console.WriteLine(Kitap.Toplam);
Console.WriteLine(sefiller.Toplam);

class Kitap
{
    public static int Toplam { get; private set; }

    public Kitap() => Toplam++;
}
```

```text
error CS0176: Member 'Kitap.Toplam' cannot be accessed with an instance reference; qualify it with a type name instead
```

C# bunu bir hata sayar ve düzeltmeyi de mesajda söyler: Üyeyi tür adıyla niteleyin, yani `Kitap.Toplam` yazın. Ters yöndeki kural da aynı sıkılıktadır: Statik bir metot, bir nesne verilmeden örnek üyelerine erişemez (CS0120); bu [Sınıf tabanlı programlama](../01-introduction/class-based-programming#ornek-uyeleri-ve-statik-uyeler) sayfasında anlatıldı.

C#'ın neden bu kadar katı olduğunu, aynı şeye izin veren Java'da görmek kolaydır:

```java
class Kitap {
    static int toplam = 0;

    Kitap() {
        toplam++;
    }
}

public class Sayim {
    public static void main(String[] args) {
        Kitap sefiller = new Kitap();
        Kitap nutuk = new Kitap();
        System.out.println(Kitap.toplam);
        System.out.println(sefiller.toplam);
        sefiller = null;
        System.out.println(sefiller.toplam);
    }
}
```

```text
2
2
2
```

`sefiller.toplam` yazımı, `toplam`'ın `sefiller`'e ait olduğunu düşündürüyor; oysa iki kitabın ortak sayacıdır. Son satır daha da yanıltıcı: `sefiller` artık `null` olduğu halde `sefiller.toplam` hata vermeden `2` yazdırdı, çünkü Java bu ifadede değişkenin değerini kullanmaz; hangi alanın kastedildiğini yalnızca değişkenin türünden bulur. `javac`'ı `-Xlint:static` seçeneğiyle çalıştırırsanız iki satır için de uyarı verir:

```text
warning: [static] static variable should be qualified by type name, Kitap, instead of by an expression
```

C# aynı yanlış anlamayı en baştan, derleme hatasıyla engeller.

## Üyelerin sırası

C# derleyicisi için üyelerin sırası, çok az istisnayla önemsizdir: Bir metot kendisinden sonra yazılan bir alanı kullanabilir. Önemli istisna alan başlatıcılarıdır; yazıldıkları sırayla çalışırlar ([Nesne başlatma](../02-core-concepts/object-initialization#baslatma-sırası)).

İnsan okuyucu için ise sıra önemlidir ve ekipler bir düzene uyar. .NET çalışma zamanı ekibinin kodlama kuralları alanların tür bildiriminin en üstüne yazılmasını ister. Yaygın StyleCop çözümleyicilerinin SA1201 kuralı daha ayrıntılı bir sıra önerir:

1. Alanlar
2. Yapıcılar
3. Sonlandırıcılar
4. Temsilciler
5. Olaylar
6. Numaralandırmalar (`enum`)
7. Arayüzler
8. Genişletme blokları
9. Özellikler
10. Dizinleyiciler
11. Dönüşüm operatörleri
12. Operatörler
13. Metotlar
14. Yapılar (`struct`)
15. Sınıflar

Kuralın açıklamasına göre türüne göre sabit bir sıraya uymak dosyanın okunabilirliğini ve bakımını kolaylaştırır. Hangi düzeni seçtiğiniz, bir düzene uymanız kadar önemli değildir: Bir ekipte her sınıf aynı sırayı izlerse, bir yapıcıyı ya da bir olayı aramak için dosyanın tamamını okumak gerekmez.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| üye | member | Bir sınıfın gövdesindeki her bildirim. |
| sabit | constant | `const` ile bildirilen, derleme anında bilinen ve her zaman statik olan değer. |
| dizinleyici | indexer | `this[...]` ile bildirilen, nesneye köşeli parantezle erişim sağlayan, parametre alan özellik. |
| operatör aşırı yükleme | operator overloading | Bir operatöre kendi türünüz için anlam veren statik metot yazmak. |
| bileşik atama operatörü | compound assignment operator | `+=`, `-=` gibi, işlem ve atamayı birleştiren operatör. |
| olay | event | Bir nesnenin, kendisinde olan bir şeyi abonelerine haber vermesini sağlayan üye. |
| yayıncı | publisher | Olayı bildiren ve tetikleyen sınıf. |
| abone | subscriber | Olaya `+=` ile eklenip tetiklendiğinde çağrılan metot ya da nesne. |
| temsilci | delegate | Metotlara başvuru tutabilen tür; olaylar temsilciler üzerine kuruludur. |
| tetiklemek | raise | Bir olayın abonelerini çağırmak. |
| statik yapıcı | static constructor | Sınıfın kendisini, ilk kullanımdan önce bir kez hazırlayan yapıcı. |
| sonlandırıcı | finalizer | Nesne bellekten kaldırılmadan önce çalışabilen, `Finalize` adıyla derlenen üye. |
| genişletme bloğu | extension block | C# 14 ile gelen, statik bir sınıfta başka bir türe üye ekler gibi yazılan blok. |
| yansıma | reflection | Bir programın kendi tür bilgisini çalışma anında okuması. |

## Özet

::: tip Özet
- C# bir sınıfta on bir üye türüne izin verir: sabit, alan, özellik, metot, olay, dizinleyici, operatör, yapıcı, statik yapıcı, sonlandırıcı ve iç içe tür. C# 14'ün genişletme blokları yalnızca üst düzey, genel olmayan statik sınıflarda yazılabilir.
- Derleyici özellikleri, dizinleyicileri, olayları, operatörleri ve sonlandırıcıyı özel adlı metotlara çevirir: `get_Derece`, `get_Item`, `add_Degisti`, `op_Addition`, `Finalize`.
- Üyeler iki eksende sınıflandırılır: veri ya da davranış, örnek ya da statik. Sabitler her zaman statiktir; dizinleyiciler ve sonlandırıcılar statik olamaz; operatörlerin çoğu statik olmak zorundadır.
- Dizinleyici, adı `this` olan ve parametre alan bir özelliktir; parametre listeleri farklıysa bir sınıfta birden çok dizinleyici olabilir.
- Operatörler `public static` metotlardır; karşılaştırma operatörleri çift tanımlanır (CS0216). `+`'yı tanımlamak `==`'nın anlamını değiştirmez.
- Olaylar yayıncının abonelere haber vermesini sağlar. `event` sözcüğü, dışarıdaki koda yalnızca `+=` ve `-=` yetkisi bırakır (CS0070).
- Alan, özellik, sabit ve olay adları sınıfta benzersizdir (CS0102); hiçbir üye sınıfla aynı adı taşıyamaz (CS0542); metotlar aşırı yüklenebilir.
- C#, statik bir üyeye nesne üzerinden erişmeyi hata sayar (CS0176); Java buna izin verir ve `null` bir değişken üzerinden bile çalıştırır.
- Üye sırası derleyici için önemsizdir, okuyan için önemlidir; bir sıra seçip ona uyun.
:::

## Kaynaklar

- [Microsoft Learn: C# language specification, Classes](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/classes)
- [Microsoft Learn: Class members and instances](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/classes/)
- [Microsoft Learn: Indexers](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/indexers/)
- [Microsoft Learn: Operator overloading](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/operator-overloading)
- [Microsoft Learn: Events (C# Programming Guide)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/events/)
- [Microsoft Learn: How to subscribe to and unsubscribe from events](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/events/how-to-subscribe-to-and-unsubscribe-from-events)
- [Microsoft Learn: Event Design (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/event)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [dotnet/runtime: C# Coding Style](https://github.com/dotnet/runtime/blob/main/docs/coding-guidelines/coding-style.md)
- [dotnet/csharplang: C# language specification, Introduction (eski sürüm)](https://github.com/dotnet/csharplang/blob/3211a34eac9adf8f911e02eba6b4b1c2c97eb421/spec/introduction.md)
- [StyleCop Analyzers: SA1201, ElementsMustAppearInTheCorrectOrder](https://github.com/DotNetAnalyzers/StyleCopAnalyzers/blob/master/documentation/SA1201.md)
