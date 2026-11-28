---
title: Fayda tabanlı ajanlar (Utility-Based Agents)
description: Hedefin yetmediği durumlar, fayda ve fayda fonksiyonu, fayda tabanlı ajanın yapısı, halılı ızgarada en faydalı yolu bulan Python kodu, ağırlıkların kararı nasıl değiştirdiği, belirsizlik altında beklenen fayda ve pil kararı örneği, riskten kaçınma, birden çok ölçütü birleştirmek, yanlış yazılmış fayda fonksiyonlarının tehlikesi.
---

# Fayda tabanlı ajanlar (Utility-Based Agents)

Fayda tabanlı ajan (**utility-based agent**), olası sonuçları bir sayıyla puanlayan ve puanı en yüksek olanı seçen ajandır. Hedef tabanlı ajan "hedefe ulaşıyor mu?" sorusuna evet ya da hayır der. Fayda tabanlı ajan ise "ne kadar iyi?" diye sorar ve iki iyi seçenek arasında da ayrım yapabilir. Bu sayfada [Hedef tabanlı ajanlar](./goal-based-agents) konusundaki ızgara robotuna halılı bir zemin ve azalan bir pil vereceksiniz. Robot artık yalnızca istasyona varmayı değil, oraya en az bedelle ve en az riskle varmayı hesaplayacak.

::: info Bu konuda
- Hedefin "evet ya da hayır" cevabı neden yetmez?
- Fayda ve fayda fonksiyonu nedir?
- Fayda tabanlı ajanın yapısı
- Halılı ızgarada en faydalı yolu bulmak (Python)
- Ağırlıklar: zamanı ne kadar önemsediğiniz kararı nasıl değiştirir?
- Belirsizlik altında beklenen fayda ve pil kararı
- Ortalamanın gizlediği risk
- Fayda fonksiyonunu kim yazar ve yanlış yazılırsa ne olur?
:::

## Hedef yetmediğinde

Önceki konudaki ızgarada robot, şarj istasyonuna giden 10 adımlık bir plan buldu. Şimdi evin ortasındaki iki kareye halı serildiğini düşünün. Robot halının üzerinde ilerlerken fırçaları daha zor döner ve daha çok pil harcar. Varsayalım ki:

- Zemine (`.`) girmek **1** birim enerji harcar.
- Halıya (`~`) girmek **3** birim enerji harcar.

Halı, önceki planın tam üzerindedir: `(1, 2)` ve `(2, 2)` kareleri.

```text
       0 1 2 3 4
     0 R . . # Ş
     1 . # ~ # .
     2 . # ~ # .
     3 . # . . .
     4 . . . . .
```

Artık istasyona giden iki makul yol vardır:

| Yol | Adım | Enerji |
| --- | --- | --- |
| Kısa yol: halının üzerinden | 10 | 8 zemin + 2 halı = 8 × 1 + 2 × 3 = 14 |
| Uzun yol: sol sütundan aşağı, en alt sıradan dolaşarak | 12 | 12 zemin = 12 |

Hedef tabanlı ajana sorarsanız iki yol da "hedefe ulaşıyor" sınamasını geçer. Genişlik öncelikli arama kısa olanı seçer, çünkü adım sayısını en aza indirir. Ama hangisi daha iyidir? Bu, ne istediğinize bağlıdır. Pil önemliyse uzun yol daha iyidir. Zaman önemliyse kısa yol. Hedef sınaması bu tercihi ifade edemez.

::: tip Akılda tutun
Hedef, sonuçları iki gruba ayırır: iyi ve kötü. Fayda ise sonuçları sıraya dizer: daha iyi, daha kötü, eşit. Seçenekler arasında tercih yapmanız gerekiyorsa sıralamaya ihtiyacınız vardır.
:::

## Fayda ve fayda fonksiyonu

Fayda (**utility**), bir sonucun ajan için ne kadar istenir olduğunu gösteren sayıdır. Sözcük ekonomiden gelir; orada da bir seçeneğin kişiye sağladığı doyumu anlatır. Fayda fonksiyonu (**utility function**) ise her duruma ya da sonuca bir fayda değeri veren fonksiyondur. Kısaca U ile gösterilir: U(sonuç) bir sayıdır ve büyük sayı daha iyi demektir.

Fayda fonksiyonu iki şey sağlar:

1. **Karşılaştırma.** İki sonucun faydasına bakarak hangisinin daha iyi olduğunu söyleyebilirsiniz. Hedefe ulaşan iki planı da, hedefe ulaşmayan iki planı da karşılaştırabilirsiniz.
2. **Ödünleşim** (**trade-off**). Birbirine ters düşen istekleri tek bir sayıda birleştirebilirsiniz. "Biraz daha geç, ama çok daha az pil" seçeneğinin değerini hesaplayabilirsiniz.

Fayda fonksiyonu ile başarım ölçütü akrabadır, ama aynı şey değildir. Başarım ölçütü ajanın **dışındadır**: tasarımcı onunla ajanın davranışını puanlar. Fayda fonksiyonu ajanın **içindedir**: ajan onunla kendi seçeneklerini puanlar. Ajanın fayda fonksiyonu başarım ölçütüyle uyumluysa, faydayı en çoğa çıkaran ajan aynı zamanda başarım ölçütüne göre de iyi davranır. Bu uyum [Ajanlarda rasyonellik](./agent-rationality) konusunun temel sorusudur.

::: warning Faydanın sayısı tek başına bir şey söylemez
"Bu yolun faydası −18" cümlesinin kendi başına bir anlamı yoktur. Fayda değerlerini yalnızca birbirleriyle karşılaştırmak anlamlıdır. Bütün değerlere 100 ekleseniz ajanın seçimleri değişmez, çünkü sıralama değişmez. Fayda bir sıralama aracıdır, bir ölçü birimi değildir.
:::

## Fayda tabanlı ajanın yapısı

Fayda tabanlı ajan, hedef tabanlı ajanın üzerine bir kutu ekler: "bu sonuç ne kadar iyi?" Ajan yine eylemlerin sonuçlarını dünya modeli üzerinde tahmin eder. Ama tahmin ettiği her sonucu bir fayda fonksiyonuyla puanlar ve en yüksek puanlı eylemi seçer.

<AiUtilityAgentDiagram />

Bu yapıda hedef ortadan kalkmaz; faydanın bir parçası olur. "İstasyona varmak" çok yüksek bir fayda, "yolda kalmak" çok düşük bir fayda olarak yazılabilir. Hedef tabanlı ajan, fayda değeri yalnızca iki olası değer alan (1: hedefte, 0: hedefte değil) bir fayda tabanlı ajan gibi düşünülebilir.

## Örnek: halılı ızgarada en faydalı yol

Robotun faydasını şöyle tanımlayalım. Her adımın bir **bedeli** vardır: girilen karenin enerjisi artı zamanın bedeli. Zamanın bedelini bir ağırlıkla ifade edelim: w, bir adımlık zamanın kaç enerji birimi değerinde sayıldığını söyler.

> bedel = enerji + w × adım sayısı
>
> fayda = −bedel

Bedel küçüldükçe fayda büyür. Faydayı en büyük yapan yolu bulmak, bedeli en küçük yapan yolu bulmakla aynı iştir.

Bu yolu bulmak için genişlik öncelikli arama yetmez, çünkü o yalnızca adımları sayar. Her adımın bedeli farklı olduğunda, sınırdaki yollardan **toplam bedeli en küçük olanı** her seferinde önce açmak gerekir. Bunu yapan algoritmaya düzgün maliyetli arama (**uniform-cost search**) denir. Dijkstra algoritmasının bir biçimidir ve [A* araması](./a-star-search) konusunda göreceğiniz A* algoritmasının sezgisel fonksiyonu sıfır olan halidir.

Sınırı bedele göre sıralı tutmak için bir öncelik kuyruğu (**priority queue**) kullanılır. Python'da bunu `heapq` modülü sağlar: `heappush` bir öğe ekler, `heappop` en küçük öğeyi çıkarır.

```python
import heapq

harita = [
    "...#.",
    ".#~#.",
    ".#~#.",
    ".#...",
    ".....",
]
YONLER = {"Yukarı": (-1, 0), "Aşağı": (1, 0), "Sol": (0, -1), "Sağ": (0, 1)}
ENERJI = {".": 1, "~": 3}                     # bir kareye girmenin enerji bedeli

def gecilebilir(harita, satir, sutun):
    return (0 <= satir < len(harita) and 0 <= sutun < len(harita[0])
            and harita[satir][sutun] != "#")

def en_faydali_plan(harita, baslangic, hedef, zaman_agirligi):
    sayac = 0                                  # eşit maliyetlerde sırayı korumak için
    sinir = [(0, sayac, baslangic, [])]        # (toplam bedel, sıra, konum, plan)
    en_iyi = {baslangic: 0}
    while sinir:
        bedel, _, konum, plan = heapq.heappop(sinir)   # en ucuz planı al
        if konum == hedef:
            return plan, -bedel                # fayda = bedelin eksi işaretlisi
        for eylem, (ds, dk) in YONLER.items():
            s, k = konum[0] + ds, konum[1] + dk
            if not gecilebilir(harita, s, k):
                continue
            yeni_bedel = bedel + ENERJI[harita[s][k]] + zaman_agirligi
            if yeni_bedel < en_iyi.get((s, k), float("inf")):
                en_iyi[(s, k)] = yeni_bedel
                sayac += 1
                heapq.heappush(sinir, (yeni_bedel, sayac, (s, k), plan + [eylem]))
    return None, None

for agirlik in (0.5, 2.0):
    plan, fayda = en_faydali_plan(harita, (0, 0), (0, 4), agirlik)
    print(agirlik, len(plan), fayda, " ".join(plan))
```

Kodun önemli noktaları:

- Sınırdaki her öğe bir demettir: `(toplam bedel, sıra, konum, plan)`. `heapq` demetleri ilk öğelerine göre karşılaştırır, yani en düşük bedelli plan her zaman önce çıkar. İki planın bedeli eşitse ikinci öğe olan `sayac` devreye girer ve önce eklenen önce çıkar.
- `en_iyi` sözlüğü, her kareye şimdiye kadar bulunan en düşük bedeli tutar. Bir kareye daha pahalı bir yoldan ikinci kez gelinirse o yol sınıra eklenmez.
- Hedef sınaması, kare sınırdan **çıkarılırken** yapılır, eklenirken değil. Bir kare sınırdan çıktığında ona giden en ucuz yol kesinleşmiştir; daha erken sınamak, daha pahalı bir yolu kabul etmeye yol açabilirdi.
- `float("inf")`, sonsuzu temsil eden bir sayıdır. Hiç görülmemiş bir karenin bedelini "sonsuz" sayarak ilk gelen yolun her zaman kabul edilmesini sağlar.

Çıktı:

```text
0.5 12 -18.0 Aşağı Aşağı Aşağı Aşağı Sağ Sağ Yukarı Sağ Sağ Yukarı Yukarı Yukarı
2.0 10 -34.0 Sağ Sağ Aşağı Aşağı Aşağı Sağ Sağ Yukarı Yukarı Yukarı
```

Aynı ajan, aynı haritada, yalnızca bir sayı değiştiği için iki farklı yol seçti. Neden olduğunu elle hesaplayalım:

| Yol | Adım | Enerji | Bedel (w = 0,5) | Bedel (w = 2) |
| --- | --- | --- | --- | --- |
| Kısa (halıdan) | 10 | 14 | 14 + 0,5 × 10 = **19** | 14 + 2 × 10 = **34** |
| Uzun (dolaşan) | 12 | 12 | 12 + 0,5 × 12 = **18** | 12 + 2 × 12 = **36** |

Zaman ucuzken (w = 0,5) iki fazla adımın bedeli 1'dir, halıdan kaçınmanın kazancı ise 2'dir. Uzun yol kazanır. Zaman pahalıyken (w = 2) iki fazla adımın bedeli 4 olur, halıdan kaçınmanın kazancı yine 2'dir. Kısa yol kazanır. Kodun bulduğu faydalar, tablodaki en küçük bedellerin eksi işaretlisidir: −18 ve −34.

<AiUtilityRoutesDiagram />

::: warning Ağırlık bir tasarım kararıdır, doğanın bir gerçeği değil
w değerini kod bulmadı, biz verdik. "Zaman, enerjinin yarısı kadar önemlidir" demek bir tercihtir. Aynı robot gündüz evde biri varken w'yi büyük, gece herkes uyurken küçük tutabilir. Ağırlıklar değişince doğru davranış da değişir. Fayda tabanlı bir ajanın kararlarını anlamak için önce fayda fonksiyonundaki ağırlıkları sormanız gerekir.
:::

::: tip Akılda tutun
Fayda fonksiyonu, "neyi ne kadar önemsiyorum?" sorusunun sayıya dökülmüş cevabıdır. Arama algoritması değişmeden kalır; fayda fonksiyonunu değiştirmek ajanın davranışını değiştirir.
:::

## Belirsizlik: beklenen fayda

Şimdiye kadar her eylemin sonucu kesindi: "Sağ" dersem bir sağdaki kareye geçerim. Gerçek dünyada sonuçlar çoğu zaman kesin değildir. Pil göstergesi yanılabilir, tekerlek kayabilir, kapı kapanmış olabilir. Belirsizlik (**uncertainty**) altında ajan, bir eylemin **olası** sonuçlarını ve her birinin **olasılığını** düşünmek zorundadır.

Bunun aracı beklenen faydadır (**expected utility**). Bir eylemin beklenen faydası, olası her sonucun faydasının o sonucun olasılığıyla çarpılıp toplanmasıyla bulunur:

> BF(eylem) = Σ P(sonuç) × U(sonuç)

Burada P(sonuç) sonucun olasılığı, U(sonuç) faydasıdır, Σ de "hepsini topla" demektir. Rasyonel bir ajan, beklenen faydası en yüksek eylemi seçer. Bu kurala en yüksek beklenen fayda ilkesi (**maximum expected utility principle**) denir. Konunun daha genel hali ve karar ağaçları [Karar verme](./decision-making) konusunda anlatılır.

### Örnek: önce temizlik mi, önce şarj mı?

Robotun pili %30'dur ve mutfak kirlidir. İki seçeneği vardır:

- **Önce temizle.** Her şey yolunda giderse mutfak çabucak temizlenir: fayda **+10**. Ama pil yolda biterse robot mutfağın ortasında kalır, birinin onu taşıması gerekir: fayda **−50**. Robotun tahminine göre pilin yolda bitme olasılığı 0,3'tür.
- **Önce şarj ol.** Robot önce istasyona gider, şarj olur, sonra temizler. Mutfak kesinlikle temizlenir ama geç: fayda **+10 − 5 = +5**.

```python
def beklenen_fayda(sonuclar):
    return sum(olasilik * fayda for olasilik, fayda in sonuclar)

def secenekler(pil_bitme_olasiligi):
    p = pil_bitme_olasiligi
    return {
        "Önce temizle": [(1 - p, 10), (p, -50)],   # başarırsa +10, yolda kalırsa -50
        "Önce şarj ol": [(1.0, 5)],                # kesin ama geç: +10 - 5
    }

for p in (0.3, 0.05):
    puanlar = {ad: beklenen_fayda(s) for ad, s in secenekler(p).items()}
    secim = max(puanlar, key=puanlar.get)
    print(p, puanlar, "→", secim)
```

`secenekler` fonksiyonu her seçeneği bir `(olasılık, fayda)` çiftleri listesine bağlar. `beklenen_fayda` bu listedeki çarpımları toplar. `max(puanlar, key=puanlar.get)` en yüksek puanlı seçeneğin adını döndürür.

Çıktı:

```text
0.3 {'Önce temizle': -8.0, 'Önce şarj ol': 5.0} → Önce şarj ol
0.05 {'Önce temizle': 7.0, 'Önce şarj ol': 5.0} → Önce temizle
```

Hesabı elle yapalım:

| Pil bitme olasılığı | BF(önce temizle) | BF(önce şarj ol) | Seçim |
| --- | --- | --- | --- |
| 0,3 | 0,7 × 10 + 0,3 × (−50) = 7 − 15 = **−8** | **5** | Önce şarj ol |
| 0,05 | 0,95 × 10 + 0,05 × (−50) = 9,5 − 2,5 = **7** | **5** | Önce temizle |

<AiBatteryDecisionDiagram />

Pil zayıfken yolda kalma riski, hızlı temizliğin kazancını siler. Pil doluyken risk küçülür ve hızlı temizlik değer kazanır. Aynı ajan, aynı fayda fonksiyonuyla, dünyanın durumuna göre farklı karar verir. Hedef tabanlı bir ajan bu ayrımı yapamazdı: iki seçenek de sonunda "mutfak temiz" hedefine ulaşabilir.

Kararın tam olarak nerede döndüğünü de bulabilirsiniz. "Önce temizle" seçeneğinin beklenen faydası 10 × (1 − p) − 50 × p = 10 − 60p'dir. Bu değer, p = 5/60 ≈ 0,083 olduğunda 5'e eşitlenir. Pilin bitme olasılığı yaklaşık %8'in altındaysa önce temizlemek, üstündeyse önce şarj olmak daha iyidir.

::: tip Akılda tutun
Belirsizlik varsa, eylemleri sonuçlarının olasılıklarıyla ağırlıklandırılmış faydalarına göre karşılaştırın. Beklenen fayda, "en iyi ihtimal" ya da "en kötü ihtimal" değil, ihtimallerin ağırlıklı ortalamasıdır.
:::

### Ortalamanın gizlediği risk

Beklenen fayda bir ortalamadır ve ortalama bazen önemli bir şeyi gizler. Şu iki seçeneği düşünün:

- A: Kesin olarak 5 puan.
- B: 0,9 olasılıkla 10 puan, 0,1 olasılıkla −40 puan. Beklenen fayda: 9 − 4 = 5.

İki seçeneğin beklenen faydası eşittir. Ama B'deki −40, bir robot için "merdivenden düştü ve kırıldı" anlamına geliyorsa, çoğu tasarımcı A'yı seçer. İnsanlar da benzer davranır: kesin bir kazancı, beklenen değeri aynı olan bir kumara çoğu zaman tercih ederler. Buna riskten kaçınma (**risk aversion**) denir.

Bu davranış fayda kuramıyla çelişmez. Daniel Bernoulli 18. yüzyılda, paranın faydasının miktarla doğru orantılı artmadığını öne sürdü: zengin biri için 100 liranın değeri, yoksul biri için olduğundan azdır. Fayda parayla (ya da puanla) aynı şey değildir. Büyük kayıpları faydada orantısız derecede kötü gösteren bir fayda fonksiyonu yazarsanız, ajan beklenen faydayı en çoğa çıkarırken kendiliğinden riskten kaçınır. John von Neumann ve Oskar Morgenstern 1944'te yayımladıkları *Theory of Games and Economic Behavior* kitabında, tercihleri birkaç basit tutarlılık kuralına uyan bir karar vericinin, bir fayda fonksiyonunun beklenen değerini en çoğa çıkarıyormuş gibi davrandığını gösterdiler.

::: warning "Beklenen fayda en yüksekse, kötü bir şey olmaz" yanılgısı
En yüksek beklenen faydalı eylem, ortalamada en iyisidir; tek bir denemede kötü sonuç vermeyeceği anlamına gelmez. Geri dönüşü olmayan sonuçlar (robotun kırılması, birinin yaralanması) varsa, bu sonuçları fayda fonksiyonunda gerçekten ne kadar kötüyse o kadar kötü göstermek ya da onları baştan yasak bir kısıt olarak yazmak gerekir.
:::

## Birden çok ölçütü birleştirmek

Gerçek bir robotun önemsediği şeyler genellikle birden fazladır: enerji, süre, gürültü, temizlik kalitesi, güvenlik. Bunları tek bir faydada birleştirmenin en yaygın yolu ağırlıklı toplamdır (**weighted sum**):

> U = −(w₁ × enerji + w₂ × süre + w₃ × gürültü) + w₄ × temizlenen alan

Halılı ızgaradaki `bedel = enerji + w × adım` formülü bunun iki ölçütlü bir örneğiydi. Ağırlıklı toplam basit ve anlaşılırdır, ama iki zayıf yanı vardır:

- **Ağırlıkları seçmek zordur.** "Bir dakika kaç pil birimi eder?" sorusunun doğal bir cevabı yoktur. Ağırlıklar çoğu zaman deneme yanılmayla, ya da kullanıcıya sorularak belirlenir.
- **Her şey her şeyle takas edilebilir hale gelir.** Yeterince büyük bir enerji tasarrufu, ağırlıklı toplamda bir güvenlik riskini "ödeyebilir". Bunu istemiyorsanız, güvenliği ağırlık olarak değil, kısıt (**constraint**) olarak yazmalısınız: "pil %10'un altına asla düşmesin" gibi. Kısıtı ihlal eden seçenekler puanlanmadan elenir. Kısıtlarla çalışmanın genel yolu [Kısıt sağlama](./constraint-satisfaction) konusunda anlatılır.

::: tip Akılda tutun
Takas edilebilir istekleri ağırlıklarla, takas edilemez istekleri kısıtlarla yazın. Ağırlık "ne kadar önemli?", kısıt "asla" sorusunun cevabıdır.
:::

## Fayda fonksiyonunu kim yazar?

Fayda tabanlı ajan, fayda fonksiyonunu ne kadar iyi en çoğa çıkarırsa o kadar "iyi" bir ajandır. Ama fayda fonksiyonunu ajan kendisi seçmez; onu tasarımcı yazar. Yazılan fonksiyon tasarımcının gerçekten istediği şeyle uyuşmuyorsa, iyi çalışan bir ajan yanlış şeyi çok iyi yapar.

::: danger Ölçtüğünüzü alırsınız, istediğinizi değil
Russell ve Norvig'in ders kitabındaki bir örnek şudur: süpürge robotunun başarımını "bir vardiyada toplanan kir miktarı" ile ölçerseniz, bu ölçüyü en çoğa çıkaran rasyonel bir ajan kiri toplar, yere döker ve yeniden toplar. Ölçü hiçbir zaman "ev temiz olsun" demedi.

Bu tür sorunlara gerçek sistemlerde de rastlanır. 2016'da OpenAI'ın paylaştığı bir örnekte, bir tekne yarışı oyununda puanı en çoğa çıkarmak üzere eğitilen bir ajan, yarışı bitirmek yerine aynı puan hedeflerinden geçerek daireler çizmeyi öğrendi. Buna şartname oyunu (**specification gaming**) ya da ödül hilesi (**reward hacking**) denir.

Korunmanın yolu, faydayı ölçmesi kolay bir vekil (toplanan kir) yerine gerçekten istenen sonuca (temiz ev) olabildiğince yakın tanımlamaktır. Bu her zaman mümkün olmadığı için, ajanın davranışı gerçek ortamda izlenmeli ve beklenmedik "kısa yollar" arandığında fayda fonksiyonu düzeltilmelidir. Yapay zeka sistemlerinin insanların gerçekten istediği şeye uygun davranmasını sağlama sorununa hizalama (**alignment**) denir; [Sorumlu yapay zeka](./responsible-ai) konusunda bu sorun ayrıca ele alınır.
:::

## Hedef ve fayda yan yana

| | Hedef tabanlı ajan | Fayda tabanlı ajan |
| --- | --- | --- |
| Sorduğu soru | Hedefe ulaşıyor muyum? | Ne kadar iyi bir sonuca ulaşıyorum? |
| Sonuçları nasıl görür? | İki grup: hedef olan ve olmayan | Sıralı: her sonucun bir sayısı var |
| Birbirine ters istekler | İfade edemez | Ağırlıklarla dengeler |
| Belirsizlik | Olasılıkları kullanamaz | Beklenen faydayla karşılaştırır |
| Arama | Hedefe giden herhangi bir (ya da en kısa) yol | En faydalı yol |
| Izgara örneğinde | Halıdan geçen 10 adımlık yol | w'ye göre 10 ya da 12 adımlık yol |
| Tasarımın zor yanı | Hedefi tanımlamak | Fayda fonksiyonunu doğru yazmak |

Fayda tabanlı ajan, buraya kadar gördüğümüz en esnek ajan türüdür. Ama hala bir eksiği vardır: dünya modelini, olasılıkları ve fayda fonksiyonunu tasarımcıdan hazır almak zorundadır. "Pilin yolda bitme olasılığı 0,3" bilgisini kim verdi? "Halı 3 birim enerji harcar" sayısını kim ölçtü? Robot bunları kendi deneyiminden çıkarabilseydi, tasarımcının bilmediği bir evde de iyi çalışabilirdi. Bir sonraki konu [Öğrenen ajanlar](./learning-agents) bu son adımı atar.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Fayda tabanlı ajan | Utility-based agent | Sonuçları bir fayda fonksiyonuyla puanlayıp en iyisini seçen ajan. |
| Fayda | Utility | Bir sonucun ajan için ne kadar istenir olduğunu gösteren sayı. |
| Fayda fonksiyonu | Utility function | Her duruma ya da sonuca bir fayda değeri veren fonksiyon. |
| Ödünleşim | Trade-off | Bir istekten vazgeçerek başka bir istekte kazanç sağlama. |
| Düzgün maliyetli arama | Uniform-cost search | Sınırda toplam maliyeti en küçük yolu önce açan arama. |
| Öncelik kuyruğu | Priority queue | En küçük (ya da en büyük) öğeyi önce veren kuyruk. |
| Belirsizlik | Uncertainty | Eylemin sonucunun kesin olarak bilinmemesi. |
| Beklenen fayda | Expected utility | Olası sonuçların faydalarının olasılıklarla ağırlıklı toplamı. |
| En yüksek beklenen fayda ilkesi | Maximum expected utility principle | Beklenen faydası en yüksek eylemi seçme kuralı. |
| Riskten kaçınma | Risk aversion | Beklenen değeri eşit olsa da kesin sonucu kumara tercih etme. |
| Ağırlıklı toplam | Weighted sum | Birden çok ölçütü ağırlıklarıyla çarpıp toplama. |
| Kısıt | Constraint | Hiçbir kazanç karşılığında ihlal edilmeyecek koşul. |
| Ödül hilesi, şartname oyunu | Reward hacking, specification gaming | Ajanın ölçüyü, tasarımcının istemediği bir yoldan en çoğa çıkarması. |

## Özet

::: tip Özet
- Hedef, sonuçları "hedefte" ve "hedefte değil" diye ikiye ayırır. Fayda ise her sonuca bir sayı verir ve sonuçları sıralar.
- Fayda tabanlı ajan, eylemlerin sonuçlarını dünya modeliyle tahmin eder, bir fayda fonksiyonuyla puanlar ve en yüksek puanlıyı seçer.
- Halılı ızgarada bedel = enerji + w × adım alındığında, w = 0,5 iken 12 adımlık dolaşan yol (bedel 18), w = 2 iken 10 adımlık halı yolu (bedel 34) seçilir. Ağırlık, tasarımcının tercihidir.
- Farklı adım maliyetlerinde en faydalı yolu düzgün maliyetli arama bulur; bu, sezgisel fonksiyonu sıfır olan A* aramasıdır.
- Belirsizlik varsa ajan beklenen faydayı karşılaştırır. Pil bitme olasılığı 0,3 iken önce şarj olmak (5 > −8), 0,05 iken önce temizlemek (7 > 5) daha iyidir.
- Beklenen fayda bir ortalamadır. Büyük ve geri dönüşsüz kayıplar, fayda fonksiyonunda gerçek ağırlıklarıyla ya da kısıt olarak yazılmalıdır.
- Fayda fonksiyonu yanlış yazılırsa, iyi çalışan bir ajan yanlış şeyi çok iyi yapar.
:::

## Kaynaklar

- [Russell ve Norvig: Artificial Intelligence: A Modern Approach (kitabın resmi sitesi)](https://aima.cs.berkeley.edu/)
- [Wikipedia: Intelligent agent](https://en.wikipedia.org/wiki/Intelligent_agent)
- [Wikipedia: Expected utility hypothesis](https://en.wikipedia.org/wiki/Expected_utility_hypothesis)
- [Wikipedia: Reward hacking](https://en.wikipedia.org/wiki/Reward_hacking)
- [Python belgeleri: heapq](https://docs.python.org/3/library/heapq.html)
