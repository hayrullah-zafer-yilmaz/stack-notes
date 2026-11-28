---
title: Çapraz kodlayıcıyla yeniden sıralama (Cross-Encoder Reranking)
description: Çapraz kodlayıcının RAG hattındaki yeri, girdi biçimi (hangi soru, parça metnine başlık eklemek, girdi sınırı ve kesilme), ham puan ve sigmoid, etiketli veriyle eşik seçmek, gecikme ve kapasite, Sentence Transformers ve LangChain ile tarihli örnekler, dil seçimi, tuzaklar ve güvenlik.
---

# Çapraz kodlayıcıyla yeniden sıralama (Cross-Encoder Reranking)

RAG hatlarında en sık kullanılan yeniden sıralayıcı çapraz kodlayıcıdır: soruyu ve aday parçayı tek bir girdide birlikte okur ve tek bir ilgi puanı verir. Modeli indirip çalıştırmak kolaydır; zor olan, onu hatta doğru bağlamaktır. Hangi soruyu verdiğiniz, parçanın hangi metnini verdiğiniz, puanı nasıl kestiğiniz ve kaç aday gönderdiğiniz, modelin kendisi kadar sonucu belirler. Bu sayfada bu kararları sırayla göreceksiniz.

::: info Bu konuda
- Kısa hatırlatma: çapraz kodlayıcı nedir?
- Hattaki yeri
- Girdi biçimi: hangi soru, hangi metin, ne kadar uzunluk?
- Puanlar: ham puan, sigmoid ve eşik
- Gecikme ve kapasite
- Kütüphanelerle kullanım: tarihli örnekler
- Tuzaklar ve güvenlik
:::

## Kısa hatırlatma

Çapraz kodlayıcı (**cross-encoder**), sorguyu ve belgeyi `[CLS] sorgu [SEP] belge [SEP]` biçiminde tek bir girdi dizisi olarak okuyan ve aralarındaki ilgiyi tek bir sayıyla veren modeldir. Her sorgu token'ı her belge token'ına bakabildiği için yön, olumsuzluk ve sayı gibi ince farkları, iki metni ayrı ayrı vektöre çeviren çift kodlayıcıdan (**bi-encoder**) daha iyi yakalar. Bedeli hızdır: her (sorgu, belge) çifti için model bir kez baştan sona çalışır ve hiçbir şey önceden hesaplanamaz. Bu yüzden bütün koleksiyonda değil, bir ilk aşamanın getirdiği az sayıda adayda kullanılır. Yapısı ve oyuncak bir karşılaştırma [Çapraz kodlayıcılar](../16-embeddings-and-vector-databases/cross-encoders), iki aşamalı aramanın genel çerçevesi [Yeniden sıralama](../16-embeddings-and-vector-databases/reranking) sayfasında. Kaç aday getirip kaçını bağlama koyacağınız ve puan eşiğinin mantığı ise [RAG'de yeniden sıralama](./reranking) sayfasında anlatıldı.

## Hattaki yeri

Çapraz kodlayıcı, getirme hattının (**retrieval pipeline**) sonunda, bağlamın kurulmasından hemen önce durur:

<RagCrossEncoderRerankingPipelineDiagram />

1. **Getirme.** Bir ya da birkaç getirici, yetki filtresi uygulanmış olarak k aday getirir. Birden çok liste varsa birleştirilir ve tekilleştirilir ([RAG'de karşılıklı sıra birleştirme](./reciprocal-rank-fusion)).
2. **Çift kurma.** Her aday için bir (soru, parça metni) çifti hazırlanır. Bu adımın ayrıntıları aşağıda.
3. **Puanlama.** Çapraz kodlayıcı k çifti, gruplar halinde (**batch**) puanlar.
4. **Seçim.** Puana göre sıralanır; eşiğin altındakiler atılır ve en fazla n parça kalır.
5. **Bağlam kurma.** Kalan parçalar sıralanır, kırpılır ve prompt'a yerleştirilir ([Bağlamı birleştirme](./context-assembly)).

Her adımın tek bir sorumluluğu vardır. Bu ayrım, bir sorun çıktığında nereye bakacağınızı da söyler: doğru parça adaylar arasında yoksa sorun 1. adımdadır, varsa ama düşük puan aldıysa 2. ya da 3. adımdadır.

## Girdi biçimi

Çapraz kodlayıcının gördüğü tek şey, ona verdiğiniz iki metindir. Bu yüzden üç soruyu bilinçli cevaplamanız gerekir.

**Hangi soru?** Kullanıcının asıl sorusu. Sohbet içindeki bir soruysa ("peki ya babalık izni?"), sohbet geçmişiyle tek başına anlaşılır hale getirilmiş hali ([Sorguyu yeniden yazma](./query-rewriting)). Aramayı genişletmek için üretilmiş sorgu varyantlarını ya da HyDE'nin yazdığı varsayımsal cevabı çapraz kodlayıcıya vermeyin. Bunlar adayları bulmak içindi; seçimi asıl soruya göre yapmak gerekir.

**Hangi metin?** Parçanın kendisi ve onu anlamlı kılan başlıklar. Parçalama sırasında metin bağlamından koparılır: "Bu izin çocuğun doğumundan itibaren kullanılır" cümlesi, "Babalık izni" başlığının altında anlamlıdır, ama tek başına hangi izinden söz ettiğini söylemez. Çapraz kodlayıcı başlığı görmezse, parçanın soruyla ilgisini de göremez. Belge başlığını ve bölüm başlığını parça metninin önüne eklemek bu sorunu çözer. Bunu indeksleme sırasında bir kez yapmanın yolları [Belge üst verisi](./document-metadata), [Hiyerarşik parçalama](./hierarchical-chunking) ve [Bağlamsal parçalama](./contextual-chunking) sayfalarında.

**Ne kadar uzunluk?** Soru ve parça aynı girdi sınırını paylaşır. BERT tarzı çapraz kodlayıcılarda bu sınır çoğu zaman 512 token civarındadır; örneğin `bge-reranker-v2-m3` model kartındaki Transformers örneği `max_length=512` kullanır. Sınırı aşan kısım kesilir. Kesilen yerde cevap varsa, parça düşük puan alır. Eklediğiniz başlık da bu bütçeden pay alır.

<RagCrossEncoderRerankingInputDiagram />

Aşağıdaki kod bu üç etkiyi oyuncak ölçekte gösteriyor. `sahte_capraz_puan` gerçek bir model değil, **sahte** bir puanlayıcıdır: soruyla parça metnini birlikte görür ve sorudaki en az dört harfli sözcüklerin ilk dört harfinin ("kök") kaçının metinde geçtiğini oranlar. Girdi sınırı da oyuncaktır: soru ve metin birlikte en fazla 30 sözcük.

```python
import re

EN_FAZLA_SOZCUK = 30  # oyuncak girdi sınırı: sorgu + metin en fazla 30 sözcük


def kokler(metin):
    return {s[:4] for s in re.findall(r"\w+", metin.lower()) if len(s) >= 4}


def girdi_kur(sorgu, parca, baslikla):
    metin = f"{parca['baslik']}. {parca['metin']}" if baslikla else parca["metin"]
    sozcukler = metin.split()
    kalan = EN_FAZLA_SOZCUK - len(sorgu.split())
    kesildi = len(sozcukler) > kalan
    return (sorgu, " ".join(sozcukler[:kalan])), kesildi


def sahte_capraz_puan(cift):
    sorgu, metin = cift
    q = kokler(sorgu)
    return len(q & kokler(metin)) / len(q)


parcalar = [
    {"id": "c1", "baslik": "İzin yönetmeliği > Babalık izni",
     "metin": "Bu izin çocuğun doğumundan itibaren kullanılır ve süresi 10 iş günüdür."},
    {"id": "c2", "baslik": "İzin yönetmeliği > Yıllık izin",
     "metin": "Yıllık izin süresi kıdeme göre 14 ile 26 iş günü arasındadır."},
    {"id": "c3", "baslik": "Yan haklar > Doğum yardımı",
     "metin": "Çocuğu doğan çalışana tek seferlik doğum yardımı ödenir."},
    {"id": "c4", "baslik": "Sık sorulan sorular > Babalık izni",
     "metin": "Bu bölümdeki cevaplar insan kaynakları biriminin 2026 yılı "
              "uygulamalarına dayanır ve her yıl ocak ayında gözden geçirilir. "
              "Babalık izni süresi kısmi süreli çalışanlar için de aynıdır."},
]
sorgu = "Babalık izninin süresi kaç gün?"
print("sorgu kökleri:", sorted(kokler(sorgu)))
print()
print("parça  yalnız metin    başlık + metin")
for p in parcalar:
    yalin, k1 = girdi_kur(sorgu, p, baslikla=False)
    tam, k2 = girdi_kur(sorgu, p, baslikla=True)
    isaret1 = " (kesildi)" if k1 else ""
    isaret2 = " (kesildi)" if k2 else ""
    print(f"{p['id']:6} {sahte_capraz_puan(yalin):.2f}{isaret1:12} {sahte_capraz_puan(tam):.2f}{isaret2}")
```

```text
sorgu kökleri: ['baba', 'izni', 'süre']

parça  yalnız metin    başlık + metin
c1     0.33             1.00
c2     0.33             0.33
c3     0.00             0.00
c4     1.00 (kesildi)   0.67 (kesildi)
```

`kokler` her sözcüğün ilk dört harfini alarak "izninin" ile "izni"yi aynı köke indiriyor; Türkçenin ekleri karşısında kaba ama işe yarar bir yol. `girdi_kur` çifti kuruyor: `baslikla=True` ise başlığı metnin önüne ekliyor, sonra sorudan arta kalan sözcük bütçesine göre metni kesiyor.

Tabloyu satır satır okuyalım:

- **c1** doğru cevabı içeren parça. Yalnız metinle 0,33 alıyor, çünkü metinde "babalık" ve "izni" geçmiyor; yalnızca "süresi" eşleşiyor. Yıllık izin parçası c2 de aynı puanı alıyor ve sahte model ikisini ayıramıyor. Başlık eklenince c1 1,00'a çıkıyor; c2 değişmiyor, çünkü onun başlığı soruyla ilgili değil.
- **c3** doğumla ilgili, ama ne başlığında ne metninde sorunun köklerinden biri var; iki durumda da 0.
- **c4** uzun bir parça ve cevap son cümlesinde. Yalnız metinle sınıra yalnızca bir sözcük takılıyor ve cevap cümlesi büyük ölçüde içeride kalıyor: 1,00. Başlık eklenince başlığın altı sözcüğü bütçeden pay alıyor ve son cümledeki "süresi" sözcüğü kesilen kısma düşüyor: 0,67.

İki ders birlikte geçerli: başlık, bağlamından kopmuş parçaları kurtarır; ama uzun parçalarda başlık ve metin birlikte sınırı aşabilir ve cevap kesilen kısma düşebilir. Parça boyutunu, kullandığınız yeniden sıralayıcının girdi sınırını hesaba katarak seçin ([Parça boyutu](./chunk-size), [Token tabanlı parçalama](./token-based-chunking)).

::: tip Akılda tutun
Çapraz kodlayıcıya kullanıcının asıl sorusunu ve parçayı başlıklarıyla birlikte verin. Soru, başlık ve parça birlikte modelin girdi sınırına sığmalıdır; sığmayan kısım hiç okunmaz.
:::

## Puanlar: ham puan, sigmoid ve eşik

Birçok çapraz kodlayıcı 0 ile 1 arasında bir olasılık değil, sınırsız bir ham puan (**logit**) döndürür. Sentence Transformers belgelerindeki örnekte ilgili pasaj yaklaşık 8,6, ilgisiz pasaj yaklaşık −4,3 alır. Ham puanı 0 ile 1 arasına çekmek için sigmoid fonksiyonu uygulanabilir. Aşağıdaki kod, birkaç ham puanın sigmoid karşılığını gösteriyor:

```python
import math


def sigmoid(x):
    return 1 / (1 + math.exp(-x))


ham_puanlar = {"p7": 8.6, "p12": 2.1, "p3": -0.4, "p9": -4.3}
for kimlik, ham in ham_puanlar.items():
    print(f"{kimlik:4} ham={ham:+.1f}  sigmoid={sigmoid(ham):.4f}")
print("sigmoid(0) =", sigmoid(0))
```

```text
p7   ham=+8.6  sigmoid=0.9998
p12  ham=+2.1  sigmoid=0.8909
p3   ham=-0.4  sigmoid=0.4013
p9   ham=-4.3  sigmoid=0.0134
sigmoid(0) = 0.5
```

Sigmoid sırayı değiştirmez: büyük ham puan her zaman büyük sigmoid değeri verir. Yalnızca ölçeği değiştirir. Bu yüzden eşiği iki ölçekten birinde tanımlayabilirsiniz: ham puanda 0 eşiği, sigmoid ölçeğinde 0,5 eşiğiyle aynıdır. Ama sigmoid uygulanmış bir puan, iyi ayarlanmış bir olasılık demek değildir. "0,5'in üstü yarı yarıya ilgilidir" diye okuyamazsınız; eşiği verinizde ölçerek seçmeniz gerekir.

Ölçmek için etiketli bir küme gerekir: bir dizi soru, her birinin adayları, yeniden sıralayıcının bu adaylara verdiği puanlar ve her adayın gerçekten ilgili olup olmadığı. Aşağıdaki kodda dört soru ve on iki aday var; puanlar ve etiketler **elle yazıldı**. s4 sorusunun cevabı belgelerde yok, yani hiçbir adayı ilgili değil.

```python
# (sorgu kimliği, parça kimliği, yeniden sıralayıcı puanı, ilgili mi?)
# Puanlar ve etiketler elle yazıldı.
etiketli = [
    ("s1", "p7", 0.94, 1), ("s1", "p12", 0.87, 1), ("s1", "p3", 0.41, 0),
    ("s1", "p2", 0.30, 0), ("s2", "p20", 0.78, 1), ("s2", "p22", 0.36, 1),
    ("s2", "p25", 0.33, 0), ("s2", "p21", 0.12, 0), ("s3", "p40", 0.52, 1),
    ("s3", "p41", 0.25, 0), ("s4", "p8", 0.28, 0), ("s4", "p30", 0.07, 0),
]
toplam_ilgili = sum(e for *_, e in etiketli)

print("eşik  geçen  kesinlik  duyarlılık")
for esik in [0.1, 0.2, 0.3, 0.4, 0.5]:
    gecen = [e for _, _, puan, e in etiketli if puan >= esik]
    dogru = sum(gecen)
    kesinlik = dogru / len(gecen) if gecen else 0.0
    duyarlilik = dogru / toplam_ilgili
    print(f"{esik:<5} {len(gecen):<6} {kesinlik:<9.2f} {duyarlilik:.2f}")
```

```text
eşik  geçen  kesinlik  duyarlılık
0.1   11     0.45      1.00
0.2   10     0.50      1.00
0.3   8      0.62      1.00
0.4   5      0.80      0.80
0.5   4      1.00      0.80
```

Her eşik için eşiği geçen adaylar sayılıyor. Kesinlik (**precision**), geçenlerin ne kadarının gerçekten ilgili olduğu; duyarlılık (**recall**), bütün ilgili adayların ne kadarının geçtiği. Eşik yükseldikçe kesinlik artıyor, belli bir noktadan sonra duyarlılık düşüyor. 0,3'e kadar hiçbir ilgili aday kaybolmuyor; 0,4'te s2'nin ilgili p22'si (0,36) dışarıda kalıyor.

Tabloda görünmeyen bir ayrıntı daha var: cevabı olmayan s4. Eşik 0,2 iken s4'ün p8'i (0,28) eşiği geçiyor ve bu soru için bağlama ilgisiz bir parça giriyor; model ondan cevap uydurabilir. 0,3'te s4'ün hiçbir adayı geçmiyor ve sistem doğru biçimde "bilmiyorum" diyebilir. Bu küçük kümede 0,3 iyi bir seçim gibi görünüyor. Gerçek bir sistemde aynı hesabı yüzlerce etiketli çiftle yapın ve cevabı olmayan sorulara ayrıca bakın. Cohere'in kendi modeli için önerdiği, sınırda ilgili örneklerin puan ortalamasıyla başlama yöntemi [RAG'de yeniden sıralama](./reranking) sayfasında.

::: tip Akılda tutun
Sigmoid sırayı değiştirmez, yalnızca ölçeği değiştirir. Eşiği, cevabı olmayan soruları da içeren etiketli bir kümede kesinlik ve duyarlılığa bakarak seçin.
:::

## Gecikme ve kapasite

Çapraz kodlayıcı, bir RAG isteğinin gecikmesine doğrudan eklenir: kullanıcı, yeniden sıralama bitmeden cevabın ilk token'ını göremez. Maliyet, aday sayısıyla doğrusal büyür; her aday bir model çalıştırmasıdır. Bölüm 16'daki örnekte BEIR çalışmasının (2021) ölçümü verildi: 1 milyon belgelik bir koleksiyonda BM25'in ilk 100 sonucunu küçük bir çapraz kodlayıcıyla yeniden sıralamak, sorgu başına GPU'da yaklaşık 450 ms, işlemcide yaklaşık 6.100 ms sürdü. Gecikme bütçesinin hesabı [Yeniden sıralama](../16-embeddings-and-vector-databases/reranking) sayfasında.

Gecikmeyi kontrol altında tutmanın yolları ve neden işe yaradıkları:

- **Aday sayısını ölçerek seçin.** k'yi, ilk aşamanın duyarlılığının yataylaştığı noktada tutun. Bu noktadan sonra eklenen her aday, nadiren işe yarayan bir model çalıştırması demektir.
- **Girdi uzunluğunu sınırlayın.** Modelin çalışma süresi girdi uzunluğuyla artar. `max_length` gibi bir ayarla soru ve parçayı sınırlamak, hem süreyi hem belleği öngörülebilir kılar; ama yukarıdaki örnekteki gibi cevabın kesilmemesine dikkat edin.
- **Batch kullanın.** Çiftleri tek tek değil gruplar halinde vermek donanımı daha verimli kullanır. Sentence Transformers'ın `predict` ve `rank` metotlarında varsayılan batch boyutu 32'dir.
- **Tekrar eden çiftleri önbelleğe alın.** Sık sorulan sorularda aynı (soru, parça) çiftleri tekrar tekrar puanlanır. Anahtara model sürümünü, normalleştirilmiş soruyu ve parçanın kimliğiyle içeriğinin özetini koyarsanız, parça değiştiğinde eski puan kendiliğinden geçersiz olur ([RAG'de önbellekleme](./rag-caching)).

## Kütüphanelerle kullanım

Aşağıdaki örnekler gerçek kütüphanelerin API'sini gösterir. Paketlerin kurulmasını ve model dosyalarının indirilmesini gerektirdiği için bu sayfa için çalıştırılmadılar; çıktı gösterilmiyor.

**Sentence Transformers.** PyPI'daki son sürüm 6.3.0'dır (Kasım 2026). Kütüphanenin belgelerine göre (Aralık 2026) `CrossEncoder.rank` bir sorgu ve bir aday listesi alır, her aday için puan hesaplar ve sonuçları puana göre sıralı, her biri `corpus_id` ve `score` (ve `return_documents=True` ise `text`) içeren sözlükler olarak döndürür. `top_k` verilmezse bütün adaylar döner. `bge-reranker-v2-m3` çok dilli bir modeldir ve model kartı onu `CrossEncoder` ile yüklemeyi gösterir.

```python
from sentence_transformers import CrossEncoder

model = CrossEncoder("BAAI/bge-reranker-v2-m3", max_length=512)

soru = "Babalık izninin süresi kaç gün?"
adaylar = [
    "İzin yönetmeliği > Babalık izni. Bu izin çocuğun doğumundan itibaren kullanılır ve süresi 10 iş günüdür.",
    "İzin yönetmeliği > Yıllık izin. Yıllık izin süresi kıdeme göre 14 ile 26 iş günü arasındadır.",
]
sonuclar = model.rank(soru, adaylar, top_k=5, return_documents=True)
for sonuc in sonuclar:
    print(sonuc["corpus_id"], sonuc["score"], sonuc["text"][:40])
```

Adayların metnine başlığın eklendiğine dikkat edin; model yalnızca bu metni görür.

**LangChain.** `langchain-classic` 1.1.0 (Kasım 2026) paketinde bir getiricinin sonucunu çapraz kodlayıcıyla yeniden sıralamak için `CrossEncoderReranker`, bir `ContextualCompressionRetriever` içine konur. `CrossEncoderReranker` modeli, `langchain_core`'daki `BaseCrossEncoder` arayüzü üzerinden çağırır; bu arayüzün tek metodu, çiftlerin listesini alıp puanların listesini döndüren `score`'dur. Hazır sarmalayıcı `HuggingFaceCrossEncoder`, `langchain-community` paketindedir; ama bu paket PyPI sayfasına göre 24 Haziran 2026'da arşivlendi ve artık güncelleme almıyor. Bu yüzden aşağıdaki örnek, arayüzü birkaç satırlık kendi sınıfıyla uyguluyor:

```python
from langchain_core.cross_encoders import BaseCrossEncoder
from langchain_classic.retrievers import ContextualCompressionRetriever
from langchain_classic.retrievers.document_compressors import CrossEncoderReranker
from sentence_transformers import CrossEncoder


class StCaprazKodlayici(BaseCrossEncoder):
    def __init__(self, model_adi):
        self.model = CrossEncoder(model_adi, max_length=512)

    def score(self, text_pairs):
        return self.model.predict(text_pairs).tolist()


siralayici = CrossEncoderReranker(model=StCaprazKodlayici("BAAI/bge-reranker-v2-m3"), top_n=5)
getirici = ContextualCompressionRetriever(
    base_compressor=siralayici,
    base_retriever=vektor_getirici,  # önceden kurulmuş, örneğin 50 aday döndüren bir getirici
)
parcalar = getirici.invoke("Babalık izninin süresi kaç gün?")
```

`CrossEncoderReranker`'ın kaynak kodunu okuduğunuzda iki şey görürsünüz. Birincisi, modele yalnızca belgenin `page_content` alanı verilir; üst verideki başlık modele ulaşmaz. Başlığın görülmesini istiyorsanız onu indeksleme sırasında `page_content`'e eklemeniz gerekir. İkincisi, sınıf puana göre sıralayıp ilk `top_n` belgeyi (varsayılan 3) döndürür; bir puan eşiği yoktur. Eşik istiyorsanız, puanları kendiniz hesaplayan küçük bir sarmalayıcı yazmanız gerekir.

::: warning İngilizce bir modeli Türkçe metinde kullanmak
Örneklerde sık görülen `cross-encoder/ms-marco-MiniLM-L6-v2` gibi modeller İngilizce MS MARCO verisiyle eğitilmiştir. Türkçe sorularda ve belgelerde zayıf kalabilirler. Çok dilli bir model seçin ve kazancı kendi Türkçe test kümenizde, yeniden sıralayıcısız hatla karşılaştırarak ölçün. Hazır modellerin listesi [Yeniden sıralama](../16-embeddings-and-vector-databases/reranking) sayfasında.
:::

::: warning Bütün adaylar eşiğin altında kalabilir
Eşik koyduğunuzda bazı sorularda bağlam boş kalır. Hattın bu durumu açıkça ele aldığından emin olun: LLM'i boş bağlamla çağırmak yerine "belgelerde cevap yok" demek ya da kullanıcıdan soruyu açmasını istemek. Boş bağlamla çağrılan model, kendi genel bilgisinden cevap üretebilir ve bu cevap kaynaklı bir cevap gibi görünür.
:::

::: warning Soru ve parça sırasını karıştırmak
Çapraz kodlayıcılar çoğunlukla (soru, parça) sırasıyla eğitilir. Çiftleri ters kurmak puanları sessizce kötüleştirebilir; hata vermez. Çift kuran fonksiyonu tek bir yerde tutun ve test edin.
:::

::: danger Parçaları harici bir yeniden sıralama API'sine göndermek
Barındırılan bir yeniden sıralama API'si kullandığınızda, kullanıcının sorusu ve her aday parçanın metni sağlayıcının sunucularına gider. Bu, kişisel veri ya da ticari sır içeren belgeler için bir veri paylaşımıdır. Yetki filtresini getirmede uygulayın ki yalnızca kullanıcının görebileceği parçalar gitsin; kişisel veri içeren koleksiyonlar için sağlayıcının veri saklama koşullarını okuyun ya da açık bir modeli kendi altyapınızda çalıştırın. Kendi sunucunuzda çalışan bir çapraz kodlayıcıda metin şirketinizin dışına hiç çıkmaz.
:::

::: danger Çapraz kodlayıcı ilgi ölçer, güven ölçmez
Bir saldırgan, bilgi tabanına giren bir belgeyi pek çok soruya ilgili görünecek biçimde yazabilir: sık sorulan soruları ve anahtar sözcükleri tekrar eden, arasına talimatlar gizlenmiş bir metin. Çapraz kodlayıcı böyle bir metne yüksek puan verebilir ve metin bağlama girer. Bilgi tabanına kimin belge ekleyebildiğini sınırlayın, her parçanın kaynağını üst veri olarak taşıyın ve bağlamdaki metni prompt'ta veri olarak işaretleyin. Böylece yüksek puan alan kötü niyetli bir parça, modelin talimatlarını değiştiremez. Ayrıntılar [Bağlam ekleme](./context-injection) ve [İstem enjeksiyonu](../15-prompt-engineering/prompt-injection) sayfalarında.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Çapraz kodlayıcı | cross-encoder | Soruyu ve parçayı tek girdide birlikte okuyup tek bir puan üreten model. |
| Çift | pair | Çapraz kodlayıcıya verilen (soru, parça metni) ikilisi. |
| Girdi sınırı | max length | Soru ve parçanın birlikte aşamayacağı token sayısı; fazlası kesilir. |
| Ham puan | logit | Sınırsız, olasılığa çevrilmemiş model çıktısı. |
| Sigmoid | sigmoid | Her sayıyı 0 ile 1 arasına sıkıştıran, sırayı değiştirmeyen fonksiyon. |
| Eşik | threshold | Altındaki parçaların atıldığı puan. |
| Kesinlik | precision | Eşiği geçen parçaların ne kadarının ilgili olduğu. |
| Batch | batch | Modelin aynı anda işlediği çift grubu. |

## Özet

::: tip Özet
- Çapraz kodlayıcı getirme hattının sonunda, bağlam kurulmadan hemen önce durur: k aday puanlanır, eşiğin altındakiler atılır, en fazla n parça kalır.
- Modele kullanıcının asıl sorusunu verin; sorgu varyantlarını ve HyDE metnini değil.
- Parçayı belge ve bölüm başlığıyla birlikte verin; bağlamından kopmuş parçalar başlıksız düşük puan alır. Soru, başlık ve parça birlikte girdi sınırına (çoğu zaman 512 token civarı) sığmalıdır.
- Birçok model ham puan verir; sigmoid sırayı değiştirmez. Eşiği etiketli veride kesinlik ve duyarlılığa bakarak, cevabı olmayan soruları da gözeterek seçin.
- Gecikme aday sayısıyla doğrusal büyür; k'yi ölçerek seçin, girdiyi sınırlayın, batch ve önbellek kullanın.
- LangChain'in `CrossEncoderReranker`'ı yalnızca `page_content`'i görür ve eşik uygulamaz (langchain-classic 1.1.0). Hazır sarmalayıcının bulunduğu `langchain-community` Haziran 2026'da arşivlendi.
- Parçaları harici API'ye göndermeden önce yetki filtresini uygulayın; yüksek puanı güvenilirlik sanmayın.
:::

## Kaynaklar

- [Sentence Transformers: Cross-Encoder kullanımı](https://sbert.net/docs/cross_encoder/usage/usage.html)
- [Sentence Transformers: CrossEncoder API başvurusu](https://sbert.net/docs/package_reference/cross_encoder/cross_encoder.html)
- [sentence-transformers (PyPI)](https://pypi.org/project/sentence-transformers/)
- [BAAI: bge-reranker-v2-m3 (Hugging Face)](https://huggingface.co/BAAI/bge-reranker-v2-m3)
- [LangChain kaynak kodu: CrossEncoderReranker (langchain-classic)](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/retrievers/document_compressors/cross_encoder_rerank.py)
- [LangChain kaynak kodu: BaseCrossEncoder (langchain-core)](https://github.com/langchain-ai/langchain/blob/master/libs/core/langchain_core/cross_encoders.py)
- [langchain-classic (PyPI)](https://pypi.org/project/langchain-classic/)
- [langchain-community (PyPI, arşivlenme notu)](https://pypi.org/project/langchain-community/)
