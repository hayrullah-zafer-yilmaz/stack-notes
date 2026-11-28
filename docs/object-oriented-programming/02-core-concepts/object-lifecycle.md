---
title: Nesne yaşam döngüsü (Object Lifecycle)
description: Bir nesnenin oluşturulmasından belleğinin geri alınmasına kadar geçen aşamalar; erişilebilirlik ve kökler, döngüsel referanslar, çöp toplayıcının ne zaman çalıştığı, kuşaklar, sonlandırıcılar, Dispose ile kaynakları bırakmak ve yönetilen kodda bellek sızıntıları.
---

# Nesne yaşam döngüsü (Object Lifecycle)

Her nesnenin bir başı ve bir sonu vardır. `new` ile doğar, bir süre kullanılır ve bir gün artık hiçbir kodun ona ulaşamadığı bir noktaya gelir. Bu aşamaların bütününe **nesne yaşam döngüsü** (**object lifecycle**) denir.

C# gibi çöp toplayıcılı dillerde döngünün son kısmını programcı değil, çalışma zamanı yönetir: Siz nesneyi silmezsiniz, yalnızca ona ulaşmayı bırakırsınız. Bu sayfa, "ulaşmayı bırakmak" ifadesinin tam olarak ne demek olduğunu, çöp toplayıcının bunu nasıl anladığını ve nesnenin sonunu sizin denetlemeniz gereken durumları anlatır.

::: info Bu konuda
- Yaşam döngüsünün beş aşaması
- Erişilebilirlik: köklerden başlayan referans zinciri
- Döngüsel referanslar neden sorun değildir?
- Çöp toplayıcı ne zaman çalışır?
- Kuşaklar: genç ve yaşlı nesneler
- Sonlandırıcılar ve `Dispose`
- Yönetilen kodda bellek sızıntısı
:::

## Yaşam döngüsünün aşamaları

Bir .NET nesnesi sırayla şu aşamalardan geçer:

1. **Oluşturma.** `new` heap'te yer ayırır, alanları sıfırlar ve yapıcıyı çalıştırır. Bunlar [Nesne örnekleme](./object-instantiation) ve [Nesne başlatma](./object-initialization) konularında anlatıldı.
2. **Kullanım.** Program nesneye referanslarla ulaşır, [metotlarını](./method) çağırır, [durumunu](./state) değiştirir. Nesnenin hayatının büyük kısmı burada geçer.
3. **Erişilemez hale gelme.** Nesneye ulaştıran son referans da ortadan kalkar: Değişkenin tanımlı olduğu metot biter, alana başka bir nesne atanır ya da nesne bir listeden çıkarılır. Nesne bellekte durmaya devam eder, ama artık hiçbir kod ona ulaşamaz.
4. **Toplama.** Bir noktada **çöp toplayıcı** (**garbage collector**, kısaca GC) çalışır, nesnenin erişilemez olduğunu fark eder. Nesnenin bir **sonlandırıcısı** (**finalizer**) varsa, bellek geri alınmadan önce o çalıştırılır.
5. **Belleğin geri kazanılması.** Nesnenin kapladığı alan serbest kalır ve yeni nesnelere verilir.

<OopLifecycleTimelineDiagram />

İlk üç aşamanın zamanını sizin kodunuz belirler; her biri belli bir satırda olur. Son iki aşamanın zamanını ise çöp toplayıcı belirler. Microsoft'un `new` operatörü belgesindeki ifadeyle, çöp toplayıcı referans türlerinin örneklerini "son referans kaldırıldıktan sonra, belirtilmemiş bir zamanda" yok eder. Bu "belirtilmemiş zaman" ifadesi, sayfanın geri kalanının ana temasıdır.

::: tip Akılda tutun
C#'ta bir nesneyi silmezsiniz. Ona ulaşan bütün referansları bıraktığınızda nesne çöp olur; ne zaman toplanacağına çöp toplayıcı karar verir.
:::

## Erişilebilirlik: kökler ve referans zinciri

Çöp toplayıcı "bu nesne hala kullanılıyor mu?" sorusunu doğrudan cevaplayamaz; programınızın gelecekte ne yapacağını bilemez. Onun yerine daha basit bir soru sorar: **Bu nesneye ulaşmanın bir yolu var mı?**

Bu yol **köklerden** (**roots**) başlar. Microsoft'un belgesine göre bir uygulamanın kökleri arasında statik alanlar, iş parçacıklarının stack'indeki yerel değişkenler, işlemci yazmaçları ve çalışma zamanının kendi tuttuğu bazı tutamaçlar vardır. Çöp toplayıcı köklerden başlayıp her referansı izler ve ulaştığı nesnelerden bir grafik çıkarır. Grafikte yer alan her nesne **erişilebilirdir** (**reachable**) ve yaşar. Grafiğe girmeyen her nesne **erişilemezdir** (**unreachable**); çöp toplayıcı onu çöp sayar.

Bunu gözlemlemek için **zayıf referans** (**weak reference**) adlı bir araç kullanacağız. `WeakReference` bir nesneyi gösterir, ama onu hayatta tutmaz; çöp toplayıcı köklerden giden yolları ararken zayıf referansları saymaz. `IsAlive` özelliği, nesnenin henüz toplanıp toplanmadığını söyler.

```csharp
using System.Runtime.CompilerServices;

WeakReference izleyici = RaporHazirla();

Console.WriteLine($"Toplamadan önce yaşıyor mu?  {izleyici.IsAlive}");
GC.Collect();
Console.WriteLine($"Toplamadan sonra yaşıyor mu? {izleyici.IsAlive}");

[MethodImpl(MethodImplOptions.NoInlining)]
static WeakReference RaporHazirla()
{
    var rapor = new Rapor("Kasım satışları");
    rapor.SatirEkle("Kalem: 40 adet");
    rapor.SatirEkle("Defter: 25 adet");
    Console.WriteLine($"{rapor.Baslik}: {rapor.SatirSayisi} satır");
    return new WeakReference(rapor);
}

class Rapor(string baslik)
{
    private readonly List<string> _satirlar = [];

    public string Baslik { get; } = baslik;
    public int SatirSayisi => _satirlar.Count;

    public void SatirEkle(string satir) => _satirlar.Add(satir);
}
```

```text
Kasım satışları: 2 satır
Toplamadan önce yaşıyor mu?  True
Toplamadan sonra yaşıyor mu? False
```

Nesnenin hayatını satır satır izleyelim:

- `RaporHazirla` metodunda `new Rapor(...)` nesneyi oluşturdu (1. aşama). İki satır eklendi ve başlık yazdırıldı (2. aşama).
- Metot bittiğinde `rapor` yerel değişkeni ortadan kalktı. Nesneye ulaşan tek güçlü referans oydu; nesne erişilemez oldu (3. aşama). Elimizde yalnızca onu hayatta tutmayan zayıf referans kaldı.
- İlk `IsAlive` `True` verdi: Nesne erişilemezdir, ama çöp toplayıcı henüz çalışmadığı için bellektedir.
- `GC.Collect()` çöp toplayıcıyı hemen çalışmaya zorladı. Nesne toplandı (4. ve 5. aşama) ve ikinci `IsAlive` `False` verdi. Raporun içindeki `_satirlar` listesi de, ona yalnızca rapor ulaştığı için, onunla birlikte toplandı.

Nesneyi ayrı bir metotta oluşturmamızın ve o metodu `[MethodImpl(MethodImplOptions.NoInlining)]` ile işaretlememizin bir nedeni var. Microsoft'un belgesine göre JIT derleyicisinin eniyilemeleri, bir yerel değişkenin çöp toplayıcıya "kullanılıyor" diye bildirildiği kod bölgesini uzatabilir ya da kısaltabilir. Nesneyi ayrı ve satır içine alınmayan bir metotta tutmak, metot bittiğinde referansın gerçekten ortadan kalkmasını garanti eder. Gerçek programlarda böyle bir şeye ihtiyacınız olmaz; bu yalnızca davranışı gözlemlemek için kurulmuş bir deney düzeneğidir.

::: warning `GC.Collect()` çağırmayın
Yukarıdaki program `GC.Collect()`'i yalnızca toplamayı gözlemlemek için çağırdı. Microsoft'un belgesi bu metodun neredeyse hiçbir durumda gerekmediğini, çöp toplayıcının sürekli kendi kendine çalıştığını ve metodun asıl olarak özel durumlar ve testler için var olduğunu söyler. Bir toplamayı elle zorlamak, çöp toplayıcının kendi zamanlama kararlarını bozar ve programı çoğu zaman yavaşlatır.
:::

### Döngüsel referanslar sorun değildir

Bazı bellek yönetimi yöntemleri, her nesneye kaç referans olduğunu sayar ve sayı sıfıra inince nesneyi siler. Bu yönteme **referans sayımı** (**reference counting**) denir. Zayıf noktası, birbirini gösteren nesnelerdir: İkisinin de sayısı en az bir olduğu için, dışarıdan kimse onlara ulaşamasa bile hiçbiri silinmez.

.NET'in çöp toplayıcısı referans saymaz, köklerden yol arar. Birbirini gösteren iki nesneye kökten bir yol yoksa, ikisi de çöptür:

```csharp
using System.Runtime.CompilerServices;

var (departmanIzi, calisanIzi) = DonguOlustur();

GC.Collect();
Console.WriteLine($"Departman yaşıyor mu? {departmanIzi.IsAlive}");
Console.WriteLine($"Çalışan yaşıyor mu?   {calisanIzi.IsAlive}");

[MethodImpl(MethodImplOptions.NoInlining)]
static (WeakReference, WeakReference) DonguOlustur()
{
    var departman = new Departman("Muhasebe");
    var calisan = new Calisan("Ayşe", departman);
    departman.Calisanlar.Add(calisan);
    Console.WriteLine($"{calisan.Ad}, {calisan.Departman.Ad} departmanında");
    return (new WeakReference(departman), new WeakReference(calisan));
}

class Departman(string ad)
{
    public string Ad { get; } = ad;
    public List<Calisan> Calisanlar { get; } = [];
}

class Calisan(string ad, Departman departman)
{
    public string Ad { get; } = ad;
    public Departman Departman { get; } = departman;
}
```

```text
Ayşe, Muhasebe departmanında
Departman yaşıyor mu? False
Çalışan yaşıyor mu?   False
```

Departman, listesi üzerinden çalışanı; çalışan da `Departman` özelliği üzerinden departmanı gösteriyor. Bu bir döngüdür. Metot bittiğinde iki yerel değişken de ortadan kalktı ve hiçbir kökten bu ikiliye giden yol kalmadı. Çöp toplayıcı ikisini birlikte topladı. Gerçek programlarda bu tür karşılıklı referanslar çok yaygındır (bir ağaçta düğüm ile ebeveyni, bir siparişte sipariş ile kalemleri); .NET'te bunlar için ayrıca bir şey yapmanız gerekmez.

<OopReachabilityGraphDiagram />

::: tip Akılda tutun
Bir nesnenin yaşayıp yaşamadığını ona kaç referans olduğu değil, köklerden ona bir yol olup olmadığı belirler. Kökten kopan bir nesne grubu, kendi içinde ne kadar bağlı olursa olsun çöptür.
:::

## Çöp toplayıcı ne zaman çalışır?

Microsoft'un belgesine göre bir toplama şu durumlardan biri gerçekleştiğinde başlar:

- Sistemin fiziksel belleği azalmıştır; işletim sistemi bunu bildirir.
- Heap'te ayrılan bellek belli bir eşiği aşmıştır. Bu eşik, program çalışırken sürekli yeniden ayarlanır.
- Kod `GC.Collect()` çağırmıştır.

En sık karşılaşılan durum ikincisidir: Program `new` ile nesne ürettikçe heap dolar ve eşik aşıldığında toplama başlar. Yani toplamayı tetikleyen şey, çoğu zaman yeni nesne üretmektir. Toplama başlamadan önce, toplamayı başlatan iş parçacığı dışındaki bütün yönetilen iş parçacıkları durdurulur.

Bunun pratik sonucu şudur: Bir nesnenin erişilemez olduğu an ile belleğinin geri alındığı an arasında ne kadar zaman geçeceğini bilemezsiniz. Milisaniyeler de olabilir, program bitene kadar hiç toplanmaması da. Bellek için bu sorun değildir; çöp toplayıcı belleğe ihtiyaç duyduğunda zaten çalışır. Ama nesne bellek dışında bir şey tutuyorsa (açık bir dosya, bir ağ bağlantısı), o kaynağın ne zaman bırakılacağı da belirsiz olur. Bu sorunun çözümü aşağıda, `Dispose` başlığı altında.

## Kuşaklar: genç ve yaşlı nesneler

Bütün heap'i her toplamada baştan sona taramak pahalı olurdu. .NET'in çöp toplayıcısı bunu, nesnelerin ömrüne dair bir gözleme dayanarak önler: Microsoft'un belgesindeki ifadeyle, yeni nesnelerin ömrü kısa, eski nesnelerinki uzun olma eğilimindedir. Bir metodun içinde oluşturulup metot bitince bırakılan geçici nesneler, programdaki nesnelerin büyük çoğunluğunu oluşturur.

Bu yüzden heap üç **kuşağa** (**generation**) ayrılır:

- **Kuşak 0:** Yeni oluşturulan nesneler buraya konur. Toplama en sık bu kuşakta yapılır ve nesnelerin çoğu daha burada toplanır.
- **Kuşak 1:** Bir kuşak 0 toplamasından sağ çıkan nesneler buraya yükseltilir. Kısa ömürlü ve uzun ömürlü nesneler arasında bir tampondur.
- **Kuşak 2:** Kuşak 1 toplamasından da sağ çıkan, uzun ömürlü nesneler. Programın başında yüklenip sonuna kadar kullanılan ayarlar ve önbellekler gibi.

Bir kuşağı toplamak, o kuşağı ve ondan genç bütün kuşakları toplamak demektir. Kuşak 2 toplaması bu yüzden "tam toplama" (**full garbage collection**) diye de anılır. `GC.GetGeneration` ile bir nesnenin hangi kuşakta olduğunu görebilirsiniz:

```csharp
var siparis = new object();
Console.WriteLine($"Yeni nesne:           kuşak {GC.GetGeneration(siparis)}");

GC.Collect();
Console.WriteLine($"1. toplamadan sonra:  kuşak {GC.GetGeneration(siparis)}");

GC.Collect();
Console.WriteLine($"2. toplamadan sonra:  kuşak {GC.GetGeneration(siparis)}");

GC.Collect();
Console.WriteLine($"3. toplamadan sonra:  kuşak {GC.GetGeneration(siparis)}");

var buyukDizi = new byte[100_000];
Console.WriteLine($"100.000 baytlık dizi: kuşak {GC.GetGeneration(buyukDizi)}");
Console.WriteLine($"En yüksek kuşak: {GC.MaxGeneration}");
```

```text
Yeni nesne:           kuşak 0
1. toplamadan sonra:  kuşak 1
2. toplamadan sonra:  kuşak 2
3. toplamadan sonra:  kuşak 2
100.000 baytlık dizi: kuşak 2
En yüksek kuşak: 2
```

- `siparis` hala kullanıldığı (aşağıdaki satırlar ona eriştiği) için her toplamadan sağ çıktı ve her seferinde bir kuşak yükseldi. Kuşak 2'ye ulaştıktan sonra orada kaldı; daha yaşlı bir kuşak yoktur.
- 100.000 baytlık dizi ise doğrudan kuşak 2'de doğdu. Microsoft'un belgesine göre 85.000 bayt ve üzerindeki nesneler (çoğunlukla büyük diziler) **büyük nesne yığınına** (**large object heap**) konur ve kuşak 2'nin bir parçası olarak toplanır. Büyük nesneleri taşımak pahalı olduğu için bu bölge genellikle sıkıştırılmaz.

Kuşaklar sizin kodunuzu değiştirmez; çöp toplayıcının iç düzenidir. Ama bir tasarım sonucunu açıklar: Kısa ömürlü küçük nesneler ucuzdur, çünkü genç kuşakta hızla toplanırlar. Pahalı olan, uzun yaşayıp sonra ölen nesnelerdir; onlar ancak daha seyrek ve daha geniş toplamalarda temizlenir.

::: tip Akılda tutun
Yeni nesneler kuşak 0'da doğar; her toplamadan sağ çıkan nesne bir kuşak yükselir. Çöp toplayıcı en sık genç kuşağı temizler, çünkü nesnelerin çoğu genç ölür.
:::

## Sonlandırıcılar ve `Dispose`

Çöp toplayıcı yalnızca **belleği** yönetir. Bir nesne bellek dışında bir kaynak tutuyorsa (bir dosya tutamacı, bir ağ bağlantısı, bir veritabanı bağlantısı), Microsoft'un belgesindeki ifadeyle çöp toplayıcı nesnenin ömrünü izleyebilir, ama o kaynağı nasıl temizleyeceğini bilmez. Bu tür kaynaklara **yönetilmeyen kaynak** (**unmanaged resource**) denir.

C# bunun için iki araç sunar. İkisi de [Yıkıcı metot](./destructor) konusunda ayrıntılı anlatılır; burada yaşam döngüsündeki yerlerine bakalım.

- **Sonlandırıcı** (**finalizer**, `~Sinif()`): Çöp toplayıcının, nesnenin belleğini geri almadan önce çağırdığı metottur (4. aşama). Ne zaman çalışacağını siz belirleyemezsiniz. Microsoft'un belgesine göre .NET 5 ve sonrası, program kapanırken sonlandırıcıları çalıştırmaz. Sonlandırıcısı olan sınıfların nesneleri için ayrıca bir sonlandırma kuyruğu tutulur ve çöp toplayıcı bu kuyruğu işlerken her sonlandırıcıyı çağırır; belge, boş olanlar dahil gereksiz sonlandırıcıların boşuna performans kaybına yol açtığını belirtir.
- **`IDisposable` ve `Dispose`**: Kaynağı sizin seçtiğiniz anda bırakan metottur. `using` deyimi, blok bittiğinde `Dispose`'u kendiliğinden çağırır.

`Dispose`'un yaşam döngüsündeki yeri önemlidir: Nesneyi toplamaz, yalnızca tuttuğu kaynağı bırakır. Nesne bellekte, erişilebilir olarak kalmaya devam eder:

```csharp
using (var baglanti = new VeritabaniBaglantisi("rapor-db"))
{
    baglanti.Sorgula("SELECT ...");
}

Console.WriteLine("using bloğundan çıkıldı");

var akim = new MemoryStream();
akim.WriteByte(1);
akim.Dispose();
Console.WriteLine($"Dispose sonrası yazılabilir mi? {akim.CanWrite}");
akim.WriteByte(2);

class VeritabaniBaglantisi : IDisposable
{
    private readonly string _ad;

    public VeritabaniBaglantisi(string ad)
    {
        _ad = ad;
        Console.WriteLine($"{_ad}: bağlantı açıldı");
    }

    public void Sorgula(string sorgu) => Console.WriteLine($"{_ad}: sorgu çalıştı");

    public void Dispose() => Console.WriteLine($"{_ad}: bağlantı kapatıldı");
}
```

```text
rapor-db: bağlantı açıldı
rapor-db: sorgu çalıştı
rapor-db: bağlantı kapatıldı
using bloğundan çıkıldı
Dispose sonrası yazılabilir mi? False
Unhandled exception. System.ObjectDisposedException: Cannot access a closed Stream.
   at System.IO.MemoryStream.WriteByte(Byte value)
   at Program.<Main>$(String[] args) in life4.cs:line 12
```

- `using (...) { ... }` bloğu bittiği anda `Dispose` çağrıldı; "bağlantı kapatıldı" satırı "using bloğundan çıkıldı"dan önce geldi. Kaynağın ne zaman bırakılacağı artık belirsiz değil, kodun belli bir satırına bağlı. `VeritabaniBaglantisi` burada yalnızca mesaj yazan bir örnek sınıftır; gerçek bir bağlantı açmaz.
- `MemoryStream` örneğinde `akim.Dispose()` çağrıldıktan sonra `akim` değişkeni hala nesneyi gösteriyor ve nesneye erişilebiliyor; `CanWrite` sorusuna cevap verdi. Ama akış kapatılmış olduğu için `WriteByte` çağrısı `ObjectDisposedException` fırlattı.

Yani `Dispose` edilmiş bir nesne, yaşam döngüsünün 2. ve 3. aşaması arasında özel bir durumdadır: Erişilebilir, ama artık kullanılmamalıdır. `using` deyiminin bir faydası da budur: Değişkenin kapsamı blokla sınırlı olduğu için, `Dispose` edilmiş nesneyi yanlışlıkla kullanmaya devam edemezsiniz.

::: warning Kaynakları çöp toplayıcıya bırakmayın
Bir dosyayı ya da bağlantıyı açan nesneyi `Dispose` etmeden bırakırsanız, kaynak ancak çöp toplayıcı nesneyi bulup varsa sonlandırıcısını çalıştırdığında bırakılır. Bu dakikalar sürebilir ya da hiç olmayabilir. Bu sırada dosya kilitli kalır, bağlantı havuzu tükenir. `IDisposable` uygulayan her nesneyi `using` ile kullanın.
:::

## Yönetilen kodda bellek sızıntısı

Çöp toplayıcı, unutulan nesneleri temizler. Ama "unutulan" nesne ile "erişilemez" nesne aynı şey değildir. Bir nesneyi artık kullanmıyorsanız ama kökten ona bir yol hala duruyorsa, çöp toplayıcı onu yaşıyor sayar. Çöp toplayıcılı dillerdeki **bellek sızıntılarının** (**memory leak**) neredeyse tamamı budur: istemeden canlı tutulan nesneler.

En bilinen örnek, statik bir **olaya** (**event**) abone olup aboneliği bırakmayan nesnelerdir. Olay, bir nesnenin, ilgilenen başka nesnelere "bir şey oldu" diye haber vermesini sağlayan bir üyedir; `+=` ile abone olunur, `-=` ile abonelik bırakılır. Abone olmak, olayın sahibine aboneye giden bir referans vermek demektir.

Aşağıdaki programda her `Pencere`, uygulamanın temasının değiştiğini öğrenmek için statik `Tema.Degisti` olayına abone oluyor:

```csharp
using System.Runtime.CompilerServices;

var izler = new List<WeakReference>();
for (int i = 1; i <= 3; i++)
{
    izler.Add(PencereAcKapat(i, aboneliktenCik: false));
}
GC.Collect();
Console.WriteLine($"Abonelik bırakılmadı: {izler.Count(iz => iz.IsAlive)} pencere hala bellekte");
Tema.Degistir("koyu");

izler.Clear();
for (int i = 4; i <= 6; i++)
{
    izler.Add(PencereAcKapat(i, aboneliktenCik: true));
}
GC.Collect();
Console.WriteLine($"Abonelik bırakıldı:   {izler.Count(iz => iz.IsAlive)} pencere hala bellekte");

[MethodImpl(MethodImplOptions.NoInlining)]
static WeakReference PencereAcKapat(int no, bool aboneliktenCik)
{
    var pencere = new Pencere(no);
    if (aboneliktenCik)
    {
        pencere.Kapat();
    }
    return new WeakReference(pencere);
}

static class Tema
{
    public static event Action<string>? Degisti;

    public static void Degistir(string ad) => Degisti?.Invoke(ad);
}

class Pencere
{
    private readonly int _no;

    public Pencere(int no)
    {
        _no = no;
        Tema.Degisti += TemaDegisti;
    }

    public void Kapat() => Tema.Degisti -= TemaDegisti;

    private void TemaDegisti(string ad) => Console.WriteLine($"Pencere {_no}: tema {ad}");
}
```

```text
Abonelik bırakılmadı: 3 pencere hala bellekte
Pencere 1: tema koyu
Pencere 2: tema koyu
Pencere 3: tema koyu
Abonelik bırakıldı:   0 pencere hala bellekte
```

- İlk döngüde üç pencere açılıp `Kapat` çağrılmadan bırakıldı. Program bu pencerelere bir daha hiç dokunmadı. Ama `Tema.Degisti` statik bir alandır, yani bir köktür, ve üç pencerenin `TemaDegisti` metoduna referans tutar. Çöp toplayıcı hiçbirini toplayamadı.
- Daha kötüsü, `Tema.Degistir("koyu")` çağrıldığında bu "hayalet" pencereler hala tepki verdi. Gerçek bir uygulamada bu, kapatılmış ekranların arka planda iş yapmaya devam etmesi demektir.
- İkinci döngüde `Kapat`, `-=` ile aboneliği bıraktı. Statik olaydan pencerelere giden yol koptu ve üçü de toplandı.

::: warning Uzun yaşayan nesneler kısa yaşayanları canlı tutar
Statik alanlar, statik olaylar, önbellekler ve uygulama boyunca yaşayan servisler köklere bağlıdır. Bunlara verdiğiniz her referans (bir listeye eklenen nesne, bir olaya abone olan metot), o nesneyi de uygulama boyunca yaşatır. Kısa ömürlü bir nesneyi uzun ömürlü bir nesneye bağladığınızda, bağı ne zaman koparacağınızı da planlayın: olaydan `-=` ile çıkın, önbelleğe bir boyut ya da süre sınırı koyun.
:::

::: tip Akılda tutun
Çöp toplayıcı erişilemez nesneleri temizler, kullanılmayanları değil. Bir nesnenin toplanmasını istiyorsanız ona giden bütün yolları koparın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Nesne yaşam döngüsü | Object lifecycle | Nesnenin oluşturulmasından belleğinin geri alınmasına kadar geçen aşamalar. |
| Çöp toplayıcı | Garbage collector (GC) | Erişilemez nesnelerin belleğini kendiliğinden geri alan çalışma zamanı bileşeni. |
| Kök | Root | Çöp toplayıcının aramaya başladığı yer: yerel değişkenler, statik alanlar ve benzerleri. |
| Erişilebilir | Reachable | Köklerden referans zinciriyle ulaşılabilen; çöp toplayıcı onu yaşıyor sayar. |
| Erişilemez | Unreachable | Hiçbir kökten ulaşılamayan; çöptür ve toplanabilir. |
| Zayıf referans | Weak reference | Nesneyi gösteren ama onu hayatta tutmayan referans (`WeakReference`). |
| Referans sayımı | Reference counting | Nesneye kaç referans olduğunu sayan, döngülerde zorlanan bellek yönetimi yöntemi. |
| Kuşak | Generation | Heap'in nesne yaşına göre ayrıldığı bölümler: 0, 1 ve 2. |
| Büyük nesne yığını | Large object heap | 85.000 bayt ve üzeri nesnelerin konduğu, kuşak 2 ile toplanan bölge. |
| Sonlandırıcı | Finalizer | Çöp toplayıcının belleği geri almadan önce çağırdığı `~Sinif()` metodu. |
| Yönetilmeyen kaynak | Unmanaged resource | Dosya, bağlantı gibi çöp toplayıcının temizlemeyi bilmediği kaynak. |
| Bellek sızıntısı | Memory leak | Artık kullanılmayan nesnelerin istemeden erişilebilir tutulması. |
| Olay | Event | Bir nesnenin abonelerine haber vermesini sağlayan üye; `+=` ile abone olunur. |

## Özet

::: tip Özet
- Bir nesne beş aşamadan geçer: oluşturma, kullanım, erişilemez hale gelme, toplama ve belleğin geri kazanılması. İlk üçünün zamanını kodunuz, son ikisininkini çöp toplayıcı belirler.
- Çöp toplayıcı köklerden (yerel değişkenler, statik alanlar) başlayarak referansları izler. Ulaşılamayan her nesne çöptür; birbirini gösteren nesne grupları da dahil.
- Toplama çoğunlukla heap'te ayrılan bellek bir eşiği aştığında başlar. Bir nesnenin ne zaman toplanacağı belirsizdir. `GC.Collect()`'i yalnızca deney ve testlerde kullanın.
- Heap üç kuşağa ayrılır. Yeni nesneler kuşak 0'da doğar ve toplamalardan sağ çıktıkça yükselir. 85.000 bayt ve üzeri nesneler büyük nesne yığınına konur.
- Çöp toplayıcı yalnızca belleği yönetir. Dosya ve bağlantı gibi kaynakları `Dispose` ile, tercihen `using` ile bırakın. `Dispose` edilmiş nesne bellekte durur, ama kullanılmamalıdır.
- Yönetilen kodda bellek sızıntısı, kullanılmayan nesnelerin köklere bağlı kalmasıdır. Statik olaylardan çıkmayı ve önbellekleri sınırlamayı unutmayın.
:::

## Kaynaklar

- [Microsoft Learn: Fundamentals of garbage collection](https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/fundamentals)
- [Microsoft Learn: new operator (Destruction of type instances)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/new-operator)
- [Microsoft Learn: Finalizers](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/finalizers)
