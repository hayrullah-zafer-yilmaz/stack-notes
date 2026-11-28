---
title: Değişmez sınıf (Immutable Class)
description: Oluşturulduktan sonra durumu değişmeyen sınıflar; değişmez bir sınıfın kuralları, yeni nesne döndüren metotlar, get, init, readonly ve required, kayıtlar ve with ifadesinin sığ kopyası, sığ değişmezlik tuzağı, ImmutableList ve dondurulmuş koleksiyonlar, readonly struct, faydalar ve bellek bedeli.
---

# Değişmez sınıf (Immutable Class)

Değişmez sınıf (**immutable class**), nesneleri oluşturulduktan sonra durumunu hiç değiştirmeyen sınıftır. Böyle bir nesneyi "değiştirmek" isteyen kod, eskisine dokunmaz; istediği farkla yeni bir nesne üretir. `string` bu sınıfların en tanıdık örneğidir.

[Durum](../02-core-concepts/state#degistirilebilir-ve-degismez-nesneler) konusunda değişmez nesneleri ve `with` ifadesini tanıdınız. Bu sayfa bir sınıfı değişmez yapmanın araçlarını sırayla ele alır, derleyicinin neyi garanti edip neyi size bıraktığını gösterir ve en sık düşülen tuzağı, yalnızca yüzeyde kalan sığ değişmezliği anlatır.

::: info Bu konuda
- Değişmez bir sınıfın kuralları
- "Değiştiren" metotlar yeni nesne döndürür
- C#'ın araçları: yalnızca `get`, `init`, `readonly`, `required`, `record`
- Kayıtlar ve `with`: sığ kopya ve atlanan doğrulama
- Sığ değişmezlik tuzağı ve çözümleri: kapıda kopyalamak, `ImmutableList`, dondurulmuş koleksiyonlar
- `readonly struct`
- Değişmezliğin faydaları ve bedeli
:::

## Değişmez bir sınıfın kuralları

Bir sınıfın değişmez olması için dört kural birlikte sağlanmalıdır:

1. **Bütün durum yapıcıda verilir ve orada doğrulanır.** Nesne geçerli olarak doğar; doğduktan sonra geçersiz hale gelmesinin bir yolu yoktur.
2. **Dışarıya yazma kapısı yoktur.** Özellikler yalnızca `get` (ya da `init`) içerir, alanlar `private readonly`'dir.
3. **"Değiştiren" metotlar yeni nesne döndürür.** Var olan nesnenin alanlarına dokunmazlar.
4. **İçerideki her şey de değişmezdir.** Alanların türleri de değişmez olmalıdır. Bu kural en kolay unutulanıdır ve aşağıda kendi başlığında anlatılıyor.

Bu kurallara uyan bir para sınıfı yazalım:

```csharp
var fiyat = new Para(100m, "TRY");
var kdvli = fiyat.Carp(1.20m);
var toplam = kdvli.Ekle(new Para(15m, "TRY"));

Console.WriteLine(fiyat);
Console.WriteLine(kdvli);
Console.WriteLine(toplam);

sealed class Para
{
    public decimal Tutar { get; }
    public string Birim { get; }

    public Para(decimal tutar, string birim)
    {
        ArgumentOutOfRangeException.ThrowIfNegative(tutar);
        ArgumentException.ThrowIfNullOrWhiteSpace(birim);
        Tutar = tutar;
        Birim = birim;
    }

    public Para Ekle(Para diger)
    {
        if (diger.Birim != Birim)
            throw new InvalidOperationException($"{Birim} ile {diger.Birim} toplanamaz.");
        return new Para(Tutar + diger.Tutar, Birim);
    }

    public Para Carp(decimal carpan) => new Para(Tutar * carpan, Birim);

    public override string ToString() => $"{Tutar:0.00} {Birim}";
}
```

```text
100,00 TRY
120,00 TRY
135,00 TRY
```

Kuralları sınıfta tek tek bulalım:

- Yapıcı negatif tutarı ve boş birimi reddeder. `Para` nesnesi geçersiz bir değerle hiç oluşamaz.
- `Tutar` ve `Birim` yalnızca `get` içerir. Değerlerini yalnızca yapıcı verebilir.
- `Carp` ve `Ekle` hesabın sonucunu yeni bir `Para` olarak döndürür. Programın son satırında bile `fiyat` hala 100 TRY'dir.
- `Tutar` bir `decimal`, `Birim` bir `string`'dir. İkisi de değişmezdir; içeride değiştirilebilecek başka bir şey yoktur.

Sınıfın başındaki `sealed`, kimsenin `Para`'dan türetip ona değiştirilebilir bir alan ekleyememesi içindir. Türetmenin sınıfın sözünü nasıl bozabileceği Kalıtım bölümünde ele alınacak; mühürlemenin kendisi [Mühürlü sınıf](./sealed-class) sayfasında.

Değişmezliği derleyici korur. `Console.WriteLine(toplam);` satırının altına `fiyat.Tutar = 50m;` eklerseniz:

```text
error CS0200: Property or indexer 'Para.Tutar' cannot be assigned to -- it is read only
```

<OopImmutableClassNewInstanceDiagram />

::: tip Akılda tutun
Değişmez bir sınıfta "değiştir" diye bir işlem yoktur, yalnızca "şu farkla yenisini üret" vardır. Her metot ya bir değer hesaplayıp döndürür ya da yeni bir nesne döndürür.
:::

## "Değiştiren" metotlar yeni nesne döndürür

.NET'in en çok kullanılan türlerinin birçoğu bu kurala göre yazılmıştır. Microsoft'un kod analizi belgesi bunu `string` için açıkça söyler: Metinler değişmezdir ve `String.ToUpper` gibi metotlar var olan metni değiştirmek yerine yeni bir metin döndürür. Bunu unutmak, yeni başlayanların en sık yaptığı hatalardan biridir:

```csharp
var ad = "ayşe";
ad.ToUpper();
Console.WriteLine(ad);

var teslim = new DateOnly(2026, 12, 4);
teslim.AddDays(3);
Console.WriteLine(teslim);

teslim = teslim.AddDays(3);
Console.WriteLine(teslim);
```

```text
ayşe
4.12.2026
7.12.2026
```

`ad.ToUpper()` büyük harfli yeni bir metin üretti, ama sonuç hiçbir değişkene atanmadığı için hemen kayboldu; `ad` hala küçük harfli. `teslim.AddDays(3)` da aynı şekilde yeni bir tarih üretti ve sonucu atılmadı. Ancak sonucu değişkene geri atadığınızda (`teslim = teslim.AddDays(3)`) değişken yeni tarihi gösterdi. Tarihin biçimi Türkçe bölge ayarından gelir.

::: warning Sonucu atılan çağrı hiçbir şey yapmaz
Değişmez bir türün `Ekle`, `AddDays`, `ToUpper`, `Trim` gibi metotlarını çağırıp sonucu kullanmamak, derleme hatası vermez. Bu program derlenirken de uyarı çıkmadı. .NET'in CA1806 kuralı ("Do not ignore method results") sonucu kullanılmayan `string` metotlarını yakalar, ama belgeye göre .NET 10 ve .NET 11'de varsayılan olarak yalnızca öneri düzeyinde açıktır. Değişmez bir türle çalışırken her çağrıda "sonucu nereye atıyorum?" diye sorun.
:::

Kendi değişmez sınıflarınızda metotların adını da bu bilgiyle seçin. `Para.Ekle`'nin bir `Para` döndürmesi, onu kullanan kişiye "bu metot yeni bir nesne verir" ipucunu verir. `void` dönen bir `Ekle` ise, değişmez bir sınıfta anlamsızdır.

## C#'ın araçları

C# bir sınıfı tek sözcükle değişmez yapmaz; her araç durumun bir parçasını kilitler. Araçların çoğu ikinci bölümde anlatıldı. Burada hangisinin neyi kilitlediğini yan yana görelim:

| Araç | Neyi kilitler? | Ne zaman yazılabilir? | Ayrıntı |
| --- | --- | --- | --- |
| `{ get; }` özellik | Özelliğin değerini | Yalnızca yapıcıda | [Özellik](../02-core-concepts/property#kimin-yazabilecegini-secmek) |
| `{ get; init; }` özellik (C# 9) | Özelliğin değerini | Yapıcıda, nesne başlatıcıda, `with` ifadesinde | [Nesne başlatma](../02-core-concepts/object-initialization#init-yalnızca-baslatma-sırasında) |
| `required` (C# 11) | Hiçbir şeyi; değer verilmesini zorunlu kılar | Nesne başlatıcıda | [Nesne başlatma](../02-core-concepts/object-initialization#required-baslatılması-zorunlu-uyeler) |
| `readonly` alan | Alandaki değeri ya da referansı | Başlatıcıda ve yapıcıda | [Alan](../02-core-concepts/field#readonly-alanlar) |
| Konumsal `record` (C# 9) | Özelliklerin değerini (`init` üretir) | Yapıcıda, nesne başlatıcıda ve `with` ile | [Durum](../02-core-concepts/state#degistirilebilir-ve-degismez-nesneler) |
| `readonly struct` (C# 7.2) | Yapının bütün alanlarını | Yapıcıda (ve varsa `init` ile) | Aşağıda |
| `ImmutableList<T>` ve benzerleri | Koleksiyonun içeriğini | Hiçbir zaman; her değişiklik yeni koleksiyon | Aşağıda |

Tablonun ilk beş satırı aynı sınırda durur: Bir özelliğin ya da alanın **neyi gösterdiğini** kilitlerler, gösterilen nesnenin **içini** kilitlemezler. Alanın türü `decimal` ya da `string` gibi değişmez bir türse fark yoktur. Türü bir liste ya da değiştirilebilir bir sınıfsa, kilit yalnızca yüzeydedir.

## Kayıtlar ve `with`

Konumsal bir `record`, değişmez bir veri sınıfı yazmanın en kısa yoludur: `record Adres(string Sehir)` yazdığınızda derleyici `init` özellikler, değer eşitliği ve `with` desteği üretir. Bu temel [Durum](../02-core-concepts/state) ve [Kimlik](../02-core-concepts/identity) konularında anlatıldı. Burada `with` ifadesinin iki inceliğine bakacağız.

### `with` sığ kopya üretir

Microsoft'un kayıt belgesi, `with` ifadesinin sonucunu sığ kopya (**shallow copy**) olarak tanımlar: Referans türündeki bir özellik için yalnızca referans kopyalanır, kopya ile asıl nesne aynı örneği paylaşır.

```csharp
var asil = new Siparis("S-1", ["Kalem"]);
var kopya = asil with { No = "S-2" };
kopya.Urunler.Add("Defter");

Console.WriteLine($"{asil.No}: {string.Join(", ", asil.Urunler)}");
Console.WriteLine($"{kopya.No}: {string.Join(", ", kopya.Urunler)}");
Console.WriteLine(ReferenceEquals(asil.Urunler, kopya.Urunler));

record Siparis(string No, List<string> Urunler);
```

```text
S-1: Kalem, Defter
S-2: Kalem, Defter
True
```

Defter yalnızca kopyaya eklendi, ama asıl siparişte de görünüyor. İki kaydın `Urunler` özelliği aynı `List` nesnesini gösteriyor (`ReferenceEquals` `True`). `with`, kaydın kendisini kopyaladı; içindeki listeyi kopyalamadı.

### `with` yapıcıdaki doğrulamayı atlar

Belgeye göre `with` ifadesi önce derleyicinin ürettiği kopyalama yapıcısını (**copy constructor**) çağırır, sonra yazdığınız özellikleri ayarlar. Sizin yazdığınız yapıcı bu yolda hiç çalışmaz. Doğrulamayı yapıcıya koyduysanız `with` onu sessizce atlar:

```csharp
var indirim = new Indirim(20);
var buyuk = indirim with { Yuzde = 150 };
Console.WriteLine(buyuk);

record Indirim
{
    public Indirim(int yuzde)
    {
        if (yuzde is < 0 or > 100)
            throw new ArgumentOutOfRangeException(nameof(yuzde));
        Yuzde = yuzde;
    }

    public int Yuzde { get; init; }
}
```

```text
Indirim { Yuzde = 150 }
```

`new Indirim(150)` reddedilirdi, ama `indirim with { Yuzde = 150 }` yüzde 150'lik bir indirim üretti. Çözüm, kuralı yapıcıdan alıp özelliğin `init` erişimcisine taşımaktır; hem yapıcı hem `with` o erişimciden geçer. C# 14 ile gelen `field` sözcüğü ([Özellik](../02-core-concepts/property) konusunda anlatıldı), bunu destek alanını elle yazmadan yapmayı sağlar:

```csharp
var indirim = new Indirim(20);
Console.WriteLine(indirim with { Yuzde = 35 });
var buyuk = indirim with { Yuzde = 150 };
Console.WriteLine(buyuk);

record Indirim
{
    public Indirim(int yuzde) => Yuzde = yuzde;

    public int Yuzde
    {
        get;
        init => field = value is >= 0 and <= 100
            ? value
            : throw new ArgumentOutOfRangeException(nameof(Yuzde), value, "Yüzde 0 ile 100 arasında olmalı.");
    }
}
```

```text
Indirim { Yuzde = 35 }
Unhandled exception. System.ArgumentOutOfRangeException: Yüzde 0 ile 100 arasında olmalı. (Parameter 'Yuzde')
Actual value was 150.
```

Geçerli bir `with` (yüzde 35) çalıştı, geçersiz olanı (yüzde 150) artık reddedildi. Yapıcı da değeri `Yuzde = yuzde` ataması üzerinden, yani aynı erişimciden geçirdiği için `new Indirim(150)` de aynı hatayı alır.

::: warning Kayıtlarda kuralı yapıcıya değil, `init` erişimcisine yazın
Bir `record`'un yapıcısındaki denetim, `with` ile üretilen kopyalarda çalışmaz. Bir özelliğin her zaman geçerli olması gerekiyorsa denetimi o özelliğin `init` erişimcisine koyun. Birden çok özelliği birlikte ilgilendiren bir kural varsa (başlangıç tarihi bitişten önce olmalı gibi), `with` desteği olmayan sıradan bir değişmez `class` daha güvenli bir seçimdir.
:::

## Sığ değişmezlik tuzağı

Değişmez görünen bir sınıfın en sık bozulduğu yer, içinde taşıdığı koleksiyondur. Bir takımı ve oyuncularını tutan, her yeri salt okunur görünen bir sınıf yazalım:

```csharp
var oyuncular = new List<string> { "Ayşe", "Mert" };
var takim = new Takim("Kartallar", oyuncular);
Console.WriteLine(takim);

oyuncular.Add("Davetsiz");
Console.WriteLine(takim);

((List<string>)takim.Oyuncular).Clear();
Console.WriteLine(takim);

sealed class Takim
{
    public string Ad { get; }
    public IReadOnlyList<string> Oyuncular { get; }

    public Takim(string ad, List<string> oyuncular)
    {
        Ad = ad;
        Oyuncular = oyuncular;
    }

    public override string ToString() => $"{Ad}: [{string.Join(", ", Oyuncular)}]";
}
```

```text
Kartallar: [Ayşe, Mert]
Kartallar: [Ayşe, Mert, Davetsiz]
Kartallar: []
```

`Takim`'in hiçbir `set`'i yok, `Oyuncular`'ın türü de `IReadOnlyList<string>`. Yine de takımın kadrosu iki kez değişti:

- **İçeri giren referans.** Yapıcı, çağıranın verdiği listeyi kopyalamadan sakladı. Çağıran o listeye hala sahip ve `oyuncular.Add("Davetsiz")` ile takımın kadrosunu değiştirdi. Bu bir takma ad (**aliasing**) sorunudur; [Referans](../02-core-concepts/reference#takma-adlar-aynı-nesneye-iki-referans) konusunda anlatıldı.
- **Dışarı çıkan referans.** `IReadOnlyList<string>` yalnızca bir arayüzdür. Arkasındaki nesne hala bir `List<string>`'dir ve dönüşümle (`(List<string>)`) ona ulaşan kod listeyi temizledi.

Microsoft'un kayıt belgesi bu durumu sığ değişmezlik (**shallow immutability**) olarak adlandırır: Başlatmadan sonra referans türündeki bir özelliğin referansı değiştirilemez, ama referansın gösterdiği veri değiştirilebilir. Aynı sorun [Alan](../02-core-concepts/field#readonly-degismezlik-demek-degildir) konusunda `readonly` alan için gösterildi.

<OopImmutableClassShallowDiagram />

### Çözüm: kapıda kopyalamak ve değişmez koleksiyon

Sorunu kökünden çözmenin yolu, koleksiyonu yapıcının kapısında değişmez bir koleksiyona kopyalamaktır. `System.Collections.Immutable` ad alanındaki `ImmutableList<T>`, belgesine göre değişmez bir listedir: `Add` ve `Remove` gibi metotlar var olan listeyi değiştirmez, değişikliği içeren yeni bir liste döndürür.

```csharp
using System.Collections.Immutable;

var oyuncular = new List<string> { "Ayşe", "Mert" };
var takim = new Takim("Kartallar", oyuncular);

oyuncular.Add("Davetsiz");
var yeniTakim = takim.OyuncuEkle("Can");

Console.WriteLine(takim);
Console.WriteLine(yeniTakim);

sealed class Takim
{
    public string Ad { get; }
    public ImmutableList<string> Oyuncular { get; }

    public Takim(string ad, IEnumerable<string> oyuncular)
    {
        Ad = ad;
        Oyuncular = oyuncular.ToImmutableList();
    }

    public Takim OyuncuEkle(string oyuncu) => new(Ad, Oyuncular.Add(oyuncu));

    public override string ToString() => $"{Ad}: [{string.Join(", ", Oyuncular)}]";
}
```

```text
Kartallar: [Ayşe, Mert]
Kartallar: [Ayşe, Mert, Can]
```

`ToImmutableList()` yapıcıda bir kopya aldı; çağıranın listesine sonradan eklenen "Davetsiz" takıma ulaşmadı. `Oyuncular` dışarı verildiğinde de güvenlidir: `ImmutableList<string>`'i değiştirmenin bir yolu yoktur, dönüştürülecek gizli bir `List` de yoktur. `OyuncuEkle`, `Para.Ekle` gibi yeni bir takım döndürür ve eski takım olduğu gibi kalır.

### Salt okunur görünüm değişmez değildir

`List<T>.AsReadOnly()` ile alınan görünüm (**read-only view**) ile değişmez bir koleksiyon aynı şey değildir. Görünüm, asıl listeye açılan bir penceredir; listeyi değiştirme yetkisi vermez, ama liste başka bir yoldan değişirse değişikliği gösterir:

```csharp
using System.Collections.Immutable;

var liste = new List<string> { "Ayşe" };
IReadOnlyList<string> gorunum = liste.AsReadOnly();
ImmutableList<string> anlikGoruntu = liste.ToImmutableList();

liste.Add("Mert");

Console.WriteLine($"Salt okunur görünüm : {gorunum.Count} eleman");
Console.WriteLine($"Değişmez liste      : {anlikGoruntu.Count} eleman");
```

```text
Salt okunur görünüm : 2 eleman
Değişmez liste      : 1 eleman
```

Görünüm, `liste`'ye eklenen elemanı gördü; değişmez liste ise kopyalandığı andaki haliyle kaldı. Bir görünüm "sen değiştiremezsin" der, değişmez bir koleksiyon "kimse değiştiremez" der. Değişmez bir sınıfta ikincisine ihtiyacınız vardır. Görünümü kullanacaksanız, arkasındaki listeyi kapıda kendiniz kopyalayın (`oyuncular.ToList().AsReadOnly()`), böylece o listeyi tutan başka kimse kalmaz.

### Dondurulmuş koleksiyonlar (.NET 8)

.NET 8 ile gelen `System.Collections.Frozen` ad alanı, belgesine göre hızlı arama ve dolaşma için iyileştirilmiş, değişmez ve salt okunur koleksiyonlar sunar: `FrozenDictionary<TKey, TValue>` ve `FrozenSet<T>`. Bir kez oluşturulup programın ömrü boyunca yalnızca okunacak tablolar için uygundurlar:

```csharp
using System.Collections.Frozen;

FrozenDictionary<string, string> iller = new Dictionary<string, string>
{
    ["06"] = "Ankara",
    ["34"] = "İstanbul",
    ["35"] = "İzmir"
}.ToFrozenDictionary();

Console.WriteLine(iller["35"]);
IDictionary<string, string> arayuz = iller;
arayuz.Add("01", "Adana");
```

```text
İzmir
Unhandled exception. System.NotSupportedException: Specified method is not supported.
```

`FrozenDictionary`'de `Add` diye bir metot yoktur; `iller.Add(...)` yazmak `error CS1061: 'FrozenDictionary<string, string>' does not contain a definition for 'Add' ...` hatasıyla derlenmez. Sözlüğü `IDictionary` arayüzü üzerinden değiştirmeye çalışan kod ise çalışma anında `NotSupportedException` alır. `ImmutableDictionary` ile farkı şudur: `ImmutableDictionary`'nin `Add` metodu değişikliği içeren yeni bir sözlük döndürür; `FrozenDictionary`'de böyle bir yol da yoktur, çünkü hiç değişmeyecek ve çok okunacak veri için tasarlanmıştır.

::: tip Akılda tutun
Değişmez bir sınıf, içine aldığı koleksiyonu kapıda kopyalar ve dışarıya değişmez bir koleksiyon olarak verir. `IReadOnlyList` bir sözleşmedir, değişmezlik garantisi değildir.
:::

## `readonly struct`

Yapılar (`struct`) değer türleridir: Atandıklarında ve metoda verildiklerinde bütünüyle kopyalanırlar ([Sınıf tabanlı programlama](../01-introduction/class-based-programming#c-ta-class-struct-ve-record)). Microsoft'un yapı belgesi bu yüzden yapıların değişmez tanımlanmasını önerir; .NET tasarım kılavuzu daha da açıktır: "DO NOT define mutable value types." Değiştirilebilir bir yapının neden olduğu sorunlar [Değiştirilebilir sınıf](./mutable-class) sayfasında gösteriliyor.

C# 7.2 (2017) ile gelen `readonly struct`, bu öneriyi derleyiciye denetletir. Yapı `readonly` ise bütün alanları `readonly`, bütün özellikleri yalnızca okunur ya da `init` olmak zorundadır:

```csharp
var olcum = new Sicaklik(21.5);
Console.WriteLine(olcum.Derece);

readonly struct Sicaklik
{
    public Sicaklik(double derece) => Derece = derece;

    public double Derece { get; }
    public int OlcumSayisi;
    public string Birim { get; set; }
}
```

```text
error CS8340: Instance fields of readonly structs must be readonly.
error CS8341: Auto-implemented instance properties in readonly structs must be readonly.
```

Sıradan bir yapıda bu iki satır sorunsuz derlenirdi. `readonly` sözcüğü "bu yapı değişmez" niyetini bir yorumdan derleyici kuralına çevirir.

C# 10 (2021) ile gelen `readonly record struct`, değer türü olan değişmez bir kayıttır. Belgeye göre konumsal özellikleri `record class`'taki gibi `init` olarak üretilir:

```csharp
var a = new Nokta(3, 4);
var b = a with { Y = 10 };
Console.WriteLine(a);
Console.WriteLine(b);
Console.WriteLine(a == new Nokta(3, 4));

readonly record struct Nokta(int X, int Y);
```

```text
Nokta { X = 3, Y = 4 }
Nokta { X = 3, Y = 10 }
True
```

Aynı dosyada `a.X = 5;` yazmak `error CS8852: Init-only property or indexer 'Nokta.X' can only be assigned in an object initializer, ...` hatasıyla reddedilir. Belgenin uyardığı sınır burada da geçerlidir: `readonly` bir yapının içindeki `List<T>` alanı başka bir listeyle değiştirilemez, ama listeye eleman eklenebilir.

## Faydaları ve bedeli

Değişmezliğin faydaları, tek bir gerçekten çıkar: Nesneyi kimse değiştiremez.

- **İş parçacığı güvenliği.** İki iş parçacığı aynı nesneyi aynı anda okuyabilir, çünkü hiçbiri yazmaz. `ImmutableList<T>` belgesi bunu tek cümleyle söyler: Bu tür değişmezdir, bu yüzden her zaman iş parçacığı güvenlidir.
- **Güvenli anahtarlar.** Karma kodu hesaplanan alanlar değişmediği için nesne bir `HashSet`'te ya da `Dictionary` anahtarında kaybolmaz. Değiştirilebilir bir anahtarın nasıl kaybolduğu [Kimlik](../02-core-concepts/identity#kumedeyken-degisen-anahtar) konusunda gösterildi. Microsoft'un kayıt belgesi de değişmezliğin, karma kodun aynı kalmasına güvendiğiniz durumlarda yararlı olduğunu söyler.
- **Savunmacı kopyaya gerek yok.** Değiştirilebilir bir nesneyi bir metottan dışarı veren sınıf, kimsenin onu bozmaması için kopyasını vermek zorundadır; değiştirilebilir bir nesneyi içeri alan sınıf da onu kopyalamalıdır. Değişmez bir nesne olduğu gibi paylaşılır: `Takim`'in `Ad`'ı bir `string`'dir ve kopyalanmadan saklanır.
- **Doğrulama bir kez yapılır.** Nesne yapıcıdan geçerli çıktıysa ömrü boyunca geçerlidir. [Durum](../02-core-concepts/state) konusundaki "önce denetle, sonra değiştir" kuralına gerek kalmaz, çünkü değiştirme yoktur.

Bedeli ise bellektir. Her "değişiklik" yeni bir nesne demektir. Bir listeye on bin eleman tek tek eklendiğinde ayrılan bellek, sayfa için yapılan bir ölçümde şöyle çıktı:

```csharp
using System.Collections.Immutable;

const int adet = 10_000;

long once = GC.GetAllocatedBytesForCurrentThread();
var liste = new List<int>();
for (int i = 0; i < adet; i++)
    liste.Add(i);
Console.WriteLine($"List<int>.Add             : {GC.GetAllocatedBytesForCurrentThread() - once,12:N0} bayt");

once = GC.GetAllocatedBytesForCurrentThread();
var degismez = ImmutableList<int>.Empty;
for (int i = 0; i < adet; i++)
    degismez = degismez.Add(i);
Console.WriteLine($"ImmutableList<int>.Add    : {GC.GetAllocatedBytesForCurrentThread() - once,12:N0} bayt");

once = GC.GetAllocatedBytesForCurrentThread();
var kurucu = ImmutableList.CreateBuilder<int>();
for (int i = 0; i < adet; i++)
    kurucu.Add(i);
var sonuc = kurucu.ToImmutable();
Console.WriteLine($"ImmutableList<int>.Builder: {GC.GetAllocatedBytesForCurrentThread() - once,12:N0} bayt");
```

```text
List<int>.Add             :      132.864 bayt
ImmutableList<int>.Add    :    6.653.688 bayt
ImmutableList<int>.Builder:      480.072 bayt
```

Değişmez listeye tek tek eklemek, değiştirilebilir listeye göre yaklaşık elli kat bellek ayırdı: Her `Add`, yeni bir liste sürümü üretti. Üçüncü satır yaygın çözümü gösteriyor: Toplu bir iş için değiştirilebilir bir kurucu (**builder**) kullanın, iş bitince sonucu tek seferde değişmez hale getirin. Değiştirilebilir yardımcıların bu rolü [Değiştirilebilir sınıf](./mutable-class) sayfasında anlatılıyor. Sayılar bu sayfa için .NET 11 ile yapılan çalıştırmadan alındı; başka sürümlerde farklı çıkabilir.

Değişmezlik her yerde doğru da değildir. Microsoft'un kayıt belgesi, değişmezliğin her veri senaryosuna uymadığını hatırlatır ve örnek olarak Entity Framework Core'un değişmez varlık türlerini güncellemeyi desteklemediğini söyler. Zaman içinde yaşayan ve değişen varlıklar (sipariş, hesap, müşteri) için doğru araç, değişikliği denetim altında tutan değiştirilebilir bir sınıftır. Nesneleri dondurmak ve kopyalamak [Nesne dondurma](../04-object-structure/object-freezing), [Sığ kopya](../04-object-structure/shallow-copy) ve [Derin kopya](../04-object-structure/deep-copy) konularında anlatılıyor.

::: tip Akılda tutun
Değer taşıyan küçük türleri (para, tarih aralığı, adres, koordinat) varsayılan olarak değişmez yazın. Kimliği olan ve yaşam döngüsü boyunca değişen nesneler için değiştirilebilir bir sınıf seçin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| değişmez sınıf | immutable class | Nesneleri oluşturulduktan sonra durumunu değiştirmeyen sınıf. |
| değiştirilebilir | mutable | Oluşturulduktan sonra durumu değişebilen. |
| yıkıcı olmayan değişiklik | nondestructive mutation | Nesneyi değiştirmek yerine farklı bir kopyasını üretmek (`with`). |
| sığ kopya | shallow copy | Nesnenin alanlarını kopyalayan, ama referansların gösterdiği nesneleri paylaşan kopya. |
| sığ değişmezlik | shallow immutability | Referansın değişmediği, ama gösterdiği nesnenin değişebildiği durum. |
| kopyalama yapıcısı | copy constructor | Aynı türden bir nesneyi alıp kopyasını kuran yapıcı; `with` onu kullanır. |
| takma ad oluşturma | aliasing | Aynı nesneye birden çok referansla erişilmesi. |
| salt okunur görünüm | read-only view | Bir koleksiyonu değiştirmeden okumaya izin veren, ama değişikliklerini gösteren sarmalayıcı. |
| değişmez koleksiyon | immutable collection | İçeriği hiç değişmeyen, her değişiklikte yeni sürüm üreten koleksiyon (`ImmutableList<T>`). |
| dondurulmuş koleksiyon | frozen collection | Bir kez oluşturulup yalnızca okunan, aramaya göre iyileştirilmiş koleksiyon (.NET 8). |
| kurucu | builder | Değişmez bir sonucu adım adım hazırlayan değiştirilebilir yardımcı nesne. |
| iş parçacığı güvenliği | thread safety | Bir nesnenin birden çok iş parçacığından aynı anda güvenle kullanılabilmesi. |

## Özet

::: tip Özet
- Değişmez bir sınıfta bütün durum yapıcıda verilip doğrulanır, yazma kapısı yoktur, "değiştiren" metotlar yeni nesne döndürür ve içerideki her şey de değişmezdir.
- `string`, `DateOnly` ve kendi değişmez sınıflarınızın metotları sonucu döndürür. Sonucu atılan bir çağrı hiçbir şey yapmaz ve derleyici bunun için uyarı vermez.
- `get`, `init`, `readonly` ve konumsal `record`, özelliğin ya da alanın gösterdiği şeyi kilitler; gösterilen nesnenin içini kilitlemez.
- `with` sığ bir kopya üretir ve yapıcıyı atlar. Kayıtlarda kuralları `init` erişimcisine yazın (C# 14'teki `field` ile kısa yoldan).
- İçeri alınan koleksiyonu kapıda kopyalayın; dışarıya `ImmutableList<T>` ya da `FrozenDictionary` gibi değişmez bir koleksiyon verin. Salt okunur görünüm değişmez değildir.
- `readonly struct` (C# 7.2) ve `readonly record struct` (C# 10), yapının değişmezliğini derleyiciye denetletir.
- Değişmezlik iş parçacığı güvenliği, güvenli anahtarlar ve kopyasız paylaşım sağlar; bedeli her değişiklikte yeni nesne ayırmaktır. Toplu işler için kurucu kullanın.
:::

## Kaynaklar

- [Microsoft Learn: Records (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/record)
- [Microsoft Learn: The with expression](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/with-expression)
- [Microsoft Learn: Structure types, readonly struct](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/struct)
- [Microsoft Learn: The field contextual keyword](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/field)
- [Microsoft Learn: `ImmutableList<T>` Class](https://learn.microsoft.com/en-us/dotnet/api/system.collections.immutable.immutablelist-1)
- [Microsoft Learn: System.Collections.Frozen Namespace](https://learn.microsoft.com/en-us/dotnet/api/system.collections.frozen)
- [Microsoft Learn: CA1806, Do not ignore method results](https://learn.microsoft.com/en-us/dotnet/fundamentals/code-analysis/quality-rules/ca1806)
- [Microsoft Learn: Struct Design (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/struct)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
