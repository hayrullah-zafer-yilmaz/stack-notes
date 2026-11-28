---
title: Taban sınıf (Base Class)
description: Taban sınıf, üst sınıf ve ebeveyn sınıf adları, her sınıfın System.Object'e uzanan bir taban zinciri olması, object'ten gelen üyeler, tek taban sınıf kuralı ve derleyici hataları, protected, virtual ve belgelemeyle türetilmeye açık bir sınıf tasarlamak ve kırılgan taban sınıf sorunu.
---

# Taban sınıf (Base Class)

Bir sınıf başka bir sınıftan türediğinde, türediği sınıfa taban sınıf (**base class**) denir. [Sınıf tabanlı programlama](../01-introduction/class-based-programming#kalıtım-sınıftan-sınıf-turetmek) sayfasında kalıtımın (**inheritance**) C#'taki kurallarını kısaca gördünüz: tek taban sınıf, istediğiniz kadar arayüz, devralınmayan yapıcılar.

Bu sayfa taban sınıfa, türetilmeye açık bir sınıf yazan kişinin gözünden bakar: Her sınıfın neden bir tabanı vardır, tabandan hangi üyeler gelir, C# neden yalnızca bir taban sınıfa izin verir ve bir sınıfı başkalarının güvenle türetebileceği biçimde nasıl tasarlarsınız?

::: info Bu konuda
- Taban sınıf, üst sınıf, ebeveyn sınıf: aynı kavramın adları
- Her sınıfın bir taban sınıfı vardır: `System.Object`
- `object`'ten gelen üyeler
- Tek taban sınıf kuralı ve derleyicinin hataları
- Türetilmeye açık bir sınıf tasarlamak: `protected`, `virtual` ve belgelemek
- Kırılgan taban sınıf sorunu ve korunma yolları
:::

## Aynı kavramın üç adı

Aynı ilişki, dile ve kaynağa göre farklı adlarla anılır:

| Ad | Nerede kullanılır? | Taban sınıfa seslenen sözcük |
| --- | --- | --- |
| Taban sınıf (base class) | C#, C++ ve Python belgeleri | C#'ta `base`, Python'da `super()` |
| Üst sınıf (superclass) | Java belirtimi, Smalltalk | Java'da `super` |
| Ebeveyn sınıf (parent class) | Öğreticiler, günlük konuşma | Yok |

Karşı taraftaki sınıfın adları da aynı düzendedir: türetilmiş sınıf (**derived class**), alt sınıf (**subclass**), çocuk sınıf (**child class**). Bu site C# terimlerini kullanır: taban sınıf ve [türetilmiş sınıf](./derived-class).

Taban sınıf bir sınıf türü değil, bir **ilişkinin** adıdır. Aynı sınıf bir ilişkide taban, başka bir ilişkide türetilmiş sınıf olabilir: `Oyuncu`, `Kaleci`'nin taban sınıfıdır, ama kendisi de `object`'ten türer. Sınıf bildiriminde iki noktadan (`:`) sonra yazılan sınıfa doğrudan taban sınıf (**direct base class**) denir. Microsoft'un belgesinin deyişiyle kalıtım geçişlidir: `C`, `B`'den; `B` de `A`'dan türüyorsa `C`, hem `B`'nin hem `A`'nın üyelerini devralır.

## Her sınıfın bir taban sınıfı vardır

`class Oyuncu { }` yazdığınızda iki nokta ve bir taban sınıf adı yazmadınız. Yine de `Oyuncu`'nun bir taban sınıfı vardır. C# belirtimine göre bir sınıf bildiriminde taban sınıf yazılmamışsa, doğrudan taban sınıfın `object` olduğu kabul edilir. Belirtim kuralı şöyle tamamlar: `object` dışındaki her sınıfın tam olarak bir doğrudan taban sınıfı vardır.

Bunu çalışan bir programla görelim. `Type.BaseType` özelliği bir türün doğrudan taban sınıfını verir; [Örnek](../02-core-concepts/instance#bir-nesne-hangi-sınıfın-ornegi) sayfasında onu bir kez kullandınız. Bu kez `null` gelene kadar yukarı tırmanıyoruz:

```csharp
Zincir(typeof(Kaleci));
Zincir(typeof(ArgumentNullException));
Zincir(typeof(int));
Zincir(typeof(string));

static void Zincir(Type? tur)
{
    var adlar = new List<string>();
    for (; tur is not null; tur = tur.BaseType)
        adlar.Add(tur.Name);
    Console.WriteLine(string.Join(" -> ", adlar));
}

class Oyuncu(string ad)
{
    public string Ad { get; } = ad;
}

class Kaleci(string ad) : Oyuncu(ad);
```

```text
Kaleci -> Oyuncu -> Object
ArgumentNullException -> ArgumentException -> SystemException -> Exception -> Object
Int32 -> ValueType -> Object
String -> Object
```

- **Bütün zincirler `Object`'te bitiyor.** `Oyuncu` için hiçbir şey yazmadık, ama tabanı `Object` çıktı. `class Oyuncu : object` yazmak da geçerlidir, yalnızca gereksizdir.
- **`ArgumentNullException` dört kat yukarıdan geliyor.** .NET'in hazır sınıfları da aynı kurala uyar; her hata türü sonunda `Exception`'dan, o da `Object`'ten türer.
- **`int` bile bir zincirin parçası.** `int`, `System.Int32` yapısının (`struct`) C#'taki adıdır. Yapılar kalıtımı desteklemez, ama Microsoft'un kalıtım öğreticisine göre örtük olarak `ValueType`'tan, o da `Object`'ten türer.
- **Döngü `Object`'te duruyor.** `typeof(object).BaseType`, `null`'dır: `Object` tabanı olmayan tek sınıftır.

<OopBaseClassChainDiagram />

Diğer diller de aynı kökü kullanır. Java belirtimi, `extends` yazılmayan sınıfların doğrudan üst sınıfının `Object` olduğunu söyler. Python'da her sınıf `object`'ten türer ve taban sınıfları `__bases__` niteliğinde tutulur:

```python
class Oyuncu:
    pass


class Kaleci(Oyuncu):
    pass


print(Kaleci.__bases__)
print(Oyuncu.__bases__)
print(object.__bases__)
```

```text
(<class '__main__.Oyuncu'>,)
(<class 'object'>,)
()
```

`__bases__` bir demettir (**tuple**), çünkü Python bir sınıfın birden çok taban sınıfı olmasına izin verir. Bu fark aşağıda, tek taban sınıf kuralında karşınıza çıkacak.

::: tip Akılda tutun
C#'ta her sınıfın tam olarak bir doğrudan taban sınıfı vardır; yazmazsanız `object`'tir. Zincir ne kadar uzun olursa olsun her zaman `System.Object`'te biter.
:::

## `object`'ten gelen üyeler

Her sınıf sonunda `object`'ten türediği için, `object`'in üyeleri her nesnede bulunur. Microsoft'un `System.Object` belgesi bu sınıfı ".NET'teki bütün sınıfların nihai taban sınıfı, tür hiyerarşisinin kökü" olarak tanımlar. Üyeleri şunlardır:

| Üye | Erişim ve tür | Ne yapar? | Ayrıntı |
| --- | --- | --- | --- |
| `ToString()` | `public virtual` | Nesneyi anlatan bir metin döndürür; varsayılanı türün tam adıdır. | [Nesne](../02-core-concepts/object#c-ta-her-sey-bir-nesnedir-system-object) |
| `Equals(object)` | `public virtual` | İki nesnenin eşit sayılıp sayılmadığını söyler; varsayılanı referans eşitliğidir. | [Kimlik](../02-core-concepts/identity#aynılık-ve-esitlik) |
| `GetHashCode()` | `public virtual` | Karma tablolar (`Dictionary`, `HashSet`) için bir sayı üretir. | [Kimlik](../02-core-concepts/identity#aynılık-ve-esitlik) |
| `GetType()` | `public`, sanal değil | Nesnenin çalışma anındaki gerçek türünü verir. | [Örnek](../02-core-concepts/instance#bir-nesne-hangi-sınıfın-ornegi) |
| `MemberwiseClone()` | `protected`, sanal değil | Nesnenin sığ bir kopyasını üretir. | [Nesne kopyalama](../04-object-structure/object-cloning#memberwiseclone-hazır-sıg-kopya) |
| `Finalize()` | `protected virtual` | Çöp toplayıcı nesneyi kaldırmadan önce temizlik yapma fırsatı verir. | [Yıkıcı metot](../02-core-concepts/destructor) |
| `Equals(object, object)`, `ReferenceEquals(object, object)` | `public static` | İki nesneyi karşılaştıran statik yardımcılar. | [Kimlik](../02-core-concepts/identity#aynılık-ve-esitlik) |

Tablodaki "sanal" sütunu önemlidir. Belgeye göre türetilmiş sınıflar `Equals`, `Finalize`, `GetHashCode` ve `ToString`'i ezebilir ve sık sık ezer. `GetType()` ise sanal değildir: Hiçbir sınıf nesnesinin türü hakkında yalan söyleyemez. `Finalize` için de bir ayrıntı var: C# belirtimi bu metodu doğrudan ezmeyi ya da çağırmayı yasaklar. Onun yerine `~Sinif()` biçiminde bir sonlandırıcı yazarsınız ve derleyici ezme işini sizin yerinize yapar.

## Tek taban sınıf

C#'ta bir sınıfın yalnızca **bir** doğrudan taban sınıfı olabilir. Microsoft'un öğreticisi bunu tekli kalıtım (**single inheritance**) olarak adlandırır. İki taban sınıf yazmayı deneyelim; ikinci satırda da taban sınıfı bir arayüzün arkasına yazalım:

```csharp
class Arac { }
class Tekne { }
interface IYuzebilen { }

class AmfibiArac : Arac, Tekne { }
class Sandal : IYuzebilen, Tekne { }
```

```text
error CS1721: Class 'AmfibiArac' cannot have multiple base classes: 'Arac' and 'Tekne'
error CS1722: Base class 'Tekne' must come before any interfaces
```

- **CS1721:** İki taban sınıf yasaktır. `AmfibiArac` hem kara aracının hem teknenin kodunu devralamaz.
- **CS1722:** Taban listesinde sınıf ve arayüzler birlikte olabilir, ama sınıf listenin başında yazılmalıdır. Arayüz sayısında bir sınır yoktur; amfibi araç `Arac`'tan türeyip `IYuzebilen`'i uygulayabilir.

Derleyici iki kuralı daha uygular. Taban sınıf, türetilmiş sınıf kadar erişilebilir olmalıdır:

```csharp
public class Hesap : TemelKayit { }
class TemelKayit { }
```

```text
error CS0060: Inconsistent accessibility: base class 'TemelKayit' is less accessible than class 'Hesap'
```

`TemelKayit`'in önünde erişim belirleyici olmadığı için `internal`'dır; derlemenin dışından görülmez. `Hesap` ise `public`'tir. Başka bir derlemedeki kod `Hesap`'ı görür ama onun taban sınıfını göremezdi; belirtim bu yüzden durumu derleme hatası sayar. İkinci kural, döngü yasağıdır: `class A : B { }` ve `class B : A { }` yazarsanız iki sınıf için de `CS0146: Circular base type dependency` hatası alırsınız.

Diller bu konuda ikiye ayrılır. Java da tekli kalıtımı seçer: Java belirtimindeki `extends` sözdizimi yalnızca bir sınıf adı kabul eder. C++ ve Python ise bir sınıfın birden çok taban sınıfı olmasına izin verir; Python belgesi bunu "Python, bir tür çoklu kalıtımı da destekler" diye anlatır ve `class Turetilmis(Taban1, Taban2, Taban3)` yazımını gösterir. Çoklu kalıtımın getirdiği elmas problemi (**diamond problem**) ve dillerin çözümleri Kalıtım bölümünde (Bölüm 9) ayrıntılı ele alınacak.

::: tip Akılda tutun
C#'ta bir sınıf tek bir sınıftan türer, istediği kadar arayüz uygular. Taban listesinde sınıf her zaman en başa yazılır.
:::

## Türetilmeye açık bir sınıf tasarlamak

C#'ta mühürlenmemiş (`sealed` olmayan) ve erişilebilen her sınıftan türetilebilir. Ama her sınıf türetilmek için tasarlanmamıştır. Bir sınıfı taban sınıf olarak yayımlamak, ona yeni bir kullanıcı türü eklemek demektir: Alt sınıfı yazan kişi. Bu kişi sınıfınızı dışarıdan kullanan koddan daha fazlasını görür ve daha fazlasını değiştirebilir. Ona neyi açtığınızı üç araçla belirlersiniz.

### `protected`: yalnızca türetilmiş sınıflara açık

Korumalı (**protected**) bir üyeye sınıfın kendisi ve ondan türeyen sınıflar erişebilir; dışarıdaki kod erişemez:

```csharp
var sepet = new Sepet();
sepet.UrunEklendi("kalem");

class Sepet
{
    protected virtual void UrunEklendi(string urun) { }
}
```

```text
error CS0122: 'Sepet.UrunEklendi(string)' is inaccessible due to its protection level
```

`protected`, dışarıdaki kullanıcıyı ilgilendirmeyen ama alt sınıf yazarının ihtiyaç duyduğu üyeler içindir. Microsoft'un Framework Tasarım Kılavuzu (**Framework Design Guidelines**) önemli bir uyarı ekler: "Korumalı" adı yanlış bir güvenlik duygusu verebilir. Mühürlenmemiş bir sınıftan herkes türetip korumalı üyelere erişebilir. Kılavuz bu yüzden korumalı üyelere güvenlik, belgeleme ve uyumluluk açısından `public` üyeler gibi davranılmasını ister.

### `virtual`: değiştirilebilecek noktaları seçmek

C#'ta metotlar varsayılan olarak sanal değildir. Microsoft'un öğreticisine göre taban sınıfın üyeleri `virtual` ile işaretlenmedikçe ezilemez. Sanal olmayan bir metodu ezmeye çalışmak derleme hatasıdır:

```csharp
class Sepet
{
    public void Ekle(string urun) { }
}

class HizliSepet : Sepet
{
    public override void Ekle(string urun) { }
}
```

```text
error CS0506: 'HizliSepet.Ekle(string)': cannot override inherited member 'Sepet.Ekle(string)' because it is not marked virtual, abstract, or override
```

Bu varsayılan, taban sınıfın yazarını korur: Hangi davranışın alt sınıflarca değiştirilebileceğine siz, bilerek ve tek tek karar verirsiniz. Python'da durum terstir; Python öğreticisinin C++ programcılarına notuyla "Python'daki bütün metotlar fiilen sanaldır." Java'da da `final` ya da `private` olmayan örnek metotları alt sınıflarda ezilebilir.

Hangi üyeleri sanal yapacağınıza dair Framework Tasarım Kılavuzu'nun üç kuralı vardır:

- Geçerli bir sebebiniz yoksa ve tasarlama, test etme ve bakım maliyetlerini bilmiyorsanız üyeleri sanal yapmayın. Kılavuza göre sanal bir üyeye yapılan her çağrı, alt sınıfta öngörülemeyen biçimde ezilmiş olabilir.
- Genişletilebilirliği yalnızca kesinlikle gerekli olanla sınırlamayı düşünün.
- Sanal üyeler için `public` yerine `protected` erişimi tercih edin. `public` üyeler, gerekiyorsa, genişletmeyi bir `protected virtual` üyeyi çağırarak sağlasın.

Üçüncü kural uygulamada şöyle görünür. Sepet, her ürünü eklerken bir kural denetler; alt sınıfların araya girebileceği tek nokta, belgelenmiş bir kancadır (**hook**):

```csharp
var sepet = new SayacliSepet();
sepet.HepsiniEkle(["kalem", "defter", "silgi"]);
sepet.Ekle("cetvel");
Console.WriteLine($"Sepetteki ürün: {sepet.Adet}");
Console.WriteLine($"Sayaç:          {sepet.EklenenSayisi}");

class Sepet
{
    private readonly List<string> _urunler = [];

    public int Adet => _urunler.Count;

    public void Ekle(string urun)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(urun);
        _urunler.Add(urun);
        UrunEklendi(urun);
    }

    public void HepsiniEkle(IEnumerable<string> urunler)
    {
        foreach (string urun in urunler)
            Ekle(urun);
    }

    /// <summary>Bir ürün sepete eklendikten hemen sonra, her ürün için bir kez çağrılır.</summary>
    /// <remarks>Taban sürüm hiçbir şey yapmaz. Ezen sınıfın base.UrunEklendi çağırması gerekmez.</remarks>
    protected virtual void UrunEklendi(string urun) { }
}

class SayacliSepet : Sepet
{
    public int EklenenSayisi { get; private set; }

    protected override void UrunEklendi(string urun) => EklenenSayisi++;
}
```

```text
Sepetteki ürün: 4
Sayaç:          4
```

Tasarımın parçaları:

- **`Ekle` ve `HepsiniEkle` sanal değildir.** Boş ürün adını reddeden kural `Ekle`'nin içindedir ve hiçbir alt sınıf onu atlayamaz.
- **`_urunler` özeldir.** Alt sınıf listeye doğrudan dokunamaz; ürün eklemenin tek yolu `Ekle`'dir.
- **`UrunEklendi` tek genişletme noktasıdır.** `protected virtual` olduğu için dışarıdan çağrılamaz, yalnızca alt sınıfta ezilebilir.
- **Kancanın sözleşmesi yazılıdır.** `///` ile başlayan XML belge yorumu (**XML documentation comment**), kancanın ne zaman ve kaç kez çağrıldığını ve taban sürümün çağrılmasının gerekip gerekmediğini söyler. Alt sınıfı yazan kişi taban sınıfın kaynak koduna bakmak zorunda kalmaz.

<OopBaseClassAccessDiagram />

Bu tasarımın değerini bir sonraki başlıkta göreceksiniz: `HepsiniEkle` ürünleri ister `Ekle` ile tek tek, ister başka bir yolla eklesin, sözleşme "her ürün için bir kez" dediği sürece `SayacliSepet` doğru sayar.

Joshua Bloch'un *Effective Java* kitabının (3. baskı, 2018) 19. maddesi bu bölümün özetidir: "Kalıtım için tasarlayın ve belgeleyin, ya da kalıtımı yasaklayın." Türetilmek için tasarlamadığınız bir sınıfı mühürlemek [Mühürlü sınıf](./sealed-class) sayfasında anlatılıyor.

::: warning Korumalı alan yazmayın
Alt sınıfın işini kolaylaştırmak için `protected List<string> _urunler` yazmak cazip görünür. Ama o andan sonra her alt sınıf, taban sınıfın kurallarını atlayıp listeye doğrudan ürün ekleyebilir; sınıf değişmezini artık tek bir sınıf değil, bütün alt sınıflar birlikte korumak zorundadır. Framework Tasarım Kılavuzu bu yüzden `public` ya da `protected` örnek alanı tanımlamamayı söyler; alanlar `private` kalmalı, alt sınıflara gereken erişim `protected` metotlar ya da özelliklerle verilmelidir.
:::

::: warning Yapıcıdan sanal metot çağırmayın
Taban sınıfın yapıcısı, alt sınıfın yapıcı gövdesinden önce çalışır. Taban sınıfın yapıcısında çağrılan bir `virtual` metot, alt sınıfta ezilmişse yarım hazırlanmış bir nesneyle çalışır. Bu tuzak [Nesne başlatma](../02-core-concepts/object-initialization#yapıcıda-sanal-metot-cagırmak) sayfasında gerçek bir hatayla gösterildi.
:::

## Kırılgan taban sınıf sorunu

[OOP'nin dezavantajları](../01-introduction/disadvantages#_3-kırılgan-taban-sınıf-sorunu) sayfasında, taban sınıfın kendi içinde tamamen güvenli görünen bir değişikliğin alt sınıfı bozduğunu gördünüz. Oradaki `Sepet`'in `Ekle` ve `HepsiniEkle` metotlarının ikisi de sanaldı. `SayacliSepet` ikisini de ezmişti. Taban sınıfın yazarı `HepsiniEkle`'yi `Ekle`'yi çağıracak biçimde değiştirince her ürün iki kez sayıldı. Alt sınıf, taban sınıfın içinde hiçbir yerde yazılı olmayan bir ayrıntıya ("`HepsiniEkle`, `Ekle`'yi çağırmaz") sessizce dayanıyordu. Bu soruna kırılgan taban sınıf sorunu (**fragile base class problem**) denir.

Bu sayfadaki `Sepet` aynı tuzağa düşmez, çünkü alt sınıfın dayanabileceği tek şey yazılı bir sözleşmedir. `Ekle` ve `HepsiniEkle` sanal olmadığı için alt sınıf onların nasıl çalıştığına bağlanamaz; yalnızca "`UrunEklendi` her ürün için bir kez çağrılır" sözüne bağlanır. Taban sınıfın yazarı `HepsiniEkle`'nin içini istediği gibi değiştirebilir, yeter ki bu sözü tutsun.

Kırılgan taban sınıfa karşı üç savunma vardır:

1. **Az ve bilinçli genişletme noktası.** Sanal üyeleri az tutun, her birinin ne zaman çağrıldığını belgeleyin. Framework Tasarım Kılavuzu'nun genişletilebilirlik bölümü nedenini açıkça yazar: Genişletme noktası eklemek her zaman mümkündür, ama bir kez eklenmiş bir genişletme noktasını, onu kullananları bozmadan geri almak mümkün değildir.
2. **Kalıtım yerine bileşim.** Davranışı yeniden kullanmak için türetmek yerine nesneyi bir alanda tutup işi ona devretmek, alt sınıfın taban sınıfın iç ayrıntılarına bağlanmasını baştan önler. [Nesne bileşimi](../02-core-concepts/object-composition#kalıtım-yerine-bilesim) sayfası bu seçeneği anlattı.
3. **Türetilmeye kapatmak.** Türetilmek için tasarlamadığınız sınıfları `sealed` yapın. Mühürlü bir sınıfın alt sınıfı olmadığı için kırılacak bir alt sınıfı da yoktur.

## `base`: taban sınıfa seslenmek

Türetilmiş sınıf, taban sınıfın sürümüne `base` sözcüğüyle ulaşır: Ezen bir metodun içinden `base.Ekle(urun)` yazmak, taban sınıfın `Ekle`'sini çağırır; yapıcı başlığındaki `: base(...)` ise taban sınıfın yapıcısını çağırır. Yapıcı tarafı [Türetilmiş sınıf](./derived-class) sayfasında gösteriliyor. `base`, `this` ve Java'nın `super`'i birlikte "this, super ve self" bölümünde (Bölüm 7) ayrıntılı ele alınacak.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| taban sınıf | base class | Başka bir sınıfın kendisinden türediği sınıf. |
| üst sınıf | superclass | Taban sınıfın Java ve Smalltalk'taki adı. |
| ebeveyn sınıf | parent class | Taban sınıf için öğreticilerde kullanılan gündelik ad. |
| doğrudan taban sınıf | direct base class | Sınıf bildiriminde `:` işaretinden sonra yazılan, ya da yazılmamışsa `object` olan sınıf. |
| kalıtım | inheritance | Bir sınıfın başka bir sınıfın üyelerini devralması. |
| tekli kalıtım | single inheritance | Bir sınıfın yalnızca bir doğrudan taban sınıfı olabilmesi. |
| çoklu kalıtım | multiple inheritance | Bir sınıfın birden çok taban sınıfı olabilmesi (C++, Python). |
| korumalı | protected | Yalnızca sınıfın kendisinin ve türetilmiş sınıfların erişebildiği düzey. |
| sanal | virtual | Türetilmiş sınıfta ezilebilen üye. |
| kanca | hook | Taban sınıfın belirli bir anda çağırdığı, alt sınıfın ezebildiği `protected virtual` metot. |
| XML belge yorumu | XML documentation comment | `///` ile yazılan, üyenin sözleşmesini anlatan yorum. |
| kırılgan taban sınıf sorunu | fragile base class problem | Taban sınıftaki güvenli görünen bir değişikliğin alt sınıfları bozması. |

## Özet

::: tip Özet
- Taban sınıf, başka bir sınıfın türediği sınıftır; üst sınıf ve ebeveyn sınıf aynı kavramın adlarıdır. Taban olmak bir ilişkidir, bir sınıf türü değildir.
- C#'ta `object` dışındaki her sınıfın tam olarak bir doğrudan taban sınıfı vardır. Yazılmazsa `object`'tir ve bütün zincirler `System.Object`'te biter.
- `object`'ten gelen `ToString`, `Equals`, `GetHashCode` ve `GetType` her nesnede bulunur. İlk üçü sanaldır ve sık sık ezilir; `GetType` sanal değildir.
- Bir sınıfın birden çok taban sınıfı olamaz (CS1721). Taban sınıf, arayüzlerden önce yazılır (CS1722) ve türetilmiş sınıf kadar erişilebilir olmalıdır (CS0060).
- C#'ta metotlar varsayılan olarak sanal değildir (CS0506). Türetilmeye açık bir sınıfta kuralları sanal olmayan `public` metotlarda tutun; alt sınıflara az sayıda, belgelenmiş `protected virtual` kanca açın.
- Korumalı üyelere `public` gibi davranın ve `protected` alan yazmayın.
- Kırılgan taban sınıf sorununa karşı genişletme noktalarını az tutun ve belgeleyin, gerektiğinde bileşimi seçin, türetilmek için tasarlanmayan sınıfları mühürleyin.
:::

## Kaynaklar

- [Microsoft Learn: Object-oriented programming, inheritance (C#)](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/inheritance)
- [Microsoft Learn: Tutorial: Introduction to Inheritance](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/inheritance)
- [Microsoft Learn: C# language specification, Classes](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/classes)
- [Microsoft Learn: Object Class (System)](https://learn.microsoft.com/en-us/dotnet/api/system.object)
- [Microsoft Learn: Designing for Extensibility (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/designing-for-extensibility)
- [Microsoft Learn: Virtual Members (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/virtual-members)
- [Microsoft Learn: Protected Members (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/protected-members)
- [Microsoft Learn: Field Design (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/field)
- [Java Language Specification, Java SE 21: Chapter 8, Classes](https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html)
- [Python documentation: Classes, Inheritance](https://docs.python.org/3/tutorial/classes.html)
