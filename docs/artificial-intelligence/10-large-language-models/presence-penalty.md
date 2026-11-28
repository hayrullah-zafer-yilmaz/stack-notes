---
title: Varlık cezası (Presence Penalty)
description: Varlık cezasının OpenAI API belgelerindeki formülü, bir kez geçen her token'a sabit ceza vermenin anlamı, oyuncak bir tabloda iki farklı katsayıyla önce ve sonra olasılıklar, sıklık cezasıyla karşılaştırma, konu çeşitliliği üzerine 2.000 denemelik bir benzetim, üç cezanın özet tablosu ve sık yapılan hatalar.
---

# Varlık cezası (Presence Penalty)

Varlık cezası (**presence penalty**), metinde en az bir kez geçmiş her token'dan aynı sabit miktarı düşen bir ayardır. Token'ın bir kez mi yoksa on kez mi geçtiğine bakmaz; yalnızca "geçti mi, geçmedi mi?" sorusunu sorar. Amacı tekrarı cezalandırmaktan çok, modeli henüz kullanmadığı kelimelere ve konulara yöneltmektir. Bu sayfada formülü, [sıklık cezası](./frequency-penalty) ile farkını ve konu çeşitliliğine etkisini küçük bir benzetimle göreceksiniz.

::: info Bu konuda
- OpenAI belgelerindeki formül: varlık cezası terimi
- "Geçti mi?" sorusu ile "kaç kez geçti?" sorusunun farkı
- Oyuncak bir logit tablosunda iki farklı katsayı
- Sıklık cezasıyla yan yana: merdiven ve basamak
- Konu çeşitliliği üzerine 2.000 denemelik bir benzetim
- Üç cezanın karşılaştırması ve birlikte kullanım
- Sık yapılan hatalar
:::

## Formül

OpenAI API belgelerinin "Advanced usage" sayfası iki cezayı tek bir satırda verir:

```text
mu[j] = mu[j] - c[j] * alpha_frequency - float(c[j] > 0) * alpha_presence
```

Burada `mu[j]` j'inci token'ın logiti, yani modelin o token için ürettiği ham puandır. `c[j]` o token'ın şimdiye kadar kaç kez üretildiğidir. Ortadaki terim sıklık cezasıdır ve [Sıklık cezası](./frequency-penalty) konusunda anlatılır. Bu sayfanın konusu sondaki terimdir:

```text
float(c[j] > 0) * alpha_presence
```

`c[j] > 0` ifadesi token en az bir kez geçtiyse `True`, hiç geçmediyse `False` olur. `float(True)` 1,0, `float(False)` 0,0'dır. Yani terim, geçmiş token'lar için tam olarak `alpha_presence`'e, geçmemiş token'lar için 0'a eşittir. Belgenin kendi cümlesiyle: varlık cezası, en az bir kez örneklenmiş bütün token'lara uygulanan **tek seferlik** toplamsal bir katkıdır.

Sıklık cezası sıfırken formül şöyle sadeleşir:

```text
token daha önce geçtiyse:  yeni_logit = logit − α
geçmediyse:                yeni_logit = logit
```

OpenAI Chat Completions API'de parametrenin adı `presence_penalty`'dir. −2,0 ile 2,0 arasında bir sayı alır, varsayılanı 0'dır. Başvuru belgesindeki açıklamaya göre pozitif değerler, token'ları metinde şimdiye kadar geçip geçmediklerine göre cezalandırır ve modelin **yeni konulardan söz etme** olasılığını artırır. Değer seçimi için belge her iki ceza için aynı öneriyi verir: tekrarı biraz azaltmak için 0,1 – 1 arası makuldür; 2'ye yaklaştıkça örneklerin kalitesi belirgin biçimde düşebilir.

::: tip Akılda tutun
Varlık cezası bir açma-kapama düğmesi gibidir: token bir kez geçtiği anda ceza devreye girer ve sonra hiç büyümez.
:::

## Bir adımda etkisi

Önceki iki ceza konusundaki örneği burada da kullanalım. Model "kahve çok güzel, kahve çok sıcak, kahve" metnini üretmiş ve sıradaki token'ı seçecek. Altı aday token'ın logitleri uydurmadır. Varlık cezasını iki farklı katsayıyla, 0,3 ve 0,6 ile deneyelim:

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

def varlik_cezasi(puanlar, gecmis, alfa):
    sayilar = Counter(gecmis)
    return {t: p - (alfa if sayilar[t] > 0 else 0.0) for t, p in puanlar.items()}

once = softmax(logitler)
c03 = varlik_cezasi(logitler, gecmis, 0.3)
c06 = varlik_cezasi(logitler, gecmis, 0.6)
s03, s06 = softmax(c03), softmax(c06)
print(f"{'token':<7}{'logit':>7}{'α=0.3':>7}{'α=0.6':>7}{'p önce':>9}{'p 0.3':>7}{'p 0.6':>7}")
for t in logitler:
    print(f"{t:<7}{logitler[t]:>7.2f}{c03[t]:>7.2f}{c06[t]:>7.2f}{once[t]:>9.3f}{s03[t]:>7.3f}{s06[t]:>7.3f}")
```

```text
token    logit  α=0.3  α=0.6   p önce  p 0.3  p 0.6
çok       3.20   2.90   2.60    0.509  0.455  0.398
de        2.70   2.70   2.70    0.309  0.372  0.440
güzel     1.40   1.10   0.80    0.084  0.075  0.066
sıcak     1.00   0.70   0.40    0.056  0.050  0.044
ama       0.40   0.40   0.40    0.031  0.037  0.044
kahve    -0.60  -0.90  -1.20    0.011  0.010  0.009
```

`varlik_cezasi` fonksiyonu, `Counter` ile her token'ın geçiş sayısını bulur ama sayının kendisini kullanmaz; yalnızca sıfırdan büyük olup olmadığına bakar. Bu yüzden üç kez geçen "kahve" ile bir kez geçen "güzel" aynı miktarı kaybeder: α = 0,3 ile ikisi de 0,30, α = 0,6 ile ikisi de 0,60.

Tablodan iki sonuç çıkar:

- **α = 0,3 yetmez.** "çok"un logiti 2,90'a iner ama "de"nin 2,70'inin hala üstündedir. Açgözlü kod çözme yine "çok"u seçer.
- **α = 0,6 sırayı değiştirir.** "çok" 2,60'a iner, "de" 2,70 ile öne geçer.

[Sıklık cezası](./frequency-penalty) aynı sonuca α = 0,3 ile ulaşıyordu, çünkü iki kez geçen "çok"tan 0,6 düşüyordu. Varlık cezasında aynı etki için katsayıyı iki katına çıkarmak gerekti; bunun bedeli de bir kez geçen "güzel" ve "sıcak"ın da 0,6 kaybetmesidir.

## Sıklık cezasıyla yan yana

İki cezanın farkını en iyi, bir token'ın geçiş sayısı arttıkça ne kadar ceza aldığına bakarak görürsünüz:

<LlmPresenceVsFrequencyDiagram />

Sıklık cezası bir merdiven gibi yükselir: her yeni geçiş, cezayı bir basamak daha artırır. Varlık cezası ise tek bir basamaktır: ilk geçişte çıkılır ve orada kalınır. Bu fark iki cezaya farklı işler yükler:

- **Sıklık cezası**, aynı token'ın **aşırı** kullanımını önler. Bir kelimenin onuncu kez geçmesi, ikinci kez geçmesinden çok daha pahalıdır.
- **Varlık cezası**, **hiç kullanılmamış** token'ları öne çıkarır. Bir kez kullanılan her kelime aynı dezavantajı taşır, kullanılmamış her kelime ise bu dezavantajdan kurtulur. Sonuç, modelin yeni kelimelere ve dolayısıyla yeni konulara açılmasıdır.

::: tip Akılda tutun
Sıklık cezası "aynı şeyi çok söyleme" der; varlık cezası "henüz söylemediğin bir şey söyle" der.
:::

## Konu çeşitliliği: küçük bir benzetim

"Yeni konulara açılmak" sözünü sayılarla görelim. Bir modelin kahve hakkında bir metin yazdığını ve her adımda sekiz konudan birini seçtiğini varsayalım. Her konu tek bir token'la temsil ediliyor. Konuların logitleri uydurmadır: "fiyat" ve "tat" en olası, "tarih" en az olası konudur.

Model her adımda olasılıklara göre rastgele seçim yapar; bu işleme örnekleme denir ve [Örnekleme](./sampling) konusunda anlatılır. Rastgelelik yüzünden tek bir denemenin sonucu şansa bağlıdır. Bu yüzden 12 adımlık üretimi 2.000 kez tekrarlayıp ortalamaya bakacağız. Rastgele sayı üretecini sabit bir tohumla (`random.Random(42)`) başlatıyoruz; böylece kodu her çalıştırdığınızda aynı sonuçları alırsınız.

```python
import math
import random
from collections import Counter

konular = {"fiyat": 2.0, "tat": 1.8, "koku": 1.2, "köken": 0.8,
           "kavurma": 0.6, "demleme": 0.5, "fincan": 0.3, "tarih": 0.2}

def ornekle(puanlar, rng):
    en_buyuk = max(puanlar.values())
    agirliklar = [math.exp(p - en_buyuk) for p in puanlar.values()]
    return rng.choices(list(puanlar), weights=agirliklar)[0]

def uret(varlik, siklik, rng, adim=12):
    secilenler = []
    for _ in range(adim):
        c = Counter(secilenler)
        puanlar = {t: p - c[t] * siklik - (varlik if c[t] > 0 else 0.0)
                   for t, p in konular.items()}
        secilenler.append(ornekle(puanlar, rng))
    return secilenler

for varlik, siklik in [(0.0, 0.0), (1.0, 0.0), (2.0, 0.0), (0.0, 0.5)]:
    rng = random.Random(42)
    farkli = en_sik = 0
    for _ in range(2000):
        s = uret(varlik, siklik, rng)
        farkli += len(set(s))
        en_sik += Counter(s).most_common(1)[0][1]
    print(f"varlık={varlik} sıklık={siklik}: "
          f"ortalama {farkli / 2000:.2f} farklı konu, en sık konu {en_sik / 2000:.2f} kez")
```

```text
varlık=0.0 sıklık=0.0: ortalama 5.55 farklı konu, en sık konu 4.39 kez
varlık=1.0 sıklık=0.0: ortalama 6.72 farklı konu, en sık konu 3.65 kez
varlık=2.0 sıklık=0.0: ortalama 7.62 farklı konu, en sık konu 3.17 kez
varlık=0.0 sıklık=0.5: ortalama 6.52 farklı konu, en sık konu 3.34 kez
```

Kodun parçaları:

- `ornekle`, logitlerin üstellerini ağırlık olarak kullanıp `rng.choices` ile bir token seçer. `choices` ağırlıkların toplamının 1 olmasını beklemez; bu, softmax'i ayrıca yazmadan aynı dağılımdan seçmek demektir.
- `uret`, her adımda o ana kadar seçilenleri sayar ve iki cezayı OpenAI formülündeki gibi birlikte uygular.
- Ana döngü her ayar için 2.000 üretim yapar. Her üretimde kaç farklı konu seçildiğini (`len(set(s))`) ve en sık konunun kaç kez seçildiğini (`most_common(1)`) toplar, sonra ortalamasını yazar.

Sonuçları okuyalım. Cezasız üretimde 12 adımda ortalama 5,55 farklı konu görülür; en sık konu (çoğunlukla "fiyat") 4,39 kez seçilir. Varlık cezası 1,0 olunca farklı konu sayısı 6,72'ye, 2,0 olunca 7,62'ye çıkar. Sekiz konunun neredeyse hepsine değinilmeye başlanır.

Son satır iki cezanın farkını gösterir. Sıklık cezası 0,5 ile farklı konu sayısı 6,52'dir; varlık cezası 1,0'dan biraz azdır. Ama en sık konunun tekrar sayısını daha çok düşürür: 3,34'e karşı 3,65. Varlık cezası çeşitliliği, sıklık cezası tekrarın üst sınırını hedefler.

::: warning Varlık cezası baskın bir token'ın tekrarını durdurmaz
Varlık cezası, ilk geçişten sonra büyümediği için bütün kullanılmış token'ları eşit cezalandırır. Kullanılmış token'lar arasında sıralama değişmez: "fiyat" ilk geçişten sonra da "tat"tan önde kalır. Yukarıdaki benzetimde varlık cezası 2,0'da bile en sık konu ortalama 3,17 kez seçilir. Bir kelimenin metni ele geçirmesini önlemek istiyorsanız sıklık cezası daha uygun araçtır.
:::

## Üç cezanın karşılaştırması

| Özellik | [Tekrar cezası](./repetition-penalty) | [Sıklık cezası](./frequency-penalty) | Varlık cezası |
| --- | --- | --- | --- |
| İşlem | Logiti θ'ya böler (negatifse θ ile çarpar) | Logitten c × α çıkarır | Logitten α çıkarır (c > 0 ise) |
| Geçiş sayısına bakar mı? | Hayır | Evet, doğrusal büyür | Hayır |
| Etkisiz değer | θ = 1 | α = 0 | α = 0 |
| Tipik kaynak | CTRL (2019), Hugging Face, vLLM, Ollama | OpenAI, Gemini, vLLM | OpenAI, Gemini, vLLM |
| Prompt'u sayar mı? | Hugging Face ve vLLM'de evet | Belgelere göre üretilen metne bakar | Belgelere göre üretilen metne bakar |

Google'ın Gemini API belgesi de varlık cezasını aynı biçimde tanımlar: token cevapta daha önce görüldüyse uygulanan, açık ya da kapalı (ikili) bir ceza. Belgeye göre token'ın ilk geçişten sonra kaç kez kullanıldığına bağlı değildir; her kullanımda artan bir ceza için `frequencyPenalty` önerilir. Pozitif değer kelime dağarcığını genişletir, negatif değer daraltır.

İki ceza birlikte kullanılabilir. OpenAI formülü ikisini zaten aynı satırda toplar. Örneğin `presence_penalty=0.3` ve `frequency_penalty=0.3` ile iki kez geçmiş bir token 0,3 + 2 × 0,3 = 0,9 kaybeder.

::: warning Yeni konuya itmek her zaman iyi değildir
Varlık cezası modeli "henüz söylenmemiş" token'lara iter. Beyin fırtınası, öykü yazımı ya da fikir listesi için bu istenen bir şeydir. Ama bir belgeyi özetlerken, bir soruyu tek bir kaynağa dayanarak cevaplarken ya da bir müşterinin adını ve sipariş numarasını tekrar tekrar kullanması gereken bir yazışmada, model doğru terimden uzaklaşıp konunun dışına çıkabilir. Doğruluk gereken işlerde varlık cezasını 0'da bırakın.
:::

::: tip Akılda tutun
Çeşitlilik istediğiniz yaratıcı işlerde varlık cezasını küçük değerlerle (0,1 – 0,5) deneyin. Aynı kelimenin aşırı tekrarı sorunsa sıklık cezasına, doğruluk gereken işlerde ise ikisinin de 0 olduğu ayara dönün.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Varlık cezası | presence penalty | Token en az bir kez geçtiyse logitinden sabit α çıkaran ceza. |
| Sıklık cezası | frequency penalty | Logitten geçiş sayısı × α çıkaran ceza. |
| Tekrar cezası | repetition penalty | Geçmiş token'ın logitini bir kez θ'ya bölen çarpımsal ceza. |
| Örnekleme | sampling | Sıradaki token'ı olasılıklara göre rastgele seçmek. |
| Tohum | seed | Rastgele sayı üretecinin başlangıç değeri; aynı tohum aynı sonuçları verir. |
| Kelime dağarcığı | vocabulary (of a response) | Bir cevapta kullanılan farklı kelimelerin kümesi. |

## Özet

::: tip Özet
- Varlık cezası, OpenAI formülündeki `float(c[j] > 0) * alpha_presence` terimidir: token en az bir kez geçtiyse logitten α çıkar.
- Ceza tek seferliktir; bir kez geçen ile üç kez geçen token aynı miktarı kaybeder.
- Örnek tabloda α = 0,3 sırayı değiştirmez, α = 0,6 değiştirir. Sıklık cezası aynı işi α = 0,3 ile yapıyordu.
- 2.000 denemelik benzetimde varlık cezası 2,0, 12 adımdaki farklı konu sayısını ortalama 5,55'ten 7,62'ye çıkarır.
- Varlık cezası çeşitliliği artırır ama baskın bir token'ın tekrarını sınırlamaz; bunun için sıklık cezası daha uygundur.
- Parametre OpenAI Chat Completions'ta −2,0 ile 2,0 arasındadır; Gemini API ve vLLM'de de bulunur.
:::

## Kaynaklar

- [OpenAI belgeleri: Advanced usage, Frequency and presence penalties](https://developers.openai.com/api/docs/guides/advanced-usage)
- [OpenAI API başvurusu: Create chat completion](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create)
- [Google AI for Developers: Gemini API, Generating content (GenerationConfig)](https://ai.google.dev/api/generate-content)
- [vLLM kaynak kodu: sampling_params.py](https://github.com/vllm-project/vllm/blob/main/vllm/sampling_params.py)
- [Python belgeleri: random.choices](https://docs.python.org/3/library/random.html#random.choices)
