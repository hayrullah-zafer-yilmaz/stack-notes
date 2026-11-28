---
title: Gömme değerlendirme (Embedding Evaluation)
description: Gömme modellerini neden ve nasıl ölçeceğiniz, MTEB'in (2022) sekiz görev türü ve ölçüleri, MMTEB (2025), mteb paketi, liderlik tablolarının sınırları, Türkçe için TR-MTEB ve TR-TEB, Türkçeye özgü değerlendirme ihtiyaçları, kendi küçük değerlendirme kümenizi kurmak ve recall@k, MRR ve nDCG@k ölçülerini standart kütüphaneyle hesaplamak.
---

# Gömme değerlendirme (Embedding Evaluation)

Hangi gömme modelini seçmelisiniz? Yeni sürüm eskisinden daha mı iyi? Belgeleri daha küçük parçalara bölmek aramayı iyileştirdi mi? Bu soruların hepsinin cevabı aynı yerden gelir: ölçümden. Bu sayfada gömme modellerinin genel testlerle nasıl karşılaştırıldığını, bu testlerin neyi söyleyip neyi söylemediğini ve asıl kararı verecek olan kendi küçük değerlendirme kümenizi nasıl kuracağınızı göreceksiniz.

::: info Bu konuda
- Neden ölçmek gerekir?
- MTEB: görev türleri ve ölçüler
- MMTEB ve `mteb` paketi
- Liderlik tablolarını okumak
- Türkçe için değerlendirme: TR-MTEB, TR-TEB ve Türkçeye özgü sorunlar
- Kendi değerlendirme kümenizi kurmak
- recall@k, MRR ve nDCG@k: elle ve Python'da
- Tuzaklar
:::

## Neden ölçmek gerekir?

Bir gömme modelinin "iyi" olması tek başına anlamlı değildir. Bir model kısa ürün başlıklarını eşleştirmede çok iyi, uzun hukuki metinlerde vasat olabilir. Bir başkası İngilizcede güçlü, Türkçede zayıf olabilir. Üstelik sistemdeki her değişiklik, yani model, parça boyutu, nicemleme ya da indeks ayarı, sonuçları etkiler. Ölçmeden yapılan her değişiklik bir tahmindir.

Gömme değerlendirmesinde iki düzey vardır:

- **Genel testler (benchmark):** Birçok görev ve veri kümesinden oluşan, herkesin kullandığı ortak testler. Modelleri birbiriyle karşılaştırmak ve aday listesini daraltmak için kullanışlıdır.
- **Kendi değerlendirmeniz:** Sizin verinizden, sizin kullanıcılarınızın sorularından kurulmuş küçük bir test. Asıl kararı bu verir.

Bölüm 10'daki [Model değerlendirme](../10-large-language-models/model-evaluation) sayfası dil modellerinin değerlendirilmesini anlatır; buradaki ilkeler aynıdır, yalnızca ölçülen şey farklıdır.

## MTEB: Massive Text Embedding Benchmark

Gömme modelleri için en yaygın genel test MTEB'dir. Niklas Muennighoff, Nouamane Tazi, Loïc Magne ve Nils Reimers'ın Ekim 2022'de yayımladığı makaleye göre ilk sürüm 8 görev türünü, 58 veri kümesini ve 112 dili kapsar ve 33 modeli değerlendirir. Makalenin ana bulgularından biri, hiçbir gömme yönteminin bütün görevlerde öne geçmediğidir.

Sekiz görev türü, bir gömme vektörünün kullanılabileceği farklı işleri temsil eder. Her biri kendi ölçüsüyle değerlendirilir:

| Görev türü | Ne ölçülür? | Ana ölçü |
| --- | --- | --- |
| Bitext mining (iki dilli eşleştirme) | Bir cümlenin başka dildeki çevirisini bulmak | F1 |
| Classification (sınıflandırma) | Vektörler üzerinde basit bir sınıflandırıcı eğitip etiket tahmini | Doğruluk |
| Clustering (kümeleme) | Benzer metinlerin aynı kümeye düşmesi | V-measure |
| Pair classification (çift sınıflandırma) | İki metnin aynı anlamda olup olmadığı | Kosinüs benzerliğine dayalı ortalama kesinlik (AP) |
| Reranking (yeniden sıralama) | Verilen aday listesini doğru sıraya koymak | MAP |
| Retrieval (getirme) | Büyük bir koleksiyondan ilgili belgeleri bulmak | nDCG@10 |
| STS (anlamsal metin benzerliği) | Benzerlik skorunun insan puanlarıyla uyumu | Kosinüs benzerliğine dayalı Spearman korelasyonu |
| Summarization (özetleme) | Makine özetlerinin insan özetlerine benzerliği | Kosinüs benzerliğine dayalı Spearman korelasyonu |

Bu tablonun pratik dersi şudur: bir modelin genel ortalama puanına değil, sizin işinize karşılık gelen görev türündeki puanına bakın. Anlamsal arama yapıyorsanız "Retrieval" sütunu, metinleri gruplayacaksanız "Clustering" sütunu daha önemlidir. Getirme (**retrieval**) işinin kendisi [Vektör getirme](./vector-retrieval) konusunda anlatılır.

<VecEvalMtebTasksDiagram />

### MMTEB ve `mteb` paketi

MTEB zamanla bir topluluk projesine dönüştü. Kenneth Enevoldsen ve 80'den fazla ortak yazarın Şubat 2025'te yayımladığı MMTEB (Massive Multilingual Text Embedding Benchmark) makalesi, ICLR 2025'te yayımlandı. Makaleye göre MMTEB 250'den fazla dilde 500'ü aşkın, kalitesi denetlenmiş değerlendirme görevi içerir ve talimat izleme, uzun belge getirme ve kod getirme gibi yeni görev türleri ekler. Yazarlar, değerlendirdikleri modeller arasında herkese açık en iyi modelin yalnızca 560 milyon parametreli `multilingual-e5-large-instruct` olduğunu, milyarlarca parametreli büyük dil modeli tabanlı modellerin ise bazı dil ve görev alt kümelerinde en iyi sonuçlara ulaştığını bildirir. Makale ayrıca, görevler arasındaki benzerliğe dayanarak daha küçük ama model sıralamasını koruyan alt kümeler seçerek değerlendirme maliyetini düşürmeyi önerir.

Testleri çalıştırmak için `mteb` adlı bir Python paketi vardır. Aşağıdaki kod paketin GitHub sayfasındaki kullanım örneğinden alınmıştır (Kasım 2026) ve `mteb` ile `sentence-transformers` paketlerinin kurulu olmasını gerektirir; ayrıca modeli ve veri kümesini internetten indirir. Burada çalıştırılmadığı için çıktısı gösterilmiyor.

```python
import mteb
from sentence_transformers import SentenceTransformer

model_name = "sentence-transformers/all-MiniLM-L6-v2"
model = mteb.get_model(model_name)
tasks = mteb.get_tasks(tasks=["Banking77Classification.v2"])
results = mteb.evaluate(model, tasks=tasks)
```

`get_model` modeli, `get_tasks` çalıştırılacak görevleri seçer; `evaluate` modeli bu görevlerde ölçer. Paketin README'si `MTEB(eng, v2)` gibi hazır test kümelerinin adlarını da kullanır. Sonuçlar Hugging Face üzerindeki MTEB liderlik tablosunda (**leaderboard**) yayımlanır.

## Liderlik tablolarını okumak

Liderlik tablosu bir başlangıç noktasıdır, karar değil. Tablodaki sırayı okurken şu soruları sorun:

- **Hangi görevlerin ortalaması?** Genel ortalama, sizin için önemsiz görevlerdeki başarıyı da içerir. Kendi görev türünüzün sütununa ve mümkünse kendi dilinizin alt kümesine bakın.
- **Hangi dil?** İngilizce ağırlıklı bir sırada üstte olan bir model, Türkçede aynı yerde olmayabilir.
- **Model ne kadar büyük?** Daha büyük modeller genellikle daha yavaş ve daha pahalıdır; daha uzun vektörler üretiyorlarsa saklama maliyetleri de artar. Birkaç puanlık fark, maliyeti ikiye katlamaya değmeyebilir. Vektör boyutunun etkileri [Gömme boyutları](./embedding-dimensions) konusundadır.
- **Model test verisini görmüş olabilir mi?** Genel testlerin veri kümeleri herkese açıktır. Bir model bu veri kümelerine benzeyen, hatta onları içeren verilerle eğitildiyse, puanı gerçek başarısından yüksek görünür. Bu soruna veri kirlenmesi (**data contamination**) denir ve Bölüm 10'daki [Veri kirlenmesi](../10-large-language-models/data-contamination) sayfasında anlatılır.
- **Sürüm hangisi?** Testler de değişir: görevler eklenir, düzeltilir, `v2` gibi yeni sürümler çıkar. Farklı test sürümleriyle elde edilmiş puanlar doğrudan karşılaştırılamaz.

::: warning Liderlik tablosunun birincisi sizin için en iyi model olmayabilir
Genel testlerdeki birkaç puanlık fark, sizin verinizde tersine dönebilir. Liderlik tablosundan 3 ile 5 aday seçin ve kararı kendi değerlendirme kümenizle verin.
:::

## Türkçe için değerlendirme

Genel testlerin çoğu İngilizce ağırlıklıdır. Türkçe için son yıllarda iki ayrı test yayımlandı:

- **TR-MTEB** (Mehmet Selman Baysan ve Tunga Güngör, Findings of EMNLP 2025): Türkçe cümle gömmeleri için altı temel görev türünü (sınıflandırma, kümeleme, çift sınıflandırma, getirme, iki dilli eşleştirme ve anlamsal metin benzerliği) kapsar ve Türkçe kaynaklı ve çevrilmiş 26 veri kümesi içerir. Yazarlar ayrıca 34,2 milyon Türkçe cümle çiftinden oluşan zayıf denetimli bir eğitim kümesi kurdu, iki Türkçe gömme modeli eğitti ve veri kümelerini, modelleri ve değerlendirme kodunu herkese açık yayımladı.
- **TR-TEB** (Ömer Arslan ve arkadaşları, LREC 2026): beş görev türünde (sınıflandırma, çift sınıflandırma, kümeleme, getirme ve anlamsal metin benzerliği) 47 veri kümesi içerir: 14 derlenmiş açık kaynak, 26 çevrilmiş ve 7 yeni kurulmuş Türkçe veri kümesi. Yazarlar 45 açık kaynak gömme modelini karşılaştırdı.

İki testte de çevrilmiş veri kümelerinin payı büyüktür. Çeviri, Türkçenin doğal kullanımını tam yansıtmayabilir: çevrilmiş cümleler daha resmi, daha uzun ve kaynak dilin söz dizimine daha yakın olabilir. Bu yüzden Türkçe testlerin puanları da sizin kullanıcılarınızın yazdığı metinlerle doğrulanmalıdır.

### Türkçeye özgü sorunlar

Kendi değerlendirme kümenizi kurarken Türkçenin şu özelliklerini sorgulara bilerek katın:

- **Ekler:** "kargo", "kargom", "kargomu", "kargomun" aynı köke bağlıdır. İyi bir model hepsini aynı belgeye yaklaştırmalıdır. Sorgularınızda ekli biçimlere yer verin.
- **Türkçe karakterlerin yazılmaması:** Kullanıcılar sık sık "sifremi unuttum", "odeme yapamiyorum" gibi ç, ğ, ı, ö, ş, ü harfleri olmadan yazar. Model bu sorguları doğru belgelere götürebiliyor mu?
- **Büyük-küçük harf:** Türkçede "I" ile "İ" harflerinin küçük harfleri farklıdır. Metni modele vermeden önce küçük harfe çeviriyorsanız, bunun Türkçe kurallarına göre yapıldığından emin olun.
- **Alan terimleri ve karışık dil:** "Kargo takip no", "IBAN", "e-fatura" gibi terimler ve İngilizce sözcüklerle karışık cümleler.

Büyük-küçük harf sorununu Python'da görelim:

```python
def tr_kucuk(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


print(ascii("İADE".lower()), len("İADE".lower()))
print(tr_kucuk("İADE"), len(tr_kucuk("İADE")))
print("KARGO IŞIK".lower())
print(tr_kucuk("KARGO IŞIK"))
```

```text
'i\u0307ade' 5
iade 4
kargo işik
kargo ışık
```

Python'un `lower()` metodu Türkçe kurallarını bilmez. "İ" harfini "i" ile görünmez bir üst nokta işaretine (`\u0307`) çevirir; dört harfli "İADE" beş karakterlik bir metin olur. `ascii` bu görünmez karakteri kaçış dizisi olarak göstermek için kullanıldı. "I" harfi de "ı" yerine "i" olur ve "IŞIK" sözcüğü "işik" haline gelir. `tr_kucuk` önce bu iki harfi Türkçe karşılıklarıyla değiştirip sonra `lower()` uygular. Ön işlemede böyle bir hata, sorgu ile belgenin aynı sözcüğü farklı biçimde görmesine yol açar ve değerlendirme kümeniz sorgularında büyük harf de içeriyorsa bunu yakalar.

::: tip Akılda tutun
Türkçe bir sistemi değerlendirirken sorgulara ekli biçimleri, Türkçe karakter kullanılmadan yazılmış biçimleri, büyük harfli yazımları ve alan terimlerini bilerek katın. Genel testler bu durumları sizin kullanıcılarınız kadar iyi temsil etmez.
:::

## Kendi değerlendirme kümenizi kurmak

Bir getirme değerlendirme kümesi üç parçadan oluşur:

1. **Sorgular:** Kullanıcılarınızın gerçekte sorduğu sorular. Mümkünse arama kayıtlarından alın; uydurulmuş sorular gerçek soruların dağınıklığını yansıtmaz.
2. **Belge koleksiyonu:** Aramanın yapılacağı belgeler ya da parçalar.
3. **İlgililik etiketleri:** Her sorgu için hangi belgelerin ilgili olduğu ve ne kadar ilgili olduğu. Bu etiketlere bilgi getirme literatüründe kısaca **qrels** (**query relevance judgments**) denir.

İlgililik ikili olabilir (ilgili / ilgisiz) ya da derecelendirilebilir: örneğin 2 "tam cevap", 1 "kısmen ilgili", 0 "ilgisiz". Derecelendirme daha çok emek ister ama "doğru belge ilk sırada mı, üçüncü sırada mı" farkını daha iyi ölçer.

Birkaç pratik öneri:

- **Küçük başlayın.** 50 ile 200 arasında gerçek sorgu, iki model arasındaki büyük farkları görmeye çoğu zaman yeter. Küme büyüdükçe küçük farkları da güvenle ölçebilirsiniz.
- **Adayları birden çok sistemden toplayın.** Etiketlenecek belgeleri yalnızca bir modelin sonuçlarından seçerseniz, o modelin bulamadığı ilgili belgeler hiç etiketlenmez ve öbür modeller haksız yere cezalandırılır. Birkaç modelin ve bir anahtar sözcük aramasının ilk sonuçlarını birleştirip etiketleyin. Anahtar sözcük araması [BM25](./bm25) konusunda anlatılır.
- **Kümeyi sabit tutun ve sürümleyin.** Karşılaştırmalar ancak aynı küme üzerinde anlamlıdır. Kümeyi değiştirdiğinizde yeni bir sürüm numarası verin.
- **Kümeyi eğitimden ayrı tutun.** Bir modeli kendi verinizle ince ayardan geçirecekseniz, değerlendirme sorgularını eğitim verisine koymayın.

<VecEvalOwnSetDiagram />

## Ölçüler: recall@k, MRR ve nDCG@k

Bir sorgu için model, belgeleri benzerliğe göre sıralanmış bir liste olarak döndürür. Üç ölçü bu listeye üç farklı soru sorar.

**recall@k:** İlgili belgelerin ne kadarı ilk k sonuç içinde? İlgili belgelerin hepsi ilk k içindeyse 1'dir. Arama sonuçları bir dil modeline ya da yeniden sıralama adımına gidecekse en önemli ölçüdür: ilk k'ya giremeyen bir belgeyi sonraki adım hiç göremez. (Aynı adı taşıyan, ama gerçek en yakın komşulara göre hesaplanan indeks ölçüsü [İndeks duyarlılığı](./index-recall) konusundadır. Burada "doğru cevap" insan etiketlerinden gelir.)

**MRR (mean reciprocal rank):** İlk ilgili belge kaçıncı sırada? Bir sorgu için karşılıklı sıra (**reciprocal rank**) `1 / sıra`'dır: ilk ilgili belge 1. sıradaysa 1, 2. sıradaysa 0,5, 3. sıradaysa 0,33; hiç yoksa 0. MRR bu değerlerin bütün sorgulardaki ortalamasıdır. Kullanıcının genellikle tek bir doğru cevaba ihtiyaç duyduğu işlerde anlamlıdır.

**nDCG@k (normalized discounted cumulative gain):** İlgili belgeler ve özellikle en ilgili olanlar ne kadar üstte? Wikipedia'daki maddeye göre bu ölçüyü Kalervo Järvelin ve Jaana Kekäläinen 2002'de tanımladı. Her belgenin ilgililik derecesi, sırasına göre bir "indirim" ile çarpılır ve toplanır:

```text
DCG@k  = Σ (ilgililik_i / log2(i + 1)),   i = 1 … k
nDCG@k = DCG@k / (ideal sıralamanın DCG@k değeri)
```

`log2(x)`, 2'nin kaçıncı kuvvetinin x ettiğini söyler: `log2(2) = 1`, `log2(4) = 2`, `log2(3) ≈ 1,585`. Bu yüzden 1. sıradaki belge tam değerini alır (bölen 1), 2. sıradaki 1,585'e, 3. sıradaki 2'ye bölünür. Aşağı indikçe katkı azalır. İdeal sıralamanın DCG'sine bölmek sonucu 0 ile 1 arasına getirir; 1, mümkün olan en iyi sıralama demektir.

Elle bir örnek yapalım. "iade süresi kaç gün" sorgusu için ilgili belgeler b5 (ilgililik 2), b9 (2) ve b2 (1). Model ilk üç sonuç olarak b9, b1, b5 döndürdü:

```text
kazançlar: b9 → 2, b1 → 0, b5 → 2
DCG@3    = 2 / log2(2) + 0 / log2(3) + 2 / log2(4) = 2 + 0 + 1 = 3
ideal    : 2, 2, 1
IDCG@3   = 2 / 1 + 2 / 1,585 + 1 / 2 = 2 + 1,262 + 0,5 = 3,762
nDCG@3   = 3 / 3,762 ≈ 0,797
```

Aynı sorgu için recall@3 = 2 / 3 (üç ilgili belgeden ikisi ilk üçte) ve karşılıklı sıra 1'dir (ilk sonuç ilgili).

<VecEvalMetricsDiagram />

Şimdi üç ölçüyü koda dökelim ve iki modeli dört sorguluk küçük bir kümede karşılaştıralım. Modellerin sıralamaları gerçek bir modelden gelmiyor; ölçülerin farklı durumlara nasıl tepki verdiğini göstermek için elle yazıldı.

```python
import math

ilgili = {
    "kargo nerede": {"b3": 2, "b7": 1},
    "fatura adresi değiştirme": {"b1": 2},
    "iade süresi kaç gün": {"b5": 2, "b9": 2, "b2": 1},
    "şifre sıfırlama": {"b4": 2},
}

model_a = {
    "kargo nerede": ["b3", "b8", "b7", "b1", "b2"],
    "fatura adresi değiştirme": ["b6", "b1", "b2", "b3", "b4"],
    "iade süresi kaç gün": ["b9", "b1", "b5", "b6", "b2"],
    "şifre sıfırlama": ["b8", "b6", "b2", "b1", "b3"],
}
model_b = {
    "kargo nerede": ["b7", "b3", "b2", "b8", "b1"],
    "fatura adresi değiştirme": ["b1", "b6", "b3", "b2", "b8"],
    "iade süresi kaç gün": ["b2", "b6", "b8", "b5", "b1"],
    "şifre sıfırlama": ["b6", "b8", "b4", "b1", "b3"],
}


def recall_at_k(siralama, ilgililer, k):
    return len(set(siralama[:k]) & ilgililer.keys()) / len(ilgililer)


def karsilikli_sira(siralama, ilgililer):
    for sira, belge in enumerate(siralama, start=1):
        if belge in ilgililer:
            return 1 / sira
    return 0.0


def dcg(kazanclar):
    return sum(kazanc / math.log2(sira + 1) for sira, kazanc in enumerate(kazanclar, start=1))


def ndcg_at_k(siralama, ilgililer, k):
    gercek = dcg([ilgililer.get(belge, 0) for belge in siralama[:k]])
    ideal = dcg(sorted(ilgililer.values(), reverse=True)[:k])
    return gercek / ideal


def degerlendir(ad, model, k=3):
    sorgular = list(ilgili)
    r = sum(recall_at_k(model[s], ilgili[s], k) for s in sorgular) / len(sorgular)
    mrr = sum(karsilikli_sira(model[s], ilgili[s]) for s in sorgular) / len(sorgular)
    n = sum(ndcg_at_k(model[s], ilgili[s], k) for s in sorgular) / len(sorgular)
    print(f"{ad}: recall@{k} {r:.3f}  MRR {mrr:.3f}  nDCG@{k} {n:.3f}")


degerlendir("model A", model_a)
degerlendir("model B", model_b)
for sorgu in ilgili:
    a = ndcg_at_k(model_a[sorgu], ilgili[sorgu], 3)
    b = ndcg_at_k(model_b[sorgu], ilgili[sorgu], 3)
    print(f"  {sorgu:<26} A {a:.3f}  B {b:.3f}")
```

```text
model A: recall@3 0.667  MRR 0.625  nDCG@3 0.595
model B: recall@3 0.833  MRR 0.833  nDCG@3 0.656
  kargo nerede               A 0.950  B 0.860
  fatura adresi değiştirme   A 0.631  B 1.000
  iade süresi kaç gün        A 0.797  B 0.266
  şifre sıfırlama            A 0.000  B 0.500
```

Kodu okuyalım:

- `ilgili` her sorgunun etiketli belgelerini ve ilgililik derecelerini tutar; bu, değerlendirme kümesinin qrels kısmıdır. Etiketlenmemiş belgeler ilgisiz (0) sayılır.
- `recall_at_k` ilk k sonucun kümesi ile ilgili belgelerin kümesinin kesişimini, ilgili belge sayısına böler.
- `karsilikli_sira` listeyi baştan tarar ve ilk ilgili belgenin sırasının tersini döndürür. `enumerate(..., start=1)` sıraları 0'dan değil 1'den saydırır.
- `dcg` her kazancı `log2(sıra + 1)` ile böler ve toplar. `ndcg_at_k` gerçek sıralamanın DCG'sini, ilgililik dereceleri büyükten küçüğe dizilmiş ideal sıralamanınkine böler. "iade süresi kaç gün" satırındaki 0,797, yukarıda elle bulduğumuz değerdir.

Ortalama sayılara bakınca model B her üç ölçüde de önde. Ama alttaki sorgu sorgu döküm başka bir şey de söylüyor: "iade süresi kaç gün" sorgusunda A çok daha iyi (0,797'ye karşı 0,266), çünkü B en ilgili iki belgeyi (b5 ve b9) ilk üçe sokamamış. B'nin üstünlüğü büyük ölçüde "şifre sıfırlama" sorgusundan geliyor; orada A ilgili belgeyi hiç bulamamış.

Bu yüzden ortalamanın yanında her zaman sorgu düzeyindeki sonuçlara da bakın. Bir modele geçmeden önce, yeni modelin kötüleştirdiği sorguları tek tek okuyun: bu sorgular sizin için önemli bir grubu (örneğin iadeler) temsil ediyorsa, ortalama yükselse bile geçiş kötü bir karar olabilir. Dört sorgu ise bir karar vermek için elbette çok azdır; buradaki küme yalnızca hesabı göstermek içindir.

::: tip Akılda tutun
recall@k "ilgililer ilk k'ya girdi mi?", MRR "ilk doğru cevap ne kadar üstte?", nDCG@k "en ilgililer en üstte mi?" sorusunu sorar. Ortalamaların yanında sorgu düzeyindeki sonuçları da inceleyin.
:::

## Kalite dışındaki ölçüler

Bir model seçerken yalnızca getirme kalitesine bakmak yetmez. Aynı değerlendirme sırasında şunları da kaydedin:

- **Gecikme ve verim:** Bir sorguyu ve bir belge yığınını gömmenin süresi. Ayrıntılar [İndeks gecikmesi](./index-latency) konusundadır.
- **Vektör boyutu:** Saklama ve arama maliyetini doğrudan belirler; [Vektör nicemleme](./vector-quantization) ile birlikte düşünülmelidir.
- **En uzun girdi:** Modelin okuyabildiği en uzun metin. Daha uzun parçalar sessizce kesilebilir.
- **Maliyet ve barındırma:** API ücreti ya da kendi donanımınızda çalıştırma maliyeti, verinin nereye gönderildiği.

## Tuzaklar

::: warning Değerlendirme kümesini aynı modelle kurmak
İlgililik etiketleri için aday belgeleri yalnızca mevcut modelin sonuçlarından seçerseniz, küme o modelin bulabildiklerine göre şekillenir. Yeni bir model, mevcut modelin hiç bulamadığı ilgili belgeleri getirdiğinde bunlar etiketsiz, yani ilgisiz sayılır ve yeni model haksız yere kötü görünür. Adayları birden çok sistemden toplayın.
:::

::: warning Çok küçük kümelerle küçük farklara güvenmek
Birkaç düzine sorguluk bir kümede iki model arasındaki 0,01'lik fark, birkaç sorgunun tesadüfen iyi ya da kötü gitmesinden kaynaklanabilir. Farkı, sorgu düzeyinde kaç sorgunun iyileşip kaçının kötüleştiğine bakarak doğrulayın; küçük farklar için kümeyi büyütün.
:::

::: warning Farklı k değerlerini ya da farklı kümeleri karşılaştırmak
recall@5 ile recall@10, ya da farklı değerlendirme kümelerinde ölçülmüş iki sayı karşılaştırılamaz. Her raporda ölçünün adını, k değerini ve kümenin sürümünü birlikte yazın.
:::

::: danger Değerlendirme kümesinde kişisel veri
Gerçek arama kayıtlarından alınan sorgular adlar, telefon numaraları, sipariş numaraları ya da sağlık bilgileri içerebilir. Değerlendirme kümeleri çoğu zaman ekipler arasında paylaşılır, depolara konur ve dış hizmetlere gönderilir. Sorguları kümeye almadan önce kişisel verileri temizleyin ya da maskeleyin ve kümeye erişimi sınırlayın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Genel test | Benchmark | Modelleri aynı görevlerde karşılaştırmak için kullanılan ortak test. |
| Liderlik tablosu | Leaderboard | Modellerin genel testlerdeki puanlarına göre sıralandığı tablo. |
| Getirme | Retrieval | Bir koleksiyondan sorguyla ilgili belgeleri bulmak. |
| İlgililik etiketleri | Relevance judgments (qrels) | Her sorgu için hangi belgelerin ne kadar ilgili olduğunu gösteren etiketler. |
| recall@k | recall@k | İlgili belgelerin ilk k sonuç içindeki payı. |
| Karşılıklı sıra | Reciprocal rank | İlk ilgili belgenin sırasının tersi (1 / sıra). |
| MRR | Mean reciprocal rank | Karşılıklı sıraların sorgular üzerindeki ortalaması. |
| nDCG@k | Normalized discounted cumulative gain | Derecelendirilmiş ilgililiği sıraya göre indirimli toplayıp ideal sıralamaya bölen ölçü. |
| Veri kirlenmesi | Data contamination | Test verisinin ya da benzerinin modelin eğitim verisinde bulunması. |
| Anlamsal metin benzerliği | Semantic textual similarity (STS) | İki metnin anlamca ne kadar benzer olduğunu ölçen görev. |

## Özet

::: tip Özet
- Gömme modelini, parça boyutunu ya da nicemlemeyi değiştiren her karar ölçülmelidir; genel testler aday listesini daraltır, kararı kendi değerlendirme kümeniz verir.
- MTEB (2022) 8 görev türü, 58 veri kümesi ve 112 dille başladı ve hiçbir yöntemin her görevde öne geçmediğini gösterdi. Her görev türünün kendi ölçüsü vardır; getirme için nDCG@10.
- MMTEB (ICLR 2025) 250'den fazla dilde 500'ü aşkın göreve genişledi. Liderlik tablolarında kendi görev türünüze ve dilinize bakın; model boyutunu, test sürümünü ve veri kirlenmesi olasılığını hesaba katın.
- Türkçe için TR-MTEB (EMNLP 2025 Findings, 6 görev türü, 26 veri kümesi) ve TR-TEB (LREC 2026, 5 görev türü, 47 veri kümesi) vardır. Ekler, Türkçe karakter kullanılmadan yazılmış sorgular ve I/İ dönüşümü kendi testinizde ayrıca yer almalıdır.
- Kendi kümeniz gerçek sorgulardan, bir belge koleksiyonundan ve ilgililik etiketlerinden oluşur; adayları birden çok sistemden toplayın ve kümeyi sabit tutun.
- recall@k, MRR ve nDCG@k farklı sorular sorar; ortalamaların yanında sorgu düzeyindeki sonuçları da inceleyin.
:::

## Kaynaklar

- [Muennighoff, Tazi, Magne ve Reimers (2022): MTEB: Massive Text Embedding Benchmark (arXiv)](https://arxiv.org/abs/2210.07316)
- [Enevoldsen ve arkadaşları (2025): MMTEB: Massive Multilingual Text Embedding Benchmark (arXiv)](https://arxiv.org/abs/2502.13595)
- [mteb GitHub deposu](https://github.com/embeddings-benchmark/mteb)
- [Baysan ve Güngör (2025): TR-MTEB: A Comprehensive Benchmark and Embedding Model Suite for Turkish Sentence Representations (ACL Anthology)](https://aclanthology.org/2025.findings-emnlp.471/)
- [Arslan ve arkadaşları (2026): TR-TEB: Turkish Text Embedding Benchmark (ACL Anthology)](https://aclanthology.org/2026.lrec-1.862/)
- [Wikipedia: Discounted cumulative gain](https://en.wikipedia.org/wiki/Discounted_cumulative_gain)
