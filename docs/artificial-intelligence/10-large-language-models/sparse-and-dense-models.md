---
title: Seyrek ve yoğun modeller (Sparse Activation and Dense Models)
description: Yoğun model ve seyrek etkinleşme kavramları, toplam ve etkin parametre farkı, Python ile Mixtral 8x7B ve DeepSeek-V3 için parametre, bellek ve işlem hesabı, bellek ile işlem arasındaki ödünleşim, eğitimdeki verim kazancı, karşılaştırma tuzakları, "seyrek" sözcüğünün diğer anlamları ve hangi durumda hangi modelin seçileceği.
---

# Seyrek ve yoğun modeller (Sparse Activation and Dense Models)

Bir model kartında "671B parametre, 37B etkin" gibi bir ifade gördüğünüzde iki farklı sayıyla karşı karşıyasınız demektir. Yoğun (**dense**) bir modelde bu iki sayı aynıdır: her token, modelin bütün parametrelerinden geçer. Seyrek etkinleşmeli (**sparse activation**) bir modelde ise her token parametrelerin yalnızca bir kısmını kullanır. Bu sayfada iki model türünü karşılaştıracak, Python ile gerçek modellerin toplam ve etkin parametrelerini hesaplayacak ve bu farkın bellek ile işlem maliyetine nasıl yansıdığını göreceksiniz.

::: info Bu konuda
- Yoğun model nedir, seyrek etkinleşme nedir?
- Toplam parametre ve etkin parametre
- Python ile Mixtral 8x7B ve DeepSeek-V3'ün parametre, bellek ve işlem hesabı
- Bellek ile işlem arasındaki ödünleşim
- Eğitimde seyrekliğin kazandırdıkları
- Seyrek ve yoğun modelleri karşılaştırırken düşülen tuzaklar
- "Seyrek" sözcüğünün diğer anlamları
- Hangi durumda hangi model?
:::

## Yoğun model: herkes her işte

Bir LLM, token'ları (metnin parçalarını) sayı listelerine, yani vektörlere çevirir ve bu vektörleri katman katman işler. Her katmanda vektörler, eğitimle ayarlanmış büyük sayı tablolarıyla çarpılır. Bu sayılara parametre ya da ağırlık denir. Ayrıntısı [Model parametreleri](./model-parameters) ve [Model katmanları](./model-layers) konularında.

Yoğun modelde bir token işlenirken **her** parametre kullanılır. "Merhaba" da, bir denklemin parçası da, bir kod satırı da aynı tabloların tamamından geçer. Llama 2 70B gibi modeller böyledir: 70 milyar parametrenin her biri, her token için bir çarpma ve bir toplama işlemine katılır.

Bunun iyi tarafı sadeliktir. Model bellekte ne kadar yer tutuyorsa her token'da o kadar iş yapar. Kötü tarafı, modeli büyütmenin tek yolunun her token'ın maliyetini de büyütmek olmasıdır. Parametre sayısını iki katına çıkarırsanız token başına işlem de iki katına çıkar.

## Seyrek etkinleşme: her token kendi yolundan

Seyrek etkinleşmeli bir modelde parametrelerin bir kısmı, her token için ayrı ayrı seçilir. Bugün bunun en yaygın biçimi [uzman karışımıdır](./mixture-of-experts) (**MoE**): katmanlardaki ileri beslemeli ağ birçok uzmana bölünür ve bir yönlendirici her token için bunlardan birkaçını seçer. Seçilmeyen uzmanlar o token için hiç çalışmaz.

<LlmSparseActivationGridDiagram />

Şekilde dört token ve sekiz parametre bloğu var. Yoğun modelde 32 hücrenin hepsi çalışıyor. Seyrek modelde her token yalnızca 2 bloğu kullanıyor, toplam 8 hücre. Dikkat edin: seyrek modelde de 8 bloğun hepsi bir token tarafından kullanılabilir. Fark, hiçbir token'ın hepsini birden kullanmamasıdır.

"Seyrek" sözcüğü buradan gelir: bir token için çalışan parametrelerin tablosunu çizseniz, tablonun çoğu boş, yani seyrek olurdu.

::: tip Akılda tutun
Yoğun modelde her token bütün parametreleri kullanır. Seyrek etkinleşmeli modelde her token parametrelerin yalnızca bir kısmını kullanır ve bu kısım token'dan token'a değişir.
:::

## Toplam ve etkin parametre

Seyrek modellerde iki sayı konuşulur:

- **Toplam parametre** (**total parameters**): Modelde bulunan bütün parametreler. Modelin dosya boyutunu ve belleğe yüklemek için gereken yeri bu sayı belirler.
- **Etkin parametre** (**active parameters**): Bir token işlenirken gerçekten kullanılan parametreler. Token başına işlem miktarını bu sayı belirler.

Birkaç gerçek model:

| Model | Toplam | Token başına etkin | Etkin oran |
| --- | --- | --- | --- |
| Llama 2 70B (yoğun) | 70B | 70B | %100 |
| Mixtral 8x7B | 47B | 13B | yaklaşık %28 |
| DeepSeek-V3 | 671B | 37B | yaklaşık %5,5 |

Burada B milyar demektir. "671B, 37B etkin" ifadesi şöyle okunur: model 671 milyar sayıdan oluşur, ama bir token üretilirken bunların yalnızca 37 milyarı hesaba katılır. DeepSeek'in Nisan 2026'da önizlemesini yayımladığı V4 ailesinde bu sayılar daha da büyüdü: V4-Pro'da 1,6 trilyon toplam ve 49 milyar etkin, V4-Flash'ta 284 milyar toplam ve 13 milyar etkin parametre ([DeepSeek mimarisi](./deepseek-architecture)).

::: warning Model adındaki sayıya güvenmeyin
"Mixtral 8x7B" adı 8 × 7 = 56 milyar parametre izlenimi verir. Gerçek toplam yaklaşık 47 milyardır, çünkü yalnızca ileri beslemeli ağlar sekiz kopyadır; dikkat katmanları ve sözlük tablosu bütün uzmanlarca paylaşılır. Bir modelin gerçek toplam ve etkin parametresini her zaman model kartından ya da teknik rapordan okuyun.
:::

## Python ile parametre, bellek ve işlem hesabı

Toplam ve etkin parametreyi, modelin ayar dosyasındaki sayılardan kendimiz hesaplayabiliriz. Aşağıdaki program bunu iki gerçek model için yapar. Kullandığı sayılar, modellerin Hugging Face'teki `config.json` dosyalarından alındı:

- **Mixtral 8x7B:** gizli boyut 4096, FFN ara boyutu 14336, 32 katman, katman başına 8 uzman, token başına 2 uzman, sözlük 32.000 token. Dikkat kısmında anahtar ve değerler için 8 başlık × 128 boyut kullanılır.
- **DeepSeek-V3:** gizli boyut 7168, 61 katman; ilk 3 katman yoğun (FFN ara boyutu 18432), kalan 58 katman MoE. Her MoE katmanında 256 yönlendirilen uzman ve 1 ortak uzman var, uzman ara boyutu 2048, token başına 8 uzman seçiliyor. Sözlük 129.280 token. Dikkat kısmı MLA adlı sıkıştırmalı bir yapı; matris boyutları da ayar dosyasından.

Program ayrıca iki kaba tahmin yapar:

- **Bellek:** Her parametre BF16 biçiminde 2 bayt tutar. Toplam parametre × 2 bayt, modelin ağırlıklarının bellekte kapladığı yerdir. Ayrıntısı [Model ağırlıkları](./model-weights) konusunda.
- **İşlem:** Bir parametre, bir token için yaklaşık bir çarpma ve bir toplama yapar. Bu yüzden token başına işlem ≈ 2 × etkin parametre FLOP'tur. FLOP, bir kayan noktalı sayı işlemidir (çarpma ya da toplama).

Hesapta normalizasyon katmanlarının küçük parametreleri ihmal edildi. Sonuçlar bu yüzden yaklaşıktır.

```python
def mixtral_parametreleri():
    gizli, ara, katman, sozluk = 4096, 14336, 32, 32000
    kv_boyutu = 8 * 128                          # anahtar/değer için 8 başlık × 128
    uzman = 3 * gizli * ara                      # bir uzman: üç matris
    dikkat = 2 * gizli * gizli + 2 * gizli * kv_boyutu
    yonlendirici = gizli * 8
    gomme_ve_cikti = 2 * sozluk * gizli          # giriş tablosu + çıkış katmanı
    toplam = katman * (8 * uzman + dikkat + yonlendirici) + gomme_ve_cikti
    etkin = katman * (2 * uzman + dikkat + yonlendirici) + gomme_ve_cikti
    return toplam, etkin


def deepseek_v3_parametreleri():
    gizli, katman, sozluk = 7168, 61, 129280
    yogun_katman, moe_katman = 3, 58
    uzman = 3 * gizli * 2048
    yogun_ffn = 3 * gizli * 18432
    dikkat = (gizli * 1536 + 1536 * 128 * 192    # sorguyu sıkıştır ve aç
              + gizli * 576 + 512 * 128 * 256    # anahtar/değeri sıkıştır ve aç
              + 128 * 128 * gizli)               # çıkış izdüşümü
    yonlendirici = gizli * 256
    gomme_ve_cikti = 2 * sozluk * gizli
    ortak = katman * dikkat + yogun_katman * yogun_ffn + gomme_ve_cikti
    toplam = ortak + moe_katman * (257 * uzman + yonlendirici)   # 256 + 1 ortak uzman
    etkin = ortak + moe_katman * (9 * uzman + yonlendirici)      # 8 seçilen + 1 ortak
    return toplam, etkin


def milyar(sayi):
    return round(sayi / 1e9, 1)


modeller = {
    "Mixtral 8x7B": mixtral_parametreleri(),
    "DeepSeek-V3": deepseek_v3_parametreleri(),
}

for ad, (toplam, etkin) in modeller.items():
    bellek_gb = toplam * 2 / 1e9                 # BF16: parametre başına 2 bayt
    flop = 2 * etkin                             # token başına yaklaşık işlem
    print(ad)
    print("  toplam parametre (milyar):", milyar(toplam))
    print("  etkin parametre (milyar):", milyar(etkin))
    print(f"  etkin oran: %{100 * etkin / toplam:.1f}")
    print("  BF16 ağırlık belleği (GB):", round(bellek_gb))
    print("  token başına işlem (milyar FLOP):", milyar(flop))
```

Çıktı:

```text
Mixtral 8x7B
  toplam parametre (milyar): 46.7
  etkin parametre (milyar): 12.9
  etkin oran: %27.6
  BF16 ağırlık belleği (GB): 93
  token başına işlem (milyar FLOP): 25.8
DeepSeek-V3
  toplam parametre (milyar): 671.0
  etkin parametre (milyar): 37.6
  etkin oran: %5.6
  BF16 ağırlık belleği (GB): 1342
  token başına işlem (milyar FLOP): 75.1
```

Ne oldu?

- **Mixtral** için 46,7 milyar toplam ve 12,9 milyar etkin parametre bulduk. Mixtral makalesindeki "47B'ye erişim, 13B etkin" ifadesiyle uyumlu.
- Toplamın büyük kısmı uzmanlardan geliyor: 32 katman × 8 uzman × 176 milyon ≈ 45 milyar. Dikkat katmanları yalnızca 1,3 milyar, sözlük tabloları 0,26 milyar tutuyor. Etkin hesapta uzmanların 8'i yerine 2'si sayıldığı için toplam dörtte bire yakın düşüyor.
- **DeepSeek-V3** için 671,0 milyar toplam bulduk; teknik rapordaki sayının aynısı. Etkin parametre 37,6 milyar çıktı; rapor 37 milyar diyor. Aradaki fark, yuvarlamadan ve ihmal ettiğimiz küçük parçalardan kaynaklanıyor.
- DeepSeek-V3'ün etkin oranı yalnızca yüzde 5,6. Bir token, 257 uzmanın 9'unu (8 seçilen + 1 ortak) kullanıyor. Model kartına göre Hugging Face'teki dosyaların toplamı 685 milyar parametredir: 671 milyarlık ana modele, eğitimde kullanılan 14 milyarlık çoklu token tahmini (MTP) modülü eklenmiştir. Hesabımız bu ek modülü içermiyor.
- Bellek sütunu toplam parametreye, işlem sütunu etkin parametreye bakıyor. DeepSeek-V3'ün ağırlıkları BF16'da yaklaşık 1,3 TB tutuyor, ama token başına işlemi yalnızca 75 milyar FLOP civarında. Ayar dosyasına göre ağırlıklar FP8 biçiminde (parametre başına 1 bayt) yayımlandığı için indirilen dosyalar bunun yaklaşık yarısıdır; yine de yüzlerce GB eder. Aynı işlemi yapan yoğun bir model yaklaşık 37–38 milyar parametreli olurdu ve BF16'da 75 GB civarında yer tutardı.

::: warning "2 × etkin parametre" kuralı yaklaşıktır
Token başına işlem ≈ 2 × parametre kuralı, uzun bağlamlarda eksik kalır. Dikkat parçası, yeni token'ı önceki bütün token'larla karşılaştırdığı için işi bağlam uzadıkça artar ve bu ek iş parametre sayısında görünmez. Kural, kısa ve orta uzunluktaki bağlamlar için kabaca doğrudur. Eğitim maliyeti için kullanılan benzer kural (yaklaşık 6 × parametre × token) [Model ölçeği](./model-scale) konusunda.
:::

::: tip Akılda tutun
Bellek ihtiyacını toplam parametre, token başına işlemi etkin parametre belirler. Yoğun modelde ikisi aynıdır; seyrek modelde aralarında kat kat fark olabilir.
:::

## Bellek ile işlem arasındaki ödünleşim

Seyrek bir model, iki farklı bütçeye iki farklı boy gösterir:

<LlmSparseDenseBudgetDiagram />

Mixtral 8x7B'yi düşünün. Bellek açısından 47B'lik bir yoğun model kadar yer tutar: BF16'da yaklaşık 93 GB. Bu, 80 GB belleği olan tek bir GPU'ya sığmaz. İşlem açısından ise 13B'lik bir yoğun modele yakındır. Hugging Face'in MoE yazısı bunu şöyle özetler: Mixtral'ı çalıştırmak için 47B'lik yoğun bir model kadar bellek gerekir, ama token başına işlem 12B civarındaki bir modelinkine benzer.

Bu ödünleşimden şu pratik sonuçlar çıkar:

- **Bellek bol, işlem pahalıysa** (örneğin çok sayıda GPU'lu bir veri merkezi): seyrek model kazançlıdır. Aynı GPU saatiyle daha çok token üretilir ya da daha büyük kapasiteli bir model sunulur.
- **Bellek kıtsa** (örneğin tek bir dizüstü bilgisayar ya da telefon): seyrek modelin işlem avantajı pek işe yaramaz, çünkü önce bütün uzmanları belleğe sığdırmanız gerekir. Bu durumda küçük ve yoğun bir model çoğu zaman daha uygundur ([Küçük dil modelleri](./small-language-models)).
- **Hız** ayrıca belleğin ne kadar hızlı okunduğuna bağlıdır. Tek bir kullanıcı için token üretirken GPU'nun asıl işi, kullanılacak ağırlıkları bellekten okumaktır. Seyrek modelde bir token yalnızca etkin ağırlıkları okutur, bu da tek kullanıcılı üretimi hızlandırabilir. Ama aynı anda birçok kullanıcıya hizmet verildiğinde farklı token'lar farklı uzmanlara gider ve pratikte uzmanların çoğu okunur. Kazancın ne kadar olduğu, donanıma ve yazılıma göre değişir.

::: warning Etkin parametre sayısına bakarak donanım seçmeyin
"13B etkin" bir model, 13B'lik yoğun bir modelin çalıştığı GPU'da çalışmaz. Bir modeli çalıştırmak için gereken bellek, toplam parametreden, sayı biçiminden (BF16, 8 bit, 4 bit) ve bağlam için ayrılan önbellekten hesaplanır. Etkin parametre yalnızca hızı ve işlem maliyetini tahmin etmeye yarar.
:::

## Eğitimde seyrekliğin kazandırdıkları

Seyrekliğin asıl ortaya çıkış nedeni eğitim verimidir. Birkaç yayımlanmış sonuç:

- **Switch Transformer (2021):** T5 tabanlı modellerle karşılaştırıldığında, aynı hesaplama kaynağıyla ön eğitimde 7 kata kadar hızlanma bildirildi.
- **GLaM (2021):** Google'ın 1,2 trilyon parametrelik MoE modeli, GPT-3'ten yaklaşık 7 kat büyüktü. Makaleye göre eğitimi GPT-3'ün eğitim enerjisinin yaklaşık üçte birini harcadı, çıkarım (modeli çalıştırma) için ise yaklaşık yarısı kadar işlem gerektirdi. 29 dil görevinde örneksiz ve tek örnekli başarımda GPT-3'ü geçtiği bildirildi.

Bu sonuçların ortak dersi şudur: sabit bir hesaplama bütçesinde, seyrek bir model aynı kaliteye yoğun bir modelden daha az işlemle ulaşabilir. Çünkü parametre sayısını, yani modelin bilgi saklama kapasitesini, token başına işlemi artırmadan büyütür. Modelin büyüklüğü, veri miktarı ve işlem arasındaki genel ilişkiler [Ölçekleme yasaları](./scaling-laws) konusunda.

## Karşılaştırma tuzakları

Seyrek ve yoğun modelleri yan yana koyarken hangi sayıyı karşılaştırdığınıza dikkat edin. Mixtral makalesi, Mixtral 8x7B'nin değerlendirilen bütün kıyaslama testlerinde Llama 2 70B ve GPT-3.5'i yakaladığını ya da geçtiğini bildirir. Bu, şöyle okunabilir:

- **İşlem açısından:** 13B etkin parametreyle 70B'lik yoğun bir modelin seviyesine ulaşmak büyük bir verimdir.
- **Bellek açısından:** Mixtral'ın toplam 47B parametresi, Llama 2 70B'nin 70B'sinden küçüktür ama 13B'lik bir modelinkinden çok büyüktür.

Hugging Face'in yazısı da uyarır: seyrek ve yoğun modellerin parametre sayıları doğrudan karşılaştırılamaz, çünkü iki sayı farklı şeyleri ölçer.

::: warning "Daha az etkin parametre" her zaman "daha ucuz" demek değildir
Bir seyrek modelin token başına işlemi düşüktür, ama onu sunmak için daha çok GPU belleği, uzmanları GPU'lara dağıtmak için ek iletişim ve daha karmaşık yazılım gerekir. Toplam maliyeti karşılaştırmak için yalnızca etkin parametreye değil, belleğe, kullanıcı sayısına ve donanıma birlikte bakın.
:::

## "Seyrek" sözcüğünün diğer anlamları

Yapay zeka metinlerinde "seyrek" sözcüğü başka anlamlarda da geçer. Karıştırmamak için üçünü ayıralım:

| Terim | Ne seyrek? | Örnek |
| --- | --- | --- |
| Seyrek etkinleşme | Her token'ın kullandığı parametreler | MoE modelleri: Mixtral, DeepSeek-V3 |
| Seyrek dikkat | Her token'ın baktığı önceki token'lar | DeepSeek-V3.2'deki DSA: her token yalnızca seçilmiş önceki token'lara bakar |
| Seyrek ağırlık | Modelin kendi sayıları (çoğu sıfır yapılır) | Budama (**pruning**): önemsiz ağırlıkları sıfırlayıp modeli küçültme |

Bu sayfa yalnızca ilk anlamla ilgilidir. Seyrek dikkatte de amaç işlemden tasarruftur, ama tasarruf ileri beslemeli ağda değil, dikkat parçasında yapılır. Dikkatin kendisi [Dikkat başlıkları](./attention-heads) konusunda.

## Hangi durumda hangi model?

| Soru | Yoğun model | Seyrek (MoE) model |
| --- | --- | --- |
| Belleğe ne kadar yer gerekir? | Parametre sayısı kadar | Toplam parametre kadar, yani etkin parametreden çok daha fazla |
| Token başına işlem? | Parametre sayısıyla orantılı | Etkin parametreyle orantılı |
| Eğitim verimi | Temel durum | Aynı işlemle daha yüksek kalite elde edilebilir |
| Tek cihazda çalıştırma | Daha kolay | Zor; bütün uzmanlar sığmalı |
| Çok GPU'lu sunucuda hizmet | Basit | Uzman paralelliği ve iletişim gerekir |
| İnce ayar | Daha az sorunlu | Aşırı öğrenmeye daha yatkın olabilir |
| Yazılım ve araç desteği | Çok geniş | Gelişmekte, ama daha karmaşık |

Kabaca kural şudur: Çok sayıda GPU'nuz ve büyük bir eğitim ya da hizmet yükünüz varsa seyrek model çoğu zaman daha iyi bir yatırımdır. Tek bir makinede, sınırlı bellekle çalışacaksanız yoğun ve küçük bir model daha pratiktir.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Yoğun model | Dense model | Her token'da bütün parametrelerin kullanıldığı model. |
| Seyrek etkinleşme | Sparse activation | Her token'da parametrelerin yalnızca seçilen bir kısmının kullanılması. |
| Toplam parametre | Total parameters | Modeldeki bütün parametreler; bellek ihtiyacını belirler. |
| Etkin parametre | Active parameters | Bir token işlenirken kullanılan parametreler; işlem maliyetini belirler. |
| FLOP | Floating-point operation | Bir kayan noktalı sayı işlemi (çarpma ya da toplama). |
| BF16 | bfloat16 | Her sayıyı 2 baytla (16 bit) saklayan sayı biçimi. |
| Uzman paralelliği | Expert parallelism | Uzmanların farklı GPU'lara dağıtılması. |
| Seyrek dikkat | Sparse attention | Her token'ın önceki token'ların yalnızca bir kısmına baktığı dikkat. |
| Budama | Pruning | Önemsiz ağırlıkları sıfırlayarak modeli küçültme. |

## Özet

::: tip Özet
- Yoğun modelde her token bütün parametreleri kullanır. Seyrek etkinleşmeli modelde, örneğin MoE'de, her token yalnızca seçilen bir kısmını kullanır.
- Toplam parametre bellek ihtiyacını, etkin parametre token başına işlemi belirler. Mixtral 8x7B'de 46,7B toplam ve 12,9B etkin, DeepSeek-V3'te 671B toplam ve yaklaşık 37B etkin parametre vardır.
- Bu sayıları ayar dosyasındaki boyutlardan hesaplayabilirsiniz. Mixtral'ın parametrelerinin büyük kısmı uzmanlarda durur; DeepSeek-V3'te bir token 257 uzmandan 9'unu kullanır.
- Kaba tahmin: bellek ≈ toplam parametre × bayt sayısı, token başına işlem ≈ 2 × etkin parametre FLOP.
- Seyrek modeller eğitimde aynı işlemle daha yüksek kalite sağlayabilir (Switch Transformer, GLaM), ama bütün uzmanları bellekte tutmayı ve GPU'lar arası iletişimi gerektirir.
- Seyrek ve yoğun modelleri karşılaştırırken bellek ve işlem sayılarını ayrı ayrı değerlendirin. "Seyrek dikkat" ve "seyrek ağırlık" başka kavramlardır.
:::

## Kaynaklar

- [Jiang ve ark. (2024): Mixtral of Experts](https://arxiv.org/abs/2401.04088)
- [Hugging Face: Mixtral-8x7B-v0.1 config.json](https://huggingface.co/mistralai/Mixtral-8x7B-v0.1/blob/main/config.json)
- [Hugging Face: DeepSeek-V3 model kartı](https://huggingface.co/deepseek-ai/DeepSeek-V3)
- [Fedus, Zoph, Shazeer (2021): Switch Transformers](https://arxiv.org/abs/2101.03961)
- [Du ve ark. (2021): GLaM: Efficient Scaling of Language Models with Mixture-of-Experts](https://arxiv.org/abs/2112.06905)
- [Hugging Face: Mixture of Experts Explained](https://huggingface.co/blog/moe)
