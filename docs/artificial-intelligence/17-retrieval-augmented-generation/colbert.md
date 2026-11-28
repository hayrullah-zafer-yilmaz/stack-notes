---
title: ColBERT geç etkileşim modeli (ColBERT)
description: Tek vektör, çapraz kodlayıcı ve geç etkileşim arasındaki fark, ColBERT'in yapısı (Khattab ve Zaharia, SIGIR 2020), standart kütüphaneyle MaxSim puanı ve tek vektörün kaçırdığı eşleşme, MS MARCO sonuçları ve gecikme, token başına vektörlerin depolama maliyeti, ColBERTv2'nin artık sıkıştırması ve damıtması (NAACL 2022), RAG'de ilk aşama ya da yeniden sıralayıcı olarak kullanımı, Qdrant örneği, tuzaklar ve güvenlik.
---

# ColBERT geç etkileşim modeli (ColBERT)

Tek vektörlü bir gömme modeli, bir parçanın bütün anlamını tek bir noktaya sıkıştırır; bu hızlıdır ama ayrıntı kaybettirir. Çapraz kodlayıcı ise soruyu ve parçayı birlikte okuyarak ayrıntıyı yakalar, ama hiçbir şeyi önceden hesaplayamaz. ColBERT ikisinin arasında bir yol açar: her token için ayrı bir vektör saklar ve soruyla parçayı en sonda, token düzeyinde karşılaştırır. Bu sayfada bu karşılaştırmanın nasıl yapıldığını, bunun neye mal olduğunu ve ColBERT'in bir RAG hattında nerede kullanılabileceğini göreceksiniz.

::: info Bu konuda
- Üç yaklaşım: tek vektör, çapraz kodlayıcı, geç etkileşim
- ColBERT'in yapısı (2020)
- MaxSim: Python ile token düzeyinde puan
- Ne kadar iyi, ne kadar hızlı?
- Depolama maliyeti
- ColBERTv2: artık sıkıştırma ve damıtma
- RAG'de kullanımı
- Tuzaklar ve güvenlik
:::

## Üç yaklaşım

Bir sorunun bir parçayla ne kadar ilgili olduğunu ölçen modeller, iki metnin **ne zaman** etkileştiğine göre üçe ayrılır:

| Yaklaşım | Ne önceden hesaplanır? | Soru ile parça ne zaman karşılaşır? | Bedeli |
| --- | --- | --- | --- |
| Tek vektörlü çift kodlayıcı (bi-encoder) | Her parça için bir vektör | En sonda, iki vektörün tek bir benzerliğiyle | Ayrıntı tek vektörde kaybolur |
| Çapraz kodlayıcı (cross-encoder) | Hiçbir şey | En baştan, modelin bütün katmanlarında | Her çift için modeli baştan çalıştırmak |
| Geç etkileşim (late interaction) | Her parçanın her token'ı için bir vektör | En sonda, token vektörleri arasında | Çok daha fazla depolama |

Tek vektörlü yoğun getirme [RAG'de yoğun getirme](./dense-retrieval), çapraz kodlayıcı [Çapraz kodlayıcıyla yeniden sıralama](./cross-encoder-reranking) sayfasında. Geç etkileşim (**late interaction**) fikrine Bölüm 16'daki [Yoğun getirme](../16-embeddings-and-vector-databases/dense-retrieval) sayfasında kısaca değinildi ve orada küçük bir MaxSim örneği gösterildi. Bu sayfa konuyu ayrıntılı ele alıyor.

## ColBERT'in yapısı

ColBERT, Omar Khattab ve Matei Zaharia'nın 2020'de SIGIR konferansında yayımladığı "ColBERT: Efficient and Effective Passage Search via Contextualized Late Interaction over BERT" makalesinde önerildi. Adı "contextualized late interaction over BERT" ifadesinden gelir. Makaledeki yapı şöyledir:

- **Tek BERT, iki rol.** Soru ve belge aynı BERT modeliyle kodlanır. Modelin hangisini okuduğunu bilmesi için sorunun başına `[Q]`, belgenin başına `[D]` adlı özel bir token eklenir.
- **Sabit soru uzunluğu ve soru genişletme.** Soru, önceden belirlenmiş bir uzunluğa, N_q'ya tamamlanır; makalede N_q = 32. Kısa sorular BERT'in `[mask]` token'larıyla doldurulur, uzun sorular ilk 32 token'dan kesilir. Yazarlar bu dolguya soru genişletme (**query augmentation**) der: model, maske konumlarında soruyu yeni terimlerle genişletmeyi ya da var olan terimlerin önemini yeniden ağırlıklandırmayı öğrenir. Makaledeki ablasyon deneylerine göre bu adım ColBERT'in başarısı için gereklidir.
- **Küçük vektörler.** BERT'in her token için ürettiği çıktı, etkinleştirme fonksiyonu olmayan bir doğrusal katmanla m boyuta indirilir; makalede m = 128. Vektörler birim uzunluğa normalleştirilir, böylece iki vektörün nokta çarpımı kosinüs benzerliğine eşit olur.
- **Noktalama atılır.** Belgede noktalama işaretlerine karşılık gelen vektörler saklanmaz; yazarlar bunların başarı için gereksiz olduğunu varsayar ve belge başına vektör sayısını azaltır.

Belge vektörleri çevrim dışı, bir kez hesaplanıp saklanır. Sorgu sırasında yalnızca sorunun 32 vektörü hesaplanır. Pahalı BERT çalıştırması belge tarafında hiç tekrarlanmaz; bu, çapraz kodlayıcıdan temel farktır.

## MaxSim

Soru ile belge, MaxSim adı verilen bir işlemle karşılaştırılır: sorudaki her token vektörü için belgedeki **en benzer** token vektörü bulunur ve bu en yüksek benzerlikler toplanır.

```text
puan(soru, belge) = Σ   max   ( E_soru[i] · E_belge[j] )
                    i    j
```

Burada `E_soru[i]` sorunun i. token vektörü, `E_belge[j]` belgenin j. token vektörü, `·` nokta çarpımıdır. Her soru token'ı belgede kendi "eşini" arar; belgenin geri kalanı o token'ın puanını etkilemez.

Aşağıdaki kod bunu, tek vektörlü bir yaklaşımla yan yana gösteriyor. Vektörler bir modelden gelmiyor, **elle yazıldı** ve yalnızca 3 boyutlu. Boyutları anlamlı birer ekseni temsil ediyor: [izin, devir, ücret]. Soru "izin devri". A belgesi devir kuralını anlatıyor ("Kullanılmayan izin ücret olarak ödenmez, bordroya yansımaz, ertesi yıla aktarılır."), ama sözcüklerinin çoğu ücret konusunda. B belgesi yalnızca izin türlerini sayıyor ve devirden hiç söz etmiyor.

```python
import math

# Elle yazılmış 3 boyutlu token vektörleri: [izin, devir, ücret]


def birim(v):
    uzunluk = math.sqrt(sum(x * x for x in v))
    return [x / uzunluk for x in v]


def nokta(a, b):
    return sum(x * y for x, y in zip(a, b))


def tokenlar(liste):
    return [(ad, birim(v)) for ad, v in liste]


sorgu = tokenlar([("izin", [1.0, 0.0, 0.0]), ("devri", [0.1, 1.0, 0.0])])
belgeler = {
    "A (devir kuralı)": tokenlar([
        ("kullanılmayan", [0.6, 0.3, 0.1]), ("izin", [1.0, 0.05, 0.0]),
        ("ücret", [0.05, 0.0, 1.0]), ("olarak", [0.2, 0.2, 0.2]),
        ("ödenmez", [0.0, 0.1, 0.9]), ("bordroya", [0.0, 0.0, 1.0]),
        ("yansımaz", [0.0, 0.1, 0.9]), ("ertesi", [0.1, 0.5, 0.1]),
        ("yıla", [0.2, 0.4, 0.0]), ("aktarılır", [0.1, 1.0, 0.05]),
    ]),
    "B (izin türleri)": tokenlar([
        ("yıllık", [0.8, 0.1, 0.0]), ("izin", [1.0, 0.05, 0.0]),
        ("mazeret", [0.7, 0.0, 0.1]), ("izni", [0.95, 0.05, 0.0]),
        ("hastalık", [0.7, 0.0, 0.1]), ("izni", [0.95, 0.05, 0.0]),
    ]),
}


def maxsim(sorgu, belge):
    toplam = 0.0
    eslesmeler = []
    for s_ad, s_vek in sorgu:
        en_iyi_ad, en_iyi = max(((b_ad, nokta(s_vek, b_vek)) for b_ad, b_vek in belge),
                                key=lambda x: x[1])
        eslesmeler.append(f"{s_ad}→{en_iyi_ad} {en_iyi:.2f}")
        toplam += en_iyi
    return toplam, eslesmeler


def tek_vektor(token_listesi):
    boyut = len(token_listesi[0][1])
    ortalama = [sum(v[i] for _, v in token_listesi) / len(token_listesi) for i in range(boyut)]
    return birim(ortalama)


q_tek = tek_vektor(sorgu)
for ad, belge in belgeler.items():
    puan, eslesmeler = maxsim(sorgu, belge)
    print(ad)
    print(f"  MaxSim = {puan:.2f}  ({', '.join(eslesmeler)})")
    print(f"  tek vektör kosinüsü = {nokta(q_tek, tek_vektor(belge)):.2f}")
```

```text
A (devir kuralı)
  MaxSim = 2.00  (izin→izin 1.00, devri→aktarılır 1.00)
  tek vektör kosinüsü = 0.72
B (izin türleri)
  MaxSim = 1.22  (izin→izin 1.00, devri→yıllık 0.22)
  tek vektör kosinüsü = 0.77
```

`birim` her vektörü birim uzunluğa getiriyor; ColBERT'te olduğu gibi nokta çarpımı artık kosinüs benzerliği. `maxsim` her soru token'ı için belgedeki en yüksek nokta çarpımını buluyor, eşleşmeyi kaydediyor ve toplamı döndürüyor. `tek_vektor` ise bütün token vektörlerinin ortalamasını alıp birim uzunluğa getiriyor; bu, bir metni tek vektöre indirmenin en basit yolu ve tek vektörlü modellerin yaptığı sıkıştırmanın kaba bir taklidi.

Sonuçlar ters yönde. MaxSim'de A 2,00 ile açık ara önde: "izin" kendi eşini "izin"de, "devri" kendi eşini "aktarılır"da buluyor. B'de "devri" için iyi bir eş yok; en yakını 0,22 ile "yıllık". Tek vektörde ise B (0,77) A'nın (0,72) önüne geçiyor. A'nın ortalama vektörü, ücretle ilgili beş sözcük yüzünden "ücret" eksenine çekildi ve devir sinyali ortalamada sulandı. B'nin bütün sözcükleri izinle ilgili olduğu için ortalaması dağılmadı.

<RagColbertMaxSimDiagram />

Bu örnek farkı bilerek büyütüyor: gerçek tek vektörlü modeller basit bir ortalama değildir ve eğitimle önemli ayrıntıyı korumayı öğrenir. Ama ilke aynıdır: tek vektör, metnin bütün konularını tek bir noktada uzlaştırmak zorundadır. MaxSim'de ise her soru token'ı belgenin en uygun yerini ayrı ayrı bulur ve belgenin başka konulara ayrılmış kısımları onu sulandırmaz. Bu, birkaç konuyu birden anlatan uzun parçalarda önemlidir.

::: tip Akılda tutun
MaxSim'de her soru token'ı belgedeki en benzer token'ı bulur ve bu en yüksek benzerlikler toplanır. Belgenin soruyla ilgisiz kısımları puanı düşürmez; tek vektörde ise onlar da ortalamaya girer.
:::

## Ne kadar iyi, ne kadar hızlı?

Makale ColBERT'i MS MARCO pasaj sıralama veri kümesinde iki biçimde denedi: BM25'in resmi ilk 1000 sonucunu yeniden sıralayıcı olarak ve 8,8 milyon pasajlık koleksiyonun tamamından doğrudan, yani uçtan uca getirici olarak. Aşağıdaki sayılar makalenin tablolarından; ölçü MRR@10'dur (ilk 10 sonuçta ilk ilgili pasajın sırasının tersinin ortalaması, yüzde olarak):

| Yöntem | MRR@10 (dev) | Gecikme |
| --- | --- | --- |
| BM25 (Anserini) | 18,7 | 62 ms |
| BERT-base yeniden sıralayıcı | 34,7 | 10.700 ms |
| BERT-large yeniden sıralayıcı | 36,5 | 32.900 ms |
| ColBERT, yeniden sıralayıcı | 34,9 | 61 ms |
| ColBERT, uçtan uca getirici | 36,0 | 458 ms |

Yeniden sıralayıcıların gecikmesi yalnızca yeniden sıralama içindir ve tek bir Tesla V100 GPU'da ölçüldü. ColBERT, yeniden sıralayıcı olarak BERT-base ile aynı düzeyde kaliteye çok daha kısa sürede ulaştı; yazarlar bunu BERT tabanlı modellere göre 170 kattan fazla hızlanma ve 14.000 kat daha az işlem olarak özetledi. Uçtan uca kullanımda ilgili pasajın ilk 1000 sonuç içinde bulunma oranı (Recall@1000) %96,8 idi; iyi ayarlanmış BM25'te bu oran %85,7'ydi. Yazarlar, ColBERT'in ilk 50 sonuçtaki duyarlılığının resmi BM25'in ilk 1000 sonuçtaki duyarlılığını bile geçtiğini vurguladı.

Uçtan uca aramada ColBERT iki adım kullanır. Önce sorunun 32 vektörünün her biri için FAISS indeksinde en yakın belge vektörleri aranır ve bu vektörlerin ait olduğu belgeler toplanır. Sonra yalnızca bu aday belgeler tam MaxSim ile puanlanır. Yani ColBERT kendi içinde de "geniş getir, sonra dikkatle puanla" yapısını uygular.

## Depolama maliyeti

Geç etkileşimin bedeli depolamadır. Tek vektörlü bir modelde parça başına bir vektör saklanırken ColBERT'te parçanın her token'ı için bir vektör saklanır. Makalenin tablosuna göre MS MARCO'nun 8,8 milyon pasajı için indeks, 128 boyut ve boyut başına 4 baytla 286 GiB, 2 baytla 154 GiB tutuyordu. Boyutu 24'e indirip 2 bayt kullanmak indeksi 27 GiB'a düşürdü ve MRR@10'u 34,9'dan yalnızca 33,9'a indirdi.

Aşağıdaki kod kendi koleksiyonunuz için kabaca hesap yapmanızı sağlıyor. 200.000 parçalık bir koleksiyon ve parça başına 250 token **varsayıldı**. Vektör başına bayt sayıları makalelerden: ColBERT'in 16 bitlik 128 boyutlu vektörü 256 bayt, ColBERTv2'nin sıkıştırılmış vektörü 20 ya da 36 bayt (bir sonraki bölümde).

```python
parca_sayisi = 200_000
parca_basina_token = 250  # noktalama vektörleri atıldıktan sonra, varsayım

duzenler = [
    ("tek vektör, 1024 boyut, 4 bayt", 1024 * 4, False),
    ("ColBERT, 128 boyut, 2 bayt", 128 * 2, True),
    ("ColBERTv2, 2 bit artık", 36, True),
    ("ColBERTv2, 1 bit artık", 20, True),
]
for ad, vektor_bayti, token_basina in duzenler:
    vektor_sayisi = parca_sayisi * (parca_basina_token if token_basina else 1)
    gb = vektor_sayisi * vektor_bayti / 1e9
    print(f"{ad:32} {vektor_sayisi:>12,} vektör  {gb:6.2f} GB")
```

```text
tek vektör, 1024 boyut, 4 bayt        200,000 vektör    0.82 GB
ColBERT, 128 boyut, 2 bayt         50,000,000 vektör   12.80 GB
ColBERTv2, 2 bit artık             50,000,000 vektör    1.80 GB
ColBERTv2, 1 bit artık             50,000,000 vektör    1.00 GB
```

Vektör sayısı 200 binden 50 milyona çıkıyor: parça başına token sayısı kadar. Sıkıştırmasız ColBERT, büyük boyutlu tek vektörlü bir indeksin yaklaşık 15 katı yer tutuyor. ColBERTv2'nin sıkıştırması bu farkı büyük ölçüde kapatıyor. Hesaba indeks yapılarının ek yükü dahil değil; gerçek bir sistemde bunu da ölçün.

## ColBERTv2

ColBERTv2, Santhanam, Khattab, Saad-Falcon, Potts ve Zaharia'nın NAACL 2022'de yayımladığı "ColBERTv2: Effective and Efficient Retrieval via Lightweight Late Interaction" makalesinde tanıtıldı. İki değişiklik getirdi.

**1. Artık sıkıştırma (residual compression).** Yazarlar, bir sözcüğün aynı anlamına karşılık gelen token vektörlerinin, bağlama göre yalnızca biraz değişerek, birbirine çok yakın kümelendiğini gözledi. Bu yüzden her vektör, en yakın merkez (**centroid**) vektörünün numarası ve merkezden farkı, yani artık (**residual**) olarak saklanır. Artığın her boyutu yalnızca 1 ya da 2 bitle kodlanır. 128 boyutlu bir vektör için merkez numarasına 4 bayt, artığa 16 ya da 32 bayt gider: toplam 20 ya da 36 bayt. ColBERT'in 16 bitlik vektörü ise 256 bayttı. Aşağıdaki kod bu fikri 4 boyutlu oyuncak bir vektörle gösteriyor; merkezler ve adım büyüklüğü **elle seçildi**:

```python
import math

merkezler = [[0.9, 0.1, 0.0, 0.4], [0.0, 0.8, 0.5, 0.3]]
ADIM = 0.05  # her boyutta artığın tahmini büyüklüğü


def en_yakin_merkez(v):
    uzakliklar = [sum((a - b) ** 2 for a, b in zip(v, m)) for m in merkezler]
    return uzakliklar.index(min(uzakliklar))


def sikistir(v):
    i = en_yakin_merkez(v)
    bitler = [1 if x - m >= 0 else 0 for x, m in zip(v, merkezler[i])]
    return i, bitler


def ac(i, bitler):
    return [m + (ADIM if b else -ADIM) for m, b in zip(merkezler[i], bitler)]


vektor = [0.93, 0.06, 0.04, 0.37]
i, bitler = sikistir(vektor)
geri = ac(i, bitler)
hata = math.sqrt(sum((a - b) ** 2 for a, b in zip(vektor, geri)))
print("asıl     :", vektor)
print("saklanan : merkez", i, "bitler", bitler)
print("geri     :", [round(x, 2) for x in geri])
print(f"hata     : {hata:.3f}")
```

```text
asıl     : [0.93, 0.06, 0.04, 0.37]
saklanan : merkez 0 bitler [1, 0, 1, 0]
geri     : [0.95, 0.05, 0.05, 0.35]
hata     : 0.032
```

`sikistir`, vektörün en yakın merkezini buluyor ve her boyut için yalnızca bir bit saklıyor: vektör o boyutta merkezin üstündeyse 1, altındaysa 0. `ac` bunu merkez artı ya da eksi sabit bir adım olarak geri açıyor. Dört ondalık sayı yerine bir merkez numarası ve dört bit saklandı; geri açılan vektör aslına 0,032 uzaklıkta. ColBERTv2'nin gerçek kodlaması daha inceliklidir, ama fikir budur: merkez kaba konumu, birkaç bit ince farkı taşır.

**2. Gürültüsü azaltılmış denetim (denoised supervision).** ColBERTv2, eğitimde 22 milyon parametreli bir MiniLM çapraz kodlayıcısının puanlarını kendisine aktarır; buna damıtma (**distillation**) denir. Bunu, zor negatiflerle (sorguya benzeyen ama ilgisiz pasajlar) birlikte yapar.

Makalenin sonuçları:

- MS MARCO'da indeks boyutu 154 GiB'tan, boyut başına 1 bitle 16 GiB'a, 2 bitle 25 GiB'a indi (6 ile 10 kat küçülme). Yazarlar bunun, 9 milyon pasajın her biri için 768 boyutlu, 4 baytlık tek bir vektör saklayan tipik bir modelin yaklaşık 25 GiB'ına denk olduğunu belirtti.
- MS MARCO geliştirme kümesinde MRR@10 39,7 oldu; yazarlara göre bu, tek başına çalışan getiriciler arasında en yüksek sonuçtu.
- Eğitim alanının dışındaki 28 testin 22'sinde en yüksek kaliteyi verdi.

::: tip Akılda tutun
ColBERT'in bedeli token başına vektör saklamaktır. ColBERTv2 her vektörü bir merkez numarası ve birkaç bitlik artıkla saklayarak indeksi 6 ile 10 kat küçültür.
:::

## RAG'de kullanımı

ColBERT bir RAG hattına iki yerden girebilir:

<RagColbertRagUsageDiagram />

**1. İlk aşama getirici olarak.** Bütün parçaların token vektörleri indekslenir ve soru, ColBERT'in iki adımlı aramasıyla doğrudan koleksiyonda aranır. Kazancı duyarlılıktır: makaledeki Recall@1000 farkı, RAG'de "ilgili parça adaylar arasına girdi mi?" sorusunun cevabını iyileştirir. Bedeli, bütün koleksiyon için token vektörlerini saklamaktır.

**2. Yeniden sıralayıcı olarak.** İlk aşama BM25 ya da tek vektörlü arama olarak kalır; ColBERT yalnızca gelen k adayı MaxSim ile yeniden puanlar. Çapraz kodlayıcıdan farkı, adayların token vektörlerinin önceden hesaplanmış olabilmesidir: sorgu sırasında yalnızca sorunun vektörleri hesaplanır ve MaxSim birkaç nokta çarpımıdır. Bunun için de token vektörlerini saklamanız gerekir; saklamazsanız her sorguda adayları yeniden kodlarsınız ve geç etkileşimin hız avantajı kaybolur.

Hangisini seçeceğiniz, depolama bütçenize ve ilk aşamanızın duyarlılığına bağlıdır. İlk aşamanız ilgili parçaları zaten kaçırmıyorsa, ColBERT'i yeniden sıralayıcı olarak kullanmak yeter. Kaçırıyorsa, ColBERT'in ilk aşamadaki duyarlılık kazancı daha değerlidir. Her iki durumda da sonucu yeniden sıralayıcısız hatla, [Getirme değerlendirmesi](./retrieval-evaluation) sayfasındaki ölçülerle karşılaştırın.

Çoklu vektörleri doğrudan saklayabilen vektör veritabanları vardır. Qdrant belgelerine göre (Aralık 2026) çoklu vektör (**multivector**) desteği 1.10.0 sürümünden beri vardır ve karşılaştırma fonksiyonu olarak MaxSim (`max_sim`) kullanılır. Belgelerdeki koleksiyon oluşturma örneği şöyledir (bu sayfa için çalıştırılmadı):

```python
from qdrant_client import QdrantClient, models

client = QdrantClient(url="http://localhost:6333")

client.create_collection(
    collection_name="{collection_name}",
    vectors_config=models.VectorParams(
        size=128,
        distance=models.Distance.COSINE,
        multivector_config=models.MultiVectorConfig(
            comparator=models.MultiVectorComparator.MAX_SIM
        ),
    ),
)
```

`size=128` her token vektörünün boyutudur; bir nokta, bu boyutta birden çok vektör taşır. Aynı belgeler değiştirilemeyen bir sınır da koyar: bir noktadaki alt vektör sayısı ile vektör boyutunun çarpımı 1.048.576'dan küçük olmalıdır. 128 boyutlu vektörlerle bu, bir noktada en fazla 8.191 token vektörü demektir. Belgeleriniz bu sınırı aşıyorsa, belgeyi birden çok noktaya bölmeniz gerekir. Qdrant'ın genel kullanımı [Qdrant](../16-embeddings-and-vector-databases/qdrant) sayfasında.

::: warning Uzun sorular kesilir
Makaledeki ColBERT, soruyu 32 token'lık sabit bir uzunlukta işler ve uzun soruları ilk 32 token'dan keser. RAG'de sohbet geçmişini soruya eklemek ya da uzun bir talimatı soruyla birlikte aramaya göndermek, sorunun önemli kısmının kesilmesine yol açabilir. Aramaya kısa ve tek başına anlaşılır bir sorgu gönderin ([Sorguyu yeniden yazma](./query-rewriting)) ve kullandığınız modelin soru ve belge uzunluk sınırlarını model kartından kontrol edin.
:::

::: warning Dil ve model seçimi
ColBERT ve ColBERTv2 makalelerindeki modeller İngilizce MS MARCO verisiyle eğitildi. Türkçe belgeler için çok dilli bir geç etkileşim modeli gerekir. Örneğin `bge-m3`, yoğun ve seyrek vektörlerin yanında ColBERT tarzı token vektörleri de üretebilir ([Gömme modelleri](../16-embeddings-and-vector-databases/embedding-models)). Kazancı kendi Türkçe test kümenizde ölçmeden geçiş yapmayın.
:::

::: warning Depolamayı baştan hesaplayın
Token başına vektör, indeksi parça başına token sayısı kadar büyütür. Yeniden indeksleme gerektiren bir model değişikliğinde bu maliyet bir kez daha ödenir ([Yeniden indeksleme](./re-indexing)). Sıkıştırmalı bir uygulama seçin ve koleksiyonunuzun büyüme hızını hesaba katın.
:::

::: danger Token vektörleri metni ayrıntılı taşır
Tek vektörlü gömme vektörlerinin bile metni büyük ölçüde geri vermeye yetebildiği gösterildi ([Yoğun getirme](../16-embeddings-and-vector-databases/dense-retrieval) sayfasındaki uyarı). Token vektörleri, metnin her konumu için ayrı bir vektör olduğundan, en az onlar kadar hassas kabul edilmelidir. Token vektörlerine, kaynak belgelere uyguladığınız erişim denetiminin aynısını uygulayın ve bir belge silindiğinde onun token vektörlerini de silin ([Belge silme](./document-deletion)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Geç etkileşim | late interaction | Soru ve belgeyi ayrı kodlayıp en sonda token vektörleri arasında karşılaştırmak. |
| MaxSim | maximum similarity | Her soru token'ı için en benzer belge token'ını bulup bu benzerlikleri toplamak. |
| Soru genişletme | query augmentation | ColBERT'te soruyu `[mask]` token'larıyla sabit uzunluğa tamamlamak. |
| Çoklu vektör | multivector | Bir nokta ya da belge için birden çok vektör saklamak. |
| Merkez | centroid | Benzer vektörlerin temsilcisi olan küme merkezi. |
| Artık | residual | Bir vektörün en yakın merkezden farkı. |
| Artık sıkıştırma | residual compression | Vektörü merkez numarası ve birkaç bitlik artıkla saklamak. |
| Damıtma | distillation | Bir modelin puanlarını başka bir modele öğretmek. |

## Özet

::: tip Özet
- ColBERT (Khattab ve Zaharia, SIGIR 2020) soru ve belgeyi ayrı kodlar, her token için 128 boyutlu bir vektör üretir ve MaxSim ile karşılaştırır: her soru token'ı belgedeki en benzer token'ı bulur, benzerlikler toplanır.
- Belge vektörleri önceden hesaplanır; MS MARCO'da yeniden sıralayıcı olarak BERT-base düzeyinde kaliteye (MRR@10 34,9) 61 ms'de ulaştı. Uçtan uca kullanımda Recall@1000 %96,8 idi.
- Bedeli depolamadır: parça başına token sayısı kadar vektör. MS MARCO indeksi 16 bitlik vektörlerle 154 GiB'tı.
- ColBERTv2 (NAACL 2022) vektörleri merkez numarası ve 1 ya da 2 bitlik artıkla saklayarak indeksi 16 ile 25 GiB'a indirdi; çapraz kodlayıcıdan damıtmayla MRR@10 39,7'ye ulaştı.
- RAG'de ColBERT ilk aşama getirici (duyarlılık kazancı) ya da yeniden sıralayıcı (önceden hesaplanmış vektörlerle hızlı puanlama) olarak kullanılabilir. Qdrant 1.10.0'dan beri çoklu vektörü MaxSim ile destekler.
- Soru uzunluğu sınırına, dile ve depolamaya dikkat edin; token vektörlerini kaynak metin kadar koruyun.
:::

## Kaynaklar

- [Khattab ve Zaharia (2020): ColBERT: Efficient and Effective Passage Search via Contextualized Late Interaction over BERT (arXiv)](https://arxiv.org/abs/2004.12832)
- [Santhanam ve arkadaşları (2022): ColBERTv2: Effective and Efficient Retrieval via Lightweight Late Interaction (arXiv)](https://arxiv.org/abs/2112.01488)
- [Qdrant belgeleri: Vectors, Multivectors](https://qdrant.tech/documentation/concepts/vectors/)
