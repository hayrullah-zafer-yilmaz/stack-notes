---
title: Karma hassasiyetli eğitim (Mixed Precision Training)
description: Kayan noktalı sayıların işaret, üs ve kesir bitleri, FP32, FP16, BF16 ve FP8 biçimlerinin aralık ve hassasiyet farkları, Python'un struct modülüyle taşma, alttan taşma ve yuvarlamanın gösterilmesi, Micikevicius ve arkadaşlarının üç tekniği (FP32 ana kopya, kayıp ölçekleme, FP32 biriktirme), dinamik kayıp ölçekleme, BF16'nın yeri, FP8 eğitimi ve DeepSeek-V3 örneği, bellek hesabı ve sık yapılan hatalar.
---

# Karma hassasiyetli eğitim (Mixed Precision Training)

Bir sayıyı 32 bit yerine 16 bitle saklarsanız yarı yer kaplar ve modern GPU'lar onunla çok daha hızlı hesap yapar. Ama 16 bit, çok büyük sayıları taşıyamaz, çok küçük sayıları sıfıra yuvarlar ve küçük değişiklikleri fark etmeyebilir. Karma hassasiyetli eğitim (**mixed precision training**), hesabın çoğunu 16 bit (hatta 8 bit) sayılarla yapıp hassasiyet gereken birkaç noktada 32 bite dönerek ikisinin de iyi yanını alır. Bu sayfada sayı biçimlerini bit bit tanıyacak, sorunları Python ile kendiniz görecek ve bugünkü LLM'lerin hangi tarifle eğitildiğini öğreneceksiniz.

::: info Bu konuda
- Bilgisayar ondalıklı sayıları nasıl saklar: işaret, üs ve kesir
- FP32, FP16, BF16 ve FP8 biçimleri
- Python ile taşma, alttan taşma ve yuvarlama
- Neden düşük hassasiyet: bellek, hız ve bant genişliği
- Üç tehlike ve 2017'deki tarif: FP32 ana kopya, kayıp ölçekleme, FP32 biriktirme
- Dinamik kayıp ölçekleme
- BF16 neden bugün varsayılan seçim?
- FP8 eğitimi ve DeepSeek-V3 örneği
- Sık yapılan hatalar
:::

## Bilgisayar ondalıklı sayıları nasıl saklar?

Fizikte çok büyük ya da çok küçük sayıları bilimsel gösterimle yazarsınız: Avogadro sayısı 6,022 × 10²³, bir elektronun kütlesi yaklaşık 9,1 × 10⁻³¹ kilogramdır. Bu gösterimin üç parçası vardır: bir işaret (artı ya da eksi), anlamlı basamaklar (6,022) ve on'un kuvveti (23).

Bilgisayarlar ondalıklı sayıları aynı fikirle, ama ikilik tabanda saklar. Bu biçime kayan noktalı sayı (**floating-point number**) denir ve IEEE 754 standardıyla tanımlanır. Bir kayan noktalı sayının bitleri üç gruba ayrılır:

- **İşaret biti** (**sign**): Sayının artı mı eksi mi olduğunu söyler. Her zaman 1 bittir.
- **Üs bitleri** (**exponent**): Sayının ikinin kaçıncı kuvvetiyle çarpılacağını söyler. Üs için ne kadar çok bit varsa, sayı o kadar büyük ve o kadar küçük olabilir. Buna biçimin **aralığı** (**range**) denir.
- **Kesir bitleri** (**mantissa** ya da **significand**): Anlamlı basamakları tutar. Ne kadar çok kesir biti varsa, birbirine yakın iki sayı o kadar iyi ayırt edilir. Buna biçimin **hassasiyeti** (**precision**) denir.

Bit sayısı sabit olduğu için üs ile kesir arasında bir pazarlık vardır: üse bit verirseniz aralık genişler, kesire bit verirseniz hassasiyet artar. Aşağıdaki biçimlerin hepsi bu pazarlığın farklı bir sonucudur.

::: tip Akılda tutun
Kayan noktalı bir sayıda üs bitleri aralığı (ne kadar büyük ya da küçük olabileceğini), kesir bitleri hassasiyeti (ne kadar ince ayrım yapabileceğini) belirler. Biçimleri karşılaştırırken bu ikisine ayrı ayrı bakın.
:::

## Biçimler: FP32, FP16, BF16, FP8

Derin öğrenmede kullanılan başlıca biçimler şunlardır. "FP", **floating point** kısaltmasıdır; yanındaki sayı toplam bit sayısıdır.

<LlmFloatFormatsDiagram />

| Biçim | İşaret / üs / kesir | Bayt | En büyük değer | Yaklaşık ondalık basamak |
| --- | --- | --- | --- | --- |
| FP32 (tek duyarlıklı) | 1 / 8 / 23 | 4 | ≈ 3,4 × 10³⁸ | 7 |
| FP16 (yarım duyarlıklı) | 1 / 5 / 10 | 2 | 65.504 | 3 |
| BF16 (bfloat16) | 1 / 8 / 7 | 2 | ≈ 3,4 × 10³⁸ | 2–3 |
| FP8 E4M3 | 1 / 4 / 3 | 1 | 448 | 1 |
| FP8 E5M2 | 1 / 5 / 2 | 1 | 57.344 | 1'den az |

Son sütun, kesir bitlerinden gelen kaba bir tahmindir. Örneğin FP32'de 23 kesir biti ve bir gizli bit vardır; 2²⁴ yaklaşık 10⁷,² olduğu için yaklaşık 7 ondalık basamak hassasiyet eder.

- **FP32** yıllarca derin öğrenmenin varsayılan biçimiydi. Hem aralığı hem hassasiyeti boldur.
- **FP16** IEEE 754 standardının yarım duyarlıklı biçimidir. Hassasiyeti BF16'dan iyidir, ama üssü yalnızca 5 bit olduğu için en büyük değeri 65.504'tür. Python belgelerine göre tam hassasiyetle yaklaşık 6,1 × 10⁻⁵ ile 6,5 × 10⁴ arasındaki sayıları gösterebilir. Bundan küçük sayılar hassasiyet kaybederek ("alt normal" sayılar olarak) bir süre daha gösterilir, 2⁻²⁴'ten (yaklaşık 6 × 10⁻⁸) küçük olanlar sıfır olur.
- **BF16** (**brain floating point**), Google Brain ekibinin geliştirdiği ve ilk kez 2017'de çıkan TPU v2 işlemcilerinde kullanılan biçimdir. FP32'nin 8 bitlik üssünü aynen korur, kesri 7 bite indirir. Sonuçta aralığı FP32 ile aynıdır, hassasiyeti ise 2–3 ondalık basamaktır. FP32'nin ilk 16 biti, bir BF16 sayısıdır.
- **FP8** iki türde gelir. NVIDIA Transformer Engine belgelerine göre **E4M3** (4 üs, 3 kesir biti) en çok ±448'e kadar sayı tutar ve daha hassastır; **E5M2** (5 üs, 2 kesir biti) ±57.344'e kadar çıkar ve aralığı daha geniştir.

::: tip Akılda tutun
FP16 hassas ama dar aralıklıdır (en büyük değer 65.504). BF16 daha az hassas ama FP32 kadar geniş aralıklıdır. FP8 ise hem dar hem kaba olduğu için ancak ek önlemlerle kullanılır.
:::

## Python ile: taşma, alttan taşma, yuvarlama

Python'un standart kütüphanesindeki `struct` modülü, sayıları bayt dizilerine dönüştürür. Belgelerine göre `"e"` biçim kodu IEEE 754 yarım duyarlıklı (binary16, yani FP16) sayıyı, `"f"` biçim kodu tek duyarlıklı (binary32, yani FP32) sayıyı kullanır. Bir sayıyı FP16'ya paketleyip geri açarsanız, o sayının FP16'da nasıl görüneceğini görürsünüz.

Python'da BF16 için hazır bir biçim yoktur. Ama BF16, FP32'nin ilk 16 biti olduğu için onu kendimiz yapabiliriz: sayıyı FP32 olarak paketler, 32 bitlik tam sayı olarak okur, alttaki 16 biti en yakına yuvarlayarak sıfırlarız.

```python
import struct

def fp16(x):
    return struct.unpack("<e", struct.pack("<e", x))[0]

def bf16(x):
    bitler = struct.unpack("<I", struct.pack("<f", x))[0]
    bitler += 0x7FFF + ((bitler >> 16) & 1)
    bitler = (bitler >> 16) << 16
    return struct.unpack("<f", struct.pack("<I", bitler))[0]

for sayi in [0.1, 1000.7, 65504.0, 1e-8]:
    print(f"{sayi:<8} FP16 → {fp16(sayi):<16.10g} BF16 → {bf16(sayi):.10g}")
```

```text
0.1      FP16 → 0.09997558594    BF16 → 0.1000976562
1000.7   FP16 → 1000.5           BF16 → 1000
65504.0  FP16 → 65504            BF16 → 65536
1e-08    FP16 → 0                BF16 → 1.001171768e-08
```

Aynı iki fonksiyonla FP16'nın en büyük değerinden büyük bir sayıyı da deneyelim:

```python
print(bf16(70000.0))   # → 70144.0
print(fp16(70000.0))   # ✗ OverflowError: float too large to pack with e format
```

Kodun parçaları şöyle çalışır:

- `fp16`, sayıyı 2 baytlık FP16 olarak paketler (`pack`) ve hemen geri açar (`unpack`). Geri gelen sayı, FP16'nın gösterebildiği en yakın değerdir. `"<"` işareti bayt sırasını sabitler.
- `bf16`, sayıyı önce 4 baytlık FP32 olarak paketleyip `"I"` koduyla 32 bitlik işaretsiz bir tam sayı olarak okur. `0x7FFF` eklemek ve `>> 16` ile 16 bit sağa kaydırmak, alttaki 16 biti en yakın değere yuvarlayarak atar (eşitlik durumunda çift olana yuvarlar). `<< 16` ile geri kaydırınca alttaki 16 bit sıfır olur. Sonuç, BF16'nın gösterebildiği en yakın sayıdır.

Çıktı, iki biçimin farklı zayıflıklarını gösteriyor:

- **Yuvarlama**: 0,1 iki biçimde de tam gösterilemez. FP16'nın hatası daha küçüktür (0,09998), BF16'nınki daha büyüktür (0,10010). 1000,7'de fark belirginleşir: FP16 1000,5 der, BF16 ise kesirli kısmı tamamen kaybeder ve 1000 der.
- **Aralığın ucu**: 65.504, FP16'nın en büyük sayısıdır ve tam gösterilir. BF16 bu sayıyı 65.536'ya yuvarlar.
- **Alttan taşma** (**underflow**): 10⁻⁸, FP16'da sıfır olur, çünkü 2⁻²⁴'ten küçüktür. BF16 aynı sayıyı rahatça tutar.
- **Taşma** (**overflow**): 70.000, FP16'nın aralığının dışındadır. Python bunu `OverflowError` hatasıyla bildirir. GPU'larda ise hata yerine sonuç sonsuz (**inf**) olur ve hesabın geri kalanını bozar. BF16 aynı sayıyı 70.144 olarak, kaba ama sonlu bir şekilde tutar.

::: tip Akılda tutun
FP16'nın tehlikeleri taşma ve alttan taşmadır: 65.504'ten büyük sayılar sonsuz, yaklaşık 6 × 10⁻⁸'den küçük sayılar sıfır olur. BF16'nın tehlikesi kaba yuvarlamadır: yalnızca 2–3 anlamlı basamak tutar.
:::

## Neden düşük hassasiyet?

16 bitlik sayıların üç faydası vardır:

1. **Bellek**: Her sayı yarı yer kaplar. 7 milyar parametreli bir modelin ağırlıkları FP32'de 7 × 10⁹ × 4 bayt = 28 GB, BF16'da 14 GB, FP8'de 7 GB tutar. Ağırlık dosyalarının bellek hesabı [Model ağırlıkları](./model-weights) konusundadır. Eğitimde daha da önemlisi, ileri geçişin ara sonuçları (aktivasyonlar) da yarı yer kaplar.
2. **Hız**: Modern GPU'larda matris çarpımı için özel birimler (NVIDIA'da **Tensor Core**) bulunur ve bunlar düşük hassasiyetli sayılarla çok daha fazla işlem yapar. 2020'de duyurulan NVIDIA A100 (Ampere mimarisi), Tensor Core'larında FP16'nın yanında BF16'yı da destekledi. Transformer Engine belgelerine göre FP8 desteği H100 ile geldi; Blackwell kuşağı ise MXFP8 ve 4 bitlik NVFP4 biçimlerini ekledi.
3. **Bant genişliği**: GPU'nun belleğinden işlem birimlerine veri taşımak çoğu zaman hesaptan daha yavaştır. Yarı boyutlu sayılar, aynı sürede iki kat veri taşınması demektir.

Micikevicius ve arkadaşlarının 2017'de yayımladığı "Mixed Precision Training" makalesi, bu yaklaşımın bellek kullanımını yaklaşık yarıya indirebildiğini bildirir.

::: tip Akılda tutun
Düşük hassasiyet bellekten, hızdan ve bant genişliğinden aynı anda kazandırır. Bedeli sayısal hatalardır; karma hassasiyetin bütün tarifi bu hataları zararsız hale getirmek içindir.
:::

## 2017'deki tarif: üç teknik

Micikevicius ve arkadaşları (NVIDIA ve Baidu araştırmacıları), FP16 ile eğitimin FP32 ile aynı doğruluğu verebilmesi için üç teknik önerdi. Bu tarif bugün de karma hassasiyetin temelidir.

<LlmMixedPrecisionLoopDiagram />

### 1. Ağırlıkların FP32 ana kopyası

Eğitimde her adımda ağırlıklara çok küçük güncellemeler eklenir. Makaleye göre bir ağırlık, güncellemesinden 2.048 kat (2¹¹) ya da daha büyükse, FP16'da toplama yapıldığında güncelleme tamamen kaybolabilir. Bunu Python ile görelim. 1,0 değerindeki bir ağırlığa 10 kez 0,0001 ekliyoruz:

```python
import struct

def fp16(x):
    return struct.unpack("<e", struct.pack("<e", x))[0]

agirlik_fp16 = fp16(1.0)
agirlik_fp32 = 1.0
guncelleme = 0.0001

for _ in range(10):
    agirlik_fp16 = fp16(agirlik_fp16 + guncelleme)
    agirlik_fp32 = agirlik_fp32 + guncelleme

print("FP16'da biriken ağırlık:", agirlik_fp16)
print("FP32 ana kopya:         ", round(agirlik_fp32, 6))
print("FP32'den FP16'ya kopya: ", fp16(agirlik_fp32))
```

```text
FP16'da biriken ağırlık: 1.0
FP32 ana kopya:          1.001
FP32'den FP16'ya kopya:  1.0009765625
```

FP16'da 1,0'ın hemen üstündeki sayı 1,0009765625'tir (aradaki fark 2⁻¹⁰). 1,0001, 1,0'a daha yakın olduğu için her toplamadan sonra sonuç yine 1,0'a yuvarlanıyor. On güncellemenin hepsi kayboluyor. FP32'de ise güncellemeler birikiyor ve 1,001'e ulaşıyor. Bu birikmiş değer FP16'ya çevrildiğinde 1,0009765625 olur: ağırlık nihayet hareket etmiştir.

Çözüm şudur: optimize edici, ağırlıkların FP32'de tutulan bir **ana kopyasını** (**master weights**) günceller. Her adımın başında bu ana kopyadan 16 bitlik bir kopya çıkarılır ve ileri ile geri geçiş bu kopyayla yapılır. [ZeRO optimizasyonu](./zero-optimization) konusundaki "parametre başına 16 bayt" hesabında 4 baytlık FP32 ana kopya bu yüzden vardır.

### 2. Kayıp ölçekleme

Gradyanlar, yani "her ağırlık biraz değişirse kayıp nasıl değişir?" sorusunun cevapları, çoğu zaman çok küçük sayılardır. Gradyan kavramı ilerideki bir bölümde ayrıntılı anlatılacak; burada bilmeniz gereken, onların 10⁻⁶, 10⁻⁸ gibi küçük değerler alabildiğidir. FP16'da 2⁻²⁴'ten küçük gradyanlar sıfır olur ve o ağırlık hiç öğrenmez. Makale, bir nesne algılama ağının (Multibox SSD) FP32 eğitimindeki gradyanları inceler: değerlerin birçoğu FP16'nın en küçük sayısının altında kalır ve FP16'ya çevrilince sıfır olur, FP16'nın büyük sayılar için ayrılmış aralığı ise neredeyse hiç kullanılmaz. Ölçekleme yapılmadığında bu ağın eğitimi dağılır.

Çözüm, kayıp ölçeklemedir (**loss scaling**). Geri geçişten önce kayıp büyük bir sayıyla, örneğin 1.024 ile çarpılır. Türevin doğası gereği bütün gradyanlar da aynı oranda büyür ve FP16'nın aralığına girer. Güncellemeden önce, FP32'de, gradyanlar aynı sayıya bölünerek eski büyüklüklerine döndürülür.

```python
import struct

def fp16(x):
    return struct.unpack("<e", struct.pack("<e", x))[0]

gercek_gradyanlar = [3e-4, 2e-6, 5e-8, 1e-8, 4e-9]
olcek = 1024

for g in gercek_gradyanlar:
    olceksiz = fp16(g)
    olcekli = fp16(g * olcek)
    geri = olcekli / olcek
    print(f"{g:<6g} ölçeksiz FP16 → {olceksiz:<12.4g} ölçekli FP16 → {olcekli:<10.4g} geri → {geri:.4g}")
```

```text
0.0003 ölçeksiz FP16 → 0.0002999    ölçekli FP16 → 0.3071     geri → 0.0002999
2e-06  ölçeksiz FP16 → 2.027e-06    ölçekli FP16 → 0.002048   geri → 2e-06
5e-08  ölçeksiz FP16 → 5.96e-08     ölçekli FP16 → 5.12e-05   geri → 5e-08
1e-08  ölçeksiz FP16 → 0            ölçekli FP16 → 1.025e-05  geri → 1.001e-08
4e-09  ölçeksiz FP16 → 0            ölçekli FP16 → 4.113e-06  geri → 4.016e-09
```

Ölçeksiz sütunda üç sorun var. 2 × 10⁻⁶ hassasiyet kaybederek 2,027 × 10⁻⁶ olmuş. 5 × 10⁻⁸, FP16'nın en küçük sayısı olan 5,96 × 10⁻⁸'e yuvarlanmış; yüzde 19 hata. 10⁻⁸ ve 4 × 10⁻⁹ ise tamamen sıfır olmuş. Ölçekli sütunda bütün değerler FP16'nın rahat bölgesine taşınmış, "geri" sütununda da gerçek değerlere çok yakın sonuçlar elde edilmiş. Makaleye göre aynı SSD ağında gradyanları 8 ile çarpmak (üsleri 3 artırmak) bile FP32 ile elde edilen doğruluğu yakalamaya yetmiştir.

### 3. FP32 biriktirme

Bir matris çarpımı, çok sayıda çarpımın toplanmasıdır. Makale, çarpımların FP16 girdilerle yapılmasını ama toplamın FP32'de biriktirilmesini (**FP32 accumulation**), sonucun belleğe yazılırken FP16'ya çevrilmesini önerir. Binlerce küçük sayıyı 16 bitlik bir toplama eklemek, az önce gördüğünüz "güncelleme kayboldu" sorununun aynısını doğururdu. Bugünkü GPU'ların Tensor Core'ları bu biriktirmeyi donanımda yapar.

::: tip Akılda tutun
Karma hassasiyetin 2017 tarifi üç parçadır: ağırlıkların FP32 ana kopyası küçük güncellemeleri korur, kayıp ölçekleme küçük gradyanları sıfırdan kurtarır, FP32 biriktirme uzun toplamları korur.
:::

## Dinamik kayıp ölçekleme

Ölçek ne olmalı? Çok küçükse gradyanlar yine sıfıra düşer. Çok büyükse bazı gradyanlar 65.504'ü aşar ve sonsuz olur. Üstelik doğru ölçek eğitim boyunca değişir. 2017 makalesi, ölçeğin taşmalara bakılarak otomatik ayarlanmasını gelecekteki bir iş olarak anmıştı. Bugün kütüphaneler bunu **dinamik kayıp ölçekleme** (**dynamic loss scaling**) ile yapar.

PyTorch'taki `GradScaler` sınıfı şöyle çalışır. Belgelere göre varsayılan başlangıç ölçeği 65.536'dır (`init_scale`). Gradyanlarda sonsuz ya da tanımsız (**NaN**, **not a number**) bir değer bulunursa, o adımdaki güncelleme atlanır ve ölçek `backoff_factor` (varsayılan 0,5) ile çarpılır. Arka arkaya `growth_interval` (varsayılan 2.000) adım boyunca sorun çıkmazsa, ölçek `growth_factor` (varsayılan 2) ile çarpılır.

Aşağıdaki kod bu kuralı taklit eder. Okunması kolay olsun diye büyüme aralığı 2.000 yerine 3 alındı. Listedeki sayılar, her adımdaki en büyük gradyanın uydurma değerleridir; ölçekle çarpılınca 65.504'ü aşarsa taşma olmuş demektir.

```python
FP16_EN_BUYUK = 65504.0

olcek = 65536.0
buyume_araligi = 3
temiz_adim = 0
en_buyuk_gradyanlar = [2.0, 0.5, 0.3, 0.4, 0.2, 0.9, 0.1, 0.6]

for adim, g in enumerate(en_buyuk_gradyanlar, start=1):
    if g * olcek > FP16_EN_BUYUK:
        durum = "taşma: adım atlandı"
        olcek *= 0.5
        temiz_adim = 0
    else:
        durum = "güncelleme yapıldı"
        temiz_adim += 1
        if temiz_adim == buyume_araligi:
            olcek *= 2.0
            temiz_adim = 0
    print(f"adım {adim}: {durum:<20} yeni ölçek = {olcek:g}")
```

```text
adım 1: taşma: adım atlandı  yeni ölçek = 32768
adım 2: güncelleme yapıldı   yeni ölçek = 32768
adım 3: güncelleme yapıldı   yeni ölçek = 32768
adım 4: güncelleme yapıldı   yeni ölçek = 65536
adım 5: güncelleme yapıldı   yeni ölçek = 65536
adım 6: güncelleme yapıldı   yeni ölçek = 65536
adım 7: güncelleme yapıldı   yeni ölçek = 131072
adım 8: taşma: adım atlandı  yeni ölçek = 65536
```

İlk adımda 2 × 65.536 = 131.072, FP16'nın sınırını aşıyor: adım atlanıyor, ölçek yarıya iniyor. Sonraki üç adım temiz geçince ölçek iki katına çıkıyor. 7. adımda ölçek 131.072'ye yükseliyor ve 8. adımdaki 0,6'lık gradyan yeniden taşmaya yol açıyor. Ölçek böylece, taşmanın hemen altında bir yerde dolaşır. Bu, küçük gradyanları korumak için mümkün olan en büyük ölçektir.

Atlanan adımlar zararsızdır, çünkü seyrektir: ölçek bir kez dengelendikten sonra binlerce adımda bir taşma olur. Ama atlanan adım sayısı sürekli artıyorsa, sorun ölçekte değil eğitimin kendisindedir; [Eğitim kararlılığı](./training-stability) konusuna bakın. [Gradyan biriktirme](./gradient-accumulation) ile birlikte kullanılırken ölçeğin, bir etkili batch'in bütün mikro batch'leri boyunca sabit kalması gerekir.

::: tip Akılda tutun
Dinamik kayıp ölçekleme, ölçeği taşma olunca yarıya indirir, uzun süre taşma olmazsa iki katına çıkarır. Taşma olan adımlar atlanır; bu seyrek olduğu sürece normaldir.
:::

## BF16: bugünün varsayılan seçimi

FP16'nın bütün zahmeti, dar aralığından gelir. BF16 ise FP32 ile aynı üs bitlerine sahip olduğu için aynı aralığı kapsar: 10⁻⁸'lik bir gradyan da 70.000'lik bir ara sonuç da sorun çıkarmaz. Bu yüzden BF16 ile eğitimde kayıp ölçekleme genellikle gerekmez. PyTorch belgelerindeki bfloat16 karma hassasiyet örneği de yalnızca `torch.autocast` kullanır, `GradScaler` kullanmaz.

BF16'nın bedeli kaba hassasiyettir. Yukarıda gördüğünüz gibi 1000,7'yi 1000'e yuvarlar. Bu yüzden FP32 ana kopya BF16'da da gereklidir: küçük güncellemeler BF16'da FP16'dakinden bile kolay kaybolur. Bugün büyük LLM eğitiminde yaygın düzen BF16 hesap ve FP32 ana ağırlıklardır; destekleyen donanım (NVIDIA'da A100 ve sonrası, Google TPU'ları) yoksa FP16 ve kayıp ölçekleme kullanılır.

Karma hassasiyet her işlemi 16 bite çevirmez. PyTorch'un `torch.autocast` aracı, işlemleri türlerine göre ayırır. Belgelerine göre CUDA'da `matmul`, `linear` ve `conv2d` gibi matris işlemleri 16 bite çevrilir; `softmax`, `layer_norm`, `exp`, `log`, `sum` ve kayıp fonksiyonları gibi taşmaya ya da yuvarlamaya duyarlı işlemler ise FP32'de çalışır. Belgeler, `autocast`'in yalnızca ileri geçişi ve kayıp hesabını sarmasını, geri geçişin otomatik olarak aynı türleri kullanacağını belirtir.

::: tip Akılda tutun
BF16, FP32'nin aralığını koruduğu için genellikle kayıp ölçekleme istemez. Ama hassasiyeti kaba olduğu için FP32 ana ağırlıklar ve duyarlı işlemler için FP32 hesap yine gereklidir.
:::

## FP8 eğitimi

Bir sonraki adım 8 bittir. Transformer Engine belgelerine göre FP8 ilk olarak NVIDIA H100 ile geldi. Yaygın tarif şöyledir:

- **İki biçim birlikte**: Daha fazla hassasiyet isteyen ileri geçişteki aktivasyonlar ve ağırlıklar için E4M3, daha geniş aralık isteyen geri geçişteki gradyanlar için E5M2 kullanılır.
- **Ölçek faktörleri**: FP8'in aralığı çok dar olduğu için her tensör (sayı tablosu), FP32'de tutulan kendi ölçek faktörüyle çarpılarak FP8'e sığdırılır. "Gecikmeli ölçekleme" (**delayed scaling**) yönteminde bu ölçek, önceki birkaç adımda görülen en büyük mutlak değerlere bakılarak seçilir.
- **Yalnızca güvenli işlemler**: Belgeler, her işlemin FP8'de yapılmasının güvenli olmadığını vurgular. FP8 genellikle büyük matris çarpımlarında kullanılır, gerisi daha yüksek hassasiyette kalır.

Blackwell kuşağıyla gelen **MXFP8** biçiminde tek bir ölçek bütün tensör yerine 32 ardışık değerlik bloklara verilir. **NVFP4** ise 4 bitlik sayıları 16 elemanlık bloklar ve blok başına ölçeklerle kullanır.

### Örnek: DeepSeek-V3

DeepSeek'in Aralık 2024'te yayımladığı DeepSeek-V3, FP8 eğitiminin büyük ölçekte uygulandığı bilinen bir örnektir. Model toplam 671 milyar parametreli bir uzman karışımı (**MoE**) modelidir ve her token için bunların 37 milyarı çalışır; uzman karışımı [Uzman karışımı](./mixture-of-experts) konusundadır. Teknik rapora göre model 14,8 trilyon token ile ön eğitimden geçti ve eğitimin tamamı 2,788 milyon H800 GPU saati sürdü. Rapor, FP8 eğitimini "son derece büyük ölçekli bir modelde ilk kez" doğruladığını söyler. Raporda anlatılan FP8 düzeni şöyledir:

| Parça | Hassasiyet |
| --- | --- |
| Doğrusal katmanlardaki üç matris çarpımı (ileri geçiş, girdi gradyanı, ağırlık gradyanı) | FP8 |
| Gömme katmanı, çıktı katmanı, MoE yönlendiricisi, normalleştirme ve dikkat işlemleri | Daha yüksek hassasiyet (BF16 ya da FP32) |
| Ana ağırlıklar ve gradyanlar | FP32 |
| AdamW optimize edicisinin momentum ve varyans değerleri | BF16 |

Raporun iki ayrıntısı FP8'in zorluğunu gösterir. Birincisi, tek bir ölçek bütün tensöre yetmediği için aktivasyonlar 1 × 128'lik, ağırlıklar 128 × 128'lik bloklara bölünür ve her blok kendi ölçeğini alır. Bu ince taneli ölçekleme sayesinde DeepSeek-V3, bütün tensörlerde E4M3 biçimini kullanır. İkincisi, FP8 matris çarpımlarında biriktirme hassasiyeti sınırlı olduğu için ara toplamlar her 128 elemanda bir daha yüksek hassasiyetli birimlere aktarılır. Rapora göre FP8 ile eğitilen modelin kaybı, BF16 ile eğitilen karşılaştırma modelinden göreli olarak her zaman yüzde 0,25'ten az sapmıştır.

::: tip Akılda tutun
FP8 eğitimi, matris çarpımlarını 8 bite indirir, duyarlı işlemleri ve ana ağırlıkları yüksek hassasiyette bırakır. Dar aralığı yönetmek için tensör ya da blok başına ölçek faktörleri gerekir.
:::

## Karma hassasiyet belleği ne kadar azaltır?

Karma hassasiyet çoğu zaman "belleği yarıya indirir" diye anlatılır. Bu, aktivasyonlar ve hesap için doğrudur, ama model durumu için değildir. Karma hassasiyetli Adam ile eğitimde bir parametre için 2 bayt 16 bitlik ağırlık, 2 bayt 16 bitlik gradyan, 4 bayt FP32 ana kopya ve 8 bayt optimize edici durumu tutulur: toplam 16 bayt. Saf FP32 eğitimde ise 4 bayt ağırlık, 4 bayt gradyan ve 8 bayt optimize edici durumu, yine toplam 16 bayttır.

Yani karma hassasiyet, model durumunu azaltmaz; asıl kazanç aktivasyonlardan, hızdan ve bant genişliğinden gelir. Model durumunu azaltmak için [ZeRO optimizasyonu](./zero-optimization) gibi paylaştırma teknikleri, aktivasyonları daha da azaltmak için [Gradyan kontrol noktaları](./gradient-checkpointing) kullanılır.

::: warning Karma hassasiyet, nicemleme değildir
Eğitilmiş bir modeli 8 ya da 4 bitle çalıştırmak için ağırlıkları kalıcı olarak küçültmeye nicemleme (**quantization**) denir ve [Model ağırlıkları](./model-weights) konusunda kısaca anlatılır. Karma hassasiyetli eğitim ise farklıdır: ağırlıkların FP32 ana kopyası korunur, 16 ya da 8 bitlik kopyalar yalnızca hesap için her adımda yeniden üretilir. Biri eğitim, öteki çıkarım (**inference**) tekniğidir.
:::

::: warning BF16 ile eğitilmiş bir modeli FP16'da çalıştırmak
BF16 ile eğitilen bir modelin ara sonuçları 65.504'ü aşabilir, çünkü eğitim sırasında bunu engelleyen bir şey yoktu. Böyle bir modeli FP16'ya çevirip çalıştırırsanız bazı değerler sonsuz olur ve çıktı bozulur. PyTorch belgeleri de bf16 ile ön eğitimden geçmiş modellerin FP16 aralığında taşabileceği konusunda uyarır. Bir modeli hangi biçimde eğitildiyse o biçimde (ya da FP32'de) çalıştırmak en güvenlisidir.
:::

::: warning Bir NaN bütün modeli bozar
Sonsuz ya da tanımsız (NaN) bir değer, onunla yapılan her işlemi de NaN yapar. Bir adımda tek bir NaN gradyan, güncellemeden sonra ağırlıkların hepsine yayılabilir ve eğitim geri dönülmez şekilde bozulur. Dinamik kayıp ölçekleme bu yüzden taşma olan adımı atlar. BF16 ile eğitimde de kaybın ve gradyanların NaN olup olmadığı izlenmelidir; izleme yöntemleri [Kayıp izleme](./loss-monitoring) konusundadır.
:::

::: tip Akılda tutun
Karma hassasiyet hızı ve aktivasyon belleğini iyileştirir, model durumunu (parametre başına 16 bayt) değiştirmez. Bellek hesabı yaparken bu ikisini ayrı tutun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Karma hassasiyetli eğitim | Mixed precision training | Hesabın çoğunu düşük, hassas işlemleri yüksek hassasiyetle yapan eğitim yöntemi. |
| Kayan noktalı sayı | Floating-point number | İşaret, üs ve kesir bitleriyle saklanan ondalıklı sayı. |
| Üs | Exponent | Sayının aralığını belirleyen bitler. |
| Kesir | Mantissa, significand | Sayının hassasiyetini belirleyen bitler. |
| Yarım duyarlıklı sayı | Half precision (FP16) | 1 işaret, 5 üs, 10 kesir bitli 16 bitlik biçim; en büyük değeri 65.504. |
| bfloat16 | Brain floating point (BF16) | FP32'nin aralığını koruyan, 7 kesir bitli 16 bitlik biçim. |
| Taşma | Overflow | Sonucun biçimin en büyük değerini aşıp sonsuz olması. |
| Alttan taşma | Underflow | Çok küçük bir sayının sıfıra yuvarlanması. |
| Ana ağırlıklar | Master weights | Optimize edicinin güncellediği, FP32'de tutulan ağırlık kopyası. |
| Kayıp ölçekleme | Loss scaling | Küçük gradyanları korumak için kaybı bir sayıyla çarpıp gradyanları sonra aynı sayıya bölmek. |
| Dinamik kayıp ölçekleme | Dynamic loss scaling | Ölçeği taşmalara bakarak otomatik büyütüp küçülten yöntem. |
| FP32 biriktirme | FP32 accumulation | 16 bitlik çarpımların toplamını 32 bitte tutmak. |
| Gecikmeli ölçekleme | Delayed scaling | FP8 ölçeğini önceki adımlardaki en büyük değerlere göre seçmek. |
| Nicemleme | Quantization | Eğitilmiş bir modelin ağırlıklarını kalıcı olarak daha az bitle saklamak. |

## Özet

::: tip Özet
- Kayan noktalı sayılarda üs bitleri aralığı, kesir bitleri hassasiyeti belirler. FP32 1/8/23, FP16 1/5/10, BF16 1/8/7, FP8 E4M3 1/4/3 ve E5M2 1/5/2 bit kullanır.
- FP16'nın en büyük değeri 65.504'tür ve 2⁻²⁴'ten küçük sayılar sıfır olur. BF16, FP32 kadar geniş aralıklıdır ama yalnızca 2–3 anlamlı basamak tutar.
- Düşük hassasiyet belleği, hızı ve bant genişliğini iyileştirir. 7B'lik bir modelin ağırlıkları FP32'de 28 GB, BF16'da 14 GB, FP8'de 7 GB tutar.
- Micikevicius ve arkadaşlarının 2017 tarifi üç tekniktir: FP32 ana ağırlıklar, kayıp ölçekleme ve FP32 biriktirme.
- Dinamik kayıp ölçekleme, taşma olan adımı atlayıp ölçeği yarıya indirir, uzun süre taşma olmazsa ölçeği iki katına çıkarır. PyTorch'ta bunu `GradScaler` yapar.
- BF16 genellikle kayıp ölçekleme istemez ve bugün büyük LLM eğitiminin yaygın seçimidir; ana ağırlıklar yine FP32'de tutulur.
- FP8 eğitimi H100 ile mümkün oldu; matris çarpımları FP8'de, duyarlı işlemler yüksek hassasiyette yapılır. DeepSeek-V3 (2024), blok başına ölçeklerle bunu 671 milyar parametreli bir modelde uyguladı.
- Karma hassasiyet model durumunu (parametre başına 16 bayt) azaltmaz ve nicemleme ile karıştırılmamalıdır.
:::

## Kaynaklar

- [Micikevicius ve ark. (2017): Mixed Precision Training (arXiv)](https://arxiv.org/abs/1710.03740)
- [PyTorch belgeleri: Automatic Mixed Precision package (torch.amp)](https://docs.pytorch.org/docs/2.15/amp.html)
- [NVIDIA Transformer Engine belgeleri: Using FP8 and FP4 with Transformer Engine](https://docs.nvidia.com/deeplearning/transformer-engine-releases/release-2.18/user-guide/examples/fp8_primer.html)
- [DeepSeek-AI (2024): DeepSeek-V3 Technical Report (arXiv)](https://arxiv.org/abs/2412.19437)
- [Wikipedia: Bfloat16 floating-point format](https://en.wikipedia.org/wiki/Bfloat16_floating-point_format)
- [Python belgeleri: struct modülü](https://docs.python.org/3/library/struct.html)
