---
title: DeepSeek mimarisi (DeepSeek Architecture)
description: DeepSeek model ailesi (V2, V3, R1, V3.2, V4), KV önbelleğini küçülten çok başlı gizli dikkat (MLA), ince taneli ve ortak uzmanlı DeepSeekMoE, yardımcı kayıp kullanmadan yük dengeleme, çoklu token tahmini, FP8 eğitim, raporlanan eğitim maliyetinin neyi kapsayıp neyi kapsamadığı ve Python ile KV önbelleği ve sapma ile dengeleme hesapları.
---

# DeepSeek mimarisi (DeepSeek Architecture)

Çinli yapay zeka şirketi DeepSeek, 2024 ve 2025'te yayımladığı açık ağırlıklı modellerle büyük dil modellerinin daha az kaynakla eğitilip çalıştırılabileceğini gösterdi. Şirketin modelleri birkaç fikir üzerine kurulu: dikkat parçasının belleğini küçülten çok başlı gizli dikkat (**MLA**), çok sayıda küçük uzmandan oluşan bir uzman karışımı (**DeepSeekMoE**), ceza terimi kullanmadan yük dengeleme ve 8 bitlik sayılarla eğitim. Bu sayfada bu fikirleri teknik raporlara dayanarak tek tek açacak, iki tanesini Python ile hesaplayacak ve çok konuşulan "6 milyon dolarlık model" sayısının gerçekte neyi ölçtüğünü göreceksiniz.

::: info Bu konuda
- DeepSeek model ailesi: V2, V3, R1, V3.2 ve V4
- KV önbelleği nedir ve neden sorun olur?
- Çok başlı gizli dikkat (MLA) ve Python ile önbellek hesabı
- DeepSeekMoE: ince taneli uzmanlar ve ortak uzman
- Yardımcı kayıp kullanmadan yük dengeleme ve Python simülasyonu
- Çoklu token tahmini (MTP) ve FP8 eğitim
- Raporlanan eğitim maliyeti: neyi kapsar, neyi kapsamaz?
- DeepSeek-R1, V3.2 ve V4
:::

## Model ailesi

DeepSeek'in büyük sürümleri tek bir çizgide ilerler. Her sürüm bir öncekinin mimarisini korur ve üzerine bir şey ekler.

<LlmDeepseekTimelineDiagram />

| Sürüm | Yayın | Toplam / etkin parametre | Bağlam | Öne çıkan yenilik |
| --- | --- | --- | --- | --- |
| DeepSeek-V2 | Mayıs 2024 | 236B / 21B | 128K | MLA ve DeepSeekMoE |
| DeepSeek-V3 | Aralık 2024 | 671B / 37B | 128K | Yardımcı kayıpsız denge, MTP, FP8 eğitim |
| DeepSeek-R1 | Ocak 2025 | 671B / 37B | 128K | V3-Base üzerinde pekiştirmeli öğrenmeyle akıl yürütme |
| DeepSeek-V3.2 | Aralık 2025 | V3 ile aynı yapı | 128K | DeepSeek seyrek dikkati (DSA) |
| DeepSeek-V4-Pro / Flash | Nisan 2026 (önizleme) | 1,6T / 49B ve 284B / 13B | 1M | Sıkıştırılmış hibrit dikkat, FP4 uzmanlar |

Tablodaki "B" milyar, "T" trilyon demektir. "671B / 37B" ifadesi, modelde 671 milyar parametre bulunduğunu ama her token için bunların yalnızca 37 milyarının çalıştığını söyler. Bu farkın nedeni uzman karışımıdır ([Seyrek ve yoğun modeller](./sparse-and-dense-models)). Bağlam sütunu, modelin bir seferde dikkate alabileceği en fazla token sayısıdır. 128K token kabaca 100 bin İngilizce kelime, yani orta kalınlıkta bir roman demektir; Türkçede aynı token sayısı daha az kelimeye karşılık gelir. Ayrıntısı [Bağlam uzunluğu](./context-length) konusunda.

Sayfanın büyük kısmı DeepSeek-V3'e odaklanıyor, çünkü R1 ve V3.2 aynı temel mimariyi kullanıyor ve en ayrıntılı teknik rapor V3'e ait.

## Önce: KV önbelleği nedir?

MLA'yı anlamak için önce dikkat (**attention**) parçasını ve onun belleğini tanımamız gerekiyor. Dikkat, her token'ın kendinden önceki token'lara bakıp onlardan bilgi toplamasını sağlar. "Ali topu attı, o da yakaladı" cümlesinde "o" token'ı, kimi kastettiğini anlamak için önceki token'lara bakar. Bunun için her token iki vektör üretir:

- **Anahtar** (**key**, K): "Ben neyle ilgiliyim?" sorusunun cevabı. Bir kütüphanedeki kitabın sırtındaki etiket gibi.
- **Değer** (**value**, V): "Bana bakan alacağı bilgi bu." Kitabın içeriği gibi.

Model metni token token üretir. Her yeni token, önceki bütün token'ların anahtar ve değerlerine bakar. Bunları her adımda yeniden hesaplamamak için bellekte saklar. Bu saklama alanına **KV önbelleği** (**KV cache**) denir. Ayrıntısı [Özbağlanımlı modelleme](./autoregressive-modeling) konusunda.

Sorun şudur: KV önbelleği token sayısıyla, katman sayısıyla ve dikkat başlığı sayısıyla doğru orantılı büyür. Uzun bir bağlamda modelin kendi ağırlıklarından bile fazla yer tutabilir. Dikkat başlıkları ve önbelleği küçültmenin eski yolları (MQA, GQA) [Dikkat başlıkları](./attention-heads) konusunda anlatılıyor.

## Çok başlı gizli dikkat (MLA)

DeepSeek-V2 ile gelen çok başlı gizli dikkat (**multi-head latent attention**, kısaca **MLA**), KV önbelleğini başka bir yoldan küçültür. Her başlığın anahtar ve değerlerini ayrı ayrı saklamak yerine, hepsi birlikte kısa bir **gizli vektöre** (**latent vector**) sıkıştırılır ve önbelleğe yalnızca bu vektör yazılır. Gerektiğinde anahtar ve değerler bu kısa vektörden geri açılır.

Bir benzetme: Bir arşivde her belgenin 128 farklı dilde kopyasını saklamak yerine yalnızca kısa bir özetini saklıyorsunuz ve bir dile ihtiyaç duyduğunuzda özeti o dile çeviriyorsunuz. Çeviri işi biraz hesap gerektirir, ama raf alanından büyük tasarruf edersiniz.

DeepSeek-V3'te sayılar şöyledir: 128 dikkat başlığı var, her başlığın boyutu 128. Anahtar ve değerler birlikte 512 boyutlu bir gizli vektöre sıkıştırılır. Buna ek olarak, kelimelerin cümledeki sırası bilgisini taşıyan konum kodlaması (RoPE) sıkıştırmayla uyumlu olmadığı için, konum bilgisi 64 sayılık ayrı bir parçada saklanır. Böylece token ve katman başına önbelleğe yalnızca 512 + 64 = 576 sayı yazılır. DeepSeek-V2 raporu bir püf noktasını da anlatır: çıkarım sırasında anahtar ve değerleri açan matrisler, sorgu ve çıktı matrislerinin içine katılabilir. Böylece anahtar ve değerlerin tam hali hiç oluşturulmadan hesap yapılabilir.

Rapora göre bu yaklaşım, önbellek açısından yalnızca 2,25 gruplu bir GQA'ya denk gelir; yani çok küçük bir önbellek kullanır. DeepSeek-V2 raporu, önceki yoğun modelleri DeepSeek 67B'ye göre KV önbelleğinin yüzde 93,3 küçüldüğünü ve en yüksek üretim hızının 5,76 katına çıktığını bildirir.

### Python ile önbellek hesabı

Bu sayıların ne anlama geldiğini görmek için DeepSeek-V3'ün boyutlarıyla bir hesap yapalım. Üç yöntemi karşılaştıracağız:

- **MHA:** Her başlık kendi anahtar ve değerini saklar (128 başlık × 128 boyut × 2). DeepSeek-V3 böyle çalışmaz; karşılaştırma için varsayılmış bir durumdur.
- **GQA (8 grup):** Başlıklar 8 grupta anahtar ve değer paylaşır. Bu da karşılaştırma için varsayılmıştır.
- **MLA:** DeepSeek-V3'ün gerçek yöntemi, 512 + 64 sayı.

Her sayı BF16 biçiminde 2 bayt tutar. 61 katman ve 128K (131.072) token için toplam önbelleği hesaplıyoruz. Sonuçlar yalnızca bir istek, yani tek bir konuşma içindir.

```python
katman = 61
baslik = 128
baslik_boyutu = 128
gizli_vektor = 512        # MLA'nın sıkıştırılmış K/V vektörü
konum_boyutu = 64         # konum bilgisi için ayrı parça
bayt = 2                  # BF16
token = 128 * 1024


def gb(sayi):
    return round(sayi / 1e9, 1)


yontemler = {
    "MHA (her başlık kendi K ve V'si)": 2 * baslik * baslik_boyutu,
    "GQA (8 grup)": 2 * 8 * baslik_boyutu,
    "MLA (sıkıştırılmış vektör)": gizli_vektor + konum_boyutu,
}

for ad, eleman in yontemler.items():
    token_basina = eleman * katman * bayt          # bütün katmanlar, bayt cinsinden
    print(ad)
    print("  katman başına eleman:", eleman)
    print("  token başına (KB):", round(token_basina / 1024, 1))
    print("  128K token için (GB):", gb(token_basina * token))
```

Çıktı:

```text
MHA (her başlık kendi K ve V'si)
  katman başına eleman: 32768
  token başına (KB): 3904.0
  128K token için (GB): 524.0
GQA (8 grup)
  katman başına eleman: 2048
  token başına (KB): 244.0
  128K token için (GB): 32.7
MLA (sıkıştırılmış vektör)
  katman başına eleman: 576
  token başına (KB): 68.6
  128K token için (GB): 9.2
```

Ne oldu?

- MHA'da her token, her katmanda 32.768 sayı saklatırdı. 61 katmanla bu, token başına yaklaşık 3,8 MB eder. 128K token'lık tek bir konuşma 524 GB önbellek isterdi; bu, birkaç büyük GPU'nun belleğini tek başına doldurur.
- 8 gruplu GQA bunu 16 kat küçültür: 32,7 GB.
- MLA token ve katman başına yalnızca 576 sayı saklar. 128K token için 9,2 GB yeter. MHA'ya göre 57 kat, 8 gruplu GQA'ya göre 3,5 kat daha az.
- Önbellek küçüldükçe aynı GPU'da daha uzun bağlamlar ya da aynı anda daha çok kullanıcı işlenebilir.

::: tip Akılda tutun
MLA, anahtar ve değerleri kısa bir gizli vektöre sıkıştırıp önbelleğe yalnızca bu vektörü yazar. DeepSeek-V3'te token ve katman başına 576 sayı saklanır; bu, uzun bağlamları ucuzlatır.
:::

## DeepSeekMoE: çok sayıda küçük uzman

DeepSeek modellerinin ileri beslemeli kısmı bir uzman karışımıdır (**MoE**). Genel fikir [Uzman karışımı](./mixture-of-experts) konusunda, yönlendirici ve uzmanların ayrıntısı [Uzman ve yönlendirici ağlar](./expert-and-router-networks) konusunda anlatılıyor. DeepSeekMoE, Ocak 2024'te ayrı bir makaleyle tanıtıldı ve iki fikir ekledi:

- **İnce taneli uzmanlar.** Birkaç büyük uzman yerine çok sayıda küçük uzman kullanılır ve her token'a daha fazla uzman seçilir. Aynı işlem bütçesiyle uzmanlar çok daha fazla farklı biçimde bir araya gelebilir.
- **Ortak uzmanlar.** Bazı uzmanlar yönlendiriciye sorulmadan her token'da çalışır. Herkesin ihtiyaç duyduğu genel bilgiyi bunlar taşır, böylece yönlendirilen uzmanlar aynı genel bilgiyi tekrar tekrar öğrenmez.

Bu yapının sayıları sürümden sürüme büyüdü:

| | DeepSeek-V2 | DeepSeek-V3 |
| --- | --- | --- |
| Katman sayısı | 60 | 61 |
| Gizli boyut | 5120 | 7168 |
| Yoğun FFN'li ilk katmanlar | 1 | 3 |
| Ortak uzman (katman başına) | 2 | 1 |
| Yönlendirilen uzman (katman başına) | 160 | 256 |
| Token başına seçilen | 6 | 8 |
| Uzman ara boyutu | 1536 | 2048 |

<LlmDeepseekV3BlockDiagram />

DeepSeek-V3'ün yönlendiricisinde iki ayrıntı daha var. Birincisi, uzman puanları softmax yerine sigmoid fonksiyonuyla hesaplanır; rapor bunun V2'den biraz farklı olduğunu belirtir. Seçilen uzmanların puanları daha sonra toplamları 1 olacak şekilde normalize edilir. İkincisi, uzmanlar birçok sunucuya dağıtıldığı için her token en fazla 4 sunucudaki uzmanlara gönderilir. Bu kısıt, sunucular arası ağ trafiğini sınırlamak içindir.

::: tip Akılda tutun
DeepSeekMoE = çok sayıda küçük uzman + her token'da çalışan ortak uzman. DeepSeek-V3'te bir token, 256 yönlendirilen uzmandan 8'ini ve 1 ortak uzmanı kullanır; bu yüzden 671B'lik modelin yalnızca 37B'si çalışır.
:::

## Yardımcı kayıp kullanmadan yük dengeleme

MoE modellerinde yönlendirici birkaç uzmanı kayırma eğilimindedir. Klasik çözüm, eğitimin hata ölçüsüne (kaybına) uzmanlar dengesiz kullanıldıkça büyüyen bir ceza eklemektir. DeepSeek-V2 bu yolu izledi ve üç ayrı dengeleme kaybı kullandı. Ama bu cezalar modelin asıl görevi olan iyi tahmin yapmayla yarışır; büyük tutulursa kaliteyi düşürür.

DeepSeek-V3 başka bir yol seçti: **yardımcı kayıpsız yük dengeleme** (**auxiliary-loss-free load balancing**). Yöntem şöyle işler:

1. Her uzmanın bir **sapma** (**bias**) değeri vardır, başlangıçta 0.
2. Yönlendirici hangi uzmanların seçileceğine karar verirken her uzmanın puanına sapmasını ekler.
3. Uzman çıktılarının ağırlığı ise sapmasız, asıl puandan hesaplanır. Sapma yalnızca seçimi etkiler.
4. Her eğitim adımından sonra, ortalamadan fazla token alan uzmanın sapması γ kadar azaltılır, az alanınki γ kadar artırılır.

Bir trafik polisine benzetebilirsiniz: polis arabaların nereye gitmek istediğini değiştirmez, ama tıkanan yola giden şeridi biraz daraltıp boş yola gideni biraz açar. Raporda γ, ilk 14,3 trilyon token boyunca 0,001, kalan 500 milyar token'da 0'dır. Rapor, tek bir metin dizisi içinde aşırı dengesizliği önlemek için yalnızca çok küçük katsayılı (α = 0,0001) bir dizi içi dengeleme kaybı da kullandığını belirtir.

### Python ile sapmalı dengeleme simülasyonu

Aşağıdaki program, eğilimli bir yönlendiriciyi sapmalarla dengelemeyi dener. 8 uzman var, her token 2 uzmana gidiyor, her adımda 400 token işleniyor. Ortalama yük uzman başına 400 × 2 / 8 = 100 token. U1'in doğal eğilimi en yüksek, U8'inki en düşük. Puanlar, V3'teki gibi sigmoid fonksiyonundan geçiriliyor. Sapmanın değişim hızı γ'yı, etkinin birkaç adımda görülmesi için gerçek değerden büyük (0,02) seçtik. Bütün sayılar örnek amaçlıdır.

```python
import math
import random

rng = random.Random(3)
uzman_sayisi = 8
k = 2
batch = 400                      # her adımda işlenen token sayısı
gamma = 0.02                     # sapmanın değişim hızı
egilimler = [1.5, 1.0, 0.5, 0.0, 0.0, -0.5, -1.0, -1.5]
sapmalar = [0.0] * uzman_sayisi


def sigmoid(x):
    return 1 / (1 + math.exp(-x))


def bir_adim():
    sayim = [0] * uzman_sayisi
    for _ in range(batch):
        yakinlik = [sigmoid(e + rng.gauss(0, 1)) for e in egilimler]
        secim_puani = [y + b for y, b in zip(yakinlik, sapmalar)]    # sapma yalnızca seçimde
        secilenler = sorted(range(uzman_sayisi), key=lambda i: secim_puani[i], reverse=True)[:k]
        for i in secilenler:
            sayim[i] += 1
    ortalama = batch * k / uzman_sayisi
    for i in range(uzman_sayisi):                                    # adım sonunda sapmayı ayarla
        if sayim[i] > ortalama:
            sapmalar[i] -= gamma
        elif sayim[i] < ortalama:
            sapmalar[i] += gamma
    return sayim


for adim in range(1, 61):
    sayim = bir_adim()
    if adim in (1, 10, 30, 60):
        print("adım", adim, "token:", sayim)

print("son sapmalar:", [round(b, 2) for b in sapmalar])
```

Çıktı:

```text
adım 1 token: [303, 209, 104, 77, 60, 32, 10, 5]
adım 10 token: [181, 86, 106, 116, 107, 99, 76, 29]
adım 30 token: [120, 105, 106, 89, 92, 96, 99, 93]
adım 60 token: [92, 105, 93, 94, 96, 90, 108, 122]
son sapmalar: [-0.22, -0.2, -0.1, -0.02, -0.0, 0.1, 0.22, 0.34]
```

Ne oldu?

- **Adım 1:** Sapmalar henüz 0. U1 tek başına 303 token aldı, U8 yalnızca 5. Dengesizlik büyük.
- **Adım 10:** Sapmalar birkaç kez ayarlandı. U1'in yükü 181'e indi, ama U8 hala 29'da.
- **Adım 30 ve 60:** Bütün uzmanlar 90 ile 122 arasında. Yük, ortalama olan 100'ün çevresinde salınıyor.
- **Son sapmalar:** Kayırılan U1'in sapması −0,22'ye düştü, geride kalan U8'inki +0,34'e çıktı. Sapmalar, eğilimleri tersine dengeleyecek biçimde kendiliğinden ayarlandı.
- Bu süreçte hiçbir ceza terimi kullanılmadı ve uzman çıktılarının ağırlıkları değişmedi. Yalnızca seçim kararları kaydırıldı.

Gerçek eğitimde γ çok daha küçüktür ve dengeleme milyonlarca adıma yayılır. Ama mekanizma aynıdır.

::: tip Akılda tutun
DeepSeek-V3, yükü dengelemek için kayba ceza eklemez. Her uzmanın seçim puanına bir sapma ekler ve bu sapmayı her adımda yüke göre biraz artırır ya da azaltır.
:::

## Çoklu token tahmini (MTP)

Bir LLM normalde her konumda yalnızca **bir sonraki** token'ı tahmin etmeyi öğrenir ([Sonraki token tahmini](./next-token-prediction)). DeepSeek-V3, eğitim sırasında buna ek bir görev ekler: **çoklu token tahmini** (**multi-token prediction**, kısaca **MTP**). Ana modelin üstüne küçük bir ek modül konur ve bu modül, bir sonraki token'dan **sonraki** token'ı da tahmin eder. V3'te tahmin derinliği 1'dir, yani her konumda fazladan bir token tahmin edilir.

Rapora göre amaç, eğitim sinyalini yoğunlaştırarak modelin başarımını artırmaktır: model her konumda iki adım ileriyi düşünmeye zorlanır. Model kullanılırken MTP modülü atılabilir; ana model tek başına çalışır. Ya da modül [spekülatif kod çözme](./speculative-decoding) için kullanılabilir: modül iki token önerir, ana model ikincisini kontrol eder. Rapor, ikinci token'ın kabul oranının konuya göre yüzde 85 ile 90 arasında olduğunu ve bunun saniyede üretilen token sayısını 1,8 katına çıkardığını bildirir.

## FP8 ile eğitim

Bilgisayarda her sayı belirli sayıda bitle saklanır. Daha çok bit daha hassas sayı, daha az bit daha az bellek ve daha hızlı işlem demektir. LLM eğitimi çoğu zaman 16 bitlik BF16 sayılarla yapılır. DeepSeek-V3 ise hesapların büyük kısmını **8 bitlik** FP8 sayılarla yapar. Rapor, bütün tensörlerde E4M3 adlı FP8 biçimini kullanır: 4 bit üs, 3 bit ondalık kısım.

8 bit çok az hassasiyet demektir. Rapor bunu üç önlemle telafi eder:

- **Küçük bloklarla ölçekleme.** Her tabloya tek bir ölçek çarpanı vermek yerine, ara sonuçlar 1 × 128'lik, ağırlıklar 128 × 128'lik bloklara bölünür ve her bloğa ayrı ölçek verilir. Böylece bir bloktaki aşırı büyük bir sayı, diğer blokların hassasiyetini bozmaz.
- **Ara toplamlarda yüksek hassasiyet.** Çarpımların toplamı her 128 elemanda bir, 32 bitlik sayılara aktarılır.
- **Hassas parçalar dokunulmadan kalır.** Gömme tablosu, çıktı katmanı, MoE yönlendiricisi, normalizasyon ve dikkat işlemleri asıl hassasiyetlerinde tutulur. Ana ağırlıklar ve gradyanlar (eğitimde parametrelerin hangi yöne değişeceğini gösteren sayılar) 32 bitte saklanır.

Rapora göre yaklaşık 1 trilyon token'lık denemelerde FP8 ile eğitilen modelin kaybı, BF16 ile eğitilene göre yüzde 0,25'ten az sapmıştır. Sayı hassasiyetinin genel mantığı [Karma hassasiyetli eğitim](./mixed-precision-training) konusunda.

## Eğitim altyapısı ve kararlılık

DeepSeek-V3, 14,8 trilyon token üzerinde, 2048 adet Nvidia H800 GPU'dan oluşan bir kümede ön eğitimden geçirildi. Rapor, her trilyon token için 180 bin H800 GPU saati harcandığını, bunun kümede yaklaşık 3,7 gün sürdüğünü bildirir. GPU'lar arasındaki iletişim yükünü gizlemek için DualPipe adlı bir ardışık düzen paralelliği algoritması geliştirildi; hesaplama ile iletişimi üst üste bindirir ([Ardışık düzen paralelliği](./pipeline-parallelism)).

Rapor, eğitim boyunca geri dönülemeyen ani kayıp sıçramaları yaşanmadığını ve hiçbir kontrol noktasına geri dönülmediğini belirtir ([Eğitim kararlılığı](./training-stability)). Ön eğitimden sonra bağlam penceresi, YaRN adlı yöntemle iki aşamada genişletildi: önce 4K'dan 32K'ya, sonra 32K'dan 128K'ya. Ardından denetimli ince ayar ve pekiştirmeli öğrenmeyle son eğitim yapıldı.

## Raporlanan eğitim maliyeti

DeepSeek-V3 raporundaki maliyet tablosu çok tartışıldı:

| Aşama | H800 GPU saati | Maliyet (saat başına 2 dolar varsayımıyla) |
| --- | --- | --- |
| Ön eğitim | 2.664.000 | 5,328 milyon dolar |
| Bağlam genişletme | 119.000 | 0,238 milyon dolar |
| Son eğitim | 5.000 | 0,01 milyon dolar |
| **Toplam** | **2.788.000** | **5,576 milyon dolar** |

Bu sayıyı doğru okumak için nasıl hesaplandığına bakın. Rapor, harcanan GPU saatlerini, bir H800 GPU'nun saatlik kirasının 2 dolar olduğu **varsayımıyla** çarpar. Ve açıkça şunu ekler: bu maliyetler yalnızca DeepSeek-V3'ün resmi eğitimini kapsar; mimariler, algoritmalar ve veriyle ilgili önceki araştırmaların ve deneme (**ablation**) çalışmalarının maliyetleri dahil değildir.

::: warning "Model 6 milyon dolara yapıldı" demek yanlıştır
5,576 milyon dolar, son eğitim koşusunun GPU saatlerinin varsayılan bir kira fiyatıyla çarpımıdır. Rapor, önceki araştırma ve deneme çalışmalarını açıkça dışarıda bırakır. Bir hesap biçimi olarak GPU satın alma ve işletme giderlerini, personeli, veri toplama ve hazırlamayı da içermez; bunlar raporda hiç sayılmaz. Bu sayı, farklı modellerin son eğitim koşularını karşılaştırmak için yararlıdır, ama bir şirketin bir modele harcadığı toplam parayı göstermez.
:::

Yine de sayı önemli bir şey söyler: 671B'lik bir modelin son eğitimi yaklaşık 2,8 milyon GPU saatiyle tamamlandı. Bunda MoE'nin token başına yalnızca 37B parametre çalıştırması, FP8 eğitim ve iletişim yükünü gizleyen paralellik teknikleri birlikte rol oynadı.

## DeepSeek-R1: aynı mimari, farklı eğitim

Ocak 2025'te yayımlanan DeepSeek-R1, yeni bir mimari değildir. V3 ile aynı 671B toplam ve 37B etkin parametreli yapıyı kullanır ve DeepSeek-V3-Base'ten, yani V3'ün talimat ayarı yapılmamış taban modelinden başlar. Farkı eğitim yöntemindedir. Model kartı iki modeli anlatır:

- **DeepSeek-R1-Zero:** Önce denetimli ince ayar yapılmadan, doğrudan büyük ölçekli pekiştirmeli öğrenmeyle (**reinforcement learning**, RL) eğitildi. Pekiştirmeli öğrenmede model, doğru cevaplar için ödül alarak davranışını değiştirir. R1-Zero güçlü akıl yürütme gösterdi, ama sonsuz tekrar, okunması zor çıktılar ve dil karışması gibi sorunlar yaşadı.
- **DeepSeek-R1:** Bu sorunları gidermek için pekiştirmeli öğrenmeden önce az miktarda "soğuk başlangıç" verisiyle eğitildi. Model kartına göre matematik, kod ve akıl yürütme görevlerinde OpenAI-o1 ile karşılaştırılabilir başarım gösterdi.

R1'in makalesi 2025'te *Nature* dergisinde (cilt 645) de yayımlandı. Akıl yürüten modellerin genel mantığı [Akıl yürüten modeller](./reasoning-models) konusunda.

R1 ile birlikte, R1'in ürettiği örneklerle eğitilmiş altı küçük yoğun model de yayımlandı. Bunlar DeepSeek mimarisini değil, temel aldıkları modelin mimarisini kullanır:

| Model | Temel aldığı model |
| --- | --- |
| DeepSeek-R1-Distill-Qwen-1.5B | Qwen2.5-Math-1.5B |
| DeepSeek-R1-Distill-Qwen-7B | Qwen2.5-Math-7B |
| DeepSeek-R1-Distill-Llama-8B | Llama-3.1-8B |
| DeepSeek-R1-Distill-Qwen-14B | Qwen2.5-14B |
| DeepSeek-R1-Distill-Qwen-32B | Qwen2.5-32B |
| DeepSeek-R1-Distill-Llama-70B | Llama-3.3-70B-Instruct |

::: danger Damıtılmış modellerin lisansı ana modelinkiyle aynı değildir
Model kartına göre DeepSeek-R1'in kodu ve ağırlıkları MIT lisanslıdır ve ticari kullanıma ve türev çalışmalara izin verir. Ama damıtılmış modeller, temel aldıkları modellerin lisanslarını taşır: Qwen tabanlılar Apache 2.0, Llama tabanlılar ise Llama lisanslarıyla gelir. "DeepSeek modeli" diye indirdiğiniz bir dosyayı bir üründe kullanmadan önce, o dosyanın kendi model kartındaki lisansı okuyun. Açık ağırlıklı model lisansları [Açık ağırlıklı modeller](./open-weight-models) konusunda.
:::

## Sonraki sürümler: V3.2 ve V4

### DeepSeek-V3.2 ve seyrek dikkat

Aralık 2025'te yayımlanan DeepSeek-V3.2'nin raporuna göre, V3.1-Terminus'a göre tek mimari değişiklik **DeepSeek seyrek dikkatidir** (**DeepSeek Sparse Attention**, DSA). Normal dikkatte her yeni token önceki bütün token'lara bakar; bağlam uzadıkça bu iş büyür. DSA'da hafif bir "indeksleyici" (**lightning indexer**) her token için önceki token'lara hızlıca puan verir ve dikkat yalnızca en yüksek puanlı k token'ın anahtar ve değerleri üzerinde hesaplanır. DSA, MLA'nın üzerine kurulur. Rapora göre bu, uzun bağlamlarda hesaplama karmaşıklığını önemli ölçüde azaltırken başarımı korur. Mimari, Eylül 2025'te deneysel olarak yayımlanan V3.2-Exp ile aynıdır. Raporda ayrıca yüksek hesaplamalı bir V3.2-Speciale sürümü yer alır; yazarlar bu sürümün 2025 Uluslararası Matematik Olimpiyatı ve Uluslararası Bilişim Olimpiyatı'nda altın madalya düzeyinde başarı gösterdiğini iddia eder.

### DeepSeek-V4

DeepSeek, 24 Nisan 2026'da V4 ailesinin önizlemesini yayımladı. Duyuruya ve model kartına göre:

- **İki model:** V4-Pro 1,6 trilyon toplam ve 49 milyar etkin parametreye, V4-Flash 284 milyar toplam ve 13 milyar etkin parametreye sahiptir. İkisi de MoE'dir.
- **Bağlam:** 1 milyon token. Duyuru, 1M'nin bütün resmi DeepSeek hizmetlerinde varsayılan olduğunu söyler. 1M token kabaca birkaç kalın romanın toplamıdır.
- **Dikkat:** Sıkıştırılmış seyrek dikkat (**Compressed Sparse Attention**, CSA) ile yoğun biçimde sıkıştırılmış dikkatin (**Heavily Compressed Attention**, HCA) bir karışımı. Model kartına göre 1M bağlamda V4-Pro, V3.2'nin token başına işleminin yüzde 27'sine ve KV önbelleğinin yüzde 10'una ihtiyaç duyar.
- **Diğer yenilikler:** Katmanlar arası bağlantıları güçlendiren mHC (**Manifold-Constrained Hyper-Connections**), daha hızlı ve kararlı eğitim için Muon optimize edicisi ve 32 trilyondan fazla token'lık ön eğitim.
- **Sayı biçimi:** V4-Pro'da uzman parametreleri 4 bitlik FP4, diğer parametrelerin çoğu FP8 olarak saklanır.
- **Lisans:** Model kartına göre kod ve ağırlıklar MIT lisanslıdır.

Duyuruya göre eski API model adları `deepseek-chat` ve `deepseek-reasoner`, 24 Temmuz 2026'dan sonra tamamen kullanımdan kalkacaktı; yerlerine `deepseek-v4-pro` ve `deepseek-v4-flash` geldi.

::: warning Yeni sürümlerin ayrıntılarını birincil kaynaktan doğrulayın
DeepSeek sürümleri hızlı çıkıyor ve haber sitelerindeki sayılar zaman zaman birbirini tutmuyor. Bu sayfadaki V4 bilgileri Kasım 2026 itibarıyla DeepSeek'in duyurusuna ve Hugging Face model kartına dayanıyor. Bir modeli kullanmadan önce parametre, bağlam ve lisans bilgisini modelin kendi kartından okuyun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| KV önbelleği | KV cache | Önceki token'ların anahtar ve değer vektörlerinin bellekte saklanması. |
| Çok başlı gizli dikkat | Multi-head latent attention (MLA) | Anahtar ve değerleri kısa bir gizli vektöre sıkıştırıp önbelleğe onu yazan dikkat. |
| Gizli vektör | Latent vector | Daha büyük bir bilginin sıkıştırılmış, kısa hali. |
| İnce taneli uzmanlar | Fine-grained experts | Çok sayıda küçük uzman kullanılması. |
| Ortak uzman | Shared expert | Her token'da yönlendirici sormadan çalışan uzman. |
| Yardımcı kayıpsız yük dengeleme | Auxiliary-loss-free load balancing | Kayba ceza eklemeden, seçim puanlarına sapma ekleyerek dengeleme. |
| Sapma | Bias | Yalnızca uzman seçiminde puana eklenen, yüke göre ayarlanan sayı. |
| Çoklu token tahmini | Multi-token prediction (MTP) | Eğitimde bir sonraki token'dan sonrakini de tahmin etme görevi. |
| FP8 | 8-bit floating point | Her sayıyı 8 bitle saklayan kayan noktalı sayı biçimi. |
| Deneme çalışması | Ablation | Bir parçanın etkisini ölçmek için onu çıkarıp ya da değiştirip yapılan deney. |
| Seyrek dikkat | Sparse attention | Her token'ın önceki token'ların yalnızca seçilmiş bir kısmına baktığı dikkat. |
| Damıtma | Distillation | Büyük bir modelin çıktılarıyla küçük bir modeli eğitme. |

## Özet

::: tip Özet
- DeepSeek ailesi V2 (Mayıs 2024, 236B/21B), V3 (Aralık 2024, 671B/37B), R1 (Ocak 2025, V3 mimarisi), V3.2 (Aralık 2025, DSA) ve V4 (Nisan 2026 önizleme, 1,6T/49B ve 284B/13B) olarak ilerledi.
- MLA, anahtar ve değerleri 512 boyutlu bir gizli vektöre sıkıştırır. DeepSeek-V3'te token ve katman başına önbelleğe 576 sayı yazılır; 128K token için yaklaşık 9 GB yeter.
- DeepSeekMoE çok sayıda küçük uzman ve her token'da çalışan ortak uzman kullanır. V3'te bir token, 256 yönlendirilen uzmandan 8'ini ve 1 ortak uzmanı kullanır.
- V3, yükü kayba ceza ekleyerek değil, seçim puanlarına yüke göre ayarlanan sapmalar ekleyerek dengeler.
- MTP eğitim sinyalini yoğunlaştırır ve spekülatif kod çözmeyle üretimi yaklaşık 1,8 kat hızlandırabilir. FP8 eğitim, hassas parçaları koruyarak hesapların çoğunu 8 bitle yapar.
- Raporlanan 5,576 milyon dolar, yalnızca son eğitim koşusunun GPU saati × 2 dolar varsayımıdır; önceki araştırmalar, denemeler, donanım ve personel dahil değildir.
- R1 aynı mimariye pekiştirmeli öğrenmeyle akıl yürütme kazandırır. Ana model MIT lisanslıdır, damıtılmış modeller kendi temel modellerinin lisansını taşır.
:::

## Kaynaklar

- [DeepSeek-AI (2024): DeepSeek-V2 Technical Report](https://arxiv.org/abs/2405.04434)
- [DeepSeek-AI (2024): DeepSeek-V3 Technical Report](https://arxiv.org/abs/2412.19437)
- [Hugging Face: DeepSeek-R1 model kartı](https://huggingface.co/deepseek-ai/DeepSeek-R1)
- [DeepSeek-AI (2025): DeepSeek-V3.2: Pushing the Frontier of Open Large Language Models](https://arxiv.org/abs/2512.02556)
- [DeepSeek: DeepSeek-V4 Preview Release (24 Nisan 2026)](https://api-docs.deepseek.com/news/news260424)
- [Hugging Face: DeepSeek-V4-Pro model kartı](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro)
