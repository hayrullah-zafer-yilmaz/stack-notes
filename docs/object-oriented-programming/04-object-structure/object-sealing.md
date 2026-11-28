---
title: Nesne mühürleme (Object Sealing)
description: Nesnenin özellik kümesini sabitlemek; yazım hatasının sessizce yeni özellik olması, JavaScript'te Object.preventExtensions, Object.seal ve Object.freeze ile üç kilit düzeyi, katı modda hata mesajları, mühürlü diziler, kurucuda mühürleme, hata yerine false döndüren Reflect metotları, bilinmeyen özelliği okumayı yakalayan Proxy, Python'da __setattr__ ile mühürleme, C#'ta sabit nesne şekli ve mühürlü sınıftan farkı.
---

# Nesne mühürleme (Object Sealing)

Bir nesneyi mühürlemek (**seal**), onun özellik kümesini sabitlemektir: Yeni özellik eklenemez, var olan özellikler silinemez, ama değerleri değişmeye devam eder. Mühürleme, [dondurmanın](./object-freezing) bir adım hafif halidir; nesnenin verisini değil şeklini kilitler. JavaScript'te bu kilidin üç düzeyi vardır ve her biri ayrı bir fonksiyonla uygulanır.

Bir nesnenin hangi özelliklere sahip olduğuna nesnenin şekli (**shape**) dendiğini ve C#'ta bu şeklin derleme anında sabitlendiğini [Örnek özellikleri](../03-class-structure/instance-properties#c-ta-nesnenin-sekli-sabittir) sayfasında gördünüz. Bu sayfa, şekli çalışma anında değişebilen dillerde aynı güvenceyi nesne başına nasıl kazanacağınızı anlatır.

::: info Bu konuda
- Sorun: yazım hatası sessizce yeni bir özellik olur
- Üç kilit düzeyi: `preventExtensions`, `seal`, `freeze`
- Katı modda ve gevşek modda mühürlü nesne
- Mühürlü diziler
- Kurucuda mühürlemek ve alt sınıflar
- `Reflect` ile hata yerine `false`
- Okumayı da yakalamak: `Proxy`
- Python'da `__slots__` ve `__setattr__`
- C#'ta nesnenin şekli zaten sabittir; mühürlü nesne mühürlü sınıf değildir
:::

## Sorun: yazım hatası yeni bir özellik olur

JavaScript'te var olmayan bir özelliğe değer atamak, o özelliği oluşturur. Bu esneklik, bir yazım hatasını sessiz bir hataya çevirir. Gevşek modda, bir `.cjs` dosyasında:

```javascript
const kullanici = { ad: 'Ayşe', adres: 'İzmir' }

kullanici.adress = 'Ankara'
console.log(kullanici)
```

```text
{ ad: 'Ayşe', adres: 'İzmir', adress: 'Ankara' }
```

Kod adresi güncellediğini sandı, ama `adress` adında yeni bir özellik oluştu ve `adres` İzmir'de kaldı. Katı mod bile bunu yakalamaz, çünkü genişletilebilir bir nesneye özellik eklemek geçerli bir işlemdir. Nesne mühürlüyse durum değişir. Aynı kod, bu kez bir `.mjs` dosyasında ve mühürlü bir nesneyle:

```javascript
const kullanici = Object.seal({ ad: 'Ayşe', adres: 'İzmir' })

kullanici.adres = 'Ankara'
console.log(kullanici)
kullanici.adress = 'Bursa'
```

```text
{ ad: 'Ayşe', adres: 'Ankara' }
TypeError: Cannot add property adress, object is not extensible
```

Doğru yazılan `adres` güncellendi; mühür değerlere dokunmaz. Yanlış yazılan `adress` ise bir `TypeError` ile durdu. Hata, yazım hatasının yapıldığı satırda ortaya çıktı.

<OopObjectSealingTypoDiagram />

## Üç kilit düzeyi

JavaScript bir nesnenin şeklini ve verisini üç düzeyde kilitler. Aşağıdaki program her düzeyde dört işlemi dener: yeni özellik eklemek, bir özelliği silmek, bir değeri değiştirmek ve bir özelliğin tanımlayıcısını yeniden yapılandırmak. İşlemler `Reflect` metotlarıyla yapıldığı için hata fırlatılmaz, başarı `true` ya da `false` olarak döner; `Reflect`'e aşağıda ayrıca bakacağız.

```javascript
const duzeyler = {
  kilitsiz: (nesne) => nesne,
  preventExtensions: Object.preventExtensions,
  seal: Object.seal,
  freeze: Object.freeze,
}

const isaret = (basarili) => (basarili ? '✓' : '✗')

console.log('düzey              ekle sil değiştir yapılandır | isExtensible isSealed isFrozen')
for (const [ad, kilitle] of Object.entries(duzeyler)) {
  const nesne = kilitle({ a: 1, b: 2, c: 3 })
  const ekle = Reflect.set(nesne, 'yeni', 1)
  const sil = Reflect.deleteProperty(nesne, 'a')
  const degistir = Reflect.set(nesne, 'b', 20)
  const yapilandir = Reflect.defineProperty(nesne, 'c', { enumerable: false })
  console.log(
    ad.padEnd(18),
    isaret(ekle).padEnd(4), isaret(sil).padEnd(3), isaret(degistir).padEnd(8), isaret(yapilandir).padEnd(10), '|',
    String(Object.isExtensible(nesne)).padEnd(12), String(Object.isSealed(nesne)).padEnd(8), Object.isFrozen(nesne),
  )
}
```

```text
düzey              ekle sil değiştir yapılandır | isExtensible isSealed isFrozen
kilitsiz           ✓    ✓   ✓        ✓          | true         false    false
preventExtensions  ✗    ✓   ✓        ✓          | false        false    false
seal               ✗    ✗   ✓        ✗          | false        true     false
freeze             ✗    ✗   ✗        ✗          | false        true     true
```

Tablo, her düzeyin bir öncekine ne eklediğini gösteriyor:

| Düzey | Ekleme | Silme | Değer değiştirme | Yeniden yapılandırma | Denetleyen fonksiyon |
| --- | --- | --- | --- | --- | --- |
| `Object.preventExtensions` (genişletmeyi engellemek) | Yasak | Serbest | Serbest | Serbest | `Object.isExtensible` `false` |
| `Object.seal` (mühürlemek) | Yasak | Yasak | Serbest | Yasak | `Object.isSealed` `true` |
| `Object.freeze` (dondurmak) | Yasak | Yasak | Yasak | Yasak | `Object.isFrozen` `true` |

- **`Object.preventExtensions`** yalnızca eklemeyi engeller. MDN'ye göre genişletilemez bir nesnenin özellikleri genel olarak silinebilir ve bir nesne genişletilemez yapıldıktan sonra yeniden genişletilebilir hale getirilemez.
- **`Object.seal`**, MDN'nin tanımıyla nesnenin genişletilmesini engeller ve var olan özellikleri yapılandırılamaz (`configurable: false`) yapar. Mühürlü bir nesnenin özellik kümesi sabittir: ekleme, silme ve bayrak değiştirme yasaktır, ama yazılabilir özelliklerin değerleri değişebilir.
- **`Object.freeze`** buna `writable: false`'u ekler. Ayrıntıları [Nesne dondurma](./object-freezing) sayfasında.

Düzeyler iç içedir: Her donmuş nesne mühürlüdür, her mühürlü nesne genişletilemezdir. Bunun tersi her zaman doğru değildir; ama hiç özelliği olmayan bir nesnede düzeyler çakışır. MDN'nin dediği gibi boş bir nesne genişletilemez yapıldığında kendiliğinden mühürlüdür, aynı anda donmuştur da:

```javascript
console.log(Object.isSealed(Object.seal({})), Object.isFrozen(Object.seal({})))

const ayar = Object.seal({ dil: 'tr' })
Object.prototype.tema = 'koyu'
console.log(ayar.tema, Object.hasOwn(ayar, 'tema'))
delete Object.prototype.tema
```

```text
true true
koyu false
```

İkinci kısım önemli bir sınırı gösteriyor: Mühür yalnızca nesnenin kendi özelliklerini kapsar. MDN'ye göre `Object.preventExtensions` yalnızca kendi özelliklerinin eklenmesini engeller; prototipe hala özellik eklenebilir ve mühürlü nesne onu kalıtılmış bir özellik olarak görür. `Object.hasOwn` (ES2022) `tema`'nın nesnenin kendisine ait olmadığını doğruladı. Prototip zinciri [Prototip tabanlı programlama](../01-introduction/prototype-based-programming#javascript-te-object-create-ve-prototip-zinciri) sayfasında anlatıldı.

<OopObjectSealingLevelsDiagram />

::: tip Akılda tutun
`preventExtensions` ekleme kapısını, `seal` ayrıca silme ve yapılandırma kapısını, `freeze` ayrıca değer kapısını kapatır. Şekli sabit, verisi değişen bir nesne istiyorsanız doğru araç `Object.seal`'dır.
:::

## Katı modda ve gevşek modda mühürlü nesne

Mühürlü bir nesnede yasak işlemler, donmuş nesnedeki gibi gevşek modda sessizce yok sayılır, katı modda `TypeError` fırlatır. Aşağıdaki program üç işlemin sonucunu ya da hatasını yazar:

```javascript
const urun = Object.seal({ ad: 'Kalem', fiyat: 10 })
const dene = (islem) => {
  try { console.log('sonuç:', islem()) } catch (hata) { console.log(`${hata.name}: ${hata.message}`) }
}

dene(() => (urun.fiyat = 12))
dene(() => (urun.stok = 5))
dene(() => delete urun.ad)
console.log(urun)
```

Gevşek modda, bir `.cjs` dosyasında:

```text
sonuç: 12
sonuç: 5
sonuç: false
{ ad: 'Kalem', fiyat: 12 }
```

Katı modda, bir `.mjs` dosyasında:

```text
sonuç: 12
TypeError: Cannot add property stok, object is not extensible
TypeError: Cannot delete property 'ad' of #<Object>
{ ad: 'Kalem', fiyat: 12 }
```

Fiyat iki modda da 12 oldu; mühür değerlere karışmaz. Gevşek modda `urun.stok = 5` ifadesi 5 döndürdü, ama `stok` hiç eklenmedi; `delete` yalnızca `false` döndürdü. Katı modda ekleme ve silme kendi mesajlarıyla birer `TypeError` fırlattı. `delete`'in gevşek modda `false` dönüp katı modda neden hata verdiği [Katı mod](../../javascript/02-basic-syntax/strict-mode#delete-ile-silinemeyen-ozellik) sayfasında anlatıldı. Mühürlemenin size yazım hatası yakalatabilmesi için kodunuz katı modda çalışmalıdır.

## Mühürlü diziler

Bir diziyi mühürlemek, uzunluğunu sabitler. Var olan elemanlar değişebilir, yeni eleman eklenemez, eleman silinemez:

```javascript
const puanlar = Object.seal([70, 85, 90])
const dene = (islem) => {
  try { islem() } catch (hata) { console.log(`${hata.name}: ${hata.message}`) }
}

puanlar[0] = 75
puanlar.sort((a, b) => b - a)
console.log(puanlar)

dene(() => puanlar.push(100))
dene(() => puanlar.pop())
dene(() => { puanlar.length = 0 })
console.log(puanlar)
```

```text
[ 90, 85, 75 ]
TypeError: Cannot add property 3, object is not extensible
TypeError: Cannot delete property '2' of [object Array]
TypeError: Cannot delete property '2' of [object Array]
[ 90, 85, 75 ]
```

Sıfırıncı elemana yazmak ve `sort` ile elemanların yerini değiştirmek çalıştı; ikisi de yalnızca var olan indekslerin değerini değiştirir. `push` 3 numaralı yeni bir özellik eklemeye çalıştı. `pop` ve `length = 0` ise son elemanı silmeye çalıştı ve aynı mesajı aldı. Mühürlü dizi, sabit boyutlu bir tablo ya da her zaman üç elemanlı bir koordinat gibi uzunluğu anlam taşıyan veriler için uygundur.

## Kurucuda mühürlemek ve alt sınıflar

Bir sınıfın bütün nesnelerinin mühürlü doğması için yapıcıda `Object.seal(this)` çağrılabilir. Dondurmadaki sorun burada da vardır: Türetilmiş sınıfın alanları `super()` döndükten sonra eklendiği için, tabandaki yapıcı nesneyi mühürlerse alt sınıf alan ekleyemez. Çözüm de aynıdır ve [Nesne dondurma](./object-freezing#kurucuda-object-freeze-this-ve-alt-sınıflar) sayfasında anlatıldı: `new.target` ile yalnızca zincirin sonundaki sınıf mühürler. Aşağıdaki dosya `.mjs` uzantılıdır, yani katı modda çalışır:

```javascript
class Kullanici {
  ad
  adres

  constructor(ad, adres) {
    this.ad = ad
    this.adres = adres
    if (new.target === Kullanici) Object.seal(this)
  }
}

class Yonetici extends Kullanici {
  yetkiler = []
}

const ayse = new Kullanici('Ayşe', 'İzmir')
ayse.adres = 'Ankara'
const mert = new Yonetici('Mert', 'Bursa')
mert.yetkiler.push('rapor')
console.log(ayse, mert, Object.isSealed(mert))
try {
  ayse.adress = 'Bursa'
} catch (hata) {
  console.log(`${hata.name}: ${hata.message}`)
}
```

```text
Kullanici { ad: 'Ayşe', adres: 'Ankara' } Yonetici { ad: 'Mert', adres: 'Bursa', yetkiler: [ 'rapor' ] } false
TypeError: Cannot add property adress, object is not extensible
```

`Kullanici` nesneleri mühürlü doğdu ve yazım hatası yakalandı. `Yonetici` kendi alanını ekleyebildi, ama `Object.isSealed(mert)` `false` döndü: Alt sınıf kendi yapıcısında aynı denetimi yapmadıkça nesneleri mühürsüz kalır. Sınıf alanlarını gövdede bildirmek (`ad`, `adres`) de iyi bir alışkanlıktır: Nesnenin şekli, mühürden önce tek bir yerde belli olur.

## `Reflect` ile hata yerine `false`

`Object.preventExtensions`, `Object.defineProperty` ve katı moddaki atama, başarısız olduklarında hata fırlatır. ES2015 ile gelen `Reflect` nesnesinin aynı adlı metotları ise başarıyı bir mantıksal değer olarak döndürür. MDN, `Object.defineProperty` için bunu şöyle anlatır: İşlem başarısız olursa `Object.defineProperty` bir `TypeError` fırlatır, `Reflect.defineProperty` ise sonucu doğrudan döndürür.

```javascript
const ayar = { dil: 'tr' }
console.log(Reflect.preventExtensions(ayar))

console.log(Reflect.defineProperty(ayar, 'tema', { value: 'koyu' }))
console.log(Reflect.set(ayar, 'tema', 'koyu'))
console.log(Reflect.deleteProperty(ayar, 'dil'), ayar)

try {
  Object.defineProperty(ayar, 'tema', { value: 'koyu' })
} catch (hata) {
  console.log(`${hata.name}: ${hata.message}`)
}

console.log(Object.preventExtensions(42))
try {
  Reflect.preventExtensions(42)
} catch (hata) {
  console.log(`${hata.name}: ${hata.message}`)
}
```

```text
true
false
false
true {}
TypeError: Cannot define property tema, object is not extensible
42
TypeError: Reflect.preventExtensions called on non-object
```

- `Reflect.preventExtensions` başarıyı `true` olarak bildirdi. Sonraki iki ekleme girişimi `false` döndü, silme ise `true`: Genişletilemez bir nesneden özellik silinebilir.
- Aynı ekleme `Object.defineProperty` ile yapılınca `TypeError` fırlatıldı.
- Son iki satır bir farkı daha gösteriyor. MDN'ye göre ES2015'ten beri `Object.preventExtensions`, `Object.seal` ve `Object.freeze` nesne olmayan bir değeri hatasız olarak olduğu gibi döndürür, çünkü ilkel değerler zaten değişmezdir. `Reflect.preventExtensions` ise nesne olmayan değeri reddetti.

`Reflect` sürümleri, başarısızlığın beklenen bir durum olduğu ve `try`/`catch` yerine bir `if` ile ele alınmak istendiği kodda kullanışlıdır.

## Okumayı da yakalamak: `Proxy`

Mühür yazmayı denetler, okumayı denetlemez. Mühürlü bir nesnede `kullanici.adress` okumak hata vermez, `undefined` döndürür ve yazım hatası yine sessizce ilerler. Okumayı da denetlemek için ES2015 ile gelen `Proxy` kullanılabilir. MDN'nin tanımıyla `Proxy`, başka bir nesne için bir vekil oluşturur ve o nesnenin temel işlemlerini araya girip yeniden tanımlayabilir. Bu işlemleri yakalayan fonksiyonlara tuzak (**trap**) denir; `get` tuzağı özellik okumayı yakalar:

```javascript
function katiNesne(hedef) {
  return new Proxy(Object.seal(hedef), {
    get(nesne, anahtar, alici) {
      if (typeof anahtar === 'string' && !(anahtar in nesne)) {
        throw new ReferenceError(`Bilinmeyen özellik: ${anahtar}`)
      }
      return Reflect.get(nesne, anahtar, alici)
    },
  })
}

const duz = Object.seal({ ad: 'Ayşe', adres: 'İzmir' })
console.log(duz.adress)

const kullanici = katiNesne({ ad: 'Ayşe', adres: 'İzmir' })
console.log(kullanici.adres, kullanici.toString())
try {
  console.log(kullanici.adress)
} catch (hata) {
  console.log(`${hata.name}: ${hata.message}`)
}
```

```text
undefined
İzmir [object Object]
ReferenceError: Bilinmeyen özellik: adress
```

Mühürlü `duz` nesnesi yanlış adı `undefined` ile geçiştirdi. Vekil ise aynı okumayı bir `ReferenceError` ile durdurdu. `in` operatörü prototip zincirine de baktığı için `toString` gibi kalıtılmış metotlar çalışmaya devam etti. Sembol anahtarlar ise bilerek denetimin dışında bırakıldı: Dil, bir nesneyi metne çevirirken `Symbol.toPrimitive` ve `Symbol.toStringTag` gibi sembolleri okur. Node.js 24'te `String(vekil)` çağrısı `get` tuzağına bu iki sembolü ve `toString`'i getirdi; sembolleri reddeden bir vekil, kendisini metne çevirmeye bile izin vermezdi. Vekil asıl nesneden ayrı bir nesnedir ve her okuma tuzaktaki fonksiyondan geçer; bu yüzden onu yazım hatalarının pahalı olduğu yapılandırma nesneleri gibi sınırlı yerlerde kullanın.

## Python: `__slots__` ve `__setattr__`

Python'da şekli sınıf düzeyinde sabitlemenin yolu `__slots__`'tur; [Örnek özellikleri](../03-class-structure/instance-properties#slots-ile-sekli-sabitlemek) sayfasında gösterildiği gibi listede olmayan bir ada atama `AttributeError` fırlatır. Bir nesneyi kurulduktan sonra mühürlemek istiyorsanız, `__setattr__`'ı ezerek kuralı kendiniz yazabilirsiniz:

```python
class Kullanici:
    def __init__(self, ad, adres):
        self.ad = ad
        self.adres = adres
        self._muhurlu = True

    def __setattr__(self, ad, deger):
        if getattr(self, "_muhurlu", False) and not hasattr(self, ad):
            raise AttributeError(f"{type(self).__name__} mühürlü, yeni özellik eklenemez: {ad!r}")
        super().__setattr__(ad, deger)


ayse = Kullanici("Ayşe", "İzmir")
ayse.adres = "Ankara"
print(vars(ayse))

try:
    ayse.adress = "Bursa"
except AttributeError as hata:
    print(f"AttributeError: {hata}")

del ayse.adres
print(vars(ayse))
```

```text
{'ad': 'Ayşe', 'adres': 'Ankara', '_muhurlu': True}
AttributeError: Kullanici mühürlü, yeni özellik eklenemez: 'adress'
{'ad': 'Ayşe', '_muhurlu': True}
```

`__init__` içindeki atamalar `_muhurlu` henüz yokken yapıldığı için geçti; son atama mühürü kapattı. Var olan `adres` değişebildi, yazım hatası reddedildi. Son satır ise bu mühürün yalnızca eklemeyi engellediğini gösteriyor: `del` hala çalışıyor. Silmeyi de engellemek için `__delattr__`'ı da ezmeniz gerekir. Python'da bu tür kurallar bir sözleşmedir; [Nesne dondurma](./object-freezing) sayfasında gördüğünüz `object.__setattr__` burada da kuralı atlar.

## C#: nesnenin şekli zaten sabittir

C#'ta mühürlemeye gerek yoktur, çünkü her nesne mühürlü doğar: Nesnenin özellik kümesi sınıf tanımında yazılıdır ve program çalışırken değişmez. Aynı yazım hatası derleme anında yakalanır:

```csharp
var kullanici = new Kullanici { Ad = "Ayşe", Adres = "İzmir" };
kullanici.Adress = "Ankara";

class Kullanici
{
    public required string Ad { get; set; }
    public required string Adres { get; set; }
}
```

```text
error CS1061: 'Kullanici' does not contain a definition for 'Adress' and no accessible extension method 'Adress' accepting a first argument of type 'Kullanici' could be found (are you missing a using directive or an assembly reference?)
```

Şekil yalnızca bir derleyici kuralı da değildir. Derleyicinin denetimini `dynamic` ile kapatsanız bile, sıradan bir nesneye çalışma anında özellik eklenemez. Aşağıdaki programın ilk satırı, dosya tabanlı uygulamaların varsayılan AOT ayarını kapatır; `dynamic` bu ayar açıkken kırpma uyarıları üretir. Nedeni [Nesne serileştirme](./object-serialization#yansıma-kaynak-uretimi-ve-publishaot) sayfasında anlatılıyor.

```csharp
#:property PublishAot=false

var kullanici = new Kullanici { Ad = "Ayşe", Adres = "İzmir" };
dynamic dinamik = kullanici;
dinamik.Adres = "Ankara";
Console.WriteLine(kullanici.Adres);
dinamik.Adress = "Bursa";

class Kullanici
{
    public required string Ad { get; set; }
    public required string Adres { get; set; }
}
```

```text
Ankara
Unhandled exception. Microsoft.CSharp.RuntimeBinder.RuntimeBinderException: 'Kullanici' does not contain a definition for 'Adress'
```

Doğru adla yapılan atama çalıştı, yanlış adla yapılan atama çalışma anında reddedildi. JavaScript nesnesine benzeyen, üyeleri çalışma anında eklenebilen tek yerleşik istisna `ExpandoObject`'tir; o da [Örnek özellikleri](../03-class-structure/instance-properties#bir-karsılastırma-dynamic-ve-expandoobject) sayfasında anlatıldı.

::: warning Mühürlü nesne, mühürlü sınıf değildir
"Mühürlemek" sözcüğü iki farklı şey için kullanılır. JavaScript'te `Object.seal` tek bir **nesnenin** özellik kümesini çalışma anında sabitler; aynı sınıfın öteki nesneleri etkilenmez. C#'ta `sealed` ise bir **sınıftan** başka sınıf türetilmesini derleme anında yasaklar ve nesnelerin özellikleriyle hiçbir ilgisi yoktur; ayrıntılar [Mühürlü sınıf ve final sınıf](../03-class-structure/sealed-class) sayfasında. Java 17'nin `sealed` sınıfları ise üçüncü bir anlam taşır: yalnızca izin verilen sınıflar türetebilir ([Java 17: izin listeli `sealed` sınıflar](../03-class-structure/sealed-class#java-17-izin-listeli-sealed-sınıflar)). Bir metinde "mühürlü" sözcüğünü gördüğünüzde, nesneden mi sınıftan mı söz edildiğine bakın.
:::

<OopObjectSealingTwoMeaningsDiagram />

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| mühürlemek | seal | Nesneye özellik eklenmesini ve silinmesini yasaklamak; değerler değişebilir. |
| genişletmeyi engellemek | prevent extensions | Nesneye yalnızca yeni özellik eklenmesini yasaklamak. |
| genişletilebilir | extensible | Yeni özellik eklenebilen. |
| dondurmak | freeze | Mühürlemeye ek olarak değerleri de değişikliğe kapatmak. |
| nesnenin şekli | object shape | Bir nesnenin hangi özelliklere sahip olduğu. |
| yapılandırılabilir | configurable | Özelliğin silinebilmesi ve tanımlayıcı bayraklarının değiştirilebilmesi. |
| kalıtılmış özellik | inherited property | Nesnenin kendisinde değil, prototip zincirinde bulunan özellik. |
| vekil | proxy | Başka bir nesnenin işlemlerini araya girip yeniden tanımlayan nesne. |
| tuzak | trap | Vekilde bir işlemi (okuma, yazma, silme) yakalayan fonksiyon. |
| mühürlü sınıf | sealed class | C#'ta kendisinden sınıf türetilemeyen sınıf; nesne mühürlemeyle ilgisi yoktur. |

## Özet

::: tip Özet
- Genişletilebilir bir nesnede yazım hatası sessizce yeni bir özellik oluşturur; katı mod bile bunu yakalamaz. `Object.seal` bu durumu `TypeError`'a çevirir.
- Üç düzey iç içedir: `preventExtensions` eklemeyi, `seal` ayrıca silmeyi ve yeniden yapılandırmayı, `freeze` ayrıca değer değiştirmeyi yasaklar. Durumları `isExtensible`, `isSealed`, `isFrozen` söyler.
- Mühür yalnızca nesnenin kendi özelliklerini kapsar; prototipe eklenen özellikler mühürlü nesnede de görünür. Genişletmeyi engellemek geri alınamaz.
- Mühürlü nesnede yasak işlemler katı modda `TypeError` fırlatır, gevşek modda sessizce yok sayılır.
- Mühürlü dizinin uzunluğu sabittir: Elemanlar değişir, `push` ve `pop` başarısız olur.
- `Reflect.preventExtensions`, `Reflect.defineProperty`, `Reflect.set` ve `Reflect.deleteProperty` hata yerine `false` döndürür.
- Mühür okumayı denetlemez; bilinmeyen bir özelliği okumayı yakalamak için bir `Proxy` ve `get` tuzağı gerekir.
- Python'da `__slots__` ya da `__setattr__` benzer bir güvence verir. C#'ta her nesnenin şekli zaten sabittir; `sealed` sınıf ise türetmeyle ilgili ayrı bir kavramdır.
:::

## Kaynaklar

- [MDN: Object.seal()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/seal)
- [MDN: Object.preventExtensions()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/preventExtensions)
- [MDN: Object.isSealed()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/isSealed)
- [MDN: Object.freeze()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze)
- [MDN: Reflect.defineProperty()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/defineProperty)
- [MDN: Comparing Reflect and Object methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/Comparing_Reflect_and_Object_methods)
- [MDN: Proxy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy)
