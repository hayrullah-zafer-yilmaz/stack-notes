---
title: Bağlantıcı yapay zeka (Connectionist AI)
description: Biyolojik ve yapay nöron, ağırlık, sapma ve basamak fonksiyonu, Python ile VE işlemini öğrenen algılayıcı ve adım adım izlemesi, bilginin ağırlıklarda dağıtık saklanması, XOR sınırı ve Minsky-Papert eleştirisi, gizli katmanlar ve geri yayılım, derin öğrenme ve AlexNet, güçlü ve zayıf yanlar ve sembolik ve istatistiksel yaklaşımlarla ilişkisi.
---

# Bağlantıcı yapay zeka (Connectionist AI)

Bağlantıcı yapay zeka, zekayı beynin yapısından esinlenerek kurmaya çalışan yaklaşımdır. Bilgiyi kurallar ya da olasılık tabloları olarak yazmaz. Onun yerine birbirine bağlı çok sayıda basit birimden, yani **yapay sinir ağından** (**artificial neural network**) yararlanır. Ağın bildiği her şey, birimler arasındaki bağlantıların güçlerinde, **ağırlıklarda** saklanır. Bugünkü derin öğrenme ve büyük dil modelleri bu yaklaşımın ürünüdür. Bu sayfada tek bir yapay nöronun nasıl çalıştığını, VE işlemini kendi kendine nasıl öğrendiğini ve bu fikrin nasıl derin öğrenmeye dönüştüğünü göreceksiniz.

::: info Bu konuda
- Biyolojik nöron ve yapay nöron
- Ağırlık, sapma ve basamak fonksiyonu; Python ile elle ayarlanmış bir nöron
- Algılayıcı: VE işlemini örneklerden öğrenen nöron ve adım adım izlemesi
- Bilginin ağırlıklarda dağıtık olarak saklanması
- Tek nöronun sınırı: YA DA HARİÇ (XOR) ve 1969 eleştirisi
- Gizli katmanlar, geri yayılım ve 1980'lerdeki dönüş
- Derin öğrenme, AlexNet ve bugünkü durum
- Güçlü ve zayıf yanlar
- Sembolik ve istatistiksel yaklaşımlarla ilişkisi
:::

## Beyinden esinlenmek

İnsan beyninde yaklaşık 86 milyar sinir hücresi, yani **nöron** (**neuron**) bulunur. Bir nöronun işi, kabaca şöyle özetlenebilir:

1. Diğer nöronlardan sinyaller alır.
2. Bu sinyallerin bazıları güçlü, bazıları zayıftır; bazıları nöronu uyarır, bazıları baskılar. Nöronlar arasındaki bağlantı noktalarına **sinaps** (**synapse**) denir ve her sinapsın gücü farklıdır.
3. Gelen sinyallerin toplamı belirli bir eşiği aşarsa nöron "ateşlenir" ve kendi sinyalini sonraki nöronlara gönderir.

Öğrenme, büyük ölçüde sinapsların güçlenmesi ya da zayıflamasıyla olur. Psikolog Donald Hebb 1949'da yayımlanan *The Organization of Behavior* kitabında bu fikri şöyle özetledi: Birlikte etkinleşen nöronlar arasındaki bağlantı güçlenir.

Bağlantıcı yapay zekanın temel fikri buradan doğar: Zeka, tek tek akıllı parçalardan değil, **çok sayıda basit birimin bağlantılarından** ortaya çıkar. "Bağlantıcılık" (**connectionism**) adı da bu yüzdendir. Bilgi, sembollerde değil bağlantıların gücündedir.

::: warning Yapay sinir ağı, beynin kopyası değildir
"Sinir ağı" adı yanıltıcı olabilir. Yapay nöron, biyolojik nöronun çok kaba bir matematiksel benzetmesidir: yalnızca sayıları toplayıp bir eşiğe bakar. Gerçek nöronların kimyası, zamanlaması ve yapısı çok daha karmaşıktır. Yapay sinir ağları beyinden esinlenmiştir, ama beynin nasıl çalıştığını taklit ettikleri ya da açıkladıkları söylenemez.
:::

## Bir yapay nöron

Matematiksel bir nöron fikri, 1943'te Warren McCulloch ve Walter Pitts'in yayımladığı bir makaleye dayanır. Bugün kullanılan basit yapay nöron dört parçadan oluşur:

- **Girdiler** (**inputs**): Nörona gelen sayılardır, `x₁`, `x₂` diye yazılır. Bu sayfadaki örneklerde girdiler yalnızca 0 ya da 1'dir.
- **Ağırlıklar** (**weights**): Her girdinin ne kadar önemli olduğunu gösteren sayılardır, `w₁`, `w₂` diye yazılır. Sinapsın gücüne karşılık gelir. Büyük bir ağırlık o girdiyi önemli yapar; negatif bir ağırlık ise girdiyi baskılayıcı yapar.
- **Sapma** (**bias**): Ağırlıklı toplama eklenen sabit bir sayıdır, `b` diye yazılır. Nöronun ne kadar kolay ateşleneceğini ayarlar; eşiğin eksi işaretlisi gibi düşünebilirsiniz. (Bu "bias", toplumsal önyargı anlamındaki "bias" ile aynı şey değildir; yalnızca aynı İngilizce sözcük kullanılır.)
- **Etkinleştirme fonksiyonu** (**activation function**): Toplamı nöronun çıktısına çeviren fonksiyondur. En basiti **basamak fonksiyonudur** (**step function**): toplam sıfırdan büyükse 1, değilse 0 verir.

Nöronun hesabı tek bir satırdır:

```text
çıktı = 1   eğer  x₁·w₁ + x₂·w₂ + b > 0
çıktı = 0   değilse
```

<AiPerceptronDiagram />

### Elle ayarlanmış bir nöron

Aşağıdaki kod bir nöronu Python ile yazıyor ve ağırlıkları elle seçiyor: iki ağırlık da 1, sapma -1,5. Bu ayarla nöronun VE (**AND**) işlemi yapmasını bekliyoruz: yalnızca iki girdi de 1 olduğunda çıktı 1 olmalı.

```python
def noron(girdiler, agirliklar, sapma):
    toplam = 0
    for x, w in zip(girdiler, agirliklar):   # her girdiyi kendi ağırlığıyla eşle
        toplam += x * w                      # ağırlıklı toplam
    toplam += sapma
    return 1 if toplam > 0 else 0            # basamak fonksiyonu

for girdi in [(0, 0), (0, 1), (1, 0), (1, 1)]:
    print(girdi, "->", noron(girdi, agirliklar=[1, 1], sapma=-1.5))
# → (0, 0) -> 0
# → (0, 1) -> 0
# → (1, 0) -> 0
# → (1, 1) -> 1
```

`zip` fonksiyonu iki listeyi eleman eleman eşler: ilk girdi ilk ağırlıkla, ikinci girdi ikinci ağırlıkla. Hesabı tek tek yapalım. (0, 0) için toplam 0 + 0 - 1,5 = -1,5; sıfırdan küçük, çıktı 0. (0, 1) ve (1, 0) için toplam 1 - 1,5 = -0,5; yine 0. (1, 1) için toplam 2 - 1,5 = 0,5; sıfırdan büyük, çıktı 1. Nöron tam istediğimiz gibi VE işlemi yapıyor.

Sapmayı -0,5 yaparsanız aynı nöron VEYA (**OR**) işlemi yapar: girdilerden biri bile 1 ise toplam 0,5 olur ve nöron ateşlenir. **Aynı yapı, farklı sayılarla farklı bir iş yapar.** Bağlantıcı yaklaşımın bütün sırrı bu sayılardadır.

::: tip Akılda tutun
Yapay nöron, girdileri ağırlıklarıyla çarpıp toplar, sapmayı ekler ve sonucu bir etkinleştirme fonksiyonundan geçirir. Nöronun ne yaptığını yapısı değil, ağırlıkları ve sapması belirler.
:::

## Öğrenen nöron: algılayıcı

Yukarıdaki örnekte doğru sayıları biz bulduk. Asıl soru şudur: Nöron doğru sayıları **kendisi** bulabilir mi?

Psikolog Frank Rosenblatt, Cornell Havacılık Laboratuvarı'nda (**Cornell Aeronautical Laboratory**) bu soruya cevap veren bir model geliştirdi. Modeli 1957'de bir IBM 704 bilgisayarında denedi ve 1958'de yayımladı. Modelin adı **algılayıcıydı** (**perceptron**). ABD Deniz Araştırmaları Ofisi'nin desteğiyle yapılan Mark I Perceptron makinesi, 1960'ta halka tanıtıldı.

Algılayıcının öğrenme kuralı çok basittir. Bir örneği gösterirsiniz; nöron bir tahmin yapar. Tahmin doğruysa hiçbir şey değişmez. Yanlışsa ağırlıklar, hatayı azaltacak yönde biraz kaydırılır:

```text
hata = beklenen - tahmin            (0, +1 ya da -1)
w    = w + öğrenme_hızı × hata × x
b    = b + öğrenme_hızı × hata
```

**Öğrenme hızı** (**learning rate**), her düzeltmenin ne kadar büyük olacağını belirleyen sayıdır. Örneğimizde sayıları tam sayı tutmak için onu 1 alacağız ve formülden düşeceğiz. Kuralın mantığı şudur: Nöron 1 demesi gerekirken 0 dediyse (hata +1), o anda etkin olan girdilerin ağırlıkları artırılır. 0 demesi gerekirken 1 dediyse (hata -1), azaltılır. Girdisi 0 olan bağlantılar suçlu sayılmaz; `hata × 0` sıfır olduğu için onların ağırlığı değişmez.

### VE işlemini örneklerden öğrenmek

Aşağıdaki kod ağırlıkları ve sapmayı sıfırdan başlatıyor ve VE işleminin dört örneğini tekrar tekrar gösteriyor. Örneklerin hepsinin bir kez gösterilmesine **tur** (**epoch**) denir. Bir turda hiç hata yapılmazsa öğrenme biter.

```python
def tahmin(girdi, agirliklar, sapma):
    toplam = sum(x * w for x, w in zip(girdi, agirliklar)) + sapma
    return 1 if toplam > 0 else 0

def egit(ornekler, en_fazla_tur=20):
    agirliklar = [0, 0]
    sapma = 0
    for tur in range(1, en_fazla_tur + 1):
        hata_sayisi = 0
        for girdi, beklenen in ornekler:
            hata = beklenen - tahmin(girdi, agirliklar, sapma)   # 0, +1 ya da -1
            if hata != 0:
                hata_sayisi += 1
                for i in range(len(agirliklar)):
                    agirliklar[i] += hata * girdi[i]   # yalnızca etkin girdilerin ağırlığı değişir
                sapma += hata
        print(f"tur {tur}: {hata_sayisi} hata, w={agirliklar}, b={sapma}")
        if hata_sayisi == 0:
            break
    return agirliklar, sapma

ve_ornekleri = [((0, 0), 0), ((0, 1), 0), ((1, 0), 0), ((1, 1), 1)]
agirliklar, sapma = egit(ve_ornekleri)
for girdi, beklenen in ve_ornekleri:
    print(girdi, "->", tahmin(girdi, agirliklar, sapma), "beklenen:", beklenen)
# → tur 1: 1 hata, w=[1, 1], b=1
# → tur 2: 3 hata, w=[2, 1], b=0
# → tur 3: 3 hata, w=[2, 1], b=-1
# → tur 4: 2 hata, w=[2, 2], b=-1
# → tur 5: 1 hata, w=[2, 1], b=-2
# → tur 6: 0 hata, w=[2, 1], b=-2
# → (0, 0) -> 0 beklenen: 0
# → (0, 1) -> 0 beklenen: 0
# → (1, 0) -> 0 beklenen: 0
# → (1, 1) -> 1 beklenen: 1
```

Algılayıcı altıncı turda hatasız hale geldi ve VE işlemini öğrendi. Bulduğu ağırlıklar bizim elle seçtiklerimizden farklı: `w = [2, 1]`, `b = -2`. Yine de işi doğru yapıyor: (1, 1) için toplam 2 + 1 - 2 = 1 > 0; (1, 0) için 2 - 2 = 0, sıfırdan büyük olmadığı için çıktı 0.

İlk iki turu adım adım izleyelim. Tablodaki "toplam" sütunu, o anki ağırlıklarla hesaplanan `x₁·w₁ + x₂·w₂ + b` değeridir.

| Tur | Girdi | Toplam | Tahmin | Beklenen | Hata | Yeni `w` | Yeni `b` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | (0, 0) | 0 | 0 | 0 | 0 | [0, 0] | 0 |
| 1 | (0, 1) | 0 | 0 | 0 | 0 | [0, 0] | 0 |
| 1 | (1, 0) | 0 | 0 | 0 | 0 | [0, 0] | 0 |
| 1 | (1, 1) | 0 | 0 | 1 | +1 | [1, 1] | 1 |
| 2 | (0, 0) | 1 | 1 | 0 | -1 | [1, 1] | 0 |
| 2 | (0, 1) | 1 | 1 | 0 | -1 | [1, 0] | -1 |
| 2 | (1, 0) | 0 | 0 | 0 | 0 | [1, 0] | -1 |
| 2 | (1, 1) | 0 | 0 | 1 | +1 | [2, 1] | 0 |

Birinci turda başta her şey sıfır olduğu için toplam hep 0 çıktı ve nöron hep 0 dedi. Yalnızca (1, 1) örneğinde bu yanlıştı; iki ağırlık ve sapma birer arttı. İkinci turda bu sefer nöron fazla "hevesli" oldu: (0, 0) ve (0, 1) için de 1 dedi. Her yanlışta sapma azaldı ve (0, 1) hatasında yalnızca ikinci ağırlık düştü, çünkü o anda etkin olan girdi oydu. Ağırlıklar böyle ileri geri kayarak doğru değerlere oturdu.

Matematikçi Albert Novikoff 1962'de bu kuralın önemli bir özelliğini kanıtladı: Örnekler tek bir doğruyla ikiye ayrılabiliyorsa (birazdan bunun ne demek olduğunu göreceksiniz), algılayıcı sonlu sayıda düzeltmeden sonra mutlaka hatasız bir ağırlık takımı bulur.

::: tip Akılda tutun
Algılayıcı her yanlış tahminde, o anda etkin olan girdilerin ağırlıklarını hatayı azaltacak yönde kaydırır. Kural yazılmaz; doğru davranış, örnekler tekrar tekrar gösterilerek ağırlıklara yerleşir.
:::

## Bilgi nerede saklanıyor?

Eğitim bittiğinde algılayıcının "VE işlemi" hakkında bildiği her şey üç sayıdır: `[2, 1]` ve `-2`. Bu sayılara bakarak "iki girdi de 1 olmalı" kuralını okumak kolay değildir. Üstelik ağırlıklar simetrik bile değil; algılayıcı aynı işi `[1, 1]` ve `-1.5` ile de yapabilirdi. Hangi sayılara varılacağı, örneklerin gösterilme sırasına ve başlangıç değerlerine bağlıdır.

Bu, bağlantıcı yaklaşımı sembolik yaklaşımdan ayıran en önemli özelliktir:

- [Sembolik yapay zekada](./symbolic-ai) bilgi, `EĞER x₁ VE x₂ İSE 1` gibi okunabilir bir kuraldır. Kural tek bir yerdedir; onu bulup değiştirebilirsiniz.
- Bağlantıcı yapay zekada bilgi, bütün ağırlıklara yayılmıştır. Hiçbir ağırlık tek başına "VE"yi temsil etmez; davranış, sayıların birlikte çalışmasından doğar. Buna **dağıtık temsil** (**distributed representation**) denir.

Bilişsel bilimci Paul Smolensky 1988'de bu tür temsillere **sembol altı** (**subsymbolic**) adını verdi: Ağ, sembollerin altındaki bir düzeyde, sayılarla çalışır. Gerçek bir ağda milyonlarca, hatta milyarlarca ağırlık bulunur. Bir ağın "neden" bir karar verdiğini anlamanın bu kadar zor olmasının nedeni budur.

::: tip Akılda tutun
Bağlantıcı bir ağın bilgisi tek bir kuralda değil, bütün ağırlıklara dağılmış sayılardadır. Ağ işi doğru yapabilir, ama nasıl yaptığını okumak zordur.
:::

## Tek nöronun sınırı: YA DA HARİÇ

Şimdi aynı algılayıcıya başka bir işlem öğretmeyi deneyelim: **YA DA HARİÇ** (**exclusive or**, kısaca **XOR**). Bu işlemde çıktı, girdilerden **yalnızca biri** 1 olduğunda 1'dir; ikisi birden 1 ise 0'dır. Aşağıdaki satırlar önceki bloğun devamıdır ve aynı `egit` fonksiyonunu kullanır:

```python
ya_da_haric_ornekleri = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 0)]
agirliklar, sapma = egit(ya_da_haric_ornekleri, en_fazla_tur=6)
# → tur 1: 2 hata, w=[-1, 0], b=0
# → tur 2: 3 hata, w=[-1, 0], b=1
# → tur 3: 4 hata, w=[-1, 0], b=1
# → tur 4: 4 hata, w=[-1, 0], b=1
# → tur 5: 4 hata, w=[-1, 0], b=1
# → tur 6: 4 hata, w=[-1, 0], b=1
```

Algılayıcı öğrenemedi. Üçüncü turdan sonra her turda dört örneğin dördünde de yanılıyor; her düzeltme bir önceki düzeltmeyi bozuyor ve ağırlıklar bir döngüde dönüp duruyor. `en_fazla_tur` değerini 1000 yapsanız da sonuç değişmez.

Nedeni geometriktir. Tek bir nöron, girdi uzayını **tek bir doğruyla** ikiye böler: doğrunun bir yanı 1, öbür yanı 0. Dört örneği bir düzlemde nokta olarak çizelim:

<AiLinearSeparabilityDiagram />

VE işleminde 1 olan tek nokta (1, 1) köşesindedir; onu diğerlerinden bir doğruyla ayırmak kolaydır. YA DA HARİÇ'te ise 1 olan noktalar çapraz köşelerdedir. Hangi doğruyu çizerseniz çizin, iki dolu noktayı iki boş noktadan ayıramazsınız. Tek bir doğruyla ayrılabilen örneklere **doğrusal olarak ayrılabilir** (**linearly separable**) denir. Novikoff'un kanıtı yalnızca bu tür problemler için geçerlidir; YA DA HARİÇ doğrusal olarak ayrılamaz.

Marvin Minsky ve Seymour Papert 1969'da yayımladıkları *Perceptrons* kitabında, tek katmanlı algılayıcıların bu tür sınırlarını matematiksel olarak inceledi. Kitap, sinir ağı araştırmalarına olan ilginin ve desteğin yaklaşık on yıl boyunca azalmasına katkıda bulundu. Bu durgunluk dönemine bazen "sinir ağı kışı" denir; bu yıllarda yapay zekada ağırlık [sembolik yöntemlere](./symbolic-ai) kaydı.

::: warning "Sinir ağları XOR'u öğrenemez" demek yanlıştır
*Perceptrons* kitabının sınırları **tek katmanlı** ve kısıtlı algılayıcılar için gösterdiği sık unutulur. Birden fazla katmanı olan ağlar YA DA HARİÇ'i kolayca hesaplayabilir; bunu birazdan göreceksiniz. O yıllardaki asıl eksik, çok katmanlı ağların ağırlıklarını **öğretmenin** iyi bir yolunun bilinmemesiydi.
:::

::: tip Akılda tutun
Tek bir nöron yalnızca tek bir doğruyla ayrılabilen problemleri çözebilir. YA DA HARİÇ gibi problemler için birden fazla nörona, yani katmanlara ihtiyaç vardır.
:::

## Katmanlar: gizli nöronlar

YA DA HARİÇ'i iki adımda düşünebilirsiniz: "Girdilerden **en az biri** 1 mi?" ve "Girdilerin **ikisi birden** 1 **değil** mi?" İki soruya da evet cevabı veriliyorsa çıktı 1'dir. Her soru tek bir nöronun çözebileceği, doğrusal olarak ayrılabilir bir problemdir. Aşağıdaki kod üç nöronu iki katman halinde bağlıyor. Ağırlıklar yine elle seçildi:

```python
def noron(girdi, agirliklar, sapma):
    toplam = sum(x * w for x, w in zip(girdi, agirliklar)) + sapma
    return 1 if toplam > 0 else 0

def ya_da_haric_agi(girdi):
    veya = noron(girdi, [1, 1], -0.5)          # gizli nöron 1: en az biri 1 mi?
    ve_degil = noron(girdi, [-1, -1], 1.5)     # gizli nöron 2: ikisi birden 1 değil mi?
    return noron((veya, ve_degil), [1, 1], -1.5)   # çıktı nöronu: ikisi de doğru mu?

for girdi in [(0, 0), (0, 1), (1, 0), (1, 1)]:
    print(girdi, "->", ya_da_haric_agi(girdi))
# → (0, 0) -> 0
# → (0, 1) -> 1
# → (1, 0) -> 1
# → (1, 1) -> 0
```

İlk iki nöron girdilere bakar; çıktıları doğrudan görünmez, yalnızca üçüncü nörona girdi olur. Dışarıdan görünmeyen bu ara nöronlara **gizli katman** (**hidden layer**) denir. Çıktı nöronu, VE işleminde kullandığımız ayarla iki gizli nöronun da 1 olup olmadığına bakar. Diyagramdaki iki kesikli doğru, iki gizli nöronun çizdiği sınırlardır. Gizli katman, girdiyi tek bir nöronun çözebileceği yeni bir biçime dönüştürmüştür.

### Geri yayılım: katmanları eğitmek

Burada ağırlıkları yine biz seçtik. Gerçek problemlerde nöron sayısı binlerce, milyonlarcadır; ağırlıkları elle seçmek imkansızdır. Algılayıcı kuralı da işe yaramaz: Çıktı yanlış olduğunda, gizli nöronlardan hangisinin ne kadar suçlu olduğunu söyleyemez.

Bu sorunun yaygın kabul gören çözümü 1986'da geldi. David Rumelhart, Geoffrey Hinton ve Ronald Williams, *Nature* dergisinde "Learning representations by back-propagating errors" makalesini yayımladı. Yöntemin adı **geri yayılımdır** (**backpropagation**). Fikri sezgisel olarak şöyle anlatabiliriz:

1. Girdi ağdan ileri doğru geçer ve bir çıktı üretilir.
2. Çıktının beklenenden ne kadar saptığı, yani hata ölçülür.
3. Hata çıktıdan geriye doğru, katman katman dağıtılır. Her ağırlık için "bu ağırlığı biraz artırsam hata artar mı azalır mı?" sorusunun cevabı hesaplanır.
4. Her ağırlık, hatayı azaltan yönde küçük bir adım kaydırılır. Bu adımlara **gradyan inişi** (**gradient descent**) denir: karanlıkta bir tepeden inen birinin her adımda en dik aşağı yöne basması gibi.

Geri yayılımın çalışması için basamak fonksiyonu yerine yumuşak, türevi alınabilen etkinleştirme fonksiyonları kullanılır; çünkü "biraz değiştirirsem ne olur?" sorusu ancak böyle cevaplanabilir. Aynı yıl David Rumelhart, James McClelland ve PDP Araştırma Grubu'nun iki ciltlik *Parallel Distributed Processing* kitabı yayımlandı. Bu çalışmalar, 1980'lerde bağlantıcı yaklaşımın büyük dönüşünü başlattı. 1982'de John Hopfield'ın tanıttığı, bilgiyi ağırlıklarda saklayıp hatırlayan **Hopfield ağları** da bu dönüşün öncülerindendi.

::: tip Akılda tutun
Gizli katmanlar, tek bir nöronun çözemeyeceği problemleri parçalara ayırarak çözer. Geri yayılım, çıktıdaki hatayı geriye doğru dağıtarak bütün katmanların ağırlıklarını birlikte ayarlar.
:::

## Derin öğrenme

Çok sayıda gizli katmanı olan ağlara **derin sinir ağı** (**deep neural network**), bu ağları eğitmeye de **derin öğrenme** (**deep learning**) denir. Katman sayısı arttıkça ağ, verideki özellikleri kendisi, aşama aşama öğrenir. Görüntü tanıyan bir ağda ilk katmanlar genellikle kenarları ve renk geçişlerini yakalar. Sonraki katmanlar bunları birleştirerek köşe ve doku gibi şekilleri, daha derin katmanlar ise göz, tekerlek ya da yüz gibi parçaları tanır.

Bu, [istatistiksel yaklaşımın](./statistical-ai) en büyük zorluğunu ortadan kaldırdı. Artık "bir kediyi tanımak için hangi özelliklere bakmalı?" sorusunu insanın cevaplaması gerekmiyordu; ağ, doğru özellikleri ham pikselleri inceleyerek buluyordu.

Fikirler 1980'lerde vardı, ama derin ağları eğitmek için gereken iki şey yoktu: çok büyük etiketli veri kümeleri ve büyük hesaplama gücü. 2000'lerin sonunda ikisi de geldi. Dönüm noktası 2012'de yaşandı. Alex Krizhevsky, Ilya Sutskever ve Geoffrey Hinton'un geliştirdiği **AlexNet** adlı ağ, ImageNet görüntü tanıma yarışmasında (ILSVRC 2012) ilk beş tahminde yanılma oranını %15,3'e indirdi. Bu, ikinci gelen sistemden 10 puandan fazla daha iyiydi. Ağ yaklaşık 60 milyon ağırlık taşıyordu ve iki ekran kartı (GPU) üzerinde eğitilmişti.

Sonraki on yılda derin öğrenme görüntü tanımadan konuşma tanımaya, çeviriden oyunlara kadar birçok alanda öne geçti. 2017'de tanıtılan **Transformer** mimarisi, bugünkü **büyük dil modellerinin** (**LLM**) temeli oldu. Bu modeller milyarlarca ağırlık taşır ve çok büyük metin derlemleri üzerinde eğitilir. Bu gelişmelerin kronolojisi [Yapay zekanın tarihçesi](./history), yaklaşımlar arasındaki geçiş ise [Yapay zekanın evrimi](./evolution) konusunda anlatılır.

Alanın öncüleri bu çalışmalarla büyük ödüller aldı. Yoshua Bengio, Geoffrey Hinton ve Yann LeCun 2018 Turing Ödülü'nü "derin sinir ağlarını hesaplamanın kritik bir bileşeni haline getiren kavramsal ve mühendislik atılımları" nedeniyle paylaştı. 2024 Nobel Fizik Ödülü ise "yapay sinir ağlarıyla makine öğrenmesini mümkün kılan temel keşif ve buluşlar" için John Hopfield ve Geoffrey Hinton'a verildi.

::: tip Akılda tutun
Derin öğrenme, çok katmanlı ağların özellikleri ham veriden kendi kendine öğrenmesidir. 2012'deki AlexNet başarısıyla öne çıktı; bugünkü büyük dil modelleri de bu çizginin ürünüdür.
:::

## Güçlü ve zayıf yanları

### Güçlü yanları

- **Ham veriyle çalışır:** Pikseller, ses dalgaları ya da metin gibi ham veriden kendi özelliklerini öğrenir. Kural yazmak ya da özellik seçmek gerekmez.
- **Genelleme ve gürültüye dayanıklılık:** İyi eğitilmiş bir ağ, eğitimde görmediği ama benzer olan örneklerde de doğru karar verir. Biraz bulanık bir fotoğraf ya da biraz farklı bir aksan onu genellikle şaşırtmaz.
- **Ölçeklenir:** Daha fazla veri ve daha büyük ağ, birçok işte daha iyi sonuç verir. Son on yıldaki ilerlemenin büyük kısmı bu ölçeklenmeden geldi.

### Zayıf yanları

- **Veri ve hesaplama açlığı:** Büyük ağlar çok büyük veri kümeleri ve çok güçlü donanım ister. Bu, hem maliyeti hem de enerji tüketimini artırır.
- **Kara kutu:** Bilgi milyonlarca ağırlığa dağıldığı için, ağın bir kararı neden verdiğini açıklamak zordur. Bu soruna verilen cevaplar [Açıklanabilir yapay zeka](./explainable-ai) konusundadır.
- **Kesin akıl yürütmede zayıflık:** Bir ağ çok sayıda örnekten "genellikle doğru" olanı öğrenir; ama aritmetik ya da mantık gibi her adımın kesin olması gereken işlerde, eğitim verisinden biraz farklı durumlarda hata yapabilir.
- **Sistematiklik tartışması:** Filozoflar Jerry Fodor ve Zenon Pylyshyn 1988'de bağlantıcı modellerin önemli bir zihinsel özelliği açıklayamadığını savundu. "Ali Ayşe'yi seviyor" cümlesini anlayan biri, "Ayşe Ali'yi seviyor" cümlesini de anlar. Sembolik sistemlerde bu kendiliğinden gelir; bağlantıcı sistemlerde ise garanti değildir. Bu tartışma bugün de sürüyor.

::: warning Akıcı cevap doğru cevap demek değildir
Büyük dil modelleri dil bakımından çok akıcı metinler üretir. Ama ürettikleri şey, eğitim verisindeki örüntülere göre "olası" görünen kelime dizileridir; doğru olduğu kontrol edilmiş bir bilgi değildir. Bu yüzden kendinden emin bir üslupla gerçekte olmayan kaynaklar, tarihler ya da olaylar uydurabilirler. Bu soruna **halüsinasyon** (**hallucination**) denir. Önemli bir bilgiyi her zaman güvenilir bir kaynaktan doğrulayın.
:::

::: danger Kara kutu kararlar insanları etkilediğinde
Bir sinir ağı kredi başvurularını, iş başvurularını ya da tıbbi görüntüleri değerlendiriyorsa, kararlarının gerekçesini açıklayamaması ciddi bir sorundur. Haksız bir karara itiraz eden kişi, kararın neden verildiğini öğrenemezse hakkını arayamaz. Eğitim verisindeki önyargılar ağırlıklara gömülür ve dışarıdan görünmez. Bu tür kullanımlar için şeffaflık ve hesap verebilirlik gereklilikleri [Sorumlu yapay zeka](./responsible-ai) ve [Yapay zeka yönetişimi](./governance) konularında anlatılır.
:::

::: tip Akılda tutun
Bağlantıcı yaklaşımın gücü ham veriden öğrenmesi, zayıflığı ise içinin okunamaması ve kesin akıl yürütmede güvenilmez olmasıdır.
:::

## Diğer iki yaklaşımla ilişkisi

Bu sayfa, yapay zekanın üç büyük yaklaşımından üçüncüsünü anlattı. Diğer ikisi [Sembolik yapay zeka](./symbolic-ai) ve [İstatistiksel yapay zeka](./statistical-ai) konularıdır.

<AiThreeApproachesDiagram />

- **Sembolik yaklaşımla ilişkisi:** İki yaklaşım uzun süre birbirinin rakibi olarak görüldü. Sembolik yaklaşım "zeka, sembolleri kurallarla işlemektir" derken, bağlantıcı yaklaşım "zeka, basit birimlerin bağlantılarından doğar" dedi. Biri açıklanabilir ama kırılgan, diğeri esnek ama okunamaz. Bugün araştırmacıların önemli bir kısmı ikisini birleştirmeye çalışıyor: algılama ve örüntü tanıma işini sinir ağlarına, kesin akıl yürütme ve planlama işini sembolik yöntemlere bırakan **nöro-sembolik** sistemler bunun örneğidir.
- **İstatistiksel yaklaşımla ilişkisi:** Sinir ağları da veriden öğrenen istatistiksel modellerdir ve çıktıları çoğu zaman bir olasılıktır ("bu fotoğraf %92 olasılıkla kedi"). Fark, modelin yapısındadır: Naive Bayes ya da Bayes ağlarında değişkenleri ve ilişkileri insan tasarlar; sinir ağları ise ham veriden kendi ara özelliklerini öğrenir. Bu yüzden bağlantıcı yaklaşım, istatistiksel yaklaşımın en esnek ve en çok veri isteyen kolu olarak da görülebilir.

::: tip Akılda tutun
Sembolik yaklaşım bilgiyi kurallarda, istatistiksel yaklaşım olasılıklarda, bağlantıcı yaklaşım ise ağırlıklarda tutar. Bugünkü güçlü sistemlerin çoğu bu üçünden birden yararlanır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Bağlantıcılık | Connectionism | Zekayı çok sayıda basit birimin bağlantılarıyla açıklayan yaklaşım. |
| Yapay sinir ağı | Artificial neural network | Birbirine ağırlıklı bağlantılarla bağlı yapay nöronlardan oluşan model. |
| Yapay nöron | Artificial neuron | Girdileri ağırlıklarla çarpıp toplayan ve bir fonksiyondan geçiren birim. |
| Ağırlık | Weight | Bir bağlantının gücünü gösteren sayı. |
| Sapma | Bias | Ağırlıklı toplama eklenen sabit; nöronun ne kadar kolay ateşleneceğini ayarlar. |
| Etkinleştirme fonksiyonu | Activation function | Toplamı nöronun çıktısına çeviren fonksiyon. |
| Basamak fonksiyonu | Step function | Toplam sıfırdan büyükse 1, değilse 0 veren fonksiyon. |
| Algılayıcı | Perceptron | Rosenblatt'ın 1958'de yayımladığı, örneklerden öğrenen tek nöronlu model. |
| Öğrenme hızı | Learning rate | Her düzeltmenin büyüklüğünü belirleyen sayı. |
| Tur | Epoch | Bütün eğitim örneklerinin bir kez gösterilmesi. |
| Dağıtık temsil | Distributed representation | Bilginin tek bir yerde değil, çok sayıda ağırlığa yayılmış olarak saklanması. |
| Doğrusal olarak ayrılabilir | Linearly separable | Sınıfları tek bir doğruyla (ya da düzlemle) ayrılabilen örnekler. |
| Gizli katman | Hidden layer | Girdi ile çıktı arasında, dışarıdan görünmeyen nöron katmanı. |
| Geri yayılım | Backpropagation | Çıktıdaki hatayı geriye dağıtarak bütün ağırlıkları ayarlayan yöntem. |
| Gradyan inişi | Gradient descent | Ağırlıkları hatayı en hızlı azaltan yönde küçük adımlarla değiştirme. |
| Derin öğrenme | Deep learning | Çok katmanlı sinir ağlarının veriden özellik öğrenerek eğitilmesi. |
| Halüsinasyon | Hallucination | Bir dil modelinin akıcı ama gerçekte yanlış bilgi üretmesi. |

## Özet

::: tip Özet
- Bağlantıcı yapay zeka, beyinden esinlenen yapay sinir ağlarını kullanır; bilgi, bağlantıların ağırlıklarında saklanır.
- Yapay nöron girdileri ağırlıklarla çarpıp toplar, sapmayı ekler ve sonucu bir etkinleştirme fonksiyonundan geçirir.
- Rosenblatt'ın algılayıcısı, her yanlış tahminde ağırlıkları düzelterek VE gibi işlemleri örneklerden öğrenir.
- Ağın bilgisi dağıtıktır: tek bir kural yoktur, davranış bütün ağırlıkların birlikte çalışmasından doğar.
- Tek bir nöron yalnızca doğrusal olarak ayrılabilen problemleri çözebilir; YA DA HARİÇ bunun en bilinen karşı örneğidir. Minsky ve Papert'in 1969'daki eleştirisi bir durgunluk dönemine katkıda bulundu.
- Gizli katmanlar ve 1986'da yaygınlaşan geri yayılım, çok katmanlı ağların eğitilmesini sağladı.
- Derin öğrenme 2012'de AlexNet ile öne çıktı; bugünkü büyük dil modelleri bu çizginin ürünüdür.
- Güçlü yanı ham veriden öğrenmesi, zayıf yanları veri açlığı, kara kutu olması ve kesin akıl yürütmede güvenilmezliğidir.
- Sembolik yaklaşımın kurallarının ve istatistiksel yaklaşımın elle tasarlanan modellerinin yerine, veriden öğrenilen ağırlıkları koyar.
:::

## Kaynaklar

- [Stanford Encyclopedia of Philosophy: Connectionism](https://plato.stanford.edu/entries/connectionism/)
- [Wikipedia: Connectionism](https://en.wikipedia.org/wiki/Connectionism)
- [Wikipedia: Perceptron](https://en.wikipedia.org/wiki/Perceptron)
- [Wikipedia: Perceptrons (book)](https://en.wikipedia.org/wiki/Perceptrons_(book))
- [Wikipedia: AlexNet](https://en.wikipedia.org/wiki/AlexNet)
- [NobelPrize.org: The Nobel Prize in Physics 2024](https://www.nobelprize.org/prizes/physics/2024/summary/)
