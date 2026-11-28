---
title: Geç parçalama (Late Chunking)
description: Geç parçalamanın RAG hattındaki yeri, token vektörlerinden ortalama havuzlamayla parça vektörü üretmek, karakter sınırlarını token aralıklarına çevirmek ve özel token'lar, elle yazılmış token vektörleri ve oyuncak bir kodlayıcıyla olağan ve geç parçalamayı karşılaştırmak, uzun belgeler için örtüşmeli makro parçalar, Günther ve arkadaşlarının (2024) sonuçları, bağlamsal parçalamayla karşılaştırma, güncelleme ve dağıtım üzerindeki etkileri, tuzaklar ve erişim sınırları.
---

# Geç parçalama (Late Chunking)

Olağan parçalamada her parça gömme modeline tek başına girer; model parçanın dışında ne yazdığını hiç görmez. Geç parçalama sırayı tersine çevirir: önce belgenin tamamı modelden bir kez geçirilir ve her token'ın vektörü bütün belgeyi görerek oluşur, parça sınırları ancak bundan sonra uygulanır. Bu sayfada yöntemin içini adım adım kuracak, elle yazılmış token vektörleriyle bir benzetim yapacak ve yöntemin bir RAG hattında indekslemeyi, güncellemeyi ve dağıtımı nasıl değiştirdiğini göreceksiniz.

::: info Bu konuda
- Hatırlatma: olağan parçalamanın bağlam kaybı
- Token vektörlerinden parça vektörüne: ortalama havuzlama
- Karakter sınırlarını token aralıklarına çevirmek
- Benzetim: olağan ve geç parçalama yan yana
- Modelin penceresinden uzun belgeler: makro parçalar
- Makalenin sonuçları ve bağlamsal parçalamayla karşılaştırma
- RAG hattına etkileri: güncelleme, BM25, üretim ve dağıtım
- Tuzaklar ve güvenlik
:::

## Hatırlatma: olağan parçalamanın bağlam kaybı

Geç parçalama (**late chunking**) fikri, [Belge gömme vektörleri](../16-embeddings-and-vector-databases/document-embeddings) sayfasının "Geç parçalama" bölümünde kısaca anlatıldı: "Its more than 3.85 million inhabitants" cümlesi tek başına kodlanınca "its" sözcüğünün Berlin'i gösterdiğini vektör bilmez. [Bağlamsal parçalama](./contextual-chunking) sayfasında aynı sorunu metin ekleyerek çözdük: parçanın başına belge başlığı, bölüm yolu ya da bir LLM'in yazdığı cümle konuyordu. Geç parçalama metne hiçbir şey eklemez. Bağlamı, gömme modelinin kendi içinde, token vektörleri oluşurken taşır.

Bunun nasıl olduğunu görmek için gömme modelinin içine biraz daha yakından bakmak gerekiyor.

## Token vektörlerinden parça vektörüne

Bir metin gömme modeli metni token'lara böler, her token için bir vektör üretir ve bu vektörleri tek bir vektörde toplar. Transformer katmanlarında her token diğer token'lara bakar; son katmandan çıkan token vektörleri bu yüzden bağlama duyarlıdır ([Token gömme vektörleri](../16-embeddings-and-vector-databases/token-embeddings)). BERT gibi kodlayıcılarda bu bakış iki yönlüdür: bir token kendinden önceki ve sonraki bütün token'ları görür ([BERT mimarisi](../10-large-language-models/bert-architecture)).

Token vektörlerini tek bir vektörde toplamaya havuzlama (**pooling**) denir. En yaygın yolu ortalama havuzlamadır (**mean pooling**): bütün token vektörlerinin boyut boyut ortalaması alınır. Bazı modeller ortalama yerine yalnızca başa eklenen özel `[CLS]` token'ının vektörünü kullanır.

İki yöntemin farkı, havuzlamanın neye uygulandığındadır:

1. **Olağan (erken) parçalama:** Metin önce parçalara bölünür. Her parça modelden ayrı geçer ve kendi token vektörlerinin ortalaması alınır. Parça 3'teki bir token, parça 1'i hiç görmez.
2. **Geç parçalama:** Metnin tamamı modelden bir kez geçer. Her token vektörü bütün metni görerek oluşur. Sonra bu vektörler parça sınırlarına göre gruplanır ve her grubun ortalaması alınır.

Parça sınırları iki yöntemde de aynıdır ve bir parçalama yönteminden gelir: sabit boyut, cümle, anlamsal ya da [Hiyerarşik parçalama](./hierarchical-chunking). Jina AI'dan Han Xiao'nun 3 Ekim 2024 tarihli yazısı bunu açıkça vurgular: geç parçalama bir bölme yöntemi değildir; sınırları yine bir yöntemle bulmanız gerekir, yalnızca sınırların kullanıldığı an değişir.

::: tip Akılda tutun
Geç parçalamada sınırlar aynıdır, değişen yalnızca sıradır: önce bütün metin kodlanır, sonra her parçanın aralığındaki token vektörlerinin ortalaması alınır. Bu yüzden her parça vektörü, belgenin geri kalanından bilgi taşır.
:::

## Karakter sınırlarını token aralıklarına çevirmek

Parçalayıcılar sınırları karakter konumlarıyla verir: "ilk parça 0'dan 45'e kadar". Model ise token'larla çalışır. Geç parçalamanın ilk işi, her parçanın karakter aralığını bir token aralığına çevirmektir. Günther ve arkadaşlarının makalesindeki algoritma bunu her token'ın karakter uzunluğunu biriktirerek yapar.

Bir de özel token'lar vardır. Tokenizer metnin başına `[CLS]`, sonuna `[SEP]` gibi token'lar ekler; bazı modeller başa "bu bir belgedir" gibi bir talimat da koyar. Bu token'ların metinde bir karşılığı yoktur. Makale, başa eklenen bütün token'ları ilk parçanın, sona eklenenleri de son parçanın ortalamasına katar.

Aşağıdaki kod basit bir tokenizer kullanıyor: her sözcük bir token. `re.finditer` her eşleşmenin başlangıç ve bitiş konumunu verdiği için token'ların karakter aralıkları elimizde. Gerçek tokenizer'lar sözcükleri alt parçalara böler ve konumları kendileri döndürür, ama eşleme mantığı aynıdır.

```python
import re

metin = ("Atlas Lojistik İzmir merkezli bir şirkettir. "
         "Şirket 2025'te filosuna 40 kamyon ekledi. "
         "Filo artık 120 araçtan oluşuyor.")


def tokenlara_ayir(metin):
    tokenlar = [("[CLS]", None, None)]
    for m in re.finditer(r"\w+", metin):
        tokenlar.append((m.group(), m.start(), m.end()))
    tokenlar.append(("[SEP]", None, None))
    return tokenlar


def cumle_sinirlari(metin):
    sinirlar, bas = [], 0
    for m in re.finditer(r"\.\s*", metin):
        sinirlar.append((bas, m.end()))
        bas = m.end()
    return sinirlar


def token_araliklari(tokenlar, sinirlar):
    araliklar = []
    for bas, son in sinirlar:
        icindekiler = [i for i, (_, t_bas, _) in enumerate(tokenlar)
                       if t_bas is not None and bas <= t_bas < son]
        araliklar.append([icindekiler[0], icindekiler[-1] + 1])
    araliklar[0][0] = 0
    araliklar[-1][1] = len(tokenlar)
    return araliklar


tokenlar = tokenlara_ayir(metin)
sinirlar = cumle_sinirlari(metin)
araliklar = token_araliklari(tokenlar, sinirlar)
for (bas, son), (t_bas, t_son) in zip(sinirlar, araliklar):
    print(f"karakter {bas:>3}-{son:<3} -> token {t_bas:>2}-{t_son:<2}",
          [t for t, _, _ in tokenlar[t_bas:t_son]])
```

```text
karakter   0-45  -> token  0-7  ['[CLS]', 'Atlas', 'Lojistik', 'İzmir', 'merkezli', 'bir', 'şirkettir']
karakter  45-87  -> token  7-14 ['Şirket', '2025', 'te', 'filosuna', '40', 'kamyon', 'ekledi']
karakter  87-119 -> token 14-20 ['Filo', 'artık', '120', 'araçtan', 'oluşuyor', '[SEP]']
```

Kodda olanlar:

- `tokenlara_ayir`, her token'ı `(metin, başlangıç, bitiş)` üçlüsü olarak saklıyor. Özel token'ların konumu `None`.
- `cumle_sinirlari` her noktadan sonra bir parça bitiriyor. Burada parçalar cümlelerdir; aynı kod sabit boyutlu ya da başlığa göre sınırlarla da çalışır.
- `token_araliklari`, başlangıç konumu bir parçanın karakter aralığına düşen token'ları o parçaya veriyor. Aralıklar Python dilimleri gibi yarı açıktır: `7-14`, 7'den 13'e kadar olan token'lar demektir.
- Son iki satır özel token'ları yerleştiriyor: ilk aralık 0'dan başlıyor ve `[CLS]`'yi içine alıyor, son aralık listenin sonuna kadar uzanıyor ve `[SEP]`'i içine alıyor. Çıktı bunu doğruluyor.

"2025'te" kesme işaretinden ikiye bölündü (`2025`, `te`). İkisinin de başlangıcı ikinci cümlenin karakter aralığında olduğu için ikisi de ikinci parçaya düştü. Bir token'ın bir sınırın üzerinden taşması gerçek tokenizer'larda da olur; token'ı başladığı parçaya vermek basit ve tutarlı bir kuraldır.

<RagLateChunkingSpansDiagram />

## Benzetim: olağan ve geç parçalama yan yana

Gerçek bir gömme modeli standart kütüphaneyle çalışmaz. Bu yüzden iki şeyi elle kuruyoruz:

- **Elle yazılmış token vektörleri.** Dört eksen var: "Atlas kimliği", "Kuzey kimliği", "filo ve araç" ve "yer". Her sözcüğün vektörü bu eksenlerde **elle yazıldı**. Sözlükte olmayan sözcükler ve özel token'lar her eksende küçük bir değer (0,05) alıyor. "Şirket" sözcüğü iki şirkete de eşit yakın.
- **Oyuncak bir kodlayıcı.** `oyuncak_kodlayici`, her token'ın çıktı vektörünü kendi vektörünün yarısı ile pencere içindeki bütün token'ların ortalamasının yarısının toplamı olarak hesaplıyor. Bu bir Transformer **değildir**; yalnızca "her token, gördüğü diğer token'lardan bilgi alır" etkisini taklit ediyor. Pencere, olağan parçalamada parçanın kendisi, geç parçalamada bütün belgedir.

İki şirketin raporlarından birer kısa belge var. Metinleri, şirket adı, şehir ve sayılar dışında aynı. Sorgu "Atlas Lojistik filo araç". Aşağıdaki kod önceki kodun devamıdır.

```python
import math

SOZLUK = {
    "atlas": [1.0, 0.0, 0.0, 0.0], "lojistik": [0.8, 0.0, 0.2, 0.0],
    "kuzey": [0.0, 1.0, 0.0, 0.0], "kargo": [0.0, 0.8, 0.2, 0.0],
    "izmir": [0.0, 0.0, 0.0, 1.0], "ankara": [0.0, 0.0, 0.0, 1.0],
    "merkez": [0.0, 0.0, 0.0, 0.6], "şirket": [0.2, 0.2, 0.0, 0.0],
    "filo": [0.0, 0.0, 1.0, 0.0], "kamyon": [0.0, 0.0, 0.9, 0.1],
    "araç": [0.0, 0.0, 0.8, 0.0],
}
DIGER = [0.05, 0.05, 0.05, 0.05]


def token_vektoru(token):
    kucuk = token.replace("I", "ı").replace("İ", "i").lower()
    for kok, v in SOZLUK.items():
        if kucuk.startswith(kok):
            return v
    return DIGER


def oyuncak_kodlayici(vektorler, karisim=0.5):
    ortalama = [sum(s) / len(vektorler) for s in zip(*vektorler)]
    return [[(1 - karisim) * x + karisim * o for x, o in zip(v, ortalama)] for v in vektorler]


def ortalama_havuz(vektorler):
    return [sum(s) / len(vektorler) for s in zip(*vektorler)]


def kosinus(a, b):
    return sum(x * y for x, y in zip(a, b)) / (math.hypot(*a) * math.hypot(*b))


def parca_vektorleri(metin, yontem):
    tokenlar = tokenlara_ayir(metin)
    sinirlar = cumle_sinirlari(metin)
    araliklar = token_araliklari(tokenlar, sinirlar)
    if yontem == "olağan":
        sonuc = []
        for bas, son in sinirlar:
            parca_tokenlari = tokenlara_ayir(metin[bas:son])
            cikti = oyuncak_kodlayici([token_vektoru(t) for t, _, _ in parca_tokenlari])
            sonuc.append(ortalama_havuz(cikti))
        return sonuc
    cikti = oyuncak_kodlayici([token_vektoru(t) for t, _, _ in tokenlar])
    return [ortalama_havuz(cikti[bas:son]) for bas, son in araliklar]


belgeler = {
    "atlas": metin,
    "kuzey": ("Kuzey Kargo Ankara merkezli bir şirkettir. "
              "Şirket 2025'te filosuna 10 kamyon ekledi. "
              "Filo artık 80 araçtan oluşuyor."),
}
sorgu_tokenlari = ["Atlas", "Lojistik", "filo", "araç"]
sorgu = ortalama_havuz(oyuncak_kodlayici([token_vektoru(t) for t in sorgu_tokenlari]))

for yontem in ["olağan", "geç"]:
    puanlar = []
    for ad, belge in belgeler.items():
        for i, v in enumerate(parca_vektorleri(belge, yontem)):
            puanlar.append((round(kosinus(sorgu, v), 3), f"{ad}-{i}"))
    puanlar.sort(reverse=True)
    print(f"{yontem:7}", "  ".join(f"{k}={p:.3f}" for p, k in puanlar))
```

```text
olağan  kuzey-1=0.840  atlas-1=0.840  kuzey-2=0.807  atlas-2=0.807  atlas-0=0.603  kuzey-0=0.176
geç     atlas-1=0.882  atlas-2=0.872  kuzey-1=0.779  atlas-0=0.778  kuzey-2=0.772  kuzey-0=0.407
```

`parca_vektorleri` iki yolu da aynı parça sınırlarıyla çalıştırıyor. Olağan yolda her cümle `tokenlara_ayir` ile kendi `[CLS]` ve `[SEP]` token'larını alıyor ve kodlayıcıya tek başına giriyor. Geç yolda bütün belge bir kez kodlanıyor ve çıktı, önceki bölümde hesapladığımız `araliklar` ile dilimlenip ortalanıyor. `math.hypot(*a)` bir vektörün uzunluğunu verir.

Sonuçları okuyalım:

- **Olağan parçalama:** "Şirket ... filosuna ... kamyon ekledi" ve "Filo artık ... araçtan oluşuyor" cümleleri iki şirkette de aynı puanı aldı (0,840 ve 0,807). Cümlelerde şirket adı yok; vektörleri iki belgede de aynı. Getirici Atlas'ın filosunu soran kullanıcıya Kuzey Kargo'nun "80 araç" cümlesini Atlas'ınki kadar uygun görüyor.
- **Geç parçalama:** Aynı cümleler artık ayrışıyor. Atlas belgesindeki filo cümleleri 0,882 ve 0,872'ye çıktı, çünkü kodlanırken aynı penceredeki "Atlas Lojistik" token'larından bilgi aldılar. Kuzey belgesindeki kopyaları ise 0,779 ve 0,772'ye indi; onlar da kendi belgelerinden "Kuzey Kargo" bilgisini aldı. İlk iki sıra artık doğru şirkete ait.

Bedeli de görünüyor: `kuzey-0` 0,176'dan 0,407'ye çıktı. Kuzey belgesinin ilk cümlesi, aynı penceredeki filo cümlelerinden "filo" bilgisi aldı. Geç parçalama her parçaya belgenin genel konusunu biraz karıştırır; bu çoğu zaman yararlıdır, ama parçalar birbirine biraz benzer hale gelir.

::: tip Akılda tutun
Geç parçalama, "şirket", "filo", "o" gibi bağlama muhtaç ifadelerin vektörlerine belgenin geri kalanındaki bilgiyi taşır. Aynı cümlenin farklı belgelerdeki kopyaları, kendi belgelerinin bağlamıyla ayrışır.
:::

## Modelin penceresinden uzun belgeler

Geç parçalama bütün belgenin modele tek seferde girmesini ister. Bunun için uzun bağlamlı bir gömme modeli gerekir. Makale, `jina-embeddings-v2-small` modelinin 8.192 token'lık girdi kabul ettiğini ve bunun yaklaşık on sayfa standart metin olduğunu belirtir. Daha uzun belgeler bu sınıra sığmaz; sığsa bile bütün belgeyi tek seferde kodlamak çok bellek ister.

Makale bunun için uzun geç parçalamayı (**long late chunking**) önerir. Belge, modelin en uzun girdisi kadar token'lık makro parçalara (**macro chunk**) bölünür. Her makro parça, öncekiyle ω token örtüşür; örtüşen token'lar yalnızca ek bağlam olarak modele girer, vektörleri ise önceki pencereden alınır. Aşağıdaki kod bu pencereleri hesaplıyor; 20 token'lık bir belge, en çok 8 token alan bir model ve 2 token'lık örtüşme ile:

```python
def makro_pencereler(token_sayisi, en_uzun, ortusme):
    pencereler, bas = [], 0
    while True:
        son = min(bas + en_uzun, token_sayisi)
        tutulan_bas = bas if bas == 0 else bas + ortusme
        pencereler.append((bas, son, tutulan_bas))
        if son == token_sayisi:
            return pencereler
        bas = son - ortusme


for bas, son, tutulan in makro_pencereler(token_sayisi=20, en_uzun=8, ortusme=2):
    print(f"modele giren token'lar {bas:>2}-{son:<2}  vektörü saklanan {tutulan:>2}-{son:<2}"
          f"  yalnızca bağlam: {tutulan - bas}")
```

```text
modele giren token'lar  0-8   vektörü saklanan  0-8   yalnızca bağlam: 0
modele giren token'lar  6-14  vektörü saklanan  8-14  yalnızca bağlam: 2
modele giren token'lar 12-20  vektörü saklanan 14-20  yalnızca bağlam: 2
```

İkinci pencere 6. token'dan başlıyor ama 6 ve 7'nin vektörleri saklanmıyor; onlar zaten ilk pencerede üretildi. Modele yalnızca 8'den sonraki token'lara bağlam olsun diye giriyorlar. Saklanan aralıklar (0-8, 8-14, 14-20) belgeyi boşluksuz ve tekrarsız kaplıyor. Bütün token vektörleri böyle toplandıktan sonra, önceki bölümdeki gibi parça aralıklarına göre ortalama alınır. Makalenin algoritması ω için sabit bir değer vermez; kendi verinizde denenecek bir ayardır.

Bu çözümün bir sınırı vardır: ilk penceredeki bir token ile son penceredeki bir token birbirini hiç görmez. Raporun ilk sayfasındaki şirket adı, yirminci sayfadaki bir parçanın vektörüne ulaşmaz. Çok uzun belgelerde belge başlığını ve bölüm yolunu her pencerenin başına eklemek bu boşluğu kapatmanın basit bir yoludur ([Bağlamsal parçalama](./contextual-chunking)).

<RagLateChunkingWindowsDiagram />

## Makalenin sonuçları

Michael Günther, Isabelle Mohr, Daniel James Williams, Bo Wang ve Han Xiao'nun "Late Chunking: Contextual Chunk Embeddings Using Long-Context Embedding Models" makalesi Eylül 2024'te arXiv'de yayımlandı; üçüncü sürümü Temmuz 2025 tarihlidir. Yazarlar yöntemi BeIR kıyaslama setinin küçük getirme görevlerinde (SciFact, NFCorpus, FiQA ve TREC-COVID), üç modelle (`jina-embeddings-v2-small`, `jina-embeddings-v3`, `nomic-embed-text-v1`) ve üç sınır türüyle (256 token'lık sabit parçalar, beşer cümlelik parçalar ve anlamsal sınırlar) denedi. Ölçü nDCG@10'du ([Getirme değerlendirmesi](./retrieval-evaluation)).

Üç model ve dört veri kümesinin ortalamasında geç parçalama, olağan parçalamayı cümle sınırlarında göreli %3,63 (mutlak 1,9 puan), sabit boyutlu sınırlarda %3,46 (1,8 puan), anlamsal sınırlarda %2,70 (1,5 puan) iyileştirdi. Yöntem ek eğitim gerektirmiyor. Yazarların gözlemleri ise yöntemin nerede işe yaradığını gösteriyor:

- Kazanç küçük parçalarda daha belirgin. Büyük parçalarla, bazı okuduğunu anlama görevlerinde olağan parçalama daha iyi sonuç verdi.
- Bağlamın soruyla ilgisiz olduğu yapay görevlerde (uzun bir metne gizlenmiş tek bir bilgiyi bulmak gibi) geç parçalama yararlı değil.
- Örtüşmeli parçalar getirmeyi açıkça ne iyileştirdi ne kötüleştirdi.
- Yazarlar ayrıca, yalnızca cevabın bulunduğu aralığın token'larıyla ortalama alan bir ince ayar yöntemi (**span pooling**) önerdi. TriviaQA ve FEVER'den yaklaşık 470 bin çiftle yapılan eğitim, ortalama havuzlamaya göre küçük ama tutarlı bir iyileşme verdi.

Jina AI'nın 3 Ekim 2024 tarihli yazısı bir uyarı daha ekler: denemelerinde, geç parçalama kullanan daha zayıf bir model, geç parçalama kullanmayan daha güçlü bir modeli hiçbir zaman geçmedi. Önce iyi bir gömme modeli seçin, geç parçalamayı onun üstüne ekleyin.

### Bağlamsal parçalamayla karşılaştırma

Makale, Anthropic'in LLM ile bağlam ekleme yöntemiyle küçük bir karşılaştırma da yapar. Kurgusal bir finans raporunun parçaları ve "What is ACME Corp's revenue growth for Q2 2023?" sorgusu kullanılır. Doğru parça olan "It highlighted a 3% revenue growth over the previous quarter." cümlesinde şirketin adı yoktur. Bağlam `claude-3-haiku-20240307` ile üretilmiş, bütün parçalar `jina-embeddings-v2-small-en` ile vektöre çevrilmiştir. Bu parçanın sorguya kosinüs benzerliği olağan parçalamada 0,6343, geç parçalamada 0,8516, LLM bağlamıyla 0,8590 çıktı. Olağan parçalamada doğru parça, şirket adını içeren ilk parçanın gerisinde kaldı (0,8505); öbür iki yöntemde en yüksek puanı aldı. Yazarlar iki yöntemin bütün parçalarda birbirine yakın puanlar verdiğini ve geç parçalamanın ek bir LLM gerektirmediğini not eder. Bu tek bir örnektir; iki yöntemi kendi verinizde karşılaştırın.

| | Olağan parçalama | Bağlamsal parçalama (LLM) | Geç parçalama |
| --- | --- | --- | --- |
| Bağlam nereden gelir? | Gelmez | LLM'in yazdığı metinden | Modelin dikkat katmanlarından |
| Ek maliyet | Yok | Parça başına bir LLM çağrısı | Uzun girdileri kodlamak |
| BM25 indeksine etkisi | Yok | Eklenen metin BM25'te de eşleşir | Yok, yalnızca vektörler değişir |
| Model gereksinimi | Herhangi bir gömme modeli | Herhangi bir gömme modeli ve bir LLM | Uzun bağlamlı, token çıktısı veren, ortalama havuzlamalı model |
| Saklanan vektör sayısı | Parça başına bir | Parça başına bir | Parça başına bir |

## RAG hattına etkileri

Geç parçalama yalnızca vektörlerin nasıl üretildiğini değiştirir, ama bunun hattın başka yerlerinde sonuçları vardır.

**1. Model ve dağıtım.** Yöntem, modelin token düzeyindeki çıktılarına erişmeyi gerektirir. Han Xiao'nun yazısına göre geç parçalama ortalama havuzlamalı modellerle çalışır; `[CLS]` ya da en büyük değer havuzlamasıyla eğitilmiş modellere uymaz. Aynı yazı, her girdi için yalnızca tek bir son vektör döndüren web API'lerinin geç parçalamayı büyük olasılıkla destekleyemeyeceğini belirtir. Modeli kendi altyapınızda çalıştırmanız ya da sağlayıcınızın bu seçeneği sunup sunmadığını belgelerinden doğrulamanız gerekir.

**2. Güncelleme.** Olağan parçalamada bir paragraf değişince yalnızca o parçanın vektörü değişir; değişmeyen parçaların vektörleri yeniden kullanılabilir ([Artımlı indeksleme](./incremental-indexing)). Geç parçalamada her parça vektörü penceredeki bütün token'lara bağlıdır. Belgenin başındaki tek bir sözcük değişse bile o penceredeki **bütün** parça vektörleri değişir. Bir belge güncellendiğinde onun bütün parçalarını yeniden üretip birlikte değiştirmeniz gerekir ([Belge güncelleme](./document-updates)).

**3. Anahtar sözcük araması.** BM25 vektörleri değil metni indeksler. Geç parçalama parçanın metnine hiçbir şey eklemediği için, "Atlas" sözcüğü geçmeyen bir parça BM25'te yine bulunmaz. [Hibrit getirme](./hybrid-retrieval) kullanıyorsanız, anahtar sözcük tarafı için belge başlığını ve bölüm yolunu metne eklemek hala gereklidir.

**4. Üretim.** Getirilen parçanın **metni** yine yalın metindir. Geç parçalama sayesinde "Filo artık 120 araçtan oluşuyor" cümlesi Atlas sorusuna doğru getirildi, ama cevap üreten model bu cümleyi okuyunca hangi şirketin filosu olduğunu bilmez. Bağlamı birleştirirken her parçanın yanına belge başlığını ve bölüm yolunu yazın ([Bağlamı birleştirme](./context-assembly)).

**5. Sorgu tarafı.** Sorgu her zamanki gibi tek başına kodlanır; geç parçalama yalnızca indeksleme sırasında uygulanır ([Sorgu gömme](./query-embedding)).

::: tip Akılda tutun
Geç parçalama vektörleri iyileştirir, metni değiştirmez. Değişen bir belgenin bütün parça vektörlerini birlikte yenileyin; BM25 ve cevap üreten model için başlığı ve bölüm yolunu yine metne ekleyin.
:::

## Tuzaklar ve güvenlik

::: warning Modelin sessizce kestiği girdiler
Belge modelin en uzun girdisinden uzunsa, birçok kütüphane fazlasını hata vermeden keser. Kesilen kısımdaki parçaların token vektörleri hiç üretilmez ve aralık eşlemesi boş ya da yanlış aralıklar döndürür. Kodlamadan önce token sayısını ölçün; sınırı aşan belgelerde makro pencereleri kendiniz kurun.
:::

::: warning Farklı tokenizer, kayan aralıklar
Karakter sınırlarını token aralıklarına çevirirken, modelin kendi tokenizer'ının döndürdüğü konumları kullanın. Başka bir tokenizer'la hesaplanmış aralıklar birkaç token kayar; kayma, bir parçanın ilk cümlesini önceki parçanın ortalamasına katar. Aralıkları, birkaç parçanın token'larını metne geri çevirip gözle karşılaştırarak test edin.
:::

::: danger Aynı pencere, erişim sınırlarını aşan bilgi
Geç parçalamada bir penceredeki her token, penceredeki bütün token'lardan bilgi alır. Bir belgenin herkese açık bölümü ile yalnızca İK'nın görebileceği "Maaş bantları" bölümü aynı pencerede kodlanırsa, kısıtlı bölümün bilgisi herkese açık parçaların vektörlerine de karışır. Gömme vektörlerinden özgün metnin önemli bir kısmının geri elde edilebildiği gösterilmiştir (Morris ve arkadaşları, 2023); bu yüzden vektörleri metin kadar hassas sayın. Aynı nedenle, bir wiki sayfasındaki yorumlar gibi herkesin yazabildiği alanlar da aynı penceredeki bütün parçaların vektörlerini kaydırabilir. Erişim düzeyi ya da güven düzeyi farklı bölümleri asla aynı pencerede kodlamayın; her erişim düzeyini ayrı bir belge gibi ayrı pencerelerde işleyin ([Hiyerarşik parçalama](./hierarchical-chunking), [Kurumsal RAG](./enterprise-rag)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Geç parçalama | Late chunking | Belgenin tamamını kodlayıp token vektörlerini sonra parça aralıklarına göre ortalamak. |
| Olağan parçalama | Naive chunking | Her parçayı modelden ayrı geçirip kendi token'larının ortalamasını almak. |
| Havuzlama | Pooling | Token vektörlerini tek bir vektörde toplamak. |
| Ortalama havuzlama | Mean pooling | Token vektörlerinin boyut boyut ortalamasını almak. |
| Aralık | Span | Bir parçaya düşen ardışık token'ların başlangıç ve bitiş sırası. |
| Özel token | Special token | `[CLS]`, `[SEP]` gibi tokenizer'ın eklediği, metinde karşılığı olmayan token. |
| Makro parça | Macro chunk | Uzun belgede modele tek seferde verilen, birçok parçayı içeren pencere. |
| Uzun geç parçalama | Long late chunking | Belgeyi örtüşmeli makro parçalarla kodlayıp geç parçalamayı her birine uygulamak. |

## Özet

::: tip Özet
- Geç parçalama, belgenin tamamını gömme modelinden bir kez geçirir ve token vektörlerini sonra parça aralıklarına göre ortalar; parça sınırları yine bir parçalama yönteminden gelir.
- Karakter sınırları token aralıklarına çevrilir; başa eklenen özel token'lar ilk parçaya, sona eklenenler son parçaya katılır.
- Benzetimde aynı cümlenin iki şirketteki kopyaları olağan parçalamada eşit puan aldı, geç parçalamada kendi belgelerinin bağlamıyla ayrıştı.
- Modelin penceresinden uzun belgeler örtüşmeli makro parçalarla kodlanır; uzak pencereler birbirini görmez.
- Günther ve arkadaşları (2024), BeIR görevlerinde nDCG@10'da ortalama 1,5 ile 1,9 puan arasında iyileşme bildirdi; kazanç küçük parçalarda daha belirgindi. Bir örnekte LLM ile bağlam eklemeye çok yakın sonuç verdi.
- Yöntem token çıktısı veren, uzun bağlamlı, ortalama havuzlamalı bir model ister; güncellemede bütün parça vektörleri birlikte değişir; BM25'i ve üretilen cevabı iyileştirmez.
- Erişim ya da güven düzeyi farklı bölümleri aynı pencerede kodlamayın.
:::

## Kaynaklar

- [Günther ve arkadaşları (2024): Late Chunking: Contextual Chunk Embeddings Using Long-Context Embedding Models (arXiv)](https://arxiv.org/abs/2409.04701)
- [Günther ve arkadaşları: makalenin HTML sürümü (v3, Temmuz 2025)](https://arxiv.org/html/2409.04701v3)
- [Han Xiao, Jina AI (3 Ekim 2024): What Late Chunking Really Is & What It's Not: Part II](https://jina.ai/news/what-late-chunking-really-is-and-what-its-not-part-ii/)
- [Morris ve arkadaşları (2023): Text Embeddings Reveal (Almost) As Much As Text (arXiv)](https://arxiv.org/abs/2310.06816)
