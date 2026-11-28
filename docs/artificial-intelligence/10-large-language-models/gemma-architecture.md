---
title: Gemma mimarisi (Gemma Architecture)
description: Google DeepMind'ın Gemini araştırmasından türeyen Gemma ailesi ve 2024-2026 zaman çizelgesi, yerel ve global dikkatin dönüşümlü dizilişi, logit yumuşak tavanı ve QK-Norm, 256 binlik sözlük, damıtma, Gemma 4'teki etkin parametre ve uzman karışımı, Python'da KV bellek ve yumuşak tavan hesabı, resmi config değerleriyle karşılaştırma tablosu ve Gemma Kullanım Şartları ile Apache 2.0 farkı.
---

# Gemma mimarisi (Gemma Architecture)

Gemma, Google DeepMind'ın Şubat 2024'ten beri yayımladığı açık ağırlıklı model ailesidir. Google'ın kendi kapalı modeli Gemini için geliştirdiği araştırma ve teknolojiden türetilmiştir ve telefondan tek bir GPU'ya kadar küçük donanımlarda çalışacak boyutlarda tasarlanır. Bu sayfada Gemma'nın kuşaklarını, uzun bağlamda belleği küçülten yerel ve global dikkat düzenini ve aileyi kullanırken dikkat etmeniz gereken lisans farkını göreceksiniz.

::: info Bu konuda
- Gemma'yı kim yaptı, Gemini ile ilişkisi nedir?
- Ailenin 2024-2026 zaman çizelgesi
- Gemma 1'in iskeleti: GeGLU, RoPE, RMSNorm ve 256 binlik sözlük
- Gemma 2 ve 3: yerel ve global dikkat, logit yumuşak tavanı, QK-Norm, damıtma
- Python'da KV belleği ve yumuşak tavan hesabı
- Gemma 4: etkin parametre (E2B, E4B), uzman karışımı ve kodlayıcısız çok modluluk
- Resmi config değerleriyle karşılaştırma tablosu
- Gemma Kullanım Şartları ile Apache 2.0 arasındaki fark ve kullanım alanları
:::

## Gemma ve Gemini

Gemma'nın ilk teknik raporu (Gemma Team, Mart 2024), modelleri "Gemini modellerini oluşturmak için kullanılan araştırma ve teknolojiden inşa edilmiş" hafif ve açık modeller diye tanıtır. Gemma 3 raporu da modellerin "Gemini sınır modelleri ailesiyle birlikte tasarlandığını" ve Gemini 2.0 ile aynı tokenizer'ı kullandığını söyler.

Bu ilişkiyi doğru okumak önemlidir. Gemini kapalı ağırlıklı bir modeldir; mimarisinin ayrıntıları Google tarafından yayımlanmaz. Gemma ise ağırlıkları indirilebilen, mimarisi teknik raporlarda anlatılan ayrı bir model ailesidir. "Gemma, Gemini'nin küçültülmüş hali" demek yanlış olur. Doğrusu, Gemma'nın Gemini ile aynı araştırma birikiminden ve aynı tokenizer'dan yararlandığıdır. Gemini'nin kamuya açık bilgileri [Claude ve Gemini mimarisi](./closed-model-architectures) konusunda anlatılır.

Gemma bir yalnızca kod çözücü (**decoder-only**) modeldir. [GPT mimarisi](./gpt-architecture) gibi metni soldan sağa okur ve her adımda bir sonraki token'ı tahmin eder. Token (Türkçesiyle belirteç), modelin işlediği metin parçasıdır.

::: warning Gemma'nın davranışından Gemini hakkında sonuç çıkarmayın
Gemma ile Gemini'nin ortak araştırma kökeni, ikisinin aynı mimariye ya da aynı eğitim verisine sahip olduğunu göstermez. Gemma'nın bir özelliğini gözlemleyip "Gemini de böyle çalışıyor" demek bir tahmindir. Kapalı modeller hakkında yalnızca şirketin yayımladığı bilgiye dayanın.
:::

## Ailenin zaman çizelgesi

Aşağıdaki tarihler Google'ın resmi Gemma sürüm listesinden alınmıştır. "2B" gibi ifadelerde B, İngilizce *billion* (milyar) sözcüğünden gelir ve parametre sayısını gösterir. Parametre, modelin eğitimde öğrendiği tek bir sayıdır; [Model parametreleri](./model-parameters) konusunda anlatılır.

| Kuşak | Yayın tarihi | Boyutlar | Bağlam | Öne çıkan değişiklik |
| --- | --- | --- | --- | --- |
| Gemma | 21 Şubat 2024 | 2B, 7B | 8K | Gemini tokenizer'ı, 256 binlik sözlük |
| Gemma 2 | 27 Haziran 2024 (2B: 31 Temmuz) | 2B, 9B, 27B | 8K | Yerel ve global dikkat sırayla; damıtma |
| Gemma 3 | 10 Mart 2025 | 1B, 4B, 12B, 27B | 128K (1B: 32K) | 5:1 yerel-global düzen; görsel girdi |
| Gemma 3n | 26 Haziran 2025 | E2B, E4B | | Cihaz üstü kullanım için etkin parametre |
| Gemma 3 270M | 14 Ağustos 2025 | 270M | | Çok küçük, göreve özel model |
| Gemma 4 | 31 Mart 2026 | E2B, E4B, 26B A4B, 31B | 128K ve 256K | Apache 2.0; uzman karışımı; ses ve görsel |
| Gemma 4 12B | 3 Haziran 2026 | 12B Unified | 256K | Ayrı kodlayıcı olmadan çok modluluk |

<LlmGemmaTimelineDiagram />

Bağlam uzunluğu, modelin tek seferde okuyabildiği en fazla token sayısıdır. 8K (8.192) token kabaca 12-15 sayfa, 128K token birkaç yüz sayfalık bir kitap eder. Ayrıntısı [Bağlam uzunluğu](./context-length) konusundadır.

Ana kuşakların yanında Google, Gemma'dan türetilmiş çok sayıda özel model de yayımladı: kod için CodeGemma, tıp için MedGemma, görsel-dil modeli PaliGemma, güvenlik sınıflandırıcısı ShieldGemma ve çeviri için TranslateGemma gibi. Bu sayfa ana kuşakların mimarisine odaklanır.

::: tip Akılda tutun
Gemma, Gemini araştırmasından türeyen ama ondan ayrı, açık ağırlıklı bir ailedir. Şubat 2024'teki 2B ve 7B ile başladı; Mart 2026'daki Gemma 4 ile uzman karışımı ve Apache 2.0 lisansına geçti.
:::

## Gemma 1'in iskeleti

İlk Gemma, [LLaMA mimarisi](./llama-architecture) konusunda gördüğünüz iskelete çok benzer: RMSNorm ile normalizasyon, RoPE ile konum ve kapılı bir ileri besleme. Üç fark vardır:

1. **GeGLU**: İleri besleme katmanı, LLaMA'daki SwiGLU yerine GELU aktivasyonlu kapılı bir yapı (GeGLU) kullanır. İkisi aynı fikre dayanır: bir yol, diğer yolun ne kadarının geçeceğini belirleyen bir vana gibi çalışır. Yalnızca kapıdaki fonksiyon farklıdır.
2. **Dikkat türü boyuta göre değişir**: Config dosyalarına göre Gemma 2B'de 8 sorgu başlığına karşı tek bir anahtar-değer başlığı vardır. Buna çok sorgulu dikkat (**multi-query attention**, **MQA**) denir. Gemma 7B'de ise 16 sorgu başlığının her birinin kendi anahtar-değer başlığı vardır (klasik çok başlıklı dikkat). Bu türler [Dikkat başlıkları](./attention-heads) konusunda anlatılır.
3. **Çok büyük sözlük**: Gemma, 256 bin (config'te 256.000) token'lık bir sözlük kullanır. Llama 2'nin 32 binlik sözlüğünün 8 katıdır. Sözlük, modelin tanıdığı bütün token'ların listesidir; büyük sözlük çok dilli metni daha az token'la ifade eder. Ayrıntısı [Sözlük boyutu](./vocabulary-size) konusundadır.

Büyük sözlüğün bedeli, küçük modellerde belirgindir. Gemma 2B'de gömme tablosu 256.000 × 2.048 = yaklaşık 524 milyon parametre tutar. Gemma bu yüzden giriş ve çıkış gömme tablolarını paylaşır; Gemma 4'ün config dosyasında da `tie_word_embeddings: true` görülür. Gömme vektörü (**embedding**), bir token'ı temsil eden uzun bir sayı listesidir.

::: tip Akılda tutun
Gemma 1, LLaMA tarzı bir iskelete GeGLU, boyuta göre MQA ya da çok başlıklı dikkat ve 256 binlik bir sözlük ekledi. Büyük sözlük, küçük modellerde parametrelerin önemli bir kısmını tutar.
:::

## Yerel ve global dikkat

Dikkat (**attention**), her token'ın önceki token'lara bakıp hangilerinin önemli olduğuna karar verdiği mekanizmadır. Model metin üretirken önceki token'ların anahtar (**key**) ve değer (**value**) vektörlerini bellekte saklar. Bu belleğe **KV önbelleği** (**KV cache**) denir ve token sayısıyla doğru orantılı büyür. 128 bin token'lık bir bağlamda KV önbelleği, modelin ağırlıklarından bile büyük olabilir. KV önbelleği [Özbağlanımlı modelleme](./autoregressive-modeling) konusunda anlatılır.

Gemma 2'den itibaren aile bu sorunu iki tür dikkat katmanını karıştırarak çözer:

- **Yerel dikkat** (**local attention**): Token yalnızca son W token'a bakar. Bu, [Mistral mimarisi](./mistral-architecture) konusunda anlatılan kayan pencere dikkatidir. KV önbelleği W token'la sınırlı kalır.
- **Global dikkat** (**global attention**): Token bağlamdaki bütün önceki token'lara bakar. KV önbelleği bağlamla birlikte büyür.

Gemma 2 raporuna göre katmanlar sırayla yerel ve global olur; yerel pencere 4.096, global erişim 8.192 token'dır. Gemma 3 bu oranı değiştirir: her 5 yerel katmandan sonra 1 global katman gelir ve yerel pencere 1.024 token'a iner. Gemma 3 raporu bu değişikliğin amacını "uzun bağlamda patlayan KV önbelleği belleğini azaltmak" diye açıklar. Gemma 4 aynı 5:1 düzenini korur ve model kartına göre son katmanın her zaman global olmasını sağlar.

<LlmGemmaLocalGlobalDiagram />

Bu düzenin bellek kazancını Gemma 3 27B'nin config değerleriyle kabaca hesaplayalım. Formül: 2 (anahtar ve değer) × KV başlığı × başlık boyutu × sayı başına bayt, token ve katman başına. Gemma 3 27B'de 62 katman, 16 KV başlığı ve 128'lik başlık boyutu vardır; 16 bitlik sayılar 2 bayt tutar.

```python
katman = 62
kv_baslik = 16
baslik_boyutu = 128
bayt = 2
baglam = 131072
pencere = 1024

token_katman = 2 * kv_baslik * baslik_boyutu * bayt

global_katman = sum(1 for i in range(katman) if (i + 1) % 6 == 0)
yerel_katman = katman - global_katman

hepsi_global = katman * baglam * token_katman
karisik = global_katman * baglam * token_katman + yerel_katman * pencere * token_katman

print("Global katman:", global_katman, "Yerel katman:", yerel_katman)
print(f"Hepsi global:  {hepsi_global / 1024 ** 3:.1f} GiB")
print(f"5:1 düzeni:    {karisik / 1024 ** 3:.1f} GiB")
```

```text
Global katman: 10 Yerel katman: 52
Hepsi global:  62.0 GiB
5:1 düzeni:    10.4 GiB
```

`(i + 1) % 6 == 0` koşulu, her altıncı katmanı global sayar; config dosyasındaki `sliding_window_pattern: 6` alanı bu düzeni anlatır. 62 katmanın 10'u global, 52'si yerel çıkar. Bütün katmanlar global olsaydı, 131.072 token'lık tek bir dizi için KV önbelleği 62 GiB tutardı. 5:1 düzeninde global katmanlar yine bütün bağlamı saklar, ama yerel katmanlar yalnızca 1.024 token saklar. Sonuç yaklaşık 10,4 GiB'tır, yani altıda birinin biraz altı. Hesap kaba bir tahmindir; gerçek uygulamalarda ek yükler olur. Gemma 3 raporu kendi ölçümünde de "yalnızca global" düzenin büyük bir bellek yükü getirdiğini ve yerel-global karışımın bunu %15'in altına indirdiğini gösterir.

::: warning Yerel katmanlar uzaktaki ayrıntıyı kendi başına göremez
5:1 düzeninde katmanların çoğu yalnızca son 1.024 token'a bakar. Uzaktaki bir bilgiye yalnızca global katmanlar doğrudan ulaşır. Rapor bu düzenin model kalitesini fazla düşürmediğini gösterir, ama çok uzun bir belgeden tek bir ayrıntıyı bulmak gibi işlerde modeli kendi belgelerinizle test edin.
:::

Gemma 3 raporu iki ayrıntı daha verir. RoPE konum kodlamasının taban frekansı global katmanlarda 10 binden 1 milyona çıkarılmış, yerel katmanlarda 10 binde bırakılmıştır. Uzun mesafeyi yalnızca global katmanlar gördüğü için, uzun bağlam ayarı yalnızca onlara yapılır. Gemma 4'ün model kartı da global katmanlarda anahtar ve değerlerin birleştirildiğini ve orantılı RoPE (**p-RoPE**) uygulandığını söyler; ikisinin de amacı uzun bağlamda belleği küçültmektir.

::: tip Akılda tutun
Gemma 3 ve 4, her beş yerel katmandan sonra bir global katman koyar. Yerel katmanların KV önbelleği 1.024 token'la sınırlı kaldığı için uzun bağlamda bellek birkaç kat küçülür.
:::

## Logit yumuşak tavanı ve QK-Norm

Eğitim sırasında bazı sayılar kontrolsüz büyüyebilir ve eğitimi bozabilir. Gemma 2 bunu **logit yumuşak tavanı** (**logit soft-capping**) ile önler. Logit, softmax'ten önceki ham puandır ve [Logit değerleri](./logits) konusunda anlatılır. Yumuşak tavan, bir puanı tavan × tanh(puan / tavan) formülüyle sıkıştırır. tanh fonksiyonu, her sayıyı −1 ile +1 arasına yumuşakça büken bir eğridir. Gemma 2 raporuna göre tavan dikkat katmanlarında 50, son katmanda 30'dur.

```python
import math

def yumusak_tavan(x, tavan=30.0):
    return tavan * math.tanh(x / tavan)

for logit in [5, 20, 40, 80, 300]:
    print(f"{logit:>4} -> {yumusak_tavan(logit):6.2f}")
```

```text
   5 ->   4.95
  20 ->  17.48
  40 ->  26.10
  80 ->  29.71
 300 ->  30.00
```

Küçük puanlar neredeyse değişmeden geçer: 5, 4,95 olur. Puan büyüdükçe sıkıştırma artar: 40, 26,1'e iner. 300 gibi aşırı bir puan ise tam tavana, 30'a yapışır. Böylece hiçbir puan tavanı aşamaz, ama puanların sıralaması korunur. Sert bir kesme (her şeyi 30'da kesmek) yerine yumuşak bir eğri kullanıldığı için eğitim sırasında gradyan akışı da kopmaz. Gradyan, eğitimde her parametrenin hangi yöne ne kadar değişeceğini söyleyen sayıdır ve ilerideki bir bölümde anlatılacak.

Gemma 3 raporu, dikkat katmanındaki yumuşak tavanın yerine **QK-Norm** koyduğunu söyler. QK-Norm, sorgu ve anahtar vektörlerini dikkat puanı hesaplanmadan önce ayrıca normalize eder. Puanların büyümesini kaynağında sınırlar. Gemma 3'ün config dosyalarında `attn_logit_softcapping` ve `final_logit_softcapping` alanları boştur. Gemma 4'ün config dosyasında ise son katman için yeniden `final_logit_softcapping: 30.0` görülür.

Gemma 2 ve 3 raporları normalizasyonun yerini de değiştirir: RMSNorm hem alt katmanın girdisine (ön normalizasyon) hem de çıktısına (son normalizasyon) uygulanır. Eğitim kararlılığı genel olarak [Eğitim kararlılığı](./training-stability) konusunda anlatılır.

::: tip Akılda tutun
Yumuşak tavan, büyük puanları tanh eğrisiyle bir tavanın altına bükerek eğitimi kararlı tutar. Gemma 3, dikkat katmanında bunun yerine QK-Norm kullanır.
:::

## Damıtma: büyük öğretmenden küçük öğrenciye

Gemma 2 raporuna göre 2B ve 9B modeller **bilgi damıtma** (**knowledge distillation**) ile eğitildi; 27B ise damıtma olmadan eğitildi. Gemma 3 raporu ise bütün Gemma 3 modellerinin damıtmayla eğitildiğini söyler.

Normal ön eğitimde model, metindeki gerçek bir sonraki token'ı tahmin etmeye çalışır. Hedef tek bir doğru cevaptır. Damıtmada ise daha büyük bir "öğretmen" model, her konum için bütün sözlük üzerinde bir olasılık dağılımı üretir ve küçük "öğrenci" model bu dağılımı taklit etmeye çalışır. Bir öğrencinin yalnızca cevap anahtarından değil, öğretmeninin "bu cevap %60 doğru, şu %30 olabilir" diye düşündüğü notlardan çalışması gibi. Bu ek bilgi, küçük modelin aynı veriyle daha çok şey öğrenmesini sağlar. Ön eğitim [Ön eğitim](./pretraining) konusunda anlatılır.

Raporlara göre eğitim verisi miktarları şöyledir:

| Model | Eğitim token'ı |
| --- | --- |
| Gemma 2 2B / 9B / 27B | 2T / 8T / 13T |
| Gemma 3 1B / 4B / 12B / 27B | 2T / 4T / 12T / 14T |

T, trilyon demektir. Gemma 3 1B, kendi boyutunun yaklaşık 2.000 katı token görmüştür. Model boyutu ile eğitim verisi arasındaki denge [Ölçekleme yasaları](./scaling-laws) konusunda anlatılır.

::: tip Akılda tutun
Damıtmada küçük model, gerçek token yerine büyük bir öğretmenin olasılık dağılımını taklit eder. Gemma 3'ün bütün modelleri böyle eğitildi.
:::

## Gemma 4: etkin parametre, MoE ve kodlayıcısız çok modluluk

Gemma 4 model kartı beş boyut sayar: E2B, E4B, 12B, 26B A4B ve 31B. Bu adlar üç farklı fikri anlatır.

**Etkin parametre (E2B, E4B).** Küçük modellerde her katman, her token için kendi küçük gömme vektörüne sahiptir. Model kartı buna katman başına gömme (**Per-Layer Embeddings**, **PLE**) der. Bu tablolar büyüktür ama hesap yapmaz, yalnızca bakılır. Bu yüzden kart, E2B'yi "2,3 milyar etkin, gömmelerle 5,1 milyar", E4B'yi "4,5 milyar etkin, gömmelerle 8 milyar" diye verir. E, *effective* (etkin) demektir. Bu küçük modeller telefon gibi cihazlar için tasarlanmıştır ve ses girdisini de kabul eder.

**Uzman karışımı (26B A4B).** Model kartına göre toplam 25,2 milyar parametrenin 3,8 milyarı her token için aktiftir; A, *active* (aktif) demektir. Config dosyasında 128 uzman ve token başına 8 uzman görülür. Kart, bu modelin "neredeyse 4 milyarlık bir model kadar hızlı" çalıştığını söyler. Uzman karışımı [Uzman karışımı](./mixture-of-experts) konusunda anlatılır.

**Kodlayıcısız çok modluluk (12B Unified).** Diğer Gemma 4 modelleri görüntüleri ve sesi ayrı bir kodlayıcıyla işleyip dil modeline verir. Model kartına göre 12B Unified bu kodlayıcıları kaldırır; görüntü parçalarını ve ses dalgalarını hafif doğrusal katmanlarla doğrudan modelin gömme uzayına yansıtır. Çok modlu modeller [Çok modlu LLM'ler](./multimodal-llms) konusunda anlatılır.

::: warning Etkin parametre ile toplam boyutu karıştırmayın
"E2B" adı 2 milyar parametreli bir model gibi görünür, ama gömme tablolarıyla birlikte 5,1 milyar parametre vardır. "26B A4B" ise 4 milyarlık bir model kadar hesap yapar ama 25,2 milyar parametrenin hepsi bellekte durmalıdır. Bir Gemma 4 modelini cihazınıza sığdırmaya çalışmadan önce model kartındaki toplam boyutu okuyun.
:::

::: tip Akılda tutun
Gemma 4'te E, etkin parametreyi; A, aktif parametreyi gösterir. İkisi de hesap maliyetini anlatır, bellek ihtiyacını değil.
:::

## Resmi config değerleriyle karşılaştırma

Aşağıdaki tablo Hugging Face'teki `config.json` dosyalarından alınmıştır. Gemma 1-3'ün resmi depoları lisans onayı gerektirdiği için bu satırlar, resmi dosyaların birebir kopyalarından okundu. Gemma 4'ün değerleri doğrudan `google` hesabındaki dosyalardan gelir. Çok modlu modellerde değerler config'in metin kısmındandır. Bağlam sütunu `max_position_embeddings` değeridir.

| Model | Katman | Gizli boyut | Dikkat başlığı | KV başlığı | Sözlük | Bağlam | Yerel pencere |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Gemma 2B | 18 | 2.048 | 8 | 1 | 256.000 | 8.192 | yok |
| Gemma 7B | 28 | 3.072 | 16 | 16 | 256.000 | 8.192 | yok |
| Gemma 2 9B | 42 | 3.584 | 16 | 8 | 256.000 | 8.192 | 4.096 |
| Gemma 2 27B | 46 | 4.608 | 32 | 16 | 256.000 | 8.192 | 4.096 |
| Gemma 3 1B | 26 | 1.152 | 4 | 1 | 262.144 | 32.768 | 512 |
| Gemma 3 4B | 34 | 2.560 | 8 | 4 | 262.208 | 131.072 | 1.024 |
| Gemma 3 27B | 62 | 5.376 | 32 | 16 | 262.208 | 131.072 | 1.024 |
| Gemma 4 E4B | 42 | 2.560 | 8 | 2 | 262.144 | 131.072 | 512 |
| Gemma 4 26B A4B | 30 | 2.816 | 16 | 8 (global: 2) | 262.144 | 262.144 | 1.024 |
| Gemma 4 31B | 60 | 5.376 | 32 | 16 (global: 4) | 262.144 | 262.144 | 1.024 |

Birkaç ayrıntı tabloyu okumayı kolaylaştırır. Gemma 3 4B ve 27B'nin sözlüğü, görsel girdi için eklenen özel token'lar yüzünden 1B'ninkinden biraz büyüktür (262.208). Gemma 4'ün 26B A4B ve 31B modellerinde global katmanlar, yerel katmanlardan daha az KV başlığı kullanır (`num_global_key_value_heads`); bu, uzun bağlamda büyüyen önbelleği küçültmenin bir yoludur. Gemma 3 1B'nin yerel penceresi diğerlerinden küçüktür (512).

::: tip Akılda tutun
Gemma'nın config dosyasında iki alan özellikle önemlidir: `sliding_window` yerel pencerenin boyunu, `layer_types` ya da `sliding_window_pattern` ise yerel ve global katmanların sırasını verir.
:::

## Lisans: Gemma Kullanım Şartları ve Apache 2.0

Gemma ailesinde iki farklı lisans rejimi vardır.

**Gemma 1, 2, 3 ve 3n**, Google'ın kendi **Gemma Kullanım Şartları** (**Gemma Terms of Use**) ile dağıtılır. Şartlar sayfası (son değişiklik 1 Nisan 2026) şu noktaları içerir:

- **Yasaklı kullanım politikası**: Modeller, ayrı bir yasaklı kullanım politikasında sayılan amaçlarla kullanılamaz.
- **Kısıtların aktarılması**: Gemma'yı ya da ondan türetilmiş bir modeli dağıtırsanız, bu kullanım kısıtlarını kendi sözleşmenize uygulanabilir bir madde olarak koymak ve alıcıya şartların bir kopyasını vermek zorundasınız.
- **Geniş "türev model" tanımı**: Gemma'yı değiştirerek, onun üzerine kurarak ya da onun çıktılarıyla damıtma veya sentetik veri yoluyla eğitilen modeller de türev sayılır. Modelin ürettiği metinler ise türev sayılmaz.
- **Uzaktan kısıtlama hakkı**: Google, şartları ihlal ettiğini makul olarak düşündüğü kullanımları "uzaktan ya da başka yollarla" kısıtlama hakkını saklı tutar.

**Gemma 4** ise Apache 2.0 lisansıyla yayımlandı. Model kartları lisansı açıkça Apache 2.0 olarak gösterir; şartlar sayfası da Gemma 4 için ayrı lisansa yönlendirir. Apache 2.0, ticari kullanıma koşulsuz izin veren yaygın bir açık kaynak lisansıdır; kullanım politikası ya da kısıtları aktarma zorunluluğu yoktur.

::: danger Gemma 3 ile Gemma 4'ün lisansı farklıdır
Gemma 3'ten türettiğiniz bir modeli dağıtırsanız, Gemma Kullanım Şartları'nın kısıtlarını alıcılarınıza aktarmak zorundasınız. Gemma 3'ün çıktılarıyla eğittiğiniz bir model bile türev sayılabilir. Gemma 4 ise Apache 2.0'dır. Hangi kuşağı kullandığınızı ve ondan nasıl türetme yaptığınızı kaydedin. Ticari bir üründe kullanmadan önce ilgili lisans metnini okuyun.
:::

## Gemma ne işe yarar?

- **Cihaz üstü yapay zeka**: Gemma 3n ve Gemma 4'ün E2B ve E4B modelleri telefon ve dizüstü bilgisayar gibi cihazlar için tasarlanmıştır. Veriyi buluta göndermeden çalışan uygulamalar için uygundur. Küçük modeller [Küçük dil modelleri](./small-language-models) konusunda anlatılır.
- **Tek GPU'da çok modlu model**: Gemma 3'ün 4B ve üstü modelleri ve bütün Gemma 4 modelleri görüntü kabul eder. Belge okuma ve görsel soru-cevap gibi işler için tek bir GPU yeterli olabilir.
- **Çok dilli kullanım**: Gemma 4 model kartı, modellerin 140'tan fazla dilde ön eğitim gördüğünü ve 35'ten fazla dili doğrudan desteklediğini söyler. Türkçe görevlerde sonucu kendi örneklerinizle ölçün.
- **Araştırma**: Yerel-global dikkat, yumuşak tavan ve damıtma gibi fikirler raporlarda açıkça anlatıldığı için Gemma, bu tekniklerin etkisini incelemek için iyi bir örnektir.

::: tip Akılda tutun
Gemma'nın güçlü yanları küçük boyutlarda verimlilik, uzun bağlamda düşük bellek ve Gemma 4 ile gelen Apache 2.0 lisansıdır. Eski kuşaklarla çalışırken Gemma Kullanım Şartları'nın koşullarını unutmayın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Yerel dikkat | Local (sliding window) attention | Token'ın yalnızca son W token'a baktığı dikkat. |
| Global dikkat | Global attention | Token'ın bağlamdaki bütün önceki token'lara baktığı dikkat. |
| Çok sorgulu dikkat | Multi-query attention (MQA) | Bütün sorgu başlıklarının tek bir anahtar-değer başlığını paylaştığı dikkat. |
| GeGLU | GELU-gated linear unit | GELU aktivasyonlu kapılı ileri besleme yapısı. |
| Logit yumuşak tavanı | Logit soft-capping | Puanları tavan × tanh(puan / tavan) ile bir sınırın altına büken işlem. |
| QK-Norm | Query-key normalization | Sorgu ve anahtar vektörlerinin dikkat hesabından önce normalize edilmesi. |
| Son normalizasyon | Post-normalization | Normalizasyonun alt katmanın çıktısına uygulanması. |
| Bilgi damıtma | Knowledge distillation | Küçük modelin büyük bir öğretmen modelin olasılık dağılımını taklit ederek eğitilmesi. |
| Katman başına gömme | Per-Layer Embeddings (PLE) | Her katmanın her token için kendi küçük gömme vektörüne sahip olması. |
| Etkin parametre | Effective parameters | Hesap yapan parametreler; büyük gömme tabloları hariç tutulur. |
| Gemma Kullanım Şartları | Gemma Terms of Use | Gemma 1-3n'in dağıtıldığı, kullanım kısıtları içeren Google lisansı. |

## Özet

::: tip Özet
- Gemma, Google DeepMind'ın Gemini araştırmasından türeyen ama ondan ayrı, açık ağırlıklı model ailesidir. İlk sürüm 21 Şubat 2024'te 2B ve 7B boyutlarıyla geldi.
- Gemma 1, LLaMA tarzı iskelete GeGLU, boyuta göre MQA ya da çok başlıklı dikkat ve 256 binlik bir sözlük ekledi.
- Gemma 2 yerel ve global dikkati sırayla dizdi, logit yumuşak tavanı ve damıtma kullandı. Gemma 3 5:1 düzene ve 1.024'lük pencereye geçti, yumuşak tavanın yerine QK-Norm koydu.
- 5:1 düzeni, Gemma 3 27B'de 128K bağlam için KV önbelleğini kabaca 62 GiB'tan 10 GiB'a indirir.
- Gemma 4 (31 Mart 2026) E2B ve E4B'de etkin parametreyi, 26B A4B'de uzman karışımını, 12B Unified'da kodlayıcısız çok modluluğu getirdi.
- Gemma 1-3n, kısıtların aktarılmasını isteyen Gemma Kullanım Şartları ile; Gemma 4 ise Apache 2.0 ile dağıtılır.
:::

## Kaynaklar

- [Gemma Team (2024): Gemma: Open Models Based on Gemini Research and Technology](https://arxiv.org/abs/2403.08295)
- [Gemma Team (2024): Gemma 2: Improving Open Language Models at a Practical Size](https://arxiv.org/abs/2408.00118)
- [Gemma Team (2025): Gemma 3 Technical Report](https://arxiv.org/abs/2503.19786)
- [Google: Gemma sürüm listesi](https://gemma.ai/models/releases/)
- [Google: Gemma Kullanım Şartları](https://gemma.ai/resources/terms/)
- [Hugging Face: google/gemma-4-31B model kartı](https://huggingface.co/google/gemma-4-31B)
