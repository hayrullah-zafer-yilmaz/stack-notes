---
title: Örnek (Instance)
description: Örnek kavramı ve nesne ile farkı, "örneğidir" ilişkisi, new ile örnek üretmek, metot kodunun tek, verinin her örnekte ayrı olması, this sözcüğü, GetType, is ve typeof ile bir nesnenin sınıfını sorgulamak, örnek ve statik üye hataları.
---

# Örnek (Instance)

Bir sınıftan `new` ile üretilen her nesneye o sınıfın bir örneği (**instance**) denir. "Nesne" ve "örnek" çoğu zaman aynı şeyi gösterir; fark, neyi vurguladıklarındadır. "Nesne" şeyin kendisine bakar, "örnek" ise onun bir sınıfla olan ilişkisine: `ayse` bir nesnedir, aynı zamanda `Oyuncu` sınıfının bir örneğidir.

Bu sayfa o ilişkiyi inceler. Bir sınıfın örnekleri neyi paylaşır, neyi paylaşmaz? Bir metot, hangi örnek için çalıştığını nereden bilir? Program çalışırken bir nesnenin hangi sınıfın örneği olduğunu nasıl sorarsınız?

::: info Bu konuda
- Türkçede "örnek" sözcüğünün iki anlamı
- Nesne ile örnek: aynı şeye iki bakış
- "Örneğidir" ilişkisi ve türetilmiş sınıfların örnekleri
- Metot kodu tek, veri her örnekte ayrı
- `this`: metodun içinde "şu anki örnek"
- `GetType`, `is` ve `typeof` ile bir nesnenin sınıfını sorgulamak
- Örnek üyeleri ile statik üyelerin karıştırılması
:::

## Türkçede "örnek" sözcüğünün iki anlamı

Başlamadan önce bir dil uyarısı. Türkçede "örnek" sözcüğü iki farklı İngilizce kavramın karşılığı olarak kullanılır:

- **example**: bir şeyi göstermek için verilen örnek ("aşağıdaki örnekte...").
- **instance**: bir sınıftan üretilmiş nesne ("`Oyuncu` sınıfının bir örneği").

Bu kursta "örnek" sözcüğü OOP bağlamında hep ikinci anlamda kullanılır. Kod parçalarından söz ederken ise "aşağıdaki program", "bu kod" gibi ifadeler tercih edilir. Başka Türkçe kaynaklarda "instance" için "örnek nesne" ya da doğrudan "nesne" dendiğini de görebilirsiniz.

::: warning "Örnek" sözcüğünü bağlamından okuyun
"Bu sınıfın bir örneğini yazın" cümlesi iki şekilde anlaşılabilir: "Bu sınıfı kullanan bir kod örneği yazın" ya da "`new` ile bu sınıftan bir nesne üretin". Teknik bir metinde ya da bir iş tanımında bu cümleyle karşılaşırsanız, hangisinin kastedildiğini sorun ya da İngilizce karşılığına bakın.
:::

## Nesne ile örnek: aynı şeye iki bakış

Microsoft'un C# belgeleri iki terimi açıkça eşler: Nesne, örnek olarak da adlandırılır ve sınıfın tanımladığı türün bir değeridir. Peki neden iki ayrı sözcük var? Çünkü farklı cümlelerde farklı şeyi öne çıkarırlar:

| Cümle | Vurgu |
| --- | --- |
| "Bellekte üç nesne var." | Şeylerin kendisi, kaç tane oldukları |
| "`ayse`, `Oyuncu` sınıfının bir örneğidir." | Nesnenin hangi kalıptan geldiği |
| "Bu metot bir örnek metodudur." | Üyenin sınıfa değil, tek tek nesnelere ait olduğu |
| "`Math` sınıfının örneği üretilemez." | Sınıftan `new` ile nesne üretmenin yasak olduğu |

"Örnek" sözcüğü her zaman bir sınıfa bağlı kullanılır: Bir şey tek başına "örnek" değildir, **bir şeyin** örneğidir. Bu yüzden sınıfla ilgili konuşurken, özellikle "örnek üyesi" (**instance member**) ile "statik üye" (**static member**) ayrımında, bu terim daha kullanışlıdır.

## "Örneğidir" ilişkisi

Bir sınıf ile ondan üretilen nesne arasındaki ilişkiye "örneğidir" (**instance of**) ilişkisi denir. Bu ilişki iki yönde okunur:

- **Nesneden sınıfa:** `ayse` nesnesi `Oyuncu` sınıfının bir örneğidir. Neye sahip olduğunu, hangi metotları anladığını sınıfı belirler.
- **Sınıftan nesnelere:** `Oyuncu` sınıfının istediğiniz kadar örneği olabilir. Hiç örneği olmayabilir de; sınıf tanımı tek başına bellekte nesne oluşturmaz.

Sınıflar birbirinden türediğinde ilişki genişler. `Kaleci` sınıfı `Oyuncu` sınıfından türüyorsa, her kaleci aynı zamanda bir oyuncudur. Bu durumda bir `Kaleci` nesnesi hem `Kaleci`'nin hem de `Oyuncu`'nun örneğidir. Bu, [kalıtımın](../01-introduction/object-oriented-programming) (**inheritance**) temel vaadidir ve kalıtım bölümünde ayrıntılı ele alınacak.

<OopInstanceOfDiagram />

## Örnek üretmek

C#'ta bir sınıfın yeni bir örneğini `new` operatörü üretir. Her `new` çağrısı bellekte yeni, ayrı bir nesne oluşturur, yapıcıyı çalıştırır ve o nesneye giden referansı döndürür. Aynı değerlerle iki kez `new` çağırmak iki ayrı örnek üretir:

```csharp
var a = new Oyuncu("Ayşe");
var b = new Oyuncu("Ayşe");
var c = a;

Console.WriteLine(ReferenceEquals(a, b));
Console.WriteLine(ReferenceEquals(a, c));

class Oyuncu(string ad)
{
    public string Ad { get; } = ad;
}
```

```text
False
True
```

`ReferenceEquals`, iki değişkenin bellekteki **aynı nesneyi** gösterip göstermediğini sorar. `a` ile `b`'nin adı aynıdır, ama iki ayrı `new` ile üretildikleri için iki ayrı örnektir: `False`. `var c = a;` ise yeni bir örnek üretmez; yalnızca aynı örneğe ikinci bir yol açar: `True`.

Bu satırlarda iki konunun ucu görünüyor. Bir örneğin bellekte nasıl oluşturulduğu [Nesne örnekleme](./object-instantiation) konusunda, iki örneğin ne zaman "aynı" sayıldığı da [Kimlik](./identity) konusunda anlatılıyor.

::: tip Akılda tutun
Her `new` yeni bir örnek demektir. Atama (`c = a`) yeni örnek üretmez; aynı örneğe giden ikinci bir yol açar.
:::

## Metot kodu tek, veri her örnekte ayrı

Bir sınıfın yüz örneği olduğunda bellekte yüz tane metot kopyası olmaz. Metotların kodu sınıfa aittir ve **bir kez** bulunur. Her örneğin kendine ait olan şey, **alanlarındaki verilerdir**.

Bu da bir soru doğurur: `PuanEkle` metodunun kodu tek olduğuna göre, `ayse.PuanEkle(10)` çağrıldığında metot puanı Ayşe'nin nesnesine eklemesi gerektiğini nereden bilir? Cevap, her örnek metoduna gizlice verilen bir bilgidir: **çağrıyı alan örnek**. C#'ta metodun içinden bu örneğe `this` sözcüğüyle ulaşılır.

<OopInstanceThisDiagram />

`ayse.PuanEkle(10)` yazdığınızda, noktanın solundaki `ayse` nesnesi metot boyunca `this` olur. `mert.PuanEkle(3)` yazdığınızda aynı kod bu kez `mert` nesnesi için çalışır.

```csharp
var ayse = new Oyuncu("Ayşe");
var mert = new Oyuncu("Mert");

ayse.PuanEkle(10);
mert.PuanEkle(3);
ayse.PuanEkle(5);

Console.WriteLine(ayse.Bilgi());
Console.WriteLine(mert.Bilgi());
Console.WriteLine(ayse.OndeMi(mert));
Console.WriteLine(mert.OndeMi(ayse));

class Oyuncu
{
    private int _puan;

    public string Ad { get; }

    public Oyuncu(string ad)
    {
        Ad = ad;
    }

    public void PuanEkle(int puan)
    {
        this._puan += puan;
    }

    public bool OndeMi(Oyuncu rakip) => this._puan > rakip._puan;

    public string Bilgi() => $"{Ad}: {_puan} puan";
}
```

```text
Ayşe: 15 puan
Mert: 3 puan
True
False
```

Satır satır:

- `PuanEkle` içindeki `this._puan += puan;` satırı "çağrıyı alan örneğin `_puan` alanına ekle" der. İlk çağrıda `this` Ayşe'dir, ikincide Mert, üçüncüde yine Ayşe. Sonuçta Ayşe'nin puanı 15, Mert'inki 3 olur.
- `Bilgi()` içinde `this` yazılmadı, ama `_puan` ve `Ad` yine çağrıyı alan örneğin üyeleridir. C#'ta bir örnek üyesinin adını tek başına yazdığınızda derleyici başına `this.` ekler. `this` yazmak çoğu zaman isteğe bağlıdır; yazıp yazmamak bir okunabilirlik tercihidir.
- `OndeMi(Oyuncu rakip)` iki örneği karşılaştırıyor: `this._puan` çağrıyı alan oyuncunun puanıdır, `rakip._puan` ise parametre olarak gelen oyuncunun. `ayse.OndeMi(mert)` "Ayşe, Mert'in önünde mi?" diye sorar: 15 > 3, `True`. `mert.OndeMi(ayse)` aynı soruyu ters yönden sorar: `False`.

Son metotta dikkat çekici bir ayrıntı var: `_puan` alanı `private` olduğu halde `rakip._puan` yazılabildi. Bunun nedeni, C#'ta `private` erişimin **örneğe göre değil sınıfa göre** belirlenmesidir. Microsoft'un tanımına göre `private` bir üyeye yalnızca aynı sınıfta yazılmış kod erişebilir. `OndeMi` metodu `Oyuncu` sınıfının içinde yazıldığı için, elindeki her `Oyuncu` örneğinin özel alanlarını okuyabilir. Sınıfın dışındaki kod ise hiçbir oyuncunun `_puan` alanını göremez.

::: tip Akılda tutun
Bir sınıfın metotları bellekte bir kez bulunur; her örnekte ayrı olan, alanların değerleridir. Metot, hangi örnek için çalıştığını `this` aracılığıyla bilir: noktanın solunda hangi nesne varsa `this` odur.
:::

### `this` olmadan ortaya çıkan bir tuzak

`this` en çok, bir parametrenin adı bir alanın adıyla aynı olduğunda gerekir. Aşağıdaki sınıfta alanın adı da, yapıcı parametresinin adı da `x`:

```csharp
var konum = new Konum(5);
Console.WriteLine(konum.Oku());

class Konum
{
    private int x;

    public Konum(int x)
    {
        x = x;
    }

    public int Oku() => x;
}
```

```text
warning CS1717: Assignment made to same variable; did you mean to assign something else?
warning CS0649: Field 'Konum.x' is never assigned to, and will always have its default value 0
0
```

Program 5 yerine 0 yazdı. Yapıcının içinde `x` adı, alanı değil **parametreyi** gösterir, çünkü daha yakındaki ad, uzaktakini gölgeler. `x = x;` satırı parametreyi kendisine atadı; alana hiç dokunmadı. Derleyici bunu iki uyarıyla fark etti: `CS1717` "aynı değişkene atama yaptınız", `CS0649` "bu alana hiç değer verilmiyor, hep varsayılan değeri olan 0'da kalacak".

İki çözüm vardır:

- **`this` ile alanı açıkça göstermek:** `this.x = x;`. Soldaki `this.x` alanı, sağdaki `x` parametreyi gösterir.
- **Adları baştan farklı seçmek:** .NET'te özel alanlara `_` ile başlayan adlar verilir (`_x`), parametreler ise alt çizgisiz yazılır (`x`). `_x = x;` satırında karışıklık olamaz. Bu kurstaki bütün sınıflar bu kuralı izler.

::: warning Derleyici uyarılarını okuyun
Yukarıdaki program hatasız derlendi ve çalıştı, ama yanlış sonuç verdi. Hatanın tek ipucu iki uyarı satırıydı. Uyarılar programı durdurmaz; bu yüzden kolayca gözden kaçar. `dotnet run` çıktısında `warning` gördüğünüzde, programın sonucuna bakmadan önce o satırı okuyun.
:::

## Bir nesne hangi sınıfın örneği?

Program çalışırken elinizdeki bir nesnenin hangi sınıfın örneği olduğunu bilmeniz gerekebilir. C# bunun için üç araç sunar:

- **`nesne.GetType()`**: Nesnenin gerçek türünü verir. Her nesnede bulunur, çünkü `System.Object`'ten gelir ([Nesne](./object)).
- **`nesne is Tur`**: Nesnenin o türün bir örneği olup olmadığını sorar ve `true` ya da `false` döner. Türetilmiş sınıfların örnekleri için de `true` döner.
- **`typeof(Tur)`**: Bir nesneye değil, doğrudan bir türe dair bilgiyi verir.

```csharp
object[] seyler = [new Oyuncu("Ayşe"), new Kaleci("Mert"), "metin", 42];

foreach (var sey in seyler)
    Console.WriteLine($"{sey.GetType().Name,-8} Oyuncu örneği mi? {sey is Oyuncu}");

Console.WriteLine(typeof(Kaleci).BaseType);

class Oyuncu(string ad)
{
    public string Ad { get; } = ad;
}

class Kaleci(string ad) : Oyuncu(ad);
```

```text
Oyuncu   Oyuncu örneği mi? True
Kaleci   Oyuncu örneği mi? True
String   Oyuncu örneği mi? False
Int32    Oyuncu örneği mi? False
Oyuncu
```

Programı adım adım okuyalım:

- `object[] seyler` bir **dizi**dir (**array**) ve elemanlarının türü `object`'tir. Her şey bir `object` olduğu için dizi bir oyuncuyu, bir kaleciyi, bir metni ve bir sayıyı birlikte tutabildi.
- `class Kaleci(string ad) : Oyuncu(ad);` satırı, `Kaleci`'nin `Oyuncu`'dan türediğini söyler. Gövdesi boş olduğu için süslü parantezler yerine noktalı virgül yazıldı (C# 12 ve sonrası).
- Döngüde `sey` değişkeninin derleyicinin gördüğü türü her seferinde `object`'tir. Ama `sey.GetType()` her seferinde nesnenin **gerçek** türünü verdi: `Oyuncu`, `Kaleci`, `String`, `Int32`. Microsoft'un belgeleri bu ayrımı derleme anı türü (**compile-time type**) ve çalışma anı türü (**run-time type**) olarak adlandırır.
- `{...,-8}` biçimi, metni 8 karakterlik bir alana sola dayalı yazar; çıktının hizalı görünmesi bundandır.
- `sey is Oyuncu` kalecide de `True` döndü. Kaleci, `Oyuncu`'nun da bir örneğidir. Metin ve sayı ise değildir.
- `typeof(Kaleci).BaseType`, `Kaleci`'nin hangi sınıftan türediğini sorar: `Oyuncu`.

::: tip Akılda tutun
`GetType()` nesnenin tam olarak hangi sınıftan üretildiğini söyler. `is` ise "bu nesne bu türün bir örneği olarak kullanılabilir mi?" sorusunu cevaplar ve türetilmiş sınıfları da kapsar.
:::

`is` ile tür sorgulamak güçlü bir araçtır, ama bir programda sık sık "bu hangi sınıf?" diye sormak çoğu zaman bir tasarım eksikliğinin işaretidir. Her türe göre farklı iş yapmanın nesne yönelimli yolu, işi nesnenin kendisine yaptırmaktır. Bu, çok biçimlilik bölümünün konusudur.

## Örnek üyesi mi, statik üye mi?

[Sınıf tabanlı programlama](../01-introduction/class-based-programming) sayfasında bir sınıfın üyelerinin ikiye ayrıldığını gördünüz: Her örnekte ayrı bulunan **örnek üyeleri** ve sınıfa ait, tek kopyası olan **statik üyeler**. Bu ayrım, "örnek" sözcüğünün en sık geçtiği yerdir ve derleyici iki yöndeki karışıklığı da reddeder:

```csharp
var oyuncu = new Oyuncu("Ayşe");
Console.WriteLine(Oyuncu.Ad);
Console.WriteLine(oyuncu.ToplamOyuncu);

class Oyuncu
{
    public static int ToplamOyuncu { get; private set; }

    public string Ad { get; }

    public Oyuncu(string ad)
    {
        Ad = ad;
        ToplamOyuncu++;
    }
}
```

```text
error CS0120: An object reference is required for the non-static field, method, or property 'Oyuncu.Ad'
error CS0176: Member 'Oyuncu.ToplamOyuncu' cannot be accessed with an instance reference; qualify it with a type name instead
```

- **`CS0120`**: `Oyuncu.Ad` yazdınız, yani "Oyuncu sınıfının adı" diye sordunuz. Ama `Ad` bir örnek üyesidir: Her oyuncunun ayrı bir adı vardır ve sınıfın kendisinin adı yoktur. Derleyici "bir nesne referansı gerekiyor" der: Hangi oyuncunun adını istediğinizi söylemelisiniz, örneğin `oyuncu.Ad`.
- **`CS0176`**: `oyuncu.ToplamOyuncu` yazdınız, yani "bu oyuncunun toplam oyuncu sayısı" diye sordunuz. Ama `ToplamOyuncu` statiktir, bir oyuncuya değil sınıfa aittir. Derleyici "tür adıyla yazın" der: `Oyuncu.ToplamOyuncu`.

Kural kısaca şudur: Örnek üyelerine bir örnekle, statik üyelere sınıfın adıyla ulaşılır. C# bu konuda bazı dillerden katıdır. Java, örneğin, `o.toplamOyuncu` gibi bir nesne üzerinden statik alana erişmeye izin verir; JDK 21 ile denediğimizde bu satır hatasız derlenip çalıştı. C#'ın bu katılığı, bir değerin tek bir nesneye mi yoksa bütün nesnelere mi ait olduğunu kodu okuyan herkes için görünür kılar.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| örnek | instance | Bir sınıftan üretilmiş nesne; sınıfıyla ilişkisi içinde anılır. |
| örneğidir ilişkisi | instance of | Bir nesne ile onu tanımlayan sınıf arasındaki ilişki. |
| örnek üyesi | instance member | Her örnekte ayrı bulunan alan, özellik ya da metot. |
| statik üye | static member | Sınıfın kendisine ait, tek kopyası olan üye. |
| `this` | this | Örnek metodunun içinde, çağrıyı alan örneği gösteren sözcük. |
| gölgeleme | shadowing | Daha yakın kapsamdaki bir adın, aynı adlı daha uzaktaki öğeyi gizlemesi. |
| derleme anı türü | compile-time type | Bir değişkenin kaynak kodda bildirilen ya da çıkarılan türü. |
| çalışma anı türü | run-time type | Değişkenin gösterdiği nesnenin gerçek türü. |
| dizi | array | Aynı türden elemanları sıralı tutan, boyutu sabit koleksiyon. |
| kalıtım | inheritance | Bir sınıfın başka bir sınıfın üyelerini devralması. |

## Özet

::: tip Özet
- Örnek, bir sınıftan üretilmiş nesnedir. "Nesne" şeyin kendisini, "örnek" onun sınıfıyla ilişkisini vurgular.
- Türkçede "örnek" hem "example" hem "instance" anlamına gelir; OOP metinlerinde bağlamdan hangisi olduğunu okuyun.
- Her `new` yeni bir örnek üretir; atama yeni örnek üretmez, aynı örneğe ikinci bir yol açar.
- Türetilmiş bir sınıfın örneği, taban sınıfın da örneğidir.
- Metotların kodu sınıfta bir kez bulunur; her örnekte ayrı olan alanların değerleridir. Metot, çağrıyı alan örneği `this` ile bilir.
- C#'ta `private` erişim sınıfa göredir: Bir sınıfın metotları, o sınıfın her örneğinin özel alanlarını okuyabilir.
- `GetType()` nesnenin gerçek türünü, `is` bir türün örneği olarak kullanılıp kullanılamayacağını, `typeof` bir türün bilgisini verir.
- Örnek üyelerine bir örnekle, statik üyelere sınıf adıyla ulaşılır; karıştırmak `CS0120` ya da `CS0176` hatası verir.
:::

## Kaynaklar

- [Microsoft Learn: C# classes](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/classes)
- [Microsoft Learn: Objects, create instances of types](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/objects)
- [Microsoft Learn: The C# type system](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/)
- [Microsoft Learn: Access Modifiers (C# Programming Guide)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/access-modifiers)
