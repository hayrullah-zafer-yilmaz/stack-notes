---
title: Köşeli parantezler (Square Brackets)
description: Köşeli parantezin dizi değişmezi, boşluklu diziler ve sondaki virgül, indeksle erişim, nokta ve köşeli parantez gösterimi, hesaplanan özellik adları, dizi yapı bozma, opsiyonel erişim, düzenli ifade karakter sınıfı ve string indeksleme olarak görevleri; arr[-1] ve satır başı ASI tuzakları.
---

# Köşeli parantezler (Square Brackets)

**Köşeli parantez** (**square bracket**, kısaca **bracket**), `[` ve `]` işaretleridir. JavaScript'te iki büyük görevi vardır: **dizi** (**array**) oluşturmak ve bir değerin **özelliğine** (**property**) adı hesaplanarak erişmek. Bunların yanında hesaplanan özellik adlarında, dizi yapı bozmada ve düzenli ifadelerin karakter sınıflarında da kullanılır. Süslü ve normal parantezde olduğu gibi, köşeli parantezin anlamını da yazıldığı yer belirler.

::: info Bu konuda
- Köşeli parantezin görevleri ve motorun onları nasıl ayırt ettiği
- Dizi değişmezi, boşluklar (**holes**) ve sondaki virgül
- İndeksle erişim, sınır dışı indeksler ve `length`
- Nokta ve köşeli parantez gösterimi: ne zaman hangisi?
- Köşeli parantezin içindeki değerin özellik anahtarına çevrilmesi
- Hesaplanan özellik adları: `{ [anahtar]: 1 }`
- Dizi yapı bozma ve `[a, b] = [b, a]` ile değer takası
- Opsiyonel erişim `?.[ ]`
- `arr[-1]` tuzağı ve `at()` yöntemi
- String indeksleme ve UTF-16 kod birimleri
- Düzenli ifadelerde karakter sınıfı `[a-z]`
- Satır başındaki `[` ile ASI tuzağı
:::

## Köşeli parantezin görevleri

| Görev | Örnek | ECMA-262'deki adı | Sürüm |
| --- | --- | --- | --- |
| Dizi değişmezi | `[1, 2, 3]` | ArrayLiteral | ES3 (1999) |
| Özelliğe erişim | `dizi[0]`, `nesne['ad']` | MemberExpression | ES1 |
| Hesaplanan özellik adı | `{ [anahtar]: 1 }` | ComputedPropertyName | ES2015 |
| Dizi yapı bozma | `const [a, b] = dizi` | ArrayBindingPattern, ArrayAssignmentPattern | ES2015 |
| Opsiyonel erişim | `dizi?.[0]` | OptionalChain | ES2020 |
| Karakter sınıfı | `/[a-z]/` | CharacterClass (düzenli ifade dilbilgisi) | ES3 (1999) |

Motor için ayrım basittir: `[` bir **ifade başında** (atamanın sağında, bir argüman olarak, bir operatörden sonra) görülürse yeni bir dizi başlar. Bir **ifadenin hemen ardından** (bir addan, bir `)`'dan, bir `]`'dan sonra) görülürse önceki değerin bir özelliğine erişilir. Bildirim ya da atamanın **sol tarafında** görülürse bir yapı bozma kalıbıdır. Bu son iki kural, sayfanın sonunda anlatılan ASI tuzağının da kaynağıdır.

## Dizi değişmezi

Köşeli parantezlerin arasına virgülle ayrılmış değerler yazmak yeni bir **dizi** oluşturur. Bu yazıma **dizi değişmezi** (**array literal**) denir:

```js
const bos = []
const sayilar = [10, 20, 30]
const karisik = [1, 'iki', true, null, { ad: 'Ada' }, [5, 6]] // her tür değer, iç içe dizi
const hesaplanan = [1 + 1, Math.max(3, 7)]                      // elemanlar herhangi bir ifade olabilir
const birlesik = [...sayilar, 40]                                // yayma (spread), ES2015

console.log(sayilar.length) // → 3
console.log(birlesik)       // → [10, 20, 30, 40]
```

Diziler ilerleyen bölümlerde ayrıntılı anlatılacak. Köşeli parantez açısından bilmeniz gerekenler şunlardır:

- Her `[...]` değerlendirildiğinde **yeni** bir dizi oluşur: `[] === []` sonucu `false`'tur.
- Elemanlar soldan sağa değerlendirilir.
- `[3]` "tek elemanı 3 olan dizi" demektir. `Array(3)` ise **üç boş yuvalı** bir dizi oluşturur. İkisini karıştırmayın.

### Boşluklar (holes)

İki virgülün arasına hiçbir şey yazmazsanız o indekste **eleman oluşmaz**. Dizide bir **boşluk** (**hole**) kalır; standarttaki adı **Elision**'dır. Böyle dizilere **seyrek dizi** (**sparse array**) denir:

```js
const dizi = [1, , 3]

console.log(dizi.length)       // → 3
console.log(dizi[1])           // → undefined
console.log(1 in dizi)         // → false (1 numaralı özellik hiç yok)
console.log(Object.keys(dizi)) // → ['0', '2']
console.log(dizi)              // Node.js: [ 1, <1 empty item>, 3 ]   Chrome: [1, empty, 3]
```

`dizi[1]` okununca `undefined` gelmesi, orada `undefined` değerli bir eleman olduğu anlamına **gelmez**; orada hiçbir şey yoktur ve var olmayan bir özelliği okumak `undefined` verir. Bu ayrım, dizi yöntemlerinin davranışında ortaya çıkar:

<ArrayHolesDiagram />

| İşlem | Boşluğa ne yapar? |
| --- | --- |
| `forEach`, `filter`, `some`, `every`, `reduce` | Atlar; geri çağırma fonksiyonu boşluk için hiç çalışmaz. |
| `map` | Atlar ama sonuç dizisinde boşluğu korur: `[1, , 3].map(x => x * 2)` → `[2, <boş>, 6]` |
| `for…of`, yayma `[...dizi]`, `Array.from` | `undefined` gibi okur: `[...[1, , 3]]` → `[1, undefined, 3]` |
| `for…in`, `Object.keys` | Boşluğu görmez (özellik yoktur). |
| `JSON.stringify` | `null` yazar: `'[1,null,3]'` |
| `includes(undefined)` | `true` (boşluğu `undefined` sayar) |
| `indexOf(undefined)` | `-1` (boşluğu atlar) |

::: warning Boşluklar hem hata kaynağıdır hem yavaştır
Boşluklu diziler, yöntemlere göre değişen davranışlar yüzünden şaşırtıcı sonuçlar verir. Üstelik V8, bir dizide boşluk olduğunu öğrendiği anda onu daha yavaş bir saklama biçimine (**HOLEY** elements kind) geçirir ve dizi bir daha "dolu" (**PACKED**) biçime dönmez. Boşluk bırakmak yerine değeri açıkça yazın: `[1, undefined, 3]` ya da `[1, null, 3]`. Kasıtlı olarak boşluk bırakıyorsanız (örneğin yapı bozmada bir elemanı atlamak için) bu açıkça okunmalıdır.
:::

### Sondaki virgül

Son elemandan sonra yazılan **tek** virgül yok sayılır ve uzunluğu artırmaz. Dizi değişmezi standarda ES3 (1999) ile girdi ve sondaki virgül o günden beri serbesttir:

```js
const renkler = [
  'kırmızı',
  'yeşil',
  'mavi',   // sondaki virgül (trailing comma): yok sayılır
]

console.log(renkler.length) // → 3
console.log([1, 2,].length)  // → 2
console.log([1, 2, ,].length) // → 3 (son virgül yok sayılır, öncekiler bir boşluk oluşturur)
console.log([,].length)      // → 1
console.log([, ,].length)    // → 2
```

Sondaki virgül, satır eklerken sürüm kontrolündeki farkın (**diff**) tek satır kalmasını sağlar; bu yüzden çok satırlı dizilerde yaygın olarak kullanılır. JSON ise sondaki virgüle izin vermez: `JSON.parse('[1,2,]')` → `SyntaxError`.

## İndeksle erişim

Bir ifadenin hemen ardından gelen köşeli parantez, o değerin bir özelliğini okur ya da yazar. Dizilerde bu özellikler **indekslerdir** (**index**) ve sıfırdan başlar:

```js
const meyveler = ['elma', 'armut', 'kiraz']

console.log(meyveler[0])                   // → elma (ilk eleman)
console.log(meyveler[meyveler.length - 1]) // → kiraz (son eleman)
console.log(meyveler[5])                   // → undefined (hata yok)

meyveler[1] = 'ayva'                       // yazma
console.log(meyveler)                      // → ['elma', 'ayva', 'kiraz']

const matris = [[1, 2], [3, 4]]
console.log(matris[1][0])                  // → 3 (iç içe erişim: önce satır, sonra sütun)
```

Sınır dışı bir indeksi okumak hata vermez, `undefined` verir. Sınır dışı bir indekse **yazmak** ise diziyi büyütür ve aradaki yuvaları boşluk olarak bırakır:

```js
const dizi = [1, 2, 3]
dizi[10] = 4

console.log(dizi.length) // → 11
console.log(dizi)        // → [ 1, 2, 3, <7 empty items>, 4 ]
```

::: details Motorun bakış açısı: dizi indeksi aslında bir özellik adıdır
ECMA-262'de bir dizi, özel bir `length` davranışı olan sıradan bir nesnedir (**Array exotic object**). İndeksler de aslında özellik adlarıdır: `dizi[0]` yazdığınızda `0` sayısı `'0'` metnine çevrilir ve o adlı özellik aranır. Bu yüzden `dizi[0]` ile `dizi['0']` aynı şeydir. Bir özellik adının "dizi indeksi" sayılması için 0 ile 2³² − 2 arasında bir tamsayının metin karşılığı olması gerekir; yalnızca bu adlar `length` değerini etkiler.

Bu tanım bir modeldir; motorlar dizileri gerçekte bir sözlük olarak saklamaz. V8, tamsayı indeksli elemanları ayrı ve bitişik bir bellek alanında (**elements backing store**) tutar ve dizinin içeriğine göre farklı saklama biçimleri (**elements kinds**) seçer. Ayrıntılar için [JavaScript Engine](../01-introduction/javascript-engine) sayfasına ve V8'in "Elements kinds" yazısına bakın.
:::

### `arr[-1]` tuzağı ve `at()`

Python gibi dillerde `liste[-1]` son elemanı verir. JavaScript'te vermez. Köşeli parantezin içindeki `-1`, `'-1'` metnine çevrilir ve bu adla sıradan bir özellik aranır. Diziler negatif indeks tanımaz:

```js
const harfler = ['a', 'b', 'c']

console.log(harfler[-1])      // → undefined
harfler[-1] = 'z'             // ✗ eleman değil, '-1' adlı bir özellik eklenir
console.log(harfler.length)   // → 3 (değişmedi)
console.log(Object.keys(harfler)) // → ['0', '1', '2', '-1']
```

Sondan saymak için ES2022'de gelen `at()` yöntemini kullanın. `at()` negatif bir sayı aldığında ona dizinin uzunluğunu ekler:

```js
console.log(harfler.at(-1))  // → 'c' (3 + (-1) = 2)
console.log(harfler.at(-3))  // → 'a'
console.log(harfler.at(-4))  // → undefined (sınır dışı)
console.log('merhaba'.at(-1)) // → 'a' (string'lerde de çalışır)
```

<NegativeIndexDiagram />

## Nokta ve köşeli parantez gösterimi

Bir nesnenin özelliğine iki yoldan erişilir:

```js
const kullanici = { ad: 'Ada', 'dogum-yili': 1815 }

console.log(kullanici.ad)               // nokta gösterimi (dot notation)       → Ada
console.log(kullanici['ad'])            // köşeli parantez gösterimi (bracket notation) → Ada
console.log(kullanici['dogum-yili'])    // → 1815
```

İki gösterim aynı özelliğe ulaşır ama çalışma biçimleri farklıdır:

- **Nokta gösteriminde** noktadan sonraki yazı bir **tanımlayıcı adıdır** (**IdentifierName**) ve **olduğu gibi** özellik adı olur. Değerlendirilmez; `kullanici.ad` her zaman `'ad'` adlı özelliği okur.
- **Köşeli parantez gösteriminde** parantezin içi bir **ifadedir** (**expression**). Önce hesaplanır, sonra çıkan değer bir **özellik anahtarına** (**property key**) çevrilir. ECMA-262 bu çeviriye `ToPropertyKey` der: Symbol değerler olduğu gibi kalır, geri kalan her şey metne çevrilir.

<DotBracketAccessDiagram />

```js
const alan = 'ad'

console.log(kullanici.alan)   // → undefined ('alan' adlı özellik yok)
console.log(kullanici[alan])  // → Ada      (alan değişkeninin değeri: 'ad')
console.log(kullanici['alan']) // → undefined (metin 'alan')
```

Bu üç satırı ayırt edebilmek, köşeli parantezi anlamanın özüdür.

### Ne zaman hangisi?

| Durum | Gösterim | Örnek |
| --- | --- | --- |
| Ad geçerli bir tanımlayıcı ve önceden biliniyor | Nokta (daha kısa, daha okunur) | `ayar.tema` |
| Ad bir değişkende ya da çalışma anında hesaplanıyor | Köşeli parantez | `ayar[secilenAlan]` |
| Ad tire, boşluk ya da tanımlayıcıda geçersiz bir karakter içeriyor | Köşeli parantez | `basliklar['content-type']` |
| Ad bir rakamla başlıyor ya da sayı | Köşeli parantez | `sonuclar[2026]`, `nesne['1a']` |
| Anahtar bir Symbol | Köşeli parantez | `nesne[Symbol.iterator]` |
| Ad bir anahtar sözcük (`class`, `if`, `default`) | İkisi de olur (ES5'ten beri) | `nesne.class`, `nesne.default` |

```js
nesne.1a         // SyntaxError: Invalid or unexpected token
nesne.content-type // nesne.content - type olarak okunur (çıkarma işlemi!)
```

İkinci satır özellikle sinsidir: hata vermez, `nesne.content` değerinden `type` adlı değişkeni çıkarmaya çalışır (`type` yoksa `ReferenceError`).

ESLint'in `dot-notation` kuralı, köşeli parantezin gereksiz olduğu yerde (`ayar['tema']`) nokta gösterimini önerir.

### Anahtarın metne çevrilmesi

Köşeli parantez içindeki değer metne çevrildiği için farklı görünen anahtarlar aynı özelliği gösterebilir:

```js
const kayit = {}

kayit[1] = 'bir'
console.log(kayit['1'])      // → bir (1 ve '1' aynı anahtar)

kayit[true] = 'doğru'
console.log(Object.keys(kayit)) // → ['1', 'true']

const a = { id: 1 }
const b = { id: 2 }
kayit[a] = 'A'
kayit[b] = 'B'               // ✗ ikisi de '[object Object]' anahtarına yazar
console.log(kayit[a])        // → B
```

::: warning Nesneyi anahtar olarak kullanmak istiyorsanız `Map` kullanın
Sıradan nesnelerde bütün anahtarlar metne ya da Symbol'e çevrilir; iki farklı nesne aynı `'[object Object]'` anahtarına düşer. Nesneleri anahtar olarak kullanmak için `Map` gerekir. Ancak `Map`'e köşeli parantezle yazmak da yanlıştır: `harita['a'] = 1` bir Map girdisi değil, Map nesnesinin üzerinde sıradan bir özellik oluşturur. `harita.get('a')` sonucu `undefined` olur, `harita.size` `0` kalır. Map'te `set()` ve `get()` kullanın.
:::

::: info Özel alanlara köşeli parantezle erişilemez
Sınıflardaki özel alanlar (**private field**, ES2022) yalnızca `this.#sayac` biçiminde yazılabilir. `this['#sayac']` yazımı özel alana değil, adı `'#sayac'` metni olan sıradan bir özelliğe erişir.
:::

## Hesaplanan özellik adları

ES2015'ten önce, adı bir değişkende duran özelliği olan bir nesne oluşturmak için önce boş nesne oluşturup sonra köşeli parantezle yazmak gerekirdi. ES2015, nesne değişmezinin içinde de köşeli parantez kullanmaya izin verdi. Buna **hesaplanan özellik adı** (**computed property name**) denir:

```js
const alan = 'puan'
const onEk = 'kullanici'

const kayit = {
  [alan]: 90,                   // 'puan': 90
  [`${onEk}Adi`]: 'ada',        // 'kullaniciAdi': 'ada'
  ['toplam' + 1]: 5,            // 'toplam1': 5
  [Symbol.iterator]() {},       // Symbol anahtarlı metot
}

console.log(kayit.puan, kayit.kullaniciAdi, kayit.toplam1) // → 90 ada 5
```

Köşeli parantezin içi, nesne oluşturulurken **bir kez** ve soldan sağa değerlendirilir; sonucu yine `ToPropertyKey` ile anahtara çevrilir. Aynı yazım sınıf üyelerinde de geçerlidir: `class A { [ad]() {} }`.

Hesaplanan ad ile köşeli parantezsiz adın farkına dikkat edin: `{ alan: 90 }` yazmak `'alan'` adlı bir özellik oluşturur; `{ [alan]: 90 }` ise `alan` değişkeninin değerini ad olarak kullanır.

## Dizi yapı bozma

Bir bildirimin ya da atamanın **sol tarafındaki** köşeli parantez, bir dizi oluşturmaz; sağdaki değerin elemanlarını sırasıyla değişkenlere dağıtır. Buna **dizi yapı bozma** (**array destructuring**, ES2015) denir:

```js
const renkler = ['kırmızı', 'yeşil', 'mavi', 'sarı']

const [ilk, ikinci] = renkler           // ilk = 'kırmızı', ikinci = 'yeşil'
const [, , ucuncu] = renkler            // boşlukla eleman atlama: ucuncu = 'mavi'
const [a, b, c, d, e = 'yok'] = renkler // varsayılan değer: e = 'yok'
const [bas, ...kalanlar] = renkler      // kalan (rest): ['yeşil', 'mavi', 'sarı']

function koordinat([x, y]) {            // parametrede yapı bozma
  return x + y
}
console.log(koordinat([3, 4]))          // → 7
```

Dizi yapı bozma, nesne yapı bozmanın aksine **konuma** göre çalışır ve aslında dizilerle sınırlı değildir: sağ taraf yinelenebilir (**iterable**) her değer olabilir. `const [x, y] = 'ab'` yazımı `x = 'a'`, `y = 'b'` verir.

### Değer takası: `[a, b] = [b, a]`

Yapı bozma, iki değişkenin değerini geçici değişken olmadan değiştirmeyi sağlar:

```js
let a = 1
let b = 2

;[a, b] = [b, a]

console.log(a, b) // → 2 1
```

Motor önce sağdaki `[b, a]` dizisini oluşturur (o anki değerlerle: `[2, 1]`), sonra bu dizinin elemanlarını soldaki kalıba sırasıyla atar. Satırın başındaki noktalı virgül süs değildir; bir sonraki bölümde nedenini göreceksiniz.

## Satır başındaki `[` ile ASI tuzağı

Motor, bir satırın sonuna yalnızca bir sonraki token'ı önceki satırla birleştiremediğinde noktalı virgül ekler (bkz. [Otomatik noktalı virgül ekleme (ASI)](./asi)). `[` işareti bir ifadenin ardından gelebildiği için (özelliğe erişim), satır başındaki `[` hiçbir zaman ASI'yi tetiklemez; önceki satırın devamı sayılır:

```js
let a = 1
let b = 2
[a, b] = [b, a]
// ReferenceError: Cannot access 'b' before initialization
```

Motor ikinci ve üçüncü satırı `let b = 2[a, b] = [b, a]` olarak okur: `2` sayısının bir özelliğine erişilmek istenir, köşeli parantezin içindeki `a, b` bir virgül operatörüdür ve `b` daha başlatılmadan okunduğu için hata oluşur. Hata mesajı, sorunun gerçek nedeniyle hiç ilgisiz görünür; bu tuzağı tanımak bu yüzden önemlidir.

Aynı şey satır başında bir dizi değişmeziyle işlem yaparken de olur:

```js
const ad = 'Ada'
[1, 2].forEach(n => console.log(n))
// TypeError: ... .forEach is not a function
```

Burada motor `'Ada'[1, 2].forEach(…)` okur: virgül operatörü `2` verir, `'Ada'[2]` → `'a'` olur ve `'a'.forEach` bir fonksiyon değildir.

::: tip Kural
Noktalı virgül kullanmayan bir tarzda yazıyorsanız `[`, `(` ya da `` ` `` ile başlayan her satırın başına `;` koyun: `;[a, b] = [b, a]`. Noktalı virgül kullanıyorsanız önceki satırı `;` ile bitirmeniz yeter.
:::

## Opsiyonel erişim: `?.[ ]`

Opsiyonel zincirlemenin (**optional chaining**, ES2020) köşeli parantezli biçimi, değer `null` ya da `undefined` ise erişimi atlar ve `undefined` döndürür:

```js
const yanit = { veriler: null }

console.log(yanit.veriler?.[0])     // → undefined (hata yok)
console.log(yanit.veriler[0])       // TypeError: Cannot read properties of null (reading '0')

const alan = 'ad'
const kisi = undefined
console.log(kisi?.[alan])           // → undefined
```

Yazımda `?.` ile `[` arasındaki nokta zorunludur. `dizi?[0]` yazımı opsiyonel erişim değildir; motor `?` işaretini koşul operatörünün (**conditional operator**, `a ? b : c`) başlangıcı sayar ve iki noktayı bulamayınca hata verir.

## String indeksleme

String'ler de köşeli parantezle indekslenebilir (ES5 ile standartlaştı; daha önce `charAt()` kullanılırdı):

```js
const kelime = 'merhaba'

console.log(kelime[0])          // → m
console.log(kelime[kelime.length - 1]) // → a
console.log(kelime[20])         // → undefined
console.log(kelime.charAt(20))  // → '' (charAt sınır dışında boş string verir)
```

String'ler **değiştirilemez** (**immutable**) değerlerdir. Bir indekse yazmak string'i değiştirmez:

```js
let s = 'merhaba'
s[0] = 'M'
console.log(s) // → merhaba (gevşek modda sessizce yok sayılır)
```

```js
'use strict'
const s = 'merhaba'
s[0] = 'M' // TypeError: Cannot assign to read only property '0' of string 'merhaba'
```

Gevşek moddaki sessizlik ile katı moddaki hata arasındaki fark, [Katı mod (Strict Mode)](./strict-mode) sayfasında anlatılan "sessiz hataların hataya dönüşmesi" kuralının bir örneğidir.

::: warning İndeks karakteri değil, UTF-16 kod birimini verir
JavaScript string'leri UTF-16 **kod birimlerinden** (**code unit**) oluşur. 0xFFFF'ten büyük kod noktalı karakterler (birçok emoji, bazı tarihi yazılar) iki kod birimi kaplar. Köşeli parantez bu çiftin yalnızca yarısını verir:

```js
const yuz = '😀'

console.log(yuz.length)     // → 2
console.log(yuz[0])         // → '\ud83d' (yarım karakter, tek başına anlamsız)
console.log([...yuz].length) // → 1 (yayma, kod noktalarına göre böler)
console.log(yuz.at(0))      // → '\ud83d' (at() de kod birimiyle çalışır)
```

Bu konunun ayrıntısı, vekil çiftleri (**surrogate pairs**) başlığıyla [Kaçış karakterleri](./escape-characters) sayfasındadır.
:::

## Düzenli ifadelerde karakter sınıfı

Düzenli ifade desenlerinde köşeli parantez, **karakter sınıfı** (**character class**) oluşturur: "bu karakterlerden herhangi biri" demektir. Desenin dilbilgisi JavaScript'inkinden ayrıdır; ayrıntılar ilerleyen bölümlerde anlatılacak:

| Yazım | Anlamı |
| --- | --- |
| `[aeiou]` | Listelenen karakterlerden biri |
| `[a-z]` | `a` ile `z` arasındaki karakterlerden biri (aralık, **range**) |
| `[a-zA-Z0-9_]` | Birden çok aralık bir arada |
| `[^0-9]` | Rakam **olmayan** herhangi bir karakter (baştaki `^` sınıfı tersine çevirir) |
| `[.]` | Nokta karakterinin kendisi (sınıfın içinde `.` özel anlamını kaybeder) |
| `[\]]` | `]` karakterinin kendisi (kaçırılması gerekir) |

```js
console.log(/^[a-z]+$/.test('merhaba'))  // → true
console.log(/^[a-z]+$/.test('merhabâ'))  // → false (â, a-z aralığında değil)
console.log(/[^0-9]/.test('2026'))       // → false (rakam olmayan karakter yok)
```

::: warning `[a-z]` Türkçe harfleri kapsamaz
Aralıklar Unicode kod noktası sırasına göre çalışır. `ç`, `ğ`, `ı`, `ö`, `ş`, `ü` harfleri `a`–`z` aralığının dışındadır. Bütün harfleri yakalamak için `u` bayrağıyla Unicode özellik kaçışını kullanın: `/^\p{L}+$/u.test('çiğköfte')` → `true`. ES2024'te gelen `v` bayrağı ise karakter sınıflarında küme işlemlerine izin verir: `/[\p{L}--[a-z]]/v` "a–z dışındaki harfler" demektir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Köşeli parantez | Square bracket | `[` ve `]` işaretleri. |
| Dizi değişmezi | Array literal | Yeni bir dizi oluşturan `[ … ]` ifadesi. |
| Boşluk | Hole / elision | Dizi değişmezinde iki virgül arasında boş bırakılan, eleman içermeyen yuva. |
| Seyrek dizi | Sparse array | Boşluk içeren dizi. |
| Sondaki virgül | Trailing comma | Son elemandan sonra yazılan, yok sayılan virgül. |
| İndeks | Index | Dizide elemanın sıfırdan başlayan sıra numarası. |
| Nokta gösterimi | Dot notation | `nesne.ad` biçimindeki erişim; ad olduğu gibi alınır. |
| Köşeli parantez gösterimi | Bracket notation | `nesne[ifade]` biçimindeki erişim; ifade hesaplanır. |
| Özellik anahtarı | Property key | Bir özelliğin adı: string ya da Symbol. |
| Hesaplanan özellik adı | Computed property name | Nesne değişmezinde `[ifade]: değer` biçimindeki ad. |
| Dizi yapı bozma | Array destructuring | Yinelenebilir bir değerin elemanlarını konuma göre değişkenlere dağıtma. |
| Yinelenebilir | Iterable | `for…of` ile gezilebilen değer (dizi, string, Map…). |
| Opsiyonel zincirleme | Optional chaining | `?.[ ]` ile null/undefined güvenli erişim. |
| Kod birimi | Code unit | UTF-16'da 16 bitlik birim; string indeksleri bunu sayar. |
| Karakter sınıfı | Character class | Düzenli ifadede `[ … ]` ile yazılan karakter kümesi. |

## Özet

::: tip Özet
- `[` ifade başında dizi değişmezi, bir ifadenin ardından özelliğe erişim, atamanın sol tarafında yapı bozma kalıbıdır.
- `[1, , 3]` bir boşluk içerir: orada `undefined` değerli bir eleman değil, hiçbir eleman yoktur. Sondaki tek virgül yok sayılır.
- Sınır dışı okuma `undefined` verir; sınır dışı yazma diziyi büyütüp boşluk bırakır.
- Nokta gösteriminde ad olduğu gibi alınır; köşeli parantezde içerik hesaplanır ve `ToPropertyKey` ile string ya da Symbol'e çevrilir. `nesne[1]` ile `nesne['1']` aynıdır.
- Ad değişkende, geçersiz karakterli, rakamla başlayan ya da Symbol ise köşeli parantez gerekir.
- `{ [anahtar]: 1 }` hesaplanan özellik adıdır (ES2015).
- `arr[-1]` son elemanı vermez; `'-1'` adlı özelliği arar. Sondan saymak için `arr.at(-1)` (ES2022) kullanın.
- String indeksi UTF-16 kod birimini verir; string'e indeksle yazılamaz.
- `[` ile başlayan satır önceki satırın devamı sayılır; noktalı virgülsüz tarzda başına `;` koyun.
- `/[a-z]/` bir karakter sınıfıdır ve Türkçe harfleri kapsamaz.
:::

## Kaynaklar

- [MDN: Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [MDN: Property accessors](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/Property_accessors)
- [MDN: Object initializer](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/Object_initializer)
- [MDN: Destructuring assignment](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment)
- [MDN: Array.prototype.at()](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Array/at)
- [MDN: Indexed collections](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Indexed_collections)
- [MDN: Character class](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Regular_expressions/Character_class)
- [ECMA-262: Array Initializer](https://tc39.es/ecma262/#sec-array-initializer)
- [ECMA-262: Property Accessors](https://tc39.es/ecma262/#sec-property-accessors)
- [ECMA-262: Array Exotic Objects](https://tc39.es/ecma262/#sec-array-exotic-objects)
- [V8 blog: Elements kinds in V8](https://v8.dev/blog/elements-kinds)
- [javascript.info: Arrays](https://javascript.info/array)
