---
title: Model parametreleri (Model Parameters)
description: Parametrenin ne olduğu ve iki parametreli bir modelle öğrenmenin anlamı, parametre ile hiperparametre farkı, bir LLM'de parametrelerin bulunduğu yerler, küçük bir modelin Python ile sayılması, GPT-2 ve Llama 3.1 8B ile sağlama, 12·L·d² pratik kuralı, "7B" ve "70B" gibi adların anlamı, toplam ve etkin parametre farkı, parametre sayısının belirlediği ve belirlemediği şeyler.
---

# Model parametreleri (Model Parameters)

"Llama 3.1 8B", "Qwen3.8-27B", "gpt-oss-120b": model adlarındaki bu sayılar, modelin kaç parametresi olduğunu söyler. Parametreler, bir modelin eğitim sırasında öğrendiği sayılardır ve modelin bütün bilgisi bu sayılarda saklıdır. Bu sayfada bir parametrenin ne olduğunu iki parametreli küçük bir modelle görecek, sonra bir LLM'in parametrelerini Python ile tek tek sayacak ve "8B" gibi ifadelerin gerçekte neyi anlattığını öğreneceksiniz.

::: info Bu konuda
- Parametre nedir? İki parametreli bir modelle öğrenmenin anlamı
- Parametre ile hiperparametre arasındaki fark
- Bir LLM'de parametreler nerede durur?
- Küçük bir modelin parametrelerini Python ile saymak
- Hesabı GPT-2 ve Llama 3.1 8B ile sağlamak
- "7B", "70B" ne demek? Adlar ve gerçek sayılar
- Toplam ve etkin parametre: uzman karışımı modeller
- Parametre sayısı neyi belirler, neyi belirlemez?
:::

## Parametre nedir?

En basit örnekle başlayalım. Santigrat dereceyi Fahrenhayt'a çeviren bir "model" düşünün:

> F = a × C + b

Bu modelde iki tane ayarlanabilir sayı vardır: **a** ve **b**. Bunlara modelin **parametreleri** (**parameters**) denir. Doğru değerleri a = 1,8 ve b = 32'dir, ama modelin bunu bilmediğini varsayalım. Elimizde yalnızca birkaç ölçüm var: 0 °C'nin 32 °F, 100 °C'nin 212 °F olduğu gibi. Modelin işi, bu ölçümlere en iyi uyan a ve b değerlerini bulmaktır.

Bunu yapmanın en kaba yolu, birçok (a, b) çiftini denemek ve hatası en küçük olanı seçmektir. Bu, [Arama algoritmaları](../03-fundamentals/search-algorithms) konusunda gördüğünüz aramanın bir türüdür: aday çözümleri sırayla değerlendirip en iyisini seçeriz.

```python
olcumler = [(0, 32), (10, 50), (20, 68), (30, 86), (100, 212)]

def model(celsius, a, b):
    return a * celsius + b

def hata(a, b):
    return sum((model(c, a, b) - f) ** 2 for c, f in olcumler)

adaylar = [(a / 10, b) for a in range(10, 31) for b in range(0, 51)]
en_iyi = min(adaylar, key=lambda ab: hata(*ab))
print(len(adaylar), "aday denendi")   # → 1071 aday denendi
print("en iyi a, b:", en_iyi)         # → en iyi a, b: (1.8, 32)
print("hata:", hata(*en_iyi))         # → hata: 0.0
```

`hata` fonksiyonu, modelin her ölçümde ne kadar yanıldığını hesaplar. Farkın karesini alır, böylece eksi ve artı yöndeki hatalar birbirini götürmez, sonra hepsini toplar. `adaylar` listesi, a için 1,0'dan 3,0'a kadar 0,1 adımlı 21 değeri ve b için 0'dan 50'ye kadar 51 değeri birleştirir: 21 × 51 = 1.071 çift. `min` fonksiyonu bunlar arasından hatası en küçük olanı seçer. Sonuç (1,8, 32) çıkar ve bu değerlerle hata sıfırdır.

Bu küçük programda bir modelin "öğrenmesi" ne demekse o oldu: model, verilere bakarak kendi parametrelerinin değerlerini buldu. Bir LLM'in öğrenmesi de özünde aynı şeydir, ama iki büyük farkla:

- Parametre sayısı iki değil, milyarlardır. 8 milyar parametrenin her biri için yalnızca iki değer denesek bile 2^8.000.000.000 olasılık çıkar. Bütün olasılıkları denemek mümkün değildir.
- Bu yüzden LLM'ler parametreleri denemeyle değil, her parametreyi hatayı azaltacak yönde azar azar kaydırarak bulur. Hangi parametrenin hangi yöne kaydırılacağını söyleyen hesaba **gradyan** (**gradient**) denir. Karanlık bir tepede yokuş aşağı inmek için ayağınızla eğimi yoklamaya benzer. Gradyanlar ve eğitim adımı ilerideki bir bölümde ayrıntılı olarak anlatılacak; LLM eğitiminin genel akışını [Ön eğitim](./pretraining) konusunda bulabilirsiniz.

Bir LLM'de parametrelere çoğu zaman **ağırlık** (**weight**) da denir. İki sözcük günlük kullanımda aynı anlamda kullanılır. Ağırlıkların dosyalarda nasıl saklandığını [Model ağırlıkları](./model-weights) konusunda göreceksiniz.

::: tip Akılda tutun
Parametre, modelin eğitim sırasında kendi kendine ayarladığı bir sayıdır. Öğrenmek, bu sayıların veriye en iyi uyan değerlerini bulmaktır.
:::

## Parametre ile hiperparametre

Fahrenhayt modelinde a ve b'yi model buldu. Ama "a'yı 0,1 adımlarla 1,0 ile 3,0 arasında dene" kararını biz verdik. Modelin öğrenmediği, onu kuran kişinin seçtiği bu tür ayarlara **hiperparametre** (**hyperparameter**) denir.

| | Parametre | Hiperparametre |
| --- | --- | --- |
| Kim belirler? | Eğitim (model öğrenir) | Modeli kuran kişi |
| Fahrenhayt örneği | a, b | denenecek aralık ve adım |
| LLM örneği | ağırlıkların değerleri | katman sayısı, gizli boyut, sözlük boyutu, öğrenme hızı |
| Ne zaman değişir? | Eğitim boyunca sürekli | Eğitimden önce seçilir |

Katman sayısı ve **gizli boyut** (**hidden dimension**), yani modelin her token'ı temsil ettiği sayı listesinin uzunluğu, LLM'in en önemli hiperparametreleridir. Parametre sayısını bunlar belirler. Ayrıntılar [Model katmanları](./model-layers) ve [Gizli boyut](./hidden-dimensions) konularında.

::: warning API'deki "parametreler" model parametresi değildir
Bir API belgesinde sıcaklık (**temperature**), `top_p` ya da `max_tokens` için de "parametre" sözcüğü kullanılır. Bunlar bir fonksiyona verilen ayarlardır; modelin öğrendiği sayılar değildir. Sıcaklığı değiştirmek modelin tek bir ağırlığını bile değiştirmez; yalnızca cevabın nasıl seçileceğini etkiler ([Sıcaklık](./temperature), [Örnekleme](./sampling)). "8 milyar parametre" derken kastedilen ise modelin öğrendiği sayılardır.
:::

## Bir LLM'de parametreler nerede durur?

Bir LLM'in içi üç ana parçadan oluşur. Hepsinin ayrıntısı [Model mimarisi](./model-architecture) konusundadır; burada yalnızca parametrelerin nerede durduğuna bakıyoruz.

**1. Gömme tablosu.** Model metni token'lara böler ve her token'ı bir sayı listesine çevirir. Bu listeye **gömme vektörü** (**embedding**) denir. Bir sözlükteki her kelimenin yanına bir dizi koordinat yazılması gibi düşünebilirsiniz: anlamca yakın token'ların koordinatları da birbirine yakın olur. Gömme tablosu [Token gömme vektörleri](../16-embeddings-and-vector-databases/token-embeddings) konusunda ayrıntılı olarak anlatılır. Gömme tablosunda sözlükteki her token için bir satır, her satırda gizli boyut kadar sayı vardır. Sözlükte 1.000 token ve gizli boyut 64 ise tablo 1.000 × 64 = 64.000 parametre tutar.

**2. Bloklar.** Modelin asıl işi, art arda dizilmiş aynı yapıdaki bloklarda yapılır. Her blokta iki alt parça vardır: token'ların birbirine bakmasını sağlayan **dikkat** (**attention**) kısmı ([Dikkat başlıkları](./attention-heads)) ve her token'ı ayrı ayrı işleyen **ileri besleme** (**feed-forward**) kısmı. Bu iki kısmın parametreleri, **doğrusal katman** (**linear layer**) adı verilen yapılarda durur.

Doğrusal katman, bir sayı listesini başka bir sayı listesine çevirir. Her çıktı sayısı, bütün girdi sayılarının ağırlıklı bir toplamıdır, üstüne bir de **sapma** (**bias**) denen sabit bir sayı eklenir. Bir öğrencinin dönem notunu sınavların ağırlıklı ortalamasıyla hesaplamaya benzer: sınav notları girdi, ağırlıklar parametredir. Girdi 64, çıktı 256 sayıysa, her çıktı için 64 ağırlık ve 1 sapma gerekir:

> 64 × 256 + 256 = 16.640 parametre

Bu çarpma-toplama işlemine **matris çarpımı** (**matrix multiplication**) denir ve ilerideki bir bölümde ayrıntılı olarak anlatılacak. Parametre saymak için bilmeniz gereken tek kural şudur: bir doğrusal katman **girdi × çıktı** kadar ağırlık ve (varsa) **çıktı** kadar sapma tutar.

**3. Çıktı başı.** Son bloktan çıkan sayı listesi, sözlükteki her token için bir puana çevrilir ([Logit değerleri](./logits)). Bu da bir doğrusal katmandır: gizli boyut × sözlük boyutu kadar ağırlık. Bazı modeller bu katman için gömme tablosunu yeniden kullanır, yani aynı sayıları iki işte kullanır. Buna **ağırlık paylaşımı** (**weight tying**) denir. GPT-2 böyledir; Llama 3.1 8B ise iki ayrı tablo tutar.

Bunların yanında, sayıların ölçeğini dengede tutan küçük **normalizasyon** (**normalization**) katmanları vardır. Bunlar gizli boyut kadar (ya da iki katı kadar) parametre tutar; toplamın içinde çok küçük bir paydır.

## Küçük bir modelin parametrelerini saymak

Şimdi GPT-2 tarzında, oyuncak boyutunda bir modelin parametrelerini sayalım. Hiperparametreler şöyle:

- Sözlük: 1.000 token
- Gizli boyut: 64
- Katman (blok) sayısı: 2
- İleri beslemenin ara boyutu: 256 (gizli boyutun 4 katı)
- Bağlam uzunluğu: 128 token. GPT-2, her konum için ayrı bir gömme vektörü tutan bir **konum tablosu** (**positional embedding**) kullanır.

Her blokta dört doğrusal katman ve iki normalizasyon katmanı vardır. Dikkat kısmında, her token için üç ayrı vektör (sorgu Q, anahtar K, değer V; anlamları [Dikkat başlıkları](./attention-heads) konusunda) tek bir doğrusal katmanla birlikte üretilir, bu yüzden çıktı boyutu 3 × 64'tür. Ardından dikkatin sonucu bir çıkış katmanından geçer. İleri besleme kısmında önce 64'ten 256'ya genişleten, sonra 256'dan 64'e daraltan iki katman vardır. Her normalizasyon katmanında gizli boyut kadar çarpan ve gizli boyut kadar kaydırma, yani 2 × 64 parametre bulunur.

```python
def dogrusal(girdi, cikti, sapma=True):
    return girdi * cikti + (cikti if sapma else 0)

def kucuk_model(sozluk, boyut, katman, ara_boyut, baglam):
    gomme = sozluk * boyut                   # her token için bir satır
    konum = baglam * boyut                   # her konum için bir satır
    blok = (
        dogrusal(boyut, 3 * boyut)           # Q, K, V birlikte
        + dogrusal(boyut, boyut)             # dikkat çıkışı
        + dogrusal(boyut, ara_boyut)         # ileri besleme: genişlet
        + dogrusal(ara_boyut, boyut)         # ileri besleme: daralt
        + 2 * (2 * boyut)                    # iki normalizasyon katmanı
    )
    son_norm = 2 * boyut
    return {
        "gömme": gomme,
        "konum": konum,
        "bloklar": katman * blok,
        "son norm": son_norm,
        "toplam": gomme + konum + katman * blok + son_norm,
    }

for ad, sayi in kucuk_model(1000, 64, 2, 256, 128).items():
    print(f"{ad:9} {sayi:>8,}")
```

```text
gömme       64,000
konum        8,192
bloklar     99,968
son norm       128
toplam     172,288
```

`dogrusal` fonksiyonu, az önceki kuralın Python karşılığıdır: girdi × çıktı ağırlık, artı çıktı kadar sapma. `kucuk_model` her parçayı ayrı hesaplar. Bir blok 12.480 + 4.160 + 16.640 + 16.448 + 256 = 49.984 parametre tutar; iki blok 99.968 eder. Çıktı başı için ayrı bir satır yok, çünkü bu model GPT-2 gibi gömme tablosunu çıktıda yeniden kullanıyor. Toplam 172.288 parametredir.

<LlmTinyModelParamsDiagram />

Şekilde iki şey göze çarpıyor. Birincisi, bu küçük modelde gömme tablosu toplamın üçte birinden fazlasını tutar. Sözlük büyük, model küçük olduğunda gömme tablosu toplamı domine eder. İkincisi, bir bloğun içinde parametrelerin yaklaşık üçte ikisi ileri besleme kısmındadır.

## Hesabı gerçek modellerle sağlamak

Aynı fonksiyonu GPT-2'nin en küçük sürümünün hiperparametreleriyle çalıştıralım. Hugging Face'teki yapılandırma dosyasına göre bu model 50.257 token'lık bir sözlük, 768 gizli boyut, 12 blok ve 1.024 token'lık bağlam kullanır; ara boyut 768 × 4 = 3.072'dir.

```python
gpt2 = kucuk_model(50257, 768, 12, 3072, 1024)
print(f"{gpt2['toplam']:,}")   # → 124,439,808
```

124.439.808, yani yaklaşık 124 milyon. Hugging Face'teki model kartı da bu modeli "124M parametreli" olarak tanıtır. Yazdığımız on satırlık fonksiyon, gerçek bir modelin parametre sayısını tam olarak buldu.

Daha yeni bir modelle de deneyelim. Llama 3.1 8B'nin yapısı GPT-2'den birkaç noktada farklıdır: doğrusal katmanlarında sapma yoktur, konum tablosu yoktur, K ve V vektörleri Q'dan daha kısadır ([Dikkat başlıkları](./attention-heads) konusundaki gruplu sorgu dikkati), ileri besleme kısmında iki değil üç doğrusal katman vardır ([LLaMA mimarisi](./llama-architecture)) ve çıktı başı ayrı bir tablodur. Normalizasyon katmanlarında da yalnızca çarpan vardır, kaydırma yoktur. Yapılandırma dosyasına göre sözlük 128.256 token, gizli boyut 4.096, blok sayısı 32, ara boyut 14.336 ve K ile V'nin boyutu 1.024'tür.

```python
def llama_benzeri(sozluk, boyut, katman, ara_boyut, kv_boyutu):
    dikkat = boyut * boyut * 2 + boyut * kv_boyutu * 2   # Q ve çıkış, K ve V
    ileri = 3 * boyut * ara_boyut                        # üç doğrusal katman
    normlar = 2 * boyut
    blok = dikkat + ileri + normlar
    gomme = sozluk * boyut
    cikti_basi = sozluk * boyut                          # ayrı tablo
    return gomme + katman * blok + boyut + cikti_basi

toplam = llama_benzeri(128_256, 4096, 32, 14_336, 1024)
print(f"{toplam:,}")                 # → 8,030,261,248
print(f"{toplam / 1e9:.2f} milyar")  # → 8.03 milyar
```

Sonuç 8.030.261.248'dir ve Hugging Face'te yayımlanan ağırlık dosyalarındaki toplamla birebir aynıdır. Bu modelde parametrelerin yaklaşık yüzde 13'ü gömme tablosu ile çıktı başındadır (2 × 128.256 × 4.096 ≈ 1,05 milyar).

### Pratik kural: 12 · L · d²

Kaplan ve arkadaşlarının 2020 tarihli ölçekleme makalesi, GPT tarzı modeller için kullanışlı bir yaklaşım verir. Gömme tabloları hariç parametre sayısı yaklaşık olarak:

> N ≈ 12 × L × d²

Burada L blok sayısı, d gizli boyuttur. Kural, ara boyutun gizli boyutun 4 katı olduğunu varsayar ve sapma ile normalizasyon gibi küçük terimleri atlar. GPT-2 için 12 × 12 × 768² = 84.934.656 çıkar. Gerçek değer, toplamdan gömme ve konum tablolarını çıkarınca 85.056.000'dir. Fark binde 1,5'tir. Bu kural, bir modelin büyüklüğünü kafadan tahmin etmek için iyidir, ama Llama gibi farklı oranlar kullanan modellerde sapması artar. Örneğin Llama 3.1 8B için 12 × 32 × 4.096² ≈ 6,44 milyar verir; gömme dışındaki gerçek sayı yaklaşık 6,98 milyardır.

::: tip Akılda tutun
Bir modelin parametre sayısı, hiperparametrelerinden kesin olarak hesaplanabilir: her doğrusal katman girdi × çıktı ağırlık, her gömme tablosu satır × gizli boyut sayı tutar. Hızlı tahmin için 12 · L · d² kuralını kullanın.
:::

## "7B", "70B" ne demek?

Model adlarındaki **B**, İngilizce "billion", yani **milyar** demektir. **M** milyon (**million**), **T** trilyon (**trillion**) demektir. "8B", 8 milyar parametre anlamına gelir. Türkçe metinlerde de çoğu zaman bu İngilizce kısaltmalar kullanılır.

Büyük sayıları bu biçimde yazan küçük bir fonksiyon:

```python
def okunur(sayi):
    for esik, harf in [(1e12, "T"), (1e9, "B"), (1e6, "M"), (1e3, "K")]:
        if sayi >= esik:
            return f"{sayi / esik:.1f}{harf}"
    return str(sayi)

for sayi in [172_288, 124_439_808, 6_738_417_664, 8_030_261_248, 1_598_839_674_782]:
    print(f"{sayi:>17,}  {okunur(sayi)}")
```

```text
          172,288  172.3K
      124,439,808  124.4M
    6,738,417,664  6.7B
    8,030,261,248  8.0B
1,598,839,674,782  1.6T
```

Fonksiyon, eşikleri büyükten küçüğe dener ve sayının geçtiği ilk eşiğe böler. 6.738.417.664 parametreli model Llama 2 7B'dir; adı "7B" olsa da gerçek sayısı 6,7 milyardır. 1,6 trilyonluk sayı ise DeepSeek-V4-Pro'nun Hugging Face'teki toplamıdır.

Adlardaki sayı yuvarlanmış bir etikettir. Gerçek sayılar Hugging Face'teki model kartlarında ya da dosya bilgilerinde yazar:

| Ad | Gerçek parametre sayısı | Not |
| --- | --- | --- |
| Llama 2 7B | 6,74 milyar | Ad yukarı yuvarlanmış |
| Llama 3.1 8B | 8,03 milyar | |
| Phi-3-mini ("3.8B") | 3,82 milyar | |
| Gemma 4 E2B | 2,3 milyar etkin, gömmelerle 5,1 milyar | "E", effective (etkin) demektir |
| gpt-oss-120b | 117 milyar toplam, 5,1 milyar etkin | Uzman karışımı |

<LlmParameterScaleLogDiagram />

::: warning Toplam parametre ile etkin parametre farklıdır
Bazı modeller **uzman karışımı** (**mixture of experts**, **MoE**) yapısını kullanır: her blokta birçok "uzman" ileri besleme katmanı vardır, ama her token için bunların yalnızca birkaçı çalışır. Böyle bir modelin iki parametre sayısı vardır. **Toplam parametre**, bellekte tutulması gereken bütün sayılardır. **Etkin parametre** (**active parameters**) ise bir token işlenirken gerçekten kullanılan sayılardır. gpt-oss-120b'nin toplam 117 milyar parametresi bellekte durur, ama her token için yalnızca 5,1 milyarı çalışır. Hız etkin sayıya, bellek ihtiyacı toplam sayıya bağlıdır. Ayrıntılar [Uzman karışımı](./mixture-of-experts) ve [Seyrek ve yoğun modeller](./sparse-and-dense-models) konularında.
:::

::: warning Gömme parametreleri de "etkin" sayılmayabilir
Google, Gemma 4'ün küçük modellerinde her bloğa ayrı küçük gömme tabloları ekler. Model kartına göre bu tablolar büyüktür ama yalnızca hızlı bir arama için kullanılır. Bu yüzden E2B modelinin toplam 5,1 milyar parametresinin yalnızca 2,3 milyarı "etkin" olarak sayılır. İki modeli karşılaştırırken hangi sayının verildiğine dikkat edin.
:::

## Parametre sayısı neyi belirler, neyi belirlemez?

Parametre sayısı birkaç şeyi doğrudan belirler:

- **Bellek.** Her parametre bellekte yer tutar. 16 bitlik biçimde parametre başına 2 bayt gider: 8 milyar parametre yaklaşık 16 GB eder. Hesabın ayrıntısı [Model ağırlıkları](./model-weights) konusunda.
- **Hesaplama.** Kaplan ve arkadaşlarının makalesine göre bir token'ı işlemek, gömme dışındaki parametre sayısının yaklaşık 2 katı kadar işlem gerektirir: her ağırlık bir çarpma ve bir toplamaya girer. 8 milyar parametreli bir model, her token için kabaca 16 milyar işlem yapar. Eğitimin toplam maliyeti ise [Model ölçeği](./model-scale) konusunda.
- **Kapasite.** Daha çok parametre, modelin daha çok bilgi ve daha karmaşık kalıplar saklayabilmesi demektir. Aynı veriyle eğitilen modellerde büyük model genellikle daha iyi sonuç verir. Bu ilişkiyi [Ölçekleme yasaları](./scaling-laws) konusunda bulabilirsiniz.

Ama parametre sayısı tek başına kaliteyi belirlemez. Aynı büyüklükteki iki model, eğitim verisinin miktarına ve kalitesine, eğitim yöntemine ve sonraki ayarlara göre çok farklı sonuç verebilir. Microsoft'un 2024'te yayımladığı Phi-3 raporu buna bir örnektir: 3,8 milyar parametreli phi-3-mini, özenle seçilmiş 3,3 trilyon token'la eğitilmiş ve MMLU testinde %69 almıştır. Raporun karşılaştırmasına göre bu sonuç, kendisinden çok daha büyük bazı modellerle aynı düzeydedir. Eğitim verisinin miktarını [Eğitim token'ları](./training-tokens) konusunda ele alıyoruz.

::: warning Büyük model her zaman daha iyi değildir
Bir modeli parametre sayısına bakarak seçmek, bir arabayı yalnızca motor hacmine bakarak seçmeye benzer. Büyük bir model daha çok bellek ister, daha yavaş çalışır ve daha pahalıdır. Sizin işinizde küçük bir model yeterli olabilir. Modelleri kendi örneklerinizle karşılaştırın; parametre sayısını yalnızca donanım hesabı için kullanın.
:::

::: tip Akılda tutun
Parametre sayısı bellek ve hesaplama ihtiyacını kesin olarak belirler, kaliteyi ise yalnızca kabaca. Kaliteyi veri ve eğitim yöntemi en az büyüklük kadar etkiler.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Parametre | parameter | Modelin eğitim sırasında öğrendiği sayı. |
| Ağırlık | weight | Parametre için kullanılan eş anlamlı sözcük; özellikle doğrusal katmanların çarpanları. |
| Sapma | bias | Doğrusal katmanda ağırlıklı toplama eklenen sabit sayı. |
| Hiperparametre | hyperparameter | Modeli kuranın seçtiği, modelin öğrenmediği ayar: katman sayısı, gizli boyut. |
| Gradyan | gradient | Her parametrenin hatayı azaltmak için hangi yöne kaydırılacağını söyleyen hesap. |
| Gömme vektörü | embedding | Bir token'ı temsil eden sayı listesi. |
| Doğrusal katman | linear layer | Girdi sayılarının ağırlıklı toplamlarını hesaplayan katman; girdi × çıktı ağırlık tutar. |
| Matris çarpımı | matrix multiplication | Doğrusal katmanın yaptığı çarpma-toplama işlemi. |
| Ağırlık paylaşımı | weight tying | Gömme tablosunun çıktı başında yeniden kullanılması. |
| Etkin parametre | active parameters | Bir token işlenirken gerçekten kullanılan parametreler (MoE modellerinde toplamdan azdır). |
| Uzman karışımı | mixture of experts (MoE) | Her token için yalnızca bazı alt ağların çalıştığı model yapısı. |

## Özet

::: tip Özet
- Parametre, modelin eğitimle ayarlanan sayısıdır. İki parametreli F = a × C + b modelinde öğrenmek, a = 1,8 ve b = 32 değerlerini bulmaktır. LLM'ler milyarlarca parametreyi denemeyle değil, gradyanlarla bulur.
- Hiperparametreleri (katman sayısı, gizli boyut, sözlük boyutu) modeli kuran seçer; parametre sayısını onlar belirler. API'deki sıcaklık gibi ayarlar model parametresi değildir.
- Parametreler gömme tablosunda, blokların doğrusal katmanlarında, normalizasyon katmanlarında ve çıktı başında durur. Bir doğrusal katman girdi × çıktı ağırlık ve çıktı kadar sapma tutar.
- On satırlık bir fonksiyon GPT-2 için 124.439.808, Llama 3.1 8B için 8.030.261.248 parametre bulur; ikisi de yayımlanan sayılarla aynıdır. Hızlı tahmin için N ≈ 12 · L · d².
- "8B" 8 milyar demektir ve yuvarlanmış bir etikettir: Llama 2 7B'nin gerçek sayısı 6,74 milyardır. MoE modellerinde toplam ve etkin parametre ayrı sayılardır.
- Parametre sayısı belleği ve hesaplamayı belirler; kaliteyi veri ve eğitim yöntemi de en az onun kadar etkiler.
:::

## Kaynaklar

- [Kaplan ve ark. (2020): Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361)
- [Hugging Face: openai-community/gpt2 model kartı](https://huggingface.co/openai-community/gpt2)
- [Meta: Llama 3.1 model kartı (llama-models deposu)](https://github.com/meta-llama/llama-models/blob/main/models/llama3_1/MODEL_CARD.md)
- [Abdin ve ark. (2024): Phi-3 Technical Report](https://arxiv.org/abs/2404.14219)
- [Hugging Face: google/gemma-4-E2B model kartı](https://huggingface.co/google/gemma-4-E2B)
