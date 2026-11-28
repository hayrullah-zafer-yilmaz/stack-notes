---
title: T5 mimarisi (T5 Architecture)
description: T5'in Transformer ailesindeki yeri, her görevi metinden metne çeviren çerçeve ve görev önekleri, kodlayıcı-kod çözücü yapısı ve orijinal Transformer'dan farkları, C4 veri kümesi, aralık bozma ön eğitim hedefi ve Python ile benzetimi, makalenin mimari karşılaştırması, T5 boyutları, mT5 ve Flan-T5 ile sık yapılan hatalar.
---

# T5 mimarisi (T5 Architecture)

T5, Google'daki araştırmacıların Ekim 2019'da yayımladığı bir model ailesidir. Adı "Text-to-Text Transfer Transformer" sözlerinin baş harflerinden gelir: beş tane T, yani T5. Modelin temel fikri tek bir cümleyle anlatılabilir: çeviri, özetleme, sınıflandırma ya da soru cevaplama, hangi görev olursa olsun, girdi bir metindir ve çıktı da bir metindir. Bu sayfada T5'in bu fikri nasıl uyguladığını, nasıl eğitildiğini ve neden hala önemli bir referans olduğunu göreceksiniz.

::: info Bu konuda
- T5'in Transformer ailesindeki yeri: kodlayıcı ve kod çözücü bir arada
- Metinden metne çerçeve, görev önekleri ve Python ile örnek dönüşümler
- Mimari: orijinal Transformer'a yakın bir yapı ve küçük farklar
- Eğitim verisi: C4 ve temizleme kuralları
- Aralık bozma ön eğitim hedefi ve Python ile benzetimi
- Makalenin asıl katkısı: mimarilerin ve hedeflerin sistemli karşılaştırması
- T5 boyutları, mT5 ve Flan-T5
- T5'in ne zaman iyi bir seçim olduğu ve sık yapılan hatalar
:::

## Ortak kök ve T5'in yeri

2017'de yayımlanan Transformer mimarisinin iki yarısı vardı. **Kodlayıcı** (**encoder**) girdiyi baştan sona okuyup her token için bir vektör üretir. Token, modelin metni böldüğü parçadır (Türkçede "belirteç" de denir); vektör ise o parçanın anlamını taşıyan bir sayı listesidir. **Kod çözücü** (**decoder**) bu vektörlere bakarak çıktıyı token token yazar.

Sonraki modeller bu iki yarıyı farklı şekillerde kullandı:

<LlmTransformerBranchesDiagram />

BERT yalnızca kodlayıcıyı, GPT yalnızca kod çözücüyü aldı. T5 ise ortadaki dalda durur: iki yarıyı birlikte tutar. Bu yüzden T5'in yapısı, 2017'deki orijinal çeviri modeline en çok benzeyen yapıdır. Bu iki parçalı tasarımın genel özellikleri [Kodlayıcı-kod çözücü modeller](./encoder-decoder-models) konusunda anlatılır; bu sayfa T5'in kendine özgü seçimlerine odaklanır.

::: tip Akılda tutun
T5, Transformer'ın iki yarısını da kullanır: kodlayıcı girdiyi okur, kod çözücü çıktıyı yazar. Yapısı 2017'deki orijinal Transformer'a çok yakındır.
:::

## Fikir: her görev metinden metne

T5'ten önce, önceden eğitilmiş bir modeli farklı görevlerde kullanmak için çoğu zaman her göreve özel bir çıktı katmanı eklenirdi. Örneğin BERT ile duygu analizi yapmak için "olumlu/olumsuz" çıktısı veren bir katman, soru cevaplama için "cevap burada başlar/biter" çıktısı veren başka bir katman gerekirdi.

T5 bu ayrımı kaldırdı. Her görevde model aynı şeyi yapar: bir metin okur ve bir metin yazar. Görevler, girdinin başına eklenen kısa bir **görev öneki** (**task prefix**) ile ayırt edilir:

<LlmT5TextToTextDiagram />

Makaleye göre bu çerçeve, bütün görevlerde aynı modeli, aynı kayıp fonksiyonunu ve aynı eğitim ayarlarını kullanmayı mümkün kılar. Kayıp fonksiyonu, modelin tahmininin ne kadar yanlış olduğunu ölçen sayıdır; eğitim bu sayıyı küçültmeye çalışır. Ayrıntısı ilerideki bir bölümde gelecek.

Sınıflandırma görevleri de metne çevrilir. Bir cümlenin dilbilgisi açısından doğru olup olmadığını soran CoLA görevinde model, "1" ya da "0" yerine "acceptable" ya da "not acceptable" yazar. İki cümlenin benzerliğini 0 ile 5 arasında bir puanla ölçen STS-B görevi daha ilginçtir. Bu bir sayı tahmini görevidir, ama T5 sayıyı da metin olarak yazar. Makale, puanları en yakın 0,2'lik adıma yuvarlayıp metne çevirdiğini söyler; böylece görev 21 seçenekli bir sınıflandırmaya dönüşür (0,0, 0,2, 0,4 ... 5,0).

Aşağıdaki kod, üç farklı görevin etiketli örneklerini T5'in beklediği girdi-hedef çiftlerine çeviriyor. Örnek cümleler İngilizcedir, çünkü özgün T5 İngilizce metinle eğitildi:

```python
ornekler = [
    {"gorev": "ceviri", "metin": "That is good.", "cevap": "Das ist gut."},
    {"gorev": "dilbilgisi", "metin": "The course is jumping well.", "etiket": 0},
    {"gorev": "benzerlik", "cumle1": "The rhino grazed on the grass.",
     "cumle2": "A rhino is grazing in a field.", "puan": 3.8},
]

def metne_cevir(ornek):
    if ornek["gorev"] == "ceviri":
        return "translate English to German: " + ornek["metin"], ornek["cevap"]
    if ornek["gorev"] == "dilbilgisi":                 # 0/1 etiketi kelimeye döner
        etiket = "acceptable" if ornek["etiket"] == 1 else "not acceptable"
        return "cola sentence: " + ornek["metin"], etiket
    if ornek["gorev"] == "benzerlik":                  # puan 0,2'lik adıma yuvarlanır
        puan = round(ornek["puan"] * 5) / 5
        girdi = f"stsb sentence1: {ornek['cumle1']} sentence2: {ornek['cumle2']}"
        return girdi, str(puan)

for ornek in ornekler:
    girdi, hedef = metne_cevir(ornek)
    print(f"{girdi!r} -> {hedef!r}")
```

```text
'translate English to German: That is good.' -> 'Das ist gut.'
'cola sentence: The course is jumping well.' -> 'not acceptable'
'stsb sentence1: The rhino grazed on the grass. sentence2: A rhino is grazing in a field.' -> '3.8'
```

Üç görevin üçü de artık aynı biçimdedir: bir girdi metni ve bir hedef metni. Benzerlik görevindeki `round(puan * 5) / 5` ifadesi, puanı 5 ile çarpıp tam sayıya yuvarlar, sonra 5'e böler; sonuç 0,2'nin katı olur. Gerçek T5 eğitiminde binlerce böyle çift, modelin "girdiyi oku, hedefi yaz" alıştırması için kullanılır. Hangi görevi yaptığını model yalnızca önekten anlar.

Bu fikir, bugünkü sohbet modellerinin kullanımına çok benzer. Bir sohbet modeline "Şu metni özetle:" diye yazdığınızda, aslında bir görev öneki yazmış olursunuz. Görevleri doğal dilde bir metin devamına çevirme fikri [Prompt tabanlı öğrenme](./prompt-based-learning) konusunda daha geniş bir çerçevede anlatılır.

::: tip Akılda tutun
T5'te her görev aynı biçimdedir: önekli bir girdi metni, bir hedef metni. Sınıf etiketleri ve sayılar bile metin olarak yazılır.
:::

## Mimari: orijinal Transformer'a yakın

T5 makalesi, mimaride yenilik yapmayı değil, iyi bilinen bir yapıyı sistemli biçimde denemeyi amaçladı. Bu yüzden T5'in yapısı, orijinal Transformer'dan yalnızca birkaç ayrıntıda ayrılır.

**Kodlayıcı ve kod çözücü.** Temel T5 modelinde (T5-Base) kodlayıcıda 12 blok, kod çözücüde 12 blok vardır. Her bloğun gizli boyutu 768'dir; yani her token 768 sayılık bir vektörle temsil edilir. Makaleye göre iki yarının her biri boyut olarak BERT-Base'e benzer ve toplam yaklaşık 220 milyon parametre eder.

- Kodlayıcının blokları **çift yönlü** dikkat kullanır: her girdi token'ı bütün girdiye bakar.
- Kod çözücünün blokları önce **maskeli öz-dikkat** ile yalnızca o ana kadar yazdığı token'lara bakar, sonra **çapraz dikkat** (**cross-attention**) ile kodlayıcının çıktısına bakar.

Dikkat (**attention**), bir token'ın diğer token'lara bakıp onlardan bilgi toplamasını sağlayan mekanizmadır. Ayrıntısı [Dikkat başlıkları](./attention-heads) konusunda. İki yarının nasıl birlikte çalıştığı [Kodlayıcı-kod çözücü modeller](./encoder-decoder-models) konusunda şekille anlatılır.

**Orijinal Transformer'dan farklar.** Makale üç küçük değişiklik sayar:

1. **Basitleştirilmiş normalleştirme.** Her alt katmanın girdisi, sayıları belirli bir ölçeğe getiren bir normalleştirme adımından geçer. T5'te bu adım yalnızca ölçekler, sabit bir sayı eklemez. Normalleştirme alt katmanın sonunda değil başında yapılır.
2. **Göreli konum bilgisi.** Dikkat mekanizması kendi başına sırayı bilmez. Orijinal Transformer her konuma sabit bir vektör ekliyordu. T5 ise "bu token şu token'dan kaç adım uzakta?" sorusuna dayalı göreli bir yöntem kullanır. Uzaklıklar 32 gruba (kovaya) ayrılır; yakın uzaklıklar ayrı ayrı, uzak olanlar giderek daha geniş gruplarda toplanır. 128 adımdan uzak bütün konumlar aynı grubu paylaşır.
3. **Paylaşılan sözlük.** T5, SentencePiece adlı yöntemle oluşturulmuş 32.000 token'lık bir sözlük kullanır. Sözlük girdi ve çıktı için ortaktır ve İngilizce, Almanca, Fransızca ile Romence metinleri kapsar, çünkü çeviri görevleri bu dilleri içerir.

Göreli konum bilgisinin pratik bir sonucu vardır. Hugging Face belgelerine göre T5'in girdisini sağdan ya da soldan boşluk token'larıyla doldurmak sorun çıkarmaz, çünkü model konumları mutlak sırayla değil, aralarındaki uzaklıkla tanır.

::: tip Akılda tutun
T5, orijinal Transformer'ı neredeyse olduğu gibi kullanır. Farklar küçüktür: sadeleştirilmiş normalleştirme, göreli konum bilgisi ve dört dili kapsayan 32.000 token'lık ortak sözlük.
:::

## Eğitim verisi: C4

T5 makalesi, ön eğitim için yeni bir veri kümesi hazırladı: **C4** (**Colossal Clean Crawled Corpus**, devasa temiz taranmış derlem). C4, Common Crawl adlı kuruluşun Nisan 2019'da internetten topladığı sayfalardan elde edildi ve yaklaşık 750 GB İngilizce metin içerir. Makale, bunun ön eğitimde kullanılan çoğu veri kümesinden kat kat büyük olduğunu söyler.

Ham internet metni gürültülüdür: menüler, hata mesajları, tekrar eden yasal uyarılar, kod parçaları. C4'ü elde etmek için makale bir dizi basit kural uyguladı:

- Yalnızca nokta, ünlem, soru işareti ya da tırnakla biten satırlar tutuldu.
- En az 5 kelime içeren satırlar tutuldu; 3 cümleden kısa sayfalar atıldı.
- Kaba ya da müstehcen kelime listesindeki bir kelimeyi içeren sayfalar atıldı.
- Süslü parantez içeren sayfalar atıldı, çünkü bu genellikle kod demekti.
- "lorem ipsum" gibi yer tutucu metin içeren sayfalar atıldı.
- Aynı üç cümlelik parça birden fazla yerde geçiyorsa, yalnızca biri tutuldu.
- Bir dil tanıma aracının en az 0,99 olasılıkla İngilizce dediği sayfalar tutuldu.

Bu kurallar kabadır, ama çok büyük veride işe yararlar. Veri temizlemenin genel yöntemleri [Veri kümesi filtreleme](./dataset-filtering), yinelenen metnin ayıklanması [Yinelenen verinin ayıklanması](./data-deduplication) konusunda anlatılır.

::: warning Basit kelime listeleriyle filtrelemenin yan etkisi
"Kötü kelime içeren sayfayı at" kuralı, istenmeyen metinleri temizlerken masum metinleri de atabilir: sağlık, cinsel eğitim ya da belirli toplulukların kendi dilleriyle yazdığı sayfalar gibi. Böyle bir filtre, modelin hangi konuları ve kimlerin dilini daha az gördüğünü sessizce belirler. Kendi veri hattınızda kelime listesi kullanıyorsanız, neyin atıldığını örnekler üzerinde gözle kontrol edin.
:::

## Ön eğitim hedefi: aralık bozma

T5 kodlayıcı-kod çözücü bir model olduğu için, ön eğitim hedefinin de "girdi metni → hedef metni" biçiminde olması gerekir. Makale birçok hedefi denedi ve sonunda **aralık bozma** (**span corruption**) adlı yöntemi seçti. Yöntem, BERT'in boşluk doldurma fikrinin metinden metne uyarlanmış halidir:

1. Metindeki token'ların yaklaşık **%15'i** silinmek üzere seçilir. Seçilen token'lar tek tek değil, ortalama **3 token uzunluğunda** ardışık gruplar (aralıklar) halindedir.
2. Girdide her silinen aralığın yerine tek bir **nöbetçi token** (**sentinel token**) konur. Her aralığın nöbetçisi farklıdır.
3. Hedef, yalnızca silinen parçalardan oluşur; her parçanın önünde kendi nöbetçisi vardır. Hedefin sonuna, listenin bittiğini bildiren bir nöbetçi daha eklenir.

Makaledeki örnek İngilizcedir: "Thank you for inviting me to your party last week." cümlesinden "for inviting" ve "last" silinirse, girdi `Thank you <X> me to your party <Y> week.`, hedef ise `<X> for inviting <Y> last <Z>` olur. Aynı fikri Türkçe bir cümleyle görelim:

<LlmT5SpanCorruptionDiagram />

Aşağıdaki fonksiyon, verilen aralıklara göre girdi ve hedefi üretiyor. `araliklar` listesindeki her çift, silinecek parçanın başlangıç ve bitiş konumudur (bitiş dahil değildir, Python dilimlerinde olduğu gibi):

```python
def bozuk_girdi_ve_hedef(tokenlar, araliklar):
    girdi, hedef = [], []
    i = 0
    for no, (bas, son) in enumerate(araliklar):
        girdi += tokenlar[i:bas] + [f"<X{no}>"]        # aralığın yerine tek nöbetçi
        hedef += [f"<X{no}>"] + tokenlar[bas:son]      # nöbetçi + silinen parça
        i = son
    girdi += tokenlar[i:]
    hedef.append(f"<X{len(araliklar)}>")               # bitişi bildiren son nöbetçi
    return girdi, hedef

cumle = "geçen hafta beni partine davet ettiğin için çok teşekkür ederim".split()
girdi, hedef = bozuk_girdi_ve_hedef(cumle, [(1, 2), (4, 6)])
print("girdi:", " ".join(girdi))
print("hedef:", " ".join(hedef))
print(len(cumle), len(girdi), len(hedef))  # → 10 9 6
```

```text
girdi: geçen <X0> beni partine <X1> için çok teşekkür ederim
hedef: <X0> hafta <X1> davet ettiğin <X2>
10 9 6
```

Burada kolaylık olsun diye her kelimeyi bir token saydık. `(1, 2)` aralığı "hafta" kelimesini, `(4, 6)` aralığı "davet ettiğin" ikilisini siler. Girdi 9 token'a, hedef 6 token'a iner. Kod çözücü yalnızca 6 token yazar; özgün cümlenin tamamını (10 token) yeniden yazmak zorunda değildir.

Bu kısalık, aralık bozmanın asıl avantajıdır. Kod çözücü token token yazdığı için hedef ne kadar kısaysa eğitim o kadar hızlıdır. Makale, aralıklı bozmanın tek tek token bozmaya göre hem biraz daha iyi sonuç verdiğini hem de hedefleri kısaltarak eğitimi hızlandırdığını raporlar.

Gerçek eğitimde aralıklar rastgele seçilir. Aşağıdaki kod, aynı fonksiyonu kullanarak daha uzun bir metinde 3 token'lık aralıkları rastgele seçiyor. Bu bir benzetimdir; gerçek T5 kodu aralık uzunluklarını da rastgele belirler, biz sadelik için hepsini 3 aldık:

```python
import random

rng = random.Random(3)

def aralik_sec(uzunluk, oran=0.15, aralik_boyu=3):
    aralik_sayisi = max(1, round(uzunluk * oran / aralik_boyu))
    araliklar = []
    while len(araliklar) < aralik_sayisi:
        bas = rng.randrange(0, uzunluk - aralik_boyu + 1)
        son = bas + aralik_boyu
        if any(bas <= s and b <= son for b, s in araliklar):   # çakışan ya da bitişik olmasın
            continue
        araliklar.append((bas, son))
    return sorted(araliklar)

metin = ("bu bölümde büyük dil modellerinin nasıl kurulduğunu hangi verilerle "
         "eğitildiğini ve bir cevabı kelime kelime nasıl ürettiğini öğreniyoruz "
         "önce modelin içindeki parçaları tanıyacak sonra bu parçaların eğitim "
         "sırasında nasıl ayarlandığını göreceğiz").split()
araliklar = aralik_sec(len(metin))
girdi, hedef = bozuk_girdi_ve_hedef(metin, araliklar)
print(len(metin), "token, aralıklar:", araliklar)
print("girdi:", " ".join(girdi))
print("hedef:", " ".join(hedef))
print("girdi uzunluğu:", len(girdi), "| hedef uzunluğu:", len(hedef))
```

```text
31 token, aralıklar: [(7, 10), (18, 21)]
girdi: bu bölümde büyük dil modellerinin nasıl kurulduğunu <X0> ve bir cevabı kelime kelime nasıl ürettiğini öğreniyoruz <X1> parçaları tanıyacak sonra bu parçaların eğitim sırasında nasıl ayarlandığını göreceğiz
hedef: <X0> hangi verilerle eğitildiğini <X1> önce modelin içindeki <X2>
girdi uzunluğu: 27 | hedef uzunluğu: 9
```

31 token'ın %15'i 4,65 eder; bu da 3'lük aralıklarla yaklaşık 1,55 aralık demektir. Kod bunu 2 aralığa yuvarladı ve 6 token sildi (yaklaşık %19). Hedef yalnızca 9 token'dır: 6 silinen token ve 3 nöbetçi. Kodlayıcı ise 27 token'lık girdinin tamamını iki yönlü okur ve eksik parçaları tahmin etmek için iki taraftaki bağlamı kullanır.

::: tip Akılda tutun
Aralık bozmada metnin yaklaşık %15'i, ortalama 3 token'lık parçalar halinde silinir. Girdide her parçanın yerine bir nöbetçi kalır; hedef yalnızca silinen parçalardan oluştuğu için kısadır ve eğitim hızlıdır.
:::

## Makalenin asıl katkısı: sistemli karşılaştırma

T5 makalesinin başlığı "Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer"dır: birleşik bir metinden metne Transformer ile aktarım öğrenmesinin sınırlarını keşfetmek. Makalenin büyük kısmı tek bir modeli tanıtmaya değil, seçenekleri karşılaştırmaya ayrılmıştır: hangi mimari, hangi ön eğitim hedefi, hangi veri kümesi, ne kadar eğitim?

Bu karşılaştırmalar küçük ve eşit koşullu bir düzenekte yapıldı. Temel düzenekte model, yaklaşık 2^35, yani yaklaşık 34 milyar token ile ön eğitildi (2^19 adım, her adımda yaklaşık 65.000 token).

Mimari karşılaştırmasında makale üç yapıyı denedi:

| Yapı | Nasıl çalışır? | Makaledeki sonuç |
| --- | --- | --- |
| Kodlayıcı-kod çözücü | Girdi iki yönlü okunur, çıktı ayrı bir yığında yazılır | Bozma hedefiyle bütün görevlerde en iyisi |
| Önekli dil modeli (**prefix LM**) | Tek yığın; girdi kısmı iki yönlü, çıktı kısmı nedensel | Ortada |
| Dil modeli (yalnızca kod çözücü) | Tek yığın, her şey nedensel | En kötüsü |

Makale, karşılaştırmanın adil olması için bir hesaba dikkat çeker. Kodlayıcıda L, kod çözücüde L blok olan bir model, 2L bloklu tek yığınlı bir dil modeli kadar parametreye sahiptir. Ama hesap yükü L bloklu bir dil modeline yakındır, çünkü kodlayıcı yalnızca girdiyi, kod çözücü yalnızca hedefi işler. Tek yığınlı bir dil modeli ise girdiyi ve hedefi aynı yığında birlikte işlemek zorundadır.

::: warning Bu sonucu "kodlayıcı-kod çözücü her zaman daha iyidir" diye okumak
T5'in karşılaştırması, 2019'un ölçeğinde ve ince ayardan sonra ölçülen görev başarısına dayanır. Aynı soruyu farklı bir açıdan soran 2022 tarihli bir çalışma, yalnızca ön eğitimden sonra hiç örnek göstermeden ölçüldüğünde en iyi sonucu yalnızca kod çözücü modellerin verdiğini buldu. Hangi yapının "en iyi" olduğu, neyi ve hangi aşamada ölçtüğünüze bağlıdır. Bu tartışma [Yalnızca kod çözücü modeller](./decoder-only-models) konusunda ayrıntılı anlatılır.
:::

## Boyutlar

Karşılaştırmalardan elde edilen en iyi tarif, sonunda beş farklı boyda eğitildi:

| Model | Parametre | Blok (kodlayıcı + kod çözücü) | Gizli boyut | Dikkat başlığı |
| --- | --- | --- | --- | --- |
| T5-Small | yaklaşık 60 milyon | 6 + 6 | 512 | 8 |
| T5-Base | yaklaşık 220 milyon | 12 + 12 | 768 | 12 |
| T5-Large | yaklaşık 770 milyon | 24 + 24 | 1.024 | 16 |
| T5-3B | yaklaşık 2,8 milyar | 24 + 24 | 1.024 | 32 |
| T5-11B | yaklaşık 11 milyar | 24 + 24 | 1.024 | 128 |

Tablodaki ilginç ayrıntı, en büyük iki modelin gizli boyutunun T5-Large ile aynı kalmasıdır. Makale bu modelleri, ileri beslemeli ağın genişliğini (T5-11B'de 65.536'ya kadar) ve dikkat başlığı sayısını artırarak büyüttü. İleri beslemeli ağ, her bloğun içinde her token'ın vektörünü ayrı ayrı işleyen küçük bir ağdır; ayrıntısı [Model katmanları](./model-layers) konusunda.

Bu son modeller, aralık bozma hedefiyle, her adımda 2^11 tane 512 token'lık diziyle 1 milyon adım, yani yaklaşık 1 trilyon token üzerinde ön eğitildi. Makale ayrıca son modelleri ön eğitim sırasında etiketsiz veriyle etiketli görevlerin bir karışımı üzerinde eğitmeyi de denedi; böylece modelin görev başarısı eğitim boyunca izlenebiliyordu.

::: tip Akılda tutun
T5 60 milyondan 11 milyara kadar beş boyda yayımlandı. En büyük modeller, gizli boyutu değil ileri beslemeli ağı ve dikkat başlığı sayısını büyüterek elde edildi.
:::

## T5 ailesi: mT5 ve Flan-T5

T5'in ağırlıkları ve kodu açık olarak yayımlandığı için, üzerine birçok model kuruldu. İki tanesi özellikle yaygındır:

- **mT5 (Ekim 2020).** T5'in çok dilli sürümüdür. Common Crawl'dan derlenmiş ve 101 dili kapsayan mC4 adlı yeni bir veri kümesi üzerinde ön eğitildi. Türkçe de bu diller arasındadır: makaledeki tabloya göre mC4'te yaklaşık 71 milyar Türkçe token vardır. Çok dilli modellerin genel sorunları [Çok dilli modeller](./multilingual-models) konusunda anlatılır.
- **Flan-T5 (Ekim 2022).** "Scaling Instruction-Finetuned Language Models" makalesi, T5 dahil birkaç modeli talimat biçiminde yazılmış yaklaşık 1.800 görev üzerinde ince ayarladı. Bu işleme talimat ayarı denir. Ortaya çıkan Flan-T5 modelleri açık olarak yayımlandı; makaleye göre az örnekli kullanımda kendilerinden çok daha büyük modellerle yarışabiliyorlardı. Talimat ayarının ne olduğu [Talimat ayarı](./instruction-tuning) konusunda anlatılır.

Hugging Face belgeleri ayrıca T5 v1.1 adlı güncellenmiş bir sürümden söz eder; bu sürüm ileri beslemeli ağda farklı bir etkinleştirme fonksiyonu (gated-GELU) kullanır.

## T5'i ne zaman seçmeli?

Kasım 2026 itibarıyla genel amaçlı sohbet ve kod asistanlarının neredeyse hepsi yalnızca kod çözücü modellerdir. T5 tarzı modeller ise belirli işlerde hala sık kullanılır:

- **Girdisi ve çıktısı belli olan dönüşümler:** özetleme, çeviri, bir metinden alan çıkarma, bir cümleyi başka bir üsluba çevirme. Bu işlerde girdi tamamen ve iki yönlü okunur, çıktı ise kısa ve sınırlıdır.
- **Küçük ve ucuz modeller:** Birkaç yüz milyon parametreli bir T5 ya da Flan-T5, tek bir görev için ince ayarlandığında, çok daha büyük genel amaçlı bir modelden daha ucuz çalışabilir.
- **Araştırma ve karşılaştırma:** T5 makalesindeki C4 veri kümesi ve deney düzeneği, sonraki birçok çalışmada temel çizgi olarak kullanıldı.

Kod çözme sırasında T5 da GPT gibi çalışır: kod çözücü her adımda bir token seçer. Bu seçimin nasıl yapıldığı [Örnekleme](./sampling), [Açgözlü kod çözme](./greedy-decoding) ve [Işın araması](./beam-search) konularında anlatılır.

## Sık yapılan hatalar

::: warning Görev önekini unutmak ya da değiştirmek
T5 hangi görevi yapacağını önekten anlar. Özgün T5 modeline "translate English to German:" yerine "İngilizceden Almancaya çevir:" yazarsanız, model bu öneki eğitimde hiç görmediği için beklenmedik bir şey üretebilir. Bir T5 modelini kullanırken, o modelin eğitildiği önekleri kelimesi kelimesine kullanın. Talimat ayarlı Flan-T5 modelleri serbest yazılmış talimatlara daha toleranslıdır.
:::

::: warning Sınıflandırma çıktısını kontrol etmemek
T5 sınıf etiketini metin olarak yazdığı için, kuramsal olarak etiket listesinde olmayan bir şey de yazabilir. Makale, böyle bir çıktıyı her zaman yanlış saydığını ama eğittiği modellerde bu davranışı hiç görmediğini söyler. Kendi ince ayarladığınız küçük bir modelde aynı güvenceyi varsaymayın: üretilen metnin izin verilen etiketlerden biri olup olmadığını kodda kontrol edin.
:::

::: warning Özgün T5'in Türkçe bildiğini varsaymak
Özgün T5, İngilizce C4 üzerinde ön eğitildi; sözlüğü İngilizce, Almanca, Fransızca ve Romence için hazırlandı. Türkçe metinlerde özgün T5 hem kelimeleri çok sayıda küçük parçaya böler hem de dili iyi tanımaz. Türkçe işler için mT5 gibi çok dilli bir sürümle başlayın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Metinden metne | text-to-text | Her görevin girdisini ve çıktısını metin olarak yazan çerçeve. |
| Görev öneki | task prefix | Girdinin başına eklenip görevi belirten kısa metin. |
| Aralık bozma | span corruption | Ardışık token gruplarını silip modelden onları yazmasını isteyen ön eğitim hedefi. |
| Nöbetçi token | sentinel token | Girdide silinen bir aralığın yerini tutan özel token. |
| Göreli konum bilgisi | relative position embedding | Token'ların mutlak sırasını değil, aralarındaki uzaklığı kullanan konum yöntemi. |
| Çapraz dikkat | cross-attention | Kod çözücünün kodlayıcı çıktısına baktığı dikkat katmanı. |
| Önekli dil modeli | prefix LM | Tek yığınlı, girdi kısmı iki yönlü, çıktı kısmı nedensel model. |
| C4 | Colossal Clean Crawled Corpus | T5 için hazırlanan, yaklaşık 750 GB temizlenmiş İngilizce web metni. |
| Aktarım öğrenmesi | transfer learning | Bir görevde öğrenileni başka bir göreve taşımak. |
| Talimat ayarı | instruction tuning | Modeli talimat biçiminde yazılmış görevlerle ince ayarlamak. |

## Özet

::: tip Özet
- T5 (Ekim 2019), Transformer'ın kodlayıcı ve kod çözücü yarılarını birlikte kullanır.
- Her görev metinden metne çevrilir; görevi girdinin başındaki önek belirler. Sınıf etiketleri ve sayılar da metin olarak yazılır.
- Mimari orijinal Transformer'a yakındır: sadeleştirilmiş normalleştirme, göreli konum bilgisi, 32.000 token'lık ortak sözlük.
- Ön eğitim verisi C4'tür: Nisan 2019 Common Crawl'dan kurallarla temizlenmiş yaklaşık 750 GB İngilizce metin.
- Ön eğitim hedefi aralık bozmadır: token'ların %15'i ortalama 3 token'lık parçalar halinde silinir, hedef yalnızca silinen parçalardır.
- Makale mimarileri sistemli olarak karşılaştırdı; kendi düzeneğinde kodlayıcı-kod çözücü en iyi sonucu verdi.
- Boylar 60 milyondan 11 milyar parametreye uzanır. mT5 101 dili kapsar, Flan-T5 talimat ayarlıdır.
:::

## Kaynaklar

- [Raffel vd., Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer (arXiv:1910.10683)](https://arxiv.org/abs/1910.10683)
- [Hugging Face Transformers belgeleri: T5](https://huggingface.co/docs/transformers/model_doc/t5)
- [Xue vd., mT5: A massively multilingual pre-trained text-to-text transformer (arXiv:2010.11934)](https://arxiv.org/abs/2010.11934)
- [Chung vd., Scaling Instruction-Finetuned Language Models (arXiv:2210.11416)](https://arxiv.org/abs/2210.11416)
- [Wang vd., What Language Model Architecture and Pretraining Objective Work Best for Zero-Shot Generalization? (arXiv:2204.05832)](https://arxiv.org/abs/2204.05832)
