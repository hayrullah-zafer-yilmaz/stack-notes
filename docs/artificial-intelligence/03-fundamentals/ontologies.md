---
title: Ontolojiler (Ontologies)
description: Felsefede ve bilgisayar biliminde ontoloji, Gruber'in 1993 tanımı, sınıflar, bireyler, özellikler ve aksiyomlar, şema (TBox) ve veri (ABox) katmanları, terim listesinden biçimsel ontolojiye uzanan yelpaze, RDFS ve OWL'a giriş, Python ile küçük bir akıl yürütücü, tanım kümesi tuzağı ve ayrıklık denetimi, açık dünya varsayımı, Gene Ontology ve schema.org örnekleri, üst ontolojiler, ontoloji tasarlama adımları ve ontolojinin anlamsal ağ ve bilgi grafıyla ilişkisi.
---

# Ontolojiler (Ontologies)

Bir hastane "hasta" derken yatan hastayı, sigorta şirketi ise poliçe sahibini kastediyorsa, iki kurumun bilgisayarları aynı sözcükle farklı şeylerden söz eder ve verileri birleştirildiğinde hatalar başlar. **Ontoloji** (**ontology**), bir alandaki kavramları, bu kavramlar arasındaki ilişkileri ve uyulması gereken kuralları, insanların ve programların ortak kullanacağı kesin bir sözlükte toplar. Bu sayfada bir ontolojinin parçalarını, RDFS ve OWL dillerine giriş düzeyinde bir bakışı, bir akıl yürütücünün ontolojiden nasıl yeni bilgi çıkardığını ve gerçek dünyadan örnekleri göreceksiniz.

::: info Bu konuda
- Ontoloji sözcüğünün felsefedeki ve bilgisayar bilimindeki anlamı
- Gruber'in tanımı (1993) ve "kavramsallaştırma" fikri
- Ontolojinin parçaları: sınıflar, bireyler, özellikler, aksiyomlar
- Şema (TBox) ve veri (ABox) katmanları
- Terim listesinden biçimsel ontolojiye: biçimsellik yelpazesi
- RDFS ve OWL'a giriş, Turtle ile örnekler
- Python ile küçük bir akıl yürütücü: alt sınıf, tanım kümesi, ayrıklık
- Açık dünya varsayımının sonuçları
- Gerçek örnekler: Gene Ontology, schema.org, üst ontolojiler
- Ontoloji tasarlamanın adımları ve tuzakları
- Ontoloji, anlamsal ağ ve bilgi grafı arasındaki ilişki
:::

## Felsefeden bilgisayara: ontoloji ne demek?

"Ontoloji" sözcüğü felsefeden gelir. Felsefede ontoloji, **varlık bilimidir**: "Var olan şeyler nelerdir? Hangi türleri vardır? Birbirleriyle nasıl ilişkilidirler?" sorularını sorar. Aristoteles'in *Kategoriler* adlı eserinde var olanları töz, nicelik, nitelik, ilişki gibi gruplara ayırması, bu sorulara verilmiş en eski ve en etkili yanıtlardan biridir.

Bilgisayar biliminde sözcük daha mütevazı bir anlam kazandı. Burada "var olan her şeyi" değil, **belirli bir alanda konuşmak için gereken kavramları** tanımlamakla ilgilenirsiniz. Bir üniversite için öğrenci, öğretmen, ders ve dönem kavramları yeterlidir; bir hastane için hasta, doktor, teşhis ve ilaç.

Tom Gruber, 1993'te *Knowledge Acquisition* dergisinde yayımlanan "A Translation Approach to Portable Ontology Specifications" makalesinde ontolojiyi kısaca **bir kavramsallaştırmanın belirtimi** (**a specification of a conceptualization**) olarak tanımladı. Bu tanım, alandaki en çok alıntılanan tanım oldu. Sonraki yazarlar ona "biçimsel" ve "paylaşılan" sözcüklerini ekleyerek tanımı genişletti: **paylaşılan bir kavramsallaştırmanın biçimsel ve açık belirtimi**. Tanımdaki her sözcüğün bir görevi vardır:

| Sözcük | Anlamı | Örnek |
| --- | --- | --- |
| Kavramsallaştırma | Bir alanı hangi kavramlarla düşündüğümüz | "Üniversitede kişiler, dersler ve dönemler vardır." |
| Açık | Kavramlar ve kurallar yazılıdır, kimsenin kafasında saklı değildir | "Öğrenci, Kişi'nin alt sınıfıdır" diye yazılmıştır. |
| Biçimsel | Bir program okuyup üzerinde akıl yürütebilir | Kural, OWL gibi bir dille yazılmıştır. |
| Paylaşılan | Tek kişinin değil, bir topluluğun kabul ettiği bir görüştür | Birçok üniversite aynı ontolojiyi kullanır. |

"Paylaşılan" sözcüğü ontolojinin asıl amacını gösterir: farklı kişilerin, kurumların ve programların **aynı sözcüklerle aynı şeyleri kastetmesini** sağlamak. Girişteki "hasta" örneğindeki sorunu çözen şey de budur.

::: tip Akılda tutun
Bir ontoloji, bir alanın ortak sözlüğüdür; ama yalnızca sözcükleri değil, aralarındaki ilişkileri ve kuralları da bir programın okuyabileceği biçimde yazar.
:::

## Bir ontolojinin parçaları

Neredeyse her ontoloji dört tür parçadan oluşur:

| Parça | İngilizcesi | Ne tutar? | Örnek |
| --- | --- | --- | --- |
| Sınıf | Class, concept | Benzer şeylerin kümesi | Kişi, Öğrenci, Ders |
| Birey | Individual, instance | Bir sınıfın tek bir üyesi | Elif, Matematik 101 |
| Özellik | Property | Bireyler arasındaki ilişki ya da bir bireyin değeri | "ders verir", "doğum tarihi" |
| Aksiyom | Axiom | Doğru kabul edilen kural ya da kısıt | "Her Öğrenci bir Kişidir", "Hiçbir şey hem Öğrenci hem Öğretmen olamaz" |

Özellikler iki türe ayrılır. **Nesne özelliği** (**object property**) iki bireyi bağlar: "Can, Matematik dersini verir." **Veri özelliği** (**data property**) bir bireyi bir değere bağlar: "Elif'in doğum yılı 2004'tür."

### Şema ve veri: TBox ve ABox

Bir ontolojinin içeriği iki katmana ayrılır. Bu adlar, ontoloji dillerinin temelindeki **betimleme mantığından** (**description logic**) gelir:

- **TBox** (terminological box, terim kutusu): Sınıflar, özellikler ve aksiyomlar. Yani **şema**. "Öğretmen, Kişi'nin alt sınıfıdır" gibi genel bilgiler burada durur.
- **ABox** (assertional box, iddia kutusu): Bireyler ve onlar hakkındaki olgular. Yani **veri**. "Can bir kişidir, Matematik dersini verir" gibi tekil bilgiler burada durur.

<AiOntologyLayersDiagram />

Şekildeki kesikli oklar önemli. Kimse "Can bir öğretmendir" diye yazmadı. Ama şema, "ders verir" özelliğinin **tanım kümesinin** (**domain**) Öğretmen olduğunu söylüyor: Bir şey ders veriyorsa, o şey bir öğretmendir. Bir program bu kuralı ve "Can Matematik dersini verir" olgusunu birleştirip "Can bir öğretmendir" sonucunu kendisi çıkarır. Bu işi yapan programa **akıl yürütücü** (**reasoner**) denir.

::: tip Akılda tutun
TBox "dünya nasıl işler?" sorusunu, ABox "dünyada ne var?" sorusunu yanıtlar. Akıl yürütücü, ikisini birleştirerek yazılmamış bilgiyi çıkarır.
:::

## Biçimsellik yelpazesi

"Ontoloji" sözcüğü geniş ve dar anlamlarda kullanılır. Geniş anlamda, bir alanın terimlerini düzenleyen her yapı bir ontoloji sayılabilir. Dar anlamda ise yalnızca mantıkla tanımlanmış, akıl yürütücünün işleyebileceği yapılara ontoloji denir. Bu ikisinin arasında bir yelpaze vardır:

<AiOntologySpectrumDiagram />

| Basamak | Ne tutar? | Ne yapılabilir? |
| --- | --- | --- |
| Terim listesi | Yalnızca adlar | Yazım birliği sağlanır: "e-posta" mı "eposta" mı? |
| Tezaurus | Eş ve yakın anlamlı terimler, "daha geniş" ve "daha dar" terimler | Arama genişletilebilir: "araba" araması "otomobil"i de bulur. |
| Taksonomi | Sınıfların "bir türüdür" ağacı | Kalıtım: kuşların özelliği kanaryaya geçer. |
| RDFS şeması | Sınıflar, özellikler, tanım ve değer kümeleri | Basit çıkarım: ders veren kişi öğretmendir. |
| OWL ontolojisi | Ayrıklık, sayı kısıtları, mantıksal sınıf tanımları | Tutarlılık denetimi ve zengin çıkarım: "hem öğrenci hem öğretmen olamaz". |

Sağa doğru her basamak daha fazla emek ister ama daha fazla otomatik çıkarım sağlar. Her proje en sağdaki basamağa çıkmak zorunda değildir. Bir e-ticaret sitesinin ürün kategorileri için bir taksonomi çoğu zaman yeterlidir. Bir ilaç etkileşimi sistemi ise mantıksal kısıtlar olmadan güvenilir çalışamaz.

## RDFS ve OWL'a giriş

Ontolojileri web üzerinde paylaşmak için W3C iki dil geliştirdi. İkisi de [Bilgi grafları](./knowledge-graphs) konusunda tanıdığınız **RDF** üçlülerinin üzerine kurulur. Yani bir ontolojinin kendisi de üçlülerden oluşan bir graftır.

### RDFS: temel şema dili

**RDFS** (**RDF Schema**), Şubat 2004'te W3C tavsiyesi oldu; güncel sürümü RDF Schema 1.1 Şubat 2014'te yayımlandı. Birkaç temel kelime getirir:

| RDFS terimi | Anlamı | Örnek |
| --- | --- | --- |
| `rdfs:Class` | Bu bir sınıftır | `ex:Ogrenci a rdfs:Class` |
| `rdfs:subClassOf` | Alt sınıfıdır | `ex:Ogrenci rdfs:subClassOf ex:Kisi` |
| `rdf:type` (kısaca `a`) | Bir örneğidir | `ex:Elif a ex:Ogrenci` |
| `rdfs:subPropertyOf` | Alt özelliğidir | "annesidir", "ebeveynidir"in alt özelliğidir |
| `rdfs:domain` | Özelliğin tanım kümesi: öznenin sınıfı | "ders verir"in öznesi bir Öğretmendir |
| `rdfs:range` | Özelliğin değer kümesi: nesnenin sınıfı | "ders verir"in nesnesi bir Derstir |
| `rdfs:label` | İnsan için okunabilir ad | `"Öğrenci"@tr` |

Şekildeki üniversite şeması Turtle sözdizimiyle şöyle yazılır:

```turtle
@prefix ex:   <http://ornek.org/okul#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .

ex:Kisi      rdfs:subClassOf  ex:Canli .
ex:Ogrenci   rdfs:subClassOf  ex:Kisi .
ex:Ogretmen  rdfs:subClassOf  ex:Kisi .

ex:dersVerir rdfs:domain      ex:Ogretmen ;
             rdfs:range       ex:Ders .

ex:Elif      a                ex:Ogrenci .
ex:Can       ex:dersVerir     ex:Matematik .
```

İlk blok TBox'tır, son iki satır ABox'tır. Gördüğünüz gibi şema ile veri aynı dille, aynı üçlü biçiminde yazılır. Onları ayıran şey kullandıkları kelimelerdir: `rdfs:subClassOf` şemaya, `ex:dersVerir` ise veriye aittir.

### OWL: daha zengin tanımlar

**OWL** (**Web Ontology Language**), Şubat 2004'te W3C tavsiyesi oldu. İkinci sürümü OWL 2, 27 Ekim 2009'da yayımlandı ve 11 Aralık 2012'de ikinci baskısıyla güncellendi. OWL 2'nin kendi tanımıyla OWL, "biçimsel olarak tanımlanmış anlamı olan, Anlamsal Web için bir ontoloji dilidir". RDFS'in söyleyemediği şeyleri söyler:

| OWL yapısı | Ne söyler? | Örnek |
| --- | --- | --- |
| `owl:disjointWith` | İki sınıfın ortak üyesi olamaz | Öğrenci ile Öğretmen ayrıktır |
| `owl:inverseOf` | İki özellik birbirinin tersidir | "ders verir" ile "dersi veren" |
| `owl:TransitiveProperty` | Özellik geçişlidir | "içinde bulunur" |
| `owl:FunctionalProperty` | Bir bireyin bu özellik için en fazla bir değeri olabilir | "doğum tarihi" |
| Sayı kısıtları | Değer sayısı için alt ya da üst sınır | Her öğrencinin en az bir danışmanı vardır |
| `owl:equivalentClass` | İki sınıf aynı üyelere sahiptir | "Ders veren kişi" ile "Öğretmen" aynıdır |
| `owl:sameAs` | İki kimlik aynı bireyi gösterir | İki farklı veritabanındaki aynı kişi |

Ayrıklık aksiyomu Turtle'da tek bir satırdır:

```turtle
@prefix owl: <http://www.w3.org/2002/07/owl#> .

ex:Ogrenci  owl:disjointWith  ex:Ogretmen .
```

OWL ile yazılmış bir ontolojiyi okuyup sonuç çıkaran akıl yürütücüler hazır yazılım olarak bulunur; HermiT ve Pellet bunlara örnektir. Stanford Üniversitesi'nde geliştirilen **Protégé**, ontolojileri bir arayüzden yazmak ve bu akıl yürütücüleri çalıştırmak için en yaygın kullanılan araçtır.

[Bilgi temsili](./knowledge-representation) konusunda anlatılan ifade gücü dengesi burada da geçerlidir. OWL 2 DL adlı sürüm, her sorunun yanıtının sonlu sürede bulunacağını garanti eder. EL, QL ve RL adlı daha dar **profiller** ise daha az şey söylemeyi kabul ederek çok büyük ontolojilerde ya da veritabanlarında hızlı çalışır.

::: tip Akılda tutun
RDFS sınıf hiyerarşisini ve özelliklerin tanım ve değer kümesini yazar. OWL bunlara ayrıklık, tersler, geçişlilik ve sayı kısıtları gibi kesin kurallar ekler. İkisi de üçlülerle yazılır.
:::

## Python ile küçük bir akıl yürütücü

Bir akıl yürütücünün ne yaptığını görmek için, şekildeki şemanın RDFS kısmını işleyen küçük bir program yazalım. Program üç kural uygular:

1. **Alt sınıf kuralı:** X, A sınıfındaysa ve A, B'nin alt sınıfıysa, X de B sınıfındadır.
2. **Tanım kümesi kuralı:** X bir özelliğin öznesiyse, X o özelliğin tanım kümesindeki sınıftadır.
3. **Değer kümesi kuralı:** Y bir özelliğin nesnesiyse, Y o özelliğin değer kümesindeki sınıftadır.

```python
alt_sinif = [                      # TBox: (alt sınıf, üst sınıf)
    ("Öğrenci", "Kişi"),
    ("Öğretmen", "Kişi"),
    ("Kişi", "Canlı"),
]
tanim_kumesi = {"ders verir": "Öğretmen"}   # özelliğin öznesi hangi sınıfta?
deger_kumesi = {"ders verir": "Ders"}       # özelliğin nesnesi hangi sınıfta?

veri = [                           # ABox: yazılmış olgular
    ("Elif", "tür", "Öğrenci"),
    ("Can", "ders verir", "Matematik"),
]

def akil_yurut(veri):
    bilgi = set(veri)
    while True:
        yeni = set()
        for o, y, n in bilgi:
            if y == "tür":                           # 1. alt sınıf kuralı
                for alt, ust in alt_sinif:
                    if n == alt:
                        yeni.add((o, "tür", ust))
            if y in tanim_kumesi:                    # 2. tanım kümesi kuralı
                yeni.add((o, "tür", tanim_kumesi[y]))
            if y in deger_kumesi:                    # 3. değer kümesi kuralı
                yeni.add((n, "tür", deger_kumesi[y]))
        yeni -= bilgi
        if not yeni:
            return bilgi
        bilgi |= yeni

sonuc = akil_yurut(veri)
for uclu in sorted(sonuc - set(veri)):
    print(uclu)
# → ('Can', 'tür', 'Canlı')
# → ('Can', 'tür', 'Kişi')
# → ('Can', 'tür', 'Öğretmen')
# → ('Elif', 'tür', 'Canlı')
# → ('Elif', 'tür', 'Kişi')
# → ('Matematik', 'tür', 'Ders')
```

İki olguyla başladık, altı yeni olgu çıktı. `akil_yurut` fonksiyonu, yeni bir şey çıkmayana kadar üç kuralı tekrar tekrar uygular. Turları izleyelim:

| Tur | Çıkarılan | Kullanılan kural |
| --- | --- | --- |
| 1 | (Elif, tür, Kişi) | Alt sınıf: Öğrenci ⊂ Kişi |
| 1 | (Can, tür, Öğretmen) | Tanım kümesi: "ders verir"in öznesi Öğretmendir |
| 1 | (Matematik, tür, Ders) | Değer kümesi: "ders verir"in nesnesi Derstir |
| 2 | (Elif, tür, Canlı) | Alt sınıf: Kişi ⊂ Canlı |
| 2 | (Can, tür, Kişi) | Alt sınıf: Öğretmen ⊂ Kişi (1. turda çıkarılan bilgiye dayanır) |
| 3 | (Can, tür, Canlı) | Alt sınıf: Kişi ⊂ Canlı |
| 4 | yok | Döngü durur |

(Tablodaki ⊂ işareti "alt sınıfıdır" anlamındadır.) Bu "yeni bir şey çıkmayana kadar kuralları uygula" yöntemi **ileri zincirlemedir** (**forward chaining**); [Çıkarım motorları](./inference-engines) konusunda genel biçimini göreceksiniz. Gerçek RDFS akıl yürütücüleri de özünde benzer kuralları, çok daha verimli biçimde uygular.

### Tanım kümesi bir denetim değildir

Şimdi bir öğrencinin de ders verdiğini yazalım: Elif, asistan olarak Fizik dersini veriyor. Bir veritabanı alışkanlığıyla, sistemin "Elif öğretmen değil, ders veremez" diye hata vermesini beklersiniz. RDFS öyle davranmaz: Tanım kümesi kuralı "Elif bir öğretmendir" sonucunu çıkarır. Elif artık hem Öğrenci hem Öğretmen olur ve RDFS'te bunu yasaklayan hiçbir şey yoktur.

Bu durumu yakalamak için OWL'un ayrıklık aksiyomunu ekleyelim. Önceki programın devamına şu kodu yazıyoruz:

```python
ayrik = [("Öğrenci", "Öğretmen")]    # bu iki sınıfın ortak üyesi olamaz

def tutarsizliklar(bilgi):
    sorunlar = []
    for a, b in ayrik:
        for o, y, n in bilgi:
            if y == "tür" and n == a and (o, "tür", b) in bilgi:
                sorunlar.append(f"{o} hem {a} hem {b} olamaz")
    return sorunlar

veri.append(("Elif", "ders verir", "Fizik"))
print(tutarsizliklar(akil_yurut(veri)))
# → ['Elif hem Öğrenci hem Öğretmen olamaz']
```

Akıl yürütücü önce, tanım kümesi kuralıyla Elif'in Öğretmen olduğunu çıkardı. Sonra `tutarsizliklar` fonksiyonu ayrık sınıfları denetledi ve aynı bireyin iki ayrık sınıfta birden bulunduğunu yakaladı. Bu durumda ontoloji **tutarsızdır** (**inconsistent**): yazılan bilgiler birbiriyle çelişir. Sorun ya veride (Elif gerçekten ders vermiyordur) ya da şemadadır (asistanlar da ders verebilir, tanım kümesi yanlış seçilmiştir).

::: warning Tanım ve değer kümesini doğrulama kuralı sanmak
Veritabanı geçmişi olan geliştiriciler `rdfs:domain` ve `rdfs:range` satırlarını "bu özellik yalnızca öğretmenlere verilebilir" diye bir denetim olarak okur. Oysa W3C'nin OWL 2 tanıtım belgesinin de vurguladığı gibi bunlar bir kısıt değil, bir **çıkarım kuralıdır**: Ders veren her şey öğretmen sayılır. Yanlış girilmiş bir veri hata üretmez, sessizce yanlış bir sınıflandırma üretir. Hata yakalamak istiyorsanız ayrıklık gibi aksiyomlar ekleyin ya da verinizi ayrı bir doğrulama aracıyla denetleyin. W3C bu iş için 2017'de SHACL adlı ayrı bir doğrulama dilini yayımladı.
:::

::: tip Akılda tutun
Ontoloji dillerinde kurallar varsayılan olarak "yeni bilgi çıkar" der, "hata ver" demez. Bir hatanın yakalanması için, iki sonucun birbiriyle çelişebileceğini söyleyen bir aksiyom gerekir.
:::

## Açık dünya varsayımı

[Bilgi temsili](./knowledge-representation) konusunda iki varsayımı tanıdınız. RDF ve OWL **açık dünya varsayımını** (**open-world assumption**) benimser: Yazılmayan bir bilgi yanlış değil, yalnızca bilinmiyordur. Bu seçim web için yerindedir, çünkü web'deki hiçbir kaynak her şeyi bilmez. Ama veritabanı alışkanlığıyla bakınca şaşırtıcı sonuçlar doğurur:

| Durum | Kapalı dünya (veritabanı) | Açık dünya (OWL) |
| --- | --- | --- |
| Elif'in danışmanı yazılmamış | "Danışmanı yok." | "Danışmanını bilmiyoruz." |
| "Her öğrencinin en az bir danışmanı vardır" kuralı ve danışmanı yazılmamış Elif | Kural ihlali, hata | Hata yok: "Elif'in bilmediğimiz bir danışmanı var." |
| Elif ile Ayşe adlı iki kimlik | Kesinlikle iki farklı kişi | Aksi yazılmadıkça aynı kişi olabilirler |

Son satır özellikle şaşırtıcıdır. OWL, iki farklı kimliğin farklı bireyleri gösterdiğini kendiliğinden varsaymaz. Çünkü web'de aynı kişi farklı kaynaklarda farklı kimliklerle anılabilir. Farklı olduklarını bilmek istiyorsanız `owl:differentFrom` ile açıkça yazmanız gerekir.

::: warning Eksik veriyi kısıt ihlali sanmak
OWL'da "her öğrencinin bir danışmanı vardır" diye yazıp danışmanı girilmemiş öğrencilerin listesini almayı beklemeyin. Açık dünyada akıl yürütücü, bu öğrencilerin henüz yazılmamış bir danışmanı olduğunu varsayar ve uyarı vermez. "Eksik kayıtları bul" türünden denetimler kapalı dünya varsayımı gerektirir; bunun için veritabanı sorguları ya da SHACL gibi doğrulama araçları kullanılır.
:::

## Gerçek dünyadan ontolojiler

### Gene Ontology

**Gene Ontology** (**GO**), 1998'de üç model organizmanın, yani meyve sineği, fare ve maya genomları üzerinde çalışan araştırmacılar tarafından kuruldu. Amaç, farklı canlılardaki genlerin ne iş yaptığını **aynı sözcüklerle** anlatabilmekti. Bir fare geni ile bir insan geni aynı işi yapıyorsa, ikisi de aynı GO terimiyle etiketlenir. Böylece bir canlıda öğrenilen bilgi başka bir canlıya aktarılabilir.

GO, bir genin işlevini üç ayrı açıdan anlatır:

| Açı | Soru | Örnek terim |
| --- | --- | --- |
| Moleküler işlev | Gen ürünü moleküler düzeyde ne yapar? | bir enzim etkinliği |
| Biyolojik süreç | Hangi büyük sürecin parçasıdır? | hücre bölünmesi |
| Hücresel bileşen | Hücrenin neresinde çalışır? | çekirdek |

Temmuz 2019'da GO'da yaklaşık 45.000 terim bulunuyordu. GO, bir ontolojinin bir bilim topluluğunu nasıl ortak bir dilde buluşturabileceğinin en başarılı örneklerinden biridir.

### schema.org

**schema.org**, 2 Haziran 2011'de Google, Bing (Microsoft) ve Yahoo! tarafından ortaklaşa başlatıldı; Rus arama motoru Yandex Kasım 2011'de katıldı. Web sayfalarının içeriklerini arama motorlarına yapılandırılmış biçimde anlatabilmeleri için ortak bir kelime dağarcığı sunar: `Person`, `Event`, `Recipe`, `Product` gibi sınıflar ve `name`, `startDate`, `price` gibi özellikler.

Bir yemek tarifi sitesi sayfasına schema.org etiketleri eklerse, arama motoru sayfanın bir tarif olduğunu, pişirme süresini ve kalorisini anlayabilir ve bunları arama sonuçlarında gösterebilir. schema.org biçimsellik yelpazesinde RDFS şeması düzeyindedir: sınıflar ve özellikler vardır ama ağır mantıksal kısıtlar yoktur. Bu bilinçli bir seçimdir; milyonlarca web sitesinin kolayca kullanabilmesi için basit tutulmuştur. Arama motorları bu etiketlerden topladıkları bilgiyi kendi [bilgi graflarını](./knowledge-graphs) beslemek için de kullanır.

### Üst ontolojiler

Gene Ontology ve schema.org belirli bir alanı kapsar. **Üst ontolojiler** (**upper ontology**, **foundational ontology**) ise her alanda geçerli en genel kavramları tanımlamaya çalışır: nesne, olay, süreç, zaman, yer, parça. Bu genel kavramlar üzerinde anlaşan alan ontolojileri birbirine daha kolay bağlanır. BFO (Basic Formal Ontology), DOLCE ve SUMO bilinen üst ontolojilerdir. [Bilgi temsili](./knowledge-representation) konusunda anlatılan Cyc projesinin bilgi tabanı da geniş bir üst ontoloji içerir.

::: tip Akılda tutun
Başarılı ontolojiler bir topluluğun gerçek bir ortak dil ihtiyacından doğar: Gene Ontology biyologların, schema.org web sitelerinin ve arama motorlarının ihtiyacından. Bir ontolojinin değeri, onu kaç kişinin ve programın paylaştığıyla ölçülür.
:::

## Ontoloji tasarlamak

Natalya Noy ve Deborah McGuinness'in Stanford'da 2001'de yayımladığı "Ontology Development 101" rehberi, ilk ontolojinizi kurarken izleyebileceğiniz yedi adım önerir:

1. **Alanı ve kapsamı belirleyin.** Ontoloji hangi alanı kapsayacak, ne için kullanılacak? Rehber, ontolojinin yanıtlaması gereken soruları yazmayı önerir. Bunlara **yeterlilik soruları** (**competency questions**) denir: "Hangi öğretmen hangi dersi veriyor?", "Bir öğrenci kaç ders alabilir?"
2. **Var olan ontolojileri yeniden kullanmayı düşünün.** Kişiler için, yerler için ya da tarihler için çoğu zaman hazır bir sözlük vardır. schema.org'un `Person` sınıfını kullanmak, kendi "Kişi" sınıfınızı icat etmekten daha kolay paylaşılır.
3. **Önemli terimleri listeleyin.** Alanda konuşurken kullandığınız bütün sözcükleri, henüz düzenlemeden yazın.
4. **Sınıfları ve sınıf hiyerarşisini tanımlayın.** Genelden özele, özelden genele ya da en önemli kavramlardan başlayıp iki yöne doğru ilerleyebilirsiniz.
5. **Sınıfların özelliklerini tanımlayın.** Hangi sınıfın hangi özellikleri var, hangi sınıflar hangi ilişkilerle bağlı?
6. **Özelliklerin ayrıntılarını tanımlayın.** Değer türü, izin verilen değerler, en az ve en çok kaç değer alabileceği.
7. **Bireyleri oluşturun.** Sınıfları gerçek örneklerle doldurun.

Rehber, tasarımın en önemli ilkesini de açıkça söyler: Bir alanı modellemenin **tek bir doğru yolu yoktur**. En iyi çözüm, ontolojiyi ne için kullanacağınıza bağlıdır. Ontoloji geliştirme de tek seferlik değil, tekrar tekrar düzeltilen bir süreçtir.

::: warning Sınıf ile bireyi karıştırmak
"Kırmızı şarap" bir sınıf mıdır, yoksa "şarap rengi" özelliğinin bir değeri mi? "İstanbul" bir sınıf mıdır, yoksa "şehir" sınıfının bir bireyi mi? Bu sorular ontoloji tasarımının en sık hatalarını doğurur. Basit bir test kullanın: "Bunun örnekleri olabilir mi?" diye sorun. "Kırmızı şarap"ın örnekleri vardır (bir şişe belirli bir şarap), öyleyse sınıftır. İstanbul'un örnekleri yoktur, öyleyse bir bireydir. Yanlış seçim, ileride "İstanbul'un örnekleri kimlerdir?" gibi anlamsız sorgulara yol açar.
:::

::: warning "Bir türüdür" ile "parçasıdır"ı karıştırmak
"Tekerlek bir arabadır" yanlıştır; tekerlek arabanın bir **parçasıdır**. Ama bir sınıf hiyerarşisi çizerken "Tekerlek"i "Araba"nın altına koymak çok kolaydır. Bu hata yapılırsa, arabaların bütün özellikleri (plaka, motor gücü) tekerleklere de miras kalır. Sınıf hiyerarşisinde yalnızca "her X bir Y'dir" cümlesinin doğru olduğu ilişkileri kullanın; parça–bütün ilişkileri için ayrı bir özellik tanımlayın.
:::

::: danger Kişileri sınıflandıran ontolojiler
Ontolojiler dünyaya bir bakış açısını kodlar ve bu bakış açısı onu kullanan her sisteme yayılır. Kişileri etnik köken, cinsiyet ya da sağlık durumu gibi hassas özelliklere göre sınıflandıran bir şema, yanlış ya da önyargılı (**bias**) kategoriler içeriyorsa, bu kategoriler arama sonuçlarına, kredi kararlarına ve tıbbi kayıtlara taşınır. Üstelik akıl yürütücü bu kategorilerden otomatik çıkarımlar da yapar. Kişilerle ilgili sınıfları tasarlarken etkilenen toplulukları sürece katın, hassas kategorileri yalnızca gerçekten gerekliyse ve hukuki çerçeveye uygun olarak kullanın, şemanın kimin bakış açısını yansıttığını belgeleyin. Bu konu [Yapay zeka etiği](./ethics) ve [Sorumlu yapay zeka](./responsible-ai) başlıklarında ayrıntılı ele alınır.
:::

## Ontoloji, anlamsal ağ ve bilgi grafı

Bu üç kavram aynı çekirdeği paylaştığı için sık sık birbirine karıştırılır. Farkları ve örtüşmeleri kısaca şöyledir:

- **Anlamsal ağ ile ontoloji:** Bir ontolojiyi kağıda çizdiğinizde ortaya bir anlamsal ağ çıkar. Fark, okların anlamının ne kadar kesin olduğundadır. 1970'lerdeki anlamsal ağlarda "is-a" okunun anlamı çoğu zaman belirsizdi; [Anlamsal ağlar](./semantic-networks) konusunda gördüğünüz bu eleştiriler, anlamı mantıkla tanımlanmış betimleme mantığına ve sonunda OWL'a yol açtı. Ontoloji, anlamsal ağ fikrinin biçimselleşmiş halidir.
- **Ontoloji ile bilgi grafı:** Ontoloji çoğunlukla **şemadır** (TBox), bilgi grafı ise çoğunlukla **veridir** (ABox). Wikidata'da "insan", "şehir" gibi sınıflar ve "alt sınıfıdır" ilişkileri ontoloji katmanını, milyonlarca tek tek kişi ve yer ise bilgi grafı katmanını oluşturur. Pratikte "bilgi grafı" sözcüğü çoğu zaman ikisini birlikte anlatır.
- **Üçünün ortak noktası:** Hepsi düğümler ve etiketli kenarlarla çalışır, hepsi kalıtım gibi çıkarımları destekler. Hepsi RDF üçlüleriyle yazılabilir.

| Soru | Yanıt veren yapı |
| --- | --- |
| "Öğretmen nedir, hangi özellikleri olur?" | Ontoloji (şema) |
| "Can kimdir, hangi dersleri verir?" | Bilgi grafı (veri) |
| "Bu iki kavram birbirine nasıl bağlı?" | Anlamsal ağ (gösterim ve kalıtım) |

::: tip Akılda tutun
Ontoloji "ne tür şeyler olabilir ve hangi kurallara uyarlar?" sorusunu, bilgi grafı "hangi şeyler gerçekten var ve onlar hakkında ne biliyoruz?" sorusunu yanıtlar. İyi bir bilgi grafı, iyi bir ontolojinin üzerine kurulur.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Ontoloji | Ontology | Paylaşılan bir kavramsallaştırmanın biçimsel ve açık belirtimi. |
| Kavramsallaştırma | Conceptualization | Bir alanı hangi kavramlar ve ilişkilerle düşündüğümüz. |
| Sınıf | Class, concept | Benzer bireylerin kümesi. |
| Birey | Individual, instance | Bir sınıfın tek bir üyesi. |
| Nesne özelliği | Object property | İki bireyi bağlayan özellik. |
| Veri özelliği | Data property | Bir bireyi bir değere (sayı, metin, tarih) bağlayan özellik. |
| Aksiyom | Axiom | Ontolojide doğru kabul edilen kural ya da kısıt. |
| TBox / ABox | Terminological / assertional box | Şema katmanı (sınıflar, kurallar) ve veri katmanı (bireyler, olgular). |
| Akıl yürütücü | Reasoner | Ontolojiden yeni bilgi çıkaran ve tutarlılığı denetleyen program. |
| Tanım kümesi | Domain | Bir özelliğin öznesinin ait olduğu sınıf. |
| Değer kümesi | Range | Bir özelliğin nesnesinin ait olduğu sınıf. |
| Ayrık sınıflar | Disjoint classes | Ortak üyesi olamayan sınıflar. |
| Tutarsız ontoloji | Inconsistent ontology | Birbiriyle çelişen bilgiler içeren ontoloji. |
| RDFS | RDF Schema | RDF için temel şema dili (2004, 1.1 sürümü 2014). |
| OWL | Web Ontology Language | W3C'nin ontoloji dili (2004; OWL 2: 2009, ikinci baskı 2012). |
| Betimleme mantığı | Description logic | OWL'un temelindeki, sınıfları ve ilişkileri kesin anlamla tanımlayan mantık ailesi. |
| Tezaurus | Thesaurus | Eş, yakın, daha geniş ve daha dar anlamlı terimleri bağlayan sözlük. |
| Üst ontoloji | Upper ontology | Her alanda geçerli en genel kavramları tanımlayan ontoloji. |
| Yeterlilik soruları | Competency questions | Bir ontolojinin yanıtlayabilmesi gereken sorular. |

## Özet

::: tip Özet
- Felsefede ontoloji varlık bilimidir. Bilgisayar biliminde ise bir alanın kavramlarını, ilişkilerini ve kurallarını ortak ve kesin bir sözlükte toplar.
- Gruber (1993) ontolojiyi "bir kavramsallaştırmanın belirtimi" olarak tanımladı; sonraki tanımlar "paylaşılan", "biçimsel" ve "açık" sözcüklerini ekledi.
- Bir ontoloji sınıflardan, bireylerden, özelliklerden ve aksiyomlardan oluşur. Şema katmanı TBox, veri katmanı ABox'tır.
- Terim listesinden OWL ontolojisine uzanan bir biçimsellik yelpazesi vardır; sağa doğru emek de otomatik çıkarım da artar.
- RDFS (2004) alt sınıf, tanım ve değer kümesi gibi temel şema kelimelerini; OWL (2004, OWL 2: 2009) ayrıklık, ters, geçişlilik ve sayı kısıtlarını getirir. İkisi de RDF üçlüleriyle yazılır.
- Tanım ve değer kümesi denetim değil çıkarım kuralıdır; yanlış veri hata değil yanlış sınıflandırma üretir. Hatayı ayrıklık gibi aksiyomlar yakalar.
- OWL açık dünya varsayımıyla çalışır: eksik bilgi bilinmiyor sayılır, iki kimlik aksi yazılmadıkça aynı birey olabilir.
- Gene Ontology (1998) ve schema.org (2011), ortak dil ihtiyacından doğan başarılı örneklerdir.
- Ontoloji tasarımında tek doğru yol yoktur; sınıf ile bireyi, "bir türüdür" ile "parçasıdır"ı karıştırmamak gerekir.
- Ontoloji çoğunlukla şemayı, bilgi grafı çoğunlukla veriyi tutar; anlamsal ağ ise ikisinin ortak atası ve ortak çizim biçimidir.
:::

## Kaynaklar

- [Gruber (1993): A Translation Approach to Portable Ontology Specifications](https://tomgruber.org/writing/ontolingua-kaj-1993/)
- [W3C: OWL 2 Web Ontology Language Document Overview (Second Edition)](https://www.w3.org/TR/owl2-overview/)
- [W3C: OWL 2 Web Ontology Language Primer](https://www.w3.org/TR/owl2-primer/)
- [Noy ve McGuinness: Ontology Development 101 (Stanford)](https://protege.stanford.edu/publications/ontology_development/ontology101.pdf)
- [Wikipedia: Ontology (information science)](https://en.wikipedia.org/wiki/Ontology_(information_science))
- [Wikipedia: Gene Ontology](https://en.wikipedia.org/wiki/Gene_Ontology)
