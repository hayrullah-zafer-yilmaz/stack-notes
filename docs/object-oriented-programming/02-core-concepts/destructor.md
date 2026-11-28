---
title: Yıkıcı metot (Destructor)
description: Yıkıcının genel OOP'deki anlamı ve C++'ta kapsam sonunda çalışan yıkıcılar, C#'ta çöp toplayıcı ve sonlandırıcılar, sonlandırıcıların neden nadiren gerektiği, IDisposable ve Dispose, using deyimi ve using bildirimi, Dispose yazma kuralları ve ObjectDisposedException.
---

# Yıkıcı metot (Destructor)

Yapıcı nesnenin başında çalışır; yıkıcı (**destructor**) ise sonunda. Nesne ortadan kalkarken onun tuttuğu kaynakları, örneğin açık bir dosyayı ya da bir ağ bağlantısını serbest bırakmak yıkıcının işidir. Ama "nesnenin sonu" her dilde aynı anlama gelmez. C++'ta bu an kodu okuyarak bilinir; C#'ta ise belleği çöp toplayıcı yönettiği için çoğu zaman bilinmez.

Bu sayfa önce yıkıcının klasik anlamını C++ üzerinden gösteriyor. Sonra C#'ın bu fikri nasıl iki parçaya ayırdığını anlatıyor: çöp toplayıcının çağırdığı **sonlandırıcı** (**finalizer**) ve sizin çağırdığınız `Dispose` metodu. Günlük C# kodunda neredeyse her zaman ikincisini kullanacaksınız.

::: info Bu konuda
- Yıkıcı nedir: C++'ta kapsam sonunda çalışan yıkıcılar
- C#'ta bellek ve çöp toplayıcı
- Sonlandırıcılar: yazımı, kuralları ve neden nadiren gerektikleri
- Kaynaklar ve `IDisposable`
- `using` deyimi ve `using` bildirimi
- İyi bir `Dispose` metodu yazmak
:::

## Klasik yıkıcı: C++

Yıkıcı fikrini en açık gösteren dil C++'tır. C++'ta bir fonksiyonun içinde tanımlanan nesne, tanımlandığı blok (`{ ... }`) bittiği anda yok edilir ve tam o anda yıkıcısı çalışır. Aşağıdaki kısa C++ programı, bir dosyayı temsil eden sınıfın yapıcısında "açıldı", yıkıcısında "kapatıldı" yazıyor. C# bu davranışı gösteremediği için burada bir istisna yapıp C++ kullanıyoruz; programı `clang++ -std=c++17` ile derleyip çalıştırdık.

```cpp
#include <iostream>
#include <string>

class Dosya {
public:
    explicit Dosya(std::string ad) : ad_(ad) {
        std::cout << ad_ << " açıldı\n";
    }

    ~Dosya() {
        std::cout << ad_ << " kapatıldı\n";
    }

private:
    std::string ad_;
};

int main() {
    Dosya rapor("rapor.txt");
    {
        Dosya gecici("gecici.txt");
        std::cout << "iç blok bitiyor\n";
    }
    std::cout << "main bitiyor\n";
}
```

```text
rapor.txt açıldı
gecici.txt açıldı
iç blok bitiyor
gecici.txt kapatıldı
main bitiyor
rapor.txt kapatıldı
```

- `~Dosya()` yıkıcıdır: sınıfın adının önüne bir dalga işareti (`~`) konur, parametre ve dönüş tipi yoktur.
- `gecici` nesnesi iç bloğun içinde tanımlandı. Blok `}` ile bittiği anda yıkıcısı çalıştı ve "gecici.txt kapatıldı" yazıldı; "main bitiyor" satırından **önce**.
- `rapor` ise `main`'in sonunda, en son yok edildi.

Yıkıcının ne zaman çalışacağı, kodu okuyarak kesin olarak bilinir. Buna **belirlenimci temizlik** (**deterministic cleanup**) denir: aynı program her çalıştığında temizlik aynı noktada olur. C++ programcıları bu özelliği bilinçli bir teknik olarak kullanır. cppreference bu tekniği, kaynağın (açık dosya, kilit, veritabanı bağlantısı) ömrünü bir nesnenin ömrüne bağlamak diye tanımlar ve ona **RAII** (**Resource Acquisition Is Initialization**, "kaynak edinmek başlatmaktır") adını verir: kaynak yapıcıda alınır, yıkıcıda bırakılır. Nesne kapsamdan çıkınca, bir istisna fırlatılmış olsa bile kaynak kendiliğinden serbest kalır.

::: tip Akılda tutun
Klasik yıkıcının değeri zamanlamasındadır: Nesne kapsamdan çıktığı anda çalışır, bu yüzden kaynak tam olarak gereken yerde serbest bırakılır.
:::

## C#'ta nesnenin sonu: çöp toplayıcı

C#'ta nesneler `new` ile, yönetilen yığın (**managed heap**) denen bir bellek bölgesinde oluşturulur. Programcı bir nesneyi kendisi silmez. Bir nesneye hiçbir değişkenden ulaşılamaz hale geldiğinde, .NET'in **çöp toplayıcısı** (**garbage collector**, kısaca GC) onu bir ara bulup belleğini geri alır. "Bir ara" sözü önemlidir: Çöp toplayıcı, bellek gerektiğinde ve kendi uygun gördüğü zamanda çalışır. Bir nesnenin bloğun sonunda değil, birkaç saniye sonra ya da program bitene kadar hiç toplanmaması mümkündür.

Bu düzen bellek için harikadır: unutulan `delete` yüzünden sızan bellek ya da iki kez silinen nesne gibi C++'ın klasik hataları C#'ta neredeyse yoktur. Nesnenin oluşturulmasından toplanmasına kadar geçen yolculuk [Nesne yaşam döngüsü](./object-lifecycle) konusunda anlatılıyor. Ama bellek, bir nesnenin tutabileceği tek kaynak değildir. Açık bir dosya, bir veritabanı bağlantısı ya da işletim sisteminden alınmış bir tanıtıcı, çöp toplayıcının bilmediği ve sayısı sınırlı kaynaklardır. Bunların "bir ara" değil, iş biter bitmez bırakılması gerekir.

C# bu iki ihtiyacı iki ayrı araçla karşılar:

| Araç | Kim çağırır? | Ne zaman? | Ne için? |
| --- | --- | --- | --- |
| Sonlandırıcı `~T()` | Çöp toplayıcı | Bilinmez; hiç çağrılmayabilir | Son çare güvenlik ağı |
| `Dispose()` | Sizin kodunuz (çoğu zaman `using` ile) | Siz ne zaman isterseniz | Kaynakları zamanında bırakmak |

<OopDestructorCleanupTimelineDiagram />

## Sonlandırıcılar

C#'ta C++ yıkıcısıyla aynı yazıma sahip bir üye vardır: `~SinifAdi()`. Microsoft'un belgesi bunlara bugün **sonlandırıcı** (**finalizer**) der ve eskiden yıkıcı (**destructor**) diye anıldıklarını not eder. Yazım aynıdır, ama davranış C++'takinden çok farklıdır. Aşağıdaki program iki nesne oluşturuyor; nesneler `KaynakOlustur` metodu bitince erişilemez hale geliyor:

```csharp
KaynakOlustur("A");
KaynakOlustur("B");
Console.WriteLine("Program bitiyor");

static void KaynakOlustur(string ad)
{
    var kaynak = new Kaynak(ad);
}

class Kaynak
{
    private readonly string _ad;

    public Kaynak(string ad)
    {
        _ad = ad;
        Console.WriteLine($"{_ad} oluşturuldu");
    }

    ~Kaynak()
    {
        Console.WriteLine($"{_ad} sonlandırıcısı çalıştı");
    }
}
```

```text
A oluşturuldu
B oluşturuldu
Program bitiyor
```

Sonlandırıcılar hiç çalışmadı. `KaynakOlustur` bittiğinde nesnelere artık hiçbir yerden ulaşılamıyordu, ama çöp toplayıcı henüz çalışmadığı için kimse onları toplamadı. Program bittiğinde de toplanmadılar: Microsoft'un belgesine göre .NET Framework uygulama kapanırken sonlandırıcıları çalıştırmak için çaba gösterirdi, ama .NET 5 ve sonrası (.NET Core dahil) uygulama kapanırken sonlandırıcı çağırmaz.

Çöp toplayıcıyı elle çalıştırırsak ne olur? Aynı programın başını şöyle değiştirelim:

```csharp
KaynakOlustur("A");
KaynakOlustur("B");

Console.WriteLine("Çöp toplayıcı çağrılıyor");
GC.Collect();
GC.WaitForPendingFinalizers();
Console.WriteLine("Program bitiyor");
```

```text
A oluşturuldu
B oluşturuldu
Çöp toplayıcı çağrılıyor
A sonlandırıcısı çalıştı
B sonlandırıcısı çalıştı
Program bitiyor
```

`GC.Collect()` çöp toplayıcıyı hemen çalıştırır; `GC.WaitForPendingFinalizers()` da sonlandırıcıların bitmesini bekler. Bu kez sonlandırıcılar çalıştı. Ama bu yalnızca bir gösteri: Gerçek programlarda `GC.Collect()` çağırmak, belgenin de uyardığı gibi performans sorunlarına yol açar. Sonlandırıcıların hangi sırayla çalışacağı da garanti değildir.

Microsoft'un belgesi sonlandırıcıların kurallarını şöyle sayar:

- Yalnızca sınıflarda tanımlanabilir; `struct`'larda tanımlanamaz.
- Bir sınıfın en fazla bir sonlandırıcısı olur; sonlandırıcılar kalıtılamaz ve aşırı yüklenemez.
- Parametre ve erişim belirleyici almazlar.
- Doğrudan çağrılamazlar; çöp toplayıcı tarafından otomatik olarak çağrılırlar.

Derleyici `~Kaynak()` yazımını, .NET'in her nesnede bulunan `Finalize` metodunu ezen bir metoda çevirir.

### Sonlandırıcı neden nadiren gerekir?

Sıradan bir C# sınıfı için sonlandırıcı yazmanız gerekmez. Nedenleri şunlardır:

- **Bellek zaten yönetiliyor.** Sınıfınız yalnızca başka .NET nesneleri (metinler, listeler, başka sınıflar) tutuyorsa, onları çöp toplayıcı temizler. Sonlandırıcının yapacak bir işi yoktur.
- **Yönetilmeyen kaynaklar zaten sarılmış.** Sonlandırıcı, çöp toplayıcının bilmediği **yönetilmeyen kaynaklar** (**unmanaged resources**) içindir: işletim sisteminden doğrudan alınmış bir dosya tanıtıcısı gibi. .NET kütüphaneleri bu kaynakları `SafeHandle` adlı sınıflarla sarar ve sonlandırıcıyı o sınıflar sağlar. `FileStream`, `StreamWriter` gibi sınıfları kullandığınızda bu iş sizin için yapılmıştır. Microsoft, kendi sonlandırıcınızı yazmak yerine `SafeHandle` kullanmanızı önerir.
- **Sonlandırıcının bir bedeli var.** Belgeye göre sonlandırıcısı olan her nesne için çöp toplayıcının işlediği bir kuyrukta kayıt açılır. Gereksiz sonlandırıcılar, boş olanlar dahil, boşuna performans kaybettirir.
- **Zamanı belli değil.** Bir dosyanın "belki birkaç dakika sonra, belki hiç" kapanması kabul edilemez. Temizliğin zamanını bilmek istiyorsanız sonlandırıcı doğru araç değildir.

::: warning Boş sonlandırıcı yazmayın
`~Kaynak() { }` gibi boş bir sonlandırıcı zararsız görünür, ama nesneyi gereksiz yere sonlandırma kuyruğuna sokar. Microsoft'un belgesi boş sonlandırıcıları ve yalnızca üst sınıfın sonlandırıcısını çağıranları açıkça gereksiz performans kaybı olarak sayar. Sonlandırıcıya gerçekten serbest bırakacağınız yönetilmeyen bir kaynak yoksa, yazmayın.
:::

::: warning Sonlandırıcıda başka nesnelere dokunmayın
Sonlandırıcı çalışırken, nesnenizin tuttuğu diğer .NET nesneleri çoktan sonlandırılmış olabilir; sonlandırma sırası belirsizdir. Belge, sonlandırıcıdan yönetilen nesnelerin üyelerine erişilmemesini ve yalnızca yönetilmeyen kaynaklarla ilgilenilmesini söyler. Yukarıdaki gösterideki gibi bir `Console.WriteLine` öğretmek için uygundur, ama gerçek bir sonlandırıcıda yeri yoktur.
:::

## Kaynaklar ve `IDisposable`

Bir kaynağı zamanında bırakmanın C#'taki yolu, .NET'in **`IDisposable`** arayüzüdür. Bu arayüzün tek bir metodu vardır: `Dispose()`. Bir sınıf `IDisposable`'ı uyguluyorsa şunu söylüyordur: "Benimle işin bitince `Dispose()`'u çağır; tuttuğum kaynakları o anda bırakacağım."

`Dispose`'u unutmanın ne demek olduğunu küçük bir deneyle görelim. .NET'in dosyaya metin yazan `StreamWriter` sınıfı `IDisposable`'dır:

```csharp
string yol = Path.Combine(Path.GetTempPath(), "siparis.log");

var yazici = new StreamWriter(yol);
yazici.WriteLine("Sipariş 1042 onaylandı");
Console.WriteLine($"Dispose öncesi: {new FileInfo(yol).Length} bayt");

yazici.Dispose();
Console.WriteLine($"Dispose sonrası: {new FileInfo(yol).Length} bayt");
```

```text
Dispose öncesi: 0 bayt
Dispose sonrası: 25 bayt
```

`WriteLine` çağrıldı, ama dosya hala boş. `StreamWriter`, her satırı hemen diske yazmak yerine önce bellekteki bir **arabellekte** (**buffer**) biriktirir; bu, çok sayıda küçük yazmayı hızlandırır. Arabellek ancak `Dispose()` çağrıldığında diske boşaltılır ve dosya kapatılır. `Dispose`'u hiç çağırmasaydınız, yukarıda gördüğünüz gibi .NET program kapanırken sonlandırıcıları da çalıştırmayacağı için bu satır diske hiç ulaşmayabilirdi. (25 bayt: Türkçe ş ve ı harfleri UTF-8'de ikişer bayt tutar, satır sonu da bir bayttır.)

::: warning `Dispose`'u unutmak sessiz bir hatadır
Unutulan `Dispose` derleme hatası da, istisna da üretmez. Sonuç; kaydedilmemiş veri, kilitli kalan bir dosya ya da tükenen veritabanı bağlantıları olarak, çoğu zaman ancak yük altında ortaya çıkar. `IDisposable` uygulayan bir nesneyi kendiniz oluşturduysanız, onu bırakmak da sizin sorumluluğunuzdadır. Bunu unutmamanın yolu bir sonraki bölümdeki `using`'dir.
:::

## `using` deyimi

`Dispose`'u elle çağırmanın iki sorunu vardır: unutulabilir ve aradaki kod bir istisna fırlatırsa o satıra hiç gelinmez. `using` deyimi ikisini birden çözer. Kendi `IDisposable` sınıfımızı yazalım: bir işlem günlüğü (**log**) tutan `Gunluk`.

```csharp
string yol = Path.Combine(Path.GetTempPath(), "islem.log");

using (var gunluk = new Gunluk(yol))
{
    gunluk.Yaz("Yedekleme başladı");
    gunluk.Yaz("Yedekleme bitti");
}

Console.WriteLine(File.ReadAllText(yol));

sealed class Gunluk : IDisposable
{
    private readonly StreamWriter _yazici;
    private bool _kapatildi;

    public Gunluk(string yol)
    {
        _yazici = new StreamWriter(yol);
        Console.WriteLine("Günlük açıldı");
    }

    public void Yaz(string mesaj)
    {
        ObjectDisposedException.ThrowIf(_kapatildi, this);
        _yazici.WriteLine($"- {mesaj}");
    }

    public void Dispose()
    {
        if (_kapatildi)
            return;

        _yazici.Dispose();
        _kapatildi = true;
        Console.WriteLine("Günlük kapatıldı");
    }
}
```

```text
Günlük açıldı
Günlük kapatıldı
- Yedekleme başladı
- Yedekleme bitti
```

Önce sınıfa, sonra `using`'e bakalım:

- `Gunluk : IDisposable`, sınıfın `IDisposable` sözleşmesini uyguladığını söyler. `sealed` sözcüğü, bu sınıftan başka bir sınıf türetilemeyeceğini belirtir; Microsoft'un belgesi, türetilemeyen sınıflar için `Dispose`'un bu kadar basit yazılabileceğini gösterir.
- `Gunluk`, bir `StreamWriter`'ı **sahiplenir**: onu kendisi oluşturdu ve bir alanda tutuyor. Belgeye göre `IDisposable` bir nesneyi sahiplenen sınıfın kendisi de `IDisposable` olmalı ve kendi `Dispose`'unda onu da kapatmalıdır. `_yazici.Dispose()` satırı tam olarak bunu yapar.
- `using (var gunluk = ...) { ... }` bloğu bittiğinde `gunluk.Dispose()` otomatik olarak çağrılır. "Günlük kapatıldı" yazısı bu yüzden blok bitince, dosya okunmadan önce çıktı.

Derleyici `using` bloğunu bir `try`/`finally` yapısına çevirir: Blok nasıl biterse bitsin, normal akışla, `return` ile ya da bir istisnayla, `finally` içindeki `Dispose()` çalışır. Microsoft'un belgesi `using`'in bir istisna olsa bile nesneyi temizlemeyi garanti ettiğini açıkça yazar.

<OopDestructorUsingFlowDiagram />

### `using` bildirimi (C# 8.0)

C# 8.0 (2019), süslü parantez gerektirmeyen kısa bir yazım getirdi: **`using` bildirimi** (**using declaration**). Değişken, tanımlandığı kapsamın (metodun ya da bloğun) sonunda temizlenir. Aşağıdaki program iki kaynağı bu yazımla açıyor ve ortada bir istisna fırlatıyor:

```csharp
try
{
    using var baglanti = new Kaynak("Veritabanı bağlantısı");
    using var dosya = new Kaynak("Rapor dosyası");

    Console.WriteLine("Rapor yazılıyor");
    throw new InvalidOperationException("Disk doldu.");
}
catch (InvalidOperationException hata)
{
    Console.WriteLine($"Yakalandı: {hata.Message}");
}

sealed class Kaynak : IDisposable
{
    private readonly string _ad;

    public Kaynak(string ad)
    {
        _ad = ad;
        Console.WriteLine($"{_ad} açıldı");
    }

    public void Dispose() => Console.WriteLine($"{_ad} kapatıldı");
}
```

```text
Veritabanı bağlantısı açıldı
Rapor dosyası açıldı
Rapor yazılıyor
Rapor dosyası kapatıldı
Veritabanı bağlantısı kapatıldı
Yakalandı: Disk doldu.
```

Çıktıdan iki kural okunur:

- **İstisna temizliği engellemedi.** `try` bloğu istisnayla terk edildi, ama iki kaynak da `catch` çalışmadan önce kapatıldı.
- **Kaynaklar açılış sırasının tersiyle kapandı.** Önce açılan bağlantı en son kapandı. Bu mantıklıdır: Sonra açılan rapor dosyası bağlantıya ihtiyaç duyuyor olabilir, o yüzden önce o kapanmalıdır. C++ yıkıcılarındaki sıra da aynıdır.

`using` bildirimiyle tanımlanan değişken salt okunurdur; ona başka bir nesne atayamazsınız. Böylece yanlışlıkla temizlenecek nesneyi değiştirmeniz engellenir.

::: tip Akılda tutun
`IDisposable` bir nesneyi kendiniz oluşturuyorsanız onu `using` ile oluşturun. Temizlik, istisna olsa bile ve doğru sırayla, kapsamın sonunda yapılır.
:::

## İyi bir `Dispose` metodu

İyi bir `Dispose` metodu için üç kural akılda tutulmalı. Birincisi ve üçüncüsü Microsoft'un `Dispose` yazma rehberinde açıkça yazılıdır; `Gunluk` sınıfı üçünü de uyguluyordu:

- **Birden çok kez çağrılabilmeli.** Belgeye göre `Dispose` hata vermeden tekrar tekrar çağrılabilmeli ve ikinci çağrı hiçbir şey yapmamalıdır. `Gunluk`'taki `_kapatildi` alanı bunu sağlar.
- **Kapatılmış nesne kullanılmamalı.** `Dispose`'tan sonra `Yaz` çağrılırsa, sessizce hiçbir şey yapmamak yerine açık bir hata vermek daha iyidir.
- **Sahiplenilen kaynaklar da kapatılmalı.** `Gunluk.Dispose()`, sahiplendiği `StreamWriter`'ı da kapatır.

İlk iki kuralı deneyelim:

```csharp
string yol = Path.Combine(Path.GetTempPath(), "islem.log");

var gunluk = new Gunluk(yol);
gunluk.Yaz("İlk kayıt");
gunluk.Dispose();
gunluk.Dispose();
gunluk.Yaz("Geç kalan kayıt");
```

```text
Günlük açıldı
Günlük kapatıldı
Unhandled exception. System.ObjectDisposedException: Cannot access a disposed object.
Object name: 'Gunluk'.
```

`Gunluk` sınıfı yukarıdakiyle aynıdır. İkinci `Dispose()` çağrısı sessizce geçti; "Günlük kapatıldı" yalnızca bir kez yazıldı. Kapatılmış günlüğe yazma denemesi ise `ObjectDisposedException.ThrowIf(_kapatildi, this)` satırında `ObjectDisposedException` fırlattı. Hata, yanlış kullanımı tam olarak gerçekleştiği yerde gösterir.

Türetilebilen (`sealed` olmayan) sınıflar ve gerçekten yönetilmeyen kaynak tutan sınıflar için belge daha uzun bir kalıp önerir: `protected virtual void Dispose(bool disposing)` metodu, isteğe bağlı bir sonlandırıcı ve sonlandırıcıyı gereksiz kılan `GC.SuppressFinalize(this)` çağrısı. Bu kalıp kalıtımı gerektirdiği için kalıtım bölümünden sonra daha anlamlı hale gelecek. Kendi kodunuzda sonlandırıcı yazmanız gereken durum ise, yukarıda gördüğünüz gibi, çok nadirdir.

::: warning `using` dışına taşan nesne
`using (yazici) { ... }` biçiminde, daha önce oluşturulmuş bir değişkeni `using`'e verirseniz, blok bittiğinde değişken hala kapsamdadır ama nesne kapatılmıştır. Belge, bu yüzden sonradan yapılan kullanımın `ObjectDisposedException` verebileceğini söyler ve değişkeni `using`'in içinde ya da `using var` ile tanımlamayı önerir. Nesne ne kadar yaşıyorsa değişken de o kadar yaşasın.
:::

## Yıkıcı, sonlandırıcı ve `Dispose` yan yana

| | C++ yıkıcısı | C# sonlandırıcısı | C# `Dispose` |
| --- | --- | --- | --- |
| Yazım | `~Dosya()` | `~Kaynak()` | `public void Dispose()` |
| Kim çağırır? | Derleyicinin ürettiği kod | Çöp toplayıcı | Sizin kodunuz ya da `using` |
| Ne zaman? | Nesne kapsamdan çıkınca | Bilinmez; .NET 5 ve sonrasında kapanışta hiç | `using` kapsamının sonunda |
| Belirlenimci mi? | Evet | Hayır | Evet |
| Ne sıklıkla yazılır? | Kaynak tutan her sınıfta | Neredeyse hiç | Kaynak sahiplenen her sınıfta |

C# programcısının gözünden bakınca, C++ yıkıcısının yerini tutan şey sonlandırıcı değil, `Dispose` ile `using`'in birlikteliğidir. İkisi birlikte, C++'taki "kapsam bitince temizle" davranışını isteyen nesneler için geri getirir.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| yıkıcı | destructor | Nesnenin ömrü bittiğinde çalışan ve kaynaklarını bırakan özel metot; C++'ta kapsam sonunda çalışır. |
| sonlandırıcı | finalizer | C#'ta `~T()` ile yazılan, çöp toplayıcının zamanı belirsiz olarak çağırdığı metot. |
| çöp toplayıcı | garbage collector (GC) | Erişilemeyen nesnelerin belleğini kendiliğinden geri alan .NET bileşeni. |
| yönetilen yığın | managed heap | .NET nesnelerinin oluşturulduğu, çöp toplayıcının yönettiği bellek bölgesi. |
| yönetilmeyen kaynak | unmanaged resource | Çöp toplayıcının bilmediği kaynak: işletim sistemi tanıtıcıları, ham bellek. |
| belirlenimci temizlik | deterministic cleanup | Temizliğin, kodu okuyarak bilinen kesin bir noktada yapılması. |
| RAII | Resource Acquisition Is Initialization | C++'ta kaynağın ömrünü bir nesnenin ömrüne bağlama tekniği. |
| `IDisposable` | IDisposable | Kaynakların `Dispose()` ile zamanında bırakılmasını sağlayan .NET arayüzü. |
| `using` deyimi | using statement | Blok bittiğinde `Dispose()`'u, istisna olsa bile çağıran yapı. |
| `using` bildirimi | using declaration | Değişkeni kapsamın sonunda temizleyen, süslü parantezsiz yazım (C# 8.0). |
| arabellek | buffer | Verinin hedefe toplu yazılmadan önce biriktirildiği bellek alanı. |

## Özet

::: tip Özet
- Klasik yıkıcı (C++), nesne kapsamdan çıktığı anda çalışır; temizlik belirlenimcidir. RAII bu özelliğe dayanır.
- C#'ta belleği çöp toplayıcı yönetir ve nesnelerin ne zaman toplanacağı belli değildir.
- C#'ın `~T()` yazımı bir sonlandırıcıdır: Çöp toplayıcı onu belirsiz bir zamanda çağırır; .NET 5 ve sonrası uygulama kapanırken hiç çağırmaz. Neredeyse hiç yazmanız gerekmez.
- Dosya, bağlantı gibi kaynaklar `IDisposable` ve `Dispose()` ile zamanında bırakılır. Unutulan `Dispose` sessiz hatalara yol açar.
- `using` deyimi ve `using` bildirimi (C# 8.0), `Dispose`'u kapsamın sonunda, istisna olsa bile ve açılışın tersi sırayla çağırır.
- İyi bir `Dispose` tekrar çağrılabilir, kapatıldıktan sonraki kullanımı `ObjectDisposedException` ile durdurur ve sahiplendiği kaynakları da kapatır.
:::

## Kaynaklar

- [Microsoft Learn: Finalizers (C#)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/finalizers)
- [Microsoft Learn: Implement a Dispose method](https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/implementing-dispose)
- [Microsoft Learn: using statement (C# reference)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/using)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [cppreference: Destructors](https://en.cppreference.com/w/cpp/language/destructor)
- [cppreference: RAII](https://en.cppreference.com/w/cpp/language/raii)
