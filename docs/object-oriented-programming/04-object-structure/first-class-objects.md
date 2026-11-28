---
title: Birinci sınıf nesneler (First-Class Objects)
description: Birinci sınıf olmanın dört ölçütü; C#'ta metotların değil temsilcilerin birinci sınıf olması, davranışı sözlükte tutmak, kapanışın durumu olan bir nesne olması, Java'da lambda nesneleri, JavaScript'te fonksiyon ve sınıfların nesne olması, Python'da fonksiyon, sınıf ve modül nesneleri, C++ lambdaları, türler değer olarak ve strateji olarak fonksiyon ile nesne.
---

# Birinci sınıf nesneler (First-Class Objects)

Bir nesneyi bir değişkene koyabilir, bir metoda verebilir, bir metottan döndürebilirsiniz. Bunu her OOP dilinde yaparsınız ve üzerinde düşünmezsiniz bile. Peki aynı şeyi bir metotla, bir sınıfla ya da bir modülle yapabilir misiniz? Cevap dilden dile değişir ve bir dilde hangi tasarımları kurabileceğinizi büyük ölçüde belirler. Bu sayfa "birinci sınıf" kavramını tanımlar ve C#, Java, JavaScript, Python ve C++'ta nelerin birinci sınıf olduğunu çalışan programlarla gösterir.

::: info Bu konuda
- "Birinci sınıf" ne demek: dört ölçüt
- C#: metotlar değil, temsilciler birinci sınıftır
- Davranışı bir sözlükte tutmak
- Kapanış: durumu olan bir nesne
- Java, JavaScript, Python ve C++'ta fonksiyonlar
- Türler değer olarak
- Strateji: fonksiyon mu, nesne mi?
:::

## "Birinci sınıf" ne demek?

Bir dilde bir şeyin birinci sınıf (**first-class**) olması, onunla bir sayıyla yapabildiğiniz her şeyi yapabilmeniz demektir. Yaygın kullanılan dört ölçüt şunlardır:

1. Bir değişkende saklanabilir ve bir veri yapısına (liste, sözlük) konabilir.
2. Bir metoda argüman olarak verilebilir.
3. Bir metottan sonuç olarak döndürülebilir.
4. Program çalışırken oluşturulabilir.

Wikipedia'daki "First-class citizen" maddesine göre kavramı 1960'larda Christopher Strachey ortaya attı. Strachey terimi kesin olarak tanımlamadı; ALGOL'deki gerçek sayıları ve prosedürleri karşılaştırdı. Gerçek sayılar birinci sınıftı. Prosedürler ise ikinci sınıftı: Biçimsel parametre olmaları dışında bir değişkenle ya da bir ifadeyle temsil edilemiyorlardı.

Nesneler her OOP dilinde birinci sınıftır; bu sayfanın konusu bu değil. Asıl soru, nesne olmayan şeylerin, yani metotların, fonksiyonların, sınıfların ve modüllerin durumudur. Bir dil bunları birinci sınıf yapmak için çoğu zaman aynı yolu seçer: Onları da birer nesneye dönüştürür.

## C#: metotlar değil, temsilciler

C#'ta bir metot tek başına bir değer değildir. Bir metodu değer gibi kullanmak istediğinizde derleyici onu bir temsilci (**delegate**) nesnesine sarar. Temsilciyle ilk tanışmanız [Fonksiyonel programlama](../01-introduction/functional-programming#fonksiyonlar-deger-olarak) sayfasında `Func` türleriyleydi. Burada temsilcinin kendisinin de bir nesne olduğunu görelim:

```csharp
Func<double, double> karekok = Math.Sqrt;
var kare = Kare;

Console.WriteLine(karekok(16));
Console.WriteLine(karekok.Invoke(81));
Console.WriteLine(karekok.GetType());
Console.WriteLine(kare.GetType());
Console.WriteLine(karekok.Method.Name);
Console.WriteLine(karekok is Delegate);
Console.WriteLine(karekok.GetType().BaseType);

static int Kare(int x) => x * x;
```

```text
4
9
System.Func`2[System.Double,System.Double]
System.Func`2[System.Int32,System.Int32]
Sqrt
True
System.MulticastDelegate
```

- `Math.Sqrt` parantezsiz yazıldı; bu bir metot grubudur (**method group**). Derleyici onu `Func<double, double>` türünde bir nesneye çevirdi.
- `karekok(16)` aslında `karekok.Invoke(16)` çağrısının kısa yazılışıdır. Temsilcinin bir `Invoke` metodu var, çünkü temsilci bir sınıfın örneğidir.
- `GetType()` bu sınıfı gösterdi: `Func<double, double>`. Çıktıdaki `` `2 `` iki tür parametresi olduğunu söyler. Taban sınıfı `MulticastDelegate`'tir. Microsoft'un belgesine göre temsilci türleri .NET'teki `Delegate` sınıfından türer ve mühürlüdür; belgenin ifadesiyle oluşturulan temsilci bir nesnedir.
- `var kare = Kare;` satırında tür yazmadık. C# 10'dan beri bir lambda ya da metot grubu, derleyicinin çıkarabildiği bir doğal türe (**natural type**) sahip olabilir; burada `Func<int, int>` seçildi.

Temsilcinin hangi metodu ve hangi nesneyi taşıdığını gösteren `Method` ve `Target` özellikleri [Örnek metotları](../03-class-structure/instance-methods#metodu-temsilciye-baglamak) sayfasında anlatıldı.

Doğal tür her metot grubu için bulunamaz. `Math.Abs`'ın `int`, `double`, `decimal` ve başka türler için ayrı aşırı yüklemeleri (**overload**) vardır:

```csharp
var kare = Kare;
var mutlak = Math.Abs;

static int Kare(int x) => x * x;
```

```text
error CS8917: The delegate type could not be inferred.
```

Derleyici hangi `Abs`'ı kastettiğinizi bilemedi. `Func<double, double> mutlak = Math.Abs;` yazdığınızda hedef tür belli olur ve hata kaybolur. Bu, metodun kendisinin değer olmadığını bir kez daha gösterir: Değer olan şey, belirli bir metodu taşıyan temsilci nesnesidir.

## Davranışı bir sözlükte tutmak

Temsilciler birer nesne olduğuna göre, onları bir koleksiyona da koyabilirsiniz. Aşağıdaki hesap makinesinde her işlem bir sözlükte, simgesiyle eşlenmiş bir temsilci olarak duruyor:

```csharp
var islemler = new Dictionary<string, Func<double, double, double>>
{
    ["+"] = (a, b) => a + b,
    ["-"] = (a, b) => a - b,
    ["*"] = (a, b) => a * b,
    ["max"] = Math.Max,
};

foreach (var (simge, islem) in islemler)
    Console.WriteLine($"8 {simge} 5 = {islem(8, 5)}");

islemler["üs"] = Math.Pow;
Console.WriteLine($"2 üs 10 = {islemler["üs"](2, 10)}");
```

```text
8 + 5 = 13
8 - 5 = 3
8 * 5 = 40
8 max 5 = 8
2 üs 10 = 1024
```

Sözlükte lambdalar ve hazır metotlar (`Math.Max`, `Math.Pow`) yan yana duruyor; hepsi aynı temsilci türüne uyduğu için fark etmez. Yeni bir işlem eklemek için bir `switch` bloğuna dokunmadınız, sözlüğe bir kayıt eklediniz. Program çalışırken davranış eklemek ya da değiştirmek, ölçütlerin dördünü birden kullanır: Temsilci oluşturuldu, saklandı, sözlükten alındı ve çağrıldı.

## Kapanış: durumu olan bir nesne

Bir metottan fonksiyon döndürmeyi ve dönen fonksiyonun dış değişkeni yakalamasını, yani kapanışı (**closure**) [Fonksiyonel programlama](../01-introduction/functional-programming#fonksiyonlar-deger-olarak) sayfasında gördünüz. Derleyicinin yakalanan değişkeni gizli bir sınıfa taşıdığı da [Örnek metotları](../03-class-structure/instance-methods#metodu-temsilciye-baglamak) sayfasında geçti. Burada bir adım daha ileri gidelim ve o gizli nesnenin içine bakalım. Dönen fonksiyon her çağrıda bir sayacı artırıyor:

```csharp
#:property PublishAot=false
using System.Reflection;

Func<int> birinci = SayacUret();
Func<int> ikinci = SayacUret();

Console.WriteLine($"{birinci()} {birinci()} {birinci()} | {ikinci()}");

object durum = birinci.Target!;
Console.WriteLine($"Target : {durum.GetType().Name}");
Console.WriteLine($"Method : {birinci.Method.Name}, {birinci.Method.DeclaringType!.Name} sınıfında");
foreach (FieldInfo alan in durum.GetType().GetFields())
    Console.WriteLine($"Alan   : {alan.Name} = {alan.GetValue(durum)}");
Console.WriteLine($"Aynı nesne mi? {ReferenceEquals(birinci.Target, ikinci.Target)}");

static Func<int> SayacUret()
{
    int sayi = 0;
    return () => ++sayi;
}
```

```text
1 2 3 | 1
Target : <>c__DisplayClass0_0
Method : <<Main>$>b__1, <>c__DisplayClass0_0 sınıfında
Alan   : sayi = 3
Aynı nesne mi? False
```

İlk satırdaki `#:property PublishAot=false`, yansıma uyarılarını kapatır; nedeni [Nesne serileştirme](./object-serialization#yansıma-kaynak-uretimi-ve-publishaot) sayfasında. Çıktı kapanışın gerçekte ne olduğunu açıkça gösteriyor:

- `sayi` bir yerel değişken gibi yazıldı, ama aslında gizli bir sınıfın **alanı** oldu. Yansıma onu bulup değerini okudu: `3`.
- Lambda'nın gövdesi aynı sınıfın bir **metodu** oldu. Yani kapanış, verisi ve metodu olan sıradan bir nesnedir.
- `SayacUret()` her çağrıldığında bu sınıftan yeni bir nesne oluştu. `birinci` üçe kadar saydı, `ikinci` ise kendi sayacıyla 1'den başladı. İki temsilcinin `Target`'ı farklı nesnelerdir.
- `<>c__DisplayClass0_0` ve `<<Main>$>b__1` derleyicinin seçtiği adlardır. `<` ile başladıkları için C# kodunda yazılamazlar; bu adlara güvenmeyin.

<OopFirstClassObjectsClosureDiagram />

::: tip Akılda tutun
C#'ta birinci sınıf olan şey metot değil, temsilci nesnesidir. Bir lambda dış bir değişkeni yakaladığında derleyici o değişkeni gizli bir nesnenin alanına taşır. Kapanış, durumu olan küçük bir nesnedir; aynı fabrikadan çıkan iki kapanış durumlarını paylaşmaz.
:::

## Java: lambda bir arayüz nesnesine dönüşür

Java'da da metotlar birinci sınıf değildir ve C#'taki `Func` gibi genel fonksiyon türleri yoktur. Bir lambda ya da metot referansı (`Birinci::kare`), tek soyut metodu olan bir arayüzün, yani fonksiyonel arayüzün (**functional interface**) nesnesine dönüşür:

```java
import java.util.function.Function;

public class Birinci {
    static int kare(int x) { return x * x; }

    public static void main(String[] args) {
        Function<Integer, Integer> lambda = x -> x * x;
        Function<Integer, Integer> referans = Birinci::kare;
        Function<String, Integer> uzunluk = String::length;

        System.out.println(lambda.apply(7));
        System.out.println(referans.apply(7));
        System.out.println(uzunluk.apply("Nutuk"));

        System.out.println(lambda.getClass().getName());
        System.out.println(referans.getClass().getName());
        System.out.println(lambda instanceof Function);
        System.out.println(lambda.getClass().getInterfaces()[0].getName());

        Function<Integer, Integer> ikiKez = lambda.andThen(lambda);
        System.out.println(ikiKez.apply(3));
    }
}
```

```text
49
49
5
Birinci$$Lambda/0x000000f001000a08
Birinci$$Lambda/0x000000f001000c48
true
java.util.function.Function
81
```

Program Temurin 21 ile çalıştırıldı; `$$Lambda/` sonrasındaki onaltılık kısım her çalıştırmada değişir. Java dil belirtiminin (JLS) 15.27.4 bölümüne göre bir lambda ifadesinin değerlendirilmesi, bir sınıf örneği oluşturmaya benzer ve sonuç bir nesneye referanstır. Çıktı bunu doğruluyor: Lambda'nın ve metot referansının çalışma anında üretilmiş birer sınıfı var ve ikisi de `Function` arayüzünü uyguluyor. `Function` arayüzünün kendi metotları da var; `andThen` iki fonksiyonu birleştirip yeni bir `Function` nesnesi döndürdü.

Hedef arayüz belli değilse Java lambda'yı neye dönüştüreceğini bilemez. Bir `Hata` sınıfının `main` metodunda şu iki satır derlenmez:

```java
var f = Hata::kare;
Object o = Hata::kare;
```

```text
error: cannot infer type for local variable f
  (method reference needs an explicit target-type)
error: incompatible types: Object is not a functional interface
```

C#'taki CS8917 ile aynı durum: Değer olan şey metodun kendisi değil, onu saran nesnedir ve o nesnenin türünü bir yerden öğrenmek gerekir.

## JavaScript: fonksiyonlar nesnedir

JavaScript'te bir sarmalayıcıya gerek yoktur. MDN'ye göre her JavaScript fonksiyonu aslında bir `Function` nesnesidir. Fonksiyonun özellikleri vardır ve siz de ona özellik ekleyebilirsiniz:

```javascript
function selamla(ad, unvan = 'Sayın') {
  selamla.cagrilma++
  return `${unvan} ${ad}`
}
selamla.cagrilma = 0

console.log(typeof selamla, selamla instanceof Object)
console.log(selamla.name, selamla.length)

selamla('Ayşe')
selamla('Mert', 'Dr.')
console.log(selamla.cagrilma)

const islemler = new Map([
  ['buyuk', s => s.toUpperCase()],
  ['ters', s => [...s].reverse().join('')],
])
for (const [ad, f] of islemler) console.log(ad, f('nutuk'))

function carpanUret(carpan) {
  return x => x * carpan
}
const ucKati = carpanUret(3)
console.log(ucKati(7), JSON.stringify(ucKati.name), ucKati.length)

class Kitap {}
console.log(typeof Kitap, Object.getPrototypeOf(selamla) === Function.prototype)
```

```text
function true
selamla 1
2
buyuk NUTUK
ters kutun
21 "" 1
function true
```

Dosya bir `.mjs` modülü olarak Node.js 24 ile çalıştırıldı.

- `typeof` fonksiyonlar için `'function'` der, ama `instanceof Object` `true` döndü: Fonksiyon bir nesnedir.
- `name` ve `length` fonksiyonun kendi özellikleridir. `length` 1 çıktı, çünkü MDN'ye göre `length` yalnızca varsayılan değeri olan ilk parametreden önceki parametreleri sayar.
- `selamla.cagrilma` fonksiyona eklediğimiz sıradan bir özellik. Fonksiyon kendi çağrılma sayısını üzerinde taşıdı.
- `carpanUret` her çağrıldığında, program çalışırken yeni bir fonksiyon oluşturur. Dönen ok fonksiyonu adsız oluştu, bu yüzden `name` boş bir metin.
- Son satır: `class` ile tanımlanan `Kitap` da bir fonksiyondur. Sınıfların değer olarak kullanılması [Sınıf ifadesi](../03-class-structure/class-expression#sınıflar-degerdir) sayfasında anlatıldı.

## Python: her şey nesnedir

Python'un veri modeli belgesine göre bir Python programındaki bütün veriler nesnelerle ya da nesneler arasındaki ilişkilerle temsil edilir. Fonksiyonlar, sınıflar ve modüller de bu kuralın dışında değildir:

```python
import cmath
import math


def selamla(ad, unvan="Sayın"):
    return f"{unvan} {ad}"


selamla.cagrilma = 0
print(type(selamla).__name__, isinstance(selamla, object))
print(selamla.__name__, selamla.__defaults__, selamla.__dict__)

islemler = {"kok": math.sqrt, "mutlak": abs}
print(islemler["kok"](16), islemler["mutlak"](-3))


class Kitap:
    def __init__(self, ad):
        self.ad = ad


print(type(Kitap), type(type))
siniflar = [Kitap, dict, list]
print([s.__name__ for s in siniflar])
print(siniflar[0]("Nutuk").ad)

Nokta = type("Nokta", (), {"x": 0, "ozet": lambda self: f"({self.x})"})
print(Nokta, Nokta().ozet())

for modul in (math, cmath):
    print(type(modul).__name__, modul.__name__, modul.sqrt(16))
```

```text
function True
selamla ('Sayın',) {'cagrilma': 0}
4.0 3
<class 'type'> <class 'type'>
['Kitap', 'dict', 'list']
Nutuk
<class '__main__.Nokta'> (0)
module math 4.0
module cmath (4+0j)
```

- **Fonksiyon nesnesi.** `selamla` bir `function` nesnesi. `__defaults__` varsayılan değerleri, `__dict__` ise fonksiyona eklenen nitelikleri tutar.
- **Sınıf nesnesi.** `type(Kitap)` `type` çıktı: `Kitap` sınıfı, `type` sınıfının bir örneğidir. `type`'ın kendisi de `type`'ın örneği. Sınıflar bir listeye kondu ve listeden alınan sınıfla nesne oluşturuldu.
- **Çalışma anında sınıf.** `type` üç argümanla çağrıldığında, belgesine göre `class` deyiminin dinamik bir biçimi olarak yeni bir sınıf oluşturur. `Nokta` sınıfı bir `class` bloğu yazılmadan, program çalışırken doğdu.
- **Modül nesnesi.** `math` ve `cmath` birer `module` nesnesi. İkisi bir demete kondu ve aynı döngüde kullanıldı; aynı `sqrt` adı ikisinde farklı sonuç verdi.

Sınıflar `type`'ın örnekleri olduğuna göre, `type`'tan türeyen bir sınıf yazarak sınıfların nasıl oluşturulacağını değiştirebilirsiniz. Bu sınıflara metasınıf (**metaclass**) denir ve İleri Seviye OOP Kavramları bölümünde ayrıntılı ele alınacak. Bağlı metotların da birer nesne olduğu [Nesnenin özellikleri ve metotları](./object-properties-and-methods#metotlar-sınıfta-durur) sayfasında gösterildi.

## C++: fonksiyonlar değil, kapanış nesneleri

C++'ta durum C#'a benzer. cppreference'ın ifadesiyle fonksiyonlar nesne değildir: Fonksiyon dizisi yoktur, fonksiyonlar değerle aktarılamaz ve başka bir fonksiyondan döndürülemez. Bunların yerine fonksiyon işaretçileri ve referansları kullanılabilir. Bir lambda ise, yine cppreference'a göre, adı olmayan, kendine özgü bir sınıfın nesnesini, yani bir kapanış nesnesini oluşturur. C++11 ile gelen `std::function` da bir fonksiyonu, lambda'yı ya da çağrılabilen başka bir nesneyi saklayan genel bir sarmalayıcıdır:

```cpp
#include <functional>
#include <iostream>
#include <map>
#include <string>

int kare(int x) { return x * x; }

std::function<int()> sayacUret() {
    int sayi = 0;
    return [sayi]() mutable { return ++sayi; };
}

int main() {
    int carpan = 3;
    auto carp = [carpan](int x) { return x * carpan; };

    std::map<std::string, std::function<int(int)>> islemler{
        {"kare", kare},
        {"carp", carp},
    };
    for (const auto& [ad, f] : islemler)
        std::cout << ad << "(7) = " << f(7) << '\n';

    auto sayac = sayacUret();
    sayac();
    std::cout << "sayac: " << sayac() << '\n';

    std::cout << "sizeof(carp) = " << sizeof(carp) << '\n';
}
```

```text
carp(7) = 21
kare(7) = 49
sayac: 2
sizeof(carp) = 4
```

Program `clang++ -std=c++20` ile derlendi. `std::map` anahtarları sıraladığı için `carp` önce yazıldı. `sizeof(carp)` 4 bayt çıktı: Kapanış nesnesinin içinde yakalanan `carpan` değişkeninin bir kopyası duruyor (bu makinede `int` 4 bayt). `sayacUret` C#'taki örnekle aynı işi yaptı: `mutable` lambda, yakaladığı `sayi`'yı kendi içinde değiştirdi.

## Türler değer olarak

Sınıflar C#'ta birinci sınıf değildir; ama her türü çalışma anında anlatan bir `Type` nesnesi vardır. `typeof(Kitap)` bir değerdir: Bir değişkene, listeye ya da sözlüğe konabilir, bir metoda verilebilir. [Sınıf ifadesi](../03-class-structure/class-expression#type-nesneleri-sınıfın-tarifi) sayfası bunu anlatıyor, [Nesne oluşturma](./object-creation#calısma-anında-turden-nesne-activator) sayfası da `Type` nesnesinden `Activator` ile nesne üretmeyi gösteriyor. Ancak `Type` türün kendisi değil, tarifidir. Bir `Type` değişkenini türün yerine yazamazsınız:

```csharp
Type tur = typeof(Kitap);
var k = new tur();
List<tur> liste = [];

class Kitap;
```

```text
error CS0118: 'tur' is a variable but is used like a type
error CS0118: 'tur' is a variable but is used like a type
```

`new` ve genel tür argümanları derleme anında bilinen bir tür ister; değişkendeki `Type` ise ancak çalışma anında bilinir. Python ve JavaScript'te bu ayrım yoktur: `siniflar[0]("Nutuk")` ya da `new SinifDegiskeni()` doğrudan çalışır, çünkü orada sınıfın kendisi bir değerdir. Türlerin tür sisteminin içinde de değer gibi kullanılabildiği diller (birinci sınıf türler) İleri Seviye OOP Kavramları bölümünde ele alınacak.

## Strateji: fonksiyon mu, nesne mi?

Davranışı birinci sınıf bir değer olarak taşımanın iki yolu var: bir fonksiyon (C#'ta temsilci) ya da bir arayüzü uygulayan bir nesne. Aynı indirim hesabını iki yolla yazalım:

```csharp
var sepet = new Sepet(400m);

Console.WriteLine(sepet.Ode(tutar => tutar * 90 / 100));
Console.WriteLine(sepet.Ode(tutar => tutar >= 300m ? tutar - 50m : tutar));

Console.WriteLine(sepet.Ode(new YuzdeIndirim(10)));
Console.WriteLine(sepet.Ode(new EsikIndirimi(300m, 50m)));

class Sepet(decimal tutar)
{
    public decimal Ode(Func<decimal, decimal> indirim) => indirim(tutar);

    public string Ode(IIndirim indirim) => $"{indirim.Aciklama}: {indirim.Uygula(tutar)}";
}

interface IIndirim
{
    string Aciklama { get; }
    decimal Uygula(decimal tutar);
}

sealed class YuzdeIndirim(int yuzde) : IIndirim
{
    public string Aciklama => $"%{yuzde} indirim";
    public decimal Uygula(decimal tutar) => tutar * (100 - yuzde) / 100;
}

sealed class EsikIndirimi(decimal esik, decimal miktar) : IIndirim
{
    public string Aciklama => $"{esik} TL üstüne {miktar} TL indirim";
    public decimal Uygula(decimal tutar) => tutar >= esik ? tutar - miktar : tutar;
}
```

```text
360
350
%10 indirim: 360
300 TL üstüne 50 TL indirim: 350
```

<OopFirstClassObjectsStrategyDiagram />

İki yol da aynı sonucu verdi. Fark, stratejinin ne kadar şey taşıdığındadır. Fonksiyonun tek bir işlemi vardır, genelde adı yoktur ve durumu ancak kapanışla taşır. Nesnenin ise birden çok üyesi (`Aciklama`, `Uygula`), bir adı ve durumunu açıkça tutan alanları vardır.

Tek işlemlik, küçük ve tek yerde kullanılan bir davranış için fonksiyon yeter. Davranışın bir adı, açıklaması, ayarları ya da birden çok metodu varsa nesne daha okunur olur. Strateji (Strategy) kalıbı Davranışsal Tasarım Kalıpları bölümünde, fonksiyon alan ve döndüren yüksek mertebeden fonksiyonlar Fonksiyonel Programlama ve OOP bölümünde ayrıntılı ele alınacak.

## Diller yan yana

| Dil | Fonksiyon ve metot | Sınıf |
| --- | --- | --- |
| C# | Metot değil; temsilci nesnesi birinci sınıf | Değil; `Type` nesnesi tarif olarak |
| Java | Metot değil; lambda bir fonksiyonel arayüz nesnesi | Değil; `Class` nesnesi tarif olarak |
| JavaScript | Evet; her fonksiyon bir `Function` nesnesi | Evet; sınıf bir fonksiyon |
| Python | Evet; `function` nesnesi | Evet; `type`'ın örneği (modüller de nesne) |
| C++ | Fonksiyon değil, işaretçisi var; lambda bir kapanış nesnesi | Değil |

Desen açık: C# ve Java bir şeyi birinci sınıf yapmak için onu bir sarmalayıcı nesneye dönüştürür; JavaScript ve Python'da fonksiyonlar ve sınıflar baştan nesnedir.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| birinci sınıf | first-class | Saklanabilen, argüman olarak verilebilen, döndürülebilen ve çalışma anında oluşturulabilen. |
| temsilci | delegate | C#'ta bir metodu ve gerekirse nesnesini taşıyan nesne. |
| metot grubu | method group | Parantezsiz yazılan metot adı; temsilciye çevrilir. |
| doğal tür | natural type | Derleyicinin bir lambda ya da metot grubu için kendisi çıkardığı temsilci türü (C# 10). |
| kapanış | closure | Yakaladığı değişkenleri kendi içinde taşıyan fonksiyon; C#'ta ve C++'ta gizli bir sınıfın nesnesi. |
| fonksiyonel arayüz | functional interface | Java'da tek soyut metodu olan, lambdaların dönüştüğü arayüz. |
| metasınıf | metaclass | Python'da sınıfları oluşturan sınıf; varsayılanı `type`. |

## Özet

::: tip Özet
- Bir şey saklanabiliyor, argüman olarak verilebiliyor, döndürülebiliyor ve çalışma anında oluşturulabiliyorsa birinci sınıftır. Nesneler her OOP dilinde birinci sınıftır.
- C#'ta metotlar birinci sınıf değildir; derleyici onları `Func` gibi temsilci nesnelerine sarar. Temsilci `MulticastDelegate`'ten türeyen bir sınıfın örneğidir. Birden çok aşırı yüklemesi olan bir metot grubunun doğal türü yoktur (CS8917).
- Temsilciler sözlüklere konabilir; böylece davranış program çalışırken eklenir ve seçilir.
- Kapanış, yakalanan değişkenleri alan olarak taşıyan gizli bir sınıfın nesnesidir. Aynı fabrikadan çıkan iki kapanış ayrı nesnelerdir.
- Java'da lambda ve metot referansı, çalışma anında üretilen bir sınıfın fonksiyonel arayüz nesnesine dönüşür; hedef arayüz yoksa derlenmez.
- JavaScript'te fonksiyonlar ve sınıflar `Function` nesneleridir; özellik taşıyabilirler. Python'da fonksiyonlar, sınıflar ve modüller nesnedir; sınıflar `type`'ın örnekleridir.
- C++'ta fonksiyonlar nesne değildir, ama lambdalar ve `std::function` nesnedir.
- C#'ta `Type` bir değerdir ama türün yerine yazılamaz (CS0118).
- Strateji tek işlemlikse fonksiyon, adı, açıklaması ya da birden çok metodu varsa nesne olarak taşıyın.
:::

## Kaynaklar

- [Wikipedia: First-class citizen](https://en.wikipedia.org/wiki/First-class_citizen)
- [Microsoft Learn: Delegates (C# Programming Guide)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/delegates/)
- [Microsoft Learn: Using Delegates](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/delegates/using-delegates)
- [Microsoft Learn: Lambda expressions and anonymous functions](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/lambda-expressions)
- [The Java Language Specification, Java SE 21: 15.27.4 Run-Time Evaluation of Lambda Expressions](https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html#jls-15.27.4)
- [MDN: Function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function)
- [MDN: Function: length](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/length)
- [Python documentation: Data model](https://docs.python.org/3/reference/datamodel.html)
- [Python documentation: Built-in Functions, `type`](https://docs.python.org/3/library/functions.html#type)
- [cppreference: Functions](https://en.cppreference.com/w/cpp/language/functions.html)
- [cppreference: Lambda expressions](https://en.cppreference.com/w/cpp/language/lambda.html)
- [cppreference: std::function](https://en.cppreference.com/w/cpp/utility/functional/function.html)
