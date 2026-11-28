---
title: Cümle gömme vektörleri (Sentence Embeddings)
description: Bir cümlenin tamamını tek bir vektörle temsil etmek; ortalama, en büyük değer ve CLS havuzlaması, dolgu maskesi, ham BERT vektörlerinin neden zayıf olduğu, Sentence-BERT'in ikiz ağ yapısı ve 65 saatten 5 saniyeye inen arama, karşıtlık eğitimi ve grup içi negatifler, uzunluk sınırları ve tuzaklar.
---

# Cümle gömme vektörleri (Sentence Embeddings)

Arama, kümeleme ve benzerlik işlerinde karşılaştırmak istediğimiz şey çoğu zaman tek tek sözcükler değil, cümlelerdir: "Şifremi unuttum" ile "Hesabıma giremiyorum" aynı derde mi işaret ediyor? Bunun için her cümleyi tek bir vektöre çevirmek gerekir. Bu sayfada token vektörlerini tek bir cümle vektöründe birleştirmenin yollarını, Sentence-BERT'in bu işi nasıl hızlı ve iyi yaptığını ve bugünkü cümle gömme modellerinin nasıl eğitildiğini göreceksiniz.

::: info Bu konuda
- Cümle vektörü nedir, neden gerekir?
- Havuzlama: token vektörlerinden tek vektöre
- Ham BERT vektörleri neden yetmez?
- Sentence-BERT: ikiz ağlar ve 65 saatten 5 saniyeye
- Karşıtlık eğitimi: doğru eşi kalabalıktan ayırmak
- Uzunluk sınırı ve diğer tuzaklar
:::

## Cümle vektörü nedir?

Cümle gömme vektörü (**sentence embedding**), bir cümlenin ya da kısa bir paragrafın anlamını taşıyan tek, sabit uzunlukta bir vektördür. Anlamca yakın iki cümlenin vektörleri yakın, ilgisiz iki cümleninki uzak olmalıdır. [Gömme vektörleri](./embeddings) sayfasındaki kara kutu, çoğu zaman tam olarak budur: içine bir cümle girer, dışına örneğin 384 sayı çıkar.

Bir Transformer modeli ise cümle için tek bir vektör değil, **her token için** bir vektör üretir. On token'lık bir cümle, son katmandan on vektör olarak çıkar. [Token gömme vektörleri](./token-embeddings) konusunda bu vektörlerin bağlama duyarlı olduğunu gördünüz. Şimdi soru şu: bu on vektörü tek bir vektörde nasıl birleştiririz ve sonuç gerçekten anlamı taşır mı?

::: tip Akılda tutun
Transformer her token için bir vektör üretir. Cümle gömme vektörü, bu vektörlerin tek bir sabit uzunluklu vektörde birleştirilmesiyle elde edilir.
:::

## Havuzlama: token vektörlerinden tek vektöre

Birçok vektörü tek bir vektöre indirme işlemine havuzlama (**pooling**) denir. Üç yaygın yol vardır:

- **Ortalama havuzlama** (**mean pooling**): Bütün token vektörlerinin boyut boyut ortalaması alınır.
- **En büyük değer havuzlaması** (**max pooling**): Her boyut için, token'lar arasındaki en büyük değer alınır.
- **CLS havuzlaması**: BERT tarzı modellerde dizinin başına `[CLS]` adlı özel bir token eklenir ([BERT mimarisi](../10-large-language-models/bert-architecture)). Bu token'ın son katmandaki vektörü cümlenin temsili olarak kullanılır.

<VecPoolingDiagram />

Gerçek uygulamalarda cümleler bir grup (**batch**) halinde işlenir ve gruptaki bütün cümleler aynı uzunluğa getirilir: kısa cümlelerin sonuna anlamsız dolgu (**padding**) token'ları eklenir. Hangi konumların gerçek token, hangilerinin dolgu olduğunu bir dikkat maskesi (**attention mask**) söyler: gerçek token için 1, dolgu için 0. Havuzlama yaparken dolgu konumları atlanmalıdır.

Aşağıdaki kodda üç gerçek token ve iki dolgu token'ından oluşan bir cümle var. Vektörler üç boyutlu ve elle seçildi:

```python
token_vektorleri = [
    [0.9, 0.1, 0.0],
    [0.7, 0.3, 0.2],
    [0.8, 0.0, 0.1],
    [0.0, 0.0, 0.0],
    [0.0, 0.0, 0.0],
]
maske = [1, 1, 1, 0, 0]


def ortalama_havuzlama(vektorler, maske):
    gercek = [v for v, m in zip(vektorler, maske) if m == 1]
    return [round(sum(sutun) / len(gercek), 3) for sutun in zip(*gercek)]


def maskesiz_ortalama(vektorler):
    return [round(sum(sutun) / len(vektorler), 3) for sutun in zip(*vektorler)]


def en_buyuk_havuzlama(vektorler, maske):
    gercek = [v for v, m in zip(vektorler, maske) if m == 1]
    return [max(sutun) for sutun in zip(*gercek)]


print("ortalama (maskeli) :", ortalama_havuzlama(token_vektorleri, maske))
print("ortalama (maskesiz):", maskesiz_ortalama(token_vektorleri))
print("en büyük           :", en_buyuk_havuzlama(token_vektorleri, maske))
print("CLS (ilk token)    :", token_vektorleri[0])
```

```text
ortalama (maskeli) : [0.8, 0.133, 0.1]
ortalama (maskesiz): [0.48, 0.08, 0.06]
en büyük           : [0.9, 0.3, 0.2]
CLS (ilk token)    : [0.9, 0.1, 0.0]
```

Kodu adım adım okuyalım:

- `ortalama_havuzlama` önce maskesi 1 olan vektörleri seçer, sonra `zip(*gercek)` ile sütunlara ayırıp her sütunun ortalamasını alır. İlk boyut için (0,9 + 0,7 + 0,8) / 3 = 0,8.
- `maskesiz_ortalama` dolgu token'larını da sayar. Sıfır vektörleri ortalamayı aşağı çeker: ilk boyut 2,4 / 5 = 0,48 oldu. Aynı cümle, gruptaki en uzun cümlenin uzunluğuna göre farklı vektörler alırdı.
- `en_buyuk_havuzlama` her sütunun en büyük değerini alır.
- CLS havuzlamasında yalnızca ilk token'ın vektörü kullanılır. Bu örnekte ilk vektörü `[CLS]` token'ı gibi düşünün.

Hangisi daha iyi? Sentence-BERT makalesi (2019) üç yolu aynı eğitim düzeninde karşılaştırdı. Model anlamsal benzerlik verisiyle (STSb) eğitilip ölçüldüğünde ortalama 87,44, CLS 86,62, en büyük değer 69,92 puan aldı. NLI verisiyle eğitildiğinde üçü birbirine daha yakındı (80,78, 79,80 ve 79,07). Makale varsayılan yöntem olarak ortalamayı seçti. Bugün de birçok cümle gömme modeli ortalama havuzlama kullanır; örneğin `all-MiniLM-L6-v2` model kartı (2026) dikkat maskesiyle ağırlıklandırılmış ortalama havuzlamayı ve ardından vektörü birim uzunluğa getirmeyi (normalleştirme) gösterir. Normalleştirme [Vektör normalleştirme](./vector-normalization) konusunda anlatılır.

::: warning Dolgu token'larını havuzlamaya katmak
Kendi havuzlama kodunuzu yazıyorsanız, dikkat maskesini kullanmayı unutmak kolaydır. Sonuçta aynı cümle, tek başına işlendiğinde bir vektör, uzun cümlelerle aynı grupta işlendiğinde başka bir vektör alır. Hata mesajı çıkmaz; yalnızca arama sonuçları açıklanamaz biçimde tutarsızlaşır. Bir cümleyi tek başına ve uzun bir cümleyle aynı grupta vektöre çevirip iki sonucun aynı olduğunu test edin.
:::

::: tip Akılda tutun
Havuzlama, token vektörlerini tek bir cümle vektörüne indirir. En yaygın yöntem ortalama havuzlamadır ve dolgu token'ları dikkat maskesiyle dışarıda bırakılmalıdır.
:::

## Ham BERT vektörleri neden yetmez?

Havuzlama tek başına iyi bir cümle vektörü garanti etmez. Önemli olan, modelin **neyi öğrenmek için** eğitildiğidir. Ham BERT, cümle içindeki boşlukları doldurmak için eğitildi; "anlamca benzer cümleler yakın düşsün" diye bir hedefi hiç olmadı.

Sentence-BERT makalesi bunu ölçtü. Yedi anlamsal metin benzerliği (**semantic textual similarity**, STS) testinde, insanların verdiği benzerlik puanlarıyla vektörlerin kosinüs benzerliği arasındaki uyum ölçüldü (Spearman korelasyonu × 100: iki sıralamanın ne kadar uyduğunu ölçen bir sayı; yüksek daha iyi). Ortalama sonuçlar:

| Yöntem | Ortalama STS puanı |
| --- | --- |
| BERT `[CLS]` vektörü | 29,19 |
| BERT çıktılarının ortalaması | 54,81 |
| GloVe sözcük vektörlerinin ortalaması | 61,32 |
| SBERT-NLI-base | 74,89 |
| SBERT-NLI-large | 76,55 |

Ham BERT'in iki yolu da 2014 tarihli GloVe sözcük vektörlerinin basit ortalamasının gerisinde kaldı. `[CLS]` vektörü ise neredeyse işe yaramaz çıktı. Aynı BERT, aşağıda anlatılan eğitimden geçince (SBERT) açık ara en iyi sonucu verdi. Mimari aynı, havuzlama aynı; fark eğitim hedefindedir. GloVe [Sözcük gömme vektörleri](./word-embeddings) konusunda anlatıldı.

::: warning Hazır bir dil modelinin vektörlerini doğrudan kullanmak
Hazır bir BERT ya da LLM'in çıktı vektörlerini ortalayıp "cümle vektörü" olarak kullanmak kolay görünür, ama yukarıdaki tablo bunun ne kadar kötü sonuç verebileceğini gösteriyor. Benzerlik ve arama için, bu hedefle eğitilmiş bir cümle gömme modeli seçin.
:::

## Sentence-BERT: ikiz ağlar ve 65 saatten 5 saniyeye

Nils Reimers ve Iryna Gurevych'in 2019'da EMNLP'de yayımladığı Sentence-BERT (SBERT) makalesi iki sorunu birlikte çözdü: kalite ve hız.

**Hız sorunu.** BERT iki cümlenin benzerliğini en iyi, ikisini birlikte okuyarak ölçer: iki cümle `[SEP]` ile birleştirilir ve tek bir girdi olarak modele verilir. Bu yapıya bugün çapraz kodlayıcı (**cross-encoder**) denir ([Çapraz kodlayıcılar](./cross-encoders)). Sorun şu ki, her cümle çifti için modeli bir kez çalıştırmak gerekir. 10.000 cümle arasında en benzer çifti bulmak için bütün çiftlere bakmak gerekir:

```text
çift sayısı = n × (n - 1) / 2 = 10.000 × 9.999 / 2 = 49.995.000
```

Makaleye göre bu yaklaşık 50 milyon BERT çalıştırması, bir V100 GPU'da yaklaşık 65 saat sürüyordu.

**Çözüm: ikiz ağ.** SBERT her cümleyi **ayrı ayrı** aynı BERT'ten geçirir ve ortalama havuzlamayla birer vektör üretir. İki cümle aynı ağırlıkları paylaşan "ikiz" (**siamese**) bir ağdan geçer. Benzerlik, iki vektör arasındaki kosinüs benzerliğiyle bulunur. Böylece 10.000 cümle için yalnızca 10.000 model çalıştırması gerekir; 50 milyon karşılaştırma ise vektörler arasında yapılan ucuz bir hesaptır. Makaleye göre aynı arama yaklaşık 5 saniyeye indi. Her cümleyi ayrı kodlayan bu yapıya bugün çift kodlayıcı (**bi-encoder**) denir ([Çift kodlayıcılar](./bi-encoders)).

<VecSiameseDiagram />

**Eğitim.** Makalenin temel modelleri, doğal dil çıkarımı (**natural language inference**, NLI) veri kümeleriyle eğitildi: yaklaşık 570.000 çiftlik SNLI ve 430.000 çiftlik MultiNLI. Her çift "biri ötekini gerektirir", "çelişir" ya da "nötr" etiketlidir. Model, iki cümlenin vektörlerini (u ve v) ve aralarındaki farkın mutlak değerini (`|u - v|`) yan yana koyar ve bu üçlüden etiketi tahmin etmeyi öğrenir. Bu eğitim, anlamca ilişkili cümlelerin vektörlerini düzenli bir biçimde yerleştirmeye zorlar. Makale ayrıca, benzerlik puanı olan çiftler için iki vektörün kosinüs benzerliğini doğrudan bu puana yaklaştıran bir regresyon hedefi de kullandı.

SBERT'in ardından gelen `sentence-transformers` kütüphanesi bugün bu türden modelleri kullanmanın ve eğitmenin en yaygın yollarından biridir. Belgelerine göre (2026, sürüm 6.3) Hugging Face'te 25.000'den fazla hazır Sentence Transformers modeli bulunuyor.

::: tip Akılda tutun
Sentence-BERT her cümleyi ayrı ayrı bir vektöre çevirir ve benzerliği vektörler arasında hesaplar. 10.000 cümlede en benzer çifti bulmak 65 saatten 5 saniyeye indi; bugünkü cümle gömme modellerinin çoğu bu fikrin devamıdır.
:::

## Karşıtlık eğitimi: doğru eşi kalabalıktan ayırmak

Bugünkü cümle gömme modellerinin çoğu, NLI etiketleri yerine çok daha büyük ve etiketsiz eşleşmiş çiftlerle eğitilir: bir soru ve cevabı, bir başlık ve metni, aynı anlamı farklı sözcüklerle söyleyen iki cümle. Örneğin `all-MiniLM-L6-v2` model kartına göre 1 milyardan fazla (1.170.060.424) cümle çiftiyle eğitildi.

Bu eğitimin fikri, karşıtlık öğrenmesidir (**contrastive learning**): model, bir cümlenin gerçek eşini, başka cümleler arasından seçebilmelidir. Pratikte bunun için ayrı "yanlış eşler" toplamaya gerek yoktur. Bir eğitim grubunda (örneğin 1.024 çift) her sorunun doğru eşi kendi çiftidir; gruptaki diğer bütün eşler onun için yanlış eşlerdir. Bunlara grup içi negatifler (**in-batch negatives**) denir. `sentence-transformers` belgeleri bu kaybı `MultipleNegativesRankingLoss` adıyla sunar ve aynı fikrin InfoNCE ya da SimCSE kaybı olarak da bilindiğini belirtir.

<VecContrastiveBatchDiagram />

Hesap şöyle yürür. Her sorgu için gruptaki bütün eşlerle kosinüs benzerliği hesaplanır ve bir ölçekle çarpılır (belgelere göre varsayılan ölçek 20'dir). Sonra bu puanlar softmax ile olasılığa çevrilir: her puanın `e` üssü alınır ve toplama bölünür. Softmax [Softmax](../10-large-language-models/softmax) konusunda anlatıldı. Kayıp, doğru eşin olasılığının eksi logaritmasıdır: doğru eşe olasılık 1'e yaklaştıkça kayıp 0'a iner, olasılık düştükçe kayıp büyür.

```python
import math


def kosinus(a, b):
    nokta = sum(x * y for x, y in zip(a, b))
    return nokta / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


def karsitlik_kaybi(sorgular, eslesler, olcek=20.0):
    olasiliklar = []
    for i, s in enumerate(sorgular):
        puanlar = [olcek * kosinus(s, e) for e in eslesler]
        payda = sum(math.exp(p) for p in puanlar)
        olasiliklar.append(math.exp(puanlar[i]) / payda)
    kayip = sum(-math.log(p) for p in olasiliklar) / len(olasiliklar)
    return round(kayip, 4), [round(p, 3) for p in olasiliklar]


sorgular = [[0.9, 0.1, 0.1], [0.1, 0.9, 0.1], [0.1, 0.1, 0.9]]
iyi_eslesler = [[0.8, 0.2, 0.0], [0.2, 0.8, 0.1], [0.0, 0.2, 0.9]]
kotu_eslesler = [[0.5, 0.5, 0.4], [0.4, 0.5, 0.5], [0.5, 0.4, 0.5]]

print("iyi model :", karsitlik_kaybi(sorgular, iyi_eslesler))
print("kötü model:", karsitlik_kaybi(sorgular, kotu_eslesler))
print("ölçek 1   :", karsitlik_kaybi(sorgular, iyi_eslesler, olcek=1.0))
```

```text
iyi model : (0.0, [1.0, 1.0, 1.0])
kötü model: (0.7491, [0.473, 0.473, 0.473])
ölçek 1   : (0.6759, [0.51, 0.491, 0.525])
```

Grupta üç çift var. `sorgular[i]` ile `eslesler[i]` doğru eştir; her sorgu için diğer iki eş grup içi negatiftir.

- `karsitlik_kaybi`, her sorgu için üç eşle benzerlik puanlarını hesaplar. `payda` bütün puanların `e` üslerinin toplamıdır; doğru eşin üssü bu toplama bölününce, doğru eşin softmax olasılığı çıkar. Kayıp, bu olasılıkların eksi logaritmalarının ortalamasıdır.
- **İyi model**: her sorgunun vektörü kendi eşine çok yakın, diğerlerine uzak. Doğru eşin olasılığı 1,0'a yuvarlanıyor ve kayıp neredeyse sıfır (yaklaşık 0,0000027; dört basamakta 0,0).
- **Kötü model**: eşlerin vektörleri birbirine çok benziyor ve hiçbiri kendi sorgusuna belirgin biçimde yakın değil. Doğru eşin olasılığı yalnızca 0,473; kayıp 0,7491. Eğitim, bu kaybı azaltmak için vektörleri doğru eşlere yaklaştırıp yanlış eşlerden uzaklaştırır.
- **Ölçek 1**: aynı iyi vektörler, ölçek olmadan neredeyse ayırt edilemiyor (olasılıklar 0,5 civarı). Kosinüs benzerliği -1 ile 1 arasında sıkışık olduğu için, ölçek bu küçük farkları büyütür ve modelin doğru eşi belirgin biçimde seçmesini sağlar.

Grup büyüdükçe her sorgu daha çok yanlış eşle yarışır ve görev zorlaşır; bu genellikle daha iyi vektörler verir. `all-MiniLM-L6-v2`'nin eğitiminde grup boyutu 1.024'tü. Gömme modellerinin eğitimi [Gömme modelleri](./embedding-models) konusunda daha ayrıntılı anlatılır.

::: tip Akılda tutun
Karşıtlık eğitiminde model, her cümlenin gerçek eşini gruptaki diğer cümlelerden ayırt etmeyi öğrenir. Doğru eşler yaklaşır, yanlış eşler uzaklaşır; anlamca yakın cümleler yakın vektörler alır.
:::

## Uzunluk sınırı ve diğer tuzaklar

::: warning Uzun metinler sessizce kesilir
Her cümle gömme modelinin okuyabildiği bir en fazla token sayısı vardır. `all-MiniLM-L6-v2` model kartına göre 256 alt sözcük parçasından uzun girdiler varsayılan olarak kesilir; eğitimde ise diziler 128 token'la sınırlanmıştı. Kesilen kısım vektöre hiç girmez ve hata mesajı da çıkmaz. Türkçe metinler İngilizceye göre daha çok token'a bölündüğü için bu sınıra daha çabuk ulaşır. Uzun metinleri parçalara bölmeniz gerekir; bu konu [Belge gömme vektörleri](./document-embeddings) sayfasındadır.
:::

::: warning Modelin dilini ve alanını kontrol etmek
Ağırlıklı olarak İngilizce verilerle eğitilmiş bir cümle gömme modeli Türkçe cümlelerde çok daha kötü çalışabilir. Model kartında eğitim verisinin dillerine bakın; Türkçe için çok dilli bir model seçin ve kendi verinizden hazırlanmış örneklerle ölçün. Modeller arasında seçim [Gömme modelleri](./embedding-models), ölçme yolları [Gömme değerlendirme](./embedding-evaluation) konularında anlatılır.
:::

::: warning Benzerlik, doğruluk değildir
"Sipariş iptal edildi" ile "Sipariş iptal edilmedi" cümleleri birçok cümle gömme modelinde birbirine yakın düşebilir: konu aynıdır, yalnızca bir ek farklıdır. Çift kodlayıcılar hızlıdır ama ince ayrımları kaçırabilir. Sonuçların doğruluğu kritikse, ilk adayları her çifti birlikte okuyan bir çapraz kodlayıcıyla yeniden sıralayın ([Yeniden sıralama](./reranking)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Cümle gömme vektörü | Sentence embedding | Bir cümlenin anlamını taşıyan tek, sabit uzunluklu vektör. |
| Havuzlama | Pooling | Birçok token vektörünü tek bir vektöre indirme işlemi. |
| Ortalama havuzlama | Mean pooling | Token vektörlerinin boyut boyut ortalamasını almak. |
| Dolgu | Padding | Kısa dizileri gruptaki en uzun diziye eşitlemek için eklenen anlamsız token'lar. |
| Dikkat maskesi | Attention mask | Hangi konumların gerçek token, hangilerinin dolgu olduğunu söyleyen 1/0 listesi. |
| Anlamsal metin benzerliği | Semantic textual similarity (STS) | İki metnin anlamca ne kadar benzediğini ölçen görev. |
| İkiz ağ | Siamese network | İki girdiyi aynı ağırlıklarla ayrı ayrı işleyen ağ yapısı. |
| Çift kodlayıcı | Bi-encoder | Sorguyu ve belgeyi ayrı ayrı vektöre çeviren model. |
| Çapraz kodlayıcı | Cross-encoder | İki metni birlikte okuyup doğrudan benzerlik puanı veren model. |
| Karşıtlık öğrenmesi | Contrastive learning | Doğru eşleri yaklaştırıp yanlış eşleri uzaklaştırarak öğrenme. |
| Grup içi negatifler | In-batch negatives | Aynı eğitim grubundaki diğer örneklerin yanlış eş olarak kullanılması. |

## Özet

::: tip Özet
- Cümle gömme vektörü, bir cümlenin anlamını tek bir sabit uzunluklu vektörde taşır. Transformer'ın token vektörleri havuzlamayla birleştirilir.
- Ortalama havuzlama en yaygın yoldur; dolgu token'ları dikkat maskesiyle dışarıda bırakılmalıdır. SBERT makalesinde ortalama (87,44), CLS'yi (86,62) ve en büyük değeri (69,92) geçti.
- Ham BERT'in vektörleri benzerlik için zayıftır: STS testlerinde `[CLS]` 29,19, çıktı ortalaması 54,81 puan aldı ve GloVe ortalamasının (61,32) gerisinde kaldı.
- Sentence-BERT (2019) her cümleyi ayrı ayrı kodlayan ikiz bir ağ kullanır; 10.000 cümlede en benzer çifti bulmak 65 saatten yaklaşık 5 saniyeye indi.
- Bugünkü modeller çoğunlukla karşıtlık eğitimiyle, grup içi negatiflerle ve çok büyük çift kümeleriyle eğitilir.
- Modellerin uzunluk sınırı vardır; uzun metinler sessizce kesilir ve parçalara bölünmelidir.
:::

## Kaynaklar

- [Reimers ve Gurevych (2019): Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks (arXiv)](https://arxiv.org/abs/1908.10084)
- [Hugging Face: sentence-transformers/all-MiniLM-L6-v2 model kartı](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2)
- [Sentence Transformers belgeleri](https://sbert.net/)
- [Sentence Transformers belgeleri: Losses (MultipleNegativesRankingLoss)](https://sbert.net/docs/package_reference/sentence_transformer/losses.html)
