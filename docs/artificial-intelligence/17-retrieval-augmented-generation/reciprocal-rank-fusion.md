---
title: RAG'de karşılıklı sıra birleştirme (Reciprocal Rank Fusion)
description: RRF'nin RAG hattındaki yeri, hibrit getirmeden, çoklu sorgudan ve birden çok kaynaktan gelen listeler, tekil birleşim ile RRF farkı ve LangChain'in MultiQueryRetriever ve EnsembleRetriever davranışı, asıl soruya ağırlık vermek ve RAG-Fusion bulgusu, parça kimliğiyle birleştirmek, RRF puanının eşik olarak kullanılamaması, kaç parçanın birleştirileceği, kazancı ölçmek, tuzaklar ve güvenlik.
---

# RAG'de karşılıklı sıra birleştirme (Reciprocal Rank Fusion)

Gelişmiş bir RAG hattında tek bir soru, birden çok aramaya dönüşür: aynı soru hem BM25'e hem vektör aramasına gider, bir LLM sorunun üç farklı ifadesini üretir, bazen iki ayrı bilgi kaynağı birden sorgulanır. Her arama kendi sıralı listesini döndürür ve bağlama girecek parçaları seçmeden önce bu listelerin tek bir sıralamaya çevrilmesi gerekir. Karşılıklı sıra birleştirme (RRF) bunun en yaygın yoludur. Bu sayfada RRF'nin RAG'de nerede kullanıldığını, kütüphanelerin listeleri gerçekte nasıl birleştirdiğini ve birleştirmenin hangi hatalara açık olduğunu göreceksiniz.

::: info Bu konuda
- Kısa hatırlatma: RRF nedir?
- RAG'de listeler nereden gelir?
- Çoklu sorgunun listelerini birleştirmek
- Birden çok getiricinin listelerini birleştirmek
- RRF puanı bir ilgi ölçüsü değildir
- Kaç parça birleştirilir, kaçı bağlama girer?
- Kazancı ölçmek
- Tuzaklar ve güvenlik
:::

## Kısa hatırlatma

Karşılıklı sıra birleştirme (**reciprocal rank fusion**, RRF), birden çok sıralı listeyi puanlara bakmadan, yalnızca sıralara bakarak birleştirir. Her parça, göründüğü her listede `1 / (k + sıra)` kadar pay alır ve paylar toplanır. Cormack, Clarke ve Büttcher'in 2009'da SIGIR'de yayımladığı makale k = 60 kullandı ve değerin kritik olmadığını bildirdi. Puanlara bakmadığı için BM25'in sınırsız puanıyla kosinüs benzerliği gibi farklı ölçekleri sorunsuz birleştirir; ama puanların taşıdığı güven bilgisini de görmez. Formül, k'nin etkisi, ağırlıklı RRF ve Elasticsearch'teki ayarlar [Karşılıklı sıra birleştirme](../16-embeddings-and-vector-databases/reciprocal-rank-fusion) sayfasında anlatıldı.

```text
RRF_puanı(parça) = Σ  w_liste / (k + sıra_liste(parça))
```

Burada `w_liste` listenin ağırlığıdır; ağırlıksız RRF'de hepsi 1'dir. Bir parça bir listede hiç yoksa o listeden pay almaz.

## RAG'de listeler nereden gelir?

Bir RAG hattında birden çok sıralı liste üç yerden çıkar:

<RagReciprocalRankFusionSourcesDiagram />

1. **Birden çok getirici.** Aynı soru BM25 gibi bir seyrek getiriciye ve bir yoğun getiriciye gider ([Hibrit getirme](./hybrid-retrieval)). İki liste, aynı parçalara farklı nedenlerle ulaşır: biri ürün kodunu birebir eşleştirdiği, öbürü anlamı yakaladığı için.
2. **Birden çok sorgu.** Bir LLM, kullanıcının sorusunu birkaç farklı biçimde yeniden yazar ve her biri ayrı aranır ([Çoklu sorguyla getirme](./multi-query-retrieval), [Sorgu genişletme](./query-expansion)). Bir soru alt sorulara bölündüğünde de her alt soru kendi listesini getirir ([Sorguyu alt sorulara bölme](./query-decomposition)).
3. **Birden çok kaynak.** Bir şirket wikisi ve bir destek kaydı sistemi gibi ayrı indeksler aynı anda sorgulanır ([Sorgu yönlendirme](./query-routing)).

Bu üçü birlikte de olabilir: üç sorgu varyantı, iki getiricide aranırsa altı liste çıkar. Hepsinin birleştirilmesi gerekir ve RRF'nin eğitim verisi istememesi, onu bu iş için pratik bir varsayılan yapar.

## Çoklu sorgunun listelerini birleştirmek

Çoklu sorgudan gelen listeleri birleştirmenin en basit yolu, listeleri sırayla gezip daha önce görülmemiş her parçayı sona eklemektir. Buna tekil birleşim (**unique union**) diyelim. LangChain'in `MultiQueryRetriever` sınıfı tam olarak bunu yapar: `langchain-classic` 1.1.0'ın (Kasım 2026) kaynak kodunda sınıfın açıklaması, her sorgu için belgeleri getirip "bütün getirilen belgelerin tekil birleşimini" döndürdüğünü söyler ve `unique_union` metodu belgeleri ilk görüldükleri sırayla tekilleştirir. Burada bir sıralama yoktur; parçaların sırası, sorguların sırasıyla ve her listedeki yerleriyle belirlenir.

Aşağıdaki kod, üç listeyi üç yolla birleştiriyor: tekil birleşim, ağırlıksız RRF ve asıl soruya iki kat ağırlık veren RRF. Listeler **elle yazıldı**. İkinci varyant konudan kaymış: p30 ve p31 soruyla ilgisiz.

```python
from collections import defaultdict

listeler = {
    "asıl soru": ["p4", "p9", "p2", "p11", "p6"],
    "varyant 1": ["p2", "p5", "p4", "p7", "p13"],
    "varyant 2": ["p30", "p2", "p31", "p4", "p7"],  # konudan kaymış
}


def tekil_birlesim(*listeler):
    sonuc = []
    for liste in listeler:
        for kimlik in liste:
            if kimlik not in sonuc:
                sonuc.append(kimlik)
    return sonuc


def rrf(listeler, agirliklar=None, k=60):
    agirliklar = agirliklar or [1.0] * len(listeler)
    puan = defaultdict(float)
    for liste, agirlik in zip(listeler, agirliklar):
        for sira, kimlik in enumerate(liste, start=1):
            puan[kimlik] += agirlik / (k + sira)
    return sorted(puan, key=lambda kimlik: puan[kimlik], reverse=True)


ls = list(listeler.values())
print("tekil birleşim   :", tekil_birlesim(*ls)[:5])
print("RRF, eşit        :", rrf(ls)[:5])
print("RRF, asıl soru x2:", rrf(ls, agirliklar=[2.0, 1.0, 1.0])[:5])
```

```text
tekil birleşim   : ['p4', 'p9', 'p2', 'p11', 'p6']
RRF, eşit        : ['p2', 'p4', 'p7', 'p30', 'p9']
RRF, asıl soru x2: ['p4', 'p2', 'p9', 'p11', 'p7']
```

Üç satırı sırayla okuyalım:

- **Tekil birleşim** ilk beşe yalnızca asıl sorunun listesini koydu. Varyantların bulduğu hiçbir parça ilk beşe giremedi, çünkü tekil birleşimde önce birinci listenin hepsi gelir. İki varyantta birden geçen p7, bağlama yalnızca ilk beş parça girecekse hiç görülmez. Çoklu sorguyla aramanın bütün emeği boşa gitti.
- **Ağırlıksız RRF** uzlaşmayı ödüllendirdi: üç listede de geçen p2 ve p4 en üstte, iki listede geçen p7 üçüncü. Ama konudan kaymış varyantın birincisi p30 da dördüncü sıraya girdi; RRF, varyantın kaydığını bilemez ve onun birincisine asıl sorunun birincisi kadar pay verir. Beşinci sırada p9 ile p5 eşit puanlı (ikisi de tek bir listede 2. sırada); sıralama, eşitlikte ilk görüleni öne koydu.
- **Asıl soruya iki kat ağırlık** p30'u ilk beşin dışına itti. p9 ve p11 gibi yalnızca asıl soruda bulunan parçalar yükseldi; uzlaşma parçaları p2, p4 ve p7 yine ilk beşte.

<RagReciprocalRankFusionUnionDiagram />

Bu kayma sorunu kuramsal değil. Rackauckas'ın 2024'te yayımladığı "RAG-Fusion: a New Take on Retrieval-Augmented Generation" çalışması (arXiv), bir LLM'e birden çok sorgu ürettirip sonuçları RRF ile birleştiren bu yaklaşımı Infineon'un ürün bilgisi sohbet botunda denedi. Cevaplar elle değerlendirildi ve doğru ve kapsamlı bulundu; yazar bunu, üretilen sorguların soruya farklı açılardan yaklaşmasına bağladı. Çalışmanın bildirdiği başlıca sınırlılık, üretilen sorgular asıl soruyla yeterince ilgili olmadığında bazı cevapların konudan sapmasıydı. Asıl soruya daha büyük ağırlık vermek ve sorgu varyantlarını üreten prompt'u asıl sorunun anlamını korumaya zorlamak ([Sorguyu yeniden yazma](./query-rewriting)), bu sapmayı sınırlar. Ağırlıkları tahminle değil, ölçerek seçin.

::: tip Akılda tutun
Çoklu sorgunun listelerini tekil birleşimle değil, RRF ile birleştirin; yoksa varyantların bulduğu parçalar kesimin altında kalır. Konudan kayan varyantlara karşı asıl soruya daha büyük ağırlık verin.
:::

## Birden çok getiricinin listelerini birleştirmek

Hibrit getirmede liste sayısı genellikle ikidir: seyrek ve yoğun. LangChain'de bunun için `EnsembleRetriever` vardır. `langchain-classic` 1.1.0'ın kaynak koduna göre bu sınıf, getiricilerin listelerini ağırlıklı RRF ile birleştirir. Ağırlıklar verilmezse hepsi eşittir; RRF sabiti `c` adıyla geçer ve varsayılanı 60'tır. Aşağıdaki kısa örnek bu sınıfın kullanımını gösteriyor (çalıştırılmadı; iki getiricinin önceden kurulduğu varsayılıyor):

```python
from langchain_classic.retrievers import EnsembleRetriever

getirici = EnsembleRetriever(
    retrievers=[bm25_getirici, vektor_getirici],
    weights=[0.5, 0.5],
    c=60,
    id_key="parca_id",  # üst verideki parça kimliği; verilmezse metnin kendisi kullanılır
)
parcalar = getirici.invoke("İade süresi kaç gün?")
```

Son parametre önemlidir. Kaynak koda göre `id_key` verilmezse, aynı parçayı tanımak için belgenin metni (`page_content`) kullanılır: iki getiricinin döndürdüğü metin birebir aynıysa birleşir, değilse ayrı parçalar sayılır. Bu, RAG'de sık görülen bir durumda sessizce bozulur. Getiricilerden biri parçayı başlığıyla birlikte saklıyorsa ([Bağlamsal parçalama](./contextual-chunking)) ya da iki indeks farklı zamanlarda güncellendiyse, aynı parçanın metni iki listede farklıdır.

Aşağıdaki kod bunu gösteriyor. BM25 indeksi parçaları yalın metinle, vektör indeksi başlıklarıyla birlikte saklıyor. RRF bir kez metne, bir kez parça kimliğine göre birleştiriyor:

```python
from collections import defaultdict

bm25 = [
    {"id": "iade-3", "metin": "İade süresi teslimattan itibaren 30 gündür."},
    {"id": "kargo-1", "metin": "Kargo ücreti 500 TL üzeri siparişlerde alınmaz."},
]
vektor = [  # vektör indeksi parçaları başlıklarıyla birlikte saklıyor
    {"id": "iade-3", "metin": "İade politikası > Süre. İade süresi teslimattan itibaren 30 gündür."},
    {"id": "iade-5", "metin": "İade politikası > Koşullar. Ürün kullanılmamış olmalıdır."},
]


def rrf(listeler, anahtar, k=60):
    puan = defaultdict(float)
    for liste in listeler:
        for sira, parca in enumerate(liste, start=1):
            puan[parca[anahtar]] += 1 / (k + sira)
    return sorted(puan.items(), key=lambda x: x[1], reverse=True)


for anahtar in ["metin", "id"]:
    print(f"anahtar = {anahtar!r}")
    for deger, p in rrf([bm25, vektor], anahtar):
        print(f"  {p:.4f}  {deger[:45]}")
```

```text
anahtar = 'metin'
  0.0164  İade süresi teslimattan itibaren 30 gündür.
  0.0164  İade politikası > Süre. İade süresi teslimatt
  0.0161  Kargo ücreti 500 TL üzeri siparişlerde alınma
  0.0161  İade politikası > Koşullar. Ürün kullanılmamı
anahtar = 'id'
  0.0328  iade-3
  0.0161  kargo-1
  0.0161  iade-5
```

Metne göre birleştirildiğinde iade-3 iki ayrı parça sayıldı. İki listede de birinci olmasına rağmen payları birleşmedi: her biri 0,0164 ile, tek listede birinci olan sıradan bir parça kadar puan aldı. Üstelik bağlama aynı bilgi iki kez girecek ve token bütçesinden iki pay alacak. Kimliğe göre birleştirildiğinde iade-3'ün iki payı toplandı (0,0328) ve açık ara birinci oldu.

Bu yüzden indekslediğiniz her parçaya, bütün indekslerde aynı olan kararlı bir kimlik verin: belge kimliği, sürümü ve parçanın belgedeki sırası gibi. Kimliklerin nasıl tasarlanacağı [Belge üst verisi](./document-metadata) ve [Belge sürümleme](./document-versioning) sayfalarında. Bir getirici bütün belgeleri, öbürü parçaları döndürüyorsa, birleştirmeden önce ikisini aynı birime indirin; parçadan belgeye geçiş [Ebeveyn belge getirme](./parent-document-retrieval) sayfasında.

::: tip Akılda tutun
Listeleri parçanın metnine göre değil, bütün indekslerde aynı olan parça kimliğine göre birleştirin. Aynı parçanın metni iki indekste farklıysa, metne göre birleştirme onun puanını böler ve bağlama iki kez sokar.
:::

## RRF puanı bir ilgi ölçüsü değildir

RRF'nin ürettiği sayı yalnızca sıralardan hesaplanır. İki listede de birinci olan her parça, ne kadar ilgili olursa olsun, `1/61 + 1/61 ≈ 0,0328` alır. Koleksiyonda cevabı hiç olmayan bir soruda bile, iki getiricinin de en üste koyduğu ilgisiz parça bu puanı alır. Bu yüzden RRF puanına "0,03'ün altındakileri atma" gibi bir eşik koyamazsınız: eşik, ilgiyi değil, listelerin uzlaşmasını ölçer.

Zayıf parçaları atmak ve cevabı olmayan sorularda "bilmiyorum" demek istiyorsanız, RRF'den sonra soruyu ve parçayı birlikte okuyan bir yeniden sıralayıcı kullanın ve eşiği onun puanına koyun ([RAG'de yeniden sıralama](./reranking), [Çapraz kodlayıcıyla yeniden sıralama](./cross-encoder-reranking)). RRF'nin görevi adayları toplamak ve kabaca sıralamaktır; seçim yeniden sıralayıcının işidir.

## Kaç parça birleştirilir, kaçı bağlama girer?

Bir RRF hattında üç sayı vardır:

1. **Liste başına pencere (w).** Her aramadan kaç sonucun birleştirmeye alınacağı. Pencere küçükse, bir listede 11. sırada olan parça o listeden hiç pay alamaz; ayrıntılar Bölüm 16'daki uyarıda.
2. **Birleştirilmiş aday sayısı (k).** RRF'nin sıraladığı listeden yeniden sıralayıcıya kaç parçanın gideceği. m liste ve w pencereyle en fazla m × w tekil parça çıkar; çoğu zaman listeler örtüştüğü için daha azı.
3. **Bağlama giren parça sayısı (n).** Yeniden sıralayıcı varsa onun seçtiği, yoksa RRF listesinin ilk n'i.

Yeniden sıralayıcı yoksa, n doğrudan RRF sırasıyla kesilir ve yukarıdaki örnekteki gibi kayan bir varyantın birincisi bağlama girebilir. Bu durumda ağırlıklar ve pencere daha da önemlidir. Yeniden sıralayıcı varsa, RRF'nin görevi iyi adayları k'nin içine sokmaktır; tam sıra daha az önemlidir.

## Kazancı ölçmek

Birden çok sorgu ya da getirici, her istekte ek maliyet demektir: her sorgu varyantı bir LLM çağrısıyla üretilir ve her liste ayrı bir aramadır. Bu maliyeti, ölçülen bir kazançla karşılaştırın. Aynı test kümesinde şu dört düzeni yan yana koyun: tek sorgu ve tek getirici, tek sorgu ve hibrit getirme, çoklu sorgu ve tekil birleşim, çoklu sorgu ve RRF. Her biri için bağlama giren n parçada ilgili parçaların oranına (Recall@n) ve cevabın doğruluğuna bakın ([Getirme değerlendirmesi](./retrieval-evaluation), [RAG değerlendirmesi](./rag-evaluation)). Konudan kayan varyantları yakalamak için, birleştirilmiş listenin ilk n'inde asıl sorunun hiçbir listesinde bulunmayan parçaların oranını da izleyin.

::: warning Eşitlikler bağlamı rastgele değiştirir
Tek bir listede aynı sırada görünen iki parça RRF'de birebir aynı puanı alır; yukarıdaki örnekte p9 ile p5 gibi. Bağlama girecek son parça bir eşitlikle belirleniyorsa, iki çalıştırma arasında farklı parçalar bağlama girebilir ve cevap değişir. Eşitliği sabit bir kuralla bozun: örneğin asıl sorunun listesindeki sıra, sonra parça kimliği.
:::

::: warning Ağırlıkları tahminle seçmek
"Vektör araması daha akıllı, ona 0,8 verelim" gibi bir seçim, sizin sorularınızda yanlış olabilir: kullanıcılarınız çoğunlukla ürün kodu arıyorsa BM25'in listesi daha değerlidir. Ağırlıkları, gerçek sorulardan oluşan bir test kümesinde birkaç değeri deneyerek seçin ve soru dağılımı değiştiğinde yeniden ölçün.
:::

::: warning Aynı içerik farklı kimliklerle gelir
Aynı belge iki kez yüklendiyse (örneğin PDF ve HTML sürümü) ya da parçalar büyük ölçüde örtüşüyorsa, RRF bunları farklı öğeler olarak puanlar ve ikisi birden bağlama girebilir. Bağlam bütçesinin bir kısmı aynı bilgiye gider ve başka bir parça dışarıda kalır. Çözüm: tekrarları önce yüklemede ayıklayın ([Belge tekilleştirme](./document-deduplication)); birleştirmeden sonra da metni zaten seçilmiş bir parçayla neredeyse aynı olan parçayı atlayın. Bu işe yarar, çünkü her bağlam yuvası farklı bir bilgiye harcanır.
:::

::: danger Her liste yetki filtresinden geçmeli
RRF, kendisine verilen bütün listelerdeki parçaları birleştirir; bir parçanın kullanıcıya gösterilip gösterilemeyeceğini bilmez. Vektör aramasına yetki filtresi eklediğiniz ama BM25 indeksine eklemeyi unuttuğunuz bir hatta, kullanıcının görmeye yetkisi olmayan bir parça BM25 listesinden birleşime, oradan bağlama ve cevaba girer. Yetki filtresini her getiricinin kendi sorgusunda uygulayın ve birleştirmeden sonra, bağlama girmeden önce, parçaların yetkisini bir kez daha kodla denetleyin. İkinci denetim, bir getiricide filtre eksik kalsa bile sızıntıyı durdurur. Konu [RAG'de üst veri filtreleme](./metadata-filtering) ve [Çok kiracılı RAG](./multi-tenant-rag) sayfalarında.
:::

::: danger Farklı güven düzeyindeki kaynakları birleştirmek
İç belgelerinizi ve dışarıdan gelen içeriği (örneğin herkese açık web sayfalarını ya da kullanıcıların yazdığı destek kayıtlarını) aynı RRF listesinde birleştirdiğinizde, birleştirilmiş listede bir parçanın nereden geldiği görünmez olur. Dış kaynaktan gelen bir parça, içine gizlenmiş talimatlarla bağlama girebilir. Her parçanın kaynağını ve güven düzeyini üst veri olarak birleştirmeden geçirin, prompt'ta parçaları kaynaklarıyla etiketleyin ve modele bağlamdaki metni veri olarak ele almasını söyleyin. Ayrıntılar [Bağlam ekleme](./context-injection) ve [İstem enjeksiyonu](../15-prompt-engineering/prompt-injection) sayfalarında.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Karşılıklı sıra birleştirme | reciprocal rank fusion (RRF) | Her parçaya her listede `1 / (k + sıra)` pay verip toplamak. |
| Tekil birleşim | unique union | Listeleri sırayla gezip görülmemiş parçaları sona eklemek; sıralama yapmaz. |
| Ağırlıklı RRF | weighted RRF | Her listenin payını bir ağırlıkla çarpan RRF. |
| Sorgu varyantı | query variant | Bir LLM'in asıl soruyu farklı biçimde yeniden yazmasıyla üretilen sorgu. |
| Parça kimliği | chunk id | Bir parçayı bütün indekslerde aynı biçimde tanıtan kararlı anahtar. |
| Birleştirme penceresi | rank window size | Her listeden birleştirmeye alınan sonuç sayısı. |
| Kayma | drift | Üretilmiş bir sorgunun asıl sorunun anlamından uzaklaşması. |

## Özet

::: tip Özet
- RAG'de birleştirilecek listeler üç yerden gelir: birden çok getirici (hibrit getirme), birden çok sorgu (çoklu sorgu, alt sorular) ve birden çok kaynak.
- Tekil birleşim sıralamaz; LangChain'in `MultiQueryRetriever`'ı bunu yapar (langchain-classic 1.1.0). Bağlam kesildiğinde varyantların bulduğu parçalar görülmeyebilir. RRF ise birden çok listede görünen parçaları öne çıkarır.
- RRF konudan kayan bir varyantın birincisine de pay verir; RAG-Fusion çalışması (2024) bu tür sapmayı başlıca sınırlılık olarak bildirdi. Asıl soruya daha büyük ağırlık verin.
- Listeleri metne göre değil, bütün indekslerde aynı olan parça kimliğine göre birleştirin. `EnsembleRetriever`'da bunun için `id_key` vardır.
- RRF puanı ilgi değil uzlaşma ölçer; eşiği RRF'ye değil, ardından gelen yeniden sıralayıcıya koyun.
- Her getiricide yetki filtresi uygulayın, birleştirmeden sonra bir kez daha denetleyin ve parçaların kaynağını birleştirmeden geçirin.
:::

## Kaynaklar

- [Cormack, Clarke ve Büttcher (2009): Reciprocal Rank Fusion outperforms Condorcet and individual Rank Learning Methods (PDF)](https://plg.uwaterloo.ca/~gvcormac/cormacksigir09-rrf.pdf)
- [Rackauckas (2024): RAG-Fusion: a New Take on Retrieval-Augmented Generation (arXiv)](https://arxiv.org/abs/2402.03367)
- [LangChain kaynak kodu: EnsembleRetriever (langchain-classic)](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/retrievers/ensemble.py)
- [LangChain kaynak kodu: MultiQueryRetriever (langchain-classic)](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/retrievers/multi_query.py)
- [langchain-classic (PyPI)](https://pypi.org/project/langchain-classic/)
