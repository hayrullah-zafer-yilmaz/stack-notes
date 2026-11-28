---
title: Artımlı indeksleme (Incremental Indexing)
description: İndeksi her seferinde baştan kurmak yerine yalnızca yeni, değişen ve silinen belgeleri işlemek; değiştirilme zamanı, içerik parmak izi ve değişiklik akışıyla değişikliği bulmak, kayıt defteri, parça düzeyinde yeniden kullanım, silinen belgeleri bulmak ve toplu silme sigortası, erişim değişikliğinde yeniden gömmeden güncellemek, LangChain'in index fonksiyonundaki temizlik kipleri, tuzaklar ve güvenlik.
---

# Artımlı indeksleme (Incremental Indexing)

Belge indeksleme sayfasında aynı beş parçayı iki kez yazdık: indeks doğru kaldı ama hiçbir şey değişmediği halde gömme çağrısı sayısı ikiye katlandı. Gerçek bir bilgi tabanında belgelerin çoğu bir günden ötekine değişmez. Artımlı indeksleme (**incremental indexing**), her turda yalnızca yeni, değişen ve kaynaktan kalkmış belgeleri işleyerek indeksi kaynakla aynı tutar.

::: info Bu konuda
- Neden artımlı indeksleme?
- Değişikliği bulmanın üç yolu
- Kayıt defteri
- Artımlı indeksleme turu: kod ve çıktı
- Parça düzeyinde yeniden kullanım
- Silinen belgeleri bulmak ve toplu silme sigortası
- Erişim değişikliği: yeniden gömmeden güncellemek
- LangChain'in index fonksiyonu
- Tuzaklar ve güvenlik
:::

## Neden artımlı indeksleme?

İndeksi her gece baştan kurmak en basit yoldur ve küçük bir bilgi tabanında yeterli olabilir. Bilgi tabanı büyüdükçe üç sorun çıkar:

- **Maliyet:** Gömme, indekslemenin en pahalı adımıdır. 200.000 belgeden her gün 2.000'i değişiyorsa, her gece 200.000 belgeyi yeniden gömmek işin yüzde 99'unu boşa harcar. Bağlamsal parçalama kullanıyorsanız her parça için bir de LLM çağrısı vardır ([Bağlamsal parçalama](./contextual-chunking)).
- **Tazelik:** Baştan kurmak saatler sürüyorsa en fazla günde bir kez yapılabilir; bir belgedeki düzeltme ertesi güne kadar aramaya yansımaz. Artımlı bir tur dakikalar sürer ve sık çalıştırılabilir ([Gerçek zamanlı RAG](./real-time-rag)).
- **Silinenler:** Baştan kurulan bir indeks silinen belgeleri doğal olarak dışarıda bırakır. Artımlı bir hat ise silinen belgeyi ayrıca fark etmek zorundadır. Bu, artımlı indekslemenin en çok gözden kaçan kısmıdır.

Her artımlı tur üç soruya cevap verir: Hangi belgeler yeni? Hangileri değişti? Hangileri kaynaktan kalktı?

## Değişikliği bulmanın üç yolu

| Yöntem | Nasıl çalışır? | Güçlü yanı | Zayıf yanı |
| --- | --- | --- | --- |
| Değiştirilme zamanı | Dosyanın ya da kaydın son değiştirilme zamanını (**modification time**, `mtime`) defterdeki değerle karşılaştırır | Dosyayı okumadan karar verir, çok ucuzdur | Güvenilmezdir; zaman değişip içerik aynı kalabilir |
| İçerik parmak izi | Belgeyi okur, özetini (**hash**) alır ve defterdekiyle karşılaştırır | Kesindir: içerik değişmediyse özet de değişmez | Her belgeyi okumak gerekir |
| Değişiklik akışı | Kaynak sistemin "son taramadan beri değişenler" listesini (**change feed**) okur | Yalnızca değişenleri getirir, silinenleri de bildirir | Kaynağın desteklemesi gerekir; kaçan bir olay sessizce kaybolur |

**Değiştirilme zamanı** yalnızca "belki değişti" der. Git dosyaların değiştirilme zamanını saklamaz: bir depoyu yeniden klonladığınızda bütün dosyalar klonlama anının zamanını taşır ve hepsi değişmiş görünür. Bazı kopyalama araçları ise eski zamanı korur. Web kaynaklarında aynı rolü HTTP'nin `Last-Modified` ve `ETag` başlıkları oynar. Bu yüzden değiştirilme zamanı bir hızlı yol olarak kullanılır: zaman aynıysa belge atlanır, farklıysa içerik parmak iziyle doğrulanır.

**İçerik parmak izi** yalnızca metinden oluşmamalıdır. Aynı metin, iki farklı durumda da yeniden işlenmelidir:

- **Hat değiştiğinde:** Parçalama ayarlarını değiştirdiyseniz metin aynı olsa bile parçalar değişir. Parmak izine bir hat sürümü (`HAT_SURUMU`) katarsanız, sürümü artırmak bütün belgeleri yeniden parçalatır.
- **Üst veri değiştiğinde:** Bir belgenin erişim listesi değiştiyse metin aynıdır ama indeksteki erişim alanı güncellenmelidir. Bu, sayfanın güvenlik açısından en önemli noktasıdır; aşağıda kodla göreceksiniz.

**Değişiklik akışı** kaynak sistemden gelir. Örneğin Google Drive API'sinin belgelerine göre (Aralık 2026): `changes.getStartPageToken` o anki durum için bir sayfa belirteci (**page token**) verir. `changes.list` bu belirteçten sonraki değişiklikleri eskiden yeniye sıralı döndürür. Cevapta `nextPageToken` varsa sonraki sayfa okunur; yoksa cevaptaki `newStartPageToken` saklanır ve bir sonraki tur ondan başlar. `includeRemoved` parametresi kaldırılan öğelerin cevaba girip girmeyeceğini belirler. `changes.watch` ile değişiklik bildirimlerine abone olunabilir, ama belgelere göre bildirimler değişikliğin ayrıntısını içermez; hattın yine `changes.list`'i çağırması gerekir. Veritabanlarında aynı işi değişiklik verisi yakalama (**change data capture**, CDC) görür.

<RagIncrementalIndexingDecisionDiagram />

Uygulamada üç yöntem birlikte kullanılır: Değişiklik akışı ya da değiştirilme zamanı adayları seçer, içerik parmak izi kesin kararı verir. Belirli aralıklarla da bütün kaynağı tarayan bir **mutabakat** (**reconciliation**) turu çalıştırılır. Bu tur, akıştan kaçan olayları ve yanlış zamanları yakalar.

## Kayıt defteri

Değişikliği bulmak için her belge hakkında en son ne bildiğinizi bir yerde saklamanız gerekir. Bu yapıya kayıt defteri (**record manager** ya da **registry**) denir. Bu sayfadaki defter her belge için dört şey tutar:

| Alan | Örnek | Ne için? |
| --- | --- | --- |
| `zaman` | `200` | Hızlı yol: zaman aynıysa belgeyi okumadan atla |
| `iz` | `sha256(hat sürümü + üst veri + metin)` | Kesin karar: içerik ya da üst veri değişti mi? |
| `parcalar` | `{"a41134f3-…", "dda991b2-…"}` | Belgenin indeksteki bütün parça kimlikleri: güncelleme ve silme için |
| `ozetler` | `{sha256(parça metni), …}` | Parça metinlerinin özetleri; [Belge silme](./document-deletion) sayfasında gömme önbelleğini temizlemek için |

Gerçek bir hatta defter bellekte değil, küçük bir veritabanı tablosunda durur. İki kural önemlidir:

1. **Defteri indeksten sonra yazın.** Defter önce yazılır ve indeks yazması yarıda kalırsa, bir sonraki tur belgeyi "işlendi" sanar ve atlar; değişiklik hiçbir zaman indekse girmez. Tersi güvenlidir: indeks yazıldı ama defter yazılamadıysa sonraki tur aynı işi tekrar yapar. Kararlı kimlikler sayesinde bu tekrar kopya üretmez ([Belge indeksleme](./document-indexing)).
2. **Defteri indeksle düzenli karşılaştırın.** Defterdeki parça kimlikleriyle indeksteki kimlikler ayrışabilir: biri indeksi elle temizler, bir yedek geri yüklenir. Karşılaştırma, defterde olup indekste olmayan ve indekste olup defterde olmayan kimlikleri listeler.

## Artımlı indeksleme turu

Aşağıdaki kod [Belge indeksleme](./document-indexing) sayfasındaki oyuncak indeksi kullanır; önce o sayfadaki `OyuncakIndeks` kodunu aynı dosyaya koyun. Kaynak, belge adından `(metin, zaman, üst veri)` üçlüsüne giden bir sözlüktür; `zaman` dosyanın değiştirilme zamanını temsil eden bir tam sayıdır. Basit olsun diye her satır bir parçadır.

```python
import json

HAT_SURUMU = "parcalayici-1"


def parcala(metin):
    return [satir.strip() for satir in metin.splitlines() if satir.strip()]


def parmak_izi(metin, ust_veri):
    return ozet(HAT_SURUMU + "\n" + json.dumps(ust_veri, sort_keys=True) + "\n" + metin)


def artimli_indeksle(indeks, defter, kaynak, tam_liste=True):
    sayac = Counter()
    for belge, (metin, zaman, ust_veri) in kaynak.items():
        onceki = defter.get(belge)
        if onceki and onceki["zaman"] == zaman:
            sayac["atlandı (zaman aynı)"] += 1
            continue
        iz = parmak_izi(metin, ust_veri)
        if onceki and onceki["iz"] == iz:
            onceki["zaman"] = zaman
            sayac["atlandı (içerik aynı)"] += 1
            continue
        yeni = kayitlari_hazirla(belge, parcala(metin), ust_veri)
        eski_kimlikler = onceki["parcalar"] if onceki else set()
        for kayit in yeni:
            if kayit["kimlik"] in eski_kimlikler:
                indeks.ust_veriyi_guncelle(kayit)
            else:
                indeks.yaz(kayit)
                sayac["parça yazıldı"] += 1
        for kimlik in eski_kimlikler - {k["kimlik"] for k in yeni}:
            indeks.sil(kimlik)
            sayac["parça silindi"] += 1
        defter[belge] = {"zaman": zaman, "iz": iz, "parcalar": {k["kimlik"] for k in yeni},
                         "ozetler": {ozet(k["metin"]) for k in yeni}}
        sayac["güncellendi" if onceki else "yeni"] += 1
    if tam_liste:
        for belge in set(defter) - set(kaynak):
            for kimlik in defter.pop(belge)["parcalar"]:
                indeks.sil(kimlik)
                sayac["parça silindi"] += 1
            sayac["kaynaktan kalkmış"] += 1
    return dict(sayac)
```

`artimli_indeksle` her belge için diyagramdaki soruları sırayla sorar:

- Zaman defterdekiyle aynıysa belgeyi hiç okumadan atlar.
- Zaman farklı ama parmak izi aynıysa yalnızca yeni zamanı deftere yazar. `json.dumps(..., sort_keys=True)`, üst veri sözlüğünü her seferinde aynı sırayla metne çevirir; yoksa aynı üst veri farklı bir özet verebilirdi.
- Parmak izi değiştiyse belgeyi parçalar ve parça kimliklerini defterdeki eski kimliklerle karşılaştırır. Eski kümede olan kimliğin yalnızca üst verisini günceller; yeni kimliği gömer ve yazar; eski kümede olup yeni kümede olmayan kimliği siler.
- `tam_liste=True` ise, son olarak defterde olup kaynakta olmayan belgelerin bütün parçalarını siler.

Şimdi üç belgelik bir kaynakla üç tur çalıştıralım. İkinci turdan önce `izin.md`'nin yalnızca zamanı değişiyor (içerik aynı), `uzaktan.md`'nin bir cümlesi değişiyor ve `egitim.md` ekleniyor. Bu kod önceki kodların devamıdır.

```python
erisim = {"erisim": "tum-calisanlar"}
kaynak = {
    "izin.md": ("Yıllık izin 14 ile 26 gün arasındadır.\nİzin devredilebilir.", 100, erisim),
    "uzaktan.md": ("Haftada iki gün uzaktan çalışılabilir.\n"
                   "Günler yöneticiyle planlanır.", 100, erisim),
    "masraf.md": ("Yol masrafı fişle ödenir.\nForm ay sonunda teslim edilir.", 100, erisim),
}
indeks, defter = OyuncakIndeks(), {}


def tur(ad, **secenekler):
    once = GOMME_CAGRISI[indeks.model]
    sonuc = artimli_indeksle(indeks, defter, kaynak, **secenekler)
    print(f"{ad}: {sonuc} | gömme: {GOMME_CAGRISI[indeks.model] - once}")


tur("1. tur")
kaynak["izin.md"] = (kaynak["izin.md"][0], 200, erisim)
kaynak["uzaktan.md"] = ("Haftada üç gün uzaktan çalışılabilir.\n"
                        "Günler yöneticiyle planlanır.", 200, erisim)
kaynak["egitim.md"] = ("Yılda iki eğitim hakkı vardır.", 200, erisim)
tur("2. tur")
tur("3. tur")
```

```text
1. tur: {'parça yazıldı': 6, 'yeni': 3} | gömme: 6
2. tur: {'atlandı (içerik aynı)': 1, 'parça yazıldı': 2, 'parça silindi': 1, 'güncellendi': 1, 'atlandı (zaman aynı)': 1, 'yeni': 1} | gömme: 2
3. tur: {'atlandı (zaman aynı)': 4} | gömme: 0
```

- **1. tur:** Defter boş, üç belge de yeni. Altı parça gömüldü.
- **2. tur:** `izin.md`'nin zamanı değişti ama parmak izi aynı kaldı: atlandı. `masraf.md`'nin zamanı aynı: atlandı. `uzaktan.md` güncellendi: bir parça yazıldı, bir parça silindi. `egitim.md` yeni: bir parça yazıldı. Toplam 2 gömme. Aynı anda indekste 7 parça var; her şeyi baştan yazmak 7 gömme tutardı.
- **3. tur:** Hiçbir şey değişmedi. Dört belge de zamanına bakılarak atlandı, gömme yok. Belge indeksleme sayfasındaki ikinci çalıştırmanın 5 gömmesi burada 0'a indi.

## Parça düzeyinde yeniden kullanım

İkinci turda `uzaktan.md` iki parçadan oluşuyordu ve yalnızca biri değişti. Değişmeyen cümlenin kimliği belge kimliğinden ve kendi metninin özetinden üretildiği için aynı kaldı. Kod bu kimliği eski kümede buldu ve yalnızca üst verisini güncelledi; cümle yeniden gömülmedi.

<RagIncrementalIndexingChunkDiffDiagram />

Bu tasarruf, uzun ve sık düzenlenen belgelerde (wiki sayfaları, sözleşme taslakları, ürün kılavuzları) büyür: 80 parçalık bir sayfada bir paragraf düzeltildiğinde bir ya da iki parça gömülür. Konum kimlikleri bu tasarrufu yapamaz: başa eklenen bir paragraf bütün sıraları kaydırır ([Belge indeksleme](./document-indexing)).

::: warning Bağlamsal ve geç parçalama parça düzeyindeki tasarrufu bozar
Parça düzeyinde yeniden kullanım, bir parçanın vektörünün yalnızca o parçanın metnine bağlı olduğunu varsayar. [Bağlamsal parçalamada](./contextual-chunking) her parçanın başına eklenen bağlam cümlesi bütün belgeye bakılarak üretilir; belgenin başka bir yerindeki değişiklik bu cümleyi değiştirebilir. [Geç parçalamada](./late-chunking) her parçanın vektörü bütün belgeyle birlikte hesaplanır; tek bir cümle değişince bütün parça vektörleri değişir. Bu yöntemleri kullanıyorsanız değişen belgenin bütün parçalarını yeniden işleyin ve kimliği metnin değil, indekslenen girdinin (bağlam ve metin) özetinden üretin. Değişmeyen belgeleri atlamak yine işe yarar.
:::

## Silinen belgeleri bulmak

Silinen bir belge kaynakta yoktur; ona bakarak hiçbir şey öğrenemezsiniz. Artımlı bir hat silinen belgeyi iki yoldan biriyle fark eder:

- **Tam liste:** Kaynağın o anki bütün belge listesini alır ve defterle karşılaştırırsınız. Defterde olup listede olmayan belge kaynaktan kalkmıştır. Koddaki `tam_liste=True` bunu yapar.
- **Değişiklik akışı:** Kaynak silmeyi bir olay olarak bildirir (Drive'da `includeRemoved`). Olay kaçarsa belge indekste sonsuza kadar kalır; bu yüzden düzenli bir tam liste karşılaştırması yine gerekir.

Tam liste karşılaştırmasının tehlikeli bir yanı vardır: "listede olmayan" ile "silinen" aynı şey değildir. Kaynağın API'si hata verip boş bir liste döndürürse, sayfalama yarıda kalırsa ya da hat yanlışlıkla tek bir klasörü tararsa, kod geri kalan bütün belgeleri silinmiş sayar. Aşağıdaki kod önceki kodun devamıdır. Önce `uzaktan.md`'nin erişimini değiştiriyor (bunu bir sonraki bölümde inceleyeceğiz), sonra bir silme sigortası ekliyor.

```python
kaynak["uzaktan.md"] = (kaynak["uzaktan.md"][0], 300, {"erisim": "yoneticiler"})
tur("4. tur")
print([k["erisim"] for k in indeks.kayitlar.values() if k["belge"] == "uzaktan.md"])
herkese_acik = lambda kayit: kayit["erisim"] == "tum-calisanlar"
print(indeks.sozcuk_ara("uzaktan çalışma", filtre=herkese_acik))


def silme_sigortasi(kaynak, defter, en_az_oran=0.5):
    if len(kaynak) < en_az_oran * len(defter):
        raise RuntimeError(f"kaynak {len(kaynak)} belge döndürdü, defterde {len(defter)} var")


yarim_tarama = {"izin.md": kaynak["izin.md"]}
try:
    silme_sigortasi(yarim_tarama, defter)
except RuntimeError as hata:
    print("durduruldu:", hata)

del kaynak["masraf.md"]
silme_sigortasi(kaynak, defter)
tur("5. tur")
```

```text
4. tur: {'atlandı (zaman aynı)': 3, 'güncellendi': 1} | gömme: 0
['yoneticiler', 'yoneticiler']
[]
durduruldu: kaynak 1 belge döndürdü, defterde 4 var
5. tur: {'atlandı (zaman aynı)': 3, 'parça silindi': 2, 'kaynaktan kalkmış': 1} | gömme: 0
```

`yarim_tarama` dört belgeden yalnızca birini içeren bozuk bir tarama sonucunu temsil ediyor. Sigorta bunu yakaladı ve tur hiç başlamadı; sigorta olmasaydı `artimli_indeksle` üç belgenin bütün parçalarını silerdi. Beşinci turda ise gerçekten silinen `masraf.md` sigortadan geçti ve iki parçası indeksten çıktı.

Buradaki oran (yüzde 50) bir örnektir; kendi kaynağınızın normal değişim hızına göre seçin. Bazı ekipler mutlak bir sınır da koyar: "bir turda en fazla 500 belge silinebilir, fazlası için insan onayı gerekir."

::: warning Kısmi liste ile tam liste temizliği bir arada kullanılmaz
"Silinenleri bul" mantığı, kaynağın gerçekten bütün belgeleri döndürdüğü varsayımına dayanır. Hattı bir alt klasörle, bir tarih aralığıyla ya da bir sayfa sınırıyla çalıştırıyorsanız tam liste temizliğini kapatın (`tam_liste=False`) ya da karşılaştırmayı yalnızca taranan kapsamdaki belgelerle yapın. Her turda kaynaktan gelen belge sayısını kaydedin ve ani düşüşlerde turu durdurun.
:::

## Erişim değişikliği: yeniden gömmeden güncellemek

Dördüncü turda `uzaktan.md`'nin metni aynı kaldı, yalnızca erişimi `tum-calisanlar`'dan `yoneticiler`'e daraldı. Parmak izi üst veriyi de içerdiği için değişti ve belge "güncellendi" olarak işlendi. Ama parça metinleri aynı olduğu için kimlikler de aynıydı; kod yalnızca `ust_veriyi_guncelle` çağırdı ve gömme sayısı 0 kaldı. Çıktının ikinci satırı iki parçanın da yeni erişim değerini taşıdığını, üçüncü satırı ise herkese açık filtreyle yapılan aramanın artık bu parçaları bulmadığını gösteriyor.

::: danger Parmak izine yalnızca metni koymak erişim değişikliğini kaçırır
Parmak izi yalnızca belge metninden üretilseydi dördüncü tur `uzaktan.md`'yi "içerik aynı" diye atlardı. İndeksteki parçalar `tum-calisanlar` erişimiyle kalır ve belge yalnızca yöneticilere açıldığı halde bütün çalışanların sorularına cevap kaynağı olmaya devam ederdi. Bu sessiz bir yetki sızıntısıdır: ne hata verir ne de bir aramada göze çarpar.

Düzeltme iki katmanlıdır. Birincisi, erişim ve kiracı alanlarını parmak izine katın ve bu alanlar değişince parçaların üst verisini hemen güncelleyin; yeniden gömme gerekmez. İkincisi, yalnızca indekse güvenmeyin: erişim değişiklikleri kaynakta anında geçerli olur, indeks ise bir sonraki tura kadar eski kalır. Hassas sistemlerde getirilen parçaların erişimini sorgu anında kaynak sistemden ya da yetki servisinden yeniden doğrulayın ([Belge güncelleme](./document-updates), [Çok kiracılı RAG](./multi-tenant-rag)).
:::

## LangChain'in index fonksiyonu

Bu sayfadaki fikirlerin hazır bir uygulaması LangChain'in `index` fonksiyonudur. Başvuru belgelerine göre (Aralık 2026, `langchain-core`), fonksiyon her belgenin özetini bir kayıt defterinde (`RecordManager`) tutar, değişmemiş belgeleri atlar ve `cleanup` parametresiyle eski kayıtları temizler:

| `cleanup` | Belgelerdeki tanım (özet) | Bu sayfadaki karşılığı |
| --- | --- | --- |
| `None` | Hiçbir belgeyi silmez | Temizlik yok |
| `"incremental"` | Bu turda görülen kaynak kimliklerine ait olup güncellenmemiş kayıtları siler; temizlik indeksleme sırasında sürekli yapılır | Değişen belgenin eski parçalarını silmek (`tam_liste=False`) |
| `"full"` | Bu turda yükleyicinin döndürmediği bütün belgeleri siler; temizlik bütün belgeler indekslendikten sonra yapılır | `tam_liste=True` |
| `"scoped_full"` | `full` gibidir ama yalnızca bu turda görülen kaynak kimliklerine ait kayıtları siler | Kapsamı sınırlı tam temizlik |

Belgelerde dikkat çeken birkaç not var:

- `full` kipi için: yükleyici veri kümesinin bir alt kümesini değil, tamamını döndürmelidir. Yukarıdaki silme sigortasının koruduğu durum budur.
- `full` kipinde temizlik sona kaldığı için, tur sürerken kullanıcılar aynı içeriğin kopyalarını görebilir.
- `incremental` kipi yalnızca bu turda görülen kaynak kimliklerine bakar. Bu tanıma göre, kaynaktan tamamen kalkmış bir belgenin kayıtları bu kipte silinmez; onun için `full` ya da ayrı bir silme akışı gerekir.
- `scoped_full` kipi `langchain-core` 0.3.25 sürümünde eklendi. Defter anahtarlarını üreten `key_encoder` parametresi 0.3.66'da eklendi; varsayılanı `"sha1"`'dir ve belgeler SHA-1'in çakışmaya dayanıklı olmadığını, kararlı bir saldırganın aynı anahtara düşen iki farklı metin üretebileceğini belirtir. Anahtar üreticiyi değiştirenlerin kopyalardan kaçınmak için indeksi de yenilemesi gerekir.

Bu sayfadaki kod parmak izi için SHA-256 kullanır. Dışarıdan gelen içeriği indeksliyorsanız (kullanıcı yüklemeleri, web sayfaları) aynı nedenle çakışmaya dayanıklı bir özet seçin.

## Tuzaklar ve güvenlik

::: warning Değiştirilme zamanına tek başına güvenmek
Zaman, içerik değişmeden değişebilir (yeniden klonlama, yedekten geri yükleme) ya da içerik değiştiği halde aynı kalabilir (zamanı koruyan kopyalama, saati yanlış bir sunucu). Zamanı yalnızca "kesin aynı" kararı için hızlı yol olarak kullanın ve düzenli bir mutabakat turunda bütün belgelerin parmak izini yeniden hesaplayın.
:::

::: warning Hat sürümünü parmak izine koymamak
Parçalama ayarını değiştirdiniz ama parmak izi yalnızca metne bakıyorsa, hiçbir belge yeniden parçalanmaz ve indeks eski ayarla kalır. Hat sürümünü parmak izine katın. Gömme modelini değiştirmek ise artımlı bir tur değildir: eski ve yeni vektörler aynı indekste karışamaz ([Yeniden indeksleme](./re-indexing)).
:::

::: warning Değişiklik akışının belirtecini kaybetmek
Değişiklik akışı, kaldığınız yeri gösteren bir belirtece dayanır. Belirteci tur bittikten sonra, indeks ve defter yazıldıktan sonra saklayın; önce saklarsanız yarıda kalan bir turun değişiklikleri bir daha gelmez. Belirteç kaybolursa ya da kaynak onu artık kabul etmezse, akıştan devam etmeye çalışmayın: bir mutabakat turu çalıştırın.
:::

::: warning Aynı anda iki indeksleyici
İki tur aynı anda çalışırsa (zamanlanmış bir iş ile elle başlatılan bir iş gibi) aynı defteri okuyup birbirinin yazdığını ezebilir. Bir tur başlarken bir kilit alın ve aynı kaynağı aynı anda yalnızca bir sürecin işlemesini sağlayın. Belgeye ait olayların sırası karıştığında ne olduğunu [Belge güncelleme](./document-updates) sayfasında göreceksiniz.
:::

::: danger Silinen belge indekste yaşamaya devam eder
Silmeyi fark etmeyen bir artımlı hat, kaynakta silinmiş belgeleri aramada göstermeye devam eder. Silinen belge geri çekilmiş bir politika, hatalı yüklenmiş gizli bir dosya ya da silinmesi istenmiş kişisel veri olabilir. Silme olaylarını işleyin, düzenli bir tam liste karşılaştırması yapın ve kaynaktan kalkan belgenin parçalarını yalnızca indeksten değil, önbelleklerden ve diğer kopyalardan da temizleyin ([Belge silme](./document-deletion)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Artımlı indeksleme | Incremental indexing | İndeksi baştan kurmadan yalnızca yeni, değişen ve silinen belgeleri işlemek. |
| Değiştirilme zamanı | Modification time (mtime) | Dosyanın ya da kaydın son değiştiği an; ucuz ama güvenilmez bir değişiklik işareti. |
| Parmak izi | Fingerprint | Belgenin metninden, üst verisinden ve hat sürümünden üretilen özet. |
| Kayıt defteri | Record manager, registry | Her belge için zamanı, parmak izini ve parça kimliklerini tutan yapı. |
| Değişiklik akışı | Change feed | Kaynak sistemin son taramadan beri değişen ve silinen öğeleri bildirdiği liste. |
| Değişiklik verisi yakalama | Change data capture (CDC) | Veritabanındaki değişiklikleri olay olarak dışarı aktarmak. |
| Sayfa belirteci | Page token | Değişiklik akışında kalınan yeri gösteren değer. |
| Mutabakat | Reconciliation | Bütün kaynağı tarayıp indeksle ve defterle karşılaştıran düzeltme turu. |
| Temizlik kipi | Cleanup mode | LangChain `index` fonksiyonunda eski kayıtların ne zaman silineceğini belirleyen seçenek. |
| Silme sigortası | Deletion guard | Kaynaktan gelen liste beklenmedik kadar küçükse silmeyi durduran denetim. |

## Özet

::: tip Özet
- Artımlı indeksleme her turda yalnızca yeni, değişen ve kaynaktan kalkmış belgeleri işler; maliyeti düşürür ve indeksi daha sık güncellemeyi mümkün kılar.
- Değiştirilme zamanı ucuz ama güvenilmez bir hızlı yoldur; içerik parmak izi kesin kararı verir; değişiklik akışı yalnızca değişenleri ve silinenleri getirir. Düzenli bir mutabakat turu kaçanları yakalar.
- Parmak izi metnin yanında hat sürümünü ve erişim gibi üst veri alanlarını da içermelidir.
- Kayıt defteri her belgenin zamanını, parmak izini ve parça kimliklerini tutar; indeksten sonra yazılır.
- İçerik kimlikleri sayesinde değişen bir belgede yalnızca değişen parçalar gömülür; örnekte ikinci tur 7 yerine 2 gömmeyle bitti. Bağlamsal ve geç parçalama bu tasarrufu bozar.
- Silinen belgeleri bulmak tam listeye ya da silme olaylarına dayanır; kısmi bir liste her şeyi silebilir, bir silme sigortası bunu önler.
- Erişim değişikliği yeniden gömme gerektirmez ama kaçırılırsa sessiz bir yetki sızıntısı olur.
- LangChain'in `index` fonksiyonu (Aralık 2026) aynı fikirleri `None`, `incremental`, `full` ve `scoped_full` temizlik kipleriyle sunar; `full` kipi yükleyicinin bütün veri kümesini döndürmesini ister.
:::

## Kaynaklar

- [LangChain başvuru belgeleri: index fonksiyonu](https://reference.langchain.com/python/langchain-core/indexing/api/index)
- [Google Drive API belgeleri: Retrieve changes](https://developers.google.com/workspace/drive/api/guides/manage-changes)
