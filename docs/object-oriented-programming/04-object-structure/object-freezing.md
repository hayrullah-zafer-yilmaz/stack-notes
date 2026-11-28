---
title: Nesne dondurma (Object Freezing)
description: Tek bir nesneyi değişikliğe kapatmak; JavaScript'te Object.freeze'in özellik tanımlayıcılarına etkisi, gevşek ve katı modda davranış, sığ ve derin dondurma, dondurulmuş diziler, kurucuda dondurma ve alt sınıflar, dondurmanın ulaşmadığı yerler, TypeScript'in derleme anındaki readonly'si, Ruby'nin freeze'i, Python'ın frozen dataclass'ı ve C#'taki karşılıklar.
---

# Nesne dondurma (Object Freezing)

Bir nesneyi dondurmak (**freeze**), onu çalışma anında bütün değişikliklere kapatmaktır: Yeni özellik eklenemez, var olan özellikler silinemez ve değerleri değiştirilemez. Dondurma sınıfı değil tek bir nesneyi kilitler; aynı sınıfın öteki nesneleri değiştirilebilir kalır. Kavramın en bilinen hali JavaScript'in ES5 (2009) ile gelen `Object.freeze`'idir; Ruby ve Python'da da benzer araçlar vardır.

[Nesnenin değiştirilebilirliği ve değişmezliği](./object-mutability) sayfası, bir değişkeni kilitlemek ile bir nesneyi kilitlemek arasındaki farkı ve C#'ta kendini donduran sınıf kalıbını gösterdi. Bu sayfa, nesneyi dilin kendi aracıyla dondurmayı ele alır.

::: info Bu konuda
- `Object.freeze` özellik tanımlayıcılarına ne yapar?
- Gevşek modda sessiz başarısızlık, katı modda `TypeError`
- Dondurma sığdır: derin dondurma ve sınırları
- Dondurulmuş diziler
- Kurucuda `Object.freeze(this)` ve alt sınıflar
- Dondurmanın ulaşmadığı yerler: özel alanlar, `Map`, erişimciler
- TypeScript'in `readonly`'si yalnızca derleme anındadır
- Ruby'nin `freeze`'i ve Python'ın `@dataclass(frozen=True)`'su
- C#'ta dondurmanın karşılıkları
:::

## `Object.freeze` tanımlayıcılara ne yapar?

JavaScript'te bir nesnenin her özelliğinin arka planda bir özellik tanımlayıcısı (**property descriptor**) vardır: Değerin yanında, özelliğin yazılabilir (`writable`), sayılabilir (`enumerable`) ve yapılandırılabilir (`configurable`) olup olmadığını söyleyen bayraklar taşır. Tanımlayıcının kendisi [Sınıf özellikleri](../03-class-structure/class-properties#javascript-veri-ozelligi-ve-erisimci-ozelligi) sayfasında, bayrakları tek tek seçmek [Nesnenin özellikleri ve metotları](./object-properties-and-methods#object-defineproperty-ile-gizli-ve-salt-okunur-ozellik) sayfasında anlatıldı. `Object.freeze` bu bayrakları değiştirerek çalışır:

```javascript
const ayar = { dil: 'tr', tema: 'koyu' }
console.log(Object.getOwnPropertyDescriptor(ayar, 'dil'))
console.log(Object.isExtensible(ayar), Object.isFrozen(ayar))

const sonuc = Object.freeze(ayar)
console.log(sonuc === ayar)
console.log(Object.getOwnPropertyDescriptor(ayar, 'dil'))
console.log(Object.isExtensible(ayar), Object.isFrozen(ayar))
```

```text
{ value: 'tr', writable: true, enumerable: true, configurable: true }
true false
true
{ value: 'tr', writable: false, enumerable: true, configurable: false }
false true
```

Dondurmadan sonra `writable` `false` oldu, yani değer değiştirilemez. `configurable` `false` oldu: Özellik silinemez, bayrakları da bir daha değiştirilemez. `Object.isExtensible` `false` döndü: Nesneye yeni özellik eklenemez ve MDN'ye göre prototipi de artık değiştirilemez. `enumerable` olduğu gibi kaldı; dondurma, özelliğin döngülerde görünüp görünmeyeceğine karışmaz.

`sonuc === ayar` satırı önemli bir ayrıntıyı gösteriyor: `Object.freeze` dondurulmuş bir kopya üretmez, kendisine verilen nesnenin aynısını kilitleyip geri döndürür. MDN bunu tek cümleyle özetler: Dondurmak, nesnenin genişletilmesini engellemek ve bütün özelliklerinin `configurable` bayrağını, veri özelliklerinin ayrıca `writable` bayrağını `false` yapmakla aynı şeydir.

<OopObjectFreezingDescriptorDiagram />

## Gevşek modda sessiz, katı modda hata

Donmuş bir nesneyi değiştirme girişimi, kodun hangi modda çalıştığına göre farklı sonuç verir. Aşağıdaki program üç işlem dener ve her birinin sonucunu ya da fırlattığı hatayı yazar:

```javascript
const ayar = Object.freeze({ dil: 'tr' })
const dene = (islem) => {
  try { console.log('sonuç:', islem()) } catch (hata) { console.log(`${hata.name}: ${hata.message}`) }
}

dene(() => (ayar.dil = 'en'))
dene(() => (ayar.tema = 'koyu'))
dene(() => delete ayar.dil)
console.log(ayar)
```

Dosya `.cjs` uzantısıyla, yani gevşek modda (**sloppy mode**) çalıştırıldığında:

```text
sonuç: en
sonuç: koyu
sonuç: false
{ dil: 'tr' }
```

Aynı dosya `.mjs` uzantısıyla, yani katı modda (**strict mode**) çalıştırıldığında:

```text
TypeError: Cannot assign to read only property 'dil' of object '#<Object>'
TypeError: Cannot add property tema, object is not extensible
TypeError: Cannot delete property 'dil' of #<Object>
{ dil: 'tr' }
```

Gevşek modda hiçbir hata çıkmadı. Atama ifadeleri atanmak istenen değeri (`en`, `koyu`) döndürdü, oysa nesne değişmedi; `delete` yalnızca `false` döndürdü. Program nesneyi değiştirdiğini sanarak yoluna devam eder. Katı modda ise her girişim kendi mesajıyla bir `TypeError` fırlattı. Mesajlar Node.js 24'ün kullandığı V8 motorundan gelir; başka motorlarda ifade farklı olabilir. Katı modun bu sessiz hataları nasıl hataya çevirdiği [Katı mod](../../javascript/02-basic-syntax/strict-mode#yalnızca-okunabilen-erisimci-dondurulmus-nesne) sayfasında anlatıldı. ES modülleri ve `class` gövdeleri kendiliğinden katı moddadır.

::: warning Gevşek modda donmuş nesne sessizce yok sayar
Gevşek modda donmuş bir nesneye yazmak hata vermez; kod "kaydettim" sanar, ama nesne değişmemiştir. Dondurduğunuz nesnelerle çalışan kodu katı modda çalıştırın: dosyanın başına `'use strict'` yazın ya da kodu bir ES modülü olarak yazın.
:::

## Dondurma sığdır

`Object.freeze` yalnızca nesnenin kendi özelliklerini kilitler. Bir özelliğin değeri başka bir nesneyse, o nesne donmaz:

```javascript
const siparis = Object.freeze({
  no: 'S-1',
  musteri: { ad: 'Ayşe', sehir: 'İzmir' },
  urunler: ['Kalem'],
})

siparis.musteri.sehir = 'Ankara'
siparis.urunler.push('Defter')
console.log(siparis)
console.log(Object.isFrozen(siparis), Object.isFrozen(siparis.musteri))
```

```text
{
  no: 'S-1',
  musteri: { ad: 'Ayşe', sehir: 'Ankara' },
  urunler: [ 'Kalem', 'Defter' ]
}
true false
```

`siparis.musteri` hala aynı nesneyi gösteriyor; değişen, o nesnenin içi. MDN'nin ifadesiyle `Object.freeze(object)` yalnızca `object`'in doğrudan özelliklerine uygulanır. Bu, C#'taki `readonly` referans alanın JavaScript'teki karşılığıdır.

### Derin dondurma

Bütün nesne çizgesini dondurmak için her nesneyi özyinelemeli olarak (**recursively**), yani çocuklarından başlayarak dondurmak gerekir. Aşağıdaki `derinDondur`, müşterinin siparişlerini, siparişin de müşterisini gösterdiği döngülü bir çizgede denendi. Dosya `.mjs` uzantılıdır, yani katı modda çalışır; bu yüzden dondurulmuş nesneye yazma girişimleri hata verir:

```javascript
function derinDondur(nesne, gorulenler = new WeakSet()) {
  if (nesne === null || typeof nesne !== 'object' && typeof nesne !== 'function') return nesne
  if (gorulenler.has(nesne)) return nesne
  gorulenler.add(nesne)

  for (const anahtar of Reflect.ownKeys(nesne)) {
    const tanimlayici = Object.getOwnPropertyDescriptor(nesne, anahtar)
    if ('value' in tanimlayici) derinDondur(tanimlayici.value, gorulenler)
  }
  return Object.freeze(nesne)
}

const dene = (islem) => {
  try { islem() } catch (hata) { console.log(`${hata.name}: ${hata.message}`) }
}

const musteri = { ad: 'Ayşe', siparisler: [] }
const siparis = { no: 'S-1', musteri, urunler: ['Kalem'] }
musteri.siparisler.push(siparis)

derinDondur(musteri)
dene(() => siparis.urunler.push('Defter'))
dene(() => { musteri.siparisler[0].musteri.ad = 'Mert' })
console.log(Object.isFrozen(siparis), Object.isFrozen(siparis.urunler))
```

```text
TypeError: Cannot add property 1, object is not extensible
TypeError: Cannot assign to read only property 'ad' of object '#<Object>'
true true
```

Fonksiyonun üç kararı var:

- **`WeakSet` ile döngü denetimi.** Müşteri siparişi, sipariş müşteriyi gösteriyor. Ziyaret edilen nesneler tutulmasaydı fonksiyon bu döngüde sonsuza kadar dönerdi. MDN'nin derin dondurma örneği de döngüsüz çizgeler için yazıldığını söyler ve ziyaret edilenleri bir `WeakSet`'te tutmayı önerir.
- **`Reflect.ownKeys` ile bütün anahtarlar.** Sayılamayan özellikler ve sembol anahtarlar da dolaşılır.
- **Tanımlayıcının `value`'su.** `nesne[anahtar]` yazmak bir erişimci özelliğin `get` fonksiyonunu çalıştırırdı; fonksiyon yalnızca veri özelliklerinin değerine iner.

<OopObjectFreezingShallowDeepDiagram />

::: warning Derin dondurma, size ait olmayan nesneleri de dondurur
`derinDondur(musteri)` çağrısı `siparis`'i de dondurdu; o nesneyi başka bir yerde tutan kod artık onu değiştiremez. Çizgede bir kütüphanenin nesnesi, paylaşılan bir önbellek ya da bir fonksiyon varsa, onlar da donar. MDN, dondurulmaması gereken bir nesneyi (tarayıcıdaki `window` gibi) dondurma riskinin hep var olduğunu hatırlatır. Derin dondurmayı yalnızca bütünüyle size ait, düz veri taşıyan çizgelerde kullanın. Paylaşmak yerine kopyalamanın yolları [Derin kopya](./deep-copy) sayfasında.
:::

## Dondurulmuş diziler

Diziler de nesnedir ve aynı kurallarla donar. Diziyi yerinde değiştiren her metot bir `TypeError` alır:

```javascript
const renkler = Object.freeze(['kırmızı', 'yeşil', 'mavi'])
const dene = (islem) => {
  try { islem() } catch (hata) { console.log(`${hata.name}: ${hata.message}`) }
}

dene(() => renkler.push('mor'))
dene(() => renkler.sort())
dene(() => renkler.pop())

console.log(renkler.toSorted())
console.log(renkler.with(0, 'pembe'))
console.log(renkler)
```

```text
TypeError: Cannot add property 3, object is not extensible
TypeError: Cannot assign to read only property '0' of object '[object Array]'
TypeError: Cannot delete property '2' of [object Array]
[ 'kırmızı', 'mavi', 'yeşil' ]
[ 'pembe', 'yeşil', 'mavi' ]
[ 'kırmızı', 'yeşil', 'mavi' ]
```

Mesajlar her metodun içeride ne yaptığını ele veriyor: `push` 3 numaralı yeni bir özellik eklemeye, `sort` sıfırıncı elemana yazmaya, `pop` son elemanı silmeye çalıştı. [ES2023](../../javascript/01-introduction/es5-es6-and-beyond#es2023) ile gelen `toSorted()` ve `with()` ise yeni bir dizi döndürür ve donmuş dizide sorunsuz çalışır. Donmuş bir diziyle çalışmanın doğal yolu budur: değiştirmek yerine yenisini üretmek.

## Kurucuda `Object.freeze(this)` ve alt sınıflar

Bir sınıfın bütün nesnelerinin donmuş doğmasını istiyorsanız, akla gelen ilk yol yapıcının sonunda `Object.freeze(this)` çağırmaktır. Bu, sınıftan türetilen sınıflar kendi alanlarını eklemeye çalışana kadar çalışır:

```javascript
class Nokta {
  constructor(x, y) {
    this.x = x
    this.y = y
    Object.freeze(this)
  }
}

class RenkliNokta extends Nokta {
  renk = 'siyah'
}

console.log(Object.isFrozen(new Nokta(1, 2)))
new RenkliNokta(3, 4)
```

```text
true
TypeError: Cannot define property renk, object is not extensible
```

Türetilmiş bir sınıfta sınıf alanları, `super()` çağrısı döndükten sonra eklenir. `Nokta`'nın yapıcısı nesneyi çoktan dondurduğu için `renk` eklenemedi. Çözüm, nesneyi yalnızca zincirin sonundaki sınıfın dondurmasıdır. `new.target`, `new` ile çağrılan asıl sınıfı verir:

```javascript
class Nokta {
  constructor(x, y) {
    this.x = x
    this.y = y
    if (new.target === Nokta) Object.freeze(this)
  }
}

class RenkliNokta extends Nokta {
  renk
  constructor(x, y, renk) {
    super(x, y)
    this.renk = renk
    if (new.target === RenkliNokta) Object.freeze(this)
  }
}

const n = new Nokta(1, 2)
const r = new RenkliNokta(3, 4, 'kırmızı')
console.log(r, Object.isFrozen(n), Object.isFrozen(r))
```

```text
RenkliNokta { x: 3, y: 4, renk: 'kırmızı' } true true
```

Her sınıf, nesne yalnızca kendisinden üretiliyorsa dondurur. Bedeli, her alt sınıfın aynı satırı hatırlamak zorunda olmasıdır; unutan bir alt sınıfın nesneleri donmadan kalır. Kalıtımın ayrıntıları Kalıtım bölümünde ele alınacak.

## Dondurmanın ulaşmadığı yerler

`Object.freeze` yalnızca özellikleri kilitler. Bir nesnenin verisi özellik olmayan bir yerde duruyorsa dondurma ona dokunmaz:

```javascript
class Sayac {
  #deger = 0
  arttir() { return ++this.#deger }
}
const sayac = Object.freeze(new Sayac())
sayac.arttir()
console.log('özel alan:', sayac.arttir())

const roller = Object.freeze(new Map([['ayse', 'editör']]))
roller.set('mert', 'yönetici')
console.log('Map:', roller)

let gizliSicaklik = 20
const termostat = Object.freeze({
  get hedef() { return gizliSicaklik },
  set hedef(deger) { gizliSicaklik = deger },
})
termostat.hedef = 24
console.log('erişimci:', termostat.hedef)
```

```text
özel alan: 2
Map: Map(2) { 'ayse' => 'editör', 'mert' => 'yönetici' }
erişimci: 24
```

Üç nesne de donmuş, üçü de değişti; program katı modda çalıştığı halde hiçbir hata çıkmadı:

- **Özel alanlar.** MDN'ye göre `#` ile başlayan özel öğeler (**private elements**) özellik değildir ve tanımlayıcıları yoktur; nesneyi dondurmak değerlerinin değişmesini engellemez. Özel alanlar [Sınıf alanları](../03-class-structure/class-fields) sayfasında anlatıldı.
- **`Map`, `Set` ve `Date`.** Bu nesneler verilerini özelliklerde değil, dilin dışarıdan erişilemeyen iç yuvalarında (**internal slots**) tutar. `set` bu yuvaya yazar; dondurma yalnızca özelliklere baktığı için onu görmez. Donmuş bir `Date` nesnesinde de `setFullYear` çalışır.
- **Erişimciler.** MDN'nin belirttiği gibi erişimci özelliklerin `set` fonksiyonu donmuş nesnede de çağrılabilir. Burada `set`, nesnenin dışındaki bir değişkene yazdı.

<OopObjectFreezingReachDiagram />

::: tip Akılda tutun
`Object.freeze` nesnenin kendi özelliklerini dondurur: ne özel alanlarını, ne iç yuvalarını, ne de gösterdiği nesneleri. Bir nesnenin gerçekten değişmediğinden emin olmak için verisinin nerede durduğunu bilmeniz gerekir.
:::

## TypeScript: `readonly` yalnızca derleme anındadır

TypeScript'in `readonly` niteleyicisi, `Readonly<T>` türü ve `as const` ifadesi nesneyi dondurmaz. TypeScript el kitabı bunu açıkça söyler: `readonly` çalışma anındaki davranışı değiştirmez, yalnızca tür denetimi sırasında özelliğe yazılmasını engeller. Aşağıdaki dosya Node.js 24 ile doğrudan çalıştırıldı (`node ayar.ts`):

```typescript
class Ayar {
  readonly dil: string = 'tr'
}

const ayar = new Ayar()
ayar.dil = 'en'
console.log(ayar.dil)

const sinirlar: Readonly<{ min: number; max: number }> = { min: 0, max: 10 }
sinirlar.max = 99
console.log(sinirlar)

const roller = ['okur', 'yazar'] as const
roller.push('yonetici')
console.log(roller, Object.isFrozen(roller))
```

```text
en
{ min: 0, max: 99 }
[ 'okur', 'yazar', 'yonetici' ] false
```

Üç yazma da gerçekleşti. TypeScript derleyicisi (`tsc`) bu üç satırı da reddederdi; el kitabındaki örneklerde mesajlar `Cannot assign to 'prop' because it is a read-only property.` ve `Property 'push' does not exist on type 'readonly string[]'.` biçimindedir. Ama Node.js, belgesine göre TypeScript sözdizimini yalnızca siler ve hiçbir tür denetimi yapmaz; bu davranış v22.18 ve v23.6'dan beri varsayılan olarak açıktır. Tür bilgisi silinince geriye düz JavaScript kalır ve düz JavaScript'te bu nesneler dondurulmamıştır.

::: warning `readonly` bir tür bilgisidir, dondurma değildir
TypeScript'in `readonly`'si yalnızca derleyiciyi çalıştırdığınızda ve yalnızca sizin kodunuz için geçerlidir. Tür denetimi yapılmadan çalışan kod, tür bilgisi olmayan bir JavaScript kütüphanesi ya da `as any` ile türü atlayan bir satır nesneyi değiştirebilir. Çalışma anında da koruma istiyorsanız `Object.freeze` ile `readonly`'yi birlikte kullanın.
:::

## Ruby: `freeze` ve `FrozenError`

Ruby'de her nesnenin bir `freeze` metodu vardır. Belgesine göre `freeze` nesneyi sonraki değişikliklere kapatır, `frozen?` de nesnenin donmuş olup olmadığını söyler. Donmuş bir nesneyi değiştirme girişimi `FrozenError` fırlatır. Çıktılar macOS'taki Ruby 2.6.10 ile alındı; Ruby 4.1 belgesindeki örnek mesaj (`can't modify frozen Array`) da aynıdır:

```ruby
Nokta = Struct.new(:x, :y)

def dene
  yield
rescue FrozenError => hata
  puts "#{hata.class}: #{hata.message}"
end

nokta = Nokta.new(1, 2).freeze
etiketler = ["acil", "yeni"].freeze
puts nokta.frozen?

dene { nokta.x = 5 }
dene { etiketler << "kapalı" }

etiketler[0] << "!"
p etiketler
```

```text
true
FrozenError: can't modify frozen Nokta
FrozenError: can't modify frozen Array
["acil!", "yeni"]
```

JavaScript'tekinden farklı olarak Ruby'de mod yoktur; donmuş nesneye yazmak her zaman hatadır. Ama dondurma burada da sığdır: Dizi dondu, içindeki `"acil"` metni donmadı ve `<<` ile değişti. Ruby'de metinler varsayılan olarak değiştirilebilir olduğu için bu fark önemlidir. Dosyanın başına yazılan `# frozen_string_literal: true` yorumu, o dosyadaki bütün metin değişmezlerini donmuş olarak oluşturur. Böyle bir dosyada `ad = "Ayşe"` tanımından sonra `ad.frozen?` `true` döndürdü ve `ad << " Yılmaz"` `FrozenError: can't modify frozen String` fırlattı; `ad + " Yılmaz"` ise donmamış yeni bir metin üretti. Ruby 3.4'ün sürüm notlarına göre bu yorumu taşımayan dosyalarda metin değişmezlerini değiştirmek artık bir kullanımdan kaldırma uyarısı (**deprecation warning**) üretir; uyarılar varsayılan olarak kapalıdır ve `-W:deprecated` ile açılır.

## Python: `@dataclass(frozen=True)`

Python'da bir nesneyi sonradan dondurmanın genel bir yolu yoktur; dondurma sınıf tanımlanırken seçilir. `dataclasses` modülünün belgesi bunu açıkça söyler: Python'da gerçekten değişmez nesneler oluşturmak mümkün değildir, ama `frozen=True` ile değişmezliği taklit edebilirsiniz. Bu durumda sınıfa, çağrıldığında `FrozenInstanceError` fırlatan `__setattr__` ve `__delattr__` metotları eklenir:

```python
from dataclasses import FrozenInstanceError, dataclass, replace


@dataclass(frozen=True)
class Nokta:
    x: int
    y: int


n = Nokta(1, 2)
try:
    n.x = 5
except FrozenInstanceError as hata:
    print(f"{type(hata).__name__}: {hata}")

print(replace(n, x=5), n, hash(n) == hash(Nokta(1, 2)))

object.__setattr__(n, "x", 99)
print(n)
```

```text
FrozenInstanceError: cannot assign to field 'x'
Nokta(x=5, y=2) Nokta(x=1, y=2) True
Nokta(x=99, y=2)
```

Atama reddedildi; `FrozenInstanceError`, belgesine göre `AttributeError`'ın bir alt sınıfıdır. `replace`, C#'taki `with` gibi farkı taşıyan yeni bir nesne üretti. Belgeye göre `eq` ve `frozen` birlikte açıksa sınıfa bir `__hash__` üretilir; bu yüzden eşit iki nokta aynı karma kodunu verdi ve donmuş nokta sözlük anahtarı olabilir. Son satır ise dondurmanın bir kilit değil bir kural olduğunu gösteriyor: `object.__setattr__` sınıfın `__setattr__`'ını atlayıp alanı doğrudan değiştirdi. Belge, `frozen=True` sınıfların `__init__`'inin de alanları bu yolla yazdığını söyler.

Dondurma burada da sığdır: Donmuş bir veri sınıfının `urunler: list` alanı varsa `s.urunler.append(...)` çalışır ve `hash(s)` `TypeError: unhashable type: 'list'` verir. Sözlükler için iki araç daha vardır. `types.MappingProxyType` (Python 3.3), belgesine göre bir eşlemenin salt okunur vekilidir ve asıl sözlükteki değişiklikleri yansıtan canlı bir görünümdür; C#'taki `AsReadOnly()` gibi davranır. Vekil üzerinden `ayarlar["dil"] = "en"` yazmak `TypeError: 'mappingproxy' object does not support item assignment` verdi, asıl sözlükteki değişiklik ise vekilde hemen göründü. Python 3.15 ile gelen yerleşik `frozendict` ise gerçekten donmuş bir sözlüktür: Belgesine göre `__setitem__`, `pop` ve `update` gibi değiştiren metotları yoktur ve bütün anahtarları ile değerleri karma kodu üretebiliyorsa kendisi de karma kodu üretir. Değişmez küme `frozenset` [Nesnenin değiştirilebilirliği ve değişmezliği](./object-mutability#python-degismez-kap-degistirilebilir-icerik) sayfasında gösterildi.

## C#: dondurmanın karşılıkları

C#'ta ve .NET'te herhangi bir nesneyi sonradan donduran bir `Object.freeze` karşılığı yoktur. Bir nesnenin değişip değişemeyeceğine türü karar verir ve bu karar derleme anında verilir. Derleyicinin korumasının bir sınırı da vardır: Python'daki `object.__setattr__` gibi, yansıma (**reflection**) `readonly` bir alanı bile değiştirebilir:

```csharp
using System.Reflection;

var fiyat = new Para(100m);
FieldInfo alan = typeof(Para).GetField("_tutar", BindingFlags.NonPublic | BindingFlags.Instance)!;
alan.SetValue(fiyat, 1m);
Console.WriteLine(fiyat);

sealed class Para(decimal tutar)
{
    private readonly decimal _tutar = tutar;
    public override string ToString() => $"{_tutar} TL";
}
```

```text
1 TL
```

Yansımanın ayrıntıları İleri Seviye OOP Kavramları bölümünde ele alınacak. Buradaki ders, dondurmanın hiçbir dilde mutlak olmadığıdır: Kural, onu atlamak için özel bir yol kullanmayan kodu korur. C#'ın "bu nesne değişmesin" sorusuna üç cevabı vardır:

1. **Değişmez tasarım.** Nesneyi baştan değişmez yazmak: yalnızca `get` ya da `init` özellikler, `readonly` alanlar, kayıtlar ve `readonly struct`. Kurallar [Değişmez sınıf](../03-class-structure/immutable-class) sayfasında.
2. **Dondurulmuş koleksiyonlar.** .NET 8 ile gelen `FrozenDictionary<TKey, TValue>` ve `FrozenSet<T>`, tek bir koleksiyonu dondurmanın hazır yoludur. Belgesine göre `FrozenSet<T>` seyrek oluşturulup sık kullanılan kümeler için iyileştirilmiştir: Oluşturması görece pahalı, aramaları çok hızlıdır; uygulamanın başında bir kez oluşturulup ömrü boyunca kullanılacak kümeler için idealdir. Örneği ve arayüz üzerinden değiştirme girişiminin `NotSupportedException` alması [Değişmez sınıf](../03-class-structure/immutable-class#dondurulmus-koleksiyonlar-net-8) sayfasında gösterildi.
3. **Dondurulabilir sınıf.** Nesnenin bir süre değişip sonra kilitlenmesi gerekiyorsa `Dondur()` metodu olan bir sınıf yazılır; kalıp [Nesnenin değiştirilebilirliği ve değişmezliği](./object-mutability#dondurulabilir-nesne-aynı-nesne-kilitlenir) sayfasında anlatıldı. WPF'nin `Freezable` sınıfı bu kalıbın .NET'teki örneğidir ([Freezable Objects Overview](https://learn.microsoft.com/en-us/dotnet/desktop/wpf/advanced/freezable-objects-overview)).

Dört dildeki araçları yan yana koyalım:

| Araç | Ne zaman? | Neyi kilitler? | İhlal edilince |
| --- | --- | --- | --- |
| JavaScript `Object.freeze` | Çalışma anında, nesne başına | Kendi özelliklerini (sığ) | Katı modda `TypeError`, gevşek modda sessiz |
| TypeScript `readonly`, `as const` | Derleme anında | Türün izin verdiği yazmaları | Derleme hatası; çalışma anında hiçbir şey |
| Ruby `freeze` | Çalışma anında, nesne başına | Nesnenin kendisini (sığ) | `FrozenError` |
| Python `@dataclass(frozen=True)` | Sınıf tanımında | Alan atamalarını (sığ) | `FrozenInstanceError`; `object.__setattr__` atlar |
| C# değişmez tür | Derleme anında, tür başına | Türün tasarladığı her şeyi | Derleme hatası; yansıma atlar |
| C# `FrozenSet<T>`, `FrozenDictionary` | Oluşturulurken | Koleksiyonun içeriğini | Değiştiren metot yok; arayüzden `NotSupportedException` |

Bir nesneye özellik eklenmesini ve silinmesini engelleyen, ama değerlerinin değişmesine izin veren daha hafif kilitler [Nesne mühürleme](./object-sealing) sayfasında anlatılıyor.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| dondurmak | freeze | Bir nesneyi ekleme, silme ve değer değiştirmeye kapatmak. |
| özellik tanımlayıcısı | property descriptor | Bir özelliğin değerini ve `writable`, `enumerable`, `configurable` bayraklarını taşıyan nesne. |
| genişletilebilir | extensible | Yeni özellik eklenebilen. |
| sığ dondurma | shallow freeze | Yalnızca nesnenin kendi özelliklerini dondurmak. |
| derin dondurma | deep freeze | Nesneden ulaşılan bütün nesneleri özyinelemeli olarak dondurmak. |
| katı mod / gevşek mod | strict mode / sloppy mode | JavaScript'in hataları fırlatan ve sessizce yutan çalışma modları. |
| özel öğe | private element | `#` ile başlayan, özellik olmayan sınıf alanı ya da metodu. |
| iç yuva | internal slot | Dilin bir nesnede tuttuğu, özellik olarak görünmeyen iç veri. |
| kullanımdan kaldırma uyarısı | deprecation warning | Bir davranışın gelecekte değişeceğini bildiren uyarı. |
| dondurulmuş koleksiyon | frozen collection | Bir kez oluşturulan, okumaya göre iyileştirilmiş değişmez koleksiyon (.NET 8). |

## Özet

::: tip Özet
- `Object.freeze` bütün özellikleri `writable: false` ve `configurable: false` yapar, nesneyi genişletilemez kılar ve aynı nesneyi döndürür.
- Donmuş nesneye yazmak katı modda `TypeError` fırlatır, gevşek modda sessizce yok sayılır.
- Dondurma sığdır. Derin dondurma için çizgeyi dolaşmak, döngüleri bir `WeakSet` ile izlemek ve size ait olmayan nesneleri dondurmamak gerekir.
- Donmuş dizide `push`, `sort`, `pop` başarısız olur; `toSorted` ve `with` gibi yeni dizi döndüren metotlar çalışır.
- Yapıcıda `Object.freeze(this)` alt sınıfların alanlarını engeller; `new.target` ile yalnızca son sınıf dondurmalıdır.
- Özel alanlar, `Map`, `Set` ve `Date`'in iç verisi ve erişimcilerin yazdığı dış değişkenler dondurulmaz.
- TypeScript'in `readonly`'si çalışma anında yoktur. Ruby'nin `freeze`'i ve Python'ın `frozen=True`'su çalışma anında çalışır, ama sığdır ve Python'da atlanabilir.
- C#'ta nesneyi sonradan donduran bir araç yoktur; cevap değişmez tasarım, dondurulmuş koleksiyonlar ve dondurulabilir sınıf kalıbıdır.
:::

## Kaynaklar

- [MDN: Object.freeze()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze)
- [TypeScript Handbook: Object Types, readonly Properties](https://www.typescriptlang.org/docs/handbook/2/objects.html)
- [Node.js Documentation: Modules, TypeScript](https://nodejs.org/api/typescript.html)
- [Ruby Documentation: Object#freeze](https://docs.ruby-lang.org/en/master/Object.html#method-i-freeze)
- [Ruby Documentation: FrozenError](https://docs.ruby-lang.org/en/master/FrozenError.html)
- [Ruby 3.4.0 Released (release notes)](https://www.ruby-lang.org/en/news/2024/12/25/ruby-3-4-0-released/)
- [Python: dataclasses, Data Classes](https://docs.python.org/3/library/dataclasses.html)
- [Python: types.MappingProxyType](https://docs.python.org/3/library/types.html#types.MappingProxyType)
- [Python: Built-in Types, Frozen dictionaries](https://docs.python.org/3/library/stdtypes.html)
- [Microsoft Learn: `FrozenSet<T>` Class](https://learn.microsoft.com/en-us/dotnet/api/system.collections.frozen.frozenset-1)
- [Microsoft Learn: Freezable Objects Overview (WPF)](https://learn.microsoft.com/en-us/dotnet/desktop/wpf/advanced/freezable-objects-overview)
