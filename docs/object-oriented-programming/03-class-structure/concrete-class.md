---
title: Somut sınıf (Concrete Class)
description: Somut sınıfın tanımı, soyut bir taban sınıftan türeyen somut sınıfın bütün soyut üyeleri tamamlama zorunluluğu ve CS0534, ara soyut sınıflar, hiyerarşi dışındaki somut sınıflar, somut sınıflara doğrudan bağlanmanın maliyeti ve somut sınıfın tam doğru seçim olduğu durumlar.
---

# Somut sınıf (Concrete Class)

Bu bölüme kadar yazdığınız sınıfların neredeyse hepsi somuttu: `Ders`, `Termostat`, `Sepet`. Somut sınıf (**concrete class**), bütün üyeleri tamamlanmış ve `new` ile nesnesi üretilebilen sınıftır. Terim anlamını [Soyut sınıf](./abstract-class)'ın karşıtı olarak kazanır ve en çok iki soruda karşınıza çıkar: Soyut bir sınıftan türerken neyi tamamlamak zorundasınız, ve bir sınıfın somut bir sınıfa doğrudan bağlanması ne zaman sorun olur?

::: info Bu konuda
- Somut sınıf nedir; `abstract`, `sealed` ve `static` ile ilişkisi
- Soyut taban sınıftan somut sınıfa: her eksiği tamamlamak (CS0534)
- Ara soyut sınıflar
- Somut sınıfa bağımlılığın maliyeti
- Somut sınıfın tam doğru seçim olduğu durumlar
:::

## Somut sınıf nedir?

Bir sınıfın somut olması için üç koşul birlikte sağlanır:

1. Sınıf `abstract` ile işaretlenmemiştir.
2. Kendi yazdığı ve taban sınıflarından devraldığı her üyenin bir gövdesi vardır; açıkta kalan soyut üye yoktur.
3. Bu yüzden, yapıcısına erişilebildiği sürece, `new` ile örneklenebilir.

Program çalışırken bir türün soyut olup olmadığını `Type.IsAbstract` özelliğiyle sorabilirsiniz; `Type.IsSealed` da türün mühürlü (`sealed`) olup olmadığını söyler. Aşağıdaki program, soyut sınıf sayfasındaki ödeme sınıflarına ve .NET'in birkaç hazır türüne bakar:

```csharp
Type[] turler =
[
    typeof(Odeme), typeof(KartOdemesi),
    typeof(Stream), typeof(MemoryStream), typeof(FileStream),
    typeof(object), typeof(string), typeof(Math)
];

foreach (Type tur in turler)
    Console.WriteLine($"{tur.Name,-12} soyut: {tur.IsAbstract,-5}  mühürlü: {tur.IsSealed}");

abstract class Odeme
{
    public abstract int Komisyon();
}

class KartOdemesi : Odeme
{
    public override int Komisyon() => 10;
}
```

```text
Odeme        soyut: True   mühürlü: False
KartOdemesi  soyut: False  mühürlü: False
Stream       soyut: True   mühürlü: False
MemoryStream soyut: False  mühürlü: False
FileStream   soyut: False  mühürlü: False
Object       soyut: False  mühürlü: False
String       soyut: False  mühürlü: True
Math         soyut: True   mühürlü: True
```

`{...,-12}` biçimi metni 12 karakterlik bir alana sola dayalı yazar; çıktının hizalı görünmesi bundandır. Satırları sırayla okuyalım:

- **`Odeme` soyut, `KartOdemesi` somut.** Soyut sınıf sayfasındaki ilişkinin aynısı.
- **`Stream` soyut, `MemoryStream` ve `FileStream` somut.** `System.IO.Stream`, "bayt okunan ya da yazılan bir kaynak" kavramını tanımlar ama baytların nereden geldiğini bilmez. `MemoryStream` baytları bellekte, `FileStream` diskteki bir dosyada tutar. Framework Tasarım Kılavuzu (**Framework Design Guidelines**), yayımladığınız her soyut sınıf için en az bir somut alt sınıf yazmanızı ister, çünkü soyut tasarımın doğru olup olmadığını ancak gerçek bir uygulama gösterir. Kılavuz örnek olarak tam bu ikiliyi verir: `FileStream`, soyut `Stream` sınıfının bir uygulamasıdır.
- **`object` somut.** Bütün sınıf hiyerarşisinin kökü soyut değildir; `new object()` geçerli bir ifadedir. Somut olmak, hiyerarşinin hangi katında durduğunuzla ilgili değildir.
- **`string` somut ve mühürlü.** Ondan nesne üretilir ama türetilemez. Mühürlü bir sınıf her zaman somuttur, çünkü `abstract` ile `sealed` birlikte kullanılamaz (CS0418). Mühürlü sınıflar [Mühürlü sınıf](./sealed-class) sayfasında ele alınıyor.
- **`Math` hem soyut hem mühürlü görünüyor.** `Math` statik bir sınıftır (`static class`). Çalışma zamanı onu hem soyut hem mühürlü görür: Ne örneklenebilir ne türetilebilir. Statik sınıf bu yüzden ne somut sınıftır ne de olağan anlamda soyut sınıf; kendi başına bir türdür.

Somut sınıflar yalnızca bir hiyerarşinin alt ucunda bulunmaz. `Ders` ya da `Termostat` gibi hiçbir sınıftan açıkça türemeyen ve kimsenin türemediği sınıflar da somuttur. Aslında programlarınızdaki sınıfların büyük çoğunluğu böyledir. "Somut" sözcüğü ancak ortamda bir soyut sınıf olduğunda söylenmeye değer hale gelir. Bütün sınıfların örtük olarak `object`'ten türemesi [Taban sınıf](./base-class) sayfasında anlatılıyor.

::: tip Akılda tutun
"Somut", "nesnesi üretilebilir ve hiçbir eksiği yok" demektir. Sınıfın hiyerarşide nerede durduğuyla ilgisi yoktur: Kök sınıf `object` de somuttur, en alttaki `FileStream` de.
:::

## Soyut taban sınıftan somut sınıfa

C# belirtimi kuralı şöyle koyar: Soyut bir sınıftan türeyen soyut olmayan bir sınıf, devraldığı bütün soyut üyelerin gerçek uygulamalarını içermek zorundadır. Bir üyeyi unutursanız derleyici eksik üyeleri tek tek sayar. `Odeme`'nin bu kez iki soyut üyesi var: `Kanal` adlı soyut bir özellik ve `Komisyon()` metodu. `HavaleOdemesi` ikisini de yazmıyor:

```csharp
Odeme odeme = new HavaleOdemesi(500);
Console.WriteLine(odeme.Makbuz());

abstract class Odeme(int tutar)
{
    public int Tutar { get; } = tutar;

    public abstract string Kanal { get; }

    public abstract int Komisyon();

    public string Makbuz() => $"{Kanal}: {Tutar} TL + {Komisyon()} TL komisyon";
}

class HavaleOdemesi(int tutar) : Odeme(tutar)
{
}
```

```text
error CS0534: 'HavaleOdemesi' does not implement inherited abstract member 'Odeme.Kanal.get'
error CS0534: 'HavaleOdemesi' does not implement inherited abstract member 'Odeme.Komisyon()'
```

Üç ayrıntıya dikkat edin:

- **Her eksik üye için ayrı bir hata geldi.** Özellik için mesaj `Kanal.get` diyor: Eksik olan, özelliğin okuma erişimcisidir (**getter**).
- **Hata sınıfın tanımında.** İki hata da `new HavaleOdemesi(500)` satırını değil, `class HavaleOdemesi` satırını gösterir. Derleyici bu sınıfı kimse kullanmasa bile reddederdi: Eksik bir somut sınıf tanımlamak başlı başına yasaktır.
- **Soyut sınıf da birincil yapıcı kullanabilir.** `abstract class Odeme(int tutar)`, C# 12 ile gelen birincil yapıcı (**primary constructor**) yazımıdır. Alt sınıflar `: Odeme(tutar)` ile bu yapıcıya değer iletir.

Üyeyi yazmak yetmez; imzası da taban sınıftakiyle aynı olmalıdır. `Komisyon`'a bir parametre ekleyelim:

```csharp
Odeme odeme = new HavaleOdemesi(500);

abstract class Odeme(int tutar)
{
    public int Tutar { get; } = tutar;
    public abstract int Komisyon();
}

class HavaleOdemesi(int tutar) : Odeme(tutar)
{
    public override int Komisyon(int oran) => 5;
}
```

```text
error CS0115: 'HavaleOdemesi.Komisyon(int)': no suitable method found to override
error CS0534: 'HavaleOdemesi' does not implement inherited abstract member 'Odeme.Komisyon()'
```

`Komisyon(int)` ile `Komisyon()` derleyicinin gözünde iki farklı metottur ([Metot](../02-core-concepts/method#asırı-yukleme-aynı-ad-farklı-parametreler) sayfasındaki aşırı yükleme kuralı). `override` ezilecek bir `Komisyon(int)` bulamadı (CS0115), parametresiz `Komisyon()` da tamamlanmadan kaldı (CS0534).

Somut bir sınıfı tamamlarken karşılaşacağınız hataların özeti:

| Durum | Derleyicinin cevabı |
| --- | --- |
| Soyut üye hiç yazılmadı | `CS0534`: does not implement inherited abstract member |
| `override` sözcüğü unutuldu | `CS0114` uyarısı ve `CS0534` ([Soyut sınıf](./abstract-class) sayfasında gösterildi) |
| Parametre listesi farklı | `CS0115`: no suitable method found to override, ardından `CS0534` |
| Dönüş türü farklı (`int` yerine `decimal`) | `CS0508`: return type must be 'int' to match overridden member 'Odeme.Komisyon()' |

## Ara soyut sınıflar

Somut sınıfın her eksiği kendisinin tamamlaması gerekmez. Bir soyut üyeyi aradaki bir sınıf tamamlayabilir; o sınıf da hala eksikse `abstract` kalır. Kartla yapılan bütün ödemelerde kanal aynıdır, komisyon ise kart türüne göre değişir:

```csharp
Odeme kart = new KrediKartiOdemesi(500);
Odeme banka = new BankaKartiOdemesi(500);
Console.WriteLine(kart.Makbuz());
Console.WriteLine(banka.Makbuz());

abstract class Odeme(int tutar)
{
    public int Tutar { get; } = tutar;

    public abstract string Kanal { get; }

    public abstract int Komisyon();

    public string Makbuz() => $"{Kanal}: {Tutar} TL + {Komisyon()} TL komisyon";
}

abstract class KartOdemesi(int tutar) : Odeme(tutar)
{
    public override string Kanal => $"Kart ({GetType().Name})";
}

class KrediKartiOdemesi(int tutar) : KartOdemesi(tutar)
{
    public override int Komisyon() => Tutar * 2 / 100;
}

class BankaKartiOdemesi(int tutar) : KartOdemesi(tutar)
{
    public override int Komisyon() => 0;
}
```

```text
Kart (KrediKartiOdemesi): 500 TL + 10 TL komisyon
Kart (BankaKartiOdemesi): 500 TL + 0 TL komisyon
```

- `KartOdemesi`, `Kanal`'ı tamamladı ama `Komisyon()`'u tamamlamadı. Bu yüzden `abstract` kalmak zorunda; `abstract` sözcüğünü silerseniz bu sınıf için CS0534 alırsınız.
- `KrediKartiOdemesi` ve `BankaKartiOdemesi` yalnızca `Komisyon()`'u yazdı; `Kanal`'ı `KartOdemesi`'nden devraldılar. Somut olmak için gereken, zincirin tamamında hiçbir soyut üyenin açıkta kalmamasıdır. Her şeyi son sınıfın yazması gerekmez.
- `GetType().Name`, `KartOdemesi`'nin içinde yazılmış olsa da nesnenin gerçek türünü verdi: `KrediKartiOdemesi` ve `BankaKartiOdemesi`.

<OopConcreteClassCompletionDiagram />

::: warning Ara katmanları çoğaltmayın
Her ara soyut sınıf, kodu okuyan kişinin zinciri bir kat daha dolaşmasını gerektirir. [OOP'nin dezavantajları](../01-introduction/disadvantages#_2-derin-kalıtım-zincirleri) sayfasındaki dört katlı kuş zinciri bunun bedelini gösterdi. Ara sınıf yazmaya ancak gerçekten paylaşılan bir kod taşıyorsa değer; buradaki `KartOdemesi` bütün kartların ortak `Kanal` bilgisini taşıyor.
:::

## Somut sınıfa bağımlılığın maliyeti

Bir sınıf başka bir sınıfın nesnesini kullanacaksa iki yoldan birini seçer: Ya o nesneyi kendisi `new` ile üretir ya da dışarıdan alır. Birinci yolda kullanılan sınıf, somut bir sınıf olarak koda kazınır. Siparişi onaylayınca müşteriye e-posta gönderen bir servis düşünün:

```csharp
var servis = new SiparisServisi();
servis.Onayla("Ayşe", 1250);

class SiparisServisi
{
    private readonly SmtpGonderici _gonderici = new();

    public void Onayla(string musteri, int tutar)
    {
        // Sipariş kaydedilir, stok düşülür...
        _gonderici.Gonder(musteri, $"Siparişiniz onaylandı: {tutar} TL");
    }
}

class SmtpGonderici
{
    public void Gonder(string alici, string mesaj) =>
        Console.WriteLine($"[smtp.sirket.com] {alici} <- {mesaj}");
}
```

```text
[smtp.sirket.com] Ayşe <- Siparişiniz onaylandı: 1250 TL
```

Program çalışıyor. Ama `private readonly SmtpGonderici _gonderici = new();` satırı üç şeyi kalıcı olarak sabitledi:

- **Test.** `Onayla`'yı deneyen her test, gerçek bir e-posta sunucusuna bağlanır. Örnekte göndericinin yaptığı tek şey ekrana yazmaktı; gerçek bir SMTP istemcisi ağa çıkardı. Teste sahte bir gönderici koymanın yolu yoktur.
- **Değişiklik.** SMS'e ya da başka bir e-posta servisine geçmek, `SiparisServisi`'nin kendi kodunu değiştirmeyi gerektirir.
- **Gizli bağımlılık.** `new SiparisServisi()` yazan kişi, bu nesnenin bir e-posta sunucusuna ihtiyaç duyduğunu yapıcıya bakarak göremez. Microsoft'un mimari ilkeler belgesi buna açık bağımlılıklar ilkesi (**Explicit Dependencies Principle**) adını verir: Sınıflar doğru çalışmak için ihtiyaç duydukları işbirlikçileri açıkça, örneğin yapıcı parametresiyle istemelidir. Belgeye göre bunu yapmayan bir sınıf, kendisini kullananlara karşı "dürüst" değildir.

Çözüm, servisin somut sınıf yerine bir soyutlamayı tanıması ve göndericiyi dışarıdan almasıdır:

```csharp
var gercek = new SiparisServisi(new SmtpGonderici());
gercek.Onayla("Ayşe", 1250);

var sahte = new SahteGonderici();
var testteki = new SiparisServisi(sahte);
testteki.Onayla("Deneme", 10);
Console.WriteLine($"Sahte gönderici {sahte.Mesajlar.Count} mesaj yakaladı: {sahte.Mesajlar[0]}");

class SiparisServisi(EpostaGonderici gonderici)
{
    public void Onayla(string musteri, int tutar)
    {
        gonderici.Gonder(musteri, $"Siparişiniz onaylandı: {tutar} TL");
    }
}

abstract class EpostaGonderici
{
    public abstract void Gonder(string alici, string mesaj);
}

class SmtpGonderici : EpostaGonderici
{
    public override void Gonder(string alici, string mesaj) =>
        Console.WriteLine($"[smtp.sirket.com] {alici} <- {mesaj}");
}

class SahteGonderici : EpostaGonderici
{
    public List<string> Mesajlar { get; } = [];

    public override void Gonder(string alici, string mesaj) => Mesajlar.Add($"{alici} <- {mesaj}");
}
```

```text
[smtp.sirket.com] Ayşe <- Siparişiniz onaylandı: 1250 TL
Sahte gönderici 1 mesaj yakaladı: Deneme <- Siparişiniz onaylandı: 10 TL
```

- `SiparisServisi` artık somut bir sınıfı değil, soyut `EpostaGonderici`'yi tanıyor. Göndericiyi birincil yapıcısından alıyor; hangi göndericinin kullanılacağına onu oluşturan kod karar veriyor.
- Gerçek programda `SmtpGonderici`, testte `SahteGonderici` verildi. Sahte gönderici hiçbir yere bağlanmaz, mesajları yalnızca bir listede biriktirir. `SiparisServisi`'nin tek satırı değişmedi.
- .NET'te bu iş için çoğunlukla soyut sınıf yerine arayüz kullanılır. [Nesne bileşimi](../02-core-concepts/object-composition#parcayı-arayuzle-degistirilebilir-kılmak) sayfasındaki `IBildirimKanali` örneği aynı fikri bir arayüzle gösterdi. Fikir ikisinde de aynıdır: Bağımlılık somut sınıfa değil, sözleşmeye kurulur.

<OopConcreteClassDependencyDiagram />

Bağımlılığın yönünü somut sınıftan soyutlamaya çevirme fikrinin adı Bağımlılığın Tersine Çevrilmesi İlkesi'dir (**Dependency Inversion Principle**). Microsoft'un aynı belgesi, bu ilkeyi uygulayan uygulamaların daha kolay test edilebildiğini ve değiştirilebildiğini söyler. İlke SOLID bölümünde (Bölüm 16) ayrıntılı ele alınacak.

::: tip Akılda tutun
Bir sınıf, dış dünyaya dokunan (ağ, disk, veritabanı, saat) bir işbirlikçiyi kendi içinde `new` ile üretiyorsa onu test etmek ve değiştirmek zorlaşır. Böyle işbirlikçileri yapıcıdan isteyin ve türlerini bir soyutlama olarak yazın.
:::

## Somut sınıf ne zaman tam doğru seçimdir?

Önceki bölümün dersini her sınıfa uygulamak ters yönde bir hatadır. Birçok sınıfın arkasına soyutlama koymak için hiçbir sebep yoktur ve onlara doğrudan, `new` ile bağlanmak tam doğru seçimdir:

- **Değer nesneleri.** `Para`, `DateTime`, `string`, `Uri` gibi türlerin davranışı yalnızca kendi verilerine bağlıdır; aynı girdi her zaman aynı sonucu verir. Bir testte onların "sahtesini" kullanmanın anlamı yoktur, çünkü gerçekleri zaten hızlı ve öngörülebilirdir. Değer nesneleri [Kimlik](../02-core-concepts/identity#varlıklar-ve-deger-nesneleri) sayfasında tanıtıldı.
- **Basit varlıklar ve koleksiyonlar.** `Siparis`, `Ders` ya da `List<T>` bellekte çalışır ve dış dünyaya dokunmaz.
- **Tek bir uygulaması olan iş kuralları.** Komisyon hesaplayan, tarih aralığı karşılaştıran ya da bir listeyi süzen bir sınıfın ikinci bir uygulaması yoksa ve olması da beklenmiyorsa, arkasına bir soyut sınıf koymak yalnızca bir kat ekler.

Bir sipariş, kalemleri ve parası, hepsi somut sınıflarla:

```csharp
var siparis = new Siparis();
siparis.Ekle(new SiparisKalemi("Kalem", new Para(15), 4));
siparis.Ekle(new SiparisKalemi("Defter", new Para(40), 2));
Console.WriteLine($"Toplam: {siparis.Toplam}");

record Para(int Tutar)
{
    public Para Topla(Para diger) => new(Tutar + diger.Tutar);
    public Para Carp(int adet) => new(Tutar * adet);
    public override string ToString() => $"{Tutar} TL";
}

record SiparisKalemi(string Urun, Para BirimFiyat, int Adet)
{
    public Para Tutar => BirimFiyat.Carp(Adet);
}

sealed class Siparis
{
    private readonly List<SiparisKalemi> _kalemler = [];

    public Para Toplam => _kalemler.Aggregate(new Para(0), (toplam, kalem) => toplam.Topla(kalem.Tutar));

    public void Ekle(SiparisKalemi kalem) => _kalemler.Add(kalem);
}
```

```text
Toplam: 140 TL
```

`Para` ve `SiparisKalemi`, C# 9 ile gelen kayıt (`record`) türleridir; [Sınıf tabanlı programlama](../01-introduction/class-based-programming#c-ta-class-struct-ve-record) sayfasında tanıtıldılar. `Aggregate`, listedeki kalem tutarlarını sıfır liradan başlayarak tek tek toplar. `Siparis`; `Para`'yı, `SiparisKalemi`'ni ve `List<SiparisKalemi>`'yi doğrudan kullanıyor ve bunda hiçbir sakınca yok: Üçü de bellekte çalışır, sonucu her seferinde aynıdır. `Siparis`'i test etmek için onu oluşturup birkaç kalem eklemek yeterlidir. `Para` için bir soyut sınıf ya da arayüz yazmak, okuyana ek bir kat ve ek bir dosya getirir, karşılığında hiçbir esneklik vermez. `Siparis`'in `sealed` olması da bilinçli bir seçimdir: Türetilmek üzere tasarlanmayan somut bir sınıfı mühürlemek, [Mühürlü sınıf](./sealed-class) sayfasında anlatılan bir alışkanlıktır.

Karar için üç soru yeterlidir:

| Soru | Cevap evetse | Örnek |
| --- | --- | --- |
| İşbirlikçi ağa, diske, veritabanına ya da saate dokunuyor mu? | Bir soyutlamaya bağlanın, nesneyi dışarıdan alın | `EpostaGonderici`; saat için [Statik metotlar](./static-methods) |
| Birden çok uygulaması var mı, yakında olacak mı? | Bir soyutlamaya bağlanın | `Odeme` türleri |
| Yalnızca bellekteki veriyle mi çalışıyor ve tek bir uygulaması mı var? | Somut sınıfı doğrudan kullanın | `Para`, `List<T>`, `Siparis` |

::: warning Her sınıfa bir soyutlama
"Somut sınıflara bağlanmak kötüdür" cümlesini kural haline getirmek, tek uygulaması olan yüzlerce arayüz ve soyut sınıf üretir. Her değişiklik iki dosyaya dokunur, kodu okuyan kişi her çağrıda "bunun gerçek uygulaması hangisi?" diye aramak zorunda kalır. [OOP'nin dezavantajları](../01-introduction/disadvantages#_1-fazla-soyutlama-ve-toren-kodu) sayfasındaki "fazla soyutlama ve tören kodu" başlığı bu tuzağı anlattı. Soyutlamayı, gerçekten değişebilen ya da dış dünyaya dokunan işbirlikçiler için kullanın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| somut sınıf | concrete class | Bütün üyeleri tamamlanmış, `new` ile örneklenebilen sınıf. |
| soyut sınıf | abstract class | Doğrudan örneklenemeyen, eksik üyeler bırakabilen sınıf. |
| ara soyut sınıf | intermediate abstract class | Bazı soyut üyeleri tamamlayan ama kendisi hala soyut olan sınıf. |
| okuma erişimcisi | getter | Bir özelliğin değerini döndüren `get` bloğu. |
| birincil yapıcı | primary constructor | Parametreleri sınıf adının yanına yazılan yapıcı (C# 12). |
| işbirlikçi | collaborator | Bir sınıfın işini yapmak için kullandığı başka bir nesne. |
| bağımlılık | dependency | Bir sınıfın çalışmak için ihtiyaç duyduğu başka bir sınıf ya da nesne. |
| açık bağımlılıklar ilkesi | Explicit Dependencies Principle | Sınıfların işbirlikçilerini açıkça, örneğin yapıcı parametresiyle istemesi. |
| bağımlılığın tersine çevrilmesi | dependency inversion | Bağımlılığı somut uygulamaya değil, soyutlamaya kurmak. |
| değer nesnesi | value object | Kimliği değil yalnızca değeri önemli olan nesne (`Para`, `DateTime`). |

## Özet

::: tip Özet
- Somut sınıf `abstract` değildir, açıkta soyut üyesi yoktur ve `new` ile örneklenebilir. Programlardaki sınıfların çoğu somuttur; kök sınıf `object` de somuttur.
- Mühürlü bir sınıf her zaman somuttur. Statik bir sınıf ise ne örneklenebilir ne türetilebilir; çalışma zamanı onu hem soyut hem mühürlü görür.
- Soyut bir sınıftan türeyen somut sınıf, devraldığı bütün soyut üyeleri tamamlamak zorundadır. Her eksik üye için ayrı bir CS0534 gelir; imza tutmazsa CS0115 ya da CS0508 eklenir.
- Soyut üyeleri zincirdeki ara sınıflar paylaşarak tamamlayabilir. Bir sınıf hala eksikse `abstract` kalmak zorundadır.
- Dış dünyaya dokunan bir işbirlikçiyi sınıfın içinde `new` ile üretmek testi ve değişikliği zorlaştırır. Böyle işbirlikçileri bir soyutlama türüyle yapıcıdan isteyin.
- Değer nesneleri, basit varlıklar, koleksiyonlar ve tek uygulamalı iş kuralları için somut sınıfa doğrudan bağlanmak doğru seçimdir. Her sınıfa soyutlama eklemek yalnızca tören kodu üretir.
:::

## Kaynaklar

- [Microsoft Learn: abstract (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/abstract)
- [Microsoft Learn: C# language specification, Classes](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/classes)
- [Microsoft Learn: Tutorial: Introduction to Inheritance](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/inheritance)
- [Microsoft Learn: Abstract Class Design (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/abstract-class)
- [Microsoft Learn: Type.IsAbstract Property](https://learn.microsoft.com/en-us/dotnet/api/system.type.isabstract)
- [Microsoft Learn: Architectural principles](https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
