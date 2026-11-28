---
title: Hibrit arama (Hybrid Search)
description: Anahtar sözcük aramasını ve vektör aramasını neden ve nasıl birleştirmek gerektiği, kodlar, adlar ve nadir sözcükler ile anlam arasındaki fark, standart kütüphaneyle küçük bir hibrit arama, puan birleştirme ve sıra birleştirme, alfa ağırlığı, normalleştirme tuzakları, Weaviate, Elasticsearch, OpenSearch ve Qdrant'taki karşılıkları, alfa seçimi ve tuzaklar.
---

# Hibrit arama (Hybrid Search)

Vektör araması anlamı yakalar: "paramı geri alabilir miyim" sorusuna "Ücret iadesi kaç günde yapılır?" belgesini bulur, iki cümlede ortak sözcük olmasa bile. Ama aynı arama bir ürün kodunu, bir kişi adını ya da nadir bir teknik terimi birebir eşleştirmekte zorlanabilir. Anahtar sözcük araması ise tam tersidir. Hibrit arama ikisini birlikte çalıştırır ve sonuçlarını birleştirir. Bu sayfada neden ikisine birden ihtiyaç olduğunu, sonuçların nasıl birleştirildiğini ve birleştirmenin tuzaklarını göreceksiniz.

::: info Bu konuda
- İki arama, iki güçlü yan
- Hibrit aramanın akışı
- Standart kütüphaneyle küçük bir hibrit arama
- Puan birleştirme ve sıra birleştirme
- Normalleştirme tuzakları
- Araçlardaki karşılıkları
- Ağırlığı seçmek ve tuzaklar
:::

## İki arama, iki güçlü yan

**Anahtar sözcük araması** (**keyword search**) sorgudaki sözcüklerin belgede geçip geçmediğine bakar. Arama motorları bunun için bir ters indeks (**inverted index**) kullanır: her sözcükten o sözcüğün geçtiği belgelere giden bir liste. Belgeleri puanlamak için en yaygın yöntem BM25'tir; bir sözcüğün belgede kaç kez geçtiğine, koleksiyonda ne kadar nadir olduğuna ve belgenin uzunluğuna bakar. Ayrıntılar [Tam metin araması](./full-text-search) ve [BM25 sıralama fonksiyonu](./bm25) konularındadır. Sözcüklere bağlı bu tür vektörlere seyrek vektörler denir ([Seyrek getirme](./sparse-retrieval)).

**Vektör araması** sorguyu ve belgeleri bir gömme modeliyle yoğun vektörlere çevirir ve anlamca yakın olanları bulur ([Yoğun getirme](./dense-retrieval), [Anlamsal arama](./semantic-search)).

İkisinin güçlü yanları birbirini tamamlar:

| Sorgu | Anahtar sözcük araması | Vektör araması |
| --- | --- | --- |
| `HX-220 hata kodu` | Kodu birebir bulur. | HX-220 ile HX-210'u neredeyse aynı görebilir. |
| `paramı geri alabilir miyim` | "iade" sözcüğü geçmeyen belgeyi kaçırır. | "Ücret iadesi" belgesini anlamından bulur. |
| Bir kişi ya da ürün adı | Adı geçen belgeleri bulur. | Ad nadirse model onu iyi temsil etmeyebilir. |
| Eş anlamlılar, farklı ifadeler | Sözcük aynı değilse bulamaz. | Güçlü yanıdır. |
| Yazım hatası | Sözcük tutmazsa bulamaz. | Çoğu zaman tolere eder. |

Gömme modelleri sözcükleri ve metinleri eğitimde gördükleri örüntülere göre temsil eder. Bir ürün kodu, bir sipariş numarası ya da şirketinize özgü bir kısaltma, modelin eğitim verisinde hiç geçmemiş olabilir. Model böyle bir dizgeyi daha bilinen parçalarına bölerek okur ve benzer görünen dizgelerin vektörleri birbirine çok yakın çıkabilir. Kullanıcı ise tam olarak o kodu arıyordur.

::: tip Akılda tutun
Vektör araması "ne demek istiyor?" sorusunu, anahtar sözcük araması "tam olarak ne yazdı?" sorusunu cevaplar. Kullanıcılarınız ikisini de soruyorsa, iki aramaya da ihtiyacınız vardır.
:::

## Hibrit aramanın akışı

Hibrit aramada aynı sorgu iki aramaya birden gönderilir. Her biri kendi aday listesini döndürür. Bir birleştirme (**fusion**) adımı bu iki listeyi tek bir sıralamaya çevirir.

<VecHybridFlowDiagram />

Birleştirme için iki ana yaklaşım vardır. **Puan birleştirme** (**score fusion**) iki aramanın puanlarını aynı ölçeğe getirip ağırlıklı olarak toplar. **Sıra birleştirme** (**rank fusion**) puanlara hiç bakmaz, yalnızca her belgenin iki listedeki sırasını kullanır. İkisini de aşağıda göreceğiz.

## Standart kütüphaneyle küçük bir hibrit arama

Aşağıdaki kod altı kısa destek belgesi üzerinde iki arama yapıp sonuçları birleştiriyor. Her belgenin yanında elle yazılmış 4 boyutlu bir vektör var. Boyutlar ödeme, iade, kargo ve teknik konularını temsil ediyor. Gerçek bir gömme modeli bu vektörleri yüzlerce boyutta ve veriden öğrenerek üretirdi; burada amaç iki aramanın davranışını gözle izleyebilmek.

Anahtar sözcük puanı BM25'in çok sadeleştirilmiş bir halidir. Sorgudaki her sözcük belgede geçiyorsa, puana `ln(N / df) + 1` eklenir. Burada N belge sayısı, df o sözcüğün geçtiği belge sayısıdır. `ln` doğal logaritmadır: bir sayının e ≈ 2,718'in kaçıncı kuvveti olduğunu söyler. Logaritma büyük oranları küçük sayılara çevirir; bir sözcük ne kadar az belgede geçerse N / df o kadar büyür ve sözcük o kadar çok puan getirir. "ve" gibi her yerde geçen sözcükler neredeyse hiç puan getirmez, bir ürün kodu ise çok puan getirir. Gerçek BM25 bunun yanına sözcüğün kaç kez geçtiğini ve belge uzunluğunu da ekler.

```python
import math

belgeler = {
    "d1": ("HX-220 hata kodu: cihazı yeniden başlatın.", [0.0, 0.0, 0.2, 0.9]),
    "d2": ("HX-210 hata kodu: pil arızası.", [0.0, 0.05, 0.0, 1.0]),
    "d3": ("Cihaz açılmıyorsa ne yapmalı?", [0.0, 0.0, 0.1, 0.95]),
    "d4": ("Ürün iadesi nasıl yapılır?", [0.2, 0.95, 0.1, 0.0]),
    "d5": ("Ücret geri ödemesi kaç günde yapılır?", [0.6, 0.8, 0.0, 0.0]),
    "d6": ("Kargo takip numarası nerede?", [0.0, 0.0, 1.0, 0.0]),
}


def sozcukler(metin):
    return [s.strip(".,:?!").lower() for s in metin.split()]


belge_sozcukleri = {k: set(sozcukler(m)) for k, (m, _) in belgeler.items()}


def anahtar_puani(sorgu, kimlik):
    toplam = 0.0
    for sozcuk in set(sozcukler(sorgu)):
        gecen = sum(sozcuk in s for s in belge_sozcukleri.values())
        if gecen and sozcuk in belge_sozcukleri[kimlik]:
            toplam += math.log(len(belgeler) / gecen) + 1
    return toplam


def kosinus(a, b):
    nokta = sum(x * y for x, y in zip(a, b))
    return nokta / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


def min_maks(puanlar):
    en_kucuk, en_buyuk = min(puanlar.values()), max(puanlar.values())
    if en_buyuk == en_kucuk:
        return {k: 1.0 for k in puanlar}
    return {k: (p - en_kucuk) / (en_buyuk - en_kucuk) for k, p in puanlar.items()}


def en_buyuge_bol(puanlar):
    en_buyuk = max(puanlar.values())
    return {k: p / en_buyuk for k, p in puanlar.items()}


def ara(sorgu, sorgu_vektoru, alfa, normallestir=en_buyuge_bol, k=3):
    anahtar = {b: anahtar_puani(sorgu, b) for b in belgeler}
    anahtar = {b: p for b, p in anahtar.items() if p > 0}
    vektor = {b: kosinus(sorgu_vektoru, v) for b, (_, v) in belgeler.items()}
    vektor = dict(sorted(vektor.items(), key=lambda bp: -bp[1])[:k])
    a_norm = normallestir(anahtar) if anahtar else {}
    v_norm = normallestir(vektor)
    adaylar = (set(v_norm) if alfa > 0 else set()) | (set(a_norm) if alfa < 1 else set())
    hibrit = {b: alfa * v_norm.get(b, 0) + (1 - alfa) * a_norm.get(b, 0) for b in adaylar}
    sirali = sorted(hibrit, key=lambda b: (-hibrit[b], b))[:k]
    return [f"{b}:{hibrit[b]:.3f}" for b in sirali]


sorgu_1 = ("HX-220 hata kodu", [0.0, 0.0, 0.0, 1.0])
sorgu_2 = ("paramı geri alabilir miyim", [0.5, 0.85, 0.0, 0.0])
for metin, vektor in [sorgu_1, sorgu_2]:
    print(metin)
    print("  yalnız vektör ", ara(metin, vektor, alfa=1.0))
    print("  yalnız anahtar", ara(metin, vektor, alfa=0.0))
    print("  hibrit 0.5    ", ara(metin, vektor, alfa=0.5))
print("min-maks ile   ", ara(*sorgu_1, alfa=0.5, normallestir=min_maks))
```

```text
HX-220 hata kodu
  yalnız vektör  ['d2:1.000', 'd3:0.996', 'd1:0.977']
  yalnız anahtar ['d1:1.000', 'd2:0.601']
  hibrit 0.5     ['d1:0.989', 'd2:0.800', 'd3:0.498']
paramı geri alabilir miyim
  yalnız vektör  ['d5:1.000', 'd4:0.949', 'd2:0.043']
  yalnız anahtar ['d5:1.000']
  hibrit 0.5     ['d5:1.000', 'd4:0.474', 'd2:0.022']
min-maks ile    ['d1:0.500', 'd2:0.500', 'd3:0.406']
```

Kodun parçaları:

- `sozcukler` metni boşluklardan böler, noktalama işaretlerini atar ve küçük harfe çevirir. `HX-220` sözcüğü `hx-220` olur; tire sözcüğün içinde kaldığı için kod tek parça olarak eşleşir.
- `anahtar_puani` yukarıdaki sade formülü uygular. `kosinus` iki vektör arasındaki kosinüs benzerliğidir ([Kosinüs benzerliği](./cosine-similarity)).
- `ara` iki aramayı da çalıştırır. Anahtar sözcük araması yalnızca en az bir sözcüğü eşleşen belgeleri, vektör araması en yakın k belgeyi aday yapar. Puanlar `normallestir` fonksiyonuyla 0 ile 1 arasına getirilir ve `alfa` ile ağırlıklandırılarak toplanır: `alfa × vektör + (1 − alfa) × anahtar`. `alfa = 1` yalnız vektör, `alfa = 0` yalnız anahtar sözcük araması demektir.
- Varsayılan normalleştirme `en_buyuge_bol`, her puanı listedeki en büyük puana böler.

İlk sorgunun anahtar sözcük puanlarını elle hesaplayalım. 6 belge var. `hx-220` yalnızca d1'de geçiyor: ln(6 / 1) + 1 ≈ 1,792 + 1 = 2,792. `hata` ve `kodu` d1 ile d2'de geçiyor: ln(6 / 2) + 1 ≈ 1,099 + 1 = 2,099. d1 üç sözcüğü de içerdiği için 2,792 + 2,099 + 2,099 = 6,989 puan aldı, d2 yalnızca iki ortak sözcükle 4,197 aldı. En büyüğe bölünce d1 1,000, d2 4,197 / 6,989 ≈ 0,601 oldu.

Vektör araması ise farklı bir sıra verdi: d2, d3, d1. Sorgu vektörü "teknik sorun" yönünü gösteriyor ve üç teknik belge de bu yöne çok yakın. Elle yazdığımız vektörlerde HX-220 belgesi biraz kargo bileşeni taşıdığı için üçüncü kaldı. Gerçek modellerde de benzer bir şey olur: model iki hata kodunun ikisini de "cihaz hatası" olarak anlar, aradaki farkı ise iyi ayıramayabilir.

Hibrit puan, iki listeyi eşit ağırlıkla birleştirdi. d1 için 0,5 × 0,977 + 0,5 × 1,000 ≈ 0,989; d2 için 0,5 × 1,000 + 0,5 × 0,601 ≈ 0,800; d3 yalnızca vektör listesinde olduğu için 0,5 × 0,996 ≈ 0,498. Aranan HX-220 belgesi başa çıktı.

İkinci sorguda tablo tersine döndü. Sorgunun sözcüklerinden yalnızca `geri` bir belgede (d5) geçiyor; "iade" sözcüğü sorguda yok. Anahtar sözcük araması yalnızca d5'i buldu. Vektör araması ise anlamdan yola çıkarak hem d5'i hem d4'ü (ürün iadesi) buldu. Hibrit sonuç ikisini de içeriyor. Üçüncü sıradaki d2'nin puanı ise çok düşük: vektör araması her zaman k sonuç döndürdüğü için listeye ilgisiz bir belge de girdi. Bunu önlemek için bir eşik kullanılır ([Vektör getirme](./vector-retrieval)).

Son satır, aynı hibrit aramayı min-maks normalleştirmesiyle tekrarlıyor ve bir tuzağı gösteriyor; ona birazdan döneceğiz.

## Puan birleştirme ve sıra birleştirme

Yukarıdaki kod puan birleştirme yaptı. Bu yaklaşımın iki ayarı vardır: puanların nasıl aynı ölçeğe getirileceği (normalleştirme) ve iki tarafın ağırlığı (alfa).

**Alfa ağırlığı.** `alfa`, vektör puanının ağırlığıdır; anahtar sözcük puanının ağırlığı `1 − alfa` olur. Weaviate belgeleri de aynı kuralı kullanır: alfa 1 saf vektör araması, alfa 0 saf anahtar sözcük aramasıdır. Ama bu bir sözleşmedir, evrensel bir kural değildir; bazı araçlarda ağırlıklar her arama için ayrı ayrı verilir.

**Sıra birleştirme.** Puanların ölçeği sorun çıkarıyorsa, puanları hiç kullanmamak bir çözümdür. En bilinen yöntem karşılıklı sıra birleştirmedir (**Reciprocal Rank Fusion**, RRF): her belge, bulunduğu her listede `1 / (k + sıra)` kadar puan alır ve bu puanlar toplanır. k genellikle 60 seçilir. Yöntemin ayrıntıları [Karşılıklı sıra birleştirme](./reciprocal-rank-fusion) konusundadır.

Aşağıdaki kod ham puanları doğrudan toplamanın sonucunu RRF ile karşılaştırıyor. Puanlar ilk sorgudaki gibi, ama listelere birer belge daha ekledik: d7 yalnızca anahtar sözcük aramasında, d8 yalnızca vektör aramasında var.

```python
anahtar = {"d1": 6.989, "d2": 4.197, "d7": 3.950}
vektor = {"d2": 0.999, "d3": 0.995, "d1": 0.976, "d8": 0.940}


def ham_toplam(alfa):
    adaylar = set(anahtar) | set(vektor)
    puan = {b: alfa * vektor.get(b, 0) + (1 - alfa) * anahtar.get(b, 0) for b in adaylar}
    return sorted(puan, key=lambda b: -puan[b])


def rrf(*siralamalar, k=60):
    puan = {}
    for siralama in siralamalar:
        for sira, belge in enumerate(siralama, start=1):
            puan[belge] = puan.get(belge, 0) + 1 / (k + sira)
    return sorted(puan, key=lambda b: (-puan[b], b))


print("ham toplam, alfa=0.9:", ham_toplam(0.9))
print("ham toplam, alfa=0.5:", ham_toplam(0.5))
anahtar_sirasi = sorted(anahtar, key=lambda b: -anahtar[b])
vektor_sirasi = sorted(vektor, key=lambda b: -vektor[b])
print("RRF:", rrf(anahtar_sirasi, vektor_sirasi))
```

```text
ham toplam, alfa=0.9: ['d1', 'd2', 'd3', 'd8', 'd7']
ham toplam, alfa=0.5: ['d1', 'd2', 'd7', 'd3', 'd8']
RRF: ['d2', 'd1', 'd3', 'd7', 'd8']
```

`alfa = 0,9` ile vektör aramasına %90 ağırlık verdik. Yine de sıralamanın başında anahtar sözcük aramasının ilk iki belgesi var. Nedenini hesaplayalım: d1 için 0,9 × 0,976 + 0,1 × 6,989 ≈ 0,878 + 0,699 = 1,577; d3 için 0,9 × 0,995 + 0 ≈ 0,896. Anahtar sözcük puanının %10'u bile, kosinüs benzerliğinin %90'ından büyük olabiliyor, çünkü bu puan 0 ile 1 arasına değil, 0 ile 7 arasına yayılıyor. Ağırlık ne derse desin, ölçeği büyük olan taraf kazanır.

RRF ise yalnızca sıralara baktı. d2 iki listede 2. ve 1. sırada olduğu için 1/62 + 1/61 ≈ 0,0325 puanla birinci oldu; d1 1. ve 3. sırada olduğu için 1/61 + 1/63 ≈ 0,0323 puanla hemen arkasından geldi. İki listede birden bulunan belgeler, yalnızca bir listede bulunanların önüne geçti.

İki yaklaşımın güçlü yanları farklıdır. Puan birleştirme, bir belgenin bir aramada "çok" mu yoksa "biraz" mı iyi olduğunu kullanır, ama ölçek sorunlarına açıktır. RRF ölçekten etkilenmez ve ayar gerektirmez, ama puanlardaki farkı bilmez: birinci sıradaki belge ikinciden çok daha iyi olsa da ikisine yakın puan verir.

::: tip Akılda tutun
Ham puanları asla doğrudan toplamayın: ölçeği büyük olan arama, ağırlıklar ne olursa olsun sonucu belirler. Ya puanları önce aynı ölçeğe getirin ya da yalnızca sıraları kullanan RRF gibi bir yöntem seçin.
:::

## Normalleştirme tuzakları

Normalleştirme, farklı ölçeklerdeki puanları ortak bir aralığa (genellikle 0 ile 1) taşımaktır. En yaygın yöntem min-maks normalleştirmesidir: listedeki en küçük puan 0, en büyük 1 olur, ötekiler aradaki yerlerine göre dağıtılır.

```text
min-maks(p) = (p − en küçük) / (en büyük − en küçük)
```

<VecHybridScoreScalesDiagram />

Bu basit formülün birkaç tuzağı vardır:

**Küçük farkları büyütür.** Kosinüs benzerlikleri çoğu zaman dar bir aralığa sıkışır. Şekildeki dört aday 0,94 ile 0,999 arasında. Min-maks sonrasında 0,94 sıfıra, 0,999 bire gider; 0,06'lık bir fark, 0 ile 1 arasındaki tam bir farka dönüşür. Model aslında bu adaylar arasında çok az fark görüyordu.

**Listenin en sonuncusu her zaman 0 alır.** İlk koddaki son satır bunu gösteriyor. Anahtar sözcük araması yalnızca iki belge buldu: d1 (6,989) ve d2 (4,197). Min-maks d2'yi 0'a çekti, sanki hiç eşleşmemiş gibi. Vektör listesinin sonundaki d1 de 0 aldı. Sonuçta d1 ile d2 eşit puana (0,500) düştü ve aranan belge ancak alfabetik sıra sayesinde öne geçti. En büyüğe bölme yöntemi bu örnekte d2'ye 0,601 vererek gerçek eşleşmeyi korudu; ama o da puanların 0'dan başladığını varsayar.

**Tek elemanlı ya da eşit puanlı listelerde tanımsızdır.** En büyük ile en küçük eşitse formül sıfıra böler. Koddaki `min_maks` bu durumda herkese 1 veriyor; başka sistemler başka bir değer seçebilir.

**Her sorguda ölçek yeniden belirlenir.** Normalleştirme her sorgunun kendi aday listesine göre yapılır. Bir sorguda 0,7 alan belge, başka bir sorguda aynı ham puanla 0,2 alabilir. Bu yüzden normalleştirilmiş hibrit puanlara sabit bir eşik koymak yanıltıcıdır.

Başka normalleştirme yöntemleri de vardır. Her puanı listedeki puanların L2 normuna (karelerinin toplamının kareköküne) bölmek ya da ortalamadan kaç standart sapma uzakta olduğuna (z puanı) çevirmek bunlardan ikisidir. Hiçbiri bütün durumlarda en iyisi değildir; kendi verinizde denemeniz gerekir.

::: warning Normalleştirilmiş puan bir güven ölçüsü değildir
Hibrit aramada 1,0 puan alan bir belge, "kesinlikle ilgili" demek değildir; yalnızca o sorgunun adayları arasında en iyisi olduğunu söyler. Hiçbir belgenin gerçekten ilgili olmadığı bir sorguda da birinci sonuç 1,0'a yakın puan alabilir. "Cevap yok" kararını normalleştirilmiş puanla değil, ham benzerlik puanı ya da bir yeniden sıralama modelinin puanıyla verin ([Yeniden sıralama](./reranking)).
:::

## Araçlardaki karşılıkları

Birçok vektör veritabanı ve arama motoru hibrit aramayı hazır sunar. Aşağıdaki örnekler her aracın kendi belgelerinden alınmıştır, Kasım 2026'daki belgelere dayanır ve ilgili istemci paketinin ya da sunucunun kurulu olmasını gerektirir. Ayrıntılar her aracın kendi sayfasındadır.

**Weaviate.** `hybrid` sorgusu `alpha` parametresini alır: 1 saf vektör, 0 saf anahtar sözcük aramasıdır. Belgelere göre iki birleştirme yöntemi vardır: göreli puan birleştirme (`relativeScoreFusion`) ve sıra birleştirme (`rankedFusion`); v1.24'ten beri varsayılan, göreli puan birleştirmedir. Aşağıdaki kod Weaviate belgelerindeki Python istemcisi (v4) örneğidir:

```python
jeopardy = client.collections.use("JeopardyQuestion")
response = jeopardy.query.hybrid(
    query="food",
    alpha=0.25,
    limit=3,
)

for o in response.objects:
    print(o.properties)
```

**Elasticsearch.** Elasticsearch 9.x belgelerinde aramalar "retriever" adı verilen yapı taşlarıyla kurulur. `rrf` retriever'ı alt retriever'ların sonuçlarını RRF ile birleştirir; belgelere göre `rank_constant` varsayılan olarak 60, `rank_window_size` varsayılan olarak 10'dur. `linear` retriever'ı ise puanları doğrusal olarak birleştirir ve `minmax` ya da `l2_norm` normalleştiricilerini destekler. Aşağıdaki gövde, belgelerdeki örnekten uyarlanmıştır; bir `match` sorgusunu ve bir kNN aramasını RRF ile birleştirir ve `_search` uç noktasına gönderilir:

```json
{
  "retriever": {
    "rrf": {
      "retrievers": [
        { "standard": { "query": { "match": { "city": "Austria" } } } },
        {
          "knn": {
            "field": "vector",
            "query_vector": [10, 22, 77],
            "k": 10,
            "num_candidates": 10
          }
        }
      ]
    }
  }
}
```

**OpenSearch.** OpenSearch'te hibrit sorgu, bir arama hattındaki (**search pipeline**) normalleştirme işlemcisiyle birlikte kullanılır. Belgelere göre bu işlemci 2.10 sürümünde eklendi. Normalleştirme yöntemleri `min_max` (varsayılan), `l2` ve `z_score`'dur; birleştirme yöntemi olarak örneğin `arithmetic_mean` kullanılır ve ağırlık verilmezse her sorgu cümlesi eşit ağırlık alır. Belgelerdeki örnek hat tanımı şudur (`/_search/pipeline/l2-pipeline` adresine `PUT` ile gönderilir):

```json
{
  "phase_results_processors": [
    {
      "normalization-processor": {
        "normalization": { "technique": "l2" },
        "combination": { "technique": "arithmetic_mean" }
      }
    }
  ]
}
```

**Qdrant.** Qdrant'ın sorgu API'si v1.10.0'dan beri birden çok ön aramayı (`prefetch`) tek bir istekte çalıştırıp sonuçlarını birleştirebilir. Belgelere göre birleştirme yöntemleri RRF ve dağılım tabanlı puan birleştirmedir (DBSF, v1.11.0'dan beri). Aşağıdaki kod Qdrant belgelerindeki `qdrant-client` örneğinden alınmıştır: bir seyrek vektörle ve bir yoğun vektörle ayrı ayrı 20 aday alır, sonra RRF ile ilk 10'u seçer.

```python
from qdrant_client import QdrantClient, models

client.query_points(
    collection_name="belgeler",
    prefetch=[
        models.Prefetch(
            query=models.SparseVector(indices=[1, 42], values=[0.22, 0.8]),
            using="sparse",
            limit=20,
        ),
        models.Prefetch(
            query=[0.01, 0.45, 0.67],
            using="dense",
            limit=20,
        ),
    ],
    query=models.RrfQuery(rrf=models.Rrf()),
    limit=10,
)
```

Bu örneklerde ortak bir düzen görürsünüz: her arama kendi adaylarını getirir (Elasticsearch'te alt retriever'lar, Qdrant'ta `prefetch` blokları), sonra bir birleştirme adımı bunları tek listeye çevirir. Tıpkı standart kütüphaneyle yazdığımız küçük örnekte olduğu gibi.

## Ağırlığı seçmek

Alfa ya da RRF'nin k değeri gibi ayarlar sezgiyle değil, ölçerek seçilir. Bunun için kendi kullanıcılarınızın gerçek sorgularından birkaç yüz tane toplayın ve her biri için hangi belgelerin ilgili olduğunu işaretleyin. Sorguların içinde hem kod ve ad arayanlar hem de doğal dille soru soranlar bulunsun. Sonra alfa'yı örneğin 0, 0,25, 0,5, 0,75 ve 1 değerleriyle deneyin ve her biri için ilk 10 sonuçta ilgili belgelerin ne kadarının bulunduğunu ölçün. Gömme modellerini kendi verinizle değerlendirmek [Gömme değerlendirme](./embedding-evaluation) konusunda anlatılır.

Sorgu türleri çok farklıysa tek bir alfa iyi çalışmayabilir. Bazı uygulamalar sorgunun biçimine bakar: sorgu bir koda benziyorsa (harf, rakam ve tireden oluşan kısa bir dizge), anahtar sözcük aramasına daha çok ağırlık verir.

::: warning Türkçede sözcük biçimleri anahtar sözcük aramasını zayıflatır
Türkçe sondan eklemeli bir dildir: "kod", "kodu", "kodunu", "kodları" aynı kökten gelir ama sözcük olarak farklıdır. Yukarıdaki basit `sozcukler` fonksiyonu bunları ayrı sözcükler sayar; "hata kodunu" diye arayan kullanıcı "hata kodu" yazan belgeyi kısmen kaçırır. Gerçek arama motorları sözcükleri köklerine indiren dile özgü çözümleyiciler (**analyzer**) kullanır. Türkçe metinlerde çözümleyiciyi Türkçeye göre ayarlayın; "İ" ve "ı" harflerinin küçük ve büyük harf dönüşümlerine de dikkat edin ([Tam metin araması](./full-text-search)).
:::

::: warning İki arama aynı belgeleri görmeli
Anahtar sözcük indeksi ve vektör indeksi ayrı sistemlerdeyse, bir belge birine eklenip diğerine eklenmeyebilir ya da birinden silinip diğerinde kalabilir. Silinen bir belge yalnızca anahtar sözcük indeksinde kaldıysa, hibrit arama onu bulmaya devam eder. İki indeksi aynı kimliklerle ve aynı yazma işleminin parçası olarak güncelleyin; ayrı sistemler kullanıyorsanız aralarındaki farkı düzenli olarak denetleyin.
:::

::: danger Filtreler iki aramaya da uygulanmalı
Kiracı ya da yetki filtresini yalnızca vektör aramasına ekleyip anahtar sözcük aramasını unutmak, başka bir kiracının belgesinin birleştirilmiş sonuçlara sızmasına yol açar. Hibrit aramada her alt aramaya aynı filtreyi uygulayın ve bunu bir testle doğrulayın ([Üst veri filtreleme](./metadata-filtering)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Hibrit arama | Hybrid search | Anahtar sözcük ve vektör aramasını birlikte çalıştırıp sonuçları birleştirmek. |
| Anahtar sözcük araması | Keyword search, lexical search | Sorgudaki sözcüklerin belgede geçmesine dayanan arama. |
| Ters indeks | Inverted index | Her sözcükten o sözcüğün geçtiği belgelere giden yapı. |
| Birleştirme | Fusion | Birden çok sonuç listesini tek sıralamaya çevirmek. |
| Puan birleştirme | Score fusion | Normalleştirilmiş puanları ağırlıklı toplamak. |
| Sıra birleştirme | Rank fusion | Yalnızca sıraları kullanarak birleştirmek (ör. RRF). |
| Alfa | Alpha | Vektör puanının ağırlığı; anahtar sözcük puanının ağırlığı 1 − alfa'dır. |
| Min-maks normalleştirmesi | Min-max normalization | Puanları en küçüğü 0, en büyüğü 1 olacak biçimde ölçeklemek. |
| Çözümleyici | Analyzer | Metni sözcüklere ayırıp köklerine indiren arama motoru bileşeni. |

## Özet

::: tip Özet
- Vektör araması anlamı, anahtar sözcük araması birebir eşleşmeyi yakalar; kodlar, adlar ve nadir terimler için anahtar sözcük araması, eş anlamlılar ve farklı ifadeler için vektör araması güçlüdür.
- Hibrit arama aynı sorguyu iki aramaya gönderir ve bir birleştirme adımıyla tek listeye çevirir.
- Puan birleştirme puanları aynı ölçeğe getirip `alfa × vektör + (1 − alfa) × anahtar` biçiminde toplar; sıra birleştirme (RRF) yalnızca sıraları kullanır.
- Ham puanları doğrudan toplamak, ölçeği büyük olan aramanın sonucu belirlemesine yol açar.
- Min-maks küçük farkları büyütür, listenin sonuncusunu 0'a çeker ve her sorguda ölçeği yeniden belirler; normalleştirilmiş puan bir güven ölçüsü değildir.
- Weaviate (`alpha`, v1.24'ten beri varsayılan göreli puan birleştirme), Elasticsearch (`rrf` ve `linear` retriever'ları), OpenSearch (2.10'dan beri normalleştirme işlemcisi) ve Qdrant (v1.10'dan beri `prefetch` ve RRF) hibrit aramayı hazır sunar.
- Alfa'yı etiketli gerçek sorgularla ölçerek seçin; Türkçe için çözümleyiciyi ayarlayın ve filtreleri iki aramaya da uygulayın.
:::

## Kaynaklar

- [Weaviate belgeleri: Hybrid search](https://docs.weaviate.io/weaviate/search/hybrid)
- [Elasticsearch belgeleri: Retrievers](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers)
- [Elasticsearch belgeleri: RRF retriever](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers/rrf-retriever)
- [OpenSearch belgeleri: Normalization processor](https://docs.opensearch.org/latest/search-plugins/search-pipelines/normalization-processor/)
- [Qdrant belgeleri: Hybrid and multi-stage queries](https://qdrant.tech/documentation/concepts/hybrid-queries/)
