---
title: Programlama paradigmaları (Programming Paradigms)
description: Paradigma kavramı, buyurgan ve bildirimsel ayrımı, paradigma aileleri, aynı problemin beş farklı tarzla C# çözümü ve C# gibi çok paradigmalı dillerin paradigmaları nasıl karıştırdığı.
---

# Programlama paradigmaları (Programming Paradigms)

Aynı problemi çözen iki programın kodu birbirinden bambaşka görünebilir.

Bir programda bilgisayara yapılacak işler tek tek anlatılır. Bir başkasında yalnızca istenen sonuç tarif edilir. Biri işi küçük fonksiyonlara böler, öteki veriyi ve o veriyle çalışan işlemleri nesnelerin içinde bir araya getirir.

Peki aynı sonucu veren programlar neden bu kadar farklı yazılır? Çünkü bir problemi düşünmenin ve kodu düzenlemenin birden çok yolu vardır. Bu farklar zevk meselesi değildir; her biri programı kurmanın ayrı bir tarzıdır. Bu tarzlara programlama paradigması denir.

Bu sayfa bölümün giriş kapısıdır. Paradigmanın ne olduğunu, hangi büyük ailelere ayrıldığını ve bugünkü dillerin onları nasıl bir arada sunduğunu görürsünüz. Ardından küçük bir problemi C# ile beş farklı tarzla çözersiniz. Her tarzın ayrıntısı bu bölümün sonraki sayfalarında anlatılır.

::: info Bu konuda
- Paradigma nedir, neyi belirler ve terim nereden gelir
- Paradigma ile programlama dili arasındaki fark
- Büyük ayrım: Buyurgan (Imperative) ve Bildirimsel (Declarative) programlama
- Paradigma aileleri: Prosedürel (Procedural), Nesne Yönelimli (Object-Oriented), Fonksiyonel (Functional), Mantık (Logic) ve Sorgu Dilleri (Query Languages)
- Tek bir problemin beş tarzla C# çözümü
- Çok paradigmalı diller (Multi-Paradigm Languages) ve C#'ın paradigmaları nasıl karıştırdığı
- Neden tek bir "en iyi" paradigma yoktur
:::

## Paradigma (Paradigm) nedir?

Programlama paradigması (**programming paradigm**), bir programı düşünmenin ve düzenlemenin genel tarzıdır. Başka bir deyişle, program yazarken nasıl düşüneceğinizi belirleyen bir yaklaşımdır.

Bir paradigma size şu üç sorunun cevabını hazır verir:

1. **Program hangi parçalardan oluşur?** Komutlardan mı, fonksiyonlardan mı, nesnelerden mi, kurallardan mı?
2. **Veri nasıl değişir?** Değişkenlerin değeri yerinde mi güncellenir, yoksa her seferinde yeni bir değer mi üretilir?
3. **Bir sonraki adıma kim karar verir?** Adımları siz mi yazarsınız, yoksa dil ve altındaki sistem mi seçer?

### Gündelik bir benzetme

Bir arkadaşınıza evinizin yolunu tarif ettiğinizi düşünün. Bunu iki şekilde yapabilirsiniz.

**Birinci yol: adım adım tarif etmek.**

- Metrodan çık.
- Sağa dön.
- İkinci sokaktan sola gir.
- Üç blok yürü.

**İkinci yol: yalnızca adresi vermek.** Arkadaşınız haritayı açar ve yolu kendisi bulur.

İki yol da aynı eve götürür. Ama birincisinde yolun her adımından siz sorumlusunuz, ikincisinde yalnızca hedeften. Programlama paradigmaları da bu türden farklı sorumluluk paylaşımlarıdır: Bazıları bilgisayara ne yapacağını ve hangi sırayla yapacağını söyler, bazıları yalnızca istenen sonucu tarif eder ve yolu sisteme bırakır.

### Paradigma ile programlama dili aynı şey mi?

Hayır. İkisi farklı kavramlardır:

- **Programlama dili (Programming Language)**, kodu yazdığınız araçtır: C#, Java, JavaScript, Python gibi.
- **Paradigma (Paradigm)** ise o araçla nasıl düşündüğünüz, programı nasıl düzenlediğinizdir.

Bir dil bir paradigmayı kolaylaştırabilir ya da zorlaştırabilir, ama çoğu zaman tek bir paradigmaya kilitlemez. C# ile hem adım adım komutlar yazabilir hem de sınıflar ve fonksiyon zincirleri kurabilirsiniz.

### Terim nereden geliyor?

"Paradigma" sözcüğünü bilim dünyasında yaygınlaştıran, bilim tarihçisi Thomas Kuhn'dur. Kuhn, 1962'de yayımlanan *The Structure of Scientific Revolutions* kitabında bu sözcükle bir bilim topluluğunun problemlere bakarken paylaştığı ortak çerçeveyi anlatıyordu.

Sözcüğü programlamaya taşıyan isim Robert W. Floyd oldu. Floyd, 1978 Turing Ödülü'nü alırken yaptığı "The Paradigms of Programming" başlıklı konuşmada Kuhn'a gönderme yaptı. Konuşma 1979'da *Communications of the ACM* dergisinde yayımlandı.

Floyd'un örnekleri bugünkü büyük aileler değil, daha dar tekniklerdi: yapısal programlama (**structured programming**), dinamik programlama (**dynamic programming**) gibi. Ana fikri ise bugün de geçerlidir: İyi bir programcı birden çok paradigma bilir ve dilinin bu paradigmaları desteklemesini bekler.

::: tip Akılda tutun
Paradigma, programı neyin oluşturduğuna, verinin nasıl değiştiğine ve adımlara kimin karar verdiğine dair bir düşünme tarzıdır. Dil ise bu tarzı uygulamak için kullandığınız araçtır. Bir dil birden çok paradigmayı destekleyebilir.
:::

## Büyük ayrım: Buyurgan (Imperative) ve Bildirimsel (Declarative)

Paradigmalar genellikle iki büyük aileye ayrılır. Ayrımın ölçütü, yol tarifi benzetmesindeki sorudur: Adımları kim yazıyor?

### Buyurgan programlama (Imperative Programming)

Buyurgan programlamada bilgisayara sonuca nasıl ulaşacağını adım adım söylersiniz. Program, sırayla çalışan ve değişkenlerin değerini değiştiren komutlardan oluşur.

Örneğin bir listedeki çift sayıların toplamını bulmak için toplamı tutacak bir değişken açmak, listeyi sırayla dolaşmak, her sayının çift olup olmadığına bakmak ve toplamı güncellemek sizin işinizdir. Bu adımların kodunu aşağıdaki ilk çözümde göreceksiniz.

Ayrıntılar: [Buyurgan programlama](./imperative-programming).

### Bildirimsel programlama (Declarative Programming)

Bildirimsel programlamada ne istediğinizi tarif edersiniz; ona nasıl ulaşılacağına dil, kütüphane ya da altındaki motor karar verir.

Aynı problem bildirimsel tarzla şöyle söylenir: "Listedeki çift sayıları seç ve toplamlarını ver." Döngü kurmak, sayaç tutmak ya da bir toplam değişkenini güncellemek sizin işiniz değildir.

Ayrıntılar: [Bildirimsel programlama](./declarative-programming).

### İki yaklaşım yan yana

| Özellik | Buyurgan (Imperative) | Bildirimsel (Declarative) |
| --- | --- | --- |
| Neyi anlatır? | Sonuca nasıl ulaşılacağını | Hangi sonucun istendiğini |
| İşlem sırasına kim karar verir? | Siz | Dil, kütüphane ya da motor |
| Döngüleri kim yazar? | Siz | Motor, arka planda |
| Değişkenler | Değerleri adım adım güncellenir | Sizin kodunuzda genellikle güncellenmez |
| Tipik örnek | C'de bir `for` döngüsü | Bir SQL sorgusu, bir HTML sayfası |

Bu ayrımı ilk kez duyduğunuzda ikisi birbirinin tam zıttı gibi gelebilir. Aslında aralarında bir süreklilik vardır. En bildirimsel kodun altında bile bir yerde döngüler ve atamalar çalışır; fark, o döngüleri sizin değil bir motorun yazmasıdır. Bir SQL sorgusu yazdığınızda veritabanı arka planda pek çok adım atar, ama o adımları tek tek siz belirtmezsiniz.

Bu yüzden "bu kod ne kadar bildirimsel?" sorusu çoğu zaman "evet ya da hayır" sorusundan daha anlamlıdır.

## Paradigma aileleri

İki büyük ailenin altında daha belirli paradigmalar bulunur. Aşağıdaki ağaç, bu bölümde göreceğiniz paradigmaları ve her birinin temel yapı taşını gösterir:

<OopParadigmMapDiagram />

Şimdi dalları tek tek tanıyalım.

### Prosedürel programlama (Procedural Programming)

Prosedürel programlama, buyurgan programı adı olan ve tekrar tekrar çağrılabilen parçalara böler. Bu parçalara prosedür (**procedure**) denir.

Örneğin bir e-ticaret uygulamasında şu işleri ayrı prosedürler olarak yazabilirsiniz:

- ürünleri listelemek,
- sepete ürün eklemek,
- toplam fiyatı hesaplamak,
- sipariş oluşturmak.

Aynı işe yeniden ihtiyaç duyduğunuzda kodu baştan yazmazsınız; ilgili prosedürü çağırırsınız. Adımları hala siz yazdığınız için prosedürel programlama buyurgan ailenin bir dalıdır. C, Pascal ve Fortran bu tarzın klasik dilleridir.

Ayrıntılar: [Prosedürel programlama](./procedural-programming).

### Nesne yönelimli programlama (Object-Oriented Programming)

Nesne yönelimli programlama, kısaca **OOP**, veriyi ve o veri üzerinde çalışan davranışı nesne (**object**) adı verilen birimlerde birleştirir.

Bir kullanıcı nesnesi düşünün. Bu nesne veri olarak kullanıcının adını, soyadını ve e-posta adresini tutar. Aynı nesne giriş yapmak, profilini güncellemek ve şifresini değiştirmek gibi davranışları da taşır. Veri ve onunla ilgili kurallar aynı yerde durur.

Nesnelerin içinde yine buyurgan kod çalıştığı için OOP de buyurgan ailenin bir dalıdır. Sınıf (Class), nesne (Object), kapsülleme (Encapsulation), kalıtım (Inheritance), çok biçimlilik (Polymorphism) ve soyutlama (Abstraction) gibi temel kavramları [OOP Temel Kavramları](../02-core-concepts/) bölümünde tek tek göreceksiniz.

Ayrıntılar: [Nesne yönelimli programlama](./object-oriented-programming).

### Fonksiyonel programlama (Functional Programming)

Fonksiyonel programlama, programı değerleri değiştirmek yerine yeni değerler üreten fonksiyonların birleşimi olarak kurar. Küçük fonksiyonları art arda bağlarsınız ve yol boyunca hiçbir değişkenin değeri yerinde değiştirilmez. Bunun nasıl göründüğünü aşağıdaki beşinci çözümde göreceksiniz.

Bu tarzın iki önemli kavramı saf fonksiyonlar (**pure functions**) ve değişmezliktir (**immutability**). Ayrıntılar: [Fonksiyonel programlama](./functional-programming).

### Mantık programlama (Logic Programming)

Mantık programlamada program, olgular (**facts**) ve kurallardan (**rules**) oluşur. Programı çalıştırmak, bir sorunun bu kurallardan çıkıp çıkmadığını sormaktır.

Basit bir örnek:

- Olgu: Ali bir öğrencidir.
- Kural: Her öğrenci ders alabilir.
- Soru: Ali ders alabilir mi?

Siz yalnızca olguları ve kuralları yazarsınız; cevaba ulaşma yolunu sistem kendisi bulur. En bilinen mantık programlama dili Prolog'dur. Yapay zeka kursundaki [Çıkarım motorları](../../artificial-intelligence/03-fundamentals/inference-engines) konusu bu çalışma biçimini ayrıntılı anlatır.

### Sorgu dilleri (Query Languages)

Sorgu dilleri, bir veri kümesinden ne istediğinizi tarif etmenizi sağlar. Verinin nasıl getirileceğiyle değil, hangi verinin istendiğiyle ilgilenirsiniz. SQL bu ailenin en yaygın üyesidir.

Bir veritabanındaki aktif kullanıcıları listeleyen sorgu şöyledir:

```sql
SELECT *
FROM kullanicilar
WHERE aktif = 1;
```

Sorguyu sözcük sözcük okuyalım:

- `SELECT *` hangi sütunların getirileceğini söyler; `*` "hepsi" demektir.
- `FROM kullanicilar` verinin hangi tablodan alınacağını söyler.
- `WHERE aktif = 1` yalnızca bu koşula uyan satırların istendiğini söyler.

Tabloyu hangi sırayla okuyacağına ve bunu en hızlı nasıl yapacağına veritabanı motoru karar verir.

::: warning Sınıflandırmalar keskin değildir
Farklı kaynaklar bu ağacı biraz farklı çizer. Örneğin Microsoft'un LINQ belgeleri fonksiyonel programlamayı bildirimsel programlamanın bir biçimi olarak tanımlar, ama bazı kitaplar onu ayrı bir ana dal olarak gösterir. Bir dilin hangi kutuya ait olduğunu ezberlemeye çalışmayın; her paradigmanın hangi soruya hangi cevabı verdiğini anlamaya çalışın.
:::

## Tek problem, beş çözüm

Farkı görmenin en iyi yolu, aynı küçük problemi farklı tarzlarla çözmektir. Problemimiz şu: Bir sayı listesindeki çift sayıların toplamını bulun.

- Liste: `[3, 8, 5, 12, 7, 4]`
- Çift olanlar: 8, 12 ve 4
- Toplamları: 8 + 12 + 4 = **24**

Aşağıdaki örneklerin hepsi C# ile yazıldı ve her biri tek başına bir programdır. Bir örneği denemek için kodu örneğin `cift.cs` adlı bir dosyaya kaydedip `dotnet run cift.cs` yazmanız yeterlidir.

Listeyi oluşturan `[3, 8, 5, 12, 7, 4]` yazımı, C# 12 ile gelen koleksiyon ifadesidir (**collection expression**): Köşeli parantez içindeki değerlerden bir dizi kurar.

### 1. Buyurgan (Imperative) çözüm

İlk çözüm, bilgisayara her adımı tek tek söyler:

```csharp
int[] sayilar = [3, 8, 5, 12, 7, 4];

int toplam = 0;                              // sonucu tutacak değişken
for (int i = 0; i < sayilar.Length; i++)     // 0'dan başlayıp her konumu dolaş
{
    if (sayilar[i] % 2 == 0)                 // 2'ye bölümünden kalan 0 ise sayı çifttir
    {
        toplam = toplam + sayilar[i];        // toplamı güncelle
    }
}

Console.WriteLine(toplam); // → 24
```

Kod şu sırayla çalışır:

1. `sayilar` adlı bir dizi oluşturulur.
2. `toplam` adlı bir değişken açılır ve başlangıç değeri 0 yapılır.
3. `for` döngüsü, `i` adlı bir sayaçla dizinin her konumuna sırayla bakar.
4. `if`, o konumdaki sayının çift olup olmadığını kontrol eder.
5. Sayı çiftse `toplam`'a eklenir.
6. Döngü bitince sonuç ekrana yazılır.

`toplam`'ın değeri, her çift sayı bulunduğunda değişir:

| Bulunan çift sayı | `toplam`'ın yeni değeri |
| --- | --- |
| 8 | 0 + 8 = 8 |
| 12 | 8 + 12 = 20 |
| 4 | 20 + 4 = 24 |

Burada her şey sizin elinizdedir ve programın anlamı komutların hangi sırayla çalıştığına bağlıdır. Değişkenlerin o anki değerlerine programın durumu (**state**) denir. Buyurgan programlama bu durumu adım adım değiştirerek sonuca ulaşır.

### 2. Prosedürel (Procedural) çözüm

İkinci çözüm aynı adımları kullanır, ama onları adı olan parçalara ayırır:

```csharp
int[] sayilar = [3, 8, 5, 12, 7, 4];

Console.WriteLine(CiftleriTopla(sayilar)); // → 24

static bool CiftMi(int sayi)               // tek bir sayının çift olup olmadığını söyler
{
    return sayi % 2 == 0;
}

static int CiftleriTopla(int[] liste)      // bir listedeki çiftlerin toplamını döndürür
{
    int toplam = 0;
    foreach (int sayi in liste)            // listedeki her sayı için
    {
        if (CiftMi(sayi))
        {
            toplam += sayi;                // toplam = toplam + sayi ile aynı
        }
    }
    return toplam;
}
```

Programın ana kısmı artık tek satırdır: `CiftleriTopla(sayilar)` çağrısı. Asıl iş iki prosedürde yapılır:

- **`CiftMi`**, kendisine verilen tek bir sayıya bakar. Sayı çiftse `true`, tekse `false` döndürür.
- **`CiftleriTopla`**, bir listenin tamamını dolaşır, her sayıyı `CiftMi`'ye sorar ve çift olanları toplar.

`CiftleriTopla`'nın içindeki `foreach` döngüsü, listenin her elemanını sırayla `sayi` değişkenine koyar. İlk çözümdeki `for`'dan farkı şudur: Konum sayacını (`i`) sizin tutmanız gerekmez.

Peki buyurgan çözümden farkı ne? Kod hala buyurgandır, çünkü adımları yine siz yazdınız. Fark, bu adımların artık adlandırılmış ve yeniden kullanılabilir olmasıdır. Başka bir listenin çiftlerini toplamak için aynı prosedürü yeniden çağırmanız yeter.

### 3. Nesne yönelimli (Object-Oriented) çözüm

Üçüncü çözüm, veriyi ve o veriyle ilgili işlemi tek bir yapıda toplar:

```csharp
var liste = new SayiListesi([3, 8, 5, 12, 7, 4]);  // listeyi taşıyan bir nesne oluştur

Console.WriteLine(liste.CiftlerinToplami()); // → 24

class SayiListesi
{
    private readonly int[] _sayilar;         // nesnenin sakladığı veri

    public SayiListesi(int[] sayilar)        // nesne oluşturulurken çalışır
    {
        _sayilar = sayilar;
    }

    public int CiftlerinToplami()            // nesnenin kendi verisiyle çalışan metot
    {
        int toplam = 0;
        foreach (int sayi in _sayilar)
        {
            if (sayi % 2 == 0)
            {
                toplam += sayi;
            }
        }
        return toplam;
    }
}
```

Kodu parça parça okuyalım:

1. **Sınıf (Class).** `class SayiListesi` bir sınıf tanımlar: Bir nesnenin hangi veriyi saklayacağını ve hangi işlemleri yapabileceğini söyleyen bir kalıp. Bu sınıfın sakladığı veri `_sayilar` dizisidir.
2. **Nesne (Object).** `new SayiListesi(...)` bu kalıptan bir nesne üretir; `liste` değişkeni o nesneyi tutar.
3. **Yapıcı (Constructor).** Sınıfla aynı adı taşıyan `public SayiListesi(int[] sayilar)`, nesne oluşturulurken bir kez çalışır. Dışarıdan gelen diziyi nesnenin kendi alanına, `_sayilar`'a koyar.
4. **Metot (Method).** `CiftlerinToplami`, nesnenin kendi verisiyle çalışan bir fonksiyondur. Onu `liste.CiftlerinToplami()` diye nesneye sorarak çağırırsınız.

Toplama işlemi artık dışarıdaki bağımsız bir prosedür değil, nesnenin kendi davranışıdır. Metodun içi ise hala aynı döngüdür.

Bu kadar küçük bir problemde sınıf fazlalık gibi durur. Nesne yönelimli tarzın değeri, program büyüdükçe ve veri ile kurallar çoğaldıkça ortaya çıkar. Sınıf, nesne ve yapıcı kavramları [Nesne yönelimli programlama](./object-oriented-programming) konusunda ve [OOP Temel Kavramları](../02-core-concepts/) bölümünde ayrıntılı anlatılır.

### 4. Bildirimsel (Declarative) çözüm

Dördüncü çözüm hiç döngü yazmaz; yalnızca ne istediğini söyler:

```csharp
int[] sayilar = [3, 8, 5, 12, 7, 4];

var ciftler = from s in sayilar      // sayilar içindeki her s için
              where s % 2 == 0       // yalnızca çift olanları al
              select s;              // ve onları seç

Console.WriteLine(ciftler.Sum()); // → 24
```

Bu yazım, C#'ın LINQ (**Language-Integrated Query**, dile tümleşik sorgu) özelliğinin sorgu sözdizimidir. Her parçanın görevi bellidir:

- `from s in sayilar`: Hangi veri kaynağıyla çalışıldığını söyler.
- `where s % 2 == 0`: Hangi koşulu sağlayan elemanların istendiğini söyler.
- `select s`: Sonuçta hangi değerin seçileceğini söyler.
- `Sum()`: Seçilen sayıların toplamını hesaplar.

Okunuşu neredeyse bir cümle gibidir: "Sayılardan çift olanları seç ve topla." Peki döngüyü kim yazıyor, toplamı kim tutuyor? Siz değil; LINQ kütüphanesi. Siz yalnızca istenen sonucun özelliğini tarif ettiniz.

Aynı istek, bir veritabanında SQL ile şöyle yazılır:

```sql
SELECT SUM(deger)
FROM sayilar
WHERE deger % 2 = 0;
-- → 24
```

Buradaki `SUM(deger)`, `deger` sütunundaki değerleri toplar; `WHERE` yalnızca çift değerleri hesaba katar. SQLite 3.54 ile çalıştırılan bu sorgu da `24` döndürür. Hangi satırların hangi sırayla okunacağına, gerekirse bir indeksin kullanılıp kullanılmayacağına veritabanı motoru karar verir.

### 5. Fonksiyonel (Functional) çözüm

Beşinci çözüm, işi küçük fonksiyonların birleşimi olarak kurar:

```csharp
int[] sayilar = [3, 8, 5, 12, 7, 4];

Func<int, bool> ciftMi = s => s % 2 == 0;   // fonksiyonu bir değişkene koy

int toplam = sayilar.Where(ciftMi).Sum();   // fonksiyonu başka bir fonksiyona ver

Console.WriteLine(toplam); // → 24
```

Bu kısa kodda dört yeni parça var:

1. **Lambda ifadesi (Lambda Expression).** `s => s % 2 == 0` adı olmayan, kısa bir fonksiyondur. "Bir `s` al, çift olup olmadığını söyle" diye okunur. Aynı işi ayrı bir metotla da yazabilirdiniz; lambda onu tek satıra indirir.
2. **`Func<int, bool>`.** "Bir `int` alıp bir `bool` döndüren fonksiyon" anlamına gelen tiptir. `ciftMi` değişkeni artık bir sayı değil, bir fonksiyon tutar.
3. **`Where`.** Kendisine verilen koşulu sağlayan elemanları süzer. Burada koşul `ciftMi`'dir, yani yalnızca çift sayılar kalır.
4. **`Sum`.** `Where`'in süzdüğü sayıları toplar.

Burada iki fonksiyonel fikir birlikte görünür. Birincisi, fonksiyonu bir sayı gibi bir değişkene koydunuz. İkincisi, onu `Where` adlı başka bir fonksiyona argüman olarak verdiniz. Hiçbir değişkenin değeri yerinde değiştirilmedi: `Where` yeni bir dizi üretti, `Sum` da ondan yeni bir değer. Bu fikirler [Fonksiyonel programlama](./functional-programming) konusunda ayrıntılı anlatılır.

Dördüncü ve beşinci çözüm birbirine çok benziyor, çünkü C#'ta ikisi aynı mekanizmayı kullanır: Derleyici `from ... where ... select` sorgusunu `Where` gibi metot çağrılarına çevirir. Fark vurgudadır. Bildirimsel bakış "ne istiyorum?" sorusuna, fonksiyonel bakış "hangi fonksiyonları birleştiriyorum?" sorusuna odaklanır.

### Beş çözümü yan yana koymak

| Tarz | Programın yapı taşı | Durum değişiyor mu? | Adımları kim yazıyor? |
| --- | --- | --- | --- |
| Buyurgan (Imperative) | Komut | Evet, `toplam` ve `i` güncelleniyor | Siz |
| Prosedürel (Procedural) | Prosedür (`CiftleriTopla`) | Evet, ama prosedürün içinde | Siz, adlandırılmış parçalar halinde |
| Nesne yönelimli (Object-Oriented) | Nesne (`SayiListesi`) | Evet, ama nesnenin içinde | Siz, nesnenin metotlarında |
| Bildirimsel (Declarative) | Sorgu (`from ... where`) | Sizin kodunuzda hayır | LINQ kütüphanesi ya da veritabanı |
| Fonksiyonel (Functional) | Fonksiyon (`ciftMi`, `Where`, `Sum`) | Hayır, yeni değerler üretiliyor | Fonksiyonları siz birleştiriyorsunuz |

Beş çözümün beşi de aynı cevabı, 24'ü verdi. Peki hangisi doğru? Kısa cevap: Problem büyüdükçe ve değiştikçe fark ortaya çıkar. Aynı problemi daha gerçekçi bir boyutta prosedürel, fonksiyonel ve nesne yönelimli olarak çözen bir karşılaştırma [OOP ve diğer paradigmaların karşılaştırılması](./paradigm-comparison) konusundadır.

::: tip Akılda tutun
Aynı problemin her paradigmada bir çözümü vardır. Paradigmalar sonucu değil, sonuca giden yolu, yani kodun nasıl düzenlendiğini ve nasıl değiştirileceğini belirler.
:::

## Çok paradigmalı diller (Multi-Paradigm Languages)

Bazı diller tek bir paradigmaya yakın durur:

- **Haskell**, değişkenlerin yerinde değiştirilmediği saf fonksiyonel bir dildir.
- **Smalltalk**, programı baştan sona nesneler üzerine kurar.

Bugün yaygın kullanılan dillerin çoğu ise birden çok paradigmayı destekler. Bunlara çok paradigmalı diller denir. C#, JavaScript ve Python bu gruptadır.

### C# neden çok paradigmalı bir dildir?

Microsoft'un C# turu dili şöyle tanımlar: "Based on object-oriented principles, it incorporates many features from other paradigms, not least functional programming." Yani C# nesne yönelimli ilkeler üzerine kuruludur, ama başka paradigmalardan, özellikle fonksiyonel programlamadan pek çok özellik alır.

Bu yüzden C# ile:

- `if`, `for` ve `while` kullanarak buyurgan (imperative) kod,
- metotlar yazarak prosedürel (procedural) kod,
- sınıflar ve nesnelerle nesne yönelimli (object-oriented) kod,
- lambda ifadeleri ve LINQ metotlarıyla fonksiyonel (functional) kod,
- LINQ sorgularıyla bildirimsel (declarative) kod

yazabilirsiniz. Yukarıdaki beş çözümün beşi de aynı dilde yazılabildi.

### C# sürümler boyunca

Bu karışım bir günde oluşmadı. Aşağıdaki zaman çizelgesi, C#'ın sürümler boyunca hangi paradigmalardan özellik aldığını gösterir:

<OopCsharpParadigmTimelineDiagram />

- **C# 1.0 (2002)** sınıflar, arayüzler ve klasik buyurgan deyimlerle (`if`, `for`, `while`) geldi. Microsoft'un sürüm geçmişi, dilin o zamanki tasarım hedefini "basit, modern, genel amaçlı nesne yönelimli bir dil" olarak aktarır.
- **C# 3.0 (2007)** LINQ sorgularını, lambda ifadelerini ve uzantı metotlarını (**extension methods**) getirdi. Aynı belge, bu sürümün C#'ı "melez bir nesne yönelimli ve fonksiyonel dil" yapmanın temelini attığını söyler.
- **C# 7.0 (2017)** örüntü eşlemeyi (**pattern matching**) ekledi: veriyi biçimine göre inceleyip karar veren bir sözdizimi.
- **C# 9 (2020)** iki özellik getirdi. Record tipleri, değişmez veri modelleri kurmayı kolaylaştırdı. Üst düzey deyimler (**top-level statements**) ise programı bir sınıf ve `Main` metodu yazmadan doğrudan başlatmayı mümkün kıldı. Bu kurstaki bütün örnekler üst düzey deyimlerle yazılır.
- **C# 12 (2023)** yukarıdaki `[3, 8, 5]` yazımını mümkün kılan koleksiyon ifadelerini ekledi.

### Bir C# programında paradigmalar yan yana

Gerçek bir C# programında bu tarzlar ayrı dosyalarda değil, çoğu zaman aynı birkaç satırda karşınıza çıkar. Aşağıdaki küçük program bir alışveriş sepetini işler. Sepette üç ürün var:

- Defter: 45 TL, 3 adet
- Kalem: 12 TL, 10 adet
- Silgi: 8 TL, 0 adet

Program sepetin genel toplamını hesaplar, stokta olan ürünleri listeler ve her ürünün stok durumunu yazar:

```csharp
List<Urun> sepet =
[
    new("Defter", 45m, 3),
    new("Kalem", 12m, 10),
    new("Silgi", 8m, 0)
];

decimal genelToplam = 0;                                      // buyurgan: durum ve döngü
foreach (Urun urun in sepet)
{
    genelToplam += urun.Fiyat * urun.Adet;
}
Console.WriteLine($"Genel toplam: {genelToplam}");

var stoktakiler = sepet.Where(u => u.Adet > 0).Select(u => u.Ad); // fonksiyonel: lambda ve LINQ
Console.WriteLine(string.Join(", ", stoktakiler));

foreach (Urun urun in sepet)
{
    string durum = urun.Adet switch                           // örüntü eşleme
    {
        0 => "tükendi",
        < 5 => "azaldı",
        _ => "yeterli"
    };
    Console.WriteLine($"{urun.Ad}: {durum}");
}

record Urun(string Ad, decimal Fiyat, int Adet);              // değişmez veri tipi
```

```text
Genel toplam: 255
Defter, Kalem
Defter: azaldı
Kalem: yeterli
Silgi: tükendi
```

Programı parça parça izleyelim.

**1. Veri tipi (Record).** En alttaki `record Urun(...)` satırı, ürünleri temsil eden tipi tanımlar: Her ürünün bir adı, bir fiyatı ve bir adedi vardır. `record`, veri taşımak için tasarlanmış bir tip türüdür. `45m` içindeki `m`, sayının para hesaplarına uygun `decimal` tipinde olduğunu söyler.

**2. Buyurgan (Imperative) kısım.** İlk `foreach` döngüsü her ürünün fiyatını adediyle çarpar ve sonucu `genelToplam`'a ekler. `genelToplam`'ın değeri her üründe güncellendiği için bu tarz buyurgandır: 45 × 3 + 12 × 10 + 8 × 0 = 255.

**3. Fonksiyonel (Functional) kısım.** Sonraki satır iki LINQ metodunu art arda bağlar:

```csharp
var stoktakiler = sepet.Where(u => u.Adet > 0).Select(u => u.Ad);
```

- `Where(u => u.Adet > 0)` adedi sıfırdan büyük ürünleri süzer.
- `Select(u => u.Ad)` süzülen her üründen yalnızca adını alır.

Hiçbir ürünün bilgisi değiştirilmez, hiçbir değişken güncellenmez; sonuç yeni bir dizidir.

**4. Örüntü eşleme (Pattern Matching).** Son döngüdeki `switch` ifadesi her ürünün adedine bakıp bir durum seçer:

```csharp
string durum = urun.Adet switch
{
    0 => "tükendi",
    < 5 => "azaldı",
    _ => "yeterli"
};
```

- `0` tam olarak sıfıra karşılık gelir.
- `< 5` beşten küçük değerlere karşılık gelir.
- `_` geri kalan her şeyi karşılar.

Kollar yukarıdan aşağı denenir ve ilk eşleşen kol seçilir. Defter'in adedi 3 olduğu için `< 5` kolu seçilir ve "azaldı" yazılır.

Tek bir dosyada buyurgan döngü, fonksiyonel zincir, örüntü eşleme ve nesne yönelimli bir veri tipi bir arada çalıştı. Bu, gerçek projelerin olağan halidir.

JavaScript de çok paradigmalı bir dildir; aynı türden bir karşılaştırmayı JavaScript ile görmek isterseniz [JavaScript'in özellikleri](../../javascript/01-introduction/features) sayfasındaki "Çok paradigmalı" başlığına bakabilirsiniz.

::: warning Bir dili tek bir paradigmayla eşitlemeyin
"C# nesne yönelimli bir dildir" cümlesi doğrudur ama eksiktir. C#'ta yazdığınız her satırın bir sınıfın içinde olması gerektiğini, LINQ'in ya da lambda'ların "C# tarzı" olmadığını düşünürseniz dilin size sunduğu araçların yarısını kullanmazsınız. Doğru soru "bu dil hangi paradigmaya ait?" değil, "bu problem için dilin hangi tarzını kullanmalıyım?" sorusudur.
:::

## Neden birden çok paradigma var?

Tek bir "en iyi" yol olsaydı, herkes onu kullanırdı. Ama her problem aynı şekilde değildir: Bazıları adım adım ilerlemeyi, bazıları çok sayıda veriyi ve kuralı düzenli tutmayı, bazıları da büyük bir veri kümesini sorgulamayı gerektirir. Her paradigma farklı türden bir karmaşıklığı daha iyi yönetir ve bunun karşılığında bir bedel öder:

- **Buyurgan (Imperative)** kod, makinenin gerçekte nasıl çalıştığına en yakın olandır. Performansın her adımını denetlemeniz gerektiğinde, örneğin bir oyun motorunun en sık çalışan döngüsünde, bu yakınlık değerlidir. Bedeli: Büyük programlarda hangi değişkenin ne zaman değiştiğini takip etmek zorlaşır.
- **Prosedürel (Procedural)** kod, tekrarlanan adımları adlandırıp yeniden kullanmayı sağlar. Küçük ve orta boy programlar, betikler ve sistem yazılımları için hala doğal bir seçimdir. Bedeli: Veri ile onu değiştiren prosedürler ayrı durduğu için program büyüdükçe hangi prosedürün hangi veriye dokunduğunu izlemek zorlaşır.
- **Nesne yönelimli (Object-Oriented)** kod, verinin kurallarını o verinin yanına koyar. Çok sayıda kişinin uzun yıllar boyunca değiştirdiği büyük uygulamalarda bu düzen işi kolaylaştırır. Bedeli: Gereksiz sınıflar küçük bir işi karmaşıklaştırır.
- **Fonksiyonel (Functional)** kod, yan etkileri (**side effects**) azaltır. Bir fonksiyonun sonucu yalnızca girdilerine bağlı olunca onu test etmek ve aynı anda çalışan iş parçacıkları arasında paylaşmak kolaylaşır. Bedeli: Her şeyi fonksiyon zincirine sıkıştırmak kodu okunmaz hale getirebilir.
- **Bildirimsel (Declarative)** kod, sık yapılan bir işi bir motora devreder. Veritabanı sorguları (SQL), sayfa yapısı ve görünümü (HTML ve CSS) ve metin arama gibi işlerde motor çoğu zaman sizden daha iyi bir yol bulur. Bedeli: Arka planda motorun ne yaptığını görmek zorlaşır.

Bu liste bir sıralama değildir. Nesne yönelimli programlamanın güçlü ve zayıf yanları bu bölümün [OOP'nin avantajları](./advantages) ve [OOP'nin dezavantajları](./disadvantages) konularında ayrıca tartışılır.

::: warning Tek bir paradigmayı her probleme uygulamak
Yeni bir paradigmayı öğrenen birinin sık yaptığı hata, her şeyi onunla çözmeye çalışmaktır: üç satırlık bir hesap için beş sınıf yazmak ya da doğası gereği adım adım ilerleyen bir işi zorla tek bir fonksiyon zincirine sıkıştırmak. Sonuç, okunması asıl problemden daha zor bir koddur. Önce problemin şekline bakın, sonra o şekle uyan tarzı seçin.
:::

::: tip Akılda tutun
Bir problemi çözmeye başlamadan önce kendinize şunu sorun: "Bu problemi en anlaşılır ve en kolay değiştirilebilir şekilde hangi tarzla çözerim?"
:::

## Bu bölümde sırada ne var?

Bu sayfa haritayı çizdi. Sonraki dört sayfa, OOP'ye geçmeden önce diğer paradigmaları tek tek tanıtır:

1. [Buyurgan programlama (Imperative Programming)](./imperative-programming): durum, atama, döngüler ve von Neumann makinesi.
2. [Prosedürel programlama (Procedural Programming)](./procedural-programming): programı prosedürlere bölmek ve veri ile fonksiyonların ayrılığı.
3. [Bildirimsel programlama (Declarative Programming)](./declarative-programming): SQL, HTML ve CSS, düzenli ifadeler, LINQ ve yapılandırma dosyaları.
4. [Fonksiyonel programlama (Functional Programming)](./functional-programming): saf fonksiyonlar, değişmezlik ve fonksiyonları değer olarak kullanmak.

Ardından [Nesne yönelimli programlama (Object-Oriented Programming)](./object-oriented-programming) konusuyla OOP'nin kendisine geçilir.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Paradigma | Paradigm | Bir programı düşünmenin ve düzenlemenin genel tarzı. |
| Programlama dili | Programming language | Kodu yazmak için kullanılan araç; bir dil birden çok paradigmayı destekleyebilir. |
| Buyurgan programlama | Imperative programming | Bilgisayara sonuca nasıl ulaşacağını adım adım söyleyen, durumu değiştiren komutlarla programlama. |
| Bildirimsel programlama | Declarative programming | Ne istendiğini tarif eden, adımları dile ya da motora bırakan programlama. |
| Prosedürel programlama | Procedural programming | Buyurgan programı adlandırılmış, yeniden kullanılabilir prosedürlere bölen tarz. |
| Nesne yönelimli programlama | Object-oriented programming (OOP) | Veriyi ve davranışı nesnelerde birleştiren tarz. |
| Fonksiyonel programlama | Functional programming | Programı yeni değerler üreten fonksiyonların birleşimi olarak kuran tarz. |
| Mantık programlama | Logic programming | Programı olgular ve kurallar olarak yazan, çalıştırmayı soru sormak olarak gören tarz. |
| Sorgu dili | Query language | Bir veri kümesinden ne istendiğini tarif eden dil; SQL gibi. |
| Çok paradigmalı dil | Multi-paradigm language | Birden çok paradigmayı destekleyen dil; C#, JavaScript ve Python gibi. |
| Durum | State | Bir programdaki değişkenlerin belirli bir andaki değerlerinin tamamı. |
| Sınıf | Class | Bir nesnenin hangi veriyi saklayacağını ve hangi işlemleri yapabileceğini tanımlayan kalıp. |
| Nesne | Object | Bir sınıftan üretilen, veriyi ve davranışı bir arada taşıyan birim. |
| Metot | Method | Bir sınıfın içinde tanımlanan fonksiyon. |
| Yapıcı | Constructor | Nesne oluşturulurken bir kez çalışan özel metot. |
| Lambda ifadesi | Lambda expression | Adı olmayan, kısa yazılan fonksiyon: `s => s % 2 == 0`. |
| Yan etki | Side effect | Bir fonksiyonun sonuç döndürmek dışında programın durumunu ya da dış dünyayı değiştirmesi. |
| Saf fonksiyon | Pure function | Aynı girdiye her zaman aynı sonucu veren ve yan etkisi olmayan fonksiyon. |
| Değişmezlik | Immutability | Oluşturulan bir değerin sonradan değiştirilmemesi. |
| LINQ | Language-Integrated Query | C#'ta veri kaynaklarını dilin içinden sorgulamayı sağlayan özellik. |
| Örüntü eşleme | Pattern matching | Bir değeri biçimine göre inceleyip karar veren sözdizimi. |
| Koleksiyon ifadesi | Collection expression | C# 12 ile gelen `[1, 2, 3]` biçimindeki koleksiyon yazımı. |
| Üst düzey deyimler | Top-level statements | C# programını bir sınıf ve `Main` metodu yazmadan başlatmayı sağlayan özellik (C# 9). |

## Özet

::: tip Özet
- Paradigma (Paradigm), programı neyin oluşturduğuna, verinin nasıl değiştiğine ve adımlara kimin karar verdiğine dair bir düşünme tarzıdır; dil ise bu tarzı uygulamanın aracıdır.
- Terim programlamaya Robert W. Floyd'un 1978 Turing Ödülü konuşmasıyla girdi; Floyd, Thomas Kuhn'un 1962 tarihli kitabındaki paradigma kavramına gönderme yaptı.
- Paradigmalar iki büyük aileye ayrılır: Buyurgan (Imperative) aile adımları söyler (prosedürel ve nesne yönelimli), Bildirimsel (Declarative) aile sonucu tarif eder (fonksiyonel, mantık ve sorgu dilleri). Bu sınıflandırma kaynaktan kaynağa biraz değişir.
- Çift sayıların toplamı gibi küçük bir problem beş tarzla da çözülebilir; tarzlar sonucu değil, kodun düzenini ve nasıl değiştirileceğini belirler.
- Bugünkü dillerin çoğu çok paradigmalıdır (Multi-Paradigm). C# nesne yönelimli ilkeler üzerine kuruludur, ama C# 3.0'dan (2007) bu yana LINQ ve lambda'larla, sonraki sürümlerde örüntü eşleme ve record tipleriyle başka paradigmalardan özellikler almıştır.
- Tek bir en iyi paradigma yoktur; her biri farklı türden bir karmaşıklığı yönetir ve bir bedel taşır. Önce problemin şekline bakın, sonra ona uyan tarzı seçin.
:::

## Kaynaklar

- [Microsoft Learn: A tour of the C# language](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/overview)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Microsoft Learn: Functional programming vs. imperative programming](https://learn.microsoft.com/en-us/dotnet/standard/linq/functional-vs-imperative-programming)
- [Microsoft Learn: Write LINQ queries in C#](https://learn.microsoft.com/en-us/dotnet/csharp/linq/get-started/write-linq-queries)
- [Wikipedia: Programming paradigm](https://en.wikipedia.org/wiki/Programming_paradigm)
- [The Morning Paper: The paradigms of programming (Floyd, CACM 1979)](https://blog.acolyer.org/2018/01/29/the-paradigms-of-programming/)
