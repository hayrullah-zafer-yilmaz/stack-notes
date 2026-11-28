---
title: Getirme değerlendirmesi (Retrieval Evaluation)
description: RAG'de getirme aşamasını ölçmek; isabet oranı, recall@k, precision@k, MRR ve nDCG'nin kısa hatırlatması, parça düzeyinde ve belge düzeyinde ilgi, etiketleri yeniden parçalamaya dayanıklı tutmak için kanıt metni, beş ölçünün standart kütüphaneyle hesaplanması, k seçimi ve token bütçesi, cevap için duyarlılık tavanı, etiketleme maliyeti, RAGAS'ın kimliğe dayalı ölçüleri ve yetki filtreleriyle değerlendirme.
---

# Getirme değerlendirmesi (Retrieval Evaluation)

Bir RAG cevabı, ancak bağlama giren parçalar kadar iyi olabilir. Cevabı taşıyan parça ilk k sonucun dışında kalırsa, en iyi model bile onu kullanamaz. Getirme değerlendirmesi bu aşamayı tek başına ölçer: getiricinin döndürdüğü parça listesini, test kümesinde ilgili diye etiketlenmiş parçalarla karşılaştırır. Ölçülerin kendisi Bölüm 16'da anlatıldı; bu sayfa RAG'e özgü sorulara bakıyor: ilgiyi parça düzeyinde mi belge düzeyinde mi saymalı, etiketler yeniden parçalamadan nasıl korunur, k nasıl seçilir ve getirmenin cevaba koyduğu tavan nedir?

::: info Bu konuda
- Kısa hatırlatma: beş ölçü
- RAG'de getirmeyi ayrıca ölçmek
- Ölçünün birimi: parça mı, belge mi?
- Etiketleri yeniden parçalamaya dayanıklı tutmak
- Beş ölçü bir arada: Python ile
- k seçimi ve bağlam bütçesi
- Cevap için duyarlılık tavanı
- Etiketleme maliyeti ve hazır araçlar
- Tuzaklar ve güvenlik
:::

## Kısa hatırlatma: beş ölçü

Bir sorgu için getirici, parçaları puanlarına göre sıralanmış bir liste olarak döndürür. Test kümesinde ise o sorgu için hangi parçaların ilgili olduğu yazılıdır. Getirme ölçüleri bu ikisini karşılaştırır:

| Ölçü | Sorduğu soru | Bir sorgu için değer |
| --- | --- | --- |
| İsabet oranı (hit rate@k) | İlk k sonuçta en az bir ilgili parça var mı? | 1 ya da 0 |
| Duyarlılık (recall@k) | İlgili parçaların ne kadarı ilk k sonuçta? | İlk k'daki ilgili sayısı / bütün ilgili sayısı |
| Kesinlik (precision@k) | İlk k sonucun ne kadarı ilgili? | İlk k'daki ilgili sayısı / k |
| MRR | İlk ilgili parça kaçıncı sırada? | 1 / ilk ilgili parçanın sırası |
| nDCG@k | İlgili parçalar, özellikle en ilgililer ne kadar üstte? | Sıraya göre indirimli kazanç / ideal sıralamanın kazancı |

Her ölçü bütün sorgular üzerinden ortalanır. Duyarlılığın (**recall**), MRR'ın ve nDCG'nin ayrıntılı anlatımı ve elle hesaplanmış örnekleri [Gömme değerlendirme](../16-embeddings-and-vector-databases/embedding-evaluation) sayfasında. Aynı adı taşıyan, ama doğru cevabı insan etiketlerinden değil kesin en yakın komşulardan alan indeks ölçüsü [İndeks duyarlılığı](../16-embeddings-and-vector-databases/index-recall) sayfasında; bir yeniden sıralayıcının kazancını MRR ve nDCG ile ölçmek ise [Yeniden sıralama](../16-embeddings-and-vector-databases/reranking) sayfasında anlatılıyor.

## RAG'de getirmeyi ayrıca ölçmek

Getirme ölçüleri ucuzdur: bir LLM çağırmaz, her çalıştırmada aynı sonucu verir ve yüzlerce soruluk bir kümede saniyeler içinde biter. Bu yüzden parça boyutu, hibrit aramanın ağırlıkları, k ya da gömme modeli gibi getirme ayarlarını denerken önce bu ölçülere bakılır; pahalı uçtan uca değerlendirme yalnızca umut veren ayarlar için çalıştırılır.

Bir RAG hattında getirme listesinin okuru bir insan değil, LLM'dir. Bir arama sayfasında kullanıcı genellikle ilk birkaç sonuca bakar ve bu yüzden MRR önemlidir. RAG'de ise ilk k parçanın hepsi bağlama girer ve model hepsini görür. Burada en önemli soru şudur: cevap için gereken parçalar bağlama girdi mi? Bu soruyu duyarlılık ve isabet oranı cevaplar. Sıra yine de önemsiz değildir. Uzun bağlamın ortasındaki bilgi daha az kullanılabilir; bu konu [Ortada kaybolma sorunu](./lost-in-the-middle) sayfasında anlatılıyor. Ayrıca bağlama girmeden önce parçalar yeniden sıralanabilir ya da kırpılabilir ([Bağlamı birleştirme](./context-assembly)).

::: tip Akılda tutun
RAG'de getirmenin asıl sorusu, cevap için gereken parçaların bağlama girip girmediğidir. Önce duyarlılığa ve isabet oranına, sonra sıraya bakın.
:::

## Ölçünün birimi: parça mı, belge mi?

Getirme ölçülerinde "ilgili" bir kimliğe verilen etikettir. Bu kimlik bir belgenin mi, yoksa belgeden kesilmiş bir parçanın mı kimliğidir? RAG'de bağlam parçalardan kurulduğu için doğru cevap çoğu zaman "parça"dır. Belge düzeyinde etiket kullanmak, ölçüyü olduğundan iyimser yapar.

Aşağıdaki kodda bir sorunun cevabı yalnızca `iade#2` parçasında. Getiricinin sıralaması elle yazıldı. Aynı sıralamayı iki düzeyde değerlendiriyoruz: parça düzeyinde ve parça kimliğinden belge adını çıkarıp belge düzeyinde.

```python
def belge(parca_kimligi):
    return parca_kimligi.split("#")[0]


def ilk_isabet_sirasi(siralama, ilgililer):
    for sira, kimlik in enumerate(siralama, start=1):
        if kimlik in ilgililer:
            return sira
    return None


# Elle yazılmış: bir sorgunun ilgili parçası ve getiricinin sıralaması.
ilgili_parcalar = {"iade#2"}
siralama = ["iade#1", "iade#3", "kargo#1", "iade#2", "fatura#1"]

parca_sirasi = ilk_isabet_sirasi(siralama, ilgili_parcalar)
belge_sirasi = ilk_isabet_sirasi(
    [belge(k) for k in siralama], {belge(k) for k in ilgili_parcalar}
)
print("parça düzeyi: ilk isabet", parca_sirasi, " isabet@3:", parca_sirasi <= 3)
print("belge düzeyi: ilk isabet", belge_sirasi, " isabet@3:", belge_sirasi <= 3)
```

```text
parça düzeyi: ilk isabet 4  isabet@3: False
belge düzeyi: ilk isabet 1  isabet@3: True
```

`belge` fonksiyonu `iade#2` gibi bir kimlikten `iade` belge adını çıkarır. Belge düzeyinde, `iade` belgesinden gelen her parça ilgili sayılır; bu yüzden ilk sıradaki `iade#1` isabet olur. Ama `iade#1` iade süresini anlatır, kargo kodunu değil. Bağlama ilk üç parça girseydi model cevabı göremeyecekti. Belge düzeyindeki ölçü bu durumu başarı olarak raporluyor.

<RagRetrievalEvaluationLevelsDiagram />

Belge düzeyinde etiket ancak bağlama bütün belgeyi koyduğunuz durumda doğrudur. Örneğin küçük parçalarla arayıp onları içeren büyük parçayı ya da belgeyi bağlama verdiğinizde ([Ebeveyn belge getirme](./parent-document-retrieval)) ölçülmesi gereken şey, bağlama giren büyük birimdir. Belge ile parça düzeyinde getirmenin farkı [Belge getirme](./document-retrieval) sayfasında anlatılıyor.

::: tip Akılda tutun
İlgiyi, bağlama giren birimin düzeyinde etiketleyin. Bağlama parçalar giriyorsa parça düzeyinde ölçün; belge düzeyindeki etiket, cevabı taşımayan kardeş parçaları da isabet sayar.
:::

## Etiketleri yeniden parçalamaya dayanıklı tutmak

Parça düzeyinde etiketin bir bedeli vardır: parça kimlikleri parçalama yöntemine bağlıdır. Parça boyutunu değiştirdiğiniz anda `iade#2`, başka bir metnin kimliği olur ve bütün etiketler geçersizleşir. Oysa parça boyutu, getirme değerlendirmesiyle en sık denenen ayarlardan biridir ([Parça boyutu](./chunk-size)).

Çözüm, etiketi kimlik olarak değil, cevabı taşıyan metin olarak saklamaktır. Bu metne kanıt (**evidence**) diyelim. Değerlendirme sırasında, o anki parçalamada kanıtı içeren parçalar bulunur ve ilgili kimlikler o an hesaplanır. Aşağıdaki kod bir belgeyi üç farklı boyutta parçalıyor ve her seferinde kanıtı taşıyan parçayı arıyor.

```python
import re

belge = (
    "İade koşulları. Ürünler teslimattan sonra 14 gün içinde ücretsiz iade edilebilir. "
    "İade kargo kodu sipariş sayfasında yer alır. "
    "Hasarlı ürünlerde fotoğraf istenir."
)


def parcala(metin, boyut):
    return {f"iade#{i}": metin[bas:bas + boyut]
            for i, bas in enumerate(range(0, len(metin), boyut), start=1)}


def kapsama(kanit, metin):
    kanit_sozcukleri = re.findall(r"\w+", kanit)
    metin_sozcukleri = set(re.findall(r"\w+", metin))
    return sum(s in metin_sozcukleri for s in kanit_sozcukleri) / len(kanit_sozcukleri)


# Etiket parça kimliği değil, cevabı taşıyan metin parçasıdır (kanıt).
kanit = "İade kargo kodu sipariş sayfasında yer alır."

for boyut in [200, 80, 60]:
    parcalar = parcala(belge, boyut)
    tam = [k for k, metin in parcalar.items() if kanit in metin]
    en_iyi = max(parcalar, key=lambda k: kapsama(kanit, parcalar[k]))
    print(f"boyut {boyut:3}: {len(parcalar)} parça, kanıtı tam içeren: {tam}, "
          f"en çok kapsayan: {en_iyi} ({kapsama(kanit, parcalar[en_iyi]):.2f})")
```

```text
boyut 200: 1 parça, kanıtı tam içeren: ['iade#1'], en çok kapsayan: iade#1 (1.00)
boyut  80: 3 parça, kanıtı tam içeren: ['iade#2'], en çok kapsayan: iade#2 (1.00)
boyut  60: 3 parça, kanıtı tam içeren: [], en çok kapsayan: iade#2 (0.86)
```

`parcala`, öğretim amacıyla metni sabit sayıda karakterden keser; gerçek parçalama yöntemleri [Belgeyi parçalama](./document-chunking) sayfasında. `kapsama`, kanıttaki sözcüklerden bir parçada geçenlerin payını verir.

Çıktıda üç ders var. 200 karakterde bütün belge tek parça, kanıt `iade#1`'de. 80 karakterde kanıt `iade#2`'ye taşındı: kimlikle saklanmış bir etiket burada sessizce yanlış parçayı gösterirdi. 60 karakterde ise kanıt iki parçaya bölündü. `iade#2` "İade kargo kodu sipariş sayfasında yer" kısmını taşıyor, "alır" sözcüğü `iade#3`'e düştü. Hiçbir parça kanıtı tam içermiyor.

Son durum yalnızca bir etiketleme sorunu değildir; parçalamanın gerçek bir etkisidir. Cevap iki parçaya bölündüyse, model ancak ikisi birden bağlama girerse cevabı tam görebilir. Bu durumda iki yol vardır. Kanıtın büyük kısmını (örneğin yüzde 80'ini) taşıyan parçayı ilgili sayabilirsiniz, ya da kanıtı birlikte kapsayan bütün parçaları ilgili sayıp soruyu "çok parçalı" olarak işaretleyebilirsiniz. Hangisini seçerseniz seçin, bölünen kanıtların sayısını ayrıca raporlayın: bu sayı, parça sınırlarının cevapları ne sıklıkla kestiğini gösterir ve [Parça örtüşmesi](./chunk-overlap) kararını verirken işinize yarar.

::: tip Akılda tutun
Etiketi parça kimliği olarak değil, belge kimliği ve kanıt metni olarak saklayın; ilgili parça kimliklerini her değerlendirmede o anki parçalamadan hesaplayın. Kanıtı bölünen soruları ayrıca sayın.
:::

## Beş ölçü bir arada: Python ile

Şimdi beş ölçüyü küçük bir kümede birlikte hesaplayalım. Kümede dört cevaplı soru ve cevabı koleksiyonda olmayan bir soru var. İlgili parçalar ve getiricinin sıralamaları elle yazıldı. İlgi ikili (ilgili ya da değil) olduğu için nDCG'de her ilgili parçanın kazancı 1'dir.

```python
import math

# Elle yazılmış: her sorunun ilgili parçaları ve getiricinin sıralaması.
ilgili = {
    "s1": {"iade#1"},
    "s2": {"iade#2"},
    "s3": {"fatura#1", "kargo#1"},
    "s4": {"sifre#1"},
    "s5": set(),  # cevabı koleksiyonda olmayan soru
}
siralama = {
    "s1": ["iade#1", "iade#2", "kargo#1", "fatura#1", "sifre#1"],
    "s2": ["iade#1", "kargo#1", "iade#3", "iade#2", "fatura#1"],
    "s3": ["fatura#1", "iade#1", "kargo#2", "kargo#1", "sifre#1"],
    "s4": ["iade#2", "kargo#1", "fatura#1", "iade#1", "kargo#2"],
    "s5": ["kargo#2", "iade#3", "sifre#1", "iade#1", "kargo#1"],
}


def olcumler(liste, ilgililer, k):
    ilk_k = liste[:k]
    isabet = [kimlik in ilgililer for kimlik in ilk_k]
    rr = next((1 / sira for sira, kimlik in enumerate(liste, start=1) if kimlik in ilgililer), 0.0)
    dcg = sum(1 / math.log2(sira + 1) for sira, var in enumerate(isabet, start=1) if var)
    idcg = sum(1 / math.log2(sira + 1) for sira in range(1, min(len(ilgililer), k) + 1))
    return {
        "isabet": float(any(isabet)),
        "duyarlılık": sum(isabet) / len(ilgililer),
        "kesinlik": sum(isabet) / k,
        "RR": rr,
        "nDCG": dcg / idcg,
    }


k = 3
cevapli = [s for s in ilgili if ilgili[s]]
print("cevapsız, ayrı izlenecek:", [s for s in ilgili if not ilgili[s]])
tablo = {s: olcumler(siralama[s], ilgili[s], k) for s in cevapli}
for s, o in tablo.items():
    print(s, "  ".join(f"{ad}={deger:.2f}" for ad, deger in o.items()))
print("ort", "  ".join(f"{ad}={sum(o[ad] for o in tablo.values()) / len(tablo):.2f}"
                      for ad in tablo["s1"]))
```

```text
cevapsız, ayrı izlenecek: ['s5']
s1 isabet=1.00  duyarlılık=1.00  kesinlik=0.33  RR=1.00  nDCG=1.00
s2 isabet=0.00  duyarlılık=0.00  kesinlik=0.00  RR=0.25  nDCG=0.00
s3 isabet=1.00  duyarlılık=0.50  kesinlik=0.33  RR=1.00  nDCG=0.61
s4 isabet=0.00  duyarlılık=0.00  kesinlik=0.00  RR=0.00  nDCG=0.00
ort isabet=0.50  duyarlılık=0.38  kesinlik=0.17  RR=0.56  nDCG=0.40
```

`olcumler` bir sorgunun ilk k sonucunu alır ve her sonucun ilgili olup olmadığını bir `True`/`False` listesine çevirir (`isabet`). İsabet oranı bu listede en az bir `True` olup olmadığıdır. Duyarlılık `True` sayısını ilgili parça sayısına, kesinlik k'ya böler. `rr` listeyi baştan tarayıp ilk ilgili parçanın sırasının tersini bulur; `next` ilk eşleşmeyi alır, hiç eşleşme yoksa `0.0` döndürür. `dcg` her isabeti sırasına göre `log2(sıra + 1)` ile böler; `idcg`, ilgili parçaların hepsi en üstte olsaydı alınacak değerdir.

Sonuçları okurken RAG'e özgü dört noktaya dikkat edin:

- **s5 hesaba katılmadı.** Cevabı koleksiyonda olmayan bir soruda ilgili parça yoktur ve duyarlılığın paydası sıfır olur. Bu sorular getirme ölçülerinden çıkarılır ve ayrıca izlenir: onlarda önemli olan, modelin "bilgi yok" diyebilmesidir. Bu davranış [Üretim değerlendirmesi](./generation-evaluation) sayfasında ölçülüyor.
- **s2'de RR 0,25, ama isabet 0.** `iade#2` 4. sırada; ilk üçün dışında kaldığı için bağlama girmeyecek. MRR'ı bütün liste üzerinden hesapladığımız için yine de 0,25 aldı. RAG'de bağlama yalnızca ilk k parça girdiği için MRR'ı da k ile kesmek (MRR@k) daha dürüst bir tablo verir; bu kesimle s2'nin değeri 0 olurdu.
- **Kesinlik düşük, ama bu her zaman kötü değil.** s1'in tek bir ilgili parçası var; k=3'te ulaşabileceği en yüksek kesinlik 1/3'tür. RAG'de kesinlik, bağlamdaki gürültünün payını gösterir: kesinlik 0,17 ise bağlama giren her altı parçadan beşi bu soruyla ilgisizdir. Bu parçalar token harcar ve modeli şaşırtabilir.
- **s3 çok parçalı bir soru.** Cevap için hem `fatura#1` hem `kargo#1` gerekiyor; ilk üçte yalnızca biri var. İsabet oranı s3'ü başarılı sayıyor, duyarlılık ise yarım. Çok parçalı sorularda isabet oranı yanıltıcıdır; duyarlılığa ya da "bütün ilgili parçalar geldi mi?" sorusuna bakın.

::: tip Akılda tutun
Cevapsız soruları getirme ölçülerinden ayırın. MRR'ı bağlama giren k ile kesin. Çok parçalı sorularda isabet oranına değil duyarlılığa bakın; kesinliği bağlamdaki gürültünün payı olarak okuyun.
:::

## k seçimi ve bağlam bütçesi

RAG'de k, bağlama kaç parça gireceğini belirler. k büyüdükçe duyarlılık artar, ama bağlamın token sayısı, maliyeti ve gecikmesi de artar. Aşağıdaki kod, bir önceki koddaki `olcumler`, `ilgili`, `siralama` ve `cevapli` tanımlarını kullanarak k'yı 1'den 5'e çıkarıyor. Parça başına 150 token varsayımsal bir ortalamadır.

```python
parca_basina_token = 150  # varsayımsal ortalama

for k in range(1, 6):
    ort = sum(olcumler(siralama[s], ilgili[s], k)["duyarlılık"] for s in cevapli) / len(cevapli)
    print(f"k={k}  duyarlılık@k={ort:.2f}  bağlam ≈ {k * parca_basina_token} token")
```

```text
k=1  duyarlılık@k=0.38  bağlam ≈ 150 token
k=2  duyarlılık@k=0.38  bağlam ≈ 300 token
k=3  duyarlılık@k=0.38  bağlam ≈ 450 token
k=4  duyarlılık@k=0.75  bağlam ≈ 600 token
k=5  duyarlılık@k=0.75  bağlam ≈ 750 token
```

<RagRetrievalEvaluationCeilingDiagram />

Duyarlılık sürekli değil, basamak basamak artıyor: ilgili parçaların sırası nerede ise orada sıçrıyor. k=4'te s2'nin ve s3'ün eksik parçaları (ikisi de 4. sırada) bağlama giriyor ve ortalama 0,38'den 0,75'e çıkıyor. Sonra duyarlılık yataylaşıyor, token sayısı ise artmaya devam ediyor.

Gerçek bir kümede bu eğriyi birkaç yüz soru üzerinde çizer ve iki noktaya bakarsınız: duyarlılığın yataylaştığı k ve bağlam bütçenizin izin verdiği k. Yataylaşma noktası bütçeden büyükse, daha fazla parçayı getirip bir yeniden sıralayıcıyla az sayıda parçaya indirmek iyi bir yoldur. Böylece ilk aşamada geniş arar, bağlama ise az ve doğru parça koyarsınız ([RAG'de yeniden sıralama](./reranking)).

::: tip Akılda tutun
k'yı duyarlılık eğrisinin yataylaştığı yere ve token bütçesine göre seçin. Eğri bütçeden sonra yataylaşıyorsa, fazla getirip yeniden sıralayarak bağlamı küçültün.
:::

## Cevap için duyarlılık tavanı

Yukarıdaki eğride k ne kadar büyürse büyüsün ortalama duyarlılık 0,75'i geçmiyor, çünkü s4'ün ilgili parçası listede hiç yok. Bu sayı yalnızca getiricinin değil, bütün sistemin bir sınırıdır. Cevabı taşıyan parça bağlama girmediyse, model ya "bilgi yok" der ya da cevabı kendi ağırlıklarından ya da tahminle üretir. İkinci durumda cevap doğru çıksa bile bağlama dayanmaz. Barnett ve arkadaşlarının (2024) RAG hata noktaları listesinde bu durumun adı FP2'dir: cevap bir belgede vardır, ama ilk k sonucun dışında kalır.

Bu yüzden, bağlama dayalı doğru cevapların oranı, getirmenin tavanını geçemez. Tek parçalı sorularda tavan isabet oranıdır; çok parçalı sorularda ise bütün ilgili parçaların birlikte geldiği soruların oranıdır. [Yeniden sıralama](../16-embeddings-and-vector-databases/reranking) sayfasındaki duyarlılık tavanı fikri burada bir adım ileri gider: yeniden sıralayıcı ilk aşamanın kaçırdığı belgeyi geri getiremediği gibi, LLM de bağlama girmemiş bir bilgiyi cevaba dayandıramaz.

Bu ilişki teşhiste işe yarar. Test kümenizde isabet oranı 0,90 ve doğru cevap oranı 0,70 ise, kaybın en fazla 0,10'u getirmeden gelir; en az 0,20'si, parçanın bağlamda olduğu ama cevabın yine de yanlış olduğu sorulardır. Bu durumda getiriciyi iyileştirmek sınırlı kazanç getirir; üretime bakmanız gerekir. İsabet oranı 0,60 ise tablo tersinedir: model ne kadar iyi olursa olsun, soruların yüzde 40'ında doğru parça bağlamda yoktur. Bu teşhisin soru düzeyindeki biçimi [RAG değerlendirmesi](./rag-evaluation) sayfasındaki dört durumlu tablodur.

::: tip Akılda tutun
Getirmenin isabet oranı, bağlama dayalı doğru cevap oranının tavanıdır. İki sayıyı yan yana koyarak kaybın getirmeden mi üretimden mi geldiğini görün.
:::

## Etiketleme maliyeti ve hazır araçlar

Getirme ölçülerinin en pahalı kısmı etiketlerdir: her soru için koleksiyondaki ilgili parçaları bulmak gerekir. Birkaç bin parçalık bir koleksiyonda bütün parçaları tek tek okumak mümkün değildir. Maliyeti düşürmenin üç yolu vardır ve her birinin bir bedeli vardır.

**Adayları birleştirerek etiketlemek.** Birkaç farklı getiricinin (örneğin BM25 ve vektör araması) ilk sonuçları birleştirilir ve yalnızca bu adaylar etiketlenir. Bu yöntem, tek bir getiricinin sonuçlarından etiketlemenin yarattığı yanlılığı azaltır; ayrıntısı [Gömme değerlendirme](../16-embeddings-and-vector-databases/embedding-evaluation) sayfasında. Bedeli, hiçbir getiricinin bulamadığı ilgili parçaların etiketsiz kalmasıdır.

**LLM'e etiketletmek.** Her aday parça için bir LLM'e "bu parça soruyu cevaplamak için gerekli bilgiyi içeriyor mu?" diye sorulur. Bu, aslında [Bağlam ilgisi](./context-relevance) ölçüsünün etiket üretmek için kullanılmasıdır. Ucuz ve hızlıdır, ama hakemin hataları etiketlere geçer; bir örneklemi insanlara kontrol ettirin.

**Parça etiketi yerine referans cevap kullanmak.** RAGAS'ın LLM tabanlı bağlam duyarlılığı (Context Recall) ölçüsü parça kimliği istemez. Belgelerine göre (Aralık 2026'da açıldı) referans cevabı iddialara ayırır ve getirilen bağlamın bu iddialardan kaçını desteklediğine bakar: duyarlılık, bağlamın desteklediği referans iddialarının bütün referans iddialarına oranıdır. Bu ölçü parçalama değişikliklerinden etkilenmez, ama her soru için bir LLM çağrısı gerektirir ve iddiaların doğrulanmasındaki hatalar sonuca karışır. İddiaları bağlamla doğrulama işi [Dayanaklılık ve sadakat değerlendirmesi](./faithfulness-evaluation) sayfasında anlatılıyor.

RAGAS etiket kimlikleriyle çalışan ölçüleri de sunar. Aynı belgelere göre `IDBasedContextPrecision` ve `IDBasedContextRecall`, getirilen parça kimliklerini referans parça kimlikleriyle karşılaştırır ve hem metin hem tamsayı kimliklerle çalışır. `NonLLMContextRecall` ise kimlik yerine parça metinlerini metin benzerliği ölçüleriyle karşılaştırır. Bu ölçüler bu sayfada standart kütüphaneyle yazdığımız hesapların hazır biçimleridir.

## Tuzaklar ve güvenlik

::: warning Kopya parçalar haksız ceza yazar
Aynı metin koleksiyonda iki kez bulunabilir: bir belgenin iki sürümü, her sayfada tekrar eden bir dipnot ya da iki farklı yerde yayımlanmış aynı duyuru. Etiketlerde bu kopyalardan yalnızca biri ilgili diye işaretliyse, getirici öbürünü bulduğunda doğru sonuç hata sayılır. Kopyaları indekse almadan önce ayıklayın ([Belge tekilleştirme](./document-deduplication)) ya da etiketi kanıt metniyle tutun: kanıt metniyle eşleştirme, kanıtı taşıyan bütün kopyaları kendiliğinden ilgili sayar.
:::

::: warning Belge güncellenince etiketler eskir
Bir politika değiştiğinde eski kanıt metni yeni belgede bulunmaz ve o sorunun ilgili parçası kalmaz. Her değerlendirmeden önce, kanıtı hiçbir parçada bulunamayan soruları listeleyin ve bu soruların etiketlerini güncelleyin. Belgenin hangi sürümünün geçerli olduğu [Belge sürümleme](./document-versioning) sayfasında anlatılıyor.
:::

::: warning Getirme ayarlarını test kümesinde ezberlemek
k'yı, hibrit ağırlıkları ve eşikleri aynı küme üzerinde defalarca ayarlarsanız, ayarlar o kümenin sorularına uyar. Ayarı bir geliştirme kümesinde yapın, son ölçümü ayrı bir kümede alın.
:::

::: danger Değerlendirmeyi yetki filtresi olmadan çalıştırmak
Canlı sistemde getirici, her kullanıcıya yalnızca görmeye yetkili olduğu parçaları döndürür ([RAG'de üst veri filtreleme](./metadata-filtering), [Çok kiracılı RAG](./multi-tenant-rag)). Değerlendirme bu filtre olmadan, bütün indeksi gören bir yönetici hesabıyla çalıştırılırsa iki sorun çıkar. Ölçülen duyarlılık, kullanıcıların gerçekte gördüğünden yüksek olur, çünkü kullanıcının erişemeyeceği parçalar da isabet sayılır. Ayrıca değerlendirme kayıtlarına ve test kümesine başka kiracıların ya da gizli belgelerin parçaları girer ve bu kayıtlar çoğu zaman belgelerin kendisinden daha geniş bir ekiple paylaşılır. Her test sorusunu, belirli yetkileri olan bir test kullanıcısının kimliğiyle ve canlıdaki filtrelerle çalıştırın; kümeye, doğru sonucun "erişim yok" olduğu sorular ekleyerek filtrenin kendisini de sınayın; değerlendirme kayıtlarını kaynak belgelerle aynı erişim kurallarıyla saklayın. Böylece ölçtüğünüz şey gerçek kullanıcı deneyimi olur ve değerlendirme bir veri sızıntısı yoluna dönüşmez.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Getirme değerlendirmesi | Retrieval evaluation | Getirilen parça listesini etiketli ilgili parçalarla karşılaştırarak ölçmek. |
| İsabet oranı | Hit rate@k | İlk k sonuçta en az bir ilgili parça bulunan soruların oranı. |
| Duyarlılık | Recall@k | İlgili parçaların ilk k sonuç içindeki payı. |
| Kesinlik | Precision@k | İlk k sonucun ilgili olan payı. |
| Karşılıklı sıra ortalaması | Mean reciprocal rank (MRR) | İlk ilgili sonucun sırasının tersinin ortalaması. |
| nDCG | Normalized discounted cumulative gain | Dereceli ilgiyi sıraya göre indirimli toplayıp ideale bölen ölçü. |
| Parça düzeyinde ilgi | Chunk-level relevance | İlginin tek tek parçalar için etiketlenmesi. |
| Belge düzeyinde ilgi | Document-level relevance | İlginin bütün belge için etiketlenmesi. |
| Kanıt | Evidence | Cevabı taşıyan, etiket olarak saklanan metin parçası. |
| Duyarlılık tavanı | Recall ceiling | Getirmenin, sistemin bağlama dayalı doğru cevap oranına koyduğu üst sınır. |

## Özet

::: tip Özet
- Getirme değerlendirmesi, getirilen parça listesini test kümesindeki ilgili parçalarla karşılaştırır. İsabet oranı, recall@k, precision@k, MRR ve nDCG'nin ayrıntıları Bölüm 16'da.
- RAG'de listenin okuru LLM'dir ve ilk k parçanın hepsini görür; en önemli soru, gereken parçaların bağlama girip girmediğidir.
- İlgiyi bağlama giren birimin düzeyinde etiketleyin. Belge düzeyindeki etiket, cevabı taşımayan kardeş parçaları isabet sayar.
- Etiketi kanıt metni olarak saklayın ve ilgili kimlikleri o anki parçalamadan hesaplayın; kanıtı bölünen soruları ayrıca sayın.
- Cevapsız soruları getirme ölçülerinden ayırın, MRR'ı k ile kesin, çok parçalı sorularda duyarlılığa bakın.
- k'yı duyarlılık eğrisinin yataylaştığı yere ve token bütçesine göre seçin. Getirmenin isabet oranı, bağlama dayalı doğru cevap oranının tavanıdır.
- Değerlendirmeyi canlıdaki yetki filtreleriyle çalıştırın; aksi halde duyarlılık şişer ve kayıtlar veri sızdırır.
:::

## Kaynaklar

- [RAGAS belgeleri: Context Recall](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/)
- [RAGAS belgeleri: Context Precision](https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_precision/)
- [Barnett ve arkadaşları (2024): Seven Failure Points When Engineering a Retrieval Augmented Generation System (arXiv)](https://arxiv.org/abs/2401.05856)
