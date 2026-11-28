---
title: OOP ve diğer paradigmaların karşılaştırılması (Comparing OOP with Other Paradigms)
description: Aynı alışveriş sepeti problemini prosedürel, fonksiyonel ve nesne yönelimli C# ile çözmek; durumun nerede durduğu, geçersiz veriye karşı koruma, yeni bir indirim türü eklemek, test edilebilirlik ve hangi durumda hangi paradigmanın seçileceği.
---

# OOP ve diğer paradigmaların karşılaştırılması (Comparing OOP with Other Paradigms)

Paradigmaları tanımlarıyla karşılaştırmak kolaydır, ama aradaki fark en iyi aynı problemi farklı biçimlerde çözünce görülür. Bu sayfa tek ve küçük bir problemi, bir alışveriş sepetinin toplamını hesaplamayı, üç kez çözer: prosedürel, fonksiyonel ve nesne yönelimli. Sonra üç çözümü aynı sorularla sınar: Durum nerede duruyor, geçersiz veri nasıl engelleniyor, yeni bir kural geldiğinde nereye dokunuluyor?

Paradigmaların tanımları ilgili sayfalarda: [Prosedürel programlama](./procedural-programming), [Fonksiyonel programlama](./functional-programming) ve [Nesne yönelimli programlama](./object-oriented-programming). Burada her biri yalnızca bir cümleyle hatırlatılır.

::: info Bu konuda
- Ortak problem: kalemler, adetler, bir indirim kuralı ve toplam
- Prosedürel çözüm: veri yapıları ve onları işleyen fonksiyonlar
- Fonksiyonel çözüm: değişmez kayıtlar, LINQ ve saf fonksiyonlar
- Nesne yönelimli çözüm: kurallarını koruyan bir sınıf ve indirim nesneleri
- Geçersiz veri karşısında üç çözüm
- Yeni bir indirim türü eklemek
- Karşılaştırma tablosu ve hangi durumda hangisi
:::

## Ortak problem

Bir kırtasiye sitesinin sepetinde şu kalemler var:

| Ürün | Birim fiyat | Adet | Tutar |
| --- | --- | --- | --- |
| Kurşun kalem | 25 TL | 4 | 100 TL |
| Defter | 60 TL | 3 | 180 TL |
| Çanta | 450 TL | 1 | 450 TL |

Kurallar şunlar:

- **Ara toplam**, her kalemin birim fiyatı ile adedinin çarpımlarının toplamıdır: 100 + 180 + 450 = 730 TL.
- **İndirim**: Ara toplam 500 TL ya da daha fazlaysa yüzde 10 indirim uygulanır: 73 TL.
- **Toplam**, ara toplamdan indirimin çıkarılmasıdır: 657 TL.
- Adet sıfır ya da negatif olamaz.

Üç çözüm de aynı çıktıyı üretmelidir:

```text
Ara toplam: 730 TL
İndirim:    73 TL
Toplam:     657 TL
```

## 1. Prosedürel çözüm

Prosedürel programlama, programı veriyi işleyen **prosedürlere** (fonksiyonlara) böler; veri ve fonksiyonlar ayrı durur. C#'ta bunu, yalnızca veri tutan bir `struct` ve onu parametre olarak alan `static` fonksiyonlarla yazabiliriz:

```csharp
Kalem[] sepet =
[
    new Kalem { Ad = "Kurşun kalem", Fiyat = 25, Adet = 4 },
    new Kalem { Ad = "Defter", Fiyat = 60, Adet = 3 },
    new Kalem { Ad = "Çanta", Fiyat = 450, Adet = 1 },
];

decimal araToplam = AraToplam(sepet);
decimal indirim = IndirimHesapla(araToplam);

Console.WriteLine($"Ara toplam: {araToplam} TL");
Console.WriteLine($"İndirim:    {indirim} TL");
Console.WriteLine($"Toplam:     {araToplam - indirim} TL");

sepet[1].Adet = -3;
Console.WriteLine($"Bozulmuş ara toplam: {AraToplam(sepet)} TL");

static decimal AraToplam(Kalem[] kalemler)
{
    decimal toplam = 0;
    for (int i = 0; i < kalemler.Length; i++)
    {
        toplam += kalemler[i].Fiyat * kalemler[i].Adet;
    }
    return toplam;
}

static decimal IndirimHesapla(decimal araToplam)
{
    if (araToplam >= 500)
    {
        return araToplam * 10 / 100;
    }
    return 0;
}

struct Kalem
{
    public string Ad;
    public decimal Fiyat;
    public int Adet;
}
```

```text
Ara toplam: 730 TL
İndirim:    73 TL
Toplam:     657 TL
Bozulmuş ara toplam: 370 TL
```

Kodu izleyelim:

- `Kalem` yalnızca üç **alan** (**field**) taşıyan bir veri yapısıdır; hiçbir davranışı yoktur. Alanların hepsi `public`'tir, yani programın her yeri onları okuyup değiştirebilir.
- `AraToplam` bir `for` döngüsüyle kalemleri tek tek gezer ve toplamı bir değişkende biriktirir. `IndirimHesapla` ise ara toplama bakıp indirimi döndürür. İki fonksiyon da veriyi dışarıdan parametre olarak alır.
- Ana program fonksiyonları sırayla çağırır ve sonuçları yazar.

Son iki satır sorunu gösterir: `sepet[1].Adet = -3;` satırı defterin adedini negatif yapar ve hiçbir şey bunu engellemez. "Adet sıfır ya da negatif olamaz" kuralı kodun hiçbir yerinde yazılı değildir. Ara toplam sessizce 370 TL'ye düşer (100 − 180 + 450). Kuralı koymak isteseniz bile, `Adet`'i değiştirebilen her satırın başına ayrı ayrı koymanız gerekir.

::: tip Akılda tutun
Prosedürel kod okuması kolay ve doğrudandır. Ama veri herkese açık olduğu için, verinin kuralları ancak her kullanıcı onlara uyarsa korunur.
:::

## 2. Fonksiyonel çözüm

Fonksiyonel programlama, programı **saf fonksiyonlardan** (**pure function**) kurar ve veriyi **değişmez** (**immutable**) tutar: Bir değer oluşturulduktan sonra değişmez; değişiklik gerektiğinde yeni bir değer üretilir. C#'ta bunun araçları `record` türleri, LINQ ve fonksiyonları değer olarak taşıyan `Func` türleridir:

```csharp
Sepet bos = new([]);
Sepet sepet = bos
    .Ekle(new Kalem("Kurşun kalem", 25, 4))
    .Ekle(new Kalem("Defter", 60, 3))
    .Ekle(new Kalem("Çanta", 450, 1));

Func<decimal, decimal> yuzdeOn = tutar => tutar >= 500 ? tutar * 10 / 100 : 0;

decimal araToplam = Hesap.AraToplam(sepet);
decimal toplam = Hesap.Toplam(sepet, [yuzdeOn]);

Console.WriteLine($"Ara toplam: {araToplam} TL");
Console.WriteLine($"İndirim:    {araToplam - toplam} TL");
Console.WriteLine($"Toplam:     {toplam} TL");
Console.WriteLine($"Boş sepet hala boş: {bos.Kalemler.Count} kalem");

record Kalem(string Ad, decimal Fiyat, int Adet);

record Sepet(IReadOnlyList<Kalem> Kalemler)
{
    public Sepet Ekle(Kalem yeni) => new([.. Kalemler, yeni]);
}

static class Hesap
{
    public static decimal AraToplam(Sepet sepet) =>
        sepet.Kalemler.Sum(k => k.Fiyat * k.Adet);

    public static decimal Toplam(Sepet sepet, IEnumerable<Func<decimal, decimal>> indirimler) =>
        indirimler.Aggregate(AraToplam(sepet), (tutar, indirim) => tutar - indirim(tutar));
}
```

```text
Ara toplam: 730 TL
İndirim:    73 TL
Toplam:     657 TL
Boş sepet hala boş: 0 kalem
```

Kodu izleyelim:

- `record Kalem(string Ad, decimal Fiyat, int Adet);` tek satırda, oluşturulduktan sonra değiştirilemeyen bir kayıt tanımlar. `kalem.Adet = -3` yazmayı denerseniz derleyici durdurur.
- `Sepet.Ekle` mevcut sepeti değiştirmez. `[.. Kalemler, yeni]` (C# 12'nin koleksiyon ifadesi) eski kalemlerle yenisini içeren **yeni** bir liste oluşturur ve onunla yeni bir sepet döndürür. Bu yüzden son satırda `bos` hala boştur: Her `Ekle` çağrısı yeni bir sepet üretti, ilk sepete hiç dokunmadı.
- İndirim kuralı bir veri gibi taşınan bir fonksiyondur: `yuzdeOn`, bir tutar alıp indirimi döndüren bir `Func<decimal, decimal>`'dir. `=>` ile yazılan bu kısa fonksiyona **lambda ifadesi** (**lambda expression**) denir.
- `Hesap.Toplam` indirim listesini `Aggregate` ile katlar: Ara toplamdan başlar ve her indirim fonksiyonunu sırayla uygulayıp sonucu bir sonrakine verir. `AraToplam` ve `Toplam` saf fonksiyonlardır; aynı sepete her zaman aynı sonucu verirler ve hiçbir şeyi değiştirmezler.

Değişmezlik, prosedürel çözümdeki "sonradan bozma" sorununu ortadan kaldırır: Bir sepet oluşturulduktan sonra kimse onun içindeki bir adedi değiştiremez. Ama geçersiz bir kaydın **baştan** oluşturulmasını kendiliğinden engellemez:

```csharp
Sepet hatali = bos.Ekle(new Kalem("Silgi", 5, -3));
Console.WriteLine($"Hatalı sepet: {Hesap.AraToplam(hatali)} TL");
```

```text
Hatalı sepet: -15 TL
```

Bunu engellemek için `Kalem` kaydına bir doğrulama eklemeniz gerekir. Fonksiyonel dillerde bu iş çoğu zaman, yalnızca geçerli değerleri üretebilen özel oluşturma fonksiyonlarıyla yapılır.

::: tip Akılda tutun
Fonksiyonel kodda veri değişmez, hesaplar saf fonksiyonlardır. Bu, kodu test etmeyi ve üzerinde düşünmeyi kolaylaştırır; ama geçersiz verinin baştan oluşmasını önlemek ayrıca düşünülmesi gereken bir iştir.
:::

## 3. Nesne yönelimli çözüm

Nesne yönelimli programlama, veriyi ve o veri üzerindeki kuralları aynı **sınıfta** (**class**) birleştirir. Sınıf verisini `private` tutar ve dışarıya yalnızca kurallara uyan metotlar açar; buna **kapsülleme** (**encapsulation**) denir. İndirim kuralları da birer nesnedir ve ortak bir **arayüzü** (**interface**) uygular:

```csharp
var sepet = new Sepet();
sepet.Ekle("Kurşun kalem", 25, 4);
sepet.Ekle("Defter", 60, 3);
sepet.Ekle("Çanta", 450, 1);
sepet.IndirimEkle(new YuzdeIndirim(esik: 500, yuzde: 10));

Console.WriteLine($"Ara toplam: {sepet.AraToplam} TL");
Console.WriteLine($"İndirim:    {sepet.AraToplam - sepet.Toplam} TL");
Console.WriteLine($"Toplam:     {sepet.Toplam} TL");

sepet.Ekle("Silgi", 5, -3);

interface IIndirim
{
    decimal Hesapla(decimal tutar);
}

class YuzdeIndirim : IIndirim
{
    private readonly decimal _esik;
    private readonly int _yuzde;

    public YuzdeIndirim(decimal esik, int yuzde)
    {
        _esik = esik;
        _yuzde = yuzde;
    }

    public decimal Hesapla(decimal tutar) => tutar >= _esik ? tutar * _yuzde / 100 : 0;
}

class Sepet
{
    private readonly List<(string Ad, decimal Fiyat, int Adet)> _kalemler = [];
    private readonly List<IIndirim> _indirimler = [];

    public void Ekle(string ad, decimal fiyat, int adet)
    {
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(adet);
        _kalemler.Add((ad, fiyat, adet));
    }

    public void IndirimEkle(IIndirim indirim) => _indirimler.Add(indirim);

    public decimal AraToplam => _kalemler.Sum(k => k.Fiyat * k.Adet);

    public decimal Toplam
    {
        get
        {
            decimal tutar = AraToplam;
            foreach (var indirim in _indirimler)
            {
                tutar -= indirim.Hesapla(tutar);
            }
            return tutar;
        }
    }
}
```

```text
Ara toplam: 730 TL
İndirim:    73 TL
Toplam:     657 TL
Unhandled exception. System.ArgumentOutOfRangeException: adet ('-3') must be a non-negative and non-zero value. (Parameter 'adet')
Actual value was -3.
   at Sepet.Ekle(String ad, Decimal fiyat, Int32 adet) in ...
```

Kodu izleyelim:

- `Sepet`'in kalem ve indirim listeleri `private`'tır. Dışarıdan kalem eklemenin tek yolu `Ekle` metodudur ve `Ekle`, ilk iş olarak adedi denetler: `ArgumentOutOfRangeException.ThrowIfNegativeOrZero(adet)` (.NET 8 ile gelen bir yardımcı), adet sıfır ya da negatifse hata fırlatır. Bu yüzden son satırdaki `-3`, sepete hiç giremeden reddedilir.
- `AraToplam` ve `Toplam` birer **özelliktir** (**property**): Dışarıdan alan gibi okunurlar ama her okunduklarında hesaplanırlar. Böylece toplam, kalemlerle hiçbir zaman çelişemez.
- `IIndirim` arayüzü, bir indirimin ne yapması gerektiğini söyler: bir tutar alıp indirimi döndürmek. `YuzdeIndirim` bu arayüzü uygular ve kendi eşiğini ve yüzdesini kendi alanlarında saklar. `Sepet` indirimin türünü bilmez; listesindeki her nesneye yalnızca `Hesapla` der. Bu, **çok biçimliliktir** (**polymorphism**).

Kod üç çözümün en uzunudur (59 satır; prosedürel 42, fonksiyonel 31). Fazladan satırların karşılığı, "adet pozitif olmalı" kuralının tek bir yerde yazılı olması ve atlanamamasıdır.

::: tip Akılda tutun
Nesne yönelimli kodda kurallar, verinin yanında ve verinin tek kapısında durur. Kodu uzatan şey, aynı zamanda kuralları atlanamaz yapan şeydir.
:::

<OopCartThreeWaysDiagram />

## Yeni bir indirim türü geldiğinde

Yazılımda asıl sınav ilk sürüm değil, ilk değişikliktir. Pazarlama ekibi yeni bir kural istiyor: **"KUPON50" kodu, toplamdan 50 TL daha düşer.** Beklenen yeni çıktı:

```text
Ara toplam: 730 TL
İndirim:    123 TL
Toplam:     607 TL
```

Her çözümde neyin değişmesi gerektiğine bakalım. Aşağıdaki parçaların her biri, değişikliğin uygulandığı tam programın içinden alındı ve yukarıdaki çıktıyı verdi.

### Prosedürel: var olan fonksiyonu değiştirmek

```csharp
decimal indirim = IndirimHesapla(araToplam, "KUPON50");

static decimal IndirimHesapla(decimal araToplam, string? kupon)
{
    decimal indirim = 0;
    if (araToplam >= 500)
    {
        indirim += araToplam * 10 / 100;
    }
    if (kupon == "KUPON50")
    {
        indirim += Math.Min(50, araToplam - indirim);
    }
    return indirim;
}
```

`IndirimHesapla` fonksiyonunun hem içi hem **imzası** (parametre listesi) değişti. Fonksiyonu çağıran her yerin de yeni parametreyi vermesi gerekiyor. Her yeni indirim türü bu fonksiyona bir `if` daha ekleyecek; zamanla bütün indirim kuralları tek bir uzun fonksiyonda toplanacak ve her değişiklik, öbür kuralları bozma riski taşıyacak.

### Fonksiyonel: yeni bir fonksiyon eklemek

```csharp
Func<decimal, decimal> kupon50 = tutar => Math.Min(50, tutar);

decimal toplam = Hesap.Toplam(sepet, [yuzdeOn, kupon50]);
```

Yeni kural yeni bir fonksiyondur. `Hesap.Toplam`'a ve var olan `yuzdeOn`'a hiç dokunulmadı; yalnızca indirim listesine bir eleman eklendi. `Math.Min(50, tutar)`, toplam 50 TL'nin altındaysa indirimin toplamı aşmamasını sağlar.

### Nesne yönelimli: yeni bir sınıf eklemek

```csharp
sepet.IndirimEkle(new KuponIndirimi(50));

class KuponIndirimi : IIndirim
{
    private readonly decimal _miktar;

    public KuponIndirimi(decimal miktar) => _miktar = miktar;

    public decimal Hesapla(decimal tutar) => Math.Min(_miktar, tutar);
}
```

Yeni kural yeni bir sınıftır. `Sepet`'e ve `YuzdeIndirim`'e dokunulmadı. `Sepet`, `KuponIndirimi`'nin varlığından haberdar bile değildir; ona da yalnızca `Hesapla` der. Var olan kodu değiştirmeden yeni davranış eklemeye **açık-kapalı ilkesi** (**open-closed principle**) denir; sonraki bölümlerde ayrıntılı ele alınacak.

::: warning Bazı değişiklikler her çözümü sarsar
Yukarıdaki kupon, yalnızca toplam tutara bakan bir kuraldı; bu yüzden fonksiyonel ve nesne yönelimli çözümlerde kolayca eklendi. "Defterde 3 al 2 öde" gibi kalem bazında bir kural gelseydi durum değişirdi: Bu kural tutarı değil, kalemleri görmek ister. Fonksiyonel çözümde `Func<decimal, decimal>` türünü, nesne yönelimli çözümde `IIndirim.Hesapla` metodunun imzasını değiştirmeniz ve var olan bütün indirimleri buna uyarlamanız gerekirdi. Hiçbir paradigma, her türlü değişikliği ucuz yapmaz; her biri belli türden değişiklikleri ucuzlatır.
:::

## Yeni bir tür mü, yeni bir işlem mi?

Son uyarı, paradigma karşılaştırmasının en öğretici noktasına götürür. Bir programda iki tür değişiklik gelebilir:

- **Yeni bir tür**: yeni bir indirim çeşidi, yeni bir şekil, yeni bir ödeme yöntemi.
- **Yeni bir işlem**: var olan bütün indirim türlerine "fişte nasıl görüneceğini söyle" yeteneği eklemek, var olan bütün şekillere "çevreni hesapla" demek.

Nesne yönelimli tasarımda yeni bir tür eklemek kolaydır: Arayüzü uygulayan yeni bir sınıf yazarsınız, başka hiçbir şeye dokunmazsınız. Ama yeni bir işlem eklemek zordur: `IIndirim` arayüzüne bir `FisAciklamasi` metodu eklediğiniz an, onu uygulayan **her** sınıfı değiştirmeniz gerekir.

Fonksiyonel ve prosedürel tasarımda tersi olur. Türler sabit bir veri kümesiyse ve işlemler bu veriyi alan fonksiyonlarsa, yeni bir işlem eklemek kolaydır: yeni bir fonksiyon yazarsınız. Ama yeni bir tür eklemek, o türü ele alması gereken her fonksiyona bir dal eklemek demektir; prosedürel çözümdeki uzayan `if` zinciri bunun örneğiydi.

<OopTypeOperationGridDiagram />

Bu yüzden "hangi paradigma daha iyi?" sorusunun cevabı, "programınızda en sık hangi değişiklik bekleniyor?" sorusuna bağlıdır. Türler sık çoğalıyorsa (ödeme yöntemleri, arayüz denetimleri, oyun nesneleri), OOP öne çıkar. İşlemler sık çoğalıyorsa (aynı veri üzerinde yeni raporlar, yeni hesaplamalar), fonksiyonel yaklaşım öne çıkar.

::: tip Akılda tutun
OOP yeni türler eklemeyi, fonksiyonel programlama yeni işlemler eklemeyi ucuzlatır. Programınızın hangi yönde büyüyeceğini tahmin etmek, paradigma seçiminin yarısıdır.
:::

## Karşılaştırma tablosu

| Soru | Prosedürel | Fonksiyonel | Nesne yönelimli |
| --- | --- | --- | --- |
| Durum nerede duruyor? | Herkese açık veri yapılarında; fonksiyonlar dışarıdan değiştirir | Değişmez kayıtlarda; değişiklik yeni değer üretir | Nesnenin `private` alanlarında; yalnızca metotlar değiştirir |
| Geçersiz adet (`-3`) | Sessizce kabul edilir, sonradan da verilebilir | Sonradan verilemez, baştan oluşturulabilir | `Ekle` metodunda reddedilir |
| Yeni indirim türü (kupon) | Var olan fonksiyon ve imzası değişir | Yeni bir fonksiyon eklenir | Yeni bir sınıf eklenir |
| İndirimlere yeni bir işlem | Yeni bir fonksiyon eklenir | Kuralları fonksiyon yerine kayıtla modellemek gerekir | Arayüz ve onu uygulayan her sınıf değişir |
| Test etmek | Fonksiyonlar kolay test edilir, ama paylaşılan veri dikkat ister | En kolayı: saf fonksiyona girdi verip çıktıya bakılır | Nesne kurulur, metotlar çağrılır; arayüzler sahte nesneyle değiştirilebilir |
| Aynı veriyi birden çok iş parçacığı kullanırsa | Kilit ya da dikkat gerekir | Değişmez veri, kilitsiz paylaşılabilir | Nesnenin kendisi korumalıdır; çoğu zaman kilit gerekir |
| Kod uzunluğu (bu örnekte) | 42 satır | 31 satır | 59 satır |
| En iyi oturduğu yer | Kısa, doğrudan işler; betikler | Veri dönüşümleri, hesaplamalar | Kuralları olan, uzun ömürlü ve çok çeşitli "şeyler" |

## Ne zaman hangisi?

Üç yaklaşım rakip değil, aynı alet çantasındaki farklı aletlerdir. Pratikte C# programları üçünü birden kullanır:

- **Prosedürel stili**, kısa ve doğrudan işler için kullanın: bir dosyayı okuyup birkaç adımda işleyen bir betik, bir kerelik bir dönüştürme aracı.
- **Fonksiyonel stili**, verinin bir biçimden ötekine dönüştüğü yerlerde kullanın: raporlar, filtreler, toplamlar, fiyat hesapları. Saf fonksiyonlar test etmesi en kolay koddur.
- **Nesne yönelimli stili**, uyulması gereken kuralları olan ve zamanla durumu değişen şeyler için kullanın: sepet, sipariş, hesap, oyun nesnesi, arayüz denetimi.

Gerçek bir e-ticaret uygulamasında `Sepet` büyük olasılıkla bir sınıftır ve `Ekle` gibi metotlarla kurallarını korur. Ama içindeki `AraToplam` bir LINQ zinciriyle hesaplanır, indirim hesapları saf fonksiyonlardır ve `Para` gibi küçük değerler değişmez `record`'lardır. Yukarıdaki nesne yönelimli çözüm de zaten `kalemler.Sum(...)` ile bir LINQ metodu kullanıyordu.

::: tip Akılda tutun
Paradigma, bütün programa bir kez verilen bir karar değildir. Her parça için en anlaşılır biçimi seçin: kuralları olan şeyler için nesneler, dönüşümler için saf fonksiyonlar, kısa işler için düz prosedürler.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Paradigma | Paradigm | Program yazmanın temel biçimi ve düşünme tarzı. |
| Prosedürel programlama | Procedural programming | Programı, ayrı duran veriyi işleyen prosedürlere bölmek. |
| Fonksiyonel programlama | Functional programming | Programı saf fonksiyonlardan ve değişmez veriden kurmak. |
| Nesne yönelimli programlama | Object-oriented programming (OOP) | Veriyi ve davranışı nesnelerde birleştirmek. |
| Saf fonksiyon | Pure function | Aynı girdiye hep aynı çıktıyı veren, yan etkisi olmayan fonksiyon. |
| Değişmezlik | Immutability | Bir değerin oluşturulduktan sonra değişmemesi. |
| Lambda ifadesi | Lambda expression | `tutar => tutar * 10 / 100` gibi adsız, kısa fonksiyon. |
| Kapsülleme | Encapsulation | Veriyi gizleyip yalnızca kurallara uyan metotlarla değiştirmek. |
| Arayüz | Interface | Bir türün sunacağı metotları söyleyen sözleşme. |
| Çok biçimlilik | Polymorphism | Aynı çağrının nesnenin türüne göre farklı davranması. |
| Özellik | Property | Dışarıdan alan gibi okunan, ama arkasında kod çalışabilen üye. |
| İmza | Signature | Bir metodun adı ve parametre listesi. |
| Açık-kapalı ilkesi | Open-closed principle | Yazılımın, var olan kodu değiştirmeden genişletilebilmesi ilkesi. |

## Özet

::: tip Özet
- Aynı sepet problemi üç paradigmayla da çözülebilir; fark, durumun nerede durduğu ve kuralların nerede yazıldığıdır.
- Prosedürel çözümde veri herkese açıktır; kısa ve doğrudandır ama kurallar ancak herkes uyarsa korunur.
- Fonksiyonel çözümde veri değişmez ve hesaplar saf fonksiyonlardır; test etmesi kolaydır, sonradan bozulma olmaz, ama geçersiz verinin baştan oluşması ayrıca engellenmelidir.
- Nesne yönelimli çözümde veri `private`'tır ve kurallar tek kapıda (`Ekle`) uygulanır; kod daha uzundur ama kurallar atlanamaz.
- Yeni bir indirim türü prosedürel çözümde var olan fonksiyonu değiştirir; fonksiyonel çözümde yeni bir fonksiyon, nesne yönelimli çözümde yeni bir sınıf olarak eklenir.
- OOP yeni türler eklemeyi, fonksiyonel yaklaşım yeni işlemler eklemeyi ucuzlatır.
- Gerçek C# programları üçünü birlikte kullanır: kuralları olan şeyler için nesneler, dönüşümler için saf fonksiyonlar ve LINQ, kısa işler için düz prosedürler.
:::

## Kaynaklar

- [Microsoft Learn: Records (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/record)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Microsoft Learn: ArgumentOutOfRangeException.ThrowIfNegativeOrZero](https://learn.microsoft.com/en-us/dotnet/api/system.argumentoutofrangeexception.throwifnegativeorzero)
- [Microsoft Learn: Static Classes and Static Class Members](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/static-classes-and-static-class-members)
