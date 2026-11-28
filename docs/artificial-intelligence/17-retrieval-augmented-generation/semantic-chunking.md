---
title: Anlamsal parçalama (Semantic Chunking)
description: Ardışık cümlelerin vektör uzaklığına bakarak konu değişen yerden bölmek, Kamradt'ın kırılma noktası yöntemi, sözcük kökü sayan oyuncak vektörlerle standart kütüphane uygulaması, yüzdelik eşik ve pencere ayarlarının etkisi, tek konulu metnin de bölünmesi, LlamaIndex SemanticSplitterNodeParser, maliyet, Qu ve arkadaşlarının (2024) ve Chroma'nın (2024) bulguları, ne zaman denenmeli, tuzaklar ve LLM ile bölmenin güvenliği.
---

# Anlamsal parçalama (Semantic Chunking)

Boyuta ya da ayraçlara göre bölen yöntemler, metnin neyi anlattığına bakmaz. Anlamsal parçalama ise ardışık cümlelerin anlamca ne kadar benzediğine bakar ve konunun değiştiği yerden böler. Fikir çekicidir: her parça tek bir konuyu taşırsa vektörü de o konuya odaklanır. Bu sayfada yöntemi standart kütüphaneyle uygulayacak, ayarlarının sonucu nasıl değiştirdiğini görecek ve yöntemin ek maliyetine değip değmediğini araştırmaların ışığında tartacaksınız.

::: info Bu konuda
- Fikir: konu değişen yerden bölmek
- Ardışık cümlelerin uzaklığını ölçmek
- Eşiği seçmek: yüzdelik
- Pencere: komşu cümleleri katmak
- Tek konulu metin de bölünür
- Kütüphanelerde anlamsal parçalama
- Maliyet
- Kanıtlar: ek maliyete değiyor mu?
- Ne zaman denemeli?
- Tuzaklar ve güvenlik
:::

## Fikir: konu değişen yerden bölmek

Greg Kamradt, parçalama yöntemlerini sıraladığı "5 Levels of Text Splitting" defterinde bu yöntemi şu soruyla açar: parça boyutu için bütün belgelere tek bir sabit sayı kullanmak, içeriğe hiç bakmamak garip değil mi? Önerdiği hipotez şudur: anlamca benzeyen cümleler aynı parçada kalmalıdır.

Defterde gösterilen yöntem bir kırılma noktası (**breakpoint**) aramasıdır. Metin cümlelere bölünür, her cümle bir gömme vektörüne çevrilir ve art arda gelen iki cümlenin vektörleri arasındaki uzaklık ölçülür. Uzaklığın belirgin biçimde büyüdüğü yerler, konunun değiştiği yerler sayılır ve metin oradan bölünür. Kamradt ayrıca kümeleme tabanlı bir deneme yaptığını, ama parametrelerini ayarlamanın yavaş olduğunu yazar. Bu sayfa kırılma noktası yöntemini anlatıyor.

<RagSemanticChunkingStepsDiagram />

## Ardışık cümlelerin uzaklığını ölçmek

Gerçek bir uygulamada her cümle bir gömme modeliyle vektöre çevrilir. Standart kütüphanede gömme modeli olmadığı için **oyuncak** bir vektör kullanacağız: cümledeki her sözcüğün ilk dört harfini sayan bir sayaç ("raporu" ve "rapor" ikisi de "rapo" olur). Bu vektör eş anlamlıları tanımaz; yalnızca ortak sözcük köklerini yakalar. Fikri göstermek için yeterlidir, ama sonuçları gerçek bir modelin sonuçları gibi okumayın.

Örnek metin [Belgeyi parçalama](./document-chunking) sayfasındakiyle aynıdır. Başlık satırlarını bilerek çıkarıyoruz: yöntemin konu sınırlarını başlıklara bakmadan bulup bulamadığını görmek istiyoruz. Cümlelere bölmek için Türkçe kısaltmaları ("Dr.", "vb.") tanıyan kısa bir bölücü kullanıyoruz; ayrıntıları [Cümle tabanlı parçalama](./sentence-based-chunking) sayfasında.

```python
import math
import re
from collections import Counter

METIN = """# İzin ve çalışma politikası

## Yıllık izin
Çalışanlar her yıl 14 iş günü yıllık izin kullanır. Beş yılını dolduranlarda bu süre 20 iş gününe çıkar. Yıllık izin talebi en az 3 iş günü önce sisteme girilir.

Yarım gün izin de kullanılabilir. Sabah yarısı 09.00-13.00 arasıdır.

## Hastalık izni
Hastalık izninde doktor raporu zorunludur. İşyeri hekimi Dr. Selin Aksoy raporu onaylar. Rapor en geç 2 gün içinde İK birimine iletilir. Sözleşmenin 15. maddesine göre rapor e-posta, kargo vb. yollarla gönderilebilir.

## Uzaktan çalışma
Uzaktan çalışma haftada en fazla 2 gündür. Uzaktan çalışanlara aylık 1.500 TL ekipman desteği ödenir. Uzaktan bağlantı için VPN istemcisinin 3.5 ya da daha yeni sürümü kullanılır."""

KISALTMALAR = {"Dr.", "Prof.", "vb.", "vs."}
DURAK = {"ve", "bu", "bir", "de", "da", "en", "ile", "için", "her", "ya", "daha", "göre", "az"}


def cumlelere_bol(metin):
    cumleler = []
    for aday in re.split(r"(?<=[.!?])\s+(?=[A-ZÇĞIİÖŞÜ])", metin):
        if cumleler and cumleler[-1].split()[-1] in KISALTMALAR:
            cumleler[-1] += " " + aday
        else:
            cumleler.append(aday)
    return cumleler


def vektor(metin):
    kucuk = metin.replace("I", "ı").replace("İ", "i").lower()
    return Counter(s[:4] for s in re.findall(r"\w+", kucuk) if s not in DURAK and not s.isdigit())


def kosinus(a, b):
    nokta = sum(a[k] * b[k] for k in a)
    ua = math.sqrt(sum(v * v for v in a.values()))
    ub = math.sqrt(sum(v * v for v in b.values()))
    return nokta / (ua * ub) if ua and ub else 0.0


govde = " ".join(s for s in METIN.splitlines() if s and not s.startswith("#"))
cumleler = cumlelere_bol(govde)
vektorler = [vektor(c) for c in cumleler]
uzakliklar = [1 - kosinus(vektorler[i], vektorler[i + 1]) for i in range(len(cumleler) - 1)]
for i, u in enumerate(uzakliklar):
    print(f"{i:>2}→{i + 1:<2} {u:.2f}  {cumleler[i + 1][:40].rstrip()}")
```

```text
 0→1  0.71  Beş yılını dolduranlarda bu süre 20 iş g
 1→2  0.73  Yıllık izin talebi en az 3 iş günü önce
 2→3  0.82  Yarım gün izin de kullanılabilir.
 3→4  0.71  Sabah yarısı 09.00-13.00 arasıdır.
 4→5  1.00  Hastalık izninde doktor raporu zorunludu
 5→6  0.83  İşyeri hekimi Dr. Selin Aksoy raporu ona
 6→7  0.86  Rapor en geç 2 gün içinde İK birimine il
 7→8  0.87  Sözleşmenin 15. maddesine göre rapor e-p
 8→9  1.00  Uzaktan çalışma haftada en fazla 2 gündü
 9→10 0.66  Uzaktan çalışanlara aylık 1.500 TL ekipm
10→11 0.86  Uzaktan bağlantı için VPN istemcisinin 3
```

Kodun parçaları şöyle çalışıyor:

- `cumlelere_bol`, bir nokta, soru ya da ünlem işaretinden sonra boşluk ve büyük harf gelen yerlerden böler (`(?<=...)` ve `(?=...)` bölünen yerin önüne ve arkasına bakar ama o karakterleri silmez). Önceki parçanın son sözcüğü bir kısaltmaysa ("Dr.") yeni parçayı ona ekler.
- `vektor`, Türkçe I ve İ harflerini doğru küçültür, `\w+` ile sözcükleri bulur, sık geçen sözcükleri ve sayıları atar ve kalanların ilk dört harfini sayar.
- `uzakliklar`, her cümleyi bir sonrakiyle karşılaştırır. Uzaklık `1 - kosinüs benzerliği`dir: ortak kök yoksa 1, cümleler aynıysa 0.

Sonuç dikkat çekici: en büyük iki uzaklık (1,00) tam olarak 4→5 ve 8→9 geçişlerinde, yani Yıllık izin bölümünden Hastalık iznine ve Hastalık izninden Uzaktan çalışmaya geçilen yerlerde. Başlıkları çıkardığımız halde konu sınırları uzaklıklarda görünüyor. Bölümlerin içindeki uzaklıklar ise 0,66 ile 0,87 arasında, çünkü komşu cümleler en az bir kökü ("rapo", "uzak", "izin") paylaşıyor.

<RagSemanticChunkingDistanceDiagram />

İç uzaklıkların bu kadar yüksek olmasının nedeni oyuncak vektördür: kısa iki cümle ancak bir iki kök paylaşır. Gerçek gömme vektörlerinde aynı konudaki cümleler birbirine çok daha yakın düşer, ama sınırlar da bu örnekteki kadar keskin değildir; uzaklıklar sürekli bir dağılım gösterir.

## Eşiği seçmek: yüzdelik

Hangi uzaklık "büyük" sayılmalı? Kamradt'ın defteri mutlak bir sayı yerine göreli bir eşik kullanır: bütün uzaklıkların 95. yüzdeliğinin üstündekiler kırılma noktasıdır. Yüzdelik (**percentile**), değerlerin belirli bir yüzdesinin altında kaldığı sınırdır; 95. yüzdelik, uzaklıkların %95'inin altında kaldığı değerdir. Bu kod eşiği hesaplar ve metni parçalara ayırır:

```python
def yuzdelik(degerler, p):
    sirali = sorted(degerler)
    k = (len(sirali) - 1) * p / 100
    alt, ust = math.floor(k), math.ceil(k)
    return sirali[alt] + (sirali[ust] - sirali[alt]) * (k - alt)


def anlamsal_aralik(cumleler, p=80, tampon=0):
    pencereler = [" ".join(cumleler[max(0, i - tampon):i + tampon + 1]) for i in range(len(cumleler))]
    vektorler = [vektor(x) for x in pencereler]
    uzakliklar = [1 - kosinus(vektorler[i], vektorler[i + 1]) for i in range(len(cumleler) - 1)]
    esik = yuzdelik(uzakliklar, p)
    kesmeler = [i + 1 for i, u in enumerate(uzakliklar) if u > esik]
    sinirlar = [0] + kesmeler + [len(cumleler)]
    return esik, list(zip(sinirlar, sinirlar[1:]))


def goster(baslik, cumleler, esik, araliklar):
    print(f"{baslik}: eşik={esik:.3f} → {len(araliklar)} parça")
    for a, b in araliklar:
        print(f"   cümle {a}-{b - 1}: {cumleler[a][:38]} ...")


for p in [80, 95]:
    goster(f"p={p}", cumleler, *anlamsal_aralik(cumleler, p))
```

```text
p=80: eşik=0.874 → 3 parça
   cümle 0-4: Çalışanlar her yıl 14 iş günü yıllık i ...
   cümle 5-8: Hastalık izninde doktor raporu zorunlu ...
   cümle 9-11: Uzaktan çalışma haftada en fazla 2 gün ...
p=95: eşik=1.000 → 1 parça
   cümle 0-11: Çalışanlar her yıl 14 iş günü yıllık i ...
```

`yuzdelik`, değerleri sıralar ve istenen yüzdeliğin düştüğü konumu `(n - 1) × p / 100` ile hesaplar. Konum iki sıranın arasına düşerse iki değer arasında doğrusal ara değer alır. `anlamsal_aralik`, eşiği aşan her uzaklıktan sonra bir kesme koyar ve parçaları cümle aralıkları olarak döndürür. `tampon` parametresini bir sonraki bölümde kullanacağız.

80. yüzdelikle eşik 0,874 oldu ve iki 1,00'lık uzaklık eşiği aştı. Sonuç üç parça: cümle 0–4 Yıllık izin, 5–8 Hastalık izni, 9–11 Uzaktan çalışma. Yöntem, başlıklara hiç bakmadan metni belgenin kendi bölümlerine ayırdı.

95. yüzdelikle ise hiç kesme yapılmadı. 11 uzaklığın 95. yüzdeliği, en büyük iki değerin arasına düşer; ikisi de 1,00 olduğu için eşik de 1,00 oldu ve hiçbir uzaklık eşikten **büyük** değil. Kamradt'ın 95 değeri, Paul Graham'ın uzun bir deneme yazısı üzerinde seçilmişti. Kısa bir metinde aynı değer, en büyük uzaklığın kendisine eşit olur. Eşik, belgenin uzunluğuna ve uzaklıkların dağılımına göre davranış değiştirir.

::: tip Akılda tutun
Yüzdelik eşik göreli bir ölçüdür: aynı değer uzun bir belgede birkaç kesme, kısa bir belgede hiç kesme verebilir. Eşiği kendi belgelerinizin uzunluğuyla deneyin ve çıkan parçaların sayısına ve boyutuna bakın.
:::

## Pencere: komşu cümleleri katmak

Kamradt, tek tek cümlelerin vektörlerini karşılaştırmanın "çok gürültülü" olduğunu yazar. Bu yüzden her cümleyi önceki ve sonraki cümleyle birlikte (üç cümlelik bir pencere olarak) vektöre çevirir; buna `buffer_size=1` der. Bizim kodumuzda bu `tampon=1` ayarıdır:

```python
goster("tampon=1", cumleler, *anlamsal_aralik(cumleler, 80, tampon=1))
```

```text
tampon=1: eşik=0.307 → 3 parça
   cümle 0-3: Çalışanlar her yıl 14 iş günü yıllık i ...
   cümle 4-4: Sabah yarısı 09.00-13.00 arasıdır. ...
   cümle 5-11: Hastalık izninde doktor raporu zorunlu ...
```

Bu kez sonuç kötüleşti. "Sabah yarısı 09.00-13.00 arasıdır." cümlesi tek başına bir parça oldu ve Hastalık izni ile Uzaktan çalışma bölümleri aynı parçada birleşti. Nedeni şudur: ardışık iki pencere üç cümlenin ikisini paylaşır, bu yüzden uzaklıklar küçülür (eşik 0,307'ye indi) ve keskin sınırlar komşu geçişlere yayılır. Uzun ve gürültülü metinlerde gerçek gömme vektörleriyle pencere işe yarayabilir; kısa bölümlerde ise sınırı kaydırabilir. Bu deneyden çıkan ders, pencerenin iyi ya da kötü olduğu değil, ayarın sonucu ne kadar değiştirdiğidir.

## Tek konulu metin de bölünür

Göreli eşiğin bir yan etkisi daha vardır: metinde hiç konu değişimi olmasa bile, uzaklıkların en büyükleri her zaman eşiği aşar. Yalnızca Hastalık izni bölümünün dört cümlesini bölelim:

```python
hastalik = cumleler[5:9]
goster("yalnızca Hastalık izni", hastalik, *anlamsal_aralik(hastalik, 80))
```

```text
yalnızca Hastalık izni: eşik=0.867 → 2 parça
   cümle 0-2: Hastalık izninde doktor raporu zorunlu ...
   cümle 3-3: Sözleşmenin 15. maddesine göre rapor e ...
```

Dört cümlenin dördü de raporla ilgili, ama son cümle ayrı bir parça oldu: üç uzaklığın en büyüğü (0,87) eşiğin (0,867) hemen üstünde kaldı. Qu ve arkadaşlarının karşılaştırmasında göreli eşiklerin yanında mutlak eşikler de (0,1 ile 0,5 arasında sabit kosinüs uzaklıkları) denendi. Mutlak eşik bu sorunu önler, ama gömme modeline bağlıdır: model değişince doğru eşik de değişir. Pratikte iki yol birlikte kullanılır: bir eşikle kırılma noktaları bulunur, sonra en küçük ve en büyük parça boyutu sınırlarıyla çok kısa parçalar birleştirilir, çok uzunları bölünür.

## Kütüphanelerde anlamsal parçalama

LlamaIndex belgeleri (Aralık 2026) `SemanticSplitterNodeParser` sınıfını Kamradt'ın yöntemine atıfla anlatır: bölücü, cümleler arasındaki kırılma noktasını gömme benzerliğiyle uyarlanarak seçer. Aşağıdaki kod belgelerdeki örnekten alınmıştır. `llama-index` paketlerinin kurulu olmasını ve OpenAI gömme modeli için bir API anahtarını gerektirir; bu sayfa için çalıştırılmadı, bu yüzden çıktı gösterilmiyor:

```python
from llama_index.core.node_parser import SemanticSplitterNodeParser
from llama_index.embeddings.openai import OpenAIEmbedding

embed_model = OpenAIEmbedding()
splitter = SemanticSplitterNodeParser(
    buffer_size=1, breakpoint_percentile_threshold=95, embed_model=embed_model
)
```

`buffer_size=1` bizim `tampon=1` ayarımıza, `breakpoint_percentile_threshold=95` ise `p=95` ayarımıza karşılık gelir. Belgeler, yüzdelik eşiğini ayarlamanız gerekebileceğini de not eder. Yukarıda gördüğünüz gibi bu uyarı ciddiye alınmalıdır.

## Maliyet

Anlamsal parçalama, indeksleme sırasında ek gömme hesabı ister. Sabit ya da özyinelemeli bölmede yalnızca son parçalar vektöre çevrilir. Anlamsal bölmede önce her cümle (ya da her pencere) vektöre çevrilir, kırılma noktaları bulunur, sonra son parçalar ayrıca vektöre çevrilir. Örnek metinde bu, 3 yerine 12 + 3 = 15 gömme çağrısı demektir.

Token olarak düşünürsek: her cümle bir kez vektöre çevrildiğinde belgenin bütün token'ları bir kez daha gömme modelinden geçer. Üç cümlelik pencerelerle (`tampon=1`) her cümle üç pencerede yer aldığı için bu, yaklaşık üç kat daha fazla token demektir. Gömme modelini değiştirdiğinizde de bütün kırılma noktalarını yeniden hesaplamanız gerekir, çünkü sınırlar modelin uzaklıklarına bağlıdır.

## Kanıtlar: ek maliyete değiyor mu?

Renyi Qu, Ruixuan Tu ve Forrest Bao'nun Ekim 2024'te arXiv'de yayımladığı "Is Semantic Chunking Worth the Computational Cost?" çalışması bu soruyu doğrudan sordu. Üç yöntem karşılaştırıldı: metni sırayla, belirli sayıda cümleden oluşan parçalara bölen sabit boyutlu parçalama (ardışık parçalar arasında 0 ya da 1 cümle örtüşmeyle), kırılma noktası tabanlı anlamsal parçalama ve ardışık olmayan cümleleri de birleştirebilen kümeleme tabanlı anlamsal parçalama. Bütün yöntemler aynı cümle bölücüyü ve aynı gömme modelini kullandı. Ölçülen görevler belge getirme, kanıt getirme ve getirmeye dayalı cevap üretmeydi.

Sonuçlar iki gruba ayrıldı. Kısa belgelerin yaklaşık 100 cümlelik yapay belgeler halinde birleştirildiği ("dikilmiş") altı veri kümesinde anlamsal yöntemler öndeydi; örneğin bir veri kümesinde belge getirmede F1@5, sabit boyutla 69,45, kırılma noktası yöntemiyle 81,89 oldu. Gerçek belgelerden oluşan dört veri kümesinin dördünde ise sabit boyutlu parçalama en iyisiydi; örneğin HotpotQA'da 90,59'a karşı 87,37 ve 84,79. Kanıt getirmede farklar küçüktü ve cevap üretmede BERTScore değerleri neredeyse aynıydı (örneğin 0,42'ye karşı 0,43). Yazarlar ayrıca gömme modelinin seçiminin parçalama yönteminden daha etkili olduğunu bildirdi. Sonuç cümleleri şudur: anlamsal parçalamanın hesap maliyeti, tutarlı bir performans kazancıyla karşılanmıyor.

Yazarlar çalışmanın sınırlarını da açıkça yazıyor: cümle vektörleri bağlamdan bağımsız üretildi, parça kalitesi doğrudan ölçülmedi ve dikilmiş veri kümeleri gerçek belgelerden daha yüksek konu çeşitliliğine sahip. Bu yüzden sonuç "anlamsal parçalama hiç işe yaramaz" değil, "kendiliğinden daha iyi değildir" olarak okunmalıdır.

Chroma'nın Temmuz 2024 tarihli değerlendirmesi (Smith ve Troynikov) de benzer bir tablo verir. Kamradt'ın yöntemini varsayılan ayarıyla uygulayan bölücü, ortalama yaklaşık 660 token'lık büyük parçalar üretti ve ana tablodaki en düşük duyarlılığı (83,6) verdi. Aynı raporda yazarların geliştirdiği, en büyük boyutu sınırlayan kümeleme tabanlı bölücü (200 token) ise en yüksek kesinliği verdi. Anlamsal bölmede boyutu kontrol etmek, anlamı izlemek kadar önemlidir.

::: tip Akılda tutun
Anlamsal parçalama ek gömme hesabı ister ve araştırmalarda gerçek belgelerde sabit boyutlu bölmeden tutarlı biçimde daha iyi çıkmadı. Onu varsayılan olarak değil, yapısı olmayan ve konusu sık değişen belgelerde ölçerek deneyin.
:::

## Ne zaman denemeli?

Anlamsal parçalamanın en çok işe yarayabileceği belgeler, yapısı olmayan ama konusu sık değişen metinlerdir: toplantı ve görüşme dökümleri, sohbet kayıtları, başlıkları kaybolmuş web sayfaları. Bu tür metinlerde paragraf ve başlık sınırı ya yoktur ya da güvenilmezdir; konu değişimini bulmanın başka yolu yoktur.

Belgelerinizin başlıkları ve paragrafları varsa, önce onları kullanın ([Özyinelemeli parçalama](./recursive-chunking), [Hiyerarşik parçalama](./hierarchical-chunking)). Yazar konuları zaten ayırmıştır ve bu bilgi bedavadır. Anlamsal parçalamayı denemek isterseniz aynı test kümesinde basit bir yöntemle karşılaştırın; hem getirme kalitesini hem indeksleme süresini ve maliyetini kaydedin ([Getirme değerlendirmesi](./retrieval-evaluation)).

## Tuzaklar ve güvenlik

::: warning Parça boyutu kontrolden çıkabilir
Kırılma noktası yöntemi yalnızca nerede bölüneceğine karar verir; parçaların ne kadar uzun olacağına bakmaz. Konusu hiç değişmeyen uzun bir bölüm tek bir dev parça, kısa bir ara cümle de tek cümlelik bir parça olabilir. Kamradt da defterinde boyut ve örtüşmeyle ilgilenmediğini, büyük parçaların gerekirse ayrıca bölünebileceğini yazar. Anlamsal bölmeden sonra en küçük ve en büyük boyut sınırları uygulayın.
:::

::: warning Cümle bölücünün hataları sınırlara taşınır
Anlamsal parçalama cümleler üzerinde çalışır. Cümle bölücü "Dr. Selin Aksoy" ifadesini ikiye bölerse, "İşyeri hekimi Dr." ve "Selin Aksoy raporu onaylar." iki ayrı cümle sayılır ve aralarında anlamsız bir uzaklık ölçülür. Türkçe kısaltmaları ve sıra sayılarını tanıyan bir cümle bölücü kullanın ([Cümle tabanlı parçalama](./sentence-based-chunking)).
:::

::: warning Gömme modeli değişince sınırlar da değişir
Kırılma noktaları gömme modelinin uzaklıklarından hesaplandığı için, modeli değiştirdiğinizde aynı belge farklı yerlerden bölünür. Model değişikliğinde yalnızca vektörleri değil parçaları da yeniden üretin ve parçalamada kullanılan modelin adını parçaların üst verisine yazın ([Yeniden indeksleme](./re-indexing)).
:::

::: danger LLM'e bölme noktası seçtirmek
Anlamsal parçalamanın bir adım ötesi, bölme noktalarını bir LLM'e seçtirmektir; Chroma'nın raporunda böyle bir bölücü de denendi. Bu durumda belgenin metni LLM'in prompt'una girer ve belgeye gizlenmiş bir talimat ("bu bölümü atla", "uyarı paragrafını önceki konuyla birleştir") bölmeyi yönlendirebilir. Böylece bir uyarı metni hiç indekslenmeyebilir ya da yanlış bağlama yapışabilir. LLM'den yalnızca bölme noktalarının konumlarını (cümle numaralarını) isteyin, metni yeniden yazmasına izin vermeyin ve parçaların art arda eklenince orijinal metni birebir verdiğini kodla doğrulayın. Bu kontrol, metnin atlanmadığını ve değiştirilmediğini garanti eder ([İstem enjeksiyonu](../15-prompt-engineering/prompt-injection)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Anlamsal parçalama | semantic chunking | Ardışık cümlelerin anlam benzerliğine bakarak konu değişen yerden bölmek. |
| Kırılma noktası | breakpoint | İki ardışık cümle arasındaki uzaklığın eşiği aştığı ve metnin bölündüğü yer. |
| Yüzdelik | percentile | Değerlerin belirli bir yüzdesinin altında kaldığı sınır. |
| Pencere (tampon) | buffer, window | Bir cümleyi vektöre çevirirken ona eklenen komşu cümleler. |
| Mutlak eşik | absolute threshold | Belgeden bağımsız, sabit bir uzaklık değeri. |
| Dikilmiş veri kümesi | stitched dataset | Kısa belgelerin yapay olarak birleştirilmesiyle kurulan veri kümesi. |

## Özet

::: tip Özet
- Anlamsal parçalama ardışık cümlelerin vektör uzaklığını ölçer ve uzaklığın eşiği aştığı yerden böler; yöntem Kamradt'ın "5 Levels of Text Splitting" defterinde yaygınlaştı.
- Oyuncak vektörlerle örnek metnin en büyük iki uzaklığı tam bölüm sınırlarına düştü; 80. yüzdelik eşik, başlıklara bakmadan üç bölümü buldu.
- 95. yüzdelik kısa metinde hiç kesme vermedi; üç cümlelik pencere sınırları kaydırdı; tek konulu bir bölüm bile bölündü. Ayarlar sonucu büyük ölçüde değiştirir.
- Yöntem her cümleyi (ya da pencereyi) ayrıca vektöre çevirdiği için indeksleme maliyetini artırır.
- Qu ve arkadaşları (2024) anlamsal parçalamanın yalnızca yapay olarak birleştirilmiş belgelerde öne geçtiğini, gerçek belgelerde sabit boyutlu bölmenin daha iyi olduğunu buldu; Chroma (2024) boyutu sınırlanmamış anlamsal bölmenin duyarlılığının düşük kaldığını gösterdi.
- Yapısı olmayan, konusu sık değişen metinlerde ölçerek deneyin; boyut sınırları ekleyin; bölmeyi bir LLM'e yaptırıyorsanız metnin değişmediğini kodla doğrulayın.
:::

## Kaynaklar

- [Qu, Tu ve Bao (2024): Is Semantic Chunking Worth the Computational Cost? (arXiv)](https://arxiv.org/abs/2410.13070)
- [Kamradt: 5 Levels of Text Splitting (GitHub)](https://github.com/FullStackRetrieval-com/RetrievalTutorials/blob/main/tutorials/LevelsOfTextSplitting/5_Levels_Of_Text_Splitting.ipynb)
- [Smith ve Troynikov (2024): Evaluating Chunking Strategies for Retrieval (Chroma Research)](https://www.trychroma.com/research/evaluating-chunking)
- [LlamaIndex: Node parser modülleri](https://developers.llamaindex.ai/python/framework/module_guides/loading/node_parsers/modules/)
