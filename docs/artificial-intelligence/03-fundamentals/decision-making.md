---
title: Karar verme (Decision Making)
description: 'Yapay zekada karar vermenin parçaları, tercihler ve fayda fonksiyonu, beklenen fayda ve en büyük beklenen fayda ilkesi, Python ile şemsiye kararı ve eşik olasılığı, karar ağaçları ve bilginin değeri, insanların beklenen faydadan sapmaları, rakip karşısında karar: minimax, alfa-beta budama ve şans içeren oyunlar.'
---

# Karar verme (Decision Making)

Bir ajan çoğu zaman eylemlerinin sonucunu kesin olarak bilemez. Şemsiye almadan çıkarsanız yağmura yakalanabilirsiniz, ama yağmayabilir de. Satrançta bir hamle yaparsınız, ama rakibin ne cevap vereceğini bilemezsiniz. Bu sayfada belirsizlik altında en iyi seçimi yapmanın yapay zekadaki temel aracını, yani beklenen faydayı, karar ağaçlarını ve bir rakip karşısında karar vermek için kullanılan minimax algoritmasını göreceksiniz.

::: info Bu konuda
- Bir karar probleminin parçaları: seçenekler, sonuçlar, olasılıklar ve tercihler
- Fayda ve fayda fonksiyonu: tercihleri sayıya çevirmek
- Beklenen fayda ve en büyük beklenen fayda ilkesi
- Python ile şemsiye kararı ve kararın değiştiği eşik olasılığı
- Karar ağaçları, geriye doğru çözme ve bilginin değeri
- İnsanlar neden her zaman beklenen faydaya göre seçmez?
- Rakip karşısında karar: oyun ağacı ve minimax
- Alfa-beta budama ve şans içeren oyunlar
:::

## Karar vermek ne demektir?

[Planlama sistemleri](./planning-systems) konusunda eylemlerin sonuçları kesindi: robot mutfağa gidince mutfakta olurdu. Böyle bir dünyada iyi bir karar, hedefe ulaşan bir plandır. Gerçek dünyada ise aynı eylem farklı sonuçlar doğurabilir. Bu durumda "hangi eylem hedefe ulaştırır?" sorusu yetmez. Onun yerine "hangi eylem, olası bütün sonuçlarını hesaba katınca en iyisidir?" diye sormak gerekir.

Bir karar problemi dört parçadan oluşur:

- **Seçenekler** (**alternatives**): Ajanın yapabileceği eylemler. "Şemsiye al" ve "şemsiye alma".
- **Sonuçlar** (**outcomes**): Her seçeneğin yol açabileceği durumlar. "Yağmurda şemsiyeyle yürüdüm", "güneşte boşuna şemsiye taşıdım" gibi.
- **Olasılıklar** (**probabilities**): Her sonucun ne kadar olası olduğu. "Bugün yağmur olasılığı yüzde 30."
- **Tercihler** (**preferences**): Ajanın sonuçlardan hangisini ne kadar istediği.

İlk üç parça dünyayla ilgilidir. Dördüncüsü ise ajanın kendisiyle ilgilidir. İki kişi aynı hava tahminine bakıp farklı karar verebilir, çünkü biri ıslanmaktan nefret eder, diğeri şemsiye taşımaktan. Karar kuramı (**decision theory**), dünya hakkındaki bilgiyi (olasılıklar) ajanın isteğiyle (tercihler) birleştirip bir seçim üreten kuramdır.

::: tip Akılda tutun
Bir karar iki şeyin birleşimidir: dünya hakkında ne bildiğiniz (olasılıklar) ve ne istediğiniz (tercihler). İkisinden biri eksikse "en iyi karar" tanımlanamaz.
:::

### Kesinlik, risk ve belirsizlik

Karar problemleri, sonuçlar hakkında ne kadar bilgi olduğuna göre üç gruba ayrılır:

| Durum | Ne biliniyor? | Örnek |
| --- | --- | --- |
| Kesinlik | Her eylemin sonucu kesin | Bir haritada en kısa yolu seçmek |
| Risk | Sonuçlar ve olasılıkları biliniyor | Hilesiz bir zarla oynanan oyun |
| Belirsizlik | Olasılıklar bilinmiyor, tahmin edilmeli | Yeni bir ürünün satılıp satılmayacağı |

Risk ile belirsizlik arasındaki bu ayrım, iktisatçı Frank Knight'ın 1921'deki çalışmasına dayanır. Yapay zekada iki durum çoğu zaman aynı araçla ele alınır: olasılıklar bilinmiyorsa veriden ya da deneyimden tahmin edilir, sonra risk varmış gibi davranılır. Olasılıkların veriden nasıl tahmin edildiği [İstatistiksel yapay zeka](./statistical-ai) ve [Tümevarımlı akıl yürütme](./inductive-reasoning) konularında anlatılır.

## Fayda: tercihleri sayıya çevirmek

Bir programın tercihlerle çalışabilmesi için onları sayıya çevirmek gerekir. **Fayda** (**utility**), bir sonucun ajan için ne kadar iyi olduğunu gösteren bir sayıdır. Her sonuca bir fayda değeri veren fonksiyona da **fayda fonksiyonu** (**utility function**) denir. Bu sayfada fayda değerlerini 0 ile 100 arasında vereceğiz: 0 en kötü, 100 en iyi sonuç.

Şemsiye örneği için bir fayda fonksiyonu şöyle olabilir:

| Sonuç | Fayda | Neden? |
| --- | --- | --- |
| Şemsiyesiz, hava güneşli | 100 | Rahat ve kuru |
| Şemsiyeli, hava güneşli | 80 | Kuru, ama gün boyu şemsiye taşıdınız |
| Şemsiyeli, yağmur yağdı | 70 | Kuru kaldınız, ama ayakkabılarınız biraz ıslandı |
| Şemsiyesiz, yağmur yağdı | 0 | Sırılsıklam oldunuz |

Bu sayılar evrensel değildir. Başka biri "şemsiyesiz yağmur" sonucuna 40 verebilir. Fayda fonksiyonu, ajanın ya da onu tasarlayan kişinin tercihlerini yazar. [Fayda tabanlı ajanlar](./utility-based-agents) konusunda göreceğiniz ajanlar tam olarak böyle bir fonksiyonla karar verir.

### Para fayda değildir

Fayda ile para kolayca karıştırılır. Oysa aynı miktar para, farklı durumlarda farklı fayda sağlar. Hiç parası olmayan biri için 1000 lira hayatı değiştirir. Milyoneri ise pek etkilemez.

Bu fikir ilk kez açıkça 18. yüzyılda ortaya çıktı. Nicolaus Bernoulli 1713'te, St. Petersburg paradoksu (**St. Petersburg paradox**) olarak bilinen bir yazı tura oyunu tarif etti. Bu oyunda kazancın para cinsinden beklenen değeri sonsuzdur. Buna rağmen hiç kimse oyuna girmek için yüklü bir para ödemek istemez. Kuzeni Daniel Bernoulli 1738'de bir çözüm önerdi: insanlar parayı değil, paranın kendilerine sağladığı faydayı değerlendirir ve her ek liranın faydası bir öncekinden azdır. Buna **azalan marjinal fayda** (**diminishing marginal utility**) denir.

::: warning Beklenen parayı beklenen fayda sanmak
"Ortalamada en çok parayı getiren seçenek en iyisidir" kuralı, kayıpların ağır olduğu durumlarda yanlış sonuç verir. Bütün birikiminizi yüzde 60 olasılıkla ikiye katlayan, yüzde 40 olasılıkla sıfırlayan bir yatırımın para cinsinden beklenen kazancı pozitiftir. Ama çoğu insan için sıfırlanmanın faydası o kadar düşüktür ki, bu yatırım kötü bir karardır. Karar hesabını her zaman paraya değil, faydaya göre yapın.
:::

## Beklenen fayda

Şimdi en önemli kavrama geldik. Bir seçeneğin **beklenen faydası** (**expected utility**), olası her sonucun faydasının o sonucun olasılığıyla çarpılıp toplanmasıdır:

**BF(seçenek) = Σ olasılık(sonuç) × fayda(sonuç)**

Buradaki Σ (sigma) "hepsini topla" demektir. Beklenen fayda, aynı kararı çok kez verseydiniz ortalamada elde edeceğiniz faydadır.

Yağmur olasılığı 0,3 ise şemsiye kararını hesaplayalım:

| Seçenek | Yağmur (0,3) | Güneş (0,7) | Beklenen fayda |
| --- | --- | --- | --- |
| Şemsiye al | 0,3 × 70 = 21 | 0,7 × 80 = 56 | 21 + 56 = **77** |
| Şemsiye alma | 0,3 × 0 = 0 | 0,7 × 100 = 70 | 0 + 70 = **70** |

Rasyonel bir ajan, beklenen faydası en büyük olan seçeneği seçer. Buna **en büyük beklenen fayda ilkesi** (**maximum expected utility principle**, **MEU**) denir. Bu örnekte ajan şemsiyeyi alır.

Aynı hesap Python'da şöyle yazılır. `beklenen_fayda` fonksiyonu, (olasılık, fayda) çiftlerinden oluşan bir liste alır:

```python
def beklenen_fayda(sonuclar):
    return sum(olasilik * fayda for olasilik, fayda in sonuclar)

p_yagmur = 0.3

secenekler = {
    "semsiye_al":   [(p_yagmur, 70), (1 - p_yagmur, 80)],
    "semsiye_alma": [(p_yagmur, 0), (1 - p_yagmur, 100)],
}

for ad, sonuclar in secenekler.items():
    print(ad, round(beklenen_fayda(sonuclar), 2))
# → semsiye_al 77.0
# → semsiye_alma 70.0

en_iyi = max(secenekler, key=lambda ad: beklenen_fayda(secenekler[ad]))
print("secim:", en_iyi)   # → secim: semsiye_al
```

`sum(...)` içindeki yazım, listedeki her çift için olasılığı faydayla çarpar ve sonuçları toplar. `round(..., 2)` sonucu iki ondalık basamağa yuvarlar. Bilgisayarlar ondalık sayıları ikilik tabanda tuttuğu için 0,3 × 70 gibi çarpımlar bazen 20,999999999999996 gibi çıkabilir. Yuvarlama, çıktıyı okunur tutar. `max(..., key=...)` ise sözlükteki seçenekler arasından beklenen faydası en büyük olanın adını döndürür.

### Kararın değiştiği nokta

Yağmur olasılığı değişince karar da değişir mi? Birkaç olasılık için deneyelim:

```python
for p_yagmur in [0.1, 0.2, 0.25, 0.5]:
    al = beklenen_fayda([(p_yagmur, 70), (1 - p_yagmur, 80)])
    alma = beklenen_fayda([(p_yagmur, 0), (1 - p_yagmur, 100)])
    secim = "semsiye_al" if al > alma else "semsiye_alma"
    print(p_yagmur, round(al, 1), round(alma, 1), secim)
# → 0.1 79.0 90.0 semsiye_alma
# → 0.2 78.0 80.0 semsiye_alma
# → 0.25 77.5 75.0 semsiye_al
# → 0.5 75.0 50.0 semsiye_al
```

Karar, yağmur olasılığı 0,2 ile 0,25 arasında bir yerde değişiyor. Tam noktayı bulmak için iki beklenen faydayı eşitleyebilirsiniz. p yağmur olasılığı olsun:

- BF(al) = 70p + 80(1 − p) = 80 − 10p
- BF(alma) = 0·p + 100(1 − p) = 100 − 100p
- İkisi eşitse: 80 − 10p = 100 − 100p, yani 90p = 20 ve p = 2/9 ≈ 0,22.

Yağmur olasılığı yüzde 22'nin üstündeyse şemsiye almak, altındaysa almamak daha iyidir. Bu eşik, fayda değerlerine bağlıdır. Islanmaktan daha çok çekinen biri için eşik daha düşük çıkar.

::: tip Akılda tutun
Beklenen fayda = Σ olasılık × fayda. Rasyonel ajan, beklenen faydası en büyük seçeneği seçer. Olasılık ya da faydalar değiştikçe karar da değişebilir.
:::

### Neden beklenen fayda?

"Neden ortalamaya bakıyoruz? Neden en kötü ihtimale ya da en olası sonuca değil?" diye sorabilirsiniz. Bu sorunun güçlü bir cevabı John von Neumann ve Oskar Morgenstern'in 1944'te yayımlanan *Theory of Games and Economic Behavior* kitabından gelir.

Von Neumann ve Morgenstern, makul görünen dört kural (**aksiyom**) önerdiler. Tercihleri bu dört kurala uyan bir ajan, sanki bir fayda fonksiyonunun beklenen değerini en büyüklüyormuş gibi davranır:

| Aksiyom | Gündelik anlamı |
| --- | --- |
| Tamlık (**completeness**) | Her iki seçeneği karşılaştırabilirsiniz: birini tercih edersiniz ya da ikisi size eşittir |
| Geçişlilik (**transitivity**) | Çayı kahveye, kahveyi meyve suyuna tercih ediyorsanız, çayı meyve suyuna da tercih edersiniz |
| Süreklilik (**continuity**) | En iyi ile en kötü sonucun uygun bir karışımı, aradaki bir sonuçla eşit değerde olabilir |
| Bağımsızlık (**independence**) | İki seçeneğe aynı üçüncü olasılığı eklemek, aralarındaki tercihi değiştirmez |

Bu sonuç, beklenen faydayı keyfi bir formül olmaktan çıkarır. Tercihleriniz tutarlıysa, onları beklenen fayda ile temsil edebilirsiniz. Leonard Savage 1954'te bu fikri olasılıkların da kişinin kendi inancı olduğu durumlara genişletti. Rasyonelliğin yapay zekada nasıl tanımlandığı [Ajanlarda rasyonellik](./agent-rationality) konusunda ayrıntılı anlatılır.

::: warning Geçişsiz tercihler para pompası yaratır
Geçişlilik neden önemli? Bir ajan A'yı B'ye, B'yi C'ye, C'yi de A'ya tercih etsin. Bu ajana C'yi verin. Küçük bir ücret karşılığında B ile değiştirmeyi kabul eder. Sonra bir ücretle A'ya geçer, sonra bir ücretle yeniden C'ye. Döngünün sonunda başladığı yere dönmüştür, ama parasının bir kısmını kaybetmiştir. Döngü sonsuza kadar sürebilir. Bir ajanın tercihlerini tasarlarken bu tür döngülerin olmadığından emin olun.
:::

## Karar ağaçları

Bazı kararlar tek adımda bitmez. Önce bir şey yaparsınız, sonuca göre yeniden karar verirsiniz. Böyle sıralı kararları göstermek için **karar ağacı** (**decision tree**) kullanılır. Bir karar ağacında üç tür düğüm vardır:

- **Karar düğümü** (**decision node**, kare ile çizilir): Seçimi siz yaparsınız. Dallar seçeneklerdir.
- **Şans düğümü** (**chance node**, daire ile çizilir): Sonucu dünya belirler. Dallar sonuçlardır ve her dalın bir olasılığı vardır.
- **Sonuç düğümü** (**leaf**, yaprak): Ağacın ucudur. Üzerinde o yolun faydası yazar.

Bir örnek kuralım. Hafta sonu bir doğum günü partisi vereceksiniz. Partiyi bahçede (dışarıda) ya da kapalı bir salonda yapabilirsiniz. Yağmur olasılığı 0,3. Bahçede yağmura yakalanırsanız parti mahvolur (fayda 10). Güneşli bir bahçe partisi harikadır (100). Salon, havadan bağımsız olarak iyidir ama bahçe kadar keyifli değildir: yağmurda 60, güneşte 70 (güneşli günde içeride olmak biraz yazık).

Üçüncü bir seçeneğiniz de var: parti gününden önce, kesin doğru bir hava raporu satın almak. Bu raporun size maliyeti 5 fayda puanıdır. Raporu aldıktan sonra yerini seçersiniz.

<AiPicnicDecisionTreeDiagram />

### Geriye doğru çözme

Bir karar ağacı yapraklardan köke doğru çözülür. Buna **geriye doğru çözme** (**backward induction**, **rollback**) denir. İki kural yeter:

1. Bir **şans düğümünün** değeri, dallarının beklenen faydasıdır: Σ olasılık × değer.
2. Bir **karar düğümünün** değeri, dallarından en büyüğüdür. O dal, verilecek karardır.

Bu iki kural doğrudan koda dönüşür. Aşağıdaki kodda bir düğüm ya bir sayıdır (yaprak), ya `karar(...)` ya da `sans(...)` ile kurulur. `degerlendir` fonksiyonu düğümün türüne bakar ve iki kuraldan uygun olanını uygular. Alt düğümleri değerlendirmek için kendini çağırır.

```python
def karar(**secenekler):          # ad=alt_dugum biçiminde seçenekler
    return ("karar", secenekler)

def sans(*dallar):                # (olasılık, alt_dugum) çiftleri
    return ("sans", dallar)

def degerlendir(dugum):
    if isinstance(dugum, (int, float)):                # yaprak: değer kendisi
        return dugum
    tur, icerik = dugum
    if tur == "sans":                                  # kural 1: beklenen değer
        return sum(p * degerlendir(alt) for p, alt in icerik)
    return max(degerlendir(alt) for alt in icerik.values())   # kural 2: en büyük

disarida = sans((0.3, 10), (0.7, 100))
salonda = sans((0.3, 60), (0.7, 70))

agac = karar(
    disarida=disarida,
    salonda=salonda,
    once_rapora_bak=sans(                              # rapor maliyeti: 5 puan
        (0.3, karar(disarida=10 - 5, salonda=60 - 5)),     # rapor "yağmur" derse
        (0.7, karar(disarida=100 - 5, salonda=70 - 5)),    # rapor "güneş" derse
    ),
)

for ad, alt in agac[1].items():
    print(ad, round(degerlendir(alt), 2))
# → disarida 73.0
# → salonda 67.0
# → once_rapora_bak 83.0
print("agacin degeri:", round(degerlendir(agac), 2))   # → agacin degeri: 83.0
```

Sonuçları tek tek okuyalım:

- **Dışarıda:** 0,3 × 10 + 0,7 × 100 = 3 + 70 = 73.
- **Salonda:** 0,3 × 60 + 0,7 × 70 = 18 + 49 = 67.
- **Önce rapora bak:** Rapor "yağmur" derse salonu seçersiniz (55 > 5). "Güneş" derse bahçeyi seçersiniz (95 > 65). Beklenen değer 0,3 × 55 + 0,7 × 95 = 16,5 + 66,5 = 83.

Rapor olmadan en iyi seçenek bahçeydi (73). Rapor, maliyeti düşüldükten sonra bile kararın değerini 83'e çıkarıyor. Demek ki bu raporu almak doğru karardır.

`isinstance(dugum, (int, float))` bir değerin tam sayı ya da ondalık sayı olup olmadığını sınar. `**secenekler` ise fonksiyona `ad=değer` biçiminde verilen bütün argümanları bir sözlükte toplar. `*dallar` da sırayla verilen argümanları bir demette (**tuple**) toplar.

### Bilginin değeri

Raporun maliyeti 5 değil de 20 olsaydı ne olurdu? Bunu hesaplamak için raporun maliyetsiz değerine bakın. Maliyet olmasaydı "önce rapora bak" seçeneğinin değeri 0,3 × 60 + 0,7 × 100 = 88 olurdu. Rapor olmadan en iyi seçenek 73 idi. Aradaki fark, 88 − 73 = 15, **kesin bilginin değeridir** (**value of perfect information**). Bir bilgi kaynağına en fazla bu kadar ödemeye değer. Maliyet 15'ten azsa raporu alın, fazlaysa doğrudan bahçeyi seçin.

Bu fikir yapay zekada çok kullanılır. Bir tıbbi tanı sistemi, yeni bir test istemenin değerini bu yolla hesaplayabilir. Bir robot, etrafa bakmak için zaman harcamaya değip değmeyeceğine böyle karar verebilir. Bilgi, ancak kararı değiştirebiliyorsa değerlidir. Rapor ne derse desin bahçeyi seçecek olsaydınız, raporun değeri sıfır olurdu.

::: tip Akılda tutun
Karar ağacı yapraklardan köke çözülür: şans düğümünde beklenen değer, karar düğümünde en büyük değer alınır. Bir bilginin değeri, o bilgiyle verilen kararın değeri ile bilgisiz kararın değeri arasındaki farktır.
:::

::: warning İki farklı "karar ağacı"
Bu sayfadaki karar ağacı, bir karar vericinin seçeneklerini ve şansın rolünü gösteren bir karar analizi aracıdır. Makine öğrenmesinde de "karar ağacı" adlı bir yöntem vardır, ama o başka bir şeydir: verideki örneklerden "yaş 30'dan büyükse ve geliri şundan fazlaysa..." gibi sorular öğrenerek sınıflandırma yapan bir modeldir. İkisi de ağaç biçimindedir ve aynı adı taşır. Okuduğunuz kaynağın hangisinden söz ettiğine dikkat edin.
:::

## İnsanlar her zaman beklenen faydaya göre seçmez

Beklenen fayda, rasyonel bir ajanın nasıl karar vermesi gerektiğini söyleyen bir **normatif** (**normative**) kuramdır. İnsanların gerçekte nasıl karar verdiğini anlatan **betimleyici** (**descriptive**) bir kuram değildir. Deneyler, insanların bu kuramdan düzenli biçimde saptığını gösterir:

- Maurice Allais 1953'te, insanların çoğunun bağımsızlık aksiyomunu çiğneyen seçimler yaptığı bir dizi piyango sorusu yayımladı. Bu sonuç **Allais paradoksu** (**Allais paradox**) olarak bilinir.
- Daniel Kahneman ve Amos Tversky 1979'da **beklenti kuramını** (**prospect theory**) yayımladı. Bu kurama göre insanlar sonuçları bir başlangıç noktasına göre kazanç ya da kayıp olarak görür ve kayıpları, aynı büyüklükteki kazançlardan daha ağır hisseder.
- Herbert Simon, insanların her seçeneği hesaplayacak zamanı ve bilgisi olmadığını, bu yüzden "en iyiyi" değil "yeterince iyiyi" aradığını savundu. Bu fikir **sınırlı rasyonellik** (**bounded rationality**) adıyla bilinir ve [Ajanlarda rasyonellik](./agent-rationality) konusunda ele alınır.

Bu sapmalar yapay zeka için iki açıdan önemlidir. Birincisi, insanların kararlarından öğrenen bir sistem, bu sapmaları da öğrenebilir. İkincisi, insanlar adına karar veren bir sistemin fayda fonksiyonunu insanlara sorarak kurmak, beklenenden zordur. Aynı soruyu farklı biçimde sorduğunuzda farklı cevaplar alabilirsiniz.

::: danger İnsanlar hakkında otomatik karar veren sistemlerde fayda fonksiyonu kimindir?
Bir kredi başvurusunu, bir iş başvurusunu ya da bir tedaviyi değerlendiren sistem beklenen faydayı en büyüklüyor olabilir. Ama hangi sonucun ne kadar "iyi" olduğuna onu tasarlayanlar karar vermiştir. Örneğin yalnızca şirketin kazancını ölçen bir fayda fonksiyonu, haksız yere reddedilen başvuruların bedelini hiç hesaba katmaz. Olasılıklar da geçmiş veriden tahmin edildiği için, geçmişteki ayrımcılığı geleceğe taşıyabilir. İnsanları etkileyen kararlarda fayda fonksiyonunu açıkça yazın, kimin çıkarını temsil ettiğini sorgulayın ve kararları insan denetimine açık tutun. Bu sorular [Yapay zeka etiği](./ethics) ve [Sorumlu yapay zeka](./responsible-ai) konularında ayrıntılı ele alınır.
:::

## Rakip karşısında karar: minimax

Şu ana kadar belirsizliğin kaynağı "doğa" idi: yağmur yağar ya da yağmaz, ama yağmur sizi yenmeye çalışmaz. Satrançta, dama oyununda ya da tic-tac-toe'da (XOX) ise karşınızda kazanmak isteyen bir rakip vardır. Böyle bir ortamda olasılık hesabı yerine başka bir soru sorulur: "Rakip benim için en kötü hamleyi yaparsa ne olur?"

Bu konuyu en basit oyun türü üzerinden anlatacağız: iki oyunculu, sırayla oynanan, her şeyin görüldüğü ve bir oyuncunun kazancının diğerinin kaybı olduğu oyunlar. Bu son özelliğe **sıfır toplamlı** (**zero-sum**) oyun denir. İki oyuncuya geleneksel olarak MAX ve MIN adı verilir. MAX, oyunun sonundaki puanı en büyük yapmaya, MIN ise en küçük yapmaya çalışır. Birden çok ajanın aynı ortamda, birlikte ya da birbirine karşı karar verdiği daha genel durumlar [Çok ajanlı sistemler](./multi-agent-systems) konusunda ele alınır.

Oyunun olası gidişleri bir **oyun ağacı** (**game tree**) olarak çizilir. Kökte sıra MAX'tadır. Her hamle bir dal, her seviye bir oyuncunun sırasıdır. Yapraklarda oyunun sonucu, yani MAX açısından puan yazar.

**Minimax** algoritması bu ağacı karar ağacı gibi yapraklardan köke doğru çözer. Tek fark şans düğümlerinin yerini rakip düğümlerinin almasıdır:

1. Bir **MAX düğümünün** değeri, çocuklarının en büyüğüdür. Siz en iyi hamleyi yaparsınız.
2. Bir **MIN düğümünün** değeri, çocuklarının en küçüğüdür. Rakip de sizin için en kötü hamleyi yapar.

Aşağıdaki küçük ağaçta MAX'ın üç hamlesi var. Her birine MIN'in üç cevabı var. Ağaç iç içe listelerle yazılır: her iç liste bir MIN düğümü, her sayı bir yapraktır.

```python
def minimax(dugum, max_sirasi):
    if isinstance(dugum, int):           # yaprak: oyunun sonucu
        return dugum
    degerler = [minimax(cocuk, not max_sirasi) for cocuk in dugum]   # sıra el değiştirir
    return max(degerler) if max_sirasi else min(degerler)

oyun_agaci = [[3, 12, 8], [2, 4, 6], [14, 5, 2]]

print(minimax(oyun_agaci, True))                     # → 3
print([minimax(alt, False) for alt in oyun_agaci])   # → [3, 2, 2]
```

MIN düğümlerinin değerleri 3, 2 ve 2 çıktı. Her MIN düğümü, o daldaki en küçük yaprağı seçti. MAX bu üç değerden en büyüğünü, yani 3'ü seçer. Bu yüzden MAX'ın en iyi hamlesi soldaki daldır.

Dikkat edin: üçüncü dalda 14 gibi çok cazip bir yaprak var. Ama MIN bu dalda 2'yi seçeceği için MAX'ın oraya gitmesi kötü bir fikirdir. Minimax, "en iyi senaryoya" değil, "rakip en iyi oynarsa elde edeceğime" bakar.

<AiMinimaxAlphaBetaDiagram />

Minimax'in arkasında da von Neumann vardır. 1928'de yayımladığı "Zur Theorie der Gesellschaftsspiele" makalesinde, sonlu sayıda stratejisi olan iki kişilik sıfır toplamlı her oyunun bir minimax değeri olduğunu kanıtladı. Bu sonuç **minimax teoremi** (**minimax theorem**) olarak bilinir.

::: tip Akılda tutun
Minimax, rakibin her zaman en iyi cevabı vereceğini varsayar. MAX düğümünde en büyük, MIN düğümünde en küçük değer alınır. Karar ağacından tek farkı, şans düğümlerinin yerini rakip düğümlerinin almasıdır.
:::

::: warning Minimax rakibin hata yapabileceğini hesaba katmaz
Minimax, rakibin kusursuz oynadığını varsayar. Bu varsayım sizi kötü sürprizlerden korur, ama zayıf bir rakibe karşı fazla temkinli oynamanıza yol açabilir. Rakibin sık hata yaptığını biliyorsanız, MIN düğümlerini rakibin gerçek davranışını tahmin eden olasılıklarla değiştirmek daha çok kazandırabilir. Bu durumda problem yeniden bir beklenen fayda problemine dönüşür.
:::

## Alfa-beta budama

Minimax ağacın bütün yapraklarına bakar. Oysa bazı yapraklara bakmaya gerek yoktur. Ağacın ikinci dalını düşünün. MAX, birinci daldan en az 3 alabileceğini zaten biliyor. İkinci dalda MIN'in ilk yaprağı 2. Bu, MIN'in o dalda en fazla 2'ye izin vereceği demektir. Diğer yapraklar (4 ve 6) ne olursa olsun, MIN 2 ya da daha küçüğünü seçecektir. 2 ise 3'ten küçüktür. MAX bu dalı zaten seçmeyecektir. Bu yüzden 4 ve 6'ya bakmak boşunadır.

**Alfa-beta budama** (**alpha-beta pruning**) bu fikri sistemli hale getirir. Arama sırasında iki sayı taşınır:

- **Alfa** (α): MAX'ın o ana kadar garanti ettiği en iyi değer. Başta −∞'dur.
- **Beta** (β): MIN'in o ana kadar garanti ettiği en iyi (en küçük) değer. Başta +∞'dur.

Bir düğümde α ≥ β olursa, o düğümün kalan çocuklarına bakılmaz. Çünkü oyunculardan biri bu düğüme hiç gelmeyecektir.

```python
oyun_agaci = [[3, 12, 8], [2, 4, 6], [14, 5, 2]]
bakilan_yapraklar = []

def alfa_beta(dugum, max_sirasi, alfa, beta):
    if isinstance(dugum, int):
        bakilan_yapraklar.append(dugum)      # hangi yapraklara bakıldığını kaydet
        return dugum
    if max_sirasi:
        deger = float("-inf")
        for cocuk in dugum:
            deger = max(deger, alfa_beta(cocuk, False, alfa, beta))
            alfa = max(alfa, deger)          # MAX'ın garantisi yükseldi
            if alfa >= beta:
                break                        # MIN buraya gelmez: kalan çocukları buda
        return deger
    deger = float("inf")
    for cocuk in dugum:
        deger = min(deger, alfa_beta(cocuk, True, alfa, beta))
        beta = min(beta, deger)              # MIN'in garantisi düştü
        if alfa >= beta:
            break                            # MAX buraya gelmez: kalan çocukları buda
    return deger

print(alfa_beta(oyun_agaci, True, float("-inf"), float("inf")))   # → 3
print(bakilan_yapraklar)   # → [3, 12, 8, 2, 14, 5, 2]
```

Sonuç yine 3. Ama dokuz yaprak yerine yedi yaprağa bakıldı: ikinci daldaki 4 ve 6 hiç değerlendirilmedi. `float("-inf")` ve `float("inf")` Python'da eksi ve artı sonsuzu gösterir.

Küçük bir ağaçta iki yaprak az görünür. Ama gerçek oyunlarda kazanç çok büyüktür. Çocuklar iyi bir sırayla incelenirse, yani en iyi hamleler önce denenirse, alfa-beta aynı sürede minimax'in yaklaşık iki katı derinliğe inebilir. Fikir eskidir: John McCarthy'nin 1956 civarında önerdiği bilinir, Donald Knuth ve Ronald Moore 1975'te ayrıntılı bir çözümlemesini yayımladı. Üstelik sonuç, düz minimax'in sonucuyla her zaman aynıdır. Budama yalnızca kararı değiştiremeyecek dalları atar.

::: tip Akılda tutun
Alfa-beta budama, minimax ile aynı sonucu verir ama kararı etkileyemeyecek dallara bakmaz. Hamleler iyi sıralanırsa aynı sürede çok daha derine iner.
:::

### Gerçek oyunlarda: derinlik sınırı ve değerlendirme fonksiyonu

Satranç gibi bir oyunda ağaç oyunun sonuna kadar çizilemez. Olası oyunların sayısı akıl almaz ölçüde büyüktür. Bu yüzden arama belli bir derinlikte kesilir. Kesilen noktadaki konumlara, oyunun sonucunu tahmin eden bir **değerlendirme fonksiyonu** (**evaluation function**) puan verir. Örneğin taşların değerlerini toplayan basit bir fonksiyon. Bu fonksiyon, [Sezgisel arama](./heuristic-search) konusundaki sezgisel fonksiyonların oyunlardaki karşılığıdır.

IBM'in Deep Blue bilgisayarı Mayıs 1997'de, dünya satranç şampiyonu Garri Kasparov'u altı oyunluk bir maçta 3½–2½ yendi. Bu, bir bilgisayarın turnuva koşullarında bir dünya şampiyonunu maçta yendiği ilk seferdi. Deep Blue, minimax ailesinden bir aramayla en az 12 yarım hamle (**ply**) ileriye bakıyor, sonra konumları sezgisel bir değerlendirme fonksiyonuyla puanlıyordu. Oyun oynayan programların tarihi [Yapay zekanın tarihçesi](./history) konusunda anlatılır.

### Şans içeren oyunlar

Tavla gibi oyunlarda hem bir rakip hem de zar vardır. Bu oyunların ağacında üç tür düğüm bulunur: MAX, MIN ve şans. Şans düğümlerinin değeri, karar ağacındaki gibi beklenen değerle hesaplanır. Bu birleşik algoritmaya **expectiminimax** denir. Böylece bu sayfadaki iki fikir tek bir algoritmada buluşur: doğa için beklenen değer, rakip için en kötü durum, kendiniz için en iyi seçim.

| Düğüm türü | Kimin sırası? | Değeri |
| --- | --- | --- |
| Karar / MAX | Sizin | Çocukların en büyüğü |
| Şans | Doğanın (zar, hava) | Çocukların olasılıkla ağırlıklı ortalaması |
| MIN | Rakibin | Çocukların en küçüğü |

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Karar kuramı | Decision theory | Olasılıklar ile tercihleri birleştirip seçim üreten kuram |
| Fayda | Utility | Bir sonucun ajan için ne kadar iyi olduğunu gösteren sayı |
| Fayda fonksiyonu | Utility function | Her sonuca bir fayda değeri veren fonksiyon |
| Azalan marjinal fayda | Diminishing marginal utility | Her ek birimin faydasının bir öncekinden az olması |
| Beklenen fayda | Expected utility | Sonuçların faydalarının olasılıklarla ağırlıklı toplamı |
| En büyük beklenen fayda ilkesi | Maximum expected utility (MEU) | Beklenen faydası en büyük seçeneği seçme kuralı |
| Karar ağacı | Decision tree | Karar, şans ve sonuç düğümlerinden oluşan ağaç |
| Karar düğümü / şans düğümü | Decision node / chance node | Seçimi ajanın / dünyanın yaptığı düğüm |
| Geriye doğru çözme | Backward induction, rollback | Ağacı yapraklardan köke doğru değerlendirme |
| Kesin bilginin değeri | Value of perfect information | Kesin bilginin kararın değerine kattığı fark |
| Beklenti kuramı | Prospect theory | İnsanların kazanç ve kayıpları nasıl değerlendirdiğini anlatan kuram |
| Sıfır toplamlı oyun | Zero-sum game | Bir oyuncunun kazancının diğerinin kaybı olduğu oyun |
| Oyun ağacı | Game tree | Oyunun olası gidişlerini gösteren ağaç |
| Minimax | Minimax | Rakibin en iyi oynadığını varsayan oyun ağacı değerlendirmesi |
| Alfa-beta budama | Alpha-beta pruning | Kararı değiştiremeyecek dalları atlayan minimax iyileştirmesi |
| Değerlendirme fonksiyonu | Evaluation function | Oyun bitmeden bir konuma puan veren fonksiyon |
| Yarım hamle | Ply | Oyunculardan birinin yaptığı tek hamle |
| Expectiminimax | Expectiminimax | MAX, MIN ve şans düğümlerini birlikte değerlendiren algoritma |

## Özet

::: tip Özet
- Karar vermek, dünya hakkındaki bilgiyi (olasılıklar) ajanın tercihleriyle (fayda) birleştirmektir.
- Fayda, bir sonucun ajan için ne kadar iyi olduğunu gösteren sayıdır. Para ile fayda aynı şey değildir.
- Beklenen fayda = Σ olasılık × fayda. Rasyonel ajan beklenen faydası en büyük seçeneği seçer. Von Neumann ve Morgenstern (1944), tutarlı tercihlerin bu kuralla temsil edilebileceğini gösterdi.
- Karar ağaçları yapraklardan köke çözülür: şans düğümünde beklenen değer, karar düğümünde en büyük değer alınır. Bilginin değeri bu yolla hesaplanır.
- İnsanlar beklenen faydadan düzenli biçimde sapar. Allais paradoksu ve beklenti kuramı bunu gösterir.
- Rakip varsa minimax kullanılır: MAX düğümünde en büyük, MIN düğümünde en küçük değer alınır.
- Alfa-beta budama, minimax ile aynı sonucu daha az düğüme bakarak bulur. Gerçek oyunlarda arama bir derinlikte kesilir ve konumlar değerlendirme fonksiyonuyla puanlanır.
:::

## Kaynaklar

- [Stanford Encyclopedia of Philosophy: Normative Theories of Rational Choice: Expected Utility](https://plato.stanford.edu/entries/rationality-normative-utility/)
- [Stanford Encyclopedia of Philosophy: Decision Theory](https://plato.stanford.edu/entries/decision-theory/)
- [Wikipedia: St. Petersburg paradox](https://en.wikipedia.org/wiki/St._Petersburg_paradox)
- [Wikipedia: Minimax](https://en.wikipedia.org/wiki/Minimax)
- [Wikipedia: Alpha–beta pruning](https://en.wikipedia.org/wiki/Alpha%E2%80%93beta_pruning)
- [Wikipedia: Deep Blue versus Garry Kasparov](https://en.wikipedia.org/wiki/Deep_Blue_versus_Garry_Kasparov)
