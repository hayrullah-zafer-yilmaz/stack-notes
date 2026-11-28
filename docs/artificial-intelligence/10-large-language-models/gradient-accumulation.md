---
title: Gradyan biriktirme (Gradient Accumulation)
description: Batch ve gradyan kavramları, LLM'lerin neden çok büyük batch'lerle eğitildiği, belleğin batch boyutunu neden sınırladığı, mikro batch'lerin gradyanlarını biriktirip tek adım atma fikri, Python ile dört mikro batch'in ortalamasının büyük batch gradyanına eşit olduğunun gösterilmesi, etkili batch boyutu hesabı, veri paralelliği ve karma hassasiyetle birlikte kullanım ve sık yapılan hatalar.
---

# Gradyan biriktirme (Gradient Accumulation)

GPT-3 eğitilirken her güncelleme adımında yaklaşık 3,2 milyon token işlendi. Bu kadar metnin ara sonuçları hiçbir GPU'nun belleğine aynı anda sığmaz. Gradyan biriktirme (**gradient accumulation**), büyük bir toplu işi (**batch**) küçük parçalara bölüp her parçanın gradyanını toplayarak, belleğe sığmayan bir batch ile eğitimin aynısını yapmanızı sağlar. Bu sayfada bunun neden matematiksel olarak aynı sonucu verdiğini Python ile görecek ve en sık yapılan ölçekleme hatalarını tanıyacaksınız.

::: info Bu konuda
- Batch, gradyan ve eğitim adımı kavramlarına kısa bir giriş
- LLM'ler neden büyük batch'lerle eğitilir, bellek bunu neden sınırlar?
- Fikir: mikro batch'ler, biriken gradyan ve tek güncelleme
- Python ile dört mikro batch'in büyük batch'e eşit olduğunu görmek
- Etkili batch boyutu hesabı
- Ölçekleme hataları: bölmeyi unutmak ve eşit olmayan mikro batch'ler
- Veri paralelliği ve karma hassasiyetle birlikte kullanım
:::

## Önce kavramlar: batch, gradyan, adım

Bir LLM'in içinde milyarlarca sayı, yani parametre vardır. Eğitim bu sayıları küçük adımlarla düzeltir. Her adımda şunlar olur:

1. Model bir grup örneği okur ve tahminlerde bulunur. Bu grubun adı toplu iş, yani **batch**'tir. LLM'lerde bir örnek, genellikle sabit uzunlukta bir metin parçasıdır (örneğin 2.048 token). Token, modelin metni böldüğü küçük parçadır; Türkçede "belirteç" de denir.
2. Tahminlerin ne kadar yanlış olduğu tek bir sayıyla ölçülür: kayıp (**loss**). Batch'in kaybı, içindeki örneklerin kayıplarının **ortalamasıdır**.
3. Her parametre için gradyan (**gradient**) hesaplanır: o parametre biraz artarsa kaybın ne yönde ve ne kadar değişeceği. Gözleri bağlı bir şekilde tepeden inmeye çalışan biri için gradyan, ayağının altındaki eğimdir.
4. Optimize edici (**optimizer**), her parametreyi gradyanın tersi yönünde küçük bir miktar kaydırır. Bu kaydırmanın büyüklüğünü öğrenme hızı (**learning rate**) belirler.

Bu dört parçanın tamamına bir eğitim adımı (**training step**) denir. Gradyan, kayıp ve optimize edici kavramları ilerideki bir bölümde ayrıntılı anlatılacak. Eğitim adımının çok GPU'lu hali ise [Dağıtık eğitim](./distributed-training) konusundadır.

Bu sayfa için en önemli ayrıntı şudur: batch'in kaybı bir ortalama olduğu için, batch'in gradyanı da örneklerin gradyanlarının ortalamasıdır.

::: tip Akılda tutun
Bir eğitim adımında model bir batch okur, ortalama kaybı hesaplar, her parametrenin gradyanını bulur ve parametreleri bir kez günceller. Batch'in gradyanı, örneklerin gradyanlarının ortalamasıdır.
:::

## Neden büyük batch, neden sorun?

Tek bir örneğin gradyanı gürültülüdür: o metne özgü tuhaflıkları da taşır. Çok sayıda örneğin ortalaması ise "genel olarak hangi yöne gitmeliyim?" sorusuna daha güvenilir bir cevap verir. Bu yüzden LLM'ler çok büyük batch'lerle eğitilir. GPT-3 makalesine (Brown ve arkadaşları, 2020) göre en büyük GPT-3 modeli adım başına 3,2 milyon token'lık batch'lerle eğitildi. Makale, eğitimin başında batch boyutunun 32 bin token gibi küçük bir değerden bu değere doğru yavaş yavaş büyütüldüğünü de belirtir. Modelin bağlam uzunluğu 2.048 token olduğuna göre bu, adım başına yaklaşık 1.560 metin parçası demektir.

Sorun bellektir. İleri geçişte üretilen ara sonuçlar, yani aktivasyonlar (**activations**), geri geçiş bitene kadar bellekte tutulmak zorundadır. Aktivasyon belleği batch'teki örnek sayısıyla doğru orantılı büyür: 8 örneklik bir batch, 2 örneklik bir batch'in 4 katı aktivasyon belleği ister. Model ve optimize edici zaten belleğin büyük kısmını kaplıyorsa, geriye kalan yere yalnızca birkaç örnek sığar. Bu konunun ayrıntısı [Gradyan kontrol noktaları](./gradient-checkpointing) konusundadır.

Peki 1.560 örneklik batch'i, aynı anda yalnızca 4 örnek alabilen GPU'larla nasıl işlersiniz?

::: tip Akılda tutun
Büyük batch daha az gürültülü bir gradyan verir, ama aktivasyon belleği batch boyutuyla birlikte büyür. Gradyan biriktirme bu iki ihtiyacı birbirinden ayırır.
:::

## Fikir: biriktir, sonra bir kez güncelle

Çözüm şudur: büyük batch'i, belleğe sığan küçük parçalara bölün. Her parçaya mikro batch (**micro-batch**) denir. Sonra:

1. İlk mikro batch için ileri ve geri geçişi yapın. Gradyanı bir kenara yazın, ama parametreleri henüz güncellemeyin.
2. Mikro batch'in aktivasyonlarını bellekten silin. Sıradakine geçin ve onun gradyanını öncekinin üstüne ekleyin.
3. Bütün mikro batch'ler bitince, biriken toplamı mikro batch sayısına bölün (ya da her parçayı eklerken bölün).
4. Optimize edici şimdi tek bir adım atar. Biriken gradyan sıfırlanır.

Bir benzetme: Bir sınıfın not ortalamasını hesaplamak istiyorsunuz ama masanıza aynı anda yalnızca 10 kağıt sığıyor. 40 kağıdı dört deste halinde okur, her destenin ortalamasını not eder, sonunda dört ortalamanın ortalamasını alırsınız. Desteler eşit büyüklükteyse sonuç, 40 kağıdı aynı anda okumuşsunuz gibi çıkar.

<LlmGradAccumulationDiagram />

::: tip Akılda tutun
Gradyan biriktirmede her mikro batch için ileri ve geri geçiş yapılır, ama güncelleme yalnızca bütün mikro batch'lerin gradyanları toplandıktan sonra bir kez yapılır.
:::

## Python ile: dört mikro batch, bir büyük batch

Bunu en basit modelle görelim: tek parametreli bir doğrusal model, `tahmin = w · x`. Verimiz 8 örnekten oluşuyor ve doğru cevap `y = 2x`; yani ideal `w` değeri 2'dir. Başlangıçta `w = 1`. Kayıp, ortalama kare hatadır: her örnek için `(w · x - y)²`, sonra bunların ortalaması. Bu kaybın `w`'ye göre türevi, yani gradyan, her örnek için `2 · (w · x - y) · x` olur ve batch için bunların ortalaması alınır. Sayılar öğretici olsun diye seçilmiştir.

```python
veri = [(1, 2), (2, 4), (3, 6), (4, 8), (5, 10), (6, 12), (7, 14), (8, 16)]
w = 1.0

def gradyan(ornekler, w):
    toplam = sum(2 * (w * x - y) * x for x, y in ornekler)
    return toplam / len(ornekler)

buyuk = gradyan(veri, w)
print("Büyük batch (8 örnek):", buyuk)

mikro_batchler = [veri[0:2], veri[2:4], veri[4:6], veri[6:8]]
biriken = 0.0
for i, mikro in enumerate(mikro_batchler, start=1):
    g = gradyan(mikro, w)
    biriken += g / len(mikro_batchler)
    print(f"Mikro batch {i}: gradyan = {g:7.2f}, biriken = {biriken:7.2f}")

print("Aynı mı?", biriken == buyuk)
```

```text
Büyük batch (8 örnek): -51.0
Mikro batch 1: gradyan =   -5.00, biriken =   -1.25
Mikro batch 2: gradyan =  -25.00, biriken =   -7.50
Mikro batch 3: gradyan =  -61.00, biriken =  -22.75
Mikro batch 4: gradyan = -113.00, biriken =  -51.00
Aynı mı? True
```

`gradyan` fonksiyonu, verilen örneklerin gradyanlarının ortalamasını döndürür. İlk satırda 8 örneğin hepsi aynı anda veriliyor ve sonuç -51 çıkıyor. Eksi işareti, "w'yi artırırsan kayıp azalır" demektir; gerçekten de `w = 1`, ideal değer olan 2'nin altında.

Döngüde ise veri dört mikro batch'e bölünüyor (`veri[0:2]` ilk iki örnek, `veri[2:4]` sonraki iki örnek ve böyle devam eder). Her mikro batch'in gradyanı 4'e bölünüp `biriken` değişkenine ekleniyor. Mikro batch'lerin gradyanları birbirinden çok farklı (-5'ten -113'e), çünkü büyük `x` değerleri daha büyük hata üretiyor. Ama dördünün ortalaması, büyük batch'in gradyanının tam aynısı: -51.

Bunun matematiksel nedeni basittir. 8 sayının ortalaması, "ikişerli gruplara ayırıp her grubun ortalamasını almak, sonra bu 4 ortalamanın ortalamasını almak" ile aynıdır, yeter ki gruplar eşit büyüklükte olsun.

Bir adımda aynı gradyan çıkıyorsa, eğitimin tamamı da aynı ilerler. Aşağıdaki kod, büyük batch ile ve biriktirmeyle birkaç adım eğitir ve `w`'yi karşılaştırır:

```python
veri = [(1, 2), (2, 4), (3, 6), (4, 8), (5, 10), (6, 12), (7, 14), (8, 16)]
ogrenme_hizi = 0.01

def gradyan(ornekler, w):
    return sum(2 * (w * x - y) * x for x, y in ornekler) / len(ornekler)

def buyuk_batch_ile(adim_sayisi):
    w = 1.0
    for _ in range(adim_sayisi):
        w -= ogrenme_hizi * gradyan(veri, w)
    return w

def biriktirerek(adim_sayisi, biriktirme=4):
    w = 1.0
    boyut = len(veri) // biriktirme
    for _ in range(adim_sayisi):
        biriken = 0.0
        for k in range(biriktirme):
            mikro = veri[k * boyut:(k + 1) * boyut]
            biriken += gradyan(mikro, w) / biriktirme
        w -= ogrenme_hizi * biriken
    return w

for adim in [1, 2, 5, 20]:
    a, b = buyuk_batch_ile(adim), biriktirerek(adim)
    print(f"{adim:2} adım: büyük batch w = {a:.6f} | biriktirme w = {b:.6f}")
```

```text
 1 adım: büyük batch w = 1.510000 | biriktirme w = 1.510000
 2 adım: büyük batch w = 1.759900 | biriktirme w = 1.759900
 5 adım: büyük batch w = 1.971752 | biriktirme w = 1.971752
20 adım: büyük batch w = 1.999999 | biriktirme w = 1.999999
```

`w -= ogrenme_hizi * ...` satırı güncellemedir: `w`, gradyanın tersi yönünde küçük bir adım atar. İlk adımda -51'lik gradyan, `w`'yi 0,01 × 51 = 0,51 kadar artırır ve 1,51 yapar. İki yöntem her adımda aynı `w` değerine varır ve ikisi de ideal değer olan 2'ye yaklaşır. Önemli fark kodda görünmez: biriktirme sürümünde bellekte aynı anda yalnızca 2 örneğin ara sonuçları durur.

::: tip Akılda tutun
Eşit büyüklükteki mikro batch'lerin ortalama gradyanlarının ortalaması, büyük batch'in gradyanına eşittir. Bu yüzden gradyan biriktirme, büyük batch ile eğitimin aynı sonucunu daha az bellekle verir.
:::

## Etkili batch boyutu

Pratikte gradyan biriktirme, birçok GPU'yla yapılan veri paralelliğiyle birlikte kullanılır: her GPU farklı mikro batch'ler işler. Veri paralelliği [Veri paralelliği](./data-parallelism) konusundadır. Modelin bir adımda gerçekte gördüğü örnek sayısına **etkili batch boyutu** (**effective batch size**, ya da **global batch size**) denir:

> etkili batch = mikro batch boyutu × biriktirme adımı sayısı × veri paralelliğindeki GPU sayısı

PyTorch belgeleri de aynı ilişkiyi verir: biriktirme, gradyanları "mikro batch boyutu × biriktirme sayısı" kadar örnekten oluşan etkili bir batch üzerinde toplar, dağıtık eğitimde bu sayı süreç sayısıyla da çarpılır.

GPT-3 ölçeğinde bir örnek hesaplayalım. Her GPU'ya aynı anda 4 metin sığıyor, 64 GPU var, gradyanlar 6 mikro batch boyunca biriktiriliyor:

| Parça | Değer |
| --- | --- |
| Mikro batch boyutu | 4 metin |
| Biriktirme adımı | 6 |
| GPU sayısı | 64 |
| Etkili batch | 4 × 6 × 64 = 1.536 metin |
| Token cinsinden (metin başına 2.048 token) | 1.536 × 2.048 = 3.145.728, yaklaşık 3,1 milyon token |

Bu sayılar örnek içindir; GPT-3'ün gerçek GPU düzeni bu tabloda gösterilmiyor. Hesabın söylediği şudur: aynı etkili batch'e farklı yollarla varabilirsiniz. GPU sayısını yarıya indirip biriktirme adımını iki katına çıkarırsanız etkili batch değişmez, yalnızca adım iki kat uzun sürer.

::: tip Akılda tutun
Etkili batch boyutu, mikro batch boyutu, biriktirme sayısı ve GPU sayısının çarpımıdır. Eğitim ayarlarında önemli olan bu çarpımdır; parçaları belleğe ve GPU sayısına göre siz seçersiniz.
:::

## Ölçekleme hataları

Gradyan biriktirmenin fikri basittir ama uygulamada iki hata çok sık yapılır.

### Bölmeyi unutmak

Birçok kütüphanede gradyanlar her geri geçişte kendiliğinden üst üste toplanır. Mikro batch'lerin gradyanlarını bölmeden toplarsanız, ortalamanın değil toplamın gradyanını elde edersiniz: 4 mikro batch'te 4 kat büyük bir gradyan. Bu, öğrenme hızını gizlice 4 katına çıkarmakla aynıdır. Aşağıdaki kod aynı veriyle iki yolu karşılaştırır:

```python
veri = [(1, 2), (2, 4), (3, 6), (4, 8), (5, 10), (6, 12), (7, 14), (8, 16)]
ogrenme_hizi = 0.01

def gradyan(ornekler, w):
    return sum(2 * (w * x - y) * x for x, y in ornekler) / len(ornekler)

w_dogru = 1.0
w_hatali = 1.0
for adim in range(1, 4):
    dogru = sum(gradyan(veri[k * 2:(k + 1) * 2], w_dogru) / 4 for k in range(4))
    hatali = sum(gradyan(veri[k * 2:(k + 1) * 2], w_hatali) for k in range(4))
    w_dogru -= ogrenme_hizi * dogru
    w_hatali -= ogrenme_hizi * hatali
    print(f"adım {adim}: bölerek w = {w_dogru:.4f} | bölmeden w = {w_hatali:.4f}")
```

```text
adım 1: bölerek w = 1.5100 | bölmeden w = 3.0400
adım 2: bölerek w = 1.7599 | bölmeden w = 0.9184
adım 3: bölerek w = 1.8824 | bölmeden w = 3.1249
```

Doğru sürüm `w`'yi düzgünce 2'ye yaklaştırıyor. Bölmeyen sürüm ilk adımda 2'yi aşıp 3,04'e fırlıyor, sonra 0,92'ye düşüyor, sonra yeniden 3'ün üstüne çıkıyor. Hedefin etrafında salınıyor ve yaklaşamıyor. Gerçek bir LLM'de bu, kaybın aniden sıçraması ya da eğitimin dağılması olarak görünür; ayrıntısı [Eğitim kararlılığı](./training-stability) konusundadır.

::: warning Kaybı biriktirme sayısına bölmeyi unutmayın
PyTorch'ta `backward()` her çağrıldığında gradyanlar öncekilerin üstüne eklenir. Biriktirme yaparken her mikro batch'in kaybını biriktirme sayısına bölmeniz gerekir. PyTorch'un karma hassasiyet örnekleri bunu `loss = loss / iters_to_accumulate` satırıyla gösterir. Bunu unutursanız, etkili öğrenme hızınız biriktirme sayısı kadar büyür ve eğitim kararsızlaşabilir. Biriktirme sayısını değiştirdiğinizde öğrenme hızına dokunmanız gerekip gerekmediğini de bu yüzden kontrol edin.
:::

### Eşit olmayan mikro batch'ler

"Ortalamaların ortalaması, büyük ortalamaya eşittir" kuralı yalnızca gruplar eşit büyüklükteyse doğrudur. LLM'lerde bu kural kolayca bozulur, çünkü kayıp genellikle token başına ortalama olarak hesaplanır ve farklı mikro batch'lerde farklı sayıda gerçek token bulunabilir. Örneğin kısa metinler boşluk dolgusuyla (**padding**) uzatıldığında, dolgu token'ları kayba katılmaz. Aşağıdaki kodda bir mikro batch 1, diğeri 3 örnek içeriyor:

```python
def gradyan(ornekler, w):
    return sum(2 * (w * x - y) * x for x, y in ornekler) / len(ornekler)

w = 1.0
mikro_a = [(1, 2)]
mikro_b = [(2, 4), (3, 6), (4, 8)]
hepsi = mikro_a + mikro_b

dogru = gradyan(hepsi, w)
ortalamalarin_ortalamasi = (gradyan(mikro_a, w) + gradyan(mikro_b, w)) / 2
agirlikli = (gradyan(mikro_a, w) * len(mikro_a) + gradyan(mikro_b, w) * len(mikro_b)) / len(hepsi)

print("Tek seferde 4 örnek:      ", dogru)
print("Ortalamaların ortalaması: ", round(ortalamalarin_ortalamasi, 2))
print("Örnek sayısıyla ağırlıklı:", agirlikli)
```

```text
Tek seferde 4 örnek:       -15.0
Ortalamaların ortalaması:  -10.67
Örnek sayısıyla ağırlıklı: -15.0
```

İki mikro batch'in ortalamalarını eşit ağırlıkla birleştirmek -10,67 verir. Bu yanlıştır, çünkü tek örneklik `mikro_a`'ya, üç örneklik `mikro_b` kadar söz hakkı tanır. Her mikro batch'in ortalamasını kendi örnek sayısıyla çarpıp toplam örnek sayısına bölünce doğru sonuç (-15) çıkar.

::: warning Mikro batch'lerde token sayıları farklıysa düz ortalama yanlıştır
Kaybı token başına ortalama olarak hesaplıyorsanız ve mikro batch'lerdeki gerçek token sayıları farklıysa, her mikro batch'in kaybını kendi ortalamasıyla alıp biriktirme sayısına bölmek, büyük batch ile aynı sonucu vermez. Kısa metinlerin token'ları fazla, uzun metinlerinkiler az ağırlık alır. Doğrusu, kayıpları toplamak ve sonunda bütün mikro batch'lerdeki toplam token sayısına bölmektir.
:::

::: tip Akılda tutun
Biriktirmenin büyük batch ile aynı sonucu vermesi için her örneğin (ya da her token'ın) son ortalamada aynı ağırlığı taşıması gerekir. Mikro batch'ler eşit değilse, örnek ya da token sayısıyla ağırlıklandırın.
:::

## Diğer tekniklerle birlikte

### Veri paralelliğiyle

Veri paralelliğinde GPU'lar her geri geçişten sonra gradyanlarının ortalamasını alır. Biriktirme yaparken bunu her mikro batch'te yapmak gereksizdir: ara toplamları eşitlemenin bir anlamı yoktur, yalnızca son toplam önemlidir. PyTorch'un `DistributedDataParallel` sınıfı bu yüzden `no_sync()` adlı bir bağlam yöneticisi sunar. Belgelere göre bu blok içinde GPU'lar arasındaki gradyan eşitlemesi kapatılır, gradyanlar her GPU'da yerel olarak birikir ve bloktan çıkıldıktan sonraki ilk ileri-geri geçişte eşitlenir. Böylece ağ trafiği biriktirme sayısı kadar azalır.

### Karma hassasiyetle

16 bitlik sayılarla eğitimde kullanılan kayıp ölçekleme (**loss scaling**) tekniği [Karma hassasiyetli eğitim](./mixed-precision-training) konusunda anlatılır. PyTorch belgelerine göre biriktirme sırasında ölçek sabit kalmalıdır ve ölçeğin güncellenmesi, adımın atlanıp atlanmayacağına karar verilmesi gibi işler yalnızca bir etkili batch tamamlandığında yapılmalıdır.

### Gradyan kontrol noktaları ve ZeRO ile

Gradyan biriktirme, mikro batch'i küçültürek aktivasyon belleğini azaltır. [Gradyan kontrol noktaları](./gradient-checkpointing) aynı mikro batch'in aktivasyonlarını daha da azaltır. [ZeRO optimizasyonu](./zero-optimization) ise parametreler, gradyanlar ve optimize edici durumu için yer açar. Büyük eğitimlerde üçü genellikle birlikte kullanılır.

::: warning Gradyan biriktirme eğitimi hızlandırmaz
Biriktirme bellek sorununu çözer, hız sorununu çözmez. 4 mikro batch'i art arda işlemek, 4 kat büyük bir batch'i tek seferde işlemekten genellikle biraz daha yavaştır, çünkü GPU her seferinde daha küçük bir işle meşgul olur. Daha büyük bir mikro batch belleğe sığıyorsa, önce onu deneyin; biriktirmeyi yalnızca sığmayan kısmı tamamlamak için kullanın.
:::

::: tip Akılda tutun
Biriktirme yaparken GPU'lar arası eşitlemeyi ve kayıp ölçeğinin güncellenmesini yalnızca son mikro batch'te yapın. Mikro batch'i belleğin izin verdiği kadar büyük tutun, eksik kalanı biriktirmeyle tamamlayın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Gradyan biriktirme | Gradient accumulation | Birkaç mikro batch'in gradyanlarını toplayıp tek güncelleme yapmak. |
| Toplu iş | Batch | Bir eğitim adımında birlikte işlenen örnek grubu. |
| Mikro batch | Micro-batch | Belleğe sığan, bir ileri-geri geçişte işlenen küçük parça. |
| Etkili batch boyutu | Effective (global) batch size | Bir güncellemeye katkıda bulunan toplam örnek sayısı. |
| Gradyan | Gradient | Bir parametre değişince kaybın hangi yönde ve ne kadar değiştiğini gösteren sayı. |
| Kayıp | Loss | Modelin tahminlerinin ne kadar yanlış olduğunu ölçen sayı. |
| Öğrenme hızı | Learning rate | Her güncellemede parametrelerin ne kadar kaydırılacağını belirleyen katsayı. |
| Eğitim adımı | Training step | İleri geçiş, geri geçiş ve bir güncellemeden oluşan döngü. |
| Aktivasyon | Activation | İleri geçişte üretilip geri geçiş için saklanan ara sonuç. |
| Dolgu | Padding | Kısa metinleri aynı uzunluğa getirmek için eklenen, kayba katılmayan token'lar. |

## Özet

::: tip Özet
- Batch'in gradyanı, örneklerin gradyanlarının ortalamasıdır. LLM'ler daha kararlı gradyanlar için çok büyük batch'lerle eğitilir; GPT-3'te adım başına yaklaşık 3,2 milyon token işlendi.
- Aktivasyon belleği batch boyutuyla büyüdüğü için büyük batch'ler GPU'ya sığmaz.
- Gradyan biriktirme, batch'i mikro batch'lere böler; her birinin gradyanını toplar ve bütün mikro batch'ler bitince tek bir güncelleme yapar.
- Eşit büyüklükteki mikro batch'lerde sonuç, büyük batch ile eğitimin tam aynısıdır. Python örneğinde dört mikro batch'in ortalaması ve büyük batch'in gradyanı ikisi de -51 çıktı.
- Etkili batch boyutu = mikro batch × biriktirme sayısı × GPU sayısı.
- Kaybı biriktirme sayısına bölmeyi unutmak, öğrenme hızını gizlice büyütür. Mikro batch'lerdeki örnek ya da token sayıları farklıysa, sayılarla ağırlıklandırmak gerekir.
- Veri paralelliğinde eşitleme (`no_sync`) ve karma hassasiyette ölçek güncellemesi yalnızca son mikro batch'te yapılır. Biriktirme belleği azaltır, eğitimi hızlandırmaz.
:::

## Kaynaklar

- [Brown ve ark. (2020): Language Models are Few-Shot Learners (GPT-3, ar5iv HTML sürümü)](https://ar5iv.labs.arxiv.org/html/2005.14165)
- [PyTorch belgeleri: Automatic Mixed Precision examples (gradyan biriktirme bölümü)](https://docs.pytorch.org/docs/2.15/notes/amp_examples.html)
- [PyTorch belgeleri: DistributedDataParallel ve no_sync](https://docs.pytorch.org/docs/2.15/generated/torch.nn.parallel.DistributedDataParallel.html)
