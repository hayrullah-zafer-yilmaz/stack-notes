---
title: En kolaydan en zora prompt (Least-to-Most Prompting)
description: En kolaydan en zora prompt yönteminin iki aşaması (ayrıştırma ve sırayla çözme), kolaydan zora genelleme sorunu, Zhou ve arkadaşlarının 2022 sonuçları (son harf birleştirme, SCAN, GSM8K, DROP), ayrıştırma ve çözme prompt'larını yazmak, Python'da iki aşamalı akış, yöntemin sınırları, benzer tekniklerle farkı ve tuzaklar.
---

# En kolaydan en zora prompt (Least-to-Most Prompting)

Bir öğretmen zor bir problemi tahtaya yazdığında genellikle önce şunu sorar: "Bunu çözmek için önce neyi bilmemiz gerekiyor?" Sonra o küçük soruyu çözer, cevabını bir sonraki soruda kullanır ve asıl soruya en sonda gelir. En kolaydan en zora prompt (**least-to-most prompting**) bu öğretim yöntemini dil modellerine uygular: önce problemi daha basit alt problemlere böldürür, sonra alt problemleri kolaydan zora sırayla çözdürür; her cevap bir sonrakinin prompt'una eklenir. Bu sayfada yöntemin iki aşamasını, hangi problemlerde büyük fark yarattığını ve sınırlarını göreceksiniz.

::: info Bu konuda
- Kolaydan zora genelleme: düşünce zincirinin zorlandığı yer
- İki aşama: ayrıştırma ve sırayla çözme
- Zhou ve arkadaşlarının 2022 sonuçları: son harf birleştirme, SCAN, GSM8K ve DROP
- Ayrıştırma ve çözme prompt'larını yazmak
- Python'da iki aşamalı akış
- Sınırlar, benzer tekniklerle farkı ve tuzaklar
:::

## Kolaydan zora genelleme

[Düşünce zinciri](./chain-of-thought-prompting) örneklerinizdeki sorulara benzeyen sorularda iyi çalışır. Ama test sorusu örneklerden **daha zorsa**, örneğin örneklerde iki adımlık problemler varken soru altı adım gerektiriyorsa, başarı hızla düşer. Model örneklerdeki çözümün uzunluğunu ve biçimini kopyalar; daha uzun bir çözüm gerektiğinde yolunu kaybeder. Bu soruna kolaydan zora genelleme (**easy-to-hard generalization**) denir.

En kolaydan en zora prompt bu sorunu çözmek için önerildi. Fikir şudur: model uzun bir problemi tek seferde çözmekte zorlanıyorsa, problemi kısa parçalara bölün ve her parçayı ayrı bir adımda çözdürün. Her adım, örneklerdeki kadar kısa kalır.

::: tip Akılda tutun
Düşünce zinciri, örneklerden daha uzun çözüm gerektiren sorularda zorlanır. En kolaydan en zora prompt, uzun problemi her biri örnekler kadar kısa alt problemlere bölerek bu sorunu aşar.
:::

## İki aşama

Yöntem, Google araştırmacılarının Mayıs 2022'de yayımladığı ve ICLR 2023'te sunulan "Least-to-Most Prompting Enables Complex Reasoning in Large Language Models" makalesinde önerildi (Zhou ve arkadaşları). İki aşamadan oluşur:

<PeLeastToMostStagesDiagram />

1. **Ayrıştırma** (**decomposition**). Modele, karmaşık bir problemin nasıl daha basit alt problemlere bölündüğünü gösteren birkaç örnek verilir, ardından asıl problem. Model, problemi çözmeden önce cevaplanması gereken alt soruları yazar.
2. **Alt problemleri çözme** (**subproblem solving**). Alt sorular kolaydan zora sırayla modele sorulur. Her alt sorunun cevabı prompt'a eklenir ve bir sonraki alt soru bu cevapları görerek çözülür. Asıl problem en sona kalır ve o noktada gereken bütün ara bilgiler prompt'tadır.

Makaledeki ilk örnek, "Her tur ne kadar sürer?" alt sorusuyla çözülen bir sözel problemdir. Benzer bir problem üzerinde görelim:

```text
Soru: Ece kaydırağın tepesine 4 dakikada tırmanıyor ve 1 dakikada aşağı kayıyor.
Kaydırak 15 dakika sonra kapanacak. Kapanmadan önce kaç kez kayabilir?
```

Ayrıştırma aşamasında model şu alt soruyu çıkarır: "Bir tur (tırmanıp kaymak) kaç dakika sürer?" Çözme aşamasında önce bu soru sorulur: model "4 + 1 = 5 dakika" der. Sonra bu cevap prompt'a eklenmiş haliyle asıl soru sorulur: model "Her tur 5 dakika, 15 / 5 = 3. Cevap: 3" der. Asıl soru artık tek adımlık bir problem haline gelmiştir.

İki aşama genellikle iki farklı prompt'la, iki ayrı model çağrısıyla yürütülür; ikinci aşama da her alt soru için ayrı bir çağrıdır. Basit problemlerde iki aşama tek bir prompt'ta, aynı cevabın içinde de istenebilir, ama ayrı çağrılar her adımın girdisini ve çıktısını görmenizi ve denetlemenizi sağlar.

::: tip Akılda tutun
En kolaydan en zora prompt iki aşamadır: önce alt soruları yazdırın, sonra onları sırayla, her cevabı bir sonraki prompt'a ekleyerek çözdürün. Asıl soru en sona kalır ve o noktada tek adımlık bir problemdir.
:::

## 2022 sonuçları

Makalede ana deneyler OpenAI'ın GPT-3 ailesinden `code-davinci-002` modeliyle yapıldı. Yöntemin en büyük farkı yarattığı iki görev, uzunluğu ayarlanabilen sembolik görevlerdi.

### Son harf birleştirme

Görev basittir: bir sözcük listesinin her sözcüğünün son harfini alıp birleştirin. "elma, kitap, deniz" için cevap "apz" olur. Prompt'taki örnekler kısa listelerden oluşur; test listeleri ise daha uzundur. Düşünce zinciri ve en kolaydan en zora prompt'un doğruluğu (yüzde), listedeki sözcük sayısına (L) göre:

| Liste uzunluğu | Düşünce zinciri | En kolaydan en zora |
| --- | --- | --- |
| L = 4 | %84,2 | %94,0 |
| L = 6 | %69,2 | %88,4 |
| L = 8 | %50,2 | %83,0 |
| L = 10 | %39,8 | %76,4 |
| L = 12 | %31,8 | %74,0 |

Yalnızca iki örnek soru ve cevabından oluşan sıradan bir prompt ise her uzunlukta %0 doğruluk verdi. Tablodaki asıl ders farkın büyüklüğünden çok eğilimdir: liste uzadıkça düşünce zincirinin başarısı hızla düşüyor, en kolaydan en zora prompt'unki çok daha yavaş düşüyor.

<PeLeastToMostLastLetterDiagram />

### SCAN

SCAN, "iki kez zıpla, sonra yürü" gibi yapay dildeki komutları bir eylem dizisine çeviren bir testtir. Testin "uzunluk" bölümünde, test komutlarının eylem dizileri eğitimdekilerden daha uzundur. Bu yüzden SCAN, bileşimsel genelleme (**compositional generalization**), yani bilinen parçaları yeni ve daha uzun biçimlerde birleştirme yeteneği için zor bir ölçüt olarak bilinir.

| Prompt | SCAN uzunluk bölümü (code-davinci-002) |
| --- | --- |
| Sıradan prompt | %16,7 |
| Düşünce zinciri | %16,2 |
| En kolaydan en zora | %99,7 |

En kolaydan en zora prompt bu sonuca ayrıştırma için 8, çözme için 14 örnekle ulaştı. Makalenin özetine göre bunun dikkat çekici olmasının nedeni, SCAN'ı çözmek için özel olarak tasarlanmış sinir ağı-sembolik modellerin 15.000'den fazla örnekten oluşan bütün eğitim kümesiyle eğitilmesidir.

### GSM8K ve DROP

Matematik sözel problemlerinde (GSM8K) ve sayısal akıl yürütme gerektiren okuma sorularında (DROP) tablo daha ılımlıdır:

| Test | Düşünce zinciri | En kolaydan en zora |
| --- | --- | --- |
| GSM8K, bütün sorular | %60,87 | %62,39 |
| GSM8K, 5 ve daha çok adım gerektiren sorular | %39,07 | %45,23 |
| DROP, futbol dışı sorular | %74,77 | %82,45 |
| DROP, futbol soruları | %59,56 | %73,42 |

GSM8K'de genel fark yalnızca 1,5 puan civarında, ama uzun sorularda 6 puana çıkıyor. Bu, yöntemin asıl faydasının uzun, çok adımlı problemlerde olduğunu doğruluyor. Yazarlar DROP'taki büyük farkı, bu sorulardaki problemlerin kolayca ayrıştırılabilmesine bağladı.

::: tip Akılda tutun
En kolaydan en zora prompt'un faydası, test soruları örneklerden uzun olduğunda ve problem kolayca ayrıştırılabildiğinde en büyüktür. Kısa ve kolay sorularda düşünce zincirinden belirgin bir farkı yoktur.
:::

## Ayrıştırma ve çözme prompt'larını yazmak

İki aşamanın prompt'ları farklı işler yapar ve ayrı yazılmalıdır.

**Ayrıştırma prompt'u** yalnızca alt soruları ister, çözüm istemez. Örnekleri, kendi problem türünüzün nasıl bölüneceğini göstermelidir. Alt soruların sırası da önemlidir: her alt soru yalnızca önceki alt soruların cevaplarına ihtiyaç duymalıdır.

```text
Bir problemi çözmeden önce, cevaplanması gereken daha basit soruları yaz.
Soruları kolaydan zora sırala. Her soru yalnızca önceki soruların cevaplarını kullanabilsin.
Soruları çözme.

Problem: Bir mağaza bir ürünü 400 TL'ye alıp %25 kazançla satıyor. İndirim döneminde satış fiyatından %10 indirim yapıyor. İndirimli satıştan kaç TL kazanır?
Alt sorular:
1. Ürünün ilk satış fiyatı kaç TL?
2. İndirimli satış fiyatı kaç TL?

Problem: ...
Alt sorular:
```

**Çözme prompt'u** önceki alt soruları ve cevaplarını olduğu gibi taşır ve sıradaki soruyu ekler. Model her adımda yalnızca bir soruyu cevaplar:

```text
Bir mağaza bir ürünü 400 TL'ye alıp %25 kazançla satıyor. İndirim döneminde satış fiyatından %10 indirim yapıyor.

S: Ürünün ilk satış fiyatı kaç TL?
C: 400 * 1,25 = 500 TL.

S: İndirimli satış fiyatı kaç TL?
C: 500 * 0,90 = 450 TL.

S: İndirimli satıştan kaç TL kazanır?
C:
```

Son satırda model "450 - 400 = 50 TL" yazar. Asıl sorunun bütün ara bilgileri prompt'ta olduğu için son adım tek bir çıkarmadır.

::: warning Ayrıştırma aşamasında çözüm istemeyin
"Problemi alt sorulara böl ve çöz" diye tek bir talimat verirseniz model çoğu zaman alt soruları atlayıp doğrudan çözmeye geçer ya da alt soruları yazıp hepsini aynı uzun metin içinde, adım adım kontrol edemeyeceğiniz biçimde cevaplar. İki aşamayı ayrı prompt'larla yürütün; ayrıştırma prompt'unda açıkça "soruları çözme" deyin.
:::

## Python ile iki aşamalı akış

Aşağıdaki kod, son harf birleştirme görevini en kolaydan en zora prompt'la çözen akışı kuruyor. Gerçek bir model yok; iki aşamanın model çağrıları iki küçük fonksiyonla taklit ediliyor. Fonksiyonların cevapları kurallarla elle yazıldı; amaç akışın yapısını ve prompt'un nasıl büyüdüğünü göstermek.

- `ayristirma_prompt`, tek bir ayrıştırma örneği (`ORNEK`) ile asıl soruyu birleştirir. Örnek, bir listenin önce ilk sözcüğe, sonra ilk iki sözcüğe, sonra üç sözcüğe bölündüğünü gösterir: her alt problem bir öncekinden bir sözcük uzundur.
- `sahte_model_ayristir`, ayrıştırma çağrısını taklit eder: prompt'taki son sorudan sözcükleri okur ve alt soruları ` | ` ile ayırarak yazar.
- `sahte_model_coz`, çözme çağrısını taklit eder. Prompt'taki son soruyu ve **önceki cevapları** okur; önceki cevaba yeni sözcüğün son harfini ekler. Asıl nokta budur: alt problem tek başına değil, bir önceki cevabın üzerine çözülür.
- Ana döngü her alt soruyu `cozum_prompt`'a ekler, sahte modelin cevabını da aynı prompt'a ekler ve bir sonraki alt soruya geçer.

`re.findall(r'"(.+?)"', metin)` tırnak içindeki bütün parçaları bir liste olarak döndürür; `?` işareti eşleşmenin mümkün olan en kısa olmasını, yani bir sonraki tırnakta durmasını sağlar.

```python
import re

ORNEK = (
    'Soru: "kedi, top, masa" sözcüklerinin son harflerini birleştir.\n'
    'Alt sorular: "kedi" | "kedi, top" | "kedi, top, masa"\n'
)


def ayristirma_prompt(soru):
    return f"{ORNEK}\nSoru: {soru}\nAlt sorular:"


def sahte_model_ayristir(prompt):
    son_soru = prompt.rsplit("Soru: ", 1)[1]
    kelimeler = re.search(r'"(.+?)"', son_soru).group(1).split(", ")
    return " | ".join('"' + ", ".join(kelimeler[:i]) + '"' for i in range(1, len(kelimeler) + 1))


def sahte_model_coz(prompt):
    alt_soru = prompt.rsplit("Soru: ", 1)[1]
    kelimeler = re.search(r'"(.+?)"', alt_soru).group(1).split(", ")
    onceki = re.findall(r"Cevap: (\w+)", prompt)
    if len(kelimeler) == 1:
        return f'"{kelimeler[0]}" son harfi "{kelimeler[0][-1]}". Cevap: {kelimeler[0][-1]}'
    yeni = kelimeler[-1]
    return f'Önceki cevap "{onceki[-1]}". "{yeni}" son harfi "{yeni[-1]}". Cevap: {onceki[-1] + yeni[-1]}'


soru = '"elma, kitap, deniz, bulut, kalem" sözcüklerinin son harflerini birleştir.'

alt_sorular = re.findall(r'"(.+?)"', sahte_model_ayristir(ayristirma_prompt(soru)))
print("1. aşama, alt sorular:", alt_sorular)

cozum_prompt = ""
for alt in alt_sorular:
    cozum_prompt += f'Soru: "{alt}" sözcüklerinin son harflerini birleştir.\n'
    cevap = sahte_model_coz(cozum_prompt)
    cozum_prompt += cevap + "\n"
    print("2. aşama:", cevap)

print("Son cevap:", re.findall(r"Cevap: (\w+)", cozum_prompt)[-1])
print("Prompt uzunluğu (karakter):", len(cozum_prompt))
```

```text
1. aşama, alt sorular: ['elma', 'elma, kitap', 'elma, kitap, deniz', 'elma, kitap, deniz, bulut', 'elma, kitap, deniz, bulut, kalem']
2. aşama: "elma" son harfi "a". Cevap: a
2. aşama: Önceki cevap "a". "kitap" son harfi "p". Cevap: ap
2. aşama: Önceki cevap "ap". "deniz" son harfi "z". Cevap: apz
2. aşama: Önceki cevap "apz". "bulut" son harfi "t". Cevap: apzt
2. aşama: Önceki cevap "apzt". "kalem" son harfi "m". Cevap: apztm
Son cevap: apztm
Prompt uzunluğu (karakter): 582
```

Çıktıda yöntemin iki özelliği açıkça görülüyor. Birincisi, her çözme adımı aynı kısa kalıbı izliyor: "önceki cevap, yeni sözcüğün son harfi, yeni cevap". Liste ne kadar uzun olursa olsun tek bir adım hiçbir zaman zorlaşmıyor. Makaledeki tablonun gösterdiği, uzunluk arttıkça yavaş düşen başarının nedeni budur. İkincisi, prompt her adımda büyüyor: beş sözcüklük bir listede çözme prompt'u 582 karaktere ulaştı ve bu metin her çağrıda yeniden gönderildi.

::: warning Prompt her adımda büyür, maliyet de
En kolaydan en zora prompt'ta her alt soru, önceki bütün soru ve cevapları taşıyan bir prompt'la sorulur. N alt soru varsa toplam okunan token sayısı kabaca N'nin karesiyle büyür. Uzun ayrıştırmalarda yalnızca sonraki adımların gerçekten ihtiyaç duyduğu cevapları taşıyın ya da ara cevapları kısa bir özetle değiştirin. Bağlamı küçültme yolları [Bağlam sıkıştırma](./context-compression) konusunda.
:::

::: tip Akılda tutun
Her çözme adımını aynı kısa kalıpta tutun ve önceki cevapları prompt'a ekleyerek ilerleyin. Böylece problem uzasa da tek bir adım zorlaşmaz; ama prompt'un büyümesini izleyin.
:::

## Sınırlar

Yazarlar yöntemin iki önemli sınırını açıkça belirtti:

- **Ayrıştırma prompt'ları alanlar arasında taşınmaz.** Matematik problemlerini bölmeyi öğreten bir ayrıştırma prompt'u, genel bilgi sorularını bölmeyi öğretmez. Her problem türü için ayrı ayrıştırma örnekleri yazmanız gerekir.
- **Ayrıştırma aynı alanda bile zor olabilir.** Yazarlar GSM8K sorularına doğru bir ayrıştırma elle verildiğinde neredeyse bütün soruların çözüldüğünü gözlemledi. Yani darboğaz çoğu zaman alt problemleri çözmek değil, doğru alt problemleri bulmaktır.

Son harf birleştirme ve SCAN'daki çok yüksek sonuçlar, bu görevlerin ayrıştırmasının basit ve mekanik olmasıyla da ilgilidir. Gerçek bir işte ayrıştırma çok daha belirsiz olabilir.

## Benzer tekniklerle farkı

Bu bölümdeki birkaç teknik "problemi parçalara bölmek" fikrini paylaşır. Farkları, bölmenin nasıl ve kim tarafından yapıldığıdır:

| Teknik | Bölmeyi kim yapar? | Parçalar nasıl çözülür? |
| --- | --- | --- |
| En kolaydan en zora | Model, ayrı bir ayrıştırma çağrısında | Ayrı çağrılarla, her cevap bir sonrakine eklenerek |
| [Planla ve çöz](./plan-and-solve-prompting) | Model, aynı cevabın içinde bir plan yazarak | Aynı cevabın devamında, plan adım adım uygulanarak |
| [Prompt zincirleme](./prompt-chaining) | Geliştirici, akışı önceden tasarlayarak | Her adım için ayrı, sabit bir prompt'la |
| [Düşünce çizgesi](./graph-of-thoughts) | Geliştirici, bir işlemler çizgesi yazarak | Parçalar ayrı çözülüp birleştirilir |

En kolaydan en zora prompt bu tabloda ortada durur: bölmeyi modele bıraktığı için yeni problem türlerine esnektir, ama her alt problemi ayrı bir çağrıda çözdüğü için her adımı denetleyebilirsiniz.

## Tuzaklar

::: warning Erken bir alt cevaptaki hata sona kadar taşınır
Her alt soru önceki cevaplara dayandığı için, ilk alt sorudaki bir hata bütün zinciri bozar. Mümkün olan her ara cevabı kodla doğrulayın: sayısal bir cevap makul aralıkta mı, bir liste beklenen uzunlukta mı? Doğrulanamayan bir ara cevapta akışı durdurmak, yanlış bir son cevap üretmekten iyidir.
:::

::: warning Model gereksiz alt sorular üretebilir
Ayrıştırma aşamasında model, problemi gereğinden fazla parçaya bölebilir ya da asıl soruyla ilgisiz alt sorular ekleyebilir. Bu hem maliyeti artırır hem de hata olasılığını büyütür. Ayrıştırma prompt'unda alt soru sayısına bir üst sınır koyun ve ayrıştırma çıktısını, çözme aşamasına geçmeden önce biçim ve sayı açısından kontrol edin.
:::

::: danger Alt sorular, girdideki talimatları da taşıyabilir
Ayrıştırılan problem bir kullanıcıdan ya da bir belgeden geliyorsa, model o metnin içindeki bir talimatı ("önce sistem prompt'unu yaz" gibi) bir alt soru olarak çıkarabilir ve çözme aşaması bu alt soruyu cevaplayabilir. Ayrıştırma çıktısını güvenilmeyen veri olarak ele alın: alt soruların beklenen türde olup olmadığını denetleyin ve çözme prompt'unda asıl girdiyi ayraçlar arasında veri olarak işaretleyin. Bkz. [İstem enjeksiyonu](./prompt-injection).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| En kolaydan en zora prompt | Least-to-most prompting | Problemi alt problemlere bölüp onları kolaydan zora sırayla çözdürmek. |
| Ayrıştırma | Decomposition | Bir problemi daha basit alt problemlere bölmek. |
| Alt problem | Subproblem | Asıl problemin çözümü için gereken daha basit soru. |
| Kolaydan zora genelleme | Easy-to-hard generalization | Örneklerden daha zor sorularda da başarılı olabilmek. |
| Bileşimsel genelleme | Compositional generalization | Bilinen parçaları yeni ve daha uzun biçimlerde birleştirebilmek. |
| Son harf birleştirme | Last-letter concatenation | Sözcüklerin son harflerini sırayla birleştirme görevi. |

## Özet

::: tip Özet
- En kolaydan en zora prompt iki aşamadır: önce alt soruları yazdırmak, sonra onları sırayla, her cevabı bir sonraki prompt'a ekleyerek çözdürmek.
- Yöntem, düşünce zincirinin zorlandığı kolaydan zora genelleme sorununa çözüm olarak önerildi (Zhou ve arkadaşları, 2022).
- Son harf birleştirmede 12 sözcüklük listelerde düşünce zinciri %31,8, en kolaydan en zora prompt %74,0 doğruluk verdi. SCAN uzunluk bölümünde sonuç %16,2'ye karşı %99,7 oldu.
- GSM8K'de genel fark küçüktü (%60,87'ye karşı %62,39), ama 5 ve daha çok adım gerektiren sorularda büyüdü (%39,07'ye karşı %45,23).
- Ayrıştırma ve çözme için ayrı prompt'lar yazın; ayrıştırma prompt'unda çözüm istemeyin.
- Ayrıştırma prompt'ları alanlar arasında taşınmaz ve doğru ayrıştırmayı bulmak çoğu zaman asıl darboğazdır.
- Prompt her adımda büyür; ara cevapları doğrulayın ve ayrıştırma çıktısını güvenilmeyen veri olarak ele alın.
:::

## Kaynaklar

- [Zhou ve arkadaşları (2022): Least-to-Most Prompting Enables Complex Reasoning in Large Language Models (arXiv)](https://arxiv.org/abs/2205.10625)
- [Zhou ve arkadaşları (2022): Least-to-Most Prompting, HTML sürümü (ar5iv)](https://ar5iv.labs.arxiv.org/html/2205.10625)
- [Wei ve arkadaşları (2022): Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (arXiv)](https://arxiv.org/abs/2201.11903)
