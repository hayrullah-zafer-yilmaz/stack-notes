---
title: Kosinüs benzerliği (Cosine Similarity)
description: Kosinüs benzerliğinin açı sezgisi, iki boyutlu elle çözülmüş örnek, formül, −1 ile 1 arasındaki değerler, uzunluktan bağımsızlık, sayım vektörlerinde kullanım, sıfır vektörü ve yuvarlama tuzakları, kosinüs uzaklığı, yüksek boyutta rastgele vektörler ve ne zaman kullanılacağı.
---

# Kosinüs benzerliği (Cosine Similarity)

Kosinüs benzerliği, metin gömme vektörlerini karşılaştırmanın en yaygın yoludur. Sorduğu soru basittir: iki ok aynı yöne mi bakıyor? Okların uzunluğu hesaba girmez, yalnızca aralarındaki açı önemlidir. Bu sayfada formülü kareli kağıtta elle çözecek, sonra Python'da yazacak, sıfır vektörü ve yuvarlama hatası gibi tuzakları görecek ve kosinüsü ne zaman seçmeniz gerektiğini öğreneceksiniz.

::: info Bu konuda
- Açı sezgisi: aynı yön, dik, zıt yön
- Elle çözülmüş iki boyutlu örnek ve formül
- Python'da kosinüs benzerliği
- Uzunluktan bağımsızlık ve sayım vektörleri
- Sıfır vektörü ve yuvarlama tuzakları
- Kosinüs uzaklığı
- Yüksek boyutta rastgele vektörler
- Ne zaman kullanılır?
:::

## Açı sezgisi

İki boyutlu bir vektörü, başlangıç noktasından çıkan bir ok olarak çizebilirsiniz; `(3, 4)` 3 birim sağa, 4 birim yukarı giden bir oktur. İki ok arasında bir açı vardır. Kosinüs benzerliği bu açıyı bir sayıya çevirir:

- Oklar **aynı yöne** bakıyorsa açı 0 derecedir ve kosinüs **1**'dir.
- Oklar **dik** duruyorsa açı 90 derecedir ve kosinüs **0**'dır.
- Oklar **tam ters yöne** bakıyorsa açı 180 derecedir ve kosinüs **−1**'dir.

Kosinüs, trigonometriden gelen bir fonksiyondur. Burada bilmeniz gereken tek şey yukarıdaki üç değer ve aradaki geçişin düzgün olmasıdır: açı 0'dan 180 dereceye büyüdükçe kosinüs 1'den −1'e doğru azalır. 60 derecede 0,5'tir, 120 derecede −0,5'tir.

<VecCosineAngleDiagram />

Gömme vektörlerinde "yön" anlamın taşındığı yerdir. Bir gömme modeli, benzer anlamdaki metinlerin vektörlerini benzer yönlere yerleştirmeyi öğrenir. Bu yüzden iki metnin anlamca ne kadar yakın olduğunu, vektörleri arasındaki açıyla ölçebilirsiniz. [Gizli boyutlar](../10-large-language-models/hidden-dimensions) sayfasında "kedi" ile "köpek" için 0,99, "kedi" ile "masa" için 0,12 çıkan örnek bu fikre dayanıyordu.

::: tip Akılda tutun
Kosinüs benzerliği iki ok arasındaki açıyı ölçer: aynı yön 1, dik 0, zıt yön −1.
:::

## Elle çözülmüş bir örnek

Açıyı cetvelle ölçmeden kosinüsü hesaplamak mümkündür; gereken üç adım vardır. `a = (3, 4)` ve `b = (4, 3)` vektörlerini kullanalım.

**1. Nokta çarpımı.** Karşılıklı sayıları çarpıp toplayın. Bu işleme nokta çarpımı (**dot product**) denir ve `a · b` diye yazılır:

```text
a · b = 3 × 4 + 4 × 3 = 12 + 12 = 24
```

**2. Uzunluklar.** Bir okun uzunluğu Pisagor bağıntısıyla bulunur: sayıların karelerini toplayıp karekökünü alırsınız. Karekök, kendisiyle çarpılınca o sayıyı veren sayıdır; 5 × 5 = 25 olduğu için 25'in karekökü 5'tir. Uzunluk `|a|` diye yazılır; bu uzunluğa vektörün normu (**norm**) da denir:

```text
|a| = √(3² + 4²) = √(9 + 16) = √25 = 5
|b| = √(4² + 3²) = √(16 + 9) = √25 = 5
```

**3. Bölme.** Nokta çarpımını iki uzunluğun çarpımına bölün:

```text
cos(a, b) = (a · b) / (|a| × |b|) = 24 / (5 × 5) = 24 / 25 = 0,96
```

Sonuç 0,96: iki ok neredeyse aynı yöne bakıyor. Gerçekten de aralarındaki açı yaklaşık 16 derecedir.

Formülün mantığı şudur: nokta çarpımı hem açıya hem de okların uzunluğuna bağlıdır. Uzun oklar büyük bir nokta çarpımı verir. Uzunlukların çarpımına bölmek, uzunluğun etkisini siler ve geriye yalnızca açının etkisi kalır. Nokta çarpımının kendisi [Nokta çarpımı benzerliği](./dot-product-similarity) sayfasında ayrıntılı anlatılıyor.

Boyut sayısı artınca formül değişmez; yalnızca toplanan terim sayısı artar. Üç boyutlu `a = (1, 2, 2)` ve `b = (2, 1, 2)` için `a · b = 2 + 2 + 4 = 8`, `|a| = |b| = √9 = 3` ve kosinüs `8 / 9 ≈ 0,89` olur. 1.536 boyutlu bir gömme vektöründe de aynı üç adım yapılır, yalnızca her adımda 1.536 terim toplanır.

```text
cos(a, b) = (a₁b₁ + a₂b₂ + ... + aₙbₙ) / (√(a₁² + ... + aₙ²) × √(b₁² + ... + bₙ²))
```

::: tip Akılda tutun
Kosinüs = nokta çarpımı ÷ (uzunluk × uzunluk). Bölme, uzunluğun etkisini siler ve yalnızca yönü bırakır.
:::

## Python'da kosinüs benzerliği

Aşağıdaki kod formülü standart kütüphaneyle yazıyor ve `a = (3, 4)` vektörünü dört farklı vektörle karşılaştırıyor. `math.fsum` sayıları kayan nokta yuvarlama hatalarını azaltarak toplar. `math.hypot(*a)` vektörün uzunluğunu verir; `*a` yazımı, demetteki sayıları fonksiyona tek tek argüman olarak geçirir. `math.hypot` Python 3.8'den beri ikiden fazla sayı kabul ediyor. Açıyı bulmak için `math.acos` kosinüsten açıyı radyan olarak geri hesaplar, `math.degrees` da radyanı dereceye çevirir.

```python
import math


def kosinus(a, b):
    nokta = math.fsum(x * y for x, y in zip(a, b))
    return nokta / (math.hypot(*a) * math.hypot(*b))


a = (3, 4)
ornekler = {
    "b (4, 3)": (4, 3),
    "c (-4, 3)": (-4, 3),
    "d (-3, -4)": (-3, -4),
    "e (6, 8)": (6, 8),
}

for ad, v in ornekler.items():
    cos = kosinus(a, v)
    derece = math.degrees(math.acos(cos))
    print(f"a ile {ad:11}: kosinüs = {cos:6.3f}, açı = {derece:5.1f}°")
```

```text
a ile b (4, 3)   : kosinüs =  0.960, açı =  16.3°
a ile c (-4, 3)  : kosinüs =  0.000, açı =  90.0°
a ile d (-3, -4) : kosinüs = -1.000, açı = 180.0°
a ile e (6, 8)   : kosinüs =  1.000, açı =   0.0°
```

`zip(a, b)` iki vektörün karşılıklı sayılarını eşler: `(3, 4)` ve `(4, 3)` için önce `(3, 4)`, sonra `(4, 3)` çiftini verir. Sonuçlar elle bulduklarımızla aynı:

- `b` için 0,96 ve yaklaşık 16 derece.
- `c` için 0. Elle kontrol edin: `3 × (−4) + 4 × 3 = −12 + 12 = 0`. Nokta çarpımı sıfırsa oklar diktir.
- `d` için −1. `d`, `a`'nın tam tersi: her sayının işareti değişmiş.
- `e` için 1. `e = (6, 8)`, `a`'nın iki katı uzunluğunda ama aynı yönde.

Python'da `math.fsum` yerine düz `sum` da kullanılabilir; `fsum` yalnızca çok sayıda küçük sayıyı toplarken biriken yuvarlama hatasını azaltır. Python 3.12'de eklenen `math.sumprod(a, b)` nokta çarpımını tek çağrıda hesaplar; bu sayfadaki örnekler Python 3.10'da da çalışsın diye onu kullanmıyor.

## Uzunluktan bağımsızlık

Son satırdaki `e` sonucu kosinüsün en önemli özelliğini gösteriyor: bir vektörü bir pozitif sayıyla çarpıp uzatmak ya da kısaltmak kosinüsü değiştirmez. Bu özelliğe uzunluktan bağımsızlık denir.

<VecCosineLengthDiagram />

Bu özellik metinlerde neden işe yarar? Bir metni sözcük sayılarıyla temsil ettiğinizi düşünün: her boyut bir sözcük, her sayı o sözcüğün metinde kaç kez geçtiği. Bu tür vektörlere sözcük çantası (**bag of words**) denir; [Vektör temsilleri](./vector-representations) ve [Seyrek gömme vektörleri](./sparse-embeddings) konularında anlatılıyor. Aynı konudaki uzun bir metin, kısa olanından daha büyük sayılar içerir, ama sözcüklerin oranı benzerdir. Kosinüs oranlara baktığı için uzun ve kısa metni yine de benzer bulur.

Aşağıdaki kod, sözcük sayılarını `collections.Counter` ile tutuyor. `Counter`, her öğenin kaç kez geçtiğini sayan bir sözlüktür. `re.findall(r"\w+", ...)` metindeki sözcükleri noktalama işaretlerinden ayırarak bulur. Nokta çarpımında yalnızca iki metinde ortak geçen sözcükler katkı verir (diğerlerinde sayılardan biri sıfırdır), bu yüzden `a.keys() & b.keys()` ile yalnızca ortak sözcükler dolaşılıyor.

```python
import math
import re
from collections import Counter


def sozcuk_sayilari(metin):
    return Counter(re.findall(r"\w+", metin.lower()))


def kosinus_sayim(a, b):
    nokta = math.fsum(a[s] * b[s] for s in a.keys() & b.keys())
    uzunluk_a = math.hypot(*a.values())
    uzunluk_b = math.hypot(*b.values())
    return nokta / (uzunluk_a * uzunluk_b)


kisa = "Kargo geç geldi."
uzun = "Kargo geç geldi. " * 5
baska = "Kargo hızlı geldi, paket sağlam."

v_kisa, v_uzun, v_baska = map(sozcuk_sayilari, (kisa, uzun, baska))
print(v_uzun)
print("kısa ile uzun :", round(kosinus_sayim(v_kisa, v_uzun), 3))
print("kısa ile başka:", round(kosinus_sayim(v_kisa, v_baska), 3))
```

```text
Counter({'kargo': 5, 'geç': 5, 'geldi': 5})
kısa ile uzun : 1.0
kısa ile başka: 0.516
```

Aynı cümleyi beş kez tekrarlayan uzun metin, kısa metinle kosinüs 1,0 aldı: sayılar beş katına çıktı ama oranlar aynı kaldı. Üçüncü cümleyi elle doğrulayabilirsiniz. Ortak sözcükler "kargo" ve "geldi", nokta çarpımı `1 × 1 + 1 × 1 = 2`. Kısa metin üç sözcüklü, uzunluğu `√3`; üçüncü metin beş sözcüklü, uzunluğu `√5`. Sonuç `2 / (√3 × √5) = 2 / √15 ≈ 0,516`.

Sayım vektörlerinde hiç negatif sayı olmaz. İki vektörün bütün sayıları sıfır ya da pozitifse nokta çarpımı da negatif olamaz; bu yüzden kosinüs 0 ile 1 arasında kalır. −1'e kadar inen değerler, negatif sayılar da içeren yoğun gömme vektörlerinde görülür.

<VecCosineScaleDiagram />

::: warning "Hiç ortak sözcük yok" ile "zıt anlam" aynı şey değildir
Sayım vektörlerinde kosinüsün 0 çıkması, iki metnin hiç ortak sözcüğü olmadığı anlamına gelir; anlamlarının zıt olduğu anlamına gelmez. "Kargo gecikti" ile "teslimat geç kaldı" aynı şeyi söyler ama ortak sözcükleri olmadığı için kosinüsleri 0'dır. Gömme modellerinde de −1'e yakın değerler nadirdir ve "zıt anlam" diye okunmamalıdır; zıt anlamlı sözcüklerin vektörleri çoğu zaman birbirine yakın bile çıkar. Bu tuzak [Anlamsal benzerlik](./semantic-similarity) sayfasında ayrıntılı anlatılıyor.
:::

::: tip Akılda tutun
Kosinüs oranlara bakar: bir vektörü uzatmak ya da kısaltmak sonucu değiştirmez. Negatif sayı içermeyen vektörlerde sonuç 0 ile 1 arasındadır.
:::

## Sıfır vektörü ve yuvarlama tuzakları

Formülde bir bölme var; paydada iki uzunluğun çarpımı duruyor. Vektörlerden birinin bütün sayıları sıfırsa, yani bir sıfır vektörü (**zero vector**) varsa, uzunluk 0 olur ve bölme yapılamaz. Sıfır vektörünün bir yönü yoktur, bu yüzden "açısı" da tanımsızdır.

Gerçek sistemlerde sıfır vektörü sandığınızdan sık çıkar: boş bir metin, yalnızca noktalama işaretlerinden oluşan bir metin, sözlükte hiç sözcüğü olmayan bir metnin sayım vektörü ya da hatalı bir veri hattı. İkinci tuzak daha sinsidir: kayan nokta (**floating point**) sayılarla yapılan hesaplar küçük yuvarlama hataları içerir ve bir vektörün kendisiyle kosinüsü 1'i çok az aşabilir. `math.acos` yalnızca −1 ile 1 arasındaki sayıları kabul ettiği için bu küçük taşma bir hataya dönüşür.

Aşağıdaki kod önce iki tuzağa karşı korunan bir fonksiyon yazıyor, sonra korumasız fonksiyonun ne yaptığını gösteriyor:

```python
import math


def kosinus(a, b):
    nokta = math.fsum(x * y for x, y in zip(a, b))
    return nokta / (math.hypot(*a) * math.hypot(*b))


def guvenli_kosinus(a, b):
    uzunluk_a, uzunluk_b = math.hypot(*a), math.hypot(*b)
    if uzunluk_a == 0 or uzunluk_b == 0:
        return None
    nokta = math.fsum(x * y for x, y in zip(a, b))
    return max(-1.0, min(1.0, nokta / (uzunluk_a * uzunluk_b)))


bos = (0.0, 0.0, 0.0)
print(guvenli_kosinus(bos, (1.0, 2.0, 3.0)))  # → None
print(guvenli_kosinus((0.1, 0.7), (0.1, 0.7)))  # → 1.0
print(kosinus(bos, (1.0, 2.0, 3.0)))
# ✗ ZeroDivisionError: division by zero
```

`guvenli_kosinus` iki şey yapıyor. Uzunluklardan biri sıfırsa bir sayı uydurmak yerine `None` döndürüyor; çağıran kod bu durumu ayrıca ele almak zorunda kalıyor. Sonucu da `max(-1.0, min(1.0, ...))` ile −1 ile 1 arasına sıkıştırıyor. Korumasız `kosinus` ise sıfır vektöründe `ZeroDivisionError` veriyor. (Hata mesajı Python 3.15'te böyledir; eski sürümlerde ifade biraz farklı olabilir.)

İkinci tuzağı görmek için `(0.1, 0.7)` vektörünün kendisiyle kosinüsüne bakalım:

```python
import math


def kosinus(a, b):
    nokta = math.fsum(x * y for x, y in zip(a, b))
    return nokta / (math.hypot(*a) * math.hypot(*b))


v = (0.1, 0.7)
print(repr(kosinus(v, v)))  # → 1.0000000000000002
print(math.degrees(math.acos(kosinus(v, v))))
# ✗ ValueError: expected a number in range from -1 up to 1, got 1.0000000000000002
```

Matematikte bir vektörün kendisiyle kosinüsü tam 1'dir. Bilgisayarda ise 0,1 gibi sayılar ikilik sistemde tam olarak yazılamaz ve her işlem küçük bir yuvarlama yapar; sonuç 1'den 0,0000000000000002 kadar büyük çıktı. `math.acos` bu sayıyı tanım aralığının dışında bulup hata verdi. Python 3.14 ve sonrası bu ayrıntılı mesajı yazar; daha eski sürümler yalnızca `ValueError: math domain error` der. Sıkıştırma (`min`/`max`) bu sorunu tamamen çözer.

::: warning Sıfır vektörünü sessizce 0 benzerlikle geçiştirmek
Bazı kütüphaneler sıfır vektörü için hata vermek yerine 0 ya da `nan` (sayı değil, **not a number**) döndürür. `nan` ile yapılan karşılaştırmalar her zaman yanlış döndüğü için, bir sıralamanın içine girdiğinde sonuçları öngörülemez biçimde bozabilir. Boş metinleri vektöre çevirmeden önce ayıklayın ve uzunluğu sıfır olan vektörleri indekse hiç eklemeyin.
:::

::: tip Akılda tutun
Sıfır vektörünün yönü yoktur; kosinüsü tanımsızdır. Kosinüsten açı hesaplayacaksanız sonucu önce −1 ile 1 arasına sıkıştırın.
:::

## Kosinüs uzaklığı

Bazı kütüphaneler ve vektör veritabanları benzerlik yerine uzaklıkla çalışır. Kosinüs benzerliğini uzaklığa çevirmenin yaygın yolu onu 1'den çıkarmaktır:

```text
kosinüs uzaklığı = 1 − cos(a, b)
```

Aynı yöndeki vektörler için 0, dik vektörler için 1, zıt vektörler için 2 çıkar. Sıralama tersine döner: artık küçük sayı "daha yakın" demektir. Kosinüs uzaklığı pratikte çok kullanılır, ama matematiksel anlamda gerçek bir uzaklık (metrik) değildir; üçgen eşitsizliğini bozabilir. Bunun bir örneği ve neden önemli olduğu [Vektör benzerliği](./vector-similarity) sayfasında anlatılıyor.

Vektörler birim uzunluktaysa, yani her birinin uzunluğu 1 ise, kosinüs uzaklığı Öklid uzaklığıyla doğrudan bağlantılıdır: `|a − b|² = 2 − 2 cos(a, b)`. Bu bağıntının nereden geldiği [Öklid uzaklığı](./euclidean-distance) sayfasında elle gösteriliyor.

## Yüksek boyutta rastgele vektörler

İki boyutta iki rastgele ok çoğu zaman belirgin bir açı yapar; aynı yöne ya da ters yöne yakın bakmaları şaşırtıcı değildir. Boyut sayısı arttıkça durum değişir: rastgele seçilmiş iki vektör neredeyse her zaman birbirine **dike yakın** çıkar. Aşağıdaki kod bunu gösteriyor. `random.gauss(0, 1)`, ortalaması 0 olan, çoğunlukla −2 ile 2 arasında kalan rastgele sayılar üretir. `random.seed(42)` aynı rastgele sayıların her çalıştırmada yeniden üretilmesini sağlar.

```python
import math
import random


def kosinus(a, b):
    nokta = math.fsum(x * y for x, y in zip(a, b))
    return nokta / (math.hypot(*a) * math.hypot(*b))


random.seed(42)
for boyut in (2, 10, 100, 1000):
    degerler = []
    for _ in range(200):
        a = [random.gauss(0, 1) for _ in range(boyut)]
        b = [random.gauss(0, 1) for _ in range(boyut)]
        degerler.append(abs(kosinus(a, b)))
    print(f"{boyut:5} boyut: ortalama |kosinüs| = {sum(degerler) / len(degerler):.3f}")
```

```text
    2 boyut: ortalama |kosinüs| = 0.662
   10 boyut: ortalama |kosinüs| = 0.266
  100 boyut: ortalama |kosinüs| = 0.079
 1000 boyut: ortalama |kosinüs| = 0.024
```

Her boyut için 200 rastgele vektör çifti üretildi ve kosinüslerin mutlak değerlerinin (işaretleri atılmış hallerinin) ortalaması alındı. 2 boyutta ortalama 0,66; 1.000 boyutta 0,02. Bunun nedeni şudur: nokta çarpımındaki binlerce terimin bir kısmı pozitif, bir kısmı negatiftir ve rastgele vektörlerde bunlar birbirini büyük ölçüde götürür.

Bu gözlemin pratik bir sonucu var: binlerce boyutlu bir uzayda iki vektörün belirgin biçimde aynı yöne bakması tesadüf değildir. 1.000 boyutta 0,3 gibi küçük görünen bir kosinüs bile, rastgele çiftlerin ortalamasının (0,024) çok üstündedir. Bazı modeller ise vektörlerini uzayın dar bir bölgesine yerleştirir ve ilgisiz metinler bile yüksek kosinüsler alır; örneğin `multilingual-e5-base` modelinin kartı, kosinüs skorlarının 0,7 ile 1,0 arasında toplanmasının beklenen bir davranış olduğunu yazar. Bu yüzden "0,8 yüksek bir benzerliktir" gibi genel bir kural yoktur; her modelin kendi ölçeği vardır. Uzayın bu geometrisi [Gömme uzayları](./embedding-spaces) konusunda, eşik seçmek ise [Anlamsal benzerlik](./semantic-similarity) konusunda anlatılıyor.

::: tip Akılda tutun
Yüksek boyutta rastgele iki vektör neredeyse diktir. Kosinüs değerlerini modelden modele aynı ölçekte okumayın.
:::

## Ne zaman kullanılır?

Kosinüs benzerliği şu durumlarda doğal seçimdir:

- **Metin gömme vektörleri.** Çoğu metin gömme modeli kosinüs benzerliğiyle kullanılmak üzere eğitilir. OpenAI'nin gömme rehberi (2026) de kosinüs benzerliğini önerir ve ölçü seçiminin genellikle çok fark yaratmadığını not eder.
- **Uzunluğun anlam taşımadığı vektörler.** Sözcük sayıları ya da TF-IDF ağırlıkları gibi, uzunluğun yalnızca metnin uzunluğunu yansıttığı durumlarda kosinüs bu etkiyi siler.
- **Farklı kaynaklardan gelen vektörlerin yönü önemliyse.** Bir kısa sorgu ile uzun bir belgeyi karşılaştırırken, uzunluk farkının sonucu ezmesini istemezsiniz.

Uzunluğun bilinçli olarak bilgi taşıdığı durumlarda (örneğin bir öneri sisteminde ürünün popülerliği) kosinüs bu bilgiyi atar; o zaman nokta çarpımı daha uygundur. Ayrıntılar [Nokta çarpımı benzerliği](./dot-product-similarity) sayfasında.

Bir performans notu: vektörler önceden birim uzunluğa getirilirse kosinüsün paydası 1 olur ve kosinüs düz bir nokta çarpımına dönüşür. Milyonlarca vektörle çalışan sistemler bu yüzden vektörleri bir kez normalleştirir ve sonra yalnızca nokta çarpımı hesaplar. OpenAI belgeleri (2026) kendi gömme vektörlerinin zaten 1 uzunluğunda döndüğünü ve bu yüzden kosinüsün yalnızca nokta çarpımıyla biraz daha hızlı hesaplanabileceğini belirtir. Bu teknik [Vektör normalleştirme](./vector-normalization) sayfasında anlatılıyor.

::: tip Akılda tutun
Metin gömme vektörleri için varsayılan ölçü kosinüstür. Vektörleri bir kez normalleştirirseniz kosinüs, ucuz bir nokta çarpımına dönüşür.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Kosinüs benzerliği | cosine similarity | İki vektör arasındaki açının kosinüsü; −1 ile 1 arası. |
| Nokta çarpımı | dot product | Karşılıklı sayıların çarpımlarının toplamı, `a · b`. |
| Norm, uzunluk | norm, magnitude | Bir vektörün uzunluğu; sayıların karelerinin toplamının karekökü. |
| Karekök | square root | Kendisiyle çarpılınca verilen sayıyı veren sayı. |
| Sıfır vektörü | zero vector | Bütün sayıları sıfır olan, yönü tanımsız vektör. |
| Kosinüs uzaklığı | cosine distance | `1 − kosinüs`; 0 ile 2 arası. |
| Sözcük çantası | bag of words | Metni sözcük sayılarıyla temsil eden vektör. |
| Kayan nokta sayısı | floating point number | Bilgisayarın ondalıklı sayıları sınırlı duyarlıkla tuttuğu biçim. |
| Uzunluktan bağımsızlık | scale invariance | Vektörü uzatıp kısaltmanın sonucu değiştirmemesi. |

## Özet

::: tip Özet
- Kosinüs benzerliği iki ok arasındaki açıya bakar: aynı yön 1, dik 0, zıt yön −1.
- Formül: `cos(a, b) = (a · b) / (|a| × |b|)`. `(3, 4)` ile `(4, 3)` için `24 / 25 = 0,96`.
- Bir vektörü uzatmak kosinüsü değiştirmez; bu yüzden uzun ve kısa metinler adil karşılaştırılır.
- Negatif sayı içermeyen vektörlerde (sayım, TF-IDF) kosinüs 0 ile 1 arasındadır; 0 "hiç ortak sözcük yok" demektir, "zıt anlam" değil.
- Sıfır vektörünün kosinüsü tanımsızdır; yuvarlama hatası kosinüsü 1'in az üstüne çıkarabilir, `math.acos` öncesinde sıkıştırın.
- Kosinüs uzaklığı `1 − kosinüs`tür ve gerçek bir metrik değildir.
- Yüksek boyutta rastgele vektörler neredeyse diktir; kosinüs değerlerinin ölçeği modelden modele değişir.
:::

## Kaynaklar

- [Python belgeleri: math modülü (hypot, fsum, acos, sumprod)](https://docs.python.org/3/library/math.html)
- [Python 3.14'teki yenilikler: math modülünde daha ayrıntılı hata mesajları](https://docs.python.org/3/whatsnew/3.14.html)
- [Wikipedia: Cosine similarity](https://en.wikipedia.org/wiki/Cosine_similarity)
- [OpenAI API belgeleri: Embeddings (2026)](https://developers.openai.com/api/docs/guides/embeddings)
- [Hugging Face: intfloat/multilingual-e5-base model kartı](https://huggingface.co/intfloat/multilingual-e5-base)
