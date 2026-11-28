---
title: Kimlik (Identity)
description: Bir nesneyi diğerlerinden ayıran kimlik, kimliğin durumdan bağımsız olması, aynılık ile eşitlik farkı, C#'ta ReferenceEquals, == ve Equals'ın class, struct, string ve record için davranışı, varlıklar ve değer nesneleri, Equals ve GetHashCode'u ezmek, kimlik ve eşitlikle ilgili tuzaklar.
---

# Kimlik (Identity)

İki ikiz kardeş aynı boyda, aynı kiloda olabilir, aynı kıyafeti giyebilir; yine de iki ayrı insandır. Biri saçını kestirdiğinde de aynı kişi olmaya devam eder. Nesnelerde de durum böyledir. Bir nesneyi bütün diğer nesnelerden ayıran ve durumu değişse bile onu "o nesne" yapan özelliğe kimlik (**identity**) denir.

[Nesne yönelimli programlama](../01-introduction/object-oriented-programming) konusunda kimlik ile eşitliğin farkına kısaca baktınız ve sıradan bir sınıfta `==` operatörünün kimliği karşılaştırdığını gördünüz. Bu sayfa konuyu derinleştiriyor: C#'ın farklı tiplerde "eşit" sözcüğünü nasıl yorumladığını, hangi nesneler için kimliğin, hangileri için değerlerin önemli olduğunu ve bu kararı yanlış vermenin hangi hatalara yol açtığını göreceksiniz.

::: info Bu konuda
- Kimlik nedir ve neden durumdan bağımsızdır?
- Aynılık ve eşitlik: iki farklı soru
- C#'ta `ReferenceEquals`, `==` ve `Equals`; `class`, `struct`, `string` ve `record` farkları
- Varlıklar ve değer nesneleri
- Eşitliği kendiniz tanımlamak: `Equals` ve `GetHashCode`
- Kimlik ve eşitlikle ilgili tuzaklar
:::

## Kimlik durumdan bağımsızdır

Bir okuldaki öğrencileri modelleyelim. Aşağıdaki program aynı bilgilerle iki öğrenci nesnesi oluşturuyor ve birine ikinci bir değişkenden ulaşıyor:

```csharp
var ayse = new Ogrenci(101, "Ayşe");
var ayniAyse = ayse;
var ikizi = new Ogrenci(101, "Ayşe");

Console.WriteLine(ReferenceEquals(ayse, ayniAyse));
Console.WriteLine(ReferenceEquals(ayse, ikizi));
Console.WriteLine(ayse == ikizi);
Console.WriteLine(ayse.Equals(ikizi));

ayniAyse.Ad = "Ayşe Nur";
Console.WriteLine(ayse.Ad);
Console.WriteLine(ReferenceEquals(ayse, ayniAyse));

class Ogrenci(int no, string ad)
{
    public int No { get; } = no;
    public string Ad { get; set; } = ad;
}
```

```text
True
False
False
False
Ayşe Nur
True
```

Satır satır bakalım:

- `ayse` ve `ikizi` iki ayrı `new` ile oluşturuldu. Numaraları da adları da aynı, ama bellekte iki ayrı nesne var. `ReferenceEquals(ayse, ikizi)` bu yüzden `False` döner.
- `var ayniAyse = ayse;` yeni bir nesne oluşturmaz; ikinci değişken aynı nesneyi gösterir. `ReferenceEquals(ayse, ayniAyse)` `True` döner. Bir değişkenin nesnenin kendisini değil, ona giden bir referansı tuttuğu [Referans](./reference) konusunda ayrıntılı anlatılıyor.
- Sıradan bir sınıf için `==` ve `Equals` da kimliği karşılaştırır. Değerleri tıpatıp aynı olan `ayse` ve `ikizi` bu yüzden "eşit değil" sayılır.
- `ayniAyse.Ad` değiştirildiğinde `ayse.Ad` da değişti, çünkü değişen tek bir nesne var. Nesnenin durumu değişti, ama kimliği değişmedi: `ReferenceEquals(ayse, ayniAyse)` hala `True`.

<OopIdentityEqualityDiagram />

Bu örnekten çıkan sonuç şudur: Kimlik, nesnenin değerlerinden gelmez. İki nesnenin bütün alanları aynı olabilir ve yine iki ayrı nesne olabilirler. Bir nesnenin bütün alanları değişebilir ve yine aynı nesne olabilir. [Durum](./state) zamanla değişen fotoğraftır; kimlik ise o fotoğrafların hepsinin aynı nesneye ait olduğunu söyleyen şeydir.

C#'ta kimliği, nesnenin bellekte ayrı bir nesne olarak var olması sağlar. Programcı nesnenin bellekteki adresini görmez ve onunla doğrudan çalışmaz; yalnızca iki referansın aynı nesneyi gösterip göstermediğini sorabilir.

::: tip Akılda tutun
Kimlik "bu, o mu?" sorusudur, eşitlik "bunlar aynı değerde mi?" sorusudur. İki ayrı nesne eşit olabilir; aynı nesne ise zaman içinde farklı değerler taşıyabilir.
:::

## Aynılık ve eşitlik

Bu iki soruya ayrı adlar vermek işleri kolaylaştırır:

- **Aynılık** ya da **referans eşitliği** (**reference equality**): İki değişken bellekteki aynı nesneyi mi gösteriyor? Microsoft'un belgesi bu duruma kimlik (**identity**) de der.
- **Değer eşitliği** (**value equality**): İki nesnenin taşıdığı veriler aynı mı?

C#'ta her tip bu iki sorudan birini varsayılan cevap olarak seçer. Microsoft'un belgesine göre genel kural şudur: Değer tipleri (sayılar, `struct`'lar) çoğunlukla verilerini, referans tipleri (`class`'lar) çoğunlukla kimliklerini karşılaştırır. Tipi yazan bu varsayılanı değiştirebilir; `string` ve `record` bunun en bilinen örnekleridir:

```csharp
string a = "kitap";
string b = string.Concat("ki", "tap");

Console.WriteLine(a == b);
Console.WriteLine(ReferenceEquals(a, b));

var p1 = new Nokta(3, 4);
var p2 = new Nokta(3, 4);
Console.WriteLine(p1.Equals(p2));
Console.WriteLine(ReferenceEquals(p1, p1));

var r1 = new Renk(255, 0, 0);
var r2 = new Renk(255, 0, 0);
Console.WriteLine(r1 == r2);
Console.WriteLine(ReferenceEquals(r1, r2));

struct Nokta(int x, int y)
{
    public int X { get; } = x;
    public int Y { get; } = y;
}

record Renk(byte K, byte Y, byte M);
```

```text
True
False
True
False
True
False
```

- **`string`** bir sınıftır, ama `==` operatörü ve `Equals` metodu içeriği karşılaştırır. `a` ile `b` bellekte iki ayrı metin nesnesidir (`ReferenceEquals` `False`), ama ikisi de "kitap" olduğu için `a == b` `True` döner.
- **`struct`** bir değer tipidir. `Nokta` için `Equals`, alanların değerlerini karşılaştırır ve `True` döner. Sıradan bir `struct`'ta `==` operatörü ise siz tanımlamadıkça hiç yoktur; `p1 == p2` yazmak derlenmez.
- `ReferenceEquals(p1, p1)` bir nesneyi kendisiyle karşılaştırdığı halde `False` döndü. Bu bir hata değildir: Belgeye göre değer tipleri `ReferenceEquals`'a verilirken her biri ayrı bir nesnenin içine kopyalanır (bu işleme **kutulama**, **boxing** denir) ve iki kopya hiçbir zaman aynı nesne değildir. Değer tiplerinin kimliği yoktur; yalnızca değerleri vardır.
- **`record`** (C# 9) bir referans tipidir, ama derleyici onun için değerleri karşılaştıran `Equals`, `==` ve `!=` üretir. `r1 == r2` `True`, `ReferenceEquals(r1, r2)` ise `False` döner: iki ayrı nesne, aynı değer.

| Tip | `==` neyi karşılaştırır? | `Equals` neyi karşılaştırır? | `ReferenceEquals` |
| --- | --- | --- | --- |
| Sıradan `class` | Kimliği | Kimliği | Kimliği |
| `string` | İçeriği | İçeriği | Kimliği |
| `record` | Değerleri | Değerleri | Kimliği |
| Sıradan `struct` | Tanımlı değil | Değerleri | Her zaman `False` |

`ReferenceEquals` tablonun tek değişmeyen sütunudur. Belgeye göre bir tip `Equals`'ı ya da `==`'yi nasıl değiştirirse değiştirsin, `ReferenceEquals` her zaman kimliği sınar. "Bu iki değişken gerçekten aynı nesneyi mi gösteriyor?" sorusunun kesin cevabı için onu kullanın.

## Varlıklar ve değer nesneleri

Peki kendi tipleriniz hangi eşitliği kullanmalı? Bu bir dil sorusu değil, bir tasarım sorusudur ve cevabı tipin neyi temsil ettiğine bağlıdır. Martin Fowler, Eric Evans'ın *Domain-Driven Design* kitabındaki ayrıma dayanarak nesneleri iki gruba ayırır:

- **Varlık** (**entity**): Zaman içinde yaşayan ve değişen, ama hep "aynı şey" olarak kalan nesneler. Bir müşteri adını, adresini, telefonunu değiştirebilir; yine aynı müşteridir. İki müşterinin adı aynı olabilir; yine iki ayrı müşteridir. Varlıklar için kimlik önemlidir.
- **Değer nesnesi** (**value object**): Yalnızca taşıdığı değerle anlam kazanan nesneler. 100 Türk lirası, hangi nesnede durursa dursun 100 Türk lirasıdır. (41,01; 28,97) koordinatı da öyle. Değer nesneleri değerleri aynıysa eşittir.

Fowler ayrıca bir kavramın varlık mı yoksa değer mi olduğunun bağlama göre değişebileceğini not eder. Örneğin bir kargo uygulamasında adres bir değerdir; bir tapu sicili uygulamasında ise kendi kimliği olan bir varlık olabilir.

<OopIdentityEntityValueDiagram />

C#'ta bu ayrımın karşılığı kabaca şöyledir:

- **Değer nesneleri** için `record` kullanın. Microsoft'un belgesi, asıl amacı veri taşımak olan ve eşitliği değerlerine göre belirlenmesi gereken tipler için `record`'u önerir. Fowler da değer nesnelerinin değişmez olmasını önerir; parantezle yazılan kayıtlar bunu kendiliğinden sağlar.
- **Varlıklar** için sıradan bir `class` kullanın. Belge, eşitlik davranışı olarak kimliğe ihtiyaç duyduğunuzda sıradan sınıfı önerir. Ayrıca Entity Framework Core gibi veritabanı kütüphanelerinin varlıkları izlemek için referans eşitliğine dayandığını ve bu yüzden onlar için `record` kullanılmaması gerektiğini belirtir.

## Kimliği bir alanla temsil etmek

Bellekteki nesne, kimliğini yalnızca program çalışırken taşır. Ama bir müşteri veritabanında yıllarca yaşar. Program her açıldığında aynı müşteri için yeni bir nesne oluşturulur ve bu, bir önceki çalıştırmadaki nesneyle aynı nesne değildir. Bu yüzden varlıklar, kimliklerini genellikle bir **kimlik alanıyla** (**identifier**) taşır: müşteri numarası, sipariş numarası, T.C. kimlik numarası.

İki ayrı nesnenin aynı müşteriyi temsil ettiğini söylemek isterseniz, eşitliği bu alana göre tanımlayabilirsiniz. Bunun için .NET'in her nesnede bulunan iki metodunu ezersiniz (**override**):

```csharp
var kayit = new Musteri(7, "Ayşe Yılmaz");
var guncel = new Musteri(7, "Ayşe Kaya");

Console.WriteLine(kayit.Equals(guncel));
Console.WriteLine(kayit == guncel);

var kume = new HashSet<Musteri> { kayit, guncel };
Console.WriteLine(kume.Count);

class Musteri(int id, string ad)
{
    public int Id { get; } = id;
    public string Ad { get; set; } = ad;

    public override bool Equals(object? obj) => obj is Musteri diger && diger.Id == Id;

    public override int GetHashCode() => Id.GetHashCode();
}
```

```text
True
False
1
```

- `Equals`, iki müşteriyi `Id`'leri aynıysa eşit sayar. Adları farklı olsa da `kayit.Equals(guncel)` `True` döner: Bunlar aynı müşterinin, biri eski biri yeni iki kaydıdır.
- `GetHashCode`, `HashSet` ve `Dictionary` gibi koleksiyonların nesneleri hızlıca bulmak için kullandığı sayıyı üretir. Microsoft'un belgesindeki kural şudur: İki nesne eşitse karma kodları (**hash code**) da eşit olmak zorundadır. `Equals`'ı ezip `GetHashCode`'u ezmezseniz bu kural bozulur ve koleksiyonlar yanlış çalışır. Bu yüzden ikisi her zaman birlikte ezilir.
- `HashSet` tekrarları tutmayan bir kümedir. İki müşteri eşit sayıldığı için kümeye yalnızca biri girdi; `kume.Count` 1 oldu.
- `kayit == guncel` ise hala `False`! Aşağıdaki uyarı bunun nedenini anlatıyor.

::: warning `Equals`'ı ezmek `==`'yi değiştirmez
Bir sınıfta `Equals`'ı ezdiğinizde `==` operatörü kendiliğinden değişmez; sıradan sınıflarda o hala kimliği karşılaştırır. Aynı sınıfta `a.Equals(b)` `True`, `a == b` `False` dönebilir ve bu, okuyan herkesi şaşırtır. `==`'yi de değiştirmek isterseniz `operator ==` ve `operator !=` tanımlamanız gerekir. Microsoft'un belgesi bugün eşitliği elle yazmanın nadir olduğunu söyler: Değer eşitliği istiyorsanız tipi `record` yapın, derleyici hepsini tutarlı biçimde üretir. Varlıklarda ise karşılaştırmayı açıkça yazmak (`a.Id == b.Id`) çoğu zaman en anlaşılır yoldur.
:::

## Kimlik ve eşitlik tuzakları

### Kümedeyken değişen anahtar

Bir nesnenin karma kodu, eşitliğe katılan alanlardan hesaplanır. O alanlar nesne bir `HashSet`'in ya da bir `Dictionary` anahtarının içindeyken değişirse, koleksiyon nesneyi artık bulamaz:

```csharp
var kume = new HashSet<Etiket>();
var etiket = new Etiket { Ad = "acil" };
kume.Add(etiket);

Console.WriteLine(kume.Contains(etiket));

etiket.Ad = "normal";
Console.WriteLine(kume.Contains(etiket));
Console.WriteLine(kume.Count);

record Etiket
{
    public string Ad { get; set; } = "";
}
```

```text
True
False
1
```

`Etiket` bir `record` olduğu için eşitliği ve karma kodu `Ad`'dan hesaplanır. Etiket, `"acil"` adının karma koduyla kümenin bir bölmesine yerleştirildi. Ad değişince karma kodu da değişti; `Contains` artık başka bir bölmeye bakıyor ve nesneyi bulamıyor. Nesne hala kümenin içinde (`Count` 1), ama ona hiçbir yoldan ulaşılamıyor.

::: warning Eşitliğe katılan alanlar değişmemeli
Bir nesneyi küme ya da sözlük anahtarı olarak kullanacaksanız, eşitliğe ve karma koda katılan alanları değişmez yapın. Bu, değer nesnelerinin değişmez olması için iyi bir nedendir. Varlıklarda ise eşitliği yalnızca hiç değişmeyen kimlik alanına (`Id`) bağlamak bu sorunu ortadan kaldırır; `Musteri` örneğinde `Ad` değişse bile `GetHashCode` değişmez.
:::

### `object` olarak saklanan nesnede `==`

Bir sınıfa `operator ==` tanımlamak bile her durumda yetmez. Operatörün hangi sürümünün çalışacağına derleyici, değişkenin **tanımlandığı tipe** bakarak karar verir:

```csharp
var a = new Para(100m, "TRY");
var b = new Para(100m, "TRY");

Console.WriteLine(a == b);

object oa = a;
object ob = b;
Console.WriteLine(oa == ob);
Console.WriteLine(oa.Equals(ob));

class Para(decimal tutar, string birim)
{
    public decimal Tutar { get; } = tutar;
    public string Birim { get; } = birim;

    public override bool Equals(object? obj) => obj is Para p && p.Tutar == Tutar && p.Birim == Birim;
    public override int GetHashCode() => HashCode.Combine(Tutar, Birim);

    public static bool operator ==(Para? x, Para? y) => Equals(x, y);
    public static bool operator !=(Para? x, Para? y) => !Equals(x, y);
}
```

```text
True
False
True
```

`a == b` için derleyici `Para`'nın kendi operatörünü seçti ve değerler karşılaştırıldı. Aynı iki nesne `object` tipinde değişkenlerde durduğunda ise derleyici `object`'in `==`'sini seçti; o da kimliği karşılaştırdı ve `False` döndü. `Equals` ise bir sanal metottur (**virtual method**): Hangi sürümün çalışacağına değişkenin tipine değil, nesnenin gerçek tipine bakılarak program çalışırken karar verilir; bu yüzden `oa.Equals(ob)` `True` döndü. Microsoft'un belgesi aynı durumu arayüz tipindeki değişkenler için de not eder. Nesneleri `object` ya da bir arayüz tipiyle taşıyan genel amaçlı kodda değer eşitliği için `==` yerine `Equals` kullanın.

### İçinde liste taşıyan kayıt

`record` eşitliği her alanı kendi `Equals`'ıyla karşılaştırır. Alan bir liste ya da diziyse, listeler kimlikle karşılaştırılır:

```csharp
var liste1 = new CalmaListesi("Sabah", ["Şarkı A", "Şarkı B"]);
var liste2 = new CalmaListesi("Sabah", ["Şarkı A", "Şarkı B"]);

Console.WriteLine(liste1 == liste2);
Console.WriteLine(liste1.Parcalar.SequenceEqual(liste2.Parcalar));

record CalmaListesi(string Ad, List<string> Parcalar);
```

```text
False
True
```

İki çalma listesinin adı da şarkıları da aynı, ama `liste1 == liste2` `False`. Her kaydın içinde ayrı bir `List` nesnesi var ve `List` sıradan bir sınıf olduğu için kimliğiyle karşılaştırılıyor. İçerikleri karşılaştırmak için LINQ'in `SequenceEqual` metodunu ayrıca çağırmak gerekir. Microsoft'un belgesi bu durumu açıkça anlatır ve bu tür kayıtlar için eşitliği kendiniz tanımlamanızı ya da içeriği karşılaştıran bir koleksiyon tipi kullanmanızı önerir.

::: tip Akılda tutun
Her tip için önce şu soruyu cevaplayın: "Bu nesne bir varlık mı, bir değer mi?" Varlıksa sıradan bir `class` ve gerekiyorsa bir `Id`; değerse değişmez bir `record`. Kimliği kesin olarak sınamak gerektiğinde `ReferenceEquals` kullanın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| kimlik | identity | Bir nesneyi diğerlerinden ayıran ve durumu değişse de koruduğu özellik. |
| aynılık, referans eşitliği | reference equality | İki değişkenin bellekteki aynı nesneyi göstermesi. |
| değer eşitliği | value equality | İki nesnenin taşıdığı verilerin aynı olması. |
| varlık | entity | Kimliği önemli olan, zaman içinde değişen ama hep aynı kalan nesne. |
| değer nesnesi | value object | Yalnızca değeriyle anlam kazanan, değerleri aynıysa eşit sayılan nesne. |
| kimlik alanı | identifier | Bir varlığın kimliğini program dışında da taşıyan alan: müşteri numarası gibi. |
| karma kodu | hash code | Koleksiyonların nesneleri hızlı bulmak için kullandığı, eşitlikle tutarlı sayı. |
| ezmek | override | Üst tipten gelen bir metodu kendi sürümüyle değiştirmek. |
| kutulama | boxing | Bir değer tipinin bir nesnenin içine kopyalanması. |
| sanal metot | virtual method | Hangi sürümün çalışacağına nesnenin gerçek tipine bakılarak karar verilen metot. |

## Özet

::: tip Özet
- Kimlik, bir nesneyi diğerlerinden ayırır ve durumundan bağımsızdır: Aynı değerli iki nesne ayrı nesnelerdir, değeri değişen bir nesne aynı nesne kalır.
- Aynılık (referans eşitliği) "bu, o mu?" sorusudur; değer eşitliği "değerleri aynı mı?" sorusudur.
- Sıradan bir `class`'ta `==` ve `Equals` kimliği karşılaştırır. `string` ve `record` değerleri karşılaştırır. `struct`'ın `Equals`'ı değerlere bakar, `==`'si siz tanımlamadıkça yoktur.
- `ReferenceEquals` her zaman kimliği sınar; değer tipleri için her zaman `False` döner.
- Varlıklar (müşteri, sipariş) için kimlik, değer nesneleri (para, konum) için değerler önemlidir. Değerler için değişmez `record`, varlıklar için sıradan `class` kullanın.
- `Equals`'ı ezerseniz `GetHashCode`'u da ezin; `==` kendiliğinden değişmez. Küme ve sözlük anahtarlarında eşitliğe katılan alanlar değişmemelidir.
:::

## Kaynaklar

- [Microsoft Learn: C# Equality comparisons](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/expressions/equality)
- [Microsoft Learn: C# record types](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/records)
- [Microsoft Learn: Overview of methods (C#)](https://learn.microsoft.com/en-us/dotnet/csharp/methods)
- [Martin Fowler: Value Object](https://martinfowler.com/bliki/ValueObject.html)
