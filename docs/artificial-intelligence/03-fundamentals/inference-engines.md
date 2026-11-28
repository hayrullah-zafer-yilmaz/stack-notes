---
title: Çıkarım motorları (Inference Engines)
description: Çıkarım motorunun tanımı ve bilgi tabanından ayrılması, modus ponens ve kesin cümleler, örnek bir hayvan tanıma bilgi tabanı, Python ile ileri zincirleme motoru ve tur tur izlenmesi, Python ile geri zincirleme motoru, kullanıcıya soru sorma ve döngü koruması, iki yöntemin karşılaştırılması, değişkenli kurallar ve eşleştirme, Rete algoritması, açıklama üretme, doğruluk ve tamlık, olumsuzlamanın başarısızlık olarak yorumlanması.
---

# Çıkarım motorları (Inference Engines)

Bir bilgi tabanı tek başına bir kitaplık gibidir: içinde çok şey yazılıdır ama kimse okumazsa hiçbir soru yanıtlanmaz. **Çıkarım motoru** (**inference engine**), bilgi tabanındaki olguları ve kuralları okuyup onlardan yeni sonuçlar üreten bileşendir. Bu sayfada çıkarım motorlarının iki temel çalışma biçimini, **ileri zincirleme** (**forward chaining**) ve **geri zincirleme** (**backward chaining**) yöntemlerini, Python'da sıfırdan yazarak ve adım adım izleyerek göreceksiniz.

::: info Bu konuda
- Çıkarım motoru nedir, neden bilgi tabanından ayrı tutulur?
- Temel çıkarım adımı: modus ponens
- Örnek bilgi tabanı: hayvan tanıma kuralları
- İleri zincirleme: algoritma, Python motoru ve tur tur iz
- Geri zincirleme: algoritma, Python motoru, hedef ağacı
- Kullanıcıya soru sorma ve sonsuz döngüye karşı koruma
- İki yöntemin karşılaştırılması ve gerçek sistemler
- Değişkenli kurallar ve eşleştirme
- Verimlilik: Rete algoritması
- Açıklama üretme, doğruluk ve tamlık, olumsuzlama tuzağı
:::

## Çıkarım motoru nedir?

Bir aşçı ile yemek kitabını düşünün. Kitapta tarifler yazılıdır; aşçı ise tarifleri okuyup elindeki malzemelere uygular. Aynı aşçı farklı bir kitapla bambaşka yemekler yapabilir, aynı kitap da farklı bir aşçının elinde yine işe yarar.

Bilgiye dayalı sistemlerde de aynı ayrım vardır:

- **Bilgi tabanı** (**knowledge base**): Alana özgü bilgiyi tutar. **Olgulardan** (**fact**), yani doğru kabul edilen tek tek bilgilerden ("hayvanın kılı var") ve **kurallardan** (**rule**), yani "EĞER ... İSE ..." biçimindeki genellemelerden ("EĞER kılı varsa İSE memelidir") oluşur. Yemek kitabıdır.
- **Çıkarım motoru**: Alandan bağımsızdır. Kuralları olgulara uygulayıp yeni olgular üretir. Aşçıdır.
- **Çalışma belleği** (**working memory**): Motorun o an bildiği bütün olguların tutulduğu yerdir. Başlangıçta yalnızca verilen olguları içerir, çıkarım ilerledikçe büyür.

Bu ayrımın büyük bir pratik yararı vardır. 1970'lerde Stanford'da geliştirilen tıbbi teşhis sistemi MYCIN'in kuralları çıkarıldığında geriye boş bir motor kaldı. Bu boş motor, başka alanların kurallarıyla doldurularak yeni uzman sistemler kurmak için kullanıldı. Kurallarından ayrılmış böyle motorlara **uzman sistem kabuğu** (**expert system shell**) denir. Uzman sistemlerin genel mimarisi [Uzman sistemler](./expert-systems), kuralların yapısı ve çalışma döngüsü ise [Kural tabanlı sistemler](./rule-based-systems) konusunda anlatılır. Bu sayfa motorun kendisine odaklanır.

::: tip Akılda tutun
Bilgi tabanı "ne biliniyor?" sorusunu, çıkarım motoru "bilinenlerden ne çıkar?" sorusunu yanıtlar. Motor alandan bağımsızdır; değişen yalnızca kurallardır.
:::

## Temel adım: modus ponens

Bütün kural tabanlı çıkarım, tek bir mantık kuralının tekrar tekrar uygulanmasına dayanır. Latince adıyla **modus ponens**:

```text
Kural:  EĞER A İSE B
Olgu:   A
-----------------------
Sonuç:  B
```

"EĞER hayvanın kılı varsa İSE hayvan memelidir" kuralını ve "hayvanın kılı var" olgusunu biliyorsanız, "hayvan memelidir" sonucuna varırsınız. Bu kadar basit. Modus ponens'in mantıktaki yeri ve neden her zaman doğru sonuç verdiği [Tümdengelimli akıl yürütme](./deductive-reasoning) ve [Mantıksal akıl yürütme](./logical-reasoning) konularında anlatılır.

Bu sayfadaki kuralların hepsi aynı biçimdedir: birkaç koşul **VE** ile bağlanır, tek bir sonuç çıkar. "EĞER memeli VE et yer İSE etçil." Mantıkta bu biçimdeki kurallara **kesin cümle** (**definite clause**) denir. Kesin cümleler, "VEYA" ve "DEĞİL" içeren genel mantık formüllerinden daha az şey söyler. Ama karşılığında çok hızlı ve güvenilir çıkarım yapılmasına izin verir. Uzman sistemlerin ve Prolog dilinin büyük bölümü bu biçimle çalışır.

## Örnek bilgi tabanı

Sayfa boyunca aynı küçük bilgi tabanını kullanacağız. Bir hayvanın gözlenen özelliklerinden ne olduğunu bulmaya çalışan yedi kural:

| Ad | EĞER | İSE |
| --- | --- | --- |
| K1 | tüyü var | kuş |
| K2 | uçar VE yumurtlar | kuş |
| K3 | kılı var | memeli |
| K4 | memeli VE et yer | etçil |
| K5 | etçil VE sarı-kahverengi VE koyu benekli | çita |
| K6 | etçil VE sarı-kahverengi VE siyah çizgili | kaplan |
| K7 | kuş VE uçamaz VE boynu uzun | devekuşu |

Python'da her kuralı üç elemanlı bir demet olarak yazıyoruz: kuralın adı, koşulların listesi ve sonuç:

```python
kurallar = [
    ("K1", ["tüyü var"], "kuş"),
    ("K2", ["uçar", "yumurtlar"], "kuş"),
    ("K3", ["kılı var"], "memeli"),
    ("K4", ["memeli", "et yer"], "etçil"),
    ("K5", ["etçil", "sarı-kahverengi", "koyu benekli"], "çita"),
    ("K6", ["etçil", "sarı-kahverengi", "siyah çizgili"], "kaplan"),
    ("K7", ["kuş", "uçamaz", "boynu uzun"], "devekuşu"),
]
```

Bazı sonuçların ("memeli", "etçil", "kuş") başka kuralların koşulu olduğuna dikkat edin. Kurallar böylece birbirine **zincirlenir**: K3'ün sonucu K4'ün, K4'ün sonucu K5'in girdisidir. Bu zinciri hangi uçtan izlediğiniz, motorun iki temel çalışma biçimini belirler.

## İleri zincirleme

**İleri zincirleme** (**forward chaining**), bilinen olgulardan başlar ve kuralları uygulayarak ileriye, yeni olgulara doğru ilerler. Hangi kuralların çalışacağını eldeki veri belirlediği için bu yönteme **veri güdümlü** (**data-driven**) çıkarım da denir.

Algoritma şöyledir:

1. Koşullarının hepsi çalışma belleğinde bulunan, sonucu ise henüz bilinmeyen kuralları bul. Bu işe **eşleştirme** (**matching**) denir.
2. Böyle bir kural yoksa dur.
3. Bulunan kuralları **ateşle** (**fire**): Sonuçlarını çalışma belleğine ekle.
4. Birinci adıma dön.

<AiForwardChainingDiagram />

### Python ile ileri zincirleme motoru

```python
def ileri_zincirleme(olgular, kurallar):
    olgular = set(olgular)          # çalışma belleği
    tur = 0
    while True:
        tur += 1
        # 1. Eşleştir: bu turun başında koşulları tutan kuralları bul
        yeniler = []
        for ad, kosullar, sonuc in kurallar:
            if sonuc not in olgular and all(k in olgular for k in kosullar):
                yeniler.append((ad, sonuc))
        # 2. Ateşlenecek kural yoksa dur
        if not yeniler:
            print(f"Tur {tur}: ateşlenecek kural yok, dur.")
            return olgular
        # 3. Ateşle: sonuçları çalışma belleğine ekle
        for ad, sonuc in yeniler:
            print(f"Tur {tur}: {ad} ateşlendi → {sonuc}")
            olgular.add(sonuc)

baslangic = ["kılı var", "et yer", "sarı-kahverengi", "koyu benekli"]
sonuc = ileri_zincirleme(baslangic, kurallar)
print("çita" in sonuc)
```

Çıktı:

```text
Tur 1: K3 ateşlendi → memeli
Tur 2: K4 ateşlendi → etçil
Tur 3: K5 ateşlendi → çita
Tur 4: ateşlenecek kural yok, dur.
True
```

Kodun kalbi tek bir satırdır: `all(k in olgular for k in kosullar)`. `all(...)`, verilen koşulların hepsi doğruysa `True` döndürür; yani "bu kuralın her koşulu çalışma belleğinde var mı?" sorusunu sorar. `sonuc not in olgular` kısmı ise sonucu zaten bilinen kuralların tekrar tekrar ateşlenmesini engeller.

Motor her turda önce **bütün** uygun kuralları bulur, sonra hepsini birlikte ateşler. Böylece bir turda eklenen olgu, aynı turdaki diğer kuralları etkilemez ve kuralların listedeki sırası sonucu değiştirmez. Turları izleyelim:

| Tur | Turun başındaki olgular | Koşulları tutan kurallar | Eklenen |
| --- | --- | --- | --- |
| 1 | kılı var, et yer, sarı-kahverengi, koyu benekli | K3 (kılı var) | memeli |
| 2 | + memeli | K4 (memeli, et yer) | etçil |
| 3 | + etçil | K5 (etçil, sarı-kahverengi, koyu benekli) | çita |
| 4 | + çita | yok | Motor durur |

K6 hiç ateşlenmedi, çünkü "siyah çizgili" olgusu yoktu. K1, K2 ve K7 de ateşlenmedi; bu hayvan hakkında kuşla ilgili hiçbir bilgi verilmemişti.

### İleri zincirlemenin özellikleri

- **Her zaman durur.** Her tur en az bir yeni olgu ekler ve kuralların üretebileceği olgu sayısı sonludur (en çok kural sayısı kadar). Bu yüzden döngü sonsuza kadar sürmez.
- **Bütün sonuçları üretir.** Motor durduğunda, kurallardan çıkarılabilecek her şey çalışma belleğindedir. Bu, istenen sonucun yanında istenmeyen pek çok sonucun da üretilmesi demektir.
- **Yeni veriye hemen tepki verir.** Çalışma belleğine bir olgu eklendiğinde, ona bağlı kurallar bir sonraki turda ateşlenir. Bu yüzden izleme ve alarm sistemleri için çok uygundur: "Sıcaklık 90 derecenin üstüne çıktıysa VE soğutma kapalıysa İSE alarm ver."

Gerçek sistemlerde aynı turda birden fazla kural ateşlenmeye hazır olduğunda hangisinin önce çalışacağı önemli olabilir. Özellikle kurallar olgu silen ya da dışarıda bir eylem yapan işler yapıyorsa, sıra sonucu değiştirir. Bu seçime **çatışma çözümü** (**conflict resolution**) denir ve [Kural tabanlı sistemler](./rule-based-systems) konusunda anlatılır.

İleri zincirlemenin en bilinen tarihsel örneği, Carnegie Mellon Üniversitesi'nde Digital Equipment Corporation (DEC) için geliştirilen **R1** (sonraki adıyla **XCON**) sistemidir. XCON, müşterinin siparişinden yola çıkıp bir VAX bilgisayarının hangi parçalarla nasıl kurulacağını ileri zincirlemeyle belirliyordu. OPS5 adlı kural dilinde yazılmıştı. Ayrıntılar [Uzman sistemler](./expert-systems) konusundadır.

::: tip Akılda tutun
İleri zincirleme "elimde bu olgular var, bunlardan ne çıkar?" diye sorar. Veriden başlar, yeni bir şey çıkmayana kadar kuralları ateşler ve çıkarılabilecek her şeyi üretir.
:::

## Geri zincirleme

**Geri zincirleme** (**backward chaining**) ters yönden başlar: Kanıtlanmak istenen bir **hedeften** (**goal**) yola çıkar ve "bu hedefi hangi kural verir, o kuralın koşulları doğru mu?" diye sorarak geriye, olgulara doğru ilerler. Hangi kuralların kullanılacağını hedef belirlediği için bu yönteme **hedef güdümlü** (**goal-driven**) çıkarım da denir.

Bir dedektif gibi düşünün. "Katil uşak mı?" sorusuyla başlar ve bu hipotezi doğrulamak için hangi kanıtlara ihtiyacı olduğunu sorar. Bütün olası sonuçları değil, yalnızca sorduğu soruyla ilgili kanıtları araştırır.

Bir hedefi kanıtlama algoritması şöyledir:

1. Hedef zaten bilinen bir olguysa, kanıtlanmıştır.
2. Değilse, sonucu bu hedef olan kuralları bul.
3. Her biri için, kuralın koşullarını birer **alt hedef** (**subgoal**) olarak aynı yöntemle kanıtlamaya çalış.
4. Bir kuralın bütün koşulları kanıtlanırsa hedef de kanıtlanmıştır. Hiçbir kural işe yaramazsa hedef kanıtlanamaz.

Üçüncü adımda algoritma kendini çağırır: bir alt hedefi kanıtlamak, yine aynı dört adımdır. Bu yüzden geri zincirleme doğal olarak **özyinelemeli** (**recursive**), yani kendi kendini çağıran bir fonksiyonla yazılır.

<AiBackwardChainingDiagram />

### Python ile geri zincirleme motoru

```python
def geri_zincirleme(hedef, olgular, kurallar, derinlik=0):
    girinti = "  " * derinlik                    # izi okunaklı yapmak için
    if hedef in olgular:                         # 1. bilinen olgu mu?
        print(f"{girinti}{hedef}: bilinen olgu ✓")
        return True
    for ad, kosullar, sonuc in kurallar:         # 2. hedefi veren kuralları dene
        if sonuc != hedef:
            continue
        print(f"{girinti}{hedef}: {ad} denenecek, koşullar {kosullar}")
        # 3. Bütün koşulları alt hedef olarak kanıtla
        if all(geri_zincirleme(k, olgular, kurallar, derinlik + 1) for k in kosullar):
            print(f"{girinti}{hedef}: {ad} ile kanıtlandı ✓")
            return True
    print(f"{girinti}{hedef}: kanıtlanamadı ✗")  # 4. hiçbir kural işe yaramadı
    return False

olgular = {"kılı var", "et yer", "sarı-kahverengi", "koyu benekli"}
print(geri_zincirleme("kaplan", olgular, kurallar))
print()
print(geri_zincirleme("çita", olgular, kurallar))
```

Çıktı:

```text
kaplan: K6 denenecek, koşullar ['etçil', 'sarı-kahverengi', 'siyah çizgili']
  etçil: K4 denenecek, koşullar ['memeli', 'et yer']
    memeli: K3 denenecek, koşullar ['kılı var']
      kılı var: bilinen olgu ✓
    memeli: K3 ile kanıtlandı ✓
    et yer: bilinen olgu ✓
  etçil: K4 ile kanıtlandı ✓
  sarı-kahverengi: bilinen olgu ✓
  siyah çizgili: kanıtlanamadı ✗
kaplan: kanıtlanamadı ✗
False

çita: K5 denenecek, koşullar ['etçil', 'sarı-kahverengi', 'koyu benekli']
  etçil: K4 denenecek, koşullar ['memeli', 'et yer']
    memeli: K3 denenecek, koşullar ['kılı var']
      kılı var: bilinen olgu ✓
    memeli: K3 ile kanıtlandı ✓
    et yer: bilinen olgu ✓
  etçil: K4 ile kanıtlandı ✓
  sarı-kahverengi: bilinen olgu ✓
  koyu benekli: bilinen olgu ✓
çita: K5 ile kanıtlandı ✓
True
```

Girinti, alt hedeflerin derinliğini gösterir: Her alt hedef iki boşluk daha içeriden yazılır. Böylece çıktı, yukarıdaki hedef ağacının metin halidir.

"Kaplan mı?" sorusunun izini okuyalım. Motor kaplanı veren tek kural olan K6'yı buldu. K6'nın ilk koşulu "etçil" bir olgu değildi, bu yüzden onu veren K4'e indi. K4'ün ilk koşulu "memeli" için K3'e indi ve "kılı var" olgusunu buldu. Bu başarı yukarı taşındı: memeli kanıtlandı, "et yer" bir olguydu, etçil kanıtlandı. "sarı-kahverengi" de bir olguydu. Ama "siyah çizgili" ne bir olguydu ne de onu veren bir kural vardı. Bu yüzden K6 başarısız oldu ve kaplan hedefi kanıtlanamadı.

"Çita mı?" sorusu aynı yolu izledi, ama son koşul "koyu benekli" bir olgu olduğu için K5 başarılı oldu.

Bir şeye dikkat edin: Geri zincirleme **K1, K2 ve K7'ye hiç bakmadı**. Kuşla ilgili kurallar, sorulan hedefle ilgisiz olduğu için hiç denenmedi. Büyük bir bilgi tabanında bu, çok büyük bir zaman kazancıdır.

::: tip Akılda tutun
Geri zincirleme "şu hedef doğru mu?" diye sorar. Hedeften başlar, onu veren kuralların koşullarını alt hedef yapar ve yalnızca soruyla ilgili kuralları dener.
:::

### Bilinmeyeni kullanıcıya sormak

Geri zincirlemenin önemli bir avantajı daha vardır: Hangi bilgiye ihtiyaç duyduğunu tam olarak bilir. Bir alt hedef ne bilinen bir olguysa ne de onu veren bir kural varsa, motor bu bilgiyi **kullanıcıya sorabilir**. MYCIN gibi teşhis sistemleri böyle çalışıyordu: Bütün test sonuçlarını baştan istemek yerine, yalnızca o anki hipotez için gereken soruları soruyordu.

Aşağıdaki sürüm, kullanıcının yanıtlarını taklit eden bir sözlük kullanıyor. Gerçek bir programda burada `input()` ile kullanıcıya soru sorulurdu:

```python
kullanici_cevaplari = {"tüyü var": False, "kılı var": True, "et yer": True,
                       "sarı-kahverengi": True, "koyu benekli": True}
sorulanlar = []

def sonucu_olan_kural_var_mi(hedef):
    return any(sonuc == hedef for _, _, sonuc in kurallar)

def kanitla(hedef, bilinen):
    if hedef in bilinen:                       # daha önce kanıtlandı ya da soruldu
        return bilinen[hedef]
    if not sonucu_olan_kural_var_mi(hedef):    # kural yok: kullanıcıya sor
        sorulanlar.append(hedef)
        bilinen[hedef] = kullanici_cevaplari.get(hedef, False)
        return bilinen[hedef]
    for _, kosullar, sonuc in kurallar:
        if sonuc == hedef and all(kanitla(k, bilinen) for k in kosullar):
            bilinen[hedef] = True
            return True
    bilinen[hedef] = False
    return False

bilinen = {}
for hayvan in ["kuş", "çita"]:
    print(hayvan, kanitla(hayvan, bilinen))
print(sorulanlar)
```

Çıktı:

```text
kuş False
çita True
['tüyü var', 'uçar', 'kılı var', 'et yer', 'sarı-kahverengi', 'koyu benekli']
```

Üç şey dikkat çekiyor:

1. **Yalnızca gereken sorular soruldu.** "yumurtlar" hiç sorulmadı. K2'nin ilk koşulu "uçar" yanlış çıkınca `all(...)` kalan koşullara bakmadan durdu. Python'da `all` ve `any`, sonucu belli olur olmaz durur; buna **kısa devre** (**short-circuit**) değerlendirmesi denir.
2. **"uçar" sözlükte yoktu**, bu yüzden `.get(hedef, False)` onu `False` saydı. Gerçek bir sistemde kullanıcı "bilmiyorum" diyebilmelidir; bu, [Bilgi temsili](./knowledge-representation) konusundaki kapalı ve açık dünya ayrımının bir başka görünüşüdür.
3. **Hiçbir soru iki kez sorulmadı.** `bilinen` sözlüğü hem kanıtlanan sonuçları hem kullanıcı yanıtlarını saklar. "çita" hedefi araştırılırken, daha önce yanıtlanmış bir soru gelseydi yeniden sorulmayacaktı. Bir kez hesaplanan sonucu saklayıp yeniden kullanmaya **ezberleme** (**memoization**) denir.

### Sonsuz döngü tehlikesi

Kurallar birbirine kapalı bir halka oluşturursa, saf geri zincirleme sonsuza kadar döner:

```python
dongulu_kurallar = [
    ("D1", ["yağmur yağdı"], "zemin ıslak"),
    ("D2", ["zemin ıslak"], "yağmur yağdı"),
]

def saf_geri_zincirleme(hedef, olgular, kurallar):
    if hedef in olgular:
        return True
    for _, kosullar, sonuc in kurallar:
        if sonuc == hedef and all(saf_geri_zincirleme(k, olgular, kurallar) for k in kosullar):
            return True
    return False

saf_geri_zincirleme("zemin ıslak", set(), dongulu_kurallar)
# ✗ RecursionError: maximum recursion depth exceeded
```

"Zemin ıslak mı?" sorusu için motor D1'i dener ve "yağmur yağdı mı?" diye sorar. Bunun için D2'yi dener ve yeniden "zemin ıslak mı?" diye sorar. Fonksiyon kendini durmadan çağırır. Python, iç içe çağrı sayısı bir sınırı aşınca (varsayılan olarak 1000 civarı) `RecursionError` hatası verir.

Çözüm, o an kanıtlanmaya çalışılan hedefleri bir kenarda tutmak ve aynı hedef yeniden gelirse o yolu başarısız saymaktır:

```python
def geri_zincirleme(hedef, olgular, kurallar, yoldakiler=()):
    if hedef in olgular:
        return True
    if hedef in yoldakiler:          # bu hedef zaten araştırılıyor: halka var
        return False
    for _, kosullar, sonuc in kurallar:
        if sonuc == hedef and all(
            geri_zincirleme(k, olgular, kurallar, yoldakiler + (hedef,))
            for k in kosullar
        ):
            return True
    return False

print(geri_zincirleme("zemin ıslak", set(), dongulu_kurallar))  # → False
```

`yoldakiler`, kökten şu anki hedefe kadar olan hedeflerin demetidir. Her alt hedefe inerken mevcut hedef bu demete eklenir. "zemin ıslak" ikinci kez geldiğinde demette bulunduğu için o yol kesildi ve sonuç `False` oldu. Bu doğru yanıttır: Hiçbir olgu olmadan, birbirini gerektiren iki kural tek başına hiçbir şeyi kanıtlayamaz.

::: warning Döngülü kurallar ve geri zincirleme
Kural tabanları büyüdükçe, farklı kişilerin yazdığı kurallar fark edilmeden halka oluşturabilir: A için B, B için C, C için A. Döngü koruması olmayan bir geri zincirleme motoru bu durumda takılır ya da çöker. Prolog gibi diller de varsayılan olarak bu korumayı yapmaz. Motorunuzda araştırılan hedefleri izleyin ya da kurallarınızı halka içermeyecek biçimde düzenleyin. İleri zincirleme ise bu sorundan etkilenmez; çünkü sonucu zaten bilinen bir kuralı yeniden ateşlemez.
:::

## İki yöntemin karşılaştırılması

| | İleri zincirleme | Geri zincirleme |
| --- | --- | --- |
| Başlangıç noktası | Bilinen olgular | Kanıtlanacak hedef |
| Yön | Olgulardan sonuçlara | Hedeften olgulara |
| Diğer adı | Veri güdümlü | Hedef güdümlü |
| Ne üretir? | Çıkarılabilecek bütün sonuçları | Yalnızca sorulan hedefin yanıtını |
| Gereksiz iş | Hedefle ilgisiz sonuçlar da üretilir | Yalnızca hedefle ilgili kurallar denenir |
| Eksik bilgi | Başta verilen olgularla yetinir | Gereken bilgiyi kullanıcıya sorabilir |
| Döngülü kurallar | Sorun çıkmaz | Koruma gerekir |
| Uygun olduğu işler | İzleme, alarm, yapılandırma, planlama | Teşhis, sınıflandırma, soru yanıtlama |
| Tarihsel örnek | R1/XCON (OPS5 ile) | MYCIN, Prolog |

Hangisini seçeceğinizi belirleyen soru şudur: **Elinizde olgular mı var, yoksa bir soru mu?**

- Bir fabrikadaki sensörler sürekli veri gönderiyor ve "bu verilerden hangi alarmlar çıkar?" diye soruyorsanız, ileri zincirleme doğal seçimdir.
- Bir doktor "bu hasta X hastalığına mı yakalanmış?" diye soruyorsa ve testleri tek tek istemek pahalıysa, geri zincirleme doğal seçimdir.

Pek çok gerçek sistem ikisini birlikte kullanır. Örneğin önce ileri zincirlemeyle eldeki verilerden olası hipotezler üretilir, sonra her hipotez geri zincirlemeyle sınanır.

Hazır araçlardan **CLIPS**, NASA'nın Johnson Uzay Merkezi'nde 1985'te geliştirilmeye başlanan ve 1996'dan beri kamu malı olan bir kural dilidir; ileri zincirleme ile çalışır. Alain Colmerauer ve Philippe Roussel'in 1972 civarında Fransa'da Marsilya'da geliştirdiği **Prolog** ise geri zincirlemeyi bir programlama dilinin çalışma biçimi haline getirir: Bir Prolog programı çalıştırmak, bir hedefi kurallar ve olgular üzerinden derinlik öncelikli olarak kanıtlamaya çalışmaktır. Derinlik öncelikli aramanın kendisi [Derinlik öncelikli arama](./depth-first-search) konusunda anlatılır.

::: tip Akılda tutun
Olgular geliyor ve sonuçlarını merak ediyorsanız ileri, belirli bir soruyu yanıtlamak istiyorsanız geri zincirleme kullanın. Çoğu gerçek sistem ikisini birleştirir.
:::

## Değişkenli kurallar

Şimdiye kadarki kurallar tek bir hayvan hakkındaydı: "kılı var" olgusu kimin kılının olduğunu söylemiyordu. Gerçek bilgi tabanlarında kurallar **değişken** (**variable**) içerir ve birçok nesneye birden uygulanır:

```text
EĞER ?x'in ebeveyni ?y VE ?y'nin ebeveyni ?z İSE ?x'in büyük ebeveyni ?z
```

Bu kuralı uygulamak için motorun, olgulardaki adları değişkenlere tutarlı biçimde yerleştirmesi gerekir: ilk koşulda `?y` Ahmet olduysa, ikinci koşulda da Ahmet olmalıdır. Bu işe **eşleştirme** ya da mantıktaki genel adıyla **birleştirme** (**unification**) denir. Olgular, [Bilgi grafları](./knowledge-graphs) konusundaki üçlüler biçimindedir:

```python
olgular = {
    ("Zeynep", "ebeveyni", "Ahmet"),
    ("Ahmet", "ebeveyni", "Fatma"),
}

kural_kosullari = [("?x", "ebeveyni", "?y"), ("?y", "ebeveyni", "?z")]
kural_sonucu = ("?x", "büyük ebeveyni", "?z")

def eslestir(kalip, olgu, baglar):
    # Kalıbı olguyla karşılaştır; tutarlıysa genişletilmiş bağları döndür
    baglar = dict(baglar)
    for k, o in zip(kalip, olgu):
        if k.startswith("?"):                  # değişken
            if baglar.get(k, o) != o:          # daha önce başka bir değere bağlandıysa uyuşmaz
                return None
            baglar[k] = o
        elif k != o:                           # sabit ve eşit değil
            return None
    return baglar

def tum_baglar(kosullar, baglar=None):
    # Bütün koşulları sırayla sağlayan bütün değişken bağlarını bul
    baglar = baglar or {}
    if not kosullar:
        return [baglar]
    sonuc = []
    for olgu in olgular:
        yeni = eslestir(kosullar[0], olgu, baglar)
        if yeni is not None:
            sonuc += tum_baglar(kosullar[1:], yeni)
    return sonuc

for b in tum_baglar(kural_kosullari):
    print(b, "→", tuple(b.get(p, p) for p in kural_sonucu))
# → {'?x': 'Zeynep', '?y': 'Ahmet', '?z': 'Fatma'} → ('Zeynep', 'büyük ebeveyni', 'Fatma')
```

`eslestir`, bir kalıbı bir olguyla parça parça karşılaştırır. Soru işaretiyle başlayan parçalar değişkendir. Bir değişken ilk kez görülüyorsa olgudaki değere bağlanır. Daha önce bağlandıysa, aynı değeri taşımak zorundadır. `tum_baglar` ise ilk koşulu sağlayan her olgu için kalan koşulları aynı bağlarla dener.

Program `?y`'yi Ahmet'e bağlayan tek tutarlı eşleşmeyi buldu ve kuralın sonucunu bu bağlarla doldurdu: Zeynep'in büyük ebeveyni Fatma'dır. Bir ileri zincirleme motoru bu yeni üçlüyü çalışma belleğine ekler; bir geri zincirleme motoru ise "Zeynep'in büyük ebeveyni kim?" hedefini bu kuralla alt hedeflere böler.

## Verimlilik: Rete algoritması

Yukarıdaki ileri zincirleme motoru her turda **bütün kuralları bütün olgularla** yeniden karşılaştırır. Yedi kural ve on olguyla bu sorun değildir. Ama binlerce kural ve yüz binlerce olguyla, her turda aynı karşılaştırmaları baştan yapmak çok yavaştır. Üstelik bir turdan diğerine olguların çoğu değişmez; yapılan işin büyük kısmı gereksiz tekrardır.

Carnegie Mellon Üniversitesi'nden Charles Forgy bu sorun için **Rete** algoritmasını geliştirdi. Fikir ilk olarak 1974'te bir çalışma notunda yayımlandı, 1979'daki doktora tezinde ayrıntılandırıldı ve 1982'de *Artificial Intelligence* dergisinde "Rete: A Fast Algorithm for the Many Pattern/Many Object Pattern Match Problem" başlığıyla yayımlandı. "Rete" Latincede "ağ" demektir.

Rete'nin temel fikri şudur: Kurallar önceden bir **ağa** derlenir ve her düğüm, o ana kadar eşleşen olguları **hatırlar**.

- **Alfa ağı** (**alpha network**): Tek tek olguları basit koşullarla sınar ("rengi sarı-kahverengi mi?") ve uyan olguları saklar.
- **Beta ağı** (**beta network**): Birden fazla koşulu birleştirir ("etçil VE sarı-kahverengi") ve kısmi eşleşmeleri saklar.
- Bir kuralın bütün koşulları eşleştiğinde, kural ateşlenmeye hazır listesine (**agenda**) eklenir.

Yeni bir olgu eklendiğinde Rete bütün kuralları yeniden sınamaz; yalnızca **değişikliği** ağ boyunca ilerletir. Bu, bellek karşılığında hız kazanmaktır: Kısmi eşleşmeleri saklamak bellek harcar ama tekrar tekrar hesaplamaktan kurtarır.

Rete ilk olarak OPS5 dilinde, dolayısıyla R1/XCON'da kullanıldı. CLIPS, Jess ve Drools gibi kural motorları da Rete'yi ya da ondan türeyen algoritmaları kullanır.

::: tip Akılda tutun
Saf ileri zincirleme her turda her şeyi yeniden karşılaştırır. Rete, eşleşmeleri hatırlayıp yalnızca değişikliği işleyerek büyük kural tabanlarını hızlandırır; bunun bedeli bellektir.
:::

## Açıklama: "Neden?" ve "Nasıl?"

Kural tabanlı çıkarım motorlarının yapay sinir ağlarına göre önemli bir üstünlüğü, **kararlarını açıklayabilmeleridir**. Yukarıdaki geri zincirleme izi aslında bir açıklamadır: "Çita sonucuna K5 ile vardım; K5'in koşullarından etçil'i K4 ile, memeli'yi K3 ile kanıtladım; kılı var, et yer, sarı-kahverengi ve koyu benekli ise sizin verdiğiniz olgulardı."

MYCIN bu fikri kullanıcı arayüzüne taşıdı. Kullanıcı iki tür soru sorabiliyordu:

- **Neden?** (**WHY**): "Bu soruyu bana neden soruyorsun?" Sistem, o an hangi hedefi kanıtlamaya çalıştığını ve sorulan bilginin hangi kuralın koşulu olduğunu gösteriyordu.
- **Nasıl?** (**HOW**): "Bu sonuca nasıl vardın?" Sistem, sonucu veren kuralları ve onların koşullarını geriye doğru gösteriyordu.

Bir çıkarım motoruna açıklama yeteneği eklemek kolaydır: Her ateşlenen kuralı ve onu tetikleyen olguları bir listeye kaydetmek yeter. Açıklanabilirliğin neden önemli olduğu ve modern yöntemlerin bu konudaki sorunları [Açıklanabilir yapay zeka](./explainable-ai) konusunda ele alınır.

## Doğruluk, tamlık ve olumsuzlama

Bir çıkarım yönteminin iki temel güvencesi vardır:

- **Doğruluk** (**soundness**): Yöntemin ürettiği her sonuç, bilgi tabanından gerçekten çıkar. Yöntem yanlış bir şey "kanıtlamaz".
- **Tamlık** (**completeness**): Bilgi tabanından çıkan her sonuç, yöntemle bulunabilir. Yöntem doğru bir sonucu "kaçırmaz".

Kesin cümlelerden oluşan bilgi tabanlarında ileri zincirleme hem doğru hem tamdır: Durduğunda çıkarılabilecek her olgu çalışma belleğindedir, yanlış bir olgu ise hiç eklenmemiştir. Russell ve Norvig'in *Artificial Intelligence: A Modern Approach* kitabı bu sonucu ayrıntılı olarak kanıtlar ve iyi bir uygulamanın bilgi tabanının boyutuyla doğrusal zamanda çalışabileceğini gösterir. Döngü korumalı geri zincirleme de bu tür bilgi tabanlarında doğru sonuç verir. Ama Prolog'un yaptığı gibi saf derinlik öncelikli arama yapan bir uygulama, döngülü kurallarda takılarak var olan bir kanıtı bulamayabilir; yani tamlığını yitirebilir.

::: warning "Kanıtlanamadı" ile "yanlış"ı eşitlemek
Geri zincirleme motorumuz "siyah çizgili" olgusunu bulamayınca `False` döndürdü ve kaplan hipotezini reddetti. Bu, "hayvan siyah çizgili değildir" demek değil, "siyah çizgili olduğunu kanıtlayamadım" demektir. Kanıtlanamayanı yanlış saymaya **başarısızlık olarak olumsuzlama** (**negation as failure**) denir ve Prolog bu ilkeyle çalışır. Bilgi tabanı eksiksizse sorun yoktur. Ama eksikse, "kural tabanı X'i kanıtlayamadı, öyleyse X yoktur" sonucu yanlış olabilir. Teşhis sistemlerinde "kanıtlanamadı" ile "dışlandı" sonuçlarını ayrı gösterin.
:::

::: danger Kuralların kimse fark etmeden karar vermesi
Çıkarım motorları kuralları hiç yorulmadan ve hiç sorgulamadan uygular. Kredi başvurularını, sosyal yardım haklarını ya da sağlık sigortası taleplerini değerlendiren bir kural tabanında tek bir hatalı kural, binlerce kişiyi aynı anda ve sessizce etkileyebilir. Kurallar açık olduğu için denetlenebilir; ama bu yalnızca biri gerçekten denetlerse işe yarar. İnsanları etkileyen kural tabanlarını sürüm denetimiyle tutun, her değişikliği test edin, her kararın hangi kurallarla verildiğini kaydedin ve etkilenen kişilere itiraz yolu açın. Bu sorumluluklar [Yapay zeka yönetişimi](./governance) ve [Sorumlu yapay zeka](./responsible-ai) konularında ele alınır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Çıkarım motoru | Inference engine | Bilgi tabanındaki olgu ve kurallardan yeni sonuç üreten bileşen. |
| Bilgi tabanı | Knowledge base | Bir alana ait olguların ve kuralların tümü. |
| Çalışma belleği | Working memory | Motorun o an bildiği olguların tutulduğu yer. |
| Uzman sistem kabuğu | Expert system shell | Kurallarından ayrılmış, yeniden kullanılabilen çıkarım motoru. |
| Modus ponens | Modus ponens | "A ise B" ve "A"dan "B" sonucunu çıkaran kural. |
| Kesin cümle | Definite clause | Koşulları VE ile bağlı, tek sonuçlu kural. |
| İleri zincirleme | Forward chaining | Olgulardan başlayıp kuralları ateşleyerek yeni olgular üreten çıkarım. |
| Geri zincirleme | Backward chaining | Hedeften başlayıp onu veren kuralların koşullarını alt hedef yapan çıkarım. |
| Veri güdümlü / hedef güdümlü | Data-driven / goal-driven | Çıkarımı verinin ya da hedefin yönlendirmesi. |
| Eşleştirme | Matching | Koşulları tutan kuralları bulma. |
| Ateşleme | Firing | Bir kuralın sonucunu çalışma belleğine ekleme. |
| Çatışma çözümü | Conflict resolution | Aynı anda ateşlenebilecek kurallar arasında seçim yapma. |
| Alt hedef | Subgoal | Bir hedefi kanıtlamak için kanıtlanması gereken koşul. |
| Özyineleme | Recursion | Bir fonksiyonun kendi kendini çağırması. |
| Kısa devre | Short-circuit evaluation | Sonuç belli olunca kalan koşullara bakmadan durma. |
| Ezberleme | Memoization | Hesaplanan sonucu saklayıp yeniden kullanma. |
| Birleştirme | Unification | Değişkenli kalıpları olgularla tutarlı biçimde eşleştirme. |
| Rete algoritması | Rete algorithm | Eşleşmeleri bir ağda saklayıp yalnızca değişikliği işleyen hızlı eşleştirme yöntemi. |
| Doğruluk / tamlık | Soundness / completeness | Yalnızca doğru sonuç üretme / çıkan her sonucu bulabilme. |
| Başarısızlık olarak olumsuzlama | Negation as failure | Kanıtlanamayanı yanlış sayma ilkesi. |

## Özet

::: tip Özet
- Çıkarım motoru, bilgi tabanındaki olgulara kuralları uygulayıp yeni sonuçlar üretir. Alandan bağımsızdır; bilgi tabanından ayrı tutulduğu için yeniden kullanılabilir.
- Temel adım modus ponens'tir: "A ise B" ve "A" biliniyorsa "B" çıkar. Koşulları VE ile bağlı, tek sonuçlu kurallara kesin cümle denir.
- İleri zincirleme veriden başlar, koşulları tutan kuralları ateşler ve yeni olgu çıkmayana kadar tekrarlar. Her zaman durur ve çıkarılabilecek her şeyi üretir; izleme ve yapılandırma için uygundur (XCON).
- Geri zincirleme hedeften başlar, onu veren kuralların koşullarını alt hedef yapar ve yalnızca soruyla ilgili kuralları dener. Eksik bilgiyi kullanıcıya sorabilir; teşhis için uygundur (MYCIN, Prolog).
- Geri zincirleme döngülü kurallarda sonsuza kadar dönebilir; araştırılan hedefleri izlemek bunu önler.
- Değişkenli kurallar, olguları değişkenlere tutarlı biçimde bağlayan bir eşleştirme (birleştirme) gerektirir.
- Rete algoritması (Forgy; 1974, 1979, 1982), eşleşmeleri hatırlayıp yalnızca değişikliği işleyerek büyük kural tabanlarını hızlandırır.
- Kural tabanlı motorlar kararlarını "neden?" ve "nasıl?" sorularıyla açıklayabilir.
- Kesin cümlelerde ileri zincirleme doğru ve tamdır. "Kanıtlanamadı" ile "yanlış" aynı şey değildir; başarısızlık olarak olumsuzlama eksik bilgi tabanlarında yanıltabilir.
:::

## Kaynaklar

- [Wikipedia: Forward chaining](https://en.wikipedia.org/wiki/Forward_chaining)
- [Wikipedia: Backward chaining](https://en.wikipedia.org/wiki/Backward_chaining)
- [Wikipedia: Rete algorithm](https://en.wikipedia.org/wiki/Rete_algorithm)
- [Wikipedia: Mycin](https://en.wikipedia.org/wiki/Mycin)
- [CLIPS: A Tool for Building Expert Systems](https://www.clipsrules.net/)
- [Russell ve Norvig: Artificial Intelligence: A Modern Approach (kitabın sitesi)](https://aima.cs.berkeley.edu/)
