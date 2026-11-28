---
title: IVF indeksi (Inverted File Index)
description: IVF indeksinin fikri; k-ortalamalar kümelemesi adım adım ve standart kütüphaneyle, Voronoi hücreleri ve ters listeler, nlist ve nprobe, sınır sorunu, Python ile duyarlılık ve uzaklık hesabı ölçümü, eğitim örneğinin boyu, liste dengesizliği, veri değişince yeniden eğitim, FAISS'teki karşılıkları ve tuzaklar.
---

# IVF indeksi (Inverted File Index)

IVF, vektörleri önce kümelere ayırır, sonra her sorguda yalnızca sorguya yakın birkaç kümeye bakar. Bir kütüphanede bütün rafları taramak yerine, aradığınız kitabın konusuna ait birkaç rafa bakmaya benzer. Bu sayfada kümelemeyi sıfırdan yazacak, nlist ve nprobe ayarlarının duyarlılığı ve maliyeti nasıl değiştirdiğini ölçecek ve veri değişince IVF'nin neden yeniden eğitilmesi gerektiğini göreceksiniz.

::: info Bu konuda
- IVF'nin fikri: kümeler, merkezler ve ters listeler
- k-ortalamalar kümelemesi elle ve Python ile
- nlist ve nprobe: kaç hücre, kaçına bakılır?
- Sınır sorunu: gerçek komşu komşu hücrede
- Eğitim örneği, liste dengesizliği ve yeniden eğitim
- FAISS'teki karşılıklar ve tuzaklar
:::

## Fikir: önce kaba bir seçim, sonra dar bir tarama

Bir sorguya en yakın vektörleri bulmanın kesin yolu, bütün vektörlere bakmaktır ([Kesin en yakın komşu araması](./exact-nearest-neighbor-search)). Bir milyon vektörde bu, her sorguda bir milyon uzaklık hesabıdır. IVF bu işi iki aşamaya böler:

1. **Kurulumda:** Vektörler `nlist` adet kümeye ayrılır. Her kümenin bir merkezi (**centroid**) vardır: o kümedeki vektörlerin ortalaması. Her vektör, kendisine en yakın merkezin listesine yazılır.
2. **Aramada:** Sorgu önce yalnızca `nlist` merkeze karşılaştırılır. Sorguya en yakın `nprobe` merkez seçilir ve yalnızca bu merkezlerin listelerindeki vektörler taranır.

Her merkezin "bölgesi", o merkeze diğer bütün merkezlerden daha yakın olan noktaların kümesidir. Bu bölgelere Voronoi hücresi (**Voronoi cell**) denir. Düzlemde bu hücreler, aşağıdaki şekildeki gibi çokgenlerdir.

<VecIvfVoronoiDiagram />

"Ters indeks" adı metin aramasından gelir. Metin aramasında her sözcük için o sözcüğü içeren belgelerin listesi tutulur; bu yapı [Tam metin araması](./full-text-search) konusunda anlatılıyor. IVF'de "sözcük" yerine merkez vardır: her merkez için, o merkeze atanmış vektörlerin listesi tutulur. Jégou, Douze ve Schmid'in 2011 tarihli çarpım nicemleme makalesi de bu yapıyı, görüntü aramasındaki "Video Google" yaklaşımına (2003) dayandırır. Bu listelere ters liste (**inverted list**) denir.

Maliyeti kabaca hesaplayalım. N vektör nlist kümeye eşit dağılmışsa her listede yaklaşık `N / nlist` vektör vardır. Bir sorgu şu kadar uzaklık hesaplar:

```text
maliyet ≈ nlist (merkezler) + nprobe × N / nlist (listeler)
```

N = 1.000.000, nlist = 1.000 ve nprobe = 10 için: 1.000 + 10 × 1.000 = 11.000 uzaklık. Kaba kuvvetin yaklaşık 90'da biri. Bedeli, gerçek komşulardan bazılarının bakılmayan hücrelerde kalabilmesidir.

::: tip Akılda tutun
IVF, sorguyu önce merkezlerle karşılaştırır, sonra yalnızca en yakın nprobe hücrenin listesini tarar. Taranan hücre oranı kabaca nprobe / nlist'tir.
:::

## k-ortalamalar: merkezleri bulmak

Merkezleri bulmak için en çok kullanılan yöntem k-ortalamalar (**k-means**) kümelemesidir. Makine öğrenmesi bölümünde (Bölüm 4) ayrıntılı anlatılacak; burada IVF için gereken kadarını görelim. Algoritma şöyle çalışır:

1. Veriden rastgele k vektör seçin ve bunları ilk merkezler yapın.
2. **Atama adımı:** Her vektörü kendisine en yakın merkezin grubuna koyun.
3. **Güncelleme adımı:** Her merkezi, grubundaki vektörlerin ortalamasıyla değiştirin.
4. 2. ve 3. adımları belirli sayıda tekrarlayın ya da merkezler artık değişmeyene kadar sürdürün.

Tek boyutta küçük bir örnekle elle izleyelim. Veri: 1, 2, 3, 10, 11, 12. k = 2 ve ilk merkezler 1 ile 2 olsun.

- **Tur 1, atama:** 1, merkez 1'e en yakın. 2, 3, 10, 11 ve 12 ise merkez 2'ye daha yakın. Gruplar: {1} ve {2, 3, 10, 11, 12}.
- **Tur 1, güncelleme:** Merkezler 1 ve (2 + 3 + 10 + 11 + 12) / 5 = 38 / 5 = 7,6 olur.
- **Tur 2, atama:** 1, 2 ve 3, merkez 1'e daha yakın (örneğin 3 için uzaklıklar 2 ve 4,6). 10, 11 ve 12 ise 7,6'ya daha yakın. Gruplar: {1, 2, 3} ve {10, 11, 12}.
- **Tur 2, güncelleme:** Merkezler 2 ve 11 olur.
- **Tur 3:** Gruplar değişmez, merkezler de değişmez. Algoritma durur.

İki tur sonunda merkezler verinin iki doğal öbeğinin ortasına yerleşti. Gerçek veride k-ortalamalar her zaman en iyi kümelemeyi bulmaz; sonuç ilk merkezlerin seçimine bağlıdır. IVF için bu genellikle sorun olmaz, çünkü amaç kusursuz kümeler değil, veriyi kabaca eşit parçalara bölmektir.

## Python ile IVF

Aşağıdaki kod, 4 boyutlu 4.000 rastgele vektörden bir IVF indeksi kurar. Gerçek gömme vektörleri yüzlerce boyutludur; küçük boyut, kodun hızlı çalışması ve sonuçların okunabilmesi içindir. Yine süreyi değil uzaklık hesabı sayısını ölçüyoruz. Bloklar aynı dosyada art arda çalıştırılmalıdır.

İlk blok veriyi üretir, k-ortalamaları yazar ve indeksi kurar. Merkezleri bütün veriden değil, rastgele seçilmiş 2.000 vektörlük bir eğitim örneğinden öğreniyoruz; gerçek sistemler de böyle yapar.

```python
import math
import random

random.seed(3)
BOYUT = 4
noktalar = [[random.random() for _ in range(BOYUT)] for _ in range(4000)]
sorgular = [[random.random() for _ in range(BOYUT)] for _ in range(200)]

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
        for v in veriler:  # atama adımı
            gruplar[en_yakin_merkez(v, merkezler)].append(v)
        for c, grup in enumerate(gruplar):  # güncelleme adımı
            if grup:
                merkezler[c] = [sum(x) / len(grup) for x in zip(*grup)]
    return merkezler


NLIST = 64
egitim = random.sample(noktalar, 2000)
merkezler = k_ortalamalar(egitim, NLIST)
print("eğitim:", sayac, "uzaklık hesabı")

listeler = [[] for _ in range(NLIST)]
hucresi = []
for i, v in enumerate(noktalar):
    c = en_yakin_merkez(v, merkezler)
    listeler[c].append(i)
    hucresi.append(c)
boylar = sorted(len(l) for l in listeler)
print("liste boyları: en küçük", boylar[0], "ortanca", boylar[NLIST // 2], "en büyük", boylar[-1])
```

```text
eğitim: 1280000 uzaklık hesabı
liste boyları: en küçük 24 ortanca 65 en büyük 86
```

`k_ortalamalar`, yukarıdaki dört adımın birebir karşılığıdır. `zip(*grup)` bir grubun vektörlerini boyut boyut gruplar; böylece her boyutun ortalaması ayrı ayrı alınır. Bir grup boş kalırsa merkezi değiştirilmez.

Eğitim maliyetini elle doğrulayabilirsiniz: 10 tur × 2.000 vektör × 64 merkez = 1.280.000 uzaklık hesabı. Liste boyları 24 ile 86 arasında değişiyor; ortalama 4.000 / 64 = 62,5'tir. Listeler hiçbir zaman tam eşit olmaz, bu yüzden "nprobe / nlist kadarı taranır" tahmini kabadır.

İkinci blok aramayı yazar ve nprobe'u artırarak ölçer:

```python
def ivf_ara(sorgu, k, nprobe):
    sirali = sorted(range(NLIST), key=lambda c: uzaklik(sorgu, merkezler[c]))
    adaylar = []
    for c in sirali[:nprobe]:
        for i in listeler[c]:
            adaylar.append((uzaklik(sorgu, noktalar[i]), i))
    adaylar.sort()
    return [i for _, i in adaylar[:k]]


dogru_komsular = []
for s in sorgular:
    sirali = sorted(range(len(noktalar)), key=lambda i: math.dist(s, noktalar[i]))
    dogru_komsular.append(sirali[:10])

for nprobe in [1, 2, 4, 8, 16]:
    sayac = 0
    bulunan = 0
    for s, gercek in zip(sorgular, dogru_komsular):
        bulunan += len(set(ivf_ara(s, 10, nprobe)) & set(gercek))
    print(f"nprobe={nprobe:<2} duyarlılık@10={bulunan / (10 * len(sorgular)):.3f}  "
          f"sorgu başına uzaklık hesabı={sayac / len(sorgular):.0f}")
```

```text
nprobe=1  duyarlılık@10=0.648  sorgu başına uzaklık hesabı=129
nprobe=2  duyarlılık@10=0.861  sorgu başına uzaklık hesabı=192
nprobe=4  duyarlılık@10=0.975  sorgu başına uzaklık hesabı=319
nprobe=8  duyarlılık@10=1.000  sorgu başına uzaklık hesabı=572
nprobe=16 duyarlılık@10=1.000  sorgu başına uzaklık hesabı=1079
```

`ivf_ara` önce 64 merkezin hepsine uzaklık hesaplar ve sıralar. Sonra en yakın `nprobe` merkezin listelerindeki vektörleri tek tek ölçer ve en yakın k tanesini döndürür. Duyarlılık@10, gerçek 10 komşunun ortalama kaçının bulunduğudur ([İndeks duyarlılığı](./index-recall)).

Tablo, IVF'nin tek ayar düğmesini gösteriyor. nprobe = 1 iken her sorgu 64 merkez ve yaklaşık 65 vektör, toplam 129 uzaklık hesaplıyor, ama gerçek komşuların yalnızca %64,8'ini buluyor. nprobe = 4 ile 319 hesapla %97,5'e, nprobe = 8 ile 572 hesapla %100'e ulaşılıyor. Kaba kuvvet her sorguda 4.000 hesap yapardı. nprobe = nlist olsaydı bütün listeler taranır ve sonuç kaba kuvvetle aynı olurdu, ama merkezler yüzünden ondan biraz daha pahalı olurdu.

::: tip Akılda tutun
nprobe, IVF'nin sorgu sırasındaki tek düğmesidir: artırınca duyarlılık ve maliyet birlikte artar. nprobe = nlist kaba kuvvete eşittir.
:::

## Sınır sorunu: komşunuz yan hücrede olabilir

nprobe = 1 iken neden bu kadar çok komşu kaçtı? Çünkü sorgu bir hücrenin kenarına yakınsa, ona en yakın vektörlerin bir kısmı sınırın öbür tarafında, yani komşu hücrede durur. Voronoi şeklinde de sorgunun gerçek en yakın komşusu, sorgunun kendi hücresinde değil, hemen yandaki hücrededir.

Bunun ne kadar sık olduğunu ölçelim. Aşağıdaki blok, her sorgunun gerçek en yakın komşusunun (tek bir komşu) sorgunun kendi hücresinde olup olmadığına bakar:

```python
disarida = 0
for s, gercek in zip(sorgular, dogru_komsular):
    if hucresi[gercek[0]] != en_yakin_merkez(s, merkezler):
        disarida += 1
print(f"en yakın komşusu başka hücrede olan sorgular: {disarida} / {len(sorgular)}")
```

```text
en yakın komşusu başka hücrede olan sorgular: 39 / 200
```

Sorguların yaklaşık beşte birinde (39 / 200 = %19,5) en yakın komşu bile başka bir hücrede. 10 komşu arandığında, komşuların bir kısmının sınırın ötesine taşma olasılığı daha da artar. Hücre sayısı arttıkça hücreler küçülür, sınırlar çoğalır ve aynı duyarlılık için daha büyük nprobe gerekir. Boyut arttıkça da sorun büyür: yüksek boyutlu uzayda bir noktanın çok sayıda komşu hücreye yakın olması olağandır.

Çözüm bellidir ama ücretsiz değildir: nprobe'u artırmak. Bu yüzden IVF'de duyarlılık hedefi, "kaç hücreye bakmayı göze alıyorum?" sorusuna dönüşür.

::: warning nprobe = 1 hemen her zaman yetersizdir
FAISS'te nprobe'un varsayılan değeri 1'dir (FAISS 1.16.0, 2026) ve belgeler birkaç değer denemenizi önerir. Bu sayfadaki deneyde nprobe = 1 gerçek komşuların yalnızca %64,8'ini buldu. Bir IVF indeksi kurduğunuzda nprobe'u açıkça ayarlayın ve duyarlılığı kendi verinizde ölçün.
:::

## nlist nasıl seçilir?

nlist büyüdükçe her liste kısalır ve bir hücreyi taramak ucuzlar. Ama sorgu başına karşılaştırılan merkez sayısı (nlist) artar, sınırlar çoğalır ve kümeleme daha pahalı hale gelir. Yukarıdaki maliyet formülünde iki terim dengelendiğinde toplam en küçük olur ve bu `nlist ≈ √N` civarına denk gelir. (√, karekök demektir: √1.000.000 = 1.000, çünkü 1.000 × 1.000 = 1.000.000.)

FAISS belgeleri (2026) bu dengeyi biraz farklı kurar: listeleri taramak, merkezlerle toplu karşılaştırmadan daha pahalı olduğu için `nlist = C × √N` biçimini ve örnek olarak C = 10 civarını verir. İndeks seçme rehberi ise bir milyondan az vektör için nlist'i `4 × √N` ile `16 × √N` arasında önerir. Bir milyon vektör için bu 4.000 ile 16.000 arası eder. Daha büyük veriler için rehber 65.536, 262.144 ve 1.048.576 gibi değerleri ve merkez atamasını hızlandırmak için merkezlerin üzerine ayrıca bir HNSW kurulmasını önerir.

Bu sayılar başlangıç noktasıdır. Asıl seçim, kendi verinizde ve kendi duyarlılık hedefinizle yapılan bir taramayla olur. Yöntemi [İndeks iyileştirme](./index-optimization) konusunda göreceksiniz.

## Eğitim: merkezler veriden öğrenilir

HNSW'ye vektörleri doğrudan ekleyebilirsiniz. IVF ise önce eğitilmelidir: merkezler bulunmadan hiçbir vektör bir listeye yazılamaz. Eğitim için verinin temsil edici bir örneği gerekir.

FAISS'in indeks seçme rehberi (2026), K merkez için 30 × K ile 256 × K arasında eğitim vektörü kullanmayı önerir (ne kadar çok, o kadar iyi). Örneğin nlist = 4.096 için 122.880 ile 1.048.576 arası vektör. FAISS'in k-ortalamalar uygulaması da merkez başına 39'dan az eğitim noktası olduğunda uyarı verir ve merkez başına 256'dan fazla nokta varsa veriyi örnekleyerek küçültür; varsayılan tur sayısı 25'tir.

Bizim deneyde 64 merkez için 2.000 eğitim vektörü kullandık: merkez başına yaklaşık 31 nokta, önerilen alt sınırın biraz altında. Küçük bir öğretim örneği için kabul edilebilir, gerçek bir indeks için değil.

::: warning Eğitim örneği gerçek veriye benzemelidir
Merkezleri yalnızca Türkçe belgelerle eğitip sonra İngilizce belgeler eklerseniz, ya da yalnızca bir ürün kategorisiyle eğitip sonra bütün kataloğu eklerseniz, yeni vektörler var olan birkaç merkeze yığılır. Eğitim örneğini bütün veriden rastgele seçin; veri sonradan başka türlü vektörler içerecekse onları da örneğe katın.
:::

## Veri değişince: dengesiz listeler ve yeniden eğitim

Eğitimden sonra merkezler sabittir. Yeni vektörler eklendikçe, o anki merkezlerden en yakınının listesine yazılır. Yeni veri eskisine benziyorsa sorun yoktur. Ama veri başka bir bölgede yoğunlaşırsa, örneğin yeni bir ürün kategorisi ya da yeni bir dildeki belgeler eklenirse, bu vektörlerin hepsi birkaç merkeze düşer.

Aşağıdaki blok bunu canlandırır. Uzayın küçük bir köşesinde (her boyutta 0 ile 0,3 arası) 4.000 yeni vektör üretir, onları eski merkezlerle indekse ekler ve o köşeden gelen sorguları nprobe = 4 ile arar. Sonra merkezleri yeniden eğitir ve aynı ölçümü tekrarlar.

```python
def kose_noktasi():
    return [random.random() * 0.3 for _ in range(BOYUT)]


for _ in range(4000):
    v = kose_noktasi()
    noktalar.append(v)
    c = en_yakin_merkez(v, merkezler)
    listeler[c].append(len(noktalar) - 1)
print("yeni liste boyları: en büyük", max(len(l) for l in listeler))

kose_sorgulari = [kose_noktasi() for _ in range(100)]


def kose_olc(baslik):
    global sayac
    sayac = 0
    bulunan = 0
    for s in kose_sorgulari:
        gercek = sorted(range(len(noktalar)), key=lambda i: math.dist(s, noktalar[i]))[:10]
        bulunan += len(set(ivf_ara(s, 10, 4)) & set(gercek))
    print(f"{baslik}: duyarlılık@10={bulunan / 1000:.3f}  "
          f"sorgu başına uzaklık hesabı={sayac / len(kose_sorgulari):.0f}")


kose_olc("eski merkezlerle")

merkezler = k_ortalamalar(random.sample(noktalar, 4000), NLIST)
listeler = [[] for _ in range(NLIST)]
for i, v in enumerate(noktalar):
    listeler[en_yakin_merkez(v, merkezler)].append(i)
print("yeniden eğitimden sonra en büyük liste:", max(len(l) for l in listeler))
kose_olc("yeni merkezlerle")
```

```text
yeni liste boyları: en büyük 4070
eski merkezlerle: duyarlılık@10=1.000  sorgu başına uzaklık hesabı=4337
yeniden eğitimden sonra en büyük liste: 216
yeni merkezlerle: duyarlılık@10=0.992  sorgu başına uzaklık hesabı=719
```

Köşe, 4 boyutlu uzayın çok küçük bir parçasıdır (her boyutta 0,3, toplamda 0,3 × 0,3 × 0,3 × 0,3 ≈ %0,8'i). Eski merkezlerden neredeyse hiçbiri orada değildi. Bu yüzden 4.000 yeni vektörün hemen hepsi tek bir listeye düştü ve en büyük liste 86'dan 4.070'e çıktı.

Sonuç ilginçtir: duyarlılık düşmedi, çünkü köşedeki bütün vektörler zaten o tek dev listedeydi ve sorgu onu tarıyordu. Ama maliyet patladı: o köşeye gelen her sorgu 4.337 uzaklık hesapladı. Bu, 8.000 vektörlük indekste kaba kuvvetin yarısından fazlasıdır; indeks artık işini yapmıyor. Yeniden eğitimden sonra merkezlerin bir kısmı köşeye taşındı, en büyük liste 216'ya indi ve aynı sorgular 719 hesapla 0,992 duyarlılığa ulaştı.

<VecIvfTrainingDriftDiagram />

Yeniden eğitim, bütün vektörlerin listelerine yeniden yazılması demektir; büyük indekslerde pahalı bir iştir. Bu yüzden şu üçünü düzenli izlemek iyi bir alışkanlıktır: en büyük listenin ortalamaya oranı, sorgu başına taranan vektör sayısı (ya da gecikme) ve örnek sorgularda ölçülen duyarlılık. Bunlardan biri belirgin biçimde kötüleşirse yeniden eğitim zamanı gelmiştir. Gömme vektörlerinin dağılımının zamanla değişmesi [Gömme kayması](./embedding-drift) konusunda ayrıca anlatılıyor.

::: warning Gömme modelini değiştirmek indeksi geçersiz kılar
Merkezler belirli bir gömme modelinin uzayında öğrenilir. Modeli değiştirdiğinizde (yeni sürüm bile olsa) vektörler başka bir uzaya taşınır; eski merkezler anlamsızlaşır ve iki modelin vektörleri aynı indekste karşılaştırılamaz. Model değişikliğinde bütün vektörleri yeniden üretin, indeksi yeniden eğitin ve yeniden kurun.
:::

::: tip Akılda tutun
IVF'nin merkezleri eğitim anındaki veriyi yansıtır. Veri başka bölgelere kayarsa listeler dengesizleşir ve maliyet artar; liste boylarını ve gecikmeyi izleyin, gerektiğinde yeniden eğitin.
:::

## Silme ve güncelleme

IVF'de silme, HNSW'ye göre kolaydır: bir vektör yalnızca kendi listesinde durur, onu listeden çıkarmak başka hiçbir yapıyı bozmaz. FAISS'in `IndexIVF` sınıfı bu iş için bir `remove_ids` metodu sunar (FAISS 1.16.0). Bir vektörü güncellemek de "listesinden çıkar, yeni haliyle en yakın merkezin listesine ekle" demektir. Yine de çok sayıda silme ve ekleme, listeleri zamanla dengesizleştirebilir.

## FAISS'teki karşılıklar

FAISS'te IVF ailesinin temel sınıfı `IndexIVFFlat`'tir. Vektörleri sıkıştırmadan, listeler halinde saklar. FAISS'in indeks tablosuna göre (2026) vektör başına bellek `4 × d + 8` bayttır; fazladan 8 bayt, her vektörün kimliğidir. Fabrika dizesi (**factory string**) olarak `"IVF4096,Flat"` gibi yazılır: 4.096 merkezli bir IVF, listelerde sıkıştırılmamış vektörler. Vektörleri listelerde sıkıştırarak saklamak [IVF-PQ indeksi](./ivf-pq) konusudur. FAISS'in genel anlatımı [FAISS](./faiss) sayfasındadır.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Ters liste | Inverted list | Bir merkeze atanmış vektörlerin listesi. |
| Ters dosya indeksi | Inverted file index (IVF) | Vektörleri merkezlere göre listelere ayıran indeks. |
| Merkez | Centroid | Bir kümedeki vektörlerin ortalaması. |
| k-ortalamalar | k-means | Veriyi k kümeye ayıran, atama ve güncelleme adımlarını tekrarlayan algoritma. |
| Voronoi hücresi | Voronoi cell | Bir merkeze diğer merkezlerden daha yakın olan noktaların bölgesi. |
| Kaba nicemleyici | Coarse quantizer | Bir vektörü en yakın merkezin numarasına çeviren adım. |
| Küme sayısı | nlist | IVF'deki merkez, yani liste sayısı. |
| Bakılan hücre sayısı | nprobe | Bir sorguda taranan liste sayısı. |
| Eğitim örneği | Training sample | Merkezleri öğrenmek için kullanılan vektörler. |

## Özet

::: tip Özet
- IVF, vektörleri k-ortalamalarla nlist kümeye ayırır ve her kümenin vektörlerini bir ters listede tutar. Sorgu önce merkezlerle karşılaştırılır, sonra en yakın nprobe listesi taranır.
- Maliyet kabaca nlist + nprobe × N / nlist uzaklık hesabıdır. Python deneyinde 4.000 vektörde nprobe = 4 ile 319 hesapla 0,975 duyarlılık elde edildi (kaba kuvvet: 4.000).
- Sınır sorunu: sorguların %19,5'inde en yakın komşu bile başka bir hücredeydi. Duyarlılık için nprobe artırılmalıdır; FAISS'te varsayılan nprobe = 1'dir.
- FAISS rehberi bir milyondan az vektör için nlist'i 4√N ile 16√N arasında, eğitim için 30 × nlist ile 256 × nlist arasında vektör önerir.
- IVF eğitim ister ve merkezler sabit kalır. Veri başka bölgelere kayınca listeler dengesizleşir: deneyde en büyük liste 86'dan 4.070'e çıktı ve sorgu maliyeti 4.337 hesaba fırladı; yeniden eğitim bunu 719'a indirdi.
- Gömme modelini değiştirmek, indeksin yeniden eğitilmesini ve kurulmasını gerektirir.
:::

## Kaynaklar

- [Jégou, Douze ve Schmid (2011): Product Quantization for Nearest Neighbor Search (IEEE TPAMI, PDF kopyası)](https://jatin7gupta.github.io/Product-Quantization/PQ%20NN.pdf)
- [FAISS wiki: Faiss indexes](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes)
- [FAISS wiki: Guidelines to choose an index](https://github.com/facebookresearch/faiss/wiki/Guidelines-to-choose-an-index)
- [FAISS wiki: Faster search](https://github.com/facebookresearch/faiss/wiki/Faster-search)
- [FAISS kaynak kodu: faiss/IndexIVF.h](https://github.com/facebookresearch/faiss/blob/main/faiss/IndexIVF.h)
- [FAISS kaynak kodu: faiss/Clustering.h](https://github.com/facebookresearch/faiss/blob/main/faiss/Clustering.h)
