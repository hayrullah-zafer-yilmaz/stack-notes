---
title: Top-p örnekleme (Nucleus Sampling)
description: Toplam olasılığı p'ye ulaşan en küçük token kümesinden örnekleme yapan top-p (çekirdek örnekleme) yönteminin fikri ve kökeni (Holtzman ve ark. 2019), algoritması, p = 0.9 kesmesinin önce ve sonra tablosu, Python ile uygulanışı, 1000 çekilişte etkisi, uç değerler, top-k ile karşılaştırma, sıcaklıkla etkileşimi, bütün ayarları birleştiren bir örnek, API varsayılanları ve pratik öneriler.
---

# Top-p örnekleme (Nucleus Sampling)

[Top-k örnekleme](./top-k-sampling) her adımda sabit sayıda aday tutar ve bu yüzden bazen fazla, bazen az aday bırakır. Top-p örnekleme bu soruya daha esnek bir cevap verir: kaç aday tutulacağını sayıyla değil, toplam olasılıkla belirler. Model eminse tek bir aday yeterli olur, kararsızsa onlarca aday tutulur. Yöntem iki adla bilinir: **top-p örnekleme** ve **çekirdek örnekleme** (**nucleus sampling**). Bu sayfada nasıl çalıştığını, top-k'den neden çoğu zaman daha iyi olduğunu ve sıcaklıkla nasıl etkileştiğini aynı küçük örnek üzerinde göreceksiniz.

::: info Bu konuda
- İki ad, tek yöntem: top-p ve çekirdek örnekleme
- Fikir: toplamı p'ye ulaşan en küçük aday kümesi
- Algoritma ve p = 0.9 kesmesi: önce ve sonra
- Python ile top-p ve 1000 çekilişte etkisi
- Uç değerler: p = 1 ve çok küçük p
- Top-k ile karşılaştırma: sivri ve düz dağılımlar
- Sıcaklıkla etkileşim: çekirdeğin boyu nasıl değişir?
- Bütün ayarları birleştiren bir örnek, API'lerdeki durum ve pratik öneriler
:::

## İki ad, tek yöntem

Önce kısa bir hatırlatma. Bir LLM metni **token** adı verilen parçalarla işler (Türkçesiyle "belirteç"). Her adımda sözlüğündeki her token'a bir olasılık verir ve bu olasılıklara göre bir token rastgele seçilir. Bu seçime örnekleme denir; ayrıntılar [Örnekleme](./sampling) sayfasındadır.

Yöntem, Ari Holtzman, Jan Buys, Li Du, Maxwell Forbes ve Yejin Choi'nin 2019'da yayımladığı ve 2020'de ICLR konferansında sunulan "The Curious Case of Neural Text Degeneration" makalesinde önerildi. Makale yönteme **nucleus sampling** adını verdi. "Nucleus", çekirdek demektir: olasılığın büyük kısmını taşıyan, dağılımın çekirdeğindeki küçük aday kümesi. Yöntemin parametresinin adı p olduğu için, kütüphaneler ve API'ler ona çoğunlukla **top-p** der. OpenAI'ın API belgesi de `top_p` parametresini "sıcaklıkla örneklemeye bir alternatif olan çekirdek örnekleme" diye tanımlar. Bu sayfada iki adı da aynı anlamda kullanacağız.

## Fikir: toplamı p'ye ulaşan en küçük küme

[Örnekleme](./sampling) sayfasında saf örneklemenin kuyruk sorununu gördük: tek tek olasılığı çok düşük olan çok sayıdaki aday, toplamda azımsanmayacak bir pay taşır ve uzun bir metinde mutlaka bir anlamsız token seçilir. [Top-k](./top-k-sampling) bu kuyruğu sabit bir sayıyla keser, ama sabit sayı her bağlama uymaz.

Top-p şunu sorar: olasılığın yüzde p'sini taşımak için en az kaç aday gerekir? Adaylar olasılığa göre büyükten küçüğe sıralanır ve olasılıklar sırayla toplanır. Toplam p'ye ulaştığı ya da onu geçtiği anda durulur. O ana kadar toplanan adaylar **çekirdeği** oluşturur. Çekirdeğin dışındaki adaylar atılır, çekirdekteki olasılıklar toplamları 1 olacak şekilde yeniden ölçeklenir ve çekiliş çekirdekte yapılır.

Makaledeki tanım da budur: çekirdek, birikimli olasılığı önceden seçilmiş p eşiğine ulaşan en olası token'lardan oluşan en küçük kümedir. Çekirdeğin büyüklüğü her adımda dağılıma göre kendiliğinden değişir.

Bunu bir seçmen anketi gibi düşünebilirsiniz. "Oyların yüzde 90'ını alan partileri listele" derseniz, bir seçimde tek bir parti oyların yüzde 92'sini almışsa listede yalnızca o olur. Başka bir seçimde oylar yedi partiye bölünmüşse yedisi de listeye girer. Listenin uzunluğunu siz belirlemezsiniz; oyların dağılımı belirler. Top-k ise "ilk 3 partiyi listele" demek gibidir: ilk seçimde iki önemsiz partiyi listeye sokar, ikincisinde dört önemli partiyi dışarıda bırakır.

::: tip Akılda tutun
Top-p, adayları olasılığa göre sıralar ve toplamları p'ye ulaşana kadar toplar. Kaç aday tutulacağını sabit bir sayı değil, dağılımın kendisi belirler.
:::

## Algoritma ve p = 0.9 kesmesi

Top-p bir token seçerken şu adımları izler:

1. **Sırala.** Adayları olasılıklarına göre büyükten küçüğe sırala.
2. **Topla.** Olasılıkları sırayla topla. Toplam p'ye ulaştığı ya da onu geçtiği ilk adayda dur. O adaya kadar olanlar (o aday dahil) çekirdektir.
3. **Yeniden ölçekle.** Çekirdekteki her olasılığı çekirdeğin toplamına böl.
4. **Çek.** Yeniden ölçeklenmiş olasılıklarla örnekle.

[Örnekleme](./sampling) sayfasındaki sekiz adayı kullanalım. Model "Bugün hava çok" metnini görmüş ve şu logitleri vermiş olsun (sayılar örnek amaçlıdır; "masa" bilerek konmuş anlamsız bir adaydır). Aşağıdaki kod p = 0.9 için çekirdeği bulur ve her adayın önceki olasılığını, birikimli toplamı ve sonraki olasılığını yazar.

```python
import math
import random
from collections import Counter

logitler = {
    "güzel": 4.0, "sıcak": 3.5, "soğuk": 3.0, "güneşli": 2.4,
    "bulutlu": 2.0, "nemli": 1.5, "kötü": 1.0, "masa": 0.0,
}

def sicaklikli_softmax(puanlar, sicaklik=1.0):
    bolunmus = {k: v / sicaklik for k, v in puanlar.items()}
    en_buyuk = max(bolunmus.values())
    usler = {k: math.exp(v - en_buyuk) for k, v in bolunmus.items()}
    toplam = sum(usler.values())
    return {k: u / toplam for k, u in usler.items()}

def top_p_filtrele(olasiliklar, p_esigi):
    sirali = sorted(olasiliklar.items(), key=lambda cift: cift[1], reverse=True)  # 1. sırala
    cekirdek = []
    birikimli = 0.0
    for kelime, p in sirali:                                                       # 2. topla
        cekirdek.append((kelime, p))
        birikimli += p
        if birikimli >= p_esigi:
            break
    return {kelime: p / birikimli for kelime, p in cekirdek}                       # 3. ölçekle

olasiliklar = sicaklikli_softmax(logitler)
cekirdek = top_p_filtrele(olasiliklar, 0.9)

birikimli = 0.0
print("kelime     önce  birikimli  sonra")
for kelime, p in olasiliklar.items():
    birikimli += p
    print(f"{kelime:8} {p:7.3f} {birikimli:10.3f} {cekirdek.get(kelime, 0.0):6.3f}")
print("çekirdekteki kelime sayısı:", len(cekirdek))
```

```text
kelime     önce  birikimli  sonra
güzel      0.406      0.406  0.433
sıcak      0.246      0.653  0.262
soğuk      0.149      0.802  0.159
güneşli    0.082      0.884  0.087
bulutlu    0.055      0.939  0.059
nemli      0.033      0.972  0.000
kötü       0.020      0.993  0.000
masa       0.007      1.000  0.000
çekirdekteki kelime sayısı: 5
```

Birikimli sütununu yukarıdan aşağı okuyun. "Güneşli" eklendiğinde toplam 0.884'tür; bu 0.9'dan küçük olduğu için devam edilir. "Bulutlu" eklendiğinde toplam 0.939 olur ve 0.9'u geçer. Burada durulur. Çekirdek beş kelimedir. Her biri 0.939'a bölünür: "güzel" için 0.406 / 0.939 ≈ 0.433. Atılan üç kelimenin toplam payı (0.061) çekirdeğe orantılı olarak dağıtılır.

<LlmTopPCumulativeDiagram />

Dikkat edin: çekirdeğin toplamı tam olarak 0.9 değil, 0.939'dur. Top-p, toplamı p'ye ulaşan *en küçük* kümeyi alır ve bu genellikle p'yi biraz aşar. Son eklenen aday eşiği aşan adaydır ve çekirdeğe dahildir.

[Top-k](./top-k-sampling) sayfasındaki k = 3 kesmesiyle karşılaştırın: orada "güneşli" ve "bulutlu" da atılmıştı. Bu dağılımda top-p = 0.9 iki makul adayı daha tuttu ve yalnızca gerçekten düşük olasılıklı üç adayı attı.

### 1000 çekilişte top-p

Çekirdekten 1000 kez çekelim. `ornekle` fonksiyonu [Örnekleme](./sampling) sayfasındakinin aynısıdır. `most_common()`, sayaçtaki öğeleri sıklığa göre sıralar.

```python
def ornekle(olasiliklar, rng):
    r = rng.random()
    birikimli = 0.0
    for kelime, p in olasiliklar.items():
        birikimli += p
        if r < birikimli:
            return kelime
    return kelime

rng = random.Random(2024)
sayac = Counter(ornekle(cekirdek, rng) for _ in range(1000))
print(dict(sayac.most_common()))
# → {'güzel': 425, 'sıcak': 249, 'soğuk': 171, 'güneşli': 91, 'bulutlu': 64}
```

Beş kelimenin hepsi görüldü ve sayıları yeni olasılıklara (433, 262, 159, 87, 59) yakın. Saf örneklemede aynı tohumla 14 kez seçilen "masa" artık hiç seçilmedi.

::: tip Akılda tutun
Çekirdeğin toplamı genellikle p'yi biraz aşar, çünkü eşiği geçen son aday da çekirdeğe girer. Çekirdek dışındaki adayların payı, çekirdektekilere orantılı olarak dağıtılır.
:::

## Uç değerler

```python
print(len(top_p_filtrele(olasiliklar, 1.0)))  # → 8
print(top_p_filtrele(olasiliklar, 0.1))       # → {'güzel': 1.0}
print(top_p_filtrele(olasiliklar, 0.5))       # → {'güzel': 0.6224593312018546, 'sıcak': 0.37754066879814546}
```

- **p = 1.0** ise bütün adaylar tutulur ve top-p saf örneklemeyle aynı olur. OpenAI'ın Chat Completions API'sinde `top_p` varsayılanının 1 olması, varsayılan durumda kesme yapılmaması demektir.
- **p, en olası adayın olasılığından küçükse** (burada p = 0.1 < 0.406), çekirdek tek bir adaydan oluşur. Seçim her zaman aynıdır: bu, [açgözlü kod çözmedir](./greedy-decoding). OpenAI'ın belgesindeki örnek de buna benzer: `top_p` 0.1 ise yalnızca olasılık kütlesinin ilk yüzde 10'unu oluşturan token'lar dikkate alınır.
- **p = 0.5** gibi ara değerler çekirdeği daraltır. Burada "güzel" tek başına 0.406'da kalıyor, "sıcak" eklenince toplam 0.653 olup 0.5'i geçiyor. Çekirdek iki kelimedir.

Holtzman ve arkadaşlarının makalesine göre p'nin olağan değerleri 0.9 ile 1 arasındadır; makaledeki ana karşılaştırmalarda p = 0.95 kullanılır. Hugging Face'in metin üretimi üzerine yazılmış blog yazısındaki örnek ise p = 0.92 kullanır.

## Top-k ile karşılaştırma

Top-p'nin asıl gücü, aynı p değerinin farklı bağlamlarda farklı sayıda aday tutmasıdır. [Top-k](./top-k-sampling) sayfasındaki iki bağlamı yeniden kullanalım:

- **"Türkiye'nin başkenti ..."**: model cevaptan neredeyse emindir (**sivri** dağılım).
- **"Kahvaltıda ... yedim"**: birçok cevap eşit derecede makuldür (**düz** dağılım).

```python
baskent = {"Ankara": 9.0, "İstanbul": 4.5, "İzmir": 3.0, "Bursa": 2.5,
           "Konya": 2.0, "Paris": 1.0, "elma": 0.0, "mavi": -1.0}
kahvalti = {"peynir": 2.2, "zeytin": 2.1, "simit": 2.0, "yumurta": 2.0,
            "menemen": 1.9, "bal": 1.8, "domates": 1.8, "kaya": -2.0}

for ad, puanlar in [("başkent", baskent), ("kahvaltı", kahvalti)]:
    kume = top_p_filtrele(sicaklikli_softmax(puanlar), 0.9)
    print(f"{ad}: {len(kume)} kelime -> {list(kume)}")
```

```text
başkent: 1 kelime -> ['Ankara']
kahvaltı: 7 kelime -> ['peynir', 'zeytin', 'simit', 'yumurta', 'menemen', 'bal', 'domates']
```

Aynı p = 0.9, başkent sorusunda yalnızca "Ankara"yı tuttu. "Ankara"nın olasılığı tek başına 0.984 olduğu için toplam ilk adayda 0.9'u geçti. Kahvaltı cümlesinde ise yedi makul seçeneğin hepsini tuttu ve yalnızca anlamsız "kaya" kelimesini attı. Top-k = 3 ise iki durumda da tam üç aday tutmuş, başkent sorusunda iki yanlış şehri içeride bırakmış, kahvaltıda dört iyi seçeneği atmıştı.

<LlmTopKVsTopPDiagram />

Holtzman ve arkadaşlarının yöntemi önerme sebebi tam olarak budur. Makaleye göre sabit bir k, bağlamdan bağımsız olduğu için farklı bağlamlarda en iyi sonucu vermez. Top-p ise "güvenilmez kuyruğu" keserken, çekirdeğin büyüklüğünü her adımda dağılıma göre ayarlar. Makale, bu yöntemle üretilen metnin hem tekrara düşmediğini hem de insan metnine daha yakın bir çeşitlilik gösterdiğini bildirir.

::: warning Top-p yanlış cevabı tek başına önlemez
Top-p yalnızca modelin düşük olasılık verdiği adayları keser. Model yanlış bir cevaba yüksek olasılık veriyorsa, o cevap çekirdeğin içindedir ve seçilebilir. Örneğin model "İstanbul"a 0.3 olasılık verseydi, p = 0.9 onu çekirdekte tutardı. Top-p modelin bilgisini düzeltmez; yalnızca modelin kendisinin de "olası değil" dediği seçenekleri eler.
:::

::: tip Akılda tutun
Top-p, model eminken az, kararsızken çok aday tutar. Top-k'nin "sivri dağılımda fazla, düz dağılımda az" sorununu bu yüzden büyük ölçüde çözer.
:::

## Sıcaklıkla etkileşim

[Sıcaklık](./temperature), dağılımın şeklini değiştirir. Top-p ise o şekle bakarak kaç aday tutacağına karar verir. Bu yüzden ikisi birlikte kullanıldığında, aynı p değeri farklı sıcaklıklarda farklı büyüklükte çekirdekler verir. Önce sıcaklık uygulanır, sonra top-p:

```python
for sicaklik in [0.2, 0.7, 1.0, 1.5]:
    kume = top_p_filtrele(sicaklikli_softmax(logitler, sicaklik), 0.9)
    print(f"T={sicaklik}: {len(kume)} kelime -> {list(kume)}")
```

```text
T=0.2: 1 kelime -> ['güzel']
T=0.7: 4 kelime -> ['güzel', 'sıcak', 'soğuk', 'güneşli']
T=1.0: 5 kelime -> ['güzel', 'sıcak', 'soğuk', 'güneşli', 'bulutlu']
T=1.5: 6 kelime -> ['güzel', 'sıcak', 'soğuk', 'güneşli', 'bulutlu', 'nemli']
```

T = 0.2'de "güzel" tek başına 0.918 olasılığa çıktığı için çekirdek tek kelimedir ve seçim açgözlü olur. T = 1.5'te dağılım düzleştiği için 0.9'a ulaşmak altı kelime gerektirir. İki ayar birbirinin etkisini değiştirir. Bir çıktı fazla tekdüze ya da fazla dağınık geldiğinde, ikisini birlikte oynatırsanız sebebin hangisi olduğunu ayırt etmek zorlaşır.

Bu yüzden OpenAI'ın belgeleri `temperature` ve `top_p` için aynı öneriyi tekrarlar: genellikle ikisinden birini değiştirin, ikisini birden değil. Pratikte yaygın bir yol, birini varsayılanında (1) bırakıp diğerini ayarlamaktır.

::: warning Sıcaklık ve top-p'yi birlikte değiştirmek sonucu öngörülemez yapar
Sıcaklığı yükseltip top-p'yi düşürdüğünüzde, biri çekirdeği büyütmeye, diğeri küçültmeye çalışır. Sonuç, iki ayarın tam değerlerine ve o adımdaki dağılıma bağlıdır. Bir ayarı sabit tutun, diğerini değiştirin ve etkisini kendi örneklerinizle gözleyin.
:::

## Hepsini bir araya getirmek

Bu bölümde gördüğünüz ayarları tek bir fonksiyonda birleştirelim. Sıra, [Örnekleme](./sampling) sayfasındaki hattın sırasıdır: önce sıcaklık, sonra top-k, sonra top-p, en son çekiliş. Sıcaklık 0 ise doğrudan açgözlü seçim yapılır. `**ayar` yazımı, sözlükteki anahtarları fonksiyona adlandırılmış parametre olarak geçirir.

```python
import heapq

def sonraki_kelime(logitler, rng, sicaklik=1.0, top_k=None, top_p=1.0):
    if sicaklik == 0:
        return max(logitler, key=logitler.get)                    # açgözlü
    olasiliklar = sicaklikli_softmax(logitler, sicaklik)          # sıcaklık + softmax
    if top_k is not None:
        secilenler = heapq.nlargest(top_k, olasiliklar.items(), key=lambda cift: cift[1])
        toplam = sum(p for _, p in secilenler)
        olasiliklar = {k: p / toplam for k, p in secilenler}      # top-k
    if top_p < 1.0:
        olasiliklar = top_p_filtrele(olasiliklar, top_p)          # top-p
    return ornekle(olasiliklar, rng)                              # çekiliş

ayarlar = [
    {"sicaklik": 0},
    {"sicaklik": 1.0},
    {"sicaklik": 0.7, "top_p": 0.9},
    {"sicaklik": 1.5, "top_p": 0.9},
    {"sicaklik": 1.0, "top_k": 3},
]
for ayar in ayarlar:
    rng = random.Random(2024)
    sayac = Counter(sonraki_kelime(logitler, rng, **ayar) for _ in range(1000))
    print(f"{str(ayar):32} {len(sayac)} kelime, güzel: {sayac['güzel']:4}, masa: {sayac['masa']:2}")
```

```text
{'sicaklik': 0}                  1 kelime, güzel: 1000, masa:  0
{'sicaklik': 1.0}                8 kelime, güzel:  400, masa: 14
{'sicaklik': 0.7, 'top_p': 0.9}  4 kelime, güzel:  537, masa:  0
{'sicaklik': 1.5, 'top_p': 0.9}  6 kelime, güzel:  316, masa:  0
{'sicaklik': 1.0, 'top_k': 3}    3 kelime, güzel:  507, masa:  0
```

Tablo bu bölümün özeti gibidir. Sıcaklık 0, her seferinde "güzel" seçer. Hiçbir kesme olmadan sıcaklık 1.0, sekiz kelimenin hepsini ve 14 kez "masa"yı görür. Top-p = 0.9 ile birlikte kullanılan sıcaklık 0.7 ya da 1.5, "masa"yı tamamen keser; ama yüksek sıcaklık daha çok kelime ve daha az "güzel" verir. Top-k = 3 ise her durumda üç kelimeyle sınırlar.

::: tip Akılda tutun
Ayarlar bir hat üzerinde sırayla çalışır: sıcaklık dağılımın şeklini, top-k ve top-p ise kaç adayın kalacağını belirler. Kuyruğu kesmek için top-p, keskinliği ayarlamak için sıcaklık kullanılır.
:::

## API'lerde top-p (Kasım 2026)

| Sağlayıcı | Top-p desteği (Kasım 2026) |
| --- | --- |
| OpenAI Chat Completions | `top_p` 0 ile 1 arası, varsayılan 1 (kesme yok). Belgeler `temperature` ile birlikte değiştirilmemesini önerir. |
| Google Gemini API | `topP` vardır; varsayılanı modele göre değişir. Gemini 3.6 Flash ve daha yeni modellerde alan desteklenmez ve sessizce yok sayılır. |
| Anthropic Claude API | `top_p`, `temperature` ve `top_k` ile birlikte API sürümü `2026-10-21`'de kaldırıldı; gönderilirse 400 hatası döner. |
| Hugging Face `transformers` | `top_p` vardır. Modelin `generation_config.json` dosyasında tanımlı değilse varsayılan 1.0'dır. Örnekleme `do_sample=True` ile açılmadıkça kullanılmaz. |

Hugging Face'in belgeleri top-p'ye benzer başka kesme yöntemlerini de listeler. Örneğin **min-p**, en olası token'ın olasılığıyla ölçeklenen bir alt sınırın altında kalan adayları atar. Belgelere göre tipik min-p değerleri 0.01 ile 0.2 arasındadır ve bu değerler, top-p'nin 0.99 ile 0.8 arasındaki değerleri kadar seçicidir.

Sağlayıcıların bir kısmı, en yeni kapalı ağırlıklı modellerde bu ayarları artık kullanıcıya açmıyor. Bu modellerde çıktının tutarlılığını açık talimatlar, örnekler ve [yapılandırılmış çıktı](./structured-output) ile sağlarsınız. Top-p ise [açık ağırlıklı modellerde](./open-weight-models) ve ayarı hala kabul eden API'lerde en çok kullanılan kesme yöntemi olmaya devam eder.

## Pratik öneriler

- **Kuyruğu kesmek için top-p kullanın.** 0.9 ile 0.95 arası bir değer, makul adayların neredeyse hepsini tutar ve uzun kuyruğu atar.
- **Sıcaklık ile top-p'den birini seçin.** Birini varsayılanında bırakıp diğerini ayarlayın. İkisini birden değiştirmek etkilerini birbirine karıştırır.
- **Tek doğru cevaplı işlerde top-p'ye güvenmeyin, rastgeleliği düşürün.** Bilgi çıkarma, sınıflandırma ve kod gibi işlerde düşük sıcaklık ya da açgözlü kod çözme daha uygundur. Top-p yalnızca kuyruğu keser; çekirdek içinde hala rastgele seçim yapar.
- **Çok küçük p değerlerinin açgözlü kod çözmeye dönüştüğünü bilin.** p, en olası adayın olasılığından küçükse çekirdek tek adaydır.
- **Kullandığınız modelin desteğini kontrol edin.** Bazı yeni modeller top-p'yi yok sayar ya da reddeder.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Top-p örnekleme | Top-p sampling | Toplam olasılığı p'ye ulaşan en küçük aday kümesinden örnekleme yapmak. |
| Çekirdek örnekleme | Nucleus sampling | Top-p örneklemenin Holtzman ve ark. (2019) makalesindeki adı. |
| Çekirdek | Nucleus | Birikimli olasılığı p'ye ulaşan en olası token'ların en küçük kümesi. |
| Birikimli olasılık | Cumulative probability | Olasılıkların sırayla toplanmasıyla elde edilen değer. |
| Olasılık kütlesi | Probability mass | Bir aday kümesinin olasılıklarının toplamı. |
| Yeniden normalleştirme | Renormalization | Kalan olasılıkları, toplamları 1 olacak şekilde yeniden ölçeklemek. |
| Sivri dağılım | Peaked distribution | Olasılığın bir ya da birkaç adayda toplandığı dağılım. |
| Düz dağılım | Flat distribution | Olasılığın birçok adaya yayıldığı dağılım. |
| Min-p | Min-p | En olası token'ın olasılığıyla ölçeklenen bir alt sınırın altındaki adayları atan kesme yöntemi. |

## Özet

::: tip Özet
- Top-p (çekirdek örnekleme), adayları olasılığa göre sıralar, toplamları p'ye ulaşana kadar toplar ve yalnızca bu çekirdek içinde örnekler. Yöntem Holtzman ve ark. (2019) tarafından önerildi.
- Örneğimizde p = 0.9 beş kelimelik bir çekirdek verir (toplam 0.939); "nemli", "kötü" ve "masa" kesilir, "güzel" 0.406'dan 0.433'e çıkar.
- p = 1 saf örneklemedir; p, en olası adayın olasılığından küçükse top-p açgözlü kod çözmeye dönüşür. Olağan değerler 0.9 ile 1 arasındadır.
- Aynı p, sivri dağılımda tek aday ("Ankara"), düz dağılımda çok aday (yedi kahvaltılık) tutar. Top-k'nin sabit k sorununu bu yüzden büyük ölçüde çözer.
- Sıcaklık çekirdeğin boyunu değiştirir: p = 0.9 ile T = 0.2'de 1, T = 1.5'te 6 kelime kalır. Sıcaklık ile top-p'den birini değiştirin.
- Kasım 2026 itibarıyla OpenAI Chat Completions'ta `top_p` 0 ile 1 arası ve varsayılan 1'dir; Claude API onu kaldırmıştır, Gemini'nin yeni modelleri yok sayar.
:::

## Kaynaklar

- [Holtzman ve ark. (2019): The Curious Case of Neural Text Degeneration (arXiv)](https://arxiv.org/abs/1904.09751)
- [OpenAI API başvurusu: Chat Completions](https://developers.openai.com/api/reference/resources/chat)
- [Hugging Face Transformers belgeleri: Generation ve GenerationConfig](https://huggingface.co/docs/transformers/main_classes/text_generation)
- [Hugging Face blogu: How to generate text (Patrick von Platen, 2020)](https://huggingface.co/blog/how-to-generate)
- [Gemini API başvurusu: generateContent ve GenerationConfig](https://aistudio.google.com/api-reference/generate-content)
- [Claude API belgeleri: Migrating to API version 2026-10-21](https://platform.claude.com/docs/en/api/migration-2026-10-21)
