---
title: Yapıcının çalışma sırası (Constructor Execution Order)
description: "Bir nesne kurulurken neyin hangi sırayla çalıştığı; C#'ta statik ve örnek başlatıcılar, zincirlenmiş yapıcılar ve nesne başlatıcı, Java'da önce taban sınıf, C++'ta bildirim sırası ve -Wreorder, kurulum sırasında sanal çağrılar ve CA2214, kurulumun ortasında istisna, this'in erken sızması ve Swift'in iki aşamalı başlatması."
---

# Yapıcının çalışma sırası (Constructor Execution Order)

`new Konser()` tek bir ifade gibi görünür, ama arkasında statik başlatıcılar, alan başlatıcıları, taban ve türetilmiş sınıfın yapıcıları ve nesne başlatıcı belli bir sırayla çalışır. C#'taki örnek başlatma sırası [Nesne başlatma](../02-core-concepts/object-initialization#baslatma-sırası), `base(...)` ile kurulum sırası da [Türetilmiş sınıf](../03-class-structure/derived-class#base-ve-kurulum-sırası) sayfasında gösterildi. Bu sayfa resmi tamamlıyor: Statik adımları ekliyor, C#'ı Java, C++ ve Swift ile karşılaştırıyor, kurulum yarıda kaldığında ya da `this` erken sızdığında ne olduğunu gösteriyor.

::: info Bu konuda
- C#'ta bütün sıra: statik ve örnek başlatıcılar, zincirlenmiş yapıcılar, nesne başlatıcı
- Java: önce taban sınıfın yapıcısı, sonra alan başlatıcıları
- C++: taban, bildirim sırasıyla üyeler, gövde
- Kurulum sırasında sanal çağrılar ve CA2214
- Kurulumun ortasında istisna: C# sonlandırıcısı ve C++ yıkıcıları
- `this`'in erken sızması
- Swift'in iki aşamalı başlatması
:::

## C#'ta bütün sıra

Örnek düzeyindeki sırayı biliyorsunuz: türetilmiş sınıfın alan başlatıcıları, taban sınıfın başlatıcıları ve gövdesi, türetilmiş sınıfın gövdesi, en son nesne başlatıcı. Aşağıdaki program bu sıraya iki şey ekliyor: statik alan başlatıcıları ile statik yapıcılar ve `this(...)` ile zincirlenmiş bir yapıcı. `Gunluk.Yaz`, mesajı sıra numarasıyla yazdırıp o numarayı döndürür; alan başlatıcılarının içinden çağrılabildiği için onların ne zaman çalıştığını gösterir:

```csharp
Gunluk.Yaz("Program başladı");
var konser = new Konser { Sanatci = "Kerem Görsev" };

class Etkinlik
{
    private static readonly int _toplam = Gunluk.Yaz("Etkinlik: statik alan başlatıcısı");
    private readonly int _kimlik = Gunluk.Yaz("Etkinlik: alan başlatıcısı");

    static Etkinlik() => Gunluk.Yaz("Etkinlik: statik yapıcı");
    protected Etkinlik() => Gunluk.Yaz("Etkinlik: yapıcı gövdesi");
}

class Konser : Etkinlik
{
    private static readonly int _sahneSayisi = Gunluk.Yaz("Konser: statik alan başlatıcısı");
    private readonly int _kontenjan = Gunluk.Yaz("Konser: alan başlatıcısı");
    private string _sanatci = "";

    static Konser() => Gunluk.Yaz("Konser: statik yapıcı");
    public Konser() : this("genel") => Gunluk.Yaz("Konser(): yapıcı gövdesi");
    public Konser(string tur) => Gunluk.Yaz($"Konser(\"{tur}\"): yapıcı gövdesi");

    public string Sanatci
    {
        get => _sanatci;
        init { Gunluk.Yaz("Konser: nesne başlatıcı"); _sanatci = value; }
    }
}

static class Gunluk
{
    private static int _sira;

    public static int Yaz(string mesaj)
    {
        Console.WriteLine($"{++_sira,2}. {mesaj}");
        return _sira;
    }
}
```

```text
 1. Program başladı
 2. Konser: statik alan başlatıcısı
 3. Konser: statik yapıcı
 4. Konser: alan başlatıcısı
 5. Etkinlik: statik alan başlatıcısı
 6. Etkinlik: statik yapıcı
 7. Etkinlik: alan başlatıcısı
 8. Etkinlik: yapıcı gövdesi
 9. Konser("genel"): yapıcı gövdesi
10. Konser(): yapıcı gövdesi
11. Konser: nesne başlatıcı
```

- **Statik adımlar nesnenin kurulumunun arasına girdi (2, 3, 5, 6).** Her sınıfın statik alan başlatıcısı, kendi statik yapıcısından hemen önce çalıştı. Statik yapıcı yalnızca bir kez çalıştığı için ikinci bir `Konser` nesnesinde bu dört satır görünmez ([Yapıcı metot](../02-core-concepts/constructor#statik-yapıcılar)).
- **Türetilmiş sınıfın statik yapıcısı tabanınkinden önce çalıştı.** `new Konser` önce `Konser`'in tür başlatıcısını (**type initializer**) tetikledi; `Etkinlik`'inki ancak `Konser`'in yapıcısı taban yapıcıyı çağırdığında çalıştı. C# belirtimi yalnızca statik yapıcının, sınıfın ilk örneği oluşturulmadan ya da statik bir üyesine erişilmeden önce çalışacağını garanti eder; ayrıntılı sıra .NET 11'de gözlenen sıradır. Statik yapıcısı olmayan sınıflar [Statik yapıcı](./static-constructor) sayfasında ele alınıyor.
- **Alan başlatıcısı, zincirde iki yapıcı olmasına rağmen bir kez çalıştı (4).** C# belirtimine göre alan başlatıcıları, başlatıcısı olmayan ya da `base(...)` ile başlayan yapıcıya eklenir; `: this("genel")` ile başlayan `Konser()`'e eklenmez. Zincirdeki gövdeler ise sondan başa çalıştı (9, sonra 10), tıpkı [Yapıcı metot](../02-core-concepts/constructor#birden-cok-yapıcı-ve-zincirleme) sayfasındaki gibi.
- **Nesne başlatıcı en son çalıştı (11),** çünkü `new` ifadesinin döndürdüğü hazır nesne üzerinde çalışır.

<OopConstructorExecutionOrderFullDiagram />

::: tip Akılda tutun
C#'ta türetilmiş bir nesne kurulurken alan başlatıcıları tabandan önce, yapıcı gövdeleri tabandan sonra çalışır. Statik adımlar yalnızca sınıfın ilk kullanımında araya girer; nesne başlatıcı her zaman en sondadır.
:::

## Java: önce taban sınıfın yapıcısı

Aynı iki sınıfı Java'da yazalım. Java'da nesne başlatıcı olmadığı için statik ve örnek alan başlatıcıları ile yapıcılar kalıyor:

```java
public class Sira {
    private static int sira;

    static int yaz(String mesaj) {
        System.out.printf("%d. %s%n", ++sira, mesaj);
        return sira;
    }

    public static void main(String[] args) { new Konser(); }
}

class Etkinlik {
    private static int toplam = Sira.yaz("Etkinlik: statik alan başlatıcısı");
    private int kimlik = Sira.yaz("Etkinlik: alan başlatıcısı");

    Etkinlik() { Sira.yaz("Etkinlik: yapıcı gövdesi"); }
}

class Konser extends Etkinlik {
    private static int sahneSayisi = Sira.yaz("Konser: statik alan başlatıcısı");
    private int kontenjan = Sira.yaz("Konser: alan başlatıcısı");

    Konser() { Sira.yaz("Konser: yapıcı gövdesi"); }
}
```

```text
1. Etkinlik: statik alan başlatıcısı
2. Konser: statik alan başlatıcısı
3. Etkinlik: alan başlatıcısı
4. Etkinlik: yapıcı gövdesi
5. Konser: alan başlatıcısı
6. Konser: yapıcı gövdesi
```

Program `java Sira.java` ile çalıştırıldı ve iki noktada C#'ın tersini yaptı:

- **Statik başlatma tabandan başladı (1, 2).** Java dil belirtimine (JLS §12.4.2) göre bir sınıf başlatılmadan önce, henüz başlatılmamışsa üst sınıfı başlatılır.
- **`Konser`'in alan başlatıcısı, `Etkinlik`'in yapıcısından sonra çalıştı (5).** JLS §12.5'e göre önce `super(...)` işlenir, sonra sınıfın alan başlatıcıları ve `{ ... }` biçimindeki örnek başlatıcı blokları (**instance initializer**) yazıldıkları sırayla çalışır, en son yapıcı gövdesinin geri kalanı.

## C++: taban, üyeler, gövde

C++'ta yapıcı, üyelerini üye başlatıcı listesinde (**member initializer list**) başlatır: yapıcının başlığından sonra gelen `: a(...), b(...)` kısmı. Bu listenin sırası, başlatılma sırasını belirlemez:

```cpp
#include <iostream>
#include <string>

int yaz(const std::string& mesaj, int deger) { std::cout << mesaj << "\n"; return deger; }

struct Etkinlik {
    int kimlik = yaz("Etkinlik: üye başlatıcısı", 1);
    Etkinlik() { std::cout << "Etkinlik: yapıcı gövdesi\n"; }
};

struct Konser : Etkinlik {
    int kontenjan;
    int bilet;
    Konser()
        : bilet(yaz("Konser: bilet", 100)),
          kontenjan(yaz("Konser: kontenjan", 500)),
          Etkinlik() {
        std::cout << "Konser: yapıcı gövdesi\n";
    }
};

int main() {
    Konser k;
    std::cout << k.kontenjan << " kişi, " << k.bilet << " bilet\n";
}
```

```text
Etkinlik: üye başlatıcısı
Etkinlik: yapıcı gövdesi
Konser: kontenjan
Konser: bilet
Konser: yapıcı gövdesi
500 kişi, 100 bilet
```

Listede `bilet` ilk, `Etkinlik()` son sırada yazıldı, ama çalışma sırası başka oldu. cppreference sırayı şöyle verir: sanal taban sınıflar, doğrudan taban sınıflar soldan sağa, statik olmayan üyeler sınıftaki **bildirim** sırasıyla, en son yapıcı gövdesi. Gerekçesi de aynı sayfada: Sıra her yapıcının listesine bağlı olsaydı, yıkıcı nesneyi kurulduğu sıranın tersiyle yıkamazdı. `clang++ -std=c++20 -Wall` bu programda uyarır: `warning: initializer order does not match the declaration order [-Wreorder-ctor]`. Uyarı `-Wall` ya da `-Wreorder` ile açılır; bayrak vermezseniz derleyici sessiz kalır. Sıranın önemli olduğu durum, bir üyenin başlatıcısının başka bir üyeyi okumasıdır: `kontenjan(bilet * 5)` henüz başlatılmamış `bilet`'i okurdu. Bu tanımsız davranıştır (**undefined behavior**), bu yüzden çıktısı gösterilmiyor. Üye başlatıcı listesini her zaman bildirim sırasıyla yazın.

## Kurulum sırasında sanal çağrılar

Taban sınıfın yapıcısı sanal bir metodu çağırırsa, C#'ta türetilmiş sınıfın ezen metodu, gövdesi henüz çalışmamış bir nesne üzerinde çalışır; bu [Nesne başlatma](../02-core-concepts/object-initialization#yapıcıda-sanal-metot-cagırmak) sayfasında bir `NullReferenceException` ile gösterildi. Aynı durumu, alan başlatıcısıyla 3 değerini alan bir `deneme` alanıyla Java'da deneyelim:

```java
public class SanalCagri {
    public static void main(String[] args) {
        Bildirim b = new EpostaBildirimi("ayse@ornek.com");
        System.out.println("Kurulduktan sonra: " + b.ozet());
    }
}

class Bildirim {
    Bildirim() { System.out.println("Kurulurken: " + ozet()); }
    String ozet() { return "genel bildirim"; }
}

class EpostaBildirimi extends Bildirim {
    private final String alici;
    private int deneme = 3;
    EpostaBildirimi(String alici) { this.alici = alici; }
    @Override String ozet() { return "e-posta, alıcı " + alici + ", deneme " + deneme; }
}
```

```text
Kurulurken: e-posta, alıcı null, deneme 0
Kurulduktan sonra: e-posta, alıcı ayse@ornek.com, deneme 3
```

Java ezen metodu çalıştırdı ve `deneme` bile 0'dı: Java'da alan başlatıcıları taban yapıcıdan sonra çalıştığı için türetilmiş sınıfın hiçbir alanı hazır değildi. JLS §12.5 bunu açıkça yazar: C++'tan farklı olarak Java, kurulum sırasında metot seçimi için ayrı kurallar koymaz; ezilen metotlar, nesne tam başlatılmadan da çağrılır. Aynı sınıfların C# karşılığı ise `Kurulurken: e-posta, alıcı null, deneme 3` yazdı, çünkü C#'ta alan başlatıcısı taban yapıcıdan önce çalışmıştı. JDK 25'teki esnek yapıcı gövdeleriyle (JEP 513) bir alanı `super()`'dan önce atayabilirsiniz; Oracle'ın belgesindeki örnekte ezen metot böylece atanmış değeri görür. C++'ta sonuç bambaşkadır:

```cpp
#include <iostream>
#include <string>

struct Bildirim {
    Bildirim() { std::cout << "Kurulurken: " << ozet() << "\n"; }
    virtual ~Bildirim() = default;
    virtual std::string ozet() const { return "genel bildirim"; }
};

struct EpostaBildirimi : Bildirim {
    std::string alici;
    int deneme = 3;
    explicit EpostaBildirimi(std::string a) : alici(a) {}
    std::string ozet() const override { return "e-posta, alıcı " + alici + ", deneme " + std::to_string(deneme); }
};

int main() {
    EpostaBildirimi e("ayse@ornek.com");
    Bildirim& b = e;
    std::cout << "Kurulduktan sonra: " << b.ozet() << "\n";
}
```

```text
Kurulurken: genel bildirim
Kurulduktan sonra: e-posta, alıcı ayse@ornek.com, deneme 3
```

C++ taban sınıfın kendi `ozet`'ini çalıştırdı. cppreference'ın ifadesiyle yapıcıdan çağrılan sanal fonksiyon, yapıcının kendi sınıfındaki son ezen fonksiyondur; kurulum sırasında daha türetilmiş sınıflar henüz yoktur. Bu, yarım nesneye dokunmayı engeller, ama yazan kişi `EpostaBildirimi`'nin metodunun çalışacağını sanıyorsa yine yanılır. C#'ta bu hatayı **CA2214** ("Do not call overridable methods in constructors") kuralı yakalar. Belgesine göre kural .NET 10 ve .NET 11'de varsayılan olarak kapalıdır ve uyarısı bastırılmamalıdır; yapıcı, sanal çağrı kalmayacak biçimde yeniden tasarlanmalıdır. Yukarıdaki sınıfların C# karşılığını `#:property AnalysisMode=All` ile derlediğimizde taban yapıcının satırı için `warning CA2214: Do not call overridable methods in constructors` uyarısı geldi.

<OopConstructorExecutionOrderLanguagesDiagram />

::: warning Taban yapıcıdan ezilebilir bir metot çağırmayın
C# ve Java'da ezen metot yarım bir nesne görür, C++'ta hiç çalışmaz; iki durumda da yazanın beklediği olmaz. Kotlin belgesi de taban sınıfın yapıcılarında, özellik başlatıcılarında ve `init` bloklarında `open` üyeler kullanılmamasını önerir. Taban sınıfın türetilmiş sınıftan bir bilgiye ihtiyacı varsa, onu yapıcı parametresi olarak isteyin ve türetilmiş sınıf `: base(...)` ile versin.
:::

## Kurulumun ortasında istisna

Yapıcı bir istisna fırlatırsa `new` hiçbir referans döndürmez. Ama nesnenin belleği yapıcı başlamadan ayrılmıştı. C#'ta o yarım nesnenin bir sonlandırıcısı (**finalizer**) varsa ne olur?

```csharp
RaporOlustur();
GC.Collect();
GC.WaitForPendingFinalizers();
Console.WriteLine("Program bitiyor");

static void RaporOlustur()
{
    try { var rapor = new RaporYazici("aylik.txt", sayfaBoyu: 0); }
    catch (ArgumentOutOfRangeException hata) { Console.WriteLine($"Yakalandı: {hata.ParamName} geçersiz"); }
}

class RaporYazici
{
    private readonly string _dosyaAdi;
    private readonly char[]? _tampon;

    public RaporYazici(string dosyaAdi, int sayfaBoyu)
    {
        _dosyaAdi = dosyaAdi;
        Console.WriteLine("Yapıcı başladı");
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(sayfaBoyu);
        _tampon = new char[sayfaBoyu];
        Console.WriteLine("Yapıcı bitti");
    }

    ~RaporYazici() => Console.WriteLine($"Sonlandırıcı: {_dosyaAdi}, tampon {(_tampon is null ? "null" : "hazır")}");
}
```

```text
Yapıcı başladı
Yakalandı: sayfaBoyu geçersiz
Sonlandırıcı: aylik.txt, tampon null
Program bitiyor
```

"Yapıcı bitti" hiç yazılmadı, ama sonlandırıcı yine de çalıştı ve yarım nesneyi gördü: `_dosyaAdi` atanmış, `_tampon` `null`. Joe Duffy'nin 2010 tarihli yazısı bunu bir kural olarak koyar: C#'ta sonlandırıcılar, yapıcı tamamen, yarıda ya da hiç çalışmamış olsa da çalışır; bu yüzden yarım kurulmuş nesnelere (**partially constructed object**) dayanıklı olmalıdırlar. `GC.Collect()` ve `GC.WaitForPendingFinalizers()` yalnızca gösteri içindir ([Yıkıcı metot](../02-core-concepts/destructor#sonlandırıcılar)); sonlandırıcının ne zaman çalışacağı belli değildir. Nesneyi ayrı bir metotta oluşturduk ki çöp toplayıcı çalıştığında ona referans kalmasın: Aynı kodu doğrudan üst düzey deyimlere yazdığımızda bu makinede sonlandırıcı çalışmadı.

::: warning Sonlandırıcı yarım bir nesneyle karşılaşabilir
Sonlandırıcıda bir alanın yapıcıda atandığını varsaymayın. `_tampon.Length` yazsaydınız sonlandırıcı `NullReferenceException` fırlatırdı; `Object.Finalize` belgesine göre sonlandırıcıdan çıkan bir istisna, varsayılan ayarlarla bütün süreci sonlandırır. Sonlandırıcıda her alanı `null`'a karşı denetleyin.
:::

C++ burada farklı bir söz verir. Bir rapor, taban sınıfı ve dört üyesiyle kurulurken üçüncü üye istisna fırlatsın:

```cpp
#include <iostream>
#include <stdexcept>
#include <string>

struct Parca {
    std::string ad;
    Parca(std::string a, bool patla = false) : ad(a) {
        if (patla) throw std::runtime_error(ad + " kurulamadı");
        std::cout << "  " << ad << " kuruldu\n";
    }
    ~Parca() { std::cout << "  " << ad << " yıkıldı\n"; }
};

struct Belge {
    Belge() { std::cout << "  Belge (taban) kuruldu\n"; }
    ~Belge() { std::cout << "  Belge (taban) yıkıldı\n"; }
};

struct Rapor : Belge {
    Parca baslik{"baslik"}, govde{"govde"}, dipnot{"dipnot", true}, ek{"ek"};
    ~Rapor() { std::cout << "  Rapor yıkıldı\n"; }
};

int main() {
    try { Rapor r; }
    catch (const std::exception& hata) { std::cout << "Yakalandı: " << hata.what() << "\n"; }
}
```

```text
  Belge (taban) kuruldu
  baslik kuruldu
  govde kuruldu
  govde yıkıldı
  baslik yıkıldı
  Belge (taban) yıkıldı
Yakalandı: dipnot kurulamadı
```

cppreference'a göre bir yapıcıdan istisna çıktığında, tam kurulmuş bütün üyelerin ve taban sınıfların yıkıcıları, yapıcılarının bitiş sırasının tersiyle çağrılır. `govde`, `baslik` ve `Belge` ters sırayla yıkıldı; `ek` hiç kurulmadığı için yıkılmadı. `~Rapor()` ise hiç çalışmadı, çünkü `Rapor`'un kendisi tam kurulmadı. C++'ta kaynakları, kendi yıkıcısı olan üyelere emanet etmenin bir nedeni budur: Yapıcı yarıda kalsa da kurulmuş her parça kendi temizliğini yapar. Bu yaklaşım Nesne Yaşam Döngüsü ve Bellek Yönetimi bölümünde ele alınacak.

<OopConstructorExecutionOrderFailureDiagram />

## `this`'in erken sızması

Bir yapıcı `this`'i bir statik listeye ekler ya da bir olayla duyurursa, başka bir kod nesneyi kurulumu bitmeden görür. Buna `this`'in sızması (**this escape**) denir. Tek iş parçacığıyla bile sorun çıkar:

```csharp
Sensor.Eklendi += sensor => Console.WriteLine($"Panel: yeni sensör {sensor}");

var salon = new SicaklikSensoru("Salon", esik: 28);
try { var mutfak = new SicaklikSensoru("Mutfak", esik: -5); }
catch (ArgumentOutOfRangeException) { Console.WriteLine("Mutfak sensörü oluşturulamadı"); }

Console.WriteLine($"Kayıtlı sensör sayısı: {Sensor.Hepsi.Count}");
foreach (var sensor in Sensor.Hepsi)
    Console.WriteLine($"  {sensor}");

class Sensor
{
    public static readonly List<Sensor> Hepsi = [];
    public static event Action<Sensor>? Eklendi;

    protected Sensor(string ad)
    {
        Ad = ad;
        Hepsi.Add(this);
        Eklendi?.Invoke(this);
    }
    public string Ad { get; }
    public override string ToString() => Ad;
}

class SicaklikSensoru : Sensor
{
    private readonly int _esik;

    public SicaklikSensoru(string ad, int esik) : base(ad)
    {
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(esik);
        _esik = esik;
    }

    public override string ToString() => $"{Ad} (eşik {_esik} °C)";
}
```

```text
Panel: yeni sensör Salon (eşik 0 °C)
Panel: yeni sensör Mutfak (eşik 0 °C)
Mutfak sensörü oluşturulamadı
Kayıtlı sensör sayısı: 2
  Salon (eşik 28 °C)
  Mutfak (eşik 0 °C)
```

İki ayrı hata var. Birincisi, panel yarım nesneleri gördü: Olay taban yapıcının içinden tetiklendi, `SicaklikSensoru`'nun gövdesi henüz çalışmamıştı ve panel iki sensörü de "eşik 0" diye gösterdi. İkincisi, hiç oluşmayan bir nesne listede kaldı: Mutfak sensörünün yapıcısı istisna fırlattı ve `new` bir referans döndürmedi, ama nesne kendini listeye çoktan eklemişti. Listede artık programın geri kalanına göre hiç var olmamış bir sensör duruyor. Bütün kod çözümleme kuralları açıkken bile CA2214 bu programda uyarı vermedi: Yapıcı sanal bir metodu doğrudan çağırmıyor, `ToString`'i olay işleyicisi çağırıyor. Java 21'in derleyicisinde ise bu durum için bir uyarı vardır: `javac -Xlint:this-escape`, belgesine göre yapıcının `this`'i alt sınıf başlatılmadan önce sızdırmasına karşı uyarır (`warning: [this-escape] possible 'this' escape before subclass is fully initialized`).

Çözüm, kaydı kurulumdan sonraya taşımaktır. Yapıcı yalnızca nesneyi kursun; kaydı bir fabrika metodu ([Statik metotlar](../03-class-structure/static-methods#fabrika-metotları)) yapsın. `Sensor`'un yapıcısını `protected Sensor(string ad) => Ad = ad;` biçimine indirip şu metodu ekleyelim ve nesneleri `Sensor.Kaydet(new SicaklikSensoru(...))` ile oluşturalım:

```csharp
public static T Kaydet<T>(T sensor) where T : Sensor
{
    Hepsi.Add(sensor);
    Eklendi?.Invoke(sensor);
    return sensor;
}
```

`Kaydet`'e yalnızca yapıcısı başarıyla bitmiş nesneler ulaşır. Program artık panelde `Salon (eşik 28 °C)` yazıyor, kayıtlı sensör sayısı da 1: Oluşturulamayan mutfak sensörü listeye hiç girmedi. Birden çok iş parçacığı olan bir programda sızan `this` daha da tehlikelidir, çünkü başka bir iş parçacığı nesneyi kurulumla aynı anda kullanabilir.

## Swift: iki aşamalı başlatma

Swift bu sorunları dilin kuralıyla çözer. Swift kitabına göre sınıf başlatma iki aşamalıdır (**two-phase initialization**): Birinci aşamada her depolanan özelliğe, onu tanımlayan sınıf bir başlangıç değeri verir; ikinci aşamada her sınıf nesneyi özelleştirebilir. Kitabın güvenlik denetimlerine göre bir asıl başlatıcı, kendi sınıfının bütün özelliklerini üst sınıfa devretmeden önce başlatmalıdır; birinci aşama bitmeden örnek metotları çağrılamaz ve `self` bir değer olarak kullanılamaz.

```swift
class Bildirim {
    let kanal: String
    init(kanal: String) {
        self.kanal = kanal
        print("Bildirim.init: 1. aşama bitti")
        print("Kurulurken: \(ozet())")
    }
    func ozet() -> String { "genel bildirim" }
}

class EpostaBildirimi: Bildirim {
    let alici: String
    var deneme = 3
    init(alici: String) {
        self.alici = alici
        print("EpostaBildirimi.init: kendi özellikleri hazır")
        super.init(kanal: "e-posta")
        deneme += 1
        print("EpostaBildirimi.init: 2. aşama")
    }
    override func ozet() -> String { "\(kanal), alıcı \(alici), deneme \(deneme)" }
}

let b: Bildirim = EpostaBildirimi(alici: "ayse@ornek.com")
print("Kurulduktan sonra: \(b.ozet())")
```

```text
EpostaBildirimi.init: kendi özellikleri hazır
Bildirim.init: 1. aşama bitti
Kurulurken: e-posta, alıcı ayse@ornek.com, deneme 3
EpostaBildirimi.init: 2. aşama
Kurulduktan sonra: e-posta, alıcı ayse@ornek.com, deneme 4
```

Sıra C#'ın ve Java'nın tersi: Türetilmiş sınıf kendi özelliklerini `super.init`'ten **önce** atar. Bu yüzden taban sınıfın başlatıcısı ezilen `ozet`'i çağırdığında `alici` ve `deneme` hazırdı. Kuralı çiğnemeyi deneyelim: `alici`'yi `var` yapıp atamayı `super.init`'ten sonraya taşıyalım ve `super.init`'ten önce `print("Erken: \(ozet())")` yazalım. `swift dosya.swift` (Swift 6.4) programı çalıştırmadan reddeder:

```text
error: property 'self.alici' not initialized at super.init call
error: 'self' used in method call 'ozet' before 'super.init' call
```

Swift'te bir nesneye dokunabilen her kod, onun bütün özellikleri başlatıldıktan sonra çalışır.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| tür başlatıcısı | type initializer | Statik alan başlatıcıları ve statik yapıcıdan oluşan, sınıfın ilk kullanımından önce bir kez çalışan kod. |
| örnek başlatıcı bloğu | instance initializer | Java'da alan başlatıcılarıyla birlikte, `super(...)`'dan sonra çalışan `{ ... }` bloğu. |
| üye başlatıcı listesi | member initializer list | C++'ta yapıcı başlığından sonra gelen ve üyeleri başlatan `: a(...), b(...)` kısmı. |
| yarım kurulmuş nesne | partially constructed object | Yapıcısı bitmemiş ya da yarıda kalmış, bazı alanları henüz atanmamış nesne. |
| `this`'in sızması | this escape | Yapıcının `this`'i, kurulum bitmeden başka bir kodun ulaşabileceği bir yere vermesi. |
| iki aşamalı başlatma | two-phase initialization | Swift'te önce bütün özelliklerin başlatıldığı, sonra nesnenin özelleştirildiği başlatma düzeni. |

## Özet

::: tip Özet
- C#'ta `new Turetilmis()` şu sırayla çalışır: türetilmiş sınıfın alan başlatıcıları, taban sınıfın alan başlatıcıları ve gövdesi, türetilmiş sınıfın gövdeleri, en son nesne başlatıcı. Statik başlatıcılar ve statik yapıcılar yalnızca sınıfın ilk kullanımında araya girer.
- Alan başlatıcıları, `this(...)` ile zincirlenmiş yapıcılarda bir kez çalışır: `base(...)` çağıran yapıcıda.
- Java'da önce taban sınıf (statik başlatma da) çalışır; türetilmiş sınıfın alan başlatıcıları taban yapıcıdan sonra gelir.
- C++'ta sıra taban sınıflar, bildirim sırasıyla üyeler ve gövdedir; üye başlatıcı listesinin sırası etkisizdir ve `-Wall` tutarsızlığı uyarır.
- Taban yapıcıdan sanal çağrı C# ve Java'da yarım nesnede ezen metodu, C++'ta taban sürümünü çalıştırır. C#'ta CA2214 bunu yakalar.
- C#'ta yapıcısı yarıda kalan nesnenin sonlandırıcısı yine çalışabilir; C++'ta yalnızca tam kurulmuş üyeler ve tabanlar ters sırayla yıkılır.
- `this`'i yapıcıda dışarı vermek, yarım ya da hiç oluşmamış nesneleri başka kodlara gösterir; kaydı kurulumdan sonraya taşıyın. Swift'in iki aşamalı başlatması bu sorunları derleme anında önler.
:::

## Kaynaklar

- [Microsoft Learn: C# language specification, Classes](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/classes)
- [Microsoft Learn: CA2214, Do not call overridable methods in constructors](https://learn.microsoft.com/en-us/dotnet/fundamentals/code-analysis/quality-rules/ca2214)
- [Microsoft Learn: Object.Finalize Method](https://learn.microsoft.com/en-us/dotnet/api/system.object.finalize)
- [Joe Duffy: On partially-constructed objects (2010)](https://joeduffyblog.com/2010/06/27/on-partiallyconstructed-objects)
- [Java Language Specification, Java SE 21: Chapter 12, Execution](https://docs.oracle.com/javase/specs/jls/se21/html/jls-12.html)
- [Oracle: Java SE 25, Flexible Constructor Bodies](https://docs.oracle.com/en/java/javase/25/language/flexible-constructor-bodies.html)
- [Oracle: The javac Command (JDK 21)](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html)
- [cppreference: Constructors and member initializer lists](https://en.cppreference.com/w/cpp/language/initializer_list.html)
- [cppreference: virtual function specifier](https://en.cppreference.com/w/cpp/language/virtual.html)
- [cppreference: Throwing exceptions](https://en.cppreference.com/w/cpp/language/throw.html)
- [Kotlin docs: Inheritance](https://kotlinlang.org/docs/inheritance.html)
- [The Swift Programming Language: Initialization (kaynak dosyası)](https://raw.githubusercontent.com/swiftlang/swift-book/main/TSPL.docc/LanguageGuide/Initialization.md)
