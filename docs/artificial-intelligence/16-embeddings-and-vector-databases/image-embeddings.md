---
title: Görüntü gömme vektörleri (Image Embeddings)
description: Bir görüntünün bilgisayar için ne olduğu, ham piksellerin neden iyi bir vektör olmadığı, renk histogramıyla elle yapılmış bir görüntü vektörü, CNN ve ViT ile öğrenilmiş görüntü gömme vektörleri, ters görüntü araması, ortalama özetle neredeyse kopya tespiti, eşik seçimi, tuzaklar ve gizlilik.
---

# Görüntü gömme vektörleri (Image Embeddings)

Bir fotoğrafı arama kutusuna sürükleyip "buna benzeyenleri bul" dediğinizde, arka planda fotoğraf bir sayı listesine çevrilir ve bu liste, önceden kaydedilmiş milyonlarca listeyle karşılaştırılır. Bu sayı listesine görüntü gömme vektörü denir. Bu sayfada bir görüntünün nasıl vektöre çevrildiğini, benzer görüntülerin nasıl bulunduğunu ve neredeyse aynı görüntülerin nasıl yakalandığını göreceksiniz.

::: info Bu konuda
- Bir görüntü bilgisayar için nedir? Neden ham pikseller yetmez?
- Elle yapılmış bir vektör: renk histogramı (Python)
- Öğrenilmiş görüntü gömme vektörleri: CNN ve ViT
- Ters görüntü araması
- Neredeyse kopya tespiti: ortalama özet (Python)
- Tuzaklar ve gizlilik
:::

## Bir görüntü bilgisayar için nedir?

Bir dijital görüntü, küçük karelerden oluşan bir ızgaradır. Her kareye piksel (**pixel**) denir. Renkli bir görüntüde her piksel üç sayıyla yazılır: kırmızı, yeşil ve mavi ışığın miktarı. Bu üç sayıya RGB değerleri denir ve her biri genellikle 0 ile 255 arasındadır. `(255, 0, 0)` saf kırmızı, `(0, 0, 0)` siyah, `(255, 255, 255)` beyazdır.

224 × 224 piksellik küçük bir fotoğrafta 224 × 224 = 50.176 piksel ve 50.176 × 3 = 150.528 sayı vardır. Bu sayıları sırayla yan yana dizerseniz, görüntüyü zaten bir vektöre çevirmiş olursunuz. Vektör, sırası belli bir sayı listesidir; listedeki sayı adedine de vektörün boyutu (**dimension**) denir. Vektörlerin genel anlatımı [Gömme vektörleri](./embeddings) ve [Vektör temsilleri](./vector-representations) konularındadır.

Peki bu 150.528 sayılık ham vektör, benzer görüntüleri bulmak için işe yarar mı? Pek yaramaz:

- **Bir piksel kaydırmak her şeyi değiştirir.** Aynı kediyi bir piksel sağa kaydırırsanız, her konumdaki sayı değişir. İki vektörü sayı sayı karşılaştıran bir ölçü, bu iki görüntüyü çok farklı bulur.
- **Işık değişince sayılar değişir.** Aynı sahnenin biraz daha parlak çekilmiş hali, bütün sayıları yukarı iter.
- **Anlam piksellerde yazılı değildir.** Bir siyah kedi ile bir beyaz kedi piksel düzeyinde birbirinin neredeyse tersidir, ama ikisi de kedidir. Kırmızı bir elma ile kırmızı bir araba ise renkçe çok benzer, ama anlamca uzaktır.

İyi bir görüntü gömme vektörü bu yüzden piksellerin kendisini değil, görüntüde **ne olduğunu** sayılarla anlatmalıdır: hangi nesneler, hangi şekiller, hangi doku, hangi sahne.

::: tip Akılda tutun
Ham pikseller bir vektördür ama iyi bir gömme vektörü değildir. Gömme vektörünün amacı, görüntüde ne olduğunu, küçük kaymalara ve ışık değişimlerine dayanıklı biçimde özetlemektir.
:::

## Elle yapılmış bir vektör: renk histogramı

Öğrenilmiş modellerden önce, görüntü aramada elle tasarlanmış özellikler kullanılırdı. Bunların en basiti renk histogramıdır (**color histogram**): görüntüdeki renkleri birkaç kutuya ayırır ve her kutuya kaç piksel düştüğünü sayarsınız. Histogram, piksellerin **nerede** olduğuna bakmaz, yalnızca **hangi renklerin ne kadar** bulunduğuna bakar. Bu yüzden görüntüyü kaydırmak ya da aynalamak histogramı değiştirmez.

<VecColorHistogramDiagram />

Aşağıdaki kodda görüntüler 4 × 4 piksellik küçük ızgaralardır. Her harf bir rengi temsil eder: `K` kırmızı, `T` turuncu, `M` mavi, `A` açık mavi, `S` siyah. Her kanal (kırmızı, yeşil, mavi) "düşük" (128'in altı) ya da "yüksek" diye ikiye ayrılır. Üç kanal ve her birinde iki seçenek, 2 × 2 × 2 = 8 renk kutusu eder. Böylece her görüntü 8 boyutlu bir vektöre dönüşür. Vektörleri karşılaştırmak için kosinüs benzerliği (**cosine similarity**) kullanılıyor: aynı yöne bakan iki vektör için 1, hiç ortak bileşeni olmayan iki vektör için 0 verir. Formülün ayrıntısı [Kosinüs benzerliği](./cosine-similarity) konusundadır.

```python
import math

renkler = {
    "K": (220, 40, 30),
    "T": (240, 150, 20),
    "M": (30, 80, 200),
    "A": (120, 180, 240),
    "Y": (40, 160, 60),
    "S": (20, 20, 20),
}


def goruntu(satirlar):
    return [[renkler[harf] for harf in satir] for satir in satirlar]


def renk_histogrami(resim):
    kutular = [0] * 8
    for satir in resim:
        for r, g, b in satir:
            indeks = (r >= 128) * 4 + (g >= 128) * 2 + (b >= 128)
            kutular[indeks] += 1
    toplam = sum(kutular)
    return [adet / toplam for adet in kutular]


def kosinus(a, b):
    nokta = sum(x * y for x, y in zip(a, b))
    return nokta / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


resimler = {
    "gun_batimi": goruntu(["TTTT", "TKKT", "MMMM", "SSSS"]),
    "gun_batimi_aynali": goruntu(["TTTT", "TKKT", "MMMM", "SSSS"][::-1]),
    "deniz": goruntu(["AAAA", "AAAA", "MMMM", "MMMM"]),
    "kirmizi_elma": goruntu(["SKKS", "KKKK", "KKKK", "SKKS"]),
    "kirmizi_araba": goruntu(["SSSS", "KKKK", "KKKK", "SSSS"]),
}

vektorler = {ad: renk_histogrami(resim) for ad, resim in resimler.items()}
print("gun_batimi vektoru:", [round(x, 3) for x in vektorler["gun_batimi"]])
print()
for ad in ["gun_batimi_aynali", "deniz", "kirmizi_elma"]:
    print(f"gun_batimi ~ {ad:18} {kosinus(vektorler['gun_batimi'], vektorler[ad]):.3f}")
print(f"kirmizi_elma ~ kirmizi_araba    {kosinus(vektorler['kirmizi_elma'], vektorler['kirmizi_araba']):.3f}")
```

```text
gun_batimi vektoru: [0.25, 0.25, 0.0, 0.0, 0.125, 0.0, 0.375, 0.0]

gun_batimi ~ gun_batimi_aynali  1.000
gun_batimi ~ deniz              0.333
gun_batimi ~ kirmizi_elma       0.373
kirmizi_elma ~ kirmizi_araba    0.894
```

`renk_histogrami` her pikselin üç kanalına bakar. `(r >= 128)` Python'da `True` ya da `False` verir; bunlar hesapta 1 ve 0 gibi davranır. Böylece kırmızısı yüksek, yeşili ve mavisi düşük bir piksel `1 × 4 + 0 × 2 + 0 = 4` numaralı kutuya düşer. Son satırda her sayı toplam piksel sayısına (16) bölünür, yani vektör "her renk kutusunun görüntüdeki payı" olur.

Gün batımı görüntüsünde 6 turuncu piksel (kutu 6, 6/16 = 0,375), 2 kırmızı (kutu 4), 4 mavi (kutu 1) ve 4 siyah (kutu 0) piksel var. Sonuçlar iki şey gösteriyor:

- **Aynalanmış görüntü tam 1,000 benzerlik aldı.** Satırların sırası tersine döndü ama renklerin sayısı değişmedi. Histogram, konuma bakmadığı için bu tür değişikliklere karşı dayanıklıdır.
- **Kırmızı elma ile kırmızı araba 0,894 benzerlik aldı.** Histogram bu iki görüntüyü neredeyse aynı buluyor, çünkü ikisi de büyük ölçüde kırmızı ve siyah. Bir kullanıcı elma ararken araba bulursa, sistem renkte haklı ama anlamda yanlıştır.

İkinci sonuç, elle yapılmış özelliklerin sınırını gösterir: renk, doku ya da kenar sayıları görüntünün **neye benzediğini** anlatır, **ne olduğunu** anlatmaz. Bu boşluğu öğrenilmiş modeller doldurur.

::: tip Akılda tutun
Renk histogramı gibi elle yapılmış vektörler hızlıdır ve kaydırmaya, aynalamaya dayanıklıdır, ama anlamı yakalamaz. Aynı renkteki iki farklı nesneyi birbirinden ayıramazlar.
:::

## Öğrenilmiş görüntü gömme vektörleri

Bugünkü görüntü arama sistemleri vektörleri elle tasarlamaz; bir sinir ağı, milyonlarca görüntüden hangi özelliklerin önemli olduğunu kendisi öğrenir. İki tür ağ öne çıkar.

**Evrişimli sinir ağları** (**convolutional neural network**, **CNN**). Bir CNN, görüntünün üzerinde küçük pencereler kaydırarak çalışır. İlk katmanlar kenarları ve renk geçişlerini, orta katmanlar dokuları ve basit şekilleri (göz, tekerlek, yaprak), son katmanlar ise nesne düzeyindeki kalıpları yakalar. Böyle bir ağ önce görüntü sınıflandırma için eğitilir: "bu fotoğraf kedi mi, araba mı, elma mı?" Eğitimden sonra son sınıflandırma katmanı atılır ve ondan hemen önceki katmanın çıktısı görüntünün gömme vektörü olarak kullanılır. Bu katman, sınıflandırmaya yarayacak her bilgiyi taşımak zorunda kaldığı için, görüntünün içeriğini iyi özetler. Bu tür ağların en bilinenlerinden biri, 2015'te He ve arkadaşlarının yayımladığı ResNet ailesidir; 152 katmanlı sürümleri içeren bir topluluk ImageNet testinde %3,57 hata oranıyla ILSVRC 2015 sınıflandırma yarışmasını kazandı.

**Görüntü dönüştürücüleri** (**Vision Transformer**, **ViT**). 2020'de Dosovitskiy ve arkadaşları, görüntüyü küçük karelere bölüp bu kareleri bir token dizisi gibi işlemenin de çok iyi sonuç verdiğini gösterdi. Bu yaklaşım [Çok modlu LLM'ler](../10-large-language-models/multimodal-llms) konusunda anlatıldı. Bir ViT'nin çıktısındaki vektörler de, bir CNN'inki gibi, görüntünün gömme vektörü olarak kullanılabilir.

Bu ağların nasıl eğitildiği, vektörün neyi yakalayacağını belirler:

- **Sınıflandırma ile eğitilen** bir ağın vektörleri, eğitimdeki sınıfları ayırt etmeye odaklanır.
- **Kendi kendine denetimli** (**self-supervised**) eğitim, etiket kullanmadan, aynı görüntünün farklı kırpılmış ya da renk değiştirilmiş hallerinin vektörlerini birbirine yaklaştırır. Oquab ve arkadaşlarının 2023'te yayımladığı DINOv2 çalışması bu yoldan, 1 milyar parametreli bir ViT eğitti, sonra bu büyük modelin bilgisini daha küçük modellere aktardı (bu işleme damıtma, **distillation**, denir). Yazarlar, ince ayar gerekmeden birçok görevde kullanılabilen "her amaca uygun görsel özellikler" elde ettiklerini bildirdi.
- **Metinle birlikte eğitilen** modeller (CLIP gibi), görüntüleri ve metinleri aynı uzaya yerleştirir. Bu sayede bir metinle görüntü arayabilirsiniz. Bu modeller [Çok modlu gömme vektörleri](./multimodal-embeddings) konusunda anlatılır.

Gerçek bir görüntü gömme modeli yüzlerce ya da birkaç bin boyutlu vektörler üretir ve bu boyutların hiçbiri "kedilik" ya da "kırmızılık" gibi tek bir adla okunamaz; anlam, birçok boyutun birlikte oluşturduğu yönlere dağılmıştır. Bu sayfadaki örnekler standart kütüphaneyle çalıştığı için 8 ya da 64 boyutlu, elle tasarlanmış vektörler kullanıyor. Boyut sayısının etkisi [Gömme boyutları](./embedding-dimensions) konusunda ele alınıyor.

::: tip Akılda tutun
Öğrenilmiş bir görüntü gömme vektörü, eğitim hedefinin önemsediği şeyi yakalar: sınıflandırma ile eğitilen ağ sınıfları, kendi kendine denetimli ağ görsel benzerliği, metinle eğitilen ağ ise metinle anlatılabilen anlamı.
:::

## Ters görüntü araması

Ters görüntü araması (**reverse image search**), sorgunun bir metin değil bir görüntü olduğu aramadır. Akışı her sistemde aynıdır:

<VecImageSearchPipelineDiagram />

1. **Hazırlık.** Koleksiyondaki her görüntü bir kez gömme modelinden geçirilir. Çıkan vektör, görüntünün kimliği ve üst verisiyle (**metadata**: dosya adı, tarih, ürün kodu) birlikte saklanır.
2. **Sorgu.** Kullanıcının yüklediği görüntü aynı modelden geçirilir ve bir sorgu vektörü elde edilir.
3. **En yakın komşular.** Sorgu vektörüne en yakın k vektör bulunur. Bu işe k en yakın komşu (**k-nearest neighbors**, **kNN**) araması denir; büyük koleksiyonlarda bütün vektörlere tek tek bakmak yerine yaklaşık yöntemler kullanılır. Ayrıntılar [Benzerlik ve en yakın komşu araması](./nearest-neighbor-search) ve [Yaklaşık en yakın komşu araması](./approximate-nearest-neighbor) konularındadır.
4. **Sonuç.** Bulunan vektörlerin görüntüleri, benzerlik puanına göre sıralanıp gösterilir.

Aynı akış birçok işte kullanılır: bir e-ticaret sitesinde fotoğraftan ürün bulmak, benzer ürünleri önermek, bir fotoğraf arşivini konulara göre kümelemek, bir görüntünün internette başka nerelerde yayımlandığını bulmak.

::: warning Sorgu ve koleksiyon aynı modelden geçmeli
Koleksiyonu bir modelle, sorguyu başka bir modelle (ya da aynı modelin başka bir sürümüyle) vektöre çevirirseniz, sonuçlar anlamsızlaşır. İki modelin vektörleri farklı uzaylardadır ve karşılaştırılamaz. Modeli değiştirdiğinizde bütün koleksiyonu yeniden vektöre çevirin. Nedeni [Gömme uzayları](./embedding-spaces) konusunda gösteriliyor.
:::

## Neredeyse kopya tespiti

Bir fotoğraf sitesine aynı görüntünün sıkıştırılmış, biraz parlatılmış ya da yeniden boyutlandırılmış kopyaları yüklenir. Bunları yakalamaya neredeyse kopya tespiti (**near-duplicate detection**) denir. Burada amaç "benzer konudaki" görüntüleri değil, **aynı görüntünün** değişmiş hallerini bulmaktır.

Bu iş için öğrenilmiş modellerin yanında, çok daha basit algısal özetler (**perceptual hash**) de kullanılır. En basitlerinden biri ortalama özettir (**average hash**): görüntü küçük, gri tonlu bir ızgaraya indirilir; her piksel, bütün piksellerin ortalamasından parlaksa 1, değilse 0 yazılır. 8 × 8 bir ızgaradan 64 bitlik bir özet çıkar. İki özet arasındaki fark, farklı olan bit sayısıyla, yani Hamming uzaklığıyla (**Hamming distance**) ölçülür.

Aşağıdaki kod 8 × 8 gri tonlu yapay bir görüntü üretir: yukarıdan aşağıya koyulaşan bir arka plan ve üzerinde 3 × 3 parlak bir kare. Gri tonda her piksel tek bir sayıdır: 0 siyah, 255 beyaz.

```python
def yapay_resim(parlaklik=0, kare_x=2):
    resim = []
    for y in range(8):
        satir = []
        for x in range(8):
            deger = 40 + 20 * y
            if kare_x <= x < kare_x + 3 and 2 <= y < 5:
                deger = 230
            satir.append(min(255, deger + parlaklik))
        resim.append(satir)
    return resim


def ortalama_ozet(resim):
    pikseller = [p for satir in resim for p in satir]
    ortalama = sum(pikseller) / len(pikseller)
    return "".join("1" if p > ortalama else "0" for p in pikseller)


def hamming(a, b):
    return sum(x != y for x, y in zip(a, b))


asil = ortalama_ozet(yapay_resim())
kopyalar = {
    "parlatılmış kopya": ortalama_ozet(yapay_resim(parlaklik=20)),
    "kare 1 piksel kaymış": ortalama_ozet(yapay_resim(kare_x=3)),
    "kare sağ kenarda": ortalama_ozet(yapay_resim(kare_x=5)),
}
for i in range(0, 64, 8):
    print(asil[i:i + 8])
for ad, ozet in kopyalar.items():
    fark = hamming(asil, ozet)
    karar = "neredeyse kopya" if fark <= 10 else "farklı"
    print(f"{ad:22} fark {fark:2} bit → {karar}")
```

```text
00000000
00000000
00111000
00111000
00111000
11111111
11111111
11111111
parlatılmış kopya      fark  0 bit → neredeyse kopya
kare 1 piksel kaymış   fark  6 bit → neredeyse kopya
kare sağ kenarda       fark 18 bit → farklı
```

İlk sekiz satır, asıl görüntünün özetini ızgara biçiminde gösteriyor. Üstteki koyu satırlar 0, ortadaki parlak kare 1, alttaki açık satırlar 1 oldu. Ortalama yaklaşık 128'dir ve her piksel bu ortalamayla karşılaştırıldı.

- **Parlatılmış kopya 0 bit fark verdi.** Bütün pikseller 20 birim arttı, ama ortalama da 20 birim arttı. "Ortalamadan parlak mı?" sorusunun cevabı hiçbir pikselde değişmedi. Ortalama özetin ışık değişimine dayanıklı olmasının nedeni budur.
- **Bir piksel kayan kare 6 bit fark verdi.** Karenin üç satırının her birinde bir piksel 1'den 0'a, bir piksel 0'dan 1'e döndü: 3 × 2 = 6 bit.
- **Sağ kenara taşınan kare 18 bit fark verdi.** Bu artık başka bir kompozisyondur ve 10 bitlik eşiği aştı.

`hamming` iki metni karakter karakter karşılaştırır ve farklı olanları sayar. 64 bitlik iki özet arasındaki uzaklık 0 ile 64 arasındadır. Gerçek sistemlerde özetler tam sayı olarak saklanır ve fark, iki sayının bitleri XOR işlemiyle (iki bit farklıysa 1 veren işlem) karşılaştırılıp 1 olan bitler sayılarak çok hızlı hesaplanır.

::: warning Algısal özet anlamı bilmez
Ortalama özet parlaklık değişimine dayanıklıdır, ama görüntüyü döndürmek, aynalamak ya da büyük bir kırpma yapmak özeti tamamen değiştirebilir. Tersine, yapısı benzeyen iki farklı fotoğraf (iki farklı gün batımı) aynı özete yakın çıkabilir. Algısal özetleri kopya yakalamak için kullanın; "benzer konudaki" görüntüleri bulmak için öğrenilmiş gömme vektörlerine başvurun.
:::

### Eşiği nasıl seçersiniz?

Yukarıdaki 10 bitlik eşik elle seçildi. Gerçek bir sistemde eşik ölçülerek seçilir. Elinizdeki görüntülerden bir örnek alıp çiftleri "kopya" ve "kopya değil" diye etiketlersiniz, sonra farklı eşiklerde iki hatayı sayarsınız:

- **Eşik çok yüksekse** farklı görüntüler kopya sayılır. Bir kullanıcının özgün fotoğrafı yanlışlıkla silinebilir.
- **Eşik çok düşükse** gerçek kopyalar kaçar. Aynı görüntü sitede on kez görünür.

Aynı mantık öğrenilmiş gömme vektörlerinde de geçerlidir; orada Hamming uzaklığı yerine kosinüs benzerliği ya da Öklid uzaklığı kullanılır. Eşiğin ve sonuçların nasıl ölçüleceği [Gömme değerlendirme](./embedding-evaluation) konusunda anlatılır.

::: tip Akılda tutun
Benzerlik eşiğini tahminle değil, etiketlenmiş bir örnek kümesiyle seçin. Her eşikte iki hatayı birlikte ölçün: yanlışlıkla eşleşen farklı görüntüler ve kaçan gerçek kopyalar.
:::

## Tuzaklar ve gizlilik

::: warning Ön işleme de modelin bir parçasıdır
Görüntü modelleri girdiyi belirli bir boyutta ve belirli bir biçimde bekler: örneğin 224 × 224 piksel, belirli bir renk sırası ve belirli bir normalleştirme. Koleksiyonu bir ön işleme ayarıyla, sorguları başka bir ayarla hazırlarsanız (bir yerde kırpıp bir yerde sıkıştırarak boyutlandırmak gibi), aynı model bile tutarsız vektörler üretir. Ön işleme adımlarını modelle birlikte sabitleyin ve kaydedin.
:::

::: warning Görüntüdeki yazı ve filigran vektörü etkileyebilir
Bir görüntünün köşesindeki logo, filigran ya da büyük bir yazı, öğrenilmiş modelin dikkatini çekebilir. Aynı filigranı taşıyan alakasız görüntüler birbirine yakın çıkabilir. Arama sonuçları tuhafsa, sonuçlarda ortak bir görsel öğe olup olmadığına bakın.
:::

::: danger Yüz görüntüleri ve onlardan çıkan vektörler kişisel veridir
Bir yüz fotoğrafından çıkarılan gömme vektörü, o kişiyi başka fotoğraflarda bulmaya yarayabilir. Vektör bir sayı listesi olduğu için zararsız görünür, ama yüz tanıma sistemleri tam olarak bu vektörlerle çalışır. Birçok ülkenin veri koruma mevzuatı bu tür biyometrik verileri ayrıca korur. Kişilerin yüzlerini içeren bir koleksiyonu vektöre çevirmeden önce hukuki dayanağınızı ve rızayı netleştirin, vektörleri asıl görüntüler kadar sıkı koruyun ve silinmesi istenen bir görüntünün vektörünü de silin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Görüntü gömme vektörü | image embedding | Bir görüntünün içeriğini özetleyen sayı listesi. |
| Piksel | pixel | Bir dijital görüntüyü oluşturan en küçük kare; renkli görüntüde üç sayıyla (RGB) yazılır. |
| Renk histogramı | color histogram | Görüntüdeki renklerin kutulara göre sayımı; konuma bakmaz. |
| Evrişimli sinir ağı | convolutional neural network (CNN) | Görüntü üzerinde küçük pencereler kaydırarak özellik çıkaran sinir ağı. |
| Görüntü dönüştürücüsü | Vision Transformer (ViT) | Görüntüyü karelere bölüp bir dizi gibi işleyen model. |
| Kendi kendine denetimli öğrenme | self-supervised learning | Etiket kullanmadan, verinin kendisinden üretilen görevlerle öğrenme. |
| Ters görüntü araması | reverse image search | Sorgunun bir görüntü olduğu benzer görüntü araması. |
| Neredeyse kopya tespiti | near-duplicate detection | Aynı görüntünün küçük değişikliklerle oluşmuş kopyalarını bulmak. |
| Algısal özet | perceptual hash | Görüntünün görünüşünü kısa bir bit dizisine çeviren özet; ortalama özet bunun en basitidir. |
| Hamming uzaklığı | Hamming distance | Aynı uzunluktaki iki bit dizisinde farklı olan konumların sayısı. |

## Özet

::: tip Özet
- Bir görüntü piksel ızgarasıdır; ham pikseller bir vektör oluşturur ama kaymaya, ışığa ve anlama karşı kötü bir benzerlik ölçüsü verir.
- Renk histogramı gibi elle yapılmış özellikler hızlıdır ve konumdan bağımsızdır, ama aynı renkteki farklı nesneleri ayıramaz.
- Öğrenilmiş görüntü gömme vektörleri CNN'lerden (ResNet, 2015) ya da ViT'lerden (2020) gelir. Eğitim hedefi, vektörün neyi yakalayacağını belirler: sınıflar, görsel benzerlik (DINOv2, 2023) ya da metinle anlatılabilen anlam (CLIP).
- Ters görüntü aramasında koleksiyon ve sorgu aynı modelden ve aynı ön işlemeden geçer, sonra en yakın komşular bulunur.
- Neredeyse kopya tespiti için ortalama özet gibi algısal özetler ve Hamming uzaklığı kullanılabilir. Eşik, etiketli bir örnekle ölçülerek seçilmelidir.
- Yüz görüntülerinden çıkan vektörler kişisel veridir ve asıl görüntüler kadar korunmalıdır.
:::

## Kaynaklar

- [He ve arkadaşları (2015): Deep Residual Learning for Image Recognition (arXiv)](https://arxiv.org/abs/1512.03385)
- [Dosovitskiy ve arkadaşları (2020): An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale (arXiv)](https://arxiv.org/abs/2010.11929)
- [Oquab ve arkadaşları (2023): DINOv2: Learning Robust Visual Features without Supervision (arXiv)](https://arxiv.org/abs/2304.07193)
- [Radford ve arkadaşları (2021): Learning Transferable Visual Models From Natural Language Supervision (CLIP, arXiv)](https://arxiv.org/abs/2103.00020)
