---
title: Davranış (Behavior)
description: Bir nesnenin davranışının ne olduğu, davranışın duruma bağlı olması, aynı mesaja durumuna göre farklı cevap veren nesneler, sorma, söyle ilkesi, komut ve sorgu ayrımı, sorgu gibi görünen ama durumu değiştiren metotlar, davranışı iş diliyle adlandırmak ve aynı mesaja farklı türlerin cevabı.
---

# Davranış (Behavior)

Bir nesnenin davranışı (**behavior**), o nesnenin yapabildiği işlerin tamamıdır. Bir sipariş kargoya verilebilir, bir kapı kilitlenebilir, bir hediye kartından harcama yapılabilir. C#'ta davranış metotlarla yazılır; ama davranış, metotların bir listesinden fazlasıdır. Hangi işlerin nesneye ait olduğu, hangi sırayla yapılabileceği ve nesnenin o anki durumuna göre nasıl sonuç verdiği de davranışın parçasıdır.

[Metot](./method) konusunda bir metodun nasıl yazıldığını, [Durum](./state) konusunda da nesnenin verisinin nasıl korunduğunu gördünüz. Bu sayfa ikisini birleştiriyor: Davranış durumu nasıl kullanır ve değiştirir, iş hangi nesneye verilmelidir ve iyi bir davranış dışarıdan nasıl görünür?

::: info Bu konuda
- Davranış nedir: nesnenin dışarıya sunduğu işler
- Davranış duruma bağlıdır: aynı mesaj, farklı cevap
- Sorma, söyle: işi verinin bulunduğu nesneye vermek
- Komut ve sorgu: durumu değiştiren ve yalnızca bilgi veren metotlar
- Davranışı iş diliyle adlandırmak
- Aynı mesaja farklı türlerin farklı cevabı
:::

## Davranış nedir?

[Nesne yönelimli programlama](../01-introduction/object-oriented-programming) konusunda bir metodu çağırmanın, Smalltalk geleneğinde nesneye bir **mesaj** (**message**) göndermek olarak da okunabileceğini gördünüz: "Bu siparişi kargoya ver." Bu bakış açısından bir nesnenin davranışı, anlayabildiği mesajlar ve her mesaja verdiği cevaptır.

C#'ta bu mesajlar, nesnenin dışarıya açık (`public`) metotları ve özellikleridir. `Siparis` sınıfının davranışı `UrunEkle`, `KargoyaVer`, `TeslimEt` ve `IptalEt` metotlarından oluşur. `private` metotlar ise davranışın nasıl yapıldığının bir parçasıdır; dışarıdan bakan biri onları görmez ve görmesi de gerekmez.

Davranışı tanımlarken iki soru sorulur:

1. **Bu nesne ne yapabilmeli?** Bu, iş kurallarından gelir: Bir sipariş iptal edilebilir mi, edilebilirse hangi aşamada?
2. **Bu iş hangi nesneye ait?** Bir işi yapmak için gereken veri hangi nesnedeyse, iş genellikle o nesnenin davranışıdır. Aşağıdaki "sorma, söyle" bölümü bu soruya ayrılmıştır.

## Davranış duruma bağlıdır

Aynı mesaj, nesnenin o anki durumuna göre farklı sonuç verebilir. "Kapıyı aç" mesajı kapı kapalıyken kapıyı açar, kilitliyken hiçbir şey yapmaz. Aşağıdaki `Kapi` sınıfı bunu gösteriyor:

```csharp
var kapi = new Kapi();

kapi.Ac();
kapi.Kapat();
kapi.Kilitle("1234");
kapi.Ac();
kapi.KilidiAc("0000");
kapi.KilidiAc("1234");
kapi.Ac();

class Kapi
{
    private enum Konum { Kapali, Acik, Kilitli }

    private Konum _konum = Konum.Kapali;
    private string? _sifre;

    public void Ac()
    {
        if (_konum == Konum.Kilitli)
        {
            Console.WriteLine("Kapı kilitli, açılamadı.");
            return;
        }
        _konum = Konum.Acik;
        Console.WriteLine("Kapı açıldı.");
    }

    public void Kapat()
    {
        _konum = Konum.Kapali;
        Console.WriteLine("Kapı kapandı.");
    }

    public void Kilitle(string sifre)
    {
        if (_konum == Konum.Acik)
        {
            Console.WriteLine("Açık kapı kilitlenemez.");
            return;
        }
        _sifre = sifre;
        _konum = Konum.Kilitli;
        Console.WriteLine("Kapı kilitlendi.");
    }

    public void KilidiAc(string sifre)
    {
        if (_konum != Konum.Kilitli || sifre != _sifre)
        {
            Console.WriteLine("Kilit açılmadı.");
            return;
        }
        _konum = Konum.Kapali;
        Console.WriteLine("Kilit açıldı.");
    }
}
```

```text
Kapı açıldı.
Kapı kapandı.
Kapı kilitlendi.
Kapı kilitli, açılamadı.
Kilit açılmadı.
Kilit açıldı.
Kapı açıldı.
```

Programda `kapi.Ac()` üç kez çağrıldı ve iki farklı sonuç verdi. İlk ve son çağrıda kapı kapalıydı, açıldı. Ortadaki çağrıda kapı kilitliydi, açılmadı. Çağıran kod her seferinde aynı mesajı gönderdi; cevabı belirleyen, nesnenin içindeki `_konum` alanıydı. Yanlış şifreyle `KilidiAc` da aynı şekilde reddedildi.

Burada iki şeye dikkat edin. Birincisi, `Konum` enum'u bile `private`: Dışarıdaki kod kapının iç durumunu nasıl tuttuğunu bilmez, yalnızca davranışını görür. İkincisi, bu sınıf kuralları çiğneyen çağrılara istisna fırlatmak yerine bir mesaj yazıp dönüyor. Hangisinin doğru olduğu bir tasarım kararıdır: Kilitli kapıyı açmayı denemek sıradan bir olaysa sessizce reddetmek, programcı hatasıysa istisna fırlatmak daha uygundur. [Durum](./state) konusundaki `Siparis` sınıfı ikinci yolu seçmişti.

::: tip Akılda tutun
Davranış, durumun bir fonksiyonudur: Aynı mesaj, nesnenin o anki durumuna göre farklı sonuç verebilir. Bu kararı veren kod, durumla birlikte nesnenin içinde durur.
:::

## Sorma, söyle

Bir hediye kartından 80 TL harcamak istiyorsunuz. Bunu iki biçimde yazabilirsiniz. Birincisinde karttan bakiyesini **sorar**, kararı kendiniz verir ve bakiyeyi kendiniz değiştirirsiniz:

```csharp
var kart = new HediyeKarti { Bakiye = 200m };

decimal tutar = 80m;
if (kart.Bakiye >= tutar)
    kart.Bakiye -= tutar;

Console.WriteLine(kart.Bakiye);

kart.Bakiye -= 500m;
Console.WriteLine(kart.Bakiye);

class HediyeKarti
{
    public decimal Bakiye { get; set; }
}
```

```text
120
-380
```

İlk harcama doğru çalıştı, çünkü çağıran kod kuralı hatırladı: "Bakiye yetmiyorsa harcama". Ama bu kural kartta değil, çağıran kodda duruyor. Programda kartla harcama yapan her yer bu `if`'i yeniden yazmak zorunda. İkinci harcamayı yazan programcı onu unuttu ve kart -380 TL'ye düştü. `HediyeKarti` sınıfı bunu engelleyemez, çünkü onun hiçbir davranışı yoktur; yalnızca veri taşır.

İkinci biçimde ise karta ne yapmasını istediğinizi **söylersiniz**; kararı kart verir:

```csharp
var kart = new HediyeKarti(200m);

kart.Harca(80m);
Console.WriteLine(kart.Bakiye);

Console.WriteLine(kart.Harca(500m) ? "Onaylandı" : "Reddedildi");
Console.WriteLine(kart.Bakiye);

class HediyeKarti(decimal yuklenenTutar)
{
    public decimal Bakiye { get; private set; } = yuklenenTutar;

    public bool Harca(decimal tutar)
    {
        if (tutar <= 0 || tutar > Bakiye)
            return false;

        Bakiye -= tutar;
        return true;
    }
}
```

```text
120
Reddedildi
120
```

Artık kural kartın içinde ve tek bir yerde. `Bakiye`'nin `private set` olması yüzünden dışarıdaki kod onu değiştiremez; tek yol `Harca`'dır ve `Harca` kuralı hiçbir zaman unutmaz. 500 TL'lik harcama reddedildi ve bakiye 120 TL'de kaldı.

<OopBehaviorAskTellDiagram />

Bu fikre **sorma, söyle** (**Tell, Don't Ask**) denir. Martin Fowler ilkeyi şöyle özetler: Bir nesneden veri isteyip o veriyle bir şey yapmak yerine, nesneye ne yapacağını söylemelisiniz. Fowler ilkenin en çok Andy Hunt ve Dave Thomas'la (The Pragmatic Programmers) anıldığını belirtir. İlkenin özü, davranışı verinin bulunduğu nesneye taşımaktır.

::: warning Sorma, söyle ilkesi okuma yasağı değildir
Fowler, bu ilkenin bazı programcıları nesnelerdeki bütün okuma metotlarını silmeye yönelttiğini ve bunun yanlış olduğunu vurgular. `kart.Bakiye`'yi ekranda göstermek için okumak tamamen doğrudur. Sorun okumak değil, okuduğunuz veriyle nesnenin yerine **karar vermek** ve sonra onun durumunu **dışarıdan değiştirmektir**. Bir `if` bir nesnenin verisine bakıp aynı nesnenin verisini değiştiriyorsa, o `if` büyük ihtimalle o nesnenin bir metodu olmak ister.
:::

`Harca`'nın `bool` döndürdüğüne de dikkat edin. Bu, "deneme" türünde bir işlemdir: Yetersiz bakiye bir hata değil, sıradan bir sonuçtur ve çağıran onu kontrol etmek ister. [Metot](./method) konusunda gördüğünüz `int.TryParse` de aynı kalıbı kullanır.

## Komut ve sorgu

Bir nesnenin metotları iki türe ayrılabilir:

- **Sorgu** (**query**): Bir sonuç döndürür ve nesnenin gözlemlenebilir durumunu değiştirmez. `kart.Bakiye`, `siparis.ToString()`, `urun.KdvliFiyat()`.
- **Komut** (**command**): Nesnenin durumunu değiştirir ve bir değer döndürmez. `siparis.KargoyaVer()`, `kapi.Kilitle(...)`.

Bu ayrıma **komut-sorgu ayrımı** (**command-query separation**) denir. Fowler'ın aktardığına göre ilke, Bertrand Meyer'in *Object Oriented Software Construction* kitabından gelir. Neden önemli olduğunu, kuralı çiğneyen bir metotla görelim. Bir bankadaki sıra numarası makinesi:

```csharp
var makine = new SiraMakinesi();

Console.WriteLine($"Kayıt: sıradaki numara {makine.Siradaki()}");
Console.WriteLine($"Müşteriye verilen: {makine.Siradaki()}");

class SiraMakinesi
{
    private int _son;

    public int Siradaki() => ++_son;
}
```

```text
Kayıt: sıradaki numara 1
Müşteriye verilen: 2
```

`Siradaki()` adı bir sorgu gibi görünüyor: "Sıradaki numara kaç?" Programcı da onu öyle kullandı ve önce bir kayıt satırına yazdı. Ama metot her çağrıldığında sayacı artırıyor. Yalnızca bilgi almak için yapılan ilk çağrı 1 numarayı tüketti; müşteri 2 numarayı aldı ve 1 numara hiç kimseye verilmedi. Bir hata ayıklayıcıda (**debugger**) değişkenleri izlerken bu metodu çağırmak bile programın davranışını değiştirir.

Düzeltilmiş halinde bilgi almak ile numara vermek iki ayrı üyedir:

```csharp
var makine = new SiraMakinesi();

Console.WriteLine($"Kayıt: son verilen numara {makine.SonVerilen}");
int numara = makine.NumaraVer();
Console.WriteLine($"Müşteriye verilen: {numara}");
Console.WriteLine($"Kayıt: son verilen numara {makine.SonVerilen}");

class SiraMakinesi
{
    public int SonVerilen { get; private set; }

    public int NumaraVer() => ++SonVerilen;
}
```

```text
Kayıt: son verilen numara 0
Müşteriye verilen: 1
Kayıt: son verilen numara 1
```

`SonVerilen` saf bir sorgudur; kaç kez okursanız okuyun bir şey değişmez. `NumaraVer` ise adıyla durumu değiştirdiğini açıkça söyleyen bir komuttur. Kayıt satırları artık hiçbir numarayı tüketmiyor.

<OopBehaviorCommandQueryDiagram />

Dikkatli bakarsanız `NumaraVer` hem durumu değiştiriyor hem bir değer döndürüyor; ilkeye göre bir komut değer döndürmemeliydi. Fowler da ilkeyi her zaman uygulamaz ve bir yığından eleman alıp onu döndüren `pop` işlemini, ilkeyi çiğnemeye değen yararlı bir örnek olarak anar. Sıra makinesi de böyledir: Verilen numarayı döndürmek, onu ayrıca okumaktan daha güvenlidir. Burada önemli olan, metodun **adının** ne yaptığını dürüstçe söylemesidir: `NumaraVer` bir şey verdiğini, `SonVerilen` yalnızca bilgi verdiğini anlatır.

::: warning Sorgu gibi adlandırılmış komutlar
`GetX`, `Siradaki`, `Toplam`, `Durum` gibi adlar okuyana "bu yalnızca bilgi verir" der. Böyle adlandırılmış bir üye durumu değiştirirse, onu bir kayıt satırına, bir koşula ya da hata ayıklayıcıya koyan herkes farkında olmadan programın davranışını değiştirir. Durumu değiştiren her metodun adı bir fiil olsun ve bunu açıkça söylesin. Özelliklerin `get` kısmı ise durumu hiç değiştirmemelidir.
:::

Sorguların yan etkisiz olması, [Fonksiyonel programlama](../01-introduction/functional-programming) konusundaki saf fonksiyon (**pure function**) fikrine yakındır. Komut-sorgu ayrımı, nesne yönelimli kodun içinde yan etkileri (**side effect**) belli metotlarda toplamanın bir yoludur: Bir metodun yan etkisi olup olmadığını, adına ve dönüş tipine bakarak bilebilirsiniz.

::: tip Akılda tutun
Bir metot ya bir şey yapsın ya da bir şey söylesin. Bir şey söyleyen metot hiçbir şeyi değiştirmesin; bir şey yapan metot da bunu adıyla belli etsin.
:::

## Davranışı iş diliyle adlandırmak

İki `Siparis` sınıfı düşünün. Birinde aşamayı değiştirmenin yolu `siparis.DurumAyarla(SiparisDurumu.Kargoda)`, ötekinde `siparis.KargoyaVer()`.

İlki teknik olarak çalışır, ama davranış değil, kılık değiştirmiş bir atamadır. Hangi aşamadan hangisine geçilebileceği kuralı ya metodun içinde uzun bir `switch` ile yazılır ya da hiç yazılmaz. Okuyan biri de `DurumAyarla(TeslimEdildi)` çağrısının bir iş olayı mı yoksa bir düzeltme mi olduğunu anlayamaz.

İkincisi ise iş dünyasının kullandığı fiili taşır: Depodaki çalışan "siparişi kargoya verdim" der, "siparişin durumunu kargoda olarak ayarladım" demez. Her iş olayına ayrı bir metot vermek, her metodun yalnızca kendi kuralını denetlemesini sağlar: `KargoyaVer` ürün sayısını, `TeslimEt` siparişin kargoda olup olmadığını denetler. [Durum](./state) konusundaki durum makinesinin her oku da böylece tek bir metoda karşılık gelir.

::: tip Akılda tutun
Davranışları alan adlarıyla değil, iş olaylarıyla adlandırın: `DurumAyarla` yerine `KargoyaVer`, `BakiyeAzalt` yerine `Harca`.
:::

## Aynı mesaj, farklı nesneler

Bu sayfada aynı nesnenin aynı mesaja durumuna göre farklı cevap verdiğini gördünüz. Davranışın bir de öteki yüzü vardır: **Farklı türden** nesneler aynı mesaja farklı cevap verebilir. "Alanını hesapla" mesajı bir dairede pi çarpı yarıçapın karesi, bir dikdörtgende en çarpı boy demektir. Çağıran kod yalnızca mesajı gönderir; hangi hesabın yapılacağına nesnenin türü karar verir.

Buna çok biçimlilik (**polymorphism**) dendiğini ve C#'ta arayüzler ya da `override` ile yazıldığını [Nesne yönelimli programlama](../01-introduction/object-oriented-programming) konusunda kısaca gördünüz; [OOP'nin avantajları](../01-introduction/advantages) konusu da bunun programı genişletmeyi nasıl kolaylaştırdığını anlatıyor. Çok biçimliliğin ayrıntıları kendi bölümünde ele alınacak. Buradaki fikir şu: Davranış, mesajı gönderende değil, mesajı alan nesnede yaşar. "Sorma, söyle" ilkesinin çok biçimlilikle bu kadar iyi anlaşmasının nedeni de budur: Nesneye ne yapacağını söylersiniz, nasıl yapacağını o bilir.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| davranış | behavior | Bir nesnenin yapabildiği işler ve her işe durumuna göre verdiği cevap. |
| mesaj | message | Smalltalk geleneğinde bir nesneden iş istemek; C#'ta metot çağrısı. |
| sorma, söyle | Tell, Don't Ask | Nesnenin verisiyle karar vermek yerine, nesneye ne yapacağını söylemek. |
| komut | command | Nesnenin durumunu değiştiren ve değer döndürmeyen metot. |
| sorgu | query | Bir sonuç döndüren ve nesnenin gözlemlenebilir durumunu değiştirmeyen metot. |
| komut-sorgu ayrımı | command-query separation | Metotların ya komut ya sorgu olması ilkesi (Bertrand Meyer). |
| yan etki | side effect | Bir metodun sonuç döndürmek dışında yaptığı, dışarıdan gözlemlenebilen değişiklik. |
| saf fonksiyon | pure function | Aynı girdiye hep aynı sonucu veren ve yan etkisi olmayan fonksiyon. |
| hata ayıklayıcı | debugger | Programı adım adım çalıştırıp değişkenleri izlemeye yarayan araç. |
| çok biçimlilik | polymorphism | Farklı türden nesnelerin aynı mesaja kendi biçimlerinde cevap vermesi. |

## Özet

::: tip Özet
- Bir nesnenin davranışı, dışarıya açtığı metotlar ve her mesaja verdiği cevaptır. `private` metotlar davranışın nasıl yapıldığının parçasıdır.
- Davranış duruma bağlıdır: Aynı mesaj, nesnenin o anki durumuna göre farklı sonuç verebilir.
- "Sorma, söyle": Nesnenin verisine bakıp onun yerine karar vermek yerine, nesneye ne yapacağını söyleyin. Kural böylece tek bir yerde durur. Okumak serbesttir; dışarıdan karar verip dışarıdan değiştirmek sorundur.
- Komut-sorgu ayrımı: Sorgular bilgi verir ve hiçbir şeyi değiştirmez, komutlar durumu değiştirir. Sorgu gibi adlandırılmış komutlar sessiz hatalara yol açar.
- Davranışları iş olaylarıyla adlandırın (`KargoyaVer`), alan atamalarıyla değil (`DurumAyarla`).
- Farklı türden nesneler aynı mesaja farklı cevap verebilir; bu, çok biçimliliktir.
:::

## Kaynaklar

- [Martin Fowler: Tell Don't Ask](https://martinfowler.com/bliki/TellDontAsk.html)
- [Martin Fowler: Command Query Separation](https://martinfowler.com/bliki/CommandQuerySeparation.html)
- [Microsoft Learn: Overview of methods (C#)](https://learn.microsoft.com/en-us/dotnet/csharp/methods)
