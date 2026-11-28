---
title: Anlamsal arama (Semantic Search)
description: Anlamsal aramanın anahtar sözcük aramasından farkı, hazırlık ve sorgu aşamaları, Türkçe oyuncak bir derlemde anahtar sözcük araması ile sahte bir gömme fonksiyonuyla anlamsal aramanın karşılaştırılması, en iyi k sonuç ve eşik, sorgu-belge asimetrisi ve sorgu önekleri, anlamsal aramanın zayıf noktaları ve hibrit arama, değerlendirme, gizlilik ve erişim denetimi.
---

# Anlamsal arama (Semantic Search)

Bir müşteri destek sitesinin arama kutusuna "kargom gelmedi" yazıldığını düşünün. Sitede tam da bu durumu anlatan bir sayfa var: "Teslimat gecikmesi yaşanan siparişler için ne yapmalıyım?" Klasik bir arama motoru bu sayfayı bulamayabilir, çünkü iki metin hiçbir sözcüğü paylaşmıyor. Anlamsal arama, sözcüklerin birebir eşleşmesi yerine anlamların yakınlığına bakarak bu sayfayı bulur. Bu sayfada anlamsal aramanın nasıl çalıştığını küçük bir Türkçe örnekle baştan sona kuracak, anahtar sözcük aramasıyla karşılaştıracak ve neden çoğu zaman ikisinin birlikte kullanıldığını göreceksiniz.

::: info Bu konuda
- Anahtar sözcük araması ve anlamsal arama
- Hazırlık ve sorgu aşamaları
- Oyuncak bir derlemde iki arama türü
- En iyi k sonuç ve benzerlik eşiği
- Sorgu ile belge arasındaki asimetri
- Anlamsal aramanın zayıf noktaları ve hibrit arama
- Değerlendirme
- Gizlilik ve erişim denetimi
:::

## Anahtar sözcük araması ve anlamsal arama

Klasik arama motorları anahtar sözcük araması (**keyword search**) yapar: sorgudaki sözcüklerin hangi belgelerde geçtiğine bakar ve belgeleri, eşleşen sözcüklerin sayısına ve ne kadar nadir olduklarına göre sıralar. Bu iş için kullanılan ters indeks (**inverted index**) ve BM25 gibi puanlama yöntemleri [Tam metin araması](./full-text-search) ve [BM25](./bm25) konularında anlatılıyor. Anahtar sözcük araması hızlıdır, sonuçlarının nedeni açıktır (şu sözcük eşleşti) ve ürün kodu, kişi adı gibi birebir dizgileri çok iyi bulur.

Zayıf noktası, sözcük düzeyinde kalmasıdır. "Kargo" ile "teslimat", "şifre" ile "parola", "param yatmadı" ile "iade" arasındaki bağı bilmez. Türkçede bir de ek sorunu vardır: "kargom", "kargoyu", "kargonun" birebir karşılaştırmada üç farklı sözcüktür.

Anlamsal arama (**semantic search**) ise sorguyu ve belgeleri bir gömme modeliyle vektörlere çevirir ve sorguya anlamca en yakın belgeleri, vektörleri arasındaki benzerliğe göre bulur. Model, eğitim sırasında anlamca yakın metinlerin vektörlerini birbirine yaklaştırmayı öğrendiği için, ortak sözcük olmasa bile "kargom gelmedi" ile "teslimat gecikmesi" yakın vektörlere düşer. Benzerliğin nasıl ölçüldüğü [Kosinüs benzerliği](./cosine-similarity), anlamca yakınlığın sınırları [Anlamsal benzerlik](./semantic-similarity) konusunda anlatılıyor.

::: tip Akılda tutun
Anahtar sözcük araması sözcüklerin birebir eşleşmesine, anlamsal arama vektörlerin yakınlığına bakar. Biri yazımı, diğeri anlamı yakalar.
:::

## Hazırlık ve sorgu aşamaları

Anlamsal arama iki aşamada çalışır:

1. **Hazırlık (indeksleme):** Belgeler gerekirse parçalara (**chunks**) bölünür, her parça gömme modeliyle bir vektöre çevrilir ve vektörler, belgenin kimliği ve başlığı gibi üst verilerle (**metadata**) birlikte bir indekste saklanır. Bu iş bir kez yapılır; belgeler değiştikçe güncellenir. Uzun belgelerin parçalanması [Belge gömme vektörleri](./document-embeddings) konusunda anlatılıyor.
2. **Sorgu:** Her aramada yalnızca sorgu vektöre çevrilir. Sonra indeksteki vektörler arasından sorgu vektörüne en yakın k tanesi bulunur. İstenirse bu adaylar ikinci, daha dikkatli bir modelle yeniden sıralanır.

<VecSemanticSearchPipelineDiagram />

Bu ayrımın önemi hızdadır. Belge vektörlerini hesaplamak pahalıdır, ama bir kez yapılır. Sorgu anında yalnızca bir vektör hesaplanır ve geriye kalan iş, vektörleri karşılaştırmaktır. Vektörler önceden birim uzunluğa getirilirse bu karşılaştırma düz bir nokta çarpımıdır; [Vektör normalleştirme](./vector-normalization) sayfasına bakın.

## Oyuncak bir derlemde iki arama türü

Şimdi iki arama türünü aynı küçük derlem (**corpus**), yani belge koleksiyonu üzerinde kuralım. Sekiz kısa destek sayfası başlığı var. Önce anahtar sözcük araması: sorgudaki ve belgedeki sözcük kümelerinin kesişimini sayıyoruz.

`tr_kucuk` fonksiyonu Türkçeye özgü bir sorunu çözüyor: Python'un `lower()` metodu "I" harfini "i"ye çevirir, Türkçede ise "ı" olmalıdır; "İ" de "i" olmalıdır. `re.findall(r"[\w-]+", ...)` harf, rakam ve tire içeren dizileri sözcük olarak alır; böylece "XR-200" tek bir sözcük kalır. `heapq.nlargest(k, ...)` bir dizinin en büyük k öğesini, hepsini sıralamadan bulur.

```python
import heapq
import math
import re

belgeler = {
    "b1": "Teslimat gecikmesi yaşanan siparişler için ne yapmalıyım?",
    "b2": "Kargo takip numarası nasıl öğrenilir?",
    "b3": "Ürün iadesi ve para iadesi süreci",
    "b4": "Kartımdan iki kez ücret çekildi",
    "b5": "Şifremi unuttum, hesabıma giriş yapamıyorum",
    "b6": "Paket hasarlı veya ezik ulaştıysa",
    "b7": "Kampanya kodu nasıl kullanılır?",
    "b8": "XR-200 kulaklık kullanım kılavuzu",
}


def tr_kucuk(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


def sozcukler(metin):
    return re.findall(r"[\w-]+", tr_kucuk(metin))


def anahtar_sozcuk_ara(sorgu, k=3):
    sorgu_kumesi = set(sozcukler(sorgu))
    puanlar = {kimlik: len(sorgu_kumesi & set(sozcukler(metin))) for kimlik, metin in belgeler.items()}
    return [(p, kimlik) for p, kimlik in heapq.nlargest(k, ((p, kimlik) for kimlik, p in puanlar.items())) if p > 0]


for sorgu in ["kargom gelmedi", "param ne zaman yatar", "XR-200"]:
    print(f"{sorgu!r:24} → {anahtar_sozcuk_ara(sorgu)}")
```

```text
'kargom gelmedi'         → []
'param ne zaman yatar'   → [(1, 'b1')]
'XR-200'                 → [(1, 'b8')]
```

Her sonuç `(eşleşen sözcük sayısı, belge kimliği)` çiftidir; hiç eşleşmeyen belgeler `if p > 0` ile atılıyor. Üç sorgu üç farklı durumu gösteriyor:

- **"kargom gelmedi"** hiçbir şey bulamadı. "kargom" belgelerde geçmiyor ("Kargo" var ama ek farklı), "gelmedi" de geçmiyor.
- **"param ne zaman yatar"** b1'i buldu, ama yanlış bir nedenle: tek ortak sözcük "ne". Para iadesi sayfası (b3) hiç bulunamadı. "ne" gibi her yerde geçen sözcüklerin (**stop words**) ağırlığını düşürmek BM25 gibi yöntemlerin işidir; bu basit sayaç onu yapmıyor.
- **"XR-200"** doğru belgeyi birebir buldu. Anahtar sözcük aramasının en güçlü olduğu yer burası.

Şimdi anlamsal arama. Standart kütüphaneyle gerçek bir gömme modeli çalıştıramayız; gerçek modeller yüzlerce ya da binlerce boyutlu vektörler üretir ve sözcükler arasındaki ilişkileri milyonlarca metinden kendileri öğrenir. Bunun yerine aşağıda **sahte bir gömme fonksiyonu** kullanıyoruz: beş "kavram" boyutu (teslimat, iade, ödeme, hesap, hasar) ve her sözcük köküne hangi kavramlara ne kadar katkı yaptığını söyleyen, elle yazılmış küçük bir sözlük. Bir metnin vektörü, içindeki köklerin katkılarının toplamıdır; sonunda vektör birim uzunluğa getirilir. Bu fonksiyonun bütün "bilgisi" o sözlükten gelir; amaç yalnızca mekanizmayı göstermektir.

Aşağıdaki kod, önceki örneğin `import` satırlarını ve `belgeler`, `tr_kucuk`, `sozcukler` tanımlarını aynen kullanıyor; onların altına eklenerek çalıştırılır. `sozcuk.startswith(kok)` bir sözcüğün belirli bir kökle başlayıp başlamadığına bakar; "kargom" ve "kargoyu" ikisi de "kargo" köküyle başladığı için aynı katkıyı alır.

```python
kavramlar = ("teslimat", "iade", "ödeme", "hesap", "hasar")
kok_sozlugu = {
    "teslim": (1.0, 0, 0, 0, 0), "kargo": (1.0, 0, 0, 0, 0), "gecik": (0.9, 0, 0, 0, 0.1),
    "gelme": (0.8, 0, 0, 0, 0), "ulaş": (0.6, 0, 0, 0, 0), "sipariş": (0.6, 0.2, 0.2, 0, 0),
    "takip": (0.7, 0, 0, 0, 0), "paket": (0.6, 0, 0, 0, 0.2), "iade": (0, 1.0, 0.3, 0, 0),
    "para": (0, 0.6, 0.8, 0, 0), "yatar": (0, 0.5, 0.6, 0, 0), "ücret": (0, 0, 1.0, 0, 0),
    "kart": (0, 0, 0.9, 0, 0), "çekil": (0, 0, 0.7, 0, 0), "şifre": (0, 0, 0, 1.0, 0),
    "hesab": (0, 0, 0, 1.0, 0), "giriş": (0, 0, 0, 0.8, 0), "hasar": (0, 0.2, 0, 0, 1.0),
    "ezik": (0, 0, 0, 0, 0.9), "kırık": (0, 0.2, 0, 0, 1.0),
}


def sahte_gomme(metin):
    vektor = [0.0] * len(kavramlar)
    for sozcuk in sozcukler(metin):
        for kok, katki in kok_sozlugu.items():
            if sozcuk.startswith(kok):
                vektor = [v + k for v, k in zip(vektor, katki)]
    uzunluk = math.hypot(*vektor)
    return tuple(v / uzunluk for v in vektor) if uzunluk else None


indeks = {kimlik: sahte_gomme(metin) for kimlik, metin in belgeler.items()}
indeks = {kimlik: v for kimlik, v in indeks.items() if v is not None}
print("indekse giren belgeler:", sorted(indeks))


def anlamsal_ara(sorgu, k=3, esik=0.5):
    q = sahte_gomme(sorgu)
    if q is None:
        return []
    skorlar = ((math.fsum(a * b for a, b in zip(q, v)), kimlik) for kimlik, v in indeks.items())
    return [(round(s, 3), kimlik) for s, kimlik in heapq.nlargest(k, skorlar) if s >= esik]


for sorgu in ["kargom gelmedi", "param ne zaman yatar", "ürün kırık geldi", "XR-200"]:
    print(f"{sorgu!r:24} → {anlamsal_ara(sorgu)}")
```

```text
indekse giren belgeler: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6']
'kargom gelmedi'         → [(1.0, 'b2'), (0.993, 'b1')]
'param ne zaman yatar'   → [(0.917, 'b3'), (0.786, 'b4')]
'ürün kırık geldi'       → [(0.865, 'b6')]
'XR-200'                 → []
```

Programın akışı, yukarıdaki iki aşamanın aynısı:

- **Hazırlık:** `indeks` sözlüğü her belgenin vektörünü bir kez hesaplıyor. Vektörü `None` olan belgeler (sözlükte hiçbir kökü geçmeyenler) indekse alınmıyor; b7 ve b8 bu yüzden dışarıda kaldı.
- **Sorgu:** `anlamsal_ara` sorguyu aynı fonksiyonla vektöre çeviriyor, her belgeyle nokta çarpımını hesaplıyor (vektörler birim uzunlukta olduğu için bu kosinüs benzerliğidir), en büyük `k` skoru `heapq.nlargest` ile seçiyor ve eşiğin altındakileri atıyor.

Sonuçlar anahtar sözcük aramasıyla karşılaştırıldığında:

- **"kargom gelmedi"** artık iki teslimat sayfasını buluyor: kargo takip (b2) ve teslimat gecikmesi (b1). "kargom" sözcüğü "kargo" kökünden, "gelmedi" de "gelme" kökünden teslimat boyutuna katkı yaptı.
- **"param ne zaman yatar"** doğru sayfayı (b3, para iadesi) en üste koydu; ikinci sırada ödeme sayfası (b4) var. "ne" sözcüğü sözlükte olmadığı için hiçbir etki yapmadı.
- **"ürün kırık geldi"** hasarlı paket sayfasını (b6) buldu; "kırık" ile "hasarlı" arasında ortak sözcük yok.
- **"XR-200"** hiçbir şey bulamadı. Sahte modelimiz bu kodun ne olduğunu bilmiyor.

<VecKeywordVsSemanticDiagram />

Son satır önemli bir dersi abartarak gösteriyor. Gerçek bir gömme modeli "XR-200" için de bir vektör üretir ve çoğu zaman bir şeyler bulur; ama ürün kodları, sipariş numaraları, kişi adları ve nadir terimler gibi **birebir yazımın önemli olduğu** dizgilerde anlamsal arama, anahtar sözcük aramasından genellikle daha az güvenilirdir. Bu tür sorgular gerçek kullanımda sanıldığından sıktır.

::: tip Akılda tutun
Anlamsal arama eş anlamlıları, ekleri ve farklı ifadeleri yakalar; birebir kodları ve nadir adları kaçırabilir. Anahtar sözcük araması bunun tersidir.
:::

## En iyi k sonuç ve benzerlik eşiği

Anlamsal arama iki ayarla sonuç döndürür:

- **k**: en fazla kaç sonuç döneceği. Bir arama sayfası için 10, bir sonraki aşamaya aday toplamak için 50 ya da 100 olabilir.
- **Eşik**: bir sonucun gösterilmesi için gereken en düşük benzerlik.

k tek başına yetmez, çünkü anlamsal arama **her zaman** en yakın k belgeyi bulur, sorgu ne kadar alakasız olursa olsun. "Bugün hava nasıl?" sorgusu bir destek sitesinde de en yakın k sayfayı döndürür; bu sayfaların hiçbiri ilgili değildir. Eşik, "yeterince yakın bir şey yoksa hiçbir şey gösterme" demenin yoludur. Yukarıdaki kodda `esik=0.5` bu işi yapıyor: "kargom gelmedi" için k = 3 istendiği halde yalnızca iki sonuç döndü.

<VecSemanticSearchSpaceDiagram />

Eşiğin değeri gömme modeline özeldir; bir modelde iyi çalışan 0,5 başka bir modelde hiçbir şeyi ya da her şeyi eleyebilir. Eşiği etiketli örneklerle ölçerek seçmek [Anlamsal benzerlik](./semantic-similarity) sayfasında anlatılıyor.

Bir de hesap maliyeti var. Yukarıdaki kod, sorguyu indeksteki **her** vektörle karşılaştırıyor: 8 belge için 8 nokta çarpımı. 10 milyon belgede bu 10 milyon nokta çarpımı demektir. Bu kaba kuvvet (**brute force**) yöntemi her zaman doğru sonucu verir ve küçük derlemlerde yeterlidir; [Tam en yakın komşu araması](./exact-nearest-neighbor-search) konusunda anlatılıyor. Büyük derlemlerde ise küçük bir doğruluk kaybı karşılığında çok daha hızlı olan yaklaşık yöntemler kullanılır: [Yaklaşık en yakın komşu](./approximate-nearest-neighbor) ve [Vektör veritabanları](./vector-databases) konularına bakın.

::: warning Eşiksiz anlamsal arama her zaman bir şey bulur
Anlamsal arama "sonuç yok" demeyi bilmez; her sorgu için en yakın k belgeyi döndürür. Eşik koymazsanız, kapsam dışı sorulara alakasız sonuçlar gösterirsiniz. Bu sonuçlar başka bir sisteme (örneğin bir LLM'e) bağlam olarak veriliyorsa, alakasız bağlam yanlış cevaplara yol açabilir.
:::

## Sorgu ile belge arasındaki asimetri

Gerçek aramalarda sorgu ile belge birbirine benzemez. Sorgu kısadır: "kargom gelmedi", "iade süresi". Belge uzundur: birkaç paragraflık bir yardım sayfası. Sorgu çoğu zaman bir soru, belge ise o sorunun cevabıdır. Soru ile cevap aynı şeyi söylemez; aynı konudadır.

Sentence-Transformers belgeleri bu yüzden iki tür anlamsal aramayı ayırır:

- **Simetrik arama** (**symmetric search**): sorgu ile derlemdeki metinler yaklaşık aynı uzunlukta ve aynı miktarda içerik taşır. Örneğin bir soruya benzeyen başka soruları bulmak; "Kargom gelmedi" sorgusu için "Siparişim hala ulaşmadı" sorusunu bulmak gibi.
- **Asimetrik arama** (**asymmetric search**): kısa bir sorguyla (bir soru ya da birkaç anahtar sözcük) daha uzun ve cevap niteliğindeki metinler aranır.

Aynı belgeler, kullanılan modelin bu iki türden hangisine göre eğitildiğinin kritik olduğunu ve görevinize uygun modeli seçmeniz gerektiğini vurgular. Bazı modeller asimetriyi açıkça ele alır: sorgu ve belge için farklı önekler kullanılır. Örneğin `multilingual-e5-base` modelinin kartı, girdilere `query: ` ve `passage: ` öneklerinin eklenmesi gerektiğini, modelin bu şekilde eğitildiğini ve önekler olmadan başarımın düşeceğini yazar:

```text
sorgu tarafı : "query: kargom gelmedi"
belge tarafı : "passage: Teslimat gecikmesi yaşanan siparişler için ne yapmalıyım? ..."
```

Bu kurallar modelden modele değişir: bazı modeller önek istemez, bazıları farklı önekler ya da sorgu için ayrı bir talimat metni ister. Kullandığınız modelin kartını okumadan aramayı kurmayın. Sorgu ve belgeyi ayrı ayrı vektöre çeviren bu model yapısına çift kodlayıcı (**bi-encoder**) denir; [Çift kodlayıcılar](./bi-encoders) konusunda anlatılıyor. Bu yapının arama için ne kadar güçlü olabileceğini gösteren erken çalışmalardan biri, Karpukhin ve arkadaşlarının 2020 tarihli Dense Passage Retrieval (DPR) makalesidir: soruları ve pasajları ayrı ayrı vektöre çeviren basit bir çift kodlayıcı, açık alanlı soru cevaplamada ilk 20 sonuçta doğru pasajı bulma oranında Lucene-BM25 sistemini mutlak olarak yüzde 9 ile 19 arasında geçti.

::: warning İndeks ve sorgu için farklı model ya da ayar kullanmak
Belgeleri bir modelle, sorguları başka bir modelle (ya da aynı modelin başka bir sürümüyle) vektöre çevirirseniz, vektörler farklı uzaylarda olur ve benzerlik skorları anlamsızlaşır. Hata mesajı almazsınız, yalnızca sonuçlar kötüleşir. Aynı tuzak önekler için de geçerlidir: belgeleri `passage: ` önekiyle indeksleyip sorguyu öneksiz gönderirseniz başarım düşer. Model, sürüm ve önek bilgisini indeksin üst verisinde saklayın; modeli değiştirdiğinizde bütün indeksi yeniden oluşturun. Gömme vektörlerinin zamanla değişmesi [Gömme kayması](./embedding-drift) konusunda anlatılıyor.
:::

::: tip Akılda tutun
Sorgu kısa, belge uzundur; ikisi aynı şeyi değil aynı konuyu söyler. Bu asimetri için eğitilmiş bir model seçin ve modelin istediği önekleri her iki tarafta da kullanın.
:::

## Anlamsal aramanın zayıf noktaları ve hibrit arama

Anlamsal arama anahtar sözcük aramasının yerini tamamen almaz. Zayıf olduğu yerleri bilmek, doğru sistemi kurmanın ilk adımıdır:

- **Birebir dizgiler.** Ürün kodları, hata kodları, sipariş numaraları, kişi ve şirket adları. Kullanıcı "XR-200" yazdığında "XR-300" değil tam olarak "XR-200" istiyor.
- **Nadir ve alana özgü terimler.** Gömme modelinin eğitimde az gördüğü bir ilaç adı ya da şirket içi bir kısaltma, anlamsız bir yere düşebilir.
- **Olumsuzluk ve ince anlam farkları.** "Kargom gelmedi" ile "kargom geldi" çok yakın vektörlere düşebilir; [Anlamsal benzerlik](./semantic-similarity) sayfasındaki tuzaklara bakın.
- **Açıklanabilirlik.** Anahtar sözcük aramasında bir sonucun neden geldiği bellidir. Anlamsal aramada cevap yalnızca "vektörler yakındı"dır.

Bu yüzden pratikte iki yöntem çoğu zaman birlikte kullanılır. **Hibrit arama** (**hybrid search**), aynı sorgu için hem anahtar sözcük araması (çoğu zaman BM25) hem anlamsal arama yapar ve iki sonuç listesini birleştirir. Listeleri birleştirmenin yaygın bir yolu, puanlar yerine sıralara bakan [Karşılıklı sıra birleştirme](./reciprocal-rank-fusion) yöntemidir. Ayrıntılar [Hibrit arama](./hybrid-search) konusunda.

İkinci yaygın iyileştirme **yeniden sıralamadır** (**reranking**): ilk aşamada hızlı yöntemlerle 50-100 aday bulunur, sonra bu adaylar sorguyla birlikte okunarak daha yavaş ama daha isabetli bir modelle yeniden sıralanır. Bu model çoğu zaman bir çapraz kodlayıcıdır (**cross-encoder**). Ayrıntılar [Yeniden sıralama](./reranking) ve [Çapraz kodlayıcılar](./cross-encoders) konularında.

Anlamsal aramanın bugün en çok konuşulan kullanımlarından biri, bir LLM'e cevap üretmeden önce ilgili belgeleri bulup prompt'a eklemektir. Buna getirmeyle zenginleştirilmiş üretim (**retrieval-augmented generation**, RAG) denir; bu sayfadaki arama adımı, bir RAG sisteminin "getirme" yarısıdır. [RAG bölümünde](../17-retrieval-augmented-generation/) bu iki yarının nasıl birleştirildiği ayrıntılı anlatılıyor.

::: tip Akılda tutun
Anlamsal arama tek başına nadiren yeterlidir. Birebir dizgiler için anahtar sözcük aramasıyla birleştirin, isabet için ikinci aşamada yeniden sıralayın.
:::

## Değerlendirme

Bir arama sisteminin iyi çalışıp çalışmadığını tahminle değil ölçerek anlarsınız. Bunun için gerçek kullanıcı sorgularından oluşan bir küme hazırlanır ve her sorgu için hangi belgelerin doğru sonuç olduğu işaretlenir. Sonra en sık kullanılan ölçülerden biri hesaplanır: **k'de duyarlılık** (**recall@k**), yani doğru belgelerin ilk k sonuç içinde bulunma oranı. Örneğin 100 sorgunun 85'inde doğru belge ilk 5 sonuçta çıkıyorsa, 5'te duyarlılık 0,85'tir.

Aynı küme üç karar için de kullanılır: hangi gömme modelinin seçileceği, eşiğin nereye konacağı ve hibrit aramanın ya da yeniden sıralamanın gerçekten fayda sağlayıp sağlamadığı. Türkçe bir uygulama için bu kümenin Türkçe ve sizin alanınızdan olması önemlidir: genel İngilizce kıyaslama sonuçları, "kargom gelmedi" gibi eksiz ve konuşma diliyle yazılmış Türkçe sorgulardaki başarıyı göstermez. Değerlendirme yöntemleri [Gömme değerlendirmesi](./embedding-evaluation) konusunda anlatılıyor.

## Gizlilik ve erişim denetimi

::: danger Arama sonuçları erişim haklarını aşmamalı
Bir şirket içi arama sisteminde bütün belgeler tek bir indekse konduğunda, anlamsal arama her kullanıcıya, görmeye yetkisi olmayan belgeleri de "en yakın sonuç" olarak gösterebilir: maaş tabloları, hukuk yazışmaları, başka bir müşterinin talepleri. Her vektörle birlikte belgenin kime görünür olduğunu üst veri olarak saklayın ve aramayı her zaman kullanıcının yetkilerine göre filtreleyin. Filtreyi sonuçlar döndükten sonra değil, aramanın içinde uygulamak hem daha güvenli hem daha doğrudur; [Üst veri filtreleme](./metadata-filtering) konusuna bakın.
:::

::: danger Gömme vektörleri de hassas veridir
Bir metnin vektörü, metnin kendisi değildir; ama ondan çok şey sızdırabilir. Morris ve arkadaşlarının 2023 tarihli "Text Embeddings Reveal (Almost) As Much As Text" çalışması, vektörden metni yeniden kurmaya çalışan çok adımlı bir yöntemle 32 token'lık girdilerin %92'sini birebir geri elde etti ve klinik notlardan oluşan bir veri kümesinde tam adlar gibi kişisel bilgileri vektörlerden geri kazanabildiklerini gösterdi. Kişisel veri içeren metinlerin vektörlerini, metnin kendisiyle aynı özenle saklayın: erişim denetimi, şifreleme ve silme talepleri vektörler için de geçerlidir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Anlamsal arama | semantic search | Sorguya anlamca en yakın belgeleri vektör benzerliğiyle bulmak. |
| Anahtar sözcük araması | keyword search | Sorgudaki sözcüklerin belgelerde birebir geçişine dayalı arama. |
| Derlem | corpus | Aranan belgelerin koleksiyonu. |
| Parça | chunk | Uzun bir belgenin vektöre çevrilen bölümü. |
| Üst veri | metadata | Vektörle birlikte saklanan kimlik, başlık, yetki gibi bilgiler. |
| İndeks | index | Vektörlerin hızlı arama için saklandığı yapı. |
| En iyi k | top-k | Skoru en yüksek k sonuç. |
| Kaba kuvvet | brute force | Sorguyu her vektörle tek tek karşılaştırmak. |
| Simetrik / asimetrik arama | symmetric / asymmetric search | Sorgu ile belgenin benzer ya da farklı nitelikte olduğu arama. |
| Çift kodlayıcı | bi-encoder | Sorguyu ve belgeyi ayrı ayrı vektöre çeviren model. |
| Hibrit arama | hybrid search | Anahtar sözcük araması ile anlamsal aramayı birleştirmek. |
| Yeniden sıralama | reranking | İlk aşama adaylarını daha isabetli bir modelle yeniden sıralamak. |
| k'de duyarlılık | recall@k | Doğru belgelerin ilk k sonuç içinde bulunma oranı. |
| Getirmeyle zenginleştirilmiş üretim | retrieval-augmented generation (RAG) | Bulunan belgeleri LLM'e bağlam olarak vermek. |

## Özet

::: tip Özet
- Anlamsal arama sorguyu ve belgeleri vektörlere çevirir ve vektör benzerliğine göre sıralar; "kargom gelmedi" ile "teslimat gecikmesi" ortak sözcük olmadan eşleşir.
- Hazırlık aşamasında belgeler bir kez vektöre çevrilip indekslenir; sorgu anında yalnızca sorgu vektöre çevrilir ve en yakın k vektör bulunur.
- Anlamsal arama her zaman bir şey bulur; alakasız sonuçları elemek için modele özel bir eşik gerekir.
- Sorgu kısa, belge uzundur; asimetrik arama için eğitilmiş bir model seçin ve modelin istediği önekleri (`query: `, `passage: ` gibi) iki tarafta da kullanın.
- Ürün kodları, adlar ve nadir terimlerde anahtar sözcük araması daha güvenilirdir; pratikte ikisi hibrit aramada birleştirilir ve sonuçlar yeniden sıralanır.
- Sistemi kendi dilinizde ve alanınızda hazırlanmış sorgularla, örneğin k'de duyarlılıkla ölçün.
- Arama erişim yetkilerine göre filtrelenmeli; vektörler de metin kadar hassas veridir.
:::

## Kaynaklar

- [Sentence-Transformers belgeleri: Semantic Search (simetrik ve asimetrik arama)](https://sbert.net/examples/sentence_transformer/applications/semantic-search/README.html)
- [Hugging Face: intfloat/multilingual-e5-base model kartı](https://huggingface.co/intfloat/multilingual-e5-base)
- [Morris ve arkadaşları (2023): Text Embeddings Reveal (Almost) As Much As Text (arXiv)](https://arxiv.org/abs/2310.06816)
- [Karpukhin ve arkadaşları (2020): Dense Passage Retrieval for Open-Domain Question Answering (arXiv)](https://arxiv.org/abs/2004.04906)
