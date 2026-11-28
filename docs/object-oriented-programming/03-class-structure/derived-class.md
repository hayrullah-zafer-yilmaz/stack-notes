---
title: Türetilmiş sınıf (Derived Class)
description: "class B : A yazımı, türetilmiş sınıfa neyin miras kalıp neyin kalmadığı, özel üyeler ve CS0122, devralınmayan yapıcılar, base(...) ile kurulum sırası, new ile gizlemek ve override ile ezmek, yukarı ve aşağı dönüşüm, InvalidCastException, is, as ve tür örüntüleri."
---

# Türetilmiş sınıf (Derived Class)

Türetilmiş sınıf (**derived class**), başka bir sınıftan, yani taban sınıfından türeyen sınıftır. Taban sınıfın üyelerini devralır, kendi üyelerini ekler, gerekirse bazı davranışlarını değiştirir. Microsoft'un belgesi bunu kavramsal olarak şöyle özetler: Türetilmiş sınıf, taban sınıfın özelleşmiş bir hali (**specialization**) olur.

[Taban sınıf](./base-class) sayfası bu ilişkiye taban sınıfı yazan kişinin gözünden baktı. Bu sayfa öbür taraftan bakar: Türetilmiş bir sınıf nasıl yazılır, ona neler miras kalır ve neler kalmaz, nesnesi hangi sırayla kurulur ve türetilmiş bir nesneye taban sınıf gözüyle bakınca ne değişir?

::: info Bu konuda
- `class B : A` yazımı ve türetilmiş sınıfın ekledikleri
- Ne miras kalır, ne kalmaz: özel üyeler ve yapıcılar
- `: base(...)` ve kurulum sırası
- Gizlemek ve ezmek: `new` ile `override`
- Yukarı dönüşüm (upcast) ve aşağı dönüşüm (downcast)
- `is`, `as` ve tür örüntüleri
:::

## `class B : A`

Bir sınıfı başka bir sınıftan türetmek için adının arkasına iki nokta ve taban sınıfın adını yazarsınız. Bir banka hesabı ve ondan türeyen bir vadeli hesap:

```csharp
var hesap = new VadeliHesap("TR-001", faizOrani: 3);
hesap.ParaYatir(1000);
hesap.FaizEkle();
Console.WriteLine($"{hesap.No}: {hesap.Bakiye} TL");

class Hesap
{
    private int _bakiye;

    public Hesap(string no)
    {
        No = no;
    }

    public string No { get; }
    public int Bakiye => _bakiye;

    public void ParaYatir(int tutar)
    {
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(tutar);
        _bakiye += tutar;
    }
}

class VadeliHesap : Hesap
{
    public VadeliHesap(string no, int faizOrani) : base(no)
    {
        FaizOrani = faizOrani;
    }

    public int FaizOrani { get; }

    public void FaizEkle() => ParaYatir(Bakiye * FaizOrani / 100);
}
```

```text
TR-001: 1030 TL
```

- **`class VadeliHesap : Hesap`** ilişkiyi kurar: `VadeliHesap` türetilmiş sınıf, `Hesap` onun taban sınıfıdır.
- **`VadeliHesap` yalnızca iki üye ekliyor:** `FaizOrani` ve `FaizEkle`. `No`, `Bakiye` ve `ParaYatir` taban sınıftan geldi. Microsoft'un kalıtım öğreticisinin deyişiyle devralınan `public` üyeler, türetilmiş sınıfta tanımlanmışlar gibi çağrılabilir: `hesap.ParaYatir(1000)`.
- **`FaizEkle`, taban sınıfın metodunu kullanıyor.** Faizi bakiyeye kendisi eklemiyor, `ParaYatir`'ı çağırıyor. Böylece taban sınıfın "tutar pozitif olmalı" kuralı faiz için de geçerli oluyor.
- **`: base(no)`**, hesap numarasını taban sınıfın yapıcısına iletir. Bu satırın neden gerekli olduğunu aşağıda göreceksiniz.
- **`faizOrani: 3`**, bir adlandırılmış argümandır; [Metot](../02-core-concepts/method) sayfasında anlatıldı.

Kalıtım bir "türüdür" (**is a**) ilişkisi kurar: Her vadeli hesap bir hesaptır. Bu cümle doğru olmadığında kalıtım yanlış araçtır. [OOP'nin dezavantajları](../01-introduction/disadvantages#yanlıs-turudur-iliskisi) sayfasındaki penguen örneği, kağıt üzerinde doğru görünen bir "türüdür" ilişkisinin kodda nasıl çöktüğünü gösterdi.

## Ne miras kalır, ne kalmaz?

C# belirtiminin kuralı kısadır: Örnek yapıcıları, sonlandırıcılar ve statik yapıcılar miras kalmaz; diğer bütün üyeler, erişim düzeyleri ne olursa olsun miras kalır. Belirtim hemen ardından ekler: Miras kalan bir üye, erişim düzeyine göre türetilmiş sınıftan erişilemez olabilir. "Miras kalmak" ile "erişilebilmek" bu yüzden ayrı sorulardır:

| Taban sınıftaki üye | Miras kalır mı? | Türetilmiş sınıfın kodu erişebilir mi? |
| --- | --- | --- |
| `public` | Evet | Evet; türetilmiş sınıfın dışarıya açık yüzüne de katılır |
| `protected` | Evet | Evet, ama yalnızca türetilmiş sınıfın içinden |
| `internal` | Evet | Yalnızca aynı derlemedeyse |
| `private` | Evet, nesnenin içinde bulunur | Hayır (CS0122); tek istisna, taban sınıfın içinde tanımlanmış iç içe bir türetilmiş sınıftır |
| Örnek yapıcıları, statik yapıcı, sonlandırıcı | Hayır | Yok |

### Özel üyeler: nesnede var, ama erişilemez

`FaizEkle`'yi `ParaYatir` yerine özel alanla doğrudan yazmayı deneyelim:

```csharp
public void FaizEkle() => _bakiye += _bakiye * FaizOrani / 100;
```

```text
error CS0122: 'Hesap._bakiye' is inaccessible due to its protection level
error CS0122: 'Hesap._bakiye' is inaccessible due to its protection level
```

Satırda `_bakiye` iki kez geçtiği için iki hata geldi. Burada ilginç bir durum var: `_bakiye` alanı her `VadeliHesap` nesnesinin içinde gerçekten bulunur. İlk programın yazdırdığı `1030`, tam olarak o alanın değeriydi. Ama alan `Hesap`'ın özel alanıdır ve onu yalnızca `Hesap`'ın kodu okuyup yazabilir. Bu bir eksiklik değil, bir korumadır: Bakiyeyi değiştirmenin tek yolu `ParaYatir` olduğu için, türetilmiş sınıflar da dahil hiç kimse negatif bir tutar ekleyemez.

### Yapıcılar devralınmaz

`Hesap`'ın tek yapıcısı bir hesap numarası istiyor. Kendi yapıcısını yazmayan bir türetilmiş sınıf düşünelim:

```csharp
var hesap = new VadeliHesap("TR-002");

class Hesap
{
    public Hesap(string no) => No = no;
    public string No { get; }
}

class VadeliHesap : Hesap
{
    public int FaizOrani { get; set; }
}
```

```text
error CS7036: There is no argument given that corresponds to the required parameter 'no' of 'Hesap.Hesap(string)'
error CS1729: 'VadeliHesap' does not contain a constructor that takes 1 arguments
```

İki hata iki farklı şey anlatıyor:

- **CS1729, `new VadeliHesap("TR-002")` satırında.** `Hesap(string no)` yapıcısı `VadeliHesap`'a miras kalmadı. `VadeliHesap`'ın tek parametreli bir yapıcısı yoktur.
- **CS7036, `class VadeliHesap` satırında.** `VadeliHesap` hiç yapıcı yazmadığı için derleyici ona parametresiz bir yapıcı verdi ([Yapıcı metot](../02-core-concepts/constructor#derleyicinin-verdigi-yapıcı)). C# belirtimine göre başlatıcısı olmayan her yapıcıya örtük bir `base()` çağrısı eklenir. Ama `Hesap`'ın parametresiz bir yapıcısı yok; derleyici `no` parametresine ne vereceğini bilemedi.

Microsoft'un öğreticisi kuralı tek cümleyle söyler: Her sınıf kendi yapıcılarını tanımlamak zorundadır.

<OopDerivedClassLayersDiagram />

::: tip Akılda tutun
Türetilmiş sınıf, taban sınıfın yapıcıları dışındaki bütün üyelerini devralır. Özel üyeler nesnenin içindedir ama türetilmiş sınıfın koduna kapalıdır; onlara taban sınıfın açtığı metotlar ve özellikler üzerinden ulaşılır.
:::

## `: base(...)` ve kurulum sırası

Türetilmiş sınıfın her yapıcısı, kendi gövdesinden önce taban sınıfın tam olarak bir yapıcısını çağırır. Bu çağrıyı ya `: base(...)` ile siz yazarsınız ya da derleyici örtük bir `base()` ekler. Taban sınıfın yapıcısı da aynı şeyi yapar; zincir `object`'in yapıcısına kadar çıkar.

Hangi adımın ne zaman çalıştığını her adımın kendini numarasıyla yazdırdığı bir programla görelim. `Gunluk.Yaz`, mesajı yazdırıp verilen değeri geri döndüren yardımcı bir metottur; alan başlatıcılarının içinden çağrılabildiği için onların ne zaman çalıştığını gösterir:

```csharp
var hesap = new VadeliHesap("tr-003", 3);
Console.WriteLine($"Sonuç: {hesap.No}, faiz %{hesap.FaizOrani}");

class Hesap
{
    private readonly DateTime _acilis = Gunluk.Yaz("3. Hesap: alan başlatıcısı", DateTime.MinValue);

    public Hesap(string no)
    {
        Gunluk.Yaz($"4. Hesap: yapıcı gövdesi, no = {no}");
        No = no;
    }

    public string No { get; }
}

class VadeliHesap : Hesap
{
    private readonly List<int> _faizGecmisi = Gunluk.Yaz("1. VadeliHesap: alan başlatıcısı", new List<int>());

    public VadeliHesap(string no, int faizOrani) : base(NoDuzelt(no))
    {
        Gunluk.Yaz("5. VadeliHesap: yapıcı gövdesi");
        FaizOrani = faizOrani;
    }

    public int FaizOrani { get; }

    private static string NoDuzelt(string no) => Gunluk.Yaz("2. VadeliHesap: base(...) argümanı hesaplanıyor", no.ToUpperInvariant());
}

static class Gunluk
{
    public static string Yaz(string mesaj) => Yaz(mesaj, mesaj);

    public static T Yaz<T>(string mesaj, T deger)
    {
        Console.WriteLine(mesaj);
        return deger;
    }
}
```

```text
1. VadeliHesap: alan başlatıcısı
2. VadeliHesap: base(...) argümanı hesaplanıyor
3. Hesap: alan başlatıcısı
4. Hesap: yapıcı gövdesi, no = TR-003
5. VadeliHesap: yapıcı gövdesi
Sonuç: TR-003, faiz %3
```

Sıra şöyledir: Türetilmiş sınıfın alan başlatıcıları (1), `base(...)` içindeki argümanlar (2), taban sınıfın alan başlatıcıları (3) ve yapıcı gövdesi (4), en son türetilmiş sınıfın yapıcı gövdesi (5). Kısacası nesne **tabandan yukarıya doğru** kurulur: Taban sınıfın parçası hazır olmadan türetilmiş sınıfın yapıcı gövdesi başlamaz.

`NoDuzelt`'in `static` olduğuna dikkat edin. `: base(...)` içindeki ifade çalışırken taban sınıfın parçası henüz kurulmamıştır, bu yüzden orada nesnenin örnek üyeleri kullanılamaz. `static` sözcüğünü silerseniz derleyici durur:

```text
error CS0120: An object reference is required for the non-static field, method, or property 'VadeliHesap.NoDuzelt(string)'
```

Alan başlatıcılarının neden taban sınıfın yapıcısından önce çalıştığı, nesne başlatıcıların bu sıraya nerede girdiği ve yapıcıdan sanal metot çağırmanın tehlikesi [Nesne başlatma](../02-core-concepts/object-initialization#baslatma-sırası) sayfasında ayrıntılı anlatıldı. Yapıcıların kalıtımla ilişkisi [Yapıcı ve kalıtım](../05-constructors/constructor-inheritance), bütün kurulumun sırası ise [Yapıcının çalışma sırası](../05-constructors/constructor-execution-order) konusunda ayrıntılı anlatılıyor. C# 12'nin birincil yapıcı yazımıyla aynı ilişki daha kısa yazılır: `class VadeliHesap(string no, int faizOrani) : Hesap(no)`.

## Gizlemek ve ezmek: `new` ile `override`

Türetilmiş sınıf, taban sınıftaki bir metotla aynı adı taşıyan bir metot yazarsa iki farklı şey olabilir. Taban sınıftaki metot `virtual` ise ve türetilmiş sınıf `override` yazdıysa metodu **ezer** (**override**). Taban sınıftaki metot sanal değilse yeni metot onu yalnızca **gizler** (**hide**). Farkı aynı nesneye iki farklı türden değişkenle bakarak görelim:

```csharp
VadeliHesap vadeli = new VadeliHesap("TR-004");
Hesap ayniNesne = vadeli;

Console.WriteLine(vadeli.Ozet());
Console.WriteLine(ayniNesne.Ozet());
Console.WriteLine(vadeli.Tur());
Console.WriteLine(ayniNesne.Tur());

class Hesap(string no)
{
    public string No { get; } = no;

    public string Ozet() => $"Hesap {No}";

    public virtual string Tur() => "vadesiz";
}

class VadeliHesap(string no) : Hesap(no)
{
    public string Ozet() => $"Vadeli hesap {No}";

    public override string Tur() => "vadeli";
}
```

```text
warning CS0108: 'VadeliHesap.Ozet()' hides inherited member 'Hesap.Ozet()'. Use the new keyword if hiding was intended.
Vadeli hesap TR-004
Hesap TR-004
vadeli
vadeli
```

- **`Ozet` gizlendi.** Aynı nesne, `VadeliHesap` türünden değişkenle çağrılınca "Vadeli hesap", `Hesap` türünden değişkenle çağrılınca "Hesap" dedi. Hangi metodun çalışacağını değişkenin türü belirledi.
- **`Tur` ezildi.** İki değişken de "vadeli" dedi. Hangi metodun çalışacağını nesnenin gerçek türü belirledi.
- **Derleyici gizlemeyi uyardı (CS0108).** Microsoft'un belgesine göre `new` değiştiricisi (`public new string Ozet()`) gizlemenin bilerek yapıldığını söyler ve uyarıyı susturur; davranışı değiştirmez. Belgeye göre `new` ve `override` aynı üyede birlikte kullanılamaz.

::: warning Gizleme çoğu zaman bir kazadır
Gizlenmiş bir metot, nesneye hangi türden bakıldığına göre farklı sonuç verir; bu da hataları bulmayı zorlaştırır. CS0108 uyarısını gördüğünüzde `new` ekleyip geçmeyin. Taban sınıftaki metot sanalsa `override` yazın; değilse ve davranışı gerçekten değiştirmeniz gerekiyorsa farklı bir ad seçin. Sanal metotlar, ezme ve gizleme Metot Kavramları bölümünde (Bölüm 6) ayrıntılı ele alınacak.
:::

## Yukarı dönüşüm ve aşağı dönüşüm

Önceki örnekteki `Hesap ayniNesne = vadeli;` satırı bir yukarı dönüşümdür (**upcast**): Türetilmiş sınıf türündeki bir değer, taban sınıf türündeki bir değişkene konur. Microsoft'un belgesine göre bir sınıftan onun doğrudan ya da dolaylı taban sınıflarına her zaman örtük bir dönüşüm vardır. Özel bir yazım gerekmez, çünkü türetilmiş sınıf taban sınıfın bütün üyelerini içerir; her vadeli hesap bir hesaptır.

Dönüşüm nesneyi değiştirmez. Belgenin ifadesiyle referans türleri arasındaki bir dönüşüm, alttaki nesnenin çalışma anı türünü değiştirmez; yalnızca nesneye bakan referansın türünü değiştirir. Ama derleyici artık yalnızca o türün üyelerine izin verir:

```csharp
Hesap hesap = new VadeliHesap("TR-007", 3);
Console.WriteLine(hesap.FaizOrani);
string metin = (string)hesap;

class Hesap(string no)
{
    public string No { get; } = no;
}

class VadeliHesap(string no, int faizOrani) : Hesap(no)
{
    public int FaizOrani { get; } = faizOrani;
}
```

```text
error CS1061: 'Hesap' does not contain a definition for 'FaizOrani' and no accessible extension method 'FaizOrani' accepting a first argument of type 'Hesap' could be found (are you missing a using directive or an assembly reference?)
error CS0030: Cannot convert type 'Hesap' to 'string'
```

- **CS1061:** Nesne gerçekte bir `VadeliHesap` ve bir `FaizOrani`'si var. Ama değişkenin türü `Hesap` ve derleyici yalnızca bu türün üyelerini bilir.
- **CS0030:** Bir `Hesap` hiçbir koşulda `string` olamaz; aralarında kalıtım ilişkisi yoktur. Derleyici imkansız bir dönüşümü derleme anında reddeder.

Ters yön, taban sınıf türünden türetilmiş sınıf türüne geçmek, bir aşağı dönüşümdür (**downcast**). Derleyici bunu ancak açıkça yazarsanız kabul eder: `(VadeliHesap)hesap`. Çünkü `Hesap` türündeki bir değişken gerçekten bir vadeli hesabı gösteriyor olabilir de, olmayabilir de. Derleyici bunu bilemez; denetim program çalışırken yapılır:

```csharp
Hesap hesap = new Hesap("TR-008");
VadeliHesap vadeli = (VadeliHesap)hesap;

class Hesap(string no)
{
    public string No { get; } = no;
}

class VadeliHesap(string no, int faizOrani) : Hesap(no)
{
    public int FaizOrani { get; } = faizOrani;
}
```

```text
Unhandled exception. System.InvalidCastException: Unable to cast object of type 'Hesap' to type 'VadeliHesap'.
   at Program.<Main>$(String[] args) in dosya.cs:line 2
```

Program derlendi ve çalışırken çöktü. Nesne yalnızca bir `Hesap`'tı; ona vadeli hesap gözüyle bakmak mümkün değildi.

### `is`, `as` ve tür örüntüleri

Aşağı dönüşümü varsayarak değil, sorarak yapmanın üç yolu vardır. Üçünü de iki nesne üzerinde deneyelim:

```csharp
Hesap[] hesaplar = [new Hesap("TR-005"), new VadeliHesap("TR-006", 3)];

foreach (Hesap hesap in hesaplar)
{
    Console.WriteLine($"{hesap.No}: gerçek türü {hesap.GetType().Name}");

    if (hesap is VadeliHesap vadeli)
        Console.WriteLine($"  is ile: vadeli, faiz %{vadeli.FaizOrani}");

    VadeliHesap? belki = hesap as VadeliHesap;
    Console.WriteLine($"  as ile: {(belki is null ? "null" : "VadeliHesap")}");

    try
    {
        VadeliHesap kesin = (VadeliHesap)hesap;
        Console.WriteLine($"  dönüşüm ile: faiz %{kesin.FaizOrani}");
    }
    catch (InvalidCastException hata)
    {
        Console.WriteLine($"  dönüşüm ile: {hata.GetType().Name}: {hata.Message}");
    }
}

class Hesap(string no)
{
    public string No { get; } = no;
}

class VadeliHesap(string no, int faizOrani) : Hesap(no)
{
    public int FaizOrani { get; } = faizOrani;
}
```

```text
TR-005: gerçek türü Hesap
  as ile: null
  dönüşüm ile: InvalidCastException: Unable to cast object of type 'Hesap' to type 'VadeliHesap'.
TR-006: gerçek türü VadeliHesap
  is ile: vadeli, faiz %3
  as ile: VadeliHesap
  dönüşüm ile: faiz %3
```

- **`hesap is VadeliHesap vadeli`**, C# 7.0 ile gelen örüntü eşleştirmenin (**pattern matching**) bir parçasıdır; Microsoft'un belgesi bu biçime bildirim örüntüsü (**declaration pattern**) der. Nesne gerçekten bir `VadeliHesap` ise `true` döndürür ve aynı anda onu `vadeli` değişkenine koyar. Değilse `false` döndürür ve `vadeli` kullanılamaz. Yalın `is VadeliHesap` biçimi [Örnek](../02-core-concepts/instance#bir-nesne-hangi-sınıfın-ornegi) sayfasında tanıtıldı.
- **`hesap as VadeliHesap`**, dönüşüm mümkünse nesneyi, değilse `null` döndürür. Microsoft'un belgesine göre `as` hiçbir zaman istisna fırlatmaz. Yalnızca referans türleri ve boş olabilen türlerle kullanılabilir; sonucu her zaman `null`'a karşı denetlemeniz gerekir.
- **`(VadeliHesap)hesap`**, dönüşüm mümkün değilse `InvalidCastException` fırlatır. Nesnenin o türden olduğundan gerçekten eminseniz ve değilse bunun bir hata olmasını istiyorsanız kullanın.

<OopDerivedClassCastDiagram />

Birden çok türetilmiş sınıfı ayırt etmeniz gerekiyorsa C# 8 ile gelen `switch` ifadesi bildirim örüntülerini özellik örüntüleriyle (**property pattern**) birleştirebilir:

```csharp
Hesap[] hesaplar = [new Hesap("TR-009"), new VadeliHesap("TR-010", 3), new VadeliHesap("TR-011", 0)];

foreach (Hesap hesap in hesaplar)
{
    string aciklama = hesap switch
    {
        VadeliHesap { FaizOrani: 0 } => "faizsiz vadeli hesap",
        VadeliHesap v => $"vadeli hesap, faiz %{v.FaizOrani}",
        _ => "vadesiz hesap"
    };
    Console.WriteLine($"{hesap.No}: {aciklama}");
}

class Hesap(string no)
{
    public string No { get; } = no;
}

class VadeliHesap(string no, int faizOrani) : Hesap(no)
{
    public int FaizOrani { get; } = faizOrani;
}
```

```text
TR-009: vadesiz hesap
TR-010: vadeli hesap, faiz %3
TR-011: faizsiz vadeli hesap
```

Kollar yukarıdan aşağı denenir ve ilk eşleşen kazanır. `_` her şeyle eşleşen atma örüntüsüdür (**discard pattern**). Sıra önemlidir: `VadeliHesap v` kolunu `VadeliHesap { FaizOrani: 0 }` kolunun üstüne taşırsanız, ikinci kol hiçbir zaman çalışamaz ve derleyici bunu yakalar:

```text
error CS8510: The pattern is unreachable. It has already been handled by a previous arm of the switch expression or it is impossible to match.
```

::: warning Her yerde tür sorgulamak
Kodunuz `is VadeliHesap`, `is KrediHesabi`, `is YatirimHesabi` sorgularıyla doluysa, yeni bir türetilmiş sınıf eklediğiniz gün bütün bu yerleri tek tek bulup güncellemeniz gerekir; unuttuğunuz her yer sessizce yanlış çalışır. Türe göre farklı davranışın nesne yönelimli yolu, davranışı taban sınıfta sanal bir metot yapıp her türetilmiş sınıfta ezmektir; yukarıdaki `Tur()` metodu gibi. Bu yaklaşım Çok Biçimlilik bölümünde (Bölüm 10) ele alınacak. Türetilmiş sınıfın, taban sınıfın verdiği her sözü tutması gerektiğini söyleyen Liskov yerine geçme ilkesi (**Liskov Substitution Principle**) ise SOLID bölümünde (Bölüm 16) anlatılacak.
:::

::: tip Akılda tutun
Yukarı dönüşüm örtüktür ve her zaman güvenlidir; aşağı dönüşüm açıktır ve çalışma anında başarısız olabilir. Aşağı dönüşüm yapmanız gerekiyorsa önce `is` ile sorun; sık sık gerekiyorsa tasarımı gözden geçirin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| türetilmiş sınıf | derived class | Başka bir sınıftan türeyen, onun üyelerini devralan sınıf. |
| alt sınıf | subclass | Türetilmiş sınıfın Java ve Smalltalk'taki adı. |
| özelleşme | specialization | Türetilmiş sınıfın, taban sınıfın daha özel bir hali olması. |
| yapıcı başlatıcısı | constructor initializer | Yapıcı başlığından sonra gelen `: base(...)` ya da `: this(...)` kısmı. |
| ezmek (geçersiz kılmak) | override | Taban sınıftaki sanal bir üyeyi türetilmiş sınıfta yeniden yazmak. |
| gizlemek | hide | Türetilmiş sınıfta aynı adla yeni bir üye tanımlayıp taban sınıftakini gölgede bırakmak. |
| yukarı dönüşüm | upcast | Türetilmiş türden taban türe örtük dönüşüm. |
| aşağı dönüşüm | downcast | Taban türden türetilmiş türe, çalışma anında denetlenen açık dönüşüm. |
| örüntü eşleştirme | pattern matching | Bir değeri türüne ya da özelliklerine göre sınayan `is` ve `switch` yazımları. |
| bildirim örüntüsü | declaration pattern | `x is Tur t` gibi, türü sınayıp sonucu yeni bir değişkene koyan örüntü. |
| özellik örüntüsü | property pattern | `{ FaizOrani: 0 }` gibi, bir nesnenin özelliklerini sınayan örüntü. |
| atma örüntüsü | discard pattern | Her değerle eşleşen `_` örüntüsü. |

## Özet

::: tip Özet
- `class B : A`, `B`'yi `A`'dan türetir. `B`, `A`'nın yapıcıları dışındaki bütün üyelerini devralır ve kendi üyelerini ekler.
- Özel üyeler de miras kalır ve nesnenin içinde bulunur, ama türetilmiş sınıfın kodu onlara erişemez (CS0122).
- Yapıcılar devralınmaz. Türetilmiş sınıfın her yapıcısı önce taban sınıfın bir yapıcısını çağırır; `: base(...)` yazılmazsa örtük `base()` eklenir ve taban sınıfta parametresiz yapıcı yoksa CS7036 gelir.
- Nesne tabandan yukarıya kurulur: türetilmiş sınıfın alan başlatıcıları, `base(...)` argümanları, taban sınıfın başlatıcıları ve gövdesi, en son türetilmiş sınıfın gövdesi.
- Sanal bir metodu `override` ile ezmek, çağrıyı nesnenin gerçek türüne göre yönlendirir. Sanal olmayan bir metotla aynı adı kullanmak onu gizler (CS0108) ve sonucu değişkenin türüne bağlar.
- Yukarı dönüşüm örtük ve güvenlidir. Aşağı dönüşüm açıktır ve başarısız olursa `InvalidCastException` fırlatır; `as` `null` döndürür, `is Tur t` `false` döndürür.
- Türe göre dallanan kod yerine sanal metotları tercih edin.
:::

## Kaynaklar

- [Microsoft Learn: Object-oriented programming, inheritance (C#)](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/inheritance)
- [Microsoft Learn: Tutorial: Introduction to Inheritance](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/inheritance)
- [Microsoft Learn: C# language specification, Classes](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/classes)
- [Microsoft Learn: new modifier (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/new-modifier)
- [Microsoft Learn: Casting and type conversions](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/types/casting-and-type-conversions)
- [Microsoft Learn: Type-testing operators and cast expressions](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/type-testing-and-cast)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
