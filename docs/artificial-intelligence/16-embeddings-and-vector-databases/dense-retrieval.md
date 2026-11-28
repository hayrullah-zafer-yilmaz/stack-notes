---
title: Yoğun getirme (Dense Retrieval)
description: Yoğun getirmenin tanımı, soruyu ve pasajları aynı gömme uzayına koyan iki kodlayıcı, DPR (2020) ve BM25'e göre kazançları, batch içi negatifler ve zor negatiflerle eğitim, Python'da oyuncak bir yoğun getirici, nadir terimler ve alan dışı veride zayıflıklar (BEIR, 2021), ColBERT'in geç etkileşimi, tuzaklar ve gizlilik.
---

# Yoğun getirme (Dense Retrieval)

Bir arama kutusuna "teslimat parası ne kadar?" yazdığınızı düşünün. Doğru cevap "Kargo ücreti sipariş tutarına göre hesaplanır." cümlesidir, ama iki metinde ortak tek bir sözcük yoktur. Sözcük eşleştiren klasik bir arama motoru bu belgeyi bulamaz. Yoğun getirme bu sorunu, soruyu ve belgeleri anlamlarını taşıyan vektörlere çevirip vektörleri karşılaştırarak çözer. Bu sayfada yöntemin nasıl çalıştığını, nasıl eğitildiğini, nerede parladığını ve nerede tökezlediğini göreceksiniz.

::: info Bu konuda
- Getirme nedir, "yoğun" ne demektir?
- İki kodlayıcı: soruyu ve pasajları aynı uzaya koymak
- Python'da oyuncak bir yoğun getirici
- Eğitim: pozitifler, batch içi negatifler, zor negatifler
- DPR'nin (2020) sonuçları ve maliyeti
- Güçlü ve zayıf yanlar: eş anlamlılar, nadir terimler, alan dışı veri
- ColBERT ve geç etkileşim
- Tuzaklar ve gizlilik
:::

## Getirme nedir, "yoğun" ne demektir?

Getirme (**retrieval**), büyük bir belge koleksiyonundan bir sorguyla ilgili birkaç belgeyi bulup sıralı olarak döndürmektir. Bir yardım merkezinde binlerce makale, bir şirket arşivinde milyonlarca e-posta olabilir. Kullanıcı ise yalnızca en ilgili 5 ya da 10 sonucu görmek ister. Yapay zeka uygulamalarında getirilen belgeler çoğu zaman bir LLM'e bağlam olarak verilir; bu kullanım [RAG'de yoğun getirme](../17-retrieval-augmented-generation/dense-retrieval) konusunda anlatılıyor.

Getirme yöntemlerini, metni nasıl temsil ettiklerine göre iki aileye ayırabiliriz:

- **Seyrek (sparse) getirme:** Metin, sözlükteki her sözcük için bir sayı tutan çok uzun bir vektörle temsil edilir. Bir belgede geçmeyen sözcüklerin sayısı sıfırdır, bu yüzden sayıların neredeyse hepsi sıfırdır. Eşleşme, sorgu ile belgenin ortak sözcükleri üzerinden kurulur. Ayrıntılar [Seyrek getirme](./sparse-retrieval) ve [BM25](./bm25) konularında.
- **Yoğun (dense) getirme:** Metin, bir gömme modeli (**embedding model**) tarafından birkaç yüz ya da birkaç bin boyutlu kısa bir vektöre çevrilir. Bu vektördeki sayıların hemen hepsi sıfırdan farklıdır; bu yüzden "yoğun" denir. Tek tek boyutların bir sözcüğe karşılık gelmesi gerekmez; anlam bütün boyutlara dağılmıştır. Yoğun vektörlerin kendisi [Yoğun gömme vektörleri](./dense-embeddings) konusunda anlatılıyor.

Yoğun getirmenin temel fikri basittir: anlamca yakın metinlerin vektörleri birbirine yakın olsun. O zaman "sorguya en yakın belgeleri bul" sorusu, "sorgu vektörüne en yakın vektörleri bul" sorusuna dönüşür. Bu ikinci soru [En yakın komşu araması](./nearest-neighbor-search) konusunun ve vektör veritabanlarının işidir.

::: tip Akılda tutun
Seyrek getirme sözcükleri, yoğun getirme anlamı eşleştirmeye çalışır. Yoğun getirmede arama, sorgu vektörüne en yakın belge vektörlerini bulmaya dönüşür.
:::

## Fikir: soruyu ve pasajları aynı uzaya koymak

Yoğun getirmeyi geniş çapta yaygınlaştıran çalışma, 2020'de yayımlanan "Dense Passage Retrieval for Open-Domain Question Answering" makalesidir (Karpukhin ve arkadaşları, EMNLP 2020). Yöntemin kısa adı DPR'dir. Kurulum şöyleydi:

- İngilizce Wikipedia, her biri 100 sözcüklük pasajlara (**passage**) bölündü; toplam 21.015.324 pasaj çıktı.
- İki ayrı BERT-base modeli kullanıldı: biri soruları, diğeri pasajları kodlar. Her model metni 768 boyutlu bir vektöre çevirir; vektör olarak BERT'in `[CLS]` token'ının çıktısı alınır. BERT ve `[CLS]` token'ı [BERT mimarisi](../10-large-language-models/bert-architecture) konusunda anlatıldı.
- Bir soru ile bir pasaj arasındaki benzerlik, iki vektörün nokta çarpımıdır (**dot product**): karşılıklı sayıları çarpıp toplamak. Formül ve sezgisi [Nokta çarpımı benzerliği](./dot-product-similarity) konusunda.

<VecDenseRetrievalPipelineDiagram />

Yöntemin iki yarısı vardır. **Çevrimdışı** yarıda bütün pasajlar bir kez kodlanır ve vektörleri bir indekse yazılır. DPR bunun için FAISS kütüphanesini kullandı ([FAISS](./faiss)). **Sorgu anında** yalnızca soru kodlanır ve indeksten, soru vektörüyle nokta çarpımı en büyük olan k pasaj istenir.

Bu ayrım yöntemin hızının kaynağıdır. 21 milyon pasajı her soruda yeniden kodlamak imkansız olurdu; ama pasaj vektörleri soruya bağlı olmadığı için önceden hesaplanabilir. Makale bunu açıkça yazar: benzerlik fonksiyonunun "ayrıştırılabilir" olması gerekir, yani soru tarafı ile pasaj tarafı ayrı ayrı hesaplanıp en sonda birleştirilebilmelidir. Soruyu ve pasajı ayrı kodlayan bu yapıya çift kodlayıcı (**bi-encoder**) denir; mimarisi [Çift kodlayıcılar](./bi-encoders) konusunda ayrıntılı anlatılıyor.

::: tip Akılda tutun
Yoğun getirmede pasajlar önceden, bir kez kodlanır; sorgu anında yalnızca soru kodlanır. Bu, soru ile pasajın ayrı ayrı kodlanabilmesi sayesinde mümkündür.
:::

## Oyuncak bir yoğun getirici

Gerçek bir gömme modeli yüz milyonlarca parametreli bir sinir ağıdır ve standart kütüphaneyle çalıştırılamaz. Bu yüzden aşağıdaki kod, yalnızca fikri göstermek için elle yazılmış **sahte** bir kodlayıcı kullanıyor. Vektörün 5 boyutu var ve her boyuta bir ad verdik: teslimat, para, hesap, iade ve cihaz. Gerçek modellerde yüzlerce ya da binlerce boyut vardır, bunlar veriden öğrenilir ve tek tek boyutların böyle okunabilir adları olmaz.

Sahte kodlayıcı, metindeki her sözcüğü küçük bir "kavram sözlüğünde" arar. "kargo" ve "teslimat" aynı vektöre, "ücret" ve "para" başka bir aynı vektöre gider. Gerçek bir modelin eğitimle öğrendiği "eş anlamlılar yakın olsun" bilgisini burada biz elle yazıyoruz. Bulunan vektörler toplanır, sonra vektörün boyu 1 olacak şekilde normalleştirilir (her sayı vektörün uzunluğuna bölünür; ayrıntılar [Vektör normalleştirme](./vector-normalization) konusunda).

```python
import math
import re

eksenler = ["teslimat", "para", "hesap", "iade", "cihaz"]
kavramlar = {
    "kargo": [1.0, 0.0, 0.0, 0.0, 0.0], "teslimat": [1.0, 0.0, 0.0, 0.0, 0.0],
    "gönderi": [0.9, 0.0, 0.0, 0.2, 0.0], "paket": [0.8, 0.0, 0.0, 0.1, 0.0],
    "ücret": [0.0, 1.0, 0.0, 0.0, 0.0], "para": [0.0, 1.0, 0.0, 0.0, 0.0],
    "fiyat": [0.0, 0.9, 0.0, 0.0, 0.0], "ödeme": [0.0, 0.9, 0.1, 0.0, 0.0],
    "şifre": [0.0, 0.0, 1.0, 0.0, 0.0], "parola": [0.0, 0.0, 1.0, 0.0, 0.0],
    "giriş": [0.0, 0.0, 0.8, 0.0, 0.0], "iade": [0.2, 0.1, 0.0, 1.0, 0.0],
    "pil": [0.0, 0.0, 0.0, 0.0, 1.0], "batarya": [0.0, 0.0, 0.0, 0.0, 1.0],
}


def tr_kucuk(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


def sahte_kodlayici(metin):
    vektor = [0.0] * len(eksenler)
    for sozcuk in re.findall(r"\w+", tr_kucuk(metin)):
        for kok, v in kavramlar.items():
            if sozcuk.startswith(kok):
                vektor = [a + b for a, b in zip(vektor, v)]
    boy = math.sqrt(sum(x * x for x in vektor))
    return [x / boy for x in vektor] if boy else vektor


def nokta(a, b):
    return sum(x * y for x, y in zip(a, b))


belgeler = {
    "b1": "Kargo takibi için sipariş numaranızı girin.",
    "b2": "Kargo ücreti sipariş tutarına göre hesaplanır.",
    "b3": "İade için ürünü kargo ile geri gönderin.",
    "b4": "Şifrenizi unuttuysanız giriş sayfasından yeni şifre isteyin.",
    "b5": "XR-7741 modelinin pil ömrü yaklaşık on saattir.",
    "b6": "XR-7714 modelinin pil ömrü yaklaşık altı saattir.",
}
belge_vektorleri = {k: sahte_kodlayici(m) for k, m in belgeler.items()}


def yogun_getir(sorgu, k=2):
    q = sahte_kodlayici(sorgu)
    puanlar = sorted(((nokta(q, v), kimlik) for kimlik, v in belge_vektorleri.items()), reverse=True)
    return [(kimlik, round(p, 3)) for p, kimlik in puanlar[:k] if p > 0]


for kimlik, v in belge_vektorleri.items():
    print(kimlik, [round(x, 2) for x in v])
print()
print(yogun_getir("Teslimat parası ne kadar?"))
print(yogun_getir("Parolamı hatırlamıyorum"))
print(yogun_getir("XR-7741 batarya"))
```

```text
b1 [1.0, 0.0, 0.0, 0.0, 0.0]
b2 [0.71, 0.71, 0.0, 0.0, 0.0]
b3 [0.87, 0.04, 0.0, 0.5, 0.0]
b4 [0.0, 0.0, 1.0, 0.0, 0.0]
b5 [0.0, 0.0, 0.0, 0.0, 1.0]
b6 [0.0, 0.0, 0.0, 0.0, 1.0]

[('b2', 1.0), ('b1', 0.707)]
[('b4', 1.0)]
[('b6', 1.0), ('b5', 1.0)]
```

Kod iki aşamada çalışıyor. Önce `belge_vektorleri` sözlüğü bütün belgeleri bir kez kodluyor; bu, DPR'deki çevrimdışı indekslemenin karşılığı. Sonra `yogun_getir` yalnızca sorguyu kodluyor, her belge vektörüyle nokta çarpımını alıyor ve en büyük puanlı k belgeyi döndürüyor. Puanı sıfır olan belgeler, hiçbir ortak kavram taşımadıkları için sonuca alınmıyor.

`tr_kucuk` fonksiyonu Türkçeye özgü bir sorunu çözüyor. Python'un `lower()` metodu "İ" harfini "i" yerine iki karakterlik bir diziye çevirir ve "İade" sözcüğü "iade" ile eşleşmez. Bu tuzak [Tam metin araması](./full-text-search) konusunda ayrıntılı anlatılıyor.

Sonuçlardan üç ders çıkıyor:

1. **"Teslimat parası ne kadar?"** sorusu ile b2 arasında hiç ortak sözcük yok, ama b2 tam puanla (1,0) birinci geldi. "teslimat" ile "kargo" aynı yöne, "para" ile "ücret" aynı yöne bakıyor. Yoğun getirmenin asıl gücü budur. b1 de (0,707) geldi, çünkü o da teslimatla ilgili; ama para ekseninde değeri yok.
2. **"Parolamı hatırlamıyorum"** sorusu "şifre" sözcüğünü içermediği halde b4'ü buldu, çünkü "parola" ve "şifre" aynı vektöre gidiyor.
3. **"XR-7741 batarya"** sorusunda yöntem çöktü. Kodlayıcı "xr" ve "7741" parçalarını tanımıyor; geriye yalnızca "batarya" kalıyor. b5 ve b6 aynı vektöre sahip ve ikisi de 1,0 aldı. Sıralamada b6'nın önde olması yalnızca kimliklerin alfabetik sırasından geliyor; yani yanlış ürün birinci geldi. Sözcük eşleştiren bir yöntem ise "7741" terimini yalnızca b5'te bulur ve doğru belgeyi hemen getirir.

Bu son durum oyuncak bir abartma değildir. Gerçek gömme modelleri de ürün kodlarını, sipariş numaralarını, kişi adlarını ve az görülen teknik terimleri iyi ayırt edemeyebilir. Aşağıda bunu ölçen çalışmaları göreceksiniz.

::: tip Akılda tutun
Yoğun getirme eş anlamlıları ve farklı ifade edilmiş soruları yakalar. Ama tam yazımı önemli olan nadir terimlerde (kodlar, adlar, numaralar) sözcük eşleştirmeden kötü olabilir.
:::

## Model nasıl eğitilir? Pozitifler ve negatifler

Hazır bir BERT modelinin vektörleri arama için iyi değildir; bunu Sentence-BERT çalışması göstermişti ([BERT mimarisi](../10-large-language-models/bert-architecture) konusunun sonunda). Modelin, "ilgili soru-pasaj çiftleri yakın, ilgisizler uzak olsun" diye ayrıca eğitilmesi gerekir. DPR makalesi bunu bir **metrik öğrenme** (**metric learning**) problemi olarak tanımlar: amaç, ilgili çiftlerin daha yüksek benzerlik aldığı bir vektör uzayı kurmaktır.

Her eğitim örneğinde bir soru, bir pozitif (**positive**) pasaj, yani doğru cevabı içeren pasaj, ve birkaç negatif (**negative**) pasaj, yani ilgisiz pasajlar bulunur. Model, pozitif pasajın puanını negatiflerin puanlarına göre yükseltmeye çalışır. Kullanılan kayıp fonksiyonu (**loss function**), modelin ne kadar yanıldığını ölçen sayıdır:

```text
kayıp = −log( e^sim(s, p+) / ( e^sim(s, p+) + Σ e^sim(s, p−) ) )
```

Formülü parça parça okuyalım. `sim(s, p)` soru ile pasajın nokta çarpımıdır. `e^x`, puanları pozitif sayılara çevirir ve büyük puanı daha da büyütür. Kesir, pozitif pasajın bütün pasajlar arasındaki "payıdır" ve 0 ile 1 arasında bir sayıdır; bu işleme softmax denir ([Softmax](../10-large-language-models/softmax)). Logaritma (`log`), bir sayının e tabanına göre kaçıncı kuvvet olduğunu söyler; 1'in logaritması 0'dır, 1'den küçük sayıların logaritması negatiftir. Baştaki eksi işaretiyle birlikte: pozitifin payı 1'e yaklaştıkça kayıp 0'a iner, pay küçüldükçe kayıp büyür.

### Batch içi negatifler

Negatifleri nereden bulacağız? Koleksiyondaki neredeyse her pasaj bir soru için ilgisizdir, ama her soru için ayrıca negatif pasaj kodlamak pahalıdır. DPR'nin kullandığı hile, batch içi negatiflerdir (**in-batch negatives**). Bir batch'te, yani aynı anda işlenen örnek grubunda, B soru ve onların B doğru pasajı vardır. Bir sorunun doğru pasajı, batch'teki diğer bütün sorular için negatif olarak kullanılır. B × B'lik bir benzerlik matrisi çıkar: köşegendeki hücreler pozitif, geri kalanlar negatiftir. Böylece ek bir pasaj kodlamadan her soru B − 1 negatif kazanır.

<VecInBatchNegativesDiagram />

Aşağıdaki kod 3 soruluk bir batch için bu matrisi ve kaybı hesaplıyor. Vektörler yine elle yazılmış 3 boyutlu oyuncak vektörlerdir.

```python
import math

sorular = {
    "s1": [0.9, 0.1, 0.0],
    "s2": [0.1, 0.9, 0.1],
    "s3": [0.0, 0.2, 0.9],
}
dogru_pasajlar = {
    "p1": [0.8, 0.2, 0.1],
    "p2": [0.2, 0.8, 0.0],
    "p3": [0.1, 0.1, 0.9],
}


def nokta(a, b):
    return sum(x * y for x, y in zip(a, b))


def kayip(soru, pozitif, negatifler):
    puanlar = [nokta(soru, pozitif)] + [nokta(soru, n) for n in negatifler]
    payda = sum(math.exp(p) for p in puanlar)
    return -math.log(math.exp(puanlar[0]) / payda)


pasaj_listesi = list(dogru_pasajlar.values())
print("Benzerlik matrisi S (satır: soru, sütun: pasaj)")
for ad, s in sorular.items():
    print(ad, [round(nokta(s, p), 2) for p in pasaj_listesi])
print()

toplam = 0.0
for i, (ad, s) in enumerate(sorular.items()):
    pozitif = pasaj_listesi[i]
    negatifler = pasaj_listesi[:i] + pasaj_listesi[i + 1:]
    k = kayip(s, pozitif, negatifler)
    toplam += k
    print(f"{ad}: kayıp = {k:.3f}")
print(f"ortalama kayıp = {toplam / 3:.3f}")
print()

zor_negatif = [0.85, 0.15, 0.05]
print(f"s1, yalnızca batch içi negatiflerle : {kayip(sorular['s1'], pasaj_listesi[0], pasaj_listesi[1:]):.3f}")
print(f"s1, bir zor negatif eklenince      : {kayip(sorular['s1'], pasaj_listesi[0], pasaj_listesi[1:] + [zor_negatif]):.3f}")
```

```text
Benzerlik matrisi S (satır: soru, sütun: pasaj)
s1 [0.74, 0.26, 0.1]
s2 [0.27, 0.74, 0.19]
s3 [0.13, 0.16, 0.83]

s1: kayıp = 0.764
s2: kayıp = 0.789
s3: kayıp = 0.697
ortalama kayıp = 0.750

s1, yalnızca batch içi negatiflerle : 0.764
s1, bir zor negatif eklenince      : 1.159
```

Matrisin her satırı bir sorunun bütün pasajlara verdiği puanlardır. Köşegendeki değerler (0,74, 0,74, 0,83) satırlarının en büyüğü, yani model zaten iyi durumda. Döngü, her soru için kendi pasajını pozitif, diğer ikisini negatif alıyor; `pasaj_listesi[:i] + pasaj_listesi[i + 1:]` ifadesi i numaralı pasaj dışındaki bütün pasajları verir. Kayıplar 0,7 civarında. Eğitim, modelin ağırlıklarını bu ortalama kaybı düşürecek yönde değiştirir.

### Zor negatifler

Batch içi negatifler çoğu zaman kolaydır: "şifre sıfırlama" sorusu için "kargo ücreti" pasajını ayırt etmek zor değildir. Model asıl şeyi, soruya çok benzeyen ama cevabı içermeyen pasajlardan öğrenir. Bunlara zor negatif (**hard negative**) denir. DPR, zor negatifleri BM25 ile buldu: soruyla en çok sözcük paylaşan ama cevabı içermeyen pasajlar.

Kodun son iki satırı bunu gösteriyor. `zor_negatif` vektörü s1'e çok benziyor; s1 ile nokta çarpımı 0,78, yani doğru pasajın 0,74'lük puanından bile yüksek. Bu negatif eklenince s1'in kaybı 0,764'ten 1,159'a çıkıyor. Kayıp ne kadar büyükse, eğitim modeli o kadar güçlü düzeltir.

DPR makalesindeki deney (Natural Questions geliştirme kümesi, ilk 20 sonuçta doğru cevabın bulunma oranı) bu iki fikrin etkisini ölçtü:

| Eğitim düzeni | İlk 20'de doğruluk |
| --- | --- |
| Her soruya ayrı 7 negatif, batch içi değil | %63,1 |
| Batch içi, 7 negatif | %69,1 |
| Batch içi, 127 negatif | %73,0 |
| Batch içi 127 negatif + batch başına 128 BM25 zor negatifi | %78,0 |

Batch büyüdükçe doğruluk düzenli olarak arttı. Her soruya bir BM25 zor negatifi eklemek sonucu belirgin biçimde iyileştirdi, ama makaleye göre iki tane eklemek ek bir kazanç getirmedi. En iyi model, batch içi negatiflere ek olarak soru başına bir BM25 negatifi kullandı.

::: tip Akılda tutun
Yoğun getirme modeli pozitif ve negatif pasajlarla eğitilir. Batch içi negatifler ucuzdur; asıl öğretici olanlar soruya benzeyen ama cevabı içermeyen zor negatiflerdir.
:::

## DPR'nin sonuçları ve maliyeti

Makalenin ana sonucu, beş soru-cevap veri kümesinde BM25'le karşılaştırmaydı. Yazarlara göre yoğun getirici, ilk 20 pasajda doğru cevabı bulma oranında güçlü bir Lucene-BM25 sistemini mutlak olarak %9 ile %19 arasında geçti. Natural Questions'ta bu oran BM25 ile %59,1, DPR ile %78,4'tü.

Bir istisna vardı: SQuAD veri kümesinde BM25 daha iyiydi (%68,8'e karşı %63,2). Makale iki neden öne sürer. SQuAD'da sorular pasaj okunduktan sonra yazılmıştır, bu yüzden soru ile pasaj arasında sözcük örtüşmesi çok yüksektir ve bu BM25'e açık bir avantaj verir. Ayrıca veri yalnızca 500 küsur Wikipedia makalesinden gelir. Makale bazı durumlarda BM25 ile DPR'yi birleştirmenin sonucu daha da iyileştirdiğini de bildirir; bu birleştirme fikri [Hibrit arama](./hybrid-search) ve [Karşılıklı sıra birleştirme](./reciprocal-rank-fusion) konularında.

Maliyet tarafında makale ilginç sayılar verir:

- **Sorgu hızı:** FAISS'in bellek içi indeksiyle DPR saniyede 995 soru işleyip her biri için 100 pasaj döndürdü. Lucene'deki BM25, işlemcinin iş parçacığı başına saniyede 23,7 soru işledi.
- **İndeksleme:** 21 milyon pasajın vektörlerini hesaplamak 8 GPU ile yaklaşık 8,8 saat, FAISS indeksini kurmak tek sunucuda 8,5 saat sürdü. Lucene ile ters indeks kurmak toplam yaklaşık 30 dakikaydı.

Yani yoğun getirme sorgu anında hızlı olabilir, ama indeksleme ve model değişikliği pahalıdır. Gömme modelini değiştirdiğinizde bütün koleksiyonu yeniden kodlamanız gerekir.

## Güçlü ve zayıf yanlar

DPR makalesinin ekindeki nitel inceleme farkı güzel özetler: BM25 gibi yöntemler seçici anahtar sözcüklere ve ifadelere duyarlıdır, ama sözcük değişimlerini ve anlam ilişkilerini yakalayamaz. DPR anlamı iyi temsil eder, ama nadir geçen belirgin ifadeleri temsil etmekte yetersiz kalabilir.

İkinci önemli soru, bir modelin eğitildiği alanın dışında ne kadar iyi çalıştığıdır. 2021'de yayımlanan BEIR çalışması (Thakur ve arkadaşları, NeurIPS 2021 veri kümeleri ve kıyaslama testleri bölümü) bunu ölçmek için tıp, finans, haber, bilim ve tartışma gibi farklı alanlardan 18 veri kümesi topladı ve modelleri hiç ek eğitim yapmadan, yani örneksiz (**zero-shot**) olarak değerlendirdi. Bulguları:

- BM25, alan dışı genelleme için güçlü bir taban çizgisi (**baseline**) çıktı ve daha karmaşık birçok yöntemi genellikle geçti. Microsoft'un yayımladığı büyük bir arama veri kümesi olan MS MARCO'da, yani modellerin çoğunun eğitildiği alanda, BM25 sinir ağı yöntemlerinin 7 ile 18 puan gerisindeydi; alan değişince tablo tersine döndü.
- Yoğun modeller bazı veri kümelerinde iyi, ama birçoğunda BM25'ten belirgin biçimde kötüydü. Özellikle eğitim verisinden çok farklı alanlarda (biyomedikal BioASQ) ya da farklı görevlerde (tartışma getirme, Touché-2020) zorlandılar.
- DPR (dört soru-cevap veri kümesiyle eğitilmiş sürümü), MS MARCO ile eğitilmemiş tek modeldi. Ortalamada BM25'ten %47,7 daha kötüydü ve genellemede en kötü sonucu verdi.
- En iyi ortalama sonuçları, BM25'in ilk 100 sonucunu bir çapraz kodlayıcıyla yeniden sıralayan sistem ve ColBERT verdi; ama ikisi de en yavaş yöntemlerdi. Yeniden sıralama [Yeniden sıralama](./reranking) konusunda.

Bu sonuçlar 2021'in modelleriyle elde edildi. O günden bu yana gömme modelleri çok daha büyük ve çeşitli verilerle eğitiliyor ve alan dışı başarıları arttı. Güncel modelleri karşılaştırmak için kullanılan kıyaslama testleri [Gömme vektörlerini değerlendirme](./embedding-evaluation) konusunda. Ders ise hala geçerli: kendi verinizde ölçmeden, yoğun getirmenin BM25'ten iyi olacağını varsaymayın.

::: tip Akılda tutun
Yoğun getirme, eğitildiği alana yakın verilerde çok güçlüdür. Alan değiştiğinde BM25 şaşırtıcı derecede sağlam bir rakiptir; bu yüzden ikisini kendi verinizde karşılaştırın.
:::

## ColBERT ve geç etkileşim

Çift kodlayıcı bütün pasajı tek bir vektöre sıkıştırır. 2020'de yayımlanan ColBERT (Khattab ve Zaharia, SIGIR 2020) bir ara yol önerdi: geç etkileşim (**late interaction**). Sorgu ve belge yine birbirinden bağımsız kodlanır, ama her biri tek bir vektör yerine **her token için ayrı bir vektör** üretir. Puan şöyle hesaplanır: her sorgu token'ı için belgedeki en benzer token bulunur ve bu en yüksek benzerlikler toplanır. Bu işleme MaxSim denir.

```python
def nokta(a, b):
    return sum(x * y for x, y in zip(a, b))


sorgu_tokenlari = {"kargo": [1.0, 0.0], "ücreti": [0.0, 1.0]}
belge_tokenlari = {"teslimat": [0.9, 0.1], "bedeli": [0.2, 0.95], "hesaplanır": [0.4, 0.4]}

toplam = 0.0
for s_ad, s_vek in sorgu_tokenlari.items():
    eslesmeler = {b_ad: nokta(s_vek, b_vek) for b_ad, b_vek in belge_tokenlari.items()}
    en_iyi = max(eslesmeler, key=eslesmeler.get)
    print(f"{s_ad:7} → en iyi eşleşme {en_iyi!r} ({eslesmeler[en_iyi]:.2f})")
    toplam += eslesmeler[en_iyi]
print(f"MaxSim puanı = {toplam:.2f}")
```

```text
kargo   → en iyi eşleşme 'teslimat' (0.90)
ücreti  → en iyi eşleşme 'bedeli' (0.95)
MaxSim puanı = 1.85
```

Her sorgu token'ı belgede kendi "eşini" arıyor: "kargo" en çok "teslimat"a, "ücreti" en çok "bedeli"ne benziyor. Puan, bu iki en iyi eşleşmenin toplamı. Tek vektörlü bir çift kodlayıcıda bu ayrıntı kaybolurdu; burada her sorgu sözcüğü ayrı ayrı karşılık buluyor.

ColBERT makalesine göre yöntem, BERT tabanlı yeniden sıralayıcılarla rekabet edebilecek kalitedeydi, ama sorgu başına iki büyüklük mertebesi (yaklaşık 100 kat) daha hızlı çalışıyor ve dört büyüklük mertebesi (yaklaşık 10.000 kat) daha az işlem gerektiriyordu. Bedeli depolamadır: her belge için onlarca token vektörü saklanır. BEIR çalışmasında 1 milyon belgelik DBPedia için ColBERT indeksi 20 GB, tek vektörlü yoğun modellerin indeksi 3 GB, BM25 indeksi 0,4 GB'tı. Yaklaşık 15 milyon belgelik BioASQ için ColBERT yaklaşık 900 GB gerektiriyordu.

::: warning Modelin eğitildiği alanı ve dili kontrol edin
İngilizce soru-cevap verisiyle eğitilmiş bir yoğun getirici, Türkçe hukuk metinlerinde ya da iç şirket belgelerinde beklediğiniz gibi çalışmayabilir. BEIR sonuçları, alan değişince yoğun modellerin BM25'in bile gerisine düşebildiğini gösterdi. Modeli seçmeden önce, kendi belgelerinizden ve gerçek kullanıcı sorularından oluşan küçük bir test kümesiyle BM25'le karşılaştırın.
:::

::: warning Uzun belgeler sessizce kesilir
BERT tarzı kodlayıcıların çoğu belirli bir token sayısından (örneğin 512) fazlasını okuyamaz; daha uzun metin genellikle sessizce kesilir. Bir belgenin cevabı kesilen kısımdaysa, o belge hiçbir zaman bulunamaz. DPR bu yüzden Wikipedia'yı 100 sözcüklük pasajlara böldü. Belgeleri modelin sınırına uygun parçalara (**chunk**) bölün; parçalama [Belgeyi parçalama](../17-retrieval-augmented-generation/document-chunking) konusunda ayrıntılı anlatılıyor.
:::

::: danger Gömme vektörleri metni sızdırabilir
Vektörler, metnin okunamaz ve güvenli bir özeti değildir. 2023'te yayımlanan "Text Embeddings Reveal (Almost) As Much As Text" çalışması (Morris ve arkadaşları, EMNLP 2023), yalnızca vektörden yola çıkarak 32 token'lık metinlerin %92'sini birebir geri elde etti ve klinik notlardan tam kişi adlarını kurtarabildi. Kişisel ya da gizli belgelerin vektörlerini, belgelerin kendisi kadar koruyun: erişim denetimi uygulayın ve vektörleri yetkisiz servislerle paylaşmayın.
:::

::: danger Getirme, yetki denetimini atlamamalı
Yoğun getirici, sorguya anlamca en yakın belgeleri bulur; kullanıcının o belgeleri görme yetkisi olup olmadığını bilmez. Bütün şirket belgeleri tek bir indeksteyse, bir stajyerin sorusu yönetim kurulu tutanağını getirebilir. Her belgeye erişim bilgisini üst veri olarak ekleyin ve aramayı bu bilgiyle süzün ([Üst veri filtreleme](./metadata-filtering)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Getirme | retrieval | Büyük bir koleksiyondan sorguyla ilgili belgeleri bulup sıralamak. |
| Yoğun getirme | dense retrieval | Sorguyu ve belgeleri yoğun vektörlere çevirip vektör benzerliğiyle arama. |
| Pasaj | passage | Belgeden ayrılmış, genellikle sabit uzunluklu kısa metin parçası. |
| Çift kodlayıcı | bi-encoder | Sorguyu ve belgeyi ayrı ayrı vektöre çeviren model yapısı. |
| Pozitif / negatif örnek | positive / negative | Soruyla ilgili olan / olmayan eğitim pasajı. |
| Batch içi negatifler | in-batch negatives | Aynı batch'teki diğer soruların doğru pasajlarını negatif olarak kullanmak. |
| Zor negatif | hard negative | Soruya çok benzeyen ama cevabı içermeyen negatif pasaj. |
| Metrik öğrenme | metric learning | İlgili örneklerin yakın, ilgisizlerin uzak olduğu bir uzay öğrenmek. |
| Geç etkileşim | late interaction | Token vektörlerini ayrı kodlayıp en sonda token düzeyinde karşılaştırmak (ColBERT). |
| Örneksiz değerlendirme | zero-shot evaluation | Modeli hedef veride hiç eğitmeden değerlendirmek. |

## Özet

::: tip Özet
- Yoğun getirme, sorguyu ve belgeleri yoğun vektörlere çevirir ve sorgu vektörüne en yakın belge vektörlerini döndürür. Belgeler önceden, bir kez kodlanır.
- DPR (2020) iki BERT-base kodlayıcı ve nokta çarpımı kullandı. İlk 20 pasajda doğru cevabı bulma oranında Lucene-BM25'i mutlak %9 ile %19 arasında geçti (Natural Questions'ta %59,1'e karşı %78,4).
- Model pozitif ve negatif pasajlarla eğitilir. Batch içi negatifler ucuzdur; BM25 ile bulunan zor negatifler sonucu belirgin biçimde iyileştirir.
- Yoğun getirme eş anlamlıları yakalar, ama nadir terimlerde, kodlarda ve adlarda zorlanabilir. BEIR (2021), alan dışı veride BM25'in güçlü bir taban çizgisi olduğunu gösterdi.
- ColBERT her token için vektör tutup MaxSim ile puanlar; daha doğru ama çok daha fazla depolama ister.
- Vektörler metni sızdırabilir ve getirme yetki denetimi yapmaz; ikisini de ayrıca önleyin.
:::

## Kaynaklar

- [Karpukhin ve arkadaşları (2020): Dense Passage Retrieval for Open-Domain Question Answering (arXiv)](https://arxiv.org/abs/2004.04906)
- [Thakur ve arkadaşları (2021): BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models (arXiv)](https://arxiv.org/abs/2104.08663)
- [Khattab ve Zaharia (2020): ColBERT: Efficient and Effective Passage Search via Contextualized Late Interaction over BERT (arXiv)](https://arxiv.org/abs/2004.12832)
- [Morris ve arkadaşları (2023): Text Embeddings Reveal (Almost) As Much As Text (arXiv)](https://arxiv.org/abs/2310.06816)
