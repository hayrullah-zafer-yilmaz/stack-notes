---
title: Karşılıklı sıra birleştirme (Reciprocal Rank Fusion, RRF)
description: Farklı aramaların sonuç listelerini birleştirme sorunu ve puanları toplamanın tuzağı, RRF formülü ve Cormack, Clarke ve Büttcher'in (2009) k = 60 seçimi, neden puan değil sıra kullanıldığı, BM25 ve vektör listelerini standart kütüphaneyle birleştirme, k'nin etkisi, ağırlıklı RRF, Elasticsearch'teki ayarlar ve tuzaklar.
---

# Karşılıklı sıra birleştirme (Reciprocal Rank Fusion, RRF)

Aynı soruyu iki arama yöntemine sorduğunuzu düşünün: BM25 bir liste, vektör araması başka bir liste döndürüyor. İkisinde de iyi sonuçlar var, ama farklı sırada ve tamamen farklı ölçeklerde puanlarla. Bu iki listeyi tek bir sıralamaya nasıl çevirirsiniz? Karşılıklı sıra birleştirme (RRF), bu soruya şaşırtıcı derecede basit ve sağlam bir cevap verir: puanlara hiç bakmaz, yalnızca sıralara bakar. Bu sayfada formülü, neden çalıştığını ve standart kütüphaneyle nasıl uygulanacağını göreceksiniz.

::: info Bu konuda
- İki listeyi birleştirme sorunu ve puanları toplamanın tuzağı
- RRF formülü ve k = 60
- Neden puan değil sıra?
- Python ile BM25 ve vektör listelerini birleştirmek
- k'nin etkisi
- Ağırlıklı RRF
- Arama motorlarında RRF ve tuzaklar
:::

## Sorun: iki listeyi birleştirmek

[Hibrit arama](./hybrid-search), aynı sorguyu hem anahtar sözcük aramasından ([BM25](./bm25)) hem vektör aramasından ([Yoğun getirme](./dense-retrieval)) geçirir. Bunun nedeni iki yöntemin farklı şeylerde iyi olmasıdır: BM25 ürün kodlarını ve adları, vektör araması eş anlamlıları ve farklı ifade edilmiş soruları yakalar. Sonunda elimizde iki sıralı liste olur ve bunları tek bir listeye çevirmemiz gerekir. Birden çok sıralamayı birleştirmeye sıra birleştirme (**rank fusion**) denir.

İlk akla gelen yol, her belgenin iki puanını toplamaktır. Ama iki yöntemin puanları aynı ölçekte değildir. BM25 puanı sınırsızdır ve sorguya göre 3 de olabilir, 30 da. Kosinüs benzerliği ise en fazla 1'dir ve iyi sonuçlar genellikle dar bir aralıkta, örneğin 0,70 ile 0,85 arasında toplanır. Aşağıdaki kod iki örnek listeyi önce puanları toplayarak, sonra RRF ile birleştiriyor:

```python
from collections import defaultdict

bm25_sonuclari = [("b7", 12.4), ("b2", 9.8), ("b5", 7.1), ("b9", 6.9), ("b4", 3.2)]
vektor_sonuclari = [("b2", 0.83), ("b4", 0.81), ("b8", 0.79), ("b7", 0.74), ("b1", 0.70)]


def puan_topla(*listeler):
    toplam = defaultdict(float)
    for liste in listeler:
        for kimlik, puan in liste:
            toplam[kimlik] += puan
    return sorted(toplam.items(), key=lambda x: x[1], reverse=True)


def rrf(*listeler, k=60, agirliklar=None):
    agirliklar = agirliklar or [1.0] * len(listeler)
    toplam = defaultdict(float)
    for liste, agirlik in zip(listeler, agirliklar):
        for sira, (kimlik, _) in enumerate(liste, start=1):
            toplam[kimlik] += agirlik / (k + sira)
    return sorted(toplam.items(), key=lambda x: x[1], reverse=True)


print("Puan toplamı:")
for kimlik, p in puan_topla(bm25_sonuclari, vektor_sonuclari):
    print(f"  {kimlik} {p:.2f}")
print("RRF (k=60):")
for kimlik, p in rrf(bm25_sonuclari, vektor_sonuclari):
    print(f"  {kimlik} {p:.5f}")
```

```text
Puan toplamı:
  b7 13.14
  b2 10.63
  b5 7.10
  b9 6.90
  b4 4.01
  b8 0.79
  b1 0.70
RRF (k=60):
  b2 0.03252
  b7 0.03202
  b4 0.03151
  b5 0.01587
  b8 0.01587
  b9 0.01562
  b1 0.01538
```

Her liste `(belge kimliği, puan)` çiftlerinden oluşuyor ve en iyi sonuç başta. `puan_topla` aynı belgenin puanlarını topluyor. Sonuç aslında BM25 sıralamasının neredeyse aynısı: BM25 puanları 3 ile 12 arasında, kosinüs puanları ise 1'in altında olduğu için vektör listesinin katkısı yuvarlama hatası kadar kalıyor. Vektör aramasında 3. sıradaki b8, toplamda 6. sıraya düşüyor; vektör aramasını eklemenin hiçbir anlamı kalmamış.

`rrf` fonksiyonu ise puanları tamamen yok sayıyor; `for sira, (kimlik, _) in ...` satırındaki alt çizgi, puanı bilerek kullanmadığımızı gösterir. Her belge, her listedeki sırasına göre `1 / (k + sıra)` kadar pay alıyor ve paylar toplanıyor. Bu kez iki listede de üst sıralarda olan b2 birinci, b7 ve b4 onu izliyor. İki yöntemin de "iyi" dediği belgeler öne çıktı.

::: tip Akılda tutun
Farklı arama yöntemlerinin puanları farklı ölçeklerdedir; onları doğrudan toplamak, ölçeği büyük olan yöntemin sonucu tek başına belirlemesine yol açar.
:::

## RRF formülü

RRF, 2009'da SIGIR konferansında yayımlanan kısa bir makalede önerildi: Gordon Cormack, Charles Clarke ve Stefan Büttcher, "Reciprocal Rank Fusion outperforms Condorcet and individual Rank Learning Methods". Formül şudur:

```text
RRF_puanı(d) = Σ  1 / (k + sıra_r(d))
              r ∈ R
```

Burada R birleştirilen sıralamaların kümesi, `sıra_r(d)` d belgesinin r sıralamasındaki yeri (birinci sıra 1), k ise bir sabittir. Belge bir listede hiç yoksa o listeden pay almaz. "Karşılıklı" (**reciprocal**) sözcüğü, sıranın tersinin (1 bölü sıra) kullanılmasından gelir.

Makale k değerini şöyle anlatır: k = 60, bir ön inceleme sırasında sabitlendi ve sonraki doğrulamalarda değiştirilmedi. Yazarların ön deneyinde k, 0 ile 500 arasında denendi; ortalama doğruluk ölçüsü (MAP) k = 0'da 0,2072, k = 60'ta 0,2145 idi ve 10 ile 100 arasındaki bütün değerler birbirine çok yakındı. Yazarların ifadesiyle k = 60 en iyiye yakındı, ama seçim kritik değildi.

<VecRrfFusionDiagram />

Şekildeki b2'nin puanını elle hesaplayalım. b2 BM25 listesinde 2., vektör listesinde 1. sırada:

```text
b2 = 1 / (60 + 2) + 1 / (60 + 1) = 0,01613 + 0,01639 = 0,03252
b7 = 1 / (60 + 1) + 1 / (60 + 4) = 0,01639 + 0,01563 = 0,03202
b5 = 1 / (60 + 3)                = 0,01587
```

b7 BM25'te birinci olsa da vektör listesinde ancak 4. sırada; b2 ise iki listede de ilk ikide. Fark küçük ama yön açık: iki listede birden iyi sırada olmak, tek listede birinci olmaktan değerlidir. Yalnızca bir listede geçen b5, BM25'te 3. olmasına rağmen iki listede de görünen b4'ün gerisinde kalıyor.

Makalenin sonuçları da etkileyicidir. Yazarlar RRF'yi, TREC değerlendirmelerine gönderilmiş gerçek sistem sonuçlarını birleştirmek için kullandı. RRF, ortalama doğrulukta yaygın birleştirme yöntemlerinden Condorcet Fuse'u yedi denemenin yedisinde, CombMNZ'yi yedisinin altısında geçti ve ortalamada en iyi tekil sistemden, Condorcet'ten ve CombMNZ'den %4 ile %5 arasında daha iyiydi. LETOR 3 veri kümesinde ise öğrenmeye dayalı birçok sıralama yönteminin her birinden daha iyi bir birleşik sıralama üretti. Üstelik RRF hiçbir eğitim verisi gerektirmez.

## Neden puan değil sıra?

RRF'nin sıraları kullanmasının üç faydası vardır:

1. **Ölçek sorunu ortadan kalkar.** Sıra her yöntemde aynı anlama gelir: birinci birincidir. BM25 puanını ve kosinüs benzerliğini aynı ölçeğe getirmek için ayrıca bir normalleştirme yapmak gerekmez.
2. **Aykırı puanlar sonucu bozamaz.** Bir yöntem bir belgeye olağanüstü yüksek bir puan verse bile, o belge yalnızca "birinci sıra" payını alır.
3. **Düşük sıralar sıfırlanmaz.** Makale formülün sezgisini şöyle anlatır: üst sıralardaki belgeler daha önemlidir, ama alt sıralardakilerin önemi, örneğin üstel bir fonksiyon kullanılsaydı olacağı gibi yok olmaz. k sabiti de aykırı sistemlerin verdiği yüksek sıraların etkisini yumuşatır.

Bedeli de vardır: puanların taşıdığı bilgi kaybolur. Bir yöntem birinci sonucundan çok emin, ikincisinden hiç emin değilse, RRF bu farkı göremez. Puanlar gerçekten karşılaştırılabilirse (örneğin aynı modelin iki farklı sorgusu), puanları normalleştirip birleştirmek daha iyi sonuç verebilir; bu seçenekler [Hibrit arama](./hybrid-search) konusunda.

::: tip Akılda tutun
RRF her belgeye her listedeki sırasına göre `1 / (k + sıra)` pay verir ve payları toplar. Puanlara bakmadığı için farklı ölçekleri sorunsuz birleştirir, ama puanlardaki güven farkını da görmez.
:::

## k'nin etkisi

k, paylarının sırayla ne kadar hızlı düşeceğini belirler. Aşağıdaki kodu önceki kodun devamına ekleyin. İlk iki satır ağırlıklı RRF içindir; bir sonraki bölümde açıklanacak. Son iki satır k'nin etkisini, yapay iki listeyle gösteriyor: her listenin ilk üç sırasında yalnızca o listede geçen belgeler var, "ortak" belge ise iki listede de 4. sırada.

```python
def goster(baslik, sonuc, n=5):
    print(baslik, " ".join(f"{kimlik}:{p:.4f}" for kimlik, p in sonuc[:n]))


goster("1:1 →", rrf(bm25_sonuclari, vektor_sonuclari))
goster("1:3 →", rrf(bm25_sonuclari, vektor_sonuclari, agirliklar=[1.0, 3.0]))
print()

liste_a = [("a1", 0), ("a2", 0), ("a3", 0), ("ortak", 0)]
liste_b = [("c1", 0), ("c2", 0), ("c3", 0), ("ortak", 0)]
goster("k=1  →", rrf(liste_a, liste_b, k=1), n=3)
goster("k=60 →", rrf(liste_a, liste_b, k=60), n=3)
```

```text
1:1 → b2:0.0325 b7:0.0320 b4:0.0315 b5:0.0159 b8:0.0159
1:3 → b2:0.0653 b4:0.0638 b7:0.0633 b8:0.0476 b1:0.0462

k=1  → a1:0.5000 c1:0.5000 ortak:0.4000
k=60 → ortak:0.0312 a1:0.0164 c1:0.0164
```

Son iki satıra bakalım. k = 1 iken birinci sıranın payı `1 / 2 = 0,5`, dördüncü sıranın payı `1 / 5 = 0,2`'dir. "ortak" iki listeden `0,2 + 0,2 = 0,4` alıyor ve tek bir listede birinci olan a1 ile c1'in (0,5) gerisinde kalıyor. k = 60 iken birinci sıranın payı `1 / 61 ≈ 0,0164`, dördüncününki `1 / 64 ≈ 0,0156`; aradaki fark çok küçük. "ortak" iki listeden `0,0312` alıyor ve birinciliğe yükseliyor.

Yani küçük k, listelerin tepesindeki tek bir şampiyonu ödüllendirir; büyük k, birden çok listede görünen uzlaşmayı ödüllendirir. Aşağıdaki şekil, her sıranın birinci sıraya göre aldığı payı iki k değeri için gösteriyor.

<VecRrfCurveDiagram />

::: tip Akılda tutun
k küçüldükçe RRF listelerin tepesine, büyüdükçe listeler arasındaki uzlaşmaya önem verir. k = 60 iyi bir başlangıçtır; makaleye göre değer kritik değildir.
:::

## Ağırlıklı RRF

Bazen bir yönteme diğerinden daha çok güvenirsiniz. Örneğin kullanıcılarınız çoğunlukla doğal dille soru soruyorsa vektör aramasının sonuçlarını, çoğunlukla ürün kodu arıyorlarsa BM25'in sonuçlarını öne çıkarmak isteyebilirsiniz. Ağırlıklı RRF (**weighted RRF**), her listenin payını bir ağırlıkla çarpar:

```text
RRF_puanı(d) = Σ  w_r / (k + sıra_r(d))
              r ∈ R
```

Kodumuzdaki `agirliklar` parametresi tam olarak bunu yapıyor. Önceki çıktının ikinci satırında vektör listesine 3 kat ağırlık verildi. b4, vektör listesindeki 2. sırası sayesinde b7'nin önüne geçti; yalnızca vektör listesinde geçen b8 ve b1 de ilk beşe girdi ve BM25'te 3. olan b5 dışarıda kaldı.

Ağırlığın etkisi sınırlıdır: iki listede de üst sıralarda olan b2 her iki durumda da birinci kaldı. Ağırlıkları tahminle değil, gerçek sorgular ve ilgi etiketleriyle ölçerek seçin; ölçüler [Gömme vektörlerini değerlendirme](./embedding-evaluation) konusunda.

## Arama motorlarında RRF

RRF, uygulaması kolay olduğu için birçok arama motorunda ve vektör veritabanında hazır gelir. Örneğin Elasticsearch belgelerine göre (2026) `rrf` adlı birleştirici (**retriever**) şu ayarları sunar:

- `rank_constant`: formüldeki k. En az 1 olmalıdır, varsayılanı 60'tır.
- `rank_window_size`: her alt aramadan kaç sonucun birleştirmeye alınacağı. Varsayılanı 10'dur ve istenen sonuç sayısından küçük olamaz.
- Her alt aramaya ayrı bir `weight` (varsayılan 1,0) verilebilir; ağırlıklı RRF Elasticsearch 9.2'den bu yana genel kullanımdadır.

Diğer veritabanlarının hibrit arama seçenekleri, [Hibrit arama](./hybrid-search) ve ilgili veritabanı sayfalarında (örneğin [Elasticsearch ile vektör araması](./elasticsearch-vector-search)) anlatılıyor.

::: warning Pencere çok küçükse birleştirme anlamsızlaşır
RRF yalnızca listelerde gördüğü belgeleri birleştirir. Her alt aramadan yalnızca ilk 10 sonucu alırsanız, BM25'te 11. sırada olup vektör aramasında 2. sırada olan bir belge BM25'ten hiç pay alamaz. Çok küçük bir pencere, iki listenin pek az kesiştiği ve RRF'nin basit bir "sırayla birinden, sonra diğerinden" seçimine dönüştüğü bir durum yaratır. Pencereyi, kullanıcıya göstereceğiniz sonuç sayısından belirgin biçimde büyük tutun (örneğin 10 sonuç için 50 ya da 100) ve etkisini ölçün.
:::

::: warning Kimlikler iki listede aynı olmalı
RRF, aynı belgenin iki listedeki paylarını kimliği üzerinden toplar. BM25 bütün belgeleri, vektör araması ise belgelerin parçalarını (**chunk**) döndürüyorsa, "belge-7" ile "belge-7-parça-3" ayrı kimlikler sayılır ve hiçbir zaman birleşmez. Birleştirmeden önce iki listeyi aynı birime (belge ya da parça) indirin ve kimlikleri aynı biçimde yazın.
:::

::: warning Eşitlikler ve sabit sıra
RRF'de iki belgenin tam aynı puanı alması sıktır: şekildeki b5 ve b8, her biri tek bir listede 3. sırada olduğu için ikisi de 1/63 aldı. Eşit puanlı belgelerin sırası, kullandığınız sıralama işleminin davranışına kalır ve iki çalıştırma arasında değişebilir. Kararlı bir sonuç istiyorsanız, eşitlikte ikinci bir ölçüt (örneğin BM25 sırası ya da belge kimliği) kullanın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Sıra birleştirme | rank fusion | Birden çok sıralamayı tek bir sıralamaya çevirmek. |
| Karşılıklı sıra birleştirme | reciprocal rank fusion (RRF) | Her belgeye her listede `1 / (k + sıra)` pay verip toplamak. |
| Sıra sabiti | rank constant (k) | Payların sırayla ne kadar hızlı düşeceğini belirleyen sabit. |
| Ağırlıklı RRF | weighted RRF | Her listenin payını bir ağırlıkla çarpan RRF türü. |
| Birleştirme penceresi | rank window size | Her listeden birleştirmeye alınan sonuç sayısı. |
| Ortalama doğruluk | mean average precision (MAP) | Birçok sorguda sıralama kalitesini özetleyen ölçü. |

## Özet

::: tip Özet
- Farklı arama yöntemlerinin puanları farklı ölçeklerdedir; puanları toplamak, ölçeği büyük olan yöntemin sonucu belirlemesine yol açar.
- RRF her belgeye her listedeki sırasına göre `1 / (k + sıra)` pay verir ve payları toplar. Cormack, Clarke ve Büttcher (2009) k = 60 kullandı ve değerin kritik olmadığını bildirdi.
- RRF, makaledeki deneylerde Condorcet ve CombMNZ'yi çoğunlukla geçti ve hiçbir eğitim verisi gerektirmedi.
- Küçük k listelerin tepesini, büyük k listeler arasındaki uzlaşmayı ödüllendirir.
- Ağırlıklı RRF, güvendiğiniz listeye daha çok pay verir; ağırlıkları ölçerek seçin.
- Birleştirme penceresini yeterince büyük tutun, iki listede aynı kimlikleri kullanın ve eşitlikleri sabit bir kuralla bozun.
:::

## Kaynaklar

- [Cormack, Clarke ve Büttcher (2009): Reciprocal Rank Fusion outperforms Condorcet and individual Rank Learning Methods (PDF)](https://plg.uwaterloo.ca/~gvcormac/cormacksigir09-rrf.pdf)
- [Elastic: Reciprocal rank fusion retriever (Elasticsearch belgeleri)](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers/rrf-retriever)
