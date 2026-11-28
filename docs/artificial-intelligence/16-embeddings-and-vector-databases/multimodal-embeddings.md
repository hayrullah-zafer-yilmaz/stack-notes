---
title: Çok modlu gömme vektörleri (Multimodal Embeddings)
description: Metin ve görüntüyü aynı gömme uzayına yerleştirmenin anlamı, CLIP'in iki kodlayıcısı ve 400 milyon görüntü-metin çifti, karşıtlık öğrenmesi ve sıcaklık, Python ile küçük bir karşıtlık kaybı hesabı, örneksiz sınıflandırma ve metinden görüntüye arama, mod boşluğu, CLAP ve güncel çok modlu gömme API'leri, tuzaklar.
---

# Çok modlu gömme vektörleri (Multimodal Embeddings)

"Sahilde gün batımı" yazıp fotoğraf arşivinizde arama yaptığınızı düşünün. Fotoğrafların hiçbirinin altında bu sözcükler yazmıyor. Arama yine de çalışıyorsa, arkada metni ve görüntüyü **aynı** sayı uzayına yerleştiren bir model vardır: "sahilde gün batımı" cümlesinin vektörü, gün batımı fotoğraflarının vektörlerinin yanına düşer. Bu sayfada böyle bir uzayın nasıl eğitildiğini, nasıl kullanıldığını ve nerede yanılttığını göreceksiniz.

::: info Bu konuda
- Ortak uzay: neden ayrı modellerin vektörleri karşılaştırılamaz?
- CLIP: iki kodlayıcı ve 400 milyon görüntü-metin çifti
- Karşıtlık öğrenmesi ve sıcaklık (Python)
- Örneksiz sınıflandırma ve metinden görüntüye arama (Python)
- Mod boşluğu
- Ses ve diğer modlar, güncel API'ler
- Tuzaklar
:::

## Ortak uzay

Bir metin gömme modeli metinleri, bir görüntü gömme modeli görüntüleri vektöre çevirir. Her model kendi uzayını kendi eğitimiyle kurar. Metin modelinin 5. boyutu ile görüntü modelinin 5. boyutu arasında hiçbir ilişki yoktur; iki modelin vektör uzunlukları bile farklı olabilir. Bu yüzden bir metin vektörünü bir görüntü vektörüyle karşılaştırmak, iki farklı haritadaki koordinatları karşılaştırmaya benzer: sayılar yan yana konabilir ama anlamsızdır. Bu konu [Gömme uzayları](./embedding-spaces) sayfasında ayrıntılı gösteriliyor.

Çok modlu (**multimodal**) bir gömme modeli bu sorunu kökten çözer: iki ya da daha fazla türdeki veriyi (metin, görüntü, ses) **tek bir uzaya** yerleştirecek şekilde birlikte eğitilir. Bir köpek fotoğrafının vektörü ile "bir köpek fotoğrafı" cümlesinin vektörü aynı uzayda birbirine yakındır. "Mod" (**modality**) sözcüğü verinin türünü anlatır; çok modlu LLM'ler [Çok modlu LLM'ler](../10-large-language-models/multimodal-llms) konusunda anlatıldı.

::: tip Akılda tutun
Ayrı ayrı eğitilmiş bir metin modelinin ve bir görüntü modelinin vektörleri karşılaştırılamaz. Metinle görüntü aramak için iki modu aynı uzaya yerleştirecek şekilde birlikte eğitilmiş bir model gerekir.
:::

## CLIP: iki kodlayıcı, bir uzay

Bu alanda dönüm noktası, OpenAI araştırmacılarının Ocak 2021'de tanıttığı CLIP'tir (Contrastive Language-Image Pre-training; Radford ve arkadaşları). Makalenin özetine göre model, internetten toplanmış 400 milyon (görüntü, metin) çifti üzerinde eğitildi. Her çift bir görüntü ve onunla birlikte yayımlanmış bir metinden (örneğin bir fotoğrafın altyazısından) oluşuyordu.

CLIP'te iki ayrı kodlayıcı (**encoder**) vardır:

- **Görüntü kodlayıcı.** Bir görüntüyü alır ve bir vektör üretir. Örneğin OpenAI'nin yayımladığı `ViT-B/32` modelinde bu kodlayıcı bir ViT'dir. Görüntü kodlayıcılar [Görüntü gömme vektörleri](./image-embeddings) konusunda anlatıldı.
- **Metin kodlayıcı.** Bir metni alır ve aynı uzunlukta bir vektör üretir.

İki kodlayıcının çıktısı aynı boyuttadır. Örneğin Hugging Face'teki `openai/clip-vit-base-patch32` modelinin yapılandırma dosyasında ortak uzayın boyutu 512, görüntü girdisi 224 × 224 piksel ve metin kodlayıcının okuyabildiği en uzun girdi 77 token'dır.

Eğitim hedefi şudur: bir grup (**batch**) görüntü-metin çifti alınır. Her görüntünün vektörü, **kendi** metninin vektörüne yakın, gruptaki **diğer** metinlerin vektörlerine uzak olmalıdır. Aynısı metinler için de geçerlidir. OpenAI'nin CLIP duyurusuna göre eğitimde model, bir görüntü için rastgele örneklenmiş 32.768 metin parçasından hangisinin gerçekten onunla eşleştiğini bulmaya çalışır. Gruptaki diğer çiftler, ayrıca etiketlemeye gerek kalmadan, hazır "yanlış cevaplar" olarak kullanılır.

<VecClipContrastiveMatrixDiagram />

Bu tür öğrenmeye karşıtlık öğrenmesi (**contrastive learning**) denir: model, doğru çiftleri yanlış çiftlerle karşılaştırarak öğrenir. Aynı duyuruya göre bu hedef, görüntüden metni sözcük sözcük üretmeye çalışan bir hedefe kıyasla, örneksiz ImageNet sınıflandırmasında 4 ile 10 kat daha verimliydi.

## Karşıtlık kaybını elle hesaplamak

Karşıtlık öğrenmesinde kullanılan kayıp, bir sınıflandırma kaybıdır. Her görüntü için gruptaki bütün metinlerle benzerlik puanları hesaplanır. Bu puanlar, toplamı 1 olan olasılıklara çevrilir; bunu yapan fonksiyona softmax denir ve [Softmax olasılıkları](../10-large-language-models/softmax) konusunda anlatıldı. Kayıp, doğru metne verilen olasılığın eksi logaritmasıdır: `kayıp = -log(p_doğru)`.

Logaritmayı hatırlamak için: `log(1) = 0` ve 1'den küçük sayıların logaritması negatiftir; sayı küçüldükçe daha da negatif olur. Bu yüzden model doğru metne 1'e yakın olasılık verirse kayıp 0'a yaklaşır; küçük bir olasılık verirse kayıp büyür. Bu kayıp türüne literatürde InfoNCE de denir.

Puanlar softmax'a girmeden önce bir **sıcaklığa** (**temperature**) bölünür. Küçük bir sıcaklık, puan farklarını büyütür ve modeli kararlı olmaya zorlar. CLIP'te bu sıcaklık sabit değil, eğitimle öğrenilen bir değerdir. `openai/clip-vit-base-patch32` yapılandırmasında ölçeğin başlangıç değeri `logit_scale_init_value = 2.6592` olarak yazılıdır; `e^2.6592 ≈ 14,3` olduğundan bu, başlangıç sıcaklığının yaklaşık `1 / 14,3 ≈ 0,07` olması demektir.

Aşağıdaki kod 3 görüntü ve 3 metinlik küçük bir grup için kaybı iki yönde hesaplar: her görüntü için doğru metni bulma ve her metin için doğru görüntüyü bulma. Hugging Face `transformers` kütüphanesindeki CLIP uygulaması da iki yönün kaybının ortalamasını alır. Vektörler 3 boyutlu ve elle yazıldı; satırlar sırasıyla bir kedi, bir araba ve bir deniz fotoğrafını, metinler de "bir kedi", "bir araba" ve "bir deniz" altyazılarını temsil ediyor.

```python
import math


def birim(v):
    uzunluk = math.sqrt(sum(x * x for x in v))
    return [x / uzunluk for x in v]


def nokta(a, b):
    return sum(x * y for x, y in zip(a, b))


def softmax(puanlar):
    en_buyuk = max(puanlar)
    ustel = [math.exp(p - en_buyuk) for p in puanlar]
    toplam = sum(ustel)
    return [u / toplam for u in ustel]


def karsitlik_kaybi(goruntuler, metinler, sicaklik):
    goruntuler = [birim(v) for v in goruntuler]
    metinler = [birim(v) for v in metinler]
    benzerlik = [[nokta(g, m) for m in metinler] for g in goruntuler]
    kayip_g = 0.0
    for i, satir in enumerate(benzerlik):
        olasiliklar = softmax([b / sicaklik for b in satir])
        kayip_g += -math.log(olasiliklar[i])
    kayip_m = 0.0
    for j in range(len(metinler)):
        sutun = [benzerlik[i][j] for i in range(len(goruntuler))]
        olasiliklar = softmax([b / sicaklik for b in sutun])
        kayip_m += -math.log(olasiliklar[j])
    n = len(goruntuler)
    return benzerlik, (kayip_g / n + kayip_m / n) / 2


metinler = [[1.0, 0.1, 0.0], [0.1, 1.0, 0.1], [0.0, 0.2, 1.0]]
baslangic = [[0.6, 0.7, 0.3], [0.7, 0.5, 0.4], [0.5, 0.6, 0.6]]
egitimden_sonra = [[0.9, 0.2, 0.1], [0.1, 0.9, 0.2], [0.1, 0.1, 0.9]]

for ad, goruntuler in [("eğitim başında", baslangic), ("eğitimden sonra", egitimden_sonra)]:
    benzerlik, kayip = karsitlik_kaybi(goruntuler, metinler, sicaklik=0.07)
    print(ad)
    for satir in benzerlik:
        print("  ", [f"{b:.2f}" for b in satir])
    print(f"   kayıp: {kayip:.4f}")
print()
for sicaklik in [1.0, 0.07]:
    _, kayip = karsitlik_kaybi(egitimden_sonra, metinler, sicaklik)
    print(f"sıcaklık {sicaklik}: kayıp {kayip:.4f}")
```

```text
eğitim başında
   ['0.69', '0.81', '0.45']
   ['0.79', '0.64', '0.52']
   ['0.57', '0.71', '0.72']
   kayıp: 1.5583
eğitimden sonra
   ['0.99', '0.32', '0.15']
   ['0.20', '0.99', '0.40']
   ['0.12', '0.22', '0.99']
   kayıp: 0.0001

sıcaklık 1.0: kayıp 0.6647
sıcaklık 0.07: kayıp 0.0001
```

Kodda olanlar adım adım:

1. `birim` her vektörü birim uzunluğa getirir. Böylece `nokta` ile hesaplanan nokta çarpımı (**dot product**) doğrudan kosinüs benzerliği olur. Bu ilişki [Vektör normalleştirme](./vector-normalization) konusunda anlatılıyor.
2. `benzerlik` 3 × 3'lük bir tablodur: satırlar görüntüler, sütunlar metinler. Doğru çiftler köşegendedir (sol üstten sağ alta).
3. Her satır için puanlar sıcaklığa bölünür, softmax ile olasılığa çevrilir ve doğru metnin olasılığının eksi logaritması kayba eklenir. Aynısı sütunlar için de yapılır ve iki yönün ortalaması alınır.
4. `softmax` içinde en büyük puanın çıkarılması bir hesap güvenliği adımıdır: çok büyük sayıların üstelini almak taşmaya yol açabilir; hepsinden aynı sayıyı çıkarmak sonucu değiştirmez.

**Eğitim başında** tablo karmaşık: kedi fotoğrafı (ilk satır) "bir araba" metnine (0,81) kendi metninden (0,69) daha yakın. Kayıp 1,5583. Karşılaştırma için, model üç metne eşit olasılık verseydi kayıp `log(3) ≈ 1,0986` olurdu; buradaki kayıp bundan da kötü, çünkü model bazı yanlış çiftleri doğrulardan daha yüksek puanlıyor.

**Eğitimden sonra** köşegen belirgin biçimde öne çıkıyor (0,99) ve kayıp neredeyse sıfır. Gerçek eğitimde bu değişikliği, milyonlarca adımda vektörleri üreten kodlayıcıların ağırlıkları yapar; burada yalnızca başlangıç ve bitiş durumlarını elle yazdık.

Son iki satır sıcaklığın etkisini gösteriyor. Aynı benzerlik tablosu, sıcaklık 1,0 iken 0,6647 kayıp veriyor: 0,99 ile 0,32 arasındaki fark, softmax'tan sonra yeterince büyük bir olasılık farkına dönüşmüyor. Sıcaklık 0,07 iken aynı fark 14 kattan fazla büyütülüyor ve doğru metnin olasılığı neredeyse 1 oluyor.

::: tip Akılda tutun
Karşıtlık öğrenmesi her doğru çifti, gruptaki bütün yanlış çiftlerle yarıştırır. Kayıp, doğru çifte verilen olasılık 1'e yaklaştıkça sıfıra iner. Sıcaklık, benzerlik farklarının ne kadar büyütüleceğini belirler.
:::

## Örneksiz sınıflandırma ve metinden görüntüye arama

Ortak uzay iki kullanışlı işi neredeyse bedavaya getirir.

**Örneksiz sınıflandırma** (**zero-shot classification**). Bir fotoğrafın kedi mi, araba mı, deniz mi olduğunu bulmak için hiç etiketli örnek gerekmez. Her sınıf için "bir kedi fotoğrafı", "bir araba fotoğrafı" gibi bir metin yazılır, metinler vektöre çevrilir ve fotoğrafın vektörüne en yakın metnin sınıfı seçilir. CLIP makalesine göre bu yolla model, ImageNet'in 1,28 milyon etiketli eğitim örneğinin hiçbirini kullanmadan, o veri kümesinde özgün ResNet-50'nin doğruluğuna ulaştı. "Zero-shot" teriminin farklı kullanımları [Örneksiz öğrenme](../10-large-language-models/zero-shot-learning) konusunda anlatıldı.

**Metinden görüntüye arama** (**text-to-image search**). Koleksiyondaki görüntüler bir kez görüntü kodlayıcısından geçirilip indekslenir. Kullanıcının yazdığı sorgu metin kodlayıcısından geçirilir ve en yakın görüntü vektörleri bulunur. Tersi de mümkündür: bir görüntüyle en uygun altyazıyı aramak.

<VecModalityGapDiagram />

Aşağıdaki kod küçük bir ortak uzayı taklit ediyor. Vektörlerin ilk dört boyutuna "kedi", "araba", "deniz" ve "gece" adları verildi; gerçek modellerde boyutların böyle adları yoktur ve vektörler yüzlerce boyutludur. `metin_kodla`, gerçek bir metin kodlayıcının yerine geçen sahte bir fonksiyondur: metinde geçen eksen adlarını 1,0 yapar. Beşinci boyut ise bir sonraki bölümde anlatılacak olan mod boşluğunu taklit ediyor: görüntüler bu boyutta +0,6, metinler -0,6 değerini alıyor.

```python
import math

EKSENLER = ["kedi", "araba", "deniz", "gece"]
MOD_FARKI = 0.6


def birim(v):
    uzunluk = math.sqrt(sum(x * x for x in v))
    return [x / uzunluk for x in v]


def kosinus(a, b):
    return sum(x * y for x, y in zip(birim(a), birim(b)))


def metin_kodla(metin):
    v = [0.1] * len(EKSENLER) + [-MOD_FARKI]
    for i, eksen in enumerate(EKSENLER):
        if eksen in metin:
            v[i] = 1.0
    return v


gorseller = {
    "foto_01.jpg": [0.9, 0.0, 0.1, 0.1, MOD_FARKI],
    "foto_02.jpg": [0.1, 0.9, 0.0, 0.8, MOD_FARKI],
    "foto_03.jpg": [0.0, 0.1, 0.9, 0.1, MOD_FARKI],
    "foto_04.jpg": [0.1, 0.0, 0.8, 0.9, MOD_FARKI],
}

etiketler = ["kedi", "araba", "deniz"]
istemler = [metin_kodla(f"bir {e} fotoğrafı") for e in etiketler]
print("Örneksiz sınıflandırma:")
for ad, v in gorseller.items():
    puanlar = [kosinus(v, istem) for istem in istemler]
    en_iyi = max(range(len(etiketler)), key=lambda i: puanlar[i])
    print(f"  {ad}: {etiketler[en_iyi]:6}", [f"{p:.2f}" for p in puanlar])

sorgu = metin_kodla("gece deniz")
print("\nMetinden görüntüye arama: 'gece deniz'")
for ad, v in sorted(gorseller.items(), key=lambda kv: -kosinus(sorgu, kv[1])):
    print(f"  {ad} {kosinus(sorgu, v):.2f}")

karisik = dict(gorseller)
for altyazi in ["sahilde bir deniz feneri", "kedi maması indirimde"]:
    karisik[f"altyazı: {altyazi}"] = metin_kodla(altyazi)
sorgu = metin_kodla("deniz")
print("\nKarışık indekste 'deniz' araması:")
for ad, v in sorted(karisik.items(), key=lambda kv: -kosinus(sorgu, kv[1]))[:4]:
    print(f"  {kosinus(sorgu, v):.2f} {ad}")
```

```text
Örneksiz sınıflandırma:
  foto_01.jpg: kedi   ['0.44', '-0.19', '-0.12']
  foto_02.jpg: araba  ['-0.06', '0.40', '-0.11']
  foto_03.jpg: deniz  ['-0.19', '-0.12', '0.44']
  foto_04.jpg: deniz  ['-0.06', '-0.11', '0.34']

Metinden görüntüye arama: 'gece deniz'
  foto_04.jpg 0.65
  foto_03.jpg 0.39
  foto_02.jpg 0.26
  foto_01.jpg -0.04

Karışık indekste 'deniz' araması:
  1.00 altyazı: sahilde bir deniz feneri
  0.44 foto_03.jpg
  0.42 altyazı: kedi maması indirimde
  0.34 foto_04.jpg
```

**Örneksiz sınıflandırma** dört fotoğrafın dördünü de doğru sınıfa koydu. Her fotoğraf için üç istem metniyle benzerlik hesaplandı ve en yüksek puanlı etiket seçildi. CLIP'te de aynı şey yapılır. OpenAI'nin duyurusundaki örnekte bir köpek-kedi ayrımı için "a photo of a dog" ve "a photo of a cat" metinleri karşılaştırılır; CLIP deposundaki kullanım örneği de bir görüntüyü "a diagram", "a dog" ve "a cat" metinleriyle karşılaştırır.

**Metinden görüntüye arama** "gece deniz" sorgusu için önce geceleyin çekilmiş deniz fotoğrafını (`foto_04`), sonra gündüz denizini (`foto_03`) getirdi. Gece çekilmiş araba fotoğrafı (`foto_02`) "gece" eksenini paylaştığı için üçüncü oldu.

Mutlak puanlara dikkat edin: en iyi eşleşmeler bile 0,44 ya da 0,65 civarında. Bunun nedeni beşinci boyuttaki mod farkıdır ve son bölümün konusudur.

## Mod boşluğu

Karışık indeks örneğinde, "deniz" araması için ikinci sırada bir deniz fotoğrafı var, ama hemen arkasında "kedi maması indirimde" altyazısı geliyor; ikinci deniz fotoğrafı (`foto_04`) bu alakasız altyazının gerisinde kaldı. Bunun nedeni, bütün metin vektörlerinin bir bölgede, bütün görüntü vektörlerinin başka bir bölgede toplanmasıdır: bir metin sorgusu, alakasız da olsa başka bir metne, alakalı bir görüntüden daha yakın düşebilir.

Bu olgu gerçek modellerde de görülür. Liang ve arkadaşları 2022'de (NeurIPS) bunu mod boşluğu (**modality gap**) olarak adlandırdı: CLIP gibi modellerde görüntüler ve metinler ortak uzayın farklı bölgelerine, "bir kol boyu mesafeyle" yerleşir. Yazarlara göre boşluğun iki nedeni vardır. Birincisi başlangıç durumudur: rastgele başlatılmış bir sinir ağının ürettiği vektörler dar bir koninin içinde toplanır ve iki kodlayıcı, iki ayrı koniden başlar. İkincisi eğitimdir: karşıtlık öğrenmesi iki modu belirli bir mesafede tutar ve bu mesafeyi sıcaklık parametresi etkiler. Koni etkisi [Gömme uzayları](./embedding-spaces) konusunda ayrıca ele alınıyor.

Mod boşluğunun pratik sonuçları:

- **Puanlar modlar arasında karşılaştırılamaz.** Metin-metin benzerliği 0,8 olabilirken en iyi metin-görüntü eşleşmesi 0,3 civarında kalabilir. "0,5'in üstünü göster" gibi tek bir eşik, iki tür sonuç için aynı anlama gelmez.
- **Karışık indeks aynı modu kayırır.** Metinleri ve görüntüleri tek bir indekste tutup metinle arama yaparsanız, sonuçların başına metinler yığılır.

::: warning Metinleri ve görüntüleri tek listede sıralamak
Çok modlu bir modelle hem altyazıları hem görüntüleri vektöre çevirip tek bir indekse koyarsanız, bir metin sorgusu önce metinleri getirir. Modları ayrı indekslerde (ya da ayrı bir üst veri alanıyla) tutun, her mod için ayrı sonuç listesi alın ve gerekirse listeleri sıralamaya göre birleştirin. Sıralamaları birleştirme yöntemi [Karşılıklı sıra birleştirme](./reciprocal-rank-fusion) konusunda anlatılıyor.
:::

::: warning Modlar arası eşiği metin aramasından kopyalamak
Metin-metin aramasında iyi çalışan bir benzerlik eşiği, metin-görüntü aramasında neredeyse hiçbir sonucu geçirmeyebilir. Eşiği her mod çifti için kendi etiketli örnekleriyle ayrı ayrı seçin.
:::

## Ses ve diğer modlar

Aynı karşıtlık fikri başka modlara da uygulanır. Elizalde ve arkadaşlarının 2022'de yayımladığı CLAP, bir ses kodlayıcısını ve bir metin kodlayıcısını 128 bin ses-metin çifti üzerinde birlikte eğitti ve sesler için örneksiz sınıflandırma yaptı. Ses tarafı [Ses gömme vektörleri](./audio-embeddings) konusunda anlatıldı.

Ticari gömme API'leri de çok modlu hale geliyor. Belgelerin Kasım 2026'daki haline göre:

| Sağlayıcı ve model | Girdi türleri | Varsayılan boyut | Not |
| --- | --- | --- | --- |
| Google `gemini-embedding-2` | Metin, görüntü, video, ses, PDF | 3.072 | Nisan 2026'da kararlı sürüm; `gemini-embedding-001` ile uzayları uyumsuz |
| Cohere `embed-v4.0` | Metin, görüntü, karışık metin ve görüntü | 1.536 | 256, 512 ve 1.024 boyut seçenekleri |
| Cohere `embed-v5.0-pro` ve `embed-v5.0-fast` | Metin, görüntü, karışık metin ve görüntü | 2.048 | İki model aynı gömme uzayını paylaşır |

Bu modellerin belgeleri, bir girdinin hangi modda olduğunu belirtmenin yollarını da anlatır. Hangi modelin sizin verinizde iyi çalıştığını yalnızca kendi örneklerinizle ölçerek bilebilirsiniz; [Gömme değerlendirme](./embedding-evaluation) konusuna bakın.

## Tuzaklar

::: warning Metin kodlayıcının uzunluk sınırı
CLIP tarzı modellerin metin kodlayıcıları kısa altyazılar için eğitilmiştir. `openai/clip-vit-base-patch32` en fazla 77 token okur; daha uzun bir açıklama verirseniz kütüphane çoğu zaman metni sessizce keser. Uzun bir ürün açıklamasının yalnızca başı vektöre girer. Sorgu ve altyazıları kısa ve görsel olarak tarif edici tutun.
:::

::: warning İnce ayrımlar ve sayma
OpenAI'nin CLIP duyurusu modelin bazı sınırlarını açıkça yazar: bir görüntüdeki nesneleri saymakta zorlanır, araba modelleri, uçak türleri ya da çiçek türleri gibi ince ayrımlarda göreve özel modellerin gerisinde kalır ve el yazısı rakamlarda (MNIST) %88 doğrulukla insanların %99,75'inin gerisindedir. Duyuru ayrıca örneksiz sınıflandırıcıların sözcük seçimine duyarlı olduğunu ve "prompt mühendisliği" gerektirebileceğini not eder. "Üç kedi" ile "iki kedi" aramasının farklı sonuç vermesini beklemeyin; böyle bir ihtiyaç varsa sonuçları başka bir modelle doğrulayın.
:::

::: danger İnternetten toplanan çiftlerin önyargıları
CLIP gibi modeller internetteki görüntü-metin çiftlerinden öğrenir ve bu çiftlerdeki kalıp yargıları da öğrenir. Örneksiz sınıflandırmada etiketleri siz yazarsınız; insanları içeren fotoğrafları meslek, karakter ya da suç gibi etiketlere ayırmaya çalışmak, modelin öğrendiği önyargıları doğrudan karar haline getirir. İnsanlar hakkında karar veren sistemlerde çok modlu benzerliği tek başına kullanmayın ve sonuçları gruplara göre ayrı ayrı denetleyin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Çok modlu gömme vektörü | multimodal embedding | Farklı türdeki verileri (metin, görüntü, ses) aynı uzaya yerleştiren vektör. |
| Mod | modality | Verinin türü: metin, görüntü, ses, video. |
| Kodlayıcı | encoder | Bir girdiyi vektöre çeviren model parçası. |
| Karşıtlık öğrenmesi | contrastive learning | Doğru çiftleri yakınlaştırıp yanlış çiftleri uzaklaştırarak öğrenme. |
| Grup | batch | Eğitimde birlikte işlenen örnekler kümesi. |
| Sıcaklık | temperature | Benzerlik puanlarının softmax'tan önce bölündüğü, farkları büyüten ya da küçülten sayı. |
| Örneksiz sınıflandırma | zero-shot classification | Sınıfları metinle tarif edip etiketli örnek olmadan sınıflandırmak. |
| Metinden görüntüye arama | text-to-image search | Bir metin sorgusuyla görüntü koleksiyonunda arama. |
| Mod boşluğu | modality gap | Ortak uzayda farklı modların ayrı bölgelerde toplanması. |

## Özet

::: tip Özet
- Ayrı eğitilmiş metin ve görüntü modellerinin vektörleri karşılaştırılamaz. Çok modlu modeller iki modu aynı uzaya yerleştirecek şekilde birlikte eğitilir.
- CLIP (2021) bir görüntü ve bir metin kodlayıcısını 400 milyon görüntü-metin çifti üzerinde karşıtlık öğrenmesiyle eğitti.
- Karşıtlık kaybı, her doğru çifti gruptaki yanlış çiftlerle yarıştırır; doğru çiftin olasılığı 1'e yaklaştıkça kayıp sıfıra iner. Sıcaklık puan farklarını büyütür.
- Ortak uzay örneksiz sınıflandırmayı ve metinden görüntüye aramayı mümkün kılar. CLIP, ImageNet'in etiketli örneklerini kullanmadan özgün ResNet-50'nin doğruluğuna ulaştı.
- Mod boşluğu (Liang ve arkadaşları, 2022) yüzünden metin-görüntü benzerlikleri metin-metin benzerliklerinden düşüktür; karışık indeksler aynı modu kayırır ve eşikler mod çifti başına ayrı seçilmelidir.
- CLAP (2022) aynı fikri ses için uygular. 2026'da Google ve Cohere'in gömme API'leri metinle birlikte görüntü (Google'ın modelinde ses ve video da) kabul ediyor.
:::

## Kaynaklar

- [Radford ve arkadaşları (2021): Learning Transferable Visual Models From Natural Language Supervision (CLIP, arXiv)](https://arxiv.org/abs/2103.00020)
- [OpenAI (2021): CLIP: Connecting text and images](https://openai.com/index/clip/)
- [Hugging Face: openai/clip-vit-base-patch32 yapılandırma dosyası](https://huggingface.co/openai/clip-vit-base-patch32/blob/main/config.json)
- [GitHub: openai/CLIP](https://github.com/openai/CLIP)
- [Hugging Face transformers: modeling_clip.py](https://github.com/huggingface/transformers/blob/main/src/transformers/models/clip/modeling_clip.py)
- [Liang ve arkadaşları (2022): Mind the Gap: Understanding the Modality Gap in Multi-modal Contrastive Representation Learning (arXiv)](https://arxiv.org/abs/2203.02053)
- [Elizalde ve arkadaşları (2022): CLAP: Learning Audio Concepts From Natural Language Supervision (arXiv)](https://arxiv.org/abs/2206.04769)
- [Google AI Studio belgeleri: Embeddings](https://aistudio.google.com/docs/embeddings)
- [Cohere belgeleri: Cohere's Embed Models](https://docs.cohere.com/docs/cohere-embed)
