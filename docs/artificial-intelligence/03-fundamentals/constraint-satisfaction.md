---
title: Kısıt sağlama problemleri (Constraint Satisfaction Problems)
description: Kısıt sağlama probleminin üç parçası (değişkenler, alanlar, kısıtlar), kısıt türleri ve kısıt grafı, Türkiye'nin bölgeleriyle harita boyama, kaba kuvvet, geri izleme araması, ileri kontrol, değişken ve değer sıralama sezgileri, yay tutarlılığı ve AC-3, yerel arama ve gerçek hayattaki kullanımlar.
---

# Kısıt sağlama problemleri (Constraint Satisfaction Problems)

Bazı problemlerde bir hedefe giden yolu değil, birbirine uyan bir değerler topluluğunu ararsınız. Bir sınav takviminde hiçbir öğrencinin iki sınavı aynı saate denk gelmemeli. Bir haritada komşu iki bölge aynı renge boyanmamalı. Bu sayfada bu tür problemleri ortak bir kalıpla yazmayı, yani kısıt sağlama problemi olarak tanımlamayı ve onları akıllıca çözen algoritmaları göreceksiniz.

::: info Bu konuda
- Kısıt sağlama probleminin üç parçası: değişkenler, alanlar ve kısıtlar
- Harita boyama, sudoku ve takvim hazırlama örnekleri
- Kısıt türleri ve kısıt grafı
- Kaba kuvvetle çözmek ve neden yetmediği
- Geri izleme araması (**backtracking search**) ve Python ile Türkiye haritasını boyamak
- İleri kontrol (**forward checking**) ile çıkmazı erken görmek
- Hangi değişkenin önce seçileceğine karar veren sezgiler
- Yay tutarlılığı (**arc consistency**) ve AC-3 algoritması
- Yerel arama ile kısıt sağlama ve gerçek hayattaki kullanımlar
:::

## Kısıt sağlama problemi nedir?

Bir düğün için masa planı yaptığınızı düşünün. Elinizde bir konuk listesi ve beş masa var. Bazı kurallar da biliyorsunuz: küs olan iki kuzen aynı masaya oturmamalı, gelin ile damadın aileleri karışık oturmalı, bir masaya en fazla on kişi sığar. Sizden istenen, her konuğa bir masa vermektir, öyle ki kuralların hepsi aynı anda sağlansın.

Bu problemde bir "yol" aramıyorsunuz. Konukların hangi sırayla oturtulduğu önemli değil. Önemli olan sonuçtur: herkesin bir masası var mı ve kurallar çiğnenmiş mi? Yapay zekada bu türden problemlere kısıt sağlama problemi (**constraint satisfaction problem**, kısaca **CSP**) denir. Her CSP üç parçadan oluşur:

- **Değişkenler** (**variables**): Değer verilmesi gereken şeylerdir. Masa planında her konuk bir değişkendir.
- **Alanlar** (**domains**): Her değişkenin alabileceği değerlerin kümesidir. Bir konuğun alanı {1. masa, 2. masa, ..., 5. masa} kümesidir.
- **Kısıtlar** (**constraints**): Değişkenlerin birlikte alabileceği değerleri sınırlayan kurallardır. "Ali ile Veli aynı masada olmamalı" bir kısıttır.

Bir değişkene bir değer vermeye **atama** (**assignment**) denir. Hiçbir kısıtı çiğnemeyen bir atamaya **tutarlı** (**consistent**), her değişkene değer veren bir atamaya **tam** (**complete**) atama denir. **Çözüm**, hem tam hem tutarlı olan bir atamadır.

::: tip Akılda tutun
Bir problemi CSP olarak yazmak için üç soruyu cevaplayın: Neye değer vereceğim (değişkenler)? Hangi değerleri verebilirim (alanlar)? Hangi değerler birbirine uymaz (kısıtlar)?
:::

### Arama problemlerinden farkı

[Arama algoritmaları](./search-algorithms) konusunda bir problemi durumlar, eylemler ve hedef testiyle tanımlamayı görürsünüz. O tanımda durum, algoritmanın içini göremediği bir "kara kutu" gibidir. Algoritma bir durumun hedef olup olmadığını sorabilir, ama neden hedef olmadığını bilemez.

CSP'de ise durumun içi açıktır. Bir durum, değişkenlere yapılmış kısmi bir atamadır. Algoritma hangi kısıtın çiğnendiğini görebilir. Bu sayede "bu yol hiçbir çözüme çıkmaz" diye erkenden anlayıp o yolu tamamen bırakabilir. CSP algoritmalarının gücü buradan gelir: problemin yapısını kullanırlar.

| Özellik | Genel arama problemi | Kısıt sağlama problemi |
| --- | --- | --- |
| Durum | İçi görülmeyen bir kara kutu | Değişkenlere yapılmış kısmi atama |
| Hedef | Hedef testini geçen bir durum | Bütün kısıtları sağlayan tam atama |
| Aranan sonuç | Çoğu zaman bir yol (eylem dizisi) | Yalnızca son atama; sıra önemsiz |
| Algoritmanın bilgisi | Yalnızca "hedef mi, değil mi?" | Hangi kısıtın, hangi değişken yüzünden çiğnendiği |

::: tip Akılda tutun
CSP, durumun içini algoritmaya açan bir arama problemidir. Algoritma hangi kısıtın bozulduğunu gördüğü için umutsuz dalları erkenden kesebilir.
:::

## Üç tanıdık örnek

Aynı kalıp, birbirinden çok farklı görünen problemlere uyar:

| Problem | Değişkenler | Alanlar | Kısıtlar |
| --- | --- | --- | --- |
| Harita boyama | Haritadaki bölgeler | {kırmızı, yeşil, mavi, ...} | Komşu iki bölge aynı renkte olamaz |
| Sudoku | 81 hücre | {1, 2, ..., 9} (dolu hücrelerde tek değer) | Her satırda, sütunda ve 3×3 kutuda rakamlar farklı |
| Sınav takvimi | Sınavlar | Sınav oturumları (gün ve saat) | Ortak öğrencisi olan iki sınav aynı oturumda olamaz; salon kapasitesi aşılmaz |
| Sekiz vezir | Satranç tahtasının sekiz sütunu | Vezirin o sütundaki satırı (1–8) | İki vezir aynı satırda ya da çaprazda olamaz |

Sudoku'yu CSP gözüyle görmek öğreticidir. 81 değişken vardır. Kısıtlar 27 gruptan oluşur: 9 satır, 9 sütun ve 9 kutu. Her grupta "dokuz hücrenin hepsi farklı olmalı" kuralı geçerlidir. Sudoku çözerken yaptığınız "bu satırda 5 zaten var, o halde bu hücre 5 olamaz" düşüncesi, ileride göreceğiniz kısıt yayılımının ta kendisidir.

### Kısıt türleri

Kısıtlar kaç değişkeni bağladıklarına göre adlandırılır:

- **Tekli kısıt** (**unary constraint**): Tek bir değişkeni sınırlar. "Tarih sınavı pazartesi yapılamaz" böyledir. Tekli kısıtlar en kolay türdür: alanı en baştan küçültürsünüz.
- **İkili kısıt** (**binary constraint**): İki değişkeni bağlar. "Marmara ile Ege aynı renkte olamaz" böyledir.
- **Global kısıt** (**global constraint**): Çok sayıda değişkeni birlikte bağlar. Sudoku'daki "bu dokuz hücre birbirinden farklı" kısıtı buna örnektir. Bu kalıba çoğu zaman `AllDiff` (hepsi farklı) adı verilir.

Bir de kısıtın ne kadar "pazarlık edilebilir" olduğuna bakılır. **Katı kısıt** (**hard constraint**) mutlaka sağlanmalıdır: bir salona kapasitesinden fazla öğrenci sığmaz. **Esnek kısıt** (**soft constraint**) ise bir tercihtir: "öğrencilerin aynı gün iki sınavı olmasın" denebilir, ama bu bazen kaçınılmazdır. Esnek kısıtları olan problemlerde artık yalnızca bir çözüm değil, en iyi çözüm aranır. Bu da CSP'yi bir eniyileme (**optimization**) problemine dönüştürür.

::: warning Esnek kısıtı katı kısıt gibi yazmak
"Aynı gün iki sınav olmasın" isteğini katı kısıt yaparsanız, problemin hiç çözümü kalmayabilir ve algoritma size yalnızca "çözüm yok" der. Tercih niteliğindeki kuralları ayrı tutun. Önce katı kısıtları sağlayan çözümleri bulun, sonra bunlar arasından esnek kısıtları en az çiğneyeni seçin. Bu yaklaşımı [Yapay zeka ile problem çözme](./problem-solving) konusundaki sınav takvimi örneğinde adım adım göreceksiniz.
:::

## Kısıt grafı: problemi bir resimle görmek

İkili kısıtları olan bir CSP'yi bir graf olarak çizebilirsiniz. Her değişken bir düğüm, her ikili kısıt iki düğüm arasında bir kenar olur. Buna **kısıt grafı** (**constraint graph**) denir. Graf, hangi değişkenlerin birbirini etkilediğini bir bakışta gösterir.

Bu sayfa boyunca Türkiye'nin yedi coğrafi bölgesini boyayacağız. Değişkenler bölgelerdir. Alanlar renklerdir. Kısıt tektir: sınırı ortak olan iki bölge aynı renge boyanamaz.

<AiTurkeyMapColoringDiagram />

Grafa bakınca bir şey hemen göze çarpar: İç Anadolu beş bölgeyle komşudur ve grafın ortasında durur. Çevresindeki beş bölge de kendi aralarında bir halka oluşturur: Marmara, Ege, Akdeniz, Doğu Anadolu, Karadeniz ve yeniden Marmara. Bu yapının neden önemli olduğunu birazdan, üç renkle boyamayı denediğimizde göreceksiniz.

::: tip Akılda tutun
Kısıt grafını çizmek, problemi çözmeden önce anlamanın en hızlı yoludur. Çok kenarı olan düğümler zor değişkenlerdir. Birbirine hiç bağlı olmayan parçalar ise ayrı ayrı çözülebilir.
:::

## Kaba kuvvet: hepsini dene

En basit fikir, bütün renk kombinasyonlarını tek tek üretip her birinin kısıtları sağlayıp sağlamadığına bakmaktır. Buna **üret ve sına** (**generate and test**) yöntemi denir. Aşağıdaki kod önce problemi tanımlar, sonra bu yöntemi uygular.

Kodda iki yapı kullanılıyor. Liste (`[...]`), sıralı bir değerler dizisidir. Sözlük (`{anahtar: değer}`) ise bir adı bir değere bağlar. `komsular` sözlüğünde her bölgenin adı, komşularının listesine bağlanmıştır.

```python
from itertools import product

bolgeler = ["Marmara", "Ege", "Akdeniz", "İç Anadolu",
            "Karadeniz", "Doğu Anadolu", "Güneydoğu"]

# Kısıt grafı: her bölge ve sınır komşuları
komsular = {
    "Marmara": ["Ege", "İç Anadolu", "Karadeniz"],
    "Ege": ["Marmara", "İç Anadolu", "Akdeniz"],
    "Akdeniz": ["Ege", "İç Anadolu", "Doğu Anadolu", "Güneydoğu"],
    "İç Anadolu": ["Marmara", "Ege", "Akdeniz", "Karadeniz", "Doğu Anadolu"],
    "Karadeniz": ["Marmara", "İç Anadolu", "Doğu Anadolu"],
    "Doğu Anadolu": ["Akdeniz", "İç Anadolu", "Karadeniz", "Güneydoğu"],
    "Güneydoğu": ["Akdeniz", "Doğu Anadolu"],
}

def kisitlar_saglaniyor_mu(atama):
    for bolge, renk in atama.items():       # her renkli bölge için
        for komsu in komsular[bolge]:       # her komşusuna bak
            if komsu in atama and atama[komsu] == renk:
                return False                # komşu aynı renkte: kısıt çiğnendi
    return True

renkler = ["kırmızı", "yeşil", "mavi", "sarı"]

denenen = 0
cozum_sayisi = 0
for secim in product(renkler, repeat=len(bolgeler)):   # 7 bölge için bütün renk dizileri
    denenen += 1
    atama = dict(zip(bolgeler, secim))      # bölgeleri seçilen renklerle eşleştir
    if kisitlar_saglaniyor_mu(atama):
        cozum_sayisi += 1

print(denenen)       # → 16384
print(cozum_sayisi)  # → 240
```

`itertools.product(renkler, repeat=7)`, dört rengin yedi kez yan yana dizildiği bütün olasılıkları sırayla üretir: ("kırmızı", "kırmızı", ..., "kırmızı") ile başlar, ("sarı", ..., "sarı") ile biter. Bu 4⁷ = 16384 olasılık demektir. Kod her birini sınar ve 240 tanesinin geçerli bir boyama olduğunu bulur.

Şimdi aynı kodu üç renkle çalıştırın: `renkler` listesinden `"sarı"`yı silmeniz yeter. Bu kez 3⁷ = 2187 kombinasyon denenir ve sonuç şaşırtıcıdır:

```python
renkler = ["kırmızı", "yeşil", "mavi"]
# aynı döngü yeniden çalıştırılınca:
# denenen      → 2187
# cozum_sayisi → 0
```

Türkiye'nin yedi bölgesi üç renkle boyanamaz. Nedeni kısıt grafındaki yapıdır. İç Anadolu bir renk alır, diyelim mavi. Çevresindeki beş bölgenin hepsi İç Anadolu'ya komşu olduğu için onlara yalnızca kırmızı ve yeşil kalır. Ama bu beş bölge kendi aralarında beş halkalı bir çember oluşturur. Tek sayıda bölgeden oluşan bir çemberi iki renkle sırayla boyamaya çalışırsanız, son bölge ilk bölgeyle aynı renge düşer. Bu yüzden dördüncü bir renk şarttır.

::: info Dört renk teoremi
Düzlemdeki her haritanın dört renkle boyanabileceği fikri ilk kez 1852'de Francis Guthrie tarafından ortaya atıldı. Teorem ancak 1976'da Kenneth Appel ve Wolfgang Haken tarafından kanıtlandı. Bu, bilgisayarın yoğun biçimde kullanıldığı ilk büyük matematik kanıtıydı: bilgisayar, kanıtın dayandığı çok sayıda özel durumu tek tek denetledi. Türkiye örneği, dört rengin bazen gerçekten gerekli olduğunu gösterir.
:::

### Kaba kuvvet neden yetmez?

Kaba kuvvetle çözmek, küçük bir örnekte sorunsuz çalışır. Ama deneme sayısı, alan büyüklüğünün değişken sayısı kadar kuvvetidir: d değer ve n değişken için dⁿ. Bu sayı çok hızlı büyür:

| Problem | Değişken (n) | Alan (d) | Denenecek kombinasyon (dⁿ) |
| --- | --- | --- | --- |
| Türkiye'nin 7 bölgesi, 4 renk | 7 | 4 | 16 384 |
| Türkiye'nin 81 ili, 4 renk | 81 | 4 | yaklaşık 5,8 × 10⁴⁸ |
| Boş bir sudoku | 81 | 9 | yaklaşık 2 × 10⁷⁷ |

Saniyede bir milyar kombinasyon deneyen bir bilgisayar, 81 ili kaba kuvvetle boyamaya çalışsa evrenin yaşından kat kat uzun süre çalışması gerekir. Oysa bir insan bir Türkiye haritasını birkaç dakikada boyar. Çünkü insan her ili boyarken komşularına bakar ve kuralı çiğneyen bir renk vermez. Bir sonraki algoritma tam olarak bunu yapar.

::: warning Küçük örnekte çalışması ölçeklendiği anlamına gelmez
Yedi bölgede milisaniyeler süren bir kaba kuvvet çözümü, değişken sayısı on katına çıktığında bin kat değil, akıl almaz ölçüde yavaşlar. Bir algoritmayı küçük bir örnekle sınadıktan sonra, girdi büyüdüğünde deneme sayısının nasıl arttığını mutlaka hesaplayın.
:::

## Geri izleme araması

**Geri izleme araması** (**backtracking search**), değişkenlere birer birer değer verir. Her atamadan hemen sonra kısıtlara bakar. Bir değer o ana kadar yapılan atamalarla çelişiyorsa onu hiç denemez. Bir değişken için hiçbir değer kalmazsa bir önceki değişkene geri döner ve onun bir sonraki değerini dener. Algoritmanın adı bu "geri dönme" hareketinden gelir.

Bu, aslında [derinlik öncelikli arama](./depth-first-search) ile aynı fikirdir. Arama ağacının her seviyesinde bir değişkene değer verilir. Fark şudur: kısmi atama bir kısıtı çiğner çiğnemez, o dalın altındaki bütün olasılıklar tek seferde bırakılır. Kaba kuvvet "Marmara kırmızı, Ege kırmızı" ile başlayan 4⁵ = 1024 kombinasyonun hepsini tek tek denerdi. Geri izleme ise bu başlangıcın kuralı çiğnediğini görüp hepsini atlar.

Aşağıdaki kod, önceki örnekteki `bolgeler` ve `komsular` tanımlarını kullanır. Fonksiyon kendini çağırır: bir bölgeye renk verdikten sonra, kalan bölgeleri boyama işini yine kendisine bırakır. Kendini çağıran fonksiyonlara **özyinelemeli** (**recursive**) fonksiyon denir.

```python
adim = 0   # kaç kez renk atandığını sayacağız

def uygun_mu(bolge, renk, atama):
    for komsu in komsular[bolge]:
        if atama.get(komsu) == renk:   # komşu bu renge boyanmış mı?
            return False
    return True

def geri_izleme(atama, renkler):
    global adim                          # dışarıdaki sayacı değiştireceğiz
    if len(atama) == len(bolgeler):      # her bölge boyandı: çözüm bulundu
        return atama
    bolge = next(b for b in bolgeler if b not in atama)   # sıradaki boş bölge
    for renk in renkler:
        if uygun_mu(bolge, renk, atama):
            adim += 1
            atama[bolge] = renk                     # dene
            sonuc = geri_izleme(atama, renkler)     # kalanı boya
            if sonuc is not None:
                return sonuc                        # alt dal çözüm buldu
            del atama[bolge]                        # olmadı: rengi geri al
    return None                                     # hiçbir renk uymadı

cozum = geri_izleme({}, ["kırmızı", "yeşil", "mavi", "sarı"])
for bolge, renk in cozum.items():
    print(f"{bolge:12} {renk}")
print("atama sayısı:", adim)
# → Marmara      kırmızı
# → Ege          yeşil
# → Akdeniz      kırmızı
# → İç Anadolu   mavi
# → Karadeniz    yeşil
# → Doğu Anadolu sarı
# → Güneydoğu    yeşil
# → atama sayısı: 7
```

Neler oldu? Marmara ilk renk olan kırmızıyı aldı. Ege kırmızı olamazdı, çünkü Marmara'ya komşu. Yeşili aldı. Akdeniz, Ege'ye komşu ama Marmara'ya komşu değil. Bu yüzden yine kırmızı olabildi. İç Anadolu'nun komşuları arasında kırmızı ve yeşil vardı, mavi oldu. Doğu Anadolu'nun komşularında kırmızı, mavi ve yeşil vardı, ona sarı kaldı. Dört renkle hiçbir çıkmaza girilmedi ve yedi atamayla çözüm bulundu. Kaba kuvvet ise 16384 kombinasyona bakmıştı.

`f"{bolge:12}"` yazımı, bölge adını 12 karakterlik bir alana yerleştirir. Böylece renkler alt alta hizalı görünür. `global adim` satırı ise fonksiyonun, dışarıda tanımlanmış `adim` değişkenini değiştirebilmesini sağlar.

### Üç renkle: geri izleme çalışırken

Asıl ilginç durum, çözümün olmadığı durumdur. Aynı fonksiyonu üç renkle çağıralım:

```python
adim = 0
print(geri_izleme({}, ["kırmızı", "yeşil", "mavi"]))  # → None
print("atama sayısı:", adim)                          # → atama sayısı: 33
```

Fonksiyon `None` döndürdü, yani çözüm olmadığını kanıtladı. Bunu yaparken yalnızca 33 atama yaptı. Kaba kuvvet aynı sonuca 2187 kombinasyonun hepsine bakarak varmıştı. Geri izleme, çelişkili bir başlangıcın altındaki bütün dalları tek hamlede attığı için çok daha az iş yaptı.

::: tip Akılda tutun
Geri izleme, "kısmi atama zaten bir kısıtı çiğniyorsa, onu tamamlamaya çalışmak boşunadır" fikrine dayanır. Her atamadan sonra kısıtları denetleyin ve çelişen dalı hemen bırakın.
:::

::: warning Geri izlemede atamayı geri almayı unutmak
`del atama[bolge]` satırını silerseniz, başarısız bir denemenin rengi sözlükte kalır. Sonraki denemeler bu hayalet rengi gerçek bir atama sanır ve çözümü olan bir problem için bile `None` dönebilir. Bir değeri denediyseniz ve olmadıysa, o değeri mutlaka geri alın.
:::

## İleri kontrol: çıkmazı önceden görmek

Geri izleme, bir çelişkiyi ancak o değişkene sıra geldiğinde fark eder. Oysa bazen çıkmaz çok daha önce bellidir. Marmara kırmızı, Ege yeşil olduysa, İç Anadolu'nun ikisine de komşu olduğu için tek seçeneği mavidir. Bunu, sıra İç Anadolu'ya gelmeden de bilebiliriz.

**İleri kontrol** (**forward checking**) bu fikri uygular. Algoritma her değişken için kalan değerlerin bir listesini, yani güncel alanı tutar. Bir değişkene değer verildiğinde, henüz boyanmamış komşularının alanından o değeri siler. Bir komşunun alanı boşalırsa, bu atamanın çözüme çıkmayacağı hemen anlaşılır ve bir sonraki değere geçilir.

```python
adim = 0

def ileri_kontrol(bolge, renk, atama, alanlar):
    yeni_alanlar = {b: list(r) for b, r in alanlar.items()}   # alanların kopyası
    yeni_alanlar[bolge] = [renk]
    for komsu in komsular[bolge]:
        if komsu not in atama and renk in yeni_alanlar[komsu]:
            yeni_alanlar[komsu].remove(renk)     # komşu artık bu rengi alamaz
            if not yeni_alanlar[komsu]:          # komşunun hiç rengi kalmadı
                return None
    return yeni_alanlar

def geri_izleme_ik(atama, alanlar):
    global adim
    if len(atama) == len(bolgeler):
        return atama
    bolge = next(b for b in bolgeler if b not in atama)
    for renk in alanlar[bolge]:                  # yalnızca kalan renkleri dene
        yeni_alanlar = ileri_kontrol(bolge, renk, atama, alanlar)
        if yeni_alanlar is None:
            continue                             # bu renk bir komşuyu çıkmaza sokar
        adim += 1
        atama[bolge] = renk
        sonuc = geri_izleme_ik(atama, yeni_alanlar)
        if sonuc is not None:
            return sonuc
        del atama[bolge]
    return None

uc_renk = ["kırmızı", "yeşil", "mavi"]
alanlar = {b: list(uc_renk) for b in bolgeler}   # başta herkesin üç rengi var
print(geri_izleme_ik({}, alanlar))   # → None
print("atama sayısı:", adim)         # → atama sayısı: 21
```

Sonuç yine `None`, ama bu kez 33 yerine 21 atama yapıldı. Fonksiyon alanların bir kopyasıyla çalışır. Böylece geri dönüldüğünde eski alanlar bozulmadan kalır ve "silinen renkleri geri koyma" işi kendiliğinden çözülür.

Aramanın ilk dalını adım adım izleyelim. Renkleri K (kırmızı), Y (yeşil) ve M (mavi) diye kısaltıyoruz:

| Adım | Atama | Alanlarda değişen | Durum |
| --- | --- | --- | --- |
| 1 | Marmara = K | Ege {Y, M}, İç Anadolu {Y, M}, Karadeniz {Y, M} | Devam |
| 2 | Ege = Y | Akdeniz {K, M}, İç Anadolu {M} | Devam |
| 3 | Akdeniz = K | Doğu Anadolu {Y, M}, Güneydoğu {Y, M} | Devam |
| 4 | İç Anadolu = M | Karadeniz {Y}, Doğu Anadolu {Y} | Devam |
| 5 | Karadeniz = Y denenir | Doğu Anadolu {} | Alan boşaldı: bu renk reddedilir |
| 6 | Geri dönülür | Karadeniz'in de İç Anadolu'nun da başka rengi yok | İki seviye yukarı, Akdeniz'e dönülür |
| 7 | Akdeniz = M denenir | İç Anadolu {} | Alan boşaldı: bu renk de reddedilir |

<AiForwardCheckingTraceDiagram />

Beşinci adımda Karadeniz'e yeşil verilmeye çalışıldığında, Doğu Anadolu'nun tek rengi olan yeşil de silinir ve alanı boşalır. Algoritma Karadeniz'i boyamadan bu dalı bırakır. Yedinci adımda Akdeniz'e mavi verilmeye çalışılınca, İç Anadolu'nun tek rengi olan mavi silinir. Bu denemeler sayaca eklenmez, çünkü atama hiç yapılmaz. İleri kontrolün kazancı tam olarak burada: düz geri izleme bu bölgeleri boyayıp ancak bir sonraki seviyede çelişkiyi görürdü.

::: tip Akılda tutun
İleri kontrol, her atamadan sonra komşuların alanından o değeri siler. Bir alan boşaldığı anda geri döner. Çıkmazı, sırası gelmeden görür.
:::

## Hangi değişken önce, hangi değer önce?

Yukarıdaki kod bölgeleri listedeki sırayla seçti ve renkleri de hep aynı sırayla denedi. Oysa bu iki seçim, arama ağacının büyüklüğünü çok etkiler. Bunun için genel amaçlı birkaç sezgi kullanılır. Bir sezgi (**heuristic**), her zaman en iyiyi garanti etmeyen ama çoğu zaman işe yarayan bir kuraldır. Ayrıntısı [Sezgisel arama](./heuristic-search) konusundadır.

**En az kalan değer** (**minimum remaining values**, **MRV**): Önce alanında en az değer kalan değişkeni seçin. Tek seçeneği kalmış bir değişken varsa onu hemen boyamak gerekir. Alanı boşalmış bir değişken varsa, çıkmaz hemen ortaya çıkar. Bu sezgiye "önce başarısız ol" (**fail-first**) ilkesi de denir: başarısız olacaksanız, bunu ağacın tepesinde, ucuza öğrenin.

**Derece sezgisi** (**degree heuristic**): Alanlar eşitse, en çok komşusu olan değişkeni seçin. Türkiye örneğinde başlangıçta bütün alanlar eşittir. Derece sezgisi İç Anadolu'yu seçer, çünkü beş komşusu vardır. İç Anadolu boyandığı anda beş bölgenin alanı birden küçülür.

**En az kısıtlayan değer** (**least constraining value**, **LCV**): Değişkeni seçtikten sonra, komşularının alanından en az değer silen değeri önce deneyin. Değişken seçiminde "önce başarısız ol" denirken, değer seçiminde "önce başarılı olmayı dene" denir. Çünkü yalnızca bir çözüm arıyorsanız, çözüme çıkma olasılığı en yüksek değeri önce denemek mantıklıdır.

| Sezgi | Neyi seçer? | Mantığı |
| --- | --- | --- |
| MRV | En az seçeneği kalan değişkeni | Çıkmaz varsa erken ortaya çıksın |
| Derece | En çok kısıtı olan değişkeni | Bir atama, en çok değişkeni etkilesin |
| LCV | Komşulara en çok seçenek bırakan değeri | Çözüme giden kapıları açık tutsun |

::: tip Akılda tutun
Değişkeni seçerken zoru, değeri seçerken kolayı önce deneyin. Zor değişken çıkmazı erken gösterir. Kolay değer ise çözüme ulaşma şansını artırır.
:::

## Yay tutarlılığı ve AC-3

İleri kontrol, yalnızca yeni boyanan değişkenin komşularına bakar. Komşuların kendi aralarındaki çelişkiyi görmez. İzleme tablosunun 4. adımına dönün: Karadeniz'in alanı {Y}, Doğu Anadolu'nun alanı da {Y} oldu. Bu iki bölge birbirine komşu ve ikisinin de tek seçeneği yeşil. Çözüm olmadığı o an bellidir. Ama ileri kontrol bunu ancak bir adım sonra, Karadeniz'i boyamaya çalışınca gördü.

**Yay tutarlılığı** (**arc consistency**) bu boşluğu kapatır. Burada **yay** (**arc**), kısıt grafındaki bir kenarın yönlü halidir: X'ten Y'ye. Bir X → Y yayı, X'in alanındaki her değer için Y'nin alanında ona uyan en az bir değer varsa tutarlıdır. Uymayan değerler X'in alanından silinir.

Karadeniz {Y} ve Doğu Anadolu {Y} örneğinde Karadeniz → Doğu Anadolu yayına bakalım. Karadeniz yeşil olursa, Doğu Anadolu'nun uyumlu bir değeri kalmaz. Bu yüzden yeşil Karadeniz'in alanından silinir ve alan boşalır. Çıkmaz, hiçbir yeni atama yapılmadan görülmüş olur.

**AC-3** algoritması, Alan Mackworth tarafından 1977'de yayımlandı ve yay tutarlılığını sağlamak için en çok kullanılan yöntemdir. Mantığı basittir:

1. Bütün yayları bir kuyruğa koyun.
2. Kuyruktan bir X → Y yayı alın. X'in alanından, Y'de karşılığı olmayan değerleri silin.
3. X'in alanından bir şey silindiyse, X'e bağlı diğer yayları (Z → X) yeniden kuyruğa ekleyin. Çünkü X'in küçülen alanı onları da etkileyebilir.
4. Kuyruk boşalana kadar devam edin. Bir alan boşalırsa problemin (bu kısmi atamayla) çözümü yoktur.

AC-3 bazen problemi tek başına çözer: her alan tek değere iner. Kolay sudoku bulmacalarının çoğu böyledir. Zor durumlarda ise geri izlemeyle birlikte kullanılır. Her atamadan sonra AC-3 çalıştırılır ve buna **kısıt yayılımı** (**constraint propagation**) denir: bir değişkendeki değişiklik, kısıtlar üzerinden grafın uzak köşelerine yayılır.

::: tip Akılda tutun
İleri kontrol "yeni atama komşuları nasıl etkiledi?" diye sorar. Yay tutarlılığı bir adım öteye gider: "komşuların küçülen alanları, onların komşularını nasıl etkiledi?"
:::

## Yerel arama: tam bir atamadan başlamak

Geri izleme boş bir atamadan başlar ve değişkenleri birer birer doldurur. Tam tersi bir yol da vardır: her değişkene rastgele bir değer verilmiş tam bir atamadan başlamak ve onu adım adım düzeltmek. Bu fikir [Sezgisel arama](./heuristic-search) konusundaki yerel aramanın (**local search**) bir uygulamasıdır.

En bilinen yöntem **en az çakışma** (**min-conflicts**) yöntemidir. Her adımda, bir kısıtı çiğneyen değişkenlerden biri seçilir. Ona, en az kısıtı çiğneyeceği değer verilir. Bu işlem bütün kısıtlar sağlanana ya da deneme sınırına ulaşılana kadar sürer.

En az çakışma, çok büyük problemlerde şaşırtıcı derecede hızlı olabilir. Steven Minton ve arkadaşlarının 1990'da yayımlanan çalışmasına göre, iyi bir başlangıç atamasıyla bir milyon vezirli bulmaca bile yaklaşık 50 değişiklikle çözülür. Aynı yöntem Hubble Uzay Teleskobu'nun gözlem takvimini hazırlamakta da kullanıldı. Ayrıca bir çözüm küçük bir değişiklikle bozulduğunda, örneğin bir uçuş takviminde bir uçak arızalandığında, sıfırdan başlamak yerine mevcut çözümü onarmayı sağlar.

::: warning Yerel arama "çözüm yok" diyemez
En az çakışma, bir çözüm bulamadığında bunun nedeni çözümün olmaması mı, yoksa aramanın yerel bir tuzağa takılması mı, bilemez. Yerel arama **tam** (**complete**) değildir. Türkiye'yi üç renkle boyamaya çalışan bir yerel arama sonsuza kadar uğraşır. Geri izleme ise aynı soruya 21 atamayla kesin bir "yok" cevabı verdi.
:::

## Gerçek hayatta kısıt sağlama

CSP kalıbı, yapay zekanın en çok kullanılan araçlarından biridir. Çoğu zaman "yapay zeka" diye anılmaz bile, çünkü sessizce çalışır:

- **Takvim ve vardiya planlama:** Okulların ders programları, hastanelerin nöbet çizelgeleri, havayollarının ekip planları. Değişkenler dersler ya da vardiyalardır, kısıtlar kişilerin ve salonların aynı anda iki yerde olamamasıdır.
- **Ürün yapılandırma** (**product configuration**): Bir bilgisayar ya da araba siparişinde, seçilen parçaların birbirine uyması gerekir. "Bu motor bu şanzımanla satılmaz" bir kısıttır.
- **Kaynak atama:** Hangi görevin hangi makinede, hangi sırayla çalışacağı.
- **Bulmacalar ve oyunlar:** Sudoku, kakuro ve çapraz bulmaca üreticileri.
- **Planlama:** [Planlama sistemleri](./planning-systems) konusunda göreceğiniz planlama problemleri de belli bir plan uzunluğu için bir CSP'ye çevrilip çözülebilir.

Bu alanlarda çoğu zaman sıfırdan algoritma yazılmaz. Kısıt çözücü (**constraint solver**) denen hazır kütüphaneler kullanılır. Siz değişkenleri, alanları ve kısıtları tanımlarsınız. Geri izleme, kısıt yayılımı ve sezgileri çözücü yürütür. Bu bölümde algoritmaları kendimiz yazdık, çünkü amaç çözücünün içinde ne olduğunu anlamaktır.

::: warning Modeldeki eksik kısıt, yanlış çözüm üretir
Algoritma yalnızca yazdığınız kısıtları bilir. `komsular` sözlüğünde bir sınırı unutursanız, örneğin Akdeniz ile Doğu Anadolu'yu komşu yazmazsanız, kod bu iki bölgeyi aynı renge boyayan bir "çözüm" döndürür ve hiçbir hata vermez. Bir çözüm bulunduğunda, onu modelden bağımsız bir yolla, örneğin gerçek haritaya bakarak denetleyin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Kısıt sağlama problemi | Constraint satisfaction problem (CSP) | Değişkenler, alanlar ve kısıtlarla tanımlanan problem |
| Değişken | Variable | Değer verilmesi gereken şey |
| Alan | Domain | Bir değişkenin alabileceği değerlerin kümesi |
| Kısıt | Constraint | Değişkenlerin birlikte alabileceği değerleri sınırlayan kural |
| Atama | Assignment | Değişkenlere değer verilmesi |
| Tutarlı / tam atama | Consistent / complete assignment | Kısıt çiğnemeyen / her değişkene değer veren atama |
| Tekli, ikili, global kısıt | Unary, binary, global constraint | Bir, iki ya da çok değişkeni bağlayan kısıt |
| Katı / esnek kısıt | Hard / soft constraint | Mutlaka sağlanması gereken / tercih niteliğindeki kısıt |
| Kısıt grafı | Constraint graph | Düğümleri değişken, kenarları kısıt olan graf |
| Üret ve sına | Generate and test | Bütün kombinasyonları tek tek deneyen kaba kuvvet yöntemi |
| Geri izleme araması | Backtracking search | Değişkenlere birer birer değer verip çelişkide geri dönen arama |
| İleri kontrol | Forward checking | Atamadan sonra komşuların alanından değeri silen yöntem |
| En az kalan değer | Minimum remaining values (MRV) | Alanı en küçük değişkeni önce seçen sezgi |
| En az kısıtlayan değer | Least constraining value (LCV) | Komşulara en çok seçenek bırakan değeri önce deneyen sezgi |
| Yay tutarlılığı | Arc consistency | Her değerin, komşu değişkende uyumlu bir karşılığı olması |
| Kısıt yayılımı | Constraint propagation | Alan küçülmelerinin kısıtlar üzerinden yayılması |
| En az çakışma | Min-conflicts | Tam atamayı adım adım onaran yerel arama yöntemi |

## Özet

::: tip Özet
- Kısıt sağlama problemi üç parçadan oluşur: değişkenler, alanlar ve kısıtlar. Çözüm, bütün kısıtları sağlayan tam bir atamadır.
- CSP'de durumun içi algoritmaya açıktır. Bu yüzden algoritma, çelişen kısmi atamaları erkenden bırakabilir.
- Kısıt grafı, hangi değişkenlerin birbirini etkilediğini gösterir. Türkiye'nin bölgeleri grafındaki beşli halka, üç rengin neden yetmediğini açıklar.
- Kaba kuvvet dⁿ kombinasyon dener ve büyük problemlerde işe yaramaz.
- Geri izleme, değişkenlere birer birer değer verir ve çelişkide geri döner. İleri kontrol, çıkmazı komşuların alanı boşaldığı anda görür.
- MRV ve derece sezgileri zor değişkeni, LCV ise kolay değeri önce seçer.
- AC-3, yay tutarlılığını sağlayarak alanları küçültür ve bazen problemi tek başına çözer.
- En az çakışma gibi yerel arama yöntemleri büyük problemlerde hızlıdır, ama "çözüm yok" diyemez.
:::

## Kaynaklar

- [Wikipedia: Constraint satisfaction problem](https://en.wikipedia.org/wiki/Constraint_satisfaction_problem)
- [Wikipedia: AC-3 algorithm](https://en.wikipedia.org/wiki/AC-3_algorithm)
- [Wikipedia: Four color theorem](https://en.wikipedia.org/wiki/Four_color_theorem)
- [Wikipedia: Min-conflicts algorithm](https://en.wikipedia.org/wiki/Min-conflicts_algorithm)
- [Russell ve Norvig, Artificial Intelligence: A Modern Approach, kitap sitesi](https://aima.cs.berkeley.edu/)
- [Python belgeleri: itertools.product](https://docs.python.org/3/library/itertools.html#itertools.product)
