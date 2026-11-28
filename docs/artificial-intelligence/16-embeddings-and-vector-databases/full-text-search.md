---
title: Tam metin araması (Full-Text Search)
description: Tam metin aramasının tanımı, metin analizi hattı (sözcüklere ayırma, küçük harfe çevirme, boş sözcükler, kök bulma), Türkçede İ/ı küçük harf tuzağı, eklemeli yapı ve kök bulma araçları, standart kütüphaneyle konumlu ters indeks, VE, YA DA, ifade ve önek sorguları, sıralamaya geçiş, tuzaklar ve sorgu sözdizimiyle ilgili güvenlik.
---

# Tam metin araması (Full-Text Search)

Bir e-ticaret sitesinin yardım sayfasında "kargoya verildi" diye arattığınızı düşünün. Arama motoru "Siparişiniz kargoya verildiğinde size e-posta göndeririz." cümlesini birkaç milisaniyede bulur, oysa sitede binlerce sayfa vardır. Bunu her sayfayı baştan sona okuyarak değil, önceden hazırlanmış bir dizine bakarak yapar. Bu sayfada tam metin aramasının iki temel parçasını göreceksiniz: metni aranabilir terimlere çeviren analiz hattını ve bu terimleri belgelere bağlayan ters indeksi. Türkçenin bu iki parçaya çıkardığı özel sorunları da ele alacağız.

::: info Bu konuda
- Tam metin araması nedir, `LIKE` aramasından farkı ne?
- Metin analizi hattı
- Türkçede küçük harf tuzağı: İ ve ı
- Boş sözcükler, kök bulma ve Türkçenin eklemeli yapısı
- Standart kütüphaneyle konumlu ters indeks
- VE, YA DA, ifade ve önek sorguları
- Sıralamaya geçiş
- Tuzaklar ve güvenlik
:::

## Tam metin araması nedir?

Tam metin araması (**full-text search**), belgelerin yalnızca başlığında ya da etiketlerinde değil, metnin tamamında sözcük aramaktır. En kaba yolu, her belgeyi tek tek okuyup aranan sözcüğü içerip içermediğine bakmaktır. Bir SQL veritabanında `WHERE metin LIKE '%kargo%'` yazmak tam olarak budur. Bu yöntemin üç sorunu vardır:

- **Yavaştır.** Her sorguda bütün belgeler baştan sona okunur. Belge sayısı on katına çıkarsa arama da yaklaşık on kat yavaşlar.
- **Biçime takılır.** "kargo" araması "Kargo" ya da "KARGOYA" yazımlarını kaçırabilir, "kargolar" yazımını ise bulur ama "kargocu"yu da bulur.
- **Sıralamaz.** Bir sözcüğü bir kez içeren belge ile on kez içeren belge arasında fark yoktur.

Tam metin araması bu sorunları iki adımla çözer. **İndeksleme** sırasında her belge bir analiz hattından geçirilir ve terimlerine ayrılır; her terimin hangi belgelerde geçtiği bir ters indekse yazılır. **Arama** sırasında sorgu aynı analiz hattından geçirilir ve yalnızca sorgu terimlerinin listeleri okunur. Bulunan belgeler sonra [BM25](./bm25) gibi bir fonksiyonla puanlanıp sıralanır.

::: tip Akılda tutun
Tam metin araması, işi indeksleme anına taşır: belgeler bir kez analiz edilip ters indekse yazılır, sorgu anında yalnızca ilgili listeler okunur.
:::

## Metin analizi hattı

Metin analizi (**text analysis**), ham metni aranabilir terimlere çeviren adımlar dizisidir. Elasticsearch ve Lucene gibi arama motorlarında bu hatta çözümleyici (**analyzer**) denir. Tipik adımlar şunlardır:

1. **Sözcüklere ayırma (tokenization):** Metin sözcüklere ya da daha küçük birimlere bölünür. Bu birimlere token denir. Arama motorlarındaki token'lar genellikle sözcüklerdir; LLM'lerin token'larıyla aynı şey değildir ([Tokenizasyon hattı](../10-large-language-models/tokenization-pipeline)).
2. **Küçük harfe çevirme (lowercasing):** "Kargo", "KARGO" ve "kargo" aynı terime iner.
3. **Boş sözcükleri atma (stop word removal):** "ve", "bu", "için" gibi neredeyse her metinde geçen ve tek başına bir şey anlatmayan sözcükler çıkarılır.
4. **Kök bulma (stemming) ya da sözlük biçimine indirme (lemmatization):** "kargoya", "kargoyla" ve "kargolar" aynı "kargo" terimine iner.

<VecTextAnalysisDiagram />

Bu hattın en önemli kuralı şudur: **aynı hat hem belgelere hem sorguya uygulanmalıdır.** Belgeleri kök bularak, sorguyu kök bulmadan analiz ederseniz, "kargoya" araması indekste "kargo" olarak duran terimle hiç eşleşmez.

### Türkçede küçük harf tuzağı: İ ve ı

Türkçede noktalı ve noktasız iki ayrı "i" vardır: büyük "İ"nin küçüğü "i", büyük "I"nın küçüğü "ı"dır. Python'un `lower()` metodu ise dilden bağımsız Unicode kurallarını uygular ve bu kurallar Türkçeye uymaz:

```python
import unicodedata

for sozcuk in ["İSTANBUL", "IŞIK", "İzmir"]:
    kucuk = sozcuk.lower()
    print(sozcuk, "→", kucuk, len(sozcuk), len(kucuk))

print("istanbul" == "İSTANBUL".lower())
print([unicodedata.name(h) for h in "İ".lower()])


def tr_kucuk(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


print(tr_kucuk("İSTANBUL"), tr_kucuk("IŞIK"), tr_kucuk("İzmir"))
print("istanbul" == tr_kucuk("İSTANBUL"))
```

```text
İSTANBUL → i̇stanbul 8 9
IŞIK → işik 4 4
İzmir → i̇zmir 5 6
False
['LATIN SMALL LETTER I', 'COMBINING DOT ABOVE']
istanbul ışık izmir
True
```

Çıktıda iki ayrı hata var. Birincisi, "İSTANBUL" küçük harfe çevrilince 8 karakterlik sözcük 9 karakter oluyor. `unicodedata.name` ile bakınca nedenini görüyoruz: "İ", sıradan bir "i" ile onun üstüne eklenen görünmez bir "birleşen üst nokta" (U+0307) karakterine çevriliyor. Ekranda neredeyse aynı görünür, ama `"istanbul" == "İSTANBUL".lower()` karşılaştırması `False` verir. İndekste "i̇stanbul", sorguda "istanbul" varsa ikisi hiç eşleşmez. İkincisi, "IŞIK" sözcüğü "ışık" yerine "işik" oluyor; "I" harfi Türkçe kurala göre "ı" olmalıydı.

`tr_kucuk` fonksiyonu bu iki harfi elle çeviriyor: "I" harfini "ı"ya, "İ" harfini "i"ye. Geri kalan harfler için `lower()` doğru çalışır. Önemli olan, bu iki değiştirmenin `lower()` çağrısından **önce** yapılmasıdır; `lower()` önce çalışırsa "I" çoktan "i" olmuş ve "İ" iki karaktere bölünmüş olur.

Arama motorları bu iş için dile duyarlı filtreler sunar. Elasticsearch belgelerindeki (2026) Türkçe çözümleyici, `language: turkish` ayarlı bir `lowercase` filtresi kullanır.

::: warning Türkçe metni `lower()` ya da `casefold()` ile küçültmek
`lower()` ve `casefold()` dilden bağımsızdır ve Türkçe "İ" ile "I" harflerini yanlış çevirir. "İade", "İstanbul", "IĞDIR" gibi büyük harfle başlayan ya da tamamı büyük yazılmış her sözcük sessizce yanlış terime iner ve aramada bulunmaz. Türkçe metinler için `tr_kucuk` gibi bir fonksiyon ya da arama motorunun Türkçe filtresini kullanın; aynı fonksiyonu hem indekslemede hem sorguda uygulayın.
:::

### Boş sözcükler

Boş sözcükler (**stop words**) çok sık geçen, ayırt edici olmayan sözcüklerdir. Onları atmak indeksi küçültür ve sorgu sırasında okunacak uzun listeleri ortadan kaldırır. Elasticsearch'ün Türkçe çözümleyicisi bunun için `_turkish_` adlı hazır bir liste kullanır. Ama atma işlemi bilgi kaybettirebilir: İngilizcedeki ünlü örnek "to be or not to be" ifadesinin bütün sözcükleri yaygın boş sözcük listelerinde yer alır. [BM25](./bm25) gibi modern sıralama fonksiyonları sık sözcüklere zaten çok düşük ağırlık verdiği için, bazı sistemler boş sözcükleri hiç atmaz.

### Kök bulma ve Türkçenin eklemeli yapısı

Türkçe eklemeli (**agglutinative**) bir dildir: bir köke art arda ekler gelir. "ev" kökünden "evler", "evlerimiz", "evlerimizden", "evlerimizdekiler" gibi binlerce biçim türetilebilir. İngilizcede bir sözcüğün birkaç biçimi vardır; Türkçede bir kökün çok sayıda biçimi olabilir. Kök bulma yapılmazsa "kargo" araması "kargoya", "kargodan" ve "kargolarımız" yazan belgeleri kaçırır.

İki yaklaşım vardır. Kök bulma (**stemming**), sözcüğün sonundaki ekleri kurallarla keser; hızlıdır ama bazen hatalıdır. Sözlük biçimine indirme (**lemmatization**), sözcüğün biçim bilgisini (morfolojisini) çözümleyip sözlükteki biçimini bulur; daha doğrudur ama daha yavaştır ve bir sözlük gerektirir.

Aşağıdaki kod, birkaç ek ve bir boş sözcük listesiyle çalışan **oyuncak** bir çözümleyici kuruyor. Gerçek bir Türkçe kök bulucu değildir; yalnızca hattın nasıl çalıştığını ve nerede hata yapabileceğini göstermek için yazıldı.

```python
import re
from collections import defaultdict


def tr_kucuk(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


bos_sozcukler = {"için", "size", "ve", "ile", "bir", "bu", "göre"}
ekler = sorted(["yla", "yle", "ya", "ye", "niz", "nız", "iniz", "ınız", "ı", "i"], key=len, reverse=True)


def kok_bul(sozcuk):
    for ek in ekler:
        if sozcuk.endswith(ek) and len(sozcuk) - len(ek) >= 4:
            return sozcuk[: -len(ek)]
    return sozcuk


def analiz_et(metin):
    sozcukler = re.findall(r"\w+", tr_kucuk(metin))
    return [kok_bul(s) for s in sozcukler if s not in bos_sozcukler]


print(analiz_et("Siparişiniz bu sabah İSTANBUL şubesinden KARGOYA verildi."))
for s in ["Kargoya", "kargoyla", "takibi", "Iğdır'a"]:
    print(f"{s:9} → {analiz_et(s)}")
```

```text
['sipariş', 'sabah', 'istanbul', 'şubesinden', 'kargo', 'verild']
Kargoya   → ['kargo']
kargoyla  → ['kargo']
takibi    → ['takib']
Iğdır'a   → ['ığdır', 'a']
```

`analiz_et` hattın dört adımını sırayla uyguluyor. `re.findall(r"\w+", ...)` metni harf ve rakam dizilerine böler; noktalama atılır. Sonra `tr_kucuk` Türkçe kurallarla küçültür, boş sözcükler süzülür ve her sözcük `kok_bul`'dan geçer. `kok_bul`, ek listesini uzundan kısaya deniyor ki "iniz" eki varken önce yalnızca "i" kesilmesin. Kökün en az 4 harf kalması şartı, "ev" gibi kısa sözcüklerin parçalanmasını önlüyor.

Doğru çalışan örnekler: "Siparişiniz" "sipariş"e, "KARGOYA" ve "kargoyla" "kargo"ya iniyor; "bu" atılıyor. Ama oyuncak çözümleyici dört yerde hata yapıyor ve her biri gerçek bir sorunu temsil ediyor:

- **"şubesinden" hiç kısalmadı.** Listede "-sinden" eki yok. Ekleri eksik olan bir kök bulucu, sözcüğü olduğu gibi bırakır; buna eksik kesme (**understemming**) denir.
- **"verildi" "verild" oldu.** Sondaki "i" bir ek sanılıp kesildi. Var olmayan bir kök üretmek ya da farklı sözcükleri aynı köke indirmek aşırı kesmedir (**overstemming**).
- **"takibi" "takib" oldu, "takip" olmadı.** Türkçede bazı sözcüklerin son ünsüzü ek alınca yumuşar: takip → takibi, kitap → kitabı. Ek kesmek yumuşamayı geri almaz; "takip" araması "takibi" yazan belgeyle eşleşmez.
- **"Iğdır'a" iki terime bölündü.** Kesme işareti bir ayraç sayıldı ve "a" ayrı bir terim oldu. Elasticsearch'ün Türkçe çözümleyicisi bu yüzden zincirin başında, kesme işaretinden sonrasını atan bir `apostrophe` filtresi kullanır.

Gerçek sistemler bu sorunlar için daha olgun araçlar kullanır. Elasticsearch belgelerinde (2026) yerleşik Türkçe çözümleyicinin filtre zinciri sırasıyla `apostrophe`, Türkçe `lowercase`, `_turkish_` boş sözcük listesi, `keyword_marker` (kökü bulunmayacak sözcükler için) ve Türkçe `stemmer` filtresidir. Sözlük biçimine indirme için açık kaynaklı Zemberek-NLP kullanılabilir. Zemberek, Java ile yazılmış, Apache 2.0 lisanslı bir Türkçe doğal dil işleme kütüphanesidir ve biçim bilgisi çözümleme, belirsizlik giderme ve sözcük üretme modülleri içerir. GitHub sayfasına göre (Kasım 2026) son sürümü 0.20.1'dir ve proje "yavaş bakım modunda"dır.

::: tip Akılda tutun
Türkçede kök bulma yapmadan arama, aynı sözcüğün ekli biçimlerini kaçırır. Kural tabanlı kök bulucular hızlıdır ama eksik ya da aşırı kesebilir; sonuçlarını kendi verinizde gerçek sorgularla deneyin.
:::

## Ters indeks

Ters indeks (**inverted index**), her terim için o terimin geçtiği belgelerin listesini tutar. Bu listeye kayıt listesi (**posting list**) denir. Adı "ters" çünkü belge → terimler ilişkisini tersine çevirir: terim → belgeler. İfade sorguları ("kargo ücreti" yan yana) için her kayıtta terimin belgedeki konumları (**positions**) da tutulabilir.

Aşağıdaki kodu önceki kodun devamına ekleyin; aynı `analiz_et` fonksiyonunu kullanıyor.

```python
belgeler = {
    1: "Kargo takibi için sipariş numaranızı girin.",
    2: "Siparişiniz kargoya verildiğinde size e-posta göndeririz.",
    3: "İade kargo ücreti bizden. İade için ürünü kargoyla gönderin.",
    4: "Kargo ücreti sipariş tutarına göre hesaplanır.",
}

ters_indeks = defaultdict(dict)
for kimlik, metin in belgeler.items():
    for konum, terim in enumerate(analiz_et(metin)):
        ters_indeks[terim].setdefault(kimlik, []).append(konum)

for terim in ["kargo", "sipariş", "ücret", "iade"]:
    print(f"{terim:8} → {ters_indeks.get(terim, {})}")
print(len(ters_indeks), "farklı terim")
```

```text
kargo    → {1: [0], 2: [1], 3: [1, 6], 4: [0]}
sipariş  → {1: [2], 2: [0], 4: [2]}
ücret    → {3: [2], 4: [1]}
iade     → {3: [0, 4]}
16 farklı terim
```

`ters_indeks` iç içe bir sözlüktür: dış anahtar terim, iç anahtar belge kimliği, değer ise terimin o belgedeki konumlarının listesidir. `enumerate(analiz_et(metin))` her terime analizden sonraki sırasını konum olarak verir. `setdefault(kimlik, [])`, belge için henüz liste yoksa boş bir liste oluşturur, sonra konumu ekler.

Sonuçta analiz hattının etkisi açıkça görünüyor. "kargo" terimi dört belgenin hepsinde var, çünkü "kargoya" (2. belge) ve "kargoyla" (3. belge, 6. konum) da "kargo"ya indi. Aynı şekilde "Siparişiniz" "sipariş"e, "ücreti" "ücret"e indi. Kök bulma olmasaydı 2. belge "kargo" aramasında hiç bulunmazdı.

<VecInvertedIndexDiagram />

::: tip Akılda tutun
Ters indeks, her terim için belge listesini ve isterseniz konumları tutar. Arama, belgeleri değil, yalnızca sorgu terimlerinin listelerini okur.
:::

## Sorgu türleri

Ters indeks kurulduktan sonra farklı sorgu türleri, listeler üzerinde basit küme işlemlerine dönüşür:

- **VE (AND):** Bütün terimleri içeren belgeler, yani listelerin kesişimi.
- **YA DA (OR):** Terimlerden en az birini içeren belgeler, yani listelerin birleşimi.
- **İfade (phrase):** Terimleri bu sırayla, yan yana içeren belgeler. Kesişimdeki her belgede konumlara bakılır.
- **Önek (prefix):** Belirli bir ekle başlayan bütün terimler. Sözlük sıralı tutulursa ikili arama (**binary search**) ile hızlıca bulunur.

Aşağıdaki kod da öncekilerin devamıdır. İkili arama için standart kütüphanedeki `bisect` modülünü kullanıyor; `bisect_left`, sıralı bir listede bir değerin girmesi gereken yeri bütün listeyi taramadan bulur.

```python
import bisect


def ve_sorgusu(metin):
    kumeler = [set(ters_indeks.get(t, {})) for t in analiz_et(metin)]
    return sorted(set.intersection(*kumeler)) if kumeler else []


def ya_da_sorgusu(metin):
    return sorted(set().union(*(ters_indeks.get(t, {}) for t in analiz_et(metin))))


def ifade_sorgusu(metin):
    terimler = analiz_et(metin)
    sonuc = []
    for kimlik in ve_sorgusu(metin):
        baslangiclar = ters_indeks[terimler[0]][kimlik]
        for bas in baslangiclar:
            if all(bas + i in ters_indeks[t][kimlik] for i, t in enumerate(terimler)):
                sonuc.append(kimlik)
                break
    return sonuc


sozluk = sorted(ters_indeks)


def onek_sorgusu(onek):
    onek = tr_kucuk(onek)
    i = bisect.bisect_left(sozluk, onek)
    bulunan = []
    while i < len(sozluk) and sozluk[i].startswith(onek):
        bulunan.append(sozluk[i])
        i += 1
    return bulunan


print("VE     kargo ücreti :", ve_sorgusu("kargo ücreti"))
print("YA DA  iade şifre   :", ya_da_sorgusu("iade şifre"))
print("İFADE  kargo ücreti :", ifade_sorgusu("kargo ücreti"))
print("İFADE  ücreti kargo :", ifade_sorgusu("ücreti kargo"))
print("ÖNEK   gön*         :", onek_sorgusu("gön"))
```

```text
VE     kargo ücreti : [3, 4]
YA DA  iade şifre   : [3]
İFADE  kargo ücreti : [3, 4]
İFADE  ücreti kargo : []
ÖNEK   gön*         : ['gönderin', 'göndeririz']
```

Her fonksiyonu sırayla inceleyelim:

- `ve_sorgusu` sorguyu da aynı `analiz_et` hattından geçiriyor; "ücreti" sorguda da "ücret" oluyor. Sonra her terimin belge kümesini alıp kesiştiriyor. "kargo" listesi {1, 2, 3, 4}, "ücret" listesi {3, 4}; kesişim {3, 4}.
- `ya_da_sorgusu` kümeleri birleştiriyor. "şifre" hiçbir belgede yok ve boş küme veriyor; sonuç yalnızca "iade"nin listesi.
- `ifade_sorgusu` önce VE sorgusuyla aday belgeleri buluyor, sonra her adayda ilk terimin her konumu için, sonraki terimlerin bir, iki, ... konum sonra gelip gelmediğine bakıyor. 3. belgede "kargo" 1. konumda, "ücret" 2. konumda; 4. belgede 0 ve 1. konumlarda. İkisi de ifadeyi karşılıyor. Sıra ters çevrilince ("ücreti kargo") hiçbir belge eşleşmiyor, oysa VE sorgusu aynı iki belgeyi döndürürdü.
- `onek_sorgusu` sıralı terim listesinde "gön"ün gireceği yeri `bisect_left` ile buluyor ve oradan itibaren "gön" ile başladığı sürece ilerliyor. "gönderin" ve "göndeririz" bulunuyor. Liste sıralı olduğu için bütün sözlüğü taramak gerekmiyor. (Python dizgileri Türkçe alfabe sırasıyla değil, Unicode kod sırasıyla sıralar; önek araması için bu fark etmez, çünkü yalnızca tutarlı bir sıra gerekir.)

Önek sorgusu, Türkçenin eklemeli yapısına karşı kaba bir çözüm olarak da kullanılabilir: "kargo*" araması "kargoya", "kargoyla" ve "kargolar" terimlerini bulur. Ama "kargocu" ve "kargoculuk"u da bulur ve kısa önekler çok sayıda terime genişleyebilir.

::: tip Akılda tutun
VE kesişim, YA DA birleşim, ifade sorgusu konum karşılaştırması, önek sorgusu sıralı sözlükte ikili aramadır. Sorgu her zaman belgelerle aynı analiz hattından geçmelidir.
:::

## Sıralamaya geçiş

Buraya kadarki sorgular yalnızca "eşleşiyor mu, eşleşmiyor mu?" sorusunu cevaplıyor. Ama "kargo" araması binlerce belge döndürebilir ve kullanıcı yalnızca ilk birkaçına bakar. Hangi belgenin önce geleceğine karar vermek için her belgeye bir ilgi puanı verilir. Bu puanda üç şey önemlidir: terimin belgede kaç kez geçtiği, terimin koleksiyonda ne kadar nadir olduğu ve belgenin uzunluğu. Bunları birleştiren standart formül BM25'tir; formülü ve standart kütüphaneyle tam bir uygulaması [BM25 sıralama fonksiyonu](./bm25) konusunda.

Tam metin araması ile anlamsal arama birbirinin rakibi değildir. Tam metin araması tam yazımı önemli terimlerde (ürün kodları, adlar, hata mesajları) çok iyidir ama eş anlamlıları kaçırır; [Anlamsal arama](./semantic-search) ise tersidir. İkisi [Hibrit arama](./hybrid-search) ile birleştirilir.

::: warning Analiz hattını değiştirip indeksi yeniden kurmamak
Çözümleyiciyi değiştirdiğinizde (örneğin kök bulucu eklediğinizde) eski belgelerin terimleri indekste eski biçimleriyle kalır. Yeni sorgular "kargo" ararken eski belgeler "kargoya" olarak durur ve eşleşmez. Analiz hattındaki her değişiklikten sonra bütün belgeleri yeniden indeksleyin.
:::

::: warning Boş sözcükleri atmak konumları kaydırabilir
Örnekteki çözümleyici boş sözcükleri attıktan sonra konum veriyor. Bu yüzden 3. belgedeki "İade için ürünü" ifadesinde "için" atılınca "iade" ve "ürünü" yan yana sayılır ve "iade ürünü" ifade sorgusu eşleşir, oysa metinde bu iki sözcük yan yana değildir. İfade sorgularına önem veriyorsanız, atılan sözcüklerin yerini konum sayacında boş bırakın ya da boş sözcükleri hiç atmayın.
:::

::: danger Kullanıcı sorgusunu doğrudan sorgu sözdizimine vermek
Birçok arama motoru `kargo AND (ücret OR iade)`, joker karakterler ya da düzenli ifadeler içeren zengin bir sorgu dili sunar. Kullanıcının yazdığını bu dile olduğu gibi aktarırsanız, kötü niyetli biri çok pahalı sorgular gönderebilir. Örneğin `*argo` gibi başı joker olan bir sorgu, sıralı sözlükte ikili aramayla bulunamaz ve bütün terim sözlüğünün taranmasını gerektirir. Çok sayıda böyle sorgu, arama servisini yavaşlatıp hizmet dışı bırakabilir. Kullanıcı girdisini düz metin olarak işleyin, özel karakterleri kaçışlayın, joker ve düzenli ifade sorgularını kapatın ya da sınırlayın ve sorgulara zaman aşımı koyun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Tam metin araması | full-text search | Belgelerin bütün metninde, önceden kurulmuş bir indeksle arama. |
| Metin analizi, çözümleyici | text analysis, analyzer | Ham metni aranabilir terimlere çeviren adımlar dizisi. |
| Sözcüklere ayırma | tokenization | Metni sözcüklere ya da daha küçük birimlere bölmek. |
| Boş sözcük | stop word | Çok sık geçen, tek başına ayırt edici olmayan sözcük. |
| Kök bulma | stemming | Sözcüğün eklerini kurallarla keserek köke indirmek. |
| Sözlük biçimine indirme | lemmatization | Biçim bilgisini çözümleyerek sözcüğün sözlük biçimini bulmak. |
| Eklemeli dil | agglutinative language | Köke art arda ekler gelerek sözcük türetilen dil (Türkçe gibi). |
| Ters indeks | inverted index | Her terim için o terimi içeren belgeleri tutan yapı. |
| Kayıt listesi | posting list | Ters indekste bir terimin belge (ve konum) listesi. |
| İfade sorgusu | phrase query | Terimlerin belirli sırayla yan yana geçmesini isteyen sorgu. |
| Önek sorgusu | prefix query | Belirli bir ekle başlayan bütün terimleri arayan sorgu. |

## Özet

::: tip Özet
- Tam metin araması, belgeleri bir analiz hattından geçirip ters indekse yazar; sorgu anında yalnızca sorgu terimlerinin listeleri okunur.
- Analiz hattı sözcüklere ayırma, küçük harfe çevirme, boş sözcükleri atma ve kök bulmadan oluşur; aynı hat belgelere ve sorguya uygulanmalıdır.
- Python'un `lower()` metodu Türkçe "İ" ve "I" harflerini yanlış çevirir: "İ" iki karakterlik "i̇" olur, "I" ise "i" olur. Türkçe kurallarla küçültün.
- Türkçenin eklemeli yapısı kök bulmayı zorunlu kılar. Kural tabanlı kök bulucular eksik ya da aşırı kesebilir, ünsüz yumuşamasını geri alamaz.
- VE kesişim, YA DA birleşim, ifade sorgusu konum karşılaştırması, önek sorgusu sıralı sözlükte ikili aramadır.
- Eşleşen belgeler BM25 ile sıralanır. Kullanıcı girdisini sorgu sözdizimine doğrudan vermeyin.
:::

## Kaynaklar

- [Elastic: Language analyzers, Türkçe çözümleyici (Elasticsearch belgeleri)](https://www.elastic.co/docs/reference/text-analysis/analysis-lang-analyzer)
- [Zemberek-NLP (GitHub)](https://github.com/ahmetaa/zemberek-nlp)
- [Python belgeleri: unicodedata](https://docs.python.org/3/library/unicodedata.html)
- [Python belgeleri: bisect](https://docs.python.org/3/library/bisect.html)
