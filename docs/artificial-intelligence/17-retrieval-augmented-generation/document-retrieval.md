---
title: Belge getirme (Document Retrieval)
description: Belge düzeyinde getirme ile parça düzeyinde getirmenin farkı, RAG'de bütün belgenin ne zaman getirildiği, parça puanlarından belge puanı çıkarmak (FirstP, MaxP, SumP), önce belge sonra parça arayan iki aşamalı getirme, getirme biriminin boyutu üzerine araştırmalar (önermeler, LongRAG), bütün bilgi tabanını prompt'a koymak, tuzaklar ve belge düzeyinde yetki.
---

# Belge getirme (Document Retrieval)

Bir arama motoruna bir şey yazdığınızda size belgeler gösterilir: her satırda bir sayfa, bir PDF, bir e-posta. RAG sistemlerinin çoğu ise belgeleri değil, belgelerden kesilmiş küçük parçaları getirir ve modele yalnızca bu parçaları verir. Bu sayfada iki getirme birimini karşılaştıracak, RAG'de bütün belgenin ne zaman getirilmesi gerektiğini, parça puanlarından belge puanının nasıl çıkarıldığını ve önce belgeyi sonra parçayı arayan iki aşamalı getirmeyi göreceksiniz.

::: info Bu konuda
- Belge mi, parça mı? İki getirme birimi
- RAG'de bütün belge ne zaman getirilir?
- Parça puanlarından belge puanına (FirstP, MaxP, SumP)
- Önce belge, sonra parça: iki aşamalı getirme
- Getirme biriminin boyutu: araştırmalar ne diyor?
- Tuzaklar ve belge düzeyinde yetki
:::

## Belge mi, parça mı?

Belge getirme (**document retrieval**), bir sorguya göre koleksiyondaki belgeleri sıralamak ve sonuç olarak belgelerin kendisini (ya da kimliklerini) döndürmektir. Klasik arama motorları böyle çalışır. Parça düzeyinde getirme (**passage retrieval**) ise belgeleri önceden parçalara (**chunk**) böler ve sorguya en çok benzeyen parçaları döndürür. Bir parça, birkaç cümleden birkaç paragrafa kadar uzanan bir metin dilimidir.

Uzun bir belgeyi tek bir gömme vektörüne çevirmenin iki sorunu vardır: modelin sınırını aşan kısım sessizce kesilir, sığan kısımda ise konular birbirine karışıp seyrelir. Bu yüzden belgeler parçalanarak indekslenir. Bu iki sorun [Belge gömme vektörleri](../16-embeddings-and-vector-databases/document-embeddings) sayfasında örnekle gösterildi. RAG'de bunlara üçüncü bir neden eklenir: getirilen metnin modelin bağlam penceresine (**context window**) sığması ve orada yer kaplaması. Bir belgenin tamamı 5.000 token, cevabı taşıyan paragrafı ise 150 token olabilir.

<RagDocumentRetrievalUnitsDiagram />

| | Belge düzeyi | Parça düzeyi |
| --- | --- | --- |
| Döndürülen birim | Bütün belge | Birkaç cümle ya da paragraf |
| Bağlamda kapladığı yer | Büyük; birkaç belge pencereyi doldurabilir | Küçük; farklı belgelerden birçok parça sığar |
| İsabet | Cevap belgenin bir köşesindeyse geri kalanı gürültüdür | Cevabı taşıyan yere odaklanır |
| Bütünlük | Belgenin akışı, tanımları ve istisnaları korunur | "Bu süre", "yukarıdaki tablo" gibi göndermeler kopabilir |
| Tipik kullanım | Kısa belgeler, özetleme, belge listesi | Belirli bir bilgiyi soran sorular |

RAG'de varsayılan yol parça düzeyinde getirmedir. Ama "parça mı, belge mi?" sorusunun tek bir doğru cevabı yoktur. Aşağıdaki bölümler, iki birimin birlikte nasıl kullanılabileceğini gösteriyor.

::: tip Akılda tutun
Getirme birimi, aramanın neyi sıraladığını ve modelin neyi okuyacağını belirler. Parça isabetli ve ucuzdur ama bağlamını kaybedebilir; belge bütündür ama pencereyi gürültüyle doldurabilir.
:::

## RAG'de bütün belge ne zaman getirilir?

Parçalamanın kazandırdığı isabet her zaman gerekli değildir. Bütün belgeyi getirmek şu durumlarda daha doğru olabilir:

- **Belgeler zaten kısaysa.** Bir SSS maddesi, bir destek talebi ya da bir ürün kartı çoğu zaman tek bir parçadan kısadır. Onu bölmek bir şey kazandırmaz, yalnızca soru ile cevabı birbirinden ayırma riski getirir.
- **Görev belgenin tamamını gerektiriyorsa.** "Bu sözleşmeyi özetle" ya da "iki sürüm arasında ne değişti?" gibi isteklerde cevap belgenin her yerine yayılmıştır. En benzer üç parçayı getirmek, özetin geri kalanını eksik bırakır. Bütün koleksiyonu kapsayan sorular için ise [GraphRAG yaklaşımı](./graphrag) ve [RAPTOR yaklaşımı](./raptor) gibi ayrı yollar vardır.
- **Kullanıcıya belge listesi gösterilecekse.** Kaynak gösterirken kullanıcı "hangi paragraf" kadar "hangi belge" sorusunun cevabını da görmek ister. Parçalardan belge listesine geçmek bir sonraki bölümün konusudur; kaynak gösterme [Kaynak gösterme](./source-attribution) sayfasında anlatılıyor.
- **Bilgi tabanı çok küçükse.** Anthropic'in Eylül 2024'te yayımladığı "Introducing Contextual Retrieval" yazısı, bilgi tabanı 200.000 token'dan (yaklaşık 500 sayfa) küçükse bütün bilgi tabanını prompt'a koymanın, RAG gibi yöntemlere gerek kalmadan yeterli olabileceğini yazar. Yazı, aynı dönemde çıkan prompt önbelleğinin (**prompt caching**) bu yolu daha hızlı ve ucuz hale getirdiğini de belirtir.

Son madde bir sağlayıcının o tarihteki kendi modelleri için verdiği bir öneridir. Bütün bilgi tabanını her isteğe koymanın bedeli, her istekte bütün token'lar için ödeme yapmaktır; önbellek bu bedeli azaltır ama sıfırlamaz. Pencereye sığan bir metnin iyi kullanılacağı da garanti değildir: uzun bağlamın ortasındaki bilgi daha az kullanılabilir ([Ortada kaybolma sorunu](./lost-in-the-middle)) ve soruyla aynı konudaki ilgisiz bilgi doğruluğu düşürebilir ([Bağlam tasarımı](../15-prompt-engineering/context-design)).

::: warning "Pencereye sığıyor" ile "iyi kullanılıyor" aynı şey değil
Bütün belgeyi ya da bütün bilgi tabanını prompt'a koymaya karar vermeden önce aynı soru kümesini iki yolla çalıştırın: bir kez bütün metinle, bir kez de yalnızca getirilen parçalarla. Doğruluğu, token maliyetini ve gecikmeyi karşılaştırın. Karar, sağlayıcının genel önerisine değil, kendi ölçümünüze dayanmalı.
:::

## Parça puanlarından belge puanına

Çoğu RAG indeksi parçaları saklar, ama bazen belgeleri sıralamanız gerekir: kullanıcıya belge listesi göstermek ya da bütün belgeyi bağlama koymak için. Bu durumda her belgenin parçalarına verilen puanlar tek bir belge puanına çevrilir.

Bu sorunun bilinen bir çalışması, Dai ve Callan'ın SIGIR 2019'da yayımladığı "Deeper Text Understanding for IR with Contextual Neural Language Modeling" makalesidir. Yazarlar uzun belgeleri BERT ile sıralamak için belgeleri 150 sözcüklük, 75 sözcük kayarak ilerleyen örtüşmeli pasajlara böldü. Her pasaj ayrı puanlandı ve belge puanı üç yoldan biriyle hesaplandı: ilk pasajın puanı (**FirstP**), en iyi pasajın puanı (**MaxP**) ya da bütün pasaj puanlarının toplamı (**SumP**). Belgenin başlığı varsa her pasajın başına eklendi.

Aşağıdaki kod aynı fikri dört yolla deniyor. "Yıllık izin bir sonraki yıla devreder mi?" sorusu için üç belgenin parçalarına verilmiş puanlar bir modelden gelmiyor, **elle yazıldı**:

```python
parca_puanlari = {
    "izin_politikasi.md": [0.82, 0.31, 0.28, 0.25],
    "uzaktan_calisma.md": [0.40, 0.74, 0.30],
    "calisan_el_kitabi.md": [0.55, 0.52, 0.50, 0.49, 0.48, 0.47, 0.46, 0.45],
}

yontemler = {
    "ilk parça (FirstP)": lambda p: p[0],
    "en iyi parça (MaxP)": max,
    "toplam (SumP)": sum,
    "ortalama": lambda p: sum(p) / len(p),
}

for ad, fonksiyon in yontemler.items():
    puanlar = {belge: fonksiyon(p) for belge, p in parca_puanlari.items()}
    sirali = sorted(puanlar, key=puanlar.get, reverse=True)
    print(f"{ad:20}", "  ".join(f"{b.split('.')[0]}={puanlar[b]:.2f}" for b in sirali))
```

```text
ilk parça (FirstP)   izin_politikasi=0.82  calisan_el_kitabi=0.55  uzaktan_calisma=0.40
en iyi parça (MaxP)  izin_politikasi=0.82  uzaktan_calisma=0.74  calisan_el_kitabi=0.55
toplam (SumP)        calisan_el_kitabi=3.92  izin_politikasi=1.66  uzaktan_calisma=1.44
ortalama             calisan_el_kitabi=0.49  uzaktan_calisma=0.48  izin_politikasi=0.41
```

`yontemler` sözlüğü, bir puan listesini tek bir sayıya çeviren dört fonksiyon tutuyor. Döngü her yöntem için belge puanlarını hesaplıyor, belgeleri bu puana göre büyükten küçüğe sıralıyor ve tek satırda yazdırıyor.

Sonuçları tek tek okuyalım:

- **FirstP ve MaxP** izin politikasını en üste koydu, çünkü cevabı taşıyan parça (0,82) bu belgede. FirstP burada şanslı: o parça belgenin ilk parçası. Cevap belgenin ortasında olsaydı FirstP onu görmezdi. Uzaktan çalışma belgesinin en iyi parçası ikinci sırada (0,74) olduğu için FirstP bu belgeyi sona attı, MaxP ise ikinci sıraya koydu.
- **SumP** çalışan el kitabını açık ara öne çıkardı. Bu belgenin hiçbir parçası soruyu iyi cevaplamıyor, ama sekiz tane orta puanlı parçası var. Toplam, uzun belgeleri ödüllendirir.
- **Ortalama** da el kitabını öne koydu ve cevabı taşıyan izin politikasını sona attı. 0,82'lik parça, düşük puanlı diğer üç parçayla ortalanınca seyreldi. Bu, [Belge gömme vektörleri](../16-embeddings-and-vector-databases/document-embeddings) sayfasındaki "ortalama vektör" sorununun puan düzeyindeki karşılığıdır.

Dai ve Callan'ın sonuçları da tek bir kazanan göstermedi. Haber belgelerinden oluşan Robust04'te, uzun ve doğal dilde yazılmış sorgularla BERT-MaxP, kısa sorgularla çalışan en iyi klasik yöntemi %23 geçti. Web sayfalarından oluşan ClueWeb09-B'de ise en iyi sonucu veren BERT modeli FirstP oldu. Hangi birleştirmenin iyi çalışacağı koleksiyona bağlıdır.

::: tip Akılda tutun
Parça puanlarını belge puanına çevirirken başlangıç için en iyi parçanın puanını (MaxP) kullanın. Toplam uzun belgeleri, ortalama ise tek bir iyi parçası olan belgeleri cezalandırır. Seçiminizi kendi test kümenizde doğrulayın.
:::

## Önce belge, sonra parça

İki birimi birleştirmenin bir yolu da aramayı iki aşamaya bölmektir. Birinci aşama küçük bir belge indeksinde arar: her belge için başlık, kısa bir özet ya da belge vektörü. Buradan birkaç belge seçilir. İkinci aşama parçaları yalnızca bu belgelerin içinde arar.

<RagDocumentRetrievalTwoStageDiagram />

Aşağıdaki kod bu fikri üç belgelik bir koleksiyonda gösteriyor. Gerçek bir gömme modeli yerine sözcük sayımına dayalı bir vektör kullanılıyor. Türkçe eklerin eşleşmeyi bozmasını kabaca azaltmak için her sözcüğün yalnızca ilk beş harfi alınıyor: "faturası" ve "fatura" ikisi de `fatur` olur. Bu bir dilbilim çözümü değil, örneği okunur tutmak için seçilmiş kaba bir yaklaşımdır; Türkçe eklerle başa çıkmanın yolları [Anahtar sözcükle getirme](./keyword-retrieval) sayfasında.

```python
import math
import re
from collections import Counter


def vektor(metin):
    sozcukler = re.findall(r"\w+", metin.lower())
    return Counter(s[:5] for s in sozcukler if len(s) > 2)


def kosinus(a, b):
    nokta = sum(a[s] * b[s] for s in a)
    uzunluk = math.sqrt(sum(x * x for x in a.values())) * math.sqrt(sum(x * x for x in b.values()))
    return nokta / uzunluk if uzunluk else 0.0


belgeler = {
    "uzaktan_calisma.md": {
        "ozet": "Evden uzaktan çalışma kuralları, ekipman ve internet desteği.",
        "parcalar": ["Uzaktan çalışma haftada en fazla iki gündür.",
                     "Evden çalışan personele aylık internet desteği olarak 400 TL ödenir.",
                     "Şirket dizüstü bilgisayarı evde de kullanılabilir."],
    },
    "masraf_politikasi.md": {
        "ozet": "Seyahat, yemek ve temsil masraflarının geri ödenmesi.",
        "parcalar": ["Masraf formu fatura ile birlikte ay sonunda gönderilir.",
                     "Müşteri yemeği faturası ödenir, kişisel internet faturası ödenmez.",
                     "Taksi ücreti yalnızca gece 22.00'den sonra ödenir."],
    },
    "izin_politikasi.md": {
        "ozet": "Yıllık izin, mazeret izni ve hastalık izni kuralları.",
        "parcalar": ["Yıllık izin en az 14 iş günüdür.",
                     "Hastalık izninde doktor raporu zorunludur."],
    },
}

soru = "Evden çalışırken internet faturası ödenir mi?"
s = vektor(soru)

print("Düz parça araması (bütün parçalar):")
duz = [(kosinus(s, vektor(p)), ad, p) for ad, b in belgeler.items() for p in b["parcalar"]]
for puan, ad, p in sorted(duz, reverse=True)[:2]:
    print(f"  {puan:.2f} {ad}: {p}")

print("1. aşama, belge araması (özetler):")
belge_puani = {ad: kosinus(s, vektor(b["ozet"])) for ad, b in belgeler.items()}
secilen = sorted(belge_puani, key=belge_puani.get, reverse=True)[:1]
for ad in sorted(belge_puani, key=belge_puani.get, reverse=True):
    print(f"  {belge_puani[ad]:.2f} {ad}")

print("2. aşama, seçilen belgenin parçaları:")
ic = [(kosinus(s, vektor(p)), ad, p) for ad in secilen for p in belgeler[ad]["parcalar"]]
for puan, ad, p in sorted(ic, reverse=True)[:2]:
    print(f"  {puan:.2f} {ad}: {p}")
```

```text
Düz parça araması (bütün parçalar):
  0.60 uzaktan_calisma.md: Evden çalışan personele aylık internet desteği olarak 400 TL ödenir.
  0.57 masraf_politikasi.md: Müşteri yemeği faturası ödenir, kişisel internet faturası ödenmez.
1. aşama, belge araması (özetler):
  0.51 uzaktan_calisma.md
  0.00 masraf_politikasi.md
  0.00 izin_politikasi.md
2. aşama, seçilen belgenin parçaları:
  0.60 uzaktan_calisma.md: Evden çalışan personele aylık internet desteği olarak 400 TL ödenir.
  0.18 uzaktan_calisma.md: Uzaktan çalışma haftada en fazla iki gündür.
```

Kod şöyle çalışıyor:

- `vektor` metni küçük harfe çevirip sözcüklere ayırıyor, iki harften kısa sözcükleri ("mi", "ve" gibi) atıyor ve kalan sözcüklerin ilk beş harfini sayıyor. `kosinus`, iki sayım arasındaki kosinüs benzerliğini hesaplıyor.
- **Düz arama** bütün parçaları puanlayıp ilk ikisini alıyor.
- **İki aşamalı arama** önce yalnızca belge özetlerini puanlıyor ve en iyi belgeyi seçiyor (`[:1]`). Sonra parçaları yalnızca o belgenin içinde puanlıyor.

Düz aramanın ilk iki sonucu bir sorun gösteriyor. Birinci parça (0,60) doğru cevabı veriyor: evden çalışana internet desteği ödenir. İkinci parça (0,57) ise masraf politikasından geliyor ve "internet faturası ödenmez" diyor. İki parça da "internet", "fatura" ve "ödenir" sözcüklerini taşıdığı için puanları neredeyse aynı. Bu iki parça birlikte bağlama girerse model "ödenir" ile "ödenmez" arasında seçim yapmak zorunda kalır. Bu tür, soruyla aynı konuda olup başka bir durumu anlatan bilgiye dikkat dağıtıcı (**distractor**) denir.

İki aşamalı aramada masraf politikasının özeti soruyla hiçbir sözcük paylaşmadığı için 0 aldı ve belge elendi. Bağlama yalnızca uzaktan çalışma belgesinin parçaları girdi.

Bu yöntemin bedeli de aynı mekanizmadan gelir. Birinci aşamada elenen bir belgenin hiçbir parçası ikinci aşamada geri gelemez. Soru gerçekten masraf politikasıyla ilgili olsaydı ve özet kötü yazılmış olsaydı, doğru cevap hiç bulunamazdı. Bu yüzden birinci aşamada tek belge değil, birkaç belge (örneğin 3–5) seçilir ve birinci aşamanın duyarlılığı (**recall**), yani ilgili belgeleri ne sıklıkla seçtiği, ayrıca ölçülür. Ölçme yolları [Getirme değerlendirmesi](./retrieval-evaluation) sayfasında.

Bu fikrin farklı biçimleri bölümün ilerisinde ayrı konular olarak ele alınıyor: önce özetlerde sonra ayrıntılarda arayan [Hiyerarşik RAG](./hierarchical-rag), özetlerden bir ağaç kuran [RAPTOR yaklaşımı](./raptor). Ters yöne giden yöntem ise [Ebeveyn belge getirme](./parent-document-retrieval): küçük parçalarla arayıp onları içeren büyük parçayı ya da belgeyi bağlama koymak.

::: tip Akılda tutun
Önce belge sonra parça aramak, başka belgelerden gelen dikkat dağıtıcı parçaları azaltır. Ama birinci aşamada elenen belge geri gelmez; birden çok belge seçin ve birinci aşamanın duyarlılığını ayrıca ölçün.
:::

## Getirme biriminin boyutu: araştırmalar ne diyor?

Getirme biriminin ne kadar büyük olması gerektiği üzerine yapılan çalışmalar iki zıt yöne işaret ediyor.

**Daha küçük birimler.** Chen ve arkadaşlarının 2023'te arXiv'de yayımladığı "Dense X Retrieval: What Retrieval Granularity Should We Use?" çalışması, indekslenen birimin seçiminin hem getirmeyi hem sonraki görevleri belirgin biçimde etkilediğini savundu. Yazarlar yeni bir birim önerdi: önerme (**proposition**), yani metnin içindeki, tek bir olguyu taşıyan en küçük ifade. Önerme düzeyinde indekslemek, getirme görevlerinde pasaj düzeyinden belirgin biçimde daha iyi sonuç verdi. Sabit bir hesaplama bütçesinde, küçük birimlerle kurulan prompt'lar soru cevaplama başarısını da artırdı.

**Daha büyük birimler.** Jiang, Ma ve Chen'in 2024'te arXiv'de yayımladığı "LongRAG: Enhancing Retrieval-Augmented Generation with Long-context LLMs" çalışması tersini denedi. Wikipedia'daki ilgili belgeleri gruplayarak 4.000 token'lık birimler kurdu. Birim büyüyünce birim sayısı azaldı ve iyi sonuç için 8'den az birim getirmek yetti. Getirilen uzun metni uzun bağlamlı bir LLM okudu. Yazarlara göre sistem, hiç eğitim yapılmadan NQ'da %62,7, HotpotQA'da %64,3 tam eşleşme (**exact match**) doğruluğuna ulaştı ve bu veri kümeleri için tam eğitilmiş en iyi sistemlerle aynı düzeye geldi.

İki sonuç çelişmiyor; farklı darboğazları çözüyor. Küçük birimler getiricinin işini kolaylaştırır: her vektör tek bir olguyu taşır, eşleşme nettir. Büyük birimler okuyan modelin işini kolaylaştırır: bağlam kopmaz, ama okuyucunun uzun metni iyi kullanması gerekir. Sizin sisteminiz için doğru birim; soruların türüne, belgelerin yapısına, okuyan modelin bağlam penceresine ve maliyete bağlıdır. Parça boyutunun bu etkileri [Parça boyutu](./chunk-size) sayfasında ayrıntılı ele alınıyor.

::: tip Akılda tutun
Getirme birimi küçüldükçe arama isabetlenir ama bağlam kopar; büyüdükçe bağlam korunur ama okuyan modelin yükü artar. Birimi tahminle değil, kendi soru kümenizde ölçerek seçin.
:::

## Tuzaklar ve güvenlik

::: warning Uzun belgelerin listeyi ele geçirmesi
Parça puanlarını toplayarak (SumP) ya da "kaç parçası ilk 20'de?" diye sayarak belge sıralarsanız, çok parçalı uzun belgeler her soruda üst sıralara çıkar. Kullanıcı aynı el kitabını her aramada ilk sırada görür. En iyi parça puanını kullanın ya da toplamı parça sayısına göre düzeltin ve sonucu test kümenizde kontrol edin.
:::

::: warning Bütün belge bütçeyi aşabilir
Belge düzeyinde getirmeye karar verdiğinizde bir belgenin pencereye sığmayacak kadar uzun olabileceğini unutmayın. Belgeyi sessizce kesmek, cevabın kesilen kısımda kalmasına yol açar. Belge bütçeyi aşıyorsa o belge için parça düzeyine dönün ya da en ilgili bölümlerini seçin. Bağlamı bütçeye sığdırmak [Bağlamı birleştirme](./context-assembly) sayfasında anlatılıyor.
:::

::: warning Hangi parçanın eşleştiğini kaybetmek
Belge düzeyinde bir sonuç döndürdüğünüzde, belgeyi öne çıkaran parçanın kimliğini de saklayın. Kullanıcıya "kaynak: izin_politikasi.md" demek yerine "izin_politikasi.md, Bölüm 3" diyebilmek, cevabı doğrulamayı kolaylaştırır.
:::

::: warning Aynı belgenin iki sürümü
Güncellenen bir belgenin eski ve yeni sürümü indekste birlikte duruyorsa, belge düzeyinde getirme ikisini birden getirebilir ve ikisi neredeyse aynı puanı alır. Model eski kuralla cevap verebilir. Hangi sürümün geçerli olduğunu üst veride tutun ve getirmede yalnızca geçerli sürümü alın; bkz. [Belge sürümleme](./document-versioning).
:::

::: danger Bütün belgeyi getirmek, yetkisiz bölümleri de getirebilir
Bir belgenin her bölümü aynı gizlilikte olmayabilir: bir çalışan el kitabının ekinde maaş tablosu, bir sözleşmenin sonunda gizli bir ek bulunabilir. Yetki yalnızca belge düzeyinde tutulup bütün belge bağlama konursa, kullanıcının görmeye yetkisi olmayan bölüm de modelin önüne gelir ve cevapta görünebilir. Yetki bilgisini parça düzeyinde saklayın (belgeden ve bölümden miras alarak) ve getirme sorgusunu kullanıcının yetkilerine göre filtreleyin. Bütün belgeyi ya da komşu parçaları sonradan eklediğinizde her parçanın yetkisini yeniden denetleyin ve yetkisiz olanları çıkarın. Bu yol işe yarar, çünkü model hiç görmediği metni cevaba taşıyamaz; prompt'a yazılmış "gizli bilgiyi paylaşma" talimatı ise bir istem enjeksiyonuyla aşılabilir ([İstem enjeksiyonu](../15-prompt-engineering/prompt-injection)). Filtrelemenin RAG'deki yeri [RAG'de üst veri filtreleme](./metadata-filtering) sayfasında.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Belge getirme | document retrieval | Sorguya göre bütün belgeleri sıralayıp döndürmek. |
| Parça düzeyinde getirme | passage retrieval | Belgeleri önceden parçalayıp parçaları sıralamak. |
| Getirme birimi | retrieval unit | İndekste aranan ve döndürülen metin dilimi: belge, parça, cümle ya da önerme. |
| FirstP | first passage | Belge puanı olarak ilk parçanın puanını almak. |
| MaxP | max passage | Belge puanı olarak en iyi parçanın puanını almak. |
| SumP | sum of passages | Belge puanı olarak parça puanlarının toplamını almak. |
| Önerme | proposition | Tek bir olguyu taşıyan en küçük metin ifadesi. |
| Dikkat dağıtıcı | distractor | Soruyla aynı konuda olan ama soruyu cevaplamayan ya da başka bir durumu anlatan bilgi. |
| İki aşamalı getirme | two-stage retrieval | Önce belgeleri seçip sonra yalnızca onların parçalarında aramak. |

## Özet

::: tip Özet
- Belge getirme bütün belgeleri, parça düzeyinde getirme belgelerin küçük dilimlerini döndürür. RAG'de varsayılan yol parça düzeyidir, çünkü cevap çoğu zaman belgenin küçük bir yerindedir ve bağlam penceresi sınırlıdır.
- Kısa belgelerde, belgenin tamamını gerektiren görevlerde ve çok küçük bilgi tabanlarında bütün belgeyi getirmek daha doğru olabilir. Anthropic (Eylül 2024) 200.000 token'dan küçük bilgi tabanları için bütün metni prompt'a koymayı önerdi; kendi verinizle ölçün.
- Parça puanlarından belge puanı çıkarmanın yolları FirstP, MaxP ve SumP'dir (Dai ve Callan, SIGIR 2019). MaxP iyi bir başlangıçtır; toplam uzun belgeleri ödüllendirir, ortalama iyi parçayı seyreltir.
- Önce belge sonra parça aramak dikkat dağıtıcı parçaları azaltır, ama birinci aşamada kaçan belge geri gelmez.
- Araştırmalar iki yöne işaret ediyor: önermeler gibi küçük birimler getirmeyi (Chen ve arkadaşları, 2023), LongRAG'in 4.000 token'lık birimleri ise uzun bağlamlı okuyucuyu (Jiang ve arkadaşları, 2024) öne çıkarıyor.
- Bütün belgeyi getirirken yetkiyi parça düzeyinde denetleyin; model görmediği metni sızdıramaz.
:::

## Kaynaklar

- [Dai ve Callan (2019): Deeper Text Understanding for IR with Contextual Neural Language Modeling (arXiv)](https://arxiv.org/abs/1905.09217)
- [Chen ve arkadaşları (2023): Dense X Retrieval: What Retrieval Granularity Should We Use? (arXiv)](https://arxiv.org/abs/2312.06648)
- [Jiang, Ma ve Chen (2024): LongRAG: Enhancing Retrieval-Augmented Generation with Long-context LLMs (arXiv)](https://arxiv.org/abs/2406.15319)
- [Anthropic (2024): Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
