---
title: OOP'nin avantajları (Advantages of OOP)
description: OOP'nin güçlü yanları; kuralların nesnede korunması, değişikliklerin yerel kalması, bileşimle yeniden kullanım, çok biçimlilikle genişletme, test edilebilirlik ve ekip çalışması; her biri için gerekçe, C# örneği ve bedeli.
---

# OOP'nin avantajları (Advantages of OOP)

OOP'nin avantajları sık sık bir reklam metni gibi sıralanır: "yeniden kullanılabilir, bakımı kolay, gerçek dünyaya yakın". Bu cümleler yanlış değildir, ama eksiktir. Her avantaj belirli koşullarda ortaya çıkar, belirli bir mekanizmaya dayanır ve bir bedeli vardır.

Bu sayfa her avantajı aynı düzenle ele alır: önce iddiayı, sonra neden işe yaradığını, ardından bunu gösteren çalışan bir C# örneğini, en sonda da iddianın sınırını ya da bedelini. Bedellerin ayrıntılı anlatımı [OOP'nin dezavantajları](./disadvantages) konusundadır; iki sayfayı birlikte okumanız önerilir.

::: info Bu konuda
- Kuralların nesnenin içinde korunması ve sızdıran koleksiyonlar
- Değişikliklerin yerel kalması ve public arayüzün değişmesinin bedeli
- Bileşimle yeniden kullanım ve kalıtımın tuzakları
- Çok biçimlilikle genişletme ve yeni işlem eklemenin zorluğu
- Arayüzler sayesinde test edilebilirlik ve aşırı soyutlama riski
- Sözleşmelerle ekip çalışması
- Avantajların hangi projelerde ortaya çıktığı
:::

<OopAdvantageTradeoffDiagram />

## 1. Kurallar nesnenin içinde korunur

**İddia.** Bir nesne, kendi verisinin her zaman geçerli olmasını sağlayabilir. Programın geri kalanı ne yaparsa yapsın, nesneyi kurallarına aykırı bir duruma sokamaz.

**Neden işe yarar.** Veriye yalnızca nesnenin metotları dokunabilir ve her metot kuralı denetler. Bir nesnenin her zaman sağlaması gereken kurala **sınıf değişmezi** (**class invariant**) denir. Değişmez, yapıcıda kurulur ve her metot onu korur. Bu sayede kuralı her çağıran kodda tekrar denetlemeniz gerekmez.

**Örnek.** Bir sipariş önce hazırlanır, sonra ödenir, sonra kargoya verilir. Ödenmemiş bir sipariş kargoya verilemez; ödenmiş bir siparişe ürün eklenemez:

```csharp
var siparis = new Siparis(1042);
siparis.UrunEkle("Kalem");

try
{
    siparis.Kargola();
}
catch (InvalidOperationException hata)
{
    Console.WriteLine($"Reddedildi: {hata.Message}");
}

siparis.OdemeAl();
siparis.Kargola();
Console.WriteLine($"{siparis.No}: {siparis.Durum}");

try
{
    siparis.UrunEkle("Defter");
}
catch (InvalidOperationException hata)
{
    Console.WriteLine($"Reddedildi: {hata.Message}");
}

enum SiparisDurumu { Hazirlaniyor, Odendi, Kargoda }

class Siparis(int no)
{
    private readonly List<string> _urunler = new();

    public int No { get; } = no;
    public SiparisDurumu Durum { get; private set; } = SiparisDurumu.Hazirlaniyor;
    public IReadOnlyList<string> Urunler => _urunler;

    public void UrunEkle(string urun)
    {
        if (Durum != SiparisDurumu.Hazirlaniyor)
            throw new InvalidOperationException("Ödemesi alınmış siparişe ürün eklenemez.");
        _urunler.Add(urun);
    }

    public void OdemeAl()
    {
        if (_urunler.Count == 0)
            throw new InvalidOperationException("Boş sipariş için ödeme alınamaz.");
        Durum = SiparisDurumu.Odendi;
    }

    public void Kargola()
    {
        if (Durum != SiparisDurumu.Odendi)
            throw new InvalidOperationException("Ödemesi alınmamış sipariş kargoya verilemez.");
        Durum = SiparisDurumu.Kargoda;
    }
}
```

```text
Reddedildi: Ödemesi alınmamış sipariş kargoya verilemez.
1042: Kargoda
Reddedildi: Ödemesi alınmış siparişe ürün eklenemez.
```

`enum SiparisDurumu`, bir siparişin alabileceği üç durumu adlandıran bir **numaralandırmadır** (**enum**). `Durum` özelliğinin `private set` olması, durumun yalnızca sınıfın metotlarıyla değişebileceğini söyler. Programın akışı:

1. Ödeme alınmadan `Kargola()` çağrılır; metot durumu denetler ve reddeder.
2. `OdemeAl()` ve `Kargola()` doğru sırayla çağrılınca sipariş `Kargoda` durumuna geçer.
3. Kargodaki siparişe ürün eklenmek istenir; `UrunEkle` reddeder.

Siparişi kullanan kod "bu sipariş hangi durumda, şu an ürün eklenebilir mi?" diye düşünmek zorunda değildir. Bilmese de kuralı çiğneyemez.

**Sınırı.** Koruma, sınıfın dışarıya verdiği her şey için geçerli olmalıdır. Sınıf, kendi içindeki değiştirilebilir bir listeyi olduğu gibi dışarı verirse kural delinir. Aşağıdaki sürümde `Urunler` özelliği iç listeyi `List<string>` olarak döndürüyor:

```csharp
var siparis = new Siparis();
siparis.UrunEkle("Kalem");
siparis.OdemeAl();

siparis.Urunler.Add("Dizüstü bilgisayar");
Console.WriteLine(string.Join(", ", siparis.Urunler));  // → Kalem, Dizüstü bilgisayar

class Siparis
{
    private readonly List<string> _urunler = new();
    private bool _odendi;

    public List<string> Urunler => _urunler;

    public void UrunEkle(string urun)
    {
        if (_odendi) throw new InvalidOperationException("Ödemesi alınmış siparişe ürün eklenemez.");
        _urunler.Add(urun);
    }

    public void OdemeAl() => _odendi = true;
}
```

`UrunEkle` metodu ödenmiş siparişe ürün eklenmesini engelliyor, ama çağıran kod metodu hiç kullanmıyor: `siparis.Urunler.Add(...)` ile listeye doğrudan ekliyor. `_urunler` alanı `private` olsa bile, onu gösteren bir yol dışarıya açılmış. İlk örnekteki `IReadOnlyList<string>` dönüş tipi bu yüzden seçilmişti: bu arayüzde `Add` metodu yoktur ve `liste.Add(...)` yazmak `CS1061` derleme hatası verir.

::: warning Salt okunur arayüz tam bir koruma değildir
`IReadOnlyList<string>` döndürmek kazara yapılan değişiklikleri önler, ama dönen nesne hala aynı `List<string>`'tir. İsteyen biri onu geri dönüştürüp değiştirebilir. Gerçekten salt okunur bir görünüm vermek için `_urunler.AsReadOnly()` döndürün:

```csharp
var ic = new List<string> { "Kalem" };

IReadOnlyList<string> arayuz = ic;
((List<string>)arayuz).Add("Defter");
Console.WriteLine(string.Join(", ", ic));

IReadOnlyList<string> sarmal = ic.AsReadOnly();
try
{
    ((List<string>)sarmal).Add("Silgi");
}
catch (InvalidCastException hata)
{
    Console.WriteLine($"{hata.GetType().Name}: {hata.Message}");
}
```

```text
Kalem, Defter
InvalidCastException: Unable to cast object of type 'System.Collections.ObjectModel.ReadOnlyCollection`1[System.String]' to type 'System.Collections.Generic.List`1[System.String]'.
```

İlk dönüştürme başarılı olur ve "Defter" iç listeye eklenir. `AsReadOnly()` ise listeyi bir `ReadOnlyCollection<string>` ile sarar; sarmalayıcı bir `List<string>` olmadığı için aynı dönüştürme çalışma anında reddedilir. Sarmalayıcı bir kopya değildir: sınıfın kendisi iç listeye eleman eklediğinde, dışarıya verilen görünüm de bu değişikliği gösterir.
:::

Kapsüllemenin bedeli, her korunan kavram için bir sınıf, metotlar ve bu türden ayrıntılara dikkat etmektir. Kuralı olmayan basit bir veri için bu emek gereksizdir; [OOP'nin dezavantajları](./disadvantages) bu fazlalığı tartışır.

::: tip Akılda tutun
Bir sınıf ancak dışarıya verdiği her şey kadar güvenlidir. İç listeleri, dizileri ve değiştirilebilir nesneleri olduğu gibi dışarı vermeyin.
:::

## 2. Değişiklikler yerel kalır

**İddia.** Bir sınıfın içi değiştiğinde, onu kullanan kodun değişmesi gerekmez.

**Neden işe yarar.** Kullanan kod yalnızca sınıfın public üyelerine bağlıdır. Private alanlar, yardımcı metotlar ve algoritmalar dışarıdan görünmediği için, onları değiştirmek dışarıyı etkilemez. Bu, Parnas'ın bilgi gizleme ilkesinin doğrudan sonucudur.

**Örnek.** [OOP'nin amaçları](./goals) konusundaki `Rehber` sınıfı, iç yapısını bir listeden bir sözlüğe çevirdi ve onu kullanan kodda tek satır değişmedi. [OOP'nin ortaya çıkış nedenleri](./why-oop) konusundaki `Hesap` sınıfında da yeni bir para çekme kuralı yalnızca `EngelVarMi` metoduna eklenir.

**Sınırı.** Bu yerellik yalnızca sınıfın içi için geçerlidir. Public arayüzün kendisi değiştiğinde, dalga etkisi geri döner. `ParaCek(decimal tutar)` metoduna zorunlu bir `aciklama` parametresi eklediğinizi düşünün:

```csharp
var hesap = new Hesap();
hesap.ParaYatir(100m);
hesap.ParaCek(30m);
hesap.ParaCek(20m);
Console.WriteLine(hesap.Bakiye);

class Hesap
{
    public decimal Bakiye { get; private set; }

    public void ParaYatir(decimal tutar) => Bakiye += tutar;

    public void ParaCek(decimal tutar, string aciklama)
    {
        Bakiye -= tutar;
        Console.WriteLine($"{tutar} TL: {aciklama}");
    }
}
```

```text
error CS7036: There is no argument given that corresponds to the required parameter 'aciklama' of 'Hesap.ParaCek(decimal, string)'
error CS7036: There is no argument given that corresponds to the required parameter 'aciklama' of 'Hesap.ParaCek(decimal, string)'
```

Metodu çağıran her satır derleme hatası verir. Bu örnekte iki satır var; gerçek bir programda yüzlerce olabilir. İyi tarafı, derleyicinin bu yerlerin hepsini size göstermesidir; prosedürel örnekteki gibi sessizce unutulan bir yer kalmaz. Kötü tarafı, değişikliğin yine de yayılmasıdır. Bu yüzden public arayüzleri tasarlamak, içlerini yazmaktan daha dikkat ister.

::: tip Akılda tutun
OOP, sınıfın içindeki değişiklikleri yerel tutar; arayüzündeki değişiklikleri değil. Bir sınıfın public üyeleri, onu kullanan herkese verilmiş bir sözdür.
:::

## 3. Bileşimle yeniden kullanım

**İddia.** Bir kez yazılan bir sınıf, programın farklı yerlerinde ve farklı programlarda yeniden kullanılabilir.

**Neden işe yarar.** Bir sınıf, verisini ve davranışını birlikte taşır. Onu kullanmak için iç ayrıntılarını bilmeniz ya da kopyalamanız gerekmez; bir örneğini üretip metotlarını çağırırsınız. Bir sınıfın başka bir sınıfı alan olarak içermesine **bileşim** (**composition**) denir.

**Örnek.** Hem hesap hem de depo, yaptığı işlemlerin kaydını tutmak istiyor. Kayıt tutma işi bir kez, `IslemGunlugu` sınıfında yazılıyor; iki sınıf da onu bir alan olarak içeriyor:

```csharp
var hesap = new Hesap();
hesap.ParaYatir(100m);
hesap.ParaYatir(25m);

var depo = new Depo();
depo.StokGir("Kalem", 40);

hesap.GunluguYazdir();
depo.GunluguYazdir();

class IslemGunlugu(string kaynak)
{
    private readonly List<string> _satirlar = new();

    public void Kaydet(string olay) => _satirlar.Add($"[{kaynak}] {_satirlar.Count + 1}. {olay}");

    public void Yazdir()
    {
        foreach (var satir in _satirlar)
            Console.WriteLine(satir);
    }
}

class Hesap
{
    private readonly IslemGunlugu _gunluk = new("hesap");

    public decimal Bakiye { get; private set; }

    public void ParaYatir(decimal tutar)
    {
        Bakiye += tutar;
        _gunluk.Kaydet($"{tutar} TL yatırıldı, bakiye {Bakiye} TL");
    }

    public void GunluguYazdir() => _gunluk.Yazdir();
}

class Depo
{
    private readonly IslemGunlugu _gunluk = new("depo");
    private readonly Dictionary<string, int> _stok = new();

    public void StokGir(string urun, int adet)
    {
        _stok[urun] = _stok.GetValueOrDefault(urun) + adet;
        _gunluk.Kaydet($"{urun}: +{adet}, toplam {_stok[urun]}");
    }

    public void GunluguYazdir() => _gunluk.Yazdir();
}
```

```text
[hesap] 1. 100 TL yatırıldı, bakiye 100 TL
[hesap] 2. 25 TL yatırıldı, bakiye 125 TL
[depo] 1. Kalem: +40, toplam 40
```

Her nesnenin kendi `IslemGunlugu` örneği vardır; bu yüzden numaralar her günlükte ayrı ayrı 1'den başlar. Günlüğe satır numarası, zaman ya da dosyaya yazma eklemek isterseniz yalnızca `IslemGunlugu` sınıfını değiştirirsiniz. Günlük alanının `private` olduğuna dikkat edin: dışarıdaki kod `hesap` üzerinden günlüğe sahte bir kayıt ekleyemez, yalnızca `GunluguYazdir()` ile okuyabilir.

Yeniden kullanımın en büyük örneği ise .NET'in kendi sınıf kütüphanesidir. Bu örnekteki `List<string>` ve `Dictionary<string, int>`, sizin yazmadığınız ama her gün kullandığınız sınıflardır.

**Sınırı.** Yeniden kullanım, ortak bağımlılık da demektir. `IslemGunlugu`'nda yapılan hatalı bir değişiklik, onu kullanan her sınıfı etkiler. OOP'nin ilk yıllarında yeniden kullanımın ana aracı olarak kalıtım öne çıkarıldı; derin kalıtım zincirlerinde taban sınıftaki küçük bir değişikliğin alt sınıfları beklenmedik biçimde bozması iyi bilinen bir sorundur. Ayrıca "bir gün başka yerde de kullanılır" diye genel yazılan sınıflar çoğu zaman hiç yeniden kullanılmaz ve yalnızca karmaşıklık ekler. Bu sorunlar [OOP'nin dezavantajları](./disadvantages) konusunda anlatılıyor.

::: warning Yeniden kullanım için önce bileşimi düşünün
Bir sınıfın başka bir sınıfın davranışına ihtiyacı varsa, ilk soru "ondan türemeli miyim?" değil, "onu bir alan olarak içerebilir miyim?" olmalıdır. Bileşim, iki sınıfı yalnızca public arayüz üzerinden bağlar; kalıtım ise alt sınıfı taban sınıfın iç ayrıntılarına da bağlar.
:::

## 4. Çok biçimlilikle genişletme

**İddia.** Yeni bir tür, var olan kodu değiştirmeden sisteme eklenebilir.

**Neden işe yarar.** Kod, somut sınıflara değil bir arayüze bağlıdır. Arayüzü uygulayan her yeni sınıf, o arayüzü bekleyen her yerde kendiliğinden kullanılabilir. Hangi kodun çalışacağına çalışma anında nesnenin gerçek türüne bakılarak karar verilir.

**Örnek.** Bir kasa, farklı ödeme yöntemleriyle ödeme alıyor. Kasa yalnızca `IOdemeYontemi` arayüzünü biliyor:

```csharp
IOdemeYontemi[] yontemler = [new KrediKarti("1234"), new Havale("TR12 0006 1000"), new HediyeCeki(50m)];

foreach (var yontem in yontemler)
    Console.WriteLine(Kasa.OdemeAl(yontem, 120m));

interface IOdemeYontemi
{
    string Ode(decimal tutar);
}

class KrediKarti(string sonDortHane) : IOdemeYontemi
{
    public string Ode(decimal tutar) => $"{tutar} TL, **** {sonDortHane} numaralı karttan çekildi.";
}

class Havale(string iban) : IOdemeYontemi
{
    public string Ode(decimal tutar) => $"{tutar} TL için {iban} hesabına havale bekleniyor.";
}

class HediyeCeki(decimal bakiye) : IOdemeYontemi
{
    public string Ode(decimal tutar) => tutar <= bakiye
        ? $"{tutar} TL hediye çekinden düşüldü."
        : $"Hediye çekinde yalnızca {bakiye} TL var.";
}

static class Kasa
{
    public static string OdemeAl(IOdemeYontemi yontem, decimal tutar) => yontem.Ode(tutar);
}
```

```text
120 TL, **** 1234 numaralı karttan çekildi.
120 TL için TR12 0006 1000 hesabına havale bekleniyor.
Hediye çekinde yalnızca 50 TL var.
```

`Kasa.OdemeAl`, üç farklı nesneye aynı `Ode` mesajını gönderiyor ve her biri kendi cevabını veriyor. Yarın "kapıda ödeme" eklemek isterseniz, `IOdemeYontemi`'ni uygulayan yeni bir sınıf yazarsınız; `Kasa`'ya ve var olan üç sınıfa dokunmazsınız. Dikkat ederseniz `Kasa` bir `static` sınıftır: durumu olmayan, yalnızca bir işlem yapan bir yardımcıdır. Her şeyin nesne olması gerekmez.

<OopExtensionAxesDiagram />

**Sınırı.** Yeni bir *tür* eklemek kolaydır, ama yeni bir *işlem* eklemek zordur. Bütün ödeme yöntemlerine "iade et" işlemini eklemek için arayüze bir metot eklediğinizde, onu uygulayan her sınıf bozulur:

```csharp
interface IOdemeYontemi
{
    string Ode(decimal tutar);
    string IadeEt(decimal tutar);
}
```

```text
error CS0535: 'KrediKarti' does not implement interface member 'IOdemeYontemi.IadeEt(decimal)'
error CS0535: 'Havale' does not implement interface member 'IOdemeYontemi.IadeEt(decimal)'
error CS0535: 'HediyeCeki' does not implement interface member 'IOdemeYontemi.IadeEt(decimal)'
```

Bu kez değişiklik, bütün sınıflara yayılır. Fonksiyonel programlamada durum çoğu zaman tersidir: türler sabit, işlemler serbesttir; yeni bir işlem tek bir fonksiyon olarak eklenir, ama yeni bir tür eklemek her fonksiyonu etkiler. Hangi eksende daha sık değişiklik beklediğiniz, hangi paradigmanın size daha uygun olduğunu belirler. Bu karşılaştırma [OOP ve diğer paradigmaların karşılaştırılması](./paradigm-comparison) konusunda.

::: tip Akılda tutun
OOP, yeni türler eklemeyi kolaylaştırır, yeni işlemler eklemeyi zorlaştırır. Sisteminizin hangi yönde büyüyeceğini bilmek, tasarımın yarısıdır.
:::

## 5. Test edilebilirlik

**İddia.** Nesneler, bağımlı oldukları şeylerin yerine sahteleri konarak tek başlarına test edilebilir.

**Neden işe yarar.** Bir sınıf, ihtiyaç duyduğu dış hizmeti (saat, veritabanı, e-posta sunucusu) doğrudan kendisi oluşturmak yerine bir arayüz olarak dışarıdan alırsa, testte o arayüzün kontrollü bir sürümünü verebilirsiniz. Bir nesnenin ihtiyaç duyduğu başka nesneleri yapıcısından almasına **bağımlılık enjeksiyonu** (**dependency injection**) denir.

**Örnek.** Bir destek hattı, mesai saatlerinde müşteriyi bir temsilciye bağlıyor, mesai dışında mesaj bırakmasını istiyor. Kod doğrudan `DateTime.Now` okusaydı, "gece 23.30'da ne olur?" sorusunu test etmek için gece yarısını beklemeniz gerekirdi:

```csharp
var gunduz = new DestekHatti(new SabitSaat(new DateTime(2026, 11, 27, 14, 0, 0)));
var gece = new DestekHatti(new SabitSaat(new DateTime(2026, 11, 27, 23, 30, 0)));

Console.WriteLine(gunduz.Karsila());
Console.WriteLine(gece.Karsila());

interface ISaat
{
    DateTime Simdi { get; }
}

class SistemSaati : ISaat
{
    public DateTime Simdi => DateTime.Now;
}

class SabitSaat(DateTime an) : ISaat
{
    public DateTime Simdi => an;
}

class DestekHatti(ISaat saat)
{
    public string Karsila() => saat.Simdi.Hour is >= 9 and < 18
        ? "Bir temsilciye bağlanıyorsunuz."
        : "Mesai saatleri dışındayız, lütfen mesaj bırakın.";
}
```

```text
Bir temsilciye bağlanıyorsunuz.
Mesai saatleri dışındayız, lütfen mesaj bırakın.
```

`DestekHatti` saati kendisi okumaz; yapıcısından bir `ISaat` alır. Gerçek programda ona `new SistemSaati()` verilir. Testte ise `SabitSaat` ile istediğiniz anı verirsiniz ve sonuç her çalıştırmada aynıdır. `Hour is >= 9 and < 18` yazımı, C# 9 ile gelen ilişkisel ve mantıksal desenlerdir (**relational and logical patterns**): "saat 9 ya da daha büyük ve 18'den küçükse" demektir.

**Sınırı.** Bu teknik ölçüsüz uygulandığında her sınıfın önüne bir arayüz, her teste onlarca sahte nesne gelir. Kodu okuyan kişi, gerçekte hangi sınıfın çalıştığını bulmak için katmanlar arasında gezinmek zorunda kalır. Ayrıca sahte nesnelerle yazılmış testler, gerçek sistemin davranışından uzaklaşabilir. Arayüzü, gerçekten değişen ya da testte kontrol edilmesi gereken bağımlılıklar için kullanın. Aşırı soyutlamanın bedeli [OOP'nin dezavantajları](./disadvantages) konusunda tartışılıyor.

::: warning Test edilebilirlik yalnızca OOP'ye özgü değildir
Saati dışarıdan almak için arayüz şart değildir: saati bir parametre olarak alan saf bir fonksiyon (`Karsila(DateTime simdi)`) da aynı ölçüde test edilebilir. [Fonksiyonel programlama](./functional-programming) bu yolu tercih eder. OOP'nin katkısı, bağımlılığı nesnenin yapıcısına taşıyıp her metot çağrısında tekrar tekrar geçirme zorunluluğunu kaldırmasıdır.
:::

## 6. Sözleşmelerle ekip çalışması

**İddia.** Büyük bir sistem, birbirini beklemeden çalışan ekipler arasında bölünebilir.

**Neden işe yarar.** Bir arayüz, iki parça arasındaki bir sözleşmedir: bir taraf "bu metotları sağlayacağım", öbür taraf "yalnızca bu metotları kullanacağım" der. Sözleşme bir kez kararlaştırıldığında, iki taraf da öbürünün iç ayrıntılarını bilmeden çalışabilir.

**Örnek.** Sipariş ekibi toplam tutarı hesaplayan kodu yazarken kargo ekibi henüz gerçek kargo firmasıyla bağlantıyı bitirmemiş olsun. İki ekip önce bir arayüzde anlaşır; sipariş ekibi bu arada sabit ücret döndüren geçici bir sınıfla çalışır:

```csharp
var siparis = new Siparis(new DenemeKargosu());
Console.WriteLine(siparis.ToplamTutar(urunTutari: 500m, agirlikKg: 3m));  // → 550

interface IKargoFirmasi
{
    decimal UcretHesapla(decimal agirlikKg);
}

class DenemeKargosu : IKargoFirmasi
{
    public decimal UcretHesapla(decimal agirlikKg) => 50m;
}

class Siparis(IKargoFirmasi kargo)
{
    public decimal ToplamTutar(decimal urunTutari, decimal agirlikKg) =>
        urunTutari + kargo.UcretHesapla(agirlikKg);
}
```

`Siparis` sınıfı yalnızca `IKargoFirmasi` sözleşmesini bilir. Kargo ekibi gerçek sınıfı bitirdiğinde, `new DenemeKargosu()` yerine onu verirsiniz; `Siparis` değişmez. `urunTutari: 500m` yazımı, argümanı parametre adıyla veren **adlandırılmış argümandır** (**named argument**); hangi sayının ne anlama geldiğini çağrı satırında okunur kılar.

**Sınırı.** Sözleşmenin değeri, değişmemesinden gelir. Arayüz değiştiğinde (bir önceki bölümdeki `IadeEt` örneğini hatırlayın) iki ekip de etkilenir ve birlikte hareket etmek zorunda kalır. Erken ve aceleyle çizilmiş arayüzler, ekipleri yanlış sınırlara kilitleyebilir. Ayrıca çok sayıda küçük sınıf ve arayüzden oluşan bir sistemde, yeni katılan birinin "bir sipariş verildiğinde sırasıyla ne oluyor?" sorusunun cevabını bulması zorlaşır; akış tek bir yerde değil, birçok nesnenin arasında dağılmıştır.

## Avantajlar ne zaman ortaya çıkar?

Yukarıdaki avantajların hepsi, belirli bir tür projede belirginleşir:

| Projenin özelliği | OOP'nin katkısı |
| --- | --- |
| Uzun ömürlü, yıllarca değişecek | Yüksek: değişikliklerin yerel kalması zamanla birikerek değer kazanır. |
| Çok sayıda kişi ve ekip | Yüksek: arayüzler ve sınıf sınırları iş bölümünü kolaylaştırır. |
| Kuralları olan, durumu değişen kavramlar | Yüksek: kapsülleme kuralları verinin yanında tutar. |
| Aynı işin birçok türü (ödeme, indirim, bildirim) | Yüksek: çok biçimlilik yeni türleri kolayca ekletir. |
| Kısa, tek kullanımlık bir betik | Düşük: sınıflar ve arayüzler kodu yalnızca uzatır. |
| Ağırlıklı olarak veri dönüştürme (oku, süz, hesapla, yaz) | Düşük: fonksiyonel ya da bildirimsel bir tarz çoğu zaman daha sade kalır. |

Hangi tür yazılımlarda OOP'nin yaygın olarak kullanıldığı [OOP'nin kullanım alanları](./use-cases) konusunda, aynı problemin farklı paradigmalarla çözümü ise [OOP ve diğer paradigmaların karşılaştırılması](./paradigm-comparison) konusunda.

::: tip Akılda tutun
OOP'nin avantajları ücretsiz değildir; her biri bir mekanizmaya dayanır ve bir bedeli vardır. Bir tasarım kararında "OOP daha iyidir" yerine "bu mekanizma burada hangi sorunu çözüyor, bedeli ne?" diye sorun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| sınıf değişmezi | class invariant | Bir nesnenin her zaman sağlaması gereken kural. |
| numaralandırma | enum | Adlandırılmış sabit değerlerden oluşan tip. |
| salt okunur görünüm | read-only view | Bir koleksiyonu değiştirmeye izin vermeden dışarıya açan sarmalayıcı. |
| bileşim | composition | Bir nesnenin başka bir nesneyi alan olarak içermesi. |
| çok biçimlilik | polymorphism | Aynı çağrının nesnenin gerçek türüne göre farklı davranması. |
| bağımlılık enjeksiyonu | dependency injection | Bir nesnenin ihtiyaç duyduğu nesneleri kendisi üretmek yerine dışarıdan, çoğunlukla yapıcısından alması. |
| sahte nesne | test double | Testte gerçek bir bağımlılığın yerine konan, davranışı kontrol edilen nesne. |
| sözleşme | contract | İki parça arasındaki, hangi işlemlerin sağlanacağını belirleyen anlaşma; C#'ta çoğunlukla bir arayüz. |
| adlandırılmış argüman | named argument | Argümanı parametrenin adıyla vermek: `agirlikKg: 3m`. |

## Özet

::: tip Özet
- Kapsülleme, sınıf değişmezlerini korur; ama yalnızca sınıf iç listelerini ve değiştirilebilir nesnelerini dışarı sızdırmıyorsa.
- Sınıfın içindeki değişiklikler yerel kalır; public arayüzdeki değişiklikler ise bütün çağıranlara yayılır, ama derleyici her yeri gösterir.
- Bileşimle yeniden kullanım, bir işi tek bir sınıfta toplar; ortak kod ortak bağımlılık da demektir ve kalıtım bu bağı daha da sıkılaştırır.
- Çok biçimlilik yeni türler eklemeyi kolaylaştırır; yeni işlemler eklemek ise her sınıfa dokunmayı gerektirir.
- Arayüzler ve bağımlılık enjeksiyonu test edilebilirliği artırır; ölçüsüz kullanıldığında kodu katmanlara boğar.
- Arayüzler ekipler arasında sözleşme işlevi görür; değeri, sözleşmenin değişmemesinden gelir.
- Bu avantajlar en çok uzun ömürlü, çok kişili ve kuralları olan sistemlerde belirginleşir.
:::

## Kaynaklar

- [Microsoft Learn: Object-Oriented Programming (C#)](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/oop)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Microsoft Learn: `List<T>.AsReadOnly` Method](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.list-1.asreadonly)
- [Wikipedia: Information hiding](https://en.wikipedia.org/wiki/Information_hiding)
