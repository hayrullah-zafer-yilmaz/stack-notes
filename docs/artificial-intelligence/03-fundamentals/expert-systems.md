---
title: Uzman sistemler (Expert Systems)
description: Uzman sistemin tanımı ve kural tabanlı sistemlerden farkı, mimarisi (bilgi tabanı, çıkarım motoru, çalışma belleği, açıklama birimi, kullanıcı arayüzü), bilgi mühendisi ve bilgi edinme darboğazı, DENDRAL, MYCIN ve XCON, kesinlik katsayıları ve Python ile birleştirme, "neden?" ve "nasıl?" açıklamaları, 1980'lerdeki yükseliş ve düşüş, bugünkü mirası.
---

# Uzman sistemler (Expert Systems)

Uzman sistem, belirli bir alandaki bir insan uzmanın bilgisini kurallara döken ve o uzman gibi soru sorup teşhis koyan ya da öneri veren programdır. Bir enfeksiyonun hangi bakteriden kaynaklandığını tahmin etmek, bir molekülün yapısını bulmak ya da bir müşterinin siparişine uygun bilgisayar parçalarını seçmek, bu sistemlerin 1960'lardan 1980'lere kadar üstlendiği işlerdendir. Uzman sistemler, sembolik yapay zekanın ticari başarıya ulaşan ilk ürünleri oldu. Bu sayfada bir uzman sistemin parçalarını, ünlü örneklerini, belirsizliği nasıl ele aldığını ve neden bir dönem bu kadar parlayıp sonra gözden düştüğünü göreceksiniz.

::: info Bu konuda
- Uzman sistem nedir, kural tabanlı sistemden farkı ne?
- Mimari: bilgi tabanı, çıkarım motoru, açıklama birimi, kullanıcı arayüzü
- Bilgi mühendisi ve bilgi edinme darboğazı
- DENDRAL, MYCIN ve XCON
- Kesinlik katsayıları: belirsizliği sayıyla ifade etmek; Python ile birleştirme
- Açıklama birimi: "neden?" ve "nasıl?" sorularına cevap
- 1980'lerdeki yükseliş ve düşüşün nedenleri
- Uzman sistemlerin bugünkü mirası
:::

## Uzman sistem nedir?

Bir önceki konuda, [Kural tabanlı sistemler](./rule-based-systems) sayfasında, kuralları eşleştir–çöz–uygula döngüsüyle işleten genel bir yapı gördünüz. Uzman sistem bu yapının üzerine kurulur, ama belirli bir amaca yöneliktir: **dar bir alanda, bir insan uzmanın düzeyinde karar vermek.**

Bir uzman sistemi sıradan bir kural tabanlı sistemden ayıran özellikler şunlardır:

- **Uzman bilgisi:** Kurallar bir programcının aklına gelenler değil, o alanda yıllarca çalışmış bir uzmanın (hekim, kimyager, mühendis) bilgisidir.
- **Danışma:** Sistem kullanıcıyla konuşur. Elindeki bilgi yetmediğinde soru sorar: "Hastanın ateşi var mı?", "Farlar soluk mu yanıyor?"
- **Belirsizlik:** Uzmanların bilgisi çoğu zaman "kesin" değil "büyük olasılıkla"dır. Uzman sistemler bunu ifade etmek için ek mekanizmalar kullanır.
- **Açıklama:** Sistem kararının gerekçesini gösterebilir: "Bu sonuca şu kurallar ve şu cevaplarınız yüzünden vardım."

Uzman sistemlerin arkasındaki fikri, alanın öncüsü Edward Feigenbaum öne çıkardı. Feigenbaum'a göre bir programın gücü, genel amaçlı akıl yürütme yöntemlerinden çok, sahip olduğu **alan bilgisinden** gelir. Genel bir problem çözücü yerine, tek bir işte çok şey bilen bir program yazmak daha başarılıdır. Feigenbaum, büyük ölçekli yapay zeka sistemlerinin pratik ve ticari önemini gösteren çalışmalarıyla 1994 Turing Ödülü'nü Raj Reddy ile paylaştı.

::: tip Akılda tutun
Uzman sistem, dar bir alandaki uzman bilgisini kurallara döken, kullanıcıya soru sorarak karar veren ve kararını açıklayabilen bir kural tabanlı sistemdir. Gücü genel zekadan değil, alan bilgisinden gelir.
:::

## Mimari

Bir uzman sistem birkaç bileşenden ve birkaç insandan oluşur.

<AiExpertSystemArchitectureDiagram />

### Bileşenler

- **Bilgi tabanı** (**knowledge base**): Alan bilgisinin tutulduğu yerdir. Kuralları ("EĞER bakteri gram negatifse ve çubuk şeklindeyse İSE …") ve alanla ilgili genel olguları içerir. Sistemin kalıcı bilgisidir.
- **Çalışma belleği** (**working memory**): Danışılan vakaya özel bilgilerin tutulduğu yerdir: bu hastanın yaşı, bu arabanın belirtileri. Her yeni vakada sıfırlanır.
- **Çıkarım motoru** (**inference engine**): Kuralları çalışma belleğindeki bilgilerle işleten bileşendir. Uzman sistemler hem ileri hem de geri zincirleme kullanabilir. Örneğin MYCIN, bir hipotezden ("bu bakteri E. coli mi?") başlayıp onu destekleyen kanıtları geriye doğru arayan **geri zincirleme** (**backward chaining**) kullanıyordu. İki yöntemin ayrıntısı [Çıkarım motorları](./inference-engines) konusundadır.
- **Açıklama birimi** (**explanation facility**): Çıkarım motorunun izlediği yolu kaydeder ve kullanıcıya "neden bunu soruyorsun?" ya da "bu sonuca nasıl vardın?" sorularının cevabını verir.
- **Kullanıcı arayüzü** (**user interface**): Kullanıcıyla sistem arasındaki konuşmayı yürütür: soruları sorar, cevapları alır, sonuçları gösterir.
- **Bilgi edinme birimi** (**knowledge acquisition facility**): Bazı sistemlerde, uzmanın ya da bilgi mühendisinin yeni kurallar eklemesini ve var olanları düzeltmesini kolaylaştıran araçlardır.

### İnsanlar

- **Alan uzmanı** (**domain expert**): Bilginin asıl sahibidir. Genellikle programcı değildir.
- **Bilgi mühendisi** (**knowledge engineer**): Uzmanla görüşüp onun bilgisini kurallara döken kişidir. Hem alanı anlamaya çalışır hem de bilgiyi sistemin anlayacağı biçimde yazar.
- **Kullanıcı** (**user**): Sisteme danışan kişidir: bir pratisyen hekim, bir satış temsilcisi, bir teknisyen.

### Kabuk: bilgiyi motordan ayırmak

Bilgi tabanı ile çıkarım motorunun ayrı olması önemli bir fırsat yarattı: Bilgi tabanı boşaltılırsa geriye her alanda kullanılabilecek bir motor kalır. Buna **uzman sistem kabuğu** (**expert system shell**) denir. MYCIN'in tıp bilgisi çıkarılarak elde edilen **EMYCIN** ("Essential MYCIN", yani "MYCIN'in özü") ilk kabuklardan biridir. 1980'lerde birçok firma ticari kabuklar sattı; bir şirket kabuğu alıp kendi alanının kurallarını yükleyerek kendi uzman sistemini kurabiliyordu. Bir önceki sayfada adı geçen CLIPS de bu amaçla kullanılan bir araçtır.

::: tip Akılda tutun
Uzman sistemin kalbi bilgi tabanı ile çıkarım motorudur; açıklama birimi ve kullanıcı arayüzü onu bir danışmana dönüştürür. Bilgi tabanı motordan ayrı olduğu için, aynı motor (kabuk) farklı alanlarda yeniden kullanılabilir.
:::

## Bilgi mühendisliği ve darboğaz

Bir uzman sistemin kalitesi, bilgi tabanının kalitesi kadardır. Bilgiyi uzmandan alıp kurallara dökme işine **bilgi mühendisliği** (**knowledge engineering**), bu işin uzmandan bilgi toplama kısmına da **bilgi edinme** (**knowledge acquisition**) denir. Süreç genellikle şöyle işler:

1. Bilgi mühendisi alanı öğrenir ve uzmanla uzun görüşmeler yapar.
2. Uzmandan gerçek vakaları çözerken düşündüklerini yüksek sesle anlatması istenir.
3. Bu anlatımlardan kurallar çıkarılır ve küçük bir ilk sürüm (**prototip**) kurulur.
4. Prototip, sonucu bilinen vakalarla sınanır. Uzman, sistemin yanlış kararlarını inceler: "Burada şunu unuttunuz."
5. Kurallar düzeltilir, yenileri eklenir ve sınama tekrarlanır.

Bu süreç aylar, büyük sistemlerde yıllar sürer. Uzmanlar değerli ve meşgul insanlardır; onlara uzun süre ulaşmak zordur. Daha önemlisi, uzmanlar bilgilerinin büyük kısmını kurala dökemez. Deneyimli bir hekim bir hastaya bakıp "bunda bir terslik var" der, ama nedenini tam olarak açıklayamaz. Bu sorunlar birlikte **bilgi edinme darboğazı** (**knowledge acquisition bottleneck**) olarak anılır ve akademik yazında uzman sistemlerin en sık belirtilen zayıflığıdır.

::: warning Uzmanın söyledikleri, uzmanın yaptıkları değildir
Uzmanlar, kendi karar verme süreçlerini anlatırken çoğu zaman ders kitabındaki kuralları söyler; gerçekte ise başka ipuçlarına, sezgilere ve istisnalara dayanırlar. Yalnızca görüşmelerle kurulan bir bilgi tabanı bu yüzden eksik kalır. Bilgi mühendisliğinde gerçek vakalarla sınama ve uzmanın sistemin hatalarını incelemesi, bu boşluğu görmenin tek yoludur.
:::

::: tip Akılda tutun
Uzman sistemin en zor kısmı yazılım değil, bilgidir. Uzman bilgisini kurallara dökmek yavaş, pahalı ve eksik kalmaya mahkum bir süreçtir; buna bilgi edinme darboğazı denir.
:::

## Ünlü örnekler

<AiExpertSystemsTimelineDiagram />

### DENDRAL: molekülün yapısını bulmak

DENDRAL, 1964'te Stanford Üniversitesi'nde Edward Feigenbaum, Bruce Buchanan, Joshua Lederberg ve Carl Djerassi'nin başlattığı bir projedir. Amacı organik kimyacılara yardım etmekti: Bir maddenin **kütle spektrumu** (**mass spectrum**), yani molekül parçalandığında oluşan parçaların ağırlık dağılımı verildiğinde, molekülün yapısını tahmin etmek.

Bu işi bütün olası molekül yapılarını tek tek deneyerek yapmak imkansızdı; olasılıklar çok fazlaydı. DENDRAL, kimyacıların "şu parça görülüyorsa molekülde şu grup büyük olasılıkla vardır" gibi bilgilerini kullanarak aramayı daralttı. Projenin iki parçası vardı: Yapı öneren **Heuristic DENDRAL** ve spektrum verilerinden yeni kurallar türetmeye çalışan **Meta-DENDRAL**. Program Lisp ile yazıldı ve çoğu zaman **ilk uzman sistem** olarak anılır. MYCIN gibi sonraki sistemler bu çalışmanın açtığı yoldan geldi.

### MYCIN: kan enfeksiyonları ve antibiyotikler

MYCIN, 1970'lerin başında Stanford'da geliştirildi. Edward Shortliffe'in doktora tezi olarak başladı; Bruce Buchanan ve Stanley Cohen da ekipteydi. Görevi, kan enfeksiyonu (**bakteriyemi**) ve menenjit gibi ağır enfeksiyonlara yol açan bakteriyi tahmin etmek ve hastanın vücut ağırlığına göre ayarlanmış bir antibiyotik tedavisi önermekti.

MYCIN'in bilgi tabanında yaklaşık 600 kural vardı. Kurallar şuna benzer bir biçimdeydi (anlaşılır olması için Türkçeleştirilmiş bir örnek):

```text
EĞER   1) bakterinin gram boyaması negatifse,
       2) bakteri çubuk şeklindeyse,
       3) bakteri oksijensiz ortamda üreyebiliyorsa,
İSE    bakterinin Bacteroides olduğuna dair destekleyici kanıt vardır (0.6).
```

Sondaki 0.6 sayısı, birazdan göreceğiniz **kesinlik katsayısıdır**: Kuralın uzmana göre ne kadar güvenilir olduğunu gösterir.

MYCIN'in başarısı, Stanford Tıp Fakültesi'nde yapılan ve 1979'da *JAMA* dergisinde yayımlanan bir değerlendirmeyle ölçüldü. Uzmanlardan oluşan bir kurul, vakalara verilen tedavi önerilerini kimin yaptığını bilmeden puanladı. MYCIN'in önerileri %65 oranında kabul edilebilir bulundu; aynı vakalarda beş öğretim üyesinin puanları ise %42,5 ile %62,5 arasındaydı.

Buna rağmen MYCIN hastanelerde hiç kullanılmadı. Nedeni performansı değildi. Yanlış bir teşhiste sorumluluğun kimde olacağı belirsizdi; bu etik ve hukuki bir sorundu. Ayrıca sistem tek başına çalışıyordu: Hekimin her hasta bilgisini klavyeden tek tek yazması gerekiyordu ve bir danışma oturumu uzun sürüyordu.

::: danger Sorumluluk sorusu teknik bir soru değildir
MYCIN'in kullanılmamasının ana nedenlerinden biri, yanlış bir öneride sorumluluğun kime ait olacağının cevapsız kalmasıydı. Bu soru bugün de geçerlidir. Tıpta, hukukta ya da finansta karar destek sistemi kullanan bir kurum, sistemin önerisinin son kararı veren insan tarafından incelenmesini, sistemin hangi koşullarda sınandığının belgelenmesini ve hatalı bir öneride kimin hesap vereceğinin önceden belirlenmesini sağlamalıdır. Bu sorumluluk paylaşımı [Sorumlu yapay zeka](./responsible-ai) ve [Yapay zeka yönetişimi](./governance) konularında ele alınır.
:::

### XCON: bilgisayar siparişlerini yapılandırmak

DEC (Digital Equipment Corporation), VAX adlı bilgisayarlarını müşterinin isteğine göre farklı parçalarla satıyordu. Her siparişte hangi kartın, kablonun ve dolabın birbiriyle uyumlu olduğunu belirlemek uzmanlık isteyen, hataya açık bir işti. Carnegie Mellon Üniversitesi'nden John McDermott, bu iş için önce **R1** adıyla bilinen sistemi geliştirdi. Sistem OPS5 diliyle yazıldı ve **XCON** (**eXpert CONfigurer**) adıyla 1980'de DEC'in New Hampshire'daki fabrikasında kullanılmaya başladı.

XCON, ticari olarak başarılı ilk büyük uzman sistem oldu. 1986'ya kadar 80.000 siparişi %95–98 doğrulukla işlediği bildirildi ve DEC'e her yıl milyonlarca dolar tasarruf sağladığı tahmin edildi (kaynaklar farklı rakamlar verir). Kural sayısı yıllar içinde binlerle ifade edilir hale geldi; 1987'de yaklaşık 6.200 kurala ulaştığı bildiriliyor.

Ama XCON'un hikayesinin ikinci yarısı da öğreticidir. DEC her yıl yeni ürünler çıkardıkça kuralların güncellenmesi gerekiyordu. 1987'de yayımlanan bir değerlendirme, bu kadar büyük bir sistemi sürekli güncellemenin sorunlarının "doğrusal olarak büyümediğini" belirtiyordu: Her yeni kural, var olan kurallarla beklenmedik biçimlerde etkileşiyordu. 1990'ların başında XCON'un bakımı çok pahalı hale gelmişti.

::: tip Akılda tutun
DENDRAL ilk uzman sistem, MYCIN en çok incelenen, XCON ise ticari olarak en başarılı olanıdır. Üçü de dar bir alanda uzman düzeyine ulaştı; MYCIN'in sorumluluk sorunu ve XCON'un bakım yükü ise yaklaşımın sınırlarını gösterdi.
:::

## Belirsizlik: kesinlik katsayıları

Hekimler nadiren "kesinlikle" der. "Bu belirtilerle büyük olasılıkla şudur" derler. MYCIN'in geliştiricileri bu "büyük olasılıkla"yı ifade etmek için **kesinlik katsayısı** (**certainty factor**, CF) adını verdikleri bir yöntem geliştirdi. Edward Shortliffe ve Bruce Buchanan yöntemi 1975'te yayımladı.

Kesinlik katsayısı -1 ile +1 arasında bir sayıdır:

| CF | Anlamı |
| --- | --- |
| +1 | Kesinlikle doğru |
| 0,6 | Destekleyici kanıt var |
| 0 | Bilinmiyor; ne destekleyen ne çürüten kanıt var |
| -0,6 | Çürütücü kanıt var |
| -1 | Kesinlikle yanlış |

Sistem üç basit hesap kuralıyla çalışır:

1. **Öncüllerin birleşimi (VE):** Bir kuralın birden fazla koşulu varsa, koşulların CF'lerinden **en küçüğü** alınır. Zincir en zayıf halkası kadar güçlüdür.
2. **Kuralın katkısı:** Öncülün CF'si, kuralın kendi CF'siyle çarpılır. Koşulların CF'si 0,7, kuralınki 0,8 ise sonuca katkı 0,56'dır.
3. **Kanıtların birleştirilmesi:** İki ayrı kural aynı sonucu destekliyorsa, ikisi birleştirilir. İki pozitif CF için formül şudur:

```text
CF = CF1 + CF2 × (1 - CF1)
```

Formülün mantığı şudur: İkinci kanıt, birinci kanıttan geriye kalan "şüphe payının" (1 - CF1) bir kısmını kapatır. Sonuç her zaman iki değerden de büyüktür, ama asla 1'i geçmez. Negatif değerler ve zıt işaretli değerler için başka formüller kullanılır; bu sayfada yalnızca pozitif durumu ele alıyoruz.

```python
def birlestir(cf1, cf2):
    return cf1 + cf2 * (1 - cf1)   # iki pozitif kanıtı birleştir

print(round(birlestir(0.6, 0.5), 2))                   # → 0.8
print(round(birlestir(0.5, 0.6), 2))                   # → 0.8
print(round(birlestir(0.8, 0.8), 2))                   # → 0.96
print(round(birlestir(birlestir(0.6, 0.5), 0.4), 2))   # → 0.88
```

İlk iki satır, birleştirmenin **sırasının önemli olmadığını** gösteriyor: 0,6 ile 0,5, hangi sırayla birleştirilirse birleştirilsin 0,8 verir. Üçüncü satırda iki güçlü kanıt (0,8 ve 0,8) birleşince 0,96'ya çıkılıyor; 1,6'ya değil. Dördüncü satırda üçüncü bir kanıt (0,4) ekleniyor ve sonuç 0,88'e yükseliyor. Her yeni kanıt inancı biraz daha artırır, ama artış giderek küçülür.

### Küçük bir araba arıza danışmanı

Şimdi kesinlik katsayılarını küçük bir uzman sistemde kullanalım. Arabası çalışmayan bir kullanıcıya dört kuralla yardım eden bir sistem kuruyoruz. Kullanıcının cevapları da birer CF taşıyor: Kullanıcı farların soluk yandığından oldukça emin (0,9), marş sesinin zayıf olduğundan biraz daha az emin (0,7).

```python
kurallar = [
    {"ad": "K1", "eger": ["farlar_soluk", "mars_sesi_zayif"], "ise": "aku_zayif", "cf": 0.8},
    {"ad": "K2", "eger": ["arac_uzun_sure_kullanilmadi"], "ise": "aku_zayif", "cf": 0.5},
    {"ad": "K3", "eger": ["yakit_gostergesi_bos"], "ise": "yakit_bitti", "cf": 0.9},
    {"ad": "K4", "eger": ["aku_zayif"], "ise": "aku_sarj_edilmeli", "cf": 0.9},
]

gozlemler = {                         # kullanıcının cevapları ve ne kadar emin olduğu
    "farlar_soluk": 0.9,
    "mars_sesi_zayif": 0.7,
    "arac_uzun_sure_kullanilmadi": 1.0,
    "yakit_gostergesi_bos": 0.0,
}

def birlestir(cf1, cf2):
    return cf1 + cf2 * (1 - cf1)

def cikar(kurallar, gozlemler):
    inanclar = dict(gozlemler)
    gerekceler = {}
    for kural in kurallar:
        oncul_cf = min(inanclar.get(o, 0.0) for o in kural["eger"])   # VE: en zayıf halka
        if oncul_cf <= 0:
            continue                                                # öncül desteklenmiyor
        katki = oncul_cf * kural["cf"]                              # kuralın katkısı
        eski_cf = inanclar.get(kural["ise"], 0.0)
        inanclar[kural["ise"]] = birlestir(eski_cf, katki)
        gerekceler.setdefault(kural["ise"], []).append((kural["ad"], round(katki, 2)))
    return inanclar, gerekceler

inanclar, gerekceler = cikar(kurallar, gozlemler)
for sonuc in ["aku_zayif", "yakit_bitti", "aku_sarj_edilmeli"]:
    print(sonuc, round(inanclar.get(sonuc, 0.0), 2), gerekceler.get(sonuc, []))
# → aku_zayif 0.78 [('K1', 0.56), ('K2', 0.5)]
# → yakit_bitti 0.0 []
# → aku_sarj_edilmeli 0.7 [('K4', 0.7)]
```

Hesabı adım adım izleyelim:

| Kural | Öncüllerin CF'si | En küçük | Kural CF | Katkı | Sonucun yeni CF'si |
| --- | --- | --- | --- | --- | --- |
| K1 | farlar_soluk 0,9; mars_sesi_zayif 0,7 | 0,7 | 0,8 | 0,56 | aku_zayif: 0,56 |
| K2 | arac_uzun_sure_kullanilmadi 1,0 | 1,0 | 0,5 | 0,5 | aku_zayif: 0,56 + 0,5 × 0,44 = 0,78 |
| K3 | yakit_gostergesi_bos 0,0 | 0,0 | 0,9 | atlandı | yakit_bitti: 0 |
| K4 | aku_zayif 0,78 | 0,78 | 0,9 | 0,70 | aku_sarj_edilmeli: 0,70 |

İki ayrı kural (K1 ve K2) aküyü suçluyor; birleşik inanç 0,78'e çıktı. Yakıt göstergesi boş olmadığı için K3 hiç uygulanmadı. K4, K1 ve K2'nin ürettiği sonucu kullanarak "akü şarj edilmeli" önerisini 0,70 kesinlikle verdi: Kurallar birbirine zincirlendi.

`setdefault` metodu, sözlükte anahtar yoksa onu boş bir listeyle oluşturur ve o listeyi döndürür; böylece her sonucun gerekçe listesine güvenle ekleme yapabiliyoruz. Bu kod kuralları listedeki sırayla tek bir geçişte işler; bu yüzden K4'ün, kullandığı sonucu üreten K1 ve K2'den sonra yazılması gerekir. Gerçek bir motor, hangi kuralın ne zaman çalışacağını sıradan bağımsız olarak kendisi belirler. MYCIN ise "akü şarj edilmeli mi?" gibi bir hedeften başlayıp geriye doğru çalışırdı; bunun nasıl yapıldığı [Çıkarım motorları](./inference-engines) konusundadır.

::: warning Kesinlik katsayısı bir olasılık değildir
0,78 kesinlik katsayısı "aküden kaynaklanma olasılığı %78" demek değildir. CF'ler uzmanların sezgisel güven puanlarıdır ve olasılık kurallarına uymaz. Bilgisayar bilimci David Heckerman 1985'te, CF'lerin ilk tanımının MYCIN'in kullandığı birleştirme formülleriyle tutarsız olduğunu gösterdi. Formüllerin doğru çalışması için kanıtların birbirinden bağımsız olması gibi, gerçekte nadiren sağlanan varsayımlar gerekiyordu. MYCIN'in geliştiricileri de sistemin başarısının CF değerlerindeki küçük değişikliklerden pek etkilenmediğini gözlemledi; asıl gücün kurallarda olduğunu düşündüler. Belirsizliği tutarlı biçimde ele almak için daha sonra Bayes ağları gibi olasılık temelli yöntemler yaygınlaştı; bkz. [İstatistiksel yapay zeka](./statistical-ai).
:::

::: tip Akılda tutun
Kesinlik katsayıları belirsizliği -1 ile +1 arasında bir güven puanıyla ifade eder. VE bağlı koşullarda en küçük değer alınır, kuralın katkısı çarpımla bulunur, aynı sonucu destekleyen kanıtlar ise birleştirme formülüyle toplanır.
:::

## Açıklama birimi: "neden?" ve "nasıl?"

MYCIN'in hekimler arasında ilgi görmesinin bir nedeni, kendi akıl yürütmesini açıklayabilmesiydi. Hekim, danışma sırasında iki tür soru sorabiliyordu:

- **"Neden?"** (**why?**): Sistem bir soru sorduğunda, "bunu neden soruyorsun?" Sistem, hangi hipotezi sınadığını ve hangi kuralı uygulamaya çalıştığını söyler.
- **"Nasıl?"** (**how?**): Sistem bir sonuca vardığında, "buna nasıl vardın?" Sistem, sonucu üreten kuralları ve o kuralların dayandığı bilgileri gösterir.

Araba danışmanımızla bir danışmanın nasıl görünebileceğini düşünelim:

```text
Sistem:     Marş sesi zayıf mı? (0 ile 1 arasında ne kadar eminsiniz?)
Kullanıcı:  NEDEN?
Sistem:     Akünün zayıf olup olmadığını sınıyorum.
            K1 kuralı: farlar soluk VE marş sesi zayıf ise, akü zayıftır (0.8).
            Farların soluk olduğunu zaten söylediniz (0.9).
            Marş sesi zayıfsa K1 uygulanabilir.
Kullanıcı:  0.7
```

"Nasıl?" sorusunun cevabını, `cikar` fonksiyonunun topladığı `gerekceler` sözlüğünden üretebiliriz. Aşağıdaki kod bir önceki bloğun devamıdır. `nasil` fonksiyonu bir sonuçtan başlar, onu üreten kuralları yazar ve her kuralın öncüllerini de aynı şekilde açıklamak için **kendini yeniden çağırır**. Kendini çağıran fonksiyonlara **özyinelemeli** (**recursive**) fonksiyon denir; burada açıklamanın kurallar zinciri boyunca geriye doğru inmesini sağlar.

```python
kural_tablosu = {k["ad"]: k for k in kurallar}

def nasil(sonuc, girinti=0):
    bosluk = "  " * girinti
    if sonuc not in gerekceler:                       # hiçbir kural üretmediyse kullanıcıdan gelmiştir
        print(f"{bosluk}{sonuc}: kullanıcı söyledi (CF {gozlemler.get(sonuc, 0.0)})")
        return
    print(f"{bosluk}{sonuc}: CF {round(inanclar[sonuc], 2)}")
    for kural_adi, katki in gerekceler[sonuc]:
        kural = kural_tablosu[kural_adi]
        print(f"{bosluk}  {kural_adi} (kural CF {kural['cf']}) {katki} kattı, çünkü:")
        for oncul in kural["eger"]:
            nasil(oncul, girinti + 2)                 # her öncülü de aynı şekilde açıkla

nasil("aku_sarj_edilmeli")
# → aku_sarj_edilmeli: CF 0.7
# →   K4 (kural CF 0.9) 0.7 kattı, çünkü:
# →     aku_zayif: CF 0.78
# →       K1 (kural CF 0.8) 0.56 kattı, çünkü:
# →         farlar_soluk: kullanıcı söyledi (CF 0.9)
# →         mars_sesi_zayif: kullanıcı söyledi (CF 0.7)
# →       K2 (kural CF 0.5) 0.5 kattı, çünkü:
# →         arac_uzun_sure_kullanilmadi: kullanıcı söyledi (CF 1.0)
```

Çıktı, sonuçtan başlayıp kullanıcının cevaplarına kadar inen bir ağaçtır. Her satırın girintisi, zincirde kaç adım geride olduğunu gösterir. Kullanıcı bu ağaca bakarak sistemin hangi cevabına ne kadar güvendiğini görebilir ve bir cevabı yanlış verdiyse ("aslında araba uzun süre kullanılmamış değildi") sonucun neden değişmesi gerektiğini anlayabilir.

::: tip Akılda tutun
Açıklama birimi, çıkarım sırasında kaydedilen gerekçeleri kullanıcıya gösterir. "Neden?" sistemin neden bir soru sorduğunu, "nasıl?" bir sonuca hangi kurallarla vardığını açıklar.
:::

## Yükseliş ve düşüş

1980'ler uzman sistemlerin altın çağıydı. Büyük şirketlerin önemli bir kısmı bu teknolojiyi denedi; uzman sistem kabukları ve yapay zeka programlarını hızlı çalıştırmak için tasarlanmış özel **Lisp makineleri** satan firmalar kuruldu. Japonya Uluslararası Ticaret ve Sanayi Bakanlığı (MITI), 1981'de konuşabilen, çeviri yapabilen ve resimleri yorumlayabilen bilgisayarlar hedefleyen **Beşinci Nesil Bilgisayar Sistemleri** projesine 850 milyon dolar ayırdı. ABD ve Avrupa da benzer programlarla karşılık verdi.

On yılın sonunda tablo değişti. 1987'de Lisp makinesi pazarı çöktü: Sıradan masaüstü bilgisayarlar ve iş istasyonları aynı işi çok daha ucuza yapabilir hale gelmişti. Beşinci Nesil projesi hedeflerine ulaşamadan 1992'de sona erdi. Yapay zekaya ayrılan kaynaklar azaldı; bu döneme **ikinci yapay zeka kışı** (**AI winter**) denir. Ayrıntılı kronoloji [Yapay zekanın tarihçesi](./history) konusundadır.

Uzman sistemlerin gözden düşmesinin nedenleri, bu bölümde tek tek gördüğünüz sorunların birleşimidir:

- **Bilgi edinme darboğazı:** Her yeni sistem, uzmanlarla yıllar süren çalışma gerektiriyordu.
- **Bakım yükü:** XCON örneğinde görüldüğü gibi, kural tabanı büyüdükçe güncel tutmak katlanarak zorlaşıyordu.
- **Kırılganlık** (**brittleness**): Sistemler alanlarının sınırında aniden ve ciddi hatalar yapıyordu. Bir kan enfeksiyonu uzmanı sistem, karşısındaki hastanın aslında başka bir hastalığı olduğunu fark edemezdi; çünkü o hastalık hakkında hiçbir şey bilmiyordu.
- **Öğrenememe:** Sistemler yeni vakalardan kendi kendine bir şey öğrenmiyordu; her iyileştirme elle yapılmalıydı.
- **Entegrasyon:** Çoğu sistem şirketlerin diğer yazılımlarından ayrı çalışıyordu. MYCIN'de olduğu gibi, verilerin elle girilmesi kullanımı zahmetli hale getiriyordu.

::: warning Kırılganlık sessizdir
Bir uzman sistem, bilgi tabanının kapsamadığı bir durumla karşılaştığında genellikle "bilmiyorum" demez. Elindeki kurallardan en uygun görüneni uygular ve kendinden emin bir sonuç verir. Bu yüzden bir uzman sistemin hangi durumlar için tasarlandığını ve hangi durumlarda sınandığını bilmek, onun cevabının kendisi kadar önemlidir.
:::

::: tip Akılda tutun
Uzman sistemler dar alanlarda uzman düzeyine ulaştı, ama bilgiyi elle toplamanın ve güncel tutmanın maliyeti, kırılganlık ve öğrenememe yüzünden ölçeklenemedi. 1980'lerin sonundaki düşüş ikinci yapay zeka kışının bir parçası oldu.
:::

## Bugünkü mirası

1990'lardan itibaren "uzman sistem" terimi bilişim dilinden büyük ölçüde çekildi, ama fikirleri yaşamaya devam ediyor:

- **Kural motorları:** Bankacılık, sigorta ve e-ticarette iş kuralları hala kural motorlarında çalışıyor. Bunlar uzman sistemlerin doğrudan torunlarıdır. Bkz. [Kural tabanlı sistemler](./rule-based-systems).
- **Klinik karar destek sistemleri:** Hastane yazılımlarındaki "bu iki ilaç birlikte verilmemeli" ya da "hastanın böbrek değerleri bu doz için uygun değil" uyarıları çoğu zaman kurallarla üretilir. MYCIN'den farklı olarak bu sistemler hastane kayıtlarıyla bütünleşiktir ve son kararı hekime bırakır.
- **Bilgi temsili:** Uzman sistemlerde biriken deneyim, bilginin nasıl düzenleneceği konusunda bugün kullanılan [ontolojilerin](./ontologies) ve [bilgi graflarının](./knowledge-graphs) gelişmesine katkıda bulundu.
- **Açıklanabilirlik:** "Neden?" ve "nasıl?" sorularına cevap veren açıklama birimi fikri, bugün kara kutu sinir ağları için yeniden aranan bir özelliktir. Bkz. [Açıklanabilir yapay zeka](./explainable-ai).

::: warning Sohbet botu bir uzman sistem değildir
Bugün "yapay zeka danışmanı" olarak sunulan sohbet botlarının çoğu, büyük dil modelleri üzerine kuruludur. Bu modellerin içinde bir uzmanın yazdığı, okunabilir bir kural tabanı yoktur; cevaplar milyarlarca ağırlıktan üretilir ([Bağlantıcı yapay zeka](./connectionist-ai)). Bu yüzden klasik uzman sistemlerin "nasıl?" sorusuna verdiği türden kural zinciri bir açıklama veremezler ve kaynakları ya da sınırları belirsiz olabilir. İki sistemi aynı şey sanmak, birinin güçlü yanlarını diğerine yanlışlıkla atfetmek demektir.
:::

## Kural tabanlı sistem ve uzman sistem

İki kavram sık karıştırılır. Aradaki ilişkiyi bir tabloyla özetleyelim:

| | Kural tabanlı sistem | Uzman sistem |
| --- | --- | --- |
| Amaç | Kuralları işleten genel bir yapı | Dar bir alanda uzman düzeyinde karar vermek |
| Bilginin kaynağı | Programcı, iş birimi, kullanıcı | Bir alan uzmanı, bilgi mühendisi aracılığıyla |
| Kullanıcıyla ilişki | Çoğu zaman yok; olgular sensörlerden ya da veriden gelir | Soru sorar, cevap alır, danışma yürütür |
| Belirsizlik | Genellikle yok; kurallar kesin | Çoğu zaman var (kesinlik katsayıları gibi) |
| Açıklama | İsteğe bağlı | Temel özelliklerden biri |
| Örnek | Güvenlik duvarı, akıllı ev, kampanya kuralları | DENDRAL, MYCIN, XCON |

Kısacası her uzman sistem bir kural tabanlı sistemdir, ama her kural tabanlı sistem bir uzman sistem değildir.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Uzman sistem | Expert system | Dar bir alanda uzman bilgisini kurallarla kullanarak karar veren sistem. |
| Bilgi tabanı | Knowledge base | Alan bilgisinin (kurallar ve olgular) tutulduğu kalıcı bileşen. |
| Çalışma belleği | Working memory | Danışılan vakaya özel bilgilerin tutulduğu geçici bellek. |
| Çıkarım motoru | Inference engine | Kuralları vaka bilgileriyle işleten bileşen. |
| Açıklama birimi | Explanation facility | "Neden?" ve "nasıl?" sorularını cevaplayan bileşen. |
| Kullanıcı arayüzü | User interface | Kullanıcıyla soru-cevap yürüten bileşen. |
| Alan uzmanı | Domain expert | Bilginin asıl sahibi olan insan uzman. |
| Bilgi mühendisi | Knowledge engineer | Uzmanın bilgisini kurallara döken kişi. |
| Bilgi mühendisliği | Knowledge engineering | Uzman bilgisini toplayıp bilgi tabanına dönüştürme süreci. |
| Bilgi edinme darboğazı | Knowledge acquisition bottleneck | Uzman bilgisini kurallara dökmenin yavaş, pahalı ve eksik kalması. |
| Uzman sistem kabuğu | Expert system shell | Bilgi tabanı boş, farklı alanlarda kullanılabilen uzman sistem motoru. |
| Kesinlik katsayısı | Certainty factor (CF) | -1 ile +1 arasında, bir sonuca duyulan güveni gösteren sayı. |
| Geri zincirleme | Backward chaining | Bir hedeften başlayıp onu destekleyen olguları geriye doğru arama. |
| Özyinelemeli fonksiyon | Recursive function | Kendini yeniden çağıran fonksiyon. |
| Kırılganlık | Brittleness | Sistemin bilgi tabanının sınırında aniden ve sessizce başarısız olması. |
| Yapay zeka kışı | AI winter | Yapay zekaya ilginin ve kaynakların ciddi biçimde azaldığı dönem. |

## Özet

::: tip Özet
- Uzman sistem, dar bir alandaki uzman bilgisini kurallara döken, kullanıcıya soru soran, belirsizliği ele alan ve kararını açıklayabilen bir kural tabanlı sistemdir.
- Bileşenleri bilgi tabanı, çalışma belleği, çıkarım motoru, açıklama birimi ve kullanıcı arayüzüdür; bilgi mühendisi uzmanın bilgisini bilgi tabanına aktarır.
- Bilgi tabanı motordan ayrı olduğu için aynı motor (kabuk, örneğin EMYCIN) farklı alanlarda kullanılabilir.
- DENDRAL (1964) ilk uzman sistem, MYCIN (1970'lerin başı) en çok incelenen, XCON (1980) ticari olarak en başarılı olanıdır.
- MYCIN değerlendirmede uzmanlar kadar iyi sonuç verdi ama sorumluluk ve entegrasyon sorunları yüzünden hiç kullanılmadı.
- Kesinlik katsayıları belirsizliği -1 ile +1 arasında ifade eder; ama olasılık değildir ve tutarlılık sorunları vardır.
- Açıklama birimi "neden?" ve "nasıl?" sorularına, kaydedilen kural zincirini göstererek cevap verir.
- Bilgi edinme darboğazı, bakım yükü, kırılganlık ve öğrenememe uzman sistemlerin 1980'lerin sonunda gözden düşmesine yol açtı.
- Fikirleri bugün kural motorlarında, klinik karar destek sistemlerinde ve açıklanabilir yapay zeka çalışmalarında yaşıyor.
:::

## Kaynaklar

- [Wikipedia: Expert system](https://en.wikipedia.org/wiki/Expert_system)
- [Wikipedia: Dendral](https://en.wikipedia.org/wiki/Dendral)
- [Wikipedia: Mycin](https://en.wikipedia.org/wiki/Mycin)
- [Wikipedia: Xcon](https://en.wikipedia.org/wiki/Xcon)
- [Wikipedia: AI winter](https://en.wikipedia.org/wiki/AI_winter)
- [Heckerman, D. (1985): Probabilistic Interpretations for MYCIN's Certainty Factors (arXiv)](https://arxiv.org/abs/1304.3419)
