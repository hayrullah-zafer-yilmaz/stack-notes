---
title: Çapraz kodlayıcılar (Cross-Encoders)
description: Çapraz kodlayıcının yapısı (sorgu ve belgenin tek girdide birlikte okunması, puan başı), neden çift kodlayıcıdan daha doğru olduğu, Python'da yön ayrımını gösteren oyuncak bir karşılaştırma, neden yavaş olduğu ve maliyeti, çift kodlayıcıyla iki aşamalı kullanım, Sentence Transformers CrossEncoder örneği, puanları yorumlamak ve tuzaklar.
---

# Çapraz kodlayıcılar (Cross-Encoders)

"İstanbul'dan Ankara'ya otobüs" diye arayan biri için "Ankara'dan İstanbul'a otobüs seferleri" belgesi neredeyse doğru, ama aslında yanlış bir cevaptır. İki metin aynı sözcükleri içerir; fark, yönü belirten eklerdedir. Bu tür ince farkları yakalamanın en güvenilir yolu, sorguyu ve belgeyi yan yana koyup birlikte okumaktır. Çapraz kodlayıcılar tam olarak bunu yapar. Bu sayfada nasıl çalıştıklarını, neden çift kodlayıcılardan daha doğru ama çok daha yavaş olduklarını ve bu yüzden genellikle nerede kullanıldıklarını göreceksiniz.

::: info Bu konuda
- Çapraz kodlayıcı nedir?
- Neden daha doğru? Oyuncak bir karşılaştırma
- Neden yavaş?
- Çift kodlayıcıyla birlikte: iki aşamalı arama
- Sentence Transformers ile kullanım
- Puanları yorumlamak
- Tuzaklar
:::

## Çapraz kodlayıcı nedir?

Çapraz kodlayıcı (**cross-encoder**), iki metni tek bir girdi dizisi olarak alan ve aralarındaki ilgiyi tek bir sayıyla veren bir modeldir. BERT tarzı bir kodlayıcıda girdi şöyle kurulur:

```text
[CLS] İstanbul'dan Ankara'ya otobüs [SEP] Ankara'dan İstanbul'a otobüs seferleri [SEP]
```

`[CLS]` dizinin başına konan özel bir token'dır; `[SEP]` iki metni birbirinden ayırır. Bu girdi biçimi BERT'in ön eğitiminden gelir ve [BERT mimarisi](../10-large-language-models/bert-architecture) konusunda anlatıldı. Model bu diziyi baştan sona okur. Dikkat katmanlarında her token, dizideki bütün token'lara bakabilir: sorgudaki "İstanbul'dan", belgedeki "İstanbul'a" ile doğrudan karşılaştırılır. Dikkat mekanizması [Dikkat başlıkları](../10-large-language-models/attention-heads) konusunda.

Son katmanda `[CLS]` konumunun vektörü küçük bir puan başından (**scoring head**), genellikle tek bir doğrusal katmandan geçer ve tek bir sayı çıkar: bu çiftin ilgi puanı. Model, ilgili ve ilgisiz (sorgu, belge) çiftleriyle bu puanı doğru verecek şekilde eğitilir. Bu yapıyı arama için yaygınlaştıran çalışmalardan biri, Nogueira ve Cho'nun 2019'da MS MARCO pasaj sıralamasında birinci olan BERT yeniden sıralayıcısıdır ([Yeniden sıralama](./reranking)).

<VecCrossEncoderJointDiagram />

Çift kodlayıcıyla farkı tek cümleyle şöyle özetleyebiliriz: çift kodlayıcı iki metni **ayrı** okur ve iki vektör üretir; çapraz kodlayıcı iki metni **birlikte** okur ve vektör değil, tek bir puan üretir. Sentence-Transformers belgeleri de bunu vurgular: çapraz kodlayıcı bir cümle vektörü üretmez. Bu yüzden çapraz kodlayıcının çıktısı bir vektör veritabanına yazılamaz ve önceden hesaplanamaz. Çift kodlayıcılar [Çift kodlayıcılar](./bi-encoders) konusunda.

::: tip Akılda tutun
Çapraz kodlayıcı sorguyu ve belgeyi tek bir girdide birlikte okur ve tek bir ilgi puanı üretir. Belge tek başına hiç kodlanmadığı için hiçbir şey önceden hesaplanamaz.
:::

## Neden daha doğru?

Çift kodlayıcıda belge, sorguyu bilmeden tek bir vektöre sıkıştırılır. Hangi ayrıntının önemli olacağını bilemediği için her şeyi biraz temsil etmeye çalışır. Çapraz kodlayıcıda ise model, sorgunun her parçasının belgenin hangi parçasıyla eşleştiğine doğrudan bakar. Yön, olumsuzluk ("değil"), sayılar ve kimin kime ne yaptığı gibi ilişkiler bu sayede daha iyi yakalanır.

Aşağıdaki kod bunu oyuncak bir ölçekte gösteriyor. İki puanlama fonksiyonu da **sahtedir**; gerçek bir sinir ağı yok:

- `sahte_cift_kodla` her metni, sorguyu bilmeden, bir kök kümesine indiriyor. `cift_puan` iki kümeyi karşılaştırıyor (ortak kök sayısı bölü toplam farklı kök sayısı). Bu, "önce ayrı ayrı temsil et, sonra karşılaştır" yapısını taklit ediyor.
- `sahte_capraz_kodlayici_puani` sorguyu ve belgeyi birlikte görüyor. Her şehrin sorgudaki rolünü (nereden mi, nereye mi) belgedeki rolüyle karşılaştırıyor ve roller tersse puan düşürüyor. Gerçek bir çapraz kodlayıcı bunu bir kuralla değil, eğitimle öğrendiği dikkat ağırlıklarıyla yapar.

```python
import re


def tr_kucuk(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


def parcala(metin):
    sonuc = []
    for sozcuk in re.findall(r"[\w']+", tr_kucuk(metin)):
        kok, _, ek = sozcuk.partition("'")
        if ek in ("dan", "den", "tan", "ten"):
            rol = "nereden"
        elif ek in ("a", "e", "ya", "ye"):
            rol = "nereye"
        else:
            rol = None
        sonuc.append((kok, rol))
    return sonuc


def sahte_cift_kodla(metin):
    return frozenset(kok for kok, _ in parcala(metin))


def cift_puan(q_temsil, b_temsil):
    return len(q_temsil & b_temsil) / len(q_temsil | b_temsil)


def sahte_capraz_kodlayici_puani(sorgu, belge):
    q, b = parcala(sorgu), parcala(belge)
    b_kokler = {kok for kok, _ in b}
    b_roller = {kok: rol for kok, rol in b if rol}
    puan = 0.0
    for kok, rol in q:
        if kok in b_kokler:
            puan += 1.0
            if rol and b_roller.get(kok) != rol:
                puan -= 1.5
    return puan / len(q)


sorgu = "İstanbul'dan Ankara'ya otobüs"
belgeler = [
    "Ankara'dan İstanbul'a otobüs seferleri",
    "İstanbul'dan Ankara'ya otobüs seferleri",
    "İstanbul'dan Ankara'ya uçak seferleri",
]
print(parcala(sorgu))
print()
q_temsil = sahte_cift_kodla(sorgu)
print("belge                                    çift   çapraz")
for belge in belgeler:
    cift = cift_puan(q_temsil, sahte_cift_kodla(belge))
    capraz = sahte_capraz_kodlayici_puani(sorgu, belge)
    print(f"{belge:40} {cift:.2f}  {capraz:+.2f}")
```

```text
[('istanbul', 'nereden'), ('ankara', 'nereye'), ('otobüs', None)]

belge                                    çift   çapraz
Ankara'dan İstanbul'a otobüs seferleri   0.75  +0.00
İstanbul'dan Ankara'ya otobüs seferleri  0.75  +1.00
İstanbul'dan Ankara'ya uçak seferleri    0.40  +0.67
```

`parcala` her sözcüğü kesme işaretinden ikiye ayırıyor (`partition("'")`): "istanbul'dan" → kök "istanbul", ek "dan". Ek "-dan/-den" ise rol "nereden", "-a/-ya" ise "nereye" oluyor. İlk çıktı satırı sorgunun bu çözümlemesi.

Tablo farkı gösteriyor. Oyuncak çift kodlayıcı ilk iki belgeye aynı puanı (0,75) veriyor, çünkü iki belgenin kök kümesi aynı: {istanbul, ankara, otobüs, seferleri}. Yön bilgisi, belgeler sorgudan bağımsız olarak kümeye indirilirken kayboldu. Oyuncak çapraz kodlayıcı ise sorguyu ve belgeyi birlikte okuyor. Birinci belgede iki şehrin rolü de ters: her biri +1 alıp −1,5 kaybediyor; yalnızca "otobüs" +1 getiriyor ve puan `(−0,5 − 0,5 + 1) / 3 = 0`. İkinci belgede her şey eşleşiyor: `3 / 3 = 1`. Üçüncü belgede yön doğru ama araç yanlış: `2 / 3 ≈ 0,67`. Sıralama doğru: istenen sefer, yanlış araç, yanlış yön.

<VecCrossEncoderDirectionDiagram />

Bu oyuncak örnek farkı abartıyor. Gerçek çift kodlayıcılar sözcük sırasını ve ekleri bir ölçüde temsil eder; bu iki belgeye birebir aynı vektörü vermezler. Ama sorgunun ne soracağını bilmeden belgenin bütün ayrıntılarını tek bir vektöre koymak zorundadırlar ve ince farklar bu sıkıştırmada kolayca zayıflar. BEIR çalışmasında (2021) 18 veri kümesinde en iyi ortalama sonucu, BM25'in ilk 100 sonucunu bir çapraz kodlayıcıyla yeniden sıralayan sistem verdi: BM25'ten ortalama %11 daha iyiydi ve 18 veri kümesinin 16'sında onu geçti. Yazarlar, çapraz dikkatin ve ona benzer token düzeyi işlemlerin alan dışı genelleme için önemli göründüğünü yazdı.

::: tip Akılda tutun
Çapraz kodlayıcı, sorgunun her parçasını belgenin her parçasıyla birlikte değerlendirdiği için yön, olumsuzluk ve sayı gibi ince farkları çift kodlayıcıdan daha iyi yakalar.
:::

## Neden yavaş?

Doğruluğun bedeli hızdır. Çapraz kodlayıcı her (sorgu, belge) çifti için modeli bir kez baştan sona çalıştırır ve hiçbir şeyi önceden hesaplayamaz, çünkü belgenin temsili sorguya bağlıdır. N belgelik bir koleksiyonda tek bir sorgu için N model çalıştırması gerekir; Q sorgu için N × Q. Çift kodlayıcıda ise toplam N + Q çalıştırma yeter ([Çift kodlayıcılar](./bi-encoders) konusundaki maliyet tablosu).

Somut sayılar:

- Sentence-Transformers belgelerine göre 10.000 cümleyi bir çapraz kodlayıcıyla kümelemek, yaklaşık 50 milyon cümle çiftini puanlamak demektir ve yaklaşık 65 saat sürer. Çift kodlayıcı aynı iş için gereken vektörleri yaklaşık 5 saniyede hesaplar.
- BEIR çalışmasında (2021) 1 milyon belgelik DBPedia koleksiyonunda yalnızca ilk 100 BM25 sonucunu küçük bir çapraz kodlayıcıyla yeniden sıralamak, sorgu başına GPU'da yaklaşık 450 ms, işlemcide yaklaşık 6.100 ms sürdü.

Bu yüzden Sentence-Transformers belgeleri çapraz kodlayıcıyı, puanlanacak çiftlerin önceden belli ve sınırlı olduğu durumlar için önerir; örneğin puanlanacak 100 çift. Bütün bir koleksiyonda arama yapmak için değil.

## Çift kodlayıcıyla birlikte: iki aşamalı arama

İki modelin güçlü yanlarını birleştirmenin standart yolu, iki aşamalı aramadır ([Yeniden sıralama](./reranking)):

1. **İlk aşama:** Çift kodlayıcı (çoğu zaman BM25 ile birlikte) bütün koleksiyondan az sayıda aday getirir. Belge vektörleri hazır olduğu için hızlıdır.
2. **İkinci aşama:** Çapraz kodlayıcı yalnızca bu adayları sorguyla birlikte okuyup yeniden sıralar.

Aşağıdaki kodu önceki kodun devamına ekleyin. Altı belgelik bir koleksiyonda ilk aşamada oyuncak çift kodlayıcı en iyi 3 adayı seçiyor, ikinci aşamada oyuncak çapraz kodlayıcı yalnızca bu 3 adayı puanlıyor. Kod çapraz kodlayıcı çağrılarını sayıyor.

```python
capraz_cagrisi = 0


def sayarak_capraz(sorgu, belge):
    global capraz_cagrisi
    capraz_cagrisi += 1
    return sahte_capraz_kodlayici_puani(sorgu, belge)


belgeler = [
    "Ankara'dan İstanbul'a otobüs seferleri",
    "İzmir'den Ankara'ya otobüs seferleri",
    "İstanbul'dan Ankara'ya otobüs seferleri",
    "İstanbul'da şehir içi otobüs saatleri",
    "İstanbul'dan Ankara'ya uçak seferleri",
    "Bursa'dan İzmir'e tren yok",
]
indeks = [(belge, sahte_cift_kodla(belge)) for belge in belgeler]

sorgu = "İstanbul'dan Ankara'ya otobüs"
q_temsil = sahte_cift_kodla(sorgu)
adaylar = sorted(indeks, key=lambda x: cift_puan(q_temsil, x[1]), reverse=True)[:3]
print("1. aşama (çift kodlayıcı) adayları:")
for belge, _ in adaylar:
    print("  ", belge)

sonuc = sorted((belge for belge, _ in adaylar), key=lambda b: sayarak_capraz(sorgu, b), reverse=True)
print("2. aşama (çapraz kodlayıcı) ilk sonuç:", sonuc[0])
print("çapraz kodlayıcı çağrısı:", capraz_cagrisi, "/", len(belgeler))
```

```text
1. aşama (çift kodlayıcı) adayları:
   Ankara'dan İstanbul'a otobüs seferleri
   İstanbul'dan Ankara'ya otobüs seferleri
   İzmir'den Ankara'ya otobüs seferleri
2. aşama (çapraz kodlayıcı) ilk sonuç: İstanbul'dan Ankara'ya otobüs seferleri
çapraz kodlayıcı çağrısı: 3 / 6
```

`indeks` listesi her belgenin temsilini önceden, bir kez hesaplıyor; bu, çift kodlayıcının çevrimdışı indekslemesinin karşılığı. İlk aşamada ters yönlü belge birinci sırada çıktı: oyuncak çift kodlayıcı yönü göremiyor ve ilk iki belgenin puanı eşit. Ama doğru belge de ilk 3 aday arasında. İkinci aşamada çapraz kodlayıcı yalnızca bu 3 adayı puanladı ve doğru belgeyi en üste koydu. Altı belgenin yarısı için çapraz kodlayıcı hiç çalışmadı; gerçek bir koleksiyonda bu oran milyonlarca belgeye karşı yüz civarı aday olur.

Bu örnek iki aşamalı yapının kuralını da gösteriyor: ikinci aşama, ilk aşamanın kaçırdığını kurtaramaz. Doğru belge ilk 3 aday arasında olmasaydı, çapraz kodlayıcı onu hiçbir zaman görmezdi.

::: tip Akılda tutun
Çapraz kodlayıcıyı bütün koleksiyonda değil, bir ilk aşamanın seçtiği az sayıda adayda kullanın. İlk aşama doğru belgeyi aday listesine sokmalı, çapraz kodlayıcı onu en üste taşımalıdır.
:::

## Sentence Transformers ile kullanım

Açık çapraz kodlayıcıları Python'da çalıştırmanın yaygın yolu, Sentence Transformers kütüphanesinin `CrossEncoder` sınıfıdır. Aşağıdaki kod Sentence Transformers belgelerinin (2026) Cross-Encoder kullanım sayfasından kısaltılarak alınmıştır ve `sentence-transformers` paketinin kurulu olmasını, ilk çalıştırmada model dosyalarının indirilmesini gerektirir. Bu sayfa için çalıştırılmadı.

```python
from sentence_transformers import CrossEncoder

model = CrossEncoder("cross-encoder/ms-marco-MiniLM-L6-v2")

scores = model.predict([
    ("How many people live in Berlin?", "Berlin had a population of 3,520,031 registered inhabitants in an area of 891.82 square kilometers."),
    ("How many people live in Berlin?", "Berlin is well known for its museums."),
])

query = "How many people live in Berlin?"
passages = [
    "Berlin had a population of 3,520,031 registered inhabitants in an area of 891.82 square kilometers.",
    "Berlin is well known for its museums.",
    "The city of Paris had a population of 2,165,423 people within its administrative city limits as of January 1, 2019",
]
ranks = model.rank(query, passages)
for rank in ranks:
    print(f"{rank['score']:.2f}\t{passages[rank['corpus_id']]}")
```

`predict` metodu (sorgu, belge) çiftlerinin bir listesini alır ve her çift için bir puan döndürür; her çift, modelin ayrı bir girdisidir. `rank` metodu bir sorgu ve bir aday listesi alır, her aday için puan hesaplar ve sonuçları puana göre sıralı, her biri `corpus_id` ve `score` içeren sözlükler olarak döndürür. Kullanılan model İngilizce MS MARCO verisiyle eğitilmiştir; Türkçe için çok dilli bir model seçmeniz gerekir ([Yeniden sıralama](./reranking) konusundaki örnekler).

## Puanları yorumlamak

Çapraz kodlayıcının puanı bir ilgi ölçüsüdür, ama her zaman bir olasılık değildir:

- Sentence-Transformers belgelerine göre MS MARCO çapraz kodlayıcıları 0 ile 1 arasında bir puan değil, sınırsız bir ham değer (logit) döndürür; aynı sayfadaki örnekte ilgili pasaj yaklaşık 8,6, ilgisiz pasaj yaklaşık −4,3 alır. Belgeler, 0 ile 1 arasında puan için modelin bir sigmoid fonksiyonuyla yüklenebileceğini ve bunun sıralamayı değiştirmediğini belirtir. Sigmoid, her sayıyı 0 ile 1 arasına sıkıştıran, büyük sayıyı 1'e, küçük sayıyı 0'a yaklaştıran bir fonksiyondur.
- BAAI'nin `bge-reranker-v2-m3` modeli de ham puan verir; model kartındaki örnekte `normalize=True` ile sigmoid uygulanır.

Puanlar aynı sorgunun adaylarını sıralamak için güvenilirdir. Farklı sorgular arasında karşılaştırmak ya da "şu puanın altını gösterme" gibi bir eşik koymak için ise kendi etiketli verinizde ölçüm yapmanız gerekir.

::: warning Çapraz kodlayıcıyı ilk aşamada kullanmak
Çapraz kodlayıcının doğruluğu cazip gelip onu bütün koleksiyonda çalıştırmak isteyebilirsiniz. Küçük bir koleksiyonda (birkaç yüz belge) bu mümkün olabilir; ama belge sayısı arttıkça sorgu süresi doğrusal olarak büyür ve hiçbir indeks bu işi hızlandıramaz. Koleksiyon büyüyecekse, baştan iki aşamalı bir yapı kurun.
:::

::: warning Girdi sırası ve uzunluğu
Çapraz kodlayıcı genellikle (sorgu, belge) sırasıyla eğitilir; sırayı ters verirseniz puanlar kötüleşebilir. Ayrıca sorgu ve belge aynı girdi sınırını paylaşır: BERT tarzı modellerde bu sınır çoğu zaman 512 token civarındadır ve fazlası kesilir. Uzun belgeleri parçalara bölüp her parçayı ayrı puanlayın ve kullandığınız modelin sınırını model kartından kontrol edin.
:::

::: warning Kazancı kendi verinizde ölçün
Çapraz kodlayıcı genellikle sıralamayı iyileştirir, ama her veri kümesinde değil: BEIR'de BM25 + çapraz kodlayıcı sistemi 18 veri kümesinin 2'sinde (ArguAna ve Touché-2020) BM25'in gerisinde kaldı; yazarlara göre bunlar eğitim verisinden çok farklı görevlerdi. Eklemeden önce ve sonra MRR ya da nDCG'yi kendi test kümenizde ölçün ([Gömme vektörlerini değerlendirme](./embedding-evaluation)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Çapraz kodlayıcı | cross-encoder | Sorguyu ve belgeyi tek girdide birlikte okuyup tek bir puan üreten model. |
| Çift kodlayıcı | bi-encoder | Sorguyu ve belgeyi ayrı ayrı vektöre çeviren model. |
| Puan başı | scoring head | `[CLS]` vektörünü tek bir puana çeviren küçük katman. |
| Çapraz dikkat | cross-attention | Bir metnin token'larının diğer metnin token'larına bakması. |
| Ham puan | logit | Sınırsız, olasılığa çevrilmemiş model çıktısı. |
| Sigmoid | sigmoid | Her sayıyı 0 ile 1 arasına sıkıştıran fonksiyon. |
| İki aşamalı arama | retrieve and re-rank | Hızlı bir getiriciyle aday bulup çapraz kodlayıcıyla yeniden sıralamak. |

## Özet

::: tip Özet
- Çapraz kodlayıcı sorguyu ve belgeyi `[CLS] sorgu [SEP] belge [SEP]` biçiminde tek girdide okur ve tek bir ilgi puanı üretir; vektör üretmez.
- Her sorgu token'ı her belge token'ına bakabildiği için yön, olumsuzluk ve sayı gibi ince farkları çift kodlayıcıdan daha iyi yakalar.
- Her (sorgu, belge) çifti için ayrı bir model çalıştırması gerekir ve hiçbir şey önceden hesaplanamaz: N belge ve Q sorgu için N × Q çalıştırma.
- Standart kullanım iki aşamalıdır: çift kodlayıcı ve/veya BM25 aday getirir, çapraz kodlayıcı bu adayları yeniden sıralar. İkinci aşama, ilk aşamanın kaçırdığı belgeyi kurtaramaz.
- Birçok çapraz kodlayıcı ham puan (logit) döndürür; sigmoid sıralamayı değiştirmez. Eşikleri kendi verinizde ölçerek seçin.
:::

## Kaynaklar

- [Sentence Transformers: Cross-Encoder kullanımı](https://sbert.net/docs/cross_encoder/usage/usage.html)
- [Sentence Transformers: Cross-Encoder uygulamaları (Bi-Encoder ile karşılaştırma)](https://sbert.net/examples/cross_encoder/applications/README.html)
- [Sentence Transformers: Retrieve & Re-Rank](https://sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html)
- [Nogueira ve Cho (2019): Passage Re-ranking with BERT (arXiv)](https://arxiv.org/abs/1901.04085)
- [Thakur ve arkadaşları (2021): BEIR (arXiv)](https://arxiv.org/abs/2104.08663)
- [BAAI: bge-reranker-v2-m3 (Hugging Face)](https://huggingface.co/BAAI/bge-reranker-v2-m3)
