---
title: Yapay genel zeka (AGI)
description: Yapay genel zeka (AGI) teriminin kökeni ve bir araştırma hedefi olarak yeniden doğuşu; dört tanım ailesi, Google DeepMind araştırmacılarının AGI seviyeleri, kahve testinden ARC-AGI'ye kadar ölçme önerileri, Python'da örneklerden kural bulan küçük bir bulmaca çözücü, ölçütlerin tuzakları ve AGI'nin gelip gelmediği, ne zaman geleceği ve anlamlı bir kavram olup olmadığı üzerine açık tartışmalar.
---

# Yapay genel zeka (AGI)

**Yapay genel zeka** (**artificial general intelligence**, **AGI**), insanın yapabildiği bilişsel işlerin çok geniş bir kısmını insan düzeyinde ya da daha iyi yapabilen yapay zeka sistemleri için kullanılan araştırma terimidir. [Genel yapay zeka](./general-ai) konusu bu fikrin felsefi yanını, yani "makine gerçekten düşünebilir mi?" sorusunu ele aldı. Bu sayfa ise AGI'yi bugün araştırmacıların ve şirketlerin kullandığı anlamıyla, **ölçülebilir bir hedef** olarak inceler: terim nereden geldi, nasıl tanımlanıyor, nasıl ölçülmesi öneriliyor ve üzerinde neler tartışılıyor?

::: info Bu konuda
- Genel yapay zeka fikri ile AGI araştırma terimi arasındaki fark
- Terimin kökeni: 1997, 2002 ve sonrası
- Dört tanım ailesi: yetenek genişliği, insanla karşılaştırma, ekonomik ölçüt, öğrenme verimliliği
- Google DeepMind araştırmacılarının AGI seviyeleri ve özerklik seviyeleri
- Ölçme önerileri: kahve testi, istihdam testi, ARC-AGI
- Python'da örneklerden kural bulan küçük bir bulmaca çözücü
- Ölçütlerin tuzakları: doyma, sızıntı ve Goodhart yasası
- Açık tartışmalar: AGI geldi mi, ne zaman gelir, kavram anlamlı mı?
:::

## Genel yapay zeka ile AGI arasındaki fark

İki terim çoğu zaman aynı şey için kullanılır ve aralarındaki sınır keskin değildir. Bu bölümde ikisini şöyle ayırıyoruz:

| | Genel yapay zeka (fikir) | AGI (araştırma terimi) |
| --- | --- | --- |
| Temel soru | Bir makine gerçekten düşünebilir, anlayabilir mi? | Bir sistem hangi işleri, ne kadar iyi yapabiliyor? |
| Yöntem | Felsefi argümanlar, düşünce deneyleri | Tanımlar, seviyeler, testler, ölçütler |
| Anahtar isimler | Turing, Searle | Legg, Goertzel, Chollet, Morris ve arkadaşları |
| Bilinç | Merkezi bir sorudur | Çoğu tanımda bilerek dışarıda bırakılır |

Kısacası AGI, genel zeka fikrinin "ölçülebilir bir hedef" olarak yeniden yazılmış halidir.

## Terimin kökeni

"Artificial general intelligence" ifadesi bilinen ilk kez 1997'de Mark Gubrud'un, ileri teknolojilerin uluslararası güvenliğe etkilerini tartışan bir yazısında geçti. Ama terimi bir araştırma alanının adı olarak yerleştiren, 2000'lerin başındaki bir grup araştırmacıydı. Shane Legg ve Ben Goertzel, 2002 civarında terimi yeniden ortaya attı ve yaygınlaştırdı. 2007'de Goertzel ve Cassio Pennachin'in editörlüğünü yaptığı *Artificial General Intelligence* başlıklı derleme kitap yayımlandı. Ertesi yıl, 2008'de, bu adı taşıyan ilk konferans düzenlendi.

Yeni bir terime neden ihtiyaç duyuldu? 1970'lerden sonra "yapay zeka" sözcüğü pratikte dar problemlerle çalışan bir alanın adı olmuştu: görüntü tanıma, konuşma tanıma, oyunlar ([Dar yapay zeka](./narrow-ai)). Alanın kurucularının asıl hedefi olan **insan düzeyinde genel zeka**, ana akım araştırmada neredeyse hiç konuşulmuyordu. "AGI" terimi, bu ilk hedefi yeniden gündeme getirmek için seçildi.

2010'larda terim akademinin dışına da taştı. 2010'da Londra'da kurulan DeepMind, kuruluşundan itibaren genel zekayı hedef olarak açıkça benimsedi. 2015'te kurulan OpenAI, 2018'de yayımladığı tüzüğünde misyonunu AGI'nin bütün insanlığa fayda sağlamasını güvence altına almak olarak tanımladı. Böylece AGI, bir araştırma hedefi olmanın yanında şirketlerin stratejisini ve yatırımları yönlendiren bir kavram haline geldi.

::: tip Akılda tutun
"AGI" terimi 1997'de ortaya çıktı, 2000'lerin başında Legg ve Goertzel tarafından yaygınlaştırıldı. Amacı, alanın dar problemlere kaymasından sonra kurucuların ilk hedefini, insan düzeyinde genel zekayı yeniden adlandırmaktı.
:::

## Rakip tanımlar

AGI'nin herkesin kabul ettiği tek bir tanımı yoktur. Önerilen tanımlar kabaca dört aileye ayrılır. Her aile, "genel zeka"nın farklı bir yönünü ölçer.

<AiAgiDefinitionsDiagram />

### 1. Yetenek genişliği

Shane Legg ve Marcus Hutter, 2007'de yayımladıkları "Universal Intelligence" makalesinde insan zekası üzerine önerilmiş onlarca tanımı inceledi ve ortak noktalarını tek bir cümlede topladı: zeka, bir ajanın **çok çeşitli ortamlarda hedeflere ulaşma** yeteneğini ölçer. Makale bu fikri matematiksel bir ölçüye de dönüştürür: bir ajan ne kadar çok ortamda, ne kadar iyi başarılıysa o kadar zekidir.

Bu tanımın güzel yanı, insana hiç atıf yapmamasıdır. Zeka, insana benzerlikle değil, başarılı olunan ortamların genişliğiyle ölçülür. Zorluğu ise uygulamadadır: "bütün olası ortamlar" üzerinde bir sistemi sınamak imkansızdır. [Ajan ortamları](./agent-environments) konusunda ortamların ne kadar farklı olabileceğini göreceksiniz.

### 2. İnsanla karşılaştırma

En sezgisel tanım ailesi, AGI'yi insanla karşılaştırarak tanımlar: **insanın yapabildiği bilişsel işlerin çoğunu insan düzeyinde yapabilen** sistem. Bu aileye bazen "insan düzeyinde yapay zeka" (**human-level AI**) da denir. Aşağıda anlatılan AGI seviyeleri çerçevesi de bu ailedendir: sistemleri vasıflı yetişkinlerle karşılaştırır.

Bu tanımın sorusu şudur: hangi insanlar, hangi işler? Ortalama bir yetişkin mi, bir uzman mı? Bütün işler mi, yoksa yalnızca bilgisayar başında yapılabilen işler mi?

### 3. Ekonomik ölçüt

OpenAI'nin 2018 tarihli tüzüğü AGI'yi şöyle tanımlar: **ekonomik değeri olan işlerin çoğunda insanlardan daha iyi performans gösteren, yüksek derecede özerk sistemler**. Benzer bir fikri yapay zekanın öncülerinden Nils Nilsson 2005'te önermişti: bir sistemin insan düzeyinde zekaya sahip olup olmadığını, insanların para karşılığı yaptığı işleri ne kadar iyi yapabildiğine bakarak ölçmek. Buna **istihdam testi** (**employment test**) denir.

Bu tanım ölçülebilir ve pratik sonuçlarla doğrudan ilgilidir. Ama zekayı ekonomiye bağlar: bir işin ekonomik değeri zamanla ve ülkeden ülkeye değişir. Ayrıca sanat, bilim ya da bakım gibi alanlardaki değerin para ile ölçülmesi tartışmalıdır.

### 4. Öğrenme verimliliği

Keras kütüphanesinin geliştiricisi François Chollet, 2019'daki "On the Measure of Intelligence" makalesinde farklı bir yol önerdi. Ona göre bir sistemin **ne kadar çok şey bildiği** ya da **ne kadar çok iş yapabildiği** zekayı ölçmez. Çünkü yeterince veri ve eğitimle her beceri "satın alınabilir". Chollet zekayı şöyle tanımlar: bir görev yelpazesi üzerinde **beceri edinme verimliliği** (**skill-acquisition efficiency**). Yani zeki bir sistem, **yeni** bir beceriyi **az deneyimle** öğrenebilen sistemdir.

Bu tanıma göre milyonlarca örnekle eğitilmiş ve çok şey yapabilen bir model, yeni bir problemle karşılaştığında birkaç örnekten öğrenemiyorsa, düşük zekalıdır. Bir çocuk ise birkaç örnekten yeni bir oyunun kurallarını çıkarabildiği için yüksek zekalıdır.

| Aile | Neyi ölçer? | Örnek kaynak | Zayıf noktası |
| --- | --- | --- | --- |
| Yetenek genişliği | Kaç farklı ortamda başarılı | Legg ve Hutter (2007) | Uygulamada ölçmek imkansıza yakın |
| İnsanla karşılaştırma | İnsanın işlerinde ne kadar iyi | Morris ve ark. (2023) | Hangi insan, hangi iş? |
| Ekonomik ölçüt | Ekonomik işlerin ne kadarını yapabiliyor | OpenAI tüzüğü (2018), Nilsson (2005) | Değeri piyasaya bağlar |
| Öğrenme verimliliği | Yeni beceriyi ne kadar az deneyimle ediniyor | Chollet (2019) | Bilgi ve deneyimin payını ayırmak zor |

::: warning Yanlış anlama: "AGI'nin tek ve net bir tanımı var"
"AGI'ye ulaşıldı" ya da "AGI on yıl uzakta" gibi cümleler, hangi tanımın kullanıldığı söylenmedikçe anlamsızdır. Ekonomik ölçüte göre yakın görünen bir sistem, öğrenme verimliliği ölçütüne göre çok uzak olabilir. Bir AGI iddiasıyla karşılaştığınızda ilk sorunuz şu olmalı: hangi tanıma göre?
:::

## AGI seviyeleri

Kasım 2023'te Google DeepMind'dan Meredith Ringel Morris ve arkadaşları, "Levels of AGI" (AGI seviyeleri) başlıklı bir makale yayımladı. Makalenin amacı, otonom araçlar için kullanılan sürüş otomasyonu seviyelerine benzer, ortak bir dil önermekti. Yazarlar önce dokuz farklı AGI tanımını inceleyip iyi bir tanımın uyması gereken altı ilke çıkardı. Bunlardan en önemli üçü şunlardır:

- **Süreçlere değil, yeteneklere odaklanmak:** Sistemin nasıl çalıştığı (insan gibi düşünüp düşünmediği, bilinçli olup olmadığı) değil, ne yapabildiği önemlidir.
- **Genellik ve başarımı birlikte ölçmek:** Bir sistemin hem kaç farklı işi yapabildiğine hem de bunları ne kadar iyi yaptığına bakmak.
- **Tek bir son nokta değil, bir yol tanımlamak:** AGI'yi "var" ya da "yok" diye değil, seviyeler halinde düşünmek.

Bu ilkelerden iki eksenli bir tablo doğar:

<AiAgiLevelsDiagram />

Tabloyu okumak için iki soruyu birbirinden ayırın:

1. **Başarım (satırlar):** Sistem bir işi ne kadar iyi yapıyor? Seviyeler vasıflı yetişkinlerle karşılaştırılarak tanımlanır. Örneğin "Uzman" seviyesi, vasıflı yetişkinlerin en az yüzde 90'ından daha iyi olmak demektir.
2. **Genellik (sütunlar):** Sistem bu başarımı tek bir işte mi (dar), yoksa çok geniş bir iş yelpazesinde mi (genel) gösteriyor?

Bu çerçevede AlphaFold, proteinlerin yapısını tahmin etmede bütün insanlardan iyi olduğu için "insanüstü dar yapay zeka" sayılır. 2023'teki ChatGPT, Llama 2 ve Gemini gibi sohbet modelleri ise genel sütunun 1. seviyesine, **gelişmekte olan AGI** (**Emerging AGI**) düzeyine yerleştirilir. Gerekçe, bu modellerin çok geniş bir iş yelpazesinde vasıfsız bir insan düzeyinde ya da biraz üstünde olması, ama çoğu işte vasıflı yetişkinlerin yarısını geçememesidir. Makaleye göre genel sütundaki üst seviyelere henüz ulaşılmamıştır. Makalenin Eylül 2025'teki beşinci sürümünde 4. seviyenin adı "Virtuoso"dan "Exceptional" (olağanüstü) olarak değiştirildi.

### Özerklik seviyeleri

Makale, yeteneği bir sistemin nasıl **kullanıldığından** da ayırır. Aynı yetenekteki bir sistem, insanın elinde bir araç olarak da, kendi başına karar veren bir ajan olarak da çalıştırılabilir. Yazarlar bunun için altı **özerklik** (**autonomy**) seviyesi önerir:

| Seviye | Ad | İnsanın rolü |
| --- | --- | --- |
| 0 | Yapay zeka yok | İnsan her şeyi kendisi yapar |
| 1 | Araç olarak yapay zeka | İnsan işi yönetir, sistem sıradan alt işleri otomatikleştirir |
| 2 | Danışman olarak yapay zeka | Sistem insan çağırdığında önemli bir rol üstlenir |
| 3 | İş birlikçi olarak yapay zeka | İnsan ve sistem eşit ortaklar gibi birlikte çalışır |
| 4 | Uzman olarak yapay zeka | Sistem işi yönetir, insan geri bildirim ve destek verir |
| 5 | Ajan olarak yapay zeka | Sistem tamamen özerk çalışır |

Özerk ajanların nasıl kurulduğu [Akıllı ajanlar](./intelligent-agents) ve [Otonom sistemler](./autonomous-systems) konularında anlatılır.

::: danger Özerklik arttıkça risk değişir
Morris ve arkadaşları, aynı yetenekteki bir sistemin farklı özerklik seviyelerinde farklı riskler taşıdığını vurgular. Bir öneri veren danışman sistemin hatasını insan yakalayabilir. Kendi başına e-posta gönderen, para transferi yapan ya da kod çalıştıran bir ajanın hatası ise kimse fark etmeden gerçek bir zarara dönüşebilir. Bir sisteme ne kadar özerklik verileceğine, yalnızca ne kadar yetenekli olduğuna bakarak değil, yanıldığında neler olabileceğine bakarak karar verilmelidir.
:::

::: tip Akılda tutun
AGI seviyeleri, AGI'yi "var ya da yok" diye değil, iki eksende düşünmeyi önerir: başarım (ne kadar iyi?) ve genellik (ne kadar geniş?). Özerklik ise üçüncü, ayrı bir sorudur: sistem nasıl kullanılıyor?
:::

## AGI nasıl ölçülür?

Bir tanım seçtikten sonra, bir sistemin o tanıma ne kadar yaklaştığını ölçmek gerekir. Yıllar içinde birçok test önerildi.

### Gündelik hayattan testler

- **Turing testi:** Yazışmada insandan ayırt edilememek. Güçlü ve zayıf yanları [Genel yapay zeka](./general-ai) konusunda anlatıldı.
- **Kahve testi** (**coffee test**): Apple'ın kurucularından Steve Wozniak'a atfedilen bu test, makinenin daha önce hiç görmediği sıradan bir eve girip kahve yapmanın yolunu kendi başına bulmasını ister: kahve makinesini bulmak, kahveyi bulmak, suyu eklemek, doğru düğmelere basmak.
- **Robot üniversite öğrencisi testi:** Ben Goertzel'in önerdiği bu test, makinenin bir üniversiteye kaydolup insanlarla aynı dersleri alarak diploma almasını ister.
- **İstihdam testi:** Nilsson'ın önerisi: makine, insanların para karşılığı yaptığı işlerin önemli bir kısmını en az onlar kadar iyi yapabilmelidir.

Bu testlerin ortak yanı, tek bir beceriyi değil, birçok beceriyi **birlikte ve yeni bir ortamda** kullanmayı gerektirmeleridir. Zayıf yanları ise kesin bir puan vermemeleri ve uygulamalarının zor olmasıdır.

### ARC-AGI: öğrenme verimliliğini ölçmek

Chollet, 2019'daki makalesiyle birlikte tanımını sınamak için bir ölçüt de yayımladı: **ARC** (**Abstraction and Reasoning Corpus**, bugünkü adıyla **ARC-AGI**). ARC-AGI'deki her görev, renkli karelerden oluşan küçük ızgaralarla verilen bir bulmacadır. Size birkaç örnek girdi–çıktı çifti gösterilir. Göreviniz, girdiyi çıktıya dönüştüren kuralı bulmak ve bu kuralı yeni bir girdiye uygulamaktır. Kural her görevde farklıdır, bu yüzden ezberlenemez.

ARC-AGI'nin ilkesi "insanlar için kolay, yapay zeka için zor"dur. Görevler herhangi bir uzmanlık bilgisi gerektirmez. ARC Prize'ın 2025'te yayımladığı ikinci sürüm ARC-AGI-2'deki her görev, 400'ü aşkın gönüllüyle yapılan bir kalibrasyon çalışmasında en az iki kişi tarafından en fazla iki denemede çözülmüştür.

Aralık 2024'te OpenAI'nin o3 modeli, ARC-AGI'nin ilk sürümünün değerlendirme setinde, yarışmanın hesaplama bütçesi içinde yüzde 75,7, yaklaşık 172 kat daha fazla hesaplama kullanılan bir ayarda ise yüzde 87,5 başarıya ulaştı. ARC Prize'ın duyurusu bu sonucu önemli bir sıçrama olarak nitelendirdi, ama aynı yazıda ARC-AGI'yi geçmenin AGI'ye ulaşmak anlamına gelmediğini ve o3'ün hala çok kolay bazı görevlerde başarısız olduğunu da vurguladı. Daha zor olan ARC-AGI-2 bu sonucun ardından yayımlandı.

### Küçük bir ARC bulmacası

ARC görevlerinin nasıl çalıştığını görmek için çok küçük bir örnek kuralım. Izgaraları iç içe demetlerle (**tuple**) yazıyoruz: `((1, 0), (0, 0))`, iki satırlı ve iki sütunlu bir ızgaradır. Sayılar renkleri, 0 boş kareyi temsil eder.

Program, elindeki birkaç **aday dönüşümü** (yatay çevirme, dikey çevirme, sağa döndürme) sırayla dener. Bütün örneklerde girdiyi doğru çıktıya dönüştüren ilk adayı kural olarak seçer ve yeni girdiye uygular.

```python
def yatay_cevir(izgara):
    return tuple(tuple(reversed(satir)) for satir in izgara)   # her satırı ters çevir

def dikey_cevir(izgara):
    return tuple(reversed(izgara))                              # satırların sırasını ters çevir

def saga_dondur(izgara):
    return tuple(zip(*reversed(izgara)))                        # saat yönünde 90 derece döndür

adaylar = {
    "yatay çevir": yatay_cevir,
    "dikey çevir": dikey_cevir,
    "sağa döndür": saga_dondur,
}

ornekler = [                                     # (girdi, beklenen çıktı) çiftleri
    (((1, 0), (0, 0)), ((0, 1), (0, 0))),
    (((2, 2), (0, 3)), ((2, 2), (3, 0))),
]

def kurali_bul(ornekler):
    for ad, donusum in adaylar.items():
        if all(donusum(girdi) == cikti for girdi, cikti in ornekler):  # bütün örneklere uyuyor mu?
            return ad, donusum
    return None, None

ad, donusum = kurali_bul(ornekler)
print(ad)                          # → yatay çevir
print(donusum(((5, 0), (6, 7))))   # → ((0, 5), (7, 6))
```

Program, iki örneğe de uyan tek dönüşümün "yatay çevir" olduğunu buldu ve bu kuralı yeni ızgaraya uyguladı: her satırdaki kareler yer değiştirdi.

Neden iki örnek gerekti? Yalnızca birinci örneğe bakalım. Aşağıdaki kod, önceki koddaki `adaylar` ve `ornekler` ile devam eder:

```python
tek_ornek = ornekler[:1]                         # yalnızca ilk örnek
uyanlar = [ad for ad, d in adaylar.items() if all(d(g) == c for g, c in tek_ornek)]
print(uyanlar)  # → ['yatay çevir', 'sağa döndür']
```

Tek bir örnek iki farklı kuralla açıklanabiliyor. İkinci örnek, bu belirsizliği ortadan kaldırdı. İnsanlar da ARC görevlerinde benzer biçimde çalışır: her yeni örnek, akıldaki olası kuralların bir kısmını eler.

Şimdi programa, adaylar arasında bulunmayan bir kural gerektiren bir görev verelim. Bu görevde şekil aynı kalır, yalnızca 1 rengindeki kareler 2 rengine boyanır:

```python
renk_ornekleri = [
    (((1, 0), (0, 1)), ((2, 0), (0, 2))),
    (((0, 1), (1, 1)), ((0, 2), (2, 2))),
]
print(kurali_bul(renk_ornekleri))  # → (None, None)
```

Program bir kural bulamadı. Bir insan ise bu iki örneğe bakıp "1'leri 2 yap" kuralını saniyeler içinde görür. Programın başarısızlığı, ARC-AGI'nin ölçmek istediği şeyi gösterir: bu program aslında hiçbir şey **öğrenmiyor**. Yalnızca programcının önceden yazdığı üç aday arasında **arama** yapıyor. Programın "genelliği", adaylar listesinin genişliği kadardır ve bu listeyi bir insan yazdı. Chollet'nin tanımına göre zekanın büyük kısmı, bu listeyi kimse vermeden, yeni bir problem karşısında doğru türden kuralları **kendisi kurabilmektir**.

::: tip Akılda tutun
Önceden hazırlanmış çözümler arasında arama yapan bir program, ancak hazırlanan çözümler kadar geneldir. Öğrenme verimliliği tanımına göre zeka, hiç görülmemiş bir problemde birkaç örnekten yeni bir kural kurabilme yeteneğidir.
:::

### Ölçütlerin tuzakları

Yapay zeka araştırmalarında ilerleme büyük ölçüde **ölçütlerle** (**benchmark**), yani standart test setleriyle izlenir. Ama AGI gibi geniş bir hedefi ölçerken bu ölçütlerin üç bilinen tuzağı vardır:

1. **Doyma** (**saturation**): Bir ölçüt yayımlandıktan birkaç yıl sonra en iyi sistemler neredeyse tam puan alır. Ölçüt artık sistemleri birbirinden ayıramaz ve yerine daha zor bir ölçüt gerekir.
2. **Sızıntı** (**contamination**): İnternetten toplanan devasa eğitim verisi, test sorularını ya da cevaplarını da içerebilir. Bu durumda model, problemi çözmek yerine cevabı hatırlıyor olabilir.
3. **Goodhart yasası:** Ekonomist Charles Goodhart'ın gözleminden türetilen ve antropolog Marilyn Strathern'ün formüle ettiği ilkeye göre, bir ölçüm hedef haline geldiğinde iyi bir ölçüm olmaktan çıkar. Araştırmacılar belirli bir ölçütü yükseltmeye odaklandıkça, sistemler o ölçütte iyileşir ama ölçütün temsil etmesi gereken genel yetenekte aynı ölçüde iyileşmeyebilir.

::: warning Yanlış anlama: "Sınavda insanı geçen model, o işte insanı geçer"
Bir modelin bir hukuk ya da tıp sınavında yüksek puan alması, avukatlık ya da hekimlik yapabileceğini göstermez. Sınavlar insanlar için tasarlanmıştır ve insanlarda birlikte bulunan birçok beceriyi (deneyim, sorumluluk, belirsizlikle başa çıkma) dolaylı olarak varsayar. Bir model sınav sorularını çözebilir ama bu becerilere sahip olmayabilir. Ayrıca sınav soruları eğitim verisine sızmış olabilir.
:::

## Açık tartışmalar

AGI, yapay zekanın en çok tartışılan konusudur. Bu bölümde başlıca tartışmaları, tarafların görüşleriyle birlikte özetliyoruz.

### 1. AGI geldi mi?

- Mart 2023'te Microsoft araştırmacıları "Sparks of Artificial General Intelligence" (Yapay genel zekanın kıvılcımları) başlıklı bir makale yayımladı. Makale, GPT-4'ün çok farklı alanlardaki başarımına bakarak onun "AGI'nin erken ve eksik bir sürümü" olarak görülebileceğini öne sürdü.
- Ekim 2023'te Blaise Agüera y Arcas ve Peter Norvig, *Noema* dergisinde "Artificial General Intelligence Is Already Here" (Yapay genel zeka zaten burada) başlıklı bir yazı yayımladı. Onlara göre bugünkü büyük modeller, çok sayıda görevi, çok sayıda dilde ve çok farklı biçimlerde yapabildikleri için, kusurlarına rağmen genel zekanın ilk örnekleridir.
- Karşı taraf, bu modellerin güvenilirliğinin görevden göreve büyük farklar gösterdiğini, basit bulmacalarda bile tutarsız davrandığını ve yeni becerileri az örnekle edinmekte hala zorlandığını vurgular. ARC-AGI'nin tasarımı bu eleştirinin ürünüdür.

Morris ve arkadaşlarının çerçevesi bu iki görüşü uzlaştırmaya çalışır: bugünkü modeller AGI'nin **ilk seviyesindedir**, ama "AGI'ye ulaşıldı" demek, seviyeleri hesaba katmayan bir basitleştirmedir.

### 2. Ölçekleme yeter mi?

Bir grup araştırmacı, bugünkü yöntemlerin (büyük modeller, daha çok veri, daha çok hesaplama) [Yapay zekanın evrimi](./evolution) konusunda anlatılan ölçekleme yasaları sayesinde AGI'ye kadar götürebileceğini düşünür. Başka bir grup ise yeni fikirlere ihtiyaç olduğunu savunur: fiziksel dünyayı anlayan modeller, kalıcı bellek, planlama ya da sembolik akıl yürütme ile birleşme. Bu tartışmanın cevabı, ancak deneylerle, yani zamanla verilebilir.

### 3. Ne zaman?

Bu soruya kimse kesin bir cevap veremez, ama araştırmacıların tahminleri düzenli olarak ölçülüyor. Katja Grace ve arkadaşlarının 2023'te yaptığı ve Ocak 2024'te yayımlanan ankete, önde gelen yapay zeka konferanslarında makale yayımlamış 2.778 araştırmacı katıldı. Katılımcıların tahminlerinin birleşimine göre, "yardımsız makinelerin olası her görevde insanlardan daha iyi olması" için yüzde 10 olasılıkla 2027, yüzde 50 olasılıkla 2047 yılı öngörüldü. Bu yüzde 50'lik tarih, aynı ekibin 2022'deki anketindekinden 13 yıl daha erkendi. Bütün mesleklerin tamamen otomatikleşmesi için ise yüzde 50 olasılık 2116'ya kadar uzanıyordu.

::: warning Yanlış anlama: "Uzmanlar AGI'nin şu yılda geleceğini söylüyor"
Anket sonuçları bir tahminler dağılımıdır, bir öngörü değil. Aynı ankette sorunun nasıl sorulduğu (görevler mi, meslekler mi?) cevabı onlarca yıl değiştirdi. Tarih de bu konuda temkin öğretir: 1950–2012 arasında yapılan 95 tahmini inceleyen bir çalışma, tahminlerin, ne zaman yapılmış olursa olsun, genellikle "15–25 yıl sonra" etrafında toplandığını buldu. [Yapay zekanın tarihçesi](./history) konusunda gördüğünüz 1950'ler ve 1960'lardaki tahminler de tutmamıştı.
:::

### 4. Kavram anlamlı mı?

Bazı araştırmacılar "genel zeka" kavramının kendisini sorgular. Onlara göre zeka tek boyutlu bir nicelik değildir. İnsan zekası da tam olarak "genel" değildir: belirli türde problemlere (yüz tanıma, dil, sosyal ilişkiler) çok iyi uyum sağlamış, başka türdekilerde (çok büyük sayılarla hesap, olasılık) ise zayıftır. Yann LeCun gibi bazı araştırmacılar bu yüzden "AGI" yerine "insan düzeyinde yapay zeka" gibi terimleri tercih eder.

Öte yandan kavramı savunanlar, tanımın kusurlarına rağmen bir **yön** gösterdiğini söyler: daha geniş, daha uyumlu ve yeni durumlara daha kolay geçebilen sistemler. AGI seviyeleri gibi çerçeveler de bu yönü ölçülebilir parçalara bölmeye çalışır.

### 5. Riskler

AGI tartışması, giderek güvenlik ve yönetişim tartışmasıyla iç içe geçiyor. İnsan düzeyindeki bir sistemin kendi kendini geliştirmeye başlayıp başlamayacağı ve insanı her alanda aşan bir zekanın nasıl denetleneceği soruları [Yapay süper zeka (ASI)](./asi) konusunda, bu sistemlerin hukuki ve kurumsal düzenlemesi ise [Yapay zeka yönetişimi](./governance) konusunda ele alınır.

::: tip Akılda tutun
AGI'yle ilgili dört büyük soru hala açıktır: geldi mi, ölçekleme yeter mi, ne zaman gelir, kavram anlamlı mı? Bu soruların her birinin cevabı, büyük ölçüde hangi tanımı seçtiğinize bağlıdır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| yapay genel zeka | artificial general intelligence (AGI) | Bilişsel işlerin çok geniş bir kısmını insan düzeyinde ya da daha iyi yapabilen sistem |
| insan düzeyinde yapay zeka | human-level AI | AGI için kullanılan yakın anlamlı terim |
| istihdam testi | employment test | Sistemin insanların ücretli işlerini ne kadar iyi yapabildiğini ölçme önerisi (Nilsson, 2005) |
| beceri edinme verimliliği | skill-acquisition efficiency | Yeni bir beceriyi ne kadar az deneyimle öğrenebilme (Chollet, 2019) |
| başarım | performance | Bir işin ne kadar iyi yapıldığı |
| genellik | generality | Kaç farklı işin yapılabildiği |
| gelişmekte olan AGI | Emerging AGI | AGI seviyelerinde genel sütunun 1. seviyesi |
| özerklik | autonomy | Sistemin insan denetimi olmadan ne ölçüde karar verip eylemde bulunduğu |
| kahve testi | coffee test | Bilinmeyen bir evde kahve yapabilme testi (Wozniak'a atfedilir) |
| ARC-AGI | Abstraction and Reasoning Corpus | Birkaç örnekten kural bulmayı ölçen ızgara bulmacaları (Chollet, 2019) |
| ölçüt | benchmark | Sistemleri karşılaştırmak için kullanılan standart test seti |
| doyma | saturation | Bir ölçütte bütün iyi sistemlerin tam puana yaklaşması |
| sızıntı | contamination | Test verisinin eğitim verisine karışması |
| Goodhart yasası | Goodhart's law | Hedef haline gelen ölçümün iyi bir ölçüm olmaktan çıkması |

## Özet

::: tip Özet
- AGI, genel zeka fikrinin ölçülebilir bir araştırma hedefi olarak yeniden yazılmış halidir. Bilinç sorusunu çoğu zaman dışarıda bırakır ve yalnızca yeteneklere bakar.
- Terim 1997'de ortaya çıktı, 2002 civarında Legg ve Goertzel tarafından yaygınlaştırıldı. 2010'larda DeepMind ve OpenAI gibi şirketler AGI'yi açık hedef olarak benimsedi.
- Dört tanım ailesi vardır: yetenek genişliği (Legg ve Hutter, 2007), insanla karşılaştırma (Morris ve ark., 2023), ekonomik ölçüt (OpenAI tüzüğü, 2018) ve öğrenme verimliliği (Chollet, 2019).
- AGI seviyeleri, sistemleri başarım ve genellik eksenlerinde sınıflandırır. 2023'teki sohbet modelleri "gelişmekte olan AGI" düzeyindedir. Özerklik, yetenekten ayrı bir sorudur ve riski doğrudan etkiler.
- Ölçme önerileri arasında Turing testi, kahve testi, istihdam testi ve ARC-AGI vardır. ARC-AGI, birkaç örnekten yeni bir kural bulmayı ölçer. o3, Aralık 2024'te ilk sürümde yüksek puan aldı, ama bu AGI'ye ulaşıldığı anlamına gelmez.
- Ölçütler doyma, sızıntı ve Goodhart yasası nedeniyle yanıltıcı olabilir.
- AGI'nin gelip gelmediği, ölçeklemenin yetip yetmediği, ne zaman geleceği ve kavramın anlamlı olup olmadığı hala tartışmalıdır. 2023 anketinde araştırmacıların birleşik tahmini, makinelerin her görevde insanı geçmesi için yüzde 50 olasılıkla 2047'yi gösterdi.
:::

## Kaynaklar

- [Wikipedia: Artificial general intelligence](https://en.wikipedia.org/wiki/Artificial_general_intelligence)
- [Morris ve ark.: Levels of AGI for Operationalizing Progress on the Path to AGI (arXiv, 2023)](https://arxiv.org/abs/2311.02462)
- [Legg ve Hutter: Universal Intelligence: A Definition of Machine Intelligence (arXiv, 2007)](https://arxiv.org/abs/0712.3329)
- [Chollet: On the Measure of Intelligence (arXiv, 2019)](https://arxiv.org/abs/1911.01547)
- [ARC Prize: ARC-AGI](https://arcprize.org/arc-agi)
- [Grace ve ark.: Thousands of AI Authors on the Future of AI (arXiv, 2024)](https://arxiv.org/abs/2401.02843)
