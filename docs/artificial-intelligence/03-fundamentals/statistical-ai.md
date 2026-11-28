---
title: İstatistiksel yapay zeka (Statistical AI)
description: Belirsizlik ve olasılık, saymayla olasılık tahmini, koşullu olasılık, Bayes teoremi ve taban oranı yanılgısı, Python ile naive Bayes spam filtresi, Laplace düzeltmesi ve logaritma, Bayes ağları, gizli Markov modelleri, istatistiksel makine çevirisi, makine öğrenmesiyle ilişkisi, güçlü ve zayıf yanlar ve sembolik ve bağlantıcı yaklaşımlarla ilişkisi.
---

# İstatistiksel yapay zeka (Statistical AI)

İstatistiksel yapay zeka, dünyayı kesin kurallarla değil **olasılıklarla** anlatan yaklaşımdır. "Bu e-posta spamdir" demek yerine "bu e-posta %97 olasılıkla spamdir" der. Bu olasılıkları da elle yazmaz, **veriden sayarak** bulur. 1980'lerin sonundan itibaren yapay zekanın ağırlık merkezi bu yaklaşıma kaydı ve bugünkü makine öğrenmesinin temeli burada atıldı. Bu sayfada olasılığın temel dilini, Bayes teoremini ve küçük bir spam filtresini Python ile adım adım kuracaksınız.

::: info Bu konuda
- Belirsizlik nedir, neden kesin kurallar yetmez?
- Olasılık ve koşullu olasılık; veriden sayarak olasılık bulmak
- Bayes teoremi ve taban oranı yanılgısı
- Python ile naive Bayes spam filtresi: sayma, Laplace düzeltmesi, logaritma
- Bayes ağları, gizli Markov modelleri ve istatistiksel makine çevirisi
- Makine öğrenmesiyle ilişkisi: eğitim, genelleme, aşırı uyum
- Güçlü ve zayıf yanlar
- Sembolik ve bağlantıcı yaklaşımlarla ilişkisi
:::

## Belirsizlik: kesin kurallar neden yetmez?

[Sembolik yapay zeka](./symbolic-ai) konusunda bilginin "EĞER … İSE …" kurallarıyla yazıldığını gördünüz. Bu kurallar kesindir: koşul sağlanırsa sonuç kesin olarak doğrudur. Gerçek dünya ise böyle çalışmaz. Bir doktorun aklından geçenleri düşünün:

> Hastanın ateşi ve öksürüğü var. Büyük olasılıkla grip. Ama zatürre de olabilir, birkaç gün izlemek gerek.

Bu cümlede kesin bir kural yok. "Ateş ve öksürük varsa griptir" kuralı çoğu zaman doğrudur, ama her zaman değil. İşte buna **belirsizlik** (**uncertainty**) denir. Belirsizliğin birkaç kaynağı vardır:

- **Eksik bilgi:** Doktor hastanın kanındaki bütün değerleri bilmez. Bir sürücüsüz araç, kamyonun arkasındaki yayayı göremez.
- **Gürültülü ölçüm:** Termometre yarım derece yanılabilir, kamera görüntüsü bulanık olabilir.
- **Kuralların istisnası:** "Kuşlar uçar" doğrudur, ama penguen uçmaz. Bütün istisnaları yazmak imkansızdır.
- **Doğal rastlantı:** Zar atıldığında hangi yüzün geleceğini kimse kesin bilemez.

İstatistiksel yaklaşımın cevabı şudur: Belirsizliği yok saymak yerine **ölçün**. Her ifadeye 0 ile 1 arasında bir sayı verin: 0 "kesinlikle yanlış", 1 "kesinlikle doğru", aradaki değerler ise "ne kadar inandığınız" demektir.

::: tip Akılda tutun
Kesin kurallar "doğru ya da yanlış" der. İstatistiksel yaklaşım "ne kadar olası?" diye sorar ve cevabı 0 ile 1 arasında bir sayı olarak verir.
:::

## Olasılığın temel dili

Bu sayfa boyunca kullanacağımız üç kavram var.

- **Olasılık** (**probability**): Bir olayın ne kadar beklendiğini gösteren, 0 ile 1 arasındaki bir sayıdır. `P(yağmur) = 0.4` yazımı "yağmur yağma olasılığı 0,4'tür" diye okunur. Yüzde olarak %40 demektir.
- **Koşullu olasılık** (**conditional probability**): Bir şeyi bildiğinizde başka bir şeyin olasılığıdır. `P(yağmur | bulutlu)` yazımındaki dikey çizgi "… bilindiğinde" diye okunur: "gök bulutluyken yağmur yağma olasılığı".
- **Veriden tahmin:** Olasılığı bilmiyorsanız, geçmişte olanları sayarak tahmin edebilirsiniz. 100 günün 40'ında yağmur yağdıysa, yağmur olasılığının yaklaşık 0,4 olduğunu söylersiniz.

Aşağıdaki kod on günlük küçük bir hava kaydından bu iki olasılığı sayarak hesaplıyor. Her gün bir demettir (**tuple**): ilk eleman gökyüzünün durumu, ikincisi o gün yağmur yağıp yağmadığı.

```python
gunler = [
    ("bulutlu", "yağmur"), ("bulutlu", "yağmur"), ("bulutlu", "kuru"),
    ("bulutlu", "yağmur"), ("açık", "kuru"), ("açık", "kuru"),
    ("açık", "kuru"), ("bulutlu", "kuru"), ("açık", "yağmur"),
    ("açık", "kuru"),
]

yagmurlu_gun = sum(1 for gok, hava in gunler if hava == "yağmur")
print(yagmurlu_gun / len(gunler))            # → 0.4

bulutlu_gunler = [hava for gok, hava in gunler if gok == "bulutlu"]
print(len(bulutlu_gunler))                   # → 5
print(bulutlu_gunler.count("yağmur") / len(bulutlu_gunler))   # → 0.6
```

Ne oldu? Önce on günün kaçında yağmur yağdığını saydık: 4 gün, yani `P(yağmur) = 0.4`. Sonra yalnızca bulutlu günleri ayırdık (5 gün) ve bunların kaçında yağmur yağdığına baktık: 3 gün, yani `P(yağmur | bulutlu) = 0.6`. "Bulutlu" bilgisi, yağmur olasılığını 0,4'ten 0,6'ya çıkardı. Koşullu olasılığın bütün işi budur: **yeni bir bilgi, inancınızı günceller**.

::: warning Az veriyle sayılan olasılık güvenilmezdir
On günlük kayıttan çıkan 0,6 değeri gerçek olasılığın yalnızca kaba bir tahminidir. Aynı yerde başka bir on gün sayılsa sonuç 0,4 ya da 0,8 çıkabilirdi. Örnek sayısı arttıkça tahmin gerçek değere yaklaşır. İstatistiksel bir sistemin bir olasılık söylediğinde, o sayının ne kadar veriye dayandığını her zaman sorun.
:::

::: tip Akılda tutun
Koşullu olasılık `P(A | B)`, B'yi bildiğinizde A'nın olasılığıdır. Veriden bulmak için yalnızca B'nin olduğu durumları ayırıp bunların kaçında A'nın da olduğunu sayarsınız.
:::

## Bayes teoremi: kanıtla inancı güncellemek

İstatistiksel yapay zekanın kalbinde tek bir formül durur. İngiliz rahip ve matematikçi Thomas Bayes'in ölümünden sonra, arkadaşı Richard Price'ın düzenlemesiyle 1763'te yayımlanan çalışmasına dayanır. Fransız matematikçi Pierre-Simon Laplace aynı fikri 1774'te, Bayes'in çalışmasından habersiz olarak geliştirdi ve genelleştirdi.

```text
P(H | K) = P(K | H) × P(H) / P(K)
```

Formüldeki harfler şunlardır: **H** bir hipotez (**hypothesis**), yani doğru olup olmadığını merak ettiğiniz şey ("hasta hastalığa sahip"). **K** ise elinizdeki kanıttır ("test pozitif çıktı").

| Parça | Adı | Anlamı |
| --- | --- | --- |
| `P(H)` | Önsel olasılık (**prior**) | Kanıtı görmeden önce hipoteze ne kadar inandığınız |
| `P(K ∣ H)` | Olabilirlik (**likelihood**) | Hipotez doğruysa bu kanıtı görme olasılığı |
| `P(K)` | Kanıtın olasılığı (**evidence**) | Bu kanıtı genel olarak görme olasılığı |
| `P(H ∣ K)` | Sonsal olasılık (**posterior**) | Kanıtı gördükten sonra hipoteze ne kadar inanmanız gerektiği |

Formül kabaca şunu söyler: **Yeni inancınız, eski inancınızın kanıtın ne kadar beklendiğiyle düzeltilmiş halidir.**

### Bir test örneği: taban oranı

Formülün neden önemli olduğunu en iyi bir örnek gösterir. Bir hastalık nüfusun %1'inde görülüyor. Bu hastalık için bir test var:

- Test, hastaların %90'ında pozitif sonuç verir (**duyarlılık**, **sensitivity**).
- Ama sağlıklı kişilerin de %5'inde yanlışlıkla pozitif sonuç verir (**yanlış alarm**, **false positive**).

Testiniz pozitif çıktı. Hasta olma olasılığınız nedir? Çoğu insanın sezgisi "%90 civarı" der. Bayes teoremi ise çok farklı bir cevap verir. Bunu en kolay görmenin yolu, olasılıklar yerine kişi sayılarıyla düşünmektir:

<AiBaseRateDiagram />

10.000 kişinin 100'ü hastadır; test bunların 90'ını yakalar. 9.900 sağlıklı kişinin ise %5'i, yani 495'i yanlışlıkla pozitif çıkar. Toplam 585 pozitif sonucun yalnızca 90'ı gerçekten hastadır: 90 / 585 ≈ 0,154. Pozitif sonuç alan birinin hasta olma olasılığı yalnızca **%15** civarındadır.

Aynı hesabı Bayes formülüyle yapan küçük bir fonksiyon yazalım. `kanit` değişkeni `P(K)`'dır: pozitif sonuç ya hastadan (`olabilirlik × onsel`) ya da sağlıklı birinden (`yanlis_alarm_orani × (1 - onsel)`) gelir.

```python
def bayes(onsel, olabilirlik, yanlis_alarm_orani):
    kanit = olabilirlik * onsel + yanlis_alarm_orani * (1 - onsel)   # P(pozitif)
    return olabilirlik * onsel / kanit                               # P(hasta | pozitif)

print(round(bayes(onsel=0.01, olabilirlik=0.90, yanlis_alarm_orani=0.05), 3))  # → 0.154
print(round(bayes(onsel=0.20, olabilirlik=0.90, yanlis_alarm_orani=0.05), 3))  # → 0.818
ilk_sonuc = bayes(0.01, 0.90, 0.05)
print(round(bayes(ilk_sonuc, 0.90, 0.05), 3))                                   # → 0.766
```

Üç satırın üç dersi var:

1. İlk satır, diyagramdaki sonucu verir: 0,154.
2. İkinci satırda aynı test, hastalığın %20 oranında görüldüğü bir grupta (örneğin belirtileri olan hastalarda) kullanılıyor. Sonuç 0,818'e çıkar. Test aynı test; değişen yalnızca **önsel olasılık**.
3. Üçüncü satırda, ilk testten sonra bulunan 0,154 yeni önsel olarak kullanılıyor ve ikinci bir test de pozitif çıkıyor. İnanç 0,766'ya yükselir. Bayes teoremi böyle çalışır: her yeni kanıt, bir önceki sonucu yeni başlangıç noktası yapar. (Bu hesap, iki testin sonuçlarının birbirinden bağımsız olduğunu varsayar.)

::: warning Taban oranı yanılgısı
"Test %90 doğru, öyleyse pozitif sonuç %90 hasta demektir" düşüncesi yaygın bir hatadır. Buna **taban oranı yanılgısı** (**base rate fallacy**) denir. Bir olay nadirse (taban oranı düşükse), iyi bir test bile çoğunlukla yanlış alarm verir. Bir yapay zeka sisteminin "doğruluğu" duyurulduğunda, ne kadar nadir bir şeyi aradığını da sorun. Sahtekarlık tespiti ya da nadir hastalık taraması gibi işlerde bu fark çok büyüktür.
:::

::: tip Akılda tutun
Bayes teoremi, eski inancı (önsel) yeni kanıtla birleştirip yeni inancı (sonsal) verir. Sonuç, kanıt kadar önsel olasılığa da bağlıdır.
:::

## Veriden öğrenmek: naive Bayes spam filtresi

Bayes teoremini bir yapay zeka uygulamasına dönüştürelim: gelen bir e-postanın spam olup olmadığına karar veren bir **sınıflandırıcı** (**classifier**). Sınıflandırıcı, bir girdiyi önceden belirlenmiş sınıflardan birine yerleştiren programdır; burada iki sınıf var: `spam` ve `normal`.

Sembolik bir yaklaşım burada kurallar yazardı: "İçinde 'bedava' geçiyorsa spamdir". Programcı ve yazar Paul Graham, Ağustos 2002'de yayımladığı "A Plan for Spam" yazısında tam olarak bunu denediğini anlatır: yaklaşık altı ay boyunca elle spam özellikleri yazmış, sonra istatistiksel yöntemin "kendisinden çok daha zeki" olduğunu görmüştür. E-postada Bayes yöntemiyle filtreleme fikri ondan önce de vardı (ilk akademik çalışma 1998'de yayımlandı), ama Graham'ın yazısı yöntemi çok yaygınlaştırdı.

### Adım 1: Saymak

İstatistiksel sınıflandırıcı kural yazmaz, **örneklerden sayar**. Elimizde etiketlenmiş altı e-posta var. Bu örneklere **eğitim verisi** (**training data**) denir. Aşağıdaki kod her sınıfta kaç e-posta olduğunu ve her kelimenin her sınıfta kaç kez geçtiğini sayıyor. `Counter`, Python'un standart kütüphanesindeki bir sayaç türüdür: verdiğiniz öğelerin kaçar kez geçtiğini tutar.

```python
from collections import Counter

egitim_verisi = [
    ("bedava hediye kazandınız hemen tıklayın", "spam"),
    ("bedava tatil kazandınız", "spam"),
    ("hemen tıklayın indirim bedava", "spam"),
    ("yarın toplantı saat onda", "normal"),
    ("toplantı notlarını gönderdim", "normal"),
    ("akşam yemeği yarın mı", "normal"),
]

eposta_sayilari = Counter()                                 # sınıf başına e-posta
kelime_sayilari = {"spam": Counter(), "normal": Counter()}  # sınıf başına kelime

for metin, sinif in egitim_verisi:
    eposta_sayilari[sinif] += 1
    kelime_sayilari[sinif].update(metin.split())            # metni kelimelere böl, say

sozluk = set(kelime_sayilari["spam"]) | set(kelime_sayilari["normal"])

print(eposta_sayilari)            # → Counter({'spam': 3, 'normal': 3})
print(kelime_sayilari["spam"].most_common(3))
# → [('bedava', 3), ('kazandınız', 2), ('hemen', 2)]
print(sum(kelime_sayilari["spam"].values()), sum(kelime_sayilari["normal"].values()))
# → 12 11
print(len(sozluk))                # → 16
```

Spam e-postalarda toplam 12 kelime var ve "bedava" bunların 3'ü. Normal e-postalarda 11 kelime var ve "bedava" hiç geçmiyor. İki sınıfta birlikte 16 farklı kelime var; buna **sözlük** (**vocabulary**) diyoruz. Bütün "öğrenme" bu sayılardan ibarettir.

### Adım 2: Puanlamak

Yeni bir e-posta geldiğinde her sınıf için bir puan hesaplanır. Bayes teoremine göre:

```text
puan(spam) = P(spam) × P(kelime1 | spam) × P(kelime2 | spam) × ...
```

Burada "naive" (saf) denen varsayım devreye girer: Sınıflandırıcı, bir e-postadaki kelimelerin **birbirinden bağımsız** olduğunu varsayar. "Hemen" kelimesinin "tıklayın" kelimesiyle sık birlikte geçtiğini hesaba katmaz; her kelimenin olasılığını ayrı ayrı çarpar. Varsayım gerçekçi değildir, ama hesabı çok basitleştirir ve pratikte şaşırtıcı derecede iyi sonuç verir.

Aşağıdaki kod, önceki bloğun devamıdır:

```python
import math

def kelime_olasiligi(kelime, sinif):
    pay = kelime_sayilari[sinif][kelime] + 1                     # +1: Laplace düzeltmesi
    payda = sum(kelime_sayilari[sinif].values()) + len(sozluk)
    return pay / payda

def puan(metin, sinif):
    toplam_eposta = sum(eposta_sayilari.values())
    log_puan = math.log(eposta_sayilari[sinif] / toplam_eposta)  # önsel: P(sınıf)
    for kelime in metin.split():
        log_puan += math.log(kelime_olasiligi(kelime, sinif))    # çarpmak yerine log topla
    return log_puan

def siniflandir(metin):
    puanlar = {sinif: puan(metin, sinif) for sinif in eposta_sayilari}
    return max(puanlar, key=puanlar.get), puanlar

print(round(kelime_olasiligi("bedava", "spam"), 3))    # → 0.143
print(round(kelime_olasiligi("bedava", "normal"), 3))  # → 0.037

for metin in ["bedava indirim", "yarın toplantı", "yarın bedava yemek"]:
    karar, puanlar = siniflandir(metin)
    print(metin, "->", karar, {s: round(p, 2) for s, p in puanlar.items()})
# → bedava indirim -> spam {'spam': -5.28, 'normal': -7.28}
# → yarın toplantı -> normal {'spam': -7.36, 'normal': -5.09}
# → yarın bedava yemek -> spam {'spam': -9.3, 'normal': -9.48}
```

Kodu parça parça okuyalım:

- `kelime_olasiligi("bedava", "spam")`: "bedava" spamde 3 kez geçti. Pay 3 + 1 = 4, payda 12 + 16 = 28; sonuç 4/28 ≈ 0,143. Normal sınıfta ise pay 0 + 1 = 1, payda 11 + 16 = 27; sonuç 1/27 ≈ 0,037. "Bedava" kelimesi spamde yaklaşık dört kat daha olası.
- `puan`: Önce sınıfın genel oranını (önsel olasılık: 3/6) alır, sonra her kelimenin olasılığını ekler. Çarpma yerine logaritmaların toplanmasının nedenini birazdan göreceksiniz. Logaritma 1'den küçük sayılar için negatif olduğundan puanlar negatiftir; **daha az negatif olan daha büyüktür**.
- `siniflandir`: İki sınıfın puanını hesaplar ve büyük olanı seçer.

<AiNaiveBayesDiagram />

Sonuçlara bakalım. "bedava indirim" açıkça spam (-5,28 > -7,28). "yarın toplantı" açıkça normal. Üçüncü e-posta ilginç: "yarın" normal bir kelime, "bedava" spam bir kelime, "yemek" ise eğitim verisinde hiç geçmedi (verideki kelime "yemeği"ydi). Puanlar birbirine çok yakın çıktı (-9,30 ile -9,48) ve sınıflandırıcı küçük bir farkla spam dedi. Altı e-postalık bir veriyle bu kadar yakın bir karara güvenmek doğru olmaz.

::: warning Görülmemiş kelime bütün hesabı sıfırlayabilir
`+ 1` satırını silerseniz ne olur? "bedava" normal e-postalarda hiç geçmediği için `P(bedava | normal) = 0` olur. Çarpımın içinde tek bir sıfır, bütün çarpımı sıfır yapar. İçinde "bedava" geçen her e-posta, diğer kelimeleri ne olursa olsun normal olamaz hale gelir. Logaritma sürümünde ise program doğrudan hata verir, çünkü sıfırın logaritması tanımsızdır: `math.log(0)` çağrısı `ValueError` fırlatır (Python 3.15'te mesaj `expected a positive input`, daha eski sürümlerde `math domain error`). Her sayıma 1 eklemek bu sorunu çözer, çünkü hiçbir olasılık tam sıfır olmaz. Bu yönteme **Laplace düzeltmesi** (**Laplace smoothing**) denir.
:::

### Neden logaritma?

Gerçek bir e-postada yüzlerce kelime vardır ve her kelimenin olasılığı küçük bir sayıdır. Bu kadar küçük sayıyı çarpmak, bilgisayarın gösterebileceği en küçük sayının altına iner:

```python
import math

carpim = 1.0
for _ in range(400):
    carpim *= 0.1          # 0.1'i 400 kez çarp
print(carpim)              # → 0.0

log_toplam = 0.0
for _ in range(400):
    log_toplam += math.log(0.1)
print(round(log_toplam, 2))  # → -921.03
```

Gerçek sonuç 10⁻⁴⁰⁰'dür, ama Python'un ondalıklı sayıları (**float**) yaklaşık 10⁻³²⁴'ten küçük değerleri gösteremez ve sonucu 0.0'a yuvarlar. Bu duruma **alttan taşma** (**underflow**) denir. Logaritmanın bir özelliği işi kurtarır: `log(a × b) = log(a) + log(b)`. Çarpmak yerine logaritmaları toplarsınız; -921 gibi bir sayı rahatça saklanır. Hangi sınıfın daha büyük olduğu da değişmez, çünkü logaritma sıralamayı korur.

::: tip Akılda tutun
Naive Bayes, her sınıf için "sınıfın oranı × her kelimenin o sınıftaki olasılığı" puanını hesaplar ve büyük olanı seçer. Sıfır olasılıkları önlemek için sayımlara 1 eklenir, küçük sayıların taşmaması için çarpım yerine logaritmalar toplanır.
:::

## İstatistiksel yapay zekanın büyük araçları

Naive Bayes, istatistiksel yaklaşımın en basit örneğidir. Aynı fikirle, yani "belirsizliği olasılıkla modelle, olasılıkları veriden tahmin et" fikriyle kurulmuş birkaç önemli araç daha vardır.

### Bayes ağları

Naive Bayes her kelimeyi bağımsız sayıyordu. Gerçekte birçok değişken birbirini etkiler. **Bayes ağı** (**Bayesian network**), değişkenleri düğümler, aralarındaki etkileri oklar olarak çizen bir graftır. Klasik örnek: Yağmur yağması çimlerin ıslak olmasına yol açar; bahçe fıskiyesinin açık olması da öyle. Yağmur yağıyorsa fıskiye genellikle açılmaz. Her düğümün yanında, ebeveynlerine bağlı olasılıkları veren küçük bir tablo durur. Çimleri ıslak gördüğünüzde ağ, "yağmur mu yağdı, fıskiye mi açıktı?" sorusuna olasılıkla cevap verir.

Bilgisayar bilimci Judea Pearl "Bayes ağı" terimini 1985'te ortaya attı ve 1988'de yayımlanan *Probabilistic Reasoning in Intelligent Systems* kitabıyla alanı kurdu. Pearl, olasılıksal ve nedensel akıl yürütme üzerine çalışmalarıyla 2011 Turing Ödülü'nü aldı. Bayes ağları ilginç bir köprüdür: değişkenleri ("yağmur", "fıskiye") okunabilir semboller olarak tutar, ama aralarındaki ilişkileri kesin kurallar yerine olasılıklarla yazar.

### Gizli Markov modelleri ve konuşma tanıma

Konuşma bir ses dalgasıdır; hangi kelimelerin söylendiği doğrudan görünmez, "gizlidir". **Gizli Markov modeli** (**hidden Markov model**, HMM), gözlenen işaretlerin (ses parçalarının) arkasındaki gizli durumları (sesleri, kelimeleri) olasılıkla tahmin eder. Leonard E. Baum ve arkadaşlarının 1960'ların ikinci yarısında geliştirdiği bu modeller, 1970'lerin ortasından itibaren konuşma tanımada kullanılmaya başlandı ve uzun yıllar bu alanın standart yöntemi oldu.

### İstatistiksel makine çevirisi

Çeviri de kurallarla denenmişti: dilbilgisi kuralları ve iki dilli sözlükler elle yazılıyordu. 1980'lerin sonunda IBM araştırmacıları başka bir yol izledi: Milyonlarca cümlelik iki dilli metinlerden, hangi kelimenin hangi kelimeyle ne sıklıkla karşılık bulduğunu saydılar. Çeviri, "bu Türkçe cümlenin en olası İngilizce karşılığı nedir?" sorusuna dönüştü ve yine Bayes teoremiyle kuruldu. **İstatistiksel makine çevirisi** (**statistical machine translation**) uzun yıllar en yaygın çeviri yöntemi oldu. Google Translate gibi büyük servisler 2016'da sinir ağı tabanlı çeviriye geçmeye başladı; bu geçiş [Bağlantıcı yapay zeka](./connectionist-ai) konusunun hikayesidir.

::: tip Akılda tutun
Bayes ağları değişkenler arasındaki olasılıksal ilişkileri, gizli Markov modelleri zaman içinde değişen gizli durumları, istatistiksel çeviri ise diller arasındaki karşılıkları modeller. Üçünün ortak fikri aynıdır: olasılıkları veriden tahmin et, en olası cevabı seç.
:::

## Makine öğrenmesiyle ilişkisi

Spam filtresinde bir şey dikkatinizi çekmiş olmalı: Hiçbir kural yazmadık; sistem davranışını örneklerden çıkardı. Buna **makine öğrenmesi** (**machine learning**) denir: bir programın, açıkça programlanmadan, veriden deneyim kazanarak bir işte daha iyi hale gelmesi. Örneklerden genel bir sonuca varmak, mantıkta **tümevarım** (**induction**) adını alır; bu akıl yürütme türü [Tümevarımlı akıl yürütme](./inductive-reasoning) konusunda anlatılır.

İstatistiksel yapay zeka ile makine öğrenmesi büyük ölçüde iç içedir. Makine öğrenmesinin üç temel kavramı burada da geçerlidir:

- **Eğitim** (**training**): Modelin sayılarının (bizim örneğimizde kelime sayımlarının) eğitim verisinden hesaplanması.
- **Genelleme** (**generalization**): Modelin, eğitimde hiç görmediği yeni örneklerde de doğru karar vermesi. Asıl amaç budur; eğitim verisini ezberlemek değil.
- **Test verisi** (**test data**): Modeli değerlendirmek için eğitimde kullanılmayan, ayrı tutulan örnekler. Modelin başarısı bu veride ölçülür.

::: warning Aşırı uyum: ezberleyen model
Bir model eğitim verisine çok fazla uyum sağlarsa, verideki rastlantısal ayrıntıları da "öğrenir". Örneğin eğitim verisindeki bütün spamler pazartesi gelmişse, model "pazartesi gelen e-posta spamdir" sonucuna varabilir. Bu model eğitim verisinde mükemmel, yeni verilerde kötü sonuç verir. Buna **aşırı uyum** (**overfitting**) denir. Başarıyı her zaman eğitimde kullanılmamış test verisinde ölçmek, bu sorunu fark etmenin temel yoludur.
:::

::: danger Veri önyargılıysa model de önyargılıdır
İstatistiksel bir model, verideki örüntüleri olduğu gibi öğrenir; adil olanla adaletsiz olanı ayırt edemez. Geçmişteki işe alım kararlarından öğrenen bir model, o kararlardaki ayrımcılığı da öğrenir ve yeni başvurulara uygular. Bu tür **önyargı** (**bias**) modelin içinde sayılara gömülü olduğu için fark edilmesi zordur. Konunun ayrıntısı [Yapay zeka etiği](./ethics) ve [Sorumlu yapay zeka](./responsible-ai) sayfalarındadır.
:::

## Güçlü ve zayıf yanları

| Güçlü yanlar | Zayıf yanlar |
| --- | --- |
| Belirsizliği açıkça ölçer; "ne kadar eminim?" sorusuna sayıyla cevap verir. | İyi tahmin için çok sayıda ve temsil gücü yüksek veri gerekir. |
| Kurallar elle yazılmaz, veriden öğrenilir; bilgi edinme darboğazını hafifletir. | Doğru modeli kurmak (hangi değişkenler, hangi bağımlılıklar) uzmanlık ister. |
| Yeni veri geldikçe sayımlar güncellenerek kolayca yeniden eğitilir. | Naive Bayes gibi basit modeller, değişkenler arasındaki ilişkileri yok sayar. |
| Matematiksel temeli sağlamdır; sonuçlar olasılık kurallarıyla denetlenebilir. | Görüntü ve ses gibi ham verilerde, doğru özellikleri insanın seçmesi gerekir. |
| Bayes ağları gibi modeller hala okunabilir ve açıklanabilir. | Veri önyargılıysa model de önyargılı olur. |

Tablonun son satırlarından birine dikkat edin: **özellikleri insanın seçmesi**. Spam filtresinde özellik olarak kelimeleri kullanmak kolaydı. Ama bir fotoğrafta kedi olup olmadığına karar verirken hangi özelliklere bakılmalıdır? Kulak şekli mi, bıyık mı, tüy dokusu mu? Bu özellikleri tarif etmek, kural yazmak kadar zordur. Bağlantıcı yaklaşım tam bu noktada devreye girer: özellikleri de veriden kendisi öğrenir.

::: tip Akılda tutun
İstatistiksel yaklaşım belirsizliği ölçer ve veriden öğrenir; ama iyi veriye ve iyi seçilmiş özelliklere bağımlıdır.
:::

## Diğer iki yaklaşımla ilişkisi

Bu sayfa, yapay zekanın üç büyük yaklaşımından ikincisini anlattı. İlki [Sembolik yapay zeka](./symbolic-ai), üçüncüsü [Bağlantıcı yapay zeka](./connectionist-ai) konusudur.

<AiThreeApproachesDiagram />

- **Sembolik yaklaşımla ilişkisi:** İki yaklaşım rakip değil, birbirinin tamamlayıcısıdır. Sembolik sistemlerin kesin "EĞER … İSE …" kuralları, istatistiksel yaklaşımda "EĞER … İSE büyük olasılıkla …" haline gelir. Bayes ağları, sembolleri korur ama aralarındaki bağları olasılıkla yazar. Uzman sistemlerin kesinlik katsayıları ise sembolik dünyanın belirsizliği kendi yöntemleriyle ele alma denemesiydi; bkz. [Uzman sistemler](./expert-systems). En büyük fark bilginin kaynağıdır: sembolik yaklaşımda uzmandan, istatistiksel yaklaşımda veriden gelir.
- **Bağlantıcı yaklaşımla ilişkisi:** Yapay sinir ağları da özünde istatistiksel modellerdir: veriden öğrenir ve çoğu zaman çıktı olarak olasılık verirler. Fark, modelin yapısındadır. Naive Bayes gibi klasik istatistiksel modellerde değişkenleri ve ilişkileri insan tasarlar; sinir ağları ise ham veriden kendi ara özelliklerini, katman katman öğrenir. Bu yüzden bugün "istatistiksel" ve "bağlantıcı" sözcükleri çoğu zaman aynı geniş ailenin, makine öğrenmesinin iki ucunu anlatır.

::: tip Akılda tutun
Sembolik yaklaşım bilgiyi uzmandan alır ve kesin kurallarla yazar. İstatistiksel yaklaşım bilgiyi veriden sayar ve olasılıkla yazar. Bağlantıcı yaklaşım ise özellikleri de dahil her şeyi veriden, ağırlıklar halinde öğrenir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Belirsizlik | Uncertainty | Bir şeyin doğru olup olmadığını kesin bilememe durumu. |
| Olasılık | Probability | Bir olayın ne kadar beklendiğini gösteren 0 ile 1 arası sayı. |
| Koşullu olasılık | Conditional probability | Bir şey bilindiğinde başka bir şeyin olasılığı: `P(A ∣ B)`. |
| Önsel olasılık | Prior | Kanıt görülmeden önceki inanç. |
| Olabilirlik | Likelihood | Hipotez doğruysa kanıtı görme olasılığı. |
| Sonsal olasılık | Posterior | Kanıt görüldükten sonraki güncellenmiş inanç. |
| Taban oranı yanılgısı | Base rate fallacy | Olayın ne kadar nadir olduğunu hesaba katmamak. |
| Sınıflandırıcı | Classifier | Girdiyi önceden belirlenmiş sınıflardan birine yerleştiren program. |
| Naive Bayes | Naive Bayes | Özellikleri birbirinden bağımsız sayan Bayes sınıflandırıcısı. |
| Laplace düzeltmesi | Laplace smoothing | Sıfır olasılıkları önlemek için her sayıma 1 eklemek. |
| Alttan taşma | Underflow | Çok küçük bir sayının bilgisayarda 0'a yuvarlanması. |
| Bayes ağı | Bayesian network | Değişkenler arasındaki olasılıksal etkileri gösteren yönlü graf. |
| Gizli Markov modeli | Hidden Markov model | Gözlemlerin arkasındaki gizli durum dizisini olasılıkla tahmin eden model. |
| Eğitim verisi | Training data | Modelin sayılarının hesaplandığı etiketli örnekler. |
| Genelleme | Generalization | Modelin görmediği yeni örneklerde de doğru çalışması. |
| Aşırı uyum | Overfitting | Modelin eğitim verisini ezberleyip yeni veride başarısız olması. |

## Özet

::: tip Özet
- İstatistiksel yapay zeka belirsizliği olasılıkla ölçer: her ifadeye 0 ile 1 arasında bir inanç derecesi verir.
- Olasılıklar veriden sayılarak tahmin edilir; koşullu olasılık, yeni bir bilginin inancı nasıl değiştirdiğini gösterir.
- Bayes teoremi, önsel inancı kanıtla birleştirip sonsal inancı verir. Nadir olaylarda iyi bir test bile çoğunlukla yanlış alarm verir (taban oranı).
- Naive Bayes sınıflandırıcısı, kelimeleri bağımsız sayarak her sınıf için puan hesaplar. Laplace düzeltmesi sıfır olasılıkları, logaritma ise alttan taşmayı önler.
- Bayes ağları, gizli Markov modelleri ve istatistiksel makine çevirisi bu yaklaşımın büyük araçlarıdır.
- İstatistiksel yaklaşım makine öğrenmesiyle iç içedir: eğitim, genelleme ve aşırı uyum kavramları burada doğar.
- Zayıf yanları veri ihtiyacı, model kurmanın zorluğu, özelliklerin elle seçilmesi ve verideki önyargının modele geçmesidir.
- Sembolik yaklaşımdan farkı bilginin veriden gelmesi, bağlantıcı yaklaşımdan farkı ise model yapısının ve özelliklerin insan tarafından tasarlanmasıdır.
:::

## Kaynaklar

- [Wikipedia: Bayes' theorem](https://en.wikipedia.org/wiki/Bayes%27_theorem)
- [Wikipedia: Naive Bayes classifier](https://en.wikipedia.org/wiki/Naive_Bayes_classifier)
- [Paul Graham: A Plan for Spam (2002)](https://www.paulgraham.com/spam.html)
- [Wikipedia: Bayesian network](https://en.wikipedia.org/wiki/Bayesian_network)
- [Wikipedia: Hidden Markov model](https://en.wikipedia.org/wiki/Hidden_Markov_model)
- [Wikipedia: Statistical machine translation](https://en.wikipedia.org/wiki/Statistical_machine_translation)
