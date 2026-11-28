---
title: Sezgisel arama (Heuristic Search)
description: Sezgisel fonksiyonun ne olduğu, kabul edilebilirlik ve baskınlık, açgözlü en iyi öncelikli arama, 8 bulmacasında yanlış yerdeki taşlar ve Manhattan uzaklığı, gevşetilmiş problemlerden sezgi türetmek, sezgi kalitesinin A* üzerindeki etkisi, tepe tırmanma ve yerel arama, rastgele yeniden başlatma ve benzetimli tavlama.
---

# Sezgisel arama (Heuristic Search)

Sezgisel arama (**heuristic search**), hedefe ne kadar kaldığını tahmin eden bir fonksiyonla aramayı yönlendirmektir. Körlemesine her yöne bakmak yerine, tahmine göre umut verici görünen seçenekler önce denenir. Bu sayfada iyi bir tahminin nasıl tasarlandığını, tahmine dayanan açgözlü aramayı ve tepe tırmanma gibi yerel arama yöntemlerini göreceksiniz. [A* araması](./a-star-search) sayfasında tahminleri kullanmaya başlamıştık; burada onları nasıl bulacağımızı öğreniyoruz.

::: info Bu konuda
- "Sezgisel" ne demek, sezgisel fonksiyon ne işe yarar?
- İyi bir tahminin özellikleri: kabul edilebilirlik ve baskınlık
- Açgözlü en iyi öncelikli arama ve neden en kısa yolu kaçırdığı
- 8 bulmacası: yanlış yerdeki taşlar ve Manhattan uzaklığı
- Gevşetilmiş problemlerden sezgi türetmek
- Tahminin kalitesi A*'ın işini ne kadar azaltır?
- Yerel arama: tepe tırmanma, yerel tepeler ve düzlükler
- Rastgele yeniden başlatma ve benzetimli tavlama
:::

## "Sezgisel" ne demek?

İngilizcedeki "heuristic" sözcüğü, Yunanca "bulmak, keşfetmek" anlamına gelen bir fiilden türemiştir; Arşimet'e atfedilen "Eureka!" ("Buldum!") ünlemi de aynı köktendir. Türkçede "sezgisel" diye karşılanır. Gündelik dilde sezgisel bir yöntem, her zaman doğru sonucu garanti etmeyen ama çoğu zaman işe yarayan, hızlı bir kestirme kuraldır.

Hayatınızda pek çok sezgisel kural kullanırsınız:

- Markette en kısa kasa kuyruğunu seçersiniz. Her zaman en hızlı kuyruk o değildir (öndeki kişinin arabası dolu olabilir), ama çoğu zaman iyi bir seçimdir.
- Bilmediğiniz bir şehirde, gitmek istediğiniz yöne doğru giden sokağı seçersiniz. Sokak çıkmaz olabilir, ama rastgele bir sokaktan daha iyi bir tahmindir.
- Satrançta "merkezi kontrol et" ya da "taşını boşuna verme" gibi kurallar, bütün hamleleri sonuna kadar hesaplamadan iyi hamle seçmeye yardım eder.

Arama algoritmalarında sezgi bir sayıya dönüşür. Bir durumdan hedefe kalan maliyet için tahmin üreten fonksiyona **sezgisel fonksiyon** (**heuristic function**) denir ve **h(n)** ile gösterilir. h(n) küçükse n hedefe yakın görünüyor, büyükse uzak görünüyor demektir. Hedefin kendisi için h = 0'dır.

Sezgisel fonksiyonu kullanan aramalara **bilgili arama** (**informed search**) denir. BFS ve DFS gibi tahmin kullanmayan aramalar ise **bilgisiz arama** (**uninformed search**) olarak adlandırılır. Bu ayrımın genel tablosu [Arama algoritmaları](./search-algorithms) konusunda.

::: tip Akılda tutun
Sezgisel fonksiyon, "hedefe daha ne kadar var?" sorusuna hızlı ama kesin olmayan bir cevap verir. Arama bu cevabı, hangi seçeneğe önce bakacağına karar vermek için kullanır.
:::

## İyi bir tahminin özellikleri

Her tahmin işe yaramaz. Bir sezgisel fonksiyonu değerlendirirken üç soru sorulur.

**1. Gerçeği aşıyor mu?** Tahmin hiçbir durumda gerçek kalan maliyetten büyük değilse **kabul edilebilir** (**admissible**) olarak adlandırılır. Kabul edilebilir bir tahmin iyimserdir. [A* araması](./a-star-search) sayfasında gördüğümüz gibi, A* kabul edilebilir bir tahminle her zaman en kısa yolu bulur. Daha güçlü bir özellik olan **tutarlılık** (**consistency**) da o sayfada anlatılıyor.

**2. Gerçeğe ne kadar yakın?** İki kabul edilebilir tahminden, her durumda diğerinden küçük olmayan tahmin ona **baskındır** (**dominates**). Baskın tahmin gerçeğe daha yakındır ve A*'a daha az düğüm açtırır. h = 0 her zaman kabul edilebilirdir ama hiçbir bilgi taşımaz; en zayıf tahmindir.

**3. Hesaplaması ne kadar sürüyor?** Tahmin, aramada her düğüm için hesaplanır. Çok iyi ama hesaplaması uzun süren bir tahmin, kazandırdığı zamandan fazlasını harcayabilir. En uç örnek, tahmin olarak gerçek maliyeti hesaplamaktır: bu, problemi her düğümde baştan çözmek demektir.

İyi bir sezgisel fonksiyon bu üç soruyu dengeler: gerçeği aşmaz, gerçeğe olabildiğince yaklaşır ve hızlı hesaplanır.

## Açgözlü en iyi öncelikli arama

En basit sezgisel arama, yalnızca tahmine bakandır: sınırdan her seferinde **h değeri en küçük** düğümü genişletir. Buna **açgözlü en iyi öncelikli arama** (**greedy best-first search**) denir. "Açgözlü" sözü, aramanın her adımda o an en iyi görünen seçeneği kapmasından gelir; geçmişte ne kadar yol gittiğine bakmaz.

BFS ve DFS sayfalarındaki haritayı kullanalım. İzmir'den Eskişehir'e gidiyoruz. Tahmin, her şehirden Eskişehir'e kuş uçuşu uzaklıktır (10'a yuvarlanmış, km).

<AiAstarMapDiagram />

```python
import heapq
from itertools import count

harita = {
    "İzmir":     {"Manisa": 40, "Balıkesir": 175},
    "Manisa":    {"İzmir": 40, "Uşak": 190},
    "Balıkesir": {"İzmir": 175, "Bursa": 150},
    "Bursa":     {"Balıkesir": 150, "Eskişehir": 150},
    "Uşak":      {"Manisa": 190, "Denizli": 165, "Kütahya": 140, "Afyon": 115},
    "Denizli":   {"Uşak": 165},
    "Kütahya":   {"Uşak": 140, "Afyon": 100, "Eskişehir": 80},
    "Afyon":     {"Uşak": 115, "Kütahya": 100, "Eskişehir": 150},
    "Eskişehir": {"Bursa": 150, "Kütahya": 80, "Afyon": 150},
}

kus_ucusu = {
    "İzmir": 330, "Manisa": 300, "Balıkesir": 230, "Bursa": 130,
    "Uşak": 160, "Denizli": 260, "Kütahya": 60, "Afyon": 110,
    "Eskişehir": 0,
}

def acgozlu(baslangic, hedef, h):
    sira = count()
    sinir = [(h[baslangic], next(sira), baslangic)]   # öncelik yalnızca h
    ebeveyn = {baslangic: None}
    while sinir:
        _, _, dugum = heapq.heappop(sinir)
        print("çıkarılan:", dugum)
        if dugum == hedef:
            yol = []
            while dugum is not None:
                yol.append(dugum)
                dugum = ebeveyn[dugum]
            return yol[::-1]
        for komsu in harita[dugum]:
            if komsu not in ebeveyn:
                ebeveyn[komsu] = dugum
                heapq.heappush(sinir, (h[komsu], next(sira), komsu))
    return None

print(acgozlu("İzmir", "Eskişehir", kus_ucusu))
# → çıkarılan: İzmir
# → çıkarılan: Balıkesir
# → çıkarılan: Bursa
# → çıkarılan: Eskişehir
# → ['İzmir', 'Balıkesir', 'Bursa', 'Eskişehir']
```

Kod, A* sayfasındaki koda çok benzer. Tek önemli fark öncelik değeridir: A* `g + h` kullanıyordu, burada yalnızca `h` var. Bu yüzden `g` sözlüğüne de gerek kalmıyor; ziyaret edilenleri `ebeveyn` sözlüğü tutuyor.

Arama şöyle ilerler. İzmir'in komşuları Manisa (h = 300) ve Balıkesir'dir (h = 230). Balıkesir Eskişehir'e kuş uçuşu daha yakın göründüğü için seçilir. Sonra Bursa (h = 130), sonra Eskişehir. Yalnızca 3 şehir genişletilir (İzmir, Balıkesir, Bursa) ve 4. adımda hedef çıkar.

Bulunan yol 475 km'dir. Oysa Manisa, Uşak ve Kütahya üzerinden 450 km'lik bir yol vardı. Açgözlü arama onu kaçırdı, çünkü ilk adımda Manisa'yı "uzak" buldu: Manisa İzmir'e çok yakındır ve Eskişehir'e kuş uçuşu uzaklığı İzmir'inkinden pek az kısadır. Oysa Manisa'ya gitmek yalnızca 40 km'ye mal oluyordu. Açgözlü arama bu bilgiyi, yani g'yi, hiç kullanmaz.

Üç aramayı aynı haritada karşılaştıralım:

| Arama | Sınırdan seçilen | Genişletilen şehir | Bulunan yol |
| --- | --- | --- | --- |
| [BFS](./breadth-first-search) | En eski düğüm | 8 | 475 km |
| Açgözlü en iyi öncelikli | En küçük h | 3 | 475 km |
| [A*](./a-star-search) | En küçük g + h | 5 | 450 km, en kısa |

Açgözlü arama en az işi yaptı, ama en kısa yolu bulamadı. A* biraz daha fazla iş yaparak en kısa yolu buldu.

::: warning Açgözlü arama en kısa yolu garanti etmez
Açgözlü arama hedefe doğru hızla ilerler, ama yalnızca kalan mesafeye baktığı için pahalı yollara sapabilir. Hedefe yakın görünen bir düğüme varmak için ödenen bedeli hesaba katmaz. Çözümün kalitesi önemliyse A*'ı kullanın; açgözlü aramayı "hızlı bir çözüm yeter" dediğiniz yerlerde tercih edin.
:::

::: warning Ziyaret kaydı tutmayan açgözlü arama döngüye girebilir
Yukarıdaki kod, `ebeveyn` sözlüğüyle her şehri bir kez kuyruğa koyar. Bu kayıt olmasaydı, açgözlü arama iki şehir arasında gidip gelebilirdi: A'nın komşusu B hedefe yakın görünür, B'nin komşusu A da yakın görünür. Sonlu bir grafta bile ziyaret edilenleri tutmayan açgözlü arama hedefe hiç varamayabilir.
:::

## Sezgi tasarlamak: 8 bulmacası

Haritada kuş uçuşu uzaklık hazır bir tahmindi. Peki şehir ve yol olmayan bir problemde tahmin nereden gelir? Klasik örnek **8 bulmacasıdır** (**8-puzzle**).

8 bulmacası 3×3'lük bir çerçevede 1'den 8'e numaralı sekiz kare taş ve bir boşluktan oluşur. Boşluğun yanındaki bir taş boşluğa kaydırılabilir. Amaç, taşları hedef düzene getirmektir. Bu sayfada hedef düzen şudur:

```text
1 2 3
4 5 6
7 8 _
```

Bulmacanın bir durumu, dokuz karede hangi taşın durduğudur. Bir eylem, boşluğun yanındaki taşlardan birini kaydırmaktır. Her hamlenin maliyeti 1'dir. Durumlar, eylemler ve hedef testiyle bir problemin bu şekilde tanımlanması [Durum uzayı araması](./state-space-search) konusunda ayrıntılı anlatılır.

İki tahmin önerelim:

- **h₁: yanlış yerdeki taşların sayısı** (**misplaced tiles**). Hedefteki yerinde olmayan her taş için 1 sayılır. Boşluk sayılmaz.
- **h₂: Manhattan uzaklıklarının toplamı** (**Manhattan distance**). Her taş için, şu anki yeriyle hedefteki yeri arasındaki satır farkı ile sütun farkı toplanır. Sonra bütün taşların uzaklıkları toplanır.

<AiPuzzleHeuristicDiagram />

Python'da bir durumu, dokuz sayılık bir demetle (**tuple**) gösteriyoruz. Sayılar tahtayı soldan sağa, yukarıdan aşağı okur; 0 boşluktur:

```python
hedef = (1, 2, 3,
         4, 5, 6,
         7, 8, 0)

def yanlis_yerdekiler(durum):
    return sum(1 for i, tas in enumerate(durum) if tas != 0 and tas != hedef[i])

def manhattan(durum):
    toplam = 0
    for i, tas in enumerate(durum):
        if tas == 0:
            continue                                 # boşluk sayılmaz
        j = hedef.index(tas)                         # taşın hedefteki konumu
        toplam += abs(i // 3 - j // 3) + abs(i % 3 - j % 3)
    return toplam

ornek = (8, 1, 3,
         4, 0, 2,
         7, 6, 5)
print(yanlis_yerdekiler(ornek))   # → 5
print(manhattan(ornek))           # → 10
```

Konum hesabını açalım. Dokuz karelik demetteki i. kare, `i // 3`. satırda ve `i % 3`. sütundadır (`//` tam bölme, `%` kalan). Örneğin 8 numaralı taş şu an 0. karede, yani 0. satır 0. sütundadır. Hedefte 7. karededir: 2. satır, 1. sütun. Uzaklık |0 − 2| + |0 − 1| = 3'tür. Diğer taşlar için hesap şekildeki tabloda.

İki tahmin de kabul edilebilirdir:

- **h₁:** Yanlış yerdeki her taş, yerine gitmek için en az bir kez hareket etmelidir. Bu yüzden gereken hamle sayısı en az h₁'dir.
- **h₂:** Bir hamle bir taşı yalnızca bir kare, yalnızca yatay ya da dikey yönde götürür. Bir taş, Manhattan uzaklığı kadar hamleden önce yerine varamaz. Hamleler aynı anda yalnızca bir taşı oynattığı için, bütün taşların uzaklıklarının toplamı da gereken hamle sayısını aşamaz.

Ayrıca her durumda h₂ ≥ h₁'dir: yanlış yerdeki her taşın Manhattan uzaklığı en az 1'dir. Yani h₂, h₁'e **baskındır**. Örnekte h₁ = 5, h₂ = 10 çıktı.

::: tip Akılda tutun
Bir tahminin kabul edilebilir olduğunu göstermek için şu soruyu sorun: "Gerçek çözüm bu tahminden daha az hamleyle bitebilir mi?" Cevap her durumda "hayır" ise tahmin kabul edilebilirdir.
:::

## Gevşetilmiş problemlerden sezgi türetmek

h₁ ve h₂ rastgele bulunmuş fikirler değildir. İkisi de aynı tarifle türetilebilir: problemin kurallarından bazılarını kaldırıp daha kolay bir problem elde etmek ve o kolay problemin çözüm maliyetini tahmin olarak kullanmak. Kuralları gevşetilmiş bu kolay probleme **gevşetilmiş problem** (**relaxed problem**) denir.

8 bulmacasının hamle kuralı şudur:

> Bir taş A karesinden B karesine gidebilir, **eğer** A ile B komşuysa **ve** B boşsa.

Bu kuraldan parça kaldıralım:

| Gevşetilmiş kural | Gevşetilmiş problemin çözümü | Ortaya çıkan tahmin |
| --- | --- | --- |
| Taş, A ile B komşuysa B'ye gidebilir (B'nin boş olması gerekmez) | Her taş kendi yolunu, başkasını beklemeden yürür | h₂: Manhattan uzaklığı |
| Taş herhangi bir kareye gidebilir | Yanlış yerdeki her taş tek hamlede yerine konur | h₁: yanlış yerdeki taşlar |

Haritadaki kuş uçuşu uzaklık da aynı tarifle bulunur. Gerçek kural "yalnızca yollar üzerinden gidebilirsiniz"dir. Bu kuralı kaldırınca, iki nokta arasında düz çizgide uçabilirsiniz; gevşetilmiş problemin çözümü kuş uçuşu uzaklıktır.

Bu tarifin güzel bir garantisi vardır. Gevşetilmiş problemde, orijinal problemin bütün çözümleri hala geçerlidir; üstüne yeni ve daha kısa çözümler de eklenmiştir. Bu yüzden gevşetilmiş problemin en iyi çözümü, orijinal problemin en iyi çözümünden pahalı olamaz. Yani bu yolla bulunan her tahmin **kendiliğinden kabul edilebilirdir**.

Birden çok kabul edilebilir tahmin bulduysanız, hangisini seçeceğinize karar vermek zorunda değilsiniz. Her durumda en büyüğünü alan `max(h₁(n), h₂(n))` de kabul edilebilirdir, çünkü hiçbiri gerçeği aşmıyorsa en büyükleri de aşamaz. Ve her ikisine de baskındır.

::: tip Akılda tutun
Tahmin bulmanın güvenilir tarifi: problemin bir kuralını kaldırın, kolaylaşan problemi çözün ve onun maliyetini tahmin olarak kullanın. Böyle bulunan tahmin gerçeği aşmaz.
:::

## Tahminin kalitesi A*'ı ne kadar hızlandırır?

Şimdi üç tahmini aynı bulmacada A* ile deneyelim. Başlangıç olarak çözümü 31 hamle süren bir durum seçtik. Wikipedia'daki 15 bulmacası maddesine göre 8 bulmacasının her durumu en fazla 31 hamlede çözülebilir; yani bu durum en zorlarından biridir. Kod, A* sayfasındaki ızgara örneğiyle aynı düzendedir; tek fark komşu durumların üretilmesidir:

```python
import heapq
from itertools import count

def komsu_durumlar(durum):
    bos = durum.index(0)
    satir, sutun = divmod(bos, 3)                    # boşluğun satırı ve sütunu
    for ds, dk in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        s, k = satir + ds, sutun + dk
        if 0 <= s < 3 and 0 <= k < 3:
            yeni = list(durum)
            j = s * 3 + k
            yeni[bos], yeni[j] = yeni[j], yeni[bos]   # taşı boşluğa kaydır
            yield tuple(yeni)

def a_yildiz(baslangic, h):
    sira = count()
    sinir = [(h(baslangic), next(sira), baslangic)]
    g = {baslangic: 0}
    genisletilen = 0
    while sinir:
        f, _, durum = heapq.heappop(sinir)
        if durum == hedef:
            return g[durum], genisletilen
        if f > g[durum] + h(durum):                  # eski kayıt: atla
            continue
        genisletilen += 1
        for yeni in komsu_durumlar(durum):
            yeni_g = g[durum] + 1
            if yeni not in g or yeni_g < g[yeni]:
                g[yeni] = yeni_g
                heapq.heappush(sinir, (yeni_g + h(yeni), next(sira), yeni))

baslangic = (8, 6, 7,
             2, 5, 4,
             3, 0, 1)
for ad, h in (("h = 0", lambda d: 0),
              ("yanlış yerdeki taşlar", yanlis_yerdekiler),
              ("Manhattan", manhattan)):
    adim, sayi = a_yildiz(baslangic, h)
    print(f"{ad:22} {adim} hamle, {sayi:6} durum genişletildi")
```

Çıktı:

```text
h = 0                  31 hamle, 181438 durum genişletildi
yanlış yerdeki taşlar  31 hamle, 143839 durum genişletildi
Manhattan              31 hamle,  20290 durum genişletildi
```

Üç arama da 31 hamlelik en kısa çözümü buldu, çünkü üç tahmin de kabul edilebilir. Ama yaptıkları iş çok farklı:

- **h = 0** ile A*, 181.438 durum genişletti. 8 bulmacasında başlangıçtan ulaşılabilen durum sayısı 181.440'tır (bunu [Durum uzayı araması](./state-space-search) sayfasında Python ile sayıyoruz). Yani arama, neredeyse bütün durum uzayını taradı.
- **h₁** ile yaklaşık 144 bin durum. Bir iyileşme var, ama küçük: h₁ bu zor durumda gerçek maliyetin (31) çok altında kalıyor.
- **h₂** ile yalnızca 20.290 durum. h = 0'a göre yaklaşık 9 kat daha az iş.

Bu, baskınlığın pratikteki anlamıdır: gerçeğe daha yakın olan kabul edilebilir tahmin, A*'ın açtığı durum sayısını büyük ölçüde azaltır. Daha büyük bulmacalarda bu fark, saniyelerle yıllar arasındaki fark olabilir: 15 bulmacasının ulaşılabilir durum sayısı yaklaşık 10¹³'tür.

::: warning "Daha büyük tahmin daha iyidir" kuralının sınırı
Baskınlık kuralı yalnızca kabul edilebilir tahminler arasında geçerlidir. Bir tahmini sırf büyük olsun diye bir katsayıyla çarparsanız, gerçeği aşabilir. A* sayfasında kuş uçuşu uzaklığı 3 ile çarpınca A*'ın 475 km'lik, en kısa olmayan yolu bulduğunu gördük. Tahmini büyütmenin güvenli yolu, gevşetilmiş problemi daha az gevşetmektir.
:::

## Yerel arama: yol değil, durum aramak

Şimdiye kadarki bütün aramalar bir **yol** arıyordu: İzmir'den Eskişehir'e, karışık bulmacadan çözülmüş bulmacaya. Bazı problemlerde ise yolun hiçbir önemi yoktur; yalnızca **son durum** önemlidir. Bir sınav programı hazırlarken, programa hangi sırayla vardığınız kimsenin umurunda olmaz; önemli olan son programın çakışmasız olmasıdır.

Bu tür problemler için **yerel arama** (**local search**) yöntemleri kullanılır. Yerel arama bir sınır ya da arama ağacı tutmaz. Elinde yalnızca **tek bir durum** vardır ve onu adım adım iyileştirmeye çalışır. Bu yüzden çok az bellek kullanır ve çok büyük problemlere uygulanabilir.

Klasik örnek **sekiz vezir problemidir** (**8-queens problem**). 8×8'lik bir satranç tahtasına sekiz vezir, hiçbiri diğerini tehdit etmeyecek şekilde yerleştirilmelidir. Vezir aynı satırdaki, aynı sütundaki ve aynı çaprazdaki taşları tehdit eder. Durumu şöyle gösterelim: her sütunda bir vezir var ve `durum[sutun]` o sütundaki vezirin satırıdır. Sezgisel değer, birbirini tehdit eden vezir çiftlerinin sayısıdır. Amaç bu sayıyı 0'a indirmektir.

## Tepe tırmanma

En basit yerel arama **tepe tırmanmadır** (**hill climbing**). Fikri, sisli bir dağda tepeye çıkmaya çalışan bir yürüyüşçüye benzer. Yürüyüşçü uzağı göremez. Yalnızca bulunduğu yerin çevresindeki adımları yoklar ve en çok yukarı çıkaran adımı atar. Hiçbir adım yukarı çıkarmıyorsa durur ve "tepedeyim" der.

Algoritma:

1. Bir başlangıç durumu seçin (çoğu zaman rastgele).
2. Durumun bütün **komşularını** üretin. Sekiz vezirde bir komşu, tek bir veziri kendi sütununda başka bir satıra taşımaktır: 8 sütun × 7 başka satır = 56 komşu.
3. Komşular arasında en iyisi şu anki durumdan daha iyiyse ona geçin ve 2. adıma dönün.
4. Değilse durun ve şu anki durumu verin.

Bizim problemde "daha iyi" demek "daha az tehdit eden çift" demektir. Yani aslında bir tepeye değil, bir vadinin dibine iniyoruz. İki bakış açısı aynıdır: değeri eksiyle çarparsanız iniş tırmanışa dönüşür.

```python
import random

N = 8

def cakismalar(durum):
    sayi = 0
    for a in range(N):
        for b in range(a + 1, N):
            if durum[a] == durum[b] or abs(durum[a] - durum[b]) == b - a:
                sayi += 1                    # aynı satırda ya da aynı çaprazda
    return sayi

def tepe_tirmanma(durum):
    while True:
        en_iyi, en_iyi_deger = None, cakismalar(durum)
        for sutun in range(N):
            for satir in range(N):
                if satir == durum[sutun]:
                    continue
                komsu = durum[:sutun] + [satir] + durum[sutun + 1:]
                deger = cakismalar(komsu)
                if deger < en_iyi_deger:     # yalnızca kesin iyileşme kabul
                    en_iyi, en_iyi_deger = komsu, deger
        if en_iyi is None:                   # hiçbir komşu daha iyi değil
            return durum
        durum = en_iyi

random.seed(1)
basarili = 0
for _ in range(1000):
    sonuc = tepe_tirmanma([random.randrange(N) for _ in range(N)])
    if cakismalar(sonuc) == 0:
        basarili += 1
print(basarili, "/ 1000 denemede çözüm bulundu")   # → 156 / 1000 denemede çözüm bulundu
```

`cakismalar` her vezir çiftine bakar. İki vezir aynı satırdaysa ya da satır farkları sütun farklarına eşitse (aynı çapraz) çift sayılır. Aynı sütunda iki vezir olamaz, çünkü durum gösterimi bunu baştan engeller.

`tepe_tirmanma` her turda 56 komşunun hepsini dener ve en iyisini seçer. Bu sürüme **en dik tırmanma** (**steepest-ascent hill climbing**) denir. Hiçbir komşu daha az çakışma vermediğinde durur.

Son kısım algoritmayı 1.000 rastgele başlangıçtan çalıştırır. `random.seed(1)` rastgele sayı üretecini sabit bir başlangıca ayarlar; böylece kodu her çalıştırdığınızda aynı 1.000 başlangıç üretilir ve aynı sonucu görürsünüz. Sonuç: tepe tırmanma 1.000 denemenin yalnızca **156'sında** çözüme ulaştı. Geri kalan 844 denemede, hala tehdit eden çiftler varken durdu.

## Tepe tırmanma neden takılır?

Tepe tırmanma yalnızca yakın çevresine baktığı için üç tür arazide takılır:

<AiHillClimbingDiagram />

- **Yerel tepe** (**local maximum**): Bütün komşulardan daha iyi, ama en iyi çözüm olmayan bir durum. Yürüyüşçü küçük bir tepenin üstündedir; her yön aşağı iner, ama asıl zirve başka yerdedir. Sekiz vezirde bu, örneğin tek bir çiftin tehdit ettiği ama hiçbir tek vezir hamlesinin durumu düzeltmediği bir dizilimdir.
- **Düzlük** (**plateau**): Komşuların hepsinin aynı değerde olduğu düz bir bölge. Hangi yöne gidileceğine dair hiçbir ipucu yoktur. Yukarıdaki kod yalnızca kesin iyileşmeyi kabul ettiği için düzlükte hemen durur.
- **Sırt** (**ridge**): Yukarı doğru giden ama dar, çapraz bir yol. Her tek adım yamaçtan aşağı düşürdüğü için, tepe tırmanma yukarı giden yönü tek adımla bulamaz ve zikzak çizerek çok yavaş ilerler ya da durur.

::: warning Tepe tırmanmanın durması "çözüm yok" demek değildir
Tepe tırmanma bir yerel tepede durduğunda, problemin çözümü olmadığını söylemiş olmaz. Yalnızca o noktadan tek adımla daha iyiye gidilemediğini söyler. Sekiz vezirin 92 çözümü vardır, ama denemelerin yüzde 84'ü hiçbirine ulaşamadan durdu. Sonucun hedef olup olmadığını (burada `cakismalar(sonuc) == 0`) her zaman ayrıca denetleyin.
:::

## Yerel tepelerden kaçmak

**Rastgele yeniden başlatma** (**random-restart hill climbing**) en basit çaredir: tepe tırmanma takılırsa, rastgele yeni bir durumdan baştan başlayın. Her deneme başarılı olmasa da, yeterince denemeden biri çözüme ulaşır. Yukarıdaki ölçüme göre her deneme yaklaşık yüzde 15,6 olasılıkla başarılıdır; bu durumda ortalama 6 – 7 denemede bir çözüm bulunur.

```python
def yeniden_baslatmali(tohum):
    random.seed(tohum)
    deneme = 0
    while True:
        deneme += 1
        sonuc = tepe_tirmanma([random.randrange(N) for _ in range(N)])
        if cakismalar(sonuc) == 0:
            return sonuc, deneme

cozum, deneme = yeniden_baslatmali(7)
print(cozum, "-", deneme, "denemede")   # → [2, 4, 1, 7, 0, 6, 3, 5] - 3 denemede
```

Bu çalıştırmada üçüncü deneme bir çözüm buldu. `[2, 4, 1, 7, 0, 6, 3, 5]`, 0. sütundaki vezirin 2. satırda, 1. sütundakinin 4. satırda olduğunu ve bu şekilde devam ettiğini söyler. Hiçbir iki vezir aynı satırda ya da aynı çaprazda değildir.

Tepe tırmanmanın takılma sorununa karşı geliştirilmiş başka yöntemler de vardır:

- **Yan adımlar** (**sideways moves**): Daha iyi komşu yoksa, eşit değerli bir komşuya geçmeye izin verilir. Bu, düzlüklerden çıkmaya yardım eder. Sonsuz dolaşmayı önlemek için yan adım sayısına bir sınır konur.
- **Rastgele tepe tırmanma** (**stochastic hill climbing**): En iyi komşu yerine, iyileştiren komşulardan biri rastgele seçilir. Arama her seferinde aynı yolu izlemediği için farklı tepelere varabilir.
- **Benzetimli tavlama** (**simulated annealing**): Adını, metali yüksek sıcaklıkta ısıtıp yavaşça soğutarak sağlamlaştıran tavlama işleminden alır. Algoritma bazen **daha kötü** bir komşuya da geçer. Kötü hamleyi kabul etme olasılığı "sıcaklık" adlı bir değere bağlıdır. Başta sıcaklık yüksektir ve kötü hamleler sık kabul edilir; arama yerel tepelerden kolayca çıkar. Sıcaklık yavaşça düşürüldükçe arama giderek yalnızca iyileştiren hamleleri kabul eder hale gelir. Kirkpatrick, Gelatt ve Vecchi bu yaklaşımı 1983'te gezgin satıcı problemine uyguladılar ve "simulated annealing" adını önerdiler; Černý de 1985'te benzer bir yöntemi bağımsız olarak yayımladı.

::: tip Akılda tutun
Yerel arama tek bir durumu iyileştirir ve az bellekle büyük problemlere uygulanır. Bedeli, yerel tepelerde takılabilmesidir. Rastgele yeniden başlatma ve benzetimli tavlama bu sorunu hafifletir, ama en iyi çözümü garanti etmez.
:::

## Hangi yöntemi ne zaman kullanmalı?

| Durum | Uygun yöntem | Neden? |
| --- | --- | --- |
| En düşük maliyetli yol gerekli, iyi bir tahmin var | [A*](./a-star-search) | Kabul edilebilir tahminle en kısa yolu bulur. |
| Hızlıca bir yol bulmak yeterli | Açgözlü en iyi öncelikli arama | En az düğümü açar, ama en kısa yolu garanti etmez. |
| Yol önemsiz, yalnızca iyi bir son durum aranıyor | Tepe tırmanma, yeniden başlatma | Tek durum tutar, çok az bellek kullanır. |
| Çok sayıda yerel tepe var | Benzetimli tavlama | Kötü hamleleri de kabul ederek yerel tepelerden çıkar. |
| Kurallar ve kısıtlar açıkça yazılabiliyor | [Kısıt sağlama](./constraint-satisfaction) | Kısıtları kullanarak arama uzayını budar. |
| Hiç tahmin yok | [BFS](./breadth-first-search), [DFS](./depth-first-search) | Bilgisiz arama; tahmin gerektirmez. |

## Sık yapılan hatalar

::: warning Tahmini sezgiyle değil, kanıtla kabul edilebilir saymak
"Kabaca doğru görünüyor" diye seçilen bir tahmin bazı durumlarda gerçeği aşabilir ve A*'ın en kısa yol garantisini sessizce bozar. Tahmininizi bir gevşetilmiş problemden türetin ya da neden gerçeği aşamayacağını bir cümleyle açıklayabildiğinizden emin olun. Küçük örneklerde, tahmini gerçek en kısa yol uzunluklarıyla karşılaştırarak sınayın.
:::

::: warning Pahalı bir tahminin maliyetini unutmak
Tahmin her düğümde hesaplanır. Hesaplaması çok uzun süren bir tahmin, açılan düğüm sayısını azaltsa bile toplam süreyi artırabilir. Bir tahmini değerlendirirken yalnızca kaç düğüm açtırdığına değil, toplam çalışma süresine de bakın.
:::

::: warning Yerel aramadan en iyi çözümü beklemek
Tepe tırmanma ve benzetimli tavlama genellikle "iyi" bir çözüm bulur, ama en iyisini bulduğunu kanıtlamaz. En iyi çözüm gerekiyorsa ve problem küçükse A* ya da kısıt sağlama gibi sistematik yöntemleri kullanın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Sezgisel arama | heuristic search | Hedefe kalan maliyet tahminiyle yönlendirilen arama. |
| Sezgisel fonksiyon, h(n) | heuristic function | Bir durumdan hedefe kalan maliyet için tahmin. |
| Bilgili arama | informed search | Sezgisel fonksiyon kullanan arama. |
| Bilgisiz arama | uninformed search | Tahmin kullanmayan arama (BFS, DFS). |
| Kabul edilebilir | admissible | Gerçek kalan maliyeti hiç aşmayan tahmin. |
| Baskınlık | dominance | Bir tahminin her durumda diğerinden küçük olmaması. |
| Açgözlü en iyi öncelikli arama | greedy best-first search | Yalnızca h değeri en küçük düğümü genişleten arama. |
| Yanlış yerdeki taşlar | misplaced tiles | 8 bulmacasında yerinde olmayan taş sayısı (h₁). |
| Manhattan uzaklığı | Manhattan distance | Satır ve sütun farklarının toplamı (h₂). |
| Gevşetilmiş problem | relaxed problem | Bazı kuralları kaldırılmış, daha kolay problem. |
| Yerel arama | local search | Tek bir durumu adım adım iyileştiren arama. |
| Tepe tırmanma | hill climbing | Her adımda en iyi komşuya geçen yerel arama. |
| Yerel tepe | local maximum | Komşularından iyi ama en iyi olmayan durum. |
| Düzlük | plateau | Komşuların aynı değerde olduğu bölge. |
| Sırt | ridge | Tek adımlarla tırmanılması zor, dar ve çapraz yükselti. |
| Rastgele yeniden başlatma | random restart | Takılınca rastgele yeni bir durumdan baştan başlamak. |
| Benzetimli tavlama | simulated annealing | Kötü hamleleri azalan bir olasılıkla kabul eden yerel arama. |

## Özet

::: tip Özet
- Sezgisel fonksiyon h(n), bir durumdan hedefe kalan maliyet için hızlı bir tahmindir. Hedefte h = 0'dır.
- İyi bir tahmin gerçeği aşmaz (kabul edilebilir), gerçeğe yakındır (baskın) ve hızlı hesaplanır.
- Açgözlü en iyi öncelikli arama yalnızca h'ye bakar: örnek haritada 3 şehir açarak 475 km'lik yolu bulur, 450 km'lik en kısa yolu kaçırır.
- 8 bulmacasında h₁ yanlış yerdeki taşları, h₂ Manhattan uzaklıklarını sayar. İkisi de kabul edilebilirdir ve h₂, h₁'e baskındır.
- Problemin kurallarını gevşetmek, kendiliğinden kabul edilebilir tahminler üretir.
- 31 hamlelik bir 8 bulmacasında A*, h = 0 ile 181.438, h₁ ile 143.839, h₂ ile 20.290 durum açar.
- Yerel arama tek bir durumu iyileştirir. Tepe tırmanma sekiz vezirde denemelerin yaklaşık yüzde 16'sında çözüme ulaşır; rastgele yeniden başlatma ve benzetimli tavlama takılmayı hafifletir.
:::

## Kaynaklar

- [Wikipedia: Heuristic (computer science)](https://en.wikipedia.org/wiki/Heuristic_(computer_science))
- [Wikipedia: Admissible heuristic](https://en.wikipedia.org/wiki/Admissible_heuristic)
- [Wikipedia: Hill climbing](https://en.wikipedia.org/wiki/Hill_climbing)
- [Wikipedia: Simulated annealing](https://en.wikipedia.org/wiki/Simulated_annealing)
- [Wikipedia: 15 puzzle](https://en.wikipedia.org/wiki/15_puzzle)
- [Russell ve Norvig, Artificial Intelligence: A Modern Approach (kitabın sitesi)](https://aima.cs.berkeley.edu/)
