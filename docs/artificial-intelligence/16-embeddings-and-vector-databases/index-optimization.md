---
title: İndeks iyileştirme (Index Optimization)
description: Vektör indekslerini ayarlamak; duyarlılık, gecikme, bellek ve kurulum maliyeti arasındaki denge, HNSW, IVF ve PQ'nun ayar düğmeleri, kurulum ve sorgu ayarlarının farkı, kendi verinizle ölçme yöntemi, ayar ve test sorgularını ayırmak, Python ile parametre taraması ve en ucuz uygun ayarı seçmek, kurulum maliyetinin geri ödenmesi, nicemleme ve yeniden skorlama, tuzaklar.
---

# İndeks iyileştirme (Index Optimization)

Her yaklaşık arama indeksinin birkaç ayar düğmesi vardır ve bu düğmeler aynı anda birden fazla şeyi değiştirir: duyarlılığı, gecikmeyi, belleği ve indeksi kurma süresini. "En iyi ayar" diye tek bir şey yoktur; sizin verinize, sorgularınıza ve hedeflerinize göre en iyi ayar vardır. Bu sayfada düğmeleri tanıyacak, onları ölçerek ayarlamanın yöntemini öğrenecek ve standart kütüphaneyle küçük bir parametre taraması yapacaksınız.

::: info Bu konuda
- Dört hedef arasındaki denge
- Ayar düğmeleri: kurulumda sabitlenenler ve her sorguda değişebilenler
- Ölçme yöntemi: kesin sonuçlar, ayar ve test sorguları
- Python ile parametre taraması ve en ucuz uygun ayarı seçmek
- Kurulum maliyeti ne zaman geri ödenir?
- Nicemleme ve yeniden skorlama
- Tuzaklar
:::

## Dört hedef, tek denge

Bir vektör indeksini ayarlarken genellikle dört şeyi birlikte gözetirsiniz:

1. **Duyarlılık (recall):** Gerçek en yakın komşuların ne kadarının bulunduğu. Ölçümü [İndeks duyarlılığı](./index-recall) konusunda.
2. **Gecikme ve verim (latency, throughput):** Bir sorgunun ne kadar sürdüğü ve saniyede kaç sorgu karşılanabildiği. Ölçümü [İndeks gecikmesi](./index-latency) konusunda.
3. **Bellek:** İndeksin RAM'de ne kadar yer tuttuğu.
4. **Kurulum ve güncelleme maliyeti:** İndeksi kurmanın, eğitmenin ve yeni vektör eklemenin süresi.

Bu dördü birbirine bağlıdır. Duyarlılığı artıran hemen her ayar gecikmeyi ya da belleği artırır. Belleği azaltan nicemleme duyarlılığı düşürür. Kurulumda daha çok emek harcamak (daha büyük M ya da nlist) sorguları hızlandırabilir. İyileştirme, bu dengede sizin için doğru noktayı bulmaktır.

Doğru nokta uygulamaya göre değişir. Bir sohbet uygulamasının belge getirme adımında, ilk 10 sonucun 9'unun doğru olması çoğu zaman yeterlidir ve gecikme önemlidir. Bir hukuk ya da tıp arşivinde ise kaçan bir belge pahalıya patlayabilir ve daha yüksek duyarlılık için daha yavaş arama kabul edilebilir.

::: tip Akılda tutun
İndeks ayarı dört hedefi dengeler: duyarlılık, gecikme ve verim, bellek, kurulum maliyeti. Önce hangisinin sınır, hangisinin hedef olduğunu yazın.
:::

## Ayar düğmeleri

Bu bölümdeki üç indeks ailesinin başlıca düğmeleri şunlardır:

| İndeks | Düğme | Ne zaman verilir? | Artırınca |
| --- | --- | --- | --- |
| [HNSW](./hnsw) | M | Kurulumda | Duyarlılık (özellikle yüksek boyutta) ve bellek artar, kurulum yavaşlar |
| HNSW | efConstruction | Kurulumda | Çizge kalitesi artar, kurulum yavaşlar; bir noktadan sonra kazanç durur |
| HNSW | efSearch | Her sorguda | Duyarlılık ve gecikme artar |
| [IVF](./ivf) | nlist | Kurulumda (eğitim) | Listeler kısalır; aynı nprobe ile duyarlılık düşer, eğitim pahalılaşır |
| IVF | nprobe | Her sorguda | Duyarlılık ve gecikme artar |
| [PQ](./product-quantization) | m, nbits | Kurulumda (eğitim) | Kod uzar; duyarlılık ve bellek artar |
| PQ, nicemleme | Yeniden skorlanan aday sayısı | Her sorguda | Duyarlılık artar; özgün vektör okuması ve gecikme artar |

En önemli ayrım, düğmenin ne zaman verildiğidir. Kurulumda verilen bir düğmeyi değiştirmek, indeksi yeniden kurmak (IVF ve PQ'da yeniden eğitmek) demektir; büyük bir koleksiyonda saatler sürebilir. Sorguda verilen düğmeler ise her istekte değişebilir ve birkaç dakikada taranabilir.

<VecIndexOptKnobsDiagram />

Bu yüzden pratik bir sıra vardır: kurulum düğmelerini veri boyuna, belleğe ve kaynakların önerilerine göre kaba seçin, sonra sorgu düğmelerini hedef duyarlılığa göre ince ayarlayın. Kurulum düğmesini ancak sorgu düğmeleri hedefe ulaştıramıyorsa ya da ulaşmak çok pahalıysa değiştirin.

Kaynakların başlangıç önerileri:

- **HNSW:** Makale M için 5 ile 48 arasını önerir. hnswlib belgeleri (2026) çoğu kullanım için 12 ile 48 arasını önerir ve M değiştiğinde diğer parametrelerin de güncellenmesi gerektiğini, kabaca `M × ef_construction` çarpımının sabit tutulabileceğini yazar. Aynı belgeler efConstruction'ın yeterli olup olmadığını anlamak için bir test önerir: `ef = ef_construction` iken M en yakın komşu araması yapın; duyarlılık 0,9'un altındaysa iyileştirme payı vardır.
- **IVF:** FAISS'in indeks seçme rehberi (2026) bir milyondan az vektör için nlist'i `4 × √N` ile `16 × √N` arasında, eğitim için merkez başına 30 ile 256 vektör önerir.
- **PQ:** FAISS rehberi m'nin tipik olarak 64 ya da daha az olduğunu yazar; boyut m'ye tam bölünmelidir.

## Ölçmeden ayar olmaz

Aynı ayarın farklı verilerde çok farklı sonuç verdiğini bu bölümün diğer sayfalarında gördünüz. FAISS'in `IVF256,PQ16,RFlat` indeksi öbekli 64 boyutlu veride nprobe = 1 ve yeniden skorlamayla 0,995 duyarlılığa ulaştı; aynı indeks öbeksiz rastgele veride nprobe = 64 ile bile 0,757'de kaldı ([IVF-PQ indeksi](./ivf-pq)). Bu yüzden başka birinin ayarını ya da bir kıyaslama tablosundaki sayıyı kendi sisteminiz için doğru kabul etmeyin.

Ölçmenin yöntemi şudur:

1. **Temsil edici sorgular toplayın.** Gerçek kullanıcı sorgularından (gizlilik kurallarına uyarak) ya da onlara benzeyen sorgulardan birkaç yüz ile birkaç bin arası bir örnek seçin. Sorguları belgelerin kendisinden üretmeyin; sorgu vektörleri belge vektörlerinden farklı bir bölgede durabilir.
2. **Kesin sonuçları hesaplayın.** Her sorgu için gerçek k en yakın komşuyu kaba kuvvetle bulun ([Kesin en yakın komşu araması](./exact-nearest-neighbor-search)). Bu, temel gerçektir (**ground truth**).
3. **Sorguları ikiye ayırın.** Bir ayar kümesi (**tuning set**) ve bir test kümesi (**test set**). Ayarları yalnızca ayar kümesine bakarak seçin.
4. **Taramayı yapın.** Her aday ayar için duyarlılığı, gecikmeyi (ya da bir maliyet ölçüsünü) ve belleği kaydedin.
5. **Hedefe göre seçin.** Örneğin "duyarlılık@10 en az 0,95 olsun, bunu sağlayanların en ucuzu".
6. **Test kümesinde doğrulayın.** Seçilen ayarın test kümesindeki sonucu, raporlayacağınız gerçek sonuçtur.

3. ve 6. adımlar, makine öğrenmesindeki eğitim ve test ayrımının aynısıdır. Ayarı ve raporu aynı sorgularla yaparsanız, ayar o sorgulara uyar ve raporladığınız sayı iyimser çıkar.

## Python ile parametre taraması

Aşağıdaki kod, [IVF indeksi](./ivf) sayfasındaki IVF'yi üç farklı nlist ile kurar ve her birini beş farklı nprobe ile ölçer. 4 boyutlu 4.000 rastgele vektör ve iki ayrı 100'lük sorgu kümesi kullanır: biri ayar, biri test için. Gerçek gömme vektörleri yüzlerce boyutludur; sayıları küçük tuttuk ki tarama birkaç saniyede bitsin. Maliyet ölçüsü yine sorgu başına uzaklık hesabıdır. Bloklar aynı dosyada art arda çalıştırılmalıdır.

İlk blok yardımcı fonksiyonları tanımlar. `ivf_kur` bir indeks kurar ve (merkezler, listeler) çifti döndürür; `olc` bir indeksin belirli bir nprobe ile duyarlılığını ve sorgu başına maliyetini ölçer.

```python
import math
import random

random.seed(21)
BOYUT = 4
noktalar = [[random.random() for _ in range(BOYUT)] for _ in range(4000)]
ayar_sorgulari = [[random.random() for _ in range(BOYUT)] for _ in range(100)]
test_sorgulari = [[random.random() for _ in range(BOYUT)] for _ in range(100)]

sayac = 0


def uzaklik(a, b):
    global sayac
    sayac += 1
    return math.dist(a, b)


def en_yakin_merkez(v, merkezler):
    return min(range(len(merkezler)), key=lambda c: uzaklik(v, merkezler[c]))


def k_ortalamalar(veriler, k, tur=10):
    merkezler = [list(v) for v in random.sample(veriler, k)]
    for _ in range(tur):
        gruplar = [[] for _ in range(k)]
        for v in veriler:
            gruplar[en_yakin_merkez(v, merkezler)].append(v)
        for c, grup in enumerate(gruplar):
            if grup:
                merkezler[c] = [sum(x) / len(grup) for x in zip(*grup)]
    return merkezler


def ivf_kur(nlist):
    merkezler = k_ortalamalar(random.sample(noktalar, 2000), nlist)
    listeler = [[] for _ in range(nlist)]
    for i, v in enumerate(noktalar):
        listeler[en_yakin_merkez(v, merkezler)].append(i)
    return merkezler, listeler


def ivf_ara(indeks, sorgu, k, nprobe):
    merkezler, listeler = indeks
    sirali = sorted(range(len(merkezler)), key=lambda c: uzaklik(sorgu, merkezler[c]))
    adaylar = [(uzaklik(sorgu, noktalar[i]), i) for c in sirali[:nprobe] for i in listeler[c]]
    return [i for _, i in sorted(adaylar)[:k]]


def gercek_komsular(sorgu_kumesi):
    return [set(sorted(range(len(noktalar)), key=lambda i: math.dist(s, noktalar[i]))[:10])
            for s in sorgu_kumesi]


def olc(indeks, sorgu_kumesi, dogru, nprobe):
    global sayac
    sayac = 0
    bulunan = sum(len(set(ivf_ara(indeks, s, 10, nprobe)) & g) for s, g in zip(sorgu_kumesi, dogru))
    return bulunan / (10 * len(sorgu_kumesi)), sayac / len(sorgu_kumesi)
```

İkinci blok taramayı yapar. Her nlist için indeksi bir kez kurar ve kurulumun uzaklık hesabını kaydeder; sonra nprobe'u değiştirerek yalnızca ayar sorgularıyla ölçer:

```python
ayar_dogru = gercek_komsular(ayar_sorgulari)
sonuclar = []
print("nlist  inşa(bin)  nprobe  duyarlılık@10  uzaklık/sorgu")
for nlist in [16, 64, 256]:
    sayac = 0
    indeks = ivf_kur(nlist)
    insa = sayac
    for nprobe in [1, 2, 4, 8, 16]:
        duyarlilik, maliyet = olc(indeks, ayar_sorgulari, ayar_dogru, nprobe)
        sonuclar.append((nlist, nprobe, duyarlilik, maliyet, indeks))
        print(f"{nlist:>5}  {insa // 1000:>9}  {nprobe:>6}  {duyarlilik:>13.3f}  {maliyet:>13.0f}")
```

```text
nlist  inşa(bin)  nprobe  duyarlılık@10  uzaklık/sorgu
   16        384       1          0.794            268
   16        384       2          0.956            505
   16        384       4          0.998            991
   16        384       8          1.000           1993
   16        384      16          1.000           4016
   64       1536       1          0.678            131
   64       1536       2          0.873            193
   64       1536       4          0.969            313
   64       1536       8          0.999            569
   64       1536      16          1.000           1065
  256       6144       1          0.480            273
  256       6144       2          0.708            289
  256       6144       4          0.896            322
  256       6144       8          0.980            387
  256       6144      16          1.000            514
```

Tablo, düğmelerin birlikte nasıl çalıştığını gösteriyor:

- **Aynı nprobe ile nlist büyüdükçe duyarlılık düşüyor.** nprobe = 1 iken nlist = 16'da 0,794, nlist = 256'da 0,480. Hücreler küçüldükçe gerçek komşuların bakılmayan hücrelere düşme olasılığı artıyor.
- **nlist = 16 pahalı.** Listeler uzun (her birinde yaklaşık 250 vektör), her hücre taraması çok uzaklık hesabı istiyor. 0,95'i geçmek için 505 hesap gerekiyor.
- **nlist = 256'nın sabit bir maliyeti var.** Her sorgu önce 256 merkezle karşılaştırılıyor; nprobe = 1'de bile maliyet 273. Bu küçük veri için merkez sayısı fazla.
- **nlist = 64 dengeli.** √4.000 ≈ 63 olduğu için IVF sayfasındaki kaba kuralın tahmin ettiği yerde.

<VecIndexOptSweepDiagram />

Üçüncü blok, 0,95 hedefini sağlayan en ucuz ayarı seçer ve onu daha önce hiç kullanılmamış test sorgularıyla doğrular:

```python
HEDEF = 0.95
uygunlar = [s for s in sonuclar if s[2] >= HEDEF]
nlist, nprobe, duyarlilik, maliyet, indeks = min(uygunlar, key=lambda s: s[3])
print(f"seçilen: nlist={nlist}, nprobe={nprobe} (ayar kümesinde {duyarlilik:.3f}, {maliyet:.0f} uzaklık)")

test_duyarlilik, test_maliyet = olc(indeks, test_sorgulari, gercek_komsular(test_sorgulari), nprobe)
print(f"test kümesinde: duyarlılık@10={test_duyarlilik:.3f}, {test_maliyet:.0f} uzaklık")
```

```text
seçilen: nlist=64, nprobe=4 (ayar kümesinde 0.969, 313 uzaklık)
test kümesinde: duyarlılık@10=0.968, 324 uzaklık
```

Hedefi sağlayan dokuz ayar arasından en az uzaklık hesaplayanı seçildi: nlist = 64, nprobe = 4. Test kümesindeki sonuç (0,968) ayar kümesindekine (0,969) çok yakın. Bu iyi bir işarettir: seçim yalnızca ayar sorgularına özgü bir şans değil. Gerçek sistemlerde fark daha büyük çıkabilir; özellikle sorgu sayısı azsa ya da ayar sorguları gerçek sorgulara benzemiyorsa.

::: tip Akılda tutun
Önce bir hedef koyun (örneğin duyarlılık@10 ≥ 0,95), sonra hedefi sağlayan en ucuz ayarı seçin ve sonucu ayardan bağımsız sorgularla doğrulayın.
:::

## Kurulum maliyeti ne zaman geri ödenir?

Tablonun "inşa" sütunu çoğu zaman unutulur. nlist = 256 ile indeksi kurmak 6,1 milyon uzaklık hesabı sürdü; nlist = 64 ile 1,5 milyon. Bu maliyet bir kez ödenir ve sonra her sorguda kazanılan hesaplarla geri alınır.

Elle hesaplayalım. Kaba kuvvet her sorguda 4.000 uzaklık hesaplar. Seçilen ayar 313 hesaplar. Her sorgu `4.000 − 313 = 3.687` hesap kazandırır. Kurulum 1.536.000 hesap sürdü:

```text
1.536.000 / 3.687 ≈ 417 sorgu
```

Yani indeks, yaklaşık 417 sorgudan sonra kendini geri öder. Bundan az sorgu yapacaksanız kaba kuvvet daha ucuzdur. FAISS'in indeks seçme rehberi (2026) de aynı şeyi söyler: yalnızca birkaç bin arama yapacaksanız indeks kurma süresi telafi edilmez ve doğrudan hesap en verimli seçenektir.

Gerçek sistemlerde kurulum maliyeti başka biçimlerde de karşınıza çıkar: yeni vektörlerin eklenme süresi, IVF ve PQ'nun yeniden eğitimi, HNSW'nin düzenli yeniden kurulumu. Veri sık değişiyorsa, kurulumu ucuz ama sorgusu biraz pahalı bir ayar toplamda daha iyi olabilir.

## Nicemleme ve yeniden skorlama

Bellek sınırdaysa vektörleri sıkıştırmak gerekir: skaler ya da ikili nicemleme ([Vektör nicemleme](./vector-quantization)) veya çarpım nicemleme ([Çarpım nicemleme](./product-quantization)). Sıkıştırma duyarlılığı düşürür; bunu geri kazanmanın standart yolu yeniden skorlamadır: sıkıştırılmış kodlarla k'dan fazla aday toplanır, sonra yalnızca bu adaylar özgün vektörlerle yeniden sıralanır.

Bu, ayar listesine yeni bir düğme ekler: yeniden skorlanan aday sayısı. Çarpım nicemleme sayfasındaki deneyde yalnızca kodlarla duyarlılık@10 = 0,550 iken 50 aday yeniden skorlanınca 0,960, 100 aday yeniden skorlanınca 0,995 oldu. IVF-PQ sayfasındaki deney ise bu düğmenin nprobe ile birlikte ayarlanması gerektiğini gösterdi: nprobe düşükken yeniden skorlama gerçek komşuları geri getiremez.

Yeniden skorlama, özgün vektörlerin okunmasını gerektirir. Vektörler diskteyse aday sayısı doğrudan disk okuması demektir. Bu yüzden aday sayısını duyarlılıkla birlikte gecikmeye bakarak seçin.

## Tuzaklar

::: warning Ayarı test sorgularıyla yapmak
Ayarı ve raporu aynı sorgularla yaparsanız, seçtiğiniz ayar o sorgulara uyar ve raporladığınız duyarlılık gerçekte göreceğinizden yüksek çıkar. Sorguları baştan ikiye ayırın; test kümesine yalnızca son kontrolde bakın.
:::

::: warning Yalnızca ortalamaya bakmak
Ortalama duyarlılık 0,95 iken bazı sorgular 0,5'te kalabilir. Bu sorgular rastgele değilse (örneğin hep belirli bir dil ya da konu), bir kullanıcı grubu sürekli kötü sonuç alır. Sorgu başına duyarlılığın dağılımına ve en kötü sorgulara da bakın; yöntemi [İndeks duyarlılığı](./index-recall) konusunda.
:::

::: warning Filtreler duyarlılığı değiştirir
Birçok gerçek arama bir üst veri filtresiyle birlikte yapılır: "yalnızca bu kullanıcının belgeleri", "yalnızca 2025'ten sonra". Filtre, indeksin bulduğu adayların bir kısmını eler ve aynı ayarla duyarlılık düşebilir. Ayarlarınızı filtresiz sorgularla yaptıysanız filtreli sorgularla yeniden ölçün. Filtrelemenin indekslerle ilişkisi [Üst veri filtreleme](./metadata-filtering) konusundadır.
:::

::: warning Veri büyüyünce ayar eskir
Bugün 0,95 veren efSearch ya da nprobe, koleksiyon on kat büyüyünce daha düşük duyarlılık verebilir; IVF'nin merkezleri de eski dağılımı yansıtmaya başlar. Ölçümü bir kerelik değil, düzenli bir iş olarak planlayın: aynı sorgu kümesini belirli aralıklarla yeniden çalıştırın.
:::

::: danger Gerçek sorguları ölçüm için saklarken
Ölçüm kümesi için gerçek kullanıcı sorgularını saklamak, kişisel verileri saklamak anlamına gelebilir. Sorgulardaki kişisel bilgileri ayıklayın, saklama süresini sınırlayın, erişimi kısıtlayın ve kullandığınız verinin kullanıcı sözleşmenize ve geçerli mevzuata (örneğin KVKK, GDPR) uygun olduğundan emin olun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Ayar düğmesi | Parameter, knob | İndeksin davranışını değiştiren bir ayar. |
| Parametre taraması | Parameter sweep | Ayarların birçok değerini sistemli olarak deneyip ölçmek. |
| Temel gerçek | Ground truth | Kesin aramayla bulunan gerçek en yakın komşular. |
| Ayar kümesi | Tuning set | Ayar seçmek için kullanılan sorgular. |
| Test kümesi | Test set | Seçilen ayarı bağımsız olarak doğrulamak için ayrılan sorgular. |
| Yeniden skorlama | Rescoring | Sıkıştırılmış kodlarla bulunan adayları özgün vektörlerle yeniden sıralamak. |
| Verim | Throughput | Saniyede karşılanan sorgu sayısı. |

## Özet

::: tip Özet
- İndeks ayarı dört hedefi dengeler: duyarlılık, gecikme ve verim, bellek, kurulum maliyeti. Duyarlılığı artıran hemen her ayar başka bir maliyeti artırır.
- Kurulum düğmeleri (M, efConstruction, nlist, m, nbits) değiştirilince indeks yeniden kurulur; sorgu düğmeleri (efSearch, nprobe, yeniden skorlanan aday sayısı) her istekte değişebilir. Önce kurulumu kaba seçin, sonra sorgu düğmelerini tarayın.
- Ölçme yöntemi: temsil edici sorgular, kesin sonuçlar, ayrı ayar ve test kümeleri, hedefe göre en ucuz ayar.
- Python taramasında 0,95 hedefini sağlayan en ucuz ayar nlist = 64, nprobe = 4 oldu (313 uzaklık); test kümesinde 0,968 duyarlılık verdi.
- Kurulum maliyeti sorgularla geri ödenir: örnekte yaklaşık 417 sorgu. Az sorgu yapılacaksa kaba kuvvet daha ucuzdur.
- Nicemleme belleği azaltır, yeniden skorlama duyarlılığı geri getirir; aday sayısı nprobe ile birlikte ayarlanmalıdır.
- Ortalamaya, filtresiz ölçümlere ve bir kerelik ayara güvenmeyin; ölçümü düzenli tekrarlayın.
:::

## Kaynaklar

- [FAISS wiki: Guidelines to choose an index](https://github.com/facebookresearch/faiss/wiki/Guidelines-to-choose-an-index)
- [FAISS wiki: Faiss indexes](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes)
- [hnswlib: HNSW algorithm parameters (ALGO_PARAMS.md)](https://github.com/nmslib/hnswlib/blob/master/ALGO_PARAMS.md)
- [Malkov ve Yashunin (2016–2018): Efficient and robust approximate nearest neighbor search using Hierarchical Navigable Small World graphs (arXiv)](https://arxiv.org/abs/1603.09320)
