---
title: Softmax olasılıkları (Softmax Probabilities)
description: Logitleri olasılığa çevirme sorunu ve basit bölmenin neden işe yaramadığı, softmax formülünün adım adım hesabı, özellikleri, kaydırma ve ölçekleme etkisi, adının ve fikrin kökeni, büyük sayılarda taşma ve en büyüğü çıkararak kararlı hesap, 16 bitlik sayılar, log-softmax, eksi sonsuzla maskeleme ve iki seçenekli durumda sigmoid.
---

# Softmax olasılıkları (Softmax Probabilities)

Bir LLM her adımda sözlüğündeki her token'a ham bir puan, yani bir logit verir. Ama bir token seçmek ya da modelin ne kadar emin olduğunu ölçmek için puan değil, olasılık gerekir. Puanları toplamı 1 olan olasılıklara çeviren fonksiyonun adı **softmax**'tır. Bu sayfada softmax'ın neden böyle tanımlandığını, adım adım nasıl hesaplandığını, hangi özelliklere sahip olduğunu ve bilgisayarda yazarken neden küçük bir hileye ihtiyaç duyduğunu göreceksiniz.

::: info Bu konuda
- Sorun: eksi de olabilen puanlar olasılığa nasıl çevrilir?
- Softmax formülü ve Python'da adım adım hesap
- Özellikleri: sıralamayı korur, kaydırmaya duyarsızdır, ölçeklemeye duyarlıdır
- Adı ve kökeni: "yumuşak maksimum", Boltzmann ve Bridle
- Büyük sayılarda taşma, en büyüğü çıkarma hilesi ve 16 bitlik sayılar
- Log-softmax: log olasılıkları doğrudan hesaplamak
- Eksi sonsuzla maskeleme ve bütün token'lar maskelenirse ne olur?
- İki seçenekli durumda softmax ve sigmoid
:::

## Sorun: puanları olasılığa çevirmek

[Logit değerleri](./logits) konusunda, bir modelin "kedi" bağlamından sonra beş token'a şu ham puanları verdiğini gördük. Sayılar örnek olarak seçilmiştir; gerçek bir modelden alınmamıştır:

| Token | süt | uyudu | mama | su | kemik |
| --- | --- | --- | --- | --- | --- |
| Logit | 2,1 | 1,6 | 0,88 | −0,22 | −1,02 |

Bu puanlardan bir **olasılık dağılımı** (**probability distribution**) elde etmek istiyoruz. Bir dağılımın iki kuralı vardır: her değer 0 ile 1 arasındadır ve değerlerin toplamı 1'dir.

İlk akla gelen yol, her puanı puanların toplamına bölmektir. Deneyelim:

```python
logitler = {"süt": 2.1, "uyudu": 1.6, "mama": 0.88, "su": -0.22, "kemik": -1.02}

toplam = sum(logitler.values())
print({t: round(z / toplam, 3) for t, z in logitler.items()})
# → {'süt': 0.629, 'uyudu': 0.479, 'mama': 0.263, 'su': -0.066, 'kemik': -0.305}
```

Sonuçların toplamı 1 tutuyor ama "su" ve "kemik" eksi çıktı. Eksi olasılık anlamsızdır. Ayrıca puanların toplamı 0'a yakın olsaydı bölme patlardı; puanlar 1 ve −1 olsaydı toplam 0 olur ve bölme hiç yapılamazdı. Puanları önce pozitif yapmanın bir yolunu bulmamız gerekiyor.

## Softmax formülü

Softmax, her puanı pozitif yapmak için onun **üstelini** alır: e^z. Burada e ≈ 2,718 sayısıdır ve doğal logaritmanın tabanıdır. Üstel fonksiyonun iki işe yarar özelliği vardır: sonucu her zaman pozitiftir ve girdisi büyüdükçe hızla büyür. Sonra bu pozitif değerler toplamlarına bölünür:

> softmax(z_i) = e^(z_i) / (e^(z_1) + e^(z_2) + ... + e^(z_n))

PyTorch belgeleri de fonksiyonu aynı şekilde tanımlar ve çıktısının her elemanının [0, 1] aralığında olduğunu ve toplamının 1 olduğunu belirtir.

Hesabı üç adımda yapalım: üstelleri al, topla, böl.

```python
import math

def softmax_adim_adim(logitler):
    usler = {t: math.exp(z) for t, z in logitler.items()}   # 1. her logitin üstelini al
    toplam = sum(usler.values())                            # 2. hepsini topla
    for t, z in logitler.items():
        print(f"{t:6} z = {z:5.2f}   e^z = {usler[t]:6.3f}   p = {usler[t] / toplam:.3f}")
    print("toplam e^z =", round(toplam, 3))
    return {t: u / toplam for t, u in usler.items()}        # 3. toplama böl

olasiliklar = softmax_adim_adim(logitler)
print(round(sum(olasiliklar.values()), 10))
```

```text
süt    z =  2.10   e^z =  8.166   p = 0.489
uyudu  z =  1.60   e^z =  4.953   p = 0.297
mama   z =  0.88   e^z =  2.411   p = 0.144
su     z = -0.22   e^z =  0.803   p = 0.048
kemik  z = -1.02   e^z =  0.361   p = 0.022
toplam e^z = 16.693
1.0
```

Tabloyu satır satır okuyun. "süt" logiti 2,1'dir ve e^2,1 ≈ 8,166 eder. Beş üstelin toplamı 16,693'tür. "süt"ün olasılığı 8,166 / 16,693 ≈ 0,489 olur. Eksi logitler de pozitif bir üstel aldı: e^(−1,02) ≈ 0,361. Bu yüzden "kemik" küçük ama sıfırdan büyük bir olasılık (0,022) aldı. Son satır, olasılıkların toplamının 1 olduğunu doğruluyor. `round(..., 10)`, ondalıklı sayılardaki çok küçük yuvarlama farklarını gizlemek için kullanıldı.

<LlmSoftmaxBarsDiagram />

Gerçek bir LLM'de aynı hesap her adımda sözlüğün tamamı için yapılır. 2019'da yayımlanan GPT-2'nin sözlüğünde 50.257 token vardır; yani her token üretiminde 50.257 üstel alınır, toplanır ve bölünür.

::: tip Akılda tutun
Softmax her logitin üstelini alır ve toplama böler. Üstel her sayıyı pozitif yapar; bölme toplamı 1'e eşitler. Sonuç geçerli bir olasılık dağılımıdır.
:::

## Softmax'ın özellikleri

Softmax'ın davranışını anlamak, sıcaklık gibi ayarları ve modellerin "emin olma" biçimini anlamanın anahtarıdır. Aynı logitlere üç değişiklik uygulayalım: hepsine 100 eklemek, hepsini 3 ile çarpmak ve hepsini 3'e bölmek.

```python
def softmax(logitler):
    usler = {t: math.exp(z) for t, z in logitler.items()}
    toplam = sum(usler.values())
    return {t: u / toplam for t, u in usler.items()}

def yuvarla(d):
    return {t: round(p, 3) for t, p in d.items()}

print(yuvarla(softmax(logitler)))
print(yuvarla(softmax({t: z + 100 for t, z in logitler.items()})))
print(yuvarla(softmax({t: z * 3 for t, z in logitler.items()})))
print(yuvarla(softmax({t: z / 3 for t, z in logitler.items()})))
```

```text
{'süt': 0.489, 'uyudu': 0.297, 'mama': 0.144, 'su': 0.048, 'kemik': 0.022}
{'süt': 0.489, 'uyudu': 0.297, 'mama': 0.144, 'su': 0.048, 'kemik': 0.022}
{'süt': 0.8, 'uyudu': 0.179, 'mama': 0.021, 'su': 0.001, 'kemik': 0.0}
{'süt': 0.301, 'uyudu': 0.254, 'mama': 0.2, 'su': 0.139, 'kemik': 0.106}
```

Dört satırdan dört özellik çıkıyor:

- **Sıralamayı korur.** Her satırda "süt" en olası, "kemik" en az olası token'dır. Softmax hangi token'ın önde olduğunu değiştirmez, yalnızca ne kadar önde olduğunu sayıya döker.
- **Kaydırmaya duyarsızdır.** İkinci satır birinciyle aynıdır. Bütün logitlere aynı sayıyı eklemek, her üsteli aynı çarpanla (e^100) büyütür ve bu çarpan bölmede sadeleşir. Olasılıkları yalnızca logitler arasındaki farklar belirler. Bunun ayrıntısı [Logit değerleri](./logits) konusunda.
- **Ölçeklemeye duyarlıdır.** Logitleri 3 ile çarpmak farkları büyütür ve dağılımı sivriltir: "süt" 0,8'e çıktı, "kemik" neredeyse 0'a indi. 3'e bölmek ise farkları küçültür ve dağılımı düzleştirir: olasılıklar 0,1 ile 0,3 arasına sıkıştı.
- **Hiçbir token'a tam 0 vermez.** Her üstel pozitif olduğu için, logiti sonlu olan her token sıfırdan büyük bir olasılık alır. Üçüncü satırdaki "kemik" yuvarlandığı için 0,0 görünüyor; gerçekte çok küçük bir pozitif sayıdır.

Üçüncü ve dördüncü satırdaki işlem, üretimde kullanılan **sıcaklık** (**temperature**) ayarının ta kendisidir: logitler sıcaklık değerine bölünür ve sonra softmax uygulanır. Düşük sıcaklık (bölen 1'den küçük) dağılımı sivriltir, yüksek sıcaklık düzleştirir. Sıcaklığın metin üretimine etkisi [Sıcaklık](./temperature) konusunda ayrıntılı anlatılıyor.

::: tip Akılda tutun
Softmax sıralamayı korur. Bütün logitlere sabit eklemek sonucu değiştirmez; logitleri bir sayıyla çarpmak ya da bölmek ise dağılımı sivriltir ya da düzleştirir.
:::

## Neden "soft max"?

Bir listeden en büyük elemanı seçen işleme **argmax** denir. Argmax "kazanan her şeyi alır" der: en büyük logitli token'a 1, ötekilerin hepsine 0 verir. Her adımda en olası token'ı seçen [Açgözlü kod çözme](./greedy-decoding) tam olarak bunu yapar.

Softmax, argmax'ın "yumuşatılmış" halidir. Kazanana en büyük payı verir ama ötekileri tamamen silmez; her birine logitine göre bir pay ayırır. Yukarıda logitleri 3 ile çarptığımızda "süt"ün payı 0,8'e çıktı. Çarpan büyüdükçe bu pay 1'e, ötekiler 0'a yaklaşır ve softmax argmax'a dönüşür. İsim buradan gelir: "soft" (yumuşak) bir "max".

Fikrin kendisi eskidir. Aynı fonksiyon istatistiksel fizikte, bir parçacığın farklı enerji düzeylerinde bulunma olasılığını veren **Boltzmann dağılımı** olarak 19. yüzyıldan beri bilinir. Wikipedia'ya göre Ludwig Boltzmann onu 1868'de kullandı ve Josiah Willard Gibbs 1902'de biçimlendirip yaygınlaştırdı. Sıcaklık ayarının adı da bu fizik kökeninden gelir. Makine öğrenmesindeki "softmax" adı ise John S. Bridle'a aittir; Bridle, 1989'daki iki konferans bildirisinde bu normalize edilmiş üstel fonksiyona "softmax" demeyi tercih ettiğini yazdı.

## Büyük sayılar: taşma sorunu

Yukarıdaki `softmax` fonksiyonu kağıt üzerinde doğrudur, ama bilgisayarda bir sorunu var. Üstel fonksiyon çok hızlı büyür ve bilgisayardaki ondalıklı sayıların bir üst sınırı vardır.

Python'un `float` türü yaklaşık 1,8 × 10³⁰⁸'e kadar sayıları tutabilir. Bakalım üstel bu sınırı ne zaman aşıyor:

```python
print(math.exp(709))   # → 8.218407461554972e+307
print(math.exp(710))   # ✗ OverflowError: math range error
```

e^709 hala sınırın içinde, ama e^710 sınırı aşıyor. Python belgeleri de `math` modülünün, taşan sonuçlar için `OverflowError` verdiğini ve örnek olarak `exp(1000.0)`'ı gösterir. Bu duruma **taşma** (**overflow**) denir.

LLM'lerin logitleri genellikle bu kadar büyük değildir, ama sorun yine de ortaya çıkar. Logitler 1000, 999 ve 998 olsaydı:

```python
buyukler = {"a": 1000.0, "b": 999.0, "c": 998.0}
print(softmax(buyukler))   # ✗ OverflowError: math range error
```

Ters yönde de bir sorun var. Bütün logitler çok küçükse, üsteller 0'a yuvarlanır. Bu duruma **alttan taşma** (**underflow**) denir. Paydaki ve paydadaki her şey 0 olunca bölme yapılamaz:

```python
kucukler = {"a": -1000.0, "b": -1001.0}
print(softmax(kucukler))   # ✗ ZeroDivisionError: division by zero
```

Oysa iki örneğin de matematiksel olarak gayet makul cevapları vardır. 1000, 999 ve 998 logitleri ile 0, −1 ve −2 logitleri aynı olasılıkları vermelidir, çünkü softmax yalnızca farklara bakar.

### Çözüm: önce en büyüğü çıkar

Bu son cümle çözümü de veriyor. Softmax kaydırmaya duyarsız olduğu için, bütün logitlerden en büyük logiti çıkarabiliriz. Sonuç değişmez, ama artık en büyük logit 0 olur ve en büyük üstel e^0 = 1 olur. Taşma imkansızlaşır. Paydada da en az bir tane 1 bulunduğu için payda hiçbir zaman 0 olmaz.

```python
def kararli_softmax(logitler):
    en_buyuk = max(logitler.values())
    usler = {t: math.exp(z - en_buyuk) for t, z in logitler.items()}
    toplam = sum(usler.values())
    return {t: u / toplam for t, u in usler.items()}

print(yuvarla(kararli_softmax(buyukler)))  # → {'a': 0.665, 'b': 0.245, 'c': 0.09}
print(yuvarla(kararli_softmax(kucukler)))  # → {'a': 0.731, 'b': 0.269}
print(yuvarla(kararli_softmax(logitler)) == yuvarla(softmax(logitler)))  # → True
```

İki zor örnek de artık çalışıyor. Son satır, normal logitlerde iki yöntemin aynı sonucu verdiğini doğruluyor. Wikipedia da softmax'ın büyük üsteller yüzünden sayısal olarak kararsız olduğunu ve kararlı bir hesap için en büyük değerin çıkarılmasının yaygın olduğunu belirtir. Kütüphanelerdeki softmax fonksiyonları bu tür kararlı yöntemleri kendiliğinden kullanır.

<LlmStableSoftmaxDiagram />

::: warning Softmax'ı formülden birebir kodlamayın
Ders kitabındaki formülü doğrudan koda dökmek, küçük örneklerde doğru çalışır ve bu yüzden hatayı gizler. Logitler büyüdüğünde ya da çok küçüldüğünde aynı kod `OverflowError`, `ZeroDivisionError` ya da sessizce `nan` sonuçları üretir. Softmax'ı kendiniz yazacaksanız her zaman önce en büyük logiti çıkarın. Bir kütüphane kullanıyorsanız onun softmax fonksiyonunu tercih edin.
:::

### 16 bitlik sayılarda sorun daha da büyüktür

LLM'ler çoğu zaman 64 bitlik `float` ile değil, bellek ve hız kazanmak için 16 bitlik sayılarla çalışır. Python'un `struct` modülündeki `e` biçimi, IEEE 754 standardının 16 bitlik "yarım hassasiyet" (**half precision**) türünü kullanır. Python belgelerine göre bu tür tam hassasiyette yaklaşık 6,1 × 10⁻⁵ ile 6,5 × 10⁴ arasındaki sayıları gösterebilir. Bir sayıyı bu türe çevirip geri okuyalım:

```python
import struct

def float16(x):
    return struct.unpack("<e", struct.pack("<e", x))[0]

print(float16(math.exp(11)))  # → 59872.0
print(float16(math.exp(12)))  # ✗ OverflowError: float too large to pack with e format
```

16 bitlik türde üstel, logit yalnızca 12 iken taşıyor; e^12 ≈ 162.755 bu türün sınırını aşar. İlk satırda e^11 ≈ 59.874 sayısının 59.872'ye yuvarlandığını da görüyorsunuz: 16 bit, sayıları çok kaba bir hassasiyetle tutar. LLM'lerin logitleri 12'yi kolayca geçebilir. Bu yüzden en büyüğü çıkarma hilesi 16 bitlik hesaplarda bir incelik değil, zorunluluktur. Farklı sayı biçimlerinin eğitimde nasıl birlikte kullanıldığı [Karma hassasiyetli eğitim](./mixed-precision-training) konusunda.

::: tip Akılda tutun
Softmax'ı hesaplamadan önce bütün logitlerden en büyüğünü çıkarın. Sonuç değişmez, ama en büyük üstel 1 olur ve taşma imkansızlaşır.
:::

## Log-softmax: log olasılıkları doğrudan hesaplamak

Eğitimde kayıp, doğru token'ın log olasılığıyla hesaplanır ([Sonraki token tahmini](./next-token-prediction)). API'ler de olasılıkları çoğu zaman log olasılık olarak döndürür ([Token olasılığı](./token-probability)). O halde softmax'ı hesaplayıp sonra logaritmasını almak gerekir. Ama bu iki adımı ayrı yapmak da sorun çıkarır.

Log olasılığı doğrudan hesaplamanın bir yolu var. Softmax'ın logaritması şöyle sadeleşir:

> ln softmax(z_i) = z_i − ln(e^(z_1) + ... + e^(z_n))

Sağdaki terim, aynı en büyüğü çıkarma hilesiyle güvenle hesaplanabilir: önce en büyük logit m çıkarılır, üsteller toplanır, logaritması alınır ve m geri eklenir. Bu hesaba **log-sum-exp** denir. Sonuç fonksiyona da **log-softmax** denir.

```python
def log_softmax(logitler):
    en_buyuk = max(logitler.values())
    log_toplam = en_buyuk + math.log(sum(math.exp(z - en_buyuk) for z in logitler.values()))
    return {t: z - log_toplam for t, z in logitler.items()}

print(round(log_softmax(kucukler)["b"], 3))  # → -1.313
print(round(log_softmax({"a": 0.0, "b": -800.0})["b"], 3))  # → -800.0
print(kararli_softmax({"a": 0.0, "b": -800.0})["b"])       # → 0.0
```

Son iki satır farkı gösteriyor. "b" token'ının olasılığı e^(−800) civarındadır; bu sayı `float` türü için bile 0'a yuvarlanır ve kararlı softmax 0.0 döndürür. Bu 0'ın logaritmasını almaya çalışırsanız hata alırsınız. Log-softmax ise aynı bilgiyi doğru şekilde −800 olarak verir. PyTorch belgeleri de `log_softmax` için aynı uyarıyı yapar: log(softmax(x)) ile matematiksel olarak eşdeğerdir, ama iki işlemi ayrı yapmak daha yavaş ve sayısal olarak kararsızdır.

## Eksi sonsuzla maskeleme

Bir token'ın kesinlikle seçilmemesini istiyorsanız, logitini eksi sonsuz yapabilirsiniz. e^(−∞) = 0 olduğu için o token'ın olasılığı tam olarak 0 olur ve kalan olasılık öteki token'lar arasında, aralarındaki oranlar korunarak paylaşılır:

```python
maskeli = {**logitler, "süt": -math.inf, "uyudu": -math.inf}
print(yuvarla(kararli_softmax(maskeli)))
# → {'süt': 0.0, 'uyudu': 0.0, 'mama': 0.675, 'su': 0.225, 'kemik': 0.101}
```

`{**logitler, ...}` sözdizimi, sözlüğün bir kopyasını alıp belirtilen anahtarların değerini değiştirir. "süt" ve "uyudu" maskelendi; olasılıkları 0 oldu. Kalan üç token, aralarındaki logit farklarına göre bütün olasılığı paylaştı.

Bu tekniğin pek çok kullanımı var:

- **Geleceği gizlemek:** Transformer makalesi, eğitim sırasında bir token'ın kendinden sonraki token'lara bakmasını engellemek için, dikkat hesabında softmax'a giren ilgili değerleri eksi sonsuza çektiğini yazar. Bu sayede model her konumda yalnızca geçmişe bakar ([Özbağlanımlı modelleme](./autoregressive-modeling)).
- **Örnekleme yöntemleri:** [Top-k örnekleme](./top-k-sampling), en olası k token dışındakileri bu şekilde eler. [Top-p örnekleme](./top-p-sampling) de benzer bir kesme yapar.
- **Biçim kısıtları:** JSON gibi bir biçimi garanti eden sistemler, biçimi bozacak token'ları her adımda maskeler ([Kısıtlı kod çözme](./constrained-decoding)).

::: warning Bütün token'ları maskelerseniz sonuç nan olur
Maskeleme, en az bir token'ın açık kalmasına dayanır. Bütün logitler eksi sonsuz olursa, en büyük logit de eksi sonsuzdur ve `z - en_buyuk` işlemi "eksi sonsuz eksi eksi sonsuz" olur. Bu tanımsızdır ve sonuç `nan` (sayı değil) çıkar:

```python
hepsi_maskeli = {t: -math.inf for t in logitler}
print(kararli_softmax(hepsi_maskeli))
# → {'süt': nan, 'uyudu': nan, 'mama': nan, 'su': nan, 'kemik': nan}
```

Hata mesajı yoktur; `nan` değerleri sessizce sonraki hesaplara yayılır. Örneğin bir biçim kısıtı ile bir top-k kesmesi birlikte uygulandığında, ikisinin de izin verdiği hiçbir token kalmayabilir. Maskeleme yapan kodda, softmax'tan önce en az bir token'ın açık kaldığını kontrol edin.
:::

## İki seçenekte softmax: sigmoid

Yalnızca iki seçenek olduğunda softmax daha tanıdık bir fonksiyona dönüşür. "evet" logiti z, "hayır" logiti 0 olsun. "evet"in olasılığı e^z / (e^z + 1) olur. Pay ve paydayı e^z'ye bölünce 1 / (1 + e^(−z)) elde edilir. Bu, istatistikte ve sinir ağlarında sık kullanılan **sigmoid** (lojistik) fonksiyonudur:

```python
def sigmoid(z):
    return 1 / (1 + math.exp(-z))

print(round(sigmoid(1.5), 4))                                # → 0.8176
print(round(kararli_softmax({"evet": 1.5, "hayir": 0.0})["evet"], 4))  # → 0.8176
```

İki yol aynı sonucu verdi. Sigmoid, istatistikteki logit fonksiyonunun tersidir: logit bir olasılığı puana, sigmoid bir puanı olasılığa çevirir. Bridle'ın softmax'ı "lojistik doğrusal olmayan fonksiyonun çok girdili genellemesi" diye tanımlaması da bu yüzdendir. Logitin istatistikteki anlamı [Logit değerleri](./logits) konusunda anlatılıyor.

::: tip Akılda tutun
Softmax, iki seçenekli sigmoid fonksiyonunun çok seçenekli halidir. İki seçenekte bir seçeneğin olasılığı, iki logitin farkının sigmoididir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Softmax | softmax | Logitlerin üstelini alıp toplama bölerek olasılık dağılımı üreten fonksiyon. |
| Üstel | exponential (e^x) | e ≈ 2,718 sayısının kuvveti; her zaman pozitiftir ve hızla büyür. |
| Argmax | argmax | En büyük değere sahip elemanı seçen işlem. |
| Boltzmann dağılımı | Boltzmann distribution | Fizikte softmax ile aynı biçimdeki olasılık dağılımı. |
| Taşma | overflow | Bir sonucun sayı türünün üst sınırını aşması. |
| Alttan taşma | underflow | Çok küçük bir sonucun 0'a yuvarlanması. |
| Kararlı softmax | numerically stable softmax | En büyük logiti çıkararak taşmayı önleyen softmax hesabı. |
| Yarım hassasiyet | half precision (binary16) | 16 bitlik ondalıklı sayı türü; üst sınırı yaklaşık 65.504'tür. |
| Log-sum-exp | log-sum-exp | Üstellerin toplamının logaritmasını taşmadan hesaplama yöntemi. |
| Log-softmax | log-softmax | Softmax'ın logaritmasını tek adımda ve kararlı biçimde hesaplayan fonksiyon. |
| Maskeleme | masking | Bir token'ı yasaklamak için logitini eksi sonsuz yapmak. |
| Sigmoid | sigmoid (logistic function) | 1 / (1 + e^(−z)); iki seçenekli softmax. |

## Özet

::: tip Özet
- Logitleri toplama bölmek eksi olasılıklar verebilir. Softmax her logitin üstelini alıp toplama böler; sonuç her zaman geçerli bir olasılık dağılımıdır.
- Örnek logitler 2,1, 1,6, 0,88, −0,22 ve −1,02 softmax'tan sonra 0,489, 0,297, 0,144, 0,048 ve 0,022 olur.
- Softmax sıralamayı korur ve hiçbir token'a tam 0 vermez. Bütün logitlere sabit eklemek sonucu değiştirmez; logitleri ölçeklemek dağılımı sivriltir ya da düzleştirir. Sıcaklık ayarı bu ölçeklemedir.
- Softmax, argmax'ın yumuşak halidir. Aynı fonksiyon fizikte Boltzmann dağılımı olarak bilinir; makine öğrenmesindeki adını Bridle vermiştir.
- Formülü birebir kodlamak taşmaya yol açar: Python'da e^710 `OverflowError` verir, 16 bitlik türde e^12 bile sığmaz. Önce en büyük logiti çıkarmak sorunu çözer.
- Log olasılık gerekiyorsa log-softmax kullanın; softmax'ın logaritmasını ayrı almak kararsızdır.
- Eksi sonsuz logit tam 0 olasılık verir ve maskelemede kullanılır. Bütün token'lar maskelenirse sonuç `nan` olur.
- İki seçenekte softmax, sigmoid fonksiyonuna eşittir.
:::

## Kaynaklar

- [Wikipedia: Softmax function](https://en.wikipedia.org/wiki/Softmax_function)
- [PyTorch belgeleri: torch.nn.Softmax](https://docs.pytorch.org/docs/2.15/generated/torch.nn.Softmax.html)
- [PyTorch belgeleri: torch.nn.functional.log_softmax](https://docs.pytorch.org/docs/2.15/generated/torch.nn.functional.log_softmax.html)
- [Python belgeleri: math modülü](https://docs.python.org/3/library/math.html)
- [Python belgeleri: struct modülü](https://docs.python.org/3/library/struct.html)
- [Vaswani ve ark. (2017), Attention Is All You Need (arXiv)](https://arxiv.org/html/1706.03762)
