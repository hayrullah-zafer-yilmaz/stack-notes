---
title: Sığ kopya (Shallow Copy)
description: Yalnızca en üstteki nesneyi kopyalayan sığ kopya; değer türü ve referans türü alanlar, paylaşılan nesneyi değiştirmek ile alanı yeniden atamak, string alanlar, struct ataması, hazır koleksiyon kopyaları, JavaScript ve Python'daki sığ kopyalar ve sığ kopyanın yettiği durumlar.
---

# Sığ kopya (Shallow Copy)

Sığ kopya (**shallow copy**), yalnızca en üstteki nesneyi kopyalar. Yeni nesnenin alanları asıl nesnenin alanlarıyla aynı değerleri taşır; bir alan başka bir nesneyi gösteriyorsa, kopyanın alanı da aynı nesneyi gösterir. Gösterilen nesneler kopyalanmaz, paylaşılır.

[Nesne kopyalama](./object-cloning) sayfasında her kopyanın cevapladığı ilk soru "Asılla ne paylaşılıyor?" idi. Sığ kopyanın cevabı: En üstteki nesnenin gösterdiği her şey. Bu sayfa bu cevabın sonuçlarını C#, JavaScript ve Python'da çalışan programlarla gösterir ve sığ kopyanın ne zaman yeterli olduğunu tartışır.

::: info Bu konuda
- Sığ kopyanın tanımı: Değer türü alanlar kopyalanır, referanslar paylaşılır
- Paylaşılan nesneyi değiştirmek ile alanı yeniden atamak
- `string` alanlar neden sorun çıkarmaz
- `struct` ataması da sığdır
- Hazır sığ kopyalar: `new List<T>(eski)`, `ToList()`, `ToArray()`, `Array.Clone()`, `with`
- JavaScript ve Python'da sığ kopya ve `[[0] * 3] * 3` tuzağı
- Sığ kopya ne zaman yeter; yazınca kopyala (copy-on-write)
:::

## Sığ kopyanın tanımı

`System.Object.MemberwiseClone` belgesi sığ kopyayı adım adım tarif eder: Yeni bir nesne oluşturulur ve geçerli nesnenin statik olmayan alanları ona kopyalanır. Alan bir değer türüyse (`int`, `double`, `bool`, bir `struct`) değerin kendisi bit bit kopyalanır. Alan bir referans türüyse (`string`, bir liste, bir sınıf) referans kopyalanır, gösterdiği nesne kopyalanmaz; asıl nesne ve kopyası aynı nesneyi gösterir.

Üç farklı türde alanı olan bir öğrenci sınıfıyla bunu görelim. `Yas` bir değer türü, `Ad` bir `string`, `Dersler` bir listedir. `SigKopya` metodu, [Nesne kopyalama](./object-cloning#memberwiseclone-hazır-sıg-kopya) sayfasındaki gibi `MemberwiseClone`'u sarıyor:

```csharp
var asil = new Ogrenci("Ayşe", 20, ["Matematik"]);
var kopya = asil.SigKopya();

Console.WriteLine($"Aynı nesne mi?        {ReferenceEquals(asil, kopya)}");
Console.WriteLine($"Aynı Ad metni mi?     {ReferenceEquals(asil.Ad, kopya.Ad)}");
Console.WriteLine($"Aynı Dersler listesi? {ReferenceEquals(asil.Dersler, kopya.Dersler)}");

kopya.Yas = 21;
kopya.Ad = "Mert";
kopya.Dersler.Add("Fizik");
Console.WriteLine($"asil : {asil}");
Console.WriteLine($"kopya: {kopya}");

kopya.Dersler = ["Kimya"];
Console.WriteLine($"asil : {asil}");
Console.WriteLine($"kopya: {kopya}");

class Ogrenci(string ad, int yas, List<string> dersler)
{
    public string Ad { get; set; } = ad;
    public int Yas { get; set; } = yas;
    public List<string> Dersler { get; set; } = dersler;

    public Ogrenci SigKopya() => (Ogrenci)MemberwiseClone();

    public override string ToString() => $"{Ad}, {Yas}, [{string.Join(", ", Dersler)}]";
}
```

```text
Aynı nesne mi?        False
Aynı Ad metni mi?     True
Aynı Dersler listesi? True
asil : Ayşe, 20, [Matematik, Fizik]
kopya: Mert, 21, [Matematik, Fizik]
asil : Ayşe, 20, [Matematik, Fizik]
kopya: Mert, 21, [Kimya]
```

İlk üç satır, kopyalamadan hemen sonraki durumu gösteriyor. Kopya ayrı bir nesne (`False`), ama `Ad` alanı aynı `string`'i, `Dersler` alanı aynı listeyi gösteriyor (`True`, `True`). `Yas` için böyle bir soru sorulamaz bile: `int` bir değer türüdür ve kopyanın alanında değerin kendi kopyası durur.

<OopShallowCopyMemoryDiagram />

Kalan dört satır, kopya üzerinden yapılan değişikliklerin asıla ulaşıp ulaşmadığını gösteriyor ve sığ kopyanın en önemli dersini taşıyor.

## Değiştirmek ve yeniden atamak

Kopyadaki üç değişiklikten yalnızca biri asılda göründü:

- `kopya.Yas = 21` asılı etkilemedi. Kopyanın `Yas` alanı kendi değerini taşıyor.
- `kopya.Ad = "Mert"` asılı etkilemedi. Bu satır, paylaşılan `"Ayşe"` metnine dokunmadı; kopyanın `Ad` alanına başka bir metnin referansını yazdı.
- `kopya.Dersler.Add("Fizik")` asılı etkiledi. Bu satır kopyanın alanına bir şey yazmadı; alanın gösterdiği listenin, yani iki nesnenin ortak listesinin içini değiştirdi.

Son iki satırda kopyanın `Dersler` alanına yeni bir liste atandı (`kopya.Dersler = ["Kimya"]`). Asıl öğrenci bundan etkilenmedi, çünkü değişen şey yine kopyanın kendi alanıydı. Bu andan sonra iki öğrenci artık ayrı listeleri gösteriyor.

Fark, iki ayrı işlemin ayrı yerlere yazmasından gelir. Bir alanı yeniden atamak (**reassign**) nesnenin kendi alanına yazar. Gösterilen nesneyi değiştirmek (**mutate**) ise o nesnenin içine yazar ve o nesneyi gösteren herkes değişikliği görür.

<OopShallowCopyMutateReassignDiagram />

::: tip Akılda tutun
Sığ kopyada bir alanı yeniden atamak (`kopya.Alan = ...`) yalnızca kopyayı değiştirir. Alanın gösterdiği nesneyi değiştirmek (`kopya.Alan.Add(...)`, `kopya.Alan.Ozellik = ...`) asılı da değiştirir.
:::

## `string` alanlar neden sorun çıkarmaz?

Yukarıdaki çıktıda `Ad` da `Dersler` gibi paylaşılıyordu (`True`), ama hiçbir sorun çıkarmadı. Nedeni, `string` nesnesinin değişmez olmasıdır: `string`'in içini değiştiren hiçbir metot yoktur. `ToUpper`, `Replace` ya da `+` yeni bir metin üretir ([Referans](../02-core-concepts/reference#string-referans-turu-ama-deger-gibi-davranır) konusunda anlatıldı). Bir `string` alanını "değiştirmenin" tek yolu yeniden atamaktır ve yeniden atama, yukarıda gördüğünüz gibi, yalnızca kopyayı etkiler.

Bu kural `string`'e özgü değildir. Değişmez her nesne sığ bir kopyada güvenle paylaşılabilir: yalnızca değişmez özelliklerden oluşan kayıtlar, `ImmutableList<T>` gibi değişmez koleksiyonlar, kendi yazdığınız değişmez sınıflar. Değişmez bir nesneyi paylaşmakla kopyalamak arasında gözlemlenebilir bir fark yoktur, ama paylaşmak bellek ve zaman harcamaz.

## `struct` ataması da sığdır

Değer türlerinde (`struct`) atama, değerin bütün alanlarını kopyalar. Ama bu kopyalama da `MemberwiseClone` gibi alan alan yapılır: Yapının bir alanı referans türündeyse yalnızca referans kopyalanır. Yani bir yapıyı atamak, onun sığ kopyasını almaktır:

```csharp
var a = new Olcum("Sıcaklık", [21, 22]);
var b = a;

b.Ad = "Nem";
b.Degerler[0] = 99;

Console.WriteLine($"a: {a.Ad}, [{string.Join(", ", a.Degerler)}]");
Console.WriteLine($"b: {b.Ad}, [{string.Join(", ", b.Degerler)}]");

struct Olcum(string ad, int[] degerler)
{
    public string Ad { get; set; } = ad;
    public int[] Degerler { get; } = degerler;
}
```

```text
a: Sıcaklık, [99, 22]
b: Nem, [99, 22]
```

`b.Ad = "Nem"` yalnızca `b`'yi değiştirdi; yapıların "değer gibi davranması" beklenen sonuç budur. Ama `b.Degerler[0] = 99` `a`'nın dizisini de değiştirdi, çünkü iki yapının `Degerler` alanı aynı diziyi gösteriyor. Üstelik `Degerler` yalnızca `get` içeren bir özellik; bu, diziye başka bir dizi atanmasını engeller, dizinin içinin değişmesini engellemez. `readonly struct` da aynı sınırda durur ([Değişmez sınıf](../03-class-structure/immutable-class#readonly-struct)).

::: warning İçinde dizi ya da liste taşıyan bir yapı, değer gibi davranmaz
Bir `struct`'ın atamada kopyalandığını bilen okuyucu, iki yapının birbirinden tamamen bağımsız olduğunu varsayar. Yapının bir alanı dizi, liste ya da değiştirilebilir bir sınıfsa bu varsayım yanlıştır. Yapılarınızda yalnızca değer türü ya da değişmez alanlar kullanın; bir koleksiyon gerekiyorsa değişmez bir koleksiyon seçin.
:::

## Hazır sığ kopyalar: koleksiyonlar

.NET'te bir koleksiyonu kopyalamanın hazır yollarının hepsi sığdır: Yeni bir koleksiyon nesnesi üretirler, ama elemanlar referans türündeyse yalnızca referansları yeni koleksiyona yazarlar. Üç yaygın yolu aynı anda deneyelim:

```csharp
var sinif = new List<Ogrenci> { new("Ayşe", 80), new("Mert", 70) };

var kopya1 = new List<Ogrenci>(sinif);
var kopya2 = sinif.ToList();
Ogrenci[] kopya3 = sinif.ToArray();

kopya1.Add(new Ogrenci("Can", 90));
kopya2[0].Not = 100;

Console.WriteLine($"sinif : {sinif.Count} öğrenci, {sinif[0].Ad}'nin notu {sinif[0].Not}");
Console.WriteLine($"kopya1: {kopya1.Count} öğrenci");
Console.WriteLine($"Aynı liste mi?  {ReferenceEquals(sinif, kopya1)}");
Console.WriteLine($"Aynı Ayşe mi?   {ReferenceEquals(sinif[0], kopya3[0])}");

class Ogrenci(string ad, int not)
{
    public string Ad { get; } = ad;
    public int Not { get; set; } = not;
}
```

```text
sinif : 2 öğrenci, Ayşe'nin notu 100
kopya1: 3 öğrenci
Aynı liste mi?  False
Aynı Ayşe mi?   True
```

Kopyalama iki düzeyde farklı sonuç verdi:

- **Liste düzeyinde kopya bağımsız.** `new List<Ogrenci>(sinif)` yeni bir liste nesnesi üretti. Kopyaya eklenen Can asıl listede yok; asıl liste hala iki öğrencili.
- **Eleman düzeyinde her şey paylaşılıyor.** `kopya2[0].Not = 100` satırı asıl listedeki Ayşe'nin notunu değiştirdi, çünkü üç kopyanın ve asıl listenin ilk hücresi aynı `Ogrenci` nesnesini gösteriyor.

<OopShallowCopyCollectionDiagram />

Aynı kural .NET'in başka kopyalama araçları için de geçerlidir:

- **`Array.Clone()`**: Belgesine göre dizinin sığ bir kopyasını üretir. Yalnızca elemanları kopyalar, referansların gösterdiği nesneleri kopyalamaz; kopya asılla aynı türdedir.
- **`new Dictionary<TKey, TValue>(eski)`**: Anahtar ve değer çiftlerini yeni bir sözlüğe yazar. Değerler referans türündeyse iki sözlük aynı nesneleri paylaşır.
- **`with` ifadesi**: Bir kaydın sığ kopyasını üretir; içindeki liste paylaşılır ([Değişmez sınıf](../03-class-structure/immutable-class#with-sıg-kopya-uretir)).

::: warning Koleksiyonu kopyalamak elemanları kopyalamaz
`ToList()`, `ToArray()` ya da `new List<T>(eski)` size yeni bir kap verir; kabın içindeki nesneler aynı nesnelerdir. Kopyaya eleman eklemek ya da çıkarmak asılı etkilemez, ama kopyadaki bir elemanın özelliğini değiştirmek asıldaki aynı elemanı değiştirir. Elemanların da bağımsız olması gerekiyorsa her elemanı ayrıca kopyalamanız gerekir; bu [Derin kopya](./deep-copy) sayfasının konusu.
:::

## JavaScript'te sığ kopya

MDN'ye göre JavaScript'in nesne kopyalayan bütün hazır işlemleri sığ kopya üretir: yayma sözdizimi (`...`), `Object.assign()`, dizilerde `slice()`, `concat()` ve `Array.from()`. İç içe bir nesneyle görelim:

```javascript
const siparis = { no: "S-1", adres: { sehir: "İzmir" }, urunler: ["Kalem"] };

const kopya = { ...siparis };
kopya.no = "S-2";
kopya.adres.sehir = "Ankara";
kopya.urunler.push("Defter");

console.log(siparis);
console.log(kopya.adres === siparis.adres, Object.assign({}, siparis).urunler === siparis.urunler);

const dizi = [{ ad: "Ayşe" }, { ad: "Mert" }];
const k1 = dizi.slice();
const k2 = Array.from(dizi);
const k3 = [...dizi];

k1.push({ ad: "Can" });
k2[0].ad = "AYŞE";

console.log(dizi.length, k1.length, dizi[0].ad, k3[0] === dizi[0]);
```

```text
{
  no: 'S-1',
  adres: { sehir: 'Ankara' },
  urunler: [ 'Kalem', 'Defter' ]
}
true true
2 3 AYŞE true
```

C#'takiyle aynı tablo çıktı. `kopya.no = "S-2"` bir yeniden atamaydı ve asıl sipariş hala `S-1`. Ama adres nesnesi ve ürün dizisi paylaşıldığı için asıl siparişin şehri Ankara oldu ve ürünlerine Defter eklendi. Dizilerde de `slice`, `Array.from` ve yayma yeni bir dizi üretti (`k1`'e eklenen Can asıl diziye girmedi), ama elemanlar aynı nesneler. Program `.mjs` uzantısıyla, Node.js 24 ile çalıştırıldı.

Bu listede olmayan `structuredClone` ise dilin kendisinin değil, tarayıcıların ve Node.js gibi ortamların sunduğu bir web API'sidir. O derin bir kopya üretir ve [Derin kopya](./deep-copy) sayfasında ele alınıyor.

## Python'da sığ kopya

Python belgesi sığ kopyayı şöyle tanımlar: Yeni bir bileşik nesne oluşturulur ve içine, mümkün olduğu ölçüde, asıl nesnedeki nesnelere giden referanslar yerleştirilir. `copy.copy`'nin yanında yerleşik türlerin kendi sığ kopyalama yolları da vardır: sözlükte `dict.copy()` ya da `dict(eski)`, listede `liste[:]` ya da `list(eski)`.

```python
import copy

sinif = {"ad": "10-A", "ogrenciler": ["Ayşe", "Mert"]}

k1 = sinif.copy()
k2 = copy.copy(sinif)
k3 = dict(sinif)

k1["ad"] = "10-B"
k2["ogrenciler"].append("Can")

print(sinif)
print(k3["ogrenciler"] is sinif["ogrenciler"])

liste = [["a"], ["b"]]
for kopya in (liste[:], list(liste), copy.copy(liste)):
    print(kopya is liste, kopya[0] is liste[0])
```

```text
{'ad': '10-A', 'ogrenciler': ['Ayşe', 'Mert', 'Can']}
True
False True
False True
False True
```

`k1["ad"] = "10-B"` yeniden atamaydı ve asıl sözlüğün adı değişmedi. `k2` üzerinden listeye eklenen Can ise asıl sözlüğün listesine girdi; üç sözlük kopyası da aynı listeyi gösteriyor. Alttaki döngü, listeyi kopyalamanın üç yolunun da yeni bir liste ürettiğini (`False`), ama içteki listeleri paylaştığını (`True`) gösteriyor.

### `[[0] * 3] * 3` tuzağı

Python'da sığ paylaşımın en ünlü örneği bir kopyalama işlemi bile değildir. İki boyutlu bir tablo kurmak için çarpma işlecini kullanmak:

```python
tablo = [[0] * 3] * 3
tablo[0][0] = 5
print(tablo)
print(tablo[0] is tablo[1])

dogru = [[0] * 3 for _ in range(3)]
dogru[0][0] = 5
print(dogru)
```

```text
[[5, 0, 0], [5, 0, 0], [5, 0, 0]]
True
[[5, 0, 0], [0, 0, 0], [0, 0, 0]]
```

Yalnızca ilk satırın ilk hücresi değişmeliydi, ama üç satırda da 5 göründü. Python'ın programlama SSS'si nedenini açıklar: Bir listeyi `*` ile çoğaltmak kopya üretmez, var olan nesnelere referanslar üretir. `* 3`, aynı satır listesine giden üç referans içeren bir liste kurar. Doğru yol, her satırı ayrı ayrı oluşturan bir liste üreteci (**list comprehension**) yazmaktır; `for` her turda yeni bir `[0] * 3` listesi üretir. İçteki `[0] * 3` ise sorun çıkarmaz, çünkü çoğaltılan `0` değişmez bir sayıdır.

## Sığ kopya ne zaman yeter?

Sığ kopyanın paylaştıkları bir hata kaynağı olabilir, ama her zaman değil. Üç durumda sığ kopya doğru seçimdir.

**Paylaşılan parçalar değişmezse.** Paylaşılan nesneyi kimse değiştiremiyorsa, paylaşmanın bir sakıncası kalmaz. [Değişmez sınıf](../03-class-structure/immutable-class#with-sıg-kopya-uretir) sayfasında bir `List` taşıyan kaydın `with` kopyası asıl siparişi bozmuştu. Aynı kaydı değişmez bir listeyle yazalım:

```csharp
using System.Collections.Immutable;

var asil = new Siparis("S-1", ["Kalem"]);
var kopya = asil with { No = "S-2" };
Console.WriteLine($"Aynı liste mi? {ReferenceEquals(asil.Urunler, kopya.Urunler)}");

kopya = kopya with { Urunler = kopya.Urunler.Add("Defter") };
Console.WriteLine($"{asil.No}: {string.Join(", ", asil.Urunler)}");
Console.WriteLine($"{kopya.No}: {string.Join(", ", kopya.Urunler)}");

record Siparis(string No, ImmutableList<string> Urunler);
```

```text
Aynı liste mi? True
S-1: Kalem
S-2: Kalem, Defter
```

İki sipariş başlangıçta aynı listeyi paylaştı, ama `ImmutableList<T>.Add` var olan listeyi değiştirmek yerine yeni bir liste döndürdüğü için asıl sipariş bozulmadı. Kopyanın listesine "eleman eklemenin" tek yolu yine bir yeniden atamadır.

**Paylaşmak isteniyorsa.** Bir siparişin kopyasını alırken müşterisinin de kopyalanmasını istemezsiniz: Kopya sipariş aynı müşteriye aittir. [Nesne bileşimi](../02-core-concepts/object-composition#bilesim-ve-toplama-parca-kime-ait) sayfasındaki ayrımla söylersek, toplama (**aggregation**) ilişkisiyle bağlı, yani nesnenin sahip olmadığı parçalar paylaşılmalıdır. Kopyalanması gereken, bileşimle (**composition**) bağlı, nesnenin sahibi olduğu parçalardır: siparişin kalemleri gibi. Bu ayrım [Derin kopya](./deep-copy) sayfasında neyin kopyalanacağına karar vermenin temeli olacak.

**Yalnızca kap ayrılmalıysa.** Bazen ayrı olması gereken tek şey koleksiyonun kendisidir. Bir listeyi `foreach` ile dolaşırken aynı listeden eleman silmek hata verir; `liste.ToList()` ile alınan sığ kopyayı dolaşıp asıl listeden silmek ise çalışır ([Değiştirilebilir sınıf](../03-class-structure/mutable-class#risk-foreach-sırasında-koleksiyonu-degistirmek)). Burada elemanların paylaşılması hiçbir sorun yaratmaz.

### Yazınca kopyala (Copy-on-Write)

Bazı dillerde kopyalamanın bedeli, kopya gerçekten gerektiği ana kadar ertelenir. Swift belgesine göre Swift'in standart kütüphanesindeki diziler, sözlükler ve metinler kopyalamanın maliyetini düşürmek için bir iyileştirme kullanır: Asıl değer ile kopyaları, elemanların tutulduğu belleği paylaşır; kopyalardan biri değiştirileceği zaman, değişiklikten hemen önce elemanlar kopyalanır. Bu tekniğe yazınca kopyala (**copy-on-write**) denir. Programın gözünden her atama tam bir kopya gibi davranır, ama hiç değiştirilmeyen kopyalar hiç kopyalanmamış olur. .NET'in `List<T>`'si böyle çalışmaz: Bir koleksiyonu ne zaman kopyalayacağınıza ve kopyanın ne kadar derin olacağına siz karar verirsiniz.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| sığ kopya | shallow copy | Yalnızca en üstteki nesneyi kopyalayan, gösterilen nesneleri paylaşan kopya. |
| değer türü | value type | Değişkeninde değerin kendisini taşıyan tür (`int`, `struct`); atamada kopyalanır. |
| referans türü | reference type | Değişkeninde nesneye giden referansı taşıyan tür (`class`, `string`, diziler). |
| yeniden atamak | reassign | Bir alana ya da değişkene başka bir değer ya da referans yazmak. |
| değiştirmek | mutate | Bir nesnenin içindeki durumu değiştirmek; o nesneyi gösteren herkes değişikliği görür. |
| değişmez | immutable | Oluşturulduktan sonra durumu değişmeyen; sığ kopyada güvenle paylaşılabilir. |
| liste üreteci | list comprehension | Python'da bir listeyi `[ifade for ... in ...]` biçiminde üreten sözdizimi. |
| bileşim | composition | Parçanın bütüne ait olduğu ilişki; kopyada parça da kopyalanmalıdır. |
| toplama | aggregation | Parçanın bütünle yalnızca ilişkili olduğu ilişki; kopyada parça paylaşılabilir. |
| yazınca kopyala | copy-on-write | Kopyalamayı, kopyalardan biri değiştirilene kadar erteleyen teknik. |

## Özet

::: tip Özet
- Sığ kopya yeni bir üst düzey nesne üretir. Değer türü alanlar kopyalanır; referans türü alanlarda yalnızca referans kopyalanır ve gösterilen nesne paylaşılır.
- Sığ kopyada bir alanı yeniden atamak yalnızca kopyayı etkiler. Alanın gösterdiği nesneyi değiştirmek asılı da etkiler.
- `string` ve diğer değişmez nesneler sığ kopyada güvenle paylaşılır, çünkü onları değiştirmenin tek yolu yeniden atamaktır.
- Bir `struct`'ı atamak da sığ bir kopyadır: Yapının içindeki dizi ya da liste iki kopya arasında paylaşılır.
- `new List<T>(eski)`, `ToList()`, `ToArray()`, `Array.Clone()`, sözlük kopyalama ve `with` sığdır. Yeni bir kap üretirler; elemanlar aynı nesnelerdir.
- JavaScript'te yayma, `Object.assign`, `slice`, `concat` ve `Array.from`, Python'da `copy.copy`, `dict.copy()` ve `liste[:]` sığ kopya üretir. Python'da `[[0] * 3] * 3` aynı satırı üç kez paylaşır.
- Sığ kopya; paylaşılan parçalar değişmezse, parçayı paylaşmak isteniyorsa (toplama) ya da yalnızca kabın ayrı olması gerekiyorsa yeterlidir. Swift gibi bazı diller kopyalamayı yazınca kopyala tekniğiyle erteler.
:::

## Kaynaklar

- [Microsoft Learn: Object.MemberwiseClone Method](https://learn.microsoft.com/en-us/dotnet/api/system.object.memberwiseclone)
- [Microsoft Learn: Array.Clone Method](https://learn.microsoft.com/en-us/dotnet/api/system.array.clone)
- [Microsoft Learn: The with expression](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/with-expression)
- [MDN: Shallow copy](https://developer.mozilla.org/en-US/docs/Glossary/Shallow_copy)
- [Python docs: copy, Shallow and deep copy operations](https://docs.python.org/3/library/copy.html)
- [Python docs: Programming FAQ, How do I create a multidimensional list?](https://docs.python.org/3/faq/programming.html#how-do-i-create-a-multidimensional-list)
- [The Swift Programming Language: Structures and Classes](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/classesandstructures/)
