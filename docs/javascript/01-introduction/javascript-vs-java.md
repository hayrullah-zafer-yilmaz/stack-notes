---
title: JavaScript ve Java arasındaki farklar
description: İsim benzerliğinin hikayesi; tip sistemi, derleme modeli, nesne yönelimi, fonksiyonlar, eşzamanlılık, sayılar, hata yönetimi ve standartlar açısından JavaScript ile Java'nın karşılaştırması.
---

# JavaScript ve Java arasındaki farklar

JavaScript'i öğrenmeye başlayan herkes er geç şu soruyu sorar: "JavaScript, Java'nın bir türü mü?" Cevap kısaca hayırdır. Adları birbirine benzese de JavaScript ile Java farklı şirketlerde, farklı amaçlarla tasarlanmış, farklı ilkelere dayanan iki ayrı dildir. Ortak noktalarının çoğu, ikisinin de C dilinden miras aldığı sözdizimidir.

Bu konuda önce isim benzerliğinin nereden geldiğini, sonra iki dilin hangi noktalarda ayrıştığını göreceksiniz. Her farkı küçük bir örnekle göstereceğiz. Java bilmeniz gerekmiyor; Java örneklerini yalnızca karşılaştırma için okuyun.

::: info Bu konuda
- "JavaScript" adının Java'dan neden ödünç alındığı
- İlk bakışta iki dil arasındaki temel farklar
- Tip sistemi: statik ve güçlü ile dinamik ve zayıf
- Derleme ve çalıştırma modeli: JVM bytecode'u ile motorun içinde JIT
- Nesne yönelimi: sınıf tabanlı ile prototip tabanlı; erişim belirleyiciler, aşırı yükleme
- Fonksiyonlar, eşzamanlılık, sayılar, hata yönetimi, programın giriş noktası
- Standartlar ve yönetişim: JCP/OpenJDK ile TC39
- Benzerlikler ve Java'dan JavaScript'e geçen izler
- Tarayıcıda Java (applet'ler) ve JVM'de JavaScript (Rhino, Nashorn, GraalJS)
- Ayrıntılı karşılaştırma tablosu
:::

## İsim benzerliğinin hikayesi

1995, Java'nın yılıydı. Sun Microsystems'te James Gosling'in liderliğinde geliştirilen Java, Mayıs 1995'te duyurulmuştu. "Bir kez yaz, her yerde çalıştır" (**write once, run anywhere**, WORA) vaadiyle teknoloji dünyasının en çok konuşulan konusu olmuştu. Bu vaat, aynı Java programının değiştirilmeden Windows'ta, Mac'te ve Unix'te çalışabileceği anlamına geliyordu. Java ayrıca **applet** adı verilen küçük programlar olarak web sayfalarının içinde de çalışabiliyordu.

O yıllarda en yaygın web tarayıcısı Netscape'in Navigator'ıydı. Netscape, tarayıcısına Java desteği eklemek için Sun ile anlaşmıştı. Ama bir şeye daha ihtiyacı vardı: Tasarımcıların ve amatör programcıların da kullanabileceği, doğrudan sayfanın içine yazılabilen hafif bir **betik dili** (**scripting language**). Betik dili, büyük programlar kurmak yerine var olan bir ortamı (burada web sayfasını) küçük kod parçalarıyla yönetmek için tasarlanmış dildir.

Netscape'e Nisan 1995'te katılan Brendan Eich, bu dilin ilk prototipini Mayıs 1995'te yaklaşık on günde yazdı. Netscape yönetiminin isteği açıktı: Dil **Java'ya benzemeliydi**. Plan şuydu: Java, profesyonellerin büyük bileşenler yazacağı "büyük" dil olacaktı. Yeni betik dili ise bu bileşenleri sayfaya bağlayan "küçük kardeş" olacaktı. Dil kısa sürede üç ad değiştirdi:

- **Mocha**: Prototipin ilk adı (Mayıs 1995).
- **LiveScript**: Eylül 1995'te Navigator 2.0'ın deneme (beta) sürümünde verilen ad.
- **JavaScript**: 4 Aralık 1995'te Netscape ile Sun'ın ortak basın duyurusuyla verilen ad.

Son ad değişikliği tamamen bir **pazarlama** kararıydı. Amaç, Java'nın popülerliğinden yararlanmak ve iki dili birbirini tamamlayan ürünler olarak sunmaktı. "JavaScript" markası da Sun'a ait oldu; Sun'ı 2010'da satın alan Oracle bugün bu markanın sahibidir (ayrıntılar [JavaScript nedir?](./what-is-javascript#isim-ve-marka) sayfasında). Brendan Eich sonraki yıllarda, sözdiziminin Java'ya benzetilmesinin bir yönetim kararı olduğunu anlattı. Dilin asıl esin kaynakları başkaydı: Fonksiyonları değer gibi kullanma fikri Scheme dilinden, nesnelerin doğrudan başka nesnelerden miras alması fikri Self dilinden geldi. Ayrıntılar: [JavaScript'in tarihçesi](./history).

İsim karışıklığını anlatmak için iki şaka sık alıntılanır:

> Java ile JavaScript'in ilişkisi, araba (**car**) ile halı (**carpet**) arasındaki ilişkiye benzer.

> Java ile JavaScript'in ilişkisi, jambon (**ham**) ile hamster arasındaki ilişkiye benzer.

İkincisi genellikle web geliştirici Jeremy Keith'e atfedilir. İkisi de aynı şeyi anlatır: Adlarındaki ortak hece dışında iki dil arasında akrabalık yoktur.

## İlk bakışta temel farklar

Ayrıntılara girmeden önce en önemli farkları bir arada görelim. Bu sayfanın geri kalanı, bu tablonun her satırını açıklıyor:

| | Java | JavaScript |
| --- | --- | --- |
| Tipler ne zaman denetlenir? | Kod çalışmadan önce, derleme anında | Kod çalışırken |
| Kod nasıl dağıtılır? | Önceden derlenmiş ara kod (bytecode) olarak | Kaynak kodun kendisi olarak |
| Nesneler nasıl oluşur? | Sınıf adlı kalıplardan | Doğrudan başka nesnelerden (prototipler) |
| Aynı anda birden çok iş | Birden çok iş parçacığıyla | Tek iş parçacığı ve olay döngüsüyle |
| Nerede çalışır? | Java Sanal Makinesi (JVM) üzerinde | Tarayıcılarda, Node.js'te ve başka birçok ortamda |

::: tip Akılda tutun
Java ile JavaScript'i birbirine bağlayan şey bir pazarlama kararıdır, ortak bir tasarım değil. Benzer görünen sözdiziminin altında bambaşka iki dil vardır.
:::

## Tip sistemi

Bir değerin **tipi** (**type**), onun ne tür bir şey olduğunu söyler: sayı, metin (**string**), mantıksal değer (doğru/yanlış) gibi. İki dil tiplere çok farklı yaklaşır:

- Java **statik** tiplidir: Her değişkenin tipi kod yazılırken bellidir ve sonradan değişmez. `int sayi` diye tanımlanan bir değişkene yalnızca tam sayı konabilir. Kural ihlal edilirse kod **derlenmez**, yani çalıştırılabilir hale bile gelmez.
- Java **güçlü** tiplidir: Bir tipi başka bir tipe dönüştürmek istiyorsanız çoğu zaman bunu açıkça yazmanız gerekir. Dil kendiliğinden çok az dönüşüm yapar.
- JavaScript **dinamik** tiplidir: Tip değişkene değil, o an içindeki değere aittir. Bir değişkene önce sayı, sonra metin koyabilirsiniz.
- JavaScript **zayıf** tiplidir: Bir işlem uyumsuz tiplerle yapılırsa dil hata vermek yerine değerleri kendiliğinden dönüştürmeye çalışır. Buna **tip zorlaması** (**type coercion**) denir.

Aynı denemeleri iki dilde yapalım. Java örneği, bir metodun içinden alınmış bir parçadır:

::: code-group

```java [Tipler.java]
int sayi = 5;          // sayi: tam sayı (int) tipinde
String metin = "5";    // metin: String tipinde

// sayi = "beş";          // derleme hatası: incompatible types: String cannot be converted to int
// int t = sayi * metin;  // derleme hatası: bad operand types for binary operator '*'

int toplam = sayi + Integer.parseInt(metin); // dönüşüm açıkça yazılır → 10
String birlesim = sayi + metin;              // "55": + işareti metinle birleştirme yapar

var liste = new java.util.ArrayList<String>(); // Java 10+: var ile tip çıkarımı
```

```js [tipler.js]
let sayi = 5
const metin = '5'

sayi = 'beş'   // sorun yok: değişkenin sabit bir tipi yok
sayi = 5

console.log(sayi * metin) // → 25   ('5' kendiliğinden sayıya çevrilir)
console.log(sayi + metin) // → '55' (+ metinle birleştirme yapar)
console.log(sayi - '2')   // → 3    ('2' sayıya çevrilir)
console.log(true + 1)     // → 2    (true, 1 olarak sayılır)
```

:::

Java tarafında yorum satırına alınmış iki satır, kodu derlenemez hale getirir. Java, bir tam sayı değişkenine metin konmasına da, bir sayının bir metinle çarpılmasına da izin vermez. Metni sayıya çevirmek istiyorsanız `Integer.parseInt(metin)` ile bunu açıkça söylersiniz. Tek istisna `+` işaretidir: Taraflardan biri metinse Java da diğerini metne çevirip birleştirir.

JavaScript tarafında aynı satırların hepsi çalışır. `sayi * metin` işleminde JavaScript, çarpmanın sayılarla yapılabileceğini bilir ve `'5'` metnini sessizce `5` sayısına çevirir. `+` işaretinde ise taraflardan biri metin olduğu için birleştirme yapar ve `'55'` çıkar. Aynı iki değer, işarete göre bambaşka sonuçlar verir.

Bu esneklik hızlı denemeleri kolaylaştırır, ama hataları çalışma anına erteler. Java'nın derleme anında yakaladığı bir yanlışlık, JavaScript'te ancak o satır çalıştığında, belki de yanlış bir sonuç olarak sessizce ortaya çıkar. Statik tip denetimi isteyen JavaScript geliştiricileri TypeScript kullanır. Ayrıntılar: [JavaScript ve TypeScript ilişkisi](./javascript-and-typescript).

## Derleme ve çalıştırma modeli

Bilgisayarın işlemcisi ne Java'yı ne de JavaScript'i doğrudan anlar; yalnızca **makine kodunu** (**machine code**) çalıştırır. İki dil de kodu sonunda makine koduna çevirir. Fark, bu çevirinin **nerede** ve **ne zaman** yapıldığındadır.

<JavaVsJsDiagram />

### Java: önce geliştiricide derlenir, sonra kullanıcıda çalışır

1. Geliştirici kodu yazar (`.java` dosyası) ve kendi makinesinde `javac` derleyicisiyle derler.
2. `javac`, kodu doğrudan makine koduna değil, **bytecode** adı verilen bir ara koda çevirir. Bytecode belirli bir işlemciye ya da işletim sistemine bağlı değildir. `.class` dosyalarına yazılır ve genellikle `.jar` arşivleri halinde dağıtılır.
3. Kullanıcının makinesinde **JVM** (**Java Virtual Machine**, Java Sanal Makinesi) çalışır. JVM, bytecode'u alıp o makinenin işlemcisinde çalıştıran bir programdır. "Bir kez yaz, her yerde çalıştır" vaadinin sırrı budur: Her platform için ayrı bir JVM vardır, ama bytecode hepsinde aynıdır.
4. JVM bytecode'u önce satır satır **yorumlar** (**interpret**). Bu arada hangi kod parçalarının sık çalıştığını izler ve onları **JIT** (**Just-In-Time**, tam zamanında) derleyicisiyle makine koduna çevirir; böylece sık çalışan kod çok hızlanır. Java'nın varsayılan JVM'i **HotSpot**, bu iş için iki katmanlı bir derleyici kullanır: önce hızlı ama basit derleyen C1, sonra yavaş ama güçlü optimizasyon yapan C2 (**tiered compilation**).

JVM, sınıfları yüklerken (**class loader**) bytecode'un güvenli ve kurallara uygun olduğunu da doğrular (**bytecode verifier**). GraalVM Native Image gibi araçlarla Java kodu, kullanıcıya gitmeden önce doğrudan makine koduna da derlenebilir; buna **önceden derleme** (**ahead-of-time**, AOT) denir.

### JavaScript: kaynak kod dağıtılır, her şey motorda olur

JavaScript'te geliştiricinin yaptığı ayrı bir derleme adımı yoktur. Kaynak kod, çoğu zaman yalnızca küçültülmüş ve paketlenmiş olarak, olduğu gibi kullanıcıya gönderilir. Kodu çalıştıran **JavaScript motoru** (**JavaScript engine**), örneğin Chrome'daki V8, kod yüklendiğinde bütün işi kendisi yapar:

1. Kodu okur ve yapısını çözümler (**parse**).
2. Kendi iç bytecode'unu üretir ve yorumlamaya başlar.
3. Sık çalışan kısımları JIT ile makine koduna derler.
4. JIT, kodu hızlandırmak için bazı varsayımlarda bulunur; örneğin "bu fonksiyona hep sayı geliyor". Bir gün metin gelirse varsayım bozulur ve motor optimize kodu bırakıp bytecode'a geri döner. Buna **deoptimizasyon** (**deoptimization**) denir.

Ayrıntılar: [JavaScript Engine](./javascript-engine).

| | Java | JavaScript |
| --- | --- | --- |
| Kullanıcıya ne gönderilir? | Bytecode (`.class`, `.jar`) | Kaynak kod (`.js`) |
| Hatalar ne zaman görülür? | Geliştirici `javac` çalıştırınca | Sözdizimi hataları kod yüklenince, diğerleri o satır çalışınca |
| Taşınabilirlik nasıl sağlanır? | Her platform için bir JVM | Her platformda bir JavaScript motoru (her tarayıcı, Node.js) |
| Başlangıç süresi | JVM'in açılması zaman alır | Motor tarayıcıda zaten hazırdır |

## Nesne yönelimi: sınıf ile prototip

**Nesne** (**object**), birbiriyle ilgili verileri ve bu verilerle çalışan fonksiyonları tek bir yapıda toplar. Örneğin bir kedi nesnesinin adı (veri) ve ses çıkarma işlemi (fonksiyon) olabilir. Bir nesnenin içindeki fonksiyonlara **metot** (**method**) denir. İki dil de nesnelerle çalışır, ama nesneleri çok farklı biçimde üretir.

### Java: sınıf tabanlı

Java'da önce bir **sınıf** (**class**) yazarsınız. Sınıf bir kalıptır: Bu kalıptan üretilen her nesnenin hangi alanlara ve metotlara sahip olacağını belirler. Kalıptan üretilen nesnelere sınıfın **örnekleri** (**instance**) denir. Bir sınıf başka bir sınıftan **kalıtım** (**inheritance**) yoluyla türeyebilir; yani onun bütün özelliklerini alıp bazılarını değiştirebilir. Bir nesnenin yapısı derleme anında sınıf tanımıyla sabitlenir. Java'da geleneksel olarak her kod bir sınıfın içinde yazılır.

### JavaScript: prototip tabanlı

JavaScript'te nesneler doğrudan **başka nesnelerden** miras alır. Her nesnenin, başka bir nesneyi gösteren gizli bir bağlantısı vardır; bu bağlantının gösterdiği nesneye o nesnenin **prototipi** (**prototype**) denir. Bir özelliği nesnenin kendisinde bulamayan JavaScript, onu prototipinde, bulamazsa prototipin prototipinde arar. Bu bağlantı dizisine **prototip zinciri** (**prototype chain**) denir.

JavaScript'te de bir `class` sözdizimi vardır, ama 2015'te (ES2015 ile) eklenmiştir ve prototip modelinin üzerine kurulmuş bir **sözdizimi kolaylığıdır** (**syntactic sugar**). Yani daha okunur bir yazım sunar; arkasında yine fonksiyonlar ve prototipler çalışır. Bir başka fark: JavaScript nesneleri çalışma anında değiştirilebilir. Bir nesneye istediğiniz an yeni bir özellik ekleyebilir ya da var olanı silebilirsiniz.

Aynı örneği üç biçimde yazalım. Bir `Hayvan` var; her hayvanın bir adı ve kendini tanıtan bir metodu var. `Kedi` ise `Hayvan`'dan türüyor ve yalnızca sesini değiştiriyor:

::: code-group

```java [Hayvan.java]
public class Hayvan {
    private final String ad;      // her hayvanın değiştirilemeyen, gizli bir adı var

    public Hayvan(String ad) {    // yapıcı (constructor): nesne üretilirken çalışır
        this.ad = ad;
    }

    public String ses() {
        return "...";
    }

    public String tanit() {
        return ad + " der ki: " + ses();
    }
}

class Kedi extends Hayvan {       // Kedi, Hayvan'dan türer
    public Kedi(String ad) {
        super(ad);                // adı, Hayvan'ın yapıcısına ilet
    }

    @Override
    public String ses() {         // yalnızca sesi değiştir
        return "miyav";
    }
}

// new Kedi("Tekir").tanit() → "Tekir der ki: miyav"
```

```js [hayvan.js (class)]
class Hayvan {
  #ad // # ile başlayan alan gerçekten gizlidir (ES2022)

  constructor(ad) {
    this.#ad = ad
  }

  ses() {
    return '...'
  }

  tanit() {
    return `${this.#ad} der ki: ${this.ses()}`
  }
}

class Kedi extends Hayvan {
  ses() {
    return 'miyav'
  }
}

new Kedi('Tekir').tanit() // → 'Tekir der ki: miyav'
typeof Hayvan             // → 'function': sınıf aslında bir fonksiyondur
```

```js [hayvan.js (prototip)]
const hayvan = {
  ses() {
    return '...'
  },
  tanit() {
    return `${this.ad} der ki: ${this.ses()}`
  }
}

// kedi nesnesi, prototipi hayvan olacak biçimde üretilir: hayvan'dan miras alır
const kedi = Object.create(hayvan)
kedi.ad = 'Tekir'
kedi.ses = () => 'miyav'

kedi.tanit()                           // → 'Tekir der ki: miyav'
Object.getPrototypeOf(kedi) === hayvan // → true

kedi.yas = 3      // çalışma anında yeni bir özellik eklenebilir
delete kedi.yas   // ve silinebilir
```

:::

İlk iki sekme birbirine çok benziyor; JavaScript'in `class` sözdizimi Java'ya alışkın olanlar için bilerek tanıdık tutulmuştur. Ama `typeof Hayvan` satırı perdenin arkasını gösterir: JavaScript'te sınıf, aslında bir fonksiyondur.

Üçüncü sekme ise hiç sınıf kullanmaz. Önce sıradan bir `hayvan` nesnesi yazılır. `Object.create(hayvan)` prototipi `hayvan` olan yeni, boş bir nesne üretir. `kedi.tanit()` çağrıldığında JavaScript `tanit` metodunu önce `kedi`'nin kendisinde arar, bulamaz ve prototipe, yani `hayvan`'a bakar. Orada bulur ve çalıştırır. Metodun içindeki `this.ses()` ise önce `kedi`'ye bakar ve `kedi`'nin kendi `ses` metodunu bulur: `'miyav'`.

### Erişim belirleyiciler

Java'da bir sınıf üyesine kimin erişebileceği **erişim belirleyicileriyle** (**access modifiers**) belirlenir: `public` (herkes), `protected` (aynı paket ve türeyen sınıflar), `private` (yalnızca sınıfın kendisi) ve hiçbir belirleyici yazılmadığında geçerli olan **paket düzeyi** (**package-private**) erişim.

JavaScript'te uzun yıllar gerçek bir gizlilik yoktu. Geliştiriciler `_ad` gibi alt çizgiyle başlayan adlarla "buna dokunmayın" demeye çalıştı ya da kapanışlarla (aşağıda anlatılıyor) değerleri gizledi. ES2022 ile gelen `#ad` sözdizimi gerçek, çalışma anında da geçerli gizli alanlar ve metotlar sağlar. `protected` karşılığı ise yoktur. TypeScript'in `private` ve `protected` sözcükleri yalnızca derleme anında denetlenir.

### Metot aşırı yükleme

Java'da aynı adlı birden çok metot, parametreleri farklı olduğu sürece aynı sınıfta bulunabilir. Buna **metot aşırı yükleme** (**method overloading**) denir. Hangi metodun çalışacağına, çağrıdaki argümanların sayısına ve tipine bakarak derleyici karar verir.

JavaScript'te aynı adla ikinci bir metot yazmak, birincisinin **üzerine yazar**; yalnızca son tanım kalır:

::: code-group

```java [Hesap.java]
class Hesap {
    int topla(int a, int b) { return a + b; }               // iki tam sayı
    int topla(int a, int b, int c) { return a + b + c; }    // üç tam sayı
    double topla(double a, double b) { return a + b; }      // iki ondalıklı sayı
}

// topla(1, 2) → 3    topla(1, 2, 3) → 6    topla(1.5, 2.0) → 3.5
```

```js [hesap.js]
class Hesap {
  topla(a, b) {
    return a + b
  }
  topla(...sayilar) { // ilk tanımın üzerine yazar
    return sayilar.reduce((t, x) => t + x, 0)
  }
}

new Hesap().topla(1, 2, 3) // → 6
new Hesap().topla(1, 2)    // → 3, ama ikinci tanımla hesaplandı
```

:::

JavaScript örneğindeki `...sayilar` yazımı, fonksiyona verilen bütün argümanları `sayilar` adlı bir listede toplar; buna **rest parametresi** denir. JavaScript'te farklı çağrı biçimlerini desteklemek için tek bir fonksiyon yazılır ve içinde varsayılan değerler, rest parametreleri ya da gelen değerin tipine bakan kontroller kullanılır.

Java'daki `interface` ve `abstract class` kavramlarının da JavaScript'te doğrudan bir karşılığı yoktur; TypeScript bunları ekler. Java'daki **generics** (`List<String>` gibi, "metinlerden oluşan liste" anlamında tip parametreleri) JavaScript'te bulunmaz. İlginç bir benzerlik: Java'nın generics bilgisi de derlemeden sonra silinir (**type erasure**), tıpkı TypeScript'in tipleri gibi.

## Fonksiyonlar

Java'da fonksiyonlar her zaman bir sınıfa aittir; yani her fonksiyon bir metottur. Java 8 (2014) ile gelen **lambda ifadeleri** (`x -> x * x` gibi kısa, adsız fonksiyonlar) fonksiyonel programlama tarzını mümkün kıldı. Ancak bir lambda, perde arkasında her zaman bir **fonksiyonel arayüzün** (**functional interface**) örneğidir. Fonksiyonel arayüz, tek bir soyut metodu olan arayüzdür; `Function` ve `Predicate` bunlara örnektir.

JavaScript'te fonksiyonlar **birinci sınıf değerlerdir** (**first-class functions**). Yani bir fonksiyonla, bir sayıyla ya da metinle yapabileceğiniz her şeyi yapabilirsiniz: değişkene atayabilir, başka bir fonksiyona argüman olarak verebilir, bir fonksiyondan sonuç olarak döndürebilirsiniz.

Aşağıdaki iki örnek aynı işi yapar: Bir sayı listesinden çift sayıları seçer (`filter`) ve her birinin karesini alır (`map`). Java örneği bir metodun içinden alınmış bir parçadır:

::: code-group

```java [Liste.java]
import java.util.List;

List<Integer> sayilar = List.of(1, 2, 3, 4, 5, 6);

List<Integer> sonuc = sayilar.stream()
    .filter(x -> x % 2 == 0)  // çift olanları seç
    .map(x -> x * x)          // her birinin karesini al
    .toList();                // Java 16+

System.out.println(sonuc); // [4, 16, 36]
```

```js [liste.js]
const sayilar = [1, 2, 3, 4, 5, 6]

const sonuc = sayilar
  .filter((x) => x % 2 === 0) // çift olanları seç
  .map((x) => x * x)          // her birinin karesini al

console.log(sonuc) // → [4, 16, 36]
```

:::

Görünüş çok benzer. Fark, JavaScript'te fonksiyonların her şeyden önce birer değer olmasıdır. Bunu en iyi, fonksiyon döndüren bir fonksiyon gösterir:

```js
function carpan(k) {
  return (x) => x * k // yeni bir fonksiyon döndürür; bu fonksiyon k'yi hatırlar
}

const ikiKat = carpan(2) // ikiKat, "x'i 2 ile çarpan" bir fonksiyondur
ikiKat(21)               // → 42
```

`carpan(2)` çağrısı bitip geri döndüğünde `k` değişkeni normalde ortadan kalkmalıydı. Ama döndürülen fonksiyon, tanımlandığı yerdeki `k`'yi hatırlamaya devam eder. Bir fonksiyonun, tanımlandığı yerdeki değişkenleri bu şekilde yanında taşımasına **kapanış** (**closure**) denir. Kapanışlar JavaScript'in en güçlü özelliklerinden biridir ve ilerleyen bölümlerde ayrıntılı anlatılacak.

## Eşzamanlılık

Programlar çoğu zaman bekler: bir dosyanın okunmasını, bir sunucunun cevap vermesini, bir zamanlayıcının dolmasını. Bu beklerken başka işler de yapabilmek gerekir. İki dil bu soruna farklı çözümler getirir.

Önce bir kavram: **İş parçacığı** (**thread**), bir programın içinde komutları sırayla yürüten bir çalışma hattıdır. Bir programda birden çok iş parçacığı varsa, birden çok iş aynı anda yürüyebilir.

### Java: birden çok iş parçacığı

Java en başından **çok iş parçacıklı** (**multithreaded**) bir dildir. Bir iş beklerken o iş parçacığı durur, ama öteki iş parçacıkları çalışmaya devam eder. Java bunun için `Thread`, `ExecutorService`, `synchronized` blokları ve `java.util.concurrent` paketi gibi zengin araçlar sunar.

Bunun bir bedeli vardır: Bütün iş parçacıkları aynı belleği paylaşır. İki iş parçacığı aynı veriyi aynı anda değiştirmeye çalışırsa sonuç, hangisinin önce davrandığına bağlı olarak değişebilir. Bu hataya **yarış durumu** (**race condition**) denir. Önlemek için veriye aynı anda tek bir iş parçacığının dokunmasını sağlayan **kilitler** (**lock**) kullanılır. Java 21 (2023) ile gelen **sanal iş parçacıkları** (**virtual threads**, Project Loom), JVM'in yönettiği çok hafif iş parçacıklarıdır ve milyonlarcasının aynı anda çalışmasını mümkün kılar.

### JavaScript: tek iş parçacığı ve olay döngüsü

JavaScript'te sizin kodunuz **tek bir iş parçacığında** çalışır. Ağ isteği, dosya okuma ya da zamanlayıcı gibi beklemeli bir işi başlattığınızda JavaScript beklemez. İşi tarayıcıya ya da Node.js'e devreder ve sıradaki satırla devam eder. Bekleyen iş bittiğinde sonucu bir kuyruğa konur. **Olay döngüsü** (**event loop**) adı verilen mekanizma, eldeki kod bitince bu kuyruğa bakar ve sıradaki sonucu işleyecek fonksiyonu çalıştırır. Bu sonuçlar `Promise` nesneleri ve `async`/`await` yazımıyla ele alınır; bunlar ilerleyen bölümlerde anlatılacak.

Tek iş parçacığı olduğu için JavaScript'te yarış durumları ve kilitler çok daha nadir bir dertir. Gerçekten paralel çalışma gerektiğinde tarayıcıda **Web Workers**, Node.js'te **worker_threads** kullanılır. Bunlar ayrı iş parçacıklarıdır, ama belleği varsayılan olarak paylaşmaz; birbirleriyle mesaj göndererek haberleşir. Bellek paylaşımı gerektiğinde `SharedArrayBuffer` ve `Atomics` kullanılır.

İki yaklaşımı bir web sayfasının içeriğini indirme örneğiyle karşılaştıralım (Java örneğindeki `indir` metodunun başka bir yerde tanımlı olduğunu varsayıyoruz):

::: code-group

```java [Indir.java]
import java.util.concurrent.*;

ExecutorService havuz = Executors.newVirtualThreadPerTaskExecutor(); // Java 21+
Future<String> gelecek = havuz.submit(() -> indir("https://example.com")); // işi başka bir iş parçacığına ver

String icerik = gelecek.get(); // bu iş parçacığı, sonuç gelene kadar burada durur
```

```js [indir.js]
async function indir(url) {
  const res = await fetch(url) // bekler, ama iş parçacığını durdurmaz
  return res.text()
}

indir('https://example.com').then((icerik) => console.log(icerik.length))
console.log('Bu satır önce yazılır')
```

:::

Java'da `gelecek.get()` satırı, sonucu beklerken o iş parçacığını durdurur (**bloklar**). Başka iş parçacıkları olduğu için program bütünüyle donmaz. JavaScript'te ise beklemek iş parçacığını durdurmaz. İndirme sürerken bir sonraki satır çalışır, bu yüzden konsolda önce `'Bu satır önce yazılır'` görünür. İndirme bitince olay döngüsü `.then()` içine verilen fonksiyonu çalıştırır ve içeriğin uzunluğu yazılır.

Ayrıntılar: [JavaScript Runtime](./javascript-runtime).

## Sayılar

Java'da sekiz **ilkel tip** (**primitive type**) vardır ve bunların altısı sayılar içindir: tam sayılar için `byte` (8 bit), `short` (16 bit), `int` (32 bit), `long` (64 bit); ondalıklı sayılar için `float` (32 bit) ve `double` (64 bit). Kalan ikisi `char` (16 bitlik tek karakter) ve `boolean`'dır (doğru/yanlış). Çok büyük ya da hassas sayılar için `BigInteger` ve `BigDecimal` sınıfları kullanılır.

JavaScript'te uzun yıllar tek bir sayı tipi vardı: **Number**. Number, IEEE 754 standardındaki 64 bitlik **çift duyarlıklı kayan noktalı sayıdır** (**double-precision floating point**); yani Java'daki `double` ile aynı biçimdir. Tam sayı ile ondalıklı sayı arasında ayrım yoktur: `7` ile `7.0` aynı değerdir. Tam sayılar ±(2⁵³ − 1) aralığında (`Number.MAX_SAFE_INTEGER`, yani 9.007.199.254.740.991) hatasız temsil edilir. Daha büyük tam sayılar için ES2020'de **BigInt** tipi eklendi; BigInt değerleri sonlarına `n` harfi konarak yazılır.

::: code-group

```java [Sayilar.java]
System.out.println(7 / 2);                 // 3    (iki int bölünürse sonuç da int)
System.out.println(7 / 2.0);               // 3.5
System.out.println(0.1 + 0.2);             // 0.30000000000000004
System.out.println(Integer.MAX_VALUE + 1); // -2147483648 (taşma)
```

```js [sayilar.js]
console.log(7 / 2)             // → 3.5
console.log(Math.trunc(7 / 2)) // → 3  (tam kısmı almak için açıkça istemek gerekir)
console.log(0.1 + 0.2)         // → 0.30000000000000004 (Java'daki double ile aynı)
console.log(2 ** 53 + 1)       // → 9007199254740992 (hassasiyet kaybı: 1 eklenemedi)
console.log(2n ** 53n + 1n)    // → 9007199254740993n (BigInt ile doğru)
console.log(1 / 0)             // → Infinity
```

:::

Satır satır farklar şunlardır:

- **Bölme**: Java'da iki tam sayı bölündüğünde sonuç da tam sayıdır ve ondalık kısım atılır. JavaScript'te tam sayı tipi olmadığı için `7 / 2` doğrudan `3.5`'tir.
- **`0.1 + 0.2`**: İki dilde de aynı tuhaf sonuç çıkar, çünkü ikisi de aynı IEEE 754 biçimini kullanır. Bu bir JavaScript hatası değil, ondalıklı sayıların ikilik sistemde tam temsil edilememesinin sonucudur.
- **Taşma**: Java'da `int` tipinin en büyük değerine 1 eklemek, sayıyı en küçük negatif değere "döndürür". JavaScript'te ise çok büyük sayılarda taşma değil, hassasiyet kaybı olur: `2 ** 53 + 1` sonucu `2 ** 53` ile aynı çıkar.
- **Sıfıra bölme**: JavaScript'te `1 / 0` hata vermez, özel `Infinity` (sonsuz) değerini üretir. Java'da iki `int` ile sıfıra bölmek ise `ArithmeticException` hatası fırlatır.

## Hata yönetimi

Program çalışırken beklenmedik bir durum oluşabilir: Okunacak dosya yoktur, ağ bağlantısı kopmuştur. Bu durumlarda program bir **istisna** (**exception**) fırlatır. İstisna yakalanmazsa program durur. İki dilde de istisnaları ele almak için aynı sözcükler kullanılır: Riskli kod `try` bloğuna yazılır, hata `catch` bloğunda yakalanır, her durumda çalışması gereken kod `finally` bloğuna konur ve hata `throw` ile fırlatılır.

Fark, Java'nın **kontrollü istisnalarıdır** (**checked exceptions**). `IOException` gibi bir istisna fırlatabilen bir metot, bunu imzasında `throws` ile bildirmek zorundadır. O metodu çağıran kod da istisnayı ya yakalamak ya da kendisi yukarıya bildirmek zorundadır. Bunu yapmazsanız kod derlenmez:

```text
error: unreported exception IOException; must be caught or declared to be thrown
```

`RuntimeException`'dan türeyen istisnalar ise bu kurala tabi değildir (**unchecked**).

JavaScript'te kontrollü istisna yoktur. Hangi fonksiyonun hata fırlatabileceğini dil size söylemez. Ayrıca herhangi bir değer fırlatılabilir (`throw 'metin'` bile), ama her zaman bir `Error` nesnesi fırlatmak iyi bir alışkanlıktır; çünkü yalnızca `Error` nesneleri hatanın nerede oluştuğunu gösteren bilgiyi taşır. Beklemeli işlerde hatalar reddedilen Promise'lerle (**rejected promise**) taşınır ve `await` ile birlikte sıradan bir `try/catch` içinde yakalanır.

Java'da açılan bir dosyanın iş bitince kapatılmasını garanti eden `try-with-resources` adlı bir yapı vardır. JavaScript'te buna en yakın yapı, TC39'un **Explicit Resource Management** (açık kaynak yönetimi) önerisiyle gelen `using` bildirimidir. Node.js 24 gibi bazı ortamlar onu şimdiden destekler; kullanmadan önce hedef ortamınızdaki desteği kontrol edin.

İki dilde bir dosyanın ilk satırını okuyan bir fonksiyon:

::: code-group

```java [Oku.java]
import java.nio.file.*;
import java.io.IOException;

String oku(Path yol) throws IOException {            // fırlatabileceğini bildirmek zorunlu
    try (var okuyucu = Files.newBufferedReader(yol)) { // okuyucu, blok bitince kendiliğinden kapanır
        return okuyucu.readLine();
    }
}
```

```js [oku.js]
import { readFile } from 'node:fs/promises'

async function oku(yol) {
  try {
    return await readFile(yol, 'utf8')
  } catch (hata) {
    console.error('Okunamadı:', hata.message)
    throw new Error(`${yol} okunamadı`, { cause: hata }) // asıl hatayı da yanında taşı (ES2022)
  }
}
```

:::

JavaScript örneğindeki `{ cause: hata }`, yeni hatanın içine onu doğuran asıl hatayı da koyar. Böylece hatayı daha sonra inceleyen kişi, hem "dosya okunamadı" mesajını hem de nedenini (örneğin "böyle bir dosya yok") görebilir.

## Programın giriş noktası

Bir program çalıştırıldığında ilk hangi satırdan başlar? Buna programın **giriş noktası** (**entry point**) denir.

Java'da geleneksel olarak her program, bir sınıfın içindeki `public static void main(String[] args)` metoduyla başlar. JVM bu adı arar ve programı oradan başlatır. Java 11'den beri tek dosyalık programlar, ayrıca `javac` çalıştırmadan `java Merhaba.java` komutuyla doğrudan çalıştırılabilir. Java 25'te kesinleşen JEP 512 (**compact source files and instance main methods**) ise yeni başlayanlar için kuralları gevşetti: Artık bir sınıf tanımı yazmadan, yalnızca `void main()` metodu içeren bir dosya da yazılabiliyor.

JavaScript'te özel bir giriş noktası yoktur. Motor dosyayı ilk satırdan başlayarak yukarıdan aşağıya çalıştırır:

::: code-group

```java [Merhaba.java]
public class Merhaba {
    public static void main(String[] args) {
        System.out.println("Merhaba, dünya!");
    }
}
```

```js [merhaba.js]
console.log('Merhaba, dünya!')
```

:::

Çalıştırmak için:

```sh
# Java: önce derle, sonra çalıştır
javac Merhaba.java   # Merhaba.class dosyasını üretir
java Merhaba         # → Merhaba, dünya!

# JavaScript (Node.js): doğrudan çalıştır
node merhaba.js      # → Merhaba, dünya!
```

## Standartlar ve yönetişim

İki dilin nasıl geliştiği ve kimin karar verdiği de farklıdır:

- **Java**: Dil, **Java Language Specification** (JLS) ve **Java Virtual Machine Specification** belgeleriyle tanımlanır. Değişiklikler **Java Community Process** (JCP) içinde **JSR** (Java Specification Request) olarak, OpenJDK projesinde ise **JEP** (JDK Enhancement Proposal) olarak ilerler. Herkesin başvurduğu ana uygulama **OpenJDK**'dır. Java 10'dan (2018) beri altı ayda bir yeni sürüm çıkar. Bunların bazıları **LTS** (**long-term support**, uzun süreli destek) sürümü olur ve yıllarca güncelleme alır; 2021'den beri LTS sürümleri iki yılda bir gelir: Java 17 (2021), Java 21 (2023), Java 25 (2025).
- **JavaScript**: Dil, Ecma International'ın **TC39** komitesinin hazırladığı **ECMA-262** standardıyla tanımlanır. Yeni özellik önerileri Stage 0'dan Stage 4'e kadar aşamalardan geçer; her haziran standardın yeni bir baskısı yayımlanır. DOM gibi tarayıcı API'leri ise ECMA-262'de değil, WHATWG ve W3C standartlarında tanımlanır. Ayrıntılar: [ECMAScript nedir?](./what-is-ecmascript).

## Benzerlikler

Farklılıklar çok olsa da iki dil bazı ortak izler taşır:

- **C ailesinden gelen sözdizimi**: Süslü parantezlerle bloklar; `if`, `for`, `while`, `do...while`, `switch`, `break`, `continue`, `return`; `//` ve `/* */` yorumları; `++`, `+=`, `&&`, `||` operatörleri ve üçlü operatör `? :`. Bir Java geliştiricisi JavaScript kodunu ilk gördüğünde bu yüzden yabancılık çekmez.
- **Otomatik bellek yönetimi**: İkisinde de artık kullanılmayan bellek, **çöp toplayıcı** (**garbage collector**) tarafından kendiliğinden geri alınır. Programcının belleği elle serbest bırakması gerekmez.
- **`Math` nesnesi**: `Math.random()`, `Math.floor()`, `Math.max()`, `Math.PI` gibi adlar Java'nın `java.lang.Math` sınıfından alınmıştır.
- **Metin (string) metotları**: `charAt`, `indexOf`, `lastIndexOf`, `substring`, `toUpperCase`, `toLowerCase` gibi adlar iki dilde ortaktır.
- **`Date`**: JavaScript'in `Date` nesnesi, 1995'te Java'nın `java.util.Date` sınıfı örnek alınarak yazıldı ve o sınıfın tuhaflıklarını da miras aldı.
- **Ayrılmış sözcükler**: ES1–ES3 sürümlerinde Java'dan gelen `abstract`, `int`, `synchronized`, `final` gibi sözcükler, gelecekte kullanılmak üzere ayrılmıştı ve değişken adı olarak kullanılamıyordu. ES5 bunların çoğunu serbest bıraktı.

::: warning Akılda tutun: `Date` nesnesinde aylar 0'dan başlar
`java.util.Date`'ten miras kalan bir tuhaflık: JavaScript'te aylar **0'dan**, ayın günleri ise 1'den başlar. Ocak 0, aralık 11'dir.

```js
const d = new Date(2026, 0, 15) // 15 OCAK 2026: ay için 1 değil 0 yazılır!
d.getMonth()  // → 0  (ocak)
d.getDate()   // → 15 (ayın günü)
d.getDay()    // → 4  (haftanın günü; 0 = pazar, 4 = perşembe)
```

Java bu sorunları Java 8 ile gelen `java.time` paketiyle çözdü. JavaScript'teki karşılığı **Temporal** API'sidir. Temporal, yıllarca geliştirildikten sonra Mart 2026'da standarda kabul edildi (Aşama 4) ve ES2027 baskısında yer alması bekleniyor. Node.js 26'da varsayılan olarak açıktır, ama her tarayıcıda henüz bulunmayabilir; kullanmadan önce hedef ortamınızdaki desteği kontrol edin.
:::

## Tarayıcıda Java, JVM'de JavaScript

### Applet'ler: tarayıcıda Java

1990'ların ortasından 2010'lara kadar Java, tarayıcıda **applet** olarak çalışabiliyordu. Applet'ler bir tarayıcı eklentisiyle (**NPAPI plugin**) yüklenir, sayfanın içinde dikdörtgen bir alanda kendi arayüzlerini çizerdi. Netscape, sayfadaki JavaScript ile applet'in birbirini çağırabilmesi için **LiveConnect** adlı bir köprü de geliştirdi. JavaScript'in "Java'nın küçük kardeşi" olarak düşünülmesinin somut hali buydu: JavaScript sayfayı yönetecek, ağır işi applet yapacaktı.

Zamanla yavaş açılış, sık görülen güvenlik açıkları ve tarayıcıların eklenti modelini terk etmesiyle applet'ler ortadan kalktı:

- Chrome, NPAPI eklenti desteğini 2015'te kaldırdı. Firefox 52 (2017), Flash dışındaki NPAPI eklentilerini kapattı.
- Applet API'si Java 9'da kullanımdan kaldırıldı (**deprecated**), Java 17'de ise tamamen kaldırılmak üzere işaretlendi (JEP 398).
- Java uygulamalarını web'den başlatmayı sağlayan Java Web Start, Java 11'de JDK'dan çıkarıldı.

Bugün tarayıcıda JavaScript dışında bir dil çalıştırmanın standart yolu **WebAssembly**'dir. WebAssembly, tarayıcıların çalıştırabildiği, makine koduna yakın, düşük düzeyli bir kod biçimidir. Java kodu da TeaVM, J2CL ya da GraalVM gibi araçlarla JavaScript'e veya WebAssembly'ye derlenebilir.

### JVM'de JavaScript

Tersi de oldu: JVM'in içinde JavaScript çalıştıran motorlar yazıldı. Bu sayede Java uygulamaları, kullanıcının yazdığı JavaScript betiklerini çalıştırabildi.

- **Rhino**: Netscape'te başlayan, Java ile yazılmış bir JavaScript motoru (1997'den itibaren, sonra Mozilla bünyesinde). Java 6, betik çalıştırmaya yarayan `javax.script` API'siyle birlikte Rhino'yu JDK'ya ekledi.
- **Nashorn**: Java 8 (2014) ile gelen, daha hızlı bir JavaScript motoru. Java 11'de kullanımdan kaldırıldı, Java 15'te JDK'dan çıkarıldı (JEP 372). Bağımsız bir proje olarak sürüyor.
- **GraalJS**: GraalVM projesinin, güncel ECMAScript sürümlerini destekleyen ve JVM üzerinde çalışabilen JavaScript motoru.

## Hangisi ne zaman?

| İhtiyaç | Daha yaygın tercih |
| --- | --- |
| Tarayıcıda çalışan arayüz | JavaScript (ya da TypeScript); başka seçenek yok denecek kadar azdır |
| Kurumsal, uzun ömürlü arka uç sistemleri | Java (Spring Boot); ama Node.js de yaygındır |
| Çok sayıda ağ isteğiyle uğraşan API'ler, gerçek zamanlı uygulamalar (sohbet gibi) | Node.js |
| İşlemciyi yoğun kullanan, çok çekirdekli hesaplama | Java (JVM'in olgun JIT'i ve iş parçacıkları) |
| Android uygulaması | Kotlin ya da Java; çapraz platform için React Native (JavaScript) |
| Büyük veri ekosistemi (Hadoop, Kafka) | JVM dilleri |
| Ön yüzde ve arka uçta tek dil | JavaScript / TypeScript |

İki dil birbirinin rakibi değildir; çoğu zaman aynı sistemin farklı katmanlarında birlikte kullanılır. Tipik bir örnek: Java ile yazılmış bir arka uç, JavaScript ile yazılmış bir web arayüzüne JSON biçiminde veri gönderir.

## Ayrıntılı karşılaştırma tablosu

Bu sayfada anlatılan bütün farklar, tek tabloda:

| Ölçüt | Java | JavaScript |
| --- | --- | --- |
| Yaratıcı ve yıl | James Gosling, Sun Microsystems, 1995 | Brendan Eich, Netscape, 1995 |
| Bugün sahibi / yöneteni | Oracle; OpenJDK topluluğu, Java Community Process (JCP) | Ecma International TC39 komitesi |
| Standart | Java Language Specification (JLS), JVM Specification | ECMAScript, ECMA-262 |
| Sürüm temposu | Altı ayda bir; iki yılda bir uzun süreli destekli (LTS) sürüm | Yılda bir (her haziran) |
| Tip sistemi | Statik, güçlü | Dinamik, zayıf |
| Tip bildirimi | Zorunlu (Java 10'dan beri yerel değişkenlerde `var` ile çıkarım) | Yok (TypeScript ile isteğe bağlı) |
| Derleme | `javac` → bytecode (`.class`) → JVM yorumlar ve JIT ile derler (HotSpot) | Kaynak kod dağıtılır → motor ayrıştırır → bytecode ve JIT |
| Çalışma ortamı | Java Sanal Makinesi (JVM) | Tarayıcılar, Node.js, Deno, Bun ve diğerleri |
| Nesne modeli | Sınıf tabanlı (**class-based**) | Prototip tabanlı (**prototype-based**); `class` sözdizimi bir kolaylıktır |
| Kalıtım | Tek sınıftan kalıtım ve birden çok `interface` | Prototip zinciri; `class` ile tek `extends` |
| Fonksiyonlar | Sınıfa ait metotlar; Java 8'den beri lambda ifadeleri | Birinci sınıf fonksiyonlar, kapanışlar (**closures**) |
| Eşzamanlılık | Çok iş parçacıklı (**multithreading**); Java 21'den beri sanal iş parçacıkları | Tek iş parçacığı ve olay döngüsü; paralellik için Worker'lar |
| Giriş noktası | `main` metodu | Yok; dosya baştan sona çalışır |
| Dosya türleri | `.java` (kaynak), `.class` (bytecode), `.jar` (arşiv) | `.js`, `.mjs` (ES modülü), `.cjs` (CommonJS modülü) |
| Sayı tipleri | `byte`, `short`, `int`, `long`, `float`, `double`; `BigInteger`, `BigDecimal` | `Number` (IEEE 754, 64 bit kayan noktalı) ve `BigInt` |
| Tam sayı bölmesi | `7 / 2` → `3` | `7 / 2` → `3.5` |
| Metot aşırı yükleme | Var (**overloading**) | Yok; son tanım geçerlidir |
| Erişim belirleyiciler | `public`, `protected`, `private`, paket düzeyi | Yalnızca `#gizli` alanlar (ES2022); `protected` yok |
| Kontrollü istisnalar | Var (**checked exceptions**) | Yok |
| Generics | Var (derlemeden sonra silinir) | Yok (TypeScript ekler) |
| Bellek yönetimi | Çöp toplayıcı (G1, ZGC, Shenandoah…) | Çöp toplayıcı (her motorun kendi çöp toplayıcısı) |
| Tipik kullanım | Kurumsal arka uç (Spring), büyük veri, Android (bugün Kotlin ağırlıklı), masaüstü | Web ön yüzü, Node.js arka ucu, full-stack, mobil ve masaüstü (React Native, Electron) |

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Bir kez yaz, her yerde çalıştır | Write once, run anywhere (WORA) | Java'nın, bytecode ve JVM sayesinde taşınabilirlik vaadi. |
| Applet | Applet | Tarayıcı eklentisiyle web sayfasının içinde çalışan küçük Java programı. |
| Betik dili | Scripting language | Var olan bir ortamı küçük kod parçalarıyla yönetmek için tasarlanmış dil. |
| Java Sanal Makinesi | Java Virtual Machine (JVM) | Java bytecode'unu yorumlayan ve JIT ile makine koduna derleyen program. |
| Bytecode | Bytecode | Belirli bir işlemciye bağlı olmayan ara kod; Java'da `.class` dosyalarında saklanır. |
| Makine kodu | Machine code | İşlemcinin doğrudan çalıştırabildiği komutlar. |
| Tam zamanında derleme | Just-in-time (JIT) compilation | Sık çalışan kodun, program çalışırken makine koduna çevrilmesi. |
| Katmanlı derleme | Tiered compilation | Önce hızlı ve basit, sonra yavaş ama güçlü optimizasyonlarla derleme (HotSpot C1/C2). |
| Önceden derleme | Ahead-of-time (AOT) compilation | Kodun çalıştırılmadan önce makine koduna çevrilmesi. |
| Deoptimizasyon | Deoptimization | JIT'in varsayımı bozulunca optimize koddan bytecode'a geri dönülmesi. |
| Statik ve güçlü tipleme | Static and strong typing | Tiplerin derleme anında sabit olması ve kendiliğinden dönüşümlerin sınırlı olması. |
| Tip zorlaması | Type coercion | Bir işlem sırasında değerin kendiliğinden başka bir tipe çevrilmesi. |
| Nesne | Object | Birbiriyle ilgili verileri ve metotları bir arada tutan yapı. |
| Sınıf tabanlı | Class-based | Nesnelerin sınıf kalıplarından üretildiği nesne modeli. |
| Prototip tabanlı | Prototype-based | Nesnelerin doğrudan başka nesnelerden miras aldığı nesne modeli. |
| Prototip zinciri | Prototype chain | Bir özelliğin arandığı, nesneden nesneye uzanan bağlantılar dizisi. |
| Sözdizimi kolaylığı | Syntactic sugar | Var olan bir mekanizmayı daha okunur yazdıran sözdizimi. |
| Metot aşırı yükleme | Method overloading | Aynı adlı, farklı parametreli birden çok metot tanımlama. |
| Paket düzeyi erişim | Package-private | Java'da yalnızca aynı paketten erişilebilen üye. |
| Kapanış | Closure | Bir fonksiyonun, tanımlandığı yerdeki değişkenleri hatırlayıp yanında taşıması. |
| Birinci sınıf fonksiyon | First-class function | Değişkene atanabilen, argüman olarak verilebilen ve döndürülebilen fonksiyon. |
| Fonksiyonel arayüz | Functional interface | Java'da tek soyut metodu olan, lambda ile uygulanabilen arayüz. |
| İş parçacığı | Thread | Bir programın içinde komutları sırayla yürüten çalışma hattı. |
| Çok iş parçacıklı | Multithreaded | Aynı programda birden çok iş parçacığının birlikte çalışması. |
| Sanal iş parçacığı | Virtual thread | Java 21'deki, JVM'in yönettiği hafif iş parçacığı. |
| Yarış durumu | Race condition | Paylaşılan veriye aynı anda erişildiğinde sonucun işlemlerin sırasına bağlı olması. |
| Olay döngüsü | Event loop | Biten işlerin sonuçlarını sırayla ele alan JavaScript çalışma mekanizması. |
| Çift duyarlıklı kayan nokta | Double-precision floating point | IEEE 754 64 bit sayı biçimi; JavaScript'in `Number` tipi, Java'nın `double` tipi. |
| İstisna | Exception | Program çalışırken oluşan ve normal akışı kesen hata durumu. |
| Kontrollü istisna | Checked exception | Bildirilmesi ve ele alınması derleyici tarafından zorunlu tutulan istisna. |
| Giriş noktası | Entry point | Programın çalışmaya başladığı yer; Java'da `main` metodu. |
| Çöp toplayıcı | Garbage collector | Artık kullanılmayan belleği kendiliğinden geri alan mekanizma. |
| Kullanımdan kaldırılmış | Deprecated | Hala var olan ama kullanılmaması önerilen, ileride silinecek özellik. |

## Özet

::: tip Özet
- "JavaScript" adı, 1995'te Java'nın popülerliğinden yararlanmak için verilmiş bir pazarlama adıdır. Dil, Mocha ve LiveScript adlarından sonra 4 Aralık 1995'te bu adı aldı.
- Java statik ve güçlü, JavaScript dinamik ve zayıf tiplidir. Java tip hatalarını derleme anında yakalar; JavaScript değerleri kendiliğinden dönüştürür ve hataları çalışma anına erteler.
- Java kodu `javac` ile bytecode'a derlenir ve JVM'de çalışır. JavaScript'in kaynak kodu dağıtılır; motor onu ayrıştırır ve JIT ile derler.
- Java sınıf tabanlı, JavaScript prototip tabanlıdır. JavaScript'in `class` sözdizimi, prototiplerin üzerine kurulu bir kolaylıktır.
- JavaScript'te fonksiyonlar birinci sınıf değerlerdir ve kapanışlar oluşturur.
- Java çok iş parçacıklıdır. JavaScript tek iş parçacığı ve olay döngüsüyle çalışır; paralellik için Worker'lar kullanır.
- Java'da çok sayıda sayı tipi, metot aşırı yükleme, kontrollü istisnalar ve generics vardır; JavaScript'te bunlar yoktur.
- Java JCP ve OpenJDK ile, JavaScript TC39 ve ECMA-262 ile yönetilir.
- Ortak noktaları C tarzı sözdizimi, çöp toplama ve Java'dan alınan `Math` ve `Date` gibi adlardır.
:::

## Kaynaklar

- [MDN: JavaScript language overview](https://developer.mozilla.org/docs/Web/JavaScript/Language_overview)
- [MDN: Inheritance and the prototype chain](https://developer.mozilla.org/docs/Web/JavaScript/Inheritance_and_the_prototype_chain)
- [The Java Language Specification](https://docs.oracle.com/javase/specs/)
- [OpenJDK: JEP 398, Deprecate the Applet API for Removal](https://openjdk.org/jeps/398)
- [OpenJDK: JEP 372, Remove the Nashorn JavaScript Engine](https://openjdk.org/jeps/372)
- [OpenJDK: JEP 512, Compact Source Files and Instance Main Methods](https://openjdk.org/jeps/512)
- [Allen Wirfs-Brock, Brendan Eich: JavaScript: The First 20 Years (HOPL IV, 2020)](https://dl.acm.org/doi/10.1145/3386327)
