---
title: Eğitim kararlılığı (Training Stability)
description: Büyük bir LLM eğitiminin neden raydan çıktığını ve nasıl ayakta tutulduğunu anlatır; kayıp sıçramaları, patlayan ve kaybolan gradyanlar, gradyan kırpma, öğrenme oranı ısınması ve azalması, z-loss ve QK-norm, OPT-175B ile PaLM raporlarından gerçek örnekler.
---

# Eğitim kararlılığı (Training Stability)

Bir LLM'i eğitmek haftalar süren ve binlerce GPU'yu meşgul eden bir iştir. Bu sürenin ortasında kayıp birden fırlayabilir, sayılar taşıp anlamsız hale gelebilir ve o ana kadar harcanan emeğin bir kısmı çöpe gidebilir. Bu sayfada eğitimin neden kararsızlaştığını, gerçek eğitim raporlarında neler yaşandığını ve kararlılığı korumak için kullanılan başlıca teknikleri göreceksiniz.

::: info Bu konuda
- Kayıp, gradyan ve öğrenme oranı: kısa bir tanıtım
- Kararlı ve kararsız eğitim neye benzer?
- Gerçek raporlar: OPT-175B'nin günlüğü ve PaLM'in kayıp sıçramaları
- Patlayan ve kaybolan gradyanlar
- Gradyan kırpma ve Python ile toplam norm hesabı
- Öğrenme oranı ısınması ve kosinüs azalma
- Logitleri dizginlemek: z-loss ve QK-norm
- Veri, sayı biçimi ve başlangıç değerleri
- Bir sıçrama olduğunda ne yapılır?
:::

## Önce üç kavram: kayıp, gradyan, öğrenme oranı

Kararlılığı konuşmak için eğitimin bir adımında neler olduğunu kabaca bilmek gerekir. Bu kavramlar ilerideki bir bölümde ayrıntılı anlatılacak; burada yalnızca sayfayı izlemeye yetecek kadarını görelim.

**Kayıp** (**loss**), modelin ne kadar yanıldığını ölçen tek bir sayıdır. Bir LLM, metindeki bir sonraki token'ı tahmin etmeye çalışır ([Sonraki token tahmini](./next-token-prediction)). Doğru token'a düşük olasılık verdiyse kayıp büyük, yüksek olasılık verdiyse küçük olur. Eğitimin amacı bu sayıyı adım adım küçültmektir.

**Gradyan** (**gradient**), her parametrenin kaybı hangi yönde ve ne kadar etkilediğini söyleyen sayılar listesidir. Sisli bir dağda aşağı inmeye çalıştığınızı düşünün. Etrafı göremezsiniz ama ayağınızın altındaki eğimi hissedersiniz. Gradyan bu eğimdir: "bu yöne gidersen aşağı inersin" der. Bir modelin milyarlarca parametresi olduğu için gradyan da milyarlarca sayıdan oluşur ([Model parametreleri](./model-parameters)).

**Öğrenme oranı** (**learning rate**), o eğim yönünde ne kadar büyük bir adım atılacağıdır. Her eğitim adımında optimize edici (**optimizer**) her parametreyi gradyanın tersi yönünde, öğrenme oranıyla orantılı biçimde biraz değiştirir. LLM'lerde en yaygın optimize edici Adam ve onun bir türevi olan AdamW'dir.

Bu üçü arasındaki denge hassastır. Adım çok küçükse eğitim yavaş ilerler. Adım çok büyükse vadinin dibini aşıp karşı yamaca çıkarsınız; daha da büyükse dağdan uçarsınız.

::: tip Akılda tutun
Her eğitim adımı üç şeye dayanır: kayıp (ne kadar yanıldık), gradyan (hangi yöne düzeltmeli) ve öğrenme oranı (ne kadar düzeltmeli). Kararsızlık çoğu zaman bu üçünden birinin kontrolden çıkmasıdır.
:::

## Kararlı ve kararsız eğitim

Sağlıklı bir ön eğitimde ([Ön eğitim](./pretraining)) kayıp başta hızla, sonra giderek yavaşlayarak iner. Adımdan adıma küçük dalgalanmalar olur, çünkü her adımda farklı bir veri parçası görülür. Ama genel eğilim aşağı doğrudur.

Kararsızlık üç biçimde görünür:

1. **Kayıp sıçraması** (**loss spike**): Kayıp birkaç adım içinde aniden yükselir. Bazen kendiliğinden geri iner, bazen inmez.
2. **Ayrışma** (**divergence**): Kayıp geri dönmez, yükselmeye devam eder. Sonunda sayılar taşar ve kayıp "NaN" (**not a number**, sayı değil) olur. Bu noktadan sonra eğitim artık hiçbir şey öğrenmez.
3. **Sinsi bozulma**: Kayıp normal görünür ama gradyanların büyüklüğü yavaş yavaş artar ya da bazı ara değerler büyümeye başlar. Bu genellikle ileride bir sıçramanın habercisidir.

Kayıp eğrilerinin nasıl izlendiği ve okunduğu [Kayıp izleme](./loss-monitoring) konusunda ayrıca anlatılıyor. Bu sayfa, sorunların nedenlerine ve önlemlerine odaklanıyor.

::: warning Küçük modelde görünmeyen sorun büyükte çıkar
Kararsızlık çoğu zaman ölçekle birlikte ortaya çıkar. PaLM ekibi kayıp sıçramalarını yalnızca en büyük modelde gördüğünü, küçük modellerde görmediğini yazar. OLMo 2 raporu da deneylerinde model büyüdükçe sıçramaların sıklaştığını söyler. Küçük bir denemede sorunsuz çalışan ayarlar, aynı ayarların büyük modelde de çalışacağını garanti etmez.
:::

## Gerçek raporlardan iki örnek

Büyük modellerin eğitimi çoğu zaman kapalı kapılar ardında yapılır ve yaşanan sorunlar yayımlanmaz. İki istisna, konuyu somutlaştırmak için çok değerlidir.

### OPT-175B ve günlüğü

Meta'nın 2022'de yayımladığı OPT-175B, 175 milyar parametreli bir modeldir. Ekip yalnızca makaleyi değil, eğitim sırasında tuttuğu günlüğü (**logbook**) de yayımladı. Makaleye göre model 992 adet 80 GB'lık A100 GPU üzerinde eğitildi ve yaklaşık 180 milyar token gördü.

Makalenin eğitim süreci bölümü şunları anlatır:

- Yaklaşık iki ay boyunca donanım arızaları **en az 35 elle yeniden başlatmaya** ve 100'den fazla sunucunun değiştirilmesine yol açtı. Ekip, otomatik yeniden başlatmaların sayısını da 70'in üzerinde tahmin ediyor.
- Kayıp ayrışmaları (**loss divergence**) yaşandı. Ekip bunları öğrenme oranını düşürüp daha önceki bir kontrol noktasından yeniden başlatarak aştı.
- Eğitimin başında gradyan kırpma eşiğini 1,0'dan 0,3'e indirmenin kararlılığa yardım ettiğini yazıyorlar.

Günlüğün yüzde 10 noktasında yazılan özet daha da açık konuşur. İlk denemelerde her yeniden başlatmadan "birkaç yüz güncelleme sonra" gradyan normu patlamaları, kayıp patlamaları ve NaN değerleri görülmüş. Ekip önce öğrenme oranını düşürmeye odaklanmış, gradyan kırpma eşiğini önce 2,5'ten 1,5'e, sonra 1,0'a indirmiş. Adam optimize edicisinin β2 ayarını 0,98'den 0,95'e çekmişler.

### PaLM'in kayıp sıçramaları

Google'ın 2022'de yayımladığı PaLM, 540 milyar parametreli ve 780 milyar token ile eğitilmiş bir modeldir. Makalenin eğitim kararsızlığı bölümü, en büyük modelde gradyan kırpma açık olmasına rağmen **yaklaşık 20 kez** kayıp sıçraması görüldüğünü söyler.

Ekibin çözümü basit ama etkiliydi: sıçramanın başlamasından yaklaşık 100 adım önceki bir kontrol noktasına geri dönmek ve sıçramadan önce ve sıçrama sırasında görülen yaklaşık 200–500 batch'i atlamak. Bu yapıldığında kayıp o noktada bir daha sıçramadı.

<LlmTrainingStabilityLossSpikeDiagram />

Ekibin vardığı sonuç ilginçtir. Sıçramaların "kötü veri"den kaynaklandığını düşünmüyorlar. Sıçramanın çevresindeki aynı batch'leri, farklı ve daha önceki bir kontrol noktasından başlayarak yeniden eğittiklerinde sıçrama görülmemiş. Vardıkları sonuç, sıçramaların belirli veri parçalarıyla modelin o anki belirli parametre durumunun bir araya gelmesinden doğduğu.

Bu iki rapor, aynı dersi farklı yönlerden verir: büyük ölçekte kararsızlık istisna değil, beklenen bir durumdur. Bu yüzden eğitim, sorun çıkacağı varsayılarak kurulur: sık kontrol noktası ([Eğitim kontrol noktaları](./training-checkpoints)), sürekli izleme ve hazır bir müdahale planı.

::: tip Akılda tutun
Büyük bir eğitimde kayıp sıçraması olacağını varsayın. Soru "olacak mı?" değil, "olduğunda ne kadar çabuk fark edip geri dönebiliriz?" sorusudur.
:::

## Patlayan ve kaybolan gradyanlar

Bir LLM, art arda dizilmiş onlarca katmandan oluşur ([Model katmanları](./model-layers)). Her katman, kendisine gelen sayıları işleyip bir sonrakine verir. Gradyan hesaplanırken bu zincir sondan başa doğru yürünür ve her katmanda bir çarpma yapılır.

Çarpmaların sorunu, küçük farkların zincir boyunca birikmesidir. Bir fotokopinin fotokopisini çektiğinizi düşünün. Her kopya bir öncekinden yalnızca biraz daha açık ya da koyu olsa bile, elli kopya sonra sayfa ya bembeyaz ya da simsiyah olur. Aşağıdaki kod, her katmanda 1,1 ve 0,9 ile çarpmanın ne kadar hızlı büyüdüğünü ya da söndüğünü gösteriyor:

```python
for katman in [10, 50, 100]:
    buyuyen = 1.1 ** katman
    sonen = 0.9 ** katman
    print(f"{katman:>3} katman | 1.1^n = {buyuyen:12.2f} | 0.9^n = {sonen:.6f}")
```

```text
 10 katman | 1.1^n =         2.59 | 0.9^n = 0.348678
 50 katman | 1.1^n =       117.39 | 0.9^n = 0.005154
100 katman | 1.1^n =     13780.61 | 0.9^n = 0.000027
```

Her katmanda yalnızca yüzde 10'luk bir sapma, 100 katman sonra 13 bininden fazla kat büyümeye ya da neredeyse sıfıra düşmeye dönüşür. Gerçek modeller bu kadar basit değildir ama mantık aynıdır:

- **Patlayan gradyan** (**exploding gradient**): Gradyan aşırı büyür. Optimize edici dev bir adım atar, parametreler bozulur ve kayıp fırlar. Kayıp sıçramalarının arkasında çoğu zaman bu vardır.
- **Kaybolan gradyan** (**vanishing gradient**): Gradyan, ilk katmanlara ulaşana kadar neredeyse sıfıra iner. O katmanlar hiç öğrenmez.

Bu iki sorun, 2012'de yayımlanan Pascanu, Mikolov ve Bengio makalesinde yinelemeli sinir ağları için sistemli biçimde incelenmiş ve patlayan gradyana karşı gradyan normunu kırpmak önerilmiştir. Bugünkü LLM'ler farklı bir mimari kullanır, ama aynı çözüm hala standarttır. Modern mimarideki artık bağlantılar (**residual connection**) ve normalleştirme katmanları da gradyanın zincir boyunca sağlıklı taşınmasına yardım eder; bunlar [Model mimarisi](./model-architecture) konusunda anlatılıyor.

::: tip Akılda tutun
Derin bir ağda gradyan, katman katman çarpılarak hesaplanır. Küçük sapmalar çarpılarak büyür: ya patlar ya söner.
:::

## Gradyan kırpma

**Gradyan kırpma** (**gradient clipping**), patlayan gradyana karşı ilk savunma hattıdır. Fikir şudur: gradyanın yönüne dokunma, ama boyu bir eşiği aşarsa onu eşiğe kadar kısalt.

Gradyanın "boyu" için **toplam norm** (**global norm**) kullanılır. Bütün parametrelerin gradyanları tek ve çok uzun bir liste gibi düşünülür. Her sayının karesi alınır, hepsi toplanır ve toplamın karekökü alınır. Bu, okulda gördüğünüz Pisagor uzunluğunun milyarlarca boyutlu halidir. PyTorch'un `clip_grad_norm_` fonksiyonu da belgelerine göre tam olarak bunu yapar: bütün gradyanları tek bir vektör gibi ele alıp normunu hesaplar ve varsayılan olarak 2-normunu (yani bu Pisagor uzunluğunu) kullanır.

Aşağıdaki kod üç sayılık oyuncak bir gradyan üzerinde aynı işlemi yapıyor:

```python
import math

def toplam_norm(gradyanlar):
    return math.sqrt(sum(g * g for g in gradyanlar))

def norm_kirp(gradyanlar, esik=1.0):
    norm = toplam_norm(gradyanlar)
    if norm <= esik:
        return gradyanlar, norm             # eşiğin altında: dokunma
    oran = esik / (norm + 1e-6)             # ne kadar kısaltılacak
    return [g * oran for g in gradyanlar], norm

normal = [0.3, -0.2, 0.4]
patlayan = [12.0, -9.0, 20.0]

for ad, gradyan in [("normal", normal), ("patlayan", patlayan)]:
    yeni, norm = norm_kirp(gradyan)
    print(ad, "| norm:", round(norm, 3), "| kırpılmış:", [round(g, 3) for g in yeni],
          "| yeni norm:", round(toplam_norm(yeni), 3))
```

```text
normal | norm: 0.539 | kırpılmış: [0.3, -0.2, 0.4] | yeni norm: 0.539
patlayan | norm: 25.0 | kırpılmış: [0.48, -0.36, 0.8] | yeni norm: 1.0
```

Normal gradyanın normu 0,539'dur. Bu, 1,0 eşiğinin altında kaldığı için gradyana hiç dokunulmaz. Patlayan gradyanın normu ise 25'tir (12² + 9² + 20² = 625, karekökü 25). Kod her sayıyı 25'e böler. Sonuçtaki [0,48; -0,36; 0,8], orijinalle aynı yönü gösterir, çünkü her sayı aynı oranda küçültüldü. Ama boyu artık 1'dir. Paydadaki küçük `1e-6`, normun sıfır olduğu uç durumda sıfıra bölmeyi önlemek içindir.

Eşik olarak 1,0 çok yaygındır. PaLM makalesi bütün modellerde 1,0 eşiğiyle toplam norm kırpma kullandığını, Llama 2 makalesi de 1,0 eşiği kullandığını yazar. OPT ekibi ise yukarıda gördüğünüz gibi eşiği eğitim sırasında 0,3'e kadar indirdi.

::: warning Kırpma sorunu çözmez, yalnızca hasarı sınırlar
Gradyan kırpma, tek bir kötü adımın modeli dağıtmasını önler. Ama gradyan neden bu kadar büyüdü sorusunu cevaplamaz. PaLM'deki 20 sıçrama, kırpma açıkken yaşandı. Kırpmanın ne sıklıkla devreye girdiğini de izleyin: her adımda kırpma oluyorsa, öğrenme oranı muhtemelen fazla yüksektir ya da modelde başka bir sorun vardır.
:::

::: tip Akılda tutun
Gradyan kırpma gradyanın yönünü korur, yalnızca boyunu sınırlar. Ucuz ve neredeyse her LLM eğitiminde açıktır, ama tek başına yeterli değildir.
:::

## Öğrenme oranı: ısınma ve azalma

Öğrenme oranı eğitim boyunca sabit tutulmaz. Neredeyse her büyük LLM eğitiminde iki aşamalı bir plan (**learning rate schedule**) kullanılır.

**Isınma** (**warmup**): Eğitimin ilk birkaç bin adımında oran sıfıra yakın bir değerden hedeflenen tepe değerine doğru yavaş yavaş artırılır. Başlangıçta parametreler rastgeledir ve gradyanlar düzensizdir. Adam gibi optimize ediciler de gradyanların geçmişine dair tuttukları istatistikleri henüz oturtmamıştır. Bu ortamda büyük adımlar atmak, modeli daha ilk adımlarda bozabilir. Isınma, araba motorunu soğukken zorlamamaya benzer.

**Azalma** (**decay**): Tepe noktasından sonra oran yavaş yavaş düşürülür. En yaygın biçim **kosinüs azalma**dır (**cosine decay**): oran, bir kosinüs eğrisinin yarısı gibi önce yavaş, ortada hızlı, sonda yine yavaş iner. Eğitimin sonuna doğru küçülen adımlar, modelin vadinin dibine yerleşmesini sağlar.

Yayımlanmış birkaç örnek:

| Model | Isınma | Azalma | Kaynak |
| --- | --- | --- | --- |
| OPT-175B (2022) | 2000 adım, doğrusal | doğrusal, tepenin %10'una | OPT makalesi |
| Llama 2 (2023) | 2000 adım | kosinüs, tepenin %10'una | Llama 2 makalesi |
| Llama 3 405B (2024) | 8000 adım, doğrusal | kosinüs, 1,2 milyon adımda 8×10⁻⁵'ten yaklaşık 8×10⁻⁷'ye | Llama 3 makalesi |

Aşağıdaki fonksiyon ısınma ve kosinüs azalmayı birlikte hesaplıyor. Tepe değeri 3×10⁻⁴, ısınma 2000 adım, toplam eğitim 100 000 adım ve taban, tepenin yüzde 10'u. Bu değerler örnek içindir:

```python
import math

def ogrenme_orani(adim, tepe=3e-4, isinma=2000, toplam=100_000, taban_orani=0.1):
    if adim < isinma:
        return tepe * (adim + 1) / isinma               # doğrusal ısınma
    ilerleme = (adim - isinma) / (toplam - isinma)      # 0'dan 1'e
    kosinus = 0.5 * (1 + math.cos(math.pi * ilerleme))  # 1'den 0'a
    taban = tepe * taban_orani
    return taban + (tepe - taban) * kosinus

for adim in [0, 500, 1000, 1999, 2000, 25_000, 50_000, 75_000, 100_000]:
    print(f"{adim:>7} | {ogrenme_orani(adim):.2e}")
```

```text
      0 | 1.50e-07
    500 | 7.51e-05
   1000 | 1.50e-04
   1999 | 3.00e-04
   2000 | 3.00e-04
  25000 | 2.65e-04
  50000 | 1.69e-04
  75000 | 7.11e-05
 100000 | 3.00e-05
```

`1.50e-07`, 1,5 × 10⁻⁷ yani 0,00000015 demektir. İlk adımda oran, tepenin 2000'de biri kadardır. 1000. adımda tepenin yarısına, 1999. adımda tepeye ulaşır. Sonra kosinüs devreye girer: `ilerleme` 0'dan 1'e giderken `kosinus` 1'den 0'a iner. Yolun yarısında (50 000. adım civarı) oran, tepe ile tabanın yaklaşık ortasındadır. Son adımda taban değerine, 3 × 10⁻⁵'e varır.

<LlmTrainingStabilityLrScheduleDiagram />

::: warning Öğrenme oranı, kararsızlığın ilk şüphelisidir
Tepe öğrenme oranı çok yüksekse eğitim ilk binlerce adımda iyi gidiyormuş gibi görünüp sonra dağılabilir. OPT ekibinin günlüğünde ilk tepkinin öğrenme oranını düşürmek olması tesadüf değildir. Büyük modeller genellikle küçük modellerden daha düşük tepe oranlarıyla eğitilir. Llama 3 405B'nin 8 × 10⁻⁵'lik tepe değeri bunun bir örneğidir.
:::

::: tip Akılda tutun
Öğrenme oranı önce ısınmayla yavaşça yükselir, sonra (çoğunlukla kosinüs biçiminde) azalır. Isınma başlangıçtaki kırılgan dönemi korur, azalma sondaki ince ayarı sağlar.
:::

## Logitleri dizginlemek: z-loss ve QK-norm

Bazı kararsızlıkların kaynağı, modelin içindeki ara değerlerin zamanla büyümesidir. Bunun en bilinen iki örneği, çıktı logitleri ve dikkat logitleridir.

### Çıktı logitleri ve z-loss

Model, her olası token için bir ham puan üretir. Bu puanlara **logit** denir ([Logit değerleri](./logits)). Softmax fonksiyonu logitleri olasılıklara çevirir ([Softmax olasılıkları](./softmax)). Bunu yaparken her logitin üssünü alır ve hepsini toplar. Bu toplama **Z** denir ve her olasılık, kendi üssünün Z'ye bölünmesiyle bulunur.

Softmax'in tuhaf bir özelliği vardır: bütün logitlere aynı sayıyı eklerseniz olasılıklar hiç değişmez. Yani kayıp, logitlerin "genel seviyesinin" kaymasını fark etmez. Bu seviye eğitim boyunca serbestçe sürüklenip çok büyüyebilir. Büyük sayılar da düşük hassasiyetli sayı biçimlerinde ([Karma hassasiyetli eğitim](./mixed-precision-training)) taşmaya ve yuvarlama hatalarına yol açar.

PaLM ekibi bunun için kayba küçük bir ek terim koydu: **z-loss**. Formülü 10⁻⁴ · (log Z)²'dir. log Z sıfırdan uzaklaştıkça bu terim büyür ve model logit seviyesini sıfır civarında tutmaya yönelir. Makale bunun eğitim kararlılığını artırdığını söyler. Aşağıdaki kod, aynı olasılıkları veren iki logit listesinin z-loss değerlerini karşılaştırıyor:

```python
import math

def softmax(logitler):
    m = max(logitler)
    usler = [math.exp(x - m) for x in logitler]
    z = sum(usler)
    return [u / z for u in usler]

def log_z(logitler):
    m = max(logitler)
    return m + math.log(sum(math.exp(x - m) for x in logitler))

def z_kaybi(logitler, katsayi=1e-4):
    return katsayi * log_z(logitler) ** 2

kucuk = [2.0, 1.0, 0.5]
kaymis = [x + 60 for x in kucuk]     # hepsine 60 eklendi
buyuk = [x * 10 for x in kucuk]      # hepsi 10 ile çarpıldı

for ad, l in [("küçük", kucuk), ("kaymış", kaymis), ("büyük", buyuk)]:
    print(f"{ad:<7} olasılıklar: {[round(p, 3) for p in softmax(l)]}"
          f"  log Z = {log_z(l):6.2f}  z-kaybı = {z_kaybi(l):.4f}")
```

```text
küçük   olasılıklar: [0.629, 0.231, 0.14]  log Z =   2.46  z-kaybı = 0.0006
kaymış  olasılıklar: [0.629, 0.231, 0.14]  log Z =  62.46  z-kaybı = 0.3902
büyük   olasılıklar: [1.0, 0.0, 0.0]  log Z =  20.00  z-kaybı = 0.0400
```

İlk iki satır aynı olasılıkları verir. Normal kayıp bu ikisini ayırt edemez. z-loss ise kaymış listeyi 0,0006 yerine 0,3902 ile cezalandırır, yani modele "logitlerini sıfır civarında tut" der. Üçüncü satır başka bir şeyi gösteriyor: logitleri 10 ile çarpınca olasılıklar neredeyse tek bir token'a yığılır. Bu, bir sonraki bölümün konusudur.

Kodda `max(logitler)` çıkarılarak üs alınmasının nedeni de kararlılıktır. `math.exp(62)` gibi büyük üsler hesaplanabilir ama `math.exp(1000)` Python'da `OverflowError` verir. En büyük değeri çıkarmak sonucu değiştirmez ama taşmayı önler. Gerçek kütüphaneler de softmax'i bu hileyle hesaplar.

### Dikkat logitleri ve QK-norm

LLM'lerin kalbindeki **dikkat** (**attention**) mekanizması, her token'ın metindeki diğer token'lara ne kadar "bakacağına" karar verir. Bunun için her token iki vektör üretir: bir sorgu (**query**) ve bir anahtar (**key**). Sorgu ile anahtarın çarpımından bir dikkat logiti çıkar ve bu logitler de softmax'ten geçer. Ayrıntılar [Dikkat başlıkları](./attention-heads) konusunda ve ilerideki Transformer bölümünde anlatılacak.

Sorun şudur: sorgu ve anahtar vektörleri eğitim sırasında büyürse, çarpımları da büyür. Yukarıdaki "büyük" satırında gördüğünüz gibi büyük logitler softmax'i neredeyse tek bir seçeneğe yığar. Dikkat, bütün ağırlığını tek bir token'a verir ve bu durum eğitimi kararsızlaştırır.

Google'ın 2023'te yayımladığı ViT-22B makalesi (22 milyar parametreli bir görüntü modeli) bunu açıkça raporlar. Ekip, yaklaşık 8 milyar parametreli modellerde birkaç bin adım sonra kaybın ayrıştığını gözlemledi. Nedeni, dikkat logitlerindeki aşırı büyük değerlerdi; bunlar neredeyse "tek sıcak" (**one-hot**) dikkat ağırlıklarına yol açıyordu. Çözüm **QK-norm** oldu: sorgu ve anahtar vektörleri, çarpılmadan önce bir normalleştirme katmanından (**LayerNorm**) geçirilir. Böylece boyları sınırlı kalır ve dikkat logitleri kontrolsüzce büyüyemez.

Bu fikirler görüntü modellerinden dil modellerine de geçti. Allen Institute for AI'ın açık OLMo 2 raporu, QK-norm ile normalleştirme katmanlarının yerini değiştiren bir düzenlemeyi birlikte kullanınca gradyan normundaki hem büyümenin hem de sıçramaların azaldığını, ayrıca z-loss kullandığını yazar.

::: tip Akılda tutun
Softmax'e giren sayılar çok büyürse hem sayısal taşma hem de "tek seçeneğe yığılma" olur. z-loss çıktı logitlerini, QK-norm dikkat logitlerini dizginler.
:::

## Veri, sayı biçimi ve başlangıç değerleri

Kararlılık yalnızca optimize edicinin işi değildir. Raporlarda sık geçen birkaç başka etken daha var:

- **Veri.** OLMo 2 ekibi, aynı n-gram'ın (art arda gelen birkaç token'lık dizinin) 32 ya da daha fazla kez tekrarlandığı belgeleri veriden çıkardı. Rapor, bunun gradyan sıçramalarını belirgin biçimde azalttığını ama tamamen ortadan kaldırmadığını söyler. Tekrarlı ve bozuk metinlerin ayıklanması [Veri kümesi filtreleme](./dataset-filtering) ve [Yinelenen verinin ayıklanması](./data-deduplication) konularında anlatılıyor.
- **Sayı biçimi.** FP16 gibi dar aralıklı biçimlerde küçük gradyanlar sıfıra yuvarlanabilir; bunu önlemek için kayıp ölçekleme (**loss scaling**) kullanılır. OPT makalesi, ayrışmaların dinamik kayıp ölçekleyicinin sıfıra düşmesiyle ilişkili olduğunu yazar. Daha geniş aralıklı BF16 biçimi bu sorunu büyük ölçüde azaltır. Ayrıntılar [Karma hassasiyetli eğitim](./mixed-precision-training) konusunda.
- **Başlangıç değerleri.** Parametrelerin eğitim başında hangi rastgele değerlerle başlatıldığı (**initialization**) önemlidir. OLMo 2 raporu, önceki sürümün başlatma yönteminin test ortamında çabuk kararsızlaştığını, yeni yöntemin ise kararlı kaldığını gösterir.
- **Optimize edici ayarları.** OPT günlüğündeki β2 değişikliği (0,98'den 0,95'e) gibi küçük ayarlar da kararlılığı etkiler. β2, Adam'ın gradyan büyüklüğüne dair hafızasının ne kadar uzun olduğunu belirler. Daha kısa hafıza, ani değişimlere daha çabuk uyum sağlar.

::: warning Tek bir sihirli ayar yoktur
Raporlardaki önlemler birlikte işe yarar. OLMo 2 raporu bile QK-norm ile normalleştirme düzenlemesinin tek başlarına etkili olmadığını, birlikte kullanıldıklarında işe yaradığını yazar. Başka bir ekibin ayarını kopyalamak, sizin modelinizde aynı kararlılığı garanti etmez.
:::

## Bir sıçrama olduğunda ne yapılır?

Bütün önlemlere rağmen sıçrama olursa, raporlarda tekrar tekrar karşımıza çıkan bir sıra vardır:

1. **Fark edin.** Kayıp ve gradyan normu sürekli izlenir. Otomatik bir uyarı, sıçramayı dakikalar içinde yakalar ([Kayıp izleme](./loss-monitoring)).
2. **Bekleyip görün mü, geri mi dönün?** Bazı küçük sıçramalar kendiliğinden geçer. Kayıp birkaç yüz adım içinde eski seviyesine dönmüyorsa beklemek zaman kaybıdır.
3. **Geri dönün.** Sıçramadan önceki sağlıklı bir kontrol noktası yüklenir. PaLM ekibi yaklaşık 100 adım önceye dönüyordu. Bunun mümkün olması için kontrol noktalarının sık alınması gerekir ([Eğitim kontrol noktaları](./training-checkpoints)).
4. **Bir şeyi değiştirin.** Aynı noktadan aynı ayarlarla devam etmek aynı sıçramayı tekrarlayabilir. PaLM ekibi sorunlu batch'leri atladı. OPT ekibi öğrenme oranını düşürdü ve kırpma eşiğini sıkılaştırdı.
5. **Kaydedin.** Ne olduğu ve ne yapıldığı not edilir. OPT günlüğü tam olarak böyle bir kayıttır ve sonraki ekipler için değerli bir kaynaktır.

::: warning Atlanan veri, sessizce kaybolan veridir
Batch atlamak pratik bir çözümdür ama o veri model tarafından hiç görülmez. Birkaç yüz batch, trilyonlarca token'lık bir eğitimde önemsizdir. Ama aynı veri kaynağından sürekli batch atlanıyorsa, o kaynakta bir sorun olabilir ve kaynağın incelenmesi gerekir.
:::

::: tip Akılda tutun
Sıçramaya karşı plan: fark et, sağlıklı bir kontrol noktasına dön, bir şeyi değiştir (veri sırası, öğrenme oranı, kırpma) ve yaptığını kaydet.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Kayıp | loss | Modelin ne kadar yanıldığını ölçen sayı; eğitim bunu küçültmeye çalışır. |
| Gradyan | gradient | Her parametrenin kaybı hangi yönde ne kadar değiştirdiğini gösteren sayılar. |
| Öğrenme oranı | learning rate | Her adımda parametrelerin ne kadar değiştirileceğini belirleyen çarpan. |
| Kayıp sıçraması | loss spike | Kaybın birkaç adım içinde aniden yükselmesi. |
| Ayrışma | divergence | Kaybın geri dönmeden yükselmesi, sonunda NaN olması. |
| Patlayan gradyan | exploding gradient | Katmanlar boyunca çarpılarak aşırı büyüyen gradyan. |
| Kaybolan gradyan | vanishing gradient | Katmanlar boyunca çarpılarak sıfıra yaklaşan gradyan. |
| Gradyan kırpma | gradient clipping | Gradyanın toplam normunu bir eşikle sınırlama; yön korunur. |
| Toplam norm | global norm | Bütün gradyanlar tek bir vektör sayılarak hesaplanan uzunluk. |
| Isınma | warmup | Öğrenme oranının başlangıçta küçük değerden tepeye yavaşça çıkarılması. |
| Kosinüs azalma | cosine decay | Öğrenme oranının kosinüs eğrisi biçiminde düşürülmesi. |
| z-loss | z-loss | Softmax toplamının logaritmasını sıfır civarında tutan ek kayıp terimi. |
| QK-norm | QK normalization | Sorgu ve anahtar vektörlerinin dikkat hesabından önce normalleştirilmesi. |
| Kayıp ölçekleme | loss scaling | FP16 eğitimde küçük gradyanların sıfıra yuvarlanmasını önleyen çarpma. |

## Özet

::: tip Özet
- Eğitim kararsızlığı kayıp sıçraması, ayrışma (NaN) ya da gradyan normunun sinsi büyümesi olarak görünür ve model büyüdükçe sıklaşır.
- OPT-175B'de en az 35 elle yeniden başlatma, öğrenme oranı düşürmeleri ve sıkılaştırılan gradyan kırpma; PaLM 540B'de kırpma açıkken yaklaşık 20 kayıp sıçraması yaşandı.
- PaLM'in çözümü: sıçramadan yaklaşık 100 adım önceki kontrol noktasına dönmek ve yaklaşık 200–500 batch'i atlamak. Sıçramalar veri ile parametre durumunun birleşiminden doğuyordu.
- Derin ağlarda gradyan katman katman çarpılır; küçük sapmalar patlayan ya da kaybolan gradyana dönüşür.
- Gradyan kırpma, toplam normu (çoğunlukla 1,0) aşan gradyanı yönünü koruyarak kısaltır.
- Öğrenme oranı önce ısınmayla yükselir, sonra çoğunlukla kosinüs biçiminde azalır.
- z-loss çıktı logitlerinin, QK-norm dikkat logitlerinin kontrolsüz büyümesini önler. Veri temizliği, sayı biçimi ve başlatma yöntemi de kararlılığı etkiler.
:::

## Kaynaklar

- [Chowdhery vd., PaLM: Scaling Language Modeling with Pathways (arXiv, 2022)](https://arxiv.org/abs/2204.02311)
- [Zhang vd., OPT: Open Pre-trained Transformer Language Models (arXiv, 2022)](https://arxiv.org/abs/2205.01068)
- [OPT-175B eğitim günlüğü ve ara notlar (GitHub, metaseq)](https://github.com/facebookresearch/metaseq/tree/main/projects/OPT/chronicles)
- [Dehghani vd., Scaling Vision Transformers to 22 Billion Parameters (arXiv, 2023)](https://arxiv.org/abs/2302.05442)
- [OLMo Team, 2 OLMo 2 Furious (arXiv, 2025)](https://arxiv.org/abs/2501.00656)
- [PyTorch belgeleri: torch.nn.utils.clip_grad_norm_](https://docs.pytorch.org/docs/stable/generated/torch.nn.utils.clip_grad_norm_.html)
