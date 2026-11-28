---
title: Belge indeksleme (Document Indexing)
description: Veri alımının son adımı olarak parçaları, vektörleri ve üst veriyi vektör indeksine ve anahtar sözcük indeksine yazmak, parça kaydının alanları, konum ve içerik tabanlı kimliklerin karşılaştırılması ve uuid5 ile kararlı parça kimlikleri, standart kütüphaneyle iki indeksli oyuncak bir indeks, eşgüçlü yazma, yarıda kalan yazmalar ve tutarlılık denetimi, Qdrant'tan tarihli örnekler, tuzaklar ve indeksin güvenliği.
---

# Belge indeksleme (Document Indexing)

Belgeleri yüklediniz, temizlediniz, parçalara böldünüz ve her parçaya üst veri eklediniz. Bunların hiçbiri, parçalar aranabilir bir yere yazılana kadar getiriciye görünmez. Belge indeksleme, veri alımının bu son adımıdır: her parçanın metni, vektörü ve üst verisi, sorgu geldiğinde hızla bulunabilecek indekslere yazılır. Bu sayfada bir parça kaydında neler bulunduğunu, parçalara neden kararlı kimlikler verilmesi gerektiğini ve yazma işleminin yarıda kaldığında ne olduğunu, sonraki dört sayfada da kullanacağımız oyuncak bir indeksle göreceksiniz.

::: info Bu konuda
- İndekse ne yazılır? Parça kaydının alanları
- İki indeks, tek parça kümesi
- Kararlı parça kimlikleri
- Oyuncak bir indeks: vektör ve anahtar sözcük tarafı
- Yarıda kalan yazma ve yeniden deneme
- Hazır sistemlerde kimlik ve ekle-ya-da-güncelle
- Tuzaklar ve güvenlik
:::

## İndekse ne yazılır?

Bölüm 16'da vektör indekslerinin içini gördünüz: HNSW gibi yapıların vektörleri nasıl düzenlediğini ([Vektör indeksleme](../16-embeddings-and-vector-databases/vector-indexing)) ve vektörlerin bellekte ve diskte nasıl saklandığını ([Vektör depolama](../16-embeddings-and-vector-databases/vector-storage)). Bu sayfa o yapıların **içine ne yazdığımızla** ilgilenir.

Bir RAG indeksindeki her kayıt bir parçadır ve yalnızca bir vektörden ibaret değildir:

| Alan | Örnek | Ne işe yarar? |
| --- | --- | --- |
| Parça kimliği | `7e7e69a3-…` | Kaydı güncellemek, silmek, atıf ve değerlendirme etiketlerinde göstermek |
| Belge kimliği | `izin.md` | Bir belgenin bütün parçalarını bulmak; güncelleme ve silme |
| Sıra ve bölüm yolu | `2`, `İzin Politikası > 2. Hastalık izni` | Komşu parçaları getirmek, bağlamı belge sırasına dizmek ([Hiyerarşik parçalama](./hierarchical-chunking)) |
| Metin | `Hastalık izninde rapor zorunludur.` | LLM'e verilecek ve kullanıcıya gösterilecek içerik |
| Vektör | 768 ya da 1024 sayı | Anlamsal arama |
| Model ve hat sürümü | `oyuncak-v1`, `parcalayici-1` | Sorgunun aynı modelle gömüldüğünü denetlemek, yeniden indekslemeyi planlamak |
| İçerik özeti | `sha256(metin)` | Değişikliği bulmak ([Artımlı indeksleme](./incremental-indexing)) |
| Erişim ve kiracı | `tum-calisanlar`, `kiraci-42` | Getirme sırasında yetki filtresi ([Çok kiracılı RAG](./multi-tenant-rag)) |
| Tarih, kaynak, dil | `2026-11-30`, `ik-portali`, `tr` | Filtreler ve güncellik ([RAG'de üst veri filtreleme](./metadata-filtering)) |

Bu alanların çoğu önceki adımlarda üretildi ([Belge üst verisi](./document-metadata)). İndeksleme adımının işi, onları tutarlı biçimde ve doğru kimlikle yazmaktır. Bir de "özgün metni ve modeli mutlaka saklayın" kuralı vardır: vektörden metni geri üretemezsiniz, model değiştiğinde de bütün parçaları özgün metinlerinden yeniden gömmeniz gerekir ([Yeniden indeksleme](./re-indexing)).

## İki indeks, tek parça kümesi

Çoğu RAG hattı iki tür indeks kullanır:

- **Vektör indeksi:** Parçanın vektörünü saklar ve anlamca yakın parçaları bulur ([RAG'de yoğun getirme](./dense-retrieval)).
- **Anahtar sözcük indeksi:** Her sözcükten o sözcüğü içeren parçalara giden bir ters indeks (**inverted index**) tutar ve BM25 gibi puanlarla sıralar ([Tam metin araması](../16-embeddings-and-vector-databases/full-text-search), [RAG'de seyrek getirme](./sparse-retrieval)).

İki indeks ayrı sistemlerde de durabilir (bir vektör veritabanı ve bir arama motoru), aynı sistemin iki parçası da olabilir. Hangisi olursa olsun, iki indeksin **aynı parça kümesini aynı kimliklerle** içermesi gerekir. [Hibrit getirme](./hybrid-retrieval), iki listeyi parça kimliği üzerinden birleştirir. Bir parça yalnızca bir indekste varsa ya da iki indekste farklı kimlikle duruyorsa, birleştirme onu iki ayrı parça sanar ya da yalnızca bir getiricinin oyuyla sıralar.

<RagDocumentIndexingFlowDiagram />

::: tip Akılda tutun
İndeks yalnızca vektör deposu değildir: her parça kaydı kimliğini, belge kimliğini, metnini, vektörünü, model ve hat sürümünü ve filtre alanlarını birlikte taşır. Vektör indeksi ile anahtar sözcük indeksi aynı parça kümesini aynı kimliklerle içermelidir.
:::

## Kararlı parça kimlikleri

Parça kimliği, indeksteki her işlemin anahtarıdır. Aynı parçayı tekrar yazdığınızda yeni bir kayıt mı oluşacağını yoksa eskisinin mi güncelleneceğini kimlik belirler. Üç yaygın seçenek vardır:

1. **Rastgele kimlik** (`uuid4`): Her yazmada yeni bir kimlik üretilir. Hattı ikinci kez çalıştırdığınızda her parça bir kez daha eklenir ve indeks kopyalarla dolar.
2. **Konum kimliği** (`izin.md#2`): Belge kimliği ve parçanın sırası. Hattı tekrar çalıştırmak kopya üretmez, ama belgenin başına bir paragraf eklenince bütün sıralar kayar: `izin.md#2` artık başka bir metni gösterir.
3. **İçerik kimliği:** Belge kimliği ve parça metninin özetinden üretilir. Metin değişmedikçe kimlik değişmez; metin değişince yeni kimlik alır.

Özet (**hash**), bir metni sabit uzunlukta bir parmak izine çeviren fonksiyondur. Aynı metin her zaman aynı özeti verir; metin tek bir harf değişince özet tamamen değişir. Python'un `hashlib.sha256` fonksiyonu bunu yapar. `uuid.uuid5` ise bir ad alanı (**namespace**) UUID'si ile bir adı birleştirip, Python belgelerinin ifadesiyle "SHA-1 özetine dayanan" bir UUID üretir. Aynı ad her zaman aynı UUID'yi verir. Bu, bazı vektör veritabanlarının kimlik olarak UUID ya da tam sayı istemesi nedeniyle kullanışlıdır.

Aşağıdaki kod, belgenin başına bir paragraf eklendiğinde konum kimliklerinin ve içerik kimliklerinin nasıl davrandığını karşılaştırıyor. Aynı belgede aynı metin iki kez geçebilir (örneğin her bölümün sonundaki bir uyarı); `tekrar` sayacı bu iki parçaya ayrı kimlik verir.

```python
import hashlib
import uuid

AD_ALANI = uuid.UUID("2f6b1d2c-6f0e-4c1e-9a43-5b7d0c9e8a11")


def ozet(metin):
    return hashlib.sha256(metin.encode("utf-8")).hexdigest()


def konum_kimlikleri(belge, parcalar):
    return [f"{belge}#{sira}" for sira in range(len(parcalar))]


def icerik_kimlikleri(belge, parcalar):
    kimlikler, gorulen = [], {}
    for metin in parcalar:
        tekrar = gorulen.get(metin, 0)
        gorulen[metin] = tekrar + 1
        kimlikler.append(str(uuid.uuid5(AD_ALANI, f"{belge}:{ozet(metin)}:{tekrar}")))
    return kimlikler


eski = ["Yıllık izin 14 gündür.", "İzin devredilebilir.", "Rapor zorunludur."]
yeni = ["Bu politika 2026'da güncellendi."] + eski

for ad, uret in [("konum", konum_kimlikleri), ("içerik", icerik_kimlikleri)]:
    once = dict(zip(uret("izin.md", eski), eski))
    sonra = dict(zip(uret("izin.md", yeni), yeni))
    ayni = sum(1 for k, m in sonra.items() if once.get(k) == m)
    anlami_degisen = sum(1 for k, m in sonra.items() if k in once and once[k] != m)
    print(f"{ad:7} aynı kalan={ayni}  anlamı değişen={anlami_degisen}  "
          f"yeni={len(set(sonra) - set(once))}")

print(icerik_kimlikleri("izin.md", eski)[0])
print(icerik_kimlikleri("izin.md", eski)[0])
```

```text
konum   aynı kalan=0  anlamı değişen=3  yeni=1
içerik  aynı kalan=3  anlamı değişen=0  yeni=1
7e7e69a3-fac3-5d65-9486-28491a3befe1
7e7e69a3-fac3-5d65-9486-28491a3befe1
```

`AD_ALANI` bu proje için bir kez seçilmiş sabit bir UUID'dir; değiştirirseniz bütün kimlikler değişir. Konum kimliklerinde başa eklenen paragraf `izin.md#0`'ı aldı ve eski üç parçanın kimlikleri birer kaydı. Sonuç: aynı kalan kimlik yok, üç kimlik artık başka bir metni gösteriyor. Bu kimliklere bağlı her şey (eski vektörler, önbellekteki cevapların atıfları, değerlendirme etiketleri) sessizce yanlış metne işaret eder. İçerik kimliklerinde ise eski üç parça kimliklerini korudu, yalnızca yeni paragraf yeni bir kimlik aldı. Son iki satır aynı girdinin her çalıştırmada aynı UUID'yi verdiğini gösteriyor.

İçerik kimliğinin bir bedeli vardır: bir parçanın metni tek bir harf değişince kimliği de değişir ve eski kimlik indekste kalır. Bu eski kayıtları bulup silmek, [Artımlı indeksleme](./incremental-indexing) ve [Belge güncelleme](./document-updates) sayfalarının konusudur.

<RagDocumentIndexingIdsDiagram />

::: tip Akılda tutun
Parça kimliğini rastgele üretmeyin ve parçanın sırasına bağlamayın. Belge kimliğinden ve parça metninin özetinden üretilen bir kimlik, hattı tekrar çalıştırdığınızda aynı kalır ve araya eklenen bir paragraftan etkilenmez.
:::

## Oyuncak bir indeks

Sonraki dört sayfada (artımlı indeksleme, yeniden indeksleme, güncelleme ve silme) aynı indeksi kullanacağız. Aşağıdaki kod bu indeksi ve yardımcı fonksiyonlarını tanımlıyor; o sayfalardaki kodları çalıştırmak için önce bu kodu aynı dosyaya koyun.

Gerçek bir gömme modeli yerine `oyuncak_gomme` kullanılıyor: her sözcüğü, model adıyla birlikte özetleyip 64 kutudan birine atıyor ve kutulardaki sayıları birim uzunluğa getiriyor. Buna özellik özetleme (**feature hashing**) denir. Ortak sözcükleri çok olan metinler birbirine yakın düşer; anlamı anlamaz. Model adı özete karıştığı için `oyuncak-v1` ve `oyuncak-v2` iki ayrı "model" gibi davranır: aynı sözcüğü farklı kutulara atarlar. Bunu [Yeniden indeksleme](./re-indexing) sayfasında kullanacağız.

```python
import hashlib
import math
import re
import uuid
from collections import Counter

AD_ALANI = uuid.UUID("2f6b1d2c-6f0e-4c1e-9a43-5b7d0c9e8a11")
BOYUT = 64
GOMME_CAGRISI = Counter()


def ozet(metin):
    return hashlib.sha256(metin.encode("utf-8")).hexdigest()


def sozcukler(metin):
    return re.findall(r"\w+", metin.replace("I", "ı").replace("İ", "i").lower())


def oyuncak_gomme(metin, model):
    v = [0.0] * BOYUT
    for s in sozcukler(metin):
        v[int(ozet(f"{model}:{s}"), 16) % BOYUT] += 1.0
    uzunluk = math.sqrt(sum(x * x for x in v)) or 1.0
    return [x / uzunluk for x in v]


def parca_kimligi(belge, metin, tekrar):
    return str(uuid.uuid5(AD_ALANI, f"{belge}:{ozet(metin)}:{tekrar}"))


def kayitlari_hazirla(belge, parcalar, ust_veri):
    kayitlar, gorulen = [], {}
    for sira, metin in enumerate(parcalar):
        tekrar = gorulen.get(metin, 0)
        gorulen[metin] = tekrar + 1
        kayitlar.append({"kimlik": parca_kimligi(belge, metin, tekrar), "belge": belge,
                         "sira": sira, "metin": metin, **ust_veri})
    return kayitlar


class OyuncakIndeks:
    def __init__(self, model="oyuncak-v1"):
        self.model = model
        self.kayitlar = {}
        self.vektorler = {}
        self.metinler = {}
        self.ters = {}

    def vektore_yaz(self, kayit):
        GOMME_CAGRISI[self.model] += 1
        self.kayitlar[kayit["kimlik"]] = kayit
        self.vektorler[kayit["kimlik"]] = oyuncak_gomme(kayit["metin"], self.model)

    def sozcuge_yaz(self, kayit):
        self._sozcukten_sil(kayit["kimlik"])
        self.kayitlar[kayit["kimlik"]] = kayit
        self.metinler[kayit["kimlik"]] = kayit["metin"]
        for s in set(sozcukler(kayit["metin"])):
            self.ters.setdefault(s, set()).add(kayit["kimlik"])

    def yaz(self, kayit):
        self.vektore_yaz(kayit)
        self.sozcuge_yaz(kayit)

    def ust_veriyi_guncelle(self, kayit):
        self.kayitlar[kayit["kimlik"]] = kayit

    def sil(self, kimlik):
        self.kayitlar.pop(kimlik, None)
        self.vektorler.pop(kimlik, None)
        self._sozcukten_sil(kimlik)

    def _sozcukten_sil(self, kimlik):
        metin = self.metinler.pop(kimlik, None)
        if metin is not None:
            for s in set(sozcukler(metin)):
                self.ters[s].discard(kimlik)

    def vektor_ara(self, sorgu, k=3, filtre=lambda kayit: True):
        q = oyuncak_gomme(sorgu, self.model)
        puanlar = [(round(sum(a * b for a, b in zip(q, v)), 3), kimlik)
                   for kimlik, v in self.vektorler.items() if filtre(self.kayitlar[kimlik])]
        return sorted(puanlar, reverse=True)[:k]

    def sozcuk_ara(self, sorgu, k=3, filtre=lambda kayit: True):
        sayac = Counter()
        for s in set(sozcukler(sorgu)):
            for kimlik in self.ters.get(s, ()):
                if filtre(self.kayitlar[kimlik]):
                    sayac[kimlik] += 1
        return sorted(((n, kimlik) for kimlik, n in sayac.items()), reverse=True)[:k]

    def tutarlilik_denetimi(self):
        return {"yalnız vektörde": len(set(self.vektorler) - set(self.metinler)),
                "yalnız sözcükte": len(set(self.metinler) - set(self.vektorler))}

    def metin(self, sonuclar):
        return [self.kayitlar[kimlik]["metin"] for _, kimlik in sonuclar]
```

Sınıfın parçaları:

- `kayitlar` her parçanın kaydını (metin ve üst veri) tutar; vektör veritabanlarının **payload** dediği şeydir. `vektorler` vektör indeksidir (burada düz bir sözlük; gerçek sistemlerde bir ANN indeksi). `metinler` ve `ters`, anahtar sözcük indeksidir: `ters` her sözcükten o sözcüğü içeren kimliklere gider.
- `vektore_yaz` ve `sozcuge_yaz` iki indekse ayrı ayrı yazar; `yaz` ikisini sırayla çağırır. Gerçek hatlarda bu iki yazma çoğu zaman iki ayrı sisteme yapılan iki ağ çağrısıdır. `GOMME_CAGRISI`, her modelin kaç kez çalıştırıldığını sayar; gömme, indekslemenin en pahalı adımıdır.
- `sozcuge_yaz` önce eski kaydın sözcüklerini ters indeksten çıkarır. Böylece aynı kimlikle tekrar yazmak eski sözcükleri geride bırakmaz.
- `ust_veriyi_guncelle` vektöre dokunmadan yalnızca kaydı değiştirir. Erişim bilgisi gibi alanlar değiştiğinde parçayı yeniden gömmek gerekmez.
- `vektor_ara` nokta çarpımıyla, `sozcuk_ara` sorgunun kaç sözcüğünün parçada geçtiğini sayarak puanlar. İkisi de bir `filtre` fonksiyonu alır; filtre, puanlamadan önce her kaydın üst verisine uygulanır.
- `tutarlilik_denetimi`, yalnızca bir indekste bulunan kimlikleri sayar.

Şimdi iki küçük belgeyi bu indekse iki kez yazalım. Bu kod önceki kodun devamıdır.

```python
belgeler = {
    "izin.md": ["Yıllık izin kıdeme göre 14 ile 26 gün arasındadır.",
                "Kullanılmayan izin bir sonraki yıla devredilebilir.",
                "Hastalık izninde doktor raporu zorunludur."],
    "uzaktan.md": ["Çalışanlar haftada iki gün uzaktan çalışabilir.",
                   "Uzaktan çalışma günleri yöneticiyle planlanır."],
}
ust_veri = {"kaynak": "ik-portali", "erisim": "tum-calisanlar"}

indeks = OyuncakIndeks()
for tur in range(2):
    for belge, parcalar in belgeler.items():
        for kayit in kayitlari_hazirla(belge, parcalar, ust_veri):
            indeks.yaz(kayit)
    print(f"{tur + 1}. çalıştırma: {len(indeks.kayitlar)} parça, "
          f"{GOMME_CAGRISI['oyuncak-v1']} gömme çağrısı")

print(indeks.metin(indeks.vektor_ara("haftada kaç gün uzaktan çalışılır", k=1)))
print(indeks.metin(indeks.sozcuk_ara("doktor raporu", k=1)))
print(indeks.tutarlilik_denetimi())
```

```text
1. çalıştırma: 5 parça, 5 gömme çağrısı
2. çalıştırma: 5 parça, 10 gömme çağrısı
['Çalışanlar haftada iki gün uzaktan çalışabilir.']
['Hastalık izninde doktor raporu zorunludur.']
{'yalnız vektörde': 0, 'yalnız sözcükte': 0}
```

İkinci çalıştırmadan sonra indekste hala 5 parça var: kimlikler içerikten üretildiği için aynı parçalar aynı kayıtların üzerine yazıldı. Bu özelliğe eşgüçlülük (**idempotency**) denir: bir işlemi bir kez ya da birçok kez yapmak aynı sonucu verir. Vektör veritabanlarındaki karşılığı ekle-ya-da-güncelle (**upsert**) işlemidir: kimlik yoksa ekler, varsa üzerine yazar.

Ama gömme çağrısı sayısı 10'a çıktı. Hiçbir şey değişmediği halde beş parça yeniden gömüldü. İndeks doğru kaldı, ama boşuna para ve zaman harcandı. Değişmeyen parçaları atlamak [Artımlı indeksleme](./incremental-indexing) sayfasının konusudur. Son üç satır iki aramanın çalıştığını ve iki indeksin aynı kimlik kümesini içerdiğini gösteriyor.

## Yarıda kalan yazma ve yeniden deneme

Gerçek bir hatta yazma işlemi yarıda kalabilir: ağ bağlantısı kopar, veritabanı zaman aşımına uğrar, süreç yeniden başlatılır. Hatların çoğu buna yeniden deneyerek (**retry**) cevap verir. Yeniden denemenin güvenli olup olmadığını kimlikler belirler.

Aşağıdaki kod önceki kodun devamıdır. `toplu_yaz`, ikinci parçanın vektörünü yazdıktan sonra, anahtar sözcük indeksine yazmadan önce çöküyor. Sonra aynı parçalar baştan bir kez daha yazılıyor. Bunu bir kez içerik kimlikleriyle, bir kez de her çağrıda `uuid4` ile rastgele kimlik üreten bir hatla deniyoruz.

```python
def toplu_yaz(indeks, kayitlar, cokme_noktasi=None):
    for i, kayit in enumerate(kayitlar):
        indeks.vektore_yaz(kayit)
        if i == cokme_noktasi:
            raise RuntimeError("bağlantı koptu")
        indeks.sozcuge_yaz(kayit)


def rastgele_kimlikli(kayitlar):
    return [dict(k, kimlik=str(uuid.uuid4())) for k in kayitlar]


kayitlar = kayitlari_hazirla("izin.md", belgeler["izin.md"], ust_veri)
secenekler = [("kararlı", lambda: kayitlar),
              ("rastgele", lambda: rastgele_kimlikli(kayitlar))]
for ad, hazirla in secenekler:
    indeks = OyuncakIndeks()
    try:
        toplu_yaz(indeks, hazirla(), cokme_noktasi=1)
    except RuntimeError as hata:
        print(f"{ad:9} hata: {hata} -> {indeks.tutarlilik_denetimi()}")
    toplu_yaz(indeks, hazirla())
    print(f"{ad:9} yeniden deneme sonrası: {len(indeks.kayitlar)} parça, "
          f"{indeks.tutarlilik_denetimi()}")
```

```text
kararlı   hata: bağlantı koptu -> {'yalnız vektörde': 1, 'yalnız sözcükte': 0}
kararlı   yeniden deneme sonrası: 3 parça, {'yalnız vektörde': 0, 'yalnız sözcükte': 0}
rastgele  hata: bağlantı koptu -> {'yalnız vektörde': 1, 'yalnız sözcükte': 0}
rastgele  yeniden deneme sonrası: 5 parça, {'yalnız vektörde': 1, 'yalnız sözcükte': 0}
```

İki durumda da çökme anında indeks tutarsız: bir parça yalnızca vektör indeksinde var. Vektör aramasıyla bulunabilen ama anahtar sözcük aramasında hiç görünmeyen bir parça, hibrit sıralamayı bozar.

- **Kararlı kimliklerle** yeniden deneme her şeyi düzeltti: 3 parça, iki indeks aynı. Yarıda kalan parça aynı kimlikle tekrar yazıldı ve eksik yarısı tamamlandı.
- **Rastgele kimliklerle** yeniden deneme durumu kötüleştirdi: 3 parçalık belge 5 kayıtla temsil ediliyor. İlk denemede tam yazılan parça ile yarım kalan parça, yeni kimliklerle yazılan kopyalarının yanında kaldı. Yarım kalan kayıt hala yalnızca vektör indeksinde. Bu kopyalar aramada aynı metni iki kez getirir, bağlam bütçesini boşa harcar ve silme sırasında unutulur.

Bu yüzden indeksleme hattının üç kuralı vardır. Kimlikleri kararlı üretin. Her yazmayı ekle-ya-da-güncelle olarak yapın, böylece yeniden deneme her zaman güvenli olur. Hattın sonunda iki indeksin kimlik kümelerini karşılaştıran bir denetim çalıştırın ve farkı yeniden yazın.

::: tip Akılda tutun
Yazma işlemi her an yarıda kalabilir. Kararlı kimlikler ve ekle-ya-da-güncelle ile yeniden deneme her zaman güvenlidir; rastgele kimliklerle her yeniden deneme kopya üretir.
:::

## Hazır sistemlerde kimlik ve ekle-ya-da-güncelle

Vektör veritabanları bu kuralları kendi kavramlarıyla sunar. Örneğin Qdrant'ın belgelerine göre (Aralık 2026):

- Bir noktanın (**point**, Qdrant'ta bir kayıt) kimliği 64 bitlik işaretsiz bir tam sayı ya da bir UUID olabilir; UUID tireli, tiresiz ya da `urn:uuid:` önekli yazılabilir. İçerik kimliğini `uuid5` ile üretmek bu yüzden doğrudan işe yarar.
- Belgeler Qdrant'taki bütün API'lerin, nokta yükleme de dahil, eşgüçlü olduğunu söyler: aynı kimlikle tekrar yüklenen nokta öncekinin üzerine yazılır. Ekle-ya-da-güncelle varsayılan davranıştır.
- Python istemcisi, kimlik verilmezse kimlikleri otomatik olarak rastgele UUID'ler olarak üretir. Yukarıdaki "rastgele" senaryosu, kimlik vermeyi unutan bir hatta kendiliğinden yaşanır.
- Nokta değiştiren işlemler eşzamansızdır ve iki adımda gerçekleşir; işlem önce bir yazma öncesi günlüğe (**write-ahead log**) kaydedilir. `wait` parametresi verilmezse ya da `false` ise gelen cevap, verinin aramada bulunabileceği anlamına gelmez; güncelleme arka planda işlenir. `wait=true` ile cevap geldiğinde vektör aramada hemen bulunur.

Çerçeveler de kayıt defteri tutan indeksleme yardımcıları sunar. LangChain'in `index` fonksiyonu, her belgenin özetini bir kayıt defterinde (**record manager**) saklayarak değişmeyen belgeleri atlar ve eski kayıtları temizler; ayrıntıları [Artımlı indeksleme](./incremental-indexing) sayfasında.

## Tuzaklar ve güvenlik

::: warning Model ve hat sürümünü yazmamak
Bir indeksin hangi gömme modeliyle, hangi parçalama ayarıyla ve hangi bağlam öneki prompt'uyla kurulduğunu her kayda ya da koleksiyonun ayarlarına yazın. Bu bilgi olmadan sorgunun aynı modelle gömüldüğünü denetleyemez, bir değişikliğin yeniden indeksleme gerektirip gerektirmediğine karar veremezsiniz ([Gömme kayması](../16-embeddings-and-vector-databases/embedding-drift)).
:::

::: warning Yazdıktan hemen sonra okumak
Birçok vektör veritabanında yazma ile aramaya yansıma arasında kısa bir gecikme olabilir. "Belgeyi yükle, hemen sor" diye çalışan bir test ya da kullanıcı akışı, yeni parçayı bulamayabilir. Veritabanınızın yazmanın tamamlanmasını bekleme seçeneğini (Qdrant'ta `wait=true`) belgelerinden öğrenin; testlerde ve "yükle ve sor" akışlarında bu seçeneği kullanın.
:::

::: warning Kimlik şemasını sonradan değiştirmek
`AD_ALANI` sabitini, özet fonksiyonunu ya da kimliğe giren alanları değiştirirseniz, bütün parçalar yeni kimlik alır ve eski kayıtlar indekste kopya olarak kalır. LangChain belgeleri de kayıt defterinin anahtar üretme yöntemini değiştirenlerin, kopyalardan kaçınmak için indeksi de yenilemesi gerektiğini belirtir. Kimlik şemasını değiştirmek bir yeniden indekslemedir; öyle planlayın ([Yeniden indeksleme](./re-indexing)).
:::

::: danger Erişim bilgisi indeksleme anında yazılmalı
Getirme sırasındaki yetki filtresi, yalnızca indekste yazan alanlara göre çalışabilir. Bir parça erişim ya da kiracı alanı olmadan indekse girerse, filtre onu "herkese açık" gibi görür ya da hiç filtrelemez; gizli bir belgenin parçası başka bir kullanıcının bağlamına girer. Erişim ve kiracı alanlarını zorunlu tutun: bu alanlar eksik olan bir kaydı yazmayı reddedin, varsayılan değer olarak asla "herkes" kullanmayın ([Çok kiracılı RAG](./multi-tenant-rag)).
:::

::: danger İndeks, verinin bir kopyasıdır
İndeks, belgelerin metnini ve metin hakkında bilgi taşıyan vektörlerini içerir. Kişisel veri içeren bir belgeyi indekslemek, o veriyi yeni bir sisteme kopyalamak demektir. İndeksi kaynak sistem kadar koruyun: erişimini sınırlayın, diskte şifreleyin, yedeklerini ve kopyalarını listeleyin. Bir belge silindiğinde bu kopyaların hepsinden silinmesi gerekir ([Belge silme](./document-deletion)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Belge indeksleme | Document indexing | Parçaları, vektörleri ve üst veriyi aranabilir indekslere yazmak. |
| Ters indeks | Inverted index | Her sözcükten o sözcüğü içeren kayıtlara giden yapı. |
| Parça kimliği | Chunk ID | Bir parçayı indekste tek başına tanımlayan anahtar. |
| Özet | Hash | Bir metni sabit uzunlukta bir parmak izine çeviren fonksiyonun çıktısı. |
| Ad alanı | Namespace | `uuid5`'te kimliklerin üretildiği sabit başlangıç UUID'si. |
| Ekle-ya-da-güncelle | Upsert | Kimlik yoksa ekleyen, varsa üzerine yazan yazma işlemi. |
| Eşgüçlülük | Idempotency | Bir işlemi bir ya da birçok kez yapmanın aynı sonucu vermesi. |
| Yeniden deneme | Retry | Başarısız bir işlemi tekrar çalıştırmak. |
| Özellik özetleme | Feature hashing | Sözcükleri özet değerleriyle sabit sayıda kutuya atarak vektör kurmak. |
| Yük | Payload | Vektör veritabanında bir kaydın vektör dışındaki alanları. |

## Özet

::: tip Özet
- Belge indeksleme, veri alımının son adımıdır: parça kaydı kimliğiyle, belge kimliğiyle, metniyle, vektörüyle, model ve hat sürümüyle ve filtre alanlarıyla birlikte yazılır.
- Vektör indeksi ile anahtar sözcük indeksi aynı parça kümesini aynı kimliklerle içermelidir; hibrit getirme bu kimlikler üzerinden birleştirir.
- Rastgele kimlikler tekrar çalıştırmada kopya, konum kimlikleri araya eklenen paragrafta kayma üretir. Belge kimliği ve içerik özetinden `uuid5` ile üretilen kimlik kararlıdır.
- Kararlı kimlik ve ekle-ya-da-güncelle, yeniden denemeyi güvenli yapar; örnekte rastgele kimliklerle yeniden deneme 3 parçalık belgeyi 5 kayda çıkardı.
- Qdrant (Aralık 2026) tam sayı ya da UUID kimlik kabul eder, aynı kimliği üzerine yazar ve Python istemcisi kimlik verilmezse rastgele UUID üretir.
- Erişim alanlarını indeksleme anında zorunlu tutun ve indeksi verinin korunması gereken bir kopyası olarak ele alın.
:::

## Kaynaklar

- [Qdrant belgeleri: Points](https://qdrant.tech/documentation/manage-data/points/)
- [Python belgeleri: uuid](https://docs.python.org/3/library/uuid.html)
- [Python belgeleri: hashlib](https://docs.python.org/3/library/hashlib.html)
- [LangChain başvuru belgeleri: index fonksiyonu](https://reference.langchain.com/python/langchain-core/indexing/api/index)
