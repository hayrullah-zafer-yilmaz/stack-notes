---
title: Değiştirilebilir sınıf (Mutable Class)
description: Durumu zaman içinde değişen sınıflar; yaşam döngüsü olan varlıklar ve StringBuilder gibi kurucular, paylaşılan nesnede takma ad sorunu, foreach sırasında koleksiyonu değiştirmek, değiştirilebilir anahtarlar, listedeki değiştirilebilir yapılar (CS1612), iş parçacıkları ve değişikliği private set, iş adı taşıyan metotlar, doğrulama, salt okunur görünüm ve değişiklik bildirimiyle denetim altında tutmak.
---

# Değiştirilebilir sınıf (Mutable Class)

Değiştirilebilir sınıf (**mutable class**), nesnelerinin durumu oluşturulduktan sonra değişebilen sınıftır. Bir programdaki sınıfların çoğu böyledir: Sipariş kargoya verilir, hesaba para yatırılır, sepete ürün eklenir. Değişen nesnenin kimliği aynı kalır; değişen, durumudur.

[Değişmez sınıf](./immutable-class) sayfası değer taşıyan türlerin neden değişmez yazılması gerektiğini anlattı. Bu sayfa öteki tarafı ele alır: Değiştirilebilirliğin ne zaman doğru seçim olduğunu, değişen nesnelerin hangi hatalara yol açtığını ve değişikliği sınıfın kapılarında nasıl denetim altında tutacağınızı gösterir.

::: info Bu konuda
- Değiştirilebilirlik ne zaman doğru seçimdir?
- Kurucular: `StringBuilder` ve tek nesne üzerinde çok adımlı iş
- Riskler: takma adlar, `foreach` sırasında değişen koleksiyon, değiştirilebilir anahtarlar
- Listedeki değiştirilebilir yapılar ve CS1612
- İş parçacıkları ve kayıp güncellemeler
- Değişikliği denetim altında tutmak: `private set`, iş adı taşıyan metotlar, doğrulama, salt okunur görünüm, değişiklik bildirimi
:::

## Değiştirilebilirlik ne zaman doğru seçimdir?

Değişmezlik her yere uymaz. Üç durumda değiştirilebilir bir sınıf doğru seçimdir.

**Yaşam döngüsü olan varlıklar.** [Kimlik](../02-core-concepts/identity#varlıklar-ve-deger-nesneleri) konusunda varlık (**entity**) kavramını gördünüz: kimliği önemli olan, zaman içinde değişen ama hep aynı kalan nesne. Bir banka hesabının bakiyesi her işlemde değişir, ama hesap aynı hesaptır. Bunu değişmez bir sınıfla modellemek, her para yatırmada "yeni bir hesap" üretmek demektir ve programın geri kalanı hangi nesnenin güncel hesap olduğunu takip etmek zorunda kalır. Microsoft'un kayıt belgesi de değişmezliğin her veri senaryosuna uymadığını söyler ve örnek olarak Entity Framework Core'un değişmez varlık türlerini güncellemeyi desteklemediğini verir. [Durum](../02-core-concepts/state) konusundaki `Siparis` sınıfı da bu türdendir.

**Kurucular** (**builder**). Bir sonucu çok sayıda küçük adımla oluşturan nesnelerdir. Her adımda yeni bir nesne üretmek yerine aynı nesneyi değiştirirler ve iş bitince değişmez bir sonuç verirler. .NET'teki en bilinen örnek `StringBuilder`'dır; aşağıda ayrıca ele alınıyor.

**Büyük koleksiyonlar.** Milyonlarca elemanlı bir listeye eleman eklemek, değişmez bir koleksiyonda her seferinde yeni bir sürüm demektir. [Değişmez sınıf](./immutable-class#faydaları-ve-bedeli) sayfasındaki ölçümde on bin eleman tek tek eklenirken `ImmutableList<int>`, `List<int>`'in yaklaşık elli katı bellek ayırdı. Yoğun değişen veri için `List<T>`, `Dictionary<TKey, TValue>` gibi değiştirilebilir koleksiyonlar doğru araçtır.

<OopMutableClassBuilderDiagram />

## Kurucular: `StringBuilder`

`string` değişmezdir. Microsoft'un `StringBuilder` belgesi bunu şöyle anlatır: Bir `string`'i değiştiriyor gibi görünen her işlem aslında yeni bir `string` oluşturur. `StringBuilder` ise değiştirilebilir bir metin sınıfıdır: Oluşturulduktan sonra karakter eklenerek, silinerek ya da değiştirilerek düzenlenebilir. İkisiyle on bin karakterlik aynı metni üretelim:

```csharp
using System.Text;

const int adet = 10_000;

long once = GC.GetAllocatedBytesForCurrentThread();
string metin = "";
for (int i = 0; i < adet; i++)
    metin += "x";
Console.WriteLine($"string +=     : {GC.GetAllocatedBytesForCurrentThread() - once,12:N0} bayt");

once = GC.GetAllocatedBytesForCurrentThread();
var kurucu = new StringBuilder();
for (int i = 0; i < adet; i++)
    kurucu.Append('x');
string sonuc = kurucu.ToString();
Console.WriteLine($"StringBuilder : {GC.GetAllocatedBytesForCurrentThread() - once,12:N0} bayt");

Console.WriteLine(metin == sonuc);
Console.WriteLine(ReferenceEquals(kurucu, kurucu.Append('!')));
```

```text
string +=     :  100.261.448 bayt
StringBuilder :       53.200 bayt
True
True
```

İki yol aynı metni üretti (`True`), ama `+=` döngüsü yaklaşık 100 milyon bayt ayırdı. Her adımda bir öncekinden bir karakter uzun, yepyeni bir metin oluştu ve eskisi çöpe gitti; metin uzadıkça her kopya da uzadı. `StringBuilder` ise tek bir nesnedir: `Append` aynı nesnenin iç tamponuna (**buffer**) yazar ve kendisini döndürür. Son satırdaki `ReferenceEquals` bunu gösteriyor. Sayılar bu sayfa için .NET 11 ile yapılan çalıştırmadan alındı.

Bu, `string`'in kötü olduğu anlamına gelmez. Belge, değişiklik sayısı az olduğunda `StringBuilder`'ın kayda değer bir kazanç sağlamayabileceğini, sayısı tasarım anında bilinmeyen ya da çok sayıda değişiklikte ise `StringBuilder`'ın düşünülmesi gerektiğini söyler. Kalıp şudur: Değiştirilebilir kurucu kısa ömürlüdür ve bir metodun içinde yaşar; dışarıya değişmez sonuç (`ToString()`) çıkar. `ImmutableList<T>.Builder` da aynı kalıbı izler.

::: tip Akılda tutun
Değiştirilebilir bir nesneyi kısa ömürlü ve yerel tutabiliyorsanız, değiştirilebilirliğin hiçbir riskini taşımadan hızından yararlanırsınız. Riskler, değişen nesne paylaşıldığında başlar.
:::

## Risk: paylaşılan nesne ve takma adlar

İki referans aynı değiştirilebilir nesneyi gösterdiğinde, biri üzerinden yapılan değişiklik ötekini şaşırtır. Bu takma ad (**aliasing**) sorununun temeli [Referans](../02-core-concepts/reference#takma-adlar-aynı-nesneye-iki-referans) konusunda iki siparişin paylaştığı adresle gösterildi. Sınıf tasarımında en sinsi biçimi, "varsayılan" bir nesneyi statik bir alanda paylaşmaktır:

```csharp
var ayseninAyarlari = Ayarlar.Varsayilan;
ayseninAyarlari.Dil = "en";

var mertinAyarlari = Ayarlar.Varsayilan;
Console.WriteLine($"Mert'in dili: {mertinAyarlari.Dil}");

class Ayarlar
{
    public static readonly Ayarlar Varsayilan = new();

    public string Dil { get; set; } = "tr";
    public int SayfaBoyutu { get; set; } = 20;
}
```

```text
Mert'in dili: en
```

Ayşe yalnızca kendi ayarını değiştirdiğini sandı, ama `Ayarlar.Varsayilan` herkesin paylaştığı tek bir nesneydi. `static readonly`, alanın başka bir nesneyi göstermesini engeller; nesnenin içinin değişmesini engellemez. Bu noktadan sonra programın her yerindeki "varsayılan" ayar İngilizcedir. İki düzeltme vardır: Ya `Ayarlar` değişmez yapılır (bir `record` ve `with`), ya da her isteyene yeni bir nesne verilir. İkincisi için sınıftaki `Varsayilan` alanını şu satırla değiştirmek yeter:

```csharp
public static Ayarlar Varsayilan => new();
```

```text
Mert'in dili: tr
```

Alan yerine her okunduğunda yeni nesne üreten bir özellik (`=>`) yazıldığında, Ayşe'nin değiştirdiği nesne yalnızca kendisinindir. Statik alanların paylaşılma biçimi [Statik özellikler](./static-properties) sayfasında ayrıntılı anlatılıyor.

## Risk: `foreach` sırasında koleksiyonu değiştirmek

Değiştirilebilir bir koleksiyonu dolaşırken aynı koleksiyonu değiştirmek, .NET'te çalışma anı hatasıdır:

```csharp
var sepet = new List<string> { "Kalem", "Silgi", "Defter", "Silgi" };

foreach (string urun in sepet)
{
    if (urun == "Silgi")
        sepet.Remove(urun);
}
```

```text
Unhandled exception. System.InvalidOperationException: Collection was modified; enumeration operation may not execute.
```

`List<T>.GetEnumerator` belgesi kuralı açıkça yazar: Bir numaralandırıcı (**enumerator**), yani `foreach`'in listede nerede olduğunu tutan gizli nesne, koleksiyon değişmediği sürece geçerlidir. Eleman eklenir, değiştirilir ya da silinirse numaralandırıcı geri dönülmez biçimde geçersiz olur ve bir sonraki `MoveNext` çağrısı `InvalidOperationException` fırlatır. İlk "Silgi" silindiğinde liste değişti; döngü bir sonraki elemana geçmeye çalışırken durdu.

İki güvenli yol vardır:

```csharp
var sepet = new List<string> { "Kalem", "Silgi", "Defter", "Silgi" };

int silinen = sepet.RemoveAll(urun => urun == "Silgi");
Console.WriteLine($"{silinen} ürün silindi: {string.Join(", ", sepet)}");

foreach (string urun in sepet.ToList())
{
    if (urun == "Kalem")
        sepet.Remove(urun);
}
Console.WriteLine(string.Join(", ", sepet));
```

```text
2 ürün silindi: Kalem, Defter
Defter
```

`RemoveAll`, koşulu sağlayan bütün elemanları listenin kendi içinde, tek geçişte siler; döngü yazmanıza gerek kalmaz. İkinci yolda `sepet.ToList()` listenin bir kopyasını üretir; döngü kopyayı dolaşır, silme asıl listeden yapılır. Dolaşılan ile değiştirilen artık farklı nesneler olduğu için çakışma olmaz.

## Risk: değiştirilebilir anahtarlar

Bir nesnenin karma kodu (**hash code**), eşitliğe katılan alanlarından hesaplanır. O alanlar nesne bir `HashSet`'in ya da bir `Dictionary` anahtarının içindeyken değişirse, koleksiyon nesneyi artık bulamaz. Bu tuzak [Kimlik](../02-core-concepts/identity#kumedeyken-degisen-anahtar) konusunda çalışan bir örnekle gösterildi. Değiştirilebilir bir sınıf yazıyorsanız ve nesneleri anahtar olarak kullanılacaksa, eşitliği yalnızca hiç değişmeyen alanlara (örneğin bir `Id`'ye) bağlayın.

## Risk: listedeki değiştirilebilir yapılar

Yapılar (`struct`) değer türüdür: Bir yapıyı okumak, onun bir kopyasını almaktır. Değiştirilebilir bir yapı bir listede ya da bir özellikte durduğunda, bu kopya sessiz hatalara yol açar. Derleyici bunların bir kısmını yakalar:

```csharp
var noktalar = new List<Nokta> { new() { X = 1, Y = 1 } };
noktalar[0].X = 5;

var robot = new Robot();
robot.Konum.X = 5;

struct Nokta
{
    public int X;
    public int Y;
}

class Robot
{
    public Nokta Konum { get; set; }
}
```

```text
error CS1612: Cannot modify the return value of 'List<Nokta>.this[int]' because it is not a variable
error CS1612: Cannot modify the return value of 'Robot.Konum' because it is not a variable
```

`noktalar[0]`, listenin dizinleyicisini (**indexer**) çağırır; dizinleyici bir metottur ve yapının bir kopyasını döndürür. `robot.Konum` da `get` erişimcisinden dönen bir kopyadır. Bu kopyaların `X`'ini değiştirmek, hiçbir yere yazılmayacak bir değişiklik olurdu. Derleyici bunu fark edip reddediyor. Ama aynı hatayı bir yerel değişken üzerinden yaparsanız derleyici sizi durdurmaz:

```csharp
var noktalar = new List<Nokta> { new() { X = 1, Y = 1 } };
Nokta ilk = noktalar[0];
ilk.X = 5;
Console.WriteLine($"Listedeki X: {noktalar[0].X}");

noktalar[0] = ilk;
Console.WriteLine($"Geri yazdıktan sonra: {noktalar[0].X}");

var dizi = new Nokta[] { new() { X = 1, Y = 1 } };
dizi[0].X = 5;
Console.WriteLine($"Dizideki X: {dizi[0].X}");

struct Nokta
{
    public int X;
    public int Y;
}
```

```text
Listedeki X: 1
Geri yazdıktan sonra: 5
Dizideki X: 5
```

`ilk.X = 5` derlendi, ama yalnızca kopyayı değiştirdi; listedeki nokta hala 1'de. Değişikliğin listeye ulaşması için kopyanın geri yazılması gerekti. Dizilerde ise durum farklıdır: `dizi[0]` elemanın kendisidir ve atama doğrudan ona yapılır. Aynı kod, kabın türüne göre farklı davranır. `foreach (Nokta n in noktalar) n.X = 5;` yazmak ise `error CS1654: Cannot modify members of 'n' because it is a 'foreach iteration variable'` hatasıyla reddedilir.

<OopMutableClassStructCopyDiagram />

::: warning Değiştirilebilir yapı yazmayın
.NET tasarım kılavuzunun kuralı kısadır: "DO NOT define mutable value types." Kılavuz nedenini de bu sayfadaki örnekle açıklar: Bir özelliğin `get` erişimcisi bir değer türü döndürdüğünde çağıran bir kopya alır ve kopya gizlice oluştuğu için geliştirici orijinali değil kopyayı değiştirdiğini fark etmeyebilir. Değişmesi gereken veri bir `class`'ta, yapılar ise `readonly struct` olarak yazılmalıdır ([Değişmez sınıf](./immutable-class#readonly-struct)).
:::

## Risk: iş parçacıkları

Değiştirilebilir bir nesne birden çok iş parçacığından (**thread**) aynı anda değiştirildiğinde güncellemeler kaybolabilir. Yüz bin kez artırılan bir sayaç:

```csharp
var sayac = new Sayac();
Parallel.For(0, 100_000, _ => sayac.Arttir());
Console.WriteLine($"Beklenen: 100000, Gerçek: {sayac.Deger}");

class Sayac
{
    public int Deger { get; private set; }

    public void Arttir() => Deger++;
}
```

```text
Beklenen: 100000, Gerçek: 16202
```

`Parallel.For` döngüyü birden çok iş parçacığına dağıtır. `Deger++` tek bir adım gibi görünse de üç adımdır: değeri oku, bir ekle, geri yaz. İki iş parçacığı aynı değeri okuyup ikisi de bir eklediğinde, iki artıştan biri kaybolur. Sonuç her çalıştırmada farklıdır; bu sayfa için yapılan yedi denemede 1 ile 17.846 arasında değerler çıktı, hiçbiri 100.000 değildi.

Çözümlerden biri, durumu değiştiren her işlemi bir kilit (**lock**) içine almaktır. `lock` deyimi, Microsoft'un belgesine göre gövdesini aynı anda en fazla bir iş parçacığının çalıştırmasını sağlar. Belge, .NET 9 ve C# 13'ten itibaren kilit nesnesi olarak ayrılmış bir `System.Threading.Lock` örneği kullanmayı önerir. Üstteki üç satır aynı kalsın, yalnızca `Sayac` sınıfı değişsin:

```csharp
class Sayac
{
    private readonly Lock _kilit = new();
    private int _deger;

    public int Deger
    {
        get { lock (_kilit) return _deger; }
    }

    public void Arttir()
    {
        lock (_kilit)
            _deger++;
    }
}
```

```text
Beklenen: 100000, Gerçek: 100000
```

Kilit doğru çalışır, ama bir bedeli vardır: İş parçacıkları sırayla beklemek zorunda kalır. Belge bu yüzden kilidin olabildiğince kısa tutulmasını önerir. Tek bir sayacı artırmak için daha hafif bir araç olan `Interlocked.Increment`, [Statik özellikler](./static-properties) sayfasında ele alınıyor. Değişmez nesnelerde bu sorun hiç ortaya çıkmaz, çünkü kimse yazmaz. Eşzamanlılığın (**concurrency**) kendisi bu bölümün konusu değildir; burada bilmeniz gereken, değiştirilebilir ve paylaşılan bir nesnenin iş parçacıkları için bir tasarım kararı gerektirdiğidir.

## Değişikliği denetim altında tutmak

Değiştirilebilir bir sınıfın sorunu değişiklik değil, denetimsiz değişikliktir. Durum değişebilir, ama yalnızca sınıfın belirlediği kapılardan ve yalnızca kuralları koruyarak. Bir banka hesabı bu kapıların hepsini bir arada gösterir:

```csharp
using System.ComponentModel;

var hesap = new BankaHesabi("TR12 0001");
hesap.PropertyChanged += (_, e) => Console.WriteLine($"  bildirim: {e.PropertyName} değişti");

hesap.ParaYatir(500m);
hesap.ParaCek(120m);

try
{
    hesap.ParaCek(1_000m);
}
catch (InvalidOperationException hata)
{
    Console.WriteLine($"Reddedildi: {hata.Message}");
}

Console.WriteLine($"Bakiye: {hesap.Bakiye} TL, hareketler: {string.Join(" ", hesap.Hareketler)}");

sealed class BankaHesabi(string iban) : INotifyPropertyChanged
{
    private readonly List<string> _hareketler = [];

    public string Iban { get; } = iban;
    public decimal Bakiye { get; private set; }
    public IReadOnlyList<string> Hareketler => _hareketler.AsReadOnly();

    public event PropertyChangedEventHandler? PropertyChanged;

    public void ParaYatir(decimal tutar)
    {
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(tutar);
        Uygula(Bakiye + tutar, $"+{tutar}");
    }

    public void ParaCek(decimal tutar)
    {
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(tutar);
        if (tutar > Bakiye)
            throw new InvalidOperationException($"Bakiye yetersiz: {Bakiye} TL var, {tutar} TL istendi.");
        Uygula(Bakiye - tutar, $"-{tutar}");
    }

    private void Uygula(decimal yeniBakiye, string hareket)
    {
        Bakiye = yeniBakiye;
        _hareketler.Add(hareket);
        PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(nameof(Bakiye)));
    }
}
```

```text
  bildirim: Bakiye değişti
  bildirim: Bakiye değişti
Reddedildi: Bakiye yetersiz: 380 TL var, 1000 TL istendi.
Bakiye: 380 TL, hareketler: +500 -120
```

Sınıftaki beş denetim aracını tek tek görelim:

1. **`private set`.** `Bakiye`'yi herkes okuyabilir, ama yalnızca sınıfın kendisi yazabilir. Dışarıdan `hesap.Bakiye = 1_000_000m;` yazmak `error CS0272: The property or indexer 'BankaHesabi.Bakiye' cannot be used in this context because the set accessor is inaccessible` hatasıyla derlenmez. Özelliklerde yazma izninin ayarlanması [Özellik](../02-core-concepts/property#kimin-yazabilecegini-secmek) konusunda anlatıldı.
2. **İş adı taşıyan metotlar.** Durumu değiştirmenin tek yolu `ParaYatir` ve `ParaCek`'tir. "Bakiyeyi şu değere ayarla" diye bir işlem yoktur, çünkü bankada böyle bir işlem yoktur. Metot adları alanın dilini konuşur ve her biri bir kuralı taşır.
3. **Önce doğrula, sonra değiştir.** Her metot önce tutarı ve bakiyeyi denetler, istisna fırlatacaksa durumu hiç değiştirmeden fırlatır. 1.000 TL'lik çekim reddedildiğinde bakiye 380 TL'de kaldı ve hareket listesine bir şey eklenmedi. Bu sıra [Durum](../02-core-concepts/state#durumu-korumanın-dort-yolu) konusunda ayrıntılı anlatıldı.
4. **Salt okunur görünüm.** `Hareketler`, iç listenin `AsReadOnly()` ile sarılmış halidir. Dışarıdaki kod `hesap.Hareketler.Add(...)` yazamaz: `error CS1061: 'IReadOnlyList<string>' does not contain a definition for 'Add' ...` Görünümün arkasındaki liste değişmeye devam eder; okuyan her kod güncel hareketleri görür. Bu, değiştirilebilir bir sınıf için tam istenen davranıştır.
5. **Değişiklik bildirimi.** Bütün değişiklikler tek bir özel metottan (`Uygula`) geçer ve orada `PropertyChanged` olayı (**event**) tetiklenir. `INotifyPropertyChanged` arayüzü, belgesine göre istemcilere, çoğunlukla da veri bağlama (**data binding**) yapan arayüz katmanlarına bir özellik değerinin değiştiğini bildirmek için kullanılır. Arayüzler Soyutlama bölümünde ayrıntılı ele alınacak; buradaki fikir şudur: Değişen bir nesne, değiştiğini haber verebilir.

<OopMutableClassControlDiagram />

Bu sınıfın değişmez bir kuralı da vardır: Bakiye hiçbir zaman eksiye düşmez. Kural yalnızca iki metotta denetlenir, çünkü bakiyeyi değiştirebilen başka bir yer yoktur. Değiştirilebilir bir sınıfı güvenli yapan şey budur: Değişikliğin yapılabileceği yerlerin sayısı az, her biri bilinçli ve her biri kuralı biliyor. Kapsüllemenin bütün ayrıntıları Kapsülleme bölümünde ele alınacak.

::: warning Her özelliğe `{ get; set; }` yazmak
Bir sınıfın bütün özellikleri `{ get; set; }` ise, sınıf değiştirilebilir değil, savunmasızdır: Programın her satırı her değeri, her sırayla değiştirebilir. Yeni bir özellik yazarken varsayılanınız yalnızca `get` olsun; değişmesi gerekiyorsa `private set` ve o değişikliği yapan, adı iş dilinden gelen bir metot ekleyin.
:::

## Değiştirilebilir mi, değişmez mi?

Karar çoğu zaman şu soruya iner: Bu nesnenin bir kimliği ve yaşam döngüsü var mı, yoksa yalnızca bir değer mi?

| Tür | Örnek | Seçim |
| --- | --- | --- |
| Kimliği olan, zamanla değişen varlık | `BankaHesabi`, `Siparis`, `Sepet` | Değiştirilebilir `class`; `private set`, iş metotları, doğrulama |
| Değer taşıyan küçük tür | `Para`, `Adres`, `TarihAraligi` | Değişmez `class`, `record` ya da `readonly struct` |
| Bir sonucu adım adım kuran yardımcı | `StringBuilder`, `ImmutableList<T>.Builder` | Değiştirilebilir, kısa ömürlü ve yerel; sonucu değişmez |
| Sık değişen büyük koleksiyon | Bir önbellek, bir kuyruk | Değiştirilebilir koleksiyon, sınıfın içinde gizli |
| Programın ömrü boyunca okunan tablo | İl kodları, ayarlar | `FrozenDictionary` ya da değişmez bir `record` |

::: tip Akılda tutun
Değişebilen bir nesne yazmak bir hata değildir; değişikliği herkese açmak hatadır. Değiştirilebilir bir sınıfta durum gizli kalır, değişiklik iş adı taşıyan metotlardan geçer, her metot önce doğrular ve dışarıya yalnızca okunabilen bir görünüm çıkar.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| değiştirilebilir sınıf | mutable class | Nesnelerinin durumu oluşturulduktan sonra değişebilen sınıf. |
| varlık | entity | Kimliği önemli olan, zaman içinde değişen ama hep aynı kalan nesne. |
| kurucu | builder | Bir sonucu adım adım hazırlayan değiştirilebilir yardımcı nesne (`StringBuilder`). |
| takma ad oluşturma | aliasing | Aynı nesneye birden çok referansla erişilmesi. |
| numaralandırıcı | enumerator | `foreach`'in bir koleksiyonda nerede olduğunu tutan nesne. |
| dizinleyici | indexer | Nesneye `nesne[i]` biçiminde erişim sağlayan üye. |
| iş parçacığı | thread | Bir programın içinde aynı anda çalışabilen yürütme hattı. |
| kayıp güncelleme | lost update | Eşzamanlı iki yazmadan birinin ötekinin üzerine yazılıp kaybolması. |
| kilit | lock | Bir kod bloğunu aynı anda tek bir iş parçacığının çalıştırmasını sağlayan düzenek. |
| salt okunur görünüm | read-only view | Bir koleksiyonu değiştirmeden okumaya izin veren, ama değişikliklerini gösteren sarmalayıcı. |
| değişiklik bildirimi | change notification | Nesnenin durumu değiştiğinde ilgilenenlere haber vermesi (`INotifyPropertyChanged`). |
| veri bağlama | data binding | Arayüz öğelerinin bir nesnenin özelliklerine bağlanıp değişiklikleri otomatik göstermesi. |

## Özet

::: tip Özet
- Değiştirilebilir sınıf, nesnelerinin durumu zamanla değişen sınıftır. Yaşam döngüsü olan varlıklar, kurucular ve yoğun değişen büyük koleksiyonlar için doğru seçimdir.
- `StringBuilder` gibi kurucular çok adımlı bir işi tek nesne üzerinde yapar ve sonunda değişmez bir sonuç verir. Kısa ömürlü ve yerel kaldıkları sürece risk taşımazlar.
- Paylaşılan değiştirilebilir bir nesne, onu kullanan herkesi etkiler. Statik bir "varsayılan" nesneyi paylaşmak yerine her isteyene yenisini verin ya da nesneyi değişmez yapın.
- `foreach` ile dolaşılan bir `List<T>` döngü sırasında değiştirilemez (`InvalidOperationException`). `RemoveAll` kullanın ya da bir kopyayı dolaşın.
- Eşitliğe katılan alanlar değişirse nesne `HashSet` ve `Dictionary` içinde kaybolur.
- Listedeki ya da özellikteki bir yapı okunduğunda kopyalanır (CS1612, CS1654). Değiştirilebilir yapı yazmayın.
- Paylaşılan değiştirilebilir bir nesneyi birden çok iş parçacığından değiştirmek güncelleme kaybettirir; `lock` (C# 13 ile `System.Threading.Lock`) ya da değişmezlik gerekir.
- Değişikliği denetim altında tutmanın araçları: `private set`, iş adı taşıyan metotlar, önce doğrulayıp sonra değiştirmek, salt okunur görünüm ve değişiklik bildirimi.
:::

## Kaynaklar

- [Microsoft Learn: System.Text.StringBuilder class (supplemental API remarks)](https://learn.microsoft.com/en-us/dotnet/fundamentals/runtime-libraries/system-text-stringbuilder)
- [Microsoft Learn: `List<T>.GetEnumerator` Method](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.list-1.getenumerator)
- [Microsoft Learn: Struct Design (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/struct)
- [Microsoft Learn: The lock statement](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/lock)
- [Microsoft Learn: INotifyPropertyChanged Interface](https://learn.microsoft.com/en-us/dotnet/api/system.componentmodel.inotifypropertychanged)
- [Microsoft Learn: Records (C# reference), Immutability](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/record)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
