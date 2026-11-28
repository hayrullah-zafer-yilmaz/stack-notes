---
title: Bildirimsel programlama (Declarative Programming)
description: Nasıl yerine ne istendiğini yazmak; bildirimsel kodun altındaki motorlar, SQL, HTML ve CSS, düzenli ifadeler, C#'ta LINQ sorgu sözdizimi, yapılandırma dosyaları, mantık programlama ve bildirimsel yaklaşımın artıları ile tuzakları.
---

# Bildirimsel programlama (Declarative Programming)

Bir restoranda garsona "fırını 200 dereceye ısıt, tavaya yağ koy, soğanı üç dakika kavur" demezsiniz. "Bir mercimek çorbası lütfen" dersiniz; mutfağın nasıl çalışacağı mutfağın işidir. Bildirimsel programlama da böyle çalışır: Ne istediğinizi tarif edersiniz, ona nasıl ulaşılacağına dil ya da altındaki motor karar verir.

Farkında olmasanız da bildirimsel kodu muhtemelen zaten kullandınız: Bir web sayfasının HTML'i, bir veritabanı sorgusu ya da bir ayar dosyası bildirimseldir. Bu sayfada bu örnekleri tek tek inceleyecek, C#'ta LINQ ile bildirimsel sorgular yazacak ve bu yaklaşımın sizi nerede şaşırtabileceğini göreceksiniz.

::: info Bu konuda
- Ne ile nasıl arasındaki fark
- Bildirimsel kodun altında çalışan motorlar
- SQL ile veri sorgulamak
- HTML ve CSS: sayfanın yapısını ve görünüşünü tarif etmek
- Düzenli ifadelerle metin desenlerini tarif etmek
- C#'ta LINQ sorgu sözdizimi ve ertelenmiş çalışma
- Yapılandırma dosyaları ve mantık programlama
- Bildirimsel yaklaşımın artıları ve tuzakları
:::

## Ne, nasıl değil

[Buyurgan programlama](./imperative-programming) konusunda programın bir komutlar dizisi olduğunu gördünüz: Durum adım adım değiştirilir, sonuç bu adımların sonunda ortaya çıkar. Bildirimsel programlamada (**declarative programming**) ise program, istenen sonucun bir tarifidir. Adımlar yine vardır, ama onları siz yazmazsınız.

Somut bir istek düşünelim: "Puanı 50 ve üstü olan öğrencilerin adlarını, puana göre büyükten küçüğe sıralı istiyorum." Bu isteğin iki yazılışı aşağıda yan yana:

<OopWhatVsHowDiagram />

Soldaki yazılış bir algoritmadır; altı adımın her biri sizin sorumluluğunuzdadır. Sağdaki yazılış ise bir özelliktir: Sonuç hangi öğrencileri içermeli ve hangi sırada olmalı? Listeyi kim oluşturacak, döngü kaç kez dönecek, sıralama hangi yöntemle yapılacak? Bu soruların cevabı sağdaki kodda yazmaz.

İki yazılışı ayırt etmek için kendinize şunu sorabilirsiniz: Bu kodu okuyan biri sonucun ne olduğunu mu görüyor, yoksa sonuca nasıl gidildiğini mi? İlki bildirimsel, ikincisi buyurgan bir okumadır.

::: tip Akılda tutun
Buyurgan kod sonuca giden yolu, bildirimsel kod sonucun kendisini tarif eder. Bildirimsel kodda "nasıl" sorusunun cevabı ortadan kalkmaz, yalnızca başkasına devredilir.
:::

## Her bildirimsel dilin altında bir motor vardır

"Nasıl" sorusunu kim cevaplıyor? Her bildirimsel dilin arkasında, tarifinizi alıp buyurgan adımlara çeviren bir motor (**engine**) çalışır:

<OopDeclarativeEngineDiagram />

Bu tablo bildirimsel programlamanın en önemli gerçeğini gösterir: Bildirimsel kod, buyurgan kodun yerini almaz, onun üzerinde durur. Veritabanı motoru da tarayıcı da düzenli ifade motoru da sonunda döngüler, karşılaştırmalar ve atamalar çalıştırır. Bildirimsel yaklaşımın değeri, bu adımları sizin yerinize çoğu zaman daha iyi yazan bir uzmanın, yani motorun olmasıdır.

Aşağıda bu motorların her birine ve onlara verdiğiniz tariflere bakalım.

## SQL: veriden ne istediğinizi söylemek

SQL (**Structured Query Language**), ilişkisel veritabanlarından veri sorgulamak için kullanılan dildir. 1970'lerin başında IBM'de Donald D. Chamberlin ve Raymond F. Boyce tarafından geliştirildi; ilk adı SEQUEL'di ve 1974 tarihli bir makaleyle tanıtıldı. 1986'da ANSI standardı oldu. SQL bugün de bildirimsel programlamanın en yaygın örneğidir.

Aşağıdaki SQL betiği bir öğrenci tablosu oluşturur, içine dört satır ekler ve yukarıdaki isteği sorar:

```sql
CREATE TABLE ogrenciler (ad TEXT, sehir TEXT, puan INTEGER);

INSERT INTO ogrenciler VALUES
  ('Ayşe', 'İzmir', 92),
  ('Mehmet', 'Ankara', 67),
  ('Zeynep', 'İzmir', 78),
  ('Can', 'Bursa', 45);

SELECT ad, puan          -- hangi sütunlar?
FROM ogrenciler          -- hangi tablodan?
WHERE puan >= 50         -- hangi satırlar?
ORDER BY puan DESC;      -- hangi sırada?
```

SQLite 3.54 ile çalıştırıldığında sorgunun çıktısı:

```text
ad      puan
------  ----
Ayşe      92
Zeynep    78
Mehmet    67
```

`SELECT` sorgusunun her satırı sonucun bir özelliğini anlatır: hangi sütunlar, hangi tablo, hangi satırlar, hangi sıra. Sorguda hiçbir döngü, sayaç ya da geçici liste yoktur. Tablonun bir milyon satırı olsaydı sorgu aynı kalırdı. Değişen, veritabanı motorunun seçtiği yol olurdu: Belki `puan` sütununda bir indeks (**index**) kullanır ve yalnızca 50'nin üstündeki satırlara doğrudan gider, belki tabloyu baştan sona tarar. Bu yola sorgu planı (**query plan**) denir ve onu siz değil, motor hazırlar.

SQL tamamen bildirimsel değildir; birçok veritabanı SQL'e değişkenler, döngüler ve prosedürler de ekler. Ama dilin kalbi olan `SELECT` sorgusu, bildirimsel düşüncenin en saf örneklerinden biridir.

## HTML ve CSS: sayfayı tarif etmek

Bir web sayfasının iskeleti HTML ile, görünüşü CSS ile yazılır. İkisi de bildirimseldir:

```html
<nav>
  <a href="/">Ana sayfa</a>
  <a href="/kurslar">Kurslar</a>
</nav>
```

```css
nav {
  display: flex;       /* bağlantılar yan yana dizilsin */
  gap: 16px;           /* aralarında 16 piksel boşluk olsun */
}
```

HTML, sayfada ne olduğunu söyler: içinde iki bağlantı bulunan bir gezinme alanı. CSS, bu alanın nasıl görünmesi gerektiğini söyler: öğeler yan yana, aralarında 16 piksel. Hiçbir yerde "ilk bağlantıyı 0. piksele çiz, genişliğini ölç, ikincisini 16 piksel sağına koy" yazmaz. Bu hesapları tarayıcının yerleşim motoru yapar. Ekran daraldığında, yazı tipi değiştiğinde ya da bir bağlantının metni uzadığında hesabı yeniden yapan da odur; sizin kodunuz değişmez.

HTML, CSS ve JavaScript'in birlikte nasıl çalıştığı JavaScript kursunun [JavaScript ve HTML ilişkisi](../../javascript/01-introduction/javascript-and-html) ve [JavaScript ve CSS ilişkisi](../../javascript/01-introduction/javascript-and-css) konularında ayrıntılı anlatılır.

## Düzenli ifadeler: metin desenini tarif etmek

Düzenli ifade (**regular expression**, kısaca **regex**), bir metin deseninin tarifidir. Bir metinde aradığınız şeyin nasıl göründüğünü yazarsınız; onu bulmak düzenli ifade motorunun işidir. .NET'te bu motor `System.Text.RegularExpressions` ad alanındaki `Regex` sınıfıyla kullanılır.

Aşağıdaki program, bir metindeki `gg.aa.yyyy` biçimindeki tarihleri bulur:

```csharp
using System.Text.RegularExpressions;

string metin = "Teslim tarihleri: 05.03.2026, 18.04.2026 ve 2026-05-30.";

foreach (Match eslesme in Regex.Matches(metin, @"\d{2}\.\d{2}\.\d{4}"))
{
    Console.WriteLine(eslesme.Value);
}
```

```text
05.03.2026
18.04.2026
```

Desen `\d{2}\.\d{2}\.\d{4}` şöyle okunur: iki rakam (`\d{2}`), bir nokta (`\.`), iki rakam, bir nokta, dört rakam. Noktanın önündeki ters bölü işareti gereklidir, çünkü düzenli ifadelerde tek başına nokta "herhangi bir karakter" anlamına gelir. Desenin başındaki `@` işareti, C#'ın ters bölü işaretlerini olduğu gibi bırakmasını sağlar.

`Regex.Matches` metni tarar ve desene uyan her parçayı döndürür. Üçüncü tarih (`2026-05-30`) farklı bir biçimde yazıldığı için desene uymaz ve listede yoktur. Aynı işi buyurgan kodla yapmak isteseydiniz, metni karakter karakter dolaşan, rakam sayan, noktaları kontrol eden ve yarım kalan eşleşmeleri geri alan bir döngü yazmanız gerekirdi. Deseni tarif etmek, o döngüyü yazmaktan çok daha kısadır.

::: danger Güvenilmeyen girdiyle düzenli ifade
Microsoft'un .NET belgeleri, `System.Text.RegularExpressions`'ın güvenilmeyen girdiyle sınırsız kullanımının uygulamayı hizmet reddi (**denial of service**) saldırılarına açabileceği konusunda uyarır. Bazı desenler, özel hazırlanmış bir metin karşısında motorun çok uzun süre denemeler yapmasına yol açar ve bu sürede sunucunuz başka isteklere cevap veremez. Bildirimsel desen kısa görünse de motorun harcayacağı emek görünmez. Kullanıcıdan gelen metinlerde düzenli ifade kullanmadan önce Microsoft'un "Best practices for regular expressions in .NET" rehberindeki önlemleri uygulayın.
:::

## C#'ta LINQ sorgu sözdizimi

C# 3.0 (2007) ile gelen LINQ (**Language-Integrated Query**), SQL'e benzeyen bildirimsel sorguları doğrudan C# kodunun içine taşır. Aynı sözdizimi bellekteki listeler, XML belgeleri ve veritabanları için kullanılabilir.

Yukarıdaki öğrenci sorgusunu bu kez bellekteki bir C# listesi üzerinde yazalım:

```csharp
List<Ogrenci> ogrenciler =
[
    new("Ayşe", "İzmir", 92),
    new("Mehmet", "Ankara", 67),
    new("Zeynep", "İzmir", 78),
    new("Can", "Bursa", 45)
];

var gecenler = from o in ogrenciler           // ogrenciler içindeki her o için
               where o.Puan >= 50             // puanı 50 ve üstü olanları al
               orderby o.Puan descending      // puana göre azalan sırala
               select o.Ad;                   // yalnızca adlarını seç

Console.WriteLine(string.Join(", ", gecenler)); // → Ayşe, Zeynep, Mehmet

record Ogrenci(string Ad, string Sehir, int Puan);
```

En alttaki `record Ogrenci(...)` satırı adı, şehri ve puanı olan bir veri tipi tanımlar; `new("Ayşe", "İzmir", 92)` bu tipten bir öğrenci oluşturur. Sorgunun dört satırı SQL sorgusuyla neredeyse birebir örtüşür: `from` kaynağı, `where` koşulu, `orderby` sırayı, `select` sonucun biçimini söyler. `string.Join` ise sonuçtaki adları aralarına virgül koyarak tek bir metinde birleştirir.

Aynı sonucu buyurgan yoldan elde etmek için şunu yazmanız gerekirdi:

```csharp
List<Ogrenci> secilenler = [];
foreach (Ogrenci o in ogrenciler)                       // her öğrenciye bak
{
    if (o.Puan >= 50)
    {
        secilenler.Add(o);                              // uygunsa geçici listeye ekle
    }
}

secilenler.Sort((a, b) => b.Puan.CompareTo(a.Puan));    // büyükten küçüğe sırala

List<string> adlar = [];
foreach (Ogrenci o in secilenler)                       // sıralı listeden adları topla
{
    adlar.Add(o.Ad);
}

Console.WriteLine(string.Join(", ", adlar)); // → Ayşe, Zeynep, Mehmet
```

(Bu örnek, öğrenci listesinin ve `Ogrenci` tipinin bir önceki programdaki gibi tanımlandığını varsayar.) Sonuç aynıdır, ama kodun büyük kısmı istekle değil, düzenekle ilgilidir: iki geçici liste, iki döngü ve sıralama için bir karşılaştırma fonksiyonu. `CompareTo` iki puanı karşılaştırır; `b` ile `a`'nın yer değiştirmesi sıralamayı büyükten küçüğe çevirir. Bu satırların her biri bir hata fırsatıdır. LINQ sorgusunda ise bu düzeneğin hiçbiri görünmez.

### Sorgu sözdizimi aslında metot çağrısıdır

Microsoft'un belgeleri bu konuda açıktır: "The C# compiler translates query syntax into method calls." Yani derleyici `from ... where ... select` yazımını `Where`, `OrderByDescending`, `Select` gibi metot çağrılarına çevirir. Belgeye göre sorgu sözdizimi ve metot sözdizimi anlamca aynıdır; sorgu sözdizimi çoğu zaman yalnızca daha kolay okunur. Yukarıdaki sorgu, metot sözdizimiyle şöyle yazılır:

```csharp
var gecenler = ogrenciler
    .Where(o => o.Puan >= 50)
    .OrderByDescending(o => o.Puan)
    .Select(o => o.Ad);
```

Bu ikinci yazılış, fonksiyonları başka fonksiyonlara argüman olarak verdiği için fonksiyonel programlamanın tipik bir görüntüsüdür. LINQ'in hem bildirimsel hem fonksiyonel sayılmasının nedeni budur; Microsoft'un belgeleri de LINQ'i "bildirimsel, fonksiyonel programlamanın bir biçimi" olarak tanımlar. Metot sözdizimi [Fonksiyonel programlama](./functional-programming) konusunda ayrıntılı ele alınır.

### Ertelenmiş çalışma

LINQ sorgularının ilk karşılaşıldığında şaşırtan bir özelliği vardır: Sorguyu yazdığınız satırda sorgu çalışmaz. Microsoft'un belgelerinde de belirtildiği gibi, sorgu ancak sonuçları üzerinde dolaşıldığında, örneğin bir `foreach` döngüsüyle ya da `string.Join` ile okunduğunda çalışır. Buna ertelenmiş çalışma (**deferred execution**) denir:

```csharp
List<int> puanlar = [92, 67, 45];

var gecenler = from p in puanlar      // sorgu tanımlandı, ama henüz çalışmadı
               where p >= 50
               select p;

puanlar.Add(88);                      // kaynağa sorgudan SONRA yeni bir puan eklendi

Console.WriteLine(string.Join(", ", gecenler)); // → 92, 67, 88

var anlikKopya = gecenler.ToList();   // sorguyu şimdi çalıştır ve sonucu sakla
puanlar.Add(99);
Console.WriteLine(string.Join(", ", anlikKopya)); // → 92, 67, 88
Console.WriteLine(string.Join(", ", gecenler));   // → 92, 67, 88, 99
```

Bu programı adım adım izleyelim:

1. `gecenler` değişkeni bir sonuç listesi değil, bir tariftir: "puanlar listesinden 50 ve üstü olanlar". Bu satırda hiçbir puan kontrol edilmez.
2. `puanlar.Add(88)` kaynağa yeni bir eleman ekler.
3. `string.Join` sonuçları okumak istediğinde sorgu ilk kez çalışır. O anda listede 88 de vardır, bu yüzden sonuçta da görünür.
4. `ToList()` sorguyu hemen çalıştırır ve sonucu yeni bir listeye kopyalar. Bu liste artık sabittir.
5. Kaynağa 99 eklendikten sonra `anlikKopya` değişmez, ama `gecenler` tekrar okunduğunda sorgu baştan çalışır ve 99'u da bulur.

Bildirimsel bakışla bu davranış tutarlıdır: `gecenler` "geçenler hangileri?" sorusunun kendisidir ve her sorulduğunda o anki veriye göre cevap verir. Ama buyurgan düşünmeye alışmış biri için sürpriz olabilir.

::: warning Sorguyu sonuç sanmak
Bir LINQ sorgusunu bir değişkene atamak, sonucu hesaplayıp saklamak demek değildir. Kaynak liste sonradan değişirse sorgunun sonucu da değişir; sorgu birden çok kez okunursa her seferinde yeniden çalışır. Sonucun o anki halini saklamak istiyorsanız `ToList()` ya da `ToArray()` ile sorguyu hemen çalıştırın. Aynı sorguyu bir döngüde tekrar tekrar okuyorsanız, bu çağrılar bir performans sorunu da önler.
:::

::: warning Sorgunun içinde yan etki
Microsoft'un LINQ belgeleri, sorgu ifadesinin içinde veri kaynağını değiştirmek ya da hata fırlatmak gibi yan etki (**side effect**) yaratabilecek metotların çağrılmamasını önerir. Bildirimsel bir sorgu "ne istediğimi" anlatmalıdır; içine gizlenmiş bir yazma işlemi, ertelenmiş çalışma yüzünden ne zaman ve kaç kez çalışacağı belli olmayan bir komuta dönüşür. Değişiklik yapmanız gerekiyorsa sorgunun sonucunu alın ve değişikliği ayrı bir döngüde, açıkça yapın.
:::

## Yapılandırma dosyaları

Bildirimsel düşünce programlama dillerinin dışında da her yerdedir. Bir uygulamanın ayar dosyası, uygulamanın nasıl davranması gerektiğini adım adım anlatmaz; istenen durumu tarif eder. Örneğin bir .NET uygulamasının JSON biçimindeki ayar dosyası şuna benzer:

```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information"
    }
  },
  "VeritabaniBaglantisi": "Server=localhost;Database=okul"
}
```

Bu dosya "bilgi düzeyindeki ve daha önemli kayıtları yaz" ya da "şu sunucudaki veritabanına bağlan" der. Kayıtların nasıl süzüleceği, bağlantının nasıl açılacağı uygulamanın ve kütüphanelerin işidir. Aynı fikir, bir sunucuda hangi programların çalışması gerektiğini anlatan dağıtım dosyalarında, bir projenin bağımlılıklarını listeleyen proje dosyalarında ve bu sitenin sayfalarının başındaki başlık ve açıklama bilgilerinde de karşınıza çıkar.

Yapılandırma dosyalarının bildirimsel olması büyük bir kolaylık sağlar: Aynı programın davranışını kodu değiştirmeden, yalnızca tarifi değiştirerek ayarlayabilirsiniz.

## Mantık programlama

Bildirimsel ailenin bir başka üyesi mantık programlamadır (**logic programming**). Mantık programlamada program, olgulardan (**facts**) ve kurallardan (**rules**) oluşan bir bilgi tabanıdır. Programı çalıştırmak, bu bilgi tabanına bir soru sormaktır; cevabın nasıl bulunacağına dilin çıkarım mekanizması karar verir.

En bilinen mantık programlama dili Prolog'dur. Alain Colmerauer ve Philippe Roussel tarafından 1972 civarında Fransa'da, Marsilya'da geliştirildi. Prolog'da "Ahmet, Ayşe'nin ebeveynidir" bir olgu, "X, Y'nin ebeveyniyse ve Y, Z'nin ebeveyniyse, X, Z'nin büyükebeveynidir" bir kuraldır. "Ahmet kimin büyükebeveynidir?" diye sorduğunuzda Prolog cevabı kendisi arar. Bu çalışma biçimi yapay zeka kursunun [Çıkarım motorları](../../artificial-intelligence/03-fundamentals/inference-engines) konusunda ayrıntılı anlatılır.

## Artılar ve tuzaklar

Bildirimsel yaklaşımın güçlü yanları şunlardır:

- **Niyet görünür.** Kod, ne istendiğini doğrudan söyler. Bir SQL sorgusunu ya da LINQ ifadesini okuyan biri, döngüleri zihninde çalıştırmadan sonucu anlar.
- **Daha az kod, daha az hata fırsatı.** Geçici listeler, sayaçlar ve sınır koşulları ortadan kalkar; [Buyurgan programlama](./imperative-programming) konusunda gördüğünüz bir eksik ya da bir fazla hatalarının yazılacağı yer kalmaz.
- **Motor sizin yerinize iyileştirir.** Veritabanı motoru indeksleri, tarayıcı ekran boyutunu hesaba katar. Aynı tarif, motor geliştikçe kendiliğinden hızlanabilir.

Bedeli ise şudur:

- **Ne olduğunu görmek zorlaşır.** Motor tarifinizi hangi adımlara çevirdi, neden yavaş çalışıyor? Bu sorular için motorun iç işleyişini öğrenmeniz gerekir. Bir veritabanında yavaş bir sorgunun nedenini bulmak, çoğu zaman sorgu planını incelemeyi gerektirir.
- **Hata ayıklamak farklıdır.** Bir buyurgan döngüye kesme noktası koyup her adımı izleyebilirsiniz; tek satırlık bir sorgunun içinde adım atmak daha zordur.
- **Her şey tarif edilemez.** Sırası önemli olan işler, örneğin önce dosyayı açıp sonra yazmak, sonra kapatmak, doğası gereği buyurgandır. Bildirimsel araçlar en iyi, sonucun özelliklerle tanımlanabildiği işlerde çalışır.

::: warning Motoru görmezden gelmek
Bildirimsel kod "nasıl" sorusunu gizler, ama ortadan kaldırmaz. Tek satırlık bir sorgu, motorun nasıl çalıştığına bağlı olarak milisaniyeler içinde de bitebilir, dakikalar da sürebilir. Bir veritabanı sorgusu yavaşladığında sorgu planına, bir LINQ ifadesi yavaşladığında kaç kez çalıştığına, bir düzenli ifade yavaşladığında desenin karmaşıklığına bakın. Bildirimsel bir aracı iyi kullanmak, altındaki motoru da kabaca tanımayı gerektirir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Bildirimsel programlama | Declarative programming | Ne istendiğini tarif eden, adımları dile ya da motora bırakan programlama tarzı. |
| Motor | Engine | Bildirimsel bir tarifi buyurgan adımlara çevirip çalıştıran yazılım. |
| Sorgu planı | Query plan | Veritabanı motorunun bir sorguyu çalıştırmak için seçtiği adımlar. |
| İndeks | Index | Veritabanında belirli bir sütuna göre hızlı arama sağlayan ek yapı. |
| Düzenli ifade | Regular expression (regex) | Bir metin deseninin tarifi; bu desene uyan metinleri bulmak için kullanılır. |
| LINQ | Language-Integrated Query | C#'a SQL benzeri bildirimsel sorgular getiren özellik; C# 3.0 (2007). |
| Sorgu sözdizimi | Query syntax | LINQ'in `from ... where ... select` biçimindeki yazımı. |
| Metot sözdizimi | Method syntax | LINQ'in `.Where(...).Select(...)` biçimindeki yazımı. |
| Ertelenmiş çalışma | Deferred execution | Bir sorgunun tanımlandığı anda değil, sonuçları okunduğunda çalışması. |
| Yan etki | Side effect | Bir işlemin değer döndürmenin dışında, dışarıdaki bir durumu değiştirmesi. |
| Mantık programlama | Logic programming | Programı olgular ve kurallar olarak yazan, çalıştırmayı soru sormak olarak gören tarz. |

## Özet

::: tip Özet
- Bildirimsel programlama, sonuca giden yolu değil, sonucun kendisini tarif eder. "Nasıl" sorusunun cevabı ortadan kalkmaz, bir motora devredilir.
- Her bildirimsel dilin altında buyurgan adımlar çalıştıran bir motor vardır: veritabanı motoru, tarayıcı, düzenli ifade motoru, LINQ kütüphanesi.
- SQL (ilk adı SEQUEL, 1974; ANSI standardı 1986) bildirimsel programlamanın en yaygın örneğidir. HTML ve CSS sayfayı, düzenli ifadeler metin desenini, yapılandırma dosyaları istenen ayarları tarif eder.
- C# 3.0 (2007) ile gelen LINQ, bildirimsel sorguları C#'a taşır. Derleyici sorgu sözdizimini metot çağrılarına çevirir; iki yazım anlamca aynıdır.
- LINQ sorguları ertelenmiş çalışır: Sorgu, sonuçları okunduğunda ve her okunduğunda yeniden çalışır. Sonucu sabitlemek için `ToList()` kullanın; sorguların içine yan etki koymayın.
- Bildirimsel kod niyeti görünür kılar ve hata fırsatlarını azaltır; bedeli, motorun ne yaptığını görmenin ve hata ayıklamanın zorlaşmasıdır.
:::

## Kaynaklar

- [Microsoft Learn: Write LINQ queries in C#](https://learn.microsoft.com/en-us/dotnet/csharp/linq/get-started/write-linq-queries)
- [Microsoft Learn: Functional programming vs. imperative programming](https://learn.microsoft.com/en-us/dotnet/standard/linq/functional-vs-imperative-programming)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Microsoft Learn: .NET regular expressions](https://learn.microsoft.com/en-us/dotnet/standard/base-types/regular-expressions)
- [Wikipedia: SQL](https://en.wikipedia.org/wiki/SQL)
- [Wikipedia: Prolog](https://en.wikipedia.org/wiki/Prolog)
- [Wikipedia: Programming paradigm](https://en.wikipedia.org/wiki/Programming_paradigm)
