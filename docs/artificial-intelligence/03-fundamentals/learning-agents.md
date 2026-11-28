---
title: Öğrenen ajanlar (Learning Agents)
description: Ajanların neden öğrenmesi gerektiği, öğrenen ajanın dört bileşeni (başarım öğesi, eleştirmen, öğrenme öğesi, problem üretici) ve başarım standardı, hangi odanın daha sık kirlendiğini öğrenen çok kollu haydut örneği, keşif ile sömürü ikilemi, gecikmeli ödül ve tabular Q-öğrenme, ajanın hangi parçalarının öğrenebileceği ve öğrenmenin riskleri.
---

# Öğrenen ajanlar (Learning Agents)

Öğrenen ajan (**learning agent**), deneyimden yararlanarak zamanla daha iyi karar vermeye başlayan ajandır. Şimdiye kadar gördüğümüz ajanların kuralları, haritaları, olasılıkları ve fayda fonksiyonları tasarımcıdan hazır geliyordu. Öğrenen ajan bu bilgilerin bir kısmını kendisi edinir. Bu sayfada süpürge robotumuzun son adımını atacak, öğrenen bir ajanın hangi parçalardan oluştuğunu görecek ve iki küçük Python örneğinde robotun kendi deneyiminden öğrenmesini izleyeceksiniz.

::: info Bu konuda
- Ajanlar neden öğrenmeli?
- Öğrenen ajanın dört bileşeni ve başarım standardı
- Örnek: robot hangi odanın daha sık kirlendiğini öğreniyor (çok kollu haydut)
- Keşif ile sömürü ikilemi: neden arada bir yanlış görünen şeyi denemek gerekir?
- Gecikmeli ödül: koridordaki robot ve Q-öğrenme
- Bir ajanın hangi parçaları öğrenebilir?
- Öğrenmenin riskleri
- Ajanın büyüme hikayesi: refleksten öğrenmeye
:::

## Ajanlar neden öğrenmeli?

[Fayda tabanlı ajanlar](./utility-based-agents) konusunun sonunda bir soru sormuştuk: robotun karar verirken kullandığı "pilin yolda bitme olasılığı 0,3" ya da "halı 3 birim enerji harcar" bilgilerini kim verdi? Cevap: tasarımcı. Bu yaklaşımın üç sorunu vardır.

1. **Tasarımcı her şeyi bilemez.** Robot binlerce farklı evde çalışacak. Hangi odanın ne sıklıkla kirlendiğini, hangi halının ne kadar zor süpürüldüğünü önceden bilen kimse yoktur.
2. **Dünya değişir.** Evde bir köpek varsa salon her gün kirlenir; köpek başka bir eve giderse durum değişir. Bir kez yazılmış bilgi eskir.
3. **Bazı bilgileri yazmak çok zordur.** Bir yüzün nasıl tanınacağını ya da iyi bir satranç hamlesinin nasıl seçileceğini, kural kural yazmak pratikte mümkün değildir.

Öğrenme bu üç soruna da cevap verir. Öğrenen bir ajan, bilinmeyen bir ortama az bilgiyle başlayıp deneyimiyle yetkinleşebilir. Fikir yenidir de denemez: Alan Turing 1950'deki ünlü "Computing Machinery and Intelligence" makalesinde, yetişkin zekasını doğrudan programlamak yerine bir "çocuk makinesi" yapıp onu eğitmeyi önermişti. Arthur Samuel'in dama oynayan programı da kendi oyunlarından öğrenerek gelişti; Samuel bu çalışmayı 1959'da "Some Studies in Machine Learning Using the Game of Checkers" başlıklı makalesinde yayımladı ve "makine öğrenmesi" (**machine learning**) terimini ortaya atan kişi olarak bilinir.

::: tip Akılda tutun
Öğrenme, ajanın tasarımcının bilmediği şeyleri de bilmesini sağlar. Öğrenen ajanın ilk hali kötü olabilir; önemli olan zamanla iyileşmesidir.
:::

## Öğrenen ajanın dört bileşeni

Russell ve Norvig'in ders kitabı, öğrenen bir ajanı dört kavramsal bileşene ayırır. Bu ayrım bir programın gerçek dosya yapısı değil, ajanın hangi işleri yapması gerektiğini gösteren bir haritadır.

<AiLearningAgentDiagram />

| Bileşen | Ne yapar? | Süpürge robotunda |
| --- | --- | --- |
| Başarım öğesi (**performance element**) | Algıya bakıp eylemi seçer. Önceki konulardaki ajanların tamamı bu kutuya oturur. | "Bugün hangi odayı önce temizleyeyim?" kararını veren kısım |
| Eleştirmen (**critic**) | Ajanın ne kadar iyi gittiğini, dışarıdan verilen bir başarım standardına göre değerlendirir ve geri bildirim üretir. | "Seçtiğim oda gerçekten kirli miydi? İşe yaradım mı?" |
| Öğrenme öğesi (**learning element**) | Geri bildirime bakarak başarım öğesini değiştirir. | Odaların kirlilik tahminlerini günceller |
| Problem üretici (**problem generator**) | Yeni ve bilgilendirici deneyimler önerir; ajanı arada bir denenmemiş eylemlere yönlendirir. | "Bugün bir kez de yatak odasına bak, belki sandığından kirlidir." |

Bu dört bileşen birbirine şöyle bağlanır. Başarım öğesi bir eylem seçer. Ortam değişir, algılayıcılar yeni algıyı getirir. Eleştirmen bu algıyı başarım standardıyla karşılaştırır: iyi mi oldu, kötü mü? Öğrenme öğesi bu geri bildirimle başarım öğesinin bilgisini düzeltir. Problem üretici de, ajan hep bildiği şeyi yapıp yeni bir şey öğrenemez hale gelmesin diye, arada bir deneme eylemleri önerir.

### Başarım standardı neden dışarıdadır?

Şekilde başarım standardı (**performance standard**) ajanın çerçevesinin dışında durur. Bu bilinçli bir seçimdir. Eleştirmen, ajanın davranışını sabit bir ölçüye göre değerlendirmelidir. Ajan bu ölçüyü kendi davranışına uyacak şekilde değiştirebilseydi, en kolay "öğrenme" yolu standardı düşürmek olurdu: "Hiç temizlik yapmamak da aslında iyidir." Bir öğrencinin kendi sınavını kendisinin puanlaması gibi.

::: warning Eleştirmen ile öğrenme öğesini karıştırmak
Eleştirmen yalnızca "ne kadar iyi gitti?" sorusunu cevaplar; neyin değişmesi gerektiğini söylemez. "Bu odayı seçtin ve oda temizdi, puanın 0" bir eleştiridir. "O halde bu odanın kirli çıkma tahminini düşür" ise öğrenme öğesinin kararıdır. Aynı eleştiri, farklı öğrenme öğelerinde farklı değişikliklere yol açabilir.
:::

::: tip Akılda tutun
Başarım öğesi **yapar**, eleştirmen **değerlendirir**, öğrenme öğesi **düzeltir**, problem üretici **merak eder**. Başarım standardı ise ajanın değiştiremeyeceği yerde, dışarıda durur.
:::

## Örnek: hangi oda daha sık kirlenir?

Robotumuzu üç odalı bir eve koyalım: salon, yatak odası, mutfak. Robot her sabah pili dolu olarak uyanır, ama ilk saatte yalnızca **bir** odayı temizleyebilir. Seçtiği oda gerçekten kirliyse işe yaramıştır (1 puan). Oda zaten temizse boşuna gitmiştir (0 puan).

Robotun bilmediği bir gerçek vardır: her odanın bir sabah kirli olma olasılığı farklıdır. Mutfak için 0,8, salon için 0,5, yatak odası için 0,2. Robot bu sayıları bilseydi her gün mutfağı seçerdi. Bilmediği için öğrenmesi gerekir.

Bu problemin yapay zekada bir adı vardır: çok kollu haydut (**multi-armed bandit**). Ad, kumarhanelerdeki kollu slot makinelerinden (İngilizcede "tek kollu haydut") gelir. Önünüzde birkaç makine vardır, her birinin kazandırma olasılığı farklıdır ve bilinmez. Hangi makineyi, ne sıklıkla oynamalısınız? Bizim robotumuz için "makineler" odalardır.

### İkilem: keşif mi, sömürü mü?

Robot ilk günlerde biraz bilgi toplar: "Salona iki kez gittim, ikisinde de kirliydi." Şimdi ne yapmalı?

- **Sömürü** (**exploitation**): Şimdiye kadar en iyi görünen odayı seçmek. Bildiğinden en iyi şekilde yararlanmak.
- **Keşif** (**exploration**): Az denenmiş bir odayı seçmek. Belki o oda sandığından iyidir; bunu ancak deneyerek öğrenebilir.

Yalnızca sömüren bir ajan, ilk şanslı denemesine takılıp kalabilir. Yalnızca keşfeden bir ajan ise öğrendiğini hiç kullanmaz. İyi bir ajan ikisini dengeler. En basit dengeleme yolu ε-açgözlü (**epsilon-greedy**) yöntemdir: ajan çoğu zaman en iyi bildiği eylemi seçer, ama küçük bir ε olasılığıyla (örneğin 0,1) rastgele bir eylem dener. Bu rastgele denemeler, öğrenen ajanın problem üreticisidir.

### Kod

Aşağıdaki fonksiyon, robotun `gun_sayisi` gün boyunca öğrenmesini benzetir. Rastgele sayılar için Python'ın `random` modülünü kullanıyoruz. `random.Random(tohum)` sabit bir başlangıç değeriyle (**seed**, tohum) yeni bir rastgele sayı üreteci kurar. Aynı tohumla kurulan üreteç her çalıştırmada aynı sayı dizisini verir; böylece aşağıdaki çıktıları siz de aynen elde edersiniz. `rng.random()` 0 ile 1 arasında bir sayı döndürür.

```python
import random

ODALAR = ["Salon", "Yatak odası", "Mutfak"]
GERCEK = {"Salon": 0.5, "Yatak odası": 0.2, "Mutfak": 0.8}   # ajan bunu bilmez

def ogren(kesif_orani, gun_sayisi, tohum):
    rng = random.Random(tohum)                  # sabit tohum: her çalıştırmada aynı sonuç
    tahmin = {oda: 0.0 for oda in ODALAR}       # bilgi: her odanın kirli çıkma oranı tahmini
    sayi = {oda: 0 for oda in ODALAR}
    toplam_odul = 0
    for gun in range(gun_sayisi):
        if rng.random() < kesif_orani:          # problem üretici: arada bir rastgele dene
            oda = ODALAR[int(rng.random() * len(ODALAR))]
        else:                                   # başarım öğesi: en iyi bilineni seç
            oda = max(ODALAR, key=lambda o: tahmin[o])
        kirli = rng.random() < GERCEK[oda]      # ortam: oda gerçekten kirli miydi?
        odul = 1 if kirli else 0                # eleştirmen: işe yaradı mı?
        sayi[oda] += 1                          # öğrenme öğesi: tahmini güncelle
        tahmin[oda] += (odul - tahmin[oda]) / sayi[oda]
        toplam_odul += odul
    return tahmin, sayi, toplam_odul

for oran in (0.0, 0.1):
    tahmin, sayi, toplam = ogren(oran, 1000, tohum=7)
    print(oran, toplam, sayi, {o: round(t, 2) for o, t in tahmin.items()})
```

Kodun satırlarını dört bileşene eşleyelim:

- **Problem üretici:** `if rng.random() < kesif_orani` satırı, ε olasılığıyla rastgele bir oda seçer. `int(rng.random() * len(ODALAR))`, 0, 1 ya da 2 sayılarından birini eşit olasılıkla üretir.
- **Başarım öğesi:** `max(ODALAR, key=lambda o: tahmin[o])`, tahmini en yüksek odayı seçer. Tahminler eşitse listede önce gelen oda seçilir.
- **Ortam:** `rng.random() < GERCEK[oda]` satırı, odanın o sabah gerçekten kirli olup olmadığını belirler. Ajan `GERCEK` sözlüğüne hiç bakmaz; yalnızca sonucu görür.
- **Eleştirmen:** `odul = 1 if kirli else 0`, sonucu başarım standardına göre puanlar.
- **Öğrenme öğesi:** `tahmin[oda] += (odul - tahmin[oda]) / sayi[oda]` satırı, tahmini yeni gözleme doğru kaydırır.

Son satır ilk bakışta tuhaf görünebilir. Aslında o odaya şimdiye kadar gelen bütün ödüllerin ortalamasını, bütün ödülleri saklamadan hesaplar. Örneğin tahmin 0,5 iken (iki denemede bir kirli) üçüncü denemede oda kirli çıkarsa: 0,5 + (1 − 0,5) / 3 = 0,5 + 0,1667 = 0,6667, yani 3'te 2. Bu kalıp, "yeni tahmin = eski tahmin + adım × (hedef − eski tahmin)", öğrenme algoritmalarında çok sık karşınıza çıkacak.

Çıktı:

```text
0.0 511 {'Salon': 1000, 'Yatak odası': 0, 'Mutfak': 0} {'Salon': 0.51, 'Yatak odası': 0.0, 'Mutfak': 0.0}
0.1 739 {'Salon': 90, 'Yatak odası': 30, 'Mutfak': 880} {'Salon': 0.52, 'Yatak odası': 0.1, 'Mutfak': 0.78}
```

İki ajanı karşılaştıralım:

| | Hiç keşfetmeyen (ε = 0) | Arada keşfeden (ε = 0,1) |
| --- | --- | --- |
| 1000 günde toplam ödül | 511 | 739 |
| Salon / yatak odası / mutfak seçimi | 1000 / 0 / 0 | 90 / 30 / 880 |
| Mutfak için tahmin | 0,0 (hiç denenmedi) | 0,78 (gerçek: 0,8) |

Hiç keşfetmeyen ajan ilk gün, bütün tahminler sıfırken listede ilk sıradaki salonu seçti. Salon arada bir kirli çıktı, tahmini sıfırın üstüne çıktı ve öteki iki oda sıfırda kaldı. Ajan bundan sonra bir daha başka odaya bakmadı. Bin gün boyunca "salon en iyisi" inancıyla yaşadı ve mutfağın varlığından habersiz kaldı.

Arada keşfeden ajan da salonla başladı. Ama rastgele denemelerinde mutfağa da gitti. Mutfağı çoğu zaman kirli buldu, tahmini salonunkini geçti ve ajan bundan sonra çoğunlukla mutfağı seçti. Toplam ödülü 739'dur. Her gün mutfağı seçen, her şeyi bilen bir ajanın beklenen ödülü 1000 × 0,8 = 800 olurdu. Aradaki farkın büyük kısmı keşfin bedelidir: ajan her on günden birinde, artık daha iyisini bildiği halde rastgele bir oda dener.

### Öğrenme adım adım

Aynı tohumla daha kısa süreler çalıştırırsak, öğrenmenin seyrini görebiliriz. Rastgele sayı dizisi aynı olduğu için, 10 günlük çalıştırma 1000 günlük çalıştırmanın ilk 10 gününün aynısıdır:

```python
for gun in (10, 50, 200, 1000):
    tahmin, sayi, toplam = ogren(0.1, gun, tohum=7)
    print(gun, toplam, sayi, {o: round(t, 2) for o, t in tahmin.items()})
```

Çıktı:

```text
10 8 {'Salon': 8, 'Yatak odası': 2, 'Mutfak': 0} {'Salon': 0.88, 'Yatak odası': 0.5, 'Mutfak': 0.0}
50 31 {'Salon': 48, 'Yatak odası': 2, 'Mutfak': 0} {'Salon': 0.62, 'Yatak odası': 0.5, 'Mutfak': 0.0}
200 146 {'Salon': 60, 'Yatak odası': 4, 'Mutfak': 136} {'Salon': 0.62, 'Yatak odası': 0.25, 'Mutfak': 0.79}
1000 739 {'Salon': 90, 'Yatak odası': 30, 'Mutfak': 880} {'Salon': 0.52, 'Yatak odası': 0.1, 'Mutfak': 0.78}
```

| Gün | Salon tahmini | Yatak odası tahmini | Mutfak tahmini | Ajanın en iyi bildiği oda |
| --- | --- | --- | --- | --- |
| 10 | 0,88 | 0,50 | 0,00 (hiç denenmedi) | Salon |
| 50 | 0,62 | 0,50 | 0,00 (hiç denenmedi) | Salon |
| 200 | 0,62 | 0,25 | 0,79 | Mutfak |
| 1000 | 0,52 | 0,10 | 0,78 | Mutfak |

Bu tablo öğrenmenin iki önemli özelliğini gösterir:

- **Az veriyle yapılan tahmin yanıltıcıdır.** 10. günde salonun tahmini 0,88'dir, gerçek değer 0,5'tir. Ajan 8 denemede şanslı gitmiştir. Yatak odasının tahmini 0,5'tir, gerçek değer 0,2'dir; ajan iki kez denemiş ve birinde kirli bulmuştur. Deneme sayısı arttıkça tahminler gerçeğe yaklaşır.
- **Keşif şansa bağlıdır.** Bu tohumla mutfak ilk 50 günde hiç denenmemiştir. ε = 0,1 iken rastgele seçim, ortalama 30 günde bir mutfağa düşer; bu çalıştırmada ilk deneme biraz geç geldi. 200. güne gelindiğinde mutfak bulunmuş ve öne geçmiştir.

::: warning Tek bir tohumla genelleme yapmak
Yukarıdaki sayılar, `tohum=7` ile yapılan tek bir çalıştırmanın sonucudur. Başka bir tohumla mutfak daha erken ya da daha geç bulunur, toplam ödül biraz farklı çıkar. Bir öğrenme yönteminin iyi olup olmadığını anlamak için onu çok sayıda tohumla çalıştırıp sonuçların ortalamasına bakmak gerekir. Sabit tohum, sonucu tekrarlanabilir yapar; temsil edici yapmaz.
:::

::: tip Akılda tutun
Hiç keşfetmeyen ajan, ilk iyi görünen seçeneğe takılır. Problem üretici, ajanı arada bir "yanlış" görünen şeyi denemeye zorlayarak daha iyisini bulmasını sağlar. Keşfin bir bedeli vardır, ama keşfetmemenin bedeli genellikle daha büyüktür.
:::

## Gecikmeli ödül: Q-öğrenme

Oda seçme probleminde her kararın sonucu hemen görülüyordu: oda kirliydi ya da değildi. Birçok problemde ise ödül gecikir. Satrançta bir hamlenin iyi olup olmadığı, ancak oyunun sonunda anlaşılır. Izgaradaki robot bir yöne döndüğünde, bu dönüşün iyi olup olmadığı ancak birkaç adım sonra istasyona varınca anlaşılır.

Ajanın bir ortamda deneme yanılmayla, aldığı ödüllere bakarak davranmayı öğrenmesine pekiştirmeli öğrenme (**reinforcement learning**) denir. Bu alanın en bilinen yöntemlerinden biri Q-öğrenmedir (**Q-learning**). Chris Watkins yöntemi 1989'daki doktora tezinde tanıttı; Watkins ve Peter Dayan 1992'de yöntemin belirli koşullarda en iyi davranışa yakınsadığını kanıtlayan bir makale yayımladı.

### Koridordaki robot

Problemi olabildiğince küçük tutalım. Robot altı kareli bir koridordadır. Kareler 0'dan 5'e numaralıdır.

- 0 numaralı karede merdiven vardır. Robot oraya giderse düşer: **−10** puan ve bölüm biter.
- 5 numaralı karede şarj istasyonu vardır. Oraya varırsa: **+10** puan ve bölüm biter.
- Aradaki her adım **−1** puandır (pil harcar).
- Robot her bölüme 2 numaralı karede başlar. Eylemleri `Sol` ve `Sağ`'dır.

Robot bu dünyanın kurallarını bilmez. Merdivenin solda, istasyonun sağda olduğunu da bilmez. Yalnızca hareket eder ve aldığı puanlara bakar. Bir başlangıçtan bitişe kadar süren her denemeye bölüm (**episode**) denir.

### Q değerleri

Q-öğrenmenin öğrendiği şey bir tablodur. Tabloda her (durum, eylem) çifti için bir sayı vardır: Q(durum, eylem). Bu sayı şu sorunun cevabının tahminidir: "Bu durumda bu eylemi yapar, sonra hep en iyi şekilde davranırsam, toplamda ne kadar puan alırım?" Yani Q değeri, o eylemin uzun vadeli faydasının tahminidir. [Fayda tabanlı ajanlar](./utility-based-agents) konusundaki fayda fikri burada tasarımcı tarafından yazılmaz; deneyimden öğrenilir.

Her adımdan sonra ajan Q değerini şöyle günceller:

> Q(d, e) ← Q(d, e) + α × [ r + γ × max Q(d′, ·) − Q(d, e) ]

Bu formülün parçaları:

- d şimdiki durum, e yapılan eylem, r alınan ödül, d′ varılan yeni durumdur.
- max Q(d′, ·), yeni durumdaki en iyi eylemin Q değeridir: "Buradan sonra en iyi davranırsam ne kadar alırım?" Bölüm bittiyse bu değer 0'dır.
- γ (gama), indirim çarpanıdır (**discount factor**): gelecekteki puanın bugünkü puana göre ne kadar değerli olduğunu söyler. 0 ile 1 arasındadır; 0,9 seçersek bir adım sonraki 10 puan, bugün 9 puan sayılır.
- α (alfa), öğrenme hızıdır (**learning rate**): yeni bilginin eski tahmini ne kadar değiştireceğini söyler.
- Köşeli parantezin içi, eleştirmenin ölçtüğü farktır: "Beklediğim Q değeri ile gördüğüm ödül artı gelecek tahmini arasında ne kadar fark var?"

Oda örneğindeki güncelleme kalıbını hatırlayın: "yeni tahmin = eski tahmin + adım × (hedef − eski tahmin)". Q-öğrenmenin güncellemesi de aynı kalıptır. Fark, hedefin yalnızca anlık ödül değil, "anlık ödül artı gelecekteki en iyi değer" olmasıdır.

### Kod

```python
import random

EYLEMLER = ["Sol", "Sağ"]
SON_KARELER = {0: -10, 5: 10}         # 0: merdiven (düşme), 5: şarj istasyonu

def adim_at(konum, eylem):
    yeni = konum - 1 if eylem == "Sol" else konum + 1
    if yeni in SON_KARELER:
        return yeni, SON_KARELER[yeni], True     # bölüm biter
    return yeni, -1, False                       # her adımın küçük bir bedeli var

def q_ogren(bolum_sayisi, tohum, alfa=0.5, gama=0.9, kesif=0.2):
    rng = random.Random(tohum)
    Q = {(k, e): 0.0 for k in range(1, 5) for e in EYLEMLER}
    for bolum in range(bolum_sayisi):
        konum, bitti = 2, False
        while not bitti:
            if rng.random() < kesif:
                eylem = EYLEMLER[int(rng.random() * 2)]
            else:
                eylem = max(EYLEMLER, key=lambda e: Q[(konum, e)])
            yeni, odul, bitti = adim_at(konum, eylem)
            gelecek = 0 if bitti else max(Q[(yeni, e)] for e in EYLEMLER)
            hedef = odul + gama * gelecek                     # eleştirmenin ölçtüğü değer
            Q[(konum, eylem)] += alfa * (hedef - Q[(konum, eylem)])
            konum = yeni
    return Q

Q = q_ogren(200, tohum=1)
for k in range(1, 5):
    en_iyi = max(EYLEMLER, key=lambda e: Q[(k, e)])
    print(k, round(Q[(k, "Sol")], 2), round(Q[(k, "Sağ")], 2), en_iyi)
```

`adim_at` fonksiyonu ortamdır: bir konum ve eylem alır, yeni konumu, ödülü ve bölümün bitip bitmediğini döndürür. `Q` sözlüğü, 1'den 4'e kadar her kare ve her eylem için sıfırla başlar. Her bölümde robot 2 numaralı kareden yola çıkar. `kesif` olasılığıyla rastgele bir yön dener, aksi halde Q değeri yüksek olan yönü seçer. Her adımın sonunda yukarıdaki formülle tek bir Q değerini günceller.

Çıktı:

```text
1 -7.5 4.58 Sağ
2 3.12 6.2 Sağ
3 4.58 8.0 Sağ
4 6.2 10.0 Sağ
```

<AiQCorridorDiagram />

Her karede `Sağ` eyleminin Q değeri daha yüksektir. Robot kimse ona söylemeden "istasyon sağda, merdiven solda" sonucuna varmış ve her karede doğru yöne dönmeyi öğrenmiştir.

### Sonucu elle doğrulamak

Öğrenilen sayıların rastgele olmadığını görmek için doğru değerleri elle hesaplayalım. En iyi davranış her karede sağa gitmektir. γ = 0,9 ile:

| Q değeri | Hesap | Sonuç |
| --- | --- | --- |
| Q(4, Sağ) | İstasyona varır: 10 | 10 |
| Q(3, Sağ) | −1 + 0,9 × Q(4, Sağ) = −1 + 9 | 8 |
| Q(2, Sağ) | −1 + 0,9 × 8 = −1 + 7,2 | 6,2 |
| Q(1, Sağ) | −1 + 0,9 × 6,2 = −1 + 5,58 | 4,58 |
| Q(4, Sol) | −1 + 0,9 × Q(3, Sağ) = −1 + 7,2 | 6,2 |
| Q(3, Sol) | −1 + 0,9 × Q(2, Sağ) = −1 + 5,58 | 4,58 |
| Q(2, Sol) | −1 + 0,9 × Q(1, Sağ) = −1 + 4,122 | 3,122 |
| Q(1, Sol) | Merdivene düşer: −10 | −10 |

Öğrenilen değerler, Q(1, Sol) dışında bu doğru değerlerle (iki basamağa yuvarlanmış olarak) aynıdır. Q(1, Sol) değeri −7,5'te kalmıştır. Bunun sebebi, robotun 1 numaralı karede sola çok az gitmiş olmasıdır. Değer sıfırdan başladı; ilk düşüşte α = 0,5 ile 0 + 0,5 × (−10 − 0) = −5 oldu, ikinci düşüşte −5 + 0,5 × (−10 + 5) = −7,5 oldu. Robot merdivenin kötü olduğunu iki denemede öğrendi ve bir daha oraya gitmedi. Bu da bir öğrenme dersidir: ajan kötü bir eylemin **tam olarak** ne kadar kötü olduğunu öğrenmek zorunda değildir; daha kötü olduğunu bilmesi doğru davranmasına yeter.

::: tip Akılda tutun
Q-öğrenme, "bu durumda bu eylem uzun vadede ne kazandırır?" sorusunun cevabını deneyimden öğrenir. Her güncelleme, anlık ödülü ve bir sonraki durumun tahmini değerini birleştirir; böylece istasyondaki +10 puan adım adım geriye, başlangıç karesine kadar yayılır.
:::

## Bir ajanın hangi parçaları öğrenebilir?

Önceki konularda gördüğümüz her ajan türünün her parçası, ilke olarak öğrenilebilir:

| Ajan parçası | Nerede gördük? | Öğrenilince ne olur? |
| --- | --- | --- |
| Koşul-eylem kuralları | [Tepkisel ajanlar](./reactive-agents) | Ajan hangi algıda hangi eylemin işe yaradığını kendisi bulur. Q tablosundaki "her karede en iyi eylem", öğrenilmiş bir kural listesidir. |
| "Dünya nasıl değişir?" bilgisi | [Tepkisel ajanlar](./reactive-agents), unutan ajan | `sabir` değeri elle verilmez; ajan kirin ne sıklıkla geri geldiğini gözleyerek ayarlar. |
| "Eylemlerim ne yapar?" bilgisi | [Hedef tabanlı ajanlar](./goal-based-agents) | Robot hangi kapının açık, hangi karede kutu olduğunu haritasına deneyerek ekler. |
| Olasılıklar | [Fayda tabanlı ajanlar](./utility-based-agents), pil kararı | "Pil yolda biter mi?" olasılığı geçmiş yolculuklardan tahmin edilir. Oda örneğindeki tahminler tam olarak budur. |
| Faydalar | [Fayda tabanlı ajanlar](./utility-based-agents) | Q-öğrenmede olduğu gibi, eylemlerin uzun vadeli değeri deneyimden öğrenilir. |

Öğrenmenin en geniş ve en hızlı gelişen alanı olan [makine öğrenmesi](./statistical-ai) ve [yapay sinir ağları](./connectionist-ai), bu parçaların çok büyük ve karmaşık hallerini veriden öğrenmenin yollarıdır. Bu bölüm bu yöntemlerin ayrıntısına girmez; burada önemli olan, hepsinin aynı haritaya oturmasıdır: bir başarım öğesi, onu değerlendiren bir eleştirmen, onu düzelten bir öğrenme öğesi ve yeni deneyimler arayan bir problem üretici.

## Öğrenmenin riskleri

::: danger Gerçek dünyada keşif tehlikeli olabilir
Koridor örneğinde robot merdivenden iki kez düştü ve bundan öğrendi. Benzetimde bu bir sayıdır: −10. Gerçek bir evde bu, kırılmış bir robot ya da bir insanın ayağına çarpan bir makine demektir. Problem üretici, ajanı denenmemiş eylemlere yönlendirdiği için tehlikeli eylemleri de önerebilir. Gerçek sistemlerde bu yüzden ajanlar önce benzetimde eğitilir, keşif güvenli sınırlarla kısıtlanır (örneğin "merdiven algılayıcısı uyarıyorsa o yöne hiç gitme" kuralı öğrenmenin dışında, sabit tutulur) ve riskli eylemler için insan onayı aranır. Güvenlik kuralları öğrenilen davranışın üzerinde durmalıdır, ona bırakılmamalıdır.
:::

::: danger Ödülü en çoğa çıkarmak, istenen şeyi yapmak değildir
Öğrenen ajan, eleştirmenin verdiği ödülü en çoğa çıkarmayı öğrenir. Ödül tasarımcının gerçekten istediği şeyi tam olarak yansıtmıyorsa, ajan bu açığı bulur. [Fayda tabanlı ajanlar](./utility-based-agents) konusundaki kiri döküp yeniden toplayan robot örneği, öğrenen ajanlarda daha da olasıdır, çünkü ajanın davranışını kimse kural kural yazmamıştır; ajan ödülü artıran her yolu kendisi keşfeder. Ödül tasarımı, öğrenen bir ajanın en dikkatli yapılması gereken parçasıdır.
:::

::: warning "Öğrenen ajan her zaman daha iyidir" yanılgısı
Öğrenme veri, zaman ve deneme ister. Kuralları iyi bilinen, değişmeyen ve hatanın pahalı olduğu bir işte (örneğin bir asansörün kapı güvenliği), elle yazılmış ve denetlenmiş bir refleks ajan çoğu zaman daha güvenilirdir. Öğrenme, tasarımcının bilmediği ya da yazamadığı bir şey olduğunda değer kazanır.
:::

Bir başka risk, ortamın öğrenme bittikten sonra değişmesidir. Robot bir yıl boyunca mutfağın en kirli oda olduğunu öğrenmiş olabilir. Ev sahibi mutfağı yeniledikten sonra bu bilgi yanlış olur. Ajan öğrenmeyi tamamen durdurduysa, eski bilgiyle yanlış karar vermeyi sürdürür. Bu, [Tepkisel ajanlar](./reactive-agents) konusunda gördüğümüz "bilginin eskimesi" sorununun öğrenen ajanlardaki karşılığıdır. Çözümü de benzerdir: keşfi tamamen kapatmamak ve eski deneyimlerin ağırlığını zamanla azaltmak.

## Ajanın büyüme hikayesi

Dört konu boyunca aynı süpürge robotunu adım adım geliştirdik. Her adım, bir öncekinin yapamadığı bir şeyi çözdü:

| Ajan türü | Ne ekledi? | Robotumuzda ne değişti? | Neyi hala yapamıyordu? |
| --- | --- | --- | --- |
| [Basit refleks](./reactive-agents) | Koşul-eylem kuralları | İki kareyi temizledi, sonra gidip geldi (8 adımda 8 puan). | Görmediği kareyi hatırlayamıyordu. |
| [Model tabanlı refleks](./reactive-agents) | İç durum ve dünya modeli | İş bitince bekledi (8 adımda 13 puan); bilgisi eskiyince gidip baktı. | İleriye bakamıyordu; duvar önünde takılırdı. |
| [Hedef tabanlı](./goal-based-agents) | Hedef ve arama | Duvarlı ızgarada 10 adımlık plan çıkardı, kutu çıkınca yeniden planladı. | İki iyi yol arasında tercih yapamıyordu. |
| [Fayda tabanlı](./utility-based-agents) | Fayda fonksiyonu ve beklenen fayda | Halıdan kaçınmakla zamandan kazanmak arasında seçim yaptı; pil azken önce şarj oldu. | Olasılıkları ve değerleri tasarımcıdan hazır alıyordu. |
| Öğrenen | Eleştirmen, öğrenme öğesi, problem üretici | En kirli odayı ve istasyonun yönünü kendi deneyiminden buldu. | Ödül yanlış tanımlanırsa yanlış şeyi öğrenebilir. |

Bu ajan türleri birbirinin rakibi değil, üst üste binen katmanlarıdır. Gerçek bir robot süpürgede çarpma algılayıcısına bağlı bir refleks, oda haritası çıkaran bir model, odaları sırayla dolaşan bir planlayıcı ve kullanıcının alışkanlıklarını öğrenen bir bileşen aynı anda bulunabilir. Bu parçaların tek bir sistemde nasıl düzenlendiği [Ajan mimarileri](./agent-architectures) konusunun sorusudur.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Öğrenen ajan | Learning agent | Deneyimle zamanla daha iyi karar vermeye başlayan ajan. |
| Başarım öğesi | Performance element | Algıya bakıp eylemi seçen bileşen. |
| Eleştirmen | Critic | Ajanın ne kadar iyi gittiğini başarım standardına göre değerlendiren bileşen. |
| Öğrenme öğesi | Learning element | Geri bildirimle başarım öğesini değiştiren bileşen. |
| Problem üretici | Problem generator | Yeni ve bilgilendirici deneyimler öneren bileşen. |
| Başarım standardı | Performance standard | Eleştirmenin kullandığı, ajanın değiştiremeyeceği sabit ölçü. |
| Çok kollu haydut | Multi-armed bandit | Ödül olasılıkları bilinmeyen seçenekler arasında tekrar tekrar seçim yapma problemi. |
| Keşif | Exploration | Bilgi toplamak için az denenmiş bir eylemi seçme. |
| Sömürü | Exploitation | Şimdiye kadar en iyi bilinen eylemi seçme. |
| ε-açgözlü | Epsilon-greedy | Çoğu zaman en iyi bilineni, ε olasılıkla rastgele bir eylemi seçme yöntemi. |
| Tohum | Seed | Rastgele sayı üretecinin başlangıç değeri; aynı tohum aynı diziyi verir. |
| Pekiştirmeli öğrenme | Reinforcement learning | Ajanın ödüllere bakarak deneme yanılmayla davranmayı öğrenmesi. |
| Q-öğrenme | Q-learning | Her (durum, eylem) çiftinin uzun vadeli değerini deneyimden öğrenen yöntem. |
| Bölüm | Episode | Başlangıçtan bir bitiş durumuna kadar süren tek bir deneme. |
| Öğrenme hızı | Learning rate (α) | Yeni bilginin eski tahmini ne kadar değiştireceği. |
| İndirim çarpanı | Discount factor (γ) | Gelecekteki ödülün bugünkü değerini belirleyen çarpan. |

## Özet

::: tip Özet
- Öğrenen ajan, tasarımcının bilmediği ya da yazamadığı bilgileri deneyimden edinir ve zamanla iyileşir.
- Dört bileşeni vardır: eylemi seçen başarım öğesi, başarım standardına göre değerlendiren eleştirmen, başarım öğesini düzelten öğrenme öğesi ve yeni deneyimler öneren problem üretici. Başarım standardı ajanın dışındadır.
- Oda seçme örneği bir çok kollu haydut problemidir. Hiç keşfetmeyen ajan salona takıldı (1000 günde 511 ödül); ε = 0,1 ile keşfeden ajan mutfağı buldu (739 ödül).
- Keşif ile sömürü arasında denge gerekir. Keşfin bedeli vardır, ama keşfetmemek ajanı ilk şanslı seçimine kilitleyebilir.
- Ödül gecikiyorsa Q-öğrenme, her (durum, eylem) çiftinin uzun vadeli değerini öğrenir. Koridordaki robot 200 bölümde her karede sağa gitmeyi öğrendi; öğrenilen değerler elle hesaplanan doğru değerlerle örtüşür.
- Kurallar, dünya modeli, olasılıklar ve faydalar öğrenilebilir. Ama gerçek dünyada keşif tehlikeli olabilir ve yanlış tanımlanmış bir ödül yanlış davranışın öğrenilmesine yol açar.
:::

## Kaynaklar

- [Russell ve Norvig: Artificial Intelligence: A Modern Approach (kitabın resmi sitesi)](https://aima.cs.berkeley.edu/)
- [Sutton ve Barto: Reinforcement Learning: An Introduction, 2. baskı (2018)](http://incompleteideas.net/book/the-book-2nd.html)
- [Wikipedia: Intelligent agent](https://en.wikipedia.org/wiki/Intelligent_agent)
- [Wikipedia: Multi-armed bandit](https://en.wikipedia.org/wiki/Multi-armed_bandit)
- [Wikipedia: Q-learning](https://en.wikipedia.org/wiki/Q-learning)
- [Python belgeleri: random](https://docs.python.org/3/library/random.html)
