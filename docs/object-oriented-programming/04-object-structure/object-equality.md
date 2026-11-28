---
title: Nesne eşitliği (Object Equality)
description: Eşitlik sözleşmesinin kuralları ve simetriyi bozan bir sınıf, IEquatable ve kutulama, Equals, GetHashCode, == ve != üyelerini birlikte yazmak, karma kodunun kalitesi, kalıtımda eşitlik ve kayıtların EqualityContract özelliği, liste taşıyan kayıtlar, IEqualityComparer, kayan noktalı sayılar ve Java, Python ve JavaScript'te eşitlik.
---

# Nesne eşitliği (Object Equality)

[Kimlik](../02-core-concepts/identity) konusunda iki soruyu birbirinden ayırdınız: "Bu, o mu?" ve "Bunların değeri aynı mı?". `ReferenceEquals`, `==` ve `Equals`'ın `class`, `struct`, `string` ve `record` için ne yaptığını, `Equals` ile `GetHashCode`'u birlikte ezmenin temelini ve kümedeyken değişen anahtar tuzağını orada gördünüz.

Bu sayfa ikinci soruya, değer eşitliğine, bir sözleşme olarak bakar: `Equals`'ın uyması gereken kurallar, bu kuralların en kolay nerede bozulduğu ve eşitliğe türün dışından karar vermenin yolları.

::: info Bu konuda
- Eşitlik sözleşmesi ve simetriyi bozan bir sarmalayıcı sınıf
- `IEquatable<T>`: türe özel ve kutulamasız eşitlik
- `Equals`, `GetHashCode`, `==` ve `!=` üyelerini birlikte yazmak
- Karma kodunun kalitesi: sabit karma kodu doğru ama yavaş
- Kalıtımda eşitlik: `is` mi, `GetType()` mı ve kayıtların `EqualityContract` özelliği
- Liste taşıyan kayıtta içerik eşitliği
- `IEqualityComparer<T>`: eşitliğe türün dışından karar vermek
- Kayan noktalı sayılar ve `NaN`; Java, Python ve JavaScript'te eşitlik
:::

## Eşitlik sözleşmesi

Bir türün `Equals` metodunu ezdiğinizde yalnızca "iki nesne ne zaman eşittir?" sorusunu cevaplamazsınız, bir sözleşmeyi de kabul edersiniz. Eşitlik sözleşmesi (**equality contract**), `Equals`'ı çağıran her kodun güvendiği kurallardır. Microsoft'un `Object.Equals` belgesi, `x`, `y` ve `z` `null` olmayan nesneler olmak üzere, her `Equals` uygulamasından şunları ister:

| Kural | Anlamı |
| --- | --- |
| Yansıyan (reflexive) | `x.Equals(x)` her zaman `true` döner. |
| Simetrik (symmetric) | `x.Equals(y)` ile `y.Equals(x)` aynı sonucu verir. |
| Geçişli (transitive) | `x.Equals(y)` ve `y.Equals(z)` `true` ise `x.Equals(z)` de `true` döner. |
| Tutarlı (consistent) | Nesneler değişmedikçe `x.Equals(y)` her çağrıda aynı sonucu verir. |
| `null` ile eşit değil | `x.Equals(null)` `false` döner. |

Belge iki kural daha ekler: `Equals` istisna fırlatmaz (`null` için `ArgumentNullException` değil, `false` döner) ve iki `NaN` değeri `Equals` ile karşılaştırıldığında `true` döner. İkincisinin nedeni aşağıda, kayan noktalı sayılar başlığında.

`List`, `HashSet`, `Dictionary` gibi koleksiyonlar ve `Distinct` gibi LINQ metotları bu kurallara körü körüne güvenir. Örneğin bir koleksiyonun `aranan.Equals(eleman)` mı yoksa `eleman.Equals(aranan)` mı çağırdığını bilmeniz gerekmez; simetrik bir eşitlikte bu fark etmez.

<OopObjectEqualityContractDiagram />

### Simetriyi bozan bir sınıf

Şehir adlarını büyük-küçük harf farkı gözetmeden karşılaştıran bir sarmalayıcı sınıf yazalım ve "kullanışlı olsun" diye `Equals`'ı sıradan `string`'leri de kabul edecek biçimde genişletelim:

```csharp
var kod = new HarfDuyarsizMetin("Ankara");
string duz = "ankara";

Console.WriteLine(kod.Equals(duz));                        // → True
Console.WriteLine(duz.Equals(kod));                        // → False
Console.WriteLine(new List<object> { kod }.Contains(duz)); // → True
Console.WriteLine(new List<object> { duz }.Contains(kod)); // → False

sealed class HarfDuyarsizMetin(string deger)
{
    public string Deger { get; } = deger;

    public override bool Equals(object? obj) => obj switch
    {
        HarfDuyarsizMetin diger => string.Equals(Deger, diger.Deger, StringComparison.OrdinalIgnoreCase),
        string metin => string.Equals(Deger, metin, StringComparison.OrdinalIgnoreCase),
        _ => false
    };
    public override int GetHashCode() => StringComparer.OrdinalIgnoreCase.GetHashCode(Deger);
}
```

`kod.Equals(duz)` `True`, `duz.Equals(kod)` `False` döndü. `HarfDuyarsizMetin` `string`'i tanıyor, ama `string` `HarfDuyarsizMetin`'i tanımıyor ve tanıyamaz: `string`'in `Equals`'ı yalnızca başka bir `string`'le eşit olabilir. Son iki satır sorunun nereye vardığını gösteriyor: Aynı iki değer için `Contains` bir listede `True`, ötekinde `False` döndü. Sonuç, hangi nesnenin listede durduğuna bağlı. Bu tür hatalar sessizdir ve yalnızca belli bir sırayla eklenen verilerde ortaya çıkar.

Çözüm, `Equals`'ı kendi türünüzle sınırlamaktır. Bir `HarfDuyarsizMetin`'i `string`'le karşılaştırmak isteyen kod bunu açıkça yazar: `string.Equals(kod.Deger, duz, StringComparison.OrdinalIgnoreCase)`. Bir koleksiyonun metinleri harf farkı gözetmeden karşılaştırması gerekiyorsa aşağıdaki eşitlik karşılaştırıcısı daha temiz bir yoldur.

::: warning Başka bir türle "eşit" olmaya çalışmayın
`Equals`'ı başka türlerin nesnelerini de kabul edecek biçimde genişletmek neredeyse her zaman simetriyi bozar, çünkü öteki tür sizin türünüzü tanımaz. `Equals(object? obj)` içinde yalnızca kendi türünüzü kabul edin, geri kalan her şey için `false` döndürün.
:::

## `IEquatable<T>`: türe özel eşitlik

`Object.Equals`'ın parametresi `object`'tir. Bunun iki bedeli vardır: Her çağrıda parametrenin türü denetlenip dönüştürülür, parametre bir değer türüyse (`struct`) de `object`'e çevrilirken kutulanır (**boxing**), yani heap'te yeni bir nesnenin içine kopyalanır.

`IEquatable<T>` arayüzünün tek metodu `bool Equals(T other)`'dır ve parametresi türün kendisidir. Microsoft'un belgesine göre `Dictionary<TKey,TValue>`, `List<T>` ve `LinkedList<T>` gibi genel koleksiyonlar `Contains`, `IndexOf`, `LastIndexOf` ve `Remove` metotlarında eşitliği bu arayüzle sınar. Seçimi `EqualityComparer<T>.Default` yapar: `T` arayüzü uyguluyorsa onu, uygulamıyorsa `Object.Equals`'ı kullanır. Farkı, yalnızca biri `IEquatable<T>`'yi uygulayan iki yapıyla ölçelim:

```csharp
var eski = Enumerable.Range(0, 1_000).Select(i => new EskiNokta(i, i)).ToList();
var yeni = Enumerable.Range(0, 1_000).Select(i => new YeniNokta(i, i)).ToList();

Olc("EskiNokta", () => eski.Contains(new EskiNokta(999, 999)));
Olc("YeniNokta", () => yeni.Contains(new YeniNokta(999, 999)));

static void Olc(string ad, Func<bool> arama)
{
    arama();
    long once = GC.GetAllocatedBytesForCurrentThread();
    bool bulundu = arama();
    Console.WriteLine($"{ad}: {bulundu}, {GC.GetAllocatedBytesForCurrentThread() - once} bayt");
}

readonly struct EskiNokta(int x, int y)
{
    public readonly int X = x, Y = y;
    public override bool Equals(object? obj) => obj is EskiNokta n && n.X == X && n.Y == Y;
    public override int GetHashCode() => HashCode.Combine(X, Y);
}

readonly struct YeniNokta(int x, int y) : IEquatable<YeniNokta>
{
    public readonly int X = x, Y = y;
    public bool Equals(YeniNokta n) => n.X == X && n.Y == Y;
    public override bool Equals(object? obj) => obj is YeniNokta n && Equals(n);
    public override int GetHashCode() => HashCode.Combine(X, Y);
}
```

```text
EskiNokta: True, 25464 bayt
YeniNokta: True, 0 bayt
```

`Olc`, aramayı bir kez ısınma için çalıştırır, ikincisini ölçer. Bin elemanlık listede `EskiNokta` araması yaklaşık 25 KB bellek ayırdı: Her karşılaştırmada aranan nokta `object`'e çevrilip kutulandı. `YeniNokta` araması tek bayt ayırmadı. Sayı bu sayfa için .NET 11 ile yapılan bir çalıştırmadan alındı. Kutulamanın genel koleksiyonlardaki bedeli [Genel sınıf](../03-class-structure/generic-class#deger-turleri-kutulanmaz) sayfasında da ölçüldü. Belge bu yüzden açık konuşur: Bir `struct` için her zaman `IEquatable<T>`'yi uygulayın ve `Equals(object)`'i de ezin.

## Dört üyeyi birlikte yazmak

Değer eşitliği olan bir sınıfta aynı soruyu cevaplayan dört yer vardır: `Equals(T?)`, `Equals(object?)`, `GetHashCode()` ve `==` ile `!=` operatörleri. Microsoft'un eşitlik belgesi bugün bunları elle yazmanın nadir olduğunu söyler: Değer eşitliği isteyen bir veri türü için `record` yazarsınız, derleyici hepsini tutarlı biçimde üretir. Tür bir kayıt olamıyorsa, örneğin kayıt olmayan bir sınıftan türemek zorundaysa, dört üye şöyle yazılır:

```csharp
var a = new Para(100m, "TRY");
var b = new Para(100m, "TRY");
Console.WriteLine(a == b);                           // → True
Console.WriteLine(a != new Para(100m, "EUR"));       // → True
Console.WriteLine(Equals((object)a, b));             // → True
Console.WriteLine(new HashSet<Para> { a, b }.Count); // → 1
Console.WriteLine(a.Equals(null));                   // → False
Para? yok = null;
Console.WriteLine(a == yok);                         // → False

sealed class Para(decimal tutar, string birim) : IEquatable<Para>
{
    public decimal Tutar { get; } = tutar;
    public string Birim { get; } = birim;
    public bool Equals(Para? diger)
    {
        if (diger is null) return false;
        if (ReferenceEquals(this, diger)) return true;
        return Tutar == diger.Tutar && Birim == diger.Birim;
    }
    public override bool Equals(object? obj) => Equals(obj as Para);
    public override int GetHashCode() => HashCode.Combine(Tutar, Birim);
    public static bool operator ==(Para? sol, Para? sag) => sol is null ? sag is null : sol.Equals(sag);
    public static bool operator !=(Para? sol, Para? sag) => !(sol == sag);
}
```

- **`Equals(Para?)` asıl işi yapar.** Önce `null`'ı eler, sonra aynı nesneyi `ReferenceEquals` ile kısa yoldan kabul eder, en sonda alanları karşılaştırır.
- **`Equals(object?)` işi devreder.** `obj as Para`, nesne başka bir türdeyse `null` üretir ve türe özel `Equals` `null` için `false` döner; iki metot farklı cevap veremez.
- **`GetHashCode` aynı alanları kullanır.** `HashCode.Combine` (.NET Core 2.1), verilen değerlerin karma kodlarını (**hash code**) tek bir sayıda birleştirir. En çok sekiz değer alır; daha fazlası için `Add` ve `ToHashCode` metotları vardır.
- **`==` `null`'ı kendisi ele alır,** çünkü `sol` `null`'ken `sol.Equals(...)` çağrılamaz. `!=` de `==`'nin tersi olarak yazıldı.
- **Sınıf `sealed`'dır.** Türetilebilen bir sınıfta `as Para` denetiminin neden yetmediği aşağıda, kalıtım başlığında.

Üyelerden birini unutursanız derleyici çoğu zaman uyarır. `Para1` yalnızca `Equals`'ı ezen, `Para2` yalnızca `==` ile `!=`'yi tanımlayan, `Para3` yalnızca `==`'yi tanımlayan üç sınıfın derleme çıktısı:

```text
error CS0216: The operator 'Para3.operator ==(Para3?, Para3?)' requires a matching operator '!=' to also be defined
warning CS0659: 'Para1' overrides Object.Equals(object o) but does not override Object.GetHashCode()
warning CS0660: 'Para2' defines operator == or operator != but does not override Object.Equals(object o)
warning CS0660: 'Para3' defines operator == or operator != but does not override Object.Equals(object o)
warning CS0661: 'Para2' defines operator == or operator != but does not override Object.GetHashCode()
warning CS0661: 'Para3' defines operator == or operator != but does not override Object.GetHashCode()
```

Eksik `!=` bir hatadır, ötekiler uyarıdır. `IEquatable<T>`'yi uygulayıp `Equals(object)`'i ezmeyi unutmak ise derleyici uyarısı vermez. Bunu CA1067 kod analizi kuralı yakalar, ama belgesine göre bu kural .NET 10 ve .NET 11'de varsayılan olarak yalnızca öneri düzeyindedir.

::: warning Karma kodunu kalıcı olarak saklamayın
`HashCode` belgesi karma kodlarını bir uygulama ayrıntısı olarak görmenizi ister; `HashCode` her işlemde rastgele bir tohumla (**seed**) başlar. `Console.WriteLine(HashCode.Combine(100m, "TRY"))` satırı bu sayfa için yapılan iki çalıştırmada `-85542705` ve `-749384524` yazdı; `"TRY".GetHashCode()` de iki çalıştırmada farklı çıktı. Karma kodunu bir dosyaya ya da veritabanına yazmayın; yalnızca aynı programın içindeki `HashSet` ve `Dictionary` için kullanın.
:::

## Karma kodunun kalitesi

Sözleşme karma koduna tek yönlü bir şart koyar: Eşit nesnelerin karma kodları eşit olmalıdır. Eşit olmayan nesnelerin karma kodlarının farklı olması gerekmez. Buna göre her nesne için `1` döndüren bir `GetHashCode` sözleşmeye uyar ve program doğru çalışır. Ama yavaş çalışır.

`HashSet` ve `Dictionary` nesneleri karma kodlarına göre kovalara (**bucket**) dağıtır. Bir nesneyi ararken önce karma kodundan kovayı bulur, sonra yalnızca o kovadaki nesneleri `Equals` ile karşılaştırır. Sabit bir karma kodunda bütün nesneler aynı kovaya düşer:

<OopObjectEqualityHashBucketsDiagram />

Farkı `Equals` çağrılarını sayarak görelim:

```csharp
foreach (bool sabit in new[] { false, true })
{
    Anahtar.SabitKarma = sabit;
    Anahtar.EqualsSayisi = 0;
    var saat = System.Diagnostics.Stopwatch.StartNew();
    var kume = new HashSet<Anahtar>();
    for (int i = 0; i < 5_000; i++)
        kume.Add(new Anahtar(i));
    Console.WriteLine($"{(sabit ? "sabit 1" : "HashCode.Combine"),-16}: {Anahtar.EqualsSayisi,8} Equals, {saat.ElapsedMilliseconds,2} ms");
}

sealed class Anahtar(int no) : IEquatable<Anahtar>
{
    public static bool SabitKarma;
    public static long EqualsSayisi;
    public int No { get; } = no;
    public bool Equals(Anahtar? diger)
    {
        EqualsSayisi++;
        return diger is not null && diger.No == No;
    }
    public override bool Equals(object? obj) => Equals(obj as Anahtar);
    public override int GetHashCode() => SabitKarma ? 1 : HashCode.Combine(No);
}
```

```text
HashCode.Combine:        0 Equals,  1 ms
sabit 1         : 12497500 Equals, 66 ms
```

İyi karma koduyla beş bin nesne eklemek tek bir `Equals` çağrısı gerektirmedi: `HashSet`, karma kodları farklı olan nesneleri hiç karşılaştırmaz. Sabit karma koduyla aynı iş 12.497.500 çağrı gerektirdi, yani 5.000 × 4.999 / 2: Her yeni eleman, kümede biriken bütün elemanlarla karşılaştırıldı. Eleman sayısı iki katına çıkınca çağrı sayısı yaklaşık dört katına çıkar. Süreler her çalıştırmada değişir (ikinci çalıştırmada 60 ms ölçüldü); çağrı sayısı ise hep aynıdır.

::: tip Akılda tutun
`GetHashCode`'a `Equals`'ın karşılaştırdığı alanları verin, başka hiçbir şeyi vermeyin. Eşitliğe katılmayan bir alan karma koduna girerse eşit nesneler farklı kovalara düşer; hiçbir alan girmezse bütün nesneler aynı kovaya düşer.
:::

## Eşitlik ve kalıtım

Kalıtım (**inheritance**), bir sınıfın başka bir sınıfın üyelerini alıp yenilerini eklemesidir ve Kalıtım bölümünde ayrıntılı ele alınacak. Burada yalnızca eşitliğe etkisine bakalım. `Nokta` ve ondan türeyip renk ekleyen `RenkliNokta`, `Equals`'ı `is` ile yazıyor:

```csharp
var nokta = new Nokta(1, 2);
var kirmizi = new RenkliNokta(1, 2, "kırmızı");
var mavi = new RenkliNokta(1, 2, "mavi");

Console.WriteLine(nokta.Equals(kirmizi)); // → True
Console.WriteLine(kirmizi.Equals(nokta)); // → False
Console.WriteLine(nokta.Equals(mavi));    // → True
Console.WriteLine(kirmizi.Equals(mavi));  // → False

class Nokta(int x, int y)
{
    public int X { get; } = x;
    public int Y { get; } = y;
    public override bool Equals(object? obj) => obj is Nokta n && n.X == X && n.Y == Y;
    public override int GetHashCode() => HashCode.Combine(X, Y);
}

class RenkliNokta(int x, int y, string renk) : Nokta(x, y)
{
    public string Renk { get; } = renk;
    public override bool Equals(object? obj) => obj is RenkliNokta r && base.Equals(r) && r.Renk == Renk;
    public override int GetHashCode() => HashCode.Combine(X, Y, Renk);
}
```

`obj is Nokta n` bir `RenkliNokta` için de doğrudur, çünkü her renkli nokta bir noktadır. `nokta` rengi bilmediği için onu karşılaştırmaz ve `True` der; `kirmizi` karşısındakinin de renkli olmasını ister ve `False` der. Simetri bozuldu. Karma kodları da tutmuyor: Eşit sayılan `nokta` ile `kirmizi`'den yalnızca biri rengi karma koduna katıyor.

Simetriyi düzeltmek için `RenkliNokta`'ya "karşımdaki düz bir noktaysa rengi boş ver" dersiniz (`obj switch` içinde `Nokta n => base.Equals(n)` kolu). Aynı program bu kez `True`, `True`, `True`, `False` yazar: Simetri düzelir, geçişlilik bozulur. Kırmızı nokta düz noktaya, düz nokta mavi noktaya eşittir, ama kırmızı nokta mavi noktaya eşit değildir. Alt sınıf eşitliğe katılan bir alan eklediğinde `is` ile yazılmış bir `Equals` sözleşmeyi bir yerden bozar.

### `is` yerine `GetType()`

`Object.Equals` belgesindeki örnek başka bir yol izler ve iki nesnenin çalışma zamanı türünü (**run-time type**) karşılaştırır. İki sınıfın `Equals`'ını şöyle değiştirelim; programın dört satırının hepsi bu kez `False` yazar:

```csharp
// Nokta içinde
public override bool Equals(object? obj) =>
    obj is not null && obj.GetType() == GetType() && obj is Nokta n && n.X == X && n.Y == Y;
// RenkliNokta içinde
public override bool Equals(object? obj) => base.Equals(obj) && ((RenkliNokta)obj!).Renk == Renk;
// Ana programın sonunda
Console.WriteLine(kirmizi.Equals(new RenkliNokta(1, 2, "kırmızı"))); // → True
```

`GetType()` değişkenin değil, nesnenin gerçek türünü verir. `Nokta` ile `RenkliNokta`'nın türleri farklı olduğu için iki yönde de `False` çıktı; aynı türden iki nesne ise yine değerlerine göre karşılaştırıldı. Bedeli şudur: Hiçbir alan eklemeyen bir alt sınıfın nesnesi bile aynı değerli bir `Nokta`'ya eşit olmaz. En basit yol, hiç türetilmeyecek bir sınıfı `sealed` yapmaktır; türetilemeyen bir sınıfta bu sorun doğmaz. `Para` sınıfının `sealed` olmasının nedeni budur.

### Kayıtlar: `EqualityContract`

Kayıtlar `GetType()` yolunu sizin yerinize uygular. Kayıt belgesine göre derleyici, kaydın türünü döndüren `EqualityContract` adında `protected` bir özellik üretir; türetilen her kayıt onu ezer ve üretilen `Equals` alanlardan önce bu türleri karşılaştırır:

```csharp
Nokta nokta = new Nokta(1, 2);
Nokta kirmizi = new RenkliNokta(1, 2, "kırmızı");
Nokta konum = new Konum(1, 2);

Console.WriteLine(nokta == kirmizi);         // → False
Console.WriteLine(kirmizi == nokta);         // → False
Console.WriteLine(nokta == konum);           // → False
Console.WriteLine(konum == new Konum(1, 2)); // → True
Console.WriteLine(konum.Sozlesme);           // → Konum

record Nokta(int X, int Y) { public Type Sozlesme => EqualityContract; }
record RenkliNokta(int X, int Y, string Renk) : Nokta(X, Y);
record Konum(int X, int Y) : Nokta(X, Y);
```

Üç değişkenin türü de `Nokta`, ama karşılaştırma nesnelerin gerçek türüne göre yapıldı. Hiçbir özellik eklemeyen `Konum` bile aynı değerli `Nokta`'ya eşit sayılmadı. `EqualityContract` dışarıdan okunamadığı için `Sozlesme` özelliği onu yalnızca göstermek amacıyla eklendi.

<OopObjectEqualityInheritanceDiagram />

::: tip Akılda tutun
Değer eşitliği olan bir sınıfı ya `sealed` yapın ya da `Equals`'ta `GetType()` ile çalışma zamanı türlerini karşılaştırın. Bir hiyerarşide değer eşitliği gerekiyorsa `record` kullanın; `EqualityContract` bunu sizin yerinize yapar.
:::

## Liste taşıyan kayıtta içerik eşitliği

Bir kaydın içindeki `List`'in kimliğiyle karşılaştırıldığını ve bu yüzden aynı şarkıları taşıyan iki kaydın eşit sayılmadığını [Kimlik](../02-core-concepts/identity#icinde-liste-tasıyan-kayıt) konusunda gördünüz. Microsoft'un eşitlik belgesi çözüm olarak `Equals`'ı kendiniz yazıp listeyi `SequenceEqual` ile karşılaştırmanızı önerir. Kayıt belgesine göre `Equals(R? other)` metodunu kendiniz yazabilirsiniz; yazarsanız `GetHashCode`'u da yazmalısınız:

```csharp
var sabah1 = new CalmaListesi("Sabah", ["Şarkı A", "Şarkı B"]);
var sabah2 = new CalmaListesi("Sabah", ["Şarkı A", "Şarkı B"]);
var ters = new CalmaListesi("Sabah", ["Şarkı B", "Şarkı A"]);
Console.WriteLine(sabah1 == sabah2);                                         // → True
Console.WriteLine(sabah1 == ters);                                           // → False
Console.WriteLine(new HashSet<CalmaListesi> { sabah1, sabah2, ters }.Count); // → 2

sealed record CalmaListesi(string Ad, List<string> Parcalar)
{
    public bool Equals(CalmaListesi? diger) =>
        diger is not null && Ad == diger.Ad && Parcalar.SequenceEqual(diger.Parcalar);
    public override int GetHashCode()
    {
        var karma = new HashCode();
        karma.Add(Ad);
        foreach (string parca in Parcalar)
            karma.Add(parca);
        return karma.ToHashCode();
    }
}
```

Derleyici `==`, `!=` ve `Equals(object?)` üyelerini yine kendisi üretti ve hepsi sizin `Equals`'ınızı çağırdı. `SequenceEqual` sırayı da karşılaştırdığı için ters sıralı liste eşit sayılmadı. Kayıt `sealed` olmasaydı metodu `virtual` yazmanız gerekirdi; derleyici aksi halde `error CS8872: 'CalmaListesi.Equals(CalmaListesi?)' must allow overriding because the containing record is not sealed.` hatası verir. Liste hala değiştirilebilir olduğu için bu kaydı bir kümedeyken değiştirmek [kümedeyken değişen anahtar](../02-core-concepts/identity#kumedeyken-degisen-anahtar) tuzağına düşürür.

## `IEqualityComparer<T>`: eşitliğe dışarıdan karar vermek

Bir türün `Equals`'ı onun genel eşitlik tanımıdır. Ama bazen yalnızca bir yerde farklı bir eşitlik gerekir: Bir etiket listesinde harf farkı önemsizdir, bir yoklama listesinde öğrencinin yalnızca numarası önemlidir. Bunun için türün `Equals`'ını değiştirmezsiniz; koleksiyona bir eşitlik karşılaştırıcısı (**equality comparer**) verirsiniz. `IEqualityComparer<T>` arayüzünün iki metodu vardır, `Equals(T, T)` ve `GetHashCode(T)`, ve `HashSet`, `Dictionary` ve `Distinct` gibi LINQ metotları onu kabul eder:

```csharp
var etiketler = new HashSet<string>(StringComparer.OrdinalIgnoreCase) { "CSharp", "csharp", "CSHARP" };
Console.WriteLine(etiketler.Count); // → 1

var noyaGore = EqualityComparer<Ogrenci>.Create((a, b) => a?.No == b?.No, o => o.No.GetHashCode());
List<Ogrenci> kayitlar = [new(101, "Ayşe"), new(102, "Mert"), new(101, "Ayşe Nur")];

Console.WriteLine(kayitlar.Distinct().Count());                    // → 3
Console.WriteLine(kayitlar.Distinct(noyaGore).Count());            // → 2
Console.WriteLine(new HashSet<Ogrenci>(kayitlar, noyaGore).Count); // → 2

record Ogrenci(int No, string Ad);
```

`StringComparer.OrdinalIgnoreCase` hazır bir karşılaştırıcıdır: Üç yazım kümede tek eleman oldu. Sıra numarasına göre (ordinal) ve kültüre duyarlı metin karşılaştırmanın farkı [Nesne karşılaştırma](./object-comparison) sayfasında anlatılıyor. `EqualityComparer<T>.Create` ise belgesine göre .NET 8'den beri vardır ve iki lambdadan bir karşılaştırıcı kurar. `Ogrenci` bir kayıt olduğu için varsayılan eşitlik bütün özelliklere bakar ve "Ayşe" ile "Ayşe Nur"u iki öğrenci sayar; numaraya göre karşılaştırıcı ikisini tek öğrenci sayar.

Karşılaştırıcının karma kodu da eşitliğiyle aynı alana, `No`'ya bakıyor. Belgeye göre ikinci lambdayı vermezseniz karşılaştırıcının `GetHashCode`'u `NotSupportedException` fırlatır ve karşılaştırıcı `HashSet` ya da `Dictionary` ile kullanılamaz. .NET 8'den önceki sürümlerde aynı işi `IEqualityComparer<T>`'yi uygulayan küçük bir sınıf görür. Karşılaştırıcı da eşitlik sözleşmesine uymak zorundadır.

::: tip Akılda tutun
Eşitlik bağlama göre değişiyorsa (bu listede harf farkı önemsiz, şu raporda yalnızca numara önemli), türün `Equals`'ını değiştirmeyin; o bağlamdaki koleksiyona bir eşitlik karşılaştırıcısı verin.
:::

## Kayan noktalı sayılar

`double` ve `float` değerleri ikili tabanda saklanır ve `0.1` gibi birçok ondalık sayı bu tabanda tam olarak gösterilemez:

```csharp
using System.Globalization;

double toplam = 0.1 + 0.2;
Console.WriteLine(toplam == 0.3);                                  // → False
Console.WriteLine(toplam.ToString(CultureInfo.InvariantCulture));  // → 0.30000000000000004
Console.WriteLine(Math.Abs(toplam - 0.3) < 1e-9);                  // → True
Console.WriteLine(0.1m + 0.2m == 0.3m);                            // → True

double olcum = Math.Sqrt(-1);
Console.WriteLine(olcum == double.NaN);                            // → False
Console.WriteLine(olcum.Equals(double.NaN));                       // → True
Console.WriteLine(double.IsNaN(olcum));                            // → True
Console.WriteLine(new List<double> { olcum }.Contains(double.NaN)); // → True
Console.WriteLine(new HashSet<double> { olcum, double.NaN }.Count); // → 1
```

- `0.1 + 0.2` tam olarak `0.3` değildir. İki `double`'ı `==` yerine bir toleransla karşılaştırın. `Double.Equals` belgesi sabit bir tolerans yerine değerlerin büyüklüğüne oranlı bir tolerans önerir ve `Double.Epsilon`'u tolerans olarak kullanmamanızı söyler. Para gibi ondalık değerler için `decimal` kullanın: `0.1m + 0.2m` tam olarak `0.3m`'dir.
- `Math.Sqrt(-1)` bir sayı değildir, `NaN`'dır (**Not a Number**). `==` operatörü kayan noktalı sayıların kuralını izler: `NaN` hiçbir değere, kendisine bile eşit değildir. Bu yüzden `olcum == double.NaN` her zaman `False` döner; `NaN`'ı `double.IsNaN` ile sınayın.
- `Equals` ise sözleşmeye uyar ve `NaN`'ı kendisine eşit sayar. Öyle olmasaydı eşitlik yansıyan olmazdı ve bir `NaN`, içinde durduğu listede bile bulunamazdı. `Contains` ve `HashSet` bu sayede `NaN`'ı doğru buldu.

::: warning Toleranslı karşılaştırma `Equals` olamaz
Toleranslı karşılaştırma geçişli değildir. `1e-9` toleransıyla `0` ile `0.6e-9` "eşittir", `0.6e-9` ile `1.2e-9` "eşittir", ama `0` ile `1.2e-9` eşit değildir; bunu deneyen küçük bir program `True`, `True`, `False` yazdı. Böyle bir karşılaştırmayı `Equals`'a ya da bir karşılaştırıcıya koyarsanız sözleşme bozulur ve tutarlı bir karma kodu yazmanın yolu kalmaz. Toleransı, karşılaştırmayı yaptığınız yerde açıkça kullanın.
:::

## Diğer dillerde eşitlik

### Java

Java'nın `Object.equals` belgesi aynı sözleşmeyi yansıyan, simetrik, geçişli ve tutarlı kurallarıyla yazar ve `equals` ezildiğinde `hashCode`'un da ezilmesini ister. Nesneler için `==` her zaman kimliği karşılaştırır ve ezilemez:

```java
public class Esitlik {
    record Nokta(int x, int y) { }

    public static void main(String[] args) {
        Integer a = 127, b = 127;
        Integer c = 128, d = 128;
        System.out.println(a == b);                                       // → true
        System.out.println(c == d);                                       // → false
        System.out.println(c.equals(d));                                  // → true
        System.out.println("kitap" == new String("kitap"));               // → false
        System.out.println(new Nokta(1, 2).equals(new Nokta(1, 2)));      // → true
    }
}
```

İlk iki satır Java'nın en bilinen tuzağıdır. `Integer a = 127`, bir `int`'i `Integer` nesnesine kutular. Java Dil Belirtimi (§5.1.7), -128 ile 127 arasındaki sabitlerin kutulanmasında hep aynı nesnenin verilmesini şart koşar; bu yüzden `a == b` `true` döndü. 128 bu aralığın dışındadır ve bu çalıştırmada iki ayrı nesne oluştu. Küçük sayılarla yazılan testler geçer, gerçek verilerle program bozulur: Sayı nesnelerini ve metinleri her zaman `equals` ile karşılaştırın. Java 16 ile gelen `record` ise `equals` ve `hashCode` üretir; belgesine göre karşılaştırılan nesnenin aynı kayıt sınıfından olmasını da ister.

### Python

Python'da `==` operatörü `__eq__` metodunu çağırır ve varsayılan `__eq__` kimliği (`is`) karşılaştırır. Python'ın belgesine göre `__eq__`'yu ezip `__hash__`'i tanımlamayan bir sınıfın `__hash__`'i kendiliğinden `None` olur:

```python
class Para:
    def __init__(self, tutar, birim):
        self.tutar, self.birim = tutar, birim

    def __eq__(self, diger):
        if not isinstance(diger, Para):
            return NotImplemented
        return (self.tutar, self.birim) == (diger.tutar, diger.birim)

a, b = Para(100, "TRY"), Para(100, "TRY")
print(a == b, a is b, Para.__hash__)
print({a, b})
```

```text
True False None
Traceback (most recent call last):
  File "esitlik.py", line 12, in <module>
    print({a, b})
          ^^^^^^
TypeError: cannot use 'Para' as a set element (unhashable type: 'Para')
```

Mesaj Python 3.15'ten alındı; Python 3.10 gibi eski sürümler yalnızca `TypeError: unhashable type: 'Para'` yazar. Python burada C#'tan katıdır: `__hash__`'i unutmak bir uyarı değil, nesneyi kümeye koyduğunuz anda bir hatadır. Belge çözümü de söyler: Eşitliğe katılan alanları bir demete koyup demetin karma kodunu döndürün, `def __hash__(self): return hash((self.tutar, self.birim))`.

`__eq__`'nun başka bir türle karşılaşınca `False` değil `NotImplemented` döndürmesi bilinçlidir: Python bu durumda öteki nesnenin `__eq__`'suna sorar, ikisi de cevap vermezse `is`'e düşer. Simetriyi bozan sarmalayıcının Python'a çevrilmiş hali bu yüzden `kod == "ankara"` ve `"ankara" == kod` için ikisinde de `True` verdi: `str`'nin `__eq__`'su `NotImplemented` döndürünce Python ters yönü denedi. `is` ise ezilemez ve yalnızca kimliğe bakar; `x is None` yazılmasının nedeni budur. `@dataclass` `__eq__`'yu sizin için üretir, `frozen=True` ile `__hash__`'i de ([Nesne dondurma](./object-freezing)).

### JavaScript

JavaScript'te eşitliği ezmenin yolu yoktur: `===` ve `==` bir sınıf tarafından değiştirilemez ve nesneler için kimliği karşılaştırır. Aşağıdaki program Node.js 24 ile `.mjs` dosyası olarak çalıştırıldı:

```javascript
import { isDeepStrictEqual } from 'node:util';

const a = { x: 1, y: 2 };
const b = { x: 1, y: 2 };
console.log(a === b, a === a, isDeepStrictEqual(a, b)); // → false true true
console.log(NaN === NaN, Object.is(NaN, NaN));          // → false true
console.log(0 === -0, Object.is(0, -0));                // → true false
console.log(new Set([a, b, NaN, NaN]).size);            // → 3
```

Aynı yapıdaki iki nesne `===` ile eşit değildir. Yapısal karşılaştırma için Node.js'in `util.isDeepStrictEqual` fonksiyonu (Node.js 9.0.0) kullanılabilir. `Object.is`, MDN'e göre `===`'den yalnızca iki noktada ayrılır: `NaN`'ı kendisine eşit, `+0` ile `-0`'ı farklı sayar. `Set` ve `Map` anahtarları SameValueZero kuralıyla karşılaştırır: `NaN` bir kez sayılır, ama aynı değerli iki nesne iki ayrı anahtardır. Bir değer nesnesini `Map` anahtarı yapmak isteyen kod bu yüzden çoğu zaman ondan bir metin anahtar üretir.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| eşitlik sözleşmesi | equality contract | `Equals`'ı çağıran her kodun güvendiği kurallar. |
| yansıyan, simetrik, geçişli | reflexive, symmetric, transitive | Sözleşmenin üç kuralı: her nesne kendisine eşittir, eşitlik iki yönde aynıdır, eşitlik zincirleme aktarılır. |
| karma kodu | hash code | Eşit nesneler için eşit olan, koleksiyonların nesneleri kovalara dağıtmak için kullandığı sayı. |
| kova | bucket | Bir karma tablosunda nesnelerin karma kodlarına göre yerleştirildiği bölme. |
| kutulama | boxing | Bir değer türünün `object` olarak kullanılmak için heap'te bir nesneye kopyalanması. |
| çalışma zamanı türü | run-time type | Nesnenin, değişkenin türünden bağımsız gerçek türü; `GetType()` ile alınır. |
| eşitlik karşılaştırıcısı | equality comparer | Eşitliği türün dışından tanımlayan nesne (`IEqualityComparer<T>`). |
| NaN | Not a Number | Tanımsız bir kayan noktalı işlemin sonucu; `==` ile kendisine bile eşit değildir. |

## Özet

::: tip Özet
- `Equals` bir sözleşmedir: yansıyan, simetrik, geçişli ve tutarlı olmalı, `null` için `false` dönmeli, istisna fırlatmamalıdır. Koleksiyonlar bu kurallara güvenir.
- Başka bir türle "eşit" olmaya çalışan `Equals` simetriyi bozar ve `Contains`'in sonucu karşılaştırmanın yönüne bağlı hale gelir.
- `IEquatable<T>` türe özel `Equals` sağlar ve `struct`'larda kutulamayı önler; `EqualityComparer<T>.Default` ve genel koleksiyonlar onu kullanır.
- `Equals(T?)`, `Equals(object?)`, `GetHashCode`, `==` ve `!=` aynı cevabı vermelidir; değer eşitliği için önce `record`'u düşünün. Sabit bir karma kodu doğrudur ama `HashSet`'i liste aramasına çevirir.
- Alt sınıf eşitliğe yeni bir alan eklediğinde `is` ile yazılmış `Equals` simetriyi ya da geçişliliği bozar. Sınıfı `sealed` yapın, `GetType()` karşılaştırın ya da `EqualityContract` kullanan bir `record` seçin.
- `IEqualityComparer<T>` eşitliği bir koleksiyon ya da sorgu için dışarıdan tanımlar; `EqualityComparer<T>.Create` (.NET 8) onu iki lambdayla kurar.
- `double`'larda `==` yerine tolerans kullanın, ama toleransı `Equals`'a koymayın. `NaN == NaN` `false`'tur, `NaN.Equals(NaN)` `true`'dur.
- Java'da kutulanmış sayıları `equals` ile karşılaştırın; Python'da `__eq__` yazınca `__hash__` `None` olur; JavaScript'te nesne eşitliği yalnızca kimliktir.
:::

## Kaynaklar

- [Microsoft Learn: Object.Equals Method](https://learn.microsoft.com/en-us/dotnet/api/system.object.equals)
- [Microsoft Learn: C# Equality comparisons](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/expressions/equality)
- [Microsoft Learn: `IEquatable<T>` Interface](https://learn.microsoft.com/en-us/dotnet/api/system.iequatable-1)
- [Microsoft Learn: `EqualityComparer<T>.Default` Property](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.equalitycomparer-1.default)
- [Microsoft Learn: `EqualityComparer<T>.Create` Method](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.equalitycomparer-1.create)
- [Microsoft Learn: HashCode Struct](https://learn.microsoft.com/en-us/dotnet/api/system.hashcode)
- [Microsoft Learn: Records (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/record)
- [Microsoft Learn: Double.Equals Method](https://learn.microsoft.com/en-us/dotnet/api/system.double.equals)
- [Microsoft Learn: CA1067, Override Equals when implementing IEquatable](https://learn.microsoft.com/en-us/dotnet/fundamentals/code-analysis/quality-rules/ca1067)
- [Java SE 21: Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)
- [Java SE 21: Record](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Record.html)
- [The Java Language Specification, Java SE 21: Conversions and Contexts](https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html)
- [Python: Data model](https://docs.python.org/3/reference/datamodel.html)
- [MDN: Equality comparisons and sameness](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness)
- [Node.js: util](https://nodejs.org/api/util.html)
