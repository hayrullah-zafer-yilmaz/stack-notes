---
title: Fonksiyonel programlama (Functional Programming)
description: Fonksiyonel programlamanın fikri ve kökleri (lambda hesabı, Lisp, Haskell, F#), saf fonksiyonlar ve yan etkiler, C#'ta readonly alanlar, record tipleri ve with ifadeleriyle değişmezlik, Func ile yüksek mertebeden fonksiyonlar, LINQ metot zincirleri, özyineleme ve fonksiyonel yaklaşımın ne zaman parladığı.
---

# Fonksiyonel programlama (Functional Programming)

Buyurgan bir programda değerler yerinde değişir: `toplam` önce 0'dır, sonra 8, sonra 10. Fonksiyonel programlama bu alışkanlığı tersine çevirir. Bir değeri değiştirmek yerine ondan yeni bir değer üretir ve programı, girdisini alıp sonucunu döndüren fonksiyonların birleşimi olarak kurar.

Bu yaklaşım matematikteki fonksiyon fikrine dayanır: f(x) = x² için f(3) her zaman 9'dur; bu hesabı yapmak dünyada hiçbir şeyi değiştirmez. Bu sayfada bu fikrin programlamadaki karşılıklarını, C#'ta onu nasıl uygulayabileceğinizi ve hangi durumlarda işinizi kolaylaştırdığını göreceksiniz.

::: info Bu konuda
- Fonksiyonel programlamanın temel fikri ve buyurgan yaklaşımla farkı
- Kökler: lambda hesabı, Lisp, Haskell ve F#
- Saf fonksiyonlar ve yan etkiler
- Değişmezlik: `readonly` alanlar, record tipleri ve `with` ifadeleri
- Fonksiyonları değer olarak kullanmak: `Func`, lambda ve yüksek mertebeden fonksiyonlar
- LINQ metot zincirleriyle veri boru hatları
- Döngü yerine özyineleme
- Fonksiyonel yaklaşımın parladığı ve zorlandığı yerler
:::

## Temel fikir

Fonksiyonel programlama (**functional programming**), hesaplamayı fonksiyonların uygulanması ve birleştirilmesi olarak gören bir paradigmadır. Microsoft'un LINQ belgeleri onu bildirimsel programlamanın bir biçimi olarak tanımlar ve buyurgan yaklaşımla şöyle karşılaştırır:

| Özellik | Buyurgan yaklaşım | Fonksiyonel yaklaşım |
| --- | --- | --- |
| Programcının odağı | Görevi nasıl yapacağı ve durum değişikliklerini nasıl takip edeceği | Hangi bilginin istendiği ve hangi dönüşümlerin gerektiği |
| Durum değişiklikleri | Önemli | Yok |
| Yürütme sırası | Önemli | Daha az önemli |
| Temel akış denetimi | Döngüler, koşullar, fonksiyon çağrıları | Fonksiyon çağrıları, özyineleme dahil |
| Temel çalışma birimi | Yapı ya da sınıf örnekleri | Değer olarak kullanılan fonksiyonlar ve veri koleksiyonları |

Bu tabloyu üç fikre indirebilirsiniz. Bu sayfanın geri kalanı her birini ayrı ayrı anlatır:

1. **Saf fonksiyonlar:** Sonucu yalnızca girdilerine bağlı olan, dışarıda hiçbir şeyi değiştirmeyen fonksiyonlar.
2. **Değişmezlik:** Bir kez oluşturulan verinin değiştirilmemesi; değişiklik gerektiğinde yeni bir kopya üretilmesi.
3. **Değer olarak fonksiyonlar:** Fonksiyonların değişkenlere konabilmesi, başka fonksiyonlara verilebilmesi ve fonksiyonlardan döndürülebilmesi.

## Kökler: lambda hesabından F#'a

Fonksiyonel programlamanın matematiksel temeli, matematikçi Alonzo Church'ün 1930'larda ortaya koyduğu lambda hesabıdır (**lambda calculus**). Lambda hesabı, hesaplamayı yalnızca fonksiyon tanımlamak ve fonksiyon uygulamakla ifade eden biçimsel bir sistemdir. C#'taki "lambda ifadesi" adı da buradan gelir.

Bu fikirlerin programlama dillerine taşınması birkaç dönüm noktasından geçti:

- **Lisp (1958):** John McCarthy, Lisp'i 1958'de MIT'de geliştirmeye başladı ve tasarımını 1960'ta *Communications of the ACM*'de yayımladı. Lisp, adsız fonksiyonlar için Church'ün gösteriminden yararlandı. Fortran'dan sonra bugün hala yaygın kullanılan en eski ikinci üst düzey dil olarak anılır.
- **Backus'un konuşması (1977):** FORTRAN'ın mimarı John Backus, 1977 Turing Ödülü konuşmasında buyurgan dillerin von Neumann makinesine fazla bağlı olduğunu savundu ve çıkış yolu olarak fonksiyonel bir programlama tarzı önerdi. Bu eleştiri [Buyurgan programlama](./imperative-programming) konusunda anlatıldı.
- **Haskell (1990):** İlk sürümü 1990'da tanımlanan Haskell, adını mantıkçı Haskell Curry'den alır. Saf fonksiyonel bir dildir: değişkenler yerinde değiştirilmez ve ifadeler ancak sonuçlarına ihtiyaç duyulduğunda hesaplanır (**lazy evaluation**, tembel değerlendirme). Son resmi tanımı Haskell 2010'dur.
- **F# (2005):** Don Syme'ın Microsoft Research'te tasarladığı F#, ML dil ailesindendir ve .NET üzerinde çalışır. Microsoft'un belgeleri dilin özellikleri arasında varsayılan olarak değişmezliği (**immutable by default**) ve birinci sınıf fonksiyonları sayar.

C# bu çizginin doğrudan bir üyesi değildir; nesne yönelimli bir dil olarak doğdu. Ama C# 3.0 (2007) ile lambda ifadelerini ve LINQ'i, C# 9 (2020) ile değişmez veri için record tiplerini aldı. Microsoft'un sürüm geçmişi C# 3.0 için, dili melez bir nesne yönelimli ve fonksiyonel dile dönüştürmenin temelini attığını söyler.

## Saf fonksiyonlar ve yan etkiler

Bir fonksiyon iki koşulu sağlıyorsa saf fonksiyondur (**pure function**):

1. **Aynı girdi, aynı çıktı.** Aynı argümanlarla kaç kez çağırırsanız çağırın aynı sonucu döndürür. Sonucu, saat, rastgele sayı ya da dışarıdaki bir değişken gibi parametrelerinde olmayan hiçbir şeye bağlı değildir.
2. **Yan etki yok.** Değer döndürmenin dışında hiçbir şey yapmaz: Dışarıdaki bir değişkeni değiştirmez, ekrana ya da dosyaya yazmaz, ağdan veri istemez.

Bir fonksiyonun değer döndürmenin dışında dünyada bıraktığı her iz bir yan etkidir (**side effect**). Aşağıdaki program aynı hesabı yapan iki fonksiyonu karşılaştırır:

```csharp
int toplamIndirim = 0;                         // dışarıdaki bir durum

Console.WriteLine(IndirimliFiyat(200, 10)); // → 180
Console.WriteLine(IndirimliFiyat(200, 10)); // → 180

Console.WriteLine(IndirimUygula(200, 10));
Console.WriteLine(IndirimUygula(200, 10));
Console.WriteLine(toplamIndirim);          // → 40

static int IndirimliFiyat(int fiyat, int yuzde)   // saf: yalnızca hesaplar
{
    return fiyat - fiyat * yuzde / 100;
}

int IndirimUygula(int fiyat, int yuzde)           // yan etkili
{
    int indirim = fiyat * yuzde / 100;
    toplamIndirim += indirim;                       // yan etki 1: dış değişkeni değiştirir
    Console.WriteLine($"İndirim uygulandı: {indirim}"); // yan etki 2: ekrana yazar
    return fiyat - indirim;
}
```

```text
180
180
İndirim uygulandı: 20
180
İndirim uygulandı: 20
180
40
```

İki fonksiyon da 180 döndürür. Fark, döndürdükleri değerin dışında kalan her şeydedir:

- `IndirimliFiyat` iki kez çağrıldı ve dünyada hiçbir iz bırakmadı. `static` yazıldığı için dışarıdaki `toplamIndirim`'e dokunması zaten derleyici tarafından engellenir.
- `IndirimUygula` her çağrıda ekrana bir satır yazdı ve `toplamIndirim`'i büyüttü. Çıktıda "İndirim uygulandı" satırlarının 180'den önce görünmesi de bir ipucudur: `Console.WriteLine(IndirimUygula(...))` satırında önce içteki çağrı çalışır ve kendi yan etkisini üretir, sonra dıştaki yazdırma onun sonucunu yazar.

<OopPureVsImpureDiagram />

Saf fonksiyonların değeri, onları kullanırken ortaya çıkar. Microsoft'un belgeleri saf fonksiyonların okunmasının, değiştirilmesinin ve test edilmesinin daha kolay olduğunu vurgular. Bir saf fonksiyonu test etmek için ona girdi verip çıktısına bakmanız yeterlidir:

```csharp
Console.WriteLine(IndirimliFiyat(200, 10) == 180); // → True
Console.WriteLine(IndirimliFiyat(0, 50) == 0);     // → True

static int IndirimliFiyat(int fiyat, int yuzde)
{
    return fiyat - fiyat * yuzde / 100;
}
```

`IndirimUygula`'yı test etmek ise daha zordur: Testten önce `toplamIndirim`'i sıfırlamanız, ekran çıktısını yakalamanız ve testlerin hangi sırayla çalıştığına dikkat etmeniz gerekir; çünkü bir testin bıraktığı durum ötekini etkiler.

### Yan etkiler kaçınılmazdır

Hiç yan etkisi olmayan bir program işe yaramaz: Ekrana yazmayan, dosya kaydetmeyen, ağa bağlanmayan bir programın sonucunu kimse göremez. Fonksiyonel programlamanın amacı yan etkileri yok etmek değil, onları sınırlamaktır. Yaygın bir düzen şudur: Programın hesaplama yapan büyük kısmı saf fonksiyonlardan oluşur; dosya okuma, ekrana yazma, veritabanına kaydetme gibi yan etkiler ise programın kenarlarında, az sayıda ve belirgin yerde toplanır. Böylece hataların en sık saklandığı hesaplama kodu test edilebilir kalır.

::: tip Akılda tutun
Saf bir fonksiyonun sonucu yalnızca parametrelerine bağlıdır ve dışarıda hiçbir iz bırakmaz. Hesaplamayı saf fonksiyonlara, yan etkileri programın kenarlarına koyun.
:::

## Değişmezlik

Değişmezlik (**immutability**), bir değer oluşturulduktan sonra onun değiştirilememesidir. Değişmez bir veriyle çalışırken "bunu başka biri değiştirdi mi?" sorusu hiç doğmaz. [Buyurgan programlama](./imperative-programming) konusunda gördüğünüz takma ad sorunu, yani aynı diziye iki addan erişilip birinden değiştirilmesi, değişmez veride ortaya çıkamaz.

C# varsayılan olarak değişebilir (**mutable**) bir dildir, ama değişmezliği sağlamak için birkaç araç sunar.

### `readonly` alanlar

Bir sınıfın içindeki değişkenlere alan (**field**) denir. Bir alanın önüne `readonly` yazarsanız, ona yalnızca tanımlandığı satırda ya da yapıcıda (**constructor**), yani nesne oluşturulurken çalışan özel metotta değer verilebilir:

```csharp
var kur = new DovizKuru(40m);
Console.WriteLine(kur.Cevir(10m)); // → 400

class DovizKuru
{
    private readonly decimal _oran;           // yalnızca yapıcıda atanabilir

    public DovizKuru(decimal oran)           // yapıcı
    {
        _oran = oran;
    }

    public decimal Cevir(decimal miktar)
    {
        return miktar * _oran;
    }
}
```

`DovizKuru` nesnesi oluşturulurken oran 40 olarak sabitlenir ve nesnenin ömrü boyunca değişmez. Sınıfa oranı sonradan değiştirmeye çalışan bir metot eklerseniz derleyici programı reddeder:

```csharp
public void OraniDegistir(decimal yeniOran)
{
    _oran = yeniOran;   // ✗
}
// ✗ error CS0191: A readonly field cannot be assigned to (except in a constructor or init-only setter of the type in which the field is defined or a variable initializer)
```

Sınıf ve yapıcı kavramları [Sınıf](../02-core-concepts/class) ve [Yapıcı metot](../02-core-concepts/constructor) konularında ayrıntılı anlatılır; burada yalnızca `readonly`'nin bir değeri kilitlediğini görmeniz yeterli.

### Record tipleri ve `with` ifadeleri

C# 9 (2020) ile gelen record tipleri, değişmez veri modelleri için kısa bir yazım sunar. Microsoft'un belgelerine göre record'lar değişebilir de olabilir, ama öncelikle değişmez veri modellerini desteklemek için tasarlanmıştır:

```csharp
Urun defter = new("Defter", 45m);
Urun indirimli = defter with { Fiyat = 40m };   // defter'in fiyatı değişmiş bir KOPYASI

Console.WriteLine(defter);     // → Urun { Ad = Defter, Fiyat = 45 }
Console.WriteLine(indirimli);  // → Urun { Ad = Defter, Fiyat = 40 }
Console.WriteLine(defter == new Urun("Defter", 45m)); // → True

record Urun(string Ad, decimal Fiyat);
```

Bu kısa programda record'ların üç özelliği birden görünür:

1. **Kısa tanım.** `record Urun(string Ad, decimal Fiyat);` tek satırda `Ad` ve `Fiyat` adında iki özelliği (**property**) olan bir tip tanımlar. Bu özelliklere yalnızca nesne oluşturulurken değer verilebilir.
2. **Yıkıcı olmayan değişiklik.** `defter with { Fiyat = 40m }`, `defter`'i değiştirmez. Onun bir kopyasını oluşturur ve kopyada yalnızca `Fiyat`'ı 40 yapar. Microsoft'un belgeleri buna yıkıcı olmayan değişiklik (**nondestructive mutation**) der. Çıktıda `defter`'in hala 45 olduğunu görüyorsunuz.
3. **Değer eşitliği.** İki record, tipleri ve bütün değerleri aynıysa eşittir. `defter` ile yeni oluşturulan `new Urun("Defter", 45m)` bellekte farklı iki nesnedir, ama `==` karşılaştırması `True` döner. Ayrıca record'ların `ToString` metodu, çıktıda gördüğünüz `Urun { Ad = Defter, Fiyat = 45 }` biçimini kendiliğinden üretir.

Record'un bir özelliğini doğrudan değiştirmeye çalışırsanız derleyici izin vermez:

```csharp
Urun defter = new("Defter", 45m);
defter.Fiyat = 40m;   // ✗

record Urun(string Ad, decimal Fiyat);
// ✗ error CS8852: Init-only property or indexer 'Urun.Fiyat' can only be assigned in an object initializer, or on 'this' or 'base' in an instance constructor or an 'init' accessor.
```

Mesajdaki "init-only" ifadesi, özelliğin yalnızca başlangıçta (**init**) atanabildiğini söyler. Değeri değişmiş bir ürün istiyorsanız yolu `with` ifadesidir. C# 10 (2021) ile `with` ifadeleri struct'lara ve anonim tiplere de genişletildi.

::: warning Değişmezlik sığdır
Record'un değişmezliği yalnızca ilk katmanı kapsar. Microsoft'un belgeleri bunu sığ değişmezlik (**shallow immutability**) olarak adlandırır: Özelliğin kendisini başka bir değere bağlayamazsınız, ama özellik bir liste gibi değişebilir bir nesneyi gösteriyorsa o nesnenin içi değiştirilebilir. `with` ifadesi de sığ bir kopya üretir; iki record aynı listeyi paylaşır:

```csharp
Sinif sinif = new("10-A", ["Ayşe", "Can"]);
Sinif yeni = sinif with { };            // kopya, ama liste paylaşılıyor

yeni.Ogrenciler.Add("Zeynep");          // kopyanın listesine ekle

Console.WriteLine(sinif.Ogrenciler.Count); // → 3  (asıl da değişti)

record Sinif(string Ad, List<string> Ogrenciler);
```

Gerçekten değişmez bir veri istiyorsanız record'un içine de değişmez tipler koyun ya da listeyi dışarıya yalnızca okunabilir biçimde açın.
:::

## Fonksiyonlar değer olarak

Fonksiyonel programlamanın üçüncü fikri, fonksiyonların sayılar ve metinler gibi birer değer olmasıdır. Bir değişkene konabilen, başka bir fonksiyona argüman olarak verilebilen ve bir fonksiyondan sonuç olarak döndürülebilen fonksiyonlara birinci sınıf fonksiyonlar (**first-class functions**) denir.

C#'ta bir fonksiyonu değer olarak tutmanın en yaygın yolu `Func` tipleridir. `Func<int, int>` "bir `int` alıp bir `int` döndüren fonksiyon" demektir; son tip parametresi her zaman dönüş tipidir. Böyle bir değişkene genellikle bir lambda ifadesi atanır:

```csharp
Func<int, int> kare = x => x * x;          // x'i alıp x * x döndüren fonksiyon
Func<int, int> ikiKati = x => x * 2;

Console.WriteLine(IkiKezUygula(kare, 3));    // → 81
Console.WriteLine(IkiKezUygula(ikiKati, 3)); // → 12

Func<int, int> ucKati = CarpanUret(3);     // fonksiyon üreten fonksiyon
Console.WriteLine(ucKati(7)); // → 21

static int IkiKezUygula(Func<int, int> f, int x)   // parametre olarak fonksiyon alır
{
    return f(f(x));
}

static Func<int, int> CarpanUret(int carpan)      // sonuç olarak fonksiyon döndürür
{
    return x => x * carpan;
}
```

Programı izleyelim:

1. `x => x * x` bir lambda ifadesidir: `=>` işaretinin solunda parametre, sağında sonuç. Bu fonksiyon `kare` adlı değişkene konur.
2. `IkiKezUygula` parametre olarak bir fonksiyon alır ve onu iki kez uygular. `kare` ile çağrıldığında `kare(kare(3))`, yani `kare(9)`, yani 81 olur. `ikiKati` ile çağrıldığında 3 önce 6, sonra 12 olur. Aynı fonksiyon, kendisine verilen davranışa göre farklı işler yapar.
3. `CarpanUret` ise sonuç olarak bir fonksiyon döndürür. `CarpanUret(3)` çağrısı, "aldığı sayıyı 3 ile çarpan" yeni bir fonksiyon üretir. Dönen fonksiyon, `carpan` parametresinin değerini kendisiyle birlikte taşır; buna kapanış (**closure**) denir.

Başka fonksiyonları parametre olarak alan ya da sonuç olarak döndüren fonksiyonlara yüksek mertebeden fonksiyon (**higher-order function**) denir. `IkiKezUygula` ve `CarpanUret` böyledir. Az sonra göreceğiniz LINQ metotlarının hepsi de yüksek mertebeden fonksiyonlardır.

::: warning Lambda değişkeni yakalar, değeri değil
Bir lambda dışarıdaki bir değişkeni kullandığında, o değişkenin o anki değerini değil, değişkenin kendisini yakalar. Değişken sonradan değişirse lambda'nın davranışı da değişir:

```csharp
int carpan = 2;
Func<int, int> carp = x => x * carpan;

Console.WriteLine(carp(10)); // → 20

carpan = 5;                  // lambda'nın yakaladığı değişken değişti
Console.WriteLine(carp(10)); // → 50
```

`carp` aynı argümanla iki farklı sonuç verdi; yani saf değildir. Bu davranış, `CarpanUret` örneğindeki gibi değişkenin bir daha değişmediği durumlarda zararsızdır. Lambda'nın dış değişkenlere hiç dokunmamasını istiyorsanız önüne `static` yazın (`static x => x * x`); derleyici dış değişken kullanımını hata olarak bildirir.
:::

## LINQ metot zinciri: veri boru hattı

Fonksiyonel programlamanın C#'taki en görünür yüzü LINQ'in metot sözdizimidir. `Where`, `Select`, `OrderBy`, `Sum` gibi metotlar bir fonksiyon alır, bir koleksiyona uygular ve yeni bir sonuç üretir. Bu metotları art arda bağlayarak bir veri boru hattı (**pipeline**) kurarsınız:

```csharp
List<Urun> sepet =
[
    new("Defter", 45m, 3),
    new("Kalem", 12m, 10),
    new("Silgi", 8m, 0),
    new("Cetvel", 30m, 2)
];

decimal toplam = sepet
    .Where(u => u.Adet > 0)            // stokta olmayanları ele
    .Select(u => u.Fiyat * u.Adet)     // her ürünü satır tutarına çevir
    .Sum();                            // hepsini topla

Console.WriteLine(toplam); // → 315

var pahalidanUcuza = sepet
    .OrderByDescending(u => u.Fiyat)   // fiyata göre azalan sırala
    .Select(u => u.Ad);

Console.WriteLine(string.Join(", ", pahalidanUcuza)); // → Defter, Cetvel, Kalem, Silgi
Console.WriteLine(sepet.Count); // → 4

record Urun(string Ad, decimal Fiyat, int Adet);
```

Boru hattındaki her adım bir öncekinin sonucunu alır:

<OopLinqPipelineDiagram />

1. `Where` bir koşul fonksiyonu alır (`u => u.Adet > 0`) ve yalnızca koşulu sağlayan ürünleri geçirir. Silgi elenir.
2. `Select` bir dönüşüm fonksiyonu alır (`u => u.Fiyat * u.Adet`) ve her ürünü bir sayıya çevirir: 135, 120 ve 60.
3. `Sum` bu sayıları tek bir değere indirger: 315.

İkinci zincir aynı sepeti bu kez fiyata göre sıralar. `OrderByDescending` sepeti yerinde sıralamaz; sıralı yeni bir dizi üretir. Bu yüzden son satırda `sepet` hala dört ürünlüdür ve ilk sırada hala Defter vardır. Boru hattının hiçbir adımı kaynak listeye dokunmadı. [Buyurgan programlama](./imperative-programming) konusundaki döngülerle karşılaştırın: Ortada güncellenen bir `toplam` değişkeni ya da elle yönetilen bir sayaç yoktur.

Aynı sorgu `from ... where ... select` biçiminde de yazılabilirdi; iki yazım arasındaki ilişki [Bildirimsel programlama](./declarative-programming) konusunda anlatıldı.

::: warning Boru hattına yan etki koymak
LINQ sorguları ertelenmiş çalışır: Bir `Select`'in içindeki fonksiyon, zinciri tanımladığınızda değil, sonuçları okuduğunuzda ve her okuduğunuzda çalışır. Fonksiyonun içinde bir yan etki varsa, ne zaman ve kaç kez gerçekleşeceğini kestirmek zorlaşır:

```csharp
int sayac = 0;
int[] sayilar = [1, 2, 3];

var sorgu = sayilar.Select(s =>
{
    sayac++;                     // yan etki: dış değişkeni değiştir
    return s * 10;
});

Console.WriteLine(sayac);        // → 0   (henüz hiç çalışmadı)
Console.WriteLine(sorgu.Sum());  // → 60
Console.WriteLine(sorgu.Sum());  // → 60
Console.WriteLine(sayac);        // → 6   (iki okuma, altı çalışma)
```

Sorgu iki kez okunduğu için lambda altı kez çalıştı. `sayac++` yerine bir veritabanı kaydı ya da e-posta gönderimi olsaydı bu iş de iki kez yapılırdı. LINQ'e verdiğiniz fonksiyonları saf tutun; yan etkiyi zincirin dışında, ayrı bir döngüde yapın.
:::

## Döngü yerine özyineleme

Saf fonksiyonel dillerde değişkenler değiştirilemediği için klasik bir `for` döngüsü yazılamaz; döngü sayacı da bir değişkendir. Tekrarın yerini özyineleme (**recursion**) alır: Bir fonksiyon, problemin daha küçük bir parçasını çözmek için kendini çağırır.

Bölümün ilk sayfasındaki çift sayılar toplamını bu kez özyinelemeyle yazalım:

```csharp
int[] sayilar = [3, 8, 5, 12, 7, 4];

Console.WriteLine(CiftToplam(sayilar, 0)); // → 24

static int CiftToplam(int[] liste, int konum)
{
    if (konum == liste.Length)       // temel durum: bakılacak eleman kalmadı
    {
        return 0;
    }

    int kalanToplam = CiftToplam(liste, konum + 1);  // geri kalanı aynı fonksiyon çözsün
    int buEleman = liste[konum];
    return buEleman % 2 == 0 ? buEleman + kalanToplam : kalanToplam;
}
```

Fonksiyon iki parçadan oluşur. Temel durum (**base case**), özyinelemenin durduğu yerdir: Listenin sonuna gelindiyse toplam 0'dır. Özyinelemeli adım ise "bu elemandan sonrasının toplamını bana getir" diye fonksiyonun kendisini bir sonraki konumla çağırır, gelen sonuca bu elemanı ekleyip eklemeyeceğine karar verir. `koşul ? a : b` yazımı, koşul doğruysa `a`'yı, değilse `b`'yi seçen koşul operatörüdür.

Dikkat ederseniz bu fonksiyonda hiçbir değişkenin değeri değiştirilmedi: `kalanToplam` ve `buEleman` bir kez atanıp öyle kaldı. Her çağrı kendi değerlerini taşıdı. Tekrar, değişen bir sayaçla değil, iç içe çağrılarla sağlandı.

C#'ta günlük kodda bu iş için çoğu zaman `Where(...).Sum()` gibi bir LINQ zinciri tercih edilir; özyineleme ise ağaç yapılarını dolaşmak gibi kendisi de özyinelemeli olan problemlerde doğal bir araçtır.

::: warning Çok derin özyineleme
Her fonksiyon çağrısı, bitene kadar çağrı yığınında yer kaplar. Bir milyon elemanlı bir listeyi yukarıdaki gibi eleman eleman özyinelemeyle dolaşmak, bir milyon iç içe çağrı demektir ve yığının taşmasına (**stack overflow**) yol açarak programı çökertebilir. C#'ta uzun düz listeler için özyineleme yerine döngü ya da LINQ kullanın; özyinelemeyi derinliği sınırlı yapılar, örneğin bir klasör ağacı için saklayın.
:::

## Fonksiyonel yaklaşım ne zaman parlar?

Fonksiyonel teknikler özellikle şu durumlarda işinizi kolaylaştırır:

- **Veri dönüşümleri.** Bir veriyi süzmek, biçimini değiştirmek, gruplamak, özetlemek: raporlar, faturalar, istatistikler. Boru hattının her adımı tek bir dönüşüm olduğu için hem okumak hem değiştirmek kolaydır.
- **Hesaplama kuralları.** Fiyat, vergi, not ya da puan hesaplayan kurallar saf fonksiyon olarak yazıldığında, her biri programın geri kalanı olmadan test edilebilir.
- **Aynı anda çalışan kod.** Birden çok iş parçacığının aynı veriyi kullandığı programlarda en büyük hata kaynağı, verinin bir yerde okunurken başka yerde değiştirilmesidir. Değişmez veri bu sorunu kökünden ortadan kaldırır; Microsoft'un record belgeleri de değişmezliğin iş parçacığı güvenliği gereken veri tiplerinde yararlı olabileceğini belirtir.
- **Geçmişi saklamak.** `with` ile her değişiklik yeni bir kopya ürettiği için eski sürüm kaybolmaz. Geri alma özelliği ya da değişiklik geçmişi bu sayede kolayca kurulur.

Zorlandığı yerler de vardır:

- **Doğası gereği durumlu sistemler.** Bir kullanıcı arayüzü, bir oyun dünyası ya da bir banka hesabı zaman içinde değişen bir durumu temsil eder. Bu durumu her adımda yeni bir kopyayla modellemek mümkündür, ama her zaman en sade yol değildir.
- **Değişmezliği desteklemeyen araçlar.** Microsoft'un belgelerine göre Entity Framework Core, değişmez varlık tipleriyle güncelleme yapmayı desteklemez; bu yüzden record'lar orada varlık tipi olarak uygun değildir.
- **Büyük verinin yerinde değiştirilmesi gereken işler.** Her değişiklikte yeni bir kopya üretmek bellek ve zaman ister. Çok büyük dizilerin sık sık güncellendiği, performansın kritik olduğu kodda yerinde değişiklik hala daha hızlı olabilir.

C# size burada bir seçim bırakır. Microsoft'un belgelerinin de belirttiği gibi C# hem buyurgan hem fonksiyonel yaklaşımı destekler ve programlar çoğu zaman ikisini birleştirir. Pratikte iyi bir C# kodu, nesne yönelimli bir yapının içinde saf fonksiyonlar, değişmez record'lar ve LINQ zincirleri kullanır. Bu birleşimin nasıl göründüğü [OOP ve diğer paradigmaların karşılaştırılması](./paradigm-comparison) konusunda aynı problemin üç farklı çözümüyle gösterilir.

::: tip Akılda tutun
Fonksiyonel programlama üç alışkanlıktır: Hesaplamayı saf fonksiyonlarla yapın, veriyi değiştirmek yerine yeni sürümünü üretin ve davranışı fonksiyon olarak başka fonksiyonlara verin. C#'ta bu alışkanlıkları nesne yönelimli kodun içinde de kullanabilirsiniz.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Fonksiyonel programlama | Functional programming | Hesaplamayı fonksiyonların uygulanması ve birleştirilmesi olarak gören paradigma. |
| Lambda hesabı | Lambda calculus | Alonzo Church'ün 1930'larda ortaya koyduğu, hesaplamayı fonksiyonlarla ifade eden biçimsel sistem. |
| Saf fonksiyon | Pure function | Aynı girdiye her zaman aynı çıktıyı veren ve yan etkisi olmayan fonksiyon. |
| Yan etki | Side effect | Bir fonksiyonun değer döndürmenin dışında dünyada bıraktığı iz: dış değişkeni değiştirmek, ekrana ya da dosyaya yazmak gibi. |
| Değişmezlik | Immutability | Bir değerin oluşturulduktan sonra değiştirilememesi. |
| Yıkıcı olmayan değişiklik | Nondestructive mutation | Bir değeri değiştirmek yerine, değişikliği içeren yeni bir kopya üretmek; C#'ta `with` ifadesi. |
| Sığ değişmezlik | Shallow immutability | Yalnızca ilk katmanın değişmez olması; içteki değişebilir nesnelerin hala değişebilmesi. |
| Birinci sınıf fonksiyon | First-class function | Değişkene konabilen, argüman olarak verilebilen ve döndürülebilen fonksiyon. |
| Yüksek mertebeden fonksiyon | Higher-order function | Başka fonksiyonları parametre olarak alan ya da sonuç olarak döndüren fonksiyon. |
| Kapanış | Closure | Tanımlandığı yerdeki değişkenleri yakalayıp kendisiyle taşıyan fonksiyon. |
| Özyineleme | Recursion | Bir fonksiyonun, problemin daha küçük bir parçası için kendini çağırması. |
| Temel durum | Base case | Özyinelemenin kendini daha fazla çağırmadan sonuç döndürdüğü durum. |
| Tembel değerlendirme | Lazy evaluation | Bir ifadenin ancak sonucuna ihtiyaç duyulduğunda hesaplanması. |

## Özet

::: tip Özet
- Fonksiyonel programlama, programı değerleri değiştiren komutlardan değil, yeni değerler üreten fonksiyonlardan kurar. Microsoft'un belgeleri onu bildirimsel programlamanın bir biçimi olarak tanımlar.
- Kökleri Church'ün 1930'lardaki lambda hesabına uzanır; Lisp (1958), Haskell (1990) ve .NET üzerindeki F# (2005) bu çizginin önemli dilleridir.
- Saf fonksiyonun sonucu yalnızca girdilerine bağlıdır ve yan etkisi yoktur; bu yüzden okunması ve test edilmesi kolaydır. Yan etkiler kaçınılmazdır, ama programın kenarlarında toplanabilir.
- C#'ta değişmezlik için `readonly` alanlar ve C# 9 (2020) ile gelen record tipleri kullanılır. `with` ifadesi değeri değiştirmez, değişmiş bir kopya üretir. Record'ların değişmezliği sığdır.
- `Func` tipleri ve lambda ifadeleriyle fonksiyonlar değer olarak kullanılır. Fonksiyon alan ya da döndüren fonksiyonlara yüksek mertebeden fonksiyon denir; lambda'lar dış değişkenleri değerleriyle değil, kendileriyle yakalar.
- LINQ metot zincirleri kaynak veriyi değiştirmeden bir veri boru hattı kurar. Zincire verilen fonksiyonlar saf tutulmalıdır, çünkü sorgular ertelenmiş ve tekrar tekrar çalışabilir.
- Fonksiyonel yaklaşım veri dönüşümlerinde, hesaplama kurallarında ve aynı anda çalışan kodda parlar; doğası gereği durumlu sistemlerde ve değişmezliği desteklemeyen araçlarda zorlanır.
:::

## Kaynaklar

- [Microsoft Learn: Functional programming vs. imperative programming](https://learn.microsoft.com/en-us/dotnet/standard/linq/functional-vs-imperative-programming)
- [Microsoft Learn: Records (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/record)
- [Microsoft Learn: Lambda expressions and anonymous functions](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/lambda-expressions)
- [Microsoft Learn: Write LINQ queries in C#](https://learn.microsoft.com/en-us/dotnet/csharp/linq/get-started/write-linq-queries)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Microsoft Learn: What is F#](https://learn.microsoft.com/en-us/dotnet/fsharp/what-is-fsharp)
- [Wikipedia: Lambda calculus](https://en.wikipedia.org/wiki/Lambda_calculus)
- [Wikipedia: Lisp (programming language)](https://en.wikipedia.org/wiki/Lisp_(programming_language))
- [Wikipedia: Haskell](https://en.wikipedia.org/wiki/Haskell)
- [Wikipedia: F Sharp (programming language)](https://en.wikipedia.org/wiki/F_Sharp_(programming_language))
