---
title: "RAG'de önbellekleme (RAG Caching)"
description: RAG'de önbellek katmanları; gömme önbelleği, getirme sonucu önbelleği, sağlayıcıda prompt önbelleği ve tarihli Anthropic ve OpenAI bilgileri, prompt düzeninin maliyete etkisi, cevap önbelleği ve benzerlik eşikli anlamsal önbellek, belge değişince geçersiz kılma, bir kullanıcının cevabının başkasına dönmesi ve yetkiye duyarlı önbellek anahtarları, ölçme.
---

# RAG'de önbellekleme (RAG Caching)

Bir RAG sisteminde aynı işler tekrar tekrar yapılır. Aynı parçalar yeniden gömülür, aynı sorgular aynı parçaları getirir, her istekte aynı uzun talimatlar modele gönderilir ve çalışanların yarısı aynı haftada aynı soruyu sorar. Önbellek (**cache**), bir işin sonucunu saklayıp aynı iş yeniden istendiğinde hesaplamadan döndürür; maliyeti ve gecikmeyi düşürür. Ama RAG'de önbelleğin iki bedeli vardır: belge değiştiğinde eski cevabı döndürebilir ve yanlış anahtarla kurulursa bir kullanıcının cevabını başka bir kullanıcıya verebilir. Bu sayfada RAG hattındaki önbellek katmanlarını, her birinin anahtarını, ne zaman geçersiz kılınacağını ve yetkiye duyarlı önbelleği göreceksiniz.

::: info Bu konuda
- RAG hattında önbellek katmanları
- Gömme önbelleği
- Getirme sonucu önbelleği
- Sağlayıcıda prompt önbelleği
- Cevap önbelleği ve anlamsal önbellek
- Geçersiz kılma
- Yetkiye duyarlı anahtarlar
- Ölçmek
:::

## RAG hattında önbellek katmanları

Bir önbellek kaydının iki parçası vardır: anahtar (**key**) ve değer (**value**). Anahtar, "bu iş daha önce yapıldı mı?" sorusunu cevaplar; değer, işin sonucudur. Bir önbelleğin doğruluğu tamamen anahtarına bağlıdır: sonucu etkileyen her şey anahtarda olmalıdır. Anahtarda olmayan bir şey değiştiğinde önbellek, artık doğru olmayan bir sonucu döndürür.

RAG hattında dört yerde önbellek kurulabilir:

<RagRagCachingLayersDiagram />

| Katman | Neyi saklar? | Anahtar | Ne zaman geçersizdir? | Başlıca risk |
| --- | --- | --- | --- | --- |
| Gömme önbelleği | Bir metnin vektörü | Model adı ve sürümü + metin | Model değişince | Yok denecek kadar az |
| Getirme önbelleği | Bir sorgunun getirdiği parça kimlikleri | Sorgu + filtreler + yetki kapsamı + indeks sürümü | İndeks değişince | Eski ya da yetkisiz sonuç |
| Prompt önbelleği | Prompt'un sabit başının işlenmiş hali | Sağlayıcı belirler; önek birebir aynı olmalı | Önek değişince, kısa sürede kendiliğinden | Yanlış düzenle hiç işe yaramaması |
| Cevap önbelleği | Üretilmiş cevap | Yetki kapsamı + soru (tam ya da anlamsal) | Dayandığı belgeler değişince | Eski, yanlış ya da başkasına ait cevap |

Tablonun son sütununa dikkat edin: hattın sonuna yaklaştıkça önbellek daha çok kazandırır ama risk de büyür. Bir gömme önbelleği yanlış bir şey döndüremez, çünkü aynı model aynı metne her zaman aynı vektörü verir. Bir cevap önbelleği ise bütün hattı atlar: getirme, yetki filtresi ve model hiç çalışmaz.

## Gömme önbelleği

Gömme vektörü hesaplamak, RAG'in en sık yapılan işidir. Veri alımında her parça, sorgu anında her soru gömülür. Bir belge güncellendiğinde genellikle parçalarının çoğu değişmez; hepsini yeniden gömmek boşa harcanan bir maliyettir. Gömme önbelleğinin anahtarı, metnin özeti ve modelin adıdır. Model adı anahtarda olmalıdır, çünkü farklı modellerin vektörleri farklı uzaylardadır ve birbirinin yerine kullanılamaz ([Gömme kayması](../16-embeddings-and-vector-databases/embedding-drift)).

Aşağıdaki kodda `sahte_gomme` gerçek bir model değildir, **sahte bir gömme fonksiyonudur**; yalnızca kaç kez çağrıldığını saymak için var. `gom` fonksiyonu önce anahtarı hesaplıyor; anahtar önbellekte yoksa modeli çağırıp sonucu saklıyor.

```python
import hashlib

cagri_sayisi = 0


def sahte_gomme(metin):
    """Sahte gömme modeli: gerçek bir model değil, yalnızca çağrı sayısını görmek için."""
    global cagri_sayisi
    cagri_sayisi += 1
    return [len(metin) % 7, metin.count("a") % 5]


onbellek = {}


def gom(metin, model="gomme-v2"):
    anahtar = hashlib.sha256(f"{model}\x00{metin}".encode()).hexdigest()
    if anahtar not in onbellek:
        onbellek[anahtar] = sahte_gomme(metin)
    return onbellek[anahtar]


# Bir belge yeniden indeksleniyor: 4 parçadan yalnızca biri değişmiş.
eski = ["Giriş bölümü.", "İade 14 gün içinde yapılır.", "Kargo ücretsizdir.", "İletişim bilgileri."]
yeni = ["Giriş bölümü.", "İade 30 gün içinde yapılır.", "Kargo ücretsizdir.", "İletişim bilgileri."]
for parca in eski:
    gom(parca)
print("ilk indeksleme, model çağrısı:", cagri_sayisi)
for parca in yeni:
    gom(parca)
print("güncellemeden sonra toplam   :", cagri_sayisi)
gom("Giriş bölümü.", model="gomme-v3")
print("model değişince              :", cagri_sayisi)
```

```text
ilk indeksleme, model çağrısı: 4
güncellemeden sonra toplam   : 5
model değişince              : 6
```

İlk indeksleme dört çağrı yaptı. Güncellemede dört parçadan yalnızca değişen biri için model çağrıldı; toplam beşe çıktı. Aynı metin farklı bir modelle istendiğinde ise anahtar değiştiği için yeniden hesaplandı. Model adı ile metin arasına konan `\x00` karakteri bir ayraçtır: "ab" + "c" ile "a" + "bc" gibi farklı ikililerin aynı anahtara düşmesini önler. Bu önbelleğin indekslemedeki kullanımı [Artımlı indeksleme](./incremental-indexing), sorgu tarafındaki kullanımı [Sorgu gömme](./query-embedding) konusunda.

## Getirme sonucu önbelleği

Getirme önbelleği, bir sorgunun getirdiği parça kimliklerini saklar. Sık sorulan sorularda vektör aramasını, anahtar sözcük aramasını ve yeniden sıralamayı atlar. Sonucu etkileyen her şey anahtarda olmalıdır:

- **Sorgu:** Küçük harfe çevrilmiş ve boşlukları düzeltilmiş hali; sorgu yeniden yazılıyorsa yeniden yazılmış hali.
- **Filtreler:** Tarih aralığı, kaynak, dil.
- **Yetki kapsamı:** Kiracı ve kullanıcının grupları. Aynı sorgu iki farklı yetkiyle farklı parçalar getirmelidir.
- **İndeks sürümü:** İndekse her yazıldığında artan bir sayı. Anahtarda bu sayı varsa, indeks değiştiği anda bütün eski kayıtlar kendiliğinden kullanılmaz hale gelir; tek tek silmeye gerek kalmaz.

İndeks sürümünü anahtara koymak basit ve güvenlidir, ama sık güncellenen bir indekste önbelleği sürekli boşaltır. Saniyede birçok değişiklik alan bir indekste getirme önbelleği çoğu zaman işe yaramaz; bu durumda daha kısa bir yaşam süresiyle (**time to live**, **TTL**) çalışmak ya da bu katmanı hiç kurmamak daha doğrudur.

## Sağlayıcıda prompt önbelleği

Bir RAG prompt'unun büyük kısmı her istekte aynıdır: sistem talimatları, cevap biçimi, örnekler. Model her istekte bu kısmı yeniden işler. LLM sağlayıcıları bunun için prompt önbelleği (**prompt caching**) sunar: prompt'un başındaki birebir aynı kısmın işlenmiş hali sağlayıcının sunucularında kısa bir süre saklanır ve sonraki isteklerde ucuza ve hızlı okunur. Önbelleğe alınan kısım bağlam penceresinde yer kaplamaya devam eder; yalnızca ücreti ve gecikmeyi değiştirir. Kavramın genel anlatımı [Prompt yapısı](../15-prompt-engineering/prompt-structure) ve [Bağlam uzunluğu](../10-large-language-models/context-length) konularında.

Aşağıdaki bilgiler sağlayıcı belgelerinde Aralık 2026'da yer alan bilgilerdir; sık değişirler, kullanmadan önce güncel belgelere bakın.

- **Anthropic:** Önbellek prompt'un `tools`, `system` ve `messages` sırasındaki önekini, `cache_control` ile işaretlenen bloğa kadar kapsar. En fazla 4 işaret konabilir; istek düzeyinde tek bir `cache_control` ile otomatik önbellekleme de açılabilir. Varsayılan ömür 5 dakikadır ve önbellek her kullanıldığında ücretsiz yenilenir; ek ücretle 1 saatlik ömür seçilebilir. Önbelleğe yazma, temel girdi fiyatının 5 dakikalık önbellek için 1,25 katı, 1 saatlik için 2 katıdır. Önbellekten okuma çoğu model için 0,1 katıdır; belgeler bazı yeni modeller için daha düşük oranlar listeler. Önbelleğe alınabilecek en kısa prompt modele göre 512 ile 4.096 token arasındadır; daha kısa prompt'lar hata vermeden önbelleksiz işlenir. İsabet için önbelleğe alınan kısmın yüzde yüz aynı olması gerekir. Belgelere göre farklı kuruluşlar önbelleği hiçbir zaman paylaşmaz; Claude API'de önbellekler çalışma alanları arasında da ayrıdır.
- **OpenAI:** Prompt önbelleği desteklenen modellerde varsayılan olarak açıktır. GPT-5.6 ve sonrasında önbelleğe alınabilecek en kısa prompt 1.024 token'dır ve varsayılan en kısa ömür 30 dakikadır. Belgeler önbelleklerin kuruluşlar arasında paylaşılmadığını yazar ve sabit talimatların ve ortak başvuru malzemesinin başa konmasını önerir.

RAG için sonuç açıktır: prompt'un sabit kısmı başta, değişen kısmı sonda olmalıdır. Getirilen parçalar her soruda değiştiği için genellikle önbelleğe alınmaz; sabit talimatlar ve örnekler alınır. Aşağıdaki kod üç düzenin girdi maliyetini karşılaştırıyor. Token sayıları ve istek sayısı **varsayımsaldır**; çarpanlar yukarıdaki Anthropic oranlarıdır. Maliyet, temel fiyattan bir girdi token'ının maliyeti 1 sayılarak hesaplanıyor. Bütün isteklerin önbellek ömrü içinde geldiği varsayılıyor.

```python
# Token sayıları ve istek sayısı varsayımsaldır. Çarpanlar Anthropic belgelerinden (Aralık 2026):
# 5 dakikalık önbelleğe yazma temel girdi fiyatının 1,25 katı, önbellekten okuma 0,1 katı.
YAZMA, OKUMA = 1.25, 0.10
talimat, ornekler, parcalar, soru = 2000, 1500, 3000, 30
istek_sayisi = 100


def maliyet(onbellekli_onek, degisken):
    ilk = onbellekli_onek * YAZMA + degisken
    sonrakiler = (istek_sayisi - 1) * (onbellekli_onek * OKUMA + degisken)
    return ilk + sonrakiler


toplam = talimat + ornekler + parcalar + soru
print("önbelleksiz                 :", istek_sayisi * toplam)
print("talimat + örnekler önbellekte:", round(maliyet(talimat + ornekler, parcalar + soru)))
# Yanlış düzen: her istekte değişen bir satır (istek saati) prompt'un en başında.
print("önek her istekte değişiyor  :", round(istek_sayisi * (toplam * YAZMA)))
```

```text
önbelleksiz                 : 653000
talimat + örnekler önbellekte: 342025
önek her istekte değişiyor  : 816250
```

İkinci satırda ilk istek 3.500 token'lık sabit öneki 1,25 katı fiyatla önbelleğe yazdı, sonraki 99 istek aynı öneki 0,1 katına okudu. Toplam girdi maliyeti önbelleksiz duruma göre neredeyse yarıya indi. Kalan maliyetin çoğu, her istekte değişen 3.000 token'lık parçalardan geliyor.

Üçüncü satır bir hatayı gösteriyor. Prompt'un en başına her istekte değişen bir satır (örneğin istek saati) konmuş ve önbellek işareti prompt'un sonunda. Önek hiçbir zaman tekrar etmediği için hiçbir okuma isabet etmez, ama her istek yazma ücreti öder. Sonuç önbelleksiz durumdan %25 daha pahalıdır. Bugünün tarihi gibi değişen bilgileri, sabit kısmın sonuna, parçaların hemen önüne koyun ([Zamana duyarlı RAG](./temporal-rag)).

Anthropic'in Python SDK'sıyla sabit kısmı işaretlemek, belgelerdeki örneğe göre (Aralık 2026) şöyle görünür. `sabit_talimatlar`, `parcalar_metni` ve `soru` sizin değişkenlerinizdir:

```python
response = client.messages.create(
    model="claude-opus-5-5",
    max_tokens=1024,
    system=[
        {
            "type": "text",
            "text": sabit_talimatlar,  # her istekte birebir aynı
            "cache_control": {"type": "ephemeral"},
        },
    ],
    messages=[{"role": "user", "content": parcalar_metni + "\n\nSoru: " + soru}],
)
print(response.usage.cache_read_input_tokens)
```

Cevabın `usage` alanındaki `cache_creation_input_tokens` önbelleğe yazılan, `cache_read_input_tokens` önbellekten okunan token sayısını verir. Önbelleğin gerçekten çalışıp çalışmadığını bu alanları izleyerek anlarsınız. Prompt'u kısaltmak ise başka bir yoldur; [Prompt sıkıştırma](../15-prompt-engineering/prompt-compression) konusunda.

::: tip Akılda tutun
Prompt önbelleği yalnızca birebir aynı önek için çalışır. Sabit talimatları ve örnekleri başa, tarihi ve getirilen parçaları sona koyun; önbelleğin işe yaradığını kullanım alanlarındaki önbellek sayılarından doğrulayın.
:::

## Cevap önbelleği ve anlamsal önbellek

En büyük kazanç cevap önbelleğindedir: isabet olursa getirme de model de çalışmaz. En basit biçimi tam eşleşmedir: soru küçük harfe çevrilip boşlukları düzeltildikten sonra aynıysa saklı cevap döner. Ama kullanıcılar aynı şeyi farklı sözcüklerle sorar. Anlamsal önbellek (**semantic cache**), soruyu bir gömme vektörüne çevirir, önbellekteki en benzer soruyu bulur ve benzerlik bir eşiğin (**threshold**) üstündeyse onun cevabını döndürür.

Eşik, anlamsal önbelleğin en önemli ayarıdır. Aşağıdaki kod sözcük sayımına dayalı basit vektörler ve kosinüs benzerliğiyle küçük bir anlamsal önbellek kuruyor. Kosinüs benzerliği [Kosinüs benzerliği](../16-embeddings-and-vector-databases/cosine-similarity) konusunda anlatıldı. Önbellekte tek bir kayıt var ve aynı üç soru üç farklı eşikle deneniyor.

```python
import math
from collections import Counter


def vektor(metin):
    # Sözcük sayımı: gerçek bir gömme modelinin yerini tutan basit bir vektör.
    return Counter(metin.lower().replace("?", "").split())


def kosinus(a, b):
    ortak = sum(a[s] * b[s] for s in a)
    return ortak / (math.sqrt(sum(v * v for v in a.values())) * math.sqrt(sum(v * v for v in b.values())))


class AnlamsalOnbellek:
    def __init__(self, esik):
        self.esik = esik
        self.kayitlar = []  # (vektör, soru, cevap)

    def bak(self, soru):
        v = vektor(soru)
        en_iyi = max(self.kayitlar, key=lambda k: kosinus(v, k[0]), default=None)
        if en_iyi and kosinus(v, en_iyi[0]) >= self.esik:
            return en_iyi[2], round(kosinus(v, en_iyi[0]), 2)
        return None, None

    def yaz(self, soru, cevap):
        self.kayitlar.append((vektor(soru), soru, cevap))


sorular = [
    "izin talebi nasıl açılır",
    "yeni izin talebi nasıl açılır",
    "izin talebi nasıl iptal edilir",
]
for esik in (0.95, 0.80, 0.60):
    onbellek = AnlamsalOnbellek(esik)
    onbellek.yaz("izin talebi nasıl açılır?", "Portalda 'Yeni talep' düğmesine basın.")
    print(f"eşik {esik}:")
    for soru in sorular:
        cevap, benzerlik = onbellek.bak(soru)
        sonuc = f"isabet ({benzerlik}): {cevap}" if cevap else "ıska, modele git"
        print(f"  {soru:31} -> {sonuc}")
```

```text
eşik 0.95:
  izin talebi nasıl açılır        -> isabet (1.0): Portalda 'Yeni talep' düğmesine basın.
  yeni izin talebi nasıl açılır   -> ıska, modele git
  izin talebi nasıl iptal edilir  -> ıska, modele git
eşik 0.8:
  izin talebi nasıl açılır        -> isabet (1.0): Portalda 'Yeni talep' düğmesine basın.
  yeni izin talebi nasıl açılır   -> isabet (0.89): Portalda 'Yeni talep' düğmesine basın.
  izin talebi nasıl iptal edilir  -> ıska, modele git
eşik 0.6:
  izin talebi nasıl açılır        -> isabet (1.0): Portalda 'Yeni talep' düğmesine basın.
  yeni izin talebi nasıl açılır   -> isabet (0.89): Portalda 'Yeni talep' düğmesine basın.
  izin talebi nasıl iptal edilir  -> isabet (0.67): Portalda 'Yeni talep' düğmesine basın.
```

0,95 eşiğinde önbellek neredeyse yalnızca tam eşleşmede çalıştı: "yeni" sözcüğü eklenmiş aynı soru bile ıska oldu. 0,80 eşiği doğru dengeyi buldu: aynı anlamdaki soru isabet etti, farklı soru modele gitti. 0,60 eşiğinde ise ciddi bir hata oldu: "talep nasıl iptal edilir?" sorusu, sözcüklerinin çoğu ortak olduğu için 0,67 benzerlik aldı ve kullanıcıya talep **açma** talimatı verildi. Bu bir yanlış isabettir (**false hit**): önbellek hızlı ve kendinden emin biçimde yanlış cevap verir.

Gerçek gömme modelleri sözcük sayımından çok daha iyidir, ama aynı sorunu yaşar: "açılır" ile "iptal edilir" gibi tek bir sözcüğün anlamı tersine çevirdiği sorular, vektör uzayında birbirine çok yakın durabilir. Eşiği kendi sorularınızdan oluşan, "aynı anlam / farklı anlam" diye etiketlenmiş bir kümede ölçerek seçin. Yanlış isabetin maliyeti yüksekse eşiği yüksek tutun ya da isabetten sonra küçük bir modelle iki sorunun gerçekten aynı şeyi sorup sormadığını kontrol edin.

Hazır kütüphaneler de bu yapıyı sunar. Örneğin RedisVL'in `SemanticCache` sınıfı (belgelerdeki sürüm 3.4.1) bir `distance_threshold` ayarıyla çalışır. Eşik bir benzerlik değil uzaklık olduğu için küçük değer daha katı demektir. Kayıtlar `user_id` gibi alanlarla etiketlenip sorgu sırasında bu alanlarla filtrelenebilir. Redis'in vektör araması [Redis vektör araması](../16-embeddings-and-vector-databases/redis-vector-search) konusunda anlatıldı.

::: warning Kişiye özel ve zamana bağlı sorular
"Benim izin bakiyem ne kadar?" sorusunun cevabı her kullanıcı için farklıdır; "stokta var mı?" sorusunun cevabı her dakika farklıdır. Bu tür soruları cevap önbelleğine hiç almayın ya da kullanıcı kimliğini anahtara koyup yaşam süresini verinin tazelik hedefiyle sınırlayın. Tazelik hedefinin nasıl konduğu [Gerçek zamanlı RAG](./real-time-rag) konusunda.
:::

## Geçersiz kılma

Bir önbellek kaydını geçersiz kılmanın (**invalidation**) iki yolu vardır. Birincisi zamandır: her kayda bir yaşam süresi verilir ve süre dolunca kayıt silinir. Basittir, ama süre dolana kadar eski cevap verilir; süre kısaltılırsa da önbellek az işe yarar. İkincisi olaydır: bir belge değiştiğinde, o belgeye dayanan bütün kayıtlar hemen silinir. Bunun için her cevap kaydı, hangi belgelere dayandığını da saklamalıdır. RAG'de bu bilgi zaten elinizdedir: getirilen ve atıf yapılan parçaların kimlikleri.

İkisi birlikte kullanılır. Olay tabanlı geçersiz kılma belge değişikliklerini hemen yansıtır. Yaşam süresi ise olay kaçırıldığında, model ya da prompt değiştiğinde ve beklenmedik durumlarda bir üst sınır koyar. Model adını ve prompt sürümünü de cevap anahtarına eklemek, bunlar değiştiğinde eski cevapların kendiliğinden kullanılmaz olmasını sağlar. Silinen belgelerin önbellek kayıtlarını da silmek [Belge silme](./document-deletion) konusunun bir parçasıdır; güncellenen belgeler için [Belge güncelleme](./document-updates) konusuna bakın.

## Yetkiye duyarlı anahtarlar

Cevap önbelleğinin en tehlikeli hatası eski cevap değil, başkasının cevabıdır. Bir cevap, onu soran kullanıcının yetkisiyle getirilen parçalardan üretilir. Anahtarında yetki olmayan bir önbellek, bu cevabı aynı soruyu soran ama o parçaları görmeye yetkisi olmayan birine de verir. Getirmedeki yetki filtresi hiç çalışmaz, çünkü isabet olduğunda getirme hiç yapılmaz.

<RagRagCachingPermissionKeyDiagram />

Aşağıdaki kod bir cevap önbelleğini iki biçimde kuruyor. Birincisinde anahtar yalnızca düzeltilmiş sorudur. İkincisinde anahtar, kullanıcının kiracısı ve gruplarından hesaplanan bir yetki izini (**permission fingerprint**) de içerir. Grupları sıralayıp özetlemek, aynı yetki kümesine sahip kullanıcıların aynı izi, dolayısıyla aynı önbelleği paylaşmasını sağlar. Her kayıt ayrıca hangi belgelere dayandığını saklıyor; `belge_degisti` o belgeye dayanan kayıtları siliyor.

```python
import hashlib


def yetki_parmak_izi(kiraci, gruplar):
    """Aynı kiracı ve aynı grup kümesi -> aynı parmak izi; gruplar değişince iz de değişir."""
    return hashlib.sha256((kiraci + "|" + ",".join(sorted(gruplar))).encode()).hexdigest()[:12]


class CevapOnbellegi:
    def __init__(self, yetkiye_duyarli):
        self.yetkiye_duyarli = yetkiye_duyarli
        self.kayitlar = {}   # anahtar -> (cevap, dayandığı belgeler)

    def anahtar(self, soru, kiraci, gruplar):
        soru = " ".join(soru.lower().split())
        return (yetki_parmak_izi(kiraci, gruplar), soru) if self.yetkiye_duyarli else soru

    def bak(self, soru, kiraci, gruplar):
        kayit = self.kayitlar.get(self.anahtar(soru, kiraci, gruplar))
        return kayit[0] if kayit else None

    def yaz(self, soru, kiraci, gruplar, cevap, belgeler):
        self.kayitlar[self.anahtar(soru, kiraci, gruplar)] = (cevap, set(belgeler))

    def belge_degisti(self, belge):
        silinecek = [a for a, (_, belgeler) in self.kayitlar.items() if belge in belgeler]
        for a in silinecek:
            del self.kayitlar[a]
        return len(silinecek)


soru = "Bu yılki zam oranı ne?"
for yetkiye_duyarli in (False, True):
    onbellek = CevapOnbellegi(yetkiye_duyarli)
    # Finans müdürü soruyor; cevap yalnızca finansın görebildiği bir belgeye dayanıyor.
    onbellek.yaz(soru, "acme", {"finans", "yonetim"}, "Zam oranı %12 olarak planlandı [butce-2027].", ["butce-2027"])
    # Aynı soruyu, finans belgesini göremeyen bir stajyer soruyor.
    print("yetkiye duyarlı" if yetkiye_duyarli else "yalnızca soru  ", "->",
          onbellek.bak("bu yılki zam   oranı ne?", "acme", {"stajyer"}))

print("silinen kayıt:", onbellek.belge_degisti("butce-2027"))
print("finans müdürü tekrar soruyor ->", onbellek.bak(soru, "acme", {"finans", "yonetim"}))
```

```text
yalnızca soru   -> Zam oranı %12 olarak planlandı [butce-2027].
yetkiye duyarlı -> None
silinen kayıt: 1
finans müdürü tekrar soruyor -> None
```

İlk satır sızıntıdır: stajyer sorusunu küçük harfle ve fazladan boşlukla yazdı, düzeltilmiş soru aynı anahtarı verdi ve stajyer, görmeye yetkisi olmayan bütçe belgesine dayanan cevabı atfıyla birlikte aldı. Yetkiye duyarlı önbellekte stajyerin yetki izi farklı olduğu için kayıt bulunamadı ve istek, stajyerin yetkisiyle yapılacak normal getirmeye gitti. Son iki satır olay tabanlı geçersiz kılmayı gösteriyor: bütçe belgesi değişince ona dayanan kayıt silindi ve finans müdürünün bir sonraki sorusu güncel belgeden yeniden cevaplanacak.

::: danger Bir kullanıcının önbelleğe alınmış cevabını başkasına vermek
Cevap ya da getirme önbelleğinin anahtarı yalnızca sorudan oluşuyorsa, yetkili bir kullanıcı için üretilmiş cevap, aynı ya da benzer soruyu soran yetkisiz bir kullanıcıya döner. Anlamsal önbellekte risk daha büyüktür: soruların aynı olması bile gerekmez, benzer olması yeter. Kişisel cevaplarda ("benim maaşım", "benim siparişim") aynı hata, bir kullanıcının kişisel verisini başka birine verir. Her cevap ve getirme önbelleği anahtarına kiracıyı ve yetki izini koyun; kişiye özel cevaplarda kullanıcı kimliğini de ekleyin. Anlamsal önbellekte benzerlik aramasını yalnızca aynı yetki izine sahip kayıtlar arasında yapın. Ek bir güvence olarak, isabet olan cevabın atıf verdiği belgelerin kullanıcı için hala erişilebilir olduğunu dönmeden önce kontrol edin. Bu önlemler işe yarar, çünkü önbellek bir cevabı ancak o cevabı üreten getirmeyle aynı yetkiye sahip birine döndürebilir; yetki değiştiğinde iz de değişir ve eski kayıt bulunamaz. Kiracılar arasındaki sızıntı yolları [Çok kiracılı RAG](./multi-tenant-rag), kurum içi yetkiler [Kurumsal RAG](./enterprise-rag) konusunda anlatılıyor.
:::

::: warning Yetki izi önbelleği parçalar
Kullanıcıların grup kümeleri çok çeşitliyse, her küme ayrı bir önbellek alanı oluşturur ve isabet oranı düşer. Bu, güvenlik için ödenen bilinçli bir bedeldir. Oranı artırmak için yetkiyi anahtara koymaktan vazgeçmeyin. Bunun yerine herkese açık belgelere dayanan cevapları ortak bir "genel" iz altında saklamayı düşünün: cevabın dayandığı bütün belgeler herkese açıksa, cevap da herkese verilebilir.
:::

## Ölçmek

Bir önbelleğin işe yarayıp yaramadığını dört sayıyla izleyin:

- **İsabet oranı (hit rate):** İsteklerin ne kadarı önbellekten karşılandı? Düşükse önbellek yalnızca karmaşıklık ekliyordur.
- **Yanlış isabet oranı:** Anlamsal önbellekte isabet olan cevapların ne kadarı aslında farklı bir soruya aitti? Bunu isabetlerden örnek alıp insanlara ya da bir değerlendirme modeline etiketleterek ölçün.
- **Kazanç:** İsabet başına kazanılan gecikme ve maliyet. Prompt önbelleğinde bu, sağlayıcının kullanım alanlarındaki önbellek token sayılarından hesaplanır.
- **Bayatlık:** Önbellekten dönen cevapların ne kadarı, belgenin güncel haline göre artık yanlış? Geçersiz kılma doğru çalışıyorsa bu sayı sıfıra yakın olmalıdır.

Önbelleği açmadan önce ve açtıktan sonra cevap kalitesini aynı test kümesiyle ölçün ([RAG değerlendirmesi](./rag-evaluation)). Önbellek kaliteyi değiştirmemeli, yalnızca hızı ve maliyeti iyileştirmelidir.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Önbellek | cache | Bir işin sonucunu saklayıp tekrar istendiğinde hesaplamadan döndüren katman. |
| Önbellek anahtarı | cache key | Bir kaydın hangi işe ait olduğunu belirleyen değer. |
| İsabet / ıska | hit / miss | Aranan anahtarın önbellekte bulunması ya da bulunmaması. |
| Yaşam süresi | time to live (TTL) | Bir kaydın geçerli sayıldığı süre. |
| Geçersiz kılma | invalidation | Artık doğru olmayan kayıtları önbellekten çıkarmak. |
| Prompt önbelleği | prompt caching | Sağlayıcının, prompt'un birebir aynı önekinin işlenmiş halini saklayıp yeniden kullanması. |
| Anlamsal önbellek | semantic cache | Anlamca benzer bir soru daha önce cevaplandıysa saklı cevabı döndüren önbellek. |
| Benzerlik eşiği | similarity threshold | Anlamsal önbellekte isabet sayılmak için gereken en düşük benzerlik. |
| Yanlış isabet | false hit | Farklı bir soruya ait cevabın önbellekten dönmesi. |
| Yetki izi | permission fingerprint | Kullanıcının kiracısından ve gruplarından hesaplanan, önbellek anahtarına giren özet. |

## Özet

::: tip Özet
- RAG'de dört önbellek katmanı vardır: gömme, getirme, sağlayıcıda prompt ve cevap. Hattın sonuna yaklaştıkça kazanç da risk de büyür.
- Önbelleğin doğruluğu anahtarına bağlıdır: gömmede model ve metin, getirmede sorgu, filtre, yetki ve indeks sürümü, cevapta yetki izi, soru, model ve prompt sürümü.
- Prompt önbelleği yalnızca birebir aynı önek için çalışır (Aralık 2026: Anthropic'te 5 dakikalık önbelleğe yazma 1,25 kat, okuma çoğu modelde 0,1 kat; OpenAI'de GPT-5.6 ve sonrası için en az 1.024 token). Sabit kısmı başa, değişen kısmı sona koyun.
- Anlamsal önbellekte eşik en önemli ayardır; düşük eşik "iptal" sorusuna "açma" cevabı gibi yanlış isabetler üretir. Eşiği etiketli sorularla ölçün.
- Belge değişince ona dayanan kayıtları olay tabanlı silin, ek olarak yaşam süresiyle üst sınır koyun.
- Anahtara kiracıyı ve yetki izini koymayan bir cevap önbelleği, yetkili bir kullanıcının cevabını yetkisiz birine verir.
:::

## Kaynaklar

- [Anthropic belgeleri: Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
- [OpenAI belgeleri: Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching)
- [RedisVL belgeleri: Semantic caching for LLMs](https://docs.redisvl.com/en/latest/user_guide/03_llmcache.html)
