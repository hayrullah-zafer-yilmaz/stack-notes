---
title: Sıcaklık (Temperature)
description: Sıcaklık ayarının logitleri bölerek olasılık dağılımını nasıl keskinleştirdiği ya da düzleştirdiği, formülü ve fizikteki kökeni, aynı dağılımın 0.2, 0.7, 1.0 ve 1.5 sıcaklıklarındaki tablosu, 1000 çekilişte etkisi, uç değerler, etkin seçenek sayısı, sıcaklığın neyi değiştirmediği, OpenAI, Google ve Anthropic API'lerindeki Kasım 2026 durumu ve görevlere göre pratik öneriler.
---

# Sıcaklık (Temperature)

Bir LLM'i API üzerinden kullanan hemen herkes, ilk olarak sıcaklık ayarıyla karşılaşır. Sıcaklık, modelin bir sonraki token için verdiği olasılık dağılımını çekilişten önce yeniden biçimlendirir. Düşük sıcaklık en olası adayları daha da öne çıkarır ve çıktıyı daha tutarlı yapar. Yüksek sıcaklık adaylar arasındaki farkı azaltır ve çıktıyı daha çeşitli, ama daha riskli yapar. Bu sayfada sıcaklığın tam olarak ne yaptığını aynı küçük örnek üzerinde sayılarla, tablolarla ve Python ile göreceksiniz.

::: info Bu konuda
- Sıcaklığın formülü: logitleri T'ye bölmek
- İki aday arasındaki oran sıcaklıkla nasıl değişir?
- Aynı dağılım dört sıcaklıkta: 0.2, 0.7, 1.0 ve 1.5
- 1000 çekilişte sıcaklığın etkisi ve "etkin seçenek sayısı"
- Uç değerler: T = 0 ve çok yüksek T
- Sıcaklığın değiştirmediği şeyler
- OpenAI, Google ve Anthropic API'lerinde sıcaklık (Kasım 2026)
- Hangi işte hangi sıcaklık? Pratik öneriler
:::

## Sıcaklık ne yapar?

Önce kısa bir hatırlatma. Bir LLM her adımda sözlüğündeki her token için bir ham puan, yani **logit** üretir. Token, modelin metni böldüğü parçadır (Türkçesiyle "belirteç"); bu sayfada her kelimeyi bir token sayıyoruz. [Softmax](./softmax) fonksiyonu logitleri olasılıklara çevirir: her logitin üssünü (e üzeri logit) alır ve hepsinin toplamına böler. Sonra bu olasılıklardan bir token seçilir. Seçme işinin genel anlatımı [Örnekleme](./sampling) sayfasındadır.

Sıcaklık (**temperature**), softmax'tan hemen önce bütün logitleri aynı sayıya, T'ye böler:

```text
olasılık(i) = e^(logit_i / T)  /  (e^(logit_1 / T) + e^(logit_2 / T) + ... + e^(logit_n / T))
```

T = 1 ise logitler değişmez ve modelin kendi dağılımı kullanılır. T 1'den küçükse logitler büyür, aralarındaki farklar açılır. T 1'den büyükse logitler küçülür, farklar kapanır.

Neden farkların açılıp kapanması bu kadar önemli? Çünkü softmax'ta iki token'ın olasılıkları arasındaki oran, logitleri arasındaki farka bağlıdır:

```text
olasılık(güzel) / olasılık(sıcak) = e^((logit_güzel − logit_sıcak) / T)
```

Örneğimizde "güzel" kelimesinin logiti 4.0, "sıcak" kelimesininki 3.5'tir; fark 0.5. Bu fark sıcaklığa bölünür ve üssü alınır:

| Sıcaklık | Bölünmüş fark | Oran (güzel / sıcak) | Anlamı |
| --- | --- | --- | --- |
| 0.2 | 0.5 / 0.2 = 2.5 | e^2.5 ≈ 12.18 | "güzel", "sıcak"tan 12 kat olası |
| 0.7 | 0.5 / 0.7 ≈ 0.71 | e^0.71 ≈ 2.04 | yaklaşık 2 kat |
| 1.0 | 0.5 | e^0.5 ≈ 1.65 | modelin kendi oranı |
| 1.5 | 0.5 / 1.5 ≈ 0.33 | e^0.33 ≈ 1.40 | yalnızca 1.4 kat |

Sıcaklık düştükçe öndeki aday rakiplerinden hızla uzaklaşır. Sıcaklık yükseldikçe adaylar birbirine yaklaşır.

Bunu bir yarışma jürisi gibi düşünebilirsiniz. Jüri her yarışmacıya puan verir ve ödül, puanla orantılı bir kurayla dağıtılır. Düşük sıcaklık, puan farklarını büyüten katı bir jüridir: birinci, kurayı neredeyse kesin kazanır. Yüksek sıcaklık, farkları yumuşatan hoşgörülü bir jüridir: sonuncunun da azımsanmayacak bir şansı olur.

### Ad nereden geliyor?

Ad fizikten gelir. İstatistiksel mekanikte softmax ile aynı biçimdeki formüle **Boltzmann dağılımı** denir ve bir sistemin hangi enerji durumunda bulunacağını anlatır. Orada T gerçekten sıcaklıktır. Soğuk bir sistem neredeyse her zaman en düşük enerjili durumdadır. Sıcak bir sistem ise birçok durum arasında gezinir. Dil modellerindeki sıcaklık bu benzetmeyi taşır: "soğuk" model hep en olası token'a yapışır, "sıcak" model daha çok aday arasında dolaşır.

::: tip Akılda tutun
Sıcaklık, softmax'tan önce bütün logitleri T'ye böler. T 1'den küçükse farklar açılır ve dağılım keskinleşir, 1'den büyükse farklar kapanır ve dağılım düzleşir.
:::

## Aynı dağılım dört sıcaklıkta

[Örnekleme](./sampling) sayfasındaki sekiz adayı kullanalım. Model "Bugün hava çok" metninden sonra bu adaylara aşağıdaki logitleri vermiş olsun. Sayılar örnek amaçlıdır; listenin sonundaki "masa" bilerek konmuş anlamsız bir adaydır. Aşağıdaki kod softmax'ı bir sıcaklık parametresiyle yazar ve dört sıcaklık için olasılık tablosunu basar.

```python
import math

logitler = {
    "güzel": 4.0, "sıcak": 3.5, "soğuk": 3.0, "güneşli": 2.4,
    "bulutlu": 2.0, "nemli": 1.5, "kötü": 1.0, "masa": 0.0,
}

def sicaklikli_softmax(puanlar, sicaklik):
    bolunmus = {k: v / sicaklik for k, v in puanlar.items()}         # logit / T
    en_buyuk = max(bolunmus.values())
    usler = {k: math.exp(v - en_buyuk) for k, v in bolunmus.items()}
    toplam = sum(usler.values())
    return {k: u / toplam for k, u in usler.items()}

sicakliklar = [0.2, 0.7, 1.0, 1.5]
tablolar = {t: sicaklikli_softmax(logitler, t) for t in sicakliklar}

print("kelime   " + "".join(f"{'T=' + str(t):>9}" for t in sicakliklar))
for kelime in logitler:
    print(f"{kelime:8} " + "".join(f"{tablolar[t][kelime]:9.4f}" for t in sicakliklar))
```

```text
kelime       T=0.2    T=0.7    T=1.0    T=1.5
güzel       0.9181   0.5172   0.4062   0.3095
sıcak       0.0754   0.2532   0.2464   0.2217
soğuk       0.0062   0.1239   0.1494   0.1589
güneşli     0.0003   0.0526   0.0820   0.1065
bulutlu     0.0000   0.0297   0.0550   0.0816
nemli       0.0000   0.0145   0.0333   0.0585
kötü        0.0000   0.0071   0.0202   0.0419
masa        0.0000   0.0017   0.0074   0.0215
```

`sicaklikli_softmax` fonksiyonu, [Örnekleme](./sampling) sayfasındaki `softmax` fonksiyonundan tek bir satırla ayrılır: logitler önce `sicaklik` değerine bölünür. Tabloyu sütun sütun okuyalım:

- **T = 1.0** sütunu modelin kendi dağılımıdır. Örnekleme sayfasındaki tabloyla aynıdır.
- **T = 0.2** sütununda olasılığın yüzde 92'si "güzel" kelimesindedir. "Bulutlu", "nemli", "kötü" ve "masa" dört basamakta 0.0000 görünür. Bunlar tam sıfır değildir, ama o kadar küçüktür ki pratikte hiç seçilmezler. Bu sıcaklıkta model neredeyse [açgözlü kod çözme](./greedy-decoding) gibi davranır.
- **T = 0.7** ilk iki adayı güçlendirir ("güzel" 0.517), kuyruğu inceltir. "Masa" 0.0074'ten 0.0017'ye, dörtte birine iner.
- **T = 1.5** dağılımı düzleştirir. "Güzel" 0.31'e düşer, "masa" 0.0074'ten 0.0215'e, yaklaşık üç katına çıkar.

Aynı sayıları çubuklarla görmek farkı daha belirgin yapar:

<LlmTemperatureBarsDiagram />

Dikkat ederseniz dört sütunda da sıralama aynıdır: "güzel" her zaman birinci, "masa" her zaman sonuncudur. Sıcaklık sıralamayı değiştirmez; yalnızca öndekiler ile arkadakiler arasındaki mesafeyi değiştirir. T'ye bölmek, logitlerin sırasını korur.

::: tip Akılda tutun
Sıcaklık sıralamayı değiştirmez, aradaki farkı değiştirir. Düşük sıcaklık olasılığı öndeki birkaç adaya toplar, yüksek sıcaklık onu kuyruğa doğru yayar.
:::

## Bin çekilişte sıcaklık

Tablodaki olasılıklar, çekiliş yapıldığında ne anlama gelir? Her sıcaklık için 1000 çekiliş yapıp sayalım. `ornekle` fonksiyonu [Örnekleme](./sampling) sayfasındakinin aynısıdır: 0 ile 1 arasında bir sayı çeker ve sayının düştüğü kelimeyi döndürür. Karşılaştırmanın adil olması için her sıcaklıkta üreteci aynı tohumla (2024) yeniden kuruyoruz.

```python
import random
from collections import Counter

def ornekle(olasiliklar, rng):
    r = rng.random()
    birikimli = 0.0
    for kelime, p in olasiliklar.items():
        birikimli += p
        if r < birikimli:
            return kelime
    return kelime

sayaclar = {}
for sicaklik in sicakliklar:
    rng = random.Random(2024)
    sayaclar[sicaklik] = Counter(ornekle(tablolar[sicaklik], rng) for _ in range(1000))

print("kelime   " + "".join(f"{'T=' + str(t):>7}" for t in sicakliklar))
for kelime in logitler:
    print(f"{kelime:8} " + "".join(f"{sayaclar[t][kelime]:7}" for t in sicakliklar))
```

```text
kelime     T=0.2  T=0.7  T=1.0  T=1.5
güzel        913    517    400    296
sıcak         74    246    231    234
soğuk         12    118    158    141
güneşli        1     63     83    112
bulutlu        0     33     60     80
nemli          0      8     35     68
kötü           0     11     19     49
masa           0      4     14     20
```

T = 0.2'de 1000 çekilişin 913'ü "güzel" oldu ve yalnızca dört farklı kelime görüldü. Bu sıcaklıkta "Bugün hava çok" cümlesini 1000 kez tamamlatsanız, neredeyse hep aynı cevabı alırsınız. T = 1.5'te ise sekiz kelimenin hepsi görüldü ve anlamsız "masa" 20 kez seçildi. Her 50 cevaptan biri "Bugün hava çok masa" diye devam ediyor.

Aynı tohumu kullandığımız için dört sütun aynı 1000 rastgele sayıyı paylaşır. Fark yalnızca sıcaklıktan gelir. Bu, iki ayarı karşılaştırırken tohumu sabitlemenin neden yararlı olduğunu gösterir.

### Etkin seçenek sayısı

Bir dağılımın ne kadar "yayıldığını" tek bir sayıyla ölçmek için **entropi** (**entropy**) kullanılır. Entropi, bir çekilişin sonucu hakkındaki belirsizliğin ölçüsüdür. İki tabanında ölçülen entropinin 2 üzerisi, sezgisel bir anlam taşır: model kaç tane eşit olasılıklı seçenek arasında seçim yapıyormuş gibi davranıyor? Buna **etkin seçenek sayısı** diyelim. Bu fikir, ilerideki konularda göreceğiniz şaşkınlık (**perplexity**) ölçüsüyle yakından ilişkilidir; ayrıntılar [Token olasılığı](./token-probability) konusundadır.

```python
def etkin_secenek(olasiliklar):
    entropi = -sum(p * math.log2(p) for p in olasiliklar.values() if p > 0)
    return 2 ** entropi

for t in sicakliklar:
    print(f"T={t}: {etkin_secenek(tablolar[t]):.2f}")
```

```text
T=0.2: 1.36
T=0.7: 3.72
T=1.0: 4.90
T=1.5: 6.13
```

T = 0.2'de model, sanki 1.36 seçenek arasında seçiyormuş gibi davranır; yani neredeyse tek bir seçeneği vardır. T = 1.5'te bu sayı 6.13'e çıkar. Sekiz adayın hepsi eşit olasılıklı olsaydı etkin seçenek sayısı 8 olurdu.

::: tip Akılda tutun
Sıcaklığı yükseltmek, modelin "kaç seçenek arasında seçtiğini" artırır. Bu çeşitliliği artırır, ama anlamsız adayların payını da büyütür.
:::

## Uç değerler

**T sıfıra yaklaşırken** en olası token'ın olasılığı 1'e, diğerlerininki 0'a yaklaşır. Örnekleme, [açgözlü kod çözmeye](./greedy-decoding) dönüşür. Ama T = 0 değerini formüle doğrudan koyamazsınız, çünkü sıfıra bölme tanımsızdır:

```python
sicaklikli_softmax(logitler, 0)  # ✗ ZeroDivisionError
```

Hatanın tam metni Python sürümüne göre biraz değişir. Kütüphaneler ve API'ler bu yüzden T = 0 değerini genellikle özel bir durum olarak ele alır ve doğrudan en olası token'ı seçer. Biz de aynısını yapalım:

```python
def sicaklikla_sec(puanlar, sicaklik, rng):
    if sicaklik == 0:
        return max(puanlar, key=puanlar.get)                 # açgözlü
    return ornekle(sicaklikli_softmax(puanlar, sicaklik), rng)

print(sicaklikla_sec(logitler, 0, random.Random(2)))    # → güzel
print(sicaklikla_sec(logitler, 1.5, random.Random(2)))  # → kötü
print(sicaklikla_sec(logitler, 1.5, random.Random(7)))  # → sıcak
```

T = 0'da sonuç tohumdan bağımsız olarak "güzel"dir. T = 1.5'te ise 2 tohumuyla yapılan çekiliş, olasılığı yalnızca 0.042 olan "kötü" kelimesini verdi; 7 tohumu ise "sıcak" verdi. Yüksek sıcaklıkta sonuç çekilişe çok daha fazla bağlıdır.

**T çok büyüdükçe** bütün logitler sıfıra yaklaşır ve dağılım **düzgün dağılıma** (**uniform distribution**) yaklaşır: her aday eşit olasılıklı olur. Sekiz adayda her birinin olasılığı 1/8 = 0.125'tir.

```python
cok_sicak = sicaklikli_softmax(logitler, 100)
print({k: round(p, 3) for k, p in cok_sicak.items()})
# → {'güzel': 0.127, 'sıcak': 0.127, 'soğuk': 0.126, 'güneşli': 0.125, 'bulutlu': 0.125, 'nemli': 0.124, 'kötü': 0.124, 'masa': 0.122}
```

T = 100'de "güzel" ile "masa" arasında neredeyse fark kalmadı. Bu noktada model, metne bakmadan sözlükten rastgele kelime çeken bir programdan farksızdır. Gerçek bir modelde on binlerce token eşit şansa sahip olacağı için çıktı tamamen anlamsız olur.

::: warning Sıfıra yakın sıcaklık, birebir aynı çıktı garantisi değildir
API'de sıcaklığı 0 yapmak çıktıyı açgözlü kod çözmeye yaklaştırır, ama aynı isteğin her seferinde karakteri karakterine aynı cevabı vereceği garanti değildir. Büyük modeller GPU'larda paralel hesaplanır ve küçük sayısal farklar, olasılıkları çok yakın iki token'ın yerini değiştirebilir. OpenAI'ın API belgeleri de `seed` parametresiyle bile belirlenimciliğin garanti olmadığını söyler. Tam aynı çıktıya ihtiyacınız varsa, cevabı bir kez üretip saklayın.
:::

## Sıcaklık neyi değiştirmez?

Sıcaklık, modelin dağılımına dışarıdan uygulanan basit bir dönüşümdür. Bu yüzden bazı yaygın beklentileri karşılamaz.

**Modelin bilgisini değiştirmez.** Sıcaklık yalnızca modelin zaten verdiği olasılıkları yeniden dağıtır. Model bir soruya doğru cevabı bilmiyorsa, düşük sıcaklık onu doğru cevaba götürmez. Yalnızca modelin en çok inandığı (belki yanlış) cevabı daha kararlı hale getirir.

**Sıralamayı değiştirmez.** Yukarıdaki tablolarda gördüğünüz gibi, hangi sıcaklıkta olursa olsun "güzel" birinci, "masa" sonuncudur. Modelin "ikinci tercihini" birinci yapmak için sıcaklık işe yaramaz.

**Kuyruğu kesmez.** Sıcaklık, en düşük olasılıklı adayı bile sıfıra indirmez; yalnızca küçültür. T = 0.7'de "masa"nın olasılığı 0.0017'dir. 1000 çekilişte 4 kez seçildi. Kuyruğu tamamen kesmek için [top-k](./top-k-sampling) ya da [top-p](./top-p-sampling) gerekir.

::: warning Yüksek sıcaklık "daha yaratıcı model" demek değildir
Sıcaklık çoğu zaman "yaratıcılık ayarı" diye anlatılır. Bu yanıltıcıdır. Yüksek sıcaklık modele yeni fikirler eklemez; yalnızca modelin daha az olası bulduğu token'ları daha sık seçtirir. Bunların bir kısmı ilginç ve yerinde seçimlerdir, bir kısmı ise "masa" gibi anlamsızdır. Çeşitlilik artar, ama kalite her zaman artmaz. Holtzman ve arkadaşları (2019) da sıcaklığı düşürmenin metin kalitesini artırdığını, ama bunun çeşitlilik kaybıyla ödendiğini gösterdi.
:::

::: warning Düşük sıcaklık halüsinasyonu önlemez
Model yanlış bir bilgiye yüksek olasılık veriyorsa, düşük sıcaklık o yanlışı her seferinde aynı kararlılıkla üretir. Sıcaklık bir doğruluk ayarı değildir. Doğruluk gereken işlerde cevabı bir kaynağa dayandırın ve sonucu doğrulayın.
:::

## API'lerde sıcaklık (Kasım 2026)

Sıcaklık, en yaygın API parametrelerinden biri olarak bilinir. Ama Kasım 2026 itibarıyla sağlayıcıların yaklaşımı belirgin biçimde ayrışmıştır. Aşağıdaki bilgiler sağlayıcıların resmi belgelerinden alınmıştır ve hızla değişebilir.

**OpenAI (Chat Completions API).** `temperature` 0 ile 2 arasındadır, varsayılanı 1'dir. Belgeler, 0.8 gibi yüksek değerlerin çıktıyı daha rastgele, 0.2 gibi düşük değerlerin daha odaklı ve belirlenimci yaptığını söyler. `top_p` 0 ile 1 arasındadır, varsayılanı 1'dir. Belgeler her iki parametre için de "genellikle bunu ya da diğerini değiştirmenizi, ama ikisini birden değiştirmemenizi öneririz" der. API başvurusu ayrıca parametre desteğinin modele göre değişebileceğini belirtir.

**Google (Gemini API).** `temperature` 0.0 ile 2.0 arasındadır. Varsayılan değer modele göre değişir; her modelin kendi varsayılanı model bilgisinde yazar. `topP` ve `topK` da vardır. Belgelere göre bu üç alan Gemini 3.6 Flash ve daha yeni modellerde artık desteklenmez ve sessizce yok sayılır. Metin üretimi rehberi de Gemini 4 ve Gemini 3.6 ve sonraki modellerin bu değerleri yok saydığını söyler ve bu parametrelerin isteklerden çıkarılmasını önerir.

**Anthropic (Claude API).** API sürümü `2026-10-21` ile `temperature`, `top_p` ve `top_k` parametreleri kaldırıldı. Bu sürümde bu parametrelerden birini gönderen istek, varsayılan değerde bile 400 hatası alır. İstekler varsayılanlarla, yani sıcaklık 1.0 ile örneklenir. Anthropic'in geçiş belgesine göre Claude 4.7 ve sonraki modeller bu değişiklikten önce de yalnızca varsayılan değerleri kabul ediyordu. Anthropic'in belgeleri bunların yerine modelin davranışını prompt ile yönlendirmeyi önerir.

**Açık ağırlıklı modeller.** Hugging Face'in `transformers` kütüphanesinde sıcaklık, modelin kendi `generation_config.json` dosyasında tanımlıdır; tanımlı değilse varsayılan 1.0'dır. Örnekleme ancak `do_sample=True` ile açılır; aksi halde açgözlü kod çözme yapılır. Kendi sunucunuzda çalıştırdığınız [açık ağırlıklı modellerde](./open-weight-models) sıcaklık tamamen sizin kontrolünüzdedir.

| Sağlayıcı | Aralık | Varsayılan | Durum (Kasım 2026) |
| --- | --- | --- | --- |
| OpenAI Chat Completions | 0 – 2 | 1 | Destekleniyor; desteği modele göre değişebilir |
| Google Gemini API | 0.0 – 2.0 | Modele göre | Gemini 3.6 Flash ve sonrası yok sayıyor |
| Anthropic Claude API | Yok | 1.0 (sabit) | `2026-10-21` sürümünde kaldırıldı |
| Hugging Face `transformers` | — | 1.0 (model ayarı yoksa) | Destekleniyor |

Bu tablodan çıkan sonuç şudur: en yeni kapalı ağırlıklı modellerin bir kısmı, sıcaklığı kullanıcıya bırakmak yerine sağlayıcının seçtiği sabit bir değerle çalışır. Bu modellerde çıktının tutarlılığını sıcaklıkla değil, açık talimatlarla, örneklerle ve [yapılandırılmış çıktı](./structured-output) gibi araçlarla sağlarsınız.

::: warning Yok sayılan bir ayarı değiştirmek hiçbir şey yapmaz
Gemini API, yeni modellerde sıcaklığı hata vermeden yok sayar. Sıcaklığı 0.2'ye çekip "çıktı hala çok değişken" diye şaşırıyorsanız, modeliniz bu ayarı hiç kullanmıyor olabilir. Bir modelden diğerine geçerken o modelin belgesinde hangi parametrelerin desteklendiğine bakın.
:::

## Hangi işte hangi sıcaklık?

Sıcaklığı ayarlayabildiğiniz bir modelde, aşağıdaki şekil genel bir başlangıç noktası verir:

<LlmTemperatureScaleDiagram />

Bu aralıklar kesin kurallar değildir. Modelden modele, hatta aynı modelin farklı sürümlerinde en iyi değer değişir. Yine de mantıkları açıktır:

- **Bilgi çıkarma, sınıflandırma, kod: düşük sıcaklık (0 ile 0.3 arası).** Bir faturadan tutar çıkarırken ya da bir e-postayı "şikayet" veya "teşekkür" diye etiketlerken tek bir doğru cevap vardır. Çeşitlilik burada hiçbir değer katmaz, yalnızca nadir ve yanlış bir token'ın seçilme şansını artırır. Kodda tek bir yanlış karakter programı bozar; düşük sıcaklık bu riski azaltır.
- **Sohbet, özet, açıklama: orta sıcaklık (0.5 ile 1.0 arası).** Burada doğal, akıcı ve biraz çeşitli metin istenir. Çok düşük sıcaklık uzun metinde tekrara ve kalıp ifadelere yol açar ([Açgözlü kod çözme](./greedy-decoding) sayfasındaki tekrar döngülerini hatırlayın). Sağlayıcıların varsayılanları genellikle bu bölgededir.
- **Beyin fırtınası, öykü, slogan: biraz daha yüksek sıcaklık (1.0 ile 1.3 arası).** Birbirinden farklı fikirler istediğinizde, modelin ikinci ve üçüncü tercihlerinin daha sık seçilmesi işe yarar.
- **1.5 ve üstü: dikkat.** Örneğimizde T = 1.5'te anlamsız aday her 50 çekilişte bir seçildi. Gerçek modellerde bu bölgede metin hızla tutarsızlaşır. Yüksek sıcaklık istiyorsanız kuyruğu kesmek için onu [top-p](./top-p-sampling) ile birlikte kullanmayı düşünün.

Bir kural daha: **sıcaklığı ya da top-p'yi değiştirin, genellikle ikisini birden değil.** İkisi de dağılımın ne kadar geniş kullanılacağını ayarlar. İkisini birlikte değiştirirseniz, çıktıdaki bir değişikliğin hangisinden geldiğini ayırt edemezsiniz. OpenAI'ın belgeleri de bunu önerir. Sıcaklık ile top-p birlikte kullanıldığında top-p'nin tuttuğu aday sayısının sıcaklıkla nasıl değiştiği [Top-p örnekleme](./top-p-sampling) sayfasında sayılarla gösterilir.

::: tip Akılda tutun
Tek doğru cevabı olan işlerde sıcaklığı düşürün, çeşitlilik istediğiniz işlerde biraz yükseltin. Bir seferde tek bir ayarı değiştirin ve sonucu kendi örneklerinizle deneyin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Sıcaklık | Temperature | Softmax'tan önce logitleri bölen ve dağılımı keskinleştiren ya da düzleştiren sayı. |
| Logit | Logit | Modelin bir token için verdiği ham puan. |
| Softmax | Softmax | Logitleri toplamı 1 eden olasılıklara çeviren fonksiyon. |
| Keskin dağılım | Sharp (peaked) distribution | Olasılığın birkaç adayda toplandığı dağılım. |
| Düz dağılım | Flat distribution | Olasılığın birçok adaya yayıldığı dağılım. |
| Düzgün dağılım | Uniform distribution | Bütün adayların eşit olasılıklı olduğu dağılım. |
| Boltzmann dağılımı | Boltzmann distribution | Fizikte softmax ile aynı biçimdeki, enerji durumlarının olasılık dağılımı. |
| Entropi | Entropy | Bir dağılımın belirsizliğinin ölçüsü. |
| Şaşkınlık | Perplexity | Entropiyle ilişkili, modelin ne kadar "kararsız" olduğunu gösteren ölçü. |
| Tohum | Seed | Rastgele sayı üretecinin başlangıç değeri. |

## Özet

::: tip Özet
- Sıcaklık, softmax'tan önce bütün logitleri T'ye böler. T = 1 modelin kendi dağılımıdır.
- İki aday arasındaki olasılık oranı e^(logit farkı / T)'dir. T 1'den küçükse farklar açılır, büyükse kapanır.
- Örneğimizde "güzel" kelimesinin olasılığı T = 0.2'de 0.918, T = 1.0'da 0.406, T = 1.5'te 0.309'dur. Anlamsız "masa" ise 0.0000'dan 0.0215'e çıkar.
- Sıcaklık sıralamayı değiştirmez, kuyruğu kesmez ve modele bilgi eklemez. Yalnızca dağılımın ne kadar keskin olduğunu değiştirir.
- T sıfıra yaklaşırken örnekleme açgözlü kod çözmeye, T çok büyüdükçe düzgün dağılıma dönüşür. T = 0 bile birebir aynı çıktıyı garanti etmez.
- Kasım 2026 itibarıyla OpenAI Chat Completions ve Gemini API'de sıcaklık 0 ile 2 arasındadır; Gemini 3.6 Flash ve sonrası bu ayarı yok sayar, Claude API ise `2026-10-21` sürümünde onu kaldırmıştır.
- Bilgi çıkarma ve kod için düşük, sohbet için orta, beyin fırtınası için biraz daha yüksek sıcaklık iyi bir başlangıçtır. Sıcaklık ile top-p'yi aynı anda değiştirmeyin.
:::

## Kaynaklar

- [OpenAI API başvurusu: Chat Completions](https://developers.openai.com/api/reference/resources/chat)
- [Gemini API başvurusu: generateContent ve GenerationConfig](https://aistudio.google.com/api-reference/generate-content)
- [Gemini API belgeleri: Text generation](https://aistudio.google.com/docs/text-generation)
- [Claude API belgeleri: Migrating to API version 2026-10-21](https://platform.claude.com/docs/en/api/migration-2026-10-21)
- [Holtzman ve ark. (2019): The Curious Case of Neural Text Degeneration (arXiv)](https://arxiv.org/abs/1904.09751)
- [Wikipedia: Softmax function](https://en.wikipedia.org/wiki/Softmax_function)
