---
title: Tümevarımlı akıl yürütme (Inductive Reasoning)
description: Tümevarımın tanımı ve türleri, güçlü ve zayıf tümevarım, örneklem ve temsil, Hume'un tümevarım sorunu, Python ile örneklerden genel kural öğrenmek ve olasılık tahmin etmek, makine öğrenmesi ve tümevarımsal yanlılık, aşırı uyum, veri önyargısı ve tümdengelim ile abdüksiyonla karşılaştırma.
---

# Tümevarımlı akıl yürütme (Inductive Reasoning)

Tümevarım (**induction**), tek tek gözlemlerden genel bir kurala varmaktır: "Gördüğüm bütün kuğular beyazdı. O halde bütün kuğular beyazdır." Bu tür bir sonuç kesin değildir; yarın siyah bir kuğu görebilirsiniz. Yine de insanlar dünyayı büyük ölçüde böyle öğrenir. Bu sayfada tümevarımın nasıl çalıştığını, neden hiçbir zaman kesin olamadığını ve makine öğrenmesinin neden temelde bir tümevarım makinesi olduğunu göreceksiniz.

::: info Bu konuda
- Tümevarım nedir, tümdengelimden nasıl ayrılır?
- Tümevarımın türleri: genelleme, istatistiksel çıkarım, tahmin, benzetme
- Güçlü ve zayıf tümevarım: örneklem büyüklüğü ve temsil
- Hume'un tümevarım sorunu
- Python ile örneklerden genel kural çıkarmak
- Gözlem sayısı arttıkça güven nasıl artar?
- Makine öğrenmesi: genelleme, tümevarımsal yanlılık, aşırı uyum
- Önyargılı veri, önyargılı kural
- Tümdengelim ve abdüksiyonla karşılaştırma
:::

## Tümevarım nedir?

Yeni bir şehre taşındığınızı düşünün. İlk hafta her sabah 8.15 otobüsü durağa 8.17'de geliyor. İkinci hafta da öyle. Üçüncü haftanın pazartesi günü durağa 8.16'da çıkarsınız. Kimse size otobüsün iki dakika geciktiğini söylemedi. Bunu gözlemlerinizden siz çıkardınız.

Bu düşünce biçimine **tümevarım** (**induction**) ya da **tümevarımlı akıl yürütme** (**inductive reasoning**) denir. Tümevarımda tek tek gözlemlerden genel bir kurala ya da henüz görülmemiş bir durum hakkında bir tahmine varırsınız.

| | Örnek |
| --- | --- |
| Gözlem 1 | Pazartesi otobüs 8.17'de geldi. |
| Gözlem 2 | Salı otobüs 8.17'de geldi. |
| ... | ... |
| Gözlem 10 | İkinci cuma otobüs 8.17'de geldi. |
| **Sonuç** | Otobüs genellikle 8.17'de gelir. |

Bu sonuç kesin değildir. Yarın trafik olabilir, şoför değişebilir, sefer saati değiştirilebilir. Ama gözlemleriniz arttıkça sonuca daha çok güvenirsiniz. Tümevarımın ayırt edici özelliği budur:

> Öncüller doğru olsa bile sonuç yanlış **olabilir**. Öncüller sonucu yalnızca **olası** kılar.

[Tümdengelimde](./deductive-reasoning) durum tam tersidir: öncüller doğruysa sonuç kesinlikle doğrudur. Tümevarım bu kesinlikten vazgeçer. Karşılığında öncüllerde hiç bulunmayan bir şeyi, yani genel bir kuralı önerir. Ne kadar otobüs gözlerseniz gözleyin, "otobüs genellikle 8.17'de gelir" cümlesi hiçbir gözlemin içinde yazılı değildir. Onu siz eklersiniz.

::: tip Akılda tutun
Tümevarım, örneklerden genel bir kural ya da tahmin çıkarır. Sonuç olasıdır, kesin değildir; ama öncüllerde bulunmayan yeni bir bilgi taşır.
:::

## Tümevarımın türleri

"Tümevarım" sözcüğü, birbirine benzeyen birkaç düşünce biçimini kapsar:

| Tür | Ne yapar? | Örnek |
| --- | --- | --- |
| Genelleme (**generalization**) | Gözlenen örneklerden bütün gruba geçer | Gördüğüm bütün kuğular beyazdı. O halde bütün kuğular beyazdır. |
| İstatistiksel çıkarım (**statistical inference**) | Bir örneklemdeki oranı bütün topluma taşır | Ankette 1000 kişinin %60'ı A'yı seçti. O halde seçmenlerin yaklaşık %60'ı A'yı seçer. |
| Tahmin (**prediction**) | Geçmiş örneklerden gelecekteki bir durumu kestirir | Otobüs iki haftadır 8.17'de geliyor. O halde yarın da 8.17'de gelir. |
| Benzetme (**analogy**) | Birbirine benzeyen iki şeyden birinin özelliğini ötekine taşır | Bu ilaç farelerde tansiyonu düşürdü. İnsanda da düşürebilir. |
| Nedensel çıkarım (**causal inference**) | Birlikte görülen iki olaydan neden-sonuç ilişkisine geçer | Her kahve içtiğimde uykum kaçıyor. O halde kahve uykumu kaçırıyor. |

Hepsinin ortak noktası aynıdır: gözlenenden gözlenmeyene bir sıçrama yapılır. Bu sıçramanın ne kadar güvenilir olduğu, gözlemlerin sayısına ve niteliğine bağlıdır.

::: warning Birlikte görülmek, neden olmak demek değildir
Nedensel çıkarım tümevarımın en kaygan türüdür. Dondurma satışları arttığında boğulma olayları da artar. Ama dondurma boğulmaya yol açmaz. İkisinin de ortak nedeni sıcak havadır: insanlar hem daha çok dondurma yer hem daha çok denize girer. İki şeyin birlikte değişmesine **ilinti** (**correlation**) denir. İlinti tek başına **nedensellik** (**causation**) kanıtı değildir.
:::

## Güçlü ve zayıf tümevarım

Tümdengelimde bir çıkarım ya geçerlidir ya geçersiz. Tümevarımda ise bir ölçek vardır: bir çıkarım **daha güçlü** (**stronger**) ya da **daha zayıf** (**weaker**) olabilir. Güçlü bir tümevarımda, öncüller doğruysa sonucun doğru olma olasılığı yüksektir.

Bir tümevarımın gücünü belirleyen başlıca etkenler şunlardır:

| Etken | Zayıf örnek | Güçlü örnek |
| --- | --- | --- |
| **Örneklem büyüklüğü** | 3 kişiye sordum, hepsi bu filmi beğendi. | 3000 kişiye sordum, %85'i beğendi. |
| **Temsil gücü** | Yalnızca bir üniversitenin öğrencilerine sordum. | Farklı yaş, bölge ve meslekten insanlara sordum. |
| **Çeşitlilik** | Bütün ölçümler aynı gün, aynı saatte yapıldı. | Ölçümler farklı mevsimlerde, farklı saatlerde yapıldı. |
| **Karşı örnek araması** | Yalnızca kuralı destekleyen örneklere baktım. | Kuralı bozacak örnekleri özellikle aradım. |

Gözlem yapılan gruba **örneklem** (**sample**), sonucun hakkında konuştuğu bütün gruba **evren** ya da **topluluk** (**population**) denir. İyi bir tümevarım için örneklemin evreni **temsil etmesi** (**representative**) gerekir. Yalnızca İstanbul'da yapılan bir anket Türkiye'nin tamamı hakkında güvenilir bir şey söylemeyebilir.

::: tip Akılda tutun
Tümevarımın gücü örneklemin büyüklüğüne, çeşitliliğine ve evreni ne kadar temsil ettiğine bağlıdır. Az ya da tek tip örnekten yapılan genelleme zayıftır.
:::

## Siyah kuğu ve Hume'un tümevarım sorunu

Avrupalılar yüzyıllar boyunca yalnızca beyaz kuğu gördü. "Bütün kuğular beyazdır" cümlesi, binlerce gözlemle desteklenen güçlü bir tümevarım gibi görünüyordu. Sonra 1697'de Willem de Vlamingh yönetimindeki Hollandalı bir keşif ekibi, Batı Avustralya'da siyah kuğular gördü. Tek bir gözlem, binlerce gözlemin desteklediği genellemeyi çürüttü.

Bu örnek tümevarımın temel zayıflığını gösterir: **hiçbir sayıda olumlu örnek, genel bir kuralı kesin olarak kanıtlayamaz**. Ama tek bir karşı örnek onu çürütebilir.

İskoç filozof David Hume, bu sorunu daha da derine taşıdı. *A Treatise of Human Nature* (1739) ve daha kısa biçimde *An Enquiry Concerning Human Understanding* (1748) adlı eserlerinde şu soruyu sordu: Geleceğin geçmişe benzeyeceğine neden inanıyoruz?

Hume'un düşüncesi kabaca şöyledir:

1. Tümevarım, "gelecek geçmişe benzer" varsayımına dayanır.
2. Bu varsayımı tümdengelimle kanıtlayamayız. Geleceğin geçmişten farklı olması mantıksal bir çelişki değildir.
3. Bu varsayımı tümevarımla da kanıtlayamayız. "Geçmişte gelecek hep geçmişe benzedi, o halde benzemeye devam edecek" demek, kanıtlamaya çalıştığımız şeyi zaten varsaymaktır. Bu bir döngüdür.

Bu soruya **tümevarım sorunu** (**problem of induction**) denir. Felsefede bugün de tartışılır ve herkesin kabul ettiği bir çözümü yoktur. Ama pratikte insanlar ve makineler tümevarım kullanmaya devam eder. Çünkü başka bir seçenek yoktur: deneyimden öğrenmenin tek yolu budur.

::: warning "Matematiksel tümevarım" bir tümevarım değildir
Okulda öğrenilen **matematiksel tümevarım** (**mathematical induction**), adı aynı olsa da bir tümdengelim yöntemidir. "Önerme 1 için doğrudur; n için doğruysa n + 1 için de doğrudur; o halde bütün doğal sayılar için doğrudur." Bu bir kanıttır ve sonuç kesindir. Bu sayfada anlatılan tümevarım ise örneklerden genelleme yapan, sonucu kesin olmayan akıl yürütmedir. Adlarının benzemesi tarihsel bir rastlantıdır.
:::

::: tip Akılda tutun
Olumlu örnekler bir kuralı destekler ama kanıtlamaz. Tek bir karşı örnek onu çürütebilir.
:::

## Python ile örneklerden genel kural çıkarmak

Şimdi bir bilgisayara tümevarım yaptıralım. Bir arkadaş grubu, hangi günlerin piknik için iyi olduğunu not etmiş olsun. Her gün için üç özellik kaydedilmiş: hava, sıcaklık ve rüzgar. Bir de o günün piknik için iyi olup olmadığı. Bu notlara **eğitim örnekleri** (**training examples**) denir:

| Gün | Hava | Sıcaklık | Rüzgar | Piknik için iyi mi? |
| --- | --- | --- | --- | --- |
| 1 | güneşli | ılık | hafif | Evet |
| 2 | güneşli | ılık | sert | Evet |
| 3 | yağmurlu | soğuk | sert | Hayır |
| 4 | güneşli | soğuk | sert | Evet |

Amacımız bu örneklerden genel bir kural çıkarmaktır. Bu kurala **hipotez** (**hypothesis**) diyeceğiz. Yöntem çok basittir:

1. İlk olumlu örneği olduğu gibi hipotez olarak alın.
2. Her yeni olumlu örnekte, hipotezle aynı olan özellikleri koruyun. Farklı olanların yerine `"?"` yazın. `"?"`, "bu özellik ne olursa olsun" demektir.
3. Olumsuz örnekleri bu basit yöntemde atlayın.

Bu yöntem, makine öğrenmesi ders kitaplarında **Find-S** adıyla anlatılan algoritmanın sadeleştirilmiş bir halidir:

```python
ornekler = [
    ({"hava": "güneşli", "sicaklik": "ılık", "ruzgar": "hafif"}, True),
    ({"hava": "güneşli", "sicaklik": "ılık", "ruzgar": "sert"}, True),
    ({"hava": "yağmurlu", "sicaklik": "soğuk", "ruzgar": "sert"}, False),
    ({"hava": "güneşli", "sicaklik": "soğuk", "ruzgar": "sert"}, True),
]

def genellestir(ornekler):
    hipotez = None
    for ozellikler, piknik_iyi in ornekler:
        if not piknik_iyi:
            continue                      # bu basit yöntem olumsuz örnekleri atlar
        if hipotez is None:
            hipotez = dict(ozellikler)    # ilk olumlu örneği olduğu gibi al
        else:
            for ad, deger in ozellikler.items():
                if hipotez[ad] != deger:
                    hipotez[ad] = "?"     # farklı değerler görüldü: "ne olursa"
        print(hipotez)
    return hipotez

hipotez = genellestir(ornekler)
# → {'hava': 'güneşli', 'sicaklik': 'ılık', 'ruzgar': 'hafif'}
# → {'hava': 'güneşli', 'sicaklik': 'ılık', 'ruzgar': '?'}
# → {'hava': 'güneşli', 'sicaklik': '?', 'ruzgar': '?'}
```

Program her olumlu örnekten sonra hipotezi yazdırır. Adım adım ne olduğuna bakalım:

| Adım | Örnek | Hipotez | Ne oldu? |
| --- | --- | --- | --- |
| 1 | güneşli, ılık, hafif (Evet) | güneşli, ılık, hafif | İlk olumlu örnek olduğu gibi alındı. |
| 2 | güneşli, ılık, sert (Evet) | güneşli, ılık, **?** | Rüzgar farklı: "rüzgar önemli değil" sonucuna varıldı. |
| 3 | yağmurlu, soğuk, sert (Hayır) | değişmedi | Olumsuz örnek atlandı. |
| 4 | güneşli, soğuk, sert (Evet) | güneşli, **?**, ? | Sıcaklık farklı: "sıcaklık önemli değil" sonucuna varıldı. |

Sonunda program şu genel kurala vardı: **"Hava güneşliyse piknik için iyi bir gündür."** Bu kural hiçbir örnekte açıkça yazılı değildi. Program onu dört örnekten tümevarımla çıkardı.

### Kuralı yeni günlere uygulamak

Tümevarımın amacı, görülmemiş durumlar hakkında tahmin yapmaktır. Aşağıdaki fonksiyon, hipotezin bir günü "iyi" sayıp saymadığını söyler. `"?"` olmayan her özellik, günün özelliğiyle aynı olmalıdır:

```python
hipotez = {"hava": "güneşli", "sicaklik": "?", "ruzgar": "?"}

def tahmin_et(hipotez, ozellikler):
    for ad, deger in hipotez.items():
        if deger != "?" and ozellikler[ad] != deger:
            return False          # şartlardan biri tutmadı
    return True                   # bütün şartlar tuttu

print(tahmin_et(hipotez, {"hava": "güneşli", "sicaklik": "soğuk", "ruzgar": "hafif"}))   # → True
print(tahmin_et(hipotez, {"hava": "bulutlu", "sicaklik": "ılık", "ruzgar": "hafif"}))    # → False
print(tahmin_et(hipotez, {"hava": "güneşli", "sicaklik": "ılık", "ruzgar": "fırtına"}))  # → True
```

İlk gün tabloda yoktu. Hava güneşli olduğu için program onu "iyi" saydı. İkinci gün bulutlu olduğu için "iyi değil" dedi. Program hiç bulutlu gün görmemişti; bu tahmin de bir genellemedir.

Üçüncü güne dikkat edin. Hava güneşli ama fırtına var. Program "iyi" diyor. Gerçekte fırtınalı bir günde piknik yapılmaz. Bu, **karşı örnektir**: hipotez yanlış bir tahmin yaptı. Neden? Çünkü eğitim örneklerinde hiç fırtına yoktu. Program "rüzgar önemli değil" sonucuna, yalnızca hafif ve sert rüzgarı gördüğü için varmıştı.

<AiInductionLearningDiagram />

::: warning Öğrenilen kural, görülen örneklerden daha akıllı olamaz
Bir tümevarım programı yalnızca örneklerinde gördüklerinden genelleme yapabilir. Fırtınalı bir gün görmediyse, fırtınanın önemli olduğunu öğrenemez. Eğitim örneklerinin, programın karşılaşacağı durumları ne kadar iyi temsil ettiği, öğrenilen kuralın kalitesini doğrudan belirler.
:::

::: tip Akılda tutun
Tümevarım programı örneklerin ortak noktasını genel bir kurala çevirir. Kural, hiç görülmemiş durumlarda yanlış çıkabilir.
:::

## Gözlem arttıkça güven artar, ama hiçbir zaman kesinleşmez

Bir kuralın kesin olmadığını kabul ettikten sonra şu soru gelir: Ona ne kadar güvenmeliyiz? Bunu bir olasılıkla ifade edebilirsiniz.

Bir göl kenarında kuğu sayıyor olun. Şimdiye kadar `n` kuğu gördünüz ve hepsi beyazdı. Bir sonraki kuğunun da beyaz olma olasılığını nasıl tahmin edersiniz? Fransız matematikçi Pierre-Simon Laplace'ın adıyla anılan basit bir formül, **ardışıklık kuralı** (**rule of succession**) şunu önerir:

> Tahmini olasılık = (beyaz kuğu sayısı + 1) / (toplam kuğu sayısı + 2)

Formüldeki `+1` ve `+2`, hiç gözlem yokken bile "yarı yarıya" bir başlangıç tahmini verir ve tahminin hiçbir zaman tam 0 ya da 1 olmasını engeller:

```python
def tahmini_olasilik(beyaz, toplam):
    return (beyaz + 1) / (toplam + 2)

for n in [0, 3, 10, 100, 1000]:
    print(n, round(tahmini_olasilik(n, n), 4))
# → 0 0.5
# → 3 0.8
# → 10 0.9167
# → 100 0.9902
# → 1000 0.999

print(round(tahmini_olasilik(1000, 1001), 4))   # bir siyah kuğu görüldü → 0.998
```

Döngü, her seferinde bütün kuğuların beyaz olduğu durumu hesaplar. Hiç kuğu görmeden tahmin 0.5'tir: hiçbir fikriniz yoktur. Üç beyaz kuğudan sonra 0.8'e, bin beyaz kuğudan sonra 0.999'a çıkar. Ama hiçbir zaman 1 olmaz. Son satırda bir siyah kuğu eklenince tahmin 0.998'e düşer.

Bu küçük örnek, tümevarımın iki özelliğini sayılarla gösterir:

- **Güven, kanıtla birlikte artar.** Ne kadar çok örnek görürseniz tahmininize o kadar güvenirsiniz.
- **Kesinlik hiçbir zaman gelmez.** Sonuç her zaman yeni bir gözlemle değişebilir. Yani tümevarım **monoton değildir** (**non-monotonic**): yeni bilgi eski bir sonucu zayıflatabilir ya da geri aldırabilir.

::: tip Akılda tutun
Tümevarımda güven bir olasılıktır. Olumlu örnekler onu 1'e yaklaştırır ama hiçbir zaman 1 yapmaz.
:::

## Makine öğrenmesi: tümevarımın makinesi

**Makine öğrenmesi** (**machine learning**), bilgisayarın kuralları bir insandan almak yerine örneklerden kendisinin çıkardığı yapay zeka yaklaşımıdır. Bu tanım, tümevarımın tanımıyla neredeyse aynıdır. Yukarıdaki piknik programı, küçük bir makine öğrenmesi programıdır.

Gerçek sistemler aynı fikri çok daha büyük ölçekte uygular:

| Uygulama | Eğitim verisi | Öğrenilen genel kural |
| --- | --- | --- |
| E-posta filtresi | Binlerce "istenmeyen" ve "normal" e-posta | Hangi özellikler bir e-postayı istenmeyen yapar? |
| Görüntü tanıma | Etiketlenmiş milyonlarca fotoğraf | Bir fotoğrafta kedi olduğunu gösteren desenler nelerdir? |
| Film önerisi | Kullanıcıların izleme geçmişi | Bu filmi beğenenler başka neyi beğenir? |
| Büyük dil modeli (**LLM**) | Çok büyük miktarda metin | Bir cümlede hangi sözcükten sonra hangi sözcük gelir? |

Bu örneklerin hepsinde aynı adımlar vardır. Program bir **eğitim verisi** (**training data**) ile beslenir. Verideki örüntülerden genel bir **model** (**model**) çıkarır. Sonra bu modeli daha önce hiç görmediği verilere uygular. Görülmemiş verilerde doğru tahmin yapabilmeye **genelleme** (**generalization**) denir. Makine öğrenmesinin asıl amacı budur.

Bu yaklaşımın yapay zekanın gelişimindeki yeri [istatistiksel yapay zeka](./statistical-ai), [bağlantıcı yapay zeka](./connectionist-ai) ve [yapay zekanın evrimi](./evolution) sayfalarında anlatılır. Kendi deneyiminden öğrenen ajanlar ise [öğrenen ajanlar](./learning-agents) sayfasındadır.

### Ezberlemek öğrenmek değildir

Bir programın örnekleri yalnızca ezberlediğini düşünün. Gördüğü her günü bir sözlükte saklasın, yeni bir gün sorulunca sözlüğe baksın:

```python
ezber = {
    ("güneşli", "ılık", "hafif"): True,
    ("güneşli", "ılık", "sert"): True,
    ("yağmurlu", "soğuk", "sert"): False,
    ("güneşli", "soğuk", "sert"): True,
}

print(ezber.get(("güneşli", "ılık", "hafif")))   # → True
print(ezber.get(("güneşli", "soğuk", "hafif")))  # → None
```

`get`, anahtar sözlükte yoksa `None` döndürür. Bu program eğitim örneklerinde hiç hata yapmaz. Ama "güneşli, soğuk, hafif" gibi daha önce görmediği bir gün sorulunca hiçbir şey söyleyemez. Tümevarım yapmadığı için genelleme de yapamaz.

### Tümevarımsal yanlılık

Piknik programı neden "hava güneşliyse iyi" kuralını seçti? Aynı dört örneğe uyan başka kurallar da vardı. Örneğin "hava yağmurlu değilse iyi" ya da "1., 2. ve 4. günler iyi, başka hiçbir gün iyi değil". Program bunlardan birini seçmek zorundaydı ve seçimi, kendi yapısına gömülü bir tercihle yaptı: yalnızca özellik değerlerini ya da `"?"` işaretini kullanan, tek bir şart listesi biçiminde kurallar.

Bir öğrenme algoritmasının, veriye eşit derecede uyan kurallar arasından birini seçmesini sağlayan varsayımlara **tümevarımsal yanlılık** (**inductive bias**) denir. Bilgisayar bilimci Tom Mitchell, 1980'de yayımladığı bir raporda bu varsayımlar olmadan öğrenmenin imkansız olduğunu savundu. Hiçbir varsayımı olmayan bir program, gördüğü örneklerin dışında hiçbir şey hakkında tahmin yapamaz; tıpkı yukarıdaki ezberci gibi.

En bilinen tümevarımsal yanlılık, **Ockham'ın usturası** (**Occam's razor**) adıyla bilinen ilkedir: veriye uyan açıklamalar arasından en sadesini seçin. Piknik programı da en sade genellemeyi seçmeye çalışır.

::: tip Akılda tutun
Her öğrenme algoritmasının, aynı veriye uyan kurallar arasından seçim yapmasını sağlayan bir yanlılığı vardır. Yanlılık olmadan genelleme yapılamaz.
:::

### Aşırı uyum

Tümevarımın makine öğrenmesindeki en büyük tuzağı **aşırı uyumdur** (**overfitting**). Bir model, eğitim verisindeki gerçek örüntüyle birlikte rastlantısal gürültüyü de öğrenirse aşırı uyum olur. Böyle bir model eğitim verisinde kusursuz görünür ama yeni verilerde kötü tahmin yapar.

<AiOverfittingDiagram />

Soldaki sade model noktaların genel eğilimini yakalar. Noktaların hepsinden geçmez ama yeni bir nokta geldiğinde ona yakın bir tahmin yapar. Sağdaki karmaşık model ise her noktadan geçmek için kıvrılır. Eğitim verisinde hatası sıfırdır. Ama iki nokta arasına düşen yeni bir veriyi çok yanlış tahmin eder.

::: warning Eğitim verisindeki başarı, gerçek başarı değildir
Bir modelin kaç örneği doğru bildiğini, onu eğittiğiniz örneklerle ölçerseniz kendinizi kandırırsınız. Ezberci de bu ölçüte göre kusursuzdur. Bu yüzden makine öğrenmesinde veri ikiye ayrılır: model **eğitim verisiyle** öğrenir, **test verisiyle** (**test data**) sınanır. Test verisi, modelin eğitim sırasında hiç görmediği örneklerden oluşur ve gerçek genelleme başarısını ölçer.
:::

::: tip Akılda tutun
İyi bir model örnekleri ezberlemez, onların arkasındaki örüntüyü öğrenir. Başarısı, hiç görmediği verilerle ölçülür.
:::

## Önyargılı veri, önyargılı kural

Tümevarımın sonucu, örneklerinden daha iyi olamaz. Bu kural, makine öğrenmesinde ciddi toplumsal sonuçlar doğurabilir.

::: danger Veri geçmişi yansıtır; geçmiş adil değilse model de adil olmaz
Bir şirketin, geçmişteki işe alım kararlarından öğrenen bir özgeçmiş eleme sistemi kurduğunu düşünün. Geçmişte belirli bir gruptan çok az kişi işe alınmışsa, sistem bu örüntüyü "başarılı aday" kuralı olarak öğrenebilir. Sonra aynı gruptan gelen yeni adayları, nitelikleri ne olursa olsun, düşük puanlayabilir. Bu tür önyargı (**bias**), veride kimsenin fark etmediği biçimde gizli olabilir ve model onu kararlarına taşır. Eğitim verisinin kimleri, hangi oranda temsil ettiği denetlenmeli; modelin kararları farklı gruplar için ayrı ayrı ölçülmelidir. Bu konular [etik](./ethics) ve [sorumlu yapay zeka](./responsible-ai) sayfalarında ayrıntılı ele alınır.
:::

::: tip Akılda tutun
Tümevarım geçmişteki örüntüleri geleceğe taşır. Geçmişteki haksızlıklar da bu örüntülerin içindedir.
:::

## Tümdengelim ve abdüksiyonla karşılaştırma

Tümevarımı, öteki iki akıl yürütme türüyle yan yana koyalım. Felsefeci Charles Sanders Peirce'ün 1878'de kullandığı torba fasulye örneğinde üç cümle vardır: kural ("bu torbadaki bütün fasulyeler beyaz"), vaka ("bu fasulyeler bu torbadan") ve sonuç ("bu fasulyeler beyaz"). Tümevarım, vaka ile sonucu bilip kuralı çıkarır: "Torbadan aldığım bu fasulyelerin hepsi beyaz. O halde torbadakilerin hepsi beyazdır."

<AiReasoningTypesDiagram />

| | Tümdengelim | **Tümevarım** | Abdüksiyon |
| --- | --- | --- | --- |
| Yönü | Genel kuraldan tek tek durumlara | **Örneklerden genel kurala** | Gözlemden onu açıklayan nedene |
| Sonuç | Öncüller doğruysa kesin | **Olası**; örnek arttıkça güçlenir | Olası; en iyi açıklama yanlış çıkabilir |
| Yeni bilgi | Eklemez | **Ekler**: genel bir kural | Ekler: bir neden |
| Yeni bilgi gelince | Eski sonuç kalır (monoton) | **Eski sonuç zayıflayabilir** | Eski açıklama terk edilebilir |
| Tipik soru | "Bu kuraldan ne çıkar?" | **"Bu örneklerde hangi kural var?"** | "Bunun nedeni ne olabilir?" |
| Yapay zekada | Teorem ispatlayıcılar, kural tabanlı sistemler | **Makine öğrenmesi** | Teşhis, hata ayıklama |

Tümevarım ile [abdüksiyon](./abductive-reasoning) sık karıştırılır, çünkü ikisi de kesin olmayan ve yeni bilgi ekleyen çıkarımlardır. Fark, ne aradıklarındadır. Tümevarım çok sayıda örnekte **tekrar eden bir örüntü** arar: "kuğular genellikle beyazdır". Abdüksiyon ise tek bir gözlem için **bir açıklama** arar: "bu çimen ıslak, çünkü gece yağmur yağmış olmalı".

[Tümdengelim](./deductive-reasoning) ile tümevarım ise birbirini tamamlar. Tümevarım, örneklerden genel bir kural çıkarır. Tümdengelim, bu kuralı yeni bir duruma uygular. Piknik örneğinde program önce dört örnekten "hava güneşliyse iyi" kuralını tümevarımla çıkardı. Sonra `tahmin_et` fonksiyonu, bu kuralı yeni günlere tümdengelimle uyguladı.

::: tip Akılda tutun
Tümevarım örneklerden kural çıkarır, tümdengelim kuralı yeni duruma uygular, abdüksiyon gözlemi açıklayan nedeni arar.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Tümevarım | Induction | Örneklerden genel kurala ya da tahmine varan, sonucu olası olan çıkarım. |
| Genelleme | Generalization | Gözlenen örneklerden bütün gruba geçmek; makine öğrenmesinde görülmemiş veride doğru tahmin. |
| İstatistiksel çıkarım | Statistical inference | Örneklemdeki oranı evrene taşımak. |
| Benzetme | Analogy | Benzer iki şeyden birinin özelliğini ötekine taşımak. |
| İlinti | Correlation | İki şeyin birlikte değişmesi. |
| Nedensellik | Causation | Birinin ötekine yol açması. |
| Örneklem | Sample | Gözlem yapılan grup. |
| Evren, topluluk | Population | Sonucun hakkında konuştuğu bütün grup. |
| Temsil eden örneklem | Representative sample | Evrenin özelliklerini yansıtan örneklem. |
| Tümevarım sorunu | Problem of induction | Hume'un, tümevarımın mantıksal olarak gerekçelendirilemeyeceği tezi. |
| Matematiksel tümevarım | Mathematical induction | Adı benzese de kesin sonuç veren bir tümdengelim kanıt yöntemi. |
| Hipotez | Hypothesis | Örneklerden çıkarılan aday genel kural. |
| Eğitim verisi | Training data | Modelin öğrendiği örnekler. |
| Test verisi | Test data | Modelin hiç görmediği, başarısını ölçmek için ayrılan örnekler. |
| Ardışıklık kuralı | Rule of succession | Laplace'ın `(s + 1) / (n + 2)` tahmini. |
| Tümevarımsal yanlılık | Inductive bias | Algoritmanın veriye uyan kurallar arasından seçim yapmasını sağlayan varsayımlar. |
| Ockham'ın usturası | Occam's razor | Veriye uyan açıklamalar arasından en sadesini seçme ilkesi. |
| Aşırı uyum | Overfitting | Modelin gürültüyü de öğrenip yeni veride kötüleşmesi. |
| Monoton olmayan | Non-monotonic | Yeni bilginin eski sonucu geri aldırabildiği akıl yürütme. |

## Özet

::: tip Özet
- Tümevarım, örneklerden genel bir kural ya da tahmin çıkarır. Sonuç olasıdır ama öncüllerde bulunmayan yeni bilgi taşır.
- Türleri: genelleme, istatistiksel çıkarım, tahmin, benzetme ve nedensel çıkarım. İlinti nedensellik değildir.
- Tümevarımın gücü örneklem büyüklüğüne, çeşitliliğe ve temsil gücüne bağlıdır.
- Olumlu örnekler bir kuralı kanıtlamaz; tek bir karşı örnek (1697'deki siyah kuğular) onu çürütebilir.
- Hume (1739, 1748), geleceğin geçmişe benzeyeceği varsayımının gerekçelendirilemeyeceğini savundu.
- Matematiksel tümevarım, adına rağmen bir tümdengelim yöntemidir.
- Makine öğrenmesi büyük ölçekli tümevarımdır: eğitim verisinden model çıkarır ve görülmemiş verilere genelleme yapar.
- Tümevarımsal yanlılık olmadan genelleme yapılamaz. Aşırı uyum, gürültünün de öğrenilmesidir.
- Önyargılı veri önyargılı model üretir.
- Tümevarım örüntü arar, abdüksiyon açıklama arar, tümdengelim kuralı uygular.
:::

## Kaynaklar

- [Stanford Encyclopedia of Philosophy: The Problem of Induction](https://plato.stanford.edu/entries/induction-problem/)
- [Wikipedia: Inductive reasoning](https://en.wikipedia.org/wiki/Inductive_reasoning)
- [Wikipedia: Black swan theory](https://en.wikipedia.org/wiki/Black_swan_theory)
- [Wikipedia: Inductive bias](https://en.wikipedia.org/wiki/Inductive_bias)
- [Wikipedia: Rule of succession](https://en.wikipedia.org/wiki/Rule_of_succession)
- [Wikipedia: Overfitting](https://en.wikipedia.org/wiki/Overfitting)
