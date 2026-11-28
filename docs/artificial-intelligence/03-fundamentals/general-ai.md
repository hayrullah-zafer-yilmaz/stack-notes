---
title: Genel yapay zeka (General AI)
description: Genel zeka fikri ve felsefesi; "genel" sözcüğünün anlamı, fikrin Dartmouth'a uzanan kökleri, bir fikir olarak Turing testi ve eleştirileri, Searle'ün güçlü ve zayıf yapay zeka ayrımı, Çince oda düşünce deneyi ve ona verilen cevaplar, Python'da bir "kural kitabı" ve zeka ile bilincin farkı.
---

# Genel yapay zeka (General AI)

**Genel yapay zeka** (**general AI**), insan gibi çok farklı işleri öğrenebilen ve yapabilen bir makine fikridir: bugün yemek tarifi okuyup yarın bir dili öğrenen, sonra bir arabayı tamir etmeyi deneyen bir zeka. Bu sayfa bu fikrin **kendisini** ve çevresindeki felsefi soruları ele alır: "genel" ne demektir, bir makinenin zeki olduğunu nasıl anlarız, doğru cevaplar vermek "anlamak" mıdır? Fikrin bugünkü araştırma hedefi olarak nasıl tanımlandığı ve ölçüldüğü ise [Yapay genel zeka (AGI)](./agi) konusundadır.

::: info Bu konuda
- "Genel" sözcüğü neyi anlatır, dar zekadan farkı nedir?
- Fikrin kökleri: Dartmouth önerisi, GPS ve sağduyu
- Bir fikir olarak Turing testi: güçlü yanları ve eleştirileri
- Searle'ün güçlü ve zayıf yapay zeka ayrımı
- Çince oda düşünce deneyi, Python'da küçük bir "kural kitabı" ve deneye verilen cevaplar
- Zeka ile bilinç aynı şey mi?
- Genel zekaya önerilen yollar
:::

## "Genel" ne demek?

Bir insanın gün içinde yaptıklarını düşünün. Sabah bir haberi okuyup anlarsınız. İşte bir tabloyu yorumlar, bir arkadaşınızın sesinden üzgün olduğunu fark eder, akşam yeni bir tarifi ilk kez dener ve gerekirse malzemelerden birinin yerine başka birini koyarsınız. Bu işlerin hiçbiri için ayrıca "programlanmadınız". Aynı zihin hepsini yaptı ve yeni bir işle karşılaştığınızda onu da öğrenebilirsiniz.

"Genel" zeka denince kastedilen budur. Tek bir yetenek değil, bir yetenekler **bileşimi**:

1. **Yeni görevleri öğrenmek:** Görev değiştiğinde yeniden tasarlanmaya gerek duymadan uyum sağlamak.
2. **Bilgiyi aktarmak:** Bir alanda öğrendiğini başka bir alanda kullanmak.
3. **Yeni durumlarla başa çıkmak:** Daha önce hiç görmediği bir durumda makul davranmak.
4. **Sağduyu:** Herkesin bildiği sayısız gündelik gerçeği bilmek ve kullanmak: bardağı ters çevirirseniz su dökülür, insanlar uyurken telefonlarına cevap vermez.
5. **Yetenekleri birleştirmek:** Görmeyi, dili, akıl yürütmeyi ve planlamayı aynı problem için bir arada kullanmak.

| | Dar zeka | Genel zeka |
| --- | --- | --- |
| Kapsam | Önceden belirlenmiş bir görev | Önceden bilinmeyen birçok görev |
| Yeni görev | Yeniden tasarım ya da yeniden eğitim gerekir | Öğrenerek uyum sağlar |
| Beklenmedik girdi | Çoğu zaman yine de bir cevap üretir ve yanılır | Durumun yeni olduğunu fark eder |
| Sağduyu | Görevin dışında yoktur | Her işte arka planda çalışır |
| Örnek | Satranç motoru, yüz tanıma | İnsan |

[Dar yapay zeka](./narrow-ai) konusunda gördüğünüz sınırlar (aktarım eksikliği, dağılım kayması, kısa yol öğrenme) aslında genel zekanın tersinin tarifidir.

::: tip Akılda tutun
"Genel" sözcüğü, yeteneğin ne kadar derin olduğunu değil, ne kadar **geniş** olduğunu ve **yeni görevlere ne kadar kolay taşınabildiğini** anlatır.
:::

## Fikrin kökleri

Yapay zeka aslında genel zeka hedefiyle doğdu. 1955'teki Dartmouth önerisi, dar bir problemi değil, "öğrenmenin ve zekanın her yönünü" makinede taklit etmeyi hedefliyordu. Allen Newell, Cliff Shaw ve Herbert Simon'ın 1957'den itibaren geliştirdiği programın adı da bu hedefi yansıtıyordu: **Genel Problem Çözücü** (**General Problem Solver**, **GPS**). GPS, her türden problemi aynı yöntemle çözmeyi amaçlıyordu. Ama yalnızca kuralları açıkça yazılabilen küçük problemlerde başarılı oldu.

John McCarthy da 1959'da yayımlanan "Programs with Common Sense" (Sağduyulu programlar) makalesinde, makineye sağduyu kazandırmanın genel zekanın anahtarı olduğunu savundu. Sağduyu bilgisini makineye vermek, sonraki onlarca yılın en zor problemlerinden biri olarak kaldı.

Erken iyimserlik tükenince alan, 1970'lerden sonra büyük ölçüde dar problemlere yöneldi. Genel zeka fikri ise iki farklı yolda yaşamayı sürdürdü: felsefede, "bir makine gerçekten düşünebilir mi?" sorusu olarak (bu sayfa) ve 2000'lerden sonra yeniden canlanan bir araştırma programı olarak ([Yapay genel zeka (AGI)](./agi)). Bu sürecin ayrıntıları [Yapay zekanın tarihçesi](./history) konusundadır.

## Bir fikir olarak Turing testi

Bir makinenin genel olarak zeki olup olmadığını nasıl anlarız? Bu soruya en ünlü cevabı 1950'de Alan Turing verdi.

### Turing'in hamlesi

Turing, *Mind* dergisinde yayımlanan "Computing Machinery and Intelligence" makalesine "Makineler düşünebilir mi?" sorusuyla başladı. Ama hemen ardından bu sorunun, "makine" ve "düşünmek" sözcüklerinin anlamı üzerine bitmeyecek bir tartışmaya döneceğini söyledi. Onun yerine soruyu, cevabı gözlemlenebilen başka bir soruyla değiştirdi: Bir makine, **taklit oyunu** (**imitation game**) denen oyunu iyi oynayabilir mi?

<AiTuringTestDiagram />

Oyunda üç katılımcı vardır: bir **sorgucu**, bir **insan** ve bir **makine**. Sorgucu ayrı bir odadadır ve öteki ikisiyle yalnızca yazılı mesajlarla konuşur. Onları yalnızca X ve Y diye tanır. Görevi, sorduğu sorularla hangisinin makine olduğunu bulmaktır. Makinenin görevi sorgucuyu yanıltmak, insanın görevi ise sorgucuya yardım etmektir.

Turing makalesinde yaklaşık elli yıl içinde, yani 2000 civarında, bilgisayarların bu oyunu öyle iyi oynayacağını tahmin etti ki ortalama bir sorgucunun beş dakikalık bir sorgudan sonra doğru tahmin şansı yüzde 70'i geçmeyecekti.

### Testin güçlü yanları

- **Ölçülebilir.** "Düşünmek nedir?" sorusunu cevaplamadan bir deney yapılabilir.
- **Görünüşü dışarıda bırakır.** Yazılı kanal sayesinde makinenin metal bir kutu olması, sesinin olmaması ya da yüzünün bulunmaması önemsizleşir. Değerlendirilen şey yalnızca davranıştır.
- **Geniştir.** Sorgucu her konuda soru sorabilir: şiir, aritmetik, gündelik hayat, şakalar. Bu yüzden testi geçmek için dar bir beceri yetmez gibi görünür.

Turing, aynı makalede "makineler düşünemez" diyenlerin dokuz itirazını ele aldı. Bunlardan ikisi bugün de tartışılır:

- **Bilinç argümanı:** Makine bir şiir yazsa bile, bunu yazarken bir şey hissetmediği sürece düşünüyor sayılmaz. Turing'in cevabı şuydu: başka insanların da düşündüğünü yalnızca davranışlarından çıkarıyoruz. Aynı ölçütü makineye uygulamamak tutarsızlık olur.
- **Lady Lovelace'ın itirazı:** Ada Lovelace'ın 1843'te yazdığı gibi makine yalnızca ona yapmasını söylediğimiz şeyi yapar, yeni bir şey ortaya koyamaz. Turing'in cevabı, makinelerin de öğrenebileceği ve yapımcılarını şaşırtabileceğiydi. Makalesinin son bölümü, çocuk gibi eğitilen "öğrenen makineler" fikrine ayrılmıştır.

### Testin eleştirileri

Turing testi yetmiş yılı aşkın süredir eleştiriliyor. Başlıca eleştiriler şunlardır:

1. **İnsana benzerliği ölçer, zekayı değil.** Testi geçmek için makinenin bazen bilerek hata yapması, yavaş yazması ya da bilgisizmiş gibi davranması gerekebilir. Öte yandan çok zeki ama insana benzemeyen bir sistem testi geçemeyebilir.
2. **Yalnızca dili ölçer.** Görmek, bir nesneyi tutmak, bir odada yol bulmak gibi yetenekler testin dışında kalır. Felsefeci Stevan Harnad, bu yüzden makinenin fiziksel dünyadaki becerilerini de sınayan bir **toplam Turing testi** (**total Turing test**) önerdi.
3. **Yanıltmaya dayanır.** 2014'te Royal Society'de düzenlenen bir yarışmada Eugene Goostman adlı bir sohbet programı, jüri üyelerinin yüzde 33'ünü insan olduğuna inandırdı. Ama program kendini 13 yaşında, anadili İngilizce olmayan bir çocuk olarak tanıtıyordu. Bu sayede dilbilgisi hataları ve bilgi eksikleri hoş görüldü. Çoğu araştırmacı bunu bir başarı değil, testin zayıflığının bir örneği olarak gördü.
4. **Kısa süre ve sorgucuya bağlıdır.** Beş dakikalık bir konuşma ile beş saatlik bir konuşma çok farklı sonuçlar verebilir. Deneyimli bir sorgucu, deneyimsiz birinden çok daha zor kandırılır.

### 2025'te bir deney

Mart 2025'te Cameron Jones ve Benjamin Bergen, Turing'in üç katılımcılı düzenini izleyen ve önceden kayıt altına alınmış kontrollü bir deneyin sonuçlarını yayımladı. Katılımcılar, beş dakika boyunca bir insanla ve bir yapay zeka sistemiyle aynı anda yazıştı, sonra hangisinin insan olduğuna karar verdi. İnsan gibi davranması için yönlendirilen GPT-4.5 modeli zamanın yüzde 73'ünde insan sanıldı, yani gerçek insanlardan **daha sık**. Karşılaştırma için 1966'dan kalma ELIZA yüzde 23'te kaldı.

Bu sonuç, Turing'in öngördüğü davranışın 2025'te büyük ölçüde gerçekleştiğini gösterir. Ama "makineler düşünüyor mu?" sorusunu kapatmaz. Çünkü eleştirilerin çoğu zaten testin neyi ölçtüğüyle ilgiliydi.

::: warning Yanlış anlama: "Turing testini geçen sistem genel zekaya sahiptir"
Turing testi, kısa bir yazışmada insandan ayırt edilememeyi ölçer. Bir sistem bu testi geçip yine de basit bir bulmacada, bir odada yol bulmada ya da yeni bir beceriyi öğrenmede başarısız olabilir. Turing testi genel zeka hakkında önemli bir ipucu verir, ama onun tanımı değildir. Bugün AGI'yi ölçmek için önerilen başka yöntemler [Yapay genel zeka (AGI)](./agi) konusunda anlatılır.
:::

::: tip Akılda tutun
Turing testi, "makineler düşünebilir mi?" sorusunu "makine, yazışmada insandan ayırt edilemeyecek kadar iyi davranabilir mi?" sorusuyla değiştirir. Bu hamle tartışmayı ölçülebilir kıldı, ama zekayı insana benzerliğe indirgediği için eleştirildi.
:::

## Güçlü ve zayıf yapay zeka

1980'de Amerikalı felsefeci **John Searle**, *The Behavioral and Brain Sciences* dergisinde "Minds, Brains, and Programs" (Zihinler, Beyinler ve Programlar) makalesini yayımladı. Searle, yapay zeka hakkında iki farklı iddiayı birbirinden ayırdı:

- **Zayıf yapay zeka** (**weak AI**): Bilgisayar, zihni incelemek için çok güçlü bir **araçtır**. Zihnin nasıl çalıştığına dair kuramları programlarla sınayabiliriz. Bu programlar zihnin **benzetimidir**, tıpkı bir hava durumu benzetiminin gerçek bir fırtına olmaması gibi.
- **Güçlü yapay zeka** (**strong AI**): Doğru biçimde programlanmış bir bilgisayar, zihnin yalnızca benzetimi değildir. Gerçekten **bir zihindir**: gerçekten anlar, gerçekten zihinsel durumlara sahiptir.

Searle zayıf yapay zekaya bir itirazı olmadığını söyledi. Saldırdığı iddia güçlü yapay zekaydı.

Bu ayrımın, dar ve genel zeka ayrımından **farklı bir eksen** olduğuna dikkat edin. Dar–genel ayrımı bir sistemin **ne kadar çok iş** yapabildiğiyle ilgilidir. Güçlü–zayıf ayrımı ise sistemin **ne olduğuyla**, yani gerçekten anlayıp anlamadığıyla ilgilidir.

| | Zayıf (benzetim) | Güçlü (gerçek zihin) |
| --- | --- | --- |
| **Dar** | Bir satranç programı, satranç düşüncesinin modelidir | Satranç programı satrancı gerçekten "anlar" (pek savunulmayan bir iddia) |
| **Genel** | Her işi yapan bir sistem, yine de yalnızca zihnin benzetimidir | Her işi yapan bir sistem, gerçek bir zihne sahiptir |

::: warning Yanlış anlama: "Güçlü yapay zeka = genel yapay zeka"
Gündelik konuşmada ve bazı kaynaklarda "güçlü yapay zeka", genel ya da insan düzeyinde yapay zeka anlamında kullanılır. Ama Searle'ün tanımında güçlü yapay zeka bir **yetenek** iddiası değil, bir **zihin** ve **anlama** iddiasıdır. Searle'e göre insan düzeyindeki her işi yapan bir sistem bile, eğer yalnızca bir program çalıştırıyorsa, hiçbir şey anlamıyor olabilir. Bir metinde "güçlü yapay zeka" gördüğünüzde, hangi anlamda kullanıldığına bakın.
:::

## Çince oda

Searle güçlü yapay zekaya karşı çıkmak için bir **düşünce deneyi** (**thought experiment**) önerdi: gerçekten yapılmasına gerek olmayan, yalnızca hayal edilerek bir iddiayı sınayan bir senaryo.

<AiChineseRoomDiagram />

### Senaryo

Çince bilmeyen birinin (Searle kendisini düşünür) bir odaya kapatıldığını hayal edin. Odada Çince sembollerle dolu kutular ve bir **kural kitabı** vardır. Searle'ün senaryosunda kitap İngilizcedir; biz onu Türkçe düşünelim. Kitap, sembollerin anlamını değil, yalnızca **şekillerini** anlatır: "Kapıdan şu şekilde bir sembol dizisi gelirse, şu kutudan şu şekildeki sembolleri al ve dışarı ver."

Odanın dışındaki Çince konuşan insanlar kapıdan Çince sorular yazılı kağıtlar iter. İçerideki kişi kural kitabını izleyerek dışarıya Çince cevaplar verir. Kural kitabı yeterince iyiyse cevaplar kusursuzdur. Dışarıdakiler içeride Çince bilen biri olduğuna emin olur. Ama içerideki kişi, ne sorulan sorunun ne de verdiği cevabın anlamını bilir.

### Bir "kural kitabı" programı

Bu senaryonun bir bilgisayar programına ne kadar benzediğini görmek için, Python'da küçük bir kural kitabı yazalım. Program bir **sözlük** (**dictionary**) kullanır: her gelen soruyu, karşılığı olan cevapla eşleştiren bir tablo. Sözlüğün `get` metodu, aranan anahtar yoksa ikinci argümanı döndürür.

```python
kural_kitabi = {
    "你好吗？": "我很好，谢谢。",              # "Nasılsın?" → "İyiyim, teşekkürler."
    "你叫什么名字？": "我叫小明。",            # "Adın ne?" → "Adım Xiaoming."
    "今天天气怎么样？": "今天天气很好。",      # "Bugün hava nasıl?" → "Bugün hava çok güzel."
}

def cince_oda(gelen_kagit):
    # gelen sembolleri şekil olarak ara; anlamlarına hiç bakma
    return kural_kitabi.get(gelen_kagit, "对不起，我不明白。")  # "Üzgünüm, anlamadım."

print(cince_oda("你好吗？"))          # → 我很好，谢谢。
print(cince_oda("你叫什么名字？"))    # → 我叫小明。
print(cince_oda("你好吗?"))           # → 对不起，我不明白。
```

İlk iki soru kural kitabında birebir bulunduğu için program doğru ve kibar Çince cevaplar verdi. Yorum satırlarındaki Türkçe çeviriler sizin içindir. Programın kendisi bu anlamların hiçbirini bilmez, yalnızca karakter dizilerini karşılaştırır.

Üçüncü satıra dikkat edin. Soru, birinciyle aynı anlamdadır. Tek fark, sondaki soru işaretinin Çince yazımda kullanılan geniş soru işareti (`？`) değil, normal soru işareti (`?`) olmasıdır. Bir Çince konuşan için bu fark önemsizdir. Ama program için bu iki dizi tamamen farklıdır ve program "anlamadım" dedi. Program, sembollerin yalnızca şekline baktığını böylece açığa vurdu.

::: warning Yanlış anlama: "Çince oda yalnızca basit tablolar için geçerlidir"
Yukarıdaki program, Searle'ün düşündüğü kural kitabının çok kaba bir halidir. Gerçek bir sohbet programı milyonlarca parametreyle çalışır ve sözcüklerin binlerce farklı biçimini işleyebilir. Ama Searle'ün argümanı programın büyüklüğüne bağlı değildir. Ona göre hangi program olursa olsun, yaptığı iş sembolleri kurallara göre işlemektir. Bu yüzden argüman, bugünkü büyük dil modelleri için de aynı soruyu sorar: bu modeller anlıyor mu, yoksa yalnızca çok iyi bir kural kitabı mı?
:::

### Searle'ün sonucu

Searle'ün sonucu kısa bir cümleyle özetlenebilir: **sözdizimi** (**syntax**, sembollerin biçimi ve kurallara göre işlenmesi) tek başına **anlambilim** (**semantics**, sembollerin anlamı) için yeterli değildir. Bilgisayar programları yalnızca sözdizimiyle çalışır. Bu yüzden Searle'e göre bir programı çalıştırmak, ne kadar iyi bir program olursa olsun, anlamayı kendiliğinden üretemez. Güçlü yapay zeka yanlıştır. Zayıf yapay zeka ise geçerliliğini korur: bilgisayar zihni incelemek için yine çok değerli bir araçtır.

### Deneye verilen cevaplar

Çince oda, felsefede en çok tartışılan argümanlardan biridir. Searle makalesinde kendisi de birkaç cevabı ele aldı:

| Cevap | İddia | Searle'ün karşılığı |
| --- | --- | --- |
| **Sistem cevabı** (**systems reply**) | Anlayan, odadaki kişi değil; kişi, kural kitabı, kutular ve notlardan oluşan **bütün sistemdir**. | Kişi kural kitabını ezberleyip her şeyi kafasında yapsa bile Çince anlamaz. Bütün sistem artık onun içindedir. |
| **Robot cevabı** (**robot reply**) | Programı kameralı ve kollu bir robota koyalım. Semboller gerçek dünyadaki nesnelere bağlansın. O zaman anlam ortaya çıkar. | Kameradan gelen bilgi de odaya sembol olarak girer. Kişi yine yalnızca sembolleri işler. |
| **Beyin benzetimi cevabı** (**brain simulator reply**) | Program, Çince konuşan birinin beynindeki nöronların ateşlenmesini birebir taklit etsin. | Beyni su boruları ve vanalarla taklit eden bir düzenek de yalnızca biçimi taklit eder, anlamayı değil. |

Tartışma bugün de sürüyor. Stanford Encyclopedia of Philosophy'nin Çince oda maddesi son olarak Ekim 2024'te kapsamlı biçimde güncellendi. Eleştirmenlerin bir kısmı, çalışan bir bilgisayarın soyut bir sembol oyunu değil, fiziksel ve nedensel bir sistem olduğunu, anlamın bu nedensel bağlantılardan doğabileceğini savunur. Bir kısmı ise "anlamak" sözcüğünün kendisinin yeterince açık tanımlanmadığını söyler.

::: tip Akılda tutun
Çince oda, doğru cevaplar vermenin anlamak için yeterli olup olmadığını sorar. Searle'ün cevabı "hayır"dır: sembolleri biçimlerine göre işlemek (sözdizimi), onların anlamını (anlambilim) kendiliğinden üretmez. Bu argüman, bir sistemin ne kadar çok iş yaptığından bağımsızdır.
:::

## Zeka ile bilinç aynı şey mi?

Çince oda tartışması, iki sorunun ayrılmasına yardım eder:

1. **Yetenek sorusu:** Bir sistem, insanın yapabildiği bilişsel işleri yapabilir mi? Bu soru dışarıdan, sınavlarla ve görevlerle sınanabilir.
2. **Deneyim sorusu:** Sistemin "içinde" bir şey hissediliyor mu? Bir şeyi anladığında ya da bir rengi gördüğünde bir deneyim yaşıyor mu? Bu sorunun dışarıdan nasıl sınanacağı bile belli değildir. Felsefeci David Chalmers, 1995'teki bir makalesinde öznel deneyimin nasıl ortaya çıktığı sorusuna **bilincin zor problemi** (**hard problem of consciousness**) adını verdi.

Bugünkü yapay zeka araştırmalarının çoğu, özellikle [Yapay genel zeka (AGI)](./agi) konusundaki tanımlar, yalnızca birinci soruyla ilgilenir. Genel zeka, bir **yetenek** hedefi olarak tanımlanır. Bir sistemin bilinçli olup olmadığı ise ayrı ve hala açık bir felsefi sorudur. Bu iki soruyu karıştırmak, tartışmaların çoğunun neden çıkmaza girdiğini açıklar: biri "bu sistem her işi yapabiliyor" der, öteki "ama hiçbir şey anlamıyor" der ve ikisi farklı sorulara cevap veriyordur.

::: tip Akılda tutun
"Bu sistem ne yapabilir?" ile "bu sistem bir şey deneyimliyor mu?" farklı sorulardır. Genel zekayla ilgili güncel tanımların çoğu yalnızca birinci soruyu sorar.
:::

## Genel zekaya önerilen yollar

Genel zekanın mümkün olup olmadığını bilmiyoruz. Ama yetmiş yılda nasıl kurulabileceğine dair birkaç büyük fikir önerildi:

- **Bütünleşik bilişsel mimariler:** İnsan zihninin bir kuramını, algılamadan belleğe ve karar vermeye kadar bütün bileşenleriyle tek bir program olarak kurmak. 1980'lerden beri geliştirilen Soar mimarisi bunun bilinen bir örneğidir. Bu yaklaşım [Ajan mimarileri](./agent-architectures) konusundaki fikirlerle akrabadır.
- **Öğrenme ve ölçekleme:** Genel bir öğrenme yöntemini yeterince büyük veri ve hesaplama ile çalıştırmak. Büyük dil modellerinin başarısı bu yaklaşıma güç kazandırdı ([Yapay zekanın evrimi](./evolution)).
- **Bedenlenmiş zeka:** Zekanın, fiziksel bir dünyada algılayıp eylemde bulunan bir beden olmadan gelişemeyeceğini savunan görüş. Bu görüşe göre genel zeka, robotlarla ve gerçek dünyayla etkileşimle kurulmalıdır ([Otonom sistemler](./autonomous-systems)).
- **Karma yaklaşımlar:** Öğrenen modelleri, sembolik akıl yürütme, arama ve planlama ile birleştirmek ([Sembolik yapay zeka](./symbolic-ai), [Bağlantıcı yapay zeka](./connectionist-ai)).

Bu yolların hangisinin, ya da hangi bileşiminin işe yarayacağı, bugün araştırmanın en büyük açık sorularından biridir.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| genel yapay zeka | general AI | İnsan gibi çok farklı işleri öğrenip yapabilen makine fikri |
| sağduyu | common sense | Herkesin bildiği sayısız gündelik gerçek |
| taklit oyunu | imitation game | Turing'in 1950'de önerdiği, bugün Turing testi denen düzenek |
| sorgucu | interrogator | Taklit oyununda makineyi bulmaya çalışan kişi |
| toplam Turing testi | total Turing test | Fiziksel dünyadaki becerileri de sınayan genişletilmiş test |
| zayıf yapay zeka | weak AI | Searle'e göre bilgisayarın zihni incelemek için bir araç, bir benzetim olduğu görüşü |
| güçlü yapay zeka | strong AI | Searle'e göre doğru programlanmış bilgisayarın gerçek bir zihin olduğu iddiası |
| düşünce deneyi | thought experiment | Yalnızca hayal edilerek bir iddiayı sınayan senaryo |
| Çince oda | Chinese room | Searle'ün güçlü yapay zekaya karşı önerdiği düşünce deneyi (1980) |
| sözdizimi | syntax | Sembollerin biçimi ve kurallara göre işlenmesi |
| anlambilim | semantics | Sembollerin anlamı |
| sistem cevabı | systems reply | Anlayanın odadaki kişi değil bütün sistem olduğu itirazı |
| bilincin zor problemi | hard problem of consciousness | Öznel deneyimin nasıl ortaya çıktığı sorusu |

## Özet

::: tip Özet
- Genel yapay zeka, insan gibi çok farklı işleri öğrenebilen bir makine fikridir. "Genel" sözcüğü yeteneğin genişliğini ve yeni görevlere taşınabilirliğini anlatır.
- Yapay zeka bu hedefle doğdu: Dartmouth önerisi, Genel Problem Çözücü ve McCarthy'nin sağduyu çağrısı. Ama alan 1970'lerden sonra dar problemlere yöneldi.
- Turing 1950'de "makineler düşünebilir mi?" sorusunu taklit oyunuyla değiştirdi. Test ölçülebilir ve geniştir, ama insana benzerliği ölçtüğü, yalnızca dile baktığı ve yanıltmaya dayandığı için eleştirilir.
- 2025'teki bir deneyde GPT-4.5, beş dakikalık üç katılımcılı testlerde zamanın yüzde 73'ünde insan sanıldı. Bu, testi geçmenin genel zeka anlamına gelip gelmediği tartışmasını kapatmadı.
- Searle 1980'de zayıf yapay zekayı (bilgisayar zihnin benzetimidir) güçlü yapay zekadan (doğru program gerçek bir zihindir) ayırdı. Bu ayrım, dar–genel ayrımından farklı bir eksendir.
- Çince oda deneyine göre sözdizimi anlambilim için yeterli değildir. Sistem, robot ve beyin benzetimi cevapları bu sonuca itiraz eder. Tartışma sürüyor.
- Yetenek sorusu ("ne yapabilir?") ile deneyim sorusu ("bir şey hissediyor mu?") ayrı sorulardır. Güncel AGI tanımları büyük ölçüde yalnızca birincisiyle ilgilenir.
:::

## Kaynaklar

- [Stanford Encyclopedia of Philosophy: The Turing Test](https://plato.stanford.edu/entries/turing-test/)
- [Stanford Encyclopedia of Philosophy: The Chinese Room Argument](https://plato.stanford.edu/entries/chinese-room/)
- [Wikipedia: Computing Machinery and Intelligence](https://en.wikipedia.org/wiki/Computing_Machinery_and_Intelligence)
- [Jones ve Bergen: Large Language Models Pass the Turing Test (arXiv, 2025)](https://arxiv.org/abs/2503.23674)
- [Wikipedia: Eugene Goostman](https://en.wikipedia.org/wiki/Eugene_Goostman)
- [Python belgeleri: dict.get](https://docs.python.org/3/library/stdtypes.html#dict.get)
