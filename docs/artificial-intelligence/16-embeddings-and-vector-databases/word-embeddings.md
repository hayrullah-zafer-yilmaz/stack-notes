---
title: Sözcük gömme vektörleri (Word Embeddings)
description: Sözcük gömme vektörlerinin fikri, word2vec'in skip-gram ve CBOW mimarileri ve negatif örnekleme, eş geçme sayımlarıyla benzerlik, GloVe'un eş geçme oranları, fastText'in karakter n-gram'ları ve Türkçe biçimbilimine uygunluğu, kral - erkek + kadın benzetmesi, toplumsal yanlılıklar, çok anlamlılık sınırı ve Python örnekleri.
---

# Sözcük gömme vektörleri (Word Embeddings)

2013'te yayımlanan word2vec, "bir sözcüğü birkaç yüz sayıyla temsil edersek, anlam bu sayılara kendiliğinden yerleşir mi?" sorusuna şaşırtıcı bir cevap verdi: evet, hem de "kral - erkek + kadın ≈ kraliçe" gibi bir hesabı mümkün kılacak kadar. Bu sayfada sözcük gömme vektörlerinin üç ünlü yöntemini (word2vec, GloVe, fastText) göreceksiniz: nasıl eğitildiklerini, neyi iyi yaptıklarını ve bugün neden tek başlarına yetmediklerini.

::: info Bu konuda
- Fikir: bir sözcüğü komşularından tanımak
- word2vec: skip-gram ve CBOW
- Eş geçme sayımları ve GloVe
- fastText: sözcüğün parçaları ve Türkçe
- Benzetme aritmetiği: kral - erkek + kadın
- Yanlılıklar
- Çok anlamlılık ve diğer sınırlar
:::

## Fikir: bir sözcüğü komşularından tanımak

"Dün akşam bir fincan **xyz** içtim, sıcaktı" cümlesini okuyan biri, "xyz" sözcüğünü hiç görmemiş olsa da onun bir içecek olduğunu, büyük olasılıkla çay ya da kahveye benzer bir şey olduğunu tahmin eder. Bir sözcüğün anlamı hakkında birlikte geçtiği sözcükler çok şey söyler. Bu gözleme dağılımsal hipotez (**distributional hypothesis**) denir ve [Anlamsal temsiller](./semantic-representations) konusunda ayrıntılı anlatılır.

Sözcük gömme vektörleri (**word embeddings**) bu fikri bir eğitim görevine çevirir. Her sözcüğe rastgele bir vektör verilir. Sonra bir model, büyük bir metin derleminde sözcüklerin komşularını tahmin etmeye çalışır. Tahmin hataları vektörleri küçük adımlarla değiştirir. Benzer komşulara sahip sözcüklerin vektörleri, sonunda benzer değerlere doğru itilir.

Sonuç, sözlükteki her sözcük için sabit bir vektör içeren bir tablodur. Bir sözcüğün vektörünü bulmak, [Token gömme vektörleri](./token-embeddings) konusundaki gömme tablosunda olduğu gibi bir satıra bakmaktır. Fark, bu tablonun tek başına bir ürün olmasıdır: eğitimden sonra tablo alınır ve başka işlerde kullanılır.

::: tip Akılda tutun
Sözcük gömme vektörleri, "benzer komşulara sahip sözcükler benzer anlamlıdır" fikrini bir tahmin görevine çevirerek öğrenilir. Sonuç, her sözcüğe sabit bir vektör veren bir tablodur.
:::

## word2vec: skip-gram ve CBOW

Tomas Mikolov ve Google'daki arkadaşları Ocak 2013'te "Efficient Estimation of Word Representations in Vector Space" makalesini yayımladı. Makale iki basit mimari önerdi:

- **CBOW** (**Continuous Bag-of-Words**, sürekli sözcük torbası): Bir sözcüğü, etrafındaki sözcüklerden tahmin eder. "sıcak bir ___ içtim" boşluğuna ne gelir? Makaledeki deneyde dört önceki ve dört sonraki sözcük kullanıldı.
- **Skip-gram** (**Continuous Skip-gram**): Tersini yapar. Ortadaki sözcükten, etrafındaki sözcükleri tahmin eder. "çay" sözcüğünün yakınında hangi sözcükler geçer?

<VecSkipgramCbowDiagram />

Makaleye göre bu modellerle, 1,6 milyar sözcüklük bir veri kümesinden yüksek kaliteli sözcük vektörleri bir günden kısa sürede öğrenilebiliyordu. O yıllarda daha karmaşık sinir ağlarıyla aynı iş çok daha uzun sürüyordu. Hızın sırrı, modelin çok basit olmasıydı: gizli katman yoktur, vektörler doğrudan tahmin için kullanılır.

Eğitim verisi, metnin kendisinden üretilir. Aşağıdaki kod, tek bir cümleden skip-gram ve CBOW eğitim örneklerini çıkarır. Pencere (**window**) boyutu 2'dir: her sözcüğün iki solundaki ve iki sağındaki sözcükler onun bağlamıdır.

```python
cumle = "sabah sıcak bir çay içtim".split()
PENCERE = 2

skipgram = []
cbow = []
for i, merkez in enumerate(cumle):
    baglam = [cumle[j] for j in range(max(0, i - PENCERE), min(len(cumle), i + PENCERE + 1)) if j != i]
    skipgram += [(merkez, b) for b in baglam]
    cbow.append((baglam, merkez))

print(len(skipgram), "skip-gram çifti")
print("merkez 'çay':", [c for c in skipgram if c[0] == "çay"])
print("CBOW örneği:", cbow[3])
```

```text
14 skip-gram çifti
merkez 'çay': [('çay', 'sıcak'), ('çay', 'bir'), ('çay', 'içtim')]
CBOW örneği: (['sıcak', 'bir', 'içtim'], 'çay')
```

Döngü her sözcüğü sırayla merkez yapar. `range(max(0, i - PENCERE), min(len(cumle), i + PENCERE + 1))` merkezin iki solundan iki sağına kadar olan konumları verir; `max` ve `min` cümlenin başını ve sonunu aşmamak içindir. `j != i` merkezin kendisini atar.

- Skip-gram her bağlam sözcüğü için ayrı bir `(merkez, bağlam)` çifti üretir. Model "çay" girdisini gördüğünde "sıcak", "bir" ve "içtim" sözcüklerine yüksek olasılık vermeyi öğrenir. Beş sözcüklük tek bir cümleden 14 çift çıktı; milyarlarca sözcüklük bir derlemden milyarlarca çift çıkar.
- CBOW her merkez için tek bir örnek üretir: bağlam sözcüklerinden merkezi tahmin etmek. Bağlam vektörlerinin ortalaması alınır; sıraları önemsenmez, adındaki "sözcük torbası" buradan gelir.

Aynı yılın sonunda yayımlanan ikinci makale ("Distributed Representations of Words and Phrases and their Compositionality", Mikolov ve arkadaşları, 2013) eğitimi hızlandıran iki fikir ekledi. **Negatif örnekleme** (**negative sampling**): model, her doğru `(merkez, bağlam)` çiftini birkaç rastgele "gürültü" sözcüğünden ayırt etmeyi öğrenir; sözlükteki bütün sözcükler için olasılık hesaplamak gerekmez. Makale küçük veri kümeleri için 5–20, büyükler için 2–5 negatif örnek önerir. **Sık sözcükleri seyreltme** (**subsampling**): "ve", "bir" gibi çok sık sözcükler eğitimde rastgele atlanır; bu hem eğitimi hızlandırır hem de nadir sözcüklerin vektörlerini iyileştirir.

::: tip Akılda tutun
word2vec'in iki mimarisi vardır: CBOW bağlamdan merkezi, skip-gram merkezden bağlamı tahmin eder. Eğitim verisi, metnin içinden kayan bir pencereyle üretilir.
:::

## Eş geçme sayımları ve GloVe

word2vec metni pencere pencere dolaşır. Aynı bilgiye başka bir yoldan da ulaşılabilir: önce bütün derlemde hangi sözcüğün hangisiyle kaç kez yan yana geçtiği sayılır. Bu sayılardan oluşan tabloya eş geçme matrisi (**co-occurrence matrix**) denir.

Aşağıdaki kod altı cümlelik bir derlemde eş geçmeleri sayar ve sözcükleri bu sayılarla karşılaştırır:

```python
import math
from collections import Counter, defaultdict

derlem = [
    "sabah sıcak çay içtim",
    "sabah sıcak kahve içtim",
    "fincan ile çay içtim",
    "fincan ile kahve içtim",
    "sabah otobüs gecikti",
    "otobüs durağı kalabalık",
]
PENCERE = 2
eslesme = defaultdict(Counter)
for satir in derlem:
    s = satir.split()
    for i, merkez in enumerate(s):
        for j in range(max(0, i - PENCERE), min(len(s), i + PENCERE + 1)):
            if j != i:
                eslesme[merkez][s[j]] += 1

print("çay   :", dict(eslesme["çay"]))
print("kahve :", dict(eslesme["kahve"]))


def kosinus(a, b):
    nokta = sum(a[k] * b[k] for k in a if k in b)
    return nokta / (math.sqrt(sum(v * v for v in a.values())) * math.sqrt(sum(v * v for v in b.values())))


print("çay~kahve :", round(kosinus(eslesme["çay"], eslesme["kahve"]), 2))
print("çay~otobüs:", round(kosinus(eslesme["çay"], eslesme["otobüs"]), 2))
```

```text
çay   : {'sabah': 1, 'sıcak': 1, 'içtim': 2, 'fincan': 1, 'ile': 1}
kahve : {'sabah': 1, 'sıcak': 1, 'içtim': 2, 'fincan': 1, 'ile': 1}
çay~kahve : 1.0
çay~otobüs: 0.18
```

`defaultdict(Counter)` her yeni sözcük için kendiliğinden boş bir sayaç açan bir sözlüktür. İç içe döngüler, her merkez sözcük için penceredeki komşuları sayar. Sonuçta her sözcüğün bir "komşu profili" olur; bu profil, [Seyrek gömme vektörleri](./sparse-embeddings) konusundaki gibi bir `{sözcük: sayı}` seyrek vektörüdür. `kosinus` iki profili kosinüs benzerliğiyle karşılaştırır ([Kosinüs benzerliği](./cosine-similarity)).

"çay" ile "kahve" bu derlemde **hiç yan yana geçmedi**, ama komşu profilleri birebir aynı: ikisi de "sabah", "sıcak", "fincan", "ile" ve "içtim" ile geçiyor. Benzerlikleri 1,0 çıktı. "otobüs" ile tek ortak komşuları "sabah" olduğu için benzerlik düşük. Bu, dağılımsal hipotezin en çıplak halidir: iki sözcüğü benzer yapan, birbirleriyle değil, aynı sözcüklerle geçmeleridir.

Bu ham sayım vektörlerinin sorunu, sözlük boyutunda ve seyrek olmalarıdır. GloVe (**Global Vectors**), Stanford'dan Jeffrey Pennington, Richard Socher ve Christopher Manning'in 2014'te EMNLP konferansında yayımladığı yöntemdir ve eş geçme matrisini kısa, yoğun vektörlere sıkıştırır. Wikipedia'daki GloVe maddesinin özetine göre model, iki sözcük vektörünün nokta çarpımı (artı iki sapma terimi) eş geçme olasılığının logaritmasına yaklaşacak biçimde eğitilir; çok seyrek eş geçmelerin gürültüsünü azaltmak için her çift, eş geçme sayısına göre ağırlıklandırılır.

GloVe'un çıkış noktası, tek tek olasılıkların değil, olasılık **oranlarının** anlam taşımasıdır. Makaledeki ünlü örnek, 6 milyar token'lık bir derlemde "ice" (buz) ve "steam" (buhar) sözcükleridir:

| k | P(k \| ice) | P(k \| steam) | Oran |
| --- | --- | --- | --- |
| solid (katı) | 1,9 × 10⁻⁴ | 2,2 × 10⁻⁵ | 8,9 |
| gas (gaz) | 6,6 × 10⁻⁵ | 7,8 × 10⁻⁴ | 0,085 |
| water (su) | 3,0 × 10⁻³ | 2,2 × 10⁻³ | 1,36 |
| fashion (moda) | 1,7 × 10⁻⁵ | 1,8 × 10⁻⁵ | 0,96 |

`P(k | ice)`, "ice" geçtiğinde yanında k sözcüğünün geçme olasılığıdır. "water" iki sözcükle de sık geçer, "fashion" ikisiyle de nadir; oranları 1'e yakındır ve buz ile buharı ayırt etmez. "solid" ise buzla, "gas" buharla çok daha sık geçer; oranlar 1'den çok uzaktır. Ayırt edici bilgi bu oranlardadır ve GloVe vektörleri bu oranları yakalayacak biçimde eğitilir.

GloVe'un hazır vektörleri hala yayımlanıyor: projenin GitHub sayfasında (2026) 2014 tarihli Wikipedia ve Common Crawl vektörlerinin yanında, 2024'te eğitilmiş yeni vektörler de bulunuyor. Hepsi İngilizce derlemlerle eğitilmiştir.

::: tip Akılda tutun
GloVe, bütün derlemin eş geçme sayımlarından yola çıkar ve bu sayımları kısa yoğun vektörlere sıkıştırır. Anlam, eş geçme olasılıklarının oranlarında saklıdır.
:::

## fastText: sözcüğün parçaları ve Türkçe

word2vec ve GloVe her sözcüğe ayrı bir vektör verir. "ev", "evler", "evlerimiz" ve "evlerimizden" dört ayrı satırdır ve aralarında hiçbir paylaşılan bilgi yoktur. Eğitimde hiç görülmemiş "evlerimizdeki" sözcüğünün ise hiç vektörü yoktur. Türkçe gibi bir kökten yüzlerce biçim türeten dillerde bu çok büyük bir sorundur: biçimlerin çoğu derlemde ya hiç ya da çok az geçer.

Piotr Bojanowski, Edouard Grave, Armand Joulin ve Tomas Mikolov'un "Enriching Word Vectors with Subword Information" makalesi (arXiv'de 2016, TACL dergisinde 2017) bu sorunu çözen fastText yöntemini anlattı. Fikir basittir: her sözcük, karakter n-gram'larından (**character n-grams**), yani art arda gelen n harflik parçalarından oluşan bir torba olarak temsil edilir.

- Sözcüğün başına `<`, sonuna `>` eklenir. Böylece ön ekler ve son ekler ayırt edilir.
- Makalede 3 ile 6 harf arasındaki bütün n-gram'lar alınır. Makaledeki örnek "where" sözcüğünün 3-gram'larıdır: `<wh`, `whe`, `her`, `ere`, `re>`. Sözcüğün tamamı da `<where>` olarak ayrıca eklenir.
- Her n-gram'ın bir vektörü vardır. Sözcüğün vektörü, n-gram vektörlerinin toplamıdır.
- Eğitimde görülmemiş bir sözcüğün vektörü de, n-gram vektörlerinin toplamıyla bulunur.

Bellek sınırlı kalsın diye n-gram'lar bir özetleme (**hashing**) fonksiyonuyla yaklaşık 2 milyon kovaya dağıtılır; aynı kovaya düşen n-gram'lar aynı vektörü paylaşır.

```python
def ngramlar(sozcuk, en_az=3, en_cok=6):
    s = f"<{sozcuk}>"
    parcalar = {s[i:i + n] for n in range(en_az, en_cok + 1) for i in range(len(s) - n + 1)}
    parcalar.add(s)
    return parcalar


print(sorted(ngramlar("ev"), key=len))
print(sorted(g for g in ngramlar("evler") if len(g) == 3))

bilinen = ngramlar("evlerimizden")
yeni = ngramlar("evlerimizdeki")
ortak = bilinen & yeni
print(len(bilinen), len(yeni), len(ortak))
print(sorted(g for g in ortak if len(g) == 6))
```

```text
['<ev', 'ev>', '<ev>']
['<ev', 'er>', 'evl', 'ler', 'vle']
43 47 34
['<evler', 'erimiz', 'evleri', 'imizde', 'lerimi', 'rimizd', 'vlerim']
```

`ngramlar` sözcüğe sınır işaretlerini ekler, sonra her uzunluk (`n`) ve her başlangıç noktası (`i`) için bir dilim alır. Sonuç bir kümedir, böylece tekrar eden parçalar bir kez sayılır. En sonda sözcüğün tamamı eklenir.

- "ev" çok kısa olduğu için yalnızca üç parçası var: `<ev`, `ev>` ve sözcüğün kendisi `<ev>`.
- "evler"in 3-gram'ları arasında `<ev` (sözcük "ev" ile başlıyor) ve `er>` (sözcük "er" ile bitiyor) var. Sınır işaretleri, "ev" ile başlamayı sözcüğün ortasında geçen bir "ev"den ayırır.
- Asıl önemli satır üçüncüsü: eğitimde görülmüş "evlerimizden" (43 parça) ile hiç görülmemiş "evlerimizdeki" (47 parça) 34 parçayı paylaşıyor. `<evler`, `erimiz`, `imizde` gibi parçalar iki sözcükte de var. "evlerimizdeki"nin vektörü bu parçaların vektörlerinin toplamı olacağı için, "evlerimizden"e yakın düşer.

<VecFasttextNgramDiagram />

Makale Türkçeyi biçimbilimsel olarak zengin dillere bir örnek olarak anar, ama değerlendirilen dokuz dil arasında Türkçe yoktur (Arapça, Çekçe, Almanca, İngilizce, İspanyolca, Fransızca, İtalyanca, Rumence ve Rusça). Yazarlar en büyük kazançları Arapça, Almanca ve Rusça gibi biçimbilimi zengin dillerde gördüklerini bildirir. Türkçenin eklemeli yapısı da aynı nedenle alt sözcük bilgisinden yararlanmaya çok uygundur. Bugünkü LLM'lerin alt sözcük token'ları kullanması da aynı sorunun başka bir çözümüdür ([Tokenizasyon hattı](../10-large-language-models/tokenization-pipeline)).

::: tip Akılda tutun
fastText bir sözcüğü 3–6 harflik parçalarının toplamı olarak temsil eder. Aynı kökü ve ekleri paylaşan sözcükler parça paylaştığı için yakın düşer; görülmemiş sözcüklere de vektör üretilebilir. Türkçe gibi eklemeli dillerde bu büyük bir avantajdır.
:::

## Benzetme aritmetiği: kral - erkek + kadın

word2vec makalesinin en çok bilinen bulgusu, vektörler arasındaki farkların anlamlı ilişkileri taşıyabilmesidir. Makaleye göre `vector("King") - vector("Man") + vector("Woman")` hesabının sonucu, en çok "Queen" (kraliçe) vektörüne yakındır. Aynı makale "Fransa'nın Paris'e olduğu gibi Almanya da Berlin'e" türünden ilişkileri de örnek verir.

Makale bu yeteneği ölçmek için 8.869 anlamsal ve 10.675 sözdizimsel sorudan oluşan bir test kümesi hazırladı. Her soruda `X = vector(b) - vector(a) + vector(c)` hesaplanır, X'e kosinüs benzerliğiyle en yakın sözcük cevap olarak alınır ve **sorudaki sözcükler bu aramada dışarıda bırakılır**. Bu son kural önemlidir; aşağıda nedenini göreceksiniz.

Fikri elle seçilmiş üç boyutlu vektörlerle deneyelim. Boyutları "kraliyet", "erkeklik" ve "yetişkinlik" diye düşünebilirsiniz:

```python
import math

vektorler = {
    "kral":    [0.95, 0.90, 0.70],
    "kraliçe": [0.95, 0.10, 0.70],
    "erkek":   [0.05, 0.90, 0.60],
    "kadın":   [0.05, 0.10, 0.60],
    "prens":   [0.90, 0.90, 0.20],
    "prenses": [0.90, 0.10, 0.20],
    "masa":    [0.00, 0.50, 0.00],
}


def kosinus(a, b):
    nokta = sum(x * y for x, y in zip(a, b))
    return nokta / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


def benzetme(a, b, c):
    hedef = [x - y + z for x, y, z in zip(vektorler[a], vektorler[b], vektorler[c])]
    adaylar = [(round(kosinus(hedef, v), 3), s) for s, v in vektorler.items() if s not in (a, b, c)]
    return [round(x, 2) for x in hedef], sorted(adaylar, reverse=True)[:2]


print(benzetme("kral", "erkek", "kadın"))
print(benzetme("prenses", "kadın", "erkek"))
```

```text
([0.95, 0.1, 0.7], [(1.0, 'kraliçe'), (0.915, 'prenses')])
([0.9, 0.9, 0.2], [(1.0, 'prens'), (0.944, 'kral')])
```

`benzetme(a, b, c)` fonksiyonu "a'dan b'yi çıkar, c'yi ekle" hesabını boyut boyut yapar. Sonra sorudaki üç sözcük dışındaki her sözcüğün hedefe kosinüs benzerliğini hesaplar ve en benzer ikisini döndürür.

"kral - erkek + kadın" hesabını elle izleyin. Kraliyet boyutu: 0,95 - 0,05 + 0,05 = 0,95. Erkeklik boyutu: 0,90 - 0,90 + 0,10 = 0,10. Yetişkinlik boyutu: 0,70 - 0,60 + 0,60 = 0,70. Sonuç `[0.95, 0.10, 0.70]`, yani tam olarak "kraliçe"nin vektörü. "erkek"ten "kadın"a giden fark (erkeklik boyutunda -0,8) bir yön gibi davranıyor; bu yönü "kral"a eklemek "kraliçe"ye götürüyor.

<VecAnalogyDiagram />

Bizim örneğimizde sonuç kusursuz çıktı, çünkü vektörleri bu iş için elle seçtik. Gerçek vektörlerde ilişki yaklaşıktır. Makalede 783 milyon sözcükle eğitilmiş 300 boyutlu skip-gram modeli anlamsal sorularda %50,0, sözdizimsel sorularda %55,9 doğruluğa ulaştı. Yani sorulardan yaklaşık yarısında tam doğru sözcük ilk sırada çıktı.

::: warning Sorudaki sözcükleri dışarıda bırakmanın etkisi
word2vec'in, gensim kütüphanesinin ve Bolukbasi ve arkadaşlarının kodu, benzetme sorusundaki sözcüklerin cevap olarak dönmesine izin vermez. Malvina Nissim, Rik van Noord ve Rob van der Goot'un 2019'da yayımladığı "Fair is Better than Sensational" çalışması bu kısıtı kaldırdı. Google benzetme testinde 3CosAdd yönteminin (yukarıdaki çıkar-ekle hesabı) doğruluğu 0,74'ten 0,21'e düştü, çünkü cevap olarak çoğu zaman sorudaki sözcüklerden biri dönüyordu. "man : doctor :: woman : ?" sorusunda kısıtlı kod "nurse" (hemşire) gibi cevaplar verirken, kısıtsız hesap "doctor" (doktor) cevabını verdi. Benzetme aritmetiğini, vektörlerin her ilişkiyi düzgün bir yön olarak taşıdığının kanıtı olarak değil, ilginç ama sınırlı bir gözlem olarak görün.
:::

::: tip Akılda tutun
Sözcük vektörleri arasındaki farklar bazen anlamlı yönler taşır: "erkek → kadın" farkı "kral"a eklenince "kraliçe"ye yaklaşılır. Bu ilişkiler yaklaşıktır ve ölçülürken sorudaki sözcükler aramadan çıkarılır.
:::

## Yanlılıklar

Sözcük vektörleri, eğitildikleri metinlerdeki kalıpları öğrenir; bu kalıplar toplumsal kalıp yargıları da içerir. Tolga Bolukbasi ve arkadaşlarının 2016'da yayımladığı "Man is to Computer Programmer as Woman is to Homemaker?" makalesi bunu çarpıcı biçimde gösterdi. Google News metinleriyle eğitilmiş, yaklaşık 3 milyon sözcük ve ifade içeren 300 boyutlu word2vec vektörlerinde benzetme aritmetiği şu sonuçları verdi:

- "man" (erkek) "computer programmer" (bilgisayar programcısı) ise "woman" (kadın) → "homemaker" (ev hanımı)
- "father" (baba) "doctor" (doktor) ise "mother" (anne) → "nurse" (hemşire)

Yazarlar cinsiyeti vektör uzayında bir yön olarak tanımladı (she - he gibi birkaç cinsiyet çiftinin farklarından) ve cinsiyetle ilgisi olmaması gereken sözcüklerin bu yöndeki bileşenini silen bir "yanlılık giderme" (**debiasing**) yöntemi önerdi.

Ancak Hila Gonen ve Yoav Goldberg'in 2019'da NAACL'de yayımladığı "Lipstick on a Pig" makalesi, bu yöntemlerin yanlılığı büyük ölçüde **gizlediğini** ama gidermediğini gösterdi: cinsiyet bilgisi, "nötrleştirilmiş" sözcüklerin birbirine olan uzaklıklarında kalıyor ve geri kazanılabiliyordu.

::: danger Gömme vektörlerindeki yanlılık gerçek kararlara taşınabilir
Gömme vektörlerine dayanan bir sistem, eğitim verisindeki kalıp yargıları kendi kararlarına taşıyabilir. Örneğin özgeçmiş ile iş ilanı arasındaki benzerliğe bakan bir eşleştirme sistemi, "mühendis" ilanlarını erkek adlarına, "hemşire" ilanlarını kadın adlarına daha yakın bulabilir. Gömme vektörlerini insanlar hakkında karar veren sistemlerde kullanıyorsanız, sonuçları farklı gruplar için ayrı ayrı ölçün. Basit bir "yanlılık giderme" adımının sorunu çözdüğünü varsaymayın.
:::

## Çok anlamlılık ve diğer sınırlar

Sözcük gömme vektörleri bugün çoğu işte daha yeni yöntemlere bıraktı yerini. Temel sınırları şunlardır:

- **Her sözcüğe tek vektör.** "yüz" sözcüğünün sayı, organ ve eylem anlamları tek bir vektörde karışır. Vektör, derlemde en sık kullanılan anlamlara doğru çekilir ve hiçbir anlamı tam temsil etmez. [Token gömme vektörleri](./token-embeddings) konusundaki sabit gömme tablosuyla aynı sorundur.
- **Bağlam yok.** "çay" sözcüğü "bir bardak çay içtim" ile "çayın kenarında yürüdük" (küçük akarsu) cümlelerinde aynı vektörü alır. Bağlama göre değişen vektörler Transformer modelleriyle geldi ([BERT mimarisi](../10-large-language-models/bert-architecture)).
- **Cümle düzeyinde zayıf.** Bir cümlenin sözcük vektörlerinin ortalaması basit bir cümle vektörü verir. Sentence-BERT makalesi (2019) bu ortalamanın, ham BERT vektörlerinden bile daha iyi olduğunu ama özel eğitilmiş cümle modellerinin çok gerisinde kaldığını gösterdi; bkz. [Cümle gömme vektörleri](./sentence-embeddings).
- **Olumsuzluk ve zıt anlam.** "iyi" ve "kötü" çok benzer bağlamlarda geçer ("film çok ___ idi"). Bu yüzden dağılımsal yöntemlerde zıt anlamlı sözcüklerin vektörleri çoğu zaman birbirine yakın düşer.

Sözcük vektörleri yine de değerlidir: küçük, hızlı ve eğitmesi ucuzdur. Az kaynaklı diller, gömülü cihazlar ya da büyük modellerin gereksiz olduğu basit işler için hala iyi bir seçenektir.

::: warning Zıt anlamlıları "benzer" bulmak
Sözcük vektörleriyle bir eşanlamlı önerici yazarsanız, "sıcak" için "soğuk", "artış" için "azalış" önerebilir; dağılımsal yöntemler için bu sözcükler aynı bağlamlarda geçen "benzer" sözcüklerdir. Eşanlamlılık gerçekten önemliyse sonuçları bir sözlükle ya da elle denetleyin.
:::

::: tip Akılda tutun
Sözcük gömme vektörleri her sözcüğe bağlamdan bağımsız tek bir vektör verir. Çok anlamlılığı, bağlamı ve cümle anlamını taşıyamazlar; bu sınırlar bağlama duyarlı ve cümle düzeyinde eğitilmiş modellerin doğmasına yol açtı.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Sözcük gömme vektörü | Word embedding | Bir sözcüğü temsil eden, bağlamdan bağımsız öğrenilmiş vektör. |
| Dağılımsal hipotez | Distributional hypothesis | Benzer bağlamlarda geçen sözcüklerin benzer anlamlı olduğu fikri. |
| Skip-gram | Skip-gram | Merkez sözcükten bağlam sözcüklerini tahmin eden word2vec mimarisi. |
| Sürekli sözcük torbası | Continuous bag-of-words (CBOW) | Bağlam sözcüklerinden merkez sözcüğü tahmin eden word2vec mimarisi. |
| Pencere | Window | Bir sözcüğün bağlamı sayılan sağındaki ve solundaki sözcük sayısı. |
| Negatif örnekleme | Negative sampling | Doğru çifti birkaç rastgele gürültü sözcüğünden ayırt etmeyi öğreterek eğitimi hızlandırma. |
| Eş geçme matrisi | Co-occurrence matrix | Hangi sözcüğün hangisiyle kaç kez yan yana geçtiğini tutan tablo. |
| Karakter n-gram'ı | Character n-gram | Bir sözcükteki art arda n harflik parça. |
| Benzetme | Analogy | "a'nın b'ye olduğu gibi c de ?'ye" biçimindeki ilişki sorusu. |
| Yanlılık giderme | Debiasing | Vektörlerden istenmeyen toplumsal ilişkileri çıkarma girişimi. |

## Özet

::: tip Özet
- Sözcük gömme vektörleri, benzer komşulara sahip sözcüklerin benzer olduğu fikriyle, bir tahmin görevinden öğrenilir ve her sözcüğe sabit bir vektör verir.
- word2vec (Mikolov ve arkadaşları, 2013) iki mimari önerdi: CBOW bağlamdan merkezi, skip-gram merkezden bağlamı tahmin eder. Negatif örnekleme ve sık sözcükleri seyreltme eğitimi hızlandırdı.
- GloVe (Pennington, Socher ve Manning, 2014) bütün derlemin eş geçme sayımlarını kısa vektörlere sıkıştırır; anlam, eş geçme olasılıklarının oranlarındadır.
- fastText (Bojanowski ve arkadaşları, 2017) sözcüğü 3–6 harflik parçalarının toplamı olarak temsil eder; görülmemiş sözcüklere vektör üretir ve Türkçe gibi eklemeli dillere uygundur.
- "kral - erkek + kadın ≈ kraliçe" türü benzetmeler yaklaşık çalışır; ölçümde sorudaki sözcükler aramadan çıkarılır.
- Sözcük vektörleri toplumsal yanlılıkları öğrenir; basit yanlılık giderme yöntemleri bunları yalnızca gizleyebilir.
- Her sözcüğe tek vektör verdikleri için çok anlamlılığı ve bağlamı taşıyamazlar; zıt anlamlılar da yakın düşebilir.
:::

## Kaynaklar

- [Mikolov ve arkadaşları (2013): Efficient Estimation of Word Representations in Vector Space (arXiv)](https://arxiv.org/abs/1301.3781)
- [Mikolov ve arkadaşları (2013): Distributed Representations of Words and Phrases and their Compositionality (arXiv)](https://arxiv.org/abs/1310.4546)
- [Pennington, Socher ve Manning (2014): GloVe: Global Vectors for Word Representation (ACL Anthology)](https://aclanthology.org/D14-1162/)
- [Wikipedia: GloVe](https://en.wikipedia.org/wiki/GloVe)
- [stanfordnlp/GloVe (GitHub)](https://github.com/stanfordnlp/GloVe)
- [Bojanowski ve arkadaşları (2016/2017): Enriching Word Vectors with Subword Information (arXiv)](https://arxiv.org/abs/1607.04606)
- [Bolukbasi ve arkadaşları (2016): Man is to Computer Programmer as Woman is to Homemaker? Debiasing Word Embeddings (arXiv)](https://arxiv.org/abs/1607.06520)
- [Nissim, van Noord ve van der Goot (2019): Fair is Better than Sensational: Man is to Doctor as Woman is to Doctor (arXiv)](https://arxiv.org/abs/1905.09866)
- [Gonen ve Goldberg (2019): Lipstick on a Pig: Debiasing Methods Cover up Systematic Gender Biases in Word Embeddings But do not Remove Them (arXiv)](https://arxiv.org/abs/1903.03862)
