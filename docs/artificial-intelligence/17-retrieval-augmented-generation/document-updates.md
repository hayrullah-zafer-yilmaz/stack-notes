---
title: Belge güncelleme (Document Updates)
description: Değişen bir belgenin indeksteki bütün parçalarını yenisiyle değiştirmek; yalnızca eklemenin bıraktığı bayat parçalar, önce silmenin ve önce eklemenin açtığı pencereler, aktif sürüm işaretçisiyle sürüm çevirme, sıra dışı gelen olaylar ve karşılaştırıp yazma, Qdrant'taki koşullu güncellemeler, güncellemenin önbelleklere ve özet düğümlerine etkisi, tuzaklar ve güvenlik.
---

# Belge güncelleme (Document Updates)

Artımlı indeksleme bir belgenin değiştiğini bulur. Bu sayfa, değiştiği bulunan belgeyi indekste nasıl değiştireceğinizle ilgilenir. Sorun göründüğünden zordur: bir belge indekste tek bir kayıt değil, birçok parçadır; yeni sürümün parça sayısı ve kimlikleri farklıdır, güncelleme sürerken sorgular gelmeye devam eder ve değişiklik olayları her zaman doğru sırayla gelmez.

::: info Bu konuda
- Bayat parçalar: yalnızca eklemek neden yetmez?
- Önce sil mi, önce ekle mi? Aradaki pencere
- Sürüm çevirme: aktif sürüm işaretçisi
- Sıra dışı gelen olaylar
- Hazır sistemlerde koşullu güncelleme
- Güncellemenin dokunduğu diğer yapılar
- Tuzaklar ve güvenlik
:::

## Bayat parçalar

Bir belge güncellendiğinde akla gelen ilk yol, yeni sürümü parçalayıp indekse yazmaktır. [Belge indeksleme](./document-indexing) sayfasındaki ekle-ya-da-güncelle işlemi, aynı kimlikli kayıtların üzerine yazar. Ama içerik kimliklerinde değişen bir parçanın kimliği de değişir; eski kaydın üzerine yazılmaz, yanına yeni bir kayıt eklenir. Eski kayıt indekste kalır. Bu kayıtlara bayat parça (**stale chunk**) denir.

Aşağıdaki kod [Belge indeksleme](./document-indexing) sayfasındaki oyuncak indeksi kullanır; önce o sayfadaki `OyuncakIndeks` kodunu aynı dosyaya koyun. Bu sayfadaki kod parçaları birbirinin devamıdır.

```python
erisim = {"erisim": "tum-calisanlar"}
eski = ["Haftada iki gün uzaktan çalışılabilir.", "Günler yöneticiyle planlanır."]
yeni = ["Haftada üç gün uzaktan çalışılabilir.", "Günler yöneticiyle planlanır."]
soru = "haftada kaç gün uzaktan çalışılabilir"

indeks = OyuncakIndeks()
for kayit in kayitlari_hazirla("uzaktan.md", eski, erisim):
    indeks.yaz(kayit)
for kayit in kayitlari_hazirla("uzaktan.md", yeni, erisim):
    indeks.yaz(kayit)
print("yalnızca ekle:", indeks.metin(indeks.sozcuk_ara(soru, k=2)))
print("parça sayısı :", len(indeks.kayitlar))
```

```text
yalnızca ekle: ['Haftada iki gün uzaktan çalışılabilir.', 'Haftada üç gün uzaktan çalışılabilir.']
parça sayısı : 3
```

İki parçalık belge indekste üç kayıtla temsil ediliyor. "Günler yöneticiyle planlanır." aynı kimlikle üzerine yazıldı, ama değişen cümlenin eski hali kaldı. Soru gelince getirici iki çelişen cümleyi birden getiriyor: biri "iki gün", öteki "üç gün" diyor. LLM hangisine inanacağını bilemez; eski cümleyi seçip yanlış cevap verebilir ya da iki cevabı birden verebilir.

Konum kimlikleri (`uzaktan.md#0`, `uzaktan.md#1`) bu örnekte sorunu gizlerdi, çünkü iki sürümün parça sayısı aynı. Ama belge 5 parçadan 3 parçaya kısalırsa `#3` ve `#4` hiçbir zaman üzerine yazılmaz ve bayat kalır.

Kural basittir: **bir belgeyi güncellemek, o belgenin parça kümesini değiştirmektir.** Yeni kümedeki parçalar yazılır, eski kümede olup yeni kümede olmayan parçalar silinir. Bunun için her parçanın belge kimliğini taşıması ya da kayıt defterinin her belgenin parça kimliklerini tutması gerekir ([Artımlı indeksleme](./incremental-indexing)). Geriye bir soru kalır: silme ve yazma hangi sırayla yapılmalı?

## Önce sil mi, önce ekle mi?

Silme ve yazma, birçok vektör veritabanında tek bir işlem (**transaction**) içinde yapılamaz. İkisi arasında bir an vardır ve o anda gelen sorgu ara bir durumu görür. Aşağıdaki kod iki sırayı deniyor; `araya` fonksiyonu, iki adım arasında gelen bir sorguyu temsil ediyor.

```python
def belge_kimlikleri(indeks, belge):
    return [k for k, kayit in indeks.kayitlar.items() if kayit["belge"] == belge]


def once_sil_sonra_ekle(indeks, belge, parcalar, araya):
    for kimlik in belge_kimlikleri(indeks, belge):
        indeks.sil(kimlik)
    araya()
    for kayit in kayitlari_hazirla(belge, parcalar, erisim):
        indeks.yaz(kayit)


def once_ekle_sonra_sil(indeks, belge, parcalar, araya):
    kayitlar = kayitlari_hazirla(belge, parcalar, erisim)
    for kayit in kayitlar:
        indeks.yaz(kayit)
    araya()
    yeni_kimlikler = {k["kimlik"] for k in kayitlar}
    for kimlik in belge_kimlikleri(indeks, belge):
        if kimlik not in yeni_kimlikler:
            indeks.sil(kimlik)


for yontem in [once_sil_sonra_ekle, once_ekle_sonra_sil]:
    indeks = OyuncakIndeks()
    for kayit in kayitlari_hazirla("uzaktan.md", eski, erisim):
        indeks.yaz(kayit)
    print(yontem.__name__)
    yontem(indeks, "uzaktan.md", yeni,
           araya=lambda: print("  arada gelen sorgu:", indeks.metin(indeks.sozcuk_ara(soru, k=2))))
    print("  sonunda          :", indeks.metin(indeks.sozcuk_ara(soru, k=2)))
```

```text
once_sil_sonra_ekle
  arada gelen sorgu: []
  sonunda          : ['Haftada üç gün uzaktan çalışılabilir.']
once_ekle_sonra_sil
  arada gelen sorgu: ['Haftada iki gün uzaktan çalışılabilir.', 'Haftada üç gün uzaktan çalışılabilir.']
  sonunda          : ['Haftada üç gün uzaktan çalışılabilir.']
```

İki yöntem de sonunda doğru duruma ulaşıyor. Fark, aradaki pencerede:

- **Önce sil, sonra ekle:** Arada gelen sorgu hiçbir şey bulamıyor; belge bir süre aramadan tamamen düşüyor. Güncelleme yarıda kalırsa (süreç çöker, gömme servisi hata verir) belge bir sonraki tura kadar indekste hiç yoktur.
- **Önce ekle, sonra sil:** Arada gelen sorgu iki sürümü birden görüyor; bu kısa süre için bayat parça sorunu yaşanıyor. Güncelleme yarıda kalırsa bayat parçalar kalır, ama bir sonraki tur defterdeki eski kimliklerle onları siler.

Çoğu durumda ikinci yol tercih edilir: kısa bir süre fazladan bir parça görmek, belgenin tamamen kaybolmasından iyidir. Gömme adımı yavaşsa pencere uzar. Bu yüzden önce bütün yeni parçaları gömün, vektörleri hazır olunca yazma ve silme adımlarını arka arkaya, olabildiğince kısa sürede yapın.

PostgreSQL ve pgvector gibi ilişkisel bir veritabanı kullanıyorsanız silme ve eklemeyi tek bir transaction içinde yapabilirsiniz. Transaction tamamlanana kadar diğer sorgular eski hali görür, tamamlandığı anda yeni hali görür; pencere oluşmaz.

## Sürüm çevirme

Pencereyi transaction olmadan kapatmanın yolu, yeni parçaları gizli yazmak ve tek bir işaretçiyi değiştirerek görünür yapmaktır. Her parça bir `surum` alanı taşır; her belge için hangi sürümün aktif olduğu ayrı bir yerde tutulur ve getirme yalnızca aktif sürümün parçalarını kabul eder. Bu, [Yeniden indeksleme](./re-indexing) sayfasındaki takma ad fikrinin belge düzeyindeki karşılığıdır.

```python
aktif = {}


def gorunur(kayit):
    return aktif.get(kayit["belge"]) == kayit["surum"]


def surumlu_kayitlar(belge, surum, parcalar):
    return [dict(k, kimlik=str(uuid.uuid5(AD_ALANI, f"{k['kimlik']}:{surum}")), surum=surum)
            for k in kayitlari_hazirla(belge, parcalar, erisim)]


def surumu_uygula(indeks, belge, surum, parcalar, araya=lambda: None):
    for kayit in surumlu_kayitlar(belge, surum, parcalar):
        indeks.yaz(kayit)
    araya()
    aktif[belge] = surum
    for kimlik in belge_kimlikleri(indeks, belge):
        if indeks.kayitlar[kimlik]["surum"] != surum:
            indeks.sil(kimlik)


indeks = OyuncakIndeks()
surumu_uygula(indeks, "uzaktan.md", 1, eski)
surumu_uygula(indeks, "uzaktan.md", 2, yeni,
              araya=lambda: print("arada gelen sorgu:",
                                  indeks.metin(indeks.sozcuk_ara(soru, k=2, filtre=gorunur))))
print("sonunda          :", indeks.metin(indeks.sozcuk_ara(soru, k=2, filtre=gorunur)))
print("parça sayısı     :", len(indeks.kayitlar), "| aktif sürüm:", aktif["uzaktan.md"])
```

```text
arada gelen sorgu: ['Haftada iki gün uzaktan çalışılabilir.']
sonunda          : ['Haftada üç gün uzaktan çalışılabilir.']
parça sayısı     : 2 | aktif sürüm: 2
```

Arada gelen sorgu yalnızca eski sürümü, sonraki sorgu yalnızca yeni sürümü gördü. Her an tam olarak bir sürüm görünür. Kodun üç ayrıntısı önemlidir:

- **Kimlik sürümü de içerir.** `surumlu_kayitlar`, içerik kimliğini sürüm numarasıyla bir kez daha `uuid5`'ten geçirir. Böylece iki sürümde aynı kalan "Günler yöneticiyle planlanır." cümlesi de iki ayrı kayıt olur; v2'yi yazmak, hala görünür olması gereken v1 kaydının üzerine yazmaz. Bedeli, değişmeyen parçaların da yeniden gömülmesidir. `(model, metin özeti)` anahtarlı bir gömme önbelleği bu bedeli kaldırır.
- **Geçiş anı, işaretçinin değiştiği andır.** `aktif[belge] = surum` tek bir yazmadır. Yarıda kalan bir güncelleme yeni parçaları gizli olarak bırakır; kullanıcı eski sürümü görmeye devam eder ve bir sonraki deneme işi tamamlar.
- **Eski sürüm sonra silinir.** Silme artık aramayı etkilemez, çünkü eski parçalar işaretçi değiştiği anda görünmez olmuştur.

Gerçek bir sistemde işaretçi genellikle uygulamanın kendi veritabanındaki küçük bir tablodadır. Vektör veritabanının filtresi bu tabloyu göremediği için getirilen parçalar sorgudan sonra işaretçiyle süzülür. Bu süzme ilk k sonucun bir kısmını eleyebilir; k'dan biraz fazlasını isteyin. İşaretçiyi parçaların yüküne bir alan olarak yazmak da mümkündür, ama o zaman çevirme, belgenin bütün parçalarında bir yük güncellemesi olur ve tek bir yazma olmaktan çıkar.

<RagDocumentUpdatesStrategiesDiagram />

Eski sürümleri silmek yerine saklamak da bir seçenektir. "Geçen yıl uzaktan çalışma kuralı neydi?" gibi soruları cevaplamak istiyorsanız eski sürümler geçerlilik tarihleriyle indekste kalır ve getirme sorgunun tarihine göre sürüm seçer ([Belge sürümleme](./document-versioning), [Zamana duyarlı RAG](./temporal-rag)).

## Sıra dışı gelen olaylar

Güncellemeler çoğu zaman bir kuyruktan gelir: kaynak sistem "belge değişti" olayı yayımlar, bir ya da birkaç indeksleyici bu olayları işler. Kuyruklar sırayı her zaman korumaz: başarısız bir olay yeniden denenir, iki indeksleyici paralel çalışır, bir ağ gecikmesi araya girer. Belgenin v3'ü v4'ünden sonra gelebilir.

Son geleni yazan bir indeksleyici bu durumda v4'ü yazar, sonra gecikmiş v3'ü yazar ve indeks eski içeriğe döner. Belge bir daha değişene kadar da orada kalır; hiçbir hata oluşmaz. Çözüm, her olayın kaynaktaki sürümünü taşıması ve indeksleyicinin bir belgeyi yalnızca indekstekinden daha yeni bir sürümle güncellemesidir. Buna karşılaştır ve yaz (**compare-and-set**) denir.

```python
kaynak_surumu = {"uzaktan.md": 2}


def olay_isle(belge, surum, parcalar):
    if surum <= kaynak_surumu.get(belge, 0):
        return f"v{surum} atlandı: indekste v{kaynak_surumu[belge]} var"
    surumu_uygula(indeks, belge, surum, parcalar)
    kaynak_surumu[belge] = surum
    return f"v{surum} uygulandı"


olaylar = [
    ("uzaktan.md", 4, ["Haftada dört gün uzaktan çalışılabilir."]),
    ("uzaktan.md", 3, ["Haftada üç gün uzaktan çalışılabilir.",
                       "Cuma günü ofiste olunur."]),
]
for belge, surum, parcalar in olaylar:
    print(olay_isle(belge, surum, parcalar))
print(indeks.metin(indeks.sozcuk_ara(soru, k=2, filtre=gorunur)))
```

```text
v4 uygulandı
v3 atlandı: indekste v4 var
['Haftada dört gün uzaktan çalışılabilir.']
```

`kaynak_surumu`, her belgenin indekse yazılmış son kaynak sürümünü tutar; gerçek bir hatta kayıt defterinin bir alanıdır. v4 uygulandı, gecikmiş v3 atlandı ve indeks v4'te kaldı.

<RagDocumentUpdatesOrderDiagram />

Sürüm numarası kaynaktan gelmelidir: belge sisteminin revizyon numarası, veritabanı satırının sürüm sayacı ya da sıralanabilir bir değiştirilme zamanı. Olayın indeksleyiciye ulaştığı an sürüm olarak kullanılamaz, çünkü sorun tam da varış sırasının yanlış olmasıdır.

Oyuncak kodda kontrol ve yazma tek bir süreçte arka arkaya çalışıyor. Birden çok indeksleyici varsa, iki indeksleyici aynı anda "indekste v2 var" diye okuyup v3 ve v4'ü aynı anda yazabilir. Kontrol ile yazmanın bölünmez olması gerekir: belge başına bir kilit alın, aynı belgenin olaylarını hep aynı işçiye yönlendirin ya da defterdeki sürümü veritabanının koşullu güncellemesiyle değiştirin (örneğin SQL'de yalnızca `surum < :yeni_surum` olan satırı güncelleyen bir `UPDATE`).

Silme olayları da aynı kurala uyar. Belge v5'te silindiyse ve ardından gecikmiş bir v4 güncellemesi gelirse, indeksleyici belgeyi geri getirmemelidir. Bunun için silinen belgenin son sürümü defterde bir mezar taşı kaydı olarak kalır ([Belge silme](./document-deletion)).

## Hazır sistemlerde koşullu güncelleme

Qdrant'ın belgelerine göre (Aralık 2026), v1.16.0'dan beri nokta ekleme, vektör güncelleme, yük güncelleme ve silme dahil bütün güncelleme işlemleri filtreye dayalı ön koşullar alabilir. Belgeler bunu dağıtık sistemlerde iyimser eşzamanlılık denetimi (**optimistic concurrency control**) için önerir ve yüke her güncellemede artırılan bir sürüm sayacı eklemeyi örnek verir. Belgelerdeki Python örneği, kayıttaki `version` alanı 2 ise noktayı `version: 3` ile yazar:

```python
client.upsert(
    collection_name="{collection_name}",
    points=[
        models.PointStruct(
            id=1,
            vector=[0.05, 0.61, 0.76, 0.74],
            payload={"city": "Berlin", "price": 1.99, "version": 3},
        ),
    ],
    update_filter=models.Filter(
        must=[
            models.FieldCondition(key="version", match=models.MatchValue(value=2)),
        ],
    ),
)
```

Örnek belgelerden alındı ve bu sayfada çalıştırılmadı. Belgelerdeki iki not önemlidir:

- Var olmayan bir nokta için koşullu güncelleme, varsayılan olarak sıradan bir ekle-ya-da-güncelle gibi davranır ve noktayı filtreye bakmadan ekler.
- v1.17.0'da eklenen `update_mode` parametresi bunu değiştirir: `upsert` (varsayılan) yoksa ekler, varsa günceller; `insert_only` yalnızca yoksa ekler; `update_only` yalnızca varsa günceller.

Bu koşullar tek tek noktalar içindir. Bir RAG belgesi birçok parçadır ve yeni sürümün parça kimlikleri eskisinden farklıdır; nokta düzeyindeki bir koşul, belgenin bütün parçalarını birlikte değiştirmeyi garanti etmez. Belgeler, birden çok işlemi bir istekte gönderen toplu güncellemelerin (v1.5.0'dan beri) sırayla çalıştırıldığını söyler; bu sayfa için okuduğumuz kısımda bunların bölünmez olduğuna dair bir ifade yoktur. Belge düzeyinde bütünlük için yukarıdaki sürüm çevirmeyi ve defterdeki karşılaştır ve yaz kontrolünü kullanın.

## Güncellemenin dokunduğu diğer yapılar

Belgenin parçaları indekste değişti diye iş bitmez. Eski içeriğe bağlı başka yapılar da vardır:

- **Cevap önbelleği:** Eski sürüme dayanan cevaplar önbellekte durabilir. Belge kimliğine göre geçersiz kılın; bunun için önbellekteki her cevabın hangi belgelere dayandığını kaydedin ([RAG'de önbellekleme](./rag-caching)).
- **Bağlamsal önekler:** [Bağlamsal parçalamada](./contextual-chunking) her parçanın bağlam cümlesi bütün belgeye bakılarak yazılır. Belgenin bir yerindeki değişiklik başka parçaların bağlamını da eskitebilir; değişen belgenin bütün bağlamlarını yeniden üretin.
- **Ebeveyn parçalar ve özetler:** [Ebeveyn-çocuk parçalamada](./parent-child-chunking) ebeveyn, çocuk parçayı içeren daha büyük metindir; [RAPTOR](./raptor) gibi yapılarda üst düğümler alt parçaların özetidir. Bir parça değişince ebeveynini ve yoldaki bütün özetleri de yeniden üretin; yoksa getirici yeni çocuğu bulur ama LLM'e eski ebeveyn metni ya da eski özet gider.
- **Komşu parçalar:** Getirme sırasında komşu parçaları da ekleyen bir hat, sıra numaralarının yeni sürümde değiştiğini bilmelidir. Komşuları her zaman aynı sürümden alın.

## Tuzaklar ve güvenlik

::: warning Belge kimliği olmayan parçalar
Parçalar belge kimliği taşımıyorsa ve kayıt defteri de yoksa, bir belgenin eski parçalarını bulmanın tek yolu bütün indeksi taramaktır. Her parçaya belge kimliğini yazın ve belge kimliği alanını vektör veritabanında indeksleyin; bu alanla filtreleme ve silme hızlı olmalıdır.
:::

::: warning Güncellemeyi tek indekse uygulamak
Vektör indeksi güncellenip anahtar sözcük indeksi unutulursa, BM25 eski cümleyi, vektör araması yeni cümleyi getirir ve hibrit birleştirme ikisini birden bağlama koyar. Güncelleme ve silme fonksiyonları her zaman iki indekse birden yazmalı; hattın sonundaki tutarlılık denetimi iki indeksin kimlik kümelerini karşılaştırmalıdır ([Belge indeksleme](./document-indexing)).
:::

::: warning Gömme sırasında açık kalan pencere
"Önce ekle, sonra sil" yolunda pencerenin uzunluğu, yeni parçaları gömmenin ve yazmanın süresidir. Gömme bir sağlayıcının hız sınırına takılırsa pencere dakikalara uzar. Vektörleri önce hesaplayın, yazma ve silmeyi vektörler hazır olduktan sonra arka arkaya yapın.
:::

::: danger Erişimi daraltan güncelleme hemen uygulanmalı
Bir belgenin metni değişmeden erişimi daraltılabilir: herkese açık bir belge yalnızca İK'ya açılır ya da bir müşterinin sözleşmesi başka bir kiracıdan çıkarılır. Bu güncelleme, yeniden gömme kuyruğunun arkasında beklerse belge o süre boyunca yetkisiz kullanıcıların sorularına kaynak olmaya devam eder.

Düzeltme: Erişim değişikliklerini içerik değişikliklerinden ayrı ve öncelikli işleyin. Belgenin bütün parçalarının erişim alanını yeniden gömmeden, tek bir filtreli yük güncellemesiyle değiştirin ([Artımlı indeksleme](./incremental-indexing)). Aynı anda belgeye dayanan önbellekli cevapları silin. Hassas sistemlerde getirilen her parçanın erişimini sorgu anında kaynak sistemden ya da yetki servisinden yeniden doğrulayın; indeks her zaman kaynaktan biraz geride olabilir ([Çok kiracılı RAG](./multi-tenant-rag)).
:::

::: danger Belge kimliği kiracılar arasında çakışmasın
Belge kimliği yalnızca dosya adıysa (`izin.md`), iki farklı kiracının aynı adlı belgeleri aynı kimliği alır. Bir kiracının belgesini güncelleyen kod "belgenin eski parçalarını sil" adımında öteki kiracının parçalarını da siler ya da onların üzerine yazar. Kiracıyı ve kaynak sistemi belge kimliğine katın (`kiraci-42/ik-portali/izin.md`) ve güncelleme ile silme sorgularında belge kimliğinin yanında kiracı filtresini de zorunlu tutun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Belge güncelleme | Document update | Değişen bir belgenin indeksteki parça kümesini yenisiyle değiştirmek. |
| Bayat parça | Stale chunk | Belgenin artık var olmayan bir sürümünden indekste kalan parça. |
| İşlem | Transaction | Birden çok değişikliği ya hep birlikte ya da hiç uygulamayan veritabanı birimi. |
| Sürüm çevirme | Version flip | Yeni parçaları gizli yazıp aktif sürüm işaretçisini değiştirerek görünür yapmak. |
| Aktif sürüm işaretçisi | Active version pointer | Her belge için getirmede görünür olan sürümü tutan değer. |
| Karşılaştır ve yaz | Compare-and-set | Yazmayı yalnızca saklanan değer beklenen koşulu sağlıyorsa yapmak. |
| İyimser eşzamanlılık denetimi | Optimistic concurrency control | Kilit almadan yazıp, araya başka bir yazma girdiyse yazmayı reddetmek. |
| Sıra dışı teslim | Out-of-order delivery | Kuyruktaki olayların yayımlanma sırasından farklı sırada gelmesi. |
| Mezar taşı | Tombstone | Silinen bir kaydın silindiğini ve son sürümünü hatırlatan işaret. |

## Özet

::: tip Özet
- Bir belgeyi güncellemek, parça kümesini değiştirmektir: yeni parçalar yazılır, eski kümede olup yeni kümede olmayanlar silinir. Yalnızca eklemek bayat parça bırakır; örnekte iki parçalık belge 3 kayıtla temsil edildi ve çelişen iki cümle birlikte getirildi.
- Önce silmek belgeyi bir süre aramadan düşürür; önce eklemek bir süre iki sürümü birden gösterir. Transaction destekleyen bir veritabanında pencere oluşmaz.
- Sürüm çevirme, yeni parçaları gizli yazıp aktif sürüm işaretçisini değiştirerek her an tam olarak bir sürümün görünmesini sağlar.
- Kuyruklar sırayı korumayabilir. Her olay kaynaktaki sürümü taşımalı ve indeksleyici yalnızca daha yeni sürümü yazmalıdır; kontrol ile yazma bölünmez olmalıdır.
- Qdrant (Aralık 2026) v1.16.0'dan beri koşullu güncellemeler, v1.17.0'dan beri `update_mode` sunar; bunlar nokta düzeyindedir, belge düzeyindeki bütünlüğü kendiniz kurarsınız.
- Güncelleme cevap önbelleğini, bağlamsal önekleri ve üst düzey özetleri de etkiler.
- Erişimi daraltan güncellemeleri öncelikli ve yeniden gömmeden uygulayın; belge kimliğine kiracıyı katın.
:::

## Kaynaklar

- [Qdrant belgeleri: Points](https://qdrant.tech/documentation/manage-data/points/)
