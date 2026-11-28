---
title: Genişlik öncelikli arama (Breadth-First Search)
description: Genişlik öncelikli aramanın fikri, kuyruk (FIFO) yapısı ve collections.deque, örnek bir şehir haritasında adım adım izleme, hedef testinin zamanı, en az kenarlı yol ile en ucuz yol farkı, tamlık, en iyilik, zaman ve bellek karmaşıklığı, kullanım alanları ve sık yapılan hatalar.
---

# Genişlik öncelikli arama (Breadth-First Search)

Genişlik öncelikli arama (**breadth-first search**, kısaca **BFS**), başlangıç noktasından dışarı doğru katman katman yayılan bir arama yöntemidir. Önce bir adımda varılabilen her yere bakar, sonra iki adımda varılabilenlere, sonra üç adımda varılabilenlere. Bu sayfada BFS'nin nasıl çalıştığını küçük bir şehir haritası üzerinde adım adım izleyecek, Python ile yazacak ve güçlü ile zayıf yanlarını göreceksiniz.

::: info Bu konuda
- Graf, düğüm, kenar ve komşu kavramları
- Örnek harita: İzmir'den Eskişehir'e
- BFS'nin fikri: suya atılan taşın halkaları gibi yayılmak
- Kuyruk (**queue**) ve Python'daki `collections.deque`
- BFS'nin Python ile yazılması ve adım adım izleme tablosu
- Hedef testini ne zaman yapmalı?
- "En kısa yol" ne demek: en az kenar mı, en düşük maliyet mi?
- Tamlık, en iyilik, zaman ve bellek
- BFS'nin kullanıldığı yerler ve sık yapılan hatalar
:::

## Önce birkaç kavram

Arama algoritmaları, problemi bir **graf** (**graph**) olarak görür. Graf, noktalardan ve bu noktaları birleştiren çizgilerden oluşan bir yapıdır:

- **Düğüm** (**node**): Graftaki bir nokta. Haritada bir şehir, bir bulmacada tahtanın bir dizilişi, bir sosyal ağda bir kişi olabilir.
- **Kenar** (**edge**): İki düğümü birleştiren bağlantı. Haritada iki şehir arasındaki yol, bulmacada bir hamle, sosyal ağda bir arkadaşlık.
- **Komşu** (**neighbor**): Bir düğüme tek bir kenarla bağlı olan düğümler. İzmir'in komşuları, İzmir'den başka bir şehirden geçmeden gidilebilen şehirlerdir.
- **Yol** (**path**): Kenarlarla birbirine bağlanan düğümlerin sırası. "İzmir, Manisa, Uşak" bir yoldur.

Bir arama problemi bir **başlangıç durumu** (**initial state**) ve bir **hedef durum** (**goal state**) içerir. Arama algoritmasının işi, başlangıçtan hedefe giden bir yol bulmaktır. Problemi bu şekilde durumlar ve eylemler olarak tanımlamanın ayrıntıları [Durum uzayı araması](./state-space-search) konusunda, arama algoritmalarının genel tablosu ise [Arama algoritmaları](./search-algorithms) konusunda anlatılır.

Bir aramanın her anında üç grup düğüm vardır:

1. **Genişletilmiş** düğümler: Algoritmanın "bunun komşularına baktım" dediği düğümler. Bir düğümü **genişletmek** (**expand**), onun komşularını üretmek demektir.
2. **Sınırdaki** düğümler: Varlığı bilinen ama henüz genişletilmemiş düğümler. Bu bekleme listesine **sınır** (**frontier**) denir.
3. **Henüz görülmemiş** düğümler: Algoritmanın varlığından bile haberi olmayan düğümler.

Bir de **ziyaret edilenler** (**visited set**) kümesi tutulur. Bu küme, algoritmanın daha önce gördüğü düğümleri hatırlar; böylece aynı şehre ikinci kez girilmez ve arama döngüye düşmez.

Bütün arama algoritmaları bu iskeleti paylaşır: sınırdan bir düğüm seç, hedef mi diye bak, değilse genişlet, yeni komşuları sınıra ekle. Algoritmaları birbirinden ayıran tek şey, **sınırdan hangi düğümün seçileceğidir**. BFS'nin seçimi çok basittir: sınıra en önce girmiş olanı al.

::: tip Akılda tutun
Arama algoritmaları "sınırdan sıradaki düğümü nasıl seçeriz?" sorusuna verdikleri cevapla birbirinden ayrılır. BFS'nin cevabı: en eski olanı.
:::

## Örnek harita: İzmir'den Eskişehir'e

Bu sayfada, [Derinlik öncelikli arama](./depth-first-search) ve [A* araması](./a-star-search) sayfalarında aynı haritayı kullanacağız. Böylece üç algoritmanın aynı problemde hangi yolu bulduğunu karşılaştırabileceksiniz.

<AiIzmirEskisehirMapDiagram />

Haritadaki yol uzunlukları gerçek karayolu mesafelerine yakın, ama yuvarlatılmış ve sadeleştirilmiş sayılardır. Gerçek yol ağında çok daha fazla bağlantı vardır. Burada amaç coğrafya değil, algoritmanın davranışını izlemektir. Denizli bu küçük haritada bilerek yalnızca Uşak'a bağlı bırakıldı: bir **çıkmaz** (**dead end**) olarak işimize yarayacak.

Haritayı Python'da bir **sözlük** (**dictionary**) ile yazıyoruz. Sözlük, anahtarları değerlere bağlayan bir tablodur. Buradaki her anahtar bir şehir, değeri de o şehrin komşularını ve komşulara olan uzaklığı tutan başka bir sözlüktür:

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

print(list(harita["Uşak"]))   # → ['Manisa', 'Denizli', 'Kütahya', 'Afyon']
print(harita["Uşak"]["Afyon"])  # → 115
```

`harita["Uşak"]` Uşak'ın komşu sözlüğünü verir. Bu sözlük üzerinde dolaşınca komşuların adlarını, yazıldıkları sırayla alırsınız. `harita["Uşak"]["Afyon"]` ise Uşak ile Afyon arasındaki yolun uzunluğudur. Yollar iki yönlüdür, bu yüzden her yol iki kez yazılır: hem Uşak'ın listesinde Afyon, hem Afyon'un listesinde Uşak vardır. Python 3.7'den beri sözlükler eklenme sırasını korur; algoritmaların komşulara hangi sırayla baktığı bu sıraya bağlıdır.

BFS yol uzunluklarını hiç kullanmaz; yalnızca "kim kime bağlı?" bilgisine bakar. Uzunlukları burada şimdiden yazmamızın nedeni, sayfanın sonunda BFS'nin bulduğu yolun kaç kilometre tuttuğunu hesaplamak ve A* ile karşılaştırmaktır.

## Fikir: halka halka yayılmak

Durgun bir göle taş attığınızı düşünün. Dalga, taşın düştüğü noktadan her yöne aynı hızla yayılır. Önce yakın noktalara, sonra biraz uzaktakilere ulaşır. Uzak bir noktaya varmadan önce, ondan daha yakın olan her noktadan geçmiş olur.

BFS de böyle çalışır. "Uzaklık" burada kilometre değil, **kaç kenar** geçildiğidir:

- **Derinlik 0:** Başlangıç şehri, İzmir.
- **Derinlik 1:** İzmir'den tek yolla varılan şehirler: Manisa, Balıkesir.
- **Derinlik 2:** İki yolla varılanlar: Uşak (Manisa üzerinden), Bursa (Balıkesir üzerinden).
- **Derinlik 3:** Üç yolla varılanlar: Denizli, Kütahya, Afyon (Uşak üzerinden) ve Eskişehir (Bursa üzerinden).

BFS bir katmandaki bütün şehirleri bitirmeden bir alt katmana inmez. Bu yüzden hedefe ilk vardığı yol, hedefe giden yollar arasında **en az kenar içeren** yoldur.

<AiBfsLayersDiagram />

Şekildeki yapıya **arama ağacı** (**search tree**) denir. Kökünde başlangıç durumu vardır. Her düğümün çocukları, o düğüm genişletilince ilk kez bulunan komşulardır. Harita bir graftır ve döngüler içerir: Uşak, Kütahya ve Afyon bir üçgen oluşturur. Arama ağacında ise her şehir yalnızca bir kez, ilk bulunduğu yerde görünür. Ziyaret edilenler kümesi bunu sağlar.

::: tip Akılda tutun
BFS, başlangıçtan kenar sayısı olarak uzaklaşarak, katman katman ilerler. Bir katmanı bitirmeden alttakine inmez.
:::

## Kuyruk: ilk giren ilk çıkar

Katman katman ilerlemeyi sağlayan şey, sınırın bir **kuyruk** (**queue**) olarak tutulmasıdır. Kuyruk, bir bankadaki sıra gibidir: sıraya ilk giren, işlemini ilk yaptırır. Yeni gelen sıranın sonuna geçer. Bu kurala **FIFO** (**first in, first out**: ilk giren ilk çıkar) denir.

BFS'de bir düğüm genişletildiğinde, komşuları kuyruğun **sonuna** eklenir. Sıradaki düğüm ise kuyruğun **başından** alınır. Derinlik 1'deki düğümler kuyruğa derinlik 2'dekilerden önce girdiği için, onlardan önce çıkar. Katman düzeni kendiliğinden oluşur; algoritmanın derinliği ayrıca hesaplamasına gerek kalmaz.

Python'da kuyruk için `collections` modülündeki `deque` kullanılır. Adı "double-ended queue", yani iki uçlu kuyruk sözünden gelir:

```python
from collections import deque

sira = deque(["Manisa", "Balıkesir"])
sira.append("Uşak")      # sona ekle
print(sira.popleft())    # → Manisa
print(list(sira))        # → ['Balıkesir', 'Uşak']
```

`append` sona ekler, `popleft` baştan çıkarır. Python belgelerine göre `deque`, iki ucundan da ekleme ve çıkarma işlemlerini yaklaşık O(1) sürede yapar. O(1), işlemin süresinin kuyruktaki eleman sayısına bağlı olmadığı anlamına gelir: kuyrukta 10 eleman da olsa, 10 milyon eleman da olsa `popleft` aynı hızdadır.

::: warning Kuyruk yerine liste kullanmak
Python listesiyle de kuyruk taklit edilebilir: `liste.append(x)` ile sona ekleyip `liste.pop(0)` ile baştan çıkarırsınız. Kod doğru çalışır ama büyük aramalarda yavaşlar. Python belgeleri, listenin `pop(0)` ve `insert(0, v)` işlemlerinde O(n) bellek taşıma maliyeti olduğunu söyler. Liste baştan bir eleman kaybettiğinde, geri kalan bütün elemanlar bir sıra öne kaydırılır. Kuyrukta bir milyon düğüm varsa, her çıkarmada bir milyon kaydırma yapılır. `deque` bu kaydırmayı yapmaz. BFS'de sınır için her zaman `deque` kullanın.
:::

## Algoritma

BFS'yi önce düz cümlelerle yazalım:

1. Başlangıç düğümünü kuyruğa koyun ve ziyaret edildi olarak işaretleyin.
2. Kuyruk boşsa durun: hedefe giden yol yoktur.
3. Kuyruğun başındaki düğümü çıkarın.
4. Bu düğüm hedefse durun ve yolu geri verin.
5. Değilse, düğümün her komşusuna bakın. Daha önce görülmemiş her komşuyu ziyaret edildi olarak işaretleyin, "buraya şu düğümden geldim" bilgisini kaydedin ve kuyruğun sonuna ekleyin.
6. 2. adıma dönün.

5. adımdaki "buraya şu düğümden geldim" bilgisi önemlidir. Arama hedefe vardığında elimizde yalnızca hedef düğüm vardır. Yolu bulmak için hedeften başlayıp "beni kim buldu?" sorusunu başlangıca varana kadar tekrar sorarız. Her düğümü ilk bulan düğüme o düğümün **ebeveyni** (**parent**) denir.

## Python ile genişlik öncelikli arama

Aşağıdaki fonksiyon, yukarıdaki altı adımın doğrudan Python karşılığıdır. `harita` sözlüğünün yukarıdaki gibi tanımlı olduğunu varsayıyoruz:

```python
from collections import deque

def genislik_oncelikli(baslangic, hedef):
    sinir = deque([baslangic])          # 1. kuyrukta yalnızca başlangıç var
    ebeveyn = {baslangic: None}         #    başlangıcın ebeveyni yok
    while sinir:                        # 2. kuyruk boşalana kadar
        dugum = sinir.popleft()         # 3. baştaki düğümü çıkar
        if dugum == hedef:              # 4. hedef mi?
            yol = []
            while dugum is not None:    #    ebeveynleri geriye doğru izle
                yol.append(dugum)
                dugum = ebeveyn[dugum]
            return yol[::-1]            #    ters çevir: başlangıçtan hedefe
        for komsu in harita[dugum]:     # 5. komşulara bak
            if komsu not in ebeveyn:    #    daha önce görülmemişse
                ebeveyn[komsu] = dugum  #    kim bulduğunu kaydet
                sinir.append(komsu)     #    kuyruğun sonuna ekle
    return None                         #    kuyruk boşaldı: yol yok

yol = genislik_oncelikli("İzmir", "Eskişehir")
print(yol)                  # → ['İzmir', 'Balıkesir', 'Bursa', 'Eskişehir']
print(len(yol) - 1, "kenar")  # → 3 kenar
```

Kodda ayrı bir `ziyaret_edilenler` kümesi yok. Onun işini `ebeveyn` sözlüğü görüyor: bir şehir bu sözlükte varsa, daha önce görülmüş demektir. `komsu not in ebeveyn` denetimi sözlüklerde ortalama O(1) sürer, yani sözlük büyüse de hızlıdır. Böylece tek bir yapı iki işi birden yapar: "bu şehri gördüm mü?" sorusunu cevaplar ve yolu geri kurmak için gereken bilgiyi saklar.

Hedef bulunduğunda iç `while` döngüsü ebeveynleri izler: Eskişehir'i Bursa bulmuştu, Bursa'yı Balıkesir, Balıkesir'i İzmir. İzmir'in ebeveyni `None` olduğu için döngü orada durur. Toplanan liste hedeften başlangıca doğrudur; `yol[::-1]` onu ters çevirir.

Sonuç üç kenarlı bir yoldur: İzmir, Balıkesir, Bursa, Eskişehir. Haritaya bakarsanız, Eskişehir'e üçten az kenarla varmanın bir yolu olmadığını görürsünüz.

## Adım adım izleme

Algoritmanın her adımda ne yaptığını görmek için aynı fonksiyonun, her çıkarmadan sonra kuyruğu yazdıran bir sürümünü çalıştıralım:

```python
from collections import deque

def izle(baslangic, hedef):
    sinir = deque([baslangic])
    ebeveyn = {baslangic: None}
    adim = 0
    while sinir:
        dugum = sinir.popleft()
        adim += 1
        if dugum == hedef:
            print(f"{adim}. {dugum} çıkarıldı: hedef bulundu")
            return
        for komsu in harita[dugum]:
            if komsu not in ebeveyn:
                ebeveyn[komsu] = dugum
                sinir.append(komsu)
        print(f"{adim}. {dugum} çıkarıldı | sınır: {list(sinir)}")

izle("İzmir", "Eskişehir")
# → 1. İzmir çıkarıldı | sınır: ['Manisa', 'Balıkesir']
# → 2. Manisa çıkarıldı | sınır: ['Balıkesir', 'Uşak']
# → 3. Balıkesir çıkarıldı | sınır: ['Uşak', 'Bursa']
# → 4. Uşak çıkarıldı | sınır: ['Bursa', 'Denizli', 'Kütahya', 'Afyon']
# → 5. Bursa çıkarıldı | sınır: ['Denizli', 'Kütahya', 'Afyon', 'Eskişehir']
# → 6. Denizli çıkarıldı | sınır: ['Kütahya', 'Afyon', 'Eskişehir']
# → 7. Kütahya çıkarıldı | sınır: ['Afyon', 'Eskişehir']
# → 8. Afyon çıkarıldı | sınır: ['Eskişehir']
# → 9. Eskişehir çıkarıldı: hedef bulundu
```

Aynı çıktıyı, ziyaret edilenler kümesini de ekleyerek bir tabloya dökelim. Tablodaki "sınır" sütunu, o adımın sonundaki kuyruktur; soldaki ilk eleman bir sonraki adımda çıkacak olandır.

| Adım | Kuyruktan çıkan | Kuyruğa eklenenler | Sınır (adımın sonunda) | Ziyaret edilenler (adımın sonunda) |
| --- | --- | --- | --- | --- |
| 0 | – | İzmir | İzmir | İzmir |
| 1 | İzmir | Manisa, Balıkesir | Manisa, Balıkesir | İzmir, Manisa, Balıkesir |
| 2 | Manisa | Uşak | Balıkesir, Uşak | + Uşak |
| 3 | Balıkesir | Bursa | Uşak, Bursa | + Bursa |
| 4 | Uşak | Denizli, Kütahya, Afyon | Bursa, Denizli, Kütahya, Afyon | + Denizli, Kütahya, Afyon |
| 5 | Bursa | Eskişehir | Denizli, Kütahya, Afyon, Eskişehir | + Eskişehir (9 şehrin hepsi) |
| 6 | Denizli | yok (Uşak zaten görüldü) | Kütahya, Afyon, Eskişehir | değişmez |
| 7 | Kütahya | yok (hepsi görüldü) | Afyon, Eskişehir | değişmez |
| 8 | Afyon | yok (hepsi görüldü) | Eskişehir | değişmez |
| 9 | Eskişehir | hedef bulundu | | |

Tablodan okunacak birkaç ders var:

- **2. adımda** Manisa genişletilir. Komşusu İzmir zaten görülmüş olduğu için yeniden eklenmez; yalnızca Uşak eklenir. Ziyaret edilenler kümesi olmasaydı İzmir yeniden kuyruğa girer, arama İzmir ile Manisa arasında gidip gelirdi.
- **4. adımda** kuyruk dört elemana çıkar. Derinlik 2'deki Bursa hala kuyruğun başındadır; derinlik 3'teki üç şehir onun arkasına dizilir. Katman düzeni böyle korunur.
- **5. adımda** Eskişehir kuyruğa girer. Bu andan sonra Kütahya ve Afyon genişletilirken Eskişehir'i yeniden görürler, ama Eskişehir zaten ziyaret edildi olarak işaretli olduğu için eklenmez. Eskişehir'in ebeveyni Bursa olarak kalır.
- **6. adımda** Denizli genişletilir ve hiçbir yeni komşu çıkmaz. BFS için çıkmazlar sorun değildir: kuyruktaki sıradaki düğüme geçilir.

::: tip Akılda tutun
BFS'de bir düğüm **kuyruğa girdiği anda** ziyaret edildi olarak işaretlenir. Böylece hiçbir düğüm kuyruğa iki kez girmez.
:::

## Hedef testini ne zaman yapmalı?

Yukarıdaki tabloda bir israf dikkatinizi çekmiş olabilir: Eskişehir 5. adımda kuyruğa girdi, ama algoritma onun hedef olduğunu ancak 9. adımda, kuyruktan çıktığında fark etti. Arada Denizli, Kütahya ve Afyon boşuna genişletildi.

BFS'de hedef testini, düğüm kuyruktan çıkarken değil, **kuyruğa eklenirken** de yapabilirsiniz. Buna **erken hedef testi** (**early goal test**) denir:

```python
def erken_testli(baslangic, hedef):
    if baslangic == hedef:
        return [baslangic]
    sinir = deque([baslangic])
    ebeveyn = {baslangic: None}
    while sinir:
        dugum = sinir.popleft()
        for komsu in harita[dugum]:
            if komsu not in ebeveyn:
                ebeveyn[komsu] = dugum
                if komsu == hedef:                  # eklerken test et
                    yol = [komsu]
                    while ebeveyn[yol[-1]] is not None:
                        yol.append(ebeveyn[yol[-1]])
                    return yol[::-1]
                sinir.append(komsu)
    return None

print(erken_testli("İzmir", "Eskişehir"))  # → ['İzmir', 'Balıkesir', 'Bursa', 'Eskişehir']
```

Sonuç aynıdır, ama arama 5. adımda, Bursa genişletilirken biter. BFS'de bu güvenlidir: bir düğüm kuyruğa eklendiği anda, ona giden en az kenarlı yol zaten bulunmuştur. Daha sonra bulunacak her yol aynı derinlikte ya da daha derinde olacaktır. Büyük aramalarda erken test, son katmanın neredeyse tamamını üretmekten kurtarır. Son katman da çoğu zaman en kalabalık katmandır.

::: warning Erken test her algoritmada güvenli değildir
Erken hedef testi BFS'de doğru sonucu verir, çünkü BFS yalnızca kenar sayısıyla ilgilenir. Yol uzunluklarını (maliyetleri) dikkate alan algoritmalarda, örneğin [A* araması](./a-star-search)'nda, hedefi ilk gördüğünüz yol en ucuz yol olmayabilir. O algoritmalarda hedef testi, düğüm sınırdan **çıkarılırken** yapılmalıdır.
:::

## "En kısa yol" ne demek?

BFS'nin bulduğu yol üç kenarlıdır ve bundan daha az kenarlı bir yol yoktur. Ama kilometre olarak en kısa yol mu? Yolların uzunluklarını toplayan küçük bir fonksiyonla bakalım:

```python
def yol_maliyeti(yol):
    return sum(harita[a][b] for a, b in zip(yol, yol[1:]))

print(yol_maliyeti(["İzmir", "Balıkesir", "Bursa", "Eskişehir"]))         # → 475
print(yol_maliyeti(["İzmir", "Manisa", "Uşak", "Kütahya", "Eskişehir"]))  # → 450
```

`zip(yol, yol[1:])` listeyi ardışık çiftlere böler: (İzmir, Balıkesir), (Balıkesir, Bursa), (Bursa, Eskişehir). Her çiftin uzunluğu toplanır.

BFS'nin bulduğu yol 475 km'dir. Manisa, Uşak ve Kütahya üzerinden giden yol bir kenar fazladır ama 450 km tutar, yani 25 km daha kısadır. BFS bu yolu bulamaz, çünkü yol uzunluklarına hiç bakmaz. Onun için her kenar "bir adım"dır.

| Yol | Kenar sayısı | Uzunluk |
| --- | --- | --- |
| İzmir, Balıkesir, Bursa, Eskişehir (BFS'nin bulduğu) | 3 | 475 km |
| İzmir, Manisa, Uşak, Kütahya, Eskişehir | 4 | 450 km |
| İzmir, Manisa, Uşak, Afyon, Eskişehir | 4 | 495 km |

::: warning BFS her zaman en kısa yolu bulmaz
BFS, **en az kenar içeren** yolu bulur. Bu, ancak her kenarın maliyeti aynıysa en ucuz yoldur: bir labirentte her adım bir kare, bir bulmacada her hamle bir hamle sayılıyorsa. Kenarların maliyetleri farklıysa (kilometre, süre, para) BFS'nin bulduğu yol daha pahalı olabilir. O durumda en ucuz yolu, maliyeti en düşük düğümü önce genişleten algoritmalar bulur: **tekdüze maliyetli arama** (**uniform-cost search**, Dijkstra algoritmasının arama hali) ve [A* araması](./a-star-search).
:::

::: tip Akılda tutun
BFS "en az adım" sorusunu cevaplar, "en az maliyet" sorusunu değil. Adımların maliyeti eşitse ikisi aynı şeydir.
:::

## Katmanları hesaplamak

BFS'yi yalnızca tek bir hedefi bulmak için değil, başlangıçtan **her düğüme** kaç adımda varıldığını hesaplamak için de kullanabilirsiniz. Hedef testini kaldırıp kuyruk boşalana kadar devam etmek yeter:

```python
def katmanlar(baslangic):
    uzaklik = {baslangic: 0}
    sinir = deque([baslangic])
    while sinir:
        dugum = sinir.popleft()
        for komsu in harita[dugum]:
            if komsu not in uzaklik:
                uzaklik[komsu] = uzaklik[dugum] + 1   # ebeveynin bir fazlası
                sinir.append(komsu)
    return uzaklik

print(katmanlar("İzmir"))
# → {'İzmir': 0, 'Manisa': 1, 'Balıkesir': 1, 'Uşak': 2, 'Bursa': 2, 'Denizli': 3, 'Kütahya': 3, 'Afyon': 3, 'Eskişehir': 3}
```

Bu kez sözlük, ebeveyn yerine uzaklığı tutar. Her yeni komşunun uzaklığı, onu bulan düğümün uzaklığının bir fazlasıdır. Çıktı, katmanlar şeklindeki ağacın sayısal karşılığıdır.

Bu kullanımın gündelik karşılıkları çoktur. Bir sosyal ağda "arkadaşımın arkadaşı" ikinci katmandır; "tanıyor olabileceğiniz kişiler" gibi öneriler bu katmana bakılarak yapılabilir. Bir web tarayıcı robotu (**web crawler**) bir sayfadan başlayıp bağlantıları katman katman izleyerek siteleri dolaşabilir. Bir bilgisayar ağında bir mesajın kaç aktarmayla her makineye ulaşacağı da aynı hesapla bulunur.

## Özellikler: tamlık, en iyilik, zaman ve bellek

Arama algoritmaları dört soruyla karşılaştırılır. Bu ölçütler [Arama algoritmaları](./search-algorithms) konusunda genel olarak anlatılır; burada BFS için cevaplayalım. Cevaplarda iki harf kullanılır:

- **b**, **dallanma faktörü** (**branching factor**): Bir düğümün ortalama kaç komşusu (çocuğu) olduğu.
- **d**, en sığ hedefin **derinliği**: Başlangıçtan en yakın hedefe kaç kenar olduğu.

| Soru | BFS'nin cevabı |
| --- | --- |
| **Tam** (**complete**) mı? Bir çözüm varsa mutlaka bulur mu? | Evet, b sonluysa. Her katman sonlu olduğu için arama er geç hedefin katmanına ulaşır. |
| **En iyi** (**optimal**) mi? Bulduğu çözüm en ucuz mu? | Yalnızca bütün kenarların maliyeti eşitse. Genel durumda en az kenarlı yolu bulur. |
| Zaman | O(b^d): üretilen düğüm sayısı derinlikle üstel büyür. |
| Bellek | O(b^d): son katmanın neredeyse tamamı aynı anda kuyrukta durur. |

"Üstel büyüme" sözü kağıt üzerinde masum görünür. Aşağıdaki şekil, her düğümün yalnızca üç çocuğu olduğu küçük bir ağacın nasıl hızla genişlediğini gösteriyor:

<AiBranchingGrowthDiagram />

Gerçek problemlerde b çoğu zaman 3'ten büyüktür. Her düğümün 10 çocuğu olduğunu, bilgisayarın saniyede bir milyon düğüm üretebildiğini ve her düğümün bellekte 1.000 bayt (1 KB) yer tuttuğunu varsayalım. Bu varsayımlarla, d derinliğine kadar olan bütün düğümler aşağıdaki kadar tutar:

| Derinlik d | Düğüm sayısı | Süre | Bellek |
| --- | --- | --- | --- |
| 2 | 111 | 0,1 milisaniye | 111 KB |
| 4 | 11.111 | 11 milisaniye | 11 MB |
| 6 | yaklaşık 1,1 milyon | 1,1 saniye | 1,1 GB |
| 8 | yaklaşık 111 milyon | yaklaşık 2 dakika | 111 GB |
| 10 | yaklaşık 11 milyar | yaklaşık 3 saat | 11 TB |
| 12 | yaklaşık 1,1 trilyon | yaklaşık 13 gün | 1,1 PB |

Tablo, 1 + 10 + 10² + ... + 10^d toplamından hesaplandı. İki şey göze çarpıyor. Birincisi, derinliği 2 artırmak işi 100 kat büyütür. İkincisi, darboğaz süreden önce bellektir: derinlik 8'de arama iki dakikada biter ama 111 GB belleğe ihtiyaç duyar. Çoğu bilgisayarda bu kadar bellek yoktur.

::: warning BFS'nin asıl sorunu bellektir
BFS, sınırdaki bütün düğümleri aynı anda bellekte tutmak zorundadır, çünkü hepsini sırayla genişletecektir. Derin bir çözüm arıyorsanız, algoritma süre bitmeden bellek bittiği için durabilir. Bellek dar olduğunda [Derinlik öncelikli arama](./depth-first-search) ve onun "yinelemeli derinleştirme" adlı sürümü çok daha az bellekle çalışır.
:::

Haritamız gibi açıkça yazılmış bir graf için karmaşıklık başka bir biçimde de söylenir: O(V + E). Burada V düğüm sayısı, E kenar sayısıdır. Ziyaret edilenler kümesi sayesinde her düğüm bir kez kuyruğa girer ve her kenara en fazla iki kez bakılır (iki yönlü yollarda her uçtan bir kez). Dokuz şehirli haritamızda bu birkaç düzine işlem eder. O(b^d) biçimi ise, durumların önceden listelenmediği ve arama sırasında üretildiği büyük problemler için kullanılır. Bunun örnekleri [Durum uzayı araması](./state-space-search) konusunda.

::: tip Akılda tutun
BFS tamdır ve eşit maliyetli adımlarda en iyidir; bedeli, sınırın derinlikle üstel büyümesi ve bu sınırın tamamen bellekte tutulmasıdır.
:::

## Nerelerde kullanılır?

BFS'nin uzun bir geçmişi vardır. Konrad Zuse, yöntemi 1945'te Plankalkül programlama dili üzerine yazdığı ve kabul edilmeyen doktora tezinde, bir grafın birbirine bağlı parçalarını bulmak için kullandı. Bu çalışma ancak 1972'de yayımlandı. Edward F. Moore yöntemi 1959'da bağımsız olarak yeniden buldu ve bir labirentten çıkan en kısa yolu bulmak için kullandı. C. Y. Lee de 1961'de yayımladığı çalışmada onu devre kartlarındaki kabloların yolunu belirlemeye (**wire routing**) uyguladı.

Bugün BFS'yi şu tür işlerde görürsünüz:

- **Labirent ve ızgara oyunları:** Her adımın aynı maliyette olduğu bir ızgarada BFS en kısa yolu bulur. Basit oyunlarda bir karakterin oyuncuya en kısa yoldan ulaşması böyle hesaplanabilir.
- **Bulmacalar:** Su testisi ya da nehir geçişi gibi bulmacalarda her hamle bir adım sayılır; BFS en az hamleli çözümü verir. Bu bulmacaların Python çözümleri [Durum uzayı araması](./state-space-search) konusunda.
- **Ağ analizi:** İki kişi arasındaki bağlantı sayısını bulmak, bir ağın birbirine bağlı parçalarını saymak, bir mesajın kaç aktarmada her yere varacağını hesaplamak.
- **Başka algoritmaların parçası olarak:** Bazı akış ve eşleme algoritmaları, her turda BFS ile en kısa artırma yolunu bulur.

## Sık yapılan hatalar

::: warning Ziyaret edilenler kümesini unutmak
Haritada döngü varsa (İzmir'den Manisa'ya, Manisa'dan İzmir'e), ziyaret edilenler kümesi olmayan bir BFS aynı şehirleri tekrar tekrar kuyruğa ekler. Hedefe giden bir yol varsa BFS onu yine de bulur, çünkü kuyruk sırayla işlenir. Ama kuyruk gereksiz kopyalarla dolar ve iş üstel olarak büyür. Hedefe giden yol yoksa arama hiç bitmez. Her düğümü bir kez işlemek için ziyaret edilenleri mutlaka tutun.
:::

::: warning İşareti düğüm çıkarılırken koymak
Bazı yazımlar bir düğümü kuyruğa eklerken değil, kuyruktan çıkarırken ziyaret edildi olarak işaretler. Bu da doğru yolu bulur, ama aynı düğüm, henüz çıkarılmadığı için birkaç kez kuyruğa girebilir. Küçük haritamızda bile fark görülür: işaret çıkarırken konduğunda kuyruğa 11 ekleme yapılır, eklerken konduğunda 8. Komşu sayısı yüksek graflarda bu fark çok büyür. BFS'de işareti eklerken koyun.
:::

::: warning BFS'yi maliyetli yollarda kullanmak
Navigasyon gibi kenarların farklı maliyetler taşıdığı problemlerde BFS yanlış araçtır. Bulduğu yol en az kavşaktan geçen yoldur, en kısa ya da en hızlı yol değil. Bu tür problemler için maliyeti hesaba katan [A* araması](./a-star-search)'nı kullanın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Genişlik öncelikli arama | breadth-first search (BFS) | Başlangıçtan katman katman yayılan, sınırı kuyrukla tutan arama. |
| Graf | graph | Düğümlerden ve onları birleştiren kenarlardan oluşan yapı. |
| Düğüm | node | Graftaki bir nokta: bir şehir, bir durum. |
| Kenar | edge | İki düğümü birleştiren bağlantı. |
| Komşu | neighbor | Bir düğüme tek kenarla bağlı düğüm. |
| Sınır | frontier | Bulunmuş ama henüz genişletilmemiş düğümlerin listesi. |
| Ziyaret edilenler | visited set | Daha önce görülmüş düğümlerin kümesi; tekrar işlemeyi önler. |
| Genişletmek | expand | Bir düğümün komşularını üretmek. |
| Kuyruk | queue | İlk giren ilk çıkar (FIFO) kuralıyla çalışan liste. |
| Ebeveyn | parent | Bir düğümü ilk bulan düğüm; yolu geri kurmak için saklanır. |
| Arama ağacı | search tree | Aramanın başlangıçtan itibaren ürettiği düğümlerin ağaç biçimi. |
| Dallanma faktörü | branching factor (b) | Bir düğümün ortalama çocuk sayısı. |
| Tamlık | completeness | Çözüm varsa algoritmanın onu mutlaka bulması. |
| En iyilik | optimality | Bulunan çözümün en düşük maliyetli olması. |
| Erken hedef testi | early goal test | Hedef testinin düğüm sınıra eklenirken yapılması. |

## Özet

::: tip Özet
- BFS, başlangıçtan katman katman yayılır: önce 1 adımda, sonra 2 adımda varılan düğümlere bakar.
- Sınır bir kuyruktur (FIFO). Python'da `collections.deque` ile `append` ve `popleft` kullanılır; `list.pop(0)` büyük aramalarda yavaştır.
- Bir düğüm kuyruğa girdiği anda ziyaret edildi olarak işaretlenir ve ebeveyni kaydedilir. Yol, hedeften ebeveynler izlenerek geri kurulur.
- BFS'de hedef testi düğüm kuyruğa eklenirken yapılabilir; bu, son katmanı boşuna üretmeyi önler.
- BFS en az kenarlı yolu bulur. Örnek haritada bu yol 475 km'dir; en kısa yol ise 450 km'dir. Maliyetler farklıysa A* gibi maliyeti hesaba katan algoritmalar gerekir.
- BFS tamdır; eşit maliyetli adımlarda en iyidir. Zaman ve bellek O(b^d)'dir ve asıl darboğaz bellektir.
:::

## Kaynaklar

- [Wikipedia: Breadth-first search](https://en.wikipedia.org/wiki/Breadth-first_search)
- [Python belgeleri: collections.deque](https://docs.python.org/3/library/collections.html#collections.deque)
- [Wikipedia: State space search](https://en.wikipedia.org/wiki/State_space_search)
- [Russell ve Norvig, Artificial Intelligence: A Modern Approach (kitabın sitesi)](https://aima.cs.berkeley.edu/)
