---
title: Üst veri filtreleme (Metadata Filtering)
description: Vektör aramasını tarih, kategori, dil ve yetki gibi alanlarla daraltmak; önce filtreleme, sonra filtreleme ve arama sırasında filtreleme; sonradan filtrelemede eksik kalan sonuçların standart kütüphaneyle gösterimi ve pgvector'daki karşılığı; seçicilik ve sorgu planlama; üst veri alanlarını indekslemek; çok kiracılı sistemler ve erişim denetimi, tuzaklar ve güvenlik.
---

# Üst veri filtreleme (Metadata Filtering)

Kullanıcılar çoğu zaman yalnızca "en benzer belgeleri" değil, "en benzer belgeleri, ama yalnızca 2025'ten, yalnızca Türkçe ve yalnızca benim görmeye yetkili olduklarım" ister. Bu koşullar vektörlerin yanında tutulan üst veri alanlarıyla yazılır. Filtreyi vektör aramasıyla birleştirmek ilk bakışta basit görünür, ama yanlış yapıldığında sonuçlar eksik kalır, sorgular yavaşlar ya da bir müşterinin belgeleri başka bir müşteriye gider. Bu sayfada filtrelemenin üç yolunu, sık görülen sorunları ve çok kiracılı sistemlerde güvenliği göreceksiniz.

::: info Bu konuda
- Üst veri ve filtre nedir?
- Filtrelemenin üç yolu: önce, sonra ve arama sırasında
- Sonradan filtrelemede eksik kalan sonuçlar
- Seçicilik ve yöntem seçimi
- Üst veri alanlarını indekslemek
- Çok kiracılı sistemler ve erişim denetimi
- Tuzaklar ve güvenlik
:::

## Üst veri ve filtre

Üst veri (**metadata**), bir kaydın içeriği dışındaki bilgileridir: belgenin dili, yayın tarihi, kategorisi, yazarı, hangi müşteriye ait olduğu, kimlerin görebileceği. Vektör veritabanlarında bu alanlara çoğu zaman **payload** ya da **properties** denir. Bir kaydın parçaları [Vektör veritabanları](./vector-databases) konusunda anlatıldı.

Filtre, bu alanlar üzerine yazılan bir koşuldur: `dil == "tr"`, `yil >= 2024`, `kategori in ["hukuk", "vergi"]`. Filtreli vektör aramasının anlamı şudur: "filtreye uyan kayıtlar arasında, sorguya en benzer k kayıt". Filtre benzerlik puanını değiştirmez; yalnızca hangi kayıtların yarışa katılacağını belirler.

Filtreler birkaç farklı amaçla kullanılır. Kullanıcının seçtiği bir kategori ya da tarih aralığı gibi **arama daraltma** amaçlı olabilirler. Eski sürüm belgeleri dışarıda bırakmak gibi **içerik kalitesi** amaçlı olabilirler. Ya da kullanıcının yalnızca kendi şirketinin belgelerini görmesi gibi **erişim denetimi** amaçlı olabilirler. Son amaç diğerlerinden farklıdır: orada bir hata, yalnızca kötü sonuç değil, bir veri sızıntısı demektir.

## Filtrelemenin üç yolu

Filtreyi vektör aramasıyla birleştirmenin üç temel yolu vardır:

<VecFilterStrategiesDiagram />

**Önce filtreleme (pre-filtering).** Önce filtreye uyan kayıtlar bulunur, sonra vektör araması yalnızca bunlar arasında yapılır. Sonuç sayısı her zaman doğrudur. Weaviate belgeleri bu yaklaşımı, uygun adayların vektör araması başlamadan önce belirlenmesi diye tanımlar. Uyan kayıt azsa, bunlar arasında kaba kuvvetle aramak hem kesin hem hızlıdır. Uyan kayıt çoksa, bu küçük kümeyi indekssiz aramak pahalılaşır.

**Sonra filtreleme (post-filtering).** Önce indeks filtreye bakmadan en yakın N adayı bulur, sonra filtreye uymayanlar atılır. Uygulaması en kolay yoldur, çünkü indeksin filtreden haberi olması gerekmez. Ama filtre seçiciyse, yani kayıtların küçük bir kısmına uyuyorsa, N adayın çok azı filtreden geçer. Sonuç listesi kısalır, hatta boşalabilir.

**Arama sırasında filtreleme (filtered search).** İndeks, arama sırasında filtreyi de hesaba katar. Örneğin HNSW çizgesinde gezinirken filtreye uymayan düğümleri sonuca almaz, ama onları komşulara ulaşmak için yol olarak kullanmaya devam edebilir. Weaviate belgeleri (2026) önce bir izin listesi (**allow-list**) çıkarıldığını ve HNSW aramasının yalnızca bu listedeki kimlikleri sonuca eklediğini anlatır. Aynı belgelere göre v1.34'ten beri varsayılan filtre stratejisi ACORN adlı bir yöntemdir. Qdrant ise filtrelenen alanlar için çizgeye ek bağlantılar kuran filtrelenebilir bir HNSW kullanır.

Vektör veritabanlarının çoğu bu üç yolu karıştırır ve filtrenin özelliklerine göre birini seçer. Ama sonradan filtreleme mantığını anlamak önemlidir, çünkü kendi kodunuzda filtre uyguladığınızda ya da bazı eklentileri varsayılan ayarlarla kullandığınızda yaptığınız şey çoğu zaman budur.

::: tip Akılda tutun
Filtreli vektör aramasının doğru cevabı, "filtreye uyanlar arasında en benzer k kayıt"tır. Kullandığınız yöntem bu cevabı her zaman vermiyorsa, ne zaman vermediğini bilmeniz gerekir.
:::

## Sonradan filtrelemede eksik kalan sonuçlar

Sorunu sayılarla görelim. 1000 belgemiz var, onda biri hukuk kategorisinde. Kullanıcı "yalnızca hukuk belgeleri arasında en yakın 10 belge" istiyor. Sonradan filtrelemeyi, indeksten önce N aday alıp sonra kategoriye bakarak modelliyoruz; önce filtrelemeyi ise hukuk belgelerini ayırıp yalnızca onlar arasında arayarak. Vektörler 8 boyutlu ve rastgele; 200 farklı sorguyla ortalama alıyoruz.

```python
import heapq
import random

random.seed(35)
boyut, belge_sayisi, k = 8, 1000, 10

belgeler = []
for i in range(belge_sayisi):
    vektor = [random.gauss(0, 1) for _ in range(boyut)]
    kategori = "hukuk" if i % 10 == 0 else random.choice(["spor", "teknoloji", "saglik"])
    belgeler.append((i, vektor, kategori))


def nokta(a, b):
    return sum(x * y for x, y in zip(a, b))


def sonra_filtrele(sorgu, aday_sayisi, kategori):
    adaylar = heapq.nlargest(aday_sayisi, belgeler, key=lambda b: nokta(sorgu, b[1]))
    return [b[0] for b in adaylar if b[2] == kategori][:k]


def once_filtrele(sorgu, kategori):
    uygunlar = [b for b in belgeler if b[2] == kategori]
    return [b[0] for b in heapq.nlargest(k, uygunlar, key=lambda b: nokta(sorgu, b[1]))]


sorgular = [[random.gauss(0, 1) for _ in range(boyut)] for _ in range(200)]
print("hukuk oranı:", sum(b[2] == "hukuk" for b in belgeler) / belge_sayisi)
print("önce filtrele: ortalama", sum(len(once_filtrele(s, "hukuk")) for s in sorgular) / len(sorgular), "sonuç")
for aday_sayisi in [40, 100, 400]:
    sayilar = [len(sonra_filtrele(s, aday_sayisi, "hukuk")) for s in sorgular]
    print(f"sonra filtrele, {aday_sayisi:3} aday: ortalama {sum(sayilar) / len(sayilar):.1f} sonuç, "
          f"en az {min(sayilar)}, 10'a ulaşan sorgu {sum(n == k for n in sayilar)}/{len(sayilar)}")
```

```text
hukuk oranı: 0.1
önce filtrele: ortalama 10.0 sonuç
sonra filtrele,  40 aday: ortalama 4.1 sonuç, en az 0, 10'a ulaşan sorgu 0/200
sonra filtrele, 100 aday: ortalama 9.0 sonuç, en az 3, 10'a ulaşan sorgu 113/200
sonra filtrele, 400 aday: ortalama 10.0 sonuç, en az 10, 10'a ulaşan sorgu 200/200
```

Önce filtreleme her sorguda tam 10 sonuç verdi. Sonradan filtrelemede ise sonuç sayısı aday sayısına bağlı:

- **40 aday** ile ortalama 4,1 sonuç kaldı. Bu beklenen bir sayıdır: adayların onda biri hukuk belgesiyse, 40 adaydan ortalama 40 × 0,1 = 4 tanesi filtreden geçer. Bazı sorgularda hiç sonuç kalmadı ve hiçbir sorgu 10 sonuca ulaşamadı.
- **100 aday** ile ortalama 9 sonuç kaldı, ama sorguların neredeyse yarısında yine 10'dan az sonuç vardı.
- **400 aday** ile her sorgu 10 sonuca ulaştı. Ama bunun için koleksiyonun %40'ına bakmak gerekti; bir indeks kullanmanın kazancı büyük ölçüde kayboldu.

<VecFilterPostFilterLossDiagram />

Bu yalnızca kuramsal bir sorun değildir. pgvector README'si (0.8.x, 2026) yaklaşık indekslerde filtrenin indeks tarandıktan sonra uygulandığını yazar ve aynı örneği verir: bir koşul satırların %10'una uyuyorsa, HNSW ve varsayılan `hnsw.ef_search` değeri olan 40 ile ortalama yalnızca 4 satır eşleşir. Yukarıdaki kodun 40 aday ile bulduğu 4,1 sonuç tam olarak budur.

pgvector bu soruna birkaç çözüm sunar. 0.8.0 sürümünden beri yinelemeli indeks taramaları (**iterative index scans**) açılabilir: yeterli sonuç bulunamazsa indeks taramaya devam eder. Bu ayarın `strict_order` ve `relaxed_order` adlı iki biçimi vardır; ilki sonuçları kesin uzaklık sırasında tutar, ikincisi sıranın biraz bozulmasına izin verip daha yüksek duyarlılık verir. README ayrıca az sayıda farklı değerle filtreliyorsanız kısmi indeksleri (**partial index**), çok sayıda farklı değerle filtreliyorsanız tabloyu bölümlemeyi (**partitioning**) önerir. Ayrıntılar [pgvector eklentisi](./pgvector) konusundadır.

::: warning "Sonuç yok" her zaman "eşleşme yok" demek değildir
Sonradan filtreleme kullanan bir sistemde boş ya da kısa bir sonuç listesi, filtreye uyan belge olmadığı anlamına gelmeyebilir. Uyan belgeler, indeksin baktığı ilk N adayın dışında kalmış olabilir. Seçici filtrelerde aday sayısını büyütün, yinelemeli taramayı açın ya da önce filtreleyen bir yöntem kullanın; bunu da filtreli sorgularda duyarlılığı ölçerek doğrulayın.
:::

## Seçicilik ve yöntem seçimi

Bir filtrenin seçiciliği (**selectivity**), kayıtların ne kadarına uyduğudur. `dil == "tr"` kayıtların %90'ına uyuyorsa, seçiciliği düşüktür: filtre çok az şey eler. `musteri == "acme"` kayıtların %0,1'ine uyuyorsa, seçiciliği yüksektir.

Hangi yöntemin iyi çalışacağı seçiciliğe bağlıdır. Filtre kayıtların büyük kısmına uyuyorsa, indeksli arama sırasında uymayanları atlamak sorun çıkarmaz; çok az aday kaybedilir. Filtre çok az kayda uyuyorsa, o kayıtları doğrudan bulup aralarında kaba kuvvetle aramak hem kesin hem hızlıdır, çünkü küme küçüktür. Asıl zor bölge ikisinin arasıdır.

Bu yüzden birçok veritabanı, filtreyi uygulamadan önce kaç kayda uyacağını tahmin eder ve yöntemi buna göre seçer. Bu işe sorgu planlama (**query planning**) denir. Qdrant belgeleri, üst veri indekslerinin filtrenin kaç kayda uyacağını doğru tahmin etmeye yardım ettiğini ve sorgu planlayıcının arama stratejisini buna göre seçtiğini yazar. Weaviate belgeleri de filtre çok kısıtlayıcı olduğunda uygun kayıtlar üzerinde kaba kuvvet aramasına geçildiğini anlatır.

Aşağıdaki kod bu fikri modelliyor. Önce her alan değeri için o değere sahip kimliklerin kümesini tutan küçük bir alan indeksi kuruyor. Sonra bir filtreye kaç kaydın uyduğunu bu indeksten hesaplayıp bir yöntem seçiyor.

```python
import random
from collections import defaultdict

random.seed(3)
belge_sayisi = 10_000
ust_veriler = []
for i in range(belge_sayisi):
    ust_veriler.append({
        "kategori": random.choices(["genel", "hukuk", "tıp"], weights=[85, 12, 3])[0],
        "yil": random.choice([2022, 2023, 2024, 2025]),
    })

alan_indeksi = defaultdict(lambda: defaultdict(set))
for kimlik, ust_veri in enumerate(ust_veriler):
    for alan, deger in ust_veri.items():
        alan_indeksi[alan][deger].add(kimlik)


def eslesenler(filtre):
    kumeler = [alan_indeksi[alan][deger] for alan, deger in filtre.items()]
    return set.intersection(*kumeler)


def strateji_sec(filtre, esik=0.05):
    uygun = eslesenler(filtre)
    secicilik = len(uygun) / belge_sayisi
    if secicilik < esik:
        return f"{len(uygun):5} uygun (%{secicilik * 100:4.1f}) -> alt kümede kesin arama"
    return f"{len(uygun):5} uygun (%{secicilik * 100:4.1f}) -> filtreli indeks araması"


for filtre in [{"kategori": "genel"}, {"kategori": "hukuk"}, {"kategori": "tıp"},
               {"kategori": "hukuk", "yil": 2025}]:
    print(f"{str(filtre):34}", strateji_sec(filtre))
```

```text
{'kategori': 'genel'}               8496 uygun (%85.0) -> filtreli indeks araması
{'kategori': 'hukuk'}               1204 uygun (%12.0) -> filtreli indeks araması
{'kategori': 'tıp'}                  300 uygun (% 3.0) -> alt kümede kesin arama
{'kategori': 'hukuk', 'yil': 2025}   313 uygun (% 3.1) -> alt kümede kesin arama
```

`alan_indeksi` iki katmanlı bir sözlüktür: `alan_indeksi["kategori"]["hukuk"]`, kategorisi hukuk olan bütün kimliklerin kümesidir. Bu yapı, tam metin aramasında kullanılan ters indeksin (**inverted index**) üst veri için kurulmuş halidir; bir değerden o değere sahip kayıtlara gider ([Tam metin araması](./full-text-search)).

`eslesenler`, filtredeki her koşulun kümesini alır ve kesişimlerini bulur. İki koşullu son filtrede, 1204 hukuk belgesi ile 2465 belgelik 2025 kümesinin kesişimi 313 kayıt çıktı. Bu hesap, hiçbir vektöre dokunmadan yapıldı.

`strateji_sec`, uyan kayıtların oranı %5'in altındaysa o küçük kümede kesin arama, değilse filtreli indeks araması seçiyor. %5 burada örnek için seçilmiş bir sayıdır; gerçek sistemler bu sınırı kendi maliyet tahminleriyle belirler. Tıp belgeleri ve 2025'teki hukuk belgeleri yaklaşık 300'er kayıttır; 300 vektörü kaba kuvvetle taramak bir ANN indeksinde gezinmekten ucuzdur ve sonuç kesindir.

::: tip Akılda tutun
Filtrenin seçiciliği yöntemi belirler: çok kayda uyan filtrelerde indeksli arama, az kayda uyanlarda alt kümede kesin arama iyi çalışır. İkisinin arasındaki filtreler için sonuç sayısını ve duyarlılığı ölçün.
:::

## Üst veri alanlarını indekslemek

Yukarıdaki `alan_indeksi` olmasaydı, her filtre için 10.000 kaydın üst verisini tek tek okumak gerekirdi. Gerçek veritabanlarında da durum aynıdır: filtrelenen alanlar için ayrı bir indeks kurmanız gerekir. Qdrant belgeleri (2026) bunu açıkça önerir: iyi filtreleme başarımı için, filtreleyeceğiniz alanlara üst veri indeksi (**payload index**) kurun. Aynı belgeler bu indeksleri veriyi yüklemeden önce kurmayı önerir, çünkü filtreye duyarlı ek çizge bağlantıları ancak üst veri indeksi var olduktan sonra kurulan HNSW'de oluşur.

Alan indeksinin türü alanın türüne uymalıdır. Kategori, dil ya da müşteri kimliği gibi değerler birebir eşleşme ister; bunlar için anahtar sözcük (**keyword**) indeksi kullanılır. Tarih ve sayı alanları aralık koşulları (`yil >= 2024`) ister; bunlar için sıralı bir indeks gerekir. Hangi alanları indeksleyeceğinizi gerçek sorgularınıza bakarak seçin; hiç filtrelenmeyen bir alanı indekslemek yalnızca bellek harcar.

::: warning Tür uyuşmazlığı sessizce sonuç kaybettirir
Bir kayıtta yıl `2025` sayısı, başka bir kayıtta `"2025"` metni olarak saklanmışsa, `yil == 2025` filtresi ikinci kaydı bulamaz. Hiçbir hata da görmezsiniz. Üst veriyi yazarken alanların türünü bir şemayla denetleyin; tarihleri tek bir biçimde (örneğin ISO 8601 metni ya da Unix zaman damgası) saklayın.
:::

## Çok kiracılı sistemler ve erişim denetimi

Birçok uygulama birden çok müşterinin, yani kiracının (**tenant**), verisini aynı sistemde tutar. Her kiracı yalnızca kendi verisini görmelidir. Bunun iki temel düzeni vardır.

**Her kiracıya ayrı koleksiyon.** Yalıtım güçlüdür: bir kiracının sorgusu başka bir koleksiyona hiç dokunmaz. Ama kiracı sayısı binlerle ölçülünce binlerce koleksiyonu yönetmek ağırlaşır. Qdrant belgeleri her kiracı için ayrı koleksiyon oluşturmanın nadiren en verimli yol olduğunu yazar ve ayrı koleksiyonları güçlü yalıtım gerektiren az sayıda kiracıya ayırmayı önerir.

**Tek koleksiyon, kiracı alanıyla filtre.** Her kaydın üst verisinde bir kiracı alanı bulunur ve her sorguya bu alanla bir filtre eklenir. Qdrant bu düzen için kiracı alanına özel bir indeks seçeneği (`is_tenant`, v1.11.0'dan beri) sunar; belgelerine göre bu seçenek her kiracının vektörlerini diskte bir arada tutarak tek bir sıralı okumayla erişilmesini sağlar. Aynı belgeler kiracı filtresi olmayan genel sorguların bütün grupları taramak zorunda kaldığı için daha yavaş olduğunu da not eder.

İkinci düzende yalıtım tamamen filtreye bağlıdır. Filtre bir kez unutulursa ya da yanlış kurulursa, bir kiracının belgeleri başka bir kiracıya gider. Bu yüzden filtrenin nereden geldiği çok önemlidir:

<VecFilterTenantDiagram />

Aşağıdaki kod iki API fonksiyonunu karşılaştırıyor. `guvensiz_arama` filtreyi istemcinin gönderdiği istekten olduğu gibi alıyor. `guvenli_arama` ise kiracıyı doğrulanmış oturumdan alıyor ve istemcinin gönderdiği kiracı değerini eziyor.

```python
kayitlar = [
    {"kimlik": "a1", "kiraci": "acme", "metin": "Acme 2025 bütçe taslağı"},
    {"kimlik": "a2", "kiraci": "acme", "metin": "Acme maaş tablosu"},
    {"kimlik": "b1", "kiraci": "beta", "metin": "Beta bütçe özeti"},
]


def ara(filtre):
    return [k["kimlik"] for k in kayitlar if all(k.get(a) == d for a, d in filtre.items())]


def guvensiz_arama(istek):
    return ara(istek.get("filtre", {}))


def guvenli_arama(oturum, istek):
    filtre = dict(istek.get("filtre", {}))
    filtre["kiraci"] = oturum["kiraci"]
    return ara(filtre)


oturum = {"kullanici": "ayse", "kiraci": "beta"}
print(guvensiz_arama({"filtre": {"kiraci": "beta"}}))
print(guvensiz_arama({}))
print(guvensiz_arama({"filtre": {"kiraci": "acme"}}))
print(guvenli_arama(oturum, {}))
print(guvenli_arama(oturum, {"filtre": {"kiraci": "acme"}}))
```

```text
['b1']
['a1', 'a2', 'b1']
['a1', 'a2']
['b1']
['b1']
```

Vektör benzerliğini bu örnekte bilerek dışarıda bıraktık; sorun aramanın kendisinde değil, filtrenin kaynağında. Beta şirketinden Ayşe'nin istemcisi doğru filtreyi gönderdiğinde güvensiz fonksiyon da doğru sonucu verdi. Ama filtre hiç gönderilmeyince bütün kiracıların belgeleri geldi, `kiraci: acme` gönderilince de Acme'nin maaş tablosu Ayşe'ye gitti. İstemciden gelen her şey kullanıcının denetimindedir; tarayıcıdaki kodu ya da isteği değiştirmek kolaydır.

`guvenli_arama` aynı üç durumda da yalnızca `b1` döndürdü. Kiracı değerini oturumdan, yani sunucunun kullanıcıyı doğruladıktan sonra kendisinin tuttuğu bilgiden alıyor ve istemcinin gönderdiği değerin üzerine yazıyor. İstemci başka filtreler (kategori, tarih) gönderebilir; ama kiracı koşulunu kaldıramaz ya da değiştiremez.

::: danger Kiracı filtresini asla istemciye bırakmayın
Kiracı ve yetki filtreleri, kimliği doğrulanmış oturumdan sunucu tarafında eklenmelidir. İstemcinin gönderdiği filtreyi doğrudan veritabanına geçirmek, bir kullanıcının isteği değiştirerek başka bir kiracının belgelerini görmesine yol açar. Her arama yolunu (normal arama, hibrit arama, öneriler, toplu dışa aktarma) aynı katmandan geçirin, filtresiz bir sorgu yolu bırakmayın ve "kiracı A'nın kullanıcısı kiracı B'nin belgesini göremez" diye otomatik bir test yazın.
:::

::: danger Yetki değişiklikleri vektörlere de yansımalı
Belge düzeyinde yetki kullanıyorsanız (bu belgeyi yalnızca İK ekibi görebilir gibi), yetki listesi üst veride tutulur. Bir kişi ekipten ayrıldığında ya da bir belgenin yetkisi daraltıldığında, kaynak sistemdeki değişiklik vektör veritabanındaki üst veriye hemen yansımazsa eski yetki geçerli kalır. Yetki değişikliklerini üst veriye aktaran işi kaynak sistemdeki değişiklikle birlikte çalıştırın ve sonuçları önbelleğe alıyorsanız önbelleği de geçersiz kılın.
:::

::: danger Sonuçların içindeki metin de bir saldırı yolu olabilir
Filtrelenmiş sonuçlar bir LLM'e veriliyorsa, başka bir kullanıcının yüklediği belgenin içine gizlenmiş talimatlar modelin davranışını değiştirebilir. Bu saldırıya istem enjeksiyonu (**prompt injection**) denir. Kimlerin belge yükleyebildiğini sınırlayın, kaynağı üst veride tutun ve modelin çıktısını doğrulayın. Konu [Bağlam ekleme](../17-retrieval-augmented-generation/context-injection) ve [RAG'de üst veri filtreleme](../17-retrieval-augmented-generation/metadata-filtering) sayfalarında ayrıntılı ele alınıyor; AI ajanları bölümünde (Bölüm 19) de ele alınacak.
:::

## Tuzaklar

::: warning İndekslenmemiş alanlarla filtrelemek
İndeksi olmayan bir alanla filtrelemek, veritabanını her kaydın üst verisini okumaya zorlar. Küçük veride fark edilmez, büyüdükçe sorgular yavaşlar. Qdrant belgeleri Qdrant Cloud'da katı modun (**strict mode**) indekslenmemiş alanlarla filtrelemeyi varsayılan olarak reddettiğini de not eder. Filtrelediğiniz her alanı indeksleyin.
:::

::: warning Filtreli sorgularda duyarlılığı ayrıca ölçmek
Bir indeksin duyarlılığını filtresiz sorgularla ölçüp 0,95 bulmanız, filtreli sorgularda da 0,95 olacağı anlamına gelmez. Seçici filtrelerde duyarlılık belirgin biçimde düşebilir. Değerlendirme kümenize gerçek filtreli sorguları da ekleyin ([İndeks duyarlılığı](./index-recall)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Üst veri | Metadata, payload | Kaydın içeriği dışındaki dil, tarih, kategori, sahip gibi alanlar. |
| Önce filtreleme | Pre-filtering | Filtreye uyanları belirleyip aramayı yalnızca onlar arasında yapmak. |
| Sonra filtreleme | Post-filtering | Önce en yakın adayları bulup sonra filtreye uymayanları atmak. |
| Arama sırasında filtreleme | Filtered search | İndeksin arama sırasında filtreyi hesaba katması. |
| İzin listesi | Allow-list | Filtreye uyan kimliklerin listesi. |
| Seçicilik | Selectivity | Bir filtrenin kayıtların ne kadarına uyduğu. |
| Sorgu planlama | Query planning | Sorguyu çalıştırmadan önce en ucuz yöntemi seçmek. |
| Üst veri indeksi | Payload index | Filtrelenen alanlar için kurulan arama yapısı. |
| Kiracı | Tenant | Aynı sistemi paylaşan müşterilerden biri. |
| Yinelemeli indeks taraması | Iterative index scan | Yeterli sonuç bulunana kadar indeksi taramaya devam etmek (pgvector 0.8.0+). |

## Özet

::: tip Özet
- Filtreli vektör aramasının doğru cevabı "filtreye uyanlar arasında en benzer k kayıt"tır; filtre puanı değil, yarışa katılan kayıtları değiştirir.
- Önce filtreleme doğru sayıda sonuç verir, sonra filtreleme kolaydır ama seçici filtrelerde sonuçları eksik bırakır, arama sırasında filtreleme ikisini dengelemeye çalışır.
- Kayıtların %10'una uyan bir filtreyle 40 aday alıp sonradan filtrelemek ortalama 4 sonuç verir; pgvector README'si aynı sayıyı verir ve 0.8.0'dan beri yinelemeli taramayı sunar.
- Seçicilik yöntemi belirler; birçok veritabanı uyacak kayıt sayısını tahmin edip yöntem seçer. Filtrelenen alanları indeksleyin ve türlerini tutarlı tutun.
- Çok kiracılı sistemlerde kiracı filtresini kimliği doğrulanmış oturumdan sunucu tarafında ekleyin; istemcinin filtresine asla güvenmeyin ve yetki değişikliklerini üst veriye hemen yansıtın.
:::

## Kaynaklar

- [pgvector README (GitHub)](https://github.com/pgvector/pgvector)
- [Weaviate belgeleri: Filtering](https://docs.weaviate.io/weaviate/concepts/filtering)
- [Qdrant belgeleri: Filtering](https://qdrant.tech/documentation/concepts/filtering/)
- [Qdrant belgeleri: Indexing](https://qdrant.tech/documentation/concepts/indexing/)
- [Qdrant belgeleri: Multitenancy](https://qdrant.tech/documentation/guides/multiple-partitions/)
