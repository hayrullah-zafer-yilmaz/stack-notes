---
title: Hedef tabanlı ajanlar (Goal-Based Agents)
description: Refleks kurallarının yetmediği ızgara dünyası, hedef ve hedef sınaması, hedef tabanlı ajanın yapısı, problemi arama problemi olarak tanımlama, genişlik öncelikli arama ile plan bulma, planı uygularken yeniden planlama, hedefi değiştirmenin kolaylığı, arama algoritması seçimi ve hedef tabanlı ajanların sınırları.
---

# Hedef tabanlı ajanlar (Goal-Based Agents)

Hedef tabanlı ajan (**goal-based agent**), eylemlerini bir hedefe ulaştırıp ulaştırmadıklarına göre seçen ajandır. Tepkisel ajan "şu an hangi kural uyuyor?" diye sorar. Hedef tabanlı ajan ise "bu eylemleri yaparsam hedefe varır mıyım?" diye sorar ve cevabı bulmak için eylem dizilerini kafasında dener. Bu sayfada [Tepkisel ajanlar](./reactive-agents) konusundaki süpürge robotunu duvarları olan bir ızgaraya taşıyacak, refleks kurallarının orada neden takıldığını görecek ve robota arama yaparak plan çıkarmayı öğreteceksiniz.

::: info Bu konuda
- Refleks kurallarının yetmediği bir dünya: duvarlı ızgara
- Hedef ve hedef sınaması nedir?
- Hedef tabanlı ajanın yapısı: "bu eylemi yaparsam ne olur?" sorusu
- Problemi arama problemi olarak tanımlamak
- Genişlik öncelikli arama ile plan bulmak (Python)
- Planı uygularken beklenmedik bir engelle karşılaşmak ve yeniden planlamak
- Hedefi değiştirmek neden kolaydır?
- Hangi arama algoritması, ne zaman?
- Hedef tabanlı ajanın sınırları
:::

## Refleks kuralları yetmediğinde

Önceki konudaki robot iki karelik bir dünyada yaşıyordu. Şimdi onu daha gerçekçi bir yere taşıyalım: beşe beş karelik bir ızgara (**grid**). Bazı karelerde duvar vardır. Robot sol üst köşede, şarj istasyonu sağ üst köşededir. İkisinin arasında aşağı doğru uzanan bir duvar sütunu vardır.

Haritayı Python'da metinlerden oluşan bir liste olarak yazalım. Her metin bir satırdır. `.` boş kareyi, `#` duvarı gösterir. Kareleri `(satır, sütun)` çiftiyle adlandıracağız ve saymaya 0'dan başlayacağız: robot `(0, 0)` karesinde, şarj istasyonu `(0, 4)` karesindedir.

```text
       sütun
       0 1 2 3 4
satır 0 R . . # Ş      R: robot   Ş: şarj istasyonu
      1 . # . # .
      2 . # . # .
      3 . # . . .
      4 . . . . .
```

Tepkisel bir ajan bu dünyada ne yapardı? Akla gelen en doğal kural şudur: "Hedefe yaklaştıran bir yöne git." Yakınlığı Manhattan uzaklığıyla (**Manhattan distance**) ölçelim: iki kare arasındaki satır farkı ile sütun farkının toplamı. Bu ölçüyü [Sezgisel arama](./heuristic-search) konusunda yeniden göreceksiniz.

```python
harita = [
    "...#.",
    ".#.#.",
    ".#.#.",
    ".#...",
    ".....",
]
YONLER = {"Yukarı": (-1, 0), "Aşağı": (1, 0), "Sol": (0, -1), "Sağ": (0, 1)}

def gecilebilir(harita, satir, sutun):
    return (0 <= satir < len(harita) and 0 <= sutun < len(harita[0])
            and harita[satir][sutun] != "#")

def acgozlu_refleks_ajan(konum, hedef):
    satir, sutun = konum
    for eylem, (ds, dk) in YONLER.items():
        yeni = (satir + ds, sutun + dk)
        eski_uzaklik = abs(satir - hedef[0]) + abs(sutun - hedef[1])
        yeni_uzaklik = abs(yeni[0] - hedef[0]) + abs(yeni[1] - hedef[1])
        if gecilebilir(harita, *yeni) and yeni_uzaklik < eski_uzaklik:
            return eylem               # hedefe yaklaştıran ilk eylemi seç
    return "Bekle"                     # yaklaştıran eylem yoksa dur

konum, hedef = (0, 0), (0, 4)
for adim in range(1, 6):
    eylem = acgozlu_refleks_ajan(konum, hedef)
    if eylem != "Bekle":
        ds, dk = YONLER[eylem]
        konum = (konum[0] + ds, konum[1] + dk)
    print(adim, eylem, konum)
```

`YONLER` sözlüğü her eylemi bir yer değiştirmeye bağlar: `"Aşağı"` satırı bir artırır, `"Sol"` sütunu bir azaltır. `gecilebilir` fonksiyonu bir karenin haritanın içinde olup olmadığını ve duvar olmadığını sınar. `gecilebilir(harita, *yeni)` yazımındaki `*`, `yeni` çiftini iki ayrı girdiye açar. Ajan dört yönü sırayla dener ve hedefe olan uzaklığı azaltan ilk yöne gider.

Çıktı:

```text
1 Sağ (0, 1)
2 Sağ (0, 2)
3 Bekle (0, 2)
4 Bekle (0, 2)
5 Bekle (0, 2)
```

Robot iki adım sağa gider ve `(0, 2)` karesinde takılır. Sağında duvar vardır. Aşağı gitmek hedefe olan uzaklığı artırır, sola gitmek de öyle. Hedefe yaklaştıran hiçbir eylem kalmamıştır ve kural "bekle" der. Oysa çözüm açıktır: aşağı inmek, duvarın altından dolaşmak ve yukarı çıkmak. Bu yol önce hedeften **uzaklaşmayı** gerektirir. Yalnızca şimdiki duruma bakan bir kural bunu göremez.

::: warning "Her adımda hedefe yaklaşırsam hedefe varırım" yanılgısı
Her adımda en iyi görünen seçimi yapmaya açgözlü (**greedy**) davranış denir. Açgözlü davranış, yerel bir çukura (**local minimum**) düşebilir: etraftaki her seçenek daha kötü görünür, ama hedef başka yoldan ulaşılabilirdir. Duvar önündeki robot tam olarak böyle bir çukurdadır. Bu tuzak [Sezgisel arama](./heuristic-search) konusunda tepe tırmanma (**hill climbing**) algoritmasında da karşınıza çıkacak.
:::

## Hedef nedir?

Hedef (**goal**), ajanın ulaşmak istediği durumları tarif eder. "Şarj istasyonunun bulunduğu karede ol" bir hedeftir. "İki kare de temiz olsun" başka bir hedeftir. Hedef tek bir durum olmak zorunda değildir: "evdeki bütün odalar temiz olsun" hedefi, robotun nerede durduğundan bağımsız olarak birçok durumu kapsar.

Bir durumun hedef olup olmadığını söyleyen sınamaya hedef sınaması (**goal test**) denir. Izgarada hedef sınaması tek satırdır: `konum == hedef`.

Hedef ile başarım ölçütünü karıştırmayın. Başarım ölçütü, ajanın davranışını **dışarıdan** puanlayan kuraldır; ajanı tasarlayan kişi onunla "bu ajan iyi mi?" sorusunu cevaplar. Hedef ise ajanın **içinde** duran ve kararlarını yönlendiren bilgidir. İyi tasarlanmış bir ajanda hedefe ulaşmak, başarım ölçütünde yüksek puan almak anlamına gelir. Bu bağ [Ajanlarda rasyonellik](./agent-rationality) konusunda ayrıntılı anlatılır.

::: tip Akılda tutun
Hedef, "ne istiyorum?" sorusunun cevabıdır. Hedef sınaması da "istediğim yere vardım mı?" sorusunun cevabıdır. Hedef tabanlı ajan, kural yerine bu iki bilgiyle çalışır.
:::

## Hedef tabanlı ajanın yapısı

Hedef tabanlı ajan, [model tabanlı refleks ajanın](./reactive-agents) bildiklerinin üzerine kurulur. Onun gibi bir iç durum tutar ve eylemlerinin dünyayı nasıl değiştirdiğini bilir. İki şey ekler:

1. **Bir hedef.**
2. **"Bu eylemi yaparsam dünya nasıl olur?" sorusunu art arda sorabilme yeteneği.** Ajan bir eylemin sonucunu tahmin eder, o sonuç durumda bir sonraki eylemin sonucunu tahmin eder ve böyle devam eder. Böylece eylem **dizilerini** gerçekten yapmadan önce kafasında dener.

<AiGoalAgentDiagram />

Refleks ajanda koşul-eylem kuralları doğrudan eylemi seçiyordu. Burada kuralların yerini **arama** (**search**) alır. Ajan, olası eylem dizileri arasında hedefe ulaştıranı arar. Arama sonunda elde ettiği eylem dizisine plan (**plan**) denir. Planı bulma işinin geneli [Arama algoritmaları](./search-algorithms) ve [Planlama sistemleri](./planning-systems) konularında anlatılır.

Bu fikrin ilk büyük uygulamalarından biri, Stanford Araştırma Enstitüsü'nde (bugünkü SRI International) yaklaşık 1966–1972 arasında geliştirilen Shakey robotudur. Shakey kendisine verilen bir görevi temel adımlara bölüp bir plan çıkarabiliyordu. Planlayıcısı STRIPS'ti ve A* araması da bu projenin sonuçlarından biridir.

Bu yapının bir bedeli vardır: ajan karar vermeden önce düşünmek zorundadır. Refleks ajan bir kuralı birkaç işlemde bulur. Hedef tabanlı ajan ise yüzlerce, büyük problemlerde milyonlarca durumu inceleyebilir. Karşılığında, kuralların öngörmediği durumlarda da doğru davranır.

## Problemi tanımlamak

Ajanın arama yapabilmesi için önce problemi arama yapılabilecek biçimde yazmak gerekir. [Durum uzayı araması](./state-space-search) konusunda bunun beş parçası ayrıntılı anlatılır. Izgara dünyası için bu parçalar şöyledir:

| Parça | Izgara dünyasında |
| --- | --- |
| Durum (**state**) | Robotun bulunduğu kare: `(satır, sütun)` |
| Başlangıç durumu | `(0, 0)` |
| Eylemler | `Yukarı`, `Aşağı`, `Sol`, `Sağ`; duvara ya da dışarıya giden eylem yapılamaz |
| Geçiş modeli | `(s, k)` karesinde `Aşağı` → `(s + 1, k)`; öteki yönler de benzer |
| Hedef sınaması | `konum == (0, 4)` |
| Yol maliyeti | Her adım 1; yolun maliyeti adım sayısıdır |

Bu tablo, ajanın dünya modelinin yazılı halidir. "Eylemlerim ne yapar?" bilgisi geçiş modelinde, "ne istiyorum?" bilgisi hedef sınamasında durur. Izgaradaki boş kareler durum uzayının (**state space**) düğümleri, iki komşu kare arasındaki geçişler de kenarlarıdır. Yani ızgara aslında bir graftır.

## Planı bulmak: genişlik öncelikli arama

Izgarada her adımın maliyeti aynı olduğu için, en az adımlı yolu bulan basit bir algoritma işimizi görür: genişlik öncelikli arama (**breadth-first search**, **BFS**). [Genişlik öncelikli arama](./breadth-first-search) konusunda ayrıntılı anlatılan bu algoritmanın fikri kısaca şudur: önce başlangıca 1 adım uzaklıktaki bütün kareleri, sonra 2 adım uzaklıktakileri, sonra 3 adım uzaklıktakileri inceler. Hedefe ilk vardığı yol, bu yüzden en kısa yoldur.

Algoritma, incelenmeyi bekleyen kareleri bir sınırda (**frontier**) tutar. Sınır bir kuyruktur (**queue**): ilk giren ilk çıkar. Python'da kuyruk için `collections` modülündeki `deque` kullanılır; `popleft()` en eski öğeyi hızlıca çıkarır.

```python
from collections import deque

def plan_bul(harita, baslangic, hedef):
    sinir = deque([baslangic])               # keşfedilmeyi bekleyen kareler
    onceki = {baslangic: None}               # hangi kareye nereden, hangi eylemle gelindi
    while sinir:
        konum = sinir.popleft()              # en eski kareyi al: genişlik öncelikli
        if konum == hedef:                   # hedef sınaması
            plan = []
            while onceki[konum] is not None: # geriye doğru izi sür
                konum, eylem = onceki[konum]
                plan.append(eylem)
            return plan[::-1]                # eylemleri baştan sona çevir
        for eylem, (ds, dk) in YONLER.items():
            yeni = (konum[0] + ds, konum[1] + dk)
            if gecilebilir(harita, *yeni) and yeni not in onceki:
                onceki[yeni] = (konum, eylem)
                sinir.append(yeni)
    return None                              # hedefe hiçbir yol yok

plan = plan_bul(harita, (0, 0), (0, 4))
print(len(plan), plan)
# → 10 ['Sağ', 'Sağ', 'Aşağı', 'Aşağı', 'Aşağı', 'Sağ', 'Sağ', 'Yukarı', 'Yukarı', 'Yukarı']
```

Kodu parça parça okuyalım:

- `onceki` sözlüğü iki işi birden görür. Birincisi, bir karenin daha önce görülüp görülmediğini söyler (`yeni not in onceki`). Böylece aynı kareye ikinci kez girilmez ve arama döngüye düşmez. İkincisi, her kareye hangi kareden ve hangi eylemle gelindiğini saklar.
- Hedef bulununca `while onceki[konum] is not None` döngüsü hedeften geriye, başlangıca doğru yürür ve her adımın eylemini toplar. Toplanan liste tersten olduğu için `plan[::-1]` ile çevrilir.
- Hedefe giden yol yoksa sınır boşalır ve fonksiyon `None` döndürür.

Aramanın kareleri hangi sırayla bulduğunu, başlangıca uzaklıklarına göre gruplayarak görelim:

| Uzaklık | Bu uzaklıkta bulunan kareler |
| --- | --- |
| 0 | (0, 0) |
| 1 | (1, 0), (0, 1) |
| 2 | (2, 0), (0, 2) |
| 3 | (3, 0), (1, 2) |
| 4 | (4, 0), (2, 2) |
| 5 | (4, 1), (3, 2) |
| 6 | (4, 2), (3, 3) |
| 7 | (4, 3), (3, 4) |
| 8 | (4, 4), (2, 4) |
| 9 | (1, 4) |
| 10 | (0, 4) ← hedef |

Arama, sol sütundan aşağı ve orta sütundan aşağı iki dalga halinde yayılır. Hedef 10 adım uzaklıktadır ve bu ızgaradaki 19 boş karenin hepsi, hedefe varılmadan önce bulunmuştur. Küçük bir ızgarada bu sorun değildir. Büyük haritalarda ise her yöne eşit yayılmak pahalıdır; o zaman hedefe doğru yönelen [A* araması](./a-star-search) daha az kare inceler.

<AiGridPlanDiagram />

::: tip Akılda tutun
Hedef tabanlı ajan için plan, aramanın çıktısıdır. Arama "hedefe nasıl giderim?" sorusunu, eylemleri gerçekten yapmadan, dünya modelinin üzerinde cevaplar.
:::

## Planı uygulamak ve yeniden planlamak

Plan bulmak işin yarısıdır. Ajanın planı dünyada uygulaması gerekir ve dünya her zaman modelin söylediği gibi davranmaz. Biri koridora bir kutu bırakmış olabilir.

Aşağıdaki ajan, bilinen bir haritayla yola çıkar. Her adımda algılayıcıları ona iki şey söyler: nerede olduğunu ve hangi yönlerin kapalı olduğunu. Ajan, haritasında açık sandığı bir yönün aslında kapalı olduğunu görürse haritasını düzeltir. Planının sıradaki adımı artık yapılamıyorsa yeniden plan çıkarır.

```python
class HedefTabanliAjan:
    def __init__(self, harita, hedef):
        self.harita = [list(satir) for satir in harita]   # ajanın kendi haritası (model)
        self.hedef = hedef
        self.plan = []

    def __call__(self, algi):
        konum, kapali_yonler = algi
        if konum == self.hedef:
            return "Dur"                                   # hedefe ulaşıldı
        for eylem in kapali_yonler:                        # algıyla haritayı düzelt
            s, k = konum[0] + YONLER[eylem][0], konum[1] + YONLER[eylem][1]
            if gecilebilir(self.harita, s, k):             # haritada açık sanılan kare
                self.harita[s][k] = "#"                    # aslında kapalıymış
        if not self.plan or self.plan[0] in kapali_yonler:
            self.plan = plan_bul(self.harita, konum, self.hedef)   # yeniden planla
            print("  plan:", " ".join(self.plan))
        return self.plan.pop(0)
```

Birkaç ayrıntı:

- `[list(satir) for satir in harita]`, her satırı değiştirilebilir bir karakter listesine çevirir. Python'da metinler (**string**) değiştirilemez; bir kareyi `"#"` yapabilmek için listeye ihtiyaç vardır. `plan_bul` ve `gecilebilir` hem metin hem liste satırlarıyla çalışır, çünkü ikisinde de `harita[s][k]` aynı biçimde okunur.
- `if gecilebilir(self.harita, s, k)` sınaması iki işe yarar: haritanın dışını göstermeyi önler ve yalnızca açık sanılan kareleri duvara çevirir.
- `self.plan.pop(0)` planın ilk eylemini çıkarıp döndürür. Plan böylece her adımda kısalır.

Şimdi ajanı, haritasında olmayan bir kutunun bulunduğu gerçek dünyada çalıştıralım. Kutu `(3, 3)` karesindedir, yani ilk planın tam üzerinde:

```python
def kapali(gercek, konum):
    return {e for e, (ds, dk) in YONLER.items()
            if not gecilebilir(gercek, konum[0] + ds, konum[1] + dk)}

bilinen = ["...#.", ".#.#.", ".#.#.", ".#...", "....."]
gercek  = ["...#.", ".#.#.", ".#.#.", ".#.#.", "....."]   # (3, 3) karesine kutu konmuş

ajan, konum = HedefTabanliAjan(bilinen, (0, 4)), (0, 0)
for adim in range(1, 20):
    eylem = ajan((konum, kapali(gercek, konum)))
    print(adim, konum, eylem)
    if eylem == "Dur":
        break
    ds, dk = YONLER[eylem]
    konum = (konum[0] + ds, konum[1] + dk)
```

`kapali` fonksiyonu ortamın işini yapar: gerçek haritaya bakıp robotun bulunduğu karede hangi yönlerin kapalı olduğunu bir küme (**set**) olarak döndürür. Bu küme, robotun çarpma algılayıcılarının söylediği şeydir.

Çıktı:

```text
  plan: Sağ Sağ Aşağı Aşağı Aşağı Sağ Sağ Yukarı Yukarı Yukarı
1 (0, 0) Sağ
2 (0, 1) Sağ
3 (0, 2) Aşağı
4 (1, 2) Aşağı
5 (2, 2) Aşağı
  plan: Aşağı Sağ Sağ Yukarı Yukarı Yukarı Yukarı
6 (3, 2) Aşağı
7 (4, 2) Sağ
8 (4, 3) Sağ
9 (4, 4) Yukarı
10 (3, 4) Yukarı
11 (2, 4) Yukarı
12 (1, 4) Yukarı
13 (0, 4) Dur
```

Ajan ilk planını çıkarır ve beş adım boyunca uygular. 6. adımda `(3, 2)` karesine varır. Planın sıradaki adımı `Sağ`'dır, ama algılayıcılar sağın kapalı olduğunu söyler. Ajan haritasında `(3, 3)` karesini duvar yapar ve bulunduğu yerden yeniden plan çıkarır. Yeni plan en alt sıradan dolaşır. Robot 12 hareketle istasyona varır ve 13. adımda durur.

::: warning Planı gözü kapalı uygulamak
Plan, çıkarıldığı andaki dünya modeline göre doğrudur. Ajan planı uygularken dünyaya bakmayı bırakırsa (buna açık döngü, **open-loop** yürütme denir), ilk beklenmedik engelde duvara toslar. Gerçek ajanlar planı uygularken algılamayı sürdürür ve plan bozulunca yeniden planlar (kapalı döngü, **closed-loop** yürütme). Bunun bedeli, her bozulmada aramanın yeniden yapılmasıdır.
:::

## Hedefi değiştirmek

Hedef tabanlı ajanın en büyük üstünlüğü esnekliğidir. Refleks ajanda "nereye gitmek istiyorum?" bilgisi kuralların içine gömülüdür. Robotu başka bir yere göndermek için kuralları baştan yazmanız gerekir. Hedef tabanlı ajanda bu bilgi tek bir değerdir. Değeri değiştirirsiniz, arama geri kalanını halleder:

```python
print(plan_bul(harita, (0, 0), (4, 4)))
# → ['Aşağı', 'Aşağı', 'Aşağı', 'Aşağı', 'Sağ', 'Sağ', 'Sağ', 'Sağ']
print(plan_bul(harita, (4, 0), (2, 2)))
# → ['Sağ', 'Sağ', 'Yukarı', 'Yukarı']
print(plan_bul(harita, (0, 0), (0, 3)))
# → None
```

Aynı fonksiyon, hiçbir değişiklik yapılmadan üç farklı soruyu cevapladı. Sağ alt köşeye 8 adımlık bir yol buldu. Başka bir başlangıçtan orta kareye 4 adımlık bir yol buldu. Üçüncü soruda hedef olarak duvar karesini verdik; oraya hiçbir yol olmadığı için `None` döndü. Ajan "bunu yapamam" diyebiliyor; refleks ajan ise böyle bir durumda sessizce takılıyordu.

Haritanın değişmesi de aynı kolaylıkla karşılanır. Yukarıda kutu ortaya çıkınca kuralları değil, yalnızca haritayı düzelttik. Hedef tabanlı ajanın bilgisi (harita, hedef, eylemlerin etkisi) açıkça yazılı ve değiştirilebilir olduğu için, ajan yeni durumlara yeni kurallar yazılmadan uyum sağlar.

::: tip Akılda tutun
Refleks ajanda "ne istiyorum?" ile "nasıl yaparım?" kuralların içinde iç içedir. Hedef tabanlı ajanda bu ikisi ayrılmıştır: hedef bir değerdir, "nasıl" sorusunu arama cevaplar. Hedefi değiştirmek, ajanı yeniden yazmadan yeni bir iş vermektir.
:::

## Hangi arama algoritması?

Hedef tabanlı ajan bir arama algoritmasına dayanır, ama hangisine dayanacağı problemin yapısına bağlıdır:

| Algoritma | Ne zaman uygun? | Izgaradaki davranışı |
| --- | --- | --- |
| [Genişlik öncelikli arama](./breadth-first-search) | Her adımın maliyeti eşitse ve durum uzayı küçükse | En az adımlı yolu bulur; her yöne eşit yayılır. |
| [Derinlik öncelikli arama](./depth-first-search) | Bellek kısıtlıysa, herhangi bir yol yetiyorsa | Bir yol bulur, ama en kısası olmayabilir. |
| [A* araması](./a-star-search) | Durum uzayı büyükse ve iyi bir sezgisel fonksiyon varsa | Manhattan uzaklığını kullanarak hedefe yönelir; en kısa yolu genellikle daha az kare inceleyerek bulur. |

İlginç bir bağ vardır: duvarın önünde takılan açgözlü refleks ajan da Manhattan uzaklığını kullanıyordu. A* aynı bilgiyi kullanır, ama tek bir adıma değil, bütün sınıra bakar. Bir yol kötüleşince başka bir yolun ucundan devam edebilir. Sezgisel bilgi, arama içinde kullanılınca ajanı tuzağa düşürmek yerine hızlandırır.

## Hedef tabanlı ajanın sınırları

Hedef sınaması yalnızca iki cevap verir: **evet** ya da **hayır**. Hedefe ulaşan bütün planlar, bu bakışla eşit derecede iyidir. Oysa gerçek hayatta çoğu zaman öyle değildir:

- Evin ortasındaki iki kareye halı serildiğini düşünün. Halının üzerinde ilerlemek daha çok pil harcar. Halıdan geçen yol daha kısadır, dolaşan yol daha az enerji harcar. Hangisi daha iyi? Hedef sınaması bu soruya cevap veremez; ikisi de istasyona varır.
- Pil azaldıysa "önce şarj ol" ile "önce mutfağı temizle" arasında seçim yapmak gerekir. Mutfağı önce temizlemek daha çabuk iş bitirir, ama robotun yolda kalma riski vardır. Risk, hedef sınamasının içinde yer almaz.
- İki hedef çatışabilir: "olabildiğince çabuk temizle" ile "gece sessiz çalış". Hedef tabanlı ajan, ikisinin arasında nasıl bir denge kuracağını bilmez.

Bu soruların hepsi "hedefe ulaşıyor mu?" yerine "**ne kadar iyi** ulaşıyor?" sorusunu gerektirir. Sonuçlara sayı veren, yani her sonucu puanlayan bir ajana ihtiyaç vardır. Bir sonraki konu [Fayda tabanlı ajanlar](./utility-based-agents) bu adımı atar.

::: warning "Hedefe ulaştı, öyleyse iyi çalıştı" yanılgısı
Hedef tabanlı ajanın bulduğu plan, hedef sınamasının ölçtüğü şey açısından doğrudur. Ölçülmeyen her şey (harcanan enerji, geçen süre, alınan risk) ajan için görünmezdir. Genişlik öncelikli arama "en az adım" ölçütünü gizlice getirir, ama bu ölçüt sizin önemsediğiniz şey olmayabilir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Hedef tabanlı ajan | Goal-based agent | Eylem dizilerini bir hedefe ulaştırıp ulaştırmadıklarına göre seçen ajan. |
| Hedef | Goal | Ajanın ulaşmak istediği durumların tarifi. |
| Hedef sınaması | Goal test | Bir durumun hedef olup olmadığını söyleyen sınama. |
| Plan | Plan | Başlangıç durumundan hedefe götüren eylem dizisi. |
| Arama | Search | Olası eylem dizileri arasında hedefe ulaştıranı bulma işi. |
| Izgara | Grid | Satır ve sütunlara bölünmüş kare kare dünya. |
| Manhattan uzaklığı | Manhattan distance | İki kare arasındaki satır ve sütun farklarının toplamı. |
| Açgözlü davranış | Greedy behaviour | Her adımda o an en iyi görünen seçeneği alma. |
| Yerel çukur | Local minimum | Komşu seçeneklerin hepsinin daha kötü göründüğü, ama en iyi olmayan nokta. |
| Sınır | Frontier | Aramada incelenmeyi bekleyen durumlar. |
| Açık döngü yürütme | Open-loop execution | Planı, dünyaya bakmadan baştan sona uygulama. |
| Kapalı döngü yürütme | Closed-loop execution | Planı uygularken algılamayı sürdürme ve gerekirse yeniden planlama. |
| Yeniden planlama | Replanning | Dünya modelle uyuşmadığında, bulunulan yerden yeni plan çıkarma. |

## Özet

::: tip Özet
- Hedef tabanlı ajan, eylemlerini "beni hedefe götürür mü?" sorusuna göre seçer. Bunun için eylem dizilerini dünya modeli üzerinde dener, yani arama yapar.
- Duvarlı ızgarada "hedefe yaklaştıran yöne git" kuralı duvar önünde takılır. Doğru yol önce hedeften uzaklaşmayı gerektirir ve bunu yalnızca ileriye bakan bir ajan görebilir.
- Problemi tanımlamak için durum, başlangıç durumu, eylemler, geçiş modeli, hedef sınaması ve yol maliyeti yazılır.
- Genişlik öncelikli arama, eşit adım maliyetli ızgarada en kısa planı bulur: örnekte 10 adım.
- Plan uygulanırken dünya değişebilir. Algılamayı sürdüren ajan haritasını düzeltir ve yeniden planlar: kutu çıkınca 12 hareketlik yeni bir yol bulur.
- Hedef tek bir değer olduğu için ajanı yeni bir işe yönlendirmek kolaydır. Hedefe yol yoksa ajan bunu söyleyebilir.
- Hedef sınaması yalnızca evet ya da hayır der. Enerji, süre ve risk gibi "ne kadar iyi?" soruları için fayda tabanlı ajan gerekir.
:::

## Kaynaklar

- [Russell ve Norvig: Artificial Intelligence: A Modern Approach (kitabın resmi sitesi)](https://aima.cs.berkeley.edu/)
- [Wikipedia: Intelligent agent](https://en.wikipedia.org/wiki/Intelligent_agent)
- [Wikipedia: Breadth-first search](https://en.wikipedia.org/wiki/Breadth-first_search)
- [Wikipedia: Shakey the robot](https://en.wikipedia.org/wiki/Shakey_the_robot)
- [Python belgeleri: collections.deque](https://docs.python.org/3/library/collections.html#collections.deque)
