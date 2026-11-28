---
title: Yapay zeka etiği (AI Ethics)
description: Yapay zeka etiğinin ana soruları; önyargının kaynakları ve önyargı döngüsü, adilliğin birbiriyle çelişen tanımları ve COMPAS tartışması, mahremiyet, şeffaflık, hesap verebilirlik, kötüye kullanım, toplumsal etkiler, uzun vadeli risk tartışması ve uluslararası etik ilkeler.
---

# Yapay zeka etiği (AI Ethics)

Bir yapay zeka sistemi bir kişinin krediye, işe ya da tedaviye erişimini etkilediğinde, "doğru çalışıyor mu?" sorusu tek başına yetmez. "Adil mi, kimseye haksızlık ediyor mu, bir hata olunca kim sorumlu?" soruları da sorulmalıdır. Bu sayfa yapay zeka etiğinin ana sorularını gerçek örneklerle tanıtır ve bu soruların neden her zaman tek bir doğru cevabı olmadığını gösterir.

::: info Bu konuda
- Etik nedir, yapay zeka neden yeni etik sorular doğurur?
- Önyargının kaynakları ve kendini besleyen önyargı döngüsü
- Adilliğin birden çok tanımı: COMPAS tartışması ve küçük bir Python örneği
- Mahremiyet, şeffaflık ve hesap verebilirlik
- Kötüye kullanım, toplumsal etkiler ve uzun vadeli risk tartışması
- Uluslararası etik ilkeler: OECD ve UNESCO
- Etik bir soruyu adım adım düşünmek
:::

## Etik nedir, yapay zeka neden yeni sorular doğurur?

**Etik** (**ethics**), neyin doğru ya da yanlış, adil ya da haksız olduğunu inceleyen felsefe dalıdır. Yalan söylememek, başkasına zarar vermemek, insanlara eşit davranmak gibi ilkeler etik sorulardır. **Yapay zeka etiği** (**AI ethics**) bu soruları yapay zeka sistemlerinin tasarımına, kullanımına ve etkilerine uygular.

İnsanlar da önyargılı kararlar verir, verilerimizi kötüye kullanabilir, hata yapabilir. O halde yapay zeka neden ayrı bir etik konu? Üç özelliği soruları keskinleştirir:

1. **Ölçek:** Önyargılı bir memur günde birkaç kişiyi etkiler. Önyargılı bir model, aynı hatayı milyonlarca kişiye aynı anda ve fark edilmeden uygular.
2. **Opaklık:** Bir insan karar vericiye "neden?" diye sorabilirsiniz. Karmaşık bir modelin bir kararı neden verdiğini, onu geliştirenler bile her zaman bilemez. Bu soruna **opaklık** (**opacity**) denir.
3. **Sorumluluğun dağılması:** Bir karar veriyi toplayan, modeli eğiten, sistemi satan ve kullanan farklı kişilerin işleri birleşince ortaya çıkar. Bir hata olduğunda sorumluluğun kimde olduğu belirsizleşebilir.

Stanford Felsefe Ansiklopedisi'nin yapay zeka ve robotik etiği maddesi (ilk yayım 2020, son kapsamlı güncelleme 2026) bu alanın ana tartışmalarını şöyle sıralar: mahremiyet, manipülasyon, opaklık, önyargı, insan ve robot etkileşimi, özerk sistemler, sorumluluk, süper zeka riskleri ve toplumsal etkiler. Bu sayfa bu tartışmaların en temel olanlarını ele alır.

<AiEthicsIssuesDiagram />

::: tip Akılda tutun
Yapay zeka yeni bir ahlak icat etmez; eski soruları ölçeğiyle, opaklığıyla ve sorumluluğu dağıtmasıyla daha acil hale getirir.
:::

## Önyargı ve adillik

**Önyargı** (**bias**), bu bağlamda bir sistemin belirli bir gruba, örneğin bir cinsiyete, etnik kökene ya da yaş grubuna, sistematik olarak farklı ve haksız davranmasıdır. **Adillik** (**fairness**) ise bu haksızlığın olmamasıdır. Bir model kimseye kötü niyet beslemez. Önyargı, modelin öğrendiği verilerden ve tasarımcıların yaptığı seçimlerden gelir.

### Önyargı nereden gelir?

**1. Geçmişin kaydı olan veri.** Makine öğrenmesi modelleri geçmiş örneklerden öğrenir. Geçmiş kararlar önyargılıysa model de bu önyargıyı öğrenir. Ekim 2018'de Reuters'ın haberine göre Amazon, 2014'ten beri geliştirdiği bir özgeçmiş değerlendirme aracını, aracın erkek adayları kayırdığı anlaşıldığı için bıraktı. Araç, şirkete son on yılda gelen özgeçmişlerle eğitilmişti ve bunların çoğu erkeklerden gelmişti. Haberlere göre araç, "women's" (kadın) sözcüğünü içeren özgeçmişlerin puanını düşürüyordu; örneğin "kadın satranç kulübü kaptanı" gibi.

**2. Eksik temsil.** Bir grup eğitim verisinde az bulunuyorsa, model o grupta daha çok hata yapar. 2018'de Joy Buolamwini ve Timnit Gebru'nun yayımladığı "Gender Shades" çalışması, üç ticari yüz analizi sisteminin cinsiyet tahmininde koyu tenli kadınlarda %34,7'ye varan hata yaptığını, açık tenli erkeklerde ise hatanın en fazla %0,8 olduğunu gösterdi. Çalışma ayrıca yaygın kullanılan iki yüz veri kümesinde açık tenli kişilerin oranının %79,6 ve %86,2 olduğunu raporladı.

**3. Ölçüm ve vekil değişkenler.** Bazen ölçmek istediğiniz şeyi doğrudan ölçemez, yerine ona yakın bir şey kullanırsınız. Buna **vekil değişken** (**proxy**) denir. "Suç işleme" yerine "tutuklanma" kaydı kullanmak buna bir örnektir. Bir bölge daha sık denetleniyorsa, orada yaşayanlar aynı davranış için daha sık tutuklanır. Model, gerçek suç oranını değil, denetimin yoğunluğunu öğrenir.

**4. Geri besleme döngüsü.** Modelin kararları yeni veriyi de şekillendirir. Bir kredi modeli bir grubu sürekli reddederse, o gruptan geri ödeme verisi hiç toplanmaz ve model kendi tahmininin yanlış olup olmadığını hiç öğrenemez:

<AiBiasLoopDiagram />

::: warning Hassas bilgiyi silmek önyargıyı silmez
"Modele cinsiyet ya da etnik köken bilgisini vermezsek adil olur" sık yapılan bir yanılgıdır. Posta kodu, okunan okul, hobiler, hatta kullanılan sözcükler bu bilgiyle güçlü biçimde ilişkili olabilir. Model, yasaklanan bilgiyi bu vekil değişkenlerden dolaylı olarak yeniden çıkarabilir. Amazon örneğinde araç, cinsiyet sütunu olmadan "women's" sözcüğünden yola çıkarak ayrım yapıyordu. Adilliği sağlamanın yolu, hassas bilgiyi körü körüne silmek değil, sonuçları gruplara göre ölçmektir.
:::

::: tip Akılda tutun
Model önyargıyı icat etmez; veriden ve tasarım seçimlerinden öğrenir. Önyargıyı bulmanın tek yolu, sonuçları gruplara ayırıp ölçmektir.
:::

### Adilliğin birden çok tanımı: COMPAS tartışması

"Adil" sözcüğü sezgisel olarak açık görünür, ama sayıya dökmeye çalışınca birden çok anlamı olduğu ortaya çıkar. Bu ayrımı en iyi gösteren tartışma COMPAS üzerinedir.

COMPAS, Northpointe şirketinin (2017'den beri equivant) geliştirdiği bir **risk değerlendirme** aracıdır. ABD'de bazı mahkemelerde bir sanığın yeniden suç işleme riskini puanlamak için kullanılır. 23 Mayıs 2016'da ProPublica, Florida'nın Broward ilçesinde 2013 ve 2014'te tutuklanan 7000'den fazla kişinin COMPAS puanlarını, sonraki iki yılda yeniden suçlanıp suçlanmadıklarıyla karşılaştıran bir analiz yayımladı. Bulgular şunlardı:

| Ölçüm | Siyahi sanıklar | Beyaz sanıklar |
| --- | --- | --- |
| Yüksek riskli denip yeniden suç işlemeyenler (yanlış alarm) | %44,9 | %23,5 |
| Düşük riskli denip yeniden suç işleyenler (gözden kaçan) | %28,0 | %47,7 |

ProPublica'ya göre araç, yeniden suç işlemeyen siyahi sanıkları beyaz sanıklara göre neredeyse iki kat sık "yüksek riskli" diye yanlış etiketliyordu. Northpointe bu analize itiraz etti. Şirketin savunması, puanların iki grupta da aynı anlama geldiğiydi: "yüksek riskli" denen bir kişinin yeniden suç işleme olasılığı, ırkından bağımsız olarak aşağı yukarı aynıydı. Buna **kalibrasyon** (**calibration**) denir.

İki taraf da kendi ölçütüne göre haklı olabilir mi? Evet, ve bunu küçük bir örnekle görebilirsiniz. Aşağıdaki kodda iki grup var, A ve B. Her kayıt üç değer tutar: grup, kişinin gerçekte yeniden suç işleyip işlemediği (1 ya da 0) ve modelin onu "yüksek riskli" deyip demediği (1 ya da 0). A grubunda olayın gerçekleşme oranı daha yüksek seçilmiştir:

```python
kayitlar = (
    [("A", 1, 1)] * 6 + [("A", 0, 1)] * 2 + [("A", 0, 0)] * 2    # A: 10 kişi, 6'sı gerçekten suç işlemiş
    + [("B", 1, 1)] * 3 + [("B", 0, 1)] * 1 + [("B", 0, 0)] * 6  # B: 10 kişi, 3'ü gerçekten suç işlemiş
)

def olc(grup):
    satirlar = [(g, t) for k, g, t in kayitlar if k == grup]   # (gerçek, tahmin) çiftleri
    yuksek = [g for g, t in satirlar if t == 1]                # "yüksek riskli" denenlerin gerçek durumu
    masumlar = [t for g, t in satirlar if g == 0]              # suç işlememiş olanlara verilen tahmin
    kesinlik = sum(yuksek) / len(yuksek)                       # yüksek denenlerin kaçı gerçekten suç işlemiş?
    yanlis_alarm = sum(masumlar) / len(masumlar)               # masumların kaçına yüksek denmiş?
    return round(kesinlik, 2), round(yanlis_alarm, 2)

print("A:", olc("A"))   # → A: (0.75, 0.5)
print("B:", olc("B"))   # → B: (0.75, 0.14)
```

Kodun yaptığı iş şudur. `olc` fonksiyonu bir grubun kayıtlarını ayırır ve iki oran hesaplar:

- **Kesinlik** (**precision**): Model "yüksek riskli" dediklerinin yüzde kaçında haklı çıktı? A'da 8 kişiye yüksek denmiş, 6'sı gerçekten suç işlemiş: 0.75. B'de 4 kişiye yüksek denmiş, 3'ü haklı çıkmış: yine 0.75. Bu ölçüte göre model iki gruba eşit davranıyor; "yüksek riskli" etiketi iki grupta da aynı anlama geliyor.
- **Yanlış alarm oranı** (**false positive rate**): Suç işlemeyenlerin yüzde kaçına haksız yere "yüksek riskli" dendi? A'da suç işlemeyen 4 kişinin 2'sine: 0.5. B'de 7 kişinin 1'ine: yaklaşık 0.14. Bu ölçüte göre A grubundaki masum bir kişi, B'dekine göre üç kattan fazla haksızlığa uğruyor.

Aynı model, bir ölçüte göre adil, diğerine göre adaletsizdir. Bu bir kodlama hatası değildir. 2016'da Jon Kleinberg, Sendhil Mullainathan ve Manish Raghavan, iki grubun gerçek olay oranları farklıysa, birkaç makul adillik koşulunun (kabaca: kalibrasyon ve iki grupta eşit hata oranları) çok özel durumlar dışında **aynı anda** sağlanamayacağını matematiksel olarak gösterdi. Benzer bir sonucu aynı dönemde Alexandra Chouldechova da yayımladı.

::: warning Adillik tek bir sayı değildir
"Bu model adil mi?" sorusunun cevabı, hangi adillik tanımını kullandığınıza bağlıdır. Gruplar arasındaki temel oranlar farklıysa, bütün tanımları aynı anda sağlamak çoğu zaman imkansızdır. Hangi tanımın öne çıkacağı teknik değil, değerlere dayalı bir karardır: masum birine haksız yere yüksek risk demek mi daha ağırdır, yoksa aynı puanın farklı gruplarda farklı anlama gelmesi mi? Bu seçim, kararlardan etkilenen insanların da sesinin duyulduğu açık bir süreçte yapılmalıdır.
:::

COMPAS tartışması bugün de sürüyor. Bazı araştırmacılar ProPublica'nın ölçütünü daha önemli bulur, bazıları kalibrasyonu. 2016'da Wisconsin Yüksek Mahkemesi Loomis davasında hakimlerin COMPAS puanlarını göz önüne alabileceğine, ama puanların sınırlılıklarını belirten uyarılarla birlikte sunulması gerektiğine karar verdi.

::: tip Akılda tutun
Bir sistemin adilliğini değerlendirirken önce "hangi anlamda adil?" diye sorun ve seçtiğiniz tanımı açıkça yazın. Tek bir ölçütün iyi görünmesi, bütün gruplara eşit davranıldığı anlamına gelmez.
:::

## Mahremiyet

**Mahremiyet** (**privacy**), kişinin kendisiyle ilgili bilgilerin kim tarafından, nasıl ve hangi amaçla kullanılacağı üzerindeki denetimidir. Yapay zeka mahremiyeti üç yoldan zorlar:

1. **Veri açlığı:** Büyük modeller çok büyük veri kümeleriyle eğitilir. Bu veriler çoğu zaman internetten toplanır ve içinde kişisel bilgiler bulunabilir. Bu kişilerin çoğu, verilerinin bir modeli eğitmek için kullanılacağını bilmez.
2. **Çıkarım:** Bir model, sizin hiç paylaşmadığınız bir bilgiyi paylaştıklarınızdan tahmin edebilir. Alışveriş geçmişinden bir sağlık durumunu ya da beğenilerden siyasi görüşü kestirmek buna örnektir.
3. **Gözetim:** Yüz tanıma ve konum verisi, bir kişinin nerede, ne zaman, kiminle olduğunu sürekli izlemeyi mümkün kılar.

Avrupa Birliği'nin Genel Veri Koruma Tüzüğü (GDPR, Tüzük (AB) 2016/679), 2018'den beri uygulanmaktadır. 22. maddesi, kişiye "yalnızca otomatik işlemeye dayanan" ve onun hakkında hukuki sonuç doğuran ya da onu benzer biçimde önemli ölçüde etkileyen bir karara tabi tutulmama hakkı tanır. Bu kuralın istisnaları vardır, örneğin sözleşme için gerekli olma ya da açık rıza. Ama bu istisnalarda da kişinin en azından bir insanın müdahalesini isteme, kendi görüşünü bildirme ve karara itiraz etme hakkı korunur.

::: danger Kişisel veriyi model eğitiminde kullanmak
Müşteri kayıtlarını, sağlık verilerini ya da çalışan bilgilerini bir model eğitmek için kullanmadan önce, bu kullanım için hukuki bir dayanağınız olup olmadığını kontrol edin. Ayrıca modeller eğitim verisindeki bilgileri ezberleyebilir: Aralık 2020'de yayımlanan bir çalışma, GPT-2 dil modelinden ad, telefon numarası ve e-posta adresi içeren eğitim metinlerinin birebir geri çıkarılabildiğini gösterdi. Hassas veriyi gereğinden fazla toplamamak ve mümkünse anonimleştirmek, sızıntı riskini baştan azaltır.
:::

::: tip Akılda tutun
Mahremiyet yalnızca "verim gizli mi?" sorusu değildir. "Verimden benim hakkımda ne çıkarılabilir ve bununla ne yapılır?" sorusu da mahremiyet sorusudur.
:::

## Şeffaflık ve açıklanabilirlik

**Şeffaflık** (**transparency**), bir yapay zeka sistemi hakkında insanların bilmesi gerekenlerin açıkça paylaşılmasıdır: bir sistemle etkileşime girdiğinizi bilmek, sistemin hangi verilerle eğitildiğini, neyi yapıp neyi yapamayacağını öğrenmek. **Açıklanabilirlik** (**explainability**) ise tek bir kararın neden verildiğini anlaşılır biçimde anlatabilmektir.

Bu iki özellik, diğer etik değerlerin ön koşuludur. Bir kararın neden verildiğini bilmezseniz, önyargılı olup olmadığını da anlayamaz, itiraz da edemezsiniz. Bir modelin kararının nasıl açıklanacağı [Açıklanabilir yapay zeka](./explainable-ai) konusunda ayrıntılı anlatılır.

::: tip Akılda tutun
Açıklanamayan bir karar denetlenemez, denetlenemeyen bir karara da itiraz edilemez. Şeffaflık diğer etik ilkelerin kapısıdır.
:::

## Hesap verebilirlik

**Hesap verebilirlik** (**accountability**), bir sistemin yol açtığı sonuçlardan birilerinin sorumlu tutulabilmesi ve bu sonuçları açıklamak zorunda olmasıdır. Bir otomatik karar yanlış çıktığında şu kişilerden hangisi sorumludur?

- Veriyi toplayan ve etiketleyen ekip
- Modeli tasarlayan ve eğiten geliştirici
- Sistemi satın alıp kendi işinde kullanan kurum
- Sistemin önerisini onaylayan çalışan

Sorumluluk bu kadar çok kişiye dağıldığında herkes bir başkasını işaret edebilir. Felsefede buna **sorumluluk boşluğu** (**responsibility gap**) denir. Hesap verebilirliği sağlamanın yolu, sorumluluğu baştan açıkça dağıtmaktır: kim neyi onayladı, hangi sürüm hangi veriyle eğitildi, kim hangi kararı verdi, bunların hepsinin kaydı tutulur. Bu kayıtların nasıl tutulduğunu [Sorumlu yapay zeka](./responsible-ai) konusunda, yasaların sorumluluğu nasıl dağıttığını [Yapay zeka yönetişimi](./governance) konusunda göreceksiniz.

::: warning "Kararı algoritma verdi" bir mazeret değildir
Bir kurum yapay zeka kullanarak karar verdiğinde, karar yine o kurumundur. Bir sistemi kullanmayı seçen kişi ya da kurum, onun sonuçlarından da sorumludur. Yapay zekayı sorumluluğu üzerinden atmanın bir yolu olarak görmek, hem etik hem de çoğu hukuk düzeninde yasal açıdan yanlıştır.
:::

## Güvenlik ve kötüye kullanım

Bir yapay zeka sistemi doğru çalışsa bile kötü amaçla kullanılabilir. Bu riskler iki gruba ayrılır:

- **Kötüye kullanım** (**misuse**): Sistemin bilerek zarar vermek için kullanılması. Bir kişinin sesini ya da görüntüsünü taklit eden sahte içerikler, yani **deepfake**'ler, dolandırıcılıkta ve dezenformasyonda kullanılabilir. Gerçek kişilerin rızası olmadan müstehcen görüntülerinin üretilmesi de bu gruba girer. AB, 2026'da kabul ettiği bir değişiklikle bu tür içerik üreten yapay zeka sistemlerini 2 Aralık 2026'dan itibaren yasak uygulamalar listesine ekledi.
- **Saldırılara açıklık**: Sistemin kendisinin kandırılması. Görüntü tanıma modelleri, insan gözünün fark etmeyeceği küçük değişikliklerle yanıltılabilir. Dil modelleri, özenle yazılmış talimatlarla kendi kurallarının dışına çıkarılmaya çalışılabilir.

::: danger Sahte içerik ve kimlik taklidi
Ses ve görüntü üretme araçları, tanıdığınız birinin sesiyle sizi arayan sahte bir telefon görüşmesini mümkün kılar. Para ya da kişisel bilgi isteyen bir sesli mesaj ya da video, ne kadar gerçek görünürse görünsün, başka bir kanaldan (örneğin kişiyi bildiğiniz numaradan arayarak) doğrulanmalıdır.
:::

## Toplum ve emek

Yapay zekanın toplumsal etkileri, alanın en çok tartışılan ve en az uzlaşılan sorularıdır. Burada farklı görüşleri ayırarak aktarıyoruz:

- **İstihdam:** Bazı araştırmacılar yapay zekanın pek çok mesleği otomatikleştirip işsizliği artıracağını öngörür. Bazıları ise geçmişteki teknolojik dönüşümlerde olduğu gibi bazı işlerin kaybolup yenilerinin ortaya çıkacağını, asıl etkinin işlerin içeriğinde olacağını savunur. Etkinin büyüklüğü ve hızı üzerinde bir uzlaşma yoktur.
- **Güç yoğunlaşması:** Büyük modelleri eğitmek çok büyük veri, hesaplama gücü ve sermaye gerektirir. Bu, gücün az sayıda şirkette ve ülkede toplanabileceği endişesini doğurur. Öte yandan açık kaynaklı modellerin bu yoğunlaşmayı azalttığı da savunulur.
- **Bilgi ortamı:** Ucuz ve hızlı metin, görüntü ve video üretimi, yanıltıcı içeriğin yayılmasını kolaylaştırabilir. Aynı araçlar yanıltıcı içeriği tespit etmek için de kullanılır.
- **Çevre:** Büyük modellerin eğitimi ve çalıştırılması önemli miktarda enerji ve su tüketir. Bu tüketimin toplam içindeki payı ve nasıl hesaplanması gerektiği tartışma konusudur.

::: tip Akılda tutun
Toplumsal etkiler hakkındaki iddiaları okurken "bu bir ölçüm mü, bir öngörü mü?" diye sorun. Öngörüler ne kadar kesin bir dille yazılırsa yazılsın, gelecek hakkında birer tahmindir.
:::

## Uzun vadeli riskler tartışması

Etik tartışmalar yalnızca bugünkü sistemlerle sınırlı değildir. Bir grup araştırmacı, insan düzeyini aşan sistemler geliştirilirse bunların insan değerleriyle uyumlu kalmasının nasıl sağlanacağını sorar. Bir sistemin hedeflerini ve davranışını insanların gerçekten istediğiyle uyumlu hale getirme problemine **hizalama** (**alignment**) denir. Bu kavramlar [Yapay genel zeka (AGI)](./agi) ve [Yapay süper zeka (ASI)](./asi) konularında ele alınır.

Başka bir grup ise bu tartışmanın, bugün gerçek insanlara zarar veren önyargı, gözetim ve emek sorunlarının önüne geçtiğini savunur. İki taraf arasında, kaynakların ve dikkatin nereye yönlendirileceği konusunda canlı bir tartışma vardır. Pek çok kişi de iki tür riskin birlikte ele alınabileceğini düşünür.

::: tip Akılda tutun
Bugünkü zararlar ve gelecekteki riskler hakkındaki tartışma, "hangisi gerçek?" sorusundan çok "öncelik neye verilmeli?" sorusudur. İki tarafın argümanını da kendi kaynaklarından okumak, sağlıklı bir görüş oluşturmanın en iyi yoludur.
:::

## Uluslararası etik ilkeler

Bu soruların ortak bir zemine oturtulması için uluslararası kuruluşlar ilkeler yayımladı. En çok başvurulan ikisi şunlardır:

**OECD Yapay Zeka İlkeleri.** İlk olarak Mayıs 2019'da kabul edildi ve Mayıs 2024'te, özellikle üretken yapay zekanın getirdiği sorular (güvenlik, mahremiyet, fikri mülkiyet ve bilgi bütünlüğü) dikkate alınarak güncellendi. Beş değer temelli ilke içerir:

1. Kapsayıcı büyüme, sürdürülebilir kalkınma ve refah
2. İnsan hakları ve demokratik değerler, adillik ve mahremiyet dahil
3. Şeffaflık ve açıklanabilirlik
4. Sağlamlık, emniyet ve güvenlik
5. Hesap verebilirlik

**UNESCO Yapay Zeka Etiği Tavsiyesi.** Kasım 2021'de UNESCO'nun 193 üye devleti tarafından kabul edildi. UNESCO bunu yapay zeka etiği konusundaki ilk küresel standart olarak tanımlar. Dört temel değer (insan hakları ve onuru, barışçıl ve adil toplumlar, çeşitlilik ve kapsayıcılık, çevrenin gelişmesi) ve on ilke üzerine kuruludur. İlkeler arasında orantılılık ve zarar vermeme, mahremiyet, şeffaflık ve açıklanabilirlik, insan gözetimi, sorumluluk ve hesap verebilirlik ile adillik ve ayrımcılık yapmama yer alır.

İki belge de bağlayıcı bir yasa değildir; devletlere ve kurumlara yön gösterir. Bu ilkelerin günlük geliştirme işine nasıl dönüştürüldüğü [Sorumlu yapay zeka](./responsible-ai) konusunun, bağlayıcı kurallara nasıl dönüştüğü ise [Yapay zeka yönetişimi](./governance) konusunun konusudur.

::: warning İlke yayımlamak uygulamak demek değildir
Pek çok kurum "adil, şeffaf ve hesap verebilir yapay zeka" ilkeleri yayımlar. Ama bu ilkeler ölçülebilir hedeflere, sorumlu kişilere ve denetim süreçlerine dönüştürülmezse kağıt üzerinde kalır. Bir kurumun etik ilkelerini değerlendirirken metnin kendisine değil, "bu ilke hangi somut kontrolle, kim tarafından uygulanıyor?" sorusunun cevabına bakın.
:::

## Etik bir soruyu nasıl düşünürsünüz?

Etik sorular çoğu zaman tek bir doğru cevaba sahip değildir. Ama düşünmeyi düzenleyen birkaç soru, önemli bir noktayı gözden kaçırmanızı önler. Bir yapay zeka sistemi tasarlarken, satın alırken ya da değerlendirirken şu soruları sırayla sorun:

1. **Kim etkileniyor?** Sistemin kararları kimin hayatına dokunuyor? Bu kişiler arasında savunmasız gruplar var mı?
2. **Ne ters gidebilir?** En kötü hata nedir ve bedelini kim öder?
3. **Gruplar arasında fark var mı?** Hata oranları cinsiyete, yaşa ya da kökene göre değişiyor mu? Hangi adillik tanımını kullanıyorsunuz?
4. **Etkilenen kişi ne biliyor?** Bir yapay zeka sistemiyle muhatap olduğunu biliyor mu? Karara itiraz edebiliyor mu?
5. **Kim sorumlu?** Bir hata olduğunda kimin düzelteceği ve kimin hesap vereceği belli mi?
6. **Gerekli mi?** Aynı amaca daha az riskli bir yolla ulaşılabilir mi?

::: tip Akılda tutun
Yapay zeka etiği hazır cevaplar listesi değil, doğru soruları doğru zamanda sorma alışkanlığıdır. Soruları geliştirmenin başında sormak, sonunda sormaktan çok daha ucuzdur.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Etik | Ethics | Neyin doğru, yanlış, adil ya da haksız olduğunu inceleyen felsefe dalı. |
| Önyargı | Bias | Bir sistemin belirli bir gruba sistematik olarak farklı ve haksız davranması. |
| Adillik | Fairness | Sistemin gruplar arasında haksız fark gözetmemesi; birden çok ölçülebilir tanımı vardır. |
| Vekil değişken | Proxy | Ölçülmek isteneni dolaylı olarak temsil eden, onunla ilişkili değişken. |
| Kalibrasyon | Calibration | Aynı puanın farklı gruplarda aynı olasılığa karşılık gelmesi. |
| Kesinlik | Precision | "Var" denenlerin yüzde kaçının gerçekten "var" olduğu. |
| Yanlış alarm oranı | False positive rate | Gerçekte "yok" olanların yüzde kaçına "var" dendiği. |
| Opaklık | Opacity | Bir sistemin iç işleyişinin ve kararlarının gerekçesinin görülememesi. |
| Mahremiyet | Privacy | Kişinin kendi bilgilerinin kullanımı üzerindeki denetimi. |
| Şeffaflık | Transparency | Bir sistem hakkında bilinmesi gerekenlerin açıkça paylaşılması. |
| Hesap verebilirlik | Accountability | Sonuçlardan birilerinin sorumlu tutulabilmesi ve açıklama yapmak zorunda olması. |
| Sorumluluk boşluğu | Responsibility gap | Sorumluluk dağıldığı için hiç kimsenin sorumlu tutulamaması durumu. |
| Hizalama | Alignment | Bir sistemin hedeflerinin insanların gerçekten istediğiyle uyumlu hale getirilmesi. |

## Özet

::: tip Özet
- Yapay zeka eski etik soruları ölçeği, opaklığı ve sorumluluğu dağıtmasıyla daha acil hale getirir.
- Önyargı geçmiş kararlardan, eksik temsilden, vekil değişkenlerden ve geri besleme döngülerinden gelir. Hassas bilgiyi silmek önyargıyı silmez.
- Adilliğin birden çok tanımı vardır. Gruplar arasındaki temel oranlar farklıysa kalibrasyon ve eşit hata oranları çoğu zaman aynı anda sağlanamaz.
- COMPAS tartışması, aynı aracın bir ölçüte göre adil, diğerine göre adaletsiz görünebileceğini gösterir. Hangi tanımın seçileceği bir değer kararıdır.
- Mahremiyet, yalnızca verinin gizliliği değil, veriden ne çıkarıldığı ve bununla ne yapıldığı sorusudur. GDPR'ın 22. maddesi yalnızca otomatik kararlara karşı bir koruma getirir.
- Hesap verebilirlik için sorumluluk baştan açıkça dağıtılmalı ve kayıt tutulmalıdır. "Kararı algoritma verdi" bir mazeret değildir.
- Toplumsal etkiler ve uzun vadeli riskler hakkında uzlaşma yoktur. Ölçümle öngörüyü ayırarak okuyun.
- OECD (2019, güncelleme 2024) ve UNESCO (2021) ilkeleri ortak bir zemin sunar ama bağlayıcı değildir.
:::

## Kaynaklar

- [Stanford Encyclopedia of Philosophy: Ethics of Artificial Intelligence and Robotics](https://plato.stanford.edu/entries/ethics-ai/)
- [ProPublica (2016): Machine Bias](https://www.propublica.org/article/machine-bias-risk-assessments-in-criminal-sentencing)
- [Kleinberg, Mullainathan ve Raghavan (2016): Inherent Trade-Offs in the Fair Determination of Risk Scores](https://arxiv.org/abs/1609.05807)
- [Buolamwini ve Gebru (2018): Gender Shades](https://proceedings.mlr.press/v81/buolamwini18a.html)
- [OECD.AI: OECD AI Principles](https://oecd.ai/en/ai-principles)
- [UNESCO: Recommendation on the Ethics of Artificial Intelligence](https://www.unesco.org/en/artificial-intelligence/recommendation-ethics)
