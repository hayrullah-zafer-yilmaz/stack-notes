---
title: Anonim nesneler (Anonymous Objects)
description: Adı olmayan nesneler; bir değişkene atanmayan geçici nesneler, using ile kapsam nesneleri, C++'ta geçici nesnelerin ömrü, JavaScript nesne değişmezleri, Python'da SimpleNamespace ve C# anonim nesnelerinin JSON, API'ler ve derleme birimi sınırındaki davranışı.
---

# Anonim nesneler (Anonymous Objects)

"Anonim nesne" sözü iki ayrı şey için kullanılır: Hiçbir değişkenin adlandırmadığı bir nesne ve adı olan bir türü olmayan bir nesne. İkisi de günlük kodda sık görülür ve ikisinin de kendine özgü tuzakları vardır. Bu sayfa önce adsız değişkeni, sonra adsız türü ele alır.

::: info Bu konuda
- Anonim nesnenin iki anlamı
- Değişkene atanmayan geçici nesneler ve ne zaman erişilemez oldukları
- `using` ile kapsam nesneleri ve yalnızca yan etkisi için oluşturulan nesneler
- C++'ta geçici nesneler: tam ifadenin sonu, `const&` ile ömür uzatma, sarkan referans
- Sınıfsız nesneler: JavaScript nesne değişmezleri, Python'da `SimpleNamespace` ve sözlükler
- C# anonim nesneleri pratikte: JSON, özelliklerini okuyan API'ler ve metodun dışına çıkamamaları
:::

## İki anlam

Birinci anlamda nesnenin türü bellidir, ama onu gösteren bir değişken yoktur: `Console.WriteLine(new Nokta(1, 2))` bir `Nokta` nesnesi kurar, onu metoda verir ve bırakır. İkinci anlamda nesneyi bir değişken tutabilir, ama nesnenin türünün kodda yazılabilecek bir adı yoktur: C#'taki `new { Id = 7, Ad = "Defter" }` ya da JavaScript'teki `{ id: 7, ad: "Defter" }` böyledir.

<OopAnonymousObjectsTwoMeaningsDiagram />

İki anlam birbirinden bağımsızdır. Adsız türden bir nesne hiçbir değişkene atanmadan bir metoda verilebilir; adı olan bir türün nesnesi de hiç adlandırılmadan kullanılabilir. Sayfanın ilk yarısı birinci anlamı, ikinci yarısı ikinci anlamı anlatıyor.

## Değişkene atanmayan nesneler

Bir nesneyi kurup yalnızca o satırda kullanmak çok yaygındır. Aşağıdaki programdaki dört nesnenin hiçbiri bir değişkene atanmadı:

```csharp
using System.Text;

Console.WriteLine(new Nokta(1, 2));

int zar = new Random().Next(1, 7);
Console.WriteLine(zar is >= 1 and <= 6);

string rapor = new StringBuilder()
    .Append("Toplam: ")
    .Append(42)
    .AppendLine(" TL")
    .ToString();
Console.Write(rapor);

Console.WriteLine(new Nokta(1, 2) == new Nokta(1, 2));

record Nokta(int X, int Y);
```

```text
Nokta { X = 1, Y = 2 }
True
Toplam: 42 TL
True
```

Her satırda aynı şey oluyor: `new` bir nesne kurar, onun referansı bir metoda argüman olarak verilir ya da üzerinde bir metot çağrılır, sonra o referansı tutan kimse kalmaz. `new Random()` yalnızca bir kez `Next` çağırmak için kuruldu; zar rastgele olduğu için program sayının kendisini değil, aralıkta olup olmadığını yazdırıyor. `StringBuilder` zincirinde `Append` her seferinde aynı `StringBuilder` nesnesini döndürür (`ReferenceEquals(sb, sb.Append("x"))` denediğinizde `True` verir); zincirin sonunda yalnızca `ToString`'in ürettiği metin `rapor` değişkenine girdi, kurucu nesnenin kendisi bırakıldı. Son satır iki geçici kaydı karşılaştırdı ve kayıtların değer eşitliği sayesinde `True` aldı.

Böyle bir nesneye, ifade bittikten sonra ulaşmanın bir yolu yoktur: Onu ne bir değişken, ne bir alan, ne de bir koleksiyon gösterir. [Nesne yaşam döngüsü](../02-core-concepts/object-lifecycle#erisilebilirlik-kokler-ve-referans-zinciri) konusunda gördüğünüz gibi, köklerden ulaşılamayan bir nesne çöp toplayıcının gözünde çöptür. Bu, nesnenin hemen silindiği anlamına gelmez; yalnızca bir sonraki toplamada toplanabilir hale gelir. Bu tür kısa ömürlü nesnelere geçici nesne (**temporary object**) denir.

Geçici nesne kullanmak bir hata değildir. Yine de çok sık çalışan bir döngüde her turda yeni bir nesne kurmak, toplanacak çöpü artırır. Nesne kurmanın maliyeti [Nesne oluşturma](./object-creation) sayfasında ölçülüyor.

### `using` ile kapsam nesneleri

Bazı nesneler yalnızca "bir şey başladı, bir şey bitti" demek için kurulur. Kurulurken bir işi başlatır, `Dispose` çağrıldığında bitirirler. Böyle bir nesneye çoğu zaman ad vermek gerekmez:

```csharp
using System.Diagnostics;

using (new Zamanlayici("Rapor"))
{
    Thread.Sleep(120);
    Console.WriteLine("  rapor hazırlanıyor");
}

Hesapla();
Console.WriteLine("Program bitti");

static void Hesapla()
{
    using var _ = new Zamanlayici("Hesap");
    Thread.Sleep(60);
    Console.WriteLine("  hesap yapılıyor");
}

sealed class Zamanlayici : IDisposable
{
    private readonly string _ad;
    private readonly Stopwatch _sure = Stopwatch.StartNew();

    public Zamanlayici(string ad)
    {
        _ad = ad;
        Console.WriteLine($"[{_ad}] başladı");
    }

    public void Dispose() => Console.WriteLine($"[{_ad}] bitti: {_sure.ElapsedMilliseconds} ms");
}
```

```text
[Rapor] başladı
  rapor hazırlanıyor
[Rapor] bitti: 134 ms
[Hesap] başladı
  hesap yapılıyor
[Hesap] bitti: 67 ms
Program bitti
```

Süreler her çalıştırmada biraz değişir. İlk blokta nesneye hiç ad verilmedi, ama `using` onu blok bitene kadar elinde tuttu ve blok bitince `Dispose`'unu çağırdı. `Hesapla` metodundaki `using var _ = ...` satırı ise C# 8.0 ile gelen `using` bildirimidir: Nesne, tanımlandığı kapsamın, burada metodun sonunda temizlenir. Değişkenin adı `_` olarak seçildi, çünkü kodda hiç kullanılmıyor; nesnenin tek görevi kapsam bitince `Dispose`'un çağrılmasıdır. `using` deyimi ve bildirimi [Yıkıcı](../02-core-concepts/destructor#using-bildirimi-c-8-0) konusunda anlatıldı.

### Yalnızca yan etkisi için kurulan nesne

Bir nesneyi kurup hiç kullanmamak ise çoğu zaman bir kötü koku (**code smell**) belirtisidir. Aşağıdaki `Gunluk` sınıfının yapıcısı mesajı bir listeye ekliyor; program nesneleri kuruyor ama hiçbirini kullanmıyor:

```csharp
#:property AnalysisModePerformance=All
new Gunluk("Uygulama başladı");
_ = new Gunluk("Ayarlar okundu");
Console.WriteLine(string.Join(" | ", Gunluk.Kayitlar));

sealed class Gunluk
{
    public static List<string> Kayitlar { get; } = [];

    public Gunluk(string mesaj) => Kayitlar.Add(mesaj);
}
```

```text
warning CA1806: <Main>$ creates a new instance of Gunluk which is never used. Pass the instance as an argument to another method, assign the instance to a variable, or remove the object creation if it is unnecessary. (https://learn.microsoft.com/dotnet/fundamentals/code-analysis/quality-rules/ca1806)
Uygulama başladı | Ayarlar okundu
```

CA1806 kuralı Performance kategorisindedir ve Microsoft'un belgesine göre .NET 10 ve .NET 11'de varsayılan olarak yalnızca öneri (**suggestion**) düzeyinde etkindir; bu yüzden derleme çıktısında görünmez. Programın ilk satırı bu kategoriyi açtı. Uyarı yalnızca ilk satır için geldi: `_ = new Gunluk(...)` yazımı, sonucu bilerek attığınızı söyler ve uyarıyı susturur.

Uyarıyı susturmak sorunu çözmez. Okuyan biri `new Gunluk("...")` satırında bir nesne kurulduğunu düşünür; asıl iş ise yapıcının içinde, gizlice yapılır. Amaç bir kayıt eklemekse bunu adıyla söyleyen bir metot yazın: `Gunluk.Yaz("Uygulama başladı");` gibi statik bir metot aynı çıktıyı verir ve ortada hiç kullanılmayan bir nesne kalmaz. Yapıcıda yapılmaması gerekenler [Yapıcı metot](../02-core-concepts/constructor#yapıcıda-yapılmaması-gerekenler) sayfasında, yapıcı türleri ise [Yapıcı Metotlar](../05-constructors/) bölümünde anlatılıyor.

## C++'ta geçici nesneler

C#'ta geçici bir nesnenin ne zaman toplanacağını çöp toplayıcı belirler. C++'ta ise geçici nesnenin ömrü dilin kuralıdır ve yıkıcısının ne zaman çalıştığını yazdırarak görebilirsiniz. cppreference'a göre geçici nesneler, oluşturuldukları tam ifadenin (**full-expression**) değerlendirilmesinin son adımında yok edilir. Bir istisnası vardır: Geçici nesne bir `const` referansa bağlanırsa, ömrü o referansın ömrü kadar uzar.

```cpp
#include <iostream>
#include <string>

struct Iz {
    std::string ad;
    explicit Iz(std::string a) : ad(std::move(a)) { std::cout << "  " << ad << " oluştu\n"; }
    ~Iz() { std::cout << "  " << ad << " yok edildi\n"; }
    int deger() const { return 42; }
};

int main() {
    std::cout << "1. ifade başlıyor\n";
    int x = Iz("geçici").deger() + 1;
    std::cout << "1. ifade bitti, x = " << x << "\n";

    std::cout << "2. const& ile bağlanıyor\n";
    const Iz& r = Iz("bağlı");
    std::cout << "2. r hala yaşıyor: " << r.ad << "\n";

    std::cout << "main bitiyor\n";
}
```

```text
1. ifade başlıyor
  geçici oluştu
  geçici yok edildi
1. ifade bitti, x = 43
2. const& ile bağlanıyor
  bağlı oluştu
2. r hala yaşıyor: bağlı
main bitiyor
  bağlı yok edildi
```

Program Apple clang 21 ile, `clang++ -std=c++20 -Wall -Wextra` komutuyla derlendi. İlk geçici nesne, `deger()` çağrısı ve toplama bittikten hemen sonra, `x`'e atama yapılan satırın sonunda yok edildi. İkincisi `r` referansına bağlandığı için `main`'in sonuna kadar yaşadı.

<OopAnonymousObjectsTemporaryLifetimeDiagram />

Ömür uzatma her bağlamada çalışmaz. Aşağıdaki iki satırın ikisi de bir geçici nesneyi, nesne öldükten sonra da kullanılacak bir şeye bağlıyor:

```cpp
#include <iostream>
#include <string>
#include <string_view>

const std::string& ilki(const std::string& a, const std::string& b) { return a < b ? a : b; }

int main() {
    std::string_view ad = std::string("Ayşe Yılmaz");
    const std::string& kucuk = ilki(std::string("elma"), std::string("armut"));
    std::cout << ad << "\n" << kucuk << "\n";
}
```

```text
warning: object backing the pointer will be destroyed at the end of the full-expression [-Wdangling-gsl]
```

Clang yalnızca ilk satır için uyardı: `string_view` metnin bir kopyası değil, ona bakan bir görünümdür ve gösterdiği geçici `string` satırın sonunda yok edilir. İkinci satır için hiçbir uyarı gelmedi. cppreference bu durumu açıkça anlatır: Bir fonksiyon çağrısında referans parametresine bağlanan geçici nesne, çağrıyı içeren tam ifadenin sonuna kadar yaşar; fonksiyon bu referansı geri döndürürse, döndürülen referans sarkar (**dangling reference**). Program çalıştı ve iki satırı da doğru görünen biçimde yazdı. Bu bir şanstır: Tanımsız davranış (**undefined behavior**), doğru görünen bir sonuç da üretebilir. Aynı `ilki` çağrısını AddressSanitizer ile (`-fsanitize=address -g`) derleyince hata ortaya çıktı:

```text
==77746==ERROR: AddressSanitizer: stack-use-after-scope on address 0x00016cf02637 at pc 0x000102efda7c bp 0x00016cf02500 sp 0x00016cf024f8
```

Adresler her çalıştırmada değişir. C#'ta bu tür bir hata oluşamaz: Bir nesne, ona ulaşan bir referans kaldıkça yaşar ve "yok edilmiş nesneyi gösteren referans" diye bir şey yoktur.

::: tip Akılda tutun
Adsız bir nesne, onu kullanan ifadeden uzun yaşamaz. C#'ta ifade bitince erişilemez olur ve bir sonraki çöp toplamayı bekler. C++'ta tam ifadenin sonunda yıkıcısı çalışır; yalnızca doğrudan bir `const&`'e bağlanırsa ömrü uzar.
:::

## Sınıfsız nesneler: JavaScript ve Python

Anonim nesnenin ikinci anlamı, bir sınıf tanımlamadan nesne kurmaktır. Bunu en çok yapan dil JavaScript'tir.

### JavaScript nesne değişmezleri

MDN, süslü parantezler içinde virgülle ayrılmış ad ve değer çiftlerine nesne başlatıcı ya da nesne değişmezi (**object literal**) der. JavaScript'te en sık kurulan nesneler bunlardır. Aşağıdaki program bir `.mjs` dosyası olarak çalıştırıldı:

```javascript
function baglan({ sunucu, port = 5432, zamanAsimi = 30 } = {}) {
  return `${sunucu}:${port} (zaman aşımı ${zamanAsimi} sn)`;
}

console.log(baglan({ sunucu: "localhost", zamanAsimi: 5 }));

function istatistik(sayilar) {
  const toplam = sayilar.reduce((a, b) => a + b, 0);
  return { toplam, ortalama: toplam / sayilar.length, enBuyuk: Math.max(...sayilar) };
}

const { ortalama, enBuyuk } = istatistik([4, 8, 6]);
console.log(ortalama, enBuyuk);

const nokta = { x: 1, y: 2 };
console.log(Object.getPrototypeOf(nokta) === Object.prototype, nokta.constructor.name);
console.log({ x: 1, y: 2 } === { x: 1, y: 2 });
```

```text
localhost:5432 (zaman aşımı 5 sn)
6 8
true Object
false
```

İlk kullanım bir seçenek nesnesidir (**options object**): `baglan` çağrısındaki nesne hiçbir değişkene atanmadı, hiçbir sınıfı da yok. Fonksiyon parametresini ayrıştırarak alanlarını açıyor; verilmeyen `port` varsayılan değerini aldı. Uzun parametre listeleri yerine böyle bir nesne vermek, çağıran tarafta her değerin adını görünür kılar. İkinci kullanım birden fazla değer döndürmektir: `istatistik` üç değeri tek nesnede döndürüyor, çağıran taraf yalnızca istediklerini ayrıştırıyor.

Son iki satır, sınıfsız nesnenin de bir prototipi olduğunu gösteriyor: Her nesne değişmezi `Object.prototype`'tan kalıtır. Prototip zinciri [Prototip tabanlı programlama](../01-introduction/prototype-based-programming) konusunda anlatıldı. İçerikleri aynı olan iki değişmez ise iki ayrı nesnedir: Her değişmez her değerlendirildiğinde yeni bir nesne kurar ve `===` kimliği karşılaştırır.

### Python: `SimpleNamespace` ve sözlük

Python'da sınıf tanımlamadan alanları olan bir nesne kurmanın standart yolu, Python 3.3 ile gelen `types.SimpleNamespace`'tir:

```python
from types import SimpleNamespace

nokta = SimpleNamespace(x=1, y=2)
nokta.z = 3
print(nokta)
print(nokta.x + nokta.y + nokta.z)
print(nokta == SimpleNamespace(x=1, y=2, z=3))

sozluk = {"x": 1, "y": 2}
print(sozluk["x"])
print(sozluk.x)
```

```text
namespace(x=1, y=2, z=3)
6
True
1
Traceback (most recent call last):
  ...
AttributeError: 'dict' object has no attribute 'x'
```

Belgeye göre `SimpleNamespace`, özelliklerine nokta ile erişilen, özellik eklenip silinebilen ve anlamlı bir `repr` çıktısı veren basit bir `object` alt sınıfıdır. Eşitliği özelliklerine göre karşılaştırır; bu yüzden aynı alanlara sahip iki nesne `True` verdi. Belge onu `class NS: pass` yerine kullanılabilecek bir araç olarak tanıtır, ama yapısı belli kayıtlar için `namedtuple` önerir.

Python'da en sık kullanılan "sınıfsız nesne" ise sözlüktür. Sözlük bir nesnedir, ama alanları özellik değil anahtardır: `sozluk["x"]` çalışır, `sozluk.x` çalışmaz.

## C# anonim nesneleri pratikte

C#'ın anonim türleri [Anonim sınıf](../03-class-structure/anonymous-class) sayfasında anlatıldı: Derleyici adını sizin yazamadığınız bir sınıf üretir, özellikler salt okunurdur, `Equals` değerleri karşılaştırır ve anonim türler en çok LINQ'te kullanılır. Burada bu kurallara değil, anonim nesnelerin gerçek programlarda nerede işe yaradığına bakacağız.

### JSON'a yazmak

Anonim nesnenin en yaygın kullanımı, bir yanıtın biçimini o anda belirlemektir. Bir `Urun` kaydının bütün alanlarını dışarıya vermek istemiyorsanız, yalnızca göndermek istediklerinizi bir anonim nesneye koyarsınız:

```csharp
#:property PublishAot=false
using System.Text.Json;

var urun = new Urun(7, "Defter", 45.5m, "depo-3");
Console.WriteLine(JsonSerializer.Serialize(urun));

var yanit = new { urun.Id, urun.Ad, urun.Fiyat, Stokta = true };
Console.WriteLine(JsonSerializer.Serialize(yanit));

var hata = new { kod = 409, mesaj = "Stok yetersiz" };
Console.WriteLine(JsonSerializer.Serialize(hata));

record Urun(int Id, string Ad, decimal Fiyat, string DepoKodu);
```

```text
{"Id":7,"Ad":"Defter","Fiyat":45.5,"DepoKodu":"depo-3"}
{"Id":7,"Ad":"Defter","Fiyat":45.5,"Stokta":true}
{"kod":409,"mesaj":"Stok yetersiz"}
```

Programın ilk satırı, dosya tabanlı uygulamalarda yansımaya dayalı serileştirme için gereklidir; nedeni [Nesne serileştirme](./object-serialization#yansıma-kaynak-uretimi-ve-publishaot) sayfasında anlatılıyor. İkinci satırdaki `new { urun.Id, urun.Ad, ... }` yazımında özellik adları kaynaktan alındı ve iç depo kodu JSON'a hiç girmedi. Üçüncü nesnenin özellik adları küçük harfle yazıldığı için JSON anahtarları da küçük harfle çıktı: Serileştirici, anonim nesnenin özelliklerini sıradan bir sınıfın özellikleri gibi okur.

Kaynak üretimi ise anonim türlerle çalışmaz. Kaynak üretiminde serileştirilecek her tür `[JsonSerializable(typeof(...))]` ile bildirilir; anonim türün adını `typeof` içine yazamazsınız. Aynı anonim nesneyi yalnızca `UrunYaniti` kaydını tanıyan bir bağlamla serileştirmeyi denediğimizde kayıt sorunsuz yazıldı, anonim nesne ise şu hatayı verdi:

```text
Unhandled exception. System.NotSupportedException: JsonTypeInfo metadata for type '<>f__AnonymousType0`2[System.Int32,System.String]' was not provided by TypeInfoResolver of type 'BaglamJson'. If using source generation, ensure that all root types passed to the serializer have been annotated with 'JsonSerializableAttribute', along with any types that might be serialized polymorphically.
```

Hata iletisindeki `<>f__AnonymousType0` derleyicinin türe verdiği addır; `<` ve `>` işaretleri C#'ta bir tür adında kullanılamadığı için bu adı kodda hiçbir zaman yazamazsınız. Kaynak üretimi kullanan bir uygulamada yanıtlar için küçük kayıtlar tanımlamak gerekir.

### Özelliklerini okuyan API'ler

Bazı API'ler bir `object` parametresi alır ve verdiğiniz nesnenin özelliklerini yansıma ile okur. Anonim nesne, böyle bir API'ye birkaç adlandırılmış değer vermenin en kısa yoludur. Aşağıdaki `Adres` metodu bu fikrin küçük bir örneği:

```csharp
#:property PublishAot=false
using System.Globalization;

Console.WriteLine(Adres("/urunler", new { kategori = "kirtasiye", sayfa = 2, boyut = 20 }));
Console.WriteLine(Adres("/urunler", new { id = 7 }));

static string Adres(string yol, object degerler)
{
    var parcalar = degerler.GetType()
        .GetProperties()
        .Select(p => $"{p.Name}={Convert.ToString(p.GetValue(degerler), CultureInfo.InvariantCulture)}");
    return $"{yol}?{string.Join("&", parcalar)}";
}
```

```text
/urunler?kategori=kirtasiye&sayfa=2&boyut=20
/urunler?id=7
```

`GetType().GetProperties()` yansıma ile çalıştığı için bu programda da ilk satır gerekir. Metot, nesnenin türünü bilmiyor; yalnızca özelliklerinin adlarını ve değerlerini okuyor. Sayıları metne çevirirken kültürden bağımsız olmak için `CultureInfo.InvariantCulture` verildi.

ASP.NET Core aynı yöntemi kullanır. Bir controller'daki `CreatedAtAction(nameof(Getir), new { id = urun.Id }, urun)` çağrısının ikinci parametresi `object routeValues`'dur; belgeye göre bu değer, oluşturulacak adresin rota verisidir. Bu nesneyi okuyan `RouteValueDictionary` türünün belgesi, sözlük olmayan bir nesnenin özellik adlarının anahtar, özellik değerlerinin değer olarak alındığını ve yalnızca public örnek özelliklerinin dikkate alındığını söyler. Minimal API'lerdeki `Results.Ok(new { urun.Id, urun.Ad })` (ASP.NET Core 6.0) da belgeye göre verilen değeri yanıtın gövdesine koyar; anonim nesne burada yanıtın biçimini belirler.

### Metodun dışına çıkamaz

[Anonim sınıf](../03-class-structure/anonymous-class#yalnızca-tanımlandıgı-metodun-icinde) sayfasında gördüğünüz gibi, anonim nesneyi bir metottan döndürmenin tek yolu türü `object` yazmaktır ve o zaman `.Ad` gibi bir erişim CS1061 hatası verir. Akla gelen bir sonraki çözüm `dynamic`'tir: Derleyici denetimi bırakır, üye çalışma anında aranır.

```csharp
#:property PublishAot=false
dynamic ogrenci = EnGenc();
Console.WriteLine(ogrenci.Ad);
Console.WriteLine(ogrenci.Yas + 1);
Console.WriteLine(ogrenci.Soyad);

static object EnGenc() => new { Ad = "Can", Yas = 19 };
```

```text
Can
20
Unhandled exception. Microsoft.CSharp.RuntimeBinder.RuntimeBinderException: '<>f__AnonymousType0<string,int>' does not contain a definition for 'Soyad'
```

`dynamic` de yansıma gibi çalışma anında kod ürettiği için ilk satır burada da gerekir. Var olan özellikler okundu; yazım hatası ise derlemede değil, çalışma anında bir istisna olarak ortaya çıktı. Bu, `dynamic`'in bilinen bedelidir.

Daha az bilinen bir sınır daha var. `EnGenc` metodunu ayrı bir sınıf kitaplığına, `Kutuphane` projesine taşıdık ve programdan o projeye bir referans verdik:

```csharp
// Kutuphane projesi
namespace Kutuphane;

public static class Kaynak
{
    public static object EnGenc() => new { Ad = "Can", Yas = 19 };
}
```

```csharp
#:project Kutuphane/Kutuphane.csproj
#:property PublishAot=false
using Kutuphane;

object nesne = Kaynak.EnGenc();
Console.WriteLine(nesne);
Console.WriteLine(nesne.GetType().GetProperty("Ad")!.GetValue(nesne));

dynamic ogrenci = Kaynak.EnGenc();
Console.WriteLine(ogrenci.Ad);
```

```text
{ Ad = Can, Yas = 19 }
Can
Unhandled exception. Microsoft.CSharp.RuntimeBinder.RuntimeBinderException: 'object' does not contain a definition for 'Ad'
```

`ToString` ve yansıma çalıştı, ama aynı program içinde çalışan `ogrenci.Ad` bu kez hata verdi. Hata iletisi artık anonim türün adını değil, `'object'` diyor. Microsoft'un belgesine göre derleyici anonim türleri `internal sealed class` olarak üretir; yani tür yalnızca kendi derleme biriminin (**assembly**) içinden görülebilir. `dynamic`, üyeleri çağrıyı yapan derleme biriminin erişim haklarıyla arar; `Kutuphane`'nin içindeki `internal` türü göremediği için nesneyi yalnızca bir `object` olarak tanıdı. Bunu doğrulamak için kitaplığa `[assembly: InternalsVisibleTo("baska")]` satırını ekleyip programa (`baska.cs`) kitaplığın `internal` türlerini görme izni verdik; aynı `ogrenci.Ad` satırı bu kez `Can` yazdı. Yansıma ise türün görünürlüğüne takılmadı: `GetType()` nesnenin gerçek türünü verdi ve public `Ad` özelliği okundu.

<OopAnonymousObjectsAssemblyBoundaryDiagram />

Sonuç basittir: Anonim nesne, kurulduğu metodun içinde ya da onu `object` olarak alıp özelliklerini yansıma ile okuyan bir API'ye verilirken kullanışlıdır. Veri metodun dışına bir türle çıkacaksa bir kayıt tanımlayın; seçeneklerin karşılaştırması [Anonim sınıf](../03-class-structure/anonymous-class#anonim-tur-mu-demet-mi-kayıt-mı) sayfasında.

::: warning `dynamic` ile anonim nesne taşımayın
`dynamic` aynı derleme birimi içinde çalışıyor gibi görünür, ama yazım hatalarını çalışma anına erteler ve kod ayrı bir kitaplığa taşındığı gün sessizce bozulur. Derleme sırasında hiçbir uyarı almazsınız; hata, ilk çağrıda `RuntimeBinderException` olarak gelir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| anonim nesne | anonymous object | Ya hiçbir değişkenin adlandırmadığı ya da adı olan bir türü olmayan nesne. |
| anonim tür | anonymous type | Derleyicinin ürettiği, adı kodda yazılamayan tür. |
| geçici nesne | temporary object | Yalnızca bir ifade boyunca kullanılan, sonra erişilemez olan nesne. |
| tam ifade | full-expression | C++'ta geçici nesnelerin sonunda yok edildiği, başka bir ifadenin parçası olmayan ifade. |
| sarkan referans | dangling reference | Artık var olmayan bir nesneyi gösteren referans. |
| tanımsız davranış | undefined behavior | C++'ta dilin sonucunu tanımlamadığı, her şeyin olabildiği durum. |
| nesne değişmezi | object literal | JavaScript'te `{ ad: değer }` biçiminde, sınıf olmadan nesne kuran yazım. |
| seçenek nesnesi | options object | Bir fonksiyona adlandırılmış seçenekleri tek nesnede veren kalıp. |
| kötü koku | code smell | Bir hata olmasa da tasarımda bir soruna işaret eden kod belirtisi. |
| derleme birimi | assembly | .NET'te derlenmiş kodun dağıtım birimi; `internal` görünürlüğün sınırı. |

## Özet

::: tip Özet
- "Anonim nesne" iki anlama gelir: hiçbir değişkenin adlandırmadığı nesne ve adı olan bir türü olmayan nesne.
- Değişkene atanmayan bir nesne, onu kullanan ifade bitince erişilemez olur ve bir sonraki çöp toplamada toplanabilir.
- `using (new X())` ve `using var _ = new X()` (C# 8.0), adsız bir nesnenin `Dispose`'unu kapsamın sonunda çağırır.
- Yalnızca yapıcısının yan etkisi için kurulan nesne bir kötü kokudur. `_ =` CA1806 uyarısını susturur ama sorunu çözmez; işi adıyla söyleyen bir metoda taşıyın.
- C++'ta geçici nesne tam ifadenin sonunda yok edilir. `const&`'e doğrudan bağlanırsa ömrü uzar; `string_view` ya da döndürülen bir referans ise sarkar.
- JavaScript'te nesne değişmezleri seçenek nesneleri ve çoklu dönüş değerleri için kullanılır. Python'da `SimpleNamespace` sınıfsız ama alanlı bir nesnedir.
- C# anonim nesneleri JSON yanıtlarının ve özelliklerini yansıma ile okuyan API'lerin (rota değerleri gibi) argümanı olarak kullanışlıdır. Kaynak üretimli JSON onları serileştiremez.
- Anonim tür `internal`'dır. `dynamic` ile okumak yalnızca aynı derleme biriminde çalışır; veri metodun dışına çıkacaksa bir kayıt tanımlayın.
:::

## Kaynaklar

- [Microsoft Learn: Anonymous types](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/anonymous-types)
- [Microsoft Learn: using statement](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/using)
- [Microsoft Learn: CA1806: Do not ignore method results](https://learn.microsoft.com/en-us/dotnet/fundamentals/code-analysis/quality-rules/ca1806)
- [Microsoft Learn: RouteValueDictionary constructor](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.routing.routevaluedictionary.-ctor)
- [Microsoft Learn: ControllerBase.CreatedAtAction](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.mvc.controllerbase.createdataction)
- [Microsoft Learn: Results.Ok](https://learn.microsoft.com/en-us/dotnet/api/microsoft.aspnetcore.http.results.ok)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [cppreference: Lifetime](https://en.cppreference.com/w/cpp/language/lifetime.html)
- [cppreference: Reference initialization](https://en.cppreference.com/w/cpp/language/reference_initialization.html)
- [MDN: Object initializer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer)
- [Python: types.SimpleNamespace](https://docs.python.org/3/library/types.html)
