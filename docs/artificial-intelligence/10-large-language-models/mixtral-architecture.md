---
title: Mixtral mimarisi (Mixtral Architecture)
description: Mistral AI'ın seyrek uzman karışımı modeli Mixtral 8x7B ve 8x22B, "8x7B" adının gerçek anlamı, top-2 yönlendirme, 46,7 milyar toplam ve 12,9 milyar aktif parametrenin config dosyasından hesabı, Python'da oyuncak bir yönlendirici, uzmanların neyi öğrendiğine dair bulgular, bellek ihtiyacı, sonraki Mistral MoE modelleriyle karşılaştırma ve lisans.
---

# Mixtral mimarisi (Mixtral Architecture)

Aralık 2023'te Mistral AI, Mixtral 8x7B adlı bir model yayımladı. Bu model, Llama 2 70B'yi testlerin çoğunda geçtiğini ve ondan 6 kat hızlı çalıştığını iddia ediyordu. Sır, uzman karışımıydı: modelin içinde sekiz ayrı "uzman" vardı, ama her token için yalnızca ikisi çalışıyordu. Bu sayfada Mixtral'ın bu fikri nasıl uyguladığını, adındaki "8x7B"nin aslında ne demek olduğunu ve böyle bir modeli çalıştırmanın neye mal olduğunu göreceksiniz.

::: info Bu konuda
- Mixtral kimin modelidir, ne zaman ve hangi lisansla çıktı?
- Uzman karışımı kısaca: yoğun ve seyrek model farkı
- Mixtral katmanı: 8 uzman, top-2 yönlendirme ve ağırlıklı toplam
- "8x7B" neden 56 milyar değil de 46,7 milyar parametredir?
- Python'da oyuncak bir yönlendirici ve config dosyasından parametre hesabı
- Uzmanlar neyi öğrenir? Raporun yönlendirme analizi
- Mixtral 8x22B, sonraki Mistral MoE modelleri ve config karşılaştırması
- Bellek ihtiyacı, lisans ve Mixtral'ın nerede işe yaradığı
:::

## Mixtral nedir?

Mixtral, [Mistral mimarisi](./mistral-architecture) konusunda tanıdığınız Mistral AI'ın seyrek uzman karışımı (**sparse mixture of experts**, **SMoE**) modelidir. İlk sürüm Mixtral 8x7B, 11 Aralık 2023'te duyuruldu. Teknik rapor (Jiang ve diğerleri) 8 Ocak 2024'te arXiv'de yayımlandı. Hem taban model hem de talimat izlemeye ayarlanmış Instruct sürümü Apache 2.0 lisansıyla açıldı.

Mistral'ın duyurusu modelin iki iddiasını öne çıkarır: Mixtral, testlerin çoğunda Llama 2 70B'yi geçer ve ondan 6 kat hızlı çıkarım yapar; standart testlerin çoğunda da GPT-3.5 ile başa baş ya da ondan iyidir. Çıkarım (**inference**), eğitilmiş modelin çalıştırılıp cevap üretmesidir; Bölüm 3'teki mantıksal çıkarımla karıştırmayın. Duyuruya göre Mixtral 32 bin token'lık bağlamı işler ve İngilizce, Fransızca, İtalyanca, Almanca ve İspanyolcayı destekler.

Nisan 2024'te daha büyük kardeşi Mixtral 8x22B geldi. Duyurusuna göre 141 milyar parametrenin yalnızca 39 milyarını kullanır, 64 bin token'lık bağlam penceresine sahiptir ve yine Apache 2.0 lisanslıdır.

::: tip Akılda tutun
Mixtral, Mistral AI'ın Aralık 2023'te Apache 2.0 ile yayımladığı seyrek uzman karışımı modelidir. Her token için modelin yalnızca bir kısmı çalışır.
:::

## Uzman karışımı kısaca

Bir LLM, üst üste dizilmiş katmanlardan oluşur. Her katmanda iki alt katman vardır: token'ların birbirine baktığı dikkat (**attention**) ve her token'ın kendi vektörünü dönüştürdüğü ileri besleme (**feed-forward**). Token, modelin işlediği metin parçasıdır (Türkçesiyle belirteç); bir sözcük ya da sözcüğün bir parçası olabilir. Katmanlar [Model katmanları](./model-layers), dikkat ise [Dikkat başlıkları](./attention-heads) konusunda anlatılır.

Klasik bir modelde her token, her katmanda aynı ileri besleme bloğundan geçer. Bu bloğun bütün parametreleri her token için çalışır. Böyle modellere **yoğun** (**dense**) model denir. Mistral 7B ve Llama 2 70B yoğun modellerdir.

Uzman karışımında (**mixture of experts**, **MoE**) ileri besleme bloğu tek parça değildir. Aynı yapıda birkaç blok vardır ve her birine **uzman** (**expert**) denir. Küçük bir ağ olan **yönlendirici** (**router**), her token için hangi uzmanların çalışacağına karar verir. Seçilmeyen uzmanlar o token için hiç hesaplanmaz. Böylece model çok sayıda parametre taşır ama her token için az hesap yapar. Bu tür modellere **seyrek** (**sparse**) model denir.

Bir hastaneyi düşünün. Hastanede birçok uzman doktor vardır, ama her hasta yalnızca bir-iki doktora görünür. Hangi doktora gideceğinize danışma masası karar verir. Hastanenin bilgi birikimi bütün doktorların toplamıdır; bir hastanın muayene süresi ise yalnızca gördüğü doktorlara bağlıdır.

Fikrin tarihçesi (1991'deki ilk çalışmalardan 2017'deki seyrek kapılı katmana kadar) ve neden verimli olduğu [Uzman karışımı](./mixture-of-experts) konusunda, yönlendiricinin ayrıntıları [Uzman ve yönlendirici ağlar](./expert-and-router-networks) konusunda, yoğun ve seyrek modellerin karşılaştırması ise [Seyrek ve yoğun modeller](./sparse-and-dense-models) konusunda anlatılır. Bu sayfa Mixtral'ın kendi tasarımına odaklanır.

::: tip Akılda tutun
Yoğun modelde her token bütün parametreleri kullanır. Uzman karışımında bir yönlendirici her token'ı birkaç uzmana gönderir; geri kalan uzmanlar o token için çalışmaz.
:::

## Mixtral katmanının içi

Mixtral 8x7B, Mistral 7B ile aynı iskeleti kullanır. Raporun mimari tablosuna göre 32 katmanı, 4.096'lık gizli boyutu, 32 sorgu ve 8 anahtar-değer başlığı (gruplanmış sorgu dikkati, GQA) ve 32.000 token'lık sözlüğü vardır. Tek fark, her katmandaki ileri besleme bloğunun yerine bir uzman karışımı bloğu konmasıdır:

- Her katmanda **8 uzman** vardır. Her uzman, Mistral 7B'deki gibi bir SwiGLU ileri besleme bloğudur (ara boyutu 14.336).
- Yönlendirici, token vektörünü küçük bir matrisle çarparak her uzman için bir puan üretir. Bu puanlara logit denir; [Logit değerleri](./logits) konusunda anlatılır.
- En yüksek puanlı **2 uzman** seçilir (**top-2**). Rapordaki formül G(x) = Softmax(TopK(x · W_g)) şeklindedir: önce en iyi K puan seçilir, softmax yalnızca bu puanlara uygulanır.
- Bloğun çıktısı, iki uzmanın çıktılarının bu ağırlıklarla çarpılıp toplanmasıdır.

Softmax, bir sayı listesini toplamı 1 olan olasılıklara çeviren fonksiyondur ve [Softmax olasılıkları](./softmax) konusunda anlatılır. Burada softmax yalnızca seçilen iki puana uygulandığı için, iki uzmanın ağırlığı her zaman toplamda 1 eder.

<LlmMixtralRouterDiagram />

Seçim her katmanda ve her token için yeniden yapılır. Aynı cümledeki iki token farklı uzmanlara gidebilir. Aynı token da farklı katmanlarda farklı uzmanlara gidebilir. Rapor bunu "her token, 47B parametreye erişir ama çıkarımda yalnızca 13B aktif parametre kullanır" diye özetler.

::: warning Uzmanlar ayrı modeller değildir
"8 uzman" ifadesi, içinde sekiz ayrı 7B model olduğu izlenimi verir. Öyle değildir. Uzmanlar yalnızca ileri besleme bloklarıdır ve her katmanda ayrıdır. Dikkat katmanları, gömme tablosu ve normalizasyonlar bütün uzmanlar için ortaktır. Bir uzmanı modelden çıkarıp tek başına çalıştıramazsınız.
:::

::: tip Akılda tutun
Mixtral'ın her katmanında 8 uzman vardır ve her token için en yüksek puanlı 2 tanesi çalışır. Çıktı, bu iki uzmanın softmax ağırlıklarıyla toplamıdır.
:::

### Python'da oyuncak bir yönlendirici

Aşağıdaki kod top-2 yönlendirmeyi üç token için taklit eder. Gerçek yönlendirici, token vektörünü öğrenilmiş bir matrisle çarparak puan üretir. Biz bu adımı atlayıp puanları rastgele üretiyoruz. Uzmanlar da gerçekte büyük ileri besleme bloklarıdır; burada her uzman girdiyi sabit bir sayıyla çarpan küçük bir fonksiyondur (0. uzman 1 ile, 1. uzman 2 ile, ... 7. uzman 8 ile). Sayılar yalnızca fikri göstermek içindir.

```python
import math
import random

rng = random.Random(7)
uzman_sayisi = 8
k = 2

uzmanlar = [lambda x, c=i + 1: x * c for i in range(uzman_sayisi)]

def yonlendir(logitler, k):
    secilen = sorted(range(len(logitler)), key=lambda i: logitler[i], reverse=True)[:k]
    ustel = [math.exp(logitler[i]) for i in secilen]
    toplam = sum(ustel)
    return secilen, [e / toplam for e in ustel]

for token in ["kedi", "def", "3.14"]:
    logitler = [round(rng.uniform(-2, 2), 2) for _ in range(uzman_sayisi)]
    secilen, agirliklar = yonlendir(logitler, k)
    girdi = 1.0
    cikti = sum(a * uzmanlar[i](girdi) for i, a in zip(secilen, agirliklar))
    print(token, "logitler:", logitler)
    print("   seçilen uzmanlar:", secilen, "ağırlıklar:", [round(a, 3) for a in agirliklar], "çıktı:", round(cikti, 3))
```

```text
kedi logitler: [-0.7, -1.4, 0.6, -1.71, 0.14, -0.54, -1.77, 0.03]
   seçilen uzmanlar: [2, 4] ağırlıklar: [0.613, 0.387] çıktı: 3.774
def logitler: [-1.85, -0.27, -1.72, -1.64, -0.3, 1.31, -1.5, -1.11]
   seçilen uzmanlar: [5, 1] ağırlıklar: [0.829, 0.171] çıktı: 5.317
3.14 logitler: [0.51, 1.79, 0.31, -0.41, 1.91, -1.81, 1.43, -0.84]
   seçilen uzmanlar: [4, 1] ağırlıklar: [0.53, 0.47] çıktı: 3.59
```

Kodu adım adım okuyalım:

- `rng = random.Random(7)`: Sabit tohumlu bir rastgele sayı üreteci. Kodu her çalıştırdığınızda aynı puanları alırsınız.
- `uzmanlar` listesi: `c=i + 1` ifadesi, her fonksiyonun kendi çarpanını hatırlamasını sağlar.
- `yonlendir`: Puanları büyükten küçüğe sıralayıp ilk `k` uzmanın sırasını alır. Sonra softmax'i yalnızca bu iki puana uygular: her puanın üstelini (`math.exp`) alır ve toplama böler.

"kedi" token'ı için en yüksek iki puan 0,6 (2. uzman) ve 0,14 (4. uzman) olur. Softmax bunları 0,613 ve 0,387 ağırlıklarına çevirir. 2. uzman girdiyi 3 ile, 4. uzman 5 ile çarpar. Çıktı 0,613 × 3 + 0,387 × 5 = 3,774 olur. "def" token'ında 5. uzmanın puanı (1,31) diğerlerinden çok yüksek olduğu için ağırlığın 0,829'u ona gider. "3.14" token'ında iki puan birbirine yakındır (1,91 ve 1,79), ağırlıklar da neredeyse eşittir. Her durumda sekiz uzmandan altısı hiç çağrılmaz.

::: tip Akılda tutun
Top-2 yönlendirmede yönlendirici iki uzman seçer ve onlara puanlarına göre ağırlık verir. Puanlar birbirine yakınsa ağırlıklar dengeli, biri çok yüksekse ağırlık ona yığılır.
:::

## "8x7B" ne demek?

Adı okuyunca 8 × 7 = 56 milyar parametre beklersiniz. Mistral'ın duyurusu ise 46,7 milyar toplam ve 12,9 milyar aktif parametre der. Fark, uzmanların yalnızca ileri besleme bloklarından oluşmasından gelir. Bunu config dosyasındaki değerlerle hesaplayalım:

```python
gizli = 4096
katman = 32
ffn = 14336
sozluk = 32000
q_baslik, kv_baslik, baslik_boyutu = 32, 8, 128
uzman_sayisi, aktif_uzman = 8, 2

dikkat = gizli * q_baslik * baslik_boyutu * 2 + gizli * kv_baslik * baslik_boyutu * 2
bir_uzman = 3 * gizli * ffn
yonlendirici = gizli * uzman_sayisi
normlar = 2 * gizli
gomme_ve_cikis = 2 * sozluk * gizli

ortak = katman * (dikkat + yonlendirici + normlar) + gomme_ve_cikis + gizli
toplam = ortak + katman * uzman_sayisi * bir_uzman
aktif = ortak + katman * aktif_uzman * bir_uzman

print(f"Bir uzman (bir katmanda): {bir_uzman:,}")
print(f"Toplam parametre:  {toplam:,}")
print(f"Aktif parametre:   {aktif:,}")
print(f"Aktif oran: {aktif / toplam:.1%}")
```

```text
Bir uzman (bir katmanda): 176,160,768
Toplam parametre:  46,702,792,704
Aktif parametre:   12,879,925,248
Aktif oran: 27.6%
```

Kod parametreleri iki gruba ayırır:

- **Ortak parametreler** (`ortak`): Dikkat matrisleri, yönlendirici, normalizasyonlar, gömme tablosu ve çıkış başı. Bunlar her token için çalışır. Yönlendirici her katmanda yalnızca 4.096 × 8 = 32.768 parametredir; modelin içinde neredeyse görünmez.
- **Uzman parametreleri**: Her uzman üç SwiGLU matrisinden oluşur, her biri 4.096 × 14.336'dır. Bir uzman bir katmanda 176 milyon parametre eder. 32 katman × 8 uzman, toplamın büyük kısmını oluşturur.

Toplam 46.702.792.704 (46,7 milyar), aktif 12.879.925.248 (12,9 milyar) çıkar. Bu iki sayı Mistral'ın duyurusundakiyle aynıdır. "8x7B" adı, "Mistral 7B boyutunda 8 uzman" gibi kabaca bir etikettir. Gerçekte 8 kat çoğalan yalnızca ileri besleme kısmıdır; dikkat ve gömme bir kez sayılır.

<LlmMixtralParamBarsDiagram />

::: tip Akılda tutun
Mixtral 8x7B'de 46,7 milyar parametre vardır ama her token için 12,9 milyarı çalışır. Model adındaki çarpım parametre sayısı değildir; uzmanlar yalnızca ileri besleme kısmını çoğaltır.
:::

## Bellek ve hız: iki farklı hesap

Aktif parametre sayısı, her token için yapılan hesabı belirler. Mixtral'ın 13B'lik bir yoğun model kadar hızlı çalışabilmesi bundandır. Ama bütün uzmanların ağırlıkları bellekte durmak zorundadır, çünkü bir sonraki token'ın hangi uzmana gideceği önceden bilinmez.

16 bitlik (BF16) sayılarda her parametre 2 bayt tutar. 46,7 milyar × 2 bayt, yaklaşık 93 GB eder. Bu yalnızca ağırlıklar içindir; KV önbelleği ve ara hesaplar buna eklenir. 12,9 milyar aktif parametreye bakıp "13B'lik bir model gibi tek GPU'ya sığar" diye düşünmek yanlış olur. Ağırlıkların bellek hesabı [Model ağırlıkları](./model-weights) konusunda anlatılır.

::: warning Aktif parametreye bakıp donanım seçmeyin
Bir MoE modelinin hızı aktif parametreye, bellek ihtiyacı toplam parametreye bağlıdır. Mixtral 8x7B, hesap açısından 13B'lik, bellek açısından 47B'lik bir modeldir. Donanım planlarken her zaman toplam parametreyi esas alın.
:::

Bir de toplu iş (**batch**) etkisi vardır. Sunucu aynı anda birçok isteği işlediğinde, farklı token'lar farklı uzmanlara gider ve pratikte bütün uzmanlar meşgul olur. Rapor, ardışık token'ların sık sık aynı uzmanlara gittiğini ve bunun birden fazla GPU'ya dağıtılmış uzmanlarda bazı uzmanların aşırı yüklenmesine yol açabileceğini not eder. Uzmanları GPU'lara dağıtmak [Model paralelliği](./model-parallelism) konusuyla ilgilidir.

::: tip Akılda tutun
MoE, hesabı azaltır ama belleği azaltmaz. Mixtral'ı çalıştırmak için 47 milyar parametrelik ağırlığın tamamına yer gerekir.
:::

## Uzmanlar neyi öğreniyor?

"Uzman" sözcüğü, bir uzmanın matematiğe, birinin koda, birinin biyolojiye özelleştiği izlenimi verir. Mixtral raporu bunu test etti: farklı konulardan metinleri modele verdi ve her katmanda hangi uzmanların seçildiğine baktı. Bulgular şöyledir:

- **Konuya göre belirgin bir uzmanlaşma görülmedi.** Rapor, uzmanların konuya göre atanmasında açık bir örüntü bulmadıklarını söyler. Küçük bir fark yalnızca sentetik bir matematik veri kümesinde görüldü ve yazarlar bunu verinin yapay doğasına bağladı.
- **Sözdizimine göre bir düzen var.** Örneğin koddaki girinti token'ları tutarlı biçimde aynı uzmanlara gidiyordu. Yani yönlendirici "konu"dan çok "token'ın türü"ne tepki veriyor gibi görünür.
- **Ardışık token'lar sık sık aynı uzmanlara gider.** Bu tekrar ilk katmanda neredeyse rastgeledir, ama 15. ve 31. katmanlarda çok daha yüksektir.

::: warning "Matematik uzmanı" diye bir şey yok
Mixtral'daki uzmanlar insan uzmanlığına benzer biçimde konulara ayrılmaz. Yönlendirici eğitim sırasında kendiliğinden bir bölüşüm öğrenir ve bu bölüşüm daha çok sözdizimsel özelliklere dayanır. Bir uzmanı "kod uzmanı" diye seçip yalnızca onu çalıştırmak mümkün değildir.
:::

::: tip Akılda tutun
Mixtral'ın uzmanları konulara göre değil, token'ların yapısal özelliklerine göre bölüşülmüş gibi görünür. "Uzman" adı bir mecazdır.
:::

## Mixtral'dan sonraki Mistral MoE modelleri

Mixtral, Mistral AI'ın MoE yolculuğunun başlangıcı oldu. Sonraki büyük modellerde şirket daha "ince taneli" uzmanlara geçti: çok daha fazla sayıda, çok daha küçük uzman ve bunlardan birkaçının seçilmesi. Ayrıca her token'ın her zaman geçtiği bir **ortak uzman** (**shared expert**) eklendi. Aşağıdaki tablo resmi config dosyalarından ve model kartlarından alınmıştır.

| Model | Katman | Gizli boyut | Dikkat başlığı | KV başlığı | Sözlük | Bağlam (config) | Uzman | Aktif uzman | Toplam / aktif parametre |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Mixtral 8x7B | 32 | 4.096 | 32 | 8 | 32.000 | 32.768 | 8 | 2 | 46,7B / 12,9B |
| Mixtral 8x22B | 56 | 6.144 | 48 | 8 | 32.000 | 65.536 | 8 | 2 | 141B / 39B |
| Mistral Small 4 | 36 | 4.096 | 32 | 32 | 131.072 | 1.048.576 | 128 + 1 ortak | 4 | 119B / 6,5B |
| Mistral Large 4 | 72 | 6.144 | 64 | 64 | 204.800 | 1.048.576 | 128 + 1 ortak | 4 | ~1T / 52B |

Mistral Large 3'ün (675B toplam, 41B aktif) taban modelinin config dosyasına bu sayfa hazırlanırken erişilemedi, bu yüzden tabloya alınmadı. Mistral Small 4 ve Large 4'te anahtar ve değerler sıkıştırılmış bir ara vektörden üretildiği için KV başlık sayıları Mixtral'daki GQA ile doğrudan karşılaştırılamaz.

Tablodaki eğilim açıktır. Mixtral'da aktif oran yaklaşık %28'di. Mistral Small 4'te 119 milyarın 6,5 milyarı, yani yaklaşık %5'i çalışır. Uzman sayısı artıp her uzman küçüldükçe model daha seyrek hale gelir. Aynı eğilimi [DeepSeek mimarisi](./deepseek-architecture) ve [Qwen mimarisi](./qwen-architecture) konularında da göreceksiniz.

::: tip Akılda tutun
Mixtral 8 büyük uzmandan 2'sini seçiyordu. Sonraki Mistral modelleri 128 küçük uzmandan 4'ünü ve bir ortak uzmanı kullanır. Eğilim, daha çok ve daha küçük uzmana doğrudur.
:::

## Lisans ve kullanım alanları

Mixtral 8x7B ve 8x22B'nin hem taban hem Instruct sürümleri Apache 2.0 lisanslıdır. Kullanıcı sayısı sınırı, kullanım politikası ya da adlandırma koşulu yoktur. Mixtral 8x22B duyurusu bunu "modeli herkesin her yerde kısıtsız kullanmasına izin veren" lisans diye anlatır.

Mixtral'ın güçlü olduğu yerler:

- **Büyük modelin kalitesine yakın, daha hızlı çıkarım**: Bellek bütçeniz varsa, 70B'lik bir yoğun modele yakın kalite ve 13B'lik bir model hızı sunar.
- **Lisans açısından risksiz bir başlangıç**: Apache 2.0, ticari ürünlerde en az hukuki yük getiren lisanslardan biridir.
- **MoE'yi öğrenmek ve denemek**: Mimarisi raporda açıkça anlatıldığı ve yaygın kütüphanelerde desteklendiği için uzman karışımını incelemek için iyi bir örnektir.

Mixtral'ın zayıf yanları da vardır. Kasım 2026 itibarıyla Mixtral modelleri iki-üç yaşındadır ve yeni modellerin gerisinde kalır. Bağlamları (32K ve 64K) bugünün standartlarına göre kısadır. Desteklenen diller listesinde Türkçe yoktur.

::: danger Model ağırlıklarının kaynağını doğrulayın
Mixtral ve diğer popüler açık modellerin Hugging Face'te binlerce kopyası, nicemlenmiş (**quantized**) sürümü ve türevi vardır. Bunların bir kısmı değiştirilmiş, hatta kötü amaçlı kod içeren dosyalar barındırabilir. Ağırlıkları mümkünse resmi `mistralai` hesabından indirin. Başka bir kaynaktan indirirseniz, çalıştırılabilir kod içeren eski dosya biçimleri yerine `safetensors` biçimini tercih edin ve modeli yükleyen kütüphanenin uzaktan kod çalıştırma seçeneğini kapalı tutun.
:::

::: tip Akılda tutun
Mixtral, uzman karışımını Apache 2.0 lisansıyla herkesin erişimine açan ilk güçlü açık modellerden biridir. Bugün daha yeni modellerin gerisinde kalsa da MoE'nin nasıl çalıştığını görmek için iyi bir örnektir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Uzman karışımı | Mixture of experts (MoE) | İleri besleme bloğunun birden fazla uzmana bölündüğü ve her token için birkaçının seçildiği yapı. |
| Seyrek uzman karışımı | Sparse mixture of experts (SMoE) | Her token için uzmanların yalnızca küçük bir kısmının çalıştığı MoE. |
| Uzman | Expert | MoE bloğundaki ileri besleme alt ağlarından biri. |
| Yönlendirici | Router (gating network) | Her token için uzman puanlarını üreten ve seçimi yapan küçük ağ. |
| Top-2 yönlendirme | Top-2 routing | En yüksek puanlı iki uzmanın seçilmesi. |
| Yoğun model | Dense model | Her token için bütün parametrelerin çalıştığı model. |
| Toplam parametre | Total parameters | Modeldeki bütün parametreler; bellek ihtiyacını belirler. |
| Aktif parametre | Active parameters | Bir token için gerçekten çalışan parametreler; hesap maliyetini belirler. |
| Ortak uzman | Shared expert | Yönlendiriciden bağımsız olarak her token'ın geçtiği uzman. |
| Nicemleme | Quantization | Ağırlıkları daha az bitle saklayarak modeli küçültme. |

## Özet

::: tip Özet
- Mixtral 8x7B, Mistral AI'ın 11 Aralık 2023'te Apache 2.0 ile yayımladığı seyrek uzman karışımı modelidir. Nisan 2024'te 141B toplam, 39B aktif parametreli Mixtral 8x22B geldi.
- Her katmanda 8 SwiGLU uzmanı vardır. Yönlendirici her token için 8 puan üretir, en yüksek 2'sini seçer ve softmax ile ağırlıklandırır.
- "8x7B" 56 milyar parametre demek değildir. Uzmanlar yalnızca ileri besleme kısmını çoğaltır: toplam 46,7 milyar, aktif 12,9 milyar parametre.
- Hız aktif parametreye, bellek toplam parametreye bağlıdır. Mixtral'ın 16 bitlik ağırlıkları yaklaşık 93 GB tutar.
- Rapora göre uzmanlar konulara göre uzmanlaşmaz; seçim daha çok sözdizimsel özelliklere bağlıdır ve ardışık token'lar sık sık aynı uzmanlara gider.
- Sonraki Mistral MoE modelleri 128 küçük uzman, 4 aktif uzman ve bir ortak uzman kullanarak çok daha seyrek hale geldi.
:::

## Kaynaklar

- [Jiang ve diğerleri (2024): Mixtral of Experts](https://arxiv.org/abs/2401.04088)
- [Mistral AI: Mixtral of experts](https://mistral.ai/news/mixtral-of-experts)
- [Mistral AI: Cheaper, Better, Faster, Stronger (Mixtral 8x22B)](https://mistral.ai/news/mixtral-8x22b)
- [Hugging Face: mistralai/Mixtral-8x7B-v0.1 config.json](https://huggingface.co/mistralai/Mixtral-8x7B-v0.1/blob/main/config.json)
- [Hugging Face: mistralai/Mistral-Large-4-1T-A52B model kartı](https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B)
