---
title: Nesne bileşimi (Object Composition)
description: Nesneleri başka nesnelerden kurmak; sahip olma (has-a) ilişkisi, işi parçalara devretmek, UML'de bileşim ile toplama farkı, parçaları dışarıya sızdırmamak, parçayı arayüzle değiştirilebilir kılmak, kalıtım yerine bileşim ve parçaların yaşam döngüsünde kimin neyi kapattığı.
---

# Nesne bileşimi (Object Composition)

Gerçek dünyadaki şeylerin çoğu başka şeylerden oluşur: Bir arabanın motoru ve tekerlekleri, bir siparişin kalemleri, bir bilgisayarın işlemcisi ve belleği vardır. Nesne yönelimli programlar da büyük nesneleri küçük nesnelerden kurar. Bir nesnenin, başka nesneleri alanlarında tutarak ve işin bir kısmını onlara bırakarak oluşturulmasına **nesne bileşimi** (**object composition**) denir.

İlk bölümde bileşimi iki yerde gördünüz: [OOP'nin avantajları](../01-introduction/advantages) sayfasında yeniden kullanımın bir aracı olarak, [OOP'nin dezavantajları](../01-introduction/disadvantages) sayfasında da kırılgan taban sınıf sorununa karşı bir çare olarak. Bu sayfa bileşimi kendi başına ele alır: Parçalar nasıl seçilir, kime aittir, nasıl korunur ve ne zaman ortadan kalkar?

::: info Bu konuda
- Sahip olma ilişkisi: "türüdür" ile "sahiptir" farkı
- Bir nesneyi parçalardan kurmak ve işi parçalara devretmek
- Bileşim ve toplama: parça kime ait?
- Parçaları dışarıya sızdırmamak
- Parçayı arayüzle değiştirilebilir kılmak
- Kalıtım yerine bileşim
- Parçaların yaşam döngüsü: kim kapatır?
:::

## Sahip olma ilişkisi

İki sınıf arasındaki ilişkiyi adlandırmanın kolay bir yolu, onları bir cümlede birleştirmektir:

- "Sipariş bir kalem **listesine sahiptir**." Bu bir **sahip olma** (**has-a**) ilişkisidir; bileşimle kurulur.
- "E-posta bildirimi bir bildirim **türüdür**." Bu bir **türüdür** (**is-a**) ilişkisidir; kalıtımla kurulur.

Sahip olma ilişkisinde bir nesne, diğerini bir alanında tutar. Sipariş kalemleri siparişin bir parçasıdır; ama sipariş bir kalem değildir, kalem de bir sipariş değildir. İkisi ayrı sınıflardır ve aralarındaki bağ, bir sınıfın içindeki bir alandan ibarettir.

Bileşimin dayandığı fikir, [Referans](./reference) konusunda gördüğünüz şeydir: Bir nesnenin alanı başka bir nesneye referans tutabilir. Nesneler böylece birbirine bağlanır ve büyük bir yapı, küçük ve anlaşılır parçalardan oluşur.

::: tip Akılda tutun
İki sınıf arasındaki ilişkiyi bir cümleyle söyleyin. "A, B'ye sahiptir" diyorsanız bileşim, "A bir B'dir" diyorsanız kalıtım düşünün.
:::

## Bir nesneyi parçalardan kurmak

Bir kırtasiye mağazasının sipariş sistemini düşünün. Bir sipariş, bir müşteriye ve birkaç kaleme sahiptir; her kalemin bir ürünü, adedi ve birim fiyatı vardır.

```csharp
var ayse = new Musteri("Ayşe");

var ilkSiparis = new Siparis(ayse);
ilkSiparis.KalemEkle("Kalem", 3, 15);
ilkSiparis.KalemEkle("Defter", 2, 40);

var ikinciSiparis = new Siparis(ayse);
ikinciSiparis.KalemEkle("Silgi", 5, 8);

Console.WriteLine($"İlk sipariş:    {ilkSiparis.KalemSayisi} kalem, toplam {ilkSiparis.Toplam} TL");
Console.WriteLine($"İkinci sipariş: {ikinciSiparis.KalemSayisi} kalem, toplam {ikinciSiparis.Toplam} TL");
Console.WriteLine($"Aynı müşteri mi? {ReferenceEquals(ilkSiparis.Musteri, ikinciSiparis.Musteri)}");

class Musteri(string ad)
{
    public string Ad { get; } = ad;
}

record SiparisKalemi(string Urun, int Adet, int BirimFiyat)
{
    public int Tutar => Adet * BirimFiyat;
}

class Siparis(Musteri musteri)
{
    private readonly List<SiparisKalemi> _kalemler = [];

    public Musteri Musteri { get; } = musteri;
    public int KalemSayisi => _kalemler.Count;
    public int Toplam => _kalemler.Sum(kalem => kalem.Tutar);

    public void KalemEkle(string urun, int adet, int birimFiyat)
    {
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(adet);
        _kalemler.Add(new SiparisKalemi(urun, adet, birimFiyat));
    }
}
```

```text
İlk sipariş:    2 kalem, toplam 125 TL
İkinci sipariş: 1 kalem, toplam 40 TL
Aynı müşteri mi? True
```

`Siparis` sınıfı iki parçadan oluşuyor:

- **`_kalemler` listesi**, siparişin içinde `= []` ile oluşturuluyor. Kalemler de listeye `KalemEkle` metodunun içinde, `new SiparisKalemi(...)` ile ekleniyor. Dışarıdaki kod hiçbir kalemi doğrudan oluşturmuyor; yalnızca "şu üründen şu kadar ekle" diyor.
- **`Musteri` özelliği**, yapıcıdan geliyor. Müşteri nesnesi siparişten önce, dışarıda oluşturuldu (`var ayse = new Musteri("Ayşe")`). İki sipariş aynı müşteri nesnesini gösteriyor; `ReferenceEquals` bu yüzden `True` verdi.

Programın son satırına kadar `Toplam`'ın nasıl hesaplandığını hiçbir yerde düşünmek zorunda kalmadık. `Siparis.Toplam`, işi kalemlere bırakır: Her kalem kendi tutarını bilir (`Adet * BirimFiyat`), sipariş yalnızca bunları toplar. Bir nesnenin bir işi kendisi yapmak yerine parçalarından birine bırakmasına **yetki devri** (**delegation**) denir. Bileşimin asıl gücü buradadır: Her sınıf küçük bir işi iyi yapar, büyük iş bu küçük işlerin birleşiminden çıkar.

## Bileşim ve toplama: parça kime ait?

Yukarıdaki iki parça aynı biçimde yazıldı (ikisi de bir alan), ama siparişle ilişkileri farklıdır. Kalemler siparişe **aittir**; müşteri ise siparişle yalnızca **ilişkilidir**. UML (**Unified Modeling Language**, yazılım tasarımını çizmek için kullanılan standart gösterim) bu iki ilişkiyi ayrı adlarla anar:

- **Bileşim** (**composition**) güçlü bir sahip olma ilişkisidir. Parçalar bütüne aittir ve onunla birlikte yaşar. Bütün ortadan kalkınca parçaları da kalkar. UML'de bütünün ucunda **dolu bir baklava** ile çizilir.
- **Toplama** (**aggregation**) zayıf bir sahip olma ilişkisidir. Bütün parçayı kullanır, ama ona sahip değildir. Parça bütünden önce de olabilir, sonra da yaşayabilir ve birçok bütün tarafından paylaşılabilir. UML'de **boş bir baklava** ile çizilir. Wikipedia'daki örnekte üniversite bölümleri kapatılsa bile o bölümlerdeki profesörler var olmaya devam eder.

<OopCompositionAggregationDiagram />

C#'ta bu iki ilişki için ayrı bir anahtar sözcük yoktur; ikisi de bir alandır. Farkı kodun kendisi belirler. Bir parçanın bileşim mi toplama mı olduğunu üç soruyla anlayabilirsiniz:

| Soru | Bileşim | Toplama |
| --- | --- | --- |
| Parçayı kim oluşturuyor? | Bütün, kendi içinde (`new` sınıfın içinde) | Dışarıdaki kod; bütüne yapıcıyla ya da bir özellikle veriliyor |
| Parçaya başka kim referans tutuyor? | Kimse; bütün onu dışarıya vermiyor | Başka nesneler de tutabilir |
| Bütün erişilemez olunca parçaya ne oluyor? | O da erişilemez olur ve birlikte toplanır | Başka bir referans varsa yaşamaya devam eder |

Son satır, [Nesne yaşam döngüsü](./object-lifecycle) konusundaki erişilebilirlik kuralının doğrudan sonucudur. `ilkSiparis` değişkeni bırakılırsa, siparişin `_kalemler` listesine ve kalemlere ulaşan tek yol da kopar; hepsi birlikte çöp olur. Müşteri nesnesine ise `ayse` değişkeninden ve ikinci siparişten hala yol vardır; o yaşamaya devam eder. C#'ta "bütünle birlikte ölmek", parçaya giden bütün yolların bütünün içinden geçmesi demektir.

<OopCompositionTreeDiagram />

::: tip Akılda tutun
Bileşimde parçayı bütün oluşturur ve kimseyle paylaşmaz; toplamada parça dışarıdan gelir ve paylaşılabilir. C#'ta bu fark bir anahtar sözcükte değil, `new`'un nerede yazıldığında ve referansın kimlere verildiğinde görünür.
:::

## Parçaları dışarıya sızdırmamak

Bir parçanın bütüne ait olması, onu yalnızca bütünün değiştirebilmesi demektir. `Siparis`'in kuralı basittir: Adet sıfırdan büyük olmalıdır ve `KalemEkle` bunu denetler. Ama sınıfa, kalemleri dışarıdan görmek için masum görünen bir özellik eklendiğinde ne olur?

```csharp
var siparis = new Siparis();
siparis.KalemEkle("Kalem", 3, 15);

siparis.Kalemler.Add(new SiparisKalemi("Defter", -10, 40));
Console.WriteLine($"Toplam: {siparis.Toplam} TL");

record SiparisKalemi(string Urun, int Adet, int BirimFiyat)
{
    public int Tutar => Adet * BirimFiyat;
}

class Siparis
{
    private readonly List<SiparisKalemi> _kalemler = [];

    public List<SiparisKalemi> Kalemler => _kalemler;
    public int Toplam => _kalemler.Sum(kalem => kalem.Tutar);

    public void KalemEkle(string urun, int adet, int birimFiyat)
    {
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(adet);
        _kalemler.Add(new SiparisKalemi(urun, adet, birimFiyat));
    }
}
```

```text
Toplam: -355 TL
```

`Kalemler` özelliği listenin bir kopyasını değil, `_kalemler`'e giden referansın kendisini veriyor. Dışarıdaki kod bu referansla listeye doğrudan, `KalemEkle`'yi atlayarak eksi adetli bir kalem ekledi. Siparişin toplamı eksiye düştü. `_kalemler` alanının `private` olması işe yaramadı, çünkü özellik onun referansını dışarıya taşıdı. Bileşim, takma ad sorunuyla birleşmiş oldu.

Çözüm, parçayı dışarıya yalnızca okunabilir bir görünüm olarak vermektir:

```csharp
var siparis = new Siparis();
siparis.KalemEkle("Kalem", 3, 15);

foreach (var kalem in siparis.Kalemler)
{
    Console.WriteLine($"{kalem.Urun}: {kalem.Tutar} TL");
}

siparis.Kalemler.Add(new SiparisKalemi("Defter", -10, 40));

record SiparisKalemi(string Urun, int Adet, int BirimFiyat)
{
    public int Tutar => Adet * BirimFiyat;
}

class Siparis
{
    private readonly List<SiparisKalemi> _kalemler = [];

    public IReadOnlyList<SiparisKalemi> Kalemler => _kalemler.AsReadOnly();
    public int Toplam => _kalemler.Sum(kalem => kalem.Tutar);

    public void KalemEkle(string urun, int adet, int birimFiyat)
    {
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(adet);
        _kalemler.Add(new SiparisKalemi(urun, adet, birimFiyat));
    }
}
```

```text
comp3.cs(9,18): error CS1061: 'IReadOnlyList<SiparisKalemi>' does not contain a definition for 'Add' and no accessible extension method 'Add' accepting a first argument of type 'IReadOnlyList<SiparisKalemi>' could be found (are you missing a using directive or an assembly reference?)

The build failed. Fix the build errors and run again.
```

Artık `Kalemler`'in türü `IReadOnlyList<SiparisKalemi>`'dir. Bu arayüz, elemanları okumaya ve `foreach` ile gezmeye izin verir, ama `Add` gibi değiştiren bir metodu yoktur. Eksi adetli kalemi ekleyen satır derleme anında reddedildi. Kalem eklemenin tek yolu yine `KalemEkle`'dir ve kural yine onun içindedir.

`AsReadOnly()` çağrısının bir nedeni var. `_kalemler`'i doğrudan `IReadOnlyList` olarak döndürmek de derleme hatasını sağlardı, ama dönen nesne hala aynı `List`'tir; kötü niyetli ya da dikkatsiz bir kod onu `(List<SiparisKalemi>)` diye geri çevirip değiştirebilirdi. Microsoft'un belgesine göre `AsReadOnly`, listenin etrafına değiştiren hiçbir metodu olmayan bir `ReadOnlyCollection<T>` sarmalayıcısı koyar. Bu sarmalayıcıyı `List`'e çevirmeye çalışmak `InvalidCastException` verir. Sarmalayıcı bir kopya da değildir: Sipariş içerideki listeye kalem ekledikçe, dışarıdaki görünüm de bunu yansıtır.

::: warning İçerideki koleksiyonun referansını dışarıya vermeyin
Bir sınıfın özelliği içerideki `List<T>`'nin, dizinin ya da sözlüğün referansını döndürüyorsa, `private` alan size koruma sağlamaz; dışarıdaki her kod o koleksiyonu değiştirebilir. Koleksiyonları dışarıya `IReadOnlyList<T>` gibi yalnızca okunabilir bir türle ve `AsReadOnly()` sarmalayıcısıyla verin. Değiştirme işlemlerini, kuralları denetleyen metotlar (`KalemEkle`, `KalemCikar`) üzerinden yaptırın. Bu ilke kapsülleme bölümünde ayrıntılı ele alınacak.
:::

## Parçayı arayüzle değiştirilebilir kılmak

Bileşimin kalıtımda olmayan bir esnekliği vardır: Parça bir alandır ve alana başka bir nesne konabilir. Parçanın türü belirli bir sınıf değil de bir **arayüz** (**interface**) olduğunda, o arayüzü uygulayan her nesne parça olabilir. Arayüz, "bu türde şu metotlar vardır" diyen bir sözleşmedir; ayrıntıları arayüzler bölümünde anlatılacak.

Siparişin durumu değiştiğinde müşteriye haber veren bir `Bildirici` düşünün. Haberin e-postayla mı, SMS ile mi gideceği değişebilir:

```csharp
var eposta = new EpostaKanali();
var sms = new SmsKanali();

var bildirici = new Bildirici(eposta);
bildirici.Gonder("Ayşe", "Siparişiniz yola çıktı");

bildirici.Kanal = sms;
bildirici.Gonder("Ayşe", "Siparişiniz teslim edildi");

var sahte = new SahteKanal();
var testBildirici = new Bildirici(sahte);
testBildirici.Gonder("Deneme", "Merhaba");
Console.WriteLine($"Sahte kanal {sahte.Iletilenler.Count} mesaj yakaladı: {sahte.Iletilenler[0]}");

interface IBildirimKanali
{
    void Ilet(string alici, string mesaj);
}

class EpostaKanali : IBildirimKanali
{
    public void Ilet(string alici, string mesaj) => Console.WriteLine($"[e-posta] {alici}: {mesaj}");
}

class SmsKanali : IBildirimKanali
{
    public void Ilet(string alici, string mesaj) => Console.WriteLine($"[sms]     {alici}: {mesaj}");
}

class SahteKanal : IBildirimKanali
{
    public List<string> Iletilenler { get; } = [];

    public void Ilet(string alici, string mesaj) => Iletilenler.Add($"{alici} <- {mesaj}");
}

class Bildirici(IBildirimKanali kanal)
{
    public IBildirimKanali Kanal { get; set; } = kanal;

    public void Gonder(string alici, string mesaj) => Kanal.Ilet(alici, $"{mesaj}.");
}
```

```text
[e-posta] Ayşe: Siparişiniz yola çıktı.
[sms]     Ayşe: Siparişiniz teslim edildi.
Sahte kanal 1 mesaj yakaladı: Deneme <- Merhaba.
```

- `IBildirimKanali` arayüzü tek bir metot ister: `Ilet`. `EpostaKanali`, `SmsKanali` ve `SahteKanal` bu sözleşmeyi uygular (`: IBildirimKanali`).
- `Bildirici`, kanalını yapıcıdan alır ve bir alanda tutar. Kendisi mesajın nasıl iletileceğini bilmez; yalnızca mesajı biçimlendirip (sonuna nokta koyup) işi kanala devreder.
- `bildirici.Kanal = sms` satırı, program çalışırken parçayı değiştirdi. Aynı `Bildirici` nesnesi artık SMS gönderiyor.
- `SahteKanal` hiçbir şey göndermez, yalnızca mesajları bir listede biriktirir. Bir test, `Bildirici`'yi gerçek e-posta göndermeden bu sahte kanalla deneyebilir. [OOP'nin avantajları](../01-introduction/advantages) sayfasındaki test edilebilirlik başlığı da bu fikre dayanıyordu.

Bir nesnenin ihtiyaç duyduğu parçaları kendisinin oluşturması yerine dışarıdan (çoğunlukla yapıcıdan) almasına **bağımlılık enjeksiyonu** (**dependency injection**) denir. Bu, toplama ilişkisinin bilinçli bir kullanımıdır: Kanal, `Bildirici`'den bağımsız oluşturulur ve ona verilir.

## Kalıtım yerine bileşim

Aynı problemi kalıtımla çözmeye çalışalım. Taban bir `Bildirici` sınıfı ve ondan türeyen `EpostaBildirici` ile `SmsBildirici` yazardınız. Üç sorun hemen ortaya çıkar:

1. **Tür nesne doğarken sabitlenir.** `new EpostaBildirici()` ile oluşturulan bir nesne, program çalışırken SMS göndermeye geçemez; sınıfı değiştirilemez. Bileşimde ise bir atama yeterliydi.
2. **Birleşimler çoğalır.** Hem e-posta hem SMS gönderen bir bildirici için `EpostaVeSmsBildirici` diye yeni bir sınıf gerekir. Bir de gönderimi günlüğe yazmak isteseniz, her birleşimin günlüklü sürümünü de yazmanız gerekir. Bileşimde aynı iş, birden çok kanalı tutan bir liste ya da kanalları saran küçük bir sınıfla çözülür.
3. **Alt sınıf taban sınıfın içine bağlanır.** [OOP'nin dezavantajları](../01-introduction/disadvantages) sayfasındaki "Kırılgan taban sınıf sorunu" başlığı, taban sınıftaki küçük bir değişikliğin alt sınıfları nasıl bozduğunu gösterdi. Bileşimde `Bildirici` kanala yalnızca arayüzü üzerinden bağlıdır; kanalın içi değişse de etkilenmez.

1994 tarihli *Design Patterns* kitabının "sınıf kalıtımı yerine nesne bileşimini tercih edin" ilkesi, bu üç sorunun özetidir. İlke kalıtımı yasaklamaz. "Türüdür" ilişkisinin gerçekten var olduğu ve alt sınıfın taban sınıfın her sözünü tutabildiği yerlerde kalıtım doğal bir araçtır; kalıtım bölümünde bu durumlar ele alınacak.

| | Kalıtım | Bileşim |
| --- | --- | --- |
| İlişki | "türüdür" (is-a) | "sahiptir" (has-a) |
| Ne zaman kurulur? | Derleme anında, sınıf tanımında | Çalışma anında, bir alana nesne konunca |
| Davranış değişebilir mi? | Hayır; nesnenin sınıfı sabittir | Evet; parça başka bir nesneyle değiştirilebilir |
| Bağın sıkılığı | Alt sınıf, taban sınıfın iç ayrıntılarına bağlı | Bütün, parçanın yalnızca dışarıya açık üyelerine bağlı |
| Bedeli | Az kod, ama sıkı bağ | Biraz daha fazla kod (devreden metotlar), gevşek bağ |

::: tip Akılda tutun
Bir sınıfa yeni bir davranış kazandırmak istediğinizde ilk soru "hangi sınıftan türemeliyim?" değil, "bu davranışı hangi parçaya verebilirim?" olsun.
:::

## Parçaların yaşam döngüsü: kim kapatır?

Bileşim ile toplama farkının en somut sonucu, parça bir kaynak tuttuğunda ortaya çıkar. [Nesne yaşam döngüsü](./object-lifecycle) konusunda gördüğünüz gibi dosya, bağlantı gibi kaynaklar `Dispose` ile bırakılır. Bir bütün, `IDisposable` bir parçaya sahipse, onu kim kapatmalıdır?

Microsoft'un `Dispose` belgesindeki kural şudur: Bir sınıf `IDisposable` bir türün örneğine **sahipse**, kendisi de `IDisposable` olmalı ve kendi `Dispose`'unda parçayı da kapatmalıdır. Sahiplik de çoğunlukla nesneyi kimin oluşturduğuyla belirlenir. Belge, sahip olmadığı bir parçayı tutan sınıfın `IDisposable` olmasına gerek olmadığını da belirtir.

```csharp
using (var depo = new Depo())
{
    depo.Kaydet("Kalem: 40");
}

Console.WriteLine("---");

var ortakGunluk = new Gunluk("ortak");
using (var rapor = new Rapor(ortakGunluk))
{
    rapor.Yaz("Kasım raporu");
}
ortakGunluk.Yaz("rapor bitti, günlük hala açık");
ortakGunluk.Dispose();

class Gunluk(string ad) : IDisposable
{
    public void Yaz(string satir) => Console.WriteLine($"[{ad}] {satir}");

    public void Dispose() => Console.WriteLine($"[{ad}] kapatıldı");
}

class Depo : IDisposable
{
    private readonly Gunluk _gunluk = new("depo");

    public void Kaydet(string kayit) => _gunluk.Yaz(kayit);

    public void Dispose() => _gunluk.Dispose();
}

class Rapor(Gunluk gunluk) : IDisposable
{
    public void Yaz(string satir) => gunluk.Yaz(satir);

    public void Dispose() => Console.WriteLine("Rapor kapatıldı (günlüğe dokunmadı)");
}
```

```text
[depo] Kalem: 40
[depo] kapatıldı
---
[ortak] Kasım raporu
Rapor kapatıldı (günlüğe dokunmadı)
[ortak] rapor bitti, günlük hala açık
[ortak] kapatıldı
```

- **`Depo` bileşimdir.** Günlüğünü kendi içinde oluşturur (`new("depo")`) ve kimseyle paylaşmaz. `Depo` kapatıldığında günlüğünü de kapatır. Bu zincirleme kapatmaya Microsoft'un belgesi "cascade dispose" der.
- **`Rapor` toplamadır.** Günlüğü dışarıdan alır; aynı günlüğü başka nesneler de kullanıyor olabilir. `Rapor` kapatıldığında günlüğe dokunmaz. Günlüğü oluşturan kod (burada programın kendisi) işi bitince onu kapatır.

Burada `Gunluk` gerçek bir dosya açmaz, yalnızca mesaj yazar; amaç kimin neyi kapattığını görmektir.

::: warning Sahibi olmadığınız parçayı kapatmayın
`Rapor`, kendisine verilen günlüğü kendi `Dispose`'unda kapatsaydı, aynı günlüğü kullanan diğer nesneler bir sonraki yazışta `ObjectDisposedException` alırdı. Kural basittir: Bir `IDisposable` nesneyi kim oluşturduysa o kapatır. Dışarıdan aldığınız bir parçayı kapatmanız gerekiyorsa, bu sahipliğin size devredildiğini yapıcının adında ya da belgesinde açıkça söyleyin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Nesne bileşimi | Object composition | Bir nesneyi, başka nesneleri alanlarında tutarak kurmak. |
| Sahip olma ilişkisi | Has-a relationship | "A, B'ye sahiptir": bileşimle kurulan ilişki. |
| Türüdür ilişkisi | Is-a relationship | "A bir B'dir": kalıtımla kurulan ilişki. |
| Bileşim (UML) | Composition | Güçlü sahiplik: parça bütüne aittir ve onunla birlikte biter. Dolu baklava. |
| Toplama | Aggregation | Zayıf sahiplik: parça bağımsız yaşar, paylaşılabilir. Boş baklava. |
| Yetki devri | Delegation | Nesnenin bir işi kendisi yapmak yerine parçasına bırakması. |
| Bağımlılık enjeksiyonu | Dependency injection | Nesnenin parçalarını kendisi oluşturmak yerine dışarıdan alması. |
| Arayüz | Interface | Bir türün hangi üyelere sahip olacağını söyleyen sözleşme. |
| Salt okunur görünüm | Read-only view | Bir koleksiyonu değiştirmeden okumaya izin veren sarmalayıcı (`AsReadOnly`). |
| Zincirleme kapatma | Cascade dispose | Bütünün `Dispose`'unun sahip olduğu parçaları da kapatması. |

## Özet

::: tip Özet
- Nesne bileşimi, bir nesneyi başka nesnelerden kurmaktır. Bütün, parçalarını alanlarında tutar ve işi onlara devreder.
- "Sahiptir" (has-a) ilişkisi bileşimle, "türüdür" (is-a) ilişkisi kalıtımla kurulur.
- UML'de bileşim (dolu baklava), parçanın bütüne ait olduğunu ve onunla birlikte bittiğini; toplama (boş baklava), parçanın bağımsız yaşadığını ve paylaşılabildiğini söyler. C#'ta fark, parçayı kimin oluşturduğunda ve referansının kimlere verildiğinde görünür.
- Bütün erişilemez olunca, yalnızca onun üzerinden ulaşılan parçalar da çöp olur; başka yerden referans tutulan parçalar yaşar.
- İçerideki koleksiyonun referansını dışarıya vermek kuralları deler. Koleksiyonları `IReadOnlyList<T>` ve `AsReadOnly()` ile verin, değişiklikleri metotlarla yaptırın.
- Parçanın türü bir arayüz olduğunda, parça çalışma anında değiştirilebilir ve testte sahte bir nesneyle yer değiştirebilir. Kalıtımda nesnenin sınıfı sabittir.
- `IDisposable` bir parçayı oluşturan bütün onu kapatır; dışarıdan alınan bir parçayı kapatmak oluşturanın işidir.
:::

## Kaynaklar

- [Wikipedia: Object composition](https://en.wikipedia.org/wiki/Object_composition)
- [Microsoft Learn: Implement a Dispose method](https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/implementing-dispose)
- [Microsoft Learn: `List<T>.AsReadOnly`](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.list-1.asreadonly)
- [Microsoft Learn: Fundamentals of garbage collection](https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/fundamentals)
