---
title: Vektör veritabanında kopyalama (Vector Database Replication)
description: Vektör veritabanında kopyaların neden tutulduğu (erişilebilirlik, okuma verimi, dayanıklılık), lider-izleyici düzeni ve kopyalama günlüğü, güçlü, oturum ve nihai tutarlılık, R + W > N çoğunluk kuralı, Milvus'un tutarlılık seviyeleri ve Qdrant'ın yazma ve okuma tutarlılığı ayarları, bir kopyanın geride kalması, çökmesi ve yetişmesinin standart kütüphaneyle benzetimi, kopyalama ile yedeğin farkı ve kişisel verinin silinmesi.
---

# Vektör veritabanında kopyalama (Vector Database Replication)

Bir vektör veritabanı tek bir makinede çalışıyorsa, o makine durduğunda arama da durur. Kopyalama, aynı verinin birden çok makinede tutulmasıdır: biri çökerse diğeri cevap verir, sorgu yükü de kopyalar arasında paylaşılır. Bu sayfada kopyaların nasıl güncel tutulduğunu, bir kopya geride kaldığında aramanın ne göreceğini ve gerçek sistemlerin size bu konuda hangi seçenekleri sunduğunu göreceksiniz.

::: info Bu konuda
- Kopyalama neden yapılır: erişilebilirlik, okuma verimi, dayanıklılık
- Lider-izleyici düzeni ve kopyalama günlüğü
- Python ile geride kalan, çöken ve yetişen bir kopya
- Tutarlılık: güçlü, oturum ve nihai
- R + W > N: çoğunluk kuralı
- Gerçek sistemlerde tutarlılık ayarları: Milvus ve Qdrant
- Arıza, kurtarma ve kopyalama ile yedeğin farkı
:::

## Kopyalama neden yapılır?

Kopyalama (**replication**), aynı verinin birden çok kopyasını (**replica**) farklı makinelerde tutmaktır. Her kopya verinin tamamını, yani bütün vektörleri, indeksi ve üst veriyi taşır. Üç amaca hizmet eder:

- **Erişilebilirlik (availability).** Bir makine çöktüğünde, güncellendiğinde ya da ağdan koptuğunda diğer kopyalar aramaya cevap vermeye devam eder.
- **Okuma verimi (read throughput).** Her kopya bir sorguyu tek başına cevaplayabildiği için, sorgular kopyalar arasında paylaştırılabilir. Üç kopya, kabaca üç kat sorgu kaldırır. Kopyalar kuyruk gecikmesini kısaltmaya da yarar: yavaş kalan bir isteğin aynısı başka bir kopyaya gönderilip ilk gelen cevap kullanılabilir. Dean ve Barroso'nun (2013) yedek istek (**hedged request**) dediği bu yöntem [Dağıtık vektör araması](./distributed-vector-search) konusunda anlatılır.
- **Dayanıklılık (durability).** Bir makinenin diski bozulduğunda veri kaybolmaz, çünkü başka makinelerde de vardır.

Kopyalama, [parçalamadan](./vector-database-sharding) farklı bir iş yapar. Parçalama veriyi böler: her makine verinin bir kısmını taşır ve veri miktarı sorununu çözer. Kopyalama ise veriyi çoğaltır: her kopya aynı veriyi taşır ve yük ile arıza sorununu çözer. Büyük sistemler ikisini birlikte kullanır: veri parçalara bölünür, her parçanın da birkaç kopyası tutulur. Bu düzenin bellek hesabı [Vektör veritabanını ölçekleme](./vector-database-scaling) konusundadır.

Kopyalamanın bir bedeli vardır: her yazma, her kopyaya ulaşmak zorundadır. Kopya eklemek okuma verimini artırır, ama yazma verimini artırmaz; tersine, her yeni kopya yazma işini biraz daha artırır. Gömme vektörleri genellikle bir kez yazılıp çok kez okunduğu için bu takas çoğu arama sisteminde kabul edilebilirdir.

::: tip Akılda tutun
Parçalama veriyi böler, kopyalama çoğaltır. Kopyalar okuma verimini ve dayanıklılığı artırır, yazma işini ise artırır.
:::

## Lider-izleyici düzeni

Kopyaları güncel tutmanın en yaygın yolu lider-izleyici (**leader-follower**) düzenidir. Eski kaynaklarda buna "primary-replica" ya da "master-slave" de denir. Kopyalardan biri lider seçilir; bütün yazmalar ona gider. Diğer kopyalar izleyicidir: liderin yaptığı değişiklikleri aynı sırayla kendilerine uygular.

Değişikliklerin sırası bir günlükle (**log**) korunur. Lider her yazmayı önce günlüğün sonuna ekler, sonra uygular. Veritabanlarında bu günlüğe çoğu zaman önceden yazma günlüğü (**write-ahead log**, WAL) denir: değişiklik, veriye uygulanmadan önce günlüğe yazılır ki makine yarıda çökerse günlükten tamamlanabilsin. İzleyiciler bu günlüğü okur ve her kaydı sırayla uygular. Her kopya, günlükte nereye kadar uyguladığını bir sayı olarak bilir.

<VecReplicationLeaderFollowerDiagram />

Günlük iki işe yarar. Birincisi, bütün kopyalar değişiklikleri aynı sırayla uygular; bir belge önce eklenip sonra silindiyse, hiçbir kopya onu önce silip sonra eklemez. İkincisi, bir kopya bir süre koptuğunda verinin tamamını baştan kopyalamak gerekmez: kopya, günlükte kaldığı yerden devam eder.

Lider ile izleyiciler arasında her zaman küçük bir gecikme vardır: kayıt ağdan geçmeli, izleyici onu uygulamalı, vektör indekse eklenmelidir. Buna kopyalama gecikmesi (**replication lag**) denir. Gecikme genellikle milisaniyeler düzeyindedir, ama bir izleyici yoğunsa, ağ yavaşsa ya da büyük bir toplu yükleme yapılıyorsa saniyelere ya da dakikalara uzayabilir.

## Python ile geride kalan bir kopya

Aşağıdaki kod bir lideri ve iki izleyiciyi zaman adımlarıyla canlandırıyor. Her adımı bir "saniye" gibi düşünebilirsiniz. Lider her yazmayı günlüğe ekler. B izleyicisi kayıtları 1 adım, C izleyicisi 3 adım gecikmeyle uygular. 3. adımda C çöker, 7. adımda geri gelir.

```python
class Kopya:
    def __init__(self, ad, gecikme):
        self.ad = ad
        self.gecikme = gecikme
        self.uygulanan = 0
        self.belgeler = set()
        self.calisiyor = True

    def ilerlet(self, gunluk, simdi):
        if not self.calisiyor:
            return
        while self.uygulanan < len(gunluk):
            yazma_zamani, belge = gunluk[self.uygulanan]
            if yazma_zamani + self.gecikme > simdi:
                break
            self.belgeler.add(belge)
            self.uygulanan += 1


gunluk = []
lider = Kopya("lider", gecikme=0)
izleyiciler = [Kopya("B", gecikme=1), Kopya("C", gecikme=3)]
yazmalar = {0: "b1", 1: "b2", 2: "b3", 4: "b4", 5: "b5"}

print("t  lider  B  C   olay")
for simdi in range(10):
    olay = ""
    if simdi in yazmalar:
        gunluk.append((simdi, yazmalar[simdi]))
        olay = f"yaz {yazmalar[simdi]}"
    if simdi == 3:
        izleyiciler[1].calisiyor = False
        olay = "C çöktü"
    if simdi == 7:
        izleyiciler[1].calisiyor = True
        olay = "C geri geldi"
    for kopya in [lider, *izleyiciler]:
        kopya.ilerlet(gunluk, simdi)
    sayilar = [len(k.belgeler) for k in [lider, *izleyiciler]]
    print(f"{simdi}  {sayilar[0]:>5}  {sayilar[1]}  {sayilar[2]}   {olay}")
```

```text
t  lider  B  C   olay
0      1  0  0   yaz b1
1      2  1  0   yaz b2
2      3  2  0   yaz b3
3      3  3  0   C çöktü
4      4  3  0   yaz b4
5      5  4  0   yaz b5
6      5  5  0   
7      5  5  4   C geri geldi
8      5  5  5   
9      5  5  5   
```

Kodun parçaları:

- `gunluk`, `(yazma zamanı, belge)` çiftlerinden oluşan bir listedir. Yalnızca sonuna ekleniyor; hiçbir kayıt sonradan değişmiyor.
- Her kopyanın `uygulanan` sayacı, günlükte kaç kaydı uyguladığını tutar. `ilerlet` metodu, zamanı gelmiş kayıtları bu sayaçtan başlayarak sırayla uygular. Bir kaydın zamanı gelmemişse durur, çünkü sırayı bozmamak için sonraki kayıtlara atlayamaz.
- `calisiyor` yanlışsa kopya hiçbir şey uygulamaz; çökmüş bir makine böyle temsil ediliyor.

Tabloyu okuyalım. B her zaman liderin bir adım gerisindedir: 2. adımda lider 3 belge görürken B 2 belge görür. C'nin gecikmesi 3 adımdır; ilk kaydı (b1) 3. adımda uygulayacaktı ama tam o adımda çöktü. C 7. adıma kadar hiç belge görmez. Geri geldiğinde baştan başlamaz: `uygulanan` sayacı 0'da kaldığı için günlüğü oradan okur ve zamanı gelmiş dört kaydı (b1–b4) bir anda uygular. b5'i bir adım sonra uygular ve 8. adımda herkes aynı noktadadır.

Bu tablonun arama için anlamı şudur: 2. adımda B'ye gelen bir arama b3'ü bulamaz, 5. adımda C'ye gelen bir arama hiçbir belgeyi bulamaz. İki arama da hata vermez; yalnızca eksik sonuç döndürür.

::: tip Akılda tutun
İzleyiciler lideri bir günlükten, aynı sırayla ve biraz geriden izler. Geride kalan bir kopyaya gelen arama hata vermez, eksik sonuç verir. Çöken kopya günlükte kaldığı yerden yetişir.
:::

## Tutarlılık: hangi kopyadan okunacak?

Bir yazmanın bütün kopyalarda görünmesi zaman aldığına göre, bir aramanın ne görmesi gerektiği bir karar konusudur. Bu karara tutarlılık (**consistency**) denir. Basit bir örnekle düşünelim: bir kullanıcı sisteme yeni bir belge yükledi ve hemen ardından o belgeyi arıyor. Arama, belgeyi henüz uygulamamış bir izleyiciye giderse kullanıcı "yükledim ama bulamıyorum" der.

<VecReplicationConsistencyDiagram />

Üç yaygın seviye vardır:

- **Güçlü tutarlılık (strong consistency).** Her okuma, o ana kadar tamamlanmış bütün yazmaları görür. Bunu sağlamanın yolları ya liderden okumak ya da okumayı yapan kopyanın yetişmesini beklemektir. En güvenilir seçenektir, ama okuma yükünü lidere yığar ya da gecikmeyi artırır.
- **Oturum tutarlılığı (session consistency).** Bir istemci, kendi yaptığı yazmaları her zaman görür; başkalarının yazmalarını ise biraz geriden görebilir. "Kendi yazdığını okuma" (**read-your-writes**) da denir. Yukarıdaki kullanıcı örneğini çözer ve güçlü tutarlılıktan ucuzdur.
- **Nihai tutarlılık (eventual consistency).** Okuma, herhangi bir kopyaya gider ve o kopya ne görüyorsa onu döndürür. Yeni yazmalar bir süre görünmeyebilir; yazmalar durursa bütün kopyalar sonunda aynı noktaya gelir. En hızlı seçenektir.

Aşağıdaki kod bu üç seviyenin bir okumayı hangi kopyaya gönderdiğini gösteriyor. Durum, yukarıdaki benzetimin bir anına benziyor: lider 5 kaydı, B 4 kaydı, C 2 kaydı uygulamış. Nihai tutarlılıkta en kötü durumu görmek için en geride kalan kopyayı seçiyoruz.

```python
uygulanan = {"lider": 5, "B": 4, "C": 2}
belgeler = ["b1", "b2", "b3", "b4", "b5"]


def kopya_sec(seviye, oturum_konumu=0):
    if seviye == "güçlü":
        return "lider"
    if seviye == "oturum":
        uygunlar = [ad for ad, konum in uygulanan.items() if konum >= oturum_konumu and ad != "lider"]
        return uygunlar[0] if uygunlar else "lider"
    return min(uygulanan, key=uygulanan.get)


for seviye, konum in [("güçlü", 0), ("oturum", 4), ("oturum", 5), ("nihai", 0)]:
    ad = kopya_sec(seviye, konum)
    print(f"{seviye:6} (son yazma {konum}) → {ad:5} görülen: {belgeler[:uygulanan[ad]]}")
```

```text
güçlü  (son yazma 0) → lider görülen: ['b1', 'b2', 'b3', 'b4', 'b5']
oturum (son yazma 4) → B     görülen: ['b1', 'b2', 'b3', 'b4']
oturum (son yazma 5) → lider görülen: ['b1', 'b2', 'b3', 'b4', 'b5']
nihai  (son yazma 0) → C     görülen: ['b1', 'b2']
```

- **Güçlü** seviye her okumayı lidere gönderir ve beş belgenin hepsini görür.
- **Oturum** seviyesi, istemcinin son yazmasının günlükteki konumunu hatırlar. Son yazması 4. kayıtsa, o kaydı uygulamış herhangi bir izleyici (B) yeterlidir; lider yorulmaz. Son yazması 5. kayıtsa hiçbir izleyici yetişmemiştir ve okuma lidere düşer.
- **Nihai** seviye herhangi bir kopyayı kabul eder; şanssızsa C'ye düşer ve yalnızca iki belge görür.

`min(uygulanan, key=uygulanan.get)` sözlükteki anahtarlardan değeri en küçük olanı, yani en geride kalan kopyayı seçer.

::: warning Yazdıktan hemen sonra izleyiciden okumak
Belge yükleyip hemen arayan bir arayüz, nihai tutarlılıkla çalışan bir sistemde "belge bulunamadı" hatasına benzeyen sonuçlar verir. Hata ayıklaması zordur, çünkü birkaç saniye sonra aynı arama doğru sonucu verir. Kullanıcının kendi yazmasını hemen görmesi gereken akışlarda oturum ya da güçlü tutarlılık kullanın; geri kalan okumalarda daha hızlı seviyeyle devam edebilirsiniz.
:::

## R + W > N: çoğunluk kuralı

Liderli düzenin dışında, bazı sistemler yazmaları ve okumaları birden çok kopyaya aynı anda gönderir ve belli sayıda kopyanın onayını bekler. Burada üç sayı vardır:

- `N`: kopya sayısı,
- `W`: bir yazmanın başarılı sayılması için onay vermesi gereken kopya sayısı,
- `R`: bir okumanın sorduğu kopya sayısı.

Kural basittir: `R + W > N` ise, her okuma en az bir güncel kopyaya denk gelir. Nedeni şudur: yazma W kopyaya, okuma R kopyaya dokunur; ikisinin toplamı kopya sayısından büyükse, bu iki küme en az bir kopyada kesişmek zorundadır. Üç kopyada `W = 2, R = 2` seçerseniz `2 + 2 = 4 > 3` olur; hangi iki kopyaya yazarsanız yazın ve hangi iki kopyadan okursanız okuyun, en az bir kopya ortaktır. Yarıdan fazla kopyaya çoğunluk (**quorum**) denir; üç kopyada çoğunluk ikidir.

Aşağıdaki kod bu kuralı bütün durumları tek tek deneyerek doğruluyor. `itertools.combinations(kopyalar, w)`, üç kopyadan w tanesini seçmenin bütün yollarını üretir.

```python
from itertools import combinations

kopyalar = ["A", "B", "C"]
n = len(kopyalar)

print("W  R  R+W>N  her okuma yeni yazmayı görür mü?")
for w in range(1, n + 1):
    for r in range(1, n + 1):
        her_zaman = all(
            set(yazilan) & set(okunan)
            for yazilan in combinations(kopyalar, w)
            for okunan in combinations(kopyalar, r)
        )
        print(f"{w}  {r}  {str(r + w > n):5}  {'evet' if her_zaman else 'hayır'}")
```

```text
W  R  R+W>N  her okuma yeni yazmayı görür mü?
1  1  False  hayır
1  2  False  hayır
1  3  True   evet
2  1  False  hayır
2  2  True   evet
2  3  True   evet
3  1  True   evet
3  2  True   evet
3  3  True   evet
```

Her `(w, r)` çifti için kod, olası her yazma kümesini olası her okuma kümesiyle karşılaştırıyor. `set(yazilan) & set(okunan)` iki kümenin kesişimidir; boş küme Python'da yanlış sayılır. `all(...)` bütün karşılaştırmalarda kesişim varsa doğru döner. Sonuç sütunu, `R + W > N` sütunuyla her satırda aynı.

Tablo bir takası da gösteriyor. `W = 3, R = 1` güncel okuma sağlar ve okumaları çok hızlandırır, ama tek bir kopya çöktüğünde hiçbir yazma başarılı olamaz. `W = 1, R = 3` ise yazmaları hızlandırır, okumaları her kopyaya gönderir. `W = 2, R = 2` iki tarafı dengeler ve bir kopyanın çökmesine dayanır.

::: tip Akılda tutun
`R + W > N` ise okuma ve yazma kümeleri en az bir kopyada kesişir. W büyüdükçe yazmalar yavaşlar ve arızalara karşı kırılganlaşır; R büyüdükçe okumalar pahalanır.
:::

## Gerçek sistemlerde tutarlılık ayarları

Vektör veritabanları bu seçenekleri farklı adlarla sunar. Aşağıdaki iki örnek, Kasım 2026'daki resmi belgelerden alınmıştır. Ayrıntılar ve varsayılanlar sürümden sürüme değişebilir; kullandığınız sürümün belgelerine bakın.

**Milvus** dört tutarlılık seviyesi sunar: Strong, Bounded (sınırlı eskilik, **bounded staleness**), Session ve Eventually. Belgelere göre varsayılan seviye Bounded'dır: kısa bir zaman penceresi içinde eski veri görülebilir, ama bu pencerenin dışında veri tutarlıdır. Milvus seviyeyi bir zaman damgasıyla uygular. Strong seviyede bu damga en yeni sistem zamanına eşitlenir, yani arama o ana kadarki bütün yazmaları görmek zorundadır. Session seviyesinde, istemcinin son yazmasının zaman damgası kullanılır; bu, yukarıdaki oturum örneğimizin aynısıdır. Eventually seviyesinde damga çok küçük bir değere çekilir ve tutarlılık denetimi atlanır. Seviye, arama ya da sorgu yapılırken seçilebilir. Milvus [Milvus](./milvus) sayfasında ayrıntılı tanıtılır.

**Qdrant** kopya sayısını koleksiyon düzeyinde `replication_factor` ile ayarlar; belgelere göre varsayılan değer 1'dir, yani ek kopya tutulmaz. Yazmalar için `write_consistency_factor` bir yazmanın istemciye "tamam" denmeden önce kaç kopyada onaylanması gerektiğini belirler; varsayılan 1'dir. Okumalar için `consistency` parametresi şu değerleri alabilir: bir sayı (o kadar rastgele kopyaya sorar ve hepsinde bulunan noktaları döndürür; varsayılan 1), `majority` (bütün kopyalara sorar, çoğunluğunda bulunan noktaları döndürür), `quorum` (rastgele seçilen bir çoğunluğa sorar, hepsinde bulunan noktaları döndürür) ve `all` (bütün kopyalara sorar, hepsinde bulunan noktaları döndürür). Yazmaların sırası için `write_ordering` üç değer alır: `weak` (varsayılan, ek bir garanti yok), `medium` (yazmalar dinamik olarak seçilen bir lider üzerinden sıralanır) ve `strong` (yazmalar kalıcı bir lider üzerinden sıralanır; lider çökerse yazmalar durabilir). Qdrant [Qdrant](./qdrant) sayfasında ayrıntılı tanıtılır.

İki sistemin dili farklı olsa da sordukları soru aynıdır: bir okuma, kaç kopyanın ne kadar güncel olmasını beklemeli? Daha güçlü seviye daha güncel ama daha yavaş, daha zayıf seviye daha hızlı ama belki eski cevap demektir.

::: warning Varsayılan ayarların dayanıklılık sağladığını sanmak
Hem Qdrant'ta hem de birçok sistemde varsayılan kopya sayısı 1'dir. Birden çok makineli bir küme kurmak, verinin kopyalandığı anlamına gelmez: kopya sayısı 1 ise her parça tek bir makinededir ve o makine çökünce o parçanın verisi aranamaz. Kurulumdan sonra koleksiyonunuzun kopya sayısını ve yazma onayı ayarını açıkça denetleyin.
:::

## Arıza ve kurtarma

Bir kopya çöktüğünde ne olacağı, çökenin izleyici mi lider mi olduğuna bağlıdır.

**Bir izleyici çökerse**, sistem okumaları diğer kopyalara yönlendirir. İzleyici geri geldiğinde, benzetimdeki C gibi, günlükte kaldığı yerden yetişir. Günlük o kadar eskiye gitmiyorsa (günlükler sınırsız tutulmaz, eski kayıtlar silinir), kopya verinin bir anlık görüntüsünü (**snapshot**) alıp ondan sonrasını günlükten tamamlar. Qdrant belgelerine göre (Kasım 2026) yanıt vermeyen kopyalar "ölü" olarak işaretlenir, yazma almaz ve yazma onayı sayımına katılmaz; tekrar erişilebilir olduklarında, istek almaya başlamadan önce otomatik olarak kurtarılırlar. Qdrant 1.9.0'dan beri bu kurtarmada eksik kalan günlük kayıtlarını aktaran bir yöntem (`wal_delta`) kullanılır; eksik kısım günlükten çözülemezse kayıtları tek tek aktaran başka bir yönteme (`stream_records`) geçilir.

**Lider çökerse**, kalan kopyalardan biri yeni lider seçilmelidir. Bu seçim için genellikle Raft gibi bir uzlaşma protokolü (**consensus protocol**) kullanılır: kopyalar, çoğunluğun onayıyla tek bir lider üzerinde anlaşır. Qdrant, belgelerine göre küme yapısını ve koleksiyon tanımlarını düğümler arasında tutarlı tutmak için Raft kullanır. Seçim bitene kadar yazmalar kısa bir süre durabilir.

Lider seçiminin en tehlikeli durumu, ağ bölünmesi sonucu iki kopyanın aynı anda kendini lider sanmasıdır. Buna "bölünmüş beyin" (**split brain**) denir: iki lider farklı yazmaları kabul eder ve sonra bunları uzlaştırmak mümkün olmayabilir. Çoğunluk onayı istemek bu yüzden önemlidir: iki tarafın ancak biri çoğunluğa sahip olabilir.

::: warning Bütün kopyaları aynı yere koymak
Üç kopyanın üçü de aynı fiziksel makinede, aynı rafta ya da aynı veri merkezinde duruyorsa, o makinenin, rafın ya da veri merkezinin elektriği kesildiğinde üçü birden kaybolur. Kopyalar arızaya ancak birbirinden bağımsız yerlerde durdukları ölçüde dayanır. Kopyaları farklı makinelere ve mümkünse farklı erişilebilirlik bölgelerine dağıtın.
:::

## Kopyalama yedek değildir

Kopyalama, makine arızalarına karşı korur, ama hatalara karşı korumaz. Bir uygulama hatası bütün belgeleri silerse, bu silme işlemi de günlüğe yazılır ve her kopyaya sadakatle uygulanır. Yanlış bir gömme modeliyle bütün vektörlerin üstüne yazılırsa, kopyalar da yanlış vektörleri taşır.

Bu yüzden kopyalamaya ek olarak düzenli yedek (**backup**) gerekir: belli bir andaki verinin, sistemden bağımsız bir yerde saklanan bir anlık görüntüsü. Yedekten geri dönmek, kopyalamanın düzeltemeyeceği hataları düzeltir. Gömme vektörleri söz konusu olduğunda yedeğe bir şey daha eklemek iyi olur: vektörleri hangi gömme modelinin hangi sürümünün ürettiği. Model kaybolursa, eski vektörlerle karşılaştırılabilir yeni sorgu vektörleri üretemezsiniz.

::: tip Akılda tutun
Kopyalama makine arızasına karşı korur, hatalı yazmaya karşı korumaz: silme de kopyalanır. Kopyaların yanında, sistemden bağımsız saklanan yedekler tutun.
:::

::: danger Kişisel verinin her kopyadan silinmesi
Bir kullanıcı verisinin silinmesini istediğinde (KVKK ve GDPR gibi düzenlemeler bu hakkı tanır), silme işleminin her kopyaya, her anlık görüntüye ve her yedeğe ulaşması gerekir. Gömme vektörleri de kişisel veri sayılabilir, çünkü metnin anlamını taşırlar ve bazı durumlarda içerik hakkında bilgi sızdırabilirler. Silme işleminin kopyalara ulaştığını doğrulayın, yedeklerin saklama süresini belirleyin ve yedekten geri dönüldüğünde silinmiş verinin geri gelmemesi için silme kayıtlarını ayrıca tutun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Kopyalama | Replication | Aynı verinin birden çok kopyasını farklı makinelerde tutmak. |
| Kopya | Replica | Verinin tamamını taşıyan, bağımsız cevap verebilen bir örnek. |
| Lider-izleyici | Leader-follower | Yazmaların lidere gittiği, izleyicilerin değişiklikleri aynı sırayla uyguladığı düzen. |
| Önceden yazma günlüğü | Write-ahead log (WAL) | Değişikliklerin, veriye uygulanmadan önce sırayla yazıldığı günlük. |
| Kopyalama gecikmesi | Replication lag | Bir yazmanın liderde görünmesiyle izleyicide görünmesi arasındaki süre. |
| Tutarlılık | Consistency | Bir okumanın hangi yazmaları görmesinin garanti edildiği. |
| Güçlü tutarlılık | Strong consistency | Her okumanın tamamlanmış bütün yazmaları gördüğü seviye. |
| Oturum tutarlılığı | Session consistency | İstemcinin kendi yazmalarını her zaman gördüğü seviye. |
| Nihai tutarlılık | Eventual consistency | Yeni yazmaların bir süre görünmeyebildiği, sonunda bütün kopyaların yetiştiği seviye. |
| Çoğunluk | Quorum | Kopyaların yarısından fazlası; okuma ve yazma kümelerinin kesişmesini sağlar. |
| Uzlaşma protokolü | Consensus protocol | Kopyaların tek bir lider ya da karar üzerinde anlaşmasını sağlayan yöntem (Raft gibi). |
| Bölünmüş beyin | Split brain | İki kopyanın aynı anda kendini lider sandığı durum. |
| Anlık görüntü | Snapshot | Verinin belli bir andaki tam kopyası. |
| Yedek | Backup | Sistemden bağımsız saklanan, geri dönülebilecek anlık görüntü. |

## Özet

::: tip Özet
- Kopyalama aynı veriyi birden çok makinede tutar: erişilebilirlik, okuma verimi ve dayanıklılık sağlar. Yazma işini ise azaltmaz, artırır.
- Lider-izleyici düzeninde yazmalar lidere gider ve bir günlükle aynı sırayla izleyicilere aktarılır. İzleyiciler biraz geriden gelir; çöken bir kopya günlükte kaldığı yerden yetişir.
- Geride kalan bir kopyaya gelen arama hata vermez, eksik sonuç döndürür. Tutarlılık seviyesi bu pencerede ne olacağını belirler: güçlü (güncel, yavaş), oturum (kendi yazmanızı görürsünüz), nihai (hızlı, belki eski).
- `R + W > N` ise her okuma en az bir güncel kopyaya denk gelir; üç kopyada `W = 2, R = 2` dengeli bir seçimdir.
- Milvus dört seviye sunar (Strong, Bounded, Session, Eventually) ve varsayılanı Bounded'dır. Qdrant'ta `replication_factor` ve `write_consistency_factor` varsayılan olarak 1'dir; okuma tutarlılığı sayı, `majority`, `quorum` ya da `all` olabilir (belgeler, Kasım 2026).
- Lider çökünce Raft gibi bir uzlaşma protokolüyle yeni lider seçilir; kopyaları bağımsız yerlere dağıtın.
- Kopyalama yedek değildir: silme işlemleri de kopyalanır. Kişisel verinin silinmesi her kopyaya ve yedeğe ulaşmalıdır.
:::

## Kaynaklar

- [Milvus belgeleri: Consistency Level](https://milvus.io/docs/consistency.md)
- [Qdrant belgeleri: Consistency Guarantees](https://qdrant.tech/documentation/scaling/consistency-guarantees/)
- [Qdrant belgeleri: Distributed deployment](https://qdrant.tech/documentation/scaling/distributed_deployment/)
- [Dean ve Barroso (2013): The Tail at Scale (Communications of the ACM, PDF)](https://www.barroso.org/publications/TheTailAtScale.pdf)
