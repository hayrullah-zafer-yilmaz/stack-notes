---
title: Nesnenin özellikleri ve metotları (Object Properties and Methods)
description: Bir nesnenin üyelerini çalışma anında görmek ve adıyla kullanmak; C#'ta GetType, GetProperties, GetMethods, BindingFlags, GetValue, SetValue, Invoke ve nameof, Python'da vars, dir, getattr, setattr ve bağlı metotlar, metodu gölgeleyen örnek niteliği, JavaScript'te kendi ve kalıtılmış özellikler, sayılamayan sınıf metotları, Object.defineProperty ve nesneden koparılan metot.
---

# Nesnenin özellikleri ve metotları (Object Properties and Methods)

Bir nesnenin hangi özellikleri ve metotları olduğunu çoğu zaman kodu yazarken bilirsiniz: `kitap.Ad` yazarsınız, derleyici de `Ad`'ın var olduğunu denetler. Ama bazen bu soruyu program çalışırken sormanız gerekir. Bir nesneyi türünü bilmeden ekrana dökmek, bir ayar dosyasındaki adı bir özelliğe bağlamak ya da bir hata ayıklama aracı yazmak bu tür işlerdir. Bu sayfa C#, Python ve JavaScript'te bir nesneye "hangi üyelerin var?" diye sormayı ve bir üyeyi adıyla kullanmayı gösterir.

::: info Bu konuda
- C#'ta üyelerin türden gelmesi ve yansımayla listelenmesi
- `GetProperties`, `GetMethods` ve `BindingFlags`
- Adıyla okumak, yazmak ve çağırmak; yanlış adın bedeli ve `nameof`
- Python: `vars`, `dir`, `getattr`, `setattr` ve bağlı metotlar
- Bir metodu gölgeleyen örnek niteliği
- JavaScript: kendi ve kalıtılmış özellikler, sayılamayan sınıf metotları
- `Object.defineProperty` ile gizli ve salt okunur özellik
- Metodu nesneden koparmak: üç dilin farkı
:::

## C#'ta üyeler türden gelir

C#'ta bir nesnenin hangi üyelere sahip olduğunu sınıfı belirler. Program çalışırken bir nesneye yeni bir özellik ekleyemezsiniz; olmayan bir üyeyi yazmak derleme anında CS1061 hatası verir ([Örnek özellikleri](../03-class-structure/instance-properties#c-ta-nesnenin-sekli-sabittir)). Bu yüzden "bu nesnenin hangi üyeleri var?" sorusunun cevabı nesnenin kendisinde değil, türündedir.

Türü çalışma anında öğrenmenin yolu `GetType()`'tır; dönen `Type` nesnesi sınıfın tarifidir ([Sınıf ifadesi](../03-class-structure/class-expression#type-nesneleri-sınıfın-tarifi)). Microsoft'un belgesine göre `System.Reflection` ad alanındaki sınıflar `System.Type` ile birlikte, yüklenen türler hakkında bilgi almayı, çalışma anında örnek oluşturmayı ve üyeleri çağırmayı sağlar. Bu işe yansıma (**reflection**) denir.

Aşağıdaki program, türünü bilmediği bir `object` değişkenindeki nesnenin özelliklerini ve metotlarını listeliyor. İlk satırdaki `#:property PublishAot=false`, dosya tabanlı programlarda yansıma çağrılarının ürettiği uyarıları kapatır; nedeni [Nesne serileştirme](./object-serialization#yansıma-kaynak-uretimi-ve-publishaot) sayfasında anlatılıyor.

```csharp
#:property PublishAot=false
using System.Reflection;

object nesne = new Kitap("Nutuk", 1927);
Type tur = nesne.GetType();

Console.WriteLine($"Tür       : {tur.Name}");
Console.WriteLine($"Özellikler: {string.Join(", ", tur.GetProperties().Select(o => o.Name))}");
Console.WriteLine("Metotlar  :");
foreach (MethodInfo metot in tur.GetMethods())
    Console.WriteLine($"  {metot.DeclaringType!.Name}.{metot.Name}");

var bayraklar = BindingFlags.DeclaredOnly | BindingFlags.Instance | BindingFlags.Public;
var kendi = tur.GetMethods(bayraklar).Where(m => !m.IsSpecialName).Select(m => m.Name);
Console.WriteLine($"Kitap'ın kendi metotları: {string.Join(", ", kendi)}");

class Kitap(string ad, int yil)
{
    public string Ad { get; set; } = ad;
    public int Yil { get; } = yil;

    public string Kunye() => $"{Ad} ({Yil})";
    public bool EskiMi(int esik) => Yil < esik;
}
```

```text
Tür       : Kitap
Özellikler: Ad, Yil
Metotlar  :
  Kitap.get_Ad
  Kitap.set_Ad
  Kitap.get_Yil
  Kitap.Kunye
  Kitap.EskiMi
  Object.GetType
  Object.ToString
  Object.Equals
  Object.GetHashCode
Kitap'ın kendi metotları: Kunye, EskiMi
```

`nesne` değişkeninin türü `object`'tir; derleyici onun bir `Kitap` olduğunu bilmez. `GetType()` ise nesnenin gerçek türünü verdi. Metot listesinde iki sürpriz var:

- **Erişimciler metottur.** Sınıfta iki metot yazdık, listede beş `Kitap` metodu çıktı. `Ad` özelliği `get_Ad` ve `set_Ad`, yalnızca okunur `Yil` de `get_Yil` metoduna dönüştü. Derleyicinin bu dönüşümü [Özellik](../02-core-concepts/property#ozelligin-ici-iki-gizli-metot) sayfasında anlatıldı.
- **`object`'in metotları kalıtılır.** Son dört satırın `DeclaringType`'ı `Object`'tir: Her C# nesnesi `GetType`, `ToString`, `Equals` ve `GetHashCode`'u `System.Object`'ten alır ([Nesne](../02-core-concepts/object#c-ta-her-sey-bir-nesnedir-system-object)). `MemberwiseClone` ve `Finalize` da `object`'te vardır, ama `protected` oldukları için parametresiz `GetMethods()` yalnızca `public` metotları verdi.

Yalnızca sınıfın kendi yazdığı metotları istiyorsanız bayrak (**binding flag**) verirsiniz. Belgeye göre `GetMethods(BindingFlags)`'ın sonuç döndürmesi için en az `Instance` ya da `Static` ile en az `Public` ya da `NonPublic` gerekir; `DeclaredOnly` de yalnızca türün kendisinde bildirilen, kalıtılmamış metotları ister. Kalan erişimcileri `IsSpecialName` ayıkladı: Derleyicinin ürettiği bu metotlar "özel ad" olarak işaretlenir. Son satırda yalnızca `Kunye` ve `EskiMi` kaldı.

::: warning Listenin sırasına güvenmeyin
Belgeye göre `GetMethods` .NET 6 ve öncesinde metotları belirli bir sırada döndürmez; .NET 7'den beri sıra, derlemedeki üst verinin sırasına göre belirlenir. Kodunuz yine de sıraya değil, ada ya da başka bir özelliğe göre seçim yapmalıdır.
:::

<OopObjectPropertiesAndMethodsReflectionDiagram />

## Adıyla okumak, yazmak ve çağırmak

`GetProperties` bir `PropertyInfo` dizisi, `GetMethods` bir `MethodInfo` dizisi verir. Bunlar üyenin kendisi değil, üyeyi anlatan nesnelerdir; hangi nesne üzerinde çalışacaklarını siz söylersiniz. `GetValue(kitap)` "bu özelliği şu nesnede oku", `Invoke(kitap, argumanlar)` "bu metodu şu nesne için çağır" demektir. Aynı `Kitap` sınıfıyla:

```csharp
#:property PublishAot=false
using System.Reflection;

var kitap = new Kitap("Nutuk", 1927);
Type tur = typeof(Kitap);

PropertyInfo ad = tur.GetProperty("Ad")!;
Console.WriteLine(ad.GetValue(kitap));
ad.SetValue(kitap, "Söylev");
Console.WriteLine(kitap.Ad);
Console.WriteLine(tur.GetMethod("Kunye")!.Invoke(kitap, null));
Console.WriteLine(tur.GetMethod("EskiMi")!.Invoke(kitap, [2000]));

Dene(() => ad.SetValue(kitap, 1927));
Dene(() => tur.GetProperty("Yil")!.SetValue(kitap, 1930));
Dene(() => tur.GetMethod("EskiMi")!.Invoke(kitap, null));
Dene(() => tur.GetProperty("Yazr")!.GetValue(kitap));

static void Dene(Action islem)
{
    try
    {
        islem();
    }
    catch (Exception hata)
    {
        Console.WriteLine($"✗ {hata.GetType().Name}: {hata.Message}");
    }
}

// Kitap önceki örnekteki gibi
```

```text
Nutuk
Söylev
Söylev (1927)
True
✗ ArgumentException: Object of type 'System.Int32' cannot be converted to type 'System.String'.
✗ ArgumentException: Property set method not found.
✗ TargetParameterCountException: Parameter count mismatch.
✗ NullReferenceException: Object reference not set to an instance of an object.
```

İlk dört satır işin çalışan yüzü: Özellik adıyla okundu ve yazıldı, iki metot adıyla çağrıldı. `Invoke` argümanları bir `object?[]` dizisi olarak alır (`[2000]`) ve sonucu `object` olarak döndürür. Son dört satır, derleyicinin artık sizi korumadığını gösteriyor:

- **Yanlış tür.** `string` bir özelliğe `int` vermek `kitap.Ad = 1927` olarak yazılsaydı derlenmezdi. Yansıma bunu ancak çalışma anında fark etti.
- **Olmayan erişimci.** `Yil`'in `set`'i yok. Derleyici `kitap.Yil = 1930` için CS0200 verirdi; burada `ArgumentException` geldi.
- **Eksik argüman.** `EskiMi` bir sayı bekliyor; `null` argüman listesi `TargetParameterCountException` verdi.
- **Yanlış yazılmış ad.** `GetProperty("Yazr")` hata fırlatmadı, sessizce `null` döndürdü. Hata bir adım sonra, `null` üzerinde `GetValue` çağrılınca `NullReferenceException` olarak çıktı. Mesajda "Yazr" sözcüğü bile geçmiyor; gerçek bir programda bu hata asıl yanlıştan çok uzakta ortaya çıkabilir.

### `nameof`: adı derleyiciye denetletmek

Yansımaya bir adı metin olarak vermek zorundaysanız, o metni elle yazmak yerine C# 6 (2015) ile gelen `nameof` ile üretin. Belgeye göre `nameof` bir değişkenin, türün ya da üyenin adını metin sabiti olarak üretir ve derleme anında değerlendirilir:

```csharp
PropertyInfo ad = typeof(Kitap).GetProperty(nameof(Kitap.Ad))!;
Console.WriteLine($"{nameof(Kitap.Ad)} = {ad.GetValue(kitap)}");

PropertyInfo yazar = typeof(Kitap).GetProperty(nameof(Kitap.Yazr))!;
```

```text
error CS0117: 'Kitap' does not contain a definition for 'Yazr'
```

Yanlış yazılmış ad bu kez program çalışmadan yakalandı. Son satır silindiğinde program `Ad = Nutuk` yazar. `Kitap.Ad`'ın adı ileride değişirse `nameof` kullanan her satır da derleme hatası verir; elle yazılmış `"Ad"` metni ise sessizce `null` döndürmeye devam ederdi.

Yansımanın daha derin kullanımları, yani `private` üyelere ulaşmak, nitelikleri okumak, çalışma anında kod üretmek, maliyeti ve kırpmayla ilişkisi İleri Seviye OOP Kavramları bölümünde ayrıntılı ele alınacak. Niteliklerin yansımayla okunmasına küçük bir örnek [Nitelik](../02-core-concepts/attribute#kendi-niteliginizi-yazmak-ve-yansımayla-okumak) sayfasında var.

::: tip Akılda tutun
C#'ta bir nesnenin üyeleri türündedir; yansıma o türün tarifini okur. Yansımayla yaptığınız her şey derleyicinin denetiminden çıkar ve hatalar çalışma anına kayar. Adı metin olarak vermeniz gerekiyorsa `nameof` kullanın.
:::

## Python: nesneye "neyin var?" diye sormak

Python'da nesnenin verisi nesneye bağlı bir sözlükte durur ve çalışma anında değişebilir ([Örnek özellikleri](../03-class-structure/instance-properties#python-her-nesnede-bir-sozluk)). `hasattr`, `getattr` ve `vars` ile ilk tanışmanız [Nitelik](../02-core-concepts/attribute#python-da-attribute) sayfasındaydı. Burada aralarındaki farka bakalım:

```python
class Kitap:
    tur = "kitap"

    def __init__(self, ad, yil):
        self.ad = ad
        self.yil = yil

    def kunye(self):
        return f"{self.ad} ({self.yil})"


k = Kitap("Nutuk", 1927)

print(vars(k))
print([ad for ad in dir(k) if not ad.startswith("__")])

alan = "yil"
print(getattr(k, alan))
setattr(k, alan, 1938)
print(k.yil, getattr(k, "yazar", "bilinmiyor"))
print(callable(k.kunye), callable(k.ad))
```

```text
{'ad': 'Nutuk', 'yil': 1927}
['ad', 'kunye', 'tur', 'yil']
1927
1938 bilinmiyor
True False
```

- `vars(k)` yalnızca nesnenin **kendi** sözlüğünü verdi: `ad` ve `yil`. Sınıfta tanımlanan `tur` ve `kunye` orada yok.
- `dir(k)` ise belgesine göre nesnenin niteliklerini, sınıfının niteliklerini ve sınıfın atalarının niteliklerini birlikte listeler. Burada `__` ile başlayan adları süzdük; geriye nesneden gelen `ad` ve `yil` ile sınıftan gelen `kunye` ve `tur` kaldı. Belge, `dir`'in daha çok etkileşimli kullanım için bir kolaylık olduğunu ve ayrıntılı davranışının sürümler arasında değişebileceğini söyler; programın mantığını `dir`'in çıktısına dayandırmayın.
- `getattr(k, alan)`, adı bir değişkende duran niteliği okudu. Üçüncü argüman verildiğinde nitelik yoksa `AttributeError` yerine o değer döner. `setattr(k, "yil", 1938)`, `k.yil = 1938` yazmakla aynıdır.
- `callable` bir şeyin çağrılabilir olup olmadığını söyler: Metot çağrılabilir, metin değildir.

### Metotlar sınıfta durur

`kunye` nesnenin sözlüğünde yoksa, `k.kunye()` nasıl çalışıyor? Cevap, Python'un her `k.kunye` erişiminde yaptığı küçük bir işte:

```python
class Kitap:
    def __init__(self, ad):
        self.ad = ad

    def kunye(self):
        return f"«{self.ad}»"


k = Kitap("Nutuk")

print("kunye" in vars(k), "kunye" in vars(Kitap))
print(k.kunye)
print(type(k.kunye).__name__)
print(k.kunye.__self__ is k, k.kunye.__func__ is Kitap.kunye)
print(k.kunye is k.kunye)

ozet = k.kunye
k.ad = "Söylev"
print(ozet())
print(Kitap.kunye(k))
```

```text
False True
<bound method Kitap.kunye of <__main__.Kitap object at 0x1049b8980>>
method
True True
False
«Söylev»
«Söylev»
```

Bu çıktı Python 3.15 ile alındı; bellek adresi her çalıştırmada değişir. Satır satır:

1. `kunye` nesnede değil, sınıfın sözlüğünde duruyor.
2. `k.kunye` bir **bağlı metot** (**bound method**) nesnesi verdi. Python'un veri modeli belgesine göre sınıftaki bir fonksiyona bir örnek üzerinden erişildiğinde yeni bir metot nesnesi oluşur; `__self__` örneği, `__func__` asıl fonksiyonu gösterir.
3. `k.kunye is k.kunye` `False` döndü: Her erişim yeni bir bağlı metot nesnesi üretir.
4. `ozet = k.kunye` bağlı metodu bir değişkene koydu. Nesne de onunla birlikte geldi; `ozet()` çağrıldığında `self` yine `k` oldu ve güncel adı yazdı.
5. `Kitap.kunye(k)` aynı sonucu verdi. Belgenin ifadesiyle `x.f(1)` çağrısı `C.f(x, 1)` çağrısına denktir.

<OopObjectPropertiesAndMethodsPythonLookupDiagram />

### Bir örnek niteliği metodu gölgeleyebilir

Python bir adı ararken önce nesnenin sözlüğüne bakar. Nesneye metotla aynı adı taşıyan bir veri yazarsanız, o nesne için metot görünmez olur:

```python
class Kitap:
    def __init__(self, ad):
        self.ad = ad

    def kunye(self):
        return f"«{self.ad}»"


k = Kitap("Nutuk")
k.kunye = "Atatürk'ün 1927'deki konuşması"

print(vars(k))
print(Kitap("Sefiller").kunye())
print(k.kunye())
```

```text
{'ad': 'Nutuk', 'kunye': "Atatürk'ün 1927'deki konuşması"}
«Sefiller»
Traceback (most recent call last):
  ...
TypeError: 'str' object is not callable
```

`k.kunye = ...` ataması sınıfa dokunmadı, yalnızca `k`'nin sözlüğüne `kunye` anahtarını ekledi. Başka bir kitap için metot hala çalışıyor. Ama `k.kunye` artık sözlükteki metni buluyor ve bir metni çağırmak `TypeError` veriyor. Python bunu atama anında değil, çağrı anında fark etti.

::: warning Veri ve metot için aynı adı kullanmayın
Python'da veri nitelikleri ve metotlar aynı ad alanını paylaşır. Bir nesneye metodunun adıyla veri yazmak hata vermez; hata çok sonra, biri metodu çağırdığında gelir. Veriler için isim (`ad`, `yil`), metotlar için fiil ya da anlamı farklı bir ad (`kunye_yaz`) seçin.
:::

## JavaScript: kendi ve kalıtılmış özellikler

JavaScript'te bir nesnenin özellikleri iki yerden gelir: nesnenin kendisinden ve prototip zincirinden ([Prototip tabanlı programlama](../01-introduction/prototype-based-programming#javascript-te-object-create-ve-prototip-zinciri)). Nesnede doğrudan duran özelliğe kendi özelliği (**own property**), prototipten gelene kalıtılmış özellik (**inherited property**) denir. Bir de her özelliğin sayılabilir (**enumerable**) olup olmadığını söyleyen bir bayrağı vardır. Özellikleri listeleyen araçlar bu iki ayrıma göre farklı sonuç verir:

```javascript
class Kitap {
  constructor(ad, yil) {
    this.ad = ad
    this.yil = yil
  }
  kunye() {
    return `${this.ad} (${this.yil})`
  }
}

Kitap.prototype.raf = 'B-12'

const k = new Kitap('Nutuk', 1927)

console.log(Object.keys(k))
console.log(Object.getOwnPropertyNames(Kitap.prototype))
console.log(Object.keys(Kitap.prototype))

const forIn = []
for (const ad in k) forIn.push(ad)
console.log(forIn)

console.log(Object.hasOwn(k, 'ad'), Object.hasOwn(k, 'kunye'), 'kunye' in k)
console.log(JSON.stringify(k))
```

```text
[ 'ad', 'yil' ]
[ 'constructor', 'kunye', 'raf' ]
[ 'raf' ]
[ 'ad', 'yil', 'raf' ]
true false true
{"ad":"Nutuk","yil":1927}
```

Dosya bir `.mjs` modülü olarak Node.js 24 ile çalıştırıldı.

- `Object.keys(k)` nesnenin yalnızca kendi ve sayılabilir özelliklerini verdi: `ad` ve `yil`. MDN'ye göre sınıftaki metotlar her örnekte değil, sınıfın `prototype` nesnesinde durur ve bütün örnekler onu paylaşır.
- `Kitap.prototype`'ta üç özellik var, ama `Object.keys` yalnızca `raf`'ı gördü. `class` gövdesinde yazılan `kunye` sayılamaz olarak tanımlandı; `Kitap.prototype.raf = ...` ataması ise MDN'nin belirttiği gibi sıradan atamanın varsayılanıyla sayılabilir bir özellik oluşturdu.
- `for...in` kendi özelliklerin yanında zincirdeki **sayılabilir** kalıtılmış özellikleri de dolaşır. `raf` bu yüzden listeye girdi; sayılamayan `kunye` girmedi. Bir prototipe atamayla eklenen her şey, o sınıfın bütün nesnelerinde `for...in` döngülerine sızar.
- `Object.hasOwn` (ES2022) yalnızca kendi özelliklere `true` der; `in` operatörü bütün zinciri arar. `kunye` için ikisi farklı cevap verdi.
- `JSON.stringify` yalnızca kendi ve sayılabilir özellikleri yazdı. Metotlar ve prototipteki `raf` JSON'a girmedi. Nesneyi JSON'a çevirmenin ayrıntıları [Nesne serileştirme](./object-serialization) sayfasında.

<OopObjectPropertiesAndMethodsJsOwnDiagram />

::: tip Akılda tutun
"Bu nesnenin özellikleri" derken hangisini kastettiğinizi seçin: kendi özellikleri mi (`Object.keys`, `Object.hasOwn`), zincirle birlikte mi (`in`, `for...in`)? Bir nesnenin verisini dolaşırken `Object.keys` ya da `Object.entries` kullanın; `for...in` prototipteki sayılabilir özellikleri de getirir.
:::

## `Object.defineProperty` ile gizli ve salt okunur özellik

Bir özelliğin yazılabilir (**writable**), sayılabilir (**enumerable**) ve yapılandırılabilir (**configurable**) olup olmadığı, onun özellik tanımlayıcısında (**property descriptor**) yazar. Tanımlayıcının ne olduğu ve veri özelliği ile erişimci özelliği farkı [Sınıf özellikleri](../03-class-structure/class-properties#javascript-veri-ozelligi-ve-erisimci-ozelligi) sayfasında anlatıldı. `Object.defineProperty` bu bayrakları kendiniz seçerek özellik tanımlamanızı sağlar:

```javascript
const siparis = { urun: 'Kalem', adet: 3 }

Object.defineProperty(siparis, 'no', {
  value: 'S-1001'
})

console.log(siparis.no)
console.log(Object.keys(siparis))
console.log(JSON.stringify(siparis))
console.log(Object.getOwnPropertyDescriptor(siparis, 'no'))

try {
  siparis.no = 'S-9999'
} catch (hata) {
  console.log(`${hata.name}: ${hata.message}`)
}
console.log(siparis.no)
```

```text
S-1001
[ 'urun', 'adet' ]
{"urun":"Kalem","adet":3}
{
  value: 'S-1001',
  writable: false,
  enumerable: false,
  configurable: false
}
TypeError: Cannot assign to read only property 'no' of object '#<Object>'
S-1001
```

Tanımlayıcıda yalnızca `value` verdik. MDN'ye göre `defineProperty` ile eklenen bir özelliğin üç bayrağı da varsayılan olarak `false`'tur; sıradan atamayla eklenen özellikte ise üçü de `true`'dur. Sonuç: `no` okunabiliyor, ama `Object.keys` ve `JSON.stringify` onu görmüyor ve yazılamıyor. Dosya `.mjs` olduğu için katı modda (**strict mode**) çalıştı ve yazma denemesi `TypeError` verdi. Aynı kod `'use strict'` olmayan bir `.cjs` dosyasında hata vermeden geçer ve son satır yine `S-1001` yazar: Gevşek modda (**sloppy mode**) yazma sessizce yok sayılır. Bu fark [Katı mod](../../javascript/02-basic-syntax/strict-mode#salt-okunur-ozellige-yazma) sayfasında ayrıntılı anlatılıyor.

## Metodu nesneden koparmak

Bir metodu nesneden alıp bir değişkene koyduğunuzda, nesnenin de onunla gelip gelmediği dilden dile değişir. JavaScript'te nesne geride kalır:

```javascript
class Kitap {
  constructor(ad) { this.ad = ad }
  kunye() { return `«${this.ad}»` }
}

const k = new Kitap('Nutuk')
const { kunye } = k
console.log(typeof kunye)
try {
  kunye()
} catch (hata) {
  console.log(`${hata.name}: ${hata.message}`)
}
```

```text
function
TypeError: Cannot read properties of undefined (reading 'ad')
```

Yapı bozma (**destructuring**) ile alınan `kunye` yalnızca prototipteki fonksiyondur. Noktanın solunda bir nesne olmadan çağrıldığı için içindeki `this` tanımsız kaldı; MDN'ye göre sınıf gövdesi her zaman katı modda çalıştığı için `this` `undefined` oldu ve `this.ad` hata verdi. Aynı sorunun `bind` ile çözümü [Örnek metotları](../03-class-structure/instance-methods#javascript-ile-karsılastırma) sayfasında gösterildi.

Üç dilin davranışı yan yana:

| Dil | `m = nesne.metot` sonrası `m()` | Nesneyi kim hatırlar? |
| --- | --- | --- |
| C# | Çalışır | Temsilcinin `Target` özelliği ([Örnek metotları](../03-class-structure/instance-methods#metodu-temsilciye-baglamak)) |
| Python | Çalışır | Bağlı metodun `__self__` niteliği (yukarıda) |
| JavaScript | `this` kaybolur | Hiçbiri; `bind` ya da ok fonksiyonu gerekir |

`this`'in JavaScript'te nasıl bağlandığı this, super ve self bölümünde ayrıntılı ele alınacak.

Bu sayfada bir özelliğin bayraklarını tek tek seçtiniz. Bir nesnenin bütün özelliklerinin bayraklarını birden değiştiren `Object.freeze` ve `Object.seal` ise [Nesne dondurma](./object-freezing) ve [Nesne mühürleme](./object-sealing) sayfalarının konusu.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| yansıma | reflection | Programın tür bilgisini çalışma anında okuyup kullanması. |
| iç gözlem | introspection | Bir nesnenin kendi üyelerini ve türünü çalışma anında sorgulaması. |
| bayrak | binding flag | Yansımanın hangi üyeleri arayacağını seçen `BindingFlags` değerleri. |
| özel ad | special name | Derleyicinin ürettiği `get_Ad` gibi metotlara konan işaret (`IsSpecialName`). |
| bağlı metot | bound method | Python'da fonksiyonu ve örneği (`__self__`) birlikte taşıyan nesne. |
| gölgeleme | shadowing | Aynı adlı bir niteliğin, aramada daha önce bulunarak ötekini gizlemesi. |
| kendi özelliği | own property | JavaScript'te doğrudan nesnenin üzerinde duran özellik. |
| kalıtılmış özellik | inherited property | Prototip zincirinden gelen özellik. |
| sayılabilir | enumerable | `Object.keys` ve `for...in` gibi araçların görüp görmeyeceğini belirleyen bayrak. |
| özellik tanımlayıcısı | property descriptor | Bir özelliğin değerini ve bayraklarını anlatan nesne. |

## Özet

::: tip Özet
- C#'ta bir nesnenin üyeleri türündedir. `GetType()` türü verir; `GetProperties` ve `GetMethods` onun üyelerini `PropertyInfo` ve `MethodInfo` olarak listeler.
- Listede erişimci metotları (`get_Ad`, `set_Ad`) ve `object`'ten kalıtılan metotlar da çıkar. `BindingFlags.DeclaredOnly | Instance | Public` ve `IsSpecialName` sınıfın kendi metotlarını ayıklar.
- `GetValue`, `SetValue` ve `Invoke` üyeyi adıyla kullanır, ama derleyicinin denetimi kaybolur. Yanlış yazılmış bir ad `null` döndürür ve hata uzakta çıkar; adı `nameof` ile üretin.
- Python'da `vars` nesnenin kendi sözlüğünü, `dir` sınıf ve atalarla birlikte bütün adları verir. `getattr` ve `setattr` adı metin olarak alır.
- Python'da metotlar sınıftadır; `k.metot` her erişimde `__self__`'i nesne olan yeni bir bağlı metot üretir. Nesneye metotla aynı adlı veri yazmak, o nesnede metodu gölgeler.
- JavaScript'te `Object.keys` ve `JSON.stringify` yalnızca kendi ve sayılabilir özellikleri görür. Sınıf metotları prototipte ve sayılamazdır; `for...in` prototipteki sayılabilir özellikleri de dolaşır. `Object.hasOwn` (ES2022) kendi özelliği, `in` bütün zinciri sorar.
- `Object.defineProperty` ile eklenen özelliğin bayrakları varsayılan olarak `false`'tur: Gizlidir ve yazılamaz; katı modda yazma `TypeError` verir.
- Bir metodu nesneden koparmak C#'ta ve Python'da nesneyi de taşır; JavaScript'te `this` kaybolur.
:::

## Kaynaklar

- [Microsoft Learn: Reflection in .NET](https://learn.microsoft.com/en-us/dotnet/fundamentals/reflection/overview)
- [Microsoft Learn: Type.GetMethods Method](https://learn.microsoft.com/en-us/dotnet/api/system.type.getmethods)
- [Microsoft Learn: The nameof expression](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/nameof)
- [Microsoft Learn: The history of C#](https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-version-history)
- [Python documentation: Built-in Functions (`dir`, `getattr`, `setattr`, `hasattr`, `callable`)](https://docs.python.org/3/library/functions.html)
- [Python documentation: Data model, instance methods](https://docs.python.org/3/reference/datamodel.html#instance-methods)
- [MDN: Enumerability and ownership of properties](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Enumerability_and_ownership_of_properties)
- [MDN: Object.hasOwn()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn)
- [MDN: Object.defineProperty()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty)
- [MDN: Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes)
