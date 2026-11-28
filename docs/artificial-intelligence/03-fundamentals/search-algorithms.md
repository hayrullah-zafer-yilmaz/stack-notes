---
title: Arama algoritmaları (Search Algorithms)
description: Bir problemi arama problemi olarak kurmak; durum, eylem, geçiş modeli, hedef ve yol maliyeti; arama ağacı ve sınır; kuyruk, yığın ve öncelik kuyruğuyla genel arama algoritması; ağaç ve graf araması; bilgisiz ve bilgili arama; tamlık, optimallik, zaman ve bellek ölçütleri; durum uzayı patlaması ve arama konularının haritası.
---

# Arama algoritmaları (Search Algorithms)

Bir harita uygulamasına evinizden okula giden yolu sorduğunuzda, uygulama sayısız olası rota arasından birini seçer. Bir satranç programı hamlesini, bir robot süpürge rotasını, bir bulmaca çözücü bir sonraki adımını aynı yolla bulur: olasılıkları sistemli biçimde dener. Bu sayfada bir problemi arama problemi olarak kurmayı, her arama algoritmasının paylaştığı ortak iskeleti ve algoritmaları birbirinden ayıran tek kararı göreceksiniz. Bu sayfa, sonraki arama konularının giriş kapısıdır.

::: info Bu konuda
- Arama nedir, hangi problemler arama ile çözülür?
- Temel kavramlar: durum, eylem, geçiş modeli, hedef, yol maliyeti, çözüm
- Bir problemi arama problemi olarak kurmak
- Arama ağacı, düğüm ve genişletme
- Sınır (**frontier**) ve genel arama algoritması
- Kuyruk, yığın ve öncelik kuyruğu: aynı iskelet, farklı algoritmalar
- Ağaç araması ve graf araması: ziyaret edilenleri hatırlamak
- Bilgisiz ve bilgili arama
- Algoritmaları değerlendirmek: tamlık, optimallik, zaman ve bellek
- Durum uzayı patlaması ve arama konularının haritası
:::

## Arama nedir?

Küçük bir mahallede yaşadığınızı düşünün. Evden çıkıp okula gitmek istiyorsunuz. Aradaki sokaklar fırının, parkın, çarşının ve kütüphanenin önünden geçiyor. Her sokağın yürüme süresi farklı. Hangi yoldan gitmelisiniz?

Bu soruyu cevaplamak için kafanızda bir şeyler denersiniz: "Önce fırına gideyim, oradan okula... Bu 13 dakika. Peki parka gidip kütüphaneden dolaşsam? O 8 dakika." Olası yolları sırayla düşünüp karşılaştırırsınız. İşte **arama** (**search**) budur: bir başlangıçtan bir hedefe giden eylem dizisini, olasılıkları sistemli biçimde dolaşarak bulmak.

Yapay zekada pek çok problem bu kalıba uyar:

| Problem | Başlangıç | Hedef | Eylemler |
| --- | --- | --- | --- |
| Yol bulma | Ev | Okul | Bir sokaktan komşu yere yürümek |
| 8'li kaydırmalı bulmaca | Karışık taşlar | Sıralı taşlar | Boşluğu yukarı, aşağı, sola, sağa kaydırmak |
| Rubik küpü | Karışık küp | Her yüzü tek renk | Bir yüzü çevirmek |
| Robot hareketi | Robotun şu anki yeri | Şarj istasyonu | İleri git, dön |
| Ders programı | Boş çizelge | Çakışmasız program | Bir dersi bir saate yerleştirmek |

Bu problemlerin hiçbirinde çözüm doğrudan bir formülle hesaplanmaz. Doğru eylem dizisini bulmak için olasılıkları dolaşmak gerekir. Arama algoritmaları bu dolaşmanın düzenli, tekrarsız ve mümkünse verimli yapılmasını sağlar.

::: tip Akılda tutun
Arama, bir başlangıçtan bir hedefe giden eylem dizisini olasılıkları sistemli biçimde dolaşarak bulmaktır.
:::

## Temel kavramlar

Bir arama algoritması, dünyanın kendisiyle değil, onun sade bir modeliyle çalışır. Bu model birkaç kavramdan oluşur. Hepsini mahalle örneği üzerinden tanıyalım:

<AiNeighborhoodMapDiagram />

**Durum** (**state**): Dünyanın, problem için önemli olan bir anlık halidir. Mahalle örneğinde durum "şu an hangi yerdeyim?" sorusunun cevabıdır: Ev, Fırın, Park, Çarşı, Kütüphane ya da Okul. Hava durumu, saat ya da cebinizdeki para bu problemde önemsizdir. Bu yüzden duruma dahil edilmez. Önemsiz ayrıntıları dışarıda bırakmaya **soyutlama** (**abstraction**) denir.

**Başlangıç durumu** (**initial state**): Aramanın başladığı durumdur. Burada Ev.

**Eylem** (**action**): Bir durumda yapılabilecek şeylerdir. Ev'deyken üç eylem vardır: Fırın'a git, Çarşı'ya git, Park'a git. Her durumun eylemleri farklı olabilir.

**Geçiş modeli** (**transition model**): Bir durumda bir eylem yapılınca hangi duruma varılacağını söyler. "Ev'de 'Park'a git' eylemi yapılırsa Park'a varılır." Mahalle örneğinde bu çok basittir ama 8'li bulmacada "boşluğu sola kaydır" eyleminin sonucunu hesaplamak için taşların yerini değiştirmek gerekir.

**Hedef durum** (**goal state**) ve **hedef testi** (**goal test**): Ulaşmak istediğiniz durum ya da durumlardır. Hedef testi, bir durumun hedef olup olmadığını söyleyen sorudur: "Okul'da mıyım?" Bazı problemlerde tek bir hedef yerine bir koşul vardır. Satrançta "rakibin şahı mat mı?" sorusu buna örnektir.

**Yol maliyeti** (**path cost**): Bir eylem dizisinin bedelidir. Mahalle örneğinde her sokağın yürüme süresi o adımın **adım maliyetidir** (**step cost**). Yolun maliyeti, adım maliyetlerinin toplamıdır. Ev → Park → Kütüphane → Okul yolunun maliyeti 2 + 3 + 3 = 8 dakikadır.

**Çözüm** (**solution**): Başlangıç durumundan bir hedef duruma götüren eylem dizisidir. Maliyeti en düşük çözüme **optimal çözüm** (**optimal solution**) denir. Mahallede Ev'den Okul'a giden birçok çözüm var ama optimal olanı 8 dakikalık yoldur.

Başlangıç durumundan eylemlerle ulaşılabilen bütün durumların oluşturduğu yapıya **durum uzayı** (**state space**) denir. Mahalle örneğinde durum uzayı altı yerden ve aralarındaki sokaklardan oluşur. Bu yapı bir **graftır** (**graph**): yerler **düğümler** (**nodes**), sokaklar **kenarlardır** (**edges**). Durum uzayının biçimsel tanımı ve büyük örnekleri [durum uzayı araması](./state-space-search) sayfasında ayrıntılı anlatılır.

::: tip Akılda tutun
Bir arama problemi beş parçayla tanımlanır: başlangıç durumu, eylemler, geçiş modeli, hedef testi ve yol maliyeti.
:::

## Bir problemi arama problemi olarak kurmak

Aynı beş parçayı farklı problemlerde nasıl doldurabileceğinize bakalım:

| Parça | Mahalle | 8'li bulmaca |
| --- | --- | --- |
| Durum | Bulunulan yer | Dokuz karenin her birinde hangi taşın olduğu |
| Başlangıç durumu | Ev | Verilen karışık dizilim |
| Eylemler | Komşu bir yere git | Boşluğu yukarı, aşağı, sola ya da sağa kaydır |
| Geçiş modeli | Seçilen komşuya varılır | Boşluk ile komşu taş yer değiştirir |
| Hedef testi | Okul'da mıyım? | Taşlar 1'den 8'e sıralı mı? |
| Yol maliyeti | Yürüme sürelerinin toplamı | Hamle sayısı (her hamle 1) |

8'li bulmacanın tanımında taşların rengi, tahtanın malzemesi ya da elinizin hareketi yoktur. Yalnızca taşların yerleri önemlidir. İyi bir soyutlama, problemin çözümünü etkileyen her şeyi tutar, geri kalanını atar. Çok ayrıntılı bir model aramayı gereksiz yere büyütür. Çok kaba bir model ise yanlış çözümler üretir.

::: warning Problemi kurmak, onu çözmek kadar önemlidir
Arama algoritmaları, verdiğiniz modeli çözer, gerçek dünyayı değil. Mahalle haritasında bir sokağı unutursanız algoritma oradan geçen kısa yolu asla bulamaz. Bir sokağın maliyetini yanlış yazarsanız "optimal" çözüm gerçekte optimal olmaz. Bir arama sonucuna güvenmeden önce modelin gerçeği doğru yansıttığından emin olun. Problemi tanımlamak, temsil etmek ve doğru tekniği seçmek [yapay zeka ile problem çözme](./problem-solving) sayfasında bütün olarak ele alınır.
:::

## Arama ağacı

Bir arama algoritması durum uzayını adım adım keşfeder. Bunu yaparken bir **arama ağacı** (**search tree**) kurar.

- Ağacın **kökü** (**root**), başlangıç durumudur.
- Bir düğümü **genişletmek** (**expand**), o durumda yapılabilecek bütün eylemleri denemek ve her biri için yeni bir **çocuk düğüm** (**child node**) oluşturmaktır.
- Her düğüm, kökten kendisine giden **bir yolu** temsil eder.

Ev'den başlayalım. Ev'i genişletince üç çocuk oluşur: Fırın, Çarşı, Park. Sonra Fırın'ı genişletiriz: çocukları Park ve Okul'dur. (Fırın'dan Ev'e de gidilebilir ama Ev'i zaten genişlettik, oraya geri dönmüyoruz.) İki genişletmeden sonra ağaç şöyle görünür:

<AiSearchTreeDiagram />

Bu ağaçta Park iki kez görünür: bir kez Ev → Park yolunun sonunda, bir kez Ev → Fırın → Park yolunun sonunda. Durum aynıdır, yollar farklıdır. Bu yüzden arama ağacındaki bir **düğüm** ile durum uzayındaki bir **durum** aynı şey değildir. Düğüm, bir duruma **nasıl** varıldığını da taşır: hangi yoldan geldiğini ve o yolun maliyetini.

::: warning Arama ağacı, durum uzayının kendisi değildir
Durum uzayı mahallenin haritasıdır: altı yer ve sekiz sokak. Arama ağacı ise bu haritada izlenebilecek yolların ağacıdır. Harita sonludur ama ağaç sonsuz olabilir: Ev → Park → Ev → Park → ... diye sonsuza kadar uzayan bir yol da ağaçta bir daldır. Aramanın tekrar eden durumları nasıl ele aldığı, bu yüzden çok önemlidir.
:::

## Sınır: keşfedilmeyi bekleyenler

Aramanın her anında düğümler üç gruptan birindedir:

1. **Genişletilmiş düğümler:** Çocukları üretilmiş, işi bitmiş düğümler. Yukarıdaki ağaçta Ev ve Fırın.
2. **Sınırdaki düğümler:** Üretilmiş ama henüz genişletilmemiş düğümler. Yukarıdaki ağaçta Çarşı, Park, Park ve Okul.
3. **Henüz üretilmemiş düğümler:** Algoritmanın varlığından bile haberi olmadığı düğümler.

İkinci gruba **sınır** (**frontier**) denir. Bazı kaynaklarda **açık liste** (**open list**) adı da kullanılır. Sınır, keşfedilmiş bölge ile keşfedilmemiş bölge arasındaki çizgidir. Arama ilerledikçe bu çizgi dışarı doğru genişler.

Her arama algoritması aynı iskeleti izler:

1. Sınıra yalnızca başlangıç düğümünü koy.
2. Sınır boşsa dur: çözüm yok.
3. Sınırdan **bir** düğüm çıkar.
4. Bu düğüm hedefse dur: çözüm, bu düğüme giden yoldur.
5. Değilse düğümü genişlet ve çocuklarını sınıra ekle.
6. 2. adıma dön.

Bu iskeletteki tek açık soru, 3. adımda **hangi** düğümün çıkarılacağıdır. Arama algoritmalarının hepsi bu soruya verdikleri cevapla birbirinden ayrılır.

::: tip Akılda tutun
Sınır, üretilmiş ama henüz genişletilmemiş düğümlerin kümesidir. Bir arama algoritmasını tanımlayan şey, sınırdan sıradaki düğümü nasıl seçtiğidir.
:::

## Aynı iskelet, üç farklı sınır

Sınırdan hangi düğümün çıkacağını, sınırı tutan veri yapısı belirler. Üç temel veri yapısı vardır:

<AiFrontierStrategiesDiagram />

| Veri yapısı | Kural | Sınırdan çıkan | Ortaya çıkan algoritma |
| --- | --- | --- | --- |
| **Kuyruk** (**queue**) | İlk giren ilk çıkar (**FIFO**) | En eski düğüm, yani köke en yakın olan | [Genişlik öncelikli arama](./breadth-first-search) (BFS) |
| **Yığın** (**stack**) | Son giren ilk çıkar (**LIFO**) | En yeni düğüm, yani en derindeki | [Derinlik öncelikli arama](./depth-first-search) (DFS) |
| **Öncelik kuyruğu** (**priority queue**) | En düşük puanlı çıkar | Puanı en iyi olan düğüm | Maliyet öncelikli arama, [A* araması](./a-star-search) |

Kuyruk, bir fırın kuyruğu gibidir: ilk gelen ilk hizmet alır. Yığın, üst üste konmuş tabaklar gibidir: en son konan tabak ilk alınır. Öncelik kuyruğu ise bir hastanenin acil servisi gibidir: geliş sırasına değil, aciliyete göre çağrılırsınız.

### Python ile genel arama

Önce mahalle haritasını Python'da yazalım. Her yer için, oradan gidilebilen komşu yerler ve yürüme süreleri bir sözlükte tutulur:

```python
yollar = {
    "Ev":        {"Fırın": 4, "Çarşı": 7, "Park": 2},
    "Fırın":     {"Ev": 4, "Park": 3, "Okul": 9},
    "Park":      {"Kütüphane": 3, "Fırın": 3, "Ev": 2},
    "Çarşı":     {"Ev": 7, "Okul": 2},
    "Kütüphane": {"Park": 3, "Okul": 3},
    "Okul":      {"Fırın": 9, "Çarşı": 2, "Kütüphane": 3},
}
```

`yollar["Ev"]`, Ev'den gidilebilecek yerleri verir: Fırın 4 dakika, Çarşı 7 dakika, Park 2 dakika. Bu sözlük hem eylemleri ("hangi komşuya gidebilirim?") hem geçiş modelini ("gidince neredeyim?") hem de adım maliyetlerini tutar.

Şimdi genel iskeleti yazalım. Sınırda düğüm olarak **yolların** kendisini tutuyoruz: her yol, kökten o düğüme kadar geçilen yerlerin listesidir. Python'un `collections.deque` yapısı iki uçtan da hızlı ekleme ve çıkarma yapar. `popleft()` en eski elemanı (kuyruk gibi), `pop()` en yeni elemanı (yığın gibi) çıkarır. Böylece tek bir parametreyle iki algoritmayı da çalıştırabiliriz:

```python
from collections import deque

def ara(baslangic, hedef, yollar, strateji):
    sinir = deque([[baslangic]])          # sınırda bekleyen yollar
    ziyaret_edilenler = set()             # genişletilmiş durumlar
    while sinir:
        if strateji == "kuyruk":
            yol = sinir.popleft()         # en eski yolu al (ilk giren ilk çıkar)
        else:
            yol = sinir.pop()             # en yeni yolu al (son giren ilk çıkar)
        durum = yol[-1]
        if durum == hedef:                # hedef testi
            return yol
        if durum in ziyaret_edilenler:
            continue                      # bu durumu zaten genişlettik
        ziyaret_edilenler.add(durum)
        for komsu in yollar[durum]:       # eylemler: komşu yerlere git
            if komsu not in ziyaret_edilenler:
                sinir.append(yol + [komsu])
        print("genişletildi:", durum, "| sınır:", [y[-1] for y in sinir])
    return None                           # sınır boşaldı: çözüm yok
```

Kod, yukarıdaki altı adımı satır satır izler. `while sinir:` sınır boş olmadığı sürece döner. Bir yol çıkarılır ve son yeri `yol[-1]` ile alınır. Hedefse yol döndürülür. Değilse yer genişletilir: her komşu için yolun sonuna o komşu eklenerek yeni bir yol oluşturulur ve sınıra konur. `print` satırı her genişletmeden sonra sınırdaki yolların son yerlerini gösterir.

`ziyaret_edilenler` kümesine birazdan döneceğiz. Önce kuyrukla çalıştıralım:

```python
print(ara("Ev", "Okul", yollar, "kuyruk"))
# → genişletildi: Ev | sınır: ['Fırın', 'Çarşı', 'Park']
# → genişletildi: Fırın | sınır: ['Çarşı', 'Park', 'Park', 'Okul']
# → genişletildi: Çarşı | sınır: ['Park', 'Park', 'Okul', 'Okul']
# → genişletildi: Park | sınır: ['Park', 'Okul', 'Okul', 'Kütüphane']
# → ['Ev', 'Fırın', 'Okul']
```

Adım adım ne olduğuna bakalım:

| Adım | Sınırdan çıkan yol | Ne oldu? | Sınır (yolların son yerleri) |
| --- | --- | --- | --- |
| 1 | Ev | Genişletildi | Fırın, Çarşı, Park |
| 2 | Ev → Fırın | Genişletildi (Ev zaten ziyaret edildi, eklenmedi) | Çarşı, Park, Park, Okul |
| 3 | Ev → Çarşı | Genişletildi | Park, Park, Okul, Okul |
| 4 | Ev → Park | Genişletildi | Park, Okul, Okul, Kütüphane |
| 5 | Ev → Fırın → Park | Park zaten genişletildi, atlandı | Okul, Okul, Kütüphane |
| 6 | Ev → Fırın → Okul | **Hedef!** | |

Kuyruk, düğümleri katman katman açtı. Önce Ev'e bir adım uzaklıktaki bütün yerleri, sonra iki adım uzaklıktakileri genişletti. Bulduğu yol, **en az adımlı** yoldur: iki adım. Ama maliyeti 4 + 9 = 13 dakikadır. En kısa süreli yol bu değildir.

Şimdi aynı fonksiyonu yığınla çalıştıralım:

```python
print(ara("Ev", "Okul", yollar, "yigin"))
# → genişletildi: Ev | sınır: ['Fırın', 'Çarşı', 'Park']
# → genişletildi: Park | sınır: ['Fırın', 'Çarşı', 'Kütüphane', 'Fırın']
# → genişletildi: Fırın | sınır: ['Fırın', 'Çarşı', 'Kütüphane', 'Okul']
# → ['Ev', 'Park', 'Fırın', 'Okul']
```

Yığın her seferinde en son eklenen yolu çıkardı. Ev'den sonra listenin sonundaki Park'a, oradan yine en son eklenen Fırın'a, oradan Okul'a daldı. Bir dalı sonuna kadar izledi. Bulduğu yolun maliyeti 2 + 3 + 9 = 14 dakikadır. Daha az düğüm genişletti ama daha kötü bir yol buldu.

Kodun tek bir satırı değişti, ama algoritma tamamen değişti. Bu iki algoritma [genişlik öncelikli arama](./breadth-first-search) ve [derinlik öncelikli arama](./depth-first-search) sayfalarında ayrıntılı incelenir.

::: info Hedef testi ne zaman yapılır?
Bu sayfadaki iskelet, hedef testini bir düğüm sınırdan **çıkarılırken** yapar. Bazı anlatımlar genişlik öncelikli aramada testi düğüm **üretilirken** yapar. Böylece hedef sınıra girdiği anda arama biter ve birkaç gereksiz genişletmeden kurtulunur. Bulunan yol aynıdır, yalnızca iş miktarı değişir. Maliyet öncelikli aramada ve A* aramasında ise test, düğüm çıkarılırken yapılmalıdır; yoksa daha ucuz bir yol gözden kaçabilir.
:::

::: tip Akılda tutun
Sınır kuyruksa arama katman katman yayılır, yığınsa tek bir dalda derine dalar. Gerisi aynıdır.
:::

## Ağaç araması ve graf araması

Koddaki `ziyaret_edilenler` kümesi, genişletilmiş durumları hatırlar. Bir durum ikinci kez sınırdan çıkarsa atlanır. Bu kümeyi kullanan aramaya **graf araması** (**graph search**) denir. Kullanmayan, her düğümü bağımsız bir yol gibi gören aramaya ise **ağaç araması** (**tree search**) denir.

Ağaç araması daha basittir ama tehlikelidir. Mahalle haritasında Ev ile Park arasında iki yönlü bir sokak var. Ziyaret edilenleri hatırlamayan bir yığın araması bu sokakta sonsuza kadar gidip gelebilir. Bunu görmek için güvenlik amacıyla bir adım sınırı koyalım:

```python
def agac_aramasi_dfs(baslangic, hedef, yollar, adim_siniri):
    sinir = [[baslangic]]                   # Python listesi yığın olarak kullanılır
    for adim in range(1, adim_siniri + 1):
        yol = sinir.pop()                   # en yeni yolu al
        if yol[-1] == hedef:
            return yol
        for komsu in yollar[yol[-1]]:
            sinir.append(yol + [komsu])     # ziyaret kontrolü yok
        if adim <= 4:
            print(adim, " → ".join(yol))    # ilk dört adımı göster
    return f"{adim_siniri} adımda hedef bulunamadı"

print(agac_aramasi_dfs("Ev", "Okul", yollar, 1000))
# → 1 Ev
# → 2 Ev → Park
# → 3 Ev → Park → Ev
# → 4 Ev → Park → Ev → Park
# → 1000 adımda hedef bulunamadı
```

Ev'in son komşusu Park, Park'ın son komşusu Ev'dir. Yığın her seferinde en son eklenen komşuyu seçtiği için arama Ev ile Park arasında gidip gelir. Bin adım boyunca yol uzar ama hiçbir yere varmaz. Adım sınırı olmasaydı program hiç durmazdı.

::: warning Ziyaret edilenleri hatırlamayan arama döngüye girebilir
Durum uzayında bir döngü varsa (A'dan B'ye, B'den A'ya gidilebiliyorsa), ağaç araması aynı durumları tekrar tekrar üretir. Derinlik öncelikli ağaç araması bu yüzden sonsuz bir döngüye girebilir. Genişlik öncelikli ağaç araması sonunda bir çözüm bulur ama aynı durumları defalarca genişleterek çok fazla iş yapar. Gerçek problemlerin çoğunda ziyaret edilenler kümesiyle çalışan graf araması kullanılır.
:::

Graf aramasının bedeli bellektir: ziyaret edilen her durumu saklamak gerekir. Durum uzayı çok büyükse bu küme de çok büyür. Bu yüzden bazı algoritmalar yalnızca o anki yol üzerindeki durumları kontrol eder. Bu, belleği az kullanır ama bütün tekrarları yakalamaz.

::: tip Akılda tutun
Graf araması ziyaret edilen durumları hatırlar ve döngülere düşmez. Ağaç araması hatırlamaz; daha az bellek kullanır ama aynı durumları tekrar tekrar üretebilir.
:::

## Bilgisiz ve bilgili arama

Kuyruk ve yığınla yapılan aramalar, hedefin nerede olduğu hakkında hiçbir şey bilmez. Sınırdaki düğümleri yalnızca ne zaman eklendiklerine göre sıralar. Bu tür aramalara **bilgisiz arama** (**uninformed search**) ya da **kör arama** (**blind search**) denir.

**Bilgili arama** (**informed search**) ise hedefe ne kadar uzak olunduğuna dair bir tahmin kullanır. Bu tahmini yapan fonksiyona **sezgisel fonksiyon** (**heuristic**) denir ve genellikle `h(n)` ile gösterilir. Örneğin harita üzerinde bir yerden okula kuş uçuşu uzaklık, gerçek yürüme süresi hakkında iyi bir ipucudur. Sezgisel fonksiyon, aramayı hedefe doğru yönlendirir ve gereksiz yönlere sapmayı azaltır.

| | Bilgisiz arama | Bilgili arama |
| --- | --- | --- |
| Neyi bilir? | Yalnızca problemin tanımını | Problemin tanımı + hedefe uzaklık tahmini |
| Sınırı neye göre sıralar? | Ekleme sırasına ya da şimdiye kadarki maliyete | Tahmini toplam maliyete ya da hedefe yakınlığa |
| Örnekler | Genişlik öncelikli, derinlik öncelikli, maliyet öncelikli, derinlik sınırlı, yinelemeli derinleştirme | Açgözlü en iyi öncelikli, A* |
| Ayrıntılar | [BFS](./breadth-first-search), [DFS](./depth-first-search) | [A* araması](./a-star-search), [sezgisel arama](./heuristic-search) |

### Maliyet öncelikli arama: öncelik kuyruğunun ilk örneği

Genişlik öncelikli arama en az adımlı yolu bulur. Ama mahallede asıl istediğimiz en kısa süreli yoldur. Bunun için sınırı bir öncelik kuyruğu yaparız ve her zaman **şimdiye kadarki maliyeti en düşük** yolu çıkarırız. Bu algoritmaya **maliyet öncelikli arama** (**uniform-cost search**, UCS) denir. Hala bilgisiz bir aramadır, çünkü hedefe ne kadar kaldığını tahmin etmez; yalnızca geçilen yolun maliyetine bakar.

Python'un `heapq` modülü, sıradan bir listeyi öncelik kuyruğu gibi kullanmanızı sağlar. `heappush` bir eleman ekler, `heappop` en küçük elemanı çıkarır. Sınıra `(maliyet, yol)` çiftleri koyarız. Python çiftleri önce ilk elemanlarına göre karşılaştırdığı için en ucuz yol önce çıkar:

```python
import heapq

def ucuz_ara(baslangic, hedef, yollar):
    sinir = [(0, [baslangic])]                # (maliyet, yol) çiftleri
    ziyaret_edilenler = set()
    while sinir:
        maliyet, yol = heapq.heappop(sinir)   # en ucuz yolu al
        durum = yol[-1]
        if durum == hedef:
            return maliyet, yol
        if durum in ziyaret_edilenler:
            continue
        ziyaret_edilenler.add(durum)
        for komsu, adim in yollar[durum].items():
            if komsu not in ziyaret_edilenler:
                heapq.heappush(sinir, (maliyet + adim, yol + [komsu]))
    return None

print(ucuz_ara("Ev", "Okul", yollar))   # → (8, ['Ev', 'Park', 'Kütüphane', 'Okul'])
```

İskelet yine aynıdır. Değişen tek şey sınırın türüdür. Bu kez sonuç 8 dakikalık optimal yoldur. Üç algoritmanın bulduğu yolları karşılaştıralım:

| Algoritma | Sınır | Bulduğu yol | Adım | Maliyet |
| --- | --- | --- | --- | --- |
| Genişlik öncelikli | Kuyruk | Ev → Fırın → Okul | 2 | 13 |
| Derinlik öncelikli | Yığın | Ev → Park → Fırın → Okul | 3 | 14 |
| Maliyet öncelikli | Öncelik kuyruğu (geçilen maliyet) | Ev → Park → Kütüphane → Okul | 3 | **8** |

[A* araması](./a-star-search), maliyet öncelikli aramaya bir sezgisel fonksiyon ekler. Sınırı `f(n) = g(n) + h(n)` değerine göre sıralar: `g(n)` şimdiye kadarki maliyet, `h(n)` hedefe kalan tahmini maliyettir. İyi bir tahminle aynı optimal yolu çok daha az düğüm genişleterek bulur.

::: tip Akılda tutun
Bilgisiz arama yalnızca problemin tanımını kullanır. Bilgili arama, hedefe uzaklığı tahmin eden bir sezgisel fonksiyonla aramayı yönlendirir.
:::

## Algoritmaları değerlendirmek

Bir arama algoritmasını dört soruyla değerlendirirsiniz:

| Ölçüt | Soru |
| --- | --- |
| **Tamlık** (**completeness**) | Bir çözüm varsa algoritma onu mutlaka bulur mu? |
| **Optimallik** (**optimality**) | Bulduğu çözüm maliyeti en düşük çözüm mü? |
| **Zaman karmaşıklığı** (**time complexity**) | Çözümü bulmak için kaç düğüm üretir ya da genişletir? |
| **Bellek karmaşıklığı** (**space complexity**) | Aynı anda bellekte kaç düğüm tutması gerekir? |

Zaman ve bellek, problemin boyutuna bağlıdır. Bunu ölçmek için üç sayı kullanılır:

- **b**, **dallanma katsayısı** (**branching factor**): Bir düğümün ortalama çocuk sayısı. 8'li bulmacada boşluğun yerine göre 2, 3 ya da 4'tür.
- **d**, en sığ çözümün **derinliği** (**depth**): Köke en yakın hedefe kaç adım olduğu.
- **m**, arama ağacındaki en uzun yolun uzunluğu. Döngülü uzaylarda sonsuz olabilir.

Bu sayılarla temel algoritmaların özellikleri şöyle özetlenebilir. Tablodaki sonuçlar, sonlu dallanma katsayısı ve pozitif adım maliyetleri varsayımıyla geçerlidir:

| Algoritma | Tam mı? | Optimal mi? | Zaman | Bellek |
| --- | --- | --- | --- | --- |
| Genişlik öncelikli | Evet | Yalnızca bütün adım maliyetleri eşitse | `bᵈ` mertebesinde | `bᵈ` mertebesinde |
| Derinlik öncelikli | Sonlu uzayda graf aramasıyla evet; sonsuz uzayda ya da ziyaret kontrolü olmadan hayır | Hayır | `bᵐ` mertebesinde | `b × m` mertebesinde |
| Maliyet öncelikli | Evet | Evet | Optimal çözüm maliyetine bağlı, üstel | Zamanla aynı |
| A* | Evet | Sezgisel fonksiyon kabul edilebilirse evet | En kötü durumda üstel, iyi sezgiselle çok daha az | Üretilen düğümlerin hepsi |

"Mertebesinde" demek, sayının kabaca o ifade kadar büyüdüğü anlamına gelir. Derinlik öncelikli aramanın belleği bu yüzden çok küçüktür: yalnızca o anki yolu ve yol üzerindeki kardeş düğümleri tutar. Genişlik öncelikli arama ise bir katmanın tamamını bellekte tutmak zorundadır.

[Sezgisel fonksiyon](./heuristic-search) için kullanılan **kabul edilebilir** (**admissible**) sözcüğü, tahminin gerçek maliyeti hiçbir zaman aşmaması demektir. Bunun neden optimalliği garanti ettiği [A* araması](./a-star-search) sayfasında anlatılır.

### Üstel büyüme ne kadar hızlıdır?

`bᵈ` ifadesinin ne anlama geldiğini sayılarla görelim. Dallanma katsayısı 10 olsun. Bilgisayarınız saniyede bir milyon düğüm üretsin ve her düğüm bellekte 1000 bayt (1 KB) yer kaplasın:

| Derinlik `d` | Düğüm sayısı (`10ᵈ`) | Süre | Bellek |
| --- | --- | --- | --- |
| 2 | 100 | 0,0001 saniye | 100 KB |
| 4 | 10.000 | 0,01 saniye | 10 MB |
| 6 | 1.000.000 | 1 saniye | 1 GB |
| 8 | 100.000.000 | 100 saniye | 100 GB |
| 10 | 10.000.000.000 | Yaklaşık 2,8 saat | 10 TB |
| 12 | 1.000.000.000.000 | Yaklaşık 11,6 gün | 1 PB |

Derinlik her iki adım arttığında iş yüz kat artar. Bellek, zamandan daha önce tükenir: 10 derinliğindeki bir arama birkaç saatte biter ama 10 terabayt bellek ister. Genişlik öncelikli aramanın asıl sorunu budur.

::: warning Daha hızlı bilgisayar üstel büyümeyi yenemez
Bilgisayarınız 100 kat hızlansa, aynı sürede yalnızca iki adım daha derine inebilirsiniz. Üstel büyüme karşısında donanım iyileştirmeleri çok az kazandırır. Büyük problemlerde kazanç, daha akıllı algoritmalardan gelir: iyi bir sezgisel fonksiyon, tekrar eden durumları ayıklamak ve problemi daha iyi soyutlamak.
:::

::: tip Akılda tutun
Algoritmalar tamlık, optimallik, zaman ve bellek ile değerlendirilir. Bilgisiz aramada zaman ve bellek, derinlikle üstel olarak büyür.
:::

## Durum uzayı patlaması

Mahalle örneğinde yalnızca altı durum vardı. Gerçek problemlerde durum sayısı hayal edilemeyecek kadar büyüyebilir:

| Problem | Ulaşılabilir durum sayısı |
| --- | --- |
| Mahalle haritası | 6 |
| 8'li kaydırmalı bulmaca (3 × 3) | 181.440 (`9! / 2`) |
| 15'li kaydırmalı bulmaca (4 × 4) | 10.461.394.944.000 (`16! / 2`), yaklaşık 10 trilyon |
| Rubik küpü (3 × 3 × 3) | 43.252.003.274.489.856.000, yaklaşık 43 kentilyon |

Kaydırmalı bulmacalarda taşların bütün dizilimlerinin yalnızca yarısına kaydırarak ulaşılabilir; formüllerdeki `/ 2` bundandır. Rubik küpünde bu kadar çok durum olmasına rağmen, 2010'da bilgisayar desteğiyle yapılan bir çalışma her dizilimin en fazla 20 hamlede çözülebildiğini kanıtladı. Durum sayısı çok büyük, ama çözümler kısa olabilir. Arama algoritmalarının işi, bu devasa uzayda kısa çözümü bütün uzayı dolaşmadan bulmaktır.

Bu büyümeye **durum uzayı patlaması** (**state-space explosion**) ya da **kombinatoryal patlama** (**combinatorial explosion**) denir. [Mantıksal akıl yürütmedeki](./logical-reasoning) doğruluk tablolarının `2ⁿ` büyümesi de aynı olgunun başka bir yüzüdür. Durum uzayının biçimsel tanımı ve patlamayla başa çıkma yolları [durum uzayı araması](./state-space-search) sayfasındadır.

::: tip Akılda tutun
Durum sayısı problem büyüdükçe patlar. Arama algoritmalarının değeri, bu uzayın küçük bir kısmını dolaşarak çözümü bulabilmelerindedir.
:::

## Yapay zekada arama nerede kullanılır?

- **Yol bulma ve navigasyon:** Harita uygulamaları, oyunlardaki karakterlerin hareketi ve depo robotları en kısa ya da en ucuz yolu arar. A* araması, 1968'de Stanford Araştırma Enstitüsü'nde Peter Hart, Nils Nilsson ve Bertram Raphael tarafından, kendi hareketlerini planlayabilen Shakey adlı mobil robot projesi kapsamında yayımlandı.
- **Oyunlar:** Satranç programları, olası hamle dizilerinin ağacında arama yapar. İki oyunculu oyunlardaki arama, rakibin de en iyi hamleyi yapacağını varsayar. Bu fikre [karar verme](./decision-making) sayfasında kısaca değinilir.
- **Planlama:** Bir robotun ya da bir lojistik sisteminin hedefe ulaşmak için hangi eylemleri hangi sırayla yapacağı bir arama problemidir. [Planlama sistemleri](./planning-systems) bu konuyu ele alır.
- **Kısıt sağlama:** Ders programı, sudoku ve harita boyama gibi problemlerde bütün koşulları sağlayan bir atama aranır. [Kısıt sağlama](./constraint-satisfaction) sayfasında anlatılır.
- **Akıl yürütme:** Bir teoremin kanıtını bulmak, olası çıkarım adımları arasında arama yapmaktır. [Tümdengelimli akıl yürütme](./deductive-reasoning) sayfasındaki teorem ispatlayıcılar bunu yapar.
- **Ajanlar:** [Hedef tabanlı ajanlar](./goal-based-agents), hedeflerine ulaşacak eylem dizisini bulmak için arama kullanır.

## Arama konularının haritası

Bu sayfa, Bölüm 3'teki arama ve planlama grubunun girişidir. Grubun öteki konuları, burada tanıttığımız iskeletin farklı yönlerini ayrıntılı ele alır:

<AiSearchFamilyDiagram />

| Konu | Ne anlatır? |
| --- | --- |
| [3.23 Genişlik öncelikli arama](./breadth-first-search) | Kuyrukla katman katman arama; en az adımlı yol |
| [3.24 Derinlik öncelikli arama](./depth-first-search) | Yığınla derine dalma; az bellek, döngü tehlikesi |
| [3.25 A* araması](./a-star-search) | `f = g + h`, kabul edilebilirlik ve optimallik, adım adım iz |
| [3.26 Sezgisel arama](./heuristic-search) | Sezgisel fonksiyon tasarlamak, açgözlü arama, tepe tırmanma |
| [3.27 Kısıt sağlama](./constraint-satisfaction) | Değişkenler, alanlar ve kısıtlar; geri izleme |
| [3.28 Planlama sistemleri](./planning-systems) | Eylemleri sıraya koyarak hedefe ulaşmak |
| [3.29 Karar verme](./decision-making) | Belirsizlik altında karar, beklenen fayda, minimax |
| [3.30 Durum uzayı araması](./state-space-search) | Durum uzayının biçimsel tanımı, örnek problemler, durum uzayı patlaması |

Önerilen okuma sırası, önce durum uzayını ([3.30](./state-space-search)) biçimsel olarak tanımak, sonra bilgisiz aramalarla ([3.23](./breadth-first-search), [3.24](./depth-first-search)) iskeletin iki uç halini görmek, ardından bilgili aramalara ([3.25](./a-star-search), [3.26](./heuristic-search)) geçmektir.

::: tip Akılda tutun
Bütün arama algoritmaları aynı iskeleti paylaşır: sınırdan bir düğüm çıkar, hedef mi diye bak, değilse genişlet. Farklı olan, sınırdan hangi düğümün çıktığıdır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Arama | Search | Başlangıçtan hedefe giden eylem dizisini olasılıkları dolaşarak bulma. |
| Durum | State | Dünyanın problem için önemli olan anlık hali. |
| Soyutlama | Abstraction | Probleme etkisi olmayan ayrıntıları modelden çıkarma. |
| Başlangıç durumu | Initial state | Aramanın başladığı durum. |
| Eylem | Action | Bir durumda yapılabilecek hareket. |
| Geçiş modeli | Transition model | Bir durumda bir eylemin hangi duruma götürdüğünü söyleyen tanım. |
| Hedef durum, hedef testi | Goal state, goal test | Ulaşılmak istenen durum ve bir durumun hedef olup olmadığını söyleyen sınama. |
| Adım maliyeti, yol maliyeti | Step cost, path cost | Bir eylemin bedeli ve bir yoldaki bedellerin toplamı. |
| Çözüm, optimal çözüm | Solution, optimal solution | Hedefe götüren eylem dizisi ve maliyeti en düşük olanı. |
| Durum uzayı | State space | Başlangıçtan ulaşılabilen bütün durumlar ve aralarındaki geçişler. |
| Graf, düğüm, kenar | Graph, node, edge | Düğümlerden ve onları bağlayan kenarlardan oluşan yapı. |
| Arama ağacı | Search tree | Kökü başlangıç durumu olan, her düğümü bir yolu temsil eden ağaç. |
| Genişletme | Expansion | Bir düğümün bütün çocuklarını üretme. |
| Sınır | Frontier | Üretilmiş ama henüz genişletilmemiş düğümler. |
| Ziyaret edilenler | Explored / visited set | Genişletilmiş durumların kümesi. |
| Kuyruk, yığın, öncelik kuyruğu | Queue, stack, priority queue | FIFO, LIFO ve en düşük puanlıyı önce veren veri yapıları. |
| Ağaç araması, graf araması | Tree search, graph search | Tekrar eden durumları hatırlamayan ve hatırlayan arama. |
| Bilgisiz arama | Uninformed search | Hedefe uzaklık tahmini kullanmayan arama. |
| Bilgili arama | Informed search | Sezgisel fonksiyonla yönlendirilen arama. |
| Sezgisel fonksiyon | Heuristic | Bir düğümden hedefe kalan maliyetin tahmini, `h(n)`. |
| Maliyet öncelikli arama | Uniform-cost search | Sınırdan her zaman en ucuz yolu çıkaran arama. |
| Tamlık, optimallik | Completeness, optimality | Çözümü mutlaka bulma ve en ucuz çözümü bulma. |
| Dallanma katsayısı | Branching factor | Bir düğümün ortalama çocuk sayısı, `b`. |
| Durum uzayı patlaması | State-space explosion | Durum sayısının problem büyüklüğüyle üstel artması. |

## Özet

::: tip Özet
- Arama, başlangıçtan hedefe giden eylem dizisini olasılıkları sistemli biçimde dolaşarak bulmaktır.
- Bir arama problemi beş parçayla tanımlanır: başlangıç durumu, eylemler, geçiş modeli, hedef testi ve yol maliyeti. İyi bir soyutlama gereksiz ayrıntıyı atar.
- Arama ağacının her düğümü bir yolu temsil eder. Aynı durum ağaçta birden çok kez görünebilir.
- Sınır, üretilmiş ama genişletilmemiş düğümlerdir. Algoritmayı belirleyen, sınırdan hangi düğümün çıktığıdır.
- Kuyruk genişlik öncelikli, yığın derinlik öncelikli, öncelik kuyruğu maliyet öncelikli aramayı ve A* aramasını verir.
- Graf araması ziyaret edilenleri hatırlar ve döngülerden korunur. Ağaç araması döngüye girebilir.
- Bilgisiz arama yalnızca problemi bilir. Bilgili arama bir sezgisel fonksiyonla hedefe yönelir.
- Algoritmalar tamlık, optimallik, zaman ve bellekle değerlendirilir. Bilgisiz aramada maliyet derinlikle üstel büyür.
- Durum sayısı patlar: 8'li bulmacada 181.440, Rubik küpünde yaklaşık 43 kentilyon durum vardır.
:::

## Kaynaklar

- [Russell ve Norvig: Artificial Intelligence: A Modern Approach (kitap sitesi)](https://aima.cs.berkeley.edu/)
- [Wikipedia: State space search](https://en.wikipedia.org/wiki/State_space_search)
- [Wikipedia: A* search algorithm](https://en.wikipedia.org/wiki/A*_search_algorithm)
- [Wikipedia: Rubik's Cube](https://en.wikipedia.org/wiki/Rubik%27s_Cube)
- [Python belgeleri: collections.deque](https://docs.python.org/3/library/collections.html#collections.deque)
- [Python belgeleri: heapq](https://docs.python.org/3/library/heapq.html)
