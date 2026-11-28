---
title: Sınıf metotları (Class Methods)
description: Sınıf metodu teriminin dillere göre anlamı; Python'da @classmethod ve cls parametresi, alt sınıfı tanıyan alternatif yapıcılar ve @staticmethod farkı; Smalltalk ve Ruby'de sınıf tarafı; C#'ta statik metotların ezilememesi, CS0112 ve C# 11 statik soyut arayüz üyeleriyle T.Olustur().
---

# Sınıf metotları (Class Methods)

"Sınıf metodu" (**class method**) sözcüğü her dilde aynı şeyi anlatmaz. Java'nın resmi eğitimi statik metotlara "class methods" der. Python'da ise sınıf metodu statik metottan ayrı bir şeydir: Gizli ilk parametre olarak nesneyi değil, sınıfın kendisini alır. Smalltalk ve Ruby'de sınıflar da birer nesne olduğu için sınıf metodu, o nesnenin kendi metodudur. Bu sayfa bu anlamları yan yana koyar ve C#'ın neden yalnızca birine sahip olduğunu, eksik kalan parçayı C# 11'in nasıl kısmen tamamladığını gösterir.

::: info Bu konuda
- "Sınıf metodu" teriminin dillere göre anlamı
- Python'da üç metot türü: örnek metodu, `@classmethod`, `@staticmethod`
- `cls` ile alternatif yapıcılar: alt sınıfı tanıyan fabrika
- Sınıf metodu da ezilebilir
- Smalltalk ve Ruby: sınıf da bir nesnedir
- C#'ta sınıf alıcısı yok: statik metotlar ezilemez (CS0112)
- C# 11 statik soyut arayüz üyeleri: `T.Olustur()`
- Dilleri karşılaştıran bir tablo
:::

## Bir terim, üç anlam

Bir metot çağrısında noktanın solunda duran şeye alıcı (**receiver**) denir. [Örnek metotları](./instance-methods) sayfasında gördüğünüz gibi, örnek metodunun alıcısı bir nesnedir ve metoda gizli bir parametre olarak (`this`) gider. "Sınıf metodu" teriminin dillere göre farklı anlamlarını ayırmanın en kolay yolu, aynı soruyu sormaktır: **Gizli ilk parametreye ne gelir?**

<OopClassMethodsReceiverDiagram />

- **Java ve C#'ta** sınıf düzeyindeki metodun gizli parametresi yoktur. Java eğitiminde bunlara "class methods" denir ve "sınıf adıyla çağrılmalıdır" kuralı konur; aynı belge, bu metotların `this` kullanamayacağını da söyler. C# belgeleri aynı şeye "static method" der. Bu metotlar [Statik metotlar](./static-methods) sayfasında anlatılıyor.
- **Python'da** `@classmethod` ile işaretlenen metot, gizli ilk parametre olarak sınıfı alır. Python belgesi bunu "örnek metodu nasıl örneği alıyorsa, sınıf metodu da sınıfı örtük ilk argüman olarak alır" diye tanımlar ve hemen ardından uyarır: Sınıf metotları C++ ya da Java'daki statik metotlardan farklıdır.
- **Smalltalk ve Ruby'de** sınıfın kendisi bir nesnedir ve sınıf metodu, bu nesneye gönderilen bir mesajın karşılığıdır. Python'un yaklaşımı bu aileye yakındır.

Bu sayfanın geri kalanında "sınıf metodu" sözünü ikinci ve üçüncü anlamda, yani alıcısı sınıf olan metot anlamında kullanacağız. Birinci anlam için "statik metot" diyeceğiz.

## Python'da üç metot türü

Python'da bir sınıfın içine üç tür metot yazılabilir. Aşağıdaki program her birinin gizli parametresini yazdırıyor:

```python
class Sayac:
    adet = 0

    def __init__(self, ad):
        self.ad = ad
        Sayac.adet += 1

    def tanit(self):
        return f"örnek metodu, self = {self.ad}"

    @classmethod
    def kac_tane(cls):
        return f"sınıf metodu, cls = {cls.__name__}, adet = {cls.adet}"

    @staticmethod
    def gecerli_ad_mi(ad):
        return f"statik metot, gizli parametre yok, sonuç = {len(ad) > 0}"


mutfak = Sayac("mutfak")
salon = Sayac("salon")

print(mutfak.tanit())
print(Sayac.kac_tane())
print(mutfak.kac_tane())
print(Sayac.gecerli_ad_mi("balkon"))
print(type(Sayac))
```

```text
örnek metodu, self = mutfak
sınıf metodu, cls = Sayac, adet = 2
sınıf metodu, cls = Sayac, adet = 2
statik metot, gizli parametre yok, sonuç = True
<class 'type'>
```

Satır satır:

- `tanit(self)` sıradan bir örnek metodudur. `self`, C#'taki `this`'in karşılığıdır; Python'da yalnızca açıkça yazılır.
- `@classmethod` bir dekoratördür (**decorator**): Altındaki fonksiyonu sarıp davranışını değiştiren bir işarettir. `kac_tane(cls)` metoduna nesne değil, `Sayac` sınıfı gelir. `cls.adet` bu yüzden sınıf düzeyindeki sayaçtır: 2. Sınıf düzeyindeki veriler [Statik özellikler](./static-properties) sayfasında anlatılıyor.
- `mutfak.kac_tane()` bir nesne üzerinden çağrıldı, ama `cls` yine `Sayac` oldu. Python belgesi bunu açıkça söyler: Sınıf metodu nesne üzerinden çağrılırsa, nesnenin yalnızca sınıfı kullanılır.
- `@staticmethod` ile işaretlenen `gecerli_ad_mi`, hiçbir gizli parametre almaz. Python'da C# ve Java'nın statik metoduna en yakın şey budur.
- Son satır, `cls`'e gelen şeyin ne olduğunu gösteriyor: `Sayac` sınıfının kendisi de bir nesnedir ve türü `type`'tır. Python'da sınıflar, program çalışırken elinizde tutabileceğiniz değerlerdir.

::: tip Akılda tutun
Python'da metodun türünü gizli ilk parametre belirler: `self` alan örnek metodu, `cls` alan sınıf metodu, hiçbirini almayan statik metottur.
:::

## Alternatif yapıcılar: alt sınıfı tanıyan fabrika

Peki bir metoda sınıfın kendisinin gelmesi ne işe yarar? En yaygın kullanım, nesneyi farklı bir girdiden üreten alternatif yapıcılardır. Python belgesi de `@classmethod`'u "alternatif sınıf yapıcıları oluşturmak için kullanışlı" diye tanıtır. Fark, sınıftan bir alt sınıf türetildiğinde ortaya çıkar. Aynı işi bir sınıf metodu ve bir statik metotla yazalım:

```python
class Sicaklik:
    def __init__(self, celsius):
        self.celsius = celsius

    @classmethod
    def fahrenheitten(cls, derece):
        return cls((derece - 32) * 5 / 9)

    @staticmethod
    def fahrenheitten_statik(derece):
        return Sicaklik((derece - 32) * 5 / 9)

    def __repr__(self):
        return f"{type(self).__name__}({self.celsius:.1f} °C)"


class OdaSicakligi(Sicaklik):
    def konforlu_mu(self):
        return 20 <= self.celsius <= 24


print(Sicaklik.fahrenheitten(77))
print(OdaSicakligi.fahrenheitten(71.6))
print(OdaSicakligi.fahrenheitten(71.6).konforlu_mu())

statik = OdaSicakligi.fahrenheitten_statik(71.6)
print(statik)
print(statik.konforlu_mu())
```

```text
Sicaklik(25.0 °C)
OdaSicakligi(22.0 °C)
True
Sicaklik(22.0 °C)
Traceback (most recent call last):
  File "alternatif.py", line 28, in <module>
    print(statik.konforlu_mu())
          ^^^^^^^^^^^^^^^^^^
AttributeError: 'Sicaklik' object has no attribute 'konforlu_mu'
```

`OdaSicakligi`, `Sicaklik`'tan türeyen ve bir metot ekleyen bir alt sınıftır (**subclass**). Kalıtımın ayrıntıları [Türetilmiş sınıf](./derived-class) sayfasında anlatılıyor; burada yalnızca alt sınıfın taban sınıfın metotlarını devraldığını bilmeniz yeterli.

- `fahrenheitten` nesneyi `cls(...)` ile üretiyor. `OdaSicakligi.fahrenheitten(71.6)` çağrısında `cls`, `OdaSicakligi` oldu ve metot bir `OdaSicakligi` nesnesi döndürdü. Alt sınıfın `konforlu_mu` metodu bu yüzden çalıştı.
- `fahrenheitten_statik` ise nesneyi `Sicaklik(...)` ile üretiyor; sınıfın adı kodun içine yazılmış. Alt sınıf üzerinden çağrılsa da ne üreteceğini değiştiremez: Sonuç bir `Sicaklik` oldu ve `konforlu_mu` bulunamadı.

<OopClassMethodsSubclassDiagram />

Python'un kendi kütüphanesi de bu kalıbı kullanır. Belgeye göre `dict.fromkeys` bir sınıf metodudur. `dict`'ten türeyen bir sınıf üzerinden çağrıldığında o sınıfın nesnesini döndürür:

```python
class Envanter(dict):
    pass


bos = Envanter.fromkeys(["kalem", "silgi"], 0)
print(type(bos).__name__, bos)
```

```text
Envanter {'kalem': 0, 'silgi': 0}
```

::: tip Akılda tutun
Alternatif yapıcıyı Python'da `@classmethod` ile yazın ve nesneyi `cls(...)` ile üretin. Sınıf adını koda gömen bir fabrika, alt sınıflar için yanlış türde nesne üretir.
:::

### Sınıf metodu da ezilebilir

`cls` gerçek bir alıcı olduğu için, `cls` üzerinden çağrılan başka bir sınıf metodu da alt sınıfta yeniden yazılabilir. Bir alt sınıfın, taban sınıftan gelen bir metodu kendi sürümüyle değiştirmesine ezmek (**override**) denir:

```python
class Rapor:
    @classmethod
    def baslik(cls):
        return f"== {cls.tur()} raporu =="

    @classmethod
    def tur(cls):
        return "Genel"


class SatisRaporu(Rapor):
    @classmethod
    def tur(cls):
        return "Satış"


print(Rapor.baslik())
print(SatisRaporu.baslik())
```

```text
== Genel raporu ==
== Satış raporu ==
```

`baslik` yalnızca `Rapor`'da yazıldı. `SatisRaporu.baslik()` çağrısında `cls`, `SatisRaporu` olduğu için `cls.tur()` alt sınıfın sürümünü buldu. Sınıf metotları, örnek metotlarının nesneler arasında yaptığını sınıflar arasında yapar: Aynı çağrı, alıcıya göre farklı kod çalıştırır. Bu örneği birazdan C#'ta tekrar yazacağız.

## Smalltalk ve Ruby: sınıf da bir nesnedir

Sınıf metodu fikrinin kaynağı Smalltalk'tır. Smalltalk'ta sınıflar da birer nesnedir. Bir nesneye bir mesaj gönderdiğinizde, nesnenin sınıfı o mesaja karşılık gelen metodu arar. Peki bir sınıfa mesaj gönderildiğinde metot nerede aranır? Sınıfın da bir sınıfı vardır. Bir sınıfın sınıfına metasınıf (**metaclass**) denir. Wikipedia'nın bu konudaki maddesine göre Smalltalk-80, her `C` sınıfı için ona özel bir `C class` metasınıfı tanıttı. Sınıf metotları, örnek metotlarının sınıfa ait olması gibi, bu metasınıfa aittir. Smalltalk'ın tarihteki yeri [OOP'nin tarihçesi](../01-introduction/history) sayfasında anlatılıyor.

Smalltalk'tan türeyen ve bugün de geliştirilen Pharo dili üzerine yazılmış *Pharo by Example 5.0* kitabı (Ducasse, Zagidulin, Hess ve Chloupis), bu ikiliğin geliştirme ortamında nasıl göründüğünü anlatır: Sınıf tarayıcısı bir sınıfı ve metasınıfını tek bir şeyin iki yüzü gibi gösterir. Varsayılan görünüm örnek tarafıdır (**instance side**); bir düğmeyle sınıf tarafına (**class side**) geçilir. Kitaptaki örnekte `Color blue` ifadesi, `Color` sınıfına `blue` mesajını gönderir; bu yüzden `blue` metodu `Color`'ın sınıf tarafında yazılıdır. Kitap bir karşılaştırma da yapar: Pharo'da sınıf metotlarında kalıtım, ezme ve taban sınıfın sürümünü çağırma çalışır; Java'nın statik metotlarında çalışmaz.

Ruby aynı fikri farklı bir yazımla sunar. Ruby belgesine göre `def self.olustur` biçiminde tanımlanan metot bir "sınıf metodudur", yani örneğe değil sınıfa tanımlanmış bir metottur. Belge bunun özel bir sözdizimi olmadığını da vurgular: Sınıflar nesne olduğu için, sınıf metodu eklemek, sınıf nesnesine bir metot eklemekten ibarettir. Ruby bu tür metotlara tekil metot (**singleton method**) der.

::: tip Akılda tutun
Smalltalk, Ruby ve Python'da sınıf metodu gerçek bir alıcıya sahiptir: sınıf nesnesinin kendisi. Alıcı olduğu için alt sınıflarda ezilebilir ve çağrıldığı sınıfa göre farklı çalışabilir.
:::

## C#'ta sınıf alıcısı yok

C#'ta sınıflar program çalışırken bir mesaj alabilen nesneler değildir; sınıf düzeyindeki metotların gizli bir parametresi de yoktur. Microsoft'un statik üyeler sayfası sonucu tek cümleyle söyler: Statik metotlar aşırı yüklenebilir ama ezilemez, çünkü sınıfa aittirler, sınıfın herhangi bir örneğine değil. Python'daki rapor örneğini C#'ta yazalım:

```csharp
Console.WriteLine(Rapor.Baslik());
Console.WriteLine(SatisRaporu.Baslik());
Console.WriteLine(SatisRaporu.Tur());

class Rapor
{
    public static string Baslik() => $"== {Tur()} raporu ==";
    public static string Tur() => "Genel";
}

class SatisRaporu : Rapor
{
    public static new string Tur() => "Satış";
}
```

```text
== Genel raporu ==
== Genel raporu ==
Satış
```

İkinci satır Python'dakinden farklı. Nedenini adım adım görelim:

- `SatisRaporu`, `Rapor`'dan türüyor ve kendi `Tur` metodunu yazıyor. Önündeki `new` sözcüğü, "taban sınıftaki aynı adlı üyeyi bilerek gizliyorum" demektir.
- `SatisRaporu.Baslik()` yazılabildi, çünkü statik üyeler de miras alınır. Ama `SatisRaporu`'nun kendi `Baslik` metodu yok; bu çağrı, `Rapor.Baslik()` çağrısının başka bir yazımıdır.
- `Rapor.Baslik` içindeki `Tur()` çağrısı, derleyici `Rapor` sınıfını derlerken `Rapor.Tur`'a bağlandı. Çağrıyı kimin yaptığı bilgisi metoda hiç ulaşmaz, çünkü ulaştıracak bir `cls` yoktur. Sonuç her zaman "Genel"dir.
- `SatisRaporu.Tur()` ise doğrudan alt sınıfın metodunu çağırdığı için "Satış" yazdı.

Python'daki gibi davranması için `Tur`'u ezilebilir yapmayı deneyelim:

```csharp
Console.WriteLine(SatisRaporu.Baslik());

class Rapor
{
    public static string Baslik() => $"== {Tur()} raporu ==";
    public static virtual string Tur() => "Genel";
}

class SatisRaporu : Rapor
{
    public static override string Tur() => "Satış";
}
```

```text
error CS0112: A static member cannot be marked as 'virtual'
error CS0112: A static member cannot be marked as 'override'
warning CS0108: 'SatisRaporu.Tur()' hides inherited member 'Rapor.Tur()'. Use the new keyword if hiding was intended.
```

Derleyici iki sözcüğü de reddetti. `virtual` ve `override`, çağrının alıcıya göre seçilmesini sağlayan sözcüklerdir; statik bir üyede seçimi yapacak bir alıcı olmadığı için anlamsızdırlar. Uyarı da ilginçtir: `override` reddedilince geriye "aynı adlı statik bir metot" kalır ve derleyici bunun taban sınıftaki metodu gizlediğini söyler. İlk programdaki `new` sözcüğü bu uyarıyı susturmak içindi. Gizleme (`new`) ile ezme (`override`) arasındaki fark Metot Kavramları bölümünde ayrıntılı ele alınacak.

::: warning Statik metodu alt sınıf adıyla çağırmak yanıltıcıdır
`SatisRaporu.Baslik()` derlenir ve çalışır, ama okuyan kişiye "satış raporunun başlığı" izlenimi verir. Oysa çalışan kod `Rapor.Baslik()`'tir ve alt sınıftan hiçbir şey bilmez. Statik bir üyeyi her zaman onu tanımlayan sınıfın adıyla çağırın: `Rapor.Baslik()`. Böylece kod ne yapıyorsa onu söyler.
:::

C#'ta Python'un sınıf metodunun yaptığı işi yapmanın iki yolu vardır. Birincisi, davranışı örnek metotlarına taşımak ve `virtual` / `override` kullanmaktır; çağrı o zaman nesnenin türüne göre seçilir. Bu, Çok Biçimlilik bölümünün konusudur. İkincisi, C# 11 ile gelen ve genel kodda çalışan bir araçtır.

## C# 11: statik soyut arayüz üyeleri

Arayüz (**interface**), bir türün hangi üyelere sahip olacağını söyleyen, gövdesiz bir sözleşmedir. Arayüzler Soyutlama bölümünde ayrıntılı ele alınacak; burada yalnızca bir özelliğine bakacağız. C# 11 (2022), arayüzlere `static abstract` üyeler yazmanıza izin verdi. Böyle bir üye, arayüzü uygulayan her sınıfın aynı imzalı bir **statik** metot yazmasını zorunlu kılar. Bir genel tür (**generic**) parametresi `T` bu arayüzle kısıtlandığında, `T.Olustur(...)` yazabilirsiniz. Genel türler [Genel sınıf](./generic-class) sayfasında anlatılıyor; `T`'yi şimdilik "çağıranın seçeceği bir tür" diye okuyun.

```csharp
List<Sicaklik> olcumler = HepsiniOku<Sicaklik>(["21", "-3", "38"]);
List<Urun> urunler = HepsiniOku<Urun>(["kalem", "defter"]);

Console.WriteLine(string.Join(" | ", olcumler));
Console.WriteLine(string.Join(" | ", urunler));

static List<T> HepsiniOku<T>(string[] satirlar) where T : IMetindenOlusturulabilir<T>
{
    List<T> sonuc = [];
    foreach (string satir in satirlar)
        sonuc.Add(T.Olustur(satir));
    return sonuc;
}

interface IMetindenOlusturulabilir<T> where T : IMetindenOlusturulabilir<T>
{
    static abstract T Olustur(string metin);
}

sealed class Sicaklik(int celsius) : IMetindenOlusturulabilir<Sicaklik>
{
    public static Sicaklik Olustur(string metin) => new(int.Parse(metin));
    public override string ToString() => $"{celsius} °C";
}

sealed class Urun(string ad) : IMetindenOlusturulabilir<Urun>
{
    public static Urun Olustur(string metin) => new(metin.ToUpperInvariant());
    public override string ToString() => $"Ürün: {ad}";
}
```

```text
21 °C | -3 °C | 38 °C
Ürün: KALEM | Ürün: DEFTER
```

Programın parçaları:

- `IMetindenOlusturulabilir<T>` arayüzü tek bir şey ister: `T` döndüren, `string` alan statik bir `Olustur` metodu. `where T : IMetindenOlusturulabilir<T>` kısıtı, `T` yerine yalnızca bu arayüzü uygulayan türlerin verilebileceğini söyler. Arayüzün kendi tür parametresini kendisiyle kısıtlaması, Microsoft'un örneklerinde de kullanılan bir kalıptır.
- `Sicaklik` ve `Urun` arayüzü uygular ve her biri kendi statik `Olustur` metodunu yazar.
- `HepsiniOku<T>` tek bir genel metottur. İçindeki `T.Olustur(satir)` çağrısı, `HepsiniOku<Sicaklik>` için `Sicaklik.Olustur`, `HepsiniOku<Urun>` için `Urun.Olustur` olur.

Python'daki `cls.tur()` ile `T.Olustur()` arasındaki benzerliğe dikkat edin. İkisinde de "hangi sınıfın metodu?" sorusunu çağıran cevaplar. Fark, cevabın kaynağındadır: Python'da çalışma anında gelen bir sınıf nesnesi, C#'ta çağrıda yazılan bir tür argümanı (**type argument**).

<OopClassMethodsTypeArgumentDiagram />

Bu üyeler sıradan bir statik metot gibi çağrılamaz. Aşağıdaki programın ilk ve üçüncü satırı derlenmez:

```csharp
var a = IMetindenOlusturulabilir<Sicaklik>.Olustur("21");
IMetindenOlusturulabilir<Sicaklik> b = new Sicaklik(5);
var c = b.Olustur("21");

// IMetindenOlusturulabilir<T> ve Sicaklik önceki programdakiyle aynı
```

```text
error CS8926: A static virtual or abstract interface member can be accessed only on a type parameter.
error CS0176: Member 'IMetindenOlusturulabilir<Sicaklik>.Olustur(string)' cannot be accessed with an instance reference; qualify it with a type name instead
```

- **CS8926**: Arayüzün statik soyut üyesine yalnızca bir tür parametresi (`T`) üzerinden ulaşılabilir. Arayüzün kendisinde bir gövde yoktur; çağrılacak bir kod da yoktur.
- **CS0176**: Arayüz türündeki bir değişken bir nesneyi gösterir. Statik üye nesneye değil türe ait olduğu için, nesne üzerinden çağrılamaz. Aynı hatayı [Örnek](../02-core-concepts/instance#ornek-uyesi-mi-statik-uye-mi) sayfasında, sınıfın statik özelliğinde görmüştünüz.

Arayüzü uygulayan bir sınıf `Olustur` metodunu yazmayı unutursa derleyici sınıfın bildiriminde durur:

```text
error CS0535: 'Sicaklik' does not implement interface member 'IMetindenOlusturulabilir<Sicaklik>.Olustur(string)'
```

### .NET'teki karşılıkları

Microsoft'un belgesine göre bu özelliğin asıl amacı genel matematiktir (**generic math**): .NET 7, `+` gibi operatörleri ve `Zero` gibi değerleri statik soyut üyeler olarak tanımlayan `INumber<T>` gibi arayüzler getirdi. `int.Parse` gibi metotlar da .NET 7'den beri `IParsable<TSelf>` arayüzünün statik `Parse` üyesini uygular:

```csharp
using System.Numerics;

Console.WriteLine(Topla([3, 4, 5]));
Console.WriteLine(Topla([1.5, 2.25]));
Console.WriteLine(Oku<int>("42") + 1);
Console.WriteLine(Oku<bool>("true"));

static T Topla<T>(T[] sayilar) where T : INumber<T>
{
    T toplam = T.Zero;
    foreach (T sayi in sayilar)
        toplam += sayi;
    return toplam;
}

static T Oku<T>(string metin) where T : IParsable<T> => T.Parse(metin, null);
```

```text
12
3,75
43
True
```

`Topla` tek bir kez yazıldı, ama hem `int` hem `double` dizisini topladı. `T.Zero` ve `+=`, her tür için o türün kendi statik üyeleridir. `3,75`'teki virgül, programın Türkçe bölge ayarıyla çalışmasından gelir. `Oku<int>` ve `Oku<bool>` da aynı biçimde `int.Parse` ile `bool.Parse`'a ulaştı.

::: tip Akılda tutun
C#'ta statik metotlar alıcıya göre seçilmez. "Her sınıfın kendi sürümü" gerekiyorsa ya örnek metotlarını `virtual` yapın ya da statik soyut bir arayüz üyesi tanımlayıp onu genel kodda `T.Metot()` ile çağırın.
:::

## Dilleri karşılaştırma

| Dil | "Sınıf metodu" ne demek? | Gizli ilk parametre | Alt sınıfta ezilebilir mi? |
| --- | --- | --- | --- |
| Java | `static` metot (resmi eğitimde "class method") | Yok | Hayır, alt sınıftaki aynı imzalı metot onu gizler |
| C# | `static` metot | Yok | Hayır, yalnızca gizlenir (`new`); `virtual` CS0112 verir |
| C# 11 ve sonrası | `static abstract` arayüz üyesi | Yok; sınıfı tür argümanı `T` seçer | Her uygulayan tür kendi sürümünü yazar |
| Python | `@classmethod` | `cls`: çağrıdaki sınıf | Evet |
| Python | `@staticmethod` (sınıf metodu değildir) | Yok | Bir sınıf metodu içinden `cls` üzerinden çağrılırsa alt sınıfınki bulunur |
| Smalltalk | Sınıf tarafındaki metot, metasınıfa ait | Sınıf nesnesi | Evet |
| Ruby | `def self.ad` ile tanımlanan tekil metot | Sınıf nesnesi (`self`) | Evet |

Python satırındaki son not bir ayrıntıdır: `@staticmethod` gizli parametre almaz, ama Python'da bir adın hangi sınıfta aranacağı çağrıyı yapan ifadeye bağlıdır. Bir sınıf metodu `cls.yardimci()` yazarsa, alt sınıfta yeniden tanımlanmış statik `yardimci` bulunur. Bu, C# ile Python arasındaki farkın özüdür: Python'da sınıf, çalışma anında elde tutulan bir değerdir; C#'ta derleyicinin bildiği bir addır.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| sınıf metodu | class method | Dile göre ya statik metot (Java) ya da alıcısı sınıf olan metot (Python, Smalltalk, Ruby). |
| alıcı | receiver | Metot çağrısında noktanın solundaki, metodun üzerinde çalıştığı şey. |
| dekoratör | decorator | Python'da bir fonksiyonu sarıp davranışını değiştiren `@ad` işareti. |
| alternatif yapıcı | alternative constructor | Nesneyi farklı bir girdiden üreten, adı olan fabrika metodu. |
| alt sınıf | subclass | Başka bir sınıftan türeyen sınıf. |
| ezmek | override | Alt sınıfın, taban sınıftan gelen bir metodu kendi sürümüyle değiştirmesi. |
| gizlemek | hide | Alt sınıfta aynı adla yeni bir üye yazıp taban sınıftakini örtmek (`new`). |
| metasınıf | metaclass | Bir sınıfın sınıfı; Smalltalk'ta sınıf metotları burada durur. |
| sınıf tarafı / örnek tarafı | class side / instance side | Smalltalk ortamlarında sınıf metotlarının ve örnek metotlarının yazıldığı iki görünüm. |
| tekil metot | singleton method | Ruby'de tek bir nesneye, örneğin bir sınıf nesnesine tanımlanan metot. |
| arayüz | interface | Bir türün hangi üyelere sahip olacağını söyleyen sözleşme. |
| statik soyut arayüz üyesi | static abstract interface member | Uygulayan her türün statik olarak yazmak zorunda olduğu arayüz üyesi (C# 11). |
| tür argümanı | type argument | Genel bir türe ya da metoda çağrıda verilen gerçek tür: `HepsiniOku<Sicaklik>`. |
| genel matematik | generic math | Sayısal algoritmaları bütün sayı türleri için bir kez yazmayı sağlayan .NET 7 arayüzleri. |

## Özet

::: tip Özet
- "Sınıf metodu" Java'da statik metot, Python, Smalltalk ve Ruby'de ise alıcısı sınıf olan metot demektir. Ayırt etmek için gizli ilk parametreye ne geldiğine bakın.
- Python'da `self` alan örnek metodu, `cls` alan `@classmethod`, gizli parametre almayan `@staticmethod`'dur.
- `@classmethod` ile yazılan alternatif yapıcı, `cls(...)` sayesinde alt sınıf üzerinden çağrıldığında alt sınıfın nesnesini üretir; sınıf adını koda gömen statik metot üretemez.
- Smalltalk'ta sınıf metotları sınıfın metasınıfına aittir; Ruby'de sınıf nesnesinin tekil metotlarıdır. İkisinde de ezilebilirler.
- C#'ta statik metotların alıcısı yoktur; derleme anında bağlanırlar, aşırı yüklenebilir ama ezilemezler. `static virtual` bir sınıfta CS0112 verir.
- C# 11'in statik soyut arayüz üyeleri, genel kodda `T.Olustur()` yazmayı sağlar; hangi sınıfın metodunun çalışacağını tür argümanı belirler. .NET 7'nin `INumber<T>` ve `IParsable<TSelf>` arayüzleri bunun üzerine kuruludur.
:::

## Kaynaklar

- [Python documentation: Built-in Functions, classmethod and staticmethod](https://docs.python.org/3/library/functions.html)
- [Python documentation: Built-in Types, dict.fromkeys](https://docs.python.org/3/library/stdtypes.html)
- [Oracle Java Tutorials: Understanding Class Members](https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html)
- [Oracle Java Tutorials: Overriding and Hiding Methods](https://docs.oracle.com/javase/tutorial/java/IandI/override.html)
- [Ruby documentation: Methods](https://docs.ruby-lang.org/en/master/syntax/methods_rdoc.html)
- [Wikipedia: Metaclass](https://en.wikipedia.org/wiki/Metaclass)
- [Ducasse, Zagidulin, Hess, Chloupis: Pharo by Example 5.0, The Instance Side and the Class Side](https://eng.libretexts.org/Bookshelves/Computer_Science/Programming_Languages/Book%3A_Pharo_by_Example_5.0_(Ducasse_Zagidulin_Hess_and_Chloupis)/06%3A_The_Pharo_Object_Model/6.05%3A_The_Instance_Side_and_the_Class_Side)
- [Microsoft Learn: Static Classes and Static Class Members](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/static-classes-and-static-class-members)
- [Microsoft Learn: Explore static virtual members in C# interfaces](https://learn.microsoft.com/en-us/dotnet/csharp/advanced-topics/interface-implementation/static-virtual-interface-members)
- [Microsoft Learn: IParsable&lt;TSelf&gt; Interface](https://learn.microsoft.com/en-us/dotnet/api/system.iparsable-1)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
