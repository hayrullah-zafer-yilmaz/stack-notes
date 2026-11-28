---
title: Dar yapay zeka (Narrow AI)
description: Dar yapay zekanın tanımı ve diğer adları, günlük hayattaki örnekleri, bir alanda insanüstü olmanın genel zeka anlamına gelmemesi, dar bir sistemi tanımlayan görev–veri–ölçüt üçlüsü, aktarım eksikliği, dağılım kayması, kısa yol öğrenme ve çekişmeli örnekler gibi sınırlar, Python'da kırılgan bir sınıflayıcı ve büyük dil modellerinin bu ayrımdaki yeri.
---

# Dar yapay zeka (Narrow AI)

**Dar yapay zeka** (**narrow AI**), tek bir işi ya da dar bir iş ailesini yapmak için tasarlanmış ya da eğitilmiş yapay zeka sistemidir. Telefonunuzun yüzünüzü tanıması, e-posta kutunuzdaki istenmeyen iletilerin ayıklanması ve bir satranç programının hamle seçmesi dar yapay zekadır. Bugün çalışan yapay zeka sistemlerinin neredeyse tamamı bu gruptadır. Bu sayfada dar yapay zekanın ne olduğunu, neden bu kadar yaygın olduğunu ve en önemlisi nerede ve neden yanıldığını göreceksiniz.

::: info Bu konuda
- Zeka düzeyleri: dar, genel ve süper yapay zeka
- Dar yapay zekanın tanımı ve diğer adları
- Günlük hayattaki örnekler
- Derinlik ve genişlik: bir işte insanüstü olmak neden genel zeka değildir?
- Dar bir sistemi tanımlayan üçlü: görev, veri, başarım ölçütü
- Sınırlar: aktarım eksikliği, dağılım kayması, kısa yol öğrenme, çekişmeli örnekler
- Python'da her girdiye cevap veren kırılgan bir sınıflayıcı ve onu daha temkinli hale getirmek
- Büyük dil modelleri dar mı, genel mi?
- Dar sistemlerin toplumsal riskleri
:::

## Zeka düzeyleri: büyük resim

Yapay zekayı "ne kadar geniş bir yelpazede iş yapabildiğine" göre sınıflandırmak için üç terim kullanılır. Bu sayfa ve sonraki üç konu bu üç terimi ele alır.

<AiIntelligenceSpectrumDiagram />

- **Dar yapay zeka** (bu sayfa): Belirli bir işte iyi olan sistemler.
- **Genel yapay zeka**: İnsan gibi çok farklı işleri öğrenip yapabilen sistem fikri. Bu fikrin felsefi yanı [Genel yapay zeka](./general-ai), bugünkü araştırma hedefi olarak tanımları ve ölçümü [Yapay genel zeka (AGI)](./agi) konusundadır.
- **Süper zeka**: İnsanı hemen her alanda büyük farkla aşacağı varsayılan zeka. Ayrıntılar: [Yapay süper zeka (ASI)](./asi).

## Dar yapay zeka nedir?

Dar yapay zekayı tanımlayan şey, sistemin **önceden belirlenmiş bir görev** için kurulmuş olmasıdır. Sistem o görevin girdisini alır, o görevin çıktısını üretir ve başarısı o görevin ölçütüyle değerlendirilir. Görevin dışına çıkmaz, çıkamaz.

Bu tür sistemler için kullanılan başka adlar da vardır:

- **Zayıf yapay zeka** (**weak AI**): Sık kullanılır, ama dikkatli olmak gerekir. Bu terimi ilk kez felsefeci John Searle 1980'de, farklı bir anlamda kullandı (aşağıdaki uyarıya bakın).
- **Yapay dar zeka** (**artificial narrow intelligence**, **ANI**): AGI ve ASI ile simetrik olsun diye kullanılan kısaltma.
- **Uygulamalı yapay zeka** (**applied AI**): Belirli bir problemi çözmek için kurulan sistemleri anlatır.

::: warning Yanlış anlama: "Zayıf yapay zeka = dar yapay zeka"
Günlük kullanımda iki terim çoğu zaman eş anlamlı geçer. Ama Searle'ün 1980'deki ayrımında **zayıf yapay zeka**, bir sistemin ne kadar geniş iş yaptığıyla değil, ne **olduğuyla** ilgiliydi: bilgisayarın zihni incelemek için yararlı bir araç, bir **benzetim** olduğu görüşü. **Güçlü yapay zeka** ise doğru programlanmış bir bilgisayarın gerçekten bir zihne sahip olacağı, yani gerçekten **anlayacağı** iddiasıydı. Bu ayrıma göre çok geniş iş yapan bir sistem bile "zayıf" olabilir. Ayrıntılar [Genel yapay zeka](./general-ai) konusundadır. Bu sayfada "dar" terimini, yalnızca yeteneklerin genişliği anlamında kullanıyoruz.
:::

## Günlük hayattaki örnekler

Bir gününüzü düşünün. Sabah telefonunuzun kilidini yüzünüzle açarsınız. Navigasyon uygulaması işe giderken trafiğe göre yol önerir. Bankanız kartınızla yapılan şüpheli bir işlemi durdurur. Akşam bir video platformu size izleyeceğiniz bir sonraki diziyi önerir. Bunların her biri ayrı bir dar yapay zeka sistemidir ve hiçbiri diğerinin işini yapamaz.

<AiNarrowSystemsDiagram />

| Sistem | Girdisi | Çıktısı | Arkasındaki yöntem |
| --- | --- | --- | --- |
| İstenmeyen e-posta filtresi | E-posta metni | Spam / normal | Makine öğrenmesi |
| Yüzle kilit açma | Kamera görüntüsü | Sahip mi, değil mi? | Derin öğrenme |
| Navigasyon | Harita, trafik verisi | Güzergah | Graf üzerinde arama ([A* araması](./a-star-search)) |
| Öneri sistemi | İzleme ve tıklama geçmişi | Önerilen içerik listesi | Makine öğrenmesi |
| Sahtecilik tespiti | Kart işlemleri | Şüpheli / normal | Makine öğrenmesi, kurallar |
| Makine çevirisi | Bir dildeki metin | Başka dildeki metin | Derin öğrenme |
| Satranç motoru | Tahtadaki konum | En iyi hamle | Arama ve değerlendirme fonksiyonu |
| Vardiya planlayıcı | Çalışanlar, kısıtlar | Çizelge | [Kısıt sağlama problemleri](./constraint-satisfaction) |

Tablonun son sütununa dikkat edin. Dar yapay zeka tek bir yönteme bağlı değildir. Navigasyon ve vardiya planlama hiç öğrenme kullanmaz. Yüz tanıma ise tamamen öğrenmeye dayanır. "Dar" sözcüğü yöntemi değil, **kapsamı** anlatır.

::: tip Akılda tutun
Dar yapay zeka, önceden belirlenmiş bir görev için kurulmuş sistemdir. Kural, arama ya da öğrenme, hangi yöntemle çalışırsa çalışsın, görevinin dışına çıkamaz.
:::

## Derinlik ve genişlik: dar ama insanüstü

Dar sistemler, kendi görevlerinde insanların çok ötesine geçebilir:

- **Deep Blue** 1997'de dünya satranç şampiyonu Garry Kasparov'u yendi.
- **AlphaGo** 2016'da Go'nun en iyi oyuncularından Lee Sedol'u 4–1 yendi.
- **AlphaFold**, proteinlerin üç boyutlu yapısını tahmin etmede o kadar başarılı oldu ki geliştiricileri Demis Hassabis ve John Jumper 2024 Nobel Kimya Ödülü'nün yarısını paylaştı.

Ama bu sistemlerin hiçbiri genel değildir. Deep Blue dama oynayamaz. AlphaGo bir fotoğraftaki kediyi tanıyamaz. AlphaFold bir cümleyi çeviremez. Google DeepMind araştırmacılarının 2023'te önerdiği "AGI seviyeleri" çerçevesi bu durumu iki eksenle anlatır: **başarım** (bir işi ne kadar iyi yaptığı, yani derinlik) ve **genellik** (kaç farklı işi yapabildiği, yani genişlik). Bu çerçeveye göre AlphaFold "insanüstü" düzeyde **dar** bir sistemdir. Çerçevenin tamamı [Yapay genel zeka (AGI)](./agi) konusunda anlatılır.

Bir benzetme: Dünyanın en iyi yüz metre koşucusu, aynı zamanda iyi bir yüzücü, satranççı ya da aşçı olmak zorunda değildir. Bir alandaki zirve performans, başka alanlardaki yetenek hakkında hiçbir şey söylemez.

::: warning Yanlış anlama: "Bu kadar iyi oynuyorsa her şeyi yapabilir"
Bir sistemin tek bir işte insanı geçmesi, onun "genel olarak zeki" olduğunu göstermez. Haberlerde "yapay zeka doktorları geçti" gibi başlıklar gördüğünüzde şunu sorun: hangi görevde, hangi veri kümesinde, hangi koşullarda? Çoğu zaman cevap, çok dar tanımlanmış bir görev olur: örneğin belirli bir tür röntgende belirli bir bulguyu tespit etmek.
:::

## Dar bir sistemi tanımlayan üçlü

Dar bir yapay zeka sistemi kurmak, üç şeyi kesin olarak belirlemekle başlar:

1. **Görev:** Girdi nedir, çıktı nedir? "Bir e-posta metni alıp spam olup olmadığını söyle."
2. **Veri ya da bilgi:** Sistem bu görevi nasıl öğrenecek ya da hangi bilgiyle yapacak? "Etiketlenmiş 100.000 e-posta" ya da "uzmanların yazdığı 300 kural."
3. **Başarım ölçütü:** Başarıyı nasıl ölçeceğiz? "Gerçek spamların yüzde kaçını yakaladı, normal e-postaların yüzde kaçını yanlışlıkla spam saydı?"

Bu üçlü, sistemin dünyasını çizer. Sistem bu çizginin içinde çok iyi olabilir, ama çizginin dışında ne olduğunu bilmez. Bu düşünce biçimi, ajanlar için kullanılan PEAS çerçevesine (başarım ölçütü, ortam, eyleyiciler, algılayıcılar) çok benzer. O çerçeve [Ajanlarda rasyonellik](./agent-rationality) konusunda anlatılır.

Dar sistemlerin bu kadar yaygın olmasının sebebi de bu üçlüdür. Görev açıksa, veri toplanabiliyorsa ve başarı ölçülebiliyorsa sistem kurulabilir, sınanabilir ve iyileştirilebilir. "Her şeyi yapan" bir sistem için bu üçlüyü yazmak ise çok daha zordur.

## Dar sistemler nerede yanılır?

Dar yapay zekanın gücü ile zayıflığı aynı yerden gelir: sistem, kendisine tanımlanan dünyayı çok iyi bilir, onun dışını hiç bilmez. Bu bölümde bu zayıflığın dört biçimini göreceksiniz.

### 1. Aktarım eksikliği

İnsanlar bir işte öğrendiklerini başka bir işe taşır. Bisiklet sürmeyi bilen biri motosiklete daha kolay alışır. Dar sistemler ise genellikle bunu yapamaz. Kedi ile köpeği ayırmayı öğrenmiş bir görüntü modeli, at ile eşeği ayırmak için yeniden eğitilmelidir. Bir göreve ait bilginin başka bir göreve taşınmasına **aktarım öğrenme** (**transfer learning**) denir. Bu konuda önemli ilerlemeler oldu: önceden eğitilmiş bir model, yeni bir göreve sıfırdan eğitilen modelden çok daha az veriyle uyarlanabiliyor. Ama yine de bu uyarlamayı bir insanın planlayıp yapması gerekir. Sistem kendiliğinden yeni bir işe geçmez.

### 2. Dağılım kayması

Bir model, eğitim verisine benzeyen girdilerde iyi çalışır. Gerçek dünyada ise eğitim verisinde hiç bulunmayan türden girdiler de gelir: başka bir marka cihazla çekilmiş bir röntgen, gece çekilmiş bir fotoğraf, yeni çıkmış bir argo sözcük. Gerçek dünyadaki girdilerin eğitim verisinden farklılaşmasına **dağılım kayması** (**distribution shift**) denir.

<AiDistributionShiftDiagram />

Sorunun en sinsi yanı şudur: model bu girdiler için de **bir cevap üretir**. Çoğu model "bunu bilmiyorum" demek üzere tasarlanmamıştır. Bunu küçük bir örnekle görelim.

Aşağıdaki program, meyveleri iki ölçüme göre sınıflandırır: ağırlık (gram) ve kabuk pürüzü (0–10 arası). Eğitim verisinde üç elma ve üç portakal vardır. Program yeni bir meyveyi, ona en yakın eğitim örneğinin etiketiyle etiketler. Bu yönteme **en yakın komşu** (**nearest neighbor**) sınıflandırması denir. İki nokta arasındaki uzaklığı Python'un `math.dist` fonksiyonu hesaplar.

```python
import math

egitim_verisi = [
    ((150, 2), "elma"), ((170, 1), "elma"), ((130, 3), "elma"),
    ((190, 8), "portakal"), ((210, 9), "portakal"), ((180, 7), "portakal"),
]

def sinifla(meyve):
    # meyveye en yakın eğitim örneğini bul, onun etiketini döndür
    en_yakin = min(egitim_verisi, key=lambda ornek: math.dist(ornek[0], meyve))
    return en_yakin[1]

print(sinifla((160, 2)))    # → elma
print(sinifla((200, 8)))    # → portakal
print(sinifla((7000, 0)))   # → portakal
print(sinifla((5, 1)))      # → elma
```

İlk iki sonuç doğrudur: 160 gramlık pürüzsüz bir meyve elmaya, 200 gramlık pürüzlü bir meyve portakala benzer. Ama üçüncü satıra bakın: 7 kilogramlık, tamamen pürüzsüz bir nesne (bir bowling topu düşünün) "portakal" olarak sınıflandırıldı. Dördüncü satırdaki 5 gramlık nesne (bir şeker) de "elma" oldu. Program hiçbir tereddüt göstermedi. Çünkü onun dünyasında yalnızca iki tür nesne vardır: elma ve portakal. Ona ne verirseniz verin, bu ikisinden birini söyleyecektir.

Basit bir önlem, girdinin eğitim verisine **ne kadar uzak** olduğuna bakmaktır. En yakın örnek bile çok uzaktaysa, sistem cevap vermek yerine bunu söyleyebilir. Aşağıdaki kod, önceki örnekteki `math` modülünü ve `egitim_verisi` listesini kullanmaya devam eder:

```python
def temkinli_sinifla(meyve, en_fazla_uzaklik=50):
    en_yakin = min(egitim_verisi, key=lambda ornek: math.dist(ornek[0], meyve))
    if math.dist(en_yakin[0], meyve) > en_fazla_uzaklik:   # eğitim verisinden çok uzak mı?
        return "tanımadığım bir girdi"
    return en_yakin[1]

print(temkinli_sinifla((160, 2)))    # → elma
print(temkinli_sinifla((7000, 0)))   # → tanımadığım bir girdi
print(temkinli_sinifla((5, 1)))      # → tanımadığım bir girdi
print(temkinli_sinifla((175, 5)))    # → portakal
```

Bu sürüm, eğitim verisinden 50 birimden daha uzak girdileri reddediyor. Bowling topu ve şeker artık "tanımadığım bir girdi" olarak işaretleniyor. Bu önlem işe yarar, çünkü modele kendi bilgisinin **sınırını** fark etmenin basit bir yolunu verir.

Ama son satır, önlemin sınırını da gösterir. 175 gramlık, orta pürüzlü bir meyve eğitim verisine yakın olduğu için reddedilmedi ve "portakal" dendi. Oysa bu meyve, en yakın elmaya (170, 1) da en yakın portakala (180, 7) da neredeyse eşit uzaklıktadır. Program kararsız kalınması gereken bir yerde kesin bir cevap verdi. Gerçek sistemlerde bu sorunu çözmek için, modelin ne kadar **emin** olduğunu da ölçen daha gelişmiş yöntemler kullanılır. Bu yöntemler bile her durumu yakalayamaz.

::: tip Akılda tutun
Dar bir model, eğitim verisinin dışındaki girdilere de cevap üretir ve çoğu zaman "bilmiyorum" demez. Bir modelin ne zaman kendi alanının dışına çıktığını fark etmek, ayrıca tasarlanması gereken bir yetenektir.
:::

### 3. Kısa yol öğrenme

Bir model, eğitim verisinde doğru cevapla birlikte görünen **yanlış bir ipucunu** öğrenebilir. Buna **kısa yol öğrenme** (**shortcut learning**) denir.

Bilinen bir örnek, 2016'da açıklanabilirlik yöntemi LIME'ı tanıtan makaleden gelir. Marco Tulio Ribeiro ve arkadaşları, kurt ile husky köpeklerini ayırt eden bir sınıflayıcıyı bilerek kusurlu bir veriyle eğitti: eğitim verisindeki bütün kurt fotoğraflarında arka planda kar vardı, husky fotoğraflarında yoktu. Sınıflayıcı başarılı görünüyordu. Ama LIME ile hangi piksellere baktığı incelendiğinde, hayvana değil, **kara** baktığı ortaya çıktı. Sınıflayıcı aslında bir "kar dedektörü" olmuştu. Karlı bir bahçedeki husky, onun gözünde bir kurttu.

Bu örnek bilerek kurulmuş bir deneydi. Ama aynı şey, kimse fark etmeden gerçek sistemlerde de olabilir: bir hastalık modeli, hastalığın kendisi yerine belirli bir hastanenin cihazının görüntüye bıraktığı işareti öğrenebilir. Modelin neye baktığını incelemek [Açıklanabilir yapay zeka](./explainable-ai) konusunda anlatılır.

::: warning Yanlış anlama: "Test başarısı yüksekse model doğru şeyi öğrenmiştir"
Test verisi eğitim verisiyle aynı yerden ve aynı yöntemle toplandıysa, ikisi aynı yanlış ipucunu taşıyabilir. Kar sorununda test fotoğraflarındaki kurtlar da karlıysa, model testten de yüksek not alır. Bir modelin gerçekten istediğiniz şeyi öğrendiğinden emin olmak için onu farklı kaynaklardan gelen verilerle sınamak ve kararlarının dayanağını incelemek gerekir.
:::

### 4. Çekişmeli örnekler

2013'te Christian Szegedy ve arkadaşları, derin sinir ağlarının şaşırtıcı bir özelliğini gösterdi: doğru sınıflandırılan bir görüntüye, insan gözünün fark edemeyeceği kadar küçük ve özenle hesaplanmış bir değişiklik eklendiğinde, ağ görüntüyü tamamen farklı bir şey olarak sınıflandırabiliyordu. Bu tür girdilere **çekişmeli örnek** (**adversarial example**) denir. Ian Goodfellow ve arkadaşlarının 2014 tarihli makalesindeki ünlü örnekte, bir panda fotoğrafı fark edilmeyecek bir gürültü eklenince yüksek güvenle "jibon" (bir maymun türü) olarak sınıflandırıldı.

::: danger Çekişmeli saldırılar bir güvenlik sorunudur
Çekişmeli örnekler yalnızca bir merak konusu değildir. Kötü niyetli biri, bir trafik işaretine yapıştırılan birkaç etiketle, bir sesli komuta eklenen duyulmayacak bir gürültüyle ya da bir dosyadaki küçük değişikliklerle dar bir modeli yanıltmayı deneyebilir. Güvenlik açısından kritik sistemlerde (otonom araçlar, yüz tanıma, zararlı yazılım tespiti) modelin bu tür girdilere karşı sınanması ve tek başına son karar verici yapılmaması gerekir.
:::

## Büyük dil modelleri dar mı, genel mi?

Büyük dil modelleri bu ayrımı bulanıklaştırır. Bir yandan tek bir görev için eğitilirler: bir metnin devamını tahmin etmek. Öte yandan bu tek görev, onlara çeviri yapmak, metin özetlemek, kod yazmak, soru cevaplamak ve daha birçok iş yapma yeteneği kazandırır. Hiçbiri için ayrıca eğitilmeleri gerekmez.

Bu yüzden araştırmacılar onları farklı biçimlerde sınıflandırır:

- 2023'te "AGI seviyeleri" çerçevesini öneren Google DeepMind araştırmacıları, ChatGPT ve benzeri modelleri **genel** sütunun en alt seviyesine, "gelişmekte olan AGI" (**Emerging AGI**) düzeyine koydu. Gerekçeleri, bu modellerin çok geniş bir iş yelpazesinde vasıfsız bir insan düzeyinde ya da biraz üstünde iş yapabilmesiydi.
- Başka araştırmacılar ise bu modellerin hala belirli bir veri türüne bağlı olduğunu, güvenilirliklerinin görevden göreve çok değiştiğini ve fiziksel dünyada eylemde bulunamadıklarını vurgulayarak "çok geniş ama yine de dar" demeyi tercih eder.

Bu tartışma henüz kapanmadı. Onu takip edebilmek için iki şeyi ayırmak yeterlidir: bir sistemin **kaç farklı iş** yapabildiği (genişlik) ve bu işleri **ne kadar güvenilir** yaptığı (derinlik ve tutarlılık). Ayrıntılar [Yapay genel zeka (AGI)](./agi) konusundadır.

## Dar sistemlerin toplumsal riskleri

Dar yapay zeka sistemleri "yalnızca bir işi" yapsa da, o iş insanların hayatını doğrudan etkileyebilir: kimin işe alınacağı, kime kredi verileceği, hangi hastanın önce muayene edileceği. Sistem eğitim verisindeki eşitsizlikleri öğrenirse, bu eşitsizlikleri otomatik ve büyük ölçekte yeniden üretir.

::: danger Öğrenilmiş önyargı
2018'de Reuters, Amazon'un denediği bir özgeçmiş değerlendirme aracının bırakıldığını bildirdi. Araç, şirketin önceki on yılda aldığı ve çoğu erkeklerden gelen başvurularla eğitilmişti ve kadın adayları dezavantajlı duruma düşüren örüntüler öğrenmişti. Model "dar" bir işi yapıyordu, ama o iş insanların iş bulma şansını etkiliyordu. Bu tür **önyargı** (**bias**) sorunları ve azaltma yolları [Yapay zeka etiği](./ethics) ve [Sorumlu yapay zeka](./responsible-ai) konularında ele alınır.
:::

İkinci bir risk, insanların dar sistemlere gereğinden fazla güvenmesidir. Bir sistem çoğu zaman doğru cevap verdiğinde, insanlar onun yanıldığı nadir durumları da sorgulamadan kabul etmeye başlar. Buna **otomasyon önyargısı** (**automation bias**) denir. Bir sistemin yüzde 99 doğru olması, kalan yüzde 1'lik hatanın kimi etkilediği sorusunu ortadan kaldırmaz.

::: tip Akılda tutun
Dar bir sistemin görevi dar olabilir, ama etkisi geniştir. Bir modelin "ne kadar zeki" olduğundan önce, hangi kararı etkilediğini ve yanıldığında kimin zarar göreceğini sorun.
:::

## Neden bugünkü yapay zekanın neredeyse tamamı dar?

Bu sorunun cevabı teknik olduğu kadar pratiktir:

1. **Ölçülebilirlik.** Dar bir görevde başarıyı ölçmek kolaydır. Ölçebildiğiniz şeyi iyileştirebilirsiniz.
2. **Veri.** Belirli bir görev için veri toplamak ve etiketlemek, "her şey" için veri toplamaktan çok daha kolaydır.
3. **Güvenlik ve sorumluluk.** Dar bir sistemin ne zaman yanılabileceğini sınamak, sınırlarını belirlemek ve sorumluluk zincirini kurmak daha kolaydır. Düzenleyiciler de sistemleri kullanım amaçlarına göre değerlendirir ([Yapay zeka yönetişimi](./governance)).
4. **Ekonomi.** Şirketler belirli bir problemi çözen ürünler için para öder: daha az sahte işlem, daha doğru teslimat süresi, daha az istenmeyen e-posta.

Genel bir zekanın mümkün olup olmadığı ve nasıl tanımlanacağı ise ayrı ve çok daha tartışmalı bir sorudur. Sonraki iki konu bu soruyu önce felsefi ([Genel yapay zeka](./general-ai)), sonra güncel araştırma açısından ([Yapay genel zeka (AGI)](./agi)) ele alır.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| dar yapay zeka | narrow AI, artificial narrow intelligence (ANI) | Önceden belirlenmiş bir görev için kurulmuş sistem |
| zayıf yapay zeka | weak AI | Gündelik kullanımda dar yapay zeka; Searle'e göre zihnin benzetimi olan sistem |
| güçlü yapay zeka | strong AI | Searle'e göre gerçekten zihne sahip olan, anlayan sistem iddiası |
| başarım | performance | Bir görevin ne kadar iyi yapıldığı (derinlik) |
| genellik | generality | Kaç farklı görevin yapılabildiği (genişlik) |
| aktarım öğrenme | transfer learning | Bir görevde öğrenileni başka bir göreve taşımak |
| dağılım kayması | distribution shift | Gerçek girdilerin eğitim verisinden farklılaşması |
| en yakın komşu | nearest neighbor | Yeni girdiyi en yakın eğitim örneğinin etiketiyle etiketleme yöntemi |
| kısa yol öğrenme | shortcut learning | Modelin doğru cevapla birlikte görünen yanlış bir ipucunu öğrenmesi |
| çekişmeli örnek | adversarial example | Modeli yanıltmak için özenle değiştirilmiş girdi |
| önyargı | bias | Modelin belirli gruplara karşı sistematik olarak haksız sonuç üretmesi |
| otomasyon önyargısı | automation bias | İnsanların otomatik sistemlerin kararlarına gereğinden fazla güvenmesi |

## Özet

::: tip Özet
- Dar yapay zeka, önceden belirlenmiş bir görev için kurulmuş sistemdir. Bugünkü yapay zeka sistemlerinin neredeyse tamamı bu gruptadır.
- "Zayıf yapay zeka" sık kullanılan bir eş anlamlıdır, ama Searle'ün 1980'deki ayrımında başka bir anlam taşır: genişliği değil, gerçek bir zihin olup olmadığını anlatır.
- Dar sistemler kural, arama ya da öğrenme ile çalışabilir. "Dar" sözcüğü yöntemi değil, kapsamı anlatır.
- Bir görevde insanüstü olmak (Deep Blue, AlphaGo, AlphaFold) genel zeka demek değildir: derinlik ile genişlik ayrı eksenlerdir.
- Dar bir sistem görev, veri ve başarım ölçütü üçlüsüyle tanımlanır. Bu yüzden kurulması, sınanması ve iyileştirilmesi kolaydır.
- Dar sistemler dört biçimde yanılır: başka göreve aktarım yapamaz, dağılım kaymasında bile cevap üretir, kısa yol ipuçlarını öğrenebilir ve çekişmeli örneklerle yanıltılabilir.
- Büyük dil modelleri ayrımı bulanıklaştırır. Bazı araştırmacılar onları genel zekanın en alt seviyesine, bazıları "çok geniş ama dar" sistemlere koyar.
- Dar bir sistemin görevi dar olsa da toplumsal etkisi geniş olabilir: öğrenilmiş önyargı ve otomasyon önyargısı iki temel risktir.
:::

## Kaynaklar

- [Wikipedia: Weak artificial intelligence](https://en.wikipedia.org/wiki/Weak_artificial_intelligence)
- [Morris ve ark.: Levels of AGI for Operationalizing Progress on the Path to AGI (arXiv, 2023)](https://arxiv.org/abs/2311.02462)
- [Ribeiro, Singh ve Guestrin: "Why Should I Trust You?": Explaining the Predictions of Any Classifier (arXiv, 2016)](https://arxiv.org/abs/1602.04938)
- [Szegedy ve ark.: Intriguing properties of neural networks (arXiv, 2013)](https://arxiv.org/abs/1312.6199)
- [Goodfellow, Shlens ve Szegedy: Explaining and Harnessing Adversarial Examples (arXiv, 2014)](https://arxiv.org/abs/1412.6572)
- [Python belgeleri: math.dist](https://docs.python.org/3/library/math.html#math.dist)
