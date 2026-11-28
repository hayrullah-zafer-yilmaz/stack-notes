---
title: OOP'nin ortaya çıkış nedenleri (Why OOP Emerged)
description: 1968'deki yazılım krizi, büyüyen programların karmaşıklığı, paylaşılan küresel veri ve değişikliklerin dalga etkisi; prosedürel bir C# programında bir kuralın unutulması ve aynı fikrin kapsüllenmiş hali.
---

# OOP'nin ortaya çıkış nedenleri (Why OOP Emerged)

Nesne yönelimli programlama, birilerinin "programları nesnelerle yazmak daha şık olur" demesiyle doğmadı. 1960'ların sonunda bilgisayarlar hızla güçlenirken onlar için yazılan programlar da büyüdü. Programlar büyüdükçe geç kaldı, bütçeyi aştı, hatalarla teslim edildi ve değiştirilmesi zorlaştı. OOP, bu sorunlara verilen cevaplardan biri olarak olgunlaştı.

Bu sayfa önce sorunun tarihini anlatır, sonra aynı sorunu küçük bir C# programında yeniden üretir. Veriyi ve fonksiyonları ayrı tutan bir programda yeni bir kuralın nasıl bir yerde unutulduğunu, ardından aynı programın kapsüllenmiş halinde bunun neden olmadığını göreceksiniz.

::: info Bu konuda
- 1968 NATO konferansı ve "yazılım krizi"
- Programlar büyüdükçe neyin zorlaştığı
- Prosedürel yaklaşımın üç sınırı: paylaşılan veri, değişikliğin dalga etkisi, dağılan kurallar
- Bir prosedürel C# programında unutulan kural
- Aynı programın kapsüllenmiş hali
- OOP'den önceki çözümler: modüller ve bilgi gizleme
- OOP'nin çözmediği şeyler
:::

## Yazılım krizi (1968)

Ekim 1968'de, Almanya'nın Garmisch kentinde, NATO'nun desteklediği bir konferans toplandı: ilk **NATO Yazılım Mühendisliği Konferansı** (7–11 Ekim 1968). Konferansın raporunu Peter Naur ve Brian Randell derledi. Randell'in anlatımına göre konferans adındaki "yazılım mühendisliği" sözü bilerek kışkırtıcı seçilmişti: bir gerçekliği değil, bir ihtiyacı anlatıyordu. Katılımcılar konuştukça, büyük yazılım projelerinin gecikmesi, bütçeyi aşması ve beklenen işi yapmaması konusunda ne kadar ortak bir kaygı taşıdıklarını fark ettiler. Bazıları bu duruma **yazılım krizi** (**software crisis**) demeye başladı.

Krizin belirtileri bugün de tanıdık gelir:

- Projeler planlanan süreyi ve bütçeyi aşıyordu.
- Teslim edilen yazılım yavaş, hatalı ya da isteneni karşılamıyordu.
- Kod, bakımı yapılamayacak kadar karmaşık hale geliyordu.
- Bazı ürünler duyuruldu ama hiç teslim edilmedi.

Edsger Dijkstra, 1972'deki Turing Ödülü konuşması "The Humble Programmer"da (Alçakgönüllü Programcı) krizin ana nedenini şöyle özetledi: makineler birkaç büyüklük mertebesi daha güçlü hale gelmişti. Güçlü makine, daha büyük ve daha iddialı programlar demekti. Programcıların bu büyüklükte programları düzenli tutacak yöntemleri ise henüz yoktu.

Bu tabloyu abartmamak da gerekir. Randell, konferansın 50. yılında yazdığı değerlendirmede, 1968'de de "kriz" konuşmalarına rağmen birçok projenin başarılı olduğunun kabul edildiğini hatırlatır. Aynı yazıda, büyük ve müşteriye özel yazılım projelerinin bazılarının bugün de 1968'dekine çok benzeyen sorunlar yaşadığını not eder. Yani kriz tek bir yöntemle "çözülmedi". Ama sonraki on yıllarda geliştirilen yöntemler, yapısal programlama, modüler tasarım ve nesne yönelimli programlama, büyük programları yönetmeyi belirgin biçimde kolaylaştırdı.

::: tip Akılda tutun
OOP'yi doğuran asıl sorun, programların bir insanın kafasında tutamayacağı kadar büyümesidir. OOP'nin her aracı, büyük bir programı birbirinden bağımsız anlaşılabilen küçük parçalara bölmeye yarar.
:::

## Programlar büyüdükçe ne zorlaşır?

Yüz satırlık bir programı tek başınıza yazarsınız ve her satırını hatırlarsınız. On bin satırlık bir programda bu artık mümkün değildir. Yüz bin satırlık bir programı ise bir ekip yazar ve program yıllarca yaşar. Bu büyüme üç şeyi zorlaştırır:

- **Anlamak.** Bir satırı değiştirmeden önce onun nelere dokunduğunu bilmeniz gerekir. Program büyüdükçe "bu değişkeni başka kim kullanıyor?" sorusunun cevabını bulmak zorlaşır.
- **Değiştirmek.** Yazılım yazıldığı gün bitmez. Yeni kurallar, yeni yasal düzenlemeler, yeni ürünler gelir. Her değişiklik, programın başka bir yerinde bir şeyi bozabilir.
- **Birlikte çalışmak.** Ekipteki her kişi programın yalnızca bir bölümünü bilir. Bölümler arasındaki sınırlar belirsizse, bir kişinin değişikliği başka birinin kodunu bozar.

[Prosedürel programlama](./procedural-programming) programı fonksiyonlara bölerek bu sorunların bir kısmını çözdü. Ama verinin kendisini bölmedi. Fonksiyonlar ayrı ayrı yazılsa da hepsi aynı veriye dokunabiliyordu.

## Prosedürel yaklaşımın üç sınırı

### 1. Paylaşılan küresel veri

Prosedürel programlarda veri çoğu zaman **küresel** (**global**), yani programın her yerinden erişilebilen değişkenlerde tutulur ya da fonksiyonlar arasında elden ele dolaşır. Bir bakiye dizisini on farklı fonksiyon okuyup değiştirebilir. Bu dizinin bir gün yanlış bir değer içerdiğini fark ettiğinizde, suçlu bu on fonksiyondan herhangi biri olabilir.

### 2. Değişikliğin dalga etkisi

Verinin biçimini ya da veriye ait bir kuralı değiştirdiğinizde, o veriye dokunan bütün fonksiyonları da değiştirmeniz gerekir. Bir göle atılan taşın dalgaları gibi, tek bir değişiklik programın birçok yerine yayılır. Buna **dalga etkisi** (**ripple effect**) denir. Bu yerlerden birini unutmak, hatasız derlenen ama yanlış çalışan bir program demektir.

### 3. Dağılan kurallar

Bir banka hesabının kuralları ("eksi bakiye olmaz", "dondurulmuş hesaptan para çıkmaz") tek bir yerde yazılı değildir. Para çeken fonksiyonda bir parçası, havale yapan fonksiyonda bir parçası, otomatik ödeme fonksiyonunda bir başka parçası durur. "Hesap" kavramı programda tek bir yerde yaşamaz; programın her yerine dağılmıştır.

<OopSharedDataRippleDiagram />

Şekilde dört fonksiyon aynı veriye doğrudan dokunuyor. "Dondurulmuş hesaptan para çıkmaz" kuralı geldiğinde, dördünün de güncellenmesi gerekiyor. Birinin unutulması (kırmızı) yeterli.

## Bir örnek: unutulan kural

Şimdi bu sorunu küçük bir C# programında yeniden üretelim. Program iki hesabı üç paralel dizide tutuyor: sahipler, bakiyeler ve hesabın dondurulup dondurulmadığı. Dizinin aynı sıradaki elemanları aynı hesaba aittir: `0` numaralı hesap Ayşe'nin, `1` numaralı hesap Mert'indir. Para çekme ve havale işlemleri iki ayrı fonksiyonda yazılmış.

Hikaye şöyle: Program önce yalnızca bakiye kontrolüyle yazıldı. Sonra yeni bir kural geldi: "Dondurulmuş hesaptan para çıkamaz." Programcı `donduruldu` dizisini ekledi ve `ParaCek` fonksiyonunu güncelledi. `HavaleYap` fonksiyonu ise başka bir zamanda, başka biri tarafından yazılmıştı ve gözden kaçtı.

```csharp
string[] sahipler = ["Ayşe", "Mert"];
decimal[] bakiyeler = [100m, 250m];
bool[] donduruldu = [false, false];

donduruldu[0] = true;

Console.WriteLine(ParaCek(0, 40m));
Console.WriteLine(HavaleYap(0, 1, 40m));
Console.WriteLine($"{sahipler[0]}: {bakiyeler[0]} TL, {sahipler[1]}: {bakiyeler[1]} TL");

bakiyeler[1] = -5000m;
Console.WriteLine($"{sahipler[1]}: {bakiyeler[1]} TL");

string ParaCek(int no, decimal tutar)
{
    if (donduruldu[no]) return "Reddedildi: hesap dondurulmuş.";
    if (tutar > bakiyeler[no]) return "Reddedildi: yetersiz bakiye.";
    bakiyeler[no] -= tutar;
    return "Para çekildi.";
}

string HavaleYap(int kaynak, int hedef, decimal tutar)
{
    if (tutar > bakiyeler[kaynak]) return "Reddedildi: yetersiz bakiye.";
    bakiyeler[kaynak] -= tutar;
    bakiyeler[hedef] += tutar;
    return "Havale yapıldı.";
}
```

```text
Reddedildi: hesap dondurulmuş.
Havale yapıldı.
Ayşe: 60 TL, Mert: 290 TL
Mert: -5000 TL
```

Kod, üst düzey deyimlerle (**top-level statements**) yazılmış tek dosyalık bir C# programıdır. `ParaCek` ve `HavaleYap`, programın en üstündeki dizilere doğrudan erişebilen yerel fonksiyonlardır; yani bu dizileri prosedürel bir programdaki küresel veri gibi kullanırlar. Çıktıyı adım adım okuyalım:

1. `donduruldu[0] = true;` Ayşe'nin hesabını dondurur.
2. `ParaCek(0, 40m)` önce `donduruldu` dizisine bakar ve işlemi reddeder. Yeni kural burada doğru çalışıyor.
3. `HavaleYap(0, 1, 40m)` ise yalnızca bakiyeye bakar. Dondurulmuş hesaptan 40 TL çıkar ve Mert'e geçer. Program hata vermez, derleyici de uyarmaz; çünkü sözdizimi açısından her şey doğrudur.
4. Üçüncü satır sonucu gösterir: Ayşe'nin dondurulmuş hesabından para çıkmış.
5. `bakiyeler[1] = -5000m;` satırı ikinci bir sorunu gösterir. Herhangi bir kod, hiçbir fonksiyonu çağırmadan bakiyeyi doğrudan eksi beş bine çekebilir. Ne `ParaCek`'in ne de `HavaleYap`'ın kuralları bu satırı durdurabilir.

Sorun kötü bir programcı değildir. Sorun, yapının kendisidir: kural verinin yanında değil, veriye dokunan her fonksiyonun içinde yaşıyor. İki fonksiyonla bu hatayı bulmak kolaydır. Yirmi fonksiyonu, üç ekibi ve beş yıllık geçmişi olan bir programda ise "dondurulmuş hesaba dokunan her yeri" bulmak ciddi bir iştir.

::: warning Paralel dizilerin bir tuzağı daha var
Hesapları `sahipler`, `bakiyeler` ve `donduruldu` gibi ayrı dizilerde tutmak, bir hesabın verilerinin yalnızca "aynı sıra numarası" ile birbirine bağlı olması demektir. Bir diziden eleman silip ötekini unutursanız, Ayşe'nin bakiyesi bir anda Mert'in adıyla görünmeye başlar. Bir kavrama ait verileri tek bir yapıda toplamak (C#'ta bir sınıf ya da `record`), bu türden hataları baştan önler.
:::

## Aynı fikir, kapsüllenmiş halde

Şimdi aynı programı, hesabın verisini ve kurallarını tek bir `Hesap` sınıfında toplayarak yazalım. Hesaplar artık sıra numarasıyla değil, kendi nesneleriyle temsil ediliyor.

```csharp
var ayse = new Hesap("Ayşe", 100m);
var mert = new Hesap("Mert", 250m);

ayse.Dondur();

Console.WriteLine(ayse.ParaCek(40m));
Console.WriteLine(ayse.HavaleYap(mert, 40m));
Console.WriteLine($"{ayse.Sahip}: {ayse.Bakiye} TL, {mert.Sahip}: {mert.Bakiye} TL");

class Hesap(string sahip, decimal acilisBakiyesi)
{
    private decimal _bakiye = acilisBakiyesi;
    private bool _donduruldu;

    public string Sahip { get; } = sahip;
    public decimal Bakiye => _bakiye;

    public void Dondur() => _donduruldu = true;

    public string ParaYatir(decimal tutar)
    {
        if (tutar <= 0) return "Reddedildi: tutar pozitif olmalı.";
        _bakiye += tutar;
        return "Para yatırıldı.";
    }

    public string ParaCek(decimal tutar)
    {
        var engel = EngelVarMi(tutar);
        if (engel is not null) return engel;
        _bakiye -= tutar;
        return "Para çekildi.";
    }

    public string HavaleYap(Hesap hedef, decimal tutar)
    {
        var engel = EngelVarMi(tutar);
        if (engel is not null) return engel;
        _bakiye -= tutar;
        hedef.ParaYatir(tutar);
        return "Havale yapıldı.";
    }

    private string? EngelVarMi(decimal tutar)
    {
        if (tutar <= 0) return "Reddedildi: tutar pozitif olmalı.";
        if (_donduruldu) return "Reddedildi: hesap dondurulmuş.";
        if (tutar > _bakiye) return "Reddedildi: yetersiz bakiye.";
        return null;
    }
}
```

```text
Reddedildi: hesap dondurulmuş.
Reddedildi: hesap dondurulmuş.
Ayşe: 100 TL, Mert: 250 TL
```

Bu kez iki işlem de reddedildi ve iki bakiye de değişmedi. Neler farklı?

- **Kural tek bir yerde.** "Para çıkabilir mi?" sorusunun cevabı yalnızca `EngelVarMi` metodunda yazılı. `ParaCek` de `HavaleYap` da bu metodu çağırıyor. Yarın üçüncü bir kural gelirse ("günlük çekim sınırı 10.000 TL"), onu yalnızca bu metoda eklersiniz ve para çıkaran her işlem kuralı kendiliğinden uygular. `EngelVarMi` de `private` olduğu için yalnızca sınıfın kendi metotları onu çağırabilir.
- **Veri korunuyor.** `_bakiye` ve `_donduruldu` alanları `private`'tır. Prosedürel programdaki `bakiyeler[1] = -5000m;` satırının karşılığını, `ayse` değişkeni tanımlandıktan sonra programa eklemeyi deneyin:

```csharp
ayse._bakiye = -5000m;  // ✗ CS0122
```

```text
error CS0122: 'Hesap._bakiye' is inaccessible due to its protection level
```

Derleyici bu satırı reddeder. Bakiyeyi değiştirmenin tek yolu sınıfın metotlarıdır ve her metot kuralı uygular.

- **Sorumluluk sınıfta.** Prosedürel programda "dondurulmuş hesaptan para çıkmaz" kuralını uygulamak her fonksiyon yazarının sorumluluğuydu. Burada bu sorumluluk `Hesap` sınıfına aittir. Sınıfı kullanan kod kuralı bilmek zorunda değildir; bilmese de kuralı çiğneyemez.
- **Havale bile kurala uyuyor.** `HavaleYap`, hedef hesaba para eklerken `hedef.ParaYatir(tutar)` metodunu çağırıyor, `hedef`'in alanına doğrudan dokunmuyor. Böylece yatırma işlemine ileride bir kural eklenirse havale de onu uygular.

Örnek, iki versiyonu yan yana koyabilmek için hataları metin olarak döndürüyor. Gerçek bir C# sınıfı, [Nesne yönelimli programlama](./object-oriented-programming) konusundaki `BankaHesabi` gibi, geçersiz işlemler için istisna fırlatmayı tercih eder.

<OopEncapsulatedChangeDiagram />

::: tip Akılda tutun
Bir kural, koruduğu verinin yanında yaşamalıdır. Veri yalnızca kuralı bilen metotlardan geçerek değişebiliyorsa, yeni bir kural eklemek tek bir yeri değiştirmek demektir.
:::

::: warning Prosedürel kod da bu disiplini sağlayabilir, ama dil zorlamaz
Prosedürel programda da kuralı tek bir `ParaCikabilirMi` fonksiyonuna toplayıp her yerden onu çağırabilirdiniz. Fark şudur: prosedürel programda bunu kimse zorunlu kılmaz. Yeni katılan bir ekip arkadaşı diziye doğrudan dokunduğunda derleyici sesini çıkarmaz. OOP'de `private` alanlar bu disiplini dilin kuralı haline getirir. Bir disiplini hatırlamak yerine derleyicinin denetlemesi, büyük ekiplerde ve uzun ömürlü programlarda asıl kazançtır.
:::

## OOP'den önceki çözümler

OOP bu sorunlara verilen ilk cevap değildi. 1960'ların sonu ve 1970'ler, büyük programları düzenlemek için birçok fikrin ortaya çıktığı yıllardır:

- **Yapısal programlama** (**structured programming**): `goto` ile sağa sola atlayan kod yerine, okunabilir döngüler, koşullar ve alt programlar kullanmak. Programın akışını düzene soktu, ama verinin kime ait olduğu sorusunu cevaplamadı.
- **Modüler programlama** ve **bilgi gizleme** (**information hiding**): David Parnas, 1972'de *Communications of the ACM* dergisinde yayımlanan "On the Criteria To Be Used in Decomposing Systems into Modules" makalesinde, bir programın modüllere ayrılırken her modülün değişmesi muhtemel bir tasarım kararını diğerlerinden gizlemesi gerektiğini savundu. Bu fikrin ayrıntıları [OOP'nin amaçları](./goals) konusunda.

OOP, bu fikirleri bir araya getirdi ve dilin içine yerleştirdi. Bir sınıf, kendi verisini gizleyen küçük bir modüldür. Ama bir modülden farklı olarak, bir sınıftan istediğiniz kadar örnek üretebilir, sınıfları birbirinden türetebilir ve aynı mesaja farklı cevap veren nesneleri birbirinin yerine kullanabilirsiniz.

OOP'nin doğuşunda yazılım krizinin yanında ikinci bir ihtiyaç da vardı: gerçek dünyayı modellemek. Simula, limanları ve fabrikaları benzetmek için; Smalltalk ise Xerox PARC'ta etkileşimli, grafik bir çalışma ortamıyla birlikte gelişti. Her iki durumda da programın doğal parçaları, kendi durumu ve davranışı olan "şeyler"di. Bu tarih [OOP'nin tarihçesi](./history) konusunda anlatılıyor.

## OOP her şeyi çözmedi

OOP yaygınlaştıktan sonra da büyük yazılım projeleri gecikmeye ve bütçe aşmaya devam etti. Yazılım krizini anlatan kaynaklar da prosedürel ve nesne yönelimli programlama gibi yöntemlerin yazılım kalitesini artırmak için geliştirildiğini, ama sorunu tamamen ortadan kaldırmadığını not eder.

OOP'nin kendi sorunları da vardır: gereğinden fazla soyutlama, derin ve kırılgan kalıtım zincirleri, nesneler arasında yine de paylaşılan durum. Bu sorunlar [OOP'nin dezavantajları](./disadvantages) konusunda anlatılıyor. OOP'yi doğru değerlendirmek için onu bir mucize olarak değil, belirli bir sorun türüne, yani kuralları olan ve zamanla değişen durumu yönetmeye verilmiş iyi bir cevap olarak görmek gerekir.

::: warning "Sınıf kullanmak" sorunu tek başına çözmez
Yukarıdaki prosedürel programı alıp dizileri bir sınıfın `public static` alanlarına taşırsanız, kod sınıf kullanır ama hiçbir şey değişmez: veri yine herkese açıktır ve kural yine fonksiyonlara dağılmıştır. OOP'nin faydası `class` sözcüğünden değil, verinin gizlenmesinden ve kuralın verinin yanına taşınmasından gelir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| yazılım krizi | software crisis | 1968'de adı konan, büyük yazılım projelerinin gecikme, bütçe aşımı ve düşük kalite sorunu. |
| küresel veri | global data | Programın her yerinden erişilebilen değişkenler. |
| dalga etkisi | ripple effect | Tek bir değişikliğin programın birçok yerinde değişiklik gerektirmesi. |
| paralel diziler | parallel arrays | Bir kavramın verilerini aynı sıra numarasıyla bağlı ayrı dizilerde tutmak. |
| üst düzey deyimler | top-level statements | C#'ta `Main` metodu yazmadan, programı dosyanın en üstünden başlatan yazım (C# 9). |
| yapısal programlama | structured programming | Akışı döngüler, koşullar ve alt programlarla düzenli kurmak. |
| modüler programlama | modular programming | Programı bağımsız anlaşılabilen modüllere bölmek. |
| bilgi gizleme | information hiding | Her modülün, değişmesi muhtemel bir tasarım kararını diğerlerinden gizlemesi (Parnas, 1972). |
| kapsülleme | encapsulation | Veriyi gizleyip ona yalnızca nesnenin metotlarıyla erişilmesine izin vermek. |

## Özet

::: tip Özet
- 1968'deki ilk NATO Yazılım Mühendisliği Konferansı'nda, büyük projelerin gecikme, bütçe aşımı ve kalite sorunlarına "yazılım krizi" adı verildi.
- Dijkstra'ya göre krizin ana nedeni, makinelerin çok daha güçlü hale gelmesi ve programların da onlarla birlikte büyümesiydi.
- Prosedürel programlar fonksiyonları böldü ama veriyi bölmedi. Paylaşılan veri, değişikliğin dalga etkisi ve dağılan kurallar büyük programlarda hataya yol açtı.
- Örnekte "dondurulmuş hesap" kuralı `ParaCek`'e eklendi ama `HavaleYap`'ta unutuldu; program hatasız derlenip yanlış çalıştı.
- Kapsüllenmiş versiyonda kural tek bir `private` metotta yaşadı ve veriyi değiştiren her işlem onu kendiliğinden uyguladı. Veriye doğrudan erişimi derleyici engelledi.
- OOP, yapısal programlama, modülerlik ve bilgi gizleme fikirlerini dilin içine yerleştirdi; ama yazılım projelerinin bütün sorunlarını çözmedi.
:::

## Kaynaklar

- [Brian Randell: Fifty Years of Software Engineering, or The View from Garmisch (2018)](https://arxiv.org/abs/1805.02742)
- [Edsger W. Dijkstra: The Humble Programmer (EWD340, 1972)](https://www.cs.utexas.edu/~EWD/transcriptions/EWD03xx/EWD340.html)
- [Wikipedia: Software crisis](https://en.wikipedia.org/wiki/Software_crisis)
- [Wikipedia: Information hiding](https://en.wikipedia.org/wiki/Information_hiding)
- [Microsoft Learn: Object-Oriented Programming (C#)](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/tutorials/oop)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
