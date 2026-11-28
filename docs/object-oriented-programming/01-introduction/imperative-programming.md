---
title: Buyurgan programlama (Imperative Programming)
description: Buyurgan programlamanın üç yapı taşı olan durum, atama ve denetim akışı; bir döngünün iz tablosuyla adım adım izlenmesi, von Neumann makinesiyle bağı, takma adlar ve buyurgan kodun güçlü ve zayıf yanları.
---

# Buyurgan programlama (Imperative Programming)

Buyurgan programlama, bilgisayara ne yapacağını komut komut söyleyen programlama tarzıdır: "bu değişkene 0 koy", "listenin sıradaki elemanına bak", "çiftse toplama ekle". İngilizcedeki *imperative* sözcüğü dilbilgisindeki emir kipinden gelir; Türkçedeki "buyurgan" da aynı anlamı taşır. Program, bir dizi buyruktur.

Bu tarz en eski ve makineye en yakın olanıdır. Prosedürel ve nesne yönelimli programlama da onun üzerine kurulur; bir C# metodunun içine yazdığınız satırların çoğu buyurgan koddur. Bu yüzden OOP'yi anlamak için önce buyurgan kodun nasıl düşündüğünü iyi görmek gerekir.

::: info Bu konuda
- Buyurgan programlamanın üç yapı taşı: durum, atama ve denetim akışı
- Atamanın matematikteki eşitlikten farkı
- Bir döngüyü iz tablosuyla adım adım izlemek
- Komutların sırasının sonucu nasıl değiştirdiği
- Von Neumann makinesi: buyurgan programlamanın donanımdaki kökü
- Takma adlar ve paylaşılan durumun ilk tuzağı
- Buyurgan kodun güçlü ve zayıf yanları
:::

## Üç yapı taşı

Bir buyurgan programı anlamak için üç kavram yeter:

- **Durum** (**state**): Programdaki değişkenlerin belirli bir andaki değerlerinin tamamıdır. Programın o anki fotoğrafı gibi düşünebilirsiniz.
- **Atama** (**assignment**): Bir değişkene yeni bir değer yazan komuttur. Durumu değiştirmenin temel yolu budur.
- **Denetim akışı** (**control flow**): Komutların hangi sırayla çalışacağını belirleyen yapılardır. Üç temel biçimi vardır: sıra (komutlar yukarıdan aşağı çalışır), seçim (`if` ile bir koşula göre bir yol seçilir) ve tekrar (`for`, `while` ile bir blok tekrar tekrar çalışır).

Buyurgan bir program bu üçünü birleştirerek çalışır: Denetim akışı sıradaki komutu seçer, komut bir atama yapar, atama durumu değiştirir, değişen durum da bir sonraki seçimi etkiler. Program bitene kadar bu döngü sürer.

## Atama: durumu değiştiren komut

C#'ta atama `=` işaretiyle yazılır. Bu işaret matematikteki eşittir işaretine benzer, ama anlamı çok farklıdır:

```csharp
int sayac = 5;             // sayac adında bir değişken aç ve içine 5 koy
Console.WriteLine(sayac);  // → 5

sayac = sayac + 1;         // sağdaki ifadeyi hesapla (5 + 1), sonucu sayac'a yaz
Console.WriteLine(sayac);  // → 6

sayac = 0;                 // eski değeri unut, yerine 0 yaz
Console.WriteLine(sayac);  // → 0
```

Matematikte `x = x + 1` yazmak bir çelişkidir; hiçbir sayı kendisinin bir fazlasına eşit değildir. Buyurgan programlamada ise bu satır bir komuttur ve iki adımda çalışır:

1. Önce sağ taraf hesaplanır: `sayac`'ın şu anki değeri okunur (5) ve 1 eklenir (6).
2. Sonra sonuç sol taraftaki değişkene yazılır. Eski değer (5) silinir, yerine 6 gelir.

Bu yüzden `=` işaretini "eşittir" diye değil, "şu değeri al" diye okumak daha doğrudur. Programın aynı satırında `sayac` iki farklı zamanı anlatır: sağdaki `sayac` eski değeri, soldaki ise yeni değerin yazılacağı yeri.

::: tip Akılda tutun
Buyurgan kodda `=` bir eşitlik iddiası değil, bir komuttur: Sağı hesapla, sonucu solun içine yaz, eski değeri unut.
:::

## Bir döngüyü adım adım izlemek

Buyurgan kodu okumanın en güvenilir yolu, onu bilgisayar gibi adım adım çalıştırmaktır. Bunun için kağıt üzerinde bir iz tablosu (**trace table**) tutulur: Her satır bir adımı, her sütun bir değişkeni gösterir.

Aşağıdaki program, bir sayının basamaklarını toplar. 4728 için sonuç 4 + 7 + 2 + 8 = 21 olmalı:

```csharp
int sayi = 4728;
int toplam = 0;

while (sayi > 0)                // sayi sıfırdan büyük olduğu sürece tekrarla
{
    int basamak = sayi % 10;    // son basamağı al: 4728 % 10 = 8
    toplam = toplam + basamak;  // onu toplama ekle
    sayi = sayi / 10;           // son basamağı at: 4728 / 10 = 472
}

Console.WriteLine(toplam); // → 21
```

Burada iki işlem önemli:

- `%` kalan operatörüdür. `4728 % 10`, 4728'in 10'a bölümünden kalanı, yani son basamağı (8) verir.
- `/` işareti iki tam sayı (`int`) arasında kullanılınca tam sayı bölmesi yapar ve ondalık kısmı atar. `4728 / 10` sonucu 472.8 değil, 472'dir. Böylece son basamak "silinmiş" olur.

Şimdi döngüyü iz tablosuyla izleyelim. Tablodaki değerler, programa her turun sonunda değişkenleri yazdıran bir satır eklenerek elde edildi:

| Adım | Koşul `sayi > 0` | `basamak` | `toplam` | `sayi` |
| --- | --- | --- | --- | --- |
| Başlangıç | | | 0 | 4728 |
| 1. tur | 4728 > 0, doğru | 8 | 8 | 472 |
| 2. tur | 472 > 0, doğru | 2 | 10 | 47 |
| 3. tur | 47 > 0, doğru | 7 | 17 | 4 |
| 4. tur | 4 > 0, doğru | 4 | 21 | 0 |
| Çıkış | 0 > 0, yanlış | | 21 | 0 |

Tabloyu satır satır okuyun. Her turda üç atama sırayla çalışır: `basamak` hesaplanır, `toplam` büyür, `sayi` küçülür. Dördüncü turdan sonra `sayi` 0 olur, koşul yanlış olur ve döngüden çıkılır. Ekrana `toplam`'ın son değeri, 21 yazılır.

Aynı süreci bellekteki hücreler üzerinden de görebilirsiniz:

<OopImperativeStateStepsDiagram />

Şekildeki önemli nokta şudur: Bellekte `sayi` ve `toplam` için her zaman yalnızca birer hücre vardır. Her tur, bu hücrelerin üzerine yazar. Döngü bittiğinde 4728, 472, 47 gibi ara değerler artık hiçbir yerde yoktur. Buyurgan programlamada geçmiş, siz özellikle saklamadıkça kaybolur.

::: tip Akılda tutun
Buyurgan bir döngüyü anlamadığınızda bir iz tablosu çizin. Her değişken bir sütun, her tur bir satır olsun; kodu bilgisayar gibi satır satır çalıştırın.
:::

## Sıra önemlidir

Buyurgan programda komutların sırası programın anlamının bir parçasıdır. Aynı komutları farklı sırayla yazarsanız farklı bir program elde edersiniz:

```csharp
int bakiye = 100;
int faizOrani = 10;                        // yüzde 10

bakiye = bakiye - 50;                      // önce 50 çek: 50
bakiye = bakiye + bakiye * faizOrani / 100; // sonra faiz ekle: 50 + 5
Console.WriteLine(bakiye); // → 55

bakiye = 100;
bakiye = bakiye + bakiye * faizOrani / 100; // önce faiz ekle: 100 + 10
bakiye = bakiye - 50;                      // sonra 50 çek: 110 - 50
Console.WriteLine(bakiye); // → 60
```

İki blok da aynı iki işlemi yapar: 50 çekmek ve yüzde 10 faiz eklemek. Ama ilkinde faiz 50 üzerinden, ikincisinde 100 üzerinden hesaplanır. Çünkü ikinci atama, birincinin bıraktığı durumu okur. Matematikte toplamanın sırası değişse sonuç değişmez; buyurgan kodda ise her komut bir öncekinin dünyasında çalışır.

Bu, buyurgan kodun hem gücü hem de zorluğudur. Gücü: Olayların sırasını tam olarak siz belirlersiniz. Zorluğu: Bir satırı yukarı ya da aşağı taşımak, hiçbir hata mesajı vermeden programın sonucunu değiştirebilir.

## Von Neumann makinesi: buyurgan programlamanın kökü

Buyurgan programlama neden bu kadar yaygın? Çünkü bilgisayarların büyük çoğunluğu zaten böyle çalışır.

1945'te John von Neumann, EDVAC adlı bir bilgisayar için hazırlanan "First Draft of a Report on the EDVAC" raporunu yazdı. Bu raporda anlatılan düzen, bugün von Neumann mimarisi (**von Neumann architecture**) olarak bilinir. Fikrin yalnızca von Neumann'a ait olmadığı, Eckert ve Mauchly'nin çalışmasına dayandığı da tartışılır; ama ad bu şekilde yerleşmiştir. Temel fikir şudur: Komutlar ve veriler aynı bellekte durur. İşlemci sıradaki komutu bellekten getirir, çalıştırır, sonucu belleğe yazar ve bir sonraki komuta geçer.

<OopVonNeumannDiagram />

Bu tabloyla buyurgan programlamanın kavramları birebir örtüşür:

- **Değişken**, bellekte adı olan bir hücredir. `toplam` yazdığınızda aslında "şu adresteki hücre" demiş olursunuz.
- **Atama**, o hücreye yeni bir değer yazmaktır. Eski değer silinir, tıpkı bellekteki bir hücrenin üzerine yazıldığında olduğu gibi.
- **`if`, `for`, `while`**, bir koşulu sınayıp sonuca göre başka bir komuta atlamaktır. İşlemcinin makine dilinde de karşılaştırma ve atlama komutları vardır; döngüleriniz sonunda bunlara çevrilir.

FORTRAN'ı geliştiren ekibe liderlik eden John Backus, 1977 Turing Ödülü konuşmasında (yayımı: *Communications of the ACM*, 1978) bu benzerliği eleştirdi. Konuşmanın başlığı bir soruydu: "Can Programming Be Liberated from the von Neumann Style?" (Programlama von Neumann tarzından kurtarılabilir mi?). Backus, işlemci ile bellek arasındaki bağlantıyı "tam anlamıyla bir darboğaz" olarak tanımladı ve bu darboğazın yalnızca donanımda değil, düşüncede de olduğunu savundu: Geleneksel diller programcıyı "her seferinde bir sözcük" düşünmeye bağlıyordu. Bu bağlantı bugün von Neumann darboğazı (**von Neumann bottleneck**) olarak anılır. Backus'un önerdiği çıkış yolu fonksiyonel programlamaydı; konu [Fonksiyonel programlama](./functional-programming) sayfasında sürüyor.

::: tip Akılda tutun
Buyurgan programlama, bilgisayarın donanımdaki çalışma biçiminin üst düzey bir yansımasıdır: Değişken bir bellek hücresi, atama bir yazma işlemi, döngü ise bir sınama ve atlamadır.
:::

## Takma adlar: aynı veriye iki kapı

Buyurgan kodda değiştirilen her şey basit bir sayı değildir. Diziler gibi büyük veriler değiştiğinde ilk kez şaşırtıcı bir durumla karşılaşırsınız:

```csharp
int[] notlar = [70, 85, 90];
int[] kopya = notlar;          // yeni bir dizi değil, aynı diziye ikinci bir ad

kopya[0] = 0;                  // "kopya" üzerinden ilk elemanı değiştir

Console.WriteLine(notlar[0]);  // → 0  (notlar da değişti!)

int[] gercekKopya = (int[])notlar.Clone();  // elemanları yeni bir diziye kopyala
gercekKopya[1] = 0;
Console.WriteLine(notlar[1]);  // → 85  (asıl dizi etkilenmedi)
```

İlk bölümde `kopya = notlar` satırı yeni bir dizi oluşturmaz. C#'ta diziler bir başvuru tipidir (**reference type**): Değişken dizinin kendisini değil, dizinin bellekteki yerini tutar. Atama da yalnızca bu yeri kopyalar. Artık `notlar` ve `kopya` aynı diziye açılan iki kapıdır; birinden yapılan değişiklik ötekinden de görünür. Aynı veriye birden çok adla erişilmesine takma ad oluşturma (**aliasing**) denir.

İkinci bölümde `Clone()` metodu elemanları yeni bir diziye kopyalar. `(int[])` yazımı, `Clone`'un döndürdüğü genel nesneyi tekrar bir `int` dizisi olarak kullanmamızı sağlar. Artık iki ayrı dizi vardır ve birindeki değişiklik ötekini etkilemez.

::: warning Paylaşılan veriyi fark etmeden değiştirmek
Bir diziyi ya da listeyi bir değişkene atamak veya bir fonksiyona vermek, onu kopyalamaz. O veriyi değiştiren her kod, aynı veriyi kullanan bütün kodu etkiler. Büyük programlarda "bu liste neden değişti?" sorusunun cevabı çoğu zaman, uzak bir yerde aynı listeye başka bir adla dokunan bir satırdır. Değiştirmeden önce verinin size ait olup olmadığını düşünün; emin değilseniz kopyasıyla çalışın. Paylaşılan durumun yarattığı bu sorun, OOP'nin ve fonksiyonel programlamanın çözmeye çalıştığı ana sorunlardan biridir.
:::

## Buyurgan kodun güçlü yanları

- **Makineye yakınlık.** Kodun ne yaptığı ile işlemcinin ne yaptığı arasındaki mesafe kısadır. Bu, performansı tahmin etmeyi ve gerektiğinde ince ayar yapmayı kolaylaştırır.
- **Doğrudanlık.** Küçük bir işi yapmanın en kısa yolu çoğu zaman birkaç atama ve bir döngüdür. Yeni başlayan biri için de en sezgisel tarz budur: Gündelik hayatta da tarifleri adım adım veririz.
- **Tam denetim.** Ne zaman neyin olacağına siz karar verirsiniz. Bir dosyaya yazmak, ağdan veri istemek, ekranı güncellemek gibi sırası önemli işler buyurgan kodla doğal biçimde ifade edilir.

## Buyurgan kodun zayıf yanları

- **Durumu takip etmek zorlaşır.** Beş değişkenli bir döngüyü iz tablosuyla izleyebilirsiniz; yüzlerce değişkenin onlarca yerden değiştirildiği bir programı izleyemezsiniz. Program büyüdükçe "şu anda hangi değişken hangi değerde?" sorusunun cevabı belirsizleşir.
- **Sıra hataları sessizdir.** Yukarıdaki faiz örneğinde gördüğünüz gibi, yanlış sırayla yazılmış komutlar hata mesajı vermez; yalnızca yanlış sonuç üretir.
- **Sınır hataları kolay yapılır.** Döngü değişkenini elle yönetmek, bir fazla ya da bir eksik tur atmaya açıktır.

Son madde için klasik bir örnek:

```csharp
int[] sayilar = [3, 8, 5];
int toplam = 0;

for (int i = 0; i <= sayilar.Length; i++)   // ✗ <= yerine < olmalı
{
    toplam += sayilar[i];
}

Console.WriteLine(toplam);
// ✗ IndexOutOfRangeException: Index was outside the bounds of the array.
```

Dizinin uzunluğu 3'tür ve geçerli konumlar 0, 1 ve 2'dir. Koşul `i <= 3` olduğu için döngü dördüncü kez de döner ve `sayilar[3]`'ü okumaya çalışır. Böyle bir konum olmadığından program `IndexOutOfRangeException` hatasıyla durur. Bu türden hatalara bir eksik ya da bir fazla hatası (**off-by-one error**) denir.

::: warning Döngü sınırlarını elle yönetmek
Konum sayacıyla yazılan her `for` döngüsünde üç şeyi kontrol edin: Sayaç nereden başlıyor, koşul `<` mi `<=` mü, ve sayaç her turda ne kadar artıyor. Tek tek konumlara ihtiyacınız yoksa `foreach` kullanın; `foreach` sınırı sizin yerinize doğru yönetir ve bu hatanın kaynağını ortadan kaldırır. LINQ gibi bildirimsel araçlar ise döngüyü tamamen sizden alır; bu yaklaşım [Bildirimsel programlama](./declarative-programming) konusunda anlatılır.
:::

## Buyurgan ailenin dalları

Buyurgan programlama tek başına da kullanılır, ama çoğu zaman üzerine kurulan iki daha düzenli tarzla karşınıza çıkar:

- **Prosedürel programlama**, buyurgan adımları adlandırılmış ve yeniden kullanılabilir prosedürlere böler. Ayrıntılar: [Prosedürel programlama](./procedural-programming).
- **Nesne yönelimli programlama**, durumu ve onu değiştiren komutları nesnelerin içine yerleştirir; böylece kimin hangi durumu değiştirebileceği sınırlanır. Ayrıntılar: [Nesne yönelimli programlama](./object-oriented-programming).

İkisinde de bir metodun gövdesine baktığınızda yine atamalar, `if`'ler ve döngüler görürsünüz. Değişen, bu buyurgan kodun nasıl gruplandığı ve kimin neye erişebildiğidir.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Buyurgan programlama | Imperative programming | Bilgisayara adım adım komut veren, durumu atamalarla değiştiren programlama tarzı. |
| Durum | State | Değişkenlerin belirli bir andaki değerlerinin tamamı. |
| Atama | Assignment | Bir değişkene yeni bir değer yazan komut; eski değer silinir. |
| Denetim akışı | Control flow | Komutların hangi sırayla çalışacağını belirleyen sıra, seçim ve tekrar yapıları. |
| İz tablosu | Trace table | Bir programın her adımında değişkenlerin değerini gösteren tablo. |
| Von Neumann mimarisi | Von Neumann architecture | Komutların ve verilerin aynı bellekte durduğu, işlemcinin komutları sırayla getirip çalıştırdığı bilgisayar düzeni. |
| Von Neumann darboğazı | Von Neumann bottleneck | İşlemci ile bellek arasındaki bağlantının veri trafiğini sınırlaması. |
| Başvuru tipi | Reference type | Değişkenin verinin kendisini değil, bellekteki yerini tuttuğu tip; C#'ta diziler ve sınıflar. |
| Takma ad oluşturma | Aliasing | Aynı veriye birden çok değişken adıyla erişilmesi. |
| Bir eksik ya da bir fazla hatası | Off-by-one error | Döngünün bir tur eksik ya da fazla dönmesinden doğan hata. |

## Özet

::: tip Özet
- Buyurgan programlama, bilgisayara sonuca nasıl ulaşacağını komut komut söyler. Üç yapı taşı vardır: durum, atama ve denetim akışı.
- `=` bir eşitlik değil, komuttur: Sağ taraf hesaplanır, sonuç sol taraftaki değişkene yazılır ve eski değer silinir.
- Bir döngüyü anlamanın en güvenilir yolu, iz tablosuyla onu bilgisayar gibi adım adım çalıştırmaktır.
- Komutların sırası programın anlamının parçasıdır; sırayı değiştirmek, hata vermeden sonucu değiştirebilir.
- Buyurgan programlama, 1945 tarihli EDVAC raporunda anlatılan von Neumann mimarisinin yansımasıdır. Backus 1977 Turing Ödülü konuşmasında bu tarzın programcıyı "her seferinde bir sözcük" düşünmeye bağladığını savundu.
- Diziler gibi başvuru tipleri atamayla kopyalanmaz; aynı veriye birden çok adla erişmek, uzak yerlerden yapılan değişikliklere kapı açar.
- Buyurgan kodun gücü doğrudanlık ve tam denetimdir; zayıflığı, program büyüdükçe durumu takip etmenin zorlaşmasıdır.
:::

## Kaynaklar

- [Microsoft Learn: Functional programming vs. imperative programming](https://learn.microsoft.com/en-us/dotnet/standard/linq/functional-vs-imperative-programming)
- [Microsoft Learn: A tour of the C# language](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/overview)
- [Wikipedia: Von Neumann architecture](https://en.wikipedia.org/wiki/Von_Neumann_architecture)
- [Wikipedia: Fortran](https://en.wikipedia.org/wiki/Fortran)
- [Wikipedia: Programming paradigm](https://en.wikipedia.org/wiki/Programming_paradigm)
