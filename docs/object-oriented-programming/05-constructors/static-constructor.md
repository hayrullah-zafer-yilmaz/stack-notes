---
title: Statik yapıcı (Static Constructor)
description: Statik yapıcıyı tetikleyen ve tetiklemeyen erişimler, statik alan başlatıcılarıyla sırası, beforefieldinit bayrağı ve CA1810, her kapalı genel tür için ayrı çalışması, iş parçacığı güvenliği ve kilitlenme, döngüsel başlatma, derleyici kuralları, modül başlatıcıları ve Java, C++ ve Python'daki karşılıkları.
---

# Statik yapıcı (Static Constructor)

Statik yapıcı (**static constructor**) bir nesneyi değil, sınıfın kendisini hazırlar ve bir türün ömrü boyunca en fazla bir kez çalışır. Temel kullanımı, içindeki bir hatanın `TypeInitializationException` olarak dönmesi ve türün uygulama boyunca kullanılmaz kalması [Yapıcı metot](../02-core-concepts/constructor#statik-yapıcılar) sayfasında anlatıldı. Bu sayfa ayrıntıya iner: Statik yapıcı tam olarak hangi satırda tetiklenir, yazılmadığında ne değişir, birden çok iş parçacığı aynı anda geldiğinde ne olur ve başka diller aynı işi nasıl yapar?

::: info Bu konuda
- Statik yapıcıyı tetikleyen ve tetiklemeyen erişimler
- Statik alan başlatıcılarıyla çalışma sırası
- `beforefieldinit` bayrağı ve statik yapıcının bedeli (CA1810)
- Her kapalı genel tür için ayrı çalışma
- İş parçacığı güvenliği ve kilitlenme riski
- Döngüsel statik başlatma
- Derleyici kuralları ve modül başlatıcıları (`[ModuleInitializer]`)
- Java'nın statik blokları, C++'ta statik başlatma sırası ve Python
:::

## Statik yapıcıyı ne tetikler?

C# belirtimi (§15.12) kuralı iki olayla tanımlar: Statik yapıcı, sınıfın bir örneği oluşturulduğunda ya da sınıfın statik üyelerinden birine başvurulduğunda, hangisi önce olursa, çalışır. .NET'in iç adıyla bu metot bir tür başlatıcısıdır (**type initializer**). Peki "başvurmak" tam olarak ne demek? Aşağıdaki program `Kur` sınıfına altı farklı biçimde dokunuyor. `Gunluk.Yaz`, [Türetilmiş sınıf](../03-class-structure/derived-class#base-ve-kurulum-sırası) sayfasındaki gibi, bir mesaj yazıp verilen değeri geri döndüren yardımcıdır; alan başlatıcılarının ne zaman çalıştığını görünür kılar:

```csharp
Console.WriteLine("1) Program başladı");

Kur? kur = null;
Console.WriteLine($"2) Kur türünde bir değişken tanımlandı: {kur is null}");
Console.WriteLine($"3) const okundu: {Kur.Ondalik}");
Console.WriteLine($"4) typeof ve nameof: {typeof(Kur).Name}, {nameof(Kur.Varsayilan)}");

Console.WriteLine($"5) Statik metot: {Kur.KodGecerliMi("USD")}");
Console.WriteLine($"6) Statik alan: {Kur.Varsayilan}");

class Kur
{
    public const int Ondalik = 2;
    public static readonly string Varsayilan = Gunluk.Yaz("   a) alan başlatıcısı: Varsayilan", "USD");
    public static readonly string[] Kodlar = Gunluk.Yaz("   b) alan başlatıcısı: Kodlar", new[] { "USD", "EUR" });

    static Kur()
    {
        Console.WriteLine("   c) statik yapıcının gövdesi");
    }

    public static bool KodGecerliMi(string kod) => Kodlar.Contains(kod);
}

static class Gunluk
{
    public static T Yaz<T>(string mesaj, T deger) { Console.WriteLine(mesaj); return deger; }
}
```

```text
1) Program başladı
2) Kur türünde bir değişken tanımlandı: True
3) const okundu: 2
4) typeof ve nameof: Kur, Varsayilan
   a) alan başlatıcısı: Varsayilan
   b) alan başlatıcısı: Kodlar
   c) statik yapıcının gövdesi
5) Statik metot: True
6) Statik alan: USD
```

- **2, 3 ve 4 numaralı satırlar başlatmayı tetiklemedi.** Bir değişken tanımlamak sınıfa dokunmaz. `const` bir değer derleme anında kullanıldığı yere yazılır; çalışma anında `Kur`'a hiç gidilmez. `typeof` ve `nameof` türün üst verisine (**metadata**) bakar, statik verisine değil.
- **5 numaralı satır tetikledi.** `KodGecerliMi` bir statik metottur ve sınıfın açık bir statik yapıcısı vardır. Statik yapıcı olmasaydı sonuç farklı olabilirdi; bir sonraki bölümün konusu bu.
- **Sıra sabittir.** Önce statik alan başlatıcıları sınıftaki yazılış sırasıyla çalıştı (a, b), sonra statik yapıcının gövdesi (c), en son tetikleyen satır. Belirtime (§15.5.6.2) göre statik yapıcı varsa alan başlatıcıları onun hemen öncesinde çalışır. 6 numaralı satırda hiçbiri tekrar çalışmadı. Taban ve türetilmiş sınıflar arasındaki sıra [Yapıcının çalışma sırası](./constructor-execution-order) sayfasında.

Değer türlerinde (`struct`) bir istisna daha vardır. CA2207 kuralının belgesine göre bir yapının açık statik yapıcısının çalışması yalnızca bir örnek yapıcısı ya da bir statik üye çağrılmadan önce garanti edilir. Statik yapıcısı olan bir `Olcu` yapısıyla denediğimizde `new Olcu[3]` ve `default(Olcu)` statik yapıcıyı çalıştırmadı; ikisi de yapıcı çağırmadan, sıfırlanmış bellekle oluşur. Statik yapıcı ancak `new Olcu(5)` satırında çalıştı.

::: tip Akılda tutun
Statik yapıcıyı iki şey tetikler: bir nesne oluşturmak ve bir statik üyeye (alan, özellik, metot) gerçekten erişmek. Değişken tanımlamak, `const` okumak, `typeof` ve `nameof` tetiklemez; yapılarda `default` ve dizi oluşturmak da tetiklemez.
:::

## `beforefieldinit`: statik yapıcı yoksa zaman esner

Belirtimin aynı maddesinin ikinci yarısı şöyledir: Sınıfın statik yapıcısı yoksa statik alan başlatıcıları, ilk statik alan kullanımından önce, uygulamaya bağlı bir zamanda çalışır. Derleyici bu esnekliği türün üst verisine bir bayrakla yazar: `beforefieldinit`. [Nitelik](../02-core-concepts/attribute#kutuphanenin-okudugu-nitelikler-flags-ve-serializable) sayfasında `typeof(Kayit).Attributes` çıktısında `BeforeFieldInit` görmüştünüz; nedeni, `Kayit`'ın statik yapıcısı olmamasıydı. `TypeAttributes.BeforeFieldInit` belgesindeki tanım kısadır: Türün statik metotlarını çağırmak, sistemi türü başlatmaya zorlamaz.

İki sınıf yazalım. İkisinin de bir statik alanı ve bir statik metodu var; yalnızca birinin boş bir statik yapıcısı var:

```csharp
using System.Reflection;

Console.WriteLine($"Yapicisiz beforefieldinit mi? {typeof(Yapicisiz).Attributes.HasFlag(TypeAttributes.BeforeFieldInit)}");
Console.WriteLine($"Yapicili  beforefieldinit mi? {typeof(Yapicili).Attributes.HasFlag(TypeAttributes.BeforeFieldInit)}");

Console.WriteLine($"Yapicisiz.Selam(): {Yapicisiz.Selam()}");
Console.WriteLine($"Yapicili.Selam() : {Yapicili.Selam()}");
Console.WriteLine("Alanlar okunacak");
Console.WriteLine($"Yapicisiz.Deger: {Yapicisiz.Deger}");
Console.WriteLine($"Yapicili.Deger : {Yapicili.Deger}");

class Yapicisiz
{
    public static readonly int Deger = Gunluk.Yaz("  Yapicisiz: alan başlatıcısı", 1);
    public static string Selam() => "merhaba";
}

class Yapicili
{
    public static readonly int Deger = Gunluk.Yaz("  Yapicili: alan başlatıcısı", 2);
    static Yapicili() { }
    public static string Selam() => "merhaba";
}

static class Gunluk
{
    public static T Yaz<T>(string mesaj, T deger) { Console.WriteLine(mesaj); return deger; }
}
```

```text
Yapicisiz beforefieldinit mi? True
Yapicili  beforefieldinit mi? False
Yapicisiz.Selam(): merhaba
  Yapicili: alan başlatıcısı
Yapicili.Selam() : merhaba
Alanlar okunacak
  Yapicisiz: alan başlatıcısı
Yapicisiz.Deger: 1
Yapicili.Deger : 2
```

Boş bir statik yapıcı bile bayrağı kaldırdı. Bayrağın etkisi de çıktıda görünüyor: `Yapicili.Selam()` başlatmayı tetikledi, `Yapicisiz.Selam()` tetiklemedi. `Yapicisiz`'in başlatıcısı ancak `Deger` alanı okunmadan hemen önce çalıştı.

Bu sıra, .NET 11'in bu programda yaptığı şeydir; dilin verdiği bir söz değildir. Belirtim yalnızca "ilk alan kullanımından önce" der, daha erken bir an da kurala uygundur. CA1810 kuralının belgesi de `beforefieldinit` türlerde statik başlatmanın, türden bir değişken tanımlandıktan sonra herhangi bir anda olabileceğini hatırlatır. Programı katmanlı derleme kapalıyken (`DOTNET_TieredCompilation=0`) yeniden çalıştırdığımızda sıra değişmedi; ama başka bir çalışma zamanının ya da sonraki bir sürümün aynı anı seçeceğine güvenemezsiniz. [Tekil nesneler](../04-object-structure/singleton-objects#static-readonly-ornek-ve-tur-baslatma) sayfasındaki `Ayarlar` örneği bunun pratik sonucunu gösterdi: Boş bir statik yapıcı eklemek, tekil nesnenin kurulduğu anı değiştirmişti.

<OopStaticConstructorTriggerDiagram />

### Statik yapıcının bedeli: CA1810

Esnek zamanın bir karşılığı vardır. CA1810 ("Initialize reference type static fields inline") kuralının belgesine göre bir türün açık statik yapıcısı varsa, JIT derleyicisi türün her statik metoduna ve her örnek yapıcısına, statik yapıcının çalışıp çalışmadığını soran bir denetim ekler. Tür `beforefieldinit` ise bu denetimler çoğu zaman eklenmez. Kural bu yüzden statik alanları tanımlandıkları yerde başlatmayı ve statik yapıcıyı kaldırmayı önerir. Birkaç satırlık bir hazırlık gerekiyorsa, onu bir statik metoda taşıyıp alanı `= TabloyuKur();` gibi bir başlatıcıyla doldurabilirsiniz. Değer türleri için aynı öneriyi CA2207 yapar. İki kural da .NET 10 ve .NET 11'de varsayılan olarak kapalıdır.

Belge, açık statik yapıcının hangi durumda doğru seçim olduğunu da söyler: Statik başlatma küresel durumu etkiliyorsa ve bu etki pahalıysa ya da türün bir statik metodu çağrılmadan önce mutlaka gerçekleşmesi gerekiyorsa. Kısacası, başlatmanın **zamanı** önemliyse statik yapıcı yazarsınız; yalnızca **değeri** önemliyse satır içi başlatıcı yeter.

## Her kapalı genel tür için ayrı çalışır

[Statik özellikler](../03-class-structure/static-properties#genel-sınıflarda-her-kapalı-tur-icin-ayrı-deger) sayfasında genel bir sınıfın her kapalı türünün, yani `Depo<int>` ve `Depo<string>` gibi tür argümanı verilmiş her biçiminin, kendi statik alanlarına sahip olduğunu gördünüz. Statik yapıcı da bu alan takımıyla birlikte gelir: Belirtime göre statik yapıcı kapalı bir sınıfı başlatır ve her kapalı tür için en fazla bir kez çalışır. Belirtim bundan yararlı bir kullanım da çıkarır: Tür argümanıyla ilgili, kısıtlarla derleme anında ifade edilemeyen bir kuralı çalışma anında denetlemek. Aşağıdaki sınıf, tür argümanının bir `enum` olmasını istiyor ve adlarını her `enum` için bir kez hesaplıyor:

```csharp
Console.WriteLine(string.Join(", ", EnumAdlari<Renk>.Adlar));
Console.WriteLine(string.Join(", ", EnumAdlari<Gun>.Adlar));
Console.WriteLine(EnumAdlari<Renk>.Adlar.Length);

try
{
    Console.WriteLine(EnumAdlari<int>.Adlar.Length);
}
catch (TypeInitializationException hata)
{
    Console.WriteLine($"{hata.GetType().Name}: {hata.InnerException?.Message}");
}

class EnumAdlari<T> where T : struct
{
    public static readonly string[] Adlar;

    static EnumAdlari()
    {
        Console.WriteLine($"  statik yapıcı: EnumAdlari<{typeof(T).Name}>");
        if (!typeof(T).IsEnum)
            throw new ArgumentException($"{typeof(T).Name} bir enum değil.");
        Adlar = Enum.GetNames(typeof(T));
    }
}

enum Renk { Kirmizi, Yesil, Mavi }
enum Gun { Pazartesi, Sali }
```

```text
  statik yapıcı: EnumAdlari<Renk>
Kirmizi, Yesil, Mavi
  statik yapıcı: EnumAdlari<Gun>
Pazartesi, Sali
3
  statik yapıcı: EnumAdlari<Int32>
TypeInitializationException: Int32 bir enum değil.
```

Statik yapıcı üç kez çalıştı: `Renk`, `Gun` ve `int` için birer kez. `EnumAdlari<Renk>`'e ikinci erişim onu yeniden çalıştırmadı. `EnumAdlari<int>` başlatılamadı ve uygulama boyunca öyle kalacak, ama bu yalnızca o kapalı türü etkiler: `EnumAdlari<Renk>` çalışmaya devam eder. Bu örnekteki denetimi bugün `where T : struct, Enum` kısıtıyla derleme anında da yapabilirsiniz; statik yapıcıdaki denetim, kısıtla söylenemeyen kurallar için kalır.

## İş parçacığı güvenliği

Microsoft'un statik yapıcılar belgesi şunu söyler: Çalışma zamanı bir statik yapıcıyı bir uygulama etki alanında en fazla bir kez çağırır ve bu çağrı, sınıfın kendi türüne bağlı kilitli bir bölgede yapılır; statik yapıcının gövdesinde ek bir kilide gerek yoktur. Bunu sekiz iş parçacığının aynı anda eriştiği bir tabloyla deneyelim. Statik yapıcı, işi uzun sürüyormuş gibi 200 milisaniye bekliyor:

```csharp
var gorulen = new int[8];
Parallel.For(0, 8, i => gorulen[i] = Tablo.Satirlar.Count);

Console.WriteLine($"Statik yapıcı {Tablo.CalismaSayisi} kez çalıştı");
Console.WriteLine($"Görülen satır sayıları: {string.Join(", ", gorulen)}");

static class Tablo
{
    public static int CalismaSayisi;
    public static readonly List<string> Satirlar = [];

    static Tablo()
    {
        CalismaSayisi++;
        Console.WriteLine("Statik yapıcı başladı, tablo dolduruluyor");
        Thread.Sleep(200);
        Satirlar.AddRange(["USD", "EUR", "GBP"]);
        Console.WriteLine("Statik yapıcı bitti");
    }
}
```

```text
Statik yapıcı başladı, tablo dolduruluyor
Statik yapıcı bitti
Statik yapıcı 1 kez çalıştı
Görülen satır sayıları: 3, 3, 3, 3, 3, 3, 3, 3
```

`Tablo`'ya ilk ulaşan iş parçacığı kilidi aldı ve statik yapıcıyı çalıştırdı. Aynı anda gelen diğer iş parçacıkları kilidin açılmasını bekledi. Hiçbiri yarım dolu bir tablo görmedi: Sekiz iş parçacığı da 3 satır okudu. Bu güvence yalnızca başlatma içindir. `Satirlar` hala değiştirilebilir, paylaşılan bir listedir ve sonradan ona aynı anda yazan iş parçacıkları için [Statik özellikler](../03-class-structure/static-properties#is-parcacıgı-guvenligi) sayfasındaki kurallar geçerlidir.

<OopStaticConstructorThreadsDiagram />

### Statik yapıcıda beklemek: kilitlenme

Aynı kilit yanlış kullanılırsa programı durdurur. Microsoft'un belgesi kilitlenme (**deadlock**) riskine karşı statik yapıcılarda ve başlatıcılarda geçerli iş parçacığını bloklamamayı söyler: görevleri, iş parçacıklarını ya da olayları beklememek, kilit almamak, `Parallel.Invoke` ya da paralel döngüler gibi bloklayan paralel işlemler çalıştırmamak. Aşağıdaki statik yapıcı, bir görevin aynı sınıfın alanını okumasını bekliyor. Programın sonsuza kadar asılı kalmaması için beklemeye 2 saniyelik bir sınır koyduk:

```csharp
Console.WriteLine($"Sonuç: {Ayarlar.Dil}");

static class Ayarlar
{
    public static string Dil = "tr-TR";

    static Ayarlar()
    {
        Console.WriteLine("Statik yapıcı: başka bir iş parçacığı Dil'i okuyacak");
        Task<string> gorev = Task.Run(() => Dil);
        bool bitti = gorev.Wait(TimeSpan.FromSeconds(2));
        Console.WriteLine($"Statik yapıcı: 2 saniyede bitti mi? {bitti}");
    }
}
```

```text
Statik yapıcı: başka bir iş parçacığı Dil'i okuyacak
Statik yapıcı: 2 saniyede bitti mi? False
Sonuç: tr-TR
```

Görevin tek işi bir alanı okumaktı, ama 2 saniyede bitemedi. Görev başka bir iş parçacığında çalışıyordu ve `Dil`'e erişebilmek için `Ayarlar`'ın başlatılmasının bitmesini, yani kilidin açılmasını bekledi. Kilidi tutan statik yapıcı ise görevin bitmesini bekliyordu. İki taraf birbirini bekledi. Süre sınırı olmasaydı (`gorev.Wait()`), program hiç bitmeyecekti.

## Döngüsel statik başlatma

Bir sınıfın statik başlatıcısı başka bir sınıfı, o sınıfınki de ilkini okuyorsa ne olur? C# belirtimi (§15.12) bu durumu açıkça anar: Döngüsel bağımlılıklar, başlatıcısı olan statik alanların varsayılan değerleriyle görülmesine izin verebilir. Bir fiyat ve bir vergi tablosu düşünelim:

```csharp
Console.WriteLine($"Fiyat.Taban = {Fiyat.Taban}");
Console.WriteLine($"Vergi.Taban = {Vergi.Taban}");

class Fiyat
{
    public static readonly int Taban = Vergi.Taban + 100;
    static Fiyat() => Console.WriteLine($"  Fiyat hazır: Taban = {Taban}");
}

class Vergi
{
    public static readonly int Taban = Fiyat.Taban / 10;
    static Vergi() => Console.WriteLine($"  Vergi hazır: Taban = {Taban}");
}
```

```text
  Vergi hazır: Taban = 0
  Fiyat hazır: Taban = 100
Fiyat.Taban = 100
Vergi.Taban = 0
```

Program önce `Fiyat`'a dokundu ve `Fiyat`'ın başlatılması başladı. Başlatıcı `Vergi.Taban`'ı istedi, bu da `Vergi`'nin başlatılmasını başlattı. `Vergi`'nin başlatıcısı `Fiyat.Taban`'ı okudu. Bu noktada `Fiyat` aynı iş parçacığında zaten başlatılmaktaydı; çalışma zamanı kendi kendini beklemez, alanı olduğu gibi verdi: henüz 0. Böylece `Vergi.Taban` 0 / 10 = 0, `Fiyat.Taban` 0 + 100 = 100 oldu. İlk iki `Console.WriteLine` satırının yerini değiştirdiğimizde sonuç da değişti: `Vergi.Taban = 10`, `Fiyat.Taban = 100`. Değerler, hangi sınıfa önce dokunulduğuna bağlı.

<OopStaticConstructorCycleDiagram />

Döngü iki iş parçacığına yayıldığında da çalışma zamanı kilitlenmez. .NET'in dayandığı ECMA-335 standardı (6. baskı, 2012, Bölüm II §10.5.3.3) tür başlatmanın, başlatıcıdan çağrılan kod açıkça bloklayan bir işlem yapmadıkça, tek başına kilitlenme yaratmamasını şart koşar. Bunun bedeli, iş parçacıklarından birinin ötekinin türünü başlatılması bitmeden görmesidir. Birbirini okuyan iki sınıfı iki ayrı görevden aynı anda başlattığım bir denemede program kilitlenmedi, ama görevlerden biri ötekinin alanını varsayılan değeriyle, 0 olarak okudu.

::: warning Statik başlatıcılar arasında döngü kurmayın
Döngüsel statik başlatma derleme hatası vermez, istisna da fırlatmaz. Sonuç sessizce yanlıştır ve programın hangi sınıfa önce dokunduğuna bağlıdır; bir satırın yerini değiştirmek değeri değiştirir. İki sınıf birbirinin statik verisine ihtiyaç duyuyorsa ortak veriyi üçüncü bir sınıfa taşıyın ya da hesabı başlatıcıdan çıkarıp açıkça çağrılan bir metoda koyun.
:::

## Derleyicinin kuralları

Microsoft'un belgesi statik yapıcının kurallarını sayar: Erişim belirleyici ve parametre almaz, bir sınıfın ya da yapının yalnızca bir statik yapıcısı olur ve doğrudan çağrılamaz. Üç kuralı birden çiğneyen bir sınıf:

```csharp
class Kur
{
    static Kur() { }
    static Kur(string kaynak) { }  // ✗ parametre
    public static Kur() { }        // ✗ erişim belirleyici, ikinci statik yapıcı
}
```

```text
error CS0515: 'Kur.Kur()': access modifiers are not allowed on static constructors
error CS0132: 'Kur.Kur(string)': a static constructor must be parameterless
error CS0111: Type 'Kur' already defines a member called 'Kur' with the same parameter types
```

Statik yapıcıyı `Kur.Kur();` yazarak çağırmayı denediğimizde derleyici onu bir üye olarak bile görmedi: `error CS0117: 'Kur' does not contain a definition for 'Kur'`. Parametre almamasının nedeni de buradadır: Statik yapıcıyı siz çağırmazsınız, çalışma zamanı çağırır ve ona verecek bir argümanı yoktur.

## Modül başlatıcısı: `[ModuleInitializer]`

C# 9 (.NET 5, Kasım 2020) statik yapıcıya bir alternatif getirdi: modül başlatıcısı (**module initializer**). Microsoft'un belgesine göre `[ModuleInitializer]` ile işaretlenen bir metodu çalışma zamanı, derleme (**assembly**) yüklenirken çağırır. Statik yapıcı tembeldir ve türe ilk dokunulduğunda çalışır; modül başlatıcısı ise programın ilk satırından önce çalışır:

```csharp
using System.Runtime.CompilerServices;

Console.WriteLine("Program başladı");
Console.WriteLine($"Kayıtlı biçimler: {string.Join(", ", Bicimler.Kayitli)}");

static class Bicimler
{
    public static List<string> Kayitli { get; } = [];
}

static class JsonEklentisi
{
    [ModuleInitializer]
    internal static void Kaydet()
    {
        Console.WriteLine("Modül başlatıcısı: json kaydediliyor");
        Bicimler.Kayitli.Add("json");
    }
}
```

```text
Modül başlatıcısı: json kaydediliyor
Program başladı
Kayıtlı biçimler: json
```

Hiçbir yerden çağrılmayan `Kaydet` metodu, "Program başladı" satırından önce çalıştı. Bir eklentinin kendini merkezi bir listeye kaydetmesi bu yüzden modül başlatıcısıyla yapılabilir: Listeyi okuyan kodun eklentiyi tanıması gerekmez. Belgeye göre metot statik, parametresiz ve `void` dönüşlü olmalı, modülün içinden erişilebilmeli (`internal` ya da `public`), genel bir metot ya da genel bir sınıfın üyesi ya da yerel fonksiyon olmamalıdır. `internal` yerine `private` yazınca derleyici durdu: `error CS8814: Module initializer method 'Kaydet' must be accessible at the module level`. Bir projede birden çok modül başlatıcısı olabilir; belgeye göre sıraları belirlenimcidir ama belirtilmemiştir, bu yüzden birbirine bağımlı olmamalıdırlar. Belge, modül başlatıcılarının kaynak üreticilerinin ürettiği başlatma kodu için standart bir yer olduğunu ve diğer durumların çoğunda statik yapıcı yazılması gerektiğini de söyler.

## Java: statik başlatıcı blokları

Java'da statik yapıcının karşılığı, sınıfın gövdesindeki `static { ... }` bloklarıdır. Java dil belirtimi (Java SE 21, §12.4.1) bir sınıfın ne zaman başlatılacağını C#'tan daha ayrıntılı sayar: Sınıfın bir örneği oluşturulduğunda, sınıfta tanımlı bir statik metot çağrıldığında, bir statik alanına değer atandığında ya da sabit değişken (**constant variable**) olmayan bir statik alanı kullanıldığında. `static final int ONDALIK = 2` gibi bir sabiti okumak, C#'taki `const` gibi, sınıfı başlatmaz; bunu ayrı bir sınıfla denedik ve statik blok çalışmadı. Bloktaki bir hata ise C#'tan farklı görünür:

```java
public class Statik {
    public static void main(String[] args) {
        System.out.println("main başladı");
        for (int i = 1; i <= 2; i++) {
            try {
                System.out.println(Bozuk.DEGER);
            } catch (Throwable hata) {
                System.out.println(i + ". deneme: " + hata);
            }
        }
    }
}

class Bozuk {
    static final int DEGER;

    static {
        System.out.println("  Bozuk: statik blok çalışıyor");
        DEGER = Integer.parseInt("on iki");
    }
}
```

```text
main başladı
  Bozuk: statik blok çalışıyor
1. deneme: java.lang.ExceptionInInitializerError
2. deneme: java.lang.NoClassDefFoundError: Could not initialize class Bozuk
```

Program Java 21 ile `java Statik.java` komutuyla çalıştırıldı. `Bozuk`'un bloğundaki `NumberFormatException`, ilk denemede `ExceptionInInitializerError` içine sarıldı. İkinci denemede blok yeniden çalışmadı ve farklı bir hata geldi: Belirtimin başlatma adımlarına (§12.4.2) göre sınıf hatalı durumdaysa başlatma mümkün değildir ve `NoClassDefFoundError` fırlatılır. C#'ta ise her deneme aynı `TypeInitializationException`'ı alır. İki dil de bozuk sınıfı bir daha başlatmaya çalışmaz.

## C++: statik başlatma sırası ve fonksiyon içi statikler

C++'ta statik yapıcı yoktur. Ad alanı düzeyindeki (**namespace scope**) statik nesneler kendi yapıcılarıyla kurulur ve asıl sorun bu kurulumun sırasıdır. cppreference'ın anlattığı statik başlatma sırası fiyaskosu (**static initialization order fiasco**) şudur: Farklı çeviri birimlerindeki (**translation unit**), yani ayrı derlenen `.cpp` dosyalarındaki statik nesnelerin hangi sırayla başlatılacağı belirsizdir. Bir dosyadaki nesne başka bir dosyadakinin hazır olduğuna güvenirse, derleyicinin seçtiği sıraya göre program çökebilir; dosyaların komut satırındaki sırası bile sonucu değiştirebilir. Tek bir çeviri birimi içinde sorun yoktur, çünkü nesneler yukarıdan aşağıya başlatılır.

cppreference'ın önerdiği çözüm, nesneyi ilk kullanımda kurmaktır: nesneyi bir fonksiyonun içinde `static` olarak tanımlamak. Fonksiyon içindeki bir statik değişken, akış tanımına ilk kez ulaştığında başlatılır ve C++11'den beri bu başlatma iş parçacıkları arasında güvenlidir. C#'taki statik yapıcı kilidinin karşılığı budur:

```cpp
#include <chrono>
#include <iostream>
#include <string>
#include <thread>
#include <vector>

struct Tablo {
    std::vector<std::string> satirlar;

    Tablo() {
        std::cout << "Tablo kuruluyor\n";
        std::this_thread::sleep_for(std::chrono::milliseconds(200));
        satirlar = {"USD", "EUR", "GBP"};
    }
};

const Tablo& tablo() {
    static Tablo ornek;  // ilk çağrıda, bir kez kurulur
    return ornek;
}

int main() {
    std::vector<std::thread> isler;
    std::vector<std::size_t> gorulen(8);
    for (int i = 0; i < 8; ++i)
        isler.emplace_back([&gorulen, i] { gorulen[i] = tablo().satirlar.size(); });
    for (auto& is : isler) is.join();

    for (auto sayi : gorulen) std::cout << sayi << ' ';
    std::cout << '\n';
}
```

```text
Tablo kuruluyor
3 3 3 3 3 3 3 3
```

Program `clang++ -std=c++20` ile derlendi. Sekiz iş parçacığı aynı anda `tablo()`'yu çağırdı, ama `Tablo` bir kez kuruldu ve hepsi dolu tabloyu gördü. cppreference'a göre bu tür bir başlatma istisna fırlatırsa değişken başlatılmamış sayılır ve akış tanıma bir sonraki gelişinde yeniden denenir. Kurucusu ilk çağrıda istisna fırlatan bir yerel statikle denediğimizde, ikinci çağrı nesneyi yeniden kurmayı denedi ve başardı. C# ve Java'nın "bir kez bozulan sınıf hep bozuk kalır" kuralı C++'ın yerel statiklerinde yoktur.

## Python: sınıf gövdesi bir kez çalışır

Python'da da statik yapıcı yoktur, çünkü buna gerek kalmaz: Bir sınıfın gövdesi sıradan bir kod bloğudur. Python başvuru belgesine göre `class` deyimi çalıştığında sınıfın gövdesi yeni bir çalışma çerçevesinde yürütülür:

```python
print("program başladı")


class Kur:
    print("  Kur sınıfının gövdesi çalışıyor")
    TABLO = {"USD": 34.5, "EUR": 37.25}


print("sınıf tanımlandı, henüz nesne yok")
print(Kur.TABLO["EUR"])
```

```text
program başladı
  Kur sınıfının gövdesi çalışıyor
sınıf tanımlandı, henüz nesne yok
37.25
```

Sınıf gövdesi, hiçbir `Kur` nesnesi yokken ve kimse sınıfa dokunmadan, `class` satırına gelindiği anda çalıştı. `TABLO` sözlüğü bütün nesnelerin paylaşacağı tek bir sınıf değişkeni oldu. Sınıfı içeren modül de ilk içe aktarmada bir kez çalışır: Belgeye göre içe aktarma önce `sys.modules`'a bakar ve bu sözlük daha önce içe aktarılmış bütün modüllerin önbelleğidir. Sınıfı ayrı bir modüle taşıyıp üç kez `import` ettiğimde gövde yine bir kez çalıştı. C#'tan farkı zamanlamadadır: C# statik hazırlığı türe ilk dokunulana kadar erteler, Python ise sınıf tanımlandığı anda yapar.

::: tip Akılda tutun
Statik yapıcıyı, başlatmanın zamanı önemli olduğunda yazın; yalnızca değer önemliyse alanı satır içinde başlatın. Statik yapıcıda bekleyen, kilit alan ya da başka bir sınıfın statik verisine dayanan kod yazmayın: Kilitlenme ve varsayılan değer okuma riskleri tam bu noktada başlar. Statik başlatma bütün yönleriyle Static ve Dynamic Kavramları bölümünde yeniden ele alınacak.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| statik yapıcı | static constructor | Sınıfı bir kez hazırlayan, parametresiz ve erişim belirleyicisiz yapıcı. |
| tür başlatıcısı | type initializer | .NET'in statik yapıcı için kullandığı ad; üst veride `.cctor` adlı metot. |
| beforefieldinit | beforefieldinit | Açık statik yapıcısı olmayan türlere konan, başlatmanın ilk statik alan erişiminden önce herhangi bir anda yapılabileceğini söyleyen bayrak. |
| kapalı tür | closed type | `EnumAdlari<Renk>` gibi bütün tür argümanları verilmiş genel tür; her birinin kendi statik verisi ve statik yapıcı çalışması vardır. |
| kilitlenme | deadlock | İki iş parçacığının birbirini beklediği ve hiçbirinin ilerleyemediği durum. |
| modül başlatıcısı | module initializer | `[ModuleInitializer]` ile işaretlenen ve derleme yüklenirken çalışan metot (C# 9). |
| statik başlatıcı bloğu | static initializer | Java'da sınıf başlatılırken çalışan `static { ... }` bloğu. |
| statik başlatma sırası fiyaskosu | static initialization order fiasco | C++'ta farklı çeviri birimlerindeki (ayrı derlenen dosyalardaki) statik nesnelerin başlatma sırasının belirsiz olmasından doğan hata. |

## Özet

::: tip Özet
- Statik yapıcıyı nesne oluşturmak ya da bir statik üyeye erişmek tetikler. `const`, `typeof`, `nameof` ve değişken tanımlamak tetiklemez; yapılarda `default` ve diziler de tetiklemez. Statik alan başlatıcıları yazılış sırasıyla, statik yapıcının hemen öncesinde çalışır.
- Açık statik yapıcısı olmayan tür `beforefieldinit` olarak işaretlenir ve başlatma ilk statik alan erişiminden önce herhangi bir ana kayabilir. .NET 11 bunu alan okumasından hemen önce yaptı, ama dil bunu garanti etmez.
- Açık statik yapıcı her statik metoda ve örnek yapıcısına bir denetim ekletebilir; CA1810 ve CA2207 satır içi başlatmayı önerir.
- Genel bir sınıfın statik yapıcısı her kapalı tür için ayrı çalışır ve ayrı bozulur.
- Çalışma zamanı statik yapıcıyı tür başına kilitli bir bölgede bir kez çalıştırır. Statik yapıcıda beklemek kilitlenmeye yol açar; döngüsel statik başlatma da bir tarafın varsayılan değerleri görmesine yol açar.
- Statik yapıcı parametre ve erişim belirleyici almaz, tektir ve doğrudan çağrılamaz (CS0132, CS0515, CS0111, CS0117). `[ModuleInitializer]` (C# 9) ise programın ilk satırından önce çalışır.
- Java `static` blokları kullanır; başarısız başlatmada önce `ExceptionInInitializerError`, sonra `NoClassDefFoundError` gelir. C++ fonksiyon içi statiklerle sıra sorununu çözer ve başarısız başlatmayı yeniden dener. Python sınıf gövdesini tanım anında bir kez çalıştırır.
:::

## Kaynaklar

- [Microsoft Learn: Static constructors (C#)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/static-constructors)
- [Microsoft Learn: C# language specification, Classes (§15.5.6.2, §15.12)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/classes)
- [Microsoft Learn: TypeAttributes Enum](https://learn.microsoft.com/en-us/dotnet/api/system.reflection.typeattributes)
- [Microsoft Learn: CA1810, Initialize reference type static fields inline](https://learn.microsoft.com/en-us/dotnet/fundamentals/code-analysis/quality-rules/ca1810)
- [Microsoft Learn: CA2207, Initialize value type static fields inline](https://learn.microsoft.com/en-us/dotnet/fundamentals/code-analysis/quality-rules/ca2207)
- [Microsoft Learn: Attributes interpreted by the compiler, ModuleInitializer](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/attributes/general)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [ECMA-335, Common Language Infrastructure, 6th edition (2012)](https://www.ecma-international.org/wp-content/uploads/ECMA-335_6th_edition_june_2012.pdf)
- [The Java Language Specification, Java SE 21: Chapter 12, Execution](https://docs.oracle.com/javase/specs/jls/se21/html/jls-12.html)
- [cppreference: Static Initialization Order Fiasco](https://en.cppreference.com/w/cpp/language/siof)
- [cppreference: Storage class specifiers, static block variables](https://en.cppreference.com/w/cpp/language/storage_duration)
- [Python docs: Compound statements, Class definitions](https://docs.python.org/3/reference/compound_stmts.html)
- [Python docs: The import system](https://docs.python.org/3/reference/import.html)
