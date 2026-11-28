---
title: Durum uzayı araması (State Space Search)
description: Bir problemi durum uzayı olarak tanımlamak, durumlar, başlangıç durumu, eylemler, geçiş modeli, hedef testi ve yol maliyeti, soyutlama, su testisi, nehir geçişi ve 8 bulmacası örneklerinin Python ile çözümü, durum uzayı ile arama ağacı farkı, durum uzayı patlaması ve iyi bir durum gösterimi tasarlamak.
---

# Durum uzayı araması (State Space Search)

Durum uzayı araması (**state space search**), bir problemi "dünyanın olası halleri ve bu haller arasındaki geçişler" olarak tanımlayıp çözümü bu haller arasında bir yol olarak aramaktır. Şehir haritasında yol bulmak, bir bulmacayı çözmek ya da bir robotun hareketlerini planlamak aynı kalıba oturur. Bu sayfada bir problemin durum uzayı olarak nasıl yazıldığını, üç klasik bulmacayı Python ile nasıl çözdüğümüzü ve durum sayısının neden çoğu zaman akıl almaz büyüklüklere ulaştığını göreceksiniz.

::: info Bu konuda
- Bir problemi aramaya çevirmek: neden ve nasıl?
- Durum uzayının parçaları: durumlar, başlangıç durumu, eylemler, geçiş modeli, hedef testi, yol maliyeti
- Soyutlama: duruma neyi koymalı, neyi dışarıda bırakmalı?
- Örnekler: su testisi, nehir geçişi (kurt, keçi, lahana) ve 8 bulmacası
- Durum uzayı ile arama ağacı arasındaki fark
- Durum uzayı patlaması: 8 bulmacasından satranca
- İyi bir durum gösterimi tasarlamak ve sık yapılan hatalar
:::

## Bir problemi aramaya çevirmek

[Genişlik öncelikli arama](./breadth-first-search), [Derinlik öncelikli arama](./depth-first-search) ve [A* araması](./a-star-search) sayfalarında hep aynı soruyu sorduk: bir graf üzerinde başlangıçtan hedefe nasıl gidilir? O sayfalarda graf hazırdı: şehirler ve yollar bir sözlükte yazılıydı.

Gerçek problemlerin çoğunda böyle hazır bir harita yoktur. "Üç ve beş litrelik iki testiyle tam dört litre su nasıl ölçülür?" sorusunda ne şehir vardır ne yol. Arama algoritmalarını bu tür sorulara uygulamak için önce soruyu bir grafa çevirmek gerekir. Bu çeviriye **problemin formülasyonu** (**problem formulation**) denir.

Fikir şudur: dünyanın her olası hali bir **düğüm**, bir halden diğerine geçiren her eylem bir **kenar** olur. Bu grafa **durum uzayı** (**state space**) denir. Problemi çözmek, durum uzayında başlangıç halinden bir hedef haline giden bir yol bulmaktır. Yolun kendisi, sırayla uygulanacak eylemlerin listesidir: bir **plan**.

Bu bakış açısı yapay zekanın en eski ve en verimli fikirlerinden biridir. Aynı arama algoritması, problemi doğru formüle ettiğiniz sürece haritalarda, bulmacalarda, oyunlarda ve robot planlamasında çalışır. Bir problemi tanımlamaktan çözüm yöntemini seçmeye kadar giden genel yöntem [Yapay zeka ile problem çözme](./problem-solving) konusunda anlatılır.

::: tip Akılda tutun
Durum uzayı, problemin bütün olası hallerini düğüm, eylemleri kenar olarak gören bir graftır. Çözüm, bu grafta başlangıçtan hedefe giden bir yoldur.
:::

## Durum uzayının parçaları

Bir problemi durum uzayı olarak tanımlamak için beş şeyi açıkça yazmanız gerekir. Örnek olarak önceki sayfalardaki şehir haritasını kullanalım: İzmir'den Eskişehir'e gitmek.

| Parça | Ne anlatır? | Haritadaki karşılığı |
| --- | --- | --- |
| **Durumlar** (**states**) | Dünyanın olası halleri | Bulunabileceğiniz şehirler |
| **Başlangıç durumu** (**initial state**) | Aramanın başladığı hal | İzmir |
| **Eylemler** (**actions**) | Bir durumda yapılabilecek şeyler | Bulunduğunuz şehirden komşu bir şehre gitmek |
| **Geçiş modeli** (**transition model**) | Bir eylemin hangi duruma götürdüğü | "Uşak'ta Kütahya'ya git" eylemi Kütahya durumuna götürür |
| **Hedef testi** (**goal test**) | Bir durumun hedef olup olmadığı | Şehir Eskişehir mi? |
| **Eylem maliyeti** (**action cost**) | Bir eylemin bedeli | Yolun uzunluğu (km) |

Bir yolun **yol maliyeti** (**path cost**), üzerindeki eylemlerin maliyetlerinin toplamıdır. **En iyi çözüm** (**optimal solution**), yol maliyeti en düşük çözümdür.

Bu parçalar biçimsel olarak da yazılır. Wikipedia'daki "State space search" maddesi, durum uzayını şu beşliyle tanımlar:

```text
⟨S, A, Action(s), Result(s, a), Cost(s, a)⟩
```

- **S**: bütün olası durumların kümesi.
- **A**: bütün olası eylemlerin kümesi.
- **Action(s)**: s durumunda yapılabilecek eylemler. Her eylem her durumda yapılamaz; örneğin boş bir testiyi boşaltamazsınız.
- **Result(s, a)**: s durumunda a eylemi yapılınca varılan durum. Geçiş modeli budur.
- **Cost(s, a)**: s durumunda a eylemini yapmanın maliyeti. Çoğu zaman sabittir (her hamle 1), ama her zaman değil (yol uzunlukları).

Başlangıç durumu ve hedef testi de bu beşliye eklenince problem tamamen tanımlanmış olur. Python'da bu parçaların her biri genellikle küçük bir fonksiyon ya da değişken olur. Aşağıdaki örneklerde bunu göreceksiniz.

Bir önemli ayrıntı: durum uzayı çoğu zaman bellekte **açıkça yazılmaz**. Şehir haritasında bütün düğümleri bir sözlüğe yazabildik, çünkü yalnızca dokuz şehir vardı. 8 bulmacasında 181.440 durum var; Rubik küpünde 43 kentilyondan fazla. Bunları listelemek mümkün değildir. Onun yerine, bir durumun **komşularını üreten bir fonksiyon** yazılır. Arama, durum uzayını yalnızca ihtiyaç duyduğu kadar, adım adım üretir. Bu tür bir grafa **örtük graf** (**implicit graph**) denir.

::: tip Akılda tutun
Bir problemi aramaya hazırlamak için beş şeyi yazın: durumların neye benzediğini, başlangıç durumunu, her durumda hangi eylemlerin yapılabileceğini, her eylemin nereye götürdüğünü ve hedefin nasıl tanınacağını. Maliyet de varsa altıncısı odur.
:::

## Soyutlama: duruma ne girmeli?

Gerçek bir İzmir – Eskişehir yolculuğunda sayısız ayrıntı vardır: hava durumu, radyoda çalan şarkı, benzin miktarı, trafikteki diğer araçlar, yol kenarındaki manzara. Haritamızdaki durum ise yalnızca "hangi şehirdeyim?" sorusunun cevabıydı. Geri kalan her şeyi dışarıda bıraktık.

Problemin çözümüyle ilgisi olmayan ayrıntıları atıp yalnızca gerekenleri tutmaya **soyutlama** (**abstraction**) denir. İyi bir soyutlama iki şeyi dengeler:

- **Yeterince ayrıntılı olmalı:** Soyut durumda bulunan çözüm, gerçek dünyada uygulanabilmelidir. "İzmir'den Manisa'ya git" eylemi gerçekte yapılabilir bir şeydir.
- **Yeterince sade olmalı:** Gereksiz her ayrıntı, durum sayısını katlar. Benzin miktarını 1 litre hassasiyetle durumun içine koysaydınız, her şehir 50 farklı durum olurdu ve durum uzayı 50 kat büyürdü.

Hangi ayrıntının gerekli olduğu soruya bağlıdır. Benzin bitmeden varmak sorunun bir parçasıysa, benzin miktarı durumun içine girmelidir. Değilse, dışarıda kalmalıdır.

::: tip Akılda tutun
Durum, problemi çözmek için bilmeniz gereken her şeyi, ama yalnızca onu içermelidir. Her fazladan ayrıntı durum uzayını katlar.
:::

## Örnek 1: su testisi

Bir çeşmenin başındasınız. Elinizde 3 litrelik ve 5 litrelik iki testi var; üzerlerinde ara ölçü çizgisi yok. Tam 4 litre su ölçmeniz gerekiyor. Bu bulmacanın bir çeşidi 1995 yapımı "Die Hard with a Vengeance" filminin bir sahnesinde geçer.

Problemi beş parçaya çevirelim:

- **Durum:** İki sayıdan oluşan bir çift: `(a, b)`. a, 3 litrelik testideki; b, 5 litrelik testideki su miktarıdır. Testilerin nerede durduğu, rengi, suyun sıcaklığı durumun parçası değildir.
- **Başlangıç durumu:** `(0, 0)`: iki testi de boş.
- **Eylemler:** Bir testiyi çeşmeden doldurmak, bir testiyi yere boşaltmak, bir testiden diğerine, ya ilki boşalana ya da ikincisi dolana kadar dökmek. Toplam altı eylem.
- **Geçiş modeli:** Her eylemin yeni `(a, b)` çiftini nasıl ürettiği. Örneğin "5'liden 3'lüye dök" eyleminde dökülen miktar, 5'likteki su ile 3'lükteki boş yerin küçüğüdür.
- **Hedef testi:** 5 litrelik testide tam 4 litre var mı? (Hedefi bu şekilde seçtik; "testilerden birinde 4 litre" de seçilebilirdi.)
- **Maliyet:** Her eylem 1. En az eylemli çözümü arıyoruz.

Python'da her parça küçük bir parça kod olur:

```python
from collections import deque

KAPASITE = (3, 5)

def eylemler(durum):
    a, b = durum
    ka, kb = KAPASITE
    aktar_ab = min(a, kb - b)     # 3'lüden 5'liye dökülebilecek miktar
    aktar_ba = min(b, ka - a)     # 5'liden 3'lüye dökülebilecek miktar
    return {
        "3'lüyü doldur": (ka, b),
        "5'liyi doldur": (a, kb),
        "3'lüyü boşalt": (0, b),
        "5'liyi boşalt": (a, 0),
        "3'lüden 5'liye dök": (a - aktar_ab, b + aktar_ab),
        "5'liden 3'lüye dök": (a + aktar_ba, b - aktar_ba),
    }

def hedef_mi(durum):
    return durum[1] == 4

def coz(baslangic):
    sinir = deque([baslangic])
    ebeveyn = {baslangic: None}
    while sinir:
        durum = sinir.popleft()
        if hedef_mi(durum):
            adimlar = []
            while ebeveyn[durum] is not None:      # yolu geriye doğru topla
                onceki, eylem = ebeveyn[durum]
                adimlar.append((eylem, durum))
                durum = onceki
            return adimlar[::-1]
        for eylem, sonraki in eylemler(durum).items():
            if sonraki not in ebeveyn:
                ebeveyn[sonraki] = (durum, eylem)
                sinir.append(sonraki)
    return None

for eylem, durum in coz((0, 0)):
    print(f"{eylem:20} → {durum}")
```

Çıktı:

```text
5'liyi doldur        → (0, 5)
5'liden 3'lüye dök   → (3, 2)
3'lüyü boşalt        → (0, 2)
5'liden 3'lüye dök   → (2, 0)
5'liyi doldur        → (2, 5)
5'liden 3'lüye dök   → (3, 4)
```

`eylemler` fonksiyonu hem eylemleri hem geçiş modelini birlikte verir: her eylem adını, o eylemin götürdüğü duruma bağlayan bir sözlük döndürür. Bazı eylemler durumu değiştirmez; örneğin boş bir testiyi boşaltmak aynı durumu verir. Bunlar sorun çıkarmaz, çünkü o durum zaten ziyaret edilmiş olduğu için kuyruğa yeniden eklenmez.

`coz` fonksiyonu [Genişlik öncelikli arama](./breadth-first-search) sayfasındaki BFS'nin aynısıdır. Tek fark, `ebeveyn` sözlüğünde yalnızca önceki durumu değil, hangi eylemle gelindiğini de saklamasıdır. Böylece çözüm bir durumlar listesi olarak değil, uygulanacak eylemler listesi olarak geri verilir. Her eylemin maliyeti eşit olduğu için BFS en az eylemli çözümü bulur: 6 eylem.

<AiWaterJugStateDiagram />

Bu problemde kaç durum var? 3'lük testi 0 – 3, 5'lik testi 0 – 5 litre tutabilir: 4 × 6 = 24 olası çift. Ama (0, 0)'dan başlayınca bunların hepsine ulaşılamaz. Örneğin (1, 1) durumuna hiçbir eylem dizisiyle varılamaz, çünkü her eylemden sonra testilerden en az biri ya boştur ya da doludur. Aynı BFS'yi hedef testi olmadan çalıştırıp ulaşılan durumları sayarsanız 16 bulursunuz. Durum uzayının ulaşılamayan kısmı, problemin tanımında var olsa da aramada hiç görülmez.

## Örnek 2: nehir geçişi

Bir çiftçi bir kurt, bir keçi ve bir lahanayla nehrin bir kıyısındadır. Kayığa çiftçinin yanında en fazla bir yolcu sığar. Çiftçi yanlarında değilken kurt keçiyi, keçi de lahanayı yer. Hepsini karşıya nasıl geçirir? Bu bulmaca en az 9. yüzyıla, Alcuin of York'a atfedilen "Propositiones ad Acuendos Juvenes" adlı yazmaya kadar uzanır.

Formülasyon:

- **Durum:** Dört elemanlı bir demet: çiftçinin, kurdun, keçinin ve lahananın hangi kıyıda olduğu. 0 başlangıç kıyısı, 1 karşı kıyıdır. Kayığın yeri ayrıca tutulmaz, çünkü kayık her zaman çiftçiyle birliktedir.
- **Başlangıç durumu:** `(0, 0, 0, 0)`. **Hedef durum:** `(1, 1, 1, 1)`.
- **Eylemler:** Çiftçi karşıya yalnız geçer ya da kendi kıyısındaki bir yolcuyu yanına alır.
- **Geçerli durumlar:** Keçi, çiftçi olmadan kurtla ya da lahanayla aynı kıyıda kalamaz. Bu kuralı bozan durumlara hiç geçilmez.

```python
ADLAR = ("çiftçi", "kurt", "keçi", "lahana")

def guvenli_mi(durum):
    ciftci, kurt, keci, lahana = durum
    if keci == kurt and keci != ciftci:       # kurt keçiyi yer
        return False
    if keci == lahana and keci != ciftci:     # keçi lahanayı yer
        return False
    return True

def eylemler(durum):
    ciftci = durum[0]
    for yolcu in range(4):                    # 0: yalnız, 1-3: bir yolcuyla
        if durum[yolcu] != ciftci:            # yolcu çiftçiyle aynı kıyıda olmalı
            continue
        yeni = list(durum)
        yeni[0] = 1 - ciftci                  # çiftçi karşıya geçer
        if yolcu != 0:
            yeni[yolcu] = 1 - ciftci          # yolcu da onunla geçer
        yeni = tuple(yeni)
        if guvenli_mi(yeni):
            yield ("yalnız geç" if yolcu == 0 else ADLAR[yolcu] + " ile geç"), yeni

def coz(baslangic, hedef):
    sinir = deque([baslangic])
    ebeveyn = {baslangic: None}
    while sinir:
        durum = sinir.popleft()
        if durum == hedef:
            adimlar = []
            while ebeveyn[durum] is not None:
                onceki, eylem = ebeveyn[durum]
                adimlar.append(eylem)
                durum = onceki
            return adimlar[::-1]
        for eylem, sonraki in eylemler(durum):
            if sonraki not in ebeveyn:
                ebeveyn[sonraki] = (durum, eylem)
                sinir.append(sonraki)

adimlar = coz((0, 0, 0, 0), (1, 1, 1, 1))
for i, eylem in enumerate(adimlar, 1):
    print(i, eylem)
```

Çıktı:

```text
1 keçi ile geç
2 yalnız geç
3 kurt ile geç
4 keçi ile geç
5 lahana ile geç
6 yalnız geç
7 keçi ile geç
```

`1 - ciftci` ifadesi kıyıyı değiştirir: 0 ise 1, 1 ise 0 olur. `eylemler` bir üreteçtir (**generator**): `yield` ile eylemleri tek tek verir. Güvenli olmayan durumlar hiç üretilmediği için arama onlara hiç girmez.

Çözümü kıyı kıyı izleyelim:

| Adım | Eylem | Başlangıç kıyısı | Karşı kıyı |
| --- | --- | --- | --- |
| 0 | – | çiftçi, kurt, keçi, lahana | – |
| 1 | keçi ile geç | kurt, lahana | çiftçi, keçi |
| 2 | yalnız dön | çiftçi, kurt, lahana | keçi |
| 3 | kurt ile geç | lahana | çiftçi, kurt, keçi |
| 4 | keçi ile dön | çiftçi, keçi, lahana | kurt |
| 5 | lahana ile geç | keçi | çiftçi, kurt, lahana |
| 6 | yalnız dön | çiftçi, keçi | kurt, lahana |
| 7 | keçi ile geç | – | çiftçi, kurt, keçi, lahana |

Çözümün püf noktası 4. adımdır: keçiyi geri götürmek. Bir insan bu adımı "geri gitmek" diye görüp aklına getirmekte zorlanabilir. Arama ise hiçbir eylemi önyargıyla dışlamadığı için onu kendiliğinden bulur. Çözüm 7 geçiştir; 3. adımda kurt yerine lahanayı götüren ikinci bir 7 geçişli çözüm de vardır.

Dört nesnenin her biri iki kıyıdan birinde olabileceği için 2⁴ = 16 olası durum vardır. Bunların 10'u güvenlidir ve başlangıçtan bu 10 durumun hepsine ulaşılabilir. Küçük bir durum uzayıdır; elle de çözülebilir. Ama formülasyon tarzı, büyük problemlerde de aynıdır.

::: tip Akılda tutun
Kurallar (kim kimi yer, kayığa kaç kişi sığar) geçiş modeline ya da geçerlilik denetimine yazılır. Böylece arama yalnızca kurallara uyan durumlar arasında dolaşır.
:::

## Örnek 3: 8 bulmacası

8 bulmacası 3×3'lük bir çerçevede 1'den 8'e numaralı sekiz taş ve bir boşluktan oluşur. Boşluğa komşu bir taş boşluğa kaydırılabilir. Amaç taşları hedef düzene getirmektir.

- **Durum:** Dokuz karede hangi taşın durduğu. Python'da dokuz sayılık bir demet; 0 boşluktur. Örneğin hedef `(1, 2, 3, 4, 5, 6, 7, 8, 0)`.
- **Eylemler:** Taşları ayrı ayrı düşünmek yerine boşluğun hareketi düşünülür: boşluğu yukarı, aşağı, sola ya da sağa kaydırmak. Bu, aynı şeyi anlatmanın daha sade bir yoludur ve eylem sayısını en fazla dörde indirir.
- **Geçiş modeli:** Boşluk ile seçilen yöndeki taşın yer değiştirmesi.
- **Hedef testi:** Durum hedef demete eşit mi?
- **Maliyet:** Her hamle 1.

Bu formülasyonla, hedeften başlayıp bütün ulaşılabilir durumları BFS ile sayabiliriz:

```python
from math import factorial

def komsu_durumlar(durum):
    bos = durum.index(0)
    satir, sutun = divmod(bos, 3)
    for ds, dk in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        s, k = satir + ds, sutun + dk
        if 0 <= s < 3 and 0 <= k < 3:
            yeni = list(durum)
            j = s * 3 + k
            yeni[bos], yeni[j] = yeni[j], yeni[bos]
            yield tuple(yeni)

hedef = (1, 2, 3, 4, 5, 6, 7, 8, 0)
uzaklik = {hedef: 0}
sinir = deque([hedef])
while sinir:
    durum = sinir.popleft()
    for yeni in komsu_durumlar(durum):
        if yeni not in uzaklik:
            uzaklik[yeni] = uzaklik[durum] + 1
            sinir.append(yeni)

print(len(uzaklik))             # → 181440
print(factorial(9))             # → 362880
print(max(uzaklik.values()))    # → 31
```

`divmod(bos, 3)` boşluğun konumunu satır ve sütuna çevirir: örneğin 7. kare, 2. satır 1. sütundur. Döngü dört yönü dener ve çerçevenin dışına taşmayanlar için yeni bir durum üretir.

Üç satırlık çıktı, durum uzayı hakkında üç şey söyler:

- **181.440:** Hedeften ulaşılabilen durum sayısı. Yollar iki yönlü olduğu için (her hamle geri alınabilir), bunlar aynı zamanda hedefe ulaşabilen, yani çözülebilir durumlardır.
- **362.880 = 9!:** Dokuz kareye dokuz şeyin (sekiz taş ve boşluk) dizilebileceği bütün yollar. Ulaşılabilen durumlar bunun tam yarısıdır. Diğer yarısındaki dizilişler hiçbir hamle dizisiyle çözülemez. 1879'da Johnson ve Story, bir **eşlik** (**parity**) argümanıyla bu tür bulmacalarda dizilişlerin yarısının çözülemeyeceğini gösterdi.
- **31:** Hedefe en uzak durumların uzaklığı. Yani her çözülebilir 8 bulmacası en fazla 31 hamlede çözülür. Bu sonuç, Wikipedia'nın 15 bulmacası maddesinde verilen değerle aynıdır.

Durum uzayının tamamını tek tek saymak bu bulmacada bir saniyeden kısa sürer. Bir sonraki bölümde göreceğiniz gibi, bu çok şanslı bir durumdur.

## Durum uzayı ve arama ağacı

İki kavram sık karıştırılır, bu yüzden açıkça ayıralım:

- **Durum uzayı** problemin kendisidir: her durum bir kez bulunur. Şehir haritasında dokuz şehir vardır.
- **Arama ağacı** (**search tree**), bir arama algoritmasının durum uzayında dolaşırken çizdiği izdir. Kökü başlangıç durumudur; her düğüm, oraya hangi yoldan gelindiğini temsil eder.

Aynı durum, arama ağacında birden çok kez görünebilir. İzmir'den Manisa'ya, oradan yeniden İzmir'e dönen bir yol, ağaçta yeni bir "İzmir" düğümü üretir. Durum uzayı döngü içeriyorsa (iki yönlü her yol bir döngüdür), arama ağacı **sonsuz** olabilir: İzmir, Manisa, İzmir, Manisa... diye hiç bitmeyen bir dal.

Bu yüzden arama algoritmaları ziyaret edilen durumları hatırlar. Önceki sayfalardaki `ebeveyn`, `uzaklik` ve `g` sözlükleri ile `ziyaret_edilenler` kümesi bu işi yapıyordu. Ziyaret edilenleri hatırlayan aramaya **graf araması** (**graph search**), hatırlamayana **ağaç araması** (**tree search**) denir. Ağaç araması bellekte daha az yer tutar ama aynı durumları tekrar tekrar açabilir; [Derinlik öncelikli arama](./depth-first-search) sayfasında ziyaret kaydı olmayan DFS'nin sonsuz döngüye girdiğini görmüştük. İki yaklaşımın karşılaştırması [Arama algoritmaları](./search-algorithms) konusunda.

::: tip Akılda tutun
Durum uzayı sonludur ya da sonsuzdur, ama sabittir. Arama ağacı ise algoritmanın onu nasıl dolaştığına bağlıdır ve tekrarlanan durumlar yüzünden durum uzayından çok daha büyük olabilir.
:::

## Durum uzayı patlaması

8 bulmacasında 181.440 durum vardı. Bir boyut büyütelim: 4×4'lük **15 bulmacası**. Burada 16 kareye 16 şeyin dizilişi 16! kadardır ve bunların yarısı ulaşılabilir: 16! / 2 = 10.461.394.944.000, yani yaklaşık 10¹³ durum. Tahtanın kenarını bir kare uzatmak, durum sayısını 57 milyon kattan fazla büyüttü.

Bu olguya **durum uzayı patlaması** (**state space explosion**) ya da daha genel adıyla **kombinatoryal patlama** (**combinatorial explosion**) denir. Durum sayısı, problemin boyutuyla birlikte çoğu zaman üstel ya da daha hızlı büyür.

<AiStateSpaceSizeDiagram />

Bazı tanınmış problemlerin büyüklükleri:

| Problem | Durum sayısı | Not |
| --- | --- | --- |
| Nehir geçişi | 10 güvenli durum | Elle çözülür. |
| Su testisi (3 L, 5 L) | 16 ulaşılabilir durum | Elle çözülür. |
| 8 bulmacası | 181.440 | Bütün uzay bir saniyeden kısa sürede taranır. |
| 15 bulmacası | yaklaşık 1,05 × 10¹³ | Tamamını taramak pratik değildir; iyi bir sezgisel fonksiyonla A* ya da IDA* gibi yöntemler kullanılır. |
| Rubik küpü (3×3×3) | 43.252.003.274.489.856.000 (yaklaşık 4,3 × 10¹⁹) | 2010'da her konumun en fazla 20 hamlede çözülebildiği kanıtlandı. |
| Satranç | yasal konumlar için yaklaşık 4,8 × 10⁴⁴ | Tromp ve Österlund'un tahmini. Oyun ağacı ise çok daha büyüktür. |

Satrançta durum sayısı ile oyun ağacının büyüklüğü arasındaki fark, önceki bölümdeki "durum uzayı ve arama ağacı" ayrımının bir örneğidir. Bilgi kuramının kurucusu sayılan Amerikalı matematikçi Shannon, 1950'de yayımladığı "Programming a Computer for Playing Chess" makalesinde, satrancın oyun ağacının büyüklüğü için en az 10¹²⁰ gibi bir alt sınır tahmin etti. Bu sayı bugün **Shannon sayısı** (**Shannon number**) olarak bilinir. Karşılaştırma için: saniyede bir milyar durum inceleyen bir bilgisayar, 15 bulmacasının bütün durumlarını yaklaşık üç saatte gezebilir, ama Rubik küpünün durumlarını gezmesi 1.000 yıldan uzun sürer.

Bu büyüklükler bir şeyi açıkça gösterir: ilginç problemlerin çoğunda durum uzayının tamamını taramak mümkün değildir. Yapay zekanın arama yöntemlerinin büyük kısmı bu gerçeğe verilmiş cevaplardır:

- **Sezgisel fonksiyonlar** aramayı umut verici yönlere çevirir ve uzayın küçük bir kısmını açarak çözüme ulaşır. 31 hamlelik bir 8 bulmacasında Manhattan uzaklığıyla A*'ın, tahmin kullanmayan aramaya göre yaklaşık 9 kat daha az durum açtığını [Sezgisel arama](./heuristic-search) sayfasında gördük.
- **Kısıtlar** ve **budama**, kurallara uymayacağı baştan belli olan dalları hiç açmadan atar. Nehir geçişinde güvenli olmayan durumların hiç üretilmemesi bunun küçük bir örneğiydi. Bu fikir [Kısıt sağlama](./constraint-satisfaction) konusunda ayrıntılı anlatılır.
- **İyi soyutlama** durum sayısını baştan azaltır: gereksiz ayrıntıyı durumun dışında bırakmak.
- **Yerel arama**, yol yerine yalnızca iyi bir son durum arandığında uzayın tamamını değil, tek bir durumu adım adım iyileştirir. Tepe tırmanma [Sezgisel arama](./heuristic-search) sayfasında anlatılıyor.
- **Oyunlarda**, rakibin hamlelerini de hesaba katan ve ağacın yalnızca bir derinliğe kadarını inceleyen yöntemler kullanılır. Kısa bir giriş [Karar verme](./decision-making) konusunda.

::: warning "Bilgisayar hızlı, hepsini dener" yanılgısı
Durum sayısı üstel büyüdüğü için, bilgisayarın hızını artırmak sorunu çözmez. Saniyede bin kat daha fazla durum inceleyen bir bilgisayar, 10¹⁹ durumlu bir problemi 10¹⁶ durumlu bir problem kadar kolaylaştırır; yine de umutsuz kalır. Büyük durum uzaylarında kazanç, daha hızlı donanımdan değil, daha az durum açan yöntemlerden gelir.
:::

## İyi bir durum gösterimi tasarlamak

Aynı problemi farklı biçimlerde formüle edebilirsiniz ve seçiminiz aramanın ne kadar zor olacağını belirler. Birkaç ilke:

- **Geçersiz durumları baştan gösterilemez yapın.** Sekiz vezir probleminde durumu "her sütunda bir vezir, `durum[sutun]` = satır" diye yazmak, aynı sütuna iki vezir koymayı baştan imkansız kılar. 64 kareye 8 vezir yerleştirmenin yaklaşık 4,4 milyar yolu varken, sütun başına bir vezirle bu sayı 8⁸ = 16.777.216'ya iner.
- **Eylemleri sade seçin.** 8 bulmacasında "taşı oynat" yerine "boşluğu oynat" demek, eylem sayısını en fazla dörde indirir.
- **Durumu değişmez bir değerle gösterin.** Python'da ziyaret edilenleri bir küme ya da sözlükte tutmak için durumların **hashlenebilir** (**hashable**) olması gerekir. Demetler (`tuple`) hashlenebilir, listeler değildir. Bu yüzden örneklerdeki bütün durumlar demettir.
- **Eşdeğer durumları birleştirin.** Bir problemde simetri varsa (tahtayı döndürünce aynı kalan durumlar), bunları tek bir durum saymak uzayı küçültür.
- **Maliyeti doğru yere koyun.** Her eylemin maliyeti aynıysa BFS yeterlidir. Maliyetler farklıysa A* gibi maliyeti dikkate alan bir algoritma seçmelisiniz.

::: tip Akılda tutun
Formülasyon, aramanın yarısıdır. Geçersiz durumları baştan dışlayan, sade ve değişmez bir durum gösterimi, en iyi algoritmadan daha çok kazandırabilir.
:::

## Sık yapılan hatalar

::: warning Durumu liste olarak tutmak
Durumları listeyle gösterirseniz, onları ziyaret edilenler kümesine koyamazsınız:

```python
ziyaret = set()
ziyaret.add([0, 5])
# ✗ TypeError: cannot use 'list' as a set element (unhashable type: 'list')
```

Hata mesajı Python 3.15'te böyledir; örneğin Python 3.9'da yalnızca `unhashable type: 'list'` yazar. Listeler değiştirilebilir olduğu için Python onları küme elemanı ya da sözlük anahtarı olarak kabul etmez. Durumları demet olarak saklayın: `(0, 5)`. Bir durumu değiştirmeniz gerekiyorsa, önce `list(durum)` ile kopyalayıp değiştirin, sonra `tuple(...)` ile yeniden demete çevirin; 8 bulmacası örneğindeki `komsu_durumlar` bunu yapıyor.
:::

::: warning Geçersiz durumları üretmek
Nehir geçişinde güvenlik denetimini unutursanız arama, keçinin kurtla yalnız kaldığı durumlardan geçen ve gerçekte işe yaramayan bir "çözüm" bulabilir. Problemin bütün kurallarının geçiş modeline ya da bir geçerlilik denetimine yazıldığından emin olun. Kurala uymayan bir durum hiç üretilmemelidir.
:::

::: warning Durumun gereken bir bilgiyi dışarıda bırakması
Soyutlama aşırıya kaçarsa durum, doğru kararı vermek için gereken bilgiyi taşımaz. Örneğin nehir geçişinde yalnızca hayvanların yerini tutup çiftçinin yerini atsaydınız, kimin hangi kıyıdan kayığa binebileceğini bilemezdiniz. Bir durumdan yapılabilecek eylemleri ve onların sonuçlarını yalnızca o duruma bakarak belirleyebiliyor olmalısınız.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Durum uzayı | state space | Problemin bütün olası durumları ve aralarındaki geçişler. |
| Durum | state | Dünyanın, problem için önemli olan bir hali. |
| Başlangıç durumu | initial state | Aramanın başladığı durum. |
| Hedef durum | goal state | Hedef testini sağlayan durum. |
| Eylem | action | Bir durumda yapılabilecek bir iş. |
| Geçiş modeli | transition model | Bir eylemin hangi duruma götürdüğünü veren tanım: Result(s, a). |
| Hedef testi | goal test | Bir durumun hedef olup olmadığını söyleyen denetim. |
| Eylem maliyeti, yol maliyeti | action cost, path cost | Bir eylemin bedeli; bir yoldaki eylemlerin bedelleri toplamı. |
| Problem formülasyonu | problem formulation | Bir problemi durumlar ve eylemlerle tanımlamak. |
| Soyutlama | abstraction | Çözümle ilgisiz ayrıntıları durumun dışında bırakmak. |
| Örtük graf | implicit graph | Önceden yazılmayan, komşuları bir fonksiyonla üretilen graf. |
| Arama ağacı | search tree | Aramanın durum uzayında dolaşırken çizdiği iz. |
| Graf araması / ağaç araması | graph search / tree search | Ziyaret edilenleri hatırlayan / hatırlamayan arama. |
| Durum uzayı patlaması | state space explosion | Durum sayısının problemin boyutuyla hızla büyümesi. |
| Kombinatoryal patlama | combinatorial explosion | Olasılık sayısının kombinasyonlar yüzünden patlaması. |
| Hashlenebilir | hashable | Küme elemanı ya da sözlük anahtarı olabilen (değişmez) değer. |

## Özet

::: tip Özet
- Durum uzayı, bir problemin olası hallerini düğüm, eylemleri kenar olarak gören bir graftır. Çözüm, başlangıçtan bir hedef duruma giden yoldur: bir eylem dizisi.
- Bir problemi tanımlamak için durumlar, başlangıç durumu, eylemler, geçiş modeli, hedef testi ve eylem maliyeti yazılır.
- İyi bir soyutlama, çözüm için gereken her şeyi tutar ve gerisini atar.
- Su testisi 6 eylemde, nehir geçişi 7 geçişte BFS ile çözülür. 8 bulmacasının 181.440 ulaşılabilir durumu vardır (9!'in yarısı) ve her durum en fazla 31 hamlede çözülür.
- Durum uzayı problemin kendisidir; arama ağacı algoritmanın izidir ve tekrarlanan durumlar yüzünden çok daha büyük, hatta sonsuz olabilir.
- Durum sayısı problemin boyutuyla patlar: 15 bulmacası yaklaşık 10¹³, Rubik küpü yaklaşık 4,3 × 10¹⁹ durum. Çözüm daha hızlı donanım değil, sezgisel fonksiyonlar, kısıtlar ve iyi formülasyondur.
:::

## Kaynaklar

- [Wikipedia: State space search](https://en.wikipedia.org/wiki/State_space_search)
- [Wikipedia: 15 puzzle](https://en.wikipedia.org/wiki/15_puzzle)
- [Wikipedia: Water pouring puzzle](https://en.wikipedia.org/wiki/Water_pouring_puzzle)
- [Wikipedia: Wolf, goat and cabbage problem](https://en.wikipedia.org/wiki/Wolf,_goat_and_cabbage_problem)
- [Wikipedia: Shannon number](https://en.wikipedia.org/wiki/Shannon_number)
- [Wikipedia: Rubik's Cube](https://en.wikipedia.org/wiki/Rubik%27s_Cube)
