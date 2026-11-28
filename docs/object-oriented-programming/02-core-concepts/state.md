---
title: Durum (State)
description: Bir nesnenin durumunun ne olduğu ve zamanla nasıl değiştiği, geçerli ve geçersiz durumlar, değişmez koşullar, enum ile durum makinesi, durumu korumanın dört yolu, türetilebilen bilgiyi saklamamak, yarım kalan değişiklikler, değiştirilebilir ve değişmez nesneler, durumsuz nesneler.
---

# Durum (State)

Bir nesnenin durumu (**state**), o nesnenin belli bir anda taşıdığı verilerin tamamıdır. Bir siparişin hangi ürünleri içerdiği ve kargoda olup olmadığı, bir kapının açık mı kilitli mi olduğu, bir sayacın kaçta kaldığı birer durumdur. Nesne yönelimli programlamada nesnelerin asıl işi, bu durumu tutmak ve onu her zaman anlamlı bir halde korumaktır.

Bu sayfada durumu bir fotoğraf gibi düşünmeyi, bir nesne için hangi durumların geçerli hangilerinin geçersiz olduğunu belirlemeyi ve nesnenin geçersiz bir duruma düşmesini engellemenin yollarını göreceksiniz. Durumu değiştiren metotların kendisi, yani nesnenin davranışı, bir sonraki konu olan [Davranış](./behavior) sayfasında ele alınıyor.

::: info Bu konuda
- Durum nedir: bir nesnenin anlık fotoğrafı
- Durum zamanla nasıl değişir?
- Geçerli ve geçersiz durumlar; değişmez koşullar
- Durum makinesi: hangi durumdan hangisine geçilebilir?
- Durumu korumanın dört yolu
- Değiştirilebilir ve değişmez nesneler
- Durumsuz nesneler
:::

## Durum nedir?

[Nesne](./object) konusunda bir nesnenin üç özelliği olduğunu gördünüz: durum, davranış ve kimlik. Durum, bunların "ne biliyor?" sorusuna cevap veren kısmıdır. C#'ta durum, nesnenin **alanlarında** (**field**) saklanır; [Alan](./field) ve [Özellik](./property) konuları bu alanların nasıl tanımlandığını anlatıyor.

Durumu düşünmenin en kolay yolu onu bir fotoğraf olarak düşünmektir. Bir nesnenin bütün alanlarının belli bir andaki değerlerini bir kağıda yazarsanız, o anki durumunu yazmış olursunuz. Bir sonraki metot çağrısında alanlardan biri değişirse, nesne yeni bir duruma geçmiş olur. Nesne aynı nesnedir; değişen yalnızca fotoğrafıdır.

İki gözlem önemlidir:

- **Aynı sınıftan iki nesne farklı durumlarda olabilir.** Bir sipariş kargodayken öteki hala hazırlanıyor olabilir. Sınıf, hangi alanların olacağını söyler; değerleri her nesne kendisi taşır.
- **Aynı nesne zaman içinde farklı durumlarda olur.** Bugün hazırlanan sipariş yarın kargoda, ertesi gün teslim edilmiş olur.

## Durum zamanla değişir

Bir e-ticaret sitesindeki siparişi modelleyelim. Siparişin bir numarası, bir ürün listesi ve bir aşaması var. Aşama, C#'ın numaralandırma (**enum**) tipiyle tutuluyor: enum, adlandırılmış sabit değerlerden oluşan küçük bir tiptir ve değişkenin yalnızca bu değerlerden birini alabilmesini sağlar.

```csharp
var siparis = new Siparis(1042);
Console.WriteLine(siparis);

siparis.UrunEkle("Klavye");
siparis.UrunEkle("Fare");
Console.WriteLine(siparis);

siparis.KargoyaVer();
Console.WriteLine(siparis);

try
{
    siparis.UrunEkle("Mousepad");
}
catch (InvalidOperationException hata)
{
    Console.WriteLine($"Reddedildi: {hata.Message}");
}

siparis.TeslimEt();
Console.WriteLine(siparis);

enum SiparisDurumu { Hazirlaniyor, Kargoda, TeslimEdildi, IptalEdildi }

class Siparis
{
    private readonly List<string> _urunler = [];

    public int No { get; }
    public SiparisDurumu Durum { get; private set; } = SiparisDurumu.Hazirlaniyor;

    public Siparis(int no) => No = no;

    public void UrunEkle(string urun)
    {
        if (Durum != SiparisDurumu.Hazirlaniyor)
            throw new InvalidOperationException($"{Durum} durumundaki siparişe ürün eklenemez.");

        _urunler.Add(urun);
    }

    public void KargoyaVer()
    {
        if (Durum != SiparisDurumu.Hazirlaniyor)
            throw new InvalidOperationException($"{Durum} durumundaki sipariş kargoya verilemez.");
        if (_urunler.Count == 0)
            throw new InvalidOperationException("Boş sipariş kargoya verilemez.");

        Durum = SiparisDurumu.Kargoda;
    }

    public void TeslimEt()
    {
        if (Durum != SiparisDurumu.Kargoda)
            throw new InvalidOperationException($"{Durum} durumundaki sipariş teslim edilemez.");

        Durum = SiparisDurumu.TeslimEdildi;
    }

    public void IptalEt()
    {
        if (Durum != SiparisDurumu.Hazirlaniyor)
            throw new InvalidOperationException($"{Durum} durumundaki sipariş iptal edilemez.");

        Durum = SiparisDurumu.IptalEdildi;
    }

    public override string ToString() => $"#{No}: {Durum}, {_urunler.Count} ürün";
}
```

```text
#1042: Hazirlaniyor, 0 ürün
#1042: Hazirlaniyor, 2 ürün
#1042: Kargoda, 2 ürün
Reddedildi: Kargoda durumundaki siparişe ürün eklenemez.
#1042: TeslimEdildi, 2 ürün
```

Siparişin durumu üç parçadan oluşur: `No`, `_urunler` listesi ve `Durum`. Her `Console.WriteLine(siparis)` satırı, o anki durumun bir fotoğrafını çeker; `ToString` metodu bu fotoğrafı okunur bir metne çevirir.

- Sipariş, yapıcıdan "hazırlanıyor, 0 ürün" durumuyla çıktı.
- İki `UrunEkle` çağrısı ürün listesini değiştirdi; aşama aynı kaldı.
- `KargoyaVer` aşamayı değiştirdi; ürün listesi aynı kaldı.
- Kargodaki siparişe ürün ekleme denemesi reddedildi. Durum hiç değişmedi; bir sonraki fotoğrafta da 2 ürün görünüyor.
- `TeslimEt`, siparişi son aşamasına taşıdı.

<OopStateSnapshotsDiagram />

Dikkat ederseniz programın hiçbir satırı `siparis.Durum = ...` yazmıyor. `Durum` özelliğinin `private set` olması yüzünden yazamaz da. Durumu yalnızca siparişin kendi metotları değiştirebilir ve her metot, değişikliği yapmadan önce kuralları denetler.

## Geçerli ve geçersiz durumlar

Bir nesnenin alanlarının alabileceği değerlerin bütün kombinasyonları anlamlı değildir. `Siparis` için şu durumlar anlamsızdır:

- Hiç ürünü olmadığı halde kargoya verilmiş bir sipariş.
- Teslim edildikten sonra içine ürün eklenmiş bir sipariş.
- Aşaması `"Hazirlaniyor "` (sonunda bir boşlukla) olan bir sipariş.

Bir nesne için her zaman doğru olması gereken kurallara değişmez koşul (**invariant**) denir. [Sınıf](./class) konusunda aynı kavramı sınıf değişmezi (**class invariant**) adıyla gördünüz; ikisi aynı şeyi anlatır. `Siparis` sınıfının değişmez koşulları şöyle yazılabilir: "Aşama, dört geçerli değerden biridir", "Hazırlanıyor aşamasında değilse ürün listesi değişmez", "Kargoya verilmiş ya da teslim edilmiş bir siparişte en az bir ürün vardır". Bir nesnenin durumu bütün değişmez koşullarını sağlıyorsa **geçerli**, en az birini çiğniyorsa **geçersiz** bir durumdadır.

::: info Değişmez koşul ve değişmezlik farklı şeylerdir
"Değişmez koşul" (**invariant**) nesnenin değerlerinin değişmediği anlamına gelmez; değerler değişir, ama hangi değer olursa olsun bu kural doğru kalır. Nesnenin değerlerinin hiç değişmemesi ise **değişmezlik** (**immutability**) adını taşır ve aşağıda ayrıca ele alınıyor.
:::

Kuralları sınıfın içine koymazsanız ne olacağını görmek için aynı siparişi bütün alanları dışarıya açık bir sınıfla yazalım:

```csharp
var siparis = new Siparis { No = 1043 };
siparis.Durum = "TeslimEdildi";
siparis.Urunler.Clear();
siparis.Durum = "Hazirlaniyor ";

Console.WriteLine($"#{siparis.No}: '{siparis.Durum}', {siparis.Urunler.Count} ürün");

class Siparis
{
    public int No;
    public string Durum = "Hazirlaniyor";
    public List<string> Urunler = [];
}
```

```text
#1043: 'Hazirlaniyor ', 0 ürün
```

Derleyici bu programa hiçbir itiraz etmedi. Sipariş, hiç kargoya verilmeden "teslim edildi" oldu, sonra yanlış yazılmış bir aşamaya geri döndü. Aşama bir `string` olduğu için `"Hazirlaniyor "` ile `"Hazirlaniyor"` farklı değerlerdir ve bu siparişi "hazırlanan siparişler" listesinde arayan her kod onu bulamaz. Hatanın kaynağı programın herhangi bir satırı olabilir; çünkü her satır durumu değiştirebilir.

::: warning Geçersiz durum, hatanın oluştuğu yerde değil, çok sonra ortaya çıkar
Geçersiz bir durum, onu oluşturan satırda hata vermez. Sipariş veritabanına kaydedilir, günler sonra bir rapor yanlış çıkar ve siz o yanlış değerin hangi satırdan geldiğini aramaya başlarsınız. OOP'nin bu soruna cevabı, geçersiz durumun hiç oluşamamasını sağlamaktır: kurallar nesnenin içinde, değişikliğin yapıldığı tek yerde denetlenir.
:::

## Durum makinesi

`Siparis` sınıfında aşama rastgele değişmez; her aşamadan yalnızca belli aşamalara geçilebilir. Bunu bir çizimle göstermek, kodu okumaktan daha kolaydır. Durumları kutular, izin verilen geçişleri de oklar olarak çizen bu tür şemalara **durum makinesi** (**state machine**) denir:

<OopStateOrderMachineDiagram />

Şemada olmayan her ok, kodda bir `InvalidOperationException`'dır. "Teslim edildi" durumundan çıkan ok yoktur; bu yüzden teslim edilmiş bir sipariş ne iptal edilebilir ne de yeniden kargoya verilebilir. Şemayı çizmek, unuttuğunuz geçişleri de gösterir: Örneğin "kargodaki sipariş iade edilebilir mi?" sorusu, şema çizilirken sorulur, müşteri şikayet ettiğinde değil.

Enum kullanmak da bir korumadır. `Durum` özelliği `string` değil `SiparisDurumu` tipinde olduğu için, `"Hazirlaniyor "` gibi yanlış yazılmış bir değer derleyiciden geçemez.

::: tip Akılda tutun
Bir nesnenin aşamaları varsa, önce durum makinesini çizin. Şemadaki her ok bir metot, şemada olmayan her ok bir hata olur.
:::

## Durumu korumanın dört yolu

### 1. Alanları gizleyin

Durumu tutan alanlar `private` olmalıdır. Dışarıya açılması gereken değerler, yalnızca okunabilen özellikler (`{ get; }` ya da `{ get; private set; }`) olarak açılır. Böylece durumu değiştirmenin tek yolu sınıfın metotları olur. Bu fikir, [OOP'nin avantajları](../01-introduction/advantages) konusunda anlatılan kapsüllemenin (**encapsulation**) özüdür ve ayrıntıları kapsülleme bölümünde ele alınacak.

### 2. Geçerli bir durumla başlayın

Nesne, yapıcıdan geçerli bir durumda çıkmalıdır. `Siparis` yapıcısı aşamayı "hazırlanıyor" olarak, ürün listesini de boş ama var olan bir liste olarak başlatır. Hiçbir sipariş `null` bir ürün listesiyle doğamaz. Yapıcının bu görevi [Yapıcı metot](./constructor) konusunda anlatıldı.

### 3. Önce denetleyin, sonra değiştirin

Her metot, nesneyi bir geçerli durumdan başka bir geçerli duruma taşımalıdır. Bunun için denetimler, ilk değişiklikten **önce** yapılmalıdır. Sırayı karıştıran bir depo sınıfına bakalım:

```csharp
var depo = new Depo();
depo.Ekle("Vida", 10);

try
{
    depo.Cikar("Vida", 25);
}
catch (InvalidOperationException hata)
{
    Console.WriteLine($"Reddedildi: {hata.Message}");
}

Console.WriteLine($"Vida stoğu: {depo.Stok("Vida")}");

class Depo
{
    private readonly Dictionary<string, int> _stok = [];

    public void Ekle(string urun, int adet) => _stok[urun] = Stok(urun) + adet;

    public void Cikar(string urun, int adet)
    {
        _stok[urun] -= adet;

        if (_stok[urun] < 0)
            throw new InvalidOperationException($"{urun} için yeterli stok yok.");
    }

    public int Stok(string urun) => _stok.GetValueOrDefault(urun);
}
```

```text
Reddedildi: Vida için yeterli stok yok.
Vida stoğu: -15
```

İşlem reddedildi, ama stok -15'e düştü. `Cikar` önce stoğu azalttı, sonra kontrol etti; istisna fırlatıldığında değişiklik çoktan yapılmıştı. Çağıran kod "reddedildi" mesajını görüp her şeyin yolunda olduğunu düşünür, oysa nesne artık geçersiz bir durumdadır. Düzeltme, iki satırın yerini değiştirmektir:

```csharp
public void Cikar(string urun, int adet)
{
    if (Stok(urun) < adet)
        throw new InvalidOperationException($"{urun} için yeterli stok yok.");

    _stok[urun] -= adet;
}
```

```text
Reddedildi: Vida için yeterli stok yok.
Vida stoğu: 10
```

Artık istisna fırlatıldığında nesneye hiç dokunulmamış olur. Bir metot ya işini tamamen yapar ya da durumu hiç değiştirmez.

::: warning Yarım kalan değişiklik
Bir metot durumun birden çok parçasını değiştiriyorsa (örneğin bir depodan çıkarıp ötekine ekliyorsa), aradaki bir hata nesneyi "yarı yolda" bırakabilir. Bütün denetimleri ilk değişiklikten önce yapın. Değişikliğin kendisi de hata verebiliyorsa, yeni durumu önce yerel değişkenlerde hesaplayın ve alanlara en sonda, tek seferde atayın.
:::

### 4. Türetilebilen bilgiyi ayrıca saklamayın

Durumun bir parçası başka parçalardan hesaplanabiliyorsa, onu ayrı bir alanda tutmak, iki parçanın zamanla birbirinden kopması için bir fırsattır. Bir alışveriş sepeti düşünün:

```csharp
var sepet = new Sepet();
sepet.Ekle("Kitap", 120m);
sepet.Ekle("Kalem", 30m);
sepet.Cikar("Kalem");

Console.WriteLine($"Kalem sayısı: {sepet.KalemSayisi}, Toplam: {sepet.Toplam} TL");

class Sepet
{
    private readonly Dictionary<string, decimal> _kalemler = [];

    public decimal Toplam { get; private set; }
    public int KalemSayisi => _kalemler.Count;

    public void Ekle(string urun, decimal fiyat)
    {
        _kalemler[urun] = fiyat;
        Toplam += fiyat;
    }

    public void Cikar(string urun)
    {
        _kalemler.Remove(urun);
    }
}
```

```text
Kalem sayısı: 1, Toplam: 150 TL
```

Sepette yalnızca 120 TL'lik kitap kaldı, ama toplam 150 TL görünüyor. `Ekle` hem kalemleri hem toplamı güncelliyor; `Cikar` ise toplamı güncellemeyi unuttu. Toplam zaten kalemlerden hesaplanabilen bir bilgi olduğu için, onu saklamak yerine her istendiğinde hesaplamak bu hatayı tamamen ortadan kaldırır:

```csharp
class Sepet
{
    private readonly Dictionary<string, decimal> _kalemler = [];

    public decimal Toplam => _kalemler.Values.Sum();
    public int KalemSayisi => _kalemler.Count;

    public void Ekle(string urun, decimal fiyat) => _kalemler[urun] = fiyat;

    public void Cikar(string urun) => _kalemler.Remove(urun);
}
```

```text
Kalem sayısı: 1, Toplam: 120 TL
```

Artık toplamı güncellemeyi unutmak mümkün değildir, çünkü güncellenecek bir toplam yoktur. Sepetin durumu yalnızca kalemlerden oluşur; toplam, o durumdan türetilen bir değerdir. Çok büyük listelerde hesaplamanın maliyeti önemliyse toplamı saklamayı yine seçebilirsiniz; ama o zaman her değişikliğin onu güncellediğinden emin olmak sizin sorumluluğunuzdadır.

::: tip Akılda tutun
Bir nesnenin durumunu olabildiğince küçük tutun. Saklanan her ek değer, geri kalanıyla tutarlı kalması gereken bir kural daha demektir.
:::

## Değiştirilebilir ve değişmez nesneler

Şimdiye kadarki nesnelerin hepsi **değiştirilebilirdi** (**mutable**): oluşturulduktan sonra durumları değişti. Bazı nesnelerin durumu ise oluşturulduktan sonra hiç değişmez. Bunlara **değişmez** (**immutable**) nesneler denir. Değişmez bir nesneyi "değiştirmek" istediğinizde, istediğiniz farkla yeni bir nesne oluşturursunuz:

```csharp
var ilk = new Konum(41.01, 28.97);
var yeni = ilk with { Boylam = 29.02 };

Console.WriteLine(ilk);
Console.WriteLine(yeni);

record Konum(double Enlem, double Boylam);
```

```text
Konum { Enlem = 41,01, Boylam = 28,97 }
Konum { Enlem = 41,01, Boylam = 29,02 }
```

`Konum` bir `record` tipidir (C# 9). Microsoft'un belgesine göre parantezle yazılan bu tür bir kayıtta derleyici, değerleri yalnızca oluşturulurken verilebilen (`init`) özellikler üretir; `ilk.Boylam = 29.02` yazmak derlenmez. `with` ifadesi, `ilk`'in bir kopyasını oluşturup yalnızca `Boylam`'ı değiştirir. Belge buna **yıkıcı olmayan değişiklik** (**nondestructive mutation**) der: `ilk` olduğu gibi kalır, `yeni` ayrı bir nesnedir. Ondalık sayılardaki virgül, Türkçe bölge ayarından gelir.

Değişmez nesnelerin büyük bir avantajı vardır: Durumları değişmediği için bir kez geçerli oluşturulduysa sonsuza kadar geçerlidir ve iki değişken onu paylaştığında biri ötekini şaşırtamaz. Martin Fowler, iki değişkenin aynı değiştirilebilir nesneyi paylaşmasından doğan bu hatalara **takma ad hatası** (**aliasing bug**) der ve değer taşıyan nesnelerin değişmez olmasını önerir. Bu konu [Fonksiyonel programlama](../01-introduction/functional-programming) ve [Referans](./reference) konularında daha ayrıntılı anlatılıyor.

Her nesneyi değişmez yapmak ise doğru değildir. Bir siparişin aşaması değişir; bu, onun doğasıdır. Konum, para tutarı, tarih aralığı gibi **değer** taşıyan nesneler değişmez olmaya iyi adaydır. Sipariş, müşteri, hesap gibi zaman içinde yaşayan ve değişen nesneler ise değiştirilebilir kalır; onları korumanın yolu yukarıdaki dört kuraldır. Bu ayrımın kimlikle ilgili tarafı [Kimlik](./identity) konusunda.

::: warning `record` her şeyi değişmez yapmaz
Microsoft'un belgesi, `record` sözcüğünün tek başına bir nesneyi değişmez yapmadığını vurgular. Kayıt gövdesine `{ get; set; }` ile yazılmış bir özellik değiştirilebilir. Kaydın bir özelliği bir liste ya da diziyse, o özelliğe başka bir liste atanamasa bile listenin içi değiştirilebilir. Değişmezlik, kaydın içindeki her şey değişmez olduğunda gerçek olur.
:::

## Durumsuz nesneler

Bazı nesnelerin hiç durumu yoktur. Bir metni biçimlendiren, bir tutarın vergisini hesaplayan ya da bir e-posta adresini doğrulayan bir sınıf, her çağrıda yalnızca parametrelerine bakar ve hiçbir alanı değiştirmez. Böyle **durumsuz** (**stateless**) nesneler en kolay test edilen ve en güvenle paylaşılan nesnelerdir: Kaç kez, hangi sırayla, hangi iş parçacığından çağırırsanız çağırın aynı girdiye aynı cevabı verirler.

Durumsuz bir sınıf, çoğu zaman bir davranış grubunu bir arada tutmak ya da bir arayüzün arkasına koymak için vardır. [OOP'nin dezavantajları](../01-introduction/disadvantages) konusunda anlatılan paylaşılan değiştirilebilir durum sorunları, durumsuz nesnelerde hiç ortaya çıkmaz. İyi bir tasarımda durum, ona gerçekten ihtiyaç duyan az sayıda nesnede toplanır.

::: tip Akılda tutun
Durum, bir nesnenin en değerli ve en tehlikeli parçasıdır. Onu küçük tutun, gizleyin ve yalnızca kuralları denetleyen metotlarla değiştirin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| durum | state | Bir nesnenin belli bir andaki verilerinin tamamı. |
| değişmez koşul | invariant | Bir nesne için her zaman doğru olması gereken kural. |
| geçerli durum | valid state | Bütün değişmez koşulları sağlayan durum. |
| durum makinesi | state machine | Durumları ve aralarındaki izin verilen geçişleri gösteren model. |
| numaralandırma | enum | Adlandırılmış sabit değerlerden oluşan tip. |
| değiştirilebilir | mutable | Oluşturulduktan sonra durumu değişebilen. |
| değişmez | immutable | Oluşturulduktan sonra durumu değişmeyen. |
| değişmezlik | immutability | Nesnelerin değişmez olması ilkesi. |
| yıkıcı olmayan değişiklik | nondestructive mutation | Nesneyi değiştirmek yerine farklı bir kopyasını oluşturmak (`with`). |
| takma ad hatası | aliasing bug | İki değişkenin paylaştığı nesnenin biri üzerinden değiştirilip ötekini şaşırtması. |
| durumsuz | stateless | Hiç alanı ya da değişen verisi olmayan. |

## Özet

::: tip Özet
- Durum, bir nesnenin alanlarındaki değerlerin belli bir andaki fotoğrafıdır. Aynı sınıftan nesneler farklı durumlarda olabilir; aynı nesne zamanla farklı durumlara geçer.
- Değişmez koşullar, bir nesne için her zaman doğru olması gereken kurallardır. Hepsini sağlayan durum geçerlidir.
- Aşamaları olan nesneler için durum makinesi çizin ve aşamayı `string` yerine `enum` ile tutun.
- Durumu korumanın dört yolu: alanları gizlemek, geçerli bir durumla başlamak, önce denetleyip sonra değiştirmek ve türetilebilen bilgiyi ayrıca saklamamak.
- Değişmez nesneler (`record` ve `with`) bir kez geçerli oluşturulduktan sonra hep geçerli kalır; değer taşıyan nesneler için uygundur.
- Durumsuz nesneler en kolay test edilen ve en güvenle paylaşılan nesnelerdir.
:::

## Kaynaklar

- [Microsoft Learn: C# record types](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/records)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Martin Fowler: Value Object](https://martinfowler.com/bliki/ValueObject.html)
