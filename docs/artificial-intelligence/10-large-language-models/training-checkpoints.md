---
title: Eğitim kontrol noktaları (Training Checkpoints)
description: Eğitim kontrol noktalarını anlatır; neden gerekli oldukları, içlerinde neler bulunduğu (ağırlıklar, optimize edici durumu, adım, RNG ve veri konumu), boyutlarının Python ile hesaplanması, kaldığı yerden devam etme, kayıt sıklığı, kontrol noktası seçimi ve ortalaması, depolama maliyeti ve güvenlik.
---

# Eğitim kontrol noktaları (Training Checkpoints)

Haftalar süren bir LLM eğitimi tek seferde, kesintisiz bitmez. GPU'lar bozulur, sunucular bakıma girer, ağ bağlantıları kopar. Kontrol noktası (**checkpoint**), eğitimin o anki halinin diske yazılmış eksiksiz bir kopyasıdır ve bütün bu kesintilerden sonra eğitimin kaldığı yerden sürmesini sağlar. Bu sayfada bir kontrol noktasının içinde neler olduğunu, ne kadar yer kapladığını, ne sıklıkla alınması gerektiğini ve eğitim bittiğinde hangisinin seçileceğini göreceksiniz.

::: info Bu konuda
- Kontrol noktası nedir, neden vazgeçilmezdir?
- Llama 3 eğitiminden gerçek arıza sayıları
- Bir kontrol noktasında ne var: ağırlıklar, optimize edici durumu, adım, RNG, veri konumu
- Boyut hesabı: 7B, 70B ve 405B modeller için
- Python ile kaydetmek ve kaldığı yerden devam etmek
- Ne sıklıkla kayıt alınmalı?
- Kontrol noktası seçimi ve ortalaması
- Depolama maliyeti, saklama kuralları ve güvenlik
:::

## Kontrol noktası nedir?

Uzun bir bilgisayar oyununu düşünün. Oyun sizi düzenli aralıklarla kaydeder. Elektrik kesilirse baştan başlamazsınız, son kayıttan devam edersiniz. Kaydın değeri, eksiksiz olmasına bağlıdır: yalnızca karakterinizin yerini kaydedip envanterini kaydetmeyen bir oyun, sizi yarı yolda bırakır.

Eğitim kontrol noktası da böyledir. Eğitimin belli bir adımındaki her şeyi diske yazar. Üç işe yarar:

1. **Kurtarma.** Bir arızadan sonra eğitim son kayıttan devam eder.
2. **Geri dönme.** Kayıp sıçraması gibi bir sorun olursa, sorundan önceki sağlıklı bir noktaya dönülür ([Eğitim kararlılığı](./training-stability)).
3. **Seçme ve inceleme.** Eğitim bittiğinde, en iyi sonucu veren nokta ya da noktalar seçilir. Ara kontrol noktaları, modelin eğitim boyunca nasıl geliştiğini incelemek için de kullanılır.

::: warning Gradyan kontrol noktaları ile karıştırmayın
Adları benzese de [Gradyan kontrol noktaları](./gradient-checkpointing) bambaşka bir tekniktir. O teknik, bellek kazanmak için eğitim adımı sırasındaki bazı ara değerleri saklamayıp yeniden hesaplar ve diske hiçbir şey yazmaz. Bu sayfadaki kontrol noktaları ise eğitimin tamamının diske kaydıdır.
:::

## Arızalar istisna değil, kuraldır

Binlerce GPU'lu bir kümede bir şeyin bozulması an meselesidir. Meta'nın 2024'te yayımladığı Llama 3 makalesi bunu sayılarla anlatır. Ön eğitimin 54 günlük bir döneminde:

| Ölçüm | Değer |
| --- | --- |
| Toplam iş kesintisi | 466 |
| Planlı kesinti (bakım vb.) | 47 |
| Beklenmeyen kesinti | 419 |
| Beklenmeyenlerin donanımla ilişkili payı | yaklaşık %78 |
| Beklenmeyenler içinde GPU sorunlarının payı | %58,7 |

466 kesinti 54 güne bölündüğünde günde ortalama 8,6 kesinti eder. Makale yine de yüzde 90'ın üzerinde etkin eğitim süresi elde edildiğini söyler. Bu, ancak sık kontrol noktası alınıp hızlı yeniden başlatılarak mümkündür.

2022'de yayımlanan OPT-175B makalesi de iki aylık eğitim boyunca donanım arızalarının en az 35 elle yeniden başlatmaya yol açtığını yazar. Ekibin günlüğünde, yeniden başlatma nedenleri arasında yarım kalmış bir kontrol noktası yüklemesi de geçer.

::: tip Akılda tutun
Büyük bir eğitimde günde birkaç kesinti normaldir. Kontrol noktası, bu kesintileri küçük bir gecikmeye çeviren mekanizmadır.
:::

## Bir kontrol noktasında ne var?

Eğitime gerçekten kaldığı yerden devam edebilmek için yalnızca modelin ağırlıkları yetmez. PyTorch'un model kaydetme rehberi de eğitime devam etmek için modelin durumundan fazlasını kaydetmeniz gerektiğini söyler ve örnek olarak modelin durumunu, optimize edicinin durumunu, epoch sayısını ve son kaybı birlikte kaydeder.

<LlmTrainingCheckpointContentsDiagram />

Her parçanın neden gerektiğine bakalım:

**Model ağırlıkları** (**weights**). Modelin öğrendiği her şey bu sayılardadır ([Model ağırlıkları](./model-weights)). Eğitimde genellikle BF16 biçiminde, yani parametre başına 2 baytla tutulurlar.

**Optimize edici durumu** (**optimizer state**). LLM'lerde en yaygın optimize edici Adam'dır (ya da türevi AdamW). Adam her parametre için iki ek sayı tutar: gradyanların hareketli ortalaması (**momentum**, m) ve gradyan karelerinin hareketli ortalaması (**varyans**, v). Bunlar optimize edicinin "hafızası"dır; hangi yöne ne kadar süredir gidildiğini hatırlar. Karma hassasiyetli eğitimde ([Karma hassasiyetli eğitim](./mixed-precision-training)) ağırlıkların FP32 biçiminde bir **ana kopyası** (**master copy**) da tutulur. PyTorch rehberi, optimize edicinin durumunun model eğitildikçe güncellenen tamponlar ve parametreler içerdiğini, bu yüzden kaydedilmesi gerektiğini vurgular.

**Adım sayacı ve öğrenme oranı planı.** Öğrenme oranı adıma göre değişir ([Eğitim kararlılığı](./training-stability)). Eğitim 50 000. adımda kesildiyse, devam ederken oranın da 50 000. adımdaki değerden sürmesi gerekir. Sayaç sıfırlanırsa ısınma baştan başlar.

**RNG durumu.** Eğitimde rastgelelik kullanılır: verinin karıştırılması, bazı katmanlardaki rastgele işlemler. Bu sayılar bir rastgele sayı üreticisinden (**random number generator**, **RNG**) gelir. Üreticinin iç durumu kaydedilmezse, devam eden eğitim farklı rastgele sayılarla sürer ve kesintisiz bir eğitimle aynı sonucu vermez.

**Veri konumu.** Eğitim verisi genellikle çok sayıda dosya parçasına (**shard**) bölünmüş, önceden karıştırılmış bir akış olarak okunur. Kontrol noktası hangi parçanın hangi örneğinde kalındığını bilmezse, devam eden eğitim ya aynı veriyi ikinci kez görür ya da bir kısmını hiç görmez.

Hugging Face Transformers kütüphanesinin `Trainer` sınıfı bu ayrımı açıkça yapar. Belgelerine göre `save_only_model` seçeneği açıldığında optimize edici, öğrenme oranı planlayıcısı ve RNG durumu kaydedilmez, yalnızca model ağırlıkları kaydedilir. Belgeler, bunun kontrol noktasını belirgin biçimde küçülttüğünü ama o noktadan eğitime devam etmeyi imkansız hale getirdiğini söyler.

::: tip Akılda tutun
Tam bir kontrol noktası beş şey içerir: ağırlıklar, optimize edici durumu, adım ve oran planı, RNG durumu ve veri konumu. Biri eksikse, "devam eden" eğitim aslında farklı bir eğitimdir.
:::

## Boyut hesabı

Bir kontrol noktasının boyutu, parametre sayısının parametre başına bayt sayısıyla çarpılmasıyla bulunur. Karma hassasiyetli Adam eğitiminin yaygın düzeninde:

| Parça | Biçim | Parametre başına |
| --- | --- | --- |
| Ağırlıklar | BF16 | 2 bayt |
| Ana kopya | FP32 | 4 bayt |
| Adam momentum (m) | FP32 | 4 bayt |
| Adam varyans (v) | FP32 | 4 bayt |
| **Toplam** | | **14 bayt** |

ZeRO makalesi (Rajbhandari vd., 2019) aynı hesabı eğitim sırasındaki bellek için yapar ve buna 2 baytlık gradyanları da ekleyerek parametre başına 16 bayta ulaşır. Örneğin 1,5 milyar parametreli GPT-2 için en az 24 GB gerektiğini, yalnızca FP16 ağırlıkların ise 3 GB tuttuğunu yazar. Gradyanlar her adımda yeniden hesaplandığı için kontrol noktasına genellikle yazılmaz; bu yüzden kontrol noktası hesabında 14 bayt kullanıyoruz. Bellek hesabının ayrıntıları [ZeRO optimizasyonu](./zero-optimization) konusunda.

Aşağıdaki kod bu hesabı üç model boyutu için yapıyor. "7B", 7 milyar (7 × 10⁹) parametre demektir ([Model parametreleri](./model-parameters)). 1 GB burada 10⁹ bayttır:

```python
BAYT = {
    "ağırlıklar (BF16)": 2,
    "ana kopya (FP32)": 4,
    "Adam momentum m (FP32)": 4,
    "Adam varyans v (FP32)": 4,
}

def boyut_gb(parametre):
    return {ad: parametre * bayt / 1e9 for ad, bayt in BAYT.items()}

for ad, n in [("7B", 7e9), ("70B", 70e9), ("405B", 405e9)]:
    parcalar = boyut_gb(n)
    toplam = sum(parcalar.values())
    print(f"{ad:>4} | yalnızca ağırlık: {parcalar['ağırlıklar (BF16)']:7.0f} GB"
          f" | tam kontrol noktası: {toplam:7.0f} GB")
```

```text
  7B | yalnızca ağırlık:      14 GB | tam kontrol noktası:      98 GB
 70B | yalnızca ağırlık:     140 GB | tam kontrol noktası:     980 GB
405B | yalnızca ağırlık:     810 GB | tam kontrol noktası:    5670 GB
```

Sonuçta iki şey göze çarpıyor. Birincisi, tam kontrol noktası yalnızca ağırlıkların 7 katıdır (14 / 2). Optimize edici durumu, modelin kendisinden 6 kat fazla yer kaplar. İkincisi, 405 milyar parametreli bir model için tek bir tam kontrol noktası yaklaşık 5,7 TB'tır. Bu, tek bir diske sığmayacak kadar büyüktür.

Gerçekte bu dosya tek bir yere yazılmaz. Model ve optimize edici durumu yüzlerce ya da binlerce GPU'ya bölünmüştür ([ZeRO optimizasyonu](./zero-optimization), [Dağıtık eğitim](./distributed-training)) ve her GPU kendi parçasını yazar. Llama 3 makalesi, kontrol noktasında her GPU'nun model durumunu kaydettiğini ve bunun GPU başına 1 MB ile 4 GB arasında değiştiğini söyler. Yazma işi, Meta'nın 240 PB kapasiteli, sürekli 2 TB/s ve tepe noktada 7 TB/s veri aktarabilen dağıtık dosya sistemi Tectonic üzerinde yapılmıştır.

::: warning Bu sayılar bir varsayıma dayanır
14 bayt, yaygın bir düzen için yapılmış bir tahmindir. Bazı kurulumlar ana kopyayı kaydedip BF16 ağırlıkları kaydetmez, bazıları farklı optimize ediciler kullanır, bazıları da optimize edici durumunu daha düşük hassasiyetle tutar. Gerçek boyutu öğrenmenin en güvenilir yolu, kullandığınız çerçevenin ürettiği ilk kontrol noktasına bakmaktır.
:::

::: tip Akılda tutun
Karma hassasiyetli Adam ile tam bir kontrol noktası parametre başına yaklaşık 14 bayt tutar; yalnızca ağırlıklar ise 2 bayt. Eğitime devam etmek için 7 kat daha büyük olan tam kayıt gerekir.
:::

## Python ile kaydetmek ve kaldığı yerden devam etmek

Aşağıdaki oyuncak eğitim, tek bir ağırlığı (`w`) y = 3x ilişkisini öğrenecek şekilde günceller. Gerçek bir LLM'deki her parçanın küçük bir karşılığı var:

- `agirlik`: modelin tek ağırlığı,
- `momentum`: optimize edicinin hafızası,
- `adim`: adım sayacı,
- `veri_konumu`: veri akışında kalınan yer,
- `rng`: gradyana eklenen küçük rastgele gürültünün üreticisi.

Program aynı eğitimi üç kez çalıştırıyor: bir kez kesintisiz 8 adım, bir kez 4 adım + kaydet + yükle + 4 adım, bir kez de kaydı eksik yükleyerek:

```python
import json
import random

veri = [(1, 3), (2, 6), (3, 9), (1, 3), (2, 6), (3, 9)]

def yeni_durum(tohum=7):
    return {"adim": 0, "agirlik": 0.0, "momentum": 0.0,
            "veri_konumu": 0, "rng": random.Random(tohum).getstate()}

def egit(durum, adim_sayisi, oran=0.005, beta=0.9):
    rng = random.Random()
    rng.setstate(durum["rng"])                         # üreticiyi kaldığı yerden sür
    w, m, konum = durum["agirlik"], durum["momentum"], durum["veri_konumu"]
    for _ in range(adim_sayisi):
        x, y = veri[konum % len(veri)]                 # sıradaki örnek
        gradyan = 2 * (w * x - y) * x + rng.uniform(-0.5, 0.5)
        m = beta * m + gradyan                         # momentum güncellemesi
        w = w - oran * m                               # ağırlık güncellemesi
        konum += 1
    return {"adim": durum["adim"] + adim_sayisi, "agirlik": w, "momentum": m,
            "veri_konumu": konum, "rng": rng.getstate()}

def kaydet(durum):
    surum, sayilar, gauss = durum["rng"]
    return json.dumps({**durum, "rng": [surum, list(sayilar), gauss]})

def yukle(metin):
    durum = json.loads(metin)
    surum, sayilar, gauss = durum["rng"]
    durum["rng"] = (surum, tuple(sayilar), gauss)
    return durum

kesintisiz = egit(yeni_durum(), 8)

yarim = egit(yeni_durum(), 4)
dosya = kaydet(yarim)                                  # "diske" yazıldı
devam = egit(yukle(dosya), 4)

eksik = yukle(dosya)
eksik["momentum"] = 0.0                                # optimize edici durumu yok
eksik["veri_konumu"] = 0                               # veri konumu yok
eksik_devam = egit(eksik, 4)

print("kesintisiz      :", round(kesintisiz["agirlik"], 6))
print("kaydet + yükle  :", round(devam["agirlik"], 6))
print("eksik durumla   :", round(eksik_devam["agirlik"], 6))
print("dosya boyutu    :", len(dosya), "karakter")
```

```text
kesintisiz      : 2.834225
kaydet + yükle  : 2.834225
eksik durumla   : 1.585705
dosya boyutu    : 7443 karakter
```

Kesintisiz eğitim ile "kaydet, yükle, devam et" yolu virgülden sonra altı basamağa kadar aynı ağırlığa ulaşır. Bu tesadüf değildir: kaydedilen durum, eğitimin geleceğini belirleyen her şeyi içeriyor. Aynı ağırlık, aynı momentum, aynı veri sırası ve aynı rastgele sayılar, aynı sonucu verir.

Eksik durumla devam eden eğitim ise 1,585705'e varır, yani bambaşka bir yere. Momentum sıfırlandığı için optimize edici "hızını" kaybetmiş, veri konumu sıfırlandığı için de ilk örnekleri ikinci kez görmüştür. Hedef değer 3'tür; kesintisiz eğitim 2,83 ile hedefe yaklaşmışken, eksik kayıtla devam eden eğitim geri düşmüştür.

Son satır küçük ama öğretici bir ayrıntı: 7443 karakterlik dosyanın neredeyse tamamı RNG durumudur. Python'un `random` modülünün kullandığı Mersenne Twister üreticisi, iç durumunu 625 sayılık bir demette tutar. Tek bir ağırlığı olan bir modelde bile tam durum, ağırlıktan çok daha büyüktür.

::: warning Yarım yazılmış kontrol noktası, hiç yazılmamış olandan kötüdür
Kayıt sırasında iş kesilirse diskte bozuk bir dosya kalabilir. Bir sonraki yeniden başlatma bu dosyayı "son kayıt" sanıp yüklemeye çalışır ve başarısız olur ya da daha kötüsü, bozuk bir durumdan devam eder. Yaygın önlem, kaydı önce geçici bir adla yazmak, bütün parçaların tamamlandığını doğrulamak ve ancak ondan sonra dosyayı asıl adına taşımaktır. Yeniden başlatma kodu da yalnızca tamamlandığı doğrulanmış kayıtları dikkate almalıdır.
:::

::: tip Akılda tutun
Doğru bir kaydet ve yükle döngüsünden sonra devam eden eğitim, kesintisiz eğitimle aynı sonuca varmalıdır. Bu, kontrol noktası kodunuz için en iyi testtir.
:::

## Ne sıklıkla kayıt alınmalı?

Kayıt aralığı bir ödünleşimdir. Sık kayıt, bir arızada daha az iş kaybettirir. Ama her kayıt zaman alır ve depolama ister.

<LlmTrainingCheckpointTimelineDiagram />

Arızalar rastgele anlarda geliyorsa, bir arızada ortalama olarak kayıt aralığının yarısı kadar iş kaybedilir. Buna yeniden başlatmanın kendi süresi eklenir: işin yeniden kuyruğa girmesi, bozuk sunucunun değiştirilmesi, kontrol noktasının yüklenmesi. Aşağıdaki kod, Llama 3'teki günde 8,6 kesinti oranını ve her kesintide 10 dakikalık bir yeniden başlama süresini varsayarak kaybedilen zamanı hesaplıyor. 10 dakika varsayımsal bir değerdir:

```python
kesinti_gunluk = 466 / 54
print(round(kesinti_gunluk, 1))  # → 8.6

def kayip_oran(aralik_dk, kesinti_gunluk, yeniden_baslama_dk=10):
    kayip_dk = kesinti_gunluk * (aralik_dk / 2 + yeniden_baslama_dk)
    return kayip_dk / (24 * 60)

for aralik in [120, 60, 30, 10]:
    print(f"her {aralik:>3} dakikada kayıt | kaybedilen süre: %{kayip_oran(aralik, kesinti_gunluk) * 100:.1f}")
```

```text
8.6
her 120 dakikada kayıt | kaybedilen süre: %41.9
her  60 dakikada kayıt | kaybedilen süre: %24.0
her  30 dakikada kayıt | kaybedilen süre: %15.0
her  10 dakikada kayıt | kaybedilen süre: %9.0
```

İki saatte bir kayıt alınsaydı, günün yaklaşık yüzde 42'si boşa gidecekti. On dakikada bir kayıtla bu oran yüzde 9'a iner. Dikkat edin, 10 dakikalık aralıkta kaybın büyük kısmı artık yeniden başlama süresinden gelir: 8,6 × 10 dakika, günün yaklaşık yüzde 6'sıdır. Bu noktadan sonra kayıt aralığını daha da kısaltmak az kazandırır; yeniden başlatmayı hızlandırmak daha çok kazandırır. Bu hesap basitleştirilmiştir: kaydın kendi süresini ve kesintilerin aynı anda gelebilmesini hesaba katmaz. Yine de Llama 3 makalesinin yüzde 90'ın üzerindeki etkin eğitim süresinin neden hem sık kayıt hem de hızlı yeniden başlatma gerektirdiğini gösterir.

Llama 3 makalesi, kontrol noktası yazımlarının depolama altyapısını kısa süreler için tamamen dolduran ani yükler oluşturduğunu anlatır. Ekibin hedefi, kayıt sırasında GPU'ların bekleme süresini en aza indirmek ve kurtarmada kaybedilen işi azaltmak için kayıt sıklığını artırmaktı. Bazı eğitim çerçeveleri de kaydı arka planda yaparak GPU'ların bekleme süresini kısaltır.

::: tip Akılda tutun
Bir arızada ortalama olarak kayıt aralığının yarısı kadar iş kaybedersiniz. Arızalar sıksa, kayıt da sık olmalı; ama bir noktadan sonra asıl kazanç yeniden başlatmayı hızlandırmaktan gelir.
:::

## Kontrol noktası seçimi ve ortalaması

Eğitim bittiğinde elinizde onlarca kontrol noktası olur. Hangisi yayımlanır?

**Seçim.** En basit yol, doğrulama kaybı en düşük olanı seçmektir ([Kayıp izleme](./loss-monitoring)). Ama düşük kayıp her zaman istenen davranış demek değildir. Bu yüzden adaylar kıyaslama testleriyle de ölçülür ([Model değerlendirme ve doğrulama](./model-evaluation)). İnce ayarda aşırı öğrenme olduysa, en iyi nokta son nokta değil, daha önceki bir nokta olabilir.

**Ortalama alma.** Şaşırtıcı ama işe yarayan bir yöntem, birkaç kontrol noktasının ağırlıklarının ortalamasını almaktır. Her ağırlık için, seçilen noktalardaki değerlerin ortalaması alınır ve tek bir yeni model elde edilir:

```python
kontrol_noktalari = {
    9000:  [0.52, -1.10, 0.31, 2.05],
    9500:  [0.48, -1.04, 0.35, 1.97],
    10000: [0.50, -1.12, 0.29, 2.01],
}

def ortalama_al(listeler):
    n = len(listeler)
    return [round(sum(degerler) / n, 4) for degerler in zip(*listeler)]

print(ortalama_al(list(kontrol_noktalari.values())))  # → [0.5, -1.0867, 0.3167, 2.01]
```

`zip(*listeler)` aynı konumdaki ağırlıkları bir araya getirir: önce üç noktanın ilk ağırlıkları (0,52; 0,48; 0,50), sonra ikinci ağırlıkları ve bu şekilde devam eder. Her grubun ortalaması alınır. Gerçek bir modelde aynı işlem milyarlarca ağırlık için yapılır.

Bunun gerçek kullanımları vardır:

- Llama 3 makalesi, ön eğitimin son 40 milyon token'ında öğrenme oranını doğrusal olarak sıfıra indirdiğini ("tavlama", **annealing**), bu aşamadaki kontrol noktalarının ortalamasını aldığını ve son ön eğitilmiş modeli böyle ürettiğini yazar. Buna **Polyak ortalaması** (**Polyak averaging**) denir.
- 2022'de yayımlanan "Model soups" makalesi, aynı önceden eğitilmiş modelden farklı ayarlarla ince ayar yapılmış modellerin ağırlıklarını ortalamanın doğruluğu ve sağlamlığı artırabildiğini gösterir. Önemli bir avantajı vardır: birden fazla modeli ayrı ayrı çalıştırıp sonuçlarını birleştiren bir topluluktan (**ensemble**) farklı olarak, ortalama alınmış model tek bir modeldir ve çıkarım maliyetini artırmaz.

::: warning İlgisiz modellerin ortalaması alınmaz
Ortalama alma, ağırlıkları birbirine yakın olan modellerde işe yarar: aynı eğitimin ardışık noktaları ya da aynı başlangıç modelinden yapılan ince ayarlar. Farklı rastgele başlangıçlarla sıfırdan eğitilmiş iki modelin ağırlıklarının ortalaması, genellikle anlamsız bir model verir; çünkü iki model aynı bilgiyi ağırlıkların farklı yerlerinde saklıyor olabilir.
:::

::: tip Akılda tutun
En iyi kontrol noktası doğrulama kaybı ve kıyaslama testleriyle seçilir. Aynı eğitimden gelen yakın noktaların ortalamasını almak, ek çıkarım maliyeti olmadan daha iyi bir model verebilir.
:::

## Depolama maliyeti ve saklama kuralı

Kontrol noktaları hızla büyük bir depolama yüküne dönüşür. 70 milyar parametreli bir modelin tam kaydı yukarıdaki hesaba göre yaklaşık 0,98 TB'tır. 100 000 adımlık bir eğitimde her 1000 adımda bir kayıt alınırsa:

```python
boyut_tb = 0.98
toplam_adim = 100_000
aralik = 1_000

hepsi = toplam_adim // aralik
print("hepsini saklamak:", hepsi, "kontrol noktası,", round(hepsi * boyut_tb, 1), "TB")

def saklanacaklar(adimlar, son_k=3, seyrek=10_000):
    son = set(adimlar[-son_k:])                        # en yeni 3 kayıt
    kalici = {a for a in adimlar if a % seyrek == 0}   # her 10 000 adımda bir kalıcı kayıt
    return sorted(son | kalici)

adimlar = list(range(aralik, toplam_adim + 1, aralik))
kalan = saklanacaklar(adimlar)
print("saklama kuralıyla:", len(kalan), "kontrol noktası,", round(len(kalan) * boyut_tb, 1), "TB")
print(kalan[-4:])
```

```text
hepsini saklamak: 100 kontrol noktası, 98.0 TB
saklama kuralıyla: 12 kontrol noktası, 11.8 TB
[90000, 98000, 99000, 100000]
```

Her şeyi saklamak 98 TB tutar. Basit bir saklama kuralı (**retention policy**) bunu 11,8 TB'a indirir: en yeni üç kayıt (kurtarma için) ve her 10 000 adımda bir kalıcı kayıt (inceleme ve seçim için) tutulur. 100 000. adım her iki kümede de olduğu için toplam 10 + 3 değil, 12 kayıttır. Son satır, sondaki dört kaydı gösteriyor: 90 000 kalıcı kayıtlardan biridir, 98 000, 99 000 ve 100 000 en yeni üç kayıttır.

Hugging Face `Trainer` bunun için hazır bir ayar sunar: `save_total_limit`. Belgelerine göre bu ayar tutulacak en fazla kontrol noktası sayısını belirler ve eskileri siler. `load_best_model_at_end` açıksa, en iyi kontrol noktası her zaman korunur; örneğin `save_total_limit=5` en yeni 4 kaydı ve en iyisini tutar.

Bir başka tasarruf yolu da ara kayıtları yalnızca ağırlıklarla saklamaktır. Yukarıdaki hesaba göre bu, her kaydı 7 kat küçültür. Ama bu kayıtlardan eğitime devam edilemez; yalnızca değerlendirme ve inceleme için kullanılabilirler.

::: danger Başkasının kontrol noktası çalıştırılabilir kod içerebilir
Birçok kontrol noktası dosyası Python'un `pickle` biçimiyle kaydedilir. Python belgeleri `pickle` modülünün güvenli olmadığını, kötü niyetle hazırlanmış bir pickle verisinin yüklenirken keyfi kod çalıştırabileceğini açıkça yazar. PyTorch'un `torch.load` belgeleri de bu fonksiyonun arka planda pickle kullandığını ve güvenilmeyen kaynaktan gelen veriyi asla yüklememek gerektiğini söyler. İnternetten indirdiğiniz bir kontrol noktasını, kaynağına güvenmiyorsanız yüklemeyin. `torch.load` için `weights_only=True` ayarını kullanın; bu ayar yüklenebilecek nesneleri tensörler, temel türler ve sözlüklerle sınırlar. Mümkünse yalnızca sayısal veri saklayan safetensors gibi biçimleri tercih edin ([Model ağırlıkları](./model-weights)).
:::

::: tip Akılda tutun
Kontrol noktaları terabaytlarca yer tutar. Kurtarma için en yeni birkaç kaydı, inceleme için seyrek aralıklı kayıtları, yayın için de en iyiyi saklayan bir kural belirleyin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Kontrol noktası | checkpoint | Eğitimin belli bir adımdaki eksiksiz kaydı. |
| Optimize edici durumu | optimizer state | Adam'ın m ve v değerleri gibi optimize edicinin her parametre için tuttuğu hafıza. |
| Ana kopya | master copy | Karma hassasiyetli eğitimde ağırlıkların FP32 kopyası. |
| Rastgele sayı üreticisi | random number generator (RNG) | Rastgele sayıları üreten ve iç durumu kaydedilebilen yapı. |
| Parça | shard | Büyük bir veri kümesinin ya da kontrol noktasının bölündüğü dosyalardan biri. |
| Kaldığı yerden devam | resume | Kontrol noktası yüklenip eğitimin sürdürülmesi. |
| Kayıt aralığı | checkpoint interval | İki kontrol noktası arasındaki adım ya da süre. |
| Polyak ortalaması | Polyak averaging | Aynı eğitimin son kontrol noktalarının ağırlıklarını ortalama. |
| Model çorbası | model soup | Aynı başlangıçtan ince ayarlanmış modellerin ağırlık ortalaması. |
| Topluluk | ensemble | Birden fazla modelin çıktılarını birleştirme; her model ayrıca çalışır. |
| Saklama kuralı | retention policy | Hangi kontrol noktalarının tutulup hangilerinin silineceğini belirleyen kural. |
| Gradyan kontrol noktaları | gradient checkpointing | Bellek için ara değerleri yeniden hesaplama tekniği; diske kayıtla ilgisi yoktur. |

## Özet

::: tip Özet
- Kontrol noktası, eğitimin eksiksiz bir kaydıdır; kurtarma, geri dönme ve en iyi modeli seçme için kullanılır.
- Llama 3'ün 54 günlük ön eğitim döneminde 466 kesinti, yani günde ortalama 8,6 kesinti yaşandı; buna rağmen yüzde 90'ın üzerinde etkin eğitim süresi sağlandı.
- Tam bir kayıt beş şey içerir: ağırlıklar, optimize edici durumu, adım ve oran planı, RNG durumu, veri konumu.
- Karma hassasiyetli Adam ile tam kayıt parametre başına yaklaşık 14 bayttır: 7B için 98 GB, 405B için yaklaşık 5,7 TB. Yalnızca ağırlıklar bunun yedide biridir.
- Doğru kaydet ve yükle döngüsünden sonra eğitim, kesintisiz eğitimle aynı sonucu vermelidir.
- Bir arızada ortalama olarak kayıt aralığının yarısı kadar iş kaybedilir; yeniden başlatma süresi de eklenir.
- Aynı eğitimin yakın noktalarının ya da aynı başlangıçtan yapılan ince ayarların ağırlık ortalaması, ek çıkarım maliyeti olmadan daha iyi bir model verebilir.
- Saklama kuralı depolamayı kontrol altında tutar. Güvenilmeyen pickle tabanlı kontrol noktaları yüklenmemelidir.
:::

## Kaynaklar

- [PyTorch rehberi: Saving and Loading Models](https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html)
- [Hugging Face belgeleri: Trainer](https://huggingface.co/docs/transformers/en/main_classes/trainer)
- [Llama Team, The Llama 3 Herd of Models (arXiv, 2024)](https://arxiv.org/abs/2407.21783)
- [Rajbhandari vd., ZeRO: Memory Optimizations Toward Training Trillion Parameter Models (arXiv, 2019)](https://arxiv.org/abs/1910.02054)
- [Wortsman vd., Model soups (arXiv, 2022)](https://arxiv.org/abs/2203.05482)
- [PyTorch belgeleri: torch.load](https://docs.pytorch.org/docs/stable/generated/torch.load.html)
