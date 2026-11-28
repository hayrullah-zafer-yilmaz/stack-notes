---
title: Ters serileştirme (Object Deserialization)
description: Metinden ya da baytlardan nesne kurmak; System.Text.Json'ın yapıcı seçimi, init ve required, eksik, fazla ve farklı harfle yazılmış alanlar, tür uyuşmazlıkları, yapıcıdaki denetimin atlanması ve geçerli durumun korunması, çok biçimli okuma, güvenilmeyen veri, BinaryFormatter, Java ve pickle riskleri, JavaScript'te JSON.parse, reviver ve prototip kirlenmesi.
---

# Ters serileştirme (Object Deserialization)

Ters serileştirme (**deserialization**), serileştirilmiş bir metinden ya da bayt dizisinden yeniden nesne kurmaktır. Yazma tarafı [Nesne serileştirme](./object-serialization) sayfasında anlatıldı. Okuma tarafı daha zordur: Nesneyi siz değil serileştirici kurar, hangi yapıcıyı çağıracağına ve eksik ya da beklenmedik verinin ne olacağına o karar verir.

Okunan veri programın dışından gelir. Bu yüzden okuma, aynı zamanda bir güvenlik sınırıdır: Yanlış kurulmuş bir nesne programın kurallarını bozabilir, yanlış seçilmiş bir serileştirici ise saldırganın kod çalıştırmasına izin verebilir. Bu sayfadaki C# örnekleri `#:property PublishAot=false` satırıyla başlar; nedeni [Nesne serileştirme](./object-serialization#yansıma-kaynak-uretimi-ve-publishaot) sayfasında.

::: info Bu konuda
- Serileştirici nesneyi nasıl kurar: yapıcı seçimi
- `init` ve `required`
- Eksik, fazla ve farklı harfle yazılmış alanlar; tür uyuşmazlıkları
- Geçerli durum: yapıcıdaki denetimin atlanması ve çözümleri
- Çok biçimli okuma ve tür ayırıcı
- Güvenilmeyen veri: `BinaryFormatter`, Java ve Python'ın `pickle`'ı
- JavaScript: `JSON.parse`, `reviver` ve prototip kirlenmesi
:::

## Serileştirici nesneyi nasıl kurar?

`System.Text.Json`'ın belgesi yapıcı seçimini şöyle anlatır: `[JsonConstructor]` niteliğiyle işaretlenmiş bir yapıcı varsa o kullanılır. İşaret yoksa ve `public` parametresiz bir yapıcı varsa, her zaman o kullanılır. Bir sınıfın tek yapıcısı parametreliyse o yapıcı kullanılır. Aşağıdaki program aynı JSON'u dört farklı sınıfa okuyor ve hangi kodun çalıştığını yazdırıyor:

```csharp
#:property PublishAot=false

using System.Text.Json;
using System.Text.Json.Serialization;

string json = """{"Ad":"Mert","Yas":30}""";

Console.WriteLine("1) Parametresiz yapıcı ve set:");
JsonSerializer.Deserialize<KisiSinif>(json);

Console.WriteLine($"2) Konumsal kayıt: {JsonSerializer.Deserialize<KisiKayit>(json)}");

Console.WriteLine("3) [JsonConstructor] ile seçilen yapıcı:");
JsonSerializer.Deserialize<KisiSecilmis>(json);

Console.WriteLine("4) İki yapıcı, hiçbiri işaretli değil:");
JsonSerializer.Deserialize<KisiKararsiz>(json);

class KisiSinif
{
    public KisiSinif() => Console.WriteLine("   yapıcı çalıştı");

    public string Ad { get; set { Console.WriteLine($"   Ad = {value}"); field = value; } } = "";
    public int Yas { get; set { Console.WriteLine($"   Yas = {value}"); field = value; } }
}

record KisiKayit(string Ad, int Yas);

class KisiSecilmis
{
    public KisiSecilmis(string ad) => Ad = ad;

    [JsonConstructor]
    public KisiSecilmis(string ad, int yas) : this(ad)
    {
        Yas = yas;
        Console.WriteLine($"   KisiSecilmis(ad: {ad}, yas: {yas})");
    }

    public string Ad { get; }
    public int Yas { get; }
}

class KisiKararsiz
{
    public KisiKararsiz(string ad) => Ad = ad;
    public KisiKararsiz(string ad, int yas) : this(ad) => Yas = yas;

    public string Ad { get; }
    public int Yas { get; }
}
```

```text
1) Parametresiz yapıcı ve set:
   yapıcı çalıştı
   Ad = Mert
   Yas = 30
2) Konumsal kayıt: KisiKayit { Ad = Mert, Yas = 30 }
3) [JsonConstructor] ile seçilen yapıcı:
   KisiSecilmis(ad: Mert, yas: 30)
4) İki yapıcı, hiçbiri işaretli değil:
Unhandled exception. System.NotSupportedException: Deserialization of types without a parameterless constructor, a singular parameterized constructor, or a parameterized constructor annotated with 'JsonConstructorAttribute' is not supported. Type 'KisiKararsiz'. Path: $ | LineNumber: 0 | BytePositionInLine: 1.
```

- **Parametresiz yapıcı ve `set`.** Önce boş bir nesne kuruldu, değerler sonra tek tek `set` erişimcilerinden yazıldı. Erişimcilerdeki `field` sözcüğü (C# 14), `set`'in ne zaman çağrıldığını görmek için yazdırma eklemeyi kolaylaştırıyor ([Özellik](../02-core-concepts/property)).
- **Konumsal kayıt.** Kaydın tek bir yapıcısı var ve değerler o yapıcıya parametre olarak verildi. Belgeye göre parametre adları özellik adlarıyla eşleşmelidir ve eşleşme büyük küçük harfe duyarsızdır: `ad` parametresi `Ad` özelliğine bağlanır.
- **`[JsonConstructor]`** iki yapıcıdan hangisinin kullanılacağını söyledi; değerler yine parametre olarak geldi.
- **Seçim yapılamayınca** okuma `NotSupportedException` ile durdu. Parametre adı hiçbir özelliğe uymayan bir yapıcı da (`KisiUyumsuz(string isim)` gibi) bu sayfa için yapılan denemede `InvalidOperationException` verdi: "Each parameter in the deserialization constructor on type 'KisiUyumsuz' must bind to an object property or field on deserialization."

<OopObjectDeserializationConstructorDiagram />

Her serileştirici yapıcı çağırmaz. Bazıları nesneyi hiçbir yapıcı ya da alan başlatıcısı çalıştırmadan oluşturur; .NET'te bunun yolu [Nesne oluşturma](./object-creation#yapıcısız-nesne-getuninitializedobject) sayfasında gösterildi. Java'nın yerleşik serileştirmesinin, okurken alan başlatıcısını çalıştırmadığı da [Nesne serileştirme](./object-serialization#java-serializable-ve-objectoutputstream) sayfasında görüldü.

## `init` ve `required`

`init` erişimcisi (C# 9) yalnızca nesne kurulurken yazılabilen özellikler tanımlar ([Nesne başlatma](../02-core-concepts/object-initialization#init-yalnızca-baslatma-sırasında)); serileştirici de nesneyi kurarken bu erişimciyi kullanabilir. C# 11 ile gelen `required` ise bir özelliğin başlatılmasını zorunlu kılar ([Nesne başlatma](../02-core-concepts/object-initialization#required-baslatılması-zorunlu-uyeler)). `System.Text.Json` .NET 7'den beri bu zorunluluğa uyar: Belgeye göre zorunlu özelliklerden biri JSON'da yoksa `Deserialize` metotları `JsonException` fırlatır.

```csharp
#:property PublishAot=false

using System.Text.Json;

try
{
    JsonSerializer.Deserialize<Kullanici>("""{"Ad":"Mert"}""");
}
catch (JsonException hata)
{
    Console.WriteLine($"JsonException: {hata.Message}");
}

Kullanici bos = JsonSerializer.Deserialize<Kullanici>("""{"Eposta":null,"Ad":"Mert"}""")!;
Console.WriteLine($"Eposta null mu? {bos.Eposta is null}");

var siki = new JsonSerializerOptions { RespectNullableAnnotations = true };
JsonSerializer.Deserialize<Kullanici>("""{"Eposta":null,"Ad":"Mert"}""", siki);

class Kullanici
{
    public required string Eposta { get; init; }
    public string Ad { get; init; } = "";
}
```

```text
JsonException: JSON deserialization for type 'Kullanici' was missing required properties including: 'Eposta'.
Eposta null mu? True
Unhandled exception. System.Text.Json.JsonException: The property or field 'Eposta' on type 'Kullanici' doesn't allow setting null values. Consider updating its nullability annotation. Path: $.Eposta | LineNumber: 0 | BytePositionInLine: 14.
```

`Eposta` hiç gelmeyince okuma reddedildi. Ama `"Eposta":null` kabul edildi ve null olmaması gereken bir `string` özelliğe null yazıldı: `required` alanın **var olmasını** denetler, değerini denetlemez. Null olamayan başvuru türlerinin (`string` ile `string?` farkı, [Referans](../02-core-concepts/reference#bos-olabilen-referans-turleri)) okurken de uygulanması için .NET 9 ile gelen `RespectNullableAnnotations` seçeneği açılır. Belge, bu seçeneğin eksik bir özellik için hata vermediğini de not eder; iki denetim birbirini tamamlar.

## Eksik, fazla ve farklı yazılmış alanlar

Gelen JSON çoğu zaman sınıfınızla birebir aynı değildir. Aşağıdaki program aynı `Urun` sınıfına yedi farklı JSON okuyor:

```csharp
#:property PublishAot=false

using System.Text.Json;
using System.Text.Json.Serialization;

Oku("""{"Ad":"Kalem","Fiyat":12}""");
Oku("""{"Ad":"Kalem"}""");
Oku("""{"Ad":"Kalem","Fiyat":12,"Renk":"mavi"}""");
Oku("""{"Ad":"Kalem","Fiyat":12,"Renk":"mavi"}""", new() { UnmappedMemberHandling = JsonUnmappedMemberHandling.Disallow });
Oku("""{"ad":"Kalem","fiyat":12}""");
Oku("""{"Ad":"Kalem","Fiyat":"12"}""");
Oku("""{"ad":"Kalem","fiyat":"12"}""", new(JsonSerializerDefaults.Web));

static void Oku(string json, JsonSerializerOptions? secenekler = null)
{
    try
    {
        Urun urun = JsonSerializer.Deserialize<Urun>(json, secenekler)!;
        Console.WriteLine($"Ad = '{urun.Ad}', Fiyat = {urun.Fiyat}");
    }
    catch (JsonException hata)
    {
        Console.WriteLine($"JsonException: {hata.Message}");
    }
}

class Urun
{
    public string Ad { get; set; } = "";
    public int Fiyat { get; set; }
}
```

```text
Ad = 'Kalem', Fiyat = 12
Ad = 'Kalem', Fiyat = 0
Ad = 'Kalem', Fiyat = 12
JsonException: The JSON property 'Renk' could not be mapped to any .NET member contained in type 'Urun'.
Ad = '', Fiyat = 0
JsonException: The JSON value could not be converted to System.Int32. Path: $.Fiyat | LineNumber: 0 | BytePositionInLine: 26.
Ad = 'Kalem', Fiyat = 12
```

Satır satır:

1. **Tam veri** beklendiği gibi okundu.
2. **Eksik alan sessizce varsayılan değeri aldı.** `Fiyat` gelmedi ve `0` oldu. Hata ya da uyarı yok; sıfır fiyatlı bir ürün ile fiyatı hiç gönderilmemiş bir ürün ayırt edilemiyor.
3. **Fazla alan yok sayıldı.** Belgeye göre sınıfta karşılığı olmayan JSON özellikleri varsayılan olarak "basitçe yok sayılır".
4. **`JsonUnmappedMemberHandling.Disallow` (.NET 8)** bunu hataya çevirdi. Gönderenin yazım hatasını (`"Fiyt"` gibi) yakalamak isteyen bir API için kullanışlıdır.
5. **Farklı harfle yazılmış adlar hiç eşleşmedi.** Belgeye göre eşleştirme varsayılan olarak büyük küçük harfe duyarlıdır. Sonuç bir hata değil, bomboş bir nesnedir.
6. **Tür uyuşmazlığı hata verdi.** `"12"` bir metindir, `int` beklenen yere yazılamaz. Mesajdaki `Path: $.Fiyat` hatanın JSON'daki yerini gösterir; iç içe bir nesnede `$.Kalemler[0].Adet` gibi tam bir yol yazar.
7. **Web varsayılanları** (`JsonSerializerDefaults.Web`) iki sorunu birden çözdü: Belgeye göre bu ayarlar adları büyük küçük harfe duyarsız eşleştirir ve tırnak içindeki sayıları kabul eder (`JsonNumberHandling.AllowReadingFromString`). ASP.NET Core bu varsayılanlarla çalışır.

<OopObjectDeserializationMembersDiagram />

::: warning Sessizlik bir hatayı saklayabilir
2., 3. ve 5. satırlarda hiçbir hata çıkmadı, ama nesne gönderenin kastettiği şey değil. Yazan tarafta bir özelliğin adı değiştiğinde ([Sürümleme](./object-serialization#surumleme)) okuyan taraf tam olarak bu sessiz boşluğu görür. Vazgeçilmez alanları `required` yapın, beklenmeyen alanları gerekiyorsa `Disallow` ile reddedin.
:::

## Geçerli durum: yapıcıdaki denetim atlanabilir

Bir sınıf kuralını yapıcısında korur ([Sınıf](../02-core-concepts/class#sınıf-degismezi-sınıfın-her-zaman-korudugu-kural)). Ama serileştirici, yukarıdaki sıraya göre parametresiz bir yapıcı bulursa onu seçer ve değerleri sonra yazar. Kuralı koruyan yapıcı hiç çalışmaz:

```csharp
#:property PublishAot=false

using System.Text.Json;
using System.Text.Json.Serialization;

string json = """{"Baslangic":"2026-12-10","Bitis":"2026-12-07"}""";

IzinTalebi talep = JsonSerializer.Deserialize<IzinTalebi>(json)!;
Console.WriteLine($"IzinTalebi: {talep.GunSayisi} gün");

JsonSerializer.Deserialize<GuvenliIzinTalebi>(json);

class IzinTalebi
{
    public IzinTalebi() { }

    public IzinTalebi(DateOnly baslangic, DateOnly bitis)
    {
        if (bitis < baslangic)
            throw new ArgumentException("Bitiş tarihi başlangıçtan önce olamaz.");
        Baslangic = baslangic;
        Bitis = bitis;
    }

    public DateOnly Baslangic { get; init; }
    public DateOnly Bitis { get; init; }
    public int GunSayisi => Bitis.DayNumber - Baslangic.DayNumber + 1;
}

class GuvenliIzinTalebi
{
    [JsonConstructor]
    public GuvenliIzinTalebi(DateOnly baslangic, DateOnly bitis)
    {
        if (bitis < baslangic)
            throw new ArgumentException("Bitiş tarihi başlangıçtan önce olamaz.");
        Baslangic = baslangic;
        Bitis = bitis;
    }

    public DateOnly Baslangic { get; }
    public DateOnly Bitis { get; }
}
```

```text
IzinTalebi: -2 gün
Unhandled exception. System.ArgumentException: Bitiş tarihi başlangıçtan önce olamaz.
```

`IzinTalebi`'nin parametresiz yapıcısı, belki başka bir kütüphane istediği için eklenmişti. Serileştirici onu seçti, tarihleri `init` erişimcilerinden yazdı ve eksi iki günlük bir izin talebi ortaya çıktı. Aynı tarihlerle `new IzinTalebi(...)` çağrısı ise bu sayfa için yapılan denemede `ArgumentException` verdi. Aynı sorun `with` ifadesinde de görülür ([Değişmez sınıf](../03-class-structure/immutable-class#with-yapıcıdaki-dogrulamayı-atlar)): Yapıcıdan geçmeyen her yol, yapıcıdaki kuralı da atlar.

`GuvenliIzinTalebi` nesnesini yalnızca yapıcısı kurabilir: Parametresiz yapıcısı yoktur, özelliklerinin `set`'i de yoktur. Serileştirici değerleri yapıcıya verdi ve yapıcının fırlattığı `ArgumentException` olduğu gibi çağırana ulaştı. Sınıfın tek yapıcısı olduğu için `[JsonConstructor]` burada zorunlu değildir; yazmak niyeti açık eder.

Yapıcıyı değiştiremediğiniz durumlarda iki yol daha vardır. Birincisi, denetimi okumadan sonra yapmaktır: `IJsonOnDeserialized` arayüzünü (.NET 6) uygulayan bir sınıfın `OnDeserialized` metodu, serileştirici nesneyi doldurduktan sonra çağrılır. Denetim oraya yazıldığında aynı JSON, bu sayfa için yapılan denemede `InvalidOperationException` ile reddedildi. İkincisi, JSON'u yalnızca veri taşıyan bir DTO'ya okuyup asıl nesneyi kendi yapıcısıyla ya da bir fabrika metoduyla kurmaktır. Böylece dışarıdan gelen veri her zaman aynı kapıdan geçer.

::: tip Akılda tutun
Dışarıdan okunan bir nesneye, yapıcısından geçtiğini görmeden güvenmeyin. Kurallı sınıfları ya yapıcı üzerinden okuyun ya da okuduktan sonra denetleyin.
:::

## Çok biçimli okuma

[Nesne serileştirme](./object-serialization#cok-bicimli-turler) sayfasında `[JsonDerivedType]` ile her nesnenin başına bir `$type` tür ayırıcısı yazıldı. Okuma tarafında bu ayırıcı, hangi sınıfın kurulacağını seçer:

```csharp
#:property PublishAot=false

using System.Text.Json;
using System.Text.Json.Serialization;

string json = """
    [
      {"$type":"eposta","Baslik":"Onay","Adres":"mert@ornek.com"},
      {"$type":"sms","Baslik":"Kod","Telefon":"555"},
      {"Baslik":"Duyuru"}
    ]
    """;

foreach (Bildirim bildirim in JsonSerializer.Deserialize<List<Bildirim>>(json)!)
    Console.WriteLine($"{bildirim.GetType().Name,-16} {bildirim.Baslik}");

JsonSerializer.Deserialize<Bildirim>("""{"$type":"System.IO.FileInfo","Baslik":"x"}""");

[JsonDerivedType(typeof(EpostaBildirimi), "eposta")]
[JsonDerivedType(typeof(SmsBildirimi), "sms")]
class Bildirim { public string Baslik { get; set; } = ""; }
class EpostaBildirimi : Bildirim { public string Adres { get; set; } = ""; }
class SmsBildirimi : Bildirim { public string Telefon { get; set; } = ""; }
```

```text
EpostaBildirimi  Onay
SmsBildirimi     Kod
Bildirim         Duyuru
Unhandled exception. System.Text.Json.JsonException: Read unrecognized type discriminator id 'System.IO.FileInfo'. Path: $ | LineNumber: 0 | BytePositionInLine: 39.
```

`"eposta"` bir `EpostaBildirimi`, `"sms"` bir `SmsBildirimi` kurdu; ayırıcısı olmayan nesne temel türde kaldı. Son satırda JSON, .NET'te gerçekten var olan bir türün adını yazdı ve reddedildi. Ayırıcı bir tür adı değil, sizin verdiğiniz kısa bir etikettir ve yalnızca listelediğiniz türlere karşılık gelir. Veri, programın içindeki herhangi bir sınıfı seçebilseydi, o sınıfın yapıcısını ve `set` erişimcilerini de çalıştırabilirdi. Aşağıdaki bölüm, bunun neden bir güvenlik açığı olduğunu anlatıyor.

## Güvenilmeyen veri

Güvenilmeyen veri (**untrusted data**), sizin üretmediğiniz ve doğrulayamadığınız her veridir: bir HTTP isteğinin gövdesi, yüklenen bir dosya, başka bir sistemden gelen bir kuyruk mesajı, bir çerez. OWASP'ın ters serileştirme rehberi, dillerin yerleşik ters serileştirme mekanizmalarının güvenilmeyen veriyle çalışırken kötü amaçla kullanılabileceğini söyler. Asıl ayrım, kurulacak türü kimin seçtiğidir:

<OopObjectDeserializationTrustDiagram />

JSON ile `System.Text.Json`'da türü kod seçer: `Deserialize<Siparis>` yalnızca bir `Siparis` kurar. İkili ve dile özgü biçimlerde ise akışın kendisi sınıf ya da fonksiyon adı taşır ve okuyucu o adı izler.

::: danger `BinaryFormatter`'ı hiçbir zaman kullanmayın
.NET'in eski ikili serileştiricisi `BinaryFormatter`, rehberin deyişiyle sınırsız çok biçimli okuma (*unrestricted polymorphic deserialization*) yapar: kurulacak türü kod değil, akış belirler. Rehber, saldırganın bu yolla hedef süreçte kod çalıştırabileceğini söyler. Microsoft'un güvenlik rehberi açıktır: `BinaryFormatter` güvensizdir ve güvenli hale getirilemez; `Deserialize` metodu güvenilmeyen girdiyle **hiçbir zaman** güvenli değildir. Belgeye göre .NET 9'dan beri çalışma zamanında `BinaryFormatter`'ın bir uygulaması yoktur; API'ler duruyor ama her çağrı `PlatformNotSupportedException` fırlatır. Bu sayfa için .NET 11 SDK ile denendiğinde `new BinaryFormatter()` satırı `error SYSLIB0011: 'BinaryFormatter' is obsolete` hatasıyla derlenmedi; hata bastırılınca da çalışma anında "BinaryFormatter serialization and deserialization have been removed." mesajı geldi. Eski kodda görürseniz, verinin biçimini JSON gibi türü kodun seçtiği bir biçime taşıyın.
:::

**Java.** `ObjectInputStream`'in belgesi tek cümleyle uyarır: Güvenilmeyen verinin ters serileştirilmesi doğası gereği tehlikelidir ve bundan kaçınılmalıdır. Akış, kurulacak sınıfların adlarını taşır ve okuyucu bu sınıfların okuma sırasında çalışan kodunu çağırır. OWASP rehberi, programın sınıf yolunda bulunan ve tek başına zararsız olan bu tür sınıflara "gadget" adını verir ve yenilerinin bulunmaya devam edeceğini söyler. Saldırgan, bu sınıfları bir zincire dizen bir akış hazırlar; zincirin sonunda istediği kod çalışır. Java belgesi, okunacak sınıfları sınırlayan serileştirme filtrelerini önerir, ama OWASP filtrelemenin keyfi güvenilmeyen ters serileştirmeyi güvenli yapmadığını da not eder.

**Python.** `pickle` bir nesneyi yazarken onun `__reduce__` metodunu çağırır. Bu metot, nesneyi geri kurmak için çağrılacak bir fonksiyon ile argümanlarını döndürür; okuyan taraf o fonksiyonu o argümanlarla çağırır. Aşağıdaki zararsız örnekte fonksiyon `print`'tir:

```python
import pickle


class Tuzak:
    def __reduce__(self):
        return (print, ("Bu satırı pickle.loads yazdırdı.",))


baytlar = pickle.dumps(Tuzak())
print("Gelen veri:", baytlar[:40], "...")

sonuc = pickle.loads(baytlar)
print("loads dönüş değeri:", sonuc)
```

```text
Gelen veri: b'\x80\x05\x95A\x00\x00\x00\x00\x00\x00\x00\x8c\x08builtins\x94\x8c\x05print\x94\x93\x94\x8c$Bu sat' ...
Bu satırı pickle.loads yazdırdı.
loads dönüş değeri: None
```

Baytların içinde `builtins` ve `print` adları açıkça duruyor: Veri, çağrılacak fonksiyonu kendisi seçti. `pickle.loads` bir `Tuzak` nesnesi kurmadı; `print`'i çağırdı ve onun dönüş değerini (`None`) döndürdü. Okuyan programda `Tuzak` sınıfının bulunması bile gerekmez, çünkü akış yalnızca `builtins.print` adını taşır.

::: danger Güvenilmeyen bir `pickle` verisini okumak, kod çalıştırmaktır
Python belgesi açıkça uyarır: `pickle` modülü güvenli değildir; yalnızca güvendiğiniz veriyi okuyun, çünkü kötü niyetle hazırlanmış bir `pickle` verisi okunurken istediği kodu çalıştırabilir. Örnekteki `print` yerine bir saldırgan, dosya silen ya da ağ bağlantısı açan bir fonksiyon yazar. Dışarıdan gelen veri için `json` kullanın.
:::

## JavaScript: `JSON.parse`

JavaScript'te `JSON.parse` her zaman düz nesneler, diziler ve ilkel değerler üretir. Hiçbir sınıfı bilmez. Aşağıdaki dosyayı `node oku.mjs` ile çalıştırdık:

```javascript
class Siparis {
  constructor(no, tarih) {
    this.no = no;
    this.tarih = tarih;
  }

  ozet() {
    return `#${this.no} (${this.tarih.toISOString().slice(0, 10)})`;
  }
}

const json = JSON.stringify(new Siparis(1001, new Date(Date.UTC(2026, 11, 4))));
const duz = JSON.parse(json);

console.log(duz instanceof Siparis, typeof duz.tarih, typeof duz.ozet);

const canli = JSON.parse(json, (anahtar, deger) => {
  if (anahtar === 'tarih') return new Date(deger);
  if (anahtar === '') return new Siparis(deger.no, deger.tarih);
  return deger;
});

console.log(canli instanceof Siparis, canli.ozet());
```

```text
false string undefined
true #1001 (2026-12-04)
```

Okunan nesne bir `Siparis` değil, prototipi `Object.prototype` olan düz bir nesnedir: `ozet` metodu yoktur, tarih de bir metindir. İkinci parametre olan dönüştürücü fonksiyon (**reviver**) her anahtar için, içteki değerlerden dışa doğru çağrılır ve döndürdüğü değer o anahtarın yeni değeri olur. Burada önce `tarih` metni bir `Date`'e, en sonda boş anahtarla gelen kök nesne bir `Siparis`'e çevrildi.

### `__proto__` anahtarı ve prototip kirlenmesi

MDN'e göre bir JSON metninin aynı yazılışlı JavaScript ifadesinden farklı bir değer ürettiği tek durum `"__proto__"` anahtarıdır. Bir nesne değişmezinde `__proto__` nesnenin prototipini ayarlar ([Prototip tabanlı programlama](../01-introduction/prototype-based-programming#proto-ve-object-setprototypeof)). `JSON.parse` ise onu sıradan bir kendi özelliği olarak oluşturur. Bu fark tek başına zararsızdır; tehlike, okunan nesneyi başka bir nesneye özyinelemeli olarak kopyalayan saf bir birleştirme fonksiyonunda başlar:

```javascript
function birlestir(hedef, kaynak) {
  for (const anahtar in kaynak) {
    if (typeof kaynak[anahtar] === 'object' && kaynak[anahtar] !== null) {
      hedef[anahtar] ??= {};
      birlestir(hedef[anahtar], kaynak[anahtar]);
    } else {
      hedef[anahtar] = kaynak[anahtar];
    }
  }
  return hedef;
}

const gelen = JSON.parse('{"tema":"koyu","__proto__":{"yonetici":true}}');
console.log(Object.keys(gelen));

const literal = { __proto__: { yonetici: true } };
console.log(Object.keys(literal));

const ayarlar = birlestir({}, gelen);
const baskaKullanici = {};
console.log(ayarlar.tema, baskaKullanici.yonetici);
```

```text
[ 'tema', '__proto__' ]
[]
koyu true
```

`JSON.parse`'ın ürettiği nesnede `__proto__` sıradan bir anahtar olarak listelendi; nesne değişmezinde ise listelenmedi, çünkü orada prototipi ayarladı. `birlestir`, `hedef["__proto__"]` yazdığında hedefin kendi özelliğine değil, prototipine, yani bütün nesnelerin paylaştığı `Object.prototype`'a ulaştı ve ona `yonetici: true` ekledi. Sonuç: Programdaki hiçbir ilgisi olmayan boş bir nesne bile artık `yonetici` özelliğini taşıyor. MDN bu açığı prototip kirlenmesi (**prototype pollution**) diye adlandırır: Saldırganın bir nesnenin prototipine özellik ekleyebilmesi ya da oradaki özellikleri değiştirebilmesi.

::: danger Dışarıdan gelen anahtarları körü körüne kopyalamayın
MDN'in önerdiği savunmalar şunlardır: Doğrulama sırasında `__proto__`, `constructor` ve `prototype` anahtarlarını reddetmek; kullanıcıdan gelen anahtarlar için düz nesne yerine `Map` kullanmak; prototipi olmayan nesneler (`Object.create(null)`) oluşturmak. Örnekteki `birlestir`, `for...in` yerine `Object.keys` ile dolaşıp bu üç anahtarı atlayacak şekilde değiştirildiğinde aynı çıktının son satırı `koyu undefined` oldu: `Object.prototype`'a dokunulmadı.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| ters serileştirme | deserialization | Serileştirilmiş metinden ya da baytlardan yeniden nesne kurmak. |
| parametresiz yapıcı | parameterless constructor | Hiç parametre almayan yapıcı; serileştirici varsa onu seçer ve değerleri sonra yazar. |
| zorunlu özellik | required property | `required` ile işaretlenen, JSON'da bulunmazsa okumanın reddedildiği özellik. |
| eşleşmeyen alan | unmapped member | JSON'da olup sınıfta karşılığı olmayan özellik. |
| tür uyuşmazlığı | type mismatch | JSON değerinin, yazılacağı özelliğin türüne çevrilememesi. |
| tür ayırıcı | type discriminator | Çok biçimli JSON'da kurulacak alt türü seçen etiket (`$type`). |
| güvenilmeyen veri | untrusted data | Sizin üretmediğiniz ve doğrulayamadığınız her veri. |
| gadget | gadget | Programda zaten bulunan ve ters serileştirme sırasında saldırgan tarafından zincire dizilen zararsız görünümlü sınıf. |
| dönüştürücü fonksiyon | reviver | `JSON.parse`'a verilen ve her değeri okunurken dönüştüren fonksiyon. |
| prototip kirlenmesi | prototype pollution | Saldırganın paylaşılan bir prototipe özellik ekleyebilmesi ya da değiştirebilmesi. |

## Özet

::: tip Özet
- `System.Text.Json` önce `[JsonConstructor]` ile işaretli yapıcıyı, yoksa `public` parametresiz yapıcıyı, yoksa tek parametreli yapıcıyı kullanır. Hiçbiri yoksa `NotSupportedException` verir. Parametre adları özellik adlarıyla, harf farkı gözetilmeden eşleşmelidir.
- `required` (C# 11, .NET 7'den beri) eksik alanı reddeder ama `null` değeri reddetmez; bunun için `RespectNullableAnnotations` (.NET 9) gerekir.
- Eksik alanlar sessizce varsayılan değer alır, fazla alanlar sessizce yok sayılır, farklı harfle yazılmış adlar sessizce eşleşmez. `Disallow` (.NET 8) ve Web varsayılanları bu davranışları değiştirir.
- Tür uyuşmazlığı, JSON'daki yeri gösteren bir `Path` ile `JsonException` verir.
- Parametresiz yapıcıyla kurulan nesnede yapıcıdaki denetim çalışmaz. Kurallı sınıfları yapıcıdan geçirerek okuyun ya da okuduktan sonra denetleyin.
- `$type` yalnızca listelenen türleri kurabilir; tanımadığı bir değer `JsonException` verir.
- Akışın tür ya da fonksiyon seçtiği biçimler (`BinaryFormatter`, Java'nın yerleşik serileştirmesi, `pickle`) güvenilmeyen veriyle kod çalıştırmaya açıktır. `BinaryFormatter` .NET 9'dan beri çalışmaz.
- `JSON.parse` düz nesneler üretir; sınıfları ve tarihleri bir `reviver` ile geri kurarsınız. `"__proto__"` anahtarını saf bir birleştirmeye vermek prototip kirlenmesine yol açar.
:::

## Kaynaklar

- [Microsoft Learn: Use immutable types and properties (System.Text.Json)](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/immutability)
- [Microsoft Learn: Require properties for deserialization](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/required-properties)
- [Microsoft Learn: Respect nullable annotations](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/nullable-annotations)
- [Microsoft Learn: Handle unmapped members during deserialization](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/missing-members)
- [Microsoft Learn: How to enable case-insensitive property name matching](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/character-casing)
- [Microsoft Learn: How to allow some kinds of invalid JSON](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/invalid-json)
- [Microsoft Learn: How to instantiate JsonSerializerOptions](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/configure-options)
- [Microsoft Learn: How to serialize properties of derived classes](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/polymorphism)
- [Microsoft Learn: IJsonOnDeserialized Interface](https://learn.microsoft.com/en-us/dotnet/api/system.text.json.serialization.ijsonondeserialized)
- [Microsoft Learn: What's new in .NET 7](https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-7)
- [Microsoft Learn: required modifier (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/required)
- [Microsoft Learn: Deserialization risks in use of BinaryFormatter and related types](https://learn.microsoft.com/en-us/dotnet/standard/serialization/binaryformatter-security-guide)
- [Microsoft Learn: BinaryFormatter migration guide](https://learn.microsoft.com/en-us/dotnet/standard/serialization/binaryformatter-migration-guide/)
- [OWASP: Deserialization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Deserialization_Cheat_Sheet.html)
- [Java SE 21: ObjectInputStream](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/ObjectInputStream.html)
- [Python: pickle, Python object serialization](https://docs.python.org/3/library/pickle.html)
- [MDN: JSON.parse()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse)
- [MDN: JavaScript prototype pollution](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/Prototype_pollution)
