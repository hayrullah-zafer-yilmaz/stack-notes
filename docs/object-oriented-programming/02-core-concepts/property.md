---
title: Özellik (Property)
description: Özelliğin alana denetimli erişim sağlaması, get ve set erişimcileri ve value, özelliklerin derlenmiş halindeki get_ ve set_ metotları, otomatik özellikler, private set, init, required ve hesaplanan özellikler, C# 14 field sözcüğü, özellik ile metot arasında seçim ve sık yapılan hatalar.
---

# Özellik (Property)

[Alan](./field) konusunda alanları `private` tutmanız gerektiğini gördünüz. Ama programın geri kalanı bir termostatın hedef sıcaklığını okuyabilmeli, belki değiştirebilmelidir de. Veriyi gizlemek ile ona erişim vermek arasındaki bu gerilimi C#'ta özellik (**property**) çözer.

Microsoft'un belgeleri özellikleri "akıllı alanlar" olarak tanımlar: Dışarıdan bakan kod onları bir alan gibi okur ve yazar, ama her okuma ve yazmada arka planda sizin yazdığınız kod çalışır. Bu kod değeri denetleyebilir, hesaplayabilir ya da yazmayı tamamen yasaklayabilir.

::: info Bu konuda
- Neden özellik: alan ile metot arasında bir yol
- `get`, `set` ve `value` ile tam yazılmış özellik
- Özelliğin içi: derleyicinin ürettiği `get_` ve `set_` metotları
- Otomatik özellikler ve başlangıç değerleri
- Kimin yazabileceğini seçmek: `private set`, yalnızca `get`, `init`, `required` ve hesaplanan özellikler
- C# 14 ile gelen `field` sözcüğü
- Özellik mi, metot mu?
- Sık yapılan hatalar
:::

## Neden özellik?

Termostatın hedef sıcaklığını dışarıya açmanın üç yolu olduğunu düşünün:

1. **Alanı `public` yapmak:** `public int Hedef;` Kısa ve kolaydır, ama kural koyamazsınız. Herkes `termostat.Hedef = -500` yazabilir.
2. **İki metot yazmak:** `public int HedefiGetir()` ve `public void HedefiAyarla(int deger)`. Kural koyabilirsiniz, ama her okuma bir metot çağrısı olur: `termostat.HedefiAyarla(termostat.HedefiGetir() + 1)`. Java gibi özelliği olmayan dillerde bu kalıp yaygındır; bu yüzden Java'da "getter" ve "setter" metotları diye bir alışkanlık vardır.
3. **Bir özellik yazmak:** `public int Hedef { get; set; }`. Dışarıdan alan gibi kullanılır (`termostat.Hedef++`), içeride ise bir metot gibi kural koyabilirsiniz.

Özellik, ilk yolun rahatlığını ikinci yolun denetimiyle birleştirir. C# 1.0'dan (2002) beri dilin bir parçasıdır.

## Tam yazılmış özellik: `get`, `set` ve `value`

Bir özellik, adının arkasından gelen süslü parantezlerin içinde en fazla iki **erişimci** (**accessor**) taşır:

- **`get` erişimcisi**, özellik okunduğunda çalışır ve bir değer döndürür.
- **`set` erişimcisi**, özelliğe değer atandığında çalışır. Atanan değere `value` sözcüğüyle ulaşılır.

Termostatın hedefini kurallı bir özellikle açalım:

```csharp
var termostat = new Termostat();
termostat.Hedef = 24;
Console.WriteLine(termostat.Hedef);

try
{
    termostat.Hedef = 80;
}
catch (ArgumentOutOfRangeException hata)
{
    Console.WriteLine($"Reddedildi: {hata.Message}");
}
Console.WriteLine(termostat.Hedef);

class Termostat
{
    private int _hedef = 20;

    public int Hedef
    {
        get { return _hedef; }
        set
        {
            if (value is < 5 or > 30)
                throw new ArgumentOutOfRangeException(nameof(value), $"Hedef 5 ile 30 arasında olmalı, {value} verildi.");
            _hedef = value;
        }
    }
}
```

```text
24
Reddedildi: Hedef 5 ile 30 arasında olmalı, 80 verildi. (Parameter 'value')
24
```

Satır satır:

- `private int _hedef = 20;` verinin asıl durduğu yerdir. Bir özelliğin verisini tutan bu alana **destek alanı** (**backing field**) denir.
- `public int Hedef { ... }` özelliğin kendisidir. Dışarıya açık olan budur; `_hedef` hala gizlidir.
- `get { return _hedef; }` okuma isteğine destek alanının değeriyle cevap verir.
- `set { ... }` içinde `value`, atama işaretinin sağındaki değerdir. `termostat.Hedef = 24;` satırında `value` 24'tür, `termostat.Hedef = 80;` satırında 80. Değer aralığın dışındaysa erişimci istisna fırlatır ve `_hedef`'e dokunmaz.

Programın akışında dikkat edilecek nokta son satırdır: Reddedilen atamadan sonra hedef hala 24 derecedir. Microsoft'un tasarım kılavuzu bunu açıkça ister: Bir `set` erişimcisi istisna fırlatıyorsa, özelliğin önceki değeri korunmalıdır. Kontrolü atamadan **önce** yapmak bu kuralı kendiliğinden sağlar.

Dışarıdan bakan kod için `termostat.Hedef = 24` ile bir alana atama yapmak arasında görünür bir fark yoktur. Fark, kuralın kendisindedir: Kodun hiçbir yeri hedefi 80 dereceye ayarlayamaz.

::: tip Akılda tutun
Özellik dışarıdan alan gibi görünür, içeride metot gibi çalışır. Okumada `get`, yazmada `set` çalışır; atanan değer `set`'in içinde `value` adıyla gelir.
:::

## Özelliğin içi: iki gizli metot

"Özellik metot gibi çalışır" sözü bir benzetme değildir. C# derleyicisi her özelliği, gerçekten de bir ya da iki metoda dönüştürür. Bunu, program çalışırken bir türün üyelerini listeleyen **yansıma** (**reflection**) aracıyla görebilirsiniz. Yansıma, [Nitelik](./attribute) konusunda daha ayrıntılı kullanılacak; burada yalnızca bir türün metotlarını ve alanlarını sıralıyoruz:

```csharp
using System.Reflection;

var tip = typeof(Termostat);
var bayraklar = BindingFlags.Instance | BindingFlags.Public | BindingFlags.NonPublic | BindingFlags.DeclaredOnly;

Console.WriteLine("Metotlar:");
foreach (var metot in tip.GetMethods(bayraklar))
    Console.WriteLine($"  {metot}");

Console.WriteLine("Alanlar:");
foreach (var alan in tip.GetFields(bayraklar))
    Console.WriteLine($"  {alan.FieldType.Name} {alan.Name}");

class Termostat
{
    public int Hedef { get; set; } = 20;
    public string Oda { get; } = "Salon";
}
```

```text
Metotlar:
  Int32 get_Hedef()
  Void set_Hedef(Int32)
  System.String get_Oda()
Alanlar:
  Int32 <Hedef>k__BackingField
  String <Oda>k__BackingField
```

`bayraklar` değişkeni, yansımaya "örnek üyelerini, açık ve gizli olanları, yalnızca bu sınıfta tanımlananları getir" der. Çıktıda iki şey görünüyor:

- **Her erişimci bir metottur.** `Hedef` özelliği `get_Hedef()` ve `set_Hedef(Int32)` adlı iki metoda dönüştü. `Oda` yalnızca `get` içerdiği için tek metot oldu: `get_Oda()`. `termostat.Hedef = 24` yazdığınızda aslında `set_Hedef(24)` çağrılır.
- **Her otomatik özelliğin gizli bir alanı vardır.** `<Hedef>k__BackingField` ve `<Oda>k__BackingField` adlarını derleyici seçti. Adlardaki `<` ve `>` işaretleri C#'ta bir ad içinde kullanılamaz; derleyici böylece sizin bu alanlara kodda adıyla erişmenizi imkansız kılar.

<OopPropertyAccessorDiagram />

Bu bilgi, bir hata mesajını okurken de işe yarar. İleride bir özelliğin `set` erişimcisinde istisna oluştuğunda yığın izinde `at Termostat.set_Hedef(Int32 value)` gibi bir satır göreceksiniz. Bunun "Hedef özelliğine değer atanırken" demek olduğunu artık biliyorsunuz.

## Otomatik özellikler

Yukarıdaki `Termostat` sınıfında `Hedef` ve `Oda` için ayrı alanlar yazmadık. `{ get; set; }` biçiminde, gövdesi olmayan erişimcilerle yazılan özelliklere **otomatik özellik** (**auto-implemented property**) denir. Microsoft'un belgesine göre derleyici bu özellikler için gizli bir destek alanı üretir ve erişimcilerin gövdesini kendisi yazar. Otomatik özellikler C# 3.0 (2007) ile geldi.

Otomatik bir özelliğe, kapanan süslü parantezden sonra bir başlangıç değeri verebilirsiniz: `public int Hedef { get; set; } = 20;`. Bu **özellik başlatıcısı** (**auto-property initializer**) C# 6 (2015) ile eklendi ve destek alanına başlangıç değerini verir.

Otomatik özellik, hiçbir kural koymadığı sürece aslında `public` bir alandan pek farklı değildir: `{ get; set; }` herkese okuma ve yazma izni verir. Yine de alan yerine özellik tercih edilir, çünkü bir gün kural eklemeniz gerektiğinde özelliği kullanan kodu değiştirmeden yalnızca özelliğin içini değiştirebilirsiniz. Sonradan bir alanı özelliğe çevirmek ise kaynak kodda aynı görünse de aynı şey değildir: Az önce gördüğünüz gibi derlenmiş kodda alan bir değişkendir, özellik ise `get_` ve `set_` metotlarıdır. Türü kullanan kodun bu değişiklikten sonra yeniden derlenmesi gerekir.

## Kimin yazabileceğini seçmek

Özelliklerin asıl gücü, okuma ve yazma iznini ayrı ayrı ayarlayabilmenizdir. Aşağıdaki `Kullanici` sınıfında beş özellik var ve her birinin değerini farklı bir kod, farklı bir zamanda değiştirebilir:

```csharp
var kullanici = new Kullanici("ayse") { Eposta = "ayse@ornek.com" };
kullanici.TakmaAd = "Ayşe K.";
kullanici.GirisYap();
kullanici.GirisYap();

Console.WriteLine(kullanici.Etiket);
Console.WriteLine($"Giriş sayısı: {kullanici.GirisSayisi}");

class Kullanici
{
    public Kullanici(string ad)
    {
        Ad = ad;
    }

    public string Ad { get; }
    public required string Eposta { get; init; }
    public string? TakmaAd { get; set; }
    public int GirisSayisi { get; private set; }
    public string Etiket => $"{TakmaAd ?? Ad} <{Eposta}>";

    public void GirisYap() => GirisSayisi++;
}
```

```text
Ayşe K. <ayse@ornek.com>
Giriş sayısı: 2
```

İlk satırdaki `new Kullanici("ayse") { Eposta = "ayse@ornek.com" }` iki adımda çalışır: Önce yapıcı `Ad` değerini verir, sonra süslü parantezlerdeki **nesne başlatıcı** (**object initializer**) `Eposta` özelliğine değer atar. Nesne başlatıcılar C# 3.0 ile geldi ve [Nesne başlatma](./object-initialization) konusunda ayrıntılı anlatılıyor.

Beş özelliği tek tek inceleyelim:

- **`Ad { get; }`**: Yalnızca `get` içerir. Değerini yalnızca sınıfın yapıcısı verebilir. Ad, kullanıcı oluşturulduktan sonra hiç değişmez.
- **`Eposta { get; init; }`**: `init` erişimcisi C# 9 (2020) ile geldi. Microsoft'un tanımına göre böyle bir erişimci yalnızca bir nesne başlatıcıdan ya da türün yapıcılarından çağrılabilir. Nesne kurulurken değer verilir, sonra kilitlenir. Önündeki `required` sözcüğü (C# 11, 2022) ise bu değerin **verilmesini zorunlu** kılar: `Eposta` belirtilmeden bir `Kullanici` oluşturulamaz.
- **`TakmaAd { get; set; }`**: Herkes okuyup yazabilir. Kuralı olmayan, isteğe bağlı bir bilgi için uygundur. `string?`, değerin `null` olabileceğini söyler.
- **`GirisSayisi { get; private set; }`**: Herkes okuyabilir, ama yalnızca sınıfın kendi kodu yazabilir. Sayı yalnızca `GirisYap()` metoduyla ve birer birer artar.
- **`Etiket => ...`**: Bu bir **hesaplanan özelliktir** (**computed property**). Gövdesi `=>` ile yazılmış bir `get` erişimcisidir ve destek alanı yoktur. Her okunduğunda değerini öteki özelliklerden yeniden üretir. `TakmaAd ?? Ad`, takma ad varsa onu, yoksa adı kullanır. Özelliklerin `=>` ile yazılması C# 6 (2015) ile geldi.

Şimdi bu kuralları çiğneyen satırları ekleyelim:

```csharp
var kullanici = new Kullanici("ayse") { Eposta = "ayse@ornek.com" };
kullanici.Ad = "mert";
kullanici.Eposta = "mert@ornek.com";
kullanici.GirisSayisi = 100;
kullanici.Etiket = "sahte";

var eksik = new Kullanici("can");
```

```text
error CS0200: Property or indexer 'Kullanici.Ad' cannot be assigned to -- it is read only
error CS8852: Init-only property or indexer 'Kullanici.Eposta' can only be assigned in an object initializer, or on 'this' or 'base' in an instance constructor or an 'init' accessor.
error CS0272: The property or indexer 'Kullanici.GirisSayisi' cannot be used in this context because the set accessor is inaccessible
error CS0200: Property or indexer 'Kullanici.Etiket' cannot be assigned to -- it is read only
error CS9035: Required member 'Kullanici.Eposta' must be set in the object initializer or attribute constructor.
```

Beş satırın beşi de derleme anında reddedildi; program tek satır çalışmadı:

1. **CS0200**: `Ad`'ın `set` erişimcisi yoktur; yalnızca okunur.
2. **CS8852**: `Eposta` yalnızca başlatma sırasında atanabilir; nesne kurulduktan sonra değil.
3. **CS0272**: `GirisSayisi`'nin `set` erişimcisi vardır, ama `private`'tır; sınıfın dışından kullanılamaz.
4. **CS0200**: `Etiket` hesaplanan bir özelliktir; atanacak bir yeri yoktur.
5. **CS9035**: `Eposta` `required` olduğu için nesne başlatıcıda verilmesi zorunludur ve verilmedi.

<OopPropertyKindsDiagram />

::: tip Akılda tutun
Bir özelliği yazarken önce "bu değeri kim, ne zaman değiştirebilmeli?" diye sorun. Hiç kimse: `{ get; }` ya da `=>`. Yalnızca kurulurken: `init`. Yalnızca sınıfın kendisi: `private set`. Herkes: `set`. Varsayılanınız en kısıtlı seçenek olsun.
:::

::: warning `required` ile "boş olamaz" aynı şey değildir
`required`, bir özelliğe nesne kurulurken **bir değer atanmasını** zorunlu kılar; o değerin geçerli olduğunu denetlemez. Microsoft'un belgesi de bunu vurgular: `required` bir özelliğe `null` atamak geçerlidir (tür `null` kabul etmiyorsa derleyici yalnızca uyarı verir). `Eposta = ""` de derlenir. Değerin biçimini denetlemek istiyorsanız `init` erişimcisine bir gövde yazmanız ya da denetimi yapıcıda yapmanız gerekir.
:::

## `field` sözcüğü (C# 14)

Otomatik özelliğe sonradan bir kural eklemek istediğinizde, eskiden her şeyi elle yazmanız gerekirdi: bir destek alanı, bir `get` gövdesi ve bir `set` gövdesi. C# 14 (Kasım 2025) bu adımı kısaltan **`field`** sözcüğünü getirdi. Microsoft'un tanımına göre `field`, bir özellik erişimcisinin içinde derleyicinin ürettiği destek alanına erişmenizi sağlar. Böylece yalnızca kural koymak istediğiniz erişimciyi yazarsınız; ötekini derleyici otomatik özellikteki gibi üretir:

```csharp
var termostat = new Termostat();
Console.WriteLine(termostat.Hedef);
termostat.Hedef = 22;
Console.WriteLine(termostat.Hedef);
termostat.Hedef = 99;

class Termostat
{
    public int Hedef
    {
        get;
        set => field = value is >= 5 and <= 30
            ? value
            : throw new ArgumentOutOfRangeException(nameof(value), $"Hedef 5 ile 30 arasında olmalı, {value} verildi.");
    } = 20;
}
```

```text
20
22
Unhandled exception. System.ArgumentOutOfRangeException: Hedef 5 ile 30 arasında olmalı, 99 verildi. (Parameter 'value')
   at Termostat.set_Hedef(Int32 value) in ...
   at Program.<Main>$(String[] args) in ...
```

Bu, sayfanın başındaki `Termostat` ile aynı kuralı uygular, ama `_hedef` alanı yazılmadı:

- `get;` gövdesizdir; derleyici destek alanını döndüren kodu kendisi üretir.
- `set => field = ...` içinde `field`, derleyicinin ürettiği gizli alandır. Koşullu ifade (`? :`) değer aralıktaysa onu atar, değilse `throw` ile istisna fırlatır.
- `= 20` başlangıç değeri doğrudan destek alanına yazılır; bu yüzden ilk okuma `set`'teki denetimden geçmeden 20 verir.

Yığın izindeki `Termostat.set_Hedef(Int32 value)` satırına dikkat edin: Bir önceki bölümde gördüğünüz gizli metot, burada hatanın yerini gösteriyor.

::: warning `field` adlı bir üyeniz varsa
`field`, yalnızca özellik erişimcilerinin içinde anlam kazanan bir **bağlamsal anahtar sözcüktür** (**contextual keyword**). C# 14 öncesinde yazılmış bir sınıfta `field` adlı bir alan varsa ve bir erişimcinin içinde o ada başvuruluyorsa, C# 14 ile derlendiğinde bu ad artık destek alanını gösterir. Microsoft'un belgesi böyle durumlar için iki yol önerir: Alanın adını değiştirmek ya da `@field` veya `this.field` yazarak anahtar sözcüğü değil, kendi alanınızı kastettiğinizi belirtmek. .NET 10'u hedefleyen kodun varsayılan dil sürümü C# 14, .NET 11'i hedefleyenin C# 15'tir.
:::

## Özellik mi, metot mu?

Bir değeri dışarıya özellikle mi, metotla mı açmalısınız? Microsoft'un tasarım kılavuzu, özelliklerin teknik olarak metotlara çok benzediğini ama kullanım amaçlarının farklı olduğunu söyler: Özellikler, alanın çağrı biçimine ve metodun esnekliğine sahip akıllı alanlardır. Kılavuzdaki kurallardan bu sayfayla ilgili olanlar şunlardır:

- **Okuyan kodun değeri değiştirmemesi gerekiyorsa yalnızca `get` içeren özellik yazın.** Kılavuz bir uyarı da ekler: Özelliğin türü değiştirilebilir bir referans türüyse, `get`'ten başka erişimcisi olmasa bile değeri değiştirilebilir. Bu, [Alan](./field) konusunda `readonly` liste için gördüğünüz açığın aynısıdır.
- **Yalnızca `set` içeren özellik yazmayın.** Okunamayan ama yazılabilen bir değer kafa karıştırır. Böyle bir şey gerekiyorsa `AyarlaX` gibi bir metot yazın.
- **`set` istisna fırlatıyorsa önceki değeri koruyun.** Yukarıdaki termostat bunu yapıyordu.
- **`get` erişimcisinden istisna fırlatmaktan kaçının.** Okuma basit bir işlem olmalı ve ön koşulu olmamalıdır. Bir `get` hata verebiliyorsa, büyük olasılıkla bir metot olmalıdır.

Bu kuralların arkasındaki sezgi şudur: Kodu okuyan kişi `termostat.Hedef` gördüğünde bir alana bakıyormuş gibi düşünür. Bunun hızlı olmasını, hata vermemesini ve iki kez okunduğunda aynı değeri vermesini bekler. Ağdan veri çeken, uzun hesap yapan ya da her çağrıda farklı sonuç veren bir işlem bu beklentiyi bozar; ona `Getir`, `Hesapla` gibi bir fiille adlandırılmış bir metot daha uygundur. Metotların tasarımı [Metot](./method) konusunda anlatılıyor.

| Durum | Seçim | Örnek |
| --- | --- | --- |
| Nesnenin bir bilgisini okumak | Özellik | `ders.Kontenjan` |
| Öteki verilerden ucuzca türeyen bilgi | Hesaplanan özellik | `ders.BosYer` |
| Kural denetimiyle tek bir değeri değiştirmek | `set` erişimcisi olan özellik | `termostat.Hedef = 22` |
| Bir iş yapmak, birden çok veriyi birlikte değiştirmek | Metot | `ders.Kaydet("Ayşe")` |
| Yavaş, hata verebilen ya da her seferinde farklı sonuç veren işlem | Metot | `kur.GuncelKuruGetir()` |

## Sık yapılan hatalar

### Özelliğin kendisini çağıran erişimci

Tam yazılmış bir özellikte en sık yapılan hata, destek alanı yerine özelliğin kendi adını yazmaktır:

```csharp
var termostat = new Termostat();
termostat.Hedef = 22;

class Termostat
{
    private int _hedef;

    public int Hedef
    {
        get => Hedef;
        set => Hedef = value;
    }
}
```

```text
warning CS0169: The field 'Termostat._hedef' is never used
Stack overflow.
Repeated 261284 times:
--------------------------------
   at Termostat.set_Hedef(Int32)
--------------------------------
   at Program.<Main>$(System.String[])
```

`set => Hedef = value;` satırı `_hedef` yerine `Hedef`'e atama yapıyor. Ama `Hedef`'e atama yapmak, `set_Hedef` metodunu çağırmak demektir. Metot kendini çağırır, o da yine kendini çağırır. Her çağrı bellekteki **çağrı yığınında** (**call stack**) yer kaplar ve yığın sonunda dolar: `Stack overflow`. Microsoft'un belgesine göre bu hata (`StackOverflowException`) `try`/`catch` ile yakalanamaz ve program varsayılan olarak sonlandırılır. Tekrar sayısı bilgisayardan bilgisayara değişebilir.

Derleyicinin tek ipucu `CS0169` uyarısıydı: "`_hedef` alanı hiç kullanılmıyor." Kullanmayı düşündüğünüz bir alan için bu uyarıyı görürseniz, büyük olasılıkla onun yerine başka bir adı yazmışsınızdır.

::: warning Erişimcinin içinde özelliğin kendi adını kullanmayın
Bir `get` ya da `set` gövdesinde özelliğin kendi adını yazmak, sonsuz bir çağrı zinciri başlatır. Tam yazılmış özelliklerde destek alanını (`_hedef`), C# 14'te ise `field` sözcüğünü kullanın. Destek alanlarını `_camelCase` adlandırmak, iki adın karışmasını zorlaştırır.
:::

### Her özelliğe `set` eklemek

Yeni başlayanlar her özelliği `{ get; set; }` diye yazmaya eğilimlidir, çünkü en az düşünce gerektiren yazım budur. Ama `{ get; set; }` her koda her an yazma izni verir; sınıf değişmezini korumanın bütün yollarını kapatır. [Sınıf](./class) konusundaki `Ders` sınıfında `Kontenjan` özelliğine `set` ekleseydiniz, biri kontenjanı kayıtlı öğrenci sayısının altına indirebilirdi.

::: warning Varsayılanınız `{ get; set; }` olmasın
Bir özelliğe `set` eklemeden önce, dışarıdaki kodun bu değeri gerçekten doğrudan değiştirmesi gerekip gerekmediğini sorun. Çoğu zaman cevap "hayır, bir metodun içinde ve bir kurala göre" olur. O zaman `private set` ya da `init` kullanın ve değişikliği bir metoda bırakın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| özellik | property | Dışarıdan alan gibi kullanılan, okuma ve yazmada erişimci kodu çalıştıran üye. |
| erişimci | accessor | Özelliğin okunmasında (`get`) ya da yazılmasında (`set`, `init`) çalışan kod. |
| destek alanı | backing field | Bir özelliğin değerini arka planda tutan alan. |
| otomatik özellik | auto-implemented property | Destek alanını ve erişimci gövdelerini derleyicinin ürettiği özellik. |
| özellik başlatıcısı | auto-property initializer | Otomatik özelliğe bildirildiği satırda verilen başlangıç değeri. |
| salt başlatma erişimcisi | init accessor | Yalnızca nesne kurulurken çağrılabilen `init` erişimcisi. |
| zorunlu üye | required member | Nesne kurulurken değer verilmesi zorunlu olan `required` üye. |
| hesaplanan özellik | computed property | Destek alanı olmayan, her okunduğunda değeri yeniden hesaplanan özellik. |
| nesne başlatıcı | object initializer | `new T(...) { A = 1 }` yazımıyla nesne kurulurken üyelere değer vermek. |
| yansıma | reflection | Program çalışırken türlerin üyelerini incelemeyi sağlayan araçlar. |
| bağlamsal anahtar sözcük | contextual keyword | Yalnızca belirli bir yerde özel anlam taşıyan sözcük (`field`, `value`). |
| çağrı yığını | call stack | Devam eden metot çağrılarının tutulduğu bellek bölgesi. |

## Özet

::: tip Özet
- Özellik, dışarıdan alan gibi görünen ama okuma ve yazmada kod çalıştıran bir üyedir; alanı gizlerken ona denetimli erişim verir.
- `get` okumada, `set` yazmada çalışır; atanan değer `value` adıyla gelir. Bir `set` reddederse önceki değer korunmalıdır.
- Derleyici her erişimciyi `get_Ad` ve `set_Ad` adlı metotlara, her otomatik özelliği gizli bir destek alanına dönüştürür.
- Otomatik özellikler (C# 3.0) kuralsız veriler için kısa yazımdır; başlangıç değeri C# 6 ile eklendi.
- `{ get; }` yalnızca yapıcıda, `init` (C# 9) yalnızca kurulurken, `private set` yalnızca sınıfın içinde yazılabilir. `required` (C# 11) kurulurken değer verilmesini zorunlu kılar. `=>` ile yazılan özellikler hesaplanır.
- C# 14'teki `field` sözcüğü, destek alanını elle yazmadan bir erişimciye kural eklemeyi sağlar.
- Özellikler hızlı, yan etkisiz ve hata vermeyen okumalar için; iş yapan, yavaş ya da hata verebilen işlemler metotlar içindir.
- Erişimcinin içinde özelliğin kendi adını kullanmak sonsuz çağrıya ve `Stack overflow`'a yol açar.
:::

## Kaynaklar

- [Microsoft Learn: Properties (C# Programming Guide)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/properties)
- [Microsoft Learn: The field contextual keyword](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/field)
- [Microsoft Learn: What's new in C# 14](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-14)
- [Microsoft Learn: Language versioning](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-versioning)
- [Microsoft Learn: StackOverflowException Class](https://learn.microsoft.com/en-us/dotnet/api/system.stackoverflowexception)
- [Microsoft Learn: Property Design (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/property)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
