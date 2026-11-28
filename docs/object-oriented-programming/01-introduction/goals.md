---
title: OOP'nin amaçları (Goals of OOP)
description: OOP'nin altı amacı; problem alanını modellemek, karmaşıklığı yönetmek, bilgi gizleme (Parnas, 1972), yeniden kullanım, genişletilebilirlik ve bakım kolaylığı; her biri için küçük C# örnekleri ve amaçların birbiriyle çatıştığı yerler.
---

# OOP'nin amaçları (Goals of OOP)

[OOP'nin ortaya çıkış nedenleri](./why-oop) konusunda OOP'nin hangi sorunlara cevap olarak doğduğunu gördünüz: büyüyen programlar, paylaşılan veri ve her değişiklikte programın birçok yerine yayılan düzeltmeler. Bu sayfa aynı hikayeye öbür taraftan bakar: OOP bu sorunlar karşısında neyi başarmayı hedefler?

Altı amaç vardır. Hiçbiri OOP'ye özgü değildir; iyi tasarlanmış her yazılım bunları ister. OOP'yi farklı kılan, bu amaçlara ulaşmak için sunduğu araçlardır: sınıflar, nesneler, `private` üyeler, arayüzler, kalıtım ve çok biçimlilik. Her amacı küçük bir C# örneğiyle göreceksiniz.

::: info Bu konuda
- Problem alanını modellemek: kodun, işi anlatan dili konuşması
- Karmaşıklığı yönetmek: büyük bir sistemi küçük, bağımsız anlaşılabilen parçalara bölmek
- Bilgi gizleme: Parnas'ın 1972 ilkesi ve değişebilecek kararları saklamak
- Yeniden kullanım: bir kavramı bir kez yazıp her yerde kullanmak
- Genişletilebilirlik: var olan kodu değiştirmeden yeni davranış eklemek
- Bakım kolaylığı: değişikliğin küçük ve yerel kalması
- Amaçların birbiriyle çatıştığı yerler
:::

Aşağıdaki şekil altı amacı ve her birine en çok hizmet eden OOP aracını gösterir. Sayfanın geri kalanı onları sırayla açar.

<OopGoalsMapDiagram />

## 1. Problem alanını modellemek

Her program bir işi yapar: bir kütüphanenin ödünç işlerini yürütür, bir mağazanın siparişlerini izler, bir hastanenin randevularını düzenler. Programın hizmet ettiği bu iş dünyasına **problem alanı** (**problem domain**) ya da kısaca **alan** denir. Kütüphane alanının kavramları kitap, üye, ödünç alma ve iadedir; kuralları "bir üye en fazla üç kitap alabilir" gibi cümlelerdir.

OOP'nin ilk amacı, kodun bu kavramları doğrudan yansıtmasıdır. Alandaki her önemli kavram bir sınıf, her eylem bir metot, her kural da o metodun içinde bir denetim olur. Simula'nın benzetim için doğduğunu hatırlayın ([OOP'nin tarihçesi](./history)): gerçek dünyadaki varlıkları programda birer nesne olarak temsil etmek, OOP'nin en eski fikridir.

```csharp
var kitap1 = new Kitap("Tutunamayanlar");
var kitap2 = new Kitap("Saatleri Ayarlama Enstitüsü");
var uye = new Uye("Deniz", 1);

Console.WriteLine(uye.OduncAl(kitap1));
Console.WriteLine(uye.OduncAl(kitap2));
Console.WriteLine(new Uye("Can", 3).OduncAl(kitap1));
Console.WriteLine(uye.IadeEt(kitap1));
Console.WriteLine(uye.OduncAl(kitap2));

class Kitap(string baslik)
{
    public string Baslik { get; } = baslik;
    public bool RaftaMi { get; private set; } = true;

    public void Ver() => RaftaMi = false;
    public void Geri() => RaftaMi = true;
}

class Uye(string ad, int enFazlaKitap)
{
    private readonly List<Kitap> _elindekiler = [];

    public string OduncAl(Kitap kitap)
    {
        if (!kitap.RaftaMi) return $"{ad}: {kitap.Baslik} şu an başkasında.";
        if (_elindekiler.Count >= enFazlaKitap) return $"{ad}: en fazla {enFazlaKitap} kitap alabilir.";
        kitap.Ver();
        _elindekiler.Add(kitap);
        return $"{ad}: {kitap.Baslik} ödünç alındı.";
    }

    public string IadeEt(Kitap kitap)
    {
        if (!_elindekiler.Remove(kitap)) return $"{ad}: bu kitap sizde değil.";
        kitap.Geri();
        return $"{ad}: {kitap.Baslik} iade edildi.";
    }
}
```

```text
Deniz: Tutunamayanlar ödünç alındı.
Deniz: en fazla 1 kitap alabilir.
Can: Tutunamayanlar şu an başkasında.
Deniz: Tutunamayanlar iade edildi.
Deniz: Saatleri Ayarlama Enstitüsü ödünç alındı.
```

Programın üst kısmını bir kütüphaneciye okusanız anlar: "Deniz kitabı ödünç alır", "Deniz kitabı iade eder". Sınıf adları (`Kitap`, `Uye`) ve metot adları (`OduncAl`, `IadeEt`) alanın kendi sözcükleridir. Çıktıyı izleyelim:

1. Deniz'in en fazla bir kitap alma hakkı var. İlk kitabı alır.
2. İkinci kitabı almak istediğinde `Uye` sınıfının kuralı devreye girer: sınıra ulaşmıştır.
3. Can, Deniz'deki kitabı almak ister. Bu kez `Kitap` nesnesinin durumu (`RaftaMi`) işlemi durdurur.
4. Deniz ilk kitabı iade eder; kitap rafa döner ve Deniz'in hakkı boşalır.
5. Deniz artık ikinci kitabı alabilir.

Kuralların her biri, ilgili olduğu kavramın içinde yaşıyor: ödünç sınırı üyenin kuralıdır ve `Uye`'de; "kitap aynı anda iki kişide olamaz" kitabın kuralıdır ve `Kitap`'ın durumunda. `_elindekiler = []` yazımı C# 12 ile gelen koleksiyon ifadesidir; boş bir liste oluşturur.

::: tip Akılda tutun
İyi bir nesne modelinde kodu, alanı bilen biri okuyabilir. Sınıflar alanın isimleri, metotlar alanın fiilleri, kurallar da o fiillerin içindeki denetimlerdir.
:::

::: warning Gerçek dünyayı birebir kopyalamaya çalışmayın
"Gerçek dünyayı modellemek", gerçek dünyadaki her nesne için bir sınıf açmak demek değildir. Kütüphane programında rafın rengi, binanın kat sayısı ya da üyenin göz rengi modellenmez; çünkü programın yaptığı işle ilgisi yoktur. Model, problemi çözmek için gereken kadar ayrıntı içermelidir. Gereğinden ayrıntılı modeller [OOP'nin dezavantajları](./disadvantages) konusundaki fazla soyutlama sorununa yol açar.
:::

## 2. Karmaşıklığı yönetmek

İnsan aklı aynı anda ancak sınırlı sayıda ayrıntıyı tutabilir. Büyük bir programın bütün ayrıntılarını aynı anda düşünmek mümkün değildir. Karmaşıklığı yönetmenin yolu, sistemi her biri tek başına anlaşılabilen parçalara bölmek ve bir parçayla çalışırken ötekilerin iç ayrıntılarını unutabilmektir.

OOP bunu iki biçimde sağlar:

- **Sınırlar çizer.** Her sınıfın bir içi ve bir dışı vardır. `Uye` sınıfını kullanırken onun ödünç listesini nasıl tuttuğunu bilmeniz gerekmez; `OduncAl` ve `IadeEt` metotlarını bilmeniz yeter. Sınıfın içinde çalışırken de programın geri kalanını düşünmeniz gerekmez; yalnızca kendi kurallarınızı korursunuz.
- **Seviyeler oluşturur.** Yukarıdaki programın ilk satırları "üye kitap alır" seviyesinde konuşur. Bir alt seviyede `Uye` sınıfı "liste dolu mu?" diye sorar. Daha da altta `List<Kitap>` sınıfı, elemanları bellekte nasıl tuttuğunu bilir. Her seviye, bir altındakinin ayrıntılarını gizleyen bir **soyutlama** (**abstraction**) sunar.

Bu, OOP'nin dört ilkesinden soyutlamanın tam olarak ne işe yaradığını gösterir: ayrıntıyı yok etmez, onu doğru yere koyar. Dört ilkenin kısa tanıtımı [Nesne yönelimli programlama](./object-oriented-programming) konusundadır.

## 3. Bilgi gizleme

### Parnas'ın ilkesi (1972)

David Parnas, 1972'de *Communications of the ACM* dergisinde yayımlanan "On the Criteria To Be Used in Decomposing Systems into Modules" (Sistemleri modüllere ayırırken kullanılacak ölçütler) makalesinde, yazılım tasarımının en etkili fikirlerinden birini ortaya koydu: **bilgi gizleme** (**information hiding**).

Fikrin özü, bir programı modüllere ayırırken neye bakılacağıdır. Parnas'ın ölçütü şudur: programdaki tasarım kararlarından değişmesi en muhtemel olanları belirleyin ve her birini, değişmeyen bir arayüzün arkasında, bir modülün içine saklayın. Verinin bellekte nasıl tutulduğu, bir hesabın hangi algoritmayla yapıldığı, bir dosyanın hangi biçimde yazıldığı bu tür kararlardır. Karar değiştiğinde yalnızca onu gizleyen modül değişir; arayüz aynı kaldığı için modülü kullanan kod etkilenmez.

Parnas'ın makalesi sınıflardan değil modüllerden söz eder. Ama bir C# sınıfındaki `private` alanlar ve metotlar, bu fikrin dile yerleşmiş halidir. Bilgi gizleme ile kapsülleme sözcükleri çoğu zaman birbirinin yerine kullanılır. Yaygın bir ayrım şöyledir: bilgi gizleme bir ilkedir (neyi saklamalı?), kapsülleme ise o ilkeyi uygulamanın tekniğidir (veriyi ve metotları bir sınıfta toplayıp dışarıya yalnızca bir arayüz açmak). [OOP'nin ortaya çıkış nedenleri](./why-oop) konusundaki kapsüllenmiş `Hesap` sınıfı da aynı ilkeye dayanıyordu.

### Bir örnek: rehberin iç yapısını değiştirmek

Bir telefon rehberi sınıfı yazdığınızı düşünün. İlk sürümde kayıtları bir listede tutuyorsunuz; bir kişiyi aramak için listeyi baştan sona geziyorsunuz:

```csharp
var rehber = new Rehber();
rehber.Ekle("Ayşe", "0555 111 22 33");
rehber.Ekle("Mert", "0555 444 55 66");

Console.WriteLine(rehber.Bul("Mert") ?? "bulunamadı");
Console.WriteLine(rehber.Bul("Can") ?? "bulunamadı");
Console.WriteLine(rehber.KisiSayisi);

class Rehber
{
    private readonly List<(string Ad, string Telefon)> _kayitlar = new();

    public int KisiSayisi => _kayitlar.Count;

    public void Ekle(string ad, string telefon) => _kayitlar.Add((ad, telefon));

    public string? Bul(string ad)
    {
        foreach (var kayit in _kayitlar)
            if (kayit.Ad == ad) return kayit.Telefon;
        return null;
    }
}
```

```text
0555 444 55 66
bulunamadı
2
```

`(string Ad, string Telefon)` iki değeri bir arada tutan bir **demet** (**tuple**) tipidir. `Bul` metodu kişiyi bulamazsa `null` döner; `string?` yazımındaki soru işareti bunun mümkün olduğunu söyler. `??` operatörü ise soldaki değer `null` ise sağdakini kullanır.

Rehber büyüdükçe baştan sona aramak yavaşlar. İkinci sürümde iç yapıyı, ada göre doğrudan erişim sağlayan bir sözlüğe (`Dictionary`) çeviriyorsunuz. Programın üst kısmı, yani rehberi kullanan kod, hiç değişmiyor; yalnızca sınıfın içi değişiyor:

```csharp
class Rehber
{
    private readonly Dictionary<string, string> _telefonlar = new();

    public int KisiSayisi => _telefonlar.Count;

    public void Ekle(string ad, string telefon) => _telefonlar[ad] = telefon;

    public string? Bul(string ad) => _telefonlar.GetValueOrDefault(ad);
}
```

```text
0555 444 55 66
bulunamadı
2
```

Çıktı aynıdır. Rehberi kullanan kod `_kayitlar` listesini hiç görmediği için, onun yerine `_telefonlar` sözlüğünün gelmesinden etkilenmez. Parnas'ın sözüyle, "veri nasıl saklanır?" kararı `Rehber` sınıfının içinde gizlenmişti; karar değişti ve değişiklik o sınıfın dışına taşmadı.

<OopInformationHidingDiagram />

Bu sayfanın başında gördüğünüz `Uye` sınıfı da aynı şeyi yapıyordu: `_elindekiler` listesi `private` olduğu için, onu yarın bir sözlüğe ya da veritabanı sorgusuna çevirmek, sınıfı kullanan hiçbir kodu bozmaz.

::: tip Akılda tutun
Değişmesi muhtemel her kararı bir sınıfın içine saklayın. Sınıfı kullanan kod yalnızca sınıfın ne yaptığını bilmeli, nasıl yaptığını bilmemeli.
:::

::: warning Gizlenen yalnızca yapı olmalı, davranış değil
İki `Rehber` sürümü bir noktada farklı davranır: aynı adı iki kez eklerseniz liste sürümü iki kayıt tutar, sözlük sürümü ise eskisinin üzerine yazar. Bu örnekte çıktı değişmedi, ama aynı adı iki kez ekleyen bir program farkı görürdü. Bilgi gizleme, sınıfın dışarıya verdiği sözü, yani aynı çağrının aynı sonucu vermesini korumanızı gerektirir. İç yapıyı değiştirirken davranışın da değişip değişmediğini testlerle denetleyin.
:::

## 4. Yeniden kullanım

Aynı kavram programın birçok yerinde geçer. E-posta adresi müşteride de, personelde de, tedarikçide de vardır. Her yerde ayrı ayrı "içinde `@` var mı, boşlukları temizle, küçük harfe çevir" diye yazarsanız, kural da kodla birlikte kopyalanır. Kurala bir şey eklendiğinde ([dalga etkisini](./why-oop) hatırlayın) bütün kopyaları bulmanız gerekir.

OOP'nin yeniden kullanım (**reuse**) amacı, bir kavramı ve kurallarını bir kez yazıp her yerde aynı sınıfı kullanmaktır:

```csharp
var musteri = new Musteri("Ayşe", new EpostaAdresi("Ayse@Ornek.com "));
var personel = new Personel("Mert", new EpostaAdresi("mert@sirket.com"));
Console.WriteLine(musteri.Eposta);
Console.WriteLine(personel.Eposta);

try
{
    new EpostaAdresi("ayse.ornek.com");
}
catch (ArgumentException hata)
{
    Console.WriteLine($"Reddedildi: {hata.Message}");
}

record EpostaAdresi
{
    public string Deger { get; }

    public EpostaAdresi(string deger)
    {
        deger = deger.Trim().ToLowerInvariant();
        if (!deger.Contains('@'))
            throw new ArgumentException($"Geçersiz e-posta adresi: {deger}");
        Deger = deger;
    }

    public override string ToString() => Deger;
}

record Musteri(string Ad, EpostaAdresi Eposta);
record Personel(string Ad, EpostaAdresi Eposta);
```

```text
ayse@ornek.com
mert@sirket.com
Reddedildi: Geçersiz e-posta adresi: ayse.ornek.com
```

`EpostaAdresi`, yapıcısında adresi temizler (`Trim` boşlukları siler, `ToLowerInvariant` harfleri küçültür) ve `@` içermeyen bir adresi kabul etmez. `Musteri` ve `Personel`, e-posta için `string` değil `EpostaAdresi` tipini kullanır. Bunun sonucu şudur: programda geçersiz bir e-posta adresi taşıyan bir müşteri ya da personel var olamaz, çünkü geçersiz bir `EpostaAdresi` nesnesi hiç üretilemez. Kural tek bir yerdedir ve onu kullanan her tip kendiliğinden uyar.

Gerçek bir e-posta doğrulaması `@` aramaktan çok daha karmaşıktır; örnek, fikri göstermek için basit tutuldu. Asıl nokta, doğrulama ne kadar karmaşık olursa olsun onun tek bir sınıfta yaşamasıdır.

Yeniden kullanımın en büyük örneği ise her gün kullandığınız kütüphanelerdir. `List<T>`, `Dictionary<TKey, TValue>`, `string` ve `DateTime` .NET'in sınıflarıdır; milyonlarca program onları yeniden yazmadan kullanır.

::: warning Yeniden kullanım için kalıtıma koşmayın
OOP'nin ilk yıllarında yeniden kullanımın ana aracı olarak kalıtım gösterildi: "Bir sınıftan türet, ortak kodu bedavaya al." Uygulamada bu, birbirine sıkı bağlanmış derin sınıf zincirleri üretti; taban sınıftaki küçük bir değişiklik bütün alt sınıfları etkiledi. Yukarıdaki örnek kalıtım kullanmıyor: `Musteri` ve `Personel`, `EpostaAdresi`'ni bir alan olarak içeriyor. Buna **bileşim** (**composition**) denir ve yeniden kullanım için çoğu zaman daha güvenli bir yoldur. Kalıtımın sorunları [OOP'nin dezavantajları](./disadvantages) konusunda ve kalıtım bölümünde ele alınacak.
:::

## 5. Genişletilebilirlik

Yazılımın en sık değişen yanı, yeni türlerin eklenmesidir: yeni bir indirim türü, yeni bir ödeme yöntemi, yeni bir dosya biçimi. **Genişletilebilirlik** (**extensibility**), bu tür eklemeleri var olan kodu değiştirmeden yapabilmektir.

OOP'nin bu amaca hizmet eden aracı, arayüzler ve çok biçimliliktir. Bir sepet, indirimin nasıl hesaplandığını bilmez; yalnızca "indirim uygulayabilen bir şey" ister:

```csharp
var sepet = new Sepet(400m);

Console.WriteLine(sepet.Odenecek(new IndirimYok()));
Console.WriteLine(sepet.Odenecek(new YuzdeIndirim(10)));
Console.WriteLine(sepet.Odenecek(new KuponIndirimi(50m)));

interface IIndirim
{
    decimal Uygula(decimal tutar);
}

class IndirimYok : IIndirim
{
    public decimal Uygula(decimal tutar) => tutar;
}

class YuzdeIndirim(decimal yuzde) : IIndirim
{
    public decimal Uygula(decimal tutar) => tutar - tutar * yuzde / 100;
}

class KuponIndirimi(decimal miktar) : IIndirim
{
    public decimal Uygula(decimal tutar) => Math.Max(0, tutar - miktar);
}

class Sepet(decimal araToplam)
{
    public decimal Odenecek(IIndirim indirim) => indirim.Uygula(araToplam);
}
```

```text
400
360
350
```

`Sepet.Odenecek` metodu her seferinde aynı çağrıyı yapar: `indirim.Uygula(araToplam)`. Hangi hesabın yapılacağını, verilen nesnenin gerçek türü belirler. Yarın "üç al iki öde" diye yeni bir indirim gelirse, `IIndirim`'i uygulayan yeni bir sınıf yazarsınız. `Sepet` sınıfına ve var olan indirim sınıflarına dokunmazsınız. Değişmeyen kod, yeniden denenmesi gerekmeyen koddur.

Bu fikrin bir adı da vardır: **açık-kapalı ilkesi** (**open/closed principle**). Bir sınıf genişlemeye açık, değişikliğe kapalı olmalıdır. Tasarım ilkeleri sonraki bölümlerde ayrıntılı anlatılacak.

::: warning Her yere genişleme noktası koymayın
"Belki ileride başka türü de gelir" diye her sınıfın önüne bir arayüz koymak, kodu okuyanı gereksiz katmanlardan geçirir. Genişletilebilirlik, gerçekten değişen ya da değişeceğini bildiğiniz yerlerde değerlidir. Yalnızca bir indirim türü olan ve başka türün gelmesi beklenmeyen bir sistemde `IIndirim` arayüzü, fayda sağlamadan karmaşıklık ekler.
:::

## 6. Bakım kolaylığı

Yazılım yazıldığı gün bitmez; yıllarca düzeltilir, yeni kurallarla genişletilir, başka sistemlere uyarlanır. **Bakım kolaylığı** (**maintainability**), bu değişikliklerin hızlı, güvenli ve küçük yapılabilmesidir.

Bakım kolaylığı ayrı bir araçla değil, öteki beş amacın toplamıyla elde edilir:

- Kod alanı yansıttığı için, yeni bir iş kuralının hangi sınıfa ait olduğu bellidir.
- Karmaşıklık sınırlarla bölündüğü için, değişiklik yapan kişi yalnızca bir sınıfı anlamak zorundadır.
- Bilgi gizlendiği için, bir sınıfın içi değiştiğinde dışı etkilenmez.
- Kavramlar yeniden kullanıldığı için, bir kural tek bir yerde düzeltilir.
- Sistem genişletilebilir olduğu için, yeni bir tür eklemek eski kodu riske atmaz.

Bu sayfadaki her örnek, aynı soruyu cevaplıyordu: "Yarın bir şey değiştiğinde kaç yeri değiştirmem gerekecek?" Cevabın "bir" olması, OOP'nin bakım için hedeflediği şeydir. Bu hedefe ne ölçüde ulaşıldığı ve bedeli [OOP'nin avantajları](./advantages) ile [OOP'nin dezavantajları](./disadvantages) konularında tartışılıyor.

::: tip Akılda tutun
Bir tasarımı değerlendirirken "yarın bu kural değişirse kaç dosyayı değiştiririm?" diye sorun. OOP'nin bütün amaçları, bu sorunun cevabını küçültmeye yöneliktir.
:::

## Amaçlar birbiriyle çatışabilir

Altı amaç her zaman aynı yönü göstermez:

- **Genişletilebilirlik ile sadelik.** Her genişleme noktası (arayüz, soyut sınıf) bir katman ekler. Gereğinden fazlası, kodu hem okumayı hem değiştirmeyi zorlaştırır.
- **Yeniden kullanım ile bağımsızlık.** İki modül aynı sınıfı paylaştığında, o sınıftaki bir değişiklik ikisini birden etkiler. Ortak kod, ortak bağımlılık da demektir.
- **Alanı modellemek ile performans.** Her kavramı ayrı bir nesne yapmak okunaklıdır, ama milyonlarca küçük nesne üreten bir program bellek ve hız açısından pahalı olabilir.

İyi tasarım, bu amaçları en uç noktaya taşımak değil, eldeki problem için dengelemektir. Hangi durumlarda OOP'nin başka paradigmalara göre daha iyi ya da daha kötü bir seçim olduğu [OOP ve diğer paradigmaların karşılaştırılması](./paradigm-comparison) konusunda ele alınıyor.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| problem alanı | problem domain | Programın hizmet ettiği iş dünyası ve onun kavramları. |
| soyutlama | abstraction | Bir seviyenin, altındaki ayrıntıları gizleyerek sunduğu sade görünüm. |
| bilgi gizleme | information hiding | Değişmesi muhtemel tasarım kararlarını bir modülün içine saklamak (Parnas, 1972). |
| demet | tuple | Birkaç değeri ayrı bir tip tanımlamadan bir arada tutan yapı. |
| yeniden kullanım | reuse | Bir kavramı bir kez yazıp birçok yerde kullanmak. |
| bileşim | composition | Bir nesnenin başka bir nesneyi alan olarak içermesi. |
| genişletilebilirlik | extensibility | Var olan kodu değiştirmeden yeni davranış ekleyebilmek. |
| açık-kapalı ilkesi | open/closed principle | Bir sınıfın genişlemeye açık, değişikliğe kapalı olması. |
| bakım kolaylığı | maintainability | Değişikliklerin hızlı, güvenli ve küçük yapılabilmesi. |

## Özet

::: tip Özet
- OOP'nin ilk amacı problem alanını modellemektir: sınıflar alanın kavramlarını, metotlar eylemlerini, metotların içindeki denetimler de kurallarını yansıtır.
- Karmaşıklık, sınırları belli ve her biri tek başına anlaşılabilen sınıflara bölünerek yönetilir; her seviye bir altındakinin ayrıntılarını gizler.
- Parnas'ın 1972'deki bilgi gizleme ilkesine göre, değişmesi muhtemel her karar bir modülün içine saklanmalıdır. `private` üyeler bu ilkenin C#'taki karşılığıdır.
- Yeniden kullanım, bir kavramı ve kurallarını tek bir sınıfta toplayıp her yerde o sınıfı kullanmaktır. Bileşim, kalıtımdan çoğu zaman daha güvenli bir yoldur.
- Genişletilebilirlik, arayüzler ve çok biçimlilik sayesinde yeni türleri var olan kodu değiştirmeden eklemektir.
- Bakım kolaylığı öteki amaçların toplamıdır. Amaçlar birbiriyle çatışabilir; iyi tasarım onları dengeler.
:::

## Kaynaklar

- [Wikipedia: Information hiding](https://en.wikipedia.org/wiki/Information_hiding)
- [Microsoft Learn: Object-Oriented Programming (C#)](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/oop)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [University of Oslo: Tribute to Ole-Johan Dahl](https://www.mn.uio.no/ifi/english/about/ole-johan-dahl/)
