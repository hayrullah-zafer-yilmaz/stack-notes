---
title: Alana uyarlanmış ön eğitim (Domain-Adaptive Pretraining)
description: Alan kavramı, alana uyarlanmış ön eğitimin (DAPT) fikri ve eğitim hattındaki yeri, Gururangan ve arkadaşlarının 2020 tarihli çalışmasının düzeni ve sonuçları, ilgisiz alanla yapılan eğitimin zararı, Python ile alanlar arası kelime örtüşmesi, BioBERT ve Code Llama örnekleri, uygulama adımları ve riskler.
---

# Alana uyarlanmış ön eğitim (Domain-Adaptive Pretraining)

Genel metinlerle eğitilmiş bir model, bir hekimin yazdığı "Hastada ateş ve öksürük var, antibiyotik başlandı" notunu okuyabilir ama bu dili bir hekim kadar rahat konuşamaz. Alana uyarlanmış ön eğitim, modeli bir alanın, örneğin tıbbın, hukukun ya da kodun, etiketsiz metinleriyle bir süre daha eğiterek o alanın diline alıştırır. Bu sayfada yöntemin nasıl işlediğini, ne kadar kazandırdığını ve yanlış alan seçilirse neler olduğunu yayımlanmış sonuçlar üzerinden göreceksiniz.

::: info Bu konuda
- "Alan" ne demek ve neden önemli?
- DAPT'nin tanımı ve eğitim hattındaki yeri
- Gururangan ve arkadaşlarının (2020) çalışması: düzen, veri ve sonuçlar
- İlgisiz alanla eğitim neden zarar verir?
- Python ile alanlar arası kelime örtüşmesini ölçmek
- BioBERT ve Code Llama: başka iki DAPT örneği
- DAPT uygularken izlenecek adımlar, sık yapılan hatalar ve riskler
:::

## "Alan" ne demek?

Makine öğrenmesinde **alan** (**domain**), belirli bir kaynaktan gelen ve kendine özgü özellikleri olan metinlerin bütünüdür. Tıp makaleleri bir alandır, mahkeme kararları başka bir alan, ürün yorumları bir başkası. Bir alanı ötekilerden ayıran üç şey vardır:

- **Kelimeler**: Tıp metinlerinde "antibiyotik", "hipertansiyon", "dozaj" sık geçer. Ürün yorumlarında "kargo", "paketleme", "fiyatına göre".
- **Üslup**: Bir mahkeme kararı uzun, edilgen ve kalıp ifadelerle dolu cümleler kurar. Bir ürün yorumu kısa, öznel ve günlük dille yazılır.
- **Konu ve bilgi**: Her alanın kendi kavramları, kısaltmaları ve "herkesin bildiği" varsayılan bilgileri vardır.

Bir LLM'in ön eğitim verisi web, kitap ve kod gibi geniş kaynaklardan gelir. Bu veri birçok alanı az az içerir, ama hiçbirini derinlemesine içermez. Biyomedikal makaleler, genel ön eğitim verisinin yalnızca küçük bir köşesidir. Hedef görevin verisi ise o köşenin içinde daha da dar bir bölgedir:

<LlmDaptDomainTaskNestingDiagram />

Modelin alanınızda ne kadar iyi olacağı, büyük ölçüde ön eğitimde o alandan ne kadar metin gördüğüne bağlıdır. Bu şekildeki iki elipsin ne kadar örtüştüğü sorusudur.

::: tip Akılda tutun
Alan, kelimeleri, üslubu ve konusu ortak olan metinlerin bütünüdür. Genel bir model birçok alanı az bilir; tek bir alanı derin bilmesi için o alanın metnini daha çok görmesi gerekir.
:::

## DAPT: alanın metniyle ön eğitime devam etmek

**Alana uyarlanmış ön eğitim** (**domain-adaptive pretraining**, kısaca **DAPT**), hazır bir modelin ön eğitimine hedef alanın büyük, etiketsiz metin derlemiyle devam etmektir. Bu, [sürdürülen ön eğitimin](./continued-pretraining) bir alana odaklanmış halidir. Eğitimin görevi değişmez: model yine metindeki sonraki parçayı (ya da kullanılan modele göre gizlenmiş parçaları) tahmin eder. Değişen yalnızca verinin kaynağıdır.

Eğitim hattında DAPT, ön eğitimle talimat ayarı arasındaki isteğe bağlı ara aşamadır:

<LlmPretrainToSftPipelineDiagram />

Mekanizmayı kısaca hatırlayalım. Model her tahmininden sonra bir **kayıp** (**loss**) değeri hesaplar: doğru cevaba ne kadar düşük olasılık verdiyse kayıp o kadar büyüktür. Sonra **gradyan** (**gradient**) yardımıyla milyonlarca ya da milyarlarca parametresini kaybı azaltacak yöne biraz kaydırır. DAPT'de bu adımlar alan metni üzerinde atıldığı için model, alanın kelimelerine ve kalıplarına daha yüksek olasılık vermeyi öğrenir. Mekanizmanın ayrıntılı anlatımı [Ön eğitim](./pretraining) konusundadır.

## Gururangan ve arkadaşlarının çalışması (2020)

DAPT ve TAPT adlarını yaygınlaştıran çalışma, Suchin Gururangan ve arkadaşlarının ACL 2020'de yayımladığı "Don't Stop Pretraining" (Ön eğitimi bırakmayın) makalesidir. Makalenin sorusu basittir: geniş veriyle eğitilmiş bir model zaten çok güçlüyse, onu hedef alana ayrıca uyarlamak hala işe yarar mı?

### Deney düzeni

Çalışmanın başlangıç modeli **RoBERTa**'dır. RoBERTa, 2019'da yayımlanan ve BERT ailesinden gelen bir kodlayıcı modeldir; metni üretmek yerine anlamak ve sınıflandırmak için kullanılır. BERT ailesinin yapısı [BERT mimarisi](./bert-architecture) konusunda anlatılır. Makaleye göre RoBERTa'nın kendi ön eğitim verisi 160 GB metindi.

Yazarlar dört alan seçti ve her biri için büyük bir etiketsiz derlem topladı:

| Alan | Kaynak | Token sayısı | Boyut |
| --- | --- | --- | --- |
| Biyomedikal | S2ORC'den 2.68 milyon tam metin makale | 7.55 milyar | 47 GB |
| Bilgisayar bilimi | S2ORC'den 2.22 milyon tam metin makale | 8.10 milyar | 48 GB |
| Haber | RealNews'ten 11.90 milyon haber | 6.66 milyar | 39 GB |
| Ürün yorumları | 24.75 milyon Amazon yorumu | 2.11 milyar | 11 GB |

RoBERTa her alanın derlemiyle ayrı ayrı 12.500 adım eğitildi; bu, her derlemin üzerinden yaklaşık bir kez geçmek demektir. Her adımda 2.048 metin parçası birlikte işlendi. Eğitim tek bir Google Cloud TPU v3-8 üzerinde yapıldı. **TPU**, Google'ın yapay sinir ağı hesapları için tasarladığı bir işlemci türüdür.

Uyarlanmış her model sonra o alandaki iki sınıflandırma göreviyle sınandı. Toplam sekiz görev vardı. Örneğin biyomedikal alanda ChemProt (makalelerde kimyasal ile protein arasındaki ilişkinin türünü bulma), bilgisayar biliminde ACL-ARC (bir makalenin başka bir makaleye hangi amaçla atıf yaptığını bulma), haberde HyperPartisan (bir haberin aşırı taraflı olup olmadığını bulma), yorumlarda IMDB (bir film yorumunun olumlu mu olumsuz mu olduğunu bulma).

### Sonuçlar

Başarı **F1 puanı** ile ölçüldü. F1, bir sınıflandırıcının hem kaçırdığı hem de yanlış yakaladığı örnekleri hesaba katan, 0 ile 100 arasında bir puandır; yüksek olması iyidir. Makalenin tablosundan dört görev:

| Görev | Alan | Hazır RoBERTa | DAPT | İlgisiz alanla DAPT |
| --- | --- | --- | --- | --- |
| ChemProt | Biyomedikal | 81.9 | 84.2 | 79.4 |
| ACL-ARC | Bilgisayar bilimi | 63.0 | 75.4 | 66.4 |
| HyperPartisan | Haber | 86.6 | 88.2 | 76.4 |
| IMDB | Yorumlar | 95.0 | 95.4 | 94.1 |

Aynı sonuçları hazır modele göre fark olarak çizelim:

<LlmDaptGainsDiagram />

Üç gözlem çıkıyor:

1. **Kendi alanında DAPT hiçbir görevde zarar vermedi.** Sekiz görevin hepsinde DAPT, hazır RoBERTa ile aynı ya da daha iyi sonuç verdi (makalede haber alanındaki AGNews görevinde fark sıfırdı).
2. **Kazanç, alan genel veriden ne kadar uzaksa o kadar büyük.** En büyük sıçrama bilgisayar bilimindeki ACL-ARC'de: 63.0'dan 75.4'e, 12.4 puan. Yorumlar alanındaki IMDB'de ise kazanç yalnızca 0.4 puan. Bunun sebebini bir sonraki bölümde göreceksiniz.
3. **Yanlış alan zarar verir.** Son sütun, her görevin modeli bilerek ilgisiz bir alanla eğitildiğinde ne olduğunu gösterir (makalede ¬DAPT, "DAPT değil" diye geçer). Örneğin haber görevi için bilgisayar bilimi makaleleriyle eğitilen model HyperPartisan'da 86.6'dan 76.4'e düştü. Yani kazancın kaynağı "daha fazla eğitim" değil, "doğru alanda daha fazla eğitim"dir.

::: tip Akılda tutun
DAPT'nin kazancı alanın ne kadar uzak olduğuna bağlıdır. Genel veriye benzeyen bir alanda kazanç küçüktür, çok farklı bir alanda büyüktür. Yanlış alanın metniyle eğitmek ise modeli kötüleştirebilir.
:::

## Alanlar ne kadar farklı? Kelime örtüşmesi

Gururangan ve arkadaşları alanların birbirine ne kadar benzediğini ölçmek için basit bir yöntem kullandı: her alandaki en sık kelimelerin listesini çıkarıp listelerin ne kadarının ortak olduğuna baktılar. Makaleye göre yorumlar ve haber alanlarındaki en sık kelimelerin %40'ı ortaktı. RoBERTa'nın ön eğitim verisi haber ve yorumlarla çok örtüşüyordu, bilgisayar bilimi ve biyomedikal ise hem ondan hem birbirinden çok daha farklıydı. DAPT'nin en çok bu iki alanda kazandırması bununla uyumludur.

Aynı ölçüyü küçük Türkçe metinlerle deneyelim. Dört minik "derlem" yazıp her birindeki en sık 8 kelimeyi buluyor, sonra genel metnin listesiyle karşılaştırıyoruz:

```python
from collections import Counter

derlemler = {
    "genel": "bugün hava çok güzel . yarın maç var ve hava yine güzel olacak . "
             "bu akşam film izledik , film çok güzel bir filmdi .",
    "yorum": "ürün çok güzel , kargo hızlı geldi . bu ürün fiyatına göre güzel "
             "ama kargo biraz geç geldi . film gibi bir paketleme .",
    "tıp": "hastada yüksek ateş ve öksürük var . hastaya antibiyotik başlandı . "
           "ateş düşmezse hasta yeniden değerlendirilecek .",
    "hukuk": "davacı , davalının sözleşmeyi ihlal ettiğini iddia etti . "
             "mahkeme sözleşmenin geçersiz olduğuna karar verdi .",
}

def en_sik(metin, n=8):
    kelimeler = [k for k in metin.split() if k.isalpha()]   # noktalamayı at
    return {k for k, _ in Counter(kelimeler).most_common(n)}

sozlukler = {ad: en_sik(metin) for ad, metin in derlemler.items()}

for ad in ["yorum", "tıp", "hukuk"]:
    ortak = sozlukler["genel"] & sozlukler[ad]               # kesişim
    oran = len(ortak) / len(sozlukler["genel"])
    print(f"genel ∩ {ad:5}: %{oran * 100:.0f}  {sorted(ortak)}")
```

```text
genel ∩ yorum: %25  ['güzel', 'çok']
genel ∩ tıp  : %12  ['var']
genel ∩ hukuk: %0  []
```

`Counter(kelimeler).most_common(n)` metindeki en sık `n` kelimeyi sayılarıyla verir. Biz yalnızca kelimeleri bir kümeye (`set`) koyuyoruz. `isalpha()` yalnızca harflerden oluşan parçaları tutar, böylece nokta ve virgül sayılmaz. İki kümenin `&` ile kesişimi ortak kelimeleri verir; oran, ortak kelime sayısının genel listedeki kelime sayısına bölümüdür.

Bu oyuncak derlemlerde yorumlar genel metinle en çok örtüşüyor (%25: "güzel", "çok"). Tıp metniyle tek ortak kelime "var". Hukuk metniyle hiç ortak kelime yok. Gerçek ölçümler yüz binlerce kelimeyle yapılır ama mantık aynıdır: genel modelin alışık olduğu kelimelerden ne kadar uzaklaşıyorsanız, modelin o alanda "yabancı" kalma ihtimali ve DAPT'den beklenecek kazanç o kadar artar. Sayılar örnek metinlere bağlıdır ve yalnızca fikri göstermek içindir.

::: tip Akılda tutun
DAPT'ye karar vermeden önce alanınızın genel metinden ne kadar uzak olduğunu ölçün. Kelime örtüşmesi düşükse DAPT büyük ihtimalle işe yarar; yüksekse kazanç küçük kalabilir.
:::

## Başka iki örnek: BioBERT ve Code Llama

DAPT fikri bu makaleden önce de, sonra da kullanıldı.

**BioBERT (2019)**: Lee ve arkadaşları, genel metinle eğitilmiş BERT modelini büyük biyomedikal derlemlerle ek ön eğitimden geçirdi. Makaleye göre BioBERT biyomedikal metin madenciliği görevlerinde hem BERT'i hem de o güne kadarki en iyi modelleri geçti. Özette, önceki en iyi sonuçlara göre varlık adı tanımada F1 için %0.62, ilişki çıkarmada F1 için %2.80, soru cevaplamada ise MRR adlı sıralama ölçüsü için %12.24 iyileşme bildirilir.

**Code Llama (2023)**: LLM çağında DAPT çoğu zaman bu adla anılmaz ama aynı şeydir. Meta, genel amaçlı Llama 2'yi %85'i kod olan 500 milyar token'lık bir derlemle eğitmeye devam ederek Code Llama'yı elde etti. Burada "alan" programlama dilleridir. Ayrıntılar [Sürdürülen ön eğitim](./continued-pretraining) konusunda.

İki örnek arasındaki ölçek farkına dikkat edin. Gururangan ve arkadaşlarının alan derlemleri 2 ile 8 milyar token arasındaydı. Code Llama'nınki 500 milyar token. LLM'ler büyüdükçe, onları bir alana anlamlı ölçüde kaydırmak için gereken veri de büyür.

## DAPT uygularken izlenecek adımlar

Kendi alanınız için DAPT yapmayı düşünüyorsanız sıra genellikle şöyledir:

1. **Alanı ölçün.** Hazır modelin alanınızdaki metinlerde ne kadar zorlandığına bakın. Bir yol, modelin alan metnindeki ortalama kaybını genel metindeki kaybıyla karşılaştırmaktır. Fark büyükse DAPT'nin kazandırma ihtimali yüksektir.
2. **Derlemi toplayın ve temizleyin.** Alanın etiketsiz metnini toplayın. Bozuk, tekrar eden ve alakasız belgeleri ayıklayın. Bu adımlar [Veri kümesi filtreleme](./dataset-filtering) ve [Yinelenen verinin ayıklanması](./data-deduplication) konularında anlatılır.
3. **Genel veriyle karıştırın.** Alan metninin içine bir miktar genel metin ekleyin. Bu, modelin genel yeteneklerini unutmasını azaltır. Sebebi ve oyuncak bir gösterimi [Sürdürülen ön eğitim](./continued-pretraining) konusundadır.
4. **Eğitin ve iki tarafı birden ölçün.** Hem alan görevlerinde hem genel testlerde başarıyı eğitimden önce ve sonra ölçün.
5. **Sonraki aşamalara geçin.** DAPT'den çıkan model hala bir taban modeldir. Görev verisiyle [göreve uyarlanmış ön eğitim](./task-adaptive-pretraining), ardından [talimat ayarı](./instruction-tuning) ya da [denetimli ince ayar](./supervised-fine-tuning) gelir.

::: warning "Alan" tek parça değildir
"Tıp" bir alan gibi görünür ama radyoloji raporları, ilaç prospektüsleri ve hasta forumları çok farklı dillerle yazılır. DAPT derleminiz hedef görevinizdeki metinlere benzemiyorsa, "doğru alan" seçtiğinizi sansanız bile ¬DAPT sonuçlarındaki gibi bir düşüş görebilirsiniz. Derlemi seçerken görev metinlerinizden birkaçını yanınıza alın ve "Bu derlem bunlara benziyor mu?" diye sorun.
:::

::: warning DAPT pahalıdır
DAPT, büyük bir derlem ve uzun bir eğitim ister. Gururangan ve arkadaşlarının en küçük alan derlemi bile 11 GB'tı. Bir LLM'i anlamlı ölçüde kaydırmak için gereken veri ve hesap çok daha büyüktür. Elinizde yalnızca görevinize ait küçük bir etiketsiz veri varsa önce [göreve uyarlanmış ön eğitimi](./task-adaptive-pretraining) deneyin; aynı makale, onun çok daha ucuz olduğunu ve DAPT ile birleştirildiğinde en iyi sonucu verdiğini gösterir.
:::

::: danger Alan verisi çoğu zaman hassastır
Tıp, hukuk ve finans gibi DAPT'den en çok kazanan alanlar, aynı zamanda en hassas verilerin bulunduğu alanlardır. Hasta kayıtları ya da müvekkil yazışmalarıyla eğitilen bir model bu metinlerin parçalarını ezberleyip başka bir kullanıcıya gösterebilir. Eğitimden önce kişisel bilgileri ayıklayın, verinin bu amaçla kullanılmasına yasal izniniz olduğundan emin olun ve modelin kime açılacağını buna göre belirleyin. Genel çerçeve [Yapay zeka etiği](../03-fundamentals/ethics) konusundadır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Alan | Domain | Kelimeleri, üslubu ve konusu ortak olan metinlerin bütünü (tıp, hukuk, kod). |
| Alana uyarlanmış ön eğitim | Domain-adaptive pretraining (DAPT) | Hazır bir modelin ön eğitimine bir alanın etiketsiz metniyle devam etmek. |
| İlgisiz alanla DAPT | ¬DAPT | Karşılaştırma için modeli bilerek ilgisiz bir alanın metniyle eğitmek. |
| Derlem | Corpus | Eğitim için toplanmış metinlerin bütünü. |
| Kelime örtüşmesi | Vocabulary overlap | İki derlemin en sık kelime listelerinin ne kadarının ortak olduğu. |
| F1 puanı | F1 score | Kaçırılan ve yanlış yakalanan örnekleri birlikte hesaba katan başarı puanı. |
| Kodlayıcı model | Encoder model | Metni üretmek yerine anlamak ve sınıflandırmak için kullanılan model türü (BERT, RoBERTa). |
| TPU | Tensor Processing Unit | Google'ın sinir ağı hesapları için tasarladığı işlemci. |

## Özet

::: tip Özet
- Alan, kelimeleri, üslubu ve konusu ortak olan metinlerin bütünüdür. Genel ön eğitim verisi birçok alanı az içerir.
- DAPT, hazır bir modelin ön eğitimine hedef alanın etiketsiz metniyle devam etmektir. Sürdürülen ön eğitimin alana odaklanmış halidir ve eğitim hattında talimat ayarından önce gelir.
- Gururangan ve arkadaşlarının (2020) dört alan ve sekiz görevli deneyinde DAPT hiçbir görevde zarar vermedi. En büyük kazanç genel veriden en uzak alanlarda görüldü (ACL-ARC'de 12.4 puan).
- İlgisiz bir alanın metniyle eğitmek çoğu görevde sonucu kötüleştirdi. Kazancın kaynağı daha fazla eğitim değil, doğru alanda eğitimdir.
- Alanın genel metinden ne kadar uzak olduğu, kelime örtüşmesi ya da kayıp farkı gibi basit ölçülerle tahmin edilebilir.
- BioBERT ve Code Llama da DAPT örnekleridir. Uygularken derlemi temizleyin, genel veriyle karıştırın, iki tarafı birden ölçün ve hassas verileri koruyun.
:::

## Kaynaklar

- [Gururangan ve ark. (2020): Don't Stop Pretraining: Adapt Language Models to Domains and Tasks](https://arxiv.org/abs/2004.10964)
- [Gururangan ve ark. (2020), HTML sürümü: deney düzeni ve sonuç tabloları](https://ar5iv.labs.arxiv.org/html/2004.10964)
- [Lee ve ark. (2019): BioBERT: a pre-trained biomedical language representation model for biomedical text mining](https://arxiv.org/abs/1901.08746)
- [Rozière ve ark. (2023): Code Llama: Open Foundation Models for Code](https://arxiv.org/abs/2308.12950)
