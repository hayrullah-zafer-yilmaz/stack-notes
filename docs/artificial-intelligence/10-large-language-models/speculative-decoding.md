---
title: Spekülatif kod çözme (Speculative Decoding)
description: Metin üretiminin neden yavaş olduğu, küçük bir taslak modelin önerip büyük modelin tek geçişte doğrulaması, açgözlü durumda adım adım Python örneği, örneklemede kabul kuralı ve hedef dağılımın neden korunduğu, beklenen hızlanmanın formülü, Leviathan ve diğerleri ile Chen ve diğerlerinin sonuçları, Hugging Face'teki destekli üretim ve türevleri, ne zaman işe yaramadığı.
---

# Spekülatif kod çözme (Speculative Decoding)

Bir LLM cevabını token token yazar ve her token için bütün modeli baştan sona bir kez çalıştırır. Büyük bir modelde bu her adım pahalıdır. Spekülatif kod çözme (**speculative decoding**), küçük ve hızlı bir modelin birkaç token'ı önceden "tahmin etmesine", büyük modelin ise bu tahminlerin hepsini tek seferde kontrol etmesine dayanır. Tahminler tutarsa birkaç token bir adımın maliyetine üretilir. Tutmazsa büyük model düzeltir ve çıktı, büyük modelin tek başına üreteceği çıktıyla aynı olasılık dağılımına sahip kalır. Bu sayfada bu yöntemin nasıl çalıştığını, neden çıktıyı değiştirmediğini ve Hugging Face'te "destekli üretim" (**assisted generation**) adıyla nasıl kullanıldığını göreceksiniz.

::: info Bu konuda
- Metin üretimi neden yavaştır?
- Fikir: küçük model önerir, büyük model doğrular
- Açgözlü kod çözmede spekülatif üretim, Python ile adım adım
- Örneklemede kabul kuralı ve hedef dağılımın neden korunduğu
- Ne kadar hızlanır? Kabul oranı, taslak uzunluğu ve beklenen hızlanma
- Yöntemin kaynakları: Leviathan ve diğerleri (2022), Chen ve diğerleri (2023)
- Hugging Face'te destekli üretim ve türevleri
- Ne zaman işe yaramaz?
:::

## Metin üretimi neden yavaştır?

Bir LLM metni [özbağlanımlı](./autoregressive-modeling) üretir: her adımda o ana kadarki metne bakar, sıradaki token için olasılıkları hesaplar, bir token seçer, onu metne ekler ve aynı işi yeniden yapar. Token (Türkçede "belirteç" de denir), modelin metni böldüğü parçalardır; çoğu zaman bir kelime ya da kelime parçasıdır. 200 token'lık bir cevap 200 adım demektir ve her adım bir öncekinin bitmesini bekler. 100. token'ı 99. token belli olmadan hesaplayamazsınız.

Her adımda modelin bütün katmanlarından bir kez geçilir. Buna **ileri geçiş** (**forward pass**) denir. İleri geçişte modelin bütün parametreleri kullanılır. Parametreler, modelin eğitimde öğrendiği sayılardır ([Model parametreleri](./model-parameters)). 70 milyar parametreli bir model, her biri 2 bayt yer kaplayan sayılarla saklanıyorsa yaklaşık 140 GB tutar (70 milyar × 2 bayt). Tek bir token üretmek için bu sayıların hepsinin bellekten okunup işlemciye taşınması gerekir.

Spekülatif kod çözmenin dayandığı gözlem şudur: tek bir kullanıcının isteğine cevap yazarken, bir ileri geçişin süresini çoğunlukla hesaplamanın kendisi değil, bu ağırlıkları bellekten okumak belirler. Ağırlıklar bir kez okunduktan sonra, modelin tek bir konum yerine birkaç konum için birlikte hesap yapması neredeyse aynı süreyi alır. Yani büyük model "şu 5 token'ın her biri için sıradaki token ne olurdu?" sorusunu, "şu 1 token için sıradaki token ne olurdu?" sorusuyla yaklaşık aynı sürede cevaplayabilir. Ama üretimde bu kapasite boşa gider, çünkü 5 token'ı önceden bilmezsiniz.

Spekülatif kod çözme bu boş kapasiteyi kullanır. Bilmediğiniz 5 token'ı ucuz bir yoldan **tahmin edersiniz**, sonra büyük modele tek geçişte kontrol ettirirsiniz.

Gündelik bir benzetme: deneyimli bir editör ve hızlı yazan bir stajyer düşünün. Editör her cümleyi kelime kelime kendisi yazarsa iş yavaş ilerler. Bunun yerine stajyer bir sonraki birkaç kelimeyi hızla yazar, editör de bu taslağa tek seferde göz atar: "İlk üç kelime doğru, dördüncüyü ben şöyle yazardım." Stajyer çoğu zaman editörün yazacağı şeyi tahmin edebiliyorsa iş hızlanır. Tahmin edemiyorsa editör yine kendi bildiğini yazar; sonuç editörün metni olmaktan çıkmaz.

::: tip Akılda tutun
Büyük bir model için birkaç token'ı aynı anda kontrol etmek, bir token üretmekle neredeyse aynı sürer. Spekülatif kod çözme bu farkı kullanır.
:::

## Fikir: taslak ve doğrulama

Yöntemde iki model vardır:

- **Hedef model** (**target model**): Çıktısını gerçekten istediğiniz büyük model.
- **Taslak model** (**draft model**): Aynı token sözlüğünü kullanan, çok daha küçük ve hızlı bir model. Hugging Face belgelerinde yardımcı model (**assistant model**) diye de geçer.

Her tur üç adımdan oluşur:

1. **Taslak:** Taslak model, sırayla γ (gama) tane token önerir. γ küçük bir sayıdır; aşağıda anlatılan makale deneylerinde 5 ve 7 kullanıldı.
2. **Doğrulama:** Hedef model, mevcut metin ve önerilen γ token için **tek bir ileri geçiş** yapar. Bu geçişte her konum için "burada ben ne üretirdim?" sorusunun cevabını, yani o konumdaki olasılık dağılımını hesaplar.
3. **Kabul ve düzeltme:** Öneriler soldan sağa kontrol edilir. Kabul edilen öneriler çıktıya eklenir. İlk reddedilen öneride durulur, o konuma hedef modelin kendi seçtiği token yazılır ve geri kalan öneriler atılır. Bütün öneriler kabul edilirse, hedef model aynı geçişte bir sonraki konumu da hesapladığı için bir token daha bedavaya gelir.

<LlmSpeculativeRoundDiagram />

Her turda hedef model bir kez çalışır ve en az bir token üretilir: hiçbir öneri kabul edilmese bile hedef modelin düzeltmesi bir token'dır. Yani en kötü durumda düz üretimle aynı sayıda hedef geçişi yapılır, artı taslak modelin boşa giden maliyeti. En iyi durumda bir hedef geçişiyle γ + 1 token üretilir.

## Açgözlü durumda adım adım

Önce en basit durumu ele alalım: [açgözlü kod çözme](./greedy-decoding), yani her adımda en olası token'ı seçmek. Burada kabul kuralı çok basittir: taslak modelin önerisi, hedef modelin o konumda seçeceği token ile **aynıysa** kabul edilir.

Aşağıdaki örnekte iki uydurma model kullanıyoruz. Her model, bir kelimeden sonra hangi kelimenin hangi olasılıkla geleceğini tutan bir sözlüktür. Gerçek modeller bütün önceki metne bakar; burada işi basitleştirmek için yalnızca bir önceki kelimeye bakıyoruz. Taslak model hedef modele çok benziyor ama iki yerde ondan farklı düşünüyor: "çok"tan sonra "sıcak", virgülden sonra "denize" demeyi tercih ediyor. Sayılar uydurmadır:

```python
hedef = {
    "<bas>":   {"bugün": 0.6, "yarın": 0.4},
    "bugün":   {"hava": 0.7, "okul": 0.3},
    "hava":    {"çok": 0.5, "biraz": 0.3, "yine": 0.2},
    "çok":     {"güzel": 0.55, "sıcak": 0.45},
    "güzel":   {",": 0.6, ".": 0.4},
    ",":       {"parka": 0.5, "denize": 0.4, "eve": 0.1},
    "parka":   {"gidelim": 0.8, "bakalım": 0.2},
    "denize":  {"gidelim": 0.9, "bakalım": 0.1},
    "gidelim": {".": 0.9, "mi": 0.1},
    ".":       {"<son>": 1.0},
}
taslak = {
    "<bas>":   {"bugün": 0.7, "yarın": 0.3},
    "bugün":   {"hava": 0.8, "okul": 0.2},
    "hava":    {"çok": 0.6, "biraz": 0.4},
    "çok":     {"sıcak": 0.6, "güzel": 0.4},
    "güzel":   {",": 0.7, ".": 0.3},
    "sıcak":   {",": 0.8, ".": 0.2},
    ",":       {"denize": 0.5, "parka": 0.4, "eve": 0.1},
    "parka":   {"gidelim": 0.9, "bakalım": 0.1},
    "denize":  {"gidelim": 0.9, "bakalım": 0.1},
    "gidelim": {".": 0.95, "mi": 0.05},
    ".":       {"<son>": 1.0},
}

def en_olasi(model, onceki):
    return max(model[onceki], key=model[onceki].get)

def duz_acgozlu():
    cikti, gecis = ["<bas>"], 0
    while cikti[-1] != "<son>":
        cikti.append(en_olasi(hedef, cikti[-1]))
        gecis += 1
    return cikti[1:], gecis

def spekulatif_acgozlu(gama):
    cikti, gecis = ["<bas>"], 0
    while cikti[-1] != "<son>":
        oneriler, son = [], cikti[-1]
        while len(oneriler) < gama and son != "<son>":
            son = en_olasi(taslak, son)
            oneriler.append(son)
        gecis += 1
        onceki, kabul = cikti[-1], []
        for oneri in oneriler:
            dogrusu = en_olasi(hedef, onceki)
            if oneri != dogrusu:
                cikti.append(dogrusu)
                break
            cikti.append(oneri)
            kabul.append(oneri)
            onceki = oneri
        else:
            if onceki != "<son>":
                cikti.append(en_olasi(hedef, onceki))
        print(f"{gecis}. tur | taslak: {' '.join(oneriler):28} | kabul: {len(kabul)} | son eklenen: {cikti[-1]}")
    return cikti[1:], gecis

duz, duz_gecis = duz_acgozlu()
spek, spek_gecis = spekulatif_acgozlu(gama=4)
print(" ".join(spek))
print(duz == spek, duz_gecis, spek_gecis)
```

```text
1. tur | taslak: bugün hava çok sıcak         | kabul: 3 | son eklenen: güzel
2. tur | taslak: , denize gidelim .           | kabul: 1 | son eklenen: parka
3. tur | taslak: gidelim . <son>              | kabul: 3 | son eklenen: <son>
bugün hava çok güzel , parka gidelim . <son>
True 9 3
```

Kodun iki fonksiyonu aynı cümleyi iki yoldan üretir:

- `duz_acgozlu`, her adımda hedef modeli bir kez çağırır. Her çağrı bir ileri geçişi temsil eder ve `gecis` sayacını bir artırır. `<bas>` ve `<son>`, cümlenin başını ve sonunu işaret eden özel token'lardır.
- `spekulatif_acgozlu`, her turda önce taslak modelden en fazla `gama` öneri alır (cümle sonuna gelinirse daha az). Sonra hedef modeli **bir kez** çalıştırılmış sayar ve önerileri soldan sağa kontrol eder. Gerçek bir sistemde bu kontrollerin hepsi hedef modelin tek bir ileri geçişinden çıkar; Python kodunda `en_olasi(hedef, ...)` birkaç kez çağrılıyor ama bunlar o tek geçişin farklı konumlarındaki sonuçları temsil ediyor. İlk uyuşmazlıkta hedef modelin seçimi yazılır ve `break` ile tur biter. `for` döngüsünün `else` bloğu yalnızca döngü `break` olmadan biterse çalışır: bütün öneriler kabul edildiyse ve cümle bitmediyse, bonus token eklenir.

Turları okuyalım:

1. **1. turda** taslak "bugün hava çok sıcak" önerir. Hedef model ilk üçüne katılır, dördüncüde "güzel" der. Bir geçişte 4 token: 3 kabul edilen öneri ve 1 düzeltme. Bu tur, yukarıdaki şekildeki turdur.
2. **2. turda** taslak ", denize gidelim ." önerir. Virgül kabul edilir, "denize" reddedilir ve yerine "parka" yazılır. Bir geçişte 2 token. Reddedilen konumdan sonraki "gidelim ." önerileri atılır; taslak model bir sonraki turda "parka"dan devam edecek.
3. **3. turda** taslak "gidelim . `<son>`" önerir ve üçü de kabul edilir. Cümle bittiği için bonus token yoktur.

Son satır en önemli sonucu verir: iki yöntem **aynı cümleyi** üretti (`True`), ama düz üretim 9 hedef geçişi yaparken spekülatif üretim 3 geçişte bitirdi. Buna 11 taslak adımı eklendi (4 + 4 + 3), ama taslak model çok daha küçük olduğu için bu adımlar ucuzdur.

<LlmSpeculativeTimelineDiagram />

::: tip Akılda tutun
Açgözlü kod çözmede spekülatif üretimin çıktısı, hedef modelin tek başına üreteceği çıktının aynısıdır. Taslak model yalnızca hızı etkiler; hangi cümlenin çıkacağına hedef model karar verir.
:::

## Örneklemede kabul kuralı

Açgözlü durumda "aynı mı?" diye bakmak yeterliydi. Ama çoğu uygulama [örnekleme](./sampling) kullanır: token'lar en olası olan değil, olasılıklarına göre rastgele seçilir. Bu durumda "hedef model burada ne seçerdi?" sorusunun tek bir cevabı yoktur. Hedef modelin bir olasılık dağılımı vardır; ona **p** diyelim. Taslak modelin de kendi dağılımı vardır; ona **q** diyelim. Amacımız, sonuçta seçilen token'ların tam olarak p dağılımından gelmesidir; sanki taslak model hiç yokmuş gibi.

Leviathan ve diğerleri (2022) ile Chen ve diğerleri (2023), bunun için aynı kabul kuralını önerdi. Taslak model, kendi dağılımı q'dan bir token önerir; ona x diyelim. Sonra:

1. 0 ile 1 arasında rastgele bir sayı r çekilir. **r < p(x) / q(x)** ise öneri kabul edilir. Yani p(x) ≥ q(x) ise, hedef model bu token'ı taslak modelden daha olası buluyorsa, öneri her zaman kabul edilir. p(x) < q(x) ise, taslak model bu token'a gereğinden fazla olasılık vermişse, öneri ancak p(x) / q(x) olasılıkla kabul edilir.
2. Öneri reddedilirse, yerine yeni bir token **artık dağılımdan** (**residual distribution**) çekilir. Bu dağılım, her token için max(0, p(x) − q(x)) değerinin, toplamı 1 olacak şekilde ölçeklenmiş halidir. Yani yalnızca hedef modelin taslak modelden daha olası bulduğu token'lar, bu farkla orantılı olarak seçilebilir.

Bu kuralın sonucunda seçilen token'ın dağılımı tam olarak p'dir. Bunu bir simülasyonla görelim. Tek bir konumda dört token var; p ve q uydurma dağılımlardır. Kuralı 100.000 kez uygulayıp hangi token'ın ne sıklıkla seçildiğini sayıyoruz:

```python
import random
from collections import Counter

tokenlar = ["güzel", "sıcak", "serin", "yağmurlu"]
p = {"güzel": 0.50, "sıcak": 0.20, "serin": 0.20, "yağmurlu": 0.10}
q = {"güzel": 0.30, "sıcak": 0.50, "serin": 0.15, "yağmurlu": 0.05}

def ornekle(dagilim, rng):
    return rng.choices(list(dagilim), weights=list(dagilim.values()))[0]

artik = {t: max(0.0, p[t] - q[t]) for t in tokenlar}
toplam = sum(artik.values())
artik = {t: a / toplam for t, a in artik.items()}

def bir_adim(rng):
    x = ornekle(q, rng)
    if rng.random() < min(1.0, p[x] / q[x]):
        return x, True
    return ornekle(artik, rng), False

rng = random.Random(42)
N = 100_000
sayac, kabul = Counter(), 0
for _ in range(N):
    token, kabul_edildi = bir_adim(rng)
    sayac[token] += 1
    kabul += kabul_edildi

print("artık dağılım:", {t: round(a, 3) for t, a in artik.items()})
for t in tokenlar:
    print(f"{t:9} hedef p = {p[t]:.2f}   taslak q = {q[t]:.2f}   gözlenen = {sayac[t] / N:.3f}")
print(f"kabul oranı: {kabul / N:.3f}   kuramsal: {sum(min(p[t], q[t]) for t in tokenlar):.2f}")
```

```text
artık dağılım: {'güzel': 0.667, 'sıcak': 0.0, 'serin': 0.167, 'yağmurlu': 0.167}
güzel     hedef p = 0.50   taslak q = 0.30   gözlenen = 0.502
sıcak     hedef p = 0.20   taslak q = 0.50   gözlenen = 0.199
serin     hedef p = 0.20   taslak q = 0.15   gözlenen = 0.199
yağmurlu  hedef p = 0.10   taslak q = 0.05   gözlenen = 0.100
kabul oranı: 0.700   kuramsal: 0.70
```

Taslak model "sıcak" kelimesine fazla güveniyor (q = 0,50, oysa p = 0,20), "güzel" kelimesini ise küçümsüyor (q = 0,30, oysa p = 0,50). Ama gözlenen sıklıklar taslak modelin değil, hedef modelin dağılımına oturuyor: 0,502, 0,199, 0,199 ve 0,100. Küçük farklar, 100.000 denemelik rastgele örneklemenin doğal oynamasıdır. `random.Random(42)` sabit bir tohumla başladığı için kodu her çalıştırdığınızda aynı sayıları alırsınız.

Neden böyle olduğunu "sıcak" ve "güzel" üzerinden düşünelim:

- **"Sıcak"** taslak modelce %50 olasılıkla önerilir, ama kabul olasılığı p / q = 0,20 / 0,50 = 0,4'tür. Sonuçta 0,50 × 0,4 = 0,20 olasılıkla seçilir. Artık dağılımda payı 0'dır, çünkü p − q negatiftir. Toplam: tam 0,20, yani p.
- **"Güzel"** taslak modelce %30 olasılıkla önerilir ve her zaman kabul edilir (p > q). Bu ona 0,30 kazandırır. Eksik kalan 0,20 ise reddedilen önerilerden gelir: ret olasılığı toplam 0,30'dur (kabul oranı 0,70), reddedildiğinde artık dağılımdan 0,667 olasılıkla "güzel" seçilir ve 0,30 × 0,667 = 0,20 eder. Toplam 0,30 + 0,20 = 0,50, yani yine p.

Kabul oranı, her token için p ve q'dan küçük olanların toplamına eşittir: 0,30 + 0,20 + 0,15 + 0,05 = 0,70. Leviathan ve diğerlerinin makalesinde bu değere **α** (alfa) denir. İki dağılım birbirine ne kadar benzerse α o kadar 1'e yakındır. Taslak model hedef modeli ne kadar iyi taklit ederse, o kadar çok öneri kabul edilir.

::: tip Akılda tutun
Kabul kuralı, taslak modelin hatalarını tam olarak telafi edecek şekilde kurulmuştur: fazla önerilen token'lar seyreltilir, az önerilenler ret anında tamamlanır. Sonuç, hedef modelin dağılımıdır.
:::

## Ne kadar hızlanır?

Hızlanmayı üç sayı belirler: kabul oranı α, taslak uzunluğu γ ve taslak modelin bir adımının hedef modelin bir geçişine göre maliyeti c. Örneğin c = 0,05, taslak adımının hedef geçişinin yirmide biri kadar sürdüğü anlamına gelir.

Leviathan ve diğerleri, her konumun kabulünün bağımsız ve aynı olasılıkla (α) gerçekleştiğini varsayarak iki formül verir. Bir hedef geçişi başına beklenen token sayısı:

**(1 − α^(γ+1)) / (1 − α)**

Taslak maliyeti de hesaba katılınca toplam süredeki beklenen iyileşme:

**(1 − α^(γ+1)) / ((1 − α)(γc + 1))**

Bu formülleri birkaç değer için hesaplayalım:

```python
def beklenen_token(alfa, gama):
    return (1 - alfa ** (gama + 1)) / (1 - alfa)

def hizlanma(alfa, gama, c):
    return beklenen_token(alfa, gama) / (gama * c + 1)

print("alfa  gama  token/geçiş  hızlanma (c=0.05)")
for alfa in (0.5, 0.7, 0.9):
    for gama in (2, 4, 8):
        print(f"{alfa:.1f}   {gama:4}  {beklenen_token(alfa, gama):11.2f}  {hizlanma(alfa, gama, 0.05):8.2f}")
```

```text
alfa  gama  token/geçiş  hızlanma (c=0.05)
0.5      2         1.75      1.59
0.5      4         1.94      1.61
0.5      8         2.00      1.43
0.7      2         2.19      1.99
0.7      4         2.77      2.31
0.7      8         3.20      2.28
0.9      2         2.71      2.46
0.9      4         4.10      3.41
0.9      8         6.13      4.38
```

Tablodan üç ders çıkar:

- **Kabul oranı her şeydir.** α = 0,5 iken taslak uzunluğunu artırmak neredeyse hiçbir şey kazandırmaz; geçiş başına token sayısı 2'ye yaklaşıp orada kalır. α = 0,9 iken γ = 8 ile geçiş başına 6 token'dan fazla üretilir.
- **Uzun taslak her zaman iyi değildir.** α = 0,5 ve α = 0,7 satırlarında γ = 8, γ = 4'ten daha yavaştır. Taslak uzadıkça sondaki önerilerin kabul edilme şansı azalır, ama taslak modelin onları üretme maliyeti sürer.
- **Taslak modelin maliyeti hızlanmayı keser.** "token/geçiş" sütunu, taslak model bedava olsaydı elde edilecek hızlanmadır. c = 0,05 gibi küçük bir maliyet bile α = 0,9, γ = 8 satırında 6,13'ü 4,38'e indirir.

Bu formüller kabullerin bağımsız olduğunu varsayar. Gerçekte kolay bölümlerde (kalıp ifadeler, kod, bir metinden kopyalanan kısımlar) üst üste çok öneri kabul edilir, zor bölümlerde az. Bu yüzden gerçek hızlanma ancak ölçerek bulunur.

### Makalelerdeki sonuçlar

Yöntem, iki ekip tarafından birbirinden bağımsız olarak yayımlandı:

- **Leviathan, Kalman ve Matias (Google), "Fast Inference from Transformers via Speculative Decoding".** arXiv'de 30 Kasım 2022'de yayımlandı, ICML 2023'te sözlü sunum olarak kabul edildi. Hedef model olarak T5-XXL, taslak model olarak çok daha küçük T5-small kullanıldı. Makale, standart T5X uygulamasına göre çıktıyı değiştirmeden 2 ile 3 kat arası hızlanma bildirir. Ölçümler tek bir TPU-v4 üzerinde, batch boyutu 1 ile yapıldı.
- **Chen, Borgeaud, Irving, Lespiau, Sifre ve Jumper (DeepMind), "Accelerating Large Language Model Decoding with Speculative Sampling".** arXiv'de 2 Şubat 2023'te yayımlandı. 70 milyar parametreli Chinchilla modelinde, dağıtık bir kurulumda 2 ile 2,5 kat arası hızlanma bildirir ve değiştirilmiş ret örneklemesinin hedef modelin dağılımını "donanımın sayısal hassasiyeti içinde" koruduğunu söyler.

Leviathan ve diğerlerinin T5-XXL deneylerinden bazı sayılar:

| Görev | Seçim yöntemi | γ | α | Hızlanma |
| --- | --- | --- | --- | --- |
| İngilizce-Almanca çeviri | açgözlü (sıcaklık 0) | 7 | 0,75 | 3,4 kat |
| İngilizce-Almanca çeviri | örnekleme (sıcaklık 1) | 7 | 0,62 | 2,6 kat |
| Haber özetleme (CNN/DM) | açgözlü (sıcaklık 0) | 5 | 0,65 | 3,1 kat |
| Haber özetleme (CNN/DM) | örnekleme (sıcaklık 1) | 5 | 0,53 | 2,3 kat |

Tablonun her satırında [sıcaklık](./temperature) 1 olunca α düşüyor ve hızlanma azalıyor. Rastgelelik arttıkça iki modelin aynı token'ı seçme şansı azalır. Makale başka model çiftleri için de α değerleri verir: 137 milyar parametreli LaMDA modeline 8 milyar parametreli LaMDA taslak olarak verildiğinde, açgözlü seçimde α = 0,75 ölçüldü.

## Hugging Face'te destekli üretim

Hugging Face'in `transformers` kütüphanesi bu yöntemi **destekli üretim** (**assisted generation**) adıyla sundu. Joao Gante'nin 11 Mayıs 2023 tarihli blog yazısı, yöntemi kullanmak için `generate` fonksiyonuna küçük modeli `assistant_model` argümanıyla vermenin yeterli olduğunu anlatır: `model.generate(**girdiler, assistant_model=yardimci_model)`. Yazı, aynı ilkenin Google ve DeepMind ekiplerince de bağımsız olarak geliştirildiğini sonradan öğrendiklerini not eder.

Yazıya göre o tarihteki koşullar ve gözlemler şunlardı:

- Yardımcı modelin, ana modelle **tamamen aynı tokenizer'ı** kullanması gerekiyordu. Tokenizer, metni token'lara bölen bileşendir ([Tokenizasyon hattı](./tokenization-pipeline)).
- Yardımcı modelin ana modelden en az bir büyüklük mertebesi, yani yaklaşık 10 kat küçük olması öneriliyordu.
- Batch boyutu 1 ile sınırlıydı, yani aynı anda tek bir istek işlenebiliyordu.
- Model GPU belleğine sığdığında 2 kata (8 bitlik tam sayılarla sıkıştırılmış modellerde 3 kata) kadar, model belleğe sığmayıp parça parça yüklendiğinde 10 kata kadar gecikme azalması bildiriliyordu. Yazar, yöntemin "her derde deva olmadığını" ve benimsemeden önce ölçmek gerektiğini vurgular.
- Örnekleme destekleniyordu, ama yüksek sıcaklık yardımcı modelin tahminlerini daha sık boşa çıkardığı için düşük sıcaklıklar daha elverişliydi.

Kasım 2026'daki `transformers` belgeleri bu ailenin daha geniş bir halini anlatır. Belgelere göre spekülatif kod çözme açgözlü seçimi ve örneklemeyi destekler ama batch halindeki girdileri desteklemez. Örnek model çiftleri olarak 1,7 milyar parametreli SmolLM-1.7B ile 135 milyon parametreli SmolLM-135M, ve Llama-3.1-8B ile Llama-3.2-1B verilir. Belgelerde anlatılan türevler şunlardır:

- **İstem araması** (**prompt lookup decoding**): Ayrı bir taslak model kullanmaz. İstemde daha önce geçen kelime dizilerini bulup onları aday olarak önerir. Özetleme ve çeviri gibi çıktının girdiyi büyük ölçüde tekrarladığı işlerde uygundur. `prompt_lookup_num_tokens` argümanıyla açılır.
- **Kendi kendine spekülatif kod çözme** (**self-speculative decoding**): Taslak olarak modelin kendi ilk katmanlarını kullanır. Yalnızca ara katmanlardan erken çıkış yapacak şekilde eğitilmiş modellerde çalışır. `assistant_early_exit` argümanıyla açılır.
- **Çoklu token tahmini katmanları** (**multi-token prediction**, MTP): DeepSeek-V3 ve GLM-4.5 gibi, kontrol noktasında fazladan tahmin katmanları bulunan modellerde bu katmanlar taslak işini görür. `use_mtp=True` ile açılır.
- **Evrensel destekli kod çözme** (**universal assisted decoding**): Taslak ve hedef modelin tokenizer'ları farklı olduğunda bile çalışır. Taslak token'lar metne çevrilip hedef modelin tokenizer'ıyla yeniden bölünür. `assistant_tokenizer` argümanıyla birlikte kullanılır.

::: warning Her "hızlandırma" kayıpsız değildir
Standart spekülatif kod çözme kayıpsızdır (**lossless**): çıktı dağılımı hedef modelinkiyle aynıdır. Ama bazı türevler kabul oranını artırmak için bu garantiden vazgeçer. Örneğin `transformers` belgelerindeki "statik topluluk doğrulaması" (**static ensemble verification**), önerileri hedef ve taslak dağılımlarının bir karışımına göre doğrular. Daha hızlıdır, ama çıktı artık tam olarak hedef modelin dağılımı değil, bir karışımdır. Bir hızlandırma seçeneğini açmadan önce belgelerinde "çıktı dağılımını korur" garantisinin olup olmadığına bakın.
:::

## Ne zaman işe yaramaz?

Spekülatif kod çözme ücretsiz bir hızlanma değildir. Şu durumlarda kazanç azalır ya da kaybolur:

- **Taslak ve hedef model birbirine benzemiyorsa.** α düşük kalır, öneriler sürekli reddedilir ve taslak modelin maliyeti boşa gider. İki model farklı verilerle eğitilmişse ya da biri sohbet için ayarlanmış, diğeri ayarlanmamışsa bu sık görülür. En iyi taslaklar genellikle hedef modelle aynı aileden, aynı verilerle eğitilmiş küçük modellerdir.
- **Sıcaklık yüksekse.** Rastgelelik arttıkça iki modelin aynı token'ı seçme olasılığı düşer. Yaratıcı metin üretiminde kazanç, kod tamamlama ya da özetlemedeki kadar büyük olmaz.
- **Sunucu zaten çok sayıda isteği birlikte işliyorsa.** Spekülatif kod çözmenin kullandığı boş kapasite, tek bir isteğe cevap verilirken ortaya çıkar. Bir sunucu yüzlerce kullanıcının isteğini büyük batch'ler halinde işliyorsa, bu kapasite zaten diğer isteklerle doludur. Leviathan ve diğerlerinin ölçümleri batch boyutu 1 ile yapılmıştır; `transformers` belgeleri de spekülatif kod çözmenin batch halindeki girdileri desteklemediğini söyler.
- **Bellek kısıtlıysa.** Taslak modelin ağırlıkları ve önbelleği de bellekte durmalıdır. Hedef model belleğe ancak sığıyorsa, ikinci bir model eklemek mümkün olmayabilir.

::: warning Ölçmeden karar vermeyin
Makalelerdeki 2 ile 3 katlık hızlanmalar belirli modellerde, belirli donanımlarda ve batch boyutu 1 ile ölçüldü. Kendi model çiftiniz, kendi görevleriniz ve kendi sunucunuzda sonuç çok farklı olabilir; hatta yöntem işleri yavaşlatabilir. Gerçek istek örnekleriyle hem gecikmeyi hem de saniyede üretilen token sayısını ölçün, kabul oranına bakın ve γ'yı buna göre ayarlayın.
:::

::: tip Akılda tutun
Spekülatif kod çözme, kabul oranı yüksek, sıcaklığı düşük ve tek tek gelen isteklerde parlar. Aynı aileden küçük bir taslak model seçin ve kazancı kendi iş yükünüzde ölçün.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Spekülatif kod çözme | speculative decoding, speculative sampling | Küçük bir modelin önerdiği token'ları büyük modelin tek geçişte doğruladığı, çıktı dağılımını koruyan hızlandırma yöntemi. |
| Destekli üretim | assisted generation | Hugging Face `transformers` kütüphanesinde aynı yöntemin adı. |
| Hedef model | target model | Çıktısı istenen büyük model. |
| Taslak model | draft model, assistant model | Öneri üreten küçük ve hızlı model. |
| İleri geçiş | forward pass | Modelin bütün katmanlarından bir kez geçilerek çıktı hesaplanması. |
| Kabul oranı | acceptance rate (α) | Taslak önerilerinin kabul edilme olasılığı; her token için p ve q'dan küçük olanların toplamı. |
| Artık dağılım | residual distribution | Ret durumunda token çekilen, max(0, p − q) değerlerinden oluşan normalleştirilmiş dağılım. |
| Taslak uzunluğu | draft length (γ) | Bir turda taslak modelin önerdiği token sayısı. |
| Kayıpsız | lossless | Hızlandırmanın çıktı dağılımını değiştirmemesi. |
| İstem araması | prompt lookup decoding | Önerileri taslak model yerine istemdeki tekrar eden dizilerden alan türev. |

## Özet

::: tip Özet
- LLM'ler token token üretir ve her token için büyük modelin bütün ağırlıkları bir kez kullanılır. Birkaç konumu birlikte kontrol etmek, bir token üretmekle neredeyse aynı sürer.
- Spekülatif kod çözmede küçük bir taslak model γ token önerir, büyük hedef model hepsini tek geçişte doğrular. Kabul edilen öneriler eklenir, ilk retteki konuma hedef modelin seçimi yazılır.
- Açgözlü seçimde çıktı, hedef modelin tek başına üreteceği çıktının aynısıdır. Örneklemede kabul kuralı (r < p(x)/q(x), ret halinde max(0, p − q) dağılımından çekmek) hedef dağılımı tam olarak korur.
- Hızlanmayı kabul oranı α, taslak uzunluğu γ ve taslak maliyeti c belirler. Hedef geçişi başına beklenen token sayısı (1 − α^(γ+1)) / (1 − α)'dır.
- Leviathan ve diğerleri (arXiv 2022, ICML 2023) T5-XXL'de 2 ile 3 kat, Chen ve diğerleri (2023) Chinchilla 70B'de 2 ile 2,5 kat hızlanma bildirdi.
- Hugging Face'te yöntem `assistant_model` argümanıyla kullanılır. İstem araması, kendi kendine spekülatif kod çözme, MTP ve farklı tokenizer'larla çalışan türevleri vardır; bazı türevler kayıpsız değildir.
- Kazanç düşük kabul oranında, yüksek sıcaklıkta ve büyük batch'lerde azalır. Kendi iş yükünüzde ölçün.
:::

## Kaynaklar

- [Leviathan, Kalman ve Matias (2022): Fast Inference from Transformers via Speculative Decoding, arXiv:2211.17192](https://arxiv.org/abs/2211.17192)
- [Chen ve diğerleri (2023): Accelerating Large Language Model Decoding with Speculative Sampling, arXiv:2302.01318](https://arxiv.org/abs/2302.01318)
- [Hugging Face blog: Assisted Generation: a new direction toward low-latency text generation (11 Mayıs 2023)](https://huggingface.co/blog/assisted-generation)
- [Hugging Face Transformers belgeleri: Assisted decoding](https://huggingface.co/docs/transformers/en/assisted_decoding)
