---
title: Uyarlanabilir RAG (Adaptive RAG)
description: Her soruya aynı getirme stratejisini uygulamanın bedeli, Jeong ve arkadaşlarının Adaptive-RAG yöntemi (NAACL 2024), getirmesiz, tek adımlı ve çok adımlı yollar, küçük bir dil modeliyle karmaşıklık sınıflandırıcısı, eğitim etiketlerinin otomatik toplanması, makalenin doğruluk ve süre sonuçları ile sınırları, standart kütüphaneyle etiketleme ve yönlendirme benzetimi, kahin sınıflandırıcıyla karşılaştırma, FLARE gibi öteki uyarlanabilir getirme yaklaşımları, sınıflandırıcı hataları ve pahalı yolun kötüye kullanılması.
---

# Uyarlanabilir RAG (Adaptive RAG)

"Türkiye'nin başkenti neresi?" sorusu için belge aramaya gerek yoktur; model bunu zaten bilir. "Hastalık raporunu kime teslim ederim?" sorusu için şirket belgelerinde bir arama gerekir. "Moda ofisinde hastalık raporunu kime teslim ederim?" sorusu ise iki ayrı belgeyi birleştirmeyi, yani birden çok aramayı gerektirir. Her soruya aynı stratejiyi uygulayan bir sistem ya basit sorularda boşuna maliyet öder ya da zor sorularda başarısız olur. Uyarlanabilir RAG, sorunun zorluğunu önceden tahmin edip ona uygun yolu seçer. Bu sayfada bu fikrin en bilinen örneğini, sınıflandırıcının nasıl eğitildiğini ve bu seçimin kazancını nasıl ölçeceğinizi göreceksiniz.

::: info Bu konuda
- Tek strateji neden yetmez?
- Adaptive-RAG: üç yol ve bir sınıflandırıcı
- Eğitim etiketlerini otomatik toplamak
- Python ile etiketleme
- Python ile yönlendirme ve kahin karşılaştırması
- Makalenin sonuçları ve sınırları
- Öteki uyarlanabilir getirme yaklaşımları
- Tuzaklar ve güvenlik
:::

## Tek strateji neden yetmez?

RAG sistemlerinin sorulara uyguladığı stratejileri kabaca üç gruba ayırabilirsiniz:

- **Getirmesiz (no retrieval):** Soru doğrudan LLM'e gider; model ağırlıklarındaki bilgiyle cevaplar. En ucuz ve en hızlı yoldur, ama model bilmediği konuda halüsinasyon üretir.
- **Tek adımlı (single-step):** Bir kez getirilir, parçalar bağlama eklenir ve cevap üretilir. [Basit RAG](./naive-rag) budur.
- **Çok adımlı (multi-step):** Getirme ve akıl yürütme dönüşümlü olarak birkaç kez tekrarlanır; her adımın sonucu bir sonraki aramayı belirler. Ayrıntılar [Çok adımlı getirme](./multi-hop-retrieval) sayfasında.

Bu üç strateji arasında bir değiş tokuş vardır. Çok adımlı strateji en zor soruları çözer, ama basit bir soruda da aynı sayıda model çağrısı yapar. Getirmesiz strateji basit sorularda yeterlidir, ama şirket belgelerine dayanan bir soruda uydurur. Tek bir stratejiyi bütün sorulara uygulamak, ya doğruluktan ya maliyetten ödün vermek demektir.

::: tip Akılda tutun
Soruların zorluğu dağılımlıdır. Tek bir getirme stratejisi, ya kolay sorularda boşuna para harcar ya da zor sorularda başarısız olur.
:::

## Adaptive-RAG: üç yol ve bir sınıflandırıcı

Bu sorunu doğrudan hedefleyen çalışma, Jeong, Baek, Cho, Hwang ve Park'ın (KAIST) "Adaptive-RAG: Learning to Adapt Retrieval-Augmented Large Language Models through Question Complexity" makalesidir. Makale Mart 2024'te arXiv'de yayımlandı ve Haziran 2024'te NAACL konferansında sunuldu.

Fikir basittir: sorunun karmaşıklığını tahmin eden küçük bir sınıflandırıcı (**classifier**) eğitin ve soruyu bu tahmine göre üç yoldan birine gönderin.

<RagAdaptiveRagRouterDiagram />

- **A etiketi, getirmesiz:** LLM yalnızca kendi bilgisiyle cevaplar.
- **B etiketi, tek adımlı:** Bir kez getirilir, sonra cevap üretilir. Makalede getirici olarak BM25 kullanıldı.
- **C etiketi, çok adımlı:** Makalede bu yol için IRCoT yöntemi (Trivedi ve arkadaşları, 2023) kullanıldı. IRCoT, düşünce zinciri (**chain-of-thought**) adımları ile getirmeyi iç içe yürütür: her akıl yürütme adımı bir sonraki aramanın sorgusu olur.

Sınıflandırıcı, 770 milyon parametreli T5-Large modelidir ve çapraz entropi kaybıyla (**cross-entropy loss**) eğitilir. Küçük bir model seçilmesinin nedeni açıktır: sınıflandırıcı her soruda çalışır ve kendisi pahalı olursa yönlendirmenin kazancını yer.

Bu, [Modüler RAG](./modular-rag) sayfasındaki koşullu akış kalıbının bir örneğidir. [Sorgu yönlendirme](./query-routing) ve [Prompt yönlendirme](../15-prompt-engineering/prompt-routing) sayfalarındaki yönlendiricilerden farkı, kararı sorunun konusuna ya da hedef kaynağa göre değil, **zorluğuna** göre vermesidir.

## Eğitim etiketlerini otomatik toplamak

Sınıflandırıcıyı eğitmek için "bu soru A, bu soru C" diye etiketlenmiş sorular gerekir. Makalenin yazarlarının belirttiği gibi, soruların karmaşıklığını etiketleyen hazır bir veri kümesi yoktur. Yazarlar etiketleri insanlara yazdırmak yerine iki kaynaktan otomatik olarak topladı:

1. **Stratejilerin sonuçları.** Her eğitim sorusu üç stratejiyle de cevaplanır. Getirmesiz strateji doğru cevap verirse etiket A olur. Getirmesiz yanlışsa ve tek adımlı strateji doğruysa etiket B olur; tek adımlı ve çok adımlı ikisi de doğruysa basit olan, yani B seçilir. Yalnızca çok adımlı strateji doğruysa etiket C olur.
2. **Veri kümesinin türü.** Hiçbir strateji doğru cevap veremezse, sorunun geldiği veri kümesine bakılır. Tek adımlı soru-cevap veri kümelerinden (SQuAD, Natural Questions, TriviaQA) gelen sorular B, çok adımlı veri kümelerinden (MuSiQue, HotpotQA, 2WikiMultiHopQA) gelenler C etiketi alır. Makale bunu veri kümelerinin "tümevarımsal eğilimi" (**inductive bias**) olarak adlandırır.

<RagAdaptiveRagLabelingDiagram />

## Python ile etiketleme

Aşağıdaki kod bu kuralı yedi eğitim sorusuna uyguluyor. Her soru için üç stratejinin doğru cevap verip vermediği **elle yazıldı**; gerçek bir sistemde her strateji çalıştırılır ve cevap, sorunun altın cevabıyla (**gold answer**, önceden bilinen doğru cevap) karşılaştırılır.

```python
# Her eğitim sorusu için üç stratejinin doğru cevap verip vermediği.
# Bu sonuçlar ELLE YAZILDI; gerçekte her strateji çalıştırılıp cevabı kontrol edilir.
EGITIM = [
    # (soru, veri kümesi türü, getirmesiz, tek adımlı, çok adımlı)
    ("Türkiye'nin başkenti neresi?",                   "tek", True,  True,  True),
    ("Hastalık izninde rapor zorunlu mu?",             "tek", False, True,  True),
    ("Moda ofisinin İK sorumlusu kim?",                "tek", False, True,  False),
    ("Raporu Moda ofisinde kime teslim ederim?",       "çok", False, False, True),
    ("Elif Kaya ile Murat Demir aynı ofiste mi?",      "çok", False, True,  True),
    ("Kadıköy ofisinin kurucusu kaç yaşında?",         "çok", False, False, False),
    ("Yıllık izin kaç güne bölünebilir?",              "tek", False, False, False),
]


def etiketle(tur, getirmesiz, tek, cok):
    if getirmesiz:
        return "A"  # en basit yol yetiyor
    if tek:
        return "B"  # tek adım yetiyor (çok adım da doğruysa basit olan seçilir)
    if cok:
        return "C"
    return "B" if tur == "tek" else "C"  # hiçbiri doğru değil: veri kümesinin türü


for soru, tur, *sonuclar in EGITIM:
    print(f"{etiketle(tur, *sonuclar)}  {soru}")
```

```text
A  Türkiye'nin başkenti neresi?
B  Hastalık izninde rapor zorunlu mu?
B  Moda ofisinin İK sorumlusu kim?
C  Raporu Moda ofisinde kime teslim ederim?
B  Elif Kaya ile Murat Demir aynı ofiste mi?
C  Kadıköy ofisinin kurucusu kaç yaşında?
B  Yıllık izin kaç güne bölünebilir?
```

`for soru, tur, *sonuclar in EGITIM` satırında yıldız, demetin geri kalan üç elemanını bir listeye toplar; `etiketle(tur, *sonuclar)` ise bu listeyi yeniden üç ayrı parametreye açar.

İki satıra dikkat edin. Beşinci soru çok adımlı bir veri kümesinden geliyor, ama tek adımlı strateji de doğru cevap verdiği için B etiketi aldı: kural sorunun "görünüşüne" değil, hangi stratejinin gerçekten yettiğine bakıyor. Son iki soruda ise hiçbir strateji doğru cevap veremedi ve etiket yalnızca veri kümesinin türünden geldi. Bu etiketler en zayıf etiketlerdir; makalenin sınırlar bölümü de otomatik etiketlerin yanlış olabileceğini açıkça yazar.

::: tip Akılda tutun
Adaptive-RAG'de bir sorunun etiketi, "doğru cevap veren en ucuz strateji"dir. Hiçbir strateji yetmiyorsa etiket, sorunun geldiği veri kümesinin türünden tahmin edilir.
:::

## Python ile yönlendirme ve kahin karşılaştırması

Bir yönlendiricinin kazancını görmek için onu iki uçla karşılaştırmak gerekir: her soruya aynı stratejiyi uygulayan sabit seçiciler ve **kahin** (**oracle**) sınıflandırıcı. Kahin, her soru için doğru cevap veren en basit stratejiyi bilen hayali bir sınıflandırıcıdır; ulaşılabilecek en iyi sonucu gösterir. Makale de sonuçlarını kahin sınıflandırıcıyla karşılaştırır.

Aşağıdaki kodda sekiz test sorusu var. Her sorunun üç stratejideki doğruluğu ve çok adımlı yolun kaç getirme adımı sürdüğü **elle yazıldı**. `sahte_siniflandirici` gerçek bir model değil, üç kuraldan oluşan **sahte** bir sınıflandırıcıdır: soruda "ve" ya da "hangisi" geçiyorsa C, şirkete özgü bir sözcük geçiyorsa B, değilse A der.

```python
# Test soruları ve her stratejinin sonucu. Doğru/yanlış bilgileri ve çok adımlı
# yolun adım sayıları ELLE YAZILDI.
TEST = [
    # (soru, getirmesiz doğru mu, tek adımlı doğru mu, çok adımlı doğru mu, çok adımlı adım)
    ("Türkiye'nin başkenti neresi?",                          True,  True,  True,  2),
    ("Bir yılda kaç ay var?",                                 True,  True,  True,  2),
    ("Ankara ve İzmir'in plaka kodları nedir?",               True,  True,  True,  2),
    ("Hastalık izninde rapor zorunlu mu?",                    False, True,  True,  2),
    ("Yıllık izin talebi nereden açılır?",                    False, True,  True,  2),
    ("Moda ofisinin İK sorumlusu kim?",                       False, True,  True,  2),
    ("Moda ofisinde hastalık raporunu kime teslim ederim?",   False, False, True,  3),
    ("Elif Kaya ve Murat Demir aynı semtte mi çalışıyor?",    False, False, True,  4),
]


def sahte_siniflandirici(soru):
    """SAHTE sınıflandırıcı: gerçekte küçük bir dil modelidir; burada üç kural."""
    s = soru.lower()
    if " ve " in s or "hangisi" in s:
        return "C"
    if any(k in s for k in ["izin", "ofis", "rapor"]):
        return "B"
    return "A"


def kahin(getirmesiz, tek, cok):  # doğru cevap veren en basit yol
    return "A" if getirmesiz else "B" if tek else "C"


def degerlendir(secici):
    dogru, adim = 0, 0
    for soru, a, b, c, c_adim in TEST:
        yol = secici(soru, a, b, c)
        dogru += {"A": a, "B": b, "C": c}[yol]
        adim += {"A": 0, "B": 1, "C": c_adim}[yol]
    return dogru, adim


SECICILER = {
    "hep getirmesiz": lambda s, a, b, c: "A",
    "hep tek adımlı": lambda s, a, b, c: "B",
    "hep çok adımlı": lambda s, a, b, c: "C",
    "uyarlanabilir": lambda s, a, b, c: sahte_siniflandirici(s),
    "kahin": lambda s, a, b, c: kahin(a, b, c),
}
for ad, secici in SECICILER.items():
    dogru, adim = degerlendir(secici)
    print(f"{ad:15} doğru {dogru}/{len(TEST)}   toplam getirme adımı {adim:2}")

print()
for soru, *_ in TEST:
    print(sahte_siniflandirici(soru), soru)
```

```text
hep getirmesiz  doğru 3/8   toplam getirme adımı  0
hep tek adımlı  doğru 6/8   toplam getirme adımı  8
hep çok adımlı  doğru 8/8   toplam getirme adımı 19
uyarlanabilir   doğru 7/8   toplam getirme adımı 10
kahin           doğru 8/8   toplam getirme adımı 10

A Türkiye'nin başkenti neresi?
A Bir yılda kaç ay var?
C Ankara ve İzmir'in plaka kodları nedir?
B Hastalık izninde rapor zorunlu mu?
B Yıllık izin talebi nereden açılır?
B Moda ofisinin İK sorumlusu kim?
B Moda ofisinde hastalık raporunu kime teslim ederim?
C Elif Kaya ve Murat Demir aynı semtte mi çalışıyor?
```

`degerlendir`, verilen seçicinin her soru için seçtiği yolun doğru olup olmadığını ve kaç getirme adımı harcadığını topluyor. `{"A": a, "B": b, "C": c}[yol]` seçilen yolun sonucunu sözlükten alıyor; `True` toplamda 1 sayılıyor. `SECICILER` sözlüğündeki `lambda` ifadeleri, aynı imzaya sahip küçük isimsiz fonksiyonlardır; böylece beş seçici aynı `degerlendir` fonksiyonuyla ölçülebiliyor.

Sonuçları okuyalım:

- **Sabit stratejiler.** Hep getirmesiz yol ucuz ama sekiz sorudan yalnızca üçünü (genel kültür sorularını) çözüyor. Hep çok adımlı yol bütün soruları çözüyor ama 19 getirme adımı harcıyor.
- **Kahin.** Bütün soruları yalnızca 10 adımla çözüyor. Bu, bu soru kümesinde ulaşılabilecek en iyi değiş tokuştur.
- **Uyarlanabilir.** 10 adımla 7 doğru. Alt satırlardaki etiketler iki hatayı gösteriyor. "Ankara ve İzmir'in plaka kodları" sorusu "ve" içerdiği için C'ye gitti; cevap doğru, ama getirmesiz yolun bedavaya çözdüğü bir soruya 2 adım harcandı. "Moda ofisinde hastalık raporunu kime teslim ederim?" sorusu ise "rapor" içerdiği için B'ye gitti; tek adım bu soruyu çözemedi ve cevap yanlış oldu.

İkinci hata daha pahalıdır: gereğinden basit bir yol seçmek doğruluğu düşürür, gereğinden zor bir yol seçmek yalnızca maliyeti artırır. Gerçek sınıflandırıcıların da tam bu iki tür hatayı yaptığını aşağıda makalenin sayılarında göreceksiniz.

::: tip Akılda tutun
Bir yönlendiriciyi üç şeyle karşılaştırarak ölçün: en ucuz sabit strateji, en doğru sabit strateji ve kahin. Yönlendiricinin değeri, kahine ne kadar yaklaştığıdır.
:::

## Makalenin sonuçları ve sınırları

Makale, altı açık alan soru-cevap veri kümesinde (tek adımlı SQuAD v1.1, Natural Questions, TriviaQA ve çok adımlı MuSiQue, HotpotQA, 2WikiMultiHopQA) deney yaptı. Aşağıdaki tablo, üretici model olarak GPT-3.5 (`gpt-3.5-turbo-instruct`) kullanılan deneylerde altı veri kümesinin ortalamasıdır; makale FLAN-T5-XL ve FLAN-T5-XXL ile de deney yaptı. EM (**exact match**) cevabın altın cevapla birebir aynı olduğu soruların oranı, F1 sözcük düzeyinde örtüşme, Acc ise altın cevabın modelin cevabında geçip geçmediğidir. Süre, tek adımlı yaklaşımın süresine göre görelidir (tek adımlı = 1,00).

| Yöntem | EM | F1 | Acc | Adım | Göreli süre |
| --- | --- | --- | --- | --- | --- |
| Getirmesiz | 35,77 | 48,56 | 44,27 | 0,00 | 0,71 |
| Tek adımlı | 34,73 | 46,99 | 45,27 | 1,00 | 1,00 |
| Çok adımlı | 38,13 | 50,87 | 49,70 | 2,81 | 3,33 |
| Adaptive-RAG | 37,97 | 50,91 | 48,97 | 1,03 | 1,46 |

GPT-3.5 ile Adaptive-RAG, çok adımlı yaklaşımın F1 değerine ulaştı (50,91 ve 50,87), ama sorgu başına sürenin yarısından azını harcadı (1,46 ve 3,33). EM ve Acc'de çok adımlı yaklaşım biraz önde kaldı. Daha küçük bir model olan FLAN-T5-XL (3 milyar parametre) ile tablo farklıdır: çok adımlı yaklaşım F1'de 48,85'e, Adaptive-RAG 46,94'e ulaştı; göreli süreler ise 8,81 ve 3,60 oldu. Yani kazanç, ilk durumda "aynı doğruluk, daha az süre", ikinci durumda "biraz daha düşük doğruluk, çok daha az süre" biçimindedir.

Sınıflandırıcının kendi doğruluğu sınırlıdır. Makaledeki tabloya göre sınıflandırıcı etiketlerin genelinde %54,52 doğruluğa ulaştı (A etiketinde %30,52, B'de %66,28, C'de %65,45). Yazarlar, C etiketli soruların yaklaşık %31'inin B, B etiketlilerin yaklaşık %23'ünün C olarak sınıflandırıldığını bildirdi. Bu, yukarıdaki benzetimdeki iki hata türünün aynısıdır.

Yazarların kendi saydığı sınırlar şunlardır: karmaşıklık etiketleri olan hazır bir veri kümesi olmadığı için otomatik etiketler yanlış olabilir; sonuçlar kahin sınıflandırıcının gerisinde kalır, yani sınıflandırıcı iyileştirilebilir; yalnızca üç karmaşıklık düzeyi kullanıldı; zararlı girdiler ve belgeler ele alınmadı ve her deney bir kez çalıştırıldı.

## Öteki uyarlanabilir getirme yaklaşımları

Adaptive-RAG kararı **soru gelmeden önce**, bir kez verir. Başka yaklaşımlar getirme kararını cevap üretilirken verir:

- **FLARE** (Jiang ve arkadaşları, "Active Retrieval Augmented Generation", EMNLP 2023): Model cevabın bir sonraki cümlesini geçici olarak üretir. Bu taslakta modelin emin olmadığı (olasılığı düşük) token'lar varsa, taslak bir arama sorgusu olarak kullanılır, ilgili belgeler getirilir ve cümle yeniden üretilir. Taslak güvenliyse getirme yapılmaz. Token olasılıkları [Token olasılığı](../10-large-language-models/token-probability) sayfasında anlatılıyor.
- **Self-RAG** (Asai ve arkadaşları, ICLR 2024): Model, getirmeye ihtiyaç olup olmadığını özel bir token üreterek kendisi söyler ve getirilen parçaları da kendisi değerlendirir. Ayrıntılar [Kendini değerlendiren RAG](./self-rag) sayfasında.
- **Ajan tabanlı RAG:** Arama kararını her adımda modelin araç çağrısı verir; bkz. [Ajan tabanlı RAG](./agentic-rag).

Gao ve arkadaşlarının 2023 RAG derlemesi, sistemin dış bilgiye ihtiyaç olup olmadığına kendisi karar vermesini "uyarlanabilir getirme" (**adaptive retrieval**) başlığı altında toplar ve FLARE ile Self-RAG'i örnek gösterir.

::: warning Sınıflandırıcı eğitildiği dağılımın dışında zayıflar
Adaptive-RAG'in sınıflandırıcısı İngilizce, Wikipedia tabanlı soru-cevap veri kümeleriyle eğitildi. Sizin sisteminize gelen Türkçe, şirkete özgü sorular bu dağılıma benzemeyebilir. Hazır bir sınıflandırıcıyı doğrudan kullanmak yerine, kendi sorularınızdan bir örnek alın, üç stratejiyi de çalıştırıp etiketleri yukarıdaki kuralla toplayın ve sınıflandırıcıyı bu etiketlerle eğitin ya da en azından bu etiketlerle ölçün.
:::

::: warning Gereğinden basit yol sessizce yanlış cevap verir
Sınıflandırıcı çok adımlı bir soruyu B'ye gönderirse, tek adımlı yol eksik bağlamla yine de bir cevap üretir ve bu cevap çoğu zaman kendinden emin görünür. Bu hatayı azaltmak için ucuz yolun cevabına bir güvence ekleyin: tek adımlı yolun cevabı getirilen parçalarla desteklenmiyorsa ya da model "bağlamda bilgi yok" diyorsa, soruyu bir üst yola yükseltin. Böylece sınıflandırıcının hatası bir kez daha yakalanma şansı bulur; bedeli, yalnızca yükseltilen sorulardaki ek süredir.
:::

::: danger Pahalı yolu bilerek tetiklemek
Çok adımlı yol, tek adımlı yoldan birkaç kat pahalıdır. Sınıflandırıcının hangi sorulara C dediğini fark eden biri, bütün isteklerini çok adımlı yola düşecek biçimde yazabilir ve sizin model ve arama maliyetinizi katlayabilir. Bu tür saldırılara bazen "cüzdanı tüketme" (**denial of wallet**) denir. Kullanıcı başına bir maliyet bütçesi tutun ve çok adımlı yolu bu bütçeden düşün; bütçe bittiğinde soruyu tek adımlı yolla cevaplayın ya da kullanıcıya bildirin. Ayrıca çok adımlı yolun kendi adım sınırı olsun. Böylece sınıflandırıcı nasıl kandırılırsa kandırılsın, bir kullanıcının harcayabileceği en yüksek tutar sizin belirlediğiniz sınırda kalır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Uyarlanabilir RAG | adaptive RAG | Sorunun zorluğuna göre getirme stratejisini seçen RAG. |
| Getirmesiz yol | no retrieval | Sorunun yalnızca LLM'in kendi bilgisiyle cevaplanması. |
| Tek adımlı yol | single-step retrieval | Bir kez getirip cevap üretmek. |
| Çok adımlı yol | multi-step retrieval | Getirme ve akıl yürütmeyi birkaç kez dönüşümlü yapmak. |
| Karmaşıklık sınıflandırıcısı | query complexity classifier | Sorunun hangi yolla cevaplanacağını tahmin eden küçük model. |
| Altın cevap | gold answer | Değerlendirmede doğru kabul edilen, önceden bilinen cevap. |
| Kahin | oracle | Her soru için en iyi seçimi bilen hayali seçici; üst sınırı gösterir. |
| Tümevarımsal eğilim | inductive bias | Burada: sorunun geldiği veri kümesinin türünden etiket çıkarmak. |
| Etkin getirme | active retrieval | Getirme kararını cevap üretilirken veren yaklaşım (FLARE gibi). |

## Özet

::: tip Özet
- Soruların zorluğu farklıdır. Getirmesiz, tek adımlı ve çok adımlı stratejilerden biri bütün sorulara uygulanırsa ya doğruluk ya maliyet kaybedilir.
- Adaptive-RAG (Jeong ve arkadaşları, NAACL 2024), 770 milyon parametreli bir T5-Large sınıflandırıcısıyla soruyu A (getirmesiz), B (tek adımlı) ya da C (çok adımlı, IRCoT) yoluna gönderir.
- Eğitim etiketleri otomatik toplanır: doğru cevap veren en basit strateji etiket olur; hiçbiri doğru değilse veri kümesinin türüne bakılır.
- GPT-3.5 ile Adaptive-RAG, çok adımlı yaklaşımın F1 değerine (50,91 ve 50,87) göreli sürenin yarısından azıyla (1,46 ve 3,33) ulaştı. Sınıflandırıcının doğruluğu %54,52 idi.
- Yönlendiriciyi sabit stratejilerle ve kahinle karşılaştırarak ölçün. Gereğinden basit yol doğruluğu, gereğinden zor yol maliyeti düşürür.
- Sınıflandırıcıyı kendi sorularınızla ölçün, ucuz yolun cevabı desteklenmiyorsa üst yola yükseltin ve pahalı yolu kullanıcı başına bir bütçeye bağlayın.
:::

## Kaynaklar

- [Jeong ve arkadaşları (2024): Adaptive-RAG: Learning to Adapt Retrieval-Augmented Large Language Models through Question Complexity (NAACL 2024, ACL Anthology)](https://aclanthology.org/2024.naacl-long.389)
- [Adaptive-RAG makalesinin HTML sürümü (arXiv)](https://arxiv.org/html/2403.14403v2)
- [Jiang ve arkadaşları (2023): Active Retrieval Augmented Generation (arXiv)](https://arxiv.org/abs/2305.06983)
- [Asai ve arkadaşları (2024): Self-RAG (ICLR 2024)](https://proceedings.iclr.cc/paper_files/paper/2024/hash/25f7be9694d7b32d5cc670927b8091e1-Abstract-Conference.html)
- [Gao ve arkadaşları (2023): Retrieval-Augmented Generation for Large Language Models: A Survey (arXiv)](https://arxiv.org/abs/2312.10997)
