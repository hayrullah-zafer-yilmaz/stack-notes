---
title: Gömme kayması (Embedding Drift)
description: Gömme kaymasının türleri (model sürümü değişikliği, ön işleme değişikliği, veri kayması), farklı model sürümlerinin vektörlerinin neden karşılaştırılamadığı, her vektörle model bilgisini saklamak ve sürüm denetimi, standart kütüphaneyle kayma tespiti (merkez kayması, en iyi eşleşme skoru dağılımı), yeniden indeksleme stratejileri (tam yeniden gömme, çift yazma, mavi/yeşil indeks), maliyet hesabı, gizlilik ve tuzaklar.
---

# Gömme kayması (Embedding Drift)

Bir vektör koleksiyonu bir kez kurulup unutulacak bir şey değildir. Gömme modeli güncellenir, metinleri modele hazırlayan kod değişir, kullanıcıların sorduğu sorular ve eklenen belgeler zamanla başka konulara kayar. Bunların her biri, koleksiyondaki vektörlerin sorgu vektörleriyle uyumunu ya da veriyi temsil etme gücünü bozabilir. Bu genel soruna gömme kayması (**embedding drift**) denir. Bu sayfada kaymanın türlerini, nasıl tespit edileceğini ve koleksiyonu kesinti olmadan yeni bir modele nasıl taşıyacağınızı göreceksiniz.

::: info Bu konuda
- Kaymanın üç türü: model, ön işleme ve veri
- Model sürümü değişince vektörler neden karşılaştırılamaz?
- Sürüm bilgisini saklamak ve denetlemek
- Veri kaymasını standart kütüphaneyle tespit etmek
- Yeniden indeksleme: tam yeniden gömme, çift yazma, mavi/yeşil indeks
- Maliyet, gizlilik ve tuzaklar
:::

## Kaymanın üç türü

"Kayma" sözcüğü üç farklı soruna verilen ortak addır. Çözümleri farklı olduğu için ayırmak gerekir.

**1. Model kayması.** Gömme modeli değişir: sağlayıcı yeni bir sürüm çıkarır, siz daha iyi bir modele geçersiniz ya da modeli kendi verinizle ince ayardan geçirirsiniz. Yeni model aynı metne bambaşka bir vektör verir. Eski vektörlerle yeni sorgu vektörleri artık aynı uzayda değildir. Bu en sert kaymadır: arama sessizce anlamsızlaşır.

**2. Ön işleme kayması.** Model aynı kalır ama metni modele hazırlayan adımlar değişir: parçalara (**chunk**) bölme kuralı, küçük harfe çevirme, HTML temizleme, uzun metinlerin kesildiği yer, vektörlerin normalleştirilip normalleştirilmediği ya da modele eklenen önekler. Örneğin `multilingual-e5-large` modelinin kartı (2026), modelin sorgulara `query: `, belgelere `passage: ` önekiyle eğitildiğini ve önek kullanılmazsa başarımın düşeceğini yazar. Önekli ve öneksiz gömülmüş vektörler aynı koleksiyonda karışırsa, kayma model değişmeden ortaya çıkar. Bu kayma daha sinsidir: sonuçlar tamamen bozulmaz, yalnızca biraz kötüleşir.

**3. Veri kayması.** Model ve kod aynı kalır, ama gelen veri değişir. Bir mağazanın destek sistemine kampanya döneminde bambaşka sorular gelir; yeni ürünler, yeni terimler ve yeni bir dil eklenir. Koleksiyondaki vektörler hala geçerlidir, ama sorguların bir kısmı koleksiyonda karşılığı olmayan bölgelere düşer. Bu, Bölüm 3'teki [Dar yapay zeka](../03-fundamentals/narrow-ai) sayfasında anlatılan dağılım kaymasının (**distribution shift**) gömme uzayındaki görünümüdür.

| Tür | Ne değişir? | Belirtisi | Çözüm |
| --- | --- | --- | --- |
| Model kayması | Gömme modeli ya da sürümü | Arama sonuçları anlamsızlaşır | Bütün koleksiyonu yeni modelle yeniden gömmek |
| Ön işleme kayması | Parçalama, temizleme, önek, normalleştirme | Kalite yavaşça düşer | Ön işleme sürümünü kaydetmek, değişince yeniden gömmek |
| Veri kayması | Gelen belgelerin ve sorguların dağılımı | Kötü eşleşen sorgular artar | İzlemek; koleksiyonu ve gerekirse modeli güncellemek |

<VecDriftMismatchDiagram />

## Model sürümü değişince

[Gömme hizalama](./embedding-alignment) konusunda gördüğünüz gibi, ayrı eğitilmiş iki modelin koordinatları birbirini tutmaz. Bunu küçük bir benzetimle görelim. Gerçek bir model kullanamadığımız için "sahte" bir gömme fonksiyonu yazıyoruz: her sözcüğe, model sürümüne ve sözcüğe bağlı sabit bir rastgele vektör veriyor ve bir metnin vektörü, sözcüklerinin vektörlerinin toplamı oluyor. Ortak sözcükleri çok olan metinler bu yüzden birbirine yakın düşüyor. Gerçek modeller anlamı çok daha iyi yakalar ve yüzlerce boyut kullanır; burada yalnızca "iki sürüm, iki farklı uzay" durumunu taklit ediyoruz.

```python
import math
import random

BOYUT = 16


def sozcuk_vektoru(sozcuk, surum):
    r = random.Random(f"{surum}:{sozcuk}")
    return [r.gauss(0, 1) for _ in range(BOYUT)]


def sahte_gomme(metin, surum):
    toplam = [0.0] * BOYUT
    for sozcuk in metin.lower().split():
        toplam = [a + b for a, b in zip(toplam, sozcuk_vektoru(sozcuk, surum))]
    uzunluk = math.sqrt(sum(x * x for x in toplam))
    return [x / uzunluk for x in toplam]


def kosinus(a, b):
    return sum(x * y for x, y in zip(a, b))


belgeler = [
    "kargom üç gündür gecikti",
    "kargo takip numarası nerede",
    "faturamı panelde göremiyorum",
    "fatura adresi nasıl değişir",
    "şifremi unuttum giriş yapamıyorum",
]
indeks = [(metin, "v1", sahte_gomme(metin, "v1")) for metin in belgeler]


def ara(sorgu, surum):
    q = sahte_gomme(sorgu, surum)
    skor, metin = max((kosinus(q, v), metin) for metin, _, v in indeks)
    return round(skor, 3), metin


sorgu = "kargo takip numarası"
print("v1 sorgu:", ara(sorgu, "v1"))
print("v2 sorgu:", ara(sorgu, "v2"))
print("aynı metin, v1 ile v2:", round(kosinus(sahte_gomme(sorgu, "v1"), sahte_gomme(sorgu, "v2")), 3))
```

```text
v1 sorgu: (0.924, 'kargo takip numarası nerede')
v2 sorgu: (0.149, 'şifremi unuttum giriş yapamıyorum')
aynı metin, v1 ile v2: -0.152
```

Kodun parçaları:

- `random.Random(f"{surum}:{sozcuk}")` metinle tohumlanmış bir rastgele sayı üretecidir. Aynı sürüm ve aynı sözcük her çalıştırmada aynı vektörü verir; farklı bir sürüm adı bambaşka bir vektör verir. Bir modelin "öğrendiği" sözcük vektörlerini böyle taklit ediyoruz.
- `sahte_gomme` sözcük vektörlerini toplar ve sonucu uzunluğu 1 olacak biçimde normalleştirir. Bu yüzden `kosinus` yalnızca nokta çarpımıdır.
- `indeks` her belgeyi v1 ile gömüyor ve her vektörün yanında hangi sürümle üretildiğini de saklıyor.

Çıktının ilk satırında sorgu da v1 ile gömüldü ve doğru belge 0,924 benzerlikle bulundu. İkinci satırda yalnızca sorgunun modeli değişti: artık en "benzer" belge, sorguyla hiçbir ortak sözcüğü olmayan şifre belgesi. Üçüncü satır nedenini gösteriyor: aynı metnin v1 ve v2 vektörleri arasındaki kosinüs -0,152, yani birbiriyle ilgisiz iki vektör kadar farklı.

En tehlikeli nokta, ikinci aramanın hiçbir hata vermemesidir. Arama her zaman bir "en yakın" sonuç döndürür. Bunu önlemenin yolu, indeksin hangi modelle kurulduğunu saklamak ve her sorguda denetlemektir:

```python
def guvenli_ara(sorgu, surum):
    indeks_surumleri = {s for _, s, _ in indeks}
    if indeks_surumleri != {surum}:
        raise ValueError(f"indeks {sorted(indeks_surumleri)} ile kurulmuş, sorgu {surum!r}")
    return ara(sorgu, surum)


print(guvenli_ara(sorgu, "v1"))
print(guvenli_ara(sorgu, "v2"))
```

```text
(0.924, 'kargo takip numarası nerede')
# ✗ ValueError: indeks ['v1'] ile kurulmuş, sorgu 'v2'
```

Bu fonksiyon önceki kodun devamıdır. `indeks_surumleri` indeksteki bütün sürüm etiketlerinin kümesidir. Küme yalnızca sorgunun sürümünden oluşmuyorsa, yani indeks başka bir sürümle kurulmuşsa ya da içinde birden çok sürüm karışmışsa, fonksiyon arama yapmak yerine hata verir. Sessizce yanlış sonuç döndürmektense yüksek sesle hata vermek her zaman daha iyidir.

Gerçek bir sistemde sürüm etiketi tek bir sözcükten fazlasını içermelidir: modelin adı ve sürümü, vektör boyutu, normalleştirme yapılıp yapılmadığı ve ön işleme kodunun sürümü. Birçok vektör veritabanı bu bilgiyi her vektörün üst verisinde (**metadata**) ya da koleksiyonun ayarlarında saklamanıza izin verir. Üst veri [Üst veri filtreleme](./metadata-filtering) konusunda anlatılır.

::: danger Bir indekste iki model sürümünü asla karıştırmayın
Aynı koleksiyonda farklı modellerle ya da farklı ön işleme ayarlarıyla üretilmiş vektörler bulunursa, aramanın sonuçları sessizce bozulur ve hangi sonucun neden geldiğini açıklamak imkansızlaşır. Her vektörle birlikte model adını, sürümünü ve ön işleme sürümünü saklayın; sorgu sırasında sorgu vektörünün aynı ayarlarla üretildiğini denetleyin ve uyuşmazlıkta hata verin.
:::

::: tip Akılda tutun
Farklı model sürümlerinin vektörleri karşılaştırılamaz. Model değişince bütün koleksiyon yeniden gömülür; geçiş bitene kadar sorgular da eski modelle gömülür.
:::

## Veri kaymasını tespit etmek

Model kayması bir mühendislik kararıdır: ne zaman olacağını siz bilirsiniz. Veri kayması ise kendiliğinden ve yavaş olur; fark etmek için izlemek gerekir. Gömme vektörleri bunun için kullanışlı sinyaller verir. İki basit ölçüye bakalım:

1. **Merkez kayması.** Bir haftanın sorgu vektörlerinin ortalaması, o haftanın "ağırlık merkezi"dir (**centroid**). Kullanıcılar benzer konularda soru sorduğu sürece merkez yerinde durur. Yeni bir konu ağırlık kazanırsa merkez kayar. İki haftanın merkezleri arasındaki kosinüs benzerliği bunu ölçer.
2. **En iyi eşleşme skoru.** Her sorgunun koleksiyondaki en benzer belgeyle skoru, koleksiyonun o sorguyu ne kadar iyi karşıladığını gösterir. Bu skorların ortancası (**median**) düşüyorsa ya da skoru bir eşiğin altında kalan sorguların payı artıyorsa, kullanıcılar koleksiyonda karşılığı olmayan şeyler soruyor demektir.

Aşağıdaki kod aynı sahte gömme fonksiyonunu kullanarak iki haftanın sorgularını karşılaştırıyor. "Eski hafta"nın soruları koleksiyondaki kargo, fatura, şifre ve uygulama belgelerine benziyor. "Yeni hafta"da ise bir kampanya başlamış ve soruların çoğu indirim kodları hakkında; koleksiyonda bu konuda hiç belge yok.

```python
import math
import random
import statistics

BOYUT = 16


def sozcuk_vektoru(sozcuk, surum="v1"):
    r = random.Random(f"{surum}:{sozcuk}")
    return [r.gauss(0, 1) for _ in range(BOYUT)]


def sahte_gomme(metin, surum="v1"):
    toplam = [0.0] * BOYUT
    for sozcuk in metin.lower().split():
        toplam = [a + b for a, b in zip(toplam, sozcuk_vektoru(sozcuk, surum))]
    uzunluk = math.sqrt(sum(x * x for x in toplam))
    return [x / uzunluk for x in toplam]


def kosinus(a, b):
    return sum(x * y for x, y in zip(a, b)) / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


def merkez(vektorler):
    return [sum(bilesen) / len(vektorler) for bilesen in zip(*vektorler)]


belgeler = [
    "kargom üç gündür gecikti", "kargo takip numarası nerede",
    "faturamı panelde göremiyorum", "fatura adresi nasıl değişir",
    "şifremi unuttum giriş yapamıyorum", "uygulama açılmıyor hata veriyor",
]
indeks = [sahte_gomme(b) for b in belgeler]

eski_sorgular = [
    "kargom gecikti", "kargo takip numarası", "fatura göremiyorum",
    "fatura adresi değişir", "şifremi unuttum", "uygulama hata veriyor",
]
yeni_sorgular = [
    "kampanya kodu çalışmıyor", "indirim kuponu nerede", "kampanya ne zaman bitiyor",
    "kupon kodu geçersiz", "kargo takip numarası", "indirim kodu girilmiyor",
]


def rapor(ad, sorgular):
    vektorler = [sahte_gomme(s) for s in sorgular]
    en_iyi = [max(kosinus(q, v) for v in indeks) for q in vektorler]
    dusuk = sum(skor < 0.5 for skor in en_iyi) / len(en_iyi)
    print(f"{ad}: medyan en iyi skor {statistics.median(en_iyi):.2f}, 0.5 altı {dusuk:.0%}")
    return merkez(vektorler)


eski_merkez = rapor("eski hafta", eski_sorgular)
yeni_merkez = rapor("yeni hafta", yeni_sorgular)
print(f"merkezler arası kosinüs: {kosinus(eski_merkez, yeni_merkez):.2f}")

onceki_hafta = [
    "kargo gecikti nerede", "takip numarası gelmedi", "fatura adresi yanlış",
    "faturamı göremiyorum", "giriş yapamıyorum", "uygulama açılmıyor",
]
onceki_merkez = merkez([sahte_gomme(s) for s in onceki_hafta])
print(f"eski hafta ile önceki hafta: {kosinus(eski_merkez, onceki_merkez):.2f}")
```

```text
eski hafta: medyan en iyi skor 0.71, 0.5 altı 0%
yeni hafta: medyan en iyi skor 0.50, 0.5 altı 50%
merkezler arası kosinüs: 0.15
eski hafta ile önceki hafta: 0.44
```

Kodun yeni parçaları:

- `merkez` vektörlerin boyut boyut ortalamasını alır. `zip(*vektorler)` vektör listesini "devirir": ilk boyutların hepsini, sonra ikinci boyutların hepsini bir arada verir.
- `kosinus` bu kez tam formülü kullanıyor, çünkü merkez vektörlerinin uzunluğu 1 değildir.
- `rapor` her sorgunun koleksiyondaki en iyi skorunu bulur; bu skorların ortancasını (`statistics.median`) ve 0,5'in altında kalanların payını yazdırır. Ortanca, sayılar sıralandığında ortaya düşen değerdir; birkaç aşırı değerden ortalama kadar etkilenmez.

Çıktıyı okuyalım. Eski haftada en iyi skorların ortancası 0,71 ve hiçbir sorgu 0,5'in altında değil: koleksiyon soruları iyi karşılıyor. Yeni haftada ortanca 0,50'ye düştü ve sorguların yarısı 0,5'in altında kaldı. İki haftanın merkezleri arasındaki kosinüs 0,15.

Bu 0,15 tek başına bir şey söylemez; neyle karşılaştırılacağını bilmek gerekir. Son satır bu yüzden var: konuları aynı olan iki "normal" haftanın merkezleri arasındaki kosinüs 0,44. Normal dalgalanma 0,44 civarındayken 0,15'e düşmek, belirgin bir kaymadır. Gerçek modellerde bu değerler çok farklı olur; birçok modelde ilgisiz metinlerin bile benzerliği yüksektir. Bu yüzden eşiği mutlak bir sayı olarak değil, kendi sisteminizin geçmiş haftalarından hesaplanan bir taban çizgisine göre koyun.

<VecDriftCentroidDiagram />

Bu sinyaller bir kaymayı fark etmenize yardım eder, ama ne yapılacağını söylemez. Bu örnekte çözüm modeli değiştirmek değil, koleksiyona kampanya belgeleri eklemektir. Sorunun koleksiyonda mı yoksa modelde mi olduğunu anlamanın en iyi yolu, sabit bir değerlendirme kümesiyle düzenli ölçüm yapmaktır; bu küme [Gömme değerlendirme](./embedding-evaluation) konusunda anlatılır.

::: tip Akılda tutun
Veri kaymasını izlemek için her dönemin sorgu merkezini ve en iyi eşleşme skorlarının dağılımını kaydedin. Eşikleri mutlak sayılarla değil, kendi geçmiş verinizden hesaplanan bir taban çizgisine göre belirleyin.
:::

## Yeniden indeksleme stratejileri

Model ya da ön işleme değiştiğinde bütün koleksiyonun yeniden gömülmesi gerekir. Küçük bir koleksiyonda bu bir gecelik bir iştir. Büyük ve canlı bir sistemde ise iki zorluk vardır: yeniden gömme saatler ya da günler sürebilir ve bu sürede arama çalışmaya devam etmelidir. Üç yaygın strateji vardır.

**1. Kapat, yeniden göm, aç.** En basit yoldur: aramayı kısa bir süre durdurur, bütün koleksiyonu yeni modelle gömer ve aramayı yeni indeksle açarsınız. Küçük koleksiyonlar ve kesintiye tahammülü olan iç araçlar için yeterlidir.

**2. Mavi/yeşil indeks (blue/green).** Eski indeks ("mavi") çalışmaya devam ederken, yanına yeni modelle sıfırdan ikinci bir indeks ("yeşil") kurulur. Uygulama indekslere doğrudan değil, bir takma ad (**alias**) üzerinden erişir. Yeşil indeks tamamlanıp test edildiğinde takma ad tek adımda yeşile çevrilir. Sorun çıkarsa geri dönmek, takma adı maviye çevirmek kadar kolaydır. Eski indeks bir süre sonra silinir. Örneğin Qdrant'ın koleksiyon belgesi (2026), sinir ağının yeni bir sürümüne geçerken ikinci bir koleksiyonu arka planda kurup takma adı eskisinden yenisine çevirmeyi önerir; takma ad değişikliği atomik olduğu için, yani tek bir bölünmez adımda yapıldığı için, geçiş sırasında gelen istekler etkilenmez. Yöntemin genel adı yazılım dağıtımındaki mavi/yeşil dağıtımdan (**blue-green deployment**) gelir.

**3. Çift yazma (dual-write).** Yeniden gömme sürerken yeni belgeler gelmeye devam eder. Bu belgeler hem eski indekse (eski modelle) hem yeni indekse (yeni modelle) yazılır. Böylece geçiş anında yeni indeks hiçbir belgeyi kaçırmamış olur. Çift yazma çoğu zaman mavi/yeşil geçişin bir parçasıdır.

<VecDriftBlueGreenDiagram />

Geçişin kontrol listesi kabaca şöyledir:

1. Yeni modeli ve ön işlemeyi sürüm numarasıyla kaydedin.
2. Yeni indeksi oluşturun ve yeni gelen belgeler için çift yazmayı başlatın.
3. Var olan belgeleri yeni modelle arka planda gömün (**backfill**). Belgelerin vektörlerinden değil, özgün metinlerinden yola çıkın.
4. Belge sayılarını iki indekste karşılaştırın; eksik kalan kimlikleri bulun.
5. Yeni indeksi, aynı değerlendirme kümesiyle eskisine karşı ölçün. Mümkünse gerçek sorguların bir kısmını gölge olarak (**shadow**) yeni indekse de gönderip sonuçları karşılaştırın.
6. Benzerlik eşiklerini yeni modelin skor dağılımına göre yeniden seçin.
7. Sorguları gömen kodu ve takma adı aynı anda yeni sürüme geçirin.
8. Eski indeksi geri dönüş için bir süre tutun, sonra silin.

Yedinci adım önemlidir: indeks yeni modele geçtiği anda sorgular da yeni modelle gömülmelidir. Biri önce, öbürü sonra geçerse, aradaki sürede yukarıdaki uyuşmazlık yaşanır. Sürüm denetimi yapan bir `guvenli_ara` bu hatayı yakalar.

### Maliyeti tahmin etmek

Yeniden gömmenin maliyeti, koleksiyondaki toplam metin miktarıyla orantılıdır. Kendi modelinizi çalıştırıyorsanız bu bir işlem süresi maliyetidir; bir sağlayıcının API'sini kullanıyorsanız token başına ödenen bir ücrettir. Kabaca bir hesap:

```text
10.000.000 parça × ortalama 300 token = 3.000.000.000 token
```

Bu sayıyı sağlayıcının güncel token fiyatıyla ya da kendi donanımınızın saniyede gömdüğü token sayısıyla çarparak süreyi ve maliyeti tahmin edin. Hesaba yeni indeksin geçiş süresince eskisiyle birlikte tutulacak olmasının getirdiği ek depolamayı da katın.

::: warning Vektörlerden yeniden gömmeye çalışmak
Yeniden gömme için özgün metinler gerekir; vektörlerden metni geri elde edemezsiniz. Yalnızca vektörleri saklayıp metinleri silen bir sistem, model değiştirmek istediğinde çıkmaza girer. Her vektörün hangi metinden ve hangi ön işleme adımlarından üretildiğini yeniden kurabileceğiniz biçimde saklayın.
:::

::: danger Yeniden gömme verinizi yeniden dışarı gönderir
Bir sağlayıcının gömme API'sini kullanıyorsanız, yeniden gömme bütün belgelerinizi o sağlayıcıya yeniden göndermek demektir. Yeni bir sağlayıcıya geçiyorsanız, belgeler ilk kez yeni bir tarafa gidiyor olabilir. Kişisel ya da gizli veri içeren koleksiyonlarda bunun sözleşmelerinize ve kişisel verilerin korunmasına ilişkin yükümlülüklerinize uygun olduğunu geçişten önce denetleyin.
:::

::: danger Silinmiş verilerin eski indekslerde yaşaması
Bir kullanıcı verisinin silinmesini istediğinde, mavi/yeşil geçiş sırasında tutulan eski indeksler, yedekler ve anlık görüntüler de o verinin vektörünü içerebilir. Gömme vektörleri özgün metin hakkında bilgi taşıyabildiği için bunları da kişisel veri gibi ele alın: silme işlemini bütün indeks kopyalarına uygulayın ve eski indeksleri gereğinden uzun tutmayın.
:::

## Tuzaklar

::: warning "Aynı ad, aynı model" sanmak
Bir modelin adı aynı kalırken ağırlıkları güncellenmiş olabilir; bir sağlayıcı da aynı uç noktanın arkasındaki modeli değiştirebilir. Gömme çağrılarında her zaman sürümü sabitlenmiş, tam model adını kullanın ve bu adı her vektörle birlikte saklayın. Sağlayıcının sürüm ve kullanımdan kaldırma duyurularını izleyin.
:::

::: warning Eşikleri yeni modele taşımak
Her modelin benzerlik skorlarının dağılımı farklıdır. Eski modelde 0,8 olan "yeterince benzer" eşiği yeni modelde neredeyse her şeyi ya da neredeyse hiçbir şeyi geçirebilir. Model değiştiğinde eşikleri, aynı değerlendirme kümesiyle yeniden seçin.
:::

::: warning Kaymayı yalnızca ortalamalarla izlemek
Merkez ve ortanca gibi özet sayılar, küçük ama önemli bir sorgu grubundaki bozulmayı gizleyebilir. Özet sayıların yanında, en düşük skorlu sorgulardan bir örneği düzenli olarak gözle inceleyin; çoğu zaman yeni bir konu ya da yeni bir terim orada ilk kez görünür.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Gömme kayması | Embedding drift | Vektörlerin sorgularla uyumunu ya da veriyi temsil gücünü yitirmesi. |
| Model kayması | Model drift | Gömme modeli değişince eski ve yeni vektörlerin uyuşmaması. |
| Veri kayması | Data drift | Gelen belge ve sorguların dağılımının zamanla değişmesi. |
| Dağılım kayması | Distribution shift | Gerçek girdilerin modelin gördüğü verilerden farklılaşması. |
| Ağırlık merkezi | Centroid | Bir vektör kümesinin boyut boyut ortalaması. |
| Ortanca | Median | Sıralanmış sayıların ortasındaki değer. |
| Yeniden indeksleme | Re-indexing | Koleksiyonu yeni ayarlarla ya da yeni modelle baştan kurmak. |
| Mavi/yeşil indeks | Blue/green index | Yeni indeksi eskisinin yanında kurup tek adımda geçiş yapmak. |
| Takma ad | Alias | Uygulamanın kullandığı, arkasındaki indeksi değiştirilebilen ad. |
| Çift yazma | Dual-write | Geçiş sırasında yeni verileri hem eski hem yeni indekse yazmak. |
| Arka planda doldurma | Backfill | Var olan kayıtları yeni indekse arka planda işlemek. |
| Gölge trafik | Shadow traffic | Gerçek sorguların kopyasını sonuçları kullanmadan yeni sisteme göndermek. |

## Özet

::: tip Özet
- Gömme kaymasının üç türü vardır: model kayması (model değişir), ön işleme kayması (parçalama, önek, normalleştirme değişir) ve veri kayması (gelen veri değişir).
- Farklı model sürümlerinin vektörleri karşılaştırılamaz. Benzetimde aynı metnin iki sürümdeki vektörleri arasındaki kosinüs -0,152 çıktı ve arama hata vermeden yanlış belgeyi döndürdü.
- Her vektörle model adını, sürümünü ve ön işleme sürümünü saklayın; sorgu sırasında denetleyin ve uyuşmazlıkta hata verin. Bir indekste iki sürümü asla karıştırmayın.
- Veri kaymasını sorgu merkezinin kayması ve en iyi eşleşme skorlarının dağılımıyla izleyin; eşikleri kendi taban çizginize göre koyun.
- Model değişince koleksiyonu özgün metinlerden yeniden gömün. Canlı sistemlerde mavi/yeşil indeks, takma ad ve çift yazma kesintisiz geçiş sağlar.
- Yeniden gömmenin maliyetini toplam token sayısıyla tahmin edin; verinin yeniden dışarı gönderilmesini ve silinmiş verilerin eski indekslerde kalmasını gizlilik açısından denetleyin.
:::

## Kaynaklar

- [Hugging Face: intfloat/multilingual-e5-large model kartı (SSS bölümü)](https://huggingface.co/intfloat/multilingual-e5-large)
- [Python belgeleri: random.Random ve seed](https://docs.python.org/3/library/random.html)
- [Python belgeleri: statistics.median](https://docs.python.org/3/library/statistics.html#statistics.median)
- [Qdrant belgeleri: Collections, Collection aliases](https://qdrant.tech/documentation/concepts/collections/)
- [Wikipedia: Blue–green deployment](https://en.wikipedia.org/wiki/Blue%E2%80%93green_deployment)
