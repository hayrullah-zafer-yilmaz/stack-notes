---
title: Parça boyutu (Chunk Size)
description: Parça boyutunun karakter, sözcük ve token olarak ölçülmesi, küçük ve büyük parçaların getirme kalitesine etkisi, örnek metinde boyutu değiştirip isabet ve kesinliği ölçmek, bağlam bütçesi ve indeks maliyeti hesabı, gömme modeli ve LLM sınırları, Chroma (2024) ve NVIDIA (2025) bulguları, LangChain ve OpenAI varsayılanları, boyut seçme yöntemi, tuzaklar ve güvenlik.
---

# Parça boyutu (Chunk Size)

Hangi parçalama yöntemini seçerseniz seçin, bir parçanın en fazla ne kadar uzun olacağına da karar vermeniz gerekir. Bu sayı küçük bir ayar gibi görünür, ama getiricinin neyi bulabileceğini, modelin bağlamına ne kadar ilgisiz metin gireceğini ve indeksin ne kadar yer tutacağını birlikte belirler. Bu sayfada parça boyutunun nasıl ölçüldüğünü, küçük ve büyük parçaların neyi kazandırıp neyi kaybettirdiğini ve boyutun ölçerek nasıl seçileceğini göreceksiniz.

::: info Bu konuda
- Boyut neyle ölçülür?
- Küçük ve büyük parçanın bedeli
- Boyutu örnek metinde değiştirmek
- Bağlam bütçesi ve indeks maliyeti
- Modelin sınırları
- Araştırmalar ve varsayılan ayarlar
- Boyut nasıl seçilir?
- Tuzaklar ve güvenlik
:::

## Boyut neyle ölçülür?

Parça boyutu (**chunk size**), bir parçanın en fazla uzunluğudur. Ama "uzunluk" üç farklı birimle ölçülebilir ve birimler arasındaki fark küçük değildir:

- **Karakter:** En kolay ölçüdür; Python'da `len(metin)`. Gömme modellerinin ve LLM'lerin sınırları ise karakterle değil token'la verilir.
- **Sözcük:** Boşluklardan bölmekle sayılır. Türkçede tek bir sözcük birçok ek taşıyabildiği için sözcük sayısı token sayısını iyi tahmin etmez.
- **Token:** Modelin tokenizer'ının saydığı birimdir ve modelin sınırına doğrudan karşılık gelir. Ayrıntılar [Token tabanlı parçalama](./token-based-chunking) sayfasında.

Kütüphaneler farklı birimler kullanır. LangChain'in `langchain-text-splitters` paketinde (1.2.0) bütün bölücülerin ortak sınıfı `TextSplitter`, uzunluğu varsayılan olarak `length_function=len` ile, yani **karakterle** ölçer; varsayılan değerler `chunk_size=4000` ve `chunk_overlap=200` karakterdir. OpenAI'nin vektör depoları ise boyutu **token** olarak alır: Retrieval rehberine göre (Aralık 2026) varsayılan 800 token'dır ve 100 ile 4.096 token arasında bir değer seçilebilir. Aynı "800" sayısı iki sistemde çok farklı uzunluklar anlatır.

::: tip Akılda tutun
Bir parça boyutu sayısını gördüğünüzde önce birimini sorun: karakter mi, token mı? Modelin sınırları token'la verildiği için boyutu, kullandığınız gömme modelinin token'larıyla ölçmek en güvenli yoldur.
:::

## Küçük ve büyük parçanın bedeli

Parça boyutu iki karşıt isteği dengeler. Parça küçüldükçe vektörü tek bir fikre odaklanır ve getirilen metnin büyük kısmı soruyla ilgilidir. Parça büyüdükçe ise metin kendi başına anlaşılır kalır, ama ilgisiz kısımlar da bağlama girer.

<RagChunkSizeTradeoffDiagram />

Küçük parçaların bedeli üç biçimde görülür. Birincisi, cevap cümlesi iki parçaya bölünebilir. İkincisi, "bu süre", "bu oran", "söz konusu belge" gibi ifadeler neye işaret ettiklerini kaybeder; "Bu süre 20 iş gününe çıkar." cümlesi tek başına okunduğunda hangi sürenin kastedildiği anlaşılmaz. Üçüncüsü, aynı bilgi için daha çok parça getirmek gerekir; ilk k değerini artırmazsanız cevap için gereken parçalardan biri dışarıda kalır.

Büyük parçaların bedeli de üç biçimde görülür. Birincisi, vektör birkaç konunun karışımı olur ve seyrelir ([Belge gömme vektörleri](../16-embeddings-and-vector-databases/document-embeddings)). İkincisi, getirilen her parça soruyla ilgisiz cümleler de taşır; bu cümleler token bütçesini harcar ve modelin dikkatini dağıtır. Üçüncüsü, bağlama daha az parça sığar; soru iki farklı bölümdeki bilgiyi birleştirmeyi gerektiriyorsa, ikinci bölüme yer kalmayabilir.

## Boyutu örnek metinde değiştirmek

Etkiyi görmek için [Belgeyi parçalama](./document-chunking) sayfasındaki örnek metni beş farklı boyutla bölelim ve her boyutta üç soruya cevap arayalım. Parçalayıcı sözcükleri bölmez: bir parçaya, boyutu aşmadığı sürece sözcük ekler. Getirici için **oyuncak** bir gömme fonksiyonu kullanıyoruz: her sözcüğün ilk dört harfini sayar ("raporu" ve "rapor" ikisi de "rapo" olur). Gerçek bir model değildir; yalnızca ortak sözcük köklerini yakalar.

Her soru için cevabı içeren cümleyi elle yazdık. İki şey ölçüyoruz. **İsabet**, en yüksek puanlı parçanın cevap cümlesini eksiksiz içerip içermediğidir. **Kesinlik** ise isabetli parçalarda cevap cümlesinin parçanın ne kadarını oluşturduğudur: 1'e yakınsa parçanın neredeyse tamamı cevaptır, 0'a yakınsa parça çoğunlukla ilgisiz metindir.

```python
import math
from collections import Counter

METIN = """# İzin ve çalışma politikası

## Yıllık izin
Çalışanlar her yıl 14 iş günü yıllık izin kullanır. Beş yılını dolduranlarda bu süre 20 iş gününe çıkar. Yıllık izin talebi en az 3 iş günü önce sisteme girilir.

Yarım gün izin de kullanılabilir. Sabah yarısı 09.00-13.00 arasıdır.

## Hastalık izni
Hastalık izninde doktor raporu zorunludur. İşyeri hekimi Dr. Selin Aksoy raporu onaylar. Rapor en geç 2 gün içinde İK birimine iletilir. Sözleşmenin 15. maddesine göre rapor e-posta, kargo vb. yollarla gönderilebilir.

## Uzaktan çalışma
Uzaktan çalışma haftada en fazla 2 gündür. Uzaktan çalışanlara aylık 1.500 TL ekipman desteği ödenir. Uzaktan bağlantı için VPN istemcisinin 3.5 ya da daha yeni sürümü kullanılır."""

DURAK = {"ve", "bu", "bir", "de", "da", "en", "ile", "için", "her", "ya", "daha", "kaç", "ne", "göre"}


def kucult(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


def vektor(metin):
    sozcukler = [s.strip(".,:;?!'\"()") for s in kucult(metin).split()]
    return Counter(s[:4] for s in sozcukler if s and s not in DURAK)


def kosinus(a, b):
    nokta = sum(a[k] * b[k] for k in a)
    ua = math.sqrt(sum(v * v for v in a.values()))
    ub = math.sqrt(sum(v * v for v in b.values()))
    return nokta / (ua * ub) if ua and ub else 0.0


def sozcukle_paketle(metin, boyut):
    parcalar, simdiki = [], ""
    for sozcuk in metin.split():
        aday = f"{simdiki} {sozcuk}" if simdiki else sozcuk
        if len(aday) > boyut and simdiki:
            parcalar.append(simdiki)
            aday = sozcuk
        simdiki = aday
    if simdiki:
        parcalar.append(simdiki)
    return parcalar


SORULAR = [
    ("Hastalık raporu kaç gün içinde iletilmeli?", "Rapor en geç 2 gün içinde İK birimine iletilir."),
    ("VPN sürümü ne olmalı?", "VPN istemcisinin 3.5 ya da daha yeni sürümü kullanılır."),
    ("Beş yıldan sonra yıllık izin kaç gün?", "Beş yılını dolduranlarda bu süre 20 iş gününe çıkar."),
]

govde = " ".join(METIN.replace("#", "").split())
print("boyut  parça  isabet  ort.kesinlik")
for boyut in [60, 120, 240, 480, 800]:
    parcalar = sozcukle_paketle(govde, boyut)
    vektorler = [vektor(p) for p in parcalar]
    isabet, kesinlikler = 0, []
    for soru, cevap in SORULAR:
        sv = vektor(soru)
        en_iyi = max(range(len(parcalar)), key=lambda i: kosinus(sv, vektorler[i]))
        if cevap in parcalar[en_iyi]:
            isabet += 1
            kesinlikler.append(len(cevap) / len(parcalar[en_iyi]))
    ort = sum(kesinlikler) / len(kesinlikler) if kesinlikler else 0.0
    print(f"{boyut:<6} {len(parcalar):<6} {isabet}/{len(SORULAR)}     {ort:.2f}")
```

```text
boyut  parça  isabet  ort.kesinlik
60     12     0/3     0.00
120    6      2/3     0.45
240    3      3/3     0.22
480    2      3/3     0.15
800    1      3/3     0.07
```

Kodun parçaları şöyle çalışıyor:

- `kucult`, Türkçe büyük I ve İ harflerini önce elle küçültür, sonra `lower()` uygular. Python'un `lower()` fonksiyonu "I" harfini "i" yaptığı için bu adım gerekir ([Tokenizasyon hattı](../10-large-language-models/tokenization-pipeline)).
- `vektor`, noktalamayı atar, sık geçen ve anlam taşımayan sözcükleri (`DURAK`) çıkarır ve kalan sözcüklerin ilk dört harfini `Counter` ile sayar. Sonuç, sözcük köklerinden oluşan seyrek bir vektördür.
- `sozcukle_paketle`, sözcükleri sırayla mevcut parçaya ekler. Ekleme boyutu aşacaksa mevcut parçayı kapatır ve yeni parçaya o sözcükle başlar. Böylece hiçbir sözcük bölünmez.
- Ana döngü her boyut için parçaları ve vektörlerini üretir. Her soru için kosinüs benzerliği en yüksek parçayı seçer, cevap cümlesinin o parçada olup olmadığına bakar ve isabet varsa `len(cevap) / len(parça)` oranını kaydeder.

Sonuçlar küçük bir metinde bile beklenen eğilimi gösteriyor. 60 karakterlik parçalar cevap cümlelerinin hepsinden kısa; hiçbir cümle tek bir parçaya sığmadığı için isabet 0/3. 120 karakterde iki soru doğru cevaplanıyor ve kesinlik en yüksek değerinde (0,45). 240 karakter ve üstünde üç sorunun üçü de bulunuyor, ama kesinlik hızla düşüyor: 800 karakterde bütün metin tek parça ve getirilen metnin yalnızca %7'si cevap.

120 karakterde neden bir soru kaçtı? İlk iki parçanın sınırına bakalım:

```python
parcalar = sozcukle_paketle(govde, 120)
print(repr(parcalar[0][-32:]), "|", repr(parcalar[1][:26]))
```

```text
'nır. Beş yılını dolduranlarda bu' | 'süre 20 iş gününe çıkar. Y'
```

Cevap cümlesi "Beş yılını dolduranlarda bu | süre 20 iş gününe çıkar." diye iki parçaya bölündü. Sözcükler bütün kaldı ama cümle bölündü. Cümle sınırına saygı gösteren bir parçalayıcı bu sorunu azaltır ([Cümle tabanlı parçalama](./sentence-based-chunking)); örtüşme de bir çözümdür ([Parça örtüşmesi](./chunk-overlap)).

::: tip Akılda tutun
Parça küçüldükçe getirilen metnin daha büyük kısmı ilgili olur, ama cevabın bölünme riski artar. Parça büyüdükçe cevap bir parçada kalır, ama bağlama giren ilgisiz metin artar. İkisini birlikte ölçün.
:::

## Bağlam bütçesi ve indeks maliyeti

Boyut seçimi iki ayrı bütçeyi de etkiler. Biri modelin bağlamına ayırdığınız token sayısıdır, öbürü indeksin bellekte ve diskte tuttuğu yerdir. Aşağıdaki hesap **varsayımsal** bir koleksiyon kullanıyor: 1.200 token'lık 4.000 belge, 1.024 boyutlu ve her sayısı 4 baytlık (`float32`) vektörler ve parçalar için ayrılmış 4.000 token'lık bir bağlam bütçesi. Her belgenin eşit parçalara bölündüğünü varsayıyoruz.

```python
import math

belge_sayisi = 4_000
belge_token = 1_200
vektor_bayt = 1_024 * 4
baglam_butcesi = 4_000

print("hedef  gerçek boyut  parça sayısı  vektör (MB)  bağlama sığan")
for hedef in [128, 256, 512, 1_024, 2_048]:
    belge_basina = math.ceil(belge_token / hedef)
    gercek = belge_token / belge_basina
    parca_sayisi = belge_sayisi * belge_basina
    mb = parca_sayisi * vektor_bayt / 1_000_000
    sigan = int(baglam_butcesi // gercek)
    print(f"{hedef:<6} {gercek:<13.0f} {parca_sayisi:<13} {mb:<12.1f} {sigan}")
```

```text
hedef  gerçek boyut  parça sayısı  vektör (MB)  bağlama sığan
128    120           40000         163.8        33
256    240           20000         81.9         16
512    400           12000         49.2         10
1024   600           8000          32.8         6
2048   1200          4000          16.4         3
```

`belge_basina`, bir belgenin hedef boyuta göre kaç parçaya bölüneceğidir; `math.ceil` yukarı yuvarlar. `gercek`, belge eşit bölündüğünde bir parçanın uzunluğudur: 1.200 token'lık bir belge 512 token hedefiyle 3 parçaya bölünür ve her parça 400 token olur. Vektör belleği parça sayısıyla doğru orantılıdır.

Tablodan üç ders çıkıyor. Birincisi, boyutu yarıya indirmek parça sayısını ve vektör belleğini yaklaşık iki katına çıkarır. İkincisi, aynı bağlam bütçesine küçük parçalardan çok daha fazlası sığar: 33 parça ile 3 parça arasındaki fark, cevabın kaç farklı yerden toplanabileceğini belirler. Üçüncüsü, hedef boyut belge uzunluğunu aşınca artık bir şey değişmez: 2.048 token hedefiyle her belge tek parçadır.

<RagChunkSizeBudgetDiagram />

Bu yüzden boyutu ve ilk k değerini birlikte ayarlayın. Parçaları yarıya küçültüp ilk k değerini sabit tutarsanız, modele giden toplam metin de yarıya iner ve bazı sorularda cevabın bir kısmı dışarıda kalır. Getirilen parçaların bağlama nasıl yerleştirildiği [Bağlamı birleştirme](./context-assembly) sayfasında anlatılıyor.

## Modelin sınırları

Parça boyutunun iki sert üst sınırı vardır.

**Gömme modelinin sınırı.** Her gömme modeli en fazla belirli sayıda token okur ve fazlasını çoğu zaman hata vermeden keser. `all-MiniLM-L6-v2` için bu sınır 256 alt sözcük parçasıdır ([Belge gömme vektörleri](../16-embeddings-and-vector-databases/document-embeddings)). OpenAI'nin belgelerine göre (Aralık 2026) `text-embedding-3-small` ve `text-embedding-3-large` modellerinin girdi sınırı 8.192 token'dır. Parçalarınız bu sınırı aşıyorsa, vektör parçanın yalnızca başını temsil eder ve sonundaki bilgi aramada hiç bulunamaz.

**LLM'in bağlam penceresi.** Bağlama giren toplam metin, sistem prompt'u, kullanıcının sorusu, ilk k parça ve modelin üreteceği cevap için ayrılan yerin toplamıdır. Bu toplam modelin bağlam penceresini aşmamalıdır ([Bağlam uzunluğu](../10-large-language-models/context-length)). Pencere çok büyük olsa bile, her ek token maliyeti ve gecikmeyi artırır.

## Araştırmalar ve varsayılan ayarlar

Chroma'nın Temmuz 2024 tarihli raporu (Smith ve Troynikov), parça boyutunun etkisini token düzeyinde ölçtü. Boyutlar OpenAI'nin cl100k tokenizer'ıyla sayıldı ve getirmede `text-embedding-3-large` modeli kullanıldı; her sorgu için 5 parça getirildi. Raporun ana tablosundan LangChain'in özyinelemeli bölücüsüyle (noktalama eklenmiş ayraçlarla) alınan üç satır:

| Boyut (token) | Örtüşme | Duyarlılık | Kesinlik | IoU |
| --- | --- | --- | --- | --- |
| 200 | 0 | 88,1 | 7,0 | 6,9 |
| 400 | 0 | 89,5 | 3,6 | 3,6 |
| 800 | 400 | 85,4 | 1,5 | 1,5 |

Duyarlılık, ilgili token'ların ne kadarının getirildiğidir; kesinlik, getirilen token'ların ne kadarının ilgili olduğudur. IoU (**intersection over union**) ikisini birleştirir ve tekrar eden token'ları cezalandırır. Boyut 200'den 400'e çıkınca duyarlılık neredeyse aynı kalırken kesinlik yaklaşık yarıya iniyor. Bu, yukarıdaki küçük deneyde gördüğünüz eğilimin aynısıdır: büyük parça, cevabı bulma şansını pek artırmadan bağlama daha çok ilgisiz metin taşır. Yazarlar değerlendirmenin küçük ve sentetik olduğunu belirtiyor.

NVIDIA'nın Haziran 2025 tarihli deneyi (Steve Han) ise uçtan uca cevap doğruluğuna baktı ve en iyi boyutun veri kümesine göre değiştiğini buldu. Uç değerler zayıf kaldı: bir veri kümesinde 128 token'lık parçalar 0,421, başka birinde 2.048 token'lık parçalar 0,506 doğrulukla en düşük sonuçlar arasındaydı. Yazı, olgu soran (**factoid**) sorular için 256 ile 512 token'ı ya da sayfa düzeyinde parçalamayı, karmaşık analiz soruları için 1.024 token'ı ya da sayfa düzeyini öneriyor. Anthropic'in Eylül 2024 tarihli "Introducing Contextual Retrieval" yazısı da parçaları "genellikle birkaç yüz token'dan fazla olmayan" birimler olarak anlatır.

Kütüphanelerin varsayılanları bu bulgulardan bağımsız seçilmiştir ve birbirinden çok farklıdır:

| Araç | Varsayılan boyut | Varsayılan örtüşme | Birim |
| --- | --- | --- | --- |
| LangChain `TextSplitter` (`langchain-text-splitters` 1.2.0) | 4.000 | 200 | karakter |
| OpenAI vektör depoları (Aralık 2026) | 800 | 400 | token |

Bir varsayılanı olduğu gibi kullanmak bir seçim değildir; yalnızca seçimi ertelemektir.

::: tip Akılda tutun
Araştırmalar küçük parçaların kesinliği artırdığını, duyarlılığın ise belli bir boyuttan sonra pek değişmediğini gösteriyor. En iyi boyut soru türüne ve belgeye bağlıdır: kısa olgu soruları küçük, analiz soruları daha büyük parçalarla iyi çalışır.
:::

## Boyut nasıl seçilir?

Boyutu tahminle değil, küçük bir deneyle seçin. Önce birimi sabitleyin: boyutu gömme modelinizin token'larıyla ölçün, çünkü kesilme sınırı o birimdedir. Sonra gerçek kullanıcılardan ya da destek kayıtlarından 30 ile 50 arası soru toplayın ve her soru için cevabın geçtiği yeri işaretleyin. Bu sorular kısa olgu soruları ile birkaç yeri birleştirmeyi gerektiren sorular arasında dengeli olmalı, çünkü bu iki tür farklı boyutları sever.

Ardından birkaç boyutu (örneğin 128, 256, 512 ve 1.024 token) aynı parçalama yöntemiyle deneyin. Her boyut için ilk k sonuçtaki duyarlılığı ölçün ([Getirme değerlendirmesi](./retrieval-evaluation)) ve toplam bağlam token'ını da kaydedin. Duyarlılığı koruyan en küçük boyutu seçin: daha küçük parça, aynı bütçeye daha çok farklı kaynak demektir.

Hem küçük parçanın isabetini hem büyük parçanın bağlamını istiyorsanız tek bir boyuta sıkışmak zorunda değilsiniz. Küçük parçalarla arayıp onları içeren büyük parçaları bağlama koyan yaklaşım [Ebeveyn-çocuk parçalama](./parent-child-chunking) sayfasında anlatılıyor.

## Tuzaklar ve güvenlik

::: warning Karakterle ayarlayıp token sınırına çarpmak
LangChain'in bölücüleri varsayılan olarak karakter sayar. "1.000 boyut" diye ayarladığınız bir parça, Türkçe metinde İngilizceden belirgin biçimde daha çok token tutabilir ve gömme modelinin sınırını aşabilir. Bölücüye modelinizin tokenizer'ıyla ölçen bir uzunluk fonksiyonu verin ya da en azından en uzun parçalarınızın token sayısını ölçüp sınırın altında kaldığını doğrulayın ([Token tabanlı parçalama](./token-based-chunking)).
:::

::: warning Boyutu değiştirip ilk k değerini unutmak
Parça boyutunu yarıya indirdiğinizde, aynı miktarda bilgiyi bağlama taşımak için yaklaşık iki kat parça getirmeniz gerekir. Yalnızca boyutu değiştirip ilk k değerini sabit tutarsanız, değerlendirmede gördüğünüz düşüş boyuttan değil, bağlama giren metnin azalmasından gelebilir. Boyutu değiştirirken toplam bağlam token'ını sabit tutarak karşılaştırın.
:::

::: warning Gömme modelinin sessiz kesmesi
Gömme modeline sınırından uzun bir parça verdiğinizde çoğu kütüphane hata vermez; fazlasını keser. Parçanın sonundaki bilgi vektöre hiç girmez ve o bilgiyi soran sorgular o parçayı bulamaz. İndekslemeden önce her parçanın token sayısını ölçün ve sınırı aşan parçaları raporlayın ya da yeniden bölün.
:::

::: danger Büyük parça, gerekenden fazla veriyi bağlama taşır
Bir İK belgesinde izin kuralları ile çalışanların maaş tablosu aynı bölümde duruyorsa, büyük bir parça ikisini birlikte taşır. İzinle ilgili masum bir soru bu parçayı getirdiğinde maaş bilgisi de modelin bağlamına girer ve cevaba sızabilir. Hassas bölümleri ayrı parçalara ayırın, bu parçalara kendi erişim bilgisini üst veri olarak yazın ve getirmeyi bu bilgiye göre filtreleyin. Böylece hassas metin yalnızca yetkili kullanıcının sorusunda ve yalnızca ilgili olduğunda bağlama girer ([RAG'de üst veri filtreleme](./metadata-filtering)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Parça boyutu | chunk size | Bir parçanın karakter, sözcük ya da token olarak en fazla uzunluğu. |
| Uzunluk fonksiyonu | length function | Bölücünün parça uzunluğunu ölçmek için kullandığı fonksiyon. |
| Duyarlılık | recall | İlgili bilginin ne kadarının getirildiği. |
| Kesinlik | precision | Getirilen metnin ne kadarının ilgili olduğu. |
| IoU | intersection over union | Getirilen ve ilgili token kümelerinin kesişiminin birleşimine oranı. |
| Bağlam bütçesi | context budget | Prompt'ta getirilen parçalara ayrılan token sayısı. |
| Olgu sorusu | factoid question | Kısa ve tek bir bilgiyle cevaplanan soru. |

## Özet

::: tip Özet
- Parça boyutu karakter, sözcük ya da token olarak ölçülür; LangChain varsayılan olarak karakter (4.000), OpenAI vektör depoları token (800) kullanır.
- Küçük parçalar kesinliği artırır ama cevabı bölebilir ve bağlamı kaybettirir; büyük parçalar bağlamı korur ama seyrelir ve bütçeyi doldurur.
- Örnek metinde 60 karakterde isabet 0/3 oldu; 120 karakterde 2/3 ve kesinlik 0,45; 800 karakterde isabet 3/3 ama kesinlik 0,07.
- Boyutu yarıya indirmek parça sayısını ve vektör belleğini iki katına çıkarır; aynı bağlam bütçesine daha çok farklı parça sığar.
- Parça, gömme modelinin sınırının altında kalmalıdır; aksi halde sonu sessizce kesilir.
- Chroma (2024) boyut 200'den 400 token'a çıkınca kesinliğin yarıya indiğini, duyarlılığın ise neredeyse değişmediğini buldu; NVIDIA (2025) en iyi boyutun veri kümesine ve soru türüne göre değiştiğini gösterdi.
- Boyutu kendi sorularınızla ölçerek seçin ve ilk k değerini boyutla birlikte ayarlayın.
:::

## Kaynaklar

- [Smith ve Troynikov (2024): Evaluating Chunking Strategies for Retrieval (Chroma Research)](https://www.trychroma.com/research/evaluating-chunking)
- [Han (2025): Finding the Best Chunking Strategy for Accurate AI Responses (NVIDIA Technical Blog)](https://developer.nvidia.com/blog/finding-the-best-chunking-strategy-for-accurate-ai-responses/)
- [Anthropic (2024): Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
- [OpenAI: Retrieval rehberi](https://developers.openai.com/api/docs/guides/retrieval)
- [OpenAI: Embeddings rehberi](https://developers.openai.com/api/docs/guides/embeddings)
- [LangChain: langchain-text-splitters kaynak kodu, base.py (GitHub)](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/base.py)
