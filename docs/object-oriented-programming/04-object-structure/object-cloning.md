---
title: Nesne kopyalama (Object Cloning)
description: Bir nesnenin kopyasını üretmenin nedenleri ve her kopyanın cevapladığı iki soru; ICloneable'ın belirsizliği, MemberwiseClone ve tipli bir Kopyala metodu, kalıtımda kopyalama, kayıtlarda with ifadesinin arkasındaki klon metodu, Java'nın clone metodu, Python'ın copy modülü ve JavaScript'te prototipini kaybeden kopyalar.
---

# Nesne kopyalama (Object Cloning)

Bir nesnenin kopyası (**copy**), asıl nesneyle aynı değerleri taşıyan ama ondan ayrı bir kimliği olan yeni bir nesnedir. Kopyayı değiştirmek asıl nesneyi, asıl nesneyi değiştirmek kopyayı etkilemez; en azından en üst düzeyde. Bir nesnenin kopyasını üretme işine kopyalama (**cloning**) denir.

Bu sayfa önce kopyaya neden ihtiyaç duyulduğunu ve her kopyanın cevaplaması gereken iki soruyu ele alır. Sonra C#'ın kopyalama araçlarını sırayla inceler ve Java, Python ve JavaScript'in aynı işi nasıl yaptığını gösterir. Kopyanın asılla neyi paylaştığı sorusu bu grubun sonraki iki sayfasında, [Sığ kopya](./shallow-copy) ve [Derin kopya](./deep-copy) sayfalarında derinleşir.

::: info Bu konuda
- Atama neden kopya değildir
- Kopyalamanın üç nedeni: savunmacı kopya, anlık görüntü, değiştirilebilir bir başlangıç
- Her kopyanın iki sorusu: Ne paylaşılıyor, hangi tür çıkıyor?
- `ICloneable` ve belirsizliği
- `MemberwiseClone` ve tipli bir `Kopyala` metodu
- Kalıtımda kopyalama ve kovaryant dönüş türü (C# 9)
- Kayıtlar: `with` ifadesinin arkasındaki klon metodu
- Java'da `Cloneable`, Python'da `copy`, JavaScript'te `structuredClone`
:::

## Atama kopya değildir

Bir sınıf türündeki değişkeni başka bir değişkene atadığınızda nesne kopyalanmaz, yalnızca referans kopyalanır. `var b = a;` satırından sonra iki değişken aynı nesneyi gösterir ve biri üzerinden yapılan değişiklik ötekinden görünür. Aynı nesneye iki ayrı yoldan ulaşılmasına takma ad oluşturma (**aliasing**) denir; [Referans](../02-core-concepts/reference#takma-adlar-aynı-nesneye-iki-referans) konusunda iki siparişin paylaştığı adresle gösterildi.

Kopya ise ikinci bir nesnedir. Bellekte yeni bir yer ayrılır, asıl nesnenin değerleri oraya yazılır ve iki değişken artık iki ayrı nesneyi gösterir:

<OopObjectCloningAssignmentDiagram />

Bir şeyin gerçekten kopya olup olmadığını `ReferenceEquals(asil, kopya)` ile sınayabilirsiniz. Kopya için sonuç her zaman `False`'tur. `True` çıkıyorsa elinizdeki şey kopya değil, aynı nesnenin ikinci bir adıdır.

Değer türlerinde (`struct`) durum farklıdır: Atama, değerin tamamını zaten kopyalar ([Sınıf tabanlı programlama](../01-introduction/class-based-programming#c-ta-class-struct-ve-record)). Bu sayfa referans türlerini, yani sınıfları ve kayıtları konu alır. Bir yapının içinde referans taşıyan alanların atamada ne olduğu [Sığ kopya](./shallow-copy) sayfasında gösteriliyor.

::: tip Akılda tutun
`var b = a;` bir nesneye ikinci bir ad verir, ikinci bir nesne üretmez. Kopya istiyorsanız onu üreten bir metot çağırmanız gerekir.
:::

## Neden kopyalarız?

Kopyalama bir amaç değil, bir araçtır. Kopyaya üç durumda ihtiyaç duyarsınız.

### Savunmacı kopya (Defensive Copy)

Bir sınıf dışarıdan değiştirilebilir bir nesne alıyorsa ya da içindeki değiştirilebilir bir nesneyi dışarıya veriyorsa, o nesneyi başkalarıyla paylaşmış olur. Paylaşılan nesneyi değiştiren her kod, sınıfın kuralını onun haberi olmadan bozabilir. Çözüm, kapıda bir kopya almaktır: Sınıf kendi kopyasını saklar ya da dışarıya kopya verir. Bu kullanım [Değişmez sınıf](../03-class-structure/immutable-class#cozum-kapıda-kopyalamak-ve-degismez-koleksiyon) ve [Nesne bileşimi](../02-core-concepts/object-composition#parcaları-dısarıya-sızdırmamak) sayfalarında koleksiyonlarla gösterildi. Böyle bir kopyaya savunmacı kopya (**defensive copy**) denir.

### Anlık görüntü ve geri alma (Snapshot and Undo)

Bir düzenleyicide "geri al" komutu, değişiklikten önceki durumu bir yerde saklamayı gerektirir. Saklanan şey nesnenin o anki bir anlık görüntüsüdür (**snapshot**). Aşağıdaki program aynı işi iki kez yapar: Önce görüntü olarak nesnenin kendisini saklar, sonra bir kopyasını:

```csharp
var ayarlar = new Ayarlar { Tema = "koyu", YaziBoyutu = 14 };
var gecmis = new Stack<Ayarlar>();

gecmis.Push(ayarlar);
ayarlar.Tema = "açık";
ayarlar.YaziBoyutu = 18;
ayarlar = gecmis.Pop();
Console.WriteLine($"Kopyasız geri alma: {ayarlar}");

ayarlar = new Ayarlar { Tema = "koyu", YaziBoyutu = 14 };
gecmis.Push(ayarlar.Kopyala());
ayarlar.Tema = "açık";
ayarlar.YaziBoyutu = 18;
ayarlar = gecmis.Pop();
Console.WriteLine($"Kopyayla geri alma: {ayarlar}");

class Ayarlar
{
    public string Tema { get; set; } = "";
    public int YaziBoyutu { get; set; }

    public Ayarlar Kopyala() => new() { Tema = Tema, YaziBoyutu = YaziBoyutu };

    public override string ToString() => $"{Tema}, {YaziBoyutu} pt";
}
```

```text
Kopyasız geri alma: açık, 18 pt
Kopyayla geri alma: koyu, 14 pt
```

İlk denemede yığına (`Stack`) giren şey ayarların referansıydı. Sonraki iki satır aynı nesneyi değiştirdi ve yığındaki "eski durum" da onunla birlikte değişti; geri alma hiçbir şeyi geri getirmedi. İkinci denemede yığına ayrı bir nesne girdi ve değişiklikler ona dokunmadı. `Kopyala` burada elle yazıldı: Yeni bir nesne oluşturup iki özelliği ona taşıyor. Aynı işi daha az yazarak yapmanın yolları aşağıda.

### Değiştirilebilir bir başlangıç vermek

Bazen elinizde hazır, iyi yapılandırılmış bir nesne vardır ve kullanıcıya "bundan başla, istediğin gibi değiştir" demek istersiniz: bir belge şablonu, varsayılan ayarlar, bir oyundaki düşman türü. Herkese şablonun kendisini verirseniz ilk değiştiren herkesi etkiler. [Değiştirilebilir sınıf](../03-class-structure/mutable-class#risk-paylasılan-nesne-ve-takma-adlar) sayfasındaki `Ayarlar.Varsayilan` hatası tam olarak budur. Şablonun kopyasını verirseniz herkesin kendi nesnesi olur. Var olan bir nesneyi kopyalayarak yeni nesne üretmek, Yaratımsal Tasarım Kalıpları bölümünde ele alınacak Prototype kalıbının da temelidir.

## Her kopyanın iki sorusu

Hangi aracı kullanırsanız kullanın, bir kopya iki soruya cevap verir. Araçları birbirinden ayıran da bu cevaplardır.

**1. Ne paylaşılıyor?** Bir nesnenin alanları başka nesneleri gösterebilir: bir liste, bir adres, bir müşteri. Kopya bu nesneleri asılla paylaşır mı, yoksa onların da kopyasını mı alır? Yalnızca en üstteki nesneyi kopyalayıp gösterilen nesneleri paylaşan kopyaya sığ kopya (**shallow copy**), gösterilen her şeyi de kopyalayan kopyaya derin kopya (**deep copy**) denir. Bu sayfadaki örnekler çoğunlukla düz değerler taşır; paylaşmanın sonuçları [Sığ kopya](./shallow-copy) ve [Derin kopya](./deep-copy) sayfalarında.

**2. Hangi tür çıkıyor?** Bu sorunun iki katmanı vardır. Birincisi derleyicinin gördüğü türdür: Kopyalama metodu `object` mi döndürüyor, yoksa sınıfın kendisini mi? İkincisi çalışma anındaki türdür: `Sekil` türündeki bir değişken aslında bir `Daire` nesnesini gösteriyorsa, kopya bir `Daire` mi olur, yoksa yalnızca bir `Sekil` mi?

Aşağıdaki her bölümde bu iki soruyu soracağız. Sayfanın sonundaki tabloda cevaplar yan yana duruyor.

## C#: `ICloneable` ve belirsizliği

.NET'in ilk sürümünden beri `System` ad alanında `ICloneable` adında bir arayüz vardır. Tek bir metodu vardır: `object Clone()`. Adı ve amacı uygun görünse de iki sorunu vardır.

**Birinci sorun: dönüş türü `object`.** Derleyici, `Clone`'un ne döndürdüğünü bilmez. `ICloneable`'ı uygulayan bir `Nokta` sınıfında bile `Nokta b = a.Clone();` satırı derlenmez:

```text
error CS0266: Cannot implicitly convert type 'object' to 'Nokta'. An explicit conversion exists (are you missing a cast?)
```

`(Nokta)a.Clone()` yazınca program derlenir, ama dönüşüm yanlışsa hata derleme anında değil, çalışma anında çıkar.

**İkinci sorun: kopyanın ne kadar derin olduğu belli değil.** `ICloneable` belgesinin uygulayıcılara notu açıktır: Arayüz yalnızca `Clone`'un geçerli nesnenin bir kopyasını döndürmesini ister; kopyanın derin mi, sığ mı, yoksa ikisinin arasında bir şey mi olacağını belirtmez. .NET'in kendi türleri de bu boşluğu farklı doldurur:

```csharp
string metin = "merhaba";
object metinKopya = metin.Clone();
Console.WriteLine($"string.Clone  : aynı nesne mi? {ReferenceEquals(metin, metinKopya)}");

List<string>[] raflar = [["Kalem"], ["Defter"]];
var rafKopya = (List<string>[])raflar.Clone();
Console.WriteLine($"Array.Clone   : dizi aynı mı? {ReferenceEquals(raflar, rafKopya)}, ilk raf aynı mı? {ReferenceEquals(raflar[0], rafKopya[0])}");
```

```text
string.Clone  : aynı nesne mi? True
Array.Clone   : dizi aynı mı? False, ilk raf aynı mı? True
```

`string.Clone` hiç kopya üretmedi; belgesine göre aynı örneğe bir referans döndürür. `string` değişmez olduğu için bu bir hata değildir, ama "klon" sözcüğünün beklentisini karşılamaz. Dizinin `Clone`'u yeni bir dizi üretti, ama içindeki listeleri paylaştı: Sığ bir kopya. Elinizde yalnızca bir `ICloneable` varsa, hangisini alacağınızı bilemezsiniz.

Bu yüzden Microsoft'un tutumu nettir. `ICloneable` belgesi, `Clone`'u çağıranlar öngörülebilir bir kopyaya güvenemediği için arayüzün herkese açık API'lerde uygulanmamasını önerir. .NET tasarım kılavuzunun bu bölümünü 2003'te yorum için paylaşan Brad Abrams'ın yazısında kurallar şöyledir: "Do not implement ICloneable" ve "Do not use ICloneable in public APIs". Aynı metin ne yapılacağını da söyler: Kopyalamaya ihtiyacınız varsa kendi `Clone` ya da `Copy` metodunuzu tanımlayın ve kopyanın derin mi sığ mı olduğunu açıkça belgeleyin.

::: warning `ICloneable` bir sözleşme vermez
`ICloneable` uygulayan bir nesnenin `Clone` metodu size aynı nesneyi, sığ bir kopyayı ya da derin bir kopyayı verebilir. Kendi türleriniz için bu arayüzü uygulamayın. Bunun yerine dönüş türü sınıfın kendisi olan, adı ya da belgesi kopyanın derinliğini söyleyen bir metot yazın: `Kopyala`, `SigKopya`, `DerinKopya`.
:::

## `MemberwiseClone`: hazır sığ kopya

`System.Object`'in `protected` bir metodu olan `MemberwiseClone`, her sınıfa hazır bir kopyalama mekanizması verir. Belgesine göre yeni bir nesne oluşturur ve geçerli nesnenin statik olmayan bütün alanlarını ona kopyalar. Alan bir değer türüyse bit bit kopyalanır. Alan bir referans türüyse referans kopyalanır, gösterilen nesne kopyalanmaz. Yani sonuç her zaman sığ bir kopyadır.

`protected` olduğu için metodu sınıfın dışından çağıramazsınız. Bir `Nokta` nesnesi için üst düzey koddan `a.MemberwiseClone()` yazmak derlenmez:

```text
error CS1540: Cannot access protected member 'object.MemberwiseClone()' via a qualifier of type 'Nokta'; the qualifier must be of type 'Program' (or derived from it)
```

Hata mesajındaki `Program`, üst düzey deyimlerin derleyici tarafından yerleştirildiği sınıftır. `protected` bir üyeye yalnızca sınıfın kendisi ve ondan türeyen sınıflar, kendi türleri üzerinden erişebilir. Bu kısıtlama bilinçlidir: Bir sınıfın kopyalanıp kopyalanamayacağına sınıfın kendisi karar verir.

Yaygın yol, `MemberwiseClone`'u dönüş türü sınıfın kendisi olan herkese açık bir metotla sarmaktır. Aşağıdaki sınıf her yeni noktaya artan bir numara veriyor; bu numara, kopyalamanın yapıcıdan geçip geçmediğini de gösterecek:

```csharp
var asil = new Nokta(1, 2);
Nokta kopya = asil.Kopyala();
kopya.X = 99;

Console.WriteLine($"asil : {asil}");
Console.WriteLine($"kopya: {kopya}");
Console.WriteLine($"Aynı nesne mi? {ReferenceEquals(asil, kopya)}");

class Nokta(int x, int y)
{
    private static int _sayac;

    public int No { get; } = ++_sayac;
    public int X { get; set; } = x;
    public int Y { get; set; } = y;

    public Nokta Kopyala() => (Nokta)MemberwiseClone();

    public override string ToString() => $"#{No} ({X}, {Y})";
}
```

```text
asil : #1 (1, 2)
kopya: #1 (99, 2)
Aynı nesne mi? False
```

`Kopyala` iki soruyu da cevapladı. Dönüş türü `Nokta` olduğu için çağıran dönüşüm yazmadı. Kopya ayrı bir nesne: `kopya.X = 99` asıl noktaya dokunmadı. Ama iki noktanın numarası da `#1`. `MemberwiseClone` ne yapıcıyı ne de `No`'nun başlatıcısını çalıştırdı; sayaç artmadı ve `No` alanı olduğu gibi kopyalandı.

::: warning `MemberwiseClone` yapıcıyı çalıştırmaz
`MemberwiseClone` belleği ayırıp alanları kopyalar; ne yapıcı ne de alan başlatıcıları çalışır. Yapıcıda yapılan her şey kopyada atlanır: doğrulama, sayaç artırma, olaylara abone olma, kimlik numarası üretme. Sınıfınızın her nesnesi benzersiz bir numara ya da `Guid` taşıyorsa, kopya asılla aynı kimliği taşır. Kopyanın yeni bir kimlik alması gerekiyorsa `Kopyala`'yı yapıcıdan geçecek biçimde yazın (`new Nokta(X, Y)`).
:::

## Kalıtımda kopyalama

Bir sınıf hiyerarşisinde kopyalama, ikinci sorunun ikinci katmanını öne çıkarır: Kopyadan hangi tür çıkar? Aşağıda bir `Sekil` ve ondan türeyen bir `Daire` var. `Sekil`'in iki kopyalama yolu var: kopyalama yapıcısı ve sanal bir `Kopyala` metodu.

```csharp
Sekil sekil = new Daire { Renk = "kırmızı", Yaricap = 3 };

Sekil yapiciIle = new Sekil(sekil);
Sekil metotla = sekil.Kopyala();
Console.WriteLine($"Kopyalama yapıcısı: {yapiciIle}");
Console.WriteLine($"Sanal Kopyala     : {metotla}");

Daire daire = new Daire { Renk = "mavi", Yaricap = 5 };
Daire daireKopya = daire.Kopyala();
Console.WriteLine($"Dönüşümsüz kopya  : {daireKopya}");

class Sekil
{
    public string Renk { get; set; } = "";

    public Sekil() { }
    public Sekil(Sekil kaynak) => Renk = kaynak.Renk;

    public virtual Sekil Kopyala() => (Sekil)MemberwiseClone();

    public override string ToString() => $"{GetType().Name}, {Renk}";
}

class Daire : Sekil
{
    public double Yaricap { get; set; }

    public override Daire Kopyala() => (Daire)base.Kopyala();

    public override string ToString() => $"{base.ToString()}, yarıçap {Yaricap}";
}
```

```text
Kopyalama yapıcısı: Sekil, kırmızı
Sanal Kopyala     : Daire, kırmızı, yarıçap 3
Dönüşümsüz kopya  : Daire, mavi, yarıçap 5
```

Satır satır inceleyelim:

- **Kopyalama yapıcısı** (**copy constructor**), aynı türden bir nesne alıp onun değerleriyle yeni bir nesne kuran yapıcıdır. `new Sekil(sekil)` her zaman bir `Sekil` üretir, çünkü `new` yalnızca yanında yazılan sınıftan nesne kurar. Kaynak bir `Daire` olduğu halde yarıçap kayboldu.
- **Sanal `Kopyala`** ise `MemberwiseClone`'a dayanır ve `MemberwiseClone` her zaman asıl nesnenin çalışma anındaki türünden bir nesne üretir. `Sekil` değişkeninin gösterdiği `Daire`'nin kopyası yine bir `Daire` oldu.
- **`Daire.Kopyala`** taban sınıftaki metodu ezerken dönüş türünü `Daire`'ye daralttı. Buna kovaryant dönüş türü (**covariant return type**) denir ve C# 9 (2020) ile geldi. Sayesinde `daire.Kopyala()` doğrudan bir `Daire` döndürür; çağıran dönüşüm yazmaz. C# 9'dan önce ezen metodun dönüş türü temel metodunkiyle aynı olmak zorundaydı.

<OopObjectCloningResultTypeDiagram />

Kopyalama yapıcısı, türetilmeyen (`sealed`) sınıflarda temiz ve açık bir yoldur; ayrıntıları [Kopyalama yapıcısı](../05-constructors/copy-constructor) konusunda.

::: tip Akılda tutun
`new X(kaynak)` her zaman bir `X` üretir. Bir türetilmiş nesneyi temel türdeki bir değişken üzerinden kopyalayacaksanız sanal bir `Kopyala` metodu yazın ve türetilmiş sınıflarda dönüş türünü daraltın (C# 9).
:::

## Kayıtlar: `with` ifadesinin arkasında

Kayıtlar (`record`) için kopyalama yazmanız gerekmez; `with` ifadesi bir kaydın kopyasını üretir ve verdiğiniz özellikleri değiştirir. `with`'in sığ kopya ürettiği ve yapıcıdaki doğrulamayı atladığı [Değişmez sınıf](../03-class-structure/immutable-class#with-sıg-kopya-uretir) sayfasında gösterildi. Burada `with`'in kopyayı nasıl ürettiğine bakalım.

C# dil belirtimine göre derleyici her kayıt sınıfı için iki kopyalama üyesi üretir: bir kopyalama yapıcısı ve adı derleyiciye ayrılmış, parametresiz, herkese açık bir klon metodu. `with`, önce klon metodunu çağırır; klon metodu da kopyalama yapıcısını çağırır. Bu üyeleri yansıma (**reflection**) ile görebiliriz. Yansıma, bir türün üyelerini çalışma anında listeleyip kullanmayı sağlar; ilk adımları [Nesnenin özellikleri ve metotları](./object-properties-and-methods) sayfasında.

```csharp
using System.Reflection;

var tumu = BindingFlags.Instance | BindingFlags.Public | BindingFlags.NonPublic | BindingFlags.DeclaredOnly;

foreach (var metot in typeof(Nokta).GetMethods(tumu))
    if (metot.Name.Contains("Clone"))
        Console.WriteLine($"metot : {metot.ReturnType.Name} {metot.Name}()  public: {metot.IsPublic}, virtual: {metot.IsVirtual}");

foreach (var yapici in typeof(Nokta).GetConstructors(tumu))
    Console.WriteLine($"yapıcı: Nokta({string.Join(", ", yapici.GetParameters().Select(p => p.ParameterType.Name))})  protected: {yapici.IsFamily}");

Nokta nokta = new RenkliNokta(1, 2, "yeşil");
Nokta kopya = nokta with { X = 10 };
Console.WriteLine(kopya);

record Nokta(int X, int Y);
record RenkliNokta(int X, int Y, string Renk) : Nokta(X, Y);
```

```text
metot : Nokta <Clone>$()  public: True, virtual: True
yapıcı: Nokta(Int32, Int32)  protected: False
yapıcı: Nokta(Nokta)  protected: True
RenkliNokta { X = 10, Y = 2, Renk = yeşil }
```

Çıktı, kaydın kopyalama düzeneğini olduğu gibi gösteriyor:

- **`<Clone>$`** derleyicinin ürettiği klon metodudur. Adındaki `<`, `>` ve `$` karakterleri C# adlarında kullanılamaz, bu yüzden onu kodunuzdan çağıramazsınız; yalnızca `with` kullanır. Metot `virtual`'dır ve türetilmiş kayıt onu ezer.
- **`Nokta(Nokta)`** kopyalama yapıcısıdır. Belirtime göre kayıt `sealed` değilse `protected`, `sealed` ise `private` üretilir.
- **Son satır**, `Nokta` türündeki bir değişkenle `with` yazıldığında bile sonucun `RenkliNokta` olduğunu gösteriyor. `<Clone>$` sanal olduğu için çalışma anındaki türün metodu çalıştı. Microsoft'un `with` belgesi de bunu söyler: Sonuç, işlenenle aynı çalışma anı türündedir.

Klon metodu derleyiciye ayrıldığı için kendi `Clone` metodunuzu bile yazamazsınız. Bir kayda `public Nokta Clone() => this with { };` eklemeyi denerseniz:

```text
error CS8859: Members named 'Clone' are disallowed in records.
```

`with`'in neyi paylaştığını değiştirmek isterseniz kopyalama yapıcısını kendiniz yazabilirsiniz; `with` o zaman sizin yapıcınızı çağırır. Bunun bir örneği [Derin kopya](./deep-copy) sayfasında.

## Java: `Cloneable` ve `clone()`

Java'da her nesnenin `Object`'ten gelen `protected` bir `clone()` metodu vardır ve C#'taki `MemberwiseClone` gibi alan alan kopyalar. Farkı, bir izin mekanizmasına bağlı olmasıdır. Javadoc'a göre bir sınıf, `Object.clone()`'a "bu sınıfın örneklerini alan alan kopyalamak yasaldır" demek için `Cloneable` arayüzünü uygular. Bu arayüzü uygulamayan bir nesnede `clone()` çağrılırsa `CloneNotSupportedException` fırlatılır.

```java
public class Kopyalama {
    public static void main(String[] args) throws Exception {
        Nokta a = new Nokta(1, 2);
        Nokta b = a.clone();
        b.x = 99;
        System.out.println("a.x = " + a.x + ", b.x = " + b.x);
        new Renk().kopya();
    }
}

class Nokta implements Cloneable {
    int x, y;

    Nokta(int x, int y) { this.x = x; this.y = y; }

    @Override
    public Nokta clone() {
        try {
            return (Nokta) super.clone();
        } catch (CloneNotSupportedException e) {
            throw new AssertionError(e);
        }
    }
}

class Renk {
    Renk kopya() throws CloneNotSupportedException {
        return (Renk) super.clone();
    }
}
```

```text
a.x = 1, b.x = 99
Exception in thread "main" java.lang.CloneNotSupportedException: Renk
	at java.base/java.lang.Object.clone(Native Method)
	at Renk.kopya(Kopyalama.java:28)
	at Kopyalama.main(Kopyalama.java:7)
```

`Nokta`, `Cloneable`'ı uyguladığı için `super.clone()` çalıştı ve ayrı bir nokta üretti. `clone` metodunu ezerken dönüş türünü `Nokta`'ya daralttığı için çağıran dönüşüm yazmadı. `Renk` aynı çağrıyı yaptı, ama `Cloneable`'ı uygulamadığı için `Object.clone()` istisna fırlattı. Program `java Kopyalama.java` komutuyla, Java 21 ile çalıştırıldı.

`Cloneable` içinde tek bir metot bile olmayan bir işaretleyici arayüzdür (**marker interface**): Yalnızca bir izni işaretler. Javadoc bunu açıkça vurgular: Arayüz `clone` metodunu içermez, bu yüzden bir nesneyi yalnızca bu arayüzü uyguladığı için kopyalamak mümkün değildir. Joshua Bloch, *Effective Java* (3. baskı, 2018) kitabının 13. maddesinde ("Override clone judiciously") bu tasarımı eleştirir: Arayüzün temel kusuru bir `clone` metodu içermemesi ve `Object`'in `clone` metodunun `protected` olmasıdır. Bloch'un önerisi, nesne kopyalamak için bir kopyalama yapıcısı ya da bir kopyalama fabrikası (**copy factory**), yani kopyayı döndüren statik bir metot sunmaktır.

## Python: `copy` modülü

Python'da kopyalama standart kütüphanedeki `copy` modülüyle yapılır. `copy.copy(x)` sığ, `copy.deepcopy(x)` derin bir kopya üretir. Bir sınıf kendi sığ kopyalanma biçimini `__copy__` metoduyla belirleyebilir; `copy.copy` bu metodu bulursa onu çağırır. Aşağıdaki programda `Belge` bu metodu tanımlamıyor, ondan türeyen `NumaraliBelge` tanımlıyor:

```python
import copy


class Belge:
    sayac = 0

    def __init__(self, baslik, etiketler):
        Belge.sayac += 1
        self.no = Belge.sayac
        self.baslik = baslik
        self.etiketler = etiketler


class NumaraliBelge(Belge):
    def __copy__(self):
        return NumaraliBelge(self.baslik, list(self.etiketler))


for sinif in (Belge, NumaraliBelge):
    asil = sinif("Rapor", ["taslak"])
    kopya = copy.copy(asil)
    kopya.etiketler.append("onaylı")
    print(f"{type(kopya).__name__}: asıl #{asil.no} {asil.etiketler}, kopya #{kopya.no} {kopya.etiketler}")
```

```text
Belge: asıl #1 ['taslak', 'onaylı'], kopya #1 ['taslak', 'onaylı']
NumaraliBelge: asıl #2 ['taslak'], kopya #3 ['taslak', 'onaylı']
```

İlk satır C#'taki `MemberwiseClone`'a çok benziyor. Kopyanın türü yine `Belge`, ama `__init__` çalışmadı: Kopya asılın numarasını (#1) taşıyor. Etiket listesi paylaşıldığı için kopyaya eklenen "onaylı" asılda da göründü. İkinci satırda `__copy__` yeni belgeyi `__init__`'ten geçirerek üretti; kopya yeni bir numara (#3) aldı ve etiket listesi `list(...)` ile kopyalandığı için asıl etkilenmedi. Derin kopyanın karşılığı olan `__deepcopy__` [Derin kopya](./deep-copy) sayfasında. Python 3.13 ile gelen `copy.replace` ise C#'taki `with`'e benzer: Veri sınıflarının ve isimli demetlerin bazı alanlarını değiştirerek kopyasını üretir.

## JavaScript: kopyalar prototipi kaybeder

JavaScript'te bir nesneyi kopyalamanın üç yaygın yolu vardır: yayma sözdizimi (`{ ...p }`), `Object.assign({}, p)` ve tarayıcılarda Mart 2022'den beri bulunan, Node.js'in de sunduğu `structuredClone(p)`. İlk ikisi sığ, üçüncüsü derin bir kopya üretir. Aşağıdaki program bu üçünü, sınıfın kendi `kopyala` metodunu ve prototipi elle kuran bir yolu yan yana dener:

```javascript
class Nokta {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  uzunluk() {
    return Math.hypot(this.x, this.y);
  }

  kopyala() {
    return new Nokta(this.x, this.y);
  }
}

const p = new Nokta(3, 4);
const kopyalar = {
  "{ ...p }": { ...p },
  "Object.assign": Object.assign({}, p),
  "structuredClone": structuredClone(p),
  "p.kopyala()": p.kopyala(),
  "Object.create": Object.assign(Object.create(Object.getPrototypeOf(p)), p),
};

for (const [ad, kopya] of Object.entries(kopyalar)) {
  const sonuc = typeof kopya.uzunluk === "function" ? kopya.uzunluk() : "metot yok";
  console.log(ad.padEnd(16), kopya instanceof Nokta, sonuc);
}
```

```text
{ ...p }         false metot yok
Object.assign    false metot yok
structuredClone  false metot yok
p.kopyala()      true 5
Object.create    true 5
```

İlk üç kopya `x` ve `y` değerlerini taşıyor, ama hiçbiri artık bir `Nokta` değil ve `uzunluk` metotları yok. Böyle bir kopyada metodu doğrudan çağırmak (`structuredClone(p).uzunluk()`) `TypeError: structuredClone(...).uzunluk is not a function` hatası verir. Program `.mjs` uzantısıyla, Node.js 24 ile çalıştırıldı.

Nedeni JavaScript'in nesne modelindedir. Bir sınıfın metotları örneğin kendisinde değil, prototipinde (`Nokta.prototype`) durur; örnek onlara prototip zinciri üzerinden ulaşır ([Prototip tabanlı programlama](../01-introduction/prototype-based-programming#javascript-te-object-create-ve-prototip-zinciri)). Yayma ve `Object.assign` yalnızca nesnenin kendi özelliklerini yeni bir düz nesneye taşır. `structuredClone` için MDN açıkça yazar: Prototip zinciri dolaşılmaz ve kopyalanmaz.

<OopObjectCloningPrototypeLossDiagram />

Son iki satır prototipi korumanın iki yolunu gösteriyor: Kopyayı sınıfın kendisine ürettirmek (`kopyala`) ya da yeni nesneyi asılın prototipiyle oluşturup (`Object.create`) özellikleri ona taşımak. İkisi de çalıştı, ama ilki daha güvenlidir. `Object.create` ile kurulan kopya yapıcıdan geçmez ve `#` ile başlayan özel alanları (**private fields**) taşıyamaz; böyle bir alana erişen bir metot kopyada `TypeError` fırlatır. `kopyala` ise sınıfın kendi kurallarıyla, yapıcıdan geçen bir nesne üretir.

::: warning JavaScript'te yayma ve `structuredClone` sınıf örneğini düz nesneye çevirir
`{ ...nesne }`, `Object.assign({}, nesne)` ve `structuredClone(nesne)` veriyi kopyalar, sınıfı kopyalamaz. Kopyanın metotları yoktur ve `instanceof` sınaması `false` döner. Bir sınıf örneğini kopyalamanız gerekiyorsa sınıfa bir `kopyala` metodu yazın.
:::

## Hangi araç neyi cevaplar?

Sayfadaki araçların iki soruya verdiği cevaplar:

| Araç | Ne paylaşılıyor? | Derleyicinin gördüğü tür | Çalışma anındaki tür |
| --- | --- | --- | --- |
| `ICloneable.Clone()` | Belli değil, uygulayana bağlı | `object` | Uygulayana bağlı |
| `MemberwiseClone()` | Sığ: referanslar paylaşılır | `object` (`protected`) | Asılla aynı |
| Tipli `Kopyala()` | Sizin kararınız | Sınıfın kendisi | `MemberwiseClone` ile asılla aynı |
| Kopyalama yapıcısı | Sizin kararınız | Yapıcının sınıfı | Yapıcının sınıfı |
| `with` (kayıt) | Sığ | İfadenin türü | Asılla aynı |
| Java `clone()` | Sığ (ezilmediyse) | Ezen metodun dönüş türü | Asılla aynı |
| Python `copy.copy` | Sığ (`__copy__` yoksa) | Dinamik | Asılla aynı |
| JS yayma, `Object.assign` | Sığ | Dinamik | Düz nesne |
| JS `structuredClone` | Derin | Dinamik | Düz nesne |

Tablonun "Sizin kararınız" yazan satırları, kendi sınıflarınızda en çok tercih edeceğiniz yollardır: Kopyanın neyi paylaşacağına sınıfı yazan kişi karar verir ve bunu metodun adıyla ya da belgesiyle söyler. O kararın nasıl verileceği sonraki iki sayfanın konusu.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| kopya | copy, clone | Asılla aynı değerleri taşıyan ama ayrı kimliği olan yeni nesne. |
| kopyalama | cloning | Bir nesnenin kopyasını üretme işi. |
| savunmacı kopya | defensive copy | Paylaşılan değiştirilebilir bir nesneye karşı sınıfın kapıda aldığı kopya. |
| anlık görüntü | snapshot | Bir nesnenin belli bir andaki durumunun saklanan kopyası. |
| sığ kopya | shallow copy | Yalnızca en üstteki nesneyi kopyalayan, gösterilen nesneleri paylaşan kopya. |
| derin kopya | deep copy | Nesnenin gösterdiği her şeyi de kopyalayan kopya. |
| kopyalama yapıcısı | copy constructor | Aynı türden bir nesne alıp onun değerleriyle yeni bir nesne kuran yapıcı. |
| kopyalama fabrikası | copy factory | Bir nesnenin kopyasını döndüren statik metot. |
| kovaryant dönüş türü | covariant return type | Ezen metodun, ezilen metodun dönüş türünden türeyen bir tür döndürebilmesi (C# 9). |
| klon metodu | clone method | Derleyicinin kayıtlar için ürettiği, `with`'in kullandığı `<Clone>$` metodu. |
| işaretleyici arayüz | marker interface | Hiç üyesi olmayan, yalnızca bir özelliği işaretleyen arayüz (Java'da `Cloneable`). |
| prototip | prototype | JavaScript'te bir nesnenin metotlarını ve kalıtılmış özelliklerini aldığı nesne. |

## Özet

::: tip Özet
- Atama bir nesneye ikinci bir ad verir; kopya ikinci bir nesnedir. `ReferenceEquals(asil, kopya)` bir kopya için `False` döner.
- Kopyaya üç durumda ihtiyaç duyulur: savunmacı kopya, anlık görüntü ve geri alma, değiştirilebilir bir başlangıç vermek.
- Her kopya iki soruya cevap verir: Asılla ne paylaşılıyor (sığ ya da derin) ve hangi tür çıkıyor (derleyicinin gördüğü ve çalışma anındaki tür)?
- `ICloneable.Clone` `object` döndürür ve kopyanın derinliğini belirtmez. Microsoft onu herkese açık API'lerde uygulamamayı önerir; kendi tipli metodunuzu yazın ve derinliği belgeleyin.
- `MemberwiseClone` `protected`'tır, sığ kopya üretir, asılın çalışma anındaki türünü korur ve yapıcıyı çalıştırmaz.
- Kopyalama yapıcısı her zaman kendi sınıfını üretir; hiyerarşilerde sanal bir `Kopyala` ve C# 9'un kovaryant dönüş türlerini kullanın.
- Kayıtlarda `with`, derleyicinin ürettiği sanal `<Clone>$` metodunu ve `protected` kopyalama yapıcısını kullanır; sonuç asılla aynı çalışma anı türündedir.
- Java'da `Cloneable` metodu olmayan bir işaretleyici arayüzdür; Bloch kopyalama yapıcısı ya da kopyalama fabrikası önerir. Python'da `copy.copy` ve `__copy__`, JavaScript'te yayma, `Object.assign` ve `structuredClone` kullanılır; JavaScript kopyaları sınıf örneğinin prototipini kaybeder.
:::

## Kaynaklar

- [Microsoft Learn: ICloneable Interface](https://learn.microsoft.com/en-us/dotnet/api/system.icloneable)
- [Microsoft Learn: Object.MemberwiseClone Method](https://learn.microsoft.com/en-us/dotnet/api/system.object.memberwiseclone)
- [Microsoft Learn: String.Clone Method](https://learn.microsoft.com/en-us/dotnet/api/system.string.clone)
- [Microsoft Learn: Array.Clone Method](https://learn.microsoft.com/en-us/dotnet/api/system.array.clone)
- [Microsoft Learn (arşiv): Brad Abrams, Implementing ICloneable (2003)](https://learn.microsoft.com/en-us/archive/blogs/brada/implementing-icloneable)
- [Microsoft Learn: The with expression](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/with-expression)
- [Microsoft Learn: C# language specification, Classes (Copy and clone members)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/classes)
- [Microsoft Learn: override modifier](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/override)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Java SE 21 API: Interface Cloneable](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Cloneable.html)
- Joshua Bloch, *Effective Java*, 3. baskı, Addison-Wesley, 2018, Madde 13: "Override clone judiciously" ([InformIT, içindekiler](https://informit.com/title/9780134686059))
- [Python docs: copy, Shallow and deep copy operations](https://docs.python.org/3/library/copy.html)
- [MDN: structuredClone()](https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone)
- [MDN: The structured clone algorithm](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Structured_clone_algorithm)
- [MDN: Shallow copy](https://developer.mozilla.org/en-US/docs/Glossary/Shallow_copy)
