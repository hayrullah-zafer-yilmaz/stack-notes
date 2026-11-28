---
title: Nesne yönelimli programlama (Object-Oriented Programming)
description: Nesnenin durum ve davranıştan oluşması, sınıf ve örnek kavramları, nesneye mesaj göndermek, ilk C# sınıfı, nesne kimliği ile eşitlik ve dört temel ilkeye ilk bakış.
---

# Nesne yönelimli programlama (Object-Oriented Programming)

Nesne yönelimli programlama (**object-oriented programming**, kısaca OOP), programı birbiriyle konuşan nesnelerden kurma yaklaşımıdır. Her nesne kendi verisini taşır ve o veri üzerinde yapılabilecek işleri de kendisi bilir. Programın geri kalanı veriye doğrudan uzanmaz; nesneden bir iş yapmasını ister.

Bu sayfa OOP'nin temel sözlüğünü kurar: nesne, sınıf, örnek, alan, özellik, metot, yapıcı ve mesaj. Ardından ilk C# sınıfınızı yazacak, nesne kimliği ile eşitliğin farkını görecek ve OOP'nin dört temel ilkesine kısa birer örnekle bakacaksınız. İlkelerin ayrıntıları sonraki bölümlerde anlatılacak.

::: info Bu konuda
- Nesne: durum ve davranışın bir arada tutulması
- Sınıf ve örnek: kalıp ile o kalıptan üretilen nesneler
- İlk C# sınıfı: alan, özellik, yapıcı ve metotlar; geçersiz işlemlerin engellenmesi
- Nesneye mesaj göndermek ve metot çağırmak
- Nesne kimliği ve eşitlik
- Dört temel ilke: kapsülleme, soyutlama, kalıtım ve çok biçimlilik
- OOP'nin bir dil özelliği değil, bir tasarım biçimi olması
:::

## Önce bir hatırlatma: veri ve fonksiyon ayrı dururken

[Prosedürel programlama](./procedural-programming) konusunda programın veriler ve bu veriler üzerinde çalışan fonksiyonlar olarak iki ayrı parçaya bölündüğünü gördünüz. Bir banka programında bakiyeler bir yerde, para yatıran ve çeken fonksiyonlar başka bir yerde durur. Fonksiyonlar veriyi parametre olarak alır ya da herkesin erişebildiği ortak bir değişkenden okur.

Bu düzen küçük programlarda gayet iyi çalışır. Program büyüdükçe bir soru zorlaşır: "Bu bakiyeyi kim, hangi kurala göre değiştirebilir?" Veri herkese açıksa cevap "herkes, istediği gibi" olur. Bu sorunun ayrıntılı hikayesi [OOP'nin ortaya çıkış nedenleri](./why-oop) konusunda anlatılıyor. OOP'nin cevabı kısaca şudur: veriyi ve o veriyi değiştirme kurallarını aynı yere, bir nesnenin içine koyun.

## Nesne: durum ve davranış

Bir nesne (**object**) iki şeyden oluşur:

- **Durum** (**state**): Nesnenin o anda taşıdığı veriler. Bir banka hesabı için hesap sahibinin adı ve bakiye; bir lamba için açık mı kapalı mı olduğu.
- **Davranış** (**behaviour**): Nesnenin yapabildiği işler. Hesap para yatırmayı ve çekmeyi bilir; lamba yanıp sönmeyi bilir.

Önemli olan, bu ikisinin birbirine bağlı olmasıdır. Bakiyeyi değiştirmenin tek yolu hesabın kendi "para çek" ve "para yatır" işlemleridir. Bu işlemler de kuralları bilir: eksi tutar yatırılamaz, bakiyeden fazla para çekilemez. Dışarıdaki kod bakiyeye doğrudan dokunamaz; ancak nesneden bir şey yapmasını isteyebilir.

<OopObjectAnatomyDiagram />

Şekilde soldaki kod, nesnenin dışarıya açtığı işlemlerden birini çağırıyor. Nesnenin içindeki veriye doğrudan ulaşmaya çalışan kesikli ok ise engelleniyor. Bu sınır, OOP'nin bütün faydalarının çıkış noktasıdır.

C#'ta bir nesnenin parçalarının adları şunlardır:

- **Alan** (**field**): Nesnenin içinde veri tutan değişken. Durumu oluşturur.
- **Metot** (**method**): Nesnenin içinde duran ve onun verisiyle çalışan fonksiyon. Davranışı oluşturur.
- **Özellik** (**property**): Dışarıdan bir alan gibi okunan ama arkasında kod çalışan üye. Örneğin bakiyeyi okumaya izin verip yazmaya izin vermeyebilir.

::: tip Akılda tutun
Nesne, veriyi ve o veri üzerindeki kuralları bir arada tutar. Dışarıdaki kod veriyi değiştirmez; nesneden değiştirmesini ister.
:::

## Sınıf ve örnek

Programda tek bir hesap olmaz; yüzlerce, binlerce hesap olur. Hepsinin aynı alanlara ve aynı kurallara sahip olması gerekir. Bu ortak tarifi bir kez yazarsınız. Bu tarife sınıf (**class**) denir.

Sınıf bir kalıptır: "Bir banka hesabının bir sahibi ve bir bakiyesi olur; para yatırılabilir ve çekilebilir" der. Kalıbın kendisi bir hesap değildir, tıpkı bir kurabiye kalıbının kurabiye olmaması gibi. Kalıptan üretilen her nesneye o sınıfın bir örneği (**instance**) denir. Bütün örnekler aynı alanlara ve metotlara sahiptir, ama her birinin değerleri kendine aittir: Ayşe'nin bakiyesi değiştiğinde Mert'inki değişmez.

<OopClassInstancesDiagram />

C#'ta bir sınıftan yeni bir örnek `new` sözcüğüyle üretilir. Örnek üretilirken çalışan özel metoda yapıcı (**constructor**) denir. Yapıcının görevi, yeni nesneyi geçerli bir başlangıç durumuna getirmektir.

::: warning Sınıf ile nesneyi karıştırmayın
"`BankaHesabi` nesnesi" demek günlük konuşmada yaygındır, ama kesin söylemek gerekirse `BankaHesabi` bir sınıftır; `new BankaHesabi(...)` ile üretilen her şey ise ayrı bir nesnedir. Bir sınıfı değiştirdiğinizde ondan üretilecek bütün nesnelerin tarifi değişir. Bir nesneyi değiştirdiğinizde ise yalnızca o nesne değişir. Bu ayrım, hatalı bir değerin nereden geldiğini ararken önemlidir.
:::

## İlk C# sınıfınız: `BankaHesabi`

Şimdi bu kavramların hepsini tek bir programda görelim. Aşağıdaki program bir `BankaHesabi` sınıfı tanımlıyor, ondan bir nesne üretiyor ve nesneyle hem geçerli hem geçersiz işlemler deniyor. Programı bir `hesap.cs` dosyasına kaydedip `dotnet run hesap.cs` komutuyla çalıştırabilirsiniz (.NET 10 ve sonrası).

```csharp
var hesap = new BankaHesabi("Ayşe", 100m);

hesap.ParaYatir(50m);
Console.WriteLine($"{hesap.Sahip}: {hesap.Bakiye} TL");

hesap.ParaCek(30m);
Console.WriteLine($"{hesap.Sahip}: {hesap.Bakiye} TL");

try
{
    hesap.ParaCek(500m);
}
catch (InvalidOperationException hata)
{
    Console.WriteLine($"Reddedildi: {hata.Message}");
}

try
{
    hesap.ParaYatir(-20m);
}
catch (ArgumentOutOfRangeException hata)
{
    Console.WriteLine($"Reddedildi: {hata.Message}");
}

Console.WriteLine($"{hesap.Sahip}: {hesap.Bakiye} TL");

class BankaHesabi
{
    private decimal _bakiye;

    public string Sahip { get; }
    public decimal Bakiye => _bakiye;

    public BankaHesabi(string sahip, decimal acilisBakiyesi)
    {
        if (acilisBakiyesi < 0)
            throw new ArgumentOutOfRangeException(nameof(acilisBakiyesi), "Açılış bakiyesi negatif olamaz.");

        Sahip = sahip;
        _bakiye = acilisBakiyesi;
    }

    public void ParaYatir(decimal tutar)
    {
        if (tutar <= 0)
            throw new ArgumentOutOfRangeException(nameof(tutar), "Yatırılan tutar pozitif olmalı.");

        _bakiye += tutar;
    }

    public void ParaCek(decimal tutar)
    {
        if (tutar <= 0)
            throw new ArgumentOutOfRangeException(nameof(tutar), "Çekilen tutar pozitif olmalı.");
        if (tutar > _bakiye)
            throw new InvalidOperationException($"Yetersiz bakiye: {_bakiye} TL var, {tutar} TL istendi.");

        _bakiye -= tutar;
    }
}
```

```text
Ayşe: 150 TL
Ayşe: 120 TL
Reddedildi: Yetersiz bakiye: 120 TL var, 500 TL istendi.
Reddedildi: Yatırılan tutar pozitif olmalı. (Parameter 'tutar')
Ayşe: 120 TL
```

Önce sınıfın parçalarına, sonra programın akışına bakalım.

**Sınıfın parçaları:**

- `private decimal _bakiye;` bir **alandır**. `decimal`, para gibi ondalıklı değerler için kullanılan sayı tipidir; sayının sonundaki `m` harfi (`100m`) değerin `decimal` olduğunu söyler. `private` sözcüğü bu alanın yalnızca sınıfın kendi kodundan görülebileceğini söyler. Adın başındaki alt çizgi, .NET'te özel alanlar için yaygın bir adlandırma geleneğidir.
- `public string Sahip { get; }` bir **özelliktir**. Yalnızca `get` olduğu için dışarıdan okunabilir ama değiştirilemez. Değerini yalnızca yapıcı verebilir.
- `public decimal Bakiye => _bakiye;` de bir özelliktir. Okunduğunda `_bakiye` alanının değerini verir. Yazmaya izin veren bir kısmı yoktur.
- `public BankaHesabi(string sahip, decimal acilisBakiyesi)` **yapıcıdır**. Adı sınıfın adıyla aynıdır ve dönüş tipi yazılmaz. Açılış bakiyesi negatifse nesne hiç oluşturulmaz; böylece "eksi bakiyeyle açılmış hesap" diye bir şey var olamaz.
- `ParaYatir` ve `ParaCek` **metotlardır**. İkisi de önce kuralı denetler, kural sağlanıyorsa `_bakiye` alanını değiştirir. Kural çiğneniyorsa bir **istisna** (**exception**) fırlatır. İstisna, "bu işlem yapılamaz" diye programın normal akışını kesen bir hata nesnesidir; `try`/`catch` ile yakalanabilir.

**Programın akışı:**

1. `new BankaHesabi("Ayşe", 100m)` yapıcıyı çalıştırır ve bakiyesi 100 TL olan bir nesne üretir. `hesap` değişkeni artık bu nesneyi gösterir.
2. `hesap.ParaYatir(50m)` bakiyeyi 150 TL yapar; `hesap.ParaCek(30m)` 120 TL'ye indirir.
3. `hesap.ParaCek(500m)` kuralı çiğner. Metot bakiyeye dokunmadan `InvalidOperationException` fırlatır. `catch` bloğu bu hatayı yakalayıp mesajını yazar.
4. `hesap.ParaYatir(-20m)` de reddedilir. `ArgumentOutOfRangeException` mesajının sonuna .NET, hatalı parametrenin adını kendisi ekler: `(Parameter 'tutar')`.
5. Son satır bakiyenin hala 120 TL olduğunu gösterir. İki hatalı işlem nesnenin durumunu hiç bozmadı.

Peki biri kuralları atlayıp bakiyeyi doğrudan değiştirmeye çalışırsa ne olur? `var hesap = ...` satırının hemen altına şu iki satırı ekleyip programı yeniden çalıştırmayı deneyin:

```csharp
hesap._bakiye = 1_000_000m;  // ✗ CS0122
hesap.Bakiye = 1_000_000m;   // ✗ CS0200
```

```text
error CS0122: 'BankaHesabi._bakiye' is inaccessible due to its protection level
error CS0200: Property or indexer 'BankaHesabi.Bakiye' cannot be assigned to -- it is read only
```

Program bu kez hiç çalışmaz, çünkü C# **derleyicisi** (**compiler**), yani kodu çalıştırılabilir hale getiren program, iki satırı da reddeder. İlki `private` bir alana dışarıdan erişmeye çalışıyor; ikincisi yalnızca okunabilen bir özelliğe değer atamaya çalışıyor. Hata çalışma anında, bir müşterinin önünde değil, kodu yazdığınız anda ortaya çıkar.

::: tip Akılda tutun
Bir sınıfın görevi, kendi verisini her zaman geçerli tutmaktır. Geçersiz bir işlemi ya derleyici (`private`, salt okunur özellik) ya da metodun kendisi (kural denetimi ve istisna) durdurur.
:::

::: warning Her alanı `public` yapmayın
Alanı `public decimal Bakiye;` diye yazsaydınız kod daha kısa olurdu ve ilk anda aynı işi görürdü. Ama o zaman programın herhangi bir yerinde `hesap.Bakiye = -5000;` yazılabilir ve sınıfın hiçbir kuralı çalışmaz. Verinin dışarıya açılması, kuralların da dışarıya, yani her çağıran koda dağılması demektir. Varsayılan olarak alanları `private` tutun, dışarıya yalnızca gerçekten gereken işlemleri açın.
:::

## Mesaj göndermek ve metot çağırmak

`hesap.ParaCek(30m)` satırını iki farklı biçimde okuyabilirsiniz:

- **Metot çağrısı olarak:** "`hesap` nesnesinin `ParaCek` metodunu `30m` argümanıyla çalıştır."
- **Mesaj olarak:** "`hesap` nesnesine 'şu tutarı çek' mesajını gönder. Ne yapacağına o karar versin."

İkinci okuma, OOP'nin öncüsü Smalltalk dilinin bakış açısıdır. Smalltalk'ta nesneler birbirine mesaj (**message**) gönderir ve mesajı alan nesne, o mesaja nasıl karşılık vereceğini kendisi seçer. Dili tasarlayan Alan Kay, 1998'de bu fikri OOP'nin özü olarak tarif etti: "Asıl büyük fikir mesajlaşmadır." Bu tarihin ayrıntıları [OOP'nin tarihçesi](./history) konusunda.

C#'ta mesaj gönderme, sözdizimi olarak metot çağırmaktır. Ama mesaj bakış açısı şu iki noktayı hatırlatır:

- Çağıran kod nesnenin içini bilmez. Yalnızca hangi mesajları anladığını bilir. `ParaCek` metodunun içinde bakiye kontrolünün nasıl yapıldığı, çağıranın sorunu değildir.
- Aynı mesaj farklı nesnelerde farklı sonuç verebilir. "Alanını hesapla" mesajı bir dairede pi çarpı yarıçapın karesi, bir dikdörtgende en çarpı boy demektir. Bu, aşağıda göreceğiniz çok biçimliliğin temelidir.

## Nesne kimliği ve eşitlik

İki nesne aynı verileri taşıyorsa aynı nesne midir? OOP'de bu soru iki ayrı kavrama ayrılır:

- **Kimlik** (**identity**): İki değişken bellekteki aynı nesneyi mi gösteriyor?
- **Eşitlik** (**equality**): İki nesnenin taşıdığı değerler aynı mı?

C#'ta sıradan bir sınıf için `==` operatörü varsayılan olarak kimliği karşılaştırır. Aşağıdaki program bunu ve bir istisnasını gösteriyor:

```csharp
var a = new Musteri("Ayşe", "ayse@ornek.com");
var b = new Musteri("Ayşe", "ayse@ornek.com");
var c = a;

Console.WriteLine(a == b);                 // → False
Console.WriteLine(a == c);                 // → True
Console.WriteLine(ReferenceEquals(a, c));  // → True

c.Eposta = "ayse@yeni.com";
Console.WriteLine(a.Eposta);               // → ayse@yeni.com

var p1 = new Para(100m, "TRY");
var p2 = new Para(100m, "TRY");
Console.WriteLine(p1 == p2);               // → True
Console.WriteLine(ReferenceEquals(p1, p2)); // → False

class Musteri(string ad, string eposta)
{
    public string Ad { get; } = ad;
    public string Eposta { get; set; } = eposta;
}

record Para(decimal Tutar, string ParaBirimi);
```

Satır satır:

- `Musteri` sınıfı, C# 12 ile gelen **birincil yapıcı** (**primary constructor**) sözdizimiyle yazıldı: sınıf adının yanındaki `(string ad, string eposta)` parametreleri, ayrı bir yapıcı metodu yazmadan özelliklere başlangıç değeri vermek için kullanılıyor. `BankaHesabi`'ndaki uzun yapıcıyla aynı işi görür.
- `a` ile `b` aynı değerlerle ama iki ayrı `new` ile üretildi. Bellekte iki ayrı nesne vardır; bu yüzden `a == b` sonucu `False` olur.
- `var c = a;` yeni bir nesne üretmez. `c`, `a`'nın gösterdiği aynı nesneyi gösterir. `a == c` ve `ReferenceEquals(a, c)` bu yüzden `True` döner. `ReferenceEquals`, türün kendi eşitlik tanımından bağımsız olarak her zaman kimliği denetler.
- `c.Eposta` değiştirildiğinde `a.Eposta` da değişir. Değişen tek bir nesne vardır; ona giden iki yol vardır.
- `Para` bir **kayıt** (**record**) tipidir (C# 9). Kayıtlar, değerleri aynı olan iki örneği eşit sayar. `p1 == p2` bu yüzden `True` döner, ama `ReferenceEquals(p1, p2)` hala `False`'tur: iki ayrı nesne, aynı değer.

Hangi tipin hangi eşitliği kullanması gerektiği bir tasarım kararıdır. Bir müşteri, adı ve e-postası değişse bile aynı müşteridir; ona kimliğiyle bakılır. 100 Türk lirası ise 100 Türk lirasıdır; hangi nesnede durduğu önemli değildir. Bu konu sınıflar ve nesneler bölümünde ayrıntılı ele alınacak.

::: warning Aynı görünen iki nesne eşit olmayabilir
Bir sınıfın iki örneğini `==` ile karşılaştırıp "değerleri aynı, `True` çıkmalı" diye beklemek, OOP'ye yeni başlayanların en sık yaptığı hatalardan biridir. Sıradan bir `class` için `==` kimliği karşılaştırır. Değer eşitliği istiyorsanız tipi `record` olarak tanımlayın ya da eşitliği kendiniz tanımlayın.
:::

## Dört temel ilke

OOP genellikle dört ilkeyle anlatılır. Microsoft'un C# belgeleri de aynı dört ilkeyi sayar. Burada her birine kısa bir örnekle bakacağız; her birinin kendi bölümü olacak.

<OopFourPrinciplesDiagram />

### Kapsülleme

Kapsülleme (**encapsulation**), nesnenin iç durumunu gizleyip ona yalnızca nesnenin kendi metotları üzerinden erişilmesine izin vermektir. `BankaHesabi` bunun bir örneğiydi. Daha da kısası:

```csharp
var sayac = new ZiyaretSayaci();
sayac.Kaydet();
sayac.Kaydet();
Console.WriteLine(sayac.Toplam);  // → 2

class ZiyaretSayaci
{
    public int Toplam { get; private set; }

    public void Kaydet() => Toplam++;
}
```

`Toplam` özelliği herkes tarafından okunabilir, ama `private set` yüzünden yalnızca sınıfın içinden değiştirilebilir. Dışarıdan `sayac.Toplam = 1000;` yazmak derleyicinin `CS0272` hatasıyla reddedilir. Sayaç ancak `Kaydet()` ile ve birer birer artabilir.

### Soyutlama

Soyutlama (**abstraction**), bir şeyin yalnızca o bağlamda önemli olan yanlarını gösterip ayrıntıları gizlemektir. C#'ta soyutlamanın en açık aracı arayüzdür (**interface**). Arayüz, bir türün hangi işleri yapabildiğini söyleyen ama nasıl yaptığını söylemeyen bir sözleşmedir:

```csharp
var servis = new SiparisServisi(new EpostaBildirimi());
servis.Onayla(1042);

servis = new SiparisServisi(new SmsBildirimi());
servis.Onayla(1043);

interface IBildirim
{
    void Gonder(string mesaj);
}

class EpostaBildirimi : IBildirim
{
    public void Gonder(string mesaj) => Console.WriteLine($"[e-posta] {mesaj}");
}

class SmsBildirimi : IBildirim
{
    public void Gonder(string mesaj) => Console.WriteLine($"[SMS] {mesaj}");
}

class SiparisServisi(IBildirim bildirim)
{
    public void Onayla(int siparisNo) => bildirim.Gonder($"{siparisNo} numaralı siparişiniz onaylandı.");
}
```

```text
[e-posta] 1042 numaralı siparişiniz onaylandı.
[SMS] 1043 numaralı siparişiniz onaylandı.
```

`SiparisServisi` yalnızca "bildirim gönderebilen bir şey" bilir. E-postanın hangi sunucudan gittiği, SMS'in hangi operatörle gönderildiği onun ilgisini çekmez. C#'ta arayüz adlarının `I` harfiyle başlaması bir .NET geleneğidir. Arayüzler kendi bölümünde ayrıntılı anlatılacak.

### Kalıtım

Kalıtım (**inheritance**), var olan bir sınıfın üzerine yeni bir sınıf kurmaktır. Yeni sınıf, eski sınıfın alanlarını ve metotlarını devralır ve üzerine kendi eklerini yapar:

```csharp
var hesap = new VadeliHesap("Mert", 1000m, 0.03m);
hesap.ParaYatir(500m);
hesap.FaizEkle();
Console.WriteLine(hesap.Bakiye);  // → 1545,00

class Hesap(string sahip, decimal bakiye)
{
    public string Sahip { get; } = sahip;
    public decimal Bakiye { get; protected set; } = bakiye;

    public void ParaYatir(decimal tutar) => Bakiye += tutar;
}

class VadeliHesap(string sahip, decimal bakiye, decimal faizOrani) : Hesap(sahip, bakiye)
{
    public void FaizEkle() => Bakiye += Bakiye * faizOrani;
}
```

`VadeliHesap : Hesap` satırı, "her vadeli hesap bir hesaptır" der. `VadeliHesap` içinde `ParaYatir` yazılmadığı halde `hesap.ParaYatir(500m)` çalışır; çünkü bu metot `Hesap`'tan devralındı. `protected set`, bakiyenin `Hesap` ve ondan türeyen sınıflar tarafından değiştirilebileceğini, dışarıdan ise değiştirilemeyeceğini söyler. Sonuçtaki virgül, programın Türkçe bölge ayarıyla çalıştırılmasından gelir; İngilizce ayarlı bir bilgisayarda `1545.00` görürsünüz. Kalıtımın gücü ve tehlikeleri kalıtım bölümünde ele alınacak.

### Çok biçimlilik

Çok biçimlilik (**polymorphism**), aynı çağrının nesnenin gerçek türüne göre farklı davranmasıdır. Aşağıda listede yalnızca "şekil" vardır, ama her şekil alanını kendi yöntemiyle hesaplar:

```csharp
List<Sekil> sekiller = [new Daire(1), new Dikdortgen(2, 3), new Daire(2)];

foreach (var sekil in sekiller)
    Console.WriteLine($"{sekil.Ad}: {sekil.Alan():F2}");

abstract class Sekil
{
    public abstract string Ad { get; }
    public abstract double Alan();
}

class Daire(double yaricap) : Sekil
{
    public override string Ad => "Daire";
    public override double Alan() => Math.PI * yaricap * yaricap;
}

class Dikdortgen(double en, double boy) : Sekil
{
    public override string Ad => "Dikdörtgen";
    public override double Alan() => en * boy;
}
```

```text
Daire: 3,14
Dikdörtgen: 6,00
Daire: 12,57
```

`abstract` sözcüğü `Sekil`'in tek başına üretilemeyeceğini ve `Alan()` metodunun gövdesinin alt sınıflarda yazılacağını söyler. `override` ile her alt sınıf kendi hesabını verir. Döngü her seferinde aynı `sekil.Alan()` çağrısını yapar; hangi kodun çalışacağına program çalışırken nesnenin gerçek türüne bakılarak karar verilir. Köşeli parantezli liste yazımı (`[...]`) C# 12 ile gelen **koleksiyon ifadesidir** (**collection expression**).

::: tip Akılda tutun
Kapsülleme veriyi korur, soyutlama ayrıntıyı gizler, kalıtım ortak olanı paylaştırır, çok biçimlilik aynı çağrıya farklı nesnelerin farklı cevap vermesini sağlar.
:::

::: warning Dört ilke dört ayrı özellik değildir
İlkeler birbirine dayanır. Yukarıdaki şekil örneği aynı anda soyutlama (`abstract class`), kalıtım (`: Sekil`) ve çok biçimlilik (`override`) içerir. Bir sınıfa bakıp "burada yalnızca kalıtım var" diye düşünmek çoğu zaman yanıltır. Ayrıca kalıtım çok biçimliliğin tek yolu değildir: soyutlama örneğindeki `IBildirim` arayüzü, hiç kalıtım zinciri kurmadan aynı etkiyi verdi.
:::

## OOP bir tasarım biçimidir, dil özelliği değil

C#, Java ve C++ gibi diller sınıfları, erişim belirleyicilerini (`private`, `public`) ve arayüzleri dilin parçası olarak sunar. Ama bir dilde `class` sözcüğü olması, o dilde yazılan programın nesne yönelimli olduğu anlamına gelmez. İçinde yalnızca `static` metotlar ve herkese açık alanlar bulunan bir C# programı, sınıf sözcüğünü kullansa da prosedürel bir programdır.

Tersi de doğrudur: sınıfı olmayan dillerde de nesne yönelimli tasarım yapılabilir. JavaScript, nesneleri sınıflardan değil başka nesnelerden türeten prototip (**prototype**) tabanlı bir dildir; bu yaklaşım [Prototip tabanlı programlama](./prototype-based-programming) konusunda, sınıflı yaklaşım ise [Sınıf tabanlı programlama](./class-based-programming) konusunda anlatılıyor. JavaScript tarafından bakmak isterseniz [JavaScript'in özellikleri](../../javascript/01-introduction/features) sayfasındaki prototip bölümüne göz atabilirsiniz.

Bugünün dilleri çoğunlukla **çok paradigmalıdır**. C# nesne yönelimli bir dil olarak doğdu, ama zamanla [fonksiyonel programlamadan](./functional-programming) lambda ifadeleri, LINQ ve kayıt tipleri gibi araçlar aldı. İyi bir C# programcısı her problemi sınıflarla çözmez; bir kuralı koruması gereken, durumu olan kavramları nesne olarak modeller, veri dönüşümlerini ise çoğu zaman fonksiyonel bir tarzda yazar. Paradigmaların yan yana karşılaştırması [OOP ve diğer paradigmaların karşılaştırılması](./paradigm-comparison) konusunda.

::: warning Her şeyi sınıf yapmak OOP değildir
"Nesne yönelimli" olmak için her fonksiyonu bir sınıfın içine, her sınıfı da bir arayüzün arkasına koymak gerekmez. Kuralı ve durumu olmayan bir hesaplama (örneğin iki sayının ortalaması) için sınıf açmak, kodu yalnızca uzatır. OOP'nin sağladığı fayda, korunacak bir durum ve o durumun kuralları olduğunda ortaya çıkar. Bu dengenin bozulduğu durumlar [OOP'nin dezavantajları](./disadvantages) konusunda anlatılıyor.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| nesne yönelimli programlama | object-oriented programming (OOP) | Programı, durum ve davranışı bir arada tutan nesnelerden kurma yaklaşımı. |
| nesne | object | Kendi durumunu taşıyan ve o durum üzerinde işlem yapabilen program parçası. |
| sınıf | class | Aynı türden nesnelerin alanlarını ve metotlarını tarif eden kalıp. |
| örnek | instance | Bir sınıftan `new` ile üretilmiş belirli bir nesne. |
| durum | state | Bir nesnenin belirli bir andaki verilerinin toplamı. |
| alan | field | Nesnenin içinde veri tutan değişken. |
| özellik | property | Dışarıdan alan gibi kullanılan, okunması ve yazılması denetlenebilen üye. |
| metot | method | Nesneye ait, onun verisiyle çalışan fonksiyon. |
| yapıcı | constructor | Nesne üretilirken çalışan ve onu geçerli bir başlangıç durumuna getiren özel metot. |
| mesaj | message | Smalltalk geleneğinde bir nesneden bir iş yapmasını istemek; C#'ta metot çağrısı. |
| istisna | exception | Bir işlemin yapılamadığını bildiren, normal akışı kesen hata nesnesi. |
| kimlik | identity | İki değişkenin bellekteki aynı nesneyi gösterip göstermediği. |
| eşitlik | equality | İki nesnenin taşıdığı değerlerin aynı olup olmadığı. |
| kapsülleme | encapsulation | İç durumu gizleyip ona yalnızca nesnenin metotlarıyla erişilmesine izin vermek. |
| soyutlama | abstraction | Yalnızca önemli olanı gösterip ayrıntıyı gizlemek. |
| kalıtım | inheritance | Var olan bir sınıfın üzerine onun üyelerini devralan yeni bir sınıf kurmak. |
| çok biçimlilik | polymorphism | Aynı çağrının nesnenin gerçek türüne göre farklı davranması. |
| arayüz | interface | Bir türün hangi işleri yapabildiğini söyleyen, nasıl yaptığını söylemeyen sözleşme. |

## Özet

::: tip Özet
- Nesne, durumu (alanlar) ve davranışı (metotlar) bir arada tutar. Dışarıdaki kod veriyi doğrudan değiştirmez, nesneden bir iş yapmasını ister.
- Sınıf bir kalıptır; ondan `new` ile üretilen her nesne bir örnektir. Yapıcı, nesneyi geçerli bir başlangıç durumuna getirir.
- `private` alanlar, salt okunur özellikler ve kural denetleyen metotlar sayesinde geçersiz işlemler ya derleme sırasında ya da metodun içinde durdurulur.
- Metot çağırmak, Smalltalk geleneğinde nesneye mesaj göndermek olarak okunur: çağıran ne istediğini söyler, nasıl yapılacağına nesne karar verir.
- Sıradan bir sınıfta `==` kimliği karşılaştırır; `record` tipleri değer eşitliği kullanır.
- Dört temel ilke kapsülleme, soyutlama, kalıtım ve çok biçimliliktir. Birbirlerine dayanırlar ve sonraki bölümlerde ayrı ayrı ele alınacaklar.
- OOP bir tasarım biçimidir. `class` sözcüğünü kullanmak tek başına bir programı nesne yönelimli yapmaz.
:::

## Kaynaklar

- [Microsoft Learn: Object-Oriented Programming (C#)](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/oop)
- [Microsoft Learn: C# Equality comparisons](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/expressions/equality)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Microsoft Learn: File-based apps](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps)
- [Alan Kay, squeak-dev e-posta listesi, 10 Ekim 1998](https://lists.squeakfoundation.org/pipermail/squeak-dev/1998-October/017019.html)
