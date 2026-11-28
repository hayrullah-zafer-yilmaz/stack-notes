---
title: Graf tabanlı getirme (Graph-Based Retrieval)
description: Parça listesinin göremediği bağlantılar, RAG'de kullanılan graf türleri, graf tabanlı getirmenin üç aşaması, komşuluk genişletme, yol bulma ve kişiselleştirilmiş PageRank, standart kütüphaneyle çalışan bir örnek, HippoRAG ve sonuçları, genel düğümler, grafın bedeli, GraphRAG, bilgi grafıyla RAG, LightRAG ve ağaç tabanlı yaklaşımlarla ilişkisi, tuzaklar ve güvenlik.
---

# Graf tabanlı getirme (Graph-Based Retrieval)

Vektör araması ve BM25, koleksiyonu birbirinden bağımsız parçaların bir listesi olarak görür: her parça soruya ne kadar benziyor, ona bakar. Oysa belgelerdeki bilginin önemli bir kısmı bağlantılarda durur: bir çalışan bir ekipte, ekibin bir yöneticisi var, yönetici bir ofiste. Graf tabanlı getirme bu bağlantıları bir graf olarak saklar ve getirmeyi graf üzerinde gezinerek yapar. Bu sayfada graf türlerini, getirmenin temel biçimlerini, çalışan bir örneği ve bu ailenin özel yaklaşımlarına (GraphRAG, bilgi grafıyla RAG, LightRAG) nasıl bağlandığını göreceksiniz.

::: info Bu konuda
- Parça listesinin göremediği şey
- Hangi graf?
- Üç aşama: indeksleme, getirme, üretim
- Graf üzerinde getirmenin biçimleri
- Standart kütüphaneyle bir örnek
- Genel düğümler ve PageRank'in tuzağı
- HippoRAG: tek adımda çok adımlı getirme
- Graf ne zaman değer?
- Graf ailesinin yaklaşımları
- Tuzaklar ve güvenlik
:::

## Parça listesinin göremediği şey

[Çok adımlı getirme](./multi-hop-retrieval) sayfasındaki soruyu hatırlayın: "Ayşe Demir'in yöneticisi hangi şehirde çalışıyor?" Cevap üç paragrafa dağılmıştı ve ortadaki paragraf sorudaki hiçbir sözcüğü taşımıyordu. O sayfadaki çözüm, bir dil modeline adım adım düşündürüp her adımda yeniden aramaktı. Bu, her adımda bir dil modeli çağrısı ve bir getirme demektir.

Graf tabanlı getirme aynı soruna başka bir yerden yaklaşır. Paragraflar arasındaki bağlantıları sorgu zamanında keşfetmek yerine, indekslerken bir kez çıkarır ve bir grafta saklar. "Ayşe Demir → Veri Platformu → Kerem Aydın → İzmir" zinciri artık sorgu sırasında aranacak bir şey değil, grafta duran bir yoldur. Getirme, sorudaki varlıktan başlayıp bu yolu izlemektir.

Bağlantıların yararı yalnızca çok adımlı sorularla sınırlı değildir. "Bu sözleşmeye atıf yapan bütün yönetmelikler hangileri?", "Bu hatadan etkilenen bileşenlerin sahipleri kim?" gibi sorular, doğası gereği ilişkiler üzerinedir. "Bu koleksiyondaki ana temalar neler?" gibi bütün koleksiyonu kapsayan sorular ise hiçbir tek parçaya benzemez; bunlar için de graflardan yararlanılır ([GraphRAG yaklaşımı](./graphrag)).

## Hangi graf?

Graf, düğümlerden ve onları bağlayan kenarlardan oluşur ([Bilgi grafları](../03-fundamentals/knowledge-graphs)). RAG'de düğümlerin ve kenarların ne olduğu yaklaşıma göre değişir:

| Graf türü | Düğümler | Kenarlar nereden gelir? |
| --- | --- | --- |
| Belge ve parça grafı | Belgeler, bölümler, parçalar | Bağlantılar, atıflar, belge yapısı (bölüm-alt bölüm), ardışık parçalar |
| Varlık grafı | Kişiler, kurumlar, ürünler, kavramlar | Aynı parçada birlikte geçme ya da bir LLM'in metinden çıkardığı ilişkiler |
| Hazır bilgi grafı | Bir şemaya göre tanımlı varlıklar | Kurumun mevcut bilgi grafı ya da veritabanı ([Bilgi grafıyla RAG](./knowledge-graph-rag)) |
| Benzerlik grafı | Parçalar | Gömme vektörleri birbirine yakın olan parçalar |
| Ağaç | Parçalar ve onların özetleri | Özetin hangi parçaları kapsadığı ([RAPTOR yaklaşımı](./raptor)) |

Pratikte bu türler karışır. Çoğu sistem, varlık düğümlerini onların geçtiği parçalara bağlar: getirme graf üzerinde yapılır, ama bağlama giren şey yine parçaların özgün metnidir. Bu bağ, her düğümün ve kenarın **hangi paragraftan geldiğini** bilmeyi sağlar ve hem atıf hem güvenlik için gereklidir.

## Üç aşama: indeksleme, getirme, üretim

Peng ve arkadaşlarının 2024 tarihli "Graph Retrieval-Augmented Generation: A Survey" taraması, graflarla yapılan RAG'i üç aşamada inceler:

1. **Graf tabanlı indeksleme (Graph-Based Indexing).** Bir graf belirlenir ya da kurulur ve üzerine indeksler kurulur. Graf, Wikidata gibi herkese açık bir bilgi grafı olabilir ya da belirli bir amaç için, kurumun kendi verisinden kurulmuş olabilir. Tarama dört indeksleme biçimi sayar: grafın yapısını olduğu gibi koruyan graf indeksi, graf verisini metin açıklamalarına çeviren metin indeksi, vektörlere çeviren vektör indeksi ve bunların karışımı. Kendi belgelerinizden graf kurduğunuzda bu adım çoğu zaman bir LLM'in parçalardan varlıkları ve ilişkileri çıkarmasını, aynı varlığın farklı yazılışlarını birleştirmeyi (varlık bağlama) ve her düğüme kaynağını yazmayı içerir.
2. **Grafla yönlendirilen getirme (Graph-Guided Retrieval).** Sorguyla en ilgili graf öğeleri çıkarılır: düğümler, üçlüler, yollar ya da alt graflar. Getirme tek seferde, yinelemeli (sonraki adım öncekinin sonucuna bağlı) ya da çok aşamalı yapılabilir. Getirici, kural tabanlı graf arama algoritmaları, dil modelleri ya da graf sinir ağları olabilir.
3. **Grafla zenginleştirilmiş üretim (Graph-Enhanced Generation).** Getirilen graf verisi, üreticinin işleyebileceği bir biçime çevrilir: komşuluk ya da kenar tabloları, şablonlarla yazılmış doğal dil cümleleri, GML gibi kod benzeri biçimler ya da düğüm dizileri. Cevap bu girdiyle üretilir.

<RagGraphBasedRetrievalStagesDiagram />

Bu sayfa ikinci aşamaya, yani graf üzerinde getirmeye odaklanıyor. Grafın metinden nasıl çıkarıldığı ve topluluk özetleri [GraphRAG yaklaşımı](./graphrag), hazır bir grafın SPARQL ya da Cypher ile sorgulanması [Bilgi grafıyla RAG](./knowledge-graph-rag) sayfasında anlatılıyor.

## Graf üzerinde getirmenin biçimleri

Her biçim aynı ilk adımla başlar: sorudaki varlıkları graftaki düğümlere bağlamak. Bu düğümlere tohum (**seed**) denir. Tohum bulmak için sorudaki adlar bir LLM ile ya da ad tanıma ile çıkarılır, sonra graftaki düğüm adlarıyla tam eşleşme, BM25 ya da gömme benzerliğiyle eşleştirilir. Tohum yanlışsa, sonrası ne kadar iyi olursa olsun yanlış yerde arar.

Tohumdan sonra üç temel gezinme biçimi vardır:

- **Komşuluk genişletme.** Tohumdan en fazla k kenar uzaklıktaki bütün düğümler alınır. Bu, genişlik öncelikli aramanın (**breadth-first search**) ilk k katmanıdır ([Genişlik öncelikli arama](../03-fundamentals/breadth-first-search)). Basittir ama sıralama vermez ve k arttıkça alınan düğüm sayısı hızla büyür.
- **Yol bulma.** Tohumdan, sorunun istediği türde bir düğüme (bir şehir, bir kişi) giden en kısa yol aranır. Yolun kenarları, cevabın gerekçesidir.
- **Kişiselleştirilmiş PageRank (Personalized PageRank, PPR).** Graf üzerinde rastgele bir yürüyüş düşünün: yürüyüşçü her adımda belirli bir olasılıkla bir komşuya geçer, geri kalan olasılıkla tohumlardan birine geri döner. Uzun vadede her düğümde geçirdiği zamanın payı, o düğümün tohumlara ne kadar "yakın" olduğunu gösterir. Sıradan PageRank'ten farkı, geri dönüşün bütün düğümlere değil yalnızca tohumlara yapılmasıdır. Sonuç bir sıralamadır: tohuma çok sayıda kısa yolla bağlı düğümler yüksek puan alır.

Düğüm puanları paragraf puanlarına çevrilebilir: bir paragrafın puanı, içinde geçen düğümlerin puanlarının toplamıdır. Böylece graf, sonunda sıradan bir getirici gibi ilk k paragrafı verir ve hattın geri kalanı (yeniden sıralama, bağlam kurma) aynı kalır.

## Standart kütüphaneyle bir örnek

Aşağıdaki program, çok adımlı getirme sayfasındaki sekiz paragrafı bir varlık grafına çeviriyor ve üç gezinme biçimini deniyor. Her paragrafın varlık listesi bir LLM'den gelmiyor, elle yazıldı; gerçek bir sistemde bu listeyi indekslemede bir LLM çıkarır. Aynı paragrafta geçen iki varlık bir kenarla bağlanıyor ve kenar, kaynağı olan paragrafı hatırlıyor. Tohum, sorudaki varlık olan "Ayşe Demir".

```python
from collections import defaultdict, deque
from itertools import combinations

# Her paragraftan çıkarılmış varlıklar. Bir LLM'den gelmiyor, ELLE YAZILDI.
varliklar = {
    "p1": ["Ayşe Demir", "Veri Platformu"],
    "p2": ["Veri Platformu", "Kerem Aydın", "yönetici"],
    "p3": ["Kerem Aydın", "İzmir"],
    "p4": ["Ayşe Yılmaz", "Mobil", "İstanbul"],
    "p5": ["Mobil", "Selin Koç", "yönetici"],
    "p6": ["Selin Koç", "Ankara"],
    "p7": ["yönetici", "izin talebi"],
    "p8": ["izin talebi", "İK"],
}
SEHIRLER = {"İzmir", "İstanbul", "Ankara"}

# Graf: aynı paragrafta geçen iki varlık arasında bir kenar; kenar, kaynağını hatırlar.
komsular = defaultdict(set)
kenar_kaynagi = defaultdict(set)
for p, vs in varliklar.items():
    for a, b in combinations(vs, 2):
        komsular[a].add(b)
        komsular[b].add(a)
        kenar_kaynagi[frozenset((a, b))].add(p)


def genislet(baslangic, adim):
    # Genişlik öncelikli arama: başlangıçtan en fazla `adim` kenar uzaktaki düğümler.
    uzaklik = {baslangic: 0}
    kuyruk = deque([baslangic])
    while kuyruk:
        d = kuyruk.popleft()
        if uzaklik[d] < adim:
            for k in sorted(komsular[d]):
                if k not in uzaklik:
                    uzaklik[k] = uzaklik[d] + 1
                    kuyruk.append(k)
    return uzaklik


def yol_bul(baslangic, hedefler):
    # Genişlik öncelikli arama: hedef türden en yakın düğüme giden en kısa yol.
    onceki = {baslangic: None}
    kuyruk = deque([baslangic])
    while kuyruk:
        d = kuyruk.popleft()
        if d in hedefler:
            yol = [d]
            while onceki[yol[-1]] is not None:
                yol.append(onceki[yol[-1]])
            return yol[::-1]
        for k in sorted(komsular[d]):
            if k not in onceki:
                onceki[k] = d
                kuyruk.append(k)
    return None


def kisisel_pagerank(tohumlar, alfa=0.5, tur=50):
    # alfa: bir komşuya geçme olasılığı; 1 - alfa: tohumlara geri dönme olasılığı.
    dugumler = sorted(komsular)
    s = {d: (1 / len(tohumlar) if d in tohumlar else 0.0) for d in dugumler}
    r = dict(s)
    for _ in range(tur):
        yeni = {d: (1 - alfa) * s[d] for d in dugumler}
        for d in dugumler:
            for k in komsular[d]:
                yeni[k] += alfa * r[d] / len(komsular[d])
        r = yeni
    return r


def paragraf_puanlari(dugum_puani):
    return {p: sum(dugum_puani.get(v, 0.0) for v in vs) for p, vs in varliklar.items()}


tohum = "Ayşe Demir"  # sorudaki varlık: "Ayşe Demir'in yöneticisi hangi şehirde çalışıyor?"
for adim in (1, 2, 3):
    uzak = genislet(tohum, adim)
    bulunan = sorted(p for p, vs in varliklar.items() if any(v in uzak for v in vs))
    print(f"{adim} adım genişletme: {len(uzak)} düğüm, paragraflar {bulunan}")

yol = yol_bul(tohum, SEHIRLER)
print("yol:", " -> ".join(yol))
print("kenarların kaynakları:", [sorted(kenar_kaynagi[frozenset(k)]) for k in zip(yol, yol[1:])])

ppr = kisisel_pagerank({tohum})
puan = paragraf_puanlari(ppr)
ilk = sorted(puan, key=lambda p: (-puan[p], p))
print("PPR ilk 4:", [(p, round(puan[p], 3)) for p in ilk[:4]])
```

```text
1 adım genişletme: 2 düğüm, paragraflar ['p1', 'p2']
2 adım genişletme: 4 düğüm, paragraflar ['p1', 'p2', 'p3', 'p5', 'p7']
3 adım genişletme: 8 düğüm, paragraflar ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8']
yol: Ayşe Demir -> Veri Platformu -> Kerem Aydın -> İzmir
kenarların kaynakları: [['p1'], ['p2'], ['p3']]
PPR ilk 4: [('p1', 0.839), ('p2', 0.412), ('p5', 0.079), ('p7', 0.07)]
```

<RagGraphBasedRetrievalExampleDiagram />

Üç biçimin sonuçları farklı dersler veriyor:

- **Komşuluk genişletme** bir adımda p1 ve p2'yi buluyor; p2, çok adımlı getirmede ancak ikinci adımda bulunabilen köprü paragrafıydı. Ama genişletme büyüdükçe kontrolden çıkıyor: iki adımda cevapla ilgisi olmayan p5 ve p7 geliyor, üç adımda koleksiyonun tamamı. Sekiz paragraflık bir koleksiyonda bu zararsız; milyonlarca kenarlı bir grafta üç adımlık komşuluk, bağlam penceresine sığmayacak kadar büyüktür.
- **Yol bulma** tam istenen zinciri veriyor ve her kenarın kaynağını da biliyor: p1, p2, p3. Bu, cevabın gerekçesini ve atıflarını doğrudan verir. Ama sorunun hedef türünü (burada şehir) bilmeyi gerektirir; graf da eksiksiz olmalıdır, tek bir kenar eksikse yol bulunamaz.
- **Kişiselleştirilmiş PageRank** bir sıralama veriyor ve p1 ile p2'yi en üste koyuyor. Ama cevabı taşıyan p3 ilk dörde girmiyor; yerine p5 ve p7 geliyor. Nedeni bir sonraki bölümde.

## Genel düğümler ve PageRank'in tuzağı

Grafa bakın: "yönetici" düğümü üç paragrafta (p2, p5, p7) geçiyor ve Veri Platformu'nu, Mobil ekibini ve izin taleplerini birbirine bağlıyor. Bu tür genel düğümler, rastgele yürüyüşü cevapla ilgisi olmayan bölgelere taşır. Tohumdan iki adım uzaktaki p5, aynı uzaklıktaki "yönetici" düğümü üzerinden puan alıyor; cevabı taşıyan p3 ise üç adım uzakta kalıyor ve her adımda puanın bir kısmı geri dönüşe gittiği için daha az alıyor.

Bu, metin aramasındaki "ve", "bir" gibi sık sözcüklerin graf karşılığıdır. BM25, sık terimlerin ağırlığını idf ile düşürür ([BM25](../16-embeddings-and-vector-databases/bm25)); graflarda da benzer bir önlem gerekir. Programın devamında en basit önlem deneniyor: üç ya da daha çok paragrafta geçen düğümler genel sayılıp grafa alınmıyor.

```python
# Önceki programın devamı: çok paragrafta geçen genel düğümleri grafa almamak.
gecis = defaultdict(set)
for p, vs in varliklar.items():
    for v in vs:
        gecis[v].add(p)
genel = {v for v, ps in gecis.items() if len(ps) >= 3}
print("genel düğümler:", genel)

komsular = defaultdict(set)
for p, vs in varliklar.items():
    for a, b in combinations([v for v in vs if v not in genel], 2):
        komsular[a].add(b)
        komsular[b].add(a)

ppr = kisisel_pagerank({tohum})
puan = paragraf_puanlari(ppr)
ilk = sorted(puan, key=lambda p: (-puan[p], p))
print("PPR ilk 4:", [(p, round(puan[p], 3)) for p in ilk[:4]])
```

```text
genel düğümler: {'yönetici'}
PPR ilk 4: [('p1', 0.889), ('p2', 0.4), ('p3', 0.111), ('p4', 0.0)]
```

"yönetici" düğümü çıkınca zincirin üç paragrafı ilk üç sıraya yerleşiyor ve dördüncü sıradaki paragrafın puanı sıfır. Tek bir getirmeyle, dil modeli çağırmadan, köprü paragrafı da içeren bütün zincir bulundu.

Bu kaba bir önlemdir. Eşik koleksiyona göre seçilmelidir ve bazen genel görünen bir düğüm cevabın ta kendisidir. Daha yumuşak yollar da vardır: genel düğümlerden geçişi tamamen kesmek yerine ağırlığını düşürmek ya da tohumları sıklıklarına göre ağırlıklandırmak. Bir sonraki bölümdeki HippoRAG, ikinci yolu kullanır.

## HippoRAG: tek adımda çok adımlı getirme

Gutiérrez, Shu, Gu, Yasunaga ve Su'nun "HippoRAG: Neurobiologically Inspired Long-Term Memory for Large Language Models" makalesi (arXiv Mayıs 2024, NeurIPS 2024), yukarıdaki fikri bir yönteme dönüştürür. Yazarlar yöntemi insan uzun süreli belleğinin hipokampal indeksleme kuramından esinlenerek tasarladıklarını söyler. Makaleye göre:

- **İndeksleme.** Talimatla eğitilmiş bir LLM, her paragraftan önce adlandırılmış varlıkları, sonra bu varlıkları kullanarak üçlüleri (özne, ilişki, nesne) çıkarır. Bu üçlülerden şemasız bir bilgi grafı kurulur. Bir getirme kodlayıcısı, gömme vektörlerinin kosinüs benzerliği bir eşiği (makalede 0,8) aşan ad öbekleri arasına eş anlamlılık kenarları ekler. Ayrıca her düğümün hangi paragrafta kaç kez geçtiğini tutan bir matris saklanır.
- **Getirme.** LLM sorudaki adlandırılmış varlıkları çıkarır; aynı kodlayıcı bunları graftaki en benzer düğümlere bağlar ve bu düğümler tohum olur. Tohumların ağırlığı, düğüm özgüllüğüyle (**node specificity**) çarpılır: bir düğümün geçtiği paragraf sayısının tersi. Böylece az paragrafta geçen, ayırt edici düğümler daha çok ağırlık alır. Sonra bu tohumlarla kişiselleştirilmiş PageRank çalıştırılır (makalede sönümleme katsayısı 0,5) ve düğüm olasılıkları paragraflara toplanarak paragraflar sıralanır.

Değerlendirme MuSiQue, 2WikiMultiHopQA ve HotpotQA'dan alınan 1.000'er soruyla, getirme için Recall@2 ve Recall@5 ile yapıldı. Makalenin özetine göre HippoRAG çok adımlı soru cevaplamada o zamanki en iyi yöntemleri %20'ye varan oranda geçti. Tek adımlı HippoRAG getirmesi, IRCoT gibi yinelemeli getirmeyle benzer ya da daha iyi sonuç verirken 10 ile 30 kat daha ucuz ve 6 ile 13 kat daha hızlıydı; HippoRAG'i IRCoT'un içine yerleştirmek ise ek kazanç sağladı.

Buradaki değiş tokuşa dikkat edin. IRCoT dil modelini sorgu zamanında, her adımda çalıştırır. HippoRAG ise dil modelini indekslemede, her paragraf için bir kez çalıştırır; sorgu zamanında yalnızca varlık çıkarma için bir çağrı ve ucuz bir graf hesabı kalır. Sorgu sayısı yüksek, koleksiyon görece durağansa bu iyi bir takastır.

## Graf ne zaman değer?

Graf kurmak ve güncel tutmak pahalıdır. Kararı vermeden önce şunları tartın:

- **Soru türleri.** Sorularınızın önemli bir kısmı ilişkiler, zincirler ya da koleksiyonun bütünü üzerine mi? Çoğu soru tek bir parçada cevaplanıyorsa, hibrit getirme ve yeniden sıralama daha ucuzdur ([Hibrit getirme](./hybrid-retrieval)).
- **İndeksleme maliyeti.** Metinden graf kurmak, her parça için en az bir LLM çağrısı demektir. Varlık bağlama hataları ("Kerem Aydın" ile "K. Aydın" ayrı düğüm olarak kalır ya da iki farklı Ayşe tek düğümde birleşir) grafın kalitesini doğrudan belirler.
- **Güncelleme.** Bir belge değişince, ondan çıkarılan düğümleri ve kenarları da güncellemeniz gerekir. Kenar kaynağı saklanmıyorsa, silinen bir belgenin ilişkileri grafta yaşamaya devam eder ([Belge güncelleme](./document-updates), [Belge silme](./document-deletion)).
- **Ölçüm.** Graf tabanlı getirmeyi, aynı test kümesinde aynı sayıda paragrafla, hibrit getirmeye ve çok adımlı getirmeye karşı ölçün. Çok adımlı sorularda zincirin tamamının bulunup bulunmadığına bakın ([Getirme değerlendirmesi](./retrieval-evaluation)).

Graf, vektör aramasının yerine değil yanına konduğunda en iyi sonucu verir. Yaygın bir kurulum, tohumları vektör ve BM25 aramasıyla bulmak, graf üzerinde genişletmek ve sonuçları vektör sonuçlarıyla birleştirmektir ([RAG'de karşılıklı sıra birleştirme](./reciprocal-rank-fusion)).

## Graf ailesinin yaklaşımları

Bu sayfadaki fikirler, Bölüm 17'nin ileri RAG grubundaki birkaç yaklaşımın ortak temelidir:

| Yaklaşım | Graf | Getirme | Hangi sorular için? |
| --- | --- | --- | --- |
| [GraphRAG yaklaşımı](./graphrag) | LLM ile metinden çıkarılan varlık grafı ve topluluk özetleri | Küresel: topluluk özetleri üzerinde; yerel: varlıktan ilişkilere ve metne | Koleksiyonun bütünü üzerine sorular |
| [Bilgi grafıyla RAG](./knowledge-graph-rag) | Kurumun hazır bilgi grafı | Alt graf getirme ya da SPARQL/Cypher sorgusu | Yapılandırılmış, kesin cevaplı sorular |
| [LightRAG yaklaşımı](./lightrag) | Metinden çıkarılan varlık grafı | Graf ve vektör aramasını iki düzeyli anahtar sözcüklerle birleştirme | Hem ayrıntı hem genel sorular, daha düşük maliyetle |
| [RAPTOR yaklaşımı](./raptor), [Hiyerarşik RAG](./hierarchical-rag) | Özetlerden oluşan ağaç | Ağacın düzeylerinde arama | Farklı ayrıntı düzeyinde sorular |

## Tuzaklar ve güvenlik

::: warning Grafa güvenip kaynağı atmak
Graftaki bir kenar, bir LLM'in metinden çıkardığı bir iddiadır ve yanlış olabilir. Kenarları ya da üçlüleri tek başına bağlama koyarsanız, model bu iddiaları kaynağı olmadan kullanır ve siz de atıf veremezsiniz. Her düğüme ve kenara kaynak paragrafın kimliğini yazın; bağlama yolun yanında kaynak paragrafların özgün metnini de koyun ([Kaynak gösterme](./source-attribution)).
:::

::: warning Yanlış birleştirilmiş varlıklar
Varlık bağlama, iki farklı kişiyi aynı ada sahip oldukları için tek düğümde birleştirirse, graf iki ayrı zinciri birbirine bağlar ve getirme kendinden emin biçimde yanlış paragraflara gider. Adı aynı ama bağlamı farklı varlıklar için ek bilgi (birim, doğum yılı, kimlik numarası) kullanın ve belirsiz birleştirmeleri kaydedip örneklem üzerinden denetleyin.
:::

::: warning Genişletmeyi sınırlamamak
Komşuluk genişletme ve rastgele yürüyüş, genel düğümler üzerinden grafın büyük bölümüne yayılabilir. Adım sayısını, alınan düğüm ve paragraf sayısını kodda sınırlayın; genel düğümlerin ağırlığını düşürün ve bağlama girecek paragraf sayısını yine yeniden sıralayıcıyla seçin ([RAG'de yeniden sıralama](./reranking)).
:::

::: danger Kenarlar yetki sınırlarını aşar
Graf, farklı belgelerden gelen bilgiyi birleştirir. Kısıtlı bir belgeden çıkarılmış tek bir kenar ("Kerem Aydın — işten çıkarma listesi"), iki herkese açık düğümü birbirine bağlayabilir. Kullanıcı o belgeyi göremese bile, gezinme bu kenardan geçerek ona ilişkiyi, hatta yolu bağlamda gösterir; sızıntı bir paragraftan değil bir ilişkiden olur. Çözüm: her düğüme ve kenara kaynak paragraflarını ve onların yetki bilgisini yazın; gezinmeden önce grafı, kullanıcının oturumundaki yetkilere göre görebildiği kaynaklardan gelen kenarlara indirin ve yalnızca bu alt graf üzerinde yürüyün ([RAG'de üst veri filtreleme](./metadata-filtering), [Çok kiracılı RAG](./multi-tenant-rag)). Bu işe yarar, çünkü kullanıcının göremediği bir belgeden gelen kenar, onun için hiç var olmamış olur. Topluluk özetleri gibi birden çok belgeden üretilmiş düğümler varsa, bunları ancak kapsadıkları bütün belgeleri görebilen kullanıcılara açın. Belgelere gizlenmiş talimatlarla grafa sahte ilişkiler sokulması da mümkündür; ilişki çıkaran prompt'ta belgeyi veri olarak ayırın ([İstem enjeksiyonu](../15-prompt-engineering/prompt-injection)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Graf tabanlı getirme | Graph-based retrieval | Belgeler ve varlıklar arasındaki bağlantıları bir grafta saklayıp getirmeyi graf üzerinde gezinerek yapmak. |
| Tohum düğüm | Seed node | Sorudaki varlıklara karşılık gelen, gezinmenin başladığı düğüm. |
| Komşuluk genişletme | Neighborhood expansion | Tohumdan en fazla k kenar uzaktaki düğümleri almak. |
| Kişiselleştirilmiş PageRank | Personalized PageRank (PPR) | Geri dönüşlerin yalnızca tohumlara yapıldığı rastgele yürüyüşle düğümleri sıralamak. |
| Genel düğüm | Hub node | Çok sayıda paragrafta geçen ve ilgisiz bölgeleri birbirine bağlayan düğüm. |
| Düğüm özgüllüğü | Node specificity | HippoRAG'de bir düğümün geçtiği paragraf sayısının tersi. |
| Varlık bağlama | Entity linking | Aynı varlığın farklı yazılışlarını tek düğümde birleştirmek, sorudaki adları graf düğümlerine bağlamak. |
| Üçlü | Triple | Özne, ilişki ve nesneden oluşan bilgi birimi. |

## Özet

::: tip Özet
- Vektör araması ve BM25 parçaları birbirinden bağımsız görür. Graf tabanlı getirme, parçalar ve varlıklar arasındaki bağlantıları indekslemede bir kez çıkarır ve getirmeyi graf üzerinde yapar.
- Peng ve arkadaşlarının 2024 taraması alanı üç aşamada inceler: graf tabanlı indeksleme, grafla yönlendirilen getirme (düğüm, üçlü, yol ya da alt graf) ve grafla zenginleştirilmiş üretim (grafı modelin okuyacağı biçime çevirmek).
- Getirme, sorudaki varlıklara karşılık gelen tohum düğümlerle başlar. Komşuluk genişletme basittir ama hızla büyür; yol bulma gerekçeyi verir ama hedef türünü ve eksiksiz bir graf ister; kişiselleştirilmiş PageRank bir sıralama verir.
- Genel düğümler yürüyüşü ilgisiz bölgelere taşır. Örnekte "yönetici" düğümü çıkarılınca tek bir getirme, köprü paragrafı da içeren bütün zinciri buldu.
- HippoRAG (NeurIPS 2024), LLM ile çıkarılmış bir graf üzerinde PPR kullanır ve makaleye göre IRCoT'a yakın ya da daha iyi sonucu 10 ile 30 kat daha ucuza alır. Maliyet sorgudan indekslemeye taşınır.
- Her düğüme ve kenara kaynağını yazın; bağlama kaynak paragrafları koyun ve grafı gezinmeden önce kullanıcının yetkisine göre süzün.
:::

## Kaynaklar

- [Peng ve arkadaşları (2024): Graph Retrieval-Augmented Generation: A Survey (arXiv)](https://arxiv.org/abs/2408.08921)
- [Aynı taramanın HTML sürümü (ar5iv)](https://ar5iv.labs.arxiv.org/html/2408.08921)
- [Gutiérrez, Shu, Gu, Yasunaga ve Su (2024): HippoRAG: Neurobiologically Inspired Long-Term Memory for Large Language Models (arXiv)](https://arxiv.org/abs/2405.14831)
- [HippoRAG makalesinin HTML sürümü (ar5iv)](https://ar5iv.labs.arxiv.org/html/2405.14831)
