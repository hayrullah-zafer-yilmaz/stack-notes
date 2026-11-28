---
title: Bilgi temsili (Knowledge Representation)
description: Bilgi temsilinin tanımı, veri ile bilgi farkı, bir temsilin beş rolü, temel öğeler (nesne, sınıf, özellik, ilişki), mantık, anlamsal ağ, çerçeve, kural, üçlü ve vektör gibi temsil biçimleri, ifade gücü ile çıkarım verimliliği dengesi, kapalı ve açık dünya varsayımı, sağduyu bilgisi ve Cyc, büyük dil modelleri ile bilgi temsilinin ilişkisi.
---

# Bilgi temsili (Knowledge Representation)

Bir bilgisayarın bir şey "bilmesi" için, o bilginin bilgisayarın üzerinde işlem yapabileceği bir biçimde yazılması gerekir. **Bilgi temsili** (**knowledge representation**), dünyaya dair bilgiyi bir programın saklayabileceği, sorgulayabileceği ve ondan yeni sonuçlar çıkarabileceği biçimde yazma işidir. Bu sayfada bilginin neden "düz metin" olarak yetmediğini, hangi temsil biçimlerinin bulunduğunu ve her birinin hangi soruyu kolaylaştırıp hangisini zorlaştırdığını göreceksiniz.

::: info Bu konuda
- Bilgi temsili nedir, veri ile bilgi arasındaki fark
- Bir temsilin beş rolü (Davis, Shrobe ve Szolovits, 1993)
- Temsilin temel öğeleri: nesne, sınıf, özellik, ilişki
- Başlıca temsil biçimleri: mantık, anlamsal ağ, çerçeve, kural, üçlü, olasılık ve vektör
- İfade gücü ile çıkarım verimliliği arasındaki denge
- Kapalı dünya ve açık dünya varsayımı
- Zor problemler: sağduyu bilgisi, Cyc projesi ve çerçeve problemi
- Büyük dil modelleri ve açık bilgi temsili
:::

## Bilgi temsili nedir?

Bir şehir haritası düşünün. Harita şehrin kendisi değildir; şehrin bazı özelliklerini (sokaklar, duraklar, mesafeler) kağıda aktaran bir **temsildir**. Haritayla "Bu sokaktan sola dönersem nereye çıkarım?" sorusunu şehre gitmeden yanıtlarsınız. Ama aynı harita size binaların rengini söylemez; çünkü onu çizen kişi rengi temsil etmemeyi seçmiştir.

Yapay zekada bilgi temsili de böyledir. Program dünyanın kendisiyle değil, dünyanın içindeki bir **modelle** çalışır. Bu modeli kurarken iki soruya yanıt verirsiniz:

1. **Neyi** temsil edeceğim? Hangi nesneler, hangi özellikler, hangi ilişkiler önemli?
2. **Nasıl** temsil edeceğim? Bu bilgiyi hangi biçimde yazarsam program ondan işime yarayan sonuçları çıkarabilir?

Bu iki sorunun yanıtı, programın neyi yapabileceğini belirler. Kötü seçilmiş bir temsil, en akıllı algoritmayı bile çaresiz bırakır.

Bilgi temsili neredeyse her zaman **akıl yürütme** (**reasoning**) ile birlikte anılır. Alanın tam adı da çoğu zaman "bilgi temsili ve akıl yürütme" (**knowledge representation and reasoning**, kısaca **KRR**) olarak geçer. Temsil bilgiyi yazar, akıl yürütme o bilgiden yeni bilgi üretir. Bu iş için kullanılan yazılım bileşenine **çıkarım motoru** (**inference engine**) denir; onu [Çıkarım motorları](./inference-engines) konusunda ayrıntılı göreceksiniz.

### Veri ile bilgi arasındaki fark

Günlük dilde "veri" ve "bilgi" sözcükleri birbirinin yerine kullanılır. Yapay zekada aralarında önemli bir fark vardır:

- **Veri** (**data**), tek tek kayıtlardır: "Tekir'in yaşı 3", "Ürün 42'nin fiyatı 120 TL".
- **Bilgi** (**knowledge**), kayıtların ne anlama geldiğini ve birbirine nasıl bağlandığını da içerir: "Her kedi bir memelidir", "Bir ürünün fiyatı sıfırdan küçük olamaz".

Bir veritabanı "Tekir bir kedidir" kaydını tutar. Ama "Tekir omurgalı mı?" diye sorarsanız, bu kayıt tek başına yanıt veremez. Yanıt için "kediler memelidir" ve "memeliler omurgalıdır" genellemelerini bilmek ve bunları birbirine bağlamak gerekir. İşte bilgi temsili, bu genellemeleri programın kullanabileceği biçimde yazmaktır.

### Düz metin neden yetmez?

Bilgiyi Türkçe cümleler olarak saklamak ilk akla gelen yoldur. Aşağıdaki örnek, bu yolun neden işe yaramadığını gösteriyor. Üç cümlelik bir not listemiz var ve programa "Tekir omurgalı mı?" diye soruyoruz:

```python
notlar = [
    "Tekir bir kedidir.",
    "Kediler memelidir.",
    "Memeliler omurgalıdır.",
]

# "Tekir" ve "omurgalı" sözcükleri aynı cümlede geçiyor mu?
print(any("Tekir" in n and "omurgalı" in n for n in notlar))  # → False
```

`any(...)` ifadesi, listedeki cümlelerden en az biri koşulu sağlıyorsa `True` döndürür. Hiçbir cümlede iki sözcük birlikte geçmediği için sonuç `False` oldu. Oysa bir insan bu üç cümleden yanıtın "evet" olduğunu hemen görür. Program göremez, çünkü elinde yalnızca harf dizileri vardır. "Kediler" sözcüğünün "kedi" ile aynı kavram olduğunu, "-dir" ekinin bir sınıf ilişkisi kurduğunu bilmez.

Şimdi aynı bilgiyi **yapılandırılmış** olarak yazalım. Olguları (**fact**) ve "bu sınıftaki her şey şu sınıftadır" türünden genellemeleri ayrı ayrı tutacağız:

```python
olgular = {("Tekir", "kedi")}                       # Tekir bir kedidir
kurallar = [("kedi", "memeli"), ("memeli", "omurgalı")]  # alt sınıf → üst sınıf

def sinif_mi(birey, sinif):
    # Bireyin doğrudan bilinen sınıflarıyla başla
    bilinenler = {s for b, s in olgular if b == birey}
    degisti = True
    while degisti:                        # yeni bir şey öğrendikçe tekrarla
        degisti = False
        for alt, ust in kurallar:
            if alt in bilinenler and ust not in bilinenler:
                bilinenler.add(ust)       # kedi ise memelidir, memeli ise omurgalıdır
                degisti = True
    return sinif in bilinenler

print(sinif_mi("Tekir", "omurgalı"))  # → True
print(sinif_mi("Tekir", "kuş"))       # → False
```

Bu kez program yanıtı buldu. Neler oldu?

1. `bilinenler` kümesi `{"kedi"}` ile başladı.
2. Döngünün ilk turunda `("kedi", "memeli")` kuralı uydu ve `"memeli"` eklendi. Aynı turda `("memeli", "omurgalı")` kuralı da uydu ve `"omurgalı"` eklendi.
3. İkinci turda eklenecek yeni bir şey kalmadı, döngü bitti ve `"omurgalı"` kümede olduğu için `True` döndü.

Kodun kendisi çok basittir. Farkı yaratan, bilginin **hangi biçimde yazıldığıdır**. "Tekir" bir özne, "kedi" bir sınıf, `("kedi", "memeli")` ise iki sınıf arasındaki bir ilişkidir. Program artık sözcüklere değil, bu yapıya bakar. Bu küçük döngü aslında bir çıkarım motorunun en ilkel hali; [Çıkarım motorları](./inference-engines) konusunda aynı fikrin genel biçimini göreceksiniz.

::: tip Akılda tutun
Bilgiyi cümle olarak saklamak, onu programdan saklamaktır. Program ancak yapısını bildiği bilgiden sonuç çıkarabilir: kimin özne, neyin sınıf, neyin ilişki olduğu açıkça yazılmalıdır.
:::

## Bir temsilin beş rolü

"Bilgi temsili tam olarak nedir?" sorusuna verilen en çok alıntılanan yanıtlardan biri, Randall Davis, Howard Shrobe ve Peter Szolovits'in 1993'te *AI Magazine* dergisinde yayımladığı "What is a Knowledge Representation?" makalesidir. Yazarlar bir temsilin aynı anda beş farklı rol oynadığını söyler:

| Rol | Özgün adı | Anlamı | Harita örneğinde |
| --- | --- | --- | --- |
| Vekil | Surrogate | Temsil, dünyadaki bir şeyin programın içindeki yerine geçen kopyasıdır. Program şeyin kendisi yerine onunla akıl yürütür. | Harita, şehrin yerine geçer. |
| Ontolojik bağlılıklar kümesi | Set of ontological commitments | Temsili seçmek, dünyaya hangi kavramlarla bakacağınızı seçmektir. Bazı şeyler öne çıkar, bazıları görünmez olur. | Metro haritası istasyonları gösterir, sokakları göstermez. |
| Akıl yürütmeye dair kısmi bir kuram | Fragmentary theory of intelligent reasoning | Temsil, hangi çıkarımların yapılabileceğini ve hangilerinin önerildiğini de belirler. | Haritada iki durak arasındaki hat sayısını sayabilirsiniz. |
| Verimli hesaplama ortamı | Medium for efficient computation | Bilgi, önerilen çıkarımları hızlı yapacak biçimde düzenlenir. | Metro haritası aktarma noktalarını kolay bulunur kılar. |
| İnsanın ifade aracı | Medium of human expression | Temsil, insanların dünya hakkında birbirine ve makineye bir şey anlattığı bir dildir; yazılması ve okunması pratik olmalıdır. | Harita, insanın okuyabileceği semboller kullanır. |

İkinci rol özellikle önemlidir. Bir temsil seçtiğinizde, dünyayı nasıl göreceğinize de karar vermiş olursunuz. "Kişi" kavramını yalnızca ad ve yaşla temsil eden bir sistem, o kişinin mesleği hakkında hiçbir şey düşünemez. Bu yüzden temsil seçimi, programı yazmadan önce verilen en önemli tasarım kararıdır.

::: tip Akılda tutun
Her temsil bir seçimdir: dünyanın bazı yanlarını gösterir, bazılarını gizler. Bir sistemin yapamadığı şeylerin çoğu, temsilin göstermediği şeylerdir.
:::

## Temsilin temel öğeleri

Hangi biçimi seçerseniz seçin, temsil etmeniz gereken öğeler kabaca aynıdır:

| Öğe | İngilizcesi | Ne tutar? | Örnek |
| --- | --- | --- | --- |
| Nesne ya da birey | Object, individual | Tek bir somut şey | Tekir, İstanbul, Orhan Pamuk |
| Sınıf ya da kategori | Class, category | Benzer nesnelerin grubu | kedi, şehir, yazar |
| Özellik | Property, attribute | Bir nesnenin bir niteliği ve değeri | Tekir'in rengi gri |
| İlişki | Relation | İki ya da daha çok nesne arasındaki bağ | Orhan Pamuk İstanbul'da doğdu |
| Kural | Rule | Bir koşul doğruysa başka bir şeyin de doğru olduğu | Her kedi bir memelidir |
| Olay ve zaman | Event, time | Ne zaman ne olduğu, neyin değiştiği | Tekir 2023'te sahiplendi |
| Belirsizlik | Uncertainty | Bilginin ne kadar kesin olduğu | Yarın yağmur yağma olasılığı yüzde 70 |

Sınıflar ile nesneler arasındaki fark, bu konunun tamamında karşınıza çıkacak. "Kedi" bir sınıftır, "Tekir" ise o sınıfın bir **örneğidir** (**instance**). "Kedi, memelinin bir türüdür" cümlesi iki sınıf arasındaki **alt sınıf** (**subclass**) ilişkisini kurar. "Tekir bir kedidir" cümlesi ise bir nesneyi bir sınıfa bağlar. Bu iki ilişkiyi karıştırmak, bilgi temsilindeki en eski hatalardandır; [Anlamsal ağlar](./semantic-networks) konusunda neden sorun yarattığını göreceksiniz.

## Başlıca temsil biçimleri

Yapay zeka tarihi boyunca bilgiyi yazmak için pek çok biçim geliştirildi. Aşağıdaki şekil, aynı iki bilgiyi beş farklı biçimde gösteriyor:

<AiKrFormsDiagram />

### Mantık

**Mantık** (**logic**), bilgiyi kesin anlamı olan formüllerle yazar. Önerme mantığında "yağmur yağıyor" gibi bütün cümleler tek bir sembolle gösterilir. **Birinci derece mantık** (**first-order logic**) ise nesnelerden, özelliklerden ve "her" ya da "bazı" gibi niceleyicilerden söz edebilir:

```text
kedi(Tekir)                  Tekir bir kedidir.
∀x (kedi(x) → memeli(x))     Her x için: x bir kediyse, x bir memelidir.
```

Mantığın en büyük gücü, neyin neyden **kesin olarak** çıktığını tanımlamasıdır. Bu iki formülden `memeli(Tekir)` sonucu kaçınılmaz olarak çıkar. Mantığın ayrıntıları [Mantıksal akıl yürütme](./logical-reasoning), kesin sonuca varma yolu ise [Tümdengelimli akıl yürütme](./deductive-reasoning) konusunda anlatılır.

### Anlamsal ağlar

**Anlamsal ağ** (**semantic network**), kavramları düğümler, aralarındaki ilişkileri etiketli oklar olarak çizer: "kanarya → bir türüdür → kuş". İnsanların gözüyle okunması kolaydır ve "kuşun bir özelliği kanaryaya da geçer" gibi **kalıtım** (**inheritance**) çıkarımlarını doğal kılar. 1950'lerin sonundan beri kullanılan bu fikir [Anlamsal ağlar](./semantic-networks) konusunda ayrıntılı işlenir.

### Çerçeveler

**Çerçeve** (**frame**) fikrini Marvin Minsky, 1974'te yazdığı "A Framework for Representing Knowledge" adlı MIT notunda ortaya attı. Bir çerçeve, bir kavram ya da nesne hakkında bildiklerimizi **yuvalar** (**slot**) halinde toplayan bir kayıttır. Her yuvanın bir değeri (**filler**) vardır. Değer yazılmamışsa, üst çerçeveden gelen bir **varsayılan** (**default**) değer kullanılır.

Bir "kuş" çerçevesi "kanat sayısı: 2, uçar: evet" diyebilir. "Penguen" çerçevesi kuştan türer ama "uçar" yuvasını "hayır" diye ezer. Python sözlükleriyle bu fikir şöyle yazılabilir:

```python
cerceveler = {
    "kus": {"ust": None, "kanat_sayisi": 2, "ucar": True, "ortu": "tüy"},
    "penguen": {"ust": "kus", "ucar": False, "yasam_alani": "Antarktika"},
    "pingu": {"ust": "penguen", "ad": "Pingu"},
}

def yuva_degeri(cerceve, yuva):
    # Önce çerçevenin kendisine, yoksa üst çerçevesine bak
    while cerceve is not None:
        degerler = cerceveler[cerceve]
        if yuva in degerler:
            return degerler[yuva]
        cerceve = degerler["ust"]
    return None                     # zincirin sonuna gelindi, bilgi yok

print(yuva_degeri("pingu", "ad"))            # → Pingu
print(yuva_degeri("pingu", "ucar"))          # → False
print(yuva_degeri("pingu", "kanat_sayisi"))  # → 2
print(yuva_degeri("pingu", "renk"))          # → None
```

`yuva_degeri` fonksiyonu önce sorulan çerçeveye bakar. Aranan yuva orada yoksa `"ust"` yuvasını izleyip bir üst çerçeveye geçer. Dört çağrıda olanlar şöyledir:

- `"ad"` doğrudan `pingu` çerçevesinde bulundu.
- `"ucar"` `pingu`'da yoktu; `penguen`'e çıkıldı ve orada `False` bulundu. `kus` çerçevesindeki `True` hiç görülmedi, çünkü daha yakın olan değer onu **ezdi**.
- `"kanat_sayisi"` için iki basamak çıkılıp `kus`'a varıldı.
- `"renk"` hiçbir çerçevede yoktu, sonuç `None` oldu.

Çerçeveler bugünkü nesne yönelimli programlamanın sınıf ve kalıtım fikirlerine de ilham verdi. Bazı çerçeve sistemleri yuvalara küçük programlar da bağlayabiliyordu: "yaş" yuvası okunduğunda doğum tarihinden yaşı hesaplayan bir fonksiyon gibi. Bu özelliğe **yordam iliştirme** (**procedural attachment**) denir.

### Üretim kuralları

**Üretim kuralı** (**production rule**), "EĞER koşul İSE sonuç" biçimindeki bir kuraldır: "EĞER hastanın ateşi 38 derecenin üstündeyse İSE ateş düşürücü öner." Kurallar, uzmanların bilgisini doğrudan yazmanın kolay bir yoludur ve 1970'lerin, 1980'lerin uzman sistemlerinin temelidir. Bu biçim [Kural tabanlı sistemler](./rule-based-systems) ve [Uzman sistemler](./expert-systems) konularında işlenir.

### Üçlüler ve bilgi grafları

**Üçlü** (**triple**), bir bilgiyi "özne, yüklem, nesne" üçlüsü olarak yazar: `(Tekir, tür, kedi)`. Bu basit biçim, web üzerinde veri paylaşmak için geliştirilen **RDF** (**Resource Description Framework**) standardının temelidir. Milyonlarca üçlü bir araya geldiğinde ortaya bir **bilgi grafı** (**knowledge graph**) çıkar. Bu biçim [Bilgi grafları](./knowledge-graphs) konusunda, bir alanın kavramlarını ve kurallarını tanımlayan şemalar ise [Ontolojiler](./ontologies) konusunda anlatılır.

### Olasılıksal temsiller

Gerçek dünyada bilgilerin çoğu kesin değildir. "Ateşi olan hasta büyük olasılıkla enfeksiyon geçiriyordur" bilgisi, mantığın "her" ve "hiçbir" diliyle iyi yazılamaz. **Olasılıksal temsiller** (**probabilistic representations**), bilgiye bir güven derecesi ekler. En bilinen örneği, değişkenler arasındaki neden sonuç bağlarını bir graf üzerinde olasılıklarla gösteren **Bayes ağlarıdır** (**Bayesian network**). Bu yaklaşım [İstatistiksel yapay zeka](./statistical-ai) konusunda ele alınır.

### Vektörler ve dağıtık temsiller

Yukarıdaki biçimlerin hepsinde bilgiyi bir insan okuyabilir: "kedi", "memeli" gibi adlar görünür. Bunlara **sembolik** (**symbolic**) temsiller denir. [Yapay sinir ağları](./connectionist-ai) ise bilgiyi çok farklı tutar: her kavram, yüzlerce sayıdan oluşan bir **vektör** (**vector**) olarak saklanır. Benzer kavramların vektörleri birbirine yakındır. Bu tür temsile **dağıtık temsil** (**distributed representation**) ya da **gömme** (**embedding**) denir. Bilgi tek bir yerde durmaz, binlerce sayının birlikte oluşturduğu bir örüntüdedir. Bu yüzden çok güçlüdür ama içine bakıp "burada şu bilgi var" demek zordur.

| Biçim | Güçlü yanı | Zayıf yanı | Tipik kullanım |
| --- | --- | --- | --- |
| Mantık | Kesin anlam, kanıtlanabilir sonuç | Belirsizliği ve istisnaları yazmak zor | Doğrulama, kanıtlama, planlama |
| Anlamsal ağ | Okunması kolay, kalıtım doğal | Bağlantıların anlamı belirsiz kalabilir | Kavram hiyerarşileri, sözlükler |
| Çerçeve | Varsayılan değerler, istisnalar | Biçimsel anlamı zayıf | Nesne tanımları, beklentiler |
| Üretim kuralı | Uzman bilgisini yazmak kolay | Kural sayısı artınca yönetmek zor | Uzman sistemler, iş kuralları |
| Üçlü / bilgi grafı | Esnek, büyük ölçekte paylaşılabilir | Tek başına az çıkarım yapar | Arama motorları, açık veri |
| Olasılık | Belirsizliği doğrudan yazar | Çok sayıda olasılık değeri gerekir | Teşhis, tahmin |
| Vektör | Veriden kendiliğinden öğrenilir | İçi okunamaz, açıklaması zor | Dil modelleri, öneri sistemleri |

::: tip Akılda tutun
"En iyi" temsil biçimi yoktur; sorduğunuz soruya en uygun olan vardır. Kesinlik gerekiyorsa mantık, istisnalar çoksa çerçeve, ölçek gerekiyorsa üçlü, belirsizlik varsa olasılık seçilir.
:::

## İfade gücü ile çıkarım verimliliği dengesi

Bir temsil dilinin **ifade gücü** (**expressiveness**), o dille ne kadar çok şey söyleyebildiğinizdir. "Her öğrencinin en az bir danışmanı vardır" ya da "hiçbir kişi aynı anda hem öğrenci hem öğretmen olamaz" gibi cümleleri yazabilen bir dil, yalnızca "Elif bir öğrencidir" diyebilen bir dilden daha güçlüdür.

Sorun şudur: dil güçlendikçe, o dille yazılmış bilgiden sonuç çıkarmak zorlaşır. Hector Levesque ve Ronald Brachman 1985 ve 1987'de yayımladıkları çalışmalarda bu gerilimi ayrıntılı olarak incelediler. En uçta birinci derece mantık vardır. Bu dilde neredeyse her şeyi yazabilirsiniz. Ama bazı soruların yanıtının olup olmadığını hiçbir program her zaman sonlu bir sürede bulamaz. Bu özelliğe **karar verilemezlik** (**undecidability**) denir. Öbür uçta basit bir veritabanı tablosu vardır: çok hızlı sorgulanır ama yalnızca kayıtlı olguları bilir.

<AiKrTradeoffDiagram />

Pratikte kullanılan diller, bu iki uç arasında bilinçli bir nokta seçer. Web için tasarlanan ontoloji dili OWL'un 2009'da yayımlanan ikinci sürümü (OWL 2) bunun iyi bir örneğidir. OWL 2 DL adlı sürümü zengin kısıtlar yazmanıza izin verir ama her sorunun yanıtının sonlu sürede bulunacağını garanti eder. EL, QL ve RL adlı **profilleri** ise daha da az şey söylemeyi kabul ederek çok büyük bilgi tabanlarında hızlı çıkarım sağlar. Bu diller [Ontolojiler](./ontologies) konusunda tanıtılır.

::: warning "Ne kadar güçlü dil, o kadar iyi" yanılgısı
Yeni başlayanlar çoğu zaman en güçlü dili seçmek ister: "Ne olur ne olmaz, her şeyi yazabileyim." Ama ifade gücünün bedeli, yavaş ya da hiç bitmeyen çıkarımdır. Sorunuzu yanıtlamaya yetecek en basit temsili seçin. Bir ürün kataloğu için sınıf hiyerarşisi yeterliyse, birinci derece mantığa geçmek yalnızca sistemi yavaşlatır.
:::

::: tip Akılda tutun
Temsil dili güçlendikçe söyleyebildikleriniz artar, programın bunlardan hızlı ve kesin sonuç çıkarma garantisi azalır. İyi bir tasarım, gerekenden fazla ifade gücü almaz.
:::

## Kapalı dünya ve açık dünya varsayımı

Bir bilgi tabanına (**knowledge base**) "Ali'nin kedisi var mı?" diye sordunuz ve tabanda bu konuda hiçbir kayıt yok. Program ne yanıt vermeli?

- **Kapalı dünya varsayımı** (**closed-world assumption**): Bilgi tabanında yazmayan her şey yanlıştır. Yanıt "hayır" olur.
- **Açık dünya varsayımı** (**open-world assumption**): Bilgi tabanında yazmayan şey yalnızca bilinmiyordur. Yanıt "bilmiyorum" olur.

İki varsayımın farkını küçük bir örnekle görelim:

```python
evcil_hayvanlar = {("Ayşe", "kedi"), ("Mehmet", "köpek")}

def kapali_dunya(kisi, hayvan):
    return (kisi, hayvan) in evcil_hayvanlar    # yazmıyorsa yanlıştır

def acik_dunya(kisi, hayvan):
    if (kisi, hayvan) in evcil_hayvanlar:
        return "evet"
    return "bilinmiyor"                          # yazmıyorsa bilinmiyordur

print(kapali_dunya("Ali", "kedi"))  # → False
print(acik_dunya("Ali", "kedi"))    # → bilinmiyor
```

Aynı veriyle iki fonksiyon iki farklı yanıt verdi. Hangisinin doğru olduğu, verinin nereden geldiğine bağlıdır.

Bir havayolunun uçuş tarifesi kapalı dünyadır. Tarifede İstanbul–Van seferi yazmıyorsa, böyle bir sefer gerçekten yoktur; tarife eksiksiz olacak şekilde tutulur. İlişkisel veritabanları ve [Kural tabanlı sistemler](./rule-based-systems) çoğu zaman bu varsayımla çalışır.

Web'deki bilgi ise açık dünyadır. Wikidata'da bir yazarın hiçbir ödül kaydı yoksa, bu yazarın hiç ödül almadığı anlamına gelmez; yalnızca kimse girmemiştir. Bu yüzden web için tasarlanan RDF ve OWL standartları açık dünya varsayımını benimser. [Ontolojiler](./ontologies) konusunda bunun şaşırtıcı bir sonucunu göreceksiniz.

::: warning Eksik veriyi "hayır" olarak okumak
Kapalı dünya varsayımını eksik bir veriye uygulamak sessiz bir hataya yol açar. Bir hastanın kaydında "penisilin alerjisi" yazmıyorsa, kapalı dünya varsayımıyla çalışan bir program "alerjisi yok" sonucunu çıkarır. Oysa belki yalnızca kimse sormamıştır. Verinizin eksiksiz tutulduğundan emin değilseniz, "yazmıyor" ile "yanlış" arasına bir "bilinmiyor" durumu koyun.
:::

::: tip Akılda tutun
"Kayıt yok" iki farklı anlama gelebilir: "yanlış" ya da "bilinmiyor". Sisteminizin hangisini varsaydığını bilin ve bunu verinin nasıl toplandığına göre seçin.
:::

## Bilgi temsilinin zor problemleri

### Sağduyu bilgisi ve Cyc

İnsanların "herkesin bildiği" sandığı bilgilere **sağduyu bilgisi** (**commonsense knowledge**) denir: Su ıslatır. Bir bardak masadan düşerse kırılabilir. İnsan aynı anda iki yerde bulunamaz. Bu bilgiler o kadar açıktır ki kimse onları yazmaz. Ama bir program onları bilmiyorsa, en basit metni bile yanlış anlayabilir.

Douglas Lenat, Temmuz 1984'te ABD'deki MCC (Microelectronics and Computer Technology Corporation) araştırma konsorsiyumunda **Cyc** projesini başlattı. Amaç, sağduyu bilgisini elle, kural kural yazarak dev bir bilgi tabanı kurmaktı. Proje 1995'ten itibaren Cycorp şirketinde sürdü. 2002'deki bir değerlendirmeye göre o güne kadar yaklaşık 60 milyon dolar ve 600 kişi-yıllık emek harcanmıştı; 2017'de bilgi tabanında yaklaşık 1,5 milyon terim ve 24,5 milyon kural ve olgu bulunuyordu.

Cyc, sağduyunun ne kadar büyük olduğunu gösterdi. On yıllarca süren çalışmaya rağmen insanın bildiği her şeyi yazmanın mümkün olmadığı görüldü. Bu durum, uzman sistemlerde de yaşanan **bilgi edinme darboğazının** (**knowledge acquisition bottleneck**) en büyük ölçekli örneğidir. Bilgiyi elle yazmak yavaş ve pahalıdır; bu da yapay zekanın veriden öğrenen yöntemlere yönelmesinin nedenlerinden biri oldu. Ayrıntılar [Uzman sistemler](./expert-systems) ve [Yapay zekanın evrimi](./evolution) konularındadır.

### Çerçeve problemi

John McCarthy ve Patrick Hayes, 1969'da yayımladıkları bir makalede bugün çerçeve problemi adıyla bilinen sorunu tanımladılar. Sorunu şöyle bir örnekle düşünebilirsiniz: Bir robot kırmızı kutuyu masadan alıp yere koyduğunda ne değişir? Kutunun yeri değişir. Peki ne **değişmez**? Kutunun rengi, odanın duvarları, masanın yeri, dışarıdaki hava... Değişmeyen şeylerin listesi neredeyse sonsuzdur. Bir eylemin neyi değiştirmediğini her eylem için tek tek yazmak zorunda kalmak, **çerçeve problemi** (**frame problem**) diye anılır. (Buradaki "çerçeve" sözcüğünün Minsky'nin çerçeveleriyle bir ilgisi yoktur.)

Bugün bu sorun, "aksi söylenmedikçe her şey olduğu gibi kalır" varsayımını yapan temsillerle büyük ölçüde yönetilir. [Planlama sistemleri](./planning-systems) de eylemleri yalnızca değiştirdikleri şeylerle tanımlayarak bu sorunu aşar.

### İstisnalar ve varsayılan akıl yürütme

"Kuşlar uçar" doğru bir genellemedir ama penguen, devekuşu ve kanadı kırık kuşlar uçamaz. Klasik mantıkta bir kural ya her zaman geçerlidir ya hiç geçerli değildir. Oysa insanlar sürekli "aksini bilmedikçe" diye düşünür. Yeni bir bilgi geldiğinde eski sonucunu geri alabilen akıl yürütmeye **tekdüze olmayan akıl yürütme** (**non-monotonic reasoning**) denir. Yukarıdaki çerçeve örneğindeki penguen, bu fikrin basit bir uygulamasıdır.

::: tip Akılda tutun
İnsanın "herkes bilir" dediği bilgi, makine için en zor yazılan bilgidir. Sağduyu, değişmeyen şeyler ve istisnalar, bilgi temsilinin elli yılı aşkın süredir uğraştığı sorunlardır.
:::

## Büyük dil modelleri ve bilgi temsili

2020'lerde yaygınlaşan **büyük dil modelleri** (**LLM**), çok büyük metin koleksiyonlarından öğrenilmiş yapay sinir ağlarıdır. Bu modeller "Türkiye'nin başkenti neresidir?" sorusunu yanıtlayabilir. Peki bu bilgi modelin içinde nerede durur?

Yanıt, yukarıda gördüğünüz **dağıtık temsildir**. Modelde `(Türkiye, başkent, Ankara)` gibi okunabilir bir kayıt yoktur. Bilgi, milyarlarca sayının (ağırlığın) birlikte oluşturduğu örüntülere yayılmıştır. Bunun iki önemli sonucu vardır:

1. **Kaynak gösterilemez.** Model bir bilgiyi nereden öğrendiğini doğrudan söyleyemez. Açık bir bilgi tabanında ise her kaydın kaynağı tutulabilir.
2. **Uydurma riski vardır.** Model, doğru bilgiye benzeyen ama yanlış bir yanıt üretebilir. Bu duruma **halüsinasyon** (**hallucination**) denir. Açık bir bilgi tabanı ise bilmediği şey için "kayıt yok" der.

Bu yüzden 2020'lerde iki yaklaşımı birleştiren sistemler yaygınlaştı. Dil modeli soruyu anlar ve yanıtı yazar; yanıtın dayandığı olgular ise bir belge koleksiyonundan ya da bir bilgi grafından getirilir. Microsoft Research'ün 2024'te tanıttığı **GraphRAG** yaklaşımı, bu fikri bilgi graflarıyla uygulayan örneklerden biridir. Ayrıntı [Bilgi grafları](./knowledge-graphs) konusundadır.

::: danger Kaynağı olmayan bilgiye kritik karar bağlamak
Sağlık, hukuk ya da finans gibi alanlarda bir sistemin verdiği bilginin kaynağını gösterebilmesi bir güvenlik gereğidir. Bilgisi yalnızca model ağırlıklarında duran bir sistem, yanlış bir ilaç dozunu da doğru bir bilgi kadar akıcı yazabilir. Bu tür alanlarda yanıtları doğrulanabilir, kaynağı belli bir bilgi tabanına dayandırın ve son kararı uzman bir insana bırakın. Konu [Açıklanabilir yapay zeka](./explainable-ai) ve [Sorumlu yapay zeka](./responsible-ai) başlıklarında da ele alınır.
:::

::: tip Akılda tutun
Sembolik bir temsil "neyi bildiğini" gösterebilir; dağıtık bir temsil ise çok şeyi bilir ama nerede bildiğini gösteremez. Güvenilirlik gereken yerde ikisini birlikte kullanın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Bilgi temsili | Knowledge representation | Dünyaya dair bilginin programın akıl yürütebileceği biçimde yazılması. |
| Akıl yürütme | Reasoning | Var olan bilgiden yeni bilgi çıkarma. |
| Bilgi tabanı | Knowledge base | Bir sistemin bildiği olguların ve kuralların tümü. |
| Olgu | Fact | Tek bir doğru kabul edilen bilgi: "Tekir bir kedidir". |
| Kural | Rule | Bir koşuldan bir sonuca giden genelleme. |
| Örnek, birey | Instance, individual | Bir sınıfa ait tek bir nesne. |
| Alt sınıf | Subclass | Başka bir sınıfın içinde kalan sınıf: kedi, memelinin alt sınıfıdır. |
| Ontolojik bağlılık | Ontological commitment | Bir temsilin dünyayı hangi kavramlarla gördüğüne dair yaptığı seçim. |
| Çerçeve, yuva | Frame, slot | Bir kavramın özelliklerini adlı alanlarda tutan kayıt ve bu alanlar. |
| Varsayılan değer | Default value | Aksi yazılmadıkça geçerli sayılan değer. |
| Üretim kuralı | Production rule | "EĞER ... İSE ..." biçimindeki kural. |
| Üçlü | Triple | Özne, yüklem ve nesneden oluşan bilgi birimi. |
| Dağıtık temsil, gömme | Distributed representation, embedding | Bir kavramı birçok sayıdan oluşan bir vektörle temsil etme. |
| İfade gücü | Expressiveness | Bir temsil dilinin söyleyebildiği şeylerin genişliği. |
| Karar verilemezlik | Undecidability | Bazı soruların yanıtını her zaman sonlu sürede bulan bir yöntemin olmaması. |
| Kapalı / açık dünya varsayımı | Closed / open-world assumption | Yazmayan bilginin yanlış mı, yoksa bilinmiyor mu sayılacağı. |
| Sağduyu bilgisi | Commonsense knowledge | İnsanların açıkça söylemeden bildiği gündelik bilgi. |
| Çerçeve problemi | Frame problem | Bir eylemin neyi değiştirmediğini yazma güçlüğü. |
| Tekdüze olmayan akıl yürütme | Non-monotonic reasoning | Yeni bilgi gelince eski sonucu geri alabilen akıl yürütme. |

## Özet

::: tip Özet
- Bilgi temsili, dünyaya dair bilgiyi bir programın saklayıp sorgulayabileceği ve ondan sonuç çıkarabileceği biçimde yazmaktır. Akıl yürütmeyle birlikte düşünülür.
- Veri tek tek kayıtlardır; bilgi ise kayıtların anlamını ve aralarındaki genellemeleri de içerir. Düz metin, program için anlamı gizler.
- Davis, Shrobe ve Szolovits'e (1993) göre bir temsil vekildir, ontolojik bağlılıklar kümesidir, akıl yürütmeye dair kısmi bir kuramdır, verimli hesaplama ortamıdır ve insanın ifade aracıdır.
- Başlıca biçimler: mantık, anlamsal ağ, çerçeve, üretim kuralı, üçlü ve bilgi grafı, olasılıksal temsiller ve vektörler. Her biri farklı soruları kolaylaştırır.
- Dilin ifade gücü arttıkça çıkarım yavaşlar; en uçta bazı soruların yanıtı hiç bulunamaz. OWL 2'nin profilleri bu yüzden bilerek ifade gücünden vazgeçer.
- Kapalı dünya varsayımında yazmayan bilgi yanlıştır, açık dünya varsayımında bilinmiyordur. Eksik veride kapalı dünya varsayımı tehlikelidir.
- Sağduyu bilgisi (Cyc, 1984), çerçeve problemi (McCarthy ve Hayes, 1969) ve istisnalar, bilgi temsilinin en zor sorunlarıdır.
- Büyük dil modellerinin bilgisi dağıtık temsildedir; kaynak gösteremez ve uydurabilir. Güvenilirlik için açık bilgi tabanlarıyla birlikte kullanılır.
:::

## Kaynaklar

- [Davis, Shrobe ve Szolovits: What is a Knowledge Representation? (AI Magazine, 1993)](https://groups.csail.mit.edu/medg/ftp/psz/k-rep.html)
- [Wikipedia: Knowledge representation and reasoning](https://en.wikipedia.org/wiki/Knowledge_representation_and_reasoning)
- [Wikipedia: Frame (artificial intelligence)](https://en.wikipedia.org/wiki/Frame_(artificial_intelligence))
- [Wikipedia: Cyc](https://en.wikipedia.org/wiki/Cyc)
- [Stanford Encyclopedia of Philosophy: Logic and Artificial Intelligence](https://plato.stanford.edu/entries/logic-ai/)
- [Russell ve Norvig: Artificial Intelligence: A Modern Approach (kitabın sitesi)](https://aima.cs.berkeley.edu/)
