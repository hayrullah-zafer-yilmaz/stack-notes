---
title: HNSW indeksi (Hierarchical Navigable Small World)
description: HNSW'nin fikri adım adım; yakınlık çizgesi ve açgözlü arama, yerel minimum ve ef aday listesi, küçük dünya bağlantıları, atlamalı listeye benzeyen katmanlar ve katman olasılığı, ekleme ve arama adımları, Python ile basitleştirilmiş HNSW ve uzaklık hesabı sayımı, M, efConstruction ve efSearch parametreleri, FAISS örneği, bellek hesabı, silme ve güncellemenin zorluğu.
---

# HNSW indeksi (Hierarchical Navigable Small World)

HNSW, bugün vektör veritabanlarında en sık kullanılan yaklaşık en yakın komşu indeksidir. Vektörleri bir çizgenin düğümleri yapar, birbirine yakın vektörleri kenarlarla bağlar ve sorguyu bu çizgede komşudan komşuya yürüterek arar. Bu sayfada fikri sıfırdan kuracak, standart kütüphaneyle basitleştirilmiş bir HNSW yazacak ve her aramada kaç uzaklık hesaplandığını sayacaksınız.

::: info Bu konuda
- Neden kaba kuvvetten daha hızlı bir yol gerekir?
- Yakınlık çizgesi, açgözlü arama ve yerel minimum
- Küçük dünya bağlantıları ve katmanlar: atlamalı listeden gelen fikir
- Ekleme ve arama adımları, ef aday listesi
- Python ile basitleştirilmiş HNSW: duyarlılık ve uzaklık hesabı sayısı
- M, efConstruction ve efSearch parametreleri, FAISS örneği
- Bellek hesabı, silme ve güncellemenin zorluğu
:::

## Sorun: her sorguda her vektöre bakmak

Bir gömme vektörü (**embedding**), bir metnin ya da görüntünün anlamını taşıyan sayı listesidir. Bir sorguya en çok benzeyen vektörleri bulmak, en yakın komşu (**nearest neighbor**) aramasıdır. En basit yol, sorgunun veritabanındaki **her** vektöre uzaklığını hesaplamak ve en küçüklerini seçmektir. Bu kesin aramadır ve [Kesin en yakın komşu araması](./exact-nearest-neighbor-search) konusunda anlatılır.

Kesin aramanın maliyeti vektör sayısıyla doğru orantılıdır. Bir milyon vektörünüz varsa her sorgu bir milyon uzaklık hesabı demektir. Her hesap da vektörün boyutu kadar çarpma ve toplama içerir: 768 boyutlu vektörlerde bir sorgu için yaklaşık 768 milyon çarpma. Saniyede yüzlerce sorgu geliyorsa bu hızla büyür.

Yaklaşık en yakın komşu (**approximate nearest neighbor**, ANN) aramasında, gerçek en yakın komşuların küçük bir kısmını kaçırmayı kabul eder ve karşılığında çok daha az uzaklık hesaplarsınız. Genel çerçeve [Yaklaşık en yakın komşu](./approximate-nearest-neighbor) konusundadır. HNSW bu ailenin çizge tabanlı üyesidir. Kümelemeye dayanan rakibi [IVF indeksi](./ivf) ayrı bir sayfada anlatılıyor.

HNSW, Yury Malkov ve Dmitry Yashunin'in "Efficient and robust approximate nearest neighbor search using Hierarchical Navigable Small World graphs" makalesinde tanıtıldı. Makale 2016'da arXiv'de yayımlandı, son sürümü 2018 tarihlidir ve 2020'de IEEE TPAMI dergisinde çıktı.

::: tip Akılda tutun
Kesin arama her sorguda bütün vektörlere bakar. HNSW, vektörlerin yalnızca küçük bir kısmına bakarak gerçek komşuların büyük çoğunluğunu bulmayı hedefler.
:::

## Yakınlık çizgesi ve açgözlü arama

Bir çizge (**graph**), düğümlerden ve onları bağlayan kenarlardan oluşur. Yakınlık çizgesinde (**proximity graph**) her düğüm bir vektördür ve her vektör kendisine yakın birkaç vektöre bağlanır. Bir haritada her kasabanın yalnızca komşu kasabalara giden yolları olduğunu düşünebilirsiniz.

Bu çizgede arama şöyle yapılır:

1. Bir giriş noktasından (**entry point**) başlayın ve sorguya uzaklığını hesaplayın.
2. Bulunduğunuz düğümün komşularının sorguya uzaklığını hesaplayın.
3. Sorguya en yakın komşu, bulunduğunuz düğümden daha yakınsa ona geçin ve 2. adıma dönün.
4. Hiçbir komşu daha yakın değilse durun.

Bu, açgözlü aramadır (**greedy search**): her adımda o an en iyi görünen seçeneği alır ve geri dönmez. Arama algoritmalarının genel çerçevesi [Arama algoritmaları](../03-fundamentals/search-algorithms) ve [Sezgisel arama](../03-fundamentals/heuristic-search) konularındadır.

Açgözlü aramanın zayıf noktası yerel minimumdur (**local minimum**): bütün komşuları sorgudan daha uzak olan ama gerçek en yakın komşu olmayan bir düğümde takılabilir. Aşağıdaki şekilde E'den başlayan arama A'ya, oradan B'ye gider ve durur. Oysa gerçek en yakın komşu T, ilk adımda biraz daha uzak görünen C üzerinden ulaşılabilir durumdadır.

<VecHnswGreedySearchDiagram />

HNSW bu sorunu bir aday listesiyle hafifletir. Yalnızca o anki en iyi düğümü değil, şimdiye kadar görülen en iyi `ef` düğümü bir listede tutar ve listedeki her umut verici düğümün komşularına bakar. `ef = 1` açgözlü aramadır; `ef` büyüdükçe arama daha geniş bir bölgeyi dolaşır, daha az takılır ama daha çok uzaklık hesaplar. Bu fikir, LLM'lerde metin üretirken kullanılan [Işın araması](../10-large-language-models/beam-search) ile aynı ailedendir.

::: tip Akılda tutun
Açgözlü arama yerel minimumda takılabilir. ef, aramanın aynı anda kaç adayı aklında tuttuğudur: büyüdükçe duyarlılık artar, maliyet de artar.
:::

## Küçük dünya: kısa ve uzun bağlantılar

Yalnızca en yakın komşulara bağlanan bir çizgede, uzaktaki bir sorguya ulaşmak için çok sayıda küçük adım gerekir. Bir ülkenin bir ucundan diğerine yalnızca köy yollarıyla gitmeye benzer.

"Küçük dünya" (**small world**) ağlarında ise çoğu bağlantı kısadır, ama arada uzun bağlantılar da vardır. Sosyal ağlarda iki rastgele insanın birkaç tanıdık zinciriyle birbirine bağlanması bu yüzdendir. Uzun bağlantılar otoyol, kısa bağlantılar mahalle sokağı gibi çalışır. Açgözlü arama önce uzun bağlantılarla hedefin bölgesine atlar, sonra kısa bağlantılarla yaklaşır. Böyle, açgözlü aramayla gezilebilen çizgelere gezilebilir küçük dünya (**navigable small world**, NSW) çizgesi denir. HNSW, Malkov ve arkadaşlarının daha önceki NSW çalışmasının katmanlı halidir.

NSW'de uzun bağlantılar kendiliğinden oluşur. Vektörler çizgeye tek tek eklenir ve her yeni vektör, o anki çizgede kendisine en yakın vektörlere bağlanır. İlk eklenen vektörler, çizge henüz seyrekken bağlandıkları için birbirinden uzak noktalara bağlanmış olur. Sonradan eklenenler ise kısa bağlantılar kurar.

## Katmanlar: atlamalı listeden gelen fikir

HNSW'nin "H" harfi hiyerarşiden (**hierarchical**) gelir. Uzun ve kısa bağlantıları aynı çizgede karıştırmak yerine onları ayrı katmanlara koyar:

- **Katman 0** bütün vektörleri ve kısa bağlantıları içerir.
- **Katman 1**'de vektörlerin rastgele seçilmiş küçük bir kısmı bulunur. Bu vektörler birbirinden uzak olduğu için aralarındaki bağlantılar uzundur.
- Her üst katmanda daha az vektör ve daha uzun bağlantılar vardır.

Arama en üst katmandaki giriş noktasından başlar. Her katmanda açgözlü olarak sorguya yaklaşır, daha fazla yaklaşamayınca bulduğu düğümden bir alt katmana iner. Katman 0'a gelince ef aday listesiyle dikkatli bir arama yapar.

<VecHnswLayersDiagram />

Bu yapı, sıralı veride kullanılan atlamalı listeye (**skip list**) benzer. Atlamalı listede de en üstteki seyrek "ekspres" hatla hızla ilerlenir, sonra alt hatlara inilerek hedefe yaklaşılır. Makale de bu benzerliği vurgular.

### Bir vektör hangi katmana çıkar?

Her vektörün çıkacağı en üst katman, eklenirken rastgele seçilir. Makaledeki kural şudur:

```text
seviye = taban( -ln(rastgele sayı) × mL )      mL = 1 / ln(M)
```

`ln` doğal logaritmadır; `ln(x)`, "e sayısını (yaklaşık 2,718) kaçıncı kuvvetine yükseltirsem x elde ederim?" sorusunun cevabıdır. Rastgele sayı 0 ile 1 arasında olduğu için `-ln(...)` pozitif bir sayıdır ve çoğunlukla küçüktür. `M`, her vektörün bağlantı sayısını belirleyen parametredir (aşağıda anlatılıyor).

Bu formülün sonucu sade bir kuraldır: bir vektörün en az `l`. katmana çıkma olasılığı `1 / M^l`'dir. M = 16 için elle hesaplayalım:

| Katman | Olasılık | 1 milyon vektörde yaklaşık |
| --- | --- | --- |
| 0 | 1 | 1.000.000 |
| 1 en az | 1 / 16 | 62.500 |
| 2 en az | 1 / 256 | 3.906 |
| 3 en az | 1 / 4.096 | 244 |
| 4 en az | 1 / 65.536 | 15 |
| 5 en az | 1 / 1.048.576 | yaklaşık 1 |

Bir milyon vektörde yalnızca beş altı katman oluşur. Her üst katman bir alttakinin yaklaşık 16'da biridir. Makalenin önerdiği `mL = 1/ln(M)` değeri, atlamalı listede her üst katmana geçme olasılığının `p = 1/M` olmasına karşılık gelir.

::: tip Akılda tutun
Katman 0 bütün vektörleri içerir; her üst katman bir alttakinin yaklaşık M'de biridir. Üst katmanlar uzun atlamalar, katman 0 ince arama içindir.
:::

## Ekleme ve arama adımları

Makaledeki ekleme algoritması özetle şöyledir:

1. Yeni vektörün en üst katmanı (seviyesi) yukarıdaki kuralla rastgele seçilir.
2. En üst katmandaki giriş noktasından başlanır. Yeni vektörün seviyesinin üstündeki katmanlarda açgözlü olarak (`ef = 1`) yeni vektöre en yakın düğüm bulunur ve bir alt katmana inilir.
3. Yeni vektörün seviyesinden katman 0'a kadar her katmanda `efConstruction` büyüklüğünde bir aday listesiyle arama yapılır. Bulunan adaylardan `M` tanesi seçilir ve yeni vektöre iki yönlü bağlanır.
4. Bir komşunun bağlantı sayısı üst sınırı aşarsa bağlantıları budanır. Üst sınır katman 0'da `Mmax0`, diğer katmanlarda `Mmax`'tır. Makale `Mmax0 = 2 × M` değerini iyi bir seçim olarak önerir.
5. Yeni vektörün seviyesi şimdiye kadarki en yüksek seviyeyse giriş noktası o olur.

Makale, adayların içinden komşu seçerken basitçe en yakın `M` tanesini almak yerine bir sezgisel kural da önerir: yeni bir aday, zaten seçilmiş komşulardan birine sorgudan daha yakınsa atlanır. Böylece bağlantılar farklı yönlere yayılır. Yazarlara göre bu kural özellikle düşük boyutlu ve kümelenmiş veride fark yaratır.

Arama, eklemenin 2. adımına benzer: üst katmanlarda `ef = 1` ile inilir, katman 0'da `efSearch` büyüklüğünde bir aday listesiyle arama yapılır ve listedeki en iyi `k` sonuç döndürülür. Bu yüzden `efSearch`, istenen sonuç sayısı `k`'dan küçük olamaz.

## Python ile basitleştirilmiş HNSW

Aşağıdaki kod HNSW'nin iskeletini standart kütüphaneyle kurar. Gerçek gömme modelleri yüzlerce ya da binlerce boyutlu vektörler üretir. Burada `random` ile, sabit bir tohumla (**seed**) üretilmiş 8 boyutlu 5.000 vektör kullanıyoruz. Süreyi değil, uzaklık hesabı sayısını ölçüyoruz: süre makineden makineye değişir, sayılar değişmez.

Üç kod bloğu aynı dosyada art arda çalıştırılmalıdır. İlk blok veriyi üretir, her uzaklık hesabını sayan bir fonksiyon tanımlar ve her sorgunun gerçek 10 en yakın komşusunu kaba kuvvetle bulur. Bu gerçek komşular, indeksin ne kadar doğru çalıştığını ölçmek için kullanılır.

```python
import heapq
import math
import random

random.seed(7)
BOYUT = 8
noktalar = [[random.random() for _ in range(BOYUT)] for _ in range(5000)]
sorgular = [[random.random() for _ in range(BOYUT)] for _ in range(100)]

sayac = 0


def uzaklik(a, b):
    global sayac
    sayac += 1
    return math.dist(a, b)


dogru_komsular = []
for s in sorgular:
    sirali = sorted(range(len(noktalar)), key=lambda i: math.dist(s, noktalar[i]))
    dogru_komsular.append(sirali[:10])
```

`math.dist` iki nokta arasındaki [Öklid uzaklığını](./euclidean-distance) hesaplar. `uzaklik` aynı işi yapar, ama her çağrıda `sayac`'ı bir artırır. Gerçek komşuları bulurken `math.dist`'i doğrudan kullandık, çünkü bu hesaplar indeksin maliyetine dahil değildir.

İkinci blok tek katmanlı bir NSW çizgesi kurar ve onu farklı `ef` değerleriyle arar. `katmanda_ara` fonksiyonu, yukarıda anlatılan aday listeli aramadır. İki yığın (**heap**) kullanır: `adaylar` henüz komşularına bakılmamış düğümleri en yakından başlayarak verir; `en_iyiler` şimdiye kadar bulunan en iyi `ef` düğümü tutar. Python'un `heapq` modülü yalnızca en küçüğü verdiği için `en_iyiler`'e uzaklıkların eksi işaretlisini koyuyoruz; böylece en kötü (en uzak) eleman en başta durur ve kolayca atılır.

```python
def katmanda_ara(graf, sorgu, giris, ef):
    d = uzaklik(sorgu, noktalar[giris])
    ziyaret_edilenler = {giris}
    adaylar = [(d, giris)]
    en_iyiler = [(-d, giris)]
    while adaylar:
        d, i = heapq.heappop(adaylar)
        if d > -en_iyiler[0][0]:
            break  # en yakın aday bile listedeki en kötüden uzak: dur
        for j in graf[i]:
            if j in ziyaret_edilenler:
                continue
            ziyaret_edilenler.add(j)
            dj = uzaklik(sorgu, noktalar[j])
            if len(en_iyiler) < ef or dj < -en_iyiler[0][0]:
                heapq.heappush(adaylar, (dj, j))
                heapq.heappush(en_iyiler, (-dj, j))
                if len(en_iyiler) > ef:
                    heapq.heappop(en_iyiler)  # listedeki en uzak düğümü at
    return sorted((-d, i) for d, i in en_iyiler)


M = 8
EF_INSA = 40


def bagla(graf, i, bulunanlar, en_fazla):
    for _, j in bulunanlar[:M]:
        graf[i].append(j)
        graf[j].append(i)
        if len(graf[j]) > en_fazla:
            graf[j].sort(key=lambda k: uzaklik(noktalar[j], noktalar[k]))
            graf[j] = graf[j][:en_fazla]  # basit budama: en yakınları tut


duz_graf = {}
sayac = 0
for i in range(len(noktalar)):
    duz_graf[i] = []
    if i > 0:
        bagla(duz_graf, i, katmanda_ara(duz_graf, noktalar[i], 0, EF_INSA), 2 * M)
print("tek katman, inşa:", sayac, "uzaklık hesabı")


def olc(arama, ef_degerleri):
    global sayac
    for ef in ef_degerleri:
        sayac = 0
        bulunan = 0
        for s, gercek in zip(sorgular, dogru_komsular):
            sonuc = arama(s, ef)[:10]
            bulunan += len({i for _, i in sonuc} & set(gercek))
        print(f"ef={ef:<3} duyarlılık@10={bulunan / 1000:.3f}  "
              f"sorgu başına uzaklık hesabı={sayac / len(sorgular):.0f}")


olc(lambda s, ef: katmanda_ara(duz_graf, s, 0, ef), [10, 20, 40, 80])
```

```text
tek katman, inşa: 1520808 uzaklık hesabı
ef=10  duyarlılık@10=0.923  sorgu başına uzaklık hesabı=132
ef=20  duyarlılık@10=0.981  sorgu başına uzaklık hesabı=186
ef=40  duyarlılık@10=0.998  sorgu başına uzaklık hesabı=281
ef=80  duyarlılık@10=1.000  sorgu başına uzaklık hesabı=444
```

Vektörler sırayla eklendi: her yeni vektör `EF_INSA = 40` adaylı bir aramayla çizgedeki en yakın 8 vektörü (`M = 8`) buldu ve onlara iki yönlü bağlandı. Bir düğümün bağlantısı 16'yı (`2 × M`) geçince en yakın 16'sı tutuldu. Bu basit budama, makaledeki sezgisel komşu seçimi değildir; kodu kısa tutmak için seçildi.

Sonuçları okuyalım. Duyarlılık@10 (**recall@10**), gerçek 10 komşunun kaçının bulunduğunun ortalamasıdır; ayrıntısı [İndeks duyarlılığı](./index-recall) konusundadır. Kaba kuvvet her sorguda 5.000 uzaklık hesaplardı. Çizge, `ef = 10` ile yalnızca 132 hesapla gerçek komşuların %92,3'ünü buldu. `ef = 40` ile 281 hesapla %99,8'ini buldu: kaba kuvvetin yaklaşık 18'de biri. Bedeli inşa sırasında ödendi: çizgeyi kurmak 1,5 milyon uzaklık hesabı sürdü. Bu, yaklaşık 300 kaba kuvvet sorgusuna eşittir.

Üçüncü blok katmanları ekler. `rastgele_seviye` yukarıdaki formülü uygular; `1.0 - random.random()` ifadesi, `random.random()` sıfır döndürse bile logaritmanın tanımsız kalmamasını sağlar. `hnsw_ekle` eklemenin beş adımını, `hnsw_ara` de üst katmanlardan inerek yapılan aramayı uygular.

```python
mL = 1 / math.log(M)
katmanlar = []
giris_noktasi = None
ust_seviye = -1


def rastgele_seviye():
    return int(-math.log(1.0 - random.random()) * mL)


def hnsw_ekle(i):
    global giris_noktasi, ust_seviye
    seviye = rastgele_seviye()
    while len(katmanlar) <= seviye:
        katmanlar.append({})
    for k in range(seviye + 1):
        katmanlar[k][i] = []
    if giris_noktasi is None:
        giris_noktasi, ust_seviye = i, seviye
        return
    giris = giris_noktasi
    for k in range(ust_seviye, seviye, -1):  # üst katmanlar: açgözlü in
        giris = katmanda_ara(katmanlar[k], noktalar[i], giris, 1)[0][1]
    for k in range(min(seviye, ust_seviye), -1, -1):  # kendi katmanları: bağlan
        bulunanlar = katmanda_ara(katmanlar[k], noktalar[i], giris, EF_INSA)
        bagla(katmanlar[k], i, bulunanlar, 2 * M if k == 0 else M)
        giris = bulunanlar[0][1]
    if seviye > ust_seviye:
        giris_noktasi, ust_seviye = i, seviye


def hnsw_ara(sorgu, ef):
    giris = giris_noktasi
    for k in range(ust_seviye, 0, -1):
        giris = katmanda_ara(katmanlar[k], sorgu, giris, 1)[0][1]
    return katmanda_ara(katmanlar[0], sorgu, giris, ef)


sayac = 0
for i in range(len(noktalar)):
    hnsw_ekle(i)
print("HNSW, inşa:", sayac, "uzaklık hesabı")
print("katmanlardaki nokta sayıları:", [len(k) for k in katmanlar])
olc(hnsw_ara, [10, 20, 40, 80])
```

```text
HNSW, inşa: 1671269 uzaklık hesabı
katmanlardaki nokta sayıları: [5000, 635, 73, 7, 2]
ef=10  duyarlılık@10=0.915  sorgu başına uzaklık hesabı=133
ef=20  duyarlılık@10=0.982  sorgu başına uzaklık hesabı=189
ef=40  duyarlılık@10=0.998  sorgu başına uzaklık hesabı=286
ef=80  duyarlılık@10=1.000  sorgu başına uzaklık hesabı=453
```

Katman sayıları formülle uyumlu: M = 8 için her üst katmanın yaklaşık 8'de birini bekleriz (5.000 → 625 → 78 → 10 → 1); rastgelelik yüzünden gerçek sayılar biraz farklı çıktı.

Peki katmanlar bir şey kazandırdı mı? Bu veride hayır: iki yöntemin sonuçları neredeyse aynı. Bunun nedeni, 8 boyutta 5.000 vektörün küçük bir veri olmasıdır; tek katmanlı çizgede de her nokta birkaç adımda ulaşılabilir durumdadır. Aynı kodu `BOYUT = 2` ile ve daha çok vektörle çalıştırdığımızda (iki boyutta çizge "uzar" ve uçtan uca gitmek için çok adım gerekir) fark açıkça görüldü. Aşağıdaki tablo bu çalıştırmalarda `ef = 10` satırlarını gösteriyor; duyarlılık her durumda 1,000 çıktı:

| Veri | Tek katman: uzaklık/sorgu | HNSW: uzaklık/sorgu |
| --- | --- | --- |
| 2 boyut, 10.000 vektör | 262 | 81 |
| 2 boyut, 20.000 vektör | 366 | 85 |

Vektör sayısı iki katına çıkınca tek katmanlı çizgenin maliyeti 262'den 366'ya çıktı, HNSW'ninki 81'den 85'e. Katmanların asıl kazancı budur: veri büyüdükçe arama maliyeti çok yavaş büyür. Makale bu ölçeklenmenin logaritmik olduğunu, yani veri her katlandığında maliyetin yalnızca sabit bir miktar arttığını belirtir.

::: warning Bu kod öğretim içindir
Buradaki HNSW, makaledeki sezgisel komşu seçimini, eşzamanlı eklemeyi, silmeyi ve diske kaydetmeyi içermez; uzaklıkları da yavaş Python döngüleriyle hesaplar. Gerçek bir uygulamada hnswlib, FAISS ya da bir vektör veritabanının kendi HNSW'sini kullanın. Kodun amacı, ef ve katmanların uzaklık hesabı sayısını nasıl değiştirdiğini görmektir.
:::

## Parametreler: M, efConstruction ve efSearch

HNSW'nin üç temel ayarı vardır. Adları kütüphaneden kütüphaneye biraz değişir: hnswlib'de `M`, `ef_construction` ve `ef`; FAISS'te `M`, `efConstruction` ve `efSearch`.

| Parametre | Ne zaman verilir? | Artırınca ne olur? |
| --- | --- | --- |
| M | İndeks kurulurken | Her vektörün bağlantısı artar. Yüksek boyutlu veride ve yüksek duyarlılık hedeflerinde arama iyileşir; bellek ve inşa süresi artar. |
| efConstruction | İndeks kurulurken | Eklemede daha çok aday denenir, çizgenin kalitesi artar; inşa yavaşlar. Bir noktadan sonra kazanç durur. |
| efSearch (ef) | Her sorguda | Arama daha çok aday dolaşır; duyarlılık artar, gecikme artar. En az k olmalıdır. |

Kaynakların önerileri:

- **Makale (2016–2018):** M için makul aralığı 5 ile 48 arası olarak verir. Küçük M düşük boyutlu veride ve düşük duyarlılık hedeflerinde, büyük M yüksek boyutlu veride ve yüksek duyarlılık hedeflerinde daha iyidir. efConstruction, inşa sırasındaki aramalarda duyarlılığı 1'e yakın tutacak kadar büyük olmalıdır; yazarlara göre çoğu kullanımda 0,95 yeterlidir.
- **hnswlib belgeleri (sürüm 0.9.0, 2026):** M için makul aralığı 2 ile 100, çoğu kullanım için 12 ile 48 olarak verir. Kelime gömme vektörleri gibi yüksek boyutlu verilerde yüksek duyarlılık için M = 48–64 gerekebileceğini yazar. `init_index` fonksiyonunda varsayılanlar `M = 16` ve `ef_construction = 200`'dür.
- **FAISS (sürüm 1.16.0, 2026):** `IndexHNSWFlat(d, M)` sınıfında `efConstruction` varsayılanı 40, `efSearch` varsayılanı 16'dır. FAISS'in indeks seçme rehberi M için 4 ile 64 arasını önerir.

Aşağıdaki kod FAISS 1.16.0 ile, `faiss-cpu` ve `numpy` paketleri kurulu bir ortamda çalıştırıldı. 32 boyutlu 20.000 rastgele vektörde efSearch'ü artırarak duyarlılığı ölçer:

```python
import faiss
import numpy as np

d = 32
rng = np.random.default_rng(0)
xb = rng.random((20_000, d), dtype="float32")
xq = rng.random((200, d), dtype="float32")

kesin = faiss.IndexFlatL2(d)
kesin.add(xb)
_, gercek = kesin.search(xq, 10)

indeks = faiss.IndexHNSWFlat(d, 16)
print("varsayılanlar:", indeks.hnsw.efConstruction, indeks.hnsw.efSearch)
indeks.hnsw.efConstruction = 100
indeks.add(xb)

for ef in [16, 32, 64, 128]:
    indeks.hnsw.efSearch = ef
    _, bulunan = indeks.search(xq, 10)
    duyarlilik = np.mean([len(set(b) & set(g)) / 10 for b, g in zip(bulunan, gercek)])
    print(f"efSearch={ef:<3} duyarlılık@10={duyarlilik:.3f}")
```

```text
varsayılanlar: 40 16
efSearch=16  duyarlılık@10=0.680
efSearch=32  duyarlılık@10=0.850
efSearch=64  duyarlılık@10=0.955
efSearch=128 duyarlılık@10=0.989
```

`IndexFlatL2` kesin arama yapar ve gerçek komşuları verir. `IndexHNSWFlat(d, 16)` M = 16 olan bir HNSW kurar; "Flat" sözcüğü vektörlerin sıkıştırılmadan saklandığını söyler. Varsayılan efSearch = 16 ile duyarlılık yalnızca 0,680 çıktı: 32 boyutlu düzgün dağılmış rastgele veri, yapısız olduğu için zor bir veridir. efSearch'ü 128'e çıkarmak duyarlılığı 0,989'a taşıdı. Gerçek gömme vektörleri genellikle daha yapılıdır ve aynı ayarlarla farklı sonuçlar verir. Bu yüzden ayarları kendi verinizde ölçmelisiniz; yöntemi [İndeks iyileştirme](./index-optimization) konusunda göreceksiniz. FAISS'in kendisi [FAISS](./faiss) sayfasında anlatılıyor.

::: warning ef ayarı indeksle birlikte kaydedilmeyebilir
hnswlib belgelerine göre (2026) arama sırasındaki `ef` değeri indeksle birlikte kaydedilmez; indeksi dosyadan yükledikten sonra `set_ef` ile yeniden ayarlamanız gerekir. Bunu unutursanız indeks varsayılan küçük ef ile çalışır ve duyarlılık sessizce düşer. Yükleme kodunuzda ef'i açıkça ayarlayın ve yüklemeden sonra küçük bir duyarlılık testi çalıştırın.
:::

::: tip Akılda tutun
M ve efConstruction indeksin yapısını belirler, değiştirmek yeniden kurmak demektir. efSearch her sorguda değişebilir; duyarlılık ile gecikme arasındaki dengeyi ayarlamanın en ucuz yoludur.
:::

## Bellek: vektörler ve bağlantılar

HNSW vektörleri sıkıştırmadan saklar ve üstüne bağlantı listelerini ekler. FAISS'in indeks seçme rehberi `IndexHNSWFlat` için bellek kullanımını vektör başına şöyle verir:

```text
bellek (bayt) = d × 4 + M × 2 × 4
```

`d × 4`, d boyutlu vektörün float32 (sayı başına 4 bayt) olarak kapladığı yerdir. `M × 2 × 4`, katman 0'daki en çok `2 × M` komşunun her biri için 4 baytlık bir kimliktir. 768 boyutlu vektörler ve M = 32 için elle hesaplayalım:

```text
768 × 4 = 3.072 bayt (vektör)
32 × 2 × 4 = 256 bayt (bağlantılar)
toplam = 3.328 bayt, yani vektörün kendisinden yaklaşık %8 fazla
```

Bir milyon vektörde bu yaklaşık 3,3 GB, yüz milyon vektörde 333 GB eder. Asıl yükü bağlantılar değil vektörler oluşturur. Bellek sorun olmaya başladığında vektörleri sıkıştırmak gerekir. Bunun yolları [Çarpım nicemleme](./product-quantization) ve [IVF-PQ indeksi](./ivf-pq) konularında anlatılıyor.

::: warning HNSW belleğe sığmalıdır
HNSW araması, çizgede rastgele düğümlere atlar. Vektörler ve bağlantılar bellekte değil de diskteyse her atlama bir disk okuması olabilir ve arama çok yavaşlar. FAISS rehberi de bütün FAISS indekslerinin RAM'de tutulduğunu hatırlatır. İndeksin toplam boyutunu baştan hesaplayın ve sunucunun belleğiyle karşılaştırın.
:::

## Silme ve güncelleme neden zor?

Bir vektörü çizgeden silmek, yalnızca bir satırı silmek değildir. O vektör başka vektörlerin komşusudur ve bazı aramalar yalnızca onun üzerinden bir bölgeye ulaşıyor olabilir. Düğümü kenarlarıyla birlikte çıkarırsanız çizgede delikler açılır, bazı vektörlere ulaşmak zorlaşır ve duyarlılık düşer.

Bu yüzden kütüphaneler genellikle gerçek silme yerine işaretleme kullanır:

- **hnswlib (2026):** `mark_deleted(label)`, vektörü silinmiş olarak işaretler; vektör arama sonuçlarında gösterilmez ama çizgede kalır ve gezinmeye yardım etmeye devam eder. `allow_replace_deleted` seçeneği açıksa, yeni eklenen vektörler silinmiş işaretli vektörlerin yerini alabilir ve bellek yeniden kullanılır.
- **FAISS (2026):** İndeks seçme rehberine göre HNSW indeksi vektör silmeyi desteklemez ve vektörleri yalnızca sırayla ekler; kendi kimliklerinizi kullanmak için `IDMap` önekiyle sarmalamak gerekir.

İşaretlenmiş vektörler zamanla birikir: hem bellek harcar hem de aramayı silinmiş düğümler üzerinden dolaştırır. Çok sayıda silme ve güncelleme olan sistemlerde indeksi belirli aralıklarla sıfırdan kurmak yaygın bir çözümdür. Bir vektörü güncellemek de çoğu zaman "eskisini silinmiş işaretle, yenisini ekle" demektir.

::: warning Silinmiş vektörler duyarlılık ölçümünü yanıltır
İşaretli vektörler sonuçlardan çıkarıldığı için, ef sabitken bir aramanın döndürdüğü geçerli sonuç sayısı azalabilir. Silme oranı yüksek bir indekste duyarlılığı yeniden ölçün; gerekirse efSearch'ü artırın ya da indeksi yeniden kurun.
:::

::: danger Silinmiş veri indekste kalmaya devam edebilir
"Silinmiş" işaretli bir vektör, indeks dosyasında ve bellekte durmaya devam eder. Bir kullanıcı verisinin silinmesini istediğinde (örneğin KVKK ya da GDPR kapsamında), yalnızca işaretlemek yeterli olmayabilir. Gömme vektörleri özgün metni ele verebilir: Morris ve arkadaşlarının 2023 çalışması, 32 token'lık metinlerin %92'sini yalnızca gömme vektörlerinden birebir geri elde etti. Silme taleplerinde indeksin yeniden kurulmasını ya da vektörün gerçekten kaldırılmasını sağlayan bir süreç tasarlayın ve yedekleri de unutmayın.
:::

::: tip Akılda tutun
HNSW'de silme çoğunlukla "işaretle ve sonuçlardan gizle" demektir. Çok değişen verilerde indeksi düzenli olarak yeniden kurmayı planlayın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Çizge | Graph | Düğümlerden ve onları bağlayan kenarlardan oluşan yapı. |
| Yakınlık çizgesi | Proximity graph | Her vektörün kendisine yakın vektörlere bağlandığı çizge. |
| Açgözlü arama | Greedy search | Her adımda o an en iyi görünen komşuya geçen arama. |
| Yerel minimum | Local minimum | Bütün komşuları daha kötü olan ama en iyi olmayan nokta. |
| Gezilebilir küçük dünya | Navigable small world (NSW) | Kısa ve uzun bağlantılarıyla açgözlü aramaya uygun çizge. |
| Atlamalı liste | Skip list | Seyrek üst katmanlarla hızlı ilerlemeyi sağlayan katmanlı liste. |
| Giriş noktası | Entry point | Aramanın başladığı düğüm; HNSW'de en üst katmandadır. |
| Aday listesi boyu | ef, efSearch, efConstruction | Arama sırasında tutulan en iyi aday sayısı. |
| Bağlantı sayısı | M | Her yeni vektörün kurduğu bağlantı sayısı. |
| Duyarlılık | Recall | Gerçek en yakın komşuların bulunan kısmı. |

## Özet

::: tip Özet
- HNSW, vektörleri katmanlı bir yakınlık çizgesine yerleştirir ve sorguyu komşudan komşuya yürüterek arar. Malkov ve Yashunin'in makalesi 2016'da arXiv'de yayımlandı, 2020'de IEEE TPAMI'de çıktı.
- Açgözlü arama yerel minimumda takılabilir. ef aday listesi aramanın genişliğidir: büyüdükçe duyarlılık ve maliyet artar.
- Katman 0 bütün vektörleri içerir; bir vektörün en az l. katmana çıkma olasılığı 1/M^l'dir. Üst katmanlar uzun atlamalar sağlar ve büyük veride arama maliyetinin yavaş büyümesini sağlar.
- Python deneyinde 8 boyutlu 5.000 vektörde ef = 40 ile 281 uzaklık hesabıyla 0,998 duyarlılık elde edildi (kaba kuvvet: 5.000). İki boyutta veri iki katına çıkınca tek katmanlı çizgenin maliyeti 262'den 366'ya, HNSW'ninki 81'den 85'e çıktı.
- M ve efConstruction kurulumda sabitlenir; efSearch her sorguda değişebilir. Varsayılanlar kütüphaneye göre değişir: hnswlib 0.9.0'da M = 16, ef_construction = 200; FAISS 1.16.0'da efConstruction = 40, efSearch = 16.
- Bellek, FAISS'e göre vektör başına d × 4 + M × 2 × 4 bayttır; 768 boyut ve M = 32 için 3.328 bayt. HNSW belleğe sığmalıdır.
- Silme zordur: kütüphaneler çoğunlukla işaretleme kullanır, FAISS HNSW'de silme desteklenmez. Çok değişen veride indeksi düzenli olarak yeniden kurun.
:::

## Kaynaklar

- [Malkov ve Yashunin (2016–2018): Efficient and robust approximate nearest neighbor search using Hierarchical Navigable Small World graphs (arXiv)](https://arxiv.org/abs/1603.09320)
- [hnswlib: README (GitHub)](https://github.com/nmslib/hnswlib)
- [hnswlib: HNSW algorithm parameters (ALGO_PARAMS.md)](https://github.com/nmslib/hnswlib/blob/master/ALGO_PARAMS.md)
- [FAISS wiki: Guidelines to choose an index](https://github.com/facebookresearch/faiss/wiki/Guidelines-to-choose-an-index)
- [FAISS kaynak kodu: faiss/impl/HNSW.h](https://github.com/facebookresearch/faiss/blob/main/faiss/impl/HNSW.h)
- [Morris ve arkadaşları (2023): Text Embeddings Reveal (Almost) As Much As Text (arXiv)](https://arxiv.org/abs/2310.06816)
