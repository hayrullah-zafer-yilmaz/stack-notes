---
title: Ebeveyn-çocuk parçalama (Parent-Child Chunking)
description: Arama birimi ile bağlam birimini ayırmak; küçük çocuk parçaların vektör indeksinde, büyük ebeveyn parçaların belge deposunda saklanması ve ebeveyn kimliğiyle bağlanması, standart kütüphaneyle bölüm ebeveynleri ve cümle çocuklarıyla indeks kurmak, kararlı kimlikler, depolama maliyeti, çocuk ve ebeveyn boyutlarını seçmek, LangChain ParentDocumentRetriever'ın indeksleme tarafı ve LlamaIndex karşılıkları, güncellemede bayat çocuklar ve indeks denetimi, erişim üst verisinin ebeveynden çocuğa geçmesi.
---

# Ebeveyn-çocuk parçalama (Parent-Child Chunking)

[Parça boyutu](./chunk-size) sayfasında bir ikilemle karşılaştınız: küçük parçalar aramada isabetlidir ama modele az bağlam taşır, büyük parçalar bağlam taşır ama aramada bulanıklaşır. Ebeveyn-çocuk parçalama (**parent-child chunking**) bu ikilemi tek bir boyut seçmeye çalışarak değil, iki boyut birden kullanarak çözer. Küçük çocuk parçalar (**child chunk**) aramak için indekslenir; onları içeren büyük ebeveyn parçalar (**parent chunk**) modele verilmek için saklanır. Bu sayfa işin indeksleme tarafıyla ilgileniyor: iki tür parçanın nasıl kurulduğu, nasıl bağlandığı, boyutlarının nasıl seçildiği ve belge değiştiğinde indeksin nasıl tutarlı kalacağı. Sorgu geldiğinde çocuklardan ebeveynlere nasıl geçildiği [Ebeveyn belge getirme](./parent-document-retrieval) sayfasında.

::: info Bu konuda
- Tek boyut iki işi birden yapamaz
- İndeksin yapısı: iki depo ve bir bağ
- Standart kütüphaneyle indeks kurmak
- Çocuktan ebeveyne: indeksi sınamak
- Boyutları seçmek
- Kütüphanelerdeki karşılıkları
- Güncelleme, silme ve indeks denetimi
- Tuzaklar ve güvenlik
:::

## Tek boyut iki işi birden yapamaz

Bir parça RAG hattında iki ayrı iş görür. Birincisi bulunmaktır: parçanın gömme vektörü soruya benzemelidir. İkincisi açıklamaktır: parçanın metni, modelin soruyu cevaplaması için yeterli bağlamı taşımalıdır. Bu iki iş farklı boyutlar ister.

Örnek metindeki şu cümleye bakın: "Beş yılını dolduranlarda bu süre 20 iş gününe çıkar." Bu cümle "Beş yılını dolduran kaç gün izin alır?" sorusuna çok benzer; tek başına bir parça olsaydı kolayca bulunurdu. Ama "bu süre" neyin süresi? Cevap bir önceki cümlede: "Çalışanlar her yıl 14 iş günü yıllık izin kullanır." Yalnızca bulunan cümle bağlama girerse, model 20 günün yıllık izin mi, başka bir izin mi olduğunu bilemez. Bölümün tamamını tek parça yaparsanız bu sefer vektör, yarım gün izni ve talep süresini de anlatan bir metnin ortalaması olur ve soruya daha az benzer.

Ebeveyn-çocuk parçalama iki işi ayırır: **arama birimi** küçük çocuk parçadır, **bağlam birimi** onu içeren ebeveyndir.

## İndeksin yapısı: iki depo ve bir bağ

Ebeveyn-çocuk indeksi iki depodan ve onları bağlayan bir alandan oluşur:

- **Çocuk indeksi.** Çocuk parçalar gömülür ve vektör indeksine yazılır. Her çocuğun üst verisinde, ait olduğu ebeveynin kimliği bulunur.
- **Ebeveyn deposu.** Ebeveynlerin metni bir belge deposunda (**docstore**) kimlikleriyle saklanır. Ebeveynler aranmadığı için gömülmeleri gerekmez; bir anahtar-değer deposu (bir veritabanı tablosu, Redis ya da bir dosya) yeterlidir.
- **Bağ.** Çocuğun üst verisindeki ebeveyn kimliği. Sorgu sırasında bulunan çocuktan ebeveyne bu kimlikle geçilir.

<RagParentChildChunkingIndexDiagram />

Ebeveyn, belgenin tamamı, bir bölümü ya da sabit boyutlu büyük bir parça olabilir. Çocuk ise ebeveynin içinden çıkan cümleler ya da küçük parçalardır. Çocukların ebeveynin metnini eksiksiz kapsaması gerekmez, ama her çocuğun metni ebeveyninin içinde bulunmalıdır; aksi halde model, bulunan bilgiyi bağlamda göremez.

## Standart kütüphaneyle indeks kurmak

Aşağıdaki kod örnek metni ebeveyn-çocuk indeksine çeviriyor. Ebeveynler `##` başlıklarıyla ayrılan bölümler, çocuklar bu bölümlerin cümleleri. Cümle bölücü, [Cümle tabanlı parçalama](./sentence-based-chunking) sayfasındaki kurallı bölücünün sadeleştirilmiş halidir.

```python
import re

METIN = """# İzin ve çalışma politikası

## Yıllık izin
Çalışanlar her yıl 14 iş günü yıllık izin kullanır. Beş yılını dolduranlarda bu süre 20 iş gününe çıkar. Yıllık izin talebi en az 3 iş günü önce sisteme girilir.

Yarım gün izin de kullanılabilir. Sabah yarısı 09.00-13.00 arasıdır.

## Hastalık izni
Hastalık izninde doktor raporu zorunludur. İşyeri hekimi Dr. Selin Aksoy raporu onaylar. Rapor en geç 2 gün içinde İK birimine iletilir. Sözleşmenin 15. maddesine göre rapor e-posta, kargo vb. yollarla gönderilebilir.

## Uzaktan çalışma
Uzaktan çalışma haftada en fazla 2 gündür. Uzaktan çalışanlara aylık 1.500 TL ekipman desteği ödenir. Uzaktan bağlantı için VPN istemcisinin 3.5 ya da daha yeni sürümü kullanılır."""

KISALTMALAR = {"Dr.", "Prof.", "vb.", "vs."}


def cumlelere_bol(metin):
    cumleler = []
    for aday in re.split(r"(?<=[.!?])\s+(?=[A-ZÇĞIİÖŞÜ])", metin):
        if cumleler and cumleler[-1].split()[-1] in KISALTMALAR:
            cumleler[-1] += " " + aday
        else:
            cumleler.append(aday)
    return cumleler


def bolumler(metin):
    sonuc, baslik, satirlar = [], "", []
    for satir in metin.splitlines() + ["## son"]:
        if satir.startswith("## "):
            if satirlar:
                sonuc.append((baslik, " ".join(satirlar)))
            baslik, satirlar = satir[3:], []
        elif satir.strip() and not satir.startswith("#"):
            satirlar.append(satir.strip())
    return sonuc


def ebeveyn_cocuk_indeksle(metin, belge_kimligi, ust_veri):
    ebeveyn_deposu, cocuk_indeksi = {}, []
    for e_sira, (baslik, govde) in enumerate(bolumler(metin)):
        ebeveyn_kimligi = f"{belge_kimligi}/e{e_sira}"
        ebeveyn_deposu[ebeveyn_kimligi] = {"baslik": baslik, "metin": govde, **ust_veri}
        for c_sira, cumle in enumerate(cumlelere_bol(govde)):
            cocuk_indeksi.append({
                "kimlik": f"{ebeveyn_kimligi}/c{c_sira}",
                "ebeveyn": ebeveyn_kimligi,
                "metin": cumle,
                **ust_veri,
            })
    return ebeveyn_deposu, cocuk_indeksi


ust_veri = {"belge": "izin-politikasi", "erisim": "tum-calisanlar"}
ebeveynler, cocuklar = ebeveyn_cocuk_indeksle(METIN, "izin-politikasi", ust_veri)
for kimlik, ebeveyn in ebeveynler.items():
    print(kimlik, "|", ebeveyn["baslik"], "|", len(ebeveyn["metin"]), "karakter")
print(len(cocuklar), "çocuk parça")
print(cocuklar[1])
```

```text
izin-politikasi/e0 | Yıllık izin | 230 karakter
izin-politikasi/e1 | Hastalık izni | 217 karakter
izin-politikasi/e2 | Uzaktan çalışma | 179 karakter
12 çocuk parça
{'kimlik': 'izin-politikasi/e0/c1', 'ebeveyn': 'izin-politikasi/e0', 'metin': 'Beş yılını dolduranlarda bu süre 20 iş gününe çıkar.', 'belge': 'izin-politikasi', 'erisim': 'tum-calisanlar'}
```

Kodun önemli noktaları:

- `bolumler`, satırları dolaşır ve her `## ` başlığında o ana kadar toplanan gövdeyi kaydeder. Listenin sonuna eklenen `"## son"` sahte bir başlıktır; son bölümün de kaydedilmesini sağlar. `#` ile başlayan belge başlığı atlanır.
- `ebeveyn_cocuk_indeksle`, her bölüm için bir ebeveyn kaydı ve o bölümün her cümlesi için bir çocuk kaydı üretir. Gerçek bir sistemde `cocuk_indeksi` kayıtları gömülüp vektör veritabanına, `ebeveyn_deposu` kayıtları anahtar-değer deposuna yazılır.
- **Kimlikler kararlıdır.** `izin-politikasi/e0/c1` kimliği belge kimliğinden, bölümün sırasından ve cümlenin sırasından üretilir. Aynı belge yeniden indekslendiğinde aynı kimlikler çıkar ve bir belgenin bütün kayıtları `izin-politikasi/` önekiyle bulunabilir. Rastgele kimlikler (örneğin `uuid4`) bu iki özelliği vermez; bunun neden önemli olduğunu güncelleme bölümünde göreceksiniz.
- **Üst veri ebeveynden çocuğa geçer.** `**ust_veri` ifadesi aynı belge ve erişim bilgisini hem ebeveyne hem her çocuğa kopyalar. Yetki filtresi aramada çocuklara uygulanacağı için bu kopya zorunludur.

İki deponun bedeline bakalım:

```python
cocuk_toplam = sum(len(c["metin"]) for c in cocuklar)
ebeveyn_toplam = sum(len(e["metin"]) for e in ebeveynler.values())
print("vektör sayısı     :", len(cocuklar), "(yalnızca çocuklar)")
print("ortalama çocuk    :", round(cocuk_toplam / len(cocuklar)), "karakter")
print("ortalama ebeveyn  :", round(ebeveyn_toplam / len(ebeveynler)), "karakter")
print("saklanan metin    :", ebeveyn_toplam + cocuk_toplam, "karakter")
print("belgenin gövdesi  :", ebeveyn_toplam, "karakter")
```

```text
vektör sayısı     : 12 (yalnızca çocuklar)
ortalama çocuk    : 51 karakter
ortalama ebeveyn  : 209 karakter
saklanan metin    : 1243 karakter
belgenin gövdesi  : 626 karakter
```

Metin yaklaşık iki kez saklanıyor: bir kez ebeveynlerde, bir kez çocuklarda. Vektör sayısı ise çocuk sayısına eşit; bölüm düzeyinde parçalasaydınız 3 vektör olacaktı, burada 12. İndeks maliyeti çocuk boyutuyla belirlenir: çocuklar küçüldükçe vektör sayısı ve indeks belleği artar ([Parça boyutu](./chunk-size)).

## Çocuktan ebeveyne: indeksi sınamak

İndeksin doğru kurulduğunu görmek için bir soru sorup en benzer çocuğu bulalım ve onun ebeveynine geçelim. Gerçek bir gömme modeli yerine basit bir sözcük torbası kullanıyoruz: sözcükler küçültülüyor, ilk 4 harfleri kök sayılıyor ve sık geçen bağlaçlar atılıyor. Bu bir gömme modeli değildir; yalnızca çocuktan ebeveyne geçişi dış kütüphane olmadan göstermek içindir.

```python
import math
from collections import Counter

DURAK = {"ve", "bu", "bir", "de", "da", "en", "ile", "için", "her", "ya", "daha", "kaç", "ne", "göre"}


def vektor(metin):
    kucuk = metin.replace("I", "ı").replace("İ", "i").lower()
    return Counter(s[:4] for s in re.findall(r"\w+", kucuk) if s not in DURAK)


def kosinus(a, b):
    nokta = sum(a[k] * b[k] for k in a)
    ua = math.sqrt(sum(v * v for v in a.values()))
    ub = math.sqrt(sum(v * v for v in b.values()))
    return nokta / (ua * ub) if ua and ub else 0.0


soru = "Beş yılını dolduran kaç gün izin alır?"
sv = vektor(soru)
en_iyi = max(cocuklar, key=lambda c: kosinus(sv, vektor(c["metin"])))
print("çocuk  :", en_iyi["kimlik"], "|", en_iyi["metin"])
ebeveyn = ebeveynler[en_iyi["ebeveyn"]]
print("ebeveyn:", en_iyi["ebeveyn"], "|", ebeveyn["metin"][:104])
```

```text
çocuk  : izin-politikasi/e0/c1 | Beş yılını dolduranlarda bu süre 20 iş gününe çıkar.
ebeveyn: izin-politikasi/e0 | Çalışanlar her yıl 14 iş günü yıllık izin kullanır. Beş yılını dolduranlarda bu süre 20 iş gününe çıkar.
```

Aramayı çocuk kazandı, ama modele giden metin ebeveyndir. Ebeveynin ilk cümlesi "bu süre"nin yıllık izin olduğunu ve başlangıç değerinin 14 gün olduğunu söylüyor. Çıktıda ebeveynin yalnızca ilk 104 karakteri gösterildi; modele bölümün tamamı (230 karakter) gider.

<RagParentChildChunkingLookupDiagram />

Gerçek bir sistemde sorgu tarafında daha çok iş vardır: aynı ebeveynden gelen birden çok çocuğu tekilleştirmek, ebeveynleri puanlamak ve token bütçesine sığdırmak. Bunlar [Ebeveyn belge getirme](./parent-document-retrieval) sayfasında anlatılıyor.

## Boyutları seçmek

Çocuk ve ebeveyn boyutları farklı ölçütlerle seçilir.

**Çocuk boyutu aramaya göre seçilir.** Çocuk, tek bir bilgiyi taşıyacak kadar küçük olmalıdır ki vektörü o bilgiye benzesin. Cümle, iyi bir başlangıçtır; cümleleri çok kısa olan metinlerde (madde listeleri, tablolar) iki üç cümle ya da bir liste maddesi daha iyi olabilir. Çocuk küçüldükçe vektör sayısı artar. Çocuğun tek başına anlamsız kalmaması da gerekir: "Bu süre 20 gündür." gibi bir cümle aramada bile zayıftır. Çocuğun başına bölüm başlığını eklemek bu sorunu azaltır ([Bağlamsal parçalama](./contextual-chunking)).

**Ebeveyn boyutu bağlam bütçesine göre seçilir.** Ebeveyn, soruyu cevaplamak için gereken bağlamı taşıyacak kadar büyük, ama bağlama birden çok ebeveyn sığacak kadar küçük olmalıdır. Basit bir hesap: parçalara 4.000 token'lık bir bütçe ayırdıysanız ve cevabı en fazla 4 farklı yerden toplamak istiyorsanız, bir ebeveyn 1.000 token'ı aşmamalıdır. Belgenin bölüm yapısı varsa ebeveyni bölüm yapmak, sabit bir boyuttan daha anlamlı sınırlar verir; ama çok uzun bölümleri yine sınırla bölün. Bölüm yapısını parçalara taşımak [Hiyerarşik parçalama](./hierarchical-chunking) sayfasının konusu.

Kütüphanelerin örnekleri de bu oranları yansıtır. LangChain'in `ParentDocumentRetriever` sınıfının belgelerindeki örnek, ebeveynler için 2.000, çocuklar için 400 karakterlik bölücüler kullanır. LlamaIndex belgelerindeki `HierarchicalNodeParser` örneği üç düzey kullanır: `chunk_sizes=[2048, 512, 128]`. İki örnekte de ebeveyn, çocuğun 4 ile 5 katı büyüklüğündedir. Bunlar başlangıç noktasıdır; sizin belgeleriniz ve sorularınız için en iyi oranı [Getirme değerlendirmesi](./retrieval-evaluation) ile ölçün.

::: tip Akılda tutun
Çocuk boyutu "neyi bulabilirim?", ebeveyn boyutu "modele ne kadar bağlam verebilirim?" sorusunun cevabıdır. İkisini ayrı ölçütlerle seçin ve her çocuğun metninin ebeveyninin içinde olduğundan emin olun.
:::

## Kütüphanelerdeki karşılıkları

**LangChain.** `langchain-classic` paketindeki `ParentDocumentRetriever` sınıfının indeksleme tarafı `add_documents` yöntemidir. Aralık 2026'daki kaynak koduna göre bu yöntem şunları yapar:

- `parent_splitter` verildiyse belgeleri önce ebeveynlere böler; verilmediyse her belge kendisi ebeveyndir.
- Kimlik verilmediyse her ebeveyne `uuid4` ile rastgele bir kimlik üretir.
- Her ebeveyni `child_splitter` ile çocuklara böler ve her çocuğun üst verisine ebeveyn kimliğini yazar. Bu alanın adı `id_key` parametresidir ve `MultiVectorRetriever` sınıfındaki varsayılanı `"doc_id"`dır.
- `child_metadata_fields` verildiyse çocukların üst verisinde yalnızca o alanları bırakır (ebeveyn kimliği bunlara sonradan eklenir).
- Çocukları vektör deposuna, ebeveynleri belge deposuna (`docstore.mset`) yazar.

Aynı kaynak koda göre `add_documents` eski çocukları silmez. Aynı belgeyi kimlik vermeden yeniden eklerseniz yeni rastgele kimlikler üretilir ve eski çocuklar vektör deposunda kalır. Sınıfın kurulumunu gösteren kod ve sorgu tarafındaki davranışı [Ebeveyn belge getirme](./parent-document-retrieval) sayfasında.

`child_metadata_fields` parametresine dikkat edin: yalnızca listelediğiniz alanlar çocuklara kopyalanır. Erişim alanını bu listeye koymayı unutursanız çocuklarda erişim bilgisi kalmaz ve aramadaki yetki filtresi çalışmaz.

**LlamaIndex.** LlamaIndex belgelerine göre (Aralık 2026 itibarıyla) iki yaklaşım vardır:

- `SentenceWindowNodeParser` belgeleri tek tek cümlelere böler ve her cümlenin çevresindeki cümleleri (bir pencere) üst veride saklar. Belgelerdeki örnekte `window_size=3` her iki yandan kaç cümle alınacağını, `window_metadata_key="window"` pencerenin, `original_text_metadata_key="original_sentence"` asıl cümlenin üst veri anahtarını belirler. Belgelere göre bu üst veri LLM'e ve gömme modeline gösterilmez. Burada ayrı bir ebeveyn deposu yoktur: ebeveynin yerini, çocuğun kendi üst verisinde taşınan pencere alır.
- `HierarchicalNodeParser` belgeyi birden çok boyut düzeyine böler ve her düğüm ebeveynine bağlanır. Bu düğümleri sorgu sırasında ebeveynlerle birleştiren `AutoMergingRetriever` sınıfı [Ebeveyn belge getirme](./parent-document-retrieval) sayfasında anlatılıyor.

## Güncelleme, silme ve indeks denetimi

Ebeveyn-çocuk indeksinde bir belge iki depoda birden yaşar. Belge değiştiğinde iki deponun birlikte güncellenmesi gerekir; yoksa çocuklar ile ebeveynler birbirinden kopar. Aşağıdaki kod hastalık izni bölümünün değiştiğini varsayıyor: iki cümle tek bir yeni cümleyle değiştiriliyor. Yeni sürüm, en sık görülen hatayla, yalnızca "ekle ya da üstüne yaz" (**upsert**) ile indekse yazılıyor. Ardından bir denetim fonksiyonu indeksin tutarlılığını kontrol ediyor:

```python
YENI_METIN = METIN.replace(
    "Rapor en geç 2 gün içinde İK birimine iletilir. Sözleşmenin 15. maddesine göre rapor e-posta, kargo vb. yollarla gönderilebilir.",
    "Rapor yalnızca İK portalına yüklenir.",
)


def yalnizca_ekle_ya_da_guncelle(ebeveynler, cocuklar, yeni_ebeveynler, yeni_cocuklar):
    ebeveynler.update(yeni_ebeveynler)
    birlesik = {c["kimlik"]: c for c in cocuklar}
    birlesik.update({c["kimlik"]: c for c in yeni_cocuklar})
    return list(birlesik.values())


def indeksi_denetle(ebeveynler, cocuklar):
    sorunlar = []
    for c in cocuklar:
        ebeveyn = ebeveynler.get(c["ebeveyn"])
        if ebeveyn is None:
            sorunlar.append((c["kimlik"], "ebeveyni yok"))
        elif c["metin"] not in ebeveyn["metin"]:
            sorunlar.append((c["kimlik"], "metni ebeveyninde yok"))
        elif c["erisim"] != ebeveyn["erisim"]:
            sorunlar.append((c["kimlik"], "erişimi ebeveyninden farklı"))
    return sorunlar


yeni_e, yeni_c = ebeveyn_cocuk_indeksle(YENI_METIN, "izin-politikasi", ust_veri)
cocuklar = yalnizca_ekle_ya_da_guncelle(ebeveynler, cocuklar, yeni_e, yeni_c)
print(len(cocuklar), "çocuk parça")
for kimlik, sorun in indeksi_denetle(ebeveynler, cocuklar):
    print(kimlik, "->", sorun)
```

```text
12 çocuk parça
izin-politikasi/e1/c3 -> metni ebeveyninde yok
```

Yeni sürümde hastalık izni bölümünün üç cümlesi var, eski sürümde dört vardı. Kararlı kimlikler sayesinde `c0`, `c1` ve `c2` yeni sürümdeki metinleriyle üzerine yazıldı, ama yeni sürümde karşılığı olmayan `c3` kaldı. Bu bayat çocuk (**stale child**) eski kuralı taşıyor: "rapor e-posta, kargo vb. yollarla gönderilebilir." "Raporu e-postayla gönderebilir miyim?" sorusu bu çocuğu bulur; model ise ebeveynde bu kuralı göremez, ya da çocuğun metni atıf olarak gösterilirse kullanıcı artık geçersiz bir kuralı okur. `indeksi_denetle` bu durumu yakaladı.

Düzeltme, belgeyi yeniden indekslemeden önce o belgenin bütün kayıtlarını iki depodan da silmektir. Kararlı kimliklerdeki belge öneki bunu kolaylaştırır:

```python
def belgeyi_sil(ebeveynler, cocuklar, belge_kimligi):
    onek = belge_kimligi + "/"
    for kimlik in [k for k in ebeveynler if k.startswith(onek)]:
        del ebeveynler[kimlik]
    return [c for c in cocuklar if not c["kimlik"].startswith(onek)]


cocuklar = belgeyi_sil(ebeveynler, cocuklar, "izin-politikasi")
ebeveynler.update(yeni_e)
cocuklar += yeni_c
print(len(ebeveynler), "ebeveyn,", len(cocuklar), "çocuk parça")
print("sorunlar:", indeksi_denetle(ebeveynler, cocuklar))
```

```text
3 ebeveyn, 11 çocuk parça
sorunlar: []
```

Gerçek bir sistemde bu iki adımın arasında kısa bir süre belge hiç bulunamaz. Bunu önlemek için yeni sürümü önce yeni bir sürüm numarasıyla yazıp sonra eskisini silmek gibi yöntemler [Belge güncelleme](./document-updates) ve [Belge silme](./document-deletion) sayfalarında anlatılıyor. Hangi yöntemi seçerseniz seçin, `indeksi_denetle` gibi bir denetimi indeksleme işinin sonunda ya da düzenli aralıklarla çalıştırın.

::: tip Akılda tutun
Ebeveyn-çocuk indeksinde bir belge iki depoda yaşar. Kararlı ve belge önekli kimlikler kullanın, bir belgeyi güncellerken o belgenin bütün çocuklarını ve ebeveynlerini birlikte silip yeniden yazın ve "her çocuğun ebeveyni var ve metni ebeveyninin içinde" kuralını otomatik olarak denetleyin.
:::

## Tuzaklar ve güvenlik

::: warning Ebeveyn bağlam bütçesini tek başına doldurur
Ebeveyn olarak belgenin tamamını seçerseniz (LangChain'de `parent_splitter` vermemek bu demektir) ve belgeleriniz uzunsa, bulunan ilk çocuğun ebeveyni bütün bütçeyi kullanır. Uzun belgelerde ebeveyni bölüm düzeyinde tutun ve bir üst sınır koyun.
:::

::: warning Çocuk metni ebeveynden farklı işlenmiş olabilir
Çocukları ebeveynlerden farklı bir temizleme adımından geçirirseniz (örneğin çocuklarda boşlukları sadeleştirip ebeveynlerde bırakırsanız), çocuğun metni ebeveynin içinde birebir bulunmaz. Bu, atıfların ve vurgulamanın yanlış yere gitmesine yol açar. Çocukları her zaman ebeveynin son halinden üretin ve çocuğun ebeveyn içindeki başlangıç konumunu da saklayın.
:::

::: warning Rastgele kimliklerle güncelleme yapılamaz
Kimlikler her indekslemede rastgele üretiliyorsa, bir belgenin eski çocuklarını bulmanın tek yolu belge kimliğini ayrıca üst veride tutmaktır. Bunu da yapmadıysanız, belge her güncellendiğinde indekste bir kopya daha birikir. Her çocuğa ve ebeveyne belge kimliğini yazın ve silmeyi o alanla yapın.
:::

::: danger Erişim bilgisi ebeveynden çocuğa geçmezse yetki filtresi boşa çıkar
Yetki filtresi aramada çocuklara uygulanır, çünkü aranan onlardır. Bir çocuğun erişim üst verisi eksikse ya da ebeveyninkinden genişse, o çocuk yetkisiz bir kullanıcının aramasında bulunur ve sistem onun ebeveynini, yani gizli bölümün tamamını bağlama koyar. Bu, iki yoldan sık olur: `child_metadata_fields` gibi bir ayarla çocuklara yalnızca bazı alanların kopyalanması ve farklı yetkideki bölümlerin aynı ebeveynde birleştirilmesi.

**Düzeltme:** Ebeveynleri yalnızca tek bir erişim kapsamının içinde kurun: farklı yetkideki bölümler hiçbir zaman aynı ebeveyne girmesin. Her çocuğun erişim alanını ebeveyninden kopyalayın ve indeksleme işinin sonunda yukarıdaki `indeksi_denetle` fonksiyonundaki gibi "çocuğun erişimi ebeveyninkiyle aynı" kuralını denetleyin; kural bozulursa indeksi yayına almayın. Sorgu sırasında da ebeveyni depodan okurken kullanıcının yetkisini yeniden kontrol edin ([Ebeveyn belge getirme](./parent-document-retrieval), [RAG'de üst veri filtreleme](./metadata-filtering)). **Neden işe yarar:** Çocuğun erişimi ebeveyninkiyle aynı olduğunda, aramada çocuğa uygulanan filtre, bağlama girecek ebeveyn metnine de uygulanmış olur. İndeks denetimi bu eşitliğin bozulduğu bir indeksin yayına çıkmasını engeller, sorgu anındaki ikinci kontrol de denetimin kaçırdığı bir hatayı yakalar.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Ebeveyn-çocuk parçalama | parent-child chunking | Küçük parçalarla aramak, onları içeren büyük parçaları bağlama koymak için iki düzeyli indeks kurmak. |
| Çocuk parça | child chunk | Aranmak için gömülen ve vektör indeksine yazılan küçük parça. |
| Ebeveyn parça | parent chunk | Çocukları içeren ve modele verilmek için saklanan büyük parça. |
| Belge deposu | docstore | Metinleri kimlikleriyle saklayan anahtar-değer deposu. |
| Kararlı kimlik | stable id | Aynı içerik yeniden indekslendiğinde aynı kalan kimlik. |
| Ekle ya da üstüne yaz | upsert | Kimlik varsa kaydı güncelleyen, yoksa ekleyen yazma işlemi. |
| Bayat çocuk | stale child | Ebeveyni değiştiği halde indekste eski metniyle kalan çocuk parça. |

## Özet

::: tip Özet
- Ebeveyn-çocuk parçalama arama birimi ile bağlam birimini ayırır: çocuklar bulunmak, ebeveynler okunmak için vardır.
- İndeks iki depodan oluşur: çocukların vektörleri ve üst verisindeki ebeveyn kimliği bir vektör indeksinde, ebeveynlerin metni bir belge deposunda.
- Örnek metin 3 bölüm ebeveyne ve 12 cümle çocuğa ayrıldı; metin yaklaşık iki kez saklanıyor ve vektör sayısı çocuk sayısına eşit.
- Çocuk boyutunu aramaya, ebeveyn boyutunu bağlam bütçesine göre seçin; LangChain ve LlamaIndex örneklerinde ebeveyn çocuğun 4 ile 5 katı.
- LangChain `ParentDocumentRetriever.add_documents` eski çocukları silmez; kimlik verilmezse her eklemede yeni rastgele kimlikler üretir.
- Kararlı ve belge önekli kimlikler kullanın, güncellemede bir belgenin bütün kayıtlarını iki depodan birlikte silip yeniden yazın ve indeksi otomatik denetleyin; yalnızca upsert bayat çocuklar bırakır.
- Erişim bilgisini ebeveynden her çocuğa kopyalayın, ebeveynleri yetki sınırlarının üstünden kurmayın ve ebeveyni okurken yetkiyi yeniden kontrol edin.
:::

## Kaynaklar

- [LangChain kaynak kodu: ParentDocumentRetriever (GitHub)](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/retrievers/parent_document_retriever.py)
- [LangChain kaynak kodu: MultiVectorRetriever (GitHub)](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/retrievers/multi_vector.py)
- [LlamaIndex: Node parser modülleri (SentenceWindowNodeParser, HierarchicalNodeParser)](https://developers.llamaindex.ai/python/framework/module_guides/loading/node_parsers/modules/)
