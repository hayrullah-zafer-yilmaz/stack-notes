---
title: Ölçekleme yasaları (Scaling Laws)
description: Ölçekleme yasasının ne olduğu, kayıp ve kuvvet yasası kavramları, log-log eksende düz çizgi, Kaplan ve arkadaşlarının 2020 bulguları ve üsleri, Chinchilla (2022) ile hesap açısından en verimli model boyutu, Gopher ile Chinchilla karşılaştırması, parametrik kayıp formülü ve eş-hesap vadisi için Python örnekleri, parametre başına 20 token kuralı, yasaların sınırları ve yeniden üretim tartışması, çıkarım maliyetiyle fazla eğitim ve test zamanı hesabının ölçeklenmesi.
---

# Ölçekleme yasaları (Scaling Laws)

Bir büyük dil modelini (**LLM**) büyüttüğünüzde ne kadar iyileşeceğini, onu eğitmeden önce bilebilir misiniz? 2020'den beri yapılan çalışmalar şaşırtıcı bir cevap verdi: büyük ölçüde evet. Modelin hata ölçüsü, parametre sayısı, veri miktarı ve hesapla birlikte çok düzenli bir eğri izleyerek düşüyor. Bu düzenliliklere ölçekleme yasaları (**scaling laws**) denir. Bu sayfada bu yasaların ne söylediğini, iki temel çalışmanın (Kaplan 2020 ve Chinchilla 2022) neden farklı sonuçlara vardığını ve bu yasaların nerede yetersiz kaldığını göreceksiniz.

::: info Bu konuda
- Kayıp nedir, neden ölçekleme yasalarının merkezindedir?
- Kuvvet yasası ve log-log eksende düz çizgi
- Kaplan ve arkadaşları (2020): "büyük model, az veri"
- Chinchilla (2022): model ile veriyi eşit hızda büyütmek
- Python ile parametrik kayıp formülü, eş-hesap vadisi ve "parametre başına 20 token" kuralı
- Yasaların sınırları ve yeniden üretim tartışması
- Çıkarım maliyeti yüzünden "fazla eğitim" ve test zamanı hesabının ölçeklenmesi
:::

## Ölçekleme yasası nedir?

Ölçekleme yasası, bir modelin başarımı ile ölçeği arasındaki ilişkiyi anlatan, **deneylerden çıkarılmış** bir formüldür. Ölçekten kasıt, [Model ölçeği](./model-scale) konusunda tanıttığımız üç sayıdır:

- **N:** parametre sayısı (modelin ayarlanabilir sayıları),
- **D:** eğitim token'ı sayısı (modelin okuduğu metin miktarı),
- **C:** eğitim hesabı (toplam işlem sayısı, FLOP). Bu üçü yaklaşık C ≈ 6·N·D ile bağlıdır.

"Yasa" sözcüğü sizi yanıltmasın. Bunlar fizikteki yerçekimi yasası gibi doğadan türetilmiş zorunluluklar değildir. Araştırmacılar onlarca, yüzlerce model eğitir, sonuçları bir grafiğe döker ve noktalara en iyi uyan eğriyi bulur. Bu yaklaşım, Bölüm 3'te gördüğünüz [tümevarımlı akıl yürütmenin](../03-fundamentals/inductive-reasoning) tipik bir örneğidir: gözlemlerden genel bir kural çıkarılır ve bu kural, daha önce görülmemiş durumlar için tahmin yapmakta kullanılır.

### Başarım neyle ölçülür: kayıp

Ölçekleme yasaları başarımı genellikle **kayıp** (**loss**) ile ölçer. Bir dil modeli her adımda sıradaki token için bir olasılık tahmini verir (ayrıntısı [Token olasılığı](./token-probability) konusundadır). Model doğru token'a yüksek olasılık verirse ceza küçük, düşük olasılık verirse ceza büyük olur. Bu cezanın bütün token'lar üzerindeki ortalamasına kayıp denir. Kesin tanımı ilerideki bir bölümde gelecek; şimdilik şunu bilmeniz yeterli:

- Kayıp **ne kadar düşükse** model metni o kadar iyi tahmin ediyor demektir.
- Kayıp, eğitimde zaten hesaplanan bir sayı olduğu için her modelde aynı şekilde, ucuza ölçülebilir.
- Kayıp sıfıra inemez. Dilin kendisinde tahmin edilemez bir kısım vardır: "Dün akşam yemekte ... yedim" cümlesinde boşluğa ne geleceğini kimse kesin bilemez.

::: tip Akılda tutun
Ölçekleme yasası, kaybın N, D ya da C ile nasıl değiştiğini anlatan ve deneylerden çıkarılan bir formüldür. Doğa yasası değil, gözleme dayalı bir genellemedir.
:::

## Kuvvet yasası: her 10 katta aynı oran

Ölçekleme yasalarının hepsi aynı matematiksel kalıbı kullanır: **kuvvet yasası** (**power law**). Kuvvet yasası şu biçimdedir:

kayıp = (sabit / ölçek)^α

Buradaki α (alfa) küçük, pozitif bir sayıdır. Ölçek büyüdükçe parantez içi küçülür, kayıp da düşer. Ama düşüş her zaman aynı **oranda** olur: ölçeği 10 katına çıkarmak, nereden başlarsanız başlayın, kaybı aynı çarpanla küçültür.

Bunu görmek için grafiklerde kullanılan bir hile vardır: **log-log eksen**. Logaritmik eksende eşit aralıklar eşit sayılar değil, eşit **katlar** gösterir: 1, 10, 100, 1000. İki eksen de logaritmik olunca bir kuvvet yasası düz bir çizgi olarak görünür. Çizginin eğimi α'dır.

<LlmPowerLawCurveDiagram />

Kaplan ve arkadaşlarının 2020 makalesindeki hesap yasasını tablo olarak yazdıralım. Makale, hesaba göre kaybı L = (Cc / C)^0,050 formülüyle verir; burada Cc = 3,1 × 10⁸ PF-gün. PF-gün (*petaflop-gün*), saniyede 10¹⁵ işlem yapan bir makinenin bir günde yaptığı iş, yani 8,64 × 10¹⁹ FLOP'tur.

```python
import math

ALFA_C = 0.050
C_C = 3.1e8
FLOP_PER_PF_GUN = 8.64e19

def kayip(pf_gun):
    return (C_C / pf_gun) ** ALFA_C

print(" hesap (FLOP)   kayıp  log10(kayıp)")
for us in range(-4, 5):
    pf_gun = 10.0 ** us
    deger = kayip(pf_gun)
    cubuk = "#" * round((deger - 1.5) * 20)
    print(f"{pf_gun * FLOP_PER_PF_GUN:>12.1e}  {deger:6.3f}  {math.log10(deger):8.4f}  {cubuk}")
```

```text
 hesap (FLOP)   kayıp  log10(kayıp)
     8.6e+15   4.213    0.6246  ######################################################
     8.6e+16   3.755    0.5746  #############################################
     8.6e+17   3.346    0.5246  #####################################
     8.6e+18   2.982    0.4746  ##############################
     8.6e+19   2.658    0.4246  #######################
     8.6e+20   2.369    0.3746  #################
     8.6e+21   2.111    0.3246  ############
     8.6e+22   1.882    0.2746  ########
     8.6e+23   1.677    0.2246  ####
```

Kod, hesabı 10⁻⁴ PF-günden 10⁴ PF-güne kadar her adımda 10 katına çıkarıyor ve kaybı hesaplıyor. `cubuk` sütunu kaybı yatay bir çubukla çiziyor. İki şeye dikkat edin:

1. **Çubuklar her satırda biraz daha az kısalıyor.** Kayıp 4,21'den 3,76'ya 0,46 düşerken, son satırda 1,88'den 1,68'e yalnızca 0,21 düşüyor. Mutlak kazanç azalıyor.
2. **`log10(kayıp)` sütunu her satırda tam 0,05 azalıyor.** Bu, kuvvet yasasının imzasıdır: her 10 kat hesapta kayıp aynı çarpanla, 10^(−0,05) ≈ 0,891 ile çarpılıyor. Yani her 10 kat hesap kaybı yaklaşık %11 düşürüyor.

Bu tablo şematiktir. Kaplan ve arkadaşlarının en büyük modelleri yaklaşık 1 milyar parametreydi. Tablonun alt satırlarındaki bütçeler bu deneylerin çok ötesindedir; onlar için hesaplanan değerler ölçülmüş değil, formülün uzatılmasıyla (**ekstrapolasyon**) bulunmuştur. Ayrıca makale bu sabitlerin kullandıkları veri kümesine (WebText2) ve token'layıcıya bağlı olduğunu, bu yüzden "temel bir anlamı olmadığını" açıkça yazar.

::: tip Akılda tutun
Kuvvet yasasında her 10 kat büyüme kaybı aynı oranda düşürür. Bu yüzden iyileşme hiç durmaz ama giderek pahalılaşır: aynı miktarda ilerleme için her seferinde 10 kat daha fazla kaynak gerekir.
:::

## Kaplan ve arkadaşları (2020): "büyük model, az veri"

OpenAI'dan Jared Kaplan ve arkadaşlarının Ocak 2020'de yayımladığı *Scaling Laws for Neural Language Models* makalesi, bu alanın başlangıç noktası sayılır. Makale, 10³ ile 10⁹ parametre arasında değişen çok sayıda modeli WebText2 adlı bir metin derlemi üzerinde eğitti. Başlıca bulgular şunlardı:

**1. Kayıp, ölçekle düzgün bir kuvvet yasası izler.** Diğer ikisi darboğaz oluşturmadığı sürece, kayıp N, D ve C'nin her biriyle ayrı ayrı kuvvet yasası izler. Makalenin verdiği üsler:

| Sınırlayan etken | Formül | Üs | Anlamı |
| --- | --- | --- | --- |
| Parametre sayısı N | L = (Nc / N)^αN | αN ≈ 0,076 | Parametreyi 2 katına çıkarmak kaybı ≈ %5 düşürür |
| Veri D | L = (Dc / D)^αD | αD ≈ 0,095 | |
| Hesap C (en verimli kullanımda) | L = (Cc / C)^αC | αC ≈ 0,050 | 10 kat hesap kaybı ≈ %11 düşürür |

Buradaki N, gömme vektörü (**embedding**) parametrelerini saymaz. Gömme vektörleri, her token'ı modelin işleyebileceği bir sayı listesine çeviren bir tablodur; ayrıntısı [Model mimarisi](./model-architecture) konusundadır. Kaplan ve arkadaşları bu parametreler dışarıda bırakılınca eğrilerin çok daha temiz çıktığını belirtir.

**2. Modelin şekli az önemlidir.** Toplam parametre sayısı sabitken, modelin daha derin (çok katmanlı) ya da daha geniş olması kaybı makul bir aralıkta çok az etkiler. Katman ve genişlik kavramları [Model katmanları](./model-layers) ve [Gizli boyut](./hidden-dimensions) konularındadır.

**3. Büyük modeller veriyi daha verimli kullanır.** Büyük bir model, aynı kayba daha az token görerek ulaşır.

**4. Hesap artınca, çoğu modele harcanmalı.** Makaleye göre hesap bütçesi büyüdükçe en verimli model boyutu N ∝ C^0,73, veri ise yalnızca D ∝ C^0,27 hızında büyümeli. (∝ işareti "orantılı büyür" demektir.) Pratik sonucu şuydu: hesabı 10 katına çıkarırsanız modeli yaklaşık 5,4 kat, veriyi yalnızca yaklaşık 1,9 kat büyütün. Makalenin özetindeki cümleyle: en verimli eğitim, çok büyük modelleri görece az veriyle eğitmek ve yakınsamadan çok önce durmaktır.

Basit bir hesapla parametre yasasının ne dediğine bakalım:

```python
ALFA_N = 0.076
N_C = 8.8e13

def kayip_kaplan(parametre):
    return (N_C / parametre) ** ALFA_N

onceki = None
for parametre in [1e6, 1e7, 1e8, 1e9, 1e10, 1e11]:
    kayip = kayip_kaplan(parametre)
    oran = "" if onceki is None else f"  (öncekinin {kayip / onceki:.3f} katı)"
    print(f"N = {parametre:.0e}  ->  L = {kayip:.3f}{oran}")
    onceki = kayip

print(f"Parametre iki katına çıkınca: x{2 ** -ALFA_N:.3f}")
```

```text
N = 1e+06  ->  L = 4.016
N = 1e+07  ->  L = 3.371  (öncekinin 0.839 katı)
N = 1e+08  ->  L = 2.830  (öncekinin 0.839 katı)
N = 1e+09  ->  L = 2.376  (öncekinin 0.839 katı)
N = 1e+10  ->  L = 1.994  (öncekinin 0.839 katı)
N = 1e+11  ->  L = 1.674  (öncekinin 0.839 katı)
Parametre iki katına çıkınca: x0.949
```

Her 10 kat parametrede kayıp 0,839 ile çarpılıyor, her 2 katta 0,949 ile. Makale de "parametre sayısını iki katına çıkarmak kaybı 2^(−αN) = 0,95 çarpanıyla küçültür" der. Bu formül, modelin yeterince veriyle sonuna kadar eğitildiği durumu anlatır.

Bu makalenin etkisi büyük oldu. 2020–2021'de eğitilen büyük modellerin çoğu (GPT-3 175B, Jurassic-1 178B, Gopher 280B) yaklaşık 300 milyar token ile eğitildi ve hesap artışı çoğunlukla modelin büyütülmesine harcandı.

::: tip Akılda tutun
Kaplan (2020): kayıp N, D ve C ile düzgün kuvvet yasaları izler; modelin şekli az önemlidir. Bu çalışmaya göre artan hesabın büyük kısmı modeli büyütmeye gitmelidir.
:::

## Chinchilla (2022): modeli ve veriyi eşit hızda büyütün

DeepMind'dan Jordan Hoffmann ve arkadaşları Mart 2022'de *Training Compute-Optimal Large Language Models* makalesini yayımladı. Soru basitti: **Sabit bir hesap bütçesiyle, hangi model boyutu ve kaç token en düşük kaybı verir?** Bu ikiliye hesap açısından en verimli (**compute-optimal**) model denir.

Ekip, 70 milyon ile 16 milyarın üzerinde parametre arasında değişen 400'den fazla modeli 5 ile 500 milyar token arasında eğitti ve cevabı üç farklı yöntemle aradı:

1. Sabit boyutlu modelleri farklı uzunluklarda eğitip her hesap düzeyinde en düşük kaybı veren modeli seçmek,
2. **Eş-hesap** (**IsoFLOP**) eğrileri: hesabı sabit tutup model boyutunu değiştirmek ve kaybın en düşük olduğu boyutu bulmak,
3. Bütün sonuçlara parametrik bir kayıp formülü uydurmak.

Üç yöntem de aynı yöne işaret etti:

| Yöntem | N ∝ C^a, a = | D ∝ C^b, b = |
| --- | --- | --- |
| 1. Eğitim eğrilerinin minimumu | 0,50 | 0,50 |
| 2. Eş-hesap eğrileri | 0,49 | 0,51 |
| 3. Parametrik kayıp | 0,46 | 0,54 |
| Kaplan ve ark. (2020) | 0,73 | 0,27 |

a ≈ b ≈ 0,5 demek şudur: **hesap 4 katına çıkarsa model 2 katına, token sayısı da 2 katına çıkmalıdır.** Makalenin özetindeki ifadeyle: model boyutu her iki katına çıktığında token sayısı da iki katına çıkmalıdır.

Bu, o dönemin büyük modellerinin olması gerekenden çok büyük ve çok az eğitilmiş olduğu anlamına geliyordu. Makale, Gopher'ın bütçesiyle (yaklaşık 5,76 × 10²³ FLOP) en verimli boyutun 40 ile 70 milyar parametre arasında olduğunu öngördü ve bunu sınamak için **Chinchilla**'yı eğitti: 70 milyar parametre, 1,4 trilyon token.

<LlmGopherChinchillaDiagram />

Sonuç: aynı hesapla eğitilen Chinchilla, dört kat büyük Gopher'ı (280 milyar parametre, 300 milyar token) değerlendirilen görevlerin büyük çoğunluğunda geçti. 57 konudan oluşan MMLU kıyaslama testinde (**benchmark**) ortalama başarım Gopher'da %60,0 iken Chinchilla'da %67,5 oldu. Üstelik dört kat küçük olduğu için kullanımı da daha ucuzdu.

### Parametrik kayıp formülü

Chinchilla makalesinin üçüncü yöntemi kaybı şöyle yazar:

L(N, D) = E + A / N^α + B / D^β

Her terimin bir anlamı vardır:

- **E**: Dilin kendi tahmin edilemezliği. Sonsuz büyük bir model sonsuz veriyle eğitilse bile kayıp bunun altına inemez.
- **A / N^α**: Modelin sonlu büyüklükte olmasından gelen ek kayıp. N büyüdükçe küçülür.
- **B / D^β**: Modelin sonlu veriyle eğitilmesinden gelen ek kayıp. D büyüdükçe küçülür.

Makalenin verdiği değerler: E = 1,69, A = 406,4, B = 410,7, α = 0,34, β = 0,28. Bu formülle Gopher ve Chinchilla'nın kaybını bileşenlerine ayıralım:

```python
E, A, B = 1.69, 406.4, 410.7
ALFA, BETA = 0.34, 0.28

def kayip(parametre, token):
    return E + A / parametre ** ALFA + B / token ** BETA

for ad, n, d in [("Gopher", 280e9, 300e9), ("Chinchilla", 70e9, 1.4e12)]:
    toplam = kayip(n, d)
    print(f"{ad:<11} E={E:.2f} + model={A / n ** ALFA:.3f} + veri={B / d ** BETA:.3f} = {toplam:.3f}")
```

```text
Gopher      E=1.69 + model=0.052 + veri=0.251 = 1.993
Chinchilla  E=1.69 + model=0.083 + veri=0.163 = 1.937
```

Gopher'ın "model" payı küçük (çünkü model büyük), ama "veri" payı büyük (çünkü az veri gördü). Chinchilla daha küçük olduğu için model payında biraz kaybediyor, ama veri payında çok daha fazla kazanıyor. Toplamda Chinchilla'nın kaybı daha düşük. Hesap bütçesini dengeli harcamak, iki terimi birlikte küçültmek demektir.

### Eş-hesap vadisi

Aynı formülle bütçeyi sabit tutup model boyutunu değiştirelim. Her boyut için token sayısı D = C / (6·N) ile bulunur.

```python
E, A, B = 1.69, 406.4, 410.7
ALFA, BETA = 0.34, 0.28
BUTCE = 5.76e23

def kayip(parametre, token):
    return E + A / parametre ** ALFA + B / token ** BETA

for milyar in [5, 10, 20, 40, 70, 140, 280]:
    parametre = milyar * 1e9
    token = BUTCE / (6 * parametre)
    print(f"{milyar:>4}B parametre  {token / 1e12:6.2f}T token  kayıp {kayip(parametre, token):.4f}")
```

```text
   5B parametre   19.20T token  kayıp 1.9732
  10B parametre    9.60T token  kayıp 1.9470
  20B parametre    4.80T token  kayıp 1.9334
  40B parametre    2.40T token  kayıp 1.9313
  70B parametre    1.37T token  kayıp 1.9376
 140B parametre    0.69T token  kayıp 1.9552
 280B parametre    0.34T token  kayıp 1.9840
```

Kayıp önce düşüyor, 40 milyar civarında en düşük değerine ulaşıyor, sonra yeniden yükseliyor. Bu U biçimine eş-hesap vadisi denir. Vadinin solunda model çok küçüktür (bol veri ama az kapasite), sağında çok büyüktür (bol kapasite ama az veri). Bu formül vadinin dibini 40 milyar civarında gösteriyor; makale de üçüncü yöntemle Gopher bütçesi için 40 milyar parametre öngördüğünü yazar. İlk iki yöntem ise yaklaşık 67 milyar parametre ve 1,5 trilyon token önerir. Ekip bu aralığın üst ucunu, 70 milyarı seçti.

Bir şeye daha dikkat edin: vadinin dibi oldukça düzdür. 20 ile 70 milyar arasındaki bütün modellerin kaybı birbirine çok yakın. Llama 3 raporu da büyük bütçelerde bu eğrilerin dibinin daha da düzleştiğini ve bu yüzden sonucun, model boyutu ile token sayısı arasındaki küçük değişikliklere karşı dayanıklı olduğunu belirtir.

### Parametre başına 20 token kuralı

Chinchilla makalesinin bir tablosu, farklı model boyutları için en verimli token sayısını verir. Bu tablodan okunan değerler:

| Parametre | En verimli hesap (FLOP) | En verimli token sayısı | Token / parametre |
| --- | --- | --- | --- |
| 1 milyar | 1,21 × 10²⁰ | 20,2 milyar | ≈ 20 |
| 10 milyar | 1,23 × 10²² | 205,1 milyar | ≈ 20 |
| 67 milyar | 5,76 × 10²³ | 1,5 trilyon | ≈ 22 |
| 175 milyar | 3,85 × 10²⁴ | 3,7 trilyon | ≈ 21 |
| 1 trilyon | 1,27 × 10²⁶ | 21,2 trilyon | ≈ 21 |

Buradan yaygın olarak kullanılan bir pratik kural çıkar: **hesap açısından en verimli eğitimde parametre başına yaklaşık 20 token.** Bu kuralı C ≈ 6·N·D ile birleştirince, bir hesap bütçesi için model boyutunu ve token sayısını bulmak tek satırlık bir hesaba döner: D = 20·N ise C = 6·N·20·N = 120·N², yani N = √(C / 120).

```python
import math

TOKEN_PER_PARAMETRE = 20

def chinchilla_optimal(butce):
    parametre = math.sqrt(butce / (6 * TOKEN_PER_PARAMETRE))
    token = TOKEN_PER_PARAMETRE * parametre
    return parametre, token

for butce in [1e21, 1e23, 5.76e23, 3.8e25]:
    n, d = chinchilla_optimal(butce)
    print(f"C = {butce:.2e} FLOP  ->  N ≈ {n / 1e9:6.1f}B  D ≈ {d / 1e12:6.2f}T token")
```

```text
C = 1.00e+21 FLOP  ->  N ≈    2.9B  D ≈   0.06T token
C = 1.00e+23 FLOP  ->  N ≈   28.9B  D ≈   0.58T token
C = 5.76e+23 FLOP  ->  N ≈   69.3B  D ≈   1.39T token
C = 3.80e+25 FLOP  ->  N ≈  562.7B  D ≈  11.25T token
```

Gopher bütçesi (5,76 × 10²³) için kural, tam olarak Chinchilla'nın boyutlarını veriyor: yaklaşık 69 milyar parametre ve 1,4 trilyon token. Son satır ise Llama 3.1 405B'nin bütçesidir. Kural, bu bütçe için yaklaşık 560 milyar parametre ve 11 trilyon token öneriyor. Meta ise kendi verisi üzerinde kendi ölçekleme yasasını çıkardı ve 402 milyar parametre, 16,55 trilyon token buldu; sonunda 405 milyar parametreli bir model eğitti. Bu fark önemli bir dersi gösterir: "20" evrensel bir sabit değildir, veriye ve eğitim ayarlarına bağlıdır.

::: tip Akılda tutun
Chinchilla (2022): hesap arttıkça model ve veri eşit hızda büyümelidir. Pratik kural: hesap açısından en verimli eğitimde parametre başına yaklaşık 20 token, yani N ≈ √(C / 120).
:::

### Kaplan ile Chinchilla neden farklı sonuca vardı?

Chinchilla makalesi farkın iki ana nedenini açıklar:

1. **Öğrenme oranı takvimi.** Eğitimde parametrelerin her adımda ne kadar değiştirileceğini öğrenme oranı (**learning rate**) belirler. Bu oran eğitim boyunca belli bir takvime göre azaltılır. Kaplan ve arkadaşları bütün modellerde aynı token sayısına göre ayarlanmış tek bir takvim kullandı. Bu yüzden kısa eğitimlerin ara sonuçları, o uzunluğa göre ayarlanmış bir takvimle elde edilecek sonuçtan daha kötü göründü. Bu da az veriyle eğitmenin etkisini olduğundan kötü gösterdi ve "modeli veriden hızlı büyüt" sonucuna katkıda bulundu.
2. **Model boyutları.** Kaplan'ın deneylerinin çoğu 100 milyondan küçük modellerle yapıldı. Chinchilla'nın modellerinin çoğu 500 milyonun üzerindeydi ve büyük modellerde eğrinin hafifçe büküldüğü görüldü.

::: warning Kaplan'ın bulguları "yanlış" diye bir kenara atılmamalı
Kaplan ve arkadaşlarının temel gözlemi, yani kaybın ölçekle düzgün kuvvet yasaları izlemesi, sonraki bütün çalışmalarda doğrulandı. Değişen, hesabın model ile veri arasında nasıl paylaştırılacağına dair sonuçtur. Bilimsel bir sonucun deney düzeni iyileştikçe düzeltilmesi normaldir.
:::

## Yasaların sınırları

Ölçekleme yasaları güçlü bir araçtır, ama her araç gibi sınırları vardır.

**1. Uydurulan sabitler kesin değildir.** Epoch AI'dan Besiroglu ve arkadaşları 2024'te Chinchilla'nın üçüncü yöntemini, makaledeki grafikten veriyi yeniden çıkararak tekrarlamaya çalıştı. Raporlanan sabitlerin veriye iyi uymadığını, güven aralıklarının inanılmayacak kadar dar olduğunu ve yuvarlanmış değerlerin önemli bir sapmaya yol açtığını buldular. Kendi uydurdukları formül ise E = 1,82, A = 482,0, B = 2085,4, α = 0,35, β = 0,37 gibi değerler verdi ve yaklaşık 20 token/parametre oranıyla (nokta tahmini 25,6) uyumluydu. Kısacası "yaklaşık 20" kuralı ayakta kaldı; formüldeki ondalıklara ise fazla güvenmemek gerekir. Yukarıdaki Python örneklerinde makalenin orijinal değerlerini kullandık, çünkü amacımız yöntemi göstermekti.

**2. Kayıp, yetenek demek değildir.** Yasalar kaybı tahmin eder. Ama kullanıcıyı ilgilendiren, modelin bir matematik problemini çözüp çözemediği ya da bir soruyu doğru cevaplayıp cevaplayamadığıdır. Llama 3 raporu bu boşluğu iki aşamalı bir yöntemle kapatmaya çalışır: önce hesap ile test sorularındaki doğru cevabın olasılığı arasında, sonra bu olasılık ile test başarımı arasında bir ilişki kurar. Bazı yeteneklerin ölçekle "birden" ortaya çıktığı iddiası ve bu iddiaya yönelik eleştiriler [Ortaya çıkan yetenekler](./emergent-abilities) konusunda anlatılır.

**3. Veri kalitesi ve karışımı sabitleri değiştirir.** Kaplan'ın makalesi sabitlerin veri kümesine ve token'layıcıya bağlı olduğunu açıkça yazar. Meta'nın kendi verisinde 20 yerine daha fazla token önermesi bunun bir örneğidir.

**4. Ekstrapolasyon risklidir.** Yasalar küçük ve orta boy deneylerden çıkarılır, sonra on, yüz kat büyük modellere uygulanır. Ölçülen aralığın dışına çıktıkça belirsizlik artar. Chinchilla makalesi de "birçok büyüklük sırası ötesine uzatmada önemli bir belirsizlik olduğunu" not eder.

::: warning Ölçekleme yasası bir garanti değildir
Bir eğriyi 10²² FLOP'a kadar ölçüp 10²⁵ FLOP için tahmin yapmak, geçmiş verilere bakarak geleceği tahmin etmektir. Eğri bugüne kadar düz gitmiş olabilir, ama yarın bükülmeyeceğinin garantisi yoktur. Yasayı bir pusula gibi kullanın, harita gibi değil.
:::

## Chinchilla'ya göre en verimli olan her zaman en iyisi değildir

Chinchilla'nın sorusu yalnızca eğitim hesabıyla ilgiliydi. Oysa bir model eğitildikten sonra milyonlarca kez kullanılır ve her kullanım, çıkarım (**inference**), yani eğitilmiş modelin çalıştırılması için hesap harcar. Çıkarım, üretilen her token için yaklaşık 2·N işlem tutar; ayrıntısı [Model ölçeği](./model-scale) konusundadır.

Sardana ve Frankle (2023) Chinchilla formülünü çıkarım maliyetini de içerecek biçimde genişletti. Sonuç: modelin çok kullanılması bekleniyorsa (örneğin yaklaşık bir milyar istek), Chinchilla'ya göre en verimli olandan **daha küçük bir modeli daha uzun eğitmek** toplamda daha ucuzdur. Aynı çalışma, parametre başına 10.000 token gibi çok uç oranlarda bile modelin iyileşmeye devam ettiğini gözledi.

Bu yaklaşım bugün yaygındır. Llama 3 raporu, en büyük model için hesap açısından en verimli boyuta yakın kaldıklarını, ama küçük modelleri bilerek bunun çok ötesinde eğittiklerini ve bu modellerin aynı çıkarım bütçesinde en verimli eğitilmiş modellerden daha iyi olduğunu yazar. Llama 3 8B parametre başına yaklaşık 1.875 token gördü (ayrıntısı [Eğitim token'ları](./training-tokens) konusunda).

::: tip Akılda tutun
Chinchilla oranı eğitim hesabını en verimli kullanır. Çıkarım maliyeti de hesaba katılınca, çok kullanılacak modeller için daha küçük ama çok daha uzun eğitilmiş modeller tercih edilir.
:::

## Yeni bir eksen: test zamanı hesabı

Buraya kadarki yasaların hepsi eğitim hesabıyla ilgiliydi. 2024'te bir başka eksen öne çıktı: modelin bir soruya cevap verirken harcadığı hesap, yani **test zamanı hesabı** (**test-time compute**).

Fikir, zor bir soruda uzun düşünen bir insana benzer. Model son cevabı vermeden önce uzun bir ara akıl yürütme metni üretebilir, birden çok cevap üretip içlerinden en iyisini seçebilir ya da cevabını tekrar tekrar gözden geçirebilir. Her biri daha fazla token, dolayısıyla daha fazla çıkarım hesabı demektir.

- OpenAI, Eylül 2024'te o1 modelini tanıtırken başarımın hem eğitimdeki pekiştirmeli öğrenme hesabıyla hem de "düşünmeye" harcanan test zamanı hesabıyla düzenli biçimde arttığını bildirdi.
- Snell ve arkadaşları (Ağustos 2024), test zamanı hesabının soru zorluğuna göre akıllıca dağıtılmasının, aynı başarım için basit "N cevap üret, en iyisini seç" yöntemine göre yaklaşık 4 kat daha az hesap gerektirdiğini gösterdi. Eşit toplam hesapla yapılan karşılaştırmada, kolay ve orta zorluktaki sorularda küçük bir modele ek test zamanı hesabı vermek, 14 kat büyük bir modeli ön eğitimle eğitmekten çoğu zaman daha iyi sonuç verdi. En zor sorularda ise ek test zamanı hesabının faydası çok az kaldı.

Böyle düşünen modeller [Akıl yürüten modeller](./reasoning-models) konusunda anlatılır. Ölçekleme açısından önemli olan şudur: artık "daha iyi model" için tek yol ön eğitimi büyütmek değil. Hesap, eğitim ile kullanım arasında da paylaştırılabilir.

::: warning Test zamanı hesabı bedava değildir
Uzun düşünen bir model her soruda çok daha fazla token üretir. Bu, cevabın daha geç gelmesi ve kullanım başına maliyetin artması demektir. Basit bir soru için uzun bir akıl yürütme, gereksiz bir masraftır. Hangi sorunun ne kadar düşünmeyi hak ettiğine karar vermek bu yaklaşımın asıl zorluğudur.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Ölçekleme yasası | Scaling law | Kaybın parametre, veri ya da hesapla nasıl değiştiğini anlatan, deneylerden çıkarılmış formül. |
| Kayıp | Loss | Modelin doğru token'a düşük olasılık verdiğinde büyüyen ortalama ceza; düşük olması iyidir. |
| Kuvvet yasası | Power law | y = (sabit / x)^α biçiminde ilişki; log-log eksende düz çizgi. |
| Log-log eksen | Log-log plot | İki ekseni de logaritmik ölçekli grafik. |
| Üs | Exponent | Kuvvet yasasındaki α; log-log çizginin eğimi. |
| Hesap açısından en verimli | Compute-optimal | Sabit hesap bütçesinde en düşük kaybı veren model boyutu ve token sayısı. |
| Eş-hesap eğrisi | IsoFLOP profile | Hesap sabitken model boyutuna göre kaybı gösteren eğri. |
| İndirgenemez kayıp | Irreducible loss | Dilin kendi belirsizliğinden gelen, ölçekle azalmayan kayıp (E). |
| Ekstrapolasyon | Extrapolation | Ölçülen aralığın dışındaki değerler için tahmin yapmak. |
| Öğrenme oranı | Learning rate | Parametrelerin her eğitim adımında ne kadar değiştirileceğini belirleyen ayar. |
| PF-gün | PF-day | Saniyede 10¹⁵ işlem yapan bir makinenin bir günde yaptığı iş: 8,64 × 10¹⁹ FLOP. |
| Fazla eğitim | Overtraining | Modeli hesap açısından en verimli orandan daha fazla token ile eğitmek. |
| Test zamanı hesabı | Test-time compute | Modelin cevap üretirken harcadığı hesap. |

## Özet

::: tip Özet
- Ölçekleme yasaları, kaybın parametre (N), veri (D) ve hesapla (C) nasıl düştüğünü anlatan, deneylerden çıkarılmış kuvvet yasalarıdır. Log-log eksende düz çizgi olarak görünürler.
- Kuvvet yasasında her 10 kat büyüme kaybı aynı oranda düşürür. Kaplan (2020) için 10 kat hesap kaybı yaklaşık %11, 2 kat parametre yaklaşık %5 düşürür.
- Kaplan (2020), artan hesabın çoğunun modeli büyütmeye harcanmasını önerdi (N ∝ C^0,73).
- Chinchilla (2022), 400'den fazla modelle model ve verinin eşit hızda büyümesi gerektiğini gösterdi (N ve D ∝ C^0,5). 70 milyar parametreli Chinchilla, aynı hesapla eğitilen 280 milyarlık Gopher'ı geçti.
- Pratik kural: hesap açısından en verimli eğitimde parametre başına yaklaşık 20 token. Bu oran veriye bağlıdır; formülün sabitleri ise sonraki çalışmalarda sorgulandı.
- Yasalar kaybı tahmin eder, belirli yetenekleri değil; ölçülen aralığın dışına çıktıkça güvenilirlikleri azalır.
- Çıkarım maliyeti yüzünden küçük modeller bugün bilerek Chinchilla oranının çok üstünde eğitilir.
- 2024'ten beri test zamanı hesabı, eğitim hesabının yanında ikinci bir ölçekleme ekseni olarak görülür.
:::

## Kaynaklar

- [Kaplan ve ark. (2020): Scaling Laws for Neural Language Models (arXiv)](https://arxiv.org/abs/2001.08361)
- [Hoffmann ve ark. (2022): Training Compute-Optimal Large Language Models (arXiv)](https://arxiv.org/abs/2203.15556)
- [Besiroglu ve ark. (2024): Chinchilla Scaling: A replication attempt (arXiv)](https://arxiv.org/abs/2404.10102)
- [Sardana ve Frankle (2023): Beyond Chinchilla-Optimal: Accounting for Inference in Language Model Scaling Laws (arXiv)](https://arxiv.org/abs/2401.00448)
- [Snell ve ark. (2024): Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters (arXiv)](https://arxiv.org/abs/2408.03314)
- [OpenAI (Eylül 2024): Learning to Reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/)
