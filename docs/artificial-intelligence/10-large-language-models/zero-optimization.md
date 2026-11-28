---
title: ZeRO optimizasyonu (ZeRO Optimization)
description: Eğitim sırasında GPU belleğini neyin doldurduğu, karma hassasiyetli Adam ile parametre başına 16 bayt hesabı, veri paralelliğindeki kopyalama israfı, ZeRO'nun üç aşaması ve bellek formülleri, 7B model için GPU başına bellek hesabı, iletişim maliyeti, CPU ve NVMe'ye aktarma, DeepSpeed ve PyTorch FSDP ile kullanım ve sık yapılan hatalar.
---

# ZeRO optimizasyonu (ZeRO Optimization)

7 milyar parametreli bir modeli çalıştırmak için 14 GB bellek yeter, ama aynı modeli eğitmek için 100 GB'tan fazlası gerekir. Aradaki farkın büyük kısmı, eğitim sırasında her parametre için tutulan ek bilgilerden gelir. ZeRO (**Zero Redundancy Optimizer**, "sıfır fazlalıklı optimize edici"), bu ek bilgileri GPU'lar arasında paylaştırarak aynı bilginin her GPU'da ayrı ayrı tutulmasını önler. Bu sayfada GPU belleğini neyin doldurduğunu, ZeRO'nun üç aşamasını ve bugün DeepSpeed ile PyTorch FSDP'de nasıl kullanıldığını göreceksiniz.

::: info Bu konuda
- Bir eğitim adımı ve gradyan kavramına kısa bir giriş
- Parametre başına 16 bayt: eğitimde bellekte neler durur?
- Veri paralelliğinin israfı: aynı bilginin 8 kopyası
- ZeRO'nun üç aşaması ve bellek formülleri
- Python ile hesap: 7B model, 8 GPU, aşama aşama bellek
- Paylaştırılmış güncellemenin sonucu neden değişmez?
- İletişim maliyeti ve ZeRO-3'ün katman katman çalışması
- CPU ve NVMe'ye aktarma: ZeRO-Offload ve ZeRO-Infinity
- DeepSpeed ve PyTorch FSDP ile kullanım
:::

## Önce kısa bir hatırlatma: eğitim adımı

Bir LLM'in içinde milyarlarca sayı vardır. Bu sayılara parametre ya da ağırlık denir. "7B" bir modelin yaklaşık 7 milyar (**billion**) parametresi olduğunu söyler. Ayrıntısı [Model parametreleri](./model-parameters) konusundadır.

Eğitim, bu sayıları küçük adımlarla düzeltme işidir. Her eğitim adımı üç parçadan oluşur:

1. **İleri geçiş** (**forward pass**): Model bir grup metni okur ve her konumda sıradaki token'ı tahmin eder. Token, modelin metni böldüğü küçük parçadır (Türkçede "belirteç" de denir). Tahminin ne kadar kötü olduğu tek bir sayıyla ölçülür: kayıp (**loss**).
2. **Geri geçiş** (**backward pass**): Her parametre için "bu sayıyı biraz artırırsam kayıp artar mı, azalır mı ve ne kadar?" sorusunun cevabı hesaplanır. Bu cevaba gradyan (**gradient**) denir. Gözleri bağlı bir şekilde bir tepeden inmeye çalıştığınızı düşünün: gradyan, ayağınızın altındaki eğimdir. Hangi yöne ve ne kadar dik indiğinizi söyler.
3. **Güncelleme**: Optimize edici (**optimizer**) adı verilen kural, gradyanlara bakarak her parametreyi biraz değiştirir.

LLM'lerde en çok kullanılan optimize edici **Adam** ve onun bir türü olan **AdamW**'dir. Adam her parametre için iki ek sayı tutar: gradyanların hareketli ortalaması (**momentum**, birinci moment) ve gradyanların karelerinin hareketli ortalaması (**varyans**, ikinci moment). Bu ek sayılara optimize edici durumu (**optimizer state**) denir. Gradyan, kayıp ve optimize edici kavramları ilerideki bir bölümde ayrıntılı anlatılacak. Bu sayfa için bilmeniz gereken, eğitimde her parametrenin yanında birkaç sayının daha bellekte durduğudur. Eğitim adımının çok GPU'lu hali [Dağıtık eğitim](./distributed-training) konusunda anlatılır.

::: tip Akılda tutun
Eğitim adımı üç parçadır: ileri geçişte kayıp hesaplanır, geri geçişte her parametrenin gradyanı bulunur, optimize edici de parametreleri günceller. Adam her parametre için iki ek sayı (momentum ve varyans) tutar.
:::

## Parametre başına 16 bayt

Büyük modeller bugün çoğunlukla karma hassasiyetle (**mixed precision**) eğitilir: hesaplar 16 bitlik sayılarla, hassas güncellemeler 32 bitlik sayılarla yapılır. Bu tekniğin neden böyle kurulduğu [Karma hassasiyetli eğitim](./mixed-precision-training) konusundadır. Bir bayt 8 bittir; 16 bitlik bir sayı 2 bayt, 32 bitlik bir sayı 4 bayt yer kaplar.

ZeRO makalesi (Rajbhandari ve arkadaşları, 2019), karma hassasiyetli Adam ile eğitimde bir parametrenin bellekte kapladığı yeri şöyle sayar:

| Ne? | Biçim | Parametre başına |
| --- | --- | --- |
| Parametrelerin 16 bitlik kopyası | FP16 ya da BF16 | 2 bayt |
| Gradyanlar | FP16 ya da BF16 | 2 bayt |
| Parametrelerin 32 bitlik ana kopyası | FP32 | 4 bayt |
| Momentum | FP32 | 4 bayt |
| Varyans | FP32 | 4 bayt |
| **Toplam** | | **16 bayt** |

Makale son üç satırı birlikte "optimize edici durumu" sayar ve bunu K = 12 bayt olarak yazar. Parametre sayısına Ψ (psi) derseniz, toplam **(2 + 2 + K) · Ψ = 16Ψ** bayttır. Bu bellek, eğitimin her anında durduğu için makale ona **model durumu** (**model states**) adını verir.

7 milyar parametreli bir model için hesap kısadır: 7 milyar × 16 bayt = 112 GB. Bugünün en büyük eğitim GPU'larının çoğunda 80 GB bellek vardır (örneğin NVIDIA A100 ve H100'ün 80 GB'lık sürümleri). Yani 7B'lik bir model, hiçbir ara sonucu saymadan bile tek bir GPU'ya sığmaz. Makale aynı hesabı 1,5 milyar parametreli GPT-2 için de yapar: 16 bitlik ağırlıklar yalnızca 3 GB tutar, ama eğitim için en az 24 GB gerekir.

::: warning 16 bayta aktivasyonlar dahil değildir
Bu hesap yalnızca model durumunu sayar. İleri geçişte üretilen ara sonuçlar, yani aktivasyonlar (**activations**), ayrıca yer kaplar ve batch boyutu ile metin uzunluğu büyüdükçe artar. Aktivasyon belleğini azaltmanın yolu [Gradyan kontrol noktaları](./gradient-checkpointing) konusundadır. ZeRO'nun bu sayfada anlatılan kısmı aktivasyonlara dokunmaz.
:::

::: tip Akılda tutun
Karma hassasiyetli Adam ile eğitimde her parametre 16 bayt yer kaplar: 2 bayt parametre, 2 bayt gradyan, 12 bayt optimize edici durumu. Bellek hesabına her zaman "parametre sayısı × 16" ile başlayın.
:::

## Veri paralelliğinin israfı

Tek GPU yetmeyince ilk akla gelen yol veri paralelliğidir (**data parallelism**): her GPU modelin tam bir kopyasını tutar, verinin farklı bir parçasını işler, sonra GPU'lar gradyanlarının ortalamasını alır ve herkes aynı güncellemeyi yapar. Ayrıntısı [Veri paralelliği](./data-parallelism) konusundadır.

Bu yöntem hesabı hızlandırır ama bellek sorununu çözmez. 8 GPU'nun her biri hala 112 GB'lık model durumunun tamamını tutmak zorundadır. Daha da kötüsü, bu 8 kopya birbirinin aynısıdır. Her GPU aynı momentum değerlerini, aynı varyans değerlerini, aynı 32 bitlik ana kopyayı saklar. Toplam 896 GB belleğin 784 GB'ı tekrardan ibarettir.

ZeRO'nun adındaki "fazlalık" (**redundancy**) tam olarak bu tekrardır. Fikir basittir: her GPU her şeyi tutmak yerine işin yalnızca bir parçasını tutsun, gerekince diğerlerinden istesin.

Bunu sekiz arkadaşın aynı ansiklopediyi kullanmasına benzetebilirsiniz. Her birinin evinde 8 ciltlik tam bir takım bulunması yerine, her biri tek bir cilt tutar. Birine 5. cilt gerektiğinde, o cildi tutan arkadaş birkaç dakikalığına ödünç verir. Raflarda 8 kat yer açılır; bedeli, ara sıra cilt taşımaktır.

::: tip Akılda tutun
Klasik veri paralelliğinde her GPU model durumunun tam bir kopyasını tutar. GPU sayısı artınca toplam bellek artar ama GPU başına bellek hiç azalmaz. ZeRO bu tekrarı ortadan kaldırır.
:::

## ZeRO'nun üç aşaması

ZeRO, paylaştırma (**partitioning**, **sharding**) işini adım adım derinleştiren üç aşama tanımlar. Her aşama bir öncekinin yaptığını yapar ve üstüne bir şey ekler. Aşağıdaki formüllerde Ψ parametre sayısı, N ise veri paralelliğindeki GPU sayısıdır (makale N yerine N_d yazar).

<LlmZeroShardingStagesDiagram />

**Aşama 1: optimize edici durumu paylaştırılır.** Makale bu aşamayı P_os olarak adlandırır. Her GPU, 12 baytlık optimize edici durumunun yalnızca 1/N'lik parçasını tutar ve yalnızca o parçaya düşen parametreleri günceller. Güncellemeden sonra GPU'lar güncel parametreleri birbirine gönderir, böylece herkes yine tam bir 16 bitlik kopyaya sahip olur. GPU başına bellek **2Ψ + 2Ψ + 12Ψ/N** olur. Makale bu aşamanın belleği 4 kata kadar azalttığını söyler.

**Aşama 2: gradyanlar da paylaştırılır.** Makaledeki adı P_os+g. Bir GPU yalnızca kendi parçasındaki parametreleri güncellediğine göre, öteki parametrelerin gradyanlarını saklamasına gerek yoktur. Geri geçişte gradyanlar hesaplandıkça her parça kendi sahibine gönderilir ve toplanır, geri kalanı bellekten silinir. GPU başına bellek **2Ψ + 14Ψ/N** olur. Makaleye göre azalma 8 kata kadar çıkar.

**Aşama 3: parametreler de paylaştırılır.** Makaledeki adı P_os+g+p. Artık 16 bitlik parametrelerin de yalnızca 1/N'lik parçası her GPU'da kalıcı olarak durur. Bir katmanın hesabı yapılacağı zaman o katmanın parçaları kısa süreliğine bir araya toplanır, hesap biter bitmez fazlası silinir. GPU başına bellek **16Ψ/N** olur. Azalma GPU sayısıyla doğru orantılıdır: 64 GPU, 64 kat azalma demektir.

| Aşama | Ne paylaştırılır? | GPU başına bellek | En fazla azalma |
| --- | --- | --- | --- |
| Veri paralelliği | Hiçbir şey | 16Ψ | 1 kat |
| ZeRO-1 | Optimize edici durumu | 4Ψ + 12Ψ/N | 4 kat |
| ZeRO-2 | + gradyanlar | 2Ψ + 14Ψ/N | 8 kat |
| ZeRO-3 | + parametreler | 16Ψ/N | N kat |

"En fazla" sütunu, GPU sayısı çok büyüdüğünde ulaşılan sınırdır. ZeRO-1'de N büyüdükçe 12Ψ/N terimi sıfıra yaklaşır ve geriye 4Ψ kalır. 16Ψ'yi 4Ψ'ye bölünce 4 bulursunuz. ZeRO-2'de geriye 2Ψ kalır, oran 8'dir.

Makale bu hesabı 7,5 milyar parametreli bir model ve 64 GPU için yapar: GPU başına 120 GB'lık bellek, aşama aşama 31,4 GB'a, 16,6 GB'a ve 1,9 GB'a iner.

::: tip Akılda tutun
ZeRO-1 optimize edici durumunu, ZeRO-2 ek olarak gradyanları, ZeRO-3 ek olarak parametreleri paylaştırır. Optimize edici durumu en büyük parça (16 baytın 12'si) olduğu için kazancın çoğu ilk aşamadan gelir.
:::

## Python ile hesap: 7B model, 8 GPU

Formülleri küçük bir hesap makinesine dökelim. Aşağıdaki kod, 7 milyar parametreli bir model 8 GPU ile eğitilirken GPU başına düşen model durumu belleğini her aşama için hesaplar ve 80 GB'lık bir GPU'ya sığıp sığmadığını söyler. GB burada 10⁹ bayttır. Sayılar yalnızca model durumunu kapsar, aktivasyonlar dahil değildir.

```python
parametre = 7_000_000_000
gpu_sayisi = 8
K = 12

def gpu_basina_gb(asama):
    if asama == 0:
        bayt = (2 + 2 + K) * parametre
    elif asama == 1:
        bayt = 2 * parametre + 2 * parametre + K * parametre / gpu_sayisi
    elif asama == 2:
        bayt = 2 * parametre + (2 + K) * parametre / gpu_sayisi
    else:
        bayt = (2 + 2 + K) * parametre / gpu_sayisi
    return bayt / 1e9

adlar = ["Klasik veri paralelliği", "ZeRO-1", "ZeRO-2", "ZeRO-3"]
for asama, ad in enumerate(adlar):
    gb = gpu_basina_gb(asama)
    sigar = "sığar" if gb <= 80 else "sığmaz"
    print(f"{ad:<24} {gb:7.2f} GB  (80 GB'lık GPU'ya {sigar})")
```

```text
Klasik veri paralelliği   112.00 GB  (80 GB'lık GPU'ya sığmaz)
ZeRO-1                     38.50 GB  (80 GB'lık GPU'ya sığar)
ZeRO-2                     26.25 GB  (80 GB'lık GPU'ya sığar)
ZeRO-3                     14.00 GB  (80 GB'lık GPU'ya sığar)
```

`gpu_basina_gb` fonksiyonu, yukarıdaki tablonun dört formülünü sırayla uygular. Bölme işareti (`/ gpu_sayisi`) yalnızca paylaştırılan kısımlarda görünür: ZeRO-1'de yalnızca `K` teriminde, ZeRO-2'de `2 + K` teriminde, ZeRO-3'te bütün toplamda.

Sonuçları okuyalım. Klasik veri paralelliği 112 GB ister ve sığmaz. ZeRO-1, 84 GB'lık optimize edici durumunu sekize bölerek 10,5 GB'a indirir; toplam 38,5 GB olur. ZeRO-2 gradyanları da bölerek 26,25 GB'a, ZeRO-3 her şeyi bölerek tam 112 / 8 = 14 GB'a iner. Aradaki boş bellek aktivasyonlara, yani daha büyük batch'lere ya da daha uzun metinlere kalır.

<LlmZeroMemoryPerGpuDiagram />

::: tip Akılda tutun
GPU başına bellek, ZeRO-3'te kabaca "16 × parametre sayısı ÷ GPU sayısı" kadardır. Bu sayıya aktivasyonlar ve iletişim tamponları için pay eklemeyi unutmayın.
:::

## Paylaştırılmış güncelleme sonucu değiştirmez

Akla gelen ilk soru şudur: her GPU yalnızca bir parçayı güncelliyorsa, sonuç klasik eğitimden farklı olmaz mı? Olmaz. Optimize edici her parametreyi yalnızca kendi gradyanına ve kendi durumuna bakarak günceller. 3. parametrenin güncellemesi 7. parametrenin momentumuna hiç bakmaz. Bu yüzden işi parçalara bölmek, sonucu değiştirmeden yapılabilir.

Aşağıdaki küçük örnekte 8 parametre ve 2 GPU var. Her GPU kendi verisinden farklı gradyanlar hesaplamış. Önce gradyanların ortalaması alınıyor (gerçekte bunu GPU'lar arasındaki iletişim yapar). Sonra her GPU yalnızca kendi yarısını, momentumlu basit bir kuralla güncelliyor. Sayılar uydurmadır; amaç işleyişi görmektir.

```python
agirliklar = [1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0]
gpu_gradyanlari = [
    [0.4, 0.0, 0.8, 0.2, 0.6, 0.4, 0.0, 0.2],
    [0.0, 0.4, 0.4, 0.6, 0.2, 0.0, 0.8, 0.6],
]
ogrenme_hizi = 0.5
momentum_katsayisi = 0.9
gpu_sayisi = len(gpu_gradyanlari)
n = len(agirliklar)

ortalama = [sum(g[i] for g in gpu_gradyanlari) / gpu_sayisi for i in range(n)]

def guncelle(agirlik, gradyan, momentum):
    yeni_momentum = [momentum_katsayisi * m + g for m, g in zip(momentum, gradyan)]
    yeni_agirlik = [w - ogrenme_hizi * m for w, m in zip(agirlik, yeni_momentum)]
    return yeni_agirlik, yeni_momentum

klasik, _ = guncelle(agirliklar, ortalama, [0.0] * n)

parca = n // gpu_sayisi
birlesik = []
for gpu in range(gpu_sayisi):
    bas, son = gpu * parca, (gpu + 1) * parca
    momentum = [0.0] * parca
    yeni, momentum = guncelle(agirliklar[bas:son], ortalama[bas:son], momentum)
    print(f"GPU {gpu}: ağırlık {bas}-{son - 1}, tuttuğu momentum sayısı: {len(momentum)}")
    birlesik += yeni

print("Birleştirilmiş:", [round(x, 2) for x in birlesik])
print("Klasik:        ", [round(x, 2) for x in klasik])
print("Aynı mı?", all(abs(a - b) < 1e-12 for a, b in zip(birlesik, klasik)))
```

```text
GPU 0: ağırlık 0-3, tuttuğu momentum sayısı: 4
GPU 1: ağırlık 4-7, tuttuğu momentum sayısı: 4
Birleştirilmiş: [0.9, 1.9, 2.7, 3.8, 4.8, 5.9, 6.8, 7.8]
Klasik:         [0.9, 1.9, 2.7, 3.8, 4.8, 5.9, 6.8, 7.8]
Aynı mı? True
```

`guncelle` fonksiyonu, momentumu "eski momentumun 0,9 katı artı yeni gradyan" olarak günceller ve ağırlığı momentumun yönünde küçük bir adım kaydırır. `klasik` satırı, tek bir GPU'nun bütün 8 parametreyi güncellediği durumdur. Döngüde ise her GPU listeden yalnızca kendi dilimini (`agirliklar[bas:son]`) alıyor ve yalnızca 4 momentum değeri tutuyor. Son adımda dilimler yan yana eklenince klasik sonucun aynısı çıkıyor.

Bu, ZeRO-1'in özüdür: her GPU optimize edici durumunun yarısını (8 GPU'da sekizde birini) tutar, işin sonunda güncel ağırlıklar paylaşılır. Gerçek sistemlerde son satırdaki "yan yana ekleme" işi, ağ üzerinden yapılan bir toplama (**all-gather**) işlemidir.

::: tip Akılda tutun
Optimize edici her parametreyi diğerlerinden bağımsız günceller. ZeRO'nun sonucu değiştirmeden işi bölebilmesinin sebebi budur: bellek düzeni değişir, matematik değişmez.
:::

## İletişim: ZeRO neyi takas eder?

ZeRO bellekten kazandığını ağdan öder: GPU'lar parçaları birbirine daha sık gönderir. Bunu anlamak için iki iletişim işlemini bilmek yeter:

- **Reduce-scatter**: Her GPU'nun elindeki gradyanlar toplanır (ya da ortalaması alınır), ama sonucun her parçası yalnızca o parçanın sahibine gider. Sonunda her GPU, toplamın yalnızca kendi dilimini tutar.
- **All-gather**: Her GPU kendi dilimini herkese gönderir. Sonunda herkes tam listeye sahip olur.

Klasik veri paralelliğinde kullanılan **all-reduce** (herkesin toplamın tamamını alması), aslında bu ikisinin art arda yapılmasıdır. ZeRO makalesi, her GPU'nun gönderip aldığı veri miktarını klasik veri paralelliği için 2Ψ olarak hesaplar.

ZeRO-1 ve ZeRO-2 bu miktarı artırmaz. Gradyanlar reduce-scatter ile sahiplerine gider (Ψ), güncellenen parametreler all-gather ile herkese dağıtılır (Ψ). Toplam yine 2Ψ'dir. Yani bu iki aşama, klasik veri paralelliğiyle aynı iletişim maliyetiyle 4 ila 8 kat bellek kazandırır.

ZeRO-3 ise biraz daha fazla konuşur. Parametreler hiçbir GPU'da tam olarak durmadığı için, her katmanın parçaları hem ileri geçişte hem geri geçişte yeniden toplanmalıdır. Makaleye göre toplam iletişim 3Ψ olur, yani klasik veri paralelliğinin 1,5 katı.

ZeRO-3 bir eğitim adımında katman katman şöyle çalışır:

1. Bir katmana gelmeden önce, o katmanın parametre parçaları bütün GPU'lardan toplanır (all-gather).
2. Katmanın hesabı yapılır.
3. Başka GPU'lardan gelen parçalar bellekten silinir; GPU yalnızca kendi dilimini tutmaya devam eder.
4. Geri geçişte aynı toplama tekrarlanır, gradyanlar hesaplanır ve reduce-scatter ile sahiplerine gönderilir.

Kütüphaneler, bir sonraki katmanın parçalarını hesap sürerken önceden getirir (**prefetch**). Böylece hesap ve iletişim üst üste biner, GPU beklemek zorunda kalmaz.

::: warning ZeRO-3'ü yavaş bir ağda kullanmak
ZeRO-3, her adımda bütün parametreleri iki kez ağ üzerinden taşır. Aynı sunucudaki GPU'lar arasında bu hızlıdır, çünkü NVLink gibi yüksek hızlı bağlantılar kullanılır. Ama farklı sunucular arasındaki bağlantı yavaşsa, GPU'lar zamanlarının çoğunu parça beklemekle geçirir. Model ZeRO-2 ile sığıyorsa genellikle ZeRO-2 daha hızlıdır. PyTorch FSDP'deki "hibrit" seçenek, paylaştırmayı yalnızca sunucu içinde yapıp sunucular arasında kopyalayarak bu sorunu hafifletir.
:::

::: tip Akılda tutun
ZeRO-1 ve ZeRO-2, klasik veri paralelliğiyle aynı iletişim miktarıyla çalışır. ZeRO-3 ise belleği en çok azaltan aşamadır ama iletişimi 1,5 katına çıkarır. Model sığıyorsa en düşük yeterli aşamayı seçin.
:::

## CPU ve NVMe'ye aktarma

GPU sayınız azsa paylaştırma tek başına yetmeyebilir. DeepSpeed bu durum için iki ek teknik sunar. DeepSpeed belgelerine göre:

- **ZeRO-Offload**, ZeRO-2 ile birlikte çalışır ve optimize edici durumunu ile gradyanları GPU yerine bilgisayarın ana belleğine (CPU belleğine) taşır.
- **ZeRO-Infinity**, ZeRO-3 için tasarlanmıştır ve verileri hem CPU belleğine hem de NVMe disklere (hızlı SSD'lere) aktarabilir.

Ana bellek ve diskler GPU belleğinden çok daha büyük ve ucuzdur, ama çok daha yavaştır. Bu yüzden aktarma, "eğitim hiç olmazsa olsun" durumları içindir: tek bir GPU'da büyük bir modele ince ayar yapmak gibi. Hız öncelikliyse önce daha fazla GPU ile paylaştırmayı deneyin.

::: tip Akılda tutun
Aktarma (offload), GPU belleğini CPU belleği ve diskle genişletir ama eğitimi yavaşlatır. Önce paylaştırın, sığmazsa aktarın.
:::

## Pratikte: DeepSpeed ve PyTorch FSDP

ZeRO, makaleyi yazan Microsoft araştırmacılarının açık kaynaklı **DeepSpeed** kütüphanesiyle kullanıma sunuldu. Makaleye göre ZeRO ile 400 GPU'da 100 milyardan fazla parametreli modeller eğitildi ve 17 milyar parametreli Turing-NLG modeli bu sistemle geliştirildi.

DeepSpeed'de ZeRO bir yapılandırma dosyasıyla açılır. Belgelerdeki ZeRO-2 örneği şöyledir:

```json
{
    "zero_optimization": {
        "stage": 2,
        "contiguous_gradients": true,
        "overlap_comm": true,
        "reduce_scatter": true,
        "reduce_bucket_size": 5e8,
        "allgather_bucket_size": 5e8
    }
}
```

`stage` aşamayı seçer (1, 2 ya da 3). `overlap_comm` iletişimi hesapla üst üste bindirir. `reduce_bucket_size` ve `allgather_bucket_size`, gradyanların ve parametrelerin kaç elemanlık paketler halinde gönderileceğini belirler. Belgelere göre aktarma için `offload_optimizer` ve `offload_param` anahtarlarına `"cpu"` ya da `"nvme"` değeri verilir.

PyTorch'un kendi çözümü **FSDP**'dir (**Fully Sharded Data Parallel**, tamamen paylaştırılmış veri paralelliği). PyTorch belgeleri FSDP'nin DeepSpeed'in ZeRO-3'ünden esinlendiğini açıkça yazar. FSDP'nin ilk sürümündeki paylaştırma seçenekleri ZeRO aşamalarıyla şöyle eşleşir:

| FSDP seçeneği | Ne yapar? | ZeRO karşılığı |
| --- | --- | --- |
| `FULL_SHARD` | Parametreler, gradyanlar ve optimize edici durumu paylaştırılır | ZeRO-3 |
| `SHARD_GRAD_OP` | Gradyanlar ve optimize edici durumu paylaştırılır; parametreler ileri geçişten sonra toplanmış kalır | ZeRO-2'ye yakın |
| `NO_SHARD` | Hiçbir şey paylaştırılmaz, her şey kopyalanır | Klasik veri paralelliği |
| `HYBRID_SHARD` | Sunucu içinde `FULL_SHARD`, sunucular arasında kopyalama | Hibrit |

Kasım 2026 itibarıyla PyTorch'un önerdiği arayüz **FSDP2**'dir ve `fully_shard` fonksiyonuyla kullanılır. PyTorch'un FSDP2 eğitim belgesi, ilk sürümün (FSDP1) kullanımdan kaldırıldığını (**deprecated**) belirtir. FSDP2'de her parametre ilk boyutu boyunca GPU'lara bölünür. İleri ve geri geçişten önce parçalar toplanır, hesap dışında parametreler paylaştırılmış durur, gradyanlar da reduce-scatter ile paylaştırılır. Yani işleyiş ZeRO-3'ün aynısıdır.

::: warning ZeRO-3 ile kaydedilen model tek parça değildir
ZeRO-3 ya da FSDP ile eğitirken her GPU yalnızca kendi dilimini tutar. Kontrol noktasını (**checkpoint**) her GPU'nun kendi parçasını yazacağı biçimde kaydederseniz, ortaya çıkan dosyalar tek başına yüklenebilecek bir model değildir. Modeli başka bir yerde kullanmak için parçaların birleştirilmesi gerekir. DeepSpeed bunun için `stage3_gather_16bit_weights_on_model_save` seçeneğini sunar. Kayıt ayrıntıları [Eğitim kontrol noktaları](./training-checkpoints) konusundadır.
:::

::: tip Akılda tutun
ZeRO bir fikirdir; DeepSpeed onu ilk uygulayan kütüphanedir, PyTorch FSDP ise aynı fikrin PyTorch içindeki karşılığıdır. FSDP'de "tamamen paylaştırma" ZeRO-3 demektir.
:::

## Hangi aşamayı seçmeli?

ZeRO diğer paralellik türleriyle birlikte kullanılabilir. Çok büyük modellerde bir katmanı GPU'lara bölen [Tensör paralelliği](./tensor-parallelism) ve katmanları GPU'lara dağıtan [Ardışık düzen paralelliği](./pipeline-parallelism) ile birleştirilir. Tek başına kullanıldığında seçim kabaca şöyle yapılır:

| Durum | Uygun seçim | Neden? |
| --- | --- | --- |
| Model ve optimize edici durumu tek GPU'ya rahat sığıyor | Klasik veri paralelliği ya da ZeRO-1 | Ek iletişim yok; ZeRO-1 bedavaya yakın bellek kazandırır |
| Sığmıyor ama 16 bitlik parametreler sığıyor | ZeRO-2 | İletişim artmadan 8 kata kadar azalma |
| 16 bitlik parametreler bile sığmıyor | ZeRO-3 (FSDP tam paylaştırma) | Bellek GPU sayısıyla doğru orantılı azalır |
| GPU sayısı çok az, model çok büyük | ZeRO-3 ile CPU ya da NVMe aktarma | Yavaş ama tek yol olabilir |

::: warning ZeRO hesabı azaltmaz
ZeRO belleği azaltır; yapılması gereken toplam hesabı azaltmaz. Bir eğitim adımı yine aynı sayıda çarpma ve toplama ister. ZeRO'nun hızlandırdığı durumlar, boşalan bellek sayesinde daha büyük batch'ler kullanabildiğiniz ya da daha karmaşık model paralelliğinden kurtulduğunuz durumlardır. Bellek sorununuz yoksa ZeRO-3 eğitimi yalnızca yavaşlatır.
:::

::: tip Akılda tutun
Belleğiniz yetecek kadar en düşük ZeRO aşamasını seçin. Her üst aşama belleği biraz daha azaltır ama iletişim ve karmaşıklık ekler.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Sıfır fazlalıklı optimize edici | Zero Redundancy Optimizer (ZeRO) | Model durumunu GPU'lar arasında paylaştırarak tekrarı önleyen yöntem. |
| Model durumu | Model states | Parametreler, gradyanlar ve optimize edici durumunun toplamı. |
| Optimize edici durumu | Optimizer state | Optimize edicinin her parametre için tuttuğu ek sayılar (Adam'da momentum ve varyans, ayrıca FP32 ana kopya). |
| Gradyan | Gradient | Bir parametre değişince kaybın hangi yönde ve ne kadar değiştiğini gösteren sayı. |
| Aktivasyon | Activation | İleri geçişte üretilip geri geçiş için saklanan ara sonuçlar. |
| Paylaştırma | Partitioning, sharding | Bir veriyi parçalara bölüp her parçayı farklı bir GPU'da tutmak. |
| Toplayıp dağıtma | Reduce-scatter | Değerleri toplayıp sonucun her parçasını yalnızca sahibine gönderen iletişim işlemi. |
| Hepsini toplama | All-gather | Her GPU'nun parçasını herkese gönderip tam listeyi herkeste oluşturan işlem. |
| Aktarma | Offload | Verileri GPU belleğinden CPU belleğine ya da diske taşımak. |
| Tamamen paylaştırılmış veri paralelliği | Fully Sharded Data Parallel (FSDP) | PyTorch'un ZeRO-3 benzeri paylaştırma çözümü. |
| Önceden getirme | Prefetch | Sonraki katmanın parçalarını hesap sürerken getirmek. |

## Özet

::: tip Özet
- Karma hassasiyetli Adam ile eğitimde her parametre 16 bayt yer kaplar: 2 bayt 16 bitlik parametre, 2 bayt gradyan, 12 bayt optimize edici durumu (FP32 ana kopya, momentum, varyans). 7B'lik bir model için bu 112 GB'tır.
- Klasik veri paralelliğinde her GPU bu 16 baytın tamamını kopyalar. GPU sayısı artsa da GPU başına bellek azalmaz.
- ZeRO-1 optimize edici durumunu (4Ψ + 12Ψ/N), ZeRO-2 ek olarak gradyanları (2Ψ + 14Ψ/N), ZeRO-3 ek olarak parametreleri (16Ψ/N) paylaştırır. 7B ve 8 GPU için GPU başına bellek 112 GB'tan 38,5, 26,25 ve 14 GB'a iner.
- Optimize edici her parametreyi bağımsız güncellediği için paylaştırma sonucu değiştirmez.
- ZeRO-1 ve ZeRO-2 klasik veri paralelliğiyle aynı iletişim miktarını kullanır; ZeRO-3 bunu 1,5 katına çıkarır.
- ZeRO-Offload ve ZeRO-Infinity, verileri CPU belleğine ve NVMe disklere aktararak belleği genişletir ama eğitimi yavaşlatır.
- PyTorch FSDP aynı fikrin PyTorch karşılığıdır; Kasım 2026 itibarıyla önerilen arayüz FSDP2'nin `fully_shard` fonksiyonudur.
- Aktivasyonlar bu hesaba dahil değildir; onlar için gradyan kontrol noktaları kullanılır.
:::

## Kaynaklar

- [Rajbhandari ve ark. (2019): ZeRO: Memory Optimizations Toward Training Trillion Parameter Models (arXiv)](https://arxiv.org/abs/1910.02054)
- [DeepSpeed belgeleri: Zero Redundancy Optimizer](https://www.deepspeed.ai/tutorials/zero/)
- [PyTorch belgeleri: FullyShardedDataParallel](https://docs.pytorch.org/docs/2.15/fsdp.html)
- [PyTorch eğitim belgesi: Getting Started with Fully Sharded Data Parallel (FSDP2)](https://docs.pytorch.org/tutorials/intermediate/FSDP_tutorial.html)
