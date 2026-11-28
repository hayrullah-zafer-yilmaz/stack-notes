---
title: Çift kodlayıcılar (Bi-Encoders)
description: Çift kodlayıcının iki kulesi, paylaşılan ve ayrı ağırlıklar (Sentence-BERT, DPR), havuzlama, Python'da sayaçlı oyuncak bir çift kodlayıcı, model çalıştırma sayısı ve depolama maliyeti, bilgi darboğazı ve doğruluk bedeli, sorgu ve pasaj önekleri, Sentence Transformers ile kullanım, çapraz kodlayıcıyla birlikte kullanma, tuzaklar ve gizlilik.
---

# Çift kodlayıcılar (Bi-Encoders)

Bir arama kutusuna her soru yazıldığında, milyonlarca belgenin hepsini o soruyla birlikte bir sinir ağından geçirmek imkansız olurdu. Çift kodlayıcılar bu sorunu bir hileyle çözer: soruyu ve belgeleri **ayrı ayrı** vektöre çevirirler. Belgelerin vektörleri bir kez, önceden hesaplanır; sorgu anında yalnızca sorgu kodlanır ve vektörler basit bir benzerlik hesabıyla karşılaştırılır. Bugünkü anlamsal aramanın ve vektör veritabanlarının neredeyse hepsi bu yapıya dayanır. Bu sayfada çift kodlayıcının nasıl kurulduğunu, neden bu kadar hızlı olduğunu ve bu hızın bedelini göreceksiniz.

::: info Bu konuda
- Çift kodlayıcı nedir? İki kule ve sondaki benzerlik
- Paylaşılan ve ayrı ağırlıklar, havuzlama
- Python'da sayaçlı oyuncak bir çift kodlayıcı
- Maliyet: model çalıştırma sayısı ve depolama
- Doğruluğun bedeli: bilgi darboğazı
- Asimetrik arama ve önekler
- Sentence Transformers ile kullanım
- Çapraz kodlayıcıyla birlikte kullanmak
- Tuzaklar ve gizlilik
:::

## Çift kodlayıcı nedir?

Kodlayıcı (**encoder**), bir metni okuyup onu temsil eden sayılara çeviren modeldir. BERT tarzı kodlayıcılar [BERT mimarisi](../10-large-language-models/bert-architecture) konusunda anlatıldı. Çift kodlayıcı (**bi-encoder**), iki metni karşılaştırmak için bu kodlayıcıyı iki ayrı "kule" (**tower**) olarak kullanır:

1. Sorgu, kodlayıcıdan geçer ve bir vektöre (u) çevrilir.
2. Belge, kodlayıcıdan **ayrı olarak** geçer ve başka bir vektöre (v) çevrilir.
3. İki vektör arasındaki benzerlik, kosinüs benzerliği ya da nokta çarpımıyla hesaplanır ([Kosinüs benzerliği](./cosine-similarity), [Nokta çarpımı benzerliği](./dot-product-similarity)).

<VecBiEncoderTowersDiagram />

Bu yapının özü şudur: iki metin birbirini **hiç görmez**. Sorgu kodlanırken model belgeyi bilmez, belge kodlanırken sorguyu bilmez. Aralarındaki tek temas, en sondaki benzerlik hesabıdır. Bu bir zayıflık gibi görünür, ama aynı zamanda yöntemin bütün hızının kaynağıdır: belge vektörü sorguya bağlı olmadığı için önceden hesaplanıp bir indekse yazılabilir.

### Paylaşılan ve ayrı ağırlıklar

İki kule aynı modeli kullanabilir ya da ayrı modeller olabilir:

- **Paylaşılan ağırlıklar (Siyam ağı, siamese network):** İki kule aslında aynı modeldir. 2019'daki Sentence-BERT çalışması bu yapıyı kullandı; makalenin adı da "Siamese BERT-Networks" ifadesini içerir. Sorgu ile belgenin benzer türde metinler olduğu işler (iki cümlenin anlamca benzer olup olmadığı, yinelenen soruları bulmak) için doğaldır.
- **Ayrı ağırlıklar (asimetrik):** Sorgu ve belge için iki ayrı model eğitilir. 2020'deki DPR, soru ve pasaj için iki bağımsız BERT-base modeli kullandı ([Yoğun getirme](./dense-retrieval)). Kısa sorular ile uzun pasajlar farklı türde metinler olduğu için, her tarafın kendi modelini öğrenmesine izin verir.

### Havuzlama

Bir kodlayıcı her token için ayrı bir vektör üretir. Tek bir metin vektörü elde etmek için bunların birleştirilmesi gerekir; buna havuzlama (**pooling**) denir. Yaygın iki yol, `[CLS]` token'ının vektörünü almak (DPR böyle yaptı) ya da bütün token vektörlerinin ortalamasını almaktır. Cümle vektörlerinin nasıl oluşturulduğu [Cümle gömme vektörleri](./sentence-embeddings) konusunda ayrıntılı anlatılıyor.

::: tip Akılda tutun
Çift kodlayıcıda sorgu ve belge ayrı ayrı vektöre çevrilir ve yalnızca en sonda bir benzerlik hesabıyla karşılaşır. Belge vektörleri bu sayede önceden hesaplanabilir.
:::

## Oyuncak bir çift kodlayıcı

Gerçek bir kodlayıcı standart kütüphaneyle çalıştırılamaz. Aşağıdaki kod, birkaç kavramı 3 boyutlu vektörlere eşleyen **sahte** bir kodlayıcı kullanıyor: boyutlar kabaca "teslimat", "para" ve "iade" anlamına geliyor. Gerçek modeller yüzlerce ya da binlerce boyutlu vektörler üretir ve bu eşleşmeleri veriden öğrenir. Kod ayrıca kodlayıcının kaç kez çağrıldığını sayıyor; çift kodlayıcının asıl derdi bu sayıdır.

```python
import math
import re

kodlayici_cagrisi = 0
kavramlar = {
    "kargo": (1.0, 0.0, 0.0), "teslimat": (1.0, 0.0, 0.0), "paket": (0.8, 0.0, 0.1),
    "ücret": (0.0, 1.0, 0.0), "para": (0.0, 1.0, 0.0), "fiyat": (0.0, 0.9, 0.0),
    "iade": (0.2, 0.1, 1.0), "geri": (0.1, 0.0, 0.6),
}


def tr_kucuk(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


def sahte_kodlayici(metin):
    global kodlayici_cagrisi
    kodlayici_cagrisi += 1
    v = [0.0, 0.0, 0.0]
    for sozcuk in re.findall(r"\w+", tr_kucuk(metin)):
        for kok, k in kavramlar.items():
            if sozcuk.startswith(kok):
                v = [a + b for a, b in zip(v, k)]
    boy = math.sqrt(sum(x * x for x in v)) or 1.0
    return [x / boy for x in v]


def kosinus(a, b):
    return sum(x * y for x, y in zip(a, b))


belgeler = [
    "Kargo ücreti sipariş tutarına göre hesaplanır.",
    "Paketiniz teslimat şubesinde bekliyor.",
    "İade için ürünü geri gönderin.",
    "Fiyatlara KDV dahildir.",
]
belge_vektorleri = [sahte_kodlayici(b) for b in belgeler]
print("indeksleme sonrası kodlayıcı çağrısı:", kodlayici_cagrisi)

sorgular = ["Teslimat parası ne kadar?", "Ürünü nasıl iade ederim?", "Paket nerede?"]
for sorgu in sorgular:
    q = sahte_kodlayici(sorgu)
    puanlar = [kosinus(q, v) for v in belge_vektorleri]
    en_iyi = max(range(len(belgeler)), key=lambda i: puanlar[i])
    print(f"{sorgu:28} → {belgeler[en_iyi]}  ({puanlar[en_iyi]:.2f})")
print("toplam kodlayıcı çağrısı:", kodlayici_cagrisi)
```

```text
indeksleme sonrası kodlayıcı çağrısı: 4
Teslimat parası ne kadar?    → Kargo ücreti sipariş tutarına göre hesaplanır.  (1.00)
Ürünü nasıl iade ederim?     → İade için ürünü geri gönderin.  (1.00)
Paket nerede?                → Paketiniz teslimat şubesinde bekliyor.  (1.00)
toplam kodlayıcı çağrısı: 7
```

`sahte_kodlayici` her çağrıldığında `kodlayici_cagrisi` sayacını bir artırıyor; `global` sözcüğü fonksiyonun dışarıdaki sayacı değiştirmesine izin verir. Fonksiyon metindeki her sözcüğü kavram sözlüğünde arıyor, bulunan vektörleri topluyor ve sonucu boyu 1 olacak şekilde normalleştiriyor. Vektörler normalleştirildiği için `kosinus` fonksiyonundaki basit nokta çarpımı kosinüs benzerliğine eşittir ([Vektör normalleştirme](./vector-normalization)).

Çıktıdaki iki sayıya dikkat edin. İndeksleme dört belge için dört çağrı yaptı. Sonra üç sorgu için yalnızca üç çağrı daha yapıldı; toplam 7. Hiçbir sorgu sırasında belgeler yeniden kodlanmadı. Sorgu sayısı 3'ten 3 milyona çıksa bile belge tarafındaki iş artmaz.

Üç sorgu da doğru belgeyi buldu, üstelik ortak sözcük olmadan: "Teslimat parası" ile "Kargo ücreti" aynı vektöre gidiyor. Puanların hepsinin tam 1,00 çıkması oyuncak kodlayıcının bir özelliğidir: sahte kavram sözlüğü, eşleşen metinlere birebir aynı vektörü veriyor. Gerçek modeller böyle yuvarlak sayılar üretmez.

Kodda `tr_kucuk` kullanılmasının bir nedeni var: Python'un `lower()` metodu "İade" sözcüğünü "iade"ye değil, görünmez bir nokta işareti içeren başka bir diziye çevirir ve sözcük kavram sözlüğünde bulunamaz. Bu tuzak [Tam metin araması](./full-text-search) konusunda anlatılıyor.

## Maliyet: neden hızlı?

N belge ve Q sorgu için çift kodlayıcı modeli `N + Q` kez çalıştırır: her belge bir kez, her sorgu bir kez. Sorguyu ve belgeyi birlikte okuyan bir model ise (çapraz kodlayıcı) her çift için ayrı bir çalıştırma gerektirir: `N × Q`. Belge vektörleriyle yapılan benzerlik hesapları da vardır, ama bunlar birkaç yüz çarpma ve toplamadan ibarettir ve bir sinir ağı çalıştırmanın yanında çok ucuzdur. Üstelik bu hesaplar da [Yaklaşık en yakın komşu](./approximate-nearest-neighbor) indeksleriyle belgelerin küçük bir kısmına indirilebilir.

<VecEncoderCostGridDiagram />

Aşağıdaki kod bu farkı farklı ölçeklerde sayıyor ve önceden hesaplanan vektörlerin ne kadar yer tutacağını hesaplıyor:

```python
def cift_kodlayici_cagrisi(belge_sayisi, sorgu_sayisi):
    return belge_sayisi + sorgu_sayisi


def capraz_kodlayici_cagrisi(belge_sayisi, sorgu_sayisi):
    return belge_sayisi * sorgu_sayisi


print(f"{'belge':>11} {'sorgu':>7} {'çift':>13} {'çapraz':>17}")
for belge, sorgu in [(1_000, 100), (100_000, 1_000), (10_000_000, 1_000)]:
    print(f"{belge:>11,} {sorgu:>7,} {cift_kodlayici_cagrisi(belge, sorgu):>13,} {capraz_kodlayici_cagrisi(belge, sorgu):>17,}")

n = 10_000
print()
print("10.000 cümlede bütün çiftler:", f"{n * (n - 1) // 2:,}")

belge_sayisi, boyut = 10_000_000, 768
bayt = belge_sayisi * boyut * 4
print(f"{belge_sayisi:,} belge × {boyut} boyut × 4 bayt = {bayt / 1e9:.2f} GB")
```

```text
      belge   sorgu          çift            çapraz
      1,000     100         1,100           100,000
    100,000   1,000       101,000       100,000,000
 10,000,000   1,000    10,001,000    10,000,000,000

10.000 cümlede bütün çiftler: 49,995,000
10,000,000 belge × 768 boyut × 4 bayt = 30.72 GB
```

f-string'lerdeki `:>11,` biçimi, sayıyı 11 karakter genişliğinde sağa yaslar ve binlik ayıracı olarak virgül koyar (Python İngilizce biçimi kullanır). Tablo, toplama ile çarpma arasındaki farkı gösteriyor: 10 milyon belge ve 1.000 sorgu için çift kodlayıcı yaklaşık 10 milyon, çapraz kodlayıcı 10 milyar model çalıştırması gerektirir. Üstelik çift kodlayıcının 10 milyonluk payının neredeyse hepsi indekslemededir ve bir kez yapılır; her yeni sorgu yalnızca bir çalıştırma ekler.

İkinci satır, Sentence-BERT makalesindeki ünlü örneğin sayısıdır. 10.000 cümle arasında en benzer çifti bulmak için bütün çiftleri bir çapraz kodlayıcıdan geçirmek yaklaşık 50 milyon çalıştırma demektir; Sentence-Transformers belgelerine göre bu yaklaşık 65 saat sürer. Çift kodlayıcıyla yalnızca 10.000 cümle kodlanır ve iş yaklaşık 5 saniyede biter. Bu karşılaştırma [BERT mimarisi](../10-large-language-models/bert-architecture) konusunda da anlatıldı.

Son satır hızın bedelini gösteriyor: depolama. 10 milyon belgenin 768 boyutlu vektörleri, her sayı 4 baytlık bir ondalıklı sayı (`float32`) olarak saklanırsa yaklaşık 30,7 GB yer tutar. Bu bellek ve disk maliyetini azaltmanın yolları [Vektör depolama](./vector-storage) ve [Vektör nicemleme](./vector-quantization) konularında.

::: tip Akılda tutun
Çift kodlayıcı N belge ve Q sorgu için modeli N + Q kez, çapraz kodlayıcı N × Q kez çalıştırır. Çift kodlayıcının bedeli, önceden hesaplanan vektörlerin depolanmasıdır.
:::

## Doğruluğun bedeli: bilgi darboğazı

Çift kodlayıcı, bir belgenin bütün içeriğini sorguyu bilmeden tek bir sabit uzunluklu vektöre sıkıştırmak zorundadır. Belgede on farklı konu geçiyorsa, vektör bunların hepsini aynı anda temsil etmeye çalışır ve kullanıcının hangisini soracağını bilemez. Bu sıkıştırmaya bilgi darboğazı (**information bottleneck**) diyebiliriz. Sorguyu ve belgeyi birlikte okuyan bir model ise sorgunun hangi kısmının belgenin hangi kısmıyla eşleştiğine doğrudan bakabilir.

Sentence-Transformers belgeleri farkı açıkça yazar: çapraz kodlayıcılar çift kodlayıcılardan daha iyi sonuç verir, ama büyük koleksiyonlara ölçeklenmez. 2021'deki BEIR çalışması da benzer bir tablo çizdi: 18 veri kümesinde en iyi ortalama sonuçları sorguyu ve belgeyi birlikte okuyan yeniden sıralayıcı ve token düzeyinde karşılaştırma yapan ColBERT verdi; tek vektörlü çift kodlayıcılar bazı veri kümelerinde güçlü, birçoğunda ise BM25'in gerisindeydi. Bu farkın somut bir örneği [Çapraz kodlayıcılar](./cross-encoders) konusunda.

Bu yüzden çift kodlayıcının doğal yeri **ilk aşamadır**: milyonlarca belgeden birkaç yüz aday seçmek. Bu adayları en doğru şekilde sıralamak ise çoğu zaman daha pahalı bir modelin işidir.

## Asimetrik arama ve önekler

Kısa bir soru ile uzun bir pasajı karşılaştırmak, iki benzer cümleyi karşılaştırmaktan farklı bir iştir. Ayrı ağırlıklı modeller bu farkı iki ayrı kuleyle çözer. Paylaşılan ağırlıklı bazı modeller ise metnin başına bir önek (**prefix**) ekleyerek modele hangi taraf olduğunu söyler. Örneğin `intfloat/multilingual-e5-large` modelinin kartı (Kasım 2026), sorguların başına `query: `, pasajların başına `passage: ` yazılmasını ister ve sıkça sorulan sorular kısmında bunun nedenini şöyle açıklar: model böyle eğitilmiştir, aksi halde başarım düşer. Aynı kart, modelin MIT lisanslı olduğunu ve metinlerin en fazla 512 token'a kesildiğini belirtir.

::: warning Önekleri unutmak
Öneklerle eğitilmiş bir modele öneksiz metin verirseniz, hata almazsınız; yalnızca sonuçlar sessizce kötüleşir. Bir gömme modelini kullanmaya başlamadan önce model kartını okuyun: önek, havuzlama yöntemi, benzerlik ölçüsü ve en uzun girdi orada yazar. Aynı öneki hem indekslemede hem sorguda doğru tarafa uygulayın.
:::

## Sentence Transformers ile kullanım

Gerçek bir çift kodlayıcıyı Python'da çalıştırmanın yaygın yolu Sentence Transformers kütüphanesidir. Aşağıdaki kod Sentence Transformers belgelerinin (2026) hızlı başlangıç sayfasından alınmıştır ve `sentence-transformers` paketinin kurulu olmasını, ilk çalıştırmada model dosyalarının indirilmesini gerektirir. Bu sayfa için çalıştırılmadı; çıktıları modele göre değişir.

```python
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("Qwen/Qwen3-Embedding-0.6B")

query = "Which planet is known as the Red Planet?"
documents = [
    "Jupiter is the largest planet in our solar system.",
    "Mars gets its reddish color from iron minerals in its soil.",
    "Photosynthesis lets plants turn sunlight into energy.",
]

query_embedding = model.encode_query(query)
document_embeddings = model.encode_document(documents)
print(query_embedding.shape, document_embeddings.shape)

scores = model.similarity(query_embedding, document_embeddings)[0]
for index in scores.argsort(descending=True):
    print(f"{scores[index]:.4f}: {documents[index]}")
```

Kod iki kuleyi açıkça ayırıyor: `encode_query` sorguyu, `encode_document` belgeleri kodluyor. Gerçek bir uygulamada `document_embeddings` bir kez hesaplanıp bir vektör veritabanına yazılır ([Vektör veritabanları](./vector-databases)); her istekte yalnızca `encode_query` çalışır. `model.similarity` sorgu vektörü ile bütün belge vektörleri arasındaki benzerlikleri hesaplar.

## Çapraz kodlayıcıyla birlikte kullanmak

Çift kodlayıcı ile çapraz kodlayıcı birbirinin rakibi değil, tamamlayıcısıdır. Yaygın yapı şöyledir:

1. Çift kodlayıcı (ve genellikle BM25) bütün koleksiyondan yaklaşık 100 aday getirir. Hızlıdır, çünkü belge vektörleri hazırdır.
2. Çapraz kodlayıcı yalnızca bu 100 adayı sorguyla birlikte okur ve yeniden sıralar. Yavaştır, ama yalnızca 100 çift için çalışır.

Sentence-Transformers belgeleri bu yapıyı "getir ve yeniden sırala" adıyla anlatır. Ayrıntılar [Yeniden sıralama](./reranking) ve [Çapraz kodlayıcılar](./cross-encoders) konularında.

::: warning Farklı modellerin vektörlerini karıştırmak
Her gömme modeli kendine özgü bir uzay oluşturur. A modeliyle kodlanmış belgeleri B modeliyle kodlanmış bir sorguyla aramak, boyut sayıları aynı olsa bile anlamsız sonuçlar verir; hata da vermez. Aynı modelin yeni bir sürümü bile uzayı değiştirebilir. Modeli değiştirdiğinizde bütün koleksiyonu yeniden kodlayın ve hangi vektörün hangi modelle üretildiğini üst veri olarak saklayın. Konu [Gömme kayması](./embedding-drift) sayfasında anlatılıyor.
:::

::: warning Eğitim verisinin türü önemlidir
Cümle benzerliği için eğitilmiş bir çift kodlayıcı ("bu iki cümle aynı şeyi mi söylüyor?") ile soru-pasaj getirme için eğitilmiş bir çift kodlayıcı ("bu pasaj bu sorunun cevabını içeriyor mu?") farklı işler yapar. Bir soru, cevabından çok başka bir soruya benzer; cümle benzerliği modeli bu yüzden cevabı değil, benzer soruları getirebilir. Model kartında modelin hangi görev için eğitildiğini kontrol edin.
:::

::: danger Belge vektörleri de kişisel veridir
Çift kodlayıcı, bütün belgelerin vektörlerini önceden hesaplayıp saklar. Bu vektörler metnin okunamaz bir özeti değildir: 2023'te yayımlanan bir çalışma (Morris ve arkadaşları, EMNLP 2023), yalnızca vektörden 32 token'lık metinlerin %92'sini birebir geri elde etti. Kişisel veri içeren belgelerin vektör indeksini, belgelerin kendisi kadar koruyun; silinmesi gereken bir belgenin vektörünü de silin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Çift kodlayıcı | bi-encoder | Sorguyu ve belgeyi ayrı ayrı vektöre çeviren model yapısı. |
| Kodlayıcı | encoder | Metni okuyup onu temsil eden sayılara çeviren model. |
| Kule | tower | Çift kodlayıcıda bir tarafı (sorgu ya da belge) kodlayan kol. |
| Siyam ağı | siamese network | İki kulenin aynı ağırlıkları paylaştığı yapı. |
| Havuzlama | pooling | Token vektörlerini tek bir metin vektörüne birleştirmek. |
| Bilgi darboğazı | information bottleneck | Bütün belgeyi sorguyu bilmeden tek bir vektöre sıkıştırma zorunluluğu. |
| Önek | prefix | Modele metnin sorgu mu pasaj mı olduğunu söyleyen başlangıç metni. |
| Çapraz kodlayıcı | cross-encoder | Sorguyu ve belgeyi birlikte okuyan, tek bir puan üreten model. |

## Özet

::: tip Özet
- Çift kodlayıcı sorguyu ve belgeyi ayrı ayrı vektöre çevirir; ikisi yalnızca sondaki benzerlik hesabında karşılaşır.
- İki kule aynı ağırlıkları paylaşabilir (Sentence-BERT) ya da ayrı olabilir (DPR). Token vektörleri havuzlamayla tek vektöre indirilir.
- N belge ve Q sorgu için model N + Q kez çalışır; belge vektörleri önceden hesaplanır. Çapraz kodlayıcı ise N × Q kez çalışır.
- Hızın bedeli depolamadır (10 milyon × 768 boyut ≈ 30,7 GB `float32`) ve bilgi darboğazıdır: belge sorguyu bilmeden tek vektöre sıkıştırılır.
- Önekleri, havuzlamayı ve benzerlik ölçüsünü model kartından öğrenin; farklı modellerin vektörlerini karıştırmayın.
- Çift kodlayıcının doğal yeri ilk aşamadır; adayları çapraz kodlayıcı yeniden sıralar.
:::

## Kaynaklar

- [Reimers ve Gurevych (2019): Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks (arXiv)](https://arxiv.org/abs/1908.10084)
- [Karpukhin ve arkadaşları (2020): Dense Passage Retrieval for Open-Domain Question Answering (arXiv)](https://arxiv.org/abs/2004.04906)
- [Sentence Transformers: Quickstart](https://sbert.net/docs/quickstart.html)
- [Sentence Transformers: Cross-Encoder uygulamaları (Bi-Encoder ile karşılaştırma)](https://sbert.net/examples/cross_encoder/applications/README.html)
- [intfloat/multilingual-e5-large model kartı (Hugging Face)](https://huggingface.co/intfloat/multilingual-e5-large)
- [Thakur ve arkadaşları (2021): BEIR (arXiv)](https://arxiv.org/abs/2104.08663)
- [Morris ve arkadaşları (2023): Text Embeddings Reveal (Almost) As Much As Text (arXiv)](https://arxiv.org/abs/2310.06816)
