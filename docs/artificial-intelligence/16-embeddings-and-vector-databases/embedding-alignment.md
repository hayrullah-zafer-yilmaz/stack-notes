---
title: Gömme hizalama (Embedding Alignment)
description: Ayrı eğitilmiş gömme uzaylarının koordinatlarının neden keyfi olduğu, döndürmenin uzaklıkları ve açıları koruması, iki uzayı küçük bir sözlükle eşleştiren doğrusal ve dik dönüşümler, Procrustes probleminin iki boyutta standart kütüphaneyle çözümü, Mikolov ve arkadaşlarının (2013) diller arası eşlemesi, MUSE ve CSLS (Conneau ve arkadaşları, 2017), merkezlik sorunu, çok dilli modeller ve model sürümleri arasında hizalama.
---

# Gömme hizalama (Embedding Alignment)

Türkçe metinlerle eğitilmiş bir gömme modeli "kedi" sözcüğünü bir noktaya, İngilizce metinlerle ayrı eğitilmiş başka bir model "cat" sözcüğünü başka bir noktaya koyar. İki uzayın ikisinde de hayvanlar birbirine, meyveler birbirine yakındır; ama koordinatlar birbirini tutmaz. Gömme hizalama (**embedding alignment**), bu iki uzayı birbirine çeviren dönüşümü bulma işidir. Bu sayfada iki uzayın neden farklı koordinatlar kullandığını, küçük bir sözlükle aralarındaki dönüşümün nasıl bulunduğunu ve bugün bu işin büyük ölçüde neden çok dilli modellere bırakıldığını göreceksiniz.

::: info Bu konuda
- Ayrı eğitilmiş uzayların koordinatları neden uyuşmaz?
- Döndürme neden "zararsızdır"?
- İki uzayı bir sözlükle eşleştirmek: doğrusal ve dik dönüşüm
- Python'da iki boyutlu bir Procrustes örneği
- Diller arası hizalama: Mikolov (2013) ve MUSE (2017)
- Merkezlik sorunu ve CSLS
- Bugünün yolu: çok dilli modeller
- Model sürümleri arasında hizalama ve tuzaklar
:::

## Koordinatlar neden uyuşmaz?

Bir gömme modeli eğitilirken ona hiçbir zaman "kedi şu koordinatta olsun" denmez. Model yalnızca ilişkileri öğrenir: benzer bağlamlarda geçen sözcükler birbirine yakın, ilgisiz sözcükler uzak olsun. Sözcük gömmelerinin nasıl öğrenildiği [Sözcük gömmeleri](./word-embeddings) konusunda anlatılır.

Bu yalnızca ilişkilere bakan bir hedeftir ve bütün uzayı olduğu gibi döndürdüğünüzde hiçbir ilişki değişmez. Bir haritayı masanın üstünde çevirmeye benzer: kuzey artık yukarıda değildir, ama iki şehir arasındaki mesafe ve şehirlerin birbirine göre konumu aynıdır. Bu yüzden aynı veriyle, farklı rastgele başlangıçlarla iki kez eğitilmiş iki model bile birbirinin döndürülmüş (ve biraz bozulmuş) kopyası gibi uzaylar üretebilir. İki farklı dilde ayrı ayrı eğitilmiş modeller de öyle.

Aşağıdaki kod üç sözcüğün iki boyutlu, elle yazılmış vektörlerini 60,4 derece döndürüyor ve döndürmeden önce ve sonra iki şeyi karşılaştırıyor: sözcük çiftleri arasındaki kosinüs benzerliği ve bir vektörün uzunluğu. Gerçek sözcük vektörleri yüzlerce boyutludur; iki boyut yalnızca kağıt üzerinde izleyebilmek içindir.

```python
import math

turkce = {"kedi": (0.90, 0.20), "elma": (0.20, 0.90), "araba": (-0.60, 0.40)}


def dondur(v, aci):
    x, y = v
    return (x * math.cos(aci) - y * math.sin(aci), x * math.sin(aci) + y * math.cos(aci))


def kosinus(a, b):
    return (a[0] * b[0] + a[1] * b[1]) / (math.hypot(*a) * math.hypot(*b))


aci = math.radians(60.4)
for a, b in [("kedi", "elma"), ("kedi", "araba")]:
    once = kosinus(turkce[a], turkce[b])
    sonra = kosinus(dondur(turkce[a], aci), dondur(turkce[b], aci))
    print(a, b, round(once, 4), round(sonra, 4))
print(round(math.hypot(*turkce["kedi"]), 4), round(math.hypot(*dondur(turkce["kedi"], aci)), 4))
```

```text
kedi elma 0.4235 0.4235
kedi araba -0.6919 -0.6919
0.922 0.922
```

- `dondur` iki boyutlu bir vektörü başlangıç noktası çevresinde verilen açı kadar döndürür. Formül, trigonometrideki döndürme formülüdür: yeni x, eski x ile y'nin açının kosinüsü ve sinüsüyle karışımıdır.
- `math.radians` dereceyi radyana çevirir. Python'un trigonometri fonksiyonları açıyı radyan cinsinden ister; 180 derece π radyandır.
- Döndürmeden sonra iki kosinüs benzerliği de dördüncü basamağına kadar aynı kaldı. Vektörün uzunluğu da değişmedi.

Döndürme, uzaklıkları ve açıları koruyan bir dönüşümdür. Bu tür dönüşümlere dik dönüşüm (**orthogonal transformation**) denir; aynalama (yansıma) da bu gruptadır. Kosinüs benzerliğinin formülü [Kosinüs benzerliği](./cosine-similarity) konusundadır.

::: tip Akılda tutun
Bir gömme uzayının koordinatları keyfidir; anlamı noktaların birbirine göre konumu taşır. İki uzay aynı ilişkileri öğrendiyse, aralarındaki fark büyük ölçüde bir döndürme olabilir.
:::

## İki uzayı bir sözlükle eşleştirmek

İki uzay arasındaki dönüşümü bulmak için birkaç "çapa" yeter: karşılığını bildiğiniz sözcük çiftleri. "kedi → cat", "elma → apple" gibi küçük bir tohum sözlük (**seed dictionary**) düşünün. Aradığınız şey, Türkçe vektörlere uygulandığında onları karşılık gelen İngilizce vektörlere olabildiğince yaklaştıran bir W dönüşümüdür:

```text
her (tr, en) çifti için:   W × vektör(tr) ≈ vektör(en)
amaç: bütün çiftlerde farkların karelerinin toplamını en aza indirmek
```

Bu fikri büyük ölçekte gösteren çalışma, Tomas Mikolov, Quoc V. Le ve Ilya Sutskever'in 2013'te yayımladığı "Exploiting Similarities among Languages for Machine Translation" makalesidir. Yazarlar her dil için ayrı eğitilmiş sözcük vektörleri arasında, küçük bir iki dilli sözlükten doğrusal bir eşleme öğrendi. Bu basit yöntemle İngilizce-İspanyolca sözcük çevirisinde neredeyse %90 precision@5'e ulaştılar: doğru çeviri, modelin önerdiği ilk beş sözcük arasında neredeyse her on sözcükten dokuzunda vardı.

Sonraki çalışmalar W'ya bir kısıt eklemenin işe yaradığını gösterdi: W bir dik dönüşüm olsun, yani yalnızca döndürsün (ya da aynalasın), uzayı germesin ya da bükmesin. Conneau ve arkadaşlarının 2017 makalesi, Xing ve arkadaşlarının (2015) bu dik kısıtla sonuçları iyileştirdiğini aktarır. Kısıtın mantığı yukarıdaki deneyden gelir: dik dönüşüm Türkçe uzayın kendi içindeki bütün uzaklıkları korur, böylece eşleme sırasında Türkçe sözcükler arasındaki ilişkiler bozulmaz.

Dik W'yu bulma problemine dik Procrustes problemi (**orthogonal Procrustes problem**) denir. Adını Yunan mitolojisindeki, konuklarını yatağına "uyduran" Prokrustes'ten alır. Wikipedia'daki maddeye göre problemi Peter Schönemann 1964'teki tezinde çözdü ve çözüm 1966'da Psychometrika dergisinde yayımlandı. Çözüm tek adımlık bir formüldür: kaynak vektörleri X, hedef vektörleri Y adlı tablolara (matrislere) yazılır, `Y × Xᵀ` matrisinin tekil değer ayrışımı (**singular value decomposition**, SVD) `U × Σ × Vᵀ` hesaplanır ve `W = U × Vᵀ` olur. SVD bir matrisi döndürme ve germe parçalarına ayıran bir yöntemdir; standart kütüphanede yoktur ve ayrıntısı bu sayfanın konusu değildir. İki boyutta ise iş çok daha basittir.

### İki boyutta Procrustes

İki boyutta bir döndürme tek bir sayıyla, açıyla belirlenir. Tohum sözlükteki çiftlerden en iyi açı doğrudan hesaplanabilir:

```text
pay   = Σ (x × y' − y × x')
payda = Σ (x × x' + y × y')
açı   = atan2(pay, payda)
```

Burada (x, y) bir Türkçe vektör, (x', y') onun İngilizce karşılığıdır; Σ bütün çiftler üzerinden toplam demektir. `payda` her çiftteki iki vektörün nokta çarpımıdır ve aradaki açının kosinüsüyle orantılıdır; `pay` ise aynı açının sinüsüyle orantılıdır. `atan2(pay, payda)` sinüs ve kosinüsten açıyı geri bulan fonksiyondur. Bu formül yalnızca döndürmeyi arar; aynalamayı hesaba katmaz. Genel d boyutlu durum için yukarıdaki SVD çözümü gerekir.

Aşağıdaki kod küçük bir oyuncak dünya kuruyor. Dokuz Türkçe sözcüğün iki boyutlu vektörleri elle yazıldı: hayvanlar, meyveler ve taşıtlar üç ayrı bölgede. İngilizce vektörler ise Türkçe vektörlerin 60 derece döndürülüp biraz gürültü eklenmiş halleri olarak üretiliyor; gerçek hayatta bu dönüşümü bilmeyiz, ama burada bilmek, yöntemin onu geri bulup bulmadığını denetlememizi sağlıyor.

```python
import math
import random

turkce = {
    "kedi": (0.90, 0.20), "köpek": (0.85, 0.35), "at": (0.70, 0.30),
    "elma": (0.20, 0.90), "armut": (0.30, 0.85), "muz": (0.10, 0.75),
    "araba": (-0.60, 0.40), "otobüs": (-0.75, 0.30), "tren": (-0.70, 0.55),
}
karsilik = {
    "kedi": "cat", "köpek": "dog", "at": "horse", "elma": "apple", "armut": "pear",
    "muz": "banana", "araba": "car", "otobüs": "bus", "tren": "train",
}

rastgele = random.Random(1)
gizli_aci = math.radians(60)


def dondur(v, aci):
    x, y = v
    return (x * math.cos(aci) - y * math.sin(aci), x * math.sin(aci) + y * math.cos(aci))


ingilizce = {}
for tr, en in karsilik.items():
    x, y = dondur(turkce[tr], gizli_aci)
    ingilizce[en] = (x + rastgele.gauss(0, 0.03), y + rastgele.gauss(0, 0.03))


def en_yakin(v, sozluk):
    return min(sozluk, key=lambda s: math.dist(v, sozluk[s]))


def dogruluk(sozcukler, aci):
    dogru = sum(en_yakin(dondur(turkce[s], aci), ingilizce) == karsilik[s] for s in sozcukler)
    return f"{dogru}/{len(sozcukler)}"


tohum = ["kedi", "elma", "araba", "armut"]
test = ["köpek", "at", "muz", "otobüs", "tren"]

print("hizalamadan:", dogruluk(test, 0.0))
for s in test:
    print(f"  {s} -> {en_yakin(turkce[s], ingilizce)}")

pay = sum(x * yy - y * xx for (x, y), (xx, yy) in ((turkce[s], ingilizce[karsilik[s]]) for s in tohum))
payda = sum(x * xx + y * yy for (x, y), (xx, yy) in ((turkce[s], ingilizce[karsilik[s]]) for s in tohum))
ogrenilen_aci = math.atan2(pay, payda)
print("öğrenilen açı:", round(math.degrees(ogrenilen_aci), 1), "derece")

print("hizaladıktan sonra:", dogruluk(test, ogrenilen_aci))
for s in test:
    print(f"  {s} -> {en_yakin(dondur(turkce[s], ogrenilen_aci), ingilizce)}")
```

```text
hizalamadan: 0/5
  köpek -> cat
  at -> cat
  muz -> horse
  otobüs -> banana
  tren -> apple
öğrenilen açı: 60.4 derece
hizaladıktan sonra: 5/5
  köpek -> dog
  at -> horse
  muz -> banana
  otobüs -> bus
  tren -> train
```

Kodu adım adım okuyalım:

- `ingilizce` sözlüğü, her Türkçe vektörün 60 derece döndürülmüş haline küçük bir rastgele gürültü (`gauss(0, 0.03)`) eklenerek kuruluyor. Gürültü, iki dilin uzaylarının hiçbir zaman birbirinin tam döndürülmüş kopyası olmamasını taklit ediyor.
- `en_yakin` bir vektöre en yakın İngilizce sözcüğü bulur. `math.dist` iki nokta arasındaki Öklid uzaklığını verir. "Çeviri" burada bir en yakın komşu aramasıdır; ayrıntılar [Benzerlik ve en yakın komşu araması](./nearest-neighbor-search) konusundadır.
- `dogruluk` test sözcüklerinden kaçının doğru İngilizce karşılığa en yakın düştüğünü sayar. Bu ölçüye precision@1 denir: önerilen ilk sözcük doğru mu?
- Sözlük ikiye ayrıldı. `tohum` (4 çift) dönüşümü öğrenmek için, `test` (5 çift) yalnızca ölçmek için kullanılıyor. Dönüşüm test sözcüklerini hiç görmüyor.

Çıktıyı okuyalım. Hizalamadan önce Türkçe vektörü olduğu gibi İngilizce uzayda ararsak sonuç 0/5: "muz" için "horse", "tren" için "apple" geliyor. Koordinatlar uyuşmadığı için her şey yanlış bölgeye düşüyor. Dört tohum çiftinden öğrenilen açı 60,4 derece çıktı; gerçek açı 60 dereceydi, farkı gürültü yarattı. Bu açıyla döndürülen test sözcüklerinin hepsi doğru karşılığa en yakın düştü: 5/5.

<VecAlignRotationDiagram />

Bu örnek gerçeği iki yönden basitleştiriyor. Birincisi, gerçek iki dilin uzayları arasındaki ilişki yalnızca kabaca bir döndürmedir; diller kavramları farklı böler ve bir dildeki sözcüğün tam karşılığı olmayabilir. İkincisi, gerçek sözlüklerde binlerce çift ve yüzlerce boyut vardır. Yöntem yine aynıdır: tohum sözlükten dik bir dönüşüm öğren, onu uygula, en yakın komşuyu ara.

<VecAlignProcrustesStepsDiagram />

::: tip Akılda tutun
Hizalamanın tarifi: tohum sözlükten dik bir dönüşüm öğrenin (Procrustes), kaynak vektörlere uygulayın ve hedef uzayda en yakın komşuyu arayın. Başarıyı her zaman dönüşümün görmediği çiftlerle ölçün.
:::

## Sözlüksüz hizalama: MUSE

Tohum sözlük bile her dil çifti için bulunmayabilir. Alexis Conneau, Guillaume Lample, Marc'Aurelio Ranzato, Ludovic Denoyer ve Hervé Jégou'nun 2017'de yayımladığı "Word Translation Without Parallel Data" makalesi (ICLR 2018), iki dilin sözcük uzaylarını hiçbir paralel veri olmadan hizalamayı gösterdi. Yazarlar, karakter bilgisi kullanmayan yöntemlerinin bazı dil çiftlerinde sözlükle eğitilmiş yöntemleri geçtiğini, İngilizce-Rusça ve İngilizce-Çince gibi uzak dil çiftlerinde de çalıştığını bildirdi.

Makalenin kodu MUSE adlı kütüphane olarak yayımlandı. Deponun açıklamasına göre MUSE iki yol sunar:

- **Sözlüklü (supervised):** Bir iki dilli sözlük ya da iki dilde aynı yazılan sözcükler çapa olarak kullanılır ve dönüşüm yinelemeli Procrustes ile öğrenilir.
- **Sözlüksüz (unsupervised):** Hiçbir çapa olmadan, çekişmeli eğitim (**adversarial training**) ile bir ilk dönüşüm bulunur, sonra yinelemeli Procrustes ile iyileştirilir.

Çekişmeli eğitimde bir "ayırt edici" model, bir vektörün eşlenmiş Türkçe uzaydan mı yoksa gerçek İngilizce uzaydan mı geldiğini tahmin etmeye çalışır; dönüşüm ise onu yanıltmaya çalışır. Ayırt edici iki uzayı ayıramaz hale geldiğinde, iki nokta bulutu üst üste oturmuştur.

MUSE ayrıca 30 dil için tek bir ortak uzaya hizalanmış fastText sözcük vektörleri ve değerlendirme için 110 büyük iki dilli sözlük yayımladı. Deponun sayfasına göre MUSE 31 Ekim 2023'te arşivlendi ve artık yalnızca okunabilir durumdadır; yöntemleri öğrenmek için hala iyi bir kaynaktır, ama yeni bir projede çok dilli bir model kullanmak çoğu zaman daha kolaydır.

### Merkezlik sorunu ve CSLS

Yüksek boyutlu uzaylarda bazı noktalar çok sayıda başka noktanın en yakın komşusu olur. Conneau ve arkadaşları bu noktalara merkez (**hub**) der ve bu olguya merkezlik (**hubness**) adını verir. Hizalanmış uzayda yalnızca en yakın komşuya bakarak çeviri yaparsanız, birkaç "merkez" İngilizce sözcük birçok farklı Türkçe sözcüğün çevirisi gibi görünür.

Makale bu sorun için CSLS (**cross-domain similarity local scaling**) adlı bir ölçüt önerir. Fikir kabaca şudur: bir hedef sözcüğün sorguya benzerliğinden, o hedef sözcüğün genel olarak herkese ne kadar yakın olduğunu düşmek. Herkese yakın bir merkez sözcük bu düzeltmeyle cezalandırılır. Makalenin sonuç bölümü CSLS'nin merkezlik sorununu azalttığını belirtir; MUSE de sözlüksüz yöntemin doğrulama ölçütünü CSLS ile kurulan bir sözlükle hesaplar.

::: warning Merkez sözcükler çeviriyi bozar
Hizalanmış iki uzayda yalnızca en yakın komşuya bakmak, bazı sözcüklerin onlarca farklı sözcüğün "çevirisi" olarak çıkmasına yol açabilir. Hizalama sonuçlarınızda aynı hedef sözcük çok sık görünüyorsa, CSLS gibi merkezliği düzelten bir ölçüt deneyin ya da her hedef sözcüğün kaç kez seçildiğini sayıp aşırı seçilenleri inceleyin.
:::

## Bugünün yolu: çok dilli modeller

Ayrı ayrı eğitilmiş iki uzayı sonradan hizalamak yerine, bugün çoğu zaman en baştan ortak bir uzay öğrenen çok dilli bir gömme modeli kullanılır. Böyle bir modelde "Kargom nerede?" ile "Where is my package?" cümleleri aynı uzayda, birbirine yakın noktalara düşer; ayrıca hizalama gerekmez. Çok dilli dil modelleri Bölüm 10'daki [Çok dilli modeller](../10-large-language-models/multilingual-models) sayfasında anlatılır.

Ortak uzayı öğretmenin bir yolu yine hizalama fikrine dayanır. Nils Reimers ve Iryna Gurevych'in 2020 tarihli "Making Monolingual Sentence Embeddings Multilingual using Knowledge Distillation" makalesi (EMNLP 2020) şöyle çalışır: İngilizce için iyi çalışan bir "öğretmen" model kaynak cümleleri gömer; yeni bir "öğrenci" model hem kaynak cümleye hem de çevirisine, öğretmenin kaynak cümle için ürettiği vektörü üretmeyi öğrenir. Böylece çeviriler, özgün cümlelerinin yanına yerleşir. Yazarlar yöntemi farklı dil ailelerinden 50'den fazla dilde gösterdi.

Görüntü ve metni aynı uzaya koyan çok modlu modeller de bir tür hizalama yapar: bir fotoğrafın vektörü, onu anlatan metnin vektörüne yakın olacak biçimde eğitilir. Bu modeller [Çok modlu gömmeler](./multimodal-embeddings) konusunda anlatılır.

Türkçe için çok dilli bir model seçerken bir noktaya dikkat edin: Türkçe eklemeli bir dildir ve "kargo", "kargom", "kargomu", "kargomun" ayrı biçimlerdir. Sözcük düzeyinde hizalama bu biçimlerin her birini ayrı bir sözcük olarak görür; alt sözcük (**subword**) parçaları kullanan modeller ise ortak kökten yararlanabilir. Bir modelin Türkçe başarısını kendi verinizle ölçmenin yolu [Gömme değerlendirme](./embedding-evaluation) konusunda anlatılır.

::: tip Akılda tutun
Yeni bir projede diller arası arama gerekiyorsa, önce baştan ortak uzay öğrenen çok dilli bir gömme modeli deneyin. Sonradan hizalama, elinizde ayrı eğitilmiş ve değiştiremeyeceğiniz uzaylar olduğunda gerekir.
:::

## Model sürümleri arasında hizalama

Hizalama fikri bir başka soruya da uygulanabilir: gömme modelinizi yeni bir sürüme geçirdiğinizde, eski vektörleri yeni uzaya çevirip bütün koleksiyonu yeniden gömmekten kurtulabilir misiniz? Kağıt üzerinde evet: eski ve yeni modelle gömülmüş birkaç bin örnek metinden bir dönüşüm öğrenip eski vektörlere uygulayabilirsiniz.

Uygulamada bunu yalnızca dikkatli bir ölçümden sonra yapın. İki model farklı mimarilerle, farklı verilerle ve farklı boyutlarla eğitilmiş olabilir; aralarındaki ilişki bir döndürmeden çok daha karmaşıktır ve dönüştürülmüş eski vektörler yeni modelin gerçek vektörleriyle aynı kalitede olmaz. Güvenli yol, koleksiyonu yeni modelle yeniden gömmektir. Bu sürecin nasıl planlandığı [Gömme kayması](./embedding-drift) konusunda anlatılır.

::: warning Dönüştürülmüş vektörleri gerçek vektör sanmak
Eski bir modelin vektörlerini öğrenilmiş bir dönüşümle yeni modelin uzayına taşırsanız, sonuç "yeni modelle gömülmüş" bir koleksiyon değil, ona yaklaşan bir tahmindir. Bu vektörlerle yapılan aramanın duyarlılığını, gerçekten yeni modelle gömülmüş bir örnek kümeye karşı ölçün ve kayıp kabul edilemezse yeniden gömün.
:::

## Tuzaklar

::: warning Tohum sözlüğü test etmek
Dönüşümü öğrendiğiniz sözcük çiftleriyle başarıyı ölçerseniz, sonuç gerçekte olduğundan çok iyi görünür; dönüşüm o çiftleri zaten ezberlemiştir. Sözlüğü örnekteki gibi ikiye ayırın: bir kısmıyla öğrenin, öbür kısmıyla ölçün.
:::

::: warning Yalnızca sık sözcüklerle ölçmek
Sık geçen sözcüklerin vektörleri daha iyi öğrenilir ve hizalanması daha kolaydır. Test kümesi yalnızca "ev", "su", "kedi" gibi sözcüklerden oluşuyorsa, nadir sözcüklerde ve alan terimlerinde başarı çok daha düşük olabilir. Test kümesine uygulamanızda gerçekten geçen sözcükleri koyun.
:::

::: warning Hizalamanın varsayımını unutmak
Dik hizalama, iki uzayın "yaklaşık olarak birbirinin döndürülmüş hali" olduğunu varsayar. Diller, alanlar ya da modeller birbirinden çok farklıysa bu varsayım zayıflar ve hiçbir döndürme iyi bir eşleme vermez. Hizalama sonucunu her zaman ölçün; düşükse çok dilli ortak bir model daha iyi bir yoldur.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Gömme hizalama | Embedding alignment | İki gömme uzayını birbirine çeviren dönüşümü bulmak. |
| Dik dönüşüm | Orthogonal transformation | Uzaklıkları ve açıları koruyan dönüşüm: döndürme ve aynalama. |
| Tohum sözlük | Seed dictionary | Dönüşümü öğrenmek için kullanılan, karşılığı bilinen sözcük çiftleri. |
| Dik Procrustes problemi | Orthogonal Procrustes problem | Bir nokta kümesini diğerine en iyi oturtan dik dönüşümü bulma problemi. |
| Tekil değer ayrışımı | Singular value decomposition (SVD) | Bir matrisi döndürme ve germe parçalarına ayıran yöntem. |
| precision@k | precision@k | Doğru cevabın önerilen ilk k sonuç arasında olma oranı. |
| Çekişmeli eğitim | Adversarial training | Bir modelin, onu yanıltmaya çalışan bir başka modele karşı eğitilmesi. |
| Merkezlik | Hubness | Bazı noktaların çok sayıda noktanın en yakın komşusu olması. |
| CSLS | Cross-domain similarity local scaling | Merkezliği düzelten, MUSE'de kullanılan benzerlik ölçütü. |
| Alt sözcük | Subword | Sözcüklerin daha küçük, tekrar eden parçaları. |

## Özet

::: tip Özet
- Ayrı eğitilmiş gömme uzaylarının koordinatları keyfidir; döndürme uzaklıkları ve açıları korur, bu yüzden iki uzay birbirinin kabaca döndürülmüş hali olabilir.
- Mikolov ve arkadaşları (2013), küçük bir sözlükten öğrenilen doğrusal bir eşlemeyle İngilizce-İspanyolca sözcük çevirisinde neredeyse %90 precision@5'e ulaştı. Dönüşümü dik olmaya zorlamak sonuçları iyileştirdi.
- Dik dönüşüm Procrustes problemiyle bulunur: `W = U × Vᵀ`, `U × Σ × Vᵀ = SVD(Y × Xᵀ)`. İki boyutta tek bir açı yeter; örnekte 4 çiftten 60,4 derece öğrenildi ve 5 test sözcüğünün hepsi doğru çevrildi.
- MUSE (Conneau ve arkadaşları, 2017) sözlüksüz hizalamayı çekişmeli eğitim ve Procrustes ile yaptı; merkezlik sorunu için CSLS'yi kullandı. Depo 2023'te arşivlendi.
- Bugün diller arası arama için çoğu zaman baştan ortak uzay öğrenen çok dilli modeller kullanılır; Reimers ve Gurevych (2020) bunu bilgi damıtmayla 50'den fazla dile taşıdı.
- Model sürümleri arasında hizalama mümkündür ama yaklaşıktır; güvenli yol koleksiyonu yeni modelle yeniden gömmektir.
:::

## Kaynaklar

- [Mikolov, Le ve Sutskever (2013): Exploiting Similarities among Languages for Machine Translation (arXiv)](https://arxiv.org/abs/1309.4168)
- [Conneau ve arkadaşları (2017): Word Translation Without Parallel Data (arXiv)](https://arxiv.org/abs/1710.04087)
- [MUSE: Multilingual Unsupervised and Supervised Embeddings (GitHub)](https://github.com/facebookresearch/MUSE)
- [Reimers ve Gurevych (2020): Making Monolingual Sentence Embeddings Multilingual using Knowledge Distillation (arXiv)](https://arxiv.org/abs/2004.09813)
- [Wikipedia: Orthogonal Procrustes problem](https://en.wikipedia.org/wiki/Orthogonal_Procrustes_problem)
