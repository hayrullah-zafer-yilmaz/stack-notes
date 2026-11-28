---
title: Düşünce zinciri (Chain-of-Thought Prompting)
description: Düşünce zinciriyle prompt yazmanın ne olduğu, Wei ve arkadaşlarının 2022 bulguları ve ablasyonları, az örnekli, örneksiz ve otomatik CoT türleri, Python'da CoT prompt'u kurmak ve ara adımları kodla denetlemek, akıl yürüten modellerle değişen pratik, CoT'nin sınırları, sadakat sorunu ve güvenlik.
---

# Düşünce zinciri (Chain-of-Thought Prompting)

Bir modele çok adımlı bir soru sorduğunuzda iki yol vardır: cevabı doğrudan istemek ya da önce ara adımları yazmasını istemek. İkinci yola düşünce zinciri (**chain-of-thought**, kısaca **CoT**) denir. 2022'de büyük modellerde akıl yürütme başarısını belirgin biçimde artırdığı gösterildi ve bu bölümdeki birçok tekniğin, öz tutarlılığın, düşünce ağacının ve ReAct'in temeli oldu. Bu sayfada CoT'yi nasıl yazacağınızı, ne zaman işe yaradığını ve bugünkü akıl yürüten modellerle pratiğin nasıl değiştiğini göreceksiniz.

::: info Bu konuda
- Düşünce zinciri nedir, doğrudan cevaptan farkı ne?
- Wei ve arkadaşlarının 2022 bulguları ve CoT'nin neden işe yaradığını gösteren ablasyonlar
- CoT türleri: az örnekli, örneksiz, otomatik ve yapılandırılmış
- Python'da CoT prompt'u kurmak, cevabı ayırmak ve ara adımları kodla denetlemek
- Akıl yürüten modellerde CoT: sağlayıcıların bugünkü önerileri
- Sınırlar: hangi görevlerde fayda sağlar, adımlar ne kadar güvenilir?
- Tuzaklar ve güvenlik
:::

## Düşünce zinciri nedir?

Bir dil modeline gönderdiğiniz metne istem (**prompt**) denir. Düşünce zinciriyle prompt yazmak, modelden son cevaptan önce cevaba götüren ara adımları yazmasını istemektir. Bu istek iki biçimde yapılabilir: prompt'taki çözülmüş örneklere adımları da yazarak ya da talimata "önce adımları yaz" gibi bir cümle ekleyerek.

<PeCotStandardVsCotDiagram />

Neden işe yaradığını anlamak için modelin cevabı nasıl ürettiğini hatırlayın: model metni token token üretir ve her token için aşağı yukarı aynı miktarda hesap yapar ([Sonraki token tahmini](../10-large-language-models/next-token-prediction)). Cevabı doğrudan yazan model, bütün hesabı ilk sayıyı yazdığı anda bitirmiş olmalıdır. Adımları yazan model ise her ara sonucu metne geçirir; sonraki token'lar bu ara sonuçlara bakarak üretilir. Ara adımlar modelin kendisi için tuttuğu bir müsvedde kağıdı gibi çalışır. Bu mekanizmanın ayrıntısı [Akıl yürüten modeller](../10-large-language-models/reasoning-models) konusunda anlatılıyor; bu sayfa işin prompt yazma tarafına odaklanıyor.

::: tip Akılda tutun
Düşünce zinciri, modele cevaptan önce ara adımları yazdırmaktır. Ara adımlar metne geçtiği için sonraki token'lar onlara dayanarak üretilir.
:::

## 2022 bulguları: Wei ve arkadaşları

Tekniği adlandıran çalışma, Google araştırmacılarının Ocak 2022'de yayımladığı "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models" makalesidir (Wei ve arkadaşları). Yazarlar matematik problemleri için elle yazılmış sekiz örnek hazırladı. Her örnekte soru, cevaba götüren birkaç cümlelik çözüm ve cevap vardı. Bu az örnekli (**few-shot**) prompt'u, aynı sorulardan yalnızca "soru ve cevap" içeren sıradan bir prompt'la karşılaştırdılar.

Sonuç en çarpıcı biçimde en büyük modelde görüldü. 540 milyar parametreli PaLM modeli, ilkokul düzeyindeki sözel matematik problemlerinden oluşan GSM8K testinde:

| Prompt | GSM8K doğruluğu (PaLM 540B) |
| --- | --- |
| Sıradan az örnekli prompt (yalnızca cevaplar) | %17,9 |
| Düşünce zinciriyle az örnekli prompt | %56,9 |
| Düşünce zinciri ve dış hesap makinesi | %58,6 |

Makaleye göre CoT küçük modellerde başarıyı artırmıyor, kabaca 100 milyar parametre civarındaki modellerde fayda sağlamaya başlıyordu. Bu ölçek eşiği [Ortaya çıkan yetenekler](../10-large-language-models/emergent-abilities) konusunda tartışılıyor. Yazarlar ayrıca örnekleri üç farklı kişiye yazdırdı. Üç kişinin yazdığı düşünce zincirlerinin hepsi sıradan prompt'u büyük farkla geçti, ama sonuçlar arasında fark vardı: yazı tura sorularında bir yazarın örnekleri %99,6, bir başkasınınki %71,4 doğruluk verdi. Örneklerin üslubu önemlidir.

### Başarıyı ne sağlıyor? Ablasyonlar

Bir yöntemin hangi parçasının işe yaradığını anlamak için parçaları tek tek çıkarıp denemeye ablasyon (**ablation**) denir. Makale üç alternatifi denedi. Sonuçlar 137 milyar parametreli LaMDA modeliyle GSM8K testinde:

| Prompt'taki örneklerin biçimi | Doğruluk |
| --- | --- |
| Yalnızca cevap (sıradan prompt) | %6,5 |
| Yalnızca denklem (`36 - 5 = 31` gibi, açıklamasız) | %5,4 |
| Cevaptan önce yalnızca noktalar (`...`), yani ek token ama içerik yok | %6,4 |
| Cevaptan sonra açıklama | %6,1 |
| Cevaptan önce doğal dille adımlar (düşünce zinciri) | %14,3 |

Tablo üç şey söylüyor. Birincisi, yalnızca daha çok token üretmek yetmiyor: içeriksiz noktalar sonucu değiştirmedi. İkincisi, sözel problemleri doğrudan denkleme çevirmek bu test için fazla zordu; doğal dille ara adımlar gerekiyordu. Üçüncüsü ve prompt yazarken en önemlisi: **sıra önemli**. Açıklama cevaptan sonra gelince fayda kayboldu, çünkü cevap yazıldığı anda henüz hiçbir adım üretilmemişti.

::: warning Önce cevap, sonra gerekçe isterseniz CoT'den fayda görmezsiniz
"Cevabı ver ve nedenini açıkla" diye bir talimat, modeli önce cevabı yazmaya, sonra o cevabı savunan bir metin üretmeye yönlendirir. Bu durumda gerekçe cevabı etkileyemez. Ara adımların işe yaraması için onları cevaptan **önce** isteyin: "Önce çözüm adımlarını yaz, son satırda yalnızca cevabı ver."
:::

::: tip Akılda tutun
Düşünce zincirinin faydası, ara adımların cevaptan önce ve anlamlı bir içerikle yazılmasından gelir. Gerekçeyi cevaptan sonra istemek bu faydayı ortadan kaldırır.
:::

## CoT türleri

Wei ve arkadaşlarının yönteminden sonra CoT istemenin birkaç yolu gelişti. Hepsinin amacı aynıdır: model cevaptan önce adımları yazsın. Farkları, adımların prompt'a nasıl girdiğidir.

<PeCotVariantsDiagram />

**Az örnekli CoT** (**few-shot CoT**). Wei ve arkadaşlarının yöntemidir. Prompt'a çözümü adım adım yazılmış birkaç örnek koyarsınız; model yeni soruda bu kalıbı izler. Örneklerin seçimi ve sırası için [Az örnekli prompt](./few-shot-prompting) konusuna bakın. Güçlü yanı, adımların biçimini ve ayrıntı düzeyini sizin belirlemenizdir. Zayıf yanı, her görev için örnek yazmanın emek istemesi ve prompt'u uzatmasıdır.

**Örneksiz CoT** (**zero-shot CoT**). Kojima ve arkadaşlarının 2022'de gösterdiği gibi, hiç örnek vermeden cevaptan önce "Let's think step by step" (Adım adım düşünelim) cümlesini eklemek de modeli adım yazmaya yöneltir. Makalenin sonuçları [Örneksiz öğrenme](../10-large-language-models/zero-shot-learning) konusunda özetleniyor. Bu yöntem en ucuz CoT'dir, ama adımların biçimini kontrol edemezsiniz. [Planla ve çöz prompt'u](./plan-and-solve-prompting), bu tetikleyici cümleyi daha ayrıntılı bir talimatla değiştirerek geliştirir.

**Otomatik CoT** (**Auto-CoT**). Zhang ve arkadaşları Ekim 2022'de örnekleri elle yazmak yerine modele ürettirmeyi önerdi. Örnek soruları çeşitli olacak biçimde seçip her biri için örneksiz CoT ile bir çözüm ürettiler ve bu çözümleri az örnekli prompt'ta kullandılar. Üretilen çözümlerde hata olabileceği için soruların çeşitliliği önemliydi. Yazarlara göre yöntem, on akıl yürütme testinde elle yazılmış örneklerle aynı ya da daha iyi sonuç verdi.

**Yapılandırılmış CoT**. Uygulamada en sık kullanılan biçim budur: talimatta adımların bir bölüme, son cevabın ayrı bir bölüme yazılmasını istersiniz. Örneğin adımlar `<dusunce>` etiketleri arasına, cevap `<cevap>` etiketleri arasına. Böylece programınız cevabı adımlardan kolayca ayırır ve kullanıcıya yalnızca cevabı gösterebilir. Etiket kullanımı [XML prompt'u](./xml-prompting) konusunda ayrıntılı anlatılıyor.

```text
Aşağıdaki soruyu çöz.
Önce çözüm adımlarını <dusunce> etiketleri arasına yaz.
Sonra yalnızca sayıyı <cevap> etiketleri arasına yaz.

Soru: Bir fırın sabah 120 simit çıkarıyor. Öğlene kadar 75 simit satılıyor, öğleden sonra 60 simit daha çıkarılıyor. Akşam kaç simit vardır?
```

Bu prompt'ta talimatın üç cümlesi var ve her birinin işi belli: görevi söylemek, adımların yerini göstermek, cevabın yerini ve biçimini sınırlamak. Model `<dusunce>` bölümüne adımları, `<cevap>` bölümüne `105` yazar; program yalnızca `<cevap>` etiketinin içini okur.

::: tip Akılda tutun
CoT'yi örneklerle, tek bir tetikleyici cümleyle ya da adımlar ile cevabı ayıran bir biçim talimatıyla isteyebilirsiniz. Programla işleyeceğiniz her durumda cevabı adımlardan ayrı bir yere yazdırın.
:::

## Python ile CoT prompt'u kurmak

Aşağıdaki kod, iki çözülmüş örnekten az örnekli bir CoT prompt'u kuruyor. Örnekler bir sözlük listesinde duruyor: her birinde soru, çözüm adımları ve cevap var. `cot_prompt` fonksiyonu örnekleri "Soru / Çözüm / Cevap" kalıbında art arda diziyor ve en sona yeni soruyu, "Çözüm:" satırı boş kalacak biçimde ekliyor. Model bu boşluğu adımlarla doldurur.

```python
ornekler = [
    {
        "soru": "Bir kutuda 12 kalem var. Ayşe 3 kutu alıp 5 kalemi arkadaşına veriyor. Kaç kalemi kalır?",
        "adimlar": "3 kutuda 3 * 12 = 36 kalem var. Arkadaşına 5 kalem verince 36 - 5 = 31 kalem kalır.",
        "cevap": "31",
    },
    {
        "soru": "Bir otobüste 40 yolcu var. İlk durakta 8 kişi iniyor, 5 kişi biniyor. Kaç yolcu olur?",
        "adimlar": "8 kişi inince 40 - 8 = 32 yolcu kalır. 5 kişi binince 32 + 5 = 37 yolcu olur.",
        "cevap": "37",
    },
]


def cot_prompt(soru):
    parcalar = []
    for ornek in ornekler:
        parcalar.append(f"Soru: {ornek['soru']}\nÇözüm: {ornek['adimlar']}\nCevap: {ornek['cevap']}")
    parcalar.append(f"Soru: {soru}\nÇözüm:")
    return "\n\n".join(parcalar)


soru = "Bir fırın sabah 120 simit çıkarıyor. Öğlene kadar 75 simit satılıyor, öğleden sonra 60 simit daha çıkarılıyor. Akşam kaç simit vardır?"
print(cot_prompt(soru))
```

```text
Soru: Bir kutuda 12 kalem var. Ayşe 3 kutu alıp 5 kalemi arkadaşına veriyor. Kaç kalemi kalır?
Çözüm: 3 kutuda 3 * 12 = 36 kalem var. Arkadaşına 5 kalem verince 36 - 5 = 31 kalem kalır.
Cevap: 31

Soru: Bir otobüste 40 yolcu var. İlk durakta 8 kişi iniyor, 5 kişi biniyor. Kaç yolcu olur?
Çözüm: 8 kişi inince 40 - 8 = 32 yolcu kalır. 5 kişi binince 32 + 5 = 37 yolcu olur.
Cevap: 37

Soru: Bir fırın sabah 120 simit çıkarıyor. Öğlene kadar 75 simit satılıyor, öğleden sonra 60 simit daha çıkarılıyor. Akşam kaç simit vardır?
Çözüm:
```

Örneklerdeki iki ayrıntıya dikkat edin. Her hesap `36 - 5 = 31` gibi açık bir işlem olarak yazılmış ve cevap her zaman ayrı bir `Cevap:` satırında. Model bu iki alışkanlığı da örneklerden kopyalar. Bu, bir sonraki adımda işinize yarayacak: hem cevabı hem de ara işlemleri programla okuyabileceksiniz.

### Cevabı ayırmak ve ara adımları denetlemek

Modelin yazdığı adımlar ikna edici görünse de hatalı olabilir. İşlemler açık yazıldığı için onları kodla yeniden hesaplayabilirsiniz. Aşağıdaki kodda `model_cevaplari`, bir modelin bu prompt'a verebileceği üç cevabı taklit ediyor; bir modelden gelmiyor, denetleyicinin farklı durumlara nasıl tepki verdiğini göstermek için elle yazıldı.

`re` modülü düzenli ifadelerle (**regular expressions**) metin kalıbı arar. `islem_kalibi`, "sayı, boşluk, işlem işareti, boşluk, sayı, eşittir, sayı" kalıbını yakalar; parantez içindeki her parça ayrı bir grup olarak döner. `cevap_kalibi` ise satırın tamamı `Cevap: 105` biçimindeyse sayıyı alır. `re.MULTILINE` bayrağı `^` ve `$` işaretlerinin metnin değil, her satırın başını ve sonunu göstermesini sağlar.

```python
import re

model_cevaplari = [
    "Sabah 120 simit var. 75 simit satılınca 120 - 75 = 45 simit kalır. 60 simit daha çıkınca 45 + 60 = 105 simit olur.\nCevap: 105",
    "Sabah 120 simit var. 75 simit satılınca 120 - 75 = 55 simit kalır. 60 simit daha çıkınca 55 + 60 = 115 simit olur.\nCevap: 115",
    "Akşam 105 simit vardır.",
]

islem_kalibi = re.compile(r"(\d+) ([-+*]) (\d+) = (\d+)")
cevap_kalibi = re.compile(r"^Cevap: (\d+)$", re.MULTILINE)


def hesapla(a, islem, b):
    if islem == "+":
        return a + b
    if islem == "-":
        return a - b
    return a * b


def cevabi_coz(metin):
    eslesme = cevap_kalibi.search(metin)
    if eslesme is None:
        return None, ["'Cevap:' satırı yok"]
    hatalar = []
    for a, islem, b, sonuc in islem_kalibi.findall(metin):
        dogru = hesapla(int(a), islem, int(b))
        if dogru != int(sonuc):
            hatalar.append(f"{a} {islem} {b} = {sonuc} yanlış, doğrusu {dogru}")
    return int(eslesme.group(1)), hatalar


for metin in model_cevaplari:
    print(cevabi_coz(metin))
```

```text
(105, [])
(115, ['120 - 75 = 55 yanlış, doğrusu 45'])
(None, ["'Cevap:' satırı yok"])
```

`cevabi_coz` önce `Cevap:` satırını arar; bulamazsa cevabı `None` olarak döndürür ve bir hata notu ekler. Sonra `findall` ile metindeki bütün işlemleri bulur ve her birini `hesapla` ile yeniden hesaplar. Sonuç yazılandan farklıysa hata listesine bir not düşer. Hesap için Python'un `eval` fonksiyonu yerine üç işlemi tanıyan küçük bir fonksiyon kullanıldı; model metnini asla `eval` ile çalıştırmayın (bkz. [ReAct prompt'u](./react-prompting)).

Üç cevap üç farklı durumu gösteriyor:

1. **İlk cevap** biçime uyuyor ve iki işlem de doğru.
2. **İkinci cevap** öğretici bir hata içeriyor. İlk adımdaki `120 - 75 = 55` yanlış. İkinci adım olan `55 + 60 = 115` kendi içinde doğru, ama yanlış bir ara sonuca dayanıyor. Bir zincirde erken yapılan hata sona kadar taşınır. Denetleyici hatanın tam yerini gösterdiği için, sorunun hesapta mı yoksa problemi anlamakta mı olduğunu görebilirsiniz.
3. **Üçüncü cevap** doğru sayıyı içeriyor, ama `Cevap:` satırı olmadığı için program onu güvenle okuyamıyor. Model örneklerdeki biçimi her zaman izlemeyebilir. Bu durumda cevabı tahmin etmek yerine isteği yeniden göndermek ya da ayrı bir "yalnızca cevabı yaz" adımı eklemek daha güvenlidir ([Planla ve çöz prompt'u](./plan-and-solve-prompting) bu ikinci adımı anlatıyor).

::: tip Akılda tutun
Adımları denetlenebilir bir biçimde yazdırın: işlemler açık, cevap ayrı bir satırda. Böylece hem cevabı güvenle ayırır hem de ara hesapları kodla doğrulayabilirsiniz.
:::

## Akıl yürüten modellerde CoT

2024'ten bu yana yaygınlaşan akıl yürüten modeller (**reasoning models**), cevaptan önce kendiliğinden ve genellikle gizli bir düşünce bölümü üretir ([Akıl yürüten modeller](../10-large-language-models/reasoning-models)). Bu, CoT'yi bir prompt tekniği olmaktan çıkarıp modelin içine taşıdı. Pratikte bu, prompt yazma alışkanlıklarınızı değiştirmeniz gerektiği anlamına gelir.

<PeCotReasoningModelDecisionDiagram />

**OpenAI (API belgeleri, Kasım 2026 itibarıyla).** OpenAI'ın "Reasoning best practices" sayfası, akıl yürüten modellerin en iyi sonucu yalın ve doğrudan prompt'larla verdiğini söyler. Bu modeller akıl yürütmeyi içeride yaptığı için onlardan "adım adım düşünmelerini" ya da gerekçelerini açıklamalarını istemek gereksizdir; sayfa bu tür tekniklerin bazen sonucu kötüleştirebileceğini de belirtir. Önerilen yaklaşım, adımları tarif etmek yerine açık bir hedef, net kısıtlar ve başarı ölçütleri vermektir. Aynı sayfa önce örneksiz prompt'la başlamayı, örnek eklenecekse örneklerin talimatlarla birebir uyumlu olmasını önerir.

**Anthropic (API belgeleri, Kasım 2026 itibarıyla).** Anthropic'in prompt yazma rehberi, düşünme özelliği açıkken elle yazılmış adım adım bir plan yerine "iyice düşün" gibi genel bir talimatın çoğu zaman daha iyi akıl yürütme sağladığını söyler; modelin akıl yürütmesi bir insanın tarif edeceğinden çoğu zaman daha kapsamlıdır. Çözülmüş örnekler ise hala işe yarar: örneklerdeki yöntem, modelin kendi düşünce bölümündeki yaklaşımı etkiler. Elle CoT istemek, düşünme kapalıyken başvurulacak bir yedek yol olarak anlatılır: modelden cevaptan önce problemi düşünmesini ve son cevabı `<answer>` etiketleri arasına yazmasını istersiniz. Rehber, bazı modellerin akıl yürütmesini `<thinking>` gibi etiketlerle görünür metne yazmasını isteyen prompt'ları geri çevirebileceğini, bu modellerde düşünme özelliğine güvenmek gerektiğini de not eder.

İki sağlayıcının önerileri aynı yöne gider:

| Durum | Ne yapmalı? |
| --- | --- |
| Akıl yürüten model, düşünme açık | "Adım adım düşün" yazmayın. Hedefi, kısıtları, çıktı biçimini ve başarı ölçütünü açıkça verin. Düşünme miktarını prompt'la değil, API'deki ayarla (örneğin `effort`) yönetin. |
| Standart model ya da düşünme kapalı | Çok adımlı görevlerde CoT isteyin; adımları ve cevabı ayrı bölümlere yazdırın. |
| Her iki durumda | Örnek verecekseniz örnekler talimatla tutarlı olsun. Cevabı kodla doğrulayın. |

::: warning Eski prompt'ları yeni modele taşırken CoT talimatlarını gözden geçirin
Standart bir model için yazılmış, "önce şunu düşün, sonra şunu kontrol et, sonra..." diye adım adım ilerleyen uzun bir prompt'u akıl yürüten bir modele olduğu gibi taşımak, modelin kendi akıl yürütmesini gereksiz yere kısıtlayabilir ve token harcamasını artırabilir. Prompt'u taşıdıktan sonra adım tariflerini çıkarıp hedef ve kısıtlarla bırakılmış yalın bir sürümünü de aynı test kümesiyle deneyin. Testin nasıl kurulacağı [Prompt testi](./prompt-testing) konusunda.
:::

::: tip Akılda tutun
Akıl yürüten modellerde CoT artık modelin içinde. Onlara nasıl düşüneceklerini değil, neyi başarmaları gerektiğini anlatın; adım adım tarifleri yalnızca standart modeller ya da düşünmenin kapalı olduğu durumlar için saklayın.
:::

## CoT'nin sınırları

### Her görevde işe yaramaz

Eylül 2024'te yayımlanan ve ICLR 2025'te sunulan "To CoT or not to CoT?" çalışması (Sprague ve arkadaşları), CoT kullanan 100'den fazla makalenin sonuçlarını derledi ve 14 modelle 20 veri kümesinde kendi deneylerini yaptı. Bulgu açıktı: CoT'nin faydası büyük ölçüde matematik ve mantık görevlerinde görülüyor, diğer görevlerde çok daha küçük kalıyordu. Genel bilgi sorularından oluşan MMLU testinde CoT ile doğrudan cevap neredeyse aynı doğruluğu verdi; fark yalnızca soruda ya da cevapta eşittir işareti olan, yani sembolik işlem içeren sorularda ortaya çıktı. Yazarlar ayrıca hesap gerektiren işlerde CoT'nin gerçek bir sembolik çözücüden daha zayıf kaldığını, araç kullanan modellerin daha güçlü bir yol olduğunu gösterdi.

Pratik ders: CoT'yi her prompt'a eklemeyin. Sınıflandırma, bilgi çıkarma ya da kısa bilgi soruları gibi görevlerde CoT çoğu zaman yalnızca gecikme ve maliyet ekler. Hesap gerekiyorsa hesabı modele yaptırmak yerine bir araca devretmeyi düşünün ([ReAct prompt'u](./react-prompting)).

### Yazılan adımlar modelin gerçek gerekçesi olmayabilir

Mayıs 2023'te yayımlanan ve NeurIPS 2023'te sunulan bir çalışma (Turpin ve arkadaşları), CoT açıklamalarının modelin bir cevabı neden verdiğini sistematik olarak yanlış anlatabildiğini gösterdi. Araştırmacılar prompt'a yanlılık yaratan özellikler ekledi; örneğin az örnekli prompt'taki çoktan seçmeli soruların doğru cevabını hep "(A)" şıkkına koydular. Modellerin cevapları bu özelliklerden belirgin biçimde etkilendi, ama düşünce zincirlerinde bundan neredeyse hiç söz edilmedi. Model yanlış cevaba yönlendirildiğinde, o cevabı makul gösteren bir gerekçe yazıyordu. BIG-Bench Hard'daki 13 görevde doğruluk %36'ya varan oranda düştü.

Akıl yürüten modellerin düşünce bölümü için de benzer bir bulgu var; [Akıl yürüten modeller](../10-large-language-models/reasoning-models) konusunda anlatılıyor.

::: warning Düşünce zinciri bir açıklama değil, üretilmiş metindir
Modelin yazdığı adımlar okunaklı ve mantıklı görünebilir, ama cevaba gerçekten hangi yoldan varıldığının kanıtı değildir. Bir kararın gerekçesini (örneğin bir başvurunun neden reddedildiğini) modelin düşünce zincirinden okumaya kalkmayın. Kararın kendisini bağımsız ölçütlerle değerlendirin.
:::

### Maliyet ve gecikme

Her ara adım bir token'dır. Birkaç kelimelik bir cevap, CoT ile birkaç yüz token'a çıkabilir. Bu hem cevabın gelme süresini hem de ücreti artırır ve bağlam penceresinde yer kaplar. Yüksek hacimli bir sistemde CoT'yi yalnızca gereken isteklerde kullanmak (örneğin önce kolay soruları doğrudan cevaplatıp, zor olanları CoT'ye yönlendirmek) ciddi tasarruf sağlar. Yönlendirme fikri [Prompt yönlendirme](./prompt-routing) konusunda.

::: tip Akılda tutun
CoT en çok çok adımlı hesap ve mantık görevlerinde işe yarar. Diğer görevlerde maliyeti faydasından büyük olabilir ve yazılan adımlar modelin gerçek gerekçesini yansıtmayabilir.
:::

## Tuzaklar ve güvenlik

::: warning Uzun CoT, kısa çıktı sınırına takılır
Adımları yazdıran bir prompt'ta en fazla çıktı token'ı ayarını düşük tutarsanız, model adımların ortasında kesilir ve `Cevap:` satırına hiç ulaşamaz. Çıktı sınırını adımları da kapsayacak biçimde seçin ve cevap satırı eksik geldiğinde bunu bir hata olarak ele alın. Bkz. [En fazla çıktı token'ı](../10-large-language-models/max-output-tokens).
:::

::: warning Örneklerdeki hata modele de geçer
Az örnekli CoT'de örneklerden birinin adımlarında bir hesap hatası varsa model bu hatayı bir kalıp olarak öğrenebilir. Örnek çözümlerinizi en az bir kez kodla ya da elle yeniden hesaplayın; yukarıdaki `cevabi_coz` fonksiyonu kendi örneklerinizi denetlemek için de kullanılabilir.
:::

::: danger Görünür düşünce zinciri gizli bilgiyi sızdırabilir
Adımları kullanıcıya gösterilen bir metne yazdırıyorsanız, model akıl yürütürken sistem prompt'undaki kurallardan, iç notlardan ya da bağlamdaki başka bir kullanıcıya ait verilerden söz edebilir. Cevap kısa ve temiz olsa bile adımlar bu bilgiyi açığa çıkarabilir. Adımları ayrı bir bölüme yazdırın, kullanıcıya yalnızca cevap bölümünü gösterin ve gizli kalması gereken bilgiyi zaten prompt'a koymamaya çalışın. Konu [Prompt sızıntısı](./prompt-leakage) sayfasında ayrıntılı anlatılıyor.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Düşünce zinciri | Chain-of-thought (CoT) | Modelden cevaptan önce ara adımları yazmasını istemek. |
| Az örnekli CoT | Few-shot CoT | Adımları yazılmış çözülmüş örneklerle CoT istemek. |
| Örneksiz CoT | Zero-shot CoT | Örnek vermeden, "adım adım düşünelim" gibi bir cümleyle CoT istemek. |
| Otomatik CoT | Auto-CoT | Örnek çözümleri modele örneksiz CoT ile ürettirip az örnekli prompt'ta kullanmak. |
| Ablasyon | Ablation | Bir yöntemin parçalarını tek tek çıkararak hangisinin işe yaradığını ölçmek. |
| Akıl yürüten model | Reasoning model | Cevaptan önce kendiliğinden düşünce bölümü üreten model. |
| Sadakat | Faithfulness | Yazılan gerekçenin modelin cevaba gerçekten nasıl vardığını ne kadar yansıttığı. |
| Düzenli ifade | Regular expression | Metin kalıplarını tarif eden ve aramaya yarayan küçük dil. |

## Özet

::: tip Özet
- Düşünce zinciri, modelden cevaptan önce ara adımları yazmasını istemektir. Ara adımlar metne geçtiği için sonraki token'lar onlara dayanır.
- Wei ve arkadaşlarının 2022 çalışmasında PaLM 540B, GSM8K'de sıradan prompt'la %17,9, sekiz CoT örneğiyle %56,9 doğruluğa ulaştı. Fayda yaklaşık 100 milyar parametreden büyük modellerde görüldü.
- Ablasyonlar, faydanın ek token'dan değil, cevaptan önce yazılan anlamlı adımlardan geldiğini gösterdi. Gerekçeyi cevaptan sonra istemek işe yaramaz.
- CoT örneklerle (az örnekli), tek bir cümleyle (örneksiz), modele ürettirilmiş örneklerle (Auto-CoT) ya da adımları ve cevabı ayıran bir biçimle istenebilir.
- Adımları denetlenebilir yazdırın: açık işlemler ve ayrı bir cevap satırı. Cevabı ve ara hesapları kodla doğrulayın.
- Akıl yürüten modellerde OpenAI ve Anthropic belgeleri "adım adım düşün" demek yerine hedef, kısıt ve başarı ölçütü vermeyi önerir; elle CoT, düşünmenin kapalı olduğu durumlar için bir yedektir.
- CoT'nin faydası büyük ölçüde matematik ve mantık görevlerindedir. Yazılan adımlar modelin gerçek gerekçesi olmayabilir; görünür adımlar gizli bilgiyi sızdırabilir.
:::

## Kaynaklar

- [Wei ve arkadaşları (2022): Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (arXiv)](https://arxiv.org/abs/2201.11903)
- [Kojima ve arkadaşları (2022): Large Language Models are Zero-Shot Reasoners (arXiv)](https://arxiv.org/abs/2205.11916)
- [Zhang ve arkadaşları (2022): Automatic Chain of Thought Prompting in Large Language Models (arXiv)](https://arxiv.org/abs/2210.03493)
- [Sprague ve arkadaşları (2024): To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning (arXiv)](https://arxiv.org/abs/2409.12183)
- [Turpin ve arkadaşları (2023): Language Models Don't Always Say What They Think (arXiv)](https://arxiv.org/abs/2305.04388)
- [OpenAI API belgeleri: Reasoning best practices](https://developers.openai.com/api/docs/guides/reasoning-best-practices)
- [Anthropic belgeleri: Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
