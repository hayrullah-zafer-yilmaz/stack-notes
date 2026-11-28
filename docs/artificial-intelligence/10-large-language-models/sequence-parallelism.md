---
title: Dizi paralelliği (Sequence Parallelism)
description: Aktivasyon belleğinin neden büyüdüğü, tensör paralelliğinin bölmediği LayerNorm ve Dropout bölgeleri, bu bölgelerin token'lara göre bölünmesi (Python ile doğrulama), all-gather ve reduce-scatter geçişleri, iletişim hacminin neden artmadığı, GPT-3 175B için bellek hesabı, adın iki farklı anlamı ve sık yapılan hatalar.
---

# Dizi paralelliği (Sequence Parallelism)

Tensör paralelliği bir katmanın büyük matrislerini GPU'lara böler, ama katmanın her parçasını bölmez. Aradaki küçük işlemlerin ara sonuçları her GPU'da kopya halinde kalır ve uzun dizilerde ciddi bir bellek tutar. Dizi paralelliği (**sequence parallelism**), bu kalan bölgeleri token'lara göre böler. Bu sayfada hangi bölgelerin neden token'lara göre bölünebildiğini, bunun iletişimi neden artırmadığını ve ne kadar bellek kazandırdığını göreceksiniz.

::: info Bu konuda
- Aktivasyon belleği: eğitimde nereden geliyor?
- Tensör paralelliğinin bölmediği bölgeler: LayerNorm ve Dropout
- Token'lara göre bölme ve Python ile doğrulama
- Geçişler: all-gather ve reduce-scatter
- İletişim neden artmaz?
- GPT-3 175B için bellek hesabı
- Aynı ad, iki farklı yöntem
- Sık yapılan hatalar
:::

## Aktivasyon belleği nereden gelir?

Bir eğitim adımında model önce ileri geçişle tahmin üretir, sonra geri geçişle her parametrenin gradyanını hesaplar. Gradyan, "bu parametreyi biraz değiştirirsem hata nasıl değişir?" sorusunun cevabıdır. Geri geçiş bu hesabı yaparken ileri geçişin ara sonuçlarına ihtiyaç duyar. Bu ara sonuçlara **aktivasyon** (**activation**) denir ve ileri geçiş boyunca bellekte saklanırlar. Ayrıntılar [Dağıtık eğitim](./distributed-training) konusunda.

Bir aktivasyon, her token için bir sayı listesidir. Listenin uzunluğu modelin [gizli boyutudur](./hidden-dimensions). Bu yüzden aktivasyon belleği şu üç sayıyla doğru orantılı büyür:

- **s**: dizi uzunluğu, yani bir örnekteki token sayısı,
- **b**: mikro-batch büyüklüğü, yani aynı anda işlenen örnek sayısı,
- **h**: gizli boyut.

Korthikanti ve arkadaşlarının 2022 makalesi (NVIDIA), bir Transformer katmanının aktivasyon belleğini 16 bitlik sayılar için bayt cinsinden şöyle hesaplar:

**s · b · h · (34 + 5 · a · s / h)**

Burada a dikkat başlığı sayısıdır. 34 sabiti, katmandaki matris çarpımlarının, LayerNorm'ların ve Dropout'ların sakladığı ara sonuçlardan gelir. İkinci terim (5 · a · s / h), dikkat hesabının her token çifti için tuttuğu puanlardan gelir ve dizi uzunluğunun karesiyle büyür. Bu formülün ayrıntısını bilmenize gerek yok; önemli olan, aktivasyonların dizi uzunluğuyla en az doğru orantılı büyüdüğüdür. Uzun bağlamlı eğitimde model durumlarından bile fazla yer tutabilirler.

## Tensör paralelliğinin bölmediği bölgeler

[Tensör paralelliğinde](./tensor-parallelism) dikkat ve MLP bloklarının matrisleri t GPU'ya bölünür, bu blokların içindeki aktivasyonlar da bölünür. Ama bir Transformer katmanında bu iki bloğun dışında iki tür işlem daha vardır:

- **LayerNorm** (**katman normalleştirme**): Her token'ın sayı listesini, ortalaması 0 ve yayılımı 1 olacak biçimde yeniden ölçekler. Sayıların çok büyüyüp eğitimi bozmasını önler. İşlem her token için ayrı ayrı yapılır: bir token'ın sonucu yalnızca kendi sayılarına bağlıdır.
- **Dropout** (**seyreltme**): Eğitim sırasında sayıların bir kısmını rastgele sıfırlar. Modelin tek bir yola fazla güvenmesini engeller. Bu da her sayıya ayrı ayrı uygulanır.

Tensör paralelliğinde bu işlemler her GPU'da token'ların **tamamı** için tekrarlanır. Megatron-LM bu bölgeleri bölmez, çünkü hesapları ucuzdur. Ama aktivasyonları ucuz değildir: Korthikanti ve arkadaşlarının hesabına göre, tensör paralelliğiyle bir katmanın aktivasyon belleği şuna iner:

**s · b · h · (10 + 24 / t + 5 · a · s / (h · t))**

24 ve dikkat terimi t'ye bölündü, ama **10** bölünmedi. Bu 10 · s · b · h bayt, LayerNorm ve Dropout'ların her GPU'da kopyalanmış aktivasyonlarıdır. t = 8 gibi bir değerde, bölünmemiş bu kısım katmanın aktivasyon belleğinin en büyük parçası haline gelir.

::: tip Akılda tutun
Tensör paralelliği matrisleri ve onların aktivasyonlarını böler, ama LayerNorm ve Dropout aktivasyonlarını her GPU'da kopyalar. Bu kopyalar, büyük t değerlerinde katmanın aktivasyon belleğinin çoğunu oluşturur.
:::

## Token'lara göre bölmek

Korthikanti ve arkadaşlarının gözlemi basittir: LayerNorm ve Dropout'ta işlemler **dizi boyutu boyunca bağımsızdır**. Token 3'ün LayerNorm sonucu token 1'e hiç bağlı değildir. O halde bu bölgelerde token'ları GPU'lara paylaştırabiliriz: 4 token'lık bir dizide GPU 0 token 1–2'yi, GPU 1 token 3–4'ü işler.

Bunun doğru sonuç verdiğini Python ile görelim. `katman_normu` fonksiyonu, bir token'ın sayılarından ortalamayı çıkarıp standart sapmaya böler. Dört token'ın her birinde üç sayı var; sayılar yalnızca örnek içindir:

```python
import math

def katman_normu(v):
    ort = sum(v) / len(v)
    var = sum((a - ort) ** 2 for a in v) / len(v)
    return [round((a - ort) / math.sqrt(var + 1e-5), 3) for a in v]

tokenler = [[1.0, 2.0, 3.0], [4.0, 0.0, 2.0], [5.0, 5.0, 2.0], [0.5, 1.5, 1.0]]

tam = [katman_normu(t) for t in tokenler]                 # tek GPU, 4 token

gpu_0 = [katman_normu(t) for t in tokenler[:2]]           # GPU 0: token 1-2
gpu_1 = [katman_normu(t) for t in tokenler[2:]]           # GPU 1: token 3-4
print(tam)
print(gpu_0 + gpu_1 == tam)   # birleştirince aynı mı?
```

```text
[[-1.225, 0.0, 1.225], [1.225, -1.225, 0.0], [0.707, 0.707, -1.414], [-1.225, 1.225, 0.0]]
True
```

`var + 1e-5` içindeki küçük sayı, varyansın sıfır olduğu durumda sıfıra bölmeyi önler. Her GPU kendi token'larını normalleştirdi ve sonuçlar yan yana eklendiğinde tek GPU'nun sonucuyla birebir aynı oldu. Çünkü hiçbir token'ın sonucu başka bir token'a bakmıyor.

Dikkat bloğu için aynı şey geçerli değildir: dikkatte her token, diğer token'lara bakar. Bu yüzden dizi paralelliği dikkat ve MLP bloklarını token'lara göre bölmez; onları tensör paralelliğine bırakır. Dikkat bloğunu da token'lara göre bölmek, [Bağlam paralelliği](./context-parallelism) konusunun işidir.

## Geçişler: all-gather ve reduce-scatter

Artık bir katmanın içinde iki tür bölge vardır:

- **Dizi paralel bölgeler** (LayerNorm, Dropout): Her GPU token'ların bir kısmını, ama bu işlemlerin küçük ağırlıklarının tamamını tutar.
- **Tensör paralel bölgeler** (dikkat, MLP): Her GPU token'ların **tamamını**, ama ağırlıkların yalnızca bir dilimini tutar.

İki bölge arasında geçiş için iki iletişim işlemi gerekir:

- Dizi paralelden tensör paralele geçerken her GPU'nun token'ların tamamına ihtiyacı vardır. Parçalar **all-gather** ile birleştirilir.
- Tensör paralelden dizi paralele geçerken her GPU'da kısmi toplamlar vardır (tensör paralelliğinin satırlara bölünmüş çıkış matrisinden). Bunların toplanması ve token'lara göre yeniden bölünmesi gerekir. Bu tam olarak **reduce-scatter**'ın yaptığı iştir: topla ve parçalara ayırarak dağıt.

<LlmSequenceParallelFlowDiagram />

Şekilde, bu konu grubunun bütün şekillerinde olduğu gibi kutular GPU'ları, renkler modelin (burada ağırlıkların) parçalarını, gri şeritler verinin (burada token'ların) parçalarını gösteriyor. Makale bu iki geçiş işlemine **g** ve **ḡ** adlarını verir: g ileri geçişte all-gather, geri geçişte reduce-scatter yapar; ḡ ise tersini.

## İletişim neden artmaz?

İlk bakışta yeni iletişimler eklemişiz gibi görünür. Ama tensör paralelliğinde de bu noktalarda zaten bir all-reduce vardı: dikkat ve MLP bloklarının sonunda kısmi sonuçları toplayan all-reduce. Dizi paralelliği bu all-reduce'u ikiye ayırır.

[Dağıtık eğitim](./distributed-training) konusunda gördüğünüz eşitliği hatırlayın: reduce-scatter ve ardından all-gather, bir all-reduce ile aynıdır. Halka biçiminde yapılan bir all-reduce zaten içeride bu iki adımdan oluşur. Makalenin ifadesiyle: tensör paralelliği bir ileri ve geri geçişte dört all-reduce, tensör ve dizi paralelliği birlikte dört all-gather ve dört reduce-scatter kullanır. Bant genişliği aynıdır, bu yüzden makale dizi paralelliğinin herhangi bir iletişim yükü eklemediği sonucuna varır.

Fark yalnızca all-reduce'un iki yarısı arasında ne olduğudur. Eskiden reduce-scatter ile all-gather arasında hiçbir şey yoktu. Şimdi aralarına LayerNorm ve Dropout girer ve bu işlemler token'ların yalnızca bir kısmı üzerinde yapılır.

::: tip Akılda tutun
Dizi paralelliği tensör paralelliğinin all-reduce'unu bir reduce-scatter ve bir all-gather'a ayırır, aradaki LayerNorm ve Dropout'u da token'lara göre böler. İletişim hacmi değişmez, bölünmemiş aktivasyonlar ortadan kalkar.
:::

## GPT-3 175B için bellek hesabı

Dizi paralelliğiyle bölünmemiş kısım da t'ye bölünür ve formül şu sade biçime gelir:

**s · b · h · (34 + 5 · a · s / h) / t**

Bu, paralellik olmayan formülün tam olarak t'ye bölünmüş halidir. Üç durumu GPT-3 175B'nin boyutlarıyla karşılaştıralım: dizi uzunluğu 2048, gizli boyut 12.288 ve 96 dikkat başlığı. Bu değerler makalenin kendi deney tablosundan geliyor. Tensör paralel derecesi 8, ardışık düzen derecesi de 8 olsun; 96 katman 8 aşamaya bölündüğünde her aşamaya 12 katman düşer. [Ardışık düzen paralelliği](./pipeline-parallelism) konusundaki 1F1B çizelgesinde ilk aşama en fazla aşama sayısı kadar, yani 8 mikro-batch'in aktivasyonunu aynı anda tutar:

```python
def aktivasyon_gb(s, b, h, a, t=1, yontem="yok"):
    sbh = s * b * h
    dikkat = 5 * a * s / h
    if yontem == "yok":
        bayt = sbh * (34 + dikkat)                  # denklem 1
    elif yontem == "tensör":
        bayt = sbh * (10 + 24 / t + dikkat / t)     # denklem 2
    else:                                           # tensör + dizi, denklem 4
        bayt = sbh * (34 + dikkat) / t
    return bayt / 1e9

ayar = dict(s=2048, b=1, h=12288, a=96)             # GPT-3 175B boyutları
katman, bellekteki_mikro = 12, 8                    # PP = 8: aşama başına 12 katman
for yontem in ["yok", "tensör", "tensör + dizi"]:
    gb = aktivasyon_gb(**ayar, t=8, yontem=yontem)
    asama = gb * katman * bellekteki_mikro
    print(f"{yontem:<14} katman başına {gb:4.2f} GB, ilk aşamada toplam {asama:5.1f} GB")
```

```text
yok            katman başına 2.87 GB, ilk aşamada toplam 275.4 GB
tensör         katman başına 0.58 GB, ilk aşamada toplam  55.6 GB
tensör + dizi  katman başına 0.36 GB, ilk aşamada toplam  34.4 GB
```

`**ayar` yazımı, sözlükteki anahtarları fonksiyona aynı adlı parametreler olarak verir: `s=2048, b=1, ...`. Fonksiyonun üç kolu, makaledeki üç denklemin doğrudan karşılığıdır.

Sonuçları bağlama oturtmak için model durumlarına da bakalım. 175 milyar parametre × 16 bayt, 64 GPU'ya (8 × 8) bölününce GPU başına kabaca 44 GB eder. Yalnızca tensör paralelliğiyle ilk aşamanın GPU'sunda yaklaşık 44 + 55,6 ≈ 99 GB gerekir; 80 GB'lık bir GPU'ya sığmaz. Dizi paralelliği eklenince 44 + 34,4 ≈ 78 GB olur; sınıra çok yakın ama altında. Gerçek eğitimlerde bu boşluk ayrıca seçici yeniden hesaplamayla genişletilir.

<LlmSequenceParallelMemoryDiagram />

Makale, dizi paralelliğini **seçici aktivasyon yeniden hesaplamasıyla** (**selective activation recomputation**) birlikte önerir. Bu yöntem, aktivasyonların hepsini değil, yalnızca saklaması pahalı, yeniden hesaplaması ucuz olanları (örneğin dikkat puanlarını) geri geçişte yeniden hesaplar. Makaleye göre iki teknik birlikte aktivasyon belleğini yaklaşık 5 kat azaltır ve yeniden hesaplamanın süre yükünü %90'dan fazla düşürür. 2240 A100 GPU üzerinde 530 milyar parametreli bir modelde, GPU'ların kuramsal hızının modelin hesaplarına harcanan payı (MFU) tam yeniden hesaplamayla %42,1 iken bu yöntemlerle %54,2'ye çıkmıştır. Yeniden hesaplamanın genel fikri [Gradyan kontrol noktaları](./gradient-checkpointing) konusunda.

## Aynı ad, iki farklı yöntem

"Dizi paralelliği" adı literatürde iki farklı yöntem için kullanılır. Kaynak okurken hangisinin kastedildiğini ayırmanız gerekir.

| | Korthikanti ve diğerleri (2022), Megatron | Li ve diğerleri (2021) |
| --- | --- | --- |
| Neyi böler? | Yalnızca LayerNorm ve Dropout bölgelerinde token'ları | Bütün ağ boyunca token'ları |
| Dikkat nasıl hesaplanır? | Tensör paralelliğiyle, başlıklara göre | Ring Self-Attention: token parçaları GPU'lar arasında halkada dolaşır |
| Neyle birlikte kullanılır? | Tensör paralelliğiyle, aynı GPU grubunda | Tek başına |
| Amacı | Tensör paralelliğinin bıraktığı kopyaları kaldırmak | Tek GPU'ya sığmayan uzun dizileri işlemek |

Li ve arkadaşlarının yöntemi, bugün çoğunlukla **bağlam paralelliği** adıyla anılan fikrin erken bir biçimidir. Korthikanti ve arkadaşlarının makalesi bu yöntemi tartışır ve parametrelerin ve optimize edici durumunun her cihazda kopyalanmasını gerektirdiği için büyük model eğitimine uygun bulmaz. DeepSpeed Ulysses (2023) da kendisini bir dizi paralelliği yöntemi olarak tanıtır. Bu iki yaklaşım [Bağlam paralelliği](./context-parallelism) konusunda anlatılıyor.

::: warning "Dizi paralelliği" ile "bağlam paralelliği"ni karıştırmak
Megatron'da dizi paralelliği yalnızca LayerNorm ve Dropout bölgelerini böler ve tensör paralelliği açık değilse işe yaramaz. Bağlam paralelliği ise ağın bütün katmanlarında token'ları böler, dikkat dahil. NVIDIA'nın Megatron Core belgeleri bu farkı açıkça yazar. Uzun bağlam yüzünden belleğiniz yetmiyorsa ihtiyacınız olan çoğu zaman bağlam paralelliğidir; dizi paralelliği yalnızca tensör paralelliğinin bıraktığı kopyaları temizler.
:::

## Sık yapılan hatalar

::: warning Dizi paralelliğini tensör paralelliği olmadan açmak
Megatron tarzı dizi paralelliği, tensör paralel grubu içinde çalışır ve token'ları o gruptaki t GPU'ya böler. Tensör paralel derecesi 1 ise bölünecek bir grup yoktur ve dizi paralelliği hiçbir kazanç sağlamaz. Bellek hesabı yaparken dizi paralelliğinin kazancını t'ye bağlı düşünün.
:::

::: warning Kazancı katman başına sanmak, toplamda unutmak
Katman başına 0,58 GB ile 0,36 GB arasındaki fark küçük görünür. Ama bu fark katman sayısıyla ve bellekte aynı anda bekleyen mikro-batch sayısıyla çarpılır. Yukarıdaki örnekte bir GPU'da 21 GB'lık bir farka dönüştü; bu da bir modelin sığmasıyla sığmaması arasındaki fark oldu. Aktivasyon hesaplarını her zaman toplam bellek düzeyinde yapın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Dizi paralelliği | sequence parallelism | Megatron'da, LayerNorm ve Dropout bölgelerinde token'ları tensör paralel GPU'lara bölmek. |
| Aktivasyon | activation | İleri geçişin geri geçiş için sakladığı ara sonuçlar. |
| Dizi uzunluğu | sequence length (s) | Bir örnekteki token sayısı. |
| Katman normalleştirme | LayerNorm | Her token'ın sayı listesini ortalama 0, yayılım 1 olacak biçimde ölçekleyen işlem. |
| Seyreltme | dropout | Eğitimde sayıların bir kısmını rastgele sıfırlayan işlem. |
| All-gather | all-gather | Parçaları birleştirip tam veriyi her GPU'ya veren işlem. |
| Reduce-scatter | reduce-scatter | Verileri toplayıp sonucun parçalarını GPU'lara dağıtan işlem. |
| Seçici aktivasyon yeniden hesaplaması | selective activation recomputation | Yalnızca saklaması pahalı aktivasyonları geri geçişte yeniden hesaplamak. |
| Ring Self-Attention | Ring Self-Attention | Li ve diğerlerinin (2021) token parçalarını halkada dolaştırarak dikkat hesaplama yöntemi. |

## Özet

::: tip Özet
- Aktivasyonlar dizi uzunluğu, mikro-batch büyüklüğü ve gizli boyutla birlikte büyür; uzun dizilerde model durumlarından fazla yer tutabilir.
- Tensör paralelliğinde LayerNorm ve Dropout aktivasyonları her GPU'da kopyalanır: katman başına 10 · s · b · h bayt bölünmeden kalır.
- Bu işlemler token'lar arasında bağımsız olduğu için token'lara göre bölünebilir; Python örneğinde parçalı LayerNorm tam LayerNorm ile aynı sonucu verdi.
- Bölgeler arasındaki geçişler all-gather ve reduce-scatter ile yapılır. Bu ikisi bir all-reduce'un iki yarısı olduğu için iletişim hacmi artmaz.
- Tensör ve dizi paralelliği birlikte, katmanın aktivasyon belleğini tam olarak t'ye böler. GPT-3 175B örneğinde katman başına 0,58 GB'tan 0,36 GB'a.
- "Dizi paralelliği" adı Li ve diğerlerinin (2021) bütün diziyi bölen yöntemi için de kullanılır; o fikir bugün bağlam paralelliği adıyla anılır.
:::

## Kaynaklar

- [Korthikanti ve diğerleri (2022): Reducing Activation Recomputation in Large Transformer Models](https://arxiv.org/abs/2205.05198)
- [Li ve diğerleri (2021): Sequence Parallelism: Long Sequence Training from System Perspective](https://arxiv.org/abs/2105.13120)
- [NVIDIA Megatron Core belgeleri: Context Parallel Overview](https://docs.nvidia.com/megatron-core/developer-guide/0.20.0/user-guide/features/context_parallel.html)
- [NVIDIA NCCL belgeleri: Collective Operations](https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/usage/collectives.html)
