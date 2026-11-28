---
title: Sınıfın sorumluluğu (Class Responsibility)
description: Bir sınıfın bildikleri ve yaptıkları; sorumluluk güdümlü tasarım, işbirlikçiler, CRC kartları, rol kalıpları, bilgi uzmanı ilkesi, tek sorumluluk ilkesine ilk bakış ve yükü fazla bir sınıfı işbirlikçilerine bölmek.
---

# Sınıfın sorumluluğu (Class Responsibility)

[Sınıf](../02-core-concepts/class) konusunda iyi bir sınıfın tek bir kavramı temsil ettiğini ve ne yaptığını "ve" bağlacı kullanmadan tek cümleyle anlatabilmeniz gerektiğini gördünüz. Bu sayfa o cümlenin içini doldurur: Bir sınıf tam olarak neyden sorumludur, bir iş birden çok sınıf arasında nasıl paylaştırılır ve bir sınıfın yükü ağırlaştığında nasıl bölünür?

Bunun için üç klasik araca bakacağız: Rebecca Wirfs-Brock'un sorumluluk tanımı, Kent Beck ile Ward Cunningham'ın CRC kartları ve Craig Larman'ın bilgi uzmanı ilkesi. Sonra Robert C. Martin'in tek sorumluluk ilkesine kısaca göz atacak ve bir kütüphane uygulamasında her işi üstlenmiş bir sınıfı işbirlikçilerine böleceğiz.

::: info Bu konuda
- Sorumluluk nedir: bilmek ve yapmak
- Sorumluluk ile metot arasındaki fark
- İşbirlikçiler: işin bir kısmını başka nesnelere bırakmak
- CRC kartları (Class, Responsibility, Collaboration)
- Bilgi uzmanı (Information Expert): işi, bilgisi olan sınıfa vermek
- Tek sorumluluk ilkesine ilk bakış: değişmek için tek bir neden
- Yükü fazla bir sınıfı işbirlikçilerine bölmek
- Rol kalıpları: koordinatör, bilgi tutucu, hizmet sağlayıcı
- Sorumlulukları dağıtırken iki tuzak
:::

## Sorumluluk nedir?

Nesne yönelimli programlama üzerine her yıl düzenlenen OOPSLA konferansında, 1989'da Rebecca Wirfs-Brock ve Brian Wilkerson, "Object-Oriented Design: A Responsibility-Driven Approach" adlı bir makale sundu. Makale, sınıfları tasarlamaya tutacakları verilerden değil, üstlenecekleri işlerden başlamayı önerdi. Bu yaklaşıma sorumluluk güdümlü tasarım (**responsibility-driven design**) denir.

Bu yaklaşımda sorumluluk (**responsibility**), bir nesnenin bir görevi yerine getirme ya da bir bilgiyi bilme yükümlülüğüdür. Tanımda iki tür sorumluluk saklıdır:

- **Bilmek.** Nesnenin kendisi hakkında cevaplayabildiği sorular: "Hangi kitap ödünç verildi?", "Son teslim günü ne?" Bilinen şey bir alanda saklanabilir ya da her sorulduğunda hesaplanabilir.
- **Yapmak.** Nesnenin üstlendiği işler: bir hesap yapmak, kendi durumunu değiştirmek ya da başka bir nesneden iş istemek.

Karşıt yaklaşıma veri güdümlü tasarım (**data-driven design**) denir. O yaklaşım işe "bu sınıf hangi verileri tutacak?" sorusuyla başlar, davranışı verinin etrafına sonradan ekler. Sorumluluk güdümlü tasarım ise önce "bu nesneden ne istenecek?" diye sorar. Alanlar, sorumlulukları yerine getirmek için gereken şeyler olarak sonradan ortaya çıkar.

Bir kütüphanedeki ödünç kaydını düşünün. Ondan istenen üç şey var: hangi kitaba ait olduğunu bilmek, son teslim gününü bilmek ve kitap geç getirilirse cezayı hesaplamak. Bu üç sorumluluğu taşıyan `Odunc` sınıfı:

```csharp
var kitap = new Kitap("Simyacı");
var odunc = new Odunc(kitap, new DateOnly(2026, 12, 1));

Console.WriteLine($"{odunc.Kitap.Baslik}, son gün: {odunc.SonGun:dd.MM.yyyy}");
Console.WriteLine($"15 Aralık'ta iade: {odunc.GecikmeCezasi(new DateOnly(2026, 12, 15))} TL");
Console.WriteLine($"18 Aralık'ta iade: {odunc.GecikmeCezasi(new DateOnly(2026, 12, 18))} TL");

class Kitap(string baslik)
{
    public string Baslik { get; } = baslik;
}

class Odunc(Kitap kitap, DateOnly verilisGunu)
{
    private const int SureGun = 14;
    private const decimal GunlukCeza = 5m;

    public Kitap Kitap { get; } = kitap;
    public DateOnly SonGun { get; } = verilisGunu.AddDays(SureGun);

    public decimal GecikmeCezasi(DateOnly iadeGunu)
    {
        int gecikme = iadeGunu.DayNumber - SonGun.DayNumber;
        return gecikme > 0 ? gecikme * GunlukCeza : 0m;
    }
}
```

```text
Simyacı, son gün: 15.12.2026
15 Aralık'ta iade: 0 TL
18 Aralık'ta iade: 15 TL
```

`DateOnly`, .NET 6 ile gelen ve yalnızca tarih tutan bir türdür. `DayNumber` özelliği 1 Ocak 0001'den bu yana geçen gün sayısını verir; iki tarihin `DayNumber` farkı da aradaki gün sayısıdır. `Kitap` ve `Odunc`, sınıf adının yanına yazılan birincil yapıcıyı (C# 12) kullanıyor; [Yapıcı metot](../02-core-concepts/constructor) konusunda anlatıldı. Sorumluluklar üyelere şöyle dönüştü:

| Sorumluluk | Türü | Üye |
| --- | --- | --- |
| Hangi kitaba ait olduğunu bilir | bilmek | `Kitap` özelliği |
| Son teslim gününü bilir | bilmek | `SonGun` özelliği |
| Gecikme cezasını hesaplar | yapmak | `GecikmeCezasi` metodu |

Ödünç süresi (14 gün) ve günlük ceza (5 TL) `private` sabitlerdir. Bunlar sorumluluğun nasıl yerine getirildiğinin parçasıdır; `Odunc`'u kullanan kodun bilmesi gerekmez. 1 Aralık'ta verilen kitabın son günü 15 Aralık'tır. O gün getirilirse ceza yoktur, üç gün geç getirilirse 15 TL'dir.

### Sorumluluk bir metot değildir

Sorumluluk, metottan bir üst düzeydeki kavramdır. Tek bir sorumluluk birden çok üyeyle yerine getirilebilir: "Kitap, rafta olup olmadığını takip eder" sorumluluğu ileride bir `RafdaMi` özelliği ile `RaftanAl` ve `RafaKoy` metotlarına dönüşecek. Tersine, bir metot da birden çok sorumluluğa hizmet edebilir.

Sorumluluklar, tasarım sırasında konuşulan dildir; metotlar onların koddaki karşılığıdır. Nesneyi kullanan kod, sorumluluğun **ne** olduğunu bilir, **nasıl** yerine getirildiğini bilmez. `Odunc`'u kullanan kod, cezanın hangi formülle hesaplandığını görmeden `GecikmeCezasi` metodunu çağırır.

::: tip Akılda tutun
Bir sınıfı yazmadan önce ona "ne bilmelisin, ne yapmalısın?" diye sorun. Alanlar ve metotlar bu iki sorunun cevabından çıkar, tersi değil.
:::

## İşbirlikçiler

Hiçbir sınıf her işi tek başına yapmaz. [Nesne](../02-core-concepts/object#nesneler-birlikte-calısır) konusunda termostat, odayı ısıtmak için bir `Isitici` nesnesine mesaj gönderiyordu. Bir nesnenin kendi sorumluluğunu yerine getirirken mesaj gönderdiği ya da mesaj aldığı nesnelere işbirlikçi (**collaborator**) denir.

İşbirliği koda üç biçimde yansır: İşbirlikçi bir alanda saklanır (termostatın ısıtıcısı gibi), bir metoda parametre olarak gelir ya da metodun içinde oluşturulur. Hangisi olursa olsun, bir sınıfın işbirlikçileri onun neye bağlı olduğunu gösterir. Bir sınıfın işbirlikçi listesi uzadıkça, onu anlamak ve değiştirmek için okunması gereken sınıf sayısı da artar.

İşbirliği tek yönlü olabilir. Termostat ısıtıcıya mesaj gönderir; ısıtıcı ise termostatın varlığından bile haberdar değildir. Beck ve Cunningham da bu ilişkinin her zaman karşılıklı olmadığını not eder.

## CRC kartları

Kent Beck ve Ward Cunningham, 1989'daki aynı OOPSLA konferansında "A Laboratory For Teaching Object-Oriented Thinking" adlı makaleyi sundu. Makale, nesne yönelimli düşünmeyi öğretmek için çok basit bir araç önerir: CRC kartı (**CRC card**). CRC, "Class, Responsibility, and Collaboration", yani sınıf, sorumluluk ve işbirliği sözcüklerinin baş harfleridir.

Makaleye göre bir nesnenin bütün bilgisi 4 x 6 inçlik (yaklaşık 10 x 15 cm) bir dizin kartına yazılır:

- **Sol üst köşe:** Altı çizili sınıf adı.
- **Kartın sol üçte ikisi:** Sorumluluklar. Makale bunların "her biri etken bir fiil içeren, bir avuç kısa fiil öbeğiyle" yazılmasını ister.
- **Kartın sağ üçte biri:** İşbirlikçiler.

Kartların asıl gücü, onlarla bir senaryo oynandığında ortaya çıkar. Ekip bir senaryoyu, örneğin "Ayşe, Simyacı'yı ödünç alıyor" adımlarını yüksek sesle yürütür. Her katılımcı, rolünü üstlendiği nesnenin kartını eline alır. Beck ve Cunningham, kartı eline alan öğrencilerin o nesneyle daha kolay özdeşleştiğini gözlemlemiştir.

Kütüphane senaryosu kartlarla şöyle oynanır:

1. Ödünç masası (`OduncMasasi`) isteği alır. Kuralları bilmediği için kararı vermez; üyeden kitabı ödünç almasını ister.
2. Üye (`Uye`) kendi ödünçlerini bilir. Sınırı aşmıyorsa kitaba "raftan alın" mesajını gönderir.
3. Kitap (`Kitap`) rafta olup olmadığını bilir. Raftaysa raftan alınır, değilse isteği reddeder.
4. Üye yeni bir ödünç kaydı (`Odunc`) oluşturur. Kayıt son teslim gününü kendisi hesaplar.
5. Masa fişi yazdırır ve üyeye haber verir.

<OopClassResponsibilityCrcCardsDiagram />

Makale, kartlarla ilgili iki pratik öneri de verir. Bir kart doldukça yazılar kısaltılır; bilgi daha fazla kısaltılamıyor ama nesne hala çok karmaşıksa, sorumluluklarının bir kısmını üstlenecek yeni bir nesne oluşturulur. İkinci öneri bunun tersini dengeler: Nesneler, hayali gelecek ihtiyaçlar için değil, yalnızca o anın gerçek ihtiyaçları için oluşturulmalıdır.

::: tip Akılda tutun
Bir senaryoyu kartlarla yüksek sesle oynamak, kod yazmadan önce sahipsiz kalan ya da yanlış yere verilmiş sorumlulukları ortaya çıkarır. Kartı dolup taşan sınıf, bölünmek isteyen sınıftır.
:::

## Bilgi uzmanı: işi bilgisi olan sınıfa verin

Kartları dağıtırken en sık sorulan soru şudur: "Bu sorumluluk hangi sınıfa ait?" Craig Larman, *Applying UML and Patterns* kitabında (3. baskı, 2004) bu soruya cevap veren dokuz ilkeyi GRASP (**General Responsibility Assignment Software Patterns**) adıyla toplar. Bunlardan biri, kitapta sorumluluk atamanın temel ilkesi olarak sunulan bilgi uzmanıdır (**Information Expert**):

- **Problem:** Sorumlulukları nesnelere atamanın temel ilkesi nedir?
- **Çözüm:** Sorumluluğu, onu yerine getirmek için gereken bilgiye sahip olan sınıfa verin.

Kütüphane örneğinde "gecikme cezasını kim hesaplamalı?" sorusunu soralım. Ceza için son teslim günü, iade günü ve günlük ceza tutarı gerekir. İade günü, iadeyi yapan koddan parametre olarak gelir. Son teslim günü ile ceza kuralını ise yalnızca `Odunc` bilir:

<OopClassResponsibilityExpertDiagram />

- `OduncMasasi` cezayı hesaplasaydı, önce `Odunc`'tan son günü sorması, sonra kararı kendisi vermesi gerekirdi.
- `Uye` ödünç kayıtlarını tutar ama tarihlerin içini bilmez; o da `Odunc`'a sormak zorunda kalırdı.
- `Odunc` gereken bilgiye zaten sahiptir. Sorumluluk onundur.

Aynı soruyu diğer kararlar için de sorabilirsiniz. "Üye yeni bir kitap alabilir mi?" sorusunun cevabı üyenin elindeki ödünçlere bağlıdır; bu bilgi `Uye`'dedir. "Kitap rafta mı?" sorusunun cevabı `Kitap`'tadır.

Bilgi uzmanı, [Davranış](../02-core-concepts/behavior#sorma-soyle) konusunda gördüğünüz "sorma, söyle" ilkesinin sorumluluk dağıtımındaki karşılığıdır. İkisi de aynı yöne iter: Bir nesnenin verisine bakıp onun yerine karar veren kod yazmak yerine, kararı verinin bulunduğu nesneye taşıyın.

::: warning Bilgi uzmanı, her işi veriye yapıştırmak değildir
`Odunc` nesnesinde bir fiş için gereken her bilgi vardır: kitabın adı, son gün, ceza. Bu, fişi `Odunc`'un yazdırması gerektiği anlamına gelmez. Fişin biçimi ön masanın, yazıcının ve tasarımın ihtiyaçlarına göre değişir; `Odunc`'un ceza kuralı ise kütüphane yönetiminin kararına göre değişir. Larman'ın listesinde bilgi uzmanının yanında düşük bağımlılık (**low coupling**) ve yüksek uyum (**high cohesion**) ilkeleri de bulunur. Bilgi uzmanının önerdiği yer, sınıfın uyumunu bozuyorsa doğru yer değildir. Bu dengeyi bir sonraki başlıktaki "değişim nedeni" sorusu kurar.
:::

## Tek sorumluluk ilkesine ilk bakış

Robert C. Martin, 1990'ların sonunda bu sayfadaki fikirlere yakın birkaç düşünceyi tek sorumluluk ilkesinde (**Single Responsibility Principle**) topladı. İlkenin bilinen ifadesi şudur: Her yazılım modülünün değişmek için bir, yalnızca bir nedeni olmalıdır. 2014'te yazdığı bir yazıda Martin, ilkenin kökünü David Parnas'ın 1972 tarihli modüllere ayırma makalesine, Edsger Dijkstra'nın "ilgilerin ayrılması" fikrine ve Larry Constantine'in bağımlılık ve uyum çalışmalarına dayandırır.

Aynı yazıda Martin, "neden" sözcüğüyle aslında **insanları** kastettiğini vurgular. Bir sınıfı değiştirme isteği, bir kişiden ya da bir ekipten gelir. Martin'in örneğinde bir `Employee` sınıfının üç metodu vardır: Maaşı hesaplayan metot finans biriminin, çalışma saatleri raporu operasyon biriminin, veritabanına kaydeden metot ise teknoloji biriminin isteğiyle değişir. Üç farklı birim, aynı sınıfı birbirinden habersiz değiştirmek zorunda kalır. Martin ilkeyi bu yüzden şöyle de ifade eder:

> Aynı nedenlerle değişen şeyleri bir araya toplayın. Farklı nedenlerle değişen şeyleri ayırın.

Bu ilke "her sınıfın tek bir metodu olsun" demez. On metodu olan bir sınıfın tek bir değişim nedeni olabilir; iki metodu olan bir sınıfın üç nedeni olabilir. Ölçü, metot sayısı değil, sınıfı değiştirmek isteyecek tarafların sayısıdır. [Sınıf](../02-core-concepts/class#iyi-bir-sınıfın-olcusu-tek-bir-kavram) konusundaki uyum kavramı, aynı fikrin sınıfın içinden bakan yüzüdür. Microsoft'un tür tasarımı kılavuzu da aynı yöndedir: Her tür, birbiriyle ilgili üyelerden oluşan iyi tanımlanmış bir küme olmalı, birbiriyle ilgisiz yeteneklerin rastgele bir toplamı olmamalıdır.

Tek sorumluluk ilkesi, SOLID adıyla bilinen beş ilkenin ilkidir. Bu konu SOLID bölümünde ayrıntılı ele alınacak; uyumun türleri de Coupling ve Cohesion bölümünde anlatılacak. Burada ilkeyi yalnızca bir soru olarak kullanacağız: "Bu sınıfı kim, hangi nedenle değiştirmek isteyebilir?"

## Yükü fazla bir sınıfı bölmek

Şimdi bütün araçları bir arada kullanalım. Aşağıdaki program bir kütüphanenin ödünç verme işlerini yürütür. Bütün iş tek bir sınıfta, `KutuphaneIslemleri`'nde toplanmış; `Uye`, `Kitap` ve `Odunc` ise yalnızca veri taşıyor:

```csharp
var islemler = new KutuphaneIslemleri();
var ayse = new Uye { Ad = "Ayşe", Eposta = "ayse@ornek.com" };
var mert = new Uye { Ad = "Mert", Eposta = "mert@ornek.com" };
var kitap = new Kitap { Baslik = "Simyacı", RafdaMi = true };

islemler.OduncVer(ayse, kitap, new DateOnly(2026, 12, 1));
try
{
    islemler.OduncVer(mert, kitap, new DateOnly(2026, 12, 2));
}
catch (InvalidOperationException hata)
{
    Console.WriteLine($"Reddedildi: {hata.Message}");
}
islemler.IadeAl(ayse, kitap, new DateOnly(2026, 12, 18));

class Uye
{
    public string Ad { get; set; } = "";
    public string Eposta { get; set; } = "";
    public List<Odunc> Oduncler { get; } = [];
}

class Kitap
{
    public string Baslik { get; set; } = "";
    public bool RafdaMi { get; set; }
}

class Odunc
{
    public required Kitap Kitap { get; set; }
    public DateOnly SonGun { get; set; }
}

class KutuphaneIslemleri
{
    public void OduncVer(Uye uye, Kitap kitap, DateOnly bugun)
    {
        if (uye.Oduncler.Count >= 3)
            throw new InvalidOperationException($"{uye.Ad} en fazla 3 kitap alabilir.");
        if (!kitap.RafdaMi)
            throw new InvalidOperationException($"{kitap.Baslik} rafta değil.");

        kitap.RafdaMi = false;
        var odunc = new Odunc { Kitap = kitap, SonGun = bugun.AddDays(14) };
        uye.Oduncler.Add(odunc);

        Console.WriteLine($"Fiş | {uye.Ad} | {kitap.Baslik} | son gün {odunc.SonGun:dd.MM.yyyy}");
        Console.WriteLine($"[e-posta] {uye.Eposta}: {kitap.Baslik} size verildi.");
    }

    public void IadeAl(Uye uye, Kitap kitap, DateOnly bugun)
    {
        var odunc = uye.Oduncler.Single(o => o.Kitap == kitap);
        uye.Oduncler.Remove(odunc);
        kitap.RafdaMi = true;

        int gecikme = bugun.DayNumber - odunc.SonGun.DayNumber;
        decimal ceza = gecikme > 0 ? gecikme * 5m : 0m;

        Console.WriteLine($"Fiş | {uye.Ad} | {kitap.Baslik} | iade, ceza {ceza} TL");
        Console.WriteLine($"[e-posta] {uye.Eposta}: {kitap.Baslik} iade alındı.");
    }
}
```

```text
Fiş | Ayşe | Simyacı | son gün 15.12.2026
[e-posta] ayse@ornek.com: Simyacı size verildi.
Reddedildi: Simyacı rafta değil.
Fiş | Ayşe | Simyacı | iade, ceza 15 TL
[e-posta] ayse@ornek.com: Simyacı iade alındı.
```

`Odunc` sınıfındaki `required` sözcüğü (C# 11), nesne oluşturulurken `Kitap` özelliğine değer verilmesini zorunlu kılar; [Nesne başlatma](../02-core-concepts/object-initialization) konusunda anlatıldı.

Program doğru çalışıyor. Ayşe kitabı aldı, Mert aynı kitabı alamadı, Ayşe üç gün geç getirdi ve 15 TL ceza ödedi. Sorun kodun bugünkü davranışında değil, sorumlulukların dağılımında. `KutuphaneIslemleri`'nin CRC kartını yazmaya çalışın: ödünç sınırını denetler, kitabın rafta olup olmadığını izler, son günü belirler, cezayı hesaplar, fişi biçimlendirir ve e-posta gönderir. Kart dolup taşar.

Ayrıca `Uye`, `Kitap` ve `Odunc` hiçbir kuralın sorumluluğunu taşımıyor; bütün özellikleri herkese açık ve yazılabilir. Programın herhangi bir yeri kuralı atlayabilir. `islemler.OduncVer(ayse, ...)` satırının hemen altına `kitap.RafdaMi = true;` satırını ekleyip programı yeniden çalıştırın:

```text
Fiş | Ayşe | Simyacı | son gün 15.12.2026
[e-posta] ayse@ornek.com: Simyacı size verildi.
Fiş | Mert | Simyacı | son gün 16.12.2026
[e-posta] mert@ornek.com: Simyacı size verildi.
Fiş | Ayşe | Simyacı | iade, ceza 15 TL
[e-posta] ayse@ornek.com: Simyacı iade alındı.
```

Kütüphanede tek bir Simyacı var, ama artık iki kişide görünüyor. Kural, "rafta mı?" bilgisinin sahibinde değil, onu okuyan bir başka sınıfta duruyordu. Bilgiyi değiştiren kod kuralı atlayınca hiçbir şey onu durduramadı. Bu, [Nesne](../02-core-concepts/object#veri-torbası-mı-nesne-mi) konusunda gördüğünüz veri torbası sorununun ta kendisidir.

### Değişim nedenlerini saymak

Sınıfı kimlerin değiştirmek isteyeceğini sayalım:

- **Kütüphane yönetimi** ödünç kurallarını değiştirebilir: en fazla kitap sayısı, ödünç süresi, günlük ceza.
- **Ön masa** fişin biçimini değiştirmek isteyebilir.
- **Bilgi işlem** bildirimleri e-posta yerine SMS ile göndermeye karar verebilir.

Üç ayrı taraf, üç ayrı nedenle aynı sınıfa dokunacak. Hepsinin değişikliği aynı iki metodun içine düşüyor:

<OopClassResponsibilityChangeReasonsDiagram />

### Sorumlulukları sahiplerine vermek

Bölmeyi bilgi uzmanı ilkesiyle yapalım: Her kuralı, gereken bilgiye sahip olan sınıfa taşıyalım. Fişi ve bildirimi ise ayrı değişim nedenleri oldukları için ayrı sınıflara verelim:

```csharp
var masa = new OduncMasasi(new FisYazici(), new EpostaKanali());
var ayse = new Uye("Ayşe", "ayse@ornek.com");
var mert = new Uye("Mert", "mert@ornek.com");
var kitap = new Kitap("Simyacı");

masa.OduncVer(ayse, kitap, new DateOnly(2026, 12, 1));
try
{
    masa.OduncVer(mert, kitap, new DateOnly(2026, 12, 2));
}
catch (InvalidOperationException hata)
{
    Console.WriteLine($"Reddedildi: {hata.Message}");
}
masa.IadeAl(ayse, kitap, new DateOnly(2026, 12, 18));

class Kitap(string baslik)
{
    public string Baslik { get; } = baslik;
    public bool RafdaMi { get; private set; } = true;

    public void RaftanAl()
    {
        if (!RafdaMi)
            throw new InvalidOperationException($"{Baslik} rafta değil.");
        RafdaMi = false;
    }

    public void RafaKoy() => RafdaMi = true;
}

class Odunc(Kitap kitap, DateOnly verilisGunu)
{
    private const int SureGun = 14;
    private const decimal GunlukCeza = 5m;

    public Kitap Kitap { get; } = kitap;
    public DateOnly SonGun { get; } = verilisGunu.AddDays(SureGun);

    public decimal GecikmeCezasi(DateOnly iadeGunu)
    {
        int gecikme = iadeGunu.DayNumber - SonGun.DayNumber;
        return gecikme > 0 ? gecikme * GunlukCeza : 0m;
    }
}

class Uye(string ad, string eposta)
{
    private const int EnFazlaOdunc = 3;
    private readonly List<Odunc> _oduncler = [];

    public string Ad { get; } = ad;
    public string Eposta { get; } = eposta;

    public Odunc OduncAl(Kitap kitap, DateOnly bugun)
    {
        if (_oduncler.Count >= EnFazlaOdunc)
            throw new InvalidOperationException($"{Ad} en fazla {EnFazlaOdunc} kitap alabilir.");
        kitap.RaftanAl();
        var odunc = new Odunc(kitap, bugun);
        _oduncler.Add(odunc);
        return odunc;
    }

    public Odunc IadeEt(Kitap kitap)
    {
        Odunc odunc = _oduncler.Single(o => o.Kitap == kitap);
        _oduncler.Remove(odunc);
        kitap.RafaKoy();
        return odunc;
    }
}

class FisYazici
{
    public string Verildi(Uye uye, Odunc odunc) =>
        $"Fiş | {uye.Ad} | {odunc.Kitap.Baslik} | son gün {odunc.SonGun:dd.MM.yyyy}";

    public string IadeAlindi(Uye uye, Odunc odunc, decimal ceza) =>
        $"Fiş | {uye.Ad} | {odunc.Kitap.Baslik} | iade, ceza {ceza} TL";
}

interface IBildirimKanali
{
    void Gonder(Uye alici, string mesaj);
}

class EpostaKanali : IBildirimKanali
{
    public void Gonder(Uye alici, string mesaj) =>
        Console.WriteLine($"[e-posta] {alici.Eposta}: {mesaj}");
}

class OduncMasasi(FisYazici fisYazici, IBildirimKanali bildirim)
{
    public void OduncVer(Uye uye, Kitap kitap, DateOnly bugun)
    {
        Odunc odunc = uye.OduncAl(kitap, bugun);
        Console.WriteLine(fisYazici.Verildi(uye, odunc));
        bildirim.Gonder(uye, $"{kitap.Baslik} size verildi.");
    }

    public void IadeAl(Uye uye, Kitap kitap, DateOnly bugun)
    {
        Odunc odunc = uye.IadeEt(kitap);
        decimal ceza = odunc.GecikmeCezasi(bugun);
        Console.WriteLine(fisYazici.IadeAlindi(uye, odunc, ceza));
        bildirim.Gonder(uye, $"{kitap.Baslik} iade alındı.");
    }
}
```

```text
Fiş | Ayşe | Simyacı | son gün 15.12.2026
[e-posta] ayse@ornek.com: Simyacı size verildi.
Reddedildi: Simyacı rafta değil.
Fiş | Ayşe | Simyacı | iade, ceza 15 TL
[e-posta] ayse@ornek.com: Simyacı iade alındı.
```

Çıktı satırı satırına aynı. Program daha fazla bir şey yapmıyor; değişen, her işin kimde durduğu:

| Sınıf | Tek cümlelik sorumluluğu | İşbirlikçileri |
| --- | --- | --- |
| `Kitap` | Rafta olup olmadığını bilir ve bu bilgiyi tutarlı tutar. | yok |
| `Odunc` | Bir ödüncün son gününü bilir ve gecikme cezasını hesaplar. | yok |
| `Uye` | Kendi ödünçlerini bilir ve ödünç sınırını uygular. | `Kitap`, `Odunc` |
| `FisYazici` | Fişin metnini biçimlendirir. | yok |
| `EpostaKanali` | Bir mesajı e-postayla iletir. | yok |
| `OduncMasasi` | Ödünç verme ve iade adımlarını sırayla yürütür. | `Uye`, `Odunc`, `FisYazici`, `IBildirimKanali` |

`OduncMasasi` hala iki metotla bütün akışı yönetiyor, ama tek bir kural bilmiyor. Ne sınırı ne süreyi ne cezayı biliyor; her kararı, bilgiye sahip olan nesneye bırakıyor. Cezayı da kendisi hesaplamıyor, `odunc.GecikmeCezasi(bugun)` ile bilgi uzmanından istiyor. Bildirim kanalını da somut bir sınıf olarak değil, `IBildirimKanali` arayüzü olarak alıyor. Bu teknik [Nesne bileşimi](../02-core-concepts/object-composition#parcayı-arayuzle-degistirilebilir-kılmak) konusunda anlatıldı; arayüzlerin ayrıntıları ise Soyutlama bölümünde ele alınacak.

Kitabın rafta olup olmadığı artık yalnızca `Kitap`'ın içinden değiştirilebiliyor. Az önceki `kitap.RafdaMi = true;` satırını bu programa ekleyince derleyici onu reddeder:

```text
error CS0272: The property or indexer 'Kitap.RafdaMi' cannot be used in this context because the set accessor is inaccessible
```

### Değişiklik geldiğinde

Bölmenin karşılığını, değişiklik istekleri geldiğinde alırsınız:

| Değişiklik isteği | Kimden? | Önce dokunulan yer | Sonra dokunulan yer |
| --- | --- | --- | --- |
| Günlük ceza 5 TL yerine 7 TL olsun | Kütüphane yönetimi | `KutuphaneIslemleri.IadeAl` | `Odunc` |
| Bir üye en fazla 5 kitap alabilsin | Kütüphane yönetimi | `KutuphaneIslemleri.OduncVer` | `Uye` |
| Fişin biçimi değişsin | Ön masa | İki metottaki fiş satırları | `FisYazici` |
| Bildirim SMS ile gitsin | Bilgi işlem | İki metottaki e-posta satırları | Yeni bir `SmsKanali` sınıfı |

Son satırı deneyelim. Programa aşağıdaki sınıfı ekleyin ve ilk satırdaki `new EpostaKanali()` ifadesini `new SmsKanali()` ile değiştirin:

```csharp
class SmsKanali : IBildirimKanali
{
    public void Gonder(Uye alici, string mesaj) =>
        Console.WriteLine($"[sms] {alici.Ad}: {mesaj}");
}
```

```text
Fiş | Ayşe | Simyacı | son gün 15.12.2026
[sms] Ayşe: Simyacı size verildi.
Reddedildi: Simyacı rafta değil.
Fiş | Ayşe | Simyacı | iade, ceza 15 TL
[sms] Ayşe: Simyacı iade alındı.
```

Bilgi işlemin isteği için ne `Uye`'ye ne `Odunc`'a ne de `OduncMasasi`'ye dokunuldu. Yeni bir sınıf eklendi ve programın nesneleri kurduğu tek satır değişti. Ödünç kurallarının kodunda tek satır değişmediği için, bu değişikliğin o kuralları bozmuş olma ihtimali de yoktur.

::: tip Akılda tutun
Bir sınıfı bölmeye karar verirken satır sayısına değil, değişiklik isteklerine bakın. Farklı kişilerden gelen istekler aynı metodun içine düşüyorsa, o metotta birden çok sorumluluk iç içe geçmiştir.
:::

## Rol kalıpları

Wirfs-Brock, Alan McKean ile birlikte yazdığı *Object Design: Roles, Responsibilities, and Collaborations* (2002) kitabında, nesnelerin sistemde üstlendiği tipik rolleri adlandırır. Bunlara rol kalıpları (**role stereotypes**) denir. Bir sınıfın hangi rolü oynadığını adlandırmak, sorumluluğunu tek cümleyle söylemeyi kolaylaştırır:

| Rol kalıbı | Ne yapar? | Örnekteki karşılığı |
| --- | --- | --- |
| Bilgi tutucu (Information Holder) | Bilgiyi bilir ve sağlar | `Kitap`, `Odunc` |
| Yapılandırıcı (Structurer) | Nesneler arasındaki ilişkileri ve bu ilişkilerin bilgisini tutar | `Uye` (ödünç kayıtlarını tutar) |
| Hizmet sağlayıcı (Service Provider) | İş yapar ve hesaplama hizmeti sunar | `FisYazici` |
| Koordinatör (Coordinator) | Olaylara, işleri başkalarına devrederek tepki verir | `OduncMasasi` |
| Denetleyici (Controller) | Kararlar verir ve başka nesnelerin işini yakından yönetir | Örnekte yok |
| Arayüzleyici (Interfacer) | Uygulamanın ayrı parçaları arasında bilgi ve istekleri dönüştürür | `EpostaKanali`, `SmsKanali` |

`KutuphaneIslemleri` bu tabloda bir yere oturmazdı: Hem bilgi tutuyor hem karar veriyor hem fiş yazıyor hem de dış dünyaya mesaj gönderiyordu. Bir sınıfın rolünü tek bir kalıpla söyleyemiyorsanız, büyük ihtimalle birden çok rolü taşıyordur. Bu, sorumluluk dağıtımını yeniden düşünmek için iyi bir işarettir; kesin bir kural değildir. `Uye` hem yapılandırıcı hem de kendi kuralının sahibidir ve bu gayet doğaldır.

## Sorumlulukları dağıtırken iki tuzak

::: warning Veri torbaları ve her şeyi yapan bir "yönetici"
`KutuphaneIslemleri` örneğindeki düzen, gerçek projelerde çok sık görülür: Varlık sınıfları yalnızca `{ get; set; }` özelliklerden oluşur, bütün kurallar `...Islemleri`, `...Yoneticisi`, `...Servisi` gibi adlarla bir sınıfta toplanır. Bu, [Prosedürel programlama](../01-introduction/procedural-programming) konusundaki "veri bir yerde, fonksiyonlar başka yerde" düzeninin sınıf kılığına girmiş halidir. Kurallar verinin yanında olmadığı için onları atlamak kolaydır. Bir sınıfın adında "Yönetici" ya da "İşlemleri" gibi belirsiz bir sözcük varsa, ona "neyi biliyorsun, neyi yapıyorsun?" diye sorun.
:::

::: warning Her sorumluluğa bir sınıf
Ters yöndeki hata da gerçektir. Her küçük işi ayrı bir sınıfa, her sınıfı ayrı bir arayüzün arkasına koymak, programı okuyanın on dosya arasında gidip gelmesine yol açar. [OOP'nin dezavantajları](../01-introduction/disadvantages) sayfasındaki "Fazla soyutlama ve tören kodu" başlığı bunun bir örneğini gösterir. Beck ve Cunningham'ın uyarısı burada da geçerlidir: Nesneleri hayali gelecek ihtiyaçlar için değil, o anın gerçek ihtiyaçları için oluşturun. Örnekteki `FisYazici` ve `IBildirimKanali`, değişim nedeni gerçekten ayrı olduğu için ayrıldı. Fiş biçimi hiç değişmeyecek olsaydı, iki satırlık metni ayrı bir sınıfa taşımanın getirisi olmazdı.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| sorumluluk | responsibility | Bir nesnenin bir görevi yerine getirme ya da bir bilgiyi bilme yükümlülüğü. |
| sorumluluk güdümlü tasarım | responsibility-driven design | Sınıfları tutacakları veriden değil, üstlenecekleri sorumluluklardan başlayarak tasarlamak (Wirfs-Brock ve Wilkerson, 1989). |
| veri güdümlü tasarım | data-driven design | Sınıfları tutacakları veriden başlayarak tasarlamak; davranış verinin etrafına sonradan eklenir. |
| işbirlikçi | collaborator | Bir nesnenin sorumluluğunu yerine getirirken mesaj gönderdiği ya da mesaj aldığı nesne. |
| CRC kartı | CRC card | Sınıf adını, sorumlulukları ve işbirlikçileri yazan dizin kartı (Beck ve Cunningham, 1989). |
| GRASP | General Responsibility Assignment Software Patterns | Larman'ın sorumluluk atamaya yardım eden dokuz ilkesi. |
| bilgi uzmanı | Information Expert | Sorumluluğu, onu yerine getirmek için gereken bilgiye sahip sınıfa verme ilkesi. |
| düşük bağımlılık | low coupling | Bir öğenin başka öğelere olabildiğince az bağlı olması. |
| yüksek uyum | high cohesion | Bir öğenin sorumluluklarının birbiriyle yakından ilgili olması. |
| tek sorumluluk ilkesi | Single Responsibility Principle | Bir modülün değişmek için tek bir nedeni olması ilkesi (Robert C. Martin). |
| rol kalıbı | role stereotype | Bir nesnenin sistemde üstlendiği tipik rol: bilgi tutucu, koordinatör, hizmet sağlayıcı gibi. |
| koordinatör | coordinator | Olaylara, işleri başka nesnelere devrederek tepki veren nesne. |

## Özet

::: tip Özet
- Sorumluluk, bir nesnenin bilmesi ya da yapması gereken şeydir. Sorumluluk güdümlü tasarım, sınıfları veriden değil, bu yükümlülüklerden başlayarak kurar.
- Sorumluluk metottan bir üst düzeydedir: Bir sorumluluk birden çok üyeyle yerine getirilebilir. Kullanan kod sorumluluğun ne olduğunu bilir, nasıl yapıldığını bilmez.
- İşbirlikçiler, bir nesnenin sorumluluğunu yerine getirirken mesaj gönderdiği nesnelerdir. İşbirlikçi listesi, bir sınıfın neye bağlı olduğunu gösterir.
- CRC kartları (Beck ve Cunningham, 1989) bir sınıfı ad, sorumluluklar ve işbirlikçiler olarak bir karta yazar. Kartlarla senaryo oynamak, yanlış yere verilmiş sorumlulukları kod yazmadan ortaya çıkarır.
- Bilgi uzmanı ilkesi (Larman, GRASP): Sorumluluğu, gereken bilgiye sahip sınıfa verin. Bu, "sorma, söyle" ilkesinin sorumluluk dağıtımındaki karşılığıdır.
- Tek sorumluluk ilkesi (Robert C. Martin): Bir sınıfın değişmek için tek bir nedeni olmalıdır; neden, değişikliği isteyen kişi ya da ekiptir. Ayrıntıları SOLID bölümündedir.
- Yükü fazla bir sınıfı bölerken her kuralı bilgisinin sahibine, her değişim nedenini kendi sınıfına verin. Ne her şeyi yapan bir yönetici sınıf ne de her satıra bir sınıf doğru ölçüdür.
:::

## Kaynaklar

- [Kent Beck, Ward Cunningham: A Laboratory For Teaching Object-Oriented Thinking (OOPSLA '89)](http://c2.com/doc/oopsla89/paper.html)
- [Wikipedia: Responsibility-driven design](https://en.wikipedia.org/wiki/Responsibility-driven_design)
- [Wikipedia: GRASP (object-oriented design)](https://en.wikipedia.org/wiki/GRASP_(object-oriented_design))
- [Robert C. Martin: The Single Responsibility Principle (2014)](https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html)
- [Microsoft Learn: Class design guidelines for .NET (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/type)
