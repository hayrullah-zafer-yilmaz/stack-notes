---
title: Metot (Method)
description: Metodun ne olduğu ve fonksiyondan farkı, bir metodun parçaları, örnek metotlarında gizli this parametresi, statik metotlar, parametreler ve argümanlar, değerle ve ref ile aktarım, out parametreleri, dönüş değerleri ve demetler, aşırı yükleme, isteğe bağlı ve adlandırılmış argümanlar, ifade gövdeli metotlar.
---

# Metot (Method)

Bir nesnenin yapabildiği her iş bir metotla yazılır. Metot (**method**), bir sınıfın içinde tanımlanan ve çoğu zaman o sınıftan üretilmiş bir nesnenin verisiyle çalışan fonksiyondur. Bu sayfada bir metodun parçalarını tek tek ayıracak, metodun "hangi nesne için" çalıştığını nasıl bildiğini görecek ve parametreler, dönüş değerleri ve aşırı yükleme gibi günlük olarak kullanacağınız araçları öğreneceksiniz.

Metodun ne işe yaradığını, yani nesnenin davranışını nasıl oluşturduğunu [Davranış](./behavior) konusu anlatır. Bu sayfa daha çok metodun nasıl yazıldığına ve nasıl çağrıldığına odaklanır.

::: info Bu konuda
- Fonksiyon ile metot arasındaki fark
- Bir metodun parçaları: erişim belirleyici, dönüş tipi, ad, parametreler, gövde
- Örnek metotları ve gizli `this` parametresi; statik metotlar
- Parametreler ve argümanlar: değerle aktarım, `ref` ve `out`
- Dönüş değerleri ve birden çok değer döndürmek
- Aşırı yükleme: aynı ad, farklı parametre listesi
- İsteğe bağlı parametreler ve adlandırılmış argümanlar
- İfade gövdeli metotlar
:::

## Fonksiyon ile metot

JavaScript kursundan ya da [Prosedürel programlama](../01-introduction/procedural-programming) konusundan fonksiyonu tanıyorsunuz: bir ad altında toplanmış, parametre alan ve bir sonuç üretebilen kod parçası. Metot da bir fonksiyondur. Farkı, nerede durduğunda ve kiminle çalıştığındadır:

- **Fonksiyon** tek başına durur. Çalışmak için gereken her şeyi parametre olarak alır ya da dışarıdaki bir değişkenden okur.
- **Metot** bir sınıfın içinde durur. Bir örnek metodu çağrıldığında, hangi nesne için çağrıldığını bilir ve o nesnenin alanlarına doğrudan erişebilir.

C#'ta her çalıştırılabilir satır bir metodun içindedir. Bu kursun örneklerinde sınıf dışında yazdığınız üst düzey deyimler (**top-level statements**) bile, derleyicinin sizin için oluşturduğu gizli bir `Main` metodunun içine yerleştirilir.

## Bir metodun parçaları

Aşağıdaki program, bir mağazadaki ürünü modelleyen küçük bir sınıf tanımlıyor. Sınıfın üç metodu var: biri bir değer hesaplayıp döndürüyor, biri nesnenin durumunu değiştiriyor, biri de nesneyi bir metin olarak anlatıyor.

```csharp
var kalem = new Urun("Dolma kalem", 250m);

Console.WriteLine(kalem.KdvliFiyat());
kalem.IndirimUygula(10);
Console.WriteLine(kalem.Fiyat);
Console.WriteLine(kalem.Aciklama());

kalem.IndirimUygula(95);

class Urun
{
    private const decimal KdvOrani = 0.20m;

    public string Ad { get; }
    public decimal Fiyat { get; private set; }

    public Urun(string ad, decimal fiyat)
    {
        Ad = ad;
        Fiyat = fiyat;
    }

    public decimal KdvliFiyat()
    {
        return Fiyat * (1 + KdvOrani);
    }

    public void IndirimUygula(int yuzde)
    {
        if (yuzde < 1 || yuzde > 90)
            throw new ArgumentOutOfRangeException(nameof(yuzde), "İndirim yüzde 1 ile 90 arasında olmalı.");

        Fiyat -= Fiyat * yuzde / 100;
    }

    public string Aciklama() => $"{Ad}: {Fiyat} TL";
}
```

```text
300,00
225
Dolma kalem: 225 TL
Unhandled exception. System.ArgumentOutOfRangeException: İndirim yüzde 1 ile 90 arasında olmalı. (Parameter 'yuzde')
   at Urun.IndirimUygula(Int32 yuzde) in ...
```

`300,00` içindeki virgül, programın Türkçe bölge ayarıyla çalışmasından gelir; İngilizce ayarlı bir bilgisayarda `300.00` görürsünüz. Şimdi `IndirimUygula` metodunun başlığını parça parça okuyalım:

<OopMethodAnatomyDiagram />

- **Erişim belirleyici** (**access modifier**): `public`, metodun sınıfın dışından çağrılabileceğini söyler. Hiçbir şey yazmazsanız C# metodu `private` sayar; o zaman metodu yalnızca sınıfın kendi kodu çağırabilir.
- **Dönüş tipi** (**return type**): Metodun çağırana geri verdiği değerin tipidir. `KdvliFiyat` bir `decimal` döndürür. `IndirimUygula` ise hiçbir şey döndürmez; bunu `void` sözcüğü söyler.
- **Ad**: .NET geleneğinde metot adları PascalCase yazılır ve çoğu zaman bir fiille başlar: `IndirimUygula`, `ParaYatir`, `Kaydet`. Değer döndüren metotlar ise döndürdükleri şeyin adını taşıyabilir: `KdvliFiyat`, `Aciklama`.
- **Parametre listesi**: Parantez içindeki `int yuzde`, metodun çalışmak için dışarıdan beklediği bilgidir. Parametresiz bir metot boş parantezle yazılır: `KdvliFiyat()`.
- **Gövde** (**body**): Süslü parantezler arasındaki kod. Metot çağrıldığında çalışan kısım budur.

Programın akışı da şöyledir:

1. `kalem.KdvliFiyat()` fiyatı KDV oranıyla çarpar ve sonucu `return` ile geri verir. `Console.WriteLine` bu değeri yazar: 250 TL'nin KDV'li hali 300 TL'dir.
2. `kalem.IndirimUygula(10)` hiçbir şey döndürmez; nesnenin `Fiyat` özelliğini 225 TL'ye indirir. Bu yüzden onu bir değişkene atamadan, tek başına bir satırda çağırdık.
3. `kalem.IndirimUygula(95)` kuralı çiğner. Metot fiyata dokunmadan bir istisna fırlatır ve program durur.

::: tip Akılda tutun
Bir metodun başlığı onun sözleşmesidir: kim çağırabilir (`public`), ne ister (parametreler), ne verir (dönüş tipi). Çağıran kod, gövdeyi okumadan yalnızca bu başlığa bakarak metodu kullanabilmelidir.
:::

## Metot hangi nesne için çalıştığını nasıl bilir?

`Urun` sınıfının kodu bir kez yazıldı, ama programda binlerce ürün olabilir. `IndirimUygula` içindeki `Fiyat` sözcüğü bunlardan hangisinin fiyatıdır? Cevap, çağrıda noktanın solunda duran nesnedir. Bunu iki sayaçla görelim:

```csharp
var mutfak = new Sayac("Mutfak");
var salon = new Sayac("Salon");

mutfak.Artir();
mutfak.Artir();
salon.Artir();

Console.WriteLine(mutfak.Rapor());
Console.WriteLine(salon.Rapor());

Sayac.ArtirStatik(salon);
Console.WriteLine(salon.Rapor());

class Sayac
{
    private int _deger;
    private readonly string _ad;

    public Sayac(string ad) => _ad = ad;

    public void Artir()
    {
        this._deger++;
    }

    public static void ArtirStatik(Sayac sayac)
    {
        sayac._deger++;
    }

    public string Rapor() => $"{_ad}: {_deger}";
}
```

```text
Mutfak: 2
Salon: 1
Salon: 2
```

`mutfak.Artir()` çağrısında C#, metoda görünmeyen bir bilgi daha geçirir: çağrının hangi nesne için yapıldığını. Metodun içinde bu nesneye `this` sözcüğüyle ulaşılır. `this._deger++` satırı, o çağrıda "mutfak nesnesinin `_deger` alanını bir artır" demektir. Aynı satır `salon.Artir()` çağrısında salonun alanını artırır. Kod tektir, ama her çağrıda farklı bir nesne üzerinde çalışır.

<OopMethodThisReceiverDiagram />

Çoğu zaman `this` yazmanız gerekmez. `_deger++` yazsaydınız derleyici yine `this._deger` anlardı. Örnekte `this`'i yalnızca görünür olsun diye yazdık.

`ArtirStatik` ise `static` olarak işaretlenmiş bir metottur. Statik metotlar bir nesneye değil, sınıfın kendisine aittir; bu yüzden onlara `this` geçirilmez. `ArtirStatik` hangi sayacı artıracağını bilemez, onu parametre olarak açıkça istemek zorundadır. Çağrısı da nesneyle değil, sınıf adıyla yapılır: `Sayac.ArtirStatik(salon)`. İki metot aynı işi yapar; fark, nesnenin gizli mi yoksa açık mı geçirildiğidir. Örnek üyeleri ile statik üyeler arasındaki fark [Sınıf tabanlı programlama](../01-introduction/class-based-programming) konusunda ayrıntılı anlatıldı.

::: tip Akılda tutun
Bir örnek metodu, gizli bir ilk parametre olarak "beni çağıran nesneyi" (`this`) alan bir fonksiyondur. Statik metodun böyle bir parametresi yoktur.
:::

::: warning JavaScript'teki `this` ile karıştırmayın
JavaScript'te `this`'in değeri metodun nasıl çağrıldığına göre değişir ve metot nesneden koparılınca kaybolabilir. C#'ta bir örnek metodunun içindeki `this` her zaman metodun çağrıldığı nesnedir; değişmez ve kaybolmaz. JavaScript'teki sorunun ayrıntısı [JavaScript'in dezavantajları](../../javascript/01-introduction/disadvantages) sayfasında anlatılıyor.
:::

## Parametreler ve argümanlar

İki sözcük sık karıştırılır:

- **Parametre** (**parameter**): Metodun tanımında yazılan değişken. `IndirimUygula(int yuzde)` içindeki `yuzde`.
- **Argüman** (**argument**): Çağrıda verilen gerçek değer. `IndirimUygula(10)` içindeki `10`.

C#'ta argümanlar varsayılan olarak **değerle aktarılır** (**pass by value**): metot, argümanın bir kopyasını alır. Aşağıdaki program bunu ve kopyalamayı kapatmanın iki yolunu gösteriyor:

```csharp
int adet = 5;
IkiyeKatla(adet);
Console.WriteLine(adet);

IkiyeKatlaRef(ref adet);
Console.WriteLine(adet);

if (int.TryParse("42", out int sayi))
    Console.WriteLine($"Sayı: {sayi}");

if (!int.TryParse("kırk iki", out int hatali))
    Console.WriteLine($"Çevrilemedi, değer: {hatali}");

static void IkiyeKatla(int deger)
{
    deger *= 2;
}

static void IkiyeKatlaRef(ref int deger)
{
    deger *= 2;
}
```

```text
5
10
Sayı: 42
Çevrilemedi, değer: 0
```

- `IkiyeKatla(adet)` çağrısında `deger` parametresi, `adet`'in kopyasını alır. Metot kopyayı 10 yapar, ama `adet` 5 olarak kalır.
- `ref` sözcüğü kopyalamayı kapatır. `IkiyeKatlaRef(ref adet)` çağrısında `deger`, `adet` değişkeninin kendisine giden bir yoldur; metot onu değiştirince `adet` 10 olur. `ref` hem tanımda hem çağrıda yazılmak zorundadır, böylece çağrıyı okuyan biri değişkenin değişebileceğini görür.
- `out` da `ref` gibi çalışır, ama bir farkla: metot o değişkene mutlaka bir değer yazmak zorundadır. .NET'in `int.TryParse` metodu bunu kullanır: dönüş değeri olarak "başardım mı?" sorusunun cevabını (`true`/`false`), `out` parametresiyle de çevrilen sayıyı verir. Çevrilemeyen metinde sayı 0 olur.

Peki parametre bir nesneyse ne olur? Değerle aktarım burada da geçerlidir, ama kopyalanan şey nesnenin kendisi değil, nesneye giden **referanstır**. Metot o referansla nesnenin içini değiştirirse değişiklik çağıranda da görünür. Bu konu, C# programlarındaki şaşırtıcı hataların büyük bir kısmının kaynağı olduğu için ayrı bir sayfada, [Referans](./reference) konusunda anlatılıyor.

::: warning `ref` ve `out` parametrelerini varsayılan araç yapmayın
`ref` ve `out`, çağıranın değişkenlerini değiştiren gizli çıkışlardır. Bir metot üç `out` parametresiyle üç sonuç döndürüyorsa, onu okumak ve test etmek zorlaşır. Birden çok sonuç döndürmek için bir sonraki bölümdeki demetleri ya da küçük bir `record` tipini tercih edin. `out`'u en çok `TryParse` gibi "dene ve başardıysan sonucu ver" kalıbında görürsünüz.
:::

## Dönüş değerleri

`void` olmayan bir metot, `return` ile bir değer döndürmek zorundadır. `return` metodun çalışmasını da o anda bitirir. Bazen bir metodun birden çok değer döndürmesi gerekir. C# 7.0 (2017) ile gelen **demetler** (**tuple**) bunun en kısa yoludur:

```csharp
var (enDusuk, enYuksek) = Aralik([12, 7, 30, 18]);
Console.WriteLine($"{enDusuk} - {enYuksek}");

static (int EnDusuk, int EnYuksek) Aralik(int[] sayilar)
{
    return (sayilar.Min(), sayilar.Max());
}
```

```text
7 - 30
```

`(int EnDusuk, int EnYuksek)` dönüş tipi, iki adlandırılmış alandan oluşan bir demettir. `return (sayilar.Min(), sayilar.Max())` iki değeri birlikte geri verir. Çağıran taraftaki `var (enDusuk, enYuksek) = ...` satırı, demeti iki ayrı değişkene açar. Köşeli parantezli dizi yazımı (`[12, 7, 30, 18]`), C# 12 ile gelen koleksiyon ifadesidir.

Demet, "iki değeri birlikte geri ver" gibi yerel ve geçici bir ihtiyaç için uygundur. Aynı değer grubu programın birçok yerinde dolaşıyorsa, ona bir ad verin ve bir `record` ya da sınıf olarak tanımlayın.

## Aşırı yükleme: aynı ad, farklı parametreler

Bir sınıfta aynı adı taşıyan birden çok metot olabilir, yeter ki parametre listeleri farklı olsun. Buna **aşırı yükleme** (**overloading**) denir. Derleyici, çağrıdaki argümanlara bakarak hangisinin çalışacağını seçer:

```csharp
var yazici = new Yazici();

yazici.Yaz(42);
yazici.Yaz("merhaba");
yazici.Yaz("merhaba", 3);
yazici.Yaz(3.5);

class Yazici
{
    public void Yaz(int sayi) => Console.WriteLine($"Tam sayı: {sayi}");
    public void Yaz(double sayi) => Console.WriteLine($"Ondalıklı: {sayi}");
    public void Yaz(string metin) => Console.WriteLine($"Metin: {metin}");
    public void Yaz(string metin, int tekrar) => Console.WriteLine(string.Join(" ", Enumerable.Repeat(metin, tekrar)));
}
```

```text
Tam sayı: 42
Metin: merhaba
merhaba merhaba merhaba
Ondalıklı: 3,5
```

Dört `Yaz` metodunun her biri farklı bir parametre listesine sahiptir: biri `int`, biri `double`, biri `string`, biri de `string` ve `int` alır. `42` bir tam sayı olduğu için ilki, `3.5` ondalıklı olduğu için ikincisi seçilir. Seçim program çalışırken değil, derleme sırasında yapılır.

Bir metodun adı ve parametre listesi (parametrelerin sayısı, tipleri ve `ref`/`out` gibi türleri) onun **imzasını** (**signature**) oluşturur. Microsoft'un belgesine göre dönüş tipi, aşırı yükleme açısından imzanın parçası değildir. Bu yüzden yalnızca dönüş tipiyle ayrılan iki metot yazamazsınız:

```csharp
class Hesaplayici
{
    public int Topla(int a, int b) => a + b;
    public double Topla(int a, int b) => a + b;  // ✗ CS0111
}
```

```text
error CS0111: Type 'Hesaplayici' already defines a member called 'Topla' with the same parameter types
```

Derleyici `Topla(2, 3)` çağrısını gördüğünde hangisini seçeceğini bilemezdi, çünkü çağrıda dönüş tipine dair hiçbir ipucu yoktur. Bu yüzden ikinci tanımı daha yazıldığı anda reddeder.

::: warning Yerel fonksiyonlar aşırı yüklenemez
Bu kurstaki örneklerde sınıf dışında, dosyanın üst düzeyinde yazılan `static void Bildir(...)` gibi fonksiyonlar aslında **yerel fonksiyondur** (**local function**): gizli `Main` metodunun içinde tanımlanırlar. Yerel fonksiyonlarda aşırı yükleme yoktur; aynı adla ikinci bir tane yazarsanız `error CS0128: A local variable or function named 'Kaydet' is already defined in this scope` hatası alırsınız. Aşırı yüklemeyi sınıfların içindeki metotlarda kullanın.
:::

## İsteğe bağlı parametreler ve adlandırılmış argümanlar

Aşırı yüklemenin en yaygın nedeni "bu parametreyi çoğu zaman aynı değerle veriyorum" durumudur. C# 4.0 (2010) bunun için daha kısa bir yol getirdi: parametreye bir varsayılan değer verirsiniz, çağıran o argümanı yazmazsa varsayılan kullanılır. Böyle parametrelere **isteğe bağlı parametre** (**optional parameter**) denir. Aynı sürümle gelen **adlandırılmış argümanlar** (**named arguments**) ise argümanı parametrenin adıyla vermenizi sağlar:

```csharp
Bildir("Yedekleme bitti");
Bildir("Disk dolmak üzere", seviye: "UYARI");
Bildir("Sunucu yanıt vermiyor", tekrar: 2, seviye: "HATA");

static void Bildir(string mesaj, string seviye = "BİLGİ", int tekrar = 1)
{
    for (int i = 0; i < tekrar; i++)
        Console.WriteLine($"[{seviye}] {mesaj}");
}
```

```text
[BİLGİ] Yedekleme bitti
[UYARI] Disk dolmak üzere
[HATA] Sunucu yanıt vermiyor
[HATA] Sunucu yanıt vermiyor
```

- İlk çağrı yalnızca zorunlu `mesaj` parametresini verir; `seviye` ve `tekrar` varsayılan değerlerini alır.
- İkinci çağrı `seviye: "UYARI"` ile ikinci parametreyi adıyla verir, `tekrar`'ı atlar.
- Üçüncü çağrı adlandırılmış argümanları tanımdaki sıradan farklı bir sırayla verir. Adlar sayesinde hangi değerin hangi parametreye gittiği karışmaz.

İsteğe bağlı parametreler her zaman zorunlu parametrelerden sonra gelir. Adlandırılmış argümanlar, özellikle `true`/`false` gibi kendi başına anlamsız değerlerde çağrıyı okunur kılar: `Kaydet(dosya, true)` yerine `Kaydet(dosya, sikistir: true)`.

::: warning Aşırı yükleme ile isteğe bağlı parametreyi birlikte kullanırken dikkat
Aynı ada sahip iki metodunuz olsun: `Kaydet(string dosya)` ve `Kaydet(string dosya, bool sikistir = true)`. `Kaydet("rapor.pdf")` çağrısı hangisini çalıştırır? İkincisinin varsayılan değeri `true` olduğu için "sıkıştırarak kaydeder" diye düşünebilirsiniz. Ama C#, iki aday eşit derecede uygunsa, atlanan isteğe bağlı parametresi olmayanı seçer; yani çağrı tek parametreli metoda gider ve sıkıştırma yapılmaz. Bu kural Microsoft'un belgesinde yazılıdır, ama kodu okuyan birinin bunu tahmin etmesi zordur. Aynı işi yapan bir metodu hem aşırı yükleyip hem de isteğe bağlı parametreyle yazmayın; birini seçin.
:::

## İfade gövdeli metotlar

Gövdesi tek bir ifadeden oluşan metotlar, süslü parantez ve `return` yerine `=>` ile yazılabilir. Bu yazıma **ifade gövdeli üye** (**expression-bodied member**) denir ve metotlar için C# 6.0 (2015) ile geldi. `Urun` sınıfındaki iki metot aynı işi iki farklı yazımla yapabilirdi:

```csharp
// Klasik gövde
public decimal KdvliFiyat()
{
    return Fiyat * (1 + KdvOrani);
}

// İfade gövdeli yazım: aynı metot
public decimal KdvliFiyat() => Fiyat * (1 + KdvOrani);
```

Bu iki tanım aynı sınıfta yan yana duramaz; burada yalnızca karşılaştırmak için alt alta yazıldı. İkisi tamamen aynıdır; derleyici ikinci yazımı birinciye çevirir. Bu yazımı yalnızca kısa ve okuması kolay metotlarda kullanın. Bir kural denetimi ve birden çok adım içeren `IndirimUygula` gibi metotlar, klasik gövdeyle daha anlaşılırdır.

## İyi bir metot neye benzer?

Dil size her şeyi bir metoda koyma özgürlüğü verir, ama iyi tasarlanmış nesne yönelimli kodda metotlar birkaç ortak özelliği paylaşır:

- **Tek bir iş yapar.** `SiparisiOnaylaVeFaturaKesVeEpostaGonder` adlı bir metot üç ayrı metot olmak ister. Metodun adını tek bir fiille koyamıyorsanız, büyük ihtimalle birden çok iş yapıyordur.
- **Nesnenin kurallarını korur.** `IndirimUygula`, yüzdenin 1 ile 90 arasında olduğunu kendisi denetler. Kural metotta olduğu için, metodu çağıran hiçbir kod onu unutamaz.
- **Ya bir şey değiştirir ya da bir şey söyler.** `IndirimUygula` durumu değiştirir ve bir şey döndürmez; `KdvliFiyat` bir değer döndürür ve hiçbir şeyi değiştirmez. Bu ayrım ve neden önemli olduğu [Davranış](./behavior) konusunda anlatılıyor.
- **Az parametre alır.** Beş altı parametre alan bir metot, çoğu zaman bu parametrelerin aslında bir nesne olmak istediğini gösterir.

::: tip Akılda tutun
İyi bir metot, adının söylediği tek işi yapar ve o iş sırasında nesnenin kurallarını kendisi korur.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| metot | method | Bir sınıfın içinde tanımlanan, çoğu zaman bir nesnenin verisiyle çalışan fonksiyon. |
| örnek metodu | instance method | Bir nesne üzerinden çağrılan ve o nesneye `this` ile erişebilen metot. |
| statik metot | static method | Sınıfın kendisine ait, `this`'i olmayan ve sınıf adıyla çağrılan metot. |
| erişim belirleyici | access modifier | Bir üyenin nereden kullanılabileceğini belirleyen sözcük (`public`, `private`). |
| dönüş tipi | return type | Metodun çağırana geri verdiği değerin tipi; değer yoksa `void`. |
| parametre | parameter | Metodun tanımındaki, dışarıdan bilgi bekleyen değişken. |
| argüman | argument | Çağrıda bir parametreye verilen gerçek değer. |
| değerle aktarım | pass by value | Metodun argümanın bir kopyasını alması; C#'ta varsayılan. |
| imza | signature | Metodun adı ve parametre listesi; aşırı yüklemede dönüş tipi dahil değildir. |
| aşırı yükleme | overloading | Aynı adla, farklı parametre listelerine sahip birden çok metot tanımlamak. |
| isteğe bağlı parametre | optional parameter | Varsayılan değeri olan, çağrıda atlanabilen parametre. |
| adlandırılmış argüman | named argument | Parametrenin adıyla verilen argüman: `seviye: "UYARI"`. |
| demet | tuple | Birden çok değeri tek bir değer olarak taşıyan hafif yapı. |
| yerel fonksiyon | local function | Bir metodun içinde tanımlanan fonksiyon. |
| ifade gövdeli üye | expression-bodied member | Gövdesi `=>` ile tek bir ifade olarak yazılan üye. |

## Özet

::: tip Özet
- Metot, bir sınıfın içinde duran fonksiyondur. Bir örnek metodu, çağrıldığı nesneyi gizli `this` parametresiyle alır ve onun alanlarıyla çalışır.
- Bir metodun başlığı (erişim belirleyici, dönüş tipi, ad, parametreler) onun sözleşmesidir; gövde ise işin nasıl yapıldığıdır.
- Statik metotlar sınıfa aittir, `this`'leri yoktur ve sınıf adıyla çağrılır.
- Argümanlar varsayılan olarak değerle aktarılır. `ref` ve `out` çağıranın değişkenini değiştirmeye izin verir; seyrek kullanın.
- Birden çok değer döndürmek için demetler (C# 7.0) ya da adlandırılmış bir `record` kullanılabilir.
- Aşırı yüklemede derleyici, argümanlara bakarak doğru metodu derleme sırasında seçer. Dönüş tipi imzanın parçası değildir.
- İsteğe bağlı parametreler ve adlandırılmış argümanlar (C# 4.0) çoğu aşırı yüklemenin yerini alır; ikisini aynı metotta karıştırmayın.
:::

## Kaynaklar

- [Microsoft Learn: Overview of methods (C#)](https://learn.microsoft.com/en-us/dotnet/csharp/methods)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
