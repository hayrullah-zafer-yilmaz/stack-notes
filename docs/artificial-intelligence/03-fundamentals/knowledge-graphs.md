---
title: Bilgi grafları (Knowledge Graphs)
description: Bilgi grafının tanımı, graf, düğüm ve kenar kavramları, özne–yüklem–nesne üçlüleri, Python ile üçlü listesi ve kalıp sorguları, çok adımlı sorgular, kimlikler ve Wikidata'nın Q/P numaraları, RDF, Turtle ve SPARQL'e giriş, Google Bilgi Grafı (2012) ve Wikidata (2012) örnekleri, ilişkisel veritabanıyla karşılaştırma, graf üzerinde çıkarım, nitelikler ve zaman, bilgi graflarının sorunları ve büyük dil modelleriyle birlikte kullanımı.
---

# Bilgi grafları (Knowledge Graphs)

Bir arama motoruna "Orhan Pamuk" yazdığınızda, sağda doğum tarihini, kitaplarını ve aldığı ödülleri gösteren bir kutu çıkar. Bu kutunun arkasında bir **bilgi grafı** (**knowledge graph**) durur: gerçek dünyadaki varlıkları ve aralarındaki ilişkileri düğüm ve kenarlarla tutan dev bir ağ. Bu sayfada bir bilgi grafının nasıl kurulduğunu, Python'da üçlü listesiyle nasıl sorgulandığını, RDF ve SPARQL standartlarını ve Google Bilgi Grafı ile Wikidata gibi gerçek örnekleri göreceksiniz.

::: info Bu konuda
- Graf, düğüm, kenar ve varlık kavramları
- Bilginin özne, yüklem ve nesneden oluşan üçlülerle yazılması
- Python'da üçlü listesi, kalıp sorguları ve çok adımlı sorgular
- Kimlik sorunu ve Wikidata'nın Q/P numaraları
- RDF, Turtle ve SPARQL'e giriş
- Tarihçe: Anlamsal Web'den Google Bilgi Grafı'na ve Wikidata'ya
- Bilgi grafı ile ilişkisel veritabanı farkı
- Graf üzerinde çıkarım: geçişli ve ters ilişkiler
- Sorunlar: eksiklik, hata, zaman; büyük dil modelleriyle birlikte kullanım
:::

## Graf, düğüm ve kenar

Bilgi grafını anlamak için önce **graf** (**graph**) kavramını tanıyalım. Matematikte ve bilgisayar biliminde graf, noktalardan ve bu noktaları birleştiren çizgilerden oluşan bir yapıdır:

- **Düğüm** (**node**): Graftaki her bir noktadır. Bir şehir, bir kişi, bir kavram olabilir.
- **Kenar** (**edge**): İki düğümü birleştiren bağdır. Kenarın bir yönü varsa (A'dan B'ye) **yönlü kenar** (**directed edge**) denir ve okla çizilir.

Metro haritası bir graftır: duraklar düğüm, aralarındaki hatlar kenardır. Aile ağacı da bir graftır: kişiler düğüm, "annesidir", "babasıdır" bağları kenardır. Graf, arama algoritmalarının da temel yapısıdır; [Arama algoritmaları](./search-algorithms) konusunda bir grafın içinde yol aramayı göreceksiniz.

Bilgi grafında düğümler genellikle **varlıklardır** (**entity**): Orhan Pamuk, İstanbul, Türkiye gibi gerçek dünyadaki tek tek şeyler. Bazı düğümler de "insan", "şehir" gibi **sınıflardır**. Kenarlar ise ilişkilerdir ve her kenarın bir **etiketi** vardır: "doğum yeri", "ülke", "başkent". Metro haritasındaki bütün hatlar "bağlıdır" anlamına gelirken, bilgi grafında her kenar ayrı bir şey söyler.

"Bilgi grafı" teriminin tek ve herkesçe kabul edilmiş bir tanımı yoktur. Pratik bir tanım şudur: Bilgi grafı, gerçek dünyadaki varlıkları, onların türlerini ve aralarındaki ilişkileri etiketli bir graf olarak tutan ve bu yapı üzerinde sorgu ve çıkarım yapmayı sağlayan bir bilgi tabanıdır.

::: tip Akılda tutun
Bilgi grafında düğüm "şey", kenar "o şeyle başka bir şey arasındaki ilişki"dir. Her kenarın bir yönü ve bir etiketi vardır; etiket, ilişkinin ne olduğunu söyler.
:::

## Bilginin yapı taşı: üçlü

Bilgi grafındaki her kenar, tek bir cümleye karşılık gelir: "Orhan Pamuk'un doğum yeri İstanbul'dur." Bu cümlenin üç parçası vardır:

| Parça | İngilizcesi | Bu örnekte | Görevi |
| --- | --- | --- | --- |
| Özne | Subject | Orhan Pamuk | Hakkında konuşulan şey; okun çıktığı düğüm |
| Yüklem | Predicate | doğum yeri | İlişkinin türü; okun etiketi |
| Nesne | Object | İstanbul | İlişkinin vardığı şey; okun vardığı düğüm |

Bu üç parçalık birime **üçlü** (**triple**) denir. Türkçe dilbilgisindeki özne ve yüklem kavramlarıyla aynı adları taşır ama buradaki "yüklem", cümlenin fiili değil ilişkinin adıdır. Bir bilgi grafı, aslında çok sayıda üçlünün bir araya gelmesidir. Graf çizimi ile üçlü listesi aynı bilginin iki görünüşüdür.

<AiKgGraphDiagram />

### Python'da bir üçlü listesi

Python'da bir üçlüyü üç elemanlı bir **demet** (**tuple**) olarak yazabilirsiniz. Demet, parantez içinde virgülle ayrılmış ve sonradan değiştirilemeyen bir değer dizisidir. Bütün grafı da bu demetlerin bir listesi olarak tutarız:

```python
uclu_listesi = [
    ("Orhan Pamuk", "tür", "insan"),
    ("Orhan Pamuk", "doğum yeri", "İstanbul"),
    ("Orhan Pamuk", "ödül", "Nobel Edebiyat Ödülü"),
    ("Aziz Sancar", "tür", "insan"),
    ("Aziz Sancar", "doğum yeri", "Savur"),
    ("Aziz Sancar", "ödül", "Nobel Kimya Ödülü"),
    ("İstanbul", "tür", "şehir"),
    ("İstanbul", "ülke", "Türkiye"),
    ("Savur", "tür", "ilçe"),
    ("Savur", "ülke", "Türkiye"),
    ("Ankara", "tür", "şehir"),
    ("Türkiye", "başkent", "Ankara"),
]
```

On iki satır, on iki olgu. Orhan Pamuk 2006'da Nobel Edebiyat Ödülü'nü, Mardin'in Savur ilçesinde doğan Aziz Sancar ise 2015'te Nobel Kimya Ödülü'nü aldı. Grafta bu yıllar henüz yok; onları nasıl ekleyeceğimizi aşağıda göreceğiz.

### Kalıp sorguları

Bir bilgi grafına soru sormanın en temel yolu, bir **kalıp** (**pattern**) vermektir. Kalıp da bir üçlüdür, ama bazı yerleri boş bırakılır: "(Orhan Pamuk, ?, ?)" kalıbı "Orhan Pamuk hakkında ne biliyorsun?" demektir. "(?, ülke, Türkiye)" ise "Türkiye'de olan ne var?" demektir. Boş bırakılan yerlere **değişken** (**variable**) denir.

Aşağıdaki `sorgula` fonksiyonu boş yerler için `None` alır. `None`, Python'da "değer yok" anlamına gelen özel değerdir:

```python
def sorgula(ozne=None, yuklem=None, nesne=None):
    sonuc = []
    for o, y, n in uclu_listesi:
        # Verilen her parça eşleşmeli; None verilen parça her şeyle eşleşir
        if ozne is not None and o != ozne:
            continue
        if yuklem is not None and y != yuklem:
            continue
        if nesne is not None and n != nesne:
            continue
        sonuc.append((o, y, n))
    return sonuc

print(sorgula(ozne="Orhan Pamuk"))
# → [('Orhan Pamuk', 'tür', 'insan'), ('Orhan Pamuk', 'doğum yeri', 'İstanbul'), ('Orhan Pamuk', 'ödül', 'Nobel Edebiyat Ödülü')]

print(sorgula(yuklem="ülke", nesne="Türkiye"))
# → [('İstanbul', 'ülke', 'Türkiye'), ('Savur', 'ülke', 'Türkiye')]

print(sorgula(yuklem="tür", nesne="insan"))
# → [('Orhan Pamuk', 'tür', 'insan'), ('Aziz Sancar', 'tür', 'insan')]

print(sorgula(ozne="Türkiye", yuklem="nüfus"))
# → []
```

Fonksiyon bütün üçlüleri sırayla dolaşır. Her üçlü için, verilen parçaları karşılaştırır; bir tanesi bile tutmazsa `continue` ile o üçlüyü atlar. Hepsi tutarsa üçlüyü sonuca ekler.

- İlk sorguda yalnızca özne verildi. Orhan Pamuk'la başlayan üç üçlünün hepsi geldi.
- İkinci sorguda yüklem ve nesne verildi, özne boş bırakıldı. "Türkiye'de olan şeyler" sorusunun yanıtı İstanbul ve Savur oldu.
- Üçüncü sorgu, "insan" sınıfının bütün örneklerini buldu.
- Dördüncü sorgu boş liste döndürdü, çünkü grafta Türkiye'nin nüfusu yok. Bu, "nüfusu yoktur" değil, "nüfusunu bilmiyoruz" demektir; [Bilgi temsili](./knowledge-representation) konusundaki **açık dünya varsayımını** hatırlayın.

### Çok adımlı sorgular

Bilgi grafının asıl gücü, ilişkileri **zincirleme** izleyebilmesidir. "Aziz Sancar'ın doğduğu yer hangi ülkede ve o ülkenin başkenti neresi?" sorusu üç kenarı arka arkaya izlemeyi gerektirir: doğum yeri, ülke, başkent. Buna **çok adımlı sorgu** (**multi-hop query**) denir:

```python
def tek_deger(ozne, yuklem):
    # Bir özne ve yüklem için bulunan ilk nesneyi döndür, yoksa None
    bulunan = sorgula(ozne=ozne, yuklem=yuklem)
    return bulunan[0][2] if bulunan else None

def dogdugu_ulkenin_baskenti(kisi):
    sehir = tek_deger(kisi, "doğum yeri")   # 1. adım: kişi → doğum yeri
    ulke = tek_deger(sehir, "ülke")         # 2. adım: doğum yeri → ülke
    return tek_deger(ulke, "başkent")       # 3. adım: ülke → başkent

print(dogdugu_ulkenin_baskenti("Aziz Sancar"))  # → Ankara

# Türkiye'de doğmuş bütün insanlar ve aldıkları ödüller
for kisi, _, _ in sorgula(yuklem="tür", nesne="insan"):
    sehir = tek_deger(kisi, "doğum yeri")
    if tek_deger(sehir, "ülke") == "Türkiye":
        print(kisi, "→", tek_deger(kisi, "ödül"))
# → Orhan Pamuk → Nobel Edebiyat Ödülü
# → Aziz Sancar → Nobel Kimya Ödülü
```

`dogdugu_ulkenin_baskenti` fonksiyonu Aziz Sancar'dan başladı, "doğum yeri" kenarıyla Savur'a, "ülke" kenarıyla Türkiye'ye, "başkent" kenarıyla Ankara'ya ulaştı. Grafta "Aziz Sancar'ın doğduğu ülkenin başkenti Ankara'dır" diye bir üçlü yoktu. Yanıt, üç ayrı olgunun birleştirilmesiyle **çıkarıldı**.

İkinci bölümdeki döngüde `for kisi, _, _ in ...` yazımı, her üçlünün yalnızca ilk parçasını `kisi` adına almamızı sağlar. Alt çizgi (`_`), Python'da "bu değeri kullanmayacağım" anlamında yaygın bir addır.

::: tip Akılda tutun
Bir bilgi grafı, hiçbir yerde tek satır olarak yazılmamış soruları da yanıtlayabilir: yanıt, birkaç kenarı arka arkaya izleyerek bulunur. Grafın değeri, olgulardan çok olgular arasındaki bağlardadır.
:::

## Kimlik sorunu: aynı ad, farklı şeyler

Yukarıdaki örnekte düğümlere adlarıyla seslendik: "İstanbul", "Ankara". Küçük bir örnekte bu yeterlidir. Ama gerçek dünyada adlar tekil değildir:

- "Ankara" bir şehrin, bir ilin ve bir keçi ırkının adıdır.
- "Ahmet Yılmaz" adını taşıyan binlerce kişi vardır.
- Aynı şehir farklı dillerde farklı adlar alır: İstanbul, Istanbul, Constantinople.

Bu yüzden gerçek bilgi grafları her varlığa ad yerine **benzersiz bir kimlik** (**identifier**) verir. Wikidata'da her varlık "Q" harfiyle başlayan bir numarayla, her ilişki ise "P" harfiyle başlayan bir numarayla tanınır. Örneğin 2026 itibarıyla Wikidata'da:

| Kimlik | Anlamı |
| --- | --- |
| Q43 | Türkiye |
| Q406 | İstanbul |
| Q3640 | Ankara |
| P17 | ülke (**country**) |
| P36 | başkent (**capital**) |
| P31 | şunun örneğidir (**instance of**) |

Bu kimliklerle "Türkiye'nin başkenti Ankara'dır" bilgisi `(Q43, P36, Q3640)` üçlüsü olur. Hangi dilde yazarsanız yazın kimlikler değişmez; "Türkiye" etiketi ise her dil için ayrıca tutulur. Böylece aynı graf, Türkçe ve İngilizce arayüzlere aynı anda hizmet eder.

::: warning Adı kimlik olarak kullanmak
Küçük denemelerde adları düğüm olarak kullanmak pratiktir ama gerçek veride sessiz hatalara yol açar. İki farklı "Ankara" aynı düğümde birleşirse, keçi ırkının özellikleri şehre bulaşır. Bir varlığın adı değişirse (bir şirketin yeni adı gibi) bütün bağlar kopar. Varlıklara her zaman anlamsız ama benzersiz bir kimlik verin, adı ise ayrı bir "etiket" ilişkisi olarak tutun.
:::

## RDF: üçlüler için ortak bir dil

Herkes kendi biçiminde üçlü yazarsa, iki farklı kurumun grafını birleştirmek zor olur. Bu sorunu çözmek için web standartlarını belirleyen kuruluş **W3C** (**World Wide Web Consortium**), **RDF** (**Resource Description Framework**) adlı bir standart geliştirdi. RDF'in ilk resmi tavsiyesi (W3C'nin "standart" yerine kullandığı ad) Şubat 1999'da, bugün geçerli olan RDF 1.1 ise Şubat 2014'te yayımlandı. Yeni sürüm RDF 1.2 üzerindeki çalışma Kasım 2026'da hala aday tavsiye (**Candidate Recommendation**) aşamasındaydı.

RDF'te bir üçlünün parçaları şunlar olabilir:

- **IRI** (**Internationalized Resource Identifier**): Web adresine benzeyen benzersiz bir kimlik, örneğin `http://www.wikidata.org/entity/Q43`. Özne, yüklem ve nesne IRI olabilir. Yüklem her zaman IRI'dir.
- **Değişmez** (**literal**): Bir metin, sayı ya da tarih gibi değer, örneğin `"Türkiye"@tr` ya da `"2006"`. Yalnızca nesne konumunda bulunabilir.
- **Boş düğüm** (**blank node**): Adı olmayan, yalnızca yapı kurmak için kullanılan bir düğüm.

RDF bir veri modelidir; bu modeli dosyaya yazmanın birkaç yolu vardır. İnsanların en kolay okuduğu biçim **Turtle**'dır:

```turtle
@prefix ex: <http://ornek.org/> .
@prefix wd: <http://www.wikidata.org/entity/> .

ex:OrhanPamuk  ex:tur        ex:Insan ;
               ex:dogumYeri  wd:Q406 ;
               ex:ad         "Orhan Pamuk"@tr .

wd:Q406        ex:ulke       wd:Q43 .
wd:Q43         ex:baskent    wd:Q3640 .
```

Her satır bir üçlüdür ve nokta ile biter. `@prefix` satırları uzun adresleri kısaltır: `wd:Q406`, aslında `http://www.wikidata.org/entity/Q406` demektir. Noktalı virgül (`;`), "aynı özneyle devam et" anlamına gelir; ilk üç üçlünün öznesi `ex:OrhanPamuk`'tur. `"Orhan Pamuk"@tr` ise Türkçe etiketli bir metin değişmezidir. Aynı veri RDF/XML ya da JSON-LD gibi başka biçimlerde de yazılabilir; anlam değişmez.

## SPARQL: bilgi grafına soru sormak

Python'daki `sorgula` fonksiyonunun standart karşılığı **SPARQL** sorgu dilidir. SPARQL, Ocak 2008'de W3C tavsiyesi oldu; bugün yaygın kullanılan SPARQL 1.1 ise Mart 2013'te yayımlandı. Bir SPARQL sorgusu, içinde değişkenler bulunan üçlü kalıplarından oluşur. Değişkenler soru işaretiyle başlar.

Wikidata'nın herkese açık sorgu servisinde "Türkiye'nin başkenti nedir?" sorusu şöyle yazılır:

```sparql
SELECT ?baskent WHERE {
  wd:Q43 wdt:P36 ?baskent .
}
```

Bu sorgu, öznesi Türkiye (`wd:Q43`), yüklemi başkent (`wdt:P36`) olan bütün üçlüleri arar ve nesneyi `?baskent` değişkenine koyar. Yanıt Ankara'nın kimliği olan `wd:Q3640` olur. Çok adımlı sorgu da aynı mantıkla, kalıpları arka arkaya yazarak kurulur:

```sparql
SELECT ?kisi WHERE {
  ?kisi wdt:P19 ?yer .
  ?yer  wdt:P17 wd:Q43 .
}
```

Bu sorgu "doğum yeri (P19) bir yer olan ve o yerin ülkesi (P17) Türkiye olan bütün kişileri" bulur. İki kalıp `?yer` değişkeniyle birbirine bağlanır; Python örneğimizdeki iki adımlı döngünün tek bir sorguya dönüşmüş halidir.

::: tip Akılda tutun
RDF bilginin nasıl yazılacağını, SPARQL ise nasıl sorulacağını standartlaştırır. Bir SPARQL sorgusu, boşlukları değişkenlerle doldurulacak üçlü kalıplarının listesidir.
:::

## Tarihçe: Anlamsal Web'den bilgi graflarına

Bilgiyi graf olarak çizme fikri çok eskidir; [Anlamsal ağlar](./semantic-networks) konusunda 1950'lere uzanan geçmişini göreceksiniz. Bugünkü anlamıyla bilgi graflarının yolu ise web ile açıldı.

<AiKgTimelineDiagram />

- **1999 ve 2001:** Web'in mucidi Tim Berners-Lee, web sayfalarının yalnızca insanlar için değil makineler için de anlamlı olmasını istiyordu. RDF'in ilk sürümü 1999'da yayımlandı. Berners-Lee, James Hendler ve Ora Lassila'nın Mayıs 2001'de *Scientific American* dergisinde yayımlanan makalesi bu vizyona **Anlamsal Web** (**Semantic Web**) adını verdi.
- **2004:** RDF'e sınıf ve özellik tanımlamayı ekleyen **RDFS** (**RDF Schema**) ve daha zengin tanımlar için **OWL** (**Web Ontology Language**) W3C tavsiyesi oldu. İkisi [Ontolojiler](./ontologies) konusunda anlatılır.
- **2007:** Wikipedia'daki bilgi kutularından üçlüler çıkaran **DBpedia** ve herkesin veri ekleyebildiği **Freebase** kuruldu. Freebase'i geliştiren Metaweb şirketini Google 2010'da satın aldı.
- **2008:** SPARQL sorgu dili W3C tavsiyesi oldu.
- **16 Mayıs 2012:** Google, "Introducing the Knowledge Graph: things, not strings" başlıklı yazıyla **Google Bilgi Grafı**'nı (**Google Knowledge Graph**) duyurdu. Duyuruya göre graf o tarihte 500 milyondan fazla nesne ve bu nesneler hakkında 3,5 milyardan fazla olgu ve ilişki içeriyordu. "Things, not strings" (dizgeler değil, şeyler) sözü, aramanın artık yalnızca sözcük eşleştirmeyle değil, sözcüklerin işaret ettiği gerçek varlıklarla çalışacağını anlatıyordu. "Bilgi grafı" terimi bu duyurudan sonra yaygınlaştı.
- **29 Ekim 2012:** Wikimedia Deutschland'ın geliştirdiği **Wikidata** yayına girdi. Wikidata, herkesin düzenleyebildiği, Wikipedia'nın bütün dil sürümlerine ortak veri sağlayan bir bilgi grafıdır.
- **Aralık 2014:** Google, Freebase'i kapatıp verisini Wikidata'ya aktarma kararını duyurdu.
- **Eylül 2015:** Wikidata'nın SPARQL sorgu servisi (Wikidata Query Service) açıldı.
- **2024:** Microsoft Research, büyük dil modelleriyle bilgi graflarını birleştiren GraphRAG yaklaşımını tanıttı.

### İki gerçek örnek

| | Google Bilgi Grafı | Wikidata |
| --- | --- | --- |
| Başlangıç | 16 Mayıs 2012 | 29 Ekim 2012 |
| Kim tutar? | Google | Gönüllü topluluk; Wikimedia Vakfı barındırır, Wikimedia Deutschland geliştirir |
| Erişim | Arama sonuçlarındaki bilgi panelleri ve Google hizmetleri | Herkese açık; web arayüzü, SPARQL servisi ve indirilebilir veri |
| Lisans | Şirkete ait | Yapılandırılmış veri CC0 (kamu malı) |
| Ölçek | 2012 duyurusunda 500 milyondan fazla nesne | Ekim 2026'da 123 milyondan fazla veri varlığı |

Wikidata'da her bilgi bir **ifade** (**statement**) olarak tutulur: bir özellik ve bir değer. İfadelere kaynak da eklenebilir; böylece "bu bilgiyi kim, nereden söyledi?" sorusu yanıtlanabilir. Bilgi grafının değerini artıran şey çoğu zaman olguların kendisi kadar bu kaynaklardır.

::: tip Akılda tutun
Bilgi grafı fikri yeni değildir; yeni olan 2012'den sonra ulaşılan ölçek ve kullanımdır. Google Bilgi Grafı bir şirketin kapalı grafına, Wikidata ise herkesin okuyup yazabildiği açık bir grafa örnektir.
:::

## Bilgi grafı ile ilişkisel veritabanı

Verileri saklamanın en yaygın yolu **ilişkisel veritabanıdır** (**relational database**): bilgiler sütunları önceden belirlenmiş tablolarda tutulur. Bilgi grafı neden ayrı bir yapı olarak gelişti?

| | İlişkisel veritabanı | Bilgi grafı |
| --- | --- | --- |
| Temel birim | Satır (kayıt) | Üçlü (kenar) |
| Şema | Önceden kesin olarak belirlenir; yeni sütun eklemek yapıyı değiştirir | Esnektir; yeni bir ilişki türü yeni üçlüler eklenerek gelir |
| İlişki sorguları | Tabloları birleştirerek (**join**) yapılır; çok adımlı sorgular ağırlaşır | Kenarları izleyerek yapılır; çok adımlı sorgular doğaldır |
| Eksik bilgi | Boş hücre (`NULL`) | Üçlü yoktur |
| Varsayım | Genellikle kapalı dünya | Genellikle açık dünya |
| Güçlü olduğu yer | Yapısı belli, çok sayıda benzer kayıt: siparişler, maaşlar | Çok çeşitli varlıklar ve ilişkiler: ansiklopedik bilgi, ürün ve kişi ağları |

Bir şirketin sipariş kayıtları her gün aynı sütunlarla gelir; bunun için tablo idealdir. Bir ansiklopedide ise bir kişinin "eşi", bir şehrin "kardeş şehri", bir kitabın "çevirmeni" vardır ve her gün yeni bir ilişki türü eklenebilir. Bu çeşitliliği önceden belirlenmiş tablolara sığdırmak zordur; bilgi grafı bu yüzden esnek olmayı seçer.

::: warning "Bilgi grafı veritabanının yerini alır" yanılgısı
Bilgi grafı, ilişkisel veritabanının daha modern bir sürümü değildir; farklı bir iş için tasarlanmıştır. Banka hesapları gibi yapısı sabit, kesin ve kapalı dünya varsayımı gerektiren verilerde ilişkisel veritabanı hala daha uygundur. İkisi aynı kurumda çoğu zaman birlikte kullanılır.
:::

## Graf üzerinde çıkarım

Bir bilgi grafı yalnızca yazılanı döndürmekle kalmaz; ilişkilerin özelliklerini bildiğinde yeni üçlüler de üretebilir. İki yaygın özellik şunlardır:

- **Geçişli ilişki** (**transitive relation**): A, B'nin içindeyse ve B, C'nin içindeyse, A da C'nin içindedir. "İçinde bulunur", "atasıdır", "alt sınıfıdır" geçişli ilişkilerdir.
- **Ters ilişki** (**inverse relation**): "A'nın doğum yeri B'dir" doğruysa, "B, A'nın doğum yeridir" de doğrudur. İki yönden biri yazıldığında öbürü çıkarılabilir.

Aşağıdaki program bu iki özelliği kullanarak küçük bir grafı genişletiyor:

```python
uclu_listesi = [
    ("Moda", "içinde bulunur", "Kadıköy"),
    ("Kadıköy", "içinde bulunur", "İstanbul"),
    ("İstanbul", "içinde bulunur", "Türkiye"),
    ("Orhan Pamuk", "doğum yeri", "İstanbul"),
]

gecisli = {"içinde bulunur"}                       # geçişli ilişkiler
ters = {"doğum yeri": "doğum yeri olduğu kişi"}    # ilişki → ters ilişkisi

def cikarim_yap(uclu_listesi):
    bilgi = set(uclu_listesi)
    while True:
        yeni = set()
        for o, y, n in bilgi:
            if y in ters:                          # tersini ekle
                yeni.add((n, ters[y], o))
            if y in gecisli:                       # (o, y, n) ve (n, y, n2) → (o, y, n2)
                for o2, y2, n2 in bilgi:
                    if y2 == y and o2 == n:
                        yeni.add((o, y, n2))
        yeni -= bilgi                              # zaten bilinenleri çıkar
        if not yeni:                               # yeni bir şey yoksa dur
            return bilgi
        bilgi |= yeni                              # yenileri ekle, bir tur daha

sonuc = cikarim_yap(uclu_listesi)
for uclu in sorted(sonuc - set(uclu_listesi)):
    print(uclu)
# → ('Kadıköy', 'içinde bulunur', 'Türkiye')
# → ('Moda', 'içinde bulunur', 'Türkiye')
# → ('Moda', 'içinde bulunur', 'İstanbul')
# → ('İstanbul', 'doğum yeri olduğu kişi', 'Orhan Pamuk')
print(len(uclu_listesi), "→", len(sonuc))  # → 4 → 8
```

`cikarim_yap` fonksiyonu üçlüleri bir **kümeye** (**set**) koyar. Küme, aynı elemanı iki kez tutmayan bir koleksiyondur; böylece aynı üçlü iki kez eklenmez. Sonra şu turları atar:

| Tur | Yeni üçlüler | Neden? |
| --- | --- | --- |
| 1 | (İstanbul, doğum yeri olduğu kişi, Orhan Pamuk) | "doğum yeri"nin tersi |
| 1 | (Moda, içinde bulunur, İstanbul) | Moda → Kadıköy → İstanbul |
| 1 | (Kadıköy, içinde bulunur, Türkiye) | Kadıköy → İstanbul → Türkiye |
| 2 | (Moda, içinde bulunur, Türkiye) | Moda → İstanbul (1. turda çıkarıldı) → Türkiye |
| 3 | yok | Döngü durur |

Dört üçlüyle başladık, sekiz üçlüyle bitirdik. İkinci turdaki çıkarımın, birinci turda üretilen bir üçlüye dayandığına dikkat edin: yeni bilgi yeni bilgiyi doğurur. Bu "yeni bir şey çıkmayana kadar kuralları uygula" yöntemine **ileri zincirleme** (**forward chaining**) denir; ayrıntısı [Çıkarım motorları](./inference-engines) konusundadır. Hangi ilişkinin geçişli, hangisinin hangisinin tersi olduğunu söyleyen bilgi ise grafın **şemasıdır** ve genellikle bir [ontoloji](./ontologies) ile tanımlanır.

::: tip Akılda tutun
Bir ilişkinin geçişli ya da başka bir ilişkinin tersi olduğunu bir kez yazmak, binlerce üçlüyü tek tek yazmaktan kurtarır. Bilgi grafının akıllı yanı, olgulardan çok bu ilişki kurallarındadır.
:::

## Nitelikler ve zaman

"Türkiye'nin başkenti Ankara'dır" bugün doğrudur; ama Ankara başkent olarak 13 Ekim 1923'te ilan edildi, Osmanlı Devleti'nin başkenti ise İstanbul'du. "Orhan Pamuk Nobel Ödülü aldı" bilgisi de yılı olmadan eksiktir. Düz bir üçlü `(özne, yüklem, nesne)` bu tür ek bilgiyi tutamaz.

Gerçek bilgi grafları bu yüzden üçlülere **nitelik** (**qualifier**) ekler. Wikidata'da bir ifadeye "başlangıç zamanı", "bitiş zamanı" ya da "kaynak" gibi nitelikler bağlanabilir. Python örneğimizde bunu, üçlüye dördüncü bir alan olarak bir sözlük ekleyerek taklit edebiliriz:

```python
ifadeler = [
    ("Orhan Pamuk", "ödül", "Nobel Edebiyat Ödülü", {"yıl": 2006}),
    ("Aziz Sancar", "ödül", "Nobel Kimya Ödülü", {"yıl": 2015}),
]

for kisi, _, odul, nitelik in ifadeler:
    print(f"{kisi}: {odul} ({nitelik['yıl']})")
# → Orhan Pamuk: Nobel Edebiyat Ödülü (2006)
# → Aziz Sancar: Nobel Kimya Ödülü (2015)
```

Her ifadenin sonunda artık bir sözlük var. `nitelik['yıl']` ile o sözlükten yılı okuduk. Gerçek sistemlerde nitelikler de birer üçlü olarak, ifadenin kendisine bağlanan ek düğümlerle tutulur; ama fikir aynıdır.

::: warning Zamanı unutmak
Bir bilgi grafına zaman bilgisi olmadan "X'in CEO'su Y'dir" yazarsanız, Y görevden ayrıldığında graf yanlış bilgi vermeye başlar ve bunu kimse fark etmez. Değişebilecek her ilişkiye başlangıç ve bitiş zamanı ekleyin ya da en azından bilginin hangi tarihte doğru olduğunu not edin.
:::

## Bilgi graflarının sorunları

Bilgi grafları güçlüdür ama doğruluğun kendisi değildir. Yaygın sorunlar şunlardır:

- **Eksiklik** (**incompleteness**): Hiçbir graf her şeyi bilmez. Ünlü kişiler hakkında çok, sıradan kişiler ve küçük yerler hakkında az bilgi bulunur. Bu dengesizlik, graftan beslenen sistemleri de dengesiz kılar.
- **Hatalar ve çelişkiler**: Otomatik çıkarılan ya da gönüllülerce girilen bilgiler yanlış olabilir. İki kaynak aynı kişiye iki farklı doğum tarihi verebilir.
- **Güncellik**: Dünya değişir, graf her zaman aynı hızla değişmez.
- **Kasıtlı bozma** (**vandalism**): Herkesin düzenleyebildiği graflarda kötü niyetli değişiklikler yapılabilir. Wikidata gibi projeler bu yüzden değişiklikleri izleyen gönüllülere ve otomatik denetimlere dayanır.

::: danger Yanlış bilginin yayılması
Bir bilgi grafındaki tek bir yanlış üçlü, o grafı kullanan arama motorları, sesli asistanlar ve sohbet botları aracılığıyla milyonlarca kişiye "kesin bilgi" gibi sunulabilir. Kişilerle ilgili yanlış bilgiler (yanlış bir ölüm haberi, yanlış bir suç kaydı) doğrudan zarar verir. Bir graftan beslenen sistem kuruyorsanız kaynak bilgisini koruyun, kişiler hakkındaki hassas iddiaları ek doğrulamadan geçirin ve kullanıcılara hatayı bildirme yolu sunun.
:::

## Bilgi grafları ve büyük dil modelleri

**Büyük dil modelleri** (**LLM**) akıcı metin üretir ama bilgilerinin kaynağını gösteremez ve bazen yanlış bilgi uydurur. Bilgi grafları ise kesin ve kaynağı belli olgular tutar ama doğal dilde soru anlamakta zayıftır. İki yapının güçlü yanları birbirini tamamlar:

- Dil modeli, kullanıcının sorusunu bir graf sorgusuna (örneğin SPARQL'e) çevirebilir.
- Graftan getirilen olgular, dil modelinin yanıtına kanıt olarak eklenebilir. Belgeleri ya da olguları önce getirip sonra yanıt üretme yöntemine **getirmeyle zenginleştirilmiş üretim** (**retrieval-augmented generation**, **RAG**) denir.
- Tersine, dil modelleri metinlerden yeni üçlüler çıkararak graf kurmaya yardım edebilir. Microsoft Research'ün 2024'te tanıttığı GraphRAG, belgelerden dil modeliyle bir bilgi grafı çıkarıp yanıtları bu grafa dayandırır.

::: tip Akılda tutun
Dil modeli soruyu anlamakta, bilgi grafı olguyu doğru tutmakta iyidir. Doğruluğun önemli olduğu sistemlerde yanıtın olgusal kısmını graftan, ifadesini modelden alın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Bilgi grafı | Knowledge graph | Varlıkları ve aralarındaki ilişkileri etiketli bir graf olarak tutan bilgi tabanı. |
| Graf, düğüm, kenar | Graph, node, edge | Noktalardan ve onları birleştiren bağlardan oluşan yapı ve parçaları. |
| Varlık | Entity | Grafta düğüm olarak tutulan tek bir şey: kişi, yer, kurum. |
| Üçlü | Triple | Özne, yüklem ve nesneden oluşan bilgi birimi. |
| Özne, yüklem, nesne | Subject, predicate, object | Üçlünün parçaları: hakkında konuşulan şey, ilişki ve ilişkinin vardığı şey. |
| Kalıp | Pattern | Bazı yerleri değişken olan, eşleşen üçlüleri bulmaya yarayan üçlü. |
| Çok adımlı sorgu | Multi-hop query | Birkaç kenarı arka arkaya izleyen sorgu. |
| Kimlik | Identifier | Bir varlığı adından bağımsız ve benzersiz olarak tanımlayan değer. |
| RDF | Resource Description Framework | W3C'nin üçlüler için standart veri modeli. |
| IRI | Internationalized Resource Identifier | RDF'te kaynakları tanımlayan benzersiz adres. |
| Değişmez | Literal | Metin, sayı ya da tarih gibi değer. |
| Turtle | Turtle | RDF'i insanların okuyabileceği biçimde yazmaya yarayan sözdizimi. |
| SPARQL | SPARQL | RDF grafları için standart sorgu dili. |
| Geçişli ilişki | Transitive relation | A→B ve B→C olduğunda A→C'yi de doğuran ilişki. |
| Ters ilişki | Inverse relation | Aynı bağı öbür yönden söyleyen ilişki. |
| Nitelik | Qualifier | Bir ifadeye eklenen zaman, kaynak gibi ek bilgi. |
| Anlamsal Web | Semantic Web | Web'deki verinin makinelerce anlaşılabilir olması vizyonu. |
| Getirmeyle zenginleştirilmiş üretim | Retrieval-augmented generation (RAG) | Dil modelinin yanıtını getirilen belgelere ya da olgulara dayandırma yöntemi. |

## Özet

::: tip Özet
- Bilgi grafı, gerçek dünyadaki varlıkları düğüm, aralarındaki ilişkileri etiketli ve yönlü kenar olarak tutar.
- Her kenar bir üçlüdür: özne, yüklem, nesne. Graf çizimi ile üçlü listesi aynı bilginin iki görünüşüdür.
- Kalıp sorguları boş yerleri değişkenlerle doldurur; çok adımlı sorgular birkaç kenarı izleyerek hiçbir yerde tek satır olarak yazılmamış soruları yanıtlar.
- Gerçek graflar adlar yerine benzersiz kimlikler kullanır: Wikidata'da Türkiye Q43, başkent P36'dır.
- RDF (1999, güncel tavsiye 1.1 ile 2014) üçlüleri, SPARQL (2008, 1.1 ile 2013) sorguları standartlaştırır.
- Google Bilgi Grafı 16 Mayıs 2012'de, Wikidata 29 Ekim 2012'de başladı; "bilgi grafı" terimi bu tarihten sonra yaygınlaştı.
- Geçişli ve ters ilişkiler gibi kurallar, graftan yeni üçlüler çıkarmayı sağlar; bu kurallar genellikle bir ontolojide tanımlanır.
- Graflar eksik, hatalı ya da eski olabilir; zaman ve kaynak bilgisi tutulmalıdır. Dil modelleriyle birlikte kullanıldığında olgusal doğruluğu sağlayan taraf graftır.
:::

## Kaynaklar

- [Google: Introducing the Knowledge Graph: things, not strings (16 Mayıs 2012)](https://blog.google/products/search/introducing-knowledge-graph-things-not/)
- [Wikidata: Introduction](https://www.wikidata.org/wiki/Wikidata:Introduction)
- [W3C: RDF 1.1 Primer](https://www.w3.org/TR/rdf11-primer/)
- [W3C: SPARQL 1.1 Query Language](https://www.w3.org/TR/sparql11-query/)
- [Wikipedia: Knowledge graph](https://en.wikipedia.org/wiki/Knowledge_graph)
- [Wikipedia: Wikidata](https://en.wikipedia.org/wiki/Wikidata)
