---
title: Yapay zekanın evrimi (AI Evolution)
description: Yapay zekadaki büyük yaklaşım değişimleri ve nedenleri; kurallar ve semboller, olasılık ve istatistiksel öğrenme, derin öğrenme ve temel modeller; her yaklaşımın neyi çözüp neyi çözemediği, aynı problemin kural ve öğrenme ile Python'da çözümü, Sutton'ın acı dersi, değişimin itici güçleri ve bugünkü karma yaklaşımlar.
---

# Yapay zekanın evrimi (AI Evolution)

[Yapay zekanın tarihçesi](./history) olayları tarih sırasıyla anlatır. Bu sayfa ise fikirlerin hikayesini anlatır: yapay zeka araştırmacıları neden önce kurallar yazdı, sonra neden veriden öğrenmeye, oradan derin öğrenmeye ve büyük modellere geçti? Her geçişte hangi sorun çözüldü, hangi yeni sorun ortaya çıktı?

::: info Bu konuda
- Bütün değişimleri birbirine bağlayan soru: bilgi nereden gelecek?
- Kurallar ve semboller: neden önce bu yol denendi, nerede tıkandı?
- Olasılık ve istatistiksel öğrenme: kuralı verinin bulması
- Aynı problem iki yoldan: kurallarla ve öğrenilmiş ağırlıklarla Python'da duygu analizi
- Derin öğrenme: özellikleri de makinenin öğrenmesi
- Temel modeller ve büyük dil modelleri: tek model, çok görev
- Sutton'ın "acı ders"i ve değişimin itici güçleri
- Bugün: yaklaşımların birleşmesi
:::

## Bütün değişimleri bağlayan soru

Bir program "zeki" davranacaksa dünyaya dair bir şeyler bilmelidir. Bir satranç programı hangi konumların iyi olduğunu, bir çeviri programı sözcüklerin ne anlama geldiğini, bir teşhis programı hangi belirtinin hangi hastalığa işaret ettiğini bilmelidir. Yapay zekanın evrimi, büyük ölçüde tek bir sorunun cevabının değişmesidir:

> **Bu bilgiyi programa kim, nasıl verecek?**

Yetmiş yılda bu soruya dört büyük cevap verildi. Her yeni cevapta, insanın elle yaptığı işin bir kısmı makinenin veriden öğrenmesine bırakıldı.

<AiParadigmShiftsDiagram />

| Yaklaşım | Bilgiyi kim sağlar? | İnsanın işi | Makinenin işi |
| --- | --- | --- | --- |
| Kurallar ve semboller | Uzman ve programcı | Bütün kuralları yazmak | Kuralları uygulamak, arama yapmak |
| İstatistiksel öğrenme | Etiketli veri | Hangi özelliklere bakılacağını seçmek | Ağırlıkları ve olasılıkları veriden bulmak |
| Derin öğrenme | Çok sayıda etiketli veri | Ağın yapısını tasarlamak | Özellikleri de, kararı da öğrenmek |
| Temel modeller | Çok büyük, çoğu etiketsiz veri | Modeli eğitmek ve uyarlamak | Genel bir temsil öğrenip çok göreve uygulamak |

::: warning Yanlış anlama: "Her yeni yaklaşım öncekini ortadan kaldırdı"
Şemadaki yıllar, bir yaklaşımın **öne çıktığı** dönemi gösterir, bittiği dönemi değil. Vergi hesaplayan yazılımlar, uçak otopilotlarının güvenlik kuralları ve bankaların iş kuralları bugün de elle yazılmış kurallarla çalışır. Satranç motorları hala arama yapar. Sayfanın sonunda göreceğiniz gibi bugünkü güçlü sistemlerin çoğu bu yaklaşımları birleştirir.
:::

## 1. Kurallar ve semboller (1950'ler–1980'ler)

### Fikir

İlk yapay zeka araştırmacıları için doğal başlangıç noktası mantıktı. Bilgisayarlar sembollerle işlem yapan makinelerdi. Mantık da sembollerle akıl yürütmenin kurallarını yüzyıllardır biliyordu. Allen Newell ve Herbert Simon bu fikri 1976'da yayımladıkları bir makalede **fiziksel sembol sistemi hipotezi** (**physical symbol system hypothesis**) olarak formüle etti:

> Fiziksel bir sembol sistemi, genel akıllı davranış için gerekli ve yeterli araçlara sahiptir.

Yani zeka, sembolleri (sözcükleri, kavramları, sayıları) kurallara göre işlemekten ibaretti ve bunu yapabilen her sistem ilke olarak zeki olabilirdi. Bu yaklaşıma bugün **sembolik yapay zeka** (**symbolic AI**) denir. Felsefeci John Haugeland 1985'te ona biraz da şakayla "eski usul iyi yapay zeka" anlamında **GOFAI** (**Good Old-Fashioned AI**) adını verdi. Ayrıntılar: [Sembolik yapay zeka](./symbolic-ai).

### Neden önce bu yol denendi?

- **Araçlar hazırdı.** Mantık, matematik ve arama yöntemleri iyi biliniyordu. Veri ise yoktu: dijital metin, fotoğraf ve ses kaydı neredeyse hiç bulunmuyordu.
- **Uzmanlar kurallarını anlatabiliyordu.** Dar bir alanda, örneğin kan enfeksiyonlarının teşhisinde, bir hekim "şu belirtiler varsa önce şu ihtimali düşünürüm" diye açıklama yapabilir. Bu açıklamalar kurallara dökülebilir.
- **Sonuç açıklanabiliyordu.** Kurallarla çalışan bir program, "bu sonuca şu üç kuralı uygulayarak vardım" diyebilir. Bu, tıp gibi alanlarda çok değerlidir.

### Küçük bir örnek: kurallarla duygu analizi

Bir alışveriş sitesindeki yorumların olumlu mu olumsuz mu olduğunu bulmak istediğinizi düşünün. Bu işe **duygu analizi** (**sentiment analysis**) denir. Kural yaklaşımında sizin işiniz, olumlu ve olumsuz sözcüklerin listesini yazmaktır. Program yorumdaki sözcükleri bu listelerle karşılaştırır:

```python
olumlu_kelimeler = {"güzel", "harika", "beğendim"}       # listeyi siz yazdınız
olumsuz_kelimeler = {"kötü", "berbat", "beğenmedim"}

def kural_ile_duygu(yorum):
    puan = 0
    for kelime in yorum.lower().split():       # yorumu sözcüklere ayır
        if kelime in olumlu_kelimeler:
            puan += 1
        elif kelime in olumsuz_kelimeler:
            puan -= 1
    return "olumlu" if puan > 0 else "olumsuz" if puan < 0 else "bilinmiyor"

print(kural_ile_duygu("Film harika"))        # → olumlu
print(kural_ile_duygu("Kargo çok gecikti"))  # → bilinmiyor
```

İlk yorumda "harika" sözcüğü listede olduğu için puan 1 oldu. İkinci yorum açıkça bir şikayet, ama "gecikti" sözcüğü listelerin hiçbirinde yok. Program bu yüzden karar veremedi. Çözüm basit görünür: "gecikti"yi de listeye ekleyin. Ama sonra "geç geldi", "bekledim", "iade ettim", "bir daha almam" ve binlerce başka ifade gelir. Her yeni ifade için birinin listeyi güncellemesi gerekir.

### Nerede tıkandı?

Bu küçük örnek, sembolik yaklaşımın büyük sorunlarının hepsini taşır:

1. **Bilgi edinme darboğazı** (**knowledge acquisition bottleneck**). Gerçek bir alandaki bilgiyi kurallara dökmek beklenenden çok daha uzun sürer ve uzmanların zamanını alır. Uzmanlar bildiklerinin çoğunu kurala dökemez bile: deneyimli bir hekim bir röntgende "bir şeylerin ters olduğunu" görür ama bunu nasıl gördüğünü tam anlatamaz.
2. **Kırılganlık** (**brittleness**). Kurallar, yazanın öngördüğü durumlarda çalışır. Öngörülmeyen bir durumda sistem ya hiçbir şey söylemez ya da saçma bir sonuç verir.
3. **Belirsizlik.** Gerçek dünyada çoğu bilgi kesin değildir. "Ateş varsa enfeksiyon vardır" kuralı çoğu zaman doğrudur, ama her zaman değil. Saf mantık, "çoğu zaman" demeyi bilmez.
4. **Sağduyu.** Bir yorumdaki "bayıldım" sözcüğünün çoğu zaman bayılmak değil çok beğenmek anlamına geldiğini bilmek, sayısız gündelik bilgi gerektirir.

Bu sorunlar 1980'lerin sonunda uzman sistemlerin gözden düşmesine yol açtı. Kural tabanlı sistemlerin yapısı [Kural tabanlı sistemler](./rule-based-systems) ve [Uzman sistemler](./expert-systems) konularında, bilginin nasıl yazıldığı ise [Bilgi temsili](./knowledge-representation) konusunda anlatılır.

::: tip Akılda tutun
Sembolik yaklaşımda bilgiyi insan yazar, makine uygular. Bu yaklaşım açık ve açıklanabilirdir, ama bilgi büyüdükçe yazması pahalılaşır ve öngörülmeyen durumlarda kırılır.
:::

## 2. Olasılık ve istatistiksel öğrenme (1990'lar–2000'ler)

### Fikir

İkinci büyük değişim iki adımda oldu. İlk adım, **kesinlikten olasılığa** geçişti: "ateş varsa enfeksiyon vardır" demek yerine "ateş varsa enfeksiyon olasılığı yüzde 70'tir" demek. Judea Pearl'ün 1988'de yaygınlaştırdığı **Bayes ağları**, bu tür olasılıklarla tutarlı biçimde akıl yürütmenin yolunu gösterdi.

İkinci adım, **kuralı yazmaktan kuralı veriden bulmaya** geçişti. Bu yaklaşımda insan hala kuralların **biçimini** belirler ("her sözcüğün bir ağırlığı olsun, ağırlıkların toplamı kararı versin"), ama kuralların içindeki **sayıları** veri belirler. Bu sürece **eğitim** (**training**), kullanılan örneklere de **eğitim verisi** (**training data**) denir. Ayrıntılar: [İstatistiksel yapay zeka](./statistical-ai).

### Aynı problem, ikinci yol

Duygu analizi örneğine dönelim. Bu kez sözcük listesi yazmıyoruz. Onun yerine, olumlu ya da olumsuz olarak etiketlenmiş birkaç yorum veriyoruz. Program her sözcüğün ağırlığını şöyle hesaplıyor: sözcük olumlu bir yorumda geçerse ağırlığına 1 ekle, olumsuz bir yorumda geçerse 1 çıkar.

```python
egitim_verisi = [
    ("film harika oyunculuk güzel", "olumlu"),
    ("ürün hızlı geldi teşekkürler", "olumlu"),
    ("kargo gecikti ürün kırık", "olumsuz"),
    ("çok gecikti iade ettim", "olumsuz"),
    ("hızlı kargo harika paketleme", "olumlu"),
]

agirliklar = {}                                    # sözcük → ağırlık
for yorum, etiket in egitim_verisi:
    for kelime in yorum.split():
        degisim = 1 if etiket == "olumlu" else -1
        agirliklar[kelime] = agirliklar.get(kelime, 0) + degisim

print(agirliklar["gecikti"])  # → -2
print(agirliklar["hızlı"])    # → 2
print(agirliklar["ürün"])     # → 0
```

Program "gecikti" sözcüğünün iki olumsuz yorumda geçtiğini gördü ve ona -2 ağırlık verdi. "hızlı" iki olumlu yorumda geçtiği için +2 aldı. "ürün" ise bir olumlu, bir olumsuz yorumda geçtiği için 0'da kaldı: program bu sözcüğün duygu taşımadığını kendisi "fark etti". Bu ağırlıkların hiçbirini siz yazmadınız.

Şimdi öğrenilen ağırlıklarla yeni yorumları değerlendirelim:

```python
def ogrenilmis_duygu(yorum):
    puan = sum(agirliklar.get(k, 0) for k in yorum.lower().split())  # bilinmeyen sözcük 0 sayılır
    return "olumlu" if puan > 0 else "olumsuz" if puan < 0 else "bilinmiyor"

print(ogrenilmis_duygu("Kargo çok gecikti"))   # → olumsuz
print(ogrenilmis_duygu("Hızlı geldi"))          # → olumlu
print(ogrenilmis_duygu("Hiç hızlı değildi"))    # → olumlu
```

Kural tabanlı programın karar veremediği "Kargo çok gecikti" yorumu artık doğru biçimde olumsuz çıktı. "kargo" (0), "çok" (-1) ve "gecikti" (-2) ağırlıklarının toplamı -3'tür. Yeni veri geldikçe programı yeniden eğitmek, ağırlıkları kendiliğinden günceller.

Ama son satıra bakın: "Hiç hızlı değildi" açıkça bir şikayet, ama program "olumlu" dedi. Çünkü bu program her sözcüğe **ayrı ayrı** bakıyor. "hızlı" sözcüğünün ağırlığı +2, "hiç" ve "değildi" ise eğitim verisinde hiç geçmediği için 0. Program, "değildi"nin önceki sözcüğün anlamını tersine çevirdiğini göremez.

### Özellik mühendisliği

Bu hatanın sebebi, programın neye bakacağına **sizin** karar vermiş olmanızdır: "yorumu sözcüklere ayır, her sözcüğü tek başına say." Bir programın girdiye hangi açıdan bakacağını belirleyen bu ölçümlere **özellik** (**feature**), onları elle tasarlama işine de **özellik mühendisliği** (**feature engineering**) denir.

İstatistiksel öğrenme döneminde başarının büyük kısmı iyi özellik tasarlamaktan geliyordu. Olumsuzluk sorununu çözmek için örneğin "değil sözcüğünden önceki sözcüğün işaretini çevir" diye yeni bir özellik eklenebilir. Görüntü tanımada ise araştırmacılar kenarları, köşeleri ve doku desenlerini yakalayan özellikleri yıllarca elle tasarladı. Kural yazma işi azalmıştı, ama tamamen kaybolmamıştı: özellik tasarımı olarak geri dönmüştü.

<AiPipelinesDiagram />

### Neden bu değişim oldu?

- **Veri çoğaldı.** 1990'larda internet yayıldı. Metinler, e-postalar, ses kayıtları ve fotoğraflar dijital hale geldi.
- **Hesaplama ucuzladı.** Bir modeli binlerce örnekle eğitmek artık bir laboratuvar bilgisayarında yapılabiliyordu.
- **Ölçme kültürü yerleşti.** Araştırmacılar yöntemlerini ortak veri kümelerinde karşılaştırmaya başladı. Bu, "işe yarıyor mu?" sorusuna sayılarla cevap vermeyi sağladı ve iddiaları test edilebilir kıldı.

::: tip Akılda tutun
İstatistiksel öğrenmede kuralın biçimini insan, içindeki sayıları veri belirler. Ama makinenin girdiye hangi özellikler üzerinden bakacağına hala insan karar verir.
:::

## 3. Derin öğrenme (2012 ve sonrası)

### Fikir

Derin öğrenme, özellik mühendisliğini de makineye bırakan yaklaşımdır. Çok katmanlı bir yapay sinir ağında her katman, bir önceki katmanın çıktısından biraz daha soyut bir özellik öğrenir. Bir görüntü tanıma ağında ilk katmanlar kenar ve renk geçişlerini, orta katmanlar göz, tekerlek, yaprak gibi parçaları, son katmanlar ise yüz, araba, ağaç gibi bütünleri ayırt etmeyi öğrenir. Kimse ağa "kenar nedir" diye söylemez: ağ, doğru cevap vermek için kenarlara bakmanın işe yaradığını eğitim sırasında kendisi bulur. Buna **temsil öğrenme** (**representation learning**) denir. Sinir ağlarının yapısı [Bağlantıcı yapay zeka](./connectionist-ai) konusunda anlatılır.

Duygu analizi örneğine dönersek, derin bir dil modeli "hiç ... değildi" kalıbının bir anlamı tersine çevirdiğini, yeterince örnek gördüğünde kendisi öğrenebilir. Bunun için kimsenin bir "olumsuzluk özelliği" tasarlaması gerekmez.

### Neden 2012'de?

Sinir ağları 1940'lardan, onları eğitmenin temel yöntemi olan geri yayılım da 1980'lerden beri biliniyordu. Patlamanın 2012'de olmasının sebebi, üç malzemenin aynı anda hazır hale gelmesiydi:

1. **Veri:** ImageNet gibi milyonlarca etiketli örnek içeren veri kümeleri.
2. **Hesaplama:** Oyun kartı olarak geliştirilen ama sinir ağı hesaplarında çok hızlı olan grafik işlemciler (GPU).
3. **Algoritma iyileştirmeleri:** Derin ağları eğitmeyi kolaylaştıran yeni teknikler, örneğin ReLU adı verilen basit bir etkinleştirme fonksiyonu ve eğitim sırasında rastgele nöronları geçici olarak kapatan **dropout** yöntemi.

### Sutton'ın acı dersi

Pekiştirmeli öğrenmenin öncülerinden Richard Sutton, 13 Mart 2019'da yayımladığı kısa bir yazıda bu dönemin dersini şöyle özetledi: yetmiş yıllık yapay zeka araştırmasından çıkarılabilecek en büyük ders, **hesaplamadan yararlanan genel yöntemlerin** sonunda en etkili yöntemler olduğu ve bunun büyük farkla böyle olduğudur.

Sutton bu derse **acı ders** (**the bitter lesson**) adını verdi. Acıdır, çünkü araştırmacılar insan bilgisini sistemlere aktarmayı sever. Bu kısa vadede gerçekten işe yarar. Ama hesaplama gücü her yıl ucuzladığı için, uzun vadede arama ve öğrenme gibi hesaplamayla ölçeklenen genel yöntemler, elle aktarılan bilgiyi geride bırakır. Sutton örnek olarak satrancı, Go'yu, konuşma tanımayı ve bilgisayarlı görüyü verir.

::: warning Yanlış anlama: "Acı ders, insan bilgisinin değersiz olduğunu söyler"
Sutton'ın iddiası, insan bilgisinin hiçbir işe yaramadığı değil, **genel yöntemlerin ölçeklenmesini engelleyecek biçimde** sisteme gömülmesinin uzun vadede kaybettirdiğidir. Ağın yapısını tasarlamak, iyi bir veri kümesi hazırlamak, doğru başarım ölçütünü seçmek hala insan bilgisi ister. Yazı ayrıca bir görüştür, kanıtlanmış bir yasa değildir. Birçok araştırmacı, özellikle verinin az olduğu alanlarda alan bilgisinin vazgeçilmez olduğunu savunur.
:::

### Derin öğrenme nerede zorlandı?

- **Çok veri ister.** Bir ağı iyi eğitmek için genellikle on binlerce, hatta milyonlarca etiketli örnek gerekir. Etiketlemek pahalıdır.
- **Her görev ayrı model ister.** Kedi–köpek ayıran ağ, trafik işaretlerini tanıyamaz. Yeni görev, yeni veri ve yeni eğitim demektir. Bu sınırlama [Dar yapay zeka](./narrow-ai) konusunda ayrıntılı anlatılır.
- **İçi kapalı kutudur.** Milyonlarca ağırlığın neden belirli bir kararı verdiğini açıklamak zordur. Bu sorun [Açıklanabilir yapay zeka](./explainable-ai) konusunda ele alınır.

::: tip Akılda tutun
Derin öğrenmede makine yalnızca kararı değil, girdiye hangi özelliklerle bakacağını da öğrenir. Bunu mümkün kılan, büyük veri, güçlü donanım ve daha iyi eğitim tekniklerinin 2012 civarında bir araya gelmesiydi.
:::

## 4. Temel modeller ve büyük dil modelleri (2018 ve sonrası)

### Fikir: önce genel, sonra özel

Dördüncü değişim, "her görev için ayrı model" sorununa bir cevaptı. Fikir iki aşamalıdır:

1. **Ön eğitim** (**pretraining**): Model, çok büyük ve çoğunlukla **etiketsiz** bir veri kümesiyle genel bir görev üzerinde eğitilir. Dil modelleri için bu görev genellikle şudur: bir metnin devamındaki sözcüğü tahmin et. "Ankara Türkiye'nin ..." cümlesinin devamını doğru tahmin etmek için model hem dilbilgisini hem de dünyaya dair birçok olguyu öğrenmek zorunda kalır.
2. **Uyarlama** (**adaptation**): Genel model sonra az miktarda veriyle belirli bir göreve uyarlanır (**ince ayar**, **fine-tuning**) ya da yalnızca ne yapması istendiği yazılarak kullanılır (**istem**, **prompt**).

Ön eğitimin en önemli özelliği, etiketin verinin kendisinden gelmesidir. Bir cümlenin devamındaki sözcük, zaten metnin içindedir. Kimsenin elle etiket yazmasına gerek yoktur. Bu yönteme **öz denetimli öğrenme** (**self-supervised learning**) denir. Böylece eğitim verisi, internetteki metinlerin büyüklüğüne kadar büyüyebildi.

Stanford Üniversitesi'ndeki araştırmacılar Ağustos 2021'de yayımladıkları kapsamlı bir raporda bu tür modeller için **temel model** (**foundation model**) terimini önerdi. "Temel" sözcüğü, tek bir modelin üzerine çok sayıda farklı uygulamanın kurulabilmesini anlatır. Metinle eğitilen temel modellere **büyük dil modeli** (**large language model**, **LLM**) denir.

### Neden bu değişim oldu?

- **Transformer mimarisi (2017).** Hesapları paralel yapabildiği için, çok büyük veriyle eğitmek pratik hale geldi.
- **Ölçekleme yasaları.** 2020'de OpenAI araştırmacılarının "Scaling Laws for Neural Language Models" makalesi, dil modellerinin hata oranının model büyüklüğü, veri miktarı ve hesaplama arttıkça düzenli ve öngörülebilir biçimde azaldığını gösterdi. Bu bulgu, şirketlerin çok büyük modellere yatırım yapmasının gerekçelerinden biri oldu.
- **Az örnekle öğrenme.** 2020'de GPT-3, kendisine yalnızca birkaç örnek gösterilerek eğitilmediği görevleri yapabildiğini gösterdi. Bu, her yeni görev için yeni bir model eğitme ihtiyacını büyük ölçüde azalttı.
- **İnsan geri bildirimi.** Ham bir dil modeli metni sürdürmeyi bilir, ama talimatlara uymayı bilmez. OpenAI 2022'de, insanların model cevaplarını sıralamasından elde edilen geri bildirimle modeli eğitme yöntemini (**RLHF**, insan geri bildiriminden pekiştirmeli öğrenme) InstructGPT makalesinde anlattı. ChatGPT'yi kullanışlı bir sohbet aracına dönüştüren adımlardan biri buydu.

### Yeni sorunlar

Temel modeller eski sorunların bir kısmını çözdü, ama kendi sorunlarını da getirdi:

- **Uydurma** (**hallucination**): Model, akıcı ve kendinden emin görünen ama yanlış bilgiler üretebilir. Çünkü eğitim hedefi "doğru olanı söyle" değil, "olası devamı tahmin et"tir.
- **Maliyet:** En büyük modelleri eğitmek çok büyük miktarda hesaplama ve enerji gerektirir. Bu, birkaç büyük şirketin öne çıkmasına yol açtı.
- **Veri soruları:** İnternetten toplanan verinin telif hakları, kişisel bilgiler ve verideki önyargılar hukuki ve etik tartışmalara yol açtı. Bu konular [Yapay zeka etiği](./ethics) konusunda ele alınır.
- **Değerlendirme:** Model çok genel olduğu için ne kadar iyi olduğunu ölçmek zorlaştı. Bu sorun [Yapay genel zeka (AGI)](./agi) konusunda tartışılır.

::: danger Kendinden emin yanlış cevaplar
Bir dil modelinin cevabının akıcı ve emin görünmesi, doğru olduğunu göstermez. Modeller var olmayan kaynaklar, yanlış ilaç dozları ya da uydurma mahkeme kararları üretebilir. Sağlık, hukuk ve finans gibi alanlarda bir modelin cevabını, güvenilir bir kaynaktan doğrulamadan karar vermek için kullanmayın.
:::

::: tip Akılda tutun
Temel modellerde makine, etiketsiz ve çok büyük veriden genel bir temsil öğrenir. Sonra bu tek model, az veriyle ya da yalnızca bir istemle birçok farklı göreve uyarlanır.
:::

## Bugün: yaklaşımların birleşmesi

Evrimin son halkası, yaklaşımların birbirinin yerini alması değil, **birleşmesidir**. Bugünün en başarılı sistemlerinin çoğu karmadır:

- **AlphaGo (2016)**, derin sinir ağlarını klasik bir **ağaç araması** ile birleştirdi. Ağ hangi hamlelerin umut verici olduğunu tahmin etti, arama bu hamleleri derinlemesine inceledi.
- **Satranç motorları**, örneğin Stockfish, 2020'den beri derin aramayı küçük bir sinir ağıyla yapılan konum değerlendirmesiyle birleştirir.
- **Araç kullanan dil modelleri**, hesap yapmaları gerektiğinde bir hesap makinesini, güncel bilgi gerektiğinde bir arama motorunu ya da bir veritabanını çağırır. Böylece istatistiksel bir model, kesin sonuç veren klasik araçlarla birlikte çalışır. Bu sistemlerin yapısı [Ajan mimarileri](./agent-architectures) konusunda anlatılır.
- **Bilgi grafları ile dil modelleri**, modelin uydurma eğilimini azaltmak için cevabı yapılandırılmış ve doğrulanmış bir bilgi kaynağına dayandırmayı amaçlar ([Bilgi grafları](./knowledge-graphs)).
- **Akıl yürütme modelleri**, 2024'ten itibaren yaygınlaşan bir yaklaşımla, cevap vermeden önce ara adımlar üreterek daha fazla hesaplama harcar. Bu, aramanın ve adım adım çıkarımın, istatistiksel modellerin içinde yeniden ortaya çıkmasıdır.

Sembolik yaklaşımın güçlü yanlarını (kesinlik, açıklanabilirlik) öğrenen sistemlerin güçlü yanlarıyla (esneklik, veriden öğrenme) birleştirmeye çalışan araştırmalara **nöro-sembolik yapay zeka** (**neuro-symbolic AI**) denir.

::: tip Akılda tutun
Bugünkü güçlü sistemler tek bir yaklaşımın ürünü değildir. Öğrenen modeller esneklik, arama ve kurallar kesinlik sağlar. Bir problemi çözerken hangi parçanın hangi yaklaşımla daha iyi yapılacağını sormak, bu bölümün ana becerilerinden biridir.
:::

## Değişimin itici güçleri

Yaklaşımların neden değiştiğine toplu olarak bakınca beş itici güç öne çıkar:

| İtici güç | Ne değişti? | Hangi geçişi hızlandırdı? |
| --- | --- | --- |
| Hesaplama | İşlemciler ve GPU'lar her on yılda kat kat hızlandı ve ucuzladı | İstatistiksel öğrenme, derin öğrenme, temel modeller |
| Veri | İnternet, akıllı telefonlar ve sensörler sayısız örnek üretti | İstatistiksel öğrenme, temel modeller |
| Algoritmalar | Geri yayılım, evrişimli ağlar, Transformer | Derin öğrenme, temel modeller |
| Ölçme | Ortak veri kümeleri ve yarışmalar, örneğin ImageNet | Bütün geçişler: hangi yöntemin işe yaradığını gösterdi |
| Para ve uygulama | Arama motorları, reklamcılık, sosyal medya, bulut bilişim | Derin öğrenme ve temel modellere dev yatırımlar |

Bu tablo bir şeyi daha gösterir: fikirler çoğu zaman zamanından önce doğar. Sinir ağları 1940'larda, geri yayılım 1980'lerde vardı. Ama bu fikirler, veri ve hesaplama onları taşıyabilecek düzeye gelene kadar beklemek zorunda kaldı.

## Sarkaç: sembolik ve bağlantıcı gelenek

Yapay zekanın evrimini iki gelenek arasında gidip gelen bir sarkaç olarak da düşünebilirsiniz:

- **Sembolik gelenek**, zekayı semboller ve kurallarla açıkça yazılmış bilgi olarak görür ([Sembolik yapay zeka](./symbolic-ai)).
- **Bağlantıcı gelenek**, zekayı birbirine bağlı basit birimlerin bağlantı güçlerinde saklanan, öğrenilmiş bilgi olarak görür ([Bağlantıcı yapay zeka](./connectionist-ai)).
- Bu ikisinin arasında, belirsizliği olasılıkla ele alan **istatistiksel gelenek** durur ([İstatistiksel yapay zeka](./statistical-ai)).

1950'lerde iki gelenek yan yanaydı. 1969'dan sonra sarkaç sembolik tarafa, 1986'dan sonra yeniden bağlantıcı tarafa sallandı. 1990'larda istatistik öne çıktı, 2012'den sonra bağlantıcı gelenek alanın merkezine yerleşti. Bugün sarkaç ortaya, iki geleneği birleştirmeye doğru sallanıyor gibi görünüyor. Ama bu da bir eğilimdir, kesin bir sonuç değil.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| fiziksel sembol sistemi hipotezi | physical symbol system hypothesis | Sembolleri kurallarla işleyen sistemin akıllı davranış için yeterli olduğu iddiası (Newell ve Simon, 1976) |
| eski usul iyi yapay zeka | GOFAI (Good Old-Fashioned AI) | Sembolik yapay zekaya Haugeland'ın verdiği ad (1985) |
| kırılganlık | brittleness | Sistemin öngörülmeyen durumlarda çökmesi ya da saçmalaması |
| duygu analizi | sentiment analysis | Bir metnin olumlu mu olumsuz mu olduğunu bulma |
| eğitim, eğitim verisi | training, training data | Modelin sayılarını örneklerden ayarlama süreci ve bu örnekler |
| özellik | feature | Modelin girdiye bakarken kullandığı ölçüm |
| özellik mühendisliği | feature engineering | Özellikleri elle tasarlama işi |
| temsil öğrenme | representation learning | Özelliklerin de veriden öğrenilmesi |
| acı ders | the bitter lesson | Sutton'a göre hesaplamayla ölçeklenen genel yöntemlerin uzun vadede kazanması |
| ön eğitim | pretraining | Modelin önce büyük ve genel bir veriyle eğitilmesi |
| ince ayar | fine-tuning | Ön eğitimli modelin az veriyle belirli bir göreve uyarlanması |
| istem | prompt | Modele ne yapması gerektiğini anlatan metin |
| öz denetimli öğrenme | self-supervised learning | Etiketin verinin kendisinden üretildiği öğrenme |
| temel model | foundation model | Geniş veriyle eğitilip birçok göreve uyarlanabilen model |
| ölçekleme yasaları | scaling laws | Model, veri ve hesaplama büyüdükçe hatanın öngörülebilir biçimde azalması |
| uydurma | hallucination | Modelin akıcı ama yanlış bilgi üretmesi |
| nöro-sembolik yapay zeka | neuro-symbolic AI | Öğrenen modelleri sembolik akıl yürütmeyle birleştiren yaklaşım |

## Özet

::: tip Özet
- Yapay zekanın evrimi, "bilgiyi programa kim verecek?" sorusunun cevabının değişmesidir. Her adımda insanın işinin bir kısmı veriden öğrenmeye devredildi.
- **Kurallar ve semboller (1950'ler–1980'ler):** Bilgiyi insan yazar. Açık ve açıklanabilirdir, ama bilgi edinme darboğazı, kırılganlık, belirsizlik ve sağduyu sorunlarında tıkandı.
- **İstatistiksel öğrenme (1990'lar–2000'ler):** Kuralın biçimini insan, sayılarını veri belirler. Olasılık belirsizliği ele almayı sağladı. Ama özellikleri hala insan tasarlıyordu.
- **Derin öğrenme (2012 ve sonrası):** Özellikleri de makine öğrenir. Veri, GPU ve algoritma iyileştirmeleri bir araya gelince patladı. Çok veri ister, her görev için ayrı model gerekir ve içi kapalı bir kutudur.
- **Temel modeller (2018 ve sonrası):** Etiketsiz dev veriyle ön eğitim, sonra uyarlama. Tek model çok görev yapar, ama uydurma, maliyet ve değerlendirme sorunları getirir.
- Sutton'ın 2019 tarihli "acı ders" yazısına göre hesaplamayla ölçeklenen genel yöntemler uzun vadede kazanır. Bu bir görüştür, yasa değil.
- Bugünkü güçlü sistemler karmadır: öğrenen modelleri arama, kurallar ve araçlarla birleştirir.
:::

## Kaynaklar

- [Rich Sutton: The Bitter Lesson (2019)](http://www.incompleteideas.net/IncIdeas/BitterLesson.html)
- [Wikipedia: Physical symbol system](https://en.wikipedia.org/wiki/Physical_symbol_system)
- [Krizhevsky, Sutskever ve Hinton: ImageNet Classification with Deep Convolutional Neural Networks (NeurIPS 2012)](https://papers.nips.cc/paper/4824-imagenet-classification-with-deep-convolutional-neural-networks)
- [Vaswani ve ark.: Attention Is All You Need (arXiv, 2017)](https://arxiv.org/abs/1706.03762)
- [Kaplan ve ark.: Scaling Laws for Neural Language Models (arXiv, 2020)](https://arxiv.org/abs/2001.08361)
- [Bommasani ve ark.: On the Opportunities and Risks of Foundation Models (arXiv, 2021)](https://arxiv.org/abs/2108.07258)
