---
title: Sıklık cezası (Frequency Penalty)
description: Sıklık cezasının OpenAI API belgelerindeki toplamsal formülü, cezanın geçiş sayısıyla büyümesi, logit kaydırmanın olasılık oranı olarak anlamı, oyuncak bir tabloda önce ve sonra değerler, cezaların üretim hattındaki yeri, uzun çıktıda noktalama ve JSON sorunu, negatif değerler ve hangi API'lerde bulunduğu.
---

# Sıklık cezası (Frequency Penalty)

Sıklık cezası (**frequency penalty**), bir token metinde ne kadar sık geçtiyse onun puanından o kadar çok düşen bir ayardır. Bir kez geçen token biraz, beş kez geçen token beş kat daha fazla cezalandırılır. Bu sayfada OpenAI API belgelerinde verilen formülü, cezanın neden sayıyla büyüdüğünü ve uzun çıktılarda neden beklenmedik yan etkiler doğurabileceğini göreceksiniz.

::: info Bu konuda
- Tekrar cezasının bıraktığı boşluk: bir kez ile on kez aynı mı?
- OpenAI belgelerindeki formül ve önerilen değer aralığı
- Toplamsal ceza: logitten çıkarmanın olasılık üzerindeki etkisi
- Oyuncak bir logit tablosunda önce ve sonra
- Cezalar üretim hattının neresinde çalışır?
- Uzun çıktıda birikme: noktalama, kod ve JSON
- Negatif değerler ve hangi API'lerde bulunduğu
:::

## Bir kez ile on kez aynı mı?

[Tekrar cezası](./repetition-penalty), daha önce geçen her token'ın logitini bir kez θ'ya böler. Token'ın bir kez mi, on kez mi geçtiğine bakmaz. Bu bazen istenen davranıştır, bazen değildir. Bir hikayede "ve" bağlacının iki kez geçmesi normaldir; yirmi kez geçmesi ise metnin tek düze olduğunun işaretidir. İkisine aynı cezayı vermek, birincisini gereğinden fazla, ikincisini gereğinden az cezalandırır.

Sıklık cezası bu farkı hesaba katar: ceza, token'ın şimdiye kadar kaç kez üretildiğiyle **orantılıdır**.

Hatırlatma olarak: model her adımda sözlüğündeki her token için bir ham puan, yani logit üretir. Logitler softmax ile olasılığa çevrilir ve sıradaki token bu olasılıklara göre seçilir. Ayrıntılar [Logit değerleri](./logits) ve [Softmax olasılıkları](./softmax) konularında.

## OpenAI'ın formülü

OpenAI API belgelerinin "Advanced usage" sayfası, sıklık ve varlık cezalarının logitleri nasıl değiştirdiğini tek satırlık bir formülle verir. Belgedeki Python satırı şudur:

```text
mu[j] = mu[j] - c[j] * alpha_frequency - float(c[j] > 0) * alpha_presence
```

Belgedeki tanımlarla:

- `mu[j]`: j'inci token'ın ham puanı, yani logiti.
- `c[j]`: bu token'ın mevcut konumdan önce kaç kez örneklendiği, yani üretildiği.
- `alpha_frequency`: sıklık cezası katsayısı. API'deki adı `frequency_penalty`.
- `alpha_presence`: varlık cezası katsayısı. API'deki adı `presence_penalty`.
- `float(c[j] > 0)`: token en az bir kez geçtiyse 1, hiç geçmediyse 0.

Satırın ortasındaki `c[j] * alpha_frequency` terimi sıklık cezasıdır. Sondaki terim [Varlık cezası](./presence-penalty) konusunun konusudur. Bu sayfada varlık cezasını sıfır kabul edeceğiz:

```text
yeni_logit = logit − c × α
```

Belge değer aralığı için de açık bir öneri verir: tekrarı biraz azaltmak için 0,1 ile 1 arası makul değerlerdir. Tekrarı güçlü biçimde bastırmak için 2'ye kadar çıkılabilir, ama bu, örneklerin kalitesini belirgin biçimde düşürebilir. Chat Completions API başvuru belgesine göre parametre −2,0 ile 2,0 arasında bir sayıdır ve varsayılanı 0'dır.

::: tip Akılda tutun
Sıklık cezası, bir token'ın logitinden "geçiş sayısı × α" kadar çıkarır. İki kez geçen token iki kat, beş kez geçen token beş kat ceza alır.
:::

## Çarpma değil, çıkarma

Tekrar cezası logiti **böler**; sıklık cezası logitten **çıkarır**. Bu fark iki sonuç doğurur.

Birincisi, işaret sorunu yoktur. Tekrar cezasında negatif bir logiti bölmek onu büyütüyordu ve kütüphaneler bunu ayrıca düzeltmek zorundaydı. Çıkarma ise her sayıyı aynı yönde, aşağı doğru kaydırır: 3,2'den de −0,6'dan da 0,6 çıkarınca ikisi de küçülür.

İkincisi, çıkarmanın olasılık üzerindeki etkisi kolay yorumlanır. Softmax her logitin üstelini aldığı için, logitten bir sayı çıkarmak o token'ın ağırlığını sabit bir oranla çarpmak demektir:

```text
e^(logit − c·α) = e^logit × e^(−c·α)
```

α = 0,3 ve c = 2 için çarpan e^(−0,6) ≈ 0,55'tir. Yani iki kez geçmiş bir token'ın ağırlığı, normalleştirmeden önce yaklaşık yarıya iner. Üç kez geçmiş bir token için çarpan e^(−0,9) ≈ 0,41'dir. Normalleştirmeden sonra kesin olasılıklar diğer token'lara da bağlıdır, ama bu oranlar cezanın ne kadar sert olduğuna dair iyi bir sezgi verir.

## Python ile bir adım

[Tekrar cezası](./repetition-penalty) konusundaki örneği aynen kullanalım: model "kahve çok güzel, kahve çok sıcak, kahve" metnini üretmiş ve sıradaki token'ı seçecek. Altı aday token'ın logitleri uydurmadır; amaç yalnızca formülün etkisini görmektir.

```python
import math
from collections import Counter

gecmis = ["kahve", "çok", "güzel", ",", "kahve", "çok", "sıcak", ",", "kahve"]
logitler = {"çok": 3.2, "de": 2.7, "güzel": 1.4, "sıcak": 1.0, "ama": 0.4, "kahve": -0.6}

def softmax(puanlar):
    en_buyuk = max(puanlar.values())
    us = {t: math.exp(p - en_buyuk) for t, p in puanlar.items()}
    toplam = sum(us.values())
    return {t: u / toplam for t, u in us.items()}

def siklik_cezasi(puanlar, gecmis, alfa):
    sayilar = Counter(gecmis)
    return {t: p - sayilar[t] * alfa for t, p in puanlar.items()}

sayilar = Counter(gecmis)
cezali = siklik_cezasi(logitler, gecmis, 0.3)
once, sonra = softmax(logitler), softmax(cezali)
print(f"{'token':<7}{'sayı':>5}{'logit':>7}{'cezalı':>8}{'p önce':>9}{'p sonra':>9}")
for t in logitler:
    print(f"{t:<7}{sayilar[t]:>5}{logitler[t]:>7.2f}{cezali[t]:>8.2f}{once[t]:>9.3f}{sonra[t]:>9.3f}")
```

```text
token   sayı  logit  cezalı   p önce  p sonra
çok        2   3.20    2.60    0.509    0.384
de         0   2.70    2.70    0.309    0.424
güzel      1   1.40    1.10    0.084    0.086
sıcak      1   1.00    0.70    0.056    0.057
ama        0   0.40    0.40    0.031    0.043
kahve      3  -0.60   -1.50    0.011    0.006
```

Kodun anahtarı `collections.Counter`'dır. `Counter(gecmis)`, listedeki her öğenin kaç kez geçtiğini sayan bir sözlük üretir: "kahve" için 3, "çok" için 2. Listede hiç olmayan bir anahtar sorulduğunda hata vermek yerine 0 döndürür. Bu yüzden `sayilar["de"]` 0'dır ve "de"nin logiti değişmez.

Sonuçlara bakalım:

- "çok" iki kez geçtiği için 2 × 0,3 = 0,6 kaybeder ve 2,60'a iner. "de" 2,70'te kalır ve en olası token olur.
- "kahve" üç kez geçtiği için en büyük cezayı alır: 3 × 0,3 = 0,9. Logiti −0,60'tan −1,50'ye iner ve olasılığı yaklaşık yarıya düşer (0,011'den 0,006'ya). Tekrar cezası bu token'ı yalnızca −0,72'ye indirmişti; sıklık cezası çok tekrar edilen token'a daha sert davranır.
- "güzel" ve "sıcak" birer kez geçtiği için 0,3 kaybeder. Ama "çok" çok daha fazla kaybettiği için olasılıkları neredeyse aynı kalır.

<LlmFrequencyPenaltyLogitsDiagram />

::: tip Akılda tutun
Sıklık cezası en sert davranışı en çok tekrar edilen token'a gösterir. Bir kez geçmiş token'a ise hafif dokunur.
:::

## Cezalar hattın neresinde çalışır?

Bir LLM'in sıradaki token'ı seçmesi birkaç adımdan geçer. Model logitleri üretir. Cezalar bu logitleri geçmişe göre düzeltir. Ardından [sıcaklık](./temperature) dağılımı ölçekler, [top-k](./top-k-sampling) ya da [top-p](./top-p-sampling) olası olmayan token'ları keser, softmax olasılıkları hesaplar ve bir token seçilir. Seçilen token geçmişe eklenir ve sayaçlar güncellenir.

<LlmPenaltyPipelineDiagram />

Sıranın önemi şudur: ceza sıcaklıktan önce uygulanırsa, sıcaklık cezalı logitleri de ölçekler. Hugging Face transformers kütüphanesinde ceza işlemcileri listeye sıcaklık, top-k ve top-p adımlarından önce eklenir. Kapalı API'lerin bu adımları hangi sırayla uyguladığı ise belgelerde ayrıntılı anlatılmaz.

## Uzun çıktıda birikme

Sıklık cezasının gücü, aynı zamanda zayıf noktasıdır: ceza hiç durmadan büyür. Bir token yirmi kez geçtiyse, α = 0,5 ile logitinden 10 puan düşülür. 10 puanlık bir düşüş, softmax'te ağırlığı yaklaşık e^(−10) ≈ 0,00005 ile çarpmak demektir. Token pratik olarak yasaklanmış olur.

Bu, doğal olarak tekrar etmesi gereken token'lar için sorundur. Bir JSON nesnesini düşünün: her anahtar ve her metin değeri çift tırnakla başlar ve biter. Aşağıdaki kod, karakterleri token yerine sayarak kaba bir tahmin yapar. Gerçek tokenizer'lar karakterleri farklı gruplar, ama noktalama işaretleri gerçek token dizilerinde de sık sık tekrar eder:

```python
import json
from collections import Counter

kayit = {"ad": "Ayşe", "sehir": "İzmir", "yas": 31,
         "meslek": "mühendis", "dil": "Python", "aktif": True}
metin = json.dumps(kayit, ensure_ascii=False)
print(metin)

sayilar = Counter(metin)
alfa = 0.5
for isaret in ['"', ":", ","]:
    print(f"{isaret!r}: {sayilar[isaret]} kez, ceza = {sayilar[isaret] * alfa}")
```

```text
{"ad": "Ayşe", "sehir": "İzmir", "yas": 31, "meslek": "mühendis", "dil": "Python", "aktif": true}
'"': 20 kez, ceza = 10.0
':': 6 kez, ceza = 3.0
',': 5 kez, ceza = 2.5
```

`json.dumps` sözlüğü JSON metnine çevirir; `ensure_ascii=False` Türkçe karakterlerin `\u` kaçışlarına dönüşmeden yazılmasını sağlar. Altı alanlı küçük bir nesnede bile çift tırnak 20 kez geçer. α = 0,5 ile 21'inci tırnağın logiti 10 puan düşer. Model kapanış tırnağını yazmakta zorlanır, bozuk bir JSON ya da tırnaksız bir değer üretebilir.

::: warning Sıklık cezası yapılandırılmış çıktıyı bozabilir
Kod, JSON, tablo ve madde listeleri aynı işaretleri tekrar tekrar kullanır. Sıklık cezası bu işaretleri, metin uzadıkça daha sert cezalandırır. Modelden bir şemaya uyan çıktı bekliyorsanız sıklık cezasını 0'da bırakın. Biçimi garanti etmenin doğru yolu [Yapılandırılmış çıktı](./structured-output) ve [Kısıtlı kod çözme](./constrained-decoding) konularında anlatılır.
:::

::: warning Negatif değer tekrarı artırır
OpenAI belgesi negatif değerlerin tekrar olasılığını artırmak için kullanılabileceğini söyler. Gemini API belgesi ise küçük negatif değerlerin kelime çeşitliliğini azalttığını, daha büyük negatif değerlerin ise modelin sık kullanılan bir token'ı [çıktı sınırına](./max-output-tokens) çarpana kadar tekrar etmesine yol açabileceğini belirtir. "Biraz daha tutarlı olsun" diye negatif değer yazmak, tam da bu sayfanın kaçınmaya çalıştığı döngüye yol açabilir.
:::

## Hangi API'lerde var?

Kasım 2026 itibarıyla başlıca örnekler şunlardır:

| Araç | Parametre | Aralık ve not |
| --- | --- | --- |
| OpenAI Chat Completions | `frequency_penalty` | −2,0 ile 2,0 arası, varsayılan 0. Eski Completions API'de de var. Responses API başvuru belgesinde bu parametre yok. |
| Google Gemini API | `frequencyPenalty` | Belgeye göre ceza, token'ın cevapta şimdiye kadar kaç kez görüldüğüyle çarpılır. |
| vLLM | `frequency_penalty` | Belgesine göre yalnızca üretilen metindeki sıklığa bakar; prompt'u saymaz. |
| Anthropic Messages API | yok | Başvuru belgesinde sıklık cezası parametresi bulunmaz. |

Sayımın neye yapıldığına dikkat edin. OpenAI belgesi `c[j]`'yi "mevcut konumdan önce kaç kez örneklendiği" diye tanımlar; Gemini "cevapta", vLLM "üretilen metinde" der. Üçü de sizin yazdığınız prompt yerine modelin ürettiği metne odaklanır. Bu, prompt'u da sayan Hugging Face tipi tekrar cezasından önemli bir farktır.

::: tip Akılda tutun
Sıklık cezasını sohbet ve serbest metin üretiminde 0,1 ile 1 arasında küçük değerlerle deneyin; kod, JSON ve tablo üretirken 0'da bırakın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Sıklık cezası | frequency penalty | Logitten, token'ın geçiş sayısı ile katsayının çarpımı kadar çıkaran ceza. |
| Varlık cezası | presence penalty | Token en az bir kez geçtiyse logitten sabit bir miktar çıkaran ceza. |
| Toplamsal ceza | additive penalty | Logiti bölerek değil, logitten bir sayı çıkararak uygulanan ceza. |
| Geçiş sayısı | count, c[j] | Bir token'ın o ana kadar kaç kez üretildiği. |
| Katsayı | coefficient (α) | Cezanın gücünü belirleyen sayı; 0 etkisizdir. |
| Logit | logit | Modelin her token için ürettiği ham puan. |

## Özet

::: tip Özet
- Sıklık cezası, bir token'ın logitinden "geçiş sayısı × α" kadar çıkarır: `mu[j] - c[j] * alpha_frequency`.
- OpenAI belgesi 0,1 – 1 arasını makul bulur; 2'ye kadar çıkmak tekrarı güçlü bastırır ama kaliteyi düşürebilir. Parametre −2,0 ile 2,0 arasıdır.
- Ceza toplamsal olduğu için negatif logitlerde işaret sorunu yoktur. Logitten c·α çıkarmak, ağırlığı e^(−c·α) ile çarpmaktır.
- Örnekte üç kez geçen "kahve" 0,9, iki kez geçen "çok" 0,6, bir kez geçen "güzel" 0,3 kaybeder.
- Ceza sınırsız büyür. JSON'daki tırnak gibi doğal olarak tekrar eden işaretler uzun çıktılarda pratik olarak yasaklanabilir.
- Kasım 2026 itibarıyla OpenAI Chat Completions, Gemini ve vLLM'de bulunur; Anthropic Messages API'de yoktur.
:::

## Kaynaklar

- [OpenAI belgeleri: Advanced usage, Frequency and presence penalties](https://developers.openai.com/api/docs/guides/advanced-usage)
- [OpenAI API başvurusu: Create chat completion](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create)
- [Google AI for Developers: Gemini API, Generating content (GenerationConfig)](https://ai.google.dev/api/generate-content)
- [vLLM kaynak kodu: sampling_params.py](https://github.com/vllm-project/vllm/blob/main/vllm/sampling_params.py)
- [Hugging Face transformers kaynak kodu: generation/utils.py](https://github.com/huggingface/transformers/blob/main/src/transformers/generation/utils.py)
