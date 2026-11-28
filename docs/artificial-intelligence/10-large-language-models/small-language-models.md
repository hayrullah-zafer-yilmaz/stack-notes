---
title: Küçük dil modelleri (SLM)
description: Küçük dil modelinin tanımı ve örnekleri, cihazda çalışmanın gizlilik, gecikme, çevrimdışı kullanım ve maliyet kazançları, bir modelin telefona sığıp sığmayacağının hesabı, Llama 3.2 ve Phi-3-mini ile gerçek telefon ölçümleri, küçük modelleri güçlendiren yöntemler (çok veri, bilgi damıtma, budama, niceleme) ve küçük modellerin sınırları.
---

# Küçük dil modelleri (SLM)

Her iş için yüz milyarlarca parametreli bir modele gerek yoktur. Bir mesajı özetlemek, bir e-postayı sınıflandırmak ya da telefonda internet olmadan basit bir soruyu cevaplamak için birkaç milyar, hatta birkaç yüz milyon parametreli bir model yetebilir. Bu tür modellere küçük dil modeli denir. Bu sayfada küçük modellerin neden önemli olduğunu, bir telefona nasıl sığdırıldıklarını, küçük boyutlarına rağmen nasıl yetenekli hale getirildiklerini ve nerede yetersiz kaldıklarını göreceksiniz.

::: info Bu konuda
- Küçük dil modeli nedir? Örnek modeller
- Neden küçük model: gizlilik, gecikme, çevrimdışı kullanım, maliyet
- Bir model telefona sığar mı? Bellek hesabı
- Gerçek ölçümler: Llama 3.2 ve Phi-3-mini telefonda
- Küçük modelleri güçlendiren yöntemler: çok ve iyi veri, bilgi damıtma, budama, niceleme
- Bilgi damıtmanın Python ile küçük bir örneği
- Küçük modellerin sınırları ve büyük modellerle birlikte kullanımı
:::

## Küçük dil modeli nedir?

**Küçük dil modeli** (**small language model**, **SLM**) için kesin, herkesin kabul ettiği bir sınır yoktur. "Küçük" sözü, aynı dönemin en büyük modellerine göre görelidir: 2019'da 1,5 milyar parametreli GPT-2 büyük sayılıyordu; Kasım 2026'da ise trilyonun üstünde parametreli açık ağırlıklı modeller var. Bu sayfada "küçük" derken, birkaç yüz milyon ile birkaç milyar parametre arasındaki, bir telefonda ya da sıradan bir dizüstü bilgisayarda çalışabilen modelleri kastediyoruz. Parametre sayısının ne anlama geldiğini [Model parametreleri](./model-parameters) konusunda gördünüz.

Hugging Face'te yayımlanmış bazı küçük modeller:

| Model | Üretici | Yayın | Parametre | Lisans |
| --- | --- | --- | --- | --- |
| Phi-3-mini | Microsoft | Nisan 2024 | 3,8 milyar | MIT |
| Llama 3.2 1B ve 3B | Meta | Eylül 2024 | 1,24 ve 3,21 milyar | Llama 3.2 Community License |
| SmolLM2 | Hugging Face | 2024 | 135 milyon, 360 milyon, 1,7 milyar | Apache 2.0 |
| Phi-4-mini | Microsoft | Şubat 2025 | 3,8 milyar | MIT |
| Qwen3-0.6B | Alibaba | Nisan 2025 | 0,6 milyar | Apache 2.0 |
| Gemma 3 270M | Google | Ağustos 2025 | 270 milyon | Gemma Terms of Use |
| Gemma 4 E2B ve E4B | Google | Nisan 2026 | 2,3 ve 4,5 milyar etkin | Apache 2.0 |

Gemma 4'ün adındaki "E", etkin (**effective**) parametre demektir. Model kartına göre E2B modelinin gömme tablolarıyla birlikte toplam 5,1 milyar parametresi vardır, ama bunların büyük kısmı her katmana eklenmiş arama tablolarıdır ve hesaplamaya 2,3 milyarı katılır. Lisanslar konusunda [Açık ağırlıklı modeller](./open-weight-models) sayfasına bakabilirsiniz.

Küçük modeller yalnızca açık ağırlıklı değildir. Apple, 2024'te yayımladığı raporda, cihaz üzerinde çalışan yaklaşık 3 milyar parametreli bir dil modelini ve sunucuda çalışan daha büyük bir modeli birlikte kullandığını anlatmıştır. Kapalı model sağlayıcıları da ailelerinde hızlı ve ucuz küçük sürümler sunar, ama bunlar yine sağlayıcının sunucusunda çalışır.

::: tip Akılda tutun
"Küçük" görelidir. Pratik ölçüt şudur: model sizin cihazınızın belleğine sığıyor ve kabul edilebilir bir hızla çalışıyor mu?
:::

## Neden küçük model?

**Gizlilik.** Model telefonda ya da bilgisayarda çalışıyorsa, yazdığınız metin cihazdan çıkmaz. Mesajlarınızı özetleyen ya da notlarınızı düzenleyen bir asistan için bu büyük bir kazançtır. Kapalı modellerde verinin nereye gittiğini [Kapalı ağırlıklı modeller](./closed-weight-models) konusunda gördük.

**Gecikme.** İstek internet üzerinden bir sunucuya gidip gelmez. Cevap, ağ gecikmesi olmadan cihazda başlar. Klavyede kelime önerisi gibi anlık işlerde bu belirleyicidir.

**Çevrimdışı çalışma.** Uçakta, kırsal bir bölgede ya da ağın kapalı olduğu bir fabrikada da çalışır.

**Maliyet.** Token başına ücret ya da sunucu kirası yoktur; hesaplama, kullanıcının zaten sahip olduğu cihazda yapılır. Sunucuda çalıştırılsa bile küçük bir model, büyük bir modelden çok daha az GPU belleği ve enerji ister.

**Hız ve hacim.** Bir şirketin her gün milyonlarca e-postayı sınıflandırması gerektiğini düşünün. Bu basit iş için büyük bir model hem pahalı hem yavaş olur. Küçük bir model, bu işe göre ayarlandığında çoğu zaman yeterince iyidir.

## Bir model telefona sığar mı?

Bir modelin cihazda çalışabilmesi için ağırlıklarının tamamı belleğe sığmalıdır. Ağırlık belleği, parametre sayısı ile ağırlık başına bayt sayısının çarpımıdır ([Model ağırlıkları](./model-weights)). Telefonlarda modeller çoğunlukla 4 bite nicelenerek çalıştırılır: her ağırlık yarım bayt tutar.

Aşağıdaki program, beş modelin BF16 (16 bit) ve 4 bitlik ağırlık boyutunu hesaplıyor ve modelin, uygulamaya ayrılabilecek **3 GB** boş belleğe sığıp sığmadığına bakıyor. 3 GB bir varsayımdır; gerçek değer telefona ve aynı anda çalışan uygulamalara göre değişir. Parametre sayıları Hugging Face'teki dosyalardan alınmıştır.

```python
modeller = {
    "SmolLM2-360M": 361_821_120,
    "Llama 3.2 1B": 1_235_814_400,
    "Llama 3.2 3B": 3_212_749_824,
    "Phi-3-mini": 3_821_079_552,
    "Llama 3.1 8B": 8_030_261_248,
}

def sigar_mi(parametre, bit, bos_bellek_gb):
    gb = parametre * bit / 8 / 1e9        # bit → bayt → GB
    return gb, gb <= bos_bellek_gb

bos_bellek = 3.0
for ad, parametre in modeller.items():
    gb16, _ = sigar_mi(parametre, 16, bos_bellek)
    gb4, sigar = sigar_mi(parametre, 4, bos_bellek)
    print(f"{ad:13} BF16 {gb16:5.2f} GB | 4 bit {gb4:4.2f} GB | {'sığar' if sigar else 'sığmaz'}")
```

```text
SmolLM2-360M  BF16  0.72 GB | 4 bit 0.18 GB | sığar
Llama 3.2 1B  BF16  2.47 GB | 4 bit 0.62 GB | sığar
Llama 3.2 3B  BF16  6.43 GB | 4 bit 1.61 GB | sığar
Phi-3-mini    BF16  7.64 GB | 4 bit 1.91 GB | sığar
Llama 3.1 8B  BF16 16.06 GB | 4 bit 4.02 GB | sığmaz
```

`sigar_mi` fonksiyonu, parametre sayısını bit sayısıyla çarpıp 8'e bölerek bayta, sonra 10⁹'a bölerek GB'a çevirir. BF16 biçiminde yalnızca en küçük model 3 GB'a sığar. 4 bitte ise 3,8 milyar parametreli Phi-3-mini bile sığar; 8 milyar parametreli Llama 3.1 8B 4 GB'ı geçtiği için sığmaz. Bu hesap yalnızca ağırlıklar içindir. Model çalışırken bağlamdaki token'lar için ek bellek (KV önbelleği) gerekir ve bağlam uzadıkça bu bellek büyür.

Gerçek ölçümler hesabı doğruluyor. Microsoft'un 2024 tarihli Phi-3 raporuna göre phi-3-mini, 4 bite nicelendiğinde yaklaşık 1,8 GB yer tutar. Rapor, modelin A16 Bionic yongalı bir iPhone 14'te, tamamen cihazda ve internetsiz çalıştırıldığını ve saniyede 12'den fazla token ürettiğini yazar. Saniyede 12 token, ekranda rahatça takip edilebilecek bir akış hızıdır.

Meta'nın Llama 3.2 model kartı da 1B ve 3B modelleri bir Android telefonda (OnePlus 12) ölçmüştür:

<LlmOnDeviceQuantBarsDiagram />

Tablodan iki ders çıkar. Birincisi, 4 bitlik niceleme yalnızca belleği değil hızı da iyileştirir: 1B modelin dosyası 2.358 MB'tan 1.083 MB'a iner ve üretim hızı saniyede 19,2 token'dan 50,2 token'a çıkar. Bunun başlıca nedeni, her token üretilirken ağırlıkların bellekten yeniden okunmasıdır; daha az bitle saklanan ağırlıklar daha hızlı okunur. İkincisi, model büyüdükçe hız düşer: 4 bitlik 3B model, 4 bitlik 1B modelden yaklaşık 2,5 kat yavaştır.

::: warning Telefondaki model, kartındaki model değildir
Llama 3.2 model kartına göre, telefonlar için nicelenmiş 1B ve 3B sürümlerin bağlam uzunluğu 8 bin token'dır; nicelenmemiş sürümlerinki ise 128 bin token'dır. Cihaz için hazırlanan sürümler çoğu zaman daha kısa bağlamla, daha az bitle ve bazen daha az özellikle gelir. Bir modeli cihazda kullanmadan önce, o cihaz sürümünün kendi sınırlarını ve kalitesini ölçün.
:::

::: tip Akılda tutun
Telefonda bir modeli çalıştırmanın ilk şartı belleğe sığmasıdır: parametre × bit / 8. Niceleme hem belleği azaltır hem hızı artırır.
:::

## Küçük ama yetenekli: nasıl?

Ölçekleme yasaları ([Ölçekleme yasaları](./scaling-laws)), aynı yöntemle eğitilen modellerde büyük modelin daha iyi sonuç verdiğini söyler. Küçük modelleri güçlendirmek için bu yüzden başka kaldıraçlar kullanılır.

### 1. Çok daha fazla ve daha iyi veri

Bir modeli, büyüklüğüne göre hesaplama açısından en verimli miktarın çok üstünde veriyle eğitmek, eğitimi pahalılaştırır ama ortaya çıkan küçük modeli güçlendirir. Eğitim bir kez yapılır; model ise milyonlarca kez çalıştırılır. Bu yüzden eğitime fazladan harcama, çıkarımda tasarruf olarak geri döner.

Örneğin Hugging Face'in 2025 tarihli SmolLM2 raporuna göre 1,7 milyar parametreli model yaklaşık 11 trilyon token'la eğitilmiştir; bu, parametre başına 6 binden fazla token demektir. Llama 3.2'nin model kartına göre 1B ve 3B modeller 9 trilyon token'a kadar veriyle ön eğitimden geçmiştir. Verinin miktarı kadar kalitesi de önemlidir: Phi-3 raporu, 3,8 milyar parametreli modelin 3,3 trilyon token'lık, yoğun biçimde filtrelenmiş web verisi ve yapay olarak üretilmiş veriyle eğitildiğini ve MMLU testinde %69 aldığını yazar. Eğitim verisinin miktarını [Eğitim token'ları](./training-tokens), seçimini [Veri kümesi filtreleme](./dataset-filtering) konusunda bulabilirsiniz.

### 2. Bilgi damıtma

**Bilgi damıtma** (**knowledge distillation**), büyük bir modelin bildiklerini küçük bir modele aktarma yöntemidir. Büyük modele **öğretmen** (**teacher**), küçük modele **öğrenci** (**student**) denir. Fikir, Hinton, Vinyals ve Dean'in 2015 tarihli makalesiyle yaygınlaştı.

Normal eğitimde model, metindeki bir sonraki token'ı tahmin etmeyi öğrenir: doğru cevap tektir, gerisi yanlıştır. Buna **sert etiket** (**hard label**) denir. Damıtmada öğrenci, öğretmenin bütün olasılık dağılımını da taklit etmeye çalışır. Bu dağılıma **yumuşak hedefler** (**soft targets**) denir. Yumuşak hedefler, sert etiketin taşımadığı bir bilgiyi taşır: yanlış cevapların hangisinin "daha az yanlış" olduğunu.

Bir örnekle görelim. "Bahçede miyavlayan bir ..." cümlesinin devamı için öğretmenin üç aday token'a verdiği puanlar 4,0, 3,0 ve -1,0 olsun. Bu puanlara **logit** denir ([Logit değerleri](./logits)); onları olasılığa çeviren fonksiyon ise **softmax**'tır ([Softmax olasılıkları](./softmax)). Damıtmada softmax'a bir **sıcaklık** (**temperature**, T) değeri eklenir; T büyüdükçe dağılım yumuşar ([Sıcaklık](./temperature)). Sayılar örnek amaçlıdır.

```python
import math

def softmax(logitler, sicaklik=1.0):
    us = [math.exp(l / sicaklik) for l in logitler]
    toplam = sum(us)
    return [u / toplam for u in us]

adaylar = ["kedi", "köpek", "araba"]
ogretmen_logit = [4.0, 3.0, -1.0]

print("sert etiket :", [1, 0, 0])
for t in [1.0, 2.0]:
    olasilik = softmax(ogretmen_logit, t)
    print(f"T={t}: ", dict(zip(adaylar, [round(p, 3) for p in olasilik])))
```

```text
sert etiket : [1, 0, 0]
T=1.0:  {'kedi': 0.727, 'köpek': 0.268, 'araba': 0.005}
T=2.0:  {'kedi': 0.592, 'köpek': 0.359, 'araba': 0.049}
```

`softmax`, her logiti sıcaklığa bölüp üssünü alır ve toplamlarını 1'e ölçekler. Sert etiket yalnızca "kedi doğru, gerisi yanlış" der. Öğretmenin dağılımı ise daha fazlasını söyler: "köpek" yanlış ama makul bir tahmindir (0,268), "araba" ise neredeyse imkansızdır (0,005). T = 2'de bu fark daha görünür hale gelir: küçük olasılıklar büyür ve öğrenci, yanlış cevaplar arasındaki ilişkileri de öğrenebilir. Öğrencinin eğitimi, kendi dağılımını öğretmeninkine yaklaştıracak şekilde yapılır.

<LlmSlmDistillationDiagram />

Bu yöntem bugün küçük modellerin yapımında yaygındır. Meta, Llama 3.2'nin model kartında 1B ve 3B modellerin ön eğitimine Llama 3.1 8B ve 70B modellerinin logitlerini token düzeyinde hedef olarak kattığını yazar. DeepSeek de R1 modelinin yanında, R1'in çıktılarıyla eğitilmiş 1,5 ile 70 milyar arasında küçük modeller yayımlamıştır.

### 3. Budama

**Budama** (**pruning**), eğitilmiş bir modelden daha az önemli parçaları (katmanları, dikkat başlıklarını ya da tek tek ağırlıkları) çıkarmaktır. Bir ağacın verimsiz dallarını kesmeye benzer. Budanan model biraz performans kaybeder; bu kayıp genellikle ardından yapılan bir damıtma ya da kısa bir eğitimle telafi edilir. Llama 3.2 model kartı, 1B ve 3B modellerde budamadan sonra performansı geri kazanmak için bilgi damıtma kullanıldığını yazar.

### 4. Niceleme

Ağırlıkları 16 bit yerine 8 ya da 4 bitle saklamak ([Model ağırlıkları](./model-weights) konusundaki niceleme bölümü) küçük modelleri cihaza sığdırmanın son adımıdır. Llama 3.2'nin telefon sürümleri, model kartına göre bütün doğrusal katmanların ağırlıklarını 32'şer ağırlıklık gruplar halinde 4 bite nicelemiştir.

::: tip Akılda tutun
Küçük modeller dört kaldıraçla güçlenir: büyüklüğüne göre çok daha fazla ve daha iyi veri, büyük bir öğretmenden damıtma, gereksiz parçaları budama ve cihaza sığdırmak için niceleme.
:::

## Küçük modellerin sınırları

Küçük modeller her şeyi yapamaz. Google'ın Gemma 4 model kartındaki sonuçlar, aynı ailenin küçük ve büyük modelleri arasındaki farkı iyi gösterir:

| Test | Gemma 4 E2B | Gemma 4 E4B | Gemma 4 31B |
| --- | --- | --- | --- |
| MMLU Pro (genel bilgi ve akıl yürütme) | %60,0 | %69,4 | %85,2 |
| GPQA Diamond (zor fen soruları) | %43,4 | %58,6 | %84,3 |
| LiveCodeBench v6 (kod yazma) | %44,0 | %52,0 | %80,0 |

Fark özellikle zor sorularda büyüktür. Küçük modellerin tipik zayıflıkları şunlardır:

::: warning Küçük modeller daha az şey bilir
Bilgi parametrelerde saklanır. Daha az parametre, daha az ezberlenmiş bilgi demektir: tarihler, kişiler, az bilinen yerler. Küçük bir model bilmediği bir şeyi sorulduğunda çoğu zaman "bilmiyorum" demek yerine akıcı ama yanlış bir cevap uydurur. Bilgiye dayalı işlerde küçük modeli, güvenilir bir kaynaktan çekilen belgelerle birlikte kullanın; bu yöntem ilerideki bir bölümde anlatılacak.
:::

::: warning Türkçe gibi dillerde fark daha büyük olabilir
Sabit bir kapasite birçok dile bölündüğünde, az verili dillere daha az pay düşer ([Çok dilli modeller](./multilingual-models) konusundaki çok dillilik laneti). Bir ailenin büyük modeli Türkçede iyi çalışırken aynı ailenin 1 milyarlık modeli belirgin biçimde zayıf kalabilir. Gemma 4 model kartı, modellerin 140'tan fazla dille ön eğitimden geçtiğini ama 35'ten fazla dilde hazır destek verdiğini yazar. Küçük bir modeli Türkçe bir iş için seçmeden önce Türkçe örneklerle sınayın.
:::

::: warning Uzun ve çok adımlı işlerde zorlanırlar
Birçok adım gerektiren planlama, uzun bir belgenin tamamı üzerinde akıl yürütme ya da karmaşık kod yazma gibi işlerde küçük modeller daha sık hata yapar ve hatalar adımlar boyunca birikir. Bu tür işleri büyük bir modele bırakın.
:::

::: danger Cihaza koyduğunuz her şey okunabilir
Bir uygulamayla birlikte kullanıcının cihazına gönderdiğiniz model dosyası ve sistem prompt'u, kullanıcının elindedir. Meraklı bir kullanıcı dosyayı çıkarabilir, inceleyebilir ve değiştirebilir. Sistem prompt'una API anahtarı, iç kurallar ya da gizli bilgi koymayın; modelin güvenlik davranışlarının cihazda değiştirilebileceğini varsayarak tasarlayın.
:::

### Küçük ve büyük modeli birlikte kullanmak

Pratikte en iyi sonucu çoğu zaman ikisini birlikte kullanmak verir. Kolay ve sık işler (sınıflandırma, kısa özet, kelime önerisi) cihazdaki ya da sunucudaki küçük bir modelle yapılır; zor işler büyük bir modele yönlendirilir. Apple'ın 2024 raporunda anlattığı yapı da böyledir: cihazda yaklaşık 3 milyar parametreli bir model, gerektiğinde sunucuda daha büyük bir model. Büyük modeller çoğu zaman yeni küçük modellerin öğretmeni olarak da kullanılır.

::: tip Akılda tutun
Küçük model, büyük modelin yerine değil yanına konur. Kolay ve sık işleri küçük modele, zor ve nadir işleri büyük modele verin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Küçük dil modeli | small language model (SLM) | Birkaç yüz milyon ile birkaç milyar parametreli, küçük cihazlarda çalışabilen model. |
| Cihaz üzerinde çalışma | on-device inference | Modelin sunucu yerine telefonda ya da bilgisayarda çalıştırılması. |
| Etkin parametre | effective parameters | Gemma 4'te hesaplamaya katılan parametreler; gömme arama tabloları hariç. |
| Bilgi damıtma | knowledge distillation | Büyük bir modelin bilgisini küçük bir modele aktarma yöntemi. |
| Öğretmen / öğrenci | teacher / student | Damıtmada bilgiyi aktaran büyük model ve öğrenen küçük model. |
| Sert etiket | hard label | Yalnızca doğru cevabı 1, gerisini 0 sayan hedef. |
| Yumuşak hedefler | soft targets | Öğretmenin bütün adaylara verdiği olasılıklar. |
| Budama | pruning | Modelden daha az önemli parçaların çıkarılması. |
| Niceleme | quantization | Ağırlıkları daha az bitle saklamak. |

## Özet

::: tip Özet
- Küçük dil modeli için kesin bir sınır yoktur; pratikte birkaç yüz milyon ile birkaç milyar parametreli, telefonda ya da dizüstünde çalışabilen modellerdir: SmolLM2, Llama 3.2 1B ve 3B, Phi-3-mini, Qwen3-0.6B, Gemma 4 E2B ve E4B gibi.
- Kazançlar: veri cihazdan çıkmaz, ağ gecikmesi yoktur, çevrimdışı çalışır, token başına ücret yoktur.
- Sığma hesabı: parametre × bit / 8. 4 bitte 3,8 milyar parametreli Phi-3-mini yaklaşık 1,8 GB tutar ve bir iPhone 14'te saniyede 12'den fazla token üretir. Llama 3.2 1B'de 4 bitlik niceleme hızı 2,6 kat artırır.
- Küçük modeller çok fazla ve iyi veriyle, büyük bir öğretmenden bilgi damıtmayla, budamayla ve nicelemeyle güçlenir. Damıtmada öğrenci, öğretmenin yumuşak hedeflerini taklit eder.
- Sınırlar: daha az bilgi, zor sorularda belirgin fark, Türkçe gibi dillerde daha zayıf performans, uzun işlerde biriken hatalar. Cihaza gönderilen model ve prompt okunabilir.
- En iyi sonuç çoğu zaman küçük ve büyük modeli birlikte kullanmaktan gelir.
:::

## Kaynaklar

- [Abdin ve ark. (2024): Phi-3 Technical Report: A Highly Capable Language Model Locally on Your Phone](https://arxiv.org/abs/2404.14219)
- [Ben Allal ve ark. (2025): SmolLM2: When Smol Goes Big](https://arxiv.org/abs/2502.02737)
- [Meta: Llama 3.2 model kartı (llama-models deposu)](https://github.com/meta-llama/llama-models/blob/main/models/llama3_2/MODEL_CARD.md)
- [Hinton, Vinyals ve Dean (2015): Distilling the Knowledge in a Neural Network](https://arxiv.org/abs/1503.02531)
- [Hugging Face: google/gemma-4-E2B model kartı](https://huggingface.co/google/gemma-4-E2B)
- [Apple (2024): Apple Intelligence Foundation Language Models](https://arxiv.org/abs/2407.21075)
