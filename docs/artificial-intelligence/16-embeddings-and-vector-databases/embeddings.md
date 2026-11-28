---
title: Gömme vektörleri (Embeddings)
description: Gömme vektörünün ne olduğu ve "anlam bir konumdur" fikri, arama, kümeleme, sınıflandırma, öneri ve RAG'deki kullanımı, bir gömme modelinin metni vektöre çevirmesi, elle kurulmuş üç boyutlu bir örnekte uzaklık hesabı, oyuncak bir gömme fonksiyonuyla ortak sözcük olmadan arama, sık yapılan hatalar ve bölümün haritası.
---

# Gömme vektörleri (Embeddings)

Bir bilgisayar "kedi" ile "köpek" sözcüklerinin birbirine benzediğini, "kedi" ile "otobüs"ün benzemediğini kendiliğinden bilmez. Ona bunu anlatmanın en başarılı yolu, her metne bir sayı listesi vermek ve anlamca yakın metinlerin listelerini birbirine yakın tutmaktır. Bu sayı listelerine gömme vektörü denir. Bu sayfa bölümün giriş kapısıdır: gömme vektörünün ne olduğunu, neden gerektiğini, nasıl üretildiğini ve bölümün geri kalanında sizi nelerin beklediğini anlatır.

::: info Bu konuda
- Gömme vektörü nedir: anlamı bir konum olarak yazmak
- Vektör, boyut ve uzaklık: gereken kadar matematik
- Gömme vektörleri ne işe yarar?
- Bir gömme modeli metni nasıl vektöre çevirir?
- Elle kurulmuş üç boyutlu bir örnek
- Oyuncak bir gömme fonksiyonuyla ortak sözcük olmadan arama
- Tuzaklar ve güvenlik
- Bölümün haritası
:::

## Gömme vektörü nedir?

Bir haritada bir şehrin yeri iki sayıyla verilir: enlem ve boylam. İstanbul ile Kocaeli'nin sayıları birbirine yakındır, İstanbul ile Van'ınki uzaktır. Sayılara bakarak, haritayı hiç görmeden, hangi şehirlerin komşu olduğunu söyleyebilirsiniz.

Gömme vektörü (**embedding**) aynı fikri anlama uygular. Bir sözcüğe, bir cümleye, bir belgeye ya da bir görüntüye bir sayı listesi verilir. Bu liste, o verinin bir "anlam haritasındaki" konumudur. Anlamca yakın iki metnin listeleri de birbirine yakındır. "Kedim mama bekliyor" ile "Köpeğim acıktı" cümlelerinin konumları yakın, "Otobüs gecikti" cümlesininki uzak olur.

[Model mimarisi](../10-large-language-models/model-architecture) konusunda bir LLM'in her token'ı böyle bir sayı listesine çevirdiğini görmüştünüz. Bu bölüm aynı fikri genişletiyor: yalnızca token'ları değil, cümleleri, belgeleri, görüntüleri ve sesleri vektöre çeviren, bu vektörleri saklayan ve aralarında arama yapan sistemleri anlatıyor.

"Gömme" adı, verinin bir sayı uzayının içine "gömülmesinden" gelir. Vektörlerin yaşadığı bu uzaya gömme uzayı (**embedding space**) denir. Gömme vektörünü üreten modele de gömme modeli (**embedding model**) denir.

::: tip Akılda tutun
Gömme vektörü, bir verinin anlam haritasındaki konumudur. İyi bir gömme modelinde anlamca yakın veriler birbirine yakın konumlara düşer.
:::

## Vektör, boyut ve uzaklık

Bu bölümde sürekli üç sözcük geçecek. Hepsini en baştan, küçük örneklerle tanımlayalım.

**Vektör** (**vector**), sırası önemli olan bir sayı listesidir: `[0.9, 0.1, 0.1]`. Listedeki her sayıya bir bileşen denir. `[0.9, 0.1, 0.1]` ile `[0.1, 0.9, 0.1]` aynı sayılardan oluşur ama farklı vektörlerdir, çünkü sıra farklıdır.

**Boyut** (**dimension**), vektördeki sayı adedidir. Haritadaki konum iki boyutludur (enlem, boylam). Bir odadaki bir noktanın konumu üç boyutludur (en, boy, yükseklik). Gömme vektörleri ise yüzlerce ya da binlerce boyutludur. Örneğin yaygın küçük bir gömme modeli olan `all-MiniLM-L6-v2`, model kartına göre (2026) her metni 384 boyutlu bir vektöre çevirir. 384 boyutlu bir uzayı gözünüzün önüne getiremezsiniz, ama hesabı iki ve üç boyuttakiyle aynıdır.

**Uzaklık**, iki konumun birbirinden ne kadar uzak olduğunu söyleyen bir sayıdır. İki boyutta bunu okuldan bilirsiniz: `(0, 0)` noktasından `(3, 4)` noktasına giden düz çizginin boyu 5'tir. Hesap şöyledir:

```text
farklar:          3 - 0 = 3,   4 - 0 = 4
farkların kareleri: 3 × 3 = 9,   4 × 4 = 16
kareler toplamı:   9 + 16 = 25
karekök:           √25 = 5
```

Karekök (`√`), "hangi sayı kendisiyle çarpılınca bu sayıyı verir?" sorusunun cevabıdır: 5 × 5 = 25 olduğu için √25 = 5'tir. Aynı hesap üç, dört ya da 384 boyutta da geçerlidir: karşılıklı bileşenlerin farkını alın, karelerini toplayın, toplamın karekökünü alın. Bu ölçüye Öklid uzaklığı (**Euclidean distance**) denir ve [Öklid uzaklığı](./euclidean-distance) konusunda ayrıntılı anlatılır. Gömme vektörlerinde en sık kullanılan ölçü ise iki vektörün arasındaki açıya bakan kosinüs benzerliğidir (**cosine similarity**); o da [Kosinüs benzerliği](./cosine-similarity) konusundadır. Bu sayfada yalnızca "yakın" ve "uzak" fikri yeterli.

::: tip Akılda tutun
Vektör sıralı bir sayı listesi, boyut bu listenin uzunluğu, uzaklık ise iki listenin ne kadar farklı olduğunu söyleyen tek bir sayıdır. Hesap iki boyutta da binlerce boyutta da aynıdır.
:::

## Gömme vektörleri ne işe yarar?

Metinleri vektöre çevirdikten sonra, "anlamca benzer mi?" sorusu "konumları yakın mı?" sorusuna dönüşür. Bilgisayarlar bu ikinci soruyu çok hızlı cevaplar. Bu dönüşüm birçok uygulamanın temelidir:

<VecUseCasesDiagram />

- **Anlamsal arama** (**semantic search**): Kullanıcının sorusu vektöre çevrilir ve vektörü en yakın belgeler getirilir. "İade süresi ne kadar?" sorusu, içinde "iade" sözcüğü geçmeyen "Ürünü 14 gün içinde geri gönderebilirsiniz" cümlesini bulabilir. Ayrıntılar [Anlamsal arama](./semantic-search) konusundadır.
- **Kümeleme** (**clustering**): Birbirine yakın vektörler gruplanır. Binlerce müşteri yorumunu okumadan, "kargo şikayetleri", "fiyat övgüleri" gibi konu gruplarına ayırabilirsiniz.
- **Sınıflandırma** (**classification**): Her sınıftan birkaç etiketli örneğin vektörü saklanır. Yeni bir metin, vektörü en yakın olan örneklerin sınıfını alır. Bu fikir [Az örnekli prompt](../15-prompt-engineering/few-shot-prompting) konusundaki dinamik örnek seçimiyle de akrabadır: orada benzerliği sözcük örtüşmesiyle ölçmüştük, gömme vektörleri aynı işi anlama bakarak yapar.
- **Öneri** (**recommendation**): Bir kullanıcının beğendiği ürünlerin ya da okuduğu yazıların vektörlerine yakın olan yeni içerikler önerilir.
- **Getirmeyle zenginleştirilmiş üretim** (**retrieval-augmented generation**, RAG): Bir LLM'e soru sorulmadan önce, soruyla ilgili belgeler gömme vektörleriyle bulunur ve prompt'a eklenir. Böylece model, eğitiminde görmediği güncel ya da şirkete özel bilgilerle cevap verebilir. RAG, [RAG bölümünde](../17-retrieval-augmented-generation/) ayrıntılı anlatılıyor; bu bölüm onun arama tarafının temelini kurar.

Bu uygulamaların hepsinde aynı iki adım vardır: önce verileri bir kez vektöre çevirip saklamak, sonra bir sorgu geldiğinde ona en yakın vektörleri bulmak. Bölümün büyük kısmı bu iki adımı iyi, hızlı ve büyük ölçekte yapmakla ilgilidir.

::: tip Akılda tutun
Gömme vektörleri "anlamca benzer mi?" sorusunu "konumları yakın mı?" sorusuna çevirir. Arama, kümeleme, sınıflandırma, öneri ve RAG bu tek dönüşümün üzerine kurulur.
:::

## Bir gömme modeli metni nasıl vektöre çevirir?

Şimdilik gömme modelini bir kara kutu olarak düşünün. İçine bir metin girer, dışına sabit uzunlukta bir sayı listesi çıkar:

<VecEmbeddingPipelineDiagram />

Bu kara kutunun üç özelliği önemlidir:

1. **Çıktının boyu sabittir.** İki sözcüklük bir başlık da, iki paragraflık bir metin de aynı modelden aynı boyda bir vektör olarak çıkar. 384 boyutlu bir model her metne 384 sayı verir. Böylece her metni her metinle karşılaştırabilirsiniz.
2. **Aynı metin aynı vektörü verir.** Model eğitildikten sonra değişmez. "Kedim mama bekliyor" cümlesini bugün de yarın da aynı vektöre çevirir. Bu yüzden belgeleri bir kez vektöre çevirip saklayabilirsiniz.
3. **Vektörler yalnızca aynı modelin vektörleriyle karşılaştırılabilir.** Her model kendi anlam haritasını çizer. A modelinin vektörü ile B modelinin vektörü arasındaki uzaklık anlamsızdır; iki farklı haritadan alınmış koordinatları karşılaştırmak gibidir.

Kutunun içinde genellikle bir Transformer modeli çalışır. Metin önce token'lara bölünür ([Tokenizasyon hattı](../10-large-language-models/tokenization-pipeline)), her token bir vektöre çevrilir ([Token gömme vektörleri](./token-embeddings)), Transformer katmanları bu vektörleri bağlama göre zenginleştirir ve sonunda bütün token vektörleri tek bir vektörde birleştirilir ([Cümle gömme vektörleri](./sentence-embeddings)). Modelin "anlamca yakın metinler yakın düşsün" davranışını nasıl öğrendiği [Gömme modelleri](./embedding-models) konusunda anlatılır.

Gerçek bir gömme modelini çalıştırmak için bir kütüphane ve modelin ağırlıkları gerekir. Bu sayfadaki örnekler yalnızca Python'ın standart kütüphanesini kullandığı için, vektörleri elle kuracağız. Gerçek modellerin vektörleri yüzlerce ya da binlerce boyutludur ve sayılar veriden öğrenilir; elle seçilmez.

::: warning Farklı modellerin vektörlerini karıştırmak
Belgelerinizi bir modelle, kullanıcının sorusunu başka bir modelle (ya da aynı modelin başka bir sürümüyle) vektöre çevirirseniz, uzaklıklar hiçbir anlam taşımaz ve arama sessizce kötü sonuç verir. Hata mesajı da almazsınız, çünkü iki vektörün boyu tesadüfen aynı olabilir. Her vektörün yanında hangi modelle üretildiğini saklayın ve model değiştiğinde bütün belgeleri yeniden vektöre çevirin. Bu sorun [Gömme kayması](./embedding-drift) ve [Gömme hizalama](./embedding-alignment) konularında ayrıntılı ele alınır.
:::

## Elle kurulmuş üç boyutlu bir örnek

Anlamın bir konum olabileceğini görmek için, birkaç sözcüğe elle üç boyutlu vektörler verelim. Her boyuta bir ad koyuyoruz: birinci sayı "hayvanlık", ikinci sayı "taşıtlık", üçüncü sayı "yenebilirlik". Değerler 0 ile 1 arasında. Örneğin at hem bir hayvandır hem de üzerine binilebilir; bu yüzden hem birinci hem ikinci sayısı yüksek.

<VecMeaningSpaceDiagram />

Aşağıdaki kod her sözcük için en yakın üç sözcüğü bulur. `math.dist`, iki vektör arasındaki Öklid uzaklığını yukarıda anlatılan yolla hesaplayan hazır bir fonksiyondur (Python 3.8'den beri vardır).

```python
import math

vektorler = {
    "kedi":     [0.90, 0.10, 0.10],
    "köpek":    [0.95, 0.15, 0.05],
    "at":       [0.85, 0.60, 0.05],
    "araba":    [0.00, 0.95, 0.00],
    "bisiklet": [0.00, 0.80, 0.00],
    "elma":     [0.05, 0.00, 0.95],
    "ekmek":    [0.00, 0.00, 0.90],
}


def en_yakinlar(sozcuk, k=3):
    hedef = vektorler[sozcuk]
    uzakliklar = [
        (round(math.dist(hedef, vektor), 2), diger)
        for diger, vektor in vektorler.items()
        if diger != sozcuk
    ]
    return sorted(uzakliklar)[:k]


for sozcuk in ["kedi", "araba", "at"]:
    print(sozcuk, "→", en_yakinlar(sozcuk))
```

```text
kedi → [(0.09, 'köpek'), (0.5, 'at'), (1.14, 'bisiklet')]
araba → [(0.15, 'bisiklet'), (0.92, 'at'), (1.24, 'kedi')]
at → [(0.46, 'köpek'), (0.5, 'kedi'), (0.87, 'bisiklet')]
```

Kod şöyle çalışıyor:

- `vektorler` sözlüğü her sözcüğü üç sayılık bir listeye bağlar. Bu, sözlükteki her sözcük için "anlam haritasındaki konumu" yazmak gibidir.
- `en_yakinlar`, verilen sözcüğün vektörünü alır ve diğer bütün sözcüklere olan uzaklığı hesaplar. Her uzaklık, sözcükle birlikte bir `(uzaklık, sözcük)` çifti olarak listeye girer.
- `sorted` çiftleri ilk elemana, yani uzaklığa göre küçükten büyüğe sıralar. `[:k]` ilk üçünü alır.

"kedi" ile "köpek" arasındaki uzaklığı elle de hesaplayabilirsiniz. Farklar -0,05, -0,05 ve 0,05'tir. Kareleri 0,0025'tir ve toplamları 0,0075 eder. √0,0075 yaklaşık 0,087'dir; yuvarlanınca 0,09. Üç boyutta da iki boyuttaki hesabın aynısı.

Sonuçlar sezgimize uyuyor: kediye en yakın köpek, arabaya en yakın bisiklet. At ise ilginç bir yerde duruyor: hayvanlara yakın, ama taşıtlara da kediden daha yakın (araba için ikinci sırada). Tek bir konum, birden fazla anlam özelliğini aynı anda taşıyabiliyor.

Burada boyutlara ad verip sayıları elle seçtik. Gerçek bir gömme modelinde boyutların adı yoktur ve tek bir boyut genellikle tek bir anlam taşımaz; anlam birçok sayının birlikte oluşturduğu yönlere dağılmıştır. [Gizli boyut](../10-large-language-models/hidden-dimensions) konusundaki uyarı burada da geçerlidir. Bu konu [Anlamsal temsiller](./semantic-representations) ve [Gömme uzayları](./embedding-spaces) konularında ayrıntılı ele alınır.

::: tip Akılda tutun
Gömme uzayında "en benzer sözcük", "en yakın nokta" demektir. Model eğitildikten sonra benzerlik bulmak yalnızca bir uzaklık hesabıdır.
:::

## Ortak sözcük olmadan arama

Gömme vektörlerinin asıl gücü, sorgu ile belge arasında hiç ortak sözcük olmasa bile anlam yakınlığını yakalayabilmesidir. Bunu görmek için oyuncak bir "gömme fonksiyonu" yazalım. Fonksiyon üç eksen kullanıyor: hayvan, ulaşım ve yemek. Her eksenin elle yazılmış bir anahtar sözcük kümesi var. Bir metnin vektörü, her eksenden kaç sözcük içerdiğidir.

Bu fonksiyon gerçek bir model değildir; yalnızca fikri göstermek için yazıldı. Gerçek bir gömme modeli "kedi", "köpek" ve "mama" sözcüklerinin aynı konuya ait olduğunu bir listeden okumaz, milyonlarca metinden öğrenir.

```python
import math

eksenler = {
    "hayvan": {"kedi", "kedim", "köpek", "köpeğim", "köpeğimi", "hayvan", "evcil", "mama"},
    "ulaşım": {"araba", "arabayla", "otobüs", "bisiklet", "tren", "yol", "trafik"},
    "yemek":  {"elma", "ekmek", "yemek", "tarif", "fırın", "çorba"},
}


def oyuncak_gomme(metin):
    sozcukler = metin.lower().replace(".", "").replace("?", "").split()
    vektor = [sum(s in anahtarlar for s in sozcukler) for anahtarlar in eksenler.values()]
    uzunluk = math.sqrt(sum(x * x for x in vektor)) or 1.0
    return [round(x / uzunluk, 2) for x in vektor]


belgeler = [
    "Kedim bütün gün mama bekledi.",
    "Otobüs trafik yüzünden gecikti.",
    "Fırın sıcakken ekmek aldım.",
    "Köpeğim parkta koşmayı sever.",
    "Köpeğimi arabayla veterinere götürdüm.",
]
belge_vektorleri = [oyuncak_gomme(b) for b in belgeler]
for belge, vektor in zip(belgeler, belge_vektorleri):
    print(vektor, belge)

sorgu = "Evcil hayvan bakımı"
sorgu_vektoru = oyuncak_gomme(sorgu)
print()
print("sorgu:", sorgu_vektoru)
sirali = sorted(zip(belgeler, belge_vektorleri), key=lambda bv: math.dist(sorgu_vektoru, bv[1]))
for belge, vektor in sirali[:3]:
    print(round(math.dist(sorgu_vektoru, vektor), 2), belge)
```

```text
[1.0, 0.0, 0.0] Kedim bütün gün mama bekledi.
[0.0, 1.0, 0.0] Otobüs trafik yüzünden gecikti.
[0.0, 0.0, 1.0] Fırın sıcakken ekmek aldım.
[1.0, 0.0, 0.0] Köpeğim parkta koşmayı sever.
[0.71, 0.71, 0.0] Köpeğimi arabayla veterinere götürdüm.

sorgu: [1.0, 0.0, 0.0]
0.0 Kedim bütün gün mama bekledi.
0.0 Köpeğim parkta koşmayı sever.
0.77 Köpeğimi arabayla veterinere götürdüm.
```

Kodu adım adım okuyalım:

- `oyuncak_gomme` metni küçük harfe çevirir, noktalamayı atar ve sözcüklere böler. Sonra her eksen için, metindeki sözcüklerden kaçının o eksenin kümesinde olduğunu sayar. `s in anahtarlar` ifadesi `True` ya da `False` verir; `sum` bunları 1 ve 0 olarak toplar.
- Ardından vektörü uzunluğuna böler. Uzunluk, vektörün başlangıç noktasına olan Öklid uzaklığıdır: kareler toplamının karekökü. "Kedim ... mama" cümlesinde hayvan ekseninden iki sözcük var, ham vektör `[2, 0, 0]`; uzunluğu 2'dir ve bölününce `[1.0, 0.0, 0.0]` olur. Böylece uzun ve kısa metinler aynı ölçekte karşılaştırılır. Bu işleme normalleştirme (**normalization**) denir ve [Vektör normalleştirme](./vector-normalization) konusunda anlatılır. Hiçbir anahtar sözcük yoksa uzunluk 0 olur; `or 1.0` sıfıra bölmeyi önler.
- Karışık cümlenin ham vektörü `[1, 1, 0]`'dır; uzunluğu √2, yani yaklaşık 1,41'dir. Bölününce `[0.71, 0.71, 0.0]` çıkar: yarı hayvan, yarı ulaşım.
- Son kısım belgeleri sorgu vektörüne olan uzaklığa göre sıralar ve ilk üçünü yazar.

Sonuca bakın: "Evcil hayvan bakımı" sorgusu ile "Köpeğim parkta koşmayı sever" cümlesinde **hiç ortak sözcük yok**, ama cümle en üstte. Sözcük eşleşmesine dayanan bir arama bu cümleyi hiç bulamazdı. Gömme vektörleri metinleri sözcükleriyle değil, anlam haritasındaki konumlarıyla karşılaştırır. Hayvandan ve arabadan söz eden karışık cümle ise üçüncü sırada, aradaki bir konumda.

Oyuncak fonksiyonun sınırları da öğreticidir. "Köpeklerimiz" sözcüğü kümede olmadığı için hiçbir eksene sayılmaz. "Yemek yemeyen kedi" hem hayvan hem yemek sayılır. Sözcüklerin sırası, olumsuzluk ve bağlam tamamen kaybolur. Gerçek gömme modelleri bu sorunların çoğunu, alt sözcük token'ları ve Transformer katmanlarıyla aşar; bölümün sonraki sayfaları bunun nasıl yapıldığını adım adım gösterir.

::: tip Akılda tutun
Gömme vektörleriyle arama, sorgu ve belge aynı sözcükleri içermese de anlamca yakın sonuçları bulabilir. Bu, sözcük eşleşmesine dayanan aramadan temel farkıdır.
:::

## Tuzaklar ve güvenlik

::: warning "Yakın" her zaman "doğru" demek değildir
Gömme vektörleri konu yakınlığını iyi yakalar, ama ince anlam farklarını kaçırabilir. "Uçuşum iptal edildi" ile "Uçuşum iptal edilmedi" cümleleri neredeyse aynı sözcüklerden oluşur ve birçok modelde birbirine çok yakın düşebilir. En yakın sonuç, sorunun cevabı olmayabilir. Kritik işlerde ilk sonuçları ikinci bir aşamada daha dikkatli bir modelle sıralayın; bu konu [Yeniden sıralama](./reranking) sayfasında anlatılır.
:::

::: warning Bir uzaklık sayısını mutlak ölçü sanmak
"Uzaklık 0,3'ün altındaysa benzerdir" gibi bir eşik, bir model için çalışırken başka bir modelde anlamsız olabilir. Her modelin vektörleri farklı biçimde dağılır. Eşiği kendi verinizde, etiketli örneklerle ölçerek seçin. Eşik seçimi [Anlamsal benzerlik](./semantic-similarity) konusunda anlatılır.
:::

::: danger Gömme vektörleri de veridir
Bir metnin gömme vektörü, metnin kendisi olmasa da onun hakkında çok şey taşır. Morris ve arkadaşlarının 2023'te yayımladığı "Text Embeddings Reveal (Almost) As Much As Text" çalışması, 32 token'lık metinlerin %92'sini yalnızca gömme vektörlerinden birebir geri kurabildi ve klinik notlardan oluşan bir veri kümesinde kişilerin tam adlarını vektörlerden çıkarabildi. Kişisel ya da gizli belgelerin vektörlerini, metnin kendisi kadar özenle koruyun: erişim yetkilerini aynı tutun, vektörleri "anonim" sayıp dışarıyla paylaşmayın. Ayrıca belgeleri vektöre çevirmek için harici bir API kullanıyorsanız, metinlerin o servise gönderildiğini unutmayın.
:::

## Bölümün haritası

Bu bölüm altı büyük adımda ilerler. Her adım bir öncekinin üzerine kurulur:

1. **Vektörün kendisi.** Veriyi sayıya çevirmenin yolları: [Vektör temsilleri](./vector-representations), [Yoğun gömme vektörleri](./dense-embeddings), [Seyrek gömme vektörleri](./sparse-embeddings), [Token gömme vektörleri](./token-embeddings), [Sözcük gömme vektörleri](./word-embeddings), [Cümle gömme vektörleri](./sentence-embeddings) ve [Belge gömme vektörleri](./document-embeddings). Ardından metnin ötesi: [Görüntü](./image-embeddings), [Ses](./audio-embeddings) ve [Çok modlu gömme vektörleri](./multimodal-embeddings).
2. **Anlam ve modeller.** Vektörlerin anlamı nasıl taşıdığı ve nasıl üretildiği: [Anlamsal temsiller](./semantic-representations), [Gömme boyutları](./embedding-dimensions), [Gömme modelleri](./embedding-models) ve [Gömme uzayları](./embedding-spaces).
3. **Benzerliği ölçmek.** [Vektör benzerliği](./vector-similarity), [Kosinüs benzerliği](./cosine-similarity), [Öklid uzaklığı](./euclidean-distance), [Nokta çarpımı benzerliği](./dot-product-similarity), [Vektör normalleştirme](./vector-normalization) ve bunların üzerine kurulan [Anlamsal arama](./semantic-search).
4. **En yakını bulmak.** Milyonlarca vektör arasında en yakınları hızlı bulmak: [En yakın komşu araması](./nearest-neighbor-search), [Yaklaşık en yakın komşu araması](./approximate-nearest-neighbor) ve indeks türleri ([HNSW](./hnsw), [IVF](./ivf), [Çarpım nicemleme](./product-quantization)).
5. **Saklamak ve getirmek.** [Vektör veritabanları](./vector-databases), [Üst veri filtreleme](./metadata-filtering), [Hibrit arama](./hybrid-search), [BM25](./bm25) ve [Yeniden sıralama](./reranking); büyük ölçek için [Vektör veritabanını ölçekleme](./vector-database-scaling).
6. **Araçlar.** Gerçek kütüphaneler ve veritabanları: [FAISS](./faiss), [Chroma](./chroma), [Qdrant](./qdrant), [pgvector](./pgvector) ve diğerleri.

Bölümün tam konu listesi [bölüm sayfasındadır](./).

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Gömme vektörü | Embedding | Bir veriyi, anlamını koruyacak biçimde temsil eden sayı listesi. |
| Vektör | Vector | Sırası önemli olan bir sayı listesi. |
| Boyut | Dimension | Bir vektördeki sayı adedi. |
| Gömme modeli | Embedding model | Veriyi gömme vektörüne çeviren model. |
| Gömme uzayı | Embedding space | Bir modelin ürettiği bütün vektörlerin bulunduğu sayı uzayı. |
| Öklid uzaklığı | Euclidean distance | İki nokta arasındaki düz çizgi uzaklığı; farkların kareler toplamının karekökü. |
| Kosinüs benzerliği | Cosine similarity | İki vektör arasındaki açıya dayanan benzerlik ölçüsü. |
| Normalleştirme | Normalization | Bir vektörü uzunluğuna bölerek uzunluğunu 1 yapmak. |
| Anlamsal arama | Semantic search | Sözcük eşleşmesine değil, anlam yakınlığına göre arama. |
| Kümeleme | Clustering | Birbirine yakın verileri gruplara ayırmak. |
| Getirmeyle zenginleştirilmiş üretim | Retrieval-augmented generation (RAG) | Bir LLM'e cevap vermeden önce ilgili belgeleri bulup prompt'a eklemek. |

## Özet

::: tip Özet
- Gömme vektörü, bir verinin anlam haritasındaki konumudur. İyi bir modelde anlamca yakın veriler yakın konumlara düşer.
- Vektör sıralı bir sayı listesi, boyut bu listenin uzunluğudur. Gerçek gömme vektörleri yüzlerce ya da binlerce boyutludur (`all-MiniLM-L6-v2` için 384).
- İki vektörün uzaklığı, farkların kareler toplamının kareköküyle bulunur. Hesap her boyutta aynıdır.
- Gömme vektörleri anlamsal arama, kümeleme, sınıflandırma, öneri ve RAG'in temelidir.
- Bir gömme modeli her metne sabit uzunlukta bir vektör verir. Yalnızca aynı modelin vektörleri birbiriyle karşılaştırılabilir.
- Gömme vektörleriyle arama, ortak sözcük olmasa da anlamca yakın sonuçları bulabilir; ama yakınlık her zaman doğruluk değildir.
- Vektörler de kişisel bilgi taşıyabilir; onları metnin kendisi kadar özenle koruyun.
:::

## Kaynaklar

- [Hugging Face: sentence-transformers/all-MiniLM-L6-v2 model kartı](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2)
- [Sentence Transformers belgeleri](https://sbert.net/)
- [Reimers ve Gurevych (2019): Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks (arXiv)](https://arxiv.org/abs/1908.10084)
- [Morris ve arkadaşları (2023): Text Embeddings Reveal (Almost) As Much As Text (arXiv)](https://arxiv.org/abs/2310.06816)
- [Python belgeleri: math.dist](https://docs.python.org/3/library/math.html#math.dist)
