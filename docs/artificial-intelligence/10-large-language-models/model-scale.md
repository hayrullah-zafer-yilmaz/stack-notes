---
title: Model ölçeği (Model Scale)
description: Model ölçeğinin üç boyutu olan parametre sayısı, eğitim token'ı ve hesap; FLOP kavramı ve bilimsel gösterim, C ≈ 6·N·D formülünün nereden geldiği, GPT-3, Chinchilla ve Llama 3.1 405B için Python ile hesap, hesabı GPU gününe çevirmek, aynı bütçenin farklı paylaştırılması, çıkarım maliyeti, uzman karışımında toplam ve etkin parametre ile ölçeğin bedelleri.
---

# Model ölçeği (Model Scale)

Büyük dil modeli (**LLM**) adındaki "büyük" sözcüğü tek bir sayıyı değil, birlikte büyüyen üç sayıyı anlatır: modelin parametre sayısı, eğitimde gördüğü token sayısı ve eğitim için harcanan hesap. Bu sayfada bu üç boyutu tek tek tanıyacak, aralarındaki basit ama çok kullanışlı bağıntıyı (C ≈ 6·N·D) öğrenecek ve gerçek modellerin ölçeğini Python ile kendiniz hesaplayacaksınız.

::: info Bu konuda
- Ölçeğin üç boyutu: parametre (N), eğitim token'ı (D) ve hesap (C)
- FLOP nedir, 10²³ gibi sayılar nasıl okunur?
- C ≈ 6·N·D formülü: 6 sayısı nereden gelir?
- GPT-3, Chinchilla ve Llama 3.1 405B'nin hesap bütçesi
- Hesabı GPU gününe çevirmek
- Aynı bütçeyi farklı paylaştırmak ve çıkarım maliyeti
- Uzman karışımı modellerde ölçek ve test zamanı hesabı
:::

## Ölçeğin üç boyutu

Bir dil modelinin ölçeği konuşulurken üç sayı kullanılır. Bunlar, ölçekleme üzerine en çok atıf alan iki çalışmada (Kaplan ve ark. 2020, Hoffmann ve ark. 2022) da aynı harflerle gösterilir.

<LlmScaleTriadDiagram />

**N: Parametre sayısı.** Parametreler, modelin içindeki ayarlanabilir sayılardır. Eğitim, bu sayıları metni daha iyi tahmin edecek şekilde azar azar değiştirmektir. Bir müzik setindeki ses ayar düğmelerini düşünün: bir LLM'de bu düğmelerden milyarlarca vardır. "Llama 3 8B" adındaki "8B", 8 milyar (İngilizce *billion*) parametre demektir. Parametrelerin ayrıntısı [Model parametreleri](./model-parameters) konusundadır.

**D: Eğitim token'ı.** Modelin eğitim boyunca gördüğü token sayısıdır. Token, modelin metni böldüğü parçadır (bir kelime ya da kelimenin bir parçası). Ayrıntısı [Eğitim token'ları](./training-tokens) konusundadır.

**C: Hesap (compute).** Eğitim boyunca yapılan toplam aritmetik işlem sayısıdır. Birimi FLOP'tur.

### FLOP nedir?

Bilgisayarlar ondalıklı sayıları kayan noktalı sayı (**floating point**) adı verilen bir biçimde tutar. Bu tür iki sayıyla yapılan bir toplama ya da çarpma işlemine **FLOP** (*floating point operation*, kayan noktalı sayı işlemi) denir. Bir hesap makinesinde bir kez "×" ya da "+" tuşuna basmak bir FLOP'tur.

İki farklı şeyi karıştırmamak gerekir:

| Yazım | Anlamı | Örnek |
| --- | --- | --- |
| FLOP | Toplam işlem **sayısı** | "Eğitim 3,8 × 10²⁵ FLOP sürdü." |
| FLOPS ya da FLOP/s | Saniyedeki işlem sayısı, yani **hız** | "Bu GPU saniyede 400 trilyon işlem yapıyor." |

Bu sayılar o kadar büyüktür ki bilimsel gösterimle yazılır. 10²³, "1'in ardından 23 sıfır" demektir. 3,14 × 10²³ ise 314 ve ardından 21 sıfırdır. Python bu sayıları `3.14e+23` biçiminde yazar: `e+23`, "× 10²³" demektir.

::: tip Akılda tutun
Ölçek üç sayıyla anlatılır: N parametre (model ne kadar büyük), D token (ne kadar okudu), C FLOP (ne kadar hesap harcandı). FLOP bir miktardır, FLOP/s bir hızdır.
:::

## C ≈ 6·N·D: üç boyutu bağlayan formül

Bu üç sayı birbirinden bağımsız değildir. Kaplan ve arkadaşları (2020), eğitim hesabını şu basit formülle tahmin eder; Hoffmann ve arkadaşları (2022) da aynı yaklaşımı kullanır:

**C ≈ 6 · N · D**

Yani eğitim hesabı, yaklaşık olarak parametre sayısı ile token sayısının çarpımının altı katıdır. Formül şunu söyler: **her token için, her parametre başına yaklaşık 6 işlem.**

### 6 sayısı nereden gelir?

Bir dil modeli, girdisini katman katman işleyerek bir tahmin üretir. Bu işlemlerin büyük kısmı, girdideki sayıları parametrelerle çarpıp sonuçları toplamaktan oluşur. Çok sayıda sayıyı bu şekilde düzenli biçimde çarpıp toplamaya matris çarpımı (**matrix multiplication**) denir; ayrıntısı ilerideki bir bölümde, sinir ağları anlatılırken gelecek.

Eğitimin her adımı iki geçişten oluşur:

1. **İleri geçiş (forward pass):** Model token'ı alır ve bir tahmin üretir. Her parametre bu sırada bir kez çarpmada, bir kez toplamada kullanılır. Bu, parametre başına **2 işlem** eder. Kaplan ve arkadaşları ileri geçişin maliyetini token başına yaklaşık 2N işlem olarak verir.
2. **Geri geçiş (backward pass):** Model, tahmininin ne kadar yanlış olduğunu öğrenir ve bu hatanın hangi parametreden ne kadar kaynaklandığını geriye doğru hesaplar. Her parametrenin ne yöne ve ne kadar değişmesi gerektiğini gösteren bu değerlere gradyan (**gradient**) denir. Gradyanlar ilerideki bir bölümde ayrıntılı anlatılacak. Geri geçiş, ileri geçişin yaklaşık iki katı iş yapar: parametre başına **4 işlem**.

2 + 4 = 6. Her token için her parametre başına 6 işlem, toplamda 6·N·D.

<LlmSixFlopsDiagram />

Model eğitildikten sonra kullanılırken geri geçiş yoktur; model yalnızca tahmin üretir. Bu yüzden çıkarım (**inference**), yani eğitilmiş modeli çalıştırıp cevap ürettirmek, üretilen her token için yaklaşık **2·N** işlem tutar. (Buradaki "çıkarım", [Mantıksal akıl yürütme](../03-fundamentals/logical-reasoning) konusundaki mantıksal çıkarımdan farklıdır: "eğitilmiş modeli çalıştırmak" demektir.)

::: warning 6·N·D bir yaklaşık hesaptır
Formül, dikkat (**attention**) adı verilen ve metnin uzunluğuna bağlı olarak büyüyen işlemleri dışarıda bırakır. Dikkat, modelin bir token'ı işlerken önceki token'lardan hangilerine ne kadar "bakacağını" belirleyen mekanizmadır; ayrıntısı [Dikkat başlıkları](./attention-heads) konusundadır. Kaplan ve arkadaşları bu terimin, modelin genişliği bağlam uzunluğuna göre yeterince büyük olduğunda küçük kaldığını belirtir. Çok uzun bağlamlarla eğitimde gerçek hesap 6·N·D'den belirgin biçimde fazla olabilir. Formül bir büyüklük sırası verir, kesin bir fatura değil.
:::

::: tip Akılda tutun
Eğitim: token başına yaklaşık 6N işlem. Çıkarım: üretilen token başına yaklaşık 2N işlem. Toplam eğitim hesabı C ≈ 6·N·D.
:::

## Gerçek modellerin hesap bütçesi

Formülü üç tanınmış model üzerinde deneyelim. GPT-3 ve Llama 3.1 405B için raporlarda verilen değerleri de yanına yazacağız ki formülün ne kadar isabetli olduğunu görelim.

```python
def egitim_hesabi(parametre, token):
    return 6 * parametre * token

modeller = [
    ("GPT-3 175B", 175e9, 300e9, 3.14e23),
    ("Chinchilla 70B", 70e9, 1.4e12, None),
    ("Llama 3.1 405B", 405e9, 15.6e12, 3.8e25),
]

for ad, n, d, rapor in modeller:
    c = egitim_hesabi(n, d)
    satir = f"{ad:<15} C ≈ {c:.2e} FLOP"
    if rapor:
        satir += f"   (raporda: {rapor:.2e})"
    print(satir)
```

```text
GPT-3 175B      C ≈ 3.15e+23 FLOP   (raporda: 3.14e+23)
Chinchilla 70B  C ≈ 5.88e+23 FLOP
Llama 3.1 405B  C ≈ 3.79e+25 FLOP   (raporda: 3.80e+25)
```

`egitim_hesabi` fonksiyonu formülün kendisidir. `175e9` Python'da 175 × 10⁹, yani 175 milyardır. Her model için hesaplanan değer, raporda verilen değerle neredeyse aynı çıkıyor. Bu tesadüf değil: GPT-3 makalesi de kendi hesabını tam bu yöntemle yapmıştır (ekindeki tabloda parametre sayısını 174,6 milyar, token sayısını 300 milyar alır).

Sayıları yorumlayalım:

- GPT-3'ün (2020) eğitimi yaklaşık 3 × 10²³ işlem tuttu.
- Llama 3.1 405B'nin (2024) eğitimi yaklaşık 3,8 × 10²⁵ işlem tuttu. Bu, GPT-3'ün yaklaşık **120 katıdır**. Llama 3 raporu bu değerin Llama 2'nin en büyük sürümünden yaklaşık 50 kat fazla olduğunu da belirtir.

::: tip Akılda tutun
C ≈ 6·N·D, raporlardaki hesap değerlerini birkaç yüzde içinde tutturur. Bir modelin parametre ve token sayısını biliyorsanız, eğitim hesabını kafadan tahmin edebilirsiniz.
:::

## Hesabı zamana çevirmek

10²⁵ FLOP soyut bir sayıdır. Onu "kaç GPU ile kaç gün" sorusuna çevirmek için GPU'nun gerçekte saniyede kaç işlem yaptığını bilmek gerekir. GPU (*graphics processing unit*), başta grafik için tasarlanmış, aynı anda çok sayıda çarpma ve toplama yapabilen bir işlemcidir. Bugün LLM eğitiminin neredeyse tamamı GPU'larla ya da benzeri hızlandırıcılarla yapılır.

Llama 3 raporu, 405B modelin H100 GPU'larında eğitildiğini ve GPU başına gerçekte saniyede 380–430 trilyon işlem (TFLOPs) elde edildiğini bildirir. Bu, GPU'nun teorik tepe hızının yaklaşık %38–43'üdür. Bu orana model FLOP kullanımı (**model FLOPs utilization**, kısaca **MFU**) denir. Teorik hızın yarısından azının kullanılabilmesi normaldir: GPU'lar zamanlarının bir kısmını veri beklemek ve birbirleriyle haberleşmekle geçirir.

Aşağıdaki kod, saniyede 400 trilyon işlem varsayımıyla eğitimin kaç gün süreceğini hesaplıyor.

```python
SANIYE_PER_GUN = 24 * 3600

def egitim_suresi_gun(hesap_flop, gpu_sayisi, gpu_basina_flops):
    saniye = hesap_flop / (gpu_sayisi * gpu_basina_flops)
    return saniye / SANIYE_PER_GUN

hesap = 6 * 405e9 * 15.6e12
for gpu_sayisi in [1, 1_024, 16_384]:
    gun = egitim_suresi_gun(hesap, gpu_sayisi, 400e12)
    print(f"{gpu_sayisi:>6} GPU -> {gun:>12,.0f} gün")
```

```text
     1 GPU ->    1,096,875 gün
  1024 GPU ->        1,071 gün
 16384 GPU ->           67 gün
```

Toplam işlem sayısını, saniyede yapılabilen işlem sayısına bölünce saniye cinsinden süre çıkar; 86.400'e bölünce de gün. (`1_024` yazımındaki alt çizgi yalnızca okunabilirlik içindir; Python onu 1024 olarak okur. Çıktıdaki virgüller binlik ayracıdır.)

Tek bir GPU ile bu eğitim yaklaşık bir milyon gün, yani üç bin yıl sürerdi. Llama 3 405B, raporun belirttiği gibi 16 bine kadar GPU ile eğitildi. Bu durumda süre, hiçbir aksaklık olmasa iki aydan biraz uzundur.

::: warning Bu hesap ideal bir alt sınırdır
Gerçek eğitim kesintisiz akmaz. Llama 3 raporu, ön eğitimin 54 günlük bir döneminde 466 iş kesintisi yaşandığını, bunların 419'unun beklenmedik olduğunu ve beklenmedik kesintilerin yaklaşık %78'inin donanım sorunlarından kaynaklandığını bildirir. Ayrıca eğitim, farklı GPU sayıları ve ayarlarla yürütülen aşamalardan oluşur. Bu yüzden yukarıdaki hesap "en az ne kadar sürer?" sorusunun cevabıdır. Binlerce GPU'yu birlikte çalıştırmanın yolları [Dağıtık eğitim](./distributed-training) konusunda anlatılır.
:::

## Aynı bütçe, farklı paylaştırma

C ≈ 6·N·D formülü, sabit bir hesap bütçesinin iki farklı biçimde harcanabileceğini gösterir: büyük bir modeli az veriyle ya da küçük bir modeli çok veriyle eğitebilirsiniz. Çarpım aynı kaldıkça hesap da aynı kalır.

2021'de DeepMind'ın yayımladığı Gopher (280 milyar parametre, 300 milyar token) bütçesini kullanalım:

```python
def egitim_hesabi(parametre, token):
    return 6 * parametre * token

butce = egitim_hesabi(280e9, 300e9)
print(f"bütçe: {butce:.2e} FLOP")
for parametre in [280e9, 140e9, 70e9, 35e9]:
    token = butce / (6 * parametre)
    print(f"{parametre / 1e9:>4.0f}B parametre -> {token / 1e12:>5.2f}T token")
```

```text
bütçe: 5.04e+23 FLOP
 280B parametre ->  0.30T token
 140B parametre ->  0.60T token
  70B parametre ->  1.20T token
  35B parametre ->  2.40T token
```

Formülü D için çözünce D = C / (6·N) çıkar. Modeli yarıya indirdiğinizde aynı bütçeyle iki kat token görebilirsiniz.

Hangi satır en iyi modeli verir? Bu, ölçekleme araştırmasının ana sorusudur. 2022'de Hoffmann ve arkadaşları tam bu bütçeyle (kendi ayrıntılı sayımlarına göre yaklaşık 5,76 × 10²³ FLOP) 70 milyar parametreli **Chinchilla**'yı 1,4 trilyon token ile eğitti. Chinchilla, dört kat büyük Gopher'ı değerlendirilen görevlerin büyük çoğunluğunda geçti. Bunun neden böyle olduğu ve en iyi paylaştırmanın nasıl bulunduğu [Ölçekleme yasaları](./scaling-laws) konusunun konusudur.

::: tip Akılda tutun
Hesap bütçesi sabitse, parametre ile token birbirinin yerine geçer: biri yarıya inerse öbürü iki katına çıkabilir. "Büyük model" her zaman "iyi harcanmış bütçe" demek değildir.
:::

## Eğitim bir kez, çıkarım her gün

Eğitim hesabı bir kez ödenir. Çıkarım hesabı ise model her kullanıldığında, üretilen her token için yeniden ödenir. Model ne kadar büyükse her token o kadar pahalıdır.

Gopher ile Chinchilla'yı, eğitimden sonra toplam 10 trilyon token üretecekleri bir senaryoda karşılaştıralım. 10 trilyon yalnızca örnek için seçilmiş bir sayıdır.

```python
def egitim_hesabi(parametre, token):
    return 6 * parametre * token

def cikarim_hesabi(parametre, uretilen_token):
    return 2 * parametre * uretilen_token

uretilen = 10e12
for ad, n, d in [("Gopher 280B", 280e9, 300e9), ("Chinchilla 70B", 70e9, 1.4e12)]:
    egitim = egitim_hesabi(n, d)
    cikarim = cikarim_hesabi(n, uretilen)
    print(f"{ad:<15} eğitim {egitim:.1e}  çıkarım {cikarim:.1e}  toplam {egitim + cikarim:.1e}")
```

```text
Gopher 280B     eğitim 5.0e+23  çıkarım 5.6e+24  toplam 6.1e+24
Chinchilla 70B  eğitim 5.9e+23  çıkarım 1.4e+24  toplam 2.0e+24
```

Eğitim maliyetleri birbirine yakın. Ama çıkarım tarafında 280 milyarlık model, her token için 70 milyarlık modelin dört katı işlem yapıyor. Bu senaryoda çıkarım toplam maliyetin büyük kısmını oluşturuyor ve küçük model toplamda üç kat daha ucuza geliyor. Chinchilla makalesi de modelin dört kat küçük olmasının bellek ve çıkarım maliyetini düşürdüğünü vurgular.

Bu mantık, 2023'ten sonra küçük modellerin çok fazla veriyle "fazla eğitilmesinin" ana nedenidir. Llama 3 8B, 15 trilyon token ile, yani parametre başına 1.800'den fazla token ile eğitildi. Ayrıntısı [Eğitim token'ları](./training-tokens) konusundadır.

::: tip Akılda tutun
Bir modelin gerçek maliyeti = eğitim maliyeti + kullanıldığı sürece ödenen çıkarım maliyeti. Çok kullanılacak bir model için daha küçük ama daha uzun eğitilmiş bir model çoğu zaman daha ucuzdur.
:::

## Parametre sayısı her zaman ölçeği anlatmaz

Uzman karışımı (**MoE**, *mixture of experts*) modellerde parametrelerin yalnızca bir kısmı her token için çalışır. Model, her token için kendi içindeki birçok "uzman" alt ağdan birkaçını seçer; gerisi o token için hiç kullanılmaz. Ayrıntısı [Uzman karışımı](./mixture-of-experts) ve [Seyrek ve yoğun modeller](./sparse-and-dense-models) konularındadır.

Örneğin 2024'te yayımlanan DeepSeek-V3'ün toplam 671 milyar parametresi vardır, ama her token için bunların yalnızca 37 milyarı etkin olur. Böyle bir modelde:

- **Bellek** ihtiyacını toplam parametre sayısı (671 milyar) belirler, çünkü bütün uzmanların bellekte durması gerekir.
- **Hesap** ihtiyacını etkin parametre sayısı (37 milyar) belirler. 6·N·D formülünde N yerine etkin parametre sayısını kullanmak daha doğru bir tahmin verir.

DeepSeek-V3 raporu, 14,8 trilyon token'lık ön eğitimin 2,664 milyon H800 GPU saati sürdüğünü bildirir. Aynı token sayısında 671 milyarlık yoğun (her parametresi her token'da çalışan) bir model çok daha fazla hesap isterdi.

::: warning "671B, 405B'den büyüktür" demek yetmez
Parametre sayılarını karşılaştırırken modelin yoğun mu yoksa uzman karışımı mı olduğuna bakın. Uzman karışımı bir modelin toplam parametresi büyük görünür, ama token başına hesabı çok daha küçük bir yoğun modelinkine yakındır. Doğru karşılaştırma için hem toplam hem etkin parametre sayısını yan yana okuyun.
:::

## Dördüncü boyut: test zamanı hesabı

Uzun süre ölçek denince yalnızca eğitim tarafı düşünüldü. 2024'ten itibaren bir dördüncü eksen önem kazandı: modelin cevap verirken harcadığı hesap. Bazı modeller, son cevabı yazmadan önce uzun bir ara düşünme metni üretir. Bu metin daha fazla token, dolayısıyla daha fazla çıkarım hesabı demektir. OpenAI, Eylül 2024'te o1 modelini tanıtırken başarımın hem eğitimdeki hem de düşünmeye harcanan test zamanındaki hesapla düzenli biçimde arttığını bildirdi. Bu tür modeller [Akıl yürüten modeller](./reasoning-models) konusunda, test zamanı hesabının ölçeklenmesi de [Ölçekleme yasaları](./scaling-laws) konusunda anlatılır.

::: warning Ölçeğin bedeli yalnızca para değildir
Büyük eğitimler büyük miktarda enerji tüketir. 2023 tarihli LLaMA makalesi, 65 milyar parametreli modelin eğitiminin yaklaşık 1 milyon A100 GPU saati, 449 MWh enerji ve 173 ton CO₂ eşdeğeri salım gerektirdiğini tahmin eder. Bu değerler veri merkezinin konumuna ve enerji kaynağına göre değişir. Ölçeği büyütmeye karar verirken bu maliyetin de hesaba katılması [Sorumlu yapay zeka](../03-fundamentals/responsible-ai) ilkelerinin bir parçasıdır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Model ölçeği | Model scale | Parametre sayısı, eğitim token'ı ve hesabın birlikte anlattığı büyüklük. |
| Parametre | Parameter | Modelin eğitimde ayarlanan sayıları; sayısı N ile gösterilir. |
| Hesap | Compute | Eğitimde yapılan toplam işlem sayısı; C ile gösterilir. |
| FLOP | Floating point operation | Kayan noktalı iki sayıyla yapılan bir toplama ya da çarpma. |
| FLOP/s | FLOPS | Saniyedeki işlem sayısı; donanımın hızı. |
| İleri geçiş | Forward pass | Modelin girdiden tahmin ürettiği hesap; token başına yaklaşık 2N işlem. |
| Geri geçiş | Backward pass | Hatanın parametrelere göre gradyanlarının hesaplandığı adım; yaklaşık 4N işlem. |
| Gradyan | Gradient | Her parametrenin hatayı azaltmak için ne yöne ve ne kadar değişmesi gerektiğini gösteren değer. |
| Çıkarım | Inference | Eğitilmiş modeli çalıştırıp cevap üretmek. |
| Model FLOP kullanımı | Model FLOPs utilization (MFU) | Eğitimde elde edilen hızın donanımın teorik tepe hızına oranı. |
| Uzman karışımı | Mixture of experts (MoE) | Her token için parametrelerin yalnızca bir kısmını çalıştıran mimari. |
| Etkin parametre | Active parameters | Uzman karışımı bir modelde bir token için gerçekten çalışan parametreler. |
| Test zamanı hesabı | Test-time compute | Modelin cevap üretirken harcadığı hesap. |

## Özet

::: tip Özet
- Model ölçeği üç sayıyla anlatılır: N (parametre), D (eğitim token'ı) ve C (FLOP cinsinden eğitim hesabı).
- C ≈ 6·N·D: her token için her parametre başına yaklaşık 2 işlem ileri geçişte, 4 işlem geri geçişte yapılır. Çıkarım ise üretilen token başına yaklaşık 2N işlem tutar.
- Formül, GPT-3 (≈ 3,1 × 10²³) ve Llama 3.1 405B (≈ 3,8 × 10²⁵) için raporlardaki değerleri neredeyse tam verir.
- Hesap, GPU sayısı ve gerçek GPU hızıyla zamana çevrilir. Llama 3.1 405B'nin eğitimi 16 bin GPU ile bile en az iki ay sürecek büyüklüktedir.
- Sabit bir bütçede parametre ile token birbirinin yerine geçer. Çıkarım maliyeti hesaba katılınca küçük ama uzun eğitilmiş modeller çoğu zaman daha ekonomiktir.
- Uzman karışımı modellerde bellek toplam parametreye, hesap etkin parametreye bağlıdır.
- 2024'ten beri cevap anında harcanan hesap (test zamanı hesabı) ölçeğin yeni bir boyutu olarak görülür.
:::

## Kaynaklar

- [Kaplan ve ark. (2020): Scaling Laws for Neural Language Models (arXiv)](https://arxiv.org/abs/2001.08361)
- [Hoffmann ve ark. (2022): Training Compute-Optimal Large Language Models (arXiv)](https://arxiv.org/abs/2203.15556)
- [Brown ve ark. (2020): Language Models are Few-Shot Learners (GPT-3, arXiv)](https://arxiv.org/abs/2005.14165)
- [Llama Team, Meta (2024): The Llama 3 Herd of Models (arXiv)](https://arxiv.org/abs/2407.21783)
- [Touvron ve ark. (2023): LLaMA: Open and Efficient Foundation Language Models (arXiv)](https://arxiv.org/abs/2302.13971)
- [DeepSeek-AI (2024): DeepSeek-V3 Technical Report (arXiv)](https://arxiv.org/abs/2412.19437)
