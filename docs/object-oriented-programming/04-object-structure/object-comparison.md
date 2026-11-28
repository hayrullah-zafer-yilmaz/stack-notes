---
title: Nesne karşılaştırma (Object Comparison)
description: IComparable ve CompareTo sözleşmesi, a - b taşması, IComparer ve Comparer.Create, birden çok anahtarla sıralama, kararlı sıralama, SortedSet ve Equals tutarlılığı, null'ın yeri, IComparisonOperators, kültüre duyarlı metin karşılaştırma, Türkçedeki İ sorunu ve Java, Python ve JavaScript'te sıralama.
---

# Nesne karşılaştırma (Object Comparison)

[Nesne eşitliği](./object-equality) "bu iki nesne aynı değerde mi?" sorusunu cevapladı. Sıralama başka bir soru sorar: "Hangisi önce gelir?". [Genel sınıf](../03-class-structure/generic-class#kısıtlar-tur-argumanından-ne-beklendigi) konusunda `where T : IComparable<T>` kısıtını ve `CompareTo` çağrısını gördünüz. Bu sayfa o metodun sözleşmesine, sırayı türün dışından vermenin yollarına ve metin karşılaştırmanın neden ayrı bir konu olduğuna bakar.

::: info Bu konuda
- `IComparable<T>.CompareTo`: sonucun büyüklüğü değil, işareti; `a - b` taşması
- Sıralaması olmayan nesneler, kayıtlar ve demetler
- `IComparer<T>`, `Comparer<T>.Create` ve birden çok anahtarla sıralama
- Kararlı ve kararsız sıralama
- `CompareTo` ile `Equals` tutarlılığı: `SortedSet<T>`
- `null`'ın yeri ve `IComparisonOperators` (C# 11)
- Metin karşılaştırma: sıra numarasına göre ve kültüre duyarlı, Türkçedeki İ
- Java, Python ve JavaScript'te sıralama
:::

## `IComparable<T>`: nesnenin kendi sırası

Bir türün doğal sırası (**natural order**), türün kendisinin söylediği sıradır: Sayılar küçükten büyüğe, tarihler eskiden yeniye dizilir. C#'ta bir tür bu sırayı `IComparable<T>` arayüzünü uygulayarak bildirir. Arayüzün tek metodu `CompareTo`'dur ve bir `int` döndürür. Belgeye göre bu sayının yalnızca işareti anlamlıdır:

| `x.CompareTo(y)` | Anlamı |
| --- | --- |
| Sıfırdan küçük | `x`, sıralamada `y`'den önce gelir. |
| Sıfır | `x` ile `y` sıralamada aynı yerdedir. |
| Sıfırdan büyük | `x`, `y`'den sonra gelir. |

Bir yazılım sürümü, sırası metninden farklı olan iyi bir örnektir. "1.10" metin olarak "1.2"'den önce gelir, ama sürüm olarak sonra:

```csharp
List<Surum> surumler = [new(2, 0), new(1, 10), new(1, 2)];
surumler.Sort();
Console.WriteLine(string.Join(", ", surumler));                 // → 1.2, 1.10, 2.0
Console.WriteLine(new Surum(1, 2).CompareTo(new Surum(1, 10))); // → -1
Console.WriteLine(5.CompareTo(3));                              // → 1

sealed class Surum(int ana, int alt) : IComparable<Surum>
{
    public int Ana { get; } = ana;
    public int Alt { get; } = alt;
    public int CompareTo(Surum? diger)
    {
        if (diger is null) return 1;
        int sonuc = Ana.CompareTo(diger.Ana);
        return sonuc != 0 ? sonuc : Alt.CompareTo(diger.Alt);
    }
    public override string ToString() => $"{Ana}.{Alt}";
}
```

Karşılaştırıcı verilmeyen `List<T>.Sort()`, `Comparer<T>.Default`'u kullanır; o da türün `IComparable<T>` uygulamasını bulup `CompareTo`'yu çağırır. `CompareTo` önce ana sürümü karşılaştırır, eşitlikte alt sürüme geçer. Sözlükteki sıralama da böyledir: İlk harfler eşitse ikinciye bakılır.

`-1` ve `1` sonuçları bir alışkanlıktır, sözleşme değildir. Başka bir tür `-5` ya da `42` döndürebilir ve yine sözleşmeye uyar. Bu yüzden çağıran kod `CompareTo(...) == -1` değil, `CompareTo(...) < 0` yazar.

Belgenin uygulayıcılara notları, [eşitlik sözleşmesinin](./object-equality#esitlik-sozlesmesi) sıralamadaki karşılığını verir: `A.CompareTo(A)` sıfır döner. `A.CompareTo(B)` sıfırsa `B.CompareTo(A)` da sıfırdır, sıfır değilse ters işaretlidir. `A.CompareTo(B)` ile `B.CompareTo(C)` aynı işaretliyse (ya da ikisi de sıfırsa) `A.CompareTo(C)` de o işarettedir; bu, geçişliliktir.

### Farkı döndürmek: `a - b`

Sayısal bir alana göre karşılaştırırken `CompareTo` yerine iki değerin farkını döndürmek cazip gelir: Fark negatifse ilki küçüktür, pozitifse büyüktür. `int` için bu yanlıştır:

```csharp
List<int> sayilar = [5, int.MinValue, 1, -3];

var hatali = new List<int>(sayilar);
hatali.Sort((a, b) => a - b);
Console.WriteLine(string.Join(", ", hatali)); // → 1, 5, -2147483648, -3

var dogru = new List<int>(sayilar);
dogru.Sort((a, b) => a.CompareTo(b));
Console.WriteLine(string.Join(", ", dogru));  // → -2147483648, -3, 1, 5

int enKucuk = int.MinValue;
Console.WriteLine(enKucuk - 5);               // → 2147483643
```

`int`, -2147483648 ile 2147483647 arasındaki sayıları tutar. Varsayılan derleme ayarlarında bu aralığı aşan bir işlem hata vermez: Sonuç aralığın öteki ucundan geri girer. Bu olaya taşma (**overflow**) denir. `int.MinValue - 5` bu yüzden büyük bir pozitif sayıdır ve karşılaştırıcı en küçük sayıyı 5'ten büyük ilan eder.

Daha kötüsü, karşılaştırıcı geçişliliğini yitirir. `-3 - 1` negatiftir, yani -3, 1'den önce gelir. `1 - int.MinValue` taşar ve negatif olur, yani 1, `int.MinValue`'dan önce gelir. `int.MinValue - (-3)` negatiftir, yani `int.MinValue`, -3'ten önce gelir. Üç sayı bir döngü oluşturur ve sonuç, sıralama algoritmasının hangi çiftleri hangi sırayla karşılaştırdığına kalır.

<OopObjectComparisonOverflowDiagram />

::: warning Karşılaştırıcıda fark döndürmeyin
`a - b` küçük değerlerle doğru çalışır ve çoğu testten geçer; yalnızca aralığın uçlarına yakın değerler geldiğinde bozulur. `a.CompareTo(b)` hem taşmaz hem de niyeti açıkça söyler. Aynı tuzak Java'da da vardır (aşağıda).
:::

## Sıralaması olmayan nesneler

Bir kayıt (`record`) eşitliği kendisi üretir, ama sıra üretmez: Derleyici kayda `Equals`, `GetHashCode` ve `==` yazar, `IComparable<T>` yazmaz. Böyle bir listeyi sıralamak derlenir, ama çalışırken patlar:

```csharp
List<Ogrenci> sinif = [new("Mert", 2.4), new("Ayşe", 3.6)];
sinif.Sort();

record Ogrenci(string Ad, double Ortalama);
```

```text
Unhandled exception. System.InvalidOperationException: Failed to compare two elements in the array.
 ---> System.ArgumentException: At least one object must implement IComparable.
```

`List<T>.Sort` belgesi bu durumu açıkça yazar: `Comparer<T>.Default` önce `IComparable<T>`'yi, sonra eski ve genel olmayan `IComparable`'ı arar; ikisini de bulamazsa `InvalidOperationException` fırlatır. Hata derleme anında değil, ilk karşılaştırmada gelir. Hangi sıranın doğal olduğu da belli değildir: Öğrenciler ada göre mi, ortalamaya göre mi dizilmeli? Bu soruyu bir sonraki başlıktaki karşılaştırıcılar cevaplar.

Demetler (**tuple**) ise sırayı bilir. `ValueTuple`, `IComparable<T>`'yi uygular ve elemanları soldan sağa karşılaştırır: İlk elemanlar eşitse ikinciye geçer. Bu yüzden `Surum`'un `CompareTo`'su tek satıra inebilir: `(Ana, Alt).CompareTo((diger.Ana, diger.Alt))`.

```csharp
Console.WriteLine((2, 7).CompareTo((2, 3)) > 0); // → True

List<(int Sinif, int No)> liste = [(2, 5), (1, 9), (2, 1), (1, 3)];
liste.Sort();
Console.WriteLine(string.Join(", ", liste));     // → (1, 3), (1, 9), (2, 1), (2, 5)
```

## `IComparer<T>`: sırayı dışarıdan vermek

`IComparable<T>` bir türe tek bir doğal sıra verir. Oysa aynı öğrenciler bir ekranda ada göre, başka bir ekranda ortalamaya göre dizilir; bazen de sıralamak istediğiniz tür sizin değildir. Karşılaştırıcı (**comparer**), sırayı türün dışında tanımlayan nesnedir. `IComparer<T>` arayüzünün `Compare(x, y)` metodu `CompareTo` ile aynı işaret kuralına uyar. Eşitlikteki [`IEqualityComparer<T>`](./object-equality#iequalitycomparer-t-esitlige-dısarıdan-karar-vermek) arayüzünün sıralamadaki karşılığıdır.

Birden çok anahtarla sıralamanın iki yolu vardır. LINQ'te `OrderBy` ilk anahtarı, `ThenBy` ve `ThenByDescending` sonrakileri verir. `List<T>.Sort` ise tek bir karşılaştırıcı ister; onu `Comparer<T>.Create` bir lambdadan kurar:

```csharp
using System.Globalization;

var tr = StringComparer.Create(new CultureInfo("tr-TR"), ignoreCase: false);

List<Ogrenci> ogrenciler = [new("Mert", "Fizik", 2.9), new("Ayşe", "Matematik", 3.6),
    new("Can", "Fizik", 3.4), new("Zeynep", "Matematik", 3.6), new("Ece", "Çevre", 3.1)];

var linq = ogrenciler.OrderBy(o => o.Bolum, tr).ThenByDescending(o => o.Ortalama);
Console.WriteLine(string.Join(", ", linq.Select(o => o.Ad)));       // → Ece, Can, Mert, Ayşe, Zeynep

var siralama = Comparer<Ogrenci>.Create((a, b) =>
{
    int sonuc = tr.Compare(a.Bolum, b.Bolum);
    return sonuc != 0 ? sonuc : b.Ortalama.CompareTo(a.Ortalama);
});

ogrenciler.Sort(siralama);
Console.WriteLine(string.Join(", ", ogrenciler.Select(o => o.Ad))); // → Ece, Can, Mert, Ayşe, Zeynep

record Ogrenci(string Ad, string Bolum, double Ortalama);
```

Bölüm adları Türkçe kültürle karşılaştırıldı ve Ece'nin bölümü "Çevre", "Fizik"'ten önce geldi; nedenini metin başlığında göreceksiniz. Fizik'te Can (3.4) Mert'in (2.9) önüne geçti. Zincirli karşılaştırıcı ilk anahtarda fark bulursa onu döndürür, bulamazsa sıradaki anahtara geçer. Azalan sıra için argümanların yeri değişti: `b.Ortalama.CompareTo(a.Ortalama)`.

::: tip Akılda tutun
- `IComparable<T>` türün tek ve doğal sırasıdır, türün içinde yazılır.
- `IComparer<T>` duruma göre değişen sıradır, türün dışında yazılır ve `Sort`, `OrderBy`, `SortedSet<T>` gibi API'lere verilir.
:::

## Kararlı ve kararsız sıralama

Ayşe ile Zeynep'in iki anahtarı da eşitti ve iki çıktıda da Ayşe önde kaldı. Bu bir garanti midir? Kararlı sıralama (**stable sort**), anahtarları eşit olan elemanların girdideki sırasını korur. .NET'in iki sıralama yolu bu noktada ayrılır:

- `List<T>.Sort` belgesi yöntemi açıkça kararsız (**unstable**) diye niteler: Eşit iki elemanın sırası korunmayabilir. Yöntem `Array.Sort`'u, o da iç gözlemli sıralamayı (**introspective sort**) kullanır: 16 ya da daha az elemanlık bölümlerde eklemeli sıralama (insertion sort), bölüm sayısı 2 log n'yi aşarsa yığın sıralaması (heapsort), öteki durumlarda hızlı sıralama (quicksort).
- `Enumerable.OrderBy` belgesi ise yöntemin kararlı sıraladığını söyler. Önceliği 1 ve 2 olan siparişlerde fark görünür:

```csharp
List<Siparis> Siparisler(int adet) =>
    Enumerable.Range(1, adet).Select(no => new Siparis(no, no % 3 == 0 ? 1 : 2)).ToList();

foreach (int adet in new[] { 16, 20 })
{
    var siparisler = Siparisler(adet);
    siparisler.Sort((a, b) => a.Oncelik.CompareTo(b.Oncelik));
    Console.WriteLine($"Sort, {adet}   : " + string.Join(" ", siparisler.Select(s => s.No)));
}

var linq = Siparisler(20).OrderBy(s => s.Oncelik);
Console.WriteLine("OrderBy, 20: " + string.Join(" ", linq.Select(s => s.No)));

record Siparis(int No, int Oncelik);
```

```text
Sort, 16   : 3 6 9 12 15 1 2 4 5 7 8 10 11 13 14 16
Sort, 20   : 18 3 6 15 9 12 1 17 16 14 13 10 19 8 7 5 4 2 11 20
OrderBy, 20: 3 6 9 12 15 18 1 2 4 5 7 8 10 11 13 14 16 17 19 20
```

16 siparişte `List<T>.Sort` sırayı korudu; liste, eklemeli sıralamanın kullanıldığı 16 elemanlık sınırın içindeydi. 20 siparişte hızlı sıralamanın bölümlemesi devreye girdi ve eşit öncelikli siparişler karıştı. `OrderBy` iki durumda da girdi sırasını korudu. Program her çalıştığında aynı sırayı üretir, ama bu belgenin verdiği bir söz değildir; başka bir .NET sürümü farklı bir sıra üretebilir.

<OopObjectComparisonStabilityDiagram />

::: warning Küçük listeyle yapılan test kararlılığı kanıtlamaz
Birkaç elemanlık bir test listesinde `List<T>.Sort` sırayı korur ve kod doğru görünür. Gerçek veride liste büyüyünce eşit anahtarlı kayıtların sırası değişir. Eşitlerin sırası önemliyse `OrderBy` kullanın ya da karşılaştırıcıya benzersiz bir son anahtar (`No` gibi) ekleyin.
:::

## `CompareTo` ile `Equals` tutarlılığı

Sıralı koleksiyonlar eşitliği `Equals`'a değil, karşılaştırıcıya sorar. `SortedSet<T>` için `Compare(x, y) == 0` "bu eleman zaten var" demektir; belgeye göre kümede yinelenen eleman bulunamaz. Yalnızca ortalamaya bakan bir karşılaştırıcı, ortalaması aynı iki farklı öğrenciyi tek eleman sayar:

```csharp
var ortalamaya = Comparer<Ogrenci>.Create((a, b) => a.Ortalama.CompareTo(b.Ortalama));
var kume = new SortedSet<Ogrenci>(ortalamaya);

Console.WriteLine(kume.Add(new Ogrenci(101, "Ayşe", 3.6)));   // → True
Console.WriteLine(kume.Add(new Ogrenci(102, "Mert", 2.9)));   // → True
Console.WriteLine(kume.Add(new Ogrenci(103, "Zeynep", 3.6))); // → False
Console.WriteLine(string.Join(", ", kume.Select(o => o.Ad))); // → Mert, Ayşe

var esitlikteNoya = Comparer<Ogrenci>.Create((a, b) =>
{
    int sonuc = a.Ortalama.CompareTo(b.Ortalama);
    return sonuc != 0 ? sonuc : a.No.CompareTo(b.No);
});
var kume2 = new SortedSet<Ogrenci>(esitlikteNoya) { new(101, "Ayşe", 3.6), new(102, "Mert", 2.9), new(103, "Zeynep", 3.6) };
Console.WriteLine(string.Join(", ", kume2.Select(o => o.Ad))); // → Mert, Ayşe, Zeynep

record Ogrenci(int No, string Ad, double Ortalama);
```

Kaydın eşitliğine göre Ayşe ile Zeynep farklı nesnelerdir, ama küme onlara hiç `Equals` sormadı. Düzeltme, eşitlikte benzersiz bir alana bakan son anahtardır. Karşılaştırıcının yalnızca `Equals` da `true` dediğinde sıfır döndürmesine "`Equals` ile tutarlı sıralama" denir; Java belgesi bu kavrama bir ad verir (aşağıda). Aynı karşılaştırıcıyla kurulan bir `SortedDictionary` ise ikinci anahtarda `Add` sırasında `ArgumentException` fırlatır: "An item with the same key has already been added."

::: warning `SortedSet<T>.Add` sessizce reddeder
`Add` istisna fırlatmaz, yalnızca `false` döndürür. Dönüş değerine bakmayan kod Zeynep'i fark etmeden kaybeder. Sıralı bir koleksiyona verdiğiniz karşılaştırıcı, farklı saydığınız iki nesne için asla sıfır döndürmemelidir.
:::

## `null`'ın yeri

`CompareTo` belgesi `null` için de bir kural koyar: Her nesne `null`'dan büyüktür ve iki `null` birbirine eşittir. `Surum.CompareTo`'nun `diger is null` olduğunda `1` döndürmesinin nedeni budur. Hazır karşılaştırıcılar da bu kurala uyar ve `null`'ları başa koyar:

```csharp
List<string?> adlar = ["Mert", null, "Ayşe"];
adlar.Sort(StringComparer.Ordinal);
Console.WriteLine(string.Join(", ", adlar.Select(a => a ?? "null"))); // → null, Ayşe, Mert

Console.WriteLine(Comparer<int?>.Default.Compare(null, -100)); // → -1
Console.WriteLine(new Surum(1, 0).CompareTo(null));            // → 1

List<Surum?> surumler = [new(2, 0), null, new(1, 0)];
surumler.Sort();
Console.WriteLine(string.Join(", ", surumler.Select(s => s?.ToString() ?? "null"))); // → null, 1.0, 2.0

record Surum(int Ana, int Alt) : IComparable<Surum>
{
    public int CompareTo(Surum? diger) => diger is null ? 1 : (Ana, Alt).CompareTo((diger.Ana, diger.Alt));
    public override string ToString() => $"{Ana}.{Alt}";
}
```

`null` bir nesne olmadığı için onun üzerinde `CompareTo` çağrılamaz. Listede `null` olduğu halde `Sort()` hata vermedi; `null` içeren çiftleri varsayılan karşılaştırıcı kendisi yerleştirdi. `int?` için de `null`, en küçük sayıdan bile küçüktür. `null`'ları sona almak isteyen kod bunu kendi karşılaştırıcısında açıkça yazmalıdır.

## Karşılaştırma operatörleri: `IComparisonOperators`

`IComparable<T>` uygulamak `<` ve `>` operatörlerini getirmez. `Surum` sınıfıyla `a < b` yazmak derlenmez:

```text
error CS0019: Operator '<' cannot be applied to operands of type 'Surum' and 'Surum'
```

Operatörleri türün kendisi tanımlamalıdır. .NET 7, genel matematik (**generic math**) için `System.Numerics` ad alanına operatör arayüzleri ekledi. C# 11'den beri arayüzler statik soyut üye, dolayısıyla operatör de tanımlayabilir. `IComparisonOperators<TSelf, TOther, TResult>` arayüzü `<`, `>`, `<=` ve `>=` operatörlerini tanımlar; `int`, `long`, `double` ve `decimal` gibi sayı türleri onu uygular. Bu arayüzle kısıtlanan genel bir metot hem sayılarla hem de operatörleri tanımlayan kendi türünüzle çalışır:

```csharp
using System.Numerics;

Console.WriteLine(Buyugu(3, 7));                             // → 7
Console.WriteLine(Buyugu(new Surum(1, 2), new Surum(1, 10))); // → Surum { Ana = 1, Alt = 10 }

static T Buyugu<T>(T x, T y) where T : IComparisonOperators<T, T, bool> => x > y ? x : y;

readonly record struct Surum(int Ana, int Alt) : IComparable<Surum>, IComparisonOperators<Surum, Surum, bool>
{
    public int CompareTo(Surum diger) => (Ana, Alt).CompareTo((diger.Ana, diger.Alt));
    public static bool operator <(Surum x, Surum y) => x.CompareTo(y) < 0;
    public static bool operator >(Surum x, Surum y) => x.CompareTo(y) > 0;
    public static bool operator <=(Surum x, Surum y) => x.CompareTo(y) <= 0;
    public static bool operator >=(Surum x, Surum y) => x.CompareTo(y) >= 0;
}
```

Arayüz `IEqualityOperators`'dan türediği için `==` ve `!=` de gerekir; `record struct` onları zaten ürettiği için yalnızca dört operatör yazıldı. Dört operatör de tek bir `CompareTo`'ya dayanır, böylece birbirleriyle çelişemezler. Operatör aşırı yüklemenin kuralları Çok Biçimlilik bölümünde ele alınacak.

## Metinleri karşılaştırmak

`string`'in `CompareTo`'su ve `StringComparison` almayan `string.Compare` aşırı yüklemeleri, belgeye göre geçerli kültürü (**current culture**) kullanır. Aynı program iki bilgisayarda iki farklı sıra üretebilir. Metin karşılaştırırken iki seçenekten birini açıkça seçin:

- Sıra numarasına göre (**ordinal**) karşılaştırma, karakterlerin sayısal kodlarını karşılaştırır. Hızlıdır ve hiçbir kültüre bağlı değildir, ama dil bilmez.
- Kültüre duyarlı (**culture-sensitive**) karşılaştırma, bir dilin alfabe ve harf kurallarını uygular.

```csharp
using System.Globalization;

string[] sehirler = ["izmir", "Çanakkale", "Ankara", "ısparta", "Bursa", "Iğdır", "İstanbul", "çorum"];
var turkce = StringComparer.Create(new CultureInfo("tr-TR"), ignoreCase: false);

Console.WriteLine("Ordinal  : " + string.Join(", ", sehirler.Order(StringComparer.Ordinal)));
Console.WriteLine("tr-TR    : " + string.Join(", ", sehirler.Order(turkce)));
Console.WriteLine("Invariant: " + string.Join(", ", sehirler.Order(StringComparer.InvariantCulture)));
```

```text
Ordinal  : Ankara, Bursa, Iğdır, izmir, Çanakkale, çorum, İstanbul, ısparta
tr-TR    : Ankara, Bursa, Çanakkale, çorum, Iğdır, ısparta, İstanbul, izmir
Invariant: Ankara, Bursa, Çanakkale, çorum, Iğdır, İstanbul, izmir, ısparta
```

`Order` (.NET 7), elemanların kendisine göre sıralayan LINQ metodudur. Sıra numarasına göre karşılaştırmada büyük harfler küçüklerden, İngilizce alfabedeki harfler Türkçeye özgü harflerden önce gelir. Türkçe kültür alfabeyi doğru uygular: Ç, C'den sonra; I, İ'den önce gelir. Değişmez kültür (**invariant culture**) hiçbir dile ait değildir; İ'yi noktalı bir I sayar ve ı'yı en sona koyar.

### Türkçedeki İ sorunu

Microsoft'un belgesi bu soruna "Turkish-I problem" der ve onu kültür hatalarının en bilinen örneği olarak anlatır. İngilizcede i'nin büyüğü I'dır. Türkçede ise i'nin büyüğü İ, ı'nın büyüğü I'dır:

```csharp
using System.Globalization;

var tr = new CultureInfo("tr-TR");
var inv = CultureInfo.InvariantCulture;

Console.WriteLine("title".ToUpper(tr));                         // → TİTLE
Console.WriteLine("TITLE".ToLower(tr));                         // → tıtle
Console.WriteLine("title".ToUpper(inv));                        // → TITLE
Console.WriteLine("ıİ".ToUpper(inv) + " " + "ıİ".ToLower(inv)); // → ıİ ıİ

Console.WriteLine(string.Compare("FILE", "file", tr, CompareOptions.IgnoreCase));  // → -1
Console.WriteLine(string.Compare("FILE", "file", inv, CompareOptions.IgnoreCase)); // → 0

string komut = "file";
Console.WriteLine(komut.ToUpper(tr) == "FILE");                              // → False
Console.WriteLine(komut.Equals("FILE", StringComparison.OrdinalIgnoreCase)); // → True
```

Türkçe kurallarla "FILE"'ın küçük hali "fıle"dir, bu yüzden büyük-küçük harf yok sayılsa bile "file"a eşit değildir. Değişmez kültürde ı ve İ hiçbir harfe dönüşmez.

<OopObjectComparisonTurkishIDiagram />

::: warning Tanımlayıcıları kültürle karşılaştırmayın
Bir komut adını, dosya uzantısını ya da protokol adını `ToUpper()` ile büyütüp karşılaştıran kod, geçerli kültürü Türkçe olan bir bilgisayarda yanlış sonuç verir. Belgedeki örnekte `path.StartsWith("FILE:", true, null)`, Türkçe kültürde "file:" için `false` döner; dosya adreslerini engellemeye çalışan bir güvenlik kontrolü böylece atlatılabilir. Doğrusu `StringComparison.OrdinalIgnoreCase`'tir.
:::

Microsoft'un önerisi, kültürden bağımsız metin eşleştirmede varsayılan olarak `StringComparison.Ordinal` ya da `OrdinalIgnoreCase` kullanmaktır. Belgedeki seçim tablosu kısaca şöyledir:

| Veri | `StringComparison` değeri |
| --- | --- |
| Büyük-küçük harfe duyarlı iç tanımlayıcılar, XML ve HTTP'deki tanımlayıcılar, güvenlik ayarları | `Ordinal` |
| Büyük-küçük harfe duyarsız tanımlayıcılar, dosya yolları, kayıt defteri anahtarları, ortam değişkenleri | `OrdinalIgnoreCase` |
| Kalıcı ve dile bağlı, sabit bir sırayla gösterilmesi gereken veri | `InvariantCulture` ya da `InvariantCultureIgnoreCase` |
| Kullanıcıya gösterilen veri, çoğu kullanıcı girdisi | `CurrentCulture` ya da `CurrentCultureIgnoreCase` |

::: tip Akılda tutun
- Metin karşılaştıran her çağrıda `StringComparison` ya da bir `StringComparer` verin; vermezseniz sonuç programın çalıştığı bilgisayara bağlı kalır.
- Türkçe bir listeyi doğru sıralamak için `StringComparer.Create(new CultureInfo("tr-TR"), ...)` gerekir; ne sıra numarası ne de değişmez kültür Türkçe alfabeyi bilir.
:::

## Diğer dillerde sıralama

### Java

Java'da doğal sıra `Comparable<T>.compareTo`, dışarıdan verilen sıra `Comparator<T>`'dır; C#'taki ikilinin aynısı. `Comparator.comparing` ve `thenComparing` (Java 8) birden çok anahtarı zincirler:

```java
import java.math.BigDecimal;
import java.util.*;

public class Siralama {
    record Ogrenci(String ad, String bolum, double ortalama) { }

    public static void main(String[] args) {
        List<Ogrenci> liste = new ArrayList<>(List.of(
            new Ogrenci("Mert", "Fizik", 2.9),
            new Ogrenci("Ayşe", "Matematik", 3.6),
            new Ogrenci("Can", "Fizik", 3.4)));
        liste.sort(Comparator.comparing(Ogrenci::bolum)
            .thenComparing(Ogrenci::ortalama, Comparator.reverseOrder()));
        System.out.println(liste.stream().map(Ogrenci::ad).toList()); // → [Can, Mert, Ayşe]

        System.out.println(Integer.MIN_VALUE - 1);                    // → 2147483647
        System.out.println(Integer.compare(Integer.MIN_VALUE, 1));    // → -1

        List<BigDecimal> tutarlar = List.of(new BigDecimal("4.0"), new BigDecimal("4.00"));
        System.out.println(new HashSet<>(tutarlar).size() + " " + new TreeSet<>(tutarlar).size()); // → 2 1
    }
}
```

`int` taşması Java'da da aynıdır; farkı değil `Integer.compare`'i döndürün. `Comparable` belgesi doğal sıranın `equals` ile tutarlı olmasını "kesinlikle önerir, ama zorunlu tutmaz" ve istisna olarak `BigDecimal`'ı verir: 4.0 ile 4.00 sayısal olarak eşit sıralanır, ama `equals` onları farklı sayar. Son satır bunun sonucudur: `HashSet` (`equals`'a bakar) iki eleman tutar, `TreeSet` (`compareTo`'ya bakar) bir eleman. `Comparator` belgesi, `equals` ile tutarsız bir sıranın sıralı kümede "tuhaf" davranacağını ve kümenin genel sözleşmesini bozacağını söyler.

### Python

Python sıralamada anahtar fonksiyonunu (**key function**) tercih eder: `sorted` ve `list.sort`, iki elemanı karşılaştıran bir fonksiyon değil, her elemandan bir anahtar üreten bir fonksiyon alır. Belgeye göre anahtar fonksiyonu her eleman için tam bir kez çağrılır ve sıralama her zaman kararlıdır.

```python
from functools import cmp_to_key, total_ordering

ogrenciler = [("Mert", "Fizik", 2.9), ("Ayşe", "Matematik", 3.6), ("Can", "Fizik", 3.4)]
print(sorted(ogrenciler, key=lambda o: (o[1], -o[2])))
ortalamaya = sorted(ogrenciler, key=lambda o: o[2], reverse=True)
print(sorted(ortalamaya, key=lambda o: o[1]) == sorted(ogrenciler, key=lambda o: (o[1], -o[2])))

@total_ordering
class Surum:
    def __init__(self, ana, alt):
        self.ana, self.alt = ana, alt
    def __eq__(self, diger):
        return (self.ana, self.alt) == (diger.ana, diger.alt)
    def __lt__(self, diger):
        return (self.ana, self.alt) < (diger.ana, diger.alt)
    def __repr__(self):
        return f"{self.ana}.{self.alt}"

print(sorted([Surum(2, 0), Surum(1, 10), Surum(1, 2)]))
print(Surum(1, 2) >= Surum(1, 10))
print(sorted([3, 1, 2], key=cmp_to_key(lambda a, b: b - a)))
```

```text
[('Can', 'Fizik', 3.4), ('Mert', 'Fizik', 2.9), ('Ayşe', 'Matematik', 3.6)]
True
[1.2, 1.10, 2.0]
False
[3, 2, 1]
```

- Demetler C#'taki gibi soldan sağa karşılaştırılır; `(bölüm, -ortalama)` anahtarı, ikincisi azalan iki anahtarlı bir sıra verir. İkinci satır kararlılığın bir kullanımıdır: Önce ikincil anahtara, sonra birincil anahtara göre sıralamak, iki anahtarlı tek sıralamayla aynı sonucu verir.
- Belgeye göre sıralama iki nesneyi `<` ile karşılaştırır, bu yüzden bir sınıfa sıra vermek için `__lt__` yeterlidir. `functools.total_ordering`, `__eq__` ve sıralama metotlarından biri yazıldığında öteki karşılaştırmaları (`>=` gibi) üretir; belge bunun daha yavaş çalıştığını da not eder.
- `functools.cmp_to_key` (Python 3.2), eski tarz bir karşılaştırma fonksiyonunu anahtar fonksiyonuna çevirir. Python tam sayıları taşmadığı için `b - a` burada güvenlidir.

### JavaScript

JavaScript'te nesnelerin doğal sırası yoktur; sıra her zaman `sort`'a verilen karşılaştırma fonksiyonudur. Aşağıdaki program Node.js 24 ile `.mjs` dosyası olarak çalıştırıldı:

```javascript
const sayilar = [10, 9, 1];
sayilar.sort();
console.log(sayilar);                           // → [ 1, 10, 9 ]
console.log(sayilar.toSorted((a, b) => a - b)); // → [ 1, 9, 10 ]
console.log(sayilar);                           // → [ 1, 10, 9 ]

const sehirler = ['izmir', 'Çanakkale', 'ısparta', 'Iğdır', 'İstanbul'];
console.log(sehirler.toSorted());
// → [ 'Iğdır', 'izmir', 'Çanakkale', 'İstanbul', 'ısparta' ]
const tr = new Intl.Collator('tr');
console.log(sehirler.toSorted(tr.compare));
// → [ 'Çanakkale', 'Iğdır', 'ısparta', 'İstanbul', 'izmir' ]
console.log(sehirler.toSorted((a, b) => a.localeCompare(b, 'tr')).join() === sehirler.toSorted(tr.compare).join()); // → true
console.log('title'.toLocaleUpperCase('tr'), 'title'.toUpperCase()); // → TİTLE TITLE
```

- MDN'e göre varsayılan sıralama elemanları metne çevirir ve UTF-16 kod birimlerini karşılaştırır; sayılar bile metin gibi dizilir, bu yüzden 10, 9'dan önce gelir.
- Karşılaştırma fonksiyonu C#'taki işaret kuralına uyar: Negatif sonuç `a`'yı öne, pozitif sonuç arkaya alır, sıfır ya da `NaN` eşit sayılır. JavaScript sayıları kayan noktalı olduğu için `a - b` `int` gibi taşıp işaret değiştirmez.
- `sort` diziyi yerinde değiştirir. `toSorted` (ES2023) ise yeni bir dizi döndürür ve özgün diziye dokunmaz. ES2019'dan beri belirtim `sort`'un kararlı olmasını şart koşar.
- `Intl.Collator('tr')` ve `localeCompare(b, 'tr')` dile duyarlı karşılaştırma yapar; C#'taki `StringComparer.Create(tr, ...)` ile aynı alfabe sırasını verdiler.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| doğal sıra | natural order | Türün `IComparable<T>` ile kendisinin söylediği sıra. |
| karşılaştırıcı | comparer | Sırayı türün dışından tanımlayan nesne (`IComparer<T>`). |
| taşma | overflow | Bir tam sayı işleminin sonucunun türün aralığını aşması; C#'ta varsayılan olarak sonuç öteki uçtan geri girer. |
| kararlı sıralama | stable sort | Anahtarları eşit elemanların girdideki sırasını koruyan sıralama. |
| sıra numarasına göre karşılaştırma | ordinal comparison | Karakter kodlarını dil kuralı uygulamadan karşılaştırmak. |
| kültüre duyarlı karşılaştırma | culture-sensitive comparison | Bir dilin alfabe ve harf kurallarıyla karşılaştırmak. |
| geçerli kültür, değişmez kültür | current culture, invariant culture | Programın çalıştığı ortamın kültürü; hiçbir dile ait olmayan sabit kültür. |
| genel matematik | generic math | .NET 7'deki, sayı ve operatörleri arayüzlerle genel koda açan yapı. |

## Özet

::: tip Özet
- `CompareTo` ve `Compare` bir işaret döndürür: Negatif önce, sıfır aynı yer, pozitif sonra. Sonucu `< 0` ve `> 0` ile okuyun, `-1` ve `1` beklemeyin.
- Karşılaştırıcıda `a - b` döndürmeyin; `int` taşar, sıra hem yanlış hem geçişsiz olur. `a.CompareTo(b)` kullanın.
- Kayıtlar sıra üretmez: `IComparable<T>` olmayan nesneleri `Sort()` ile sıralamak `InvalidOperationException` verir. Demetler ise elemanları soldan sağa karşılaştırır.
- `IComparer<T>` ve `Comparer<T>.Create` sırayı dışarıdan verir. Birden çok anahtar için LINQ'te `ThenBy`, karşılaştırıcıda ilk farkı döndüren bir zincir kullanın.
- `List<T>.Sort` kararsız, `OrderBy` kararlıdır. Eşitlerin sırası önemliyse `OrderBy` kullanın ya da benzersiz bir son anahtar ekleyin.
- `SortedSet<T>` sıfır döndüren karşılaştırmayı "aynı eleman" sayar ve `Add` sessizce `false` döndürür. Sıranızı `Equals` ile tutarlı tutun.
- `null` her nesneden küçüktür; operatörler için `IComparisonOperators` (C# 11, .NET 7) gerekir.
- Metinleri karşılaştırırken `StringComparison` ya da `StringComparer` verin: Tanımlayıcılar için `Ordinal`, Türkçe listeler için `tr-TR`. Türkçede i'nin büyüğü İ, I'nın küçüğü ı'dır.
- Java'da `Comparator.comparing(...).thenComparing(...)`, Python'da `key=` ve kararlı `sorted`, JavaScript'te karşılaştırma fonksiyonu, `Intl.Collator` ve `toSorted` aynı fikirleri uygular.
:::

## Kaynaklar

- [Microsoft Learn: `IComparable<T>.CompareTo` Method](https://learn.microsoft.com/en-us/dotnet/api/system.icomparable-1.compareto)
- [Microsoft Learn: `List<T>.Sort` Method](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.list-1.sort)
- [Microsoft Learn: Enumerable.OrderBy Method](https://learn.microsoft.com/en-us/dotnet/api/system.linq.enumerable.orderby)
- [Microsoft Learn: Enumerable.Order Method](https://learn.microsoft.com/en-us/dotnet/api/system.linq.enumerable.order)
- [Microsoft Learn: `Comparer<T>.Create` Method](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.comparer-1.create)
- [Microsoft Learn: `SortedSet<T>` Class](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.sortedset-1)
- [Microsoft Learn: `ValueTuple<T1,T2>.CompareTo` Method](https://learn.microsoft.com/en-us/dotnet/api/system.valuetuple-2.compareto)
- [Microsoft Learn: `IComparisonOperators<TSelf,TOther,TResult>` Interface](https://learn.microsoft.com/en-us/dotnet/api/system.numerics.icomparisonoperators-3)
- [Microsoft Learn: Generic math](https://learn.microsoft.com/en-us/dotnet/standard/generics/math)
- [Microsoft Learn: Best practices for comparing strings in .NET](https://learn.microsoft.com/en-us/dotnet/standard/base-types/best-practices-strings)
- [Java SE 21: Comparable](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Comparable.html)
- [Java SE 21: Comparator](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Comparator.html)
- [Python: Sorting Techniques](https://docs.python.org/3/howto/sorting.html)
- [Python: functools](https://docs.python.org/3/library/functools.html)
- [MDN: Array.prototype.sort()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)
- [MDN: Array.prototype.toSorted()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted)
- [MDN: Intl.Collator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator)
- [TC39: Finished Proposals](https://github.com/tc39/proposals/blob/main/finished-proposals.md)
