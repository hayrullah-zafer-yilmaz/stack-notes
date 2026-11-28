---
title: Vektör getirme (Vector Retrieval)
description: Bir vektör sorgusunun sonuç listesine dönüşmesi, top-k ve aday sayısı, benzerlik eşiği ve uzaklık ile benzerliğin yönü, sayfalama, aynı belgeden gelen parçaları tekilleştirme, sonuçla üst veri döndürmek, MMR ile çeşitlilik (Carbonell ve Goldstein, 1998) ve standart kütüphaneyle MMR uygulaması, tuzaklar.
---

# Vektör getirme (Vector Retrieval)

Bir vektör indeksi size "sorguya en yakın N vektörün kimlikleri ve puanları" listesini verir. Kullanıcının görmek istediği ise ilgili, tekrarsız, düzgün sıralanmış ve kaynağı belli birkaç sonuçtur. Bu ikisi arasında birkaç adım vardır. Bu sayfada top-k seçimini, benzerlik eşiğini, sayfalamayı, aynı belgeden gelen parçaların tekilleştirilmesini, üst verinin döndürülmesini ve sonuçları çeşitlendiren MMR yöntemini göreceksiniz.

::: info Bu konuda
- Sorgudan sonuç listesine: adımlar
- Top-k ve aday sayısı
- Benzerlik eşiği
- Aynı belgeden gelen parçaları tekilleştirmek
- Sayfalama
- Sonuçla birlikte ne döndürülmeli?
- Çeşitlilik: MMR
- Tuzaklar
:::

## Sorgudan sonuç listesine

Getirme (**retrieval**), bir sorguya uygun kayıtları büyük bir koleksiyondan seçip getirmektir. Vektör getirmede sorgu önce, belgeleri vektöre çeviren aynı gömme modeliyle bir vektöre çevrilir. Sonra indeks bu vektöre en yakın adayları bulur. Kalan adımlar bu adayları bir sonuç listesine dönüştürür:

<VecRetrievalStepsDiagram />

Her uygulama bu adımların hepsini kullanmaz. Ama sıra önemlidir: filtreler ve eşikler adayları azaltır, tekilleştirme ve çeşitlilik ise kalanların arasından seçer. Bu yüzden indeksten istenen aday sayısı (N), kullanıcıya gösterilecek sonuç sayısından (k) büyük olmalıdır. Filtreleme adımı [Üst veri filtreleme](./metadata-filtering) konusunda ayrıca anlatılır. Getirmeden sonra adayları daha güçlü bir modelle yeniden sıralamak da mümkündür ([Yeniden sıralama](./reranking)). Getirilen parçaların bir LLM'e verilmesi ise [Bağlam ekleme](../17-retrieval-augmented-generation/context-injection) konusunda anlatılıyor.

## Top-k ve aday sayısı

Top-k, en yüksek puanlı k sonucu seçmektir. k küçük olursa ilgili bir sonuç listeye giremeyebilir. k büyük olursa liste ilgisiz sonuçlarla dolar, yanıt büyür ve sonraki adımlar yavaşlar. Kullanıcıya bir arama sayfası gösteriyorsanız k genellikle 10 civarındadır. Sonuçları bir LLM'e veriyorsanız, k'yı modelin bağlam penceresi ve maliyet belirler.

Aday sayısı N ise indeksin ne kadar geniş arayacağını etkiler. Birçok ANN indeksinde, istenen sonuç sayısı arttıkça arama da daha geniş yapılır. Sonradan elenecek adaylar için pay bırakmak, tekilleştirme ve filtreleme sonrasında elinizde yeterli sonuç kalmasını sağlar.

Python'da en büyük k elemanı bulmak için listeyi baştan sona sıralamak gerekmez. `heapq.nlargest(k, liste, key=...)`, Python belgelerine göre `sorted(liste, key=..., reverse=True)[:k]` ile aynı sonucu verir ve k küçükken daha verimlidir.

## Benzerlik eşiği

k en yakın komşu araması her zaman k sonuç döndürür. Koleksiyonda sorguyla ilgili hiçbir şey olmasa bile, "en az ilgisiz" k kayıt yine gelir. Bunu önlemenin yolu bir benzerlik eşiğidir (**score threshold**): puanı eşiğin altında kalan sonuçlar atılır. Eşik sayesinde "bu sorunun cevabı belgelerimizde yok" diyebilirsiniz.

Eşiği seçmek zordur, çünkü puanların ölçeği modelden modele değişir. Bir modelde 0,8 "çok benzer" anlamına gelirken, başka bir modelde ilgisiz metinler bile 0,7'nin üstünde puan alabilir. Eşiği kendi verinizden etiketlediğiniz soru-cevap çiftleriyle seçin. Benzerlik puanlarının yorumu ve eşik seçimi [Anlamsal benzerlik](./semantic-similarity) konusunda ayrıntılı anlatılır.

::: warning Uzaklıkta küçük olan iyidir, benzerlikte büyük olan
Bazı sistemler puan olarak benzerlik (kosinüs benzerliği, nokta çarpımı), bazıları uzaklık (Öklid uzaklığı, kosinüs uzaklığı) döndürür. Benzerlikte büyük sayı iyidir, uzaklıkta küçük sayı. "Puanı 0,3'ün altındakileri at" kuralı benzerlikte ilgisizleri, uzaklıkta ise en iyi sonuçları atar. Kullandığınız aracın hangi değeri döndürdüğünü belgelerinden kontrol edin ve eşik koşulunun yönünü buna göre yazın. Ölçüler arasındaki ilişki [Vektör benzerliği](./vector-similarity) konusundadır.
:::

## Aynı belgeden gelen parçaları tekilleştirmek

Uzun belgeler genellikle parçalara (**chunk**) bölünerek vektöre çevrilir. Bu yüzden bir sorguya en yakın beş parçanın dördü aynı belgeden gelebilir. Kullanıcıya bir belge listesi gösteriyorsanız, aynı belgeyi dört kez göstermek yerine her belgenin en iyi parçasını göstermek istersiniz.

Aşağıdaki kod, bir vektör aramasından gelmiş gibi elle yazılmış bir aday listesi üzerinde dört işlemi gösteriyor: top-k, belge başına sınır, eşik ve sayfalama.

```python
import heapq

adaylar = [
    {"parca": "garanti#1", "belge": "garanti.pdf", "puan": 0.86},
    {"parca": "garanti#2", "belge": "garanti.pdf", "puan": 0.84},
    {"parca": "garanti#3", "belge": "garanti.pdf", "puan": 0.83},
    {"parca": "iade#4", "belge": "iade.md", "puan": 0.79},
    {"parca": "sss#2", "belge": "sss.md", "puan": 0.71},
    {"parca": "kargo#1", "belge": "kargo.md", "puan": 0.52},
    {"parca": "kampanya#7", "belge": "kampanya.md", "puan": 0.31},
]


def ilk_k(adaylar, k):
    return heapq.nlargest(k, adaylar, key=lambda a: a["puan"])


def esik_uygula(adaylar, en_dusuk_puan):
    return [a for a in adaylar if a["puan"] >= en_dusuk_puan]


def belge_basina_sinirla(adaylar, en_fazla=1):
    sayac = {}
    secilen = []
    for aday in sorted(adaylar, key=lambda a: a["puan"], reverse=True):
        if sayac.get(aday["belge"], 0) < en_fazla:
            secilen.append(aday)
            sayac[aday["belge"]] = sayac.get(aday["belge"], 0) + 1
    return secilen


def sayfa(adaylar, sayfa_no, sayfa_boyu):
    bas = (sayfa_no - 1) * sayfa_boyu
    return adaylar[bas:bas + sayfa_boyu]


def goster(baslik, liste):
    print(baslik.ljust(14), [f"{a['parca']}:{a['puan']}" for a in liste])


goster("ilk 4", ilk_k(adaylar, 4))
tekil = belge_basina_sinirla(adaylar)
goster("belge başına 1", ilk_k(tekil, 4))
goster("eşik 0.6", esik_uygula(tekil, 0.6))
goster("sayfa 1", sayfa(tekil, 1, 2))
goster("sayfa 2", sayfa(tekil, 2, 2))

alakasiz = [{"parca": "kampanya#2", "belge": "kampanya.md", "puan": 0.41},
            {"parca": "kargo#5", "belge": "kargo.md", "puan": 0.38}]
goster("alakasız soru", esik_uygula(ilk_k(alakasiz, 4), 0.6))
```

```text
ilk 4          ['garanti#1:0.86', 'garanti#2:0.84', 'garanti#3:0.83', 'iade#4:0.79']
belge başına 1 ['garanti#1:0.86', 'iade#4:0.79', 'sss#2:0.71', 'kargo#1:0.52']
eşik 0.6       ['garanti#1:0.86', 'iade#4:0.79', 'sss#2:0.71']
sayfa 1        ['garanti#1:0.86', 'iade#4:0.79']
sayfa 2        ['sss#2:0.71', 'kargo#1:0.52']
alakasız soru  []
```

Çıktıyı satır satır okuyalım:

- **İlk 4** sonucun üçü `garanti.pdf` belgesinden geldi. Kullanıcı aslında yalnızca iki farklı belge görüyor.
- `belge_basina_sinirla` adayları puana göre sıralar ve her belgeden en fazla `en_fazla` parçayı alır. Belge başına bir parça sınırıyla dört farklı belge listeye girdi. Bu sınırı 2 ya da 3 yapmak, bir belgenin birkaç farklı bölümünü göstermek istediğinizde işe yarar.
- **Eşik 0.6**, 0,52 puanlı kargo parçasını attı. Liste üç sonuçla kısaldı; bu bir hata değil, eşiğin amacıdır.
- **Sayfalama** tekilleştirilmiş listeyi ikişerli sayfalara böldü.
- **Alakasız soru** için gelen iki adayın puanı da 0,6'nın altındaydı. Eşik, kullanıcıya iki ilgisiz sonuç göstermek yerine boş bir liste döndürdü. Uygulamanız bu durumda "sonuç bulunamadı" diyebilir.

Tekilleştirmeyi indeksten sonra yaptığımız için, belge başına sınır uygulandığında elde kalan sonuç sayısı azalır. Bu yüzden indeksten k'dan fazla aday istemek gerekir. Bazı vektör veritabanları sonuçları bir alana göre gruplama özelliğini doğrudan sunar; Qdrant belgeleri örneğin sorgu API'sinde gruplamanın v1.11.0'dan beri kullanılabildiğini belirtir.

::: tip Akılda tutun
Parçalarla çalışıyorsanız, sonuç listesindeki birim belge mi parça mı, önce buna karar verin. Belge listesi gösterecekseniz belge başına bir sınır koyun ve indeksten bu sınırın eleyeceği kadar fazla aday isteyin.
:::

## Sayfalama

Sayfalama (**pagination**), sonuçları sayfa sayfa göstermektir. En basit yöntem, yukarıdaki gibi ofset ve sayfa boyuyla dilim almaktır: 3. sayfa için 20 sonucu atlayıp sonraki 10'u almak.

ANN indekslerinde bu yöntemin iki sorunu vardır. Birincisi, 10. sayfayı göstermek için indeksin önce ilk 100 sonucu bulması gerekir; derin sayfalar giderek pahalılaşır. İkincisi, ANN araması yaklaşıktır ve veri değiştikçe sıralama da değişebilir. Kullanıcı 1. sayfadan 2. sayfaya geçerken araya yeni belgeler eklenirse, bir sonuç iki sayfada birden görünebilir ya da hiç görünmeyebilir.

Uygulamada genellikle bir üst sınır konur: en fazla birkaç yüz sonuç sayfalanır. Kullanıcıların çok az bir kısmı ilk birkaç sayfanın ötesine gider. Tutarlı sayfalama gerekiyorsa, ilk istekte yeterince geniş bir sonuç listesi alıp sunucuda kısa süre saklamak ve sonraki sayfaları bu listeden vermek bir çözümdür.

## Sonuçla birlikte ne döndürülmeli?

Bir sonuç yalnızca bir kimlik ve puandan oluşursa, uygulamanın onu göstermek için ikinci bir sorgu yapması gerekir. Bu yüzden vektör veritabanları sonuçla birlikte üst veriyi (**payload**) de döndürebilir. Neyi döndüreceğinizi bilerek seçin:

- **Kimlik ve puan** her zaman gerekir. Puan, eşik uygulamak ve sonuçları birleştirmek için kullanılır.
- **Kaynak bilgisi** (belge adı, sayfa, başlık, bağlantı), kullanıcının sonucu doğrulayabilmesi için gerekir. Bir LLM'e verilen parçalarda da kaynağı göstermek, cevabın nereden geldiğini izlemeyi sağlar.
- **Parça metni** gösterilecekse ya da bir modele verilecekse gerekir.
- **Vektörün kendisi** çoğu zaman gerekmez. 1536 boyutlu bir float32 vektör 6 KiB'tır; her sonuçla birlikte döndürmek yanıtı gereksiz yere büyütür. Yalnızca, aşağıdaki MMR gibi vektörlere ihtiyaç duyan bir sonraki adım varsa isteyin.

## Çeşitlilik: MMR

Tekilleştirme aynı belgeden gelen parçaları azaltır. Ama farklı belgeler de aynı şeyi söyleyebilir: bir ürünün pil ömrünü anlatan üç farklı sayfa, birbirinin neredeyse kopyası olabilir. Kullanıcı "pil ve şarj" diye sorduğunda, aynı bilgiyi üç kez görmek yerine pil, şarj ve garanti hakkında birer sonuç görmek isteyebilir.

Bu sorun için yaygın bir çözüm, Jaime Carbonell ve Jade Goldstein'ın 1998'de SIGIR konferansında sunduğu en büyük marjinal alaka (**Maximal Marginal Relevance**, MMR) yöntemidir. Yazarların ifadesiyle MMR, sorguyla alakayı korurken tekrarı azaltmayı amaçlar. Yöntem sonuçları birer birer seçer. Her adımda, henüz seçilmemiş adaylar arasından şu puanı en yüksek olanı alır:

```text
MMR puanı = λ × benzerlik(aday, sorgu) − (1 − λ) × en büyük benzerlik(aday, seçilmiş olanlar)
```

İlk terim adayın sorguyla ne kadar ilgili olduğunu, ikinci terim zaten seçilmiş sonuçlardan herhangi birine ne kadar benzediğini ölçer. λ (lambda) 0 ile 1 arasında bir sayıdır. λ = 1 olduğunda ikinci terim sıfırlanır ve MMR sıradan benzerlik sıralamasına döner. λ = 0 olduğunda yalnızca çeşitlilik önemlidir. Aradaki değerler ikisini dengeler.

Aşağıdaki kod MMR'yi standart kütüphaneyle uyguluyor. Beş adayın üç boyutu elle seçildi: pil, şarj ve garanti. `pil-a`, `pil-b` ve `pil-c` birbirinin neredeyse aynısı olan üç pil metnini temsil ediyor.

```python
import math


def kosinus(a, b):
    nokta = sum(x * y for x, y in zip(a, b))
    return nokta / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


def mmr(sorgu, adaylar, k, lam):
    secilenler = []
    kalanlar = dict(adaylar)
    while kalanlar and len(secilenler) < k:
        def mmr_puani(kimlik):
            alaka = kosinus(sorgu, kalanlar[kimlik])
            tekrar = max((kosinus(kalanlar[kimlik], adaylar[s]) for s in secilenler), default=0.0)
            return lam * alaka - (1 - lam) * tekrar
        en_iyi = max(kalanlar, key=mmr_puani)
        secilenler.append(en_iyi)
        del kalanlar[en_iyi]
    return secilenler


adaylar = {
    "pil-a": [0.95, 0.50, 0.10],
    "pil-b": [0.94, 0.52, 0.12],
    "pil-c": [0.93, 0.48, 0.15],
    "sarj": [0.30, 0.95, 0.10],
    "garanti": [0.50, 0.10, 0.90],
}
sorgu = [1.0, 0.6, 0.3]

for kimlik, vektor in adaylar.items():
    print(f"{kimlik:8} sorguya benzerlik {kosinus(sorgu, vektor):.3f}")
for lam in [1.0, 0.7, 0.6, 0.5]:
    print(f"lam={lam}:", mmr(sorgu, adaylar, k=3, lam=lam))
```

```text
pil-a    sorguya benzerlik 0.986
pil-b    sorguya benzerlik 0.990
pil-c    sorguya benzerlik 0.992
sarj     sorguya benzerlik 0.746
garanti  sorguya benzerlik 0.666
lam=1.0: ['pil-c', 'pil-b', 'pil-a']
lam=0.7: ['pil-c', 'pil-b', 'pil-a']
lam=0.6: ['pil-c', 'pil-b', 'pil-a']
lam=0.5: ['pil-c', 'garanti', 'sarj']
```

`mmr` fonksiyonu `kalanlar` sözlüğünden her turda bir aday seçip `secilenler` listesine taşır. `mmr_puani` formülün kendisidir. İlk turda hiç seçilmiş sonuç olmadığı için `max(..., default=0.0)` sıfır döndürür ve ilk seçim her zaman sorguya en benzer aday olur: `pil-c`.

İkinci turu λ = 0,5 için elle hesaplayalım. `pil-b` ile `pil-c` arasındaki kosinüs benzerliği yaklaşık 0,999'dur. `sarj` ile `pil-c` arasında 0,708, `garanti` ile `pil-c` arasında 0,593'tür. Buna göre:

```text
pil-b   : 0,5 × 0,990 − 0,5 × 0,999 = −0,005
sarj    : 0,5 × 0,746 − 0,5 × 0,708 =  0,019
garanti : 0,5 × 0,666 − 0,5 × 0,593 =  0,037
```

`pil-b` sorguya çok benzediği halde, zaten seçilmiş `pil-c`'ye neredeyse tıpatıp benzediği için puanı eksiye düştü. `garanti` sorguya en az benzeyen aday olmasına rağmen, seçilmişlerden en farklı olduğu için kazandı. Üçüncü turda da `sarj` geldi.

λ = 0,7'de aynı hesap `pil-b` için 0,7 × 0,990 − 0,3 × 0,999 ≈ 0,393, `sarj` için 0,7 × 0,746 − 0,3 × 0,708 ≈ 0,310 verir. Alaka teriminin ağırlığı arttığı için kopya yine kazanır. Bu örnekte sonucun değiştiği nokta 0,6 ile 0,5 arasındadır. Bu sıçrama, λ'nın ne kadar hassas bir ayar olduğunu gösterir: değeri tahminle değil, kendi sorgularınızda sonuçlara bakarak seçin.

<VecRetrievalMmrDiagram />

MMR her turda kalan adayların her birini seçilmiş olanların her biriyle karşılaştırır. N aday ve k sonuç için bu yaklaşık N × k benzerlik hesabı demektir. Bu yüzden MMR bütün koleksiyona değil, indeksin döndürdüğü birkaç on ya da birkaç yüz adaya uygulanır. Bunun için de adayların vektörlerine ihtiyaç vardır; MMR kullanıyorsanız indeksten vektörleri de isteyin.

::: warning Farklı araçlarda parametrenin yönü farklı olabilir
Makaledeki λ büyüdükçe alaka ağırlaşır. Araçlar bu parametreyi farklı adlarla ve bazen ters yönde sunar. Örneğin Qdrant'ın Eylül 2025 tarihli MMR yazısındaki örnekte `diversity` parametresi için 0,0'ın alaka, 1,0'ın çeşitlilik anlamına geldiği yazılıdır; yani makaledeki λ'nın tersidir. Bir aracın MMR ayarını değiştirmeden önce, belgelerinde hangi uçta neyin olduğuna bakın.
:::

::: tip Akılda tutun
MMR, her yeni sonucu "sorguya ne kadar yakın" ve "seçilmişlerden ne kadar farklı" sorularının dengesiyle seçer. İndeksin döndürdüğü adaylar üzerinde çalışır ve λ ayarına çok duyarlıdır.
:::

## Tuzaklar

::: warning Sorgu ile belgeyi farklı biçimde vektöre çevirmek
Bazı gömme modelleri sorgulara ve belgelere farklı önekler ya da farklı modlar ister. Belgeleri bir biçimde, sorguları başka biçimde vektöre çevirirseniz puanlar düşer ve sıralama bozulur, ama hiçbir hata görmezsiniz. Model kartında sorgu ve belge için önerilen kullanımı izleyin ve ikisinde de aynı modeli kullandığınızı doğrulayın ([Gömme modelleri](./embedding-models)).
:::

::: warning Filtre ve tekilleştirme sonrasında az sonuç kalması
İndeksten tam olarak k aday isteyip sonra filtre, eşik ve tekilleştirme uygularsanız, kullanıcıya k'dan çok daha az sonuç gösterebilirsiniz. Aday sayısını sonraki adımların eleyeceği kadar büyük tutun ve kaç adayın hangi adımda elendiğini kaydedin. Filtreli aramadaki özel durum [Üst veri filtreleme](./metadata-filtering) konusunda sayılarla gösterilir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Getirme | Retrieval | Bir sorguya uygun kayıtları büyük bir koleksiyondan seçip getirmek. |
| İlk k | Top-k | En yüksek puanlı k sonucu seçmek. |
| Aday | Candidate | İndeksin döndürdüğü, sonraki adımlarda elenebilecek sonuç. |
| Benzerlik eşiği | Score threshold | Altında kalan sonuçların atıldığı puan sınırı. |
| Parça | Chunk | Uzun bir belgenin ayrı ayrı vektöre çevrilen bölümü. |
| Tekilleştirme | Deduplication | Aynı belgeden ya da aynı içerikten gelen sonuçları azaltmak. |
| Sayfalama | Pagination | Sonuçları sayfa sayfa göstermek. |
| Üst veri | Payload, metadata | Sonuçla birlikte döndürülen kaynak bilgisi ve alanlar. |
| En büyük marjinal alaka | Maximal Marginal Relevance (MMR) | Alakayı ve çeşitliliği dengeleyerek sonuçları birer birer seçen yöntem. |

## Özet

::: tip Özet
- Vektör getirme, indeksin döndürdüğü N adayı filtre, eşik, tekilleştirme ve çeşitlilik adımlarından geçirip k sonuçluk bir listeye çevirir; N, k'dan büyük seçilmelidir.
- k en yakın komşu araması her zaman k sonuç döndürür. Benzerlik eşiği "cevap yok" diyebilmeyi sağlar; eşiği kendi verinizle seçin ve benzerlik ile uzaklığın yönünü karıştırmayın.
- Parçalarla çalışırken belge başına bir sınır koymak, aynı belgenin listeyi doldurmasını önler.
- ANN ile derin sayfalama pahalıdır ve veri değiştikçe sayfalar kayabilir; bir üst sınır koyun.
- Sonuçla birlikte kimlik, puan, kaynak bilgisi ve gerekiyorsa metni döndürün; vektörü yalnızca gerektiğinde isteyin.
- MMR (Carbonell ve Goldstein, 1998), alakayı ve seçilmişlerden farklılığı λ ile dengeler. λ = 1 sıradan benzerlik sıralamasıdır; ayar hassastır ve araçlarda yönü ters olabilir.
:::

## Kaynaklar

- [Carbonell ve Goldstein (1998): The Use of MMR, Diversity-Based Reranking for Reordering Documents and Producing Summaries (SIGIR'98 özeti)](https://people.eng.unimelb.edu.au/ammoffat/sigir98/abstracts/carbonell.html)
- [Gao, Deng ve Zhang (2024): Vector Retrieval with Similarity and Diversity: How Hard Is It? (arXiv)](https://arxiv.org/abs/2407.04573)
- [Qdrant blogu (2025): MMR diversity-aware reranking](https://qdrant.tech/blog/mmr-diversity-aware-reranking/)
- [Qdrant belgeleri: Hybrid and multi-stage queries](https://qdrant.tech/documentation/concepts/hybrid-queries/)
- [Python belgeleri: heapq](https://docs.python.org/3/library/heapq.html)
