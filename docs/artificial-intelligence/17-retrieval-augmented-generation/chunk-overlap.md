---
title: Parça örtüşmesi (Chunk Overlap)
description: Ardışık parçaların metin paylaşması, adım ve depolama katsayısı, örtüşmenin hangi uzunluktaki ifadeleri garanti ettiği, örnek metinde örtüşmeyi artırıp kapsama ve isabeti ölçmek, getirilen örtüşen parçaları konumla birleştirmek, LangChain ve OpenAI'de örtüşmenin uygulanışı, Chroma (2024) ve NVIDIA (2025) bulguları, örtüşmenin ne zaman gerektiği, tuzaklar ve güvenlik.
---

# Parça örtüşmesi (Chunk Overlap)

Bir parçalayıcı metni nereden bölerse bölsün, bazı cümleler sınırın üzerine düşer. Örtüşme, ardışık parçaların sınırdaki metni paylaşmasıdır: her parça, bir öncekinin son kısmını tekrar ederek başlar. Böylece sınırda bölünen bir cümle en az bir parçada bütün kalabilir. Bu sayfada örtüşmenin neyi garanti ettiğini, neye mal olduğunu ve araştırmaların örtüşme hakkında ne söylediğini göreceksiniz.

::: info Bu konuda
- Örtüşme ve adım
- Örtüşme neyi garanti eder?
- Örnek metinde örtüşmeyi artırmak
- Bedeli: daha çok parça, tekrar eden bağlam
- Getirilen örtüşen parçaları birleştirmek
- Kütüphanelerde örtüşme
- Araştırmalar ne diyor?
- Ne zaman örtüşme, ne zaman başka çözüm?
- Tuzaklar ve güvenlik
:::

## Örtüşme ve adım

Örtüşme (**overlap**), art arda gelen iki parçanın ortak metnidir. Sözcüklerle bölen bir parçalayıcıda parça boyutu 8 sözcük, örtüşme 3 sözcükse, her parça bir öncekinin son 3 sözcüğüyle başlar. Bir parçanın başından sonrakinin başına atlanan miktara adım (**stride**) denir:

```text
adım = boyut - örtüşme
```

Bu basit kayan pencere (**sliding window**) [Belge gömme vektörleri](../16-embeddings-and-vector-databases/document-embeddings) sayfasında sözcüklerle uygulandı; orada örtüşmenin "kargo ücreti" gibi bir ifadeyi sınırda bölünmekten nasıl kurtardığını gördünüz. Bu sayfa aynı fikre RAG açısından bakıyor: örtüşme getirmeyi gerçekten iyileştiriyor mu ve bağlama ne ekliyor?

<RagChunkOverlapWindowDiagram />

Adım küçüldükçe parça sayısı artar. Uzun bir metinde parça sayısı yaklaşık `metin uzunluğu / adım` olduğu için, saklanan toplam metin örtüşmesiz duruma göre yaklaşık `boyut / adım` katına çıkar. Örtüşme boyutun yarısıysa (örneğin 800 boyut, 400 örtüşme) adım boyutun yarısıdır ve her metin parçası iki kez saklanır, iki kez vektöre çevrilir.

## Örtüşme neyi garanti eder?

Sözcüklerle bölen bir kayan pencerede şu kural geçerlidir: uzunluğu en fazla `örtüşme + 1` sözcük olan her ifade, en az bir parçanın içinde bütün olarak bulunur. Nedeni şudur: bir ifade hangi sözcükten başlarsa başlasın, ondan önceki son pencere başlangıcı en fazla `adım - 1` sözcük geridedir. İfadenin o pencereye sığması için `adım - 1 + ifade uzunluğu ≤ boyut` olmalıdır; bu da `ifade uzunluğu ≤ örtüşme + 1` demektir.

Kuralın pratik anlamı açıktır: bir cümlenin her zaman bir parçada bütün kalmasını istiyorsanız, örtüşme en uzun cümleniz kadar olmalıdır. Parçalar birkaç cümlelikse, bu, parçanın büyük bir kısmını tekrar etmek demektir. Örtüşme ucuz bir garanti değildir.

::: tip Akılda tutun
Kayan pencerede örtüşme, yalnızca örtüşmeden kısa ifadelerin bir parçada bütün kalmasını garanti eder. Bütün cümleleri korumak için örtüşmenin en az bir cümle uzunluğunda olması gerekir.
:::

## Örnek metinde örtüşmeyi artırmak

[Parça boyutu](./chunk-size) sayfasında 120 karakterlik parçalarla "Beş yılını dolduranlarda bu süre 20 iş gününe çıkar." cümlesinin iki parçaya bölündüğünü gördünüz. Şimdi aynı boyutta örtüşmeyi 0'dan 60 karaktere çıkaralım. Parçalayıcı sözcükleri bölmez; örtüşmeyi de bütün sözcüklerden kurar ve sınırı aşmayacak kadar sözcüğü bir sonraki parçaya taşır. Getirici yine **oyuncak** bir gömme fonksiyonudur: sözcüklerin ilk dört harfini sayar, gerçek bir model değildir.

İki şey ölçüyoruz. **Kapsama**, cevap cümlesini bütün olarak içeren en az bir parça olup olmadığıdır; yani cevap indekste bulunabilir durumda mı? **İlk sırada isabet** ise getiricinin en yüksek puanı verdiği parçanın cevabı bütün olarak içerip içermediğidir. Kat sütunu, saklanan toplam metnin örtüşmesiz duruma oranıdır.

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


def ortusmeli_araliklar(sozcukler, boyut, ortusme):
    if ortusme >= boyut:
        raise ValueError("örtüşme, parça boyutundan küçük olmalı")
    araliklar, bas = [], 0
    while bas < len(sozcukler):
        son = bas + 1
        while son < len(sozcukler) and len(" ".join(sozcukler[bas:son + 1])) <= boyut:
            son += 1
        araliklar.append((bas, son))
        if son == len(sozcukler):
            break
        yeni_bas = son
        while yeni_bas - 1 > bas and len(" ".join(sozcukler[yeni_bas - 1:son])) <= ortusme:
            yeni_bas -= 1
        bas = yeni_bas
    return araliklar


SORULAR = [
    ("Hastalık raporu kaç gün içinde iletilmeli?", "Rapor en geç 2 gün içinde İK birimine iletilir."),
    ("VPN sürümü ne olmalı?", "VPN istemcisinin 3.5 ya da daha yeni sürümü kullanılır."),
    ("Beş yıldan sonra yıllık izin kaç gün?", "Beş yılını dolduranlarda bu süre 20 iş gününe çıkar."),
]

sozcukler = " ".join(METIN.replace("#", "").split()).split()
taban = None
print("örtüşme  parça  karakter  kat   kapsama  ilk sırada")
for ortusme in [0, 20, 40, 60]:
    parcalar = [" ".join(sozcukler[b:s]) for b, s in ortusmeli_araliklar(sozcukler, 120, ortusme)]
    toplam = sum(map(len, parcalar))
    taban = taban or toplam
    kapsama = sum(any(cevap in p for p in parcalar) for _, cevap in SORULAR)
    isabet = 0
    for soru, cevap in SORULAR:
        sv = vektor(soru)
        isabet += cevap in max(parcalar, key=lambda p: kosinus(sv, vektor(p)))
    print(f"{ortusme:<8} {len(parcalar):<6} {toplam:<9} {toplam / taban:.2f}  {kapsama}/3      {isabet}/3")
```

```text
örtüşme  parça  karakter  kat   kapsama  ilk sırada
0        6      692       1.00  2/3      2/3
20       7      791       1.14  2/3      2/3
40       9      989       1.43  2/3      1/3
60       11     1280      1.85  3/3      2/3
```

Önce parçalayıcıya bakalım. `ortusmeli_araliklar` metni değil, sözcük aralıklarını döndürür: her parça `(bas, son)` çiftidir ve `sozcukler[bas:son]` sözcüklerinden oluşur. İç döngü, parçaya boyutu aşmadığı sürece sözcük ekler. Parça kapandıktan sonra `yeni_bas` geriye doğru yürür: sondan, toplam uzunluğu `ortusme` karakterini aşmayan kadar sözcük bir sonraki parçanın başına taşınır. `yeni_bas - 1 > bas` koşulu, bir sonraki parçanın en az bir sözcük ilerlemesini sağlar; aksi halde döngü aynı yerde kalabilirdi. Aralık döndürmenin yararını birazdan, örtüşen parçaları birleştirirken göreceksiniz.

Sonuçlar örtüşmenin vaadini de sınırını da gösteriyor:

- **Kapsama ancak 60 karakterde tamamlandı.** "Beş yılını ..." cümlesi 52 karakterdir. 20 ve 40 karakterlik örtüşme bu cümleyi bütün olarak taşıyacak kadar uzun değildi. Yukarıdaki kural burada da işliyor: cümleyi garanti etmek için örtüşmenin neredeyse cümle uzunluğunda olması gerekti. Bu ayarda örtüşme parça boyutunun yarısıdır ve saklanan metin 1,85 katına çıktı.
- **40 karakterde başka bir cümle bölündü.** Örtüşme yalnızca sınırlara metin eklemez, sınırların yerini de kaydırır. Bu ayarda VPN cümlesini bütün olarak içeren bir parça kalmadı; kapsama yine 2/3, ilk sırada isabet ise 1/3'e düştü.
- **Kapsama, isabet demek değildir.** 60 karakterde cevap cümlesi bir parçada bütün olarak var, ama getirici o parçayı ilk sıraya koymadı.

Son maddeyi görmek için 60 karakterlik örtüşmede üçüncü soru için en iyi iki parçaya bakalım:

```python
parcalar = [" ".join(sozcukler[b:s]) for b, s in ortusmeli_araliklar(sozcukler, 120, 60)]
soru, cevap = SORULAR[2]
sv = vektor(soru)
sirali = sorted(range(len(parcalar)), key=lambda i: kosinus(sv, vektor(parcalar[i])), reverse=True)
for i in sirali[:2]:
    print(i, f"{kosinus(sv, vektor(parcalar[i])):.3f}", cevap in parcalar[i], parcalar[i][:43])
```

```text
0 0.480 False İzin ve çalışma politikası Yıllık izin Çalı
1 0.336 True 14 iş günü yıllık izin kullanır. Beş yılını
```

İlk sıradaki 0 numaralı parça başlıkları ve "yıllık izin" ifadesini iki kez içerdiği için soruya daha çok benziyor, ama cevabı bütün olarak içermiyor. Cevabı içeren 1 numaralı parça ikinci sırada. Getirici ilk 2 parçayı getirseydi cevap bağlama girerdi. Örtüşme cevabı indekste bulunabilir yapar; onu ilk sıraya taşımak getiricinin ve yeniden sıralamanın işidir ([RAG'de yeniden sıralama](./reranking)).

::: tip Akılda tutun
Örtüşme bir sınırdaki bölünmeyi onarırken başka bir yerde yeni bir bölünme yaratabilir. Örtüşmenin getirmeye etkisini kapsama ve ilk k isabet olarak ayrı ayrı ölçün.
:::

## Bedeli: daha çok parça, tekrar eden bağlam

Örtüşmenin üç bedeli vardır. Birincisi depolama ve hesaptır: tablodaki kat sütunu kadar daha çok vektör saklar, o kadar daha çok metni gömme modelinden geçirirsiniz. İkincisi bağlamdır: getirici çoğu zaman yan yana duran iki parçayı birlikte getirir, çünkü aynı cümleleri paylaştıkları için ikisi de soruya benzer. Bu durumda örtüşen metin bağlama iki kez girer ve token bütçesini boşa harcar. Üçüncüsü sıralamadır: tekrar eden metin, ilk k listesinde farklı kaynaklara ayrılabilecek yerleri doldurur.

<RagChunkOverlapDuplicateDiagram />

## Getirilen örtüşen parçaları birleştirmek

Tekrarın çaresi, parçaların konumunu saklamak ve bağlama koymadan önce örtüşen parçaları birleştirmektir. Bu kod, 60 karakter örtüşmeli parçalardan birinci soru için en iyi üçünü seçer ve sözcük aralıkları kesişenleri tek bir aralıkta birleştirir:

```python
def birlestir(araliklar):
    sonuc = []
    for bas, son in sorted(araliklar):
        if sonuc and bas <= sonuc[-1][1]:
            sonuc[-1] = (sonuc[-1][0], max(sonuc[-1][1], son))
        else:
            sonuc.append((bas, son))
    return sonuc


araliklar = ortusmeli_araliklar(sozcukler, 120, 60)
sv = vektor("Hastalık raporu kaç gün içinde iletilmeli?")
puanlar = [kosinus(sv, vektor(" ".join(sozcukler[b:s]))) for b, s in araliklar]
ilk_uc = sorted(range(len(araliklar)), key=lambda i: puanlar[i], reverse=True)[:3]
secilen = [araliklar[i] for i in ilk_uc]
print("seçilen parçalar:", ilk_uc, secilen)
print("ayrı ayrı:", sum(len(" ".join(sozcukler[b:s])) for b, s in secilen), "karakter")
for b, s in birlestir(secilen):
    metin = " ".join(sozcukler[b:s])
    print("birleşik:", len(metin), "karakter |", metin)
```

```text
seçilen parçalar: [6, 5, 3] [(55, 73), (47, 66), (31, 47)]
ayrı ayrı: 350 karakter
birleşik: 292 karakter | günü önce sisteme girilir. Yarım gün izin de kullanılabilir. Sabah yarısı 09.00-13.00 arasıdır. Hastalık izni Hastalık izninde doktor raporu zorunludur. İşyeri hekimi Dr. Selin Aksoy raporu onaylar. Rapor en geç 2 gün içinde İK birimine iletilir. Sözleşmenin 15. maddesine göre rapor e-posta,
```

`birlestir`, aralıkları başlangıçlarına göre sıralar. Bir aralık öncekinin bitişinden önce başlıyorsa ikisi birleşir ve bitiş, ikisinin büyüğü olur. Seçilen üç parça (31–47, 47–66 ve 55–73. sözcükler) birbirine değdiği için tek bir pasaja dönüştü. Bağlama giden metin 350 karakterden 292 karaktere indi ve aynı cümle iki kez yazılmadı. Pasaj sırayla okunduğu için model de cümleleri belgedeki doğal sıralarıyla görür.

Bu birleştirmenin çalışması için her parçanın belgedeki konumunu (karakter ya da sözcük aralığı) üst veri olarak saklamanız gerekir. Bağlamı birleştirmenin öteki adımları (sıralama, kırpma, bütçeye sığdırma) [Bağlamı birleştirme](./context-assembly) sayfasında anlatılıyor.

::: tip Akılda tutun
Örtüşmeli parçalar kullanıyorsanız her parçanın konumunu saklayın ve getirilen parçalardan kesişenleri bağlama koymadan önce birleştirin. Böylece örtüşme indekste kalır, bağlama tekrar olarak girmez.
:::

## Kütüphanelerde örtüşme

**LangChain.** `langchain-text-splitters` (1.2.0) belgeleri `chunk_overlap` parametresini "parçalar arasındaki hedef örtüşme" olarak tanımlar. "Hedef" sözcüğü önemlidir. Kaynak koda göre bölücü, bir parçayı kapattıktan sonra son bölümlerden, toplamı örtüşmeyi aşmayanları bir sonraki parçaya taşır. Örtüşme bu yüzden bütün bölümlerden (sözcük, cümle, paragraf) oluşur ve istenen değerden kısa olabilir. Ayrıca örtüşme yalnızca aynı büyük bölümden üretilen parçalar arasında oluşur: iki ayrı paragraftan gelen parçalar birbirini tekrar etmez. Bu davranışı [Özyinelemeli parçalama](./recursive-chunking) sayfasındaki çıktıda göreceksiniz. Örtüşme parça boyutundan büyükse bölücü `ValueError` verir: `Got a larger chunk overlap (...) than chunk size (...), should be smaller.`

**OpenAI vektör depoları.** Retrieval rehberine göre (Aralık 2026) varsayılan örtüşme 400 token, varsayılan boyut 800 token'dır; örtüşme boyutun yarısını aşmamalıdır. Yani varsayılan ayar izin verilen en yüksek örtüşmedir ve her metin yaklaşık iki kez saklanır.

**Cümle düzeyinde örtüşme.** Cümle tabanlı bölücüler örtüşmeyi karakterle değil cümle sayısıyla ifade edebilir: her parça bir önceki parçanın son cümlesiyle başlar. Bu, sınırdaki bir cümlenin her zaman bütün kalmasını sağlar ve [Cümle tabanlı parçalama](./sentence-based-chunking) sayfasında uygulanıyor.

## Araştırmalar ne diyor?

Chroma'nın Temmuz 2024 tarihli raporunda (Smith ve Troynikov) örtüşmenin etkisi bölücüye göre değişti. `text-embedding-3-large` ile yapılan ana deneyde, 400 token'lık özyinelemeli bölmede örtüşmeyi 200'den 0'a indirmek duyarlılığı düşürmedi (88,1'den 89,5'e çıktı) ve IoU'yu 3,3'ten 3,6'ya yükseltti. Sabit token pencerelerinde (TokenTextSplitter) de 400 token'da sonuç benzerdi: 200 örtüşmeyle duyarlılık 88,6, örtüşmesiz 89,2. Yazarların ifadesiyle, örtüşmeyi azaltmak IoU'yu iyileştirir, çünkü bu ölçü tekrar eden bilgiyi cezalandırır. Öte yandan raporun metnine göre `all-MiniLM-L6-v2` modeliyle 250 token'lık TokenTextSplitter'da duyarlılık 125 token örtüşmeyle 0,824 iken, örtüşme sıfırlanınca 0,771'e düştü.

Bu iki bulgu birbiriyle çelişmez. Sınırlara saygı gösteren özyinelemeli bir bölücüde cümleler zaten çoğunlukla bütün kalır ve örtüşmenin kurtaracağı pek bir şey yoktur. Token pencereleri ise cümle ortasından kestiği için örtüşmeden daha çok yararlanır.

NVIDIA'nın Haziran 2025 tarihli deneyinde (Steve Han) token tabanlı parçalar %15 örtüşmeyle kullanıldı. Yazıya göre %10, %15 ve %20 örtüşme yalnızca bir veri kümesinde ve 1.024 token'lık parçalarla denendi ve %15 en iyi sonucu verdi; tam bir ızgara araması yapılmadı. Qu, Tu ve Bao (2024) ise sabit boyutlu parçalamada örtüşmeyi 0 ya da 1 cümle olarak ayarladı.

::: tip Akılda tutun
Örtüşme, sınırlara bakmadan kesen bölücülerde (token ve karakter pencereleri) daha çok işe yarar. Cümle ve paragraf sınırlarına saygı gösteren bölücülerde küçük ya da sıfır örtüşmeyle başlayıp ölçün.
:::

## Ne zaman örtüşme, ne zaman başka çözüm?

Örtüşme, bir sorunu (sınırda bölünen bilgiyi) çözmek için metni çoğaltır. Aynı sorunun daha ucuz çözümleri de vardır. Bölücünüz token ya da karakter penceresiyle kesiyorsa, örtüşme gerçekten gereklidir. Bu durumda örtüşmeyi tipik bir cümle uzunluğuna yakın seçin, çünkü kural en fazla `örtüşme + 1` uzunluktaki ifadeleri korur.

Bölücünüz cümle ve paragraf sınırlarını izliyorsa, önce örtüşmesiz ya da bir cümlelik örtüşmeyle başlayın. Sınırda kopan bağlamı geri getirmek için iki yol daha vardır. Arama anında bulunan parçanın komşularını ya da onu içeren büyük parçayı bağlama eklemek ([Ebeveyn-çocuk parçalama](./parent-child-chunking), [Ebeveyn belge getirme](./parent-document-retrieval)) indeksi büyütmeden bağlamı genişletir. Her parçanın başına belgedeki yerini anlatan kısa bir bağlam eklemek ([Bağlamsal parçalama](./contextual-chunking)) ise "bu süre" gibi kopuk ifadeleri tek başına anlaşılır kılar.

## Tuzaklar ve güvenlik

::: warning Örtüşmeyi boyutla aynı birimde ölçmemek
Boyutu token'la, örtüşmeyi karakterle (ya da tersi) ayarlamak kolay bir hatadır. 512 token boyut ve 100 karakter örtüşme, düşündüğünüzden çok daha küçük bir örtüşme verir. Bölücünüzün iki değeri de aynı uzunluk fonksiyonuyla ölçtüğünü kontrol edin.
:::

::: warning Yüzdeyle düşünüp parça sayısını unutmak
"%50 örtüşme" kulağa makul gelir, ama indeksi ve gömme maliyetini yaklaşık iki katına çıkarır. Örtüşmeyi değiştirdiğinizde parça sayısını, vektör belleğini ve yeniden indeksleme süresini de hesaplayın.
:::

::: warning Tekrar eden parçalarla değerlendirme yanıltabilir
Örtüşmeli bir indekste aynı cümle birkaç parçada bulunur. Değerlendirmede "doğru parça ilk k içinde mi?" diye bakıyorsanız, doğru cevabı içeren her parçayı doğru sayın; yalnızca tek bir parça kimliğini doğru kabul ederseniz, örtüşen komşu parça getirildiğinde ölçü yanlışlıkla düşer. Cevabın metin aralığına göre ölçmek bu sorunu ortadan kaldırır ([Getirme değerlendirmesi](./retrieval-evaluation)).
:::

::: danger Örtüşme, yetki sınırını aşmamalı
Bir belgenin herkese açık bölümü ile yalnızca İK'nın görebileceği bölümü art arda duruyorsa, sınırdaki örtüşme gizli bölümün son cümlesini açık bölümün ilk parçasına kopyalar. O parça açık bölümün erişim bilgisini taşıdığı için gizli cümle herkesin sorusunda getirilebilir. Önce metni erişim kuralı aynı olan bölümlere ayırın, örtüşmeyi yalnızca bu bölümlerin içinde uygulayın ve her parçanın erişim bilgisini içerdiği bütün metnin en kısıtlayıcı kuralına göre belirleyin. Böylece hiçbir parça, etiketinin izin verdiğinden daha gizli bir metin taşımaz ([RAG'de üst veri filtreleme](./metadata-filtering)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Örtüşme | overlap | Art arda gelen iki parçanın paylaştığı metin. |
| Adım | stride | Bir parçanın başından sonrakinin başına atlanan miktar: boyut eksi örtüşme. |
| Kayan pencere | sliding window | Metnin üzerinde sabit boyutlu bir pencereyi adım adım kaydırarak parça üretmek. |
| Kapsama | coverage | Cevabı bütün olarak içeren en az bir parçanın indekste bulunması. |
| Pasaj | passage | Birleştirilmiş, kesintisiz bir metin aralığı. |
| IoU | intersection over union | Getirilen ve ilgili token kümelerinin kesişiminin birleşimine oranı; tekrarı cezalandırır. |

## Özet

::: tip Özet
- Örtüşme ardışık parçaların sınırdaki metni paylaşmasıdır; adım, boyut eksi örtüşmedir ve saklanan metin yaklaşık boyut / adım katına çıkar.
- Kayan pencerede örtüşme, en fazla örtüşme + 1 uzunluktaki ifadelerin bir parçada bütün kalmasını garanti eder; bir cümleyi korumak için örtüşmenin cümle uzunluğunda olması gerekir.
- Örnek metinde kapsama ancak boyutun yarısı kadar örtüşmeyle (1,85 kat metin) tamamlandı; 40 karakterlik örtüşme başka bir cümleyi böldü ve ilk sırada isabet hiçbir ayarda artmadı.
- Getirilen örtüşen parçaları konumlarıyla birleştirin: örnekte 350 karakter, tekrar olmadan 292 karaktere indi.
- LangChain'de örtüşme bir hedeftir ve yalnızca aynı bölümden üretilen parçalar arasında oluşur; OpenAI'nin varsayılanı 800 token'da 400 token örtüşmedir.
- Chroma (2024) özyinelemeli bölmede örtüşmenin duyarlılığı artırmadığını, sabit token pencerelerinde ise yardımcı olabildiğini gösterdi.
- Örtüşme, farklı erişim kurallarına sahip bölümlerin sınırını aşmamalıdır.
:::

## Kaynaklar

- [Smith ve Troynikov (2024): Evaluating Chunking Strategies for Retrieval (Chroma Research)](https://www.trychroma.com/research/evaluating-chunking)
- [Han (2025): Finding the Best Chunking Strategy for Accurate AI Responses (NVIDIA Technical Blog)](https://developer.nvidia.com/blog/finding-the-best-chunking-strategy-for-accurate-ai-responses/)
- [Qu, Tu ve Bao (2024): Is Semantic Chunking Worth the Computational Cost? (arXiv)](https://arxiv.org/abs/2410.13070)
- [LangChain: Recursive text splitter belgesi](https://docs.langchain.com/oss/python/integrations/splitters/recursive_text_splitter)
- [LangChain: langchain-text-splitters kaynak kodu, base.py (GitHub)](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/base.py)
- [OpenAI: Retrieval rehberi](https://developers.openai.com/api/docs/guides/retrieval)
