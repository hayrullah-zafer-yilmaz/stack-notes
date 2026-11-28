---
title: Sınıf alanları (Class Fields)
description: "Sınıf gövdesinde bildirilen alanlar; JavaScript'in ES2022 ile gelen genel ve # ile başlayan özel alanları, #alan in nesne ile marka denetimi, TypeScript'in yalnızca tür denetiminde uygulanan private'ı, .NET tasarım kılavuzuna göre alan ve özellik seçimi, C# ile JavaScript arasındaki başlatma sırası farkı."
---

# Sınıf alanları (Class Fields)

Bir sınıfın gövdesine, metotların dışına yazılan değişkenlere alan (**field**) denir. C#'ta alanlar dilin ilk sürümünden beri sınıf tanımının bir parçasıdır ve [Alan](../02-core-concepts/field) konusunda ayrıntılı anlatıldı. JavaScript ise sınıf gövdesinde alan bildirmeyi ancak ES2022 ile kazandı; TypeScript de kendi `private` sözcüğünü getirdi.

Bu sayfa üç dili yan yana koyar. Alanlar nesnenin neresinde durur, gizlilikleri kim tarafından ve ne zaman uygulanır, C#'ta bir veriyi alan olarak mı özellik olarak mı açmalısınız ve türetilmiş bir sınıfın nesnesi kurulurken alanlar hangi sırayla dolar?

::: info Bu konuda
- C#'ta alan: kısa bir hatırlatma
- JavaScript'te genel sınıf alanları (ES2022)
- `#` ile özel alanlar: çalışma anında gizlilik
- `#alan in nesne` ile marka denetimi
- TypeScript'in `private`'ı: yalnızca tür denetiminde
- C#'ta alan mı, özellik mi? Tasarım kılavuzu ve bir JSON örneği
- Başlatma sırası: C# ile JavaScript'in farkı
:::

## C#'ta alan: kısa bir hatırlatma

[Alan](../02-core-concepts/field) konusunda öğrendiklerinizi kısaca toparlayalım. C#'ta bir alan, sınıfın içinde doğrudan bildirilen bir değişkendir ve nesne yaşadığı sürece yaşar. Değer verilmezse türünün varsayılan değeriyle başlar; bildirildiği satırdaki başlatıcı yapıcıdan önce çalışır. Alanlar `private` tutulur ve `_camelCase` adlandırılır. `readonly` bir alana yalnızca bildirimde ya da yapıcıda değer verilebilir; `const` ve `static readonly` ise sınıfa ait sabitler içindir.

Bu sayfa için önemli olan bir nokta daha var: C#'ta bir sınıfın hangi alanlara sahip olduğu derleme anında kesinleşir. Derleyici her alanın adını, türünü ve erişim düzeyini bilir; sınıfın dışından `private` bir alana erişen satırı `CS0122` hatasıyla reddeder ([Sınıf](../02-core-concepts/class#varsayılan-erisim-duzeyleri)). Program çalışırken bir nesneye yeni alan eklenemez. Bu sabit yapının bellekteki karşılığı [Örnek özellikleri](./instance-properties) sayfasında anlatılıyor. JavaScript'te ise durum çok farklıdır.

## JavaScript'te genel sınıf alanları

ES2015 ile gelen `class` yazımında sınıf gövdesine yalnızca metotlar yazılabiliyordu. Bir nesnenin verisi yapıcının içinde, `this.deger = 0` gibi atamalarla oluşturulurdu. TC39'un tamamlanmış öneriler listesine göre sınıf alanları (**class fields**) 2022'de standarda girdi. Artık alanlar sınıf gövdesinde, C#'takine benzer biçimde bildirilebilir:

```javascript
class Sayac {
  deger = 0
  adim = 1
  gecmis = []
  arttirOk = () => { this.deger += this.adim }

  arttir() {
    this.deger += this.adim
  }
}

const a = new Sayac()
const b = new Sayac()
a.arttir()
a.gecmis.push('ilk')

console.log(a.deger, b.deger)
console.log(a.gecmis, b.gecmis)
console.log(Object.keys(a))
console.log(a.arttir === b.arttir)
console.log(a.arttirOk === b.arttirOk)
```

```text
1 0
[ 'ilk' ] []
[ 'deger', 'adim', 'gecmis', 'arttirOk' ]
true
false
```

Çıktıdan üç şey öğreniyoruz:

- **Her alan, her nesnenin kendi özelliğidir.** `Object.keys(a)` dört alanı da listeledi. `a.deger` 1 olurken `b.deger` 0 kaldı.
- **Alan başlatıcısı her nesne için yeniden çalışır.** `gecmis = []` her `new Sayac()` çağrısında yeni bir dizi üretti; `a`'nın dizisine eklenen eleman `b`'ninkinde görünmedi. Python'da aynı yazım tek bir listeyi bütün nesnelere paylaştırır; bu fark [Statik özellikler](./static-properties) sayfasında gösteriliyor.
- **Metot ile ok fonksiyonu alanı farklı yerde durur.** `arttir` bir metottur; sınıfın prototipinde bir kez bulunur ve bütün nesneler onu paylaşır (`true`). `arttirOk` ise değeri bir ok fonksiyonu (**arrow function**) olan bir alandır; her nesne kendi kopyasını taşır (`false`). Ok fonksiyonu `this`'i tanımlandığı yere bağladığı için React bileşenlerinde sık görülür, ama yüz nesne yüz fonksiyon demektir.

MDN'nin açıkladığı bir ayrıntı daha var: Sınıf alanları nesneye atama ile değil, `Object.defineProperty` ile aynı anlamda bir **tanımlama** ile eklenir. Bu yüzden alt sınıfta bildirilen bir alan, taban sınıftaki aynı adlı `set` erişimcisini çalıştırmaz.

## `#` ile özel alanlar

Bir alanın adının başına `#` koyduğunuzda, o alan özel alan (**private field**) olur. MDN'ye göre bu gizlilik JavaScript'in kendisi tarafından uygulanır: Özel bir alana yalnızca onu tanımlayan sınıfın gövdesinden, nokta yazımıyla erişilebilir.

```javascript
class Hesap {
  #bakiye = 0
  sahip

  constructor(sahip) {
    this.sahip = sahip
  }

  yatir(tutar) {
    if (tutar <= 0) throw new RangeError('Tutar pozitif olmalı.')
    this.#bakiye += tutar
  }

  get bakiye() {
    return this.#bakiye
  }
}

const hesap = new Hesap('Ayşe')
hesap.yatir(500)

console.log(hesap.bakiye)
console.log(Object.keys(hesap))
console.log(JSON.stringify(hesap))
console.log(hesap)
console.log(hesap['#bakiye'])
```

```text
500
[ 'sahip' ]
{"sahip":"Ayşe"}
Hesap { sahip: 'Ayşe' }
undefined
```

`#bakiye` nesnenin içinde duruyor; `yatir` onu artırdı, `bakiye` erişimcisi okudu. Ama dışarıya bakan hiçbir araç onu görmedi: `Object.keys`, `JSON.stringify` ve Node.js'in `console.log` çıktısı yalnızca `sahip`'i gösterdi. `hesap['#bakiye']` de `undefined` verdi, çünkü `#bakiye` bir metin anahtarı değildir; `'#bakiye'` adlı, var olmayan sıradan bir özelliği sordunuz. MDN bu yüzden bunlara "özel özellik" demekten kaçınır: Özel alanların JavaScript özelliklerinin sahip olduğu tanımlayıcıları yoktur; numaralandırılamaz, silinemez ve hiçbir `Object` metoduyla görülemezler.

Sınıfın dışından `#bakiye`'ye erişmeye çalışırsanız program hiç başlamaz:

```javascript
class Hesap {
  #bakiye = 0
}

const hesap = new Hesap()
console.log(hesap.#bakiye)
```

```text
console.log(hesap.#bakiye)
                 ^

SyntaxError: Private field '#bakiye' must be declared in an enclosing class
```

Bu bir **sözdizimi hatasıdır** (**syntax error**): Node.js dosyayı ayrıştırırken hatayı buldu ve tek satır çalıştırmadı. C#'taki `CS0122` derleme hatasının JavaScript'teki en yakın karşılığıdır.

### Marka denetimi: `#alan in nesne`

Özel alanların ikinci bir kuralı vardır. Sınıfın içinden bile olsa, alanı **taşımayan** bir nesnenin özel alanını okumaya çalışmak `undefined` vermez, hata fırlatır. Aşağıdaki `Para` sınıfının `esitMi` metodu, kendisine verilen nesnenin gerçekten bir `Para` olduğunu varsayıyor:

```javascript
class Para {
  #kurus

  constructor(kurus) {
    this.#kurus = kurus
  }

  static paraMi(nesne) {
    return #kurus in nesne
  }

  esitMi(diger) {
    return this.#kurus === diger.#kurus
  }
}

const on = new Para(1000)
const sahte = Object.create(Para.prototype)

console.log(sahte instanceof Para)
console.log(Para.paraMi(on), Para.paraMi(sahte))
console.log(on.esitMi(new Para(1000)))
console.log(on.esitMi(sahte))
```

```text
true
true false
true
TypeError: Cannot read private member #kurus from an object whose class did not declare it
    at Para.esitMi (...)
```

- `sahte`, prototipi `Para.prototype` olan ama `Para`'nın yapıcısından hiç geçmemiş bir nesnedir. `instanceof` yalnızca prototip zincirine baktığı için kandırıldı ve `true` dedi.
- `#kurus in nesne` ise nesnenin bu sınıfın yapıcısından geçip `#kurus` alanını gerçekten aldığını sorar. Bu sorguya marka denetimi (**brand check**) denir: Alan, nesnenin üzerindeki bir marka gibidir. `on` için `true`, `sahte` için `false` döndü. TC39 listesine göre bu yazım da 2022'de standarda girdi.
- `on.esitMi(sahte)` satırında `sahte.#kurus` okunmaya çalışıldı ve `TypeError` fırlatıldı.

Düzeltme, karşılaştırmadan önce markayı denetlemektir: `return #kurus in diger && this.#kurus === diger.#kurus`. Bu değişiklikle son satır hata yerine `false` yazdırır:

```text
true
true false
true
false
```

## TypeScript'in `private`'ı

TypeScript'in kendi `private` sözcüğü de vardır ve JavaScript'in `#` alanlarıyla aynı sınıfta kullanılabilir. Aradaki farkı görmek için aşağıdaki dosyayı Node.js 24 ile `node hesap.ts` komutuyla çalıştıralım. Node.js tür bilgisini silip kalanı JavaScript olarak çalıştırır; belgesine göre hiçbir tür denetimi yapmaz:

```typescript
class Hesap {
  private bakiye = 0
  #pin = '1234'

  yatir(tutar: number): void {
    this.bakiye += tutar
  }
}

const hesap = new Hesap()
hesap.yatir(500)

console.log(hesap.bakiye)
console.log(hesap['bakiye'])
console.log(Object.keys(hesap))
console.log(JSON.stringify(hesap))
```

```text
500
500
[ 'bakiye' ]
{"bakiye":500}
```

- `console.log(hesap.bakiye)` satırını TypeScript'in tür denetleyicisi (`tsc`) reddeder, çünkü `bakiye` `private`'tır. Ama Node.js denetim yapmadığı için satır çalıştı ve 500 yazdı. TypeScript el kitabı bunu açıkça söyler: `private` ve `protected` yalnızca tür denetimi sırasında uygulanır.
- `hesap['bakiye']` yazımı ise el kitabına göre tür denetiminde bile kabul edilir. El kitabı bu yüzden TypeScript'in `private`'ını **yumuşak gizlilik** (**soft private**) olarak adlandırır.
- `Object.keys` ve `JSON.stringify` `bakiye`'yi gösterdi: Tür bilgisi silinince `private bakiye` sıradan bir özellik olur. `#pin` ise hiçbirinde görünmedi.

El kitabı iki yolu şöyle karşılaştırır: JavaScript'in `#` alanları derlemeden sonra da gizli kalır ve köşeli parantez gibi kaçış yolları sunmaz; bu **sert gizliliktir** (**hard private**). Değerleri kötü niyetli koddan korumanız gerekiyorsa el kitabı çalışma anında gizlilik sağlayan yolları, örneğin `#` alanlarını önerir.

<OopClassFieldsPrivacyDiagram />

::: warning Node.js, TypeScript'in her sözdizimini silemez
Node.js'in tür silme özelliği yalnızca silinince geride geçerli JavaScript bırakan yazımları destekler. TypeScript'in yapıcı parametresini doğrudan alana çeviren **parametre özellikleri** (**parameter properties**) yeni kod ürettiği için desteklenmez:

```typescript
class Hesap {
  constructor(private sahip: string) {}
}
```

```text
SyntaxError [ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX]: TypeScript parameter property is not supported in strip-only mode
```

Node.js belgesi, bu tür yazımları çalıştırmadan önce yakalamak için `tsconfig.json`'da `erasableSyntaxOnly` ayarını önerir. Alanı sınıf gövdesinde açıkça bildirip yapıcıda atamak her iki ortamda da çalışır.
:::

## C#'ta alan mı, özellik mi?

C#'a dönelim. Bir veriyi dışarıya `public` bir alanla da açabilirsiniz, bir özellikle de. .NET'in tasarım kılavuzu (Framework Design Guidelines) bu konuda nettir. Gerekçesini kapsülleme ilkesinden çıkarır: Bir tür, alanlarının adı ya da türü değiştiğinde türün kendi üyeleri dışında hiçbir kodu bozmayacak biçimde tasarlanmalıdır. Kılavuza göre bu yorum, bütün alanların `private` olması gerektiği anlamına gelir. Kurallar şunlardır:

- **`public` ya da `protected` örnek alanı yazmayın.** Alanlara erişimi özelliklerle verin.
- **Hiç değişmeyecek sabitler için `const` alan kullanın.** Kılavuz, derleyicinin `const` değerleri çağıran koda doğrudan yazdığını hatırlatır; bu yüzden değeri sonradan değiştirmek uyumluluğu bozar.
- **Önceden tanımlı nesneler için `public static readonly` alan kullanın.** `string.Empty` ve `TimeSpan.Zero` bu kalıptadır; yansımayla sorduğumuzda ikisi de `static`, `readonly` ve `public` alan çıktı.
- **Değiştirilebilir türdeki nesneleri `readonly` alanlara koymayın.** `readonly` alanın başka bir nesneyi göstermesini engeller, nesnenin içinin değişmesini engellemez ([Alan](../02-core-concepts/field#readonly-degismezlik-demek-degildir)).

Alan ile özellik arasındaki fark yalnızca bir tasarım tercihi değildir; .NET'in kütüphaneleri ikisine farklı davranır. Aşağıdaki program aynı noktayı bir kez alanlarla, bir kez özelliklerle JSON'a çeviriyor, sonra yansımayla `private` bir alanı okuyor:

```csharp
#:property PublishAot=false

using System.Reflection;
using System.Text.Json;

Console.WriteLine(JsonSerializer.Serialize(new NoktaAlan { X = 3, Y = 4 }));
Console.WriteLine(JsonSerializer.Serialize(new NoktaOzellik { X = 3, Y = 4 }));

var hesap = new Hesap();
hesap.Yatir(500);
FieldInfo alan = typeof(Hesap).GetField("_bakiye", BindingFlags.Instance | BindingFlags.NonPublic)!;
Console.WriteLine(alan.GetValue(hesap));

class NoktaAlan
{
    public int X;
    public int Y;
}

class NoktaOzellik
{
    public int X { get; set; }
    public int Y { get; set; }
}

class Hesap
{
    private decimal _bakiye;

    public void Yatir(decimal tutar) => _bakiye += tutar;
}
```

```text
{}
{"X":3,"Y":4}
500
```

İlk satır bir yönergedir. Microsoft'un belgesine göre .NET 10 ile gelen tek dosyalı uygulamalar varsayılan olarak yerel AOT (**native AOT**) derlemeye göre hazırlanır ve bu ayar, JSON kütüphanesinin yansımayla çalışan yolunu kapatır. `#:property PublishAot=false` bu ayarı kapatır; normal bir proje dosyasıyla çalışan uygulamalarda gerekmez.

- **`NoktaAlan` boş bir JSON nesnesi oldu.** Microsoft'un belgesine göre `System.Text.Json` varsayılan olarak alanları yazmaz; alanların da yazılması için `JsonSerializerOptions.IncludeFields` ayarı ya da `[JsonInclude]` niteliği gerekir. `public` alan kullanan bir sınıf, bir web API'sinin cevabına konduğunda istemciye sessizce boş bir nesne gidebilir.
- **`NoktaOzellik` beklendiği gibi yazıldı.** Serileştirici, bir nesnenin verisini varsayılan olarak `public` özelliklerinden okur.
- **Yansıma `private` alanı okudu.** C#'ın `private`'ını derleyici uygular; yansıma ise derleyiciden geçmez. `private` kodun yanlış kullanımına karşı bir korumadır, bir güvenlik sınırı değildir. Bu açıdan TypeScript'in `private`'ına JavaScript'in `#` alanlarından daha yakındır.

::: tip Akılda tutun
C#'ta örnek alanlarını her zaman `private` tutun ve dışarıya açılacak veriyi özellikle verin. `public` alan yalnızca `const` sabitler ve `public static readonly` hazır nesneler için kabul görür.
:::

## Başlatma sırası: C# ile JavaScript'in farkı

[Nesne başlatma](../02-core-concepts/object-initialization#baslatma-sırası) konusunda C#'ın başlatma sırasını gördünüz: Türetilmiş sınıfın alan başlatıcıları, taban sınıfın yapıcısından **önce** çalışır. JavaScript bu konuda ters yoldan gider. MDN'ye göre türetilmiş bir sınıfın alanları `super()` çağrısı **döndükten sonra** eklenir; bu yüzden taban sınıfın yapıcısı türetilmiş sınıfın alanlarını göremez.

Farkı aynı yapıdaki iki programla görelim. Taban sınıfın yapıcısı, alt sınıfın ezdiği bir metodu çağırıyor; metot da alt sınıfın bir alanını okuyor:

```javascript
class Bildirim {
  constructor() {
    console.log(`Hazırlanıyor: ${this.ozet()}`)
  }

  ozet() {
    return 'genel bildirim'
  }
}

class EpostaBildirimi extends Bildirim {
  kanal = 'e-posta'

  ozet() {
    return `kanal: ${this.kanal}`
  }
}

const bildirim = new EpostaBildirimi()
console.log(`Hazır: ${bildirim.ozet()}`)
```

```text
Hazırlanıyor: kanal: undefined
Hazır: kanal: e-posta
```

```csharp
var bildirim = new EpostaBildirimi();
Console.WriteLine($"Hazır: {bildirim.Ozet()}");

class Bildirim
{
    public Bildirim()
    {
        Console.WriteLine($"Hazırlanıyor: {Ozet()}");
    }

    public virtual string Ozet() => "genel bildirim";
}

class EpostaBildirimi : Bildirim
{
    private readonly string _kanal = "e-posta";

    public override string Ozet() => $"kanal: {_kanal}";
}
```

```text
Hazırlanıyor: kanal: e-posta
Hazır: kanal: e-posta
```

İki dilde de taban yapıcı, nesnenin gerçek türündeki metodu çağırdı. Fark, o anda alanın dolu olup olmamasındadır. C#'ta `_kanal = "e-posta"` başlatıcısı taban yapıcıdan önce çalıştığı için metot doğru değeri gördü. JavaScript'te `kanal` alanı henüz eklenmemişti; metot `undefined` gördü.

<OopClassFieldsInitOrderDiagram />

C#'ın sırası yalnızca **alan başlatıcılarını** kapsar. Değer türetilmiş sınıfın yapıcı gövdesinde atanıyorsa C# da onu taban yapıcıda göremez; [Nesne başlatma](../02-core-concepts/object-initialization#yapıcıda-sanal-metot-cagırmak) konusundaki `NullReferenceException` örneği bunu gösteriyordu. İki dilde de geçerli kural aynıdır: Yapıcıdan, alt sınıfların ezebileceği bir metodu çağırmayın. Metotları ezmek ve sanal çağrılar Metot Kavramları bölümünde ayrıntılı ele alınacak.

JavaScript'in sırası TypeScript'te ikinci bir tuzak doğurur. Alt sınıfta bir alanı yeniden bildirmek, örneğin türünü daraltmak için, taban yapıcının verdiği değeri siler:

```typescript
class Hayvan {
  ad: string

  constructor(ad: string) {
    this.ad = ad
  }
}

class Kopek extends Hayvan {
  ad: string
}

console.log(new Hayvan('Pamuk').ad)
console.log(new Kopek('Karabaş').ad)
```

```text
Pamuk
undefined
```

`Kopek`'teki `ad: string` satırı yalnızca bir tür bildirimi gibi görünür, ama JavaScript'te bir alan bildirimidir. Taban yapıcı `ad`'a "Karabaş" yazdı; `super()` döndükten sonra `Kopek`'in alanı eklendi ve başlatıcısı olmadığı için değeri `undefined` yaptı. TypeScript el kitabı bu durumu anlatır ve çözüm olarak `declare` sözcüğünü önerir: `declare ad: string` yazıldığında satır yalnızca tür bilgisi olur ve çalışma anında hiçbir şey üretmez. Bu değişiklikle aynı program `Pamuk` ve `Karabaş` yazdırır.

::: warning Taban sınıfın alanını alt sınıfta yeniden bildirmeyin
JavaScript ve TypeScript'te alt sınıfta yazılan her alan bildirimi, taban yapıcı bittikten sonra çalışan bir atamadır ve taban yapıcının verdiği değerin üzerine yazar. Yalnızca türü daraltmak istiyorsanız TypeScript'te `declare` kullanın; değeri değiştirmek istiyorsanız bunu alt sınıfın yapıcısında, `super()`'dan sonra açıkça yapın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| sınıf alanı | class field | Sınıf gövdesinde, metotların dışında bildirilen değişken. |
| genel alan | public field | Herkesin okuyup yazabildiği alan; JavaScript'te nesnenin sıradan bir özelliği olur. |
| özel alan | private field | JavaScript'te `#` ile başlayan, yalnızca sınıfın gövdesinden erişilen alan. |
| marka denetimi | brand check | `#alan in nesne` ile nesnenin o sınıfın yapıcısından geçip geçmediğini sormak. |
| ok fonksiyonu | arrow function | `() => ...` yazımıyla tanımlanan, `this`'i çevresinden alan fonksiyon. |
| yumuşak gizlilik | soft private | Yalnızca tür denetiminde uygulanan, çalışma anında aşılabilen gizlilik (TypeScript `private`). |
| sert gizlilik | hard private | Çalışma anında da uygulanan, kaçış yolu olmayan gizlilik (JavaScript `#`). |
| tür silme | type stripping | TypeScript kodundaki tür bilgilerini silip kalanı JavaScript olarak çalıştırmak. |
| parametre özelliği | parameter property | TypeScript'te `constructor(private x: T)` yazımıyla parametreyi alana çevirmek. |
| sözdizimi hatası | syntax error | Kod ayrıştırılırken bulunan, programın hiç çalışmamasına yol açan hata. |
| yansıma | reflection | Program çalışırken türlerin üyelerini, gizli olanlar dahil, inceleme araçları. |
| yerel AOT | native AOT | Uygulamayı önceden makine koduna derleyen .NET yayımlama biçimi. |

## Özet

::: tip Özet
- C#'ta alanlar sınıf tanımının sabit bir parçasıdır; derleyici her alanı bilir ve `private` erişimi `CS0122` ile reddeder.
- JavaScript, sınıf gövdesinde alan bildirmeyi ES2022 ile kazandı. Her alan her nesnenin kendi özelliğidir ve başlatıcısı her nesne için yeniden çalışır.
- `#` ile başlayan alanları JavaScript motoru korur: Sınıfın dışından erişim sözdizimi hatasıdır ve hiçbir `Object` metodu onları göremez.
- `#alan in nesne`, nesnenin gerçekten o sınıfın yapıcısından geçip geçmediğini sorar; `instanceof`'tan daha güvenilir bir denetimdir.
- TypeScript'in `private`'ı yalnızca tür denetiminde uygulanır; çalışma anında sıradan bir özelliktir. Gerçek gizlilik için `#` alanlarını kullanın.
- .NET tasarım kılavuzu `public` ya da `protected` örnek alanını yasaklar; dışarıya açılan veri özellik olmalıdır. `System.Text.Json` da varsayılan olarak alanları yazmaz.
- C#'ta türetilmiş sınıfın alan başlatıcıları taban yapıcıdan önce, JavaScript'te `super()` döndükten sonra çalışır. Alt sınıfta yeniden bildirilen bir alan, taban yapıcının verdiği değeri siler.
:::

## Kaynaklar

- [MDN: Public class fields](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Public_class_fields)
- [MDN: Private elements](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_properties)
- [TC39: Finished Proposals](https://github.com/tc39/proposals/blob/main/finished-proposals.md)
- [TypeScript Handbook: Classes](https://www.typescriptlang.org/docs/handbook/2/classes.html)
- [Node.js: Modules, TypeScript](https://nodejs.org/api/typescript.html)
- [Microsoft Learn: Field Design (Framework Design Guidelines)](https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/field)
- [Microsoft Learn: Include fields in serialization (System.Text.Json)](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/fields)
- [Microsoft Learn: File-based apps](https://learn.microsoft.com/en-us/dotnet/core/sdk/file-based-apps)
