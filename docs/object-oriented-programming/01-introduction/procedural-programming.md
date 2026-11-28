---
title: Prosedürel programlama (Procedural Programming)
description: Prosedür kavramı, parametreler ve dönüş değerleri, Fortran, Pascal ve C ile kısa tarihçe, yukarıdan aşağı ayrıştırma, yalnızca statik metotlarla yazılmış bir not raporu programı, yerel ve genel durum, veri ile fonksiyonların ayrılığı ve bunun OOP'ye nasıl yol açtığı.
---

# Prosedürel programlama (Procedural Programming)

Buyurgan bir program büyüdükçe aynı adımlar farklı yerlerde tekrar tekrar yazılmaya başlar: bir ortalama hesabı burada, aynısı biraz aşağıda, bir benzeri başka bir dosyada. Prosedürel programlama bu tekrara verilen ilk büyük cevaptır. Adımları adı olan parçalara toplar ve programı bu parçaların birbirini çağırmasıyla kurar.

Bu sayfada prosedürün ne olduğunu, büyük bir işin nasıl prosedürlere bölündüğünü ve prosedürel programların nerede zorlanmaya başladığını göreceksiniz. Sayfanın son kısmı, nesne yönelimli programlamanın neden ortaya çıktığını anlamak için gereken temeli atar.

::: info Bu konuda
- Prosedür nedir: parametreler, dönüş değeri ve çağrı
- Kısa tarihçe: Fortran, yapısal programlama, Pascal ve C
- Yukarıdan aşağı ayrıştırma ile bir problemi prosedürlere bölmek
- Yalnızca statik metotlarla yazılmış bir not raporu programı
- Yerel durum ve genel durum; genel durumun tehlikeleri
- Veri ile fonksiyonların ayrılığı ve OOP'ye giden yol
:::

## Prosedür nedir?

Prosedür (**procedure**), bir işi yapan, adı olan ve programın farklı yerlerinden çağrılabilen kod bloğudur. Aynı fikir farklı dillerde farklı adlarla anılır: alt program (**subroutine**), fonksiyon (**function**), C# gibi nesne yönelimli dillerde ise metot (**method**). Pascal gibi bazı diller iki ayrı ad kullanır: Bir iş yapıp değer döndürmeyen parçaya prosedür, bir değer hesaplayıp döndüren parçaya fonksiyon der. C#'ta ikisi de metottur; değer döndürmeyen metotların dönüş tipi `void` olarak yazılır.

Bir prosedürün üç parçası vardır:

- **Parametreler** (**parameters**): Prosedürün dışarıdan aldığı girdilerdir. Prosedürü çağırırken bu parametrelere verilen somut değerlere argüman (**argument**) denir.
- **Gövde** (**body**): Prosedürün çalıştırdığı buyurgan komutlardır.
- **Dönüş değeri** (**return value**): Prosedürün işini bitirince çağırana geri verdiği sonuçtur. `return` sözcüğüyle döndürülür.

Bir prosedür çağrıldığında programın akışı geçici olarak o prosedürün gövdesine atlar. Gövde bitince ya da `return` çalışınca akış, çağrının yapıldığı yere geri döner. Hangi prosedürün hangisini çağırdığını ve geri dönüş adreslerini çalışma zamanı, çağrı yığını (**call stack**) adlı bir yapıda tutar.

Basit bir örnek:

```csharp
Console.WriteLine(Kare(7));   // → 49
Console.WriteLine(Kare(12));  // → 144

static int Kare(int sayi)     // int alır, int döndürür
{
    return sayi * sayi;
}
```

`Kare` bir kez yazıldı ve iki kez çağrıldı. İlk çağrıda `sayi` parametresi 7 değerini alır, gövde 49'u hesaplar ve `return` bu değeri çağıran satıra geri verir. İkinci çağrıda aynı gövde bu kez 12 ile çalışır. Kareyi nasıl hesapladığınızı değiştirmek isterseniz tek bir yeri değiştirirsiniz.

### C#'ta prosedürel kod nereye yazılır?

C#'ta her metot aslında bir tipin içinde yaşar; dilin kurallarında bir sınıfın dışında duran serbest fonksiyon yoktur. Bu kursun örneklerinde kullanılan üst düzey deyimler (**top-level statements**, C# 9) bu kuralı sizden gizler: Derleyici, dosyadaki deyimler için programın giriş noktası olan bir metodu kendisi üretir. Bu metot, derleyicinin oluşturduğu `Program` adlı bir sınıfın içindedir; bir hata mesajında `Program.<Main>$` adıyla karşınıza çıkabilir. Dosyanın sonuna yazdığınız `static int Kare(...)` gibi tanımlar da o giriş metodunun içindeki yerel fonksiyonlar (**local functions**) olur. Aşağıda göreceğiniz bir derleyici hatası onları tam bu adla, "static local function" diye anar.

Sonuç olarak tek dosyalık bir C# programında, hiç sınıf yazmadan, saf prosedürel tarzda kod yazabilirsiniz. Bu sayfadaki örneklerin hepsi böyledir.

## Kısa tarihçe

Prosedür fikri, programlamanın kendisi kadar eskidir. Birkaç dönüm noktası:

- **FORTRAN II (1958):** 1957'de IBM'de John Backus liderliğindeki ekip tarafından yayımlanan FORTRAN'ın ikinci sürümü, kullanıcıların kendi alt programlarını ve fonksiyonlarını yazmasına olanak verdi.
- **Yapısal programlama (1968):** Edsger Dijkstra'nın *Communications of the ACM* dergisinin Mart 1968 sayısında yayımlanan "Go To Statement Considered Harmful" mektubu, programın akışını rastgele atlamalarla değil, sıra, seçim, tekrar ve prosedür çağrılarıyla kurmayı savunan yapısal programlama (**structured programming**) hareketinin simgesi oldu. Mektubun başlığını derginin editörü Niklaus Wirth koymuştu.
- **Pascal (1970):** Niklaus Wirth'ün tasarladığı Pascal, programlamayı yapısal biçimde öğretmeyi açıkça hedefliyordu ve programları prosedürlere ve fonksiyonlara bölerek kurar.
- **C (1972):** Dennis Ritchie'nin Bell Laboratuvarları'nda geliştirdiği C, ilk olarak Unix araçları için kullanıldı, sonra Unix'in çekirdeğini yeniden yazmak için. Brian Kernighan ve Ritchie'nin 1978'de yayımladığı *The C Programming Language* kitabı dili yaygınlaştırdı; standart hali 1989'da ANSI tarafından onaylandı.

C bugün de işletim sistemi çekirdeklerinden gömülü cihazlara kadar geniş bir alanda kullanılır ve prosedürel programlamanın en bilinen temsilcisidir.

## Yukarıdan aşağı ayrıştırma

Prosedürel bir program tasarlamanın klasik yolu yukarıdan aşağı ayrıştırmadır (**top-down decomposition**), diğer adıyla adım adım iyileştirme (**stepwise refinement**). Fikir basittir:

1. Programın bütün işini tek bir cümleyle yazın.
2. Bu işi, birlikte yapıldığında bütün işi tamamlayan birkaç alt işe bölün.
3. Her alt işe aynı soruyu sorun: Bu doğrudan kodla yazılabilecek kadar küçük mü? Değilse onu da bölün.
4. Bölme işlemi, her parça birkaç satırlık bir prosedür olacak kadar küçülünce durur.

Bir sınıfın not raporunu yazdıran bir program için bu ağaç şöyle görünür:

<OopTopDownDecompositionDiagram />

Ağacın tepesinde "ne yapılacağı" durur, aşağı indikçe "nasıl yapılacağı" belirginleşir. Her kutu bir prosedür adıdır. Bu ayrıştırmanın güzel bir yan etkisi, programı yazmaya başlamadan önce onun iskeletini görmenizdir: Hangi prosedürlerin olacağı, her birinin ne alıp ne döndüreceği tasarım aşamasında ortaya çıkar.

::: tip Akılda tutun
Büyük bir işi doğrudan kodlamaya çalışmayın. Önce adlandırılmış alt işlere bölün; her alt iş birkaç satırlık bir prosedür olacak kadar küçülünce kodu yazın.
:::

## Örnek: not raporu programı

Şimdi yukarıdaki ağacı koda dökelim. Program, dört öğrencinin adını ve puanını alır; her öğrenci için harf notunu, sınıf ortalamasını ve geçen öğrenci sayısını yazdırır. Bütün işlemler statik yerel fonksiyonlardır; hiç sınıf tanımlanmaz:

```csharp
string[] isimler = ["Ayşe", "Mehmet", "Zeynep", "Can"];
int[] puanlar = [92, 67, 78, 45];

RaporuYazdir(isimler, puanlar);              // bütün iş tek bir çağrıyla başlar

static void RaporuYazdir(string[] isimler, int[] puanlar)
{
    Console.WriteLine("Öğrenci   Not  Harf");
    for (int i = 0; i < isimler.Length; i++)
    {
        string harf = HarfNotu(puanlar[i]);  // alt iş: harf notunu bul
        Console.WriteLine($"{isimler[i],-9} {puanlar[i],3}  {harf}");
    }

    double ortalama = Ortalama(puanlar);     // alt iş: ortalamayı hesapla
    Console.WriteLine($"Sınıf ortalaması: {ortalama:F1}");
    Console.WriteLine($"Geçen öğrenci: {GecenSayisi(puanlar, 50)}");  // alt iş: geçenleri say
}

static double Ortalama(int[] puanlar)
{
    int toplam = 0;
    foreach (int puan in puanlar)
    {
        toplam += puan;
    }
    return (double)toplam / puanlar.Length;  // ondalıklı bölme için double'a çevir
}

static string HarfNotu(int puan)
{
    if (puan >= 85) return "AA";
    if (puan >= 70) return "BB";
    if (puan >= 50) return "CC";
    return "FF";
}

static int GecenSayisi(int[] puanlar, int esik)
{
    int sayac = 0;
    foreach (int puan in puanlar)
    {
        if (puan >= esik)
        {
            sayac++;                         // sayac = sayac + 1
        }
    }
    return sayac;
}
```

```text
Öğrenci   Not  Harf
Ayşe       92  AA
Mehmet     67  CC
Zeynep     78  BB
Can        45  FF
Sınıf ortalaması: 70,5
Geçen öğrenci: 3
```

Programı yukarıdan aşağı izleyelim:

1. İlk iki satır veriyi hazırlar: `isimler` ve `puanlar` adlı iki dizi. Aynı konumdaki elemanlar aynı öğrenciye aittir: `isimler[0]` Ayşe ise `puanlar[0]` de Ayşe'nin puanıdır.
2. Üçüncü satır programın bütün işini başlatır: `RaporuYazdir(isimler, puanlar)`. Bu, ağacın tepesindeki kutudur.
3. `RaporuYazdir` her öğrenci için `HarfNotu`'nu çağırır. `HarfNotu` puanı sırayla 85, 70 ve 50 ile karşılaştırır ve ilk sağlanan eşikte bir harf döndürür. 92 için ilk koşul doğrudur ve `"AA"` döner; alttaki satırlar hiç çalışmaz.
4. Ekrana yazdırma satırındaki `{isimler[i],-9}` yazımı, metni 9 karakterlik bir alana sola yaslayarak yerleştirir; `{puanlar[i],3}` ise 3 karakterlik alana sağa yaslar. Böylece sütunlar hizalı çıkar.
5. Döngüden sonra `Ortalama` çağrılır. Toplam 282, öğrenci sayısı 4'tür. İki `int` arasındaki bölme ondalığı atacağı için `(double)` ile toplam önce ondalıklı sayıya çevrilir ve sonuç 70.5 olur. `{ortalama:F1}` biçimi değeri tek ondalık basamakla yazar. Çıktıdaki virgül, bilgisayarın bölge ayarının Türkiye olmasından gelir; farklı bir ayarda `70.5` görebilirsiniz.
6. Son olarak `GecenSayisi(puanlar, 50)` 50 ve üstü puanları sayar: 92, 67 ve 78. Sonuç 3'tür.

Bu programın prosedürel olmasını sağlayan şey, her alt işin ayrı bir adla ayrı bir yerde durmasıdır. `HarfNotu`'nun eşiklerini değiştirmek isterseniz yalnızca o fonksiyona bakarsınız. Geçme eşiğini 60 yapmak isterseniz tek bir argümanı değiştirirsiniz. Her fonksiyonu ayrı ayrı deneyebilirsiniz: `HarfNotu(85)` çağrısının `"AA"` döndürdüğünü görmek için raporun geri kalanına ihtiyacınız yoktur.

## Yerel durum ve genel durum

Yukarıdaki programda her fonksiyonun ihtiyaç duyduğu veri parametre olarak geldi ve sonucu dönüş değeriyle gitti. Fonksiyonların içinde açılan `toplam`, `sayac` gibi değişkenler yerel durumdur (**local state**): Yalnızca o fonksiyon çalışırken vardır, dışarıdan görünmez ve fonksiyon bitince yok olur.

Prosedürel programlarda bir de genel durum (**global state**) bulunur: Programın her yerinden okunup değiştirilebilen değişkenler. C'de bir dosyanın en üstüne, hiçbir fonksiyonun içine yazılmayan değişkenler böyledir. C#'ta gerçek anlamda genel değişken yoktur, ama üst düzey deyimlerle yazılmış bir dosyada benzer bir etki elde edilebilir: `static` olmayan bir yerel fonksiyon, dosyanın üst kısmındaki değişkenleri okuyup değiştirebilir.

Aşağıdaki program bunu gösterir:

```csharp
int[] puanlar = [92, 67, 78, 45];
int gecmeEsigi = 50;                      // dosyanın her fonksiyonundan erişilebilen durum

Console.WriteLine(GecenSayisi()); // → 3

EsigiSikilastir();                        // uzaktaki bir fonksiyon eşiği değiştirir
Console.WriteLine(GecenSayisi()); // → 2

int GecenSayisi()                         // parametre almıyor; dış değişkenleri okuyor
{
    int sayac = 0;
    foreach (int puan in puanlar)
    {
        if (puan >= gecmeEsigi)
        {
            sayac++;
        }
    }
    return sayac;
}

void EsigiSikilastir()                    // dış değişkeni değiştiriyor
{
    gecmeEsigi = 70;
}
```

`GecenSayisi` iki kez, hiçbir argüman verilmeden çağrıldı ve iki farklı sonuç döndürdü. Çağrı satırına bakan biri bu farkı açıklayamaz; nedenini anlamak için arada çağrılan `EsigiSikilastir`'ın içine bakması ve onun `gecmeEsigi`'ni değiştirdiğini bilmesi gerekir. Fonksiyonun sonucu artık yalnızca girdilerine değil, programın geri kalanında olup bitenlere de bağlıdır.

C# 8 ile gelen `static` yerel fonksiyonlar bu tür gizli bağımlılıkları yasaklar. Bir yerel fonksiyonun önüne `static` yazarsanız, dışarıdaki değişkenlere dokunamaz:

```csharp
int gecmeEsigi = 50;

Console.WriteLine(GecerMi(60));

static bool GecerMi(int puan)
{
    return puan >= gecmeEsigi;            // ✗ dış değişkene erişim
}
// ✗ error CS8421: A static local function cannot contain a reference to 'gecmeEsigi'.
```

Derleyici programı çalıştırmadan reddeder. Düzeltme, eşiği bir parametre yapmaktır: `static bool GecerMi(int puan, int esik)`. Not raporu örneğindeki bütün fonksiyonların `static` olması bu yüzdendir: Her biri neye ihtiyaç duyuyorsa onu parametre listesinde açıkça ister.

::: warning Genel durum gizli bağımlılıklar yaratır
Bir fonksiyon genel bir değişkeni okuyorsa, sonucu o değişkeni değiştiren her satıra bağlıdır. Bir fonksiyon genel bir değişkeni değiştiriyorsa, o değişkeni okuyan her yeri etkiler. Program büyüdükçe bu bağlar görünmez bir ağa dönüşür: Bir yerdeki küçük değişiklik, hiç ilgisi yokmuş gibi görünen başka bir yeri bozar. Veriyi mümkün olduğunca parametreyle verin, sonucu dönüş değeriyle alın. C#'ta yerel fonksiyonları `static` yazmak bu disiplini derleyiciye denetletir.
:::

## Veri ile fonksiyonların ayrılığı

Prosedürel programlamanın belirleyici özelliği, verinin ve o veri üzerinde çalışan fonksiyonların ayrı durmasıdır. Not raporu programında öğrencilere ait veriler iki dizide duruyordu; o verileri işleyen fonksiyonlar ise ayrı ayrı tanımlanmıştı. Diziler, hangi fonksiyonların kendilerine dokunabileceği hakkında hiçbir şey bilmez. Fonksiyonlar da verinin uyması gereken kurallar hakkında yalnızca kendi içlerinde varsayımlar yapar.

Küçük bir programda bu ayrılık sorun çıkarmaz. Ama programa bir fonksiyon daha eklendiğinde ne olduğuna bakın. Listeden bir öğrenciyi silen bir fonksiyon yazalım:

```csharp
string[] isimler = ["Ayşe", "Mehmet", "Zeynep", "Can"];
int[] puanlar = [92, 67, 78, 45];

OgrenciSil(isimler, 1);                   // Mehmet'i sil

for (int i = 0; i < isimler.Length; i++)
{
    Console.WriteLine($"{isimler[i]}: {puanlar[i]}");
}

static void OgrenciSil(string[] isimler, int sira)
{
    for (int i = sira; i < isimler.Length - 1; i++)
    {
        isimler[i] = isimler[i + 1];      // sonraki adı bir sola kaydır
    }
    isimler[^1] = "-";                    // son konumu boşalt
}
```

```text
Ayşe: 92
Zeynep: 67
Can: 78
-: 45
```

`OgrenciSil` kendi işini doğru yaptı: Mehmet'i `isimler` dizisinden çıkardı ve sonraki adları bir sola kaydırdı. (`isimler[^1]` yazımı dizinin son elemanı demektir.) Ama fonksiyon yalnızca `isimler`'i aldı; `puanlar`'ı kaydırmak aklına gelmedi. Sonuç sessiz bir veri bozulmasıdır: Zeynep artık Mehmet'in puanını (67), Can da Zeynep'in puanını (78) taşıyor. Program hiçbir hata vermedi.

<OopDataSeparateDiagram />

Bu hatanın kökü `OgrenciSil`'in dikkatsizliği değil, programın yapısıdır. "Bir öğrencinin adı ile puanı her zaman birlikte hareket etmeli" kuralı hiçbir yerde yazılı değildir. Kural yalnızca programcıların aklında yaşar ve diziye dokunan her yeni fonksiyon onu yeniden hatırlamak zorundadır. Ayrıca öğrenciye yeni bir bilgi, örneğin öğrenci numarası eklemek isterseniz, üçüncü bir dizi açmanız ve öğrencileri ekleyen, silen, sıralayan bütün fonksiyonları bu diziyi de taşıyacak biçimde değiştirmeniz gerekir.

C'deki `struct` gibi kayıt yapıları, ilgili verileri tek bir yapıda toplayarak sorunun bir kısmını çözer: ad ve puan artık ayrı dizilerde değil, tek bir öğrenci kaydında durur. Ama o kayıt üzerinde çalışan fonksiyonlar yine dışarıdadır ve kaydın kurallarını korumak hala her fonksiyonun kendi sorumluluğudur. Kayıttaki puanı 150 yapan bir fonksiyonu kimse durdurmaz.

::: warning Birlikte değişmesi gereken veriyi ayrı yerlerde tutmak
Aynı varlığa ait bilgileri paralel dizilerde ya da birbirinden bağımsız değişkenlerde tutmak, onları tutarlı tutma işini veriye dokunan her fonksiyona yükler. Fonksiyon sayısı arttıkça birinin bu işi unutması kaçınılmaz hale gelir. Birlikte anlam taşıyan verileri tek bir yapıda toplayın; o yapının kurallarını koruyan kodu da mümkün olduğunca aynı yere yakın tutun.
:::

Son cümle, nesne yönelimli programlamanın çıkış noktasıdır. OOP, veriyi ve o veriyi değiştirmeye yetkili davranışı aynı yapıda, nesnede birleştirir; dışarıdaki kodun veriye ancak o davranışlar üzerinden dokunmasına izin verir. Böylece "ad ile puan birlikte hareket eder" ya da "puan 0 ile 100 arasındadır" gibi kurallar tek bir yerde yazılır ve korunur. Prosedürel programların büyüdükçe neden bu düzene ihtiyaç duyduğu [OOP'nin ortaya çıkış nedenleri](./why-oop) konusunda, nesnenin kendisi ise [Nesne yönelimli programlama](./object-oriented-programming) konusunda anlatılır.

::: tip Akılda tutun
Prosedürel programlamada veri ve fonksiyonlar ayrı yaşar. Verinin kurallarını korumak, o veriye dokunan her fonksiyonun ayrı ayrı sorumluluğudur; fonksiyon sayısı arttıkça bu sorumluluk dağılır.
:::

## Prosedürel programlamanın güçlü yanları

Bu sınırlara rağmen prosedürel programlama eskimiş bir tarz değildir:

- **Basittir.** Veri bir yerde, işlemler başka yerdedir; programı okumak için ek kavramlara ihtiyaç yoktur. Küçük ve orta boy programlar, komut satırı araçları ve betikler için çoğu zaman en uygun tarzdır.
- **Yeniden kullanımı sağlar.** Bir kez yazılan prosedür her yerden çağrılır. Hata bir yerde düzeltilir, düzeltme her yere yansır.
- **Test etmesi kolaydır.** Girdilerini parametreyle alıp sonucunu döndüren bir fonksiyon, programın geri kalanı olmadan denenebilir.
- **Makineye yakındır.** C gibi prosedürel diller, donanıma yakın çalışması gereken işletim sistemleri ve gömülü yazılımlar için hala temel araçtır.

Nesne yönelimli kodda da prosedürel düşünce kaybolmaz. Bir sınıfın metoduna baktığınızda, çoğu zaman küçük alt adımlara bölünmüş, yukarıdan aşağı tasarlanmış prosedürel bir kod görürsünüz. OOP prosedürleri ortadan kaldırmaz; onları veriyle birlikte paketler.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Prosedürel programlama | Procedural programming | Buyurgan programı adlandırılmış, yeniden kullanılabilir prosedürlere bölen tarz. |
| Prosedür | Procedure | Bir işi yapan, adı olan ve çağrılabilen kod bloğu; alt program, fonksiyon ya da metot olarak da anılır. |
| Parametre | Parameter | Prosedürün tanımında yer alan, dışarıdan girdi alan değişken. |
| Argüman | Argument | Prosedür çağrılırken parametreye verilen somut değer. |
| Dönüş değeri | Return value | Prosedürün çağırana geri verdiği sonuç. |
| Çağrı yığını | Call stack | Hangi prosedürün hangisini çağırdığını ve dönüş adreslerini tutan yapı. |
| Yerel fonksiyon | Local function | Başka bir metodun içinde tanımlanan fonksiyon; üst düzey deyimlerdeki fonksiyonlar böyledir. |
| Yapısal programlama | Structured programming | Akışı sıra, seçim, tekrar ve prosedür çağrılarıyla kuran, rastgele atlamalardan kaçınan yaklaşım. |
| Yukarıdan aşağı ayrıştırma | Top-down decomposition | Bir işi, kodlanabilecek kadar küçük alt işlere bölerek tasarlamak. |
| Yerel durum | Local state | Yalnızca bir fonksiyon çalışırken var olan ve dışarıdan görünmeyen değişkenler. |
| Genel durum | Global state | Programın her yerinden okunup değiştirilebilen değişkenler. |

## Özet

::: tip Özet
- Prosedürel programlama, buyurgan kodu adlandırılmış ve yeniden kullanılabilir prosedürlere böler. C#'ta bu parçalar metottur; üst düzey deyimlerle yazılmış bir dosyada yerel fonksiyonlar olarak tanımlanır.
- Prosedür, parametreleriyle girdi alır, gövdesinde buyurgan komutlar çalıştırır ve dönüş değeriyle sonuç verir.
- FORTRAN II (1958) kullanıcı alt programlarını getirdi; Dijkstra'nın 1968 tarihli mektubu yapısal programlamanın simgesi oldu; Pascal (1970) ve C (1972) prosedürel programlamanın klasik dilleri oldu.
- Yukarıdan aşağı ayrıştırma, bir işi her parçası birkaç satırlık bir prosedür olacak kadar küçük alt işlere böler.
- Genel durum gizli bağımlılıklar yaratır. Veriyi parametreyle verin, sonucu dönüş değeriyle alın; C#'ta `static` yerel fonksiyonlar bunu derleyiciye denetletir.
- Prosedürel programda veri ile fonksiyonlar ayrı yaşar ve verinin kurallarını korumak her fonksiyona dağılır. Bu sorun, veriyi ve davranışı birleştiren nesne yönelimli programlamanın çıkış noktasıdır.
:::

## Kaynaklar

- [Microsoft Learn: Top-level statements](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/program-structure/top-level-statements)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Wikipedia: Fortran](https://en.wikipedia.org/wiki/Fortran)
- [Wikipedia: Pascal (programming language)](https://en.wikipedia.org/wiki/Pascal_(programming_language))
- [Wikipedia: C (programming language)](https://en.wikipedia.org/wiki/C_(programming_language))
- [Wikipedia: Considered harmful](https://en.wikipedia.org/wiki/Considered_harmful)
