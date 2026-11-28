---
title: Sınıf (Class)
description: Sınıfın hem kalıp hem tür olması, bir sınıf tanımının parçaları, bir gereksinimden sınıf tasarlamak, sınıf değişmezi, UML sınıf şeması, varsayılan erişim düzeyleri, abstract, sealed, static ve partial sınıflar ve iyi bir sınıfın ölçüsü.
---

# Sınıf (Class)

[Nesne](./object) konusunda iki termostat ürettiniz. İkisi de aynı alanlara ve aynı metotlara sahipti, çünkü ikisi de aynı tariften, `Termostat` sınıfından çıktı. Sınıf (**class**), bir türden nesnelerin hangi verileri tutacağını ve hangi işleri yapabileceğini tanımlayan kalıptır.

Sınıf tabanlı dillerin genel kuralları, örnek ve statik üyeler, C#'taki `class`, `struct` ve `record` farkı [Sınıf tabanlı programlama](../01-introduction/class-based-programming) sayfasında anlatıldı. Bu sayfa sınıfa tasarım gözüyle bakar: Bir sınıf tanımı nasıl okunur, bir gereksinim metninden sınıf nasıl çıkarılır, bir sınıfın hangi kuralı her zaman koruması gerekir ve iyi bir sınıf neye benzer.

::: info Bu konuda
- Sınıfın iki rolü: nesnelerin kalıbı ve derleyicinin bildiği bir tür
- Bir sınıf tanımının parçaları ve üye türleri
- Bir gereksinim metninden sınıf tasarlamak
- Sınıf değişmezi: sınıfın her zaman koruduğu kural
- UML sınıf şeması
- Varsayılan erişim düzeyleri
- `abstract`, `sealed`, `static` ve `partial` sınıflar
- İyi bir sınıfın ölçüsü: tek bir kavram
:::

## Sınıfın iki rolü: kalıp ve tür

Bir sınıf aynı anda iki iş görür.

**Birincisi, nesnelerin kalıbıdır.** Sınıf, "bu türden her nesnenin şu alanları olur, şu metotları olur, şöyle başlatılır" der. Kalıbın kendisi bir nesne değildir. Microsoft'un C# belgeleri bunu açıkça söyler: Sınıf tanımı türü tanımlar, nesne oluşturmaz. Nesneyi `new` oluşturur. Bir sınıf yazıp hiç `new` çağırmazsanız bellekte o sınıftan tek bir nesne bile olmaz.

**İkincisi, derleyicinin bildiği bir türdür** (**type**). `int` ve `string` gibi hazır türler nasıl değişkenlerin, parametrelerin ve listelerin türü olabiliyorsa, sizin yazdığınız sınıf da olabilir. Derleyici bu türü bilir ve onunla yapılan her işlemi denetler:

```csharp
List<Ders> donem = [new Ders("OOP 101", 30), new Ders("VT 201", 25)];

Console.WriteLine($"Toplam kontenjan: {ToplamKontenjan(donem)}");

static int ToplamKontenjan(List<Ders> dersler)
{
    int toplam = 0;
    foreach (Ders ders in dersler)
        toplam += ders.Kontenjan;
    return toplam;
}

class Ders(string kod, int kontenjan)
{
    public string Kod { get; } = kod;
    public int Kontenjan { get; } = kontenjan;
}
```

```text
Toplam kontenjan: 55
```

Bu küçük programda `Ders` adı üç farklı yerde tür olarak kullanılıyor:

- `List<Ders>` bir **liste türüdür**: "içinde yalnızca `Ders` nesneleri olan liste". Köşeli parantezli yazım (`[...]`), C# 12 ile gelen koleksiyon ifadesidir.
- `ToplamKontenjan(List<Ders> dersler)` bir **parametre türüdür**: Fonksiyon yalnızca ders listesi kabul eder.
- `foreach (Ders ders in dersler)` bir **değişken türüdür**: Döngüdeki her eleman bir `Ders`'tir, bu yüzden `ders.Kontenjan` yazmak güvenlidir.

`Console.WriteLine` satırının altına `Ders yanlis = "OOP 101";` satırını ekleyip programı yeniden çalıştırmayı deneyin:

```text
error CS0029: Cannot implicitly convert type 'string' to 'Ders'
```

Derleyici reddetti: Bir metin bir ders değildir. Sınıfınız artık dilin tür sisteminin bir parçasıdır ve derleyici onu `int` ya da `string` kadar ciddiye alır.

::: tip Akılda tutun
Sınıf hem bir kalıptır (nesneler ondan üretilir) hem bir türdür (değişkenler, parametreler ve listeler onunla tanımlanır). Sınıf tanımı tek başına hiçbir nesne üretmez.
:::

## Bir sınıf tanımının parçaları

Bir sınıf tanımı bir başlık ve süslü parantezler arasında bir gövdeden oluşur. Başlıkta erişim düzeyi, `class` sözcüğü ve sınıfın adı yazar. Gövdedeki her bildirime sınıfın bir **üyesi** (**member**) denir.

<OopClassAnatomyDiagram />

C#'ta bir sınıfın içinde bulunabilecek başlıca üyeler şunlardır:

| Üye | Ne işe yarar? | Ayrıntı |
| --- | --- | --- |
| Alan (**field**) | Nesnenin verisini tutan değişken | [Alan](./field) |
| Sabit (**constant**) | Derleme anında bilinen, hiç değişmeyen değer (`const`) | [Alan](./field) |
| Özellik (**property**) | Veriye denetimli erişim: okuma, yazma, hesaplama | [Özellik](./property) |
| Metot (**method**) | Nesnenin davranışı | [Metot](./method) |
| Yapıcı (**constructor**) | Yeni nesneyi geçerli bir başlangıç durumuna getirir | [Yapıcı metot](./constructor) |
| Sonlandırıcı (**finalizer**) | Nesne bellekten kaldırılmadan önce çalışabilen özel metot | [Yıkıcı metot](./destructor) |
| Olay (**event**) | Nesnenin "şu oldu" diye başkalarına haber vermesi | [Sınıf üyeleri](../03-class-structure/class-members) |
| İç içe tür (**nested type**) | Sınıfın içinde tanımlanan başka bir tür | [İç içe sınıf ve iç sınıf](../03-class-structure/nested-class) |

Üyelerin sırası C# için önemli değildir; bir metot, kendisinden sonra yazılan bir alanı kullanabilir. Ama okuyan insan için önemlidir. .NET çalışma zamanı ekibinin kodlama kuralları alanların sınıfın en üstüne yazılmasını ister. Bu sayfadaki örnekler önce alanları, sonra özellikleri, sonra yapıcıyı, en sonda metotları yazar.

## Bir gereksinimden sınıfa

Sınıf yazmak, çoğu zaman bir metni okumakla başlar. Bir üniversitenin ders kayıt sistemi için şu gereksinim verilmiş olsun:

> Her dersin bir kodu ve bir kontenjanı vardır. Öğrenciler bir derse kaydolabilir ve kayıtlarını sildirebilir. Kontenjan dolduğunda yeni kayıt kabul edilmez. Ders, kaç boş yeri kaldığını ve kayıtlı öğrencilerin listesini bildirebilir.

Bu metinden bir sınıf çıkarmanın klasik ve basit bir yolu, sözcük türlerine bakmaktır:

| Metinde | Örnek | Sınıfta karşılığı |
| --- | --- | --- |
| Ana isim | ders | Sınıfın adı: `Ders` |
| Dersin sahip olduğu şeyler | kod, kontenjan, öğrenciler | Alanlar ve özellikler: `Kod`, `Kontenjan`, `_ogrenciler` |
| Fiiller | kaydolmak, kaydı sildirmek, bildirmek | Metotlar: `Kaydet`, `KaydiSil`, `Ozet` |
| Hesaplanabilen bilgi | boş yer sayısı | Hesaplanan özellik: `BosYer` |
| Kurallar | kontenjan dolunca kayıt yok | Metodun içindeki denetim |

Bu yöntem bir başlangıçtır, kesin bir kural değildir. "Öğrenci" de bir isimdir; daha büyük bir sistemde kendi sınıfı olurdu. Burada yalnızca adı gerektiği için `string` ile temsil edildi. Hangi ismin sınıf olacağına, o şeyin kendi verisi ve kendi kuralları olup olmadığına bakarak karar verirsiniz.

Gereksinimin koda dönüşmüş hali:

```csharp
var ders = new Ders("OOP 101", 2);

ders.Kaydet("Ayşe");
ders.Kaydet("Mert");
Console.WriteLine(ders.Ozet());

try
{
    ders.Kaydet("Can");
}
catch (InvalidOperationException hata)
{
    Console.WriteLine($"Reddedildi: {hata.Message}");
}

ders.KaydiSil("Mert");
ders.Kaydet("Can");
Console.WriteLine(ders.Ozet());

class Ders
{
    private readonly List<string> _ogrenciler = [];

    public string Kod { get; }
    public int Kontenjan { get; }
    public int BosYer => Kontenjan - _ogrenciler.Count;

    public Ders(string kod, int kontenjan)
    {
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(kontenjan);
        Kod = kod;
        Kontenjan = kontenjan;
    }

    public void Kaydet(string ogrenci)
    {
        if (BosYer == 0)
            throw new InvalidOperationException($"{Kod} dolu ({Kontenjan}/{Kontenjan}).");
        _ogrenciler.Add(ogrenci);
    }

    public void KaydiSil(string ogrenci) => _ogrenciler.Remove(ogrenci);

    public string Ozet() => $"{Kod}: {string.Join(", ", _ogrenciler)} (boş yer: {BosYer})";
}
```

```text
OOP 101: Ayşe, Mert (boş yer: 0)
Reddedildi: OOP 101 dolu (2/2).
OOP 101: Ayşe, Can (boş yer: 0)
```

Sınıfın parçalarını gereksinimle eşleştirelim:

- `_ogrenciler` kayıtlı öğrencileri tutan **alandır**. `private` olduğu için listeye dışarıdan kimse öğrenci ekleyemez. `readonly` sözcüğü, bu alanın başka bir listeyle değiştirilemeyeceğini söyler; listenin içeriği ise değişebilir. Bu ayrım [Alan](./field) konusunda ayrıntılı anlatılıyor.
- `Kod` ve `Kontenjan` yalnızca `get` içeren **özelliklerdir**. Değerlerini yalnızca yapıcı verebilir. Bir dersin kodu ve kontenjanı, ders oluşturulduktan sonra dışarıdan değiştirilemez.
- `BosYer` bir **hesaplanan özelliktir**. Kendi alanı yoktur; her okunduğunda `Kontenjan - _ogrenciler.Count` yeniden hesaplanır. Böylece boş yer sayısı ile öğrenci listesi hiçbir zaman birbirini tutmaz hale gelemez.
- Yapıcıdaki `ArgumentOutOfRangeException.ThrowIfNegativeOrZero(kontenjan)`, kontenjan sıfır ya da negatifse hata fırlatır. Kontenjanı sıfır olan bir ders hiç oluşturulamaz.
- `Kaydet` kuralı uygular: Boş yer yoksa `InvalidOperationException` fırlatır ve listeye dokunmaz. `KaydiSil` öğrenciyi listeden çıkarır; `Ozet` dersin durumunu metin olarak verir.

Programın akışında Ayşe ve Mert kaydolur, kontenjan dolar ve Can reddedilir. Mert kaydını sildirince bir yer açılır ve Can'ın ikinci denemesi kabul edilir.

## Sınıf değişmezi: sınıfın her zaman koruduğu kural

`Ders` sınıfında hiçbir koşulda bozulmaması gereken bir kural var: **Kayıtlı öğrenci sayısı kontenjanı aşamaz.** Bir sınıfın nesnelerinde her zaman doğru olması gereken böyle bir koşula sınıf değişmezi (**class invariant**) denir.

Değişmezin "her zaman" kısmı şunu ifade eder: Nesne oluşturulduğu andan ortadan kalktığı ana kadar, dışarıdan bakan biri bu kuralın çiğnendiğini hiçbir zaman görmemelidir. Bunu sağlamak için sınıfın üç kapısını tutmanız yeterlidir:

1. **Doğum.** Yapıcı, geçersiz bir başlangıç durumunu reddeder. Kontenjanı sıfır olan bir ders oluşamaz.
2. **Değişim.** Durumu değiştiren her metot, değişiklikten önce kuralı denetler. `Kaydet`, dolu bir derse öğrenci eklemez.
3. **Gizlilik.** Durumu tutan alanlar `private`'tır. `_ogrenciler` dışarıya açık olsaydı biri `ders._ogrenciler.Add("Ali")` yazıp ilk iki kapıyı atlayabilirdi.

<OopClassInvariantDoorsDiagram />

Değişmezi bir kez sınıfın içinde korursanız, programın geri kalanı ona güvenebilir. Kayıt ekranını yazan kişi, raporu hazırlayan kişi, sınav salonu planlayan kişi "acaba bu derste kontenjandan fazla öğrenci var mı?" diye ayrıca denetim yazmak zorunda kalmaz. [OOP'nin avantajları](../01-introduction/advantages) sayfasındaki "kurallar nesnenin içinde korunur" ilkesinin teknik adı budur.

::: tip Akılda tutun
Her sınıf için kendinize "bu sınıfın nesnelerinde her zaman doğru olması gereken şey ne?" diye sorun. Cevabı yapıcıda, durumu değiştiren her metotta ve `private` alanlarla koruyun.
:::

## UML'de sınıf

Bir sınıfı kod yazmadan, bir ekiple tartışmak ya da belgelemek için çoğu zaman **UML** (**Unified Modeling Language**) adı verilen standart bir çizim dili kullanılır. UML'in sınıf şemasında (**class diagram**) her sınıf üç bölmeli bir kutudur: En üstte sınıfın adı, ortada nitelikleri, yani verileri, en altta işlemleri, yani metotları yazar.

<OopClassUmlDiagram />

Şemadaki işaretler, üyenin erişim düzeyini gösterir: `+` herkese açık (`public`), `-` özel (`private`), `#` korumalı (`protected`), `~` paket düzeyi. C#'ta "paket" diye bir kavram yoktur; en yakın karşılığı aynı derlemedeki kodun erişebildiği `internal` düzeyidir. Adın önündeki eğik çizgi (`/BosYer`), değerin başka verilerden türetildiğini, yani hesaplandığını söyler.

UML'de sınıfın verilerine "attribute" denir. Bu sözcük C#'ta bambaşka bir şeyin, koda eklenen üst verinin de adıdır. İki anlamın farkı [Nitelik](./attribute) konusunda anlatılıyor.

## Varsayılan erişim düzeyleri

Bir üyenin önüne erişim belirleyici (`public`, `private` gibi) yazmazsanız C# bir varsayılan seçer. Microsoft'un belgesine göre:

- Bir sınıfın **üyeleri** varsayılan olarak `private`'tır.
- Bir ad alanının (**namespace**) içinde doğrudan tanımlanan, yani başka bir sınıfın içinde olmayan bir **sınıf**, varsayılan olarak `internal`'dır: Aynı derlemedeki (aynı `.dll` ya da `.exe` dosyasına derlenen) bütün kod onu kullanabilir.

Üye için varsayılanın sonucunu görelim:

```csharp
var ders = new Ders();
Console.WriteLine(ders.kod);

class Ders
{
    string kod = "OOP 101";
}
```

```text
error CS0122: 'Ders.kod' is inaccessible due to its protection level
warning CS0414: The field 'Ders.kod' is assigned but its value is never used
```

`kod` alanının önünde hiçbir şey yazmıyor, bu yüzden `private` sayıldı ve sınıfın dışından okunamadı. Uyarı da ilginçtir: Derleyici, bu alana bir değer verildiğini ama sınıfın içinde hiç kullanılmadığını fark etti. Dışarıdan da erişilemediğine göre alan aslında işe yaramıyor.

::: warning Erişim düzeyini her zaman açıkça yazın
Varsayılanlar güvenli tarafta durur (üyeler `private`), ama kodu okuyan kişi bu kuralı hatırlamak zorunda kalır. .NET çalışma zamanı ekibinin kodlama kuralları da erişim düzeyini, varsayılan olsa bile her zaman yazmayı ister: `string _kod` değil, `private string _kod`. Böylece bir üyenin gizli olmasının bilinçli bir karar olduğu, unutkanlık olmadığı anlaşılır.
:::

## Sınıfın davranışını değiştiren sözcükler

`class` sözcüğünün önüne yazılan bazı sözcükler, sınıfın nasıl kullanılabileceğini değiştirir:

| Sözcük | Anlamı | Ne zaman? |
| --- | --- | --- |
| `abstract` | Sınıftan doğrudan nesne üretilemez; yalnızca ondan türeyen sınıflar üretilebilir | Ortak bir kavramın eksik bir tarifi olduğunda (her şekil bir `Sekil`'dir ama "yalnızca şekil" diye bir nesne yoktur) |
| `sealed` | Sınıftan başka bir sınıf türetilemez | Sınıfın kalıtımla genişletilmesini istemediğinizde |
| `static` | Sınıftan nesne üretilemez; bütün üyeleri statiktir | Durumsuz yardımcı fonksiyonları toplarken (`Math` gibi) |
| `partial` | Sınıfın tanımı birden çok parçaya, hatta dosyaya bölünebilir | Çoğunlukla kod üreten araçlarla birlikte |

Derleyici bu sözcüklerin kurallarını sıkı uygular. Aşağıdaki programda iki kural çiğneniyor:

```csharp
var a = new Sekil();
var b = new MatematikAraclari();

abstract class Sekil { }
static class MatematikAraclari { }
```

```text
error CS0144: Cannot create an instance of the abstract type or interface 'Sekil'
error CS0712: Cannot create an instance of the static class 'MatematikAraclari'
error CS0723: Cannot declare a variable of static type 'MatematikAraclari'
```

`sealed` bir sınıftan türetmeye çalışmak da aynı şekilde reddedilir:

```csharp
sealed class Para { }
class YabanciPara : Para { }
```

```text
error CS0509: 'YabanciPara': cannot derive from sealed type 'Para'
```

`abstract` ve `sealed`'ın asıl anlamı, sınıflar arasındaki kalıtım ilişkisiyle ilgilidir. Dört sözcüğün sınıf tanımındaki yeri Sınıf Yapısı bölümünde, [Soyut sınıf](../03-class-structure/abstract-class), [Mühürlü sınıf ve final sınıf](../03-class-structure/sealed-class) ve [Kısmi sınıf](../03-class-structure/partial-class) sayfalarında anlatılıyor; kalıtımla ilişkileri kalıtım ve soyutlama bölümlerinde ayrıntılı ele alınacak. Statik üyelerin ne olduğu [Sınıf tabanlı programlama](../01-introduction/class-based-programming) sayfasında anlatıldı.

## İyi bir sınıfın ölçüsü: tek bir kavram

Bir sınıfın derleyiciyi memnun etmesi, iyi tasarlandığı anlamına gelmez. İyi bir sınıfın en önemli ölçüsü, **tek bir kavramı** temsil etmesidir. Bir sınıfın üyelerinin aynı amaca hizmet etme derecesine uyum (**cohesion**) denir.

`Ders` sınıfı uyumludur: Bütün üyeleri "bir dersin kaydı" kavramına aittir. Şimdi aynı sistemde şöyle bir sınıf düşünün: `OkulYardimcisi` adında, içinde ders kaydı, öğrenci not ortalaması hesabı, e-posta gönderme ve PDF raporu üretme metotları bulunan bir sınıf. Her metot çalışabilir; ama sınıfın tek bir sorumluluğu yoktur. E-posta sunucusu değiştiğinde de, not hesaplama kuralı değiştiğinde de aynı sınıfa dokunmanız gerekir. Bir değişikliğin başka bir özelliği bozma riski artar.

Bir sınıfın uyumlu olup olmadığını anlamak için iki basit test kullanabilirsiniz:

- **Bir cümle testi.** Sınıfın ne yaptığını "ve" bağlacı kullanmadan bir cümleyle anlatabiliyor musunuz? "`Ders`, bir dersin kayıtlarını ve kontenjanını yönetir" iyi bir cümledir. "`OkulYardimcisi`, kayıt yapar ve not hesaplar ve e-posta gönderir ve rapor üretir" değildir.
- **Alan kullanım testi.** Sınıfın metotları aynı alanları mı kullanıyor? Metotların bir grubu yalnızca bazı alanları, öteki grup yalnızca öteki alanları kullanıyorsa, içinizde iki ayrı sınıf saklanıyor olabilir.

::: warning Her şeyi bilen sınıf
Büyüyen projelerde en sık görülen tasarım hatalarından biri, her yeni özelliğin aynı büyük sınıfa eklenmesidir. Bu sınıf zamanla binlerce satıra ulaşır, herkes ona dokunur, kimse tamamını anlamaz. Bir sınıfa yeni bir metot eklerken "bu metot gerçekten bu kavrama mı ait?" diye sorun. Cevap hayırsa yeni bir sınıf açın ve iki sınıfı birlikte çalıştırın. Nesnelerin birbirini parça olarak kullanması [Nesne bileşimi](./object-composition) konusunda anlatılıyor.
:::

::: warning Sınıf adı tekil bir isim olsun
Sınıf, tek bir nesnenin tarifidir; bu yüzden adı tekil bir isimdir: `Ders`, `Ogrenci`, `Termostat`. `Dersler` adlı bir sınıf, okuyana "bu tek bir ders mi, ders listesi mi?" sorusunu sordurur. Adı fiil olan sınıflardan (`KayitYap`) da kaçının; fiiller metotların adıdır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| sınıf | class | Bir türden nesnelerin verilerini ve davranışlarını tanımlayan kalıp. |
| tür | type | Derleyicinin bildiği, değişken ve parametrelerin taşıyabileceği değer çeşidi. |
| üye | member | Bir sınıfın gövdesindeki her bildirim: alan, özellik, metot, yapıcı ve diğerleri. |
| sabit | constant | `const` ile tanımlanan, derleme anında bilinen değişmez değer. |
| hesaplanan özellik | computed property | Kendi alanı olmayan, her okunduğunda değeri yeniden hesaplanan özellik. |
| sınıf değişmezi | class invariant | Bir sınıfın nesnelerinde her zaman doğru olması gereken koşul. |
| UML | Unified Modeling Language | Yazılım tasarımını çizmek için kullanılan standart dil. |
| sınıf şeması | class diagram | Sınıfları ad, nitelik ve işlem bölmeli kutularla gösteren UML şeması. |
| erişim belirleyici | access modifier | Bir üyeye hangi kodun erişebileceğini belirleyen sözcük (`public`, `private`...). |
| derleme | assembly | Derlenen kodun oluşturduğu `.dll` ya da `.exe` dosyası. |
| soyut sınıf | abstract class | Doğrudan nesnesi üretilemeyen, yalnızca türetilmek için var olan sınıf. |
| mühürlü sınıf | sealed class | Kendisinden başka sınıf türetilemeyen sınıf. |
| statik sınıf | static class | Nesnesi üretilemeyen, yalnızca statik üyelerden oluşan sınıf. |
| uyum | cohesion | Bir sınıfın üyelerinin tek bir amaca hizmet etme derecesi. |

## Özet

::: tip Özet
- Sınıf hem nesnelerin kalıbı hem de derleyicinin denetlediği bir türdür. Tanımı tek başına nesne üretmez; nesneyi `new` üretir.
- Bir sınıfın üyeleri alanlar, sabitler, özellikler, metotlar, yapıcılar ve birkaç başka üye türüdür.
- Bir gereksinim metnindeki ana isimler sınıflara, sahip olunan şeyler alan ve özelliklere, fiiller metotlara, kurallar metotlardaki denetimlere dönüşür.
- Sınıf değişmezi, nesnede her zaman doğru kalması gereken koşuldur. Yapıcı, durumu değiştiren metotlar ve `private` alanlar birlikte onu korur.
- UML sınıf şeması bir sınıfı ad, nitelikler ve işlemler olarak üç bölmede gösterir; `+`, `-`, `#`, `~` erişim düzeyini belirtir.
- C#'ta sınıf üyeleri varsayılan olarak `private`, en dıştaki sınıflar `internal`'dır. Erişim düzeyini yine de açıkça yazın.
- `abstract`, `sealed`, `static` ve `partial` sınıfın nasıl kullanılabileceğini değiştirir ve derleyici bu kuralları uygular.
- İyi bir sınıf tek bir kavramı temsil eder; üyeleri aynı amaca hizmet eder.
:::

## Kaynaklar

- [Microsoft Learn: C# classes](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/classes)
- [Microsoft Learn: Access Modifiers (C# Programming Guide)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/access-modifiers)
- [Microsoft Learn: The C# type system](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [dotnet/runtime: C# Coding Style](https://github.com/dotnet/runtime/blob/main/docs/coding-guidelines/coding-style.md)
- [Wikipedia: Class diagram](https://en.wikipedia.org/wiki/Class_diagram)
