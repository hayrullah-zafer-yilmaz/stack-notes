---
title: Derinlik öncelikli arama (Depth-First Search)
description: Derinlik öncelikli aramanın fikri, yığın (LIFO) yapısı ve Python listesi, yığınla ve özyinelemeyle DFS, örnek haritada adım adım izleme, geri izleme, döngü ve sonsuz derinlik tuzakları, derinlik sınırlı arama ve yinelemeli derinleştirme, tamlık, en iyilik, zaman ve bellek, BFS ile karşılaştırma.
---

# Derinlik öncelikli arama (Depth-First Search)

Derinlik öncelikli arama (**depth-first search**, kısaca **DFS**), bir yolu seçip onu gidebildiği yere kadar izleyen, çıkmaza girince bir adım geri dönüp başka bir yolu deneyen arama yöntemidir. Labirentte bir koridora girip sonuna kadar yürümek, duvara dayanınca son yol ayrımına dönmek gibidir. Bu sayfada DFS'yi hem bir yığınla hem de özyinelemeyle yazacak, [Genişlik öncelikli arama](./breadth-first-search) sayfasındaki aynı haritada adım adım izleyecek ve iki algoritmayı karşılaştıracaksınız.

::: info Bu konuda
- DFS'nin fikri: bir dalı sonuna kadar izlemek
- Yığın (**stack**) ve Python listesinin yığın olarak kullanımı
- Yığınla DFS ve adım adım izleme tablosu
- Özyinelemeli DFS ve geri izleme (**backtracking**)
- DFS'nin bulduğu yol neden en iyi olmayabilir?
- Döngüler ve sonsuz derinlik tuzağı
- Derinlik sınırlı arama ve yinelemeli derinleştirme
- Tamlık, en iyilik, zaman ve bellek; BFS ile karşılaştırma
:::

## Fikir: bir dalı sonuna kadar izlemek

Bir labirentin girişinde durduğunuzu düşünün. Elinizde bir tebeşir var. Şu kuralla ilerliyorsunuz:

1. Önünüzdeki yollardan, daha önce girmediğiniz ilkine girin ve yürümeye devam edin.
2. Her yol ayrımını tebeşirle işaretleyin, böylece oraya tekrar geldiğinizde tanırsınız.
3. Çıkmaza ya da zaten işaretlediğiniz bir yere varırsanız, son yol ayrımına geri dönün ve oradaki denenmemiş bir sonraki yola girin.

Bu kural, Fransız matematikçi Charles Pierre Trémaux'nun 19. yüzyılda labirent çözmek için incelediği yönteme dayanır ve DFS'nin özüdür. DFS, [Genişlik öncelikli arama](./breadth-first-search)'nın (BFS) tersine, katmanları sırayla bitirmeye çalışmaz. Hep **en son bulduğu** düğümden devam eder ve böylece hızla derine iner.

Arama algoritmalarının ortak iskeletini hatırlayalım. Bir **sınır** (**frontier**) vardır: bulunmuş ama henüz genişletilmemiş düğümler. Bir düğümü **genişletmek** (**expand**), onun komşularını üretmektir. Bir de **ziyaret edilenler** (**visited set**) kümesi tutulur; aynı düğüme iki kez girilmesini önler. Algoritmalar birbirinden yalnızca sınırdan hangi düğümü seçtikleriyle ayrılır. BFS en eski düğümü seçiyordu. DFS **en yeni** düğümü seçer.

::: tip Akılda tutun
DFS sınırdan her zaman en son eklenen düğümü alır. Bu yüzden bir dalı sonuna kadar izler, sonra geri döner.
:::

## Yığın: son giren ilk çıkar

"En yeniyi al" kuralını sağlayan veri yapısı **yığın**dır (**stack**). Üst üste konmuş tabakları düşünün: yeni tabak en üste konur, alırken de en üstteki alınır. En alttaki tabağa, üstündekilerin hepsi alınmadan ulaşılamaz. Bu kurala **LIFO** (**last in, first out**: son giren ilk çıkar) denir. Yığının üst ucuna **tepe** (**top**) denir.

Python'da yığın için ayrı bir yapıya gerek yoktur. Sıradan bir liste yeter: `append` tepeye ekler, parametresiz `pop` tepeden çıkarır. Python belgeleri, listenin sonuna ekleme ve sondan çıkarma işlemlerinin hızlı olduğunu söyler.

```python
yigin = ["Balıkesir", "Afyon"]
yigin.append("Kütahya")   # tepeye ekle
print(yigin.pop())        # → Kütahya
print(yigin)              # → ['Balıkesir', 'Afyon']
```

Kuyrukta (BFS) ekleme ve çıkarma farklı uçlardan yapılıyordu. Yığında ikisi de aynı uçtan, tepeden yapılır. İki algoritma arasındaki bütün fark bu küçük ayrıntıdan doğar:

<AiQueueStackDiagram />

::: tip Akılda tutun
BFS'deki `deque` ve `popleft` yerine bir liste ve `pop` kullanırsanız, aynı iskelet DFS'ye dönüşür.
:::

## Örnek harita

BFS sayfasındaki haritayı aynen kullanıyoruz. Başlangıç İzmir, hedef Eskişehir. Yol uzunlukları yuvarlatılmış, yaklaşık değerlerdir. Denizli yalnızca Uşak'a bağlı bir çıkmazdır.

<AiIzmirEskisehirMapDiagram />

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
```

Her anahtar bir şehir, değeri o şehrin komşularıdır. Komşuların yazılış sırası önemlidir, çünkü DFS hangi dala önce gireceğini bu sıraya göre seçer. Sözlüğün ayrıntılı açıklaması [Genişlik öncelikli arama](./breadth-first-search) sayfasındadır.

## Yığınla DFS

Algoritmayı önce düz cümlelerle yazalım:

1. Başlangıç düğümünü yığına koyun.
2. Yığın boşsa durun: yol yoktur.
3. Tepedeki düğümü çıkarın.
4. Hedefse durun ve yolu verin.
5. Daha önce ziyaret edildiyse atlayın ve 2. adıma dönün.
6. Ziyaret edildi olarak işaretleyin. Ziyaret edilmemiş komşularını yığına koyun ve 2. adıma dönün.

Python karşılığı şöyledir. Bu kez yığına yalnızca şehri değil, o şehre gelinen yolu da koyuyoruz. Böylece hedef bulunduğunda yol elimizde hazır olur:

```python
def derinlik_oncelikli(baslangic, hedef):
    sinir = [(baslangic, [baslangic])]       # yığın: (şehir, oraya giden yol)
    ziyaret_edilenler = set()
    while sinir:
        dugum, yol = sinir.pop()             # tepedekini al
        if dugum == hedef:
            return yol
        if dugum in ziyaret_edilenler:       # bu şehre başka bir daldan zaten girildi
            continue
        ziyaret_edilenler.add(dugum)
        for komsu in reversed(list(harita[dugum])):
            if komsu not in ziyaret_edilenler:
                sinir.append((komsu, yol + [komsu]))
    return None

print(derinlik_oncelikli("İzmir", "Eskişehir"))
# → ['İzmir', 'Manisa', 'Uşak', 'Kütahya', 'Afyon', 'Eskişehir']
```

İki satır açıklama ister:

- **`reversed(list(harita[dugum]))`**: Komşuları ters sırada yığına koyuyoruz. Yığın son ekleneni önce verdiği için, listenin ilk komşusu en son eklenir ve ilk çıkar. Böylece DFS komşulara sözlükteki sırayla, soldan sağa bakar. `reversed` olmasaydı da kod bir DFS olurdu, yalnızca dallara sağdan sola girerdi.
- **`yol + [komsu]`**: Eski yolu değiştirmeden, sonuna komşu eklenmiş yeni bir liste üretir. Her yığın kaydı kendi yolunu taşır.

DFS'nin bulduğu yol beş kenarlıdır: İzmir, Manisa, Uşak, Kütahya, Afyon, Eskişehir. BFS aynı haritada üç kenarlı bir yol bulmuştu. Bu farkın nedenini izleme tablosunda göreceğiz.

## Adım adım izleme

Her adımda yığını yazdıran bir sürüm çalıştıralım. Okunabilirlik için yığına bu kez yalnızca şehir adlarını koyuyoruz. Listenin **sağ ucu yığının tepesidir**:

```python
def izle(baslangic, hedef):
    sinir = [baslangic]
    ziyaret_edilenler = set()
    adim = 0
    while sinir:
        dugum = sinir.pop()
        if dugum in ziyaret_edilenler:
            print(f"   {dugum} atlandı: zaten ziyaret edildi")
            continue
        adim += 1
        if dugum == hedef:
            print(f"{adim}. {dugum} çıkarıldı: hedef bulundu")
            return
        ziyaret_edilenler.add(dugum)
        for komsu in reversed(list(harita[dugum])):
            if komsu not in ziyaret_edilenler:
                sinir.append(komsu)
        print(f"{adim}. {dugum} çıkarıldı | yığın: {sinir}")

izle("İzmir", "Eskişehir")
# → 1. İzmir çıkarıldı | yığın: ['Balıkesir', 'Manisa']
# → 2. Manisa çıkarıldı | yığın: ['Balıkesir', 'Uşak']
# → 3. Uşak çıkarıldı | yığın: ['Balıkesir', 'Afyon', 'Kütahya', 'Denizli']
# → 4. Denizli çıkarıldı | yığın: ['Balıkesir', 'Afyon', 'Kütahya']
# → 5. Kütahya çıkarıldı | yığın: ['Balıkesir', 'Afyon', 'Eskişehir', 'Afyon']
# → 6. Afyon çıkarıldı | yığın: ['Balıkesir', 'Afyon', 'Eskişehir', 'Eskişehir']
# → 7. Eskişehir çıkarıldı: hedef bulundu
```

Aynı çıktıyı tabloya dökelim:

| Adım | Yığından çıkan | Yığına eklenenler | Yığın (adımın sonunda, tepe sağda) | Ziyaret edilenler (adımın sonunda) |
| --- | --- | --- | --- | --- |
| 0 | – | İzmir | İzmir | boş |
| 1 | İzmir | Balıkesir, Manisa | Balıkesir, Manisa | İzmir |
| 2 | Manisa | Uşak | Balıkesir, Uşak | İzmir, Manisa |
| 3 | Uşak | Afyon, Kütahya, Denizli | Balıkesir, Afyon, Kütahya, Denizli | + Uşak |
| 4 | Denizli | yok (çıkmaz) | Balıkesir, Afyon, Kütahya | + Denizli |
| 5 | Kütahya | Eskişehir, Afyon | Balıkesir, Afyon, Eskişehir, Afyon | + Kütahya |
| 6 | Afyon | Eskişehir | Balıkesir, Afyon, Eskişehir, Eskişehir | + Afyon |
| 7 | Eskişehir | hedef bulundu | | |

Tablodan okunacak dersler:

- **1. adımda** İzmir'in iki komşusu yığına girer. Manisa tepededir ve hemen çıkar. Balıkesir yığının dibinde kalır ve arama bitene kadar oradan hiç çıkmaz. BFS'de Balıkesir ikinci sırada açılıyordu; DFS ona hiç sıra getirmez.
- **3. adımda** Uşak'ın üç komşusu eklenir. Sözlükteki ilk komşu olan Denizli tepeye gelir.
- **4. adımda** Denizli açılır, ama ziyaret edilmemiş komşusu yoktur. Bu bir **çıkmazdır**. Yığına hiçbir şey eklenmez, bu yüzden sıradaki adımda tepede Uşak'ın bir sonraki komşusu, Kütahya, belirir. Bu, labirentteki "son yol ayrımına dön" hareketidir ve kendiliğinden gerçekleşir.
- **5. adımda** yığında iki Afyon vardır: biri Uşak'tan, biri Kütahya'dan eklenmiştir. Tepedeki, yani Kütahya'dan gelen kopya önce çıkar. Arama devam etseydi, alttaki eski kopya çıktığında "zaten ziyaret edildi" diye atlanacaktı. Bu atlama, koddaki `continue` satırının işidir.
- **6. adımda** Afyon'dan Eskişehir'e geçilir ve 7. adımda hedef bulunur. DFS, Kütahya'dan Eskişehir'e doğrudan giden kısa yolu görmüştü (5. adımda Eskişehir yığına girdi), ama ondan sonra eklenen Afyon tepede olduğu için önce Afyon'a gitti.

::: tip Akılda tutun
DFS'de bir düğüm yığından **çıkarken** ziyaret edildi olarak işaretlenir. Yığında aynı düğümün eski kopyaları kalabilir; çıktıklarında atlanırlar.
:::

## Özyinelemeli DFS ve geri izleme

DFS'yi yazmanın ikinci, çoğu zaman daha doğal yolu **özyinelemedir** (**recursion**). Özyineleme, bir fonksiyonun kendini çağırmasıdır. "Bu şehirden hedefe bir yol bul" görevi şöyle ifade edilebilir: "Bu şehir hedefse bitti. Değilse, her komşu için, o komşudan hedefe bir yol bul." Cümlenin ikinci yarısı, görevin kendisini daha küçük bir parça için tekrar eder.

```python
def dfs(dugum, hedef, yol, ziyaret_edilenler):
    print("  " * (len(yol) - 1) + "→ " + dugum)    # derinliğe göre girintili yaz
    if dugum == hedef:
        return yol
    ziyaret_edilenler.add(dugum)
    for komsu in harita[dugum]:
        if komsu not in ziyaret_edilenler:
            yol.append(komsu)                       # bir adım ileri
            sonuc = dfs(komsu, hedef, yol, ziyaret_edilenler)
            if sonuc is not None:
                return sonuc                        # hedef bulundu, yukarı ilet
            yol.pop()                               # bir adım geri: geri izleme
            print("  " * (len(yol) - 1) + "← geri dön: " + dugum)
    return None                                     # bu daldan hedefe yol yok

print(dfs("İzmir", "Eskişehir", ["İzmir"], set()))
```

Çıktı:

```text
→ İzmir
  → Manisa
    → Uşak
      → Denizli
    ← geri dön: Uşak
      → Kütahya
        → Afyon
          → Eskişehir
['İzmir', 'Manisa', 'Uşak', 'Kütahya', 'Afyon', 'Eskişehir']
```

Çıktıdaki her girinti bir derinlik düzeyidir. Fonksiyon İzmir'den Manisa'ya, oradan Uşak'a ve Denizli'ye iner. Denizli'nin ziyaret edilmemiş komşusu yoktur, bu yüzden `for` döngüsü hiç çalışmaz ve fonksiyon `None` döndürür. Kontrol, Uşak için çalışan çağrıya geri döner. Orada `yol.pop()` Denizli'yi yoldan siler ve "geri dön" satırı yazılır. Uşak'ın döngüsü sıradaki komşuya, Kütahya'ya geçer.

Bu "bir adım ileri git, olmazsa adımı geri al" düzenine **geri izleme** (**backtracking**) denir. `yol.append` ve `yol.pop` çiftine dikkat edin: yol listesi her an, başlangıçtan şu anki şehre giden **tek bir dalı** tutar. Çıkmaza girilince son eleman silinir.

Peki yığın nerede? Python, her fonksiyon çağrısının nerede kaldığını **çağrı yığını** (**call stack**) adlı bir yapıda tutar. `dfs` kendini çağırdıkça çağrı yığını büyür, bir çağrı bittiğinde küçülür. Yani özyinelemeli DFS'de yığını siz yönetmezsiniz; Python sizin yerinize yönetir. Bu yüzden iki yazım aynı sırayla ilerler ve aynı yolu bulur.

<AiDfsTreeDiagram />

Geri izleme yalnızca yol bulmak için kullanılmaz. Sudoku, sekiz vezir bulmacası ya da haftalık ders programı hazırlamak gibi problemlerde de aynı düzen kullanılır: bir seçim yapılır, seçim bir kuralı bozarsa geri alınır ve sıradaki seçenek denenir. Bu tür problemler [Kısıt sağlama](./constraint-satisfaction) konusunda ayrıntılı anlatılır.

::: tip Akılda tutun
Özyinelemeli DFS'de yığın, Python'un çağrı yığınıdır. Bir çağrının bitip bir öncekine dönmesi, aramanın bir adım geri gitmesidir.
:::

## DFS'nin bulduğu yol neden en iyi olmayabilir?

Üç algoritmanın aynı haritada bulduğu yolları yan yana koyalım. BFS ve A* sonuçları kendi sayfalarında hesaplanıyor:

| Algoritma | Bulunan yol | Kenar | Uzunluk |
| --- | --- | --- | --- |
| DFS | İzmir, Manisa, Uşak, Kütahya, Afyon, Eskişehir | 5 | 620 km |
| [BFS](./breadth-first-search) | İzmir, Balıkesir, Bursa, Eskişehir | 3 | 475 km |
| [A*](./a-star-search) | İzmir, Manisa, Uşak, Kütahya, Eskişehir | 4 | 450 km |

DFS'nin yolu hem en çok kenarlı hem de en uzun olanıdır. Bunun nedeni, DFS'nin bulduğu **ilk** yolu vermesidir. Hangi yolu ilk bulacağı da komşuların yazılış sırasına bağlıdır. Haritada Kütahya'nın komşuları "Uşak, Afyon, Eskişehir" sırasıyla yazıldığı için DFS Kütahya'dan önce Afyon'a sapar. Sıra "Eskişehir, Afyon" olsaydı yol dört kenarlı olurdu. DFS'nin sonucu, problemin kendisinden çok, verinin nasıl yazıldığına bağlıdır.

::: warning DFS "bir" yol bulur, "en iyi" yolu değil
DFS'nin bulduğu yol rastgele denilebilecek kadar sıraya bağlıdır ve en kısa olması için hiçbir neden yoktur. Size en az adımlı yol gerekiyorsa BFS'yi, en düşük maliyetli yol gerekiyorsa [A* araması](./a-star-search)'nı kullanın. DFS'yi, "bir çözüm olsun yeter" dediğiniz ya da bütün çözümleri tek tek dolaşmanız gereken durumlarda seçin.
:::

## Döngüler ve sonsuz derinlik

DFS'nin en tehlikeli yanı, derine inme isteğidir. Ziyaret edilenler kümesini unutursanız ne olur, görelim:

```python
def dikkatsiz_dfs(dugum, hedef):
    if dugum == hedef:
        return [dugum]
    for komsu in harita[dugum]:          # ziyaret denetimi yok
        sonuc = dikkatsiz_dfs(komsu, hedef)
        if sonuc is not None:
            return [dugum] + sonuc
    return None

dikkatsiz_dfs("İzmir", "Eskişehir")
# ✗ RecursionError: maximum recursion depth exceeded
```

İzmir'in ilk komşusu Manisa'dır. Manisa'nın ilk komşusu İzmir'dir. Fonksiyon İzmir, Manisa, İzmir, Manisa diye sonsuza kadar iner, çünkü hiçbir şehri hatırlamaz. Python her çağrıyı çağrı yığınına koyduğu için yığın büyür. Python'un bir **özyineleme sınırı** (**recursion limit**) vardır; bu sayfadaki örnekleri çalıştırdığımız Python 3.15'te `sys.getrecursionlimit()` 1000 döndürür. Sınır aşılınca `RecursionError` hatası alırsınız.

BFS bu durumda en azından hedefi bulurdu, çünkü katman katman ilerler ve hedefin katmanına er geç varır. DFS ise ilk girdiği döngüden hiç çıkamaz.

::: warning Ziyaret edilenleri tutmayan DFS döngüde kaybolur
Graf döngü içeriyorsa (iki yönlü yollar her zaman döngüdür: A'dan B'ye, B'den A'ya), DFS ya bir ziyaret edilenler kümesi tutmalı ya da en azından şu anki yol üzerindeki düğümlere geri dönmemelidir. Aksi halde arama sonsuz döngüye girer.
:::

Döngü olmasa bile tehlike sürer. Bazı problemlerin durum uzayı **sonsuzdur**: her durumdan yeni durumlar üretilebilir ve dallar hiç bitmez. Örneğin bir sayıdan başlayıp "1 ekle" ya da "2 ile çarp" eylemleriyle başka bir sayıya ulaşmaya çalışan bir arama düşünün. DFS "1 ekle" dalına girerse, hedef başka bir daldaysa bile sonsuza kadar sayı ekleyebilir. Ziyaret edilenler kümesi bunu engellemez, çünkü her yeni sayı gerçekten yenidir.

::: warning Özyineleme sınırını yükseltmek çözüm değildir
`sys.setrecursionlimit` ile sınırı yükseltebilirsiniz. Python belgeleri, çok yüksek bir sınırın programın çökmesine yol açabileceği konusunda uyarır. Derin graflarda özyinelemeli DFS yerine yığınla yazılmış DFS'yi kullanın. Onun yığını sıradan bir listedir ve bellek yettiği sürece büyüyebilir.
:::

## Derinlik sınırlı arama ve yinelemeli derinleştirme

Sonsuz dallara karşı basit bir önlem, DFS'ye bir **derinlik sınırı** koymaktır: "en fazla L adım in, daha derine gitme." Buna **derinlik sınırlı arama** (**depth-limited search**) denir. Sorun, doğru L'yi önceden bilmemektir. Çok küçük seçerseniz hedef sınırın altında kalır; çok büyük seçerseniz arama boşuna derinlere iner.

Çözüm, sınırı küçükten başlatıp birer birer artırmaktır: önce L = 0, sonra L = 1, L = 2... Hedef bulununca durulur. Buna **yinelemeli derinleştirme** (**iterative deepening**) denir. Richard Korf, 1985'te Artificial Intelligence dergisinde yayımladığı "Depth-First Iterative-Deepening: An Optimal Admissible Tree Search" makalesinde bu yöntemi adlandırdı ve maliyetini çözümledi.

```python
def sinirli_dfs(dugum, hedef, limit, yol):
    if dugum == hedef:
        return yol
    if limit == 0:                        # sınıra ulaşıldı, daha derine inme
        return None
    for komsu in harita[dugum]:
        if komsu not in yol:              # yalnızca şu anki yol üzerinde döngü denetimi
            sonuc = sinirli_dfs(komsu, hedef, limit - 1, yol + [komsu])
            if sonuc is not None:
                return sonuc
    return None

def yinelemeli_derinlestirme(baslangic, hedef, en_fazla=20):
    for limit in range(en_fazla + 1):
        sonuc = sinirli_dfs(baslangic, hedef, limit, [baslangic])
        print(f"limit {limit}: {sonuc}")
        if sonuc is not None:
            return sonuc
    return None

yinelemeli_derinlestirme("İzmir", "Eskişehir")
# → limit 0: None
# → limit 1: None
# → limit 2: None
# → limit 3: ['İzmir', 'Balıkesir', 'Bursa', 'Eskişehir']
```

Sınır 3 olduğunda DFS önce Manisa dalına girer: İzmir, Manisa, Uşak ve Uşak'ın komşuları derinlik 3'tedir, hiçbiri hedef değildir ve daha derine inilmez. Sonra Balıkesir dalına geçilir ve Eskişehir derinlik 3'te bulunur. Sonuç, BFS'nin bulduğu üç kenarlı yolun aynısıdır. Yinelemeli derinleştirme her turda bir DFS'dir, ama turlar sığdan derine ilerlediği için **en sığ hedefi** bulur.

Bu kodda ziyaret edilenler kümesi yerine `komsu not in yol` denetimi var. Bu denetim yalnızca şu anki dal üzerindeki döngüleri engeller ve bellekte yalnızca o dalı tutar. Bedeli, aynı şehre farklı dallardan birden çok kez varılabilmesidir.

İlk bakışta israf gibi görünür: her tur, önceki turun bütün işini baştan yapar. Ama derin ağaçlarda düğümlerin çoğu en alt katmandadır, üst katmanları tekrar üretmek az tutar. Her düğümün 10 çocuğu olduğu bir ağaçta hedef derinlik 5'te olsun. BFS bu derinliğe kadar 111.111 düğüm üretir. Yinelemeli derinleştirme, en alt katmanı bir kez, bir üsttekini iki kez, ... kökü altı kez üretir ve toplam 123.456 düğüme ulaşır. Fark yalnızca yüzde 11 kadardır. Karşılığında bellek ihtiyacı, BFS'nin üstel büyüyen kuyruğundan, tek bir dalın uzunluğuna iner.

::: tip Akılda tutun
Yinelemeli derinleştirme, BFS'nin "en sığ çözümü bul" garantisini DFS'nin az bellek kullanmasıyla birleştirir. Durum uzayı büyük ve çözümün derinliği bilinmiyorsa iyi bir varsayılan seçimdir.
:::

## Özellikler: tamlık, en iyilik, zaman ve bellek

Arama algoritmalarını karşılaştıran ölçütler [Arama algoritmaları](./search-algorithms) konusunda anlatılır. Cevaplarda şu harfler kullanılır: **b** dallanma faktörü (bir düğümün ortalama çocuk sayısı), **d** en sığ hedefin derinliği, **m** arama ağacının en büyük derinliği.

| Soru | DFS | Yinelemeli derinleştirme | BFS |
| --- | --- | --- | --- |
| Tam mı? | Sonlu graflarda ziyaret edilenlerle evet; sonsuz dallarda hayır | Evet (b sonluysa) | Evet (b sonluysa) |
| En iyi mi? | Hayır | Eşit maliyetli adımlarda evet | Eşit maliyetli adımlarda evet |
| Zaman | O(b^m) | O(b^d) | O(b^d) |
| Bellek | O(b·m) | O(b·d) | O(b^d) |

Tablodaki en dikkat çekici satır bellektir. Ziyaret edilenler kümesi tutmayan, yalnızca şu anki dalı ve o daldaki her düğümün bekleyen kardeşlerini saklayan bir DFS'nin bellek ihtiyacı derinlikle **doğrusal** büyür: b·m. b = 10 ve m = 12 için bu 120 düğüm eder. BFS'nin aynı derinlikte trilyonlarca düğümü bellekte tutması gerektiğini [Genişlik öncelikli arama](./breadth-first-search) sayfasında görmüştük.

Bu avantajın bir şartı vardır. Örneklerimizdeki gibi bütün ziyaret edilenleri bir kümede tutarsanız, bellek ihtiyacı yine görülen düğüm sayısıyla büyür. Bizim dokuz şehirli haritamızda bu önemsizdir. Milyonlarca durumu olan problemlerde ise genellikle ya yalnızca şu anki yol denetlenir (yukarıdaki `komsu not in yol` gibi) ya da yinelemeli derinleştirme kullanılır.

Zaman satırında m, d'den çok büyük olabilir. DFS yanlış ve derin bir dala girerse, sığdaki bir çözümü bulmadan önce o dalın tamamını dolaşır. Sonsuz bir dalda ise hiç dönmez.

::: tip Akılda tutun
DFS'nin asıl gücü az bellektir; asıl zayıflığı, yanlış dala girince oradan çıkmasının uzun sürmesi ve bulduğu yolun en iyi olmamasıdır.
:::

## Ne zaman DFS, ne zaman BFS?

| Durum | Uygun seçim | Neden? |
| --- | --- | --- |
| En az adımlı çözüm gerekiyor | BFS ya da yinelemeli derinleştirme | İkisi de katman sırasıyla ilerler. |
| Bellek çok kısıtlı, ağaç derin | DFS ya da yinelemeli derinleştirme | Yalnızca bir dal saklanır. |
| Çözümler derinde ve çok sayıda | DFS | Hızla derine inip ilk çözümü bulabilir. |
| Bütün çözümleri ya da bütün düğümleri dolaşmak gerekiyor | DFS | Geri izleme ile her dalı sırayla, az bellekle gezer. |
| Durum uzayı sonsuz olabilir | BFS ya da yinelemeli derinleştirme | Düz DFS sonsuz bir dalda kaybolabilir. |
| Adımların maliyeti farklı | [A* araması](./a-star-search) | BFS ve DFS maliyetleri görmez. |

## Nerelerde kullanılır?

DFS, yapay zekanın dışında da graf algoritmalarının temel taşlarından biridir:

- **Labirent çözme ve üretme:** Trémaux'nun yöntemi bir DFS'dir. Rastgele labirent üretmenin yaygın bir yolu da, rastgele bir sırayla DFS yapıp geçilen duvarları yıkmaktır.
- **Döngü bulma:** DFS sırasında, şu anki yol üzerinde bulunan bir düğüme yeniden varılırsa grafta bir döngü vardır. Örneğin bir yazılım paketinin bağımlılıkları arasında döngü olup olmadığı böyle denetlenebilir.
- **Sıralama:** Hangi işin hangisinden önce yapılması gerektiğini anlatan bir graf için, DFS'nin bitiş sırası geçerli bir iş sırası verir. Bu yönteme **topolojik sıralama** (**topological sort**) denir.
- **Bağlı parçalar:** Bir ağın birbirine bağlı kaç parçadan oluştuğu DFS ile de BFS ile de sayılabilir.
- **Geri izlemeli çözücüler:** Sudoku, bulmaca ve çizelgeleme problemlerinde seçenekler DFS düzeniyle denenir. Ayrıntılar [Kısıt sağlama](./constraint-satisfaction) konusunda.
- **Oyun ağaçları:** Satranç gibi oyunlarda hamle ağacını tarayan algoritmalar ağacı derinlik öncelikli dolaşır. Bunun kısa bir anlatımı [Karar verme](./decision-making) konusunda.

## Sık yapılan hatalar

::: warning Komşuları yığına sırayla eklemek
Komşuları `for komsu in harita[dugum]` sırasıyla yığına eklerseniz, son eklenen komşu ilk çıkar ve DFS dallara sağdan sola girer. Bu yanlış değildir, ama aynı haritada özyinelemeli sürümle farklı bir yol bulursunuz. Örneğimizde sırayla eklenen yığınlı DFS önce Balıkesir dalına girer ve İzmir, Balıkesir, Bursa, Eskişehir yolunu bulur. İki sürümün aynı davranmasını istiyorsanız komşuları `reversed` ile ters sırada ekleyin.
:::

::: warning BFS'deki işaretleme alışkanlığını DFS'ye taşımak
BFS'de düğümler kuyruğa eklenirken işaretlenir. DFS'de bunu yaparsanız arama yine bir yol bulur, ama ziyaret sırası artık gerçek bir derinlik öncelikli sıra olmayabilir. Bir düğüm, ilk eklendiği eski dala "ayrılmış" olur; sonradan daha derindeki bir daldan ona ulaşıldığında yeniden eklenemez. Topolojik sıralama ve döngü bulma gibi işler doğru DFS sırasına dayandığı için yanlış sonuç verebilir. DFS'de işareti düğüm yığından çıkarken koyun.
:::

::: warning Yolu paylaşılan bir listede tutup geri almamak
Özyinelemeli DFS'de tek bir `yol` listesi kullanıyorsanız, çıkmazdan dönerken `yol.pop()` ile son adımı geri almalısınız. Unutursanız Denizli gibi çıkmazlar yolda kalır ve bulunan "yol" aslında var olmayan bir güzergah olur.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Derinlik öncelikli arama | depth-first search (DFS) | Bir dalı sonuna kadar izleyip geri dönen, sınırı yığınla tutan arama. |
| Yığın | stack | Son giren ilk çıkar (LIFO) kuralıyla çalışan liste. |
| Tepe | top | Yığının ekleme ve çıkarma yapılan ucu. |
| Özyineleme | recursion | Bir fonksiyonun kendini çağırması. |
| Çağrı yığını | call stack | Python'un, süren fonksiyon çağrılarını tuttuğu yığın. |
| Geri izleme | backtracking | Çıkmaza girince son seçimi geri alıp sıradaki seçeneği denemek. |
| Çıkmaz | dead end | Ziyaret edilmemiş komşusu olmayan düğüm. |
| Özyineleme sınırı | recursion limit | Python'un izin verdiği en büyük çağrı derinliği. |
| Derinlik sınırlı arama | depth-limited search | Belirli bir derinliğin altına inmeyen DFS. |
| Yinelemeli derinleştirme | iterative deepening | Derinlik sınırını 0'dan başlayıp artırarak tekrarlanan DFS. |
| Topolojik sıralama | topological sort | Önce gelmesi gerekenin önce yazıldığı sıralama. |
| Sınır | frontier | Bulunmuş ama henüz genişletilmemiş düğümler. |
| Ziyaret edilenler | visited set | Daha önce açılmış düğümlerin kümesi. |

## Özet

::: tip Özet
- DFS, sınırdan her zaman en son eklenen düğümü alır; bir dalı sonuna kadar izler, çıkmazda geri döner.
- Sınır bir yığındır (LIFO). Python'da sıradan bir liste, `append` ve `pop` ile yığın olarak kullanılır.
- Özyinelemeli DFS'de yığın Python'un çağrı yığınıdır; `yol.append` ve `yol.pop` çifti geri izlemeyi sağlar.
- Örnek haritada DFS 5 kenarlı, 620 km'lik bir yol bulur. BFS 475 km, A* 450 km bulur. DFS'nin sonucu komşu sırasına bağlıdır ve en iyi olması beklenmez.
- Ziyaret edilenler tutulmazsa DFS döngüde kaybolur; sonsuz dallarda hiç geri dönmeyebilir.
- Yinelemeli derinleştirme, sınırı artırarak tekrarlanan DFS'dir: en sığ çözümü bulur ve az bellek kullanır.
- DFS'nin gücü bellektir (O(b·m)); zayıflığı en iyi çözümü garanti etmemesi ve yanlış dalda uzun süre kalabilmesidir.
:::

## Kaynaklar

- [Wikipedia: Depth-first search](https://en.wikipedia.org/wiki/Depth-first_search)
- [Wikipedia: Iterative deepening depth-first search](https://en.wikipedia.org/wiki/Iterative_deepening_depth-first_search)
- [Python belgeleri: Listeleri yığın olarak kullanmak](https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-stacks)
- [Python belgeleri: sys.setrecursionlimit](https://docs.python.org/3/library/sys.html#sys.setrecursionlimit)
- [Russell ve Norvig, Artificial Intelligence: A Modern Approach (kitabın sitesi)](https://aima.cs.berkeley.edu/)
