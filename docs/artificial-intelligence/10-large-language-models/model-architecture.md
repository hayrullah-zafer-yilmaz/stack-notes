---
title: Model mimarisi (Model Architecture)
description: Bir LLM'in mimarisinin ne olduğu, metnin tokenizer, gömme tablosu, Transformer blokları ve çıktı başlığından geçerek sonraki token'a dönüşmesi, Python ile oyuncak bir hat, mimariyi tanımlayan yapılandırma sayıları, Llama 3 8B'de parametrelerin dağılımı, mimari aileleri ve sık yapılan hatalar.
---

# Model mimarisi (Model Architecture)

Bir LLM'e "Kedi halının üstünde" yazdığınızda model bu metni bir dizi işlemden geçirir ve sonunda devamına gelebilecek bir parça seçer. Bu işlemlerin hangi sırayla, hangi parçalarla yapıldığını anlatan plana modelin **mimarisi** denir. Bu sayfada bugünkü LLM'lerin büyük çoğunluğunun kullandığı mimariyi baştan sona, tek bir örnek cümle üzerinden izleyeceksiniz. Matematiğe girmeden, her parçanın ne iş yaptığını ve neden orada olduğunu göreceksiniz.

::: info Bu konuda
- Mimari ile ağırlıklar arasındaki fark
- Büyük resim: metinden sonraki token'a giden hat
- Tokenizer, gömme tablosu, Transformer blokları ve çıktı başlığı
- Python ile uçtan uca çalışan oyuncak bir model
- Üretim döngüsü: model cevabı neden token token yazar?
- Mimariyi tanımlayan sayılar ve Llama 3 8B'nin yapılandırması
- Parametrelerin modelin hangi parçasında durduğu
- Mimari aileleri ve sık yapılan hatalar
:::

## Mimari ne demek?

Bir apartmanı düşünün. Mimari proje, binanın kaç katlı olacağını, her katta kaç oda bulunacağını ve odaların birbirine nasıl bağlanacağını söyler. Ama projede eşyalar yoktur. Aynı projeyle yapılmış iki apartmanın içi bambaşka döşenmiş olabilir.

Bir LLM'de de iki ayrı şey vardır:

- **Mimari** (**architecture**): Modelin hangi parçalardan oluştuğu, bu parçaların hangi sırayla çalıştığı ve kaç tane olduğu. Mimari, bir hesaplama tarifidir. "Önce şunu yap, sonra çıkan sonucu şuna ver" der.
- **Ağırlıklar** (**weights**): Tarifin içindeki boşlukları dolduran sayılar. Bir modelin milyarlarca sayısı vardır ve bunların hepsi eğitim sırasında ayarlanır. Bu sayılara [parametre](./model-parameters) de denir. Ağırlıkların dosya olarak nasıl saklandığını [Model ağırlıkları](./model-weights) konusu anlatır.

Mimari tek başına hiçbir şey bilmez. Eğitilmemiş, sayıları rastgele seçilmiş bir model de aynı mimariye sahiptir, ama ürettiği metin anlamsızdır. Bilgi ve beceri ağırlıklarda durur. Mimari ise bu bilginin nasıl kullanılabileceğinin sınırlarını çizer: model bir seferde kaç token görebilir, her token'ı kaç sayıyla temsil eder, kaç adımda işler.

Bu yüzden aynı mimariyle birden çok model yayımlanabilir. Örneğin Meta'nın Llama 3 8B taban modeli ile onun sohbet için ayarlanmış "Instruct" sürümü aynı mimariyi paylaşır; farkları ağırlıklardadır. [Taban modeller](./base-models) ve [talimatla ayarlanmış modeller](./instruction-tuned-models) konuları bu farkı anlatır.

::: tip Akılda tutun
Mimari, hesaplamanın tarifidir; ağırlıklar, tarifteki sayılardır. Modelin bildikleri ağırlıklarda durur, mimari ise bu sayıların nasıl kullanılacağını belirler.
:::

## Büyük resim: metinden sonraki token'a

Bugünkü LLM'lerin neredeyse hepsi **Transformer** adlı bir mimarinin bir türünü kullanır. Transformer, 2017'de Google araştırmacılarının yayımladığı "Attention Is All You Need" makalesinde tanıtıldı. Asıl makale, çeviri için iki parçalı bir tasarım önerdi: metni okuyan bir **kodlayıcı** (**encoder**) ve çeviriyi yazan bir **kod çözücü** (**decoder**). GPT, Llama, Mistral, Qwen ve Gemma gibi metin üreten modeller ise bu tasarımın yalnızca kod çözücü yarısını kullanır. Bu modellere [yalnızca kod çözücü modeller](./decoder-only-models) (**decoder-only**) denir. Bu sayfa bu türü anlatır.

Yalnızca kod çözücü bir LLM'in yaptığı tek iş şudur: bir metni alır ve o metnin devamında gelebilecek parça için bir olasılık listesi üretir. Bu işe [sonraki token tahmini](./next-token-prediction) denir. Bu tahmin, aşağıdaki hattan geçerek yapılır:

<LlmArchitecturePipelineDiagram />

Hattın dört ana durağı vardır:

1. **Tokenizer:** Metni token denen parçalara böler ve her parçaya bir numara verir.
2. **Gömme tablosu:** Her numarayı bir sayı listesine, yani bir vektöre çevirir.
3. **Transformer blokları:** Vektörleri art arda gelen N blokta işler. Her blokta token'lar birbirinden bilgi alır ve her token kendi başına biraz daha işlenir.
4. **Çıktı başlığı:** Son token'ın vektörünü, sözlükteki her token için bir skora çevirir. Bu skorlar olasılıklara dönüştürülür ve bir sonraki token seçilir.

Şimdi bu durakları "Kedi halının üstünde" cümlesiyle tek tek izleyelim. Bu sayfadaki bütün Python örnekleri oyuncak bir modeldir: sözlüğü sekiz parçadan oluşur ve sayıları ya elle ya da sabit tohumlu bir rastgele sayı üreteciyle seçilmiştir. Amaç gerçek bir model kurmak değil, parçaların ne yaptığını görmektir.

::: tip Akılda tutun
Yalnızca kod çözücü bir LLM dört duraktan oluşur: tokenizer, gömme tablosu, N Transformer bloğu ve çıktı başlığı. Hattın sonunda tek bir şey çıkar: sonraki token için olasılıklar.
:::

## 1. Tokenizer: metni parçalara bölmek

Model harfleri ya da kelimeleri doğrudan görmez. Önce metin, **token** denen parçalara bölünür. Türkçede "belirteç" sözcüğü de kullanılır; bu notlarda "token" diyeceğiz. Bir token bir kelime, bir kelimenin parçası, bir ek, bir noktalama işareti ya da bir boşlukla başlayan bir kelime olabilir. Metni parçalayan programa **tokenizer** denir.

Tokenizer'ın elinde sabit bir liste vardır: modelin tanıdığı bütün parçalar. Bu listeye [sözlük](./vocabulary-size) (**vocabulary**) denir. Listedeki her parçanın sıra numarası, o token'ın **kimliğidir** (**token ID**). Model aslında metni değil, bu numaraları alır.

Aşağıdaki oyuncak tokenizer, sekiz parçalık bir sözlükle çalışır. Her adımda metnin başına uyan en uzun parçayı seçer:

```python
sozluk = ["Kedi", " halı", "nın", " üstünde", " uyuyor", " köpek", " masa", "."]
kimlik = {parca: i for i, parca in enumerate(sozluk)}

def tokenlere_bol(metin):
    tokenler = []
    while metin:
        for parca in sorted(sozluk, key=len, reverse=True):  # önce uzun parçalar
            if metin.startswith(parca):
                tokenler.append(parca)
                metin = metin[len(parca):]                   # kalan metne geç
                break
        else:
            raise ValueError(f"sözlükte olmayan metin: {metin!r}")
    return tokenler

tokenler = tokenlere_bol("Kedi halının üstünde")
print(tokenler)                       # → ['Kedi', ' halı', 'nın', ' üstünde']
print([kimlik[t] for t in tokenler])  # → [0, 1, 2, 3]
tokenlere_bol("Kuş")                  # ✗ ValueError: sözlükte olmayan metin: 'Kuş'
```

Üç kelimelik cümle dört token'a bölündü: "halının" kelimesi " halı" kökü ile "nın" ekine ayrıldı. Token'ların başındaki boşluk da token'ın bir parçasıdır; " halı" ile "halı" sözlükte iki ayrı girdi olabilir. Son satırda "Kuş" sözlükte olmadığı için oyuncak tokenizer hata verdi.

Gerçek tokenizer'lar bu hatayı vermez. Sözlüklerinde tek tek baytlar ya da karakterler de bulunur; tanımadıkları bir kelimeyi bu küçük parçalara bölerek yine de yazabilirler. Gerçek sözlükler de sekiz değil, on binlerce ya da yüz binlerce girdi içerir: Llama 3'ün sözlüğü 128.256 girdiliktir. Sözlüğün nasıl oluşturulduğunu [Tokenizasyon hattı](./tokenization-pipeline), boyutunun neyi değiştirdiğini [Sözlük boyutu](./vocabulary-size) konusu anlatır.

::: warning Model kelimeleri değil, token'ları görür
"Model metni okur" demek yanlış değildir ama eksiktir. Model yalnızca token kimliklerini görür. Bir kelimenin kaç harften oluştuğunu ya da içinde kaç tane "a" geçtiğini sorduğunuzda zorlanmasının bir nedeni budur: "halının" kelimesi model için iki numaradır, yedi harf değil.
:::

## 2. Gömme tablosu: numaradan vektöre

Token kimlikleri yalnızca sıra numarasıdır. 0 numaralı token ile 1 numaralı token arasında "yakınlık" yoktur; numaralar keyfidir. Modelin bir token üzerinde hesap yapabilmesi için her token'ı anlamlı bir sayı listesiyle temsil etmesi gerekir.

Bu sayı listesine **vektör** (**vector**) denir. Bir vektörü bir haritadaki konum gibi düşünebilirsiniz. Haritada bir şehrin konumu iki sayıyla verilir: enlem ve boylam. Birbirine yakın şehirlerin sayıları da birbirine yakındır. Bir LLM'de her token, iki değil binlerce sayıdan oluşan bir "konum" alır. Eğitim sırasında benzer işlerde kullanılan token'ların konumları birbirine yaklaşır. Token'ı temsil eden bu vektöre **gömme vektörü** (**embedding**) denir. Vektörler ve aralarındaki benzerliğin nasıl ölçüldüğü ilerideki bir bölümde ayrıntılı anlatılacak.

Bütün token'ların gömme vektörleri büyük bir tabloda durur: **gömme tablosu** (**embedding table**). Tablonun her satırı bir token'a aittir. Bir token'ın vektörünü bulmak, tablonun o numaralı satırına bakmak demektir. Hesap yoktur, yalnızca bakma vardır:

```python
import random

sozluk = ["Kedi", " halı", "nın", " üstünde", " uyuyor", " köpek", " masa", "."]
rng = random.Random(42)
GIZLI_BOYUT = 4
gomme_tablosu = [[round(rng.uniform(-1, 1), 2) for _ in range(GIZLI_BOYUT)]
                 for _ in sozluk]                      # 8 satır, her satırda 4 sayı

def gom(kimlikler):
    return [list(gomme_tablosu[i]) for i in kimlikler]  # her kimlik için bir satır

x = gom([0, 1, 2, 3])
for parca, vektor in zip(["Kedi", " halı", "nın", " üstünde"], x):
    print(f"{parca!r:12} {vektor}")
print(len(gomme_tablosu), "x", len(gomme_tablosu[0]))
```

```text
'Kedi'       [0.28, -0.95, -0.45, -0.55]
' halı'      [0.47, 0.35, 0.78, -0.83]
'nın'        [-0.16, -0.94, -0.56, 0.01]
' üstünde'   [-0.95, -0.6, 0.3, 0.09]
8 x 4
```

Oyuncak tablomuz 8 satır ve 4 sütundan oluşur: sözlükteki 8 token'ın her biri için 4 sayı. Sayılar rastgeledir, çünkü model eğitilmedi. Gerçek bir modelde bu sayılar eğitimle ayarlanır ve anlam taşımaya başlar.

Her token'ı temsil eden vektördeki sayı adedine [gizli boyut](./hidden-dimensions) (**hidden dimension**) denir. Oyuncak modelimizde gizli boyut 4'tür; Llama 3 8B'de 4.096'dır. Gömme tablosunun boyu her zaman "sözlük boyutu × gizli boyut" kadardır. Llama 3 8B için bu 128.256 × 4.096, yani yaklaşık 525 milyon sayıdır.

### Konum bilgisi

Gömme tablosu bir token'a her zaman aynı vektörü verir. "Kedi" cümlenin başında da sonunda da aynı satırdan gelir. Oysa "Kedi köpeği kovaladı" ile "Köpek kediyi kovaladı" arasındaki fark tam da sıradadır. Model, token'ların sırasını ayrıca öğrenmek zorundadır.

Bunun için modele konum bilgisi (**positional information**) verilir. Eski modellerde, örneğin GPT-2'de, her konum için ayrı bir öğrenilmiş vektör vardı ve bu vektör token'ın vektörüne eklenirdi. Llama 3 gibi yeni modellerin çoğu ise **RoPE** (**rotary position embedding**) adlı bir yöntem kullanır. RoPE konumu vektöre eklemez; dikkat hesabının içinde, vektörleri konuma göre belli bir açıyla döndürür. Ayrıntısı bu bölümün konusu değil. Bilmeniz gereken şu: konum bilgisinin nasıl verildiği, modelin ne kadar uzun metinlerle çalışabileceğini doğrudan etkiler. Bu konu [Bağlam uzunluğu](./context-length) sayfasında ele alınıyor.

::: tip Akılda tutun
Gömme tablosu, her token kimliğini bir vektöre çeviren büyük bir tablodur; boyu sözlük boyutu × gizli boyuttur. Sıra bilgisi bu tabloda yoktur, modele ayrıca verilir.
:::

## 3. Transformer blokları

Gömme tablosundan çıkan vektörler henüz yalnızca token'ların kendisini temsil eder. "nın" token'ının vektörü, o ekin hangi kelimeye bağlandığını bilmez. Modelin asıl işi, bu vektörleri bağlama göre zenginleştirmektir. Bu iş art arda dizilmiş **Transformer bloklarında** yapılır. Bloklara **katman** (**layer**) da denir.

Her blok iki adımdan oluşur:

1. **Dikkat** (**attention**): Her token, kendinden önceki token'lara "bakar" ve onlardan bilgi toplar. "nın" token'ı bu adımda " halı" token'ından bilgi alabilir ve "bu ek halıya bağlı" bilgisini kendi vektörüne katabilir. Bir token yalnızca kendisine ve önceki token'lara bakabilir; sonrakileri göremez, çünkü metin üretilirken sonrakiler henüz yazılmamıştır. Ayrıntılar [Dikkat başlıkları](./attention-heads) konusunda.
2. **İleri besleme ağı** (**feed-forward network**, kısaca **FFN**): Her token'ın vektörü, diğer token'lara bakılmadan, kendi başına bir dizi hesaptan geçer. Bu adım, modelin eğitimde öğrendiği kalıpları token'a uyguladığı yer olarak düşünülebilir.

Bu iki adımın içinde **matris çarpımı** (**matrix multiplication**) denen işlem yapılır. Matris çarpımı, bir vektördeki sayıları bir tablo dolusu ağırlıkla çarpıp toplayarak yeni bir vektör üretmektir. Bir yemek tarifinde malzemeleri farklı oranlarda karıştırıp yeni bir karışım elde etmeye benzer: ağırlıklar oranlardır. Modelin parametrelerinin neredeyse hepsi bu tablolardadır. Matris çarpımı ilerideki bir bölümde ayrıntılı anlatılacak.

Bloklarla ilgili iki önemli kural vardır:

- **Bloklar vektörlerin boyunu değiştirmez.** 4 sayılık bir vektör bloğa girer, 4 sayılık bir vektör çıkar. Bu sayede bloklar üst üste istenildiği kadar dizilebilir.
- **Bloklar vektörü silip yeniden yazmaz, üzerine ekler.** Her blok, girdiği vektöre küçük bir düzeltme ekler. Bu yapıya **artık bağlantı** (**residual connection**) denir. Vektörün bloktan bloğa taşındığı bu yola da **artık akış** (**residual stream**) denir.

Bütün bloklar aynı yapıdadır, ama her birinin ağırlıkları farklıdır. Llama 3 8B'de 32 blok vardır. Bir bloğun içini ve derinliğin ne işe yaradığını [Model katmanları](./model-layers) konusu anlatır.

::: tip Akılda tutun
Transformer blokları, token vektörlerini bağlama göre zenginleştirir. Her blokta önce dikkat (token'lar arası bilgi), sonra ileri besleme (her token kendi başına) çalışır. Vektörlerin boyu bloklar boyunca hiç değişmez.
:::

## 4. Çıktı başlığı, logitler ve softmax

Son bloktan çıkan vektörlerin her biri bir token'a aittir. Sonraki token'ı tahmin etmek için yalnızca **son token'ın** vektörü kullanılır. "Kedi halının üstünde" için bu, " üstünde" token'ının vektörüdür. Bu vektör 32 blok boyunca bütün cümleden bilgi topladığı için artık cümlenin tamamını özetler.

**Çıktı başlığı** (**output head**, bazen **LM head**) bu vektörü sözlükteki her token için bir skora çevirir. Skorlar, son vektör ile her token'a ait bir ağırlık satırı arasındaki benzerlikten hesaplanır. Llama 3 8B'de sözlükte 128.256 token olduğu için çıktı başlığı her adımda 128.256 skor üretir. Bu ham skorlara [logit](./logits) denir. Logitler negatif ya da çok büyük olabilir; henüz olasılık değildirler.

Logitleri olasılığa çeviren işleme [softmax](./softmax) denir. Softmax her skoru pozitif bir sayıya çevirir ve hepsini toplamları 1 olacak biçimde ölçekler. Büyük skor büyük olasılık demektir. Sonuçta elimizde "sonraki token şu olasılıkla ' uyuyor', şu olasılıkla ' masa'..." diyen bir liste olur. Bu listeden bir token'ın nasıl seçileceği [Örnekleme](./sampling) konusunun işidir: en olasıyı seçmek de bir yöntemdir, olasılıklara göre zar atmak da.

Bazı modellerde çıktı başlığı, gömme tablosuyla aynı sayıları kullanır. Buna **ağırlık bağlama** (**weight tying**) denir. GPT-2 böyle çalışır. Llama 3 8B'de ise iki ayrı tablo vardır; yapılandırma dosyasında `tie_word_embeddings` değeri `false` olarak yazılıdır.

## Hepsi bir arada: oyuncak bir model

Şimdi dört durağı tek bir programda birleştirelim. Aşağıdaki kodda bloğun yaptığı iş çok basitleştirildi: her token, kendisi dahil önceki token'ların ortalamasını alır ve bunun yarısını kendi vektörüne ekler. Bu, dikkatin "önceki token'lardan bilgi topla" fikrinin en kaba biçimidir. Çıktı başlığı, ağırlık bağlama yaparak gömme tablosunun satırlarını kullanır:

```python
import math
import random

sozluk = ["Kedi", " halı", "nın", " üstünde", " uyuyor", " köpek", " masa", "."]
rng = random.Random(42)
GIZLI_BOYUT = 4
gomme_tablosu = [[round(rng.uniform(-1, 1), 2) for _ in range(GIZLI_BOYUT)]
                 for _ in sozluk]

def gom(kimlikler):
    return [list(gomme_tablosu[i]) for i in kimlikler]

def blok(vektorler):
    yeni = []
    for i, v in enumerate(vektorler):
        gorulen = vektorler[: i + 1]                     # kendisi ve öncekiler
        ortalama = [sum(sutun) / len(gorulen) for sutun in zip(*gorulen)]
        yeni.append([a + 0.5 * b for a, b in zip(v, ortalama)])  # üzerine ekle
    return yeni

def cikti_basligi(v):
    return [sum(a * b for a, b in zip(v, satir)) for satir in gomme_tablosu]

def softmax(skorlar):
    en_buyuk = max(skorlar)
    usler = [math.exp(s - en_buyuk) for s in skorlar]
    toplam = sum(usler)
    return [u / toplam for u in usler]

x = gom([0, 1, 2, 3])                  # Kedi, halı, nın, üstünde
for _ in range(2):                     # N = 2 blok
    x = blok(x)
olasiliklar = softmax(cikti_basligi(x[-1]))   # yalnızca son token'ın vektörü
siralama = sorted(zip(sozluk, olasiliklar), key=lambda cift: -cift[1])
for parca, p in siralama[:3]:
    print(f"{parca!r:12} {p:.2f}")
print(round(sum(olasiliklar), 6))
```

```text
' üstünde'   0.36
'nın'        0.20
'Kedi'       0.17
1.0
```

Program sırasıyla şunları yaptı:

1. Dört token kimliğini gömme tablosundan dört vektöre çevirdi.
2. Vektörleri iki bloktan geçirdi. Her blokta her token, önceki token'lardan bilgi alarak değişti. `vektorler[: i + 1]` dilimi, bir token'ın sonraki token'ları görmemesini sağlıyor.
3. Son token'ın vektöründen sözlükteki 8 token için 8 skor üretti.
4. Softmax ile skorları olasılığa çevirdi. Son satır, olasılıkların toplamının 1 olduğunu doğruluyor.

Sonuç ilginç: model en yüksek olasılığı (0,36) yine " üstünde" token'ına verdi. "Kedi halının üstünde üstünde" anlamsız bir devamdır. Bunun nedeni modelin eğitilmemiş olmasıdır. Rastgele sayılarla çalışan bir model, son token'ın vektörüne en çok benzeyen satırı, yani kendisini seçti. Eğitim, ağırlıkları milyarlarca örnek üzerinde ayarlayarak bu olasılığı " uyuyor" gibi anlamlı devamlara kaydırır. Mimari aynı kalır, değişen yalnızca sayılardır. Eğitimin nasıl yapıldığını [Ön eğitim](./pretraining) konusu anlatır.

::: tip Akılda tutun
Eğitilmemiş bir model de bütün hattı çalıştırır ve bir olasılık listesi üretir. Listeyi anlamlı yapan şey mimari değil, eğitilmiş ağırlıklardır.
:::

## Üretim döngüsü: cevap neden token token yazılır?

Hattın bir kez çalışması yalnızca **bir** token üretir. Bir cümlelik cevap için hat defalarca çalışır:

1. Prompt token'lara bölünür ve hattan geçer.
2. Çıkan olasılıklardan bir token seçilir, örneğin " uyuyor".
3. Bu token metnin sonuna eklenir: "Kedi halının üstünde uyuyor".
4. Uzayan metin yeniden hattan geçer ve bir sonraki token seçilir, örneğin ".".
5. Model bir bitiş token'ı üretene ya da bir sınıra ulaşılana kadar bu tekrarlanır.

Modelin her yeni token'ı kendi önceki çıktısına dayanarak üretmesine **özbağlanımlı** (**autoregressive**) üretim denir. Ayrıntıları [Özbağlanımlı modelleme](./autoregressive-modeling) konusunda. Sohbet uygulamalarında cevabın ekrana kelime kelime akmasının nedeni budur: model gerçekten de cevabı parça parça üretir.

Her adımda bütün metni baştan hesaplamak israf olurdu, çünkü önceki token'ların blok içindeki ara sonuçları değişmez. Bu yüzden üretim sırasında bu ara sonuçlar saklanır. Bu belleğe **KV önbelleği** (**KV cache**) denir. KV önbelleği bağlam uzadıkça büyür ve uzun sohbetlerin neden pahalı olduğunu açıklar. Ayrıntılar [Dikkat başlıkları](./attention-heads) ve [Bağlam uzunluğu](./context-length) konularında.

Eğitilmiş bir modeli çalıştırıp çıktı almaya **çıkarım** (**inference**) denir. Bu sözcük [Çıkarım motorları](../03-fundamentals/inference-engines) konusundaki mantıksal çıkarımla aynı değildir. Orada çıkarım, kurallardan yeni olgular türetmekti. LLM dünyasında ise "çıkarım", eğitim bittikten sonra modelin kullanılması anlamına gelir.

::: warning Model önceki sohbetleri hatırlamaz
Hat her istekte sıfırdan çalışır. Model, sizinle önceki konuşmasını kendi içinde saklamaz; ağırlıkları kullanım sırasında değişmez. Sohbet uygulamaları, önceki mesajları her yeni istekte prompt'a yeniden ekler. Model "hatırlıyor" gibi görünür, çünkü geçmiş her seferinde ona yeniden okutulur. Bu geçmişin sığabileceği alan [bağlam penceresi](./context-length) ile sınırlıdır.
:::

## Mimariyi tanımlayan sayılar

Bir modelin mimarisi, hangi parçaların kullanıldığının yanında birkaç sayıyla tanımlanır. Bu sayılara **üst parametre** (**hyperparameter**) denir: eğitimle öğrenilmezler, model kurulmadan önce seçilirler. Açık ağırlıklı modellerde bu sayılar genellikle `config.json` adlı bir dosyada yayımlanır. Llama 3 8B'nin yapılandırma dosyasından birkaç satır:

```json
{
  "hidden_size": 4096,
  "intermediate_size": 14336,
  "max_position_embeddings": 8192,
  "num_attention_heads": 32,
  "num_hidden_layers": 32,
  "num_key_value_heads": 8,
  "rope_theta": 500000.0,
  "tie_word_embeddings": false,
  "vocab_size": 128256
}
```

Her satırın ne anlattığını ve bu bölümde hangi sayfada işlendiğini bir tabloda toplayalım:

| Alan | Llama 3 8B | Anlamı | Ayrıntı |
| --- | --- | --- | --- |
| `vocab_size` | 128.256 | Sözlükteki token sayısı | [Sözlük boyutu](./vocabulary-size) |
| `hidden_size` | 4.096 | Her token vektöründeki sayı adedi | [Gizli boyut](./hidden-dimensions) |
| `num_hidden_layers` | 32 | Transformer bloğu sayısı | [Model katmanları](./model-layers) |
| `num_attention_heads` | 32 | Her bloktaki dikkat başlığı sayısı | [Dikkat başlıkları](./attention-heads) |
| `num_key_value_heads` | 8 | Paylaşılan anahtar-değer başlığı sayısı (GQA) | [Dikkat başlıkları](./attention-heads) |
| `intermediate_size` | 14.336 | İleri besleme ağının iç genişliği | [Model katmanları](./model-layers) |
| `max_position_embeddings` | 8.192 | Eğitimde kullanılan en uzun dizi | [Bağlam uzunluğu](./context-length) |
| `rope_theta` | 500.000 | RoPE konum yönteminin bir ayarı | [Bağlam uzunluğu](./context-length) |

Aynı alanları başka modellerde karşılaştırmak, mimarinin ne kadar ortak olduğunu gösterir:

| Model | Sözlük | Gizli boyut | Blok | Dikkat başlığı | Bağlam |
| --- | --- | --- | --- | --- | --- |
| GPT-2 küçük (2019) | 50.257 | 768 | 12 | 12 | 1.024 |
| Mistral 7B (2023) | 32.000 | 4.096 | 32 | 32 (8 KV) | 8.192 |
| Llama 3 8B (2024) | 128.256 | 4.096 | 32 | 32 (8 KV) | 8.192 |
| Llama 3.1 8B (2024) | 128.256 | 4.096 | 32 | 32 (8 KV) | 131.072 |

Tablodaki değerler, modellerin teknik raporlarından ve Hugging Face'teki yapılandırma dosyalarından alındı. Mistral 7B ve Llama 3 8B neredeyse aynı iskelete sahiptir; en büyük fark sözlük boyutundadır. Llama 3.1 8B ise Llama 3 8B ile aynı iskeleti korur, ama 23 Temmuz 2024'te yayımlanırken bağlam uzunluğu 8.192'den 131.072 token'a (kısaca "128K") çıkarıldı.

"7B" ve "8B" gibi adlar, modelin yaklaşık parametre sayısını milyar (**billion**) cinsinden söyler: 8B, yaklaşık 8 milyar parametre demektir. Bu sayının yapılandırmadan nasıl çıktığını şimdi göreceğiz.

::: tip Akılda tutun
Bir LLM'in mimarisi, birkaç sayıyla özetlenir: sözlük boyutu, gizli boyut, blok sayısı, dikkat başlığı sayısı, ileri besleme genişliği ve bağlam uzunluğu. Bir modelin yapılandırma dosyasını okuyabilmek, o modeli tanımanın ilk adımıdır.
:::

## Parametreler nerede durur?

Yapılandırmadaki sayılardan modelin toplam parametre sayısı hesaplanabilir. Aşağıdaki fonksiyon, Llama tipi bir modelin her parçasındaki ağırlık tablolarını sayar. Ayrıntılarını şimdilik bilmeniz gerekmez; her satır "bu parçada şu boyutta bir tablo var" der:

```python
def llama_parametreleri(sozluk, gizli, katman, baslik, kv_baslik, ara):
    baslik_boyutu = gizli // baslik
    kv_genisligi = kv_baslik * baslik_boyutu
    gomme = sozluk * gizli                                   # gömme tablosu
    dikkat = gizli * gizli * 2 + gizli * kv_genisligi * 2    # sorgu, çıktı, anahtar, değer
    ileri_besleme = 3 * gizli * ara                          # üç tablo
    normlar = 2 * gizli                                      # iki normalizasyon
    blok = dikkat + ileri_besleme + normlar
    cikti = sozluk * gizli                                   # çıktı başlığı
    toplam = gomme + katman * blok + gizli + cikti           # + son normalizasyon
    return gomme, katman * blok, cikti, toplam

gomme, bloklar, cikti, toplam = llama_parametreleri(
    sozluk=128_256, gizli=4096, katman=32, baslik=32, kv_baslik=8, ara=14_336)
print(f"gömme tablosu : {gomme:>13,}  %{100 * gomme / toplam:.1f}")
print(f"32 blok       : {bloklar:>13,}  %{100 * bloklar / toplam:.1f}")
print(f"çıktı başlığı : {cikti:>13,}  %{100 * cikti / toplam:.1f}")
print(f"toplam        : {toplam:>13,}")
```

```text
gömme tablosu :   525,336,576  %6.5
32 blok       : 6,979,584,000  %86.9
çıktı başlığı :   525,336,576  %6.5
toplam        : 8,030,261,248
```

Toplam yaklaşık 8,03 milyar çıktı; modelin adındaki "8B" buradan gelir. Hesap, yalnızca yapılandırma dosyasındaki yedi sayıyla yapıldı. Python'un çıktısında binlik ayırıcı olarak virgül, ondalık ayırıcı olarak nokta kullanılıyor; metinde bunları Türkçe yazımla veriyoruz.

<LlmArchitectureParamShareDiagram />

Sonuçtan iki ders çıkar:

- **Parametrelerin büyük çoğunluğu bloklardadır.** Llama 3 8B'de bu oran yüzde 87'dir. Her blok yaklaşık 218 milyon parametre taşır ve bunun da yaklaşık beşte dördü ileri besleme ağındadır.
- **Sözlük boyutu küçük modellerde önemli bir pay tutar.** Gömme tablosu ve çıktı başlığı birlikte yaklaşık 1,05 milyar parametre eder. Daha küçük bir modelde bu pay çok daha büyük olabilir. [Sözlük boyutu](./vocabulary-size) konusu bunu örneklerle gösterir.

Parametre sayısının bellekte ne kadar yer tuttuğu ise sayıların hangi hassasiyette saklandığına bağlıdır. Her parametre BF16 biçiminde 2 bayt tutar; 8,03 milyar parametre yaklaşık 16 GB eder. Bu konu [Model ağırlıkları](./model-weights) sayfasında anlatılıyor.

## Eğitim ve çıkarım aynı mimariyi kullanır

Eğitim sırasında da veri aynı hattan geçer. Fark şudur: eğitimde doğru cevap bilinir. Model "Kedi halının üstünde" metnini görür ve sonraki token için olasılıklar üretir. Eğitim verisinde gerçekten " uyuyor" geliyorsa, modelin " uyuyor" token'ına verdiği olasılığın ne kadar düşük olduğu ölçülür. Bu ölçüye **kayıp** (**loss**) denir. Ardından ağırlıklar, kaybı biraz azaltacak yönde çok küçük miktarlarda değiştirilir. Hangi yöne değiştirileceğini **gradyan** (**gradient**) denen bir hesap söyler. Bir dağda gözü kapalı en alçak noktayı arayan birinin ayağıyla eğimi yoklayıp aşağı doğru küçük adımlar atmasına benzer. Kayıp ve gradyan ilerideki bir bölümde ayrıntılı anlatılacak.

Eğitimde bir fark daha vardır: metnin bütün konumları için tahmin aynı anda yapılır. "Kedi" token'ından sonra ne geleceği, "Kedi halı" metninden sonra ne geleceği ve diğerleri tek geçişte hesaplanır. Bu, dikkat adımında bir token'ın sonraki token'ları görememesi sayesinde mümkündür. Her konum, yalnızca kendinden öncekilerle tahmin yapıyormuş gibi davranır.

## Mimari aileleri

Bu sayfada anlatılan yalnızca kod çözücü tasarım, metin üreten LLM'lerde baskın tasarımdır. Ama Transformer'ın başka kullanımları da vardır:

| Aile | Ne yapar? | Örnek | Ayrıntı |
| --- | --- | --- | --- |
| Yalnızca kod çözücü | Metni soldan sağa okur, sonraki token'ı tahmin eder | GPT, Llama, Mistral, Qwen, Gemma | [Yalnızca kod çözücü modeller](./decoder-only-models), [GPT mimarisi](./gpt-architecture), [LLaMA mimarisi](./llama-architecture) |
| Yalnızca kodlayıcı | Metnin tamamını iki yönlü okur, metni anlamaya ve sınıflandırmaya yönelir | BERT | [BERT mimarisi](./bert-architecture) |
| Kodlayıcı-kod çözücü | Bir metni okuyup başka bir metin yazar (çeviri, özet) | T5 | [Kodlayıcı-kod çözücü modeller](./encoder-decoder-models), [T5 mimarisi](./t5-architecture) |

Yalnızca kod çözücü ailenin içinde de çeşitler vardır. En önemlisi [uzman karışımı](./mixture-of-experts) (**MoE**) tasarımıdır. MoE modellerinde her bloktaki ileri besleme ağı birkaç "uzmana" bölünür ve her token için bunların yalnızca birkaçı çalışır. Hattın genel şekli aynı kalır: tokenizer, gömme, bloklar, çıktı başlığı. Mixtral ve DeepSeek'in bu fikri nasıl uyguladığını [Mixtral mimarisi](./mixtral-architecture) ve [DeepSeek mimarisi](./deepseek-architecture) konuları anlatır.

Kapalı ağırlıklı modellerde, örneğin Claude ve Gemini'de, mimarinin ayrıntıları kamuya açık değildir. Bu modellerin de Transformer tabanlı olduğu bilinir, ama blok sayısı ya da gizli boyut gibi sayılar yayımlanmaz. Bilinenler ve bilinmeyenler [Claude ve Gemini mimarisi](./closed-model-architectures) konusunda.

## Sık yapılan hatalar

::: warning Aynı parametre sayısı, aynı mimari demek değildir
İki "7B" model çok farklı kurulmuş olabilir: biri daha az ama daha geniş blok, öteki daha çok ama daha dar blok kullanabilir; birinin sözlüğü 32 bin, ötekininki 150 bin olabilir. Parametre sayısı modelin büyüklüğünü söyler, iç yapısını söylemez. Modelleri karşılaştırırken yapılandırma dosyasına bakın.
:::

::: warning Mimari tek başına kaliteyi belirlemez
Llama 3 8B ile Mistral 7B'nin iskeletleri çok benzerdir, ama farklı verilerle, farklı sürelerde eğitilmiştir. İki model arasındaki farkın büyük kısmı veri ve eğitimden gelir. "Şu model şu mimariyi kullanıyor, o halde daha iyidir" çıkarımı genellikle yanlıştır. Değerlendirme yöntemleri [Model değerlendirme ve doğrulama](./model-evaluation) konusunda.
:::

::: warning Çıktı başlığı tek bir cevap üretmez
Hattın sonunda bir kelime değil, bütün sözlük üzerinde bir olasılık listesi çıkar. Aynı prompt'a farklı cevaplar almanızın nedeni, bu listeden token seçilirken rastgelelik kullanılmasıdır. [Sıcaklık](./temperature) gibi ayarlar mimariyi değil, bu seçimi değiştirir.
:::

::: danger Mimari kodu da bir koddur
Hugging Face Transformers kütüphanesi, tanıdığı mimarileri kendi kodlarıyla çalıştırır. Kütüphanenin tanımadığı özel bir mimari ise modelin deposundaki Python dosyalarıyla gelir ve yüklenirken `trust_remote_code=True` ayarı ister. Bu ayar, o depodaki kodu bilgisayarınızda çalıştırmak demektir. Kütüphanenin belgeleri de özel modelleri yüklerken ekstra dikkat gösterilmesini ve kodun değişmesine karşı belirli bir sürümün (commit) sabitlenmesini önerir. Kaynağını tanımadığınız bir depoda bu ayarı açmayın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Mimari | architecture | Modelin parçalarını, sırasını ve boyutlarını tanımlayan hesaplama tarifi. |
| Ağırlık, parametre | weight, parameter | Eğitimle ayarlanan sayılar; modelin bilgisi bunlarda durur. |
| Transformer | Transformer | 2017'de tanıtılan, dikkat mekanizmasına dayanan sinir ağı mimarisi. |
| Yalnızca kod çözücü | decoder-only | Metni soldan sağa okuyup sonraki token'ı tahmin eden Transformer türü. |
| Token | token | Metnin modelin işlediği parçası; Türkçede belirteç. |
| Tokenizer | tokenizer | Metni token'lara bölüp her birine kimlik veren program. |
| Sözlük | vocabulary | Modelin tanıdığı bütün token'ların listesi. |
| Gömme vektörü | embedding | Bir token'ı temsil eden sayı listesi. |
| Gizli boyut | hidden dimension | Her token vektöründeki sayı adedi. |
| Blok, katman | block, layer | Dikkat ve ileri besleme adımlarından oluşan, art arda dizilen birim. |
| Artık bağlantı | residual connection | Bloğun sonucunu vektörün üzerine ekleyen bağlantı. |
| Çıktı başlığı | output head, LM head | Son vektörü sözlükteki her token için bir skora çeviren katman. |
| Logit | logit | Softmax'tan önceki ham skor. |
| Özbağlanımlı üretim | autoregressive generation | Her yeni token'ın önceki çıktıya eklenerek üretilmesi. |
| Çıkarım | inference | Eğitilmiş modelin çalıştırılıp çıktı alınması. |
| Üst parametre | hyperparameter | Eğitimden önce seçilen yapı sayıları: blok sayısı, gizli boyut gibi. |

## Özet

::: tip Özet
- Mimari hesaplamanın tarifidir, ağırlıklar tarifteki sayılardır. Modelin bildikleri ağırlıklarda durur.
- Yalnızca kod çözücü bir LLM dört duraktan oluşur: tokenizer, gömme tablosu, N Transformer bloğu ve çıktı başlığı.
- Tokenizer metni token kimliklerine çevirir; gömme tablosu her kimliği gizli boyut uzunluğunda bir vektöre çevirir.
- Her blokta önce dikkat (token'lar arası bilgi), sonra ileri besleme (her token kendi başına) çalışır. Vektörlerin boyu değişmez; bloklar vektörün üzerine ekleme yapar.
- Çıktı başlığı son token'ın vektöründen sözlük boyutunda logit üretir; softmax bunları olasılığa çevirir.
- Hat bir kez çalıştığında tek bir token üretir. Cevap, bu döngünün tekrarıyla token token yazılır.
- Llama 3 8B'nin yaklaşık 8,03 milyar parametresinin yüzde 87'si 32 bloktadır; gömme tablosu ve çıktı başlığı birlikte yüzde 13 tutar.
:::

## Kaynaklar

- [Vaswani ve diğerleri (2017), Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- [Llama Team, AI @ Meta (2024), The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)
- [Meta: Llama 3 model kartı (GitHub)](https://github.com/meta-llama/llama3/blob/main/MODEL_CARD.md)
- [Jiang ve diğerleri (2023), Mistral 7B](https://arxiv.org/abs/2310.06825)
- [Hugging Face: GPT-2 yapılandırma dosyası](https://huggingface.co/openai-community/gpt2/blob/main/config.json)
- [Hugging Face Transformers belgeleri: Loading models (özel modeller)](https://huggingface.co/docs/transformers/models)
