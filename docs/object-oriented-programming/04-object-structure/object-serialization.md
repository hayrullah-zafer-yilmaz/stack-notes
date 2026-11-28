---
title: Nesne serileştirme (Object Serialization)
description: Nesneyi metne ya da baytlara çevirmek; JSON, XML ve ikili biçimler, System.Text.Json ile neyin yazıldığı, adlandırma ve yok sayma, enum değerleri, döngüsel referanslar, çok biçimli türler ve tür ayırıcı, yansıma ile kaynak üretimi ve PublishAot, sürümleme, Java, Python ve JavaScript'te serileştirme.
---

# Nesne serileştirme (Object Serialization)

Bir nesne yalnızca onu oluşturan programın belleğinde yaşar. Program kapandığında nesne de kaybolur; başka bir makineye de olduğu gibi gönderilemez. Nesneyi bir dosyaya yazılabilen ya da ağdan geçebilen bir metne veya bayt dizisine çevirmeye serileştirme (**serialization**), o metinden yeniden nesne kurmaya ters serileştirme (**deserialization**) denir.

Bu sayfa yazma tarafını ele alır: Bir nesnenin hangi parçalarının metne geçtiğini, adların nasıl belirlendiğini, döngülerin ve alt sınıfların nasıl yazıldığını gösterir. Okuma tarafı [Ters serileştirme](./object-deserialization) sayfasındadır.

::: info Bu konuda
- Serileştirmenin çözdüğü sorun ve biçimler; `System.Text.Json` ile ilk serileştirme
- Varsayılan olarak ne yazılır, ne yazılmaz?
- Adlandırma, yok sayma, enum değerleri, kayıtlar ve anonim nesneler
- Döngüsel referanslar ve çok biçimli türler
- Yansıma, kaynak üretimi ve `PublishAot`
- Sürümleme
- Java, Python ve JavaScript'te serileştirme
:::

## Serileştirme neyi çözer?

Bellekteki bir sipariş nesnesi, kalemlerinin listesini gösterir; liste de kalem nesnelerini gösterir. Birbirine referanslarla bağlı nesnelerin bu bütününe nesne çizgesi (**object graph**) denir. [Referans](../02-core-concepts/reference) konusunda gördüğünüz gibi bir referans, yalnızca o programın belleğinde anlamı olan bir adrestir. Başka bir programa "şu adresteki nesne" demenin bir anlamı yoktur.

Serileştirici (**serializer**) çizgeyi dolaşır ve her nesneyi, gösterdiği nesneler içine yerleşmiş halde düz bir metne yazar. Referanslar iç içe yazıma dönüşür. Okuyan taraf bu metinden yepyeni nesneler kurar. Veri aynıdır, ama [kimlik](../02-core-concepts/identity) aynı değildir: Okunan sipariş, yazılan siparişin kendisi değil, ona eşit görünen yeni bir nesnedir.

<OopObjectSerializationRoundTripDiagram />

Bir web API'sinin cevabı, bir ayar dosyası, bir önbelleğe konan değer ve bir kuyruğa bırakılan olay, hepsi serileştirilmiş nesnelerdir. Bir nesneyi yazıp hemen geri okumak bir kopyalama yoludur da; neleri kaybettiği [Derin kopya](./deep-copy) sayfasında. Çıktı ya bir metin ya da bir bayt dizisidir:

| Biçim | Görünüşü | Güçlü yanı | Zayıf yanı |
| --- | --- | --- | --- |
| JSON | Metin: `{"No":1001}` | İnsan okuyabilir; neredeyse her dil ve tarayıcı okur | Tarih gibi türler için yerleşik karşılığı yok |
| XML | Metin: `<No>1001</No>` | Şema, ad alanları, belge düzeni | Aynı veri için JSON'dan uzun |
| Protocol Buffers | İkili | Şemalı, küçük ve hızlı | Şema (`.proto` dosyası) olmadan okunamaz |
| MessagePack | İkili | JSON'a benzer veri modeli, daha küçük | İnsan okuyamaz |

Protocol Buffers belgesi kendini "JSON gibi, ama daha küçük ve daha hızlı" diye tanıtır ve bir mesajın `.proto` dosyası olmadan tam olarak yorumlanamayacağını söyler; MessagePack de kendini verimli bir ikili serileştirme biçimi olarak tanımlar. Kaba kural şudur: Veriyi başka ekiplerin, tarayıcıların ya da insanların okuyacağı yerde JSON; iki tarafı da sizin yazdığınız ve boyutun önemli olduğu yerde ikili bir biçim. Bu sayfanın örnekleri JSON kullanır. Serileştirmenin performansı OOP ve Performans bölümünde ele alınacak.

## `System.Text.Json` ile ilk serileştirme

.NET'in yerleşik JSON kütüphanesi `System.Text.Json`'dır. Belgesine göre .NET Core 3.0'dan beri paylaşılan çerçevenin parçasıdır, ayrı bir paket gerekmez. Ana sınıfı `JsonSerializer`, yazma metodu `Serialize`'dır:

```csharp
#:property PublishAot=false

using System.Text.Encodings.Web;
using System.Text.Json;
using System.Text.Unicode;

var siparis = new Siparis(1001, "Ayşe Çelik", [new Kalem("Kalem", 2), new Kalem("Defter", 1)]);

Console.WriteLine(JsonSerializer.Serialize(siparis));

var secenekler = new JsonSerializerOptions { Encoder = JavaScriptEncoder.Create(UnicodeRanges.All) };
Console.WriteLine(JsonSerializer.Serialize(siparis, secenekler));

record Siparis(int No, string Musteri, List<Kalem> Kalemler);
record Kalem(string Urun, int Adet);
```

```text
{"No":1001,"Musteri":"Ay\u015Fe \u00C7elik","Kalemler":[{"Urun":"Kalem","Adet":2},{"Urun":"Defter","Adet":1}]}
{"No":1001,"Musteri":"Ayşe Çelik","Kalemler":[{"Urun":"Kalem","Adet":2},{"Urun":"Defter","Adet":1}]}
```

- **İlk satır bir yönergedir.** `#:property PublishAot=false`, tek dosyalı programlarda JSON kütüphanesinin yansımayla çalışan yolunu açar. Neden gerektiği aşağıda, [Yansıma, kaynak üretimi ve `PublishAot`](#yansıma-kaynak-uretimi-ve-publishaot) başlığında anlatılıyor.
- **Liste diziye, kalemler iç içe nesnelere dönüştü.** `Kalemler` bir JSON dizisi (`[...]`) oldu, her `Kalem` kaydı da onun içinde bir JSON nesnesi. Çizgedeki referanslar iç içe yazım oldu.
- **Çıktı tek satırdır.** Belgeye göre JSON varsayılan olarak boşluksuz yazılır. Okunaklı, girintili bir çıktı için seçeneklere `WriteIndented = true` eklenir.
- **Türkçe harfler kaçış dizisine çevrildi.** Belgeye göre varsayılan kodlayıcı ASCII dışındaki bütün karakterleri `\uxxxx` biçimine çevirir: "ş" `\u015F`, "Ç" `\u00C7` oldu. JSON yine geçerlidir ve okuyan program "Ayşe Çelik" metnini doğru okur, ama dosyayı açan bir insan okuyamaz. `JavaScriptEncoder.Create(UnicodeRanges.All)` bütün dillerin harflerini olduğu gibi bırakır.

::: warning `UnsafeRelaxedJsonEscaping` adının bir sebebi var
Türkçe harfleri korumak için sık önerilen `JavaScriptEncoder.UnsafeRelaxedJsonEscaping`, belgeye göre HTML'de anlamı olan `<`, `>`, `&` ve `'` karakterlerini de kaçışsız bırakır. Belge, bu kodlayıcının çıktısının asla doğrudan bir HTML sayfasına ya da `<script>` öğesine konmamasını söyler. Harfleri korumak için `UnicodeRanges.All` yeterlidir.
:::

## Varsayılan olarak ne yazılır?

[Sınıf alanları](../03-class-structure/class-fields#c-ta-alan-mı-ozellik-mi) sayfasında `public` alanların JSON'a yazılmadığını gördünüz. Aşağıdaki hesap sınıfı, üye çeşitlerinin hepsinden birer tane taşıyor:

```csharp
#:property PublishAot=false

using System.Text.Json;
using System.Text.Json.Serialization;

var hesap = new Hesap("TR-01", "Mert");
hesap.Yatir(500m);

Console.WriteLine(JsonSerializer.Serialize(hesap));
Console.WriteLine(JsonSerializer.Serialize(hesap, new JsonSerializerOptions { IncludeFields = true }));

class Hesap(string no, string sahip)
{
    private decimal _bakiye;
    public string Sube = "Merkez";
    public string No { get; } = no;
    public string Sahip { get; set; } = sahip;
    public decimal Bakiye => _bakiye;
    public bool Bos => _bakiye == 0;
    internal int IslemSayisi { get; private set; }
    public static int AcikHesap { get; set; } = 1;
    [JsonIgnore] public string Sifre { get; set; } = "1234";

    public void Yatir(decimal tutar) { _bakiye += tutar; IslemSayisi++; }
}
```

```text
{"No":"TR-01","Sahip":"Mert","Bakiye":500,"Bos":false}
{"No":"TR-01","Sahip":"Mert","Bakiye":500,"Bos":false,"Sube":"Merkez"}
```

- **`public` ve okunabilen her özellik yazılır.** Belgenin ifadesiyle varsayılan olarak bütün `public` özellikler serileştirilir. `No` yalnızca `get` içerdiği halde yazıldı. `Bakiye` ve `Bos` hesaplanan özelliklerdir; serileştirici bunu bilmez, `get`'i çağırır ve dönen değeri yazar.
- **Alanlar yazılmaz.** `public` alan `Sube` ancak `IncludeFields = true` ile yazıldı. Tek bir alan için aynı işi `[JsonInclude]` niteliği yapar.
- **Gizli durum yazılmaz.** `private` alan `_bakiye` ve `internal` özellik `IslemSayisi` hiçbir satırda yok. Bakiyenin değeri yalnızca `Bakiye` üzerinden, dolaylı olarak çıktı.
- **Statik ve işaretli üyeler yazılmaz.** `AcikHesap` nesnenin değil türün verisidir. `[JsonIgnore]` ile işaretlenen `Sifre` de çıkarıldı.

<OopObjectSerializationMembersDiagram />

::: tip Akılda tutun
JSON, nesnenin iç durumunu değil, dışarıya açtığı yüzü yazar. Bir sınıfa eklediğiniz her `public` özellik, o sınıfın bütün JSON çıktılarına da girer. Dışarıya gidecek veriyi denetim altında tutmak için çoğu projede yalnızca bu işe ayrılmış küçük sınıflar kullanılır: veri aktarım nesnesi (**data transfer object, DTO**).
:::

## Adlandırma ve yok sayma

C# özellik adları PascalCase yazılır (`AdSoyad`). JSON dünyasında ise çoğunlukla camelCase (`adSoyad`) ya da snake_case (`ad_soyad`) kullanılır. Adları tek tek değiştirmek yerine bir adlandırma politikası (**naming policy**) seçersiniz:

```csharp
#:property PublishAot=false

using System.Text.Json;
using System.Text.Json.Serialization;

var kisi = new Kisi { AdSoyad = "Mert Kaya", DogumYili = 1990, Telefon = null, Notlar = null };

Console.WriteLine(JsonSerializer.Serialize(kisi));
Console.WriteLine(JsonSerializer.Serialize(kisi, new JsonSerializerOptions { PropertyNamingPolicy = JsonNamingPolicy.CamelCase }));
Console.WriteLine(JsonSerializer.Serialize(kisi, new JsonSerializerOptions { PropertyNamingPolicy = JsonNamingPolicy.SnakeCaseLower }));
Console.WriteLine(JsonSerializer.Serialize(kisi, new JsonSerializerOptions { DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull }));

class Kisi
{
    public string AdSoyad { get; set; } = "";
    public int DogumYili { get; set; }
    [JsonPropertyName("tel")] public string? Telefon { get; set; }
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)] public string? Notlar { get; set; }
}
```

```text
{"AdSoyad":"Mert Kaya","DogumYili":1990,"tel":null}
{"adSoyad":"Mert Kaya","dogumYili":1990,"tel":null}
{"ad_soyad":"Mert Kaya","dogum_yili":1990,"tel":null}
{"AdSoyad":"Mert Kaya","DogumYili":1990}
```

- **Politikasız** çıktıda adlar C#'taki gibi kaldı; belgeye göre varsayılan budur. **`CamelCase`** ilk harfi küçülttü. **`SnakeCaseLower`** sözcükleri alt çizgiyle ayırdı; snake ve kebab case politikaları .NET 8 ile geldi.
- **`new JsonSerializerOptions(JsonSerializerDefaults.Web)`**, web uygulamaları için hazırlanmış varsayılanları verir: camelCase adlar, okurken büyük küçük harf duyarsızlığı ve tırnak içindeki sayıları kabul etme.
- **`[JsonPropertyName("tel")]`** her satırda `tel` olarak kaldı. Belgeye göre bu nitelik adlandırma politikasından önce gelir ve hem yazmada hem okumada geçerlidir.
- **`[JsonIgnore(Condition = ...)]`** ile işaretlenen `Notlar` null olduğu için hiçbir satıra yazılmadı. Son satırdaki **`DefaultIgnoreCondition`** aynı kuralı bütün özelliklere uyguladı ve `tel` de düştü. Öteki koşullar: `Always` (koşulsuz `[JsonIgnore]`), `Never` (genel ayar ne derse desin yaz) ve `WhenWritingDefault` (değer türün varsayılanıysa, örneğin `0` ya da `false`, atla).

## Enum değerleri, kayıtlar ve anonim nesneler

```csharp
#:property PublishAot=false

using System.Text.Json;
using System.Text.Json.Serialization;

var talep = new IzinTalebi(7, IzinTuru.Yillik, Durum.Onaylandi);
Console.WriteLine(JsonSerializer.Serialize(talep));

var secenekler = new JsonSerializerOptions { Converters = { new JsonStringEnumConverter() } };
Console.WriteLine(JsonSerializer.Serialize(talep, secenekler));

var ozet = new { talep.No, Gun = 5, Onayli = true };
Console.WriteLine(JsonSerializer.Serialize(ozet));

record IzinTalebi(int No, IzinTuru Tur, Durum Durum);
enum IzinTuru { Yillik, Hastalik, Mazeret }
enum Durum { Taslak, OnayBekliyor, Onaylandi, Reddedildi }
```

```text
{"No":7,"Tur":0,"Durum":2}
{"No":7,"Tur":"Yillik","Durum":"Onaylandi"}
{"No":7,"Gun":5,"Onayli":true}
```

Belgeye göre enum'lar varsayılan olarak sayı olarak yazılır. `"Durum":2` kısa ama kırılgandır: Bir gün `Taslak` ile `OnayBekliyor` arasına yeni bir değer eklerseniz, eski kayıtlardaki `2` artık `OnayBekliyor`'u gösterir ve kimse fark etmez. `JsonStringEnumConverter` adları yazar; ad değişmedikçe anlam da değişmez. Konumsal kaydın (`record`) parametreleri `public` özelliklere dönüştüğü için `IzinTalebi` sıradan bir nesne gibi yazıldı. Anonim nesnenin özellikleri de `public` ve salt okunurdur ([Anonim sınıf](../03-class-structure/anonymous-class)); bir kez kullanılacak çıktılar için pratikteki yeri [Anonim nesneler](./anonymous-objects) sayfasında.

## Döngüsel referanslar

Nesne çizgesi bir ağaç olmak zorunda değildir. Bir ekip üyelerini, her üye de ekibini gösterebilir. Bu bir döngüdür ve JSON'un iç içe yazımı bir döngüyü ifade edemez:

```csharp
#:property PublishAot=false

using System.Text.Json;
using System.Text.Json.Serialization;

var ekip = new Ekip { Ad = "Mobil" };
ekip.Uyeler.Add(new Calisan { Ad = "Mert", Ekip = ekip });

Console.WriteLine(JsonSerializer.Serialize(ekip, new JsonSerializerOptions { ReferenceHandler = ReferenceHandler.IgnoreCycles }));
Console.WriteLine(JsonSerializer.Serialize(ekip, new JsonSerializerOptions { ReferenceHandler = ReferenceHandler.Preserve }));
Console.WriteLine(JsonSerializer.Serialize(ekip));

class Ekip { public string Ad { get; set; } = ""; public List<Calisan> Uyeler { get; } = []; }
class Calisan { public string Ad { get; set; } = ""; public Ekip? Ekip { get; set; } }
```

```text
{"Ad":"Mobil","Uyeler":[{"Ad":"Mert","Ekip":null}]}
{"$id":"1","Ad":"Mobil","Uyeler":{"$id":"2","$values":[{"$id":"3","Ad":"Mert","Ekip":{"$ref":"1"}}]}}
Unhandled exception. System.Text.Json.JsonException: A possible object cycle was detected. This can either be due to a cycle or if the object depth is larger than the maximum allowed depth of 64. Consider using ReferenceHandler.Preserve on JsonSerializerOptions to support cycles. Path: $.Uyeler.Ekip.Uyeler.Ekip.Uyeler.Ekip.Uyeler.Ekip.Uyeler.Ekip.Uyeler.Ekip.Uyeler.Ekip.Uyeler.Ekip.Uyeler.Ekip.Uyeler.Ekip.Uyeler.Ekip.Uyeler.Ekip.Uyeler.Ekip.Uyeler.Ekip.Uyeler.Ekip.Uyeler.Ekip.Uyeler.Ekip.Uyeler.Ekip.Uyeler.Ekip.Uyeler.Ekip.Uyeler.Ekip.Ad.
```

- **Varsayılan: hata (son satır).** Belgeye göre döngüsel referanslar varsayılan olarak yakalanır ve hata fırlatılır. Mesajdaki yol (`Path`), serileştiricinin ekipten üyeye, üyeden yine ekibe inişini gösteriyor; derinlik 64'ü aşınca durdu.
- **`ReferenceHandler.IgnoreCycles` (.NET 6, ilk satır): döngüyü kapatan referans `null` yazılır.** Çıktı geçerlidir, ama Mert'in ekibi kayboldu. Belge bu seçeneğin iki bedelini açıkça yazar: veri sessizce kaybolur ve JSON'dan asıl nesneye geri dönülemez.
- **`ReferenceHandler.Preserve` (ikinci satır): her nesneye bir kimlik verilir.** Nesne ilk görüldüğünde `"$id"` alır, sonraki görülüşlerinde yalnızca `{"$ref":"1"}` yazılır; listeler `"$values"` içine taşınır. Çizge eksiksiz korunur, ama bu üst veri özellikleri .NET'e özgü bir sözleşmedir; JSON'u okuyan başka bir dil `$id` ve `$ref`'i kendisi çözmek zorundadır.

Döngü olmasa bile paylaşılan bir nesne iz bırakır: İki çalışan aynı adres nesnesini gösteriyorsa, varsayılan ayarlarla adres iki kez yazılır ve geri okunduğunda iki ayrı nesne olur. Çöp toplayıcı için döngüler sorun değildir ([Nesne yaşam döngüsü](../02-core-concepts/object-lifecycle#dongusel-referanslar-sorun-degildir)); serileştirme için sorundur, çünkü düz metin doğal yoldan ancak bir ağaç taşır.

::: tip Akılda tutun
Döngüyü çoğu zaman en iyi çözen ayar değil, modeldir. Geri giden referansı (`Calisan.Ekip`) `[JsonIgnore]` ile dışarıda bırakın ya da dışarıya `EkipAdi` gibi düz bir değer taşıyan bir DTO verin. `Preserve`'ü, JSON'u yine .NET'in okuyacağı yerlerde kullanın.
:::

## Çok biçimli türler

Bir değişkenin bildirilen türü (**declared type**) ile çalışma anında gösterdiği nesnenin türü farklı olabilir: `Bildirim` türündeki bir değişken bir `EpostaBildirimi` nesnesini gösterebilir. Serileştirici hangisine bakar?

```csharp
#:property PublishAot=false

using System.Text.Json;

Bildirim bildirim = new EpostaBildirimi { Baslik = "Onay", Adres = "mert@ornek.com" };
Console.WriteLine(JsonSerializer.Serialize(bildirim));
Console.WriteLine(JsonSerializer.Serialize<object>(bildirim));

class Bildirim { public string Baslik { get; set; } = ""; }
class EpostaBildirimi : Bildirim { public string Adres { get; set; } = ""; }
```

```text
{"Baslik":"Onay"}
{"Adres":"mert@ornek.com","Baslik":"Onay"}
```

Serileştirici bildirilen türe baktı ve `Adres` hiçbir hata ya da uyarı olmadan kayboldu. Bildirilen tür `object` olunca çalışma anındaki tür kullanıldı. Bu yol veriyi yazar, ama okuyan taraf metne bakıp hangi sınıfı kuracağını bilemez.

.NET 7 ile gelen `[JsonDerivedType]` niteliği iki sorunu birlikte çözer. Taban sınıfa, hangi alt sınıfların hangi adla yazılacağını listelersiniz:

```csharp
#:property PublishAot=false

using System.Text.Json;
using System.Text.Json.Serialization;

List<Bildirim> kutu =
[
    new EpostaBildirimi { Baslik = "Onay", Adres = "mert@ornek.com" },
    new SmsBildirimi { Baslik = "Kod", Telefon = "555" }
];
Console.WriteLine(JsonSerializer.Serialize(kutu));

Bildirim bilinmeyen = new PushBildirimi { Baslik = "Yeni" };
Console.WriteLine(JsonSerializer.Serialize(bilinmeyen));

[JsonDerivedType(typeof(EpostaBildirimi), "eposta")]
[JsonDerivedType(typeof(SmsBildirimi), "sms")]
class Bildirim { public string Baslik { get; set; } = ""; }
class EpostaBildirimi : Bildirim { public string Adres { get; set; } = ""; }
class SmsBildirimi : Bildirim { public string Telefon { get; set; } = ""; }
class PushBildirimi : Bildirim { }
```

```text
[{"$type":"eposta","Adres":"mert@ornek.com","Baslik":"Onay"},{"$type":"sms","Telefon":"555","Baslik":"Kod"}]
Unhandled exception. System.NotSupportedException: Runtime type 'PushBildirimi' is not supported by polymorphic type 'Bildirim'. Path: $.
```

Her nesnenin başına bir tür ayırıcı (**type discriminator**) yazıldı: `"$type":"eposta"`. Belgeye göre ayırıcının varsayılan adı `$type`'tır. Alt sınıfın özellikleri de artık eksiksiz. Listede olmayan `PushBildirimi` ise yazılmadı; belgeye göre bildirilmemiş türler çalışma anında hata verir. Bu kısıtlama okuma tarafında bir güvenlik önlemidir: `$type` değerine bakarak nesne kuran kod, yalnızca sizin listelediğiniz türleri kurabilir. Nedeni [Ters serileştirme](./object-deserialization) sayfasında.

## Yansıma, kaynak üretimi ve `PublishAot`

Serileştiricinin bir türü yazabilmesi için o türün özelliklerini, erişimcilerini ve yapıcılarını bilmesi gerekir. Belge bu bilgiye üst veri (**metadata**) der ve onu edinmenin iki yolunu anlatır:

- **Yansıma (reflection).** Varsayılan yol budur. Belgeye göre `JsonSerializer`, bir türü ilk kez yazarken ya da okurken üst veriyi çalışma anında yansımayla toplar ve önbelleğe alır. Yansıma, bir programın kendi türlerini çalışma anında incelemesidir; ilk bakışı [Nesnenin özellikleri ve metotları](./object-properties-and-methods) sayfasında. Kodu yazmak kolaydır, ama toplama işi zaman ve bellek harcar.
- **Kaynak üretimi (source generation).** .NET 6 ile gelen bu yolda, derleme sırasında bir kaynak üreticisi (**source generator**) sizin listelediğiniz türler için serileştirme kodunu yazar. Çalışma anında keşfedilecek bir şey kalmaz.

Fark, yerel AOT (**native AOT**, **ahead-of-time**) derlemede önem kazanır. Bu modda program önceden makine koduna derlenir ve kullanılmayan kod kırpılır (**trimming**). Belgeye göre bazı yansıma API'leri yerel AOT uygulamalarında kullanılamaz, bu yüzden bu uygulamalarda kaynak üretimi şarttır. Tek dosyalı programlar (.NET 10) tam bu noktaya dokunur. Microsoft'un belgesine göre tek dosyalı uygulamalarda yerel AOT ile yayımlama varsayılan olarak açıktır. Aşağıdaki deneyin gösterdiği gibi bu varsayılan, yansımaya dayalı serileştirmeyi de kapatır. İlk örnekten `#:property PublishAot=false` satırını silip programı yeniden çalıştırın:

```text
Unhandled exception. System.InvalidOperationException: Reflection-based serialization has been disabled for this application. Either use the source generator APIs or explicitly configure the 'JsonSerializerOptions.TypeInfoResolver' property.
```

Derleme sırasında iki uyarı da çıkar: `IL2026`, `Serialize`'ın kırpılan bir uygulamada bozulabileceğini; `IL3050`, AOT derlemede bozulabileceğini söyler. Program yine derlenir ve başlar, ama ilk `Serialize` çağrısında durur. `#:property PublishAot=false` yerel AOT varsayılanını kapatır ve yansıma yolu yeniden açılır; bu bölümün örnekleri bu yüzden o satırla başlar. Bir `.csproj` dosyasıyla kurulan sıradan projelerde bu varsayılan yoktur. Kalıcı çözüm ise kaynak üretimidir; aşağıdaki program yönergesiz çalışır:

```csharp
using System.Text.Json;
using System.Text.Json.Serialization;

var urun = new Urun("Kalem", 40);
string json = JsonSerializer.Serialize(urun, UrunBaglami.Default.Urun);
Console.WriteLine(json);

Urun geri = JsonSerializer.Deserialize(json, UrunBaglami.Default.Urun)!;
Console.WriteLine(geri);

record Urun(string Ad, int Stok);

[JsonSourceGenerationOptions(PropertyNamingPolicy = JsonKnownNamingPolicy.CamelCase)]
[JsonSerializable(typeof(Urun))]
partial class UrunBaglami : JsonSerializerContext { }
```

```text
{"ad":"Kalem","stok":40}
Urun { Ad = Kalem, Stok = 40 }
```

`UrunBaglami`, `JsonSerializerContext`'ten türeyen `partial` bir sınıftır. `[JsonSerializable(typeof(Urun))]` üreticiye "`Urun` için kod yaz" der; üretici sınıfın öteki yarısını derleme sırasında yazar ([Kısmi sınıf](../03-class-structure/partial-class)). `UrunBaglami.Default.Urun`, `Urun` türünün hazır üst verisidir ve `Serialize` ile `Deserialize`'a doğrudan verilir. Seçenekler de `[JsonSourceGenerationOptions]` ile derleme anında belirlenir.

<OopObjectSerializationSourceGenDiagram />

Belgedeki karşılaştırmaya göre yansıma yolunun kodu daha basittir ve bütün özelleştirmeleri destekler. Kaynak üretimi ise başlangıç süresini ve bellek kullanımını azaltır, çalışma anındaki yansımayı ortadan kaldırır ve kırpmayla uyumludur. Bedeli, serileştireceğiniz her türü listelemektir; belgeye göre `object` türünde bildirilen bir özelliğin çalışma anında alabileceği türler de ayrıca listelenmelidir.

::: tip Akılda tutun
Yansıma, türü çalışma anında tanır; kaynak üretimi derleme anında. Yerel AOT yansımayı kısıtladığı için tek dosyalı bir programda `JsonSerializer`'ı ya `#:property PublishAot=false` ile ya da bir `JsonSerializerContext` ile kullanırsınız.
:::

## Sürümleme

Serileştirilmiş veri, onu yazan koddan uzun yaşar. Bir dosyada, bir kuyrukta ya da eski sürümü hala çalışan bir mobil uygulamada bekleyen JSON, sınıfınız değiştiğinde de okunmak zorundadır. JSON'daki adlar bu yüzden bir sözleşmedir. Okuma tarafındaki görünümü [Ters serileştirme](./object-deserialization) sayfasında çalışan örneklerle gösteriliyor:

- **Özelliğin adını değiştirmek** JSON'daki adı da değiştirir. `Musteri` özelliğini `MusteriAdi` yaparsanız, eski verideki `"Musteri"` değeri yeni sınıfta hiçbir yere bağlanmaz ve özellik sessizce boş kalır. C#'ta adı değiştirirken JSON'daki adı korumak için `[JsonPropertyName("Musteri")]` yazın.
- **Özelliği silmek** onu bekleyen eski okuyucuları boş bir değerle bırakır. **Türünü değiştirmek** (sayıdan metne) okuyan tarafta hata verir. **Enum sırasını değiştirmek** sayı olarak yazılmış eski değerlerin anlamını değiştirir.

## Java: `Serializable` ve `ObjectOutputStream`

Java'nın yerleşik serileştirmesi bir nesneyi Java'ya özgü ikili bir biçime yazar. Sınıfın `Serializable` arayüzünü uygulaması gerekir; Java belgesine göre bu arayüzün hiçbir metodu ya da alanı yoktur, yalnızca sınıfı serileştirilebilir diye işaretler. Program `java Serilestir.java` ile çalıştırıldı (Java 21):

```java
import java.io.*;

public class Serilestir {
    static class Ogrenci implements Serializable {
        private static final long serialVersionUID = 1L;
        String ad = "Ayşe";
        transient String oturumAnahtari = "x7f3";
    }

    public static void main(String[] args) throws Exception {
        var bellek = new ByteArrayOutputStream();
        try (var cikis = new ObjectOutputStream(bellek)) {
            cikis.writeObject(new Ogrenci());
        }
        System.out.println(bellek.size() + " bayt");

        try (var giris = new ObjectInputStream(new ByteArrayInputStream(bellek.toByteArray()))) {
            var kopya = (Ogrenci) giris.readObject();
            System.out.println(kopya.ad + " / " + kopya.oturumAnahtari);
        }
    }
}
```

```text
73 bayt
Ayşe / null
```

Çıktı metin değil, 73 baytlık ikili bir akıştır. `transient` ile işaretlenen alan yazılmadı. Geri okunduğunda başlatıcıdaki `"x7f3"` değerini de almadı ve `null` kaldı: Java bu nesneyi okurken `Ogrenci`'nin yapıcısını ve alan başlatıcılarını çalıştırmadı. Yapıcısı çalışmadan kurulan nesnelerin sorunları [Ters serileştirme](./object-deserialization) sayfasında. `Serializable` uygulamayan bir sınıfı yazmaya çalışmak `java.io.NotSerializableException` verir. `serialVersionUID` sınıfın serileştirme sürümüdür; Java belgesi, enum'lar dışındaki bütün serileştirilebilir sınıfların bu değeri açıkça bildirmesini "kesinlikle önerir". Okuyan taraftaki sınıfın değeri farklıysa okuma `InvalidClassException` ile durur.

## Python: `json` ve `pickle`

```python
import json
import pickle


class Ogrenci:
    def __init__(self, ad, no):
        self.ad = ad
        self.no = no


ogrenci = Ogrenci("Ayşe", 42)
print(json.dumps(ogrenci, default=vars, ensure_ascii=False))

kopya = pickle.loads(pickle.dumps(ogrenci))
print(type(kopya).__name__, kopya.ad)

json.dumps(ogrenci)  # default= olmadan
```

```text
{"ad": "Ayşe", "no": 42}
Ogrenci Ayşe
Traceback (most recent call last):
TypeError: Object of type Ogrenci is not JSON serializable
```

`json.dumps` sözlük, liste, metin, sayı, `True`, `False` ve `None` gibi yerleşik değerleri tanır; sıradan bir nesnede `TypeError` verir. Belgeye göre `default=` parametresine verilen fonksiyon, başka türlü serileştirilemeyen her nesne için çağrılır ve JSON'a yazılabilir bir değer döndürmelidir. Burada `vars` verildi: Nesnenin özellik sözlüğünü döndürür ([Örnek özellikleri](../03-class-structure/instance-properties)). `ensure_ascii=False`, .NET'teki kodlayıcı ayarı gibi Türkçe harfleri korur. `pickle` ise herhangi bir Python nesnesini baytlara yazar ve aynı sınıftan bir nesne olarak geri kurar; çıktısını yalnızca Python okuyabilir. Python belgesi `pickle` modülünün güvenli olmadığını ve yalnızca güvendiğiniz verinin okunması gerektiğini söyler; sebebi [Ters serileştirme](./object-deserialization) sayfasında bir örnekle gösteriliyor.

## JavaScript: `JSON.stringify`

Dosya `node serilestir.mjs` ile çalıştırıldı (Node.js 24):

```javascript
class Siparis {
  constructor(no) {
    this.no = no;
    this.tarih = new Date(Date.UTC(2026, 11, 4, 9, 30));
    this.not = undefined;
    this.etiketler = new Map([['acil', true]]);
    this.hesapla = () => 42;
  }

  toplam() { return 100; }
}

console.log(JSON.stringify(new Siparis(1001)));

const fiyat = { tutar: 250, birim: 'TRY', toJSON() { return `${this.tutar} ${this.birim}`; } };
console.log(JSON.stringify({ fiyat }));

const kullanici = { ad: 'Mert', sifre: '1234' };
console.log(JSON.stringify(kullanici, (anahtar, deger) => (anahtar === 'sifre' ? undefined : deger)));

try { JSON.stringify({ tutar: 10n }); } catch (hata) { console.log(`${hata.name}: ${hata.message}`); }
```

```text
{"no":1001,"tarih":"2026-12-04T09:30:00.000Z","etiketler":{}}
{"fiyat":"250 TRY"}
{"ad":"Mert"}
TypeError: Do not know how to serialize a BigInt
```

- **Metotlar ve fonksiyonlar yazılmaz.** `toplam` sınıfın prototipindedir, nesnenin kendi özelliği değildir. `hesapla` kendi özelliğidir ama bir fonksiyondur; MDN'e göre fonksiyonlar ve `undefined` değerler bir nesnenin içindeyse atlanır, bir dizinin içindeyse `null` olur. Değeri `undefined` olan `not` da bu yüzden yazılmadı.
- **`Map` boş nesneye dönüştü.** MDN'e göre yalnızca sayılabilir kendi özellikler yazıldığı için `Map` ve `Set` `{}` olur. İçeriği korumak için önce `Object.fromEntries` ile düz bir nesneye çevirmeniz gerekir.
- **`Date` metne dönüştü.** `Date` nesnelerinin `toJSON` metodu `toISOString()` ile aynı sonucu verir. Kendi nesnenize bir `toJSON` yazarsanız (`fiyat`), nesnenin nasıl yazılacağına o karar verir.
- **`BigInt` hata verdi**, değiştirici fonksiyon (**replacer**) ise her anahtar için çağrıldı ve `undefined` döndürdüğü `sifre`'yi çıktıdan çıkardı.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| serileştirme | serialization | Bir nesneyi ya da nesne çizgesini saklanabilir veya gönderilebilir bir metne ya da bayt dizisine çevirmek. |
| ters serileştirme | deserialization | Serileştirilmiş metinden ya da baytlardan yeniden nesne kurmak. |
| nesne çizgesi | object graph | Birbirine referanslarla bağlı nesnelerin bütünü. |
| döngüsel referans | circular reference | Bir nesneden çıkıp referanslar üzerinden yine aynı nesneye dönen yol. |
| tür ayırıcı | type discriminator | Çok biçimli JSON'da nesnenin hangi alt türden olduğunu söyleyen alan (`$type`). |
| yansıma | reflection | Bir programın kendi türlerini çalışma anında incelemesi. |
| kaynak üretimi | source generation | Derleme sırasında kod üreterek çalışma anındaki işi derleme anına taşımak. |
| yerel AOT | native AOT | Programı önceden makine koduna derleyen ve kullanılmayan kodu kırpan yayımlama biçimi. |
| veri aktarım nesnesi | data transfer object (DTO) | Yalnızca veriyi taşımak için tasarlanmış, davranışsız küçük sınıf. |

## Özet

::: tip Özet
- Serileştirme, nesne çizgesini düz bir metne ya da bayt dizisine çevirir. Referanslar iç içe yazıma dönüşür; okunan nesneler yeni nesnelerdir.
- JSON ve XML metin, Protocol Buffers ve MessagePack ikili biçimlerdir. Başkalarının okuyacağı veri için JSON, boyutun önemli olduğu kapalı sistemler için ikili bir biçim seçilir.
- `System.Text.Json` varsayılan olarak `public` özellikleri, hesaplananlar dahil, yazar. Alanlar, `private` ve `internal` üyeler, statik özellikler ve `[JsonIgnore]` ile işaretlenenler yazılmaz.
- Varsayılan kodlayıcı Türkçe harfleri `\uxxxx` olarak yazar; `JavaScriptEncoder.Create(UnicodeRanges.All)` onları korur.
- Adlar için `JsonNamingPolicy` ve `[JsonPropertyName]`, atlamak için `[JsonIgnore]` ve `DefaultIgnoreCondition` kullanılır. Enum'ları ad olarak yazmak için `JsonStringEnumConverter` eklenir.
- Döngüler varsayılan olarak `JsonException` verir. `IgnoreCycles` veriyi sessizce kaybeder, `Preserve` `$id` ve `$ref` ile çizgeyi korur.
- Bildirilen tür yazılır ve alt sınıfın özellikleri sessizce düşer. `[JsonDerivedType]` (.NET 7) `$type` ayırıcısını ekler ve yalnızca listelenen türlere izin verir.
- Yansıma türü çalışma anında, kaynak üretimi (.NET 6) derleme anında tanır. Tek dosyalı programlarda yerel AOT varsayılanı yansıma yolunu kapatır: `#:property PublishAot=false` ya da bir `JsonSerializerContext` gerekir.
- JSON'daki adlar bir sözleşmedir: Ad, tür ve enum sırası değişince eski veri bozulur.
:::

## Kaynaklar

- [Microsoft Learn: Serialize and deserialize JSON using C#](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/overview)
- [Microsoft Learn: How to serialize JSON in C#](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/how-to)
- [Microsoft Learn: How to customize character encoding with System.Text.Json](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/character-encoding)
- [Microsoft Learn: How to customize property names and values with System.Text.Json](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/customize-properties)
- [Microsoft Learn: How to ignore properties with System.Text.Json](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/ignore-properties)
- [Microsoft Learn: How to instantiate JsonSerializerOptions with System.Text.Json](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/configure-options)
- [Microsoft Learn: How to preserve references in System.Text.Json](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/preserve-references)
- [Microsoft Learn: How to serialize properties of derived classes with System.Text.Json](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/polymorphism)
- [Microsoft Learn: How to choose reflection or source generation in System.Text.Json](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/reflection-vs-source-generation)
- [Microsoft Learn: How to use source generation in System.Text.Json](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/source-generation)
- [Microsoft Learn: File-based apps](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps)
- [Microsoft Learn: What's new in .NET 6](https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-6)
- [Protocol Buffers: Overview](https://protobuf.dev/overview/)
- [MessagePack](https://msgpack.org/)
- [Java SE 21: Serializable](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/Serializable.html)
- [Python: json, JSON encoder and decoder](https://docs.python.org/3/library/json.html)
- [Python: pickle, Python object serialization](https://docs.python.org/3/library/pickle.html)
- [MDN: JSON.stringify()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify)
