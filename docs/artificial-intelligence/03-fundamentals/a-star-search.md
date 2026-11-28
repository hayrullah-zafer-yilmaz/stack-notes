---
title: A* araması (A* Search)
description: A* aramasının fikri, f(n) = g(n) + h(n) formülü, öncelik kuyruğu ve heapq, örnek şehir haritasında adım adım izleme, kabul edilebilir ve tutarlı sezgisel fonksiyonlar, en iyiliğin nedeni, tahmin kalitesinin etkisi, ızgarada Manhattan uzaklığıyla A*, karmaşıklık, tarihçe ve sık yapılan hatalar.
---

# A* araması (A* Search)

A* araması (**A\* search**, "A yıldız" diye okunur), bir yolun şimdiye kadarki maliyetini, hedefe kalan maliyet için yapılan bir tahminle birleştirerek arama yapar. Hem en kısa yolu bulma garantisi verir hem de bunu, her yöne körlemesine yayılan aramalardan çok daha az iş yaparak başarır. Bu sayfada A*'ın formülünü, öncelik kuyruğuyla Python'da nasıl yazıldığını ve en kısa yolu neden bulduğunu, [Genişlik öncelikli arama](./breadth-first-search) ve [Derinlik öncelikli arama](./depth-first-search) sayfalarındaki aynı harita üzerinde adım adım göreceksiniz.

::: info Bu konuda
- BFS'nin göremediği şey: yolların maliyeti
- Tahmin fikri ve sezgisel fonksiyon (**heuristic**)
- f(n) = g(n) + h(n): A*'ın değerlendirme fonksiyonu
- Öncelik kuyruğu ve Python'daki `heapq`
- A*'ın Python ile yazılması ve örnek haritada adım adım izleme
- Kabul edilebilirlik, tutarlılık ve A*'ın en kısa yolu neden bulduğu
- Tahminin kalitesi: h = 0, iyi tahmin, abartılı tahmin
- Izgarada Manhattan uzaklığıyla A*
- Karmaşıklık, tarihçe, kullanım alanları ve sık yapılan hatalar
:::

## BFS'nin göremediği şey: maliyet

Örnek haritamızı hatırlayalım. İzmir'den Eskişehir'e gitmek istiyoruz; şehirler arasındaki sayılar yuvarlatılmış, yaklaşık yol uzunluklarıdır.

[Genişlik öncelikli arama](./breadth-first-search) (BFS) bu haritada İzmir, Balıkesir, Bursa, Eskişehir yolunu buldu. Bu yol 3 kenarlıdır ve 475 km tutar. Oysa İzmir, Manisa, Uşak, Kütahya, Eskişehir yolu 4 kenarlı olduğu halde 450 km'dir. BFS bunu göremez, çünkü her kenarı "bir adım" sayar. [Derinlik öncelikli arama](./depth-first-search) (DFS) ise 620 km'lik bir yol buldu, çünkü bulduğu ilk yolu verir.

Maliyeti görmenin en doğrudan yolu, sınırdan her seferinde **başlangıçtan bu yana en ucuz** olan düğümü seçmektir. Bu fikre **tekdüze maliyetli arama** (**uniform-cost search**) denir ve Dijkstra'nın en kısa yol algoritmasının arama halidir. Bir düğümün başlangıçtan o düğüme kadar olan yol maliyetine **g(n)** denir. Tekdüze maliyetli arama, g değeri en küçük düğümü genişletir.

Bu arama en kısa yolu bulur, ama bir eksiği vardır: hedefin nerede olduğunu bilmez. Başlangıçtan her yöne, maliyeti eşit hızda artan halkalar halinde yayılır. Eskişehir doğudayken, batıdaki ve güneydeki şehirleri de aynı özenle inceler. Bir ülke haritasında İzmir'den Eskişehir'e yol ararken Muğla'yı ve Aydın'ı da açmak gibi.

::: tip Akılda tutun
Yalnızca geçmişe bakan arama (g), en kısa yolu bulur ama yönünü bilmez. Yön duygusu için geleceğe dair bir tahmin gerekir.
:::

## Tahmin eklemek: sezgisel fonksiyon

Bir insan haritaya bakınca, Eskişehir'e yaklaşan şehirlerin uzaklaşanlardan daha umut verici olduğunu hemen görür. Bunun için yolları tek tek toplamaz, kabaca "Kütahya Eskişehir'e yakın, Denizli uzak" diye düşünür. A* bu sezgiyi bir sayıyla ifade eder.

Bir düğümden hedefe kalan maliyet için yapılan tahmine **sezgisel fonksiyon** (**heuristic**) denir ve **h(n)** ile gösterilir. Haritada en doğal tahmin, şehirden hedefe **kuş uçuşu uzaklıktır** (**straight-line distance**). Kuş uçuşu uzaklık, şehirlerin koordinatlarından hesaplanabilir ve yollara bakmayı gerektirmez. Örneğin Kütahya'dan Eskişehir'e kuş uçuşu yaklaşık 60 km, Denizli'den yaklaşık 260 km'dir.

Bu tahmin bir özelliğe sahiptir: **hiçbir zaman gerçek yol uzunluğundan büyük değildir**. İki şehir arasındaki en kısa çizgi düz çizgidir; hiçbir karayolu ondan kısa olamaz. Bu özelliğin neden bu kadar önemli olduğunu biraz sonra göreceğiz.

Sezgisel fonksiyonlar kendi başına geniş bir konudur. İyi bir tahmin nasıl tasarlanır, bulmacalarda hangi tahminler kullanılır, tahmine dayanan başka hangi arama türleri vardır: bunlar bir sonraki konu olan [Sezgisel arama](./heuristic-search) sayfasında anlatılıyor. Bu sayfada kuş uçuşu uzaklığı ve ızgaralarda Manhattan uzaklığını kullanmak yeterli olacak.

## f(n) = g(n) + h(n)

A*'ın fikri tek bir toplamdır. Her düğüm için:

- **g(n)**: Başlangıçtan n'ye kadar **gerçekten gidilen** yolun maliyeti. Bilinir, tahmin değildir.
- **h(n)**: n'den hedefe kalan maliyetin **tahmini**.
- **f(n) = g(n) + h(n)**: "n'den geçen en iyi yol toplam ne kadar tutar?" sorusunun tahmini cevabı.

A* sınırdan her seferinde **f değeri en küçük** düğümü genişletir.

<AiAstarFormulaDiagram />

Şekildeki örneğe bakalım. Uşak'a İzmir ve Manisa üzerinden gidilmiştir: g(Uşak) = 40 + 190 = 230 km. Uşak'tan Eskişehir'e kuş uçuşu 160 km'dir: h(Uşak) = 160. Toplam f(Uşak) = 390. Bu sayı şunu söyler: "Uşak'tan geçen bir yol seçersem, toplam uzunluk en az 390 km civarında olacak." Balıkesir için aynı hesap f = 175 + 230 = 405 verir. A* önce Uşak'ı inceler, çünkü onun üzerinden geçen yol daha umut vericidir.

Formülün iki parçası iki ayrı aramayı dengeler:

| Yalnızca g | Yalnızca h | g + h (A*) |
| --- | --- | --- |
| Tekdüze maliyetli arama | Açgözlü en iyi öncelikli arama | A* |
| En kısa yolu bulur, ama her yöne yayılır | Hedefe doğru hızla koşar, ama en kısa yolu kaçırabilir | En kısa yolu bulur ve hedefe yönelir |

Yalnızca h'ye bakan **açgözlü en iyi öncelikli arama** (**greedy best-first search**), bizim haritada Balıkesir ve Bursa üzerinden 475 km'lik yolu bulur. Bu arama [Sezgisel arama](./heuristic-search) sayfasında ayrıntılı inceleniyor.

::: tip Akılda tutun
A*, "şimdiye kadar ne ödedim?" (g) ile "daha ne kadar ödeyeceğim?" (h) sorularının cevaplarını toplar ve en düşük toplamlı düğümden devam eder.
:::

## Öncelik kuyruğu ve heapq

BFS kuyruk, DFS yığın kullanıyordu. A* ise her seferinde en küçük f değerli düğümü istediği için bir **öncelik kuyruğu** (**priority queue**) kullanır. Öncelik kuyruğunda elemanlar giriş sırasına göre değil, önceliklerine göre çıkar. Bir hastanenin acil servisi gibi: önce gelen değil, durumu en acil olan önce muayene edilir.

Python'da öncelik kuyruğu için standart kütüphanedeki `heapq` modülü kullanılır. Bu modül sıradan bir listeyi **yığın ağacı** (**heap**) düzeninde tutar. Python belgelerine göre bu bir **min-heap**'tir: en küçük eleman her zaman listenin başında, `heap[0]`'dadır. `heappush` bir eleman ekler, `heappop` en küçük elemanı çıkarıp verir. İkisi de listenin tamamını sıralamaz; yalnızca ağacın küçük bir kısmını düzenler. Bu yüzden eleman sayısı büyüse de hızlı kalır: süre, eleman sayısının logaritmasıyla artar.

```python
import heapq

sinir = []
heapq.heappush(sinir, (455, "Afyon"))
heapq.heappush(sinir, (405, "Balıkesir"))
heapq.heappush(sinir, (430, "Kütahya"))
print(sinir[0])                # → (405, 'Balıkesir')
print(heapq.heappop(sinir))    # → (405, 'Balıkesir')
print(heapq.heappop(sinir))    # → (430, 'Kütahya')
print(sinir)                   # → [(455, 'Afyon')]
```

Kuyruğa `(f, şehir)` biçiminde **demetler** (**tuple**) koyuyoruz. Python demetleri soldan sağa karşılaştırır: önce ilk elemanlar, eşitse ikinci elemanlar. Böylece en küçük f değerli şehir önce çıkar.

f değerleri eşit olduğunda Python ikinci elemanları karşılaştırmaya geçer. Şehir adları metin olduğu için karşılaştırılabilir, ama düğümler karşılaştırılamayan nesneler olsaydı hata alırdınız:

```python
heapq.heappush(sinir, (5, {"ad": "Uşak"}))
heapq.heappush(sinir, (5, {"ad": "Afyon"}))
# ✗ TypeError: '<' not supported between instances of 'dict' and 'dict'
```

Python belgelerinin önerdiği çözüm, araya her eklemede bir artan bir **sıra numarası** koymaktır: `(f, sira, dugum)`. f eşitse sıra numaraları karşılaştırılır. Sıra numaraları hiçbir zaman eşit olmadığı için düğümlerin kendisi hiç karşılaştırılmaz. Bunun yan etkisi de faydalıdır: f değeri eşit olan düğümler eklenme sırasıyla çıkar. Sıra numarasını `itertools.count()` üretir: her `next()` çağrısında 0, 1, 2... verir.

::: tip Akılda tutun
A*'ın sınırı bir öncelik kuyruğudur. Python'da `heapq` ile `(f, sira, dugum)` demetleri kullanın; sıra numarası eşitlikleri güvenle bozar.
:::

## Örnek harita ve tahminler

Haritamızı bu kez her şehrin altında h değeriyle çiziyoruz. h, şehirden Eskişehir'e kuş uçuşu uzaklıktır. Değerleri şehirlerin yaklaşık koordinatlarından hesapladık ve 10'a yuvarladık.

<AiAstarMapDiagram />

```python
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
```

`harita` sözlüğü BFS ve DFS sayfalarındakinin aynısıdır: her şehrin komşuları ve komşulara olan yol uzunlukları. `kus_ucusu` sözlüğü ise her şehrin h değerini tutar. Hedefin kendi h değeri 0'dır: hedefteyseniz gidecek yol kalmamıştır.

## Algoritma

A*'ı düz cümlelerle yazalım:

1. Başlangıcı f = h(başlangıç) önceliğiyle öncelik kuyruğuna koyun. g(başlangıç) = 0.
2. Kuyruk boşsa durun: yol yoktur.
3. Kuyruktan f değeri en küçük düğümü çıkarın.
4. Bu düğüm hedefse durun. Yol bulundu ve en ucuz yoldur.
5. Değilse, her komşu için yeni g'yi hesaplayın: g(düğüm) + kenarın maliyeti.
6. Komşu daha önce hiç görülmediyse ya da yeni g eskisinden **küçükse**, komşunun g'sini ve ebeveynini güncelleyin ve onu f = g + h önceliğiyle kuyruğa ekleyin.
7. 2. adıma dönün.

İki ayrıntı BFS'den farklıdır:

- **Hedef testi, düğüm kuyruktan çıkarken yapılır** (4. adım). Bir düğüm kuyruğa eklenirken, ona daha ucuz başka bir yol hala bulunabilir. Ancak en küçük f değeriyle kuyruktan çıktığı anda en ucuz yolu kesinleşir.
- **Bir düğüme daha ucuz bir yol bulunursa kayıt güncellenir** (6. adım). BFS'de bir düğüme ilk varılan yol her zaman en iyisiydi, çünkü bütün kenarlar eşitti. Maliyetler farklıysa, sonradan bulunan daha uzun (kenar sayısı fazla) bir yol daha ucuz olabilir.

## Python ile A*

```python
import heapq
from itertools import count

def a_yildiz(baslangic, hedef, h):
    sira = count()                                   # eşitlik bozucu sıra numaraları
    sinir = [(h[baslangic], next(sira), baslangic)]  # (f, sıra, düğüm)
    g = {baslangic: 0}                               # bilinen en ucuz maliyetler
    ebeveyn = {baslangic: None}
    while sinir:
        f, _, dugum = heapq.heappop(sinir)           # en küçük f'li düğüm
        if dugum == hedef:                           # hedef testi çıkarırken
            yol = []
            while dugum is not None:
                yol.append(dugum)
                dugum = ebeveyn[dugum]
            return yol[::-1], g[hedef]
        for komsu, maliyet in harita[dugum].items():
            yeni_g = g[dugum] + maliyet
            if komsu not in g or yeni_g < g[komsu]:  # ilk kez ya da daha ucuz
                g[komsu] = yeni_g
                ebeveyn[komsu] = dugum
                heapq.heappush(sinir, (yeni_g + h[komsu], next(sira), komsu))
    return None, None

yol, maliyet = a_yildiz("İzmir", "Eskişehir", kus_ucusu)
print(yol)                # → ['İzmir', 'Manisa', 'Uşak', 'Kütahya', 'Eskişehir']
print(maliyet, "km")      # → 450 km
```

Kodun BFS'den farkları birkaç satırdır. Sınır bir liste ama `heapq` fonksiyonlarıyla öncelik kuyruğu olarak kullanılıyor. Ziyaret edilenler kümesinin yerini `g` sözlüğü alıyor: bir şehir bu sözlükte yoksa hiç görülmemiştir; varsa ona bilinen en ucuz maliyet yazılıdır. `harita[dugum].items()` komşu adlarıyla birlikte yol uzunluklarını da verir.

A* 450 km'lik yolu buldu: İzmir, Manisa, Uşak, Kütahya, Eskişehir. Bu, haritadaki en kısa yoldur.

Bir ayrıntı daha: bir şehir için daha ucuz bir yol bulunduğunda eski kayıt kuyruktan silinmez. `heapq` ortadan eleman silmeyi desteklemez. Eski, daha pahalı kayıt kuyrukta kalır ve sonra bir gün çıkar. Bu kodda zararsızdır, çünkü o şehir için `g` sözlüğündeki güncel ve ucuz değer kullanılır. Yalnızca gereksiz bir genişletme yapılmış olur. Büyük problemlerde böyle eski kayıtları çıkar çıkmaz atlamak işe yarar; bunun nasıl yapıldığını ızgara örneğinde göreceksiniz.

## Adım adım izleme

Her adımda kuyruktaki şehirleri f değerleriyle yazdıran bir sürüm çalıştıralım:

```python
def izle(baslangic, hedef, h):
    sira = count()
    sinir = [(h[baslangic], next(sira), baslangic)]
    g = {baslangic: 0}
    adim = 0
    while sinir:
        f, _, dugum = heapq.heappop(sinir)
        adim += 1
        if dugum == hedef:
            print(f"{adim}. {dugum} çıkarıldı (f={f}): hedef, maliyet {g[dugum]}")
            return
        for komsu, maliyet in harita[dugum].items():
            yeni_g = g[dugum] + maliyet
            if komsu not in g or yeni_g < g[komsu]:
                g[komsu] = yeni_g
                heapq.heappush(sinir, (yeni_g + h[komsu], next(sira), komsu))
        durum = sorted((ff, d) for ff, _, d in sinir)
        print(f"{adim}. {dugum} çıkarıldı (f={f}) | sınır: "
              + ", ".join(f"{d} {ff}" for ff, d in durum))

izle("İzmir", "Eskişehir", kus_ucusu)
# → 1. İzmir çıkarıldı (f=330) | sınır: Manisa 340, Balıkesir 405
# → 2. Manisa çıkarıldı (f=340) | sınır: Uşak 390, Balıkesir 405
# → 3. Uşak çıkarıldı (f=390) | sınır: Balıkesir 405, Kütahya 430, Afyon 455, Denizli 655
# → 4. Balıkesir çıkarıldı (f=405) | sınır: Kütahya 430, Afyon 455, Bursa 455, Denizli 655
# → 5. Kütahya çıkarıldı (f=430) | sınır: Eskişehir 450, Afyon 455, Bursa 455, Denizli 655
# → 6. Eskişehir çıkarıldı (f=450): hedef, maliyet 450
```

Aynı izlemeyi, her şehrin g, h ve f değerleriyle bir tabloya dökelim. "Sınır" sütunu, adımın sonundaki kuyruğu f sırasıyla gösterir; en soldaki bir sonraki adımda çıkacak olandır.

| Adım | Çıkan (f) | Eklenen ya da güncellenen: g + h = f | Sınır (adımın sonunda) | Genişletilenler |
| --- | --- | --- | --- | --- |
| 0 | – | İzmir: 0 + 330 = 330 | İzmir 330 | – |
| 1 | İzmir (330) | Manisa: 40 + 300 = 340; Balıkesir: 175 + 230 = 405 | Manisa 340, Balıkesir 405 | İzmir |
| 2 | Manisa (340) | Uşak: 230 + 160 = 390 | Uşak 390, Balıkesir 405 | + Manisa |
| 3 | Uşak (390) | Kütahya: 370 + 60 = 430; Afyon: 345 + 110 = 455; Denizli: 395 + 260 = 655 | Balıkesir 405, Kütahya 430, Afyon 455, Denizli 655 | + Uşak |
| 4 | Balıkesir (405) | Bursa: 325 + 130 = 455 | Kütahya 430, Afyon 455, Bursa 455, Denizli 655 | + Balıkesir |
| 5 | Kütahya (430) | Eskişehir: 450 + 0 = 450 (Afyon'a 470 km'lik yol, 345'ten pahalı: güncellenmez) | Eskişehir 450, Afyon 455, Bursa 455, Denizli 655 | + Kütahya |
| 6 | Eskişehir (450) | hedef bulundu, maliyet 450 | | |

Tablodan okunacak dersler:

- **2. adımda** Manisa genişletilir ve İzmir yeniden görülür. İzmir'e Manisa üzerinden dönmek 80 km tutar, bilinen 0'dan pahalıdır; kuyruğa eklenmez. Ziyaret edilenler kümesinin görevini burada `g` sözlüğündeki karşılaştırma yapar.
- **3. adımda** Denizli kuyruğa girer ama f = 655 ile en sonda kalır ve hiç açılmaz. h değeri büyük olduğu için A* onu umutsuz bulur. BFS ve DFS Denizli'yi açmıştı; A* bu çıkmaza hiç girmez.
- **4. adımda** Balıkesir açılır. A* onu da denemek zorundadır, çünkü f = 405, o anda kuyruktaki en küçük değerdir. Balıkesir üzerinden bir yolun 405 km'ye kadar kısa olabileceğini h söylemektedir ve bunun yanlış olduğu ancak bakınca anlaşılır. Bursa eklenir: f = 455.
- **5. adımda** Kütahya'dan Afyon'a gitmek 370 + 100 = 470 km tutar. Afyon'a Uşak üzerinden zaten 345 km'lik bir yol bilindiği için kayıt güncellenmez. Eskişehir ilk kez görülür: f = 450.
- **6. adımda** Eskişehir, kuyruktaki en küçük f değeriyle çıkar ve arama biter. Kuyrukta kalan Afyon ve Bursa'nın f değerleri 455'tir. Bu, onların üzerinden geçen hiçbir yolun 455 km'den kısa olamayacağı anlamına gelir; 450'yi geçemezler.

Toplam 5 şehir genişletildi: İzmir, Manisa, Uşak, Balıkesir, Kütahya. BFS aynı haritada 8 şehir genişletmişti ve daha uzun bir yol bulmuştu.

::: tip Akılda tutun
A*'ta bir düğüme kuyruğa girerken bulunan yol geçicidir. Düğüm en küçük f ile kuyruktan çıktığında yolu kesinleşir.
:::

## A* neden en kısa yolu buldu? Kabul edilebilirlik

6. adımdaki son yorum A*'ın en önemli özelliğinin özüdür. Bunu genelleştirelim.

Bir sezgisel fonksiyon, hiçbir düğüm için hedefe kalan gerçek maliyeti aşmıyorsa **kabul edilebilir** (**admissible**) olarak adlandırılır. Başka bir deyişle, kabul edilebilir bir tahmin her zaman **iyimserdir**: "en az bu kadar kaldı" der, "tam bu kadar kaldı" ya da "bundan fazla kaldı" demez. Kuş uçuşu uzaklık kabul edilebilirdir, çünkü hiçbir yol düz çizgiden kısa olamaz.

Kabul edilebilir bir h ile, kuyruktaki bir düğümün f değeri, o düğümden geçen **her** yolun gerçek maliyeti için bir **alt sınırdır**. Şimdi hedef, f = 450 ile kuyruktan çıktığında durumu düşünün:

1. Hedefin f'si gerçek yol maliyetidir, çünkü h(hedef) = 0. Bulunan yol 450 km'dir.
2. Kuyruktaki diğer her düğümün f'si en az 450'dir; yoksa hedeften önce çıkarlardı.
3. f bir alt sınır olduğuna göre, o düğümlerden geçen her yol da en az 450 km'dir.
4. Demek ki 450 km'den kısa bir yol yoktur.

Bu akıl yürütmenin dayandığı tek şey h'nin iyimser olmasıdır. Peter Hart, Nils Nilsson ve Bertram Raphael 1968'deki makalelerinde, kabul edilebilir bir sezgisel fonksiyonla A*'ın her zaman en düşük maliyetli yolu bulduğunu gösterdiler.

::: warning Kabul edilebilir olmayan tahmin, en kısa yolu kaçırabilir
h bazı düğümlerde gerçek kalan maliyeti aşarsa, A* o düğümleri olduğundan kötü görür ve en iyi yolu hiç denemeden başka bir yolla bitirebilir. Aşağıda kuş uçuşu uzaklığı 3 ile çarpınca A*'ın 475 km'lik yolu seçtiğini göreceksiniz. Abartılı tahmin aramayı hızlandırabilir, ama en kısa yol garantisini ortadan kaldırır.
:::

## Tutarlılık

Kabul edilebilirlikten biraz daha güçlü bir özellik daha vardır. Bir sezgisel fonksiyon, her kenar için şu eşitsizliği sağlıyorsa **tutarlı** (**consistent**) olarak adlandırılır. Tutarlılığın diğer adı **monotonluktur** (**monotonicity**):

```text
h(n) ≤ maliyet(n, n') + h(n')
```

Burada n' n'nin bir komşusudur. Eşitsizlik bir **üçgen eşitsizliğidir**: n'den hedefe tahmin, n'den komşuya gidip oradan hedefe kalan tahminden büyük olamaz. Gündelik dille: bir adım attığınızda tahmininiz, attığınız adımın maliyetinden fazla azalamaz.

Haritamızdaki tahminin tutarlı olup olmadığını Python ile denetleyebiliriz:

```python
def tutarli_mi(h):
    for dugum, komsular in harita.items():
        for komsu, maliyet in komsular.items():
            if h[dugum] > maliyet + h[komsu]:
                print("tutarsız kenar:", dugum, "→", komsu)
                return False
    return True

print(tutarli_mi(kus_ucusu))   # → True
```

Fonksiyon her kenarı iki yönde de dener (yollar sözlükte iki kez yazılı olduğu için). Hiçbir kenarda eşitsizlik bozulmuyor.

Tutarlılığın iki faydası vardır:

- **Her tutarlı tahmin kabul edilebilirdir.** Tersi her zaman doğru değildir: kabul edilebilir ama tutarsız tahminler de vardır.
- **Tutarlı bir tahminle A*, hiçbir düğümü birden fazla kez genişletmez.** Bir düğüm kuyruktan ilk çıktığında ona giden en ucuz yol kesin olarak bulunmuştur. Bu yüzden genişletilmiş düğümleri bir "kapalı" kümede tutup bir daha açmamak güvenlidir. Kabul edilebilir ama tutarsız bir tahminde ise bir düğüme daha sonra daha ucuz bir yol bulunabilir ve düğümün yeniden açılması gerekebilir.

Kuş uçuşu uzaklık gibi gerçek uzaklıklardan türeyen tahminler genellikle tutarlıdır, çünkü uzaklıkların kendisi üçgen eşitsizliğine uyar. Wikipedia'nın A* maddesine göre kabul edilebilirlik ve tutarlılık kavramlarını ilk ortaya koyan Peter Hart'tır.

::: tip Akılda tutun
Kabul edilebilir h, A*'ın en kısa yolu bulmasını sağlar. Tutarlı h, buna ek olarak her düğümün yalnızca bir kez genişletilmesini sağlar.
:::

## Tahminin kalitesi

Aynı haritada üç farklı h ile A*'ı çalıştıralım ve kaç düğüm genişletildiğini sayalım. Bunun için yukarıdaki `a_yildiz` fonksiyonuna bir sayaç ekliyoruz:

```python
def a_yildiz_sayacli(baslangic, hedef, h):
    sira = count()
    sinir = [(h[baslangic], next(sira), baslangic)]
    g = {baslangic: 0}
    ebeveyn = {baslangic: None}
    genisletilen = 0
    while sinir:
        f, _, dugum = heapq.heappop(sinir)
        if dugum == hedef:
            yol = []
            while dugum is not None:
                yol.append(dugum)
                dugum = ebeveyn[dugum]
            return yol[::-1], g[hedef], genisletilen
        genisletilen += 1
        for komsu, maliyet in harita[dugum].items():
            yeni_g = g[dugum] + maliyet
            if komsu not in g or yeni_g < g[komsu]:
                g[komsu] = yeni_g
                ebeveyn[komsu] = dugum
                heapq.heappush(sinir, (yeni_g + h[komsu], next(sira), komsu))

sifir = {sehir: 0 for sehir in harita}
abartili = {sehir: deger * 3 for sehir, deger in kus_ucusu.items()}

print(a_yildiz_sayacli("İzmir", "Eskişehir", sifir))
# → (['İzmir', 'Manisa', 'Uşak', 'Kütahya', 'Eskişehir'], 450, 8)
print(a_yildiz_sayacli("İzmir", "Eskişehir", kus_ucusu))
# → (['İzmir', 'Manisa', 'Uşak', 'Kütahya', 'Eskişehir'], 450, 5)
print(a_yildiz_sayacli("İzmir", "Eskişehir", abartili))
# → (['İzmir', 'Balıkesir', 'Bursa', 'Eskişehir'], 475, 3)
```

`sifir` her şehir için h = 0 verir; bu durumda f = g olur ve A* tekdüze maliyetli aramaya, yani Dijkstra algoritmasına dönüşür. `abartili` ise kuş uçuşu uzaklığı 3 ile çarpar. Örneğin Balıkesir için 690 km der; oysa Balıkesir'den Eskişehir'e gerçek yol 300 km'dir. Bu tahmin kabul edilebilir değildir.

| Tahmin | Kabul edilebilir mi? | Genişletilen | Bulunan yol |
| --- | --- | --- | --- |
| h = 0 (Dijkstra) | Evet (ama hiç bilgi vermiyor) | 8 şehir | 450 km, en kısa |
| Kuş uçuşu | Evet | 5 şehir | 450 km, en kısa |
| Kuş uçuşu × 3 | Hayır | 3 şehir | 475 km, en kısa değil |

Tablo A*'ın temel dengesini gösterir. h = 0 güvenlidir ama aramaya yön vermez; neredeyse her şehri açar. Kuş uçuşu, gerçeğe yaklaşan ama onu aşmayan bir tahmin olduğu için hem en kısa yolu bulur hem de daha az iş yapar. Abartılı tahmin en az işi yapar, ama yanlış cevap verir.

Genel kural şudur: iki kabul edilebilir tahminden **büyük olan** (gerçeğe daha yakın olan) daha iyidir, çünkü daha az düğüm açtırır. Tahmin gerçek maliyete ne kadar yaklaşırsa A* o kadar az düğüm açar. Tahmin gerçek maliyete tam eşit olsaydı, A* doğrudan en kısa yol üzerindeki düğümleri açıp biterdi. Ama gerçek maliyeti bilseydik zaten aramaya gerek kalmazdı. İyi bir tahmin, hesaplaması ucuz ama gerçeğe yakın bir tahmindir. Böyle tahminlerin nasıl tasarlandığı [Sezgisel arama](./heuristic-search) konusunda.

::: tip Akılda tutun
Kabul edilebilir tahminler arasında gerçeğe en yakın olanı seçin. Gerçeği aşan bir tahmin, hız kazandırsa bile en kısa yol garantisini bozar.
:::

## Izgarada A*

A*'ın en tanıdık kullanım alanlarından biri, kare ızgaralarda yol bulmaktır: video oyunlarında karakterlerin engellerin etrafından dolaşması, depo robotlarının raflar arasında ilerlemesi. Aşağıdaki ızgarada `S` başlangıç, `G` hedef, `#` duvardır. Her adımda yukarı, aşağı, sola ya da sağa bir kare gidilir ve her adımın maliyeti 1'dir.

Böyle bir ızgarada doğal tahmin **Manhattan uzaklığıdır** (**Manhattan distance**): iki kare arasındaki satır farkı ile sütun farkının toplamı. Adını, sokakları ızgara gibi kesişen Manhattan'da bir yerden bir yere köşegen kesmeden yürümekten alır. Duvarlar yalnızca yolu uzatabilir, kısaltamaz. Bu yüzden Manhattan uzaklığı, köşegen hareketin olmadığı ızgaralarda kabul edilebilir bir tahmindir.

```python
import heapq
from itertools import count

izgara = [
    "..........",
    "....#.....",
    "S...#....G",
    "....#.....",
    "....#.....",
    "..........",
]

def bul(harf):
    for satir, metin in enumerate(izgara):
        if harf in metin:
            return satir, metin.index(harf)

def komsular(hucre):
    satir, sutun = hucre
    for ds, dk in ((-1, 0), (1, 0), (0, -1), (0, 1)):     # yukarı, aşağı, sol, sağ
        s, k = satir + ds, sutun + dk
        if 0 <= s < len(izgara) and 0 <= k < len(izgara[0]) and izgara[s][k] != "#":
            yield s, k

def manhattan(a, b):
    return abs(a[0] - b[0]) + abs(a[1] - b[1])

def a_yildiz(baslangic, hedef, h):
    sira = count()
    sinir = [(h(baslangic, hedef), next(sira), baslangic)]
    g = {baslangic: 0}
    ebeveyn = {baslangic: None}
    genisletilen = 0
    while sinir:
        f, _, hucre = heapq.heappop(sinir)
        if hucre == hedef:
            yol = []
            while hucre is not None:
                yol.append(hucre)
                hucre = ebeveyn[hucre]
            return yol[::-1], genisletilen
        if f > g[hucre] + h(hucre, hedef):    # eski, daha pahalı bir kayıt: atla
            continue
        genisletilen += 1
        for komsu in komsular(hucre):
            yeni_g = g[hucre] + 1             # her adımın maliyeti 1
            if komsu not in g or yeni_g < g[komsu]:
                g[komsu] = yeni_g
                ebeveyn[komsu] = hucre
                heapq.heappush(sinir, (yeni_g + h(komsu, hedef), next(sira), komsu))
    return None, genisletilen

def ciz(yol):
    satirlar = [list(metin) for metin in izgara]
    for s, k in yol[1:-1]:
        satirlar[s][k] = "*"
    for satir in satirlar:
        print("".join(satir))

S, G = bul("S"), bul("G")
yol, sayi = a_yildiz(S, G, manhattan)
ciz(yol)
print(len(yol) - 1, "adım,", sayi, "hücre genişletildi")
```

Çıktı:

```text
...***....
...*#*....
S***#****G
....#.....
....#.....
..........
13 adım, 35 hücre genişletildi
```

Kodu parça parça okuyalım:

- **`izgara`** bir metin listesidir; her metin bir satırdır. Bir hücre `(satır, sütun)` demetiyle gösterilir. `bul("S")` başlangıcın, `bul("G")` hedefin konumunu verir.
- **`komsular`** bir hücrenin dört komşusunu dener ve yalnızca ızgaranın içinde kalan, duvar olmayanları verir. `yield` sözcüğü fonksiyonu bir **üreteç** (**generator**) yapar: komşuları bir liste halinde değil, istendikçe tek tek verir.
- **`a_yildiz`** şehir haritasındaki fonksiyonun aynısıdır. Tek farkı, h'nin bir sözlük değil bir fonksiyon olmasıdır ve bir de `continue` satırı eklenmiştir. O satır, bir hücre için daha ucuz bir yol bulunduktan sonra kuyrukta kalmış eski kayıtları tanır ve atlar: kaydın f değeri, hücrenin güncel g'si ile hesaplanan f'den büyükse kayıt eskidir.
- **`ciz`**, bulunan yolun hücrelerini `*` ile işaretleyip ızgarayı yazdırır.

A* duvarın üstünden dolaşan 13 adımlık bir yol buldu. Duvar olmasaydı yol 9 adım olurdu (Manhattan uzaklığı); duvar 4 adım ekledi. Aynı fonksiyonu `lambda a, b: 0` ile, yani h = 0 ile çalıştırırsanız yine 13 adımlık bir yol bulunur, ama 35 yerine 53 hücre genişletilir. Izgaradaki 56 boş hücrenin neredeyse hepsi açılmış olur. Aşağıdaki şekil iki aramanın hangi hücreleri açtığını gösteriyor:

<AiAstarGridDiagram />

Soldaki h = 0 araması, başlangıçtan her yöne eşit yayılır ve hedefin arkasındaki hücreleri bile açar. Sağdaki A* ise hedefe doğru yönelir. Ancak duvarın arkasında kalan bölgede bile bazı hücreleri açmak zorunda kalır: Manhattan uzaklığı duvarı bilmez ve doğrudan sağa gitmeyi umut verici bulur. Duvara çarpınca yukarıya ve aşağıya dolaşan seçenekler denenir.

::: warning Köşegen hareket varsa Manhattan uzaklığı abartır
Karakter köşegen de gidebiliyorsa, iki kare arasındaki gerçek mesafe Manhattan uzaklığından kısa olabilir: (0, 0)'dan (3, 3)'e köşegenle 3 adımda gidilir, Manhattan uzaklığı ise 6 der. Bu durumda Manhattan uzaklığı kabul edilebilir değildir ve A* en kısa yolu kaçırabilir. Köşegen hareketli ızgaralarda, köşegen adımları hesaba katan başka bir uzaklık ölçüsü seçin.
:::

## Karmaşıklık ve sınırlar

A*'ın ne kadar düğüm açacağı, tahminin kalitesine bağlıdır. İyi bir tahminle arama neredeyse doğrudan hedefe gider; kötü bir tahminle (en uç örneği h = 0) tekdüze maliyetli aramaya döner. En kötü durumda açılan düğüm sayısı, BFS'deki gibi çözümün derinliğiyle üstel büyüyebilir.

A*'ın asıl sınırı bellektir. A*, kuyruktaki ve genişletilmiş bütün düğümleri bellekte tutar. Büyük problemlerde bellek, süreden önce biter. Bu yüzden belleği sınırlı tutan sürümleri geliştirilmiştir. Örneğin **IDA\*** (**iterative deepening A\***), [Derinlik öncelikli arama](./depth-first-search) sayfasındaki yinelemeli derinleştirme fikrini A*'a uygular: derinlik sınırı yerine bir f sınırı kullanır ve sınırı turdan tura artırır.

Kullanılan veri yapılarının maliyeti de küçük değildir. `heapq` ile her ekleme ve çıkarma, kuyruktaki eleman sayısının logaritmasıyla orantılı zaman alır. Bu, BFS'deki `deque` işlemlerinden yavaştır, ama A*'ın açtığı düğüm sayısı genellikle çok daha az olduğu için toplamda kazançlı çıkar.

::: tip Akılda tutun
A*, iyi bir tahminle az düğüm açar ama açtığı her şeyi bellekte tutar. Bellek yetmediğinde IDA* gibi bellek dostu sürümlere başvurulur.
:::

## Tarihçe

A*, 1968'de Stanford Research Institute'ta (bugünkü adıyla SRI International) Peter Hart, Nils Nilsson ve Bertram Raphael tarafından yayımlandı. Makalenin adı "A Formal Basis for the Heuristic Determination of Minimum Cost Paths"tir ve IEEE Transactions on Systems Science and Cybernetics dergisinin 4. cildinin 2. sayısında çıktı.

Algoritma, kendi hareketlerini planlayabilen bir mobil robot yapmayı amaçlayan **Shakey** projesinin bir parçası olarak geliştirildi. Nilsson önce Shakey'nin yol planlaması için Graph Traverser adlı bir algoritmayı önerdi. Raphael, g(n) ile h(n)'nin toplamını kullanmayı önerdi. Hart da bugün kabul edilebilirlik ve tutarlılık dediğimiz kavramları ortaya koydu.

Shakey ve o dönemin yapay zeka çalışmalarının genel tablosu bu bölümdeki [Planlama sistemleri](./planning-systems) konusuyla da bağlantılıdır.

## Nerelerde kullanılır?

- **Video oyunları:** Strateji ve macera oyunlarında karakterlerin harita üzerinde engelleri dolaşarak ilerlemesi için en yaygın kullanılan yöntemlerden biridir. Harita genellikle bir ızgara ya da gezilebilir bölgelerden oluşan bir graf olarak tutulur.
- **Robotik:** Bir robotun bir odada ya da depoda engellere çarpmadan hedefe gitmesi, ortamın bir ızgara ya da graf olarak temsil edilmesiyle bir yol bulma problemine dönüşür.
- **Rota planlama:** Yol ağlarında en kısa ya da en hızlı rotayı bulmak A* ve onun türevleriyle yapılabilir. Çok büyük yol ağlarında kullanılan sistemler genellikle bunun üzerine ek hızlandırma teknikleri kurar.
- **Bulmacalar:** 8 bulmacası, 15 bulmacası ve Rubik küpü gibi problemlerin en kısa çözümleri, iyi tasarlanmış tahminlerle A* ya da IDA* ile aranır. Bu problemlerin ne kadar büyük olduğunu [Durum uzayı araması](./state-space-search) konusunda göreceksiniz.
- **Planlama:** Bir dizi eylemle bir başlangıç durumundan bir hedef duruma ulaşmaya çalışan planlama sistemleri de aramayı A* benzeri tahminlerle yönlendirir. Bkz. [Planlama sistemleri](./planning-systems).

## Sık yapılan hatalar

::: warning Hedef testini düğüm kuyruğa girerken yapmak
BFS'de güvenli olan erken hedef testi A*'ta yanlış sonuç verebilir. Aşağıdaki sürüm, hedefi kuyruğa eklenirken görür görmez durur. h = 0 ile çalıştırıldığında, Bursa Kütahya'dan önce açıldığı için Eskişehir'i önce Bursa üzerinden görür ve 475 km'lik yolu döndürür:

```python
def erken_testli_a_yildiz(baslangic, hedef, h):
    sira = count()
    sinir = [(h[baslangic], next(sira), baslangic)]
    g = {baslangic: 0}
    while sinir:
        f, _, dugum = heapq.heappop(sinir)
        for komsu, maliyet in harita[dugum].items():
            yeni_g = g[dugum] + maliyet
            if komsu == hedef:                # ✗ hedefi eklerken test ediyor
                return yeni_g
            if komsu not in g or yeni_g < g[komsu]:
                g[komsu] = yeni_g
                heapq.heappush(sinir, (yeni_g + h[komsu], next(sira), komsu))

print(erken_testli_a_yildiz("İzmir", "Eskişehir", sifir))  # → 475
```

Doğru sürüm 450 km bulur, çünkü Eskişehir'in kuyruktan çıkmasını bekler; o sırada Kütahya üzerinden gelen daha ucuz yol da bulunmuş olur. A*'ta hedef testini her zaman düğüm kuyruktan çıkarken yapın.
:::

::: warning Daha ucuz yolu bulunca güncellememek
BFS alışkanlığıyla "bir düğüm bir kez görüldüyse bir daha bakma" kuralını A*'a taşırsanız, bir düğüme sonradan bulunan daha ucuz yollar yok sayılır ve bulunan yol en kısa olmayabilir. Komşuyu yalnızca "hiç görülmemişse" değil, "yeni g eskisinden küçükse" de güncelleyin.
:::

::: warning Öncelik kuyruğuna yalnızca (f, düğüm) koymak
f değerleri eşit olduğunda `heapq` düğümlerin kendisini karşılaştırmaya çalışır. Düğümler karşılaştırılamayan nesnelerse (sözlükler, kendi sınıflarınızın nesneleri) `TypeError` alırsınız. Araya `itertools.count()` ile üretilen bir sıra numarası koyun: `(f, sira, dugum)`.
:::

::: warning Tahminin kabul edilebilir olduğunu varsaymak
Kuş uçuşu uzaklık ya da Manhattan uzaklığı her problemde kendiliğinden kabul edilebilir değildir. Örneğin kenar maliyetleri kilometre değil dakika ise, kilometre cinsinden bir tahmin birimleri karıştırır ve gerçeği aşabilir. Tahmini, problemdeki maliyetle aynı birimde ve onu hiçbir zaman aşmayacak şekilde tanımlayın. Emin değilseniz, yukarıdaki `tutarli_mi` gibi bir denetimle her kenarı sınayın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| A* araması | A* search | f = g + h değeri en küçük düğümü genişleten arama. |
| Yol maliyeti, g(n) | path cost | Başlangıçtan n'ye kadar gidilen yolun gerçek maliyeti. |
| Sezgisel fonksiyon, h(n) | heuristic | n'den hedefe kalan maliyet için tahmin. |
| Değerlendirme fonksiyonu, f(n) | evaluation function | g(n) + h(n): n'den geçen en iyi yolun tahmini maliyeti. |
| Öncelik kuyruğu | priority queue | Elemanların önceliğe göre çıktığı kuyruk. |
| Min-heap | min-heap | En küçük elemanın her zaman başta durduğu ağaç düzeni; Python'da `heapq`. |
| Kabul edilebilir | admissible | Gerçek kalan maliyeti hiçbir zaman aşmayan (iyimser) tahmin. |
| Tutarlı (monoton) | consistent (monotone) | Her kenarda h(n) ≤ maliyet(n, n') + h(n') eşitsizliğini sağlayan tahmin. |
| Tekdüze maliyetli arama | uniform-cost search | g değeri en küçük düğümü genişleten arama; A*'ın h = 0 hali. |
| Açgözlü en iyi öncelikli arama | greedy best-first search | Yalnızca h değerine bakan arama. |
| Kuş uçuşu uzaklık | straight-line distance | İki nokta arasındaki düz çizgi uzaklığı. |
| Manhattan uzaklığı | Manhattan distance | Izgarada satır ve sütun farklarının toplamı. |
| IDA* | iterative deepening A* | A*'ın f sınırını artırarak tekrarlanan, az bellekli sürümü. |

## Özet

::: tip Özet
- A*, her düğüm için f(n) = g(n) + h(n) hesaplar ve f değeri en küçük düğümü genişletir. g bilinen maliyet, h kalan maliyet için tahmindir.
- Sınır bir öncelik kuyruğudur. Python'da `heapq` ile `(f, sira, dugum)` demetleri kullanılır.
- Hedef testi düğüm kuyruktan çıkarken yapılır; daha ucuz bir yol bulunursa düğümün g'si güncellenir.
- Örnek haritada A* 5 şehir açarak 450 km'lik en kısa yolu bulur. BFS 475 km, DFS 620 km bulmuştu.
- h kabul edilebilirse (gerçeği hiç aşmıyorsa) A* en kısa yolu bulur. h tutarlıysa her düğüm bir kez açılır.
- Kabul edilebilir tahminler arasında gerçeğe en yakın olanı en az düğüm açtırır. Abartılı tahmin hızlıdır ama yanlış yol verebilir.
- A* 1968'de Hart, Nilsson ve Raphael tarafından Shakey robot projesi için yayımlandı. Asıl sınırı bellektir.
:::

## Kaynaklar

- [Wikipedia: A* search algorithm](https://en.wikipedia.org/wiki/A*_search_algorithm)
- [Wikipedia: Admissible heuristic](https://en.wikipedia.org/wiki/Admissible_heuristic)
- [Python belgeleri: heapq](https://docs.python.org/3/library/heapq.html)
- [Wikipedia: Consistent heuristic](https://en.wikipedia.org/wiki/Consistent_heuristic)
- [Russell ve Norvig, Artificial Intelligence: A Modern Approach (kitabın sitesi)](https://aima.cs.berkeley.edu/)
