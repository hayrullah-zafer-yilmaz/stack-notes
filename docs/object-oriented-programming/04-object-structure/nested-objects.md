---
title: İç içe nesneler (Nested Objects)
description: Başka nesneleri taşıyan nesneler; nesne çizgesi, iç içe nesne başlatıcıları ve new olmadan yazılan başlatıcının tuzağı, null koşullu operatörle güvenli gezinme, uzun erişim zincirleri ve Demeter yasası, iç içe değişmez nesneleri with, yayma sözdizimi ve dataclasses.replace ile güncellemek, iç içe nesneleri yazdırmak, JSON, eşitlik, kopyalama ve döngüler.
---

# İç içe nesneler (Nested Objects)

Bir siparişin bir müşterisi, müşterinin bir adresi, adresin bir şehri vardır. Bir nesnenin özelliği başka bir nesneyi gösterdiğinde nesneler iç içe geçer. Bu sayfa iç içe nesnelerle yapılan günlük işleri ele alır: onları tek ifadede kurmak, içlerinde güvenle gezinmek, değişmez olanları güncellemek ve ekrana yazdırmak.

Bir nesnenin başka nesnelere sahip olması, yani sahip olma (**has-a**) ilişkisi ve parçanın kime ait olduğu sorusu [Nesne bileşimi](../02-core-concepts/object-composition) konusunda anlatıldı. Burada o tasarım sorusuna girmeden, iç içe nesnelerin çalışma anındaki davranışına bakacağız.

::: info Bu konuda
- İç içe nesne ve nesne çizgesi
- İç içe nesne başlatıcılar: `new` ile ve `new` olmadan
- Zincir boyunca güvenli gezinme: `?.`, `??` ve boş olabilen referans uyarıları
- Uzun erişim zincirleri ve Demeter yasası
- İç içe değişmez nesneleri güncellemek: iç içe `with`, JavaScript'te yayma, Python'da `dataclasses.replace`
- İç içe nesneleri yazdırmak ve JSON'a çevirmek
- İç içe nesnelerde eşitlik, kopyalama ve döngüler
:::

::: info İç içe nesne, iç içe sınıf değildir
İç içe sınıf (**nested class**), bir sınıfın **tanımının** başka bir sınıfın içine yazılmasıdır; derleme anındaki bir düzenlemedir ve [İç içe sınıf ve iç sınıf](../03-class-structure/nested-class) sayfasında anlatıldı. İç içe nesne ise çalışma anındaki bir durumdur: Bir nesnenin alanı başka bir nesneye referans tutar. Bu sayfadaki `Siparis`, `Musteri` ve `Adres` sınıflarının hiçbiri birbirinin içinde tanımlanmadı; yalnızca nesneleri birbirini gösteriyor.
:::

## Nesnenin içinde nesne

Bir nesnenin alanı bir sayı ya da metin tutabildiği gibi, başka bir nesneye referans da tutabilir. [Referans](../02-core-concepts/reference) konusunda gördüğünüz gibi bu alanın içinde nesnenin kendisi değil, onun yeri yazar. Nesneler böylece birbirine bağlanır. Birbirine referanslarla bağlı nesnelerin oluşturduğu yapıya nesne çizgesi (**object graph**) denir: Her nesne bir düğüm, her referans bir kenardır.

Bir sipariş, müşterisi, müşterinin adresi ve sipariş kalemleriyle birlikte şöyle bir çizge oluşturur:

<OopNestedObjectsGraphDiagram />

Şekildeki her nesnenin tek bir sahibi var, bu yüzden çizge bir ağaç gibi görünüyor. Her zaman öyle olmaz: İki sipariş aynı müşteri nesnesini paylaşabilir ya da bir çalışan kendi departmanını, departman da yöneticisi olarak o çalışanı gösterebilir. Paylaşılan parçalar ve döngüler, kopyalama ve yazdırma gibi işlemleri zorlaştırır; sayfanın sonunda bu konulara döneceğiz.

## İç içe nesne başlatıcılar

[Nesne başlatma](../02-core-concepts/object-initialization#nesne-baslatıcılar) konusunda nesne başlatıcıyı (**object initializer**, C# 3.0) gördünüz: `new` ifadesinin ardından süslü parantezler içinde özelliklere değer verilir. Nesne başlatıcılar iç içe yazılabilir. Yukarıdaki çizgenin tamamı tek bir ifadeyle kurulabilir:

```csharp
var siparis = new Siparis
{
    No = "S-1001",
    Musteri = new Musteri
    {
        Ad = "Ayşe",
        Adres = new Adres { Sehir = "İzmir", PostaKodu = "35210" }
    },
    Kalemler = { new Kalem("Defter", 2), new Kalem("Kalem", 5) }
};

Console.WriteLine($"{siparis.No}: {siparis.Musteri.Ad}, {siparis.Musteri.Adres.Sehir}");
Console.WriteLine($"Kalem sayısı: {siparis.Kalemler.Count}");

class Siparis
{
    public string No { get; set; } = "";
    public Musteri Musteri { get; set; } = new();
    public List<Kalem> Kalemler { get; } = [];
}

class Musteri
{
    public string Ad { get; set; } = "";
    public Adres Adres { get; set; } = new();
}

class Adres
{
    public string Sehir { get; set; } = "";
    public string PostaKodu { get; set; } = "";
}

record Kalem(string Urun, int Adet);
```

```text
S-1001: Ayşe, İzmir
Kalem sayısı: 2
```

İç içe başlatıcı bir dizi atamadır. Önce dıştaki `Siparis` kurulur, sonra satırlar yukarıdan aşağı işlenir. `Musteri = new Musteri { ... }` satırında müşteri kurulur, kendi başlatıcısı (içindeki adres dahil) tamamlanır ve ancak ondan sonra siparişin `Musteri` özelliğine atanır. Yapıcılara ve `set` erişimcilerine birer `Console.WriteLine` ekleyerek bu sırayı kendiniz izleyebilirsiniz: Nesneler dıştan içe kurulur, içten dışa atanır.

Gözden kaçan bir ayrıntı da var. `Siparis` sınıfı `Musteri` özelliğini `= new()` ile zaten dolduruyordu, `Musteri` de `Adres`'i. Nesne başlatıcı bu varsayılan nesneleri hiç kullanmadı: Yenilerini kurup eskilerinin yerine koydu.

`Kalemler = { ... }` satırı ise farklı çalışır. Önünde `new` olmadığı için yeni bir liste atanmaz; var olan listeye iki kez `Add` çağrılır. Bu biçim [Nesne başlatma](../02-core-concepts/object-initialization#nesne-baslatıcılar) konusunda koleksiyonlar için anlatıldı. Aynı biçim, koleksiyon olmayan iç içe nesneler için de vardır.

### `new` olmadan: var olan nesneyi doldurmak

Microsoft'un nesne başlatıcı belgesi, `Ozellik = { ... }` biçiminin iç içe nesnelerde de kullanılabildiğini söyler: Bu yazım var olan iç içe nesnenin üyelerini ayarlar, yeni bir nesne kurmaz. Bu yüzden `set` erişimcisi olmayan özelliklerle de çalışır:

```csharp
var musteri = new Musteri
{
    Ad = "Ayşe",
    Adres = { Sehir = "İzmir" }
};

Console.WriteLine($"{musteri.Ad}, {musteri.Adres.Sehir}, {musteri.Adres.Ulke}");

class Musteri
{
    public string Ad { get; set; } = "";
    public Adres Adres { get; } = new() { Ulke = "Türkiye" };
}

class Adres
{
    public string Sehir { get; set; } = "";
    public string Ulke { get; set; } = "";
}
```

```text
Ayşe, İzmir, Türkiye
```

`Adres` özelliğinin yalnızca `get`'i var; `Adres = new Adres { ... }` yazsaydınız derlenmezdi. `Adres = { Sehir = "İzmir" }` ise özelliği yalnızca okudu ve gelen nesnenin `Sehir`'ini ayarladı. Sınıfın kendi verdiği `Ulke = "Türkiye"` değeri de korundu, çünkü nesne değişmedi, yalnızca dolduruldu. `new` ile yazılan biçimde bu değer kaybolurdu: Yeni nesnenin `Ulke`'si boş kalırdı.

<OopNestedObjectsInitializerFormsDiagram />

### Nesne yoksa: `NullReferenceException`

`new` olmadan yazılan biçim, özelliğin gösterdiği nesnenin var olduğunu varsayar. Aynı programda `Musteri` sınıfının `Adres` özelliğini `public Adres? Adres { get; set; }` olarak değiştirin; sınıf artık adres nesnesini kendisi kurmasın:

```text
warning CS8670: Object or collection initializer implicitly dereferences possibly null member 'Musteri.Adres'.
warning CS8602: Dereference of a possibly null reference.
Unhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.
```

Derleyici önce iki uyarı verdi. CS8670, başlatıcının `null` olabilecek bir üyenin içine "gizlice" girdiğini söylüyor; CS8602 de `Console.WriteLine` satırındaki `musteri.Adres.Sehir` için. Uyarılar derlemeyi durdurmadı ve program çalışınca `NullReferenceException` ile çöktü. Başlatıcıda hiçbir nokta yazılmadığı için bu hatanın nedenini ilk seferde bulmak zordur. `Adres = { Sehir = "İzmir" }` satırının gerçek anlamı `musteri.Adres.Sehir = "İzmir"`'dir ve `musteri.Adres` `null`'dır.

::: tip Akılda tutun
`Ozellik = new Tur { ... }` yeni bir nesne kurar ve özelliğe atar. `Ozellik = { ... }` var olan nesneyi doldurur. İkincisini yalnızca o nesnenin her zaman var olduğunu sınıfın kendisi garanti ediyorsa kullanın; en güvenlisi özelliği `{ get; } = new()` ile yazmaktır.
:::

## Zincir boyunca güvenli gezinme

İç içe nesnelerde bir değere ulaşmak için birkaç nokta yan yana yazılır: `siparis.Musteri.Adres.Sehir`. Zincirin herhangi bir halkası `null` olabiliyorsa, her nokta bir `NullReferenceException` adayıdır. C# 6 (2015) ile gelen null koşullu operatör (**null-conditional operator**) `?.`, sol tarafı `null` ise üyeye erişmez ve sonucu `null` yapar. `??` operatörü de `null` sonuca bir yedek değer verir:

```csharp
Siparis[] siparisler =
[
    new("S-1", new Musteri("Ayşe", new Adres("İzmir"))),
    new("S-2", new Musteri("Mert", null)),
    new("S-3", null)
];

foreach (var s in siparisler)
{
    string sehir = s.Musteri?.Adres?.Sehir ?? "(şehir yok)";
    Console.WriteLine($"{s.No}: {sehir}");
}

foreach (var s in siparisler)
    Console.WriteLine($"{s.No}: {s.Musteri.Adres.Sehir}");

record Adres(string Sehir);
record Musteri(string Ad, Adres? Adres);
record Siparis(string No, Musteri? Musteri);
```

```text
warning CS8602: Dereference of a possibly null reference.
warning CS8602: Dereference of a possibly null reference.
S-1: İzmir
S-2: (şehir yok)
S-3: (şehir yok)
S-1: İzmir
Unhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.
```

İlk döngü üç siparişi de sorunsuz yazdırdı. Microsoft'un belgesi `?.` için kısa devre (**short-circuiting**) davranışını tanımlar: Zincirdeki bir halka `null` verirse zincirin geri kalanı hiç çalışmaz. S-3'te `s.Musteri` `null` olduğu için `.Adres` ve `.Sehir` hiç değerlendirilmedi; sonuç `null` oldu ve `??` onu "(şehir yok)" ile değiştirdi.

İkinci döngü noktaları düz yazdı. Derleyici bunu önceden gördü ve iki uyarı verdi. Kayıtların tanımında `Musteri?` ve `Adres?` yazıyor; `?` işareti, C# 8 ile gelen boş olabilen referans türlerinin (**nullable reference types**) bir parçasıdır ve "bu referans `null` olabilir" der. Dosya tabanlı uygulamalarda bu denetim açıktır. Uyarıların ikisi de aynı satırdadır: Biri `s.Musteri.Adres` için, öteki `.Adres.Sehir` için. Program S-1'i yazdı, S-2'de `Adres` `null` olduğu için çöktü. Boş olabilen referans türleri [Referans](../02-core-concepts/reference#bos-olabilen-referans-turleri) konusunda anlatıldı.

C# 14 ile `?.` atamanın sol tarafında da kullanılabilir hale geldi. `m?.Adres?.Sehir = "İzmir";` satırı, müşteri ya da adresi `null` ise hiçbir şey yapmaz, değilse şehri ayarlar. Belgeye göre sağ taraftaki ifade de yalnızca sol taraf `null` değilse değerlendirilir.

::: warning `?.` her `null`'ı susturmamalı
`?.` bir çökmeyi önler, ama bir hatayı da saklayabilir. Teslim edilecek her siparişin bir adresi olması gerekiyorsa, adresi olmayan bir sipariş bir hatadır; onu "(şehir yok)" diye yazdırıp geçmek, hatayı sonraki bir adıma erteler. İsteğe bağlı parçaları `?` ile işaretleyin ve `?.` ile okuyun. Zorunlu parçaları `?` olmadan yazın ve yapıcıda doldurun; böylece derleyici onlar için uyarı vermez, siz de her noktada `?.` yazmak zorunda kalmazsınız.
:::

## Uzun erişim zincirleri

`siparis.Musteri.Adres.Sehir` gibi bir zincir çalışır, ama onu yazan kod sipariş nesnesinin iç yapısını üç kat derinliğe kadar bilmek zorundadır. Bir gün müşterinin tek adresi yerine bir adres listesi olursa, bu zinciri yazan her satır değişir.

Demeter yasası (**Law of Demeter**) bu bağımlılığa karşı bir kuraldır. Wikipedia'daki özete göre kural 1987'nin sonunda Northeastern Üniversitesi'nde Ian Holland tarafından önerildi; Lieberherr ve Holland'ın 1989'da *IEEE Software*'de yayımlanan "Assuring good style for object-oriented programs" makalesiyle yaygınlaştı. Kısa söylenişi "yalnızca yakın arkadaşlarınızla konuşun"dur: Bir metot kendi nesnesiyle, parametreleriyle ve kendi oluşturduğu nesnelerle konuşmalı, onların döndürdüğü nesnelerin içine uzanmamalıdır. Nokta kullanan dillerde kural bazen "tek nokta kullanın" diye basitleştirilir.

Pratikteki karşılığı, bilgiyi soran kodun yerine bilgiye sahip nesneye bir üye eklemektir: `Siparis` kaydına `public string TeslimatSehri => Musteri.Adres.Sehir;` yazarsanız, siparişi kullanan kod `siparis.TeslimatSehri` der. Zincir ortadan kalkmadı, ama artık tek bir yerde, siparişin içinde duruyor; adresin yapısı değişirse yalnızca bu satır değişir. Kuralın ne zaman esnetilebileceği Diğer OOP Tasarım Prensipleri bölümünde ayrıntılı ele alınacak.

## İç içe değişmez nesneleri güncellemek

İç içe nesneler değişmezse, derindeki bir değeri "değiştirmek" yeni nesneler üretmek demektir. Sorun şudur: Adresi değişen bir siparişin yeni bir adrese, dolayısıyla yeni bir müşteriye, dolayısıyla yeni bir siparişe ihtiyacı vardır.

### C#: iç içe `with`

Kayıtların `with` ifadesi [Değişmez sınıf](../03-class-structure/immutable-class#kayıtlar-ve-with) sayfasında anlatıldı. İç içe bir değeri güncellemek için `with` ifadeleri iç içe yazılır:

```csharp
var eski = new Siparis("S-1", new Musteri("Ayşe", new Adres("İzmir", "35210")), "Hazırlanıyor");

var yeni = eski with
{
    Musteri = eski.Musteri with
    {
        Adres = eski.Musteri.Adres with { Sehir = "Manisa", PostaKodu = "45000" }
    }
};

Console.WriteLine(eski);
Console.WriteLine(yeni);
Console.WriteLine(ReferenceEquals(eski.Musteri, yeni.Musteri));
Console.WriteLine(ReferenceEquals(eski.Durum, yeni.Durum));

record Adres(string Sehir, string PostaKodu);
record Musteri(string Ad, Adres Adres);
record Siparis(string No, Musteri Musteri, string Durum);
```

```text
Siparis { No = S-1, Musteri = Musteri { Ad = Ayşe, Adres = Adres { Sehir = İzmir, PostaKodu = 35210 } }, Durum = Hazırlanıyor }
Siparis { No = S-1, Musteri = Musteri { Ad = Ayşe, Adres = Adres { Sehir = Manisa, PostaKodu = 45000 } }, Durum = Hazırlanıyor }
False
True
```

Eski sipariş olduğu gibi kaldı. Yeni siparişin müşterisi yeni bir nesne (`False`), ama durumu eski siparişle aynı metin nesnesi (`True`). Kökten değiştirilen değere giden yoldaki her nesne yeniden üretildi; yolun dışında kalan her şey paylaşıldı:

<OopNestedObjectsWithPathDiagram />

İlk akla gelen kısa yazım çalışmaz. `eski with { Musteri.Adres.Sehir = "Manisa" }` yazmayı deneyin:

```text
error CS0747: Invalid initializer member declarator
error CS0120: An object reference is required for the non-static field, method, or property 'Musteri.Adres'
```

`with`'in süslü parantezleri bir nesne başlatıcıdır ve orada yalnızca o kaydın kendi üyelerinin adı yazılabilir. Derinlik arttıkça iç içe `with` ifadeleri uzar; bu yüzden derin değişmez yapılarda sık yapılan güncellemeler için bir yardımcı metot yazmak iyi bir fikirdir (`siparis.AdresiDegistir(yeniAdres)` gibi).

### JavaScript: iç içe yayma

JavaScript'te aynı iş, yayma sözdizimiyle (**spread syntax**, nesneler için ES2018) yapılır. Aşağıdaki program bir `.mjs` dosyası olarak, yani katı modda çalıştırıldı:

```javascript
const eski = {
  no: "S-1",
  musteri: { ad: "Ayşe", adres: { sehir: "İzmir", postaKodu: "35210" } },
  durum: "Hazırlanıyor"
};

const yeni = {
  ...eski,
  musteri: {
    ...eski.musteri,
    adres: { ...eski.musteri.adres, sehir: "Manisa" }
  }
};

console.log(eski.musteri.adres.sehir, yeni.musteri.adres.sehir);
console.log(eski.musteri === yeni.musteri, eski.musteri.adres === yeni.musteri.adres);

const hatali = { ...eski };
hatali.musteri.adres.sehir = "Aydın";
console.log(eski.musteri.adres.sehir);
```

```text
İzmir Manisa
false false
Aydın
```

Doğru güncelleme, C#'taki iç içe `with` ile aynı biçimdedir: Yol üzerindeki her nesne `...` ile kopyalanıp tek bir özelliği değiştirilir. Son üç satır en sık yapılan hatayı gösteriyor: Tek düzeyli `{ ...eski }`, yalnızca en üstteki nesneyi kopyalar. `hatali.musteri`, `eski.musteri` ile aynı nesnedir ve şehri değiştirmek eski siparişi bozdu. Bu davranışın adı sığ kopyadır; [Sığ kopya](./shallow-copy) sayfasında ayrıntılı anlatılıyor.

### JavaScript: isteğe bağlı zincirleme ve iç içe ayrıştırma

JavaScript'te de `?.` (isteğe bağlı zincirleme, **optional chaining**) ve `??` vardır; ikisi de ES2020 ile geldi. İç içe bir nesneden değer almanın ikinci yolu, iç içe ayrıştırmadır (**destructuring**). MDN'ye göre ayrıştırmadaki varsayılan değer, özellik yoksa ya da değeri `undefined` ise kullanılır:

```javascript
const siparisler = [
  { no: "S-1", musteri: { ad: "Ayşe", adres: { sehir: "İzmir" } } },
  { no: "S-2", musteri: { ad: "Mert" } },
  { no: "S-3" }
];

function sehirYaz({ no, musteri: { adres: { sehir = "(şehir yok)" } = {} } = {} }) {
  console.log(no, sehir);
}

siparisler.forEach(sehirYaz);

const { musteri: { adres: { sehir } } } = siparisler[2];
```

```text
S-1 İzmir
S-2 (şehir yok)
S-3 (şehir yok)
TypeError: Cannot read properties of undefined (reading 'adres')
```

`sehirYaz`'ın parametresi, üç düzeyi tek satırda açıyor. Her düzeydeki `= {}`, o düzey eksikse boş bir nesneyle devam etmeyi sağlar; en içteki `= "(şehir yok)"` da şehrin yedeğidir. Son satırda bu yedekler yok: S-3'ün `musteri`'si `undefined` olduğu için onun içinden `adres` okunamadı ve `TypeError` fırlatıldı. Varsayılanları her düzeye yazmak gerekir, ama okunması zor bir satır ortaya çıkar. İki üç düzeyden derin yapılarda `?.` ve `??` çoğu zaman daha okunaklıdır.

### Python: `dataclasses.replace`

Python'da dondurulmuş veri sınıflarının (`@dataclass(frozen=True)`) bir kopyası `dataclasses.replace` ile üretilir. Belgeye göre bu fonksiyon, aynı türden yeni bir nesne üretir ve verilen alanları değiştirir. İç içe güncelleme yine iç içe çağrılarla yazılır:

```python
from dataclasses import dataclass, replace

@dataclass(frozen=True)
class Adres:
    sehir: str
    posta_kodu: str

@dataclass(frozen=True)
class Musteri:
    ad: str
    adres: Adres

eski = Musteri("Ayşe", Adres("İzmir", "35210"))
yeni = replace(eski, adres=replace(eski.adres, sehir="Manisa"))
print(eski)
print(yeni)
```

```text
Musteri(ad='Ayşe', adres=Adres(sehir='İzmir', posta_kodu='35210'))
Musteri(ad='Ayşe', adres=Adres(sehir='Manisa', posta_kodu='35210'))
```

Dondurulmuş veri sınıfları [Nesne dondurma](./object-freezing) sayfasında ayrıntılı anlatılıyor.

::: tip Akılda tutun
Değişmez bir nesne çizgesinde derindeki bir değeri değiştirmek, kökten o değere giden yoldaki her nesnenin yeni bir kopyasını üretmektir. Yolun dışındaki nesneler kopyalanmaz, paylaşılır; değişmez oldukları için bu güvenlidir.
:::

## İç içe nesneleri yazdırmak

Bir kaydın derleyicinin ürettiği `ToString` metodu iç içe kayıtları da yazar. Belgeye göre her özelliğin değeri için o değerin kendi `ToString` metodu çağrılır. İç içe nesnenin ne yazdırdığı da bu yüzden onun türüne bağlıdır:

```csharp
var siparis = new Siparis("S-1",
    new Musteri("Ayşe", new Adres("İzmir", "35210")),
    [new Kalem("Defter", 2), new Kalem("Kalem", 5)]);

Console.WriteLine(siparis);

record Adres(string Sehir, string PostaKodu);
record Musteri(string Ad, Adres Adres);
record Kalem(string Urun, int Adet);
record Siparis(string No, Musteri Musteri, List<Kalem> Kalemler);
```

```text
Siparis { No = S-1, Musteri = Musteri { Ad = Ayşe, Adres = Adres { Sehir = İzmir, PostaKodu = 35210 } }, Kalemler = System.Collections.Generic.List`1[Kalem] }
```

İç içe kayıtlar (`Musteri`, `Adres`) içleriyle birlikte yazıldı. Liste ise yalnızca türünün adını yazdı, çünkü `List<T>`'nin `ToString`'i `object`'ten gelir ve elemanları dolaşmaz. `ToString`'i ezmeyen sıradan bir sınıf da aynı şekilde yalnızca türünün adını yazar. Listeyi okunur yazdırmak isterseniz `string.Join(", ", siparis.Kalemler)` kullanın ya da kaydın `PrintMembers` metodunu kendiniz yazın.

Node.js'te `console.log` iç içe nesneleri belli bir derinliğe kadar açar. Node.js belgesine göre `console.log` nesneleri `util.inspect` ile biçimlendirir ve `util.inspect`'in `depth` seçeneğinin varsayılanı 2'dir:

```javascript
import { inspect } from "node:util";

const siparis = {
  no: "S-1",
  musteri: { ad: "Ayşe", adres: { sehir: "İzmir", konum: { enlem: 38.4, boylam: 27.1 } } }
};

console.log(siparis);
console.log(inspect(siparis, { depth: null }));
```

```text
{
  no: 'S-1',
  musteri: { ad: 'Ayşe', adres: { sehir: 'İzmir', konum: [Object] } }
}
{
  no: 'S-1',
  musteri: {
    ad: 'Ayşe',
    adres: { sehir: 'İzmir', konum: { enlem: 38.4, boylam: 27.1 } }
  }
}
```

`konum` üçüncü düzeyde olduğu için ilk çıktıda yalnızca `[Object]` göründü; veri kaybolmadı, yalnızca yazdırılmadı. `depth: null` bütün düzeyleri açar. Hata ayıklarken `[Object]` gördüğünüzde nesnenin boş olduğunu sanmayın.

## JSON'da iç içe nesneler

JSON iç içe nesneleri doğal olarak taşır: Bir özelliğin değeri başka bir nesne olabilir. `JsonSerializer.Serialize(siparis)` çağrısı, siparişi `{"No":"S-1","Musteri":{"Ad":"Mert","Adres":{"Sehir":"Bursa",...}}}` biçiminde, her iç içe nesneyi kendi süslü parantezleriyle yazar. Dosya tabanlı uygulamalarda bunun için programın ilk satırına `#:property PublishAot=false` yazmanız gerekir; nedeni [Nesne serileştirme](./object-serialization#yansıma-kaynak-uretimi-ve-publishaot) sayfasında anlatılıyor.

JSON'un iç içe yapısı, nesne çizgesinin bir ağaç olduğunu varsayar. Bu sayfa için yapılan denemelerde iki sonuç görüldü: Aynı `Adres` nesnesi hem fatura hem teslimat adresi olarak verildiğinde JSON'a iki kez yazıldı ve geri okununca iki ayrı nesne oldu (`ReferenceEquals` `False`). Döngü içeren bir çizge ise varsayılan ayarlarla `JsonException: A possible object cycle was detected...` hatası verdi. Neyin yazıldığı ve döngülerin nasıl ele alındığı [Nesne serileştirme](./object-serialization), geri okuma [Ters serileştirme](./object-deserialization) sayfasında anlatılıyor.

## Eşitlik, kopyalama ve döngüler

İç içe nesneler, bölümün diğer konularında da ek sorular doğurur.

**Eşitlik.** Bir kaydın `Equals` metodu, her özelliği o özelliğin türünün eşitliğiyle karşılaştırır. Özellik başka bir kayıtsa karşılaştırma onun içine iner; böylece iç içe kayıtlarda değer eşitliği bütün çizge boyunca işler. Zincirde bir `List` ya da sıradan bir sınıf varsa, orada kimlik karşılaştırılır ve içerikleri aynı olan iki sipariş eşit sayılmaz. Bu tuzak [Kimlik](../02-core-concepts/identity#icinde-liste-tasıyan-kayıt) konusunda gösterildi; eşitliği doğru tanımlamak [Nesne eşitliği](./object-equality) sayfasında anlatılıyor.

**Kopyalama.** Bir nesneyi kopyalamak, iç içe nesneleri kendiliğinden kopyalamaz. `with`, `MemberwiseClone` ve JavaScript'teki `{ ...nesne }` yalnızca en üst düzeyi kopyalar; iç içe nesneler asılla paylaşılır. Yukarıdaki `hatali` örneği bunun sonucuydu. Yalnızca üst düzeyi kopyalamak [Sığ kopya](./shallow-copy), bütün çizgeyi kopyalamak [Derin kopya](./deep-copy) sayfasının konusudur.

**Döngüler.** Bir çalışan kendi departmanını, departman da yöneticisi olarak o çalışanı gösterirse, çizgede bir döngü oluşur. Çizgeyi baştan sona dolaşan her işlem bu döngüde dönüp durabilir. Kayıtların `ToString` metodu buna karşı bir önlem içerir:

```csharp
var calisan = new Calisan("Ayşe");
var departman = new Departman("Ar-Ge", calisan);
calisan.Departman = departman;

Console.WriteLine(departman.Yonetici.Departman!.Yonetici.Ad);
Console.WriteLine(departman);

record Departman(string Ad, Calisan Yonetici);

record Calisan(string Ad)
{
    public Departman? Departman { get; set; }
}
```

```text
Ayşe
Unhandled exception. System.InsufficientExecutionStackException: Insufficient stack to continue executing the program safely. This can happen from having too many functions on the call stack or function on the stack using too much stack space.
   at System.Runtime.CompilerServices.RuntimeHelpers.EnsureSufficientExecutionStack()
   at Departman.PrintMembers(StringBuilder builder)
   at Departman.ToString()
```

İlk satır, döngünün içinde gezinmenin sorun olmadığını gösteriyor. Sorun, döngüyü sonuna kadar dolaşmaya çalışan işlemlerdedir: `ToString`, departmanı yazarken yöneticiyi, yöneticiyi yazarken yine departmanı yazmaya çalıştı. Derleyicinin ürettiği `PrintMembers`, her adımda `EnsureSufficientExecutionStack` ile yığında yer kalıp kalmadığına baktı ve yer azalınca yakalanabilir bir istisna fırlattı. Döngüleri güvenle dolaşmanın yolu [Derin kopya](./deep-copy) sayfasında anlatılıyor.

::: warning Döngüsel kayıtlarda `GetHashCode` ve `Equals`
Aynı departmanda `GetHashCode()` çağırdığımızda, ya da aynı biçimde kurulmuş iki ayrı departmanı `Equals` ile karşılaştırdığımızda böyle bir koruma görmedik: Program iki denemede de `Stack overflow.` iletisiyle, yakalanamayan biçimde sonlandı. Birbirini gösteren nesnelerde en az bir tarafı sıradan bir `class` yapın ya da o tarafın eşitliğini bir kimlik alanına (`Id` gibi) dayandırın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| iç içe nesne | nested object | Bir alanında başka bir nesneye referans tutan nesne; çalışma anındaki bir durum. |
| iç içe sınıf | nested class | Tanımı başka bir sınıfın içine yazılan sınıf; derleme anındaki bir düzenleme. |
| nesne çizgesi | object graph | Birbirine referanslarla bağlı nesnelerin oluşturduğu yapı. |
| nesne başlatıcı | object initializer | `new` ifadesinden sonra süslü parantezler içinde özelliklere değer veren yazım. |
| null koşullu operatör | null-conditional operator | Sol tarafı `null` ise üyeye erişmeyen ve `null` döndüren `?.` operatörü. |
| boş olabilen referans türü | nullable reference type | `?` ile işaretlenip derleyicinin `null` denetimi yaptığı referans türü (C# 8). |
| Demeter yasası | Law of Demeter | Bir metodun yalnızca yakın arkadaşlarıyla konuşmasını, onların içine uzanmamasını öneren kural. |
| yayma sözdizimi | spread syntax | JavaScript'te bir nesnenin özelliklerini başka bir nesneye açan `...` yazımı. |
| ayrıştırma | destructuring | Bir nesnenin özelliklerini ayrı değişkenlere açan yazım. |
| döngü | cycle | Çizgede bir nesneden başlayıp yine aynı nesneye dönen referans yolu. |

## Özet

::: tip Özet
- Bir nesnenin alanı başka bir nesneyi gösterdiğinde nesneler iç içe geçer ve bir nesne çizgesi oluşur. İç içe nesne bir çalışma anı durumudur; iç içe sınıfla karıştırmayın.
- İç içe nesne başlatıcıda `Ozellik = new Tur { ... }` yeni bir nesne kurup atar, `Ozellik = { ... }` var olan nesneyi doldurur. İkincisi `set` gerektirmez, ama özellik `null` ise `NullReferenceException` fırlatır (derleyici CS8670 ile uyarır).
- `?.` zincirde `null` gelince durur ve `null` döndürür; `??` ona yedek değer verir. C# 14'ten beri `?.` atamanın sol tarafında da kullanılabilir.
- Zorunlu parçaları `?` olmadan yazıp yapıcıda doldurun; `?.`'yı yalnızca gerçekten isteğe bağlı parçalar için kullanın.
- Uzun erişim zincirleri kodu nesnenin iç yapısına bağlar. Demeter yasası, bilgiyi ona sahip nesneye sormayı önerir.
- Değişmez iç içe nesneleri güncellemek, kökten değere giden yoldaki her nesneyi yeniden üretmektir: C#'ta iç içe `with`, JavaScript'te iç içe yayma, Python'da iç içe `replace`.
- Kayıtların `ToString`'i iç içe kayıtları yazar, listeleri yazmaz. Node.js'in `console.log`'u üçüncü düzeyden sonrasını `[Object]` diye kısaltır; `util.inspect(o, { depth: null })` hepsini açar.
- İç içe nesnelerde eşitlik, kopyalama ve döngüler ek dikkat ister: Kayıt eşitliği iç içe kayıtlara iner ama listelere inmez, kopyalar varsayılan olarak sığdır, döngüler çizgeyi dolaşan işlemleri bozar.
:::

## Kaynaklar

- [Microsoft Learn: Object and collection initializers](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/object-and-collection-initializers)
- [Microsoft Learn: Member access and null-conditional operators](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/member-access-operators)
- [Microsoft Learn: Nullable reference type warnings](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/compiler-messages/nullable-warnings)
- [Microsoft Learn: Records (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/record)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [MDN: Optional chaining (?.)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)
- [MDN: Destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring)
- [TC39: Finished Proposals](https://github.com/tc39/proposals/blob/main/finished-proposals.md)
- [Node.js: util.inspect](https://nodejs.org/api/util.html)
- [Python: dataclasses](https://docs.python.org/3/library/dataclasses.html)
- [Wikipedia: Law of Demeter](https://en.wikipedia.org/wiki/Law_of_Demeter)
