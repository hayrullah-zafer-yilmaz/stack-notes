---
title: Referans (Reference)
description: Değişkenin nesneyi değil nesnenin yerini tutması; değer türleri ve referans türleri, stack ve heap, struct ile class farkı, takma adlar, referansı metoda vermek ve ref, null, boş olabilen referans türleri ve string'in özel durumu.
---

# Referans (Reference)

C#'ta `var sepet = new Sepet();` yazdığınızda `sepet` değişkeninin içinde bir sepet yoktur. Sepet nesnesi belleğin başka bir yerinde durur; değişken yalnızca o nesneye nasıl ulaşılacağını, yani bir **referansı** (**reference**) tutar. Bu küçük ayrıntı, OOP ile yazılmış programlarda karşılaşacağınız şaşırtıcı davranışların çoğunu açıklar.

Bu sayfa referansı yakından inceler: Hangi türlerin değişkeni değerin kendisini, hangilerininki bir referans tutar? İki değişken aynı nesneyi gösterdiğinde ne olur? Bir nesneyi metoda verdiğinizde metot neyi değiştirebilir? Hiçbir nesneyi göstermeyen `null` referansı nereden gelir ve C# sizi ondan nasıl korur?

::: info Bu konuda
- Referans nedir: değişken ile nesne arasındaki bağ
- Değer türleri ve referans türleri, stack ve heap
- Takma adlar: aynı nesneye iki referans
- Referansı metoda vermek ve `ref`
- `null`: hiçbir nesneyi göstermeyen referans
- Boş olabilen referans türleri (`string?`) ve derleyici uyarıları
- `string`: referans türü ama değer gibi davranır
:::

## Referans nedir?

Bir kütüphanedeki kitabı düşünün. Kitabın kendisi raftadır; sizin elinizdeki kartta yalnızca rafın numarası yazar. Kartın bir fotokopisini arkadaşınıza verirseniz elinizde iki kart olur, ama raftaki kitap yine tektir. Arkadaşınız kitabın sayfasına not düşerse, siz de kendi kartınızla rafa gittiğinizde o notu görürsünüz.

C#'ta bir sınıftan üretilen [nesne](./object) rafta duran kitaptır. Değişken ise karttır: Nesnenin kendisini değil, nesneye giden yolu tutar. Bu yola **referans** (**reference**) denir.

- **Nesne** belleğin **heap** adı verilen bölgesinde oluşturulur. .NET'te bu bölgenin tam adı **yönetilen heap**'tir (**managed heap**), çünkü oradaki belleği çöp toplayıcı yönetir. İlk bölümde bu bölgeye "yığın bellek" dendi.
- **Yerel değişkenler** ise çoğunlukla, o an çalışan metoda ayrılmış **stack** (çağrı yığıtı) adlı bölgede durur. Metot bittiğinde onun stack'teki değişkenleri de ortadan kalkar.

Bir referans türünden değişken, stack'te küçük bir kutudur; kutunun içinde nesnenin heap'teki yerini belirten bir değer vardır. Nesneye her eriştiğinizde (`sepet.Ekle(...)`) çalışma zamanı bu referansı izleyip nesneye gider.

::: tip Akılda tutun
Bir sınıf türündeki değişken nesneyi içermez, nesneyi gösterir. "Bu değişkende ne var?" sorusunun cevabı "bir nesne" değil, "bir nesneye giden yol"dur.
:::

## Değer türleri ve referans türleri

C#'ta her tür iki gruptan birine girer. Microsoft'un belgesindeki tanımla:

- **Değer türleri** (**value types**) verilerini doğrudan tutar. Bir değer türünü başka bir değişkene atadığınızda veri kopyalanır; birini değiştirmek ötekini etkilemez. `int`, `double`, `bool`, `char`, `decimal`, `DateTime`, `enum`'lar ve kendi yazdığınız `struct`'lar değer türüdür.
- **Referans türleri** (**reference types**) yönetilen heap'teki bir nesneye referans tutar. Bir referans türünü başka bir değişkene atadığınızda iki değişken de aynı nesneyi gösterir; birinden yapılan değişiklik ötekinden de görünür. `class`'lar, `record`'lar, diziler, `string`, `List<T>` gibi koleksiyonlar ve arayüz türleri referans türüdür.

İlk bölümdeki [Sınıf tabanlı programlama](../01-introduction/class-based-programming) sayfası `class`, `struct` ve `record` farkını kopyalama ve eşitlik açısından gösterdi. Burada aynı farkı bellekte nelerin bulunduğuna bakarak inceleyelim. Aşağıdaki program önce iki `int`, sonra iki `Sepet` değişkeniyle aynı şeyi yapar: birini ötekine atar ve ikinciyi değiştirir.

```csharp
int a = 5;
int b = a;
b++;
Console.WriteLine($"a = {a}, b = {b}");

var ilk = new Sepet();
var ikinci = ilk;
ikinci.Ekle("kalem");
Console.WriteLine($"ilk: {ilk.Adet} ürün, ikinci: {ikinci.Adet} ürün");
Console.WriteLine(ReferenceEquals(ilk, ikinci));

class Sepet
{
    private readonly List<string> _urunler = [];

    public int Adet => _urunler.Count;

    public void Ekle(string urun) => _urunler.Add(urun);
}
```

```text
a = 5, b = 6
ilk: 1 ürün, ikinci: 1 ürün
True
```

Satır satır:

- `int b = a;` satırı `a`'nın değerini, yani 5 sayısını `b`'nin kutusuna kopyaladı. Artık birbirinden habersiz iki 5 vardır. `b++` yalnızca `b`'nin kutusunu değiştirdi; `a` 5 olarak kaldı.
- `var ikinci = ilk;` satırı yeni bir sepet oluşturmadı. Kopyalanan şey sepet değil, sepete giden referanstır. `ilk` ve `ikinci` aynı nesneye giden iki yoldur.
- `ikinci.Ekle("kalem")` o tek nesneye bir ürün ekledi. `ilk.Adet` de bu yüzden 1'dir.
- `ReferenceEquals(ilk, ikinci)`, iki referansın aynı nesneyi gösterip göstermediğini sorar. Cevap `True`'dur. Aynılık ve eşitlik farkı [Kimlik](./identity) konusunda ayrıntılı anlatılır.

<OopReferenceStackHeapDiagram />

`Sepet` nesnesinin içindeki `_urunler` alanının da bir referans olduğuna dikkat edin. Liste, sepetin içine gömülü değildir; heap'te ayrı bir nesnedir ve sepet ona bir referansla bağlıdır. Gerçek programlarda nesneler, birbirini gösteren referanslardan oluşan bir ağ kurar. Bu ağın nasıl tasarlandığı [Nesne bileşimi](./object-composition) konusunun, ağdan kopan nesnelerin ne olduğu ise [Nesne yaşam döngüsü](./object-lifecycle) konusunun sorusudur.

Sık kullanılan türlerin hangi gruba girdiği:

| Değer türleri | Referans türleri |
| --- | --- |
| `int`, `long`, `double`, `decimal` | `class` ile tanımlanan her tür |
| `bool`, `char` | `record` (ya da `record class`) |
| `DateTime`, `TimeSpan`, `Guid` | `string` |
| `enum` ile tanımlanan türler | Diziler (`int[]` dahil) |
| `struct` ve `record struct` | `List<T>`, `Dictionary<TKey, TValue>` |
| Demetler (`(int, string)`) | Arayüz türleri, temsilciler (`Func<T>`) |

`int[]` dizisinin referans türü olduğuna dikkat edin: Elemanları değer türü olsa bile dizinin kendisi heap'te bir nesnedir.

::: info Değer türleri her zaman stack'te mi durur?
Hayır. Bir metodun yerel `int` değişkeni çoğunlukla stack'tedir, ama bir sınıfın `int` alanı, ait olduğu nesneyle birlikte heap'te durur. Bir `struct` dizisinin elemanları da dizinin içinde, heap'tedir. İki grubu ayıran asıl şey nerede durdukları değil, **atamada ne kopyalandığıdır**: Değer türünde verinin tamamı, referans türünde yalnızca referans.
:::

### Referans bir bellek adresi mi?

Referansı "nesnenin adresi" diye düşünmek çoğu zaman yeterlidir, ama C# referansı C dilindeki işaretçiden (**pointer**) farklıdır. Referans üzerinde aritmetik yapamazsınız, onu bir sayıya çeviremezsiniz ve içindeki değeri göremezsiniz. Çöp toplayıcı, belleği toparlamak için nesneleri heap içinde taşıyabilir; Microsoft'un belgesine göre taşıma bitince bütün referansları nesnenin yeni yerine göre düzeltir. Sizin elinizdeki referans bu yüzden her zaman geçerli bir nesneyi ya da `null`'u gösterir; serbest bırakılmış bir belleği gösteremez.

::: tip Akılda tutun
Değer türünde atama veriyi, referans türünde referansı kopyalar. Bir türün hangi gruba girdiğini bilmeden, onu atadığınızda ya da metoda verdiğinizde ne olacağını bilemezsiniz.
:::

## Takma adlar: aynı nesneye iki referans

İki referansın aynı nesneyi göstermesine **takma ad oluşturma** (**aliasing**) denir. İlk bölümdeki [Buyurgan programlama](../01-introduction/imperative-programming) sayfası bunu dizilerle gösterdi. OOP'de takma adlar çoğu zaman daha sinsi bir yerden çıkar: İki ayrı nesne, üçüncü bir nesneyi paylaşır.

Bir e-ticaret programında aynı müşterinin iki siparişi, aynı ev adresine gönderilecek. Programcı adres nesnesini bir kez oluşturup iki siparişe de veriyor:

```csharp
var evAdresi = new Adres { Sehir = "İzmir" };
var siparis1 = new Siparis("S-1", evAdresi);
var siparis2 = new Siparis("S-2", evAdresi);

siparis1.TeslimatAdresi.Sehir = "Ankara";

Console.WriteLine($"{siparis1.No}: {siparis1.TeslimatAdresi.Sehir}");
Console.WriteLine($"{siparis2.No}: {siparis2.TeslimatAdresi.Sehir}");

class Adres
{
    public string Sehir { get; set; } = "";
}

class Siparis(string no, Adres adres)
{
    public string No { get; } = no;
    public Adres TeslimatAdresi { get; set; } = adres;
}
```

```text
S-1: Ankara
S-2: Ankara
```

Müşteri yalnızca ilk siparişin Ankara'ya gitmesini istemişti, ama ikinci sipariş de Ankara'ya yönlendi. Neden?

- `new Adres { ... }` bir kez çalıştı; bellekte tek bir `Adres` nesnesi var.
- İki `Siparis` nesnesinin `TeslimatAdresi` özellikleri bu tek nesneye referans tutuyor.
- `siparis1.TeslimatAdresi.Sehir = "Ankara"` satırı siparişi değil, ortak adres nesnesini değiştirdi. `siparis2` de aynı nesneye baktığı için değişikliği gördü.

Kodda hiçbir satır `siparis2`'ye dokunmadı. Hatanın bulunmasını zorlaştıran da budur: Değişikliğin yapıldığı yer ile etkisinin görüldüğü yer arasında görünür bir bağ yoktur.

Çözümlerden biri, paylaşılan nesneyi **değişmez** (**immutable**) yapmaktır. Değişmeyen bir nesneyi paylaşmak tehlikesizdir; "değiştirmek" isteyen kod, yeni bir nesne üretmek zorundadır:

```csharp
var evAdresi = new Adres("İzmir");
var siparis1 = new Siparis("S-1", evAdresi);
var siparis2 = new Siparis("S-2", evAdresi);

siparis1.TeslimatAdresi = siparis1.TeslimatAdresi with { Sehir = "Ankara" };

Console.WriteLine($"{siparis1.No}: {siparis1.TeslimatAdresi.Sehir}");
Console.WriteLine($"{siparis2.No}: {siparis2.TeslimatAdresi.Sehir}");

record Adres(string Sehir);

class Siparis(string no, Adres adres)
{
    public string No { get; } = no;
    public Adres TeslimatAdresi { get; set; } = adres;
}
```

```text
S-1: Ankara
S-2: İzmir
```

`record Adres(string Sehir)` biçiminde yazılan bir kaydın `Sehir` özelliği sonradan değiştirilemez; `siparis1.TeslimatAdresi.Sehir = "Ankara"` satırı artık derleme hatası verirdi. `with { Sehir = "Ankara" }` ifadesi eski adresin bir kopyasını, yalnızca şehri farklı olarak üretir. Bu yeni nesne yalnızca `siparis1`'e atandı; `siparis2` hala İzmir'deki eski nesneyi gösteriyor.

::: warning Paylaşılan değiştirilebilir nesneler
Bir nesneyi birden çok nesneye verdiğinizde, onu değiştiren her kod onu kullanan herkesi etkiler. Paylaştığınız nesneler mümkünse değişmez olsun (`record`, yalnızca `get` ya da `init` özellikler). Değiştirilebilir bir nesneyi paylaşmanız gerekiyorsa bunu bilinçli bir karar olarak verin ve kodda belli edin. Bu sorunun büyük programlardaki etkisi, [OOP'nin dezavantajları](../01-introduction/disadvantages) sayfasında "Paylaşılan değiştirilebilir durum" başlığı altında anlatılır.
:::

## Referansı metoda vermek

Bir nesneyi metoda verdiğinizde metodun neyi değiştirebileceği, referansları anlamanın en iyi sınavıdır. Microsoft'un belgesindeki kural şudur: C# argümanları varsayılan olarak **değerle** (**by value**) geçirir, yani metoda değişkenin bir kopyası gider. Değer türlerinde bu kopya verinin kendisidir. Referans türlerinde ise kopyalanan şey **referanstır**; metodun parametresi ile çağıranın değişkeni aynı nesneyi gösterir.

Aşağıdaki program aynı hesabı üç farklı metoda veriyor:

```csharp
var hesap = new Hesap { Bakiye = 100 };

BonusEkle(hesap);
Console.WriteLine($"BonusEkle sonrası:       {hesap.Bakiye}");

YeniHesapAta(hesap);
Console.WriteLine($"YeniHesapAta sonrası:    {hesap.Bakiye}");

YeniHesapAtaRef(ref hesap);
Console.WriteLine($"YeniHesapAtaRef sonrası: {hesap.Bakiye}");

static void BonusEkle(Hesap h)
{
    h.Bakiye += 10;
}

static void YeniHesapAta(Hesap h)
{
    h = new Hesap { Bakiye = 0 };
}

static void YeniHesapAtaRef(ref Hesap h)
{
    h = new Hesap { Bakiye = 0 };
}

class Hesap
{
    public int Bakiye { get; set; }
}
```

```text
BonusEkle sonrası:       110
YeniHesapAta sonrası:    110
YeniHesapAtaRef sonrası: 0
```

Üç çağrıyı tek tek izleyelim:

1. **`BonusEkle(hesap)`**: `h` parametresi, `hesap` referansının bir kopyasıdır ve aynı nesneyi gösterir. `h.Bakiye += 10` o nesnenin durumunu değiştirdi. Metot bittiğinde `h` ortadan kalktı, ama değişiklik nesnenin üzerinde kaldı; `hesap` üzerinden 110 okunur.
2. **`YeniHesapAta(hesap)`**: `h = new Hesap { ... }` satırı nesneyi değil, `h` kopyasının kendisini değiştirdi; artık `h` yeni bir nesneyi gösteriyor. Çağıranın `hesap` değişkeni bundan habersizdir ve eski nesneyi göstermeye devam eder. Yeni nesne metot bitince kimse tarafından gösterilmez.
3. **`YeniHesapAtaRef(ref hesap)`**: `ref` sözcüğü, kopyayı değil **değişkenin kendisini** geçirir. Bu çağrıda `h`, `hesap` değişkeninin başka bir adıdır. `h`'ye yapılan atama `hesap`'ı da değiştirdi. Eski hesap nesnesini artık hiçbir değişken göstermez.

<OopReferencePassingDiagram />

İkinci çağrı, "nesneler C#'ta referansla geçirilir" cümlesinin neden eksik olduğunu gösterir. Doğrusu şudur: Nesnelere referansla ulaşılır, ama referansların kendisi değerle geçirilir. Metot nesnenin içini değiştirebilir, çağıranın değişkenini başka bir nesneye çeviremez; `ref` kullanılmadıkça.

`ref` bir değişkene dışarıdan dokunmanın güçlü ve nadir kullanılan bir yoludur. Bir metodun yeni bir nesne üretmesini istiyorsanız, onu `ref` parametresiyle değil, dönüş değeri olarak vermek çoğu zaman daha okunurdur: `hesap = YeniHesapOlustur();`. Parametrelerin ve dönüş değerlerinin ayrıntıları [Metot](./method) konusunda anlatılır.

::: warning Metoda verdiğiniz nesne değişebilir
Bir nesneyi bir metoda verdiğinizde, o metot nesnenin durumunu değiştirebilir ve bu değişiklik siz geri döndüğünüzde de geçerlidir. Bir kütüphane metodunun listenizi sıralayıp sıralamadığını ya da içinden eleman silip silmediğini bilmiyorsanız, belgesine bakın. Metodun nesneyi değiştirmemesi gerekiyorsa ona bir kopya ya da yalnızca okunabilir bir görünüm verin (örneğin `List<T>` yerine `IReadOnlyList<T>`).
:::

::: tip Akılda tutun
Metot, aldığı referansla nesnenin içini değiştirebilir; ama parametreye yeni bir nesne atamak çağıranı etkilemez. Çağıranın değişkenini değiştirmek yalnızca `ref` ile mümkündür.
:::

## `null`: hiçbir nesneyi göstermeyen referans

Bir referans türünden değişken, hiçbir nesneyi göstermeyebilir. Bu durumdaki referansın değeri **`null`**'dur. Bir sınıfın referans türündeki alanları, siz değer vermedikçe `null` olarak başlar. Kütüphanedeki kart benzetmesiyle `null`, üzerinde raf numarası yazmayan boş bir karttır.

`null` bir referansın üyesine erişmeye çalışırsanız, gidilecek bir nesne olmadığı için program `NullReferenceException` hatasıyla durur:

```csharp
var musteri = new Musteri("Ayşe");
Console.WriteLine(musteri.Ad.Length);
Console.WriteLine(musteri.Eposta.Length);

class Musteri(string ad)
{
    public string Ad { get; } = ad;
    public string? Eposta { get; set; }
}
```

```text
ref5.cs(3,19): warning CS8602: Dereference of a possibly null reference.
4
Unhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.
   at Program.<Main>$(String[] args) in ref5.cs:line 3
```

- `musteri.Ad` yapıcıda "Ayşe" ile doldurulduğu için `Ad.Length` 4'tür.
- `Eposta` özelliğine hiç değer verilmedi; değeri `null`'dur. `musteri.Eposta.Length` satırı, olmayan bir nesnenin uzunluğunu sordu ve program durdu.
- Çıktının ilk satırı ilginçtir: Derleyici, program daha çalışmadan **CS8602** uyarısıyla bu satırın tehlikeli olduğunu söyledi. Bunu mümkün kılan, `Eposta`'nın türündeki soru işaretidir.

`null` fikri, Tony Hoare'ın 1960'ların ortasında ALGOL W dilinde "uygulaması çok kolay olduğu için" eklediği bir özelliktir. Hoare, 2009'daki bir konuşmasında bu kararı "milyar dolarlık hatam" diye anar. O günden bu yana `NullReferenceException` ve benzerleri, programlardaki en yaygın çalışma anı hatalarındandır.

### Boş olabilen referans türleri

C# 8.0 (2019), bu hatayla mücadele için **boş olabilen referans türleri** (**nullable reference types**) özelliğini getirdi. Fikir basittir: Bir referans türünün adını yazdığınızda, değişkenin `null` olup olamayacağını da söylersiniz.

- `string` yazarsanız "bu değişken hiçbir zaman `null` olmamalı" demiş olursunuz.
- `string?` yazarsanız "bu değişken `null` olabilir" demiş olursunuz.

Derleyici bu niyeti kodunuzla karşılaştırır ve uyumsuzluk gördüğünde uyarır: `null` olabilecek bir değeri kontrol etmeden kullanırsanız (yukarıdaki CS8602) ya da `null` olmaması gereken bir değişkene `null` verirseniz. Güncel .NET proje şablonları ve `dotnet run dosya.cs` ile çalıştırılan tek dosyalık programlar bu denetimi açık olarak başlatır.

Yukarıdaki hatayı düzeltmenin iki yaygın yolu:

```csharp
var musteri = new Musteri("Ayşe");

Console.WriteLine(musteri.Eposta?.Length ?? 0);

if (musteri.Eposta is not null)
{
    Console.WriteLine(musteri.Eposta.Length);
}
else
{
    Console.WriteLine("E-posta adresi yok.");
}

musteri.Eposta = "ayse@ornek.com";
Console.WriteLine(musteri.Eposta.Length);

class Musteri(string ad)
{
    public string Ad { get; } = ad;
    public string? Eposta { get; set; }
}
```

```text
0
E-posta adresi yok.
14
```

- `musteri.Eposta?.Length` ifadesindeki `?.` **null koşullu operatördür** (**null-conditional operator**): `Eposta` `null` ise üyeye hiç erişmez ve sonuç olarak `null` verir. Ardından gelen `?? 0`, sol taraf `null` ise sağdaki değeri kullanır. Sonuç: 0.
- `if (musteri.Eposta is not null)` açık bir kontroldür. Derleyici bu kontrolü izler: `if` bloğunun içinde `Eposta`'nın `null` olmadığını bilir ve uyarı vermez.
- Son satırda `Eposta`'ya bir değer atandı. Derleyici atamayı da izlediği için `musteri.Eposta.Length` satırına uyarı vermedi.

Derleyici, `null` olmaması gereken bir üyenin değer almadan kalmasına da itiraz eder:

```csharp
var urun = new Urun();
Console.WriteLine(urun.Ad is null);

class Urun
{
    public string Ad { get; set; }
}
```

```text
ref7.cs(6,19): warning CS8618: Non-nullable property 'Ad' must contain a non-null value when exiting constructor. Consider adding the 'required' modifier or declaring the property as nullable.
True
```

`Ad`'ın türü `string`'dir, yani "hiçbir zaman `null` değil" sözü verilmiştir. Ama yapıcı ona bir değer vermediği için nesne `Ad = null` ile doğdu; program `True` yazdı. Uyarı iki çözüm önerir: Özelliği `string?` yapmak ya da `required` ile işaretleyip nesneyi oluşturan kodu değer vermeye zorlamak. İkinci yol [Nesne başlatma](./object-initialization) konusunda anlatılır.

::: warning Boş olabilen referans türleri yalnızca derleme anında çalışır
`string` ile `string?` çalışma anında aynı türdür; soru işareti yalnızca derleyiciye verilen bir bilgidir. Microsoft'un belgesine göre bu özellik programın çalışma anındaki davranışını hiç değiştirmez. Yani uyarıları görmezden gelirseniz program yine `NullReferenceException` ile durabilir. Uyarıları hata gibi ele alın. Sonuna `!` ekleyerek bir uyarıyı susturabilirsiniz (`musteri.Eposta!.Length`), ama bu "burada `null` olmadığından eminim" demektir ve yanılırsanız derleyici sizi artık koruyamaz.
:::

::: tip Akılda tutun
Bir referansın `null` olabileceğini türünde `?` ile söyleyin. Derleyicinin her uyarısı, programın çalışma anında `NullReferenceException` ile durabileceği bir yeri gösterir.
:::

## `string`: referans türü ama değer gibi davranır

`string` bir referans türüdür, ama günlük kullanımda bir değer türü gibi davranır. Bunun iki nedeni vardır:

```csharp
string ilk = "kalem";
string ikinci = ilk;
ikinci += " ve defter";

Console.WriteLine(ilk);
Console.WriteLine(ikinci);

string a = "merhaba";
string b = string.Concat("mer", "haba");
Console.WriteLine(a == b);
Console.WriteLine(ReferenceEquals(a, b));
```

```text
kalem
kalem ve defter
True
False
```

1. **`string` değişmezdir.** Bir `string` nesnesinin içeriği oluşturulduktan sonra değiştirilemez. `ikinci += " ve defter"` var olan "kalem" nesnesini değiştirmedi; yeni bir "kalem ve defter" nesnesi üretti ve `ikinci`'yi ona yönlendirdi. `ilk` hala eski nesneyi gösterdiği için "kalem" yazdı. Takma ad vardı, ama değişmez bir nesneyi paylaşmak zararsızdır; yukarıdaki `record Adres` örneğinin dersi burada da geçerlidir.
2. **`==` içeriği karşılaştırır.** `a` ve `b` iki ayrı nesnedir (`ReferenceEquals` `False` verdi), ama aynı karakterleri taşıdıkları için `a == b` `True`'dur. C#, `string` için `==`'yi bilerek böyle tanımlamıştır.

Kendi yazdığınız sınıflarda bu iki özellik kendiliğinden gelmez. Bir sınıfın nesnelerinin değer gibi davranmasını istiyorsanız onu değişmez yapmanız ve eşitliği tanımlamanız gerekir; `record` bunu sizin için yapar.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Referans | Reference | Bir değişkenin, heap'teki bir nesneye ulaşmak için tuttuğu değer. |
| Referans türü | Reference type | Değişkeni nesneye referans tutan tür: `class`, `record`, `string`, diziler. İlk bölümde "başvuru türü" dendi. |
| Değer türü | Value type | Değişkeni verinin kendisini tutan tür: `int`, `bool`, `struct`, `enum`. |
| Yönetilen heap | Managed heap | Nesnelerin oluşturulduğu, çöp toplayıcının yönettiği bellek bölgesi. |
| Stack | Stack | Çalışan metotların yerel değişkenlerinin tutulduğu bellek bölgesi. |
| Takma ad oluşturma | Aliasing | Aynı nesneye birden çok referansla erişilmesi. |
| Değerle geçirme | Pass by value | Metoda değişkenin bir kopyasının verilmesi; C#'ta varsayılan. |
| Referansla geçirme | Pass by reference | Metoda değişkenin kendisinin verilmesi; C#'ta `ref`, `out`, `in`. |
| Boş referans | Null reference | Hiçbir nesneyi göstermeyen referans; değeri `null`. |
| Boş olabilen referans türü | Nullable reference type | `string?` gibi, `null` olabileceği türünde belirtilen referans (C# 8.0). |
| Null koşullu operatör | Null-conditional operator | `?.`: sol taraf `null` ise üyeye erişmeden `null` veren operatör. |
| Değişmez | Immutable | Oluşturulduktan sonra durumu değiştirilemeyen nesne. |

## Özet

::: tip Özet
- Bir sınıf türündeki değişken nesneyi içermez; heap'teki nesneye giden bir referans tutar.
- Değer türlerinde atama veriyi, referans türlerinde yalnızca referansı kopyalar. `class`, `record`, `string` ve diziler referans türü; `int`, `bool`, `struct` ve `enum` değer türüdür.
- İki referansın aynı nesneyi göstermesine takma ad denir. Paylaşılan değiştirilebilir bir nesne, onu kullanan herkesi etkiler; paylaşılan nesneleri mümkünse değişmez yapın.
- C# argümanları değerle geçirir: Metot aldığı referansla nesnenin içini değiştirebilir, ama parametreye yeni nesne atamak çağıranı etkilemez. Bunun için `ref` gerekir.
- `null`, hiçbir nesneyi göstermeyen referanstır; üyesine erişmek `NullReferenceException` fırlatır.
- C# 8.0 (2019) ile gelen boş olabilen referans türleri, `null` olabilecek referansları `?` ile işaretletir ve tehlikeli kullanımları derleme anında uyarıyla gösterir. Çalışma anındaki davranış değişmez.
- `string` referans türüdür, ama değişmez olduğu ve `==` içeriği karşılaştırdığı için değer gibi davranır.
:::

## Kaynaklar

- [Microsoft Learn: The C# type system](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/)
- [Microsoft Learn: Built-in reference types](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/reference-types)
- [Microsoft Learn: Method parameters and modifiers](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/method-parameters)
- [Microsoft Learn: Nullable reference types](https://learn.microsoft.com/en-us/dotnet/csharp/nullable-references)
- [Microsoft Learn: Fundamentals of garbage collection](https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/fundamentals)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [InfoQ: Null References: The Billion Dollar Mistake (Tony Hoare, 2009)](https://www.infoq.com/presentations/Null-References-The-Billion-Dollar-Mistake-Tony-Hoare/)
