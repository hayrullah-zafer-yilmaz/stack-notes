---
title: Nesne başlatma (Object Initialization)
description: Yeni bir nesneye ilk değerlerini vermek; alan ve özellik başlatıcıları, yapıcılar, nesne başlatıcılar, koleksiyon başlatıcıları ve koleksiyon ifadeleri, init erişimcisi, required üyeler, kalıtımda başlatma sırası ve yapıcıda sanal metot çağırmanın tuzağı.
---

# Nesne başlatma (Object Initialization)

[Nesne örnekleme](./object-instantiation) konusunda `new`'un yeni bir nesneyi bütün alanları sıfırlanmış olarak ürettiğini gördünüz. Ama adı `null`, kontenjanı 0 olan bir etkinlik nesnesi işe yaramaz. Yeni nesneye anlamlı ilk değerlerini vermeye **nesne başlatma** (**object initialization**) denir.

C# bunun için birkaç araç sunar ve her biri farklı bir soruya cevap verir: Değer sınıfın içinde mi, nesneyi oluşturan kodda mı belirlenir? Değer zorunlu mu, isteğe bağlı mı? Sonradan değiştirilebilir mi? Bu sayfa araçları tek tek tanıtır, birlikte kullanıldıklarında hangi sırayla çalıştıklarını gösterir ve hangisini ne zaman seçeceğinizi tartışır.

::: info Bu konuda
- Başlatmanın amacı: nesnenin geçerli bir durumda doğması
- Alan ve özellik başlatıcıları
- Yapıcılar
- Nesne başlatıcılar: `new T { ... }`
- Koleksiyon başlatıcıları ve koleksiyon ifadeleri
- `init`: yalnızca başlatma sırasında atanabilen özellikler
- `required`: başlatılması zorunlu üyeler
- Başlatma sırası ve yapıcıda sanal metot çağırmanın tuzağı
- Hangi araç ne zaman?
:::

## Başlatmanın amacı

Bir nesnenin belli bir andaki alanlarının değerleri onun [durumudur](./state). Bazı durumlar anlamlıdır (adı "Caz Gecesi", kontenjanı 40 olan bir etkinlik), bazıları anlamsızdır (adı boş, kontenjanı -5 olan bir etkinlik). Başlatmanın amacı, nesnenin daha ilk andan **geçerli bir durumda** olmasını sağlamaktır. Bir nesne geçersiz doğarsa, onu kullanan her kod "acaba adı var mı?" diye kontrol etmek zorunda kalır.

Bu sayfa boyunca aynı sınıfı, bir etkinlik kayıt sistemindeki `Etkinlik` sınıfını geliştireceğiz.

## Alan ve özellik başlatıcıları

En basit araç, alanı ya da özelliği tanımladığınız satırda ona bir değer vermektir. Buna **alan başlatıcısı** (**field initializer**) denir. Otomatik özelliklere de aynı biçimde değer verilebilir (C# 6, 2015):

```csharp
var etkinlik = new Etkinlik("Caz Gecesi");
etkinlik.KayitOl("Ayşe");

Console.WriteLine($"{etkinlik.Ad}: kontenjan {etkinlik.Kontenjan}, kayıtlı {etkinlik.KayitliSayisi}");
Console.WriteLine($"Etiket sayısı: {etkinlik.Etiketler.Count}");

class Etkinlik
{
    private readonly List<string> _katilimcilar = [];

    public string Ad { get; }
    public int Kontenjan { get; set; } = 100;
    public List<string> Etiketler { get; } = [];

    public int KayitliSayisi => _katilimcilar.Count;

    public Etkinlik(string ad)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(ad);
        Ad = ad;
    }

    public void KayitOl(string kisi) => _katilimcilar.Add(kisi);
}
```

```text
Caz Gecesi: kontenjan 100, kayıtlı 1
Etiket sayısı: 0
```

Üç başlatıcı var:

- `_katilimcilar = []` alanı boş bir listeyle başlatır. `[]` yazımı, aşağıda anlatılan koleksiyon ifadesidir. Bu satır olmasaydı `_katilimcilar` `null` olurdu ve `KayitOl` ilk çağrıda `NullReferenceException` fırlatırdı.
- `Kontenjan { get; set; } = 100` özelliğe bir varsayılan değer verir. Nesneyi oluşturan kod başka bir şey söylemezse kontenjan 100'dür.
- `Etiketler { get; } = []` yalnızca okunabilir bir özelliği boş bir listeyle başlatır. Liste değişkenine başka bir liste atanamaz, ama listenin içine eleman eklenebilir.

Alan başlatıcıları her `new`'da, yapıcının gövdesinden önce çalışır. Bütün yapıcılar için ortak olan değerleri bir kez yazmanın yoludur: Sınıfın üç yapıcısı olsa bile `Kontenjan` hepsinde 100 ile başlar.

::: tip Akılda tutun
Koleksiyon alanlarına ve özelliklerine her zaman bir başlatıcı verin (`= []`). `null` bir listeden çok, boş bir liste beklenir.
:::

## Yapıcılar

Yukarıdaki örnekte `Ad` özelliği bir başlatıcıyla değil, [yapıcıda](./constructor) atandı. Çünkü adın değeri her nesnede farklıdır ve nesneyi oluşturan koddan gelir. Yapıcının bir başka işi de **doğrulamadır**: `ArgumentException.ThrowIfNullOrWhiteSpace(ad)` satırı, adı boş bir etkinliğin hiç oluşmamasını sağlar.

Yapıcının en güçlü yanı, çağıranı zorlamasıdır: `Etkinlik`'in tek yapıcısı bir ad istediği için `new Etkinlik()` yazılamaz. Parametreli ve varsayılan yapıcılar, birincil yapıcılar (C# 12) ve yapıcı zincirleme [Yapıcı metot](./constructor) konusunda ayrıntılı anlatılır. Bu sayfada yapıcı, başlatma araçlarından biri olarak yer alıyor.

## Nesne başlatıcılar

Bir etkinliğin onlarca isteğe bağlı ayarı olabilir: kontenjan, etiketler, mekan, bilet fiyatı... Her biri için ayrı bir yapıcı parametresi yazmak, yapıcıyı okunmaz hale getirir. C# 3.0 (2007) bunun için **nesne başlatıcıyı** (**object initializer**) getirdi: `new` ifadesinin hemen ardından, süslü parantezler içinde özelliklere değer verirsiniz.

```csharp
var etkinlik = new Etkinlik("Caz Gecesi")
{
    Kontenjan = 40,
    Etiketler = { "müzik", "caz" }
};

Console.WriteLine($"{etkinlik.Ad}: kontenjan {etkinlik.Kontenjan}");
Console.WriteLine($"Etiketler: {string.Join(", ", etkinlik.Etiketler)}");

class Etkinlik
{
    public string Ad { get; }
    public int Kontenjan { get; set; } = 100;
    public List<string> Etiketler { get; } = [];

    public Etkinlik(string ad)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(ad);
        Ad = ad;
    }
}
```

```text
Caz Gecesi: kontenjan 40
Etiketler: müzik, caz
```

Nesne başlatıcı yeni bir şey yapmaz; sizin yerinize birkaç atama satırı yazar. C# belirtimi bunu bir örnekle açıklar: `Point a = new Point { X = 0, Y = 1 };` satırı, görünmeyen bir geçici değişkenle yazılmış şu koda eşdeğerdir. Aynı kural bizim örneğimize uygulandığında:

```csharp
var gecici = new Etkinlik("Caz Gecesi");
gecici.Kontenjan = 40;
gecici.Etiketler.Add("müzik");
gecici.Etiketler.Add("caz");
var etkinlik = gecici;
```

Buradan üç sonuç çıkar:

1. **Önce yapıcı çalışır.** Nesne başlatıcı, yapıcının döndürdüğü hazır nesnenin üzerinde çalışır. `Ad` doğrulaması bu yüzden yine yapılır.
2. **Sonra atamalar yazıldığı sırayla yapılır.** `Kontenjan`'ın alan başlatıcısından gelen 100 değeri, nesne başlatıcıdaki 40 ile üzerine yazıldı.
3. **`Etiketler = { ... }` atama değildir.** Microsoft'un belgesine göre `new` olmadan yazılan bu biçim, özelliğin zaten var olan nesnesi üzerinde çalışır; burada var olan listeye `Add` çağrıları yapar. `Etiketler`'in `set` erişimcisi olmadığı halde yazılabilmesi bundandır. `Etiketler = new() { ... }` yazsaydınız yeni bir liste atanmak istenirdi ve `set` olmadığı için derleme hatası alırdınız.

<OopInitializationSourcesDiagram />

Geçici değişkenin bir faydası da şudur: `etkinlik` değişkeni, nesne başlatıcıdaki bütün atamalar bitene kadar nesneyi görmez. Atamalardan biri hata fırlatırsa, yarım başlatılmış nesne değişkene hiç atanmaz.

::: warning Nesne başlatıcı doğrulamayı atlayabilir
Nesne başlatıcı, `set` erişimcisi olan her özelliğe istediği değeri yazabilir. `Kontenjan = -5` yazmanızı engelleyen tek şey, `Kontenjan`'ın `set` erişimcisinde yapılan bir denetimdir. Yapıcıdaki doğrulama nesne başlatıcıdan önce çalıştığı için onu korumaz. Bir değerin geçerliliği önemliyse, denetimi o özelliğin `set` erişimcisine koyun ya da değeri yapıcı parametresi yapın. Özelliklerin içinde denetim yazmak [Özellik](./property) konusunda anlatılır.
:::

## Koleksiyon başlatıcıları ve koleksiyon ifadeleri

Nesne başlatıcının kardeşi **koleksiyon başlatıcısıdır** (**collection initializer**, C# 3.0): `new List<string> { "İzmir", "Ankara" }` yazımı, listeyi oluşturup her eleman için `Add` çağırır. C# 12 (2023) ise aynı işi köşeli parantezlerle yapan **koleksiyon ifadelerini** (**collection expressions**) getirdi:

```csharp
var eskiYazim = new List<string> { "İzmir", "Ankara" };

List<string> yeniYazim = ["İzmir", "Ankara"];
int[] puanlar = [5, 4, 5];
List<string> hepsi = [.. eskiYazim, "Bursa"];

var kontenjanlar = new Dictionary<string, int>
{
    ["Caz Gecesi"] = 40,
    ["Tiyatro"] = 120
};

Console.WriteLine(string.Join(", ", eskiYazim));
Console.WriteLine(string.Join(", ", yeniYazim));
Console.WriteLine(puanlar.Sum());
Console.WriteLine(string.Join(", ", hepsi));
Console.WriteLine(kontenjanlar["Tiyatro"]);
```

```text
İzmir, Ankara
İzmir, Ankara
14
İzmir, Ankara, Bursa
120
```

- `eskiYazim` ve `yeniYazim` aynı listeyi üretir. Koleksiyon ifadesinde tür, değişkenin türünden gelir; aynı `[5, 4, 5]` yazımı bir diziye de, bir listeye de dönüşebilir.
- `[.. eskiYazim, "Bursa"]` içindeki `..` **yayma öğesidir** (**spread element**): Başka bir koleksiyonun bütün elemanlarını yeni koleksiyona ekler.
- `kontenjanlar` sözlüğü, `[anahtar] = değer` biçimindeki dizin başlatıcılarıyla (C# 6) dolduruldu.

Koleksiyon başlatıcısı, ancak `IEnumerable`'ı uygulayan ve uygun bir `Add` metodu olan türlerde çalışır; .NET'in `List<T>`, `HashSet<T>` ve `Dictionary<TKey, TValue>` gibi koleksiyonlarının hepsi bu koşulu sağlar.

## `init`: yalnızca başlatma sırasında

Nesne başlatıcının bir eksiği vardır: Bir özelliğe nesne başlatıcıda değer verebilmek için ona `set` erişimcisi yazmanız gerekir; `set` varsa da özellik sonradan her yerde değiştirilebilir. C# 9 (2020) bu ikilemi **`init` erişimcisiyle** (**init accessor**) çözdü. `init` ile tanımlanan bir özellik yalnızca başlatma sırasında, yani nesne başlatıcıda, yapıcıda ya da alan başlatıcısında atanabilir:

```csharp
var etkinlik = new Etkinlik("Caz Gecesi") { Mekan = "Açıkhava Tiyatrosu" };
Console.WriteLine($"{etkinlik.Ad}, {etkinlik.Mekan}");

etkinlik.Mekan = "Kültür Merkezi";

class Etkinlik(string ad)
{
    public string Ad { get; } = ad;
    public string Mekan { get; init; } = "Belirsiz";
}
```

```text
init3.cs(4,1): error CS8852: Init-only property or indexer 'Etkinlik.Mekan' can only be assigned in an object initializer, or on 'this' or 'base' in an instance constructor or an 'init' accessor.

The build failed. Fix the build errors and run again.
```

İlk satırdaki nesne başlatıcı `Mekan`'a sorunsuzca değer verdi. Dördüncü satırdaki atama ise başlatma bittikten sonra yapıldığı için derleyici **CS8852** hatasıyla reddetti. Hata mesajı, `init` bir özelliğin atanabileceği yerleri tek tek sayıyor.

`init`, `record`'ların değişmezliğinin de temelidir: Konumsal bir `record`'un özellikleri `init` erişimcisiyle üretilir ve `with` ifadesi bu erişimciyi kullanarak kopyanın değerlerini değiştirir.

::: tip Akılda tutun
Bir özellik nesne oluşturulurken belirlenip sonra hiç değişmeyecekse `{ get; init; }` yazın. Okunması kolay nesne başlatıcı yazımını korursunuz, ama sonradan yapılan atamaları derleyici engeller.
:::

## `required`: başlatılması zorunlu üyeler

`init` bir özelliğin ne zaman atanabileceğini söyler, ama atanmasını zorunlu tutmaz. `Mekan`'ı hiç yazmasaydınız "Belirsiz" olarak kalırdı. Bazı değerler ise isteğe bağlı değildir: Adı ve mekanı olmayan bir etkinlik olmaz. Bunları yapıcı parametresi yapmak bir yoldur. C# 11 (2022) ile gelen **`required`** (zorunlu) değiştiricisi ise başka bir yol sunar: Nesneyi oluşturan her kod, bu üyelere nesne başlatıcıda değer vermek zorundadır.

```csharp
var eksik = new Etkinlik { Kontenjan = 40 };

class Etkinlik
{
    public required string Ad { get; init; }
    public required string Mekan { get; init; }
    public int Kontenjan { get; set; } = 100;
}
```

```text
init4.cs(1,17): error CS9035: Required member 'Etkinlik.Ad' must be set in the object initializer or attribute constructor.
init4.cs(1,17): error CS9035: Required member 'Etkinlik.Mekan' must be set in the object initializer or attribute constructor.

The build failed. Fix the build errors and run again.
```

`Etkinlik`'in yapıcısı yok, ama derleyici iki zorunlu üyenin verilmediğini **CS9035** hatasıyla bildirdi. İki değeri de verdiğinizde program çalışır:

```csharp
var etkinlik = new Etkinlik
{
    Ad = "Caz Gecesi",
    Mekan = "Açıkhava Tiyatrosu",
    Kontenjan = 40
};

Console.WriteLine($"{etkinlik.Ad}, {etkinlik.Mekan}, kontenjan {etkinlik.Kontenjan}");

class Etkinlik
{
    public required string Ad { get; init; }
    public required string Mekan { get; init; }
    public int Kontenjan { get; set; } = 100;
}
```

```text
Caz Gecesi, Açıkhava Tiyatrosu, kontenjan 40
```

`required` ile `init` birlikte çok iyi çalışır: `required` değerin verilmesini, `init` ise sonradan değişmemesini sağlar. [Referans](./reference) konusunda gördüğünüz CS8618 uyarısının ("`null` olmayan özellik yapıcıdan çıkarken bir değer taşımalı") önerdiği çözümlerden biri de buydu.

İki ayrıntı:

- Bir yapıcı bütün zorunlu üyeleri kendisi atıyorsa, onu `[SetsRequiredMembers]` niteliğiyle işaretleyebilirsiniz; bu yapıcıyı kullanan kod nesne başlatıcı yazmak zorunda kalmaz. Microsoft'un belgesi, derleyicinin bu iddiayı denetlemediğini ve niteliğin dikkatle kullanılması gerektiğini vurgular.
- Aynı belgeye göre zorunlu bir üyeye `null` bile verilebilir; `null` olmayan bir türde derleyici bu durumda yalnızca uyarı verir.

::: warning `required` değerin doğru olduğunu denetlemez
`required` yalnızca "bir değer yazıldı mı?" diye bakar. `Ad = ""` yazmak derleyiciyi memnun eder, ama adı boş bir etkinlik üretir. Değerin geçerliliğini denetlemek hala sizin işinizdir: ya özelliğin `init` erişimcisinde ya da yapıcıda.
:::

## Başlatma sırası

Bir nesne alan başlatıcılarını, yapıcıyı ve nesne başlatıcıyı aynı anda kullanabilir. Sınıf başka bir sınıftan türüyorsa, taban sınıfın başlatıcıları ve yapıcısı da işe karışır. Hangisinin önce çalıştığını görmek için her adımın kendini numarasıyla yazdırdığı bir program yazalım. `Konser`, `Etkinlik`'ten türüyor; `: Etkinlik` yazımı ve kalıtımın kendisi kalıtım bölümünde ele alınacak.

```csharp
var konser = new Konser { Sanatci = "Kerem Görsev" };

class Etkinlik
{
    private readonly string _kimlik = Gunluk.Yaz("Etkinlik: alan başlatıcısı");

    public Etkinlik()
    {
        Gunluk.Yaz("Etkinlik: yapıcı gövdesi");
    }
}

class Konser : Etkinlik
{
    private readonly List<string> _sarkilar = Gunluk.Yaz("Konser: alan başlatıcısı", new List<string>());
    private string _sanatci = "";

    public Konser()
    {
        Gunluk.Yaz("Konser: yapıcı gövdesi");
    }

    public string Sanatci
    {
        get => _sanatci;
        set
        {
            Gunluk.Yaz("Konser: nesne başlatıcı, Sanatci atanıyor");
            _sanatci = value;
        }
    }
}

static class Gunluk
{
    private static int _sira;

    public static string Yaz(string mesaj) => Yaz(mesaj, mesaj);

    public static T Yaz<T>(string mesaj, T deger)
    {
        Console.WriteLine($"{++_sira}. {mesaj}");
        return deger;
    }
}
```

```text
1. Konser: alan başlatıcısı
2. Etkinlik: alan başlatıcısı
3. Etkinlik: yapıcı gövdesi
4. Konser: yapıcı gövdesi
5. Konser: nesne başlatıcı, Sanatci atanıyor
```

`Gunluk.Yaz` yalnızca bir mesaj yazdırıp verilen değeri geri döndüren yardımcı bir metottur; alan başlatıcılarının içinden çağrılabildiği için ne zaman çalıştıklarını görmemizi sağlar. Sıra şaşırtıcı olabilir:

1. **Türeyen sınıfın alan başlatıcıları ilk çalışır**, taban sınıfınkilerden bile önce. C# belirtimi bunu açıkça söyler: Alan başlatıcıları, yapıcıya girilir girilmez ve taban sınıfın yapıcısı çağrılmadan önce çalışan atamalara dönüştürülür, yazıldıkları sırayla.
2. **Sonra taban sınıfın yapıcısı çağrılır.** O da aynı kuralı izler: önce kendi alan başlatıcıları (2), sonra kendi gövdesi (3).
3. **Taban sınıf bittikten sonra türeyen sınıfın yapıcı gövdesi çalışır** (4).
4. **Nesne başlatıcı en son çalışır** (5), çünkü yapıcının döndürdüğü nesnenin üzerinde çalışır.

Belirtim bu sıranın amacını da söyler: Örneğe erişebilen herhangi bir ifade çalışmadan önce bütün alanların başlatıcılarıyla doldurulmuş olmasını sağlamak.

<OopInitializationOrderDiagram />

### Yapıcıda sanal metot çağırmak

Bu sıranın önemli bir sonucu vardır. Taban sınıfın yapıcısı çalışırken (3. adım), türeyen sınıfın **alan başlatıcıları** çalışmıştır, ama **yapıcı gövdesi** henüz çalışmamıştır. Taban sınıfın yapıcısı, türeyen sınıfın yeniden yazdığı (`override`) bir metodu çağırırsa, o metot yarım başlatılmış bir nesneyle karşılaşır:

```csharp
var bildirim = new EpostaBildirimi("ayse@ornek.com");

class Bildirim
{
    public Bildirim()
    {
        Console.WriteLine($"Hazırlanıyor: {Ozet()}");
    }

    public virtual string Ozet() => "genel bildirim";
}

class EpostaBildirimi : Bildirim
{
    private readonly string _alici;

    public EpostaBildirimi(string alici)
    {
        _alici = alici;
    }

    public override string Ozet() => $"e-posta, alıcı {_alici.ToUpperInvariant()}";
}
```

```text
Unhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.
   at EpostaBildirimi.Ozet() in init7.cs:line 22
   at Bildirim..ctor() in init7.cs:line 7
   at EpostaBildirimi..ctor(String alici) in init7.cs:line 17
   at Program.<Main>$(String[] args) in init7.cs:line 1
```

Hata yığınını aşağıdan yukarı okuyun: `EpostaBildirimi`'nin yapıcısı (17. satır) önce taban sınıfın yapıcısını çağırdı. `Bildirim`'in yapıcısı (7. satır) `Ozet()`'i çağırdı. `Ozet` sanal (`virtual`) olduğu için çalışan sürüm, nesnenin gerçek türü olan `EpostaBildirimi`'ninki oldu. Ama `_alici = alici` satırı türeyen sınıfın yapıcı gövdesindedir ve henüz çalışmamıştır; `_alici` hala `null`'dur. `_alici.ToUpperInvariant()` bu yüzden hata verdi.

Derleyicinin hiçbir uyarı vermediğine dikkat edin: `_alici`'nin türü `string`'dir, yani "hiçbir zaman `null` değil" sözü verilmiştir, ve yapıcı bu sözü tutar. Sorun, sözün tutulmasından önceki kısa anda ortaya çıkar.

::: warning Yapıcıdan sanal metot çağırmayın
Bir yapıcıdan `virtual` ya da `abstract` bir metot çağırmak, o metodu henüz başlatılmamış bir alt sınıf nesnesinde çalıştırabilir. Yapıcılarınızda yalnızca kendi sınıfınızın `virtual` olmayan metotlarını çağırın. Taban sınıfın türeyen sınıftan bir bilgiye ihtiyacı varsa, onu sanal bir metottan istemek yerine taban sınıfın yapıcısına bir parametre ekleyin; türeyen sınıf değeri `: base(...)` ile versin. Böylece değer, taban sınıfın yapıcısı başlamadan hazır olur.
:::

::: tip Akılda tutun
Başlatma sırası: alan başlatıcıları, taban sınıfın yapıcısı, kendi yapıcı gövdesi, en son nesne başlatıcı. Bir değer bu sıranın hangi adımında atanıyorsa, ondan önceki adımlar onu hala varsayılan değerinde görür.
:::

## Hangi araç ne zaman?

Araçlar birbirinin rakibi değil, tamamlayıcısıdır. Hangi değerin nereye gideceğine şu sorularla karar verebilirsiniz:

| Soru | Cevap evetse | Örnek |
| --- | --- | --- |
| Değer her nesnede aynı mı başlıyor? | Alan ya da özellik başlatıcısı | `Kontenjan { get; set; } = 100;` |
| Değer zorunlu ve doğrulanması gerekiyor mu? | Yapıcı parametresi | `new Etkinlik("Caz Gecesi")` |
| Değer zorunlu, ama çok sayıda ve adlarıyla yazılsa daha okunur mu? | `required` özellik | `required string Mekan { get; init; }` |
| Değer isteğe bağlı mı? | Nesne başlatıcıda atanan özellik | `{ Kontenjan = 40 }` |
| Değer oluşturulduktan sonra değişmemeli mi? | `get` ya da `init` | `string Mekan { get; init; }` |
| Bir koleksiyonu dolduruyor musunuz? | Koleksiyon ifadesi ya da başlatıcısı | `Etiketler = { "caz" }`, `["caz"]` |

Bir sınıfın yapıcısı ile nesne başlatıcısı birlikte kullanıldığında iş bölümü doğal olarak oluşur: Yapıcı, onsuz nesnenin anlamsız olacağı değerleri alır ve doğrular; nesne başlatıcı ise geri kalan ayarları okunaklı biçimde verir.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Nesne başlatma | Object initialization | Yeni nesneye anlamlı ilk değerlerini vermek. |
| Alan başlatıcısı | Field initializer | Alanın tanımlandığı satırda verilen ilk değer: `int _sayac = 0;`. |
| Nesne başlatıcı | Object initializer | `new T { A = 1 }`: yapıcıdan sonra özelliklere değer veren yazım (C# 3.0). |
| Koleksiyon başlatıcısı | Collection initializer | `new List<int> { 1, 2 }`: her eleman için `Add` çağıran yazım (C# 3.0). |
| Koleksiyon ifadesi | Collection expression | `[1, 2]`: türü hedeften çıkarılan koleksiyon yazımı (C# 12). |
| Yayma öğesi | Spread element | Koleksiyon ifadesinde `..x`: başka bir koleksiyonun elemanlarını ekler. |
| init erişimcisi | init accessor | Yalnızca başlatma sırasında atanabilen özellik erişimcisi (C# 9). |
| Zorunlu üye | Required member | `required`: nesne başlatıcıda değer verilmesi zorunlu üye (C# 11). |
| Başlatma sırası | Initialization order | Alan başlatıcıları, taban yapıcı, yapıcı gövdesi, nesne başlatıcı. |
| Sanal metot | Virtual method | Alt sınıfın `override` ile yeniden yazabildiği metot. |

## Özet

::: tip Özet
- Örnekleme alanları sıfırlar; başlatma onlara anlamlı ilk değerlerini verir. Amaç, nesnenin ilk andan geçerli bir durumda olmasıdır.
- Alan ve özellik başlatıcıları her nesnede aynı olan başlangıç değerleri içindir. Koleksiyon alanlarını her zaman boş bir koleksiyonla başlatın.
- Yapıcı, zorunlu değerleri alıp doğrulamanın yeridir. Çağıranı bu değerleri vermeye zorlar.
- Nesne başlatıcı (C# 3.0, 2007), yapıcıdan sonra çalışan atamaların kısa yazımıdır. `Ozellik = { ... }` biçimi yeni nesne atamaz, var olan nesneyi doldurur.
- Koleksiyon ifadeleri (C# 12, 2023), `[1, 2, .. diger]` biçiminde koleksiyon oluşturmanın kısa yoludur.
- `init` (C# 9, 2020), bir özelliği yalnızca başlatma sırasında atanabilir kılar; `required` (C# 11, 2022), nesne başlatıcıda değer verilmesini zorunlu tutar. İkisi değerin doğruluğunu denetlemez.
- Başlatma sırası: türeyen sınıfın alan başlatıcıları, taban sınıfın başlatıcıları ve yapıcısı, türeyen sınıfın yapıcı gövdesi, en son nesne başlatıcı.
- Yapıcıdan sanal metot çağırmak, metodu yarım başlatılmış bir nesnede çalıştırabilir; bundan kaçının.
:::

## Kaynaklar

- [Microsoft Learn: Object and collection initializers](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/object-and-collection-initializers)
- [Microsoft Learn: Records](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/record)
- [Microsoft Learn: required modifier](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/required)
- [Microsoft Learn: Instance constructors](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/instance-constructors)
- [Microsoft Learn: C# language specification, Classes (Instance variable initializers, Constructor execution)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/classes)
- [Microsoft Learn: C# language specification, Expressions (Object initializers)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/expressions)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
