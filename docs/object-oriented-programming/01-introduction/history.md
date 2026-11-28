---
title: OOP'nin tarihçesi (History of OOP)
description: Sketchpad ve Simula'dan Smalltalk'a, C++, Objective-C ve Eiffel'den Java ve C#'a nesne yönelimli programlamanın tarihi; Alan Kay'in mesajlaşma fikri ve bugünün çok paradigmalı dilleri.
---

# OOP'nin tarihçesi (History of OOP)

Nesne yönelimli programlama tek bir kişinin tek bir günde bulduğu bir fikir değildir. 1960'larda Norveç'te benzetim (simülasyon) programları yazmak için geliştirilen bir dilde başladı, 1970'lerde Kaliforniya'da bir araştırma merkezinde bugünkü adını ve felsefesini kazandı, 1980'lerde C++ ile endüstriye girdi, 1990'larda Java ile ve 2000'lerde C# ile kurumsal yazılımın ana akımı oldu.

Bu tarihi bilmek, bugün C#'ta gördüğünüz birçok kavramın nereden geldiğini anlamanızı sağlar. `class`, alt sınıf ve sanal metot Simula'dan; "her şey birbirine mesaj gönderen nesnelerdir" fikri Smalltalk'tan; sınıfların derleyici tarafından sıkı denetlenmesi C++ çizgisinden gelir.

::: info Bu konuda
- Öncüller: Sketchpad'in ana çizim ve kopya fikri
- Simula I ve Simula 67: sınıf, nesne ve alt sınıfın doğuşu
- Alan Kay, Smalltalk ve "object-oriented" teriminin ortaya çıkışı
- Mesajlaşma fikri: Kay'in OOP tanımı
- C++, Objective-C ve Eiffel: 1980'lerde OOP'nin yayılması
- Java ve C#: kurumsal dönem
- Bugünün çok paradigmalı dilleri ve C#'ın evrimi
- Tarihte öne çıkan kişiler
:::

Aşağıdaki zaman çizelgesi bütün hikayeyi tek bakışta gösterir. Sayfanın geri kalanında her dönemi sırayla açacağız.

<OopHistoryTimelineDiagram />

## Öncüller: Sketchpad (1963)

OOP'nin fikirleri bir programlama dilinden önce bir çizim programında görüldü. Ivan Sutherland, 1963'te MIT'deki doktora tezi için **Sketchpad** adlı bir program yazdı. Sketchpad, ekrana ışıklı bir kalemle çizim yapılmasını sağlıyordu ve bugün tam bir grafik kullanıcı arayüzü kullanan ilk program olarak anılır.

Sketchpad'in bizim için önemli olan fikri şuydu: bir **ana çizim** (**master**) tanımlarsınız, sonra ondan istediğiniz kadar **kopya** (**instance**) üretirsiniz. Ana çizimi değiştirdiğinizde bütün kopyalar da değişir. Bu, bugünkü sınıf ve örnek ilişkisinin habercisidir: tarif bir yerde durur, ondan üretilen her şey o tarife bağlıdır.

## Simula: sınıfın doğuşu (1960'lar)

### Bir benzetim problemi

1960'ların başında Oslo'daki **Norveç Bilgisayar Merkezi**'nde (**Norsk Regnesentral**) Ole-Johan Dahl ve Kristen Nygaard, gerçek dünyadaki sistemleri bilgisayarda benzetmek (simüle etmek) için bir dil geliştirmeye başladı. Bir limanı, bir fabrikayı ya da bir banka kuyruğunu düşünün: içinde gemiler, makineler, müşteriler vardır. Her birinin kendi durumu (yük miktarı, sıradaki yeri) ve kendi davranışı (yanaşmak, işlenmek, beklemek) vardır ve hepsi aynı anda yaşar.

Bu tür bir sistemi, veriyi bir yerde ve fonksiyonları başka bir yerde tutan bir programla yazmak zordur. Dahl ve Nygaard'ın çözümü, her gerçek dünya varlığını programda kendi verisini ve davranışını taşıyan bir birim olarak temsil etmekti. Oslo Üniversitesi'nin anlatımına göre ilk dil **Simula I** 1961–1965 arasında, genel amaçlı halefi **Simula 67** ise 1965–1968 arasında geliştirildi.

### Simula 67'nin getirdikleri

Simula 67, bugün OOP denince akla gelen kavramların çoğunu ilk kez bir arada sundu. Oslo Üniversitesi'nin Dahl'a adanan sayfası bu katkıyı şöyle özetler: sınıf, alt sınıf, kalıtım ve nesnelerin program çalışırken dinamik olarak üretilmesi. Bjarne Stroustrup da C++'ın sınıf, türetilmiş sınıf ve sanal fonksiyon kavramlarını Simula'dan aldığını yazar.

Simula'nın asıl amacının benzetim olması bir rastlantı değildir. "Programdaki her şey, kendi durumu ve davranışı olan bir nesnedir" fikri, gerçek dünyayı modellemeye çalışırken doğdu. Bu fikrin bir amaç olarak nasıl geliştiği [OOP'nin amaçları](./goals) konusunda anlatılıyor.

Dahl ve Nygaard bu çalışmaları nedeniyle bilgisayar biliminin en prestijli ödülü sayılan **ACM Turing Ödülü**'nü 2001 yılı için aldılar.

::: tip Akılda tutun
Sınıf, alt sınıf ve sanal metot fikirleri Simula 67'den gelir. OOP, gerçek dünyadaki varlıkları programda modelleme ihtiyacından doğdu.
:::

## Smalltalk ve "object-oriented" terimi (1970'ler)

### Alan Kay ve Utah

Alan Kay, 1966 sonbaharında Utah Üniversitesi'nde lisansüstü öğrenciyken hem Sketchpad'i hem de Simula'yı tanıdı. Kay, 1993'te yazdığı "The Early History of Smalltalk" makalesinde Simula'daki yapıların Sketchpad'in ana çizim ve kopyalarına benzediğini fark ettiğini anlatır.

Kay'in aklına gelen fikir şuydu: bir bilgisayarı, birbirine yalnızca mesaj göndererek haberleşen çok sayıda küçük bilgisayara bölmek. Her küçük bilgisayar kendi verisini korur ve ona dışarıdan kimse dokunamaz. Kay bu nesneleri biyolojik hücrelere de benzetir: hücreler de iç yapılarını birbirlerine açmadan, yalnızca kimyasal mesajlarla haberleşir.

**Object-oriented** teriminin nereden geldiğini Kay, 2003'te Stefan Ram'a yazdığı bir e-postada anlatır. Kendi hatırladığına göre terimi Utah'ta, Kasım 1966'dan sonra, büyük olasılıkla 1967'de, ne üzerinde çalıştığını soran birine cevap verirken kullanmıştır. Bu bir kişisel hatıradır; terimin ilk kullanımına ait yazılı bir belge bulunmamaktadır.

### Xerox PARC ve Smalltalk sürümleri

Kay, 1970'lerin başında Xerox şirketinin Kaliforniya'daki araştırma merkezi **Xerox PARC**'a katıldı. Orada Dan Ingalls ve Adele Goldberg'in de bulunduğu Öğrenme Araştırmaları Grubu'yla **Smalltalk** dilini geliştirdi. Ingalls ilk sürümlerin çoğunu gerçekleştirdi, Goldberg belgelerin çoğunu yazdı.

- **Smalltalk-72:** İlk çalışan Smalltalk, 1972'de yazıldı.
- **Smalltalk-76:** Simula'ya benzeyen bir sınıf kalıtımı modeli ve bugün tanıdık gelen geliştirme araçlarının çoğunu içeren bir ortam eklendi.
- **Smalltalk-80:** Dışarıya açılan ilk sürüm oldu. Xerox, Smalltalk'u 1981'de PARC dışına açtı; *Byte* dergisinin Ağustos 1981 sayısı tamamen Smalltalk'a ayrıldı.

Smalltalk'ta tamsayılar, mantıksal değerler, karakterler, hatta sınıfların kendileri de birer nesnedir. `3 + 4` ifadesi bile Smalltalk'ta "`3` nesnesine, `4` argümanıyla `+` mesajını gönder" diye okunur. Toplamanın ne demek olduğuna `3` nesnesi karar verir.

## Mesajlaşma: Kay'in OOP tanımı

Bugün OOP denince çoğu kişinin aklına sınıflar ve kalıtım gelir. Kay'in kendisi ise başka bir şeyi öne çıkarır. 10 Ekim 1998'de Squeak (bir Smalltalk sürümü) e-posta listesine yazdığı mesajda şöyle der:

> "The big idea is 'messaging'." (Asıl büyük fikir mesajlaşmadır.)

Aynı mesajda, "nesne" terimini seçtiği için üzgün olduğunu, çünkü bu terimin insanları daha küçük olan fikre, yani nesnelerin kendisine odaklandırdığını ekler. 2003'teki e-postasında ise tanımını şöyle verir:

> "OOP to me means only messaging, local retention and protection and hiding of state-process, and extreme late-binding of all things."

Türkçesiyle: "OOP benim için yalnızca mesajlaşma, durumun yerel olarak tutulması, korunması ve gizlenmesi, ve her şeyin olabildiğince geç bağlanması demektir." Bu tanımın üç parçası vardır:

- **Mesajlaşma:** Nesneler birbirine yalnızca mesaj gönderir.
- **Durumun gizlenmesi:** Her nesne kendi verisini korur. Bugün buna kapsülleme diyoruz.
- **Geç bağlama** (**late binding**): Bir mesaja hangi kodun cevap vereceğine olabildiğince geç, program çalışırken karar verilir. Bugün C#'ta `virtual` metotlarla gördüğünüz çok biçimlilik bu fikrin sınırlı bir biçimidir.

Kay'in tanımında sınıf ve kalıtım yoktur. Bu, OOP'nin tek bir doğru tanımı olmadığını hatırlatır: Simula çizgisi sınıfları ve türleri, Smalltalk çizgisi mesajları ve nesnelerin bağımsızlığını öne çıkarır. C# ve Java, ikisinden de bir şeyler alır.

::: warning Kay'e atfedilen her sözü doğru kabul etmeyin
İnternette Alan Kay'e atfedilen pek çok söz dolaşır ve bazılarının kelimesi kelimesine nerede söylendiği doğrulanamaz. Bu sayfada yalnızca Kay'in kendi yazdığı e-postalardan ve makaleden alıntı yapılmıştır. Bir alıntıyı kullanmadan önce kaynağını bulun; bulamıyorsanız alıntı yerine fikri kendi sözlerinizle aktarın.
:::

## 1980'ler: OOP endüstriye giriyor

<OopLanguageLineageDiagram />

### C++ (1985)

Danimarkalı bilgisayar bilimci Bjarne Stroustrup, 1979'da "C with Classes" (sınıflı C) adını verdiği bir dil üzerinde çalışmaya başladı. Kendi anlatımıyla amacı, "Simula 67'nin teşvik ettiği tarzda verimli sistem programları yazmak"tı. Temel olarak da o dönemin en iyi sistem programlama dili saydığı C'yi seçti. Böylece Simula'nın programı düzenleme araçları, C'nin hızıyla bir araya geldi.

Dilin adı sonradan **C++** oldu. İlk ticari sürümü Ekim 1985'te, Stroustrup'un *The C++ Programming Language* kitabının ilk baskısıyla aynı anda yayımlandı. İlk ISO C++ standardı 1998'de onaylandı.

C++, OOP'yi Smalltalk'tan farklı bir yoldan götürdü. Smalltalk'ta mesajlara program çalışırken karar verilirken C++'ta çoğu çağrı derleme sırasında çözülür; yalnızca `virtual` işaretli metotlar çalışma anında seçilir. Bu, OOP'nin hızlı sistem yazılımlarında da kullanılabilmesini sağladı.

### Objective-C (1980'lerin başı)

Brad Cox ve Tom Love, 1981'de ITT'de Smalltalk'la tanıştıktan sonra C diline Smalltalk tarzı mesaj göndermeyi ekleyen **Objective-C**'yi geliştirdi. Dil, NeXT şirketinin 1988'de lisans almasıyla yaygınlaştı. Apple'ın NeXT'i satın almasından sonra macOS ve iOS uygulamalarının ana dili oldu ve bu rolünü 2014'te Swift tanıtılana kadar sürdürdü.

### Eiffel (1986)

Bertrand Meyer, 1985'te tasarlamaya başladığı ve ilk sürümü 1986'da çıkan **Eiffel** dilinde OOP'ye **sözleşmeyle tasarım** (**design by contract**) fikrini ekledi. Bir metodun çalışmadan önce neyi beklediğini (ön koşul), çalıştıktan sonra neyi garanti ettiğini (son koşul) ve bir nesnenin her zaman sağlaması gereken kuralları (sınıf değişmezi) kodun içine yazmak, Eiffel'in en önemli katkısıdır. [Nesne yönelimli programlama](./object-oriented-programming) konusundaki `BankaHesabi`'nın "bakiye hiçbir zaman eksiye düşmez" kuralı, bir sınıf değişmezidir.

## 1990'lar ve 2000'ler: kurumsal dönem

### Java (1995)

Sun Microsystems'ta James Gosling'in liderliğinde geliştirilen **Java**, Mayıs 1995'te tanıtıldı; JDK 1.0 ise 23 Ocak 1996'da yayımlandı. Sözdizimi C ve C++'a benziyordu ama alt düzey araçların çoğunu dışarıda bıraktı. Belleği programcı değil, otomatik bir **çöp toplayıcı** (**garbage collector**) yönetiyordu. Bir sınıf yalnızca tek bir sınıftan kalıtım alabiliyordu; birden çok kaynaktan özellik almak için arayüzler kullanılıyordu. Derlenmiş Java kodunun Java'yı destekleyen her platformda yeniden derlenmeden çalışması "bir kez yaz, her yerde çalıştır" (**write once, run anywhere**) sloganıyla anlatıldı.

Java, OOP'yi milyonlarca programcının günlük dili haline getirdi. Java'da uzun yıllar boyunca en küçük program bile bir sınıfın içinde yazılmak zorundaydı; bu, sınıfı her işin varsayılan aracı haline getirdi. Bu katılığın bedelleri [OOP'nin dezavantajları](./disadvantages) konusunda tartışılıyor. JavaScript ile adı dışında pek ilgisi olmadığını [JavaScript ve Java karşılaştırması](../../javascript/01-introduction/javascript-vs-java) sayfasında görebilirsiniz.

### C# (2000–2002)

Microsoft, 26 Haziran 2000'de yayımladığı bir basın bülteniyle **C#**'ı ".NET platformu için modern, nesne yönelimli bir programlama dili" olarak duyurdu; dil, Temmuz 2000'deki Profesyonel Geliştiriciler Konferansı'nda (PDC) ayrıntılı olarak tanıtıldı. Dilin baş tasarımcısı, daha önce Borland'da Turbo Pascal ve Delphi'yi geliştirmiş olan Danimarkalı mühendis **Anders Hejlsberg**'dir.

C# 1.0, Ocak 2002'de Visual Studio .NET 2002 ile birlikte yayımlandı. Microsoft'un kendi C# tarihçesi, ilk sürümün Java'ya çok benzediğini açıkça söyler: sınıflar, yapılar, arayüzler, olaylar, özellikler ve temsilciler (**delegates**) vardı, ama **genel türler** (**generics**), LINQ ve `async` yoktu. Dil, 2002'de Ecma tarafından ECMA-334 olarak, 2003'te ISO/IEC 23270 olarak standartlaştırıldı.

::: tip Akılda tutun
Simula sınıfı icat etti, Smalltalk nesneleri ve mesajları felsefeye dönüştürdü, C++ OOP'yi hızlı sistem yazılımına taşıdı, Java ve C# ise onu kurumsal yazılımın ana akımı yaptı.
:::

## Bugün: çok paradigmalı diller

2000'lerin ortasından itibaren nesne yönelimli diller, başka paradigmaların, özellikle [fonksiyonel programlamanın](./functional-programming) araçlarını almaya başladı:

- **C# 3.0 (Kasım 2007):** Lambda ifadeleri, uzantı metotları ve LINQ geldi. Microsoft'un tarihçesi bu sürümü, C#'ı nesne yönelimli ve fonksiyonel bir "melez" dile dönüştürmenin temeli olarak anlatır.
- **Java 8 (18 Mart 2014):** Java'ya lambda ifadeleri eklendi.
- **Swift (2014):** Apple, uygulama geliştirmede Objective-C'nin yerini alan Swift'i tanıttı.
- **C# 9 (Kasım 2020):** Değer eşitliği kullanan kayıt (`record`) tipleri geldi.
- **C# 15 (Kasım 2026):** Birleşim tipleri (**union types**) ve kapalı hiyerarşiler (**closed hierarchies**) eklendi.

Bu değişimi tek bir sınıfın C# tarihindeki yazılışlarıyla görebilirsiniz. Aşağıdaki program aynı "nokta" kavramını üç dönemin tarzıyla yazıyor:

```csharp
var eski = new NoktaV1(3, 4);
var orta = new NoktaV3 { X = 3, Y = 4 };
var yeni = new Nokta(3, 4);

Console.WriteLine($"{eski.X}, {eski.Y}");
Console.WriteLine($"{orta.X}, {orta.Y}");
Console.WriteLine(yeni);
Console.WriteLine(yeni == new Nokta(3, 4));

List<Nokta> noktalar = [new(1, 2), new(5, 1), new(2, 8)];
var secilenler = noktalar.Where(n => n.X + n.Y > 5).Select(n => n.X);
Console.WriteLine(string.Join(", ", secilenler));

class NoktaV1
{
    private int x;
    private int y;

    public NoktaV1(int x, int y)
    {
        this.x = x;
        this.y = y;
    }

    public int X { get { return x; } }
    public int Y { get { return y; } }
}

class NoktaV3
{
    public int X { get; set; }
    public int Y { get; set; }
}

record Nokta(int X, int Y);
```

```text
3, 4
3, 4
Nokta { X = 3, Y = 4 }
True
5, 2
```

Üç sınıfı sırayla okuyalım:

- **`NoktaV1`, C# 1.0 tarzıdır.** Her değer için bir `private` alan, onu dolduran bir yapıcı ve alanı okuyan, gövdesi elle yazılmış bir özellik vardır. On dört satır, iki sayı tutmak içindir.
- **`NoktaV3`, C# 3.0 tarzıdır.** `{ get; set; }` yazımı, **otomatik özellik** (**auto-implemented property**) üretir: arkadaki alanı derleyici kendisi oluşturur. Nesne de `new NoktaV3 { X = 3, Y = 4 }` biçiminde, nesne başlatıcıyla (**object initializer**) kurulur. Kısadır, ama özellikler herkese açık biçimde değiştirilebilir.
- **`Nokta`, C# 9 tarzıdır.** Tek satırlık `record` tanımı, iki salt okunur özellik, bir yapıcı, okunabilir bir `ToString` çıktısı (`Nokta { X = 3, Y = 4 }`) ve değer eşitliği üretir. Bu yüzden `yeni == new Nokta(3, 4)` sonucu `True` olur.

Son iki satır, fonksiyonel tarzı gösterir. `Where` ve `Select`, C# 3.0 ile gelen LINQ metotlarıdır: "toplamı 5'ten büyük olan noktaları seç, her birinin `X` değerini al" der. Döngü yazılmaz, ne istendiği tarif edilir. Köşeli parantezli liste yazımı ise C# 12 ile gelen koleksiyon ifadesidir.

Bugün iyi bir C# programı bu tarzları bir arada kullanır: kuralı ve durumu olan kavramlar sınıf olarak, değişmeyen küçük değerler `record` olarak, veri dönüşümleri ise LINQ ile yazılır. OOP'nin bu karma dünyadaki yeri [OOP ve diğer paradigmaların karşılaştırılması](./paradigm-comparison) konusunda ele alınıyor.

::: warning "Eski tarz yanlıştır" diye düşünmeyin
`NoktaV1` gibi uzun yazılmış bir sınıf bugün de doğru çalışır ve eski kod tabanlarında sık karşınıza çıkar. Yeni sözdizimi aynı fikri daha kısa yazmanızı sağlar; OOP'nin kavramlarını değiştirmez. Bir kod tabanında hangi tarzın kullanıldığını görüp ona uymak, tarzlar arasında gidip gelmekten daha okunur bir sonuç verir.
:::

## Tarihte öne çıkan kişiler

| Kişi | Katkısı |
| --- | --- |
| Ivan Sutherland | Sketchpad (1963): ana çizim ve kopya fikri. |
| Ole-Johan Dahl ve Kristen Nygaard | Simula I ve Simula 67: sınıf, alt sınıf, kalıtım. 2001 Turing Ödülü. |
| Alan Kay | Smalltalk'un tasarımcısı; "object-oriented" terimi ve mesajlaşma fikri. |
| Dan Ingalls | Smalltalk'un ilk sürümlerinin çoğunu gerçekleştirdi. |
| Adele Goldberg | Smalltalk belgelerinin çoğunu yazdı. |
| Bjarne Stroustrup | C++ (1979'da "C with Classes", 1985'te ilk ticari sürüm). |
| Brad Cox ve Tom Love | Objective-C: C'ye Smalltalk tarzı mesajlaşma. |
| Bertrand Meyer | Eiffel (1986) ve sözleşmeyle tasarım. |
| James Gosling | Java (1995). |
| Anders Hejlsberg | C#'ın baş tasarımcısı (2000'den beri); daha önce Turbo Pascal ve Delphi. |

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| benzetim | simulation | Gerçek bir sistemin davranışını bilgisayarda taklit etmek. Simula'nın doğuş amacı. |
| ana çizim / kopya | master / instance | Sketchpad'de bir tarif ve ondan üretilen, tarife bağlı kopyalar. |
| alt sınıf | subclass | Başka bir sınıftan türeyen, onun üyelerini devralan sınıf. |
| mesaj | message | Smalltalk'ta bir nesneden bir iş yapmasını istemek; cevabı nesne seçer. |
| geç bağlama | late binding | Bir çağrıya hangi kodun cevap vereceğine program çalışırken karar verilmesi. |
| sözleşmeyle tasarım | design by contract | Ön koşul, son koşul ve sınıf değişmezlerini kodun parçası yapmak. |
| sınıf değişmezi | class invariant | Bir nesnenin her zaman sağlaması gereken kural. |
| çöp toplayıcı | garbage collector | Artık kullanılmayan nesnelerin belleğini kendiliğinden geri alan mekanizma. |
| otomatik özellik | auto-implemented property | Arkadaki alanı derleyicinin ürettiği özellik (C# 3.0). |
| kayıt | record | Değer eşitliği kullanan, kısa yazılan tip (C# 9). |
| çok paradigmalı | multi-paradigm | Birden çok programlama tarzını destekleyen dil. |

## Özet

::: tip Özet
- Sketchpad (1963), bir tariften bağlı kopyalar üretme fikriyle sınıf ve örnek ilişkisinin habercisi oldu.
- Dahl ve Nygaard, Norveç Bilgisayar Merkezi'nde benzetim için Simula I'i ve ardından Simula 67'yi geliştirdi. Sınıf, alt sınıf ve kalıtım buradan gelir; ikili 2001 Turing Ödülü'nü aldı.
- Alan Kay, Xerox PARC'ta Smalltalk'u geliştirdi ve "object-oriented" terimini kullandığını hatırlar. Ona göre asıl fikir mesajlaşma, durumun gizlenmesi ve geç bağlamadır.
- C++ (1985) OOP'yi hızlı sistem yazılımına, Objective-C Smalltalk tarzı mesajlaşmayı C'ye, Eiffel (1986) sözleşmeyle tasarımı OOP'ye taşıdı.
- Java (1995) ve C# (2000'de duyuruldu, 1.0 Ocak 2002) OOP'yi kurumsal yazılımın ana akımı yaptı.
- Bugünün dilleri çok paradigmalıdır: C# 3.0'dan beri lambda ve LINQ, C# 9'dan beri `record` tiplerini içerir.
:::

## Kaynaklar

- [Alan Kay: The Early History of Smalltalk (1993)](https://worrydream.com/EarlyHistoryOfSmalltalk/)
- [Alan Kay'in Stefan Ram'a e-postası (2003): "Dr. Alan Kay on the Meaning of Object-Oriented Programming"](http://userpage.fu-berlin.de/~ram/pub/pub_jf47ht81Ht/doc_kay_oop_en)
- [Alan Kay, squeak-dev e-posta listesi, 10 Ekim 1998](https://lists.squeakfoundation.org/pipermail/squeak-dev/1998-October/017019.html)
- [University of Oslo: Tribute to Ole-Johan Dahl](https://www.mn.uio.no/ifi/english/about/ole-johan-dahl/)
- [Bjarne Stroustrup's FAQ](https://www.stroustrup.com/bs_faq.html)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Microsoft: Microsoft Introduces Highly Productive .NET Programming Language: C# (26 Haziran 2000)](https://news.microsoft.com/source/2000/06/26/microsoft-introduces-highly-productive-net-programming-language-c/)
- [Wikipedia: Sketchpad](https://en.wikipedia.org/wiki/Sketchpad)
- [Wikipedia: Smalltalk](https://en.wikipedia.org/wiki/Smalltalk)
- [Wikipedia: Objective-C](https://en.wikipedia.org/wiki/Objective-C)
- [Wikipedia: Eiffel (programming language)](https://en.wikipedia.org/wiki/Eiffel_(programming_language))
- [Wikipedia: Java (programming language)](https://en.wikipedia.org/wiki/Java_(programming_language))
- [Wikipedia: Java version history](https://en.wikipedia.org/wiki/Java_version_history)
- [Wikipedia: C Sharp (programming language)](https://en.wikipedia.org/wiki/C_Sharp_(programming_language))
- [Wikipedia: Anders Hejlsberg](https://en.wikipedia.org/wiki/Anders_Hejlsberg)
