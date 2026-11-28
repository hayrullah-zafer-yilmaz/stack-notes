---
title: Anlamsal temsiller (Semantic Representations)
description: Anlamın sembollerle ve vektörlerle temsil edilmesi, dağılımsal hipotez (Harris 1954, Firth 1957), Python ile küçük bir derlemden eş geçim vektörleri, zıt anlamlıların neden yakın çıktığı, uzaydaki yönlerin anlamı ve izdüşüm, bağlama duyarlı temsiller, önyargı yönleri, olumsuzluk, sayılar ve nadir sözcükler gibi sınırlar.
---

# Anlamsal temsiller (Semantic Representations)

Bir gömme vektörü için "anlamı taşıyor" deriz. Ama bir sayı listesi bir sözcüğün anlamını nasıl taşıyabilir? Bu sayfada, anlamın vektörlerde nasıl kodlandığını açıklayan en eski ve en etkili fikri, dağılımsal hipotezi, küçük bir derlemle uygulayacak; uzaydaki yönlerin ne anlatabildiğini ve vektörlerin hangi anlam ayrımlarını kaçırdığını göreceksiniz.

::: info Bu konuda
- Anlamı temsil etmenin iki yolu: semboller ve vektörler
- Dağılımsal hipotez: "Bir sözcüğü yanındakilerden tanırsınız"
- Eş geçim vektörleri (Python)
- Benzerlik eş anlamlılık değildir
- Uzaydaki yönler ve izdüşüm (Python)
- Bağlama duyarlı temsiller
- Sınırlar: olumsuzluk, sayılar, nadir sözcükler (Python)
:::

## Anlamı temsil etmenin iki yolu

Yapay zekanın ilk on yıllarında anlam çoğunlukla **sembollerle** temsil edildi. "Kedi bir hayvandır", "kedinin dört bacağı vardır" gibi bilgiler, elle yazılmış ilişkiler olarak saklandı. Bu yaklaşım [Bilgi temsili](../03-fundamentals/knowledge-representation) ve [Anlamsal ağlar](../03-fundamentals/semantic-networks) konularında anlatıldı. Sembolik temsil kesin ve okunaklıdır, ama her ilişkinin birinin tarafından yazılması gerekir ve "kedi ile köpek ne kadar benzer?" gibi derecelendirilmiş sorulara doğal bir cevabı yoktur.

Gömme vektörleri anlamı başka bir yoldan temsil eder: her sözcük, cümle ya da görüntü, çok boyutlu bir uzayda bir noktadır. Anlam, noktanın kendisinde değil, **diğer noktalara göre konumunda** saklıdır. "Kedi" vektörünün tek başına bir anlamı yoktur; "köpek" vektörüne yakın, "araba" vektörüne uzak olması anlamlıdır. Bu tür temsile dağıtık temsil (**distributed representation**) de denir, çünkü bir kavram tek bir sembolde değil, birçok sayıya dağılmış haldedir.

Peki bu konumlar nereden gelir? Kimse "kedi" vektörünün sayılarını elle yazmaz. Cevap, bir dilbilim fikrinde yatıyor.

::: tip Akılda tutun
Vektör temsilinde anlam, tek bir sayıda değil, noktaların birbirine göre konumundadır. Bir vektöre tek başına bakmak hiçbir şey söylemez; onu başka vektörlerle karşılaştırmak söyler.
:::

## Dağılımsal hipotez

1950'lerde iki dilbilimci, birbirinden bağımsız olarak benzer bir fikir dile getirdi. Zellig Harris, 1954'te yayımlanan "Distributional Structure" makalesinde, dildeki birimlerin hangi bağlamlarda geçtiğine, yani dağılımlarına bakılarak incelenebileceğini savundu. John Rupert Firth ise 1957'de, sonradan çok sık alıntılanacak cümleyi yazdı:

> You shall know a word by the company it keeps.
> (Bir sözcüğü, birlikte bulunduğu sözcüklerden tanırsınız.)

Bu fikre dağılımsal hipotez (**distributional hypothesis**) denir. Kısaca: **benzer bağlamlarda geçen sözcüklerin anlamları da benzerdir.**

Bir örnekle düşünün. Hiç duymadığınız bir sözcük olsun: "vulpe". Şu cümleleri okuyorsunuz:

- Vulpe tavuk kümesine girmiş.
- Ormanda kızıl bir vulpe gördük.
- Vulpe kurnazlığıyla bilinir.

Üç cümleden sonra "vulpe"nin bir hayvan, büyük olasılıkla tilkiye benzer bir hayvan olduğunu tahmin edersiniz. Sözcüğün tanımını hiç görmediniz; yalnızca **yanında hangi sözcüklerin geçtiğini** gördünüz. Dağılımsal hipotez, bir bilgisayarın da anlamı bu yoldan öğrenebileceğini söyler. Word2vec, GloVe ve fastText gibi sözcük gömme yöntemleri bu fikrin ölçeklenmiş halleridir; [Sözcük gömme vektörleri](./word-embeddings) konusunda anlatılıyor.

## Eş geçim vektörleri

Dağılımsal hipotezi en doğrudan uygulamanın yolu sayım yapmaktır. Her sözcük için, belli bir pencerede (örneğin iki sözcük solu ve iki sözcük sağı) hangi sözcüklerin geçtiğini sayarsınız. Sonuç, her sözcük için bir sayı listesidir: listedeki her konum bir bağlam sözcüğüne karşılık gelir. Buna eş geçim vektörü (**co-occurrence vector**) denir.

Aşağıdaki kod 20 kısa cümlelik bir derlem (**corpus**) kullanıyor. Derlem, bir modelin öğrendiği metinlerin toplamıdır; burada elle yazıldı. "Çok" ve "bugün" gibi neredeyse her bağlamda geçebilen sözcükler sayımdan çıkarılıyor.

```python
import math
from collections import Counter, defaultdict

derlem = """
kedi süt içti. köpek su içti. kedi bahçede uyudu. köpek bahçede uyudu.
kedi mama yedi. köpek mama yedi. araba yolda gitti. otobüs yolda gitti.
araba benzin aldı. otobüs benzin aldı. hava bugün sıcak. hava bugün soğuk.
çay çok sıcak. su çok soğuk. oda sıcak. oda soğuk.
yemek sıcak. yemek soğuk. kedi çok tatlı. köpek çok tatlı.
"""
cumleler = [c.split() for c in derlem.replace("\n", " ").split(".") if c.strip()]

PENCERE = 2
bos_sozcukler = {"çok", "bugün"}
komsular = defaultdict(Counter)
for cumle in cumleler:
    sozcukler = [s for s in cumle if s not in bos_sozcukler]
    for i, sozcuk in enumerate(sozcukler):
        for j in range(max(0, i - PENCERE), min(len(sozcukler), i + PENCERE + 1)):
            if j != i:
                komsular[sozcuk][sozcukler[j]] += 1

baglamlar = sorted({b for sayac in komsular.values() for b in sayac})


def vektor(sozcuk):
    return [komsular[sozcuk][b] for b in baglamlar]


def kosinus(a, b):
    nokta = sum(x * y for x, y in zip(a, b))
    return nokta / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


print(len(cumleler), "cümle,", len(baglamlar), "bağlam sözcüğü")
print("kedi :", dict(komsular["kedi"]))
print("köpek:", dict(komsular["köpek"]))
print()
for a, b in [("kedi", "köpek"), ("araba", "otobüs"), ("kedi", "araba"), ("sıcak", "soğuk")]:
    print(f"{a:6} ~ {b:7} {kosinus(vektor(a), vektor(b)):.2f}")
```

```text
20 cümle, 22 bağlam sözcüğü
kedi : {'süt': 1, 'içti': 1, 'bahçede': 1, 'uyudu': 1, 'mama': 1, 'yedi': 1, 'tatlı': 1}
köpek: {'su': 1, 'içti': 1, 'bahçede': 1, 'uyudu': 1, 'mama': 1, 'yedi': 1, 'tatlı': 1}

kedi   ~ köpek   0.86
araba  ~ otobüs  1.00
kedi   ~ araba   0.00
sıcak  ~ soğuk   0.75
```

Kod önce derlemi noktalardan cümlelere böler, böylece pencere bir cümleden ötekine taşmaz. `komsular` bir sözlüktür: her sözcük için bir `Counter` tutar, yani "hangi bağlam sözcüğü kaç kez görüldü" sayımını. `defaultdict(Counter)`, henüz görülmemiş bir sözcük için otomatik olarak boş bir sayaç açar. İç döngü, her sözcüğün iki solundaki ve iki sağındaki sözcükleri sayar.

`baglamlar` derlemdeki 22 farklı bağlam sözcüğünün alfabetik listesidir. `vektor("kedi")` bu listeyi sırayla dolaşır ve her bağlam sözcüğü için sayımı yazar; böylece her sözcük 22 boyutlu bir vektör olur. Boyutların sırası bütün sözcükler için aynıdır, karşılaştırmayı mümkün kılan da budur.

Sonuçlara bakın:

- **Kedi ile köpek 0,86.** İkisi de içti, uyudu, yedi, bahçede ve tatlı ile geçiyor. Tek farkları, kedinin süt, köpeğin su içmesi. Kod "kedi"nin bir hayvan olduğunu hiç bilmedi; bu yakınlığı yalnızca ortak komşulardan çıkardı.
- **Araba ile otobüs 1,00.** Derlemde tamamen aynı bağlamlarda geçiyorlar.
- **Kedi ile araba 0,00.** Hiç ortak bağlam sözcükleri yok.
- **Sıcak ile soğuk 0,75.** Bu, bir sonraki bölümün konusu.

Bu yöntemin gerçek ölçekteki hali, on binlerce bağlam sözcüğü ve milyarlarca sözcüklük derlemler demektir. Vektörler çok uzun ve çoğu sıfır olur; bu tür vektörlere seyrek (**sparse**) denir ve [Seyrek gömme vektörleri](./sparse-embeddings) konusunda anlatılıyor. Word2vec gibi yöntemler aynı bilgiyi birkaç yüz boyutlu, her boyutu dolu, yoğun (**dense**) vektörlere sıkıştırmayı öğrenir.

<VecDistributionalContextDiagram />

::: tip Akılda tutun
Dağılımsal hipotez, anlamı tanımlardan değil kullanımdan çıkarır: aynı komşularla geçen sözcükler aynı bölgeye düşer. Gömme modelleri bu fikri milyarlarca sözcüklük metinlere uygular.
:::

## Benzerlik eş anlamlılık değildir

Önceki örnekte "sıcak" ile "soğuk" 0,75 benzerlik aldı. Bu iki sözcük zıt anlamlıdır, ama dağılımsal açıdan bakınca neredeyse aynı yerlerde geçerler: "hava sıcak", "hava soğuk", "oda sıcak", "oda soğuk". Dağılımsal hipotez "benzer bağlam, benzer anlam" der; zıt anlamlı sözcükler de aynı konudan, aynı ölçekten bahsettikleri için benzer bağlamlarda geçer.

Bu, gerçek gömme modellerinde de görülen bir olgudur. Vektör yakınlığı "bu iki sözcük aynı şeyi söylüyor" demek değil, "bu iki sözcük aynı tür cümlelerde kullanılıyor" demektir. Aynı bölgede eş anlamlılar, zıt anlamlılar, aynı kategorinin üyeleri (kedi, köpek, tavşan) ve sık birlikte geçen sözcükler (doktor, hastane) bir arada bulunabilir.

::: warning Yakın vektörü eş anlamlı sanmak
Bir arama sisteminde "sıcak içecekler" sorgusu, vektör yakınlığı yüzünden "soğuk içecekler" belgesini üst sıralara getirebilir. Anlamsal arama "aynı konu" bulmada çok iyidir, ama "aynı ya da zıt" ayrımında zayıf kalabilir. Bu ayrımın önemli olduğu yerlerde sözcük eşleşmesine dayalı aramayla birleştirmeyi ya da sonuçları bir çapraz kodlayıcıyla (**cross-encoder**) yeniden sıralamayı düşünün; bkz. [Hibrit arama](./hybrid-search) ve [Yeniden sıralama](./reranking).
:::

## Uzaydaki yönler

Bir gömme uzayında yalnızca noktalar değil, **yönler** de anlam taşıyabilir. İki vektörün farkı, birinden ötekine giden oku verir. "Fil" vektöründen "fare" vektörünü çıkarırsanız, kabaca "büyük olmak eksi küçük olmak" anlamına gelen bir yön elde edersiniz. Bu yön boyunca diğer sözcüklerin nerede durduğuna bakarak onları büyüklüğe göre sıralayabilirsiniz.

Bir vektörün bir yön boyunca "ne kadar ilerlediğini" bulmak için izdüşüm (**projection**) kullanılır: yön birim uzunluğa getirilir ve vektörle nokta çarpımı alınır. Nokta çarpımı, iki vektörün karşılıklı sayılarını çarpıp toplamaktır; [Nokta çarpımı benzerliği](./dot-product-similarity) konusunda ayrıntılı anlatılıyor.

<VecSemanticDirectionDiagram />

Aşağıdaki vektörler 4 boyutlu ve elle yazıldı. Bilinçli olarak, boyutların hiçbiri tek başına "büyüklük" anlamına gelmiyor; büyüklük bilgisi birkaç boyuta dağılmış durumda, tıpkı gerçek modellerde olduğu gibi.

```python
import math

vektorler = {
    "fare":    [0.2, 0.9, 0.1, 0.3],
    "fil":     [0.8, 0.5, 0.7, 0.1],
    "karınca": [0.1, 0.8, 0.0, 0.5],
    "kedi":    [0.4, 0.8, 0.25, 0.2],
    "at":      [0.7, 0.6, 0.5, 0.1],
    "balina":  [0.9, 0.4, 0.9, 0.0],
}


def fark(a, b):
    return [x - y for x, y in zip(a, b)]


def birim(v):
    uzunluk = math.sqrt(sum(x * x for x in v))
    return [x / uzunluk for x in v]


def nokta(a, b):
    return sum(x * y for x, y in zip(a, b))


buyukluk_yonu = birim(fark(vektorler["fil"], vektorler["fare"]))
print("büyüklük yönü:", [round(x, 2) for x in buyukluk_yonu])

izdusumler = {s: nokta(v, buyukluk_yonu) for s, v in vektorler.items()}
for sozcuk, deger in sorted(izdusumler.items(), key=lambda kv: kv[1]):
    print(f"{sozcuk:8} {deger:+.2f}")
```

```text
büyüklük yönü: [0.63, -0.42, 0.63, -0.21]
karınca  -0.38
fare     -0.25
kedi     +0.03
at       +0.48
fil      +0.71
balina   +0.96
```

`fark(fil, fare)` iki vektörü sayı sayı çıkarır. `birim` sonucu birim uzunluğa getirir; böylece izdüşüm değerleri yönün uzunluğundan etkilenmez. Yön `[0.63, -0.42, 0.63, -0.21]` çıktı: büyüklük bilgisi dört boyutun hepsine dağılmış, birinci ve üçüncü boyutta artı, ikinci ve dördüncüde eksi.

Sıralama, yönü tanımlarken hiç kullanılmayan sözcükleri de doğru yerleştirdi: karınca en küçük, balina en büyük, kedi ortada, at filin hemen altında. Yönü yalnızca iki sözcükten çıkardık; gerçek çalışmalarda daha güvenilir bir yön için birçok çiftin (fil-fare, dağ-tepe, okyanus-göl) farkının ortalaması alınır.

Ünlü "kral − erkek + kadın ≈ kraliçe" benzetmesi de aynı fikre dayanır: "erkek"ten "kadın"a giden yön, "kral"a eklendiğinde "kraliçe"nin yakınına varır. Bu benzetmelerin ne zaman çalıştığı ve ne zaman çalışmadığı [Sözcük gömme vektörleri](./word-embeddings) konusunda ele alınıyor.

::: danger Yönler toplumsal önyargıları da taşır
Uzaydaki yönler, derlemdeki kalıp yargıları da kodlar. Bolukbasi ve arkadaşları 2016'da, Google News makaleleriyle eğitilmiş sözcük vektörlerinde toplumsal cinsiyetle ilgili kalıp yargıların belirgin biçimde bulunduğunu ve bu önyargının uzaydaki bir yönle yakalanabildiğini gösterdi; makalenin başlığı da bu tür bir benzetmeyi soru olarak sorar: "Erkek için bilgisayar programcısı neyse, kadın için ev hanımı mı odur?" Gömme vektörlerini işe alım, kredi ya da özgeçmiş tarama gibi insanlar hakkında karar veren sistemlerde kullanıyorsanız, sonuçları gruplara göre ayrı ayrı ölçün ve vektör yakınlığını tek başına karar ölçütü yapmayın.
:::

## Bağlama duyarlı temsiller

Eş geçim vektörlerinde ve word2vec'te her sözcüğün **tek bir** vektörü vardır. Ama Türkçede "yüz" sözcüğü bir organı, bir sayıyı ya da suda ilerlemeyi anlatabilir. Tek bir vektör, bu üç anlamın bir ortalamasına sıkışır.

BERT gibi modeller bu sorunu, her sözcüğe içinde geçtiği cümleye göre farklı bir vektör vererek çözer. "Yüzünü yıkadı" ile "yüz lira ödedi" cümlelerindeki "yüz" farklı vektörler alır. Bu tür temsillere bağlama duyarlı gömme (**contextual embedding**) denir ve [BERT mimarisi](../10-large-language-models/bert-architecture) konusunda anlatıldı. Ethayarajh 2019'da BERT, ELMo ve GPT-2 üzerinde, bir sözcüğün farklı bağlamlardaki vektörlerinin değişkenliğinin ortalamada %5'ten azının o sözcüğe ait tek bir sabit vektörle açıklanabildiğini gösterdi; yani bu modeller sözcüğü gerçekten bağlama göre yeniden temsil ediyor. Aynı çalışmanın uzayın geometrisine dair bulguları [Gömme uzayları](./embedding-spaces) konusunda.

Bugünkü cümle ve belge gömme modelleri de bağlama duyarlı modellerden türetilir: bütün metni okuyup tek bir vektör üretirler. Bkz. [Cümle gömme vektörleri](./sentence-embeddings).

::: tip Akılda tutun
Statik bir vektör, çok anlamlı bir sözcüğün bütün anlamlarını tek noktaya sıkıştırır. Bağlama duyarlı modeller aynı sözcüğe her cümlede farklı bir vektör verir.
:::

## Sınırlar: olumsuzluk, sayılar, nadir sözcükler

Vektör temsilleri "bu metin neyle ilgili?" sorusunda çok güçlüdür, ama bazı anlam ayrımlarını yakalamakta zorlanır. Aşağıdaki kod, bir cümlenin vektörünü sözcük vektörlerinin ortalaması olarak hesaplıyor. Bu, en basit cümle temsilidir; gerçek modeller çok daha akıllıca birleştirir, ama aşağıdaki sorunların bir kısmı onlarda da görülür.

```python
import math

sozcuk_vektorleri = {
    "bu":     [0.1, 0.1, 0.1],
    "film":   [0.9, 0.1, 0.0],
    "güzel":  [0.1, 0.9, 0.1],
    "kötü":   [0.1, -0.8, 0.1],
    "değil":  [0.0, 0.0, 0.3],
    "3":      [0.0, 0.1, 0.9],
    "30":     [0.0, 0.1, 0.8],
    "bilet":  [0.6, 0.0, 0.2],
}


def cumle_vektoru(cumle):
    vektorler = [sozcuk_vektorleri[s] for s in cumle.split()]
    return [sum(sutun) / len(vektorler) for sutun in zip(*vektorler)]


def kosinus(a, b):
    nokta = sum(x * y for x, y in zip(a, b))
    return nokta / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


ciftler = [
    ("bu film güzel", "bu film güzel değil"),
    ("bu film güzel", "bu film kötü"),
    ("3 bilet", "30 bilet"),
]
for a, b in ciftler:
    print(f"{a!r:18} ~ {b!r:24} {kosinus(cumle_vektoru(a), cumle_vektoru(b)):.2f}")
```

```text
'bu film güzel'    ~ 'bu film güzel değil'    0.98
'bu film güzel'    ~ 'bu film kötü'           0.30
'3 bilet'          ~ '30 bilet'               1.00
```

`cumle_vektoru` cümledeki sözcüklerin vektörlerini sütun sütun toplayıp sözcük sayısına böler. `zip(*vektorler)` listeyi "sütunlarına" çevirir: birinci sayıların hepsi bir grupta, ikinci sayıların hepsi bir grupta. `{a!r:18}` metni tırnaklı yazar ve 18 karakterlik alana yerleştirir.

Üç sonuç, üç ayrı sınırı gösteriyor.

**Olumsuzluk.** "Bu film güzel" ile "bu film güzel değil" zıt anlamlıdır, ama 0,98 benzerlik aldılar; "bu film kötü" ise yalnızca 0,30. "Değil" sözcüğü cümleye küçük bir vektör ekliyor, ama anlamı tersine çevirmiyor. Gerçek modellerde de benzer bir zayıflık ölçüldü: Weller ve arkadaşlarının 2023'te yayımladığı NevIR çalışması, yalnızca bir olumsuzlukla birbirinden ayrılan belge çiftlerini sıralama görevinde, birçok güncel arama modelinin rastgele sıralamayla aynı ya da daha kötü sonuç verdiğini buldu. En iyi sonuçları çapraz kodlayıcılar aldı; her metni ayrı ayrı tek bir vektöre çeviren çift kodlayıcılar (**bi-encoder**) ise son sıralarda kaldı. Bu model türleri [Çift kodlayıcılar](./bi-encoders) ve [Çapraz kodlayıcılar](./cross-encoders) konularında anlatılıyor.

**Sayılar.** "3 bilet" ile "30 bilet" bu örnekte 1,00 benzerlik aldı. Gömme modelleri sayıları da token olarak görür ve "3" ile "30"u benzer bağlamlarda (adet, fiyat, saat) gördüğü için yakın yerleştirir. Sayıların büyüklüğü, sırası ve aritmetiği vektör yakınlığında güvenilir biçimde korunmaz.

**Nadir sözcükler.** Dağılımsal hipotez, bir sözcüğü birçok bağlamda görmeye dayanır. Bir ürün kodu, yeni bir marka adı ya da bir kişi adı derlemde birkaç kez geçmişse, vektörü güvenilmez olur. Türkçe gibi bol ekli dillerde sorun daha da büyüktür: "evlerimizdekilerden" gibi bir sözcük biçimi derlemde hiç geçmemiş olabilir. Alt sözcük parçalarıyla çalışan yöntemler (fastText, token tabanlı modeller) bunu kısmen hafifletir; bkz. [Sözcük gömme vektörleri](./word-embeddings) ve [Token gömme vektörleri](./token-embeddings).

::: warning Olumsuzluğa dayalı sorgular
"Glutensiz olmayan tarifler" ya da "iade edilemeyen ürünler" gibi sorgularda vektör araması, olumsuzluğu görmezden gelip tam tersi belgeleri getirebilir. Olumsuzluğun belirleyici olduğu sorgularda üst veri filtreleri ("iade_edilebilir = hayır") kullanın; bkz. [Üst veri filtreleme](./metadata-filtering).
:::

::: warning Sayıları ve kodları vektörle aramak
Fiyat aralığı, tarih, sipariş numarası ya da ürün kodu ararken gömme vektörüne güvenmeyin. "SKU-4471" ile "SKU-4417" vektörde neredeyse aynı yere düşebilir. Bu tür alanları ayrı sütunlarda tutun ve tam eşleşme ya da aralık filtresiyle arayın; vektör aramasını metnin anlamı için saklayın. Sözcük tabanlı arama için [Tam metin araması](./full-text-search) konusuna bakın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Anlamsal temsil | semantic representation | Anlamı, bir bilgisayarın karşılaştırabileceği bir biçimde saklamak. |
| Dağıtık temsil | distributed representation | Bir kavramın birçok sayıya dağılmış olarak temsil edilmesi. |
| Dağılımsal hipotez | distributional hypothesis | Benzer bağlamlarda geçen sözcüklerin benzer anlamlı olduğu fikri. |
| Derlem | corpus | Bir yöntemin ya da modelin öğrendiği metinlerin toplamı. |
| Eş geçim vektörü | co-occurrence vector | Bir sözcüğün yanında hangi sözcüklerin kaç kez geçtiğini sayan vektör. |
| İzdüşüm | projection | Bir vektörün belirli bir yön boyunca ne kadar ilerlediği. |
| Bağlama duyarlı gömme | contextual embedding | Aynı sözcüğe içinde geçtiği cümleye göre farklı vektör veren temsil. |
| Olumsuzluk | negation | Bir ifadenin anlamını tersine çeviren yapı ("değil", "-me"). |

## Özet

::: tip Özet
- Sembolik temsil anlamı elle yazılmış ilişkilerle, vektör temsili ise noktaların birbirine göre konumlarıyla saklar.
- Dağılımsal hipotez (Harris 1954, Firth 1957): benzer bağlamlarda geçen sözcüklerin anlamları da benzerdir. Gömme modelleri bu fikri büyük ölçekte uygular.
- Eş geçim sayımı, hiçbir tanım kullanmadan kedi ile köpeği yakın, kedi ile arabayı uzak bulur.
- Vektör yakınlığı eş anlamlılık değildir: zıt anlamlılar aynı bağlamlarda geçtiği için yakın çıkabilir.
- Uzaydaki yönler anlam taşıyabilir; bir yön boyunca izdüşüm, sözcükleri o özelliğe göre sıralar. Aynı yönler toplumsal önyargıları da taşır (Bolukbasi ve arkadaşları, 2016).
- Bağlama duyarlı modeller aynı sözcüğe her cümlede farklı vektör verir.
- Olumsuzluk, sayılar ve nadir sözcükler vektör temsillerinin zayıf noktalarıdır (NevIR, 2023). Bu durumlar için filtreler, tam metin araması ve yeniden sıralama kullanın.
:::

## Kaynaklar

- [Wikipedia: Distributional semantics](https://en.wikipedia.org/wiki/Distributional_semantics)
- [Wikipedia: John Rupert Firth](https://en.wikipedia.org/wiki/John_Rupert_Firth)
- [Bolukbasi ve arkadaşları (2016): Man is to Computer Programmer as Woman is to Homemaker? Debiasing Word Embeddings (arXiv)](https://arxiv.org/abs/1607.06520)
- [Ethayarajh (2019): How Contextual are Contextualized Word Representations? (arXiv)](https://arxiv.org/abs/1909.00512)
- [Weller ve arkadaşları (2023): NevIR: Negation in Neural Information Retrieval (arXiv)](https://arxiv.org/abs/2305.07614)
