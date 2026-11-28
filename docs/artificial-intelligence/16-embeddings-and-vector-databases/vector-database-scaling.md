---
title: Vektör veritabanını ölçekleme (Vector Database Scaling)
description: Vektör veritabanında ölçeklemenin üç ekseni (veri, sorgu, yazma), bellek ihtiyacının zarf arkası hesabı ve standart kütüphaneyle bir kapasite hesaplayıcısı, dikey ve yatay ölçekleme, nicemleme, boyut azaltma ve disk tabanlı indeksler gibi ölçekleme kolları, gömme ve yeniden indeksleme süresi, sorgu verimi ve kopya sayısı, maliyetin nereden geldiği ve sık yapılan hatalar.
---

# Vektör veritabanını ölçekleme (Vector Database Scaling)

Bin belgelik bir arama sistemi bir dizüstü bilgisayarda rahatça çalışır. Aynı sistem yüz milyon belgeye çıktığında ise vektörler bir makinenin belleğine sığmaz, indeksi kurmak saatler sürer ve saniyede binlerce sorguya cevap vermek gerekir. Bu sayfada bir vektör veritabanının ne kadar kaynak isteyeceğini kağıt kalemle nasıl hesaplayacağınızı ve sistem büyüdüğünde hangi kolları çekebileceğinizi göreceksiniz.

::: info Bu konuda
- Ölçeklemenin üç ekseni: veri, sorgu ve yazma
- Zarf arkası hesabı: bir vektör kaç bayt, indeks ne kadar ekler?
- Standart kütüphaneyle bir kapasite hesaplayıcısı
- Dikey ve yatay ölçekleme
- Ölçekleme kolları: nicemleme, boyut azaltma, disk tabanlı indeksler
- Gömme ve yeniden indeksleme süresi, sorgu verimi ve kopya sayısı
- Maliyet ve sık yapılan hatalar
:::

## Ölçekleme ne demek?

Bir sistemi ölçeklemek (**scaling**), yük büyüdüğünde sistemin hala istenen hızda ve güvenilirlikte çalışmasını sağlamaktır. Vektör veritabanında yük üç ayrı yönden büyür ve her biri farklı bir darboğaz yaratır:

- **Veri miktarı.** Kaç vektör saklıyorsunuz ve her biri kaç boyutlu? Bu, bellek ve disk ihtiyacını belirler. Vektör sayısı büyüdükçe bir sorgunun taraması gereken alan da büyür.
- **Sorgu yükü.** Saniyede kaç arama geliyor? Bu, işlemci (CPU) ya da GPU ihtiyacını belirler. Sorgu yükü, saniyedeki sorgu sayısıyla (**queries per second**, QPS) ölçülür.
- **Yazma yükü.** Saniyede kaç yeni vektör ekleniyor, güncelleniyor ya da siliniyor? Bu, indeksin ne kadar hızlı güncellenebildiğine bağlıdır.

Bu üç yükün yanında iki hedef vardır: bir sorgunun ne kadar sürede cevaplandığı, yani gecikme (**latency**), ve doğru komşuların ne kadarının bulunduğu, yani duyarlılık (**recall**). Bu iki ölçü [İndeks gecikmesi](./index-latency) ve [İndeks duyarlılığı](./index-recall) konularında ayrıntılı anlatılır. Ölçeklemenin zorluğu, yük büyürken bu ikisini birlikte korumaktır: daha az belleğe sığdırmak için vektörleri sıkıştırırsanız duyarlılık düşebilir, daha çok makineye yayarsanız gecikme artabilir.

::: tip Akılda tutun
Ölçekleme kararı vermeden önce üç sayıyı yazın: vektör sayısı (ve boyutu), saniyedeki sorgu sayısı ve saniyedeki yazma sayısı. Darboğaz, büyüyen sayıya göre değişir.
:::

## Zarf arkası hesabı

Mühendislikte "zarf arkası hesabı" (**back-of-the-envelope calculation**), bir zarfın arkasına sığacak kadar kısa, kaba ama yönü doğru bir tahmindir. Amaç kesin sayıyı bulmak değil, "bu iş bir makineye sığar mı, yoksa on makine mi gerekir?" sorusunu birkaç dakikada cevaplamaktır.

### Bir vektör kaç bayt?

Bir gömme vektörü (**embedding**), bir sayı listesidir. Listedeki sayı adedi vektörün boyutudur (**dimension**). Gerçek gömme modelleri yüzlerce ya da binlerce boyutlu vektör üretir; burada örnek olarak 768 boyut kullanacağız. Boyutun ne anlama geldiği [Gömme boyutları](./embedding-dimensions) konusunda anlatılır.

Bilgisayar her sayıyı belli sayıda baytla saklar. En yaygın biçim olan float32, her sayı için 4 bayt kullanır. Sayıların bellekteki biçimleri [Model ağırlıkları](../10-large-language-models/model-weights) konusunda anlatılmıştı. Buna göre bir vektörün boyu, boyut ile sayı başına bayt sayısının çarpımıdır:

```text
bir vektör     = 768 boyut × 4 bayt          = 3.072 bayt  (yaklaşık 3 KB)
bir milyon     = 1.000.000 × 3.072 bayt      = 3.072.000.000 bayt  (yaklaşık 3,1 GB)
yüz milyon     = 100.000.000 × 3.072 bayt    = 307.200.000.000 bayt  (yaklaşık 307 GB)
```

Burada 1 GB, 1 milyar bayt olarak alındı. Tek bir vektör küçücüktür; ama yüz milyon vektör, tek başına sıradan bir sunucunun belleğinden büyüktür.

### İndeks ve üst veri de yer kaplar

Vektörler belleğe sığsa bile hesap bitmez. Bir vektör veritabanı vektörlerin yanında iki şey daha saklar:

- **İndeks yapısı.** Hızlı arama için kurulan yardımcı yapı. Örneğin [HNSW](./hnsw) grafında her vektör, komşu vektörlere bağlantılar tutar. FAISS belgelerine göre HNSW'nin bellek kullanımı vektör başına `d × 4 + M × 2 × 4` bayttır. Burada `d` boyut, `M` ise bir vektörün komşu bağlantısı sayısını belirleyen ayardır. En alt katmanda her vektör `2 × M` komşuya bağlanır ve her bağlantı 4 baytlık bir tamsayıdır. `M = 32` için bu, vektör başına 256 bayt ek yük demektir.
- **Üst veri (metadata).** Her vektörün yanında saklanan bilgiler: belge kimliği, başlık, tarih, kategori, bazen metnin kendisi. Üst veri [Üst veri filtreleme](./metadata-filtering) için gereklidir. Vektör başına 200 bayt gibi küçük bir varsayım bile yüz milyon vektörde 20 GB eder.

::: warning GB ile GiB'i karıştırmak
Bellek üreticileri ve işletim sistemleri bazen 1 GB'ı 1 milyar bayt, bazen de 1.073.741.824 bayt (2'nin 30. kuvveti, doğru adıyla GiB) olarak kullanır. Aradaki fark yaklaşık %7'dir. Sınırda bir hesapta bu fark, "sığıyor" ile "sığmıyor" arasındaki fark olabilir. Hesaplarınızda hangi birimi kullandığınızı yazın ve sınıra yakın sonuçlara güvenmeyin.
:::

## Python ile bir kapasite hesaplayıcısı

Aşağıdaki fonksiyon yukarıdaki üç kalemi toplar: vektörler, HNSW grafı ve üst veri. Sonucu kopya sayısıyla çarpar, çünkü her kopya verinin tamamını taşır. Kopyalama [Vektör veritabanında kopyalama](./vector-database-replication) konusunda anlatılır.

```python
GB = 1_000_000_000


def bellek_hesabi(vektor_sayisi, vektor_bayti, hnsw_m=32, ust_veri_bayti=200, kopya_sayisi=1):
    vektorler = vektor_sayisi * vektor_bayti
    graf = vektor_sayisi * hnsw_m * 2 * 4
    ust_veri = vektor_sayisi * ust_veri_bayti
    toplam = (vektorler + graf + ust_veri) * kopya_sayisi
    return vektorler, graf, ust_veri, toplam


boyut = 768
print(f"{'vektör sayısı':>15} {'vektörler':>10} {'graf':>8} {'üst veri':>9} {'toplam':>9}")
for n in (1_000_000, 10_000_000, 100_000_000, 1_000_000_000):
    v, g, u, t = bellek_hesabi(n, boyut * 4)
    print(f"{n:>15,} {v / GB:>8.1f}GB {g / GB:>6.1f}GB {u / GB:>7.1f}GB {t / GB:>7.1f}GB")
```

```text
  vektör sayısı  vektörler     graf  üst veri    toplam
      1,000,000      3.1GB    0.3GB     0.2GB     3.5GB
     10,000,000     30.7GB    2.6GB     2.0GB    35.3GB
    100,000,000    307.2GB   25.6GB    20.0GB   352.8GB
  1,000,000,000   3072.0GB  256.0GB   200.0GB  3528.0GB
```

Kodu adım adım okuyalım:

- `vektor_bayti`, bir vektörün kaç bayt tuttuğudur. float32 vektör için `boyut * 4` verdik. Fonksiyonu bayt cinsinden kurmamızın nedeni, birazdan aynı fonksiyonu sıkıştırılmış vektörlerle de kullanacak olmamızdır.
- `graf` satırı, FAISS'in HNSW formülündeki `M × 2 × 4` kısmıdır: vektör başına `2 × M` bağlantı, her biri 4 bayt.
- `{n:>15,}` sayıyı binlik ayraçla ve sağa yaslı yazar. Python ayraç olarak virgül kullanır; Türkçede biz nokta kullanırız.

Tablo iki şey gösteriyor. Birincisi, her şey vektör sayısıyla doğru orantılı büyüyor: vektör sayısı on katına çıkınca toplam da on katına çıkıyor. İkincisi, float32 vektörlerde belleğin büyük kısmını vektörlerin kendisi kaplıyor. Bir milyar vektör, yalnızca tek kopyayla 3,5 TB eder.

Bu sayıları bir makineyle karşılaştıralım. 256 GB belleği olan bir sunucuyu düşünün. Belleğin tamamını vektörlere veremezsiniz: işletim sistemi, sorgu sırasında kullanılan geçici bellek ve büyüme payı için yer kalmalıdır. Biz kabaca %70'ini, yani yaklaşık 179 GB'ı kullanılabilir sayacağız. Bu oran bir kural değil, bir varsayımdır.

<VecScalingMemoryBudgetDiagram />

Aşağıdaki kod aynı yüz milyon vektörü farklı biçimlerde saklarsak ne olacağını hesaplıyor. Her biçimde kaç parçaya bölmemiz gerektiğini ve her parçanın iki kopyası olsaydı kaç makine gerekeceğini de buluyor:

```python
import math

GB = 1_000_000_000


def bellek_hesabi(vektor_sayisi, vektor_bayti, hnsw_m=32, ust_veri_bayti=200, kopya_sayisi=1):
    vektorler = vektor_sayisi * vektor_bayti
    graf = vektor_sayisi * hnsw_m * 2 * 4
    ust_veri = vektor_sayisi * ust_veri_bayti
    toplam = (vektorler + graf + ust_veri) * kopya_sayisi
    return vektorler, graf, ust_veri, toplam


boyut = 768
n = 100_000_000
kopya = 2
kullanilabilir_ram = 256 * GB * 0.7
bicimler = {
    "float32": boyut * 4,
    "float16": boyut * 2,
    "int8": boyut * 1,
    "ikili (1 bit)": boyut // 8,
    "PQ, 64 bayt": 64,
}
for ad, bayt in bicimler.items():
    v, g, u, tek = bellek_hesabi(n, bayt)
    parca = math.ceil(tek / kullanilabilir_ram)
    print(f"{ad:14} {bayt:>5} B/vektör  vektörler {v / GB:6.1f}GB  "
          f"toplam {tek / GB:6.1f}GB  parça {parca}  makine {parca * kopya}")
```

```text
float32         3072 B/vektör  vektörler  307.2GB  toplam  352.8GB  parça 2  makine 4
float16         1536 B/vektör  vektörler  153.6GB  toplam  199.2GB  parça 2  makine 4
int8             768 B/vektör  vektörler   76.8GB  toplam  122.4GB  parça 1  makine 2
ikili (1 bit)     96 B/vektör  vektörler    9.6GB  toplam   55.2GB  parça 1  makine 2
PQ, 64 bayt       64 B/vektör  vektörler    6.4GB  toplam   52.0GB  parça 1  makine 2
```

`math.ceil` bir sayıyı yukarı yuvarlar: 1,97 parça gerekiyorsa 2 parça kurmanız gerekir, çünkü yarım makine olmaz. Beş biçimi tek tek okuyalım:

- **float32** her sayıyı 4 baytla saklar. 352,8 GB, 179 GB'lık sınırı aşar; veri iki parçaya bölünmeli, her parçanın iki kopyasıyla dört makine gerekir.
- **float16** her sayıyı 2 baytla saklar. Vektörler yarıya iner, ama toplam 199,2 GB hala sınırın üstündedir.
- **int8** her sayıyı 1 baytla saklar. Toplam 122,4 GB'a iner ve tek parçaya sığar.
- **İkili** biçim her boyutu tek bir bitle (0 ya da 1) saklar: 768 bit, 96 bayttır.
- **PQ** (çarpım nicemleme) her vektörü sabit boyda bir koda çevirir; burada 64 bayt.

Son iki satırda ilginç bir şey var: vektörler 6–10 GB'a inmiş, ama toplam hala 50 GB'ın üstünde. Çünkü HNSW grafı (25,6 GB) ve üst veri (20 GB) sıkıştırılmadı. Vektörleri küçülttükçe, onların çevresindeki yapılar belleğin asıl sahibi olur. Bu noktadan sonra kazanç, grafı küçültmekten (`M` değerini düşürmek ya da IVF gibi daha az ek yükü olan bir indeks seçmek) ya da üst veriyi başka bir yerde tutmaktan gelir.

::: tip Akılda tutun
Bellek hesabı üç kalemdir: vektörler, indeks yapısı ve üst veri; sonuç kopya sayısıyla çarpılır. Vektörleri sıkıştırdıkça diğer iki kalem önem kazanır.
:::

## Dikey ve yatay ölçekleme

Bir sistem büyüdüğünde iki temel yol vardır.

**Dikey ölçekleme** (**vertical scaling**, "scale up"), aynı sistemi daha güçlü bir makineye taşımaktır: daha çok bellek, daha çok çekirdek, daha hızlı disk. Kodunuz değişmez, sistemin yapısı aynı kalır. Bu yüzden genellikle ilk denenecek yoldur. İki sınırı vardır: satın alabileceğiniz ya da kiralayabileceğiniz en büyük makine bir tavandır, ve tek makine tek arıza noktasıdır: o makine durursa arama da durur.

**Yatay ölçekleme** (**horizontal scaling**, "scale out"), işi birden çok makineye yaymaktır. Burada iki ayrı kol vardır ve farklı sorunları çözerler:

- **Parçalama** (**sharding**), veriyi bölerek her makineye bir kısmını vermektir. Veri miktarı sorununu çözer: 352 GB'lık veri iki makineye bölünürse her biri yaklaşık 176 GB taşır. Ayrıntılar [Vektör veritabanında parçalama](./vector-database-sharding) konusundadır.
- **Kopyalama** (**replication**), aynı verinin birden çok kopyasını farklı makinelerde tutmaktır. Sorgu yükü ve dayanıklılık sorununu çözer: iki kopya, okumaları ikiye böler ve biri çökerse diğeri cevap vermeye devam eder.

<VecScalingVerticalHorizontalDiagram />

Parçalara bölünmüş bir veride bir sorgu, birden çok makinede çalışıp sonuçları birleştirmek zorundadır. Bunun nasıl yapıldığı ve bedeli [Dağıtık vektör araması](./distributed-vector-search) konusunda anlatılır. Dağıtık sistemler, büyük modellerin birden çok GPU'ya dağıtılarak eğitilmesine benzer sorunlar taşır; o tarafı [Dağıtık eğitim](../10-large-language-models/distributed-training) konusunda görmüştünüz.

::: warning Yatay ölçeklemeye erken geçmek
Birden çok makineye yayılmış bir sistem; ağ gecikmesi, kısmi arızalar, parçalar arası dengesizlik ve daha karmaşık bir işletim getirir. Veriniz tek bir makineye rahatça sığıyorsa, önce dikey ölçeklemeyi ve aşağıdaki ölçekleme kollarını deneyin. Yatay ölçeklemeye, bir makine gerçekten yetmediğinde ya da tek arıza noktası kabul edilemez olduğunda geçin.
:::

## Ölçekleme kolları

Makine eklemeden önce, aynı veriyi daha az kaynakla sunmanın yolları vardır. Her biri bir şeyden vazgeçip başka bir şey kazanır.

**Nicemleme.** Vektörlerdeki sayıları daha az bitle saklamaya nicemleme (**quantization**) denir. Yukarıdaki tabloda float32'den int8'e geçmek vektör belleğini dörtte bire indirdi. Bedeli, sayıların biraz yuvarlanması ve bu yüzden uzaklıkların biraz yanlış hesaplanmasıdır. Yaygın çözüm, aramayı sıkıştırılmış vektörlerle yapıp en iyi adayları diskte tutulan tam vektörlerle yeniden puanlamaktır. Skaler ve ikili nicemleme [Vektör nicemleme](./vector-quantization), PQ ise [Çarpım nicemleme](./product-quantization) konusunda anlatılır.

**Boyut azaltma.** Vektörün bellekteki boyu, boyut sayısıyla doğru orantılıdır. 768 yerine 256 boyut kullanmak vektör belleğini üçte bire indirir. Bazı gömme modelleri, vektörün ilk boyutlarını tek başına kullanılabilecek biçimde eğitilir; bu sayede vektörü kısaltmak, yeni bir model eğitmeden mümkün olur. Bu konu [Gömme boyutları](./embedding-dimensions) sayfasındadır. Bedeli yine kalitedir ve kendi verinizde ölçülmelidir.

**Disk tabanlı indeksler.** Bellek (RAM) hızlıdır ama disk (SSD) aynı kapasite için çok daha ucuzdur. Bazı indeksler vektörlerin ve grafın büyük kısmını SSD'de tutup bellekte yalnızca küçük, sıkıştırılmış bir özet saklar. Bu yönde bilinen bir çalışma, 2019'da NeurIPS'te yayımlanan DiskANN'dir (Subramanya ve arkadaşları). Makaleye göre DiskANN, bir milyar noktalık bir veri kümesini yalnızca 64 GB belleği ve ucuz bir SSD'si olan tek bir iş istasyonunda indeksleyip arayabildi. SIFT1B veri kümesinde 16 çekirdekli bir makinede saniyede 5.000'den fazla sorguya, ortalama 3 milisaniyenin altında gecikmeyle ve %95'in üstünde 1-recall@1 ile cevap verdi. Bedeli, her sorgunun diske birkaç kez gitmesidir; bu yüzden SSD'nin hızı belirleyicidir.

**Üst veriyi ayırmak.** Uzun metinleri ve büyük alanları vektörlerle aynı bellekte tutmak zorunda değilsiniz. Vektör indeksinde yalnızca kimliği ve filtrelenecek birkaç alanı tutup metnin kendisini ayrı bir veritabanında ya da dosya deposunda saklamak, pahalı belleği vektörlere bırakır. Depolama düzenleri [Vektör depolama](./vector-storage) konusunda anlatılır.

**Daha az şeyi indekslemek.** Her parçanın (**chunk**) indekslenmesi gerekmez. Birbirinin kopyası olan belgeleri ayıklamak, çok kısa ya da anlamsız parçaları atmak ve parça boyunu makul tutmak, vektör sayısını doğrudan azaltır. Belgelerin parçalara nasıl bölüneceği [Belgeyi parçalama](../17-retrieval-augmented-generation/document-chunking) konusunda anlatılıyor.

::: tip Akılda tutun
Makine eklemeden önce dört kolu deneyin: nicemleme, boyut azaltma, disk tabanlı indeks ve üst veriyi ayırmak. Her biri kaliteden ya da hızdan biraz verir; bedeli kendi verinizde ölçün.
:::

## Yazma tarafı: gömme ve yeniden indeksleme süresi

Ölçeklemede çoğu zaman unutulan taraf, verinin içeri girmesidir. Yeni bir belge aranabilir hale gelmeden önce iki adımdan geçer: önce bir gömme modeli onu vektöre çevirir, sonra vektör indekse eklenir. İki adımın da bir hızı vardır.

Bu hız en çok şu durumda önem kazanır: gömme modelini değiştirdiğinizde. Farklı modellerin vektörleri birbiriyle karşılaştırılamaz, bu yüzden model değişince bütün belgeleri yeniden gömmeniz ve indeksi baştan kurmanız gerekir. Bunun nedeni [Gömme kayması](./embedding-drift) konusunda anlatılır.

Aşağıdaki kod, yüz milyon parçayı yeniden gömmenin ve indekslemenin süresini hesaplıyor. Hızlar gerçek bir ölçüm değil, örnek varsayımlardır: bir işçinin saniyede 1.000 parça gömdüğünü ve 10.000 vektörü indekse eklediğini varsayıyoruz. Kendi sisteminizde bu iki sayıyı ölçüp yerine koymalısınız.

```python
def saat(is_miktari, saniyedeki_hiz, isci_sayisi=1):
    return is_miktari / (saniyedeki_hiz * isci_sayisi) / 3600


parca_sayisi = 100_000_000
gomme_hizi = 1_000
indeks_hizi = 10_000

for isci in (1, 8, 32):
    g = saat(parca_sayisi, gomme_hizi, isci)
    i = saat(parca_sayisi, indeks_hizi, isci)
    print(f"{isci:>2} işçi: gömme {g:5.1f} saat, indeks {i:4.1f} saat")
```

```text
 1 işçi: gömme  27.8 saat, indeks  2.8 saat
 8 işçi: gömme   3.5 saat, indeks  0.3 saat
32 işçi: gömme   0.9 saat, indeks  0.1 saat
```

`saat` fonksiyonu işi toplam hıza (işçi başına hız × işçi sayısı) böler ve saniyeyi saate çevirir. Tek bir işçiyle yeniden gömme bir günden uzun sürüyor. Gömme işi her belge için ayrıdır, bu yüzden işçi sayısıyla neredeyse doğrusal hızlanır: 32 işçiyle bir saatin altına iner. İndeks tarafındaki hesap ise iyimserdir. Bir HNSW grafını kurarken her yeni vektör mevcut grafa bakar; işi işçilere bölmek o kadar kolay değildir ve graf büyüdükçe her ekleme biraz daha uzun sürer. Bu yüzden indeks süresini küçük bir denemeden doğrusal olarak büyütmek yerine, gerçek boyuta yakın bir denemeyle ölçün.

Bu hesap bir karar verdirir: model değişikliği bir gün sürecekse, eski indeksi kapatıp yenisini beklemek yerine yeni indeksi yanda kurup hazır olunca trafiği ona çevirmek gerekir. Bu sırada iki indeks birlikte durur ve bellek ihtiyacı geçici olarak iki katına çıkar.

::: warning Yeniden indeksleme belleğini hesaba katmamak
Yeni indeksi eskisinin yanında kurarken iki indeks aynı anda bellekte durur. Bazı indeks türleri kurulum sırasında ek geçici bellek de kullanır. Kapasite planınızı yalnızca sabit durumdaki boya göre yaparsanız, ilk model değişikliğinde bellek yetmez. Plana en az bir yeniden kurulum payı koyun.
:::

## Okuma tarafı: sorgu verimi ve kopya sayısı

Sorgu yükü için de basit bir hesap yapılabilir. Bir sorgunun bir çekirdeği 4 milisaniye meşgul ettiğini varsayalım. Bir çekirdek saniyede `1000 / 4 = 250` sorgu yapabilir. 16 çekirdekli bir makine teorik olarak 4.000 sorgu yapar. Ama bir makineyi sürekli %100 doldurmak gecikmeyi patlatır: kuyruklar uzar, her yeni sorgu öncekilerin bitmesini bekler. Bu yüzden hedef doluluk oranını %60 gibi bir değerde tutarız. Bu sayılar da örnek varsayımlardır.

```python
sorgu_suresi_ms = 4
cekirdek = 16
hedef_kullanim = 0.6
tek_makine_qps = cekirdek * (1000 / sorgu_suresi_ms) * hedef_kullanim
print(f"bir makine (kopya) ≈ {tek_makine_qps:,.0f} sorgu/saniye")
for hedef in (1_000, 5_000, 20_000):
    kopya = -(-hedef // tek_makine_qps)
    print(f"hedef {hedef:>6,} sorgu/saniye → en az {int(kopya)} kopya")
```

```text
bir makine (kopya) ≈ 2,400 sorgu/saniye
hedef  1,000 sorgu/saniye → en az 1 kopya
hedef  5,000 sorgu/saniye → en az 3 kopya
hedef 20,000 sorgu/saniye → en az 9 kopya
```

`-(-hedef // tek_makine_qps)` yukarı yuvarlamanın kısa bir yoludur: `//` aşağı yuvarlayarak böler, iki eksi işareti bunu yukarı yuvarlamaya çevirir. 5.000 sorgu için 5.000 / 2.400 ≈ 2,08 kopya gerekir; yukarı yuvarlanınca 3 olur.

Sorgu yükü kopyalarla bölünür, çünkü her kopya verinin tamamını taşır ve bir sorguyu tek başına cevaplayabilir. İlk satıra dikkat edin: 1.000 sorgu için tek kopya hesaben yeter, ama o tek makine çöktüğünde arama tamamen durur. Bu yüzden üretimde genellikle en az iki kopya tutulur. Kopya sayısı yalnızca yükten değil, dayanıklılıktan da gelir. Varsayılan ayarlara güvenmeyin: örneğin Qdrant belgeleri (Kasım 2026), bir koleksiyonun varsayılan olarak tek kopyayla (`replication_factor` = 1) kurulduğunu ve bir düğümün çökmesine dayanmak için bu değerin en az 2 olması gerektiğini yazar.

Veri parçalara bölünmüşse hesap değişir: her sorgu bütün parçalara gider, yani her parça her sorguyu görür. Parçalamak sorgu başına işi böler (her parça daha küçük bir alanı tarar), ama saniyedeki sorgu sayısını kopyalar artırır.

::: tip Akılda tutun
Veri büyürse parça, sorgu büyürse kopya eklenir. Kopya sayısının alt sınırını ise yük değil, arızaya dayanma ihtiyacı belirler: tek kopya, tek arıza noktasıdır.
:::

## Maliyet nereden gelir?

Bir vektör veritabanının maliyeti çoğunlukla üç kalemden gelir: bellek, işlemci ve gömme üretimi. Bellek, aynı kapasite için SSD'den ve nesne depolamasından (**object storage**) belirgin biçimde pahalıdır. Yukarıdaki hesaplar bu yüzden önemlidir: float32'den int8'e geçmek makine sayısını yarıya indirdi ve kopya sayısıyla çarpıldığında bu fark büyür. Gömme üretimi ise her yeni belge ve her model değişikliği için ödenen bir bedeldir: kendi GPU'nuzda çalıştırıyorsanız donanım süresi, bir API kullanıyorsanız token başına ücret olarak.

Bir başka karar, sistemi kendiniz mi işleteceğiniz (**self-hosted**), yoksa yönetilen bir hizmet (**managed service**) mi kullanacağınızdır. Yönetilen hizmetlerde makine, kopya ve yedek işini sağlayıcı üstlenir; siz genellikle vektör sayısı, depolama ve sorgu miktarına göre ödersiniz. Kendi işlettiğiniz sistemde makine maliyeti daha görünürdür, ama işletim emeği de sizindir. Fiyatlar sağlayıcıya ve zamana göre çok değiştiği için burada sayı vermiyoruz; karşılaştırmayı kendi vektör sayınız ve sorgu yükünüzle, güncel fiyat sayfalarından yapın. Araçlar bu bölümün sonundaki [Qdrant](./qdrant), [Milvus](./milvus), [Pinecone](./pinecone) gibi sayfalarda tanıtılır.

::: warning Rastgele vektörlerle kapasite testi yapmak
Bir indeksin hızını ve duyarlılığını ölçerken rastgele üretilmiş vektörler kullanmak kolaydır, ama yanıltıcıdır. Gerçek gömme vektörleri kümeler halinde durur; rastgele vektörler ise uzaya düzgünce yayılır ve yaklaşık arama yöntemleri onlarda çok daha kötü çalışır. [FAISS](./faiss) sayfasındaki denemede aynı indeks, kümeli verilerde ve düzgün rastgele verilerde çok farklı duyarlılık verdi. Kapasite testini, gerçek verinizden alınmış bir örnekle ve gerçek sorgulara benzeyen sorgularla yapın.
:::

::: danger Kapasite kısıtı yüzünden güvenlik filtresinden vazgeçmek
Bellek sıkışınca, filtrelemede kullanılan alanları (kiracı kimliği, erişim izni) indeksten çıkarmak ve filtrelemeyi sonradan uygulama kodunda yapmak cazip gelebilir. Bu, en yakın k sonucun hepsinin başka bir müşteriye ait çıkması ve kullanıcıya boş ya da eksik cevap dönmesi gibi hatalara, kodda bir yanlışlık olursa da başka müşterinin belgelerinin sızmasına yol açar. Erişim kontrolü alanlarını, kapasite planında baştan yer ayırarak indeksin yanında tutun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Ölçekleme | Scaling | Yük büyüdüğünde sistemin istenen hız ve güvenilirlikte çalışmaya devam etmesini sağlamak. |
| Zarf arkası hesabı | Back-of-the-envelope calculation | Kaba ama yönü doğru, birkaç dakikalık kapasite tahmini. |
| Dikey ölçekleme | Vertical scaling (scale up) | Sistemi daha güçlü bir makineye taşımak. |
| Yatay ölçekleme | Horizontal scaling (scale out) | İşi birden çok makineye yaymak. |
| Parçalama | Sharding | Veriyi bölüp her makineye bir kısmını vermek. |
| Kopyalama | Replication | Aynı verinin birden çok kopyasını farklı makinelerde tutmak. |
| Saniyedeki sorgu sayısı | Queries per second (QPS) | Bir sistemin bir saniyede cevapladığı arama sayısı. |
| Nicemleme | Quantization | Sayıları daha az bitle saklayarak vektörleri küçültmek. |
| Disk tabanlı indeks | Disk-based index | Verinin çoğunu SSD'de tutup bellekte yalnızca küçük bir özet saklayan indeks. |
| Yönetilen hizmet | Managed service | Makineleri, kopyaları ve yedekleri sağlayıcının işlettiği hizmet. |

## Özet

::: tip Özet
- Vektör veritabanında yük üç yönden büyür: veri miktarı, sorgu yükü ve yazma yükü. Her biri farklı bir darboğaz yaratır.
- Bir float32 vektör `boyut × 4` bayttır. 768 boyutlu yüz milyon vektör yalnızca kendisi için yaklaşık 307 GB ister.
- Bellek hesabına indeks yapısını (HNSW için FAISS belgelerine göre vektör başına `M × 2 × 4` bayt ek) ve üst veriyi ekleyin, sonucu kopya sayısıyla çarpın.
- Dikey ölçekleme basittir ama bir tavanı ve tek arıza noktası vardır. Yatay ölçeklemede parçalama veri miktarını, kopyalama sorgu yükünü ve dayanıklılığı çözer.
- Makine eklemeden önce nicemleme, boyut azaltma, disk tabanlı indeksler (DiskANN, 2019) ve üst veriyi ayırmak denenmelidir. Vektörler küçüldükçe graf ve üst veri belleğin asıl sahibi olur.
- Gömme modelini değiştirmek bütün veriyi yeniden gömmeyi ve indeksi yeniden kurmayı gerektirir; bu süreyi ve bu sırada iki katına çıkan belleği önceden hesaplayın.
- Kapasite testlerini rastgele vektörlerle değil, gerçek verinizden alınmış örneklerle yapın.
:::

## Kaynaklar

- [FAISS wiki: Guidelines to choose an index](https://github.com/facebookresearch/faiss/wiki/Guidelines-to-choose-an-index)
- [Subramanya ve arkadaşları (2019): DiskANN: Fast Accurate Billion-point Nearest Neighbor Search on a Single Node (NeurIPS)](https://papers.nips.cc/paper/2019/hash/09853c7fb1d3f8ee67a61b6bf4a7f8e6-Abstract.html)
- [Qdrant belgeleri: Distributed deployment](https://qdrant.tech/documentation/scaling/distributed_deployment/)
