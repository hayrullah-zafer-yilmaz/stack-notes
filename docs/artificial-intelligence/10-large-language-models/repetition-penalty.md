---
title: Tekrar cezası (Repetition Penalty)
description: Tekrar döngüsü sorunu, CTRL makalesindeki çarpımsal tekrar cezası formülü, negatif logitlerdeki işaret sorunu ve Hugging Face'in çözümü, oyuncak bir logit tablosunda önce ve sonra olasılıklar, cezanın bir tekrar döngüsünü kırması, hangi token'ların sayıldığı, değer seçimi ve sık yapılan hatalar.
---

# Tekrar cezası (Repetition Penalty)

Bir dil modelinden uzun bir metin istediğinizde bazen aynı cümlenin tekrar tekrar yazıldığını görürsünüz: "hava çok güzel ve hava çok güzel ve hava çok güzel...". Tekrar cezası (**repetition penalty**), daha önce geçmiş token'ların puanını düşürerek bu döngüyü kırmaya çalışan basit bir ayardır. Bu sayfada cezanın formülünü, negatif sayılarda neden dikkat gerektirdiğini ve küçük bir Python örneğinde sayıları nasıl değiştirdiğini göreceksiniz.

::: info Bu konuda
- Modeller neden kendini tekrar eder?
- Logit ve olasılık: kısa bir hatırlatma
- CTRL makalesindeki formül ve önerilen θ ≈ 1,2 değeri
- Negatif logitlerde işaret sorunu ve Hugging Face'in çözümü
- Oyuncak bir logit tablosunda cezadan önce ve sonra olasılıklar
- Cezanın bir tekrar döngüsünü kırması
- Hangi token'lar sayılır, hangi değer seçilir?
:::

## Sorun: model kendini tekrar ediyor

Bir LLM metni parça parça üretir. Bu parçalara token (Türkçe kaynaklarda "belirteç") denir. Bir token bazen bir kelime, bazen bir kelimenin parçası ya da bir noktalama işaretidir. Model her adımda "sıradaki token ne olsun?" sorusunu cevaplar, seçtiği token'ı metnin sonuna ekler ve aynı soruyu yeniden sorar. Bu döngünün ayrıntıları [Özbağlanımlı modelleme](./autoregressive-modeling) konusunda, metnin token'lara nasıl bölündüğü ise [Tokenizasyon hattı](./tokenization-pipeline) konusunda anlatılır.

Her adımda en olası token'ı seçmeye [açgözlü kod çözme](./greedy-decoding) denir. Bu yöntem basit ve tekrarlanabilirdir, ama bilinen bir zaafı vardır: model bir kez "hava çok güzel ve" yazdıktan sonra, "ve"den sonra en olası devam yine "hava" olabilir. Ardından yine "çok", yine "güzel", yine "ve" gelir. Model bir döngüye girmiştir ve kendi başına çıkamaz. CTRL modelini tanıtan 2019 tarihli makale de bunu açıkça söyler: açgözlü seçim, iyi eğitilmiş büyük modellerde bile ifade ve cümle tekrarları üretir.

Tekrar cezasının fikri şudur: metinde daha önce geçmiş her token'ın puanını biraz düşür. Böylece model, aynı token'ı yeniden seçmek için daha güçlü bir gerekçeye ihtiyaç duyar.

::: tip Akılda tutun
Tekrar cezası modeli değiştirmez; yalnızca model bir sonraki token için puanlarını verdikten sonra, seçimden önce bu puanları düzeltir.
:::

## Logit ve olasılık: kısa bir hatırlatma

Model her adımda sözlüğündeki (**vocabulary**) her token için bir ham puan üretir. Bu puanlara logit denir. Logit herhangi bir gerçek sayı olabilir: 3,2 de olabilir, −0,6 da. Büyük logit "bu token'ı seçmeye daha yatkınım" demektir. Logitlerin ne olduğu [Logit değerleri](./logits) konusunda ayrıntılı anlatılır.

Logitleri olasılığa çeviren işleme softmax denir. Softmax her logitin üstelini (eᵡ) alır ve bunları toplama böler. Sonuçta hepsi pozitif ve toplamı 1 olan sayılar çıkar. İki özelliği bu sayfada önemlidir:

- Logit büyüdükçe olasılık büyür, küçüldükçe olasılık küçülür. Sıra korunur.
- Olasılıklar birbirine bağlıdır. Bir token'ın olasılığı düşerse, toplam yine 1 olacağı için diğerlerinin olasılığı yükselir.

Softmax'in ayrıntıları [Softmax olasılıkları](./softmax) konusunda. Cezalar, logitler ile softmax arasında çalışır: logiti değiştirirler, softmax da yeni logitlerden yeni olasılıklar hesaplar.

## CTRL'deki formül

Tekrar cezasının bugün en çok kullanılan biçimi, Eylül 2019'da yayımlanan CTRL makalesinden gelir (Keskar ve arkadaşları, "CTRL: A Conditional Transformer Language Model for Controllable Generation"). Makale buna cezalı örnekleme (**penalized sampling**) der ve olasılığı şöyle tanımlar:

```text
p_i = exp(x_i / (T · I(i ∈ g))) / Σ_j exp(x_j / (T · I(j ∈ g)))

I(c) = θ   eğer c doğruysa
I(c) = 1   değilse
```

Sembolleri tek tek açalım:

- `x_i`: i'inci token'ın logiti.
- `T`: sıcaklık (**temperature**). Bütün logitleri aynı sayıya bölerek dağılımı sivriltir ya da yayar. Ayrıntıları [Sıcaklık](./temperature) konusunda. Bu sayfada T = 1 alacağız, yani sıcaklık etkisizdir.
- `g`: o ana kadar üretilmiş token'ların listesi.
- `I(i ∈ g)`: i'inci token daha önce üretildiyse θ, üretilmediyse 1.
- `θ` (teta): ceza katsayısı. θ = 1 ise hiçbir şey değişmez.

Kısacası: **daha önce geçen bir token'ın logiti θ'ya bölünür**, geçmeyenlerinki olduğu gibi kalır. Makalenin önerisi de açıktır: açgözlü seçimle birlikte θ ≈ 1,2 kullanmak, doğru kalan üretim ile tekrar etmeme arasında iyi bir denge sağlar.

İki ayrıntıya dikkat edin. Birincisi, ceza **bir kez** uygulanır. Token geçmişte bir kez de geçmiş olsa, on kez de geçmiş olsa logit yalnızca bir kez θ'ya bölünür. Kaç kez geçtiğine göre artan bir ceza istiyorsanız [Sıklık cezası](./frequency-penalty) konusuna bakın. İkincisi, ceza **çarpımsaldır**: logit bir sayı eklenerek ya da çıkarılarak değil, bölünerek değiştirilir. Bu ikinci ayrıntı, bir sonraki bölümdeki soruna yol açar.

::: tip Akılda tutun
CTRL tipi tekrar cezası, daha önce geçen her token'ın logitini bir kez θ'ya böler. θ = 1 etkisizdir; makalenin önerdiği değer 1,2 civarıdır.
:::

## Negatif logitlerde işaret sorunu

Bölme, pozitif bir sayıyı sıfıra yaklaştırır: 3,2 / 1,2 = 2,67. Pozitif bir logit için sıfıra yaklaşmak küçülmek demektir. Puan düşer ve ceza istendiği gibi çalışır.

Negatif bir sayıyı bölmek de onu sıfıra yaklaştırır: −0,6 / 1,2 = −0,5. Ama negatif bir sayı için sıfıra yaklaşmak **büyümek** demektir. −0,5, −0,6'dan büyüktür. Yani formül olduğu gibi uygulanırsa, logiti negatif olan bir token cezalandırılmak yerine **ödüllendirilir**.

Bu yüzden açık ağırlıklı modelleri çalıştırmak için en yaygın Python kütüphanelerinden biri olan Hugging Face transformers, cezayı işarete göre iki parçalı uygular:

```text
eğer token daha önce geçtiyse:
    logit > 0 ise   yeni_logit = logit / θ
    logit < 0 ise   yeni_logit = logit × θ
```

Negatif logit θ ile çarpılınca sıfırdan uzaklaşır: −0,6 × 1,2 = −0,72. Puan düşer. Böylece ceza, logitin işareti ne olursa olsun aynı yönde çalışır. Kütüphanenin kaynak kodundaki satır da tam olarak budur: puan sıfırdan küçükse çarp, değilse böl.

<LlmRepetitionPenaltySignDiagram />

::: warning θ'yı 1'in altına indirmek cezayı ödüle çevirir
Hugging Face belgeleri, 1,0'ın üzerindeki değerlerin tekrarı cezalandırdığını, 0 ile 1 arasındaki değerlerin ise tekrarı **ödüllendirdiğini** söyler. θ = 0,8 yazarsanız model daha önce kullandığı token'lara daha çok yönelir. Tekrarı azaltmak istiyorsanız değer her zaman 1'den büyük olmalıdır.
:::

## Python ile bir adım

Şimdi formülü küçük bir örnekte uygulayalım. Model "kahve çok güzel, kahve çok sıcak, kahve" metnini üretmiş olsun ve sıradaki token'ı seçecek olsun. Gerçek bir modelin sözlüğünde on binlerce token vardır. Burada yalnızca altı aday token ve uydurma logitler kullanıyoruz. Sayılar gerçek bir modelden alınmamıştır; yalnızca mekanizmayı göstermek içindir.

```python
import math

gecmis = ["kahve", "çok", "güzel", ",", "kahve", "çok", "sıcak", ",", "kahve"]
logitler = {"çok": 3.2, "de": 2.7, "güzel": 1.4, "sıcak": 1.0, "ama": 0.4, "kahve": -0.6}

def softmax(puanlar):
    en_buyuk = max(puanlar.values())
    us = {t: math.exp(p - en_buyuk) for t, p in puanlar.items()}
    toplam = sum(us.values())
    return {t: u / toplam for t, u in us.items()}

def tekrar_cezasi(puanlar, gecmis, ceza):
    gorulen = set(gecmis)
    yeni = {}
    for token, puan in puanlar.items():
        if token in gorulen:
            yeni[token] = puan / ceza if puan > 0 else puan * ceza
        else:
            yeni[token] = puan
    return yeni

cezali = tekrar_cezasi(logitler, gecmis, 1.2)
once, sonra = softmax(logitler), softmax(cezali)
print(f"{'token':<7}{'logit':>7}{'cezalı':>8}{'p önce':>9}{'p sonra':>9}")
for t in logitler:
    print(f"{t:<7}{logitler[t]:>7.2f}{cezali[t]:>8.2f}{once[t]:>9.3f}{sonra[t]:>9.3f}")
```

```text
token    logit  cezalı   p önce  p sonra
çok       3.20    2.67    0.509    0.391
de        2.70    2.70    0.309    0.405
güzel     1.40    1.17    0.084    0.087
sıcak     1.00    0.83    0.056    0.063
ama       0.40    0.40    0.031    0.041
kahve    -0.60   -0.72    0.011    0.013
```

Kodda neler oluyor?

- `softmax` fonksiyonu, her logitten en büyük logiti çıkarıp sonra üstelini alır. Bu çıkarma sonucu değiştirmez, ama büyük sayıların taşmasını önler. Bu, softmax yazılırken kullanılan standart bir hiledir.
- `tekrar_cezasi`, geçmişi bir kümeye (`set`) çevirir. Küme her token'ı bir kez tutar; "kahve"nin üç kez geçmiş olması önemli değildir. Bu, cezanın sayıma bakmadığını koddan da gösterir.
- Daha önce geçen token'ların pozitif logitleri 1,2'ye bölünür, negatif olanlar 1,2 ile çarpılır. "de" ve "ama" metinde hiç geçmediği için olduğu gibi kalır.

Sonuçları okuyalım. Ceza olmadan model "çok"u 0,509 olasılıkla seçerdi; açgözlü kod çözme de onu seçer ve "kahve çok" diye üçüncü kez aynı kalıba girerdi. Cezadan sonra "çok"un logiti 2,67'ye düşer ve "de"nin 2,70'lik logitinin altında kalır. İlk sıra artık "de"dir: "kahve de...". Döngü kırılmıştır.

Tablodaki ilginç bir ayrıntı daha var. "güzel" ve "sıcak" da cezalandırıldı, ama olasılıkları biraz **arttı** (0,084'ten 0,087'ye). Bunun nedeni softmax'in olasılıkları birbirine bağlamasıdır: "çok" 0,118'lik olasılık kaybetti ve bu pay geri kalan token'lara dağıldı. Bir token'ın logitini düşürmek, onun olasılığının mutlaka düşeceği anlamına gelmez; asıl önemli olan diğerlerine göre sırasıdır.

<LlmRepetitionPenaltyBarsDiagram />

::: tip Akılda tutun
Ceza logitleri değiştirir, olasılıkları ise softmax yeniden hesaplar. Bu yüzden cezanın etkisini tek bir token'a bakarak değil, token'ların birbirine göre sırasına bakarak değerlendirin.
:::

## Döngüyü kırmak: küçük bir üretim örneği

Tek bir adım yerine bütün bir üretimi izleyelim. Aşağıdaki "model", her token için sıradaki token'ın logitlerini veren el yapımı bir tablodur. Gerçek bir LLM bütün metne bakar; bu oyuncak model yalnızca son token'a bakar. Böyle modellere ikili model (**bigram model**) denir. Döngüyü görmek için bu kadarı yeter.

```python
ikili = {
    "<baş>":  {"bugün": 2.0, "hava": 1.0},
    "bugün":  {"hava": 2.5, "deniz": 1.2},
    "hava":   {"çok": 2.0, "biraz": 1.5},
    "çok":    {"güzel": 2.2, "sıcak": 1.9},
    "biraz":  {"serin": 1.8, "güzel": 1.0},
    "güzel":  {"ve": 1.6, ".": 1.5},
    "sıcak":  {"ve": 1.5, ".": 1.4},
    "serin":  {".": 2.0, "ve": 0.5},
    "ve":     {"hava": 2.0, "deniz": 1.8},
    "deniz":  {"çok": 1.9, "sakin": 1.7},
    "sakin":  {".": 2.0},
}

def tekrar_cezasi(puanlar, gecmis, ceza):
    gorulen = set(gecmis)
    return {t: (p / ceza if p > 0 else p * ceza) if t in gorulen else p
            for t, p in puanlar.items()}

def uret(ceza, en_fazla=12):
    gecmis = ["<baş>"]
    while len(gecmis) <= en_fazla:
        puanlar = tekrar_cezasi(ikili[gecmis[-1]], gecmis, ceza)
        secilen = max(puanlar, key=puanlar.get)
        gecmis.append(secilen)
        if secilen == ".":
            break
    return " ".join(gecmis[1:])

print(uret(1.0))  # → bugün hava çok güzel ve hava çok güzel ve hava çok güzel
print(uret(1.2))  # → bugün hava çok güzel ve deniz sakin .
```

`uret` her adımda son token'ın satırını alır, cezayı uygular ve en yüksek puanlı token'ı seçer (`max(puanlar, key=puanlar.get)`). Nokta gelince durur. Nokta hiç gelmezse 12 token'da durur; bu sınır, gerçek API'lerdeki [En fazla çıktı token'ı](./max-output-tokens) ayarının küçük bir karşılığıdır.

Ceza 1,0 iken (yani ceza yokken) model "ve"den sonra her seferinde 2,0 puanla "hava"yı seçer ve döngüye girer. Metin 12 token'lık sınıra çarpana kadar aynı kalıbı tekrarlar. Ceza 1,2 iken ilk "ve"de "hava" daha önce geçtiği için logiti 2,0 / 1,2 ≈ 1,67'ye düşer. "deniz" ise hiç geçmediği için 1,8'de kalır ve seçilir. Aynı şey bir sonraki adımda tekrarlanır: "çok" cezalıdır (1,9 / 1,2 ≈ 1,58), "sakin" (1,7) seçilir. Cümle bir noktayla biter.

## Hangi token'lar sayılır?

"Daha önce geçen" sözü iki farklı şey anlamına gelebilir: yalnızca modelin ürettiği token'lar mı, yoksa sizin yazdığınız prompt (istem) da mı? Kütüphaneler burada farklı davranır:

| Araç | Parametre | Prompt sayılır mı? | Not |
| --- | --- | --- | --- |
| Hugging Face transformers | `repetition_penalty` | Evet, varsayılan olarak | `RepetitionPenaltyLogitsProcessor` sınıfının `prompt_ignore_length` seçeneğiyle prompt dışarıda bırakılabilir. |
| vLLM | `repetition_penalty` | Evet | Belgesi "prompt'ta ve şimdiye kadar üretilen metinde" geçen token'ları cezalandırdığını söyler. |
| Ollama | `repeat_penalty` | Son N token'a bakar | `repeat_last_n` geriye kaç token bakılacağını belirler (varsayılan 64). `repeat_penalty`'nin varsayılanı 1,0'dır, yani kapalıdır. |

vLLM, büyük ölçekte model sunmak için kullanılan açık kaynaklı bir çıkarım (**inference**) sunucusudur; Ollama ise modelleri kendi bilgisayarınızda çalıştırmaya yarayan bir araçtır. Buradaki "çıkarım", bir modeli çalıştırıp cevap üretmek demektir; [Mantıksal akıl yürütme](../03-fundamentals/logical-reasoning) konusundaki mantıksal çıkarımla karıştırmayın.

Prompt'un sayılması önemlidir. Bir belgeyi özetletiyorsanız, belgedeki her önemli kelime prompt'ta geçmiştir. Tekrar cezası bu kelimelerin hepsini cezalandırır; model özette doğru terimi kullanmak yerine eş anlamlı ya da daha zayıf bir kelimeye kayabilir.

::: warning Ceza, metinde geçmesi gereken token'ları da vurur
Tekrar cezası "kötü" tekrar ile "gerekli" tekrarı ayırt edemez. Özel isimler, ürün kodları, kodlama dillerindeki anahtar sözcükler, JSON anahtarları ve noktalama işaretleri doğal olarak tekrar eder. Türkçede sık kullanılan ekler de çoğu zaman ayrı token olarak bölünür. Yüksek bir ceza, modelin "Ankara" yerine "başkent" yazmasına, bir değişken adını değiştirmesine ya da cümleyi tuhaf bir ekle bitirmesine yol açabilir. Kod ve yapılandırılmış çıktı üretirken cezayı kapalı tutun ya da çok düşük seçin.
:::

## Değer seçimi

θ için tek bir doğru değer yoktur. Elinizdeki bilgiler şunlardır:

- **1,0** cezasızdır. Ollama'da varsayılan budur.
- **1,1 – 1,3** aralığı en sık kullanılan aralıktır. CTRL makalesi 1,2'yi önerir; Hugging Face belgesindeki örnek 1,1 kullanır.
- **Daha yüksek değerler** (Ollama belgesinin örneğiyle 1,5) tekrarı daha sert cezalandırır. Bedeli, modelin geçmişte kullandığı doğru kelimelerden de kaçması ve daha zayıf seçeneklere kaymasıdır.
- **1'in altı** tekrarı ödüllendirir; nadiren işe yarar.

Değeri seçerken asıl ölçüt kendi verinizdir. Aynı prompt'larla birkaç değer deneyin ve çıktıları yan yana okuyun.

::: warning Tekrar cezası her API'de bulunmaz
Bu parametre açık ağırlıklı modelleri çalıştıran araçlarda (Hugging Face, vLLM, Ollama) yaygındır. Kasım 2026 itibarıyla OpenAI'ın Chat Completions API başvuru belgesinde `repetition_penalty` yoktur; bunun yerine toplamsal çalışan [sıklık cezası](./frequency-penalty) ve [varlık cezası](./presence-penalty) vardır. Anthropic'in Messages API başvuru belgesinde bu üç cezadan hiçbiri yoktur. Bir kütüphaneden ötekine geçerken "ceza" adlı parametrelerin aynı formülü kullandığını varsaymayın.
:::

::: warning Ceza, kötü bir örnekleme ayarının yamasıdır, ilacı değil
Tekrar döngüleri en çok açgözlü kod çözmede ve çok düşük sıcaklıkta görülür. Çoğu sohbet modeli, [sıcaklık](./temperature) ve [top-p örnekleme](./top-p-sampling) gibi ayarlarla zaten makul çeşitlilikte metin üretir. Önce örnekleme ayarlarını düzeltin; tekrar cezasını ancak döngü hala sürüyorsa ve küçük adımlarla ekleyin.
:::

::: tip Akılda tutun
Tekrar cezasını küçük başlatın (1,1 civarı), prompt'un da sayılıp sayılmadığını kullandığınız aracın belgesinden kontrol edin ve kod ya da JSON üretirken kapatmayı düşünün.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Tekrar cezası | repetition penalty | Daha önce geçen token'ların logitini bir kez θ'ya bölerek (negatifse θ ile çarparak) düşüren ayar. |
| Cezalı örnekleme | penalized sampling | CTRL makalesinin tekrar cezası içeren örnekleme yöntemine verdiği ad. |
| Logit | logit | Modelin her token için ürettiği ham, sınırsız puan. |
| Softmax | softmax | Logitleri toplamı 1 olan olasılıklara çeviren fonksiyon. |
| Açgözlü kod çözme | greedy decoding | Her adımda en olası token'ı seçen yöntem. |
| İkili model | bigram model | Sıradaki token'ı yalnızca son token'a bakarak tahmin eden basit model. |
| Çıkarım | inference | Eğitilmiş bir modeli çalıştırıp çıktı üretmek. |
| Ceza katsayısı | penalty coefficient (θ) | Cezanın gücünü belirleyen sayı; 1 etkisizdir. |

## Özet

::: tip Özet
- Açgözlü kod çözme ve düşük sıcaklık, modeli "hava çok güzel ve hava çok güzel ve..." gibi döngülere sokabilir.
- CTRL makalesi (Keskar ve arkadaşları, 2019), daha önce üretilmiş token'ların logitini θ'ya bölmeyi önerir; önerilen değer θ ≈ 1,2'dir.
- Ceza bir kez uygulanır: token'ın kaç kez geçtiği önemli değildir.
- Negatif bir logiti bölmek onu büyütür. Hugging Face bu yüzden negatif logitleri θ ile çarpar.
- Örnekte ceza, "çok"un logitini 3,20'den 2,67'ye indirir ve ilk sırayı "de"ye bırakır. Softmax yeniden normalleştirdiği için bazı cezalı token'ların olasılığı bile biraz artabilir.
- Hugging Face ve vLLM prompt'taki token'ları da sayar; Ollama son 64 token'a bakar. Kasım 2026 itibarıyla OpenAI ve Anthropic API'lerinde bu parametre yoktur.
- Yüksek ceza, özel isimler, kod ve JSON gibi doğal olarak tekrar eden içerikleri bozar.
:::

## Kaynaklar

- [Keskar ve ark. (2019): CTRL: A Conditional Transformer Language Model for Controllable Generation (arXiv)](https://arxiv.org/abs/1909.05858)
- [Hugging Face belgeleri: Utilities for Generation (RepetitionPenaltyLogitsProcessor)](https://huggingface.co/docs/transformers/main/en/internal/generation_utils)
- [Hugging Face transformers kaynak kodu: logits_process.py](https://github.com/huggingface/transformers/blob/main/src/transformers/generation/logits_process.py)
- [vLLM kaynak kodu: sampling_params.py](https://github.com/vllm-project/vllm/blob/main/vllm/sampling_params.py)
- [Ollama belgeleri: Modelfile parametreleri](https://github.com/ollama/ollama/blob/main/docs/modelfile.mdx)
