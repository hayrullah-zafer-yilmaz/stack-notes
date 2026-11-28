---
title: OOP'nin dezavantajları (Disadvantages of OOP)
description: Nesne yönelimli programlamanın zayıf yönleri; fazla soyutlama, derin kalıtım zincirleri, kırılgan taban sınıf sorunu, paylaşılan değiştirilebilir durum, gizli bağımlılıklar, performans maliyeti, nesnelere oturmayan problemler ve her birine karşı alınan önlemler.
---

# OOP'nin dezavantajları (Disadvantages of OOP)

[OOP'nin avantajları](./advantages) sayfası, veriyi ve davranışı nesnelerde birleştirmenin büyük programlara neler kazandırdığını anlattı. Bu sayfa madalyonun öbür yüzüne bakar. OOP'nin zayıf yönlerinin çoğu, aracın kendisinden değil, yanlış yerde ya da ölçüsüz kullanılmasından doğar: gereğinden fazla sınıf, gereğinden derin kalıtım, gereğinden çok paylaşılan veri.

Her dezavantaj aynı düzenle ele alınır: önce sorunu küçük bir C# örneğiyle görürsünüz, sonra pratikte nasıl önlendiğini ve bu önlemin neden işe yaradığını okursunuz. Sınıf, nesne ve dört temel ilke [Nesne yönelimli programlama](./object-oriented-programming) sayfasında tanıtıldı; burada yalnızca gerektiği kadarını hatırlatacağız.

::: info Bu konuda
- Fazla soyutlama ve tören kodu
- Derin kalıtım zincirleri ve yanlış "türüdür" ilişkileri
- Kırılgan taban sınıf sorunu ve "kalıtım yerine bileşim" ilkesi
- Paylaşılan değiştirilebilir durum
- Muz, goril ve orman: gizli bağımlılıklar
- Bellek ve çağrı maliyeti
- Nesnelere iyi oturmayan problemler
:::

## Önce bir ölçü

Bir yöntemin dezavantajı, çoğu zaman güçlü yanının fazlasıdır. Kapsülleme veriyi korur, ama her şeyi bir sınıfa sarmak kodu kalabalıklaştırır. Kalıtım kodu yeniden kullanır, ama her benzerliği kalıtımla kurmak sınıfları birbirine sıkıca bağlar. Bu yüzden aşağıdaki maddeleri "OOP kötüdür" diye değil, "OOP'nin hangi noktada fazla geldiğini nasıl anlarım?" sorusunun cevabı olarak okuyun.

Örnekler C# ile yazıldı. Her birini bir `.cs` dosyasına kaydedip `dotnet run dosya.cs` komutuyla çalıştırabilirsiniz. Ondalıklı sayılar, bilgisayarınızın bölge ayarına göre virgülle (`120,00`) ya da noktayla (`120.00`) yazılır; buradaki çıktılar Türkçe bölge ayarıyla alındı.

## 1. Fazla soyutlama ve tören kodu

**Soyutlama** (**abstraction**), bir şeyin ayrıntılarını gizleyip yalnızca dışarıya gereken yüzünü göstermektir. **Arayüz** (**interface**) ise bir sınıfın hangi metotları sunacağını söyleyen, ama nasıl çalışacağını söylemeyen bir sözleşmedir. İkisi de değişime açık kod yazmanın temel araçlarıdır. Sorun, değişmesi hiç beklenmeyen bir iş için de aynı araçların kullanılmasıyla başlar.

Aşağıdaki program ekrana tek bir satır yazar:

```csharp
IMesajKaynagi kaynak = new MesajKaynagiFabrikasi().Olustur();
IMesajYazici yazici = new KonsolMesajYazici();
var servis = new KarsilamaServisi(kaynak, yazici);
servis.Calistir();

interface IMesajKaynagi
{
    string MesajVer();
}

interface IMesajYazici
{
    void Yaz(string mesaj);
}

class SabitMesajKaynagi : IMesajKaynagi
{
    public string MesajVer() => "Merhaba, dünya!";
}

class MesajKaynagiFabrikasi
{
    public IMesajKaynagi Olustur() => new SabitMesajKaynagi();
}

class KonsolMesajYazici : IMesajYazici
{
    public void Yaz(string mesaj) => Console.WriteLine(mesaj);
}

class KarsilamaServisi
{
    private readonly IMesajKaynagi _kaynak;
    private readonly IMesajYazici _yazici;

    public KarsilamaServisi(IMesajKaynagi kaynak, IMesajYazici yazici)
    {
        _kaynak = kaynak;
        _yazici = yazici;
    }

    public void Calistir() => _yazici.Yaz(_kaynak.MesajVer());
}
```

```text
Merhaba, dünya!
```

Programda iki arayüz, dört sınıf ve bir **fabrika** (**factory**), yani nesne üretmekle görevli ayrı bir sınıf var. Bunların hepsi, `Console.WriteLine("Merhaba, dünya!");` satırının yaptığı işi yapıyor. Mesajın kaynağı ya da yazılacağı yer hiç değişmeyecekse, bu katmanların her biri okuyucunun izlemesi gereken bir dolambaçtan ibarettir. Gerçek projelerde aynı durum, tek bir uygulaması olan arayüzler ve yalnızca bir başka sınıfı çağıran "yönetici" sınıflar olarak görülür.

İşe yaramayan bu yapı kalıplarına **tören kodu** (**boilerplate**) denir: program bir şey kazanmaz, ama her yeni okuyucu onu anlamak için zaman harcar.

### Nasıl önlenir?

- **Soyutlamayı ikinci ihtiyaçta kurun.** Bir arayüzü, ikinci bir uygulama gerçekten ortaya çıktığında (örneğin konsol yerine dosyaya da yazmak gerektiğinde) eklemek, onu "belki lazım olur" diye baştan kurmaktan ucuzdur. Değişim geldiğinde nereye esneklik gerektiğini artık bilirsiniz.
- **Dilin kısa yollarını kullanın.** C# 9 (2020) ile gelen **üst düzey deyimler** (**top-level statements**), küçük bir program için `Program` sınıfı ve `Main` metodu yazma zorunluluğunu kaldırdı. Aynı sürümdeki `record` türleri de veri taşıyan sınıflar için eşitlik ve yazdırma kodunu derleyiciye bırakır. Bu araçlar törenin dilden gelen kısmını azaltır.

::: tip Akılda tutun
Her arayüz ve her ara sınıf, bir değişim ihtimaline verilmiş bir cevaptır. Ortada bir değişim yoksa, soyutlama yalnızca okuma maliyetidir.
:::

## 2. Derin kalıtım zincirleri

**Kalıtım** (**inheritance**), bir sınıfın başka bir sınıfın alanlarını ve metotlarını devralmasıdır. Devralınan sınıfa **taban sınıf** (**base class**), devralana **türetilmiş sınıf** (**derived class**) denir. Bir metot taban sınıfta `virtual` ile işaretlenirse, türetilmiş sınıf onu `override` ile yeniden yazabilir.

### Zincirdeki her halka okuma yükü getirir

Aşağıda dört katlı bir zincir var. `Serce` sınıfının kendisi tek satır, ama davranışı dört sınıfa dağılmış durumda:

```csharp
var serce = new Serce();
Console.WriteLine(serce.Tanit());
Console.WriteLine(serce.Hareket());

class Canli
{
    public virtual string Tanit() => $"{Ad()} ({Beslen()})";
    public virtual string Ad() => "canlı";
    public virtual string Beslen() => "besleniyor";
}

class Hayvan : Canli
{
    public override string Ad() => "hayvan";
    public virtual string Hareket() => "yürüyor";
}

class Kus : Hayvan
{
    public override string Hareket() => "uçuyor";
    public override string Beslen() => "tohum yiyor";
}

class Serce : Kus
{
    public override string Ad() => "serçe";
}
```

```text
serçe (tohum yiyor)
uçuyor
```

`serce.Tanit()` çağrısının sonucunu kodu çalıştırmadan bulmaya çalışın. `Tanit` metodu `Canli` sınıfında yazılı, ama içinde çağırdığı `Ad()` `Serce`'den, `Beslen()` ise `Kus`'tan geliyor. Tek bir satırı anlamak için zinciri yukarı ve aşağı dolaşmanız gerekir. Gerçek projelerde bu zincirler beş altı kata ulaşabilir ve her kat ayrı bir dosyadadır.

### Yanlış "türüdür" ilişkisi

Kalıtım, "her `Serce` bir `Kus`'tur" gibi bir **"türüdür" ilişkisi** (**is-a relationship**) kurar. Bu ilişki gerçek dünyada doğru görünüp kodda yanlış çıkabilir. Kuşların uçtuğunu varsayan bir taban sınıf, penguen eklendiği gün sorun çıkarır:

```csharp
List<Kus> kuslar = [new Serce(), new Penguen()];

foreach (var kus in kuslar)
{
    Console.WriteLine(kus.Uc());
}

class Kus
{
    public virtual string Uc() => $"{GetType().Name} uçuyor";
}

class Serce : Kus { }

class Penguen : Kus
{
    public override string Uc() => throw new NotSupportedException("Penguenler uçamaz.");
}
```

```text
Serce uçuyor
Unhandled exception. System.NotSupportedException: Penguenler uçamaz.
   at Penguen.Uc() in ...
```

`List<Kus>` yazan kod, listedeki her kuşun `Uc()` metodunu güvenle çağırabileceğini varsayar; taban sınıf bunu vaat etmiştir. `Penguen` ise bu vaadi bozar ve program çalışırken çöker. Derleyici burada hiçbir uyarı vermez, çünkü kod tip kurallarına uygundur. Sorun tasarımdadır: "uçabilmek" bütün kuşların ortak özelliği değildir.

### Nasıl önlenir?

Yetenekleri taban sınıfa değil, küçük arayüzlere koyun. Her sınıf yalnızca gerçekten sahip olduğu yeteneklerin arayüzünü uygular:

```csharp
List<Kus> kuslar = [new Serce(), new Penguen()];

foreach (var ucan in kuslar.OfType<IUcabilen>())
{
    Console.WriteLine(ucan.Uc());
}

foreach (var yuzen in kuslar.OfType<IYuzebilen>())
{
    Console.WriteLine(yuzen.Yuz());
}

interface IUcabilen
{
    string Uc();
}

interface IYuzebilen
{
    string Yuz();
}

abstract class Kus
{
    public string Ad => GetType().Name;
}

class Serce : Kus, IUcabilen
{
    public string Uc() => $"{Ad} uçuyor";
}

class Penguen : Kus, IYuzebilen
{
    public string Yuz() => $"{Ad} yüzüyor";
}
```

```text
Serce uçuyor
Penguen yüzüyor
```

`Kus` artık yalnızca bütün kuşlarda gerçekten ortak olanı (adı) taşıyor. `kuslar.OfType<IUcabilen>()` listeden yalnızca uçabilenleri seçer; `Penguen` bu listeye hiç girmediği için `Uc()` çağrısı onunla karşılaşamaz. Hata, çalışma anında patlamak yerine tasarımın içinde imkansız hale gelir. C#'ta bir sınıf yalnızca bir taban sınıftan türeyebilir, ama istediği kadar arayüz uygulayabilir; bu da yetenekleri arayüzlerle anlatmayı doğal kılar.

::: tip Akılda tutun
Kalıtım zincirini sığ tutun. Bir taban sınıf, bütün alt sınıfların gerçekten yerine getirebileceği şeyleri vaat etmelidir; geri kalan yetenekler arayüzlere gider.
:::

## 3. Kırılgan taban sınıf sorunu

Kalıtımın daha sinsi bir yan etkisi vardır: Türetilmiş sınıf, taban sınıfın yalnızca **ne yaptığına** değil, **nasıl yaptığına** da bağımlı hale gelebilir. Taban sınıfta yapılan, kendi başına tamamen güvenli görünen bir değişiklik, türetilmiş sınıfı bozabilir. Buna **kırılgan taban sınıf sorunu** (**fragile base class problem**) denir. Sorunun can sıkıcı yanı, değişikliğin güvenli olup olmadığının yalnızca taban sınıfa bakarak anlaşılamamasıdır.

Bir alışveriş sepeti ve sepete eklenen ürünleri sayan bir alt sınıf düşünün:

```csharp
var sepet = new SayacliSepet();
sepet.HepsiniEkle(["kalem", "defter", "silgi"]);
Console.WriteLine($"Sepetteki ürün: {sepet.Adet}");
Console.WriteLine($"Sayaç:          {sepet.EklenenSayisi}");

class Sepet
{
    private readonly List<string> _urunler = [];

    public int Adet => _urunler.Count;

    public virtual void Ekle(string urun) => _urunler.Add(urun);

    public virtual void HepsiniEkle(IEnumerable<string> yeniUrunler)
    {
        _urunler.AddRange(yeniUrunler);
    }
}

class SayacliSepet : Sepet
{
    public int EklenenSayisi { get; private set; }

    public override void Ekle(string urun)
    {
        EklenenSayisi++;
        base.Ekle(urun);
    }

    public override void HepsiniEkle(IEnumerable<string> yeniUrunler)
    {
        EklenenSayisi += yeniUrunler.Count();
        base.HepsiniEkle(yeniUrunler);
    }
}
```

```text
Sepetteki ürün: 3
Sayaç:          3
```

`SayacliSepet` iki metodu da yeniden yazar: Önce sayacı artırır, sonra `base.` ile taban sınıfın asıl işi yapan metodunu çağırır. Üç ürün eklendi, sayaç da 3 diyor. Her şey doğru.

Aylar sonra `Sepet` sınıfının sahibi, `HepsiniEkle` metodunu sadeleştirmeye karar verir. Ürünleri listeye doğrudan eklemek yerine her biri için `Ekle` metodunu çağırır; böylece ileride `Ekle`'ye konacak bir kontrol, toplu eklemede de çalışacaktır. Değişiklik taban sınıfın kendi içinde tamamen mantıklıdır:

```csharp
public virtual void HepsiniEkle(IEnumerable<string> yeniUrunler)
{
    foreach (var urun in yeniUrunler)
    {
        Ekle(urun);
    }
}
```

`SayacliSepet`'e hiç dokunulmadı. Aynı program şimdi şunu yazar:

```text
Sepetteki ürün: 3
Sayaç:          6
```

Ne oldu? `SayacliSepet.HepsiniEkle` sayacı 3 artırıp taban sınıfın metodunu çağırıyor. Taban sınıfın yeni hali her ürün için `Ekle` çağırıyor. `Ekle` `virtual` olduğu için çağrı, taban sınıfın kendi `Ekle`'sine değil, `SayacliSepet`'in yeniden yazdığı `Ekle`'ye gider ve o da sayacı her ürün için bir kez daha artırır. Sonuçta her ürün iki kez sayılır.

<OopFragileBaseClassDiagram />

Alt sınıf, taban sınıfın `HepsiniEkle` içinde `Ekle`'yi **çağırmadığı** bilgisine sessizce dayanıyordu. Bu bilgi hiçbir yerde yazılı değildi, bu yüzden değiştirildiğinde kimse fark etmedi. Taban sınıf bir kütüphanenin parçasıysa ve alt sınıfı başka bir ekip yazdıysa, sorunun kaynağını bulmak saatler alabilir.

### Nasıl önlenir: kalıtım yerine bileşim

1994'te yayımlanan ve yazarları "Dörtlü Çete" (**Gang of Four**) diye anılan *Design Patterns* kitabı (Gamma, Helm, Johnson, Vlissides) bu soruna karşı bir ilke önerir: "Favor object composition over class inheritance", yani **sınıf kalıtımı yerine nesne bileşimini tercih edin**. **Bileşim** (**composition**), bir nesnenin başka bir nesneyi devralmak yerine içinde bir alan olarak tutması ve işin bir kısmını ona devretmesidir.

```csharp
var sepet = new SayacliSepet();
sepet.HepsiniEkle(["kalem", "defter", "silgi"]);
Console.WriteLine($"Sepetteki ürün: {sepet.Adet}");
Console.WriteLine($"Sayaç:          {sepet.EklenenSayisi}");

sealed class Sepet
{
    private readonly List<string> _urunler = [];

    public int Adet => _urunler.Count;

    public void Ekle(string urun) => _urunler.Add(urun);

    public void HepsiniEkle(IEnumerable<string> yeniUrunler)
    {
        foreach (var urun in yeniUrunler)
        {
            Ekle(urun);
        }
    }
}

class SayacliSepet
{
    private readonly Sepet _sepet = new();

    public int EklenenSayisi { get; private set; }
    public int Adet => _sepet.Adet;

    public void Ekle(string urun)
    {
        EklenenSayisi++;
        _sepet.Ekle(urun);
    }

    public void HepsiniEkle(IEnumerable<string> yeniUrunler)
    {
        var liste = yeniUrunler.ToList();
        EklenenSayisi += liste.Count;
        _sepet.HepsiniEkle(liste);
    }
}
```

```text
Sepetteki ürün: 3
Sayaç:          3
```

`Sepet`'in "sorunlu" yeni hali aynen duruyor, ama sonuç yine doğru. Neden?

- `SayacliSepet` artık `Sepet`'ten türemiyor; içinde `_sepet` adlı bir alan olarak bir `Sepet` nesnesi tutuyor. `Sepet` kendi içinde `Ekle`'yi çağırdığında, bu çağrı `Sepet`'in kendi `Ekle`'sine gider. Araya girebilecek bir `override` yoktur.
- `sealed` sözcüğü, `Sepet`'ten başka bir sınıfın türetilmesini yasaklar. Metotlar da `virtual` değildir. C#'ta metotlar varsayılan olarak `virtual` değildir; bir metodu yeniden yazılabilir yapmak bilinçli bir karardır.
- `SayacliSepet` yalnızca `Sepet`'in dışarıya açık metotlarını kullanır. `Sepet`'in içi nasıl değişirse değişsin, bu metotların sözü (ürünü ekler, adedi verir) aynı kaldıkça `SayacliSepet` etkilenmez.

Bileşimin bedeli biraz daha fazla koddur: `Adet` gibi dışarıya açmak istediğiniz her özelliği ayrıca yazmanız gerekir. Karşılığında iki sınıf arasındaki bağ, görünmeyen iç ayrıntılardan yazılı bir sözleşmeye iner.

::: warning Kalıtım için tasarlanmamış sınıftan türetmeyin
Bir taban sınıf, hangi metodunun hangi başka metodu çağırdığını belgelemiyorsa, onun `virtual` metotlarını yeniden yazmak, belgelenmemiş bir ayrıntıya bel bağlamaktır. Kendi sınıflarınızda türetilmesini beklemediğiniz sınıfları `sealed` yapın; böylece başkaları bu tuzağa düşemez. .NET'in kod çözümleyicisindeki CA1852 kuralı, dışarıya açık olmayan ve hiç alt sınıfı bulunmayan sınıfları `sealed` yapmanızı önerir.
:::

::: tip Akılda tutun
Kalıtım, alt sınıfı taban sınıfın iç işleyişine bağlar; bileşim ise yalnızca dışarıya açık metotlarına. Kod paylaşmak için önce bileşimi düşünün.
:::

## 4. Paylaşılan değiştirilebilir durum

Bir nesnenin alanlarında o an tuttuğu değerlerin bütününe **durum** (**state**) denir. C#'ta sınıflar **başvuru türüdür** (**reference type**): Bir değişken nesnenin kendisini değil, bellekteki yerini gösteren bir **başvuruyu** (**reference**) tutar. İki değişken aynı nesneyi gösterebilir. Bu, nesnelerin verimli paylaşılmasını sağlar, ama paylaşılan nesne değiştirilebiliyorsa, bir yerdeki değişiklik başka bir yerde beklenmedik biçimde görünür.

```csharp
var varsayilanEtiketler = new List<string> { "yeni" };

var kalem = new Urun("Kalem", varsayilanEtiketler);
var defter = new Urun("Defter", varsayilanEtiketler);

kalem.Etiketler.Add("indirimde");

Console.WriteLine($"Kalem:  {string.Join(", ", kalem.Etiketler)}");
Console.WriteLine($"Defter: {string.Join(", ", defter.Etiketler)}");

class Urun
{
    public string Ad { get; }
    public List<string> Etiketler { get; }

    public Urun(string ad, List<string> etiketler)
    {
        Ad = ad;
        Etiketler = etiketler;
    }
}
```

```text
Kalem:  yeni, indirimde
Defter: yeni, indirimde
```

Yalnızca kaleme "indirimde" etiketi eklendi, ama defter de indirimde görünüyor. Sebep, iki ürünün yapıcıda aynı `List<string>` nesnesini almış olması. `kalem.Etiketler` ile `defter.Etiketler` iki ayrı liste değil, aynı listenin iki adıdır. Üstelik `Etiketler` özelliği listeyi dışarıya olduğu gibi verdiği için, sınıfın dışındaki herhangi bir kod ürünün durumunu sınıfın haberi olmadan değiştirebilir. Bu, kapsüllemenin sızdığı bir noktadır.

Aynı sorun, birden çok **iş parçacığının** (**thread**) aynı nesneyi aynı anda değiştirdiği programlarda daha da büyür: Değişiklikler birbirinin üzerine yazılabilir ve hata her çalıştırmada başka biçimde ortaya çıkar.

### Nasıl önlenir?

Nesne, kendi durumunun tek sahibi olmalıdır. Bunun için dışarıdan gelen koleksiyonu kopyalayın ve dışarıya yalnızca okunabilir bir görünüm verin:

```csharp
var varsayilanEtiketler = new List<string> { "yeni" };

var kalem = new Urun("Kalem", varsayilanEtiketler);
var defter = new Urun("Defter", varsayilanEtiketler);

kalem.EtiketEkle("indirimde");

Console.WriteLine($"Kalem:  {string.Join(", ", kalem.Etiketler)}");
Console.WriteLine($"Defter: {string.Join(", ", defter.Etiketler)}");

class Urun
{
    private readonly List<string> _etiketler;

    public string Ad { get; }
    public IReadOnlyList<string> Etiketler => _etiketler;

    public Urun(string ad, IEnumerable<string> etiketler)
    {
        Ad = ad;
        _etiketler = [.. etiketler];
    }

    public void EtiketEkle(string etiket) => _etiketler.Add(etiket);
}
```

```text
Kalem:  yeni, indirimde
Defter: yeni
```

- `[.. etiketler]` yazımı (C# 12 ile gelen **koleksiyon ifadesi**, **collection expression**), gelen etiketlerden yeni bir liste oluşturur. Her ürünün artık kendi listesi vardır.
- `Etiketler` özelliği `IReadOnlyList<string>` türündedir. Bu türde `Add` metodu yoktur; dışarıdan `kalem.Etiketler.Add("indirimde")` yazmayı denerseniz derleyici durdurur: `error CS1061: 'IReadOnlyList<string>' does not contain a definition for 'Add' ...`
- Değişiklik yalnızca `EtiketEkle` metodundan geçer. İleride "aynı etiket iki kez eklenmesin" gibi bir kural gerekirse, onu koyacağınız tek bir yer vardır.

Daha da güçlü bir yol, durumu hiç değiştirmemektir. **Değişmezlik** (**immutability**), bir nesne oluşturulduktan sonra durumunun değişmemesidir; değişiklik gerektiğinde yeni bir nesne üretilir. [Fonksiyonel programlama](./functional-programming) bu fikri temel alır ve C#'taki `record` türleri bunu kolaylaştırır.

::: warning Okunabilir görünüm, kopya değildir
`IReadOnlyList<string>` yalnızca derleyiciye "bu listeyi değiştirmeyeceğim" sözü verir. Arkadaki nesne hala bir `List<string>`'tir ve kararlı bir kod onu dönüştürüp (`(List<string>)kalem.Etiketler`) değiştirebilir. Bunu da engellemeniz gerekiyorsa, dışarıya `etiketler.AsReadOnly()` ile oluşturulan bir sarmalayıcı ya da bir kopya verin.
:::

::: tip Akılda tutun
Bir nesne, içindeki koleksiyonları dışarıyla paylaşmamalı. Girerken kopyalayın, çıkarken salt okunur verin, değişikliği bir metottan geçirin.
:::

## 5. Muz, goril ve orman

Erlang dilinin yaratıcılarından Joe Armstrong, Peter Seibel'in programcılarla yaptığı söyleşileri topladığı *Coders at Work* (2009) kitabında, nesne yönelimli dillerde yeniden kullanımın zorluğunu şöyle anlatır:

> "You wanted a banana but what you got was a gorilla holding the banana and the entire jungle."
>
> (Bir muz istediniz, ama elinize muzu tutan bir goril ve bütün orman geçti.)

Armstrong'un söylemek istediği şudur: Nesneler, yanlarında örtük bir çevre taşır. Bir nesneyi kullanmak istediğinizde, onun alanlarında tuttuğu öbür nesneleri, onların da tuttuklarını almak zorunda kalırsınız. Basit bir hesaplama için bütün bir sistemi ayağa kaldırmanız gerekir.

```csharp
var hesaplayici = new FaturaHesaplayici(new Veritabani("muhasebe-sunucusu"), new EpostaGonderici());
Console.WriteLine(hesaplayici.KdvliTutar(100m));

class Veritabani
{
    public Veritabani(string sunucu) => Console.WriteLine($"Veritabanına bağlanılıyor: {sunucu}");
    public decimal KdvOrani() => 0.20m;
}

class EpostaGonderici
{
    public EpostaGonderici() => Console.WriteLine("E-posta sunucusuna bağlanılıyor...");
    public void Gonder(string alici, string metin) => Console.WriteLine($"{alici} adresine gönderildi");
}

class FaturaHesaplayici
{
    private readonly Veritabani _veritabani;
    private readonly EpostaGonderici _eposta;

    public FaturaHesaplayici(Veritabani veritabani, EpostaGonderici eposta)
    {
        _veritabani = veritabani;
        _eposta = eposta;
    }

    public decimal KdvliTutar(decimal tutar) => tutar * (1 + _veritabani.KdvOrani());

    public void FaturayiGonder(string alici, decimal tutar) =>
        _eposta.Gonder(alici, $"Tutar: {KdvliTutar(tutar)}");
}
```

```text
Veritabanına bağlanılıyor: muhasebe-sunucusu
E-posta sunucusuna bağlanılıyor...
120,00
```

İstediğimiz şey bir çarpmaydı: 100 TL'nin yüzde 20 KDV'li hali. Bunu almak için bir veritabanı bağlantısı ve bir e-posta bağlantısı kurmak zorunda kaldık, çünkü `FaturaHesaplayici`'nin yapıcısı ikisini de istiyor. Bu metodu test etmek isteyen biri de aynı ormanı kurmalıdır. Muz `KdvliTutar`, goril `FaturaHesaplayici`, orman da onun bağımlı olduğu her şeydir.

<OopBananaJungleDiagram />

### Nasıl önlenir?

Hesaplamayı, ihtiyaç duyduğu her şeyi parametre olarak alan küçük bir fonksiyona ayırın:

```csharp
Console.WriteLine(Fatura.KdvliTutar(100m, 0.20m));
Console.WriteLine(Fatura.KdvliTutar(250m, 0.10m));

static class Fatura
{
    public static decimal KdvliTutar(decimal tutar, decimal kdvOrani) => tutar * (1 + kdvOrani);
}
```

```text
120,00
275,00
```

`KdvliTutar` artık hiçbir nesneye bağlı değildir. Aynı girdiye her zaman aynı sonucu verir ve dış dünyada hiçbir şeyi değiştirmez; böyle fonksiyonlara **saf fonksiyon** (**pure function**) denir. Oranı veritabanından okumak, sonucu e-postayla göndermek gibi işler yine nesnelerde kalabilir, ama hesaplamanın kendisi tek başına kullanılabilir ve test edilebilir hale gelir.

Nesneler arasında bağımlılık gerçekten gerekiyorsa da, somut sınıfları değil küçük arayüzleri isteyin. `FaturaHesaplayici` yalnızca "bana KDV oranını ver" diyen bir arayüze bağlansaydı, test sırasında ona sabit bir oran döndüren küçük bir nesne verilebilirdi.

::: tip Akılda tutun
Bir nesne yalnızca gerçekten kullandığı şeylere bağlı olmalı. Hesaplamaları saf fonksiyonlara ayırmak, muzu gorilden kurtarmanın en kısa yoludur.
:::

## 6. Bellek ve çağrı maliyeti

OOP'nin bir performans bedeli vardır, ama bu bedel çoğu programda küçüktür ve iyi bilinen yerlerde yoğunlaşır. İki kaynağı vardır.

### Her nesne ayrı bir bellek ayırmasıdır

.NET'te bir `class` nesnesi, **yığın bellek** (**heap**) adı verilen bölgede oluşturulur ve artık kullanılmadığında **çöp toplayıcı** (**garbage collector**) tarafından temizlenir. Her nesnenin, verisinin yanında çalışma zamanının kullandığı küçük bir başlığı vardır. Milyonlarca küçük nesne, hem bu başlıklar yüzünden daha çok bellek tutar hem de çöp toplayıcıya daha çok iş çıkarır.

`struct` ise bir **değer türüdür** (**value type**): Bir `struct` dizisi, değerlerin kendisini yan yana tutar. Aşağıdaki program, bir milyon noktayı önce `class`, sonra `struct` olarak oluşturur ve her seferinde ayrılan belleği ölçer:

```csharp
const int adet = 1_000_000;

long once = GC.GetAllocatedBytesForCurrentThread();
var siniflar = new NoktaSinif[adet];
for (int i = 0; i < adet; i++)
{
    siniflar[i] = new NoktaSinif(i, i);
}
long sinifBayt = GC.GetAllocatedBytesForCurrentThread() - once;

once = GC.GetAllocatedBytesForCurrentThread();
var yapilar = new NoktaYapi[adet];
for (int i = 0; i < adet; i++)
{
    yapilar[i] = new NoktaYapi(i, i);
}
long yapiBayt = GC.GetAllocatedBytesForCurrentThread() - once;

Console.WriteLine($"class : {sinifBayt / 1_000_000} MB, {adet + 1} ayrı nesne");
Console.WriteLine($"struct: {yapiBayt / 1_000_000} MB, 1 dizi");

class NoktaSinif
{
    public double X;
    public double Y;
    public NoktaSinif(double x, double y) { X = x; Y = y; }
}

struct NoktaYapi
{
    public double X;
    public double Y;
    public NoktaYapi(double x, double y) { X = x; Y = y; }
}
```

```text
class : 40 MB, 1000001 ayrı nesne
struct: 16 MB, 1 dizi
```

`GC.GetAllocatedBytesForCurrentThread()`, o ana kadar ayrılan toplam bellek miktarını verir; iki ölçüm arasındaki fark, aradaki kodun ne kadar bellek ayırdığını gösterir. Veri aynıdır (bir milyon çift `double`, yani 16 MB), ama `class` sürümü bir milyon ayrı nesne ve onları gösteren bir başvuru dizisi oluşturduğu için yaklaşık iki buçuk katı yer tutar. Rakamlar .NET 11 ile 64 bit bir Mac'te alındı; başka bir platformda biraz farklı olabilir, ama oran benzerdir. Microsoft'un tasarım kılavuzu da değer türü dizilerinin ayrılmasının ve temizlenmesinin çok daha ucuz olduğunu, verilerin bellekte yan yana durduğunu (daha iyi **bellek yerelliği**, **locality of reference**) belirtir.

### Sanal çağrılar

`virtual` bir metot çağrıldığında, çalışma zamanı nesnenin gerçek türüne bakıp hangi `override`'ın çalışacağını seçer. Bu seçim, doğrudan bir çağrıya göre küçük bir ek iştir. Sınıf `sealed` ise hiçbir alt sınıf metodu yeniden yazamaz, bu yüzden hangi metodun çalışacağı önceden bellidir. .NET'in CA1852 kuralının belgesi de sınıfları `sealed` yapmanın performansı iyileştirebileceğini söyler. Çoğu programda bu fark ölçülemeyecek kadar küçüktür; ancak saniyede milyonlarca kez çalışan bir döngüde önem kazanabilir.

### Nasıl önlenir?

- **Önce ölçün.** Bir web uygulamasında zamanın büyük kısmı ağda ve veritabanında geçer; birkaç sanal çağrı fark edilmez. Performans için tasarımı değiştirmeden önce, programın gerçekten nerede yavaşladığını bir ölçüm aracıyla bulun.
- **Küçük, kısa ömürlü değerler için `struct` düşünün.** Microsoft'un kılavuzu, tek bir değeri temsil eden (`int` ya da `double` gibi), örnek boyutu 16 bayttan küçük, değişmez ve sık sık başvuru türüne çevrilmeyen türler için `struct` önerir. Geri kalan çoğu tür için `class` doğru seçimdir.
- **Sıcak döngülerde veriyi düz tutun.** Saniyede milyonlarca kez çalışan bir hesaplamada, her öğe için ayrı nesne yerine düz diziler kullanmak hem belleği hem çöp toplayıcının işini azaltır. [Kullanım alanları](./use-cases) sayfası, oyun motorlarının bu yüzden **veri odaklı tasarıma** (**data-oriented design**) yöneldiği örnekleri anlatır.

::: tip Akılda tutun
OOP'nin performans bedeli gerçektir ama çoğunlukla küçüktür ve milyonlarca küçük nesnenin oluşturulduğu yerlerde toplanır. Tasarımı performans için değiştirmeden önce ölçün.
:::

## 7. Nesnelere iyi oturmayan problemler

OOP, dünyayı durumu ve davranışı olan "şeylerle" modeller: hesap, sipariş, düğme, oyuncu. Ama bazı problemler bir şeyden çok bir **dönüşümdür**: Veri girer, birkaç adımdan geçer, sonuç çıkar. Bu tür bir işi sınıfa sığdırmaya çalışmak, adı "-ici" ya da "Yonetici" ile biten ve adımları sırayla çağrılması gereken sınıflar doğurur:

```csharp
var isleyici = new OrtalamaIsleyici();
Console.WriteLine(isleyici.Hesapla());

isleyici.Oku("12\n7\nhata\n20");
isleyici.Ayikla();
Console.WriteLine(isleyici.Hesapla());

class OrtalamaIsleyici
{
    private string _metin = "";
    private List<int> _sayilar = [];

    public void Oku(string icerik) => _metin = icerik;

    public void Ayikla()
    {
        _sayilar = [];
        foreach (var satir in _metin.Split('\n'))
        {
            if (int.TryParse(satir, out var sayi))
            {
                _sayilar.Add(sayi);
            }
        }
    }

    public double Hesapla() => _sayilar.Average();
}
```

```text
Unhandled exception. System.InvalidOperationException: Sequence contains no elements
   at System.Linq.ThrowHelper.ThrowNoElementsException()
   ...
   at OrtalamaIsleyici.Hesapla() in ...
```

Sınıfın üç metodu var ve doğru sonuç için `Oku`, `Ayikla`, `Hesapla` sırasıyla çağrılmaları gerekiyor. Program `Hesapla`'yı erken çağırdığı için liste boştur ve `Average` hata verir. Bu sıralama kuralı sınıfın hiçbir yerinde yazılı değildir; onu bilmek kullanan kişiye kalmıştır. Ara sonuçları (metin, sayılar) tutan alanlar da yalnızca adımları birbirine bağlamak için vardır.

Aynı işi tek bir fonksiyon olarak, adımları bir zincir halinde yazabilirsiniz:

```csharp
Console.WriteLine(Ortalama("12\n7\nhata\n20"));

static double Ortalama(string metin) =>
    metin.Split('\n')
         .Where(satir => int.TryParse(satir, out _))
         .Select(int.Parse)
         .Average();
```

```text
13
```

Burada saklanacak bir durum ve unutulacak bir sıra yoktur: Metin satırlara bölünür, sayı olmayanlar elenir, kalanlar sayıya çevrilir ve ortalaması alınır. `Where`, `Select` ve `Average` C#'ın **LINQ** (**Language-Integrated Query**) metotlarıdır; [Bildirimsel programlama](./declarative-programming) sayfasında tanıtıldılar.

Bu, OOP'nin bu tür işlerde yasak olduğu anlamına gelmez. C# zaten iki yolu birlikte kullanmanıza izin verir: Uygulamanın uzun ömürlü parçaları (hesaplar, siparişler) nesne olarak kalırken, içlerindeki veri dönüşümleri fonksiyon zincirleriyle yazılabilir. [OOP ve diğer paradigmaların karşılaştırılması](./paradigm-comparison) sayfası, aynı problemi üç biçimde çözerek bu dengeyi ayrıntılı gösterir.

::: tip Akılda tutun
Probleminiz bir "şey" değil de bir "dönüşüm" gibi görünüyorsa, onu bir sınıfa değil bir fonksiyona yazın. Adımları sırayla çağrılması gereken bir sınıf, çoğu zaman kılık değiştirmiş bir fonksiyondur.
:::

## Toplu bakış

| Dezavantaj | Belirtisi | Önlem |
| --- | --- | --- |
| Fazla soyutlama | Tek uygulaması olan arayüzler, yalnızca başka bir sınıfı çağıran sınıflar | Soyutlamayı ikinci ihtiyaç ortaya çıktığında kurmak |
| Derin kalıtım | Bir metodu anlamak için birkaç dosya dolaşmak, `NotSupportedException` fırlatan `override`'lar | Sığ zincirler, yetenekler için küçük arayüzler |
| Kırılgan taban sınıf | Taban sınıfta yapılan masum bir değişikliğin alt sınıfı bozması | Bileşim, `sealed`, `virtual`'ı bilinçli kullanmak |
| Paylaşılan durum | Bir nesnedeki değişikliğin başka bir nesnede görünmesi | Kopyalamak, salt okunur görünüm, değişmezlik |
| Gizli bağımlılıklar | Basit bir hesap için veritabanı kurmak | Saf fonksiyonlar, küçük arayüzlere bağımlılık |
| Performans | Milyonlarca küçük nesne, yoğun çöp toplama | Ölçmek, küçük değerler için `struct`, düz diziler |
| Kötü oturan problem | Sırayla çağrılması gereken adım metotları | Veri dönüşümlerini fonksiyon zinciriyle yazmak |

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Tören kodu | Boilerplate | Programa bir şey katmadan yalnızca yapı gereği yazılan kod. |
| Fabrika | Factory | Başka nesneleri üretmekle görevli nesne ya da metot. |
| Taban sınıf | Base class | Alanları ve metotları devralınan sınıf. |
| Türetilmiş sınıf | Derived class | Başka bir sınıftan devralan sınıf. |
| "Türüdür" ilişkisi | Is-a relationship | Kalıtımın kurduğu "her `Serce` bir `Kus`'tur" ilişkisi. |
| Kırılgan taban sınıf sorunu | Fragile base class problem | Taban sınıftaki güvenli görünen bir değişikliğin alt sınıfları bozması. |
| Bileşim | Composition | Bir nesnenin başka bir nesneyi alan olarak tutup işi ona devretmesi. |
| Başvuru türü | Reference type | Değişkenin nesnenin kendisini değil, yerini gösteren bir başvuruyu tuttuğu tür (`class`). |
| Değer türü | Value type | Değişkenin değerin kendisini tuttuğu tür (`struct`). |
| Yığın bellek | Heap | `class` nesnelerinin oluşturulduğu, çöp toplayıcının yönettiği bellek bölgesi. |
| Çöp toplayıcı | Garbage collector | Artık kullanılmayan nesnelerin belleğini otomatik geri alan çalışma zamanı parçası. |
| Saf fonksiyon | Pure function | Aynı girdiye hep aynı sonucu veren ve yan etkisi olmayan fonksiyon. |
| Veri odaklı tasarım | Data-oriented design | Programı nesneler yerine verinin bellekteki düzeni etrafında kurmak. |

## Özet

::: tip Özet
- OOP'nin dezavantajlarının çoğu, güçlü yanlarının ölçüsüz kullanılmasından doğar.
- Değişmesi beklenmeyen yerlere kurulan arayüzler ve ara sınıflar tören kodudur; soyutlamayı ikinci ihtiyaçta kurun.
- Derin kalıtım zincirleri okumayı zorlaştırır; yanlış "türüdür" ilişkileri çalışma anında patlayan `override`'lar doğurur. Yetenekleri arayüzlere koyun.
- Kırılgan taban sınıf sorununda alt sınıf, taban sınıfın belgelenmemiş iç işleyişine bağlıdır. *Design Patterns* (1994) kitabının ilkesine uyun: Kalıtım yerine bileşimi tercih edin, türetilmesi beklenmeyen sınıfları `sealed` yapın.
- Paylaşılan değiştirilebilir durum, bir nesnedeki değişikliğin başka yerde görünmesine yol açar. Koleksiyonları kopyalayın, salt okunur verin ya da değişmez türler kullanın.
- Joe Armstrong'un benzetmesiyle, muz isterken goril ve orman gelmesin: Hesaplamaları saf fonksiyonlara ayırın.
- Performans bedeli çoğunlukla küçüktür ve milyonlarca küçük nesnede toplanır; önce ölçün.
- Dönüşüm gibi görünen problemler fonksiyon zincirlerine, uzun ömürlü "şeyler" nesnelere daha iyi oturur.
:::

## Kaynaklar

- [Microsoft Learn: Choosing Between Class and Struct](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/choosing-between-class-and-struct)
- [Microsoft Learn: CA1852: Seal internal types](https://learn.microsoft.com/en-us/dotnet/fundamentals/code-analysis/quality-rules/ca1852)
- [Microsoft Learn: virtual (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/virtual)
- [Microsoft Learn: Object-oriented programming, inheritance (C#)](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/inheritance)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Wikipedia: Design Patterns](https://en.wikipedia.org/wiki/Design_Patterns)
- [Bill Venners (2005): Design Principles from Design Patterns, Erich Gamma ile söyleşi (Artima)](https://www.artima.com/articles/design-principles-from-design-patterns)
- [Wikipedia: Fragile base class](https://en.wikipedia.org/wiki/Fragile_base_class)
- [Wikipedia: Coders at Work](https://en.wikipedia.org/wiki/Coders_at_Work)
- [John D. Cook (2011): You wanted a banana but you got a gorilla holding the banana](https://www.johndcook.com/blog/2011/07/19/you-wanted-banana/)
