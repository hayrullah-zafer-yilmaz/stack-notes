---
title: Veri alımı (Data Ingestion)
description: RAG'de veri alımı hattının bütünü ve bu bölümdeki adımların haritası; her adımın çıktısı olan belge kaydı, bağlayıcılar ve çekme ile itme, tam ve artımlı tarama, zamanlama ve tazelik hedefi, içerik özetiyle idempotent alım, geçici ve kalıcı hatalar, yeniden deneme ve hatalı kayıt kuyruğu, toplu silmeye karşı koruma, LangChain indeksleme API'si ve LlamaIndex IngestionPipeline (Aralık 2026), soy bilgisi, güvenlik.
---

# Veri alımı (Data Ingestion)

Bir RAG sisteminin cevabı, indeksindeki metin kadar iyidir. O metin bir yerden gelir: bir dosya sunucusundan, bir wiki'den, bir veritabanından, bir destek sisteminin API'sinden. Veri alımı, belgeleri bu kaynaklardan alıp okunabilir, temiz, üst verisi olan parçalar halinde indekse kadar taşıyan hattın bütünüdür. Bu sayfa hem bölümdeki veri alımı adımlarının haritasını çıkarıyor hem de bu hattı her gün sorunsuz çalıştırmanın gerektirdiklerini anlatıyor: zamanlama, bağlayıcılar, hatalar ve aynı işi tekrar çalıştırmanın güvenli olması.

::: info Bu konuda
- Veri alımı nedir, hattın neresindedir?
- Adımların haritası
- Belge kaydı: her adımın çıktısı
- Bağlayıcılar: çekme, itme, tam ve artımlı tarama
- Zamanlama ve tazelik
- İdempotent alım
- Hatalar: yeniden deneme ve hatalı kayıt kuyruğu
- Toplu silmeye karşı koruma
- Hazır araçlar: tarihli örnekler
- Soy bilgisi ve güvenlik
:::

## Veri alımı nedir, hattın neresindedir?

[RAG hattı](./rag-pipeline) sayfasında iki hat gördünüz: kullanıcının sorusuyla çalışan çevrim içi sorgu hattı ve ondan önce, arka planda çalışan çevrim dışı indeksleme hattı. Veri alımı (**data ingestion**), indeksleme hattının ön yarısıdır: belgeyi kaynağından okur ve parçalanmaya hazır hale getirir. Parçalama, gömme ve indeksleme ise arka yarıdır.

Bölümün giriş sayfası bir uyarı yapıyordu: RAG'deki hataların büyük kısmı modelden değil, kötü okunmuş ya da kötü bölünmüş belgelerden gelir. Bir PDF'in iki sütunu birbirine karışmışsa, bir tablonun satırları dağılmışsa ya da her sayfaya "Gizli – İç Kullanım" alt bilgisi yapışmışsa, en iyi gömme modeli ve en iyi LLM de bu metinden iyi bir cevap çıkaramaz. Veri alımına harcanan emek, sonraki bütün adımların kalitesini belirler.

::: tip Akılda tutun
İndeksteki metin, sistemin bilebileceği her şeydir. Getirme ya da üretim kalitesini iyileştirmeye çalışmadan önce, indekse giren metnin kaynağıyla tutarlı ve okunabilir olduğunu kendi gözünüzle kontrol edin.
:::

## Adımların haritası

Bu bölümün 17.21 ile 17.32 arasındaki konuları, veri alımının adımlarını tek tek ele alır:

<RagDataIngestionOverviewDiagram />

1. **[Belge yükleme](./document-loading) (17.22):** Dosyalardan, web sayfalarından, veritabanlarından ve API'lerden baytları ya da metni almak; karakter kodlamasını doğru çözmek.
2. **[Belge ayrıştırma](./document-parsing) (17.23):** PDF, HTML, Word ve tabloları metne ve yapıya (başlıklar, paragraflar, listeler, tablolar) çevirmek.
3. **[Belgeden bilgi çıkarma](./document-extraction) (17.24):** Taranmış sayfalardan OCR ile metin, görüntü halindeki tablolardan hücre, formlardan alan çıkarmak.
4. **[Belge normalleştirme](./document-normalization) (17.25):** Unicode biçimini, boşlukları, satır sonlarını tek bir düzene getirmek.
5. **[Belge temizleme](./document-cleaning) (17.26):** Üst bilgi, alt bilgi, menü ve tekrar eden kalıp metni ayıklamak.
6. **[Belge ön işleme](./document-preprocessing) (17.27):** Bu adımların sırası ve hangisinin hangi belge türünde gerektiği.
7. **[Belge üst verisi](./document-metadata) (17.28) ve [Üst veri çıkarma](./metadata-extraction) (17.29):** Kaynak, tarih, yetki ve başlık bilgilerini toplamak ya da metinden çıkarmak.
8. **[Belge sınıflandırma](./document-classification) (17.30):** Belgeleri türüne, konusuna ya da gizlilik düzeyine göre etiketlemek.
9. **[Belge tekilleştirme](./document-deduplication) (17.31):** Aynı ya da neredeyse aynı belgeleri indekse bir kez almak.
10. **[Belge sürümleme](./document-versioning) (17.32):** Bir belgenin sürümlerini izlemek.

Bunlardan sonra parçalama grubu ([Belgeyi parçalama](./document-chunking) ile başlar), [Belge gömme](./document-embedding) ve [Belge indeksleme](./document-indexing) gelir. İndeksin güncel tutulması da ayrı bir gruptur: [Artımlı indeksleme](./incremental-indexing), [Yeniden indeksleme](./re-indexing), [Belge güncelleme](./document-updates) ve [Belge silme](./document-deletion).

Her belgenin her adımdan geçmesi gerekmez. Temiz bir Markdown dosyası OCR'a ihtiyaç duymaz; bir veritabanı satırının ayrıştırılacak bir yapısı yoktur. Hangi adımın ne zaman atlanabileceği [Belge ön işleme](./document-preprocessing) sayfasında anlatılıyor. Bu sayfanın geri kalanı, adımların hepsini kapsayan işletme sorularına odaklanıyor.

## Belge kaydı: her adımın çıktısı

Adımların birbirine aktardığı şey, tek bir belgeyi temsil eden bir kayıttır. Her adım bu kayda bir şey ekler ya da bir alanı değiştirir. Kaydı baştan iyi tasarlamak, sonraki bütün işleri kolaylaştırır.

| Alan | Örnek | Neden gerekir? |
| --- | --- | --- |
| Kaynak kimliği | `wiki:sayfa/1234` | Belgeyi kaynakta tekil olarak tanır; güncelleme ve silme bununla yapılır. |
| Adres | `https://wiki.example.com/...` | Kaynak gösterme ve kullanıcının belgeyi açması için. |
| İçerik özeti | SHA-256 değeri | Değişikliği algılamak ve aynı içeriği yeniden işlememek için. |
| Kaynaktaki değişiklik zamanı | `2026-11-20T09:14:00Z` | Artımlı tarama ve güncellik için. |
| Alım zamanı ve hat sürümü | `2026-12-01`, `alim-v7` | Hangi kodun bu kaydı ürettiğini bilmek için. |
| Yetki bilgisi | `["grup:ik", "grup:yonetim"]` | Getirme sırasında kullanıcıya göre filtrelemek için. |
| Metin ve yapı | başlıklar, paragraflar, tablolar | Parçalamanın girdisi. |

Yetki bilgisi listede özellikle duruyor. Kaynak sistemde kimin hangi belgeyi görebildiği, belge yüklenirken alınmazsa sonradan güvenilir biçimde eklenemez. Bu alanların ayrıntısı [Belge üst verisi](./document-metadata), kaynaktan cevaba uzanan bağ ise [Kaynak gösterme](./source-attribution) sayfasında.

## Bağlayıcılar: çekme, itme, tam ve artımlı tarama

Bağlayıcı (**connector**), belirli bir kaynak sistemle (bir dosya sunucusu, bir wiki, bir bulut depolama hizmeti) konuşan ve oradan belgeleri alan bileşendir. Bağlayıcılar iki eksende farklılaşır.

**Çekme ya da itme.** Çekme (**pull**) modelinde bağlayıcı kaynağa belirli aralıklarla "ne değişti?" diye sorar. İtme (**push**) modelinde kaynak, bir belge değiştiğinde bağlayıcıya haber verir; bu genellikle bir web kancası (**webhook**) ya da bir değişiklik akışıyla olur. İtme daha tazedir ama her kaynak sunmaz ve kaçan bildirimler sessizce kaybolur. Bu yüzden itme kullanan sistemler de ara sıra bir çekme taraması yapıp aradaki farkı kapatır.

**Tam ya da artımlı tarama.** Tam tarama (**full crawl**) kaynaktaki her belgeyi her seferinde okur; basittir, silinen belgeleri de doğal olarak fark eder, ama büyük kaynaklarda yavaş ve pahalıdır. Artımlı tarama (**incremental crawl**) yalnızca son taramadan sonra değişenleri ister: "şu tarihten sonra değişenler", bir sayfalama imleci (**cursor**) ya da HTTP'nin `ETag` ve `Last-Modified` başlıkları gibi. Artımlı taramanın zayıf noktası silmelerdir: silinen bir belge "değişenler" listesinde görünmeyebilir. Bu konu [Artımlı indeksleme](./incremental-indexing) ve [Belge silme](./document-deletion) sayfalarında ayrıntılı anlatılıyor.

## Zamanlama ve tazelik

Alım ne sıklıkla çalışmalı? Bu sorunun cevabı bir tazelik hedefidir: bir belge kaynakta değiştiğinde, değişikliğin cevaplara yansıması en fazla ne kadar sürebilir? Bu süreye indeks gecikmesi de denir.

- **Zamanlanmış toplu iş:** Her gece ya da her saat çalışan bir iş. Politika belgeleri, el kitapları ve arşivler için yeterlidir.
- **Olay tetiklemeli:** Bir belge değiştiğinde (itme modeli) yalnızca o belge işlenir. Destek makaleleri ve ürün bilgileri gibi sık değişen içerikte gerekir.
- **İstek üzerine:** Kullanıcı bir dosya yüklediğinde hemen işlenir; kullanıcı soruyu sormadan önce dosyanın hazır olması beklenir.

Saniyeler içinde değişen veri (stok, fiyat, kur) için indeks gecikmesi kabul edilemez olabilir; bu durumda veri indekse alınmaz, sorgu anında kaynaktan okunur ([Gerçek zamanlı RAG](./real-time-rag), [Akışlı RAG](./streaming-rag)). Belgelerin geçerlilik tarihlerini cevapta hesaba katmak ise [Zamana duyarlı RAG](./temporal-rag) sayfasının konusu.

## İdempotent alım

Bir alım işi yarıda kesilebilir, aynı anda iki kez başlatılabilir ya da bir hata sonrasında baştan çalıştırılabilir. Bu durumların hiçbirinde indekste aynı belgenin iki kopyası oluşmamalı ve değişmemiş belgeler için gömme modeli yeniden çağrılmamalıdır. Bir işlemi birden çok kez çalıştırmanın sonucu tek bir kez çalıştırmakla aynıysa, o işleme idempotent denir; bu özelliğe idempotentlik (**idempotency**) denir.

İdempotent alımın en yaygın yolu bir kayıt defteri tutmaktır: her belge kimliği için en son işlenen içeriğin özeti (**hash**) saklanır. Alım her belgede bu özete bakar ve dört karardan birini verir:

<RagDataIngestionIdempotentDiagram />

Aşağıdaki kod bu kararları üç ardışık çalıştırmada gösteriyor. `indeks`, gerçek bir vektör indeksinin yerine geçen basit bir sözlük; gerçekte "yaz" adımı belgenin parçalarını üretip gömme vektörleriyle birlikte indekse yazar.

```python
import hashlib


def ozet(metin):
    return hashlib.sha256(metin.encode("utf-8")).hexdigest()[:10]


def al(kaynak, defter, indeks):
    sayac = {"yeni": 0, "değişti": 0, "aynı": 0, "silindi": 0}
    for kimlik, metin in kaynak.items():
        h = ozet(metin)
        if kimlik not in defter:
            sayac["yeni"] += 1
        elif defter[kimlik] != h:
            sayac["değişti"] += 1
        else:
            sayac["aynı"] += 1
            continue  # aynı içerik: parçalama ve gömme yeniden yapılmaz
        indeks[kimlik] = metin  # gerçekte: eski parçaları sil, yenilerini yaz
        defter[kimlik] = h
    for kimlik in list(defter):
        if kimlik not in kaynak:
            del defter[kimlik]
            indeks.pop(kimlik, None)
            sayac["silindi"] += 1
    return sayac


defter, indeks = {}, {}
kaynak = {"iade": "14 gün içinde iade.", "kargo": "500 TL üzeri ücretsiz.", "garanti": "2 yıl garanti."}
print("1. çalıştırma:", al(kaynak, defter, indeks))
print("2. çalıştırma:", al(kaynak, defter, indeks))
kaynak["iade"] = "30 gün içinde iade."
del kaynak["garanti"]
print("3. çalıştırma:", al(kaynak, defter, indeks))
print("indeks:", indeks)
```

```text
1. çalıştırma: {'yeni': 3, 'değişti': 0, 'aynı': 0, 'silindi': 0}
2. çalıştırma: {'yeni': 0, 'değişti': 0, 'aynı': 3, 'silindi': 0}
3. çalıştırma: {'yeni': 0, 'değişti': 1, 'aynı': 1, 'silindi': 1}
indeks: {'iade': '30 gün içinde iade.', 'kargo': '500 TL üzeri ücretsiz.'}
```

İlk çalıştırmada üç belge yeni. İkinci çalıştırma aynı kaynakla yapıldı ve hiçbir şey yazılmadı: üç belge de "aynı" kararıyla atlandı. İdempotentlik budur; işi on kez çalıştırsanız da indeks değişmez ve gömme modeli bir kez bile çağrılmaz. Üçüncü çalıştırmadan önce bir belge değişti ve bir belge kaynaktan silindi; alım tam olarak bu iki değişikliği uyguladı.

İki ayrıntı önemli. Birincisi, özet **içerikten** hesaplanıyor, dosyanın değişiklik tarihinden değil. Bir dosya yalnızca yeniden kaydedildiğinde tarihi değişir ama içeriği aynı kalır; özet bunu "aynı" sayar. İkincisi, "değişti" kararında belgenin **eski parçaları silinip** yenileri yazılmalıdır. Yalnızca yeni parçaları eklemek, eski sürümün parçalarını indekste bırakır ve cevaplarda iki farklı iade süresi görünmeye başlar. Bu tutarlılık sorunu [Belge güncelleme](./document-updates) sayfasında ele alınıyor.

Özet, normalleştirilmiş metinden hesaplanırsa kozmetik farklar (satır sonu, boşluk) gereksiz yeniden işlemeye yol açmaz; ama normalleştirme fonksiyonunu değiştirdiğinizde bütün özetler değişir ve her belge "değişti" sayılır. Bunu bilerek yapın ([Yeniden indeksleme](./re-indexing)).

::: tip Akılda tutun
Her belge için kaynak kimliğini ve içerik özetini saklayın. Aynı özeti taşıyan belgeyi atlayın, değişen belgenin eski parçalarını silip yenilerini yazın. Böylece alımı istediğiniz kadar tekrar çalıştırabilirsiniz.
:::

## Hatalar: yeniden deneme ve hatalı kayıt kuyruğu

Binlerce belgelik bir alımda bazı belgeler mutlaka hata verir. Hatalar iki türlüdür:

- **Geçici hatalar:** Zaman aşımı, ağ kesintisi, kaynağın "çok fazla istek" cevabı (HTTP 429). Aynı istek biraz sonra başarılı olabilir.
- **Kalıcı hatalar:** Bozuk ya da şifreli bir PDF, desteklenmeyen bir format, artık var olmayan bir adres. Tekrar denemek işe yaramaz.

İki kural vardır. **Bir belgenin hatası bütün alımı durdurmamalıdır:** her belge ayrı ele alınır, hata o belgeyle sınırlı kalır. **Hatalar sessizce yutulmamalıdır:** geçici hatalar araları giderek açılan beklemelerle yeniden denenir, kalıcı hatalar ise bir hatalı kayıt kuyruğuna (**dead-letter queue**) yazılır ve biri tarafından incelenir. Aralıkların her denemede iki katına çıkmasına üstel geri çekilme (**exponential backoff**) denir; kaynak zaten zorlanıyorsa onu daha da zorlamamak içindir.

Aşağıdaki kod bunu **sahte** bir kaynakla gösteriyor: "rapor" belgesi ilk iki denemede zaman aşımı veriyor, "bozuk" belgesi hiç açılmıyor. Kod gerçekten beklemiyor; yalnızca bekleyeceği süreyi yazıyor.

```python
class GeciciHata(Exception):
    pass


class KaliciHata(Exception):
    pass


deneme_sayisi = {}


def yukle(kimlik):
    # SAHTE KAYNAK: "rapor" ilk iki denemede zaman aşımı verir, "bozuk" hiç açılmaz.
    deneme_sayisi[kimlik] = deneme_sayisi.get(kimlik, 0) + 1
    if kimlik == "rapor" and deneme_sayisi[kimlik] <= 2:
        raise GeciciHata("zaman aşımı")
    if kimlik == "bozuk":
        raise KaliciHata("PDF açılamadı")
    return f"{kimlik} içeriği"


def guvenli_yukle(kimlik, en_fazla=4, taban_ms=500):
    for deneme in range(1, en_fazla + 1):
        try:
            return yukle(kimlik), None
        except GeciciHata as h:
            bekle = taban_ms * 2 ** (deneme - 1)
            print(f"  {kimlik}: {h}, {bekle} ms sonra yeniden denenecek")
        except KaliciHata as h:
            return None, str(h)
    return None, "deneme hakkı bitti"


basarili, hatali_kuyruk = [], []
for kimlik in ["iade", "rapor", "bozuk", "kargo"]:
    metin, hata = guvenli_yukle(kimlik)
    if hata:
        hatali_kuyruk.append((kimlik, hata))
    else:
        basarili.append(kimlik)

print("başarılı:", basarili)
print("hatalı kayıt kuyruğu:", hatali_kuyruk)
```

```text
  rapor: zaman aşımı, 500 ms sonra yeniden denenecek
  rapor: zaman aşımı, 1000 ms sonra yeniden denenecek
başarılı: ['iade', 'rapor', 'kargo']
hatalı kayıt kuyruğu: [('bozuk', 'PDF açılamadı')]
```

"rapor" iki geçici hatadan sonra üçüncü denemede yüklendi; bekleme süreleri 500 ve 1000 ms oldu. "bozuk" ilk denemede kalıcı hata verdi ve yeniden denenmeden kuyruğa yazıldı. "kargo", "bozuk" belgenin hatasına rağmen yüklendi. Gerçek sistemlerde beklemeye küçük bir rastgele pay da eklenir; aynı anda hata alan çok sayıda işçinin aynı anda yeniden denemesini önler.

Her çalıştırmanın sonunda birkaç sayıyı kaydedin: kaç belge okundu, kaçı yeni, değişmiş, aynı, silinmiş, kaçı hata verdi. Bu sayıların aniden değişmesi (dünkü 10.000 belge yerine bugün 12), bir sorunun en erken işaretidir.

## Toplu silmeye karşı koruma

İdempotent alımın silme kuralı ("defterde var, kaynakta yok ise sil") bir tehlike taşır. Bir bağlayıcının erişim anahtarının süresi dolarsa ya da kaynak geçici olarak boş bir liste döndürürse, alım bütün belgelerin silindiğini sanır ve indeksi boşaltır. Kullanıcılar ertesi sabah her soruya "Belgelerde bu sorunun cevabı yok." cevabını alır.

Basit bir koruma, kaynaktan gelen belge sayısını defterdeki sayıyla karşılaştırmaktır. Oran bir eşiğin altındaysa silme uygulanmaz ve bir uyarı üretilir:

```python
def silinecekleri_bul(defterdeki, kaynaktan_gelen, en_az_oran=0.8):
    silinecek = sorted(set(defterdeki) - set(kaynaktan_gelen))
    oran = len(kaynaktan_gelen) / len(defterdeki) if defterdeki else 1.0
    if oran < en_az_oran:
        return [], f"DURDURULDU: kaynaktan {len(kaynaktan_gelen)}/{len(defterdeki)} belge geldi"
    return silinecek, "uygulandı"


defterdeki = [f"belge-{i}" for i in range(1, 101)]

# Normal gün: iki belge kaynakta silinmiş.
bugun = [k for k in defterdeki if k not in ("belge-7", "belge-42")]
print(silinecekleri_bul(defterdeki, bugun))

# Bağlayıcının erişim anahtarının süresi dolmuş: kaynak boş liste döndürüyor.
print(silinecekleri_bul(defterdeki, []))
```

```text
(['belge-42', 'belge-7'], 'uygulandı')
([], 'DURDURULDU: kaynaktan 0/100 belge geldi')
```

Normal günde 100 belgeden 98'i geldi; oran 0,98 eşiğin üstünde ve iki silme uygulandı. İkinci durumda kaynaktan hiçbir şey gelmedi ve silme durduruldu. Eşik kaynağa göre seçilir: belgelerin büyük kısmının bir anda silinmesinin normal olduğu bir kaynakta (örneğin her gün yenilenen bir duyuru listesi) bu koruma farklı ayarlanır. Önemli olan, toplu silmenin bir insan onayı olmadan sessizce olmamasıdır.

::: warning Tam taramada eksik kaynak listesi
"Kaynakta olmayanı sil" kuralı, ancak kaynak bütün belgeleri döndürdüyse doğrudur. Bağlayıcı sayfalamanın ilk sayfasından sonra hata verip yarım bir liste döndürürse, geri kalan belgeler silinmiş sayılır. Silme kararını yalnızca tarama hatasız bittiğinde verin; tarama yarıda kaldıysa o çalıştırmada hiçbir belgeyi silmeyin.
:::

## Hazır araçlar: tarihli örnekler

Bu kalıpları hazır sunan kütüphaneler vardır. Aşağıdaki bilgiler Aralık 2026'da belgelerinden alındı.

**LangChain indeksleme API'si.** LangChain'in 2023'te duyurduğu indeksleme API'si, yinelenen içeriği yazmaktan, değişmemiş içeriği yeniden yazmaktan ve değişmemiş içerik için gömmeleri yeniden hesaplamaktan kaçınmayı hedefler. Bir kayıt yöneticisi (`RecordManager`) her belge için sayfa içeriğinin ve üst verinin özetini, yazılma zamanını ve kaynak kimliğini saklar. `langchain_core` başvuru belgelerindeki imza şöyledir:

```python
index(
    docs_source: BaseLoader | Iterable[Document],
    record_manager: RecordManager,
    vector_store: VectorStore | DocumentIndex,
    *,
    batch_size: int = 100,
    cleanup: Literal['incremental', 'full', 'scoped_full'] | None = None,
    source_id_key: str | Callable[[Document], str] | None = None,
    cleanup_batch_size: int = 1000,
    force_update: bool = False,
    key_encoder: Literal['sha1', 'sha256', 'sha512', 'blake2b'] | Callable[[Document], str] = 'sha1',
    upsert_kwargs: dict[str, Any] | None = None,
) -> IndexingResult
```

`cleanup` parametresi silme davranışını seçer. `None` hiçbir şey silmez. `incremental`, bu çalıştırmada görülen kaynak kimliklerine ait, güncellenmemiş eski belgeleri siler ve bunu indeksleme sürerken yapar. `full`, yükleyicinin bu çalıştırmada döndürmediği **her** belgeyi siler ve bunu indeksleme bittikten sonra yapar; belgeler, bu modda yükleyicinin bütün veri kümesini döndürmesi gerektiğini, aksi halde silinmemesi gereken belgelerin silineceğini açıkça yazar. Bu, yukarıdaki toplu silme tehlikesinin ta kendisidir. `scoped_full` ise `full` gibidir ama yalnızca bu çalıştırmada görülen kaynak kimlikleriyle sınırlıdır (`langchain-core` 0.3.25'te eklendi). Belgeler ayrıca varsayılan `key_encoder` değeri olan SHA-1'in çakışmaya dayanıklı olmadığını, kararlı biri tarafından aynı özete sahip iki farklı metin üretilebileceğini belirtir ve yeni uygulamalarda başka bir kodlayıcı önerir.

**LlamaIndex IngestionPipeline.** LlamaIndex'in alım hattı, belgelere sırayla bir dizi dönüşüm (parçalama, başlık çıkarma, gömme gibi) uygular. Belgelerine göre her düğüm ve dönüşüm çifti özetlenip önbelleğe alınır; aynı çift sonraki çalıştırmada yeniden hesaplanmaz. Bir belge deposu (**docstore**) bağlandığında ise belge kimliğinden içerik özetine bir eşleme tutulur: özet değişmişse belge yeniden işlenip güncellenir, değişmemişse atlanır. Çalıştırma `pipeline.run(documents=[...], num_workers=4)` biçiminde birden çok sürece dağıtılabilir.

İki araç da bu sayfadaki fikirlerin aynısını uygular: kaynak kimliği, içerik özeti ve bir silme politikası. Hangisini kullanırsanız kullanın, silme modunun ne yaptığını bilin ve toplu silmeye karşı kendi korumanızı ekleyin.

## Soy bilgisi ve güvenlik

İndeksteki her parça, hangi kaynaktan, hangi sürümden ve **hangi hat sürümüyle** üretildiğini bilmelidir: hangi ayrıştırıcı, hangi parçalama ayarı, hangi gömme modeli. Bu bilgiye soy bilgisi (**lineage**) denir. Ayrıştırıcıyı güncellediğinizde hangi parçaların eski ayrıştırıcıyla üretildiğini bilmezseniz, onları seçerek yeniden işleyemezsiniz ve bütün indeksi baştan kurmak zorunda kalırsınız ([Yeniden indeksleme](./re-indexing)).

::: danger Yetki bilgisini kaybetmek
Kaynak sistemde yalnızca İK ekibinin görebildiği bir belge, yetki bilgisi alınmadan indekse girerse, getirme sırasında bütün kullanıcılara açık hale gelir. Yetki listesini belgeyle birlikte alın ve her parçaya yazın; kaynakta yetki değiştiğinde bunu da bir "değişiklik" sayıp kaydı güncelleyin. Getirme, kullanıcının kimliğine göre bu alanla filtrelenmelidir ([RAG'de üst veri filtreleme](./metadata-filtering), [Kurumsal RAG](./enterprise-rag)). Yetki bilgisi indekste kalmadığı sürece, hiçbir sonraki adım bu açığı kapatamaz.
:::

::: danger Bilgi tabanını zehirlemek
İndekse giren her metin, bir gün bir cevabın dayanağı olabilir. Bir saldırgan, herkesin yazabildiği bir wiki sayfasına ya da indekslenen bir paylaşım klasörüne yanlış bilgi veya modele yönelik talimatlar içeren bir belge koyarsa, sistem bu belgeyi diğerleriyle aynı güvenle getirir. Greshake ve arkadaşları (2023), getirilecek verinin içine yerleştirilen talimatlarla LLM uygulamalarının uzaktan yönlendirilebildiğini gösterdi. Hangi kaynakların indeksleneceğini bir izin listesiyle belirleyin, her belgenin kim tarafından ne zaman eklendiğini üst veride saklayın ve herkese açık yazılabilen kaynakları ayrı bir güven düzeyiyle işaretleyin. Böylece şüpheli bir belgenin etkisini izleyebilir ve onu tek hamlede kaldırabilirsiniz. Saldırının kendisi [İstem enjeksiyonu](../15-prompt-engineering/prompt-injection) sayfasında anlatılıyor.
:::

::: danger İndekse giren kişisel veriler
Belgeler müşteri adları, kimlik numaraları, sağlık bilgileri içerebilir. Bunlar bir kez indekse girdikten sonra, ilgili her soruda bağlama taşınabilir. Kişisel veri içeren kaynakları alım sırasında belirleyin ([Belge sınıflandırma](./document-classification)), gerekmeyen alanları maskeleyin ve silme taleplerinin indeksteki bütün parçalara ve önbelleklere ulaştığından emin olun ([Belge silme](./document-deletion)). Maskelemenin yöntemleri [Veri kümesi filtreleme](../10-large-language-models/dataset-filtering) sayfasında anlatıldı.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Veri alımı | data ingestion | Belgeleri kaynaklarından indekse hazır hale kadar taşıyan hat. |
| Bağlayıcı | connector | Belirli bir kaynak sistemden belge alan bileşen. |
| Çekme / itme | pull / push | Kaynağa düzenli sormak / kaynağın değişikliği bildirmesi. |
| Tam tarama / artımlı tarama | full crawl / incremental crawl | Her şeyi okumak / yalnızca değişenleri okumak. |
| İdempotentlik | idempotency | Bir işlemi tekrar çalıştırmanın sonucu değiştirmemesi. |
| İçerik özeti | content hash | İçerikten hesaplanan, içerik değişince değişen kısa değer. |
| Üstel geri çekilme | exponential backoff | Yeniden denemeler arasındaki beklemeyi her seferinde katlamak. |
| Hatalı kayıt kuyruğu | dead-letter queue | İşlenemeyen kayıtların incelenmek üzere bekletildiği yer. |
| Soy bilgisi | lineage | Bir parçanın hangi kaynak ve hat sürümüyle üretildiği. |

## Özet

::: tip Özet
- Veri alımı, belgeleri kaynaklarından okuyup parçalanmaya hazır hale getiren hattır; indeksleme hattının ön yarısıdır.
- Adımlar: yükleme, ayrıştırma, bilgi çıkarma, normalleştirme, temizleme, üst veri, sınıflandırma, tekilleştirme ve sürümleme (17.22–17.32). Her belge her adımdan geçmez.
- Adımlar arasında tek bir belge kaydı dolaşır: kaynak kimliği, adres, içerik özeti, zamanlar, hat sürümü, yetki ve metin.
- Bağlayıcılar çekme ya da itme ile, tam ya da artımlı taramayla çalışır. Zamanlamayı bir tazelik hedefine göre seçin.
- Kaynak kimliği ve içerik özetiyle alımı idempotent yapın: aynıyı atlayın, değişenin eski parçalarını silip yenilerini yazın.
- Geçici hataları üstel geri çekilmeyle yeniden deneyin, kalıcı hataları hatalı kayıt kuyruğuna yazın, çalıştırma sayılarını izleyin.
- "Kaynakta yoksa sil" kuralını toplu silmeye karşı koruyun. LangChain'in `full` modu (Aralık 2026) yükleyicinin bütün veri kümesini döndürmesini şart koşar.
- Yetki bilgisini belgeyle birlikte alın, kaynakları izin listesiyle sınırlayın, kişisel verileri alımda belirleyin.
:::

## Kaynaklar

- [LangChain: Syncing data sources to vector stores (2023)](https://www.langchain.com/blog/syncing-data-sources-to-vector-stores)
- [LangChain başvuru belgeleri: langchain_core.indexing.api.index](https://reference.langchain.com/python/langchain-core/indexing/api/index)
- [LlamaIndex: Ingestion Pipeline](https://developers.llamaindex.ai/python/framework/module_guides/loading/ingestion_pipeline/)
- [Greshake ve arkadaşları (2023): Not what you've signed up for: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection (arXiv)](https://arxiv.org/abs/2302.12173)
