---
title: Kopyalama yapıcısı (Copy Constructor)
description: C++'ta örtük kopyalama yapıcısı ve çağrıldığı yerler, kopya atlama, ham işaretçiyle iki kez silme, üç, beş ve sıfır kuralları, = delete ve nesne dilimleme; C#'ta elle yazılan kopyalama yapıcısı, kayıtların kopyalama yapıcısı ve with, kalıtımda kopyalama, Java ve Python.
---

# Kopyalama yapıcısı (Copy Constructor)

Kopyalama yapıcısı (**copy constructor**), aynı türden bir nesneyi parametre olarak alıp onun değerleriyle yeni bir nesne kuran yapıcıdır. C++'ta derleyici her sınıfa kendiliğinden bir kopyalama yapıcısı yazar ve dil onu siz fark etmeden pek çok yerde çağırır. C#'ta ise sınıflar için böyle bir yapıcı yoktur; yalnızca kayıtlar (`record`) derleyiciden bir tane alır.

[Nesne kopyalama](../04-object-structure/object-cloning) sayfası kopyalama yapıcısını C#'ın kopyalama araçlarından biri olarak tanıttı. Bu sayfa yapıcının kendisine bakar: Ne zaman çağrılır, derleyici onu nasıl yazar, nerede yanlış kopyalar ve kalıtımda neyi kaybeder?

::: info Bu konuda
- C++: örtük kopyalama yapıcısı ve çağrıldığı yerler
- Kopya atlama (copy elision) ve C++17'nin garantisi
- Ham işaretçi ve iki kez silme; üç, beş ve sıfır kuralları; `= delete`
- Nesne dilimleme (object slicing)
- C#: kopyalama yapıcısını elle yazmak
- Kayıtların kopyalama yapıcısı ve `with`
- Kalıtımda kopyalama; Java ve Python
:::

## C++: derleyicinin yazdığı kopyalama yapıcısı

C#'ta bir sınıf değişkenini başka bir değişkene atamak yalnızca referansı kopyalar ([Nesne kopyalama](../04-object-structure/object-cloning#atama-kopya-degildir)). C++'ta nesneler varsayılan olarak değerdir: `Nokta b = a;` ikinci bir nesne kurar ve onu kopyalama yapıcısı kurar. Yapıcının biçimi `T(const T& kaynak)`'tır: Kaynağı referansla alır, `const` sayesinde de onu değiştirmez.

cppreference'a göre siz yazmazsanız derleyici her sınıfa örtük (**implicit**) bir kopyalama yapıcısı bildirir. Bu yapıcı taban sınıfları ve üyeleri tanımlandıkları sırayla, tek tek kopyalar (**memberwise copy**). Aşağıda yapıcıları yalnızca hangisinin ne zaman çalıştığını yazdırmak için kendimiz yazdık:

```cpp
#include <iostream>

struct Nokta {
    int x, y;

    Nokta(int x, int y) : x(x), y(y) { std::cout << "   yapıcı\n"; }
    Nokta(const Nokta& k) : x(k.x), y(k.y) { std::cout << "   kopyalama yapıcısı\n"; }

    Nokta& operator=(const Nokta& k) {
        std::cout << "   kopyalama ataması\n";
        x = k.x, y = k.y;
        return *this;
    }
};

void yazdir(Nokta n) { std::cout << "   yazdir: " << n.x << ", " << n.y << "\n"; }

Nokta uret() { return Nokta(7, 8); }

Nokta uretAdli() {
    Nokta n(5, 6);
    return n;
}

int main() {
    std::cout << "1) Nokta a(1, 2);\n";
    Nokta a(1, 2);
    std::cout << "2) Nokta b = a;\n";
    Nokta b = a;
    std::cout << "3) yazdir(a);\n";
    yazdir(a);
    std::cout << "4) b = a;\n";
    b = a;
    std::cout << "5) Nokta c = uret();\n";
    Nokta c = uret();
    std::cout << "6) Nokta d = uretAdli();\n";
    Nokta d = uretAdli();
    std::cout << "toplam x: " << a.x + b.x + c.x + d.x << "\n";
}
```

```text
1) Nokta a(1, 2);
   yapıcı
2) Nokta b = a;
   kopyalama yapıcısı
3) yazdir(a);
   kopyalama yapıcısı
   yazdir: 1, 2
4) b = a;
   kopyalama ataması
5) Nokta c = uret();
   yapıcı
6) Nokta d = uretAdli();
   yapıcı
toplam x: 14
```

Program Apple clang 21 ile `clang++ -std=c++20 kopya.cpp -o kopya` komutuyla derlendi. Satırlar, kopyalama yapıcısının çağrıldığı yerleri gösteriyor:

- **2: başlatma.** `Nokta b = a;` (ya da `Nokta b(a);`) yeni bir nesneyi var olan bir nesneden kurar.
- **3: değerle geçirme.** `yazdir` parametresini değer olarak alıyor. Fonksiyona girerken `n` adlı yeni bir nesne kurulur, kaynağı `a`'dır.
- **4: atama yapıcı değildir.** `b` zaten vardı. Var olan bir nesnenin üzerine yazmak kopyalama ataması (**copy assignment**) operatörünün işidir.
- **5 ve 6: dönüş.** İki fonksiyon da bir `Nokta` döndürdü, ama hiç kopya yapılmadı. Nedeni bir sonraki bölümde.

C#'ta bu satırların hiçbiri bir yapıcı çağırmaz. Bir sınıf nesnesini atamak, metoda vermek ya da döndürmek yalnızca referansı taşır; bir `struct`'ta ise alanlar kopyalanır ve araya hiçbir kod giremez.

## Kopya atlama (Copy Elision)

5 ve 6 numaralı satırlarda derleyici dönüş değerini doğrudan çağıranın değişkeninin yerinde kurdu. Buna kopya atlama (**copy elision**) denir. cppreference iki durumu ayırır:

- **C++17'den beri zorunlu.** Bir fonksiyon `return Nokta(7, 8);` gibi adsız, geçici bir değer (**prvalue**) döndürüyorsa ya da bir değişken böyle bir değerle başlatılıyorsa, nesne doğrudan son yerinde kurulur. Sözdizimi bir kopya gibi görünse bile kopya yoktur.
- **İzinli ama zorunlu değil.** `return n;` gibi adı olan yerel bir nesneyi döndürürken kopyayı atlamaya adlandırılmış dönüş değeri iyileştirmesi (**named return value optimization**, NRVO) denir. Derleyici bunu yapabilir, ama zorunda değildir.

Clang'ın kopya atlamayı kapatan `-fno-elide-constructors` seçeneğiyle programı yeniden derleyip 5 ve 6 numaralı adımlardaki "kopyalama yapıcısı" satırlarını saydık:

| Derleme | `uret()` (geçici değer) | `uretAdli()` (adı olan nesne) |
| --- | --- | --- |
| `-std=c++20` | 0 kopya | 0 kopya |
| `-std=c++20 -fno-elide-constructors` | 0 kopya | 1 kopya |
| `-std=c++14 -fno-elide-constructors` | 2 kopya | 2 kopya |

C++20'de seçenek yalnızca NRVO'yu kapatabildi; geçici değerdeki atlama dilin kuralıdır. C++14'te geçici değer önce dönüş değerine, oradan değişkene kopyalandı.

::: warning Kopyalama yapıcısına yan etki koymayın
cppreference'ın notuna göre kopya atlama, programın gözlemlenebilir davranışını değiştirmesine izin verilen az sayıdaki iyileştirmeden biridir ve bazı derleyiciler (örneğin hata ayıklama derlemelerinde) izin verilen her yerde atlama yapmaz. Kopyalama yapıcısının yan etkilerine güvenen bir program bu yüzden taşınabilir değildir. Yukarıdaki yazdırmalar yalnızca gözlem içindi; gerçek bir kopyalama yapıcısı yalnızca kopyalamalıdır.
:::

## Ham işaretçi: iki kez silme

Derleyicinin yazdığı kopyalama yapıcısı her üyeyi kendi kuralıyla kopyalar. `std::string` gibi bir üye kendi kopyalama yapıcısıyla metnin kopyasını alır. Ham bir işaretçinin (**raw pointer**) kopyası ise yalnızca adresin kopyasıdır. Sınıf o adresteki belleğin sahibiyse sorun büyür:

```cpp
#include <iostream>

class Tampon {
public:
    explicit Tampon(int boyut) : veri_(new int[boyut]()) {}

    ~Tampon() {
        std::cout << "siliniyor: " << veri_ << std::endl;
        delete[] veri_;
    }

    int& operator[](int i) { return veri_[i]; }

private:
    int* veri_;
};

int main() {
    Tampon a(4);
    Tampon b = a;
    b[0] = 42;
    std::cout << "a[0] = " << a[0] << std::endl;
}
```

Programı bellek hatalarını yakalayan AddressSanitizer ile (`clang++ -std=c++20 -g -fsanitize=address`) derleyip çalıştırdık. Çıktının ve raporun ilk satırları:

```text
a[0] = 42
siliniyor: 0x602000000950
siliniyor: 0x602000000950
=================================================================
==95401==ERROR: AddressSanitizer: attempting double-free on 0x602000000950 in thread T0:
    #0 0x0001028a8644 in _ZdaPv+0x74 (libclang_rt.asan_osx_dynamic.dylib:arm64e+0x50644)
    #1 0x0001020c5018 in Tampon::~Tampon() tampon.cpp:9
```

Adresler ve süreç numarası her çalıştırmada değişir. `Tampon b = a;` satırında örtük kopyalama yapıcısı `veri_` işaretçisini kopyaladı ve iki nesne aynı diziyi gösterdi; `b[0] = 42` atamasını `a` da gördü. `main` bitince iki yıkıcı da aynı adresi sildi: iki kez silme (**double free**). C++'ta bu tanımsız davranıştır (**undefined behavior**): Dil sonucun ne olacağını söylemez. AddressSanitizer olmadan derlenen program bu makinede (macOS) aynı üç satırı yazdıktan sonra 133 çıkış koduyla çöktü; başka bir sistemde sessizce devam edip belleği bozabilirdi.

Bu, [Sığ kopya](../04-object-structure/shallow-copy) sayfasındaki paylaşımın C++'taki hali, ama daha tehlikelisi: C#'ta paylaşılan liste en fazla beklenmedik biçimde değişir; C++'ta paylaşılan bellek iki kez geri verilir. Yıkıcının ne zaman çalıştığı [Yıkıcı metot](../02-core-concepts/destructor#klasik-yıkıcı-c) sayfasında anlatıldı.

<OopCopyConstructorDoubleDeleteDiagram />

## Üç, beş ve sıfır kuralları

cppreference bu hataya karşı üç kural sayar.

**Üç kuralı (Rule of Three).** Bir sınıf kendi yıkıcısına, kopyalama yapıcısına ya da kopyalama atamasına ihtiyaç duyuyorsa, neredeyse kesinlikle üçüne birden ihtiyaç duyar. `Tampon` belleği yıkıcıda geri veriyorsa kopyalarken de yeni bellek ayırmalıdır:

```cpp
Tampon(const Tampon& kaynak) : boyut_(kaynak.boyut_), veri_(new int[kaynak.boyut_]) {
    std::copy(kaynak.veri_, kaynak.veri_ + boyut_, veri_);
}
```

Sınıfa bir `boyut_` alanı, bu yapıcıyı ve aynı işi var olan nesne için yapan bir `operator=` ekledik. `Tampon b = a; b[0] = 42; Tampon c(2); c = a;` satırları AddressSanitizer altında hatasız çalıştı ve `a[0] = 0, b[0] = 42, c[0] = 0` yazdı: Her nesnenin kendi dizisi var.

**Beş kuralı (Rule of Five).** C++11 taşıma yapıcısını (**move constructor**) getirdi. `T(T&& kaynak)` biçimindeki bu yapıcı, birazdan yok olacak geçici bir nesnenin kaynaklarını kopyalamak yerine devralır: `Tampon`'da diziyi kopyalamaz, işaretçiyi alıp kaynağınkini boşaltır. cppreference'a göre kullanıcının yazdığı bir yıkıcı, kopyalama yapıcısı ya da kopyalama ataması, taşıma yapıcısının ve taşıma atamasının örtük olarak üretilmesini engeller; yukarıdaki `Nokta` da bu yüzden `-fno-elide-constructors` altında kopyalama yapıcısını çağırdı. Taşımayı da isteyen bir sınıf beş üyenin hepsini yazar. Taşıma anlamı (**move semantics**) Nesne Yaşam Döngüsü ve Bellek Yönetimi bölümünde ele alınacak.

**Sıfır kuralı (Rule of Zero).** En iyisi hiçbirini yazmamaktır. cppreference'a göre özel yıkıcısı ya da kopyalama ve taşıma üyeleri olan sınıflar yalnızca sahiplikle uğraşmalı, öteki sınıfların bunlardan hiçbiri olmamalıdır. Belleği `std::vector`'e veren `Tampon`'un hiçbir özel üyesi yok:

```cpp
class Tampon {
public:
    explicit Tampon(int boyut) : veri_(boyut) {}
    int& operator[](int i) { return veri_[i]; }

private:
    std::vector<int> veri_;
};
```

İlk programdaki `main` bu sınıfla (`<vector>` başlığı eklenerek) `a[0] = 0` yazdı ve AddressSanitizer altında hatasız bitti. Örtük kopyalama yapıcısı yine üye üye kopyaladı, ama bu kez tek üye bir `std::vector` ve vektörün kendi kopyalama yapıcısı elemanları kopyalıyor.

### `= delete`: kopyalanamayan türler

Bazı nesneler hiç kopyalanmamalıdır: Açık bir dosyayı temsil eden nesnenin kopyası aynı dosyayı iki kez kapatmaya çalışır. C++11'den beri bir üyeyi `= delete` ile silebilirsiniz; onu çağıran kod derlenmez:

```cpp
#include <cstdio>
#include <memory>

class Dosya {
public:
    explicit Dosya(const char* ad) : tutamac_(std::fopen(ad, "w")) {}
    ~Dosya() { if (tutamac_) std::fclose(tutamac_); }

    Dosya(const Dosya&) = delete;
    Dosya& operator=(const Dosya&) = delete;

private:
    std::FILE* tutamac_;
};

struct Rapor {
    std::unique_ptr<int[]> veri = std::make_unique<int[]>(4);
};

int main() {
    Dosya a("gunluk.txt");
    Dosya b = a;

    Rapor r1;
    Rapor r2 = r1;
}
```

```text
error: call to deleted constructor of 'Dosya'
note: 'Dosya' has been explicitly marked deleted here
error: call to implicitly-deleted copy constructor of 'Rapor'
note: copy constructor of 'Rapor' is implicitly deleted because field 'veri' has a deleted copy constructor
note: copy constructor is implicitly deleted because 'unique_ptr<int[]>' has a user-declared move constructor
```

İlk hata beklenen sonuçtur. İkincisi daha ilginç: `Rapor`'da hiçbir şeyi silmedik. Ama tek üyesi olan `std::unique_ptr` kopyalanamaz bir sahiplik türüdür: Son nottaki gibi bir taşıma yapıcısı bildirdiği için kendi kopyalama yapıcısı silinmiştir. cppreference'ın kuralına göre böyle bir üyesi olan sınıfın örtük kopyalama yapıcısı da silinmiş sayılır. Üyeleri doğru seçerseniz sınıfın kopyalanıp kopyalanamayacağı da kendiliğinden doğru çıkar.

::: tip Akılda tutun
C++'ta her sınıf, siz yazmasanız da üye üye kopyalayan bir kopyalama yapıcısıyla gelir. Ham bir kaynağa sahipseniz üç (ya da beş) üyeyi birlikte yazın ya da `= delete` ile kopyalamayı kapatın. Daha iyisi, kaynağı `std::vector` ya da `std::unique_ptr` gibi bir türe verip hiçbirini yazmamaktır.
:::

## Nesne dilimleme (Object Slicing)

Kopyalama yapıcısı yalnızca kendi sınıfının üyelerini bilir. Türetilmiş bir nesneyi taban sınıf türündeki bir değere kopyaladığınızda taban sınıfın kopyalama yapıcısı çalışır ve türetilmiş kısım kesilip atılır. Buna nesne dilimleme (**object slicing**) denir:

```cpp
#include <iostream>
#include <string>

class Sekil {
public:
    explicit Sekil(std::string renk) : renk_(std::move(renk)) {}
    Sekil(const Sekil& kaynak) : renk_(kaynak.renk_) { std::cout << "  Sekil kopyalama yapıcısı\n"; }
    virtual ~Sekil() = default;

    virtual std::string Tanim() const { return "şekil, " + renk_; }

protected:
    std::string renk_;
};

class Daire : public Sekil {
public:
    Daire(std::string renk, double yaricap) : Sekil(std::move(renk)), yaricap_(yaricap) {}

    std::string Tanim() const override { return "daire, " + renk_ + ", r = " + std::to_string(yaricap_); }

private:
    double yaricap_;
};

void yazdir(const Sekil& s) { std::cout << "  referans: " << s.Tanim() << "\n"; }

int main() {
    Daire daire("mavi", 2.5);

    std::cout << "Sekil kopya = daire;\n";
    Sekil kopya = daire;
    std::cout << "  kopya   : " << kopya.Tanim() << "\n";

    std::cout << "yazdir(daire);\n";
    yazdir(daire);
}
```

```text
Sekil kopya = daire;
  Sekil kopyalama yapıcısı
  kopya   : şekil, mavi
yazdir(daire);
  referans: daire, mavi, r = 2.500000
```

`Sekil kopya = daire;` satırında `Sekil`'in kopyalama yapıcısı çalıştı ve yalnızca `renk_`'i kopyaladı; yeni nesnede `yaricap_` için yer bile yok. Kopya tam bir `Sekil` olduğu için `Tanim()` sanal olsa da `Sekil`'in sürümü çalıştı. Değerle parametre alan bir fonksiyon da aynı dilimlemeyi yapar. Referansla alan `yazdir` ise hiç kopya yapmadı ve gerçek `Daire`'yi gördü. cppreference'ın kural sayfası bu yüzden C++ Core Guidelines'ın C.67 kuralını anar: Çok biçimli kullanılan bir sınıf herkese açık kopyalamayı ve taşımayı kapatmalıdır.

<OopCopyConstructorSlicingDiagram />

## C#: kopyalama yapıcısını siz yazarsınız

Microsoft'un "How to write a copy constructor" belgesi durumu tek cümleyle özetler: Kayıtlar nesneler için bir kopyalama yapıcısı sağlar, sınıflar için ise onu kendiniz yazarsınız. Hiç yapıcısı olmayan bir `Nokta` sınıfında `new Nokta(a)` yazmak derlenmez: `error CS1729: 'Nokta' does not contain a constructor that takes 1 arguments`. C#'ta kopyalama yapıcısı sıradan bir yapıcıdır; dil onu hiçbir zaman kendiliğinden çağırmaz. Kullanımı [Nesne kopyalama](../04-object-structure/object-cloning#kalıtımda-kopyalama) ve [Derin kopya](../04-object-structure/deep-copy#elle-derin-kopya) sayfalarında gösterildi. Burada yapıcının içine bakalım:

```csharp
var asil = new Hesap("Ayşe", 100);
asil.ParaYatir(50);

var kopya = new Hesap(asil);
kopya.ParaYatir(25);

Console.WriteLine(asil);
Console.WriteLine(kopya);

class Hesap
{
    private static int _sayac;

    private readonly int _no;
    private readonly string _sahip;
    private decimal _bakiye;
    private readonly List<decimal> _hareketler = [];

    public Hesap(string sahip, decimal acilisBakiyesi)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(sahip);
        ArgumentOutOfRangeException.ThrowIfNegative(acilisBakiyesi);
        _no = ++_sayac;
        _sahip = sahip;
        _bakiye = acilisBakiyesi;
    }

    public Hesap(Hesap kaynak) : this(kaynak._sahip, kaynak._bakiye)
    {
        _hareketler.AddRange(kaynak._hareketler);
    }

    public void ParaYatir(decimal tutar)
    {
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(tutar);
        _bakiye += tutar;
        _hareketler.Add(tutar);
    }

    public override string ToString() => $"#{_no} {_sahip}: {_bakiye} TL, hareketler [{string.Join(", ", _hareketler)}]";
}
```

```text
#1 Ayşe: 150 TL, hareketler [50]
#2 Ayşe: 175 TL, hareketler [50, 25]
```

Üç ayrıntı kopyalama yapıcısına özgü:

- **`kaynak._sahip` derlendi.** `_sahip` başka bir nesnenin özel alanı. C#'ta `private` nesneye değil türe göre çalışır: Microsoft'un tanımıyla özel bir üyeye aynı sınıfta yazılmış kod erişebilir. Kopyalama yapıcısı bu sayede dışarıya açık olmayan durumu da kopyalar.
- **`: this(...)` doğrulamayı ve numarayı yeniden kullandı.** Kopya asıl yapıcıdan geçtiği için yeni bir numara (#2) aldı. `MemberwiseClone` ise yapıcıyı atlar ve numarayı da kopyalar ([Nesne kopyalama](../04-object-structure/object-cloning#memberwiseclone-hazır-sıg-kopya)). Zincirleme [Yapıcı aşırı yükleme ve zincirleme](./constructor-overloading) sayfasında.
- **Hareket listesi kopyalandı.** Kopyaya eklenen 25 asıl hesabın listesine girmedi. Listenin sahibi hesap olduğu için kopya kendi listesini kurdu; bu kararın ölçütleri [Derin kopya](../04-object-structure/deep-copy) sayfasında.

Microsoft'un belgesi bir uyarı da ekler: Bir hiyerarşideki bütün türetilmiş türler için doğru çalışan kopyalama yapıcıları yazmak zor olabilir; sınıfınız `sealed` değilse, derleyicinin ürettiği kopyalama yapıcısından yararlanmak için kayıtlarla bir hiyerarşi kurmayı ciddi olarak düşünün.

## Kayıtların kopyalama yapıcısı

C# 9 (Kasım 2020) ile gelen kayıtlarda `with` ifadesi önce derleyicinin ürettiği `<Clone>$` metodunu, o da kopyalama yapıcısını çağırır; bu düzenek [Nesne kopyalama](../04-object-structure/object-cloning#kayıtlar-with-ifadesinin-arkasında) sayfasında yansımayla gösterildi. C# belirtiminin "Copy and clone members" bölümü (§15.17.4.4) yapıcının kurallarını sayar. İlki erişim düzeyidir: Üretilen yapıcı kayıt `sealed` ise `private`, değilse `protected` olur. Yansıma kullanan bu programın ilk satırı, dosya tabanlı programların yansıma uyarılarını kapatır ([Nesne serileştirme](../04-object-structure/object-serialization#yansıma-kaynak-uretimi-ve-publishaot)):

```csharp
#:property PublishAot=false
using System.Reflection;

foreach (Type tur in new[] { typeof(Nokta), typeof(MuhurluNokta) })
{
    foreach (ConstructorInfo yapici in tur.GetConstructors(BindingFlags.Instance | BindingFlags.NonPublic))
    {
        string erisim = yapici.IsFamily ? "protected" : yapici.IsPrivate ? "private" : "başka";
        Console.WriteLine($"{tur.Name}({yapici.GetParameters()[0].ParameterType.Name} ...): {erisim}");
    }
}

record Nokta(int X, int Y);
sealed record MuhurluNokta(int X, int Y);
```

```text
Nokta(Nokta ...): protected
MuhurluNokta(MuhurluNokta ...): private
```

`BindingFlags.NonPublic` herkese açık olmayan yapıcıları getirdi; iki kaydın da tek gizli yapıcısı kendi türünden parametre alan kopyalama yapıcısı. Mühürlü kayıttan türetilemeyeceği için yapıcı `private` üretildi. Belirtimin öteki kuralları elle yazılan yapıcıyı ilgilendirir:

- **Alan başlatıcıları çalışmaz.** Kopyalama yapıcısı kayıttaki örnek alanı ve özellik başlatıcılarını çalıştırmaz.
- **Erişim düzeyi.** Kayıt `sealed` değilse elle yazılan yapıcı `public` ya da `protected` olmalıdır. `private` yazınca: `error CS8878: A copy constructor 'Nokta.Nokta(Nokta)' must be public or protected because the record is not sealed.`
- **Önce taban.** Yapıcının ilk işi taban kaydın kopyalama yapıcısını çağırmaktır. `RenkliNokta : Nokta` kaydının kopyalama yapıcısında `: base(kaynak)` unutulunca derleyici örtük `base()` çağrısını (`error CS1729: 'Nokta' does not contain a constructor that takes 0 arguments`) ve kuralın kendisini reddetti: `error CS8868: A copy constructor in a record must call a copy constructor of the base, or a parameterless object constructor if the record inherits from object.`

### `with`'i özelleştirmek

Microsoft'un `with` belgesine göre kopyalama yapıcısını kendiniz yazarsanız `with` onu çağırır. [Derin kopya](../04-object-structure/deep-copy#kayıtlarda-kopyalama-yapıcısını-yazmak) sayfası bunu bir listeyi kopyalamak için kullandı. Başka bir ihtiyaç kimliktir: Her belgenin benzersiz bir numarası varsa kopyası da yeni bir numara almalıdır:

```csharp
var taslak = new Belge("Rapor");
var kopya = taslak with { Baslik = "Rapor (kopya)" };
var ayni = taslak with { };

Console.WriteLine(taslak);
Console.WriteLine(kopya);
Console.WriteLine(ayni);

record Belge(string Baslik)
{
    private static int _sayac;

    public int No { get; init; } = ++_sayac;

    protected Belge(Belge kaynak)
    {
        Console.WriteLine($"kopyalama yapıcısı: #{kaynak.No} kopyalanıyor");
        Baslik = kaynak.Baslik;
        No = ++_sayac;
    }
}
```

```text
kopyalama yapıcısı: #1 kopyalanıyor
kopyalama yapıcısı: #1 kopyalanıyor
Belge { Baslik = Rapor, No = 1 }
Belge { Baslik = Rapor (kopya), No = 2 }
Belge { Baslik = Rapor, No = 3 }
```

İki `with` iki kez kopyalama yapıcısına girdi ve kopyalar 2 ve 3 numaralarını aldı. Sayaç tam üç kez arttı: `No`'nun başlatıcısı yalnızca `new` için çalıştı, kopyalarda çalışmadı. Numarayı bu yüzden yapıcının gövdesinde vermek gerekti. Kopyalama yapıcısını silince aynı program iki kopyada da `No = 1` yazdı; derleyicinin yapıcısı numarayı olduğu gibi kopyalar. `with { Baslik = ... }` içindeki değer ise kopyalama yapıcısından **sonra**, `init` erişimcisiyle yazılır. Kayıt yapılarında (`record struct`) bu kapı yoktur: `with` belgesine göre yapı türlerinin kopyalama anlamı özelleştirilemez.

<OopCopyConstructorRecordWithDiagram />

::: warning Elle yazılan kopyalama yapıcısı yeni alanları unutur
Derleyicinin yapıcısı kayda sonradan eklenen her alanı kopyalar; sizin yapıcınız yalnızca yazdığınız atamaları yapar. `record Belge(string Baslik, string Yazar, int Sayfa)` kaydının kopyalama yapıcısında yalnızca `Baslik` atandığında `with { }` kopyası `Belge { Baslik = Rapor, Yazar = , Sayfa = 0 }` oldu. Derleyici yalnızca `Yazar` için uyardı (`warning CS8618: Non-nullable property 'Yazar' must contain a non-null value when exiting constructor.`); `int` türündeki `Sayfa` sessizce 0'a düştü. Kopyalama yapıcısını yalnızca farklı bir davranış gerekiyorsa yazın ve kayda alan eklerken onu da güncelleyin.
:::

## Kalıtım ve kopyalama yapıcısı

Kopyalama yapıcısı sanal değildir: `new Sekil(kaynak)` her zaman bir `Sekil` kurar, kaynak bir `Daire` olsa bile. Yarıçapın bu yüzden kaybolduğu [Nesne kopyalama](../04-object-structure/object-cloning#kalıtımda-kopyalama) sayfasında gösterildi; bu, C++'taki dilimlemenin C#'taki karşılığıdır. Oradaki çözüm, kopyayı nesnenin gerçek türüne ürettiren sanal bir `Kopyala` metoduydu ve `MemberwiseClone`'a dayanıyordu. Aynı metot yapıcıdan da geçebilir:

```csharp
class Daire : Sekil
{
    public double Yaricap { get; }

    public Daire(string renk, double yaricap) : base(renk) => Yaricap = yaricap;

    protected Daire(Daire kaynak) : base(kaynak) => Yaricap = kaynak.Yaricap;

    public override Daire Kopyala() => new Daire(this);
}
```

`Sekil`'de de aynı biçimde `protected Sekil(Sekil kaynak)` ve `public virtual Sekil Kopyala() => new Sekil(this);` var. `Sekil sekil = new Daire("kırmızı", 3);` değişkeni üzerinden alınan `sekil.Kopyala()` bir `Daire` döndürdü ve yarıçapı korudu. Her sınıf yalnızca kendi alanlarını kopyalıyor ve tabanın kopyalama yapıcısını `: base(kaynak)` ile çağırıyor. Yapıcılar `protected` olduğu için dışarıdaki kod dilimleyen bir `new Sekil(daire)` çağrısı yazamaz; kopyanın tek kapısı `Kopyala`'dır. Bu düzen, derleyicinin kayıtlar için ürettiği düzenin aynısıdır: sanal bir klon metodu ve onun çağırdığı, önce tabanınkini çağıran `protected` bir kopyalama yapıcısı. Taban yapıcının çağrılma kuralları [Yapıcı ve kalıtım](./constructor-inheritance) sayfasında.

::: tip Akılda tutun
Kopyalama yapıcısı kendi sınıfını kurar, nesnenin gerçek türünü değil. Türetilebilen bir sınıfta onu `protected` yapın ve dışarıya sanal bir `Kopyala` açın; ya da bunu sizin için yapan kayıtları kullanın.
:::

## Java ve Python

Java'nın da C# gibi kendiliğinden ürettiği bir kopyalama yapıcısı yoktur; nesne değişkenleri referanstır ve atama nesneyi kopyalamaz. Kopyalama yapıcısı Java'da bir dil özelliği değil bir alışkanlıktır: Joshua Bloch'un *Effective Java*'daki önerisi, `Cloneable` ve `clone()` yerine bir kopyalama yapıcısı ya da kopyalama fabrikası sunmaktır ([Nesne kopyalama](../04-object-structure/object-cloning#java-cloneable-ve-clone)). Python'da bir sınıfın tek bir `__init__`'i vardır ve aşırı yükleme olmadığı için ikinci bir "kopyalama" imzası yazılamaz. Kopya `copy` modülüyle alınır, sınıf bunu `__copy__` ile özelleştirir ([Nesne kopyalama](../04-object-structure/object-cloning#python-copy-modulu)).

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| kopyalama yapıcısı | copy constructor | Aynı türden bir nesneyi alıp onun değerleriyle yeni bir nesne kuran yapıcı. |
| kopyalama ataması | copy assignment | C++'ta var olan bir nesnenin üzerine başka bir nesnenin değerlerini yazan `operator=`. |
| üye üye kopya | memberwise copy | Taban sınıfları ve üyeleri tek tek, kendi kopyalama kurallarıyla kopyalamak. |
| kopya atlama | copy elision | Derleyicinin nesneyi doğrudan son yerinde kurup kopyayı hiç yapmaması. |
| adlandırılmış dönüş değeri iyileştirmesi | named return value optimization (NRVO) | Adı olan yerel nesneyi döndürürken yapılan, izinli ama zorunlu olmayan kopya atlama. |
| iki kez silme | double free | Aynı belleğin iki kez geri verilmesi; C++'ta tanımsız davranış. |
| üç / beş / sıfır kuralı | rule of three / five / zero | C++'ta yıkıcı, kopyalama ve taşıma üyelerinin birlikte yazılması ya da hiç yazılmaması kuralları. |
| taşıma yapıcısı | move constructor | Geçici bir nesnenin kaynaklarını kopyalamak yerine devralan C++ yapıcısı (`T(T&&)`). |
| nesne dilimleme | object slicing | Türetilmiş bir nesne taban türde bir değere kopyalanırken türetilmiş kısmın kaybolması. |

## Özet

::: tip Özet
- Kopyalama yapıcısı aynı türden bir nesneden yeni bir nesne kurar. C++'ta derleyici onu yazar ve başlatmada, değerle geçirmede ve dönüşte çağırır; atama ise ayrı bir üyedir (`operator=`).
- C++17'den beri geçici bir değerden başlatmada kopya atlama zorunludur; adı olan nesneyi döndürürken (NRVO) yalnızca izinlidir. Kopyalama yapıcısına yan etki koymayın.
- Örtük kopyalama yapıcısı ham işaretçiyi adres olarak kopyalar ve iki kez silmeye yol açar. Üç ve beş kuralı özel üyeleri birlikte yazmayı, sıfır kuralı hiçbirini yazmamayı söyler; `= delete` kopyalamayı kapatır.
- Türetilmiş bir nesneyi taban türde bir değere kopyalamak onu dilimler; çok biçimli nesneleri referansla geçirin.
- C#'ta sınıfların kopyalama yapıcısı yoktur ve dil hiçbir yapıcıyı kendiliğinden çağırmaz. Elle yazılan yapıcı öteki nesnenin özel alanlarını okuyabilir ve `: this(...)` ile doğrulamayı yeniden kullanabilir.
- Kayıtların kopyalama yapıcısı `sealed` kayıtta `private`, değilse `protected` üretilir; alan başlatıcılarını çalıştırmaz ve önce tabanınkini çağırır (CS8878, CS8868). Elle yazmak `with`'i özelleştirir.
- Kopyalama yapıcısı sanal değildir. Hiyerarşilerde `protected` kopyalama yapıcıları ve sanal bir `Kopyala` kullanın; kayıtlar bunu kendiliğinden yapar.
:::

## Kaynaklar

- [cppreference: Copy constructors](https://en.cppreference.com/w/cpp/language/copy_constructor)
- [cppreference: Copy elision](https://en.cppreference.com/w/cpp/language/copy_elision)
- [cppreference: The rule of three/five/zero](https://en.cppreference.com/w/cpp/language/rule_of_three)
- [Microsoft Learn: How to write a copy constructor (C#)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/how-to-write-a-copy-constructor)
- [Microsoft Learn: The with expression](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/with-expression)
- [Microsoft Learn: C# language specification, Copy and clone members](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/classes#151744-copy-and-clone-members)
- [Microsoft Learn: Access Modifiers (C# Programming Guide)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/access-modifiers)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
