---
title: Ses gömme vektörleri (Audio Embeddings)
description: Sesin bilgisayarda örnekler dizisi olarak saklanması, frekans ve spektrogram sezgisi, Python ile yapay sinyallerden bant enerjisi vektörü, zaman bilgisinin ortalamada kaybolması, wav2vec 2.0 ve CLAP gibi öğrenilmiş ses modelleri, x-vector ile konuşmacı doğrulama ve eşik seçimi, Shazam tarzı ses parmak izi, tuzaklar ve güvenlik.
---

# Ses gömme vektörleri (Audio Embeddings)

Bir şarkıyı birkaç saniye dinleyip adını bulan uygulamalar, sesinizle kilidi açılan telefonlar ve "yağmur sesi" yazınca ses efekti bulan kütüphaneler aynı fikre dayanır: bir ses kaydını sabit uzunlukta bir sayı listesine çevirmek ve bu listeleri karşılaştırmak. Bu sayfada sesin nasıl sayılara döküldüğünü, spektrogramın ne olduğunu, konuşmacı doğrulamanın nasıl çalıştığını ve ses parmak izinin gömme vektörlerinden nasıl ayrıldığını göreceksiniz.

::: info Bu konuda
- Ses bilgisayarda nasıl saklanır? Frekans ve spektrogram
- Bant enerjisi vektörü (Python)
- Zaman bilgisi ortalamada kaybolur (Python)
- Öğrenilmiş ses gömme vektörleri: wav2vec 2.0, x-vector, CLAP
- Konuşmacı doğrulama ve eşik seçimi (Python)
- Ses parmak izi: Shazam yaklaşımı
- Tuzaklar ve güvenlik
:::

## Ses bilgisayarda nasıl saklanır?

Ses, havadaki basınç dalgalanmasıdır. Mikrofon bu dalgalanmayı bir elektrik sinyaline çevirir. Bilgisayar da bu sinyalin değerini saniyede binlerce kez ölçüp kaydeder. Her ölçüme örnek (**sample**), saniyedeki ölçüm sayısına örnekleme hızı (**sample rate**) denir. Örnekleme hızı saniyede 16.000 ise, 3 saniyelik bir kayıt 48.000 sayıdan oluşur.

Bu sayı dizisine dalga biçimi (**waveform**) denir. Bir görüntünün ham piksellerinde olduğu gibi, dalga biçimi de doğrudan iyi bir vektör değildir. Aynı cümleyi biraz daha yavaş söylerseniz dizinin uzunluğu değişir. Biraz daha yüksek sesle söylerseniz bütün sayılar büyür. Kaydın yarım saniye geç başlaması, bütün sayıları kaydırır. Görüntüler için bunun nasıl çözüldüğü [Görüntü gömme vektörleri](./image-embeddings) konusunda anlatıldı; ses için ilk adım frekanslara bakmaktır.

### Frekans ve spektrogram

Bir ses dalgasının saniyede kaç kez salındığına frekans (**frequency**) denir ve hertz (Hz) ile ölçülür. Kalın bir ses düşük frekanslıdır; ince bir ses ya da bir kuş cıvıltısı yüksek frekanslıdır. Gerçek sesler tek bir frekanstan değil, aynı anda çalan birçok frekansın karışımından oluşur.

Bir ses parçasında hangi frekansların ne kadar güçlü olduğunu bulmanın matematiksel aracı Fourier dönüşümüdür (**Fourier transform**). Sezgisi şudur: sinyali, sırayla farklı frekanslardaki saf dalgalarla karşılaştırırsınız. Sinyal o frekansta güçlü bir bileşen içeriyorsa karşılaştırma büyük bir sayı verir, içermiyorsa sıfıra yakın bir sayı.

Sesin zamanla değiştiğini de hesaba katmak için kayıt, 20–30 milisaniyelik kısa çerçevelere (**frame**) bölünür ve her çerçevenin frekans içeriği ayrı ayrı hesaplanır. Sonuç, bir eksenin zaman, öbür eksenin frekans olduğu bir tablodur. Her hücre, o anda o frekansın ne kadar güçlü olduğunu gösterir. Bu tabloya spektrogram (**spectrogram**) denir. Konuşma ve ses modellerinin çoğu, dalga biçiminin kendisi yerine spektrogramın bir türüyle çalışır.

<VecAudioSpectrogramDiagram />

::: tip Akılda tutun
Spektrogram, sesi "hangi anda hangi frekans ne kadar güçlü" tablosuna çevirir. Ses gömme vektörleri genellikle bu tablodan ya da doğrudan dalga biçiminden öğrenilen bir modelle üretilir.
:::

## Bant enerjisi vektörü

Aşağıdaki kod saniyede 8.000 örnekle yapay sesler üretir ve her birini 4 boyutlu bir vektöre çevirir. Frekans aralığı dört banda bölünür: 0–500 Hz, 500–1.000 Hz, 1.000–2.000 Hz ve 2.000–4.000 Hz. Her bant için, o banttaki birkaç frekansta sinyalin ne kadar güçlü olduğu hesaplanır ve toplanır. Bu, Fourier dönüşümünün çok basitleştirilmiş, yavaş ama okunaklı bir halidir.

Kod, sinüs fonksiyonunu (`math.sin`) kullanıyor. `sin(2π × f × t)` ifadesi, saniyede f kez salınan saf bir dalga verir; `t` saniye cinsinden zamandır. Gauss gürültüsü (`random.gauss`) ise ortalaması 0 olan rastgele küçük sapmalar ekler; mikrofondaki hışırtıyı taklit eder. Son adımda vektör birim uzunluğa getirilir, yani normalleştirilir (**normalization**): her sayı, vektörün uzunluğuna bölünür. Bunun nedeni [Vektör normalleştirme](./vector-normalization) konusunda anlatılıyor.

```python
import math
import random

ORNEKLEME = 8000
BANTLAR = [(0, 500), (500, 1000), (1000, 2000), (2000, 4000)]


def ton(frekans, sure=0.1, genlik=1.0):
    adet = int(ORNEKLEME * sure)
    return [genlik * math.sin(2 * math.pi * frekans * n / ORNEKLEME) for n in range(adet)]


def topla(a, b):
    return [x + y for x, y in zip(a, b)]


def frekans_enerjisi(sinyal, frekans):
    gercek = sum(x * math.cos(2 * math.pi * frekans * n / ORNEKLEME) for n, x in enumerate(sinyal))
    sanal = sum(x * math.sin(2 * math.pi * frekans * n / ORNEKLEME) for n, x in enumerate(sinyal))
    return gercek * gercek + sanal * sanal


def bant_vektoru(sinyal):
    vektor = []
    for alt, ust in BANTLAR:
        vektor.append(sum(frekans_enerjisi(sinyal, f) for f in range(alt + 50, ust, 100)))
    uzunluk = math.sqrt(sum(x * x for x in vektor))
    return [x / uzunluk for x in vektor]


def kosinus(a, b):
    return sum(x * y for x, y in zip(a, b))


rastgele = random.Random(7)
bas = ton(250)
sesler = {
    "bas": bas,
    "bas_yuksek_sesle": ton(250, genlik=4.0),
    "bas_gurultulu": [x + rastgele.gauss(0, 1.0) for x in bas],
    "tiz": ton(1450),
    "bas_ve_tiz": topla(bas, ton(1450)),
}
vektorler = {ad: bant_vektoru(s) for ad, s in sesler.items()}
for ad, v in vektorler.items():
    print(f"{ad:17}", [round(x, 2) for x in v])
print()
for ad in ["bas_yuksek_sesle", "bas_gurultulu", "tiz", "bas_ve_tiz"]:
    print(f"bas ~ {ad:17} {kosinus(vektorler['bas'], vektorler[ad]):.3f}")
```

```text
bas               [1.0, 0.0, 0.0, 0.0]
bas_yuksek_sesle  [1.0, 0.0, 0.0, 0.0]
bas_gurultulu     [0.99, 0.02, 0.06, 0.14]
tiz               [0.0, 0.0, 1.0, 0.0]
bas_ve_tiz        [0.71, 0.0, 0.71, 0.0]

bas ~ bas_yuksek_sesle  1.000
bas ~ bas_gurultulu     0.988
bas ~ tiz               0.000
bas ~ bas_ve_tiz        0.707
```

`ton(250)` saniyenin onda biri boyunca 250 Hz'lik saf bir ses üretir: 800 örnek. `frekans_enerjisi`, sinyali verilen frekanstaki bir kosinüs ve bir sinüs dalgasıyla çarpıp toplar. Sinyal o frekansta salınıyorsa çarpımlar aynı işaretli olur ve toplam büyür; salınmıyorsa artı ve eksiler birbirini götürür. `bant_vektoru` her bantta 100 Hz arayla birkaç frekansı (ilk bant için 50, 150, 250, 350, 450) dener ve enerjileri toplar.

Sonuçlarda şunları görüyorsunuz:

- **Bas ses** bütün enerjisini ilk bantta topladı: `[1.0, 0.0, 0.0, 0.0]`.
- **Dört kat yüksek sesle çalınan bas** tamamen aynı vektörü verdi. Enerji her bantta aynı oranda büyüdü, normalleştirme bu büyümeyi sildi. Ses düzeyi farkı, vektörün yönünü değil yalnızca uzunluğunu değiştirir.
- **Gürültülü bas** 0,988 benzerlik aldı. Gürültü her banda biraz enerji ekledi, ama baskın bant değişmedi.
- **Tiz ses** (1.450 Hz) üçüncü banda düştü ve bas sesle hiç ortak bileşeni olmadığı için benzerlik 0 çıktı.
- **İkisinin karışımı** iki bantta eşit enerji taşıyor ve her birine 0,707 benzerlikte. 0,707, 45 derecelik açının kosinüsüdür: karışım, iki saf sesin tam ortasında duruyor.

## Zaman bilgisi ortalamada kaybolur

Uzun bir kaydı tek bir vektöre çevirmenin en kolay yolu, her çerçevenin vektörünü hesaplayıp ortalamasını almaktır. Ama bu, sesin **sırasını** siler. Aşağıdaki kod önceki örnekteki `ton` ve `bant_vektoru` fonksiyonlarını kullanır; aynı dosyanın devamına yazın. İki ses aynı iki tondan oluşuyor, yalnızca sıraları ters: biri pesten tize "yükseliyor", öbürü tizden pese "alçalıyor". Her biri 200 örneklik (25 milisaniyelik) çerçevelere bölünüyor.

```python
def cerceveler(sinyal, boy=200):
    return [sinyal[i:i + boy] for i in range(0, len(sinyal), boy)]


def spektrogram(sinyal):
    return [bant_vektoru(c) for c in cerceveler(sinyal)]


def ortalama(vektorler):
    return [sum(sutun) / len(vektorler) for sutun in zip(*vektorler)]


yukselen = ton(250, sure=0.05) + ton(1450, sure=0.05)
alcalan = ton(1450, sure=0.05) + ton(250, sure=0.05)

for ad, sinyal in [("yükselen", yukselen), ("alçalan", alcalan)]:
    satirlar = spektrogram(sinyal)
    print(ad)
    for i, satir in enumerate(satirlar):
        print(f"  çerçeve {i}:", [round(x, 2) for x in satir])
    print("  ortalama :", [round(x, 2) for x in ortalama(satirlar)])
```

```text
yükselen
  çerçeve 0: [1.0, 0.0, 0.0, 0.0]
  çerçeve 1: [1.0, 0.0, 0.0, 0.0]
  çerçeve 2: [0.0, 0.0, 1.0, 0.0]
  çerçeve 3: [0.0, 0.0, 1.0, 0.0]
  ortalama : [0.5, 0.0, 0.5, 0.0]
alçalan
  çerçeve 0: [0.0, 0.0, 1.0, 0.0]
  çerçeve 1: [0.0, 0.0, 1.0, 0.0]
  çerçeve 2: [1.0, 0.0, 0.0, 0.0]
  çerçeve 3: [1.0, 0.0, 0.0, 0.0]
  ortalama : [0.5, 0.0, 0.5, 0.0]
```

Burada `ton(...) + ton(...)` iki listeyi uç uca ekler (Python'da `+` listeleri birleştirir), yani iki ses arka arkaya çalar. Çerçeve satırları, küçük bir spektrogramdır: yükselen seste enerji ilk bantta başlayıp üçüncü banda geçiyor, alçalan seste tersi oluyor. Ama ortalamalar tamamen aynı: `[0.5, 0.0, 0.5, 0.0]`. Ortalama vektör, "hangi frekanslar vardı" sorusunu cevaplar, "hangi sırayla" sorusunu cevaplamaz.

Metinde de aynı sorun vardır: bir cümledeki sözcüklerin vektörlerinin ortalaması "köpek adamı ısırdı" ile "adam köpeği ısırdı" cümlelerini birbirine çok yaklaştırır. Öğrenilmiş ses modelleri bu yüzden çerçeveleri sırayla işleyen katmanlar kullanır ve sırayı vektöre katmayı öğrenir. Basit ortalama ise yalnızca "bu kayıtta genel olarak ne var?" sorusu için yeterlidir; örneğin bir ses efektinin yağmur mu, rüzgar mı olduğunu anlamak için.

::: warning Ortalama vektör sırayı unutur
Bir kaydın çerçeve vektörlerinin ortalamasını almak, ses düzeyi ve tını gibi genel özellikleri korur ama olayların sırasını siler. Sıranın önemli olduğu işlerde (konuşulan sözcükler, bir melodinin yönü) ortalamaya güvenmeyin; sırayı işleyen bir model ya da çerçeve düzeyinde karşılaştırma kullanın.
:::

## Öğrenilmiş ses gömme vektörleri

Gerçek sistemler bant enerjilerini elle toplamaz. Bir sinir ağı, binlerce saatlik sesten hangi kalıpların önemli olduğunu öğrenir ve yüzlerce boyutlu vektörler üretir. Hangi kalıpları öğreneceği, yine eğitim hedefine bağlıdır.

**Konuşmanın içeriği: wav2vec 2.0.** Baevski ve arkadaşları 2020'de, etiketsiz konuşma kayıtlarından öğrenen bir model yayımladı. Model, ses girdisinin bazı kısımlarını gizler ve gizlenen kısmı doğru seçmeye çalışır; bu, bir karşıtlık görevidir. Yazarlara göre 53 bin saatlik etiketsiz sesle ön eğitimden sonra, yalnızca on dakikalık yazıya dökülmüş konuşmayla ince ayar yapılan model, bir test kümesinde %4,8 sözcük hata oranına ulaştı. Bu tür modellerin vektörleri, **ne söylendiğini** iyi temsil eder ve konuşma tanıma gibi işler için kullanılır.

**Konuşanın kimliği: x-vector.** Konuşmacı tanımada amaç tam tersidir: ne söylendiğinden bağımsız olarak **kimin** konuştuğunu yakalamak. Snyder ve arkadaşlarının 2018'de ICASSP'te yayımladığı x-vector yaklaşımında bir sinir ağı, konuşmacıları birbirinden ayırt etmek için eğitilir. Ağ, değişken uzunluktaki bir konuşmayı sabit boyutlu bir vektöre çevirir: çerçeve düzeyindeki çıktıların ortalamasını ve standart sapmasını alan bir istatistik havuzlama katmanından sonra, 512 boyutlu bir katmanın çıktısı konuşmacının gömme vektörü olarak kullanılır. Yazarlar, eğitim verisine yapay gürültü ve yankı eklemenin sistemi belirgin biçimde iyileştirdiğini bildirdi.

**Sesin metinle anlatılabilen anlamı: CLAP.** Elizalde ve arkadaşlarının 2022'de yayımladığı CLAP (Contrastive Language-Audio Pretraining), CLIP'in görüntüler için yaptığını ses için yapar: bir ses kodlayıcısını ve bir metin kodlayıcısını 128 bin ses-metin çifti üzerinde birlikte eğitir. Böylece "köpek havlaması" metninin vektörü, köpek havlaması kayıtlarının vektörlerine yaklaşır ve metinle ses aramak mümkün olur. Ortak uzay fikri [Çok modlu gömme vektörleri](./multimodal-embeddings) konusunda anlatılıyor.

::: tip Akılda tutun
Ses gömme modelinin ne için eğitildiğine bakın: konuşma içeriği (wav2vec 2.0), konuşmacı kimliği (x-vector) ya da metinle anlatılabilen ses olayı (CLAP). Bir konuşmacı modeli, aynı cümleyi söyleyen iki farklı kişiyi uzak, farklı cümleler söyleyen aynı kişiyi yakın bulur.
:::

## Konuşmacı doğrulama

Konuşmacı doğrulama (**speaker verification**), "bu ses, iddia edilen kişiye mi ait?" sorusunu cevaplar. Akış iki adımlıdır:

1. **Kayıt.** Kişi birkaç cümle okur. Her kaydın vektörü çıkarılır ve bu vektörlerin ortalaması kişinin şablonu (**enrollment**) olarak saklanır.
2. **Doğrulama.** Yeni bir kayıt geldiğinde vektörü çıkarılır ve şablonla karşılaştırılır. Benzerlik bir eşiğin üstündeyse kabul, altındaysa ret.

<VecSpeakerVerificationDiagram />

Aşağıdaki kodda gerçek bir model yok. Her konuşmacı, rastgele seçilmiş 8 boyutlu bir "ses kimliği" vektörüyle temsil ediliyor ve her kayıt, bu vektöre biraz gürültü eklenerek üretiliyor. Gürültü, aynı kişinin her seferinde biraz farklı konuşmasını (yorgunluk, mikrofon, ortam) taklit ediyor. `random.Random(42)` sabit bir tohumla (**seed**) başlatılmış bir rastgele sayı üretecidir; kodu her çalıştırdığınızda aynı sayılar çıkar.

```python
import math
import random

rastgele = random.Random(42)
BOYUT = 8


def birim(v):
    uzunluk = math.sqrt(sum(x * x for x in v))
    return [x / uzunluk for x in v]


def kosinus(a, b):
    return sum(x * y for x, y in zip(birim(a), birim(b)))


konusmacilar = {ad: [rastgele.gauss(0, 1) for _ in range(BOYUT)] for ad in ["ayse", "mehmet", "zeynep"]}


def kayit(ad, gurultu=0.4):
    return [x + rastgele.gauss(0, gurultu) for x in konusmacilar[ad]]


def ortalama(vektorler):
    return [sum(sutun) / len(vektorler) for sutun in zip(*vektorler)]


ayse_sablonu = ortalama([kayit("ayse") for _ in range(3)])

denemeler = [("ayse", kayit("ayse")) for _ in range(5)]
denemeler += [("mehmet", kayit("mehmet")) for _ in range(5)]
denemeler += [("zeynep", kayit("zeynep")) for _ in range(5)]
puanlar = [(ad, kosinus(ayse_sablonu, v)) for ad, v in denemeler]

for ad, puan in puanlar[:2] + puanlar[5:7]:
    print(f"{ad:7} {puan:.2f}")
print()
for esik in [0.3, 0.6, 0.8, 0.9]:
    yanlis_kabul = sum(1 for ad, p in puanlar if ad != "ayse" and p >= esik)
    yanlis_ret = sum(1 for ad, p in puanlar if ad == "ayse" and p < esik)
    print(f"eşik {esik}: yanlış kabul {yanlis_kabul}/10, yanlış ret {yanlis_ret}/5")
```

```text
ayse    0.78
ayse    0.81
mehmet  0.47
mehmet  0.14

eşik 0.3: yanlış kabul 4/10, yanlış ret 0/5
eşik 0.6: yanlış kabul 0/10, yanlış ret 0/5
eşik 0.8: yanlış kabul 0/10, yanlış ret 2/5
eşik 0.9: yanlış kabul 0/10, yanlış ret 5/5
```

Ayşe'nin şablonu, üç kaydının ortalamasıdır. Ortalama almak her kayıttaki rastgele sapmaları kısmen götürür; bu yüzden şablon, tek bir kayıttan daha güvenilirdir. Sonra 15 deneme yapılıyor: 5'i Ayşe'den, 10'u başkalarından. İlk dört satır, Ayşe'nin kayıtlarının şablona 0,78–0,81, Mehmet'in kayıtlarının ise 0,14–0,47 benzerlikte olduğunu gösteriyor.

Asıl ders son dört satırda. İki tür hata vardır ve biri azalırken öbürü artar:

- **Yanlış kabul** (**false accept**): başka biri Ayşe olarak kabul edilir. Eşik 0,3'te 10 denemenin 4'ü içeri girdi.
- **Yanlış ret** (**false reject**): Ayşe'nin kendisi reddedilir. Eşik 0,9'da Ayşe'nin bütün denemeleri reddedildi.

Bu küçük örnekte 0,6 iki hatayı da sıfırladı, ama gerçek sistemlerde böyle temiz bir boşluk nadiren olur. Bir banka uygulaması yanlış kabulü çok pahalı bulur ve eşiği yükseltir; kullanıcılar arada bir cümleyi tekrar okumak zorunda kalır. Bir akıllı hoparlör ise yanlış reddi daha rahatsız edici bulur ve eşiği düşürür. Doğru eşik, iki hatanın sizin için ne kadar maliyetli olduğuna bağlıdır.

::: tip Akılda tutun
Doğrulama eşiği iki hata arasında bir takastır: eşiği yükseltmek yanlış kabulü azaltır ama yanlış reddi artırır. Eşiği, gerçek kayıtlardan oluşan bir test kümesinde iki hatayı birlikte ölçerek seçin.
:::

## Ses parmak izi: Shazam yaklaşımı

Bir kafede çalan şarkıyı tanıyan uygulamalar, gömme vektörlerinden farklı bir fikir kullanır: ses parmak izi (**audio fingerprint**). Amaç "buna benzeyen sesleri" değil, **tam olarak hangi kaydın** çaldığını bulmaktır.

Shazam'ın kullandığı yöntemi anlatan, Avery Wang'ın 2003 tarihli makalesi süreci şöyle özetler:

1. **Tepe noktaları.** Spektrogramda, çevresindeki bütün noktalardan daha güçlü olan noktalar seçilir. Bu tepelerin konumları (zaman ve frekans) gürültüye ve sıkıştırmaya karşı dayanıklıdır; arka plandaki konuşmalar çoğu tepeyi değiştirmez. Seçilen noktaların dağılımı bir yıldız haritasına benzediği için makale buna takımyıldız haritası (**constellation map**) der.
2. **Nokta çiftlerinden özetler.** Her tepe bir "çapa" seçilir ve kendisinden biraz sonraki tepelerle eşlenir. Her çift, iki frekans ve aradaki zaman farkıyla bir özete (**hash**) çevrilir. Bu özetler, tek tek noktalardan çok daha ayırt edicidir.
3. **Eşleştirme.** Telefonun kaydettiği birkaç saniyelik parçanın özetleri, veritabanındaki şarkıların özetleriyle karşılaştırılır. Doğru şarkıda çok sayıda özet eşleşir ve eşleşmelerin zaman farkı hep aynıdır; bu, parçanın şarkının hangi saniyesinden alındığını da verir.

<VecAudioFingerprintDiagram />

Parmak izi ile gömme vektörü arasındaki farkı bir örnekle düşünün. Aynı şarkının stüdyo kaydı ile bir konserde çalınmış hali, parmak izi açısından **farklı** kayıtlardır: tepe noktaları aynı yerlerde değildir. Bir gömme modeli ise ikisini aynı şarkı ya da en azından aynı tarz olarak birbirine yakın bulabilir. Parmak izi "bu kayıt hangisi?", gömme vektörü "bu sese ne benziyor?" sorusunu cevaplar.

::: warning Parmak izini benzerlik araması sanmak
Ses parmak izleri aynı kaydın gürültülü kopyalarını bulmak için tasarlanmıştır. Bir şarkının başka bir yorumunu, benzer tarzdaki şarkıları ya da aynı konuşmacının başka bir kaydını bulmazlar. Bu işler için öğrenilmiş gömme vektörlerine başvurun.
:::

## Tuzaklar ve güvenlik

::: warning Örnekleme hızını modelle eşleştirin
Ses modelleri belirli bir örnekleme hızıyla eğitilir. 44.100 Hz'lik bir kaydı, 16.000 Hz bekleyen bir modele dönüştürmeden verirseniz model sesi farklı bir hızda "duyar" ve vektörler bozulur. Kütüphaneler bunu her zaman uyarmaz. Kayıtları modelin beklediği örnekleme hızına yeniden örnekleyin.
:::

::: warning Kayıt koşulları vektörü etkiler
Aynı kişinin telefon hattından ve stüdyo mikrofonundan gelen kayıtları birbirinden uzak çıkabilir. Kayıt koşulu, kişiden daha güçlü bir sinyal olabilir. Şablonu farklı koşullardaki kayıtlardan oluşturun ve sistemi kullanıcıların gerçekte kullanacağı koşullarda test edin.
:::

::: danger Ses biyometrik bir veridir
Bir konuşmacı gömme vektörü, o kişiyi başka kayıtlarda tanımaya yarar. Bu vektörler kişisel veridir ve birçok ülkenin veri koruma mevzuatı bu tür biyometrik verileri ayrıca korur. Kayıt almadan önce açık bilgilendirme yapın, vektörleri şifreli saklayın ve kullanıcı silinmek istediğinde şablonu da silin.
:::

::: danger Ses doğrulaması tek başına güvenli değildir
Ses sentezi ve ses klonlama araçları, birkaç saniyelik bir kayıttan bir kişinin sesini taklit edebilir. Yalnızca ses benzerliğine dayanan bir doğrulama, kaydedilmiş ya da sentezlenmiş bir sesle kandırılabilir. Ses doğrulamasını yüksek riskli işlemlerde tek etken olarak kullanmayın; ikinci bir doğrulama adımı (tek kullanımlık kod, cihaz onayı) ekleyin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Ses gömme vektörü | audio embedding | Bir ses kaydını sabit uzunlukta özetleyen sayı listesi. |
| Örnek | sample | Ses sinyalinin bir andaki ölçülmüş değeri. |
| Örnekleme hızı | sample rate | Saniyedeki örnek sayısı; Hz ile yazılır. |
| Dalga biçimi | waveform | Örneklerin zaman sırasındaki dizisi. |
| Frekans | frequency | Bir dalganın saniyedeki salınım sayısı. |
| Çerçeve | frame | Spektrogram için ayrılan kısa ses parçası (20–30 ms). |
| Spektrogram | spectrogram | Zamana ve frekansa göre ses gücünü gösteren tablo. |
| Konuşmacı doğrulama | speaker verification | Bir sesin iddia edilen kişiye ait olup olmadığına karar vermek. |
| Şablon | enrollment | Bir kişinin kayıtlarından oluşturulan referans vektör. |
| Yanlış kabul / yanlış ret | false accept / false reject | Başkasını kabul etmek / asıl kişiyi reddetmek. |
| Ses parmak izi | audio fingerprint | Aynı kaydı gürültülü kopyalarda bulmaya yarayan özet. |
| Takımyıldız haritası | constellation map | Spektrogramdaki tepe noktalarının seyrek haritası. |

## Özet

::: tip Özet
- Ses bilgisayarda örnekler dizisidir. Ham dalga biçimi; hıza, ses düzeyine ve kaymaya duyarlı olduğu için doğrudan iyi bir vektör değildir.
- Spektrogram, sesi kısa çerçevelere bölüp her çerçevedeki frekans gücünü gösterir. Bant enerjilerini normalleştirmek ses düzeyi farkını siler.
- Çerçeve vektörlerinin ortalaması sırayı unutur: yükselen ve alçalan iki ses aynı ortalamayı verebilir.
- Öğrenilmiş modeller eğitim hedeflerine göre farklı şeyler yakalar: wav2vec 2.0 (2020) konuşma içeriğini, x-vector (2018) konuşmacıyı, CLAP (2022) metinle anlatılabilen ses olaylarını.
- Konuşmacı doğrulamada eşik, yanlış kabul ile yanlış ret arasında bir takastır ve ölçülerek seçilir.
- Ses parmak izi (Wang, 2003) spektrogram tepelerinden özetler üretir ve aynı kaydı bulur; benzer sesleri bulmaz.
- Ses vektörleri biyometrik veridir ve ses doğrulaması klonlanmış seslerle kandırılabilir.
:::

## Kaynaklar

- [Baevski ve arkadaşları (2020): wav2vec 2.0: A Framework for Self-Supervised Learning of Speech Representations (arXiv)](https://arxiv.org/abs/2006.11477)
- [Snyder ve arkadaşları (2018): X-Vectors: Robust DNN Embeddings for Speaker Recognition (ICASSP, PDF)](https://www.danielpovey.com/files/2018_icassp_xvectors.pdf)
- [Elizalde ve arkadaşları (2022): CLAP: Learning Audio Concepts From Natural Language Supervision (arXiv)](https://arxiv.org/abs/2206.04769)
- [Wang (2003): An Industrial-Strength Audio Search Algorithm (PDF)](https://www.ee.columbia.edu/~dpwe/papers/Wang03-shazam.pdf)
- [Wikipedia: Acoustic fingerprint](https://en.wikipedia.org/wiki/Acoustic_fingerprint)
