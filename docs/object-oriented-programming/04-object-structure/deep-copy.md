---
title: Derin kopya (Deep Copy)
description: Nesne çizgesini bütünüyle kopyalayan derin kopya; elle derin kopya, kayıtlarda kopyalama yapıcısı, neyin kopyalanmaması gerektiği, döngüler ve paylaşılan parçalar, serileştirmeyle kopyalamanın kaybettikleri, Python'da deepcopy, JavaScript'te structuredClone, maliyet ve değişmezlik.
---

# Derin kopya (Deep Copy)

Derin kopya (**deep copy**), bir nesneyi ve ondan ulaşılabilen bütün nesneleri kopyalar. Kopya ile asıl arasında paylaşılan hiçbir değiştirilebilir nesne kalmaz; birinde yapılan değişiklik ötekine hiçbir yoldan ulaşamaz.

[Sığ kopya](./shallow-copy) sayfasında sığ kopyanın gösterilen nesneleri paylaştığını ve bunun hangi hatalara yol açtığını gördünüz. Derin kopya bu paylaşımı ortadan kaldırır, ama kendi sorularını getirir: Nereye kadar kopyalanacak? Kendi kendini gösteren nesneler ne olacak? Kopyalamanın bedeli nedir? Bu sayfa bu soruları C#, Python ve JavaScript'te çalışan programlarla cevaplar.

::: info Bu konuda
- Nesne çizgesi ve derin kopyanın tanımı
- Elle derin kopya ve kayıtlarda kopyalama yapıcısını elle yazmak
- Neyi derin kopyalamamalı: değişmez parçalar, sahip olunmayan nesneler, servisler ve kaynaklar
- Döngüler ve paylaşılan parçalar: kopyalananları `ReferenceEqualityComparer` ile hatırlamak
- Serileştirmeyle derin kopya ve kaybettikleri; `BinaryFormatter`
- Python'da `copy.deepcopy`, JavaScript'te `structuredClone`
- Maliyet ve kopyalamak yerine değişmezlik
:::

## Nesne çizgesi

Bir nesne alanlarında başka nesneleri, onlar da başka nesneleri gösterebilir. Nesneleri düğüm, referansları ok olarak düşündüğünüzde ortaya bir nesne çizgesi (**object graph**) çıkar. Bir siparişin çizgesinde siparişin kendisi, müşterisi, adresi, kalem listesi ve listedeki her kalem bulunur.

`MemberwiseClone` belgesi iki kopya türünü bir çizge üzerinden anlatır: X nesnesi A ve B'yi, B de C'yi gösteriyor olsun. X'in sığ kopyası, yine A ve B'yi gösteren yeni bir X2 nesnesidir. Derin kopya ise A ve B'nin kopyaları olan A2 ve B2'yi gösteren yeni bir X2 üretir; B2 de C'nin kopyası olan C2'yi gösterir. Python belgesi aynı farkı tek cümleyle söyler: Derin kopya yeni bir bileşik nesne oluşturur ve içine, özyinelemeli olarak, asıldaki nesnelerin kopyalarını yerleştirir.

<OopDeepCopyGraphDiagram />

Tanım basit, ama "ulaşılabilen her şeyi kopyala" kuralı gerçek bir programda olduğu gibi uygulanamaz. Bir siparişten müşteriye, müşteriden onun bütün siparişlerine, oradan başka ürünlere ulaşılabilir. Bu yüzden derin kopya pratikte bir karar işidir: Çizgenin hangi parçası kopyalanacak, hangisi paylaşılacak?

## Elle derin kopya

C#'ta derin kopya yapan hazır, genel bir metot yoktur. En açık ve en güvenilir yol, her sınıfın kendi parçalarını kopyalamasıdır. Aşağıdaki siparişin beş alanı var ve `DerinKopya` metodu her biri için ayrı bir karar veriyor:

```csharp
var asil = new Siparis("S-1", new Musteri("Ayşe"), new Adres("İzmir"), Console.Out);
asil.Kalemler.Add(new SiparisKalemi("Kalem", 3));

var kopya = asil.DerinKopya();
kopya.No = "S-2";
kopya.TeslimatAdresi.Sehir = "Ankara";
kopya.Kalemler[0].Adet = 10;

Console.WriteLine($"asil : {asil}");
Console.WriteLine($"kopya: {kopya}");
Console.WriteLine($"Aynı müşteri mi? {ReferenceEquals(asil.Musteri, kopya.Musteri)}");
Console.WriteLine($"Aynı günlük mü?  {ReferenceEquals(asil.Gunluk, kopya.Gunluk)}");

class Musteri(string ad) { public string Ad { get; } = ad; }

class Adres(string sehir)
{
    public string Sehir { get; set; } = sehir;
    public Adres DerinKopya() => new(Sehir);
}

class SiparisKalemi(string urun, int adet)
{
    public string Urun { get; } = urun;
    public int Adet { get; set; } = adet;
    public SiparisKalemi DerinKopya() => new(Urun, Adet);
}

class Siparis(string no, Musteri musteri, Adres adres, TextWriter gunluk)
{
    public string No { get; set; } = no;
    public Musteri Musteri { get; } = musteri;
    public Adres TeslimatAdresi { get; } = adres;
    public List<SiparisKalemi> Kalemler { get; private set; } = [];
    public TextWriter Gunluk { get; } = gunluk;

    public Siparis DerinKopya() =>
        new(No, Musteri, TeslimatAdresi.DerinKopya(), Gunluk)
        {
            Kalemler = Kalemler.Select(kalem => kalem.DerinKopya()).ToList()
        };

    public override string ToString() =>
        $"{No}, {Musteri.Ad}, {TeslimatAdresi.Sehir}, {Kalemler[0].Urun} x{Kalemler[0].Adet}";
}
```

```text
asil : S-1, Ayşe, İzmir, Kalem x3
kopya: S-2, Ayşe, Ankara, Kalem x10
Aynı müşteri mi? True
Aynı günlük mü?  True
```

Kopyanın adresini ve kaleminin adedini değiştirdik; asıl sipariş hala İzmir'de ve üç kalemli. Kopyalamanın bütün kararları `Siparis.DerinKopya` metodunda, tek bir ifadede duruyor:

- **`No`** bir `string`'dir. Değişmez olduğu için referansı kopyalamak yeterli; [Sığ kopya](./shallow-copy#string-alanlar-neden-sorun-cıkarmaz) sayfasında gösterildiği gibi paylaşmanın bir sakıncası yok.
- **`Musteri`** siparişin sahibi olmadığı bir nesnedir. Kopya sipariş de aynı müşteriye aittir, bu yüzden referansı paylaşılır.
- **`Gunluk`** bir servis: Bu örnekte konsolun çıktı akışı. Kopyalanmaz, paylaşılır.
- **`TeslimatAdresi`** siparişin sahibi olduğu, değiştirilebilir bir parçadır. Kendi `DerinKopya` metoduyla kopyalanır.
- **`Kalemler`** de öyle: Yeni bir liste kurulur ve her kalem kendi `DerinKopya`'sıyla kopyalanır. Yalnızca listeyi kopyalamak (`ToList()`) yetmezdi; kalemler paylaşılırdı.

Her sınıf yalnızca kendi alanlarını bilir ve çocuklarının kopyalanmasını onların kendi metotlarına bırakır. `Siparis`, bir `SiparisKalemi`'nin içinde ne olduğunu bilmek zorunda değildir. Yarın kaleme yeni bir değiştirilebilir alan eklenirse yalnızca `SiparisKalemi.DerinKopya` değişir.

<OopDeepCopyDecisionDiagram />

### Kayıtlarda kopyalama yapıcısını yazmak

Bir kaydın `with` ifadesi sığ kopya üretir. Microsoft'un `with` belgesi, kopyalama davranışını değiştirmek için kopyalama yapıcısını kendiniz yazabileceğinizi söyler; `with` o zaman derleyicinin ürettiği yapıcı yerine sizinkini çağırır:

```csharp
var asil = new Siparis("S-1", ["Kalem"]);
var kopya = asil with { No = "S-2" };
kopya.Urunler.Add("Defter");

Console.WriteLine($"{asil.No}: {string.Join(", ", asil.Urunler)}");
Console.WriteLine($"{kopya.No}: {string.Join(", ", kopya.Urunler)}");

record Siparis(string No, List<string> Urunler)
{
    protected Siparis(Siparis kaynak)
    {
        No = kaynak.No;
        Urunler = [.. kaynak.Urunler];
    }
}
```

```text
S-1: Kalem
S-2: Kalem, Defter
```

[Değişmez sınıf](../03-class-structure/immutable-class#with-sıg-kopya-uretir) sayfasındaki aynı kayıtta Defter asıl siparişe de eklenmişti. Elle yazılan kopyalama yapıcısı listeyi yeni bir listeye kopyaladığı için (`[.. kaynak.Urunler]`, C# 12'nin koleksiyon ifadesi) asıl sipariş artık etkilenmiyor. C# belirtimine göre elle yazılan kopyalama yapıcısı, kayıt `sealed` değilse `public` ya da `protected` olmalıdır; burada `protected` seçildi.

## Neyi derin kopyalamamalı?

Python belgesi derin kopyanın iki sorununu sayar. Biri döngülerdir (aşağıda). Öteki şudur: Derin kopya her şeyi kopyaladığı için fazla kopyalayabilir; örneğin kopyalar arasında paylaşılması amaçlanan veriyi. Yukarıdaki `Siparis` bu sorunu üç türlü nesneyi paylaşarak çözdü:

- **Değişmez parçalar.** `string`, değişmez kayıtlar ve `ImmutableList<T>` gibi nesnelerin kopyası, asılından gözlemlenebilir hiçbir şekilde ayrılmaz. Onları kopyalamak yalnızca bellek ve zaman harcar.
- **Sahip olunmayan nesneler.** Sipariş müşterinin sahibi değildir; ikisi [Nesne bileşimi](../02-core-concepts/object-composition#bilesim-ve-toplama-parca-kime-ait) sayfasındaki anlamda toplama (**aggregation**) ilişkisiyle bağlıdır. Müşteriyi kopyalamak, aynı gerçek müşteriyi temsil eden ikinci bir nesne üretir. Kimliği olan varlıklar (**entities**) için bu bir hatadır: Kopya üzerinden müşterinin adresini güncelleyen kod, gerçek müşteriyi güncellemez ([Kimlik](../02-core-concepts/identity#varlıklar-ve-deger-nesneleri)). Derin kopya bileşimi (**composition**), yani nesnenin sahibi olduğu parçaları izlemelidir.
- **Servisler ve kaynaklar.** Bir günlük yazıcısı, bir `HttpClient`, bir veritabanı bağlantısı ya da bir `Stream`, programın dışındaki bir kaynağı temsil eder. Bir dosya akışı nesnesini kopyalamak dosyayı kopyalamaz; aynı işletim sistemi tanıtıcısını (**handle**) tutan iki nesne üretir. İkisi de onu kapatmaya çalışabilir ve kapatıldıktan sonra öteki bozuk bir nesneye dönüşür. Kaynağın kim tarafından kapatılacağı sorusu [Nesne bileşimi](../02-core-concepts/object-composition#parcaların-yasam-dongusu-kim-kapatır) sayfasında anlatıldı. Python'ın `copy` modülü bu tür nesneleri kopyalamaz; aşağıda göreceksiniz.

::: tip Akılda tutun
Derin kopya her alan için bir karar verir: Nesnenin sahibi olduğu değiştirilebilir parçalar kopyalanır; değişmez parçalar, sahip olunmayan nesneler, servisler ve kaynaklar paylaşılır. "Her şeyi kopyala" bir derin kopya tanımı değil, bir hatadır.
:::

## Döngüler ve paylaşılan parçalar

Bazı çizgeler kendine döner. Bir klasör dosyalarını, her dosya da üst klasörünü gösterir; bir çalışan yöneticisini, yönetici de çalışanlarını. Böyle bir döngüsel referansı (**circular reference**) yukarıdaki gibi saf bir özyinelemeyle kopyalamaya çalışalım. `Klasor` ve `Dosya`, `SonAcilan` özelliği ve sözlük dışında bir sonraki programdakilerle aynı; yalnızca `DerinKopya` metotları farklı. Bir klasör ve üstü olarak o klasörü gösteren bir dosya kurup `belgeler.DerinKopya()` çağıran program, kodun altındaki çıktıyla kapanır:

```csharp
// Klasor sınıfında
public Klasor DerinKopya()
{
    var kopya = new Klasor(Ad);
    foreach (var dosya in Dosyalar)
        kopya.Dosyalar.Add(dosya.DerinKopya());
    return kopya;
}
// Dosya sınıfında
public Dosya DerinKopya() => new(Ad) { Ust = Ust?.DerinKopya() };
```

```text
Stack overflow.
Repeated 32660 times:
--------------------------------
   at Klasor.DerinKopya()
   at Dosya.DerinKopya()
--------------------------------
   at Klasor.DerinKopya()
   at Program.<Main>$(System.String[])
```

Klasörün kopyası dosyayı kopyaladı, dosyanın kopyası üst klasörü yeniden kopyaladı, o da yine dosyayı... Her çağrı yığında (**stack**) yer kapladı ve yığın dolunca çalışma zamanı süreci sonlandırdı. Çıktıdaki tekrar sayısı çalıştırmadan çalıştırmaya değişir; iki denemede 32.660 ve 37.326 çıktı. `StackOverflowException` belgesine göre bu istisna `try`/`catch` ile yakalanamaz ve süreç varsayılan olarak sonlandırılır. Yani bu hatadan programın içinden kurtulamazsınız; onu önlemeniz gerekir.

Çözüm, kopyalanan her nesneyi hatırlamaktır. Bir sözlük, asıl nesneyi kopyasına eşler. Bir nesneyi kopyalamadan önce sözlüğe bakılır: Daha önce kopyalandıysa hazır kopya döndürülür. Kopya oluşturulur oluşturulmaz, çocuklarına inmeden önce sözlüğe yazılır. Aşağıdaki klasör, döngüye ek olarak bir paylaşım da içeriyor: `SonAcilan` özelliği, listedeki dosyalardan birini ikinci kez gösteriyor.

```csharp
var belgeler = new Klasor("Belgeler");
var rapor = new Dosya("rapor.txt") { Ust = belgeler };
belgeler.Dosyalar.Add(rapor);
belgeler.SonAcilan = rapor;

var kopya = belgeler.DerinKopya(new Dictionary<object, object>(ReferenceEqualityComparer.Instance));

Console.WriteLine($"Yeni dosya mı?                 {!ReferenceEquals(kopya.Dosyalar[0], rapor)}");
Console.WriteLine($"Dosyanın üstü kopya klasör mü? {ReferenceEquals(kopya.Dosyalar[0].Ust, kopya)}");
Console.WriteLine($"SonAcilan aynı kopya dosya mı? {ReferenceEquals(kopya.SonAcilan, kopya.Dosyalar[0])}");

class Klasor(string ad)
{
    public string Ad { get; } = ad;
    public List<Dosya> Dosyalar { get; } = [];
    public Dosya? SonAcilan { get; set; }

    public Klasor DerinKopya(Dictionary<object, object> kopyalananlar)
    {
        if (kopyalananlar.TryGetValue(this, out var hazir))
            return (Klasor)hazir;

        var kopya = new Klasor(Ad);
        kopyalananlar[this] = kopya;
        foreach (var dosya in Dosyalar)
            kopya.Dosyalar.Add(dosya.DerinKopya(kopyalananlar));
        kopya.SonAcilan = SonAcilan?.DerinKopya(kopyalananlar);
        return kopya;
    }
}

class Dosya(string ad)
{
    public string Ad { get; } = ad;
    public Klasor? Ust { get; set; }

    public Dosya DerinKopya(Dictionary<object, object> kopyalananlar)
    {
        if (kopyalananlar.TryGetValue(this, out var hazir))
            return (Dosya)hazir;

        var kopya = new Dosya(Ad);
        kopyalananlar[this] = kopya;
        kopya.Ust = Ust?.DerinKopya(kopyalananlar);
        return kopya;
    }
}
```

```text
Yeni dosya mı?                 True
Dosyanın üstü kopya klasör mü? True
SonAcilan aynı kopya dosya mı? True
```

Üç satır da istenen sonucu verdi. Dosya yeni bir nesne; üstü ise asıl klasör değil kopya klasör: Döngü kopyada da kuruldu. `SonAcilan` ise listedeki kopya dosyayla aynı nesne. Sözlük olmasaydı ikinci kez karşılaşılan `rapor`'un ikinci bir kopyası çıkardı ve kopya çizgede "son açılan dosya" listede olmayan bir dosya olurdu. Sözlük, paylaşılan parçaların kopyada da paylaşılmasını sağlar.

<OopDeepCopyCycleDiagram />

Sözlüğün `ReferenceEqualityComparer.Instance` (.NET 5) ile kurulması bilinçlidir. Bu karşılaştırıcı, belgesine göre iki nesneyi `Equals` ile değil `ReferenceEquals` ile, yani kimlikle karşılaştırır. Sözlüğün sorması gereken soru "Bu nesneye eşit bir nesne kopyalandı mı?" değil, "Bu nesnenin kendisi kopyalandı mı?" sorusudur. Değer eşitliği olan iki ayrı kayıt, varsayılan karşılaştırıcıyla aynı anahtar sayılır ve kopyada tek bir nesneye dönüşürdü. Eşitlik ile kimlik arasındaki fark [Nesne eşitliği](./object-equality) sayfasında anlatılıyor.

::: warning Döngüsü olabilen bir çizgeyi saf özyinelemeyle kopyalamayın
Çizgede bir nesne, kendisinden ulaşılabilen bir nesne tarafından gösteriliyorsa, kopyalananları hatırlamayan bir derin kopya yığın taşmasıyla biter ve süreç kapanır. Kopyalanan her nesneyi kimliğine göre bir sözlükte tutun ve kopyayı çocuklarına inmeden önce sözlüğe yazın.
:::

## Serileştirmeyle derin kopya

Derin kopyanın bir kısa yolu, nesneyi metne çevirip geri okumaktır. Serileştirme (**serialization**) bir nesne çizgesini JSON gibi bir metne, ters serileştirme (**deserialization**) metni yeni bir nesne çizgesine çevirir. Geri okunan çizgenin hiçbir nesnesi asılla ortak değildir. Ayrıntılar [Nesne serileştirme](./object-serialization) ve [Ters serileştirme](./object-deserialization) sayfalarında. Programın ilk satırındaki `#:property PublishAot=false`, `dotnet run dosya.cs` ile çalışan programlarda yansımaya dayalı JSON serileştirmesini açar; nedeni [Nesne serileştirme](./object-serialization#yansıma-kaynak-uretimi-ve-publishaot) sayfasında.

```csharp
#:property PublishAot=false
using System.Text.Json;
using System.Text.Json.Serialization;

var asil = new Siparis { Kalemler = [new() { Urun = "Kalem", Adet = 3 }], Paket = new KirilabilirKutu() };
asil.NotEkle("Kapıya bırakın");

var kopya = JsonKopya(asil, new());
kopya.Kalemler[0].Adet = 10;
Console.WriteLine($"asil : {asil.Kalemler[0].Adet} adet, not: {asil.Not}, paket: {asil.Paket.GetType().Name}");
Console.WriteLine($"kopya: {kopya.Kalemler[0].Adet} adet, not: {kopya.Not}, paket: {kopya.Paket.GetType().Name}");

asil.Kalemler[0].Sahip = asil;
try
{
    JsonKopya(asil, new());
}
catch (JsonException hata)
{
    Console.WriteLine($"{hata.GetType().Name}: {hata.Message}");
}

var dongulu = JsonKopya(asil, new() { ReferenceHandler = ReferenceHandler.Preserve });
Console.WriteLine($"Döngü korundu mu? {ReferenceEquals(dongulu.Kalemler[0].Sahip, dongulu)}");

static T JsonKopya<T>(T kaynak, JsonSerializerOptions secenekler) =>
    JsonSerializer.Deserialize<T>(JsonSerializer.Serialize(kaynak, secenekler), secenekler)!;

class Kutu { public int Agirlik { get; set; } }
class KirilabilirKutu : Kutu { public string Uyari { get; set; } = "Dikkat, kırılabilir"; }

class Kalem { public string Urun { get; set; } = ""; public int Adet { get; set; } public Siparis? Sahip { get; set; } }

class Siparis
{
    private string _not = "";

    public List<Kalem> Kalemler { get; set; } = [];
    public Kutu Paket { get; set; } = new();
    public string Not => _not == "" ? "(yok)" : _not;

    public void NotEkle(string not) => _not = not;
}
```

```text
asil : 3 adet, not: Kapıya bırakın, paket: KirilabilirKutu
kopya: 10 adet, not: (yok), paket: Kutu
JsonException: A possible object cycle was detected. This can either be due to a cycle or if the object depth is larger than the maximum allowed depth of 64. Consider using ReferenceHandler.Preserve on JsonSerializerOptions to support cycles. Path: $.Kalemler.Sahip.Kalemler.Sahip.Kalemler.Sahip.Kalemler.Sahip.Kalemler.Sahip.Kalemler.Sahip.Kalemler.Sahip.Kalemler.Sahip.Kalemler.Sahip.Kalemler.Sahip.Kalemler.Sahip.Kalemler.Sahip.Kalemler.Sahip.Kalemler.Sahip.Kalemler.Sahip.Kalemler.Sahip.Kalemler.Sahip.Kalemler.Sahip.Kalemler.Sahip.Kalemler.Sahip.Kalemler.Sahip.Kalemler.
Döngü korundu mu? True
```

Kopya derin: Kopyadaki kalemin adedi 10 oldu, asıldaki 3 kaldı. Ama yolda iki şey kayboldu, üçüncüsü de kopyayı hiç başlatmadı:

- **Gizli durum.** `System.Text.Json` varsayılan olarak yalnızca herkese açık özellikleri yazar. `private` `_not` alanı JSON'a hiç girmedi, kopyada boş kaldı. Neyin yazıldığı [Nesne serileştirme](./object-serialization#varsayılan-olarak-ne-yazılır) sayfasında.
- **Türetilmiş tür.** `Paket` özelliğinin bildirilen türü `Kutu`'dur. Serileştirici bildirilen türü kullandı; geri okurken de bir `Kutu` kurdu. Asıldaki `KirilabilirKutu` ve uyarısı kayboldu ([Nesne serileştirme](./object-serialization#cok-bicimli-turler)).
- **Döngü.** Kaleme, ait olduğu siparişi gösteren `Sahip` referansı verilince çizgede bir döngü oluştu. Varsayılan ayarlarla (`new()`) serileştirici döngüyü 64 düzey derinliğe kadar izledi ve `JsonException` fırlattı. `ReferenceHandler.Preserve` ile JSON'a `$id` ve `$ref` üst verileri yazıldı ve geri okunan kopyada döngü yeniden kuruldu. Belgeye göre bu ayar nesneleri karşılaştırırken `ReferenceEqualityComparer.Instance` kullanır; yukarıda elle kurduğumuz sözlüğün aynısı.

::: tip Akılda tutun
Serileştirmeyle derin kopya yalnızca serileştiricinin gördüğünü kopyalar: herkese açık özellikleri ve bildirilen türleri. Gizli durumu, türetilmiş türleri ve ayar verilmemişse döngüleri kaybeder. Kendi türleriniz için elle yazılmış bir kopya daha doğru ve daha hızlıdır.
:::

### `BinaryFormatter` kullanmayın

::: danger `BinaryFormatter` .NET 9'dan beri çalışmıyor
Eski .NET Framework yazılarında derin kopya için sık görülen bir tarif vardır: Nesneyi `BinaryFormatter` ile bir `MemoryStream`'e yazıp geri okumak. Bu tarifi uygulamayın. Microsoft'un geçiş kılavuzuna göre .NET 9'dan itibaren çalışma zamanı `BinaryFormatter`'ın bir uygulamasını içermez; API'ler hala vardır, ama her zaman `PlatformNotSupportedException` fırlatır. Microsoft, güvenlik riskleri nedeniyle `BinaryFormatter`'ın hiç kullanılmamasını güçlü biçimde önerir: Girdisinin hangi nesnelerin oluşturulacağını söylemesine izin veren her ters serileştirici, güvenilmeyen veriyle birlikte bir saldırı kapısıdır (CWE-502). Bu risk [Ters serileştirme](./object-deserialization) sayfasında ele alınıyor.
:::

## Python: `copy.deepcopy`

Python'ın `copy.deepcopy` fonksiyonu, yukarıda C#'ta elle kurduğumuz düzeneği hazır sunar. Belgesine göre döngü ve fazla kopyalama sorunlarından iki yolla kaçınır: Geçerli kopyalama sırasında kopyalanmış nesnelerin bir `memo` sözlüğünü tutar ve sınıfların kopyalama işlemini ya da kopyalanacak parçaları değiştirmesine izin verir.

```python
import copy
import sys


class Klasor:
    def __init__(self, ad):
        self.ad = ad
        self.dosyalar = []
        self.son_acilan = None


class Dosya:
    def __init__(self, ad, ust):
        self.ad = ad
        self.ust = ust


class Rapor:
    def __init__(self, baslik, cikti):
        self.baslik = baslik
        self.satirlar = []
        self.cikti = cikti

    def __deepcopy__(self, memo):
        yeni = Rapor(self.baslik, self.cikti)
        yeni.satirlar = copy.deepcopy(self.satirlar, memo)
        return yeni


belgeler = Klasor("Belgeler")
rapor = Dosya("rapor.txt", belgeler)
belgeler.dosyalar.append(rapor)
belgeler.son_acilan = rapor
kopya = copy.deepcopy(belgeler)
print(kopya.dosyalar[0] is not rapor, kopya.dosyalar[0].ust is kopya, kopya.son_acilan is kopya.dosyalar[0])

try:
    copy.deepcopy(sys.stdout)
except TypeError as hata:
    print("TypeError:", hata)

asil = Rapor("Aylık", sys.stdout)
asil.satirlar.append("Satış: 120")
kopya = copy.deepcopy(asil)
kopya.satirlar.append("İade: 4")
print(asil.satirlar, kopya.satirlar, kopya.cikti is asil.cikti)
```

```text
True True True
TypeError: cannot pickle 'TextIOWrapper' instances
['Satış: 120'] ['Satış: 120', 'İade: 4'] True
```

İlk satır, C# örneğindeki üç sonucun tek bir `deepcopy` çağrısıyla elde edildiğini gösteriyor: Dosya yeni bir nesne, döngü ve paylaşım kopyada da korundu. Belgeye göre `copy` modülü modül, metot, dosya ve soket gibi türleri kopyalamaz; `sys.stdout` bir dosya nesnesidir ve kopyalanamadı. Hata mesajı Python 3.15'ten alındı; eski sürümlerde ifade biraz farklıdır. Mesajdaki "pickle" sözcüğü, `copy` modülünün kopyalamayı Python'ın `pickle` serileştiricisiyle aynı arayüzler üzerinden yapmasından gelir. `__deepcopy__(self, memo)` metodu ise neyin paylaşılacağını sınıfın kendisine seçtirir. Bu metot olmasaydı `Rapor`'un kopyası da `cikti` alanında aynı hatayla dururdu. `Rapor.__deepcopy__` satır listesini derin kopyaladı ve çıktı akışını paylaştı; C# `Siparis`'inin `Gunluk` için verdiği kararın aynısı. Alt nesneleri kopyalarken `memo` sözlüğünü `deepcopy`'ye geri vermek, belgenin istediği şeydir; döngü koruması ancak böyle sürer.

## JavaScript: `structuredClone` ve JSON yolu

JavaScript'te derin kopyanın hazır yolu, tarayıcıların ve Node.js'in sunduğu `structuredClone` fonksiyonudur. MDN'ye göre döngüsel referansları destekler; `Date`, `Map`, `Set` gibi türleri de kopyalayabilir. Eski ve hala yaygın yol ise `JSON.parse(JSON.stringify(x))` kalıbıdır:

```javascript
const belgeler = {
  ad: "Belgeler",
  olusturma: new Date("2026-12-04T09:00:00Z"),
  etiketler: new Map([["renk", "mavi"]]),
  dosyalar: [],
};
belgeler.dosyalar.push({ ad: "rapor.txt", ust: belgeler });

const kopya = structuredClone(belgeler);
console.log(kopya.dosyalar[0].ust === kopya, kopya.dosyalar[0] !== belgeler.dosyalar[0]);
console.log(kopya.olusturma instanceof Date, kopya.etiketler.get("renk"));

try {
  structuredClone({ ad: "ayar", dogrula: () => true });
} catch (hata) {
  console.log(`${hata.name}: ${hata.message}`);
}

const json = JSON.parse(JSON.stringify({ tarih: new Date("2026-12-04T09:00:00Z"), not: undefined, etiketler: new Map([["a", 1]]) }));
console.log(json, typeof json.tarih);
```

```text
true true
true mavi
DataCloneError: () => true could not be cloned.
{ tarih: '2026-12-04T09:00:00.000Z', etiketler: {} } string
```

`structuredClone` döngüyü korudu, `Date` ve `Map` nesnelerini kendi türleriyle kopyaladı. Bir fonksiyon içeren nesnede ise `DataCloneError` fırlattı; MDN'ye göre fonksiyonlar yapısal kopyalama algoritmasıyla çoğaltılamaz. Sınıf örneklerinin prototiplerini kaybedip düz nesneye dönüştüğü [Nesne kopyalama](./object-cloning#javascript-kopyalar-prototipi-kaybeder) sayfasında gösterildi. JSON yolu ise daha çok şey kaybetti. `Date` bir metne dönüştü (`typeof` `string`); MDN'ye göre `Date`'in `toJSON` metodu `toISOString` ile aynı metni döndürür. `undefined` değerli `not` özelliği hiç yazılmadı, `Map` boş bir nesneye (`{}`) dönüştü. `belgeler` gibi döngüsel bir nesnede ise `JSON.stringify`, Node.js'te `TypeError: Converting circular structure to JSON` ile başlayan bir hata fırlatır. Program `.mjs` uzantısıyla, Node.js 24 ile çalıştırıldı.

## Maliyet

Derin kopya, çizgedeki her değiştirilebilir nesne için yeni bir nesne demektir; maliyeti çizgenin büyüklüğüyle birlikte büyür. Aynı on bin kalemlik listeyi üç yolla kopyalayıp ayrılan belleği ve süreyi ölçelim. Sayılar, kültürden bağımsız olsun diye açıkça Türkçe biçimle yazdırılıyor:

```csharp
#:property PublishAot=false
using System.Diagnostics;
using System.Globalization;
using System.Text.Json;

var kalemler = Enumerable.Range(1, 10_000).Select(i => new Kalem { Urun = $"Ürün {i}", Adet = i % 5 + 1 }).ToList();

Olc("Sığ kopya (ToList)   ", () => kalemler.ToList());
Olc("Elle derin kopya     ", () => kalemler.Select(k => k.DerinKopya()).ToList());
Olc("JSON ile derin kopya ", () => JsonSerializer.Deserialize<List<Kalem>>(JsonSerializer.Serialize(kalemler))!);

static void Olc(string ad, Func<List<Kalem>> kopyala)
{
    kopyala();
    long once = GC.GetAllocatedBytesForCurrentThread();
    var sure = Stopwatch.StartNew();
    kopyala();
    sure.Stop();
    long bayt = GC.GetAllocatedBytesForCurrentThread() - once;
    Console.WriteLine(string.Create(new CultureInfo("tr-TR"), $"{ad}: {bayt,11:N0} bayt, {sure.Elapsed.TotalMilliseconds,6:F2} ms"));
}

class Kalem
{
    public string Urun { get; set; } = "";
    public int Adet { get; set; }
    public Kalem DerinKopya() => new() { Urun = Urun, Adet = Adet };
}
```

```text
Sığ kopya (ToList)   :      80.096 bayt,   0,01 ms
Elle derin kopya     :     400.168 bayt,   0,11 ms
JSON ile derin kopya :   1.781.104 bayt,   5,37 ms
```

`Olc` her yolu bir kez ısınma için çalıştırıp ikinci çalıştırmayı ölçüyor. Sığ kopya yalnızca on bin referanslık yeni bir dizi ayırdı. Elle derin kopya buna on bin yeni `Kalem` nesnesini ekledi; `Urun` metinlerini ise değişmez oldukları için paylaştı. JSON yolu bütün çizgeyi önce bir metne yazdı, sonra o metinden her ürün adı için yeni bir `string` dahil her şeyi yeniden kurdu: elle kopyanın dört katından fazla bellek ve elli kat civarında süre. Sayılar bu sayfa için .NET 11 ile yapılan bir çalıştırmadan alındı. Bellek sayıları birkaç çalıştırmada aynı çıktı, süreler her çalıştırmada biraz değişir ve başka makinelerde ya da sürümlerde farklı olur. Ayrılan her nesne, sonradan çöp toplayıcıya da iş çıkarır ([Nesne yaşam döngüsü](../02-core-concepts/object-lifecycle#kusaklar-genc-ve-yaslı-nesneler)).

## Kopyalamak yerine değişmezlik

Derin kopyaya ihtiyaç duymanın nedeni, paylaşılan bir parçanın birileri tarafından değiştirilebilmesidir. Çizgenin parçaları değişmezse koruyacak bir şey kalmaz: Paylaşmak, kopyalamak kadar güvenli ve çok daha ucuzdur. [Değişmez sınıf](../03-class-structure/immutable-class) sayfasındaki `ImmutableList<T>` buna iyi bir örnektir: `Add` var olan listeyi değiştirmez, yeni bir liste döndürür; eski liste olduğu gibi kalır ve kopyalanmadan paylaşılabilir. Hangi aracın neyi kilitlediği [Nesnenin değiştirilebilirliği ve değişmezliği](./object-mutability) sayfasında anlatılıyor.

::: tip Akılda tutun
Derin kopya, paylaşılan değiştirilebilir durumun ilacıdır, ama pahalı bir ilaçtır. Önce parçaları değişmez yapmayı deneyin; derin kopyayı yalnızca değiştirilebilir ve size ait parçalar için yazın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| derin kopya | deep copy | Bir nesneyi ve ondan ulaşılabilen, paylaşılmaması gereken bütün nesneleri kopyalayan kopya. |
| nesne çizgesi | object graph | Nesnelerin düğüm, referansların ok olduğu yapı. |
| döngüsel referans | circular reference | Bir nesneye, kendisinden ulaşılabilen bir nesneden geri dönen referans. |
| yığın taşması | stack overflow | Çağrı yığınının dolması; .NET'te yakalanamaz ve süreci sonlandırır. |
| referans eşitliği karşılaştırıcısı | reference equality comparer | Nesneleri `Equals` ile değil kimlikle karşılaştıran karşılaştırıcı (.NET 5). |
| serileştirme | serialization | Nesne çizgesini metne ya da baytlara çevirmek. |
| ters serileştirme | deserialization | Metinden ya da baytlardan nesne çizgesi kurmak. |
| tanıtıcı | handle | İşletim sisteminin bir dosyayı ya da bağlantıyı temsil etmek için verdiği değer. |
| varlık | entity | Kimliği olan, kopyalanınca ikinci bir "aynı" nesne üretilmemesi gereken nesne. |

## Özet

::: tip Özet
- Derin kopya bir nesneyi ve nesne çizgesinde ondan ulaşılabilen nesneleri kopyalar; asılla paylaşılan değiştirilebilir bir nesne kalmaz.
- C#'ta hazır bir derin kopya yoktur. Her sınıf kendi parçalarını kopyalar ve alan alan karar verir: Nesnenin sahibi olduğu değiştirilebilir parçalar (bileşim) kopyalanır; değişmez parçalar, sahip olunmayan nesneler (toplama), servisler ve kaynaklar paylaşılır. Kayıtlarda kopyalama yapıcısını elle yazmak `with`'i derinleştirir.
- Döngüsel bir çizgede saf özyineleme yakalanamayan bir yığın taşmasıyla biter. Kopyalananları `ReferenceEqualityComparer.Instance` ile kurulmuş bir sözlükte tutmak döngüleri ve paylaşılan parçaları korur.
- JSON ile derin kopya gizli durumu ve türetilmiş türleri kaybeder; döngülerde `ReferenceHandler.Preserve` gerekir. `BinaryFormatter` .NET 9'dan beri çalışmaz ve güvenli değildir.
- Python'da `copy.deepcopy` bir `memo` sözlüğüyle döngüleri ve paylaşımı korur; `__deepcopy__` neyin paylaşılacağını seçer. JavaScript'te `structuredClone` döngüleri, `Date` ve `Map`'i korur, fonksiyonlarda `DataCloneError` verir; JSON yolu `Date`, `undefined` ve `Map`'i bozar.
- Derin kopyanın maliyeti çizgeyle büyür; serileştirmeyle kopya elle kopyadan çok daha pahalıdır. Parçaları değişmez yapmak çoğu zaman kopyalamaktan iyidir.
:::

## Kaynaklar

- [Microsoft Learn: Object.MemberwiseClone Method](https://learn.microsoft.com/en-us/dotnet/api/system.object.memberwiseclone)
- [Microsoft Learn: The with expression](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/with-expression)
- [Microsoft Learn: ReferenceEqualityComparer Class](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.referenceequalitycomparer)
- [Microsoft Learn: StackOverflowException Class](https://learn.microsoft.com/en-us/dotnet/api/system.stackoverflowexception)
- [Microsoft Learn: How to preserve references in System.Text.Json](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/preserve-references)
- [Microsoft Learn: BinaryFormatter migration guide](https://learn.microsoft.com/en-us/dotnet/standard/serialization/binaryformatter-migration-guide/)
- [Python docs: copy, Shallow and deep copy operations](https://docs.python.org/3/library/copy.html)
- [MDN: Deep copy](https://developer.mozilla.org/en-US/docs/Glossary/Deep_copy)
- [MDN: structuredClone()](https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone)
- [MDN: The structured clone algorithm](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Structured_clone_algorithm)
- [MDN: JSON.stringify()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify)
