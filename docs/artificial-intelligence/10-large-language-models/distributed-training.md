---
title: Dağıtık eğitim (Distributed Training)
description: Bir eğitim adımının dört parçası, 70B bir modelin eğitim belleğinin Python ile hesabı, tek GPU'nun neden yetmediği, GPU'ların haberleşme işlemleri (all-reduce, all-gather, reduce-scatter), paralellik türlerine genel bakış, 3D ve 4D paralellik, Llama 3 örneği ve sık yapılan hatalar.
---

# Dağıtık eğitim (Distributed Training)

Bugünün büyük dil modelleri tek bir bilgisayarda eğitilmez. Llama 3'ün en büyük sürümü 16 bine kadar GPU'nun aynı anda çalışmasıyla eğitildi. Dağıtık eğitim (**distributed training**), bir modelin eğitimini çok sayıda GPU'ya bölüp bu GPU'ları tek bir makine gibi çalıştırma işidir. Bu sayfada önce bir eğitim adımının ne olduğunu, sonra tek GPU'nun neden yetmediğini hesaplayacak ve işi GPU'lara bölmenin ana yollarını tanıyacaksınız.

::: info Bu konuda
- Bir eğitim adımı: ileri geçiş, kayıp, geri geçiş ve güncelleme
- Python ile tek parametreli bir modelin üç eğitim adımı
- 70B bir modelin eğitim belleği: neden 1120 GB?
- Süre sorunu: tek GPU ile yüzlerce yıl
- GPU, sunucu ve aralarındaki bağlantılar
- GPU'ların haberleşme dili: all-reduce, all-gather, reduce-scatter
- Paralellik türlerine genel bakış: veri, ardışık düzen, tensör, dizi ve bağlam
- 3D ve 4D paralellik: Llama 3 405B nasıl bölündü?
- Sık yapılan hatalar
:::

## GPU nedir, neden kullanılır?

GPU (**graphics processing unit**), aslen ekrandaki milyonlarca pikselin rengini aynı anda hesaplamak için tasarlanmış bir işlemcidir. Bilgisayarın ana işlemcisi (CPU) az sayıda güçlü çekirdekle işleri sırayla ve hızlıca yapar. GPU ise binlerce basit çekirdekle aynı türden çok sayıda küçük işi aynı anda yapar.

Bir dil modelinin eğitimi de tam bu türden bir iştir: milyarlarca sayının çarpılıp toplanması. Bu yüzden LLM'ler GPU'larla (ya da Google'ın TPU'su gibi benzer hızlandırıcılarla) eğitilir. Bu sayfada "GPU" dediğimiz her yerde bu tür bir hızlandırıcıyı kastediyoruz.

GPU'nun kendi belleği vardır ve hesap yapılacak her sayının bu belleğe sığması gerekir. NVIDIA'nın eğitimde yaygın kullanılan H100 SXM GPU'sunda bu bellek 80 GB'tır. Sayfanın geri kalanında sık sık bu 80 GB sınırına döneceğiz.

## Bir eğitim adımı neye benzer?

Bir LLM'in içinde milyarlarca sayı vardır. Bu sayılara parametre ya da ağırlık denir; "70B" bir modelin yaklaşık 70 milyar (**billion**) parametresi olduğunu söyler. Ayrıntısı [Model parametreleri](./model-parameters) konusundadır. Eğitim, bu sayıları çok küçük adımlarla, model daha iyi tahmin yapacak yönde düzeltme işidir.

Her **eğitim adımı** (**training step**) dört parçadan oluşur:

1. **İleri geçiş** (**forward pass**): Model bir grup örneği okur ve tahminlerini üretir. Bir LLM için örnek bir metin parçasıdır, tahmin ise her konumda sıradaki token'dır. Token, modelin metni böldüğü küçük parçadır; Türkçede "belirteç" de denir. Örneklerden oluşan gruba toplu iş (**batch**) denir.
2. **Kayıp** (**loss**): Tahminlerin doğru cevaplardan ne kadar uzak olduğu tek bir sayıyla ölçülür. Kayıp ne kadar küçükse model o kadar iyidir.
3. **Geri geçiş** (**backward pass**): Her parametre için "bu sayıyı biraz artırırsam kayıp artar mı, azalır mı, ne kadar?" sorusunun cevabı hesaplanır. Bu cevaba gradyan (**gradient**) denir.
4. **Güncelleme** (**update**): Optimize edici (**optimizer**) adı verilen kural, gradyanlara bakarak her parametreyi kaybı azaltacak yönde biraz kaydırır.

Gözleri bağlı bir şekilde bir vadiye inmeye çalıştığınızı düşünün. Ayağınızın altındaki eğim gradyandır: hangi yönün aşağı indiğini söyler. Attığınız her küçük adım bir güncellemedir. Vadinin dibine, yani en düşük kayba, bu adımları milyonlarca kez tekrarlayarak yaklaşırsınız. Gradyanın nasıl hesaplandığı ilerideki bir bölümde, sinir ağları anlatılırken ayrıntılı olarak ele alınacak.

<LlmDistTrainingStepDiagram />

İleri geçişte bir şey daha olur: model, ara hesaplarının sonuçlarını bellekte saklar. Bu ara sonuçlara **aktivasyon** (**activation**) denir. Geri geçiş gradyanları hesaplarken bu aktivasyonlara ihtiyaç duyar. Bu yüzden ileri geçiş biter bitmez silinemezler. Aktivasyonlar, dağıtık eğitimin bütün türlerinde karşımıza çıkacak.

### Tek parametreli bir modelle üç adım

Dört parçayı somut görmek için en küçük modeli kuralım: tek parametresi `w` olan ve her girdiyi `w` ile çarparak tahmin yapan bir model. Veride doğru cevap her zaman girdinin iki katı, yani ideal `w` değeri 2'dir. Model `w = 0.5` ile başlıyor:

```python
veri = [(1.0, 2.0), (2.0, 4.0), (3.0, 6.0), (4.0, 8.0)]   # (girdi, doğru cevap)
w = 0.5                # modelin tek parametresi: tahmin = w * girdi
ogrenme_orani = 0.05

for adim in range(1, 4):
    # 1. ileri geçiş: tahminleri hesapla
    tahminler = [w * x for x, _ in veri]
    # 2. kayıp: hataların karelerinin ortalaması
    kayip = sum((t - y) ** 2 for t, (_, y) in zip(tahminler, veri)) / len(veri)
    # 3. geri geçiş: kaybın w'ye göre eğimi (gradyan)
    gradyan = sum(2 * (t - y) * x for t, (x, y) in zip(tahminler, veri)) / len(veri)
    # 4. güncelleme: w'yi eğimin tersi yönünde biraz kaydır
    w = w - ogrenme_orani * gradyan
    print(f"adım {adim}: kayıp={kayip:.3f}  gradyan={gradyan:.3f}  yeni w={w:.3f}")
```

```text
adım 1: kayıp=16.875  gradyan=-22.500  yeni w=1.625
adım 2: kayıp=1.055  gradyan=-5.625  yeni w=1.906
adım 3: kayıp=0.066  gradyan=-1.406  yeni w=1.977
```

İlk adımda tahminler çok küçük (`0.5 × 4 = 2`, doğrusu 8), kayıp da büyük: 16,875. Gradyan negatif çıkıyor. Bu, "`w`'yi artırırsan kayıp azalır" demektir. Güncelleme `w`'yi gradyanın tersi yönünde, yani yukarı kaydırır. Üç adımda `w` 0,5'ten 1,977'ye çıkıyor ve kayıp 0,066'ya iniyor. `ogrenme_orani`, her adımda ne kadar ilerleneceğini belirleyen küçük bir sayıdır; buna öğrenme oranı (**learning rate**) denir.

Gerçek bir LLM'de aynı dört parça vardır. Fark ölçektedir: bir yerine 70 milyar `w`, dört yerine milyonlarca token'lık batch'ler ve üç yerine yüz binlerce adım.

::: tip Akılda tutun
Bir eğitim adımı dört parçadır: ileri geçiş, kayıp, geri geçiş, güncelleme. İleri geçiş aktivasyonları, geri geçiş gradyanları, güncelleme de optimize edicinin kendi durumunu bellekte bırakır.
:::

## Bellek sorunu: 70B model neden tek GPU'ya sığmaz?

Bir modeli yalnızca çalıştırmak (çıkarım) için ağırlıklarını bellekte tutmak yeter. Eğitimde ise her parametre için çok daha fazla şey saklanır. Günümüzde yaygın yöntem, **karma hassasiyetli** (**mixed precision**) eğitim ile **Adam** optimize edicisidir. Bu düzende her parametre için şunlar tutulur:

| Ne? | Biçim | Parametre başına |
| --- | --- | --- |
| Ağırlığın hesapta kullanılan kopyası | BF16 (16 bit) | 2 bayt |
| Gradyan | BF16 | 2 bayt |
| Ağırlığın hassas ana kopyası | FP32 (32 bit) | 4 bayt |
| Adam momentum: gradyanların hareketli ortalaması | FP32 | 4 bayt |
| Adam varyans: gradyan karelerinin hareketli ortalaması | FP32 | 4 bayt |
| **Toplam** | | **16 bayt** |

BF16 ve FP32, bir sayının bellekte kaç bitle saklandığını anlatan biçimlerdir. FP32 daha hassastır ama iki kat yer kaplar. Hesapların hızlı yapılması için 16 bitlik kopya kullanılır, küçük güncellemelerin kaybolmaması için 32 bitlik ana kopya tutulur. Bu fikir [Karma hassasiyetli eğitim](./mixed-precision-training) konusunda anlatılıyor. Adam'ın her parametre için tuttuğu iki ek sayı ise, gradyanların geçmişini hatırlayarak daha dengeli adımlar atmasını sağlar. Toplam 16 baytlık bu hesap, ZeRO makalesindeki (Rajbhandari ve diğerleri, 2019) hesapla aynıdır.

Şimdi 70B parametreli bir model için toplamı hesaplayalım:

```python
import math

parametre_sayisi = 70e9          # 70B: 70 milyar parametre
GB = 1e9                         # 1 GB = 1 milyar bayt

parametre_basina_bayt = {
    "ağırlıklar (BF16)": 2,
    "gradyanlar (BF16)": 2,
    "ana ağırlık kopyası (FP32)": 4,
    "Adam momentum (FP32)": 4,
    "Adam varyans (FP32)": 4,
}

toplam = 0
for ad, bayt in parametre_basina_bayt.items():
    boyut = parametre_sayisi * bayt / GB
    toplam += boyut
    print(f"{ad:<28} {boyut:>6.0f} GB")
print(f"{'toplam':<28} {toplam:>6.0f} GB")

gpu_bellegi = 80
print("80 GB'lık GPU sayısı (en az):", math.ceil(toplam / gpu_bellegi))
```

```text
ağırlıklar (BF16)               140 GB
gradyanlar (BF16)               140 GB
ana ağırlık kopyası (FP32)      280 GB
Adam momentum (FP32)            280 GB
Adam varyans (FP32)             280 GB
toplam                         1120 GB
80 GB'lık GPU sayısı (en az): 14
```

Kod, her kalem için "parametre sayısı × bayt" çarpımını yapıp toplar. `math.ceil` sonucu yukarı yuvarlar, çünkü 13,99 GPU diye bir şey yoktur. Sonuç açık: yalnızca ağırlıklar, gradyanlar ve optimize edici durumu 1120 GB tutuyor. Bu, 80 GB'lık bir GPU'nun belleğinin 14 katıdır. Üstelik hesapta aktivasyonlar hiç yok.

<LlmDistMemoryBudgetDiagram />

::: warning "70B model 140 GB'tır" eğitim için yanlış bir hesaptır
140 GB, modelin 16 bitlik ağırlık dosyasının boyutudur. Bu sayı çıkarım için bir başlangıç noktasıdır. Eğitimde aynı model, aktivasyonlar hariç, yaklaşık sekiz kat fazla bellek ister. Bir eğitim planını ağırlık dosyasının boyutuna bakarak yapmayın; "parametre sayısı × 16 bayt" ile başlayın, sonra aktivasyonları ekleyin.
:::

Aktivasyonlar batch büyüklüğüyle ve [bağlam uzunluğuyla](./context-length) birlikte büyür. Uzun metinlerle eğitimde aktivasyonlar, model durumlarından bile fazla yer tutabilir. Bu yüzden ileride göreceğimiz bazı paralellik türleri yalnızca aktivasyonları bölmek için vardır.

::: tip Akılda tutun
Karma hassasiyetli Adam ile eğitimde her parametre 16 bayt tutar. 70B bir model için bu, aktivasyonlar hariç 1120 GB'tır; tek bir 80 GB'lık GPU'ya sığmaz.
:::

## Süre sorunu: tek GPU ile yüzlerce yıl

Model bir şekilde tek GPU'ya sığsaydı bile ikinci bir duvar vardı: süre. Bir modeli eğitmek için gereken toplam işlem sayısı, kabaca **6 × N × D** formülüyle tahmin edilir. Burada N parametre sayısı, D ise eğitimde görülen token sayısıdır. Formülün nereden geldiği [Model ölçeği](./model-scale) konusunda anlatılıyor.

Llama 3 ailesi yaklaşık 15 trilyon token ile ön eğitimden geçirildi. 70B parametreli bir modeli bu kadar token ile eğitmenin süresini, bir GPU'nun saniyede 400 trilyon işlem yaptığını varsayarak hesaplayalım. Bu hız varsayımı yalnızca örnek içindir; gerçek hız donanıma, sayı biçimine ve yazılımın ne kadar iyi ayarlandığına bağlıdır.

```python
islem_sayisi = 6 * 70e9 * 15e12      # 6 · N · D
gpu_hizi = 400e12                    # saniyede 400 trilyon işlem (varsayım)

saniye = islem_sayisi / gpu_hizi
yil = saniye / (365 * 24 * 3600)
print(f"toplam işlem: {islem_sayisi:.2e}")
print(f"tek GPU ile: {yil:.0f} yıl")
for gpu_sayisi in [1_000, 8_000, 16_000]:
    gun = saniye / gpu_sayisi / (24 * 3600)
    print(f"{gpu_sayisi:>6} GPU ile: {gun:.0f} gün")
```

```text
toplam işlem: 6.30e+24
tek GPU ile: 499 yıl
  1000 GPU ile: 182 gün
  8000 GPU ile: 23 gün
 16000 GPU ile: 11 gün
```

`6.30e+24`, 6,3 × 10²⁴ demektir: 63'ün arkasında 23 sıfır. Tek GPU ile iş yaklaşık 500 yıl sürer. Bin GPU ile yarım yıla, 16 bin GPU ile iki haftaya iner. Bu hesap bir varsayım içerir: GPU'lar birbirini hiç beklemeden, kusursuz bir ekip gibi çalışır. Gerçekte bu hiçbir zaman tam olarak sağlanmaz; dağıtık eğitimin bütün mühendisliği, bu ideale olabildiğince yaklaşmakla ilgilidir.

::: tip Akılda tutun
Dağıtık eğitimin iki nedeni vardır: model tek GPU'nun belleğine sığmaz (bellek duvarı) ve sığsa bile eğitim tek GPU'yla yıllar sürer (süre duvarı). Her paralellik türü bu iki duvardan birini ya da ikisini birden aşmaya çalışır.
:::

## GPU'lar nasıl bağlıdır?

Binlerce GPU'yu bir arada düşünürken iki seviyeyi ayırmak gerekir:

- **Sunucu** ya da **düğüm** (**node**): Genellikle 8 GPU'nun bulunduğu tek bir makinedir. Bu GPU'lar birbirine NVLink gibi çok hızlı bağlantılarla bağlıdır. NVIDIA, H100 SXM için NVLink bağlantı hızını saniyede 900 GB olarak veriyor.
- **Küme** (**cluster**): Yüzlerce ya da binlerce sunucunun bir ağ ile birbirine bağlanmasıdır. Sunucular arasındaki ağ, sunucu içindeki bağlantıdan genellikle çok daha yavaştır.

Bu fark bütün tasarımı belirler. Çok sık ve büyük veri alışverişi gerektiren işler aynı sunucunun GPU'ları arasında yapılır. Daha seyrek konuşan işler ise sunucular arasına yayılır. İleride göreceğiniz [Tensör paralelliği](./tensor-parallelism) ilk gruba, [Veri paralelliği](./data-parallelism) ikinci gruba girer.

## GPU'ların haberleşme dili

GPU'lar ortak bir belleği paylaşmaz; her birinin kendi belleği vardır. Birlikte çalışmaları için verilerini birbirine göndermeleri gerekir. Bu gönderimler birkaç standart kalıpla yapılır. Bu kalıplara **toplu iletişim işlemleri** (**collective operations**) denir. NVIDIA'nın NCCL kütüphanesi ve PyTorch bu işlemleri hazır sunar.

Dört GPU'nun her birinde bir sayı listesi olduğunu düşünelim:

| İşlem | Ne yapar? | Gündelik benzetme |
| --- | --- | --- |
| **Broadcast** (yayın) | Bir GPU'daki veriyi bütün GPU'lara kopyalar. | Öğretmenin herkese aynı fotokopiyi dağıtması |
| **All-reduce** | Bütün GPU'ların listelerini eleman eleman toplar ve sonucun tamamını her GPU'ya verir. | Herkesin oyunu sayılır, sonuç herkese duyurulur |
| **Reduce-scatter** | Listeleri toplar ama sonucu parçalara bölüp her GPU'ya bir parça verir. | Toplam sayılır, her kişi sonucun bir sayfasını alır |
| **All-gather** | Her GPU'daki parçayı toplayıp birleşik listenin tamamını her GPU'ya verir. | Herkes kendi sayfasını getirir, herkes tam kitabı alır |
| **Noktadan noktaya** (**point-to-point**) | Bir GPU'dan tek bir GPU'ya veri gönderir. | Yan masadakine not uzatmak |

NCCL belgeleri, bu işlemler arasında önemli bir ilişkiyi açıkça yazar: reduce-scatter ve ardından all-gather, bir all-reduce ile aynı sonucu verir. Bu eşitlik [Veri paralelliği](./data-parallelism) ve [Dizi paralelliği](./sequence-parallelism) konularında işimize yarayacak.

::: tip Akılda tutun
Dağıtık eğitimde her paralellik türü, hangi veriyi hangi iletişim işlemiyle taşıdığıyla tanımlanır. All-reduce "topla ve herkese ver", all-gather "parçaları birleştir ve herkese ver", reduce-scatter "topla ve parçalayarak dağıt" demektir.
:::

## İşi GPU'lara bölmenin yolları

Bir eğitim adımında bölünebilecek üç şey vardır: veri (batch'teki örnekler), model (katmanlar ve katmanların içindeki matrisler) ve tek bir örneğin içindeki token dizisi. Her paralellik türü bunlardan birini böler.

Aşağıdaki şekilde, bu konu grubundaki bütün şekillerde kullanacağımız görsel dili tanıtıyoruz:

- Her **kutu** bir GPU'dur.
- **Renkler** modelin parçalarıdır. Dört katmanlı (K1–K4) küçük bir model düşünüyoruz; her katmanın kendi rengi var.
- **Kesikli kutular**, o GPU'da bulunmayan model parçalarıdır.
- **Gri şeritler**, GPU'nun işlediği verinin parçasıdır.

<LlmParallelismKindsDiagram />

Şekildeki dört satırı kısaca açalım. Her birinin kendi sayfası var.

- **[Veri paralelliği](./data-parallelism)** (**data parallelism**): Her GPU modelin tam bir kopyasını tutar ve batch'in farklı örneklerini işler. Geri geçişten sonra GPU'lar gradyanlarının ortalamasını all-reduce ile alır. Süre duvarını aşar ama bellek duvarına yardımı yoktur, çünkü model her GPU'ya ayrı ayrı sığmak zorundadır. Bu israfı [ZeRO optimizasyonu](./zero-optimization) ortadan kaldırır.
- **[Model paralelliği](./model-parallelism)** (**model parallelism**): Modelin kendisini GPU'lara bölmenin genel adıdır. İki yönde yapılır:
  - **[Ardışık düzen paralelliği](./pipeline-parallelism)** (**pipeline parallelism**): Katmanlar GPU'lara gruplar halinde dağıtılır. Bir üretim bandı gibi, her GPU kendi katmanlarını bitirip sonucu bir sonrakine iletir.
  - **[Tensör paralelliği](./tensor-parallelism)** (**tensor parallelism**): Her katmanın içindeki büyük matrisler GPU'lara bölünür. Her katmanda GPU'lar konuşmak zorundadır.
- **[Dizi paralelliği](./sequence-parallelism)** (**sequence parallelism**) ve **[Bağlam paralelliği](./context-parallelism)** (**context parallelism**): Tek bir örneğin token'ları GPU'lara bölünür. Amaç, uzun metinlerde aktivasyon belleğini paylaştırmaktır.

| Tür | Neyi böler? | Hangi duvara karşı? | Tipik iletişim |
| --- | --- | --- | --- |
| Veri paralelliği | Batch'in örnekleri | Süre | Adım sonunda gradyan all-reduce |
| Ardışık düzen paralelliği | Katmanları | Bellek (ve süre) | Komşu GPU'lar arası noktadan noktaya |
| Tensör paralelliği | Katman içindeki matrisleri | Bellek (ve süre) | Her katmanda all-reduce |
| Dizi paralelliği | Bazı katmanlarda token'ları | Aktivasyon belleği | All-gather ve reduce-scatter |
| Bağlam paralelliği | Bütün katmanlarda token'ları | Uzun bağlamın belleği ve süresi | Dikkat için anahtar ve değerlerin toplanması ya da halkada dolaşması |

[Uzman karışımı](./mixture-of-experts) (**MoE**) modellerde bir tür daha vardır: uzman paralelliği (**expert parallelism**). Bu modellerde her katmanda birden çok "uzman" alt ağ bulunur ve her token bunlardan yalnızca birkaçına gider. Uzman paralelliğinde farklı uzmanlar farklı GPU'lara yerleştirilir.

::: warning Veri paralelliği büyük modeli sığdırmaz
"Elimde 64 GPU var, 70B modeli veri paralelliğiyle eğitirim" düşüncesi yanlıştır. Klasik veri paralelliğinde her GPU modelin tam kopyasını, yani 1120 GB'lık durumun tamamını tutmak zorundadır. GPU sayısını artırmak eğitimi hızlandırır ama tek bir GPU'ya düşen belleği azaltmaz. Belleği azaltan, modeli ya da model durumlarını bölen yöntemlerdir: ZeRO/FSDP, ardışık düzen ve tensör paralelliği.
:::

## Birleştirmek: 3D ve 4D paralellik

Gerçek eğitimlerde bu türler tek başına değil, birlikte kullanılır. 2021'de Narayanan ve arkadaşları, tensör, ardışık düzen ve veri paralelliğini birleştiren düzeni ayrıntılı olarak inceledi. Bu üçlü birleşime **3D paralellik** denir. Makalede 1 trilyon parametreli bir model 3072 GPU üzerinde eğitim adımlarıyla çalıştırıldı ve saniyede 502 petaFLOP hıza ulaşıldı. FLOP, kayan noktalı (ondalıklı) sayılarla yapılan tek bir işlemdir; petaFLOP ise bunun bir katrilyon katı.

Toplam GPU sayısı, paralellik derecelerinin çarpımıdır:

**GPU sayısı = TP × PP × DP**

Burada TP tensör paralelliğinin, PP ardışık düzen paralelliğinin, DP ise veri paralelliğinin derecesidir, yani o türde kaç parçaya bölündüğü. Aşağıdaki küçük örnekte her üçü de 2'dir:

<LlmParallelism3dGridDiagram />

Şekli satır satır okuyalım. Üst satırdaki dört GPU modelin bir tam kopyasını birlikte tutar. GPU 0 ve GPU 1, K1 ve K2 katmanlarının sol ve sağ yarılarını tutar (TP = 2). GPU 2 ve GPU 3 aynısını K3 ve K4 için yapar. Aktivasyonlar aşama 1'den aşama 2'ye geçer (PP = 2). Alt satır aynı düzenin ikinci kopyasıdır ve verinin diğer yarısını işler (DP = 2). Dikey oklar, karşılık gelen GPU'ların gradyanlarını all-reduce ile eşlediğini gösterir: GPU 0, GPU 4 ile; GPU 1, GPU 5 ile.

Yerleşim rastgele değildir. Narayanan ve arkadaşlarının makalesi, en çok konuşan tensör paralelliğinin bir sunucunun içinde tutulmasını önerir: 8 GPU'lu sunucularda en fazla 8. Ardışık düzen paralelliği sunucular arasına yayılır, çünkü yalnızca komşu aşamalar arasında veri taşır. Veri paralelliği en dış katmandadır, çünkü adım başına yalnızca bir kez gradyan eşler.

### Llama 3 405B: 4D paralellik

Uzun bağlamlı eğitim, dördüncü bir boyutu ekledi. Meta, Temmuz 2024'te yayımladığı Llama 3 raporunda 405B parametreli modeli eğitmek için tensör (TP), bağlam (CP), ardışık düzen (PP) ve veri paralelliğini (DP) birlikte kullandı ve buna **4D paralellik** adını verdi. Rapordaki veri paralelliği, model durumlarını da paylaştıran FSDP biçimindedir. Rapor boyutların sırasını [TP, CP, PP, DP] olarak verir: en içteki boyut en çok bant genişliği isteyen, en dıştaki ise ağ gecikmesine en dayanıklı olandır. Model en fazla 16 bin H100 GPU ile eğitildi.

Raporun yapılandırma tablosundan üç satır:

| GPU | TP | CP | PP | DP | Dizi uzunluğu | Donanım verimliliği (BF16 MFU) |
| --- | --- | --- | --- | --- | --- | --- |
| 8.192 | 8 | 1 | 16 | 64 | 8.192 | %43 |
| 16.384 | 8 | 1 | 16 | 128 | 8.192 | %41 |
| 16.384 | 8 | 16 | 16 | 8 | 131.072 | %38 |

Her satırda çarpımın GPU sayısını verdiğini kontrol edebilirsiniz: 8 × 1 × 16 × 64 = 8.192. Son satır, bağlam uzunluğunu 131.072 token'a (128K) çıkarmak için CP'yi 16'ya yükseltip DP'yi 8'e indiriyor; GPU sayısı aynı kalıyor. MFU (**model FLOPs utilization**), GPU'ların kuramsal en yüksek hızının yüzde kaçının gerçekten modelin hesaplarına harcandığını gösterir. Kalan pay iletişime, beklemeye ve modelin asıl hesapları dışındaki işlere gider.

::: tip Akılda tutun
Büyük eğitimlerde paralellik türleri iç içe kullanılır ve GPU sayısı derecelerin çarpımıdır (TP × CP × PP × DP). En çok konuşan tür en hızlı bağlantıya, yani sunucunun içine; en az konuşan tür en dışa yerleştirilir.
:::

## Sık yapılan hatalar

::: warning Daha çok GPU her zaman daha hızlı değildir
GPU sayısını iki katına çıkarmak süreyi yarıya indirmez. Her yeni GPU iletişim yükünü artırır ve bazı GPU'ların başkalarını beklemesine yol açar. Megatron-LM makalesi (2019), 512 GPU ile tek GPU'ya göre %76 ölçekleme verimliliği bildirir. Yani ideal hızlanmanın yaklaşık dörtte biri iletişime ve beklemeye gider. Bir eğitimi planlarken GPU sayısıyla değil, GPU başına ölçülen gerçek verimle (MFU gibi) hesap yapın.
:::

::: warning Aktivasyonları unutmak
Bellek hesabını yalnızca "parametre × 16 bayt" ile yapıp duran ekipler, ilk eğitim adımında bellek yetersizliği (**out of memory**) hatasıyla karşılaşır. Aktivasyonlar batch büyüklüğü ve bağlam uzunluğuyla büyür. Modelin token'lar arasındaki ilişkileri hesaplayan dikkat (**attention**) kısmının ara sonuçlarını olduğu gibi saklayan klasik uygulamalarda bu kısmın belleği dizi uzunluğunun karesiyle artar: bağlamı iki katına çıkarmak o kısmı dört katına çıkarır. Aktivasyonları azaltmanın yolları [Gradyan kontrol noktaları](./gradient-checkpointing), [Dizi paralelliği](./sequence-parallelism) ve [Bağlam paralelliği](./context-parallelism) konularında.
:::

::: warning Tek bir GPU bütün eğitimi durdurabilir
Binlerce GPU'lu bir eğitimde GPU'lar her adımda birbirini bekler. Bir GPU arızalanırsa ya da yavaşlarsa bütün eğitim durur. Bu yüzden büyük eğitimler düzenli aralıklarla kontrol noktası (**checkpoint**) kaydeder ve arızadan sonra son kayıttan devam eder. Ayrıntılar [Eğitim kontrol noktaları](./training-checkpoints) konusunda.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Dağıtık eğitim | distributed training | Bir modelin eğitimini çok sayıda GPU'ya bölerek yapmak. |
| Eğitim adımı | training step | İleri geçiş, kayıp, geri geçiş ve güncellemeden oluşan bir tur. |
| İleri geçiş | forward pass | Modelin girdiden tahmin üretmesi. |
| Geri geçiş | backward pass | Her parametrenin gradyanının hesaplanması. |
| Gradyan | gradient | Bir parametre değişince kaybın nasıl değişeceğini söyleyen sayı. |
| Aktivasyon | activation | İleri geçişin geri geçiş için sakladığı ara sonuçlar. |
| Optimize edici | optimizer | Gradyanlara bakarak parametreleri güncelleyen kural (örneğin Adam). |
| Karma hassasiyet | mixed precision | Hesapta 16 bitlik, saklamada 32 bitlik sayıları birlikte kullanmak. |
| Düğüm | node | Genellikle 8 GPU içeren tek bir sunucu. |
| Toplu iletişim işlemi | collective operation | All-reduce, all-gather gibi birçok GPU'nun birlikte yaptığı veri alışverişi. |
| All-reduce | all-reduce | Bütün GPU'ların verilerini toplayıp sonucu herkese veren işlem. |
| All-gather | all-gather | Parçaları birleştirip tam veriyi herkese veren işlem. |
| Reduce-scatter | reduce-scatter | Verileri toplayıp sonucun parçalarını GPU'lara dağıtan işlem. |
| 3D / 4D paralellik | 3D / 4D parallelism | Üç ya da dört paralellik türünün birlikte kullanılması. |
| MFU | model FLOPs utilization | GPU'nun kuramsal hızının modelin hesaplarına harcanan payı. |

## Özet

::: tip Özet
- Bir eğitim adımı dört parçadır: ileri geçiş, kayıp, geri geçiş ve güncelleme. İleri geçiş aktivasyonları, geri geçiş gradyanları, güncelleme optimize edici durumunu bellekte bırakır.
- Karma hassasiyetli Adam ile her parametre 16 bayt tutar. 70B bir model için bu, aktivasyonlar hariç 1120 GB'tır; 80 GB'lık bir GPU'nun 14 katı.
- 6 × N × D hesabına göre 70B bir modeli 15 trilyon token ile eğitmek, örnek bir GPU hızıyla tek GPU'da yaklaşık 500 yıl sürer.
- GPU'lar NCCL gibi kütüphanelerle all-reduce, all-gather, reduce-scatter ve noktadan noktaya gönderimle haberleşir. Reduce-scatter ve ardından all-gather, bir all-reduce'a eşittir.
- Veri paralelliği örnekleri, ardışık düzen paralelliği katmanları, tensör paralelliği katman içindeki matrisleri, dizi ve bağlam paralelliği token'ları böler.
- Büyük eğitimler bu türleri iç içe kullanır. Llama 3 405B, [TP, CP, PP, DP] sırasıyla 4D paralellik ve en fazla 16 bin H100 GPU ile eğitildi.
:::

## Kaynaklar

- [Narayanan ve diğerleri (2021): Efficient Large-Scale Language Model Training on GPU Clusters Using Megatron-LM](https://arxiv.org/abs/2104.04473)
- [Llama Team, Meta (2024): The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)
- [Rajbhandari ve diğerleri (2019): ZeRO: Memory Optimizations Toward Training Trillion Parameter Models](https://arxiv.org/abs/1910.02054)
- [NVIDIA NCCL belgeleri: Collective Operations](https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/usage/collectives.html)
- [Shoeybi ve diğerleri (2019): Megatron-LM](https://arxiv.org/abs/1909.08053)
- [NVIDIA: H100 Tensor Core GPU](https://www.nvidia.com/en-us/data-center/h100/)
