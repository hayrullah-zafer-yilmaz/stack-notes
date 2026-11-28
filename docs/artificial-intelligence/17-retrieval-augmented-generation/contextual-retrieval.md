---
title: Bağlamsal getirme (Contextual Retrieval)
description: Parçalar belgeden koparılınca neden bulunamaz, Anthropic'in Eylül 2024'te anlattığı bağlamsal getirme yöntemi (bağlamlı gömme vektörleri, bağlamlı BM25, sıra birleştirme ve yeniden sıralama), yazıda ölçülen sonuçlar ve nasıl okunmaları gerektiği, standart kütüphaneyle bir deney, bağlama kaç parça girdiği, maliyet, ne zaman gerekmediği, kendi verinizde ölçmek, tuzaklar ve güvenlik.
---

# Bağlamsal getirme (Contextual Retrieval)

Bir belgeyi parçalara böldüğünüzde her parça, belgenin başında yazan şirket adını, yılı ve konuyu geride bırakır. "Gelir önceki çeyreğe göre %3 arttı" diyen bir parça, hangi şirketin hangi çeyreğinden söz ettiğini söylemez; bu yüzden ne vektör araması ne de anahtar sözcük araması onu doğru soruya getirebilir. Bağlamsal getirme, her parçanın başına onu belgeye yerleştiren kısa bir bağlam ekler ve bu bağlamlı parçayı hem gömme indeksine hem BM25 indeksine yazar. Bu sayfada yöntemin getirme tarafını, ölçülen kazancı ve kendi hattınızda nasıl deneneceğini göreceksiniz.

::: info Bu konuda
- Parça neden bulunamaz?
- Yöntem: bağlamlı gömme ve bağlamlı BM25
- Hattın tamamı: birleştirme ve yeniden sıralama
- Yazıda ölçülen sonuçlar
- Standart kütüphaneyle bir deney
- Bağlama kaç parça girer?
- Maliyet ve ne zaman gerekmez?
- Kendi verinizde ölçmek
- Tuzaklar ve güvenlik
:::

## Parça neden bulunamaz?

Parçalama, belgeyi gömme modelinin ve bağlam penceresinin kaldırabileceği küçük metinlere böler ([Belge parçalama](./document-chunking)). Bunun bir yan etkisi vardır: belgenin bütününe ait bilgi, yalnızca belgenin bir yerinde yazar. Şirket adı kapakta, yıl başlıkta, konu bölüm adındadır. Ortadan alınan bir parça bunları taşımaz.

Anthropic'in yazısındaki örnek bunu iyi gösterir. Bir şirketin SEC raporlarından oluşan bir koleksiyonda kullanıcı, "ACME Corp'un 2023 ikinci çeyreğindeki gelir artışı ne kadardı?" diye sorar. İlgili parça şudur: "The company's revenue grew by 3% over the previous quarter." (Şirketin geliri önceki çeyreğe göre %3 arttı.) Parçada ne "ACME" ne de "2023" geçer.

- **BM25** gibi bir anahtar sözcük araması, sorudaki "ACME" ve "2023" sözcüklerini parçada bulamaz. Parça yalnızca "gelir" ve "çeyrek" gibi genel sözcüklerle eşleşir ve aynı cümleyi taşıyan başka şirketlerin, başka çeyreklerin parçalarıyla aynı puanı alır.
- **Gömme vektörü** de parçanın anlamını kodlar, kim hakkında olduğunu değil. Parçanın vektörü "bir şirketin çeyreklik gelir artışı" anlamına yakındır; hangi şirket olduğunu bilmez.

Bu bir sıralama hatası değil, bilgi eksikliğidir: parçada olmayan bilgiyi hiçbir getirici bulamaz. Yeniden sıralayıcı da yardım edemez, çünkü o da yalnızca parçanın metnini okur.

## Yöntem: bağlamlı gömme ve bağlamlı BM25

Anthropic, 19 Eylül 2024'te yayımladığı "Introducing Contextual Retrieval" yazısında bu soruna bir çözüm önerdi ve adını bağlamsal getirme (**Contextual Retrieval**) koydu. Fikir basittir: indekslemeden önce her parçanın başına, parçayı belgenin içine yerleştiren kısa bir açıklama eklenir. Yazıdaki örnekte ACME parçası şu bağlamla başlar: parçanın ACME'nin 2023 ikinci çeyreğine ait SEC raporundan geldiği ve önceki çeyreğin gelirinin 314 milyon dolar olduğu.

Bağlamı bir LLM yazar. Model belgenin tamamını ve parçayı okur, parçayı yerine oturtan 50 ile 100 token arasında bir metin üretir. Yazarlar bunun için Claude 3 Haiku'yu kullandı. Bağlamın nasıl üretildiği, prompt'u, nerede saklandığı ve önbellekle maliyeti [Bağlamsal parçalama](./contextual-chunking) sayfasında anlatılıyor. Bu sayfa, bağlamlı parçaların getirmede nasıl kullanıldığına odaklanıyor.

Yöntemin iki yarısı vardır:

1. **Bağlamlı gömme vektörleri (Contextual Embeddings).** Vektör, parçanın yalın metninden değil, bağlam ile parçanın birleşiminden hesaplanır. Vektör artık "ACME'nin 2023 ikinci çeyrek gelir artışı" anlamını taşır.
2. **Bağlamlı BM25 (Contextual BM25).** BM25 indeksine de aynı birleşik metin yazılır. Böylece "ACME" ve "2023" sözcükleri parçanın terim listesine girer ve sorgudaki bu sözcüklerle eşleşir.

İkinci yarı önemlidir, çünkü yazıya göre gömme modelleri kesin eşleşmeleri kaçırabilir. Yazıdaki örnekte kullanıcı bir teknik destek veritabanında "Error code TS-999" diye arar; gömme modeli genel olarak hata kodlarından söz eden içeriği bulabilir ama tam "TS-999" eşleşmesini kaçırabilir. BM25 bu karakter dizisini doğrudan arar ([RAG'de seyrek getirme](./sparse-retrieval), [BM25](../16-embeddings-and-vector-databases/bm25)). Bağlam, BM25'in eşleşebileceği adları ve sayıları parçaya taşıdığı için iki aramayı da güçlendirir.

## Hattın tamamı: birleştirme ve yeniden sıralama

Yazı, bağlamlı parçaları aşağıdaki hatta kullanır:

1. Belgeler parçalara bölünür; her parçaya bir LLM bağlam yazar.
2. Bağlam ve parça birlikte hem gömme indeksine hem BM25 indeksine yazılır.
3. Sorgu geldiğinde BM25, kesin eşleşmeye göre en iyi parçaları bulur.
4. Gömme araması, anlamsal benzerliğe göre en iyi parçaları bulur.
5. İki liste sıra birleştirme (**rank fusion**) teknikleriyle birleştirilir ve tekilleştirilir ([Hibrit getirme](./hybrid-retrieval), [RAG'de karşılıklı sıra birleştirme](./reciprocal-rank-fusion)).
6. Yeniden sıralamalı yapılandırmada birleşik listenin ilk 150 parçası, sorguyla birlikte bir yeniden sıralayıcıya verilir; yeniden sıralayıcı her parçaya puan verir ve ilk 20 parça seçilir. Yazarlar testlerinde Cohere'in yeniden sıralayıcısını kullandı ([RAG'de yeniden sıralama](./reranking)).
7. Seçilen parçalar, cevabı üretecek modelin bağlamına konur.

<RagContextualRetrievalFlowDiagram />

Bu hattın sorgu tarafı, sıradan bir hibrit getirme ve yeniden sıralama hattından farklı değildir. Bütün fark indeksleme tarafındadır: aranan metin, bağlamla zenginleştirilmiş parçadır. Bu yüzden bağlamsal getirmeyi mevcut bir hibrit hatta eklemek için sorgu kodunu değiştirmeniz gerekmez; indeksi bağlamlı parçalarla yeniden kurmanız gerekir ([Yeniden indeksleme](./re-indexing)).

## Yazıda ölçülen sonuçlar

Yazarlar yöntemi dört alanda denedi: kod tabanları, kurgu, ArXiv makaleleri ve bilim makaleleri. Ölçüt olarak 1 − Recall@20'yi kullandılar: ilgili belgelerin, getirilen ilk 20 parça içinde **bulunamayan** kısmı. Yazı bu orana "getirme başarısızlık oranı" diyor; düşük olan iyidir. Aşağıdaki sayılar dört alanın ortalamasıdır. Yazı üç sonucu da aynı başlangıç oranıyla (%5,7) karşılaştırır. Metin bu başlangıcı ayrıca adlandırmaz; bağlamlı gömmenin tek başına bu oranla karşılaştırılmasından, başlangıcın bağlam eklenmemiş bir arama olduğu anlaşılır.

| Yapılandırma | Başarısızlık oranı | Başlangıca göre azalma |
| --- | --- | --- |
| Başlangıç (bağlam yok) | %5,7 | |
| Bağlamlı gömme | %3,7 | %35 |
| Bağlamlı gömme + bağlamlı BM25 | %2,9 | %49 |
| Bağlamlı gömme + bağlamlı BM25 + yeniden sıralama | %1,9 | %67 |

<RagContextualRetrievalResultsDiagram />

Yazı ayrıca şunları bildirir: bağlamsal getirme denedikleri bütün gömme modellerinde sonucu iyileştirdi ama bazı modeller daha çok yararlandı; denedikleri modeller arasında Gemini ve Voyage gömme vektörleri özellikle etkili oldu. Yazının ekinde sonuçlar veri kümesine, gömme sağlayıcısına ve ilk 5, 10 ve 20 parçaya göre ayrıntılı veriliyor.

Bu sayıları okurken dört şeye dikkat edin:

- **Azalmalar görelidir.** %5,7'den %1,9'a inmek "%67 azalma" demektir; ama mutlak fark 3,8 puandır. Başlangıçtaki başarısızlık oranınız zaten düşükse, kazancın mutlak büyüklüğü de küçük olur.
- **Ölçülen şey getirmedir, cevap değildir.** Doğru parçanın ilk 20'de olması, modelin doğru cevabı vereceği anlamına gelmez. Cevap kalitesini ayrıca ölçmeniz gerekir ([RAG değerlendirmesi](./rag-evaluation)).
- **Sayılar bir yapılandırmaya aittir.** Bağlamlar 2024'te Claude 3 Haiku ile üretildi, yeniden sıralayıcı Cohere'inkiydi, veri kümeleri yazarların seçtiği dört alandandı. Sizin belgeleriniz, modelleriniz ve sorularınızla sonuç farklı olur.
- **Ana metin her katkıyı ayırmaz.** Tablodaki ikinci ve üçüncü satır arasındaki fark, bağlamlı BM25'in katkısını gösterir. Ama ana metindeki üç sayı, bağlamsız gömme ile bağlamsız BM25'in birleşimini ayrı bir satır olarak vermez; ayrıntılı kırılımlar yazının ekindeki grafiklerdedir. Kendi ölçümünüzde bu satırı mutlaka ekleyin; yoksa hibrit getirmenin kendi kazancını bağlama yazmış olursunuz.

## Standart kütüphaneyle bir deney

Aşağıdaki program, bağlamın getirmeye etkisini küçük bir koleksiyonda gösteriyor. İki şirketin izin yönetmelikleri aynı kalıpla yazılmış; bazı parçalar neredeyse sözcüğü sözcüğüne aynı, yalnızca gün sayıları farklı. Parçaların bağlamları bir LLM'den gelmiyor, elle yazıldı. "Gömme" de gerçek bir model değil: sözcük köklerinin sayımından hesaplanan bir kosinüs benzerliği (sahte gömme). BM25 ise [BM25](../16-embeddings-and-vector-databases/bm25) sayfasındaki formülle hesaplanıyor. İki listeyi birleştirmek için karşılıklı sıra birleştirme (RRF, k = 60) kullanılıyor.

Koleksiyon yalnızca altı parça olduğu için ölçüt olarak ilk 20'yi değil, daha sert bir koşulu kullanıyoruz: doğru parça **tek başına birinci** değilse getirme başarısız sayılıyor. Puanı başka bir parçayla eşit çıkan doğru parça da başarısızdır, çünkü sistem ikisini ayırt edememiştir.

```python
import math
import re
from collections import Counter


def terimler(metin):
    metin = metin.replace("I", "ı").replace("İ", "i").lower()
    return [s[:5] for s in re.findall(r"\w+", metin)]


# Parçalar: (kimlik, bağlam, parça metni). Bağlamlar bir LLM'den gelmiyor, ELLE YAZILDI.
parcalar = [
    ("a1", "Atlas Lojistik 2026 yıllık izin yönetmeliği, giriş.", "Bu yönetmelik bütün çalışanlar için 2026'da yürürlüğe girdi."),
    ("a2", "Atlas Lojistik izin yönetmeliği, kıdem ek günleri.", "Kıdemi beş yılı aşanlara ek olarak iki gün verilir."),
    ("a3", "Atlas Lojistik izin yönetmeliği, talep süresi.", "Talepler en az iki hafta önce yöneticiye iletilir."),
    ("b1", "Beta Yazılım 2026 yıllık izin yönetmeliği, giriş.", "Bu yönetmelik bütün çalışanlar için 2026'da yürürlüğe girdi."),
    ("b2", "Beta Yazılım izin yönetmeliği, kıdem ek günleri.", "Kıdemi beş yılı aşanlara ek olarak dört gün verilir."),
    ("b3", "Beta Yazılım izin yönetmeliği, talep süresi.", "Talepler en az bir hafta önce yöneticiye iletilir."),
]
sorular = [
    ("Beta Yazılım'da beş yılı aşan kıdem için kaç ek gün izin var?", "b2"),
    ("Atlas Lojistik'te kıdemi beş yılı aşanlara kaç gün ek izin verilir?", "a2"),
    ("Beta Yazılım'da izin talebi kaç hafta önce iletilmeli?", "b3"),
    ("Atlas Lojistik izin talebi ne kadar önce yapılır?", "a3"),
]


def kosinus_puanlari(soru, metinler):
    # SAHTE gömme: gerçek bir model yerine sözcük kökü sayımlarından kosinüs benzerliği.
    q = Counter(terimler(soru))
    puanlar = {}
    for kimlik, metin in metinler.items():
        d = Counter(terimler(metin))
        ust = sum(q[t] * d[t] for t in q)
        puanlar[kimlik] = ust / math.sqrt(sum(v * v for v in q.values()) * sum(v * v for v in d.values()))
    return puanlar


def bm25_puanlari(soru, metinler, k1=1.2, b=0.75):
    belgeler = {k: Counter(terimler(m)) for k, m in metinler.items()}
    ort = sum(sum(d.values()) for d in belgeler.values()) / len(belgeler)
    df = Counter(t for d in belgeler.values() for t in d)
    puanlar = {}
    for kimlik, d in belgeler.items():
        uzunluk = sum(d.values())
        puan = 0.0
        for t in set(terimler(soru)):
            if d[t]:
                idf = math.log(1 + (len(belgeler) - df[t] + 0.5) / (df[t] + 0.5))
                puan += idf * d[t] * (k1 + 1) / (d[t] + k1 * (1 - b + b * uzunluk / ort))
        puanlar[kimlik] = puan
    return puanlar


def rrf(*puan_tablolari, k=60):
    toplam = Counter()
    for puanlar in puan_tablolari:
        for kimlik, puan in puanlar.items():
            sira = 1 + sum(p > puan for p in puanlar.values())  # eşit puanlar aynı sırayı alır
            toplam[kimlik] += 1 / (k + sira)
    return dict(toplam)


def basarisiz_mi(puanlar, dogru):
    # Doğru parça tek başına birinci değilse başarısız sayılır; eşitlik de başarısızlıktır.
    return any(p >= puanlar[dogru] for k, p in puanlar.items() if k != dogru)


for baslik, metinler in [
    ("bağlamsız", {k: parca for k, _, parca in parcalar}),
    ("bağlamlı ", {k: baglam + " " + parca for k, baglam, parca in parcalar}),
]:
    sayac = Counter()
    for soru, dogru in sorular:
        gomme = kosinus_puanlari(soru, metinler)
        bm25 = bm25_puanlari(soru, metinler)
        sayac["gömme"] += basarisiz_mi(gomme, dogru)
        sayac["BM25"] += basarisiz_mi(bm25, dogru)
        sayac["gömme+BM25"] += basarisiz_mi(rrf(gomme, bm25), dogru)
    print(baslik, " ".join(f"{ad}: {sayac[ad]}/{len(sorular)} başarısız" for ad in ["gömme", "BM25", "gömme+BM25"]))

soru = sorular[0][0]
for baslik, metinler in [
    ("bağlamsız", {k: parca for k, _, parca in parcalar}),
    ("bağlamlı ", {k: baglam + " " + parca for k, baglam, parca in parcalar}),
]:
    bm25 = bm25_puanlari(soru, metinler)
    ilk3 = sorted(bm25.items(), key=lambda x: x[1], reverse=True)[:3]
    print(baslik, "BM25 ilk 3:", [(k, round(p, 2)) for k, p in ilk3])
```

```text
bağlamsız gömme: 4/4 başarısız BM25: 4/4 başarısız gömme+BM25: 4/4 başarısız
bağlamlı  gömme: 0/4 başarısız BM25: 0/4 başarısız gömme+BM25: 0/4 başarısız
bağlamsız BM25 ilk 3: [('a2', 5.07), ('b2', 5.07), ('a1', 2.03)]
bağlamlı  BM25 ilk 3: [('b2', 7.27), ('a2', 5.9), ('b1', 3.46)]
```

Son iki satır nedeni gösteriyor. Bağlamsız indekste soru Beta Yazılım'ı sorduğu halde a2 ve b2 aynı puanı (5,07) alıyor: iki parçada da "Beta" ya da "Atlas" sözcüğü yok, geri kalan sözcükler de neredeyse aynı. Sistem iki şirketi ayırt edemiyor ve hangisini öne koyacağı rastlantıya kalıyor. Bağlamlı indekste "Beta Yazılım" sözcükleri b2'nin metnine girmiş; b2 7,27 ile tek başına birinci. Aynı şey sahte gömmede de oluyor, iki aramanın birleşimi de bu yüzden düzeliyor.

4/4'ten 0/4'e inen bu fark, kasıtlı olarak kurulmuş bir durumdur: parçalar yalnızca bağlamla ayırt edilebilecek biçimde seçildi. Gerçek koleksiyonlarda kazanç daha küçüktür; yazıda ölçülen göreli azalma, bağlamlı gömme için %35'tir. Ama mekanizma aynıdır: aynı kalıpla yazılmış belgeler (şubelerin, yılların, ürün sürümlerinin belgeleri) ne kadar çoksa, bağlamın yararı o kadar büyük olur.

Bağlamın çözemediği bir durum da vardır. Soru şirketi hiç söylemezse, bağlam parçaları ayırt etse bile sorgu ayırt etmez. Programın devamında soru şirket adı olmadan soruluyor; sonra kullanıcının şirketi oturumdan biliniyormuş gibi bir üst veri filtresi uygulanıyor:

```python
# Önceki programın devamı: şirket adı geçmeyen bir soru.
soru = "Kıdemi beş yılı aşanlara kaç gün ek izin verilir?"
metinler = {k: baglam + " " + parca for k, baglam, parca in parcalar}
for ad, puanlar in [("gömme", kosinus_puanlari(soru, metinler)), ("BM25 ", bm25_puanlari(soru, metinler))]:
    ilk3 = sorted(puanlar.items(), key=lambda x: x[1], reverse=True)[:3]
    print(ad, "ilk 3:", [(k, round(p, 2)) for k, p in ilk3])

# Kullanıcının şirketi oturumdan bilinir (burada Beta Yazılım, kimlikleri "b" ile başlar).
filtreli = {k: m for k, m in metinler.items() if k.startswith("b")}
puanlar = bm25_puanlari(soru, filtreli)
print("Beta Yazılım filtresiyle BM25 ilk:", max(puanlar, key=puanlar.get))
```

```text
gömme ilk 3: [('a2', 0.75), ('b2', 0.75), ('a3', 0.08)]
BM25  ilk 3: [('a2', 7.93), ('b2', 7.93), ('a3', 0.08)]
Beta Yazılım filtresiyle BM25 ilk: b2
```

Bağlamlı indekste bile a2 ve b2 yine eşit. Bağlam, parçanın eksik bilgisini tamamlar; sorunun eksik bilgisini tamamlamaz. Kullanıcının hangi şirkette çalıştığı gibi bilgiler sorgudan değil oturumdan gelmeli ve bir üst veri filtresi olarak uygulanmalıdır ([RAG'de üst veri filtreleme](./metadata-filtering)). Sohbetin önceki mesajlarına dayanan eksik sorular için de [Sorguyu yeniden yazma](./query-rewriting) sayfasına bakın.

## Bağlama kaç parça girer?

Yazı, cevabı üreten modele kaç parça verildiğini de denedi: 5, 10 ve 20 parça. Bu seçenekler arasında en iyi sonucu 20 parça verdi. Yazarlar bunun bir sınırı olduğunu da not ediyor: daha çok parça, ilgili bilginin bağlamda olma olasılığını artırır ama fazla bilgi modelin dikkatini dağıtabilir. Uzun bağlamın ortasındaki bilginin daha az kullanılması bu sınırın bir nedenidir ([Ortada kaybolma sorunu](./lost-in-the-middle)).

Yeniden sıralama bu dengeyi kurmaya yardım eder. Getiriciler geniş bir aday listesi (yazıda ilk 150) döndürür; yeniden sıralayıcı bu listeden bağlama girecek küçük kümeyi (yazıda ilk 20) seçer. Yazı, yeniden sıralamanın gecikmeye ve maliyete etkisini de önemli bir değerlendirme olarak anar: çalışma zamanında bir adım daha eklendiği için kaçınılmaz olarak biraz gecikme ekler ve daha çok parçayı yeniden sıralamak daha iyi sonuç ile daha düşük gecikme ve maliyet arasında bir ödünleşimdir. Kaç adayın yeniden sıralanacağını ve kaçının bağlama gireceğini kendi gecikme bütçenize göre ölçerek seçin ([Çapraz kodlayıcıyla yeniden sıralama](./cross-encoder-reranking)).

Bağlamlı parçalar daha uzundur. Yazının maliyet hesabındaki varsayımlarla (800 token'lık parça, 100 token'lık bağlam), her parça yaklaşık %12,5 uzar. Cevap modeline bağlamlı parçayı verirseniz 20 parçalık bir bağlam da aynı oranda büyür. Bağlamı cevap modeline vermek isteğe bağlıdır; aşağıdaki tuzaklar bölümünde bunun nasıl yapılacağı anlatılıyor.

## Maliyet ve ne zaman gerekmez?

Bağlamsal getirmenin asıl maliyeti indekslemededir. Her parça için bir LLM çağrısı yapılır ve her çağrıda belgenin tamamı modele okutulur. Yazıya göre prompt önbelleğiyle (**prompt caching**) bağlamlı parçaları üretmenin tek seferlik maliyeti, milyon belge token'ı başına 1,02 dolardır. Bu sayı 800 token'lık parça, 8.000 token'lık belge, 50 token'lık talimat ve parça başına 100 token bağlam varsayımlarıyla ve yazının yayımlandığı Eylül 2024'teki Claude 3 Haiku fiyatlarıyla hesaplanmıştır. Önbellekte tekrar eden belge token'ları daha ucuza okunur; Anthropic'in belgelerine göre (Aralık 2026) önbellekten okuma, temel girdi fiyatının 0,1 katıdır ve bazı yeni modellerde daha da düşüktür. Hesabın adım adım yapılışı [Bağlamsal parçalama](./contextual-chunking) sayfasında.

Sorgu zamanında ek bir LLM çağrısı yoktur. Bağlamsal getirmeyi, sorgu başına çağrı ekleyen [HyDE](./hyde) ya da [Çoklu sorguyla getirme](./multi-query-retrieval) gibi yöntemlerden ayıran budur: maliyet bir kez, indekslemede ödenir. Ama belgeler değiştikçe bu maliyet yeniden ödenir. Bağlam belgenin tamamına bakarak yazıldığı için, belgenin başındaki bir bilgi değişince metni değişmeyen parçaların bağlamı da eskiyebilir ([Belge güncelleme](./document-updates)). Sık değişen koleksiyonlarda bağlam üretimini güncelleme hattının bir adımı olarak planlayın.

Yazı, bazen RAG'e hiç gerek olmadığını da hatırlatır: bilgi tabanınız 200.000 token'dan (yaklaşık 500 sayfa) küçükse, tamamını modele verilen prompt'a koyabilirsiniz; prompt önbelleği de bunu hızlı ve ucuz kılar. Bu eşik, 2024'teki bağlam pencerelerine göre verildi. Bugün kullandığınız modelin bağlam penceresi, fiyatı ve uzun bağlamdaki başarısı bu kararı değiştirebilir ([Bağlam uzunluğu](../10-large-language-models/context-length)). Bilgi tabanı büyüdükçe, sık değiştikçe ya da kullanıcıya göre farklı belgeler görülmesi gerektikçe getirme yeniden gerekli olur.

## Kendi verinizde ölçmek

Yazının kendi önerisi de budur: her zaman değerlendirme yapın. Bağlamsal getirmenin kendi koleksiyonunuzda ne kazandırdığını görmek için şu adımları izleyin:

1. **Bir test kümesi kurun.** Gerçek kullanıcı sorularından ve her soru için ilgili parça etiketlerinden oluşsun. Aynı kalıpla yazılmış belgelerin (şubeler, yıllar, sürümler) karıştığı soruları özellikle ekleyin; bağlamın yararı en çok orada görülür ([Getirme değerlendirmesi](./retrieval-evaluation)).
2. **Yapılandırmaları tek tek ekleyin.** Bağlamsız gömme, bağlamsız gömme + BM25, bağlamlı gömme, bağlamlı gömme + bağlamlı BM25 ve her birinin yeniden sıralamalı hali. Böylece kazancın ne kadarının bağlamdan, ne kadarının hibrit getirmeden ve yeniden sıralamadan geldiğini ayırırsınız.
3. **Birden çok k ile ölçün.** Recall@20'nin yanında, gerçekten bağlama koyduğunuz parça sayısıyla da ölçün. Yalnızca 5 parça veriyorsanız Recall@5 sizin için daha anlamlıdır.
4. **Daha ucuz bir seçenekle karşılaştırın.** Parçaların başına yalnızca belge başlığını ve bölüm yolunu eklemek, LLM çağrısı gerektirmez. Kazancın büyük kısmını bu basit önek veriyorsa, LLM bağlamının ek maliyetine gerek olmayabilir ([Bağlamsal parçalama](./contextual-chunking)).
5. **Cevabı da ölçün.** Getirme iyileşince cevabın dayanaklılığı ve doğruluğu da iyileşiyor mu, bakın ([Dayanaklılık ve sadakat değerlendirmesi](./faithfulness-evaluation)).

## Tuzaklar ve güvenlik

::: warning Bağlamı parça metniyle karıştırmak
Yazı, cevap üretiminin de bağlamlı parçadan yararlanabileceğini, ama bunun için modele neyin bağlam, neyin parça olduğunu ayırt ettirmek gerektiğini söyler. Bağlamı ve parçayı tek bir metin gibi cevap modeline verirseniz, model LLM'in yazdığı bağlam cümlesini belgede yazıyormuş gibi alıntılayabilir. Bağlamı ve özgün metni ayrı alanlarda saklayın; cevap modeline verirken ikisini ayrı etiketlerle işaretleyin ve kullanıcıya gösterilen alıntılar ile atıf denetimi için yalnızca özgün metni kullanın ([Kaynak gösterme](./source-attribution)).
:::

::: warning Yalnızca bağlamlı gömmeyle yetinmek
Bağlamı yalnızca vektörlere ekleyip BM25'i atlarsanız yöntemin yarısını kullanırsınız. Yazıdaki sonuçlarda bağlamlı BM25'i eklemek, başarısızlık oranını %3,7'den %2,9'a indirdi. Ürün kodları, hata kodları, kişi ve şirket adları gibi kesin eşleşme isteyen sorgular çoksa, BM25 tarafı daha da önemli olur.
:::

::: warning Bağlam kalitesini denetlememek
Model, belgede olmayan bir şirket adını ya da yılı bağlama yazarsa, parça yanlış sorgulara getirilir ve doğru sorgularda kaybolur. Bu hata gözden kaçar, çünkü parçanın kendisi doğrudur. Üretilen bağlamlardan rastgele bir örneklem okuyun ve bağlamdaki adların ve sayıların belgede geçip geçmediğini otomatik olarak denetleyin.
:::

::: danger Bağlam, parçanın yetkisini aşabilir
Bağlam üreten model belgenin tamamını okur. Belgenin bazı bölümleri herkese açık, bazıları kısıtlıysa (örneğin genel bir politika belgesinin sonundaki yöneticilere özel bir ek), açık bir parçanın bağlamına kısıtlı bölümden bir bilgi geçebilir: "Bu bölüm, ekte listelenen 2027 işten çıkarma planının uygulanmasını anlatır." Bu cümle artık açık parçanın gömme vektöründe ve BM25 terimlerindedir; kısıtlı bilgiyi arayan bir kullanıcı açık parçayı getirir, bağlam cevap modeline giderse bilgi cevaba da sızar. Çözüm: yetkiyi parça düzeyinde tutuyorsanız, bağlamı yalnızca parçayla aynı yetki düzeyindeki bölümlerden üretin; kısıtlı bölümleri bağlam üreten modele hiç vermeyin. Yetki filtresini sıra birleştirmeden ve yeniden sıralamadan önce, her iki indekse de uygulayın ([RAG'de üst veri filtreleme](./metadata-filtering), [Çok kiracılı RAG](./multi-tenant-rag)). Bu yöntem işe yarar, çünkü bir parçanın taşıyabileceği bilgi, ona erişebilen herkesin görmeye yetkili olduğu bilgiyle sınırlanmış olur. Belgenin içine gizlenmiş talimatların bağlam üzerinden indekse girmesi de ayrı bir risktir; [Bağlamsal parçalama](./contextual-chunking) ve [İstem enjeksiyonu](../15-prompt-engineering/prompt-injection) sayfalarında anlatılıyor.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Bağlamsal getirme | Contextual Retrieval | Parçalara LLM ile üretilmiş bağlam ekleyip bağlamlı parçalarla hem vektör hem BM25 araması yapma yöntemi. |
| Bağlamlı gömme vektörleri | Contextual Embeddings | Bağlam ile parçanın birleşiminden hesaplanan vektörler. |
| Bağlamlı BM25 | Contextual BM25 | BM25 indeksine bağlam ile parçanın birleşimini yazmak. |
| Sıra birleştirme | Rank fusion | Birden çok getiricinin sıralı listelerini tek listede birleştirmek. |
| Getirme başarısızlık oranı | Retrieval failure rate | İlgili belgelerin ilk k parçada bulunamayan kısmı; 1 − Recall@k. |
| Prompt önbelleği | Prompt caching | Prompt'un değişmeyen başlangıcını sağlayıcı tarafında saklayıp tekrar eden çağrılarda daha ucuza okumak. |

## Özet

::: tip Özet
- Belgeden koparılan bir parça şirket adını, yılı ve konuyu taşımaz; bu yüzden ne gömme araması ne BM25 onu doğru soruya getirebilir. Bu bir bilgi eksikliğidir, yeniden sıralama da düzeltemez.
- Bağlamsal getirme (Anthropic, Eylül 2024), her parçaya bir LLM ile 50 ile 100 token'lık bir bağlam yazdırır ve bağlamlı parçayı hem gömme indeksine hem BM25 indeksine yazar. Sorgu tarafı sıradan bir hibrit getirme ve yeniden sıralama hattıdır.
- Yazıda ilk 20 parçadaki başarısızlık oranı, bağlam eklenmemiş başlangıçtaki ortalama %5,7'den bağlamlı gömmeyle %3,7'ye, bağlamlı BM25'le %2,9'a, yeniden sıralamayla %1,9'a indi. Bunlar göreli azalmalardır ve belirli modellere ve veri kümelerine aittir.
- Bağlam parçanın eksik bilgisini tamamlar, sorgununkini tamamlamaz. Kullanıcının şirketi ya da yetkisi gibi bilgiler oturumdan gelip filtre olarak uygulanmalıdır.
- Maliyet indekslemede ödenir; prompt önbelleği bunu düşürür. Belgeler değişince bağlamlar da yeniden üretilmelidir. Küçük bir bilgi tabanında RAG yerine tamamını prompt'a koymak daha basit olabilir.
- Kazancı kendi test kümenizde, yapılandırmaları tek tek ekleyerek ve gerçekten kullandığınız k ile ölçün. Bağlamı parça metninden ayrı tutun ve bağlamı yalnızca parçayla aynı yetki düzeyindeki bölümlerden üretin.
:::

## Kaynaklar

- [Anthropic (19 Eylül 2024): Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
- [Anthropic belgeleri: Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
