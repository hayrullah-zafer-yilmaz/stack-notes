---
title: Pinecone veritabanı (Pinecone)
description: "Pinecone: tescilli, tam yönetilen sunucusuz vektör veritabanı, kontrol ve veri düzlemi, yazma ve okuma yolları, 2026 Documents API ile şemalı indeksler, eski vektör indeksleri, cosine, euclidean ve dotproduct ölçüleri, namespace'ler ve kiracı başına namespace, üst veri sınırları ve filtre operatörleri, tam metin ve hibrit arama, entegre gömme, Python SDK 10 örneği, standart kütüphaneyle namespace taklidi, ne zaman seçileceği."
---

# Pinecone veritabanı (Pinecone)

Pinecone, yalnızca bulut hizmeti olarak sunulan, tam yönetilen bir vektör veritabanıdır. Sunucu kurmazsınız, indeks parametresi ayarlamazsınız, ölçekleme ve kopyalama gibi işleri hizmet sizin yerinize yapar; siz bir API anahtarıyla veriyi yazar ve sorgularsınız. Bu sayfada Pinecone'un mimarisini, 2026'da gelen şemalı veri modelini ve çok kiracılığın temeli olan namespace kavramını görecek, Python SDK'sının API'sine bakacak ve namespace fikrini standart kütüphaneyle kendiniz modelleyeceksiniz.

::: info Bu konuda
- Pinecone nedir, kim geliştirir, lisansı
- Sunucusuz mimari: kontrol düzlemi, veri düzlemi, yazma ve okuma yolları
- Veri modeli: Documents API, şemalı indeksler ve eski vektör indeksleri
- Uzaklık ölçüleri, üst veri ve filtreler
- Tam metin, seyrek ve hibrit arama
- Namespace'ler ve çok kiracılık
- Python SDK ile örnek
- Namespace'leri standart kütüphaneyle modellemek
- Pinecone ne zaman seçilir, ne zaman seçilmez?
:::

## Pinecone nedir?

Pinecone'u ABD'deki Pinecone Systems şirketi geliştirir. Veritabanları kataloğu dbdb.io, projenin başlangıç yılını 2019, lisansını tescilli (**proprietary**) olarak verir. Yani sunucu yazılımının kaynak kodu yayımlanmaz ve onu kendi makinenizde çalıştıramazsınız; Pinecone'u yalnızca şirketin işlettiği hizmet olarak kullanırsınız. Vektör veritabanlarının genel görevi [Vektör veritabanları](./vector-databases) konusundadır.

- **Bulutlar:** Mimari belgesine göre Pinecone AWS, Google Cloud ve Azure üzerinde çalışır; indeksinizi bir bulut ve bölge seçerek oluşturursunuz.
- **İstemci:** Python SDK'sı `pinecone` paketidir; Kasım 2026'daki son sürümü 10.3.0'dır. Belgelere göre yeni şemalı indeksler için SDK 10 ya da sonrası ve API sürümü `2026-07` gerekir.
- **Yerel geliştirme:** Kasım 2026'da incelediğimiz belge dizininde, kendi makinenizde çalıştırabileceğiniz bir Pinecone sürümü yer almıyordu. Pinecone'u denemenin yolu bir hesap açıp bulut hizmetini kullanmaktır.

::: tip Akılda tutun
Pinecone bir kütüphane ya da indirilebilir bir sunucu değil, bir hizmettir. Bunun kazancı işletme yükünün sıfıra inmesi, bedeli de veriniz, maliyetiniz ve kullanabileceğiniz özellikler üzerindeki denetimin hizmet sağlayıcıda olmasıdır.
:::

## Sunucusuz mimari

Pinecone'un mimari belgesi (2026) iki düzlem tanımlar. Küresel kontrol düzlemi (**control plane**) projeleri, indeksleri, faturalamayı ve kullanıcıları yönetir. Her bölgedeki veri düzlemi (**data plane**) o bölgedeki indekslerin okuma ve yazmalarını yürütür. İstekler önce bir API ağ geçidine gelir; ağ geçidi API anahtarınızın projeye erişimi olup olmadığına bakar ve isteği doğru düzleme yönlendirir.

<VecPineconeArchitectureDiagram />

**Yazma yolu.** Günlük yazıcı (**log writer**) her yazıyı bir sıra numarasıyla (LSN, **log sequence number**) bir istek günlüğüne kaydeder ve cevabı döndürür. Belgeye göre yazı bu noktada kalıcıdır; geri kalan işler arka planda yürür. İndeks oluşturucu (**index builder**) veriyi önce bellekteki bir tabloya (**memtable**) koyar, zamanla nesne depolamada duran değişmez dosyalara (**slab**) taşır. Küçük slab'lar hafif bir indeksle başlar; büyüdükçe daha büyük ölçekte iyi çalışan indekslerle birleştirilir. Pinecone hangi indeks algoritmasını kullandığını ayrıntılı olarak yayımlamaz ve size indeks parametresi açmaz.

**Okuma yolu.** Sorgu yönlendirici (**query router**) sorgunun hangi slab'lara bakacağını belirler ve sorguyu sorgu yürütücülerine (**query executor**) gönderir. Yürütücüler önce üst veri filtrelerini uygular, sonra aramayı yapar; slab'lar genellikle bellekte ya da yerel SSD'de önbelleklidir, değilse nesne depolamadan getirilir. Yönlendirici ayrıca memtable'daki yeni veriye de bakar, sonuçları birleştirir, tekrarları atar ve en iyi eşleşmeleri döndürür. Mimari belgesi bu sayede yazdığınız veriyi hemen arayabileceğinizi söyler.

::: warning Yazdığınız belge hemen görünmeyebilir
Mimari belgesindeki "hemen aranabilir" ifadesine karşın, SDK 10.3.0'daki `documents.upsert` açıklaması Pinecone'un yazmayı eşzamansız uyguladığını ve belgelerin `search` ya da `fetch` ile hemen görünmeyebileceğini yazar. "Yaz ve hemen ara" yapan testler bu yüzden ara sıra başarısız olabilir. Testlerde sonucu birkaç kez, kısa aralıklarla deneyin; uygulamada da yeni yüklenen belgenin anında görünmesine dayanan bir akış kurmayın.
:::

## Veri modeli: Documents API

Pinecone Eylül 2026'da (9 Eylül 2026) Documents API'sini genel kullanıma açtı ve veri modelini değiştirdi. Belgelerde artık iki tür indeks vardır:

**Belge indeksleri (document indexes)** yeni indeksler için varsayılandır. İndeksi oluştururken bir şema (**schema**) verirsiniz; şema alanları tanımlar:

- **`string` alanları:** Metin. Bir metin alanında tam metin aramasını (`full_text_search`, BM25 sıralamasıyla) açabilir ya da Pinecone'un metni kendisinin vektöre çevirmesini (`embed`, `sparse_embed`) isteyebilirsiniz. Buna entegre gömme (**integrated embedding**) denir.
- **`dense_vector` alanı:** Kendi ürettiğiniz yoğun vektör; boyutu ve uzaklık ölçüsü şemada yazılır.
- **`sparse_vector` alanı:** Kendi ürettiğiniz seyrek vektör.
- **Tanımlanmamış alanlar:** Şemada olmayan her alan, filtrelenebilir üst veri olarak saklanır.

Documents API'yi duyuran yazıya göre bir şema birden çok metin alanı, bir yoğun vektör alanı ve bir seyrek vektör alanı içerebilir. Her belgenin bir `_id` alanı vardır; aynı `_id` ile yeniden yazılan belge eskisinin üzerine yazılır.

**Eski vektör indeksleri (legacy vector indexes)** `dimension`, `metric` ve `vector_type` ile oluşturulan önceki modeldir. Belgeler bu indekslerin çalışmaya devam ettiğini, şemaya geçişin isteğe bağlı olduğunu yazar. Eski bir indeksi şemalı bir indekse dönüştürmek yeni bir ad ve adresle yeni bir indeks oluşturur.

::: warning Eski örnekler yeni indekslerde çalışmaz
İnternette bulacağınız Pinecone örneklerinin çoğu `pc.create_index(name, dimension, metric, spec=ServerlessSpec(...))` ve `index.upsert(vectors=[...])`, `index.query(...)` kullanır. Bunlar eski vektör indeksleri içindir. API sürümü `2026-07` ile REST'teki `POST /indexes` yalnızca şema kabul eder, şemalı indeksler de `index.documents.upsert` ve `index.documents.search` ister. Bir örneği kopyalamadan önce hangi API sürümü ve SDK sürümü için yazıldığına bakın.
:::

## Uzaklık ölçüleri, üst veri ve filtreler

**Uzaklık ölçüleri.** SDK'nın şema oluşturucusu yoğun vektör alanı için üç ölçü kabul eder: `cosine`, `euclidean` ve `dotproduct`. Belgelerdeki eski seyrek indeksler yalnızca `dotproduct` kullanır. Ölçülerin kendisi [Kosinüs benzerliği](./cosine-similarity), [Öklid uzaklığı](./euclidean-distance) ve [Nokta çarpımı benzerliği](./dot-product-similarity) konularında anlatılır. Ölçü ve boyut, kullandığınız gömme modeline uymalıdır.

**Üst veri sınırları.** Belgelere göre üst veri düz bir anahtar-değer nesnesidir. Değerler metin, sayı, mantıksal değer ya da metin listesi olabilir; `null` ve iç içe nesneler desteklenmez. Kayıt ya da belge başına 40 KB filtrelenebilir üst veri saklanabilir (tam metin aramalı metin alanları bu sınıra girmez). Tek bir yazma isteğinde en çok 1.000 belge (şemada `embed` ya da `sparse_embed` varsa 96) ve en çok 2 MB gönderebilirsiniz.

**Filtre operatörleri.** Karşılaştırma için `$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`; liste için `$in` ve `$nin` (en çok 10.000 değer); alanın varlığı için `$exists`; mantıksal birleştirme için `$and`, `$or` ve `$not`. Filtrelemenin genel sorunları [Üst veri filtreleme](./metadata-filtering) konusundadır.

## Tam metin, seyrek ve hibrit arama

Belge indekslerinde bir arama isteği `score_by` listesiyle sıralanır. Her madde bir puanlama yöntemidir: yoğun vektör, seyrek vektör, BM25 metin eşleşmesi, Lucene sorgu sözdizimi ya da Pinecone'un sizin yerinize vektöre çevireceği sorgu metni. Seyrek vektörlerde vektör başına en çok 2.048 sıfır olmayan değer bulunabilir. Seyrek vektörler [Seyrek gömme vektörleri](./sparse-embeddings), BM25 [BM25](./bm25) konusundadır.

SDK 10.3.0'ın belgesi önemli bir kuralı açıkça yazar: `text` ve `query_string` maddeleri birlikte kullanılabilir, ama bir `dense_vector`, `sparse_vector`, `embed` ya da `sparse_embed` maddesi tek başına olmalıdır. Hibrit arama belgesi de "bir belge araması istek başına tek bir puanlama türüyle sıralar" der. Bu yüzden Pinecone'da hibrit arama (genel fikri [Hibrit arama](./hybrid-search) konusundadır) iki yoldan biriyle yapılır:

1. **Önce filtrele, sonra sırala:** Tek istekte bir metin eşleşme filtresi (`$match_phrase`, `$match_all`, `$match_any`) ya da üst veri filtresi aday kümesini daraltır, bir vektör maddesi de kalanları sıralar.
2. **İstemci tarafında birleştirme:** Vektör aramasını ve metin aramasını ayrı istekler olarak çalıştırır, sonuç listelerini kendi kodunuzda [Karşılıklı sıra birleştirme](./reciprocal-rank-fusion) ile birleştirirsiniz.

## Namespace'ler ve çok kiracılık

Bir indeksin içindeki kayıtlar namespace'lere bölünür. Belgelere göre her yazma, sorgu ve okuma tek bir namespace'i hedefler; namespace bir yazma sırasında kendiliğinden oluşur ya da önceden oluşturulabilir.

<VecPineconeNamespacesDiagram />

Pinecone'un çok kiracılık rehberinin önerisi açıktır: her kiracıya bir namespace. Rehber bunun nedenlerini şöyle verir:

- **Fiziksel ayrım:** Namespace'ler ayrı saklanır; bir sorgu başka bir kiracının verisini okuma riskini azaltır.
- **Maliyet:** Arama maliyeti namespace boyutuna göre hesaplanır (rehbere göre GB başına 1 okuma birimi). Tek bir ortak namespace'te kiracıyı üst veri filtresiyle seçmek bütün veriyi tarar, bu yüzden hem daha pahalı hem daha yavaştır.
- **Silme:** Bir kiracıyı sistemden çıkarmak için namespace'ini silmeniz yeterlidir; rehber bunu "hafif ve neredeyse anında" bir işlem olarak tanımlar.
- **Sınırlar:** Sunucusuz bir indeksteki namespace sayısı plana göre değişir: Starter planında 100, Enterprise planında 1.000.000.

Parçalama ve kopyalamanın genel anlatımı [Vektör veritabanı parçalama](./vector-database-sharding) ve [Vektör veritabanı kopyalama](./vector-database-replication) konularındadır; Pinecone bu işleri sizden gizler.

## Python SDK ile örnek

Aşağıdaki kod Pinecone belgelerindeki indeks oluşturma, belge yazma ve filtreli arama örneklerinden, SDK 10.x ve API sürümü `2026-07` için birleştirilmiştir. Bir Pinecone hesabı, bir API anahtarı ve `pinecone` paketinin kurulu olmasını gerektirir. **Burada çalıştırılmadı**, bu yüzden çıktı gösterilmiyor. Sunucuya bağlanmadan yapılabilen kısımları, yani şema oluşturucunun metotlarını ve `documents.upsert` ile `documents.search` imzalarını, `pinecone` 10.3.0 ile kontrol ettik. Vektörler 3 boyutlu ve elle yazılmıştır; gerçek gömme modelleri yüzlerce ya da binlerce boyut üretir.

```python
import os
from pinecone import Pinecone, SchemaBuilder

pc = Pinecone(api_key=os.environ["PINECONE_API_KEY"])

schema = (
    SchemaBuilder()
    .add_string_field(name="baslik", full_text_search={})
    .add_dense_vector_field(name="embedding", dimension=3, metric="cosine")
    .build()
)
pc.indexes.create(name="notlar", schema=schema)

index = pc.index(host="INDEX_HOST")
index.documents.upsert(
    namespace="acme",
    documents=[
        {"_id": "n1", "baslik": "Python ile ilk program", "embedding": [0.9, 0.1, 0.0],
         "kategori": "teknoloji", "yil": 2024},
        {"_id": "n2", "baslik": "Yapay zeka haftalık bülteni", "embedding": [0.8, 0.0, 0.3],
         "kategori": "teknoloji", "yil": 2026},
    ],
)

sonuc = index.documents.search(
    namespace="acme",
    top_k=2,
    score_by=[{"type": "dense_vector", "fields": ["embedding"], "values": [1.0, 0.0, 0.1]}],
    filter={"$and": [{"kategori": {"$eq": "teknoloji"}}, {"yil": {"$gte": 2025}}]},
    include_fields=["baslik"],
)
for belge in sonuc.matches:
    print(belge.id, belge.score, belge.baslik)
```

Kodu adım adım okuyalım:

- API anahtarını koda yazmıyor, bir ortam değişkeninden okuyoruz.
- `SchemaBuilder` şemayı kurar: `baslik` tam metin aramalı bir metin alanı, `embedding` 3 boyutlu, kosinüs ölçülü bir yoğun vektör alanıdır. `pc.indexes.create` indeksi bu şemayla oluşturur.
- `pc.index(host=...)` veri düzlemindeki indekse bağlanır. Adres, indeksin açıklamasında (`describe`) yazar.
- `documents.upsert` iki belgeyi `acme` namespace'ine yazar. `kategori` ve `yil` şemada yok; bu yüzden filtrelenebilir üst veri olarak saklanırlar. SDK belgesine göre şemadaki her `dense_vector` alanı her belgede zorunludur.
- `documents.search` aynı namespace'te, `embedding` alanına göre sıralayıp üst veri filtresini uygular. Sonuçlar `matches` listesindedir; her eşleşmenin `id` ve `score` değerleri ile `include_fields` ile istenen alanları vardır.

Aynı veriyi [Chroma](./chroma), [Qdrant](./qdrant) ve [Milvus](./milvus) sayfalarında çalıştırdığımız örneklerde filtreyi yalnızca `n2` sağlıyordu; burada da aynı belgenin dönmesi beklenir. Ama bu kod çalıştırılmadığı için çıktısını göstermiyoruz.

## Namespace'leri standart kütüphaneyle modellemek

Namespace fikrinin neden önemli olduğunu küçük bir modelle görelim. Aşağıdaki kod üç kiracıyı iki yolla saklar: her kiracı kendi namespace'inde ya da hepsi tek bir ortak namespace'te, kiracı adı üst veride. Sonra taranan kayıt sayısını sayar. Bu, Pinecone'un gerçek maliyet hesabının birebir taklidi değildir; Pinecone indeks ve slab kullanır, bizim kodumuz her kaydı tek tek dener. Ama "sorgu bir namespace'in içinde kalır" fikri aynıdır.

```python
import random
from collections import defaultdict


class Indeks:
    def __init__(self, boyut):
        self.boyut = boyut
        self.ad_alanlari = defaultdict(dict)

    def upsert(self, namespace, kayitlar):
        for kimlik, vektor, ust_veri in kayitlar:
            if len(vektor) != self.boyut:
                raise ValueError(f"boyut {self.boyut} olmalı, {len(vektor)} geldi")
            self.ad_alanlari[namespace][kimlik] = (vektor, ust_veri)

    def query(self, namespace, vektor, top_k, filtre=None):
        taranan = 0
        adaylar = []
        for kimlik, (v, ust_veri) in self.ad_alanlari.get(namespace, {}).items():
            taranan += 1
            if filtre and any(ust_veri.get(alan) != deger for alan, deger in filtre.items()):
                continue
            puan = sum(a * b for a, b in zip(vektor, v))
            adaylar.append((puan, kimlik))
        adaylar.sort(reverse=True)
        return [kimlik for _, kimlik in adaylar[:top_k]], taranan

    def delete_namespace(self, namespace):
        return len(self.ad_alanlari.pop(namespace, {}))


rastgele = random.Random(7)
kiracilar = {"acme": 50, "bilge": 3000, "cinar": 950}

ayri = Indeks(boyut=3)
ortak = Indeks(boyut=3)
for kiraci, adet in kiracilar.items():
    kayitlar = []
    for i in range(adet):
        vektor = [rastgele.uniform(-1, 1) for _ in range(3)]
        kayitlar.append((f"{kiraci}-{i}", vektor, {"kiraci": kiraci}))
    ayri.upsert(namespace=kiraci, kayitlar=kayitlar)
    ortak.upsert(namespace="hepsi", kayitlar=kayitlar)

sorgu = [0.3, 0.9, -0.1]
sonuc, taranan = ayri.query("acme", sorgu, top_k=2)
print("kiracı başına namespace:", sonuc, "taranan:", taranan)
sonuc, taranan = ortak.query("hepsi", sorgu, top_k=2, filtre={"kiraci": "acme"})
print("ortak namespace + filtre:", sonuc, "taranan:", taranan)
sonuc, taranan = ortak.query("hepsi", sorgu, top_k=2)
print("filtre unutulursa:", sonuc)
print("silinen kayıt:", ayri.delete_namespace("acme"), "kalan namespace:", sorted(ayri.ad_alanlari))
print(ayri.query("acme", sorgu, top_k=2))
```

```text
kiracı başına namespace: ['acme-22', 'acme-24'] taranan: 50
ortak namespace + filtre: ['acme-22', 'acme-24'] taranan: 4000
filtre unutulursa: ['cinar-575', 'bilge-851']
silinen kayıt: 50 kalan namespace: ['bilge', 'cinar']
([], 0)
```

Kodu parça parça okuyalım:

- `Indeks` bir sözlükler sözlüğüdür: dıştaki anahtar namespace adı, içteki anahtar kayıt kimliğidir. `defaultdict(dict)` sayesinde ilk yazma namespace'i kendiliğinden oluşturur; Pinecone'daki gibi.
- `upsert` boyutu denetler ve aynı kimlikle gelen kaydın üzerine yazar. `query` yalnızca verilen namespace'in kayıtlarını dolaşır, istenirse üst veri filtresini uygular ve nokta çarpımıyla puanlar. `.get(namespace, {})` olmayan bir namespace sorgulandığında onu yaratmadan boş sonuç döndürür.
- İki yol aynı sonucu verdi (`acme-22`, `acme-24`), ama ayrı namespace'te 50 kayıt, ortak namespace'te 4000 kayıt tarandı. Küçük bir kiracı, büyük kiracıların verisinin bedelini ödemiş oldu.
- Ortak namespace'te filtre unutulunca sonuçlar başka kiracılardan geldi (`cinar-575`, `bilge-851`). Bu, çok kiracılı sistemlerin en tehlikeli hatasıdır.
- `delete_namespace` kiracının bütün kayıtlarını tek adımda sildi; aynı namespace'i yeniden sorgulamak boş liste döndürdü.

::: tip Akılda tutun
Pinecone'da kiracı ayrımının birimi namespace'tir. Her kiracıya ayrı bir namespace verin: sorgu küçük kalır, filtre unutulsa bile başka kiracının verisi gelmez ve bir kiracıyı silmek tek bir işlemdir.
:::

## Ne zaman seçilir, ne zaman seçilmez?

Aşağıdaki ölçütler Pinecone belgelerinden çıkarılmıştır; bağımsız bir hız ya da maliyet karşılaştırması burada verilmiyor.

**Pinecone'u düşünebileceğiniz durumlar:**

- Ekibinizin bir veritabanı işletecek zamanı ya da uzmanlığı yok; ölçekleme, kopyalama ve yedekleme gibi işleri bir hizmete bırakmak istiyorsunuz.
- Çok sayıda kiracınız var ve kiracı başına namespace modeli işinize uyuyor (planınıza göre milyonlarca namespace).
- Gömme modelini de hizmete bırakmak (entegre gömme) ve BM25 tam metin aramasını aynı indekste kullanmak istiyorsunuz.
- Verinizin AWS, Google Cloud ya da Azure'da, seçtiğiniz bir bölgede durması yeterli.

**Pinecone'un uygun olmayabileceği durumlar:**

- Verinizin kendi altyapınızdan çıkmaması gerekiyor ya da internet bağlantısı olmayan bir ortamda çalışıyorsunuz. Kasım 2026'daki belgelerde Pinecone'un kendi makinenizde çalışan bir sürümü yer almıyor.
- Açık kaynak lisans bir gereklilik. Pinecone tescillidir; hizmet kapanırsa ya da koşullar değişirse verinizi başka bir sisteme taşımanız gerekir.
- İndeks algoritmasını ve parametrelerini kendiniz seçmek, duyarlılık ile gecikme arasındaki dengeyi ince ayarlamak istiyorsunuz. Pinecone bu ayarları açmaz; bu tür denetim için [FAISS](./faiss), [Milvus](./milvus) ya da [Qdrant](./qdrant) daha uygundur.
- Tek bir istekte vektör ve anahtar sözcük puanlarını birleştiren hibrit sıralama gerekiyor. Belge aramaları istek başına tek bir puanlama türüyle sıralar; birleştirmeyi istemci tarafında yapmanız gerekir.
- Testlerinizi ağa bağlanmadan, yerel bir veritabanıyla çalıştırmak istiyorsunuz.

## Güvenlik

::: danger API anahtarı projenize erişim verir
Pinecone'a erişimin anahtarı API anahtarıdır; ağ geçidi her isteği bu anahtarın projeye erişimine göre doğrular. Anahtarı kaynak koduna, bir not defterinin çıktısına ya da istemci tarafında çalışan JavaScript'e koymayın. Anahtarı bir ortam değişkeninde ya da gizli değer deposunda tutun, sızdığından şüphelendiğiniz anda yenisini oluşturup eskisini iptal edin.
:::

::: danger Namespace adını kullanıcıdan almayın
Kiracı başına namespace modelinde yalıtım tamamen sorgudaki `namespace` değerine bağlıdır. Bu değeri bir istek parametresinden alırsanız, bir kullanıcı başka bir kiracının adını yazıp onun belgelerini okuyabilir. Namespace adını her zaman sunucu tarafında, doğrulanmış oturum bilgisinden üretin. Namespace'ler yazmada kendiliğinden oluştuğu için, yanlış bir ad hata vermez, sessizce yeni ve boş bir namespace yaratır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Tescilli | Proprietary | Kaynak kodu yayımlanmayan, yalnızca sahibinin koşullarıyla kullanılan yazılım. |
| Tam yönetilen | Fully managed | Kurulum, ölçekleme ve bakımın hizmet sağlayıcıda olduğu hizmet. |
| Kontrol düzlemi | Control plane | Projeleri ve indeksleri yöneten küresel katman. |
| Veri düzlemi | Data plane | Bir bölgedeki okuma ve yazmaları yürüten katman. |
| Günlük sıra numarası | Log sequence number (LSN) | Her yazıya günlükte verilen artan sıra numarası. |
| Memtable | Memtable | Yeni yazıların nesne depolamaya taşınmadan önce durduğu bellek tablosu. |
| Slab | Slab | Pinecone'un nesne depolamada tuttuğu değişmez veri dosyası. |
| Şema | Schema | Belge indeksinin alanlarını ve türlerini tanımlayan yapı. |
| Entegre gömme | Integrated embedding | Metni hizmetin kendisinin vektöre çevirmesi. |
| Namespace | Namespace | İndeks içinde kayıtları bölen, her işlemin hedeflediği alan. |

## Özet

::: tip Özet
- Pinecone, Pinecone Systems'in geliştirdiği tescilli, tam yönetilen bir vektör veritabanıdır; yalnızca bulut hizmeti olarak AWS, Google Cloud ve Azure'da çalışır.
- Mimaride küresel kontrol düzlemi ve bölgesel veri düzlemi vardır; yazılar günlüğe, memtable'a ve nesne depolamadaki slab'lara akar, okumalar slab'lara ve memtable'a bakar.
- Eylül 2026'dan beri yeni indeksler şemalıdır (Documents API, SDK 10, API `2026-07`): metin alanları, bir yoğun ve bir seyrek vektör alanı; tanımsız alanlar üst veri olur. Eski vektör indeksleri çalışmaya devam eder.
- Ölçüler `cosine`, `euclidean` ve `dotproduct`'tır; üst veri düzdür ve kayıt başına 40 KB ile sınırlıdır.
- Bir belge araması istek başına tek bir puanlama türüyle sıralar; hibrit arama ya filtre ile sıralama birleşimiyle ya da istemci tarafında RRF ile yapılır.
- Her işlem tek bir namespace'i hedefler; önerilen çok kiracılık modeli kiracı başına bir namespace'tir.
- İndeks algoritması ve parametreleri size açılmaz; bunun karşılığında işletme yükü yoktur.
:::

## Kaynaklar

- [Pinecone belgeleri: Database architecture](https://docs.pinecone.io/guides/get-started/database-architecture)
- [Pinecone belgeleri: Indexing overview](https://docs.pinecone.io/guides/index-data/indexing-overview)
- [Pinecone belgeleri: Create an index](https://docs.pinecone.io/guides/index-data/create-an-index)
- [Pinecone belgeleri: Create a vector index (legacy)](https://docs.pinecone.io/guides/legacy/vectors-api/create-a-vector-index)
- [Pinecone belgeleri: Upsert data](https://docs.pinecone.io/guides/index-data/upsert-data)
- [Pinecone belgeleri: Semantic search](https://docs.pinecone.io/guides/search/semantic-search)
- [Pinecone belgeleri: Filter by metadata](https://docs.pinecone.io/guides/search/filter-by-metadata)
- [Pinecone belgeleri: Hybrid search](https://docs.pinecone.io/guides/search/hybrid-search)
- [Pinecone belgeleri: Implement multitenancy](https://docs.pinecone.io/guides/index-data/implement-multitenancy)
- [Pinecone belgeleri: Local development](https://docs.pinecone.io/guides/operations/local-development)
- [Pinecone: Introducing the Pinecone Documents API (Eylül 2026)](https://www.pinecone.io/learn/pinecone-documents-api/)
- [Pinecone Python SDK: Schema builder](https://sdk.pinecone.io/python/reference/schema-builder.html)
- [dbdb.io: Pinecone](https://dbdb.io/db/pinecone)
