---
title: Statik özellikler (Static Properties)
description: Sınıfa ait, bütün nesnelerin paylaştığı veriler; bir sayaç örneği ve static'i unutmak, statik verinin ömrü, genel sınıflarda her kapalı tür için ayrı değer, Python'da sınıf değişkeni ve paylaşılan liste tuzağı, JavaScript'te static alanlar ve alt sınıflar, küresel durum tuzakları ve iş parçacığı güvenliği.
---

# Statik özellikler (Static Properties)

Bazı veriler tek bir nesneye değil, sınıfın bütününe aittir: Şimdiye kadar kaç sipariş oluşturulduğu, son verilen sipariş numarası, bütün nesnelerin kullandığı bir ayar. Bu veriler statik özelliklerde (**static properties**) tutulur; kaç nesne olursa olsun tek bir kopyaları vardır. Bu sayfa statik verinin nasıl çalıştığını ve neden dikkatli kullanılması gerektiğini anlatıyor: Programın her yerinden erişilebilen tek bir değer, hem testlerde hem de aynı anda çalışan kodda sorun çıkarır.

::: info Bu konuda
- Sınıfa ait veri: tek kopya, türün adıyla erişim
- Bir sayaç örneği ve `static`'i unutmak
- Statik veri ne zaman oluşur, ne kadar yaşar?
- Genel sınıflarda her kapalı tür için ayrı değer
- Python: sınıf değişkeni ve paylaşılan liste tuzağı
- JavaScript: `static` alanlar ve alt sınıflar
- Küresel durum tuzakları: testler ve gizli bağımlılıklar
- İş parçacığı güvenliği: `++` ve `Interlocked.Increment`
:::

## Sınıfa ait veri

Örnek üyeleri ile statik üyeler arasındaki ayrımı [Sınıf tabanlı programlama](../01-introduction/class-based-programming#ornek-uyeleri-ve-statik-uyeler) sayfasında, iki yöndeki derleme hatasını (`CS0120` ve `CS0176`) [Örnek](../02-core-concepts/instance#ornek-uyesi-mi-statik-uye-mi) konusunda gördünüz. Kısaca hatırlayalım:

- Microsoft'un belgesine göre bir statik üyenin, sınıftan kaç nesne oluşturulursa oluşturulsun yalnızca **bir kopyası** vardır. C# dil belirtimi de genel olmayan her sınıf için tek bir statik alan takımı bulunduğunu söyler.
- Statik üyelere sınıfın adıyla erişilir: `Siparis.ToplamSiparis`. C#, bir nesne üzerinden erişimi `CS0176` ile reddeder.
- Belgeye göre statik üyelerin iki yaygın kullanımı, oluşturulan nesneleri saymak ve bütün örneklerin paylaşması gereken bir değeri tutmaktır.

"Statik özellik" bu sayfada geniş anlamda kullanılıyor: sınıfa ait her veri. C#'ta bu veri bir statik alanda durur; dışarıya çoğu zaman bir statik özellik üzerinden açılır. Nesneye özgü veriler [Örnek özellikleri](./instance-properties) sayfasının konusu.

## Bir sayaç örneği

Her siparişe sırayla bir numara veren bir sınıf yazalım. Son verilen numara tek bir siparişe değil, bütün siparişlere aittir:

```csharp
var s1 = new Siparis("Kitap");
var s2 = new Siparis("Kalem");
var s3 = new Siparis("Defter");

Console.WriteLine(s1);
Console.WriteLine(s2);
Console.WriteLine(s3);
Console.WriteLine($"Toplam sipariş: {Siparis.ToplamSiparis}");

class Siparis
{
    private static int _sonNumara;

    public static int ToplamSiparis => _sonNumara;

    public int Numara { get; }
    public string Urun { get; }

    public Siparis(string urun)
    {
        _sonNumara++;
        Numara = _sonNumara;
        Urun = urun;
    }

    public override string ToString() => $"#{Numara}: {Urun}";
}
```

```text
#1: Kitap
#2: Kalem
#3: Defter
Toplam sipariş: 3
```

- `_sonNumara` statik bir alandır. Programda tek bir tane vardır ve varsayılan değeri 0'dır. Her yapıcı çağrısı aynı alanı bir artırır.
- `Numara` ise bir örnek özelliğidir. Yapıcı, statik sayacın o anki değerini her siparişin kendi `Numara`'sına kopyalar. Sayaç ilerlemeye devam etse de her sipariş kendi numarasını korur.
- `ToplamSiparis` statik ve salt okunur bir özelliktir. Sayacı dışarıya okunabilir olarak açar, ama değiştirilmesine izin vermez. Sınıfın dışındaki bir kod `_sonNumara`'yı sıfırlayamaz. Statik veride de kural aynıdır: Alan `private`, dışarıya açılan şey özellik.

### `static`'i unutmak

`_sonNumara` alanındaki `static` sözcüğünü silip programı yeniden çalıştıralım. `ToplamSiparis` statik kaldığı için derleyici programı durdurur:

```text
error CS0120: An object reference is required for the non-static field, method, or property 'Siparis._sonNumara'
```

Statik bir özellik "hangi siparişin `_sonNumara`'sı?" sorusunu cevaplayamaz. Ama `ToplamSiparis` hiç yazılmamış olsaydı derleyicinin itiraz edeceği bir şey kalmazdı. `ToplamSiparis` satırlarını da silince program derlenir ve şunu yazar:

```text
#1: Kitap
#1: Kalem
#1: Defter
```

Artık her sipariş kendi `_sonNumara` alanıyla doğar. Alan 0'dan başlar, yapıcı onu 1 yapar ve numara 1 olur. Bir sonraki sipariş yine 0'dan başlayan kendi alanını kullanır.

<OopStaticPropertiesOneCopyDiagram />

## Statik veri ne zaman oluşur, ne kadar yaşar?

Microsoft'un belgesine göre statik üyeler, onlara ilk kez erişilmeden önce başlatılır; statik bir sınıf da programın çalıştığı uygulama etki alanı (**application domain**) yaşadığı sürece bellekte kalır. Bu iki cümle iki pratik sonuç doğurur:

- **Başlatma kodu bir kez çalışır.** Statik bir alanın başlatıcısı ya da [statik yapıcı](../02-core-concepts/constructor#statik-yapıcılar), türe ilk erişimden önce ve yalnızca bir kez çalışır. Hiç değişmeyecek değerler için `const` ve `static readonly` arasındaki seçim [Alan](../02-core-concepts/field#const-ve-static-readonly) konusunda anlatıldı. Statik başlatmanın sırası ve ayrıntıları Static ve Dynamic Kavramları bölümünde ayrıntılı ele alınacak.
- **Statik bir alan bir nesneyi gösterdiği sürece o nesne toplanmaz.** Statik alanlar çöp toplayıcının köklerindendir. Statik bir listeye eklenen her nesne, listeden çıkarılana kadar program boyunca yaşar. [Nesne yaşam döngüsü](../02-core-concepts/object-lifecycle#yonetilen-kodda-bellek-sızıntısı) konusundaki bellek sızıntısı örnekleri bu yüzden çoğunlukla statik alanlarla başlar.

## Genel sınıflarda her kapalı tür için ayrı değer

"Statik verinin tek kopyası vardır" kuralının bir istisnası, [genel sınıflardır](./generic-class). C# dil belirtimine göre genel olmayan bir sınıfın tek bir statik alan takımı vardır; genel bir sınıfta ise her kapalı tür (**closed type**), yani `Depo<int>` ya da `Depo<string>` gibi tür argümanı verilmiş her biçim, kendi statik alan takımına sahiptir:

```csharp
var a = new Depo<int>();
var b = new Depo<int>();
var c = new Depo<string>();

Console.WriteLine($"Depo<int>   : {Depo<int>.OlusturulanSayisi}");
Console.WriteLine($"Depo<string>: {Depo<string>.OlusturulanSayisi}");
Console.WriteLine($"Depo<double>: {Depo<double>.OlusturulanSayisi}");
Console.WriteLine($"Bütün depolar: {DepoSayaci.Toplam}");

class Depo<T>
{
    public static int OlusturulanSayisi { get; private set; }

    public Depo()
    {
        OlusturulanSayisi++;
        DepoSayaci.Toplam++;
    }
}

static class DepoSayaci
{
    public static int Toplam { get; set; }
}
```

```text
Depo<int>   : 2
Depo<string>: 1
Depo<double>: 0
Bütün depolar: 3
```

`OlusturulanSayisi` tek bir sayaç değildir: `Depo<int>` iki, `Depo<string>` bir saydı, hiç kullanılmayan `Depo<double>` 0'da kaldı. Bütün depoları sayan değer, genel olmayan `DepoSayaci` sınıfına kondu ve tek kopya olarak kaldı.

<OopStaticPropertiesGenericDiagram />

Bu davranış bir tuzak olabilir: Genel bir sınıfa "bütün nesneler için" diye konan bir önbellek ya da sayaç, aslında her `T` için ayrıdır. Aynı davranış bilinçli olarak da kullanılır: Her tür için bir kez hesaplanıp saklanması gereken bir değer, genel bir sınıfın statik alanına konabilir. Konunun çalışma anındaki karşılığı [Genel sınıf](./generic-class#her-kapalı-turun-kendi-kodu-ve-kendi-statik-verisi-vardır) sayfasında anlatılıyor.

## Python: sınıf değişkeni ve paylaşılan liste tuzağı

Python'da `static` sözcüğü yoktur. Sınıf gövdesinde, metotların dışında değer verilen her ad bir sınıf değişkenidir (**class variable**) ve bütün nesneler onu paylaşır. Python'un resmi eğitim belgesi kuralı şöyle koyar: Örnek değişkenleri her nesneye özgü veriler içindir, sınıf değişkenleri ise bütün nesnelerin paylaştığı nitelikler ve metotlar içindir.

C#'taki sayacı Python'a çevirirken sık yapılan bir hata var:

```python
class Siparis:
    toplam = 0

    def __init__(self, urun):
        self.urun = urun
        self.toplam += 1


Siparis("Kitap")
s = Siparis("Kalem")

print(Siparis.toplam)
print(s.toplam)
print(s.__dict__)
```

```text
0
1
{'urun': 'Kalem', 'toplam': 1}
```

İki sipariş oluşturuldu, ama sınıfın sayacı 0'da kaldı. Sebep, `self.toplam += 1` satırının iki ayrı işlem olmasıdır:

1. **Okuma**: `self.toplam` okunurken nesnenin kendi `__dict__`'inde `toplam` yoktur, Python onu sınıfta bulur ve 0 döndürür.
2. **Yazma**: `self.toplam = 1` ataması ise sınıfa değil, **nesnenin** `__dict__`'ine yeni bir `toplam` ekler.

Son satır bunu gösteriyor: Kalem siparişinin kendi `toplam`'ı var ve sınıfınkini görünmez yapıyor. Buna gölgeleme (**shadowing**) denir. Belgeye göre aynı ad hem nesnede hem sınıfta varsa, nitelik araması nesneyi önceler. Doğru yazım, sınıfı açıkça göstermektir: `Siparis.toplam += 1`.

İkinci tuzak, değiştirilebilir bir nesneyi sınıf değişkeni yapmaktır. Python belgesi bu durumu bir köpeğin numaralarını tutan liste örneğiyle uyarır; aynısı bir alışveriş sepetinde de olur:

```python
class Sepet:
    urunler = []

    def __init__(self, sahip):
        self.sahip = sahip

    def ekle(self, urun):
        self.urunler.append(urun)


ayse = Sepet("Ayşe")
mert = Sepet("Mert")
ayse.ekle("Kitap")
mert.ekle("Kalem")

print(ayse.urunler)
print(mert.urunler)
print(ayse.urunler is Sepet.urunler)
```

```text
['Kitap', 'Kalem']
['Kitap', 'Kalem']
True
```

Bu kez gölgeleme olmadı, çünkü `self.urunler.append(...)` bir atama değildir: Python `self.urunler`'i okudu, sınıftaki tek listeyi buldu ve ona ekledi. İki sepet de aynı listeyi gösteriyor. `urunler = []` satırı, sınıf tanımlanırken **bir kez** çalıştı. Bu, [Sınıf alanları](./class-fields) sayfasında gördüğünüz JavaScript davranışının tersidir: JavaScript'te sınıf gövdesindeki `gecmis = []` başlatıcısı her nesne için yeniden çalışır.

Düzeltme, her nesneye ait verileri `__init__` içinde oluşturmaktır. İki düzeltmeyi birlikte uygulayan program şu çıktıyı verir:

```python
class Siparis:
    toplam = 0

    def __init__(self, urun):
        self.urun = urun
        Siparis.toplam += 1


class Sepet:
    def __init__(self, sahip):
        self.sahip = sahip
        self.urunler = []

    def ekle(self, urun):
        self.urunler.append(urun)


Siparis("Kitap")
Siparis("Kalem")
print(Siparis.toplam)

ayse = Sepet("Ayşe")
mert = Sepet("Mert")
ayse.ekle("Kitap")
mert.ekle("Kalem")
print(ayse.urunler, mert.urunler)
```

```text
2
['Kitap'] ['Kalem']
```

## JavaScript: `static` alanlar ve alt sınıflar

JavaScript'te sınıf gövdesinde `static` ile bildirilen alanlar sınıfın kendisine, yani yapıcı fonksiyona aittir. Bir alt sınıf işin içine girdiğinde ince bir fark ortaya çıkar. MDN'ye göre genel statik alanlar alt sınıflarda yeniden başlatılmaz, ama prototip zinciri üzerinden erişilebilir. Bunun ne demek olduğunu bir sayaçla görelim:

```javascript
class Siparis {
  static toplam = 0

  constructor(urun) {
    this.urun = urun
    this.constructor.toplam++
  }
}

class HediyeSiparisi extends Siparis { }

new Siparis('Kitap')
new HediyeSiparisi('Kalem')
new HediyeSiparisi('Defter')

console.log(Siparis.toplam, HediyeSiparisi.toplam)
console.log(Object.hasOwn(HediyeSiparisi, 'toplam'))
```

```text
1 3
true
```

Üç sipariş oluşturuldu, ama `Siparis.toplam` 1 diyor. `this.constructor`, nesnenin gerçek sınıfıdır. İlk hediye siparişinde `HediyeSiparisi.toplam` okunurken alt sınıfın kendi `toplam`'ı yoktu; değer prototip zincirinden, `Siparis`'ten geldi (1). Ama yazma işlemi `HediyeSiparisi`'nin **üzerine** yeni bir `toplam` ekledi (2). Bundan sonra iki sınıfın sayaçları ayrıldı. Python'daki `self.toplam += 1` tuzağının aynısıdır: Okuma zincirden gelir, yazma en yakın nesneye gider.

Sayacı her zaman sınıfın adıyla, `Siparis.toplam++` diye artırdığınızda çıktı `3 3` ve `false` olur: Tek bir sayaç vardır ve alt sınıf onu zincir üzerinden okur. C#'ta bu sorun yoktur. Aynı yapıyı C#'ta kurduğumuzda, taban sınıftaki statik `Toplam` özelliği `HediyeSiparisi.Toplam` adıyla da okunabildi ve iki ad da aynı değeri, 3'ü verdi: Genel olmayan bir sınıfın statik alanları alt sınıflarda çoğalmaz.

## Küresel durum tuzakları

Değiştirilebilir bir statik alan, programın her yerinden okunup yazılabilen bir küresel değişkendir (**global variable**). [Sınıf tabanlı programlama](../01-introduction/class-based-programming#ornek-uyeleri-ve-statik-uyeler) sayfasındaki uyarı bunu söylüyordu; şimdi sonucunu görelim. Aşağıdaki program, iki küçük testi kendi `Test` metoduyla çalıştırıyor. Fatura, KDV oranını statik bir ayardan okuyor:

```csharp
Test("İndirimli ürün testi", () =>
{
    Vergi.Oran = 0.10m;
    return new Fatura(100m).Toplam() == 110m;
});

Test("Normal ürün testi", () => new Fatura(100m).Toplam() == 120m);

static void Test(string ad, Func<bool> calistir) =>
    Console.WriteLine($"{ad}: {(calistir() ? "geçti" : "KALDI")}");

static class Vergi
{
    public static decimal Oran { get; set; } = 0.20m;
}

class Fatura(decimal tutar)
{
    public decimal Toplam() => tutar * (1 + Vergi.Oran);
}
```

```text
İndirimli ürün testi: geçti
Normal ürün testi: KALDI
```

İkinci testte hiçbir hata yok. Ama birinci test `Vergi.Oran`'ı 0,10 yaptı ve geri almadı; değer programın sonuna kadar öyle kaldı. Aynı iki testin sırasını değiştirdiğimizde ikisi de geçiyor:

```text
Normal ürün testi: geçti
İndirimli ürün testi: geçti
```

Sonucu kodun doğruluğu değil, testlerin hangi sırayla çalıştığı belirledi. Gerçek bir test projesinde yüzlerce test vardır ve statik bir değeri değiştiren her test, sonra çalışan bütün testleri etkileyebilir.

Aynı örnekte ikinci bir sorun daha var: **gizli bağımlılık** (**hidden dependency**). `Fatura`'nın yapıcısı yalnızca `tutar` istiyor. Sınıfı kullanan biri, sonucun bir yerdeki `Vergi.Oran`'a bağlı olduğunu imzadan göremez; bunu ancak kodun içini okuyarak öğrenir. Düzeltme, bağımlılığı görünür yapmaktır: Fatura ihtiyacı olan değeri yapıcısından alsın.

```csharp
var indirimli = new Fatura(100m, vergiOrani: 0.10m);
var normal = new Fatura(100m, vergiOrani: 0.20m);

Console.WriteLine(indirimli.Toplam());
Console.WriteLine(normal.Toplam());

class Fatura(decimal tutar, decimal vergiOrani)
{
    public decimal Toplam() => tutar * (1 + vergiOrani);
}
```

```text
110,00
120,00
```

Çıktıdaki virgül, programın Türkçe bölge ayarlarıyla çalıştırılmasından geliyor. Artık her fatura kendi oranını taşıyor; hiçbir nesne ötekinin sonucunu değiştiremez ve testlerin sırası önemsizdir. Bağımlılıkları dışarıdan vermek ve soyutlamalara bağlanmak SOLID bölümünde ayrıntılı ele alınacak.

::: warning Statik veriyi neyle sınırlamalı?
Statik alanlar sabitler, `static readonly` hazır nesneler, sayaçlar ve önbellekler için uygundur. Bir hesaplamanın sonucunu etkileyen, programın farklı yerlerinin farklı değer isteyebileceği her ayar, onu kullanan nesneye parametre olarak verilmelidir.
:::

## İş parçacığı güvenliği

Statik veri bütün programa açık olduğu için, aynı anda çalışan iş parçacıklarının (**threads**) en çok çatıştığı yer de odur. Aşağıdaki program aynı statik sayacı `Parallel.For` ile bir milyon kez, birden çok iş parçacığından artırıyor. İlk sayaç `++` kullanıyor, ikincisi `Interlocked.Increment`:

```csharp
Parallel.For(0, 1_000_000, _ => Sayac.Arttir());
Console.WriteLine($"++ ile          : {Sayac.Deger}");

Parallel.For(0, 1_000_000, _ => GuvenliSayac.Arttir());
Console.WriteLine($"Interlocked ile : {GuvenliSayac.Deger}");

static class Sayac
{
    private static int _deger;
    public static int Deger => _deger;
    public static void Arttir() => _deger++;
}

static class GuvenliSayac
{
    private static int _deger;
    public static int Deger => _deger;
    public static void Arttir() => Interlocked.Increment(ref _deger);
}
```

```text
++ ile          : 269543
Interlocked ile : 1000000
```

Bu çıktı her çalıştırmada değişir. 10 çekirdekli bir Mac'te dört çalıştırmada `++` ile sayaç 127609 ile 269543 arasında değerler verdi; hiçbiri bir milyona yaklaşmadı. `Interlocked` ile sayaç her seferinde tam 1000000 oldu.

Neden? Microsoft'un iş parçacığı belgesi bunu statik bir sayaçla, benzer bir örnekle anlatır: `_deger++` tek bir satırdır, ama işlemci için üç adımdır: değeri oku, bir ekle, geri yaz. İki iş parçacığı aynı değeri okursa ikisi de aynı sonucu yazar ve artışlardan biri kaybolur. Sonucun hangi iş parçacığının önce davrandığına bağlı olduğu bu hataya yarış durumu (**race condition**) denir.

<OopStaticPropertiesRaceDiagram />

`Interlocked.Increment`, belgesindeki tanımıyla bir değişkeni artırıp sonucu saklama işini **atomik** (**atomic**), yani bölünemeyen tek bir işlem olarak yapar. Arada başka bir iş parçacığı araya giremez. Birkaç alanı birlikte değiştirmeniz gerekiyorsa `lock` deyimi kullanılır; .NET 9 ve C# 13 bunun için ayrı bir `System.Threading.Lock` türü getirdi. Her iş parçacığının kendi kopyasını istediğiniz durumlar için de, statik alanı `[ThreadStatic]` niteliğiyle işaretlemek mümkündür.

Microsoft'un iş parçacığı kılavuzu, kütüphane yazanlara iki tavsiyede bulunur: Statik verileri varsayılan olarak iş parçacığı güvenli yapın ve statik durumu değiştiren statik metotlardan kaçının. Kılavuz gerekçesini de verir: Sunucu uygulamalarında statik durum istekler arasında paylaşılır, yani aynı kodu aynı anda birden çok iş parçacığı çalıştırabilir. Bir web API'sindeki statik bir sayaç ya da önbellek, bütün isteklerin ortak noktasıdır.

::: tip Akılda tutun
Değiştirilebilir statik veri hem küresel hem de paylaşılan durumdur. Sayaç gibi tek bir sayı için `Interlocked` kullanın; birden çok değeri birlikte değiştiriyorsanız kilit kullanın. En iyisi, değiştirilebilir statik veriye hiç ihtiyaç duymayacak biçimde tasarlamaktır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| statik özellik | static property | Sınıfa ait, bütün nesnelerin paylaştığı veri; tek kopyası vardır. |
| statik alan | static field | C#'ta sınıfa ait verinin saklandığı alan. |
| kapalı tür | closed type | Tür argümanları verilmiş genel tür, örneğin `Depo<int>`; kendi statik alanlarına sahiptir. |
| sınıf değişkeni | class variable | Python'da sınıf gövdesinde değer verilen, bütün nesnelerin paylaştığı ad. |
| gölgeleme | shadowing | Aynı adı daha yakın bir yerde tanımlayıp uzaktakini görünmez yapmak. |
| küresel değişken | global variable | Programın her yerinden okunup yazılabilen değişken. |
| gizli bağımlılık | hidden dependency | Bir sınıfın imzasında görünmeyen, kodunun içinden kullandığı dış değer. |
| iş parçacığı | thread | Program içinde aynı anda çalışabilen bağımsız bir yürütme akışı. |
| yarış durumu | race condition | Sonucun iş parçacıklarının hangi sırayla çalıştığına bağlı olduğu hata. |
| atomik işlem | atomic operation | Arasına başka bir iş parçacığının giremediği, bölünemeyen işlem. |
| uygulama etki alanı | application domain | .NET'te bir uygulamanın kodunun ve verisinin yaşadığı ortam. |

## Özet

::: tip Özet
- Statik verinin, kaç nesne olursa olsun tek bir kopyası vardır ve ona sınıfın adıyla erişilir. Statik alanı `private` tutup dışarıya salt okunur bir statik özellikle açın.
- `static` unutulunca her nesne kendi sayacıyla doğar. Statik bir üye o alanı kullanıyorsa derleyici `CS0120` verir; kullanmıyorsa program sessizce yanlış çalışır.
- Statik veri ilk erişimden önce başlatılır ve program boyunca yaşar. Statik bir alan bir nesneyi gösterdiği sürece çöp toplayıcı o nesneyi toplamaz.
- Genel sınıflarda her kapalı tür kendi statik alanlarını alır: `Depo<int>` ile `Depo<string>`'in sayaçları ayrıdır.
- Python'da sınıf gövdesindeki adlar sınıf değişkenidir. `self.ad += 1` nesnede yeni bir ad oluşturur; `self.liste.append(...)` ise sınıftaki tek listeyi değiştirir.
- JavaScript'te `this.constructor.toplam++` alt sınıfta ayrı bir sayaç oluşturabilir; statik alanı sınıfın adıyla değiştirin.
- Değiştirilebilir statik veri küresel durumdur: Testleri birbirine bağımlı yapar ve sınıfın bağımlılıklarını gizler. Gereken değeri yapıcıdan alın.
- `_deger++` atomik değildir; birden çok iş parçacığı artış kaybeder. Sayaçlar için `Interlocked.Increment`, birden çok alan için `lock` kullanın.
:::

## Kaynaklar

- [Microsoft Learn: Static Classes and Static Class Members](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/static-classes-and-static-class-members)
- [Microsoft Learn: C# language specification, Classes](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/classes)
- [Microsoft Learn: Managed threading best practices](https://learn.microsoft.com/en-us/dotnet/standard/threading/managed-threading-best-practices)
- [Microsoft Learn: Interlocked.Increment Method](https://learn.microsoft.com/en-us/dotnet/api/system.threading.interlocked.increment)
- [Python Tutorial: Classes, Class and Instance Variables](https://docs.python.org/3/tutorial/classes.html#class-and-instance-variables)
- [MDN: static](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/static)
