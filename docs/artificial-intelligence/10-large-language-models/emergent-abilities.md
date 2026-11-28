---
title: Ortaya çıkan yetenekler (Emergent Abilities)
description: '"Ortaya çıkma" kavramı ve Wei ve arkadaşlarının (2022) tanımı, az örnekli görevlerde ve düşünce zinciri gibi yöntemlerde gözlenen eşikler, bu iddianın neden önemsendiği, Schaeffer ve arkadaşlarının (2023) "serap" eleştirisi, ölçüt seçiminin etkisini gösteren Python örneği, küçük test kümelerinin çözünürlük sorunu, iki görüşün bugünkü dengesi ve güvenlik açısından anlamı.'
---

# Ortaya çıkan yetenekler (Emergent Abilities)

Bir büyük dil modelini (**LLM**) büyüttüğünüzde metni tahmin etme başarısı düzgün ve öngörülebilir biçimde artar; bunu [Ölçekleme yasaları](./scaling-laws) konusunda gördünüz. Ama 2022'de yayımlanan bir çalışma ilginç bir şey fark etti: bazı görevlerde küçük modeller hiç başarılı olamıyor, belli bir büyüklükten sonra ise başarı birden yükseliyordu. Bu yeteneklere ortaya çıkan yetenekler (**emergent abilities**) adı verildi. Bu sayfada bu iddiayı, onu destekleyen örnekleri ve 2023'te gelen güçlü bir eleştiriyi göreceksiniz. Eleştiriyi Python ile kendiniz yeniden üreteceksiniz.

::: info Bu konuda
- "Ortaya çıkma" kavramı ve Wei ve arkadaşlarının (2022) tanımı
- Az örnekli görevlerde ve düşünce zinciri gibi yöntemlerde gözlenen eşikler
- Bu iddia neden heyecan ve endişe yarattı?
- Schaeffer ve arkadaşlarının (2023) eleştirisi: sıçrama ölçütten mi geliyor?
- Python ile deney: aynı model ailesi, iki ölçüt, iki farklı hikaye
- Küçük test kümelerinin çözünürlük sorunu
- İki görüş arasındaki bugünkü denge ve güvenlik açısından anlamı
:::

## "Ortaya çıkma" ne demek?

Ortaya çıkma (**emergence**) fikri yapay zekadan çok daha eskidir. Fizikçi Philip Anderson'ın 1972 tarihli ünlü *More Is Different* ("Çok olan farklıdır") makalesi, bir sistem karmaşıklaştıkça parçalarına bakarak tahmin edilemeyen yeni özelliklerin belirebileceğini savunur. Tek bir su molekülü ıslak değildir; milyarlarcası bir araya gelince "ıslaklık" diye bir özellik ortaya çıkar. Suyu yavaş yavaş soğuttuğunuzda sıcaklık düzgün düşer, ama 0 derecede su birden buza dönüşür. Bu tür ani değişime **faz geçişi** denir.

Google, DeepMind, Stanford ve başka kurumlardan Jason Wei ve arkadaşları, 2022'de yayımlanan *Emergent Abilities of Large Language Models* makalesinde bu fikri dil modellerine uyguladı. Makalenin tanımı kısadır:

> Bir yetenek, küçük modellerde bulunmuyor ama büyük modellerde bulunuyorsa ortaya çıkan bir yetenektir.

Makale bu tanımın önemli bir sonucunu da vurgular: ortaya çıkan bir yetenek, küçük modellerin başarımı uzatılarak **tahmin edilemez**. Grafikte şöyle görünür: yatay eksende model ölçeği, dikey eksende görevdeki başarı vardır. Başarı uzun süre rastgele tahmin düzeyinde kalır, belli bir eşikten sonra ise belirgin biçimde yükselir.

Makale ölçeği çoğunlukla eğitim hesabıyla (FLOP) ölçer. FLOP, bir toplama ya da çarpma işlemidir; eğitimde yapılan toplam işlem sayısı modelin ölçeğinin bir göstergesidir. Ayrıntısı [Model ölçeği](./model-scale) konusundadır. Daha fazla hesapla eğitilen modeller genellikle daha fazla parametreye de sahip olduğu için makale aynı grafikleri parametre sayısına göre de verir.

::: tip Akılda tutun
Wei ve arkadaşlarının tanımıyla ortaya çıkan yetenek: küçük modellerde yok, büyük modellerde var ve küçük modellere bakarak önceden tahmin edilemiyor.
:::

## Wei ve arkadaşlarının örnekleri

Makale çoğunlukla önceki çalışmalarda yayımlanmış sonuçları derler. Örnekler iki gruptadır.

### Az örnekli görevler

İlk grup, az örnekli istem (**few-shot prompting**) ile yapılan görevlerdir. Bu yöntemde modelin ağırlıkları değiştirilmez. Modele verilen metne, yani isteme (**prompt**), görevin birkaç çözülmüş örneği yazılır, sonra yeni bir soru sorulur. Model, örneklerden ne istendiğini anlayıp cevabı tamamlar. Bu yöntem [Bağlam içi öğrenme](./in-context-learning) ve [Az örnekle öğrenme](./few-shot-learning) konularında ayrıntılı anlatılır.

Makalenin derlediği bazı örnekler:

| Görev | Ortaya çıktığı eğitim hesabı | Model (parametre) |
| --- | --- | --- |
| 3 haneli toplama ve çıkarma | 2,3 × 10²² FLOP | GPT-3 (13 milyar) |
| 4–5 haneli toplama ve çıkarma | 3,1 × 10²³ FLOP | GPT-3 (175 milyar) |
| MMLU: 57 konuda bilgi testi | 3,1 × 10²³ FLOP | GPT-3 (175 milyar) |
| TruthfulQA: doğru cevaplama | 5 × 10²³ FLOP | Gopher (280 milyar) |
| WiC: kelimenin bağlamdaki anlamı | 2,5 × 10²⁴ FLOP | PaLM (540 milyar) |

Örneğin 3 haneli toplamada GPT-3 ve LaMDA modelleri birkaç büyüklük sırası boyunca sıfıra yakın başarı gösterir. Başarı, GPT-3'te yaklaşık 2 × 10²² FLOP'ta (13 milyar parametre), LaMDA'da 10²³ FLOP'ta (68 milyar parametre) birden rastgele düzeyin belirgin biçimde üstüne çıkar.

WiC örneği ayrıca ilginçtir. GPT-3 makalesi bu görevde rastgele düzeyi geçemeyen modelin mimarisini ya da eğitim hedefini olası neden olarak göstermiş ve çift yönlü bir mimari denenmesini önermişti. Ama daha sonra mimari değiştirilmeden yalnızca ölçek büyütülerek (PaLM 540B) rastgele düzeyin üstüne çıkıldı.

### Yardımcı istem yöntemleri

İkinci grup, belli bir istem ya da ince ayar yönteminin ancak belli bir ölçekten sonra işe yaramasıdır. Makale, bir yöntem küçük modellerde hiç fayda sağlamıyor ya da zarar veriyorsa ama büyük modellerde işe yarıyorsa, bunu da ortaya çıkan bir yetenek sayar.

- **Düşünce zinciri** (**chain of thought**): Modelden son cevabı vermeden önce ara adımları yazması istenir. Makaleye göre bu yöntem, matematik sözel problemlerinde ancak yaklaşık 10²³ FLOP'ta (yaklaşık 100 milyar parametre) düz istemden daha iyi sonuç vermeye başlar.
- **Talimat izleme**: Model, talimat biçiminde yazılmış birçok görev üzerinde ince ayardan geçirilir (ayrıntısı [Talimat ayarı](./instruction-tuning) konusundadır). Bu yöntem 8 milyar parametre ve altındaki modellerde başarımı düşürmüş, ancak yaklaşık 100 milyar parametrede işe yaramaya başlamıştır.
- **Karalama defteri** (**scratchpad**): Model, örneğin 8 haneli toplamada ara sonuçları yazmak üzere eğitilir. Bu yalnızca yaklaşık 9 × 10¹⁹ FLOP'tan (40 milyon parametre) büyük modellerde fayda sağlar.

<LlmEmergenceScaleDiagram />

Makalenin kendisi de bu eşiklerin sabit olmadığını vurgular. Daha kaliteli veriyle eğitilen modellerde aynı yetenek daha küçük ölçekte görülebilir. Örneğin makale, LaMDA 137B ve GPT-3 175B'nin rastgele düzeyde kaldığı 14 BIG-Bench görevinde daha az parametreli PaLM 62B'nin rastgele düzeyin üstüne çıktığını not eder.

::: tip Akılda tutun
Wei ve arkadaşları (2022), aritmetikten bilgi testlerine ve düşünce zinciri yöntemine kadar onlarca görevde başarının belli bir ölçekte birden yükseldiğini derledi. Bu eşikler modele, veriye ve yönteme göre değişir.
:::

## Neden bu kadar önemsendi?

Ortaya çıkan yetenekler iddiası iki nedenle büyük ilgi gördü.

**Merak:** Ölçekleme yasaları kaybın düzgün düştüğünü söylüyordu. Peki aynı modeller nasıl olup da bazı görevlerde "birden" başarılı oluyordu? Bu, büyük modellerin içinde nitelik olarak yeni bir şeyin oluştuğu fikrini destekliyor gibiydi. Makale, "daha fazla ölçeklemenin dil modellerinin yeteneklerini daha da genişletip genişletmeyeceği" sorusunu açıkça sorar.

**Endişe:** Bir yetenek önceden tahmin edilemiyorsa, istenmeyen yetenekler de habersizce ortaya çıkabilir. Bir sonraki büyük modelin, küçük kardeşlerinde hiç görülmeyen zararlı bir beceriye sahip olabileceği düşüncesi, yapay zeka güvenliği tartışmalarında sık kullanılan bir argüman oldu. Bu tartışmanın daha geniş çerçevesi [Yapay genel zeka](../03-fundamentals/agi) konusundadır.

::: warning "Ortaya çıkan yetenek", modelin bir şeyi "anlamaya başladığı" demek değildir
Wei ve arkadaşlarının tanımı tamamen davranışa dayalıdır: bir test puanının ölçekle nasıl değiştiğine bakar. Modelin bilinç kazandığı, kavramaya başladığı ya da insan gibi düşündüğü gibi bir iddia içermez. Haberlerde "yapay zeka kendi kendine yeni beceriler kazanıyor" gibi başlıklar gördüğünüzde, bunun hangi testte ve hangi ölçütle gözlendiğini sorun.
:::

## Eleştiri: bir serap mı?

Nisan 2023'te Stanford'dan Rylan Schaeffer, Brando Miranda ve Sanmi Koyejo *Are Emergent Abilities of Large Language Models a Mirage?* ("Büyük dil modellerinin ortaya çıkan yetenekleri bir serap mı?") başlıklı makaleyi yayımladı. Makale, NeurIPS 2023 konferansında en iyi iki ana konferans makalesinden birine verilen *Outstanding Paper* ödülünü aldı.

Makale, ortaya çıkan yeteneklerin iki tanımlayıcı özelliğini ayırır:

1. **Keskinlik:** "Yok"tan "var"a neredeyse anında geçiş.
2. **Öngörülemezlik:** Geçişin önceden kestirilemeyen bir ölçekte olması.

Eleştirinin özü şudur: bu sıçramalar modelin davranışından değil, **araştırmacının seçtiği ölçütten** kaynaklanıyor olabilir. Makaleye göre:

- **Doğrusal olmayan ya da süreksiz** ölçütler (örneğin cevabın tamamen doğru olmasını isteyen **tam eşleşme**, *exact string match*; ya da en yüksek olasılığı doğru şıkka vermeye 1, aksi halde 0 puan veren **çoktan seçmeli not**, *multiple choice grade*) sıçrama gibi görünen eğriler üretir.
- **Doğrusal ya da sürekli** ölçütler (örneğin cevabın kaç token'ının yanlış olduğunu sayan **token düzenleme uzaklığı**, ya da olasılıkların ne kadar isabetli olduğunu ölçen **Brier puanı**) aynı modeller için düzgün, öngörülebilir eğriler üretir.

Bunu üç yoldan sınadılar:

- **InstructGPT/GPT-3 ailesiyle aritmetik:** 4–5 haneli sonuçlarda doğruluk (tam eşleşme) ölçütüyle sıçrama görülüyordu. Modellerin çıktıları aynı bırakılıp ölçüt token düzenleme uzaklığına çevrilince başarı ölçekle düzgün biçimde arttı.
- **BIG-Bench meta-analizi:** BIG-Bench, 200'den fazla görevden oluşan büyük bir test kümesidir. Makale, BIG-Bench'in tercih edilen 39 ölçütünden en fazla 5'inde ortaya çıkma görüldüğünü ve elle işaretlenmiş ortaya çıkma örneklerinin %92'den fazlasının yalnızca iki ölçütte, çoktan seçmeli not ve tam eşleşmede ortaya çıktığını buldu. LaMDA ailesinde çoktan seçmeli notla görülen sıçramalar, aynı görevlerde Brier puanına geçince kayboldu.
- **Görüntü modellerinde yapay sıçrama:** Daha önce ortaya çıkma görülmemiş görüntü görevlerinde, ölçütü bilerek keskin seçerek "ortaya çıkan yetenek" ürettiler.

## Python ile deney: aynı model, iki hikaye

Schaeffer ve arkadaşlarının matematiksel modelini kendimiz kuralım. Varsayalım ki bir model ailesinde tek bir token'ı doğru tahmin etme olasılığı, model büyüdükçe düzgün biçimde artıyor. Makale bu olasılığı p = exp(−(N / c)^α) biçiminde yazar; burada N parametre sayısı, c ve α ise sabitlerdir (α negatiftir, böylece N büyüdükçe p artar). Şimdi görev 10 haneli bir sayıyı doğru yazmak olsun. Tam eşleşme ölçütü yalnızca 10 hanenin hepsi doğruysa 1 puan verir. Hanelerin birbirinden bağımsız olduğunu varsayarsak (makale de bu basitleştirmeyi kullanır), tam eşleşme olasılığı p¹⁰ olur.

Aşağıdaki sabitler gösterim için seçilmiştir; gerçek bir modele ait değildir.

```python
import math

C = 1e9
ALFA = -0.3
HANE = 10

def token_dogrulugu(parametre):
    kayip = (parametre / C) ** ALFA
    return math.exp(-kayip)

print("parametre   token doğruluğu   tam eşleşme (10 hane)")
for us in [8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5, 13]:
    n = 10 ** us
    p = token_dogrulugu(n)
    tam = p ** HANE
    print(f"{n:>9.0e}   {p:>14.1%}   {tam:>20.2%}")
```

```text
parametre   token doğruluğu   tam eşleşme (10 hane)
    1e+08            13.6%                  0.00%
    3e+08            24.4%                  0.00%
    1e+09            36.8%                  0.00%
    3e+09            49.3%                  0.08%
    1e+10            60.6%                  0.67%
    3e+10            70.1%                  2.88%
    1e+11            77.8%                  8.11%
    3e+11            83.7%                 16.89%
    1e+12            88.2%                 28.40%
    3e+12            91.5%                 41.01%
    1e+13            93.9%                 53.21%
```

`token_dogrulugu` fonksiyonundaki `kayip`, tek bir token için ortalama kaybı temsil eder; ölçek büyüdükçe kuvvet yasasıyla düşer. `math.exp(-kayip)` bu kaybı doğru tahmin olasılığına çevirir. Döngü, parametre sayısını yarım büyüklük sırası adımlarla (10^8, 10^8,5 ≈ 3 × 10⁸, ...) artırır; çıktıdaki `3e+08` gibi değerler yuvarlanmış gösterimdir. `:.1%` biçimi sayıyı yüzde olarak yazar.

Sütunları karşılaştırın:

- **Token doğruluğu** her adımda düzgünce artıyor: %14, %24, %37, %49... Burada hiçbir sıçrama yok.
- **Tam eşleşme** 10⁹ parametreye kadar %0,00 görünüyor, sonra hızla tırmanıyor. Bir grafikte bu, tam bir "ortaya çıkan yetenek" gibi görünür.

İki sütun **aynı modellerden** geliyor. Değişen yalnızca ölçüttür. %50'lik bir token doğruluğu, 10 hanenin hepsini birden tutturma ihtimalini 0,5¹⁰ ≈ %0,1'e indirir. Token doğruluğundaki küçük ve düzgün artışlar, 10. kuvvet alındığında başta görünmez, sonra birden büyür.

<LlmEmergenceMetricDiagram />

::: tip Akılda tutun
Hepsi ya da hiçbiri mantığıyla çalışan bir ölçüt (tam eşleşme), düzgün iyileşen bir modeli bile sıçrıyormuş gibi gösterebilir. Bir sıçrama gördüğünüzde aynı sonuçlara sürekli bir ölçütle de bakın.
:::

## Çözünürlük sorunu: küçük test kümeleri

Schaeffer ve arkadaşları ikinci bir nedene daha dikkat çeker: **test kümesinin küçüklüğü**. 100 soruluk bir testte ölçebileceğiniz en küçük başarı farkı %1'dir. Gerçek başarısı %0,1 olan bir model büyük ihtimalle 100 sorunun hiçbirini doğru yapamaz ve "%0" görünür. Makale buna ölçümün **çözünürlüğü** der: bir mikroskobun ayırt edebileceği en küçük ayrıntı gibi.

Aynı oyuncak model ailesini 100 soruluk ve 100.000 soruluk iki testle ölçelim. Her soruya doğru cevap verip vermediğini, gerçek başarı oranına göre rastgele belirliyoruz. `random.Random(7)` ile sabit bir tohum (**seed**) kullandığımız için kod her çalıştığında aynı sonucu verir.

```python
import math
import random

C = 1e9
ALFA = -0.3
HANE = 10

def tam_eslesme(parametre):
    return math.exp(-(parametre / C) ** ALFA) ** HANE

def test_et(gercek_oran, soru_sayisi, rng):
    dogru = sum(1 for _ in range(soru_sayisi) if rng.random() < gercek_oran)
    return dogru / soru_sayisi

rng = random.Random(7)
print("parametre   gerçek oran   100 soruyla   100.000 soruyla")
for us in [9, 9.5, 10, 10.5, 11]:
    n = 10 ** us
    gercek = tam_eslesme(n)
    kucuk = test_et(gercek, 100, rng)
    buyuk = test_et(gercek, 100_000, rng)
    print(f"{n:>9.0e}   {gercek:>10.3%}   {kucuk:>10.1%}   {buyuk:>14.3%}")
```

```text
parametre   gerçek oran   100 soruyla   100.000 soruyla
    1e+09       0.005%         0.0%           0.003%
    3e+09       0.084%         0.0%           0.085%
    1e+10       0.666%         2.0%           0.647%
    3e+10       2.878%         1.0%           2.796%
    1e+11       8.112%         7.0%           8.007%
```

`test_et` fonksiyonu her soru için 0 ile 1 arasında rastgele bir sayı çeker; sayı gerçek orandan küçükse soru "doğru" sayılır. 100 soruluk testte en küçük iki model %0 görünüyor: sanki görevi hiç yapamıyorlar. 100.000 soruluk testte ise ikisinin de sıfırdan farklı, küçük ama ölçülebilir bir başarısı olduğu görülüyor. Küçük testin sonuçları ayrıca gürültülü: 10¹⁰'luk model %2,0, daha büyük olan 3 × 10¹⁰'luk model %1,0 almış. Schaeffer ve arkadaşları InstructGPT/GPT-3 aritmetik görevlerinde test verisini artırınca, tam eşleşme ölçütünde bile bütün modellerin şans düzeyinin üstünde olduğunu ve başarının düzgün arttığını buldu.

::: warning Küçük bir testteki %0 "hiç yapamıyor" demek değildir
Bir modelin bir görevde "sıfır" aldığını görmek, o görevi hiç yapamadığını göstermez. Test küçükse, gerçek başarı ölçümün çözünürlüğünün altında kalmış olabilir. Ölçekle ilgili bir sonuç çıkarmadan önce test kümesinin büyüklüğünü kontrol edin.
:::

## Peki gerçek bir ortaya çıkma yok mu?

Tartışmayı "biri haklı, öbürü haksız" diye okumamak gerekir. İki taraf da aslında birbirine yakın şeyler söyler.

**Wei ve arkadaşları ölçütün etkisini zaten görmüştü.** Makalelerinin tartışma bölümü, uzun cevaplarda tam eşleşme ölçütünün "birikimli küçük iyileşmeleri ortaya çıkma gibi gösterebileceğini" yazar. Altı BIG-Bench görevinde kaybın, başarı ölçütü rastgele düzeyde kalırken bile küçük modellerde iyileşmeye devam ettiğini de raporlarlar. Ama bunun her şeyi açıklamadığını, çünkü ortaya çıkmanın kısmi puan sorunu olmayan sınıflandırma görevlerinde de görüldüğünü ekler.

**Schaeffer ve arkadaşları büyük modellerin ortaya çıkan yetenekleri olamayacağını söylemez.** Makalenin tartışma bölümü bunu açıkça belirtir. Söyledikleri, daha önce iddia edilen örneklerin büyük ihtimalle analiz seçimlerinden kaynaklandığıdır.

Pratikte iki görüş şu noktada buluşur:

- **Kullanıcı açısından sıçrama gerçektir.** 10 haneli bir sayıyı %0,1 ihtimalle doğru yazan bir model, sizin işinize yaramaz. %50 ihtimalle doğru yazan ise işe yarayabilir. Bir görevi "kullanılabilir" hale getiren eşik, alttaki iyileşme düzgün olsa bile gerçek bir eşiktir.
- **Tahmin açısından sıçrama çoğu zaman görünüştür.** Sürekli bir ölçüt (kayıp, token düzenleme uzaklığı, doğru cevabın olasılığı) seçerseniz, büyük modelin başarısını küçük modellerden tahmin etmek çoğu zaman mümkündür. Llama 3 raporunun kullandığı yöntem de buna dayanır: önce hesap ile doğru cevabın olasılığı arasındaki düzgün ilişkiyi kurar, sonra bu olasılığı test başarısına çevirir.
- **Eşik sabit değildir.** Wei ve arkadaşları da bir yeteneğin daha iyi veri, mimari ya da eğitim yöntemiyle daha küçük modellerde elde edilebileceğini vurgular. Örneğin talimat ayarı ilk başta yalnızca 68 milyar parametre ve üstündeki modellerde işe yaramıştı; kısa süre sonra 11 milyar parametreli farklı mimarili bir modelde de benzer davranış elde edildi.

::: tip Akılda tutun
Kullanıcı için bir yeteneğin "işe yarar" hale geldiği eşik gerçektir. Ama bu eşiğe genellikle düzgün bir iyileşmeyle varılır ve sürekli ölçütlerle önceden görülebilir. Ortaya çıkma iddiasını değerlendirirken önce ölçütü sorgulayın.
:::

::: danger Öngörülemezlik bir güvenlik sorunudur
Bir modelin zararlı bir beceriyi (örneğin güvenlik açığı bulma ya da tehlikeli bilgi üretme) ne zaman kazanacağını bilemiyorsanız, onu kullanıma sunmadan önce yeterince test etmeniz zorlaşır. Schaeffer ve arkadaşlarının bulgusu burada iki yönlüdür. İyi haber: doğru ölçütlerle bu tür yetenekler çoğu zaman önceden izlenebilir. Kötü haber: yalnızca "geçti/kaldı" türünden kaba ölçütlere bakan bir değerlendirme, yaklaşan bir yeteneği son ana kadar gözden kaçırabilir. Bu yüzden güvenlik değerlendirmelerinde sürekli ölçütler ve yeterince büyük test kümeleri kullanmak, [Sorumlu yapay zeka](../03-fundamentals/responsible-ai) ve [Yapay zeka yönetişimi](../03-fundamentals/governance) uygulamalarının bir parçasıdır. Değerlendirme yöntemlerinin ayrıntısı [Model değerlendirme ve doğrulama](./model-evaluation) konusundadır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Ortaya çıkan yetenek | Emergent ability | Küçük modellerde bulunmayan, büyük modellerde bulunan ve küçüklerden tahmin edilemeyen yetenek. |
| Ortaya çıkma | Emergence | Nicel değişimin nitel bir davranış değişikliğine yol açması. |
| Faz geçişi | Phase transition | Bir sistemin davranışının belli bir noktada birden değişmesi. |
| Az örnekli istem | Few-shot prompting | Prompt'a birkaç çözülmüş örnek koyarak modele görevi gösterme. |
| Düşünce zinciri | Chain of thought | Modelden cevaptan önce ara adımları yazmasını isteme yöntemi. |
| Karalama defteri | Scratchpad | Modelin ara hesaplarını yazdığı alan. |
| Ölçüt | Metric | Model çıktısını puanlayan kural. |
| Tam eşleşme | Exact string match | Çıktı hedefle birebir aynıysa 1, değilse 0 puan veren ölçüt. |
| Çoktan seçmeli not | Multiple choice grade | En yüksek olasılık doğru şıktaysa 1, değilse 0 puan veren ölçüt. |
| Token düzenleme uzaklığı | Token edit distance | Çıktıyı hedefe çevirmek için kaç token'ın değişmesi gerektiğini sayan ölçüt. |
| Brier puanı | Brier score | Tahmin edilen olasılıkların gerçek sonuca ne kadar yakın olduğunu ölçen sürekli ölçüt. |
| Çözünürlük | Resolution | Bir ölçümün ayırt edebileceği en küçük fark; testte 1 / soru sayısı. |
| Tohum | Seed | Rastgele sayı üretecini aynı sonuçları verecek şekilde başlatan değer. |

## Özet

::: tip Özet
- Wei ve arkadaşları (2022) ortaya çıkan yeteneği şöyle tanımladı: küçük modellerde yok, büyük modellerde var ve küçük modellerden tahmin edilemiyor.
- Derledikleri örnekler arasında 3 haneli toplama (GPT-3, ≈ 2 × 10²² FLOP), MMLU (GPT-3 175B), WiC (PaLM 540B) ve ancak yaklaşık 100 milyar parametrede işe yarayan düşünce zinciri yöntemi vardır.
- Bu iddia hem bilimsel merak hem de öngörülemeyen zararlı yetenekler konusunda endişe yarattı.
- Schaeffer ve arkadaşları (2023, NeurIPS 2023 ödülü), sıçramaların çoğunun tam eşleşme ve çoktan seçmeli not gibi keskin ölçütlerden ve küçük test kümelerinden kaynaklandığını gösterdi. Sürekli ölçütlerle aynı modeller düzgün iyileşir.
- Python deneyi: token doğruluğu %14'ten %94'e düzgünce artarken, 10 haneli tam eşleşme 10⁹ parametreye kadar %0 görünüp sonra hızla yükseliyor.
- Kullanıcı açısından bir görevin işe yarar hale geldiği eşik gerçektir; ama sürekli ölçütlerle çoğu zaman önceden görülebilir.
- Güvenlik değerlendirmelerinde kaba geçti/kaldı ölçütleri yerine sürekli ölçütler ve büyük test kümeleri kullanılmalıdır.
:::

## Kaynaklar

- [Wei ve ark. (2022): Emergent Abilities of Large Language Models (arXiv)](https://arxiv.org/abs/2206.07682)
- [Schaeffer, Miranda ve Koyejo (2023): Are Emergent Abilities of Large Language Models a Mirage? (arXiv)](https://arxiv.org/abs/2304.15004)
- [NeurIPS Blog: Announcing the NeurIPS 2023 Paper Awards](https://blog.neurips.cc/2023/12/11/announcing-the-neurips-2023-paper-awards/)
- [Kaplan ve ark. (2020): Scaling Laws for Neural Language Models (arXiv)](https://arxiv.org/abs/2001.08361)
- [Llama Team, Meta (2024): The Llama 3 Herd of Models (arXiv)](https://arxiv.org/abs/2407.21783)
