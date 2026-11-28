---
title: Sınıf özellikleri (Class Properties)
description: Özellik sözcüğünün C#, Java, Python, JavaScript ve TypeScript'teki anlamı; C# sınıflarında saklanan, hesaplanan ve tembel özellikler, iş parçacığı güvenli tembel başlatma, birbirine bağlı özelliklerin doğrulanması, parametre alan özellik olarak dizinleyiciler ve bir sınıfın hangi veriyi dışarıya açacağına karar vermek.
---

# Sınıf özellikleri (Class Properties)

[Özellik](../02-core-concepts/property) konusunda C#'ın `get`, `set` ve `init` erişimcilerini, otomatik özellikleri ve `field` sözcüğünü öğrendiniz. Ama "property" sözcüğü her dilde aynı şeyi anlatmaz: Java'da bir adlandırma alışkanlığıdır, Python'da bir dekoratördür, JavaScript'te nesnenin her anahtarıdır, TypeScript'te ise çoğu zaman düz bir alandır.

Bu sayfa önce bu farkları gösterir. Sonra bir C# sınıfı tasarlarken özelliğin değerini nereden bulacağına, birbirine bağlı özelliklerin nasıl doğrulanacağına ve sınıfın hangi verisini dışarıya açacağınıza nasıl karar vereceğinizi anlatır.

::: info Bu konuda
- "Özellik" sözcüğünün beş dildeki anlamı
- Java: getter, setter ve JavaBeans adlandırma kuralı
- Python: `@property` ile alandan özelliğe geçmek
- JavaScript: veri özelliği ve erişimci özelliği
- TypeScript: "class property" denen şey aslında bir alandır
- C# sınıfında saklanan, hesaplanan ve tembel özellikler
- Birbirine bağlı özellikleri doğrulamak
- Dizinleyiciler: parametre alan özellikler
- Sınıf hangi veriyi dışarıya açmalı?
:::

## Bir sözcük, beş anlam

Nesne yönelimli programlamada özellik (**property**), genel olarak bir nesnenin dışarıdan okunabilen bir bilgisidir: bir kitabın adı, bir termostatın hedef sıcaklığı. Fikir aynıdır, ama dillerin bu bilgiyi nasıl tanımladığı ve "property" sözcüğünü neye taktığı farklıdır:

| Dil | "Property" ne demek? | Dilin bir öğesi mi? | Örnek |
| --- | --- | --- | --- |
| C# | `get` ve `set` erişimcileri olan üye | Evet, C# 1.0'dan (2002) beri | `public int Hedef { get; set; }` |
| Java | `getX` ve `setX` adlı metot çifti | Hayır, bir adlandırma kuralı | `getHedef()`, `setHedef(int)` |
| Python | `@property` ile bir metoda bağlanan nitelik | Evet, yerleşik `property` | `@property def hedef(self)` |
| JavaScript | Nesnenin her anahtarı: veri ya da erişimci özelliği | Evet | `get hedef() { ... }` |
| TypeScript | Çoğu zaman sınıf gövdesinde bildirilen alan | Alan bildirimi | `hedef: number = 20` |

<OopClassPropertiesMeaningsDiagram />

Bu fark, diller arasında geçiş yaparken ve başka dillerden gelen ekip arkadaşlarıyla konuşurken önemlidir. Bir C# geliştiricisi "özellik" dediğinde arkasında kod çalışabilen bir üyeyi düşünür. Bir TypeScript geliştiricisi "class property" dediğinde büyük olasılıkla sınıfın içine yazılmış düz bir alanı kastediyordur. Aşağıdaki bölümler her dili kısa bir örnekle gösterir.

## Java: özellik bir adlandırma kuralıdır

Java dilinde özellik diye bir sözdizimi yoktur. Bir sınıf verisini `private` alanlarda tutar ve dışarıya `get` ile başlayan okuma, `set` ile başlayan yazma metotlarıyla açar. Oracle'ın JavaBeans eğitimi bunu bir kural olarak koyar: Bir sınıfta özellik tanımlamak için `public` getter ve setter metotları yazılır. `boolean` türündeki özelliklerde okuma metodu `get` yerine `is` ile de başlayabilir.

Bu kuralın sonucu ilginçtir: Java'da bir özelliğin var olup olmadığına derleyici değil, metot adlarına bakan araçlar karar verir. Java'nın `Introspector` sınıfı tam olarak bunu yapar. Aşağıdaki program bir sınıfı yazıyor, sonra `Introspector`'a "bu sınıfın özellikleri neler?" diye soruyor:

```java
import java.beans.Introspector;
import java.beans.PropertyDescriptor;

public class Ogrenci {
    private String ad;
    private int yas;

    public String getAd() { return ad; }
    public void setAd(String ad) { this.ad = ad; }

    public int getYas() { return yas; }
    public void setYas(int yas) { this.yas = yas; }

    public boolean isYetiskin() { return yas >= 18; }

    public static void main(String[] args) throws Exception {
        Ogrenci ogrenci = new Ogrenci();
        ogrenci.setAd("Ayşe");
        ogrenci.setYas(20);
        System.out.println(ogrenci.getAd() + ", yetişkin mi? " + ogrenci.isYetiskin());

        for (PropertyDescriptor ozellik : Introspector.getBeanInfo(Ogrenci.class).getPropertyDescriptors()) {
            String okuma = ozellik.getReadMethod() == null ? "-" : ozellik.getReadMethod().getName();
            String yazma = ozellik.getWriteMethod() == null ? "-" : ozellik.getWriteMethod().getName();
            System.out.println(ozellik.getName() + ": okuma = " + okuma + ", yazma = " + yazma);
        }
    }
}
```

```text
Ayşe, yetişkin mi? true
ad: okuma = getAd, yazma = setAd
class: okuma = getClass, yazma = -
yas: okuma = getYas, yazma = setYas
yetiskin: okuma = isYetiskin, yazma = -
```

Programı JDK 21 ile `java Ogrenci.java` komutuyla çalıştırdık. Çıktıyı okuyalım:

- `getAd` ve `setAd` metotlarından `ad` adlı, okunup yazılabilen bir özellik çıkarıldı. Metot adındaki `get` ve `set` atıldı, kalan sözcüğün ilk harfi küçültüldü.
- `isYetiskin` metodu, `yetiskin` adlı salt okunur bir özellik oldu. Sınıfta `yetiskin` adlı bir alan yok; özellik tamamen bir metottan türedi.
- `class` adlı bir özellik de listelendi. Her Java nesnesinde bulunan `getClass()` metodu da adlandırma kuralına uyduğu için araç onu da özellik saydı.

Kuralın zayıf noktası budur: Bir özellik yalnızca metot adlarının birbirini tutmasıyla vardır. `getAdi` ve `setAd` yazarsanız derleyici hiçbir şey söylemez, ama araçlar iki ayrı yarım özellik görür. Java 16 ile kalıcı hale gelen kayıt sınıfları (`record`) bu kalıbı da kullanmaz: Oracle'ın belgesine göre her bileşen için bileşenle **aynı adı** taşıyan bir okuma metodu üretilir. `record Konum(int x, int y)` için `getX()` değil, `x()` yazılır.

## Python: `@property` ile alandan özelliğe

Python'da bir nesnenin verilerine nitelik (**attribute**) denir ve çoğu zaman doğrudan okunur, doğrudan yazılır: `salon.hedef = 24`. Bir niteliğe kural eklemek gerektiğinde yerleşik `property` kullanılır. Python belgesine göre `@property` dekoratörü bir metodu, aynı adı taşıyan bir niteliğin okuma metoduna (**getter**) dönüştürür; `@hedef.setter` ise yazma metodunu ekler:

```python
class Termostat:
    def __init__(self, hedef):
        self.hedef = hedef          # setter'dan geçer

    @property
    def hedef(self):
        return self._hedef

    @hedef.setter
    def hedef(self, deger):
        if not 5 <= deger <= 30:
            raise ValueError(f"Hedef 5 ile 30 arasında olmalı, {deger} verildi.")
        self._hedef = deger

    @property
    def fahrenheit(self):
        return self._hedef * 9 / 5 + 32


salon = Termostat(22)
salon.hedef = 24
print(salon.hedef, salon.fahrenheit)

try:
    salon.hedef = 80
except ValueError as hata:
    print("Reddedildi:", hata)

salon.fahrenheit = 100
```

```text
24 75.2
Reddedildi: Hedef 5 ile 30 arasında olmalı, 80 verildi.
Traceback (most recent call last):
  File "sicaklik.py", line 29, in <module>
    salon.fahrenheit = 100
    ^^^^^^^^^^^^^^^^
AttributeError: property 'fahrenheit' of 'Termostat' object has no setter
```

Bu çıktı Python 3.15.2 ile alındı; hata mesajının biçimi Python sürümüne göre değişebilir.

- `salon.hedef = 24` satırı bir atama gibi görünür, ama `@hedef.setter` ile işaretlenmiş metodu çalıştırır. Yapıcıdaki `self.hedef = hedef` satırı da aynı yoldan geçer; bu yüzden `Termostat(80)` da reddedilirdi.
- Değer, adı alt çizgiyle başlayan `_hedef` niteliğinde durur. Alt çizgi Python'da "buna dışarıdan dokunmayın" anlamına gelen bir **gelenektir**; dil bunu zorlamaz.
- `fahrenheit` yalnızca okuma metodu olan, hesaplanan bir özelliktir. Ona atama yapmak `AttributeError` verdi.

Python ile C# arasındaki asıl fark, bir veriyi sonradan özelliğe çevirmenin bedelindedir. Python'da `hedef` önce düz bir nitelik olarak yazılıp yıllar sonra `@property`'ye çevrilebilir; `salon.hedef = 24` yazan kodun hiçbir satırı değişmez. C#'ta ise `public` bir alanı sonradan özelliğe çevirmek, kaynak kodda aynı görünse de derlenmiş kodda bir değişkeni iki metotla değiştirmek demektir ve türü kullanan kodun yeniden derlenmesini gerektirir ([Özellik](../02-core-concepts/property#otomatik-ozellikler)). Bu yüzden iki dilin alışkanlığı farklıdır: Python'da düz nitelikle başlanır, C#'ta dışarıya açılan veri baştan özellik olarak yazılır.

::: tip Akılda tutun
Python'da `@property`, bir niteliği kullanan kodu değiştirmeden ona kural eklemenizi sağlar. C#'ta aynı esnekliği istiyorsanız veriyi baştan özellik olarak açarsınız, çünkü alandan özelliğe geçiş derlenmiş kodu bozar.
:::

## JavaScript: veri özelliği ve erişimci özelliği

JavaScript'te "property" sözcüğünün kapsamı çok daha geniştir: Bir nesnenin **her anahtarı** bir özelliktir. MDN'ye göre bir nesne özelliği ya veri özelliğidir (**data property**) ya da erişimci özelliği (**accessor property**); ikisi birden olamaz. Veri özelliği bir değer tutar. Erişimci özelliği ise değer tutmaz; okunduğunda bir `get` fonksiyonu, yazıldığında bir `set` fonksiyonu çalışır. ES2015 ile gelen `class` yazımında erişimciler `get` ve `set` sözcükleriyle tanımlanır:

```javascript
class Termostat {
  constructor(oda) {
    this.oda = oda
    this._hedef = 20
  }

  get hedef() {
    return this._hedef
  }

  set hedef(deger) {
    if (deger < 5 || deger > 30) throw new RangeError(`Hedef 5 ile 30 arasında olmalı, ${deger} verildi.`)
    this._hedef = deger
  }
}

const salon = new Termostat('Salon')
salon.hedef = 24
console.log(salon.hedef)

console.log(Object.getOwnPropertyDescriptor(salon, 'oda'))
console.log(Object.getOwnPropertyDescriptor(salon, 'hedef'))
console.log(Object.getOwnPropertyDescriptor(Termostat.prototype, 'hedef'))
console.log(Object.keys(salon))
```

```text
24
{
  value: 'Salon',
  writable: true,
  enumerable: true,
  configurable: true
}
undefined
{
  get: [Function: get hedef],
  set: [Function: set hedef],
  enumerable: false,
  configurable: true
}
[ 'oda', '_hedef' ]
```

`Object.getOwnPropertyDescriptor`, bir özelliğin **tanımlayıcısını** (**property descriptor**), yani nasıl bir özellik olduğunu anlatan nesneyi verir:

- `oda` bir veri özelliğidir: `value` alanında değeri, `writable` alanında yazılabilir olduğu bilgisi var.
- `hedef`, `salon` nesnesinin **kendisinde** yoktur (`undefined`). MDN'nin açıkladığı gibi sınıflardaki erişimciler sınıfın `prototype` nesnesinde tanımlanır ve bütün örnekler tarafından paylaşılır. Tanımlayıcısında `value` yerine `get` ve `set` fonksiyonları vardır.
- `Object.keys` yalnızca `oda` ve `_hedef`'i listeledi. Sınıftaki erişimciler sayılabilir (`enumerable`) değildir.

`_hedef` ise Python'daki gibi yalnızca bir gelenektir: Herkes `salon._hedef = -500` yazabilir ve kural atlanır. JavaScript'te gerçek gizlilik `#` ile başlayan özel alanlarla sağlanır; bu konu [Sınıf alanları](./class-fields) sayfasında anlatılıyor.

## TypeScript: "class property" aslında bir alandır

TypeScript ve modern JavaScript kodunda "class property" denince çoğu zaman şu yazım kastedilir:

```typescript
class Nokta {
  x: number = 0
  y: number = 0
}

const nokta = new Nokta()
console.log(Object.keys(nokta))
console.log(Object.getOwnPropertyDescriptor(nokta, 'x'))
console.log(JSON.stringify(nokta))
```

```text
[ 'x', 'y' ]
{ value: 0, writable: true, enumerable: true, configurable: true }
{"x":0,"y":0}
```

Bu dosyayı Node.js 24 ile doğrudan `node nokta.ts` komutuyla çalıştırdık. Node.js, tür bilgilerini silip kalanını JavaScript olarak çalıştırır; tür denetimi yapmaz. Çıktı, `x` ve `y`'nin her nesnenin kendi üzerinde duran sıradan veri özellikleri olduğunu gösteriyor: arkalarında hiçbir erişimci çalışmıyor.

TypeScript el kitabı bu bildirimlere alan (**field**) der ve "alan bildirimi, sınıfta herkese açık, yazılabilir bir özellik oluşturur" diye tanımlar. Topluluk ve araçlar ise onlara çoğu zaman "class properties" der; bu yazımı eski ortamlar için çeviren Babel eklentisinin adı hala `@babel/plugin-transform-class-properties`'tir. C# gözüyle bakıldığında bu, bir özellik değil, `public` bir alandır. Sınıf alanlarının ayrıntıları, gizliliği ve başlatma sırası [Sınıf alanları](./class-fields) sayfasında anlatılıyor.

::: warning "Property" sözcüğünü bağlamından okuyun
Bir TypeScript geliştiricisi "bu sınıfa bir property ekle" dediğinde büyük olasılıkla bir alan ister. Bir C# geliştiricisi aynı cümleyle erişimcili bir üye ister. Bir kod incelemesinde ya da mülakatta bu sözcük geçtiğinde, kastedilenin düz bir veri mi yoksa arkasında kod çalışan bir üye mi olduğunu netleştirin.
:::

## C# sınıfında üç tür özellik

C#'a dönelim. Sınıfı tasarlayan kişinin gözünden bir özellik, okunduğunda verdiği değeri üç farklı yoldan bulabilir:

- **Saklanan özellik** (**stored property**): Değer bir destek alanında durur, okuma onu verir. Otomatik özellikler böyledir.
- **Hesaplanan özellik** (**computed property**): Kendi alanı yoktur; her okunduğunda değeri başka verilerden yeniden hesaplanır.
- **Tembel özellik** (**lazy property**): İlk okunduğunda hesaplanır, sonuç bir alanda saklanır, sonraki okumalar saklanan sonucu verir.

Üçünü aynı sınıfta yan yana görelim. Her hesap metodu kaç kez çalıştığını sayıyor:

```csharp
var belge = new Belge("Sınıf bir kalıptır. Nesne o kalıptan üretilir.");

Console.WriteLine($"Kelime: {belge.KelimeSayisi}, özet: {belge.Ozet}");
Console.WriteLine($"Kelime: {belge.KelimeSayisi}, özet: {belge.Ozet}");

belge.Metin = "Özellik dışarıdan alan gibi görünür.";
Console.WriteLine($"Kelime: {belge.KelimeSayisi}, özet: {belge.Ozet}");

Console.WriteLine($"Sayma {belge.SaymaSayisi} kez, özetleme {belge.OzetlemeSayisi} kez çalıştı.");

class Belge(string metin)
{
    public string Metin { get; set; } = metin;

    public int KelimeSayisi => Say();

    public string Ozet => field ??= OzetCikar();

    public int SaymaSayisi { get; private set; }
    public int OzetlemeSayisi { get; private set; }

    private int Say()
    {
        SaymaSayisi++;
        return Metin.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;
    }

    private string OzetCikar()
    {
        OzetlemeSayisi++;
        return Metin[..Metin.IndexOf(' ')] + "...";
    }
}
```

```text
Kelime: 7, özet: Sınıf...
Kelime: 7, özet: Sınıf...
Kelime: 5, özet: Sınıf...
Sayma 3 kez, özetleme 1 kez çalıştı.
```

- **`Metin` saklanan bir özelliktir.** Değeri derleyicinin ürettiği destek alanında durur; okumak hiçbir hesap gerektirmez.
- **`KelimeSayisi` hesaplanan bir özelliktir.** Üç okumada `Say()` üç kez çalıştı. Bedeli budur; karşılığında sonuç her zaman günceldir: Metin değişince kelime sayısı hemen 5 oldu.
- **`Ozet` tembel bir özelliktir.** `field ??= OzetCikar()` ifadesi iki aracı birleştirir: C# 14 ile gelen `field` sözcüğü özelliğin gizli destek alanını gösterir, C# 8 ile gelen `??=` operatörü ise "sol taraf `null` ise sağ tarafı hesapla ve ata" demektir. İlk okumada alan `null` olduğu için özet hesaplandı ve saklandı; sonraki okumalar saklananı verdi. Üç okumada `OzetCikar()` yalnızca bir kez çalıştı.

Son satırdaki çıktı tembel özelliğin tuzağını da gösteriyor: Metin "Özellik dışarıdan alan gibi görünür." olduğu halde özet hala "Sınıf..." Tembel özellik sonucu bir kez hesaplayıp sakladığı için, hesabın dayandığı veri değiştiğinde **bayat** (**stale**) kalır.

<OopClassPropertiesStorageDiagram />

Hangisini seçeceğinize üç soruyla karar verebilirsiniz:

| Soru | Cevap evetse | Örnek |
| --- | --- | --- |
| Değer nesnenin kendi verisi mi, başka verilerden çıkarılamıyor mu? | Saklanan | `Metin`, `Ad`, `Kontenjan` |
| Başka verilerden ucuzca hesaplanabiliyor mu? | Hesaplanan | `KelimeSayisi`, `BosYer` |
| Hesap pahalı, girdileri değişmiyor ve sonuç belki hiç gerekmeyecek mi? | Tembel | `Ozet`, bir rapor, bir veritabanı sorgusu |

Hesaplanabilen bir bilgiyi ayrıca saklamamanın neden önemli olduğu [Durum](../02-core-concepts/state) konusunda anlatıldı: İki kopya zamanla birbirini tutmaz hale gelir. Hesaplanan özellik bu riski hiç doğurmaz.

::: warning Tembel özelliğin girdisi değişmemeli
Tembel bir özellik, hesabın dayandığı veriler nesnenin ömrü boyunca değişmiyorsa güvenlidir. Yukarıdaki `Belge`'de `Metin`'in `set` erişimcisi olduğu için özet bayatladı. Ya `Metin`'i `{ get; }` yapıp değişmez kılın ya da `Metin` her değiştiğinde saklanan özeti silin. Girdisi sık değişen bir değeri tembel yapmak, hızlı ama yanlış bir özellik yazmak demektir.
:::

### `Lazy<T>` ile tembel başlatma

`field ??= ...` kısa ve okunurdur, ama tek bir iş parçacığı (**thread**) için yazılmıştır. `??=` tek bir bölünmez işlem değildir; iki iş parçacığı aynı anda ilk okumayı yaparsa hesap iki kez çalışabilir. Microsoft'un belgesi tembel başlatma (**lazy initialization**) için kendi kodunuzu yazmak yerine `Lazy<T>` türünü önerir ve varsayılan olarak iş parçacığı güvenli olduğunu belirtir: Değeri ilk isteyen iş parçacığı hesaplar, ötekiler aynı sonucu kullanır. Belgenin önerdiği kalıp, destek alanını `Lazy<T>` yapıp özelliğin `get`'inde `.Value` döndürmektir:

```csharp
var musteri = new Musteri("M-17");
Console.WriteLine("Müşteri oluşturuldu.");
Console.WriteLine($"Sipariş sayısı: {musteri.Siparisler.Count}");
Console.WriteLine($"Sipariş sayısı: {musteri.Siparisler.Count}");

class Musteri(string kod)
{
    private readonly Lazy<IReadOnlyList<string>> _siparisler = new(() => SiparisleriYukle(kod));

    public IReadOnlyList<string> Siparisler => _siparisler.Value;

    private static IReadOnlyList<string> SiparisleriYukle(string kod)
    {
        Console.WriteLine($"{kod} için siparişler yükleniyor...");
        return ["S-101", "S-102", "S-103"];
    }
}
```

```text
Müşteri oluşturuldu.
M-17 için siparişler yükleniyor...
Sipariş sayısı: 3
Sipariş sayısı: 3
```

Müşteri nesnesi oluşturulurken siparişler yüklenmedi; yükleme, `Siparisler` ilk okunduğunda bir kez yapıldı. Gerçek bir uygulamada `SiparisleriYukle` bir veritabanı sorgusu olurdu ve müşterinin siparişlerine hiç bakılmayan ekranlarda bu sorgu hiç çalışmazdı. Belgeye göre `Lazy<T>`, bir değer fonksiyonuyla oluşturulduğunda ilk denemede oluşan istisnayı da saklar ve sonraki her okumada aynı istisnayı fırlatır. Yüklemesi geçici olarak başarısız olabilecek değerler için bu davranışı bilmek gerekir.

## Birbirine bağlı özellikleri doğrulamak

[Özellik](../02-core-concepts/property) konusunda her `set` erişimcisinin kendi değerini doğrulayabildiğini gördünüz. Zorluk, iki özelliğin birbirini sınırladığı durumda başlar. Bir izin talebinin başlangıcı bitişinden sonra olamaz. Bu kuralı iki ayrı `set`'e yazalım ve izni temmuzdan ağustosa taşımaya çalışalım:

```csharp
var izin = new Izin(new DateOnly(2026, 7, 1), new DateOnly(2026, 7, 5));

try
{
    izin.Baslangic = new DateOnly(2026, 8, 1);
    izin.Bitis = new DateOnly(2026, 8, 5);
}
catch (ArgumentException hata)
{
    Console.WriteLine($"Reddedildi: {hata.Message}");
}
Console.WriteLine($"{izin.Baslangic} - {izin.Bitis}");

class Izin(DateOnly baslangic, DateOnly bitis)
{
    private DateOnly _baslangic = baslangic;
    private DateOnly _bitis = bitis;

    public DateOnly Baslangic
    {
        get => _baslangic;
        set => _baslangic = value <= _bitis
            ? value
            : throw new ArgumentException($"Başlangıç ({value}) bitişten ({_bitis}) sonra olamaz.");
    }

    public DateOnly Bitis
    {
        get => _bitis;
        set => _bitis = value >= _baslangic
            ? value
            : throw new ArgumentException($"Bitiş ({value}) başlangıçtan ({_baslangic}) önce olamaz.");
    }
}
```

```text
Reddedildi: Başlangıç (1.08.2026) bitişten (5.07.2026) sonra olamaz.
1.07.2026 - 5.07.2026
```

Tarih biçimi, programın Türkçe bölge ayarıyla çalışmasından gelir. İstenen sonuç (1 – 5 Ağustos) tamamen geçerliydi, ama ona giden yolun ortasında nesne bir an için geçersiz bir durumdan geçmek zorundaydı: Başlangıç 1 Ağustos, bitiş hala 5 Temmuz. İlk `set` bu ara durumu reddetti. Atamaları ters sırayla yazsaydınız (önce bitiş, sonra başlangıç) çalışırdı. Bir sınıfın doğru kullanımı atama sırasını bilmeyi gerektiriyorsa, o sınıf kullanana tuzak kurar.

.NET'in tasarım kılavuzu bu durumu doğrudan ele alır: Özelliklerin, nesneyi geçici olarak geçersiz bir duruma soksa bile **her sırayla** atanabilmesini ister. Birbirine bağlı özelliklerden doğan hatanın, özellikler gerçekten birlikte kullanılana kadar ertelenmesini önerir. Bu, ayarları tek tek verilen bileşenler için iyi bir yoldur. Bir iş kuralını her an koruması gereken nesnelerde ise ikinci bir yol daha güvenlidir: Birbirine bağlı değerleri **tek bir metotla, birlikte** değiştirmek.

```csharp
var izin = new Izin(new DateOnly(2026, 7, 1), new DateOnly(2026, 7, 5));
izin.Tasi(new DateOnly(2026, 8, 1), new DateOnly(2026, 8, 5));
Console.WriteLine($"{izin.Baslangic} - {izin.Bitis}, {izin.GunSayisi} gün");

class Izin
{
    public DateOnly Baslangic { get; private set; }
    public DateOnly Bitis { get; private set; }
    public int GunSayisi => Bitis.DayNumber - Baslangic.DayNumber + 1;

    public Izin(DateOnly baslangic, DateOnly bitis) => Tasi(baslangic, bitis);

    public void Tasi(DateOnly baslangic, DateOnly bitis)
    {
        if (bitis < baslangic)
            throw new ArgumentException($"Bitiş ({bitis}) başlangıçtan ({baslangic}) önce olamaz.");
        Baslangic = baslangic;
        Bitis = bitis;
    }
}
```

```text
1.08.2026 - 5.08.2026, 5 gün
```

İki özellik artık dışarıdan yalnızca okunabilir (`private set`). Değiştirmenin tek yolu `Tasi` metodudur; metot iki yeni değeri birlikte alır, kuralı bir kez denetler ve ikisini birden atar. Ara durum hiçbir zaman dışarıdan görünmez. Yapıcı da aynı metodu çağırdığı için kural tek bir yerde yazılıdır. Bu, [Sınıf](../02-core-concepts/class#sınıf-degismezi-sınıfın-her-zaman-korudugu-kural) konusundaki sınıf değişmezinin özelliklere uygulanmış halidir.

::: tip Akılda tutun
Tek başına anlamlı olan bir değeri `set` ile doğrulayın. Başka bir özellikle birlikte anlam kazanan değerleri ise ayrı ayrı `set` ile değil, hepsini birlikte alan bir metotla değiştirin.
:::

## Dizinleyiciler: parametre alan özellikler

Bazı nesneler tek bir değer değil, bir değerler kümesi sunar: bir karnedeki notlar, bir takvimdeki günler. Bu kümenin bir elemanına `karne["Fizik"]` gibi köşeli parantezle ulaşmayı sağlayan üyeye dizinleyici (**indexer**) denir. Microsoft'un belgesi dizinleyiciyi "erişimcileri parametre alan özellik" olarak tanımlar; .NET tasarım kılavuzu ise onlara dizinli özellik (**indexed property**) der. Dizinleyicinin nasıl yazıldığı [Sınıf üyeleri](./class-members) sayfasında gösteriliyor. Burada derleyicinin onu gerçekten bir özellik olarak ürettiğini görelim:

```csharp
using System.Reflection;

var karne = new Karne();
karne["Matematik"] = 85;
karne["Fizik"] = 72;
Console.WriteLine($"Matematik: {karne["Matematik"]}, ortalama: {karne.Ortalama}");

foreach (PropertyInfo ozellik in typeof(Karne).GetProperties())
{
    var parametreler = ozellik.GetIndexParameters().Select(p => $"{p.ParameterType.Name} {p.Name}");
    Console.WriteLine($"{ozellik.Name} [{string.Join(", ", parametreler)}]: {ozellik.GetMethod?.Name}, {ozellik.SetMethod?.Name ?? "-"}");
}

Console.WriteLine(karne["Kimya"]);

class Karne
{
    private readonly Dictionary<string, int> _notlar = [];

    public int this[string ders]
    {
        get => _notlar.TryGetValue(ders, out var not)
            ? not
            : throw new KeyNotFoundException($"'{ders}' dersi karnede yok.");
        set
        {
            ArgumentOutOfRangeException.ThrowIfNegative(value);
            ArgumentOutOfRangeException.ThrowIfGreaterThan(value, 100);
            _notlar[ders] = value;
        }
    }

    public double Ortalama => _notlar.Count == 0 ? 0 : _notlar.Values.Average();
}
```

```text
Matematik: 85, ortalama: 78,5
Item [String ders]: get_Item, set_Item
Ortalama []: get_Ortalama, -
Unhandled exception. System.Collections.Generic.KeyNotFoundException: 'Kimya' dersi karnede yok.
   at Karne.get_Item(String ders) in ...
   at Program.<Main>$(String[] args) in ...
```

Yansıma iki özellik listeledi. `Ortalama` parametresiz, sıradan bir özelliktir. `this[string ders]` ise `Item` adlı bir özellik olarak derlendi; `GetIndexParameters()` onun `String ders` parametresini gösterdi ve erişimcileri `get_Item` ile `set_Item` oldu. Yani `karne["Fizik"] = 72` yazdığınızda aslında `set_Item("Fizik", 72)` çağrılır. Kılavuza göre C#'ta dizinleyicilerin adı varsayılan olarak `Item`'dır ve `[IndexerName]` niteliğiyle değiştirilebilir.

<OopClassPropertiesIndexerDiagram />

Son satır, karnede olmayan bir dersi istedi ve `get` erişimcisi `KeyNotFoundException` fırlattı. [Özellik](../02-core-concepts/property) konusunda `get` erişimcisinden istisna fırlatmaktan kaçınmanız gerektiğini gördünüz. Kılavuz dizinleyicileri bu kuralın dışında tutar: Bir dizinleyicinin argümanını doğrulayıp istisna fırlatması beklenen bir davranıştır. `Dictionary<TKey, TValue>` da olmayan bir anahtar için aynı istisnayı fırlatır.

Kılavuzun dizinleyiciler için koyduğu kurallar kısadır ve hepsi "dizinleyici bir koleksiyona erişimdir" fikrinden çıkar:

- **Dizinleyiciyi yalnızca mantıksal bir koleksiyona erişim için yazın.** `string` bir karakter koleksiyonu olduğu için `metin[0]` doğaldır. Bir koleksiyon olmayan şeye dizinleyici eklemek, okuyanı yanıltır.
- **Birden fazla parametreli dizinleyicilerden kaçının.** Tasarım birden çok parametre gerektiriyorsa, büyük olasılıkla bir koleksiyona değil bir işleme erişiyorsunuzdur; `Get` ile başlayan bir metot daha açıktır.
- **Parametre türünü sade tutun.** Kılavuz `int`, `long`, `string`, `object` ya da bir `enum` dışındaki parametre türlerinden kaçınmayı önerir.
- **Aynı işi yapan hem bir dizinleyici hem bir metot sunmayın.** İki yol, okuyana "aralarında bir fark var mı?" diye sordurur.

## Sınıf hangi veriyi dışarıya açmalı?

Sınıfa eklediğiniz her `public` özellik bir sözdür: Sınıfı kullanan kod o özelliğe güvenmeye başlar ve onu sonradan kaldırmak ya da anlamını değiştirmek o kodu bozar. Bu yüzden "bu bilgiyi dışarıya açmalı mıyım?" sorusu, "nasıl açmalıyım?" sorusundan önce gelir. [Nesne](../02-core-concepts/object#veri-torbası-mı-nesne-mi) konusunda bütün verisini açan bir veri torbası ile kuralını koruyan bir nesneyi karşılaştırdınız. Bir özellik eklemeden önce şu soruları sırayla sorun:

1. **Dışarıda bu bilgiye gerçekten ihtiyaç duyan biri var mı?** Yoksa veri `private` bir alanda kalsın. Hiç açılmayan bir veriyi sonradan değiştirmek, açılmış bir veriyi değiştirmekten her zaman ucuzdur.
2. **Değeri kim, ne zaman değiştirebilmeli?** Cevaba göre `{ get; }`, `init`, `private set` ya da `set` seçilir. Seçimin ayrıntısı [Özellik](../02-core-concepts/property#kimin-yazabilecegini-secmek) konusunda anlatıldı; varsayılanınız en kısıtlı seçenek olsun.
3. **Değer başka verilerden türetilebiliyor mu?** Öyleyse saklamayın, hesaplanan özellik yazın.
4. **Değer bir koleksiyon mu?** Listenin kendisini değil, salt okunur bir görünümünü verin. Bunun neden gerektiği [Alan](../02-core-concepts/field#readonly-degismezlik-demek-degildir) konusunda gösterildi.
5. **Dışarıdaki kod bu değeri okuyup buna göre başka bir değeri mi değiştirecek?** Öyleyse kararı sınıfın içine taşıyan bir metot yazın. Kodun nesneye veri sorup kararı kendisi vermesi yerine nesneye ne yapacağını söylemesi, [Davranış](../02-core-concepts/behavior#sorma-soyle) konusundaki "sorma, söyle" ilkesidir.

::: warning Her alana bir getter ve bir setter
Java'dan gelen yaygın bir alışkanlık, her `private` alan için düzenleyiciye bir okuma ve bir yazma metodu ürettirmektir. C#'ta bunun karşılığı her veriyi `{ get; set; }` ile açmaktır. Sonuç, alanları gizli görünen ama herkesin her değeri değiştirebildiği bir sınıftır; gizlilik yalnızca kağıt üzerinde kalır. Bir özelliğe `set` eklemeyi, onu dışarıdan doğrudan değiştirmenin gerçekten anlamlı olduğu durumlara saklayın. Değişikliklerin çoğu, iş dilinde adı olan metotlarla yapılmalıdır: `hesap.Bakiye = ...` değil, `hesap.ParaYatir(...)`.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| özellik | property | Nesnenin dışarıdan okunabilen bilgisi; C#'ta `get` ve `set` erişimcileri olan üye. |
| JavaBeans adlandırma kuralı | JavaBeans naming convention | Java'da `getX`, `setX` ve `isX` metotlarından özellik çıkaran kural. |
| dekoratör | decorator | Python'da bir fonksiyonun davranışını değiştiren `@ad` yazımı. |
| veri özelliği | data property | JavaScript'te bir değer tutan özellik. |
| erişimci özelliği | accessor property | JavaScript'te okunduğunda `get`, yazıldığında `set` fonksiyonu çalışan özellik. |
| özellik tanımlayıcısı | property descriptor | JavaScript'te bir özelliğin türünü ve niteliklerini anlatan nesne. |
| saklanan özellik | stored property | Değeri bir destek alanında duran özellik. |
| hesaplanan özellik | computed property | Alanı olmayan, her okunduğunda yeniden hesaplanan özellik. |
| tembel özellik | lazy property | İlk okunduğunda hesaplanıp sonucu saklanan özellik. |
| tembel başlatma | lazy initialization | Bir değerin oluşturulmasını ilk kullanılacağı ana ertelemek. |
| bayat değer | stale value | Dayandığı veri değiştiği halde güncellenmemiş, saklanmış sonuç. |
| dizinleyici | indexer | `nesne[anahtar]` yazımıyla erişilen, parametre alan özellik. |
| dizinli özellik | indexed property | .NET tasarım kılavuzunun dizinleyicilere verdiği ad. |

## Özet

::: tip Özet
- "Özellik" sözcüğü dillere göre değişir: C#'ta erişimcili bir dil öğesi, Java'da `get`/`set` adlandırma kuralı, Python'da `@property`, JavaScript'te nesnenin her anahtarı, TypeScript'te çoğu zaman bir sınıf alanıdır.
- Java'da özellikleri derleyici değil, metot adlarına bakan araçlar (`Introspector`) bulur. Java 16'nın kayıt sınıfları `getX()` değil `x()` üretir.
- Python'da düz bir nitelik, onu kullanan kodu değiştirmeden `@property`'ye çevrilebilir. C#'ta alandan özelliğe geçiş derlenmiş kodu bozar; bu yüzden dışarıya açılan veri baştan özellik olur.
- C# sınıfında bir özellik değerini saklayabilir, her okumada hesaplayabilir ya da ilk okumada hesaplayıp saklayabilir. Tembel özellik, girdisi değişirse bayatlar.
- Birden çok iş parçacığının okuyabileceği tembel değerler için `field ??=` yerine `Lazy<T>` kullanın; varsayılan olarak iş parçacığı güvenlidir.
- Birbirine bağlı özellikleri ayrı `set`'lerle doğrulamak atama sırasına bağımlılık yaratır. Onları birlikte alan bir metotla değiştirin.
- Dizinleyici, `Item` adıyla derlenen ve parametre alan bir özelliktir; yalnızca mantıksal bir koleksiyona erişim için yazılır.
- Bir veriyi dışarıya açmadan önce gerçekten gerekip gerekmediğini, kimin değiştirebileceğini ve bir metodun daha uygun olup olmadığını sorun.
:::

## Kaynaklar

- [Microsoft Learn: Indexers (C# Programming Guide)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/indexers/)
- [Microsoft Learn: Property Design (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/property)
- [Microsoft Learn: Lazy Initialization](https://learn.microsoft.com/en-us/dotnet/framework/performance/lazy-initialization)
- [Microsoft Learn: The field contextual keyword](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/field)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Oracle: The Java Tutorials, JavaBeans Properties](https://docs.oracle.com/javase/tutorial/javabeans/writing/properties.html)
- [Oracle: Java SE 21 API, Introspector](https://docs.oracle.com/en/java/javase/21/docs/api/java.desktop/java/beans/Introspector.html)
- [Oracle: Java SE 21 Language Guide, Record Classes](https://docs.oracle.com/en/java/javase/21/language/records.html)
- [InfoQ: Java 16 Released](https://www.infoq.com/news/2021/03/java16-released)
- [Python: Built-in Functions, property](https://docs.python.org/3/library/functions.html#property)
- [MDN: get](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/get)
- [TypeScript Handbook: Classes](https://www.typescriptlang.org/docs/handbook/2/classes.html)
- [Babel: @babel/plugin-transform-class-properties](https://babeljs.io/docs/babel-plugin-transform-class-properties)
- [Node.js: Modules, TypeScript](https://nodejs.org/api/typescript.html)
