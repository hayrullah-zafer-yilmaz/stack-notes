---
title: Cümle tabanlı parçalama (Sentence-Based Chunking)
description: Metni cümlelere ayırıp cümleleri boyut sınırına kadar parçalarda toplamak, Türkçede noktanın cümle sonu dışındaki görevleri (kısaltma, sıra sayısı, saat, binlik ayırıcı, sürüm numarası), üç kural tabanlı bölücünün dokuz zor örnekte karşılaştırılması, kuralların çözemediği belirsizlikler, NLTK Punkt'un Türkçe modeli (nltk 3.10.4), bölüm içinde cümle paketleme, bir cümlelik örtüşme, uzun cümleler ve tuzaklar.
---

# Cümle tabanlı parçalama (Sentence-Based Chunking)

Bir cümle, kendi başına bir yargı bildiren en küçük metin birimidir. Parçaları cümlelerden kurmak, cevabın yarısının bir parçada, yarısının öbüründe kalmasını önler. Bu yaklaşımın iki adımı vardır: metni cümlelere ayırmak ve cümleleri boyut sınırına kadar parçalarda toplamak. İkinci adım kolaydır; asıl zorluk birincisindedir, çünkü Türkçede nokta yalnızca cümle sonunda kullanılmaz. Bu sayfada Türkçe bir cümle bölücüyü adım adım kuracak, nerede yanıldığını görecek ve cümleleri parçalara toplayacaksınız.

::: info Bu konuda
- Neden cümle?
- Türkçede nokta neden zordur?
- Üç bölücü, dokuz zor örnek
- Kuralların çözemediği belirsizlik
- İstatistiksel bölücü: Punkt
- Cümleleri parçalara toplamak
- Bir cümlelik örtüşme ve uzun cümleler
- Tuzaklar
:::

## Neden cümle?

[Parça boyutu](./chunk-size) sayfasındaki deneyde, sözcükleri bölmeyen ama cümlelere bakmayan bir parçalayıcı "Beş yılını dolduranlarda bu | süre 20 iş gününe çıkar." cümlesini ikiye ayırdı ve o soru hiçbir parçada bütün olarak bulunamadı. Cümle tabanlı parçalama (**sentence-based chunking**) bu hatayı yapısı gereği önler: parça sınırları yalnızca cümle sınırlarına düşer.

Cümle başka yerlerde de RAG'in temel birimidir. Anlamsal parçalama ardışık cümleleri karşılaştırır ([Anlamsal parçalama](./semantic-chunking)). Ebeveyn-çocuk parçalamada çocuk parçalar çoğunlukla cümlelerdir ([Ebeveyn-çocuk parçalama](./parent-child-chunking)). Atıflar da genellikle cümle düzeyinde verilir ([Atıf üretme](./citation-generation)). Bu yüzden iyi bir cümle bölücü, bir RAG hattında birden çok yerde işe yarar.

## Türkçede nokta neden zordur?

En basit cümle bölücü şu kuralı uygular: nokta, soru işareti ya da ünlemden sonra boşluk geliyorsa orada bir cümle biter. Türkçede bu kural birçok yerde yanılır, çünkü Türk Dil Kurumunun yazım kurallarına göre nokta başka görevler de üstlenir:

- **Kısaltmalar:** Sözcüklerden yapılan bazı kısaltmalar nokta alır: "Dr.", "Prof.", "sf." gibi. Büyük harflerle yapılan kısaltmalarda ise nokta kullanılmaz ("TDK", "İK"). Kısaltmaya ek getirildiğinde ek doğrudan noktadan sonra yazılır: "vb.leri".
- **Sıra sayıları:** Sıra bildiren sayılardan sonra nokta konur: "15. madde", "20. Sokak", "II. Mehmet". "4. Levent" gibi yer adlarında da aynı yazım görülür.
- **Tarih ve saat:** "29.5.1453" tarihinde gün, ay ve yıl, "09.15" saatinde saat ve dakika noktayla ayrılır.
- **Büyük sayılar:** Dört ve daha çok basamaklı sayılar sondan üçlü gruplara noktayla ayrılır: "1.500", "326.197". Ondalık kesirler ise virgülle yazılır: "15,2".

Teknik metinlerde bunlara bir de sürüm numaraları ("3.5 sürümü") ve İngilizce kaynaklı ondalık yazımlar eklenir.

<RagSentenceBasedChunkingPeriodDiagram />

Bu görevlerin bir kısmı kolayca ayırt edilir: "09.15", "1.500" ve "3.5" içindeki noktadan sonra boşluk gelmez, bu yüzden "noktadan sonra boşluk" kuralı onları zaten bölmez. Zor olanlar, noktadan sonra boşluk gelen durumlardır: "Dr. Selin", "15. maddesine", "vb. yollarla", "4. Levent".

## Üç bölücü, dokuz zor örnek

Aşağıdaki kod üç bölücüyü dokuz örnekte karşılaştırıyor. Her örneğin yanında, içinde kaç cümle olduğunu elle yazdık.

- **v1:** Nokta, soru ya da ünlemden sonra boşluk gelen her yerde böler.
- **v2:** Bir koşul ekler: boşluktan sonra büyük harf gelmelidir. "15. maddesine" ve "vb. yollarla" bölünmez.
- **v3:** v2'nin sonucunu düzeltir: önceki parça bilinen bir kısaltmayla ya da noktalı bir sayıyla bitiyorsa, yeni parçayı ona geri ekler.

```python
import re

BUYUK = "A-ZÇĞIİÖŞÜ"
KISALTMALAR = {"dr.", "prof.", "doç.", "av.", "vb.", "vs.", "örn.", "bkz.", "sf."}


def kucult(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


def bol_v1(metin):
    return re.split(r"(?<=[.!?])\s+", metin)


def bol_v2(metin):
    return re.split(rf"(?<=[.!?])\s+(?=[{BUYUK}])", metin)


def bol_v3(metin):
    cumleler = []
    for aday in bol_v2(metin):
        if cumleler:
            son_sozcuk = cumleler[-1].split()[-1]
            if kucult(son_sozcuk) in KISALTMALAR or son_sozcuk[:-1].isdigit():
                cumleler[-1] += " " + aday
                continue
        cumleler.append(aday)
    return cumleler


ORNEKLER = [
    ("İşyeri hekimi Dr. Selin Aksoy raporu onaylar.", 1),
    ("Sözleşmenin 15. maddesine göre rapor gönderilir.", 1),
    ("Rapor e-posta, kargo vb. yollarla gönderilebilir.", 1),
    ("Toplantı 09.30'da başlar. Destek 1.500 TL'dir.", 2),
    ("VPN istemcisinin 3.5 sürümü gerekir. Eski sürümler çalışmaz.", 2),
    ("Rapor gerekli mi? Evet, her zaman.", 2),
    ("Yeni ofis 4. Levent'tedir.", 1),
    ("İzin hakkı 14 değil, 20. Fark kıdemden gelir.", 2),
    ("Rapor e-posta, kargo vb. Kurye kabul edilmez.", 2),
]

dogru = [0, 0, 0]
print("örnek  beklenen  v1  v2  v3")
for no, (metin, beklenen) in enumerate(ORNEKLER, 1):
    isaretler = []
    for j, bolucu in enumerate((bol_v1, bol_v2, bol_v3)):
        tuttu = len(bolucu(metin)) == beklenen
        dogru[j] += tuttu
        isaretler.append("✓" if tuttu else "✗")
    print(f"{no:<6} {beklenen:<9} " + "   ".join(isaretler))
print(f"doğru: v1 {dogru[0]}/9, v2 {dogru[1]}/9, v3 {dogru[2]}/9")
```

```text
örnek  beklenen  v1  v2  v3
1      1         ✗   ✗   ✓
2      1         ✗   ✓   ✓
3      1         ✗   ✓   ✓
4      2         ✓   ✓   ✓
5      2         ✓   ✓   ✓
6      2         ✓   ✓   ✓
7      1         ✗   ✗   ✓
8      2         ✓   ✓   ✗
9      2         ✓   ✓   ✗
doğru: v1 5/9, v2 7/9, v3 7/9
```

Kod satır satır şunu yapıyor:

- `BUYUK`, Türkçe büyük harfleri içeren bir karakter sınıfıdır. `A-Z` aralığı yalnızca İngilizce harfleri kapsadığı için "Ç, Ğ, I, İ, Ö, Ş, Ü" ayrıca yazıldı; yoksa "Çalışanlar" ile başlayan bir cümle büyük harfle başlamıyor sayılırdı.
- `bol_v1` ve `bol_v2`, `re.split` ile böler. `(?<=[.!?])` "önünde nokta, soru ya da ünlem olan" yer demektir ve bu işareti silmez. `(?=[...])` ise "arkasında büyük harf olan" yer demektir; o harfi de silmez. Silinen tek şey aradaki boşluktur.
- `bol_v3`, v2'nin parçalarını sırayla dolaşır. Önceki parçanın son sözcüğü kısaltma listesindeyse ("Dr.") ya da sonundaki nokta atıldığında geriye yalnızca rakam kalıyorsa ("4."), yeni parçayı önceki parçaya ekler.
- `kucult`, kısaltmayı listeyle karşılaştırmadan önce Türkçe büyük harfleri doğru küçültür; "DR." yazılmış bir kısaltma da tanınır.

Sonuçları okuyalım. v1, noktadan sonra boşluk gelen her yerde böldüğü için ilk üç örneği ve 7. örneği yanlış böldü. v2, küçük harfle devam eden "15. maddesine" ve "vb. yollarla" örneklerini düzeltti, ama büyük harfle devam eden "Dr. Selin" ve "4. Levent" örneklerinde yine yanıldı. v3 bu ikisini de düzeltti, ama karşılığında yeni iki hata yaptı.

## Kuralların çözemediği belirsizlik

v3'ün yanıldığı iki örneğe bakın. 8. örnekte "20." bir sıra sayısı değil, cümlenin son sözcüğüdür: "İzin hakkı 14 değil, 20. Fark kıdemden gelir." 9. örnekte "vb." cümlenin sonunda duruyor. Türkçede noktalı bir kısaltma cümle sonuna geldiğinde ikinci bir nokta konmaz; kısaltmanın noktası cümlenin noktası olarak da okunur. Bu iki örnek, yüzeyde 7. ve 1. örneklerle aynı biçimdedir: "rakam + nokta + büyük harf" ve "kısaltma + nokta + büyük harf". Biçime bakan bir kural ikisini birbirinden ayıramaz; birini düzelten kural öbürünü bozar.

Bu belirsizliği çözmek için daha fazla bilgi gerekir: "Fark" sözcüğü cümle başında ne sıklıkla görülür, "Levent" bir sıra sayısının ardından ne sıklıkla gelir? Bu bilgi kurallardan değil, büyük bir metin derleminden öğrenilir.

::: tip Akılda tutun
Türkçede cümle sınırı biçimden tam olarak çıkarılamaz: "20. Fark" ile "4. Levent", "vb. Kurye" ile "Dr. Selin" aynı biçimdedir. Kural tabanlı bir bölücü ancak sizin belgelerinizdeki yaygın durumlar için ayarlanabilir; hatalarını görmek için bir örnek kümesiyle test edin.
:::

## İstatistiksel bölücü: Punkt

Tibor Kiss ve Jan Strunk'ın 2006'da Computational Linguistics dergisinde yayımladığı "Unsupervised Multilingual Sentence Boundary Detection" makalesi, bu bilgiyi etiketsiz metinden öğrenen Punkt yöntemini anlattı. NLTK belgelerine göre Punkt, kısaltmaları, sık birlikte geçen sözcük çiftlerini ve cümle başlatan sözcükleri denetimsiz bir algoritmayla modeller ve kullanılmadan önce hedef dilde büyük bir düz metin derlemiyle eğitilmelidir. NLTK'nın veri dizininde Punkt'un hazır modelleri arasında Türkçe de vardır.

Aşağıdaki kod aynı dokuz örneği NLTK'nın Türkçe Punkt modeliyle böler. `nltk` 3.10.4 ve `punkt_tab` verisiyle, bu sayfa için çalıştırdık; ilk çalıştırmada model verisi indirilir:

```python
import nltk
from nltk.tokenize import sent_tokenize

nltk.download("punkt_tab", quiet=True)
for no, (metin, beklenen) in enumerate(ORNEKLER, 1):
    cumleler = sent_tokenize(metin, language="turkish")
    print(no, "✓" if len(cumleler) == beklenen else "✗", cumleler)
```

```text
1 ✓ ['İşyeri hekimi Dr. Selin Aksoy raporu onaylar.']
2 ✓ ['Sözleşmenin 15. maddesine göre rapor gönderilir.']
3 ✗ ['Rapor e-posta, kargo vb.', 'yollarla gönderilebilir.']
4 ✓ ["Toplantı 09.30'da başlar.", "Destek 1.500 TL'dir."]
5 ✓ ['VPN istemcisinin 3.5 sürümü gerekir.', 'Eski sürümler çalışmaz.']
6 ✓ ['Rapor gerekli mi?', 'Evet, her zaman.']
7 ✗ ['Yeni ofis 4.', "Levent'tedir."]
8 ✓ ['İzin hakkı 14 değil, 20.', 'Fark kıdemden gelir.']
9 ✓ ['Rapor e-posta, kargo vb.', 'Kurye kabul edilmez.']
```

Punkt da 7/9 doğru yaptı, ama v3'ten farklı örneklerde. v3'ün yanıldığı 8. ve 9. örnekleri doğru böldü; buna karşılık "vb. yollarla" örneğini (küçük harfle devam ettiği halde) ve "4. Levent" örneğini yanlış böldü. İki yaklaşımın hataları farklı olduğu için birleştirmek mantıklıdır: örneğin istatistiksel bölücünün sonucuna "sonraki parça küçük harfle başlıyorsa birleştir" kuralını eklemek, 3. örneği düzeltir. Hangi birleşimin iyi çalıştığını yine kendi belgelerinizden toplanmış örneklerle ölçün.

## Cümleleri parçalara toplamak

Cümleler hazır olunca parçalamanın ikinci adımı basittir: cümleleri sırayla bir parçaya ekleyin, bir sonraki cümle boyut sınırını aşacaksa parçayı kapatın. Aşağıdaki kod bunu örnek metne uygular. İki ayrıntıya dikkat edin. Birincisi, metin önce başlıklara göre bölümlere ayrılıyor ve her bölüm ayrı paketleniyor; böylece hiçbir parça iki bölümün cümlelerini karıştırmıyor. İkincisi, cümleler v3 bölücüyle ayrılıyor.

```python
METIN = """# İzin ve çalışma politikası

## Yıllık izin
Çalışanlar her yıl 14 iş günü yıllık izin kullanır. Beş yılını dolduranlarda bu süre 20 iş gününe çıkar. Yıllık izin talebi en az 3 iş günü önce sisteme girilir.

Yarım gün izin de kullanılabilir. Sabah yarısı 09.00-13.00 arasıdır.

## Hastalık izni
Hastalık izninde doktor raporu zorunludur. İşyeri hekimi Dr. Selin Aksoy raporu onaylar. Rapor en geç 2 gün içinde İK birimine iletilir. Sözleşmenin 15. maddesine göre rapor e-posta, kargo vb. yollarla gönderilebilir.

## Uzaktan çalışma
Uzaktan çalışma haftada en fazla 2 gündür. Uzaktan çalışanlara aylık 1.500 TL ekipman desteği ödenir. Uzaktan bağlantı için VPN istemcisinin 3.5 ya da daha yeni sürümü kullanılır."""


def bolumler(metin):
    baslik, satirlar, sonuc = "", [], []
    for satir in metin.splitlines() + ["# "]:
        if satir.startswith("#"):
            if satirlar:
                sonuc.append((baslik, " ".join(satirlar)))
            baslik, satirlar = satir.lstrip("# "), []
        elif satir.strip():
            satirlar.append(satir.strip())
    return sonuc


def cumleleri_paketle(cumleler, boyut, ortusme=0):
    parcalar, simdiki = [], []
    for cumle in cumleler:
        if simdiki and len(" ".join(simdiki + [cumle])) > boyut:
            parcalar.append(" ".join(simdiki))
            simdiki = simdiki[-ortusme:] if ortusme else []
            if simdiki and len(" ".join(simdiki + [cumle])) > boyut:
                simdiki = []
        simdiki.append(cumle)
    if simdiki:
        parcalar.append(" ".join(simdiki))
    return parcalar


for baslik, govde in bolumler(METIN):
    for parca in cumleleri_paketle(bol_v3(govde), 150):
        print(f"[{baslik}] ({len(parca)}) {parca}")
```

```text
[Yıllık izin] (104) Çalışanlar her yıl 14 iş günü yıllık izin kullanır. Beş yılını dolduranlarda bu süre 20 iş gününe çıkar.
[Yıllık izin] (125) Yıllık izin talebi en az 3 iş günü önce sisteme girilir. Yarım gün izin de kullanılabilir. Sabah yarısı 09.00-13.00 arasıdır.
[Hastalık izni] (136) Hastalık izninde doktor raporu zorunludur. İşyeri hekimi Dr. Selin Aksoy raporu onaylar. Rapor en geç 2 gün içinde İK birimine iletilir.
[Hastalık izni] (80) Sözleşmenin 15. maddesine göre rapor e-posta, kargo vb. yollarla gönderilebilir.
[Uzaktan çalışma] (101) Uzaktan çalışma haftada en fazla 2 gündür. Uzaktan çalışanlara aylık 1.500 TL ekipman desteği ödenir.
[Uzaktan çalışma] (77) Uzaktan bağlantı için VPN istemcisinin 3.5 ya da daha yeni sürümü kullanılır.
```

`bolumler`, satırları dolaşır ve `#` ile başlayan her satırda o ana kadar toplanan gövdeyi bir `(başlık, gövde)` çifti olarak kaydeder. Listenin sonuna eklenen `"# "` sahte bir başlıktır; son bölümün de kaydedilmesini sağlar. Gövdesi boş olan ilk başlık ("İzin ve çalışma politikası") atlanır.

`cumleleri_paketle`, `simdiki` listesinde mevcut parçanın cümlelerini tutar. Yeni cümleyle birlikte uzunluk sınırı aşacaksa mevcut parçayı kapatır. `ortusme` parametresini bir sonraki bölümde kullanacağız.

Sonuçta altı parça çıktı; uzunlukları 77 ile 136 karakter arasında ve hiçbir cümle bölünmedi. "Dr. Selin", "15. maddesine" ve "vb. yollarla" ifadeleri olduğu gibi duruyor. Her parça hangi bölümden geldiğini de biliyor; bu bilgi üst veri olarak saklanmalı ve gerekirse parça metninin başına eklenmelidir ([Hiyerarşik parçalama](./hierarchical-chunking)).

<RagSentenceBasedChunkingPackingDiagram />

Aynı fikir kütüphanelerde de bulunur. LlamaIndex belgelerine göre (Aralık 2026 itibarıyla) `SentenceSplitter` sınıfı metni cümle sınırlarına uymaya çalışarak böler; belgelerdeki örnek `chunk_size=1024` ve `chunk_overlap=20` değerlerini kullanıyor. "Uymaya çalışır" ifadesi, cümle sınırlarının her durumda korunacağının söz verilmediği anlamına gelir. Böyle bir sınıfı Türkçe belgelerde kullanmadan önce, yukarıdaki dokuz örnek gibi zor cümlelerle nasıl davrandığını test edin.

## Bir cümlelik örtüşme ve uzun cümleler

Cümle tabanlı parçalamada örtüşme karakterle değil cümleyle ifade edilir: `ortusme=1`, her parçanın bir önceki parçanın son cümlesiyle başlaması demektir. Hastalık izni bölümüne uygulayalım:

```python
baslik, govde = bolumler(METIN)[1]
for parca in cumleleri_paketle(bol_v3(govde), 150, ortusme=1):
    print(f"({len(parca)}) {parca}")
```

```text
(136) Hastalık izninde doktor raporu zorunludur. İşyeri hekimi Dr. Selin Aksoy raporu onaylar. Rapor en geç 2 gün içinde İK birimine iletilir.
(128) Rapor en geç 2 gün içinde İK birimine iletilir. Sözleşmenin 15. maddesine göre rapor e-posta, kargo vb. yollarla gönderilebilir.
```

İkinci parça, birincinin son cümlesiyle ("Rapor en geç 2 gün içinde ...") başlıyor. Artık "Sözleşmenin 15. maddesine göre rapor ... gönderilebilir." cümlesi, raporun kaç gün içinde iletileceğini söyleyen cümleyle aynı parçada. Kodda `simdiki[-ortusme:]` son cümleyi yeni parçaya taşır. Taşınan cümleyle yeni cümle birlikte sınırı aşıyorsa örtüşme bırakılır, çünkü parça boyutu örtüşmeden önemlidir. Örtüşmenin genel bedeli [Parça örtüşmesi](./chunk-overlap) sayfasında anlatılıyor.

Cümle tabanlı paketlemenin bir zayıf noktası vardır: tek bir cümle sınırdan uzunsa, o cümle tek başına bir parça olur ve sınırı aşar:

```python
print([len(p) for p in cumleleri_paketle(["a" * 200, "Kısa bir cümle."], 150)])
```

```text
[200, 15]
```

Hukuk metinlerinde, sözleşmelerde ve teknik şartnamelerde yüzlerce sözcüklük cümleler sık görülür. Böyle bir cümle gömme modelinin sınırını aşarsa sonu sessizce kesilir. Sınırı aşan cümleleri ayrıca virgül, noktalı virgül ya da sözcük sınırından bölmek gerekir; bu, [Özyinelemeli parçalama](./recursive-chunking) sayfasındaki ayraç merdiveninin cümle düzeyinin altına inmek demektir.

::: tip Akılda tutun
Cümle tabanlı parçalama cümleleri bütün tutar ve parçaları bölüm sınırları içinde toplar. Bir cümlelik örtüşme sınırdaki bağlamı taşır. Sınırdan uzun cümleler için ikinci bir bölme düzeyi şarttır.
:::

## Tuzaklar

::: warning Noktasız satırlar dev bir cümleye dönüşür
Başlıklar, liste maddeleri ve tablo satırları çoğu zaman noktayla bitmez. Satır sonlarını boşluğa çevirip cümle bölücüye verirseniz, bir listenin bütün maddeleri ve ardından gelen paragrafın ilk cümlesi tek bir "cümle" olur. Cümlelere bölmeden önce başlıkları ve liste maddelerini ayırın; noktasız biten satırları ayrı birer birim sayın.
:::

::: warning İngilizce bölücüyü Türkçe metne uygulamak
Dil belirtilmezse bölücü çoğu zaman İngilizce modeli kullanır; NLTK 3.10.4'te `sent_tokenize` işlevinin `language` parametresinin varsayılanı `"english"`dır. Bu sayfa için İngilizce Punkt modelini Türkçe cümlelerde denedik: "Dr. Selin" ve "15. maddesine" örneklerini doğru böldü, ama "vb. yollarla", "4. Levent", "Bkz. Ek 2 belgesi." ve "Örn. Ahmet izin aldı." örneklerini kısaltmanın ya da sayının noktasından ikiye ayırdı. Dili açıkça belirtin, Türkçe bir model ya da Türkçe kısaltma listesi kullanın ve bölücüyü kendi belgelerinizden seçtiğiniz zor örneklerle test edin.
:::

::: warning Büyük harf kontrolünde Türkçe harfler
`[A-Z]` karakter sınıfı "Ç, Ğ, İ, Ö, Ş, Ü" harflerini içermez. "Ö" ile başlayan bir cümle, bu sınıfı kullanan bir bölücüye göre büyük harfle başlamaz ve önceki cümleye yapışır. Karakter sınıfına Türkçe büyük harfleri açıkça ekleyin ya da `str.isupper()` kullanın. Kısaltmaları karşılaştırırken de Türkçe I/İ kuralına göre küçültün ([Tokenizasyon hattı](../10-large-language-models/tokenization-pipeline)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Cümle tabanlı parçalama | sentence-based chunking | Metni cümlelere ayırıp cümleleri boyut sınırına kadar parçalarda toplamak. |
| Cümle sınırı belirleme | sentence boundary detection | Bir metinde cümlelerin nerede bittiğini bulmak. |
| Kısaltma | abbreviation | Bir sözcüğün kısaltılmış yazımı; Türkçede bazıları nokta alır ("Dr."). |
| Sıra sayısı | ordinal number | Sırayı bildiren sayı; rakamla yazıldığında nokta alır ("15."). |
| Denetimsiz öğrenme | unsupervised learning | Etiketlenmemiş veriden kalıp öğrenmek; Punkt böyle eğitilir. |
| İleriye ve geriye bakış | lookahead, lookbehind | Düzenli ifadede bir konumun önündeki ya da arkasındaki karaktere, onu silmeden bakmak. |

## Özet

::: tip Özet
- Cümle tabanlı parçalama, parça sınırlarını yalnızca cümle sınırlarına koyar ve cevap cümlelerinin bölünmesini önler.
- Türkçede nokta kısaltmalarda ("Dr.", "vb."), sıra sayılarında ("15."), saatlerde, tarihlerde ve büyük sayılarda da kullanılır; zor olanlar noktadan sonra boşluk gelen durumlardır.
- Dokuz zor örnekte basit bölücü 5/9, büyük harf koşullu bölücü 7/9, kısaltma ve sayı kurallı bölücü 7/9 doğru yaptı; son kural "20. Fark" ve cümle sonundaki "vb." örneklerini bozdu.
- "20. Fark" ile "4. Levent" aynı biçimdedir; bu belirsizliği kurallar değil, derlemden öğrenilen bilgi çözer.
- NLTK'nın Türkçe Punkt modeli (nltk 3.10.4) de 7/9 doğru yaptı, ama farklı örneklerde yanıldı; iki yaklaşımı birleştirip kendi örneklerinizle ölçün.
- Cümleleri bölüm içinde paketlemek örnek metinde 77 ile 136 karakter arası altı parça verdi; bir cümlelik örtüşme sınırdaki bağlamı taşır; sınırdan uzun cümleler ikinci bir bölme düzeyi ister.
:::

## Kaynaklar

- [TDK: Yazım kuralları, Nokta](https://tdk.gov.tr/icerik/yazim-kurallari/nokta/)
- [TDK: Yazım kuralları, Kısaltmalar](https://tdk.gov.tr/icerik/yazim-kurallari/kisaltmalar/)
- [TDK: Yazım kuralları, Sayıların yazılışı](https://tdk.gov.tr/icerik/yazim-kurallari/sayilarin-yazilisi/)
- [Kiss ve Strunk (2006): Unsupervised Multilingual Sentence Boundary Detection (ACL Anthology)](https://aclanthology.org/J06-4003/)
- [NLTK: nltk.tokenize.punkt modülü](https://www.nltk.org/api/nltk.tokenize.punkt.html)
- [NLTK veri dizini (punkt_tab dilleri)](https://raw.githubusercontent.com/nltk/nltk_data/gh-pages/index.xml)
- [LlamaIndex: Node parser modülleri (SentenceSplitter)](https://developers.llamaindex.ai/python/framework/module_guides/loading/node_parsers/modules/)
