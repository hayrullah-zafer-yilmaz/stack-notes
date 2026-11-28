---
title: Gömme modelleri (Embedding Models)
description: Bir gömme modelinin parçaları (kodlayıcı, havuzlama, normalleştirme), karşıtlık eğitimi, grup içi negatifler ve zor negatifler, Python ile zor negatif seçimi, Sentence-Transformers, E5, BGE, GTE, OpenAI, Cohere, Voyage ve Gemini aileleri, Türkçe için çok dilli modeller, sorgu ve belge önekleri, uzunluk sınırları, farklı modellerin vektörlerini karıştırmamak, model seçimi ve gizlilik.
---

# Gömme modelleri (Embedding Models)

Bir metni gömme vektörüne çeviren şey bir gömme modelidir (**embedding model**). Vektör veritabanınız ne kadar iyi olursa olsun, aramanın kalitesinin tavanını bu model belirler: model iki metnin benzer olduğunu "görmüyorsa", hiçbir indeks onları yan yana getiremez. Bu sayfada bir gömme modelinin içinde ne olduğunu, nasıl eğitildiğini, bugün hangi ailelerin bulunduğunu ve bir proje için nasıl seçileceğini göreceksiniz.

::: info Bu konuda
- Bir gömme modelinin parçaları
- Karşıtlık eğitimi, grup içi negatifler ve zor negatifler (Python)
- Çok aşamalı eğitim: E5 ve GTE
- Model aileleri (Kasım 2026)
- Türkçe için modeller
- Sorgu ve belge önekleri, uzunluk sınırları (Python)
- Farklı modellerin vektörleri karıştırılmaz
- Model seçimi ve gizlilik
:::

## Bir gömme modelinin parçaları

Bugünkü metin gömme modellerinin çoğu üç parçadan oluşur:

<VecEmbeddingModelPipelineDiagram />

1. **Kodlayıcı** (**encoder**). Metin önce token'lara bölünür. Bir Transformer kodlayıcı, BERT'te olduğu gibi her token'ı cümlenin geri kalanına bakarak işler ve her token için bir vektör üretir. BERT tarzı kodlayıcılar [BERT mimarisi](../10-large-language-models/bert-architecture) konusunda anlatıldı. Bazı yeni modeller kodlayıcı yerine LLM tarzı bir kod çözücüyü (**decoder**) temel alır, ama çıktı yine her token için bir vektördür.
2. **Havuzlama** (**pooling**). Token vektörlerinin sayısı metnin uzunluğuna bağlıdır; oysa bize sabit uzunlukta tek bir vektör gerekir. Havuzlama, token vektörlerini tek bir vektöre indirir. En yaygın iki yol, bütün token vektörlerinin ortalamasını almak ya da başa konan özel bir token'ın (`[CLS]`) vektörünü kullanmaktır. Ayrıntılar [Cümle gömme vektörleri](./sentence-embeddings) konusunda.
3. **Normalleştirme.** Birçok model, çıktı vektörünü birim uzunluğa getirir. Böylece kosinüs benzerliği ile nokta çarpımı aynı sonucu verir. Bkz. [Vektör normalleştirme](./vector-normalization).

Bu yapıya, her metnin ayrı ayrı ve bağımsız olarak vektöre çevrildiği için çift kodlayıcı (**bi-encoder**) denir. Sorgu ile belgeyi birlikte okuyan çapraz kodlayıcılardan farkı [Çift kodlayıcılar](./bi-encoders) ve [Çapraz kodlayıcılar](./cross-encoders) konularında anlatılıyor.

::: tip Akılda tutun
Bir gömme modeli metni token'lara böler, her token için bir vektör üretir, bunları tek bir vektörde toplar ve çoğu zaman birim uzunluğa getirir. Bu adımların hepsi modelin bir parçasıdır; birini değiştirmek modeli değiştirmek demektir.
:::

## Karşıtlık eğitimi

Sıradan bir BERT modelinin token vektörlerinin ortalamasını alarak da bir cümle vektörü elde edebilirsiniz. Ama BERT cümle benzerliği için eğitilmemiştir ve bu vektörler arama için iyi sonuç vermez. Reimers ve Gurevych 2019'da yayımladıkları Sentence-BERT (SBERT) çalışmasında sorunu iki yönden ele aldı. BERT'in iki cümleyi birlikte okuyarak karşılaştırması çok yavaştı: yazarlara göre 10.000 cümle içinde en benzer çifti bulmak BERT ile yaklaşık 65 saat sürüyordu. SBERT her cümleyi ayrı ayrı vektöre çeviren bir yapı kurdu ve onu benzer cümleleri yakınlaştıracak şekilde ince ayardan geçirdi; aynı iş yaklaşık 5 saniyeye indi.

Bugünkü modellerin çoğu karşıtlık eğitimiyle (**contrastive training**) eğitilir. Fikir [Çok modlu gömme vektörleri](./multimodal-embeddings) konusunda CLIP üzerinden anlatıldı; metin modellerinde de aynıdır:

- Eğitim verisi, birbiriyle ilişkili metin çiftlerinden oluşur: bir soru ve cevabı, bir başlık ve makalesi, bir sorgu ve tıklanan belge. Bunlara pozitif çift denir.
- Model, her sorgunun vektörünü kendi pozitifine yaklaştırır, **negatiflere** uzaklaştırır.
- Kayıp, doğru belgeye verilen olasılığın eksi logaritmasıdır; doğru belge bütün negatiflerden açıkça yakın olduğunda kayıp sıfıra iner.

Örneğin `sentence-transformers/all-MiniLM-L6-v2` modelinin kartı, modelin 1 milyardan fazla cümle çifti üzerinde bu tür bir hedefle eğitildiğini yazar: her gruptaki çiftlerin kosinüs benzerlikleri hesaplanır ve doğru eşleşmelere karşı çapraz entropi kaybı uygulanır.

### Negatifler nereden gelir?

**Grup içi negatifler** (**in-batch negatives**). Eğitimde birlikte işlenen bir gruptaki diğer sorguların pozitif belgeleri, her sorgu için hazır negatiftir. 128 çiftlik bir grupta her sorgu, 1 pozitife karşı 127 negatifle yarışır. Bu, ayrıca negatif toplamaya gerek bırakmaz.

**Zor negatifler** (**hard negatives**). Rastgele negatiflerin çoğu çok kolaydır: "kargom ne zaman gelir?" sorgusuna "şifremi nasıl değiştiririm" belgesi zaten uzaktır ve model bundan pek bir şey öğrenmez. Zor negatif, sorguya **benzeyen ama doğru cevap olmayan** bir belgedir. Karpukhin ve arkadaşlarının 2020'de yayımladığı DPR (Dense Passage Retrieval) çalışması, zor negatifleri BM25 ile buldu: sorgu sözcüklerinin çoğuyla eşleşen ama cevabı içermeyen pasajlar. Makalede en iyi ayar, 128'lik gruplarla grup içi negatiflere ek olarak her soruya bir BM25 negatifi eklemekti. Yazarlar tek bir BM25 negatifinin sonucu belirgin biçimde iyileştirdiğini, ikincisinin ise ek bir katkı yapmadığını bildirdi. BM25 [BM25 sıralama fonksiyonu](./bm25) konusunda anlatılıyor.

<VecContrastiveTrainingDiagram />

Aşağıdaki kod zor negatiflerin neden daha öğretici olduğunu gösteriyor. "Model" olarak çok basit bir şey kullanılıyor: her sözcüğün ilk beş harfini alan bir sözcük torbası vektörü. Gerçek bir gömme modeli değildir, ama sözcük örtüşmesine bakarak benzerlik verir. Zor negatifler, havuzdan sorguyla en çok sözcük paylaşan belgeler seçilerek bulunuyor; BM25'in yaptığı işin basit bir taklidi.

```python
import math
import random
from collections import Counter


def sozcukler(metin):
    return [s[:5] for s in metin.lower().split()]


def vektor(metin):
    return Counter(sozcukler(metin))


def kosinus(a, b):
    nokta = sum(a[k] * b[k] for k in a)
    return nokta / (math.sqrt(sum(x * x for x in a.values())) * math.sqrt(sum(x * x for x in b.values())))


def kayip(sorgu, pozitif, negatifler, sicaklik=0.1):
    puanlar = [kosinus(vektor(sorgu), vektor(m)) / sicaklik for m in [pozitif] + negatifler]
    en_buyuk = max(puanlar)
    payda = sum(math.exp(p - en_buyuk) for p in puanlar)
    return -(puanlar[0] - en_buyuk - math.log(payda))


sorgu = "kargom ne zaman gelir"
pozitif = "kargonuz iki iş günü içinde gelir"
havuz = [
    "kargo ücreti ne kadar",
    "kargo takip numarası nerede",
    "şifremi nasıl değiştiririm",
    "mağaza saat kaçta açılır",
    "faturamı nereden indiririm",
    "iade ne zaman yapılır",
]

ortusme = {m: len(set(sozcukler(sorgu)) & set(sozcukler(m))) for m in havuz}
zor_negatifler = sorted(havuz, key=lambda m: -ortusme[m])[:2]
rastgele_negatifler = random.Random(1).sample(havuz, 2)

print("zor negatifler     :", zor_negatifler)
print("rastgele negatifler:", rastgele_negatifler)
print(f"kayıp (rastgele): {kayip(sorgu, pozitif, rastgele_negatifler):.3f}")
print(f"kayıp (zor)     : {kayip(sorgu, pozitif, zor_negatifler):.3f}")
```

```text
zor negatifler     : ['kargo ücreti ne kadar', 'iade ne zaman yapılır']
rastgele negatifler: ['kargo takip numarası nerede', 'faturamı nereden indiririm']
kayıp (rastgele): 0.201
kayıp (zor)     : 1.793
```

`sozcukler` her sözcüğün ilk beş harfini alır; böylece "kargom", "kargonuz" ve "kargo" aynı "kargo" köküne iner. `Counter` her kökün kaç kez geçtiğini sayar ve sözlük gibi davranır; `a[k]` olmayan bir anahtar için 0 döndürür. `kayip`, pozitif ve negatiflerin puanlarını sıcaklığa böler ve doğru belgenin olasılığının eksi logaritmasını hesaplar. Bu satırdaki hesap, softmax'ı açıkça yazmadan aynı sonucu veren, sayısal olarak güvenli bir yazımdır.

`ortusme` her aday için sorguyla ortak kök sayısını tutar. En çok ortak kökü olan iki aday zor negatif seçildi: "kargo ücreti ne kadar" ("kargo" ve "ne" ortak) ve "iade ne zaman yapılır" ("ne" ve "zaman" ortak). İkisi de sorguya yüzeyde benziyor, ama soruyu cevaplamıyor.

Kayıplara bakın: rastgele negatiflerle kayıp 0,201, zor negatiflerle 1,793. Rastgele negatifler zaten uzakta olduğu için model "işini yapıyor" görünüyor ve kayıp küçük; eğitim bu örnekten çok az şey öğrenir. Zor negatifler pozitife yakın olduğu için kayıp büyük; eğitim tam da bu karışıklığı gidermeye çalışır. Model, yalnızca "kargo" sözcüğüne bakarak karar vermemeyi zor negatiflerden öğrenir.

::: warning Zor negatif aslında pozitif olabilir
Zor negatifleri otomatik bulduğunuzda, bazıları gerçekte doğru cevap olabilir. "Kargo teslim süresi kaç gün" belgesi, "kargom ne zaman gelir" sorgusu için etiketlenmemiş ama geçerli bir cevaptır. Böyle bir belgeyi negatif olarak kullanmak, modele doğru cevabı uzaklaştırmayı öğretir. Bu sorun yanlış negatif (**false negative**) olarak bilinir. Zor negatif havuzunu örnekleyerek elle denetleyin ve pozitife çok yakın puan alan adayları ya çıkarın ya da bir çapraz kodlayıcıyla yeniden puanlayın.
:::

## Çok aşamalı eğitim: E5 ve GTE

Bugünkü güçlü modeller genellikle iki aşamada eğitilir:

1. **Zayıf denetimli ön eğitim.** İnternetten çok büyük miktarda, kendiliğinden eşleşmiş metin çifti toplanır: başlık ve gövde, soru ve kabul edilmiş cevap, bağlantı metni ve hedef sayfa. Etiketler gürültülüdür ama çok sayıdadır.
2. **Denetimli ince ayar.** Daha küçük, insanlar tarafından etiketlenmiş ve zor negatiflerle zenginleştirilmiş veri kümeleriyle model inceltilir.

Wang ve arkadaşlarının Aralık 2022'de yayımladığı E5 bu yolu izledi: CCPairs adını verdikleri büyük ve ayıklanmış bir metin çifti kümesiyle zayıf denetimli karşıtlık ön eğitimi yaptılar. Yazarlara göre E5, etiketli veri kullanmadan BEIR arama kıyaslamasında güçlü BM25 taban çizgisini geçen ilk model oldu. Li ve arkadaşlarının Ağustos 2023'te yayımladığı GTE de çok aşamalı karşıtlık eğitimini kullandı; yazarlar 110 milyon parametreli taban modelin MTEB'de OpenAI'nin o zamanki gömme API'sini ve kendisinden 10 kat büyük modelleri geçtiğini bildirdi.

::: tip Akılda tutun
Gömme modelleri, ilişkili metin çiftlerini yakınlaştırıp ilişkisizleri uzaklaştırarak eğitilir. Zor negatifler, modelin yüzeysel sözcük benzerliğinin ötesine geçmesini sağlar; çok aşamalı eğitim önce büyük ve gürültülü veriden, sonra küçük ve temiz veriden öğrenir.
:::

## Model aileleri

Aşağıdaki tablo Kasım 2026 itibarıyla resmi model kartlarından ve belgelerden derlendi. Bir sıralama değildir; hangi modelin sizin işinizde daha iyi olduğu ancak kendi verinizle ölçülerek bulunur.

| Aile ve örnek model | Kaynak | Boyut | En uzun girdi | Lisans ya da erişim |
| --- | --- | --- | --- | --- |
| Sentence-Transformers `all-MiniLM-L6-v2` | Hugging Face model kartı | 384 | 256 kelime parçası (fazlası kesilir) | Apache-2.0 |
| Sentence-Transformers `paraphrase-multilingual-MiniLM-L12-v2` | Hugging Face model kartı, 50 dil | 384 | 128 token | Apache-2.0 |
| E5 `multilingual-e5-large` | Model kartı, teknik rapor 2024 | 1.024 | 512 token | MIT |
| BGE `bge-m3` | Model kartı, makale Şubat 2024 | 1.024 | 8.192 token | MIT |
| GTE | Makale, Ağustos 2023 | modele göre | modele göre | Model kartına bakın |
| OpenAI `text-embedding-3-small` / `-large` | Ocak 2024 | 1.536 / 3.072 | 8.192 token | API |
| Cohere `embed-v4.0` | Cohere belgeleri, 2026 | 1.536 | 128 bin token | API |
| Cohere `embed-v5.0-pro` / `-fast` | Cohere belgeleri, 2026 | 2.048 | 128 bin token | API |
| Voyage `voyage-4-large`, `voyage-4`, `voyage-4-lite` | Voyage belgeleri, Ocak 2026 | 1.024 | 32.000 token | API |
| Voyage `voyage-4-nano` | Voyage belgeleri | 1.024 | 32.000 token | Açık ağırlıklı, Hugging Face'te |
| Google `gemini-embedding-001` | Google belgeleri, Haziran 2025 | 3.072 | 2.048 token | API |
| Google `gemini-embedding-2` | Google belgeleri, Nisan 2026 | 3.072 | 8.192 token | API |

Birkaç not:

- **`bge-m3`** tek bir modelde üç tür çıktı verir: yoğun vektör, sözcük ağırlıklarından oluşan seyrek vektör ve token başına çoklu vektör (ColBERT tarzı). Seyrek vektörler [Seyrek gömme vektörleri](./sparse-embeddings), yoğun ve seyrek aramanın birleştirilmesi [Hibrit arama](./hybrid-search) konusunda anlatılıyor.
- **Açık ağırlıklı modelleri** (Sentence-Transformers, E5, BGE, GTE, `voyage-4-nano`) kendi sunucunuzda çalıştırabilirsiniz; metinleriniz dışarı çıkmaz. Açık ağırlıklı modellerin genel özellikleri [Açık ağırlıklı modeller](../10-large-language-models/open-weight-models) konusunda.
- **API olarak sunulan modeller** kurulum gerektirmez ve genellikle daha uzun girdileri kabul eder, ama her istek bir ağ çağrısıdır ve metinleriniz sağlayıcıya gider.

## Türkçe için modeller

İngilizce için eğitilmiş bir model Türkçe metinlerde zayıf kalır. Türkçe ya da karışık dilli bir koleksiyon için çok dilli (**multilingual**) bir model seçin:

- **`multilingual-e5-large`**: model kartına göre XLM-RoBERTa'dan gelen yaklaşık 100 dili destekler ve kartındaki değerlendirmeler arasında Türkçe görevler de bulunur (örneğin MTEB'in Türkçe niyet sınıflandırması ve Türkçe-İngilizce Tatoeba eşleştirmesi). Kart, kaynakları az olan dillerde başarımın düşebileceği uyarısını da yapar.
- **`bge-m3`**: model kartına göre 100'den fazla dili destekler ve 8.192 token'a kadar uzun girdileri kabul eder.
- **`paraphrase-multilingual-MiniLM-L12-v2`**: 50 dili destekleyen küçük ve hızlı bir modeldir; ama en uzun girdisi 128 token'dır. Kullanmadan önce kartındaki dil listesinde Türkçeyi doğrulayın.
- **Ticari API'ler**: Cohere `embed-multilingual-v3.0` için 100'den fazla dil, Google `gemini-embedding-2` için 100'den fazla dil belirtilir; Voyage `voyage-4` ve `voyage-4-large` çok dilli arama için önerilir.

Çok dilli modellerin bir avantajı daha vardır: Türkçe bir sorgu, İngilizce bir belgeyi bulabilir, çünkü iki dildeki aynı anlam aynı bölgeye düşer. Çok dilli dil modelleri [Çok dilli modeller](../10-large-language-models/multilingual-models) konusunda anlatıldı.

::: warning Uzunluk sınırını sözcükle ölçmek
Model sınırları token cinsindendir ve Türkçe gibi bol ekli dillerde bir sözcük çoğu zaman birden fazla token'a bölünür. 512 token'lık bir sınır, Türkçe bir metinde 512 sözcükten belirgin biçimde azına karşılık gelebilir. Parça boyutunu modelin kendi token'laştırıcısıyla ölçün.
:::

## Sorgu ve belge önekleri

Arama asimetrik bir iştir: sorgular kısa ve soru biçimindedir ("kargom ne zaman gelir"), belgeler uzun ve açıklayıcıdır. Birçok model bu farkı, metnin başına eklenen bir önekle (**prefix**) ya da bir talimatla öğrenir. Bu önekler modelin eğitiminin bir parçasıdır; atlamak kaliteyi düşürür.

| Model | Ne yapmanız gerekir? |
| --- | --- |
| `multilingual-e5-large` | Her girdi `"query: "` ya da `"passage: "` ile başlamalıdır, Türkçe metinlerde bile. Model kartının SSS bölümü, önek kullanılmazsa başarımın düştüğünü yazar. |
| `bge-m3` | Model kartına göre sorgulara talimat eklemek gerekmez; önceki BGE modellerinden farkı budur. |
| Voyage | `input_type` parametresi `query` ise metnin başına "Represent the query for retrieving supporting documents:", `document` ise "Represent the document for retrieval:" eklenir. |
| Cohere | `input_type` (`search_query`, `search_document`, `classification`, `clustering`, `image`) v3 ve sonraki modellerde zorunludur. |
| Google | `gemini-embedding-001` için `task_type` parametresi (`RETRIEVAL_QUERY`, `RETRIEVAL_DOCUMENT` ve diğerleri); `gemini-embedding-2` için bu parametre yerine prompt'a bir görev öneki eklenir. |

Önekleri ve modelle ilgili diğer kuralları uygulamanın en güvenli yolu, bunları her yerde elle yazmak değil, tek bir sınıfta toplamaktır. Aşağıdaki kod küçük bir vektör deposu sınıfı tanımlıyor. Gerçek bir model çağrılmıyor: `sahte_gomme`, `hashlib` ile metinden sabit ama anlamsız sayılar üretiyor. Anlam taşımaz; yalnızca deponun kurallarını göstermek için var. Sınıf üç kuralı uygular: sorgulara ve belgelere doğru öneki ekler, uzun metinleri sessizce kesilmeden önce reddeder ve başka bir modelden gelen vektörleri kabul etmez.

```python
import hashlib
import math


def sahte_gomme(metin, model, boyut):
    sayilar = []
    sayac = 0
    while len(sayilar) < boyut:
        ozet = hashlib.sha256(f"{model}|{metin}|{sayac}".encode()).digest()
        sayilar.extend(b / 255 - 0.5 for b in ozet)
        sayac += 1
    v = sayilar[:boyut]
    uzunluk = math.sqrt(sum(x * x for x in v))
    return [x / uzunluk for x in v]


class VektorDeposu:
    def __init__(self, model, boyut, sorgu_oneki="query: ", belge_oneki="passage: ", en_fazla_sozcuk=300):
        self.model = model
        self.boyut = boyut
        self.sorgu_oneki = sorgu_oneki
        self.belge_oneki = belge_oneki
        self.en_fazla_sozcuk = en_fazla_sozcuk
        self.kayitlar = []

    def _kodla(self, metin, onek):
        if len(metin.split()) > self.en_fazla_sozcuk:
            raise ValueError(f"metin {self.en_fazla_sozcuk} sözcükten uzun, model sessizce kesebilir; önce parçalayın")
        return sahte_gomme(onek + metin, self.model, self.boyut)

    def sorgu_vektoru(self, metin):
        return self._kodla(metin, self.sorgu_oneki)

    def belge_ekle(self, metin):
        self.kayitlar.append((metin, self._kodla(metin, self.belge_oneki)))

    def vektor_ekle(self, metin, vektor, model):
        if model != self.model or len(vektor) != self.boyut:
            raise ValueError(f"bu depo {self.model} ({self.boyut} boyut) içindir, gelen: {model} ({len(vektor)} boyut)")
        self.kayitlar.append((metin, vektor))


depo = VektorDeposu("ornek-e5", boyut=8)
depo.belge_ekle("Kargonuz iki iş günü içinde gelir.")
sorgu = depo.sorgu_vektoru("Kargo ne zaman gelir?")
print(len(depo.kayitlar), "kayıt,", len(sorgu), "boyutlu sorgu vektörü")

try:
    depo.vektor_ekle("eski kayıt", sahte_gomme("eski kayıt", "baska-model", 8), model="baska-model")
except ValueError as hata:
    print("✗ ValueError:", hata)

try:
    depo.belge_ekle("sözleşme " * 400)
except ValueError as hata:
    print("✗ ValueError:", hata)
```

```text
1 kayıt, 8 boyutlu sorgu vektörü
✗ ValueError: bu depo ornek-e5 (8 boyut) içindir, gelen: baska-model (8 boyut)
✗ ValueError: metin 300 sözcükten uzun, model sessizce kesebilir; önce parçalayın
```

`sahte_gomme`, SHA-256 özet fonksiyonunun ürettiği 32 baytı -0,5 ile +0,5 arasındaki sayılara çevirir ve gerektiği kadar tekrarlar. Özete model adı da girdiği için, aynı metin farklı "modellerde" farklı vektörler verir; gerçek modellerde de durum budur.

`VektorDeposu` model adını, boyutu, önekleri ve uzunluk sınırını kendi içinde saklar. `belge_ekle` ve `sorgu_vektoru` aynı `_kodla` fonksiyonunu farklı öneklerle çağırır; böylece önek hiçbir yerde unutulamaz. Çıktıdaki iki hata iki ayrı korumayı gösteriyor:

- **Başka modelin vektörü reddedildi.** Boyut aynı (8) olduğu halde model adı farklı olduğu için. Boyut kontrolü tek başına yetmez; iki farklı model aynı boyutta vektör üretebilir.
- **Uzun metin reddedildi.** 400 sözcüklük bir metin, sınırı aşıyor. Gerçek kütüphaneler bu durumda çoğu zaman hata vermez, metni sessizce keser; belgenin sonu vektöre hiç girmez. Bu örnekte sınır kaba bir yaklaşım olarak sözcükle ölçülüyor; gerçek bir sistemde modelin token'laştırıcısıyla ölçün.

::: warning Önekleri bir yerde unutmak
Belgeleri `"passage: "` önekiyle indeksleyip sorguları öneksiz göndermek hata vermez; yalnızca sonuçlar sessizce kötüleşir. Önekleri, model adını ve sürümünü tek bir yapılandırmada tutun ve hem indeksleme hem sorgu kodunun aynı yapılandırmayı kullandığını test edin.
:::

::: warning Sessiz kesme
`all-MiniLM-L6-v2` 256 kelime parçasından, `multilingual-e5-large` 512 token'dan uzun metinleri keser. Uzun bir belgeyi tek seferde vektöre çevirirseniz, vektör yalnızca belgenin başını temsil eder ve sonundaki bilgi aramada hiç bulunmaz. Belgeleri modelin sınırına uygun parçalara bölün; bkz. [Belge gömme vektörleri](./document-embeddings).
:::

## Farklı modellerin vektörleri karıştırılmaz

Her model kendi uzayını kurar. İki farklı modelin vektörleri, boyutları aynı olsa bile karşılaştırılamaz; aynı modelin yeni bir sürümü bile çoğu zaman yeni bir uzay demektir. Google'ın belgesi bunu açıkça yazar: `gemini-embedding-001` ile `gemini-embedding-2` uzayları uyumsuzdur ve yeni modele geçmek bütün verinin yeniden vektöre çevrilmesini gerektirir. Bunun geometrik nedeni [Gömme uzayları](./embedding-spaces) konusunda gösteriliyor.

Bazı sağlayıcılar uyumluluğu özellikle sağlar ve belgeler: Voyage belgelerine göre `voyage-4` serisinin bütün modellerinin vektörleri birbiriyle uyumludur; Cohere ise `embed-v5.0-pro` ile `embed-v5.0-fast` modellerinin aynı uzayı paylaştığını, belgeleri `pro` ile indeksleyip sorguları `fast` ile göndermeyi önerdiğini yazar. Bu tür uyumluluk yalnızca sağlayıcı açıkça belgelediğinde vardır; varsaymayın.

Modeli değiştirmek, bir veritabanı göçü gibi planlanmalıdır: yeni model için ayrı bir koleksiyon kurun, bütün belgeleri yeniden vektöre çevirin, iki koleksiyonu aynı sorgularla karşılaştırın ve sonra geçiş yapın. Zaman içinde vektörlerin kayması [Gömme kayması](./embedding-drift), iki uzayı birbirine eşleme yöntemleri [Gömme hizalama](./embedding-alignment) konusunda anlatılıyor.

::: tip Akılda tutun
Bir koleksiyondaki bütün vektörler aynı model, aynı sürüm, aynı önek kuralı ve aynı boyutla üretilmelidir. Bu bilgileri vektörlerin yanında saklayın ve her eklemede denetleyin.
:::

## Model seçimi

Bir proje için gömme modeli seçerken şu sorulara cevap verin:

- **Dil.** Verileriniz Türkçe mi, karışık mı? Türkçe görevlerde değerlendirilmiş çok dilli bir model seçin.
- **Alan.** Hukuk, tıp, kod ya da finans gibi özel bir alanda mısınız? Genel modeller özel terimlerde zayıf kalabilir; bazı sağlayıcılar alana özel modeller sunar (Voyage belgelerinde `voyage-law-2`, `voyage-finance-2`, `voyage-code-4` gibi).
- **Uzunluk.** Parçalarınız kaç token? Model sınırının altında kalmalı.
- **Boyut ve maliyet.** Kaç vektör saklayacaksınız? Bellek hesabı [Gömme boyutları](./embedding-dimensions) konusunda. Kısaltılabilen (MRL) modeller esneklik sağlar.
- **Barındırma ve lisans.** Metinleriniz kurum dışına çıkabilir mi? Çıkamıyorsa açık ağırlıklı bir modeli kendi sunucunuzda çalıştırın ve lisansını (Apache-2.0, MIT ya da daha kısıtlayıcı) kontrol edin.
- **Hız.** Saniyede kaç belge ve sorgu işlenecek? Küçük modeller (384 boyutlu MiniLM gibi) çok daha hızlıdır.

Sonra adayları **kendi verinizle** karşılaştırın: 50–200 gerçek sorgu ve her biri için doğru belgeler. Herkese açık kıyaslamalar başlangıç için yararlıdır; Muennighoff ve arkadaşlarının 2022'de yayımladığı MTEB, 58 veri kümesi, 112 dil ve 8 görev türünü kapsar. Ama aynı makalenin ana bulgusu, hiçbir yöntemin bütün görevlerde öne çıkmadığıdır. Kıyaslama tabloları sık değişir ve sizin alanınızı temsil etmeyebilir. Değerlendirme yöntemleri [Gömme değerlendirme](./embedding-evaluation) konusunda.

::: danger Gömme API'sine gönderilen metin kurumdan çıkar
Bir sağlayıcının gömme API'sini kullandığınızda, vektöre çevrilecek her metin sağlayıcının sunucularına gönderilir. Müşteri yazışmaları, sağlık kayıtları ya da sözleşmeler gibi hassas verileri göndermeden önce sağlayıcının veri saklama ve işleme koşullarını, kurumunuzun politikalarını ve yasal yükümlülüklerinizi kontrol edin. Gerekirse açık ağırlıklı bir modeli kendi altyapınızda çalıştırın.
:::

::: danger Vektörler metni geri verebilir
Bir gömme vektörünü "anonim bir sayı listesi" sanmayın. Morris ve arkadaşları 2023'te (EMNLP), metni vektörden adım adım yeniden kuran bir yöntemle 32 token'lık girdilerin %92'sini birebir geri elde ettiklerini ve klinik notların vektörlerinden tam ad gibi kişisel bilgileri çıkarabildiklerini gösterdi. Vektörleri, üretildikleri metin kadar hassas kabul edin: erişimi sınırlayın, şifreli saklayın ve silinen bir belgenin vektörünü de silin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Gömme modeli | embedding model | Bir metni (ya da başka bir girdiyi) gömme vektörüne çeviren model. |
| Kodlayıcı | encoder | Girdinin her parçası için vektör üreten model gövdesi. |
| Havuzlama | pooling | Token vektörlerini tek bir vektöre indirme. |
| Karşıtlık eğitimi | contrastive training | İlişkili çiftleri yakınlaştırıp ilişkisizleri uzaklaştırarak eğitme. |
| Pozitif çift | positive pair | Birbirine yakın olması gereken iki metin. |
| Grup içi negatif | in-batch negative | Aynı eğitim grubundaki diğer örneklerin pozitiflerini negatif olarak kullanma. |
| Zor negatif | hard negative | Sorguya benzeyen ama doğru cevap olmayan belge. |
| Yanlış negatif | false negative | Negatif sayılan ama aslında doğru cevap olan belge. |
| Önek | prefix | Modelin sorgu ve belgeyi ayırt etmesi için metnin başına eklenen ifade. |
| Çok dilli model | multilingual model | Birçok dili aynı uzaya yerleştiren model. |

## Özet

::: tip Özet
- Bir gömme modeli kodlayıcı, havuzlama ve çoğu zaman normalleştirmeden oluşur ve her metni bağımsız olarak tek bir vektöre çevirir.
- Modeller karşıtlık eğitimiyle eğitilir. Grup içi negatifler ucuzdur; zor negatifler (DPR, 2020) modele yüzeysel benzerliğin ötesini öğretir, ama yanlış negatiflere dikkat etmek gerekir.
- Güçlü modeller çok aşamalı eğitilir: büyük, gürültülü çiftlerle ön eğitim, sonra etiketli veriyle ince ayar (E5, 2022; GTE, 2023).
- 2026'da yaygın aileler: Sentence-Transformers, E5, BGE, GTE (açık ağırlıklı) ve OpenAI, Cohere, Voyage, Google (API). Türkçe için `multilingual-e5-large` ve `bge-m3` gibi çok dilli modeller ya da çok dilli API'ler kullanın.
- Sorgu ve belge öneklerini (E5'te `"query: "` ve `"passage: "`) ya da `input_type` gibi parametreleri her yerde aynı biçimde uygulayın; uzunluk sınırını token cinsinden denetleyin.
- Farklı modellerin, hatta aynı modelin farklı sürümlerinin vektörlerini karıştırmayın; uyumluluk yalnızca sağlayıcı belgelediğinde vardır.
- Modeli kendi verinizle seçin. Gönderilen metinler ve üretilen vektörler hassas veridir.
:::

## Kaynaklar

- [Reimers ve Gurevych (2019): Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks (arXiv)](https://arxiv.org/abs/1908.10084)
- [Karpukhin ve arkadaşları (2020): Dense Passage Retrieval for Open-Domain Question Answering (arXiv)](https://arxiv.org/abs/2004.04906)
- [Wang ve arkadaşları (2022): Text Embeddings by Weakly-Supervised Contrastive Pre-training (E5, arXiv)](https://arxiv.org/abs/2212.03533)
- [Li ve arkadaşları (2023): Towards General Text Embeddings with Multi-stage Contrastive Learning (GTE, arXiv)](https://arxiv.org/abs/2308.03281)
- [Muennighoff ve arkadaşları (2022): MTEB: Massive Text Embedding Benchmark (arXiv)](https://arxiv.org/abs/2210.07316)
- [Morris ve arkadaşları (2023): Text Embeddings Reveal (Almost) As Much As Text (arXiv)](https://arxiv.org/abs/2310.06816)
- [Hugging Face: sentence-transformers/all-MiniLM-L6-v2](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2)
- [Hugging Face: sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2](https://huggingface.co/sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2)
- [Hugging Face: intfloat/multilingual-e5-large](https://huggingface.co/intfloat/multilingual-e5-large)
- [Hugging Face: BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3)
- [OpenAI (2024): New embedding models and API updates](https://openai.com/index/new-embedding-models-and-api-updates/)
- [OpenAI belgeleri: Embeddings](https://developers.openai.com/api/docs/guides/embeddings)
- [Cohere belgeleri: Cohere's Embed Models](https://docs.cohere.com/docs/cohere-embed)
- [Cohere API belgeleri: Embed](https://docs.cohere.com/reference/embed)
- [Voyage AI belgeleri: Text Embeddings](https://docs.voyageai.com/docs/embeddings)
- [Google AI Studio belgeleri: Embeddings](https://aistudio.google.com/docs/embeddings)
