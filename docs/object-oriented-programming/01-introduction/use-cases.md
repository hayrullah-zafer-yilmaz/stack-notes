---
title: OOP'nin kullanım alanları (Use Cases of OOP)
description: Nesne yönelimli programlamanın en çok kullanıldığı alanlar; kurumsal uygulamalar ve web arka uçları, alan güdümlü tasarım, masaüstü ve mobil arayüzler, oyunlar ve simülasyonlar, kütüphaneler, ayrıca OOP'nin iyi oturmadığı işler.
---

# OOP'nin kullanım alanları (Use Cases of OOP)

Nesne yönelimli programlama bugün yazılımın hemen her alanında karşınıza çıkar, ama her alanda aynı ölçüde iyi oturmaz. Bu sayfa OOP'nin doğal olarak parladığı alanları, her birinde nesnelerin tam olarak neyi modellediğini ve OOP'nin zorlama kaçtığı işleri anlatır. Her alan için küçük ve çalışan bir C# örneği göreceksiniz.

::: info Bu konuda
- Bir alanın OOP'ye uygun olduğunu gösteren işaretler
- Kurumsal uygulamalar ve web arka uçları (ASP.NET Core)
- Alan güdümlü tasarım: varlıklar ve değer nesneleri
- Masaüstü ve mobil arayüzler (WPF, .NET MAUI)
- Oyunlar ve simülasyonlar (Unity), veri odaklı tasarım
- Kütüphaneler ve framework'ler
- OOP'nin iyi oturmadığı işler
:::

## Önce birkaç kavram

- **Alan** (**domain**): Yazılımın hizmet ettiği gerçek dünya konusudur: bankacılık, e-ticaret, lojistik, sağlık. Bir alanın kendine özgü kavramları (sipariş, fatura, hasta kaydı) ve kuralları vardır.
- **Arka uç** (**back-end**): Bir uygulamanın kullanıcıya görünmeyen, sunucuda çalışan kısmıdır. Verileri saklar, iş kurallarını uygular ve ön yüze (tarayıcıya ya da mobil uygulamaya) cevap verir.
- **Framework**: Uygulamanın iskeletini hazır veren, sizin kodunuzu belirli noktalarda çağıran büyük bir kütüphanedir. Bir kütüphaneyi siz çağırırsınız; bir framework ise sizi çağırır.

## Bir alanın OOP'ye uygun olduğunu gösteren işaretler

Aşağıdaki bölümlerdeki alanların ortak noktası üç işarettir. Bir projede bunlardan ikisi ya da üçü varsa, OOP büyük olasılıkla iyi bir seçimdir:

1. **Uzun ömürlü, durumu olan "şeyler" var.** Bir sipariş oluşturulur, onaylanır, kargoya verilir; bir düğme basılır, devre dışı kalır; bir oyuncu hareket eder, can kaybeder. Bu şeylerin durumu zamanla değişir ve değişikliklerin kurallara uyması gerekir. Kapsülleme tam olarak bunu sağlar.
2. **Aynı işin birçok çeşidi var.** Kredi kartıyla, havaleyle ya da kapıda ödeme; düğme, metin kutusu, liste; düşman, müttefik, engel. Ortak bir arayüzün arkasında farklı davranışlar, yani çok biçimlilik, burada kodu sadeleştirir.
3. **Kod uzun yaşayacak ve birçok kişi üzerinde çalışacak.** Sınıflar, ekiplerin "sen sipariş tarafını, ben ödeme tarafını yaz" diye işi bölebileceği doğal sınırlar çizer. Bu konu [OOP'nin avantajları](./advantages) sayfasında ayrıntılı anlatılır.

<OopUseCaseMapDiagram />

::: tip Akılda tutun
OOP, durumu zamanla değişen ve birçok çeşidi olan şeyleri uzun süre yönetmeniz gereken yerlerde parlar. Bu işaretler yoksa, daha basit bir yol çoğu zaman daha iyidir.
:::

## Kurumsal uygulamalar ve web arka uçları

Bankaların, sigorta şirketlerinin, e-ticaret sitelerinin arka uçları OOP'nin en geniş kullanım alanıdır. Bu sistemler on yıllarca yaşar, yüzlerce iş kuralı içerir ve büyük ekiplerce geliştirilir.

.NET dünyasında bu işin standart framework'ü **ASP.NET Core**'dur. Microsoft'un belgesi (2026) onu ".NET ile modern web uygulamaları geliştirmek için çapraz platform, yüksek performanslı, açık kaynaklı bir framework" olarak tanımlar ve kurumsal ölçekte uygulamalar için tasarlandığını belirtir. ASP.NET Core'da web isteklerini karşılayan parçalar, iş kurallarını uygulayan servisler ve veritabanı erişimi genellikle birer sınıftır. Framework, bu sınıfların ihtiyaç duyduğu nesneleri yapıcılarına kendisi verir; bu mekanizmaya **bağımlılık enjeksiyonu** (**dependency injection**) denir ve ASP.NET Core'a yerleşik olarak gelir.

Bu uygulamaların kalbinde iş kurallarını koruyan sınıflar durur. Aşağıdaki `Siparis`, iki kuralı kendisi uygular: Adet sıfırdan büyük olmalıdır ve onaylanmış bir siparişe kalem eklenemez.

```csharp
var siparis = new Siparis("S-1001");
siparis.KalemEkle("Klavye", new Para(750, "TRY"), 2);
siparis.KalemEkle("Fare", new Para(300, "TRY"), 1);
Console.WriteLine(siparis.Toplam());

Console.WriteLine(new Para(750, "TRY") == new Para(750, "TRY"));

siparis.Onayla();
siparis.KalemEkle("Kablo", new Para(90, "TRY"), 1);

record Para(decimal Tutar, string ParaBirimi)
{
    public Para Topla(Para diger)
    {
        if (diger.ParaBirimi != ParaBirimi)
        {
            throw new InvalidOperationException("Farklı para birimleri toplanamaz.");
        }
        return this with { Tutar = Tutar + diger.Tutar };
    }

    public Para Carp(int adet) => this with { Tutar = Tutar * adet };
}

class Siparis
{
    private readonly List<(string Urun, Para BirimFiyat, int Adet)> _kalemler = [];

    public string No { get; }
    public bool Onaylandi { get; private set; }

    public Siparis(string no) => No = no;

    public void KalemEkle(string urun, Para birimFiyat, int adet)
    {
        if (Onaylandi)
        {
            throw new InvalidOperationException($"{No} onaylandı; kalem eklenemez.");
        }
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(adet);
        _kalemler.Add((urun, birimFiyat, adet));
    }

    public void Onayla() => Onaylandi = true;

    public Para Toplam() =>
        _kalemler.Aggregate(new Para(0, "TRY"), (toplam, k) => toplam.Topla(k.BirimFiyat.Carp(k.Adet)));
}
```

```text
Para { Tutar = 1800, ParaBirimi = TRY }
True
Unhandled exception. System.InvalidOperationException: S-1001 onaylandı; kalem eklenemez.
   at Siparis.KalemEkle(String urun, Para birimFiyat, Int32 adet) in ...
```

Kodu yukarıdan aşağı izleyelim:

- `Siparis`'in kalem listesi `private`'tır. Dışarıdaki kod listeye doğrudan dokunamaz; tek kapı `KalemEkle` metodudur. Bu yüzden "onaylanmış siparişe kalem eklenmez" kuralı tek bir yerde yazılıdır ve atlanamaz.
- `Toplam`, her kalemin birim fiyatını adediyle çarpar (`Carp`) ve sonuçları toplar (`Topla`): 750 × 2 + 300 = 1800.
- `Onayla` çağrıldıktan sonraki `KalemEkle`, kuralı ihlal ettiği için `InvalidOperationException` fırlatır. Gerçek bir uygulamada bu hata, kullanıcıya anlamlı bir mesaj olarak döner.

Bir web arka ucunda bu sınıf, bir HTTP isteğiyle gelen veriyi alan bir sınıf ile veritabanına yazan başka bir sınıfın arasında durur. Kurallar hangi kapıdan gelinirse gelinsin aynı biçimde uygulanır.

::: tip Akılda tutun
Kurumsal yazılımda bir sınıfın en değerli işi, iş kurallarını tek bir yerde toplayıp onları atlanamaz hale getirmektir.
:::

## Alan güdümlü tasarım

Eric Evans'ın 2003'te yayımlanan *Domain-Driven Design* kitabı, karmaşık iş alanlarını modellemek için bir yaklaşım önerdi: **alan güdümlü tasarım** (**domain-driven design**, DDD). Yaklaşımın özü, kodu alanın kendi diliyle ve kavramlarıyla kurmaktır. Muhasebeci "fatura kesilir" diyorsa, kodda da `Fatura` sınıfı ve `Kes` metodu olmalıdır. OOP bu yaklaşımın doğal aracıdır, çünkü alan kavramlarını hem verisi hem kurallarıyla birlikte tek bir sınıfa koyabilirsiniz.

DDD'nin iki temel yapı taşı yukarıdaki örnekte zaten var:

- **Varlık** (**entity**): Kimliği olan nesnedir. İki sipariş aynı ürünleri içerse bile, numaraları farklıysa iki ayrı siparişlerdir. `Siparis` bir varlıktır ve kimliğini `No` taşır.
- **Değer nesnesi** (**value object**): Kimliği olmayan, yalnızca değeriyle tanımlanan nesnedir. 750 TL, başka bir 750 TL'den ayırt edilemez. `Para` bir değer nesnesidir. C#'ta `record` türleri bunun için biçilmiş kaftandır: `new Para(750, "TRY") == new Para(750, "TRY")` karşılaştırması, değerleri aynı olduğu için `True` verdi. `record` türleri C# 9 (2020) ile geldi.

`Para` ayrıca değişmezdir: `Topla` ve `Carp` mevcut nesneyi değiştirmez, `with` ifadesiyle yeni bir `Para` üretir. Böylece bir siparişin toplamını hesaplarken, bir kalemin fiyatı yanlışlıkla değişemez. Sınıfların kimliği ve eşitliği [Nesne yönelimli programlama](./object-oriented-programming) sayfasında, `record`'un `class` ve `struct`'tan farkı [Sınıf tabanlı programlama](./class-based-programming) sayfasında anlatılır.

::: tip Akılda tutun
Kimliği olan şeyleri (sipariş, müşteri) sınıf, yalnızca değeriyle anlamlı olan şeyleri (para, adres, tarih aralığı) değişmez `record` olarak modelleyin.
:::

## Masaüstü ve mobil arayüzler

Grafik arayüzler, OOP'nin en eski ve en başarılı kullanım alanlarından biridir. Bir pencere; paneller, etiketler, metin kutuları ve düğmelerden oluşan bir ağaçtır. Bu bileşenlerin hepsi bazı ortak şeylere sahiptir (konum, boyut, kendini çizme) ve her biri kendine özgü biçimde davranır. Bu, ortak bir taban sınıf ve onu özelleştiren alt sınıflarla çok doğal biçimde ifade edilir.

.NET'te iki önemli arayüz framework'ü vardır:

- **WPF** (**Windows Presentation Foundation**): Microsoft'un belgesine (2026) göre yalnızca Windows'ta çalışan bir masaüstü arayüz framework'üdür; .NET'in parçasıdır ve kaynak kodu GitHub'da açıktır. Belgenin kendisi WPF ile programlamayı dört adımla özetler: sınıflardan örnek oluşturmak, özellikleri ayarlamak, metotları çağırmak ve olayları işlemek. Her pencere `Window` sınıfından türeyen bir sınıftır. Kendi denetiminizi yazmak istediğinizde de `UserControl`, `Control` ya da `FrameworkElement` sınıflarından birinden türetirsiniz.
- **.NET MAUI** (**.NET Multi-platform App UI**): C# ve XAML ile, tek bir kod tabanından Android, iOS, macOS ve Windows için yerel mobil ve masaüstü uygulamalar geliştirmeye yarayan çapraz platform bir framework'tür. Belgesi onu Xamarin.Forms'un devamı olarak tanıtır.

Aşağıdaki örnek, bir arayüz framework'ünün iç yapısını konsolda taklit eder. Her denetim kendini nasıl çizeceğini bilir; `Panel` ise çocuklarından kendilerini çizmelerini ister:

```csharp
var pencere = new Panel("Giriş penceresi",
[
    new Etiket("Kullanıcı adı"),
    new MetinKutusu(20),
    new Panel("Düğmeler", [new Dugme("Giriş"), new Dugme("İptal")])
]);

pencere.Ciz(0);

abstract class Kontrol
{
    public abstract void Ciz(int girinti);

    protected static void Yaz(int girinti, string metin) =>
        Console.WriteLine(new string(' ', girinti * 2) + metin);
}

class Etiket(string metin) : Kontrol
{
    public override void Ciz(int girinti) => Yaz(girinti, metin);
}

class MetinKutusu(int genislik) : Kontrol
{
    public override void Ciz(int girinti) => Yaz(girinti, "[" + new string('_', genislik) + "]");
}

class Dugme(string yazi) : Kontrol
{
    public override void Ciz(int girinti) => Yaz(girinti, $"( {yazi} )");
}

class Panel(string baslik, List<Kontrol> cocuklar) : Kontrol
{
    public override void Ciz(int girinti)
    {
        Yaz(girinti, $"▸ {baslik}");
        foreach (var cocuk in cocuklar)
        {
            cocuk.Ciz(girinti + 1);
        }
    }
}
```

```text
▸ Giriş penceresi
  Kullanıcı adı
  [____________________]
  ▸ Düğmeler
    ( Giriş )
    ( İptal )
```

- `class Etiket(string metin) : Kontrol` satırındaki parantez, C# 12 (2023) ile gelen **birincil yapıcı** (**primary constructor**) yazımıdır: Sınıfın yapıcı parametrelerini doğrudan sınıf adının yanına yazar. `metin` parametresi sınıfın bütün metotlarında kullanılabilir.
- `Kontrol` soyut (`abstract`) bir sınıftır: `Ciz` metodunun gövdesi yoktur ve her alt sınıf onu kendisi yazmak zorundadır.
- `Panel.Ciz`, çocuklarının gerçek türünü bilmez. Her birine yalnızca `Ciz` der; etiket kendini metin olarak, düğme parantez içinde, iç panel de kendi çocuklarıyla birlikte çizer. Yeni bir denetim türü (örneğin onay kutusu) eklemek için `Panel`'e dokunmanız gerekmez.

<OopUiControlTreeDiagram />

::: tip Akılda tutun
Arayüzler, ortak bir taban sınıftan türeyen ve kendini çizmeyi bilen nesnelerin ağacıdır. Çok biçimlilik, ağacın her düğümünü aynı biçimde dolaşmayı sağlar.
:::

## Oyunlar ve simülasyonlar

OOP'nin ilk dili kabul edilen Simula'nın ilk sürümü (Simula I), 1960'ların başında **ayrık olay simülasyonları** (**discrete event simulation**) için tasarlanmıştı: bir limandaki gemiler, bir bankadaki kuyruklar gibi. Bu tarih [OOP'nin tarihçesi](./history) sayfasında anlatılır. Oyunlar da bir çeşit simülasyondur: Sahnede durumu olan birçok nesne vardır ve her **karede** (**frame**) her biri kendini günceller.

```csharp
var oyuncu = new Oyuncu(0);
List<OyunNesnesi> sahne = [oyuncu, new Dusman(10, oyuncu), new Dusman(-6, oyuncu)];

for (int kare = 1; kare <= 3; kare++)
{
    foreach (var nesne in sahne)
    {
        nesne.Guncelle();
    }
    Console.WriteLine($"Kare {kare}: " + string.Join("  ", sahne.Select(n => n.Durum())));
}

abstract class OyunNesnesi(int konum)
{
    public int Konum { get; protected set; } = konum;
    public abstract void Guncelle();
    public string Durum() => $"{GetType().Name}@{Konum}";
}

class Oyuncu(int konum) : OyunNesnesi(konum)
{
    public override void Guncelle() => Konum += 1;
}

class Dusman(int konum, Oyuncu hedef) : OyunNesnesi(konum)
{
    public override void Guncelle() => Konum += Math.Sign(hedef.Konum - Konum) * 2;
}
```

```text
Kare 1: Oyuncu@1  Dusman@8  Dusman@-4
Kare 2: Oyuncu@2  Dusman@6  Dusman@-2
Kare 3: Oyuncu@3  Dusman@4  Dusman@0
```

Oyun döngüsü her karede sahnedeki her nesneye `Guncelle` der. Oyuncu her karede bir adım sağa gider. Düşmanlar oyuncunun nerede olduğuna bakar ve ona doğru iki adım atar (`Math.Sign`, farkın işaretini verir: Düşman oyuncunun sağındaysa -1, solundaysa +1 olur). Döngü, nesnelerin türünü bilmeden hepsini aynı biçimde günceller.

**Unity** oyun motoru, oyun nesnelerinin davranışını yazmak için C# kullanır. Unity 6.6 kılavuzu (2026) bunu açıkça söyler: "Unity, uygulamanızın davranışını tanımlamak ve Unity Editor'ü genişletmek için C# betikleri kullanır." Unity'de bir betik bir sınıftır ve sahnedeki bir nesneye bileşen olarak eklenir.

### Nesne sayısı çok büyüdüğünde

On binlerce benzer nesnenin her karede güncellendiği oyunlarda, her nesneyi ayrı bir sınıf örneği olarak tutmanın maliyeti hissedilir. Nesneler bellekte dağınık durur ve işlemci her birine ayrı ayrı gitmek zorunda kalır ([OOP'nin dezavantajları](./disadvantages) sayfasındaki bellek ölçümü bunu gösterir). Bu yüzden oyun dünyasında **veri odaklı tasarım** (**data-oriented design**) yaygınlaştı: Aynı türden veriler (örneğin bütün konumlar) yan yana dizilerde tutulur ve toplu işlenir.

Unity de bunu sunar: Unity'nin **Entities** paketi, belgesine göre Unity'nin Veri Odaklı Teknoloji Yığını'nın (**Data-Oriented Technology Stack**, DOTS) parçasıdır ve **Varlık Bileşen Sistemi** (**Entity Component System**, ECS) mimarisinin veri odaklı bir uygulamasını sağlar. Yani aynı motorda, oyunun çoğu klasik nesnelerle, yoğun bölümleri ise veri odaklı biçimde yazılabilir.

::: tip Akılda tutun
Oyun ve simülasyonlarda nesneler, sahnedeki "şeyleri" doğal biçimde modeller. Aynı türden nesnelerin sayısı on binlere çıktığında ise veri odaklı tasarım devreye girer.
:::

## Kütüphaneler ve framework'ler

Bir kütüphane, yazıldığı gün bilinmeyen kullanım biçimlerine hizmet etmek zorundadır. OOP bunu, kütüphanenin bir taban sınıf ya da arayüz üzerinden çalışmasıyla sağlar: Kullanıcı kendi alt sınıfını yazar, kütüphane onu değişiklik gerekmeden kullanır.

.NET'in kendi sınıf kütüphanesi bunun güzel bir örneğidir. `Stream` (**akış**), sırayla okunup yazılabilen bir bayt dizisini temsil eden soyut bir sınıftır. Bellekteki bir dizi (`MemoryStream`), diskteki bir dosya (`FileStream`) ya da bir ağ bağlantısı, hepsi `Stream`'den türer. `Stream` alan bir metot, hepsiyle çalışır:

```csharp
using System.Text;

using var bellek = new MemoryStream();
MetinYaz(bellek, "merhaba");
Console.WriteLine($"Bellekte {bellek.Length} bayt");

string yol = Path.GetTempFileName();
using (var dosya = File.Create(yol))
{
    MetinYaz(dosya, "merhaba dünya");
}
Console.WriteLine($"Dosyada {new FileInfo(yol).Length} bayt");
File.Delete(yol);

static void MetinYaz(Stream hedef, string metin) => hedef.Write(Encoding.UTF8.GetBytes(metin));
```

```text
Bellekte 7 bayt
Dosyada 14 bayt
```

`MetinYaz` metodu, verinin belleğe mi dosyaya mı gideceğini bilmez; yalnızca `Stream`'in `Write` metodunu çağırır. "merhaba dünya" 13 karakterdir ama 14 bayt tutar, çünkü UTF-8 kodlamasında "ü" iki bayttır. `using` sözcüğü, iş bitince dosyanın kapatılmasını garanti eder.

::: tip Akılda tutun
İyi bir kütüphane, somut sınıflara değil soyut bir taban sınıfa ya da arayüze göre yazılır. Böylece yazarının hiç düşünmediği türlerle de çalışabilir.
:::

## OOP'nin iyi oturmadığı işler

OOP'nin zorlama kaçtığı işlerin ortak özelliği, ortada uzun ömürlü ve durumu değişen "şeylerin" olmamasıdır.

- **Veri işleme ve raporlama.** Bir dosyadaki satırları okuyup gruplamak, toplamak ve sıralamak bir **dönüşümdür**. Her adımı bir sınıf yapmak yerine, adımları bir zincir halinde yazmak daha kısa ve daha az hataya açıktır.
- **Küçük betikler ve tek seferlik araçlar.** Birkaç dosyayı yeniden adlandıran ya da bir günlük dosyasında hata arayan bir program, sınıf hiyerarşisine ihtiyaç duymaz. C#'ın üst düzey deyimleri, böyle bir programı tek bir dosyaya birkaç satırla yazmanıza izin verir.
- **Yoğun sayısal hesaplama.** Matris çarpımı, sinyal işleme ya da milyonlarca parçacıklı bir fizik hesabında asıl önemli olan, verinin bellekte düzenli durması ve işlemcinin onu hızla taramasıdır. Burada düz diziler ve `struct`'lar, her öğe için ayrı nesneden çok daha uygundur.

Bir raporu LINQ zinciriyle yazmak şöyle görünür:

```csharp
string[] satirlar = ["Ankara,120", "İzmir,80", "Ankara,45", "Bursa,60", "İzmir,30"];

var rapor = satirlar
    .Select(satir => satir.Split(','))
    .GroupBy(parca => parca[0])
    .Select(grup => (Sehir: grup.Key, Toplam: grup.Sum(parca => int.Parse(parca[1]))))
    .OrderByDescending(x => x.Toplam);

foreach (var (sehir, toplam) in rapor)
{
    Console.WriteLine($"{sehir}: {toplam}");
}
```

```text
Ankara: 165
İzmir: 110
Bursa: 60
```

Her satır virgülden bölünür, şehre göre gruplanır, her grubun sayıları toplanır ve sonuç büyükten küçüğe sıralanır. Ortada saklanacak bir durum ya da korunacak bir kural yoktur; bu yüzden bir sınıf, koda yalnızca uzunluk ekler. Bu biçimin arkasındaki düşünce [Fonksiyonel programlama](./functional-programming) ve [Bildirimsel programlama](./declarative-programming) sayfalarında anlatılır.

::: warning Tek bir paradigmaya kilitlenmeyin
"Projemiz OOP ile yazılıyor" kararı, her satırın bir sınıfın içinde olması gerektiği anlamına gelmez. C# çok paradigmalı bir dildir: Kurumsal bir uygulamanın sınıfları içinde LINQ zincirleri ve saf fonksiyonlar kullanmak olağandır. Doğru soru "bu proje hangi paradigmayla yazılır?" değil, "bu parça hangi biçimle en anlaşılır olur?" sorusudur.
:::

## Özet tablo

| Alan | Örnek teknoloji | Nesneler neyi modeller? | Dikkat edilecek nokta |
| --- | --- | --- | --- |
| Kurumsal uygulama, web arka ucu | ASP.NET Core | Siparişler, hesaplar, servisler | Fazla katmanlı, tören kodu dolu tasarımlar |
| Karmaşık iş alanı | Alan güdümlü tasarım (Evans, 2003) | Varlıklar ve değer nesneleri | Basit veri giriş ekranları için ağır kalabilir |
| Masaüstü ve mobil arayüz | WPF (yalnızca Windows), .NET MAUI | Pencereler, denetimler | Derin denetim hiyerarşileri |
| Oyun ve simülasyon | Unity (C# betikleri) | Oyuncular, düşmanlar, varlıklar | Çok sayıda nesnede bellek ve hız; veri odaklı tasarım |
| Kütüphane ve framework | .NET sınıf kütüphanesi (`Stream`) | Soyut taban sınıflar, arayüzler | Kırılgan taban sınıf sorunu |
| Veri işleme, betikler, sayısal hesap | LINQ, üst düzey deyimler, diziler | Çoğu zaman gerek yok | Dönüşümleri sınıflara zorlamak |

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Alan | Domain | Yazılımın hizmet ettiği gerçek dünya konusu ve kuralları. |
| Arka uç | Back-end | Uygulamanın sunucuda çalışan, kullanıcıya görünmeyen kısmı. |
| Framework | Framework | Uygulamanın iskeletini veren ve sizin kodunuzu çağıran büyük kütüphane. |
| Bağımlılık enjeksiyonu | Dependency injection | Bir nesnenin ihtiyaç duyduğu nesnelerin dışarıdan, çoğunlukla yapıcısına verilmesi. |
| Alan güdümlü tasarım | Domain-driven design (DDD) | Kodu iş alanının kavramları ve diliyle kurma yaklaşımı. |
| Varlık | Entity | Kimliğiyle ayırt edilen nesne (sipariş, müşteri). |
| Değer nesnesi | Value object | Yalnızca değeriyle tanımlanan, genellikle değişmez nesne (para, adres). |
| Birincil yapıcı | Primary constructor | Yapıcı parametrelerinin sınıf adının yanına yazıldığı C# 12 yazımı. |
| Kare | Frame | Bir oyunun ekranı bir kez güncellediği zaman dilimi. |
| Ayrık olay simülasyonu | Discrete event simulation | Sistemi, belirli anlarda gerçekleşen olaylar dizisi olarak modelleyen simülasyon. |
| Veri odaklı tasarım | Data-oriented design | Programı verinin bellekteki düzeni etrafında kurmak. |
| Varlık Bileşen Sistemi | Entity Component System (ECS) | Varlıkları bileşen verileri ve bu verileri toplu işleyen sistemlerle kuran mimari. |
| Akış | Stream | Sırayla okunup yazılabilen bayt dizisi; .NET'te soyut `Stream` sınıfı. |

## Özet

::: tip Özet
- OOP; uzun ömürlü, durumu değişen ve birçok çeşidi olan şeylerin, uzun süre ve büyük ekiplerle yönetildiği yerlerde parlar.
- Kurumsal uygulamalar ve web arka uçları (.NET'te ASP.NET Core) OOP'nin en geniş alanıdır; sınıflar iş kurallarını tek bir yerde toplar.
- Alan güdümlü tasarım (Evans, 2003), kodu alanın diliyle kurar; kimliği olan varlıklar sınıf, değer nesneleri değişmez `record` olarak modellenir.
- Arayüzler (WPF, .NET MAUI), ortak bir taban sınıftan türeyen ve kendini çizmeyi bilen denetimlerin ağacıdır.
- Oyunlar ve simülasyonlar nesnelerle doğal biçimde modellenir; Unity davranışları C# ile yazar. Nesne sayısı çok büyüdüğünde veri odaklı tasarım (Unity'de Entities paketi ve ECS) kullanılır.
- Kütüphaneler soyut taban sınıflar ve arayüzler üzerinden çalışarak bilinmeyen kullanımlara açık kalır.
- Veri dönüşümleri, küçük betikler ve yoğun sayısal hesaplar OOP'ye iyi oturmaz; C#'ta bunlar için LINQ, üst düzey deyimler ve diziler vardır.
:::

## Kaynaklar

- [Microsoft Learn: Overview of ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/introduction-to-aspnet-core)
- [Microsoft Learn: What is .NET MAUI?](https://learn.microsoft.com/en-us/dotnet/maui/what-is-maui)
- [Microsoft Learn: What is Windows Presentation Foundation (WPF)](https://learn.microsoft.com/en-us/dotnet/desktop/wpf/overview/)
- [Microsoft Learn: Records (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/record)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Unity 6.6 kılavuzu: Get started with scripting](https://docs.unity.com/en-us/engine/current/manual/scripting/get-started)
- [Unity: Entities 1.4 overview](https://docs.unity3d.com/Packages/com.unity.entities@1.4/manual/index.html)
- [Pearson: Domain-Driven Design: Tackling Complexity in the Heart of Software (Eric Evans)](https://www.pearson.com/en-gb/subject-catalog/p/domain-driven-design-tackling-complexity-in-the-heart-of-software/P200000009375)
- [Wikipedia: Simula](https://en.wikipedia.org/wiki/Simula)
