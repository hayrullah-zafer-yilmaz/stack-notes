---
title: Parametreli yapıcı (Parameterized Constructor)
description: Nesneyi ihtiyaç duyduğu verilerle kurmak; koruma ifadeleri ve .NET'in hazır doğrulama yardımcıları, CallerArgumentExpression, yapıcı ve CS8618, yapıcı parametresi ile required özellik arasındaki seçim, yer değiştiren argümanlar, parametre nesnesi, Java kayıtlarının kompakt yapıcısı ve Python'da doğrulama.
---

# Parametreli yapıcı (Parameterized Constructor)

Parametreli yapıcı, bir nesneyi ihtiyaç duyduğu verilerle birlikte kurar ve bu verileri kapıda denetler. Böylece `new` ya geçerli bir nesne döndürür ya da hiç nesne döndürmez. Bu sayfa o kapının nasıl yazıldığını, .NET'in hazır doğrulama yardımcılarını ve parametreler çoğaldığında ortaya çıkan sorunları çalışan programlarla gösterir.

[Yapıcı metot](../02-core-concepts/constructor#parametreli-yapıcılar-ve-dogrulama) sayfasında yapıcının, nesnenin değişmez koşullarının (**invariant**) ilk kez sağlandığı yer olduğunu gördünüz. [Durum](../02-core-concepts/state#gecerli-ve-gecersiz-durumlar) sayfası da geçersiz bir durumun oluştuğu yerde değil, çok sonra fark edildiğini gösterdi. Burada o fikri günlük koda dökeceğiz.

::: info Bu konuda
- Yapıcıya hangi veriler girer?
- Koruma ifadeleri (guard clauses) ve .NET'in hazır yardımcıları
- `[CallerArgumentExpression]`: parametre adını kim yazıyor?
- Yapıcı ve boş olabilen referans türleri: CS8618 ve üç çözümü
- Yapıcı parametresi mi, `required` özellik mi?
- Çok parametre: yer değiştiren argümanlar, küçük türler ve parametre nesnesi
- Java kayıtlarında kompakt yapıcı, Python'da yalnızca adla verilen parametreler ve `__post_init__`
:::

## Yapıcıya ne girer?

Ölçüt kısadır: Nesnenin onsuz anlamsız ya da geçersiz olacağı veriler yapıcıya girer. Otelsiz, misafirsiz ya da gece sayısı belirsiz bir rezervasyon olmaz; bunlar yapıcı parametresidir. "Geç giriş yapacağım" gibi bir not ise isteğe bağlıdır ve nesne kurulduktan sonra da verilebilir.

.NET'in Framework Tasarım Kılavuzu (**Framework Design Guidelines**, 2. baskı, 2008) dört kural koyar: Yapıcı parametrelerini ana özellikleri ayarlamanın kısayolu olarak kullanın. Parametre yalnızca bir özelliği ayarlıyorsa ikisine aynı adı verin; tek fark harf büyüklüğü olsun (`misafir` ve `Misafir`). Yapıcıda olabildiğince az iş yapın ([Yapıcıda yapılmaması gerekenler](../02-core-concepts/constructor#yapıcıda-yapılmaması-gerekenler)). Gerektiğinde yapıcıdan istisna fırlatın.

## Koruma ifadeleri

Yapıcının ilk satırlarında her parametreyi denetleyen ve kural çiğnenmişse hemen istisna fırlatan kısa denetimlere koruma ifadesi (**guard clause**) denir. Eskiden her biri `if (otel is null) throw new ArgumentNullException(nameof(otel));` biçiminde yazılırdı. .NET 6'dan beri istisna sınıflarında bu işi tek satırda yapan statik yardımcılar var:

```csharp
Dene(() => new Rezervasyon(null!, "Ayşe Yılmaz", 2, 3));
Dene(() => new Rezervasyon(new Otel("Kordon"), "   ", 2, 3));
Dene(() => new Rezervasyon(new Otel("Kordon"), "Ayşe Yılmaz", 0, 3));
Dene(() => new Rezervasyon(new Otel("Kordon"), "Ayşe Yılmaz", 2, 45));
Dene(() => new Rezervasyon(new Otel("Kordon"), "Ayşe Yılmaz", 2, 3));

static void Dene(Func<Rezervasyon> olustur)
{
    try { Console.WriteLine($"Kuruldu: {olustur().Misafir}"); }
    catch (ArgumentException hata) { Console.WriteLine($"{hata.GetType().Name}: {hata.Message}"); }
}

record Otel(string Ad);

class Rezervasyon
{
    public Rezervasyon(Otel otel, string misafir, int kisiSayisi, int geceSayisi)
    {
        ArgumentNullException.ThrowIfNull(otel);
        ArgumentException.ThrowIfNullOrWhiteSpace(misafir);
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(kisiSayisi);
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(geceSayisi);
        ArgumentOutOfRangeException.ThrowIfGreaterThan(geceSayisi, 30);

        Otel = otel;
        Misafir = misafir;
        KisiSayisi = kisiSayisi;
        GeceSayisi = geceSayisi;
    }

    public Otel Otel { get; }
    public string Misafir { get; }
    public int KisiSayisi { get; }
    public int GeceSayisi { get; }
}
```

```text
ArgumentNullException: Value cannot be null. (Parameter 'otel')
ArgumentException: The value cannot be an empty string or composed entirely of whitespace. (Parameter 'misafir')
ArgumentOutOfRangeException: kisiSayisi ('0') must be a non-negative and non-zero value. (Parameter 'kisiSayisi')
Actual value was 0.
ArgumentOutOfRangeException: geceSayisi ('45') must be less than or equal to '30'. (Parameter 'geceSayisi')
Actual value was 45.
Kuruldu: Ayşe Yılmaz
```

İlk satırdaki `null!`, yanlış kullanan bir çağıranı taklit eder; `!` derleyicinin `null` uyarısını bilerek susturur ([Referans](../02-core-concepts/reference#bos-olabilen-referans-turleri)). `otel`'in türü "`null` olamaz" dese de `ThrowIfNull` gerekir, çünkü boş olabilen referans türleri yalnızca derleme anında çalışır: Uyarıları kapatan, `!` kullanan ya da başka bir projeden gelen bir çağıran yapıcıya `null` verebilir. Çıktıdan okunacaklar:

- **Her yardımcı doğru istisna türünü seçti.** `null` için `ArgumentNullException`, boş metin için `ArgumentException`, aralık dışı sayı için `ArgumentOutOfRangeException`. Üçü de `ArgumentException`'dan türediği için tek bir `catch` hepsini yakaladı.
- **Mesajlar parametrenin adını ve değerini taşıyor.** `ThrowIfGreaterThan` hem gelen değeri (`45`) hem sınırı (`30`) yazdı.
- **Denetimler atamalardan önce geliyor.** Bir kural çiğnendiğinde `new` bir referans döndürmez; çağıranın elinde yarım kurulmuş bir nesne kalmaz.

<OopParameterizedConstructorGuardDiagram />

| Yardımcı | Ne zaman fırlatır? | Sürüm |
| --- | --- | --- |
| `ArgumentNullException.ThrowIfNull` | Değer `null` | .NET 6 |
| `ArgumentException.ThrowIfNullOrEmpty` | Metin `null` ya da `""` | .NET 7 |
| `ArgumentException.ThrowIfNullOrWhiteSpace` | Metin `null`, `""` ya da yalnızca boşluk | .NET 8 |
| `ArgumentOutOfRangeException.ThrowIfNegative`, `ThrowIfZero`, `ThrowIfNegativeOrZero` | Sayı negatif, sıfır ya da ikisinden biri | .NET 8 |
| `ArgumentOutOfRangeException.ThrowIfLessThan`, `ThrowIfGreaterThan` ve `OrEqual` biçimleri | Değer verilen sınırın dışında | .NET 8 |
| `ArgumentOutOfRangeException.ThrowIfEqual`, `ThrowIfNotEqual` | Değer verilen değere eşit ya da eşit değil | .NET 8 |

Metin yardımcıları `null` için `ArgumentNullException`, boş metin için `ArgumentException` fırlatır. `ArgumentOutOfRangeException` yardımcıları genel (**generic**) metotlardır: `ThrowIfNegativeOrZero` her sayı türüyle (`INumberBase<T>`), `ThrowIfGreaterThan` karşılaştırılabilen her türle (`IComparable<T>`) çalışır; `decimal` bir tutarı da, `DateOnly` bir tarihi de denetleyebilir. Birden çok parametreyi birlikte ilgilendiren kurallar (bitiş başlangıçtan sonra olmalı gibi) için hazır yardımcı yoktur; onları `if` ve `throw` ile yazarsınız.

::: warning Koruma ifadeleri yalnızca yapıcıdan geçen yolu korur
Nesne yapıcıdan geçmeden kurulursa denetim çalışmaz. Parametresiz bir yapıcı bulan serileştirici değerleri özelliklere sonradan yazar ([Ters serileştirme](../04-object-structure/object-deserialization#gecerli-durum-yapıcıdaki-denetim-atlanabilir)). Bir `record`'un `with` ifadesi kopyalama yapıcısından geçer ([Değişmez sınıf](../03-class-structure/immutable-class#with-yapıcıdaki-dogrulamayı-atlar)). `default` ile üretilen bir `struct` hiçbir yapıcıyı çalıştırmaz ([Varsayılan ve parametresiz yapıcı](./default-constructor#struct-larda-parametresiz-yapıcı)). Kuralın her yolda geçerli olması gerekiyorsa bu yolları da hesaba katın.
:::

## Parametre adını kim yazıyor?

`ThrowIfNull(otel)` yalnızca değeri aldı, ama mesaj `(Parameter 'otel')` dedi. Yardımcının ikinci, isteğe bağlı bir `paramName` parametresi vardır ve belgesine göre bu parametre `[CallerArgumentExpression]` niteliğini destekler. C# 10 (2021) ile gelen bu nitelik derleyiciye "çağıranın bu argüman için yazdığı ifadenin metnini buraya koy" der: `ThrowIfNull(otel)` satırı `ThrowIfNull(otel, "otel")` olarak derlenir. Microsoft'un çağıran bilgisi (**caller information**) belgesine göre bu nitelikler yalnızca isteğe bağlı parametrelerde çalışır.

Nitelik bir adı değil, ifadenin metnini yakalar: `ThrowIfGreaterThan(cikis.DayNumber - giris.DayNumber, 30)` yazdığımızda mesaj `(Parameter 'cikis.DayNumber - giris.DayNumber')` dedi. Okunur bir ad istiyorsanız değeri önce bir yerel değişkene alın. Niteliği kendi yardımcınızda da kullanabilirsiniz:

```csharp
using System.Runtime.CompilerServices;

foreach (string iban in new[] { "TR1234", "  " })
{
    try { new Havale(iban); }
    catch (ArgumentException hata) { Console.WriteLine(hata.Message); }
}

class Havale
{
    public Havale(string aliciIban) => AliciIban = Koru.Iban(aliciIban);

    public string AliciIban { get; }
}

static class Koru
{
    public static string Iban(string deger, [CallerArgumentExpression(nameof(deger))] string? parametre = null)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(deger, parametre);
        if (!deger.StartsWith("TR") || deger.Length != 26)
            throw new ArgumentException($"'{deger}' geçerli bir TR IBAN'ı değil.", parametre);
        return deger;
    }
}
```

```text
'TR1234' geçerli bir TR IBAN'ı değil. (Parameter 'aliciIban')
The value cannot be an empty string or composed entirely of whitespace. (Parameter 'aliciIban')
```

`Koru.Iban`, çağıranın yazdığı `aliciIban` metnini kendi `parametre`'sine aldı ve içteki `ThrowIfNullOrWhiteSpace`'e aktardı; iki mesaj da hatalı argümanın çağırandaki adını gösterdi. İki yanlışı da denedik. Niteliği sildiğimizde `parametre` `null` kaldı ve mesajlardaki `(Parameter ...)` kısmı tamamen kayboldu. Niteliği bırakıp içteki çağrıyı `ThrowIfNullOrWhiteSpace(deger)` yaptığımızda ise ikinci mesaj `(Parameter 'deger')` dedi: yardımcının kendi parametresinin adı, çağıran için anlamsız bir bilgi.

::: tip Akılda tutun
Hazır yardımcılara argümanı doğrudan verin; adı derleyici yazar. Kendi koruma yardımcınızı yazıyorsanız adı `[CallerArgumentExpression]` ile alın ve içteki yardımcılara aktarın.
:::

## Yapıcı ve boş olabilen referans türleri

`null` olmaması gereken bir özelliğin değer almadan kalmasının CS8618 uyarısı verdiğini [Referans](../02-core-concepts/reference#bos-olabilen-referans-turleri) sayfasında gördünüz. Sınıfın bir yapıcısı varsa derleyici bu denetimi yapıcının sonunda yapar:

```csharp
var m = new Musteri("Ayşe");
Console.WriteLine($"{m.Ad}, {m.Adres is null}, {m.Telefon is null}");

class Musteri
{
    public Musteri(string ad) => Ad = ad;

    public string Ad { get; }
    public string Adres { get; set; }
    public string Telefon { get; init; }
}
```

```text
warning CS8618: Non-nullable property 'Adres' must contain a non-null value when exiting constructor. Consider adding the 'required' modifier or declaring the property as nullable.
warning CS8618: Non-nullable property 'Telefon' must contain a non-null value when exiting constructor. Consider adding the 'required' modifier or declaring the property as nullable.
Ayşe, True, True
```

İki uyarı da yapıcının satırını gösterdi. Program yine çalıştı ve "`null` olamaz" denen iki özellik `null` çıktı. Üç çözüm vardır ve her biri bir tasarım kararıdır:

1. **Yapıcıda atamak.** Değer olmadan nesne anlamsızsa onu yapıcı parametresi yapın (`Ad` gibi).
2. **Boş olabilir yapmak.** Değer gerçekten isteğe bağlıysa türüne `?` ekleyin.
3. **`required` yapmak.** Değer zorunlu ama nesne başlatıcıda adıyla verilecekse.

```csharp
var m = new Musteri("Ayşe") { Telefon = "0555 000 00 00" };
Console.WriteLine($"{m.Ad}, {m.Adres ?? "adres yok"}, {m.Telefon}");

class Musteri
{
    public Musteri(string ad) => Ad = ad;

    public string Ad { get; }
    public string? Adres { get; set; }
    public required string Telefon { get; init; }
}
```

```text
Ayşe, adres yok, 0555 000 00 00
```

Uyarılar kalktı. Nesne başlatıcıdaki `Telefon` atamasını sildiğinizde ise program derlenmez: `error CS9035: Required member 'Musteri.Telefon' must be set in the object initializer or attribute constructor.`

**Yardımcı metot tuzağı.** Atamayı yapıcının çağırdığı özel bir metotta yaparsanız derleyici yine uyarır; Microsoft'un boş değer analizi belgesi bunu açıkça yazar. `_eposta` alanını `EpostaAta(eposta)` adlı bir metotta atayan bir sınıf şu uyarıyı aldı: `warning CS8618: Non-nullable field '_eposta' must contain a non-null value when exiting constructor. Consider adding the 'required' modifier or declaring the field as nullable.` Belgenin önerdiği çözüm, yardımcı metodu `System.Diagnostics.CodeAnalysis` ad alanındaki `[MemberNotNull(nameof(_eposta))]` niteliğiyle işaretlemektir. Nitelik derleyiciye "bu metot döndüğünde `_eposta` `null` değildir" der; eklediğimizde uyarı kalktı.

## Yapıcı parametresi mi, `required` özellik mi?

`required`'ın kendisi [Nesne başlatma](../02-core-concepts/object-initialization#required-baslatılması-zorunlu-uyeler) sayfasında anlatıldı; aynı sayfanın [karar tablosu](../02-core-concepts/object-initialization#hangi-arac-ne-zaman) başlatma araçlarını genel olarak karşılaştırır. Zorunlu bir veri için seçim çoğu zaman yapıcı parametresiyle `required` özellik arasındadır:

| Ölçüt | Yapıcı parametresi | `required` özellik | İsteğe bağlı özellik |
| --- | --- | --- | --- |
| Verilmezse | CS7036, derlenmez | CS9035, derlenmez | Varsayılan değerinde kalır |
| Doğrulama | Yapıcıda; birden çok değer birlikte denetlenebilir | Kendi `init` erişimcisinde; yalnızca tek değer | Kendi `set` ya da `init` erişimcisinde |
| Çağrının okunurluğu | Sırayla; adlandırılmış argümanla okunur | Her değer adıyla yazılır | Her değer adıyla yazılır |
| `new()` kısıtı | `public` parametresiz yapıcı yoksa CS0310 | Hiç kabul edilmez (CS9040) | Etkilemez |
| Türetilmiş sınıf | Türetilmiş yapıcı değeri `: base(...)` ile aktarmalı | Türetilmiş sınıfı oluşturan da atamak zorunda | Etkilemez |
| System.Text.Json | Parametre adları özellik adlarıyla eşleşirse yapıcıyı kullanır | Zorunlu özellik JSON'da yoksa okumayı reddeder | Değer gelmezse dokunmaz |

Türetilmiş sınıf satırını denedik: `Musteri`'de `required string Ad` varken `new KurumsalMusteri("1234567890")` CS9035 ile derlenmedi. JSON satırının ayrıntısı [Ters serileştirme](../04-object-structure/object-deserialization#init-ve-required) sayfasında. Tablodan çıkan kural:

- **Değerler birlikte bir kural taşıyorsa yapıcı parametresi.** Giriş tarihi çıkıştan önce olmalıysa ikisini aynı anda görecek tek yer yapıcıdır; `required` özellikler tek tek atanır ([Yapıcı aşırı yükleme ve zincirleme](./constructor-overloading#alternatifler)).
- **Zorunlu ama birbirinden bağımsız çok sayıda değer varsa `required`.** Ayar sınıfları ve veri aktarım nesneleri (**data transfer object**, DTO) böyledir; her değeri adıyla yazmak, sekiz parametrelik bir yapıcıdan daha okunurdur.
- **İsteğe bağlı değerler özellik olarak kalır** ve nesne başlatıcıda verilir.

## Çok parametre

Parametreler çoğaldıkça çağrıyı okumak zorlaşır ve argümanlar karışır. Yapıcı sayısının arttığı teleskop yapıcılar ve isteğe bağlı parametreler [Yapıcı aşırı yükleme ve zincirleme](./constructor-overloading#teleskop-yapıcılar) sayfasında ele alındı. Burada argümanların karışmasına bakalım.

### Yer değiştiren argümanlar

Aynı türden iki parametre, yanlış sırayla verildiğinde derleyicinin göremeyeceği bir hata doğurur:

```csharp
int agirlik = 1200;
int mesafe = 40;

var dogru = new Kargo(agirlik, mesafe);
var ters = new Kargo(mesafe, agirlik);
var adli = new Kargo(mesafeKm: mesafe, agirlikGram: agirlik);

Console.WriteLine($"doğru sıra : {dogru.Ucret()} TL");
Console.WriteLine($"ters sıra  : {ters.Ucret()} TL");
Console.WriteLine($"adlarla    : {adli.Ucret()} TL");

class Kargo
{
    public Kargo(int agirlikGram, int mesafeKm) => (AgirlikGram, MesafeKm) = (agirlikGram, mesafeKm);

    public int AgirlikGram { get; }
    public int MesafeKm { get; }
    public int Ucret() => 50 + AgirlikGram / 100 * 2 + MesafeKm / 10;
}
```

```text
doğru sıra : 78 TL
ters sıra  : 170 TL
adlarla    : 78 TL
```

Yapıcı, iki değeri tek satırda bir demet (**tuple**) atamasıyla özelliklere yazıyor. Ters çağrı derlendi ve yanlış bir ücret hesapladı. Derleyici iki `int`'i birbirinden ayıramaz. Yapıcıda `ThrowIfNegativeOrZero` olsaydı o da yakalayamazdı, çünkü 40 de 1200 de pozitiftir; koruma ifadeleri her değeri yalnızca kendi başına denetler. Bu, hata mesajı olmayan bir hatadır.

Adlandırılmış argümanlar (**named arguments**, C# 4.0) çağrıyı okunur kılar ve Microsoft'un belgesine göre argümanları parametre sırasına uydurma zorunluluğunu kaldırır: Üçüncü çağrı ters sırayla yazıldığı halde doğru sonucu verdi ([Metot](../02-core-concepts/method#istege-baglı-parametreler-ve-adlandırılmıs-argumanlar)). Ama adları yazmak çağıranın seçimidir; derleyici kimseyi zorlamaz.

### Türlerle derleme hatasına çevirmek

Her değere kendi türünü verirseniz aynı hata derleme anında yakalanır. `readonly record struct` (C# 10) küçük, değişmez ve değeriyle karşılaştırılan bir değer türü tanımlar:

```csharp
var kargo = new Kargo(new Agirlik(1200), new Mesafe(40));
Console.WriteLine($"{kargo.Ucret()} TL");

readonly record struct Agirlik
{
    public Agirlik(int gram) => Gram = gram > 0 ? gram : throw new ArgumentOutOfRangeException(nameof(gram));
    public int Gram { get; }
}

readonly record struct Mesafe
{
    public Mesafe(int km) => Km = km > 0 ? km : throw new ArgumentOutOfRangeException(nameof(km));
    public int Km { get; }
}

class Kargo
{
    public Kargo(Agirlik agirlik, Mesafe mesafe) => (Agirlik, Mesafe) = (agirlik, mesafe);

    public Agirlik Agirlik { get; }
    public Mesafe Mesafe { get; }
    public int Ucret() => 50 + Agirlik.Gram / 100 * 2 + Mesafe.Km / 10;
}
```

```text
78 TL
```

İlk satırı `new Kargo(new Mesafe(40), new Agirlik(1200))` yaptığınızda program derlenmez:

```text
error CS1503: Argument 1: cannot convert from 'Mesafe' to 'Agirlik'
error CS1503: Argument 2: cannot convert from 'Agirlik' to 'Mesafe'
```

İki yapıcı `throw`'u koşullu işlecin içinde, bir ifade olarak kullanıyor. Kazanç yalnızca sıra değil. "Ağırlık pozitif olmalı" kuralı artık `Agirlik`'in yapıcısında, tek yerde duruyor; ağırlık alan her sınıf onu denetlenmiş olarak alır. Bir sınır var: `default(Agirlik)` yapıcıyı çalıştırmaz ve `Gram`'ı 0 olan bir değer üretir. Sıfır değeri kabul edilemiyorsa bunu bilerek tasarlayın.

<OopParameterizedConstructorSwapDiagram />

### Parametre nesnesi

Birlikte gezen parametreler çoğu zaman adı konmamış bir kavramdır. Martin Fowler'ın *Refactoring* kitabının (Kent Beck ile, 2. baskı, 2018) katalogundaki "Introduce Parameter Object" yeniden düzenlemesi bu parametreleri tek bir türde toplar; katalogdaki örnekte `amountInvoiced(startDate, endDate)` çağrısı `amountInvoiced(aDateRange)` olur. Ortaya çıkan türe parametre nesnesi (**parameter object**) denir:

```csharp
var aralik = new TarihAraligi(new DateOnly(2026, 12, 10), new DateOnly(2026, 12, 13));
var rezervasyon = new Rezervasyon("Ayşe Yılmaz", aralik);
Console.WriteLine($"{rezervasyon.Misafir}: {rezervasyon.Tarihler.GeceSayisi} gece");

var diger = new TarihAraligi(new DateOnly(2026, 12, 12), new DateOnly(2026, 12, 15));
Console.WriteLine($"Çakışıyor mu? {aralik.Cakisir(diger)}");

new TarihAraligi(new DateOnly(2026, 12, 13), new DateOnly(2026, 12, 10));

sealed class TarihAraligi
{
    public TarihAraligi(DateOnly baslangic, DateOnly bitis)
    {
        if (bitis <= baslangic)
            throw new ArgumentException("Bitiş, başlangıçtan sonra olmalı.", nameof(bitis));
        Baslangic = baslangic;
        Bitis = bitis;
    }

    public DateOnly Baslangic { get; }
    public DateOnly Bitis { get; }
    public int GeceSayisi => Bitis.DayNumber - Baslangic.DayNumber;

    public bool Cakisir(TarihAraligi diger) => Baslangic < diger.Bitis && diger.Baslangic < Bitis;
}

record Rezervasyon(string Misafir, TarihAraligi Tarihler);
```

```text
Ayşe Yılmaz: 3 gece
Çakışıyor mu? True
Unhandled exception. System.ArgumentException: Bitiş, başlangıçtan sonra olmalı. (Parameter 'bitis')
```

`Rezervasyon` artık başlangıç ve bitiş yerine tek bir `TarihAraligi` alıyor. İki tarihi birlikte ilgilendiren, hazır yardımcısı olmayan kural artık tek yerde, `TarihAraligi`'nin yapıcısında duruyor; tarih aralığı alan her sınıf onu kendiliğinden alır. Gece sayısı ve çakışma denetimi gibi davranışlar da doğal bir ev buldu.

Parametrelerin çoğu isteğe bağlıysa ve nesne adım adım toplanıyorsa başka bir araç gerekir: değerleri tek tek toplayıp nesneyi sonunda tek seferde kuran Builder kalıbı. [İç içe sınıf](../03-class-structure/nested-class#kurucu-dıs-sınıfın-ozel-yapıcısını-kullanmak) sayfasında bir örneği var; ayrıntısı Yaratımsal Tasarım Kalıpları bölümünde (Bölüm 20) ele alınacak.

## Başka dillerde doğrulama

### Java: kayıtların kompakt yapıcısı

Java'da kayıtlar (`record`) Java 16'da (JEP 395, 2021) kalıcı hale geldi. Bir kaydın kurallarını yazmanın en kısa yolu kompakt kanonik yapıcıdır (**compact canonical constructor**): Parametre listesi yazılmaz, gövde yalnızca denetimi içerir. Oracle'ın belgesine göre kompakt yapıcının sonunda parametreler kaydın alanlarına kendiliğinden atanır; bu yüzden bir parametreyi atanmadan önce değiştirmek de mümkündür:

```java
import java.time.LocalDate;
import java.util.Objects;

public class KompaktYapici {
    public static void main(String[] args) {
        var aralik = new TarihAraligi(LocalDate.of(2026, 12, 10), LocalDate.of(2026, 12, 13));
        System.out.println(aralik + ", " + aralik.geceSayisi() + " gece");
        System.out.println("[" + new Misafir("  Ayşe Yılmaz ").ad() + "]");
        new TarihAraligi(LocalDate.of(2026, 12, 13), LocalDate.of(2026, 12, 10));
    }
}

record TarihAraligi(LocalDate baslangic, LocalDate bitis) {
    TarihAraligi {
        Objects.requireNonNull(baslangic, "baslangic");
        Objects.requireNonNull(bitis, "bitis");
        if (!bitis.isAfter(baslangic)) {
            throw new IllegalArgumentException("bitiş, başlangıçtan sonra olmalı");
        }
    }

    long geceSayisi() {
        return bitis.toEpochDay() - baslangic.toEpochDay();
    }
}

record Misafir(String ad) {
    Misafir { ad = ad.strip(); }
}
```

```text
TarihAraligi[baslangic=2026-12-10, bitis=2026-12-13], 3 gece
[Ayşe Yılmaz]
Exception in thread "main" java.lang.IllegalArgumentException: bitiş, başlangıçtan sonra olmalı
```

Program `java KompaktYapici.java` ile (Java 21) çalıştırıldı. `Misafir`'in kompakt yapıcısı `ad`'ı kırptı ve alana kırpılmış değer yazıldı. `Objects.requireNonNull`, Java'nın `ThrowIfNull` karşılığıdır. C#'ın konumsal kayıtlarında kompakt yapıcı yoktur; aynı denetim için yapıcıyı açıkça yazarsınız ya da kuralı `init` erişimcisine koyarsınız.

### Python: yalnızca adla verilen parametreler ve `__post_init__`

Python'da tür denetimi derleme anında yapılmaz; yer değiştiren iki argümanı dil kendiliğinden yakalamaz. Python eğitim belgesine göre parametre listesindeki bir `*`, ondan sonraki parametreleri yalnızca adla verilen parametre (**keyword-only parameter**) yapar. `@dataclass` ise `__init__`'i kendisi üretir; belgesine göre üretilen `__init__`, sınıfta tanımlıysa `__post_init__`'i çağırır. Doğrulamanın yeri orasıdır:

```python
from dataclasses import dataclass
from datetime import date


class Kargo:
    def __init__(self, *, agirlik_gram, mesafe_km):
        self.agirlik_gram = agirlik_gram
        self.mesafe_km = mesafe_km


@dataclass(frozen=True)
class TarihAraligi:
    baslangic: date
    bitis: date

    def __post_init__(self):
        if self.bitis <= self.baslangic:
            raise ValueError("bitiş, başlangıçtan sonra olmalı")


k = Kargo(mesafe_km=40, agirlik_gram=1200)
print(k.agirlik_gram, k.mesafe_km)
print(TarihAraligi(date(2026, 12, 10), date(2026, 12, 13)))

for olustur in (lambda: Kargo(1200, 40), lambda: TarihAraligi(date(2026, 12, 13), date(2026, 12, 10))):
    try:
        olustur()
    except (TypeError, ValueError) as hata:
        print(f"{type(hata).__name__}: {hata}")
```

```text
1200 40
TarihAraligi(baslangic=datetime.date(2026, 12, 10), bitis=datetime.date(2026, 12, 13))
TypeError: Kargo.__init__() takes 1 positional argument but 3 were given
ValueError: bitiş, başlangıçtan sonra olmalı
```

Çıktıyı Python 3.15 üretti. `Kargo(1200, 40)` sırayla verildiği için reddedildi: C#'ta isteğe bağlı olan adlandırılmış argüman burada zorunlu. `__post_init__` ise C# ve Java'daki yapıcı denetiminin karşılığıdır. Python 3.10'dan beri `@dataclass(kw_only=True)` aynı "yalnızca adla" kuralını bir veri sınıfının bütün alanlarına uygular.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| parametreli yapıcı | parameterized constructor | Nesneyi kurmak için gereken verileri parametre olarak alan yapıcı. |
| koruma ifadesi | guard clause | Yapıcının ya da metodun başında bir parametreyi denetleyip kural çiğnenmişse hemen istisna fırlatan kısa denetim. |
| çağıran bilgisi | caller information | Derleyicinin çağrı noktasındaki bilgiyi (argüman ifadesi, satır, dosya) isteğe bağlı bir parametreye yazması. |
| adlandırılmış argüman | named argument | Argümanı parametrenin adıyla vermek: `mesafeKm: 40`. |
| parametre nesnesi | parameter object | Birlikte gezen parametreleri ve kurallarını tek bir türde toplayan nesne. |
| kompakt kanonik yapıcı | compact canonical constructor | Java kayıtlarında parametre listesi yazılmayan, sonunda alanları kendiliğinden atayan yapıcı. |
| yalnızca adla verilen parametre | keyword-only parameter | Python'da `*`'tan sonra gelen, yalnızca adıyla verilebilen parametre. |

## Özet

::: tip Özet
- Yapıcıya, nesnenin onsuz anlamsız ya da geçersiz olacağı veriler girer. Yapıcı bu verileri alır, denetler ve saklar.
- Koruma ifadeleri her parametreyi atamadan önce denetler. `ArgumentNullException.ThrowIfNull` (.NET 6), `ThrowIfNullOrWhiteSpace` ve `ArgumentOutOfRangeException.ThrowIf...` yardımcıları (.NET 8) bunu tek satırda, doğru istisna türüyle yapar.
- Yardımcılar parametre adını `[CallerArgumentExpression]` (C# 10) ile alır; kendi yardımcınızda da bu niteliği kullanıp adı içteki çağrılara aktarın.
- Yapıcıdan çıkarken `null` olmayan bir üye değersiz kalırsa CS8618 gelir. Çözümler: yapıcıda atamak, `?` ile boş olabilir yapmak, `required` yapmak; atama yardımcı metottaysa `[MemberNotNull]`.
- Birlikte kural taşıyan değerler yapıcı parametresi, bağımsız çok sayıda zorunlu değer `required` özellik, isteğe bağlı değerler sıradan özellik olur.
- Aynı türden iki parametre yer değiştirince derleyici fark etmez. Adlandırılmış argümanlar okunurluğu artırır, küçük değer türleri hatayı CS1503'e çevirir, parametre nesnesi birlikte gezen değerleri ve kurallarını tek türde toplar.
- Java kayıtlarında denetim kompakt kanonik yapıcıya, Python veri sınıflarında `__post_init__`'e yazılır; Python'da `*` sonrası parametreler yalnızca adla verilir.
:::

## Kaynaklar

- [Microsoft Learn: Constructor Design, Framework Design Guidelines](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/constructor)
- [Microsoft Learn: ArgumentNullException.ThrowIfNull Method](https://learn.microsoft.com/en-us/dotnet/api/system.argumentnullexception.throwifnull)
- [Microsoft Learn: ArgumentException.ThrowIfNullOrEmpty Method](https://learn.microsoft.com/en-us/dotnet/api/system.argumentexception.throwifnullorempty)
- [Microsoft Learn: ArgumentException.ThrowIfNullOrWhiteSpace Method](https://learn.microsoft.com/en-us/dotnet/api/system.argumentexception.throwifnullorwhitespace)
- [Microsoft Learn: ArgumentOutOfRangeException Class](https://learn.microsoft.com/en-us/dotnet/api/system.argumentoutofrangeexception)
- [Microsoft Learn: ArgumentOutOfRangeException.ThrowIfGreaterThan Method](https://learn.microsoft.com/en-us/dotnet/api/system.argumentoutofrangeexception.throwifgreaterthan)
- [Microsoft Learn: ArgumentOutOfRangeException.ThrowIfNegativeOrZero Method](https://learn.microsoft.com/en-us/dotnet/api/system.argumentoutofrangeexception.throwifnegativeorzero)
- [Microsoft Learn: Determine caller information using attributes](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/attributes/caller-information)
- [Microsoft Learn: Attributes for null-state static analysis](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/attributes/nullable-analysis)
- [Microsoft Learn: required modifier (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/required)
- [Microsoft Learn: Named and optional arguments](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/named-and-optional-arguments)
- [Microsoft Learn: Use immutable types and properties (System.Text.Json)](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/immutability)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Refactoring catalog: Introduce Parameter Object](https://refactoring.com/catalog/introduceParameterObject.html)
- [Martin Fowler: Refactoring, 2nd edition](https://martinfowler.com/books/refactoring.html)
- [Oracle: Record Classes (Java SE 21)](https://docs.oracle.com/en/java/javase/21/language/records.html)
- [Python docs: dataclasses](https://docs.python.org/3/library/dataclasses.html)
- [Python docs: More Control Flow Tools](https://docs.python.org/3/tutorial/controlflow.html)
