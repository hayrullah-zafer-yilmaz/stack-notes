---
title: Vektör veritabanları (Vector Databases)
description: Vektör veritabanının bir vektör kütüphanesine eklediği katmanlar (CRUD, kalıcılık, üst veri, filtreleme, kiracılar, yetki, ölçekleme), bir kaydın parçaları, standart kütüphaneyle küçük bir vektör deposu, araç aileleri ve konu sayfaları, vektör veritabanına ne zaman gerek olmadığı, seçim soruları, tuzaklar ve güvenlik.
---

# Vektör veritabanları (Vector Databases)

Bir gömme modeli metinleri, görüntüleri ya da sesleri vektörlere çevirir. Bu vektörleri bir yerde saklamanız, yenileri geldikçe eklemeniz, eskileri silmeniz ve bir sorguya en çok benzeyenleri hızla bulmanız gerekir. Vektör veritabanı bu işlerin hepsini tek bir sistemde toplar. Bu sayfada bir vektör veritabanının bir arama kütüphanesinden farkını, küçük bir örneğini, araç ailelerini ve ona ne zaman ihtiyaç olmadığını göreceksiniz.

::: info Bu konuda
- Kısa hatırlatma: vektörler, benzerlik ve en yakın komşu
- Kütüphane ile veritabanı arasındaki fark
- Bir kaydın parçaları: kimlik, vektör, üst veri
- Standart kütüphaneyle küçük bir vektör deposu
- Araç aileleri: kütüphaneler, vektör veritabanları, eklentiler, arama motorları
- Ne zaman vektör veritabanı gerekmez?
- Seçerken sorulacak sorular, tuzaklar ve güvenlik
:::

## Kısa bir hatırlatma

Gömme vektörü (**embedding**), bir metnin ya da başka bir verinin anlamını taşıyan sayı listesidir. "Kargom gelmedi" ile "Paketim hala ulaşmadı" cümlelerinin vektörleri birbirine yakın, "Faturamı göremiyorum" cümlesininki ise uzaktır. Gerçek gömme modelleri yüzlerce ya da binlerce boyutlu (**dimension**) vektörler üretir ve bu sayıları veriden öğrenir. Bu sayfadaki örneklerde elle yazılmış 4 boyutlu vektörler kullanacağız, çünkü küçük vektörlerde ne olduğunu gözle izleyebilirsiniz. Kavramın kendisi [Gömme vektörleri](./embeddings) konusunda anlatılır.

İki vektörün ne kadar benzediğini bir benzerlik ölçüsüyle hesaplarız. En yaygını kosinüs benzerliğidir (**cosine similarity**): iki vektör aynı yönü gösteriyorsa 1'e yakın, ilgisizse 0'a yakın bir sayı verir. Formülü ve hesabı [Kosinüs benzerliği](./cosine-similarity) konusundadır. Bir sorguya en çok benzeyen k vektörü bulma işine de k en yakın komşu araması (**k-nearest neighbors**, kNN) denir; [Benzerlik ve en yakın komşu araması](./nearest-neighbor-search) konusu bu problemi tanıtır.

Bütün vektörleri tek tek karşılaştırmak küçük veride hızlıdır, ama milyonlarca vektörde yavaşlar. Bu yüzden aramayı hızlandıran indeks (**index**) yapıları kullanılır. Yaklaşık en yakın komşu (**approximate nearest neighbor**, ANN) indeksleri, çok az doğruluktan vazgeçerek aramayı büyük ölçüde hızlandırır ([Yaklaşık en yakın komşu araması](./approximate-nearest-neighbor)).

## Kütüphane ile veritabanı arasındaki fark

FAISS gibi bir vektör arama kütüphanesi tek bir işi çok iyi yapar: ona vektörleri verirsiniz, o bir indeks kurar, sonra bir sorgu vektörü için en yakın k vektörün sıra numaralarını döndürür. Geri kalan her şey sizin kodunuzdadır. FAISS'in kendi belgeleri bütün FAISS indekslerinin RAM'de tutulduğunu hatırlatır; programınız kapanınca indeksi dosyaya kaydetmek ve geri yüklemek de sizin işinizdir.

Bir vektör veritabanı (**vector database**) aynı arama yeteneğinin çevresine bir veritabanından beklediğiniz katmanları ekler:

<VecDatabaseLayersDiagram />

- **CRUD işlemleri.** Kayıt ekleme (create), okuma (read), güncelleme (update) ve silme (delete). Bir belge değişince onun vektörünü kimliğiyle güncelleyebilir, belge silinince vektörünü de silebilirsiniz. Kütüphanelerde bu çoğu zaman zordur; bazı indeks türleri silmeyi hiç desteklemez. Ayrıntılar [Vektör indeksleme](./vector-indexing) konusundadır.
- **Kalıcılık.** Veriler diske yazılır. Sunucu yeniden başladığında indeks yeniden kurulmadan geri gelir. Birçok veritabanı her yazma işlemini önce bir günlüğe (**write-ahead log**) yazar, böylece bir çökmede yarım kalan işlemler kaybolmaz. Saklama biçimleri [Vektör depolama](./vector-storage) konusunda anlatılır.
- **Üst veri ve filtreleme.** Her vektörün yanında belgenin dili, tarihi, kategorisi, sahibi gibi alanlar tutulur. Arama "en benzer 10 belge, ama yalnızca 2025'ten ve yalnızca Türkçe olanlar" diye daraltılabilir. Bu katman [Üst veri filtreleme](./metadata-filtering) konusunun konusudur.
- **Hibrit arama.** Birçok veritabanı vektör aramasını anahtar sözcük aramasıyla birleştirebilir. Bir ürün kodu ya da kişi adı gibi birebir eşleşmesi gereken sözcükler böylece kaçmaz ([Hibrit arama](./hybrid-search)).
- **Kiracılar ve yetki.** Aynı sistemde birçok müşterinin (kiracının, **tenant**) verisi tutulur ve her kullanıcı yalnızca görmeye yetkili olduğu kayıtları görür.
- **Ölçekleme.** Veri bir makineye sığmayınca parçalara bölünür (parçalama, **sharding**), dayanıklılık ve okuma kapasitesi için kopyalanır (kopyalama, **replication**). Bu konular [Vektör veritabanını ölçekleme](./vector-database-scaling), [Vektör veritabanında parçalama](./vector-database-sharding) ve [Vektör veritabanında kopyalama](./vector-database-replication) sayfalarındadır.

Wikipedia vektör veritabanını kısaca "gömme vektörlerini vektör uzayında saklayan ve getiren veritabanı" diye tanımlar ve vektör aramasının üst veri filtreleriyle ve sözcük aramasıyla birleştirilebildiğini not eder. Yani vektör veritabanının özü indekstir, ama onu bir veritabanı yapan, indeksin çevresindeki bu katmanlardır.

::: tip Akılda tutun
Kütüphane size "en yakın k vektör hangileri?" sorusunun cevabını verir. Veritabanı buna ek olarak kayıtları saklar, günceller, siler, filtreler, yedekler ve kimin neyi görebileceğini denetler.
:::

## Bir kaydın parçaları

Vektör veritabanlarında bir kayıt (farklı araçlarda **point**, **object**, **row** ya da **document** diye adlandırılır) genellikle dört parçadan oluşur:

| Parça | Örnek | Ne işe yarar? |
| --- | --- | --- |
| Kimlik (**id**) | `"kilavuz.pdf#3"` | Kaydı güncellemek, silmek ve sonuçları kaynağa bağlamak için. |
| Vektör | `[0.12, -0.40, ...]` (ör. 768 sayı) | Benzerlik araması bunun üzerinden yapılır. |
| Üst veri (**metadata**, **payload**) | `{"dil": "tr", "yil": 2025}` | Filtreleme, sıralama ve sonuçla birlikte gösterme. |
| Metin ya da kaynak | parçanın kendisi | Kullanıcıya göstermek ya da bir LLM'e vermek için. |

Kimliği dikkatle seçin. Bir belgeyi parçalara (**chunk**) bölüyorsanız, `belge_adi#parca_no` gibi kararlı bir kimlik, belge değiştiğinde eski parçaları bulup silmenizi kolaylaştırır. Belgeleri parçalamak [Belge gömme vektörleri](./document-embeddings) konusunda anlatılır.

Metnin kendisini veritabanında tutup tutmamak bir tasarım kararıdır. Tutarsanız sonuçları göstermek için ikinci bir sorgu gerekmez. Tutmazsanız veritabanı küçük kalır, ama her sonuç için metni başka bir yerden (bir dosyadan ya da ilişkisel veritabanından) getirmeniz gerekir.

## Standart kütüphaneyle küçük bir vektör deposu

Aşağıdaki sınıf bir vektör veritabanının en temel işlerini standart kütüphaneyle yapar: ekleme, ekle-ya-da-güncelle (**upsert**), silme, kimlikle okuma ve üst veri filtresiyle arama. İndeksi yoktur; her aramada bütün kayıtlara bakar. Bölümün sonraki sayfaları bu sınıfa benzer küçük yapılar üzerinden ilerleyecek.

Vektörlerin dört boyutu elle seçilmiş dört konuyu temsil ediyor: kargo, fatura, teknik ve iade. Gerçek bir modelin boyutlarının böyle okunabilir adları yoktur; burada yalnızca anlamayı kolaylaştırmak için böyle seçtik.

```python
import math


def kosinus(a, b):
    nokta = sum(x * y for x, y in zip(a, b))
    return nokta / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


class MiniVektorDeposu:
    def __init__(self, boyut):
        self.boyut = boyut
        self.kayitlar = {}

    def ekle(self, kimlik, vektor, ust_veri=None):
        if kimlik in self.kayitlar:
            raise KeyError(f"{kimlik!r} zaten var")
        self.guncelle_ya_da_ekle(kimlik, vektor, ust_veri)

    def guncelle_ya_da_ekle(self, kimlik, vektor, ust_veri=None):
        if len(vektor) != self.boyut:
            raise ValueError(f"{self.boyut} boyut bekleniyordu, {len(vektor)} geldi")
        self.kayitlar[kimlik] = (list(vektor), dict(ust_veri or {}))

    def sil(self, kimlik):
        return self.kayitlar.pop(kimlik, None) is not None

    def getir(self, kimlik):
        return self.kayitlar.get(kimlik)

    def ara(self, sorgu, k=3, filtre=None):
        adaylar = []
        for kimlik, (vektor, ust_veri) in self.kayitlar.items():
            if filtre and any(ust_veri.get(alan) != deger for alan, deger in filtre.items()):
                continue
            adaylar.append((kosinus(sorgu, vektor), kimlik, ust_veri))
        adaylar.sort(reverse=True)
        return [(kimlik, round(puan, 3), ust_veri) for puan, kimlik, ust_veri in adaylar[:k]]


depo = MiniVektorDeposu(boyut=4)
depo.ekle("m1", [0.9, 0.1, 0.0, 0.2], {"konu": "kargo", "dil": "tr"})
depo.ekle("m2", [0.1, 0.9, 0.1, 0.0], {"konu": "fatura", "dil": "tr"})
depo.ekle("m3", [0.8, 0.0, 0.1, 0.5], {"konu": "iade", "dil": "tr"})
depo.ekle("m4", [0.9, 0.2, 0.0, 0.1], {"konu": "kargo", "dil": "en"})

sorgu = [1.0, 0.0, 0.0, 0.3]
print(depo.ara(sorgu, k=2))
print(depo.ara(sorgu, k=2, filtre={"dil": "tr"}))

depo.guncelle_ya_da_ekle("m3", [0.2, 0.1, 0.9, 0.0], {"konu": "teknik", "dil": "tr"})
print(depo.sil("m1"), depo.sil("m1"))
print(depo.ara(sorgu, k=2, filtre={"dil": "tr"}))

try:
    depo.ekle("m9", [0.5, 0.5])
except ValueError as hata:
    print("ValueError:", hata)
```

```text
[('m1', 0.992, {'konu': 'kargo', 'dil': 'tr'}), ('m4', 0.961, {'konu': 'kargo', 'dil': 'en'})]
[('m1', 0.992, {'konu': 'kargo', 'dil': 'tr'}), ('m3', 0.959, {'konu': 'iade', 'dil': 'tr'})]
True False
[('m3', 0.207, {'konu': 'teknik', 'dil': 'tr'}), ('m2', 0.105, {'konu': 'fatura', 'dil': 'tr'})]
ValueError: 4 boyut bekleniyordu, 2 geldi
```

Kodu adım adım izleyelim:

1. `kayitlar` sözlüğü her kimliği bir `(vektör, üst veri)` çiftine bağlar. Bir veritabanındaki tablonun en sade halidir.
2. `ekle`, aynı kimlik zaten varsa hata verir. `guncelle_ya_da_ekle` ise kimlik varsa üzerine yazar, yoksa ekler. Vektör veritabanlarının çoğu yazma işlemi olarak bu ikinci davranışı, yani upsert'ü sunar; aynı belgeyi ikinci kez işlediğinizde kopya oluşmaz.
3. Sorgu `[1.0, 0.0, 0.0, 0.3]` "kargo ağırlıklı, biraz da iade" anlamına geliyor. İlk aramada en yakın iki kayıt iki kargo mesajı çıktı: `m1` 0,992 ve İngilizce `m4` 0,961 benzerlikle.
4. İkinci arama aynı sorguya `{"dil": "tr"}` filtresi ekledi. `m4` İngilizce olduğu için elendi ve yerine iade mesajı `m3` geldi. Filtre benzerlik puanını değiştirmez, yalnızca hangi kayıtların yarışa katılacağını belirler.
5. `m3` güncellendi: artık teknik bir mesaj. `m1` silindi; ikinci `sil` çağrısı `False` döndü, çünkü silinecek bir şey kalmamıştı.
6. Son aramada sorgu hala kargo soruyor, ama kalan Türkçe kayıtlar teknik ve fatura mesajları. Benzerlikler 0,207 ve 0,105'e düştü. Yine de iki sonuç geldi: k en yakın komşu araması **her zaman** k sonuç döndürür, en yakınlar uzak olsa bile. Bu davranışla nasıl başa çıkılacağı [Vektör getirme](./vector-retrieval) konusunda, eşik kullanımıyla birlikte anlatılır.
7. Son satırda 2 boyutlu bir vektör eklemeye çalıştık. Depo 4 boyut beklediği için `ValueError` verdi. Gerçek veritabanları da bir koleksiyonun boyutunu oluştururken sabitler.

Bu küçük depoda bir vektör veritabanının birçok parçası eksik: kayıtlar programla birlikte silinir, çünkü hiçbir şey diske yazılmıyor. Arama her seferinde bütün kayıtları dolaşıyor, çünkü indeks yok. Aynı anda iki iş parçacığı yazarsa sonuç bozulabilir, çünkü kilit yok. Filtre yalnızca eşitliği anlıyor; "2024'ten sonra" gibi aralık koşulları yazamıyorsunuz. Bölümün sonraki sayfaları bu eksiklerin her birini ele alıyor.

::: tip Akılda tutun
Bir vektör veritabanının temel sözleşmesi şudur: her kaydın kararlı bir kimliği, sabit boyutlu bir vektörü ve bir üst verisi vardır; yazma işlemleri upsert'tür, arama da "filtreye uyanlar arasında en benzer k kayıt" sorusunu cevaplar.
:::

## Araç aileleri

Vektör araması yapan araçlar dört aileye ayrılabilir. Sınırlar keskin değildir ve her araç zamanla yeni özellikler ekler, ama aileler hangi soruyu soracağınızı gösterir.

<VecDatabaseCategoriesDiagram />

**Kütüphaneler.** [FAISS](./faiss) gibi kütüphaneler indeksleri ve arama algoritmalarını sunar. Programınızın içinde çalışırlar, sunucu gerekmez. Kalıcılık, üst veri ve yetki sizin kodunuza kalır. Çok büyük veride en hızlı seçenekler arasındadırlar; birçok veritabanı da içeride benzer algoritmalar kullanır.

**Vektöre özel veritabanları.** [Chroma](./chroma), [Qdrant](./qdrant), [Milvus](./milvus), [Weaviate](./weaviate), [Pinecone](./pinecone) ve [LanceDB](./lancedb) baştan vektörler için tasarlanmıştır. Koleksiyonlar, üst veri filtreleri, upsert ve silme gibi işlemleri hazır sunarlar. Bazıları uygulamanın içinde gömülü (**embedded**) çalışabilir, bazıları ayrı bir sunucu ya da yönetilen (**managed**) bir bulut hizmeti olarak çalışır. Lisansları ve dağıtım seçenekleri farklıdır; her aracın sayfası bunları ayrıntılı anlatır.

**Var olan veritabanına eklenti.** [pgvector](./pgvector) PostgreSQL'e bir vektör tipi, uzaklık operatörleri ve vektör indeksleri ekler. [Redis](./redis-vector-search) de vektör alanlarını ve indekslerini destekler. Verileriniz zaten bu sistemlerdeyse, vektörleri aynı yerde tutmak ayrı bir sistemi işletme yükünden kurtarır ve vektörü sıradan sütunlarla aynı sorguda kullanmanızı sağlar.

**Vektör destekli arama motorları.** [Elasticsearch](./elasticsearch-vector-search), [OpenSearch](./opensearch-vector-search) ve [Vespa](./vespa) önce tam metin araması için yapılmış sistemlerdir; sonradan ya da baştan vektör aramasını da eklemişlerdir. Anahtar sözcük aramasıyla vektör aramasını tek sorguda birleştirmek bu ailenin güçlü yanıdır.

::: warning Ölçüt sonuçlarına dikkat
Araçları karşılaştıran hız tabloları çoğu zaman belirli bir veri kümesinde, belirli bir donanımda ve belirli ayarlarla ölçülür. İndeks ayarlarını değiştirmek aynı aracın sonucunu birkaç kat oynatabilir. Bir aracı seçmeden önce kendi verinizden bir örnekle ve kendi sorgularınızla duyarlılığı ([İndeks duyarlılığı](./index-recall)) ve gecikmeyi ([İndeks gecikmesi](./index-latency)) ölçün.
:::

## Ne zaman vektör veritabanı gerekmez?

Her vektör araması bir vektör veritabanı gerektirmez. Birkaç bin, hatta on binlerce vektör, belleğe rahatça sığar ve her sorguda hepsine bakmak yeterince hızlıdır. Aşağıdaki kod, 64 boyutlu 5000 vektörde kaba kuvvet araması yapıyor ve kaç çarpma yaptığını sayıyor.

Kod `array` modülünü kullanıyor. `array("f", ...)` sayıları Python listesinden çok daha az yer kaplayan, her biri 4 bayt olan bir dizi olarak saklar. `heapq.nlargest` ise bir listeyi baştan sona sıralamadan en büyük k elemanı bulur.

```python
import heapq
import random
import time
from array import array

random.seed(16)
boyut = 64
belge_sayisi = 5000

vektorler = [array("f", (random.gauss(0, 1) for _ in range(boyut))) for _ in range(belge_sayisi)]
sorgu = [random.gauss(0, 1) for _ in range(boyut)]

carpma_sayaci = 0


def nokta(a, b):
    global carpma_sayaci
    carpma_sayaci += len(a)
    return sum(x * y for x, y in zip(a, b))


baslangic = time.perf_counter()
en_iyi = heapq.nlargest(3, range(belge_sayisi), key=lambda i: nokta(sorgu, vektorler[i]))
gecen = time.perf_counter() - baslangic

bayt = sum(v.itemsize * len(v) for v in vektorler)
print("en iyi 3:", en_iyi)
print("çarpma sayısı:", carpma_sayaci)
print("vektör verisi:", bayt, "bayt =", round(bayt / 1024 / 1024, 2), "MiB")
print("süre (makineye göre değişir):", round(gecen * 1000), "ms")
```

```text
en iyi 3: [1230, 3825, 460]
çarpma sayısı: 320000
vektör verisi: 1280000 bayt = 1.22 MiB
süre (makineye göre değişir): 10 ms
```

Sayıları elle doğrulayalım. Her vektör 64 sayıdır, her sayı 4 bayttır: 64 × 4 = 256 bayt. 5000 vektör: 5000 × 256 = 1.280.000 bayt, yani 1,22 MiB (1 MiB = 1024 × 1024 bayt). Her sorguda her vektörle bir nokta çarpımı yapılır ve her nokta çarpımı 64 çarpma içerir: 5000 × 64 = 320.000 çarpma. Süre satırı makineden makineye değişir ve saf Python ile ölçülmüştür; NumPy gibi bir kütüphane aynı işi çok daha hızlı yapar. Yine de bu ölçekte bir indeksin, sunucunun ya da ayrı bir sistemin kazandıracağı bir şey yoktur.

FAISS belgeleri de aynı noktayı vurgular: yalnızca birkaç arama yapacaksanız indeks kurmayın, doğrudan hesaplamak en verimli yoldur. Kesin aramanın maliyeti [Kesin en yakın komşu araması ve düz indeks](./exact-nearest-neighbor-search) konusunda ayrıntılı anlatılır.

Şu durumlarda bir vektör veritabanına geçmeyi düşünün. Vektör sayısı belleğe sığmayacak ya da kaba kuvvetin gecikmesi kabul edilemeyecek kadar büyüyorsa, bir ANN indeksine ihtiyacınız vardır. Veriler sık değişiyorsa, ekleme, güncelleme ve silmeyi kendiniz yönetmek yerine hazır bir sistem işinizi kolaylaştırır. Birden çok kullanıcının ya da müşterinin verisi aynı yerdeyse, filtreleme ve yetki katmanını sıfırdan yazmak hem zahmetli hem risklidir. Verileriniz zaten PostgreSQL'deyse, ayrı bir sistem kurmadan önce pgvector gibi bir eklentiyi değerlendirin.

::: tip Akılda tutun
Önce vektörlerin sayısını ve kaç bayt tuttuğunu hesaplayın. Birkaç on bin vektör için bellekteki bir dizi ve kaba kuvvet çoğu zaman yeter; veritabanı, ölçek, değişen veri ya da çok kullanıcılı erişim gerçekten gerektiğinde eklenir.
:::

## Seçerken sorulacak sorular

Bir vektör veritabanı seçerken önce kendi ihtiyacınızı netleştirin. Kaç vektörünüz olacak ve bir yılda kaç olacak? Bu sayı, her şeyin tek bir makinenin belleğine sığıp sığmayacağını belirler; hesabı [Vektör depolama](./vector-storage) konusunda yapacağız.

Hangi filtrelere ihtiyacınız var? Yalnızca dil ya da kategori gibi az değerli alanlarla mı, yoksa her kullanıcıya özel yetki listeleriyle mi filtreleyeceksiniz? Filtreleme yöntemleri araçlar arasında en çok farklılaşan konudur ve sonuçların doğruluğunu doğrudan etkiler ([Üst veri filtreleme](./metadata-filtering)).

Ürün kodları, kişi adları ya da teknik terimler arıyor musunuz? Öyleyse anahtar sözcük aramasını da destekleyen bir sistem gerekir ([Hibrit arama](./hybrid-search)).

Sistemi kim işletecek? Kendi sunucunuzda çalışan açık kaynak bir araç size denetim verir ama yedekleme, güncelleme ve izleme sizin sorumluluğunuzdadır. Yönetilen bir hizmet bu yükü alır, ama verileriniz başka bir şirketin altyapısında durur ve maliyet kullanıma göre artar.

Var olan altyapınız ne? Ekibiniz PostgreSQL ya da Elasticsearch işletmeyi zaten biliyorsa, aynı sistemin vektör desteğiyle başlamak yeni bir sistemi öğrenmekten çoğu zaman daha ucuzdur.

## Tuzaklar

::: warning Farklı modellerin vektörlerini karıştırmak
Bir gömme modelinin vektörleri yalnızca aynı modelin vektörleriyle karşılaştırılabilir. Modeli değiştirdiğinizde eski vektörleri yeni modelle yeniden üretmeniz gerekir; yarısı eski, yarısı yeni modelle üretilmiş bir koleksiyonda benzerlik puanları anlamsızlaşır. Boyutları aynı olsa bile hata vermez, yalnızca sessizce kötü sonuç verir. Her kaydın üst verisine modelin adını ve sürümünü yazın. Konu [Gömme kayması](./embedding-drift) sayfasında anlatılır.
:::

::: warning Ölçü ile modelin uyuşmaması
Koleksiyonu oluştururken bir benzerlik ölçüsü seçersiniz: kosinüs, nokta çarpımı ya da Öklid uzaklığı. Modelin hangi ölçüyle eğitildiğine bakmadan seçilen ölçü, sıralamayı bozabilir. Model kartında önerilen ölçüyü kullanın; ölçülerin farkı [Vektör benzerliği](./vector-similarity) ve [Vektör normalleştirme](./vector-normalization) konularındadır.
:::

::: warning Silmek her zaman hemen silmek değildir
Birçok indeks silinen kaydı hemen yapıdan çıkarmaz, yalnızca "silindi" diye işaretler; asıl temizlik daha sonra yapılır. Bu yüzden bir silme işleminden sonra disk ve bellek kullanımı hemen düşmeyebilir. Ayrıntılar [Vektör indeksleme](./vector-indexing) konusundadır.
:::

## Güvenlik

::: danger Gömme vektörleri de hassas veridir
Vektörleri "yalnızca sayılar" diye düşünüp korumasız bırakmak yanlıştır. Morris ve arkadaşlarının 2023'teki "Text Embeddings Reveal (Almost) As Much As Text" makalesi, bir gömme vektöründen metni geri üreten bir yöntemle 32 token'lık girdilerin %92'sini birebir geri elde etti ve klinik notlardan tam kişi adlarını çıkarabildiğini gösterdi. Vektörlere, kaynak metne uyguladığınız erişim kurallarının aynısını uygulayın: kimlik doğrulama, ağ erişimini sınırlama, şifreleme ve yedeklerin korunması.
:::

::: danger Bir kiracının verisi başka bir kiracıya gitmemeli
Birden çok müşterinin verisini aynı koleksiyonda tutuyorsanız, her aramaya kiracı filtresini sunucu tarafında, oturumdaki kimlikten eklemelisiniz. Filtreyi istemcinin gönderdiği istekten almak, bir kullanıcının başka bir şirketin belgelerini görmesine yol açabilir. Doğru ve yanlış örnekler [Üst veri filtreleme](./metadata-filtering) konusundadır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Vektör veritabanı | Vector database | Vektörleri üst verileriyle saklayan, indeksleyen ve benzerliğe göre arayan veritabanı. |
| Vektör kütüphanesi | Vector search library | İndeks ve arama algoritmalarını sunan, kalıcılığı uygulamaya bırakan kütüphane. |
| Kayıt | Point, object, row | Kimlik, vektör ve üst veriden oluşan birim. |
| Üst veri | Metadata, payload | Vektörün yanında tutulan dil, tarih, kategori gibi alanlar. |
| Ekle ya da güncelle | Upsert | Kimlik varsa üzerine yazan, yoksa ekleyen yazma işlemi. |
| CRUD | Create, read, update, delete | Ekleme, okuma, güncelleme ve silmeden oluşan temel veritabanı işlemleri. |
| Kiracı | Tenant | Aynı sistemi paylaşan müşterilerden biri. |
| Gömülü çalışma | Embedded mode | Veritabanının ayrı sunucu olmadan uygulamanın içinde çalışması. |
| Yönetilen hizmet | Managed service | Sağlayıcının işlettiği bulut hizmeti. |

## Özet

::: tip Özet
- Vektör veritabanı, bir ANN indeksinin çevresine CRUD, kalıcılık, üst veri ve filtreleme, hibrit arama, kiracılar, yetki ve ölçekleme katmanlarını ekler.
- Bir kayıt kimlik, vektör ve üst veriden oluşur; metnin kendisi de çoğu zaman yanında tutulur. Kararlı kimlikler güncellemeyi ve silmeyi kolaylaştırır.
- k en yakın komşu araması, en yakınlar uzak olsa bile her zaman k sonuç döndürür.
- Araçlar dört aileye ayrılabilir: kütüphaneler (FAISS), vektöre özel veritabanları (Chroma, Qdrant, Milvus, Weaviate, Pinecone, LanceDB), eklentiler (pgvector, Redis) ve vektör destekli arama motorları (Elasticsearch, OpenSearch, Vespa).
- Birkaç on bin vektör için bellekteki bir dizi ve kaba kuvvet çoğu zaman yeter; önce boyutu hesaplayın.
- Farklı modellerin vektörlerini karıştırmayın; modelin adını üst veriye yazın.
- Gömme vektörlerinden metin geri üretilebilir (2023): vektörleri kaynak metin kadar koruyun ve kiracı filtresini sunucu tarafında ekleyin.
:::

## Kaynaklar

- [Wikipedia: Vector database](https://en.wikipedia.org/wiki/Vector_database)
- [FAISS wiki: Guidelines to choose an index](https://github.com/facebookresearch/faiss/wiki/Guidelines-to-choose-an-index)
- [Morris ve arkadaşları (2023): Text Embeddings Reveal (Almost) As Much As Text (arXiv)](https://arxiv.org/abs/2310.06816)
- [pgvector README (GitHub)](https://github.com/pgvector/pgvector)
- [Qdrant belgeleri: Multitenancy](https://qdrant.tech/documentation/guides/multiple-partitions/)
- [Python belgeleri: array](https://docs.python.org/3/library/array.html)
