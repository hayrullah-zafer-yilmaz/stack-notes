---
title: Yapay zekanın tarihçesi (History of Artificial Intelligence)
description: Yapay zekanın 1940'lardaki öncüllerinden 2020'lere tarih sırasıyla gelişimi; Turing'in 1950 makalesi, 1956 Dartmouth çalıştayı, ilk programlar ve iyimser öngörüler, iki yapay zeka kışı, uzman sistemler, istatistik ve oyunlarla gelen sessiz ilerleme, derin öğrenme, Transformer ve büyük dil modelleri, ELIZA'yı taklit eden küçük bir Python programı ve tarihten çıkan dersler.
---

# Yapay zekanın tarihçesi (History of Artificial Intelligence)

Yapay zeka, 1956'da adı konan genç bir alandır. Ama bu kısa sürede iki kez büyük beklentilerle yükseldi, iki kez sert bir hayal kırıklığıyla geriledi ve 2010'lardan sonra yeniden hızla büyüdü. Bu sayfa, bu yolculuğu kişiler, olaylar ve tarihlerle, kronolojik sırayla anlatır.

::: info Bu konuda
- Yapay zekadan önce: mantık, hesaplama ve yapay nöron fikri
- Turing'in 1950 makalesi ve ilk oyun programları
- 1956 Dartmouth çalıştayı ve alanın doğuşu
- İyimser yıllar: Logic Theorist, GPS, algılayıcı, ELIZA, Shakey, SHRDLU
- Birinci yapay zeka kışı (1974–1980) ve nedenleri
- Uzman sistemler, Beşinci Nesil projesi ve sinir ağlarının dönüşü
- İkinci yapay zeka kışı (1987'den 1990'ların ortasına)
- Sessiz ilerleme: olasılık, istatistik, Deep Blue, otonom araçlar
- Derin öğrenme devrimi: AlexNet, AlphaGo
- Transformer, büyük dil modelleri ve ChatGPT
- Tarihin tekrar eden dersleri
:::

## Bu sayfa ile "evrim" sayfasının farkı

Bu bölümde yapay zekanın geçmişini iki ayrı sayfada ele alıyoruz:

- **Bu sayfa (tarihçe)**, olayların **ne zaman** ve **kimin** eliyle olduğunu anlatır. Tarihler, isimler ve dönüm noktaları buradadır.
- [Yapay zekanın evrimi](./evolution) sayfası ise **fikirlerin** hikayesini anlatır: kurallardan istatistiğe, oradan derin öğrenmeye ve büyük modellere geçişler **neden** oldu, her yaklaşım neyi çözüp neyi çözemedi?

Önce aşağıdaki zaman çizelgesine bir göz atın. Sayfanın geri kalanı bu çizelgedeki her dönemi sırayla açar.

<AiHistoryTimelineDiagram />

## Öncüller: yapay zekadan önce

Düşünen makine fikri çok eskidir. Antik Yunan mitlerindeki bronz dev Talos'tan, 18. yüzyılda Avrupa saraylarında sergilenen mekanik otomatlara kadar insanlar hep "canlı gibi davranan" makineler hayal etti. Ama bu hayalin bir bilim alanına dönüşmesi için üç fikrin olgunlaşması gerekiyordu: düşünmenin kurallarla yazılabileceği, bu kuralların bir makinede çalıştırılabileceği ve beynin de bir tür hesaplama yaptığı.

### Düşünce, kurallarla yazılabilir mi?

İngiliz matematikçi **George Boole**, 1854'te yayımladığı *An Investigation of the Laws of Thought* (Düşünce Yasaları Üzerine Bir İnceleme) kitabında mantıksal akıl yürütmeyi cebir gibi işlem yapılabilen bir sisteme dönüştürdü. "Doğru" ve "yanlış" değerleriyle çalışan bu sisteme bugün **Boole cebri** diyoruz. Bilgisayarların içindeki bütün devreler bu cebre dayanır. Mantığın yapay zekadaki yeri [Mantıksal akıl yürütme](./logical-reasoning) konusunda anlatılır.

### Hesaplayan makineler

1830'larda **Charles Babbage**, delikli kartlarla programlanabilecek mekanik bir hesap makinesi tasarladı: **Analitik Makine** (**Analytical Engine**). Makine hiçbir zaman tamamlanmadı. Ama matematikçi **Ada Lovelace**, 1843'te bu makine hakkında yazdığı notlarda, ona hesap yaptırmak için adım adım bir yöntem (bugünkü anlamıyla bir program) yazdı. Lovelace aynı notlarda önemli bir çekince de koydu: makine, yalnızca ona yapmasını söylediğimiz şeyi yapabilir, kendiliğinden yeni bir şey ortaya koyamaz. Bu itiraz, yüz yıl sonra Turing'in makalesinde "Lady Lovelace'ın itirazı" adıyla yeniden tartışılacaktı.

1936'da **Alan Turing**, "On Computable Numbers" makalesinde bugün **Turing makinesi** dediğimiz soyut modeli tanımladı. Bu model, "hesaplanabilir" olan her şeyin basit kurallarla çalışan tek bir makine türüyle hesaplanabileceğini gösteriyordu. 1940'larda ilk elektronik bilgisayarlar çalışmaya başladığında, düşünen makine sorusu artık somut bir mühendislik sorusuna dönüşmüştü.

### Beyin bir hesap makinesi mi?

1943'te nörofizyolog **Warren McCulloch** ve mantıkçı **Walter Pitts**, beyindeki sinir hücrelerini (nöronları) çok basitleştirerek bir matematik modeli kurdu. Modellerinde her nöron ya "ateşliyor" ya da "susuyordu". Bu basit birimlerden oluşan ağların "ve", "veya", "değil" gibi mantık işlemlerini yapabileceğini gösterdiler. Bu çalışma, bugünkü **yapay sinir ağlarının** (**neural network**) ilk adımıdır. 1949'da psikolog **Donald Hebb**, iki nöron birlikte ateşlendikçe aralarındaki bağın güçlendiğini öne sürdü. Bu fikir, sinir ağlarının nasıl **öğrenebileceğine** dair ilk önemli ipucuydu. Ayrıntılar [Bağlantıcı yapay zeka](./connectionist-ai) konusundadır.

Aynı yıllarda matematikçi **Norbert Wiener**, 1948'de *Cybernetics* (Sibernetik) kitabını yayımladı. Sibernetik, canlılarda ve makinelerde **geri bildirimle** kendini ayarlayan sistemleri inceliyordu. Odadaki sıcaklığı ölçüp ısıtıcıyı açıp kapatan bir termostat, bu fikrin en basit örneğidir.

::: tip Akılda tutun
Yapay zeka üç kökten beslendi: düşünceyi kurallara döken mantık (Boole), kuralları çalıştıran makine (Babbage, Lovelace, Turing) ve beynin hesaplama yaptığı fikri (McCulloch ve Pitts, Hebb).
:::

## Turing'in sorusu (1950)

1950'de Alan Turing, felsefe dergisi *Mind*'da "Computing Machinery and Intelligence" (Hesaplayan Makineler ve Zeka) adlı makalesini yayımladı. Makale şu soruyla başlar: "Makineler düşünebilir mi?" Turing, "düşünmek" sözcüğünün tanımı üzerinde tartışmanın bir yere varmayacağını düşündü. Onun yerine **taklit oyunu** (**imitation game**) adını verdiği bir deney önerdi: bir sorgucu, yalnızca yazılı mesajlarla konuştuğu iki taraftan hangisinin insan, hangisinin makine olduğunu bulmaya çalışır. Bu deney bugün **Turing testi** olarak bilinir.

Turing makalesinde cesur bir öngörüde de bulundu: yaklaşık elli yıl içinde, yani 2000 civarında, yaklaşık 10⁹ birimlik bellekli bilgisayarların bu oyunu öyle iyi oynayacağını, ortalama bir sorgucunun beş dakikalık bir sorgudan sonra doğru tahmin şansının yüzde 70'i geçmeyeceğini yazdı. Makale ayrıca "makineler düşünemez" diyenlerin dokuz itirazını tek tek ele alır. Lovelace'ın itirazı da bunlardan biridir. Testin felsefi yönleri ve eleştirileri [Genel yapay zeka](./general-ai) konusunda anlatılır.

### İlk oyun programları ve ilk sinir ağı makinesi

Oyunlar, yapay zekanın ilk deney alanı oldu. Çünkü kuralları kesindir, başarı kolay ölçülür ve iyi oynamak herkesin "zeka" saydığı bir beceridir.

- **1951:** Christopher Strachey bir dama programı, Dietrich Prinz bir satranç programı yazdı. Aynı yıl Marvin Minsky ve Dean Edmonds, **SNARC** adlı, sinir ağı ilkesiyle çalışan ilk makinelerden birini kurdu.
- **1952'den itibaren:** IBM'de çalışan **Arthur Samuel**, kendi kendine oynayarak gelişen bir dama programı geliştirdi. Samuel 1959'da yayımladığı makalede bu çalışmayı anlatırken "makine öğrenmesi" (**machine learning**) terimini kullandı ve terimin yaygınlaşmasına öncülük etti.

## Dartmouth çalıştayı (1956): alanın doğuşu

1955'te dört araştırmacı, **John McCarthy**, **Marvin Minsky**, **Nathaniel Rochester** (IBM) ve **Claude Shannon** (Bell Laboratuvarları), Rockefeller Vakfı'na bir öneri sundu. Öneri, ertesi yaz Dartmouth Koleji'nde yapılacak bir çalışma toplantısı içindi ve "yapay zeka" (**artificial intelligence**) terimi ilk kez bu metinde kullanıldı. Önerinin en çok alıntılanan cümlesi, alanın temel varsayımını özetler: öğrenmenin ya da zekanın başka herhangi bir özelliğinin her yönü, ilke olarak o kadar kesin tarif edilebilir ki bir makine onu taklit edecek şekilde yapılabilir.

Çalıştay 1956 yazında yapıldı. Genellikle "altı haftalık" diye anılır. Katılımcılardan Ray Solomonoff'un notlarına göre ise yaklaşık 18 Haziran ile 17 Ağustos arasında, sekiz hafta kadar sürdü. Katılımcılar arasında McCarthy, Minsky, Shannon, Rochester ve Solomonoff'un yanı sıra Oliver Selfridge, Trenchard More, Arthur Samuel, **Allen Newell** ve **Herbert Simon** da vardı. Ama yalnızca Solomonoff, Minsky ve McCarthy bütün süre boyunca kaldı.

Toplantının en somut sonucunu Newell ve Simon getirdi. Cliff Shaw ile birlikte geliştirdikleri **Logic Theorist** (Mantık Kuramcısı) programı, matematiksel mantık teoremlerini kanıtlayabiliyordu. Program, Whitehead ve Russell'ın *Principia Mathematica* kitabının ikinci bölümündeki ilk 52 teoremin 38'ini kanıtladı. Bunlardan biri için kitaptakinden daha kısa bir kanıt buldu. Logic Theorist, bir problemi olası adımlar arasında **arama** yaparak çözüyordu. Bu fikir, bölümün [Arama algoritmaları](./search-algorithms) konularının temelidir.

Dartmouth çalıştayı somut bir buluş üretmedi. Ama alanın adını koydu, sonraki yirmi yılın önde gelen araştırmacılarını bir araya getirdi ve yapay zekayı ayrı bir araştırma alanı olarak başlattı.

::: tip Akılda tutun
Yapay zekanın doğum yılı 1956, doğum yeri Dartmouth'tur. Adı McCarthy koydu. İlk başarılı programı, teoremleri arama yaparak kanıtlayan Logic Theorist'tir.
:::

## İyimser yıllar (1956–1973)

Dartmouth'tan sonraki yaklaşık on beş yıl, büyük bir iyimserlik dönemiydi. ABD'de savunma araştırma ajansı ARPA (sonraki adıyla DARPA) cömert fon sağladı. 1963'te MIT, Project MAC için ARPA'dan 2,2 milyon dolarlık destek aldı. Aynı yıl McCarthy, Stanford Yapay Zeka Laboratuvarı'nı kurdu. Carnegie Mellon'da Newell ve Simon, İngiltere'de 1965'ten itibaren Edinburgh Üniversitesi'nde Donald Michie önemli merkezler oluşturdu.

### Önemli programlar ve araçlar

- **Genel Problem Çözücü (GPS, 1957'den itibaren):** Newell, Shaw ve Simon'ın programı, farklı türden problemleri tek bir yöntemle çözmeyi amaçlıyordu: mevcut durum ile hedef arasındaki farkı bul, bu farkı azaltacak bir adım seç. Bu yönteme **araç–amaç analizi** (**means–ends analysis**) denir ve [Yapay zeka ile problem çözme](./problem-solving) konusunda anlatılır.
- **Lisp (1958):** McCarthy, yapay zeka araştırmaları için Lisp programlama dilini tasarladı. Lisp, sembollerle ve listelerle çalışmayı kolaylaştırıyordu ve onlarca yıl alanın ana dili oldu.
- **Algılayıcı (perceptron, 1958):** **Frank Rosenblatt**, örneklerden öğrenebilen basit bir yapay sinir ağı modeli tanıttı ve bunu donanım olarak da kurdu. Algılayıcı, örneğin basit şekilleri ayırt etmeyi öğrenebiliyordu ve basında büyük ilgi gördü.
- **DENDRAL (1965'ten itibaren):** Stanford'da Edward Feigenbaum, Joshua Lederberg ve Bruce Buchanan'ın geliştirdiği program, kütle spektrometresi ölçümlerinden kimyasal bileşiklerin yapısını tahmin ediyordu. DENDRAL, bir uzmanın bilgisini kurallara döken ilk **uzman sistem** (**expert system**) sayılır.
- **ELIZA (1966):** MIT'de **Joseph Weizenbaum**'un yazdığı program, bir psikoterapisti taklit eden sohbetler yürütüyordu. ELIZA'yı aşağıda daha yakından inceleyeceğiz.
- **Shakey (1966–1972):** Stanford Araştırma Enstitüsü'nde (SRI) geliştirilen Shakey, çevresini algılayıp kendi eylemleri hakkında akıl yürütebilen ilk gezgin robottu. Bu proje yapay zekaya iki kalıcı katkı yaptı: 1968'de Peter Hart, Nils Nilsson ve Bertram Raphael'in yayımladığı A* arama algoritması ve 1971'de Richard Fikes ile Nilsson'ın geliştirdiği **STRIPS** planlayıcısı. Bunlar [A* araması](./a-star-search) ve [Planlama sistemleri](./planning-systems) konularında anlatılır.
- **SHRDLU (1968–1970):** MIT'de **Terry Winograd**'ın programı, ekranda gösterilen bir "bloklar dünyasında" İngilizce komutları anlayıp yerine getiriyordu: "Kırmızı küpü mavi piramidin yanına koy" gibi. Ama bu başarı, yalnızca birkaç blok ve birkaç rengin bulunduğu küçük bir dünyada geçerliydi.

### Küçük bir deney: ELIZA nasıl çalışıyordu?

ELIZA'nın en bilinen senaryosu DOCTOR'dı. Program, kullanıcının cümlesinde belirli kalıplar arıyor, bulduğunda cümlenin bir parçasını alıp hazır bir şablona yerleştiriyordu. Hiçbir kalıp eşleşmezse genel bir cevap veriyordu. Programın söylenenleri **anladığı** hiçbir an yoktu.

Aşağıdaki küçük Python programı bu fikri taklit eder. Programda **düzenli ifade** (**regular expression**) kullanılır: metinde aranan bir kalıbı tarif eden kısa bir yazım biçimi. `(.*)` parçası "buraya ne gelirse gelsin, onu yakala" anlamına gelir. Python'un `re` modülü bu kalıpları arar.

```python
import re

kurallar = [
    (r"kendimi (.*) hissediyorum", "Neden kendinizi {0} hissediyorsunuz?"),
    (r"annem (.*)", "Bana ailenizden biraz daha söz eder misiniz?"),
    (r"(.*) çünkü (.*)", "Gerçek sebep bu mu?"),
]
varsayilan = "Anlıyorum. Lütfen devam edin."

def eliza_yanit(cumle):
    cumle = cumle.lower()                      # büyük-küçük harf farkını kaldır
    for kalip, sablon in kurallar:             # kuralları sırayla dene
        eslesme = re.search(kalip, cumle)      # kalıp cümlede geçiyor mu?
        if eslesme:
            return sablon.format(*eslesme.groups())  # yakalanan parçayı şablona koy
    return varsayilan                          # hiçbir kural uymadıysa

print(eliza_yanit("Bugün kendimi yorgun hissediyorum"))
# → Neden kendinizi yorgun hissediyorsunuz?
print(eliza_yanit("Annem beni hiç dinlemiyor"))
# → Bana ailenizden biraz daha söz eder misiniz?
print(eliza_yanit("Geç kaldım çünkü otobüs gelmedi"))
# → Gerçek sebep bu mu?
print(eliza_yanit("Hava çok güzel"))
# → Anlıyorum. Lütfen devam edin.
```

İlk cümlede "kendimi (.*) hissediyorum" kalıbı eşleşti ve `(.*)` parçası "yorgun" sözcüğünü yakaladı. Program bu sözcüğü şablondaki `{0}` yerine koydu. İkinci cümlede "annem" ile başlayan kalıp bulundu. Bu şablonda yer tutucu olmadığı için yakalanan parça kullanılmadı. Son cümlede hiçbir kalıp tutmadı ve program genel cevabı verdi.

Cevaplar ilginç biçimde "anlayışlı" görünür, ama programın yaptığı tek şey metin parçalarını kesip yapıştırmaktır. Weizenbaum, bazı kullanıcıların ELIZA'ya duygusal olarak bağlandığını görünce çok şaşırdı. İnsanların basit bir programa anlama ve duygu yükleme eğilimine bugün **ELIZA etkisi** (**ELIZA effect**) denir. Weizenbaum sonraki yıllarda bilgisayarlara ne tür işlerin bırakılması gerektiğini sorgulayan önemli bir eleştirmen oldu.

::: warning Yanlış anlama: "Akıcı cevap veren program anlıyordur"
ELIZA, yarım sayfalık kurallarla bile insanlara "anlaşıldıkları" hissini verebildi. Bir programın cevaplarının akıcı ve yerinde görünmesi, onun söylenenleri anladığını göstermez. Bu soru, bugünkü büyük dil modelleri için de tartışılıyor. Anlamanın ne olduğu ve dışarıdan ölçülüp ölçülemeyeceği [Genel yapay zeka](./general-ai) konusunda, Searle'ün Çince oda düşünce deneyiyle birlikte ele alınır.
:::

### Fazla iyimser öngörüler

Erken başarılar, araştırmacıları çok cesur tahminlere yöneltti. Bu tahminler, alanın sonraki sıkıntılarını anlamak için önemlidir:

- 1958'de Simon ve Newell, on yıl içinde bir bilgisayarın dünya satranç şampiyonu olacağını yazdı. Bu ancak 1997'de, yani 39 yıl sonra gerçekleşti.
- 1965'te Simon, makinelerin yirmi yıl içinde bir insanın yapabildiği her işi yapabileceğini öngördü.
- 1967'de Minsky, bir kuşak içinde "yapay zeka" yaratma probleminin büyük ölçüde çözüleceğini yazdı.

## Birinci yapay zeka kışı (1974–1980)

Vaatler tutmayınca destek kesildi. Fonların ve ilginin sert biçimde azaldığı dönemlere **yapay zeka kışı** (**AI winter**) denir. Terim, 1984'te Amerikan Yapay Zeka Derneği'nin (AAAI) yıllık toplantısındaki bir panelde, araştırmacıların yeni bir kışın yaklaştığı uyarısını yaparken kullanıldı.

### Kışı getiren olaylar

- **1966, ALPAC raporu:** ABD hükümetinin makine çevirisi üzerine hazırlattığı rapor, makine çevirisinin insan çevirisinden daha pahalı, daha yavaş ve daha az doğru olduğu sonucuna vardı. Ulusal Araştırma Konseyi, yaklaşık 20 milyon dolar harcadıktan sonra bu alandaki desteğini kesti.
- **1969, *Perceptrons* kitabı:** Minsky ve Seymour Papert, tek katmanlı algılayıcıların bazı basit problemleri, örneğin iki girdiden yalnızca biri doğru olduğunda "doğru" diyen **XOR** (dışlamalı veya) işlemini öğrenemeyeceğini matematiksel olarak gösterdi. Kitap, sinir ağı araştırmalarına verilen desteğin yaklaşık on yıl boyunca neredeyse durmasına yol açtı.
- **1969, Mansfield Değişikliği:** ABD Kongresi, savunma fonlarının doğrudan askeri amaca hizmet eden araştırmalara gitmesini istedi. Bu, DARPA'nın açık uçlu temel araştırmayı desteklemesini zorlaştırdı.
- **1973, Lighthill raporu:** İngiltere'de Bilim Araştırma Konseyi için hazırlanan rapor, yapay zekanın "büyük hedeflerine" ulaşamadığını yazdı. Rapordan sonra İngiltere'deki yapay zeka araştırmalarına verilen destek büyük ölçüde kesildi.
- **1973–1974, DARPA kesintileri:** DARPA, özellikle Carnegie Mellon'daki konuşma anlama programından beklediği sonucu alamayınca akademik yapay zeka araştırmalarına verdiği desteği daralttı.

### Asıl sorunlar neydi?

Kışın arkasında, raporlardan daha derin teknik sebepler vardı:

1. **Sınırlı hesaplama gücü ve bellek.** 1970'lerin bilgisayarları, bugünkü sıradan bir cep telefonundan binlerce kat yavaştı ve çok daha az belleğe sahipti. Birçok fikir doğruydu ama denenemeyecek kadar çok hesap gerektiriyordu.
2. **Birleşimsel patlama** (**combinatorial explosion**). Küçük "oyuncak" problemlerde işe yarayan arama yöntemleri, problem büyüyünce çökmüştü. Örneğin her adımda 10 seçeneğin olduğu bir problemde 10 adım ileriye bakmak, 10 milyar olasılık demektir. Bu sorun [Durum uzayı araması](./state-space-search) konusunda "durum uzayı patlaması" adıyla anlatılır.
3. **Sağduyu bilgisi.** "Su ıslatır", "ip itilemez, çekilir" gibi her çocuğun bildiği sayısız gerçeği bir programa tek tek yazmak imkansız görünüyordu.

::: tip Akılda tutun
Birinci kış, laboratuvardaki küçük problemlerde parlayan yöntemlerin gerçek dünyanın büyüklüğüne ve belirsizliğine dayanamamasından doğdu. Vaatlerle sonuçlar arasındaki açık, destek kesintisini getirdi.
:::

## Uzman sistemler ve ikinci yükseliş (1980–1987)

1980'lerde yapay zeka, beklenmedik bir yoldan yeniden yükseldi: her şeyi bilen genel bir zeka yerine **dar bir alanda uzman** olan programlar. Bu programlara **uzman sistem** (**expert system**) denir. Bir uzman sistem, bir insan uzmanın bilgisini yüzlerce "EĞER ... İSE ..." kuralına döker ve bu kuralları kullanarak sonuç çıkarır. Yapısı ve örnekleri [Uzman sistemler](./expert-systems) konusunda ayrıntılı anlatılır.

- **MYCIN (1970'lerin başından itibaren):** Stanford'da Edward Shortliffe'in geliştirdiği sistem, kan enfeksiyonlarını teşhis etmek ve antibiyotik önermek için yaklaşık 600 kural kullanıyordu. Değerlendirmelerde uzman hekimlere yakın sonuçlar verdi, ama hukuki ve pratik sebeplerle hiçbir zaman klinikte rutin olarak kullanılmadı.
- **XCON (R1, 1980):** Carnegie Mellon'da Digital Equipment Corporation (DEC) için geliştirilen sistem, müşterilerin bilgisayar siparişlerini doğru parçalarla yapılandırıyordu. 1986'ya gelindiğinde şirkete yılda yaklaşık 40 milyon dolar tasarruf sağladığı bildiriliyordu.

Bu başarılar şirketleri harekete geçirdi. Büyük şirketler kendi uzman sistem ekiplerini kurdu. Yapay zeka programlarını hızlı çalıştırmak için özel tasarlanmış **Lisp makineleri** satan şirketler doğdu.

### Devletler yarışa giriyor

1981'de Japonya Uluslararası Ticaret ve Sanayi Bakanlığı, **Beşinci Nesil Bilgisayar** (**Fifth Generation Computer**) projesi için 850 milyon dolar ayırdı. 1982'de başlayan projenin hedefi; konuşabilen, çeviri yapabilen ve insan gibi akıl yürütebilen bilgisayarlar yapmaktı. Proje diğer ülkeleri de harekete geçirdi. İngiltere 1983'te Alvey programını başlattı. ABD'de DARPA, aynı yıl Stratejik Hesaplama Girişimi'ni (**Strategic Computing Initiative**) duyurdu ve 1984–1988 arasında yapay zekaya yaptığı yatırımı üç katına çıkardı.

### Sinir ağlarının sessiz dönüşü

Uzman sistemler sahneyi kaplarken sinir ağları da geri dönüyordu. 1982'de fizikçi **John Hopfield**, bilgiyi hatırlayabilen bir sinir ağı türünü tanımladı (bugün **Hopfield ağı** denir). 1986'da **David Rumelhart**, **Geoffrey Hinton** ve **Ronald Williams**, *Nature* dergisinde **geri yayılım** (**backpropagation**) yöntemini tanıtan makalelerini yayımladı. Bu yöntem, çok katmanlı ağların nasıl eğitileceği sorusuna pratik bir cevap veriyordu. Böylece *Perceptrons* kitabının gösterdiği XOR sınırlaması aşılabiliyordu: çok katmanlı bir ağ XOR'u öğrenebilir. Geri yayılımın nasıl çalıştığı [Bağlantıcı yapay zeka](./connectionist-ai) konusundadır.

## İkinci yapay zeka kışı (1987'den 1990'ların ortasına)

İkinci yükseliş de hızlı bitti.

- **1987, Lisp makineleri pazarının çöküşü:** Sun gibi şirketlerin genel amaçlı iş istasyonları ve kişisel bilgisayarlar o kadar güçlendi ki pahalı Lisp makinelerine gerek kalmadı. Bütün bir sektör kısa sürede yok oldu.
- **Uzman sistemlerin bakım sorunu:** Kurallar binlere ulaşınca sistemlerin güncellenmesi çok zorlaştı. Sistemler kırılgandı: kuralların öngörmediği bir durumla karşılaşınca saçma sonuçlar verebiliyordu. Uzmanın bilgisini kurallara dökmek de beklenenden çok daha yavaş ve pahalıydı. Bu soruna **bilgi edinme darboğazı** (**knowledge acquisition bottleneck**) denir.
- **Hedeflerin tutmaması:** 1980'lerin sonunda DARPA Stratejik Hesaplama Girişimi'nde yapay zekaya ayrılan fonu kıstı. Beşinci Nesil projesi de 1990'ların başında, 1981'de konan hedeflere ulaşamadan sona erdi.

1993'ün sonuna gelindiğinde 300'den fazla yapay zeka şirketi kapanmış, iflas etmiş ya da başka şirketlerce satın alınmıştı. Kışın ne zaman bittiği konusunda kaynaklar ayrışır: bazıları 1993'ü, bazıları 2000'leri gösterir. Ama genel tablo açıktır: "yapay zeka" sözcüğü bir süre için yatırımcıların ve şirketlerin uzak durduğu bir etiket oldu.

::: warning Yanlış anlama: "Kış dönemlerinde hiçbir şey olmadı"
Kışlar, fonların ve medya ilgisinin azaldığı dönemlerdir, araştırmanın durduğu dönemler değil. Geri yayılım, ikinci kıştan hemen önce yayımlandı. Olasılıksal yöntemler, evrişimli sinir ağları ve pekiştirmeli öğrenme gibi bugünkü sistemlerin temelindeki birçok fikir de "kış" sayılan yıllarda, çoğu zaman "yapay zeka" etiketi kullanılmadan geliştirildi.
:::

## Sessiz ilerleme: olasılık, istatistik ve oyunlar (1990'lar–2000'ler)

1990'lar ve 2000'ler, yapay zekanın daha mütevazı ama daha sağlam adımlarla ilerlediği bir dönemdi. Araştırmacılar "insan düzeyinde zeka" vaadi yerine **ölçülebilir problemler** üzerinde çalışmayı ve matematiksel olarak sağlam yöntemler kullanmayı seçti.

### Belirsizlik ve öğrenme

- 1988'de **Judea Pearl**, *Probabilistic Reasoning in Intelligent Systems* kitabıyla **Bayes ağlarını** (**Bayesian networks**) yaygınlaştırdı. Bu ağlar, belirsiz bilgiyle olasılık hesabı yaparak akıl yürütmeyi mümkün kıldı. Ayrıntılar [İstatistiksel yapay zeka](./statistical-ai) konusundadır.
- Konuşma tanıma, el ile yazılmış kurallar yerine büyük ses kayıtlarından istatistiksel modeller öğrenerek gelişti.
- 1990'da Yann LeCun, Bell Laboratuvarları'nda el yazısıyla yazılmış rakamları tanımak için **evrişimli sinir ağlarını** (**convolutional neural network**) kullandı. Benzer sistemler sonraki yıllarda bankalarda çek okumak için kullanıldı.
- 1992'de IBM'den Gerald Tesauro'nun **TD-Gammon** programı, kendi kendine oynayarak tavlada en iyi insan oyuncuların düzeyine ulaştı.
- 1995'te Russell ve Norvig'in *Artificial Intelligence: A Modern Approach* kitabının ilk baskısı çıktı. Kitap, alanı **rasyonel ajan** fikri etrafında topladı. Bu bakış açısı [Akıllı ajanlar](./intelligent-agents) konusunda anlatılır.

### Deep Blue (1997)

IBM'in satranç bilgisayarı **Deep Blue**, Şubat 1996'da Philadelphia'da dünya şampiyonu **Garry Kasparov** ile ilk maçını yaptı ve 4–2 kaybetti. Mayıs 1997'de New York'taki rövanşı ise 3½–2½ kazandı. Bu, hüküm süren bir dünya satranç şampiyonunun maç düzeninde bir bilgisayara ilk yenilgisiydi. Simon ve Newell'ın 1958'deki "on yıl içinde" öngörüsü, 39 yıl gecikmeyle gerçekleşmişti.

Deep Blue'nun gücü, özel donanımla saniyede çok sayıda konumu değerlendiren derin bir **arama** ile satranç ustalarının bilgisinden türetilmiş bir **değerlendirme fonksiyonunun** birleşimiydi. Yani Deep Blue öğrenen bir sistem değildi. Bu yöntemin oyunlardaki karşılığı [Karar verme](./decision-making) konusunda anlatılan minimax aramasıdır.

### Robotlar ve otonom araçlar

- 2002'de iRobot şirketinin Roomba robot süpürgesi piyasaya çıktı ve evlere giren ilk yaygın otonom robotlardan biri oldu.
- 2004'te ABD'de düzenlenen ilk **DARPA Grand Challenge** yarışmasında hiçbir sürücüsüz araç çöldeki parkuru tamamlayamadı. Bir yıl sonra, 2005'te Stanford Üniversitesi'nin aracı **Stanley**, yaklaşık 210 kilometrelik çöl parkurunu tamamlayarak yarışmayı kazandı. 2007'deki şehir içi yarışmayı (Urban Challenge) ise Carnegie Mellon'un ekibi kazandı. Otonom sistemler [Otonom sistemler](./autonomous-systems) konusunda anlatılır.

### Derin öğrenmeye hazırlık

2000'lerin ikinci yarısında derin öğrenme için gereken üç malzeme bir araya geldi:

1. **Algoritma:** 2006'da Hinton ve arkadaşları, çok katmanlı ağları katman katman eğitmenin bir yolunu gösteren "deep belief network" makalesini yayımladı. "Derin öğrenme" (**deep learning**) adı bu dönemden itibaren yaygınlaştı.
2. **Veri:** 2009'da Fei-Fei Li ve ekibi, milyonlarca etiketli görüntüden oluşan **ImageNet** veri kümesini tanıttı. 2010'dan itibaren bu veri kümesiyle yıllık bir görüntü tanıma yarışması düzenlendi.
3. **Donanım:** Bilgisayar oyunları için geliştirilen **grafik işlemciler** (**GPU**), Nvidia'nın 2007'de yayımladığı CUDA platformuyla genel amaçlı hesaplama için de programlanabilir hale geldi. Sinir ağlarının ihtiyaç duyduğu büyük matris hesapları GPU'larda çok daha hızlı yapılabiliyordu.

Şubat 2011'de IBM'in **Watson** sistemi, ABD'deki bilgi yarışması *Jeopardy!*'de en başarılı iki eski şampiyon Ken Jennings ve Brad Rutter'ı yendi. Aynı yıl Apple, sesli asistan **Siri**'yi iPhone'larda kullanıma sundu.

## Derin öğrenme devrimi (2012–2017)

2012'de Toronto Üniversitesi'nden Alex Krizhevsky, Ilya Sutskever ve Geoffrey Hinton'ın geliştirdiği **AlexNet** adlı evrişimli sinir ağı, ImageNet yarışmasını büyük farkla kazandı. AlexNet'in ilk beş tahmin hata oranı yüzde 15,3'tü. İkinci sıradaki ekibin hata oranı ise yüzde 26,2'ydi. Bu fark, bilgisayarlı görü alanını birkaç yıl içinde derin öğrenmeye çevirdi. Kısa süre sonra konuşma tanıma, makine çevirisi ve diğer alanlar da aynı yolu izledi.

Bu dönemin önemli olayları:

- **2014:** Google, Londra merkezli **DeepMind** şirketini satın aldı. Aynı yıl Ian Goodfellow ve arkadaşları, gerçekçi görüntü üretebilen **çekişmeli üretici ağları** (**GAN**) tanıttı.
- **2015:** DeepMind, Atari oyunlarını yalnızca ekran görüntüsüne bakarak öğrenen bir **derin pekiştirmeli öğrenme** sistemini *Nature* dergisinde yayımladı. Aynı yılın sonunda **OpenAI** kuruldu.
- **Ekim 2015:** DeepMind'ın Go programı **AlphaGo**, üç kez Avrupa şampiyonu olan Fan Hui'yi 5–0 yendi. Bu, bir programın profesyonel bir Go oyuncusunu ilk yenişiydi.
- **Mart 2016:** AlphaGo, Seul'de dünyanın en iyi oyuncularından **Lee Sedol**'u 4–1 yendi. İkinci oyundaki **37. hamle**, uzmanların önce hata sandığı ama sonradan dahice bulduğu bir hamle olarak tarihe geçti. Go'daki olası tahta dizilimlerinin sayısı yaklaşık 10¹⁷⁰ olduğu için, Deep Blue'nun kaba kuvvete dayalı yaklaşımı burada işe yaramazdı. AlphaGo derin sinir ağlarını aramayla birleştirdi.
- **2017:** DeepMind'ın **AlphaGo Zero** ve ardından **AlphaZero** sistemleri, insan oyunlarından hiç örnek görmeden, yalnızca kendi kendine oynayarak öğrendi.

2018 Turing Ödülü (bilgisayar biliminin en prestijli ödülü), derin öğrenmeye yaptıkları katkılar için **Yoshua Bengio**, **Geoffrey Hinton** ve **Yann LeCun**'a verildi.

::: tip Akılda tutun
Derin öğrenme devrimi, aslında 1980'lerden beri bilinen sinir ağı fikirlerinin yeterli veri (ImageNet) ve hesaplama gücü (GPU) bulduğu an olan 2012'de başladı. AlexNet bu dönemin başlangıç noktası sayılır.
:::

## Transformer ve büyük modeller (2017–2020'ler)

### Transformer (2017)

Haziran 2017'de Google'daki bir araştırma ekibi "Attention Is All You Need" (İhtiyacınız olan tek şey dikkat) başlıklı makaleyle **Transformer** mimarisini tanıttı. Transformer, bir cümledeki her sözcüğün diğer bütün sözcüklerle ne kadar ilgili olduğunu **dikkat** (**attention**) adı verilen bir yöntemle hesaplıyordu. Bu mimari, önceki yöntemlerden farklı olarak hesapları paralel yapabiliyordu ve bu yüzden çok büyük veriyle eğitilmeye çok uygundu. Sonraki neredeyse bütün büyük dil modelleri bu mimari üzerine kuruldu.

### Büyük dil modelleri

- **2018:** OpenAI ilk **GPT** modelini, Google **BERT** modelini yayımladı. İkisi de önce çok büyük metin kümeleri üzerinde genel bir dil modeli olarak eğitilip sonra belirli görevlere uyarlanıyordu.
- **2019:** OpenAI, **GPT-2** modelini kötüye kullanım endişesiyle aşamalı olarak yayımladı.
- **2020:** OpenAI, 175 milyar **parametreli** (modelin eğitimle ayarlanan sayısal değerleri) **GPT-3** modelini tanıttı. GPT-3, kendisine yalnızca birkaç örnek gösterilerek yeni görevleri yerine getirebiliyordu. Aynı yıl DeepMind'ın **AlphaFold 2** sistemi, proteinlerin üç boyutlu yapısını tahmin etme yarışması CASP14'te deneysel yöntemlere yakın doğrulukta sonuçlar verdi.
- **2021:** Stanford Üniversitesi'ndeki araştırmacılar, çok geniş veriyle eğitilip birçok farklı göreve uyarlanabilen bu modeller için **temel model** (**foundation model**) terimini önerdi.
- **2022:** Metinden görüntü üreten modeller (DALL-E 2, Stable Diffusion) geniş kitlelere ulaştı. **30 Kasım 2022**'de OpenAI, **ChatGPT**'yi herkesin kullanımına açtı. Tahminlere göre ChatGPT iki ay içinde 100 milyonu aşkın kullanıcıya ulaştı. Yapay zeka, ilk kez bu kadar geniş bir kitlenin günlük hayatına doğrudan girdi.

### Yeni tartışmalar ve düzenlemeler

ChatGPT'nin ardından yapay zekanın riskleri ve düzenlenmesi, bilim insanlarının ve hükümetlerin gündemine hızla girdi:

- **Mart 2023:** OpenAI, **GPT-4** modelini tanıttı. Aynı ay Future of Life Institute'un yayımladığı açık mektup, GPT-4'ten güçlü sistemlerin eğitimine altı ay ara verilmesini istedi.
- **Mayıs 2023:** Geoffrey Hinton, yapay zekanın riskleri hakkında serbestçe konuşabilmek için Google'dan ayrıldığını açıkladı. Aynı ay Center for AI Safety'nin yayımladığı tek cümlelik bildiri, yapay zekadan kaynaklanan yok olma riskini azaltmanın salgın hastalıklar ve nükleer savaş gibi risklerle birlikte küresel bir öncelik olması gerektiğini savundu. Bildiriyi aralarında Hinton ve Bengio'nun da bulunduğu çok sayıda araştırmacı imzaladı. Bu tartışmalar [Yapay süper zeka (ASI)](./asi) konusunda ele alınır.
- **Kasım 2023:** İngiltere'de, Bletchley Park'ta ilk uluslararası Yapay Zeka Güvenliği Zirvesi toplandı.
- **Ağustos 2024:** Avrupa Birliği'nin Yapay Zeka Tüzüğü (AI Act) yürürlüğe girdi. Tüzüğün kuralları sonraki yıllara yayılan aşamalarla uygulanıyor. Ayrıntılar [Yapay zeka yönetişimi](./governance) konusundadır.
- **Ekim 2024:** Nobel Fizik Ödülü, "yapay sinir ağlarıyla makine öğrenmesini mümkün kılan temel buluşları" için **John Hopfield** ve **Geoffrey Hinton**'a verildi. Nobel Kimya Ödülü'nün yarısı "protein yapısı tahmini" için DeepMind'dan **Demis Hassabis** ve **John Jumper**'a, diğer yarısı da hesaplamalı protein tasarımı için David Baker'a verildi. Yapay zeka araştırmaları ilk kez bu ödüllerle tanındı.

::: warning Zamana bağlı bilgi
Bu bölüm 2020'lerin ortasına kadar gelen olayları anlatır. Alan çok hızlı değiştiği için en son modellerin adları ve yetenekleri birkaç ay içinde eskiyebilir. Güncel bir iddiayı okurken her zaman tarihine bakın ve "hangi model, hangi yıl, hangi ölçüte göre?" diye sorun.
:::

## Tarihin tekrar eden dersleri

Yetmiş yıllık tarihe geriye çekilip bakınca, tek tek olaylardan daha önemli olan bazı kalıplar görünür.

<AiHypeCycleDiagram />

### 1. Heves ve kış döngüsü

Yapay zeka tarihi bir dalga gibi ilerler: yeni bir yöntem şaşırtıcı sonuçlar verir, beklentiler gerçeğin önüne geçer, vaatler tutmayınca destek kesilir, yıllar sonra başka bir yöntemle yeni bir yükseliş başlar. 1960'ların arama programları, 1980'lerin uzman sistemleri ve 2010'lardan sonraki derin öğrenme bu döngünün üç tepesidir.

### 2. Öngörüler hep fazla iyimser çıktı

Simon'ın "yirmi yıl içinde her iş", Minsky'nin "bir kuşak içinde" tahminleri tutmadı. Satranç şampiyonunu yenmek 39 yıl sürdü. Bu, bugünkü tahminlerin de yanlış olduğu anlamına gelmez. Ama tarih, "X yıl içinde insan düzeyinde zeka" türünden tahminlere temkinle yaklaşmak için güçlü bir sebep verir. Bu tartışma [Yapay genel zeka (AGI)](./agi) konusunda sürüyor.

### 3. Zor sandığımız kolay, kolay sandığımız zor çıktı

Robotik araştırmacısı Hans Moravec, 1988'de yayımlanan *Mind Children* kitabında ilginç bir gözlemi dile getirdi: bilgisayarlara satranç oynamak ya da teorem kanıtlamak gibi yetişkinlerin zor bulduğu işleri yaptırmak görece kolaydır. Ama bir yaşındaki bir çocuğun algılama ve hareket becerilerini kazandırmak son derece zordur. Bu gözleme **Moravec paradoksu** denir. Shakey'in odada birkaç kutuyu itmesinin yıllar sürmesi, buna erken bir örnektir.

### 4. Etiket değişir, fikirler kalır

"Yapay zeka" adı kış dönemlerinde gözden düştüğünde araştırmacılar aynı işleri "bilgi sistemleri", "örüntü tanıma" ya da "makine öğrenmesi" gibi adlarla sürdürdü. Bugünkü sistemlerin içinde 1950'lerin arama algoritmaları, 1960'ların sinir ağları ve 1980'lerin olasılık yöntemleri hala çalışıyor.

::: tip Akılda tutun
Yapay zekanın tarihi düz bir çizgi değil, bir dalgadır. Her yükselişte bir yöntem fazla şey vaat etti, her kışta yeni yöntemlerin tohumu atıldı. Bugünkü iddiaları değerlendirirken bu döngüyü hatırlamak, hem aşırı heyecana hem de aşırı karamsarlığa karşı korur.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Turing testi, taklit oyunu | Turing test, imitation game | Makinenin yazışmada insandan ayırt edilip edilemediğini sınayan düzenek (1950) |
| Dartmouth çalıştayı | Dartmouth workshop | 1956 yazında yapılan ve yapay zekanın alan olarak doğduğu toplantı |
| algılayıcı | perceptron | Rosenblatt'ın 1958'de tanıttığı basit, öğrenebilen sinir ağı modeli |
| araç–amaç analizi | means–ends analysis | Mevcut durum ile hedef arasındaki farkı adım adım azaltma yöntemi |
| ELIZA etkisi | ELIZA effect | İnsanların basit bir programa anlama ve duygu yükleme eğilimi |
| yapay zeka kışı | AI winter | Fonların ve ilginin sert biçimde azaldığı dönem |
| birleşimsel patlama | combinatorial explosion | Olasılık sayısının problem büyüdükçe katlanarak artması |
| uzman sistem | expert system | Bir uzmanın bilgisini kurallara döken program |
| bilgi edinme darboğazı | knowledge acquisition bottleneck | Uzman bilgisini kurallara dökmenin yavaş ve pahalı olması |
| geri yayılım | backpropagation | Çok katmanlı sinir ağlarını eğitme yöntemi |
| Bayes ağı | Bayesian network | Olasılıklarla akıl yürüten graf modeli |
| evrişimli sinir ağı | convolutional neural network | Özellikle görüntülerde kullanılan sinir ağı türü |
| grafik işlemci | graphics processing unit (GPU) | Paralel hesapta çok hızlı olan, derin öğrenmede kullanılan işlemci |
| Transformer | Transformer | Dikkat yöntemine dayanan, 2017'de tanıtılan sinir ağı mimarisi |
| temel model | foundation model | Geniş veriyle eğitilip birçok göreve uyarlanabilen büyük model |
| Moravec paradoksu | Moravec's paradox | Yetişkinlere zor gelen işlerin makineye kolay, çocuklara kolay gelenlerin zor olması |

## Özet

::: tip Özet
- Yapay zekanın kökleri mantığa (Boole, 1854), programlanabilir makinelere (Babbage, Lovelace, Turing) ve yapay nöron modeline (McCulloch ve Pitts, 1943) uzanır.
- Turing, 1950'de "Makineler düşünebilir mi?" sorusunu ölçülebilir bir teste dönüştürdü.
- Alan, 1956 Dartmouth çalıştayıyla doğdu. Adı McCarthy koydu. İlk büyük başarı, teorem kanıtlayan Logic Theorist'ti.
- 1956–1973 iyimser yıllardır: GPS, Lisp, algılayıcı, DENDRAL, ELIZA, Shakey ve SHRDLU. Öngörüler fazla iyimserdi.
- Birinci kış (1974–1980) ALPAC ve Lighthill raporları, *Perceptrons* kitabı ve DARPA kesintileriyle geldi. Asıl sebepler sınırlı hesaplama gücü, birleşimsel patlama ve sağduyu bilgisinin eksikliğiydi.
- 1980'lerde uzman sistemler (MYCIN, XCON) ve Japonya'nın Beşinci Nesil projesi yeni bir yükseliş getirdi. 1986'da geri yayılım sinir ağlarını yeniden canlandırdı.
- İkinci kış 1987'de Lisp makineleri pazarının çöküşüyle başladı ve uzman sistemlerin bakım sorunlarıyla derinleşti.
- 1990'lar ve 2000'ler olasılık, istatistik ve ölçülebilir problemlerle sessiz bir ilerleme dönemiydi: Bayes ağları, Deep Blue (1997), Stanley (2005), Watson (2011).
- Derin öğrenme 2012'de AlexNet'le patladı. AlphaGo 2016'da Lee Sedol'u yendi.
- 2017'deki Transformer büyük dil modellerinin yolunu açtı. ChatGPT 30 Kasım 2022'de yayımlandı. 2024'te AB Yapay Zeka Tüzüğü yürürlüğe girdi ve yapay zeka araştırmalarına iki Nobel ödülü verildi.
:::

## Kaynaklar

- [Wikipedia: History of artificial intelligence](https://en.wikipedia.org/wiki/History_of_artificial_intelligence)
- [Wikipedia: Dartmouth workshop](https://en.wikipedia.org/wiki/Dartmouth_workshop)
- [Wikipedia: AI winter](https://en.wikipedia.org/wiki/AI_winter)
- [Wikipedia: Deep Blue versus Garry Kasparov](https://en.wikipedia.org/wiki/Deep_Blue_versus_Garry_Kasparov)
- [Google DeepMind: AlphaGo](https://deepmind.google/research/breakthroughs/alphago/)
- [NobelPrize.org: The Nobel Prize in Physics 2024](https://www.nobelprize.org/prizes/physics/2024/summary/)
