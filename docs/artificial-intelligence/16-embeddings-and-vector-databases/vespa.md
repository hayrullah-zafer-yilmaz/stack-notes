---
title: Vespa arama motoru (Vespa)
description: "Vespa: şema, tensör alanları ve uzaklık ölçüleri, HNSW indeksi, YQL'de nearestNeighbor ve targetHits, closeness sıralama özelliği, rank profilleri ve first-phase, second-phase, global-phase aşamalı sıralama, text ile nearestNeighbor'ı birleştiren hibrit arama ve global aşamada RRF, lisans ve dağıtım, ne zaman seçileceği, iki aşamalı sıralama simülasyonu."
---

# Vespa arama motoru (Vespa)

Vespa, büyük veri kümelerinde arama, sıralama ve öneriyi tek bir platformda birleştiren açık kaynaklı bir motordur. Vektör araması Vespa'da ayrı bir eklenti değil, sorgu dilinin bir operatörüdür ve metin eşleşmesi, filtreler ve makine öğrenmesi modelleriyle aynı sorgunun içinde çalışır. Vespa'yı öteki araçlardan ayıran asıl şey ise sıralamayı aşamalara bölmesidir: ucuz bir hesapla çok sayıda belge, pahalı bir hesapla yalnızca en iyileri puanlanır. Bu sayfada Vespa'nın şemasını, `nearestNeighbor` operatörünü, rank profillerini ve aşamalı sıralamayı göreceksiniz. İki aşamalı sıralamayı küçük bir simülasyonla kendiniz çalıştıracaksınız.

::: info Bu konuda
- Vespa nedir, lisansı ve dağıtımı
- Uygulama paketi, şema ve alanlar
- Vektörleri tensör alanında tanımlamak ve HNSW indeksi
- `nearestNeighbor` operatörü, `targetHits` ve `closeness`
- Aşamalı sıralama: first-phase, second-phase, global-phase
- İki aşamalı sıralamayı Python'la taklit etmek
- Hibrit arama ve global aşamada RRF
- Vespa ne zaman seçilir?
:::

## Vespa nedir?

Vespa Yahoo'da geliştirildi. Vespa'nın blogundaki duyuruya göre 2017'de açık kaynak yapıldı ve Ekim 2023'te Yahoo'dan ayrılarak bağımsız bir şirket (Vespa.ai) oldu; Yahoo şirketin ortaklarından ve büyük müşterilerinden biri olarak kaldı.

- **Lisans:** Apache 2.0. GitHub deposundaki README, depodaki bütün içeriğin bu lisansla dağıtıldığını söyler.
- **Sürüm:** Vespa çok sık sürüm çıkarır; Kasım 2026'daki son sürüm 8.788.13'tür. Bu sayfadaki bilgiler, Vespa'nın GitHub'daki belge deposundan (Kasım 2026) alınmıştır.
- **Dağıtım:** Kendi sunucularınızda çalıştırabilir ya da şirketin yönetilen bulut hizmeti Vespa Cloud'u kullanabilirsiniz.

Bir Vespa uygulamasında iki tür düğüm vardır. İçerik düğümleri (**content nodes**) belgeleri saklar, eşleştirir ve ilk sıralama aşamalarını çalıştırır. Durumsuz kapsayıcı (**stateless container**) düğümleri sorguyu alır, içerik düğümlerine dağıtır, gelen sonuçları birleştirir ve isterseniz son bir sıralama aşaması daha çalıştırır. Bu ayrım, aşağıdaki aşamalı sıralamanın temelidir. Dağıtık aramanın genel fikri [Dağıtık vektör araması](./distributed-vector-search) konusunda anlatılır.

Uygulamanın bütün tanımı bir uygulama paketinde (**application package**) durur. Paketin merkezinde şema (**schema**) vardır: belge tipinin alanları, alanların nasıl saklanıp indeksleneceği ve sıralamanın nasıl yapılacağını anlatan rank profilleri (**rank profiles**).

## Vektörleri şemada tanımlamak

Vespa'da bir vektör, tek bir sıralı boyutu olan bir tensördür (**tensor**). Tensör, sayıların bir ya da daha fazla boyut boyunca dizildiği genel bir yapıdır; vektör onun en basit halidir. `tensor<float>(x[384])`, `x` adlı tek bir boyutta 384 tane `float` değer taşıyan bir tensördür, yani 384 boyutlu bir vektör.

Aşağıdaki şema parçası Vespa belgelerindeki en küçük örnektir. Vespa'nın kendi şema dilindedir ve bir Vespa uygulamasında dağıtılması gerekir; burada çalıştırılmadı.

```text
document doc {

    field d_vector type tensor<float>(d[3]) {
        indexing: attribute | index
        attribute {
            distance-metric: angular
        }
    }

}

rank-profile rank_docs inherits default {
    inputs {
        query(q_vector) tensor<float>(d[3])
    }
    first-phase {
        expression: closeness(field, d_vector)
    }
}
```

Parça parça okuyalım:

- **`field d_vector type tensor<float>(d[3])`**: belgede 3 boyutlu bir vektör alanı.
- **`indexing: attribute | index`**: `attribute`, değeri hızlı erişim için bellekte tutar; `index` ise bu alana bir HNSW indeksi kurar. `index` yazmazsanız alan yine aranabilir, ama arama kesin olur ve her belgenin uzaklığı hesaplanır.
- **`distance-metric: angular`**: uzaklık ölçüsü alanın bir özelliğidir.
- **`rank-profile`**: sorgu vektörünün tipini (`inputs`) ve belgelerin nasıl puanlanacağını (`first-phase`) tanımlar. Sorgu vektörünün tipi, belge vektörünün tipiyle aynı boyut adına ve boyut sayısına sahip olmalıdır.

Belgelere göre Vespa altı uzaklık ölçüsünü destekler: `euclidean`, `angular` (açısal, yani kosinüse dayalı), `dotproduct`, `prenormalized-angular` (vektörlerin önceden normalleştirildiğini varsayan açısal ölçü), `hamming` (ikili vektörler için) ve `geodegrees` (enlem ve boylam için). Vektör değerleri `double`, `float`, `bfloat16`, `int8` ya da tek bit olabilir; belgeler `float` yerine `bfloat16` kullanmanın maliyeti yarıya indirip doğruluğu çok az etkilediğini söyler. Ölçülerin kendisi [Vektör benzerliği](./vector-similarity) konusunda anlatılır.

Vespa bir belge alanında birden çok vektör de tutabilir. `tensor<float>(m{},x[384])` tipindeki bir alan, her biri 384 boyutlu, adlarla erişilen birden çok vektör taşır; belgelere göre bu, uzun bir belgenin her parçası (**chunk**) için ayrı bir vektör tutmak için kullanılır. Arama sırasında her belgenin sorguya en yakın vektörü belgenin puanını belirler. Bu çok vektörlü alanlarla `nearestNeighbor` kullanımı 8.144.19 sürümünde geldi.

### HNSW indeksi

`index` yazdığınızda Vespa alana bir HNSW indeksi kurar. Ayarları şema referansına göre:

- **`max-links-per-node`**: her düğümün bağlantı sayısı, varsayılan 16. HNSW kütüphanesindeki `M` parametresinin karşılığıdır.
- **`neighbors-to-explore-at-insert`**: bir belge eklenirken incelenen komşu sayısı, varsayılan 200. `ef_construction` parametresinin karşılığıdır.

```text
field text_embedding type tensor<float>(x[384]) {
  indexing: summary | attribute | index
  attribute {
    distance-metric: prenormalized-angular
  }
  index {
    hnsw {
      max-links-per-node: 24
      neighbors-to-explore-at-insert: 200
    }
  }
}
```

Belgelere göre Vespa'nın HNSW uygulamasının bazı özellikleri: her içerik düğümünde her tensör alanı için tek bir grafik vardır (parçalara bölünmüş birden çok grafik değil), belgeler gerçek zamanlı eklenip silinebilir, grafiğe ekleme birden çok iş parçacığıyla yapılır ve aramada hem ön hem son filtreleme desteklenir. `distance-metric` ya da `max-links-per-node` değiştirildiğinde indeksin yeniden kurulması için içerik düğümlerinin yeniden başlatılması gerekir. HNSW'nin kendisi [HNSW](./hnsw) konusunda anlatılır.

## nearestNeighbor, targetHits ve closeness

Vespa'da sorgular YQL (Vespa'nın SQL'e benzeyen sorgu dili) ile yazılır ve HTTP sorgu API'sine gönderilir. Aşağıdaki istek Vespa belgelerinden alınmıştır ve burada çalıştırılmadı:

```json
{
    "yql": "select * from product where {totalTargetHits: 100}nearestNeighbor(image_embeddings, image_query_embedding) and in_stock = true",
    "input.query(image_query_embedding)": [0.22507139604882176, 0.11696498718517367, 0.9418422036734729],
    "ranking.profile": "image_similarity",
    "hits": 10
}
```

- **`nearestNeighbor(image_embeddings, image_query_embedding)`**: ilk argüman aranacak belge alanı, ikincisi sorgu vektörünün adıdır.
- **`targetHits`** ve **`totalTargetHits`**: kaç komşunun sıralamaya gönderileceği. `targetHits` her içerik düğümü için ayrı bir hedeftir ve belgelere göre zorunludur; yazmazsanız sorgu başarısız olur. Bu örnekteki `totalTargetHits` ise hedefi bütün düğümler için toplam olarak verir.
- **`and in_stock = true`**: vektör araması sıradan bir koşulla `and` ile birleştirilir. Filtre bir YQL ifadesidir; ayrı bir parametre değildir. Filtrelemenin genel sorunları [Üst veri filtreleme](./metadata-filtering) konusundadır.
- **`input.query(...)`**: sorgu vektörü. Uzunluğu, rank profilinde tanımlanan tiple aynı olmalıdır (gerçek alan 512 boyutludur; belgelerdeki örnek de vektörü kısaltarak gösterir).
- **`ranking.profile`**: hangi rank profilinin kullanılacağı. Yanlış profil seçerseniz belgelere göre `relevance` puanı genellikle 0.0 çıkar.

HNSW indeksi olan bir alanda arama varsayılan olarak yaklaşıktır. `{targetHits: 10, approximate: false}` yazarak aynı sorguyu kesin olarak çalıştırabilirsiniz. Belgeler bunu, yaklaşık aramanın ne kadar doğruluk kaybettiğini ölçmek için önerir: iki sonucu karşılaştırıp örtüşme oranını hesaplarsınız. Bu, [İndeks duyarlılığı](./index-recall) konusundaki duyarlık ölçümünün ta kendisidir.

`nearestNeighbor` operatörü, sıralamada kullanılacak `closeness` özelliğini (**rank feature**) hesaplar. Belgelerdeki tanım:

```text
closeness(field, d_vector) = 1 / (1 + distance(field, d_vector))
```

Uzaklık 0 iken `closeness` 1'dir; uzaklık büyüdükçe 0'a yaklaşır. Vespa sonuçları puana göre büyükten küçüğe sıraladığı için, en yakın belge en üstte olur. Örneğin Öklid uzaklığı 0.5 olan bir belgenin `closeness` değeri `1 / 1.5 ≈ 0.667`'dir.

<VecVespaNearestNeighborDiagram />

::: tip Akılda tutun
Vespa'da vektör araması üç parçanın birleşimidir: şemadaki tensör alanı (ve onun uzaklık ölçüsü), rank profilindeki sorgu girdisi ve `closeness` ifadesi, ve YQL'deki `nearestNeighbor` operatörü. `targetHits` her içerik düğümü için zorunludur.
:::

## Aşamalı sıralama

Bir arama motoru için en pahalı iş, belgeleri puanlamaktır. Basit bir puan (bir uzaklık, bir BM25 değeri) milyonlarca belgede hesaplanabilir. Bir çapraz kodlayıcı (**cross-encoder**) ya da büyük bir gradyan artırmalı ağaç modeli ise ancak birkaç yüz belgede hesaplanabilir. Vespa bunun için sıralamayı aşamalara böler. Phased ranking belgesine göre:

1. **Getirme** (**retrieval**): `nearestNeighbor`, `weakAnd` gibi operatörler, bütün belgelere bakmadan en iyi adayları bulur.
2. **`first-phase`** (içerik düğümlerinde): getirilen **her** belge için çalışır. Bu yüzden ucuz olmalıdır.
3. **`second-phase`** (içerik düğümlerinde, isteğe bağlı): birinci aşamanın en iyi belgelerini daha pahalı bir ifadeyle yeniden sıralar. Varsayılan olarak her içerik düğümünde birinci aşamanın en iyi 100 belgesi; sayı `total-rerank-count` ile ayarlanır.
4. **`global-phase`** (kapsayıcıda, isteğe bağlı): bütün içerik düğümlerinden gelen sonuçlar birleştirildikten sonra çalışır; varsayılan olarak en iyi 100 belgede. Belgelere göre bu aşama ONNX modelleriyle çıkarım için optimize edilmiştir ve tipik kullanımı çapraz kodlayıcılarla yeniden sıralamadır. Ayrıca farklı puanlama yöntemlerini birleştirmek için sonuçlar arası normalleştirme yapabilir.

<VecVespaPhasedRankingDiagram />

Vespa belgelerinden alınmış aşağıdaki rank profili, birinci aşamada yalnızca vektör yakınlığına bakıyor; ikinci aşamada en iyi 1.000 belgeyi yakınlık ile ürünün popülerliğinin çarpımıyla yeniden puanlıyor. Burada çalıştırılmadı.

```text
rank-profile image_similarity_with_reranking {
    inputs {
        query(image_query_embedding) tensor<float>(x[512])
    }
    first-phase {
        expression: closeness(field, image_embeddings)
    }
    second-phase {
        total-rerank-count: 1000
        expression: closeness(field, image_embeddings) * attribute(popularity)
    }
}
```

`attribute(popularity)`, belgenin `popularity` alanının değerini okuyan bir sıralama özelliğidir. Yeniden sıralamanın genel fikri [Yeniden sıralama](./reranking), çapraz kodlayıcılar [Çapraz kodlayıcılar](./cross-encoders) konusunda anlatılır.

## İki aşamalı sıralamayı taklit etmek

Aşamalı sıralamanın neden işe yaradığını görmek için küçük bir simülasyon yeter. Aşağıdaki kodda iki içerik düğümü var, her birinde 50 belge. Her belgenin rastgele 2 boyutlu bir vektörü ve 0 ile 1 arası bir popülerlik değeri var. Her düğüm:

1. Sorguya en yakın 10 belgeyi getirir (`target_hits`; burada kesin arama).
2. Bu 10 belgeyi ucuz `birinci_faz` ile puanlar: `closeness = 1 / (1 + uzaklık)`.
3. En iyi 3 belgeyi (`rerank_count`) pahalı `ikinci_faz` ile yeniden puanlar: yakınlık × (0.5 + popülerlik). Gerçek bir sistemde bu bir makine öğrenmesi modeli olurdu; burada yalnızca kaç kez çağrıldığını saymak için bir yer tutucudur.

Kapsayıcı, iki düğümden gelen sonuçları puana göre birleştirir. `sayac` sözlüğü her işin kaç kez yapıldığını tutar.

```python
import math
import random

random.seed(3)
icerik_dugumleri = [
    [
        {"id": f"n{d}-{i}", "vektor": [random.random(), random.random()], "populerlik": random.random()}
        for i in range(50)
    ]
    for d in range(2)
]
sorgu = [0.8, 0.3]
sayac = {"uzaklik": 0, "birinci": 0, "ikinci": 0}


def uzaklik(belge):
    sayac["uzaklik"] += 1
    return math.dist(belge["vektor"], sorgu)


def birinci_faz(belge):
    sayac["birinci"] += 1
    return 1 / (1 + math.dist(belge["vektor"], sorgu))


def ikinci_faz(belge):
    sayac["ikinci"] += 1
    yakinlik = 1 / (1 + math.dist(belge["vektor"], sorgu))
    return yakinlik * (0.5 + belge["populerlik"])


def dugumde_calis(belgeler, target_hits=10, rerank_count=3):
    getirilen = sorted(belgeler, key=uzaklik)[:target_hits]
    birinci = sorted(getirilen, key=birinci_faz, reverse=True)
    return [(ikinci_faz(b), b["id"]) for b in birinci[:rerank_count]]


isabetler = []
for dugum in icerik_dugumleri:
    isabetler += dugumde_calis(dugum)
isabetler.sort(reverse=True)

print([(kimlik, round(puan, 3)) for puan, kimlik in isabetler])
print(sayac)

sayac["ikinci"] = 0
herkes = sorted(((ikinci_faz(b), b["id"]) for d in icerik_dugumleri for b in d), reverse=True)
print("hepsine pahalı faz:", [(kimlik, round(puan, 3)) for puan, kimlik in herkes[:3]], sayac["ikinci"], "çağrı")
```

```text
[('n0-31', 1.364), ('n0-26', 1.27), ('n1-33', 0.821), ('n1-2', 0.733), ('n1-0', 0.672), ('n0-23', 0.586)]
{'uzaklik': 100, 'birinci': 20, 'ikinci': 6}
hepsine pahalı faz: [('n0-31', 1.364), ('n0-26', 1.27), ('n0-11', 1.254)] 100 çağrı
```

Sayaçları okuyalım:

- **`uzaklik: 100`**: getirme adımı iki düğümdeki 100 belgenin hepsine baktı, çünkü simülasyon kesin arama yapıyor. HNSW indeksiyle bu sayı çok daha küçük olurdu.
- **`birinci: 20`**: ucuz birinci aşama yalnızca getirilen 2 × 10 = 20 belgede çalıştı.
- **`ikinci: 6`**: pahalı ikinci aşama yalnızca 2 × 3 = 6 belgede çalıştı.

Son satır, aynı pahalı puanı 100 belgenin hepsine uygulasaydık ne olacağını gösteriyor. İlk iki sonuç aynı (`n0-31`, `n0-26`), ama üçüncü sırada `n0-11` var. Bu belge popülerliği yüksek ama sorguya göreli uzak bir belge: getirme adımının en yakın 10'una girmediği için aşamalı sıralama onu hiç görmedi. 100 çağrı yerine 6 çağrı yapmanın bedeli budur. Bedeli küçültmenin yolu, `targetHits` ve yeniden sıralama sayılarını kendi değerlendirme kümenizde ölçerek ayarlamaktır.

::: warning Birinci aşamanın görmediğini ikinci aşama kurtaramaz
Pahalı bir yeniden sıralama modeli, ancak önüne gelen belgeleri doğru sıralayabilir. İyi bir belge getirme ya da birinci aşamada elendiyse, ikinci ve global aşamalar onu hiç görmez. Yeniden sıralama modelinizi iyileştirmeden önce, doğru belgelerin birinci aşamanın en iyi listesine girip girmediğini ölçün. Getirme ve birinci aşamanın duyarlığı, bütün sistemin duyarlığının üst sınırıdır.
:::

::: tip Akılda tutun
Aşamalı sıralamada her aşama bir öncekinden daha az belgeye, daha pahalı bir hesap uygular. Böylece pahalı modellerin maliyeti belge sayısından bağımsız ve öngörülebilir olur; karşılığında, erken aşamaların kaçırdığı belgeler kaybolur.
:::

## Hibrit arama ve global aşamada RRF

Vespa'da hibrit arama, iki getirme operatörünü YQL'de `or` ile birleştirerek yazılır. Vespa'nın hibrit arama eğitiminden alınmış aşağıdaki sorgu, burada çalıştırılmadı:

```text
vespa query \
  'yql=select * from doc where default contains ({targetHits:10}text(@user-query)) or ({targetHits:10}nearestNeighbor(embedding,e))' \
  'user-query=Do Cholesterol Statin Drugs Cause Breast Cancer?' \
  'input.query(e)=embed(@user-query)' \
  'hits=1' \
  'language=en' \
  'ranking=hybrid'
```

- **`text(@user-query)`**: kullanıcının metniyle sözcük tabanlı eşleşme. `@user-query`, metnin sorguya parametre olarak bağlandığını gösterir.
- **`nearestNeighbor(embedding, e)`**: aynı sorgunun vektör tarafı.
- **`or`**: iki operatörden herhangi birinin bulduğu belgeler sıralamaya girer.
- **`embed(@user-query)`**: sorgu vektörünü Vespa'nın kendisi, uygulamada tanımlı bir gömme modeliyle üretir. Yani uygulamanızın vektör hesaplaması gerekmez.

Bulunan belgelerin nasıl puanlanacağı rank profilinde yazılır. Eğitimdeki `hybrid` profili, birinci aşamada `closeness(field, embedding) * (1 + (bm25(title) + bm25(text)))` ifadesini kullanır. Aynı eğitimdeki bir başka profil, birleştirmeyi global aşamada sıralara göre yapar:

```text
rank-profile hybrid-rrf inherits hybrid-normalize-bm25-with-atan {

    function bm25_score() {
        expression: bm25(title) + bm25(text)
    }
    global-phase {
        rerank-count: 100
        expression: reciprocal_rank(bm25_score) + reciprocal_rank(cosine)
    }
    match-features: bm25(title) bm25(text) bm25_score cosine
}
```

`reciprocal_rank(...)`, bir puanı, belgenin o puana göre sırasından türetilen bir karşılıklı sıra değerine çevirir; eğitimdeki ifade metin ve vektör tarafının bu değerlerini toplar. Bu, Karşılıklı Sıra Birleştirmenin (**Reciprocal Rank Fusion**, RRF) Vespa'daki karşılığıdır. Eğitime göre bu birleştirme yalnızca global aşamada yapılabilir: sıra hesaplamak için sıralamaya giren bütün belgelerin puanlarını görmek gerekir ve çok düğümlü bir kurulumda bunu yalnızca bütün sonuçları birleştiren kapsayıcı bilir. Aynı eğitim, puanları doğrusal olarak normalleştiren `normalize_linear` ile bir alternatif de gösterir. RRF'nin kendisi [Karşılıklı sıra birleştirme](./reciprocal-rank-fusion), BM25 [BM25](./bm25), hibrit aramanın neden işe yaradığı [Hibrit arama](./hybrid-search) konusunda anlatılır.

::: danger YQL'i kullanıcı girdisiyle birleştirmeyin
Filtreler YQL'in bir parçası olduğu için (`and in_stock = true`, `and tenant = "a"`), kullanıcının yazdığı metni YQL dizgesine yapıştırmak, kullanıcıya filtreyi değiştirme ya da kaldırma olanağı verir. Bu, SQL enjeksiyonunun Vespa'daki karşılığıdır ve çok kiracılı bir uygulamada başka müşterilerin belgelerinin görünmesine yol açabilir. Kullanıcı metnini yukarıdaki örnekteki gibi `@user-query` benzeri bir parametreyle bağlayın, YQL'in yapısını ve erişim filtrelerini her zaman sunucu tarafında, sabit bir kalıptan kurun ve sorgu API'sini doğrudan son kullanıcıya açmayın.
:::

## Vespa ne zaman seçilir?

Aşağıdakiler belgelerdeki özelliklere dayanan olgusal ölçütlerdir; bir hız karşılaştırması değildir.

- **Sıralama işinizin merkezindeyse.** Aşamalı sıralama, rank profilleri, ONNX ve ağaç modelleri ile global aşamada çapraz kodlayıcılar, Vespa'nın en ayırt edici yanıdır. Arama sonuçlarını birden çok sinyalle (metin, vektör, popülerlik, tazelik) ve öğrenilmiş modellerle sıralamanız gerekiyorsa güçlü bir adaydır.
- **Metin, yapılandırılmış veri ve vektör aynı sorguda gerekiyorsa.** `nearestNeighbor`, metin operatörleri ve filtreler YQL'de serbestçe birleşir; bir belge alanı birden çok vektör (parça başına bir vektör) taşıyabilir.
- **Gerçek zamanlı güncelleme gerekiyorsa.** Belgelere göre HNSW grafiği gerçek zamanlı güncellenir ve her içerik düğümünde alan başına tek bir grafik vardır.
- **Öğrenme maliyetini hesaba katın.** Uygulama paketi, şema dili, YQL ve rank profilleri öğrenilmesi gereken yeni kavramlardır. Yalnızca "bu vektöre en yakın 10 belge" gerekiyorsa, daha basit bir araç ([pgvector](./pgvector), [Redis](./redis-vector-search) ya da [Vektör veritabanları](./vector-databases) sayfasındaki seçenekler) daha az iş getirebilir.
- **Lisans ve dağıtım.** Apache 2.0 lisanslıdır; kendiniz çalıştırabilir ya da Vespa Cloud'u kullanabilirsiniz.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| İçerik düğümü | Content node | Belgeleri saklayan, eşleştiren ve ilk sıralama aşamalarını çalıştıran düğüm. |
| Durumsuz kapsayıcı | Stateless container | Sorguyu dağıtan, sonuçları birleştiren ve global aşamayı çalıştıran düğüm. |
| Uygulama paketi | Application package | Şemalar ve yapılandırma dahil bir Vespa uygulamasının bütün tanımı. |
| Tensör | Tensor | Sayıların bir ya da daha fazla boyut boyunca dizildiği yapı; vektör tek boyutlu tensördür. |
| Rank profili | Rank profile | Sorgu girdilerini ve sıralama aşamalarının ifadelerini tanımlayan şema bölümü. |
| Sıralama özelliği | Rank feature | Sıralama ifadelerinde kullanılan hesaplanmış değer, örneğin `closeness`, `bm25`. |
| Hedef isabet sayısı | targetHits | `nearestNeighbor`'ın her içerik düğümünde sıralamaya göndereceği komşu sayısı. |
| Aşamalı sıralama | Phased ranking | Ucuzdan pahalıya, giderek daha az belgeye uygulanan sıralama aşamaları. |
| Global aşama | Global phase | Sonuçlar birleştirildikten sonra kapsayıcıda çalışan sıralama aşaması. |

## Özet

::: tip Özet
- Vespa, arama, sıralama ve vektör aramasını birleştiren Apache 2.0 lisanslı bir platformdur; 2017'de açık kaynak oldu, Ekim 2023'te Yahoo'dan ayrıldı. Kendiniz çalıştırabilir ya da Vespa Cloud'u kullanabilirsiniz.
- Vektörler `tensor<float>(x[N])` tipinde alanlarda tutulur; çok vektörlü alanlar parça başına bir vektör taşıyabilir.
- Altı uzaklık ölçüsü vardır: `euclidean`, `angular`, `dotproduct`, `prenormalized-angular`, `hamming`, `geodegrees`.
- `index` yazılan alanlara HNSW kurulur: `max-links-per-node` varsayılan 16, `neighbors-to-explore-at-insert` varsayılan 200.
- YQL'de `{targetHits: k}nearestNeighbor(alan, sorgu)` yazılır; `targetHits` zorunludur ve her içerik düğümü içindir. `approximate: false` kesin arama yapar.
- `closeness = 1 / (1 + uzaklık)`, rank profilinde puan olarak kullanılır.
- Aşamalı sıralama: `first-phase` getirilen her belgede, `second-phase` her düğümde en iyi belgelerde (varsayılan 100), `global-phase` kapsayıcıda birleşik sonuçların en iyilerinde (varsayılan 100) çalışır.
- Hibrit arama `text(...) or nearestNeighbor(...)` ile yazılır; RRF, `reciprocal_rank` ile global aşamada yapılır.
:::

## Kaynaklar

- [Vespa belgeleri: Nearest Neighbor Search](https://docs.vespa.ai/en/querying/nearest-neighbor-search.html)
- [Vespa belgeleri: Approximate nearest neighbor search using HNSW index](https://docs.vespa.ai/en/querying/approximate-nn-hnsw.html)
- [Vespa belgeleri: Phased Ranking](https://docs.vespa.ai/en/ranking/phased-ranking.html)
- [Vespa belgeleri: Schema referansı](https://docs.vespa.ai/en/reference/schemas/schemas.html)
- [Vespa belgeleri: Rank features referansı (closeness)](https://docs.vespa.ai/en/reference/ranking/rank-features.html)
- [Vespa belgeleri: Hybrid search eğitimi](https://docs.vespa.ai/en/learn/tutorials/hybrid-search.html)
- [Vespa belge deposu (GitHub)](https://github.com/vespa-engine/documentation)
- [Vespa: GitHub deposu ve lisans](https://github.com/vespa-engine/vespa)
- [Vespa blogu: Vespa is becoming its own company (Ekim 2023)](https://blog.vespa.ai/vespa-is-becoming-its-own-company/)
