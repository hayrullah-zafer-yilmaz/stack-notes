---
title: Nesnenin değiştirilebilirliği ve değişmezliği (Object Mutability and Immutability)
description: Değişmezliğin nesne ve referans düzeyindeki anlamı; readonly, const, final ve Swift let'in neyi kilitlediği, readonly yapı alanındaki geçici kopya, kurucular ve dondurulabilir nesneler, salt okunur görünümün sınırı, gözlemlenebilir değişmezlik, Python'da değişmez kap içindeki değişen nesne ve hangi aracın neyi kilitlediği.
---

# Nesnenin değiştirilebilirliği ve değişmezliği (Object Mutability and Immutability)

Bir nesnenin değişip değişmeyeceği, her zaman sınıfına bakarak cevaplanamaz. Aynı nesneyi gösteren iki değişkenden biri kilitli, öteki serbest olabilir; bir nesne bir süre değişip sonra kilitlenebilir; dışarıdan hiç değişmeyen bir nesne içeride bir önbellek doldurabilir. Bu sayfa değişmezliğe sınıf tasarımı olarak değil, çalışma anındaki nesne ve onu gösteren referans düzeyinde bakar.

Değişmez nesne fikri [Durum](../02-core-concepts/state#degistirilebilir-ve-degismez-nesneler) konusunda, değişmez bir sınıfın kuralları [Değişmez sınıf](../03-class-structure/immutable-class), değişen nesneyi denetim altında tutmak da [Değiştirilebilir sınıf](../03-class-structure/mutable-class) sayfasında anlatıldı. Burada o sayfaların bıraktığı yerden devam ediyoruz.

::: info Bu konuda
- Değişkeni kilitlemek ile nesneyi kilitlemek: `readonly`, `const`, `final` ve Swift'in `let`'i
- `readonly` yapı alanı ve derleyicinin aldığı geçici kopya
- Önce değiştirilebilir, sonra kilitli: kurucular ve dondurulabilir nesneler
- Salt okunur görünümün dereceleri
- Gözlemlenebilir değişmezlik: içeride önbellek tutan değişmez nesne
- Python'da değişmez kap, değiştirilebilir içerik
- Hangi araç neyi kilitler?
:::

## Değişkeni mi kilitliyorsunuz, nesneyi mi?

"Bu değişmez" cümlesinin arkasında iki ayrı soru vardır. Birincisi: Bu değişken başka bir nesneyi gösterebilir mi? İkincisi: Gösterdiği nesnenin içi değişebilir mi? Değişken bir referans tuttuğunda bu iki soru birbirinden bağımsızdır; [Referans](../02-core-concepts/reference) konusunda gördüğünüz gibi değişken nesnenin kendisi değil, ona giden yoldur.

### C#: `readonly` alan

Aşağıdaki sınıfta iki `readonly` alan var. Biri bir liste (referans türü), öteki küçük bir yapı (`struct`, değer türü). `Kaydet` metodu ikisini de değiştirmeye çalışıyor:

```csharp
var olcer = new Olcer();
olcer.Kaydet(21.5);

class Olcer
{
    private readonly List<double> _olcumler = [];
    private readonly Aralik _aralik = new(0, 0);

    public void Kaydet(double deger)
    {
        _olcumler.Add(deger);
        _aralik.Ust = deger;
        _olcumler = [];
    }
}

struct Aralik(double alt, double ust)
{
    public double Alt = alt;
    public double Ust = ust;
}
```

```text
error CS1648: Members of readonly field 'Olcer._aralik' cannot be modified (except in a constructor or a variable initializer)
error CS0191: A readonly field cannot be assigned to (except in a constructor or init-only setter of the type in which the field is defined or a variable initializer)
```

`_olcumler.Add(deger)` derlendi: Alan hala aynı listeyi gösteriyor, değişen listenin içi. `_olcumler = []` ise CS0191 ile reddedildi, çünkü alanın başka bir listeyi göstermesi yasak. `_aralik.Ust = deger` de CS1648 ile reddedildi. `Aralik` bir yapı olduğu için alan, yapının verisini doğrudan içinde taşır; yapının bir alanını değiştirmek, `readonly` alanın kendisini değiştirmek demektir.

Microsoft'un `readonly` belgesi farkı tek cümleyle söyler: Değer türleri verilerini doğrudan içerdiği için `readonly` bir değer türü alanı değişmezdir; referans türündeki bir `readonly` alan ise hep aynı nesneyi göstermek zorundadır, ama o nesne değişmez olmayabilir. Listenin içinden nasıl bir açık doğduğu [Alan](../02-core-concepts/field#readonly-degismezlik-demek-degildir) konusunda gösterildi.

### `readonly` yapı alanı ve geçici kopya

Yapı alanına doğrudan atama derlenmedi. Peki yapının kendi metodu alanı değiştirmeye çalışırsa? Aynı ölçer, bu kez ölçümleri sayan bir yapıyla:

```csharp
var olcer = new Olcer();
olcer.Kaydet(21.5);
olcer.Kaydet(23.0);
Console.WriteLine(olcer.Ozet());

class Olcer
{
    private readonly List<double> _olcumler = [];
    private readonly Toplayici _toplayici = new();

    public void Kaydet(double deger)
    {
        _olcumler.Add(deger);
        _toplayici.Ekle(deger);
    }

    public string Ozet() => $"liste: {_olcumler.Count} ölçüm, toplayıcı: {_toplayici.Adet} ölçüm";
}

struct Toplayici
{
    public double Toplam;
    public int Adet;

    public void Ekle(double deger) { Toplam += deger; Adet++; }
}
```

```text
liste: 2 ölçüm, toplayıcı: 0 ölçüm
```

Program hatasız derlendi ve hiçbir uyarı çıkmadı, ama toplayıcı iki ölçümü de kaçırdı. C# standardı (ECMA-334, §12.6.6.1) bu durumu açıkça tanımlar: Değiştirilebilir bir yapının metodu `readonly` bir alan üzerinden çağrıldığında, alanın değeri geçici bir yerel değişkene kopyalanır ve metot o kopya üzerinde çalışır. `Ekle`, her seferinde bir kopyayı artırdı ve kopya hemen kayboldu.

::: warning Değiştirilebilir bir yapıyı `readonly` alanda tutmayın
`readonly` alan ile kendi alanlarını değiştiren bir yapı birlikte kullanıldığında, değişiklikler sessizce kaybolur. Yapıyı `readonly struct` yaparak ([Değişmez sınıf](../03-class-structure/immutable-class#readonly-struct)) bu metotları derleme hatasına çevirin ya da değişen bir toplayıcıya ihtiyacınız varsa onu bir `class` olarak yazın.
:::

### Diğer dillerde: `const`, `final` ve `let`

JavaScript'in `const`'u da yalnızca değişkeni kilitler. MDN'nin ifadesiyle `const` bir değere değişmez bir referans oluşturur, değerin kendisini değişmez yapmaz. Node.js 24'te bir `.mjs` dosyasında `const ayarlar = { dil: 'tr' }` tanımından sonra `ayarlar.dil = 'en'` çalıştı ve nesne `{ dil: 'en' }` oldu; `ayarlar = { dil: 'de' }` ise `TypeError: Assignment to constant variable.` fırlattı. Bu hata katı ve gevşek modda aynıdır.

Java'da aynı rolü `final` oynar. Java Dil Belirtimi (JLS 21, §4.12.4) kuralı açıkça yazar: `final` bir değişken bir nesneye referans tutuyorsa nesnenin durumu değişebilir, ama değişken hep aynı nesneyi gösterir. Java 21 ile denendiğinde `final List<String> liste = new ArrayList<>();` satırından sonra `liste.add("Ayşe")` çalıştı ve `[Ayşe]` yazdırıldı; `liste = new ArrayList<>();` ise `error: cannot assign a value to final variable liste` hatasıyla derlenmedi.

Swift ise `let` sözcüğünün etkisinin türe göre değiştiğini gösterir:

```swift
struct NoktaDeger { var x: Int; var y: Int }
final class NoktaNesne { var x = 1; var y = 2 }

let d = NoktaDeger(x: 1, y: 2)
var kopya = d
kopya.x = 5
print(d.x, kopya.x)

let n = NoktaNesne()
n.x = 5
print(n.x)
```

```text
1 5
5
```

`let n` bir sınıf nesnesini gösterdiği için `n.x = 5` serbesttir. `let d` ise bir yapıdır: Aynı dosyaya `d.x = 5` eklendiğinde Swift 6.4 derleyicisi `error: cannot assign to property: 'd' is a 'let' constant` hatasını, `n = NoktaNesne()` eklendiğinde de `error: cannot assign to value: 'n' is a 'let' constant` hatasını verir. Swift belgesi nedeni şöyle açıklar: Bir değer türünün örneği sabit olarak işaretlendiğinde bütün özellikleri de sabit olur; referans türlerinde bu geçerli değildir. `var kopya = d` satırı da yapının bir değer olduğunu hatırlatıyor: Kopya değişti, `d.x` 1'de kaldı.

<OopObjectMutabilityVariableVsObjectDiagram />

::: tip Akılda tutun
`readonly`, `const`, `final` ve `let`, değişkenin gösterdiği yeri kilitler. Değişken bir değer türü taşıyorsa kilit değerin bütününe uzanır; bir referans taşıyorsa nesnenin içi açık kalır.
:::

## Önce değiştirilebilir, sonra kilitli

Bazı nesneleri tek bir yapıcı çağrısıyla kurmak zordur: Ayarlar bir dosyadan adım adım okunur, parçalar birbirini gösterir ya da kullanıcı bir formu alan alan doldurur. Eric Lippert, 2007 tarihli "Immutability in C# Part One: Kinds of Immutability" yazısında bu ihtiyaca buzlu şeker değişmezliği (**popsicle immutability**) adını verir: Nesne başlatılırken bir süre değiştirilebilir kalır, sonra sonsuza kadar "donar". Lippert, derleyicinin bunu desteklemediğini de not eder; kuralı sınıfın kendisi uygulamak zorundadır. Bunun iki yolu vardır.

### Kurucu ve sonuç: iki ayrı nesne

Birinci yol, değiştirilebilir bir kurucu (**builder**) ile değişmez bir sonucu iki ayrı nesne yapmaktır. `StringBuilder` örneği ve bellek ölçümü [Değiştirilebilir sınıf](../03-class-structure/mutable-class#kurucular-stringbuilder) sayfasında gösterildi. Burada nesne düzeyindeki bir ayrıntıya bakalım: Kurucunun verdiği sonuç, o anın fotoğrafıdır.

```csharp
using System.Collections.Immutable;

var kurucu = ImmutableList.CreateBuilder<string>();
kurucu.Add("Ayşe");
kurucu.Add("Mert");
ImmutableList<string> ilk = kurucu.ToImmutable();

kurucu.Add("Can");
ImmutableList<string> ikinci = kurucu.ToImmutable();

Console.WriteLine($"ilk   : {string.Join(", ", ilk)}");
Console.WriteLine($"ikinci: {string.Join(", ", ikinci)}");
Console.WriteLine($"{kurucu.GetType().Name} / {ilk.GetType().Name}");
```

```text
ilk   : Ayşe, Mert
ikinci: Ayşe, Mert, Can
Builder / ImmutableList`1
```

`ToImmutable()` çağrıldıktan sonra kurucu değişmeye devam etti, ama `ilk` bundan etkilenmedi. Son satır iki nesnenin türünü gösteriyor: Değişen nesne bir `Builder`, değişmeyen nesne bir `ImmutableList<T>`'dir. Değiştirilebilirlik türde yazılıdır; bir `ImmutableList<string>` alan kod, onun değişmeyeceğini derleme anında bilir.

### Dondurulabilir nesne: aynı nesne kilitlenir

İkinci yol, nesnenin kendisinin bir anda kilitlenmesidir. Sınıf bir "donmuş mu?" bayrağı taşır ve durumu değiştiren her yol önce bu bayrağa bakar. Bir rapor ayarı nesnesi yazalım:

```csharp
var ayar = new RaporAyari { Baslik = "Aylık satış", SayfaBoyutu = 100 };
ayar.SutunEkle("Tarih");
ayar.Dondur();

Dene(() => ayar.SayfaBoyutu = 10);
Dene(() => ayar.SutunEkle("Not"));

var taslak = ayar.DegistirilebilirKopya();
taslak.SayfaBoyutu = 10;
Console.WriteLine($"Kopya: {taslak.SayfaBoyutu} satır, donmuş mu: {taslak.DonmusMu}");
Console.WriteLine($"Asıl : {ayar.SayfaBoyutu} satır, donmuş mu: {ayar.DonmusMu}");

static void Dene(Action islem)
{
    try { islem(); }
    catch (InvalidOperationException hata) { Console.WriteLine($"Reddedildi: {hata.Message}"); }
}

sealed class RaporAyari
{
    private readonly List<string> _sutunlar = [];

    public bool DonmusMu { get; private set; }
    public string Baslik { get; set { DegistirilebilirOlmali(); field = value; } } = "";
    public int SayfaBoyutu { get; set { DegistirilebilirOlmali(); field = value; } } = 50;
    public IReadOnlyList<string> Sutunlar => _sutunlar.AsReadOnly();

    public void SutunEkle(string ad) { DegistirilebilirOlmali(); _sutunlar.Add(ad); }
    public void Dondur() => DonmusMu = true;

    public RaporAyari DegistirilebilirKopya()
    {
        var kopya = new RaporAyari { Baslik = Baslik, SayfaBoyutu = SayfaBoyutu };
        kopya._sutunlar.AddRange(_sutunlar);
        return kopya;
    }

    private void DegistirilebilirOlmali()
    {
        if (DonmusMu)
            throw new InvalidOperationException("Rapor ayarı dondurulmuş, değiştirilemez.");
    }
}
```

```text
Reddedildi: Rapor ayarı dondurulmuş, değiştirilemez.
Reddedildi: Rapor ayarı dondurulmuş, değiştirilemez.
Kopya: 10 satır, donmuş mu: False
Asıl : 100 satır, donmuş mu: True
```

Sınıfın üç parçası kalıbı oluşturur:

- **Her yazma yolu bekçiden geçer.** İki `set` erişimcisi ve `SutunEkle`, işe `DegistirilebilirOlmali()` çağrısıyla başlar. Erişimcilerdeki `field` sözcüğü C# 14 ile geldi ve [Özellik](../02-core-concepts/property) konusunda anlatıldı.
- **Koleksiyon da kilidin içindedir.** Liste dışarıya yalnızca `AsReadOnly()` ile çıkar; eleman eklemenin tek yolu `SutunEkle`'dir. Liste olduğu gibi dışarı verilseydi, nesne donmuş görünürken sütunları değişebilirdi.
- **Dondurmak tek yönlüdür.** `Dondur()` var, "çöz" yok. Donmuş nesneyi değiştirmek isteyen kod `DegistirilebilirKopya()` ile donmamış yeni bir nesne alır; kopya kendi listesini taşır ve asıl nesne 100 satırda kalır.

Bu kalıbın .NET'teki bilinen örneği WPF'nin `Freezable` sınıfıdır. Belgesine göre fırçalar ve geometriler gibi `Freezable` nesneleri `Freeze()` ile dondurulur, donmuş nesneyi değiştirme girişimi `InvalidOperationException` fırlatır, donmuş nesne bir daha çözülemez ama `Clone()` ile değiştirilebilir bir kopyası alınabilir. Belge bir faydayı da söyler: Donmuş bir `Freezable` iş parçacıkları arasında paylaşılabilir, donmamış olan paylaşılamaz. Kendi sınıflarınızda da sıra aynıdır: Önce dondurun, sonra başka iş parçacıklarına verin.

<OopObjectMutabilityFreezableDiagram />

::: warning Dondurma, derleyicinin göremediği bir kuraldır
`ayar.SayfaBoyutu = 10` ataması, nesne donmuş olsa da derlenir; hata ancak program o satıra geldiğinde çıkar. Kurucu yolunda ise değişmez sonucun türü değiştiren bir metot sunmadığı için aynı hata derleme anında yakalanır. Değişmez sonucu ayrı bir türle ifade edebiliyorsanız kurucuyu seçin. Dondurulabilir nesneyi, aynı nesnenin kimliğinin korunması gerektiğinde, yani başka nesneler onu zaten gösteriyorsa kullanın.
:::

## Salt okunur görünüm, değişmez nesne değildir

[Değişmez sınıf](../03-class-structure/immutable-class#salt-okunur-gorunum-degismez-degildir) sayfası, bir görünümün "sen değiştiremezsin", değişmez bir koleksiyonun ise "kimse değiştiremez" dediğini gösterdi. "Salt okunur" sözünün kendi içinde de dereceleri vardır:

```csharp
var liste = new List<string> { "Ayşe" };
IReadOnlyList<string> arayuz = liste;
IReadOnlyList<string> kilif = liste.AsReadOnly();

Dene("1. arayüzü List'e çevirmek", () => ((List<string>)arayuz).Add("Mert"));
Dene("2. kılıfı List'e çevirmek", () => ((List<string>)kilif).Add("Can"));
Dene("3. kılıfı IList ile değiştirmek", () => ((IList<string>)kilif).Add("Can"));

liste.Add("Can");
Console.WriteLine($"4. sahibi ekleyince kılıf: {string.Join(", ", kilif)}");

static void Dene(string ad, Action islem)
{
    try { islem(); Console.WriteLine($"{ad}: başarılı"); }
    catch (Exception hata) { Console.WriteLine($"{ad}: {hata.GetType().Name}: {hata.Message}"); }
}
```

```text
1. arayüzü List'e çevirmek: başarılı
2. kılıfı List'e çevirmek: InvalidCastException: Unable to cast object of type 'System.Collections.ObjectModel.ReadOnlyCollection`1[System.String]' to type 'System.Collections.Generic.List`1[System.String]'.
3. kılıfı IList ile değiştirmek: NotSupportedException: Collection is read-only.
4. sahibi ekleyince kılıf: Ayşe, Mert, Can
```

`arayuz`, türü yalnızca `IReadOnlyList<string>` olarak bildirilmiş bir `List<string>`'dir: Bu bir derleme anı sözleşmesidir ve dönüşüm arkasındaki listeyi geri verdi. `AsReadOnly()` ise çalışma anında ayrı bir nesne, bir `ReadOnlyCollection<string>` kılıfı üretir. Kılıf bir `List` olmadığı için dönüşüm başarısız oldu; `IList<string>` üzerinden yapılan değişiklik de `NotSupportedException` aldı. Yine de kılıf, asıl listeyi tutan kodun yaptığı değişikliği gösterdi.

Lippert aynı yazıda bu tür sarmalayıcılara değişmez cephe (**immutable facade**) der: Cephe kendisi üzerinden yapılan değişikliği engeller, ama arkasındaki koleksiyon değişebilir.

| Dışarı ne verdiniz? | Alan kod değiştirebilir mi? | Sahibi değiştirirse alan kod görür mü? |
| --- | --- | --- |
| `List<T>`, türü `IReadOnlyList<T>` olarak | Evet, dönüştürerek | Evet |
| `AsReadOnly()` kılıfı | Hayır | Evet |
| `ImmutableList<T>` ya da `FrozenSet<T>` | Hayır | Sahibi de değiştiremez |

::: tip Akılda tutun
"Salt okunur" bir yetki sınırıdır, değişmezlik ise nesnenin özelliğidir. Bir nesnenin değişmeyeceğine güvenmeniz gerekiyorsa (anahtar olarak saklamak, iş parçacıkları arasında paylaşmak), elinizdekinin bir görünüm mü yoksa değişmez bir nesne mi olduğunu bilin.
:::

## Gözlemlenebilir değişmezlik

Değişmezliğin tanımı "hiçbir alan değişmez" değildir. Lippert'in gözlemlenebilir değişmezlik (**observational immutability**) dediği durumda nesne, onu kullanan herkese değişmez görünür, ama içi değiştirilebilir olabilir. En yaygın örnek, hesaplaması pahalı bir değeri ilk istendiğinde hesaplayıp saklayan, yani önbellekleyen bir nesnedir.

Aşağıdaki `Rota` değişmez bir nokta dizisi taşır. Uzunluğunu `Lazy<T>` ile, karma kodunu (**hash code**) elle önbellekler. Program iki değeri birden çok iş parçacığından on bin kez okur; iki statik sayaç yalnızca gösterim içindir:

```csharp
using System.Collections.Concurrent;
using System.Collections.Immutable;

var rota = new Rota([new(0, 0), new(3, 4), new(6, 8)]);
var gorulenKarmalar = new ConcurrentDictionary<int, bool>();

Parallel.For(0, 10_000, i =>
{
    _ = rota.Uzunluk;
    gorulenKarmalar.TryAdd(rota.GetHashCode(), true);
});

Console.WriteLine($"Uzunluk {rota.Uzunluk}, {Rota.UzunlukHesabi} kez hesaplandı");
Console.WriteLine($"Karma kodu {Rota.KarmaHesabi} kez hesaplandı, farklı sonuç: {gorulenKarmalar.Count}");

sealed class Rota
{
    public static int UzunlukHesabi;
    public static int KarmaHesabi;

    private readonly Lazy<double> _uzunluk;
    private int _karmaKodu;

    public Rota(ImmutableArray<Nokta> noktalar)
    {
        Noktalar = noktalar;
        _uzunluk = new Lazy<double>(UzunlukHesapla);
    }

    public ImmutableArray<Nokta> Noktalar { get; }
    public double Uzunluk => _uzunluk.Value;

    public override int GetHashCode()
    {
        int karma = _karmaKodu;
        if (karma == 0)
        {
            Interlocked.Increment(ref KarmaHesabi);
            karma = Noktalar.Aggregate(0, (h, n) => HashCode.Combine(h, n));
            _karmaKodu = karma;
        }
        return karma;
    }

    private double UzunlukHesapla()
    {
        Interlocked.Increment(ref UzunlukHesabi);
        return Noktalar.Zip(Noktalar.Skip(1), (a, b) => a.Uzaklik(b)).Sum();
    }
}

readonly record struct Nokta(double X, double Y)
{
    public double Uzaklik(Nokta diger) => Math.Sqrt(Math.Pow(X - diger.X, 2) + Math.Pow(Y - diger.Y, 2));
}
```

```text
Uzunluk 10, 1 kez hesaplandı
Karma kodu 11 kez hesaplandı, farklı sonuç: 1
```

`Lazy<T>` değeri bir kez hesapladı. Belgesine göre `Lazy<T>`'nin parametresiz ve `Func<T>` alan yapıcıları tam iş parçacığı güvenlidir (`LazyThreadSafetyMode.ExecutionAndPublication`): Kaç iş parçacığı aynı anda sorarsa sorsun değeri yalnızca biri hesaplar. `Lazy<T>`'nin kendisi [Sınıf özellikleri](../03-class-structure/class-properties#lazy-t-ile-tembel-baslatma) sayfasında anlatıldı. Elle yazılan önbellek ise bu çalıştırmada 11 kez hesapladı; sayı makinedeki iş parçacığı sayısına göre değişir. Aynı anda gelen iş parçacıkları `_karmaKodu`'yu 0 görüp her biri kendisi hesapladı, ama hepsi aynı sonucu buldu.

Dışarıdan bakan hiç kimse bir değişiklik göremez: `Noktalar` hiç değişmez, `Uzunluk` her okumada 10'dur, `GetHashCode()` her çağrıda aynı sayıyı verir. İçeride ise iki alan bir kez boştan dolu hale geçti. Nesne yine de iş parçacıkları arasında güvenle paylaşılabilir, çünkü iki koşul sağlanıyor:

1. **Önbellekteki değer yalnızca değişmez durumdan hesaplanır.** Hangi iş parçacığı hesaplarsa hesaplasın sonuç aynıdır. Hesap değişen bir şeye (saat, rastgele sayı, değiştirilebilir bir liste) bağlı olsaydı, iki okuyucu farklı değerler görebilirdi.
2. **Değer tek ve atomik bir yazmayla saklanır.** C# standardı (§9.6), `int`, `bool`, `float` ve referans türlerinin okunup yazılmasının atomik (**atomic**), yani bölünmez olduğunu garanti eder; `long`, `double`, `decimal` ve kullanıcı tanımlı yapılar için bu garantiyi vermez. Elle yazılan önbellek bu yüzden bir `int` kullanıyor. Bir `double` ya da `double?` değeri bu şekilde önbelleklemek, başka bir iş parçacığının yarısı yazılmış bir değer okuması ihtimalini açar; orada `Lazy<T>` kullanın.

<OopObjectMutabilityObservableDiagram />

::: tip Akılda tutun
Değişmez nesne, dışarıdan bakan hiç kimsenin bir değişiklik göremediği nesnedir. İçerideki önbellek, yalnızca değişmez durumdan hesaplanıyor ve atomik olarak yazılıyorsa bu sözü bozmaz. Emin değilseniz `Lazy<T>` kullanın.
:::

## Python: değişmez kap, değiştirilebilir içerik

Python'da demet (**tuple**) değişmez bir kaptır: Elemanları başka nesnelerle değiştirilemez. Ama elemanlar referanstır ve gösterdikleri nesneler değiştirilebilir olabilir:

```python
kayit = (["Ayşe"], "2026-12-04")

kayit[0].append("Mert")
print(kayit)

try:
    kayit[0] += ["Can"]
except TypeError as hata:
    print("TypeError:", hata)
print(kayit)

try:
    hash(kayit)
except TypeError as hata:
    print("TypeError:", hata)
```

```text
(['Ayşe', 'Mert'], '2026-12-04')
TypeError: 'tuple' object does not support item assignment
(['Ayşe', 'Mert', 'Can'], '2026-12-04')
TypeError: unhashable type: 'list'
```

`kayit[0].append("Mert")` demeti değil, demetin gösterdiği listeyi değiştirdi; demet hala aynı listeyi gösterdiği için Python itiraz etmedi. `kayit[0] += ["Can"]` ise hem hata verdi hem de listeyi değiştirdi. Python'un SSS sayfası bunu iki adımla açıklar: `+=` önce listenin `__iadd__` metodunu çağırır ve liste yerinde genişler; sonra sonucu `kayit[0]`'a geri atamaya çalışır ve demet bu atamayı reddeder. Son olarak `hash(kayit)` başarısız oldu. Python'un terimler sözlüğüne (glossary) göre demet gibi değişmez kaplar, ancak bütün elemanlarının karma kodu üretilebiliyorsa karma kodu üretebilir. İçinde liste olan bir demet sözlük anahtarı ya da küme elemanı olamaz.

::: warning Demetin içindeki listede `+=`
`kayit[0] += [...]` bir istisna fırlatır, ama listeyi yine de değiştirir. İstisnayı yakalayıp "işlem yapılmadı" diye devam eden kod, yanlış bir varsayımla çalışır. Demetin içindeki bir listeyi değiştirmeniz gerekiyorsa `kayit[0].extend(...)` yazın; daha iyisi, değişmesi gereken veriyi demete koymayın.
:::

Kümenin değişmez karşılığı `frozenset`'tir. Belgesine göre `set` değiştirilebilir olduğu için karma kodu yoktur ve sözlük anahtarı olamaz; `frozenset` ise oluşturulduktan sonra değiştirilemez ve karma kodu üretilebilir:

```python
roller = frozenset({"okur", "yazar"})
izinler = {roller: "editör"}
print(izinler[frozenset({"yazar", "okur"})])

try:
    roller.add("yonetici")
except AttributeError as hata:
    print("AttributeError:", hata)
```

```text
editör
AttributeError: 'frozenset' object has no attribute 'add'
```

`frozenset` bir sözlük anahtarı oldu ve elemanları farklı sırayla yazılmış eşit bir küme aynı anahtarı buldu. `add` metodu hiç yoktur; `roller | {"yonetici"}` gibi bir işlem, `ImmutableList<T>.Add` gibi yeni bir küme döndürür.

## Hangi araç neyi kilitler?

Sayfadaki araçları üç soruya göre yan yana koyalım: Değişken başka bir nesneyi gösterebilir mi? Nesnenin kendi alanları değişebilir mi? Nesnenin gösterdiği başka nesneler, yani nesne çizgesinin (**object graph**) geri kalanı değişebilir mi?

| Araç | Değişken | Nesnenin kendisi | Gösterdiği nesneler |
| --- | --- | --- | --- |
| C# `readonly` alan, referans türü | Kilitli | Açık | Açık |
| C# `readonly` alan, yapı türü | Kilitli | Kilitli (metot kopyada çalışır) | Yapıdaki referansların gösterdiği nesneler açık |
| JavaScript `const`, Java `final`, Swift `let` ile sınıf | Kilitli | Açık | Açık |
| Swift `let` ile yapı | Kilitli | Kilitli | Yapıdaki sınıf nesneleri açık |
| `IReadOnlyList<T>` türünde değişken | Değişkene bağlı | Dönüştürerek açık | Açık |
| `AsReadOnly()` kılıfı | Değişkene bağlı | Kılıftan kilitli, sahibinden açık | Açık |
| Dondurulabilir nesne (`Dondur()`) | Değişkene bağlı | `Dondur()`'dan sonra kilitli | Sınıf nasıl yazıldıysa |
| `ImmutableList<T>`, değişmez sınıf | Değişkene bağlı | Kilitli | Elemanlar değişmezse kilitli |
| Python `tuple`, `frozenset` | Değişkene bağlı | Kilitli | Elemanlar değişmezse kilitli |
| JavaScript `Object.freeze` | Değişkene bağlı | Kilitli | Açık (sığ) |

Son sütun, gerçek değişmezliğin nerede kazanıldığını gösterir: Hiçbir araç kendi başına nesne çizgesinin tamamını kilitlemez. Çizgenin her parçası değişmez olduğunda nesne derinden değişmez olur. JavaScript'te nesneyi ve çizgesini dondurmak [Nesne dondurma](./object-freezing), nesnenin özellik kümesini sabitlemek [Nesne mühürleme](./object-sealing) sayfasında anlatılıyor. Değer nesneleri Alan Odaklı Tasarım bölümünde, değişmezliğin fonksiyonel programlamadaki yeri Fonksiyonel Programlama ve OOP bölümünde ayrıntılı ele alınacak.

::: tip Akılda tutun
Bir nesneye "değişmez" demeden önce üç soruyu sorun: Değişken başka bir nesneyi gösterebilir mi? Nesnenin alanları değişebilir mi? Gösterdiği nesneler değişebilir mi? Üçünün de cevabı "hayır" değilse, neyin açık kaldığını bilerek kullanın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| değişmez | immutable | Oluşturulduktan sonra durumu değişmeyen. |
| değiştirilebilir | mutable | Oluşturulduktan sonra durumu değişebilen. |
| geçici kopya | temporary copy | `readonly` yapı alanında metot çağrılınca oluşturulan ve metodun üzerinde çalıştığı kopya. |
| kurucu | builder | Değişmez bir sonucu adım adım hazırlayan değiştirilebilir yardımcı nesne. |
| buzlu şeker değişmezliği | popsicle immutability | Bir süre değiştirilebilir kalıp sonra kalıcı olarak donan nesne. |
| dondurulabilir nesne | freezable object | Kendisini `Dondur()` gibi bir metotla değişikliğe kapatabilen nesne. |
| değişmez cephe | immutable facade | Kendisi üzerinden değişikliği engelleyen, ama arkasındaki nesnenin değişimini gösteren sarmalayıcı. |
| gözlemlenebilir değişmezlik | observational immutability | Nesnenin dışarıdan değişmez görünmesi; içeride önbellek gibi değişen alanlar olabilir. |
| atomik | atomic | Yarıda kesilemeyen; başka bir iş parçacığının yarım halini göremediği okuma ya da yazma. |
| nesne çizgesi | object graph | Bir nesneden referanslarla ulaşılabilen bütün nesneler. |

## Özet

::: tip Özet
- `readonly`, `const`, `final` ve `let` değişkeni kilitler. Değişken bir referans tutuyorsa nesnenin içi açık kalır; bir değer türü tutuyorsa (C# ve Swift yapıları) kilit değerin bütününe uzanır.
- `readonly` bir yapı alanında yapının değiştiren metodu çağrılırsa metot geçici bir kopya üzerinde çalışır ve değişiklik sessizce kaybolur. Yapıları `readonly struct` yazın.
- Bir nesne önce değiştirilebilir, sonra kilitli olabilir: Kurucu yolunda değişmez sonuç ayrı bir nesne ve türdür; dondurulabilir nesnede aynı nesne `Dondur()` ile kilitlenir ve kural çalışma anında uygulanır.
- `IReadOnlyList<T>` bir derleme anı sözleşmesi, `AsReadOnly()` bir değişmez cephedir. İkisi de arkasındaki nesnenin değişmesini engellemez.
- Gözlemlenebilir değişmezlikte nesne dışarıdan hiç değişmez; içerideki önbellek değişmez durumdan hesaplanıyor ve atomik yazılıyorsa nesne güvenle paylaşılır.
- Python'da demet değişmez bir kaptır, ama içindeki liste değişebilir ve böyle bir demetin karma kodu yoktur. `frozenset` değişmez ve karma kodu üretilebilir bir kümedir.
- Hiçbir araç tek başına bütün nesne çizgesini kilitlemez; derin değişmezlik, çizgenin her parçası değişmez olduğunda elde edilir.
:::

## Kaynaklar

- [Eric Lippert: Immutability in C# Part One, Kinds of Immutability (2007)](https://ericlippert.com/2007/11/13/immutability-in-c-part-one-kinds-of-immutability/)
- [Microsoft Learn: readonly keyword (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/readonly)
- [Microsoft Learn: Structure types (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/struct)
- [C# standard (ECMA-334): Expressions, §12.6.6.1 Function member invocation](https://github.com/dotnet/csharpstandard/blob/standard-v7/standard/expressions.md)
- [Microsoft Learn: C# specification, Variables, §9.6 Atomicity of variable references](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/variables#96-atomicity-of-variable-references)
- [Microsoft Learn: `Lazy<T>` Class](https://learn.microsoft.com/en-us/dotnet/api/system.lazy-1)
- [Microsoft Learn: Freezable Objects Overview (WPF)](https://learn.microsoft.com/en-us/dotnet/desktop/wpf/advanced/freezable-objects-overview)
- [MDN: const](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const)
- [Java Language Specification (Java SE 21): §4.12.4 final Variables](https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.12.4)
- [The Swift Programming Language: Properties](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/properties/)
- [Python FAQ: Why does a_tuple[i] += ['item'] raise an exception when the addition works?](https://docs.python.org/3/faq/programming.html#why-does-a-tuple-i-item-raise-an-exception-when-the-addition-works)
- [Python Glossary: hashable](https://docs.python.org/3/glossary.html#term-hashable)
- [Python: Built-in Types, Set Types (set, frozenset)](https://docs.python.org/3/library/stdtypes.html#frozenset)
