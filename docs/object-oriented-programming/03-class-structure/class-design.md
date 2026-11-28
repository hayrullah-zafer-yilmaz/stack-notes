---
title: Sınıf tasarımı (Class Design)
description: İyi bir sınıfı tasarlamanın yedi adımı (ad, sorumluluk, en küçük dış yüzey, değişmezler ve geçerli oluşturma, uygun yerde değişmezlik, kalıtıma açıklık, class, struct, record ya da statik sınıf seçimi), kısa bir gereksinimden bitmiş bir sınıfa adım adım bir C# örneği ve bölümün kontrol listesi.
---

# Sınıf tasarımı (Class Design)

Bu bölümde bir sınıfın parçalarını tek tek gördünüz: bildirimi, üyeleri, örnek ve statik ayrımı, soyut, mühürlü, genel, değişmez sınıflar ve sınıfın sorumluluğu. Bu son sayfa o parçaları bir sıraya koyar. Bir gereksinim metninden yola çıkıp bitmiş bir sınıfa ulaşırken hangi soruları hangi sırayla soracağınızı gösterir.

Sayfa yeni bir kavram tanıtmaz. Her adımda kısa bir kural ve o kuralı ayrıntılı anlatan sayfaya bir bağlantı bulacaksınız. Sonda, bölümün bütün sayfalarına geri götüren bir kontrol listesi var.

::: info Bu konuda
- Sınıf tasarımı bir soru dizisidir: yedi adım
- Örnek gereksinim ve ilk taslağın sorunları
- Ad ve tek cümlelik sorumluluk
- En küçük dış yüzey
- Değişmezler ve geçerli oluşturma
- Uygun yerde değişmezlik
- Kalıtım için tasarlanmadıysa mühürlemek
- class, struct, record ya da statik sınıf (Framework Design Guidelines)
- Bitmiş sınıf ve derleyicinin koruduğu sınırlar
- Bölümün kontrol listesi
:::

## Tasarım bir soru dizisidir

Bir sınıfı tasarlamanın tek bir doğru algoritması yoktur. Ama iyi tasarlanmış sınıfların arkasında hep aynı sorular durur ve bu soruların bir sırası vardır. Adı olmayan bir şeyin sorumluluğunu yazamazsınız; sorumluluğu belli olmayan bir sınıfın dışarıya neyi açacağına da karar veremezsiniz.

<OopClassDesignStepsDiagram />

Bu sayfa yedi adımı tek bir örnek üzerinde uygular. Her adımda önce genel kuralı, sonra örneğe uygulanışını göreceksiniz.

## Örnek gereksinim ve ilk taslak

Bir e-ticaret sitesi için şu gereksinim verilmiş olsun:

> Site indirim kuponları dağıtır. Her kuponun bir kodu, bir indirim yüzdesi ve bir son kullanma günü vardır. İndirim yüzde 1 ile 50 arasında olabilir. Bir kupon en fazla belirli sayıda kullanılabilir. Süresi geçmiş ya da kullanım hakkı bitmiş kupon reddedilir. Kupon bir sepet tutarına uygulandığında indirimli tutarı verir.

Aceleyle yazılmış ilk taslak, gereksinimdeki her bilgiyi bir `{ get; set; }` özelliğine çevirir ve kuralları kuponu kullanan koda bırakır:

```csharp
var kupon = new Kupon { Kod = "YAZ20", Yuzde = 20, SonGun = new DateOnly(2026, 12, 31), Hak = 1 };

decimal tutar = 200m;
if (kupon.Kullanilan < kupon.Hak)
{
    tutar -= tutar * kupon.Yuzde / 100;
    kupon.Kullanilan++;
}
Console.WriteLine($"Birinci sepet: {tutar} TL");

kupon.Yuzde = 90;
kupon.Kullanilan = 0;
decimal ikinci = 200m - 200m * kupon.Yuzde / 100;
Console.WriteLine($"İkinci sepet: {ikinci} TL");

class Kupon
{
    public string Kod { get; set; } = "";
    public int Yuzde { get; set; }
    public DateOnly SonGun { get; set; }
    public int Hak { get; set; }
    public int Kullanilan { get; set; }
}
```

```text
Birinci sepet: 160 TL
İkinci sepet: 20 TL
```

`DateOnly`, .NET 6 ile gelen ve yalnızca tarih tutan bir türdür. İlk sepet doğru hesaplandı, çünkü onu yazan programcı kuralı hatırladı. İkinci sepette üç kural birden çiğnendi ve hiçbir şey bunu durdurmadı: İndirim yüzde 90'a çıktı (en fazla 50 olmalıydı), tek kullanımlık kuponun sayacı sıfırlandı ve son kullanma günü hiç denetlenmedi. 200 TL'lik sepet 20 TL'ye satıldı. Bu, [Nesne](../02-core-concepts/object#veri-torbası-mı-nesne-mi) konusunda gördüğünüz veri torbasıdır. Şimdi aynı gereksinimi yedi adımda yeniden tasarlayalım.

## 1. Adı koyun

Sınıfın adı, gereksinimin dilinden gelen tekil bir isimdir: Gereksinim "kupon" diyorsa sınıfın adı `Kupon`'dur. [Sınıf](../02-core-concepts/class) konusunda bu kuralı ve nedenlerini gördünüz.

Ad bulmak zorlaşıyorsa durup düşünün. Aklınıza yalnızca `KuponYoneticisi`, `KuponIslemleri`, `KuponHelper` ya da `Utils` gibi adlar geliyorsa, sorun büyük ihtimalle ad değil, sorumluluğun kendisidir. "Yönetici" ya da "işlemler" sözcüğü, sınıfın neyi bildiğini ve neyi yaptığını söylemez. Microsoft'un .NET tasarım kılavuzu (Framework Design Guidelines) da her türün birbiriyle ilgili üyelerden oluşan iyi tanımlanmış bir küme olmasını, birbiriyle ilgisiz yeteneklerin rastgele bir toplamı olmamasını ister.

## 2. Sorumluluğu tek cümleyle yazın

[Sınıfın sorumluluğu](./class-responsibility) sayfasında bir sınıfın sorumluluğunun bildikleri ve yaptıklarından oluştuğunu gördünüz. `Kupon` için tek cümle şudur:

> `Kupon`, bir indirimin koşullarını bilir ve bir sepet tutarına uygulanıp uygulanamayacağına karar verir.

- **Bilir:** kodunu, indirim yüzdesini, son gününü, kullanım hakkını ve kalan hakkını.
- **Yapar:** bir tutara indirimi uygular ve bu kullanımı sayar.

Cümle, sınıfın **ne yapmadığını** da söyler. Sepetin toplamını hesaplamak `Kupon`'un işi değildir; o, sepetin işidir. Kuponu veritabanına kaydetmek ya da müşteriye e-postayla göndermek de değildir. Bunlar başka nedenlerle değişir ve başka sınıflara aittir.

Bilgi uzmanı ilkesi de aynı yere götürür. "Bu kupon şu an kullanılabilir mi?" sorusunun cevabı kuponun son gününe ve kalan hakkına bağlıdır; bu bilgiye sahip olan `Kupon`'dur. İlk taslakta bu karar, kuponu kullanan kodun `if` satırındaydı.

## 3. Dış yüzeyi en küçük tutun

Bir sınıfın `public` üyelerinin toplamına onun dış yüzeyi (**public surface**) denir. Dış yüzeydeki her üye, sınıfı kullanan herkese verilmiş bir sözdür. [OOP'nin avantajları](../01-introduction/advantages) sayfasında gördüğünüz gibi, sınıfın içindeki değişiklikler yerel kalır, ama dış yüzeydeki bir değişiklik onu kullanan her satıra yayılır.

Bu yüzden tasarıma her şeyi `private` varsayarak başlayın ve yalnızca bir çağıranın gerçekten ihtiyaç duyduğu üyeyi açın. `Kupon` için:

- Kod, yüzde, son gün ve kullanım hakkı okunabilir olmalı (ekranda gösterilir), ama değiştirilemez olmalı. Hepsi yalnızca `get` içeren özelliklerdir.
- Kaç kez kullanıldığı bir sayaçtır ve sayacın kendisi dışarıya açılmaz. Dışarıya, ondan hesaplanan `KalanHak` açılır.
- Kuponu kullanmanın tek yolu `Uygula` metodudur. Sayacı artırmak için ayrı bir `public` metot yoktur; aksi halde biri sayacı indirim uygulamadan artırabilir ya da hiç artırmadan indirim uygulayabilirdi.

Hangi verinin özellik, hangisinin alan olacağı [Sınıf özellikleri](./class-properties) ve [Sınıf alanları](./class-fields) sayfalarında, bir koleksiyonu dışarıya yalnızca okunur açmak [Değiştirilebilir sınıf](./mutable-class) sayfasında anlatıldı. Erişim belirleyicilerinin bütün çeşitleri Erişim Belirleyicileri bölümünde, bilgi gizlemenin ayrıntıları Kapsülleme bölümünde ele alınacak.

::: tip Akılda tutun
Bir üyeyi `public` yapmak kolay, geri almak zordur. Şüphedeyseniz gizli tutun; ihtiyaç doğduğunda açmak hiçbir kodu bozmaz.
:::

## 4. Değişmezleri yazın, geçerli oluşturmayı garanti edin

Bir sınıfın her zaman doğru kalması gereken kurallarına sınıf değişmezi denir; bu kavram [Sınıf](../02-core-concepts/class#sınıf-degismezi-sınıfın-her-zaman-korudugu-kural) konusunda anlatıldı. Önce değişmezleri açıkça yazın. `Kupon` için dört tane var:

1. Kod boş olamaz.
2. İndirim yüzdesi 1 ile 50 arasındadır.
3. Kullanım hakkı en az 1'dir.
4. Kullanım sayısı hiçbir zaman kullanım hakkını aşmaz.

İlk üçünü yapıcı korur: Geçersiz bir değerle `new Kupon(...)` çağrısı bir istisna fırlatır ve geçersiz bir kupon hiç doğmaz. Microsoft'un yapıcı tasarımı kılavuzu bu yaklaşımı destekler: Gerektiğinde örnek yapıcılarından istisna fırlatın. Aynı kılavuz, yapıcıda en az işi yapmayı da ister: Yapıcı, parametreleri yakalamaktan başka pek bir şey yapmamalıdır. Bu ikisi çelişmez; parametreleri denetleyip alanlara yazmak hala az iştir. Dördüncü değişmezi ise durumu değiştiren tek metot olan `Uygula` korur: Sayacı artırmadan önce kalan hakkı denetler.

İki küçük karar daha var:

- **Zamanı parametre olarak alın.** `Uygula` metodu bugünün tarihini `DateTime.Now` gibi bir yerden kendisi okumaz, `bugun` parametresiyle alır. Böylece "31 Aralık'tan sonra kupon reddedilir mi?" sorusu, takvimin o güne gelmesini beklemeden denenebilir. Bu fikir [OOP'nin avantajları](../01-introduction/advantages) sayfasındaki test edilebilirlik başlığında, .NET 8 ile gelen `TimeProvider` ise [Statik metotlar](./static-methods) sayfasında anlatıldı.
- **Oluşturmanın anlamı farklıysa fabrika metodu düşünün.** Kılavuz, istenen işlem yeni bir örnek oluşturmaya doğrudan karşılık gelmiyorsa yapıcı yerine statik bir fabrika metodu kullanmayı önerir. `Kupon.TekKullanimlik("HOSGELDIN", 10, sonGun)` gibi bir ad, `new Kupon("HOSGELDIN", 10, sonGun, 1)` çağrısındaki sondaki `1`'in anlamını açıkça söyler.

Bir değerin yapıcıdan mı, `required` bir özellikten mi, nesne başlatıcıdan mı geleceği [Nesne başlatma](../02-core-concepts/object-initialization#hangi-arac-ne-zaman) konusundaki tabloyla seçilir.

## 5. Uygun yerde değişmez yapın

Her özellik için "bu değer, nesne oluşturulduktan sonra değişmeli mi?" diye sorun. Cevap hayırsa kilitleyin. [Durum](../02-core-concepts/state) konusunda gördüğünüz gibi, değişmeyen bir şey bir kez geçerli oluşturulduysa sonsuza kadar geçerlidir ve paylaşıldığında kimseyi şaşırtmaz.

`Kupon`'un dört özelliği hiç değişmez: Kod, yüzde, son gün ve kullanım hakkı yalnızca yapıcıda verilir. Değişen tek şey kullanım sayısıdır ve onun değişmesi kuponun var oluş nedenidir. Bu yüzden `Kupon` tamamen değişmez bir sınıf değil, durumunun büyük kısmı kilitli, küçük bir kısmı denetimli olarak değişen bir sınıftır. Pazarlama ekibi bir kampanyanın yüzdesini değiştirmek isterse var olan kupon düzenlenmez, yeni bir kupon oluşturulur.

Ne zaman tamamen değişmez bir sınıf seçeceğiniz [Değişmez sınıf](./immutable-class), değişikliği nasıl denetim altında tutacağınız [Değiştirilebilir sınıf](./mutable-class) sayfasında anlatıldı.

## 6. Kalıtım için tasarlamadıysanız mühürleyin

Bir sınıfı türetilmeye açık bırakmak bir taahhüttür. Türetilen sınıfın hangi sanal (**virtual**) üyeleri ezebileceğini (**override**), hangi korumalı (`protected`) üyelere erişebileceğini ve ezen kodun neye uyması gerektiğini tasarlamanız ve belgelemeniz gerekir. Bu iş [Taban sınıf](./base-class) sayfasında anlatıldı. O işi yapmadıysanız sınıfı `sealed` ile mühürleyin.

Bu konuda kaynaklar iki farklı bağlamdan konuşur:

- **Uygulama kodu.** .NET çalışma zamanı ekibinin kodlama kuralları, türetilmesi gerekmeyen bütün `internal` ve `private` türlerin `static` ya da `sealed` yapılmasını ister. .NET 7 ile gelen CA1852 çözümleyici kuralı da derlemenin dışından görünmeyen ve içinde alt türü olmayan türleri mühürlemeyi önerir. Belgesi, mühürlemenin performansı artırabileceğini söyler; kural Performans kategorisindedir ve .NET 10 ile .NET 11'de varsayılan olarak kapalıdır. Java dünyasında Joshua Bloch'un *Effective Java* kitabındaki (ilk baskı 2001) "kalıtım için tasarlayın ve belgeleyin, yoksa yasaklayın" kuralı aynı fikri söyler. Martin Fowler 2006'da bu kuralı ele aldığı yazısında daha esnek bir tutum önerir: "yasaklayın" yerine "caydırın" demeyi tercih eder.
- **Herkese açık kütüphaneler.** Microsoft'un tasarım kılavuzunun 2008 tarihli ikinci baskısından alınan mühürleme bölümü ise "iyi bir nedeniniz olmadan sınıfları mühürlemeyin" der. Gerekçesi, kütüphaneyi kullanan geliştiricilerin bir sınıftan beklenmedik ama meşru nedenlerle türetmek isteyebilmesidir.

İki görüş, sınıfı kimin kullandığında ayrışır. Bir uygulamanın içindeki sınıfın bütün kullanıcıları sizin elinizdedir: `sealed` sözcüğünü ileride kaldırmak hiçbir kodu bozmaz, çünkü kaldırmak yalnızca yeni bir izin verir. Tersi ise kırıcıdır: Mühürlü olmayan bir sınıfı sonradan mühürlemek, ondan türemiş her sınıfı derlenmez hale getirir. Bu yüzden `Kupon` mühürlü başlar. Bir gün gerçekten türetmek gerekirse, o gün taban sınıf olarak tasarlanır.

Yeni bir davranış için ilk araç zaten kalıtım değildir. "Hangi sınıftan türemeliyim?" yerine "bu davranışı hangi parçaya verebilirim?" diye sorun; bu ilke [Nesne bileşimi](../02-core-concepts/object-composition#kalıtım-yerine-bilesim) konusunda anlatıldı. Mühürlemenin ayrıntıları [Mühürlü sınıf ve final sınıf](./sealed-class) sayfasında anlatıldı; kalıtımın kendisi Kalıtım bölümünde ele alınacak.

## 7. Türü seçin: class, struct, record ya da statik sınıf

C#'ta bir türü dört biçimde tanımlayabilirsiniz ve seçim, türün nasıl kopyalandığını ve nasıl karşılaştırıldığını belirler. Farkları [Sınıf tabanlı programlama](../01-introduction/class-based-programming#c-ta-class-struct-ve-record) sayfasında gördünüz. Karar için Microsoft'un tasarım kılavuzunun "Choosing Between Class and Struct" bölümü şu kuralları verir:

- Bir framework'teki türlerin büyük çoğunluğu sınıf olmalıdır.
- Örnekleri küçük ve çoğunlukla kısa ömürlüyse ya da başka nesnelerin içine gömülüyorsa, sınıf yerine yapı (`struct`) tanımlamayı düşünün.
- Tür aşağıdaki dört özelliğin **hepsine** sahip değilse yapı tanımlamaktan kaçının: İlkel türler (`int`, `double`) gibi mantıksal olarak tek bir değeri temsil eder; örnek boyutu 16 bayttan küçüktür; değişmezdir; sık sık kutulanması (**boxing**), yani bir referans türüne dönüştürülüp yığına kopyalanması gerekmez.

Kayıt (`record`, C# 9) için Microsoft'un C# belgesi şunu söyler: Türün asıl amacı veri tutmaksa ve eşitliği üyelerinin değerleriyle belirlenmeliyse kayıt sınıfını seçin; eşitlik olarak nesne kimliğine ihtiyacınız varsa sıradan sınıfı tercih edin. Belge ayrıca, varlıkları izlemek için referans eşitliğine dayanan Entity Framework Core'un varlık türlerinde kayıt kullanılmamasını ister.

Statik sınıf için kılavuzun kuralları kısadır: Statik sınıfları idareli kullanın ve onları ilgisiz işlerin toplandığı bir torbaya çevirmeyin. C# 2.0'dan beri `static` bildirilen bir sınıf aynı zamanda hem `sealed` hem `abstract`'tır; ondan nesne üretilemez, türetilemez. Durumsuz yardımcı fonksiyonlar için doğru araçtır, bir kavramı temsil eden ve durumu olan bir şey için değil. Ayrıntıları [Statik metotlar](./static-methods) sayfasında.

<OopClassDesignTypeChoiceDiagram />

`Kupon` için cevap açıktır: Kimliği önemlidir ve durumu değişir. Aynı kod, aynı yüzde ve aynı son günle oluşturulmuş iki kupon yine de iki ayrı kupondur; her birinin kendi kullanım sayacı vardır. Bu, [Kimlik](../02-core-concepts/identity#varlıklar-ve-deger-nesneleri) konusundaki varlık tanımıdır. Bu yüzden `Kupon` bir sınıftır.

Peki `record` seçilseydi ne olurdu? Kısa bir deneyle görelim:

```csharp
var kupon = new TekKullanimlikKupon("HOSGELDIN");
var kopya = kupon with { };

Console.WriteLine($"Kupon kullanıldı mı? {kupon.Kullan()}");
Console.WriteLine($"Kopya kullanıldı mı? {kopya.Kullan()}");
Console.WriteLine($"İkisi eşit mi? {kupon == kopya}");

record TekKullanimlikKupon(string Kod)
{
    private bool _kullanildi;

    public bool Kullan()
    {
        if (_kullanildi)
            return false;
        _kullanildi = true;
        return true;
    }
}
```

```text
Kupon kullanıldı mı? True
Kopya kullanıldı mı? True
İkisi eşit mi? True
```

İki sorun birden çıktı. `with { }` ifadesi (C# 9) kuponun bir kopyasını üretti ve kopya, `private` sayaç dahil bütün alanları taşıdı. Tek kullanımlık kupon iki kez kullanıldı. Üstelik iki ayrı kupon "eşit" sayıldı, çünkü kaydın eşitliği alanların değerlerine bakar. Kopyalanması ve değeriyle karşılaştırılması anlamlı olan bir şey için doğru olan bu davranışlar, kimliği olan bir varlıkta açık birer hataya dönüşür.

::: warning Varlığı kayıt olarak yazmak
`record`, az kodla eşitlik, `ToString` ve `with` desteği verdiği için her türe uygulanmak istenir. Ama bu davranışlar yalnızca değeriyle anlamlı türler içindir: para tutarı, tarih aralığı, adres. Kimliği olan ve zamanla değişen bir şeyi (kupon, sipariş, hesap) kayıt olarak yazarsanız, `with` onun ikizini üretir ve `==` iki farklı nesneyi aynı sayar. Varlıklar için sıradan bir sınıf yazın.
:::

## Bitmiş sınıf

Yedi adımın sonunda `Kupon` şu hale geldi:

```csharp
var kupon = new Kupon("YAZ20", 20, new DateOnly(2026, 12, 31), kullanimHakki: 2);

Console.WriteLine($"Birinci sepet: {kupon.Uygula(200m, new DateOnly(2026, 12, 4))} TL");
Console.WriteLine($"İkinci sepet: {kupon.Uygula(500m, new DateOnly(2026, 12, 5))} TL");
Console.WriteLine($"Kalan hak: {kupon.KalanHak}");
Dene(() => kupon.Uygula(100m, new DateOnly(2026, 12, 6)));

var eski = new Kupon("KASIM10", 10, new DateOnly(2026, 11, 30), kullanimHakki: 5);
Console.WriteLine($"Kullanılabilir mi? {eski.KullanilabilirMi(new DateOnly(2026, 12, 4))}");
Dene(() => eski.Uygula(100m, new DateOnly(2026, 12, 4)));

Dene(() => new Kupon("KIS90", 90, new DateOnly(2027, 1, 31), kullanimHakki: 1));

static void Dene(Action islem)
{
    try
    {
        islem();
    }
    catch (InvalidOperationException hata)
    {
        Console.WriteLine($"Reddedildi: {hata.Message}");
    }
    catch (ArgumentException hata)
    {
        Console.WriteLine($"Reddedildi: {hata.Message}");
    }
}

public sealed class Kupon
{
    private int _kullanilan;

    public string Kod { get; }
    public int IndirimYuzdesi { get; }
    public DateOnly SonGun { get; }
    public int KullanimHakki { get; }
    public int KalanHak => KullanimHakki - _kullanilan;

    public Kupon(string kod, int indirimYuzdesi, DateOnly sonGun, int kullanimHakki)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(kod);
        ArgumentOutOfRangeException.ThrowIfLessThan(indirimYuzdesi, 1);
        ArgumentOutOfRangeException.ThrowIfGreaterThan(indirimYuzdesi, 50);
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(kullanimHakki);

        Kod = kod;
        IndirimYuzdesi = indirimYuzdesi;
        SonGun = sonGun;
        KullanimHakki = kullanimHakki;
    }

    public bool KullanilabilirMi(DateOnly bugun) => bugun <= SonGun && KalanHak > 0;

    public decimal Uygula(decimal tutar, DateOnly bugun)
    {
        ArgumentOutOfRangeException.ThrowIfNegative(tutar);
        if (bugun > SonGun)
            throw new InvalidOperationException($"{Kod} kuponunun süresi {SonGun:dd.MM.yyyy} tarihinde doldu.");
        if (KalanHak == 0)
            throw new InvalidOperationException($"{Kod} kuponunun kullanım hakkı bitti.");

        _kullanilan++;
        return tutar - tutar * IndirimYuzdesi / 100;
    }
}
```

```text
Birinci sepet: 160 TL
İkinci sepet: 400 TL
Kalan hak: 0
Reddedildi: YAZ20 kuponunun kullanım hakkı bitti.
Kullanılabilir mi? False
Reddedildi: KASIM10 kuponunun süresi 30.11.2026 tarihinde doldu.
Reddedildi: indirimYuzdesi ('90') must be less than or equal to '50'. (Parameter 'indirimYuzdesi')
Actual value was 90.
```

Programın üst kısmı kuponu dört farklı durumda dener. `Dene`, kendisine verilen işi çalıştıran ve iş reddedilirse mesajı yazan küçük bir yardımcı fonksiyondur; `() => ...` yazımı bir lambda ifadesidir ([Fonksiyonel programlama](../01-introduction/functional-programming)).

- İki kullanımlık kupon iki sepette kullanıldı: 200 TL'lik sepet 160 TL'ye, 500 TL'lik sepet 400 TL'ye indi. Üçüncü deneme, kalan hak sıfır olduğu için reddedildi.
- `KASIM10` kuponunun son günü 30 Kasım'dı. `KullanilabilirMi` bunu `false` ile bildirdi; `Uygula` ise bir istisnayla reddetti.
- Yüzde 90'lık bir kupon hiç oluşturulamadı. Mesaj, .NET 8 ile gelen `ArgumentOutOfRangeException.ThrowIfGreaterThan` yardımcısından geliyor ve iki satırdır.

Yedi adımın koddaki karşılıkları:

| Adım | `Kupon`'daki karşılığı |
| --- | --- |
| 1. Ad | Gereksinimin dilinden, tekil bir isim: `Kupon` |
| 2. Sorumluluk | Koşulları bilir (`Kod`, `IndirimYuzdesi`, `SonGun`, `KalanHak`), uygulanıp uygulanamayacağına karar verir (`KullanilabilirMi`, `Uygula`) |
| 3. Dış yüzey | Yapıcı, beş okunur özellik ve iki metot; sayaç `private` |
| 4. Değişmezler | Yapıcıdaki dört `ThrowIf...` satırı ve `Uygula`'daki iki denetim |
| 5. Değişmezlik | Dört özellik yalnızca `get`; değişen tek şey `_kullanilan` |
| 6. Kalıtım | `sealed` |
| 7. Tür | Kimliği olan bir varlık: `class` |

`Uygula` hem kuponun durumunu değiştiriyor hem bir değer döndürüyor. [Davranış](../02-core-concepts/behavior#komut-ve-sorgu) konusundaki komut-sorgu ayrımında gördüğünüz `NumaraVer` gibi, burada da önemli olan adın dürüst olmasıdır: "Uygula" bir şey yaptığını açıkça söyler. Yalnızca bilgi almak isteyen kod, hiçbir şeyi değiştirmeyen `KullanilabilirMi` sorgusunu kullanır.

### Bilerek bozalım

Tasarımın sınırlarını derleyici korur. Programın ilk satırının (`var kupon = ...`) hemen altına şu iki satırı ekleyin:

```csharp
kupon.IndirimYuzdesi = 90;
kupon._kullanilan = 0;
```

```text
error CS0200: Property or indexer 'Kupon.IndirimYuzdesi' cannot be assigned to -- it is read only
error CS0122: 'Kupon._kullanilan' is inaccessible due to its protection level
```

İlk taslakta 200 TL'lik sepeti 20 TL'ye düşüren iki satır artık derlenmiyor. Bu iki satırı silip programın sonuna, kupondan türeyen bir sınıf ekleyerek kuralları değiştirmeye çalışmak da reddedilir:

```csharp
class OzelKupon : Kupon { }
```

```text
error CS0509: 'OzelKupon': cannot derive from sealed type 'Kupon'
```

<OopClassDesignSurfaceDiagram />

::: tip Akılda tutun
İyi tasarlanmış bir sınıfta yanlış kullanım derlenmez ya da ilk anda bir istisnayla durur. Kuralı hatırlamak, sınıfı kullanan her programcının değil, sınıfın kendisinin işidir.
:::

## Bölümün kontrol listesi

Yeni bir sınıf yazarken ya da var olan birini gözden geçirirken aşağıdaki soruları sırayla sorun. Her satır, konuyu ayrıntılı anlatan sayfaya götürür.

| Soru | Ne yapın? | Sayfa |
| --- | --- | --- |
| Sınıfı nerede ve nasıl bildiriyorsunuz? | Bir ad alanında, dosya başına bir tür; JavaScript'te sınıf bir değer olarak da üretilebilir | [Sınıf bildirimi ve tanımı](./class-declaration), [Sınıf ifadesi](./class-expression) |
| Sınıfın adı ve tek cümlelik sorumluluğu var mı? | Bildiklerini ve yaptıklarını yazın; her kuralı bilgisinin sahibine verin | [Sınıfın sorumluluğu](./class-responsibility) |
| Her üye doğru türden mi? | Veri için alan ya da özellik, davranış için metot; dizinleyici, olay ve operatör yalnızca gerektiğinde | [Sınıf üyeleri](./class-members) |
| Hangi veri dışarıya açılıyor? | Alanlar `private`; dışarıya yalnızca gereken özellikler | [Sınıf özellikleri](./class-properties), [Sınıf alanları](./class-fields) |
| Veri her nesneye mi, sınıfa mı ait? | Nesneye özgüyse örnek üyesi, herkesin paylaştığı tek bir değerse statik üye; küresel durumdan kaçının | [Örnek özellikleri](./instance-properties), [Statik özellikler](./static-properties) |
| Davranış bir nesnenin durumuna ihtiyaç duyuyor mu? | Duyuyorsa örnek metodu, duymuyorsa statik metot | [Örnek metotları](./instance-methods), [Statik metotlar](./static-methods), [Sınıf metotları](./class-methods) |
| Eksik bırakılmış ortak bir tarif mi? | Soyut sınıf; ondan türeyenler somut sınıf olur | [Soyut sınıf](./abstract-class), [Somut sınıf](./concrete-class) |
| Başka sınıflar bundan türeyecek mi? | Evetse `protected` ve `virtual` üyeleri tasarlayıp belgeleyin; hayırsa `sealed` | [Taban sınıf](./base-class), [Türetilmiş sınıf](./derived-class), [Mühürlü sınıf ve final sınıf](./sealed-class) |
| Yalnızca tek bir sınıfın işine yarayan bir yardımcı tür mü? | O sınıfın içinde `private` bir iç içe tür | [İç içe sınıf ve iç sınıf](./nested-class) |
| Tek bir metodun içinde kullanılan, adsız bir veri mi? | Anonim tür ya da demet | [Anonim sınıf](./anonymous-class) |
| Sınıfın bir parçasını bir kod üreteci mi yazıyor? | `partial`; büyük bir sınıfı saklamak için değil | [Kısmi sınıf](./partial-class) |
| Aynı kod farklı türlerle mi çalışacak? | Tür parametresi ve kısıtlar | [Genel sınıf](./generic-class) |
| Durum oluşturulduktan sonra değişmeli mi? | Hayırsa kilitleyin; evetse değişikliği iş adlı metotlara bırakın | [Değişmez sınıf](./immutable-class), [Değiştirilebilir sınıf](./mutable-class) |
| `class` mı, `struct` mı, `record` mu? | Kimlik önemliyse sınıf; küçük, tek bir değerse yapı; değeriyle eşit veriyse kayıt | Bu sayfa, [Sınıf tabanlı programlama](../01-introduction/class-based-programming) |

Listeyi bir kural kitabı gibi değil, bir hatırlatıcı gibi kullanın. Her soru, bir tasarım kararını bilinçli vermenizi sağlar; hangi cevabın doğru olduğunu ise gereksinim belirler.

## Bu bölümden sonra

Bu bölüm, sınıfın kendi içine bakıyordu. Sonraki bölümler sınıfları birbirleriyle ilişkileri içinde ele alacak: Kapsülleme bölümü dış yüzeyi ve bilgi gizlemeyi, Kalıtım ve Çok Biçimlilik bölümleri taban sınıf tasarımını ve sanal metotları, Soyutlama bölümü arayüzleri derinleştirecek. Bu sayfadaki adımların arkasındaki ilkeler SOLID bölümünde, uyum ve bağımlılık türleri Coupling ve Cohesion bölümünde, sık karşılaşılan tasarım problemlerinin hazır çözümleri de tasarım kalıpları bölümlerinde anlatılacak.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| sınıf tasarımı | class design | Bir sınıfın adına, sorumluluğuna, dış yüzeyine, kurallarına ve türüne karar verme süreci. |
| dış yüzey | public surface | Bir sınıfın `public` üyelerinin toplamı; onu kullanan herkese verilmiş söz. |
| sınıf değişmezi | class invariant | Bir sınıfın nesnelerinde her zaman doğru olması gereken koşul. |
| fabrika metodu | factory method | Yapıcı yerine nesne oluşturan, adıyla oluşturmanın anlamını söyleyen statik metot. |
| mühürlü sınıf | sealed class | Kendisinden başka sınıf türetilemeyen sınıf. |
| değer türü | value type | Değişkenin değerin kendisini tuttuğu tür; C#'ta `struct`. |
| referans türü | reference type | Değişkenin nesnenin bellekteki yerini tuttuğu tür; C#'ta `class` ve `record`. |
| kutulama | boxing | Bir değer türünün bir referans türüne dönüştürülüp yığına kopyalanması. |
| kayıt | record | Derleyicinin değere dayalı eşitlik, `ToString` ve `with` desteği ürettiği tür (C# 9). |
| statik sınıf | static class | Nesnesi üretilemeyen, yalnızca statik üyelerden oluşan sınıf. |
| varlık | entity | Kimliği olan, zamanla değişen ama hep aynı şey olarak kalan nesne. |
| değer nesnesi | value object | Yalnızca taşıdığı değerle anlam kazanan nesne. |

## Özet

::: tip Özet
- Sınıf tasarımı bir soru dizisidir: ad, sorumluluk, dış yüzey, değişmezler, değişmezlik, kalıtıma açıklık ve tür seçimi. Her cevap bir sonraki soruyu kolaylaştırır.
- Ad, gereksinimin dilinden gelen tekil bir isimdir. "Yönetici", "İşlemleri" gibi adlar belirsiz bir sorumluluğun işaretidir.
- Sorumluluğu tek cümleyle yazın; cümle, sınıfın ne yapmadığını da söyler.
- Dış yüzeyi en küçük tutun: Her şey `private` başlar, yalnızca gerekeni açın. Açmak kolay, geri almak zordur.
- Değişmezleri açıkça yazın. Yapıcı geçersiz bir nesnenin doğmasını, durumu değiştiren metotlar geçersiz bir değişikliği engeller.
- Değişmemesi gereken her şeyi kilitleyin; değişmesi gerekeni yalnızca iş adlı metotlarla değiştirin.
- Kalıtım için tasarlamadığınız uygulama sınıflarını mühürleyin; herkese açık kütüphanelerde mühürlemek için iyi bir neden arayın.
- Kimliği olan şeyler sınıf, değeriyle anlamlı veriler kayıt, küçük ve tek bir değeri temsil eden değişmez türler yapı, durumsuz yardımcılar statik sınıftır.
:::

## Kaynaklar

- [Microsoft Learn: Choosing Between Class and Struct (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/choosing-between-class-and-struct)
- [Microsoft Learn: Static Class Design (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/static-class)
- [Microsoft Learn: Sealing (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/sealing)
- [Microsoft Learn: Constructor Design (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/constructor)
- [Microsoft Learn: Class design guidelines for .NET (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/type)
- [Microsoft Learn: CA1852: Seal internal types](https://learn.microsoft.com/en-us/dotnet/fundamentals/code-analysis/quality-rules/ca1852)
- [Microsoft Learn: C# record types](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/records)
- [Microsoft Learn: Classes, structs, and records](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/)
- [Microsoft Learn: ArgumentOutOfRangeException.ThrowIfGreaterThan](https://learn.microsoft.com/en-us/dotnet/api/system.argumentoutofrangeexception.throwifgreaterthan)
- [dotnet/runtime: C# Coding Style](https://github.com/dotnet/runtime/blob/main/docs/coding-guidelines/coding-style.md)
- [Martin Fowler: Designed Inheritance (2006)](https://www.martinfowler.com/bliki/DesignedInheritance.html)
