---
title: Tensör paralelliği (Tensor Parallelism)
description: Bir katmanın matrislerini GPU'lara bölmek, matris-vektör çarpımının sütun ve satır yönünde bölünmesi (Python ile doğrulama), all-gather ve all-reduce ile birleştirme, Megatron-LM'in MLP ve dikkat bloğu bölmesi, f ve g işlemleri, iletişim maliyeti, bellek kazancı ve sık yapılan hatalar.
---

# Tensör paralelliği (Tensor Parallelism)

Tensör paralelliği, modeli katmanların arasından değil, her katmanın içinden keser. Bir katmanın büyük ağırlık matrisleri dilimlere ayrılır ve her GPU bir dilimle hesap yapar. Bu sayfada bir matris çarpımının nasıl bölünebileceğini küçük sayılarla Python'da doğrulayacak, sonra Megatron-LM'in bir Transformer katmanını yalnızca iki iletişimle nasıl böldüğünü göreceksiniz.

::: info Bu konuda
- Matris çarpımı: bir katmanın asıl işi
- İki bölme yolu: sütunlara ve satırlara
- Python ile doğrulama: bölünmüş çarpım bölünmemişle aynı mı?
- MLP bloğu: neden önce sütun, sonra satır?
- Megatron-LM'in f ve g işlemleri
- Dikkat bloğunun başlıklara göre bölünmesi
- İletişim maliyeti ve bellek kazancı
- Sık yapılan hatalar
:::

## Matris çarpımı: bir katmanın asıl işi

Bir LLM'in her [katmanı](./model-layers), kendisine gelen her token için bir sayı listesi alır ve bu listeyi büyük ağırlık tablolarıyla çarparak yeni bir liste üretir. Bu sayı listesine **vektör** (**vector**), sayı tablosuna **matris** (**matrix**) denir. Çok boyutlu sayı tablolarının genel adı ise **tensördür** (**tensor**). Yöntemin adı buradan gelir.

Bu sayfada Megatron-LM makalesinin yazımını kullanıyoruz: x bir satır vektörüdür, A bir matristir ve çarpım x · A şeklinde yazılır. A'nın satır sayısı x'in uzunluğuna eşittir. Sonucun her elemanı, x'in A'nın bir sütunuyla eleman eleman çarpılıp toplanmasıyla bulunur.

Küçük bir örnek: x = [1, 2, 3, 4] ve A'nın ilk sütunu [1, 0, 2, 1] ise sonucun ilk elemanı 1·1 + 2·0 + 3·2 + 4·1 = 11 olur. Gerçek bir modelde x'in uzunluğu modelin [gizli boyutudur](./hidden-dimensions), yani binlerce sayı. Llama 3 70B'de 8192. Matrislerde ise on milyonlarca sayı vardır. Matris çarpımının ayrıntılarını ilerideki bir bölümde göreceksiniz; bu sayfa için yukarıdaki kural yeterli.

Bir katmanın ağırlık matrisi bir GPU için çok büyükse, onu dilimlere bölüp farklı GPU'lara dağıtabiliriz. Asıl soru, dilimlerle yapılan hesapların sonradan nasıl birleştirileceğidir.

## İki bölme yolu: sütunlara ve satırlara

A matrisini iki GPU'ya bölmenin iki doğal yolu vardır:

- **Sütunlara bölme** (**column-wise**): GPU 0, A'nın ilk yarı sütunlarını; GPU 1, son yarı sütunlarını alır. Her iki GPU'nun da x'in tamamını görmesi gerekir. Her GPU, sonucun bir yarısını eksiksiz hesaplar. Sonuçlar **yan yana eklenerek** birleştirilir; GPU'lar arasında bu bir **all-gather** işlemidir.
- **Satırlara bölme** (**row-wise**): GPU 0, A'nın ilk yarı satırlarını ve x'in ilk yarısını; GPU 1, ikinci yarılarını alır. Her GPU, sonuç boyunda ama **kısmi** bir toplam üretir. Doğru sonuç, iki kısmi sonucun **toplanmasıyla** bulunur; GPU'lar arasında bu bir **all-reduce** işlemidir.

All-gather ve all-reduce, GPU'ların standart haberleşme işlemleridir. All-gather, her GPU'daki parçaları birleştirip tam veriyi herkese verir; all-reduce, herkesin verisini toplayıp sonucu herkese verir. İkisi de [Dağıtık eğitim](./distributed-training) konusunda tanıtılıyor.

<LlmTensorMatrixSplitDiagram />

Şekilde renkler, bu konu grubunun bütün şekillerinde olduğu gibi model parçalarını gösterir: burada A matrisinin GPU 0'daki ve GPU 1'deki dilimlerini. Gri hücreler veriye (x) aittir.

## Python ile doğrulama

İki bölmenin de bölünmemiş çarpımla aynı sonucu verdiğini Python'da kontrol edelim. `carp` fonksiyonu x · A çarpımını yukarıdaki kurala göre hesaplar. A'yı satırların listesi olarak tutuyoruz:

```python
def carp(x, A):
    """x: d_girdi uzunluğunda vektör, A: d_girdi satır x d_cikti sütun"""
    return [sum(x[i] * A[i][j] for i in range(len(x))) for j in range(len(A[0]))]

x = [1, 2, 3, 4]
A = [
    [1, 0, 2, 1],
    [0, 1, 1, 3],
    [2, 1, 0, 1],
    [1, 2, 1, 0],
]
tam = carp(x, A)
print("bölünmemiş sonuç  :", tam)

# Sütunlara bölme: GPU 0 ilk iki sütunu, GPU 1 son iki sütunu alır
A_sutun_0 = [satir[:2] for satir in A]
A_sutun_1 = [satir[2:] for satir in A]
y0 = carp(x, A_sutun_0)            # GPU 0, x'in tamamını görür
y1 = carp(x, A_sutun_1)            # GPU 1, x'in tamamını görür
print("sütun bölme       :", y0, "+", y1, "->", y0 + y1)    # yan yana ekle

# Satırlara bölme: GPU 0 ilk iki satırı ve x'in ilk yarısını, GPU 1 kalanını alır
z0 = carp(x[:2], A[:2])
z1 = carp(x[2:], A[2:])
toplam = [a + b for a, b in zip(z0, z1)]                    # topla
print("satır bölme       :", z0, "+", z1, "->", toplam)

print("ikisi de aynı mı? ", y0 + y1 == tam and toplam == tam)
```

```text
bölünmemiş sonuç  : [11, 13, 8, 10]
sütun bölme       : [11, 13] + [8, 10] -> [11, 13, 8, 10]
satır bölme       : [1, 2, 4, 7] + [10, 11, 4, 3] -> [11, 13, 8, 10]
ikisi de aynı mı?  True
```

Sütun bölmede `satir[:2]` her satırın ilk iki elemanını alır; böylece GPU 0'ın matrisi 4 satır, 2 sütun olur. Her GPU iki sonuç elemanını tam olarak üretir ve Python'da iki listeyi `+` ile yan yana eklemek doğru cevabı verir.

Satır bölmede durum farklıdır. GPU 0 yalnızca x'in ilk iki sayısını ve A'nın ilk iki satırını görür: `[1, 2, 4, 7]` gerçek sonucun hiçbir elemanına eşit değildir, yalnızca toplamın bir kısmıdır. Ancak iki kısmi sonuç eleman eleman toplandığında doğru cevap çıkar: 1 + 10 = 11, 2 + 11 = 13 ve diğerleri.

::: tip Akılda tutun
Sütunlara bölünmüş çarpımın parçaları yan yana eklenir (all-gather); satırlara bölünmüş çarpımın parçaları toplanır (all-reduce). Her iki bölme de bölünmemiş çarpımla aynı sonucu verir.
:::

## MLP bloğu: neden önce sütun, sonra satır?

Bir Transformer katmanının iki ana parçası vardır: dikkat bloğu ve MLP bloğu. MLP (**multilayer perceptron**) bloğunun yapısı basittir: girdi önce bir A matrisiyle çarpılıp büyütülür, sonra her sayıya GeLU adlı bir fonksiyon uygulanır, sonra bir B matrisiyle çarpılıp eski boyutuna döndürülür:

Z = GeLU(X · A) · B

GeLU, bir **doğrusal olmayan** (**nonlinear**) fonksiyondur. Kabaca, negatif sayıları sıfıra yakın bir değere bastırır, pozitif sayıları ise neredeyse olduğu gibi geçirir. Matris çarpımlarının arasındaki bu tür fonksiyonlar, modelin yalnızca düz çizgilerle değil, eğrilerle ilişki kurabilmesini sağlar. Neden gerekli oldukları ilerideki bir bölümde, sinir ağları anlatılırken açıklanacak.

Burada önemli olan bir özelliktir: GeLU **toplamaya dağılmaz**. Yani GeLU(a + b), GeLU(a) + GeLU(b)'ye eşit değildir. Bu, bölme yönünü seçerken belirleyicidir:

- A'yı **satırlara** bölseydik, her GPU X · A'nın kısmi bir toplamını üretirdi. GeLU'yu uygulamadan önce bu kısmi sonuçları toplamamız gerekirdi; yani GeLU'dan önce bir all-reduce.
- A'yı **sütunlara** bölersek, her GPU X · A'nın bir yarısını eksiksiz üretir. GeLU her sayıya ayrı ayrı uygulandığı için her GPU kendi yarısına GeLU'yu doğrudan uygulayabilir. İletişime gerek yoktur.

Megatron-LM makalesi (Shoeybi ve diğerleri, 2019) tam bu gözlemden yola çıkar: A'yı sütunlara böler, çünkü bu bir eşitleme (senkronizasyon) noktasını ortadan kaldırır. Sonra B'yi **satırlara** böler. Sütun bölmenin çıktısı zaten iki yarıya ayrılmış haldedir; satır bölme de girdisinin iki yarıya ayrılmış olmasını ister. İki parça birbirine uyar ve ara sonuç hiç taşınmaz. Yalnızca en sonda, kısmi Z'leri toplamak için tek bir all-reduce gerekir.

Bunu Python ile doğrulayalım. GeLU'yu standart kütüphanedeki `math.erf` ile yazıyoruz. Sayılar yalnızca örnek içindir:

```python
import math

def carp(x, A):
    return [sum(x[i] * A[i][j] for i in range(len(x))) for j in range(len(A[0]))]

def gelu(v):
    return [0.5 * a * (1 + math.erf(a / math.sqrt(2))) for a in v]

def yuvarla(v):
    return [round(a, 4) for a in v]

x = [1.0, -2.0, 0.5, 1.5]
A = [[0.2, -0.1, 0.4, 0.3], [0.1, 0.3, -0.2, 0.2],
     [-0.3, 0.2, 0.1, 0.5], [0.4, 0.1, 0.3, -0.1]]     # 1. katman: 4 -> 4
B = [[0.5, -0.2], [0.1, 0.4], [-0.3, 0.2], [0.2, 0.1]] # 2. katman: 4 -> 2

tam = carp(gelu(carp(x, A)), B)
print("tek GPU          :", yuvarla(tam))

# Megatron yolu: A sütunlara, B satırlara bölünür
ara_0 = gelu(carp(x, [s[:2] for s in A]))     # GPU 0: A'nın ilk 2 sütunu
ara_1 = gelu(carp(x, [s[2:] for s in A]))     # GPU 1: A'nın son 2 sütunu
kismi_0 = carp(ara_0, B[:2])                  # GPU 0: B'nin ilk 2 satırı
kismi_1 = carp(ara_1, B[2:])                  # GPU 1: B'nin son 2 satırı
megatron = [a + b for a, b in zip(kismi_0, kismi_1)]   # tek all-reduce
print("sütun -> satır   :", yuvarla(megatron))

# Yanlış yol: A satırlara bölünür, GeLU toplamadan önce uygulanır
yanlis_0 = gelu(carp(x[:2], A[:2]))
yanlis_1 = gelu(carp(x[2:], A[2:]))
yanlis = carp([a + b for a, b in zip(yanlis_0, yanlis_1)], B)
print("satır, erken GeLU:", yuvarla(yanlis))
```

```text
tek GPU          : [-0.2154, 0.1155]
sütun -> satır   : [-0.2154, 0.1155]
satır, erken GeLU: [-0.1417, 0.1275]
```

Megatron yolu tek GPU ile aynı sonucu veriyor. Bu yolda GPU 0, ara sonucun ilk iki sayısını üretir, GeLU'yu bunlara uygular ve B'nin bu iki sayıyla eşleşen ilk iki satırıyla çarpar. GPU 1 aynısını son iki sayı için yapar. Sonda bir toplama yeterlidir.

Son satır, A'yı satırlara bölüp GeLU'yu kısmi toplamlara uygulamanın sonucudur: yanlış. Kısmi toplamlar GeLU'dan **sonra** toplandığı için GeLU(a) + GeLU(b) hesaplanmış oldu; olması gereken GeLU(a + b) idi.

<LlmTensorMlpSplitDiagram />

::: warning Doğrusal olmayan bir işlemden önce kısmi toplamları birleştirmeyi unutmak
Satırlara bölünmüş bir çarpımın çıktısı kısmi toplamlardır. Bunlar GeLU, softmax ya da normalleştirme gibi doğrusal olmayan bir işleme girmeden önce mutlaka toplanmalıdır. Aksi halde kod hata vermez, sadece yanlış sayılar üretir. Yukarıdaki örnekte fark küçük görünüyor, ama 80 katman boyunca birikince model eğitilemez hale gelir. Kendi tensör paralel kodunuzu yazıyorsanız, her bölünmüş katmanı bölünmemiş haliyle küçük bir girdide karşılaştırarak test edin.
:::

## Megatron-LM'in f ve g işlemleri

Megatron-LM, bu birleştirmeleri iki küçük işlemle ifade eder. Bloğun başındaki işleme **f**, sonundakine **g** denir. Makaleye göre bu ikisi birbirinin eşleniğidir:

| İşlem | İleri geçişte | Geri geçişte |
| --- | --- | --- |
| f (bloğun başında) | Hiçbir şey yapmaz: X'i olduğu gibi iki GPU'ya verir | All-reduce: iki GPU'dan gelen gradyanları toplar |
| g (bloğun sonunda) | All-reduce: kısmi Z'leri toplar | Hiçbir şey yapmaz: gradyanı olduğu gibi iki GPU'ya verir |

f'nin geri geçişteki all-reduce'u neden gereklidir? İleri geçişte X iki GPU'da da kullanıldı. Geri geçişte X'in gradyanı, iki kullanımın gradyanlarının toplamıdır. Bu toplamı almak için iki GPU'nun gradyanları birleştirilmelidir.

Sonuç olarak bir MLP bloğu, ileri geçişte bir, geri geçişte bir all-reduce ister. Makale, dikkat bloğu da eklendiğinde bir Transformer katmanının ileri geçişte yalnızca **iki**, geri geçişte de **iki** all-reduce gerektirdiğini bildirir.

::: tip Akılda tutun
Megatron-LM'de MLP'nin ilk matrisi sütunlara, ikinci matrisi satırlara bölünür. Böylece doğrusal olmayan GeLU her GPU'da yerel olarak uygulanır ve blok başına ileri geçişte tek bir all-reduce yeterli olur.
:::

## Dikkat bloğu: başlıklara göre bölmek

Transformer katmanının diğer parçası **dikkat** (**attention**) bloğudur. Dikkat, her token'ın cümledeki diğer token'lara bakıp hangisinin kendisi için önemli olduğuna karar vermesini sağlar. Bunu tek bir hesapla değil, birbirinden bağımsız çalışan birkaç **dikkat başlığıyla** (**attention head**) yapar; her başlık farklı bir ilişki türüne bakabilir. Dikkat başlıkları [Dikkat başlıkları](./attention-heads) konusunda ayrıntılı olarak anlatılıyor.

Başlıkların bağımsız olması tensör paralelliği için bir armağandır. Megatron-LM, sorgu (Q), anahtar (K) ve değer (V) matrislerini sütunlara böler; böylece her başlığın hesabı tamamen tek bir GPU'da yapılır. 64 başlıklı bir modelde 8 GPU'nun her biri 8 başlığı hesaplar ve hesap sırasında hiç konuşmaz. Dikkatin ardından gelen çıkış matrisi ise satırlara bölünür ve sonuç MLP'deki gibi tek bir all-reduce ile birleştirilir.

Llama 3 70B'de 64 dikkat başlığı ve 8 anahtar-değer başlığı vardır. Anahtar-değer başlıklarının sorgu başlıklarından az olması, birkaç sorgu başlığının aynı anahtar ve değerleri paylaşması demektir. Tensör paralel derecesi 8 olduğunda her GPU 8 sorgu başlığı ve 1 anahtar-değer başlığı alır.

::: warning Başlık sayısı tensör paralel derecesine bölünmelidir
Başlıklara göre bölme, başlık sayısının GPU sayısına tam bölünmesine dayanır. 12 başlıklı bir modeli 8 GPU'ya bölmeye çalışırsanız bazı GPU'lar 2, bazıları 1 başlık alır ve en yavaş GPU bütün grubu bekletir. Başlıklara göre bölme, bu yüzden başlık sayısının GPU sayısına tam bölündüğü durum için tasarlanmıştır. Tensör paralel derecesini seçerken modelin başlık sayısını ve anahtar-değer başlık sayısını kontrol edin.
:::

## İletişim maliyeti ve bellek kazancı

Tensör paralelliği belleği doğrudan böler. t GPU'lu bir tensör paralel grupta her GPU, katmanların ağırlıklarının, gradyanlarının ve optimize edici durumunun yaklaşık 1/t'sini tutar. Dikkat ve MLP bloklarının içindeki aktivasyonlar da bölünür. Ancak bloklar arasındaki LayerNorm ve Dropout gibi işlemlerin aktivasyonları her GPU'da kopyalanmış olarak kalır; bu kalan kısmı [Dizi paralelliği](./sequence-parallelism) böler.

Bedeli iletişimdir. Her katmanda dört all-reduce yapılır ve her biri, o katmanın aktivasyonları boyutunda veri taşır. Bu iletişim hesapla aynı anda yürütülmesi zor bir iletişimdir, çünkü bir sonraki hesap tam da bu sonuca ihtiyaç duyar. Bu yüzden tensör paralelliği, GPU'ların NVLink gibi çok hızlı bağlantılarla bağlı olduğu tek bir sunucunun içinde tutulur. Narayanan ve arkadaşlarının 2021 makalesi, tensör paralelliğinin g GPU'lu sunucularda en fazla g derecesine kadar kullanılmasını önerir; 8 GPU'lu sunucularda 8.

Megatron-LM makalesinin kendi sonuçları bu düzeni gösterir. 8,3 milyar parametreli model 8 yönlü tensör paralelliği ve 64 yönlü veri paralelliğiyle toplam 512 GPU'da eğitildi. Makale bütün uygulama boyunca saniyede 15,1 petaFLOP hıza ve %76 ölçekleme verimliliğine ulaşıldığını bildirir. Karşılaştırma noktası, saniyede 39 teraFLOP ile çalışan tek GPU'luk bir temel ölçümdür.

::: warning Küçük modellerde tensör paralelliği yavaşlatabilir
Tensör paralelliği her katmanda iletişim ekler. Gizli boyutu küçük bir modelde her GPU'ya düşen matris dilimi o kadar küçük olur ki GPU, hesabı iletişimden daha hızlı bitirir ve zamanının çoğunu all-reduce'ları beklemekle geçirir. Model GPU'ya FSDP ile sığıyorsa, tensör paralelliği eklemek çoğu zaman eğitimi hızlandırmaz, yavaşlatır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Tensör paralelliği | tensor parallelism | Bir katmanın matrislerini GPU'lara dilimleyerek bölmek. |
| Vektör | vector | Sayı listesi; her token'ın katmanlar arasında taşınan temsili. |
| Matris | matrix | İki boyutlu sayı tablosu; katman ağırlıkları bu biçimdedir. |
| Tensör | tensor | Çok boyutlu sayı tablosunun genel adı. |
| Sütunlara bölme | column-parallel | Matrisin sütunlarını GPU'lara dağıtmak; sonuçlar yan yana eklenir. |
| Satırlara bölme | row-parallel | Matrisin satırlarını GPU'lara dağıtmak; kısmi sonuçlar toplanır. |
| MLP bloğu | MLP block | İki matris çarpımı ve aradaki GeLU'dan oluşan katman parçası. |
| GeLU | Gaussian Error Linear Unit | Matris çarpımları arasında kullanılan doğrusal olmayan fonksiyon. |
| Doğrusal olmayan fonksiyon | nonlinear function | Toplamaya dağılmayan fonksiyon; GeLU(a + b) ≠ GeLU(a) + GeLU(b). |
| Dikkat başlığı | attention head | Dikkat hesabını diğerlerinden bağımsız yapan alt birim. |
| f ve g işlemleri | f and g operators | Megatron-LM'in tensör paralel blokların başında ve sonunda kullandığı eşlenik iletişim işlemleri. |

## Özet

::: tip Özet
- Tensör paralelliği her katmanın matrislerini GPU'lara dilimler; her GPU her katmanın bir parçasını hesaplar.
- Sütunlara bölünmüş bir çarpımda her GPU sonucun bir kısmını tam üretir ve parçalar yan yana eklenir. Satırlara bölünmüş bir çarpımda her GPU kısmi bir toplam üretir ve parçalar toplanır. Python örneğinde iki yol da [11, 13, 8, 10] sonucunu verdi.
- GeLU toplamaya dağılmadığı için MLP'nin ilk matrisi sütunlara, ikinci matrisi satırlara bölünür; böylece blok başına ileri geçişte tek bir all-reduce yeterli olur.
- Dikkat bloğu başlıklara göre bölünür; başlık sayısı tensör paralel derecesine tam bölünmelidir.
- Bir Transformer katmanı ileri geçişte iki, geri geçişte iki all-reduce ister. Bu sık iletişim yüzünden tensör paralelliği tek bir sunucunun içinde, çoğunlukla 8 GPU ile kullanılır.
:::

## Kaynaklar

- [Shoeybi ve diğerleri (2019): Megatron-LM: Training Multi-Billion Parameter Language Models Using Model Parallelism](https://arxiv.org/abs/1909.08053)
- [Narayanan ve diğerleri (2021): Efficient Large-Scale Language Model Training on GPU Clusters Using Megatron-LM](https://arxiv.org/abs/2104.04473)
- [Llama Team, Meta (2024): The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)
- [NVIDIA NCCL belgeleri: Collective Operations](https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/usage/collectives.html)
