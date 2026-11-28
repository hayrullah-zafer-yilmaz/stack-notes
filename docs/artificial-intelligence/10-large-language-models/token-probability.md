---
title: Token olasılığı (Token Probability)
description: Bir LLM'in her token'a verdiği koşullu olasılık, sözlük üzerindeki dağılım, bir metnin olasılığı ve sayıların sıfıra yuvarlanması, log olasılıklar, perplexity ve yorumu, görülmemiş token'lar ve Laplace düzeltmesi, API'lerdeki logprobs özelliği ve pratik kullanımları, olasılığın doğruluk anlamına gelmemesi.
---

# Token olasılığı (Token Probability)

Bir LLM bir sonraki token'ı tahmin ederken, sözlüğündeki her token'a bir olasılık verir. Bu sayılar modelin "ne kadar emin olduğunu" gösteren en doğrudan bilgidir. Bu sayfada token olasılıklarının nasıl okunduğunu, bir metnin tamamının olasılığının nasıl hesaplandığını, neden olasılık yerine log olasılık kullanıldığını, bir modelin ne kadar iyi olduğunun perplexity ile nasıl ölçüldüğünü ve API'lerdeki `logprobs` özelliğiyle bu bilgiyi pratikte nasıl kullanabileceğinizi göreceksiniz.

::: info Bu konuda
- Token olasılığı nedir, sözlük üzerindeki dağılım nasıl görünür?
- Bir metnin olasılığı: çarpım ve sıfıra yuvarlanma sorunu
- Log olasılıklar: neden ve nasıl kullanılır?
- Perplexity: bir modelin ne kadar "şaşırdığını" ölçmek
- Görülmemiş token'lar ve Laplace düzeltmesi
- API'lerde `logprobs`: sınıflandırma güveni ve şüpheli token'ları işaretlemek
- Olasılık neden doğruluk demek değildir?
:::

## Token olasılığı nedir?

Token, modelin işlediği metin parçasıdır; çoğu zaman bir kelime ya da kelime parçası. Türkçede "belirteç" de denir. Modelin tanıdığı bütün token'ların listesine **sözlük** (**vocabulary**) denir. Bu kavramlar [Sonraki token tahmini](./next-token-prediction) konusunda tanıtıldı.

Bir LLM her adımda şu soruyu cevaplar: "Bu bağlam verildiğinde, sıradaki token'ın X olma olasılığı nedir?" Cevap bir **koşullu olasılıktır** (**conditional probability**) ve şöyle yazılır:

> P(süt | kedi)

Dikey çizgi "... bilindiğinde" diye okunur: "Önceki metin 'kedi' iken sıradaki token'ın 'süt' olma olasılığı". Koşullu olasılığın temelleri [İstatistiksel yapay zeka](../03-fundamentals/statistical-ai) konusunda.

Model bu soruyu tek bir token için değil, sözlükteki **bütün** token'lar için aynı anda cevaplar. Sonuç bir **olasılık dağılımıdır** (**probability distribution**). Bir dağılımın iki kuralı vardır:

1. Her olasılık 0 ile 1 arasındadır.
2. Bütün olasılıkların toplamı tam olarak 1'dir.

Bu sayfa boyunca, [Sonraki token tahmini](./next-token-prediction) konusunda kurulan küçük modeli kullanacağız. Model sekiz kısa Türkçe cümleden, her token çiftinin kaç kez yan yana geldiğini sayarak öğrenir ve yalnızca bir önceki token'a bakar. Bu tür modele **bigram modeli** denir. Gerçek LLM'ler olasılıkları sayarak değil, bir sinir ağıyla hesaplar, ama olasılıkların okunuşu aynıdır.

```python
from collections import Counter, defaultdict

cumleler = [
    "kedi süt içti .", "kedi süt istedi .", "küçük kedi süt içti .",
    "kedi uyudu .", "yaşlı kedi uyudu .", "kedi mama yedi .",
    "köpek su içti .", "köpek kemik yedi .",
]

sayimlar = defaultdict(Counter)
for cumle in cumleler:
    t = cumle.split()
    for onceki, sonraki in zip(t, t[1:]):
        sayimlar[onceki][sonraki] += 1

sozluk = sorted({t for c in cumleler for t in c.split()})

def olasilik(token, onceki):
    sayac = sayimlar[onceki]
    return sayac[token] / sum(sayac.values())

dagilim = {t: olasilik(t, "kedi") for t in sozluk}
print(len(dagilim))                # → 13
print(sum(dagilim.values()))       # → 1.0
print({t: round(p, 3) for t, p in dagilim.items() if p > 0})
# → {'mama': 0.167, 'süt': 0.5, 'uyudu': 0.333}
```

`olasilik` fonksiyonu, bir çiftin sayısını önceki token'dan sonra görülen bütün token'ların sayısına böler. Metinde "kedi"den sonra 6 token gelmiş: 3 kez "süt", 2 kez "uyudu", 1 kez "mama". `Counter` nesnesi hiç görülmemiş bir token sorulduğunda hata vermez, 0 döndürür; bu yüzden sözlükteki 13 token'ın hepsi bir olasılık alır. 10 token'ın olasılığı 0'dır ve son satırda yalnızca sıfırdan büyük olanlar gösteriliyor. Toplam tam olarak 1'dir.

<LlmTokenProbabilityBarsDiagram />

Gerçek bir LLM'de tablo çok daha uzundur. 2019'da yayımlanan GPT-2'nin sözlüğünde 50.257 token vardır; yani model her adımda 50.257 olasılıktan oluşan bir dağılım üretir. Bu olasılıkların çoğu çok küçüktür, ama hiçbiri tam olarak 0 değildir. Bunun nedeni, olasılıkların [softmax](./softmax) fonksiyonuyla hesaplanmasıdır.

::: tip Akılda tutun
Token olasılığı, bağlam verildiğinde sıradaki token'ın belirli bir token olma olasılığıdır. Model her adımda sözlüğün tamamı için böyle bir olasılık verir ve bunların toplamı 1'dir.
:::

## Bir metnin olasılığı

Tek bir token'ın değil, bir metnin tamamının olasılığını bilmek de çoğu zaman gerekir. Örneğin iki çeviri adayından hangisinin daha doğal olduğunu ya da bir cümlenin modele ne kadar "tanıdık" geldiğini merak edebilirsiniz.

[Özbağlanımlı modelleme](./autoregressive-modeling) konusunda gösterildiği gibi, bir metnin olasılığı her adımdaki koşullu olasılıkların çarpımıdır. Bu kurala **zincir kuralı** (**chain rule**) denir:

> P(süt içti . | kedi) = P(süt | kedi) × P(içti | kedi süt) × P(. | kedi süt içti)

Bigram modelimiz her adımda yalnızca son token'a baktığı için bu çarpım 0,5 × 0,667 × 1 ≈ 0,333 olur.

Çarpmanın bir sorunu var: her olasılık 1'den küçük olduğu için çarpım her adımda küçülür. Gerçek bir metinde tipik bir token olasılığı 0,1 civarında olabilir. 400 token'lık, yani kabaca bir sayfalık bir metnin olasılığını hesaplamayı deneyelim:

```python
carpim = 1.0
for _ in range(400):
    carpim *= 0.1
print(carpim)  # → 0.0

import math
log_toplam = sum(math.log(0.1) for _ in range(400))
print(round(log_toplam, 2))  # → -921.03
```

Doğru cevap 10⁻⁴⁰⁰'dür, yani virgülden sonra 399 sıfır ve bir 1. Ama bilgisayarlarda ondalıklı sayıları tutan `float` türü, yaklaşık 10⁻³⁰⁸'den küçük sayıları normal olarak gösteremez; çok daha küçük sayılar sonunda 0'a yuvarlanır. Bu olaya **alttan taşma** (**underflow**) denir. Sonuç 0 çıktığı için iki metnin olasılığını karşılaştırmak da imkansız hale gelir: ikisi de "0" olur.

İkinci hesap aynı bilgiyi logaritmayla tutar. Logaritma, çarpmayı toplamaya çevirir: ln(a × b) = ln a + ln b. Böylece 400 küçük sayıyı çarpmak yerine, 400 tane −2,3 civarındaki sayıyı toplarız ve sonuç rahatça gösterilebilen −921,03 olur. `math.log` doğal logaritmadır, yani tabanı e ≈ 2,718'dir.

## Log olasılıklar

Bir olasılığın doğal logaritmasına **log olasılık** (**log probability**, kısaca **logprob**) denir. Değerleri ilk başta alışılmadık görünür, o yüzden birkaç örneğe bakalım:

| Olasılık p | Log olasılık ln p | Okunuşu |
| --- | --- | --- |
| 1 | 0 | kesin |
| 0,9 | −0,105 | çok olası |
| 0,5 | −0,693 | yazı tura |
| 0,1 | −2,303 | on seçenekten biri |
| 0,01 | −4,605 | yüz seçenekten biri |
| 0 | −∞ | imkansız |

Üç kural bu tabloyu okumaya yeter:

- Log olasılık hiçbir zaman pozitif olmaz. En büyük değeri 0'dır ve bu %100 olasılık demektir.
- 0'a yakın değerler yüksek olasılık, büyük eksi değerler düşük olasılık demektir.
- Log olasılıktan olasılığa dönmek için e üzerisini alırsınız: p = e^(log p). Python'da `math.exp(lp)`.

Şimdi "kedi süt içti ." cümlesindeki her token'ın log olasılığını hesaplayalım:

```python
def log_olasiliklar(cumle):
    t = cumle.split()
    sonuc = []
    for onceki, token in zip(t, t[1:]):
        p = olasilik(token, onceki)
        sonuc.append((token, math.log(p) if p > 0 else -math.inf))
    return sonuc

for token, lp in log_olasiliklar("kedi süt içti ."):
    print(f"{token:6} log p = {lp:.3f}   p = {math.exp(lp):.3f}")

toplam = sum(lp for _, lp in log_olasiliklar("kedi süt içti ."))
print(round(toplam, 3), round(math.exp(toplam), 3))
```

```text
süt    log p = -0.693   p = 0.500
içti   log p = -0.405   p = 0.667
.      log p = 0.000   p = 1.000
-1.099 0.333
```

Her token'ın log olasılığı ayrı ayrı hesaplandı. Olasılığı 0 olan bir token için `math.log` hata vereceğinden, fonksiyon bu durumda eksi sonsuz (`-math.inf`) döndürür. Son satırda log olasılıkların toplamı −1,099'dur ve bunun e üzerisi, çarpımla bulduğumuz 0,333 değerine eşittir. Yani toplam, çarpımla aynı bilgiyi taşır ama sıfıra yuvarlanmaz.

<LlmSequenceLogprobDiagram />

LLM'ler, eğitim kütüphaneleri ve API'ler bu yüzden olasılıkları çoğu zaman log olasılık olarak döndürür. Eğitimde kullanılan kayıp da doğru token'ın eksi log olasılığıdır; bu [Sonraki token tahmini](./next-token-prediction) konusunda anlatıldı.

::: tip Akılda tutun
Log olasılık her zaman 0 ya da eksidir; 0, %100 demektir. Bir metnin olasılığını, token olasılıklarını çarparak değil, log olasılıklarını toplayarak hesaplayın.
:::

## Perplexity: model ne kadar şaşırıyor?

Log olasılıkların toplamı metin uzadıkça büyür. 10 token'lık ve 1.000 token'lık iki metni karşılaştırmak için toplamı token sayısına bölüp **ortalama** almak gerekir. Ortalama eksi log olasılık, eğitimdeki ortalama kayıpla aynı şeydir.

Bu ortalamanın e üzerisine **perplexity** denir. Türkçede "şaşkınlık" diye çevrildiği de olur; bu sayfada "perplexity" diyeceğiz:

> perplexity = e^(−ortalama log olasılık)

Hugging Face belgeleri tanımı şöyle yapar: perplexity, bir dizinin ortalama negatif log olabilirliğinin üstelidir. Düşük perplexity, modelin metni daha iyi tahmin ettiği anlamına gelir.

Bu sayının güzel bir yorumu var: perplexity k ise model, her adımda **k eşit seçenek arasından tahmin yapıyormuş** kadar belirsizdir. Hilesiz bir zarın perplexity değeri 6'dır, çünkü her atışta 6 eşit seçenek vardır. Sözlüğündeki 13 token'a eşit olasılık veren, hiçbir şey bilmeyen bir modelin perplexity değeri de tam 13'tür.

Örnek modelimizle birkaç cümleyi ölçelim:

```python
def saskinlik(cumle):
    lps = [lp for _, lp in log_olasiliklar(cumle)]
    return math.exp(-sum(lps) / len(lps))

print(round(saskinlik("kedi süt içti ."), 3))      # → 1.442
print(round(saskinlik("kedi süt istedi ."), 3))    # → 1.817
print(round(saskinlik("köpek kemik yedi ."), 3))   # → 1.26
print(saskinlik("köpek süt içti ."))               # → inf
```

İlk üç cümle eğitim metninde geçtiği için model onları iyi tahmin ediyor: perplexity 1,26 ile 1,82 arasında, yani model her adımda ortalama bir iki seçenek arasında kalıyor. "kedi süt istedi ." biraz daha yüksek çıktı, çünkü "süt"ten sonra "istedi", "içti"ye göre daha az görülmüştü.

Son cümle ise sonsuz verdi. "köpek süt içti ." makul bir Türkçe cümle, ama eğitim metninde "köpek"ten sonra hiç "süt" gelmemiş. Model bu token'a 0 olasılık verdiği için log olasılık eksi sonsuz, perplexity de sonsuz oldu.

### Görülmemiş token'lar ve Laplace düzeltmesi

Sıfır olasılık, sayarak çalışan modellerin klasik sorunudur. Çözümlerden biri, her çiftin sayısına 1 eklemektir. Böylece hiç görülmemiş çiftler de küçük bir pay alır. Bu yönteme **Laplace düzeltmesi** (**Laplace smoothing**) ya da "bir ekleme" denir. [İstatistiksel yapay zeka](../03-fundamentals/statistical-ai) konusundaki spam filtresinde de aynı düzeltme kullanıldı.

Payın 1 artması yetmez; olasılıkların toplamının yine 1 olması için paydaya da sözlükteki token sayısı eklenir:

```python
def yumusak_olasilik(token, onceki):
    sayac = sayimlar[onceki]
    return (sayac[token] + 1) / (sum(sayac.values()) + len(sozluk))

def yumusak_saskinlik(cumle):
    t = cumle.split()
    lps = [math.log(yumusak_olasilik(b, a)) for a, b in zip(t, t[1:])]
    return math.exp(-sum(lps) / len(lps))

print(round(yumusak_olasilik("süt", "kedi"), 3))       # → 0.211
print(round(yumusak_olasilik("su", "kedi"), 3))        # → 0.053
print(round(yumusak_saskinlik("kedi süt içti ."), 3))  # → 4.662
print(round(yumusak_saskinlik("köpek süt içti ."), 3)) # → 6.84
```

Artık "su" da "kedi"den sonra küçük bir olasılık alıyor: (0 + 1) / (6 + 13) ≈ 0,053. "köpek süt içti ." cümlesinin perplexity değeri sonsuz yerine 6,84 oldu. Bedeli de görünüyor: "süt"ün olasılığı 0,5'ten 0,211'e düştü ve eğitimde görülen cümlenin perplexity değeri 1,442'den 4,662'ye çıktı. Laplace düzeltmesi, görülmemiş olaylara çok fazla pay ayırır; özellikle bu kadar küçük bir veride. Daha incelikli düzeltme yöntemleri de vardır.

Sinir ağı tabanlı LLM'lerde bu sorun kendiliğinden ortadan kalkar. Olasılıklar softmax ile hesaplandığı için hiçbir token tam 0 almaz; ayrıca model benzer kelimeler arasında genelleme yapabildiği için "köpek süt" gibi görülmemiş bir çifte de makul bir olasılık verebilir.

### Gerçek modellerde perplexity

Perplexity, dil modellerini karşılaştırmak için onlarca yıldır kullanılır. Wikipedia'ya göre 1992 itibarıyla Brown derlemi üzerinde yayımlanmış en düşük perplexity, bir trigram modeliyle elde edilen kelime başına yaklaşık 247'ydi. Bu, modelin her kelimede kabaca 247 eşit seçenek arasında kaldığı anlamına gelir.

Bugünkü modellerle verilen sayılar çok daha düşüktür, ama doğrudan karşılaştırılmaları zordur. Hugging Face belgelerindeki örnekte GPT-2'nin büyük sürümü WikiText-2 veri kümesinde ölçülür. Metin 1.024 token'lık ayrık parçalara bölündüğünde perplexity 19,44 çıkar; parçalar 512 token kaydırılarak her tahmine daha fazla bağlam verildiğinde aynı model 16,44 alır. Model aynı, metin aynı, yalnızca ölçüm yöntemi farklı.

::: warning Farklı token'laştırmalı modellerin perplexity değerleri karşılaştırılamaz
Perplexity token başına hesaplanır. Bir model metni 1.000 token'a, öteki aynı metni 1.500 token'a bölüyorsa, "token başına belirsizlik" iki farklı şeyi ölçer. Hugging Face belgeleri de token'laştırma yönteminin perplexity'yi doğrudan etkilediğini ve modeller karşılaştırılırken bunun hesaba katılması gerektiğini vurgular. Aynı şekilde bağlam uzunluğu ve ölçüm yöntemi de sonucu değiştirir. İki modeli perplexity ile karşılaştıracaksanız, aynı sözlüğü, aynı metni ve aynı ölçüm yöntemini kullandıklarından emin olun.
:::

::: tip Akılda tutun
Perplexity, ortalama eksi log olasılığın e üzerisidir. "Model her adımda kaç eşit seçenek arasında kalıyormuş gibi?" sorusunu cevaplar. Düşük olması iyidir; ama yalnızca aynı koşullarda ölçülmüş değerler karşılaştırılabilir.
:::

## API'lerde logprobs

Token olasılıkları yalnızca model eğitenler için değil, bir LLM'i API üzerinden kullananlar için de faydalıdır. Bazı API'ler, modelin ürettiği her token'ın log olasılığını cevapla birlikte döndürebilir.

Örneğin OpenAI'nin Chat Completions API'sinde iki parametre bu işe yarar (Kasım 2026 itibarıyla API başvuru belgesine göre):

- `logprobs`: `true` verilirse, çıktıdaki her token için log olasılık döndürülür. Varsayılan değeri `false`'tur.
- `top_logprobs`: 0 ile 20 arasında bir tam sayıdır. Her konumda, seçilen token'ın yanında en olası kaç alternatifin de döndürüleceğini belirler. Kullanmak için `logprobs` açık olmalıdır.

Cevapta her token için token'ın metni, log olasılığı, UTF-8 baytları ve istenirse en olası alternatifler bulunur. OpenAI'nin örnek defterinde bu bilginin kullanım alanları şöyle sıralanır: sınıflandırma sonuçlarına güven puanı vermek, soru cevaplama sistemlerinde modelin kendi cevabını değerlendirmesi, yazarken otomatik tamamlama önerilerinin ne zaman gösterileceğine karar vermek, düşük güvenli token'ları vurgulamak ve perplexity hesaplamak.

İlk kullanıma bakalım. Bir modelden yorumların duygusunu tek kelimeyle sınıflandırmasını istediğinizi düşünün. Aşağıdaki sözlük, API'nin tek bir token için döndürdüğü bilginin sadeleştirilmiş bir halidir. Değerler örnek olarak uydurulmuştur:

```python
yanit = {
    "token": "olumlu",
    "logprob": -0.11,
    "top_logprobs": [
        {"token": "olumlu", "logprob": -0.11},
        {"token": "olumsuz", "logprob": -2.4},
        {"token": "nötr", "logprob": -4.6},
    ],
}

for aday in yanit["top_logprobs"]:
    print(f'{aday["token"]:8} %{100 * math.exp(aday["logprob"]):.1f}')

guven = math.exp(yanit["logprob"])
print("otomatik" if guven >= 0.8 else "insana sor")
```

```text
olumlu   %89.6
olumsuz  %9.1
nötr     %1.0
otomatik
```

Her log olasılık `math.exp` ile olasılığa çevrildi. Model "olumlu" cevabını yaklaşık %89,6 olasılıkla seçmiş; "olumsuz" %9,1 ile ikinci sırada. Son satırda basit bir kural uygulanıyor: güven %80'in üstündeyse sonuç otomatik kabul ediliyor, değilse bir insana gönderiliyor. Böylece model emin olmadığı durumları ayırabilirsiniz.

İkinci kullanım, uzun bir cevapta şüpheli yerleri bulmaktır. Aşağıdaki listede bir cevabın token'ları ve log olasılıkları var (yine örnek değerler). Olasılığı %50'nin altında kalan token'ları köşeli parantezle işaretleyelim:

```python
cevap = [("Toplantı", -0.02), (" saat", -0.05), (" 14", -1.9),
         (":00", -0.01), ("'te", -0.3), (" başlıyor", -0.04)]

isaretli = ""
for t, lp in cevap:
    if math.exp(lp) < 0.5:                       # olasılık %50'nin altındaysa
        t = t.replace(t.strip(), "[" + t.strip() + "]")
    isaretli += t
print(isaretli)  # → Toplantı saat [14]:00'te başlıyor
```

Token'ların başındaki boşluklar, gerçek token'laştırıcıların kelime başındaki boşluğu çoğu zaman token'ın parçası yaptığını gösteriyor. "14" token'ının olasılığı e^(−1,9) ≈ 0,15'tir. Model saati yazarken kararsız kalmış; belki bağlamda saat hiç geçmiyordu ve model bir tahmin yaptı. Böyle bir işaret, kullanıcıya "bu bilgiyi kontrol edin" demek için iyi bir başlangıçtır.

Her API bu özelliği sunmaz ve sunanlar da farklı sınırlar koyabilir. Kullandığınız sağlayıcının belgelerine bakın. Sağlayıcıların bu bilgiyi sınırlamasının nedenlerinden biri, log olasılıkların ve logit ayarlarının modelin iç yapısı hakkında bilgi sızdırabilmesidir; bu konu [Logit değerleri](./logits) konusunda anlatılıyor.

::: tip Akılda tutun
API'lerin döndürdüğü `logprobs`, modelin her token'da ne kadar emin olduğunu gösterir. Sınıflandırmada eşik koymak ve uzun cevaplarda şüpheli yerleri işaretlemek için kullanılabilir.
:::

## Olasılık doğruluk değildir

Model bir cevaba %95 olasılık veriyorsa, cevabın %95 ihtimalle doğru olduğunu düşünmek caziptir. Bu ancak model **kalibre** (**calibrated**) ise geçerlidir. Kalibre bir modelde, %95 güvenle verilen cevapların gerçekten yaklaşık %95'i doğru çıkar.

LLM'lerin kalibrasyonu, eğitimin aşamasına göre değişebilir. OpenAI'nin 2023'te yayımladığı GPT-4 teknik raporu bunun açık bir örneğini verir. Rapora göre yalnızca ön eğitimden geçmiş GPT-4 modeli, çoktan seçmeli sorularda yüksek ölçüde kalibredir: verdiği güven, doğru çıkma olasılığına genellikle uyar. Ama sohbet için yapılan sonraki eğitimden sonra kalibrasyon belirgin şekilde bozulur. Ön eğitimden sonraki bu aşamalar [Talimat ayarı](./instruction-tuning) konusunda.

::: warning Yüksek olasılık, doğru cevap demek değildir
Token olasılığı, modelin eğitim verisine göre neyi "olası" bulduğunu gösterir; gerçeği değil. Eğitim verisinde sık tekrarlanan bir yanlış, yüksek olasılık alabilir. Sohbet modellerinde ise olasılıklar ayrıca kalibrasyonunu yitirmiş olabilir. Olasılıkları bir uyarı işareti olarak kullanın: düşük olasılık "kontrol et" demektir. Ama yüksek olasılığı "doğru" diye okumayın.
:::

::: danger Olasılık eşiğini tek güvenlik önlemi yapmayın
Bir sistemde "model %90'dan eminse insan onayı olmadan işlem yap" gibi bir kural koymak cazip gelebilir. Tıbbi, hukuki, finansal ya da kişileri etkileyen kararlarda bu tehlikelidir. Model, yanlış bir cevaba da çok yüksek olasılık verebilir. Ayrıca girdi metni kötü niyetli biri tarafından, modeli belirli bir cevaba yüksek güvenle yönlendirecek şekilde hazırlanmış olabilir. Olasılık eşiklerini iş yükünü azaltmak için kullanın, ama önemli kararlarda bağımsız kontrolleri ve insan denetimini koruyun. Bu konunun genel çerçevesi [Sorumlu yapay zeka](../03-fundamentals/responsible-ai) konusunda.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Token olasılığı | token probability | Bağlam verildiğinde sıradaki token'ın belirli bir token olma olasılığı. |
| Koşullu olasılık | conditional probability | Bir şey bilindiğinde başka bir şeyin olasılığı: P(token \| bağlam). |
| Olasılık dağılımı | probability distribution | Her seçeneğe 0 ile 1 arasında, toplamı 1 olan olasılıklar veren yapı. |
| Zincir kuralı | chain rule | Bir dizinin olasılığını adım adım koşullu olasılıkların çarpımı olarak yazan kural. |
| Alttan taşma | underflow | Çok küçük bir sayının bilgisayarda 0'a yuvarlanması. |
| Log olasılık | log probability (logprob) | Olasılığın doğal logaritması; her zaman 0 ya da eksi. |
| Perplexity | perplexity | Ortalama eksi log olasılığın e üzerisi; düşük olması iyidir. |
| Laplace düzeltmesi | Laplace smoothing | Görülmemiş olaylara pay ayırmak için her sayıma 1 eklemek. |
| Kalibrasyon | calibration | Modelin verdiği güvenin, cevapların gerçekten doğru çıkma oranına uyması. |

## Özet

::: tip Özet
- Model her adımda sözlükteki bütün token'lar için koşullu bir olasılık verir; bu olasılıkların toplamı 1'dir. Örnek modelde P(süt | kedi) = 0,5.
- Bir metnin olasılığı, token olasılıklarının çarpımıdır. Uzun metinlerde bu çarpım sıfıra yuvarlanır: 0,1'in 400. kuvveti Python'da 0.0 çıkar.
- Log olasılık, olasılığın doğal logaritmasıdır; 0 ya da eksidir. Çarpım yerine log olasılıklar toplanır: −0,693 − 0,405 + 0 = −1,099 ve e^(−1,099) ≈ 0,333.
- Perplexity, ortalama eksi log olasılığın e üzerisidir ve "kaç eşit seçenek arasında kalmış gibi" sorusunu cevaplar. 13 token'a eşit olasılık veren model için 13'tür.
- Sıfır olasılık sonsuz perplexity verir. Laplace düzeltmesi görülmemiş olaylara pay ayırır; sinir ağı tabanlı modellerde softmax hiçbir token'a tam 0 vermez.
- API'lerdeki `logprobs` ile sınıflandırmada güven eşiği koyabilir ve şüpheli token'ları işaretleyebilirsiniz.
- Olasılık doğruluk demek değildir; özellikle sohbet için eğitilmiş modellerde kalibrasyon bozulabilir.
:::

## Kaynaklar

- [Hugging Face Transformers belgeleri: Perplexity of fixed-length models](https://huggingface.co/docs/transformers/perplexity)
- [OpenAI API başvurusu: Chat Completions](https://developers.openai.com/api/reference/resources/chat)
- [OpenAI Cookbook: Using logprobs](https://developers.openai.com/cookbook/examples/using_logprobs)
- [OpenAI (2023), GPT-4 Technical Report (arXiv)](https://arxiv.org/html/2303.08774v6)
- [Wikipedia: Perplexity](https://en.wikipedia.org/wiki/Perplexity)
