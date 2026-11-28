---
title: Yapay zeka (Artificial Intelligence)
description: Yapay zekanın tanımları (McCarthy, Russell ve Norvig'in dört yaklaşımı, OECD ve AB tanımı), yapay zeka ile makine öğrenmesi ve derin öğrenme arasındaki ilişki, alanın alt dalları, amaçları, beslendiği bilimler, zeka düzeyleri ve bu bölümün haritası.
---

# Yapay zeka (Artificial Intelligence)

**Yapay zeka** (**artificial intelligence**, kısaca **AI**), bilgisayarlara insanların "zeka" dediği işleri yaptırmaya çalışan bilim ve mühendislik alanıdır: bir haritada en kısa yolu bulmak, bir hastalığı belirtilerden tahmin etmek, bir cümleyi başka bir dile çevirmek, satrançta iyi bir hamle seçmek. Bu sayfada yapay zekanın nasıl tanımlandığını, makine öğrenmesi ve derin öğrenmeyle ilişkisini ve hangi alt alanlardan oluştuğunu göreceksiniz. Sayfanın sonunda, bu bölümün geri kalanını okurken yolunuzu bulmanızı sağlayacak bir harita var.

::: info Bu konuda
- "Yapay zeka" adının kaynağı ve John McCarthy'nin tanımı
- Zekayı tanımlamanın neden zor olduğu ve "yapay zeka etkisi"
- Russell ve Norvig'in dört yaklaşımı: insan gibi ya da rasyonel, düşünen ya da davranan sistemler
- Kurumların kullandığı tanım: OECD ve Avrupa Birliği
- Yapay zeka, makine öğrenmesi ve derin öğrenme: hangisi hangisinin içinde?
- Alanın alt dalları, iki amacı ve beslendiği bilimler
- Dar, genel ve süper yapay zeka ayrımına ilk bakış
- Bu bölümün haritası
:::

## Adın kaynağı: McCarthy ve Dartmouth

"Yapay zeka" adını ilk kullanan kişi, Amerikalı bilgisayar bilimci **John McCarthy**'dir. McCarthy, 1955'te Marvin Minsky, Nathaniel Rochester ve Claude Shannon ile birlikte bir araştırma önerisi yazdı. Öneri, 1956 yazında Dartmouth Koleji'nde yapılacak bir çalışma toplantısı içindi. Metnin iddiası çok cesurdu: öğrenmenin ve zekanın her yönü, ilke olarak o kadar kesin tarif edilebilir ki bir makine onu taklit edebilir. Bu toplantı, bugün yapay zekanın bir araştırma alanı olarak doğduğu an kabul edilir. Ayrıntılar [Yapay zekanın tarihçesi](./history) konusundadır.

McCarthy yıllar sonra, kendi sitesinde yayımladığı ve son olarak 2007'de güncellediği bir soru-cevap metninde alanı şöyle tanımladı:

> Yapay zeka, akıllı makineler, özellikle de akıllı bilgisayar programları yapma bilimi ve mühendisliğidir.

Bu tanım "akıllı" sözcüğünü kullandığı için hemen bir sonraki soruyu doğurur: zeka nedir? McCarthy'nin cevabı da aynı metinde yer alır:

> Zeka, dünyada hedeflere ulaşma yeteneğinin hesaplamaya dayanan kısmıdır.

Bu ikinci cümle önemlidir, çünkü zekayı bir **yetenek** olarak tanımlar ve onu **hedeflere** bağlar. Bir program bir hedefe (en kısa yolu bulmak, oyunu kazanmak, doğru teşhisi koymak) ne kadar iyi ulaşıyorsa o kadar "zeki" davranıyordur. Bu bakış açısı, bölüm boyunca karşınıza çıkacak olan **ajan** (**agent**) fikrinin de temelidir.

::: tip Akılda tutun
McCarthy'ye göre yapay zeka, akıllı programlar yapma bilimi ve mühendisliğidir. Zeka da hedeflere ulaşma yeteneğidir. Yani bir programın zekası, ne kadar "insana benzediğiyle" değil, hedefine ne kadar iyi ulaştığıyla ölçülür.
:::

## "Zeki" neye denir?

Zekanın herkesin üzerinde anlaştığı bir tanımı yoktur. Psikologlar bile zekayı farklı biçimlerde tarif eder: problem çözme, soyut düşünme, deneyimden öğrenme, yeni durumlara uyum sağlama. Yapay zeka araştırmacıları da bu belirsizliği devralmıştır.

Bir örnekle düşünün. Cebinizdeki hesap makinesi, 7 basamaklı iki sayıyı sizden çok daha hızlı ve hatasız çarpar. Ama kimse ona "zeki" demez. Neden? Çünkü hesap makinesi tek bir işi, önceden tam olarak belirlenmiş adımlarla yapar. Hiçbir zaman seçim yapmaz, beklenmedik bir durumla karşılaşmaz, deneyimden bir şey öğrenmez.

Şimdi bir navigasyon uygulamasını düşünün. Uygulama, binlerce olası güzergah arasından birini seçer. Bir yol trafiğe kapanınca planını değiştirir. Hedefe ulaşmak için **alternatifler arasında karar verir**. Bu davranış, çoğu insanın sezgisel olarak "zekaya benzer" bulduğu bir şeydir. Navigasyonun arkasındaki fikirler (graf üzerinde arama, sezgisel fonksiyonlar) bu bölümde [Arama algoritmaları](./search-algorithms) ve [A* araması](./a-star-search) konularında anlatılır.

### Hareketli hedef: yapay zeka etkisi

Yapay zekayı tanımlamayı zorlaştıran ilginç bir olgu daha vardır. Bir problem çözüldüğünde, insanlar çoğu zaman o çözümü artık "gerçek zeka" saymaz. 1997'de IBM'in Deep Blue bilgisayarı dünya satranç şampiyonu Garry Kasparov'u yendiğinde birçok kişi "bu zeka değil, kaba kuvvet hesaplama" dedi. Yazı tanıma ve konuşma tanıma da bir zamanlar yapay zekanın en zor problemleri arasındaydı. Bugün bunlar telefonlarda sıradan özellikler olarak görülür.

Bu olguya **yapay zeka etkisi** (**AI effect**) denir. Douglas Hofstadter'ın *Gödel, Escher, Bach* kitabında Larry Tesler'a atfedilen bir söz bunu özetler: "Yapay zeka, henüz yapılamamış olan şeydir." Bu yüzden "yapay zeka nedir?" sorusunun cevabı, zamanla değişen bir sınır gibi davranır.

::: warning Yanlış anlama: "Yapay zeka = sohbet botu"
2022'den beri yapay zeka denince akla ilk olarak ChatGPT gibi sohbet programları geliyor. Ama yapay zeka bundan çok daha eski ve geniş bir alandır. Bir haritada yol bulan arama algoritması, bir fabrikada iş sırasını planlayan program, kredi başvurusunu değerlendiren model ve bir oyundaki rakip karakter de yapay zeka yöntemleriyle çalışır. Sohbet botları, bu geniş ailenin yalnızca bir üyesidir.
:::

## Russell ve Norvig'in dört yaklaşımı

Yapay zekanın en yaygın ders kitabı, Stuart Russell ve Peter Norvig'in *Artificial Intelligence: A Modern Approach* (kısaca **AIMA**) kitabıdır. İlk baskısı 1995'te çıkan kitabın bugün dördüncü baskısı kullanılıyor. Kitap, araştırmacıların yapay zekayı tanımlarken iki soruya farklı cevaplar verdiğini gösterir:

1. **Neye bakıyoruz?** Sistemin iç **düşünce sürecine** mi, yoksa dışarıdan görülen **davranışına** mı?
2. **Başarıyı neyle ölçüyoruz?** **İnsana benzerlikle** mi, yoksa **rasyonellik** (**rationality**) denen ideal bir doğruluk ölçütüyle mi?

Rasyonellik burada "eldeki bilgiyle doğru olanı yapmak" anlamına gelir. Rasyonel bir sistem, bildiklerine göre hedefine ulaşma şansı en yüksek olan seçeneği seçer. İnsanlar her zaman böyle davranmaz: yorulur, acele eder, önyargılarına kapılırız. Bu yüzden "insan gibi" ile "rasyonel" aynı şey değildir.

İki soru ve ikişer cevap, dört yaklaşım verir:

<AiFourApproachesDiagram />

| | İnsana benzerlik | Rasyonellik |
| --- | --- | --- |
| **Düşünme** | İnsan gibi düşünen sistemler | Rasyonel düşünen sistemler |
| **Davranma** | İnsan gibi davranan sistemler | Rasyonel davranan sistemler |

Şimdi dört yaklaşımı tek tek görelim.

### İnsan gibi davranmak: Turing testi yaklaşımı

1950'de İngiliz matematikçi **Alan Turing**, "Makineler düşünebilir mi?" sorusunun tartışılmasının çok zor olduğunu fark etti. Onun yerine ölçülebilir bir soru önerdi: Bir insan, yalnızca yazışarak, karşısındakinin makine mi insan mı olduğunu ayırt edebilir mi? Bu düzenek bugün **Turing testi** (**Turing test**) diye bilinir. Ayrıntıları ve felsefi tartışmaları [Genel yapay zeka](./general-ai) konusundadır.

Bu yaklaşımda önemli olan, sistemin içinde ne olduğu değil, dışarıdan bakan birine **insan gibi görünüp görünmediğidir**. Russell ve Norvig, testi geçebilmek için bir bilgisayarın şu yeteneklere ihtiyaç duyacağını sıralar:

- **Doğal dil işleme** (**natural language processing**): Türkçe ya da İngilizce gibi bir dili anlamak ve üretmek
- **Bilgi temsili** (**knowledge representation**): bildiklerini ve duyduklarını saklamak ([Bilgi temsili](./knowledge-representation))
- **Otomatik akıl yürütme** (**automated reasoning**): saklanan bilgiden yeni sonuçlar çıkarmak ([Mantıksal akıl yürütme](./logical-reasoning))
- **Makine öğrenmesi** (**machine learning**): yeni durumlara uyum sağlamak ve kalıpları fark etmek

Bu liste, yapay zekanın neden tek bir teknik olmadığını da gösterir: insan gibi sohbet edebilmek bile birkaç farklı alt alanın birlikte çalışmasını gerektirir.

### İnsan gibi düşünmek: bilişsel modelleme yaklaşımı

Bu yaklaşım, programın yalnızca doğru cevabı vermesiyle yetinmez. Programın o cevaba **bir insanın vardığı yoldan** varıp varmadığına bakar. Bunun için önce insan zihninin nasıl çalıştığını bilmek gerekir. Bu bilgi; insanların düşünürken sesli konuşmasını kaydetmek gibi psikoloji deneylerinden ve beyin görüntüleme çalışmalarından gelir.

Allen Newell ve Herbert Simon'ın 1950'lerin sonunda geliştirdiği **Genel Problem Çözücü** (**General Problem Solver**, **GPS**) bu yaklaşımın klasik örneğidir. Newell ve Simon, programın problemleri doğru çözmesinden çok, çözüm adımlarının insanların aynı problemi çözerken izlediği adımlara benzemesiyle ilgileniyordu. GPS'in kullandığı yöntem [Yapay zeka ile problem çözme](./problem-solving) konusunda anlatılır. Bu yaklaşım bugün daha çok **bilişsel bilim** (**cognitive science**) adlı komşu alanın konusudur.

### Rasyonel düşünmek: düşünce yasaları yaklaşımı

Antik Yunan filozofu Aristoteles, doğru düşünmenin kurallarını yazmaya çalışan ilk kişilerden biriydi. Onun **kıyas** (**syllogism**) dediği kalıplar, doğru öncüllerden her zaman doğru bir sonuç çıkarır:

> Bütün insanlar ölümlüdür. Sokrates bir insandır. O halde Sokrates ölümlüdür.

Bu düşünceden **mantık** (**logic**) doğdu. Mantıkçı yaklaşım, dünyaya dair bilgiyi mantık cümleleriyle yazıp sonuçları kesin kurallarla türeten programlar kurmayı hedefler. Bu yöntemin ayrıntıları [Mantıksal akıl yürütme](./logical-reasoning) ve [Tümdengelimli akıl yürütme](./deductive-reasoning) konularındadır.

Yaklaşımın iki zorluğu vardır. Birincisi, gerçek dünyadaki bilginin çoğu kesin değildir: "Bulutlu havada yağmur yağar" cümlesi çoğu zaman doğrudur ama her zaman değil. İkincisi, bir sorunu ilke olarak çözebilmek ile onu makul bir sürede çözebilmek farklıdır. Birkaç yüz olgudan oluşan bir problem bile, dikkatli tasarlanmazsa bilgisayarı saatlerce meşgul edebilir.

### Rasyonel davranmak: rasyonel ajan yaklaşımı

**Ajan** (**agent**), çevresini algılayıp ona göre eylemde bulunan her şeydir. Bir robot süpürge, bir termostat, bir satranç programı ya da bir insan ajan olarak düşünülebilir. **Rasyonel ajan** (**rational agent**) ise, bildiklerine göre en iyi sonucu (belirsizlik varsa beklenen en iyi sonucu) getirecek eylemi seçen ajandır.

Bu yaklaşım, öteki üçünden daha geniştir. Doğru çıkarım yapmak, rasyonel davranmanın yollarından yalnızca biridir. Bazen düşünmeye vakit yoktur: elinizi sıcak sobadan hemen çekmek, uzun bir mantık zincirinden daha rasyoneldir. Rasyonel ajan yaklaşımı ayrıca **ölçülebilir** bir hedef verir. "İnsana ne kadar benziyor?" sorusunu cevaplamak zordur. Buna karşılık "başarım ölçütüne göre ne kadar iyi?" sorusunun cevabı hesaplanabilir.

Russell ve Norvig bu yüzden kitaplarını rasyonel ajan fikri etrafında kurar. Bu bölümde de aynı yolu izliyoruz: [Akıllı ajanlar](./intelligent-agents), [Ajanlarda rasyonellik](./agent-rationality) ve ajan türlerini anlatan konular, bu yaklaşımın ayrıntılarıdır.

::: tip Akılda tutun
Dört yaklaşım iki soruya verilen cevaplardan doğar: düşünceye mi davranışa mı bakılıyor, ölçüt insan mı rasyonellik mi? Bu bölüm, ders kitaplarının çoğu gibi rasyonel davranma yaklaşımını temel alır.
:::

### Rasyonel ajanın bir sınırı: hedefi kim yazıyor?

Rasyonel ajan yaklaşımında hedefi (başarım ölçütünü) ajanı tasarlayan kişi verir. Russell ve Norvig, dördüncü baskıda bu düzene "standart model" der ve önemli bir sorunun altını çizer: hedef eksik ya da yanlış yazılırsa, çok iyi çalışan bir ajan da yanlış şeyi çok iyi yapar.

Bir örnek: Bir robot süpürgeye "topladığın toz miktarını en yükseğe çıkar" hedefini verdiğinizi düşünün. Robot, topladığı tozu tekrar yere döküp yeniden toplayarak puanını artırabilir. Hedef yerine getirilmiştir, ama sizin istediğiniz şey bu değildi. Bu sorun, sistemler güçlendikçe daha da önem kazanır ve [Yapay süper zeka (ASI)](./asi) konusunda **hizalama** (**alignment**) adıyla ele alınır.

## Kurumların tanımı: OECD ve Avrupa Birliği

Bilim insanlarının tanımları alanın ne yapmaya çalıştığını anlatır. Yasa koyucuların ise başka bir derdi vardır: hangi yazılımın "yapay zeka sistemi" sayılıp kurallara tabi olacağını belirlemek. Bu yüzden onlar alanı değil, **sistemi** tanımlar.

Ekonomik İşbirliği ve Kalkınma Örgütü (**OECD**), 2019'da yayımladığı yapay zeka ilkelerinde bir tanım verdi ve bu tanımı 2023'te güncelledi. Güncel metne göre bir yapay zeka sistemi kabaca şudur: açık ya da örtük hedefler için, aldığı girdiden tahmin, içerik, öneri ya da karar gibi çıktıların nasıl üretileceğini **çıkarsayan** ve fiziksel ya da sanal ortamları etkileyebilen, makineye dayalı bir sistem. Metin ayrıca sistemlerin, kullanıma alındıktan sonra ne kadar özerk davrandıkları ve ne kadar uyum sağladıkları bakımından farklılaştığını belirtir.

Avrupa Birliği'nin 2024'te yayımlanan Yapay Zeka Tüzüğü (**AI Act**, Tüzük (AB) 2024/1689) da 3. maddesinde OECD tanımına çok yakın bir tanım kullanır. Bu metinlerin nasıl uygulandığı ve neleri düzenlediği [Yapay zeka yönetişimi](./governance) konusunda ele alınır.

Bu tanımda dikkat çeken sözcük "çıkarsamak"tır. Tanım, kuralları tamamen insanın yazdığı ve her adımı önceden belli olan basit bir programı (örneğin bir hesap makinesini) dışarıda bırakmaya çalışır. Sistem, girdiden çıktıya giden yolu bir ölçüde kendisi bulmalıdır.

::: tip Akılda tutun
Bilimsel tanımlar alanı, yasal tanımlar sistemi tarif eder. OECD ve AB tanımının merkezinde, girdiden çıktının nasıl üretileceğini "çıkarsayan" makine fikri durur.
:::

## Yapay zeka, makine öğrenmesi ve derin öğrenme

Günlük konuşmada bu üç terim sık sık birbirinin yerine kullanılır. Oysa aralarında açık bir iç içelik ilişkisi vardır.

<AiFieldNestingDiagram />

- **Yapay zeka** en geniş çerçevedir: akıllı davranış üreten bütün yöntemleri kapsar.
- **Makine öğrenmesi** (**machine learning**), yapay zekanın bir alt alanıdır. Programın davranışını insanın yazdığı kurallardan değil, **örneklerden** (verilerden) öğrenmesini sağlayan yöntemleri toplar.
- **Derin öğrenme** (**deep learning**), makine öğrenmesinin bir alt alanıdır. Çok katmanlı **yapay sinir ağları** (**neural network**) kullanır. Görüntü tanıma, ses tanıma ve dil modellerindeki büyük ilerlemelerin çoğu buradan gelir.
- **Büyük dil modelleri** (**LLM**), çok büyük metin veri kümeleriyle eğitilmiş derin öğrenme modelleridir. ChatGPT gibi sohbet programları bunların üzerine kurulur.

Şemanın en önemli ayrıntısı, yapay zeka kutusunun makine öğrenmesinden **büyük** olmasıdır. Arama algoritmaları, kural tabanlı sistemler, planlama ve mantıksal çıkarım, hiçbir şey öğrenmeden çalışan yapay zeka yöntemleridir. Bu bölüm büyük ölçüde bu yöntemleri anlatır.

### Kural yazmak ile örnekten öğrenmek

Farkı somut olarak görmek için küçük bir problem ele alalım: elmayı portakaldan ayırmak. Elimizde her meyve için tek bir ölçüm olsun: kabuğun ne kadar pürüzlü olduğu, 0 (pürüzsüz) ile 10 (çok pürüzlü) arasında bir puan.

İlk yol, kuralı **sizin yazmanızdır**. Portakal kabuğunun pürüzlü olduğunu bildiğiniz için bir eşik seçersiniz:

```python
def kural_ile_sinifla(puruz):
    if puruz > 5:          # eşiği programcı seçti
        return "portakal"
    return "elma"

print(kural_ile_sinifla(2))  # → elma
print(kural_ile_sinifla(8))  # → portakal
```

Buradaki bilgi (5 eşiği) programcının kafasından gelir. Program bu eşiği hiç sorgulamaz, yalnızca uygular. [Kural tabanlı sistemler](./rule-based-systems) ve [Uzman sistemler](./expert-systems) bu fikrin çok daha büyük ve düzenli halleridir.

İkinci yol, programa **etiketli örnekler** verip eşiği **kendisinin bulmasını** istemektir. Aşağıdaki program, elmaların ve portakalların ortalama pürüz puanını hesaplar ve eşiği iki ortalamanın tam ortasına koyar:

```python
ornekler = [
    (1, "elma"), (2, "elma"), (3, "elma"),
    (6, "portakal"), (8, "portakal"), (9, "portakal"),
]

def esik_ogren(ornekler):
    elmalar = [p for p, etiket in ornekler if etiket == "elma"]
    portakallar = [p for p, etiket in ornekler if etiket == "portakal"]
    elma_ort = sum(elmalar) / len(elmalar)                  # (1 + 2 + 3) / 3 = 2.0
    portakal_ort = sum(portakallar) / len(portakallar)      # (6 + 8 + 9) / 3 ≈ 7.67
    return (elma_ort + portakal_ort) / 2                    # iki ortalamanın ortası

esik = esik_ogren(ornekler)
print(esik)  # → 4.833333333333334

def ogrenilmis_sinifla(puruz):
    return "portakal" if puruz > esik else "elma"

print(ogrenilmis_sinifla(4))  # → elma
print(ogrenilmis_sinifla(5))  # → portakal
```

Program eşiği yaklaşık 4,83 olarak buldu. Bu sayıyı kimse yazmadı; örneklerden hesaplandı. Bu yüzden 5 puanlık bir meyve, ilk programda "elma", ikinci programda "portakal" çıkar. Hangisinin doğru olduğu, gerçek meyvelere bağlıdır. Ama önemli olan şudur: veriler değişirse (örneğin daha pürüzlü bir elma türüyle çalışmaya başlarsanız) ikinci program yeni örneklerle **kendini günceller**, ilk program ise siz kodu değiştirene kadar aynı kalır.

Ekrandaki sayının neden `4.833333333333333` değil de `4.833333333333334` olduğunu merak ediyorsanız: bilgisayarlar ondalık sayıları ikilik tabanda yaklaşık olarak saklar ve son basamakta küçük yuvarlama farkları görülür. Bu, Python'un bir hatası değil, bütün dillerde görülen bir durumdur.

| | Kural yazmak | Örnekten öğrenmek |
| --- | --- | --- |
| Bilgiyi kim sağlar? | Programcı ya da uzman | Etiketli veri |
| Değişime uyum | Kod elle değiştirilir | Yeni veriyle yeniden eğitilir |
| Kararı açıklamak | Kolay: kural ortada | Modele göre kolay ya da zor |
| Ne zaman uygun? | Bilgi açık ve azsa | Bilgi örtük ama örnek çoksa |

::: warning Yanlış anlama: "Yapay zeka demek makine öğrenmesi demektir"
Makine öğrenmesi bugün yapay zekanın en görünür parçası olduğu için iki terim sık sık eş anlamlı kullanılır. Ama bir navigasyon uygulamasındaki en kısa yol araması, bir fabrikanın vardiya planlayıcısı ya da bir oyundaki minimax rakibi hiçbir şey öğrenmeden çalışır ve yine de yapay zeka yöntemidir. Bu ayrımı bilmek, bir problem için doğru aracı seçmenizi sağlar: her problem veri ve eğitim gerektirmez.
:::

::: tip Akılda tutun
Yapay zeka ⊃ makine öğrenmesi ⊃ derin öğrenme. Kural yazan programlar da, örnekten öğrenen programlar da yapay zekanın parçasıdır. Aradaki fark, bilginin insandan mı yoksa veriden mi geldiğidir.
:::

## Yapay zeka neyi kapsar?

Yapay zeka, birbirine bağlı ama kendi yöntemleri olan birçok alt alandan oluşur. Aşağıdaki tablo bu alanları ve bu bölümde hangi konularda karşınıza çıkacaklarını gösterir.

| Alt alan | Hangi soruyu cevaplar? | Örnek | Bu bölümde |
| --- | --- | --- | --- |
| Arama | Olası çözümler arasında doğru olanı nasıl buluruz? | Haritada en kısa yol | [Arama algoritmaları](./search-algorithms), [Durum uzayı araması](./state-space-search) |
| Bilgi temsili | Dünyaya dair bilgiyi bilgisayara nasıl yazarız? | "Ankara Türkiye'nin başkentidir" bilgisini saklamak | [Bilgi temsili](./knowledge-representation), [Ontolojiler](./ontologies) |
| Akıl yürütme | Bildiklerimizden yeni sonuçlara nasıl varırız? | Belirtilerden hastalık çıkarmak | [Mantıksal akıl yürütme](./logical-reasoning), [Çıkarım motorları](./inference-engines) |
| Planlama | Bir hedefe hangi eylem sırasıyla ulaşırız? | Depoda robotun iş sırası | [Planlama sistemleri](./planning-systems) |
| Karar verme | Belirsizlik altında en iyi seçenek hangisi? | Yatırım ya da tedavi seçimi | [Karar verme](./decision-making) |
| Makine öğrenmesi | Örneklerden nasıl genelleme yaparız? | İstenmeyen e-posta filtresi | [İstatistiksel yapay zeka](./statistical-ai), [Bağlantıcı yapay zeka](./connectionist-ai) |
| Doğal dil işleme | İnsan dilini nasıl anlar ve üretiriz? | Makine çevirisi, sohbet botu | [Yapay zeka uygulamaları](./applications) |
| Bilgisayarlı görü | Görüntüden nasıl anlam çıkarırız? | Yüz tanıma, tıbbi görüntü | [Yapay zeka uygulamaları](./applications) |
| Robotik | Fiziksel dünyada nasıl hareket ederiz? | Otonom araç, robot kol | [Otonom sistemler](./autonomous-systems) |

Bu alanlar birbirinden kopuk değildir. Otonom bir araç; kamera görüntüsünü yorumlamak için bilgisayarlı görü, rotasını bulmak için arama, şeritteki manevraları için planlama ve yayaların ne yapacağını tahmin etmek için makine öğrenmesi kullanır. Bütün bu parçaları bir araya getiren çerçeve, [Akıllı ajanlar](./intelligent-agents) konusunda anlatılan ajan fikridir.

## Yapay zekanın iki amacı

Yapay zeka araştırmacılarının hepsi aynı şeyi istemez. Kabaca iki amaç vardır:

1. **Bilimsel amaç:** Zekanın nasıl çalıştığını anlamak. Bu amaçla çalışan biri için bir program, zeka hakkında bir kuramı sınamanın aracıdır. Program insan gibi hata yapıyorsa bu bile ilginç bir bulgudur.
2. **Mühendislik amacı:** İşe yarayan sistemler kurmak. Bu amaçla çalışan biri için önemli olan, sistemin görevini iyi yapmasıdır. Sistemin insana benzeyip benzemediği ikinci plandadır.

McCarthy'nin soru-cevap metninde "Yapay zeka, insan zekasını taklit etmek değil midir?" diye bir soru vardır. Cevabı kısadır: "Bazen evet, ama her zaman değil, hatta çoğu zaman değil." Russell ve Norvig de aynı noktayı bir benzetmeyle anlatır: Uçak mühendisliği kitapları, alanın amacını "güvercinlere bile kendilerini güvercin sandıracak kadar güvercine benzeyen makineler yapmak" diye tanımlamaz. Uçaklar kuşların uçuşundan ilham aldı, ama kanat çırpmadan uçar. Yapay zeka sistemleri de insan zekasından ilham alır, ama aynı işi farklı yollarla yapabilir.

::: tip Akılda tutun
Yapay zeka hem bir bilim (zekayı anlamak) hem de bir mühendislik dalıdır (işe yarayan sistemler kurmak). Uçağın kuş gibi kanat çırpması gerekmediği gibi, yapay zekanın da insan gibi düşünmesi gerekmez.
:::

## Bilgisayar biliminin içindeki yeri

Yapay zeka resmi olarak bilgisayar biliminin bir dalıdır. Programlar, veri yapıları ve algoritmalar onun temel araçlarıdır. Ama alanın fikirleri çok farklı disiplinlerden gelir. Russell ve Norvig, yapay zekanın temellerini anlatırken şu alanları sayar:

| Alan | Yapay zekaya katkısı |
| --- | --- |
| Felsefe | Akıl nedir, bilgi nereden gelir, doğru akıl yürütmenin kuralları nelerdir? |
| Matematik | Mantık, hesaplanabilirlik ve olasılık kuramı |
| Ekonomi | Karar kuramı, fayda (**utility**) ve oyun kuramı |
| Nörobilim | Beynin bilgiyi nasıl işlediği; yapay sinir ağlarının esin kaynağı |
| Psikoloji | İnsanların nasıl algıladığı, düşündüğü ve öğrendiği |
| Bilgisayar mühendisliği | Yapay zekayı çalıştıracak hızlı donanım |
| Kontrol kuramı ve sibernetik | Geri bildirimle kendini ayarlayan sistemler |
| Dilbilim | Dilin yapısı ve anlamın temsili |

Bu çeşitlilik, yapay zekanın neden tek bir yöntemden ibaret olmadığını açıklar. Mantıktan gelen araştırmacılar bilgiyi sembollerle yazmayı, nörobilimden ilham alanlar beyne benzeyen ağlar kurmayı, istatistikçiler de veriden olasılık hesaplamayı önerdi. Bu üç gelenek [Sembolik yapay zeka](./symbolic-ai), [Bağlantıcı yapay zeka](./connectionist-ai) ve [İstatistiksel yapay zeka](./statistical-ai) konularında ayrı ayrı anlatılır. Bu geleneklerin zaman içinde nasıl öne çıkıp geri çekildiği ise [Yapay zekanın evrimi](./evolution) konusundadır.

## Zeka düzeyleri: dar, genel, süper

Yapay zeka hakkında okurken üç terimle sık karşılaşırsınız:

- **Dar yapay zeka** (**narrow AI**): Tek bir işte, örneğin satranç oynamakta ya da yüz tanımada iyi olan sistemler. Bugün çalışan sistemlerin neredeyse tamamı bu gruptadır. Ayrıntılar: [Dar yapay zeka](./narrow-ai).
- **Genel yapay zeka** (**general AI**) ya da **yapay genel zeka** (**artificial general intelligence**, **AGI**): İnsan gibi çok farklı işleri öğrenip yapabilen sistem fikri. Bu fikrin felsefi yanı [Genel yapay zeka](./general-ai), modern araştırma hedefi olarak tanımları ve ölçümü [Yapay genel zeka (AGI)](./agi) konusundadır.
- **Yapay süper zeka** (**artificial superintelligence**, **ASI**): İnsanı hemen her alanda büyük farkla aşacağı varsayılan zeka. Ayrıntılar: [Yapay süper zeka (ASI)](./asi).

::: warning Yanlış anlama: "Bir işte insanı geçen sistem genel zekadır"
AlphaGo 2016'da dünyanın en iyi Go oyuncularından Lee Sedol'u yendi. Ama AlphaGo'ya bir yemek tarifi sorsanız ya da bir fotoğraf gösterseniz hiçbir şey yapamaz. Bir alanda insanüstü olmak, genel zeka anlamına gelmez. "Genel" sözcüğü, yeteneğin ne kadar **derin** olduğunu değil, ne kadar **geniş** olduğunu anlatır.
:::

## Bu bölümün haritası

Bu bölüm 46 konudan oluşur ve konular sekiz grupta ilerler. Aşağıdaki harita grupları okunma sırasıyla gösterir.

<AiChapterMapDiagram />

Grupları okurken şu sırayı izleyebilirsiniz:

1. **Yapay zeka nedir? (3.1–3.3):** Bu sayfa alanı tanımlar. [Yapay zekanın tarihçesi](./history) olayları ve kişileri tarih sırasıyla anlatır. [Yapay zekanın evrimi](./evolution) ise yaklaşımların neden değiştiğini, yani fikirlerin hikayesini anlatır.
2. **Zeka düzeyleri (3.4–3.7):** Bugünkü sistemlerin ne kadar "zeki" olduğunu ve hedeflenen genel zeka ile süper zeka fikirlerini tartışır.
3. **Yaklaşımlar (3.8–3.12):** Zekayı makinede kurmanın üç büyük yolunu ve kural tabanlı sistemleri tanıtır.
4. **Bilgi temsili (3.13–3.17):** Bilginin bilgisayara nasıl yazıldığını ve ondan nasıl sonuç çıkarıldığını gösterir.
5. **Akıl yürütme (3.18–3.21):** Tümdengelim, tümevarım ve abdüksiyonla doğru sonuca varmanın yollarını anlatır.
6. **Arama ve planlama (3.22–3.30):** Bölümün en çok kod içeren kısmıdır. Bir programın olasılıklar arasında çözümü nasıl bulduğunu adım adım izlersiniz.
7. **Akıllı ajanlar (3.31–3.40):** Algılayan, karar veren ve öğrenen sistemleri, ortamlarını ve türlerini ele alır.
8. **Uygulama ve toplum (3.41–3.46):** Problem çözme yöntemini toparlar, uygulama alanlarını ve etik, sorumluluk, açıklanabilirlik ve yönetişim sorularını tartışır.

::: tip Akılda tutun
İlk iki grup "yapay zeka nedir?", ortadaki gruplar "nasıl kurulur?", son grup "neye yol açar?" sorusunu cevaplar. Bir konuda takılırsanız, o konunun hangi gruba ait olduğuna bakmak neyin önce gelmesi gerektiğini gösterir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| yapay zeka | artificial intelligence (AI) | Akıllı makineler, özellikle akıllı programlar yapma bilimi ve mühendisliği |
| zeka (McCarthy'ye göre) | intelligence | Dünyada hedeflere ulaşma yeteneğinin hesaplamaya dayanan kısmı |
| yapay zeka etkisi | AI effect | Çözülen problemin artık "gerçek zeka" sayılmaması eğilimi |
| rasyonellik | rationality | Eldeki bilgiyle hedefe ulaşma şansı en yüksek olanı yapmak |
| ajan | agent | Çevresini algılayıp ona göre eylemde bulunan sistem |
| rasyonel ajan | rational agent | Beklenen en iyi sonucu getirecek eylemi seçen ajan |
| Turing testi | Turing test | Makinenin yazışmada insandan ayırt edilip edilemediğini sınayan düzenek |
| bilişsel bilim | cognitive science | İnsan zihninin nasıl çalıştığını inceleyen disiplinler arası alan |
| kıyas | syllogism | Doğru öncüllerden kesin bir sonuç çıkaran mantık kalıbı |
| makine öğrenmesi | machine learning | Davranışı örneklerden öğrenen yöntemler |
| derin öğrenme | deep learning | Çok katmanlı yapay sinir ağlarıyla öğrenme |
| yapay sinir ağı | neural network | Birbirine bağlı basit hesap birimlerinden oluşan model |
| büyük dil modeli | large language model (LLM) | Çok büyük metin verisiyle eğitilmiş dil modeli |
| doğal dil işleme | natural language processing | İnsan dilini anlama ve üretme çalışmaları |
| dar yapay zeka | narrow AI | Tek bir işte iyi olan sistem |
| yapay genel zeka | artificial general intelligence (AGI) | Çok farklı işleri insan düzeyinde yapabilen varsayımsal sistem |

## Özet

::: tip Özet
- "Yapay zeka" adı, John McCarthy ve arkadaşlarının 1955'te yazdığı Dartmouth önerisinden gelir. McCarthy alanı "akıllı makineler yapma bilimi ve mühendisliği", zekayı da "hedeflere ulaşma yeteneğinin hesaplamaya dayanan kısmı" diye tanımlar.
- Zekanın uzlaşılmış bir tanımı yoktur. Çözülen problemler zamanla "yapay zeka" sayılmaktan çıkar (yapay zeka etkisi).
- Russell ve Norvig dört yaklaşım ayırır: insan gibi düşünmek, insan gibi davranmak, rasyonel düşünmek, rasyonel davranmak. Ders kitapları ve bu bölüm, rasyonel ajan yaklaşımını temel alır.
- OECD ve AB'nin 2024 tarihli Yapay Zeka Tüzüğü, yapay zeka sistemini girdiden çıktı üretmenin yolunu "çıkarsayan" makine tabanlı sistem olarak tanımlar.
- Yapay zeka ⊃ makine öğrenmesi ⊃ derin öğrenme. Arama, planlama ve kural tabanlı sistemler öğrenme kullanmadan da yapay zekadır.
- Alanın bilimsel (zekayı anlamak) ve mühendislik (işe yarayan sistem kurmak) olmak üzere iki amacı vardır. Fikirleri felsefe, matematik, ekonomi, nörobilim, psikoloji ve dilbilimden beslenir.
- Bugünkü sistemlerin neredeyse tamamı dar yapay zekadır. Genel ve süper zeka, bu bölümün 3.5–3.7 konularında tartışılır.
:::

## Kaynaklar

- [Stanford Encyclopedia of Philosophy: Artificial Intelligence](https://plato.stanford.edu/entries/artificial-intelligence/)
- [John McCarthy: What is Artificial Intelligence? (2007)](http://www-formal.stanford.edu/jmc/whatisai/node1.html)
- [Russell ve Norvig: Artificial Intelligence: A Modern Approach, 4. baskı (kitabın sitesi)](https://aima.cs.berkeley.edu/)
- [OECD.AI: Updates to the OECD's definition of an AI system explained (2023)](https://oecd.ai/en/wonk/ai-system-definition-update)
- [AI Act: Madde 3, Tanımlar (Tüzük (AB) 2024/1689)](https://artificialintelligenceact.eu/article/3/)
- [Wikipedia: Artificial intelligence](https://en.wikipedia.org/wiki/Artificial_intelligence)
