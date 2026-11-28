---
title: Kural tabanlı sistemler (Rule-Based Systems)
description: EĞER–İSE kuralları, kural tabanı, çalışma belleği ve yorumlayıcı, eşleştir–çöz–uygula döngüsü, çatışma kümesi ve çatışma çözümü stratejileri (kural sırası, özgüllük, öncelik, yenilik, tekrar engeli), Python ile küçük bir üretim sistemi, Rete algoritması, ileri zincirlemeyle ilişkisi, kullanım alanları, güçlü ve zayıf yanlar.
---

# Kural tabanlı sistemler (Rule-Based Systems)

Kural tabanlı bir sistem, bilgisini "EĞER şu durum varsa, İSE şunu yap" biçimindeki kurallarla tutan ve bu kuralları bir döngü içinde sırayla işleten programdır. Bir akıllı evin "gece hareket algılanırsa ışığı aç" demesi, bir e-posta programının "konu satırında 'fatura' geçerse Muhasebe klasörüne taşı" demesi hep bu fikrin örnekleridir. Bu sayfada böyle bir sistemin parçalarını, kuralları işleten **eşleştir–çöz–uygula** döngüsünü ve birden fazla kural aynı anda uyduğunda hangisinin seçileceğini Python ile adım adım kuracaksınız.

::: info Bu konuda
- Kural nedir: koşul ve eylem
- Üç bileşen: kural tabanı, çalışma belleği ve yorumlayıcı
- Kuralları veri olarak yazmak
- Eşleştir–çöz–uygula döngüsü
- Çatışma kümesi ve çatışma çözümü stratejileri
- Python ile küçük bir üretim sistemi ve adım adım izlemesi
- Strateji değişince sonucun değişmesi ve sonsuz döngü tuzağı
- Rete algoritması ve ileri zincirlemeyle ilişkisi
- Kullanım alanları, güçlü ve zayıf yanlar
:::

## Kural nedir?

Günlük hayatta kurallarla dolu yaşarız: "Hava yağmurluysa şemsiye al", "Saat 23'ü geçtiyse müziği kıs", "Kırmızı yanıyorsa dur". Her birinin iki parçası vardır:

- **Koşul** (**condition**): Kuralın ne zaman geçerli olduğunu söyleyen kısımdır; "EĞER" ile başlar. Kuralın **sol tarafı** (**left-hand side**, LHS) ya da **öncülü** (**antecedent**) de denir.
- **Eylem** (**action**): Koşul sağlandığında yapılacak iştir; "İSE" ile başlar. Kuralın **sağ tarafı** (**right-hand side**, RHS) ya da **sonucu** (**consequent**) de denir.

Yapay zekada bu tür kurallara **üretim kuralı** (**production rule**) da denir, çünkü her kural koşulu sağlandığında yeni bir olgu ya da eylem "üretir". Kurallarla çalışan sistemlere de **üretim sistemi** (**production system**) adı verilir. Bu sayfada "kural tabanlı sistem" ve "üretim sistemi" sözlerini aynı anlamda kullanacağız.

Kural, [Sembolik yapay zeka](./symbolic-ai) konusunda gördüğünüz kurallarla aynı fikirdir. Bu sayfanın odağı ise kuralların **nasıl işletildiğidir**: Yüzlerce kural varken hangisi, ne zaman, hangi sırayla çalışır?

::: warning Kural, programdaki `if` deyimi değildir
Her programlama dilinde `if` deyimi vardır, ama bu bir programı kural tabanlı yapmaz. Sıradan bir programda `if` deyimleri programcının yazdığı sırayla, bir kez çalışır. Kural tabanlı sistemde ise kurallar **veridir**: ayrı bir yerde durur, programcı sıralarını belirlemez. Hangi kuralın ne zaman çalışacağına, o anki duruma bakarak sistemin kendisi karar verir. Kuralları değiştirmek için programı yeniden yazmanız gerekmez; yalnızca kural listesini değiştirirsiniz.
:::

::: tip Akılda tutun
Bir kural iki parçadan oluşur: EĞER koşul, İSE eylem. Kural tabanlı sistemde kurallar programın içine gömülmez; ayrı bir veri olarak durur ve ne zaman çalışacaklarına sistem karar verir.
:::

## Üç bileşen

Her kural tabanlı sistem üç parçadan oluşur:

1. **Kural tabanı** (**rule base**): Bütün kuralların listesidir. Sistemin kalıcı bilgisidir; "bu alanda nasıl davranılır" bilgisini taşır. Örneğin akıllı evin bütün kuralları.
2. **Çalışma belleği** (**working memory**): O anki durumu anlatan **olguların** (**facts**) tutulduğu yerdir. Geçicidir; sistem çalıştıkça değişir. Örneğin "şu an gece", "salonda hareket var", "evde kimse yok".
3. **Yorumlayıcı** (**interpreter**) ya da **çıkarım motoru** (**inference engine**): Kuralları çalışma belleğiyle karşılaştıran, hangisinin çalışacağına karar veren ve onu çalıştıran parçadır.

Bu ayrımın büyük bir faydası vardır: **Bilgi ile onu işleyen mekanizma birbirinden ayrıdır.** Aynı yorumlayıcı, akıllı ev kurallarını da, bir sigorta şirketinin kurallarını da çalıştırabilir. Yalnızca kural tabanını değiştirmek yeterlidir. Bu fikir, [Uzman sistemler](./expert-systems) konusunda göreceğiniz "uzman sistem kabuğu" ürünlerinin de temelidir. Çıkarım motorlarının iç işleyişi ise [Çıkarım motorları](./inference-engines) konusunda ayrıntılı anlatılır.

Tarihte bu yapının en etkili örneklerinden biri, Charles Forgy'nin 1970'lerin sonunda Carnegie Mellon Üniversitesi'nde geliştirdiği **OPS5** dilidir. OPS5, DEC firmasının bilgisayar siparişlerini yapılandıran ünlü XCON sisteminde kullanıldı. 1985'te NASA'nın Johnson Uzay Merkezi'nde geliştirilmeye başlanan **CLIPS** (**C Language Integrated Production System**) ise bugün de kullanılan ve kaynak kodu kamu malı (**public domain**) olarak dağıtılan bir kural motorudur.

::: tip Akılda tutun
Kural tabanı kalıcı bilgiyi, çalışma belleği o anki durumu tutar; yorumlayıcı ikisini karşılaştırıp kuralları çalıştırır. Bilgi ile mekanizmanın ayrı olması, kuralların program yeniden yazılmadan değiştirilebilmesini sağlar.
:::

## Kuralları veri olarak yazmak

Küçük bir akıllı ev sistemi kuralım. Dört kuralımız var:

| Kural | EĞER | İSE ekle | İSE sil |
| --- | --- | --- | --- |
| K1 | gece ve hareket var | ışık açık | |
| K2 | ısıtma gerekli | kombi normal modda | ısıtma gerekli |
| K3 | ısıtma gerekli ve evde kimse yok | kombi eko modda | ısıtma gerekli |
| K4 | ışık açık ve gece | perde kapalı | |

K2 ve K3, "ısıtma gerekli" olgusunu sildiğine dikkat edin: Isıtma isteği karşılandığında artık "bekleyen bir iş" yoktur. Eylemler yalnızca olgu eklemekle kalmaz, olgu da silebilir.

Python'da her kuralı bir sözlük (**dictionary**) olarak yazalım. Koşullar ve eylemler birer **küme** (**set**) olsun. Kümeler, "bütün koşullar bellekte var mı?" sorusunu tek bir işlemle cevaplamayı sağlar: `a <= b` ifadesi, `a` kümesinin her elemanı `b`'de de varsa `True` verir.

```python
kurallar = [
    {"ad": "K1", "eger": {"gece", "hareket_var"},
     "ekle": {"isik_acik"}, "sil": set()},
    {"ad": "K2", "eger": {"isitma_gerekli"},
     "ekle": {"kombi_normal"}, "sil": {"isitma_gerekli"}},
    {"ad": "K3", "eger": {"isitma_gerekli", "evde_kimse_yok"},
     "ekle": {"kombi_eko"}, "sil": {"isitma_gerekli"}},
    {"ad": "K4", "eger": {"isik_acik", "gece"},
     "ekle": {"perde_kapali"}, "sil": set()},
]

bellek = {"gece", "isitma_gerekli", "evde_kimse_yok"}

tetiklenenler = [k["ad"] for k in kurallar if k["eger"] <= bellek]
print(tetiklenenler)  # → ['K2', 'K3']
```

Bellekte "gece", "ısıtma gerekli" ve "evde kimse yok" var. K1'in koşulu sağlanmıyor, çünkü "hareket var" olgusu bellekte yok. K4 de sağlanmıyor, çünkü "ışık açık" yok. K2 ve K3'ün bütün koşulları ise bellekte.

Koşulları sağlanan bir kurala **tetiklenmiş** (**triggered**) kural denir. Tetiklenmek, çalışmak demek değildir. Bir kuralın eyleminin gerçekten yapılmasına **ateşlenme** (**firing**) denir. Burada iki kural tetiklendi; ama ikisi çelişkili şeyler istiyor: biri kombiyi normal modda, diğeri eko modda açmak istiyor. Hangisi ateşlenmeli?

::: tip Akılda tutun
Koşulları sağlanan kural tetiklenir; eylemi yapılan kural ateşlenir. Aynı anda birden fazla kural tetiklenebilir, ama bir döngüde genellikle yalnızca biri ateşlenir.
:::

## Eşleştir–çöz–uygula döngüsü

Yorumlayıcı, işini sürekli tekrar eden bir döngüyle yapar. Bu döngüye **eşleştir–çöz–uygula döngüsü** (**match–resolve–act cycle**) ya da **tanı–davran döngüsü** (**recognize–act cycle**) denir:

1. **Eşleştir** (**match**): Kural tabanındaki her kuralın koşulunu çalışma belleğiyle karşılaştır. Tetiklenen kuralların listesini çıkar. Bu listeye **çatışma kümesi** (**conflict set**) ya da **gündem** (**agenda**) denir.
2. **Çatışmayı çöz** (**resolve**): Çatışma kümesinde birden fazla kural varsa, bir **strateji** kullanarak birini seç.
3. **Uygula** (**act**): Seçilen kuralı ateşle: eylemlerini yap, çalışma belleğine olgu ekle ya da sil.

Uygula adımı belleği değiştirdiği için, bir sonraki döngüde başka kurallar tetiklenebilir. Döngü, çatışma kümesi boş kalana (ya da bir "dur" eylemi çalışana) kadar sürer.

<AiProductionCycleDiagram />

Bu döngünün önemli bir sonucu var: Bir kuralın eklediği olgu, başka bir kuralın koşulunu sağlayabilir. Akıllı ev örneğinde K1 "ışık açık" olgusunu ekler; bu da K4'ün koşulunu sağlar ve perde kapanır. Kurallar birbirini bu şekilde **zincirleme** tetikler. Bilinen olgulardan başlayıp yeni sonuçlara doğru ilerleyen bu yönteme **ileri zincirleme** (**forward chaining**) denir. Bunun tersi olan, bir hedeften başlayıp onu destekleyecek olguları geriye doğru arayan **geri zincirleme** (**backward chaining**) ile birlikte [Çıkarım motorları](./inference-engines) konusunda ayrıntılı anlatılır.

::: tip Akılda tutun
Yorumlayıcı her döngüde üç iş yapar: tetiklenen kuralları bulur, aralarından birini seçer ve onu ateşler. Ateşlenen kural belleği değiştirdiği için sonraki döngüde başka kurallar tetiklenebilir.
:::

## Çatışma çözümü

Birden fazla kural aynı anda tetiklendiğinde hangisinin ateşleneceğini seçme işine **çatışma çözümü** (**conflict resolution**) denir. Bu seçim sistemin davranışını doğrudan belirler. Yaygın stratejiler şunlardır:

- **Kural sırası** (**rule order**): Kural tabanında önce yazılan kural kazanır. En basit stratejidir; ama kuralların yazılış sırasını gizli bir bilgiye dönüştürür.
- **Özgüllük** (**specificity**): Daha çok koşulu olan, yani daha özel durumu anlatan kural kazanır. Mantığı şudur: Özel bir kural, genel kuralın bir istisnasıdır. "Isıtma gerekli" genel durum, "ısıtma gerekli ve evde kimse yok" ise onun özel halidir.
- **Öncelik** (**salience** ya da **priority**): Her kurala elle bir öncelik puanı verilir; puanı yüksek olan kazanır. Örneğin CLIPS'te kurallara `salience` değeri verilebilir. Güvenlikle ilgili kurallar ("duman algılandı") bu sayede her zaman önce çalışır.
- **Yenilik** (**recency**): Çalışma belleğine en son eklenen olguları kullanan kural kazanır. Sistem böylece en yeni gelişmeye odaklanır; bir konuyu bitirmeden başka konuya atlamaz.
- **Tekrar engeli** (**refraction**): Bir kural, aynı olgularla ikinci kez ateşlenmez. Bu bir seçim stratejisinden çok, diğer stratejilerle birlikte kullanılan bir güvenlik önlemidir. Neden gerekli olduğunu birazdan göreceksiniz.

<AiConflictResolutionDiagram />

Gerçek sistemler genellikle birkaç stratejiyi sırayla uygular: Önce tekrar engeliyle elenenler çıkarılır, sonra önceliğe bakılır, öncelik eşitse yeniliğe ya da özgüllüğe, o da eşitse kural sırasına.

::: tip Akılda tutun
Çatışma çözümü, tetiklenen kurallardan hangisinin ateşleneceğini seçer. Aynı kurallar ve aynı olgularla, farklı bir strateji farklı bir sonuç verebilir.
:::

## Küçük bir üretim sistemi

Şimdi bütün parçaları birleştirelim. Aşağıdaki kod, yukarıdaki `kurallar` listesinin devamıdır. Üç fonksiyon, döngünün üç adımına karşılık gelir. Çatışma çözümü için özgüllüğü, eşitlik durumunda ise kural sırasını kullanıyoruz. Tekrar engeli için de ateşlenen kuralların adlarını bir kümede tutuyoruz.

```python
def eslestir(kurallar, bellek, atesledikleri):
    catisma_kumesi = []
    for kural in kurallar:
        if kural["eger"] <= bellek:                 # bütün koşullar bellekte mi?
            if kural["ad"] not in atesledikleri:    # tekrar engeli
                catisma_kumesi.append(kural)
    return catisma_kumesi

def sec(catisma_kumesi):
    return max(catisma_kumesi, key=lambda k: len(k["eger"]))   # özgüllük

def calistir(kurallar, bellek, en_fazla_dongu=10):
    bellek = set(bellek)
    atesledikleri = set()
    for dongu in range(1, en_fazla_dongu + 1):
        catisma_kumesi = eslestir(kurallar, bellek, atesledikleri)   # 1. eşleştir
        if not catisma_kumesi:
            print("Eşleşen kural yok, durdu.")
            break
        kural = sec(catisma_kumesi)                                  # 2. çatışmayı çöz
        bellek = (bellek - kural["sil"]) | kural["ekle"]             # 3. uygula
        atesledikleri.add(kural["ad"])
        adlar = [k["ad"] for k in catisma_kumesi]
        print(f"döngü {dongu}: çatışma kümesi {adlar}, ateşlenen {kural['ad']}")
    return bellek

son_bellek = calistir(kurallar, {"gece", "hareket_var", "isitma_gerekli", "evde_kimse_yok"})
print(sorted(son_bellek))
# → döngü 1: çatışma kümesi ['K1', 'K2', 'K3'], ateşlenen K1
# → döngü 2: çatışma kümesi ['K2', 'K3', 'K4'], ateşlenen K3
# → döngü 3: çatışma kümesi ['K4'], ateşlenen K4
# → Eşleşen kural yok, durdu.
# → ['evde_kimse_yok', 'gece', 'hareket_var', 'isik_acik', 'kombi_eko', 'perde_kapali']
```

Kodda üç Python ayrıntısı var:

- `max(..., key=lambda k: len(k["eger"]))`: Çatışma kümesinden koşul sayısı en büyük olan kuralı seçer. `lambda`, tek satırlık isimsiz bir fonksiyondur; burada "her kural için koşul sayısını ver" demektir. Birden fazla kural aynı büyüklükteyse `max` listede **ilk** geleni döndürür; böylece eşitlik durumunda kendiliğinden kural sırası uygulanmış olur.
- `(bellek - kural["sil"]) | kural["ekle"]`: Önce silinecek olguları bellekten çıkarır (`-` küme farkı), sonra eklenecekleri ekler (`|` küme birleşimi).
- `en_fazla_dongu`: Bir şeyler ters giderse döngünün sonsuza kadar sürmesini önleyen bir sigortadır.

Döngüleri tek tek izleyelim:

| Döngü | Bellek (başta) | Çatışma kümesi | Seçim nedeni | Ateşlenen | Bellekte değişen |
| --- | --- | --- | --- | --- | --- |
| 1 | gece, hareket_var, isitma_gerekli, evde_kimse_yok | K1 (2), K2 (1), K3 (2) | K1 ve K3 ikişer koşullu; eşitlikte önce gelen K1 | K1 | + isik_acik |
| 2 | … + isik_acik | K2 (1), K3 (2), K4 (2) | K3 ve K4 ikişer koşullu; önce gelen K3 | K3 | + kombi_eko, − isitma_gerekli |
| 3 | … + kombi_eko | K4 (2) | Tek aday | K4 | + perde_kapali |
| 4 | … + perde_kapali | (boş) | | | Döngü durur |

Parantez içindeki sayılar kuralların koşul sayısıdır. İkinci döngüde özgüllük işini yaptı: K2 de tetiklenmişti, ama daha özel olan K3 seçildi. K3 "isitma_gerekli" olgusunu sildiği için üçüncü döngüde K2'nin koşulu artık sağlanmıyordu; K2 hiç ateşlenmedi. Evde kimse olmadığı için kombi, istendiği gibi eko modda açıldı. K1'in eklediği "isik_acik" olgusu da K4'ü tetikledi: zincirleme çalıştı.

::: tip Akılda tutun
Bir üretim sistemi, eşleştir–çöz–uygula döngüsünü çatışma kümesi boşalana kadar tekrarlar. Bir kuralın eylemi, sonraki döngülerde hangi kuralların tetikleneceğini değiştirir.
:::

## Strateji değişince sonuç değişir

Aynı kuralları ve aynı başlangıç belleğini kullanıp yalnızca `sec` fonksiyonunu değiştirelim. Bu kez çatışma kümesinde ilk sıradaki kural seçilsin:

```python
def sec(catisma_kumesi):
    return catisma_kumesi[0]                                    # kural sırası
```

Program şunları yazar:

```text
döngü 1: çatışma kümesi ['K1', 'K2', 'K3'], ateşlenen K1
döngü 2: çatışma kümesi ['K2', 'K3', 'K4'], ateşlenen K2
döngü 3: çatışma kümesi ['K4'], ateşlenen K4
Eşleşen kural yok, durdu.
['evde_kimse_yok', 'gece', 'hareket_var', 'isik_acik', 'kombi_normal', 'perde_kapali']
```

İkinci döngüde K2, listede K3'ten önce geldiği için seçildi ve kombi **normal** modda açıldı; üstelik evde kimse olmadığı halde. K2 "isitma_gerekli" olgusunu sildiği için K3'e bir daha sıra gelmedi. Kurallar aynı, olgular aynı; tek fark seçim stratejisi.

::: warning Kural sırası gizli bir bilgi taşır
Kural sırası stratejisi kullanılan bir sistemde, kuralların listede nerede durduğu sistemin davranışını belirler. Yeni bir kural eklerken onu listenin başına ya da sonuna koymak, bambaşka sonuçlar doğurabilir. Bu bağımlılık hiçbir kuralın içinde yazmadığı için fark edilmesi zordur. Önemli kararları kural sırasına bırakmak yerine, özgüllük ya da açık öncelik puanları gibi stratejileri tercih edin; böylece niyetiniz kuralın kendisinde görünür.
:::

## Tekrar engeli olmazsa

Şimdi `eslestir` fonksiyonundan tekrar engeli satırını çıkaralım ve sigorta olarak döngü sayısını 5 ile sınırlayalım:

```python
def eslestir(kurallar, bellek, atesledikleri):
    catisma_kumesi = []
    for kural in kurallar:
        if kural["eger"] <= bellek:                 # bütün koşullar bellekte mi?
            catisma_kumesi.append(kural)            # tekrar engeli yok
    return catisma_kumesi
```

`sec` yine özgüllüğü kullanıyor ve `calistir(..., en_fazla_dongu=5)` ile çağrılıyor. Çıktı şöyle:

```text
döngü 1: çatışma kümesi ['K1', 'K2', 'K3'], ateşlenen K1
döngü 2: çatışma kümesi ['K1', 'K2', 'K3', 'K4'], ateşlenen K1
döngü 3: çatışma kümesi ['K1', 'K2', 'K3', 'K4'], ateşlenen K1
döngü 4: çatışma kümesi ['K1', 'K2', 'K3', 'K4'], ateşlenen K1
döngü 5: çatışma kümesi ['K1', 'K2', 'K3', 'K4'], ateşlenen K1
['evde_kimse_yok', 'gece', 'hareket_var', 'isik_acik', 'isitma_gerekli']
```

K1 ateşlendikten sonra koşulları ("gece" ve "hareket_var") hala bellekte duruyor; K1 hiçbir olguyu silmiyor. Bu yüzden bir sonraki döngüde yine tetikleniyor ve yine seçiliyor. Sistem her döngüde aynı ışığı tekrar tekrar açıyor. Daha kötüsü, K3 ve K4 de tetiklendiği halde hiç sıra bulamıyor: kombi açılmıyor, perde kapanmıyor. Sigorta olmasaydı program sonsuza kadar dönerdi.

::: warning Sonsuz döngü ve aç kalan kurallar
Bir kuralın eylemi kendi koşulunu bozmuyorsa ve tekrar engeli yoksa, aynı kural her döngüde yeniden ateşlenebilir. Bu hem sonsuz döngüye yol açar hem de diğer kuralların hiç çalışmamasına neden olur. Gerçek kural motorları tekrar engelini varsayılan olarak uygular. Kendi sisteminizi yazıyorsanız bunu unutmayın ve her zaman bir en fazla döngü sınırı koyun.
:::

Bizim tekrar engelimiz basitleştirilmiş bir sürümdür: bir kural en fazla bir kez ateşlenebilir. Gerçek motorlar, kuralın **hangi olgularla** eşleştiğini de kaydeder. Aynı kural yeni olgularla (örneğin yarın gece yeni bir hareket algılandığında) yeniden ateşlenebilir; yalnızca aynı olgularla ikinci kez ateşlenmez.

::: tip Akılda tutun
Tekrar engeli, aynı kuralın aynı olgularla tekrar tekrar ateşlenmesini önler. O olmadan bir kural döngüyü kilitleyebilir ve diğer kurallar hiç çalışamaz.
:::

## Hızlı eşleştirme: Rete algoritması

Bizim `eslestir` fonksiyonumuz her döngüde bütün kuralları baştan kontrol ediyor. Dört kural için sorun yok. Ama binlerce kural ve on binlerce olgu olduğunda, her döngüde her şeyi yeniden karşılaştırmak çok yavaştır. Oysa bir döngüde bellekte genellikle yalnızca bir iki olgu değişir.

Charles Forgy bu sorunu çözmek için **Rete algoritmasını** tasarladı. İlk kez 1974'te bir çalışma notunda yayımlandı, 1979'daki doktora tezinde ve 1982'deki bir makalede ayrıntılandırıldı ("rete" Latincede "ağ" demektir). Fikir şudur: Kuralların koşullarından bir ağ kurulur ve her düğüm, kendi koşuluna uyan olguları **hatırlar**. Belleğe yeni bir olgu eklendiğinde yalnızca o olgudan etkilenen düğümler güncellenir. Böylece her döngüde her şey baştan hesaplanmaz. Algoritma, bellek harcayarak hız kazanır. OPS5 ve onu izleyen birçok kural motoru bu fikri kullandı. Rete'nin biraz daha ayrıntılı anlatımı [Çıkarım motorları](./inference-engines) konusundadır.

## Nerede kullanılır?

Kural tabanlı sistemler, "yapay zeka" denince akla ilk gelen şey olmasa da çok yaygındır:

- **İş kuralları:** Bankalar kredi ön değerlendirmesini, sigorta şirketleri poliçe fiyatlandırmasını, e-ticaret siteleri indirim ve kampanya koşullarını kural motorlarında tutar. Kurallar sık değiştiği için, onları program kodundan ayırmak büyük kolaylık sağlar.
- **E-posta filtreleri:** "Gönderen şu adresse şu klasöre taşı" gibi kullanıcı kuralları.
- **Güvenlik duvarları:** Bir ağa hangi bağlantıların girebileceğini belirleyen kurallar listesi.
- **Oyunlar:** Oyundaki karakterlerin davranışları ("oyuncu görüş alanına girdiyse saldır, canı azaldıysa kaç") sıklıkla kurallarla yazılır.
- **Uyarı sistemleri:** Hastane monitörleri ya da fabrika sensörleri için "değer şu sınırı aştıysa alarm ver" kuralları.
- **Uzman sistemler:** Bir uzmanın bilgisini yüzlerce kurala döken sistemler. Kural tabanlı sistemlerin yapay zeka tarihindeki en ünlü uygulamasıdır; ayrıntısı [Uzman sistemler](./expert-systems) konusundadır.

::: danger Kural sırası bir güvenlik açığı olabilir
Birçok güvenlik duvarı kuralları yukarıdan aşağı okur ve **ilk eşleşen** kuralı uygular; yani kural sırası stratejisini kullanır. Listenin başına "her bağlantıya izin ver" gibi geniş bir kural eklenirse, altındaki bütün engelleme kuralları etkisiz kalır. Sistem hata vermez, ama kapı ardına kadar açıktır. Güvenlik kurallarında her zaman özel kuralları genel kuralların üstüne yazın, en sona "geri kalan her şeyi reddet" kuralını koyun ve her değişiklikten sonra kuralların sırasını yeniden gözden geçirin.
:::

## Güçlü ve zayıf yanları

### Güçlü yanları

- **Okunabilirlik:** Kurallar insan diline yakındır. Alan uzmanı (bir sigortacı, bir hekim) kodu bilmeden kuralları okuyup "bu yanlış" diyebilir.
- **Modülerlik:** Her kural bağımsız bir bilgi parçasıdır. Yeni bir durum için yeni bir kural eklemek, programın geri kalanına dokunmayı gerektirmez.
- **Açıklanabilirlik:** Hangi kuralların hangi sırayla ateşlendiği kaydedilebilir. Sistem "kombiyi eko modda açtım, çünkü K3 kuralı: ısıtma gerekliydi ve evde kimse yoktu" diyebilir.
- **Öngörülebilirlik:** Aynı olgularla aynı kurallar her zaman aynı sonucu verir. Bu, denetlenmesi gereken kararlar için önemlidir.

### Zayıf yanları

- **Kurallar arası etkileşim:** Kurallar tek tek doğru olsa bile, birlikte beklenmedik sonuçlar doğurabilir. Bu sayfadaki K1 ve K2 örnekleri, küçük bir değişikliğin (strateji ya da sıra) bütün davranışı değiştirdiğini gösterdi. Kural sayısı yüzlere, binlere çıktığında bu etkileşimleri izlemek çok zorlaşır.
- **Bakım yükü:** Kural tabanı büyüdükçe çelişkili, gereksiz ya da hiç tetiklenmeyen kurallar birikir. XCON sisteminin binlerce kuralını güncel tutmak, onu geliştiren firma için ciddi bir maliyet haline geldi.
- **Öğrenememe:** Sistem yalnızca yazılan kuralları bilir. Yeni bir durumla karşılaştığında kendi kendine yeni bir kural çıkaramaz. Veriden öğrenen yaklaşımlar için [İstatistiksel yapay zeka](./statistical-ai) ve [Bağlantıcı yapay zeka](./connectionist-ai) konularına bakın.
- **Belirsizlik:** Klasik kurallar kesindir: koşul ya sağlanır ya sağlanmaz. "Büyük olasılıkla" gibi ara durumlar için kesinlik katsayısı gibi ek mekanizmalar gerekir; bunlar uzman sistemler konusunda anlatılır.

::: warning Çelişen kurallar sessizce yanlış sonuç verir
İki kural aynı durumda birbirine zıt şeyler söyleyebilir: biri "kombiyi aç", diğeri "kombiyi kapat". Sistem hata vermez; çatışma çözümü stratejisi birini seçer ve devam eder. Sonuç, kimsenin bilinçli olarak istemediği bir davranış olabilir. Kural tabanınızı büyütürken, aynı koşullarla tetiklenip çelişen eylemler yapan kuralları düzenli olarak arayın ve her kural için en az bir sınama senaryosu yazın.
:::

::: tip Akılda tutun
Kural tabanlı sistemler okunabilir, modüler ve açıklanabilirdir. Zayıflıkları kural sayısı arttıkça görünür olur: etkileşimler izlenemez hale gelir, bakım ağırlaşır ve sistem yeni bir şey öğrenemez.
:::

## Kural tabanlı sistemden uzman sisteme

Bu sayfada gördüğünüz yapı, belirli bir alana bağlı değildir: aynı döngü akıllı evi de, bir güvenlik duvarını da çalıştırır. Bu yapıya bir alan uzmanının bilgisi yüklendiğinde, kullanıcıyla soru-cevap yapan bir arayüz, kararlarını açıklayan bir birim ve belirsizliği ele alan bir mekanizma eklendiğinde ortaya bir **uzman sistem** (**expert system**) çıkar. Kısacası her uzman sistem kural tabanlıdır, ama her kural tabanlı sistem bir uzman sistem değildir. Uzman sistemlerin mimarisi ve ünlü örnekleri bir sonraki konuda, [Uzman sistemler](./expert-systems) sayfasında anlatılıyor.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Kural | Rule | "EĞER koşul İSE eylem" biçiminde bilgi parçası. |
| Üretim kuralı | Production rule | Koşulu sağlandığında olgu ya da eylem üreten kural. |
| Üretim sistemi | Production system | Kuralları bir döngü içinde işleten sistem; kural tabanlı sistem. |
| Koşul (sol taraf) | Condition (LHS) | Kuralın ne zaman geçerli olduğunu söyleyen kısım. |
| Eylem (sağ taraf) | Action (RHS) | Kural ateşlendiğinde yapılan iş. |
| Kural tabanı | Rule base | Bütün kuralların tutulduğu kalıcı liste. |
| Çalışma belleği | Working memory | O anki durumu anlatan olguların tutulduğu geçici bellek. |
| Olgu | Fact | Çalışma belleğindeki tek bir bilgi: `gece`, `hareket_var`. |
| Yorumlayıcı | Interpreter | Kuralları bellekle karşılaştırıp çalıştıran bileşen. |
| Tetiklenme | Triggering | Bir kuralın koşullarının sağlanması. |
| Ateşlenme | Firing | Bir kuralın eyleminin yapılması. |
| Eşleştir–çöz–uygula döngüsü | Match–resolve–act cycle | Yorumlayıcının her turda yaptığı üç adım. |
| Çatışma kümesi | Conflict set (agenda) | Bir döngüde tetiklenen kuralların listesi. |
| Çatışma çözümü | Conflict resolution | Çatışma kümesinden ateşlenecek kuralı seçme işi. |
| Özgüllük | Specificity | Daha çok koşullu kuralı seçen strateji. |
| Öncelik | Salience | Kurallara elle verilen önem puanı. |
| Yenilik | Recency | En yeni olguları kullanan kuralı seçen strateji. |
| Tekrar engeli | Refraction | Bir kuralın aynı olgularla ikinci kez ateşlenmesini önleme. |
| İleri zincirleme | Forward chaining | Olgulardan başlayıp kuralları ateşleyerek yeni sonuçlara ilerleme. |
| Rete algoritması | Rete algorithm | Kural koşullarını bir ağda tutarak eşleştirmeyi hızlandıran algoritma. |

## Özet

::: tip Özet
- Kural tabanlı sistem, bilgisini "EĞER … İSE …" kurallarıyla tutar; kurallar programın içine gömülmez, ayrı bir veri olarak durur.
- Üç bileşen vardır: kural tabanı (kalıcı bilgi), çalışma belleği (o anki olgular) ve yorumlayıcı.
- Yorumlayıcı eşleştir–çöz–uygula döngüsünü çalıştırır: tetiklenen kuralları bulur, birini seçer, ateşler ve belleği günceller.
- Birden fazla kural tetiklendiğinde çatışma çözümü devreye girer: kural sırası, özgüllük, öncelik, yenilik ve tekrar engeli yaygın stratejilerdir.
- Aynı kurallar farklı stratejiyle farklı sonuç verebilir; tekrar engeli olmazsa sistem sonsuz döngüye girebilir.
- Rete algoritması, yalnızca değişen olguları işleyerek büyük kural tabanlarında eşleştirmeyi hızlandırır.
- İş kuralları, güvenlik duvarları, oyunlar ve uyarı sistemlerinde yaygındır; uzman sistemlerin de temelidir.
- Güçlü yanları okunabilirlik, modülerlik ve açıklanabilirlik; zayıf yanları kural etkileşimleri, bakım yükü, öğrenememe ve belirsizliği ele alamamaktır.
:::

## Kaynaklar

- [Wikipedia: Production system (computer science)](https://en.wikipedia.org/wiki/Production_system_(computer_science))
- [Wikipedia: Rule-based system](https://en.wikipedia.org/wiki/Rule-based_system)
- [Wikipedia: Rete algorithm](https://en.wikipedia.org/wiki/Rete_algorithm)
- [Wikipedia: OPS5](https://en.wikipedia.org/wiki/OPS5)
- [Wikipedia: CLIPS](https://en.wikipedia.org/wiki/CLIPS)
- [CLIPS: resmi site](https://www.clipsrules.net/)
