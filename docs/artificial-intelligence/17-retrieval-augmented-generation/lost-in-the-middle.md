---
title: Ortada kaybolma sorunu (Lost-in-the-Middle Problem)
description: Liu ve arkadaşlarının "Lost in the Middle" çalışması (arXiv 2023, TACL 2024); denenen modeller, çok belgeli soru cevaplama ve anahtar-değer deneyleri, U biçimli eğri ve GPT-3.5-Turbo'nun beş ölçüm noktası, uzun bağlamlı modeller, mimari, soru yerleşimi, talimat ayarı ve model boyutunun etkisi, açık alan soru cevaplamada okuyucu doygunluğu, RAG'de parça sayısı ve sırası, kenarlara dizme, sonraki çalışmalar, kendi modelinizde konum taraması.
---

# Ortada kaybolma sorunu (Lost-in-the-Middle Problem)

Bir RAG sistemi doğru parçayı bulup bağlama koyduğunda işinin bittiğini düşünebilirsiniz. 2023'te yayımlanan bir çalışma bunun her zaman doğru olmadığını gösterdi: model, uzun bir bağlamın başındaki ve sonundaki bilgiyi iyi kullanırken ortasındaki bilgiyi belirgin biçimde daha az kullanıyordu. Bu sayfada çalışmanın tam olarak neyi ölçtüğünü, sonuçların ayrıntısını, etkinin nedenleri hakkında bulunanları ve bunun bir RAG hattında kaç parça vereceğinize ve onları hangi sırayla dizeceğinize etkisini göreceksiniz.

::: info Bu konuda
- Çalışma neyi ölçtü?
- Sonuç: U biçimli eğri
- Uzun bağlamlı modeller daha mı iyi?
- Neden olur?
- RAG için anlamı: kaç parça, hangi sıra?
- Sonraki çalışmalar
- Kendi modelinizde ölçmek
- Tuzaklar
:::

## Çalışma neyi ölçtü?

Çalışma, Nelson F. Liu, Kevin Lin, John Hewitt, Ashwin Paranjape, Michele Bevilacqua, Fabio Petroni ve Percy Liang'ın "Lost in the Middle: How Language Models Use Long Contexts" makalesidir. Temmuz 2023'te arXiv'de yayımlandı ve 2024'te Transactions of the Association for Computational Linguistics (TACL) dergisinin 12. cildinde basıldı. Bulgu, [Bağlam tasarımı](../15-prompt-engineering/context-design) sayfasında prompt tasarımı açısından kısaca anlatıldı; burada deneylerin ayrıntısına ve RAG'e etkisine bakıyoruz.

Yazarlar iki görev kullandı:

**1. Çok belgeli soru cevaplama.** NaturalQuestions-Open veri kümesinden 2.655 soru alındı. Her soru için modele birkaç Wikipedia pasajı verildi; pasajlar en fazla 100 token uzunluktaydı ve yalnızca biri cevabı içeriyordu. Diğerleri dikkat dağıtıcı (**distractor**) belgelerdi: MS MARCO verisiyle ince ayarlanmış Contriever getiricisinin bulduğu, yani soruyla ilgili görünen pasajlar. Modele toplam 10, 20 ya da 30 belge verildi ve cevabı içeren belgenin yeri değiştirildi. Bir cevap, modelin çıktısında doğru cevaplardan biri geçiyorsa doğru sayıldı; çıktı açgözlü kod çözmeyle (**greedy decoding**) üretildi.

**2. Anahtar-değer getirme.** Modele, rastgele UUID'lerden oluşan 75, 140 ya da 300 anahtar-değer çifti içeren bir JSON nesnesi verildi ve bir anahtarın değeri soruldu. Her ayarda 500 örnek vardı. Bu görev, dilsel anlamı tamamen dışarıda bırakır: model yalnızca bağlamın bir yerindeki diziyi bulup aynen kopyalamalıdır.

Denenen modeller MPT-30B-Instruct, LongChat-13B (16K), GPT-3.5-Turbo, GPT-3.5-Turbo (16K), Claude-1.3 ve Claude-1.3 (100K) idi; GPT-4 de deneylerin bir alt kümesinde denendi. Sonraki bölümlerde Llama-2 ve Flan modelleri de incelendi.

İkinci görevin varlığı önemlidir. Çok belgeli soru cevaplamada bir model ortadaki belgeyi "anlamadığı" için kaçırıyor olabilir; anahtar-değer görevinde anlamanın hiçbir rolü yoktur. Etki ikinci görevde de görülürse, sorun anlamada değil, bağlamdaki konumu kullanmadadır.

## Sonuç: U biçimli eğri

Çok belgeli soru cevaplamada doğruluk, cevabı içeren belgenin yerine göre U biçimli bir eğri çizdi: belge başta olduğunda en yüksek, ortada en düşük, sonda yeniden daha yüksek. Makalenin tablosuna göre GPT-3.5-Turbo'ya 20 belge verildiğinde sonuçlar şöyleydi. Aşağıdaki kod bu sayıları, modele hiç belge verilmediği durumla (**closed-book**, %56,1) karşılaştırarak bir metin grafiğine çeviriyor:

```python
# Liu ve arkadaşları (2023), GPT-3.5-Turbo, 20 belge: cevabı içeren belgenin yeri → doğruluk (%)
dogruluk = {1: 75.8, 5: 57.2, 10: 53.8, 15: 55.4, 20: 63.2}
belgesiz = 56.1

for yer, d in dogruluk.items():
    cubuk = "#" * round(d / 2)
    fark = d - belgesiz
    print(f"{yer:>2}. sıra {d:5.1f} {cubuk:<38} belgesize göre {fark:+.1f}")
print(f"belgesiz  {belgesiz:5.1f}")
```

```text
 1. sıra  75.8 ###################################### belgesize göre +19.7
 5. sıra  57.2 #############################          belgesize göre +1.1
10. sıra  53.8 ###########################            belgesize göre -2.3
15. sıra  55.4 ############################           belgesize göre -0.7
20. sıra  63.2 ################################       belgesize göre +7.1
belgesiz   56.1
```

Her çubuktaki `#` sayısı doğruluğun yarısıdır. Son sütun, belgeyi vermenin belge vermemeye göre ne kazandırdığını gösteriyor.

<RagLostInTheMiddleCurveDiagram />

Üç şey dikkat çekiyor:

- **Baş ile orta arasındaki fark büyük.** Cevap 1. sıradayken %75,8, 10. sıradayken %53,8: aynı bilgi, aynı model, yalnızca yer farklı ve 22 puanlık fark.
- **Ortada, belge vermemekten bile kötü.** Cevap 10. ya da 15. sıradayken doğruluk, modele hiç belge verilmediği durumun (%56,1) altında kaldı. Model cevabı bağlamda gördüğü halde kullanamadı; üstelik dikkat dağıtıcı belgeler, kendi bilgisiyle verebileceği cevabı da bozdu.
- **Tavan çok uzakta.** Modele yalnızca cevabı içeren belge verildiğinde doğruluk %88,3'tü. Yani 20 belgelik bağlamın en iyi yerinde bile, dikkat dağıtıcılar 12 puanı götürdü.

Anahtar-değer görevinde tablo modelden modele değişti. Makaleye göre Claude-1.3 ve Claude-1.3 (100K) denenen bütün uzunluklarda bu görevi neredeyse kusursuz yaptı. Diğer modeller özellikle 140 ve 300 çiftlik bağlamlarda zorlandı; GPT-3.5-Turbo, GPT-3.5-Turbo (16K) ve MPT-30B-Instruct en düşük sonucu, aranan çift bağlamın ortasındayken verdi.

::: tip Akılda tutun
Bağlamda bulunmak, kullanılmak demek değildir. 2023 modellerinde aynı bilgi, uzun bir bağlamın ortasındayken başındakinden 20 puandan fazla daha az kullanıldı ve ortadaki bilgi bazen hiç bilgi vermemekten kötü sonuç verdi.
:::

## Uzun bağlamlı modeller daha mı iyi?

Bağlam penceresi daha büyük olan sürümlerin bu sorunu çözdüğünü düşünebilirsiniz. Çalışma bunu da denedi: GPT-3.5-Turbo ile 16K sürümünü, Claude-1.3 ile 100K sürümünü karşılaştırdı. Sonuç, uzun bağlamlı sürümlerin bağlamı kullanmakta mutlaka daha iyi olmadığıydı: girdi iki sürümün penceresine de sığdığında, ikisinin başarımı neredeyse aynıydı. Büyük pencere, daha fazla metni **sığdırmayı** sağlar; sığan metnin her yerinin eşit **kullanılmasını** sağlamaz. Bağlam penceresinin kendisi [Bağlam uzunluğu](../10-large-language-models/context-length) sayfasında.

## Neden olur?

Yazarlar etkinin nedenini birkaç açıdan inceledi:

- **Mimari.** Yazarlar iki kodlayıcı-kod çözücü modeli de denedi: 512 token'lık dizilerle eğitilen Flan-T5-XXL ve 2048 token'lık bağlamla eğitilen Flan-UL2. Flan-UL2, girdi eğitim uzunluğunun içinde kaldığında bilginin yerindeki değişikliklerden görece az etkilendi. Girdi bu uzunluğu aşınca onun da başarımı, bilgi ortadayken düşmeye başladı; Flan-T5-XXL de benzer bir eğilim gösterdi.
- **Soruyu belgelerin hem önüne hem arkasına koymak.** Yazarlar buna soruya duyarlı bağlamlandırma (**query-aware contextualization**) dedi. Anahtar-değer görevinde bu, bütün modellerin 75, 140 ve 300 çiftlik ayarlarda neredeyse kusursuz sonuç vermesini sağladı. Çok belgeli soru cevaplamada ise eğilimleri çok az değiştirdi.
- **Talimat ayarı.** Talimatla ince ayarlanmamış temel model MPT-30B de U biçimini gösterdi; yani etki yalnızca talimat ayarından gelmiyor. Talimat ayarı mutlak doğruluğu artırdı ve en iyi ile en kötü konum arasındaki farkı yaklaşık %10'dan yaklaşık %4'e indirdi.
- **Model boyutu.** Llama-2 ailesinde U biçimi yalnızca büyük modellerde görüldü: 7 milyar parametreli modeller yalnızca sona yakın bilgiyi kayırıyordu (yenilik yanlılığı, **recency bias**), 13 ve 70 milyar parametreli modeller hem başı hem sonu kayırıyordu (başlangıç ve yenilik yanlılığı, **primacy** ve **recency**).

Yazarlar U biçimini psikolojideki sıralı konum etkisine (**serial-position effect**) benzetir: insanlar bir listenin ilk ve son öğelerini, ortadakilerden daha iyi hatırlar. Bu bir benzetmedir, bir açıklama değil; modellerdeki nedeni daha sonraki çalışmalar araştırdı.

## RAG için anlamı: kaç parça, hangi sıra?

Makale, sonuçların RAG'e etkisini doğrudan inceleyen bir vaka çalışması da içerir. Açık alan soru cevaplamada Contriever ile getirilen belge sayısı artırıldı. Getiricinin duyarlılığı, yani doğru belgenin getirilenler arasında olma oranı, belge sayısıyla artmaya devam etti. Ama modelin, yani okuyucunun doğruluğu çok daha önce doydu: yazarların ifadesiyle okuyucunun başarımı, getiricinin başarımı doymadan çok önce doyuma ulaştı. 20 yerine 50 belge vermek GPT-3.5-Turbo'da yaklaşık 1,5, Claude-1.3'te yaklaşık 1 puan kazandırdı. Yazarlar, okuyucuyu iyileştirmek için getirilen belgelerin etkili biçimde yeniden sıralanmasını ve sıralı listenin kısaltılmasını önerdi.

Bu bulgunun bir RAG hattına üç somut etkisi vardır:

**1. Az ve iyi parça verin.** Bağlama giren her ilgisiz parça hem doğru parçayı ortaya iter hem de kendisi bir dikkat dağıtıcıdır. Geniş getirin, yeniden sıralayın ve bağlama yalnızca eşiği geçen birkaç parçayı koyun ([RAG'de yeniden sıralama](./reranking)). Parçaları kısaltmak da bağlamı kısaltır ([Getirilen bağlamı sıkıştırma](./retrieval-compression)).

**2. En iyi parçaları kenarlara koyun.** Yeniden sıralayıcının sırası, prompt'taki sıra olmak zorunda değildir. Gao ve arkadaşlarının RAG taraması (2023/2024), yeniden sıralamanın en ilgili içeriği prompt'un kenarlarına taşıyabileceğini yazar. LongLLMLingua (Jiang ve arkadaşları, ACL 2024) da belgeleri önem puanına göre sıralayıp en önemlileri başa koyar ve bunu ortada kaybolma etkisine dayandırır. Aşağıdaki kod, sıralı bir listeyi "kenarlara dizen" basit bir fonksiyon: birinci parça başa, ikinci parça sona, üçüncü parça baştan ikinciye, dördüncü parça sondan ikinciye gider.

```python
def kenarlara_diz(sirali):
    bas, son = [], []
    for i, parca in enumerate(sirali):
        (bas if i % 2 == 0 else son).append(parca)
    return bas + son[::-1]


yeniden_siralanmis = ["p1", "p2", "p3", "p4", "p5", "p6"]  # p1 en ilgili
print("yeniden sıralayıcının sırası:", yeniden_siralanmis)
print("bağlamdaki sıra            :", kenarlara_diz(yeniden_siralanmis))
```

```text
yeniden sıralayıcının sırası: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6']
bağlamdaki sıra            : ['p1', 'p3', 'p5', 'p6', 'p4', 'p2']
```

`enumerate` her parçanın sırasını veriyor; çift sıradakiler (`i % 2 == 0`: p1, p3, p5) `bas` listesine, tek sıradakiler (p2, p4, p6) `son` listesine gidiyor. `son[::-1]` ikinci listeyi ters çeviriyor ki en iyisi (p2) en sona düşsün. Sonuçta en zayıf iki parça (p5, p6) ortada.

<RagLostInTheMiddleOrderingDiagram />

Bu dizilişin işe yarayıp yaramadığı modele bağlıdır. Llama-2 7B gibi yalnızca yenilik yanlılığı gösteren bir modelde en iyi parçayı başa koymak kötü bir seçim olabilir; o modelde en iyi parça sona, sorunun hemen önüne konmalıdır. Parçaların sırasına karar vermenin diğer ölçütleri, örneğin belge içi sırayı ya da tarihi korumak, [Bağlam sıralama](./context-ranking) sayfasında.

**3. Soruyu doğru yere koyun.** Anahtar-değer deneyinde soruyu belgelerin hem önüne hem arkasına koymak büyük fark yarattı; soru cevaplamada az fark yarattı. Sağlayıcıların uzun belgeli prompt'lar için önerileri (belgeler üstte, soru sonda; talimatlar başta ve sonda) [Bağlam tasarımı](../15-prompt-engineering/context-design) sayfasında karşılaştırıldı. Uzun bağlamlı RAG prompt'larında soruyu belgelerden sonra yazmak ve gerekiyorsa en önemli talimatı orada tekrar etmek iyi bir başlangıçtır.

::: tip Akılda tutun
Ortada kaybolmaya karşı önce bağlamı kısaltın: az ve iyi parça. Sonra en iyi parçaları kenarlara, soruyu sona koyun. Ama hangi dizilişin işe yaradığını kendi modelinizde ölçün.
:::

## Sonraki çalışmalar

Çalışma 2023 modelleriyle yapıldı. Sonraki çalışmalar etkinin nedenini ve çaresini araştırdı. İki örnek:

- **Hsieh ve arkadaşları, "Found in the Middle: Calibrating Positional Attention Bias Improves Long Context Utilization" (Findings of ACL 2024).** Yazarlar sorunu konumsal bir dikkat yanlılığına bağladı: modeller, ilgisinden bağımsız olarak girdinin başındaki ve sonundaki token'lara daha fazla dikkat veriyor ve bu da U biçimli bir örüntü oluşturuyordu. Bu yanlılığı düzelten bir ayarlama yöntemi önerdiler; yöntem uzun bağlamda ilgili bilgiyi bulmayı iyileştirdi ve çeşitli RAG görevlerinde mevcut yöntemleri 15 yüzde puanına kadar geçti.
- **An ve arkadaşları, "Make Your LLM Fully Utilize the Context" (arXiv 2024).** Yazarlar sorunu, uzun bağlam eğitiminde "bilgi her konumda olabilir" fikrinin yeterince açık öğretilmemesine bağladı. 4K ile 32K token arasındaki bağlamlarda kısa bir parçaya dikkat etmeyi ve birden çok parçayı birleştirmeyi gerektiren yapay bir soru-cevap verisiyle Mistral-7B'yi eğitip FILM-7B'yi elde ettiler. Model, 32K'lık penceresinin her yerinden bilgiyi güvenilir biçimde bulabildi; NarrativeQA'da F1 23,5'ten 26,9'a çıktı, kısa bağlamlı MMLU'da başarım neredeyse aynı kaldı.

Bu çalışmalar, etkinin modellerin eğitimiyle ve dikkat mekanizmasıyla azaltılabildiğini gösteriyor. Bugünkü modeller 2023 modellerinden farklı davranabilir; ama bir modelin bu sorundan ne kadar etkilendiğini, o modelde ölçmeden bilemezsiniz. Girdi uzadıkça başarımın genel olarak nasıl bozulduğuna dair daha yeni bir rapor [Bağlam tasarımı](../15-prompt-engineering/context-design) sayfasında özetlendi.

## Kendi modelinizde ölçmek

Makalenin yöntemi kendi sisteminize kolayca uygulanabilir: bir soru, cevabı içeren bir altın parça ve dokuz dikkat dağıtıcı parça alın; altın parçayı sırayla her konuma koyun ve her konumda doğruluğu ölçün. Buna konum taraması diyelim. Aşağıdaki kod bu düzeneği kuruyor. Ölçülen model **sahtedir**: gerçek bir LLM değil, konum yanlılığı bilerek eklenmiş bir kural. Altın parça ilk iki konumda ya da son konumdaysa %95, ortadaysa %60 olasılıkla "okunuyor". Her soru, sabit tohumlu kendi rastgele sayı üretecini taşıyor; böylece sonuç her çalıştırmada aynı.

```python
import random

PARCA_SAYISI = 10
SORU_SAYISI = 200


def sahte_model(parcalar, soru):
    # Sahte: konum yanlılığı bilerek eklenmiş bir kural, gerçek bir LLM değil.
    for yer, parca in enumerate(parcalar, start=1):
        if parca["cevap"] == soru["cevap"]:
            okuma_olasiligi = 0.95 if yer <= 2 or yer >= PARCA_SAYISI else 0.6
            if soru["zar"].random() < okuma_olasiligi:
                return parca["cevap"]
    return "bilmiyorum"


def konum_taramasi(model, sorular):
    sonuc = {}
    for yer in range(1, PARCA_SAYISI + 1):
        dogru = 0
        for soru in sorular:
            parcalar = [{"cevap": f"dikkat-dağıtıcı-{i}"} for i in range(PARCA_SAYISI - 1)]
            parcalar.insert(yer - 1, {"cevap": soru["cevap"]})
            dogru += model(parcalar, soru) == soru["cevap"]
        sonuc[yer] = dogru / len(sorular)
    return sonuc


sorular = [{"cevap": f"cevap-{i}", "zar": random.Random(i)} for i in range(SORU_SAYISI)]
for yer, oran in konum_taramasi(sahte_model, sorular).items():
    print(f"altın parça {yer:>2}. sırada: doğruluk {oran:.2f}")
```

```text
altın parça  1. sırada: doğruluk 0.94
altın parça  2. sırada: doğruluk 0.96
altın parça  3. sırada: doğruluk 0.56
altın parça  4. sırada: doğruluk 0.60
altın parça  5. sırada: doğruluk 0.61
altın parça  6. sırada: doğruluk 0.57
altın parça  7. sırada: doğruluk 0.58
altın parça  8. sırada: doğruluk 0.61
altın parça  9. sırada: doğruluk 0.54
altın parça 10. sırada: doğruluk 0.92
```

`konum_taramasi` her konum için her soruda dokuz dikkat dağıtıcı parçalık bir liste kuruyor ve `insert` ile altın parçayı o konuma yerleştiriyor. `model(...) == soru["cevap"]` ifadesi doğruysa 1, yanlışsa 0 olarak toplanıyor. Çıktı, sahte modele koyduğumuz yanlılığı geri buluyor: kenarlarda 0,92 ile 0,96, ortada 0,54 ile 0,61. Ortadaki değerlerin 0,60 etrafında oynaması, 200 soruluk örneklemin rastgeleliğinden geliyor.

Gerçek bir sistemde `sahte_model` yerine, sizin prompt şablonunuzla gerçek modelinizi çağıran ve cevabı altın cevapla karşılaştıran bir fonksiyon koyarsınız. Dikkat dağıtıcı parçaları rastgele değil, kendi getiricinizin o soru için bulduğu ama cevabı içermeyen parçalardan seçin; makale de dikkat dağıtıcıları bir getiriciyle seçti, çünkü gerçek RAG'de modelin karşılaştığı gürültü budur. Konumların yanında parça sayısını da (5, 10, 20) değiştirin. Ölçüm, modelinizi ya da prompt şablonunuzu her değiştirdiğinizde tekrar edilmelidir ([RAG değerlendirmesi](./rag-evaluation)).

::: tip Akılda tutun
Konum taraması basit bir deneydir: altın parçayı her konuma koyun ve doğruluğu ölçün. Dikkat dağıtıcıları kendi getiricinizden seçin ve deneyi model ya da prompt değiştiğinde tekrarlayın.
:::

## Tuzaklar

::: warning 2023 sayılarını bugünkü modellere taşımak
Bu sayfadaki sayılar 2023 modellerinden geliyor. Daha yeni modeller bağlamı daha iyi kullanabilir ve etki sizin modelinizde çok daha küçük olabilir; ya da farklı bir biçimde, örneğin yalnızca sona yakın bilgiyi kayıran bir eğriyle ortaya çıkabilir. Parça sıralama kararını bu makaleye göre değil, kendi modelinizdeki konum taramasına göre verin.
:::

::: warning Yeniden dizmek atıf numaralarını karıştırabilir
Parçaları kenarlara dizdiğinizde, prompt'taki sıraları değişir. Atıfları "[1]", "[2]" gibi sıra numaralarıyla üretiyorsanız, numara ile parça arasındaki eşleşmeyi dizilişten sonra kurun ya da numara yerine parçanın kendi kimliğini kullanın. Aksi halde cevaptaki atıf yanlış belgeyi gösterir ([Atıf üretme](./citation-generation)).
:::

::: warning Kenarlara dizmek belgenin akışını bozabilir
Aynı belgeden art arda gelen iki parça kenarlara dizildiğinde biri başa, diğeri sona düşebilir; model, bir cümlenin devamını bağlamın öbür ucunda bulur. Çözüm: aynı belgeden gelen parçaları bir grup olarak tutun, grup içinde belgedeki sırayı koruyun ve kenarlara dizmeyi grupların en yüksek puanına göre yapın. Bu işe yarar, çünkü en ilgili bilgi yine kenarlarda kalır ama her belge kendi içinde okunur bir sırada durur ([Bağlam sıralama](./context-ranking)).
:::

::: warning Büyük pencere, bütün belgeyi koyma izni değildir
Bağlam penceresi bütün belgeyi alabiliyor diye getirmeyi atlayıp belgenin tamamını prompt'a koymak, cevabı içeren kısmı büyük olasılıkla ortaya gömer. Çalışmadaki uzun bağlamlı sürümler, kısa sürümlerinden daha iyi kullanmadı. Uzun belgelerde de getirme ve yeniden sıralamayla bağlamı kısa tutun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Ortada kaybolma | lost in the middle | Uzun bağlamın ortasındaki bilginin başta ya da sondaki bilgiden daha az kullanılması. |
| Dikkat dağıtıcı belge | distractor document | Soruyla ilgili görünen ama cevabı içermeyen belge. |
| Belgesiz doğruluk | closed-book accuracy | Modelin hiçbir belge verilmeden, yalnızca kendi bilgisiyle cevaplama doğruluğu. |
| Başlangıç yanlılığı | primacy bias | Bağlamın başındaki bilgiyi kayırmak. |
| Yenilik yanlılığı | recency bias | Bağlamın sonundaki bilgiyi kayırmak. |
| Sıralı konum etkisi | serial-position effect | İnsanların bir listenin ilk ve son öğelerini daha iyi hatırlaması. |
| Soruya duyarlı bağlamlandırma | query-aware contextualization | Soruyu belgelerin hem önüne hem arkasına koymak. |
| Konum taraması | position sweep | Altın parçayı her konuma koyup doğruluğu ölçen deney. |

## Özet

::: tip Özet
- Liu ve arkadaşları (arXiv 2023, TACL 2024), cevabı içeren belgenin yerini değiştirerek modellerin uzun bağlamı nasıl kullandığını ölçtü: çok belgeli soru cevaplama (NaturalQuestions-Open, 2.655 soru, 10, 20 ya da 30 belge) ve anahtar-değer getirme.
- Doğruluk U biçimli bir eğri çizdi. GPT-3.5-Turbo'da 20 belgeyle: başta %75,8, 10. sırada %53,8, sonda %63,2; ortadaki sonuçlar belgesiz doğruluğun (%56,1) bile altındaydı.
- Uzun bağlamlı sürümler, girdi iki sürüme de sığdığında neredeyse aynı sonucu verdi. Etki temel modellerde de görüldü; Llama-2'de U biçimi yalnızca büyük modellerde ortaya çıktı.
- Açık alan soru cevaplamada okuyucunun doğruluğu, getiricinin duyarlılığından çok önce doydu; 50 belge 20 belgeye göre yalnızca 1 ile 1,5 puan kazandırdı. Yazarlar yeniden sıralama ve listeyi kısaltmayı önerdi.
- RAG'de bağlamı kısa tutun, en iyi parçaları kenarlara ve soruyu sona koyun. Sonraki çalışmalar (Hsieh ve arkadaşları 2024, An ve arkadaşları 2024) etkinin dikkat ayarı ve eğitimle azaltılabildiğini gösterdi.
- Kendi modelinizde konum taraması yapın ve atıf numaralarını yeniden dizmeden sonra kurun.
:::

## Kaynaklar

- [Liu ve arkadaşları (2023): Lost in the Middle: How Language Models Use Long Contexts (arXiv)](https://arxiv.org/abs/2307.03172)
- [Liu ve arkadaşları (2023): Lost in the Middle, tam metin (arXiv HTML)](https://arxiv.org/html/2307.03172)
- [Liu ve arkadaşları (2024): Lost in the Middle (TACL, ACL Anthology)](https://aclanthology.org/2024.tacl-1.9/)
- [Hsieh ve arkadaşları (2024): Found in the Middle: Calibrating Positional Attention Bias Improves Long Context Utilization (arXiv)](https://arxiv.org/abs/2406.16008)
- [An ve arkadaşları (2024): Make Your LLM Fully Utilize the Context (arXiv)](https://arxiv.org/abs/2404.16811)
- [Gao ve arkadaşları (2023): Retrieval-Augmented Generation for Large Language Models: A Survey (arXiv)](https://arxiv.org/abs/2312.10997)
- [Jiang ve arkadaşları (2023): LongLLMLingua (arXiv)](https://arxiv.org/abs/2310.06839)
