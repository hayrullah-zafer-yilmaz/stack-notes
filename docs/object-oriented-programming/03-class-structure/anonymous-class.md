---
title: Anonim sınıf (Anonymous Class)
description: Adı olmayan sınıflar; Java'nın anonim sınıfları, derleyicinin verdiği ad, etkin olarak final değişkenler ve Java 8 lambdalarının onların yerini alması; C#'ın anonim türleri, derleyicinin ürettiği sınıf, salt okunur özellikler, değer eşitliği, LINQ projeksiyonu ve with ifadesi; demetler ve kayıtlarla karşılaştırma; JavaScript'in adsız sınıf ifadeleri.
---

# Anonim sınıf (Anonymous Class)

Şimdiye kadar yazdığınız her sınıfın bir adı vardı. Ama bazen bir sınıfa yalnızca tek bir yerde, tek bir nesne için ihtiyaç duyarsınız. Ona bir ad uydurup başka bir yerde tanımlamak yerine, sınıfı kullanıldığı yerde adsız olarak tanımlayabilirsiniz. Adı olmayan bu sınıflara anonim sınıf (**anonymous class**) denir.

Aynı ad farklı dillerde farklı ihtiyaçlara karşılık gelir. Java'nın anonim sınıfları bir arayüzü yerinde uygulayan, davranış taşıyan sınıflardır. C#'ın anonim türleri (**anonymous type**) ise yalnızca veri taşır. Bu sayfa ikisini de bir sınıf tanımı gözüyle ele alıyor: derleyici ne üretir, hangi kurallar geçerlidir ve ne zaman başka bir araç daha iyidir.

::: info Bu konuda
- Neden adsız bir sınıf?
- Java'da anonim sınıflar ve derleyicinin verdiği ad
- Yakalanan değişkenler: final ya da etkin olarak final
- Java SE 8 lambdaları anonim sınıfların yerini nasıl aldı?
- C#'ta anonim türler: derleyicinin ürettiği sınıf
- Salt okunur özellikler, değer eşitliği ve yalnızca metodun içinde kullanım
- LINQ'te anonim türler ve `with` ifadesi (C# 10)
- Anonim tür mü, demet mi, kayıt mı?
- C#'ta neden Java tarzı anonim sınıf yok ve JavaScript'in adsız sınıfları
:::

## Neden adsız bir sınıf?

Bir listeyi sıralamak istediğinizi düşünün. Sıralama metodu, iki öğeden hangisinin önce geleceğini söyleyen bir nesne bekliyor. Bu nesnenin sınıfı programın başka hiçbir yerinde kullanılmayacak. Ona `UzunlugaGoreKarsilastirici` gibi bir ad verip ayrı bir yerde tanımlamak, okuyanı kodun kullanıldığı yerden uzaklaştırır. Anonim sınıf bu sınıfı tam kullanıldığı satıra yazmanızı sağlar.

İkinci bir ihtiyaç da veriyle ilgilidir. Bir öğrenci listesinden yalnızca adları ve bölümleri çekip ekrana yazdıracaksınız. Bu iki değeri bir arada tutmak için yeni bir sınıf tanımlamak fazla gelir. C#'ın anonim türleri bu işi görür.

| Dil | Adsız olan | Ne taşır? |
| --- | --- | --- |
| Java | Anonim sınıf | Davranış (metotlar) ve gerekirse durum (alanlar) |
| C# | Anonim tür | Yalnızca veri (salt okunur özellikler) |
| JavaScript | Adsız sınıf ifadesi | Tam bir sınıf; bir değer gibi saklanabilir |

## Java'da anonim sınıf

Java'da bir arayüzü ya da bir sınıfı yerinde genişleten adsız bir sınıf yazabilirsiniz. Aşağıdaki programda iki anonim sınıf var: Birincisi `Selamlayici` arayüzünü uyguluyor ve kaç kez çağrıldığını sayıyor. İkincisi bir listeyi uzunluğa göre sıralamak için Java'nın `Comparator` arayüzünü uyguluyor:

```java
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class Selam {
    interface Selamlayici {
        String selamla(String ad);
    }

    public static void main(String[] args) {
        Selamlayici resmi = new Selamlayici() {
            private int sayac = 0;

            @Override
            public String selamla(String ad) {
                sayac++;
                return sayac + ". Sayın " + ad + ", hoş geldiniz.";
            }
        };

        System.out.println(resmi.selamla("Ayşe Hanım"));
        System.out.println(resmi.selamla("Mert Bey"));
        System.out.println(resmi.getClass().getName());

        List<String> adlar = new ArrayList<>(List.of("Zeynep", "Can", "Mert"));
        adlar.sort(new Comparator<String>() {
            @Override
            public int compare(String a, String b) {
                return a.length() - b.length();
            }
        });
        System.out.println(adlar);
    }
}
```

```text
1. Sayın Ayşe Hanım, hoş geldiniz.
2. Sayın Mert Bey, hoş geldiniz.
Selam$1
[Can, Mert, Zeynep]
```

Programı JDK 21 ile `java Selam.java` komutuyla çalıştırdık. Anonim sınıfın yazımı bir yapıcı çağrısına benzer, ama arkasından bir sınıf gövdesi gelir:

- `new Selamlayici()`: Uygulanacak arayüzün ya da genişletilecek sınıfın adı. Arayüzlerin yapıcısı olmadığı için parantezler boştur.
- `{ ... }`: Sınıfın gövdesi. İçinde alan (`sayac`) ve metot (`selamla`) bulunabilir. Oracle'ın belgesine göre anonim sınıfta alanlar, ek metotlar ve örnek başlatıcıları tanımlanabilir, ama **yapıcı tanımlanamaz**: Sınıfın adı olmadığına göre yapıcısına da ad verilemez.
- Sondaki `;`: Anonim sınıf bir bildirim değil, bir **ifadedir**. Bu yüzden bir deyimin parçası olarak yazılır ve noktalı virgülle biter.

`sayac` alanı iki çağrı arasında değerini korudu: Anonim sınıfın nesnesi, sıradan bir nesne gibi kendi durumunu taşır. `getClass().getName()` ise sınıfın aslında bir adı olduğunu gösteriyor: Derleyici ona `Selam$1` adını verdi, yani "`Selam` sınıfının içindeki birinci anonim sınıf". Bu adı siz kodda yazamazsınız; anonim olan, kaynak koddaki addır.

İkinci anonim sınıf, bir değişkene atanmadan doğrudan `sort` metoduna argüman olarak verildi. Anonim sınıfların en yaygın kullanımı budur: bir metoda "şöyle davran" diye bir nesne vermek. Oracle'ın belgesine göre anonim sınıf, içinde tanımlandığı sınıfın üyelerine de erişebilir.

## Yakalanan değişkenler: final ya da etkin olarak final

Anonim sınıf, tanımlandığı metodun yerel değişkenlerini kullanabilir. Ama bir koşulla. Aşağıdaki programda anonim sınıf `kalip` değişkenini kullanıyor ve değişken sonradan değiştiriliyor:

```java
public class Yakala {
    interface Selamlayici {
        String selamla(String ad);
    }

    public static void main(String[] args) {
        String kalip = "Merhaba";
        Selamlayici s = new Selamlayici() {
            @Override
            public String selamla(String ad) {
                return kalip + ", " + ad;
            }
        };
        kalip = "Selam";
        System.out.println(s.selamla("Ayşe"));
    }
}
```

```text
error: local variables referenced from an inner class must be final or effectively final
```

Hata mesajının anonim sınıftan "inner class" diye söz ettiğine dikkat edin: Java'da anonim sınıflar, [İç içe sınıf ve iç sınıf](./nested-class) konusunda gördüğünüz iç sınıfların bir çeşididir. Oracle'ın belgesine göre Java SE 8'den beri yerel sınıflar ve anonim sınıflar, `final` ya da etkin olarak final (**effectively final**) yerel değişkenlere erişebilir. Etkin olarak final, `final` yazılmamış ama ilk değerini aldıktan sonra hiç değiştirilmeyen değişken demektir. `kalip = "Selam";` satırı bu koşulu bozdu.

Kuralın nedeni, anonim nesnenin değişkeni değil, değişkenin değerini taşımasıdır. `kalip = "Selam";` satırını silip programı çalıştırır ve anonim sınıfın alanlarını listelerseniz, derleyicinin sınıfa `val$kalip` adında gizli bir alan eklediğini görürsünüz. Nesne üretilirken `kalip`'in değeri bu alana kopyalanır. Değişken sonradan değişebilseydi kopya ile asıl değişken birbirini tutmaz hale gelirdi; Java bu karışıklığı derleme anında yasaklar.

::: tip Akılda tutun
Java'da anonim sınıf, yakaladığı yerel değişkenin değerinin bir kopyasını taşır. Bu yüzden yalnızca hiç değişmeyen (final ya da etkin olarak final) yerel değişkenleri kullanabilir.
:::

## Lambdalar anonim sınıfların yerini aldı

Yukarıdaki iki anonim sınıfa tekrar bakın: Asıl iş tek bir satırdır (`return a.length() - b.length();`), ama onu taşımak için yedi satırlık bir sınıf yazdınız. Oracle'ın lambda belgesi de bu sorunu açıkça söyler: Anonim sınıf yalnızca tek metotlu bir arayüzü uyguluyorsa yazımı hantal ve anlaşılmaz görünebilir.

Java SE 8 bu durum için lambda ifadelerini (**lambda expression**) getirdi. Tek bir soyut metodu olan arayüzlere fonksiyonel arayüz (**functional interface**) denir. `Selamlayici` ve `Comparator` böyle arayüzlerdir. Fonksiyonel arayüz beklenen her yere, bir anonim sınıf yerine bir lambda yazabilirsiniz:

```java
import java.util.ArrayList;
import java.util.List;

public class Lambda {
    interface Selamlayici {
        String selamla(String ad);
    }

    public static void main(String[] args) {
        String kalip = "Merhaba";
        Selamlayici kisa = ad -> kalip + ", " + ad;
        System.out.println(kisa.selamla("Ayşe"));
        System.out.println(kisa.getClass().isAnonymousClass());

        List<String> adlar = new ArrayList<>(List.of("Zeynep", "Can", "Mert"));
        adlar.sort((a, b) -> a.length() - b.length());
        System.out.println(adlar);
    }
}
```

```text
Merhaba, Ayşe
false
[Can, Mert, Zeynep]
```

Sıralama aynı sonucu verdi, ama karşılaştırıcı yedi satırdan bire indi. `isAnonymousClass()` `false` döndü: Lambda, derleyicinin ürettiği bir anonim sınıf değildir. Yakalama kuralı ise aynıdır: `kalip`'i lambdadan sonra değiştirseydiniz bu kez "local variables referenced from a lambda expression must be final or effectively final" hatasını alırdınız.

<OopAnonymousClassLambdaDiagram />

Lambdalar anonim sınıfları tamamen ortadan kaldırmadı. Oracle'ın "hangisini ne zaman kullanmalı" belgesi anonim sınıfı, alan ya da ek metot tanımlamanız gerektiğinde önerir. Lambda ise tek bir davranış birimini başka bir koda vermek içindir. İlk örnekteki sayaçlı `Selamlayici` bir alan taşıdığı için lambdayla yazılamazdı. Birden çok soyut metodu olan bir arayüzü ya da soyut bir sınıfı yerinde uygulamak da yine anonim sınıf gerektirir.

## C#'ta anonim türler

C#'ın anonim türleri, LINQ ile birlikte C# 3.0'da (2007) geldi. Amaçları Java'nınkinden farklıdır: Davranış değil, birkaç değeri bir arada tutmak. Bir anonim tür, `new` sözcüğünden sonra yalnızca bir nesne başlatıcı (**object initializer**) yazılarak oluşturulur. Nesne başlatıcıları [Nesne başlatma](../02-core-concepts/object-initialization) konusunda görmüştünüz; burada önlerinde bir tür adı yoktur:

```csharp
var ogrenci = new { Ad = "Ayşe", Yas = 21 };
var ayni = new { Ad = "Ayşe", Yas = 21 };
var farkliSira = new { Yas = 21, Ad = "Ayşe" };

Console.WriteLine(ogrenci);
Console.WriteLine(ogrenci.Ad);
Console.WriteLine(ogrenci.GetType().Name);
Console.WriteLine(ogrenci.GetType().IsSealed);
Console.WriteLine(ogrenci.GetType() == ayni.GetType());
Console.WriteLine(ogrenci.GetType() == farkliSira.GetType());
```

```text
{ Ad = Ayşe, Yas = 21 }
Ayşe
<>f__AnonymousType0`2
True
True
False
```

Satır satır:

- Derleyici `Ad` ve `Yas` adında iki özelliği olan bir sınıf üretti ve özelliklerin türlerini değerlerden çıkardı: `string` ve `int`. `ogrenci.Ad` sıradan bir özellik gibi okunuyor ve derleyici onu denetliyor; `ogrenci.Soyad` yazsaydınız derleme hatası alırdınız.
- `ToString`'i de derleyici yazdı: `{ Ad = Ayşe, Yas = 21 }`.
- Sınıfın gerçek adı `` <>f__AnonymousType0`2 ``'dir. Adın başındaki `<>` karakterleri C#'ta bir tür adında kullanılamaz; derleyici bu adı bilerek, sizin yazamayacağınız biçimde seçer. Sondaki `` `2 ``, sınıfın iki tür parametresi olan bir genel tür (**generic**) olduğunu gösterir; genel türler [Genel sınıf](./generic-class) konusunda anlatılıyor.
- `IsSealed` `True`: Microsoft'un belgesine göre derleyici anonim türleri `Object`'ten türeyen `internal sealed class` olarak üretir. Ondan başka bir sınıf türetilemez.
- Aynı derlemede, aynı adlarda, aynı sırada ve aynı türlerde özellikleri olan anonim nesneler **aynı türü** paylaşır: `ogrenci` ile `ayni` aynı sınıftandır. Özelliklerin sırası değişince (`farkliSira`) derleyici yeni bir sınıf üretir.

<OopAnonymousClassGeneratedTypeDiagram />

### Özellikler salt okunurdur

Anonim türün özelliklerini değiştirmeyi deneyin:

```csharp
var ogrenci = new { Ad = "Ayşe", Yas = 21 };
ogrenci.Ad = "Mert";
```

```text
error CS0200: Property or indexer '<anonymous type: string Ad, int Yas>.Ad' cannot be assigned to -- it is read only
```

Derleyici, bu türün bütün özelliklerini yalnızca `get` ile üretir. Bir anonim nesne oluşturulduktan sonra değişmez. Hata mesajında türün adı yerine `<anonymous type: string Ad, int Yas>` yazması da ilginçtir: Derleyici size bile sınıfın adını değil, yapısını gösterir.

### Değer eşitliği, ama `==` ile değil

Anonim türlerin eşitlik davranışı, iki öğrenci nesnesiyle sınanabilir:

```csharp
var ogrenci = new { Ad = "Ayşe", Yas = 21 };
var ayni = new { Ad = "Ayşe", Yas = 21 };

Console.WriteLine(ogrenci.Equals(ayni));
Console.WriteLine(ogrenci.GetHashCode() == ayni.GetHashCode());
Console.WriteLine(ogrenci == ayni);
Console.WriteLine(ReferenceEquals(ogrenci, ayni));
```

```text
True
True
False
False
```

Derleyici `Equals` ve `GetHashCode` metotlarını ezer ve özelliklerin değerlerini karşılaştıracak biçimde yazar. Bu yüzden `Equals` `True` döndü ve iki nesnenin karma kodları aynı çıktı. Ama `==` operatörünü tanımlamaz; anonim türler birer sınıf olduğu için `==` kimliği karşılaştırır ve iki ayrı nesne için `False` döner. Aynılık ile eşitlik farkını [Kimlik](../02-core-concepts/identity) konusunda görmüştünüz; `record` her ikisini de değerlere göre yapar, anonim tür yalnızca `Equals`'ı.

::: warning Anonim türlerde `==` kullanmak
İki anonim nesneyi `==` ile karşılaştırıp "değerleri aynı mı?" diye sorduğunuzu sanabilirsiniz. Sorduğunuz soru aslında "bunlar aynı nesne mi?" sorusudur ve cevap neredeyse her zaman `False` olur. Değerleri karşılaştırmak için `Equals` kullanın. `Distinct`, `GroupBy` ve `Dictionary` gibi LINQ metotları ve koleksiyonlar zaten `Equals` ve `GetHashCode` kullandığı için anonim türlerle doğru çalışır.
:::

### Yalnızca tanımlandığı metodun içinde

Anonim türün adını yazamadığınız için onu bir değişkende ancak `var` ile tutabilirsiniz. Aynı nedenle bir metodun dönüş türü, parametre türü ya da bir alanın türü olarak da yazamazsınız. Microsoft'un belgesi bunu açıkça bir sınırlama olarak sayar: Anonim türler, tanımlandıkları metodun kapsamındadır. Bir metottan anonim nesne döndürmenin tek yolu türü `object` olarak yazmaktır ve o zaman özellikler kaybolur:

```csharp
object EnGenc() => new { Ad = "Can", Yas = 19 };
Console.WriteLine(EnGenc().Ad);
```

```text
error CS1061: 'object' does not contain a definition for 'Ad' and no accessible extension method 'Ad' accepting a first argument of type 'object' could be found (are you missing a using directive or an assembly reference?)
```

Nesne hala `Ad` özelliğine sahip, ama derleyici artık onu yalnızca bir `object` olarak tanıyor. Anonim türler bu yüzden kısa ömürlü, yerel veriler içindir. Veri metodun dışına çıkacaksa bir sonraki bölümlerdeki araçlara geçin.

## LINQ'te anonim türler

Anonim türlerin asıl yeri, LINQ sorgularında bir koleksiyondan yalnızca gereken parçaları seçmektir. Bu işleme projeksiyon (**projection**) denir:

```csharp
List<Ogrenci> ogrenciler =
[
    new("Ayşe", "Bilgisayar", 3.6),
    new("Mert", "Bilgisayar", 2.4),
    new("Can", "Elektrik", 3.1),
];

var basarililar = ogrenciler
    .Where(o => o.Ortalama >= 3.0)
    .Select(o => new { o.Ad, o.Bolum, Onur = o.Ortalama >= 3.5 });

foreach (var b in basarililar)
    Console.WriteLine($"{b.Ad} ({b.Bolum}){(b.Onur ? ", onur listesinde" : "")}");

record Ogrenci(string Ad, string Bolum, double Ortalama);
```

```text
Ayşe (Bilgisayar), onur listesinde
Can (Elektrik)
```

`Select`, her öğrenciyi yeni bir anonim nesneye dönüştürüyor. `new { o.Ad, o.Bolum, ... }` yazımında özelliklere ad verilmedi: Derleyici adları ifadelerden çıkardı (`o.Ad` → `Ad`). `Onur` ise hesaplanan bir değer olduğu için adı açıkça yazıldı. `foreach` döngüsündeki `var b`, burada `var`'ın zorunlu olduğunu gösteriyor: `b`'nin türünün yazılabilecek bir adı yok.

## `with` ile değiştirilmiş kopya (C# 10)

Anonim nesneler değişmez, ama bir özelliği farklı olan bir kopyasını üretebilirsiniz. C# 10 (2021) ile `with` ifadesi, kayıtların yanı sıra yapılarda ve anonim türlerde de kullanılabilir hale geldi:

```csharp
var ogrenci = new { Ad = "Ayşe", Yas = 21 };
var birYilSonra = ogrenci with { Yas = 22 };

Console.WriteLine(ogrenci);
Console.WriteLine(birYilSonra);
Console.WriteLine(ogrenci.GetType() == birYilSonra.GetType());
```

```text
{ Ad = Ayşe, Yas = 21 }
{ Ad = Ayşe, Yas = 22 }
True
```

`with`, asıl nesneye dokunmadan, yalnızca `Yas`'ı farklı yeni bir nesne üretti; ikisi aynı anonim türdendir. Bu yaklaşıma yıkıcı olmayan değişiklik (**nondestructive mutation**) denir ve [Değişmez sınıf](./immutable-class) konusunda ayrıntılı ele alınıyor.

## Anonim tür mü, demet mi, kayıt mı?

C#'ta adsız veri taşımanın ikinci bir yolu demetlerdir (**tuple**). Demetler C# 7.0 ile geldi ve anonim türlerin en büyük eksiğini kapatır: Bir metottan döndürülebilirler.

```csharp
List<Ogrenci> ogrenciler =
[
    new("Ayşe", "Bilgisayar", 3.6),
    new("Mert", "Bilgisayar", 2.4),
    new("Can", "Elektrik", 3.1),
];

var (ad, ortalama) = EnBasarili(ogrenciler);
Console.WriteLine($"{ad}: {ortalama}");

var sonuc = EnBasarili(ogrenciler);
Console.WriteLine(sonuc);
Console.WriteLine(sonuc.GetType());

static (string Ad, double Ortalama) EnBasarili(List<Ogrenci> liste)
{
    Ogrenci enIyi = liste.MaxBy(o => o.Ortalama)!;
    return (enIyi.Ad, enIyi.Ortalama);
}

record Ogrenci(string Ad, string Bolum, double Ortalama);
```

```text
Ayşe: 3,6
(Ayşe, 3,6)
System.ValueTuple`2[System.String,System.Double]
```

Ondalık ayırıcının virgül olması, programın Türkçe bölge ayarlarıyla çalışmasındandır. `EnBasarili` metodunun dönüş türü `(string Ad, double Ortalama)` bir demettir ve çağıran taraf onu `var (ad, ortalama)` ile iki ayrı değişkene açabilir. Bu işleme ayrıştırma (**deconstruction**) denir. Son satır, demetin aslında `System.ValueTuple` adlı bir `struct` olduğunu gösteriyor; `Ad` ve `Ortalama` adları yalnızca derleyicinin bildiği takma adlardır.

Üç aracı yan yana koyalım. Tablo, Microsoft'un "anonim tür mü demet mi" belgesine ve C# belgelerine dayanıyor:

| | Anonim tür | Demet (`ValueTuple`) | Kayıt (`record`) |
| --- | --- | --- | --- |
| Türü | `internal sealed class` | `struct` | Sizin tanımladığınız sınıf |
| Adı yazılabilir mi? | Hayır, yalnızca `var` | Evet: `(string Ad, double Ortalama)` | Evet |
| Metottan döndürülebilir mi? | Hayır | Evet | Evet |
| Özellikler değiştirilebilir mi? | Hayır | Evet, alanları değiştirilebilir | Parantezli yazımda hayır |
| Eşitlik | `Equals` değerlere göre, `==` kimliğe göre | `==` ve `Equals` değerlere göre | `==` ve `Equals` değerlere göre |
| Ayrıştırma | Hayır | Evet | Parantezli yazımda evet |
| İfade ağacı | Evet | Hayır | Evet |

Son satırdaki ifade ağacı (**expression tree**), kodun çalıştırılmak yerine veri olarak okunabilen bir temsilidir. Entity Framework Core gibi kütüphaneler bir LINQ sorgusunu bu sayede SQL'e çevirir. Microsoft'un demet belgesi yeni kod için demetleri önerir ve anonim türleri ifade ağacı senaryoları ile referans türü gereken durumlar için saklar.

Pratik bir kural şöyle özetlenebilir:

- **Veri tek bir metodun içinde doğup ölüyorsa**, özellikle de bir LINQ sorgusunun projeksiyonuysa, anonim tür ya da demet kullanın.
- **Veri bir metottan dönüyorsa ama kısa ömürlüyse**, adlandırılmış öğeli bir demet kullanın.
- **Veri programınızın bir kavramıysa** (öğrenci, sipariş, adres), ona bir ad verin: `record` ya da sınıf. Kalıcı kavramlar adsız kalmamalıdır.

::: warning Adsız veriyi her yere taşımak
`(string, string, int, bool)` gibi dört öğeli bir demeti beş metot boyunca taşımak, adsız bir sınıfı programın her yerine yaymaktır. Hangi `string`'in ad, hangisinin bölüm olduğunu her okuyan yeniden çözmek zorunda kalır. Bir demet iki üç metottan fazla dolaşmaya başladıysa, ona bir ad verme zamanı gelmiştir.
:::

## C#'ta neden Java tarzı anonim sınıf yok?

C#'ın anonim türleri yalnızca veri taşır. Microsoft'un belgesine göre onlara metot, olay ya da operatör eklenemez. C#'ta bir arayüzü Java'daki gibi yerinde uygulayan adsız bir sınıf da yazılamaz; bir arayüzü uygulamak için adı olan bir sınıf tanımlarsınız.

Java'nın anonim sınıflarla çözdüğü en yaygın ihtiyacı, yani "bir metoda davranış vermeyi", C# baştan beri temsilcilerle (**delegate**) karşıladı. Bugün bu iş lambdalarla yapılır:

```csharp
List<string> adlar = ["Zeynep", "Can", "Mert"];
adlar.Sort((a, b) => a.Length - b.Length);
Console.WriteLine(string.Join(", ", adlar));
```

```text
Can, Mert, Zeynep
```

`List<T>.Sort` bir karşılaştırma temsilcisi bekler ve lambda bu temsilciye dönüşür. Java'nın Java SE 8 ile vardığı yer, C#'ta günlük kullanımın kendisidir. Metotların temsilcilere nasıl bağlandığı [Örnek metotları](./instance-methods) konusunda ele alınıyor.

## JavaScript: adsız sınıf ifadeleri

JavaScript'te de adı olmayan sınıflar vardır, ama orada sınıf bir değerdir: `const Nokta = class { ... };` yazarak bir sınıfı bir değişkene atayabilir, bir fonksiyona verebilir ya da bir fonksiyondan döndürebilirsiniz. Bu yazım ve C#'ta neden karşılığı olmadığı [Sınıf ifadesi](./class-expression) konusunda ayrıntılı anlatılıyor.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| anonim sınıf | anonymous class | Kaynak kodda adı olmayan, kullanıldığı yerde tanımlanan sınıf. |
| anonim tür | anonymous type | C#'ta `new { ... }` ile üretilen, salt okunur özelliklerden oluşan adsız tür. |
| etkin olarak final | effectively final | Java'da `final` yazılmamış ama ilk değerinden sonra hiç değiştirilmeyen değişken. |
| lambda ifadesi | lambda expression | Bir fonksiyonu adsız ve kısa biçimde yazan ifade: `ad -> "Merhaba, " + ad`. |
| fonksiyonel arayüz | functional interface | Java'da tek bir soyut metodu olan, lambdayla uygulanabilen arayüz. |
| nesne başlatıcı | object initializer | `new` ifadesinden sonra süslü parantezlerle özelliklere değer veren yazım. |
| projeksiyon | projection | Bir koleksiyonun her öğesini yeni bir biçime dönüştürme (`Select`). |
| yıkıcı olmayan değişiklik | nondestructive mutation | Asıl nesneye dokunmadan, değiştirilmiş bir kopya üretme (`with`). |
| demet | tuple | Birkaç değeri adsız bir yapıda bir arada tutan tür; C#'ta `ValueTuple`. |
| ayrıştırma | deconstruction | Bir demetin ya da kaydın öğelerini ayrı değişkenlere açma. |
| ifade ağacı | expression tree | Kodun, çalıştırılmak yerine veri olarak incelenebilen temsili. |
| temsilci | delegate | Bir metodu gösteren, bir değer gibi taşınabilen tür. |

## Özet

::: tip Özet
- Anonim sınıf, kaynak kodda adı olmayan, kullanıldığı yerde tanımlanan sınıftır. Derleyici ona yine de bir ad verir (`Selam$1`, `<>f__AnonymousType0`), ama siz bu adı yazamazsınız.
- Java'nın anonim sınıfları bir arayüzü ya da sınıfı yerinde uygular; alan ve metot taşıyabilir, yapıcı tanımlayamaz. Yakaladıkları yerel değişkenler final ya da etkin olarak final olmalıdır.
- Tek metotlu (fonksiyonel) arayüzlerde Java SE 8'den beri lambdalar anonim sınıfların yerini aldı. Alan, ek metot ya da birden çok soyut metot gerektiğinde anonim sınıf hala kullanılır.
- C#'ın anonim türleri (C# 3.0) yalnızca veri taşır: derleyici `internal sealed` bir sınıf üretir, özellikler salt okunurdur, `Equals` ve `GetHashCode` değerlere göre çalışır ama `==` kimliği karşılaştırır.
- Anonim türler tanımlandıkları metodun içinde kalır; en doğal yerleri LINQ projeksiyonlarıdır. C# 10'dan beri `with` ile kopyalanabilirler.
- Veri metottan dönüyorsa demet, programın bir kavramıysa `record` ya da sınıf kullanın.
- C#'ta Java tarzı anonim sınıf yoktur; davranış vermek için temsilciler ve lambdalar kullanılır.
:::

## Kaynaklar

- [Oracle Java Tutorials: Anonymous Classes](https://docs.oracle.com/javase/tutorial/java/javaOO/anonymousclasses.html)
- [Oracle Java Tutorials: Local Classes](https://docs.oracle.com/javase/tutorial/java/javaOO/localclasses.html)
- [Oracle Java Tutorials: Lambda Expressions](https://docs.oracle.com/javase/tutorial/java/javaOO/lambdaexpressions.html)
- [Oracle Java Tutorials: When to Use Nested Classes, Local Classes, Anonymous Classes, and Lambda Expressions](https://docs.oracle.com/javase/tutorial/java/javaOO/whentouse.html)
- [Oracle: Java Programming Language Enhancements (Java SE 8)](https://docs.oracle.com/javase/8/docs/technotes/guides/language/enhancements.html)
- [Microsoft Learn: Anonymous types](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/anonymous-types)
- [Microsoft Learn: Choosing between anonymous and tuple types](https://learn.microsoft.com/en-us/dotnet/standard/base-types/choosing-between-anonymous-and-tuple)
- [Microsoft Learn: Tuples and deconstruction](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/tuples)
- [Microsoft Learn: The with expression](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/with-expression)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
