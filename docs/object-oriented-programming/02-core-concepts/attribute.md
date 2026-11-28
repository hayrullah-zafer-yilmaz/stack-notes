---
title: Nitelik (Attribute)
description: Attribute sözcüğünün iki anlamı; genel OOP ve UML'de nesnenin verisi, Python'da noktayla erişilen her değer, C#'ta ise köşeli parantezle koda eklenen üst veri; Obsolete, Flags ve Serializable, kendi niteliğinizi yazmak, AttributeUsage, yansımayla nitelik okumak ve iki anlamı karıştırmamak.
---

# Nitelik (Attribute)

İngilizce "attribute" sözcüğü nesne yönelimli programlamada iki ayrı şeyin adıdır. Genel OOP dilinde ve UML çizimlerinde nitelik (**attribute**), bir nesnenin taşıdığı veridir: bir öğrencinin adı, bir dersin kontenjanı. C#'ta ise aynı sözcük, köşeli parantezlerle koda yapıştırılan bir **üst veri** (**metadata**) etiketinin adıdır: `[Obsolete]`, `[Serializable]`.

İki anlam birbirine o kadar uzaktır ki aynı cümlede karışabilirler. Bu sayfa önce birinci anlamı, sonra C#'taki anlamı anlatır ve en sonda ikisini aynı programda buluşturur: C# niteliklerini, bir nesnenin niteliklerine, yani verilerine yapıştırırsınız.

::: info Bu konuda
- "Attribute" sözcüğünün iki anlamı
- Birinci anlam: nesnenin verisi; UML'de nitelik, C#'ta alan ve özellik
- Python'da ve JavaScript'te "attribute"
- İkinci anlam: C#'ta koda eklenen üst veri
- Derleyicinin okuduğu nitelikler: `[Obsolete]`
- Kütüphanenin okuduğu nitelikler: `[Flags]` ve `[Serializable]`
- Kendi niteliğinizi yazmak ve `AttributeUsage`
- Nitelikleri yansımayla okumak: küçük bir doğrulayıcı
:::

## Bir sözcük, iki anlam

| | Birinci anlam | İkinci anlam |
| --- | --- | --- |
| Nerede kullanılır? | Genel OOP dili, UML sınıf şemaları, Python | C# ve .NET |
| Neyi anlatır? | Bir nesnenin taşıdığı bir veri | Koda eklenen, kodun kendisini anlatan bilgi |
| Neye aittir? | Nesneye: her örnekte ayrı bir değeri olur | Bir bildirime: sınıfa, metoda, özelliğe |
| C#'ta karşılığı | Alan (**field**) ve özellik (**property**) | `[Obsolete]` gibi köşeli parantezli etiketler |
| Örnek | "`Ders`'in `Kontenjan` niteliği 30'dur." | "`EskiMetot` metodunda `[Obsolete]` niteliği var." |

<OopAttributeTwoMeaningsDiagram />

Bu kursta iki anlam için de "nitelik" sözcüğü kullanılır, ama hangisinin kastedildiği her zaman bağlamdan bellidir: Bir nesnenin verisinden söz ederken genel OOP anlamı, köşeli parantezli bir etiketten söz ederken C# anlamı. Karışıklık olabilecek yerlerde "C# niteliği" denir.

::: tip Akılda tutun
Genel OOP'de nitelik nesnenin bir verisidir ve her örnekte ayrı bir değer taşır. C#'ta nitelik ise bir bildirime eklenen üst veridir ve kodun kendisi hakkında bilgi verir.
:::

## Birinci anlam: nesnenin verisi

Nesne yönelimli tasarımın genel dilinde bir nesnenin durumunu oluşturan her adlandırılmış veriye nitelik denir. Bir `Ogrenci` nesnesinin nitelikleri adı, numarası ve not ortalaması olabilir. Her öğrencinin bu niteliklerinin kendine ait değerleri vardır.

Bu anlam en açık biçimde UML sınıf şemalarında görünür. [Sınıf](./class) konusunda gördüğünüz üç bölmeli kutunun orta bölmesi, sınıfın niteliklerine ayrılmıştır. Her nitelik bir erişim işareti, bir ad ve bir türle yazılır: `- _ogrenciler : List<string>`, `+ Kontenjan : int`. UML bir tasarım dilidir ve niteliğin kodda nasıl uygulanacağını söylemez.

C#'ta bu anlamdaki bir nitelik iki biçimde uygulanır:

- **Alan** olarak: `private int _kontenjan;` Veri doğrudan bir değişkende durur ([Alan](./field)).
- **Özellik** olarak: `public int Kontenjan { get; }` Veri denetimli bir erişimle dışarıya açılır ([Özellik](./property)).

::: warning "Özellik" ile "nitelik" Türkçede de karışabilir
Türkçe kaynaklarda "property" için de, genel OOP anlamındaki "attribute" için de zaman zaman "özellik" sözcüğü kullanılır. Bu kursta **özellik** her zaman C#'taki `property` üyesidir: `get` ve `set` erişimcileri olan, kod çalıştıran bir üye. **Nitelik** ise ya bir nesnenin verisi (genel anlam) ya da köşeli parantezli bir C# etiketidir. Başka bir kaynakta "sınıfın özellikleri" gibi bir ifade görürseniz, yazarın hangisini kastettiğine bakın.
:::

### Python'da "attribute"

Bazı diller sözcüğü daha geniş kullanır. Python'un resmi sözlüğü niteliği, bir nesneyle ilişkili ve genellikle noktalı ifadeyle adından erişilen bir değer olarak tanımlar: `o` nesnesinin `a` adlı bir niteliği varsa ona `o.a` diye erişilir. Bu tanıma metotlar da girer:

```python
class Kitap:
    def __init__(self, ad):
        self.ad = ad

    def kunye(self):
        return f"«{self.ad}»"


k = Kitap("Nutuk")
print(hasattr(k, "ad"))
print(getattr(k, "ad"))
print(hasattr(k, "kunye"))
k.raf = "B-12"
print(vars(k))
```

```text
True
Nutuk
True
{'ad': 'Nutuk', 'raf': 'B-12'}
```

Bu kodu Python 3.15 ile çalıştırdık. `hasattr(k, "ad")` ve `hasattr(k, "kunye")` ikisi de `True` döndü: Python'a göre hem veri (`ad`) hem metot (`kunye`) birer niteliktir. `getattr` bir niteliği adıyla okur. `k.raf = "B-12"` satırı nesneye çalışma anında, sınıfında olmayan yeni bir nitelik ekledi. `vars(k)` ise nesnenin kendi üzerinde taşıdığı veri niteliklerini bir sözlük olarak gösterdi; metotlar sınıfta durduğu için bu listede yoktur. Python'un bu dinamik yapısı [Sınıf tabanlı programlama](../01-introduction/class-based-programming) sayfasında da anlatılıyor.

### JavaScript'te "attribute"

JavaScript tarafında aynı sözcüğün üçüncü bir anlamı vardır: HTML öğelerinin etiket içinde yazılan bilgileri, örneğin bir `<img>` etiketinin `src` ya da `onerror` değeri. [JavaScript'in dezavantajları](../../javascript/01-introduction/disadvantages) sayfasında XSS saldırısını anlatırken bu anlamda `onerror` özniteliğiyle karşılaştınız. Bu anlam nesne yönelimli programlamanın kavramı değil, HTML'in bir parçasıdır.

## İkinci anlam: C#'ta üst veri

C#'ta nitelik, bir bildirimin, yani bir sınıfın, metodun, özelliğin ya da parametrenin üzerine köşeli parantezlerle yazılan bir etikettir. Microsoft'un belgesine göre nitelikler, koda üst veri ya da bildirimsel bilgi eklemenin bir yoludur. **Üst veri**, programdaki türleri anlatan bilgidir: "bu sınıfın adı şu, şu metotları var". Her .NET derlemesi (`.dll` ya da `.exe`) bu bilgiyi zaten içerir; nitelikler ona sizin eklemek istediğiniz bilgiyi ekler.

Nitelikler C# 1.0'dan (2002) beri dilin bir parçasıdır. Temel kuralları şunlardır:

- **Bir nitelik aslında bir sınıftır.** `System.Attribute` sınıfından türer. `[Obsolete]` yazdığınızda .NET'teki `ObsoleteAttribute` sınıfını kullanırsınız.
- **`Attribute` eki yazılmayabilir.** Microsoft'un belgesine göre bütün nitelik sınıflarının adları geleneksel olarak `Attribute` ile biter, ama kullanırken bu eki yazmak zorunda değilsiniz: `[Obsolete]` ile `[ObsoleteAttribute]` aynıdır.
- **Nitelikler argüman alabilir.** `[Obsolete("Yeni metodu kullanın.")]` yazdığınızda, metin niteliğin yapıcısına gider; bu, `new ObsoleteAttribute("Yeni metodu kullanın.")` yazmak gibidir. Yapıcıya sırayla verilen bu argümanlara **konumsal parametre** (**positional parameter**), `Ad = deger` biçiminde yazılanlara **adlandırılmış parametre** (**named parameter**) denir.
- **Nitelik tek başına bir şey yapmaz.** Bir niteliği yalnızca birisi okuduğunda bir etkisi olur. Okuyan derleyici, bir .NET kütüphanesi ya da sizin kodunuz olabilir.

Son kural en önemlisidir. Aşağıdaki üç bölüm, üç farklı okuyucuyu gösterir.

### Derleyicinin okuduğu nitelik: `[Obsolete]`

Bir metodu artık kullanılmasın istiyorsunuz, ama onu kullanan eski kod var ve bir anda silemezsiniz. `[Obsolete]` niteliği, metodu "eskimiş" diye işaretler. Microsoft'un belgesine göre eskimiş olarak işaretlenmiş bir öğeyi kullanmak bir uyarı ya da hata üretir:

```csharp
var hesap = new FiyatHesaplayici();
Console.WriteLine(hesap.KdvliFiyat(100m));
Console.WriteLine(hesap.EskiKdvliFiyat(100m));

class FiyatHesaplayici
{
    [Obsolete("KdvliFiyat metodunu kullanın.")]
    public decimal EskiKdvliFiyat(decimal fiyat) => fiyat * 1.18m;

    public decimal KdvliFiyat(decimal fiyat) => fiyat * 1.20m;
}
```

```text
warning CS0618: 'FiyatHesaplayici.EskiKdvliFiyat(decimal)' is obsolete: 'KdvliFiyat metodunu kullanın.'
120,00
118,00
```

Program çalıştı, ama derleyici `EskiKdvliFiyat` çağrısını gördü, metodun üzerindeki niteliği okudu ve `CS0618` uyarısını, sizin yazdığınız açıklamayla birlikte verdi. Niteliğin ikinci argümanını `true` yaparsanız uyarı hataya dönüşür ve eski metodu çağıran kod artık derlenmez:

```csharp
[Obsolete("KdvliFiyat metodunu kullanın.", true)]
public decimal EskiKdvliFiyat(decimal fiyat) => fiyat * 1.18m;
```

```text
error CS0619: 'FiyatHesaplayici.EskiKdvliFiyat(decimal)' is obsolete: 'KdvliFiyat metodunu kullanın.'
```

Bu, büyük kod tabanlarında bir metodu adım adım emekliye ayırmanın yaygın yoludur: Önce uyarı verirsiniz, kullanıcılar yeni metoda geçer, sonra hataya çevirirsiniz, en sonda metodu silersiniz.

### Kütüphanenin okuduğu nitelikler: `[Flags]` ve `[Serializable]`

Bazı nitelikleri derleyici değil, .NET'in kendi kütüphaneleri okur. `[Flags]` bunun kısa bir örneğidir. Bir **numaralandırmayı** (**enum**), yani adlandırılmış sabitlerden oluşan bir türü, birleştirilebilir seçenekler olarak işaretler:

```csharp
var izin = Izin.Okuma | Izin.Yazma;
var renk = Renk.Kirmizi | Renk.Yesil;

Console.WriteLine(izin);
Console.WriteLine(renk);
Console.WriteLine(typeof(Izin).IsDefined(typeof(FlagsAttribute), false));
Console.WriteLine(typeof(Renk).IsDefined(typeof(FlagsAttribute), false));

[Flags]
enum Izin
{
    Yok = 0,
    Okuma = 1,
    Yazma = 2,
    Silme = 4
}

enum Renk
{
    Kirmizi = 1,
    Yesil = 2
}
```

```text
Okuma, Yazma
3
True
False
```

İki numaralandırmada da iki değer `|` operatörüyle birleştirildi ve sayı olarak ikisinin değeri de 3'tür. Ama ekrana yazıldıklarında farklı davrandılar. Yazdırma sırasında çağrılan `ToString()`, türün üzerinde `[Flags]` niteliği olup olmadığına baktı. `Izin`'de niteliği buldu ve 3'ü "Okuma, Yazma" diye açtı. `Renk`'te bulamadı ve yalnızca sayıyı yazdı. Son iki satır, `IsDefined` ile aynı soruyu kendimiz sorduk: Nitelik birinde var, ötekinde yok.

`[Serializable]`, Microsoft'un belgelerinde nitelik sözdizimini tanıtmak için kullanılan klasik örnektir. Bir sınıfı, .NET'in eski, biçimlendirici tabanlı **serileştirme** (**serialization**) sistemiyle, yani nesneyi bayt dizisine çevirip kaydetme sistemiyle uyumlu diye işaretler:

```csharp
using System.Reflection;

Console.WriteLine(typeof(Kayit).Attributes);
Console.WriteLine(typeof(Kayit).GetCustomAttribute<SerializableAttribute>() is not null);

[Serializable]
class Kayit
{
    public string Ad { get; set; } = "";
}
```

```text
Serializable, BeforeFieldInit
True
```

`typeof(Kayit).Attributes`, türün üst verisindeki bayrakları listeler ve `Serializable` orada görünür. Nitelik, derlenmiş dosyaya türün bir özelliği olarak yazılmıştır. Ancak bu niteliği okuyan serileştirme sistemi artık önerilmiyor: Aynı programda eski `Type.IsSerializable` özelliğini kullanmak, .NET 11 SDK ile derlerken `SYSLIB0050` uyarısını verdi: "Formatter-based serialization is obsolete and should not be used." `[Serializable]`'ı eski kodda görürsünüz; yeni kodda nesneleri JSON gibi biçimlere çeviren güncel kütüphaneler kendi niteliklerini kullanır.

::: tip Akılda tutun
Bir C# niteliği yalnızca bir etikettir. Etkisi, onu okuyan şeyden gelir: `[Obsolete]`'u derleyici, `[Flags]`'i .NET kütüphanesi okur. Kimse okumazsa nitelik hiçbir şey yapmaz.
:::

## Kendi niteliğinizi yazmak ve yansımayla okumak

Kendi niteliğinizi yazmak için `Attribute`'tan türeyen bir sınıf tanımlarsınız. Onu okumak içinse **yansıma** (**reflection**) kullanırsınız: program çalışırken türlerin, üyelerin ve üzerlerindeki niteliklerin bilgisine ulaşmayı sağlayan .NET araçları. [Özellik](./property) konusunda yansımayla bir sınıfın gizli metotlarını listelemiştiniz; burada aynı araçla nitelik arayacağız.

Bir üyelik formunun verilerini tutan bir sınıf düşünün. Bazı alanlar boş bırakılamaz, bazılarının bir uzunluk sınırı var. Bu kuralları her alanın üzerine bir nitelikle yazıp, tek bir genel doğrulayıcıyla denetleyelim:

```csharp
using System.Reflection;

var kayit = new UyeKaydi
{
    Ad = "",
    Eposta = "ayse@ornek.com",
    Sehir = "Kahramanmaraş Onikişubat"
};

foreach (var hata in Dogrulayici.Dogrula(kayit))
    Console.WriteLine($"✗ {hata}");

class UyeKaydi
{
    [Zorunlu]
    public string Ad { get; set; } = "";

    [Zorunlu]
    [EnFazla(40)]
    public string Eposta { get; set; } = "";

    [EnFazla(20)]
    public string Sehir { get; set; } = "";
}

[AttributeUsage(AttributeTargets.Property)]
class ZorunluAttribute : Attribute
{
}

[AttributeUsage(AttributeTargets.Property)]
class EnFazlaAttribute(int uzunluk) : Attribute
{
    public int Uzunluk { get; } = uzunluk;
}

static class Dogrulayici
{
    public static List<string> Dogrula(object nesne)
    {
        List<string> hatalar = [];

        foreach (PropertyInfo ozellik in nesne.GetType().GetProperties())
        {
            string deger = ozellik.GetValue(nesne) as string ?? "";

            if (ozellik.GetCustomAttribute<ZorunluAttribute>() is not null && deger.Length == 0)
                hatalar.Add($"{ozellik.Name} boş bırakılamaz.");

            if (ozellik.GetCustomAttribute<EnFazlaAttribute>() is { } sinir && deger.Length > sinir.Uzunluk)
                hatalar.Add($"{ozellik.Name} en fazla {sinir.Uzunluk} karakter olabilir, {deger.Length} karakter verildi.");
        }

        return hatalar;
    }
}
```

```text
warning IL2075: 'this' argument does not satisfy 'DynamicallyAccessedMemberTypes.PublicProperties' in call to 'System.Type.GetProperties()'. ...
✗ Ad boş bırakılamaz.
✗ Sehir en fazla 20 karakter olabilir, 24 karakter verildi.
```

Programı üç parçada okuyalım.

**Nitelik sınıfları.** `ZorunluAttribute` ve `EnFazlaAttribute`, `Attribute`'tan türeyen iki sınıftır. `ZorunluAttribute`'un hiçbir üyesi yoktur; varlığı yeterli bir bilgidir. `EnFazlaAttribute` bir sayı taşır: `[EnFazla(20)]` yazıldığında 20, birincil yapıcının `uzunluk` parametresine gider ve `Uzunluk` özelliğinde saklanır. Sınıf adları `Attribute` ile bittiği halde kullanırken `[Zorunlu]` ve `[EnFazla(20)]` yazdık. İki sınıfın da üzerindeki `[AttributeUsage(AttributeTargets.Property)]`, bir niteliğin üzerine yazılmış bir niteliktir: "Bu nitelik yalnızca özelliklere uygulanabilir" der.

**Nitelikleri taşıyan sınıf.** `UyeKaydi`'nın her özelliği kendi kurallarını üzerinde taşır. `Eposta` iki nitelik taşıyor: hem zorunlu hem en fazla 40 karakter. Sınıfın kendisinde hiçbir denetim kodu yok; kurallar bildirimsel (**declarative**) olarak, "ne istendiği" biçiminde yazıldı. [Bildirimsel programlama](../01-introduction/declarative-programming) sayfasındaki "nasıl değil ne" fikrinin küçük bir uygulamasıdır.

**Doğrulayıcı.** `Dogrula` metodu, kendisine verilen nesnenin türünü hiç bilmez; her türle çalışır:

1. `nesne.GetType().GetProperties()` nesnenin bütün `public` özelliklerini birer `PropertyInfo` olarak verir. `PropertyInfo`, bir özellik hakkındaki üst veriyi taşıyan nesnedir.
2. `ozellik.GetValue(nesne)` o özelliğin bu nesnedeki değerini okur. `as string ?? ""` değeri metne çevirir, değer metin değilse ya da `null`'sa boş metin kullanır.
3. `ozellik.GetCustomAttribute<ZorunluAttribute>()` özelliğin üzerinde `[Zorunlu]` niteliği varsa onu, yoksa `null` döndürür. Nitelik varsa ve değer boşsa bir hata eklenir.
4. `is { } sinir` kalıbı, `GetCustomAttribute` sonucu `null` değilse onu `sinir` adlı bir değişkene koyar. Böylece niteliğin taşıdığı `Uzunluk` değeri okunabilir.

Sonuçta `Ad` boş olduğu için, `Sehir` de 24 karakterle 20 karakter sınırını aştığı için reddedildi. `Eposta` iki kuralı da geçti.

Çıktının ilk satırındaki `IL2075` uyarısı derleyiciden değil, .NET'in kod kırpma çözümleyicisinden gelir. Microsoft'un belgesine göre `dotnet run dosya.cs` ile çalışan tek dosyalık programlarda **Native AOT** yayımlama, yani programı önceden makine koduna derleyip gereksiz kodu kırpma seçeneği, varsayılan olarak açıktır. Kırpma, kullanılmadığını düşündüğü üyeleri programdan çıkarabilir. `nesne.GetType()` ile hangi türün özelliklerinin okunacağı ise ancak çalışma anında belli olur; çözümleyici bu yüzden `GetType().GetProperties()` gibi yansıma çağrılarını işaretler. Program `dotnet run` ile sorunsuz çalıştı. Uyarı, yansımanın bir bedeli olduğunu hatırlatır: Derleyici, çalışma anında hangi üyelere ihtiyaç duyacağınızı önceden bilemez.

<OopAttributeReflectionDiagram />

### Derleyicinin koyduğu sınırlar

C# nitelikleri iki yerde derleyicinin denetiminden geçer.

**Hedef.** `AttributeUsage` ile bir niteliği yalnızca özelliklere izin verecek şekilde tanımladıysanız, onu bir metoda yazmak reddedilir:

```csharp
class Fatura
{
    [Zorunlu]
    public void Kes() { }
}

[AttributeUsage(AttributeTargets.Property)]
class ZorunluAttribute : Attribute
{
}
```

```text
error CS0592: Attribute 'Zorunlu' is not valid on this declaration type. It is only valid on 'property, indexer' declarations.
```

Microsoft'un belgesine göre `AttributeUsage` yazılmamış bir nitelik, varsayılan olarak her hedefe uygulanabilir, aynı öğeye yalnızca bir kez yazılabilir ve türetilen sınıflara geçer.

**Argümanlar.** Nitelik argümanları derleme anında bilinen değerler olmalıdır, çünkü derlenmiş dosyanın üst verisine yazılırlar. Microsoft'un belgesi izin verilen türleri `bool`, `int`, `double`, `string`, `Type`, numaralandırmalar ve bunların dizileri gibi basit türler olarak sayar:

```csharp
class UyeKaydi
{
    [EnFazla(DateTime.Today.Day)]
    public string Ad { get; set; } = "";
}
```

```text
error CS0182: An attribute argument must be a constant expression, typeof expression or array creation expression of an attribute parameter type
```

Ayın gününe bağlı bir uzunluk sınırı derleme anında bilinemez; derleyici bu yüzden reddetti.

C# 11 (2022) ile niteliklerin kendisi de genel tür (**generic**) olabilir hale geldi: `class OrnekAttribute<T> : Attribute` gibi bir sınıf tanımlayıp onu `[Ornek<int>]` diye kullanabilirsiniz. Bu, `typeof(...)` argümanı almak yerine türü doğrudan niteliğin parçası yapmanın yoludur.

### Nitelik nesneleri ne zaman oluşur?

`[EnFazla(20)]` yazdığınızda bellekte hemen bir `EnFazlaAttribute` nesnesi oluşmaz. Derlenmiş dosyada yalnızca "bu özelliğin üzerinde 20 argümanıyla bir `EnFazla` niteliği var" bilgisi durur. Microsoft'un belgesine göre nitelik nesneleri tembel oluşturulur: `GetCustomAttribute` ya da `GetCustomAttributes` çağrılana kadar üretilmezler ve her çağrıda yeniden üretilirler.

```csharp
using System.Reflection;

var ozellik = typeof(UyeKaydi).GetProperty("Ad")!;
var ilk = ozellik.GetCustomAttribute<EnFazlaAttribute>();
var ikinci = ozellik.GetCustomAttribute<EnFazlaAttribute>();

Console.WriteLine(ilk?.Uzunluk);
Console.WriteLine(ReferenceEquals(ilk, ikinci));

class UyeKaydi
{
    [EnFazla(20)]
    public string Ad { get; set; } = "";
}

class EnFazlaAttribute(int uzunluk) : Attribute
{
    public int Uzunluk { get; } = uzunluk;
}
```

```text
20
False
```

İki çağrı aynı değeri taşıyan iki ayrı nesne döndürdü: `ReferenceEquals` `False` verdi. Satırın sonundaki `!`, derleyiciye "`GetProperty` burada `null` döndürmeyecek, bundan eminim" der. Bu davranışın pratik sonucu şudur: Aynı niteliği bir döngüde binlerce kez okuyorsanız, sonucu bir kez okuyup saklamak daha hızlıdır.

::: warning Yansımanın bir bedeli var
Yansıma, derleyicinin denetleyemediği bir dünyadır. `GetProperty("Ad")` içindeki metinde bir yazım hatası yaparsanız, derleyici bunu fark etmez; program çalışırken `null` alırsınız. Yansımalı çağrılar doğrudan üye erişiminden yavaştır ve yukarıda gördüğünüz gibi kod kırpmayla da iyi anlaşmaz. Nitelikleri ve yansımayı, gerçekten türden bağımsız kod yazmanız gereken yerlerde, örneğin doğrulama, serileştirme ya da test kütüphanelerinde kullanın; sıradan iş mantığında değil.
:::

## İki anlam yan yana

Son doğrulayıcı programına bir kez daha bakın. Aynı satırda iki anlam birden duruyor:

```csharp
[EnFazla(20)]
public string Sehir { get; set; } = "";
```

- `Sehir`, `UyeKaydi` nesnesinin bir **niteliğidir** (genel OOP anlamı): her üye kaydının ayrı bir şehir değeri var. C#'ta bu nitelik bir **özellik** olarak uygulandı.
- `[EnFazla(20)]` bir **C# niteliğidir** (ikinci anlam): `Sehir` özelliğinin bildirimine eklenmiş, bütün kayıtlar için aynı olan bir üst veri.

İkisinin farkı tek bir soruyla anlaşılır: "Bu bilgi her nesnede farklı olabilir mi?" Şehir her kayıtta farklıdır; nesnenin verisidir. "En fazla 20 karakter" kuralı ise bütün kayıtlarda aynıdır; sınıfın tanımına, yani kodun kendisine aittir.

::: warning İki anlamı aynı cümlede karıştırmayın
"`UyeKaydi`'nın nitelikleri" dediğinizde, dinleyen kişi `Ad`, `Eposta` ve `Sehir`'i de anlayabilir, `[Zorunlu]` ve `[EnFazla]`'yı da. C# ile çalışan bir ekipte "attribute" sözcüğü çoğu zaman köşeli parantezli etiketi anlatır; UML ya da Python konuşulan bir toplantıda ise nesnenin verisini. Karışıklık olabilecek yerde "özellikler" (`Ad`, `Eposta`) ya da "C# nitelikleri" (`[Zorunlu]`) diyerek hangisini kastettiğinizi açıkça söyleyin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| nitelik (genel OOP) | attribute | Bir nesnenin taşıdığı adlandırılmış veri; C#'ta alan ya da özellikle uygulanır. |
| nitelik (C#) | attribute | Bir bildirime köşeli parantezle eklenen, `System.Attribute`'tan türeyen üst veri. |
| üst veri | metadata | Programdaki türleri ve üyeleri anlatan, derlenmiş dosyada saklanan bilgi. |
| konumsal parametre | positional parameter | Nitelik yapıcısına sırayla verilen argüman. |
| adlandırılmış parametre | named parameter | Niteliğin bir özelliğine `Ad = deger` biçiminde verilen argüman. |
| yansıma | reflection | Program çalışırken türlerin, üyelerin ve niteliklerin bilgisine ulaşmayı sağlayan araçlar. |
| numaralandırma | enum | Adlandırılmış sabitlerden oluşan tür. |
| serileştirme | serialization | Bir nesneyi kaydedilebilir ya da gönderilebilir bir biçime çevirmek. |
| bildirimsel | declarative | Nasıl yapılacağını değil, ne istendiğini yazan yaklaşım. |
| genel tür | generic | Bir ya da daha çok tür parametresi alan tür (`List<T>` gibi). |
| Native AOT | Native ahead-of-time | Programı çalıştırmadan önce makine koduna derleyip kullanılmayan kodu kırpan yayımlama biçimi. |

## Özet

::: tip Özet
- "Attribute" iki şeyin adıdır: genel OOP ve UML'de nesnenin bir verisi, C#'ta ise bir bildirime eklenen üst veri.
- Genel anlamdaki nitelikler C#'ta alan ve özellik olarak uygulanır. Python bu sözcüğü noktayla erişilen her değer, metotlar dahil, için kullanır.
- C# nitelikleri `System.Attribute`'tan türeyen sınıflardır; köşeli parantezle yazılır ve `Attribute` eki yazılmayabilir.
- Bir nitelik tek başına hiçbir şey yapmaz. `[Obsolete]`'u derleyici, `[Flags]`'i .NET kütüphanesi, kendi niteliklerinizi yansımayla sizin kodunuz okur.
- `AttributeUsage` bir niteliğin hangi öğelere uygulanabileceğini sınırlar; nitelik argümanları derleme anında bilinen basit değerler olmalıdır.
- Nitelik nesneleri yalnızca okunduklarında ve her okumada yeniden oluşturulur. Yansıma güçlüdür ama derleme anı denetiminden ve hızdan ödün verir.
- "Bu bilgi her nesnede farklı olabilir mi?" sorusu iki anlamı ayırır: Evet ise nesnenin verisi, hayır ise sınıfın üst verisidir.
:::

## Kaynaklar

- [Microsoft Learn: Attributes and reflection (C#)](https://learn.microsoft.com/en-us/dotnet/csharp/advanced-topics/reflection-and-attributes/)
- [Microsoft Learn: Tutorial, define and read custom attributes](https://learn.microsoft.com/en-us/dotnet/csharp/advanced-topics/reflection-and-attributes/attribute-tutorial)
- [Microsoft Learn: Attributes interpreted by the compiler, miscellaneous](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/attributes/general)
- [Microsoft Learn: FlagsAttribute Class](https://learn.microsoft.com/en-us/dotnet/api/system.flagsattribute)
- [Microsoft Learn: File-based apps](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Python documentation: Glossary, attribute](https://docs.python.org/3/glossary.html)
- [Wikipedia: Class diagram](https://en.wikipedia.org/wiki/Class_diagram)
