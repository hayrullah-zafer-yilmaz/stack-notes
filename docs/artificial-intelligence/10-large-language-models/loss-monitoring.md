---
title: Kayıp izleme (Loss Monitoring)
description: Eğitim ve doğrulama kaybının nasıl izlendiğini ve eğrilerin nasıl okunduğunu anlatır; başlangıç kaybı ve perplexity, sağlıklı eğri, aşırı öğrenme, plato ve sıçrama, erken durdurma, hareketli ortalama ve Python ile basit bir sıçrama dedektörü, kayıp dışında izlenen ölçümler.
---

# Kayıp izleme (Loss Monitoring)

Bir LLM eğitimi haftalarca sürer ve bu sürenin büyük kısmında kimse modelin cevaplarını tek tek okumaz. Eğitimin iyi gidip gitmediğini gösteren ana gösterge, adım adım kaydedilen kayıp eğrisidir. Bu sayfada kaybın hangi sayılarla başladığını, eğitim ve doğrulama eğrilerinin nasıl okunduğunu ve gürültülü bir eğride gerçek bir sorunun Python ile nasıl yakalanabileceğini göreceksiniz.

::: info Bu konuda
- Kayıp neyi ölçer, eğitim hangi değerle başlar?
- Perplexity: kaybı sezgisel bir sayıya çevirmek
- Eğitim kaybı ve doğrulama kaybı
- Dört tipik eğri: sağlıklı, aşırı öğrenme, plato, sıçrama
- Erken durdurma ve en iyi noktayı seçmek
- Hareketli ortalama ve Python ile bir sıçrama dedektörü
- Kayıp dışında neler izlenir?
:::

## Kayıp neyi ölçer?

Bir LLM, her adımda metindeki bir sonraki token'ı tahmin eder ([Sonraki token tahmini](./next-token-prediction)). Token (Türkçesiyle belirteç), modelin metni böldüğü küçük parçalardır: bir kelime, bir kelimenin bir parçası ya da bir noktalama işareti olabilir. Model, sözlüğündeki (**vocabulary**) her token'a bir olasılık verir ([Token olasılığı](./token-probability)).

**Kayıp** (**loss**), doğru token'a verilen olasılığın negatif logaritmasıdır. Bu ölçüye **çapraz entropi** (**cross-entropy**) denir. Kabaca, modelin doğru cevabı gördüğünde ne kadar "şaşırdığını" ölçer:

- Doğru token'a 0,9 olasılık verdiyse kayıp −ln(0,9) ≈ 0,11'dir: model pek şaşırmamıştır.
- 0,01 olasılık verdiyse kayıp −ln(0,01) ≈ 4,6'dır: model çok şaşırmıştır.

Eğitimde bu değer, bir batch'teki (aynı anda işlenen örnek grubu) bütün token'ların ortalaması olarak raporlanır. Kayıp ve gradyan kavramları ilerideki bir bölümde ayrıntılı anlatılacak; burada kaybı "ortalama şaşkınlık" olarak düşünmeniz yeterli.

### Başlangıç kaybı

Eğitime başlarken model hiçbir şey bilmez ve bütün token'lara aşağı yukarı eşit olasılık verir. Sözlükte V token varsa, her birine 1/V olasılık düşer ve kayıp ln(V) olur. Bu, eğitimin ilk adımında görmeyi beklediğiniz değerdir:

```python
import math
print(round(math.log(32_000), 2))  # → 10.37
```

32 000 token'lık bir sözlükte başlangıç kaybı 10,37 civarındadır. İlk adımdaki kayıp bundan çok farklıysa (örneğin 50 ya da 0,5), bir şeyler yanlış kurulmuştur: başlangıç değerleri, kayıp hesabı ya da etiketler. Bu, eğitimin ilk dakikasında yapabileceğiniz ucuz bir sağlık kontrolüdür.

### Perplexity

Kayıp logaritmik bir sayı olduğu için sezgisel değildir. Onu tersine çevirip üssünü alınca **perplexity** (şaşkınlık derecesi) çıkar. Hugging Face belgeleri perplexity'yi, ortalama negatif log olabilirliğin üssü olarak tanımlar ve bunun çapraz entropinin üssüne eşit olduğunu belirtir:

```python
import math
print(round(math.exp(2.0), 2))  # → 7.39
print(round(math.exp(1.8), 2))  # → 6.05
```

Kayıp 2,0 ise perplexity yaklaşık 7,4'tür. Sezgisel anlamı şudur: model her adımda sanki 7,4 eşit olasılıklı seçenek arasında kararsız kalıyormuş gibi davranır. Kayıp 2,0'dan 1,8'e indiğinde perplexity 7,4'ten 6,05'e iner. Kayıptaki küçük görünen 0,2'lik fark, modelin kararsızlığında yaklaşık yüzde 18'lik bir azalma demektir.

::: warning Farklı modellerin kayıplarını doğrudan karşılaştırmayın
Kayıp ve perplexity, token başına hesaplanır. Bir model metni daha küçük parçalara bölüyorsa, her parçayı tahmin etmek daha kolaydır ve kayıp daha düşük çıkar. Hugging Face belgeleri de token'lara bölme yönteminin perplexity'yi doğrudan etkilediğini vurgular. Kayıp, aynı tokenizer ve aynı doğrulama verisiyle ölçülen eğitimleri karşılaştırmak için güvenilirdir; farklı model aileleri arasında değil.
:::

::: tip Akılda tutun
Kayıp, doğru token'a verilen olasılığın negatif logaritmasının ortalamasıdır. Eğitim ln(sözlük boyutu) civarında başlar; perplexity = e^kayıp.
:::

## Eğitim kaybı ve doğrulama kaybı

İki ayrı kayıp izlenir:

- **Eğitim kaybı** (**training loss**): Model o an hangi batch üzerinde eğitiliyorsa, onun üzerindeki kayıptır. Her adımda hesaplanır, çünkü gradyanı bulmak için zaten gereklidir.
- **Doğrulama kaybı** (**validation loss**): Eğitimde hiç kullanılmayan, kenara ayrılmış bir **doğrulama kümesi** (**validation set**) üzerindeki kayıptır. Hesaplamak ek iş gerektirdiği için her adımda değil, örneğin her birkaç yüz ya da bin adımda bir ölçülür.

Neden ikisi birden? Eğitim kaybı modelin gördüğü veriyi ne kadar iyi öğrendiğini, doğrulama kaybı ise öğrendiğini görmediği veriye ne kadar **genelleyebildiğini** (**generalization**) gösterir. Asıl istediğimiz ikincisidir. Bir öğrencinin çalıştığı soruları ezberlemesi ile sınavda yeni soruları çözebilmesi arasındaki fark gibidir. Doğrulama kümesinin nasıl ayrıldığı ve test kümesinden farkı [Model değerlendirme ve doğrulama](./model-evaluation) konusunda anlatılıyor.

Büyük ön eğitimde ([Ön eğitim](./pretraining)) veri çoğu zaman yalnızca bir kez görülür. Her batch model için yenidir, bu yüzden eğitim ve doğrulama kayıpları genellikle birbirine yakın gider. İnce ayar ([Denetimli ince ayar](./supervised-fine-tuning)) gibi küçük veriyle birkaç tur (**epoch**) yapılan eğitimlerde ise aradaki fark hızla açılabilir. Doğrulama eğrisi asıl o zaman hayat kurtarır.

Büyük ekipler tek bir doğrulama kümesiyle yetinmez. Kod, Wikipedia, kitaplar, farklı diller gibi her alan için ayrı doğrulama kümeleri tutarlar. Böylece ortalama kayıp inerken bir alanda gizlice kötüleşen performans da görülebilir.

::: tip Akılda tutun
Eğitim kaybı "gördüğünü ne kadar öğrendi", doğrulama kaybı "görmediğine ne kadar genelleyebiliyor" sorusunu cevaplar. Kararları doğrulama kaybına bakarak verin.
:::

## Dört tipik eğri

Kayıp eğrileri az sayıda tipik biçimde karşınıza çıkar. Aşağıdaki şekil bunları yan yana gösteriyor:

<LlmLossMonitoringCurvesDiagram />

### Sağlıklı eğitim

İki eğri birlikte iner. Başta hızlı, sonra yavaşlayarak. Doğrulama kaybı eğitim kaybının biraz üstünde kalabilir; bu normaldir. Uzun ön eğitimlerde kaybın yavaşlaması "durdu" anlamına gelmez. Llama 2 makalesi, modellerin 2 trilyon token'lık eğitimden sonra bile eğitim kaybında doymuşluk (**saturation**) belirtisi göstermediğini yazar. Kayıp yavaş da olsa inmeye devam ediyordu.

### Aşırı öğrenme

Eğitim kaybı inmeye devam eder ama doğrulama kaybı bir noktadan sonra yükselmeye başlar. İki eğri arasındaki aralık açılır. Buna **aşırı öğrenme** (**overfitting**) denir: model genel kalıpları değil, eğitim verisinin ayrıntılarını ve gürültüsünü ezberlemeye başlamıştır.

Bu durumun klasik çözümü **erken durdurma**dır (**early stopping**). Doğrulama kaybı en düşük olduğu noktadaki model saklanır ve doğrulama kaybı belli bir süre iyileşmezse eğitim durdurulur. "Belli bir süre" önemlidir, çünkü doğrulama kaybı dalgalanır ve tek bir kötü ölçüm her zaman gerçek bir kötüleşme değildir. Wikipedia'nın erken durdurma maddesi de doğrulama hatasının eğitim sırasında dalgalanıp birden fazla yerel en düşük nokta oluşturabileceğini hatırlatır.

Aşağıdaki kod, her 500 adımda bir ölçülmüş uydurma doğrulama kayıplarına **sabır** (**patience**) kuralıyla erken durdurma uyguluyor. Sabır 3 ise, üç ölçüm üst üste iyileşme olmazsa eğitim durur:

```python
dogrulama = {500: 3.10, 1000: 2.71, 1500: 2.52, 2000: 2.45, 2500: 2.43,
             3000: 2.44, 3500: 2.47, 4000: 2.52, 4500: 2.58}

def erken_durdur(dogrulama, sabir=3):
    en_iyi_adim, en_iyi = None, float("inf")
    kotulesme = 0
    for adim, kayip in dogrulama.items():
        if kayip < en_iyi:                      # yeni en iyi: kaydet, sayacı sıfırla
            en_iyi_adim, en_iyi, kotulesme = adim, kayip, 0
        else:
            kotulesme += 1                      # iyileşme yok
            if kotulesme == sabir:
                return en_iyi_adim, en_iyi, adim
    return en_iyi_adim, en_iyi, None

print(erken_durdur(dogrulama))  # → (2500, 2.43, 4000)
```

Doğrulama kaybı 2500. adımda 2,43 ile en düşük seviyesine iner. 3000, 3500 ve 4000. adımlarda iyileşme olmaz; sayaç 3'e ulaşınca fonksiyon 4000. adımda durmayı önerir. Ama saklanacak model 4000. adımın değil, 2500. adımın modelidir. Bu yüzden erken durdurma, düzenli alınan kontrol noktalarıyla birlikte çalışır ([Eğitim kontrol noktaları](./training-checkpoints)).

### Plato

İki eğri de uzun süre yatay kalır. Buna **plato** (**plateau**) denir. Olası nedenler:

- Öğrenme oranı çok düşük olabilir; adımlar o kadar küçüktür ki ilerleme görünmez.
- Öğrenme oranı çok yüksek olabilir; model vadinin iki yamacı arasında gidip gelir ve dibe inemez.
- Model, bu veriden öğrenebileceğini öğrenmiş olabilir; daha büyük bir model ya da daha fazla veri gerekir ([Ölçekleme yasaları](./scaling-laws)).
- Bir hata olabilir: öğrenme oranı planı yanlışlıkla sıfıra inmiş, parametrelerin bir kısmı yanlışlıkla dondurulmuş ya da veri hazırlanırken girdilerle hedefler arasındaki eşleşme bozulmuş olabilir.

Plato her zaman sorun değildir. OPT günlüğü, ilk denemelerden birinde kaybın yaklaşık 4750 ile 6700. güncellemeler arasında platoya girdiğini kaydeder. Platoyu yorumlamak için ona ne kadar süredir bakıldığına ve öğrenme oranı planının o an nerede olduğuna birlikte bakmak gerekir.

### Sıçrama

Eğitim kaybı birkaç adım içinde fırlar. Sıçramanın nedenleri ve önlemleri [Eğitim kararlılığı](./training-stability) konusunda anlatılıyor. İzleme açısından önemli olan, sıçramayı hızlı fark etmektir. Bu sayfanın geri kalanı bunu nasıl otomatikleştirebileceğinizi gösteriyor.

::: warning Çok iyi görünen eğri de bir uyarıdır
Kaybın beklenmedik biçimde çok hızlı düşmesi de incelenmelidir. Doğrulama kaybının eğitim kaybının biraz altında kalması tek başına sorun olmayabilir, ama doğrulama kaybı da birden çökerse dikkat edin. Doğrulama verisi eğitim verisine sızmış olabilir ya da eğitim verisinde aynı metin defalarca tekrar ediyor olabilir. Bu sorunlar [Veri kirlenmesi](./data-contamination) ve [Yinelenen verinin ayıklanması](./data-deduplication) konularında anlatılıyor.
:::

::: tip Akılda tutun
İki eğri birlikte iniyorsa sağlıklı; aralık açılıyorsa aşırı öğrenme; ikisi de yatay kalıyorsa plato; eğitim kaybı aniden fırlıyorsa sıçrama.
:::

## Gürültüyü bastırmak: hareketli ortalama

Ham eğitim kaybı gürültülüdür. Her batch farklı metinlerden oluşur ve bazı metinler doğal olarak daha zordur. Bu yüzden kayıp adımdan adıma inip çıkar. Eğilimi görmek için **hareketli ortalama** (**moving average**) kullanılır: her adımda son N adımın kaybının ortalaması alınır.

Hareketli ortalamanın bir bedeli vardır: gecikme. Ortalama, son N adımı eşit ağırlıkla hesaba kattığı için gerçek değişimin gerisinden gelir. Kayıp hızla inerken ortalama ondan yüksek, kayıp birden fırladığında ortalama ondan düşük kalır.

## Python ile bir sıçrama dedektörü

Aşağıdaki program üç şey yapıyor. Önce 200 adımlık uydurma bir kayıp serisi üretiyor: kayıp 10,4 civarında başlıyor, üstel olarak 2,2'ye doğru iniyor ve üzerine küçük bir rastgele gürültü ekleniyor. 140. adıma da bilerek bir sıçrama konuyor. Sonra 20 adımlık hareketli ortalamayı hesaplıyor. Son olarak bir sıçrama dedektörü çalıştırıyor. Rastgelelik `random.Random(42)` ile sabitlendiği için çıktı her çalıştırmada aynıdır:

```python
import math
import random
from collections import deque

rng = random.Random(42)

def sentetik_kayip(adim):
    temel = 2.2 + 8.2 * math.exp(-adim / 25)          # 10.4'ten 2.2'ye iniş
    gurultu = rng.gauss(0, 0.06)                       # batch'ten batch'e oynama
    sicrama = 1.6 * math.exp(-(adim - 140) / 3) if adim >= 140 else 0.0
    return temel + gurultu + sicrama

kayiplar = [sentetik_kayip(adim) for adim in range(200)]

def hareketli_ortalama(degerler, pencere=20):
    son = deque(maxlen=pencere)                        # en fazla 20 değer tutar
    sonuc = []
    for deger in degerler:
        son.append(deger)
        sonuc.append(sum(son) / len(son))
    return sonuc

def sicrama_bul(kayiplar, pencere=20, esik=4.0):
    son = deque(maxlen=pencere)
    uyarilar = []
    for adim, kayip in enumerate(kayiplar):
        if len(son) == pencere:
            ort = sum(son) / pencere
            sapma = math.sqrt(sum((x - ort) ** 2 for x in son) / pencere)
            if kayip > ort + esik * sapma:             # normalin çok üstünde mi?
                uyarilar.append((adim, kayip, ort, sapma))
                continue                               # sıçrayan değeri pencereye katma
        son.append(kayip)
    return uyarilar

ortalama = hareketli_ortalama(kayiplar)
for adim in [0, 50, 100, 139, 140, 199]:
    print(f"adım {adim:>3} | ham {kayiplar[adim]:5.2f} | ortalama {ortalama[adim]:5.2f}")

for adim, kayip, ort, sapma in sicrama_bul(kayiplar):
    print(f"uyarı: adım {adim}, kayıp {kayip:.2f}, ortalama {ort:.2f}, sapma {sapma:.3f}")
```

```text
adım   0 | ham 10.39 | ortalama 10.39
adım  50 | ham  3.28 | ortalama  3.85
adım 100 | ham  2.45 | ortalama  2.44
adım 139 | ham  2.20 | ortalama  2.26
adım 140 | ham  3.76 | ortalama  2.34
adım 199 | ham  2.20 | ortalama  2.21
uyarı: adım 140, kayıp 3.76, ortalama 2.26, sapma 0.062
uyarı: adım 141, kayıp 3.39, ortalama 2.26, sapma 0.062
uyarı: adım 142, kayıp 3.04, ortalama 2.26, sapma 0.062
uyarı: adım 143, kayıp 2.94, ortalama 2.26, sapma 0.062
uyarı: adım 144, kayıp 2.61, ortalama 2.26, sapma 0.062
uyarı: adım 145, kayıp 2.55, ortalama 2.26, sapma 0.062
```

Çıktıyı adım adım okuyalım:

- **0. adım:** Kayıp 10,39'dur. Bu, yukarıda hesapladığımız ln(32 000) ≈ 10,37 değerine yakındır; uydurma veri bilerek böyle kuruldu.
- **50. adım:** Ham kayıp 3,28 ama ortalama 3,85'tir. Kayıp hızla inerken ortalama, son 20 adımın daha yüksek değerlerini de taşıdığı için geride kalır. Gecikme budur.
- **100. adım:** Kayıp yataylaşmıştır; ham değer ile ortalama neredeyse aynıdır.
- **140. adım:** Ham kayıp 3,76'ya fırlar ama ortalama yalnızca 2,34'e çıkar. Ortalamaya bakan biri sıçramayı fark etmeyebilir. Ortalama gürültüyü bastırırken sıçramayı da bastırır.

Dedektör farklı çalışır. Her adımda son 20 kaydın ortalamasını ve **standart sapmasını** (**standard deviation**) hesaplar. Standart sapma, değerlerin ortalama etrafında ne kadar dağıldığının ölçüsüdür; burada yaklaşık 0,062'dir, yani gürültü küçüktür. Yeni kayıp, ortalamanın 4 standart sapma üstünü (2,26 + 4 × 0,062 ≈ 2,51) aşarsa uyarı verilir. 140. adımda 3,76 bu sınırın çok üstündedir.

İki tasarım kararına dikkat edin:

1. **Sıçrayan değerler pencereye katılmıyor.** `continue` satırı, uyarı veren kaybın `son` kuyruğuna eklenmesini engeller. Eklenseydi ortalama ve sapma şişer, sıçramanın geri kalanı "normal" görünmeye başlardı. Bu yüzden 140–145 arasındaki altı adımın hepsinde ortalama 2,26 olarak kalıyor.
2. **Erken adımlarda yanlış alarm yok.** Kayıp inerken her yeni değer ortalamanın altında kalır, bu yüzden dedektör susar. Dedektör yalnızca yukarı doğru sapmalara bakıyor.

Aşağıdaki şekil aynı veriyi çiziyor:

<LlmLossMonitoringMovingAverageDiagram />

::: warning Eşik seçimi bir ödünleşimdir
Eşik düşük olursa (örneğin 2 sapma) gürültüden doğan yanlış alarmlar artar ve ekip uyarıları ciddiye almamaya başlar. Eşik yüksek olursa küçük sıçramalar kaçar. Gerçek sistemlerde eşik, geçmiş eğitimlerin verisine bakılarak ayarlanır ve uyarı genellikle birkaç ardışık adım sınırı aşınca verilir.
:::

::: tip Akılda tutun
Hareketli ortalama eğilimi gösterir ama sıçramayı gizler. Sıçramayı yakalamak için ham değeri, yakın geçmişin ortalaması ve dağılımıyla karşılaştırın.
:::

## Kayıp dışında neler izlenir?

Kayıp tek başına yeterli değildir. Büyük eğitimlerde genellikle şu ölçümler de aynı panoda izlenir:

- **Gradyan normu.** Gradyanın toplam büyüklüğüdür ([Eğitim kararlılığı](./training-stability)). OLMo 2 raporu, ani sıçramaların kayıpta, daha da sık olarak gradyan normunda görüldüğünü yazar. Gradyan normu kayıptan daha hassas bir erken uyarı göstergesidir.
- **Öğrenme oranı.** Planın beklenen şekilde ilerleyip ilerlemediğini görmek için çizilir. Yanlış ayarlanmış bir plan, platonun ya da sıçramanın nedeni olabilir.
- **Kırpma sıklığı.** Gradyan kırpmanın ne sıklıkla devreye girdiği. Sürekli kırpma, bir şeylerin ters gittiğine işarettir.
- **Kayıp ölçeği.** FP16 ile eğitimde kullanılan kayıp ölçekleyicinin değeri ([Karma hassasiyetli eğitim](./mixed-precision-training)).
- **Hız.** Saniyede işlenen token sayısı. Ani bir düşüş, bozulan bir GPU'ya ya da ağ sorununa işaret edebilir ([Dağıtık eğitim](./distributed-training)).
- **Kıyaslama testleri.** Belirli aralıklarla kontrol noktaları üzerinde küçük test setleri çalıştırılır. Kayıp inse bile asıl istenen yeteneklerin gelişip gelişmediği böyle görülür ([Model değerlendirme ve doğrulama](./model-evaluation)).

::: warning Kaybı yalnızca ortalama olarak izlemeyin
Ortalama kayıp inerken bir veri kaynağındaki kayıp yükseliyor olabilir. Örneğin veri karışımı değiştiğinde kod kaybı iyileşirken Türkçe metin kaybı kötüleşebilir. Alan başına ayrı doğrulama kayıpları bu tür gizli kötüleşmeleri ortaya çıkarır.
:::

::: tip Akılda tutun
Kayıp eğrisi ana göstergedir ama tek gösterge değildir. Gradyan normu, öğrenme oranı, hız ve düzenli kıyaslama testleri birlikte izlenir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Kayıp | loss | Doğru token'a verilen olasılığın negatif logaritmasının ortalaması. |
| Çapraz entropi | cross-entropy | LLM'lerde kullanılan kayıp türü. |
| Perplexity | perplexity | Kaybın üssü; modelin kaç seçenek arasında kararsız kaldığına dair sezgisel ölçü. |
| Eğitim kaybı | training loss | Eğitilen batch üzerindeki kayıp. |
| Doğrulama kaybı | validation loss | Eğitimde kullanılmayan doğrulama kümesi üzerindeki kayıp. |
| Doğrulama kümesi | validation set | Eğitimden ayrı tutulan, düzenli ölçüm için kullanılan veri. |
| Genelleme | generalization | Görülmemiş veride de iyi sonuç verebilme. |
| Aşırı öğrenme | overfitting | Eğitim verisini ezberleyip görülmemiş veride kötüleşme. |
| Erken durdurma | early stopping | Doğrulama kaybı iyileşmeyi bırakınca eğitimi durdurup en iyi noktayı saklama. |
| Sabır | patience | Erken durdurmada iyileşme olmadan beklenen ölçüm sayısı. |
| Plato | plateau | Kaybın uzun süre yatay kalması. |
| Hareketli ortalama | moving average | Son N değerin ortalaması; gürültüyü bastırır, gecikme ekler. |
| Standart sapma | standard deviation | Değerlerin ortalama etrafındaki dağılımının ölçüsü. |
| Epoch | epoch | Eğitim verisinin tamamının bir kez görülmesi. |

## Özet

::: tip Özet
- Kayıp, doğru token'a verilen olasılığın negatif logaritmasıdır. Eğitim ln(sözlük boyutu) civarında başlar: 32 000 token için yaklaşık 10,37.
- Perplexity = e^kayıp. Kayıp 2,0 ise perplexity yaklaşık 7,4'tür. Farklı tokenizer'larla eğitilmiş modellerin kayıpları doğrudan karşılaştırılamaz.
- Eğitim kaybı öğrenmeyi, doğrulama kaybı genellemeyi gösterir; kararlar doğrulama kaybına bakılarak verilir.
- Dört tipik eğri: birlikte inen (sağlıklı), aralığı açılan (aşırı öğrenme), yatay kalan (plato), aniden fırlayan (sıçrama).
- Erken durdurma, doğrulama kaybı belli sayıda ölçüm boyunca iyileşmeyince durur ve en iyi noktadaki modeli saklar.
- Hareketli ortalama eğilimi gösterir ama gecikir ve sıçramaları bastırır. Sıçrama dedektörü ham değeri yakın geçmişin ortalaması ve sapmasıyla karşılaştırır.
- Gradyan normu, öğrenme oranı, kırpma sıklığı, hız ve düzenli kıyaslama testleri de izlenir.
:::

## Kaynaklar

- [Hugging Face belgeleri: Perplexity of fixed-length models](https://huggingface.co/docs/transformers/perplexity)
- [Wikipedia: Early stopping](https://en.wikipedia.org/wiki/Early_stopping)
- [Touvron vd., Llama 2: Open Foundation and Fine-Tuned Chat Models (arXiv, 2023)](https://arxiv.org/abs/2307.09288)
- [OLMo Team, 2 OLMo 2 Furious (arXiv, 2025)](https://arxiv.org/abs/2501.00656)
- [OPT-175B eğitim günlüğü, yüzde 10 notu (GitHub, metaseq)](https://github.com/facebookresearch/metaseq/blob/main/projects/OPT/chronicles/10_percent_update.md)
