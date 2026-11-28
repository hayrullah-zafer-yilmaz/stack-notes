---
title: Gömme uzayları (Embedding Spaces)
description: Gömme uzayının ne olduğu, birim küre ve komşuluklar, döndürme ve kaydırmanın kosinüs benzerliğine ve Öklid uzaklığına etkisi, iki modelin uzaylarının neden karşılaştırılamadığı (Python), anizotropi ve dar koni (Ethayarajh 2019), ortalamayı çıkararak merkezleme (Python), uzayları iki boyutta görselleştirmenin tuzakları.
---

# Gömme uzayları (Embedding Spaces)

Bir gömme modeli her metni bir noktaya çevirir. Bütün bu noktaların içinde durduğu çok boyutlu ortama gömme uzayı (**embedding space**) denir. Aramanın, kümelemenin ve önerinin hepsi bu uzayın geometrisine dayanır: hangi noktaların komşu olduğu, hangi yönlerin anlam taşıdığı, noktaların uzaya nasıl yayıldığı. Bu sayfada bu geometrinin temel özelliklerini, iki modelin uzaylarının neden karşılaştırılamadığını ve gerçek modellerde görülen "dar koni" olgusunu göreceksiniz.

::: info Bu konuda
- Gömme uzayı nedir? Birim küre ve komşuluklar
- Döndürme ve kaydırma: hangi ölçü neyi fark eder? (Python)
- İki modelin uzayı neden karşılaştırılamaz? (Python)
- Anizotropi: vektörlerin dar bir koniye sıkışması (Python)
- Uzayı görselleştirmek
:::

## Gömme uzayı nedir?

d boyutlu bir uzay, d sayıdan oluşan bütün olası listelerin kümesidir. 2 boyutlu uzay bir düzlem, 3 boyutlu uzay içinde yaşadığımız oda gibidir. 1.024 boyutlu bir uzayı gözünüzde canlandıramazsınız, ama uzaklık ve açı hesapları aynı kurallarla çalışır. Boyutun ne olduğu [Gömme boyutları](./embedding-dimensions) konusunda anlatıldı.

Bir gömme modeli bu uzayın tamamını kullanmaz. Eğitimden sonra her metin uzayda belirli bir noktaya düşer ve benzer metinler birbirine yakın düşer. Uzay bu yüzden bir haritaya benzer: hayvanlarla ilgili cümleler bir bölgede, kargo şikayetleri başka bir bölgede, futbol haberleri bir başka bölgede toplanır. Bir noktanın çevresindeki en yakın noktalar onun komşuluğunu (**neighborhood**) oluşturur; anlamsal arama, sorgu noktasının komşuluğuna bakmaktan ibarettir. Bkz. [Anlamsal arama](./semantic-search) ve [Benzerlik ve en yakın komşu araması](./nearest-neighbor-search).

Birçok model vektörlerini birim uzunluğa getirir. Bu durumda bütün noktalar, merkezden uzaklığı 1 olan bir kürenin (**unit sphere**) yüzeyinde durur. Küre yüzeyinde iki nokta arasındaki yakınlığı, aralarındaki açı belirler; kosinüs benzerliği tam olarak bu açının kosinüsüdür. Bkz. [Kosinüs benzerliği](./cosine-similarity) ve [Vektör normalleştirme](./vector-normalization).

::: tip Akılda tutun
Bir gömme uzayında anlam, noktaların birbirine göre konumundadır: komşuluklar, kümeler ve yönler. Tek bir noktanın koordinatları tek başına bir şey söylemez.
:::

## Döndürme ve kaydırma

Bir uzaydaki bütün noktaları aynı açıyla döndürdüğünüzü düşünün. Her noktanın koordinatları değişir, ama noktaların birbirine göre konumu değişmez: komşular yine komşudur, aralarındaki açılar ve uzaklıklar aynıdır. Bir haritayı masada çevirmek, şehirler arasındaki mesafeyi değiştirmez.

Kaydırma ise farklıdır. Bütün noktalara aynı vektörü eklemek (örneğin hepsini 5 birim sağa ve 5 birim yukarı taşımak) uzaklıkları korur, ama **açıları** değiştirir. Çünkü açı, merkeze, yani sıfır noktasına göre ölçülür. Aşağıdaki kod bunu iki boyutlu iki vektör üzerinde gösteriyor.

Kod `math.hypot` ile bir vektörün uzunluğunu, `math.dist` ile iki nokta arasındaki Öklid uzaklığını hesaplıyor. Döndürme formülü, bir noktayı merkez etrafında verilen açı kadar çeviren standart formüldür; `math.radians` dereceyi Python'un trigonometri fonksiyonlarının beklediği radyana çevirir.

```python
import math


def kosinus(a, b):
    nokta = sum(x * y for x, y in zip(a, b))
    return nokta / (math.hypot(*a) * math.hypot(*b))


def oklid(a, b):
    return math.dist(a, b)


def dondur(v, derece):
    t = math.radians(derece)
    x, y = v
    return (x * math.cos(t) - y * math.sin(t), x * math.sin(t) + y * math.cos(t))


def kaydir(v, dx, dy):
    return (v[0] + dx, v[1] + dy)


a, b = (3.0, 1.0), (1.0, 2.0)
print(f"{'durum':22} {'kosinüs':>8} {'Öklid':>7}")
print(f"{'asıl':22} {kosinus(a, b):>8.3f} {oklid(a, b):>7.3f}")
for derece in [37, 90]:
    a2, b2 = dondur(a, derece), dondur(b, derece)
    print(f"{f'{derece} derece döndürülmüş':22} {kosinus(a2, b2):>8.3f} {oklid(a2, b2):>7.3f}")
a3, b3 = kaydir(a, 5, 5), kaydir(b, 5, 5)
print(f"{'(5, 5) kaydırılmış':22} {kosinus(a3, b3):>8.3f} {oklid(a3, b3):>7.3f}")
```

```text
durum                   kosinüs   Öklid
asıl                      0.707   2.236
37 derece döndürülmüş     0.707   2.236
90 derece döndürülmüş     0.707   2.236
(5, 5) kaydırılmış        0.976   2.236
```

İki vektör arasındaki açı 45 derecedir, kosinüsü 0,707. İkisini birlikte 37 ya da 90 derece döndürmek hiçbir şeyi değiştirmedi: kosinüs de Öklid uzaklığı da aynı kaldı. Kaydırma ise Öklid uzaklığını korudu (2,236), ama kosinüsü 0,976'ya çıkardı. İki nokta merkezden uzaklaştıkça, merkezden bakınca neredeyse aynı yönde görünmeye başladılar.

Bu sonucun iki pratik anlamı var:

- **Döndürme, bir uzayın "aynı" kalmasıyla uyumludur.** İki model aynı yapıyı öğrenip yalnızca farklı bir yönelimle yerleştirmiş olabilir. Bir sonraki bölümün konusu budur.
- **Kosinüs benzerliği, uzayın merkezinin nerede olduğuna duyarlıdır.** Bütün vektörler ortak bir yöne kaymışsa, kosinüs puanları yapay olarak yükselir. Anizotropi bölümünün konusu da budur.

<VecRotationInvarianceDiagram />

## İki modelin uzayı neden karşılaştırılamaz?

Bir model uzayı eğitimle kurar ve eğitim rastgele başlangıç değerleriyle başlar. Aynı veriyle, aynı mimariyle iki kez eğitilen iki model bile benzer bir **yapı** öğrenebilir (kedi köpeğe yakın, araba otobüse yakın), ama bu yapıyı uzaya farklı bir yönelimle yerleştirir. Farklı mimari, farklı veri ya da farklı boyutlu modellerde fark çok daha büyüktür.

Aşağıdaki kod bunu basit bir durumla taklit ediyor. "Model B", "model A"nın bütün vektörlerinin 3 boyutlu uzayda iki kez döndürülmüş halidir. Yani iki model tamamen aynı yapıyı öğrenmiş; yalnızca yönelimleri farklı.

```python
import math


def kosinus(a, b):
    nokta = sum(x * y for x, y in zip(a, b))
    return nokta / (math.hypot(*a) * math.hypot(*b))


def dondur_xy(v, derece):
    t = math.radians(derece)
    x, y, z = v
    return (x * math.cos(t) - y * math.sin(t), x * math.sin(t) + y * math.cos(t), z)


def dondur_yz(v, derece):
    t = math.radians(derece)
    x, y, z = v
    return (x, y * math.cos(t) - z * math.sin(t), y * math.sin(t) + z * math.cos(t))


model_a = {
    "kedi": (0.9, 0.3, 0.1),
    "köpek": (0.8, 0.4, 0.2),
    "araba": (0.1, 0.2, 0.9),
    "otobüs": (0.2, 0.1, 0.8),
}
model_b = {s: dondur_yz(dondur_xy(v, 120), 70) for s, v in model_a.items()}


def en_yakin(model, sozcuk):
    adaylar = [s for s in model if s != sozcuk]
    return max(adaylar, key=lambda s: kosinus(model[sozcuk], model[s]))


for sozcuk in model_a:
    print(f"{sozcuk:7} A'da en yakın: {en_yakin(model_a, sozcuk):7}"
          f" B'de en yakın: {en_yakin(model_b, sozcuk):7}"
          f" A ile B arasında kosinüs: {kosinus(model_a[sozcuk], model_b[sozcuk]):+.2f}")
print()
sorgu_a = model_a["kedi"]
for s in model_b:
    print(f"A'daki 'kedi' ~ B'deki '{s}': {kosinus(sorgu_a, model_b[s]):+.2f}")
```

```text
kedi    A'da en yakın: köpek   B'de en yakın: köpek   A ile B arasında kosinüs: -0.59
köpek   A'da en yakın: kedi    B'de en yakın: kedi    A ile B arasında kosinüs: -0.59
araba   A'da en yakın: otobüs  B'de en yakın: otobüs  A ile B arasında kosinüs: +0.09
otobüs  A'da en yakın: araba   B'de en yakın: araba   A ile B arasında kosinüs: +0.29

A'daki 'kedi' ~ B'deki 'kedi': -0.59
A'daki 'kedi' ~ B'deki 'köpek': -0.71
A'daki 'kedi' ~ B'deki 'araba': -0.48
A'daki 'kedi' ~ B'deki 'otobüs': -0.43
```

`dondur_xy` vektörü x-y düzleminde, `dondur_yz` y-z düzleminde döndürür; ikisini art arda uygulamak 3 boyutlu uzayda genel bir döndürme verir. `en_yakin`, bir modelin içinde bir sözcüğe en yakın diğer sözcüğü bulur.

İlk dört satır, iki modelin **kendi içinde** tamamen tutarlı olduğunu gösteriyor: A'da da B'de de kedinin en yakını köpek, arabanın en yakını otobüs. Komşuluklar döndürmeyle korunur. Ama aynı sözcüğün iki modeldeki vektörleri arasındaki kosinüs -0,59 ile +0,29 arasında dağınık sayılar; bu sayıların hiçbir anlamı yok.

Son dört satır, iki modeli karıştırmanın ne yaptığını gösteriyor. A ile vektöre çevrilmiş "kedi" sorgusuyla B'nin indeksinde arama yaparsanız, en yüksek puanı (-0,43) "otobüs" alır; "köpek" ise en sonda kalır. Arama hata vermez, sessizce yanlış sonuç döndürür.

Gerçek modellerde durum bu örnekten de kötüdür: iki modelin farkı bir döndürmeyle sınırlı değildir ve boyutları bile farklı olabilir. Yine de iki uzayı ortak kelimeler ya da ortak belgeler üzerinden birbirine eşlemeye çalışan yöntemler vardır; bunlar [Gömme hizalama](./embedding-alignment) konusunda anlatılıyor.

::: warning Model değişince eski vektörleri saklamak
Gömme modelini değiştirdiğinizde ya da sağlayıcı aynı adla yeni bir sürüm çıkardığında, eski vektörlerle yeni sorgu vektörleri farklı uzaylardadır. Karışık bir indeks hata vermez; yalnızca sonuçlar anlamsızlaşır. Her vektörün yanında model adını ve sürümünü saklayın ve model değişince bütün koleksiyonu yeniden vektöre çevirin. Ayrıntılar [Gömme modelleri](./embedding-models) ve [Gömme kayması](./embedding-drift) konularında.
:::

::: tip Akılda tutun
Bir uzaydaki koordinatların anlamı yalnızca o model içinde geçerlidir. Komşuluklar bir modelin kendi içinde anlamlıdır; iki modelin vektörlerini birbiriyle karşılaştırmak anlamsızdır.
:::

## Anizotropi: dar koni

İdeal bir gömme uzayında vektörler bütün yönlere dengeli dağılırdı. Bu özelliğe izotropi (**isotropy**) denir: uzay her yönden aynı görünür. Gerçek modellerde durum çoğu zaman böyle değildir. Vektörler uzayın küçük bir bölümüne, dar bir koninin içine toplanır. Bu duruma anizotropi (**anisotropy**) denir.

Kawin Ethayarajh, EMNLP 2019'da yayımlanan "How Contextual are Contextualized Word Representations?" çalışmasında ELMo, BERT ve GPT-2'nin sözcük vektörlerini inceledi ve bu modellerin hiçbir katmanında temsillerin izotropik olmadığını buldu. Bu, rastgele seçilmiş ve birbiriyle ilgisiz sözcüklerin vektörlerinin bile görece yüksek kosinüs benzerliği alabilmesi demektir. Çok modlu modellerde de benzer bir olgu görülür: Liang ve arkadaşları (2022), rastgele başlatılmış bir sinir ağının ürettiği vektörlerin dar bir koniye sıkıştığını ve bunun mod boşluğuna katkıda bulunduğunu gösterdi; bkz. [Çok modlu gömme vektörleri](./multimodal-embeddings).

<VecAnisotropyConeDiagram />

Anizotropinin pratik sonucu şudur: bütün vektörler ortak bir yöne kaydığı için, birbiriyle ilgisiz iki metin bile yüksek bir kosinüs benzerliği alabilir. Aşağıdaki kod bunu taklit ediyor. 50 boyutlu 300 vektör üretiliyor; her vektör, hepsinde ortak olan bir yönün 3 katı ile rastgele bir gürültünün toplamı. Sonra rastgele seçilen 2.000 vektör çiftinin ortalama kosinüs benzerliği hesaplanıyor, önce ham vektörlerde, sonra ortalama vektör çıkarıldıktan sonra.

```python
import math
import random

rastgele = random.Random(5)
D, N = 50, 300

ortak_yon = [rastgele.gauss(0, 1) for _ in range(D)]
vektorler = [[3 * o + rastgele.gauss(0, 1) for o in ortak_yon] for _ in range(N)]


def kosinus(a, b):
    nokta = sum(x * y for x, y in zip(a, b))
    return nokta / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


def rastgele_cift_ortalamasi(vs, adet=2000):
    toplam = 0.0
    for _ in range(adet):
        i, j = rastgele.sample(range(len(vs)), 2)
        toplam += kosinus(vs[i], vs[j])
    return toplam / adet


ortalama = [sum(sutun) / N for sutun in zip(*vektorler)]
merkezlenmis = [[x - m for x, m in zip(v, ortalama)] for v in vektorler]

print(f"rastgele iki vektörün ortalama kosinüsü, ham        : {rastgele_cift_ortalamasi(vektorler):.3f}")
print(f"rastgele iki vektörün ortalama kosinüsü, merkezlenmiş: {rastgele_cift_ortalamasi(merkezlenmis):.3f}")
```

```text
rastgele iki vektörün ortalama kosinüsü, ham        : 0.918
rastgele iki vektörün ortalama kosinüsü, merkezlenmiş: -0.008
```

`ortak_yon` bütün vektörlerin paylaştığı kaymayı temsil ediyor. Ham vektörlerde, birbiriyle hiçbir ilgisi olmayan iki vektörün ortalama kosinüsü 0,918 çıktı. Bu uzayda "0,9 benzerlik" neredeyse hiçbir şey ifade etmez; ilgisiz çiftler de bu kadar yüksek puan alır.

`ortalama` bütün vektörlerin sütun sütun ortalamasıdır, yani ortak kaymanın tahminidir. `merkezlenmis`, her vektörden bu ortalamayı çıkarır. Bu işleme merkezleme (**mean centering**) denir: uzayın merkezini, vektörlerin gerçekten toplandığı yere taşır. Merkezlemeden sonra rastgele çiftlerin ortalama kosinüsü sıfıra indi (-0,008). Döndürme ve kaydırma bölümünde gördüğünüz gibi, kaydırma kosinüsü değiştirir; burada ters yönde bir kaydırma yaparak yapay benzerliği sildik.

Gerçek sistemlerde anizotropi ile başa çıkmanın yolları:

- **Puanların mutlak değerini değil, sıralamasını yorumlayın.** Anizotropi bütün puanları birlikte yükseltir; en yakın komşuların sırası çoğu zaman yine anlamlıdır.
- **Eşikleri kendi verinizde ölçün.** "0,8'in üstü benzerdir" gibi bir kural, bir modelde neredeyse her şeyi, başka bir modelde neredeyse hiçbir şeyi geçirebilir.
- **Gerekirse merkezleyin.** Ortalama vektörü temsili bir belge örneğinden hesaplayın, hem belgelerden hem sorgulardan aynı ortalamayı çıkarın ve sonra yeniden normalleştirin. Bunun aramayı iyileştirip iyileştirmediğini kendi değerlendirme kümenizde ölçün; bkz. [Gömme değerlendirme](./embedding-evaluation).

::: warning Merkezlemeyi yalnızca bir tarafa uygulamak
Belgeleri merkezleyip sorguları merkezlemezseniz (ya da farklı bir ortalamayla merkezlerseniz), sorgular ve belgeler farklı uzaylara düşer. Ortalama vektörü bir kez hesaplayın, modelle birlikte saklayın ve her vektöre, eklenirken de sorgulanırken de aynı şekilde uygulayın. Belge koleksiyonu çok değişirse ortalamayı yeniden hesaplamak bütün indeksi yeniden kurmayı gerektirir.
:::

::: tip Akılda tutun
Gerçek gömme uzayları çoğu zaman anizotropiktir: vektörler dar bir koniye toplanır ve ilgisiz metinler bile yüksek kosinüs puanı alır. Puanların sıralamasına güvenin, eşikleri modele özel ölçün.
:::

## Uzayı görselleştirmek

Yüzlerce boyutlu bir uzayı görmek için vektörler iki ya da üç boyuta indirilir. Bunun için temel bileşen analizi (**principal component analysis**, **PCA**) gibi doğrusal yöntemler ya da t-SNE ve UMAP gibi doğrusal olmayan yöntemler kullanılır. PCA, verinin en çok değiştiği yönleri bulup noktaları bu yönlere izdüşürür. t-SNE ve UMAP ise yakın noktaları yakın tutmaya odaklanır ve kümeleri belirgin gösterir.

Bu resimler bir koleksiyonu tanımak için çok yararlıdır: hangi konuların kümelendiğini, hangi belgelerin aykırı kaldığını, iki modelin aynı koleksiyonu nasıl farklı düzenlediğini görebilirsiniz. Ama yüzlerce boyuttan ikiye inerken bilginin çoğu kaybolur.

::: warning İki boyutlu resimden uzaklık okumak
t-SNE ve UMAP resimlerinde kümeler arasındaki mesafe ve kümelerin büyüklüğü güvenilir değildir; yöntem yakın noktaları korumaya çalışır, uzak noktaların aralarındaki mesafeyi korumaz. Resimde iki kümenin birbirine uzak görünmesi, uzayda da uzak oldukları anlamına gelmez. Görselleştirmeyi fikir edinmek için kullanın; benzerlik kararlarını asıl vektörler üzerinde ölçülen uzaklıklarla verin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Gömme uzayı | embedding space | Bir gömme modelinin bütün vektörlerinin bulunduğu çok boyutlu uzay. |
| Komşuluk | neighborhood | Bir noktaya en yakın noktalar kümesi. |
| Birim küre | unit sphere | Merkeze uzaklığı 1 olan noktaların oluşturduğu yüzey; normalleştirilmiş vektörler burada durur. |
| Döndürme | rotation | Bütün noktaları merkez etrafında aynı açıyla çevirmek; açıları ve uzaklıkları korur. |
| Kaydırma | translation | Bütün noktalara aynı vektörü eklemek; uzaklıkları korur, açıları değiştirir. |
| İzotropi | isotropy | Vektörlerin bütün yönlere dengeli dağılması. |
| Anizotropi | anisotropy | Vektörlerin uzayın dar bir bölümünde, bir koni içinde toplanması. |
| Merkezleme | mean centering | Her vektörden bütün vektörlerin ortalamasını çıkarmak. |
| Temel bileşen analizi | principal component analysis (PCA) | Verinin en çok değiştiği yönleri bulan doğrusal boyut indirme yöntemi. |

## Özet

::: tip Özet
- Gömme uzayı, bir modelin vektörlerinin bulunduğu çok boyutlu uzaydır. Anlam koordinatlarda değil, komşuluklarda, kümelerde ve yönlerde saklıdır. Normalleştirilmiş vektörler birim kürenin üzerinde durur.
- Döndürme hem kosinüs benzerliğini hem Öklid uzaklığını korur. Kaydırma Öklid uzaklığını korur ama kosinüsü değiştirir.
- İki modelin uzayı, aynı yapıyı öğrenmiş olsalar bile farklı yönelimdedir. Komşuluklar her modelin kendi içinde anlamlıdır; vektörleri modeller arasında karşılaştırmak sessizce yanlış sonuç verir.
- Gerçek modellerin uzayları çoğu zaman anizotropiktir (Ethayarajh, 2019): vektörler dar bir koniye toplanır ve ilgisiz metinler bile yüksek kosinüs alır. Merkezleme bunu azaltabilir; aynı ortalama hem belgelere hem sorgulara uygulanmalıdır.
- PCA, t-SNE ve UMAP uzayı görmeye yardım eder, ama iki boyutlu resimdeki mesafeler güvenilir değildir.
:::

## Kaynaklar

- [Ethayarajh (2019): How Contextual are Contextualized Word Representations? Comparing the Geometry of BERT, ELMo, and GPT-2 Embeddings (arXiv)](https://arxiv.org/abs/1909.00512)
- [Liang ve arkadaşları (2022): Mind the Gap: Understanding the Modality Gap in Multi-modal Contrastive Representation Learning (arXiv)](https://arxiv.org/abs/2203.02053)
- [Python belgeleri: math](https://docs.python.org/3/library/math.html)
