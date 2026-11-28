---
title: Anlamsal benzerlik (Semantic Similarity)
description: Anlamsal benzerliğin sözcük benzerliğinden farkı, gömme vektörleriyle ölçülmesi, STS görevleri ve 0-5 ölçeği, STS Benchmark ve Türkçe STSb-TR, skorların modele özel olması, eşik seçimi ve kesinlik-duyarlılık ile kalibrasyon, olumsuzluk ve zıt anlam tuzakları, benzerlik ile ilişkililik farkı.
---

# Anlamsal benzerlik (Semantic Similarity)

"Kargom gelmedi" ile "Siparişim bana ulaşmadı" cümlelerinde tek bir ortak sözcük yok, ama aynı şeyi söylüyorlar. "Kargom geldi" ile "Kargom gelmedi" ise neredeyse aynı sözcüklerden oluşuyor, ama zıt şeyler söylüyor. Anlamsal benzerlik, iki metnin sözcüklerine değil anlamlarına göre ne kadar yakın olduğunu ölçmeye çalışır. Bu sayfada anlamsal benzerliğin nasıl ölçüldüğünü ve değerlendirildiğini, skorlardan bir "eşleşiyor / eşleşmiyor" kararını nasıl çıkaracağınızı ve gömme vektörlerinin bu işte nerede yanıldığını göreceksiniz.

::: info Bu konuda
- Sözcük benzerliği ile anlamsal benzerlik
- Gömme vektörleriyle anlamsal benzerlik
- STS görevleri, 0-5 ölçeği ve STS Benchmark
- Skorlar modele özeldir
- Eşik seçmek ve kalibrasyon
- Olumsuzluk ve zıt anlam tuzakları
- Benzerlik ile ilişkililik
:::

## Sözcük benzerliği ile anlamsal benzerlik

İki metnin ne kadar benzediğini ölçmenin en eski yolu ortak sözcüklerine bakmaktır. [Az örnekli prompt](../15-prompt-engineering/few-shot-prompting) sayfasındaki Jaccard benzerliği ve [Kosinüs benzerliği](./cosine-similarity) sayfasındaki sözcük sayımı vektörleri bu türdendir. Bu yönteme sözcüksel benzerlik (**lexical similarity**) denir. Hızlıdır, açıklaması kolaydır, ama iki büyük zayıflığı vardır:

- **Eş anlamlıları görmez.** "Kargo gecikti" ile "teslimat geç kaldı" hiç ortak sözcük paylaşmaz; sözcüksel benzerlik 0 çıkar.
- **Anlam farkını görmez.** "Köpek adamı ısırdı" ile "Adam köpeği ısırdı" neredeyse aynı sözcükleri içerir; sözcüksel benzerlik çok yüksek çıkar.

Anlamsal benzerlik (**semantic similarity**) bu iki soruna cevap aramaktır: anlamca aynı olan metinlere yüksek, farklı olanlara düşük skor vermek. Bugün bunun en yaygın yolu gömme vektörleridir.

## Gömme vektörleriyle anlamsal benzerlik

Bir cümle gömme modeli (**sentence embedding model**) her cümleyi bir vektöre çevirir. Model, eğitim sırasında anlamca yakın cümlelerin vektörlerini birbirine yaklaştırmayı, farklı cümlelerinkini uzaklaştırmayı öğrenir. Sonra iki cümlenin anlamsal benzerliği, vektörlerinin kosinüs benzerliğiyle ölçülür. Cümle gömme modelleri [Cümle gömme vektörleri](./sentence-embeddings), modellerin nasıl eğitildiği [Gömme modelleri](./embedding-models) konusunda anlatılıyor.

Gerçek bir gömme modeli standart kütüphaneyle çalıştırılamaz; yüzlerce ya da binlerce boyutlu vektörler üretir ve bu vektörleri büyük veri kümelerinden öğrenir. Aşağıdaki kod, olayı gösterebilmek için çok küçük, elle yazılmış bir taklit kullanıyor: her sözcüğe dört boyutlu bir vektör verilmiş ve bir cümlenin vektörü, sözcük vektörlerinin ortalaması olarak hesaplanıyor. Ortalama almak, ilk cümle gömme yöntemlerinden biridir; [Cümle gömme vektörleri](./sentence-embeddings) sayfasında havuzlama (**pooling**) adıyla anlatılıyor.

Sözcük vektörleri bilerek, dağılımsal modellerde gözlenen bir durumu taklit edecek biçimde seçildi. Birinci boyut kabaca "teslimat konusu", ikinci "hava konusu", üçüncü "sıcaklık", dördüncü "bir şeylerin ters gitmesi" gibi okunabilir. "gelmedi" ile "geldi" aynı bağlamlarda geçtiği için vektörleri çok yakın; aralarındaki tek fark dördüncü boyuttaki küçük bir sayı. "sıcak" ile "soğuk" da aynı nedenle birbirine yakın.

```python
import math

sozcuk_vektorleri = {
    "kargom":   (1.0, 0.0, 0.0, 0.0),
    "teslimat": (0.9, 0.0, 0.0, 0.1),
    "geldi":    (0.7, 0.0, 0.0, 0.0),
    "gelmedi":  (0.7, 0.0, 0.0, 0.3),
    "gecikti":  (0.6, 0.0, 0.0, 0.4),
    "hava":     (0.0, 1.0, 0.2, 0.0),
    "sıcak":    (0.0, 0.3, 0.9, 0.0),
    "soğuk":    (0.0, 0.3, 0.8, 0.2),
}


def cumle_vektoru(cumle):
    vektorler = [sozcuk_vektorleri[s] for s in cumle.lower().split() if s in sozcuk_vektorleri]
    return tuple(sum(sutun) / len(vektorler) for sutun in zip(*vektorler))


def kosinus(a, b):
    nokta = math.fsum(x * y for x, y in zip(a, b))
    return nokta / (math.hypot(*a) * math.hypot(*b))


ciftler = [
    ("kargom gelmedi", "teslimat gecikti"),
    ("kargom geldi", "kargom gelmedi"),
    ("hava sıcak", "hava soğuk"),
    ("kargom gelmedi", "hava sıcak"),
]
for a, b in ciftler:
    print(f"{a!r:18} ~ {b!r:20} {kosinus(cumle_vektoru(a), cumle_vektoru(b)):.3f}")
```

```text
'kargom gelmedi'   ~ 'teslimat gecikti'   0.989
'kargom geldi'     ~ 'kargom gelmedi'     0.985
'hava sıcak'       ~ 'hava soğuk'         0.992
'kargom gelmedi'   ~ 'hava sıcak'         0.000
```

`cumle_vektoru` cümleyi boşluklardan böler, tablodaki sözcüklerin vektörlerini alır ve `zip(*vektorler)` ile boyut boyut gezerek ortalamayı hesaplar. Sonuçlar hem iyi hem kötü haberi birlikte veriyor:

- **İyi haber:** "kargom gelmedi" ile "teslimat gecikti" hiç ortak sözcük paylaşmadığı halde 0,989 aldı. Sözcüksel bir yöntem burada 0 verirdi. Konusu tamamen farklı olan "hava sıcak" ise 0 aldı.
- **Kötü haber:** "kargom geldi" ile "kargom gelmedi" (0,985) ve "hava sıcak" ile "hava soğuk" (0,992) de neredeyse eşdeğer görünüyor. Model konuyu yakaladı ama olumsuzluğu ve zıt anlamı yakalayamadı.

Bu oyuncak örnek gerçek modellerdeki bir sorunu abartarak gösteriyor; gerçek modeller olumsuzluğu çoğu zaman biraz daha iyi ayırt eder. Ama sorun gerçek: aşağıda bir değerlendirme makalesinin bu konudaki gözlemini göreceksiniz.

::: tip Akılda tutun
Gömme vektörleri eş anlamlıları ve farklı yazılmış aynı anlamı yakalar. Aynı konudaki zıt anlamları ayırt etmekte ise zorlanabilir.
:::

## STS görevleri ve 0-5 ölçeği

Bir modelin anlamsal benzerliği ne kadar iyi ölçtüğünü anlamak için, insanların puanladığı cümle çiftleriyle karşılaştırmak gerekir. Bu iş için kurulmuş göreve anlamsal metin benzerliği (**semantic textual similarity**, kısaca **STS**) denir. 2012 ile 2017 arasında SemEval ve \*SEM adlı değerlendirme etkinliklerinde STS görevleri düzenlendi.

Cer ve arkadaşlarının 2017 tarihli SemEval STS görevi makalesi, ölçeği şöyle tanımlar: insanlar her cümle çiftine 0 (hiç anlam örtüşmesi yok) ile 5 (anlamca eşdeğer) arasında puan verir. Bir sistemin başarısı, ürettiği skorların insan puanlarıyla Pearson korelasyonu ile ölçülür. Korelasyon (**correlation**), iki sayı dizisinin birlikte artıp azalma derecesidir: 1'e yakınsa sistemin yüksek dediği çiftlere insanlar da yüksek puan vermiştir.

<VecSemanticStsScaleDiagram />

Aynı makale, 2012-2017 arasındaki İngilizce STS verilerinden seçilmiş ortak bir değerlendirme kümesi olarak **STS Benchmark**'ı tanıttı. Kümede 8.628 cümle çifti var: 5.749 eğitim, 1.500 geliştirme ve 1.379 test çifti. 2017 görevinde Türkçe de vardı: İngilizce-Türkçe cümle çiftlerinden oluşan 250 çiftlik bir diller arası değerlendirme alt görevi.

Türkçe için en bilinen kaynak STSb-TR'dir. Beken Fikri, Oflazer ve Yanıkoğlu'nun 2021'de GEM çalıştayında yayımladığı çalışmada STS Benchmark, Google Cloud Translation API ile Türkçeye makine çevirisiyle aktarıldı. Hugging Face'teki veri kümesi kartına göre çeviriler insan eliyle düzeltilmedi. Bu yüzden STSb-TR'deki sonuçları okurken, bazı çiftlerin çeviri hatası içerebileceğini hesaba katın.

STS görevleri, gömme modellerini karşılaştıran büyük değerlendirme paketlerinin de bir parçasıdır; STS Benchmark örneğin MTEB paketinde bir görev olarak yer alır. Değerlendirme paketleri [Gömme değerlendirmesi](./embedding-evaluation) konusunda anlatılıyor.

::: warning Kıyaslama puanı sizin görevinizdeki başarı değildir
Bir modelin STS Benchmark'ta yüksek korelasyon alması, onun sizin müşteri destek kayıtlarınızda ya da hukuk metinlerinizde de iyi çalışacağını göstermez. Kıyaslama cümleleri çoğunlukla kısa, genel ve İngilizcedir. Model seçmeden önce, kendi alanınızdan birkaç yüz etiketli çiftle küçük bir değerlendirme kümesi kurun.
:::

## Skorlar modele özeldir

Kosinüs benzerliği teoride −1 ile 1 arasındadır, ama her gömme modeli bu aralığın farklı bir bölümünü kullanır. Bir modelde ilgisiz iki cümle 0,1 alırken, başka bir modelde 0,75 alabilir. Örneğin `multilingual-e5-base` modelinin Hugging Face kartı, kosinüs skorlarının 0,7 ile 1,0 arasında toplanmasının bilinen ve beklenen bir davranış olduğunu, bunun eğitimde kullanılan düşük sıcaklık değerinden (0,01) kaynaklandığını yazar. Bu modelde 0,8 sıradan bir skordur; başka bir modelde çok yüksek bir benzerlik olabilir.

Bunun pratik sonucu şudur: **bir eşik değeri bir modelden ötekine taşınamaz.** "0,8'in üstü eşleşmedir" kuralı, bir modelde neredeyse hiçbir şeyi, başka bir modelde neredeyse her şeyi eşleşme sayabilir. Aynı modelin yeni bir sürümüne geçtiğinizde bile ölçek değişebilir. Gömme uzayının bu geometrisi [Gömme uzayları](./embedding-spaces) konusunda anlatılıyor.

::: warning Eşiği başka bir projeden kopyalamak
İnternette ya da başka bir ekibin kodunda gördüğünüz "benzerlik eşiği 0,75" gibi bir sayı, başka bir model, başka bir dil ve başka bir veri için seçilmiştir. Eşiği her zaman kendi modelinizle, kendi verinizde ölçerek seçin ve model değiştiğinde yeniden ölçün.
:::

## Eşik seçmek ve kalibrasyon

Anlamsal benzerlik çoğu zaman bir karara dönüşür: bu iki destek talebi aynı sorun mu, bu soru SSS'deki bir soruyla eşleşiyor mu, bu ürün açıklaması bir kopya mı? Bunun için bir eşik (**threshold**) seçersiniz: skor eşiğin üstündeyse "eşleşiyor", altındaysa "eşleşmiyor". Eşiği verinize göre ayarlama işine kalibrasyon (**calibration**) denir.

Eşiği seçmek için önce küçük bir etiketli küme gerekir: insanların "aynı" ya da "farklı" diye işaretlediği cümle çiftleri. Sonra her olası eşikte iki şeyi ölçersiniz:

- **Kesinlik** (**precision**): "eşleşiyor" dediğiniz çiftlerin yüzde kaçı gerçekten eşleşiyor? Düşük kesinlik, yanlış alarm demektir.
- **Duyarlılık** (**recall**): gerçekten eşleşen çiftlerin yüzde kaçını yakaladınız? Düşük duyarlılık, kaçırılan eşleşme demektir.

Eşiği yükseltmek kesinliği artırır ama duyarlılığı düşürür; eşiği düşürmek tersini yapar. F1 skoru, ikisini tek bir sayıda birleştirir: ikisinden biri düşükse F1 de düşük çıkar. Aşağıdaki kodda on cümle çifti var; her çifte iki farklı modelden gelmiş gibi düşünülen iki skor verildi. Skorlar elle yazıldı ve gerçek bir modelden gelmiyor; Model B'nin skorları, E5 modellerinde anlatılan dar aralığı taklit ediyor.

```python
ornekler = [
    ("Kargom hala gelmedi", "Siparişim ulaşmadı", True, 0.82, 0.93),
    ("Şifremi unuttum", "Parolamı sıfırlamak istiyorum", True, 0.77, 0.91),
    ("İade nasıl yapılır?", "Ürünü geri göndermek istiyorum", True, 0.71, 0.90),
    ("Kartımdan iki kez çekildi", "Ödeme iki defa alınmış", True, 0.85, 0.94),
    ("Fatura adresimi değiştirmek istiyorum", "Faturam yanlış adrese gitti", False, 0.74, 0.89),
    ("Kargom gelmedi", "Kargom geldi", False, 0.80, 0.92),
    ("Uygulama açılmıyor", "Mağaza kaçta açılıyor?", False, 0.55, 0.85),
    ("Kampanya ne zaman bitiyor?", "Kargo ücreti ne kadar?", False, 0.32, 0.78),
    ("Hesabımı silmek istiyorum", "Üyeliğimi iptal etmek istiyorum", True, 0.69, 0.90),
    ("Ürün kırık geldi", "Paket hasarlı ulaştı", True, 0.66, 0.88),
]


def degerlendir(skorlar, etiketler, esik):
    tahmin = [s >= esik for s in skorlar]
    dp = sum(t and e for t, e in zip(tahmin, etiketler))
    yp = sum(t and not e for t, e in zip(tahmin, etiketler))
    yn = sum(e and not t for t, e in zip(tahmin, etiketler))
    kesinlik = dp / (dp + yp) if dp + yp else 0.0
    duyarlilik = dp / (dp + yn) if dp + yn else 0.0
    f1 = 2 * kesinlik * duyarlilik / (kesinlik + duyarlilik) if kesinlik + duyarlilik else 0.0
    return kesinlik, duyarlilik, f1


etiketler = [o[2] for o in ornekler]
for model, sutun in (("A", 3), ("B", 4)):
    skorlar = [o[sutun] for o in ornekler]
    adaylar = sorted(set(skorlar))
    en_iyi = max(adaylar, key=lambda e: degerlendir(skorlar, etiketler, e)[2])
    k, d, f = degerlendir(skorlar, etiketler, en_iyi)
    print(f"model {model}: en iyi eşik {en_iyi:.2f}  kesinlik {k:.2f}  duyarlılık {d:.2f}  F1 {f:.2f}")
    k, d, f = degerlendir(skorlar, etiketler, 0.66)
    print(f"model {model}: eşik 0.66        kesinlik {k:.2f}  duyarlılık {d:.2f}  F1 {f:.2f}")
```

```text
model A: en iyi eşik 0.66  kesinlik 0.75  duyarlılık 1.00  F1 0.86
model A: eşik 0.66        kesinlik 0.75  duyarlılık 1.00  F1 0.86
model B: en iyi eşik 0.88  kesinlik 0.75  duyarlılık 1.00  F1 0.86
model B: eşik 0.66        kesinlik 0.60  duyarlılık 1.00  F1 0.75
```

`degerlendir` üç sayı sayıyor: doğru pozitif (`dp`, eşleşme dedik ve gerçekten eşleşiyor), yanlış pozitif (`yp`, eşleşme dedik ama değil) ve yanlış negatif (`yn`, eşleşme demedik ama aslında eşleşiyor). Kesinlik `dp / (dp + yp)`, duyarlılık `dp / (dp + yn)`. Her sayının sıfıra bölünmeye karşı bir koruması var. Ana döngü, her model için kümede geçen her skoru bir eşik adayı olarak deniyor ve F1'i en yüksek olanı seçiyor.

Sonuçlar iki ders veriyor. Birincisi, iki modelin en iyi eşikleri çok farklı: A için 0,66, B için 0,88. Ama en iyi eşiklerinde ikisi de aynı başarıyı gösteriyor; yani B kötü bir model değil, yalnızca ölçeği farklı. İkincisi, A için seçilen 0,66 eşiğini B'ye taşırsanız B bütün çiftleri eşleşme sayıyor ve kesinlik 0,60'a düşüyor.

<VecSemanticThresholdDiagram />

İki modelin de düştüğü iki yanlış pozitif dikkat çekici: "Kargom gelmedi / Kargom geldi" (olumsuzluk) ve "Fatura adresimi değiştirmek istiyorum / Faturam yanlış adrese gitti" (aynı konu, farklı istek). Bu tür çiftler eşikle çözülemez; skorları zaten gerçek eşleşmelerle aynı aralıktadır.

On çift, bir eşiği güvenle seçmek için çok azdır; burada yalnızca yöntemi göstermek için kullanıldı. Gerçek bir uygulamada birkaç yüz çiftle başlayın ve eşiği, kesinlik ile duyarlılıktan hangisinin sizin için daha önemli olduğuna göre seçin. Yinelenen kayıtları otomatik silecekseniz kesinlik önemlidir: yanlışlıkla silinen bir kayıt pahalıdır. Bir insanın inceleyeceği aday listesi çıkaracaksanız duyarlılık önemlidir: kaçırılan bir aday hiç görülmez.

::: tip Akılda tutun
Eşiği etiketli çiftlerde kesinlik ve duyarlılığı ölçerek seçin. Eşik modele, dile ve veriye özeldir; bunlardan biri değişince yeniden ölçün.
:::

## Olumsuzluk ve zıt anlam tuzakları

Cer ve arkadaşlarının 2017 makalesi, yarışmadaki sistemlerin zorlandığı durumları da sıralar. Bunlardan ikisi gömme vektörleri için de geçerlidir:

- **Olumsuzluk** (**negation**): Makaleye göre sistemler, biri "...gözlükle ve boneyle" (with goggles and a swimming cap), diğeri "...gözlüksüz ve bonesiz" (without goggles or a swimming cap) diye biten iki cümleyi neredeyse eşdeğer puanladı.
- **Bileşimsel anlam** (**compositional meaning**): "Bir adam, köpekle birlikte bir kano taşıyor" ile "Bir köpek, kanodaki bir adamı taşıyor" aynı içerik sözcüklerini paylaşır ama farklı şeyler anlatır.

Türkçede olumsuzluk çoğu zaman ayrı bir sözcük değil, fiile eklenen bir ektir: "geldi" / "gelmedi", "beğendim" / "beğenmedim". Cümlenin geri kalanı aynı kaldığında, iki cümle arasındaki fark tek bir ekten ibarettir. Sözcükleri ortalayan basit yöntemler bu farkı neredeyse tamamen kaybeder; Transformer tabanlı modeller daha iyidir ama kusursuz değildir.

Zıt anlamlı sözcükler (**antonyms**) de benzer bir sorun yaratır. Gömme modelleri bir sözcüğün anlamını büyük ölçüde geçtiği bağlamlardan öğrenir: "Hava bugün çok ___" boşluğuna hem "sıcak" hem "soğuk" gelir. Bu yüzden zıt anlamlı sözcüklerin vektörleri çoğu zaman birbirine yakındır. Bu fikrin, yani dağılımsal hipotezin (**distributional hypothesis**) ayrıntıları [Anlamsal temsiller](./semantic-representations) konusunda.

<VecSemanticNegationDiagram />

Bu tuzaklara karşı neler yapabilirsiniz?

- **Kendi değerlendirme kümenize olumsuzluk çiftleri ekleyin.** "Ürünü beğendim / Ürünü beğenmedim" gibi çiftler, modelinizin bu farkı ne kadar ayırt ettiğini doğrudan gösterir. Ölçmediğiniz bir zayıflığı fark edemezsiniz.
- **İlk aşamada gömme vektörleri, ikinci aşamada daha dikkatli bir model kullanın.** Çapraz kodlayıcılar (**cross-encoders**) iki metni birlikte okuduğu için olumsuzluk gibi ince farkları genellikle daha iyi yakalar; ama her çift için ayrı çalıştıkları için yavaştırlar. Bu yüzden önce gömme vektörleriyle birkaç aday bulunur, sonra bu adaylar yeniden sıralanır. Ayrıntılar [Çapraz kodlayıcılar](./cross-encoders) ve [Yeniden sıralama](./reranking) konularında.
- **Duygu ya da yön önemliyse ayrı bir sınıflandırıcı kullanın.** Bir müşteri yorumunun olumlu mu olumsuz mu olduğunu benzerlik skorundan çıkarmaya çalışmayın; bu, benzerliğin değil sınıflandırmanın işidir.

::: warning Yüksek benzerliği "aynı anlam" sanmak
0,95'lik bir benzerlik, iki metnin aynı konuda olduğunu güçlü biçimde gösterir; aynı şeyi söylediklerini göstermez. "İlacı günde iki kez alın" ile "İlacı günde iki kez almayın" gibi bir çiftte bu fark hayati olabilir. Sonucun yönünün önemli olduğu işlerde benzerlik skorunu tek başına karar verici yapmayın.
:::

## Benzerlik ile ilişkililik

Son bir ayrım: iki metin anlamca **benzer** olmadan **ilişkili** olabilir. "Kahve" ile "fincan" birbiriyle çok ilişkilidir ama aynı şey değildir. "Kargom gelmedi" ile "Kargo takip numaram nedir?" aynı konudadır ama farklı sorulardır. STS ölçeğindeki 1 puanı ("eşdeğer değil, aynı konu") tam olarak bu durumu anlatır.

Gömme modelleri genellikle ikisini karıştırır, çünkü ilişkili sözcükler de aynı bağlamlarda geçer. Hangisine ihtiyacınız olduğu uygulamaya bağlıdır. Bir arama sisteminde ilişkili sonuçlar da işe yarar: "kargom gelmedi" diyen bir kullanıcıya kargo takip sayfası göstermek mantıklıdır. Yinelenen soru tespitinde ise yalnızca gerçekten aynı anlamdaki çiftleri istersiniz. Arama tarafı [Anlamsal arama](./semantic-search) sayfasında anlatılıyor.

::: tip Akılda tutun
Yüksek skor "aynı konu" der, "aynı anlam" demeyebilir. Uygulamanızın benzerliğe mi ilişkililiğe mi ihtiyaç duyduğunu baştan belirleyin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Anlamsal benzerlik | semantic similarity | İki metnin anlamca yakınlığı. |
| Sözcüksel benzerlik | lexical similarity | İki metnin ortak sözcüklere dayalı yakınlığı. |
| Anlamsal metin benzerliği | semantic textual similarity (STS) | Cümle çiftlerine 0-5 arası anlam benzerliği puanı verme görevi. |
| Korelasyon | correlation | İki sayı dizisinin birlikte artıp azalma derecesi. |
| Eşik | threshold | Skoru "eşleşiyor / eşleşmiyor" kararına çeviren sınır. |
| Kalibrasyon | calibration | Eşiği ya da skorları kendi verinize göre ayarlamak. |
| Kesinlik | precision | "Eşleşiyor" denen çiftlerin gerçekten eşleşen oranı. |
| Duyarlılık | recall | Gerçek eşleşmelerin yakalanan oranı. |
| Olumsuzluk | negation | Bir ifadeyi değillemek; Türkçede çoğu zaman bir ek. |
| Zıt anlamlı sözcük | antonym | Anlamca karşıt sözcük. |
| Bileşimsel anlam | compositional meaning | Sözcüklerin dizilişinden doğan anlam. |
| Havuzlama | pooling | Sözcük ya da token vektörlerini tek bir vektörde birleştirmek. |
| Çapraz kodlayıcı | cross-encoder | İki metni birlikte okuyup tek bir skor üreten model. |

## Özet

::: tip Özet
- Anlamsal benzerlik sözcüklere değil anlama bakar; gömme vektörleriyle ve çoğunlukla kosinüs benzerliğiyle ölçülür.
- STS görevlerinde insanlar cümle çiftlerine 0 (anlam örtüşmesi yok) ile 5 (eşdeğer) arasında puan verir; sistemler Pearson korelasyonuyla değerlendirilir.
- STS Benchmark (2017) 8.628 İngilizce çift içerir; STSb-TR (2021) onun makine çevirisiyle hazırlanmış Türkçe sürümüdür.
- Skor ölçeği modele özeldir; bir modelde seçilen eşik başka bir modele taşınamaz.
- Eşiği etiketli çiftlerde kesinlik ve duyarlılığı ölçerek seçin.
- Gömme vektörleri olumsuzluk ve zıt anlamda yanılabilir; Türkçede olumsuzluğun tek bir ek olması bunu daha da sinsi yapar.
- Yüksek skor "aynı konu" demektir, her zaman "aynı anlam" değil.
:::

## Kaynaklar

- [Cer ve arkadaşları (2017): SemEval-2017 Task 1: Semantic Textual Similarity (arXiv)](https://arxiv.org/abs/1708.00055)
- [Cer ve arkadaşları (2017), tam metin (ACL Anthology, PDF)](https://aclanthology.org/S17-2001.pdf)
- [Hugging Face: figenfikri/stsb_tr veri kümesi kartı (STSb-TR)](https://huggingface.co/datasets/figenfikri/stsb_tr)
- [Hugging Face: mteb/stsbenchmark-sts veri kümesi](https://huggingface.co/datasets/mteb/stsbenchmark-sts)
- [Hugging Face: intfloat/multilingual-e5-base model kartı](https://huggingface.co/intfloat/multilingual-e5-base)
