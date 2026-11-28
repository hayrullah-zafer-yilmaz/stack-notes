---
title: Yapay zeka uygulamaları (AI Applications)
description: Yapay zekanın sağlık, ulaşım, dil, görüntü, finans, öneri sistemleri, oyun ve bilimdeki kullanımları; her alanın arkasındaki teknikler, küçük bir Python öneri sistemi, bir uygulamanın yaşam döngüsü, hata türleri ve yapay zekanın doğru araç olmadığı durumlar.
---

# Yapay zeka uygulamaları (AI Applications)

Yapay zeka bugün çoğu zaman fark edilmeden çalışır: e-posta kutunuzdaki spam filtresinde, haritanın önerdiği rotada, bankanın şüpheli bir harcamayı durdurmasında. Bu sayfa, yapay zekanın hangi alanlarda kullanıldığını ve her alanda bu bölümde öğrendiğiniz hangi tekniklerin iş gördüğünü anlatır. Sonunda bir uygulamanın fikirden kullanıma nasıl ilerlediğini ve yapay zekanın ne zaman doğru araç olmadığını göreceksiniz.

::: info Bu konuda
- Bir uygulamayı "yapay zeka uygulaması" yapan nedir?
- Sağlık, ulaşım, dil, görüntü ve finans alanlarından örnekler
- Öneri sistemleri ve küçük bir Python örneği
- Oyunlar ve bilimsel keşif
- Bir uygulamanın yaşam döngüsü: problemden izlemeye
- Hata türleri: yanlış alarm ve gözden kaçan vaka
- Yapay zekanın doğru araç olmadığı durumlar
:::

## Bir uygulamayı "yapay zeka uygulaması" yapan nedir?

Bir bilgisayar programı, insanın yaparken zeka kullandığı bir işi üstlendiğinde ona genellikle yapay zeka uygulaması denir. Bu işler birkaç türe ayrılır:

- **Algılama:** Bir fotoğrafta ne olduğunu görmek, bir ses kaydındaki sözcükleri tanımak.
- **Dil:** Bir metni anlamak, özetlemek, başka bir dile çevirmek, soruya cevap yazmak.
- **Karar ve tahmin:** Bir işlemin dolandırıcılık olup olmadığına, bir hastanın hangi tetkike ihtiyaç duyduğuna karar vermek.
- **Planlama ve arama:** Bir yerden başka bir yere en kısa yolu bulmak, yüzlerce teslimatı en az yakıtla sıralamak.

Bugün kullanılan uygulamaların hemen hepsi **dar yapay zekadır** (**narrow AI**): her biri tek bir işte iyidir, başka bir işe kendiliğinden geçemez. Çeviri yapan bir model satranç oynayamaz; satrançta dünya şampiyonunu yenen bir program bir fotoğraftaki kediyi tanıyamaz. Bu ayrımın ayrıntısı [Dar yapay zeka](./narrow-ai) konusundadır.

Bir uygulamanın arkasında çoğu zaman birden fazla teknik birlikte çalışır. Bu bölümde gördüğünüz teknikler uygulamalarda şu yerlerde karşınıza çıkar:

| Teknik | Bölümdeki konusu | Tipik uygulama |
| --- | --- | --- |
| Arama ve sezgisel arama | [A* araması](./a-star-search), [Sezgisel arama](./heuristic-search) | Harita uygulamasında rota bulma, oyunlarda hamle seçme |
| Kısıt sağlama | [Kısıt sağlama](./constraint-satisfaction) | Ders programı, vardiya çizelgesi, uçuş ekibi planı |
| Planlama | [Planlama sistemleri](./planning-systems) | Depo robotlarının görev sırası, lojistik |
| Kural tabanlı sistemler | [Kural tabanlı sistemler](./rule-based-systems), [Uzman sistemler](./expert-systems) | Sigorta başvurusu ön kontrolü, ilaç etkileşimi uyarısı |
| Bilgi grafları | [Bilgi grafları](./knowledge-graphs) | Arama motorlarının bilgi kutuları, ürün katalogları |
| Ajanlar | [Akıllı ajanlar](./intelligent-agents), [Özerk sistemler](./autonomous-systems) | Sürücüsüz araç, robot süpürge, sohbet asistanı |
| Makine öğrenmesi | [İstatistiksel yapay zeka](./statistical-ai), [Bağlantıcı yapay zeka](./connectionist-ai) | Spam filtresi, görüntü tanıma, çeviri, öneri |

Tablonun son satırı bugün en geniş yeri kaplar. **Makine öğrenmesi** (**machine learning**), programa kuralları tek tek yazmak yerine örneklerden öğrenmesini sağlayan yaklaşımdır. **Derin öğrenme** (**deep learning**) ise makine öğrenmesinin, çok katmanlı **yapay sinir ağları** (**neural network**) kullanan koludur. Görüntü, ses ve dil uygulamalarındaki büyük ilerlemenin çoğu 2010'lardan bu yana derin öğrenmeden gelir.

<AiApplicationAreasDiagram />

::: tip Akılda tutun
Bir yapay zeka uygulaması tek bir sihirli teknik değildir. Çoğu zaman algılama, öğrenme, arama ve kurallar bir arada çalışır. Bir uygulamayı anlamak için önce "bu sistem hangi işi üstleniyor?" diye sorun.
:::

## Sağlık

Sağlık, yapay zekanın en umut verici ve aynı zamanda en dikkat isteyen alanlarından biridir. Hatanın bedeli bir insanın sağlığı olabilir.

### Tıbbi görüntü analizi

Röntgen, tomografi ve MR görüntüleri, derin öğrenme modellerinin iyi olduğu türden verilerdir: çok sayıda örnek vardır ve uzmanların koyduğu tanılar etiket olarak kullanılabilir. Bir model, binlerce etiketli göğüs röntgeninden öğrenip yeni bir görüntüde şüpheli bir bölgeyi işaretleyebilir.

ABD Gıda ve İlaç Dairesi (FDA), ülkede pazarlanmasına izin verilen yapay zeka destekli tıbbi cihazların bir listesini yayımlar ve düzenli olarak günceller. Bu listedeki cihazların büyük çoğunluğu radyoloji alanındadır. FDA, listenin bütün yapay zeka destekli cihazları kapsamadığını da açıkça belirtir.

Bu sistemlerin çoğu karar vermez, karar **destekler**: hekimin dikkatini bir bölgeye çeker, son sözü yine hekim söyler. Bu düzene "insan döngüde" denir ve [Sorumlu yapay zeka](./responsible-ai) konusunda ayrıntılı anlatılır.

::: warning Testte başarılı olmak klinikte başarılı olmak demek değildir
Bir model, eğitildiği hastanenin cihazlarıyla çekilmiş görüntülerde çok iyi sonuç verip başka bir hastanenin cihazlarında belirgin biçimde kötüleşebilir. Görüntünün çözünürlüğü, hasta profili ya da çekim alışkanlıkları değişince model, öğrendiği örüntüleri bulamaz. Bu yüzden tıbbi bir modelin başarısı, eğitim verisinden bağımsız ve gerçek kullanım koşullarına benzeyen verilerle ölçülmelidir.
:::

### Protein yapısı tahmini

Bir proteinin işlevi, büyük ölçüde üç boyutlu katlanma biçimine bağlıdır. Bu biçimi deneyle bulmak aylar, bazen yıllar sürebilir. DeepMind'ın geliştirdiği AlphaFold 2, Kasım 2020'de protein yapısı tahmini yarışması CASP14'ü kazandı. 2022'de yaklaşık 200 milyon proteinin tahmini yapısı açık bir veri tabanında yayımlandı. 2024 Nobel Kimya Ödülü'nün yarısı bu çalışma nedeniyle Demis Hassabis ve John Jumper'a, diğer yarısı hesaplamalı protein tasarımı için David Baker'a verildi.

Bu örnek, yapay zekanın yalnızca günlük işleri otomatikleştirmediğini, bilimsel keşfi de hızlandırabildiğini gösterir.

::: tip Akılda tutun
Sağlıkta yapay zeka çoğunlukla hekimin yerine geçmez, ona yardım eder. Bir sağlık modelini değerlendirirken "hangi hastalarda, hangi cihazlarda, kimin denetiminde test edildi?" diye sorun.
:::

## Ulaşım ve lojistik

### Rota bulma

Harita uygulamaları, yol ağını bir **graf** olarak görür: kavşaklar **düğüm**, yollar **kenar**, yolculuk süresi de kenarın **maliyetidir**. En kısa ya da en hızlı yolu bulmak bir arama problemidir. Bu bölümde gördüğünüz [A* araması](./a-star-search), hedefe kuş uçuşu uzaklık gibi bir tahmin kullanarak aramayı hedefe doğru yönlendirir ve gereksiz yolları denemez. Gerçek uygulamalar milyonlarca düğümlük haritalarda çalıştığı için A*'ın üzerine kurulu, haritayı önceden işleyen hızlandırma teknikleri de kullanır. Ama temel fikir aynıdır.

Lojistik şirketleri ise "yüzlerce paketi hangi araç, hangi sırayla dağıtsın?" sorusunu çözer. Bu soru hem arama hem [kısıt sağlama](./constraint-satisfaction) problemidir: her aracın kapasitesi, her teslimatın zaman aralığı ve sürücülerin çalışma saatleri birer kısıttır.

### Sürücüsüz araçlar

Sürücüsüz bir araç, [özerk sistemin](./autonomous-systems) en bilinen örneğidir. Bir [akıllı ajan](./intelligent-agents) gibi çalışır:

1. **Algılar:** Kameralar, radar ve lidar (lazerle uzaklık ölçen algılayıcı) çevredeki araçları, yayaları ve şeritleri görür.
2. **Tahmin eder:** Yandaki aracın birkaç saniye sonra nerede olacağını kestirir.
3. **Planlar:** Hangi şeritte, hangi hızla gideceğine karar verir.
4. **Eyler:** Direksiyonu, gazı ve freni yönetir.

Waymo, Ekim 2020'de ABD'nin Phoenix bölgesinde, araçta güvenlik sürücüsü bulunmadan halka açık bir taksi hizmeti başlatan ilk şirket oldu. Sonraki yıllarda hizmet başka ABD şehirlerine de yayıldı.

::: danger Güvenlik kritik sistemler
Bir sürücüsüz aracın hatası can kaybına yol açabilir. Bu tür sistemlerde "çoğu zaman doğru çalışıyor" yeterli değildir; nadir görülen durumlar (yolda beklenmedik bir nesne, olağan dışı bir trafik işareti, yoğun sis) ayrıca test edilmelidir. Bu sistemler bu yüzden hem kapsamlı testlerden hem de yasal düzenlemelerden geçer. Bu düzenlemelerin genel çerçevesi [Yapay zeka yönetişimi](./governance) konusundadır.
:::

::: tip Akılda tutun
Ulaşımdaki yapay zeka, bu bölümün iki büyük fikrini birleştirir: dünyayı algılayan ve öğrenen modeller ile o bilgiye göre yol arayan ve plan yapan algoritmalar.
:::

## Dil

### Makine çevirisi

Makine çevirisi, yapay zekanın en eski hedeflerinden biridir ve tarihi yaklaşımların değişimini iyi özetler. Google Çeviri, 2007'den itibaren istatistiksel makine çevirisi kullanıyordu: çok sayıda insan çevirisinden, hangi sözcük öbeğinin hangisine karşılık geldiğinin olasılıklarını çıkarıyordu. Kasım 2016'da Google, yapay sinir ağı tabanlı çeviri sistemine (GNMT) geçti. Yeni sistem ilk olarak sekiz dil çiftinde devreye alındı. Kural tabanlı yaklaşımdan istatistiğe, oradan derin öğrenmeye geçişin nedenleri [Yapay zekanın evrimi](./evolution) konusunda anlatılır.

### Büyük dil modelleri ve sohbet asistanları

**Büyük dil modeli** (**LLM**, **large language model**), çok büyük miktarda metinle eğitilmiş ve bir metnin devamını tahmin ederek yeni metin üreten bir yapay sinir ağıdır. OpenAI'ın 30 Kasım 2022'de yayımladığı ChatGPT, bu modelleri geniş kitlelere tanıttı. Bugün bu tür modeller metin özetleme, e-posta taslağı yazma, programlama yardımı, müşteri hizmetleri ve eğitim gibi pek çok işte kullanılıyor.

Bu modeller bir soruya akıcı ve kendinden emin bir dille cevap verir. Ama akıcılık, doğruluk anlamına gelmez.

::: warning Akıcı cevap doğru cevap değildir
Büyük dil modelleri bazen var olmayan bir kaynağı, yanlış bir tarihi ya da uydurma bir alıntıyı son derece inandırıcı biçimde yazabilir. Bu duruma İngilizcede **hallucination** denir; Türkçede "uydurma" ya da "halüsinasyon" diye anılır. Nedeni, modelin bir bilgi tabanından gerçek arayıp bulmaması, kendisine en olası görünen metni üretmesidir. Hukuk, sağlık ve finans gibi alanlarda bir modelin cevabını mutlaka güvenilir bir kaynakla karşılaştırın.
:::

::: tip Akılda tutun
Dil uygulamalarında model metni "anlıyormuş gibi" davranır. Ürettiği metnin doğruluğundan siz sorumlusunuz; önemli bir bilgiyi kaynağından kontrol etmeden kullanmayın.
:::

## Görüntü

**Bilgisayarlı görü** (**computer vision**), bilgisayarların görüntü ve videodan anlam çıkarmasını inceleyen alandır. Uygulamaları çok çeşitlidir:

- Telefonun yüzünüzü tanıyarak kilidi açması
- Fabrika hattında kusurlu ürünlerin kamerayla ayıklanması
- Tarımda hastalıklı yaprakların fotoğraftan tespit edilmesi
- Uydu görüntülerinden orman kaybının izlenmesi

Görüntü tanıma sistemleri, her grubu eşit doğrulukla tanımayabilir. 2018'de yayımlanan "Gender Shades" çalışması, üç ticari yüz analizi sisteminde koyu tenli kadınlardaki hata oranının %34,7'ye kadar çıktığını, açık tenli erkeklerde ise en fazla %0,8 olduğunu gösterdi. Bu örnek [Yapay zeka etiği](./ethics) konusunda ayrıntılı ele alınır.

::: danger Yüz tanıma ve mahremiyet
Yüz tanıma, bir kişiyi haberi olmadan kalabalığın içinde tanımlamayı mümkün kılar. Bu nedenle pek çok ülkede tartışmalı bir teknolojidir. Örneğin AB Yapay Zeka Yasası, kamuya açık alanlarda kolluk kuvvetlerinin gerçek zamanlı uzaktan biyometrik tanımlama kullanmasını, dar istisnalar dışında yasaklar. Ayrıntısı [Yapay zeka yönetişimi](./governance) konusundadır.
:::

## Finans

Bankalar ve ödeme şirketleri yapay zekayı özellikle iki işte kullanır:

- **Dolandırıcılık tespiti:** Bir kartla her zaman aynı şehirde küçük alışverişler yapılırken birden başka bir ülkede büyük bir harcama yapılırsa, sistem bunu olağan dışı bulup işlemi durdurabilir. Olağan davranıştan sapmayı yakalayan bu tekniğe **anomali tespiti** (**anomaly detection**) denir.
- **Kredi değerlendirmesi:** Başvuranın gelir, borç ve ödeme geçmişine bakarak geri ödeme olasılığını tahmin eden **kredi skoru** modelleri.

Kredi kararı bir insanın hayatını doğrudan etkiler. Reddedilen bir başvuru sahibi "neden?" diye sorduğunda bir cevap almalıdır. Bir modelin kararını nasıl açıklayabileceğinizi [Açıklanabilir yapay zeka](./explainable-ai) konusunda, küçük bir kredi modeli üzerinde göreceksiniz.

::: tip Akılda tutun
Bir yapay zeka kararı insanların parasını, işini ya da özgürlüğünü etkiliyorsa, o kararın açıklanabilmesi ve itiraz edilebilmesi gerekir. Finans bu kuralın en sık uygulandığı alandır.
:::

## Öneri sistemleri

Bir video platformunun "bunu da beğenebilirsiniz" listesi, bir alışveriş sitesinin "bunu alanlar şunları da aldı" kutusu birer **öneri sistemidir** (**recommender system**). Fikir basittir: zevkleri size benzeyen kişilerin beğendiği, sizin henüz görmediğiniz şeyleri önermek. Bu yönteme **işbirlikçi filtreleme** (**collaborative filtering**) denir.

Aşağıdaki örnek, üç kişinin filmlere 1 ile 5 arasında verdiği puanları tutar. İlk adımda iki kişinin zevkinin ne kadar benzediğini ölçen bir fonksiyon yazıyoruz:

```python
puanlar = {
    "Ayse":  {"Matrix": 5, "Titanic": 1, "Interstellar": 5, "Notting Hill": 2},
    "Mehmet": {"Matrix": 4, "Titanic": 2, "Interstellar": 5, "Inception": 5},
    "Zeynep": {"Matrix": 1, "Titanic": 5, "Notting Hill": 5, "Mamma Mia": 4},
}

def benzerlik(a, b):
    ortak = set(puanlar[a]) & set(puanlar[b])   # ikisinin de izlediği filmler
    if not ortak:
        return 0.0
    fark = sum(abs(puanlar[a][f] - puanlar[b][f]) for f in ortak)
    return 1 - fark / (4 * len(ortak))          # 1: aynı zevk, 0: tam zıt

print(round(benzerlik("Ayse", "Mehmet"), 2))    # → 0.83
print(round(benzerlik("Ayse", "Zeynep"), 2))    # → 0.08
```

Fonksiyon önce iki kişinin ortak izlediği filmleri bulur. Sonra her ortak filmde puanların ne kadar farklı olduğunu toplar. Puanlar 1 ile 5 arasında olduğu için bir filmdeki fark en fazla 4 olabilir. Toplam farkı en büyük olası farka bölüp 1'den çıkarınca, 0 ile 1 arasında bir benzerlik elde ederiz. Ayşe ile Mehmet'in ortak üç filmindeki farklar 1, 1 ve 0'dır: benzerlik 1 − 2/12 ≈ 0.83. Ayşe ile Zeynep ise neredeyse zıt zevklere sahiptir.

Şimdi bu benzerliği öneri üretmek için kullanalım. Ayşe'nin izlemediği her film için, diğer kişilerin puanlarını benzerliklerine göre ağırlıklandırıp ortalamasını alıyoruz:

```python
def oner(kisi):
    tahminler = {}
    for diger in puanlar:
        if diger == kisi:
            continue
        b = benzerlik(kisi, diger)
        for film, puan in puanlar[diger].items():
            if film in puanlar[kisi]:
                continue                         # kişi bu filmi zaten izlemiş
            toplam, agirlik = tahminler.get(film, (0.0, 0.0))
            tahminler[film] = (toplam + b * puan, agirlik + b)
    sonuc = [(f, t / a, a) for f, (t, a) in tahminler.items() if a > 0]
    return sorted(sonuc, key=lambda x: x[1], reverse=True)

for film, tahmin, dayanak in oner("Ayse"):
    print(film, round(tahmin, 2), round(dayanak, 2))
# → Inception 5.0 0.83
# → Mamma Mia 4.0 0.08
```

Her satırda üç değer var: film, tahmini puan ve tahminin **dayanağı**, yani o tahmine katkı veren kişilerin benzerliklerinin toplamı. Inception'ı yalnızca Mehmet izlemiş ve 5 vermiş; Mehmet Ayşe'ye çok benzediği için bu güçlü bir öneridir. Mamma Mia'yı yalnızca Zeynep izlemiş ve 4 vermiş. Ağırlıklı ortalama tek bir kişiden geldiği için tahmin yine 4.0 çıkar. Oysa Zeynep'in zevki Ayşe'ninkine neredeyse zıttır.

::: warning Dayanağı zayıf tahmin
Yukarıdaki çıktıda Mamma Mia'nın tahmini 4.0'dır ve ilk bakışta iyi bir öneri gibi görünür. Ama bu sayı, Ayşe'ye hiç benzemeyen tek bir kişinin puanına dayanır; dayanak yalnızca 0.08'dir. Gerçek öneri sistemleri bu yüzden tahminin yanında ne kadar kanıta dayandığını da hesaba katar ve dayanağı zayıf tahminleri ya geri plana iter ya da hiç göstermez. Bir yapay zeka çıktısına bakarken "bu sonuç ne kadar veriye dayanıyor?" diye sormak, her alanda işe yarar.
:::

Gerçek platformlarda milyonlarca kullanıcı ve ürün vardır. Bu yüzden benzerlik, burada olduğu gibi tek tek karşılaştırmayla değil, makine öğrenmesiyle öğrenilen daha verimli temsillerle hesaplanır. Ama "benzer zevkler, benzer öneriler" fikri aynıdır.

::: danger Öneri sistemleri ve davranış
Öneri sistemleri genellikle tıklanma ya da izlenme süresini artırmak için ayarlanır. Bu hedef, kullanıcının uzun vadeli çıkarıyla her zaman örtüşmez. Örneğin bir sistem, insanları ekranda tutan uç ya da yanıltıcı içerikleri daha çok öne çıkarabilir. Bu etkilerin ne kadar büyük olduğu araştırmacılar arasında hala tartışılıyor. Ama bir sistemin neyi en üst düzeye çıkarmak için ayarlandığı, kullanıcıya ne göstereceğini doğrudan belirler.
:::

## Oyunlar ve bilim

Oyunlar, yapay zeka araştırmasının uzun süre en sevilen deney alanı oldu. Kuralları açık, başarısı ölçülebilir ve insanlarla karşılaştırılabilir:

- 1997'de IBM'in Deep Blue bilgisayarı, dünya satranç şampiyonu Garri Kasparov'u altı oyunluk bir maçta yendi. Deep Blue, [karar verme](./decision-making) konusunda anlatılan rakip arama fikrinin çok güçlü donanımla birleşmiş haliydi.
- 2016'da DeepMind'ın AlphaGo programı, Go ustası Lee Sedol'u beş oyunluk maçta yendi. Go'da olası hamle sayısı satrançtan çok daha fazla olduğu için, AlphaGo aramayı derin öğrenmeyle eğitilmiş değerlendirme ağlarıyla birleştirdi.

Bu tarihlerin ve diğer kilometre taşlarının ayrıntısı [Yapay zekanın tarihçesi](./history) konusundadır. Oyunlarda geliştirilen yöntemler daha sonra başka alanlara taşındı. AlphaFold'un protein yapısı tahmini, bu yolun bilimdeki en bilinen örneğidir.

## Bir uygulama nasıl kurulur?

Bir yapay zeka uygulaması bir kez yazılıp bırakılan bir program değildir. Fikir aşamasından gerçek kullanıma, oradan da sürekli bakıma uzanan bir döngüden geçer:

<AiApplicationPipelineDiagram />

1. **Problem tanımı:** Hangi kararı destekleyeceksiniz, kimin için? Başarıyı nasıl ölçeceksiniz? Bu adım [Yapay zeka ile problem çözme](./problem-solving) konusundaki "problemi tanımla" adımının aynısıdır.
2. **Veri:** Öğrenen bir sistem kuruyorsanız örnek veriye ihtiyacınız vardır. Veri nereden gelecek, temiz mi, ihtiyacınız olan bütün durumları içeriyor mu?
3. **Yöntem seçimi:** Her problem makine öğrenmesi gerektirmez. Kurallar açık ve azsa bir [kural tabanlı sistem](./rule-based-systems), problem bir yol bulma işiyse bir [arama algoritması](./search-algorithms) daha basit ve daha açıklanabilir bir çözüm olabilir.
4. **Değerlendirme:** Sistem, eğitimde hiç görmediği verilerde ne kadar iyi? Hangi hataları yapıyor?
5. **Dağıtım:** Sistem gerçek kullanıcılara açılır. Kullanıcı arayüzü, hız ve maliyet gibi sorular burada önem kazanır.
6. **İzleme:** Dünya değişir. Kullanıcıların davranışı, ürün yelpazesi ya da dolandırıcıların taktikleri değiştikçe, eğitim verisi gerçeği yansıtmaz olur. Buna **veri kayması** (**data drift**) denir. İzleme bunu fark ettiğinde sistem yeni veriyle yeniden eğitilir.

::: tip Akılda tutun
Bir yapay zeka uygulamasının ömrü dağıtımla bitmez, izlemeyle devam eder. Dünya değiştikçe model eskir.
:::

## Hata türleri: yanlış alarm ve gözden kaçan vaka

Değerlendirme adımında yalnızca "yüzde kaç doğru?" diye sormak yetmez. Bir sistemin iki farklı türde hata yapabileceğini bilmeniz gerekir:

- **Yanlış pozitif** (**false positive**, yanlış alarm): Sistem "var" der, ama yoktur. Normal bir e-posta spam klasörüne düşer.
- **Yanlış negatif** (**false negative**, gözden kaçan vaka): Sistem "yok" der, ama vardır. Spam bir e-posta gelen kutusuna düşer.

Bu iki hatanın bedeli uygulamadan uygulamaya çok farklıdır:

| Uygulama | Yanlış alarmın bedeli | Gözden kaçan vakanın bedeli | Hangisi daha ağır? |
| --- | --- | --- | --- |
| Spam filtresi | Önemli bir e-postayı kaçırırsınız | Bir reklam e-postası okursunuz | Çoğu zaman yanlış alarm |
| Kanser taraması | Gereksiz ek tetkik, endişe | Hastalık geç fark edilir | Gözden kaçan vaka |
| Dolandırıcılık tespiti | Müşterinin kartı haksız yere bloke olur | Para çalınır | İkisi de; denge gerekir |

Bir sistemi ayarlarken bu iki hata arasında bir denge kurarsınız. Sistemi daha "şüpheci" yaparsanız daha az vakayı kaçırır ama daha çok yanlış alarm verir. Doğru dengeyi algoritma değil, hatanın kime ve ne kadar zarar verdiğine bakan insanlar belirler.

::: warning "%99 doğruluk" yanıltıcı olabilir
Bir hastalık 1000 kişiden yalnızca 1'inde görülüyorsa, herkese "hasta değilsiniz" diyen bir program %99,9 doğruluğa ulaşır. Ama tek bir hastayı bile bulamaz. Nadir olayları yakalamaya çalışan sistemlerde genel doğruluk yerine, gerçek vakaların ne kadarının yakalandığına ve yanlış alarm oranına ayrı ayrı bakın.
:::

::: tip Akılda tutun
Bir yapay zeka sistemini değerlendirirken "ne sıklıkla yanılıyor?" sorusunun yanına "hangi yönde yanılıyor ve bunun bedelini kim ödüyor?" sorusunu ekleyin.
:::

## Yapay zeka ne zaman doğru araç değildir?

Yapay zeka güçlü bir araçtır, ama her problem için en iyi çözüm değildir. Şu durumlarda daha basit bir yol çoğu zaman daha iyidir:

- **Kurallar açık ve az sayıdaysa.** "Sipariş tutarı 500 TL'yi geçerse kargo ücretsiz" gibi bir kural için model eğitmek, sorunu gereksiz yere karmaşıklaştırır. Basit bir `if` deyimi hem daha hızlı hem de her zaman doğru çalışır.
- **Yeterli ve temsil edici veri yoksa.** Öğrenen bir sistem, ancak öğrendiği veri kadar iyidir. Birkaç düzine örnekle kurulmuş bir model, gerçek dünyada güvenilir sonuç vermez.
- **Her kararın gerekçesi kesin olarak gösterilmek zorundaysa ve açıklanabilir bir model yoksa.** Bazı yasal süreçlerde kararın dayanağı adım adım gösterilmelidir. Bu durumlarda açıklaması kolay yöntemler tercih edilir.
- **Hatanın bedeli çok yüksek ve insan denetimi mümkün değilse.** Bu durumda sistemi ya insan onayına bağlamak ya da hiç kullanmamak gerekir.

::: tip Akılda tutun
"Bunu yapay zeka ile yapabilir miyiz?" sorusundan önce "bunu yapay zeka ile yapmalı mıyız?" diye sorun. En iyi çözüm, işi güvenilir biçimde gören en basit çözümdür.
:::

Uygulamaların etkisi büyüdükçe soruları da büyür: Bu sistemler adil mi? Verimizi nasıl kullanıyorlar? Bir hata olduğunda kim sorumlu? Bölümün kalan konuları bu soruları ele alır: [Yapay zeka etiği](./ethics), [Sorumlu yapay zeka](./responsible-ai), [Açıklanabilir yapay zeka](./explainable-ai) ve [Yapay zeka yönetişimi](./governance).

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Dar yapay zeka | Narrow AI | Tek bir görevde iyi olan, başka bir göreve kendiliğinden geçemeyen sistem. |
| Makine öğrenmesi | Machine learning | Programın kuralları örneklerden kendisinin çıkarması. |
| Derin öğrenme | Deep learning | Çok katmanlı yapay sinir ağlarıyla yapılan makine öğrenmesi. |
| Bilgisayarlı görü | Computer vision | Görüntü ve videodan anlam çıkaran alan. |
| Büyük dil modeli | Large language model (LLM) | Çok büyük metin verisiyle eğitilmiş, metin üreten yapay sinir ağı. |
| Uydurma, halüsinasyon | Hallucination | Modelin gerçek olmayan bir bilgiyi inandırıcı biçimde üretmesi. |
| Anomali tespiti | Anomaly detection | Olağan davranıştan sapan durumları yakalama. |
| Öneri sistemi | Recommender system | Kullanıcıya ilgilenebileceği ürün ya da içerikleri öneren sistem. |
| İşbirlikçi filtreleme | Collaborative filtering | Benzer zevkteki kullanıcıların tercihlerinden öneri üretme. |
| Veri kayması | Data drift | Gerçek dünyadaki verinin, modelin eğitildiği veriden zamanla uzaklaşması. |
| Yanlış pozitif | False positive | Sistemin "var" deyip yanılması; yanlış alarm. |
| Yanlış negatif | False negative | Sistemin "yok" deyip yanılması; gözden kaçan vaka. |

## Özet

::: tip Özet
- Yapay zeka uygulamaları algılama, dil, karar ve planlama gibi insan zekası gerektiren işleri üstlenir. Bugünkü uygulamaların hepsi dar yapay zekadır.
- Bir uygulamanın arkasında çoğu zaman birden çok teknik birlikte çalışır: arama, kısıt sağlama, kurallar ve makine öğrenmesi.
- Sağlıkta yapay zeka genellikle hekime karar desteği verir. Bir modelin testteki başarısı gerçek klinikteki başarısını garanti etmez.
- Rota bulma bir arama problemidir. Sürücüsüz araçlar algılama, tahmin, planlama ve eylemi birleştiren özerk ajanlardır.
- Büyük dil modelleri akıcı metin üretir ama uydurma bilgi de üretebilir; önemli bilgiyi kaynağından doğrulayın.
- Öneri sistemleri benzer kullanıcıların tercihlerinden yararlanır. Bir tahminin ne kadar veriye dayandığı en az tahminin kendisi kadar önemlidir.
- Bir uygulama problem tanımı, veri, yöntem seçimi, değerlendirme, dağıtım ve izleme adımlarından oluşan bir döngüde yaşar.
- Yanlış alarm ile gözden kaçan vakanın bedeli farklıdır. Hangisinin daha ağır olduğuna hatanın etkilediği insanlara bakarak karar verilir.
- Kurallar açıksa, veri yoksa ya da hata kabul edilemezse yapay zeka doğru araç olmayabilir.
:::

## Kaynaklar

- [AIMA: Artificial Intelligence: A Modern Approach, 4. baskı (Russell ve Norvig)](https://aima.cs.berkeley.edu/)
- [FDA: Artificial Intelligence-Enabled Medical Devices](https://www.fda.gov/medical-devices/artificial-intelligence-enabled-medical-devices/list-artificial-intelligence-enabled-medical-devices)
- [Wikipedia: AlphaFold](https://en.wikipedia.org/wiki/AlphaFold)
- [Wikipedia: Waymo](https://en.wikipedia.org/wiki/Waymo)
- [Wikipedia: Google Neural Machine Translation](https://en.wikipedia.org/wiki/Google_Neural_Machine_Translation)
- [Buolamwini ve Gebru (2018): Gender Shades](https://proceedings.mlr.press/v81/buolamwini18a.html)
