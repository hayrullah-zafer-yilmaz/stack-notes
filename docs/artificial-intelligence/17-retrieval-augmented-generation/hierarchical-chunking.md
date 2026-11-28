---
title: Hiyerarşik parçalama (Hierarchical Chunking)
description: Belgenin bölüm, alt bölüm ve paragraf yapısını bir ağaç olarak okumak, her parçaya bölüm yolunu ve düzeyini taşımak, uzun bölümleri bölüp küçük bölümleri dal sınırını aşmadan birleştirmek, bölüm yolunu filtrede, bağlamda ve atıfta kullanmak, tarihli hazır araçlar (LangChain, Unstructured, Docling, LlamaIndex), tuzaklar ve bölüm düzeyindeki erişim kuralları.
---

# Hiyerarşik parçalama (Hierarchical Chunking)

Bir politika belgesi, bir kullanım kılavuzu ya da bir sözleşme rastgele cümlelerden oluşmaz. Yazarı metni bölümlere, alt bölümlere ve paragraflara ayırmış, her birine bir başlık vermiştir. Hiyerarşik parçalama, bu yapıyı atmadan parçalara taşır: her parça hangi bölümün hangi alt bölümünden geldiğini bilir. Bu sayfada belgeyi bir ağaç olarak okumayı, ağaçtan parça üretmeyi, boyut sınırlarını yapıyı bozmadan uygulamayı ve bölüm yolunun getirme ile cevap üretmede nasıl kullanıldığını göreceksiniz.

::: info Bu konuda
- Belge bir ağaçtır: başlıklar, düzeyler ve bölüm yolu
- Ağaçtan parçaya: Python ile hiyerarşik parçalayıcı
- Boyut sınırları: uzun bölümü bölmek, küçük bölümleri birleştirmek
- Bölüm yolunu filtrede, bağlamda ve atıfta kullanmak
- Hazır araçlar: tarihli örnekler
- Hiyerarşik parçalama ile hiyerarşik RAG arasındaki fark
- Tuzaklar ve güvenlik
:::

## Belge bir ağaçtır

[Belgeyi parçalama](./document-chunking) sayfasında parçalamanın neden gerektiğini, [Özyinelemeli parçalama](./recursive-chunking) sayfasında da metni paragraf, satır ve cümle sınırlarından bölmeyi gördünüz. Bu yöntemler metni düz bir karakter dizisi gibi ele alır. Oysa çoğu belgenin bir iskeleti vardır:

```text
İzin Politikası                      (düzey 1)
├── 1. Yıllık izin                   (düzey 2)
│   ├── 1.1 Hak edilen süre          (düzey 3)
│   └── 1.2 Devretme                 (düzey 3)
└── 2. Hastalık izni                 (düzey 2)
    └── 2.1 Rapor teslimi            (düzey 3)
```

Bu yapıya ağaç (**tree**) denir. En üstteki düğüm (**node**) belgenin kendisidir, onun altındaki düğümler bölümler, onların altındakiler alt bölümlerdir. Bir düğümün altındaki düğümler onun çocuklarıdır (**children**), üstündeki düğüm de ebeveynidir (**parent**). Her düğümün kendi paragrafları olabilir.

Hiyerarşik parçalama (**hierarchical chunking**) üç kural izler:

1. **Parça sınırları bölüm sınırlarıyla çakışır.** Bir parça iki ayrı bölümün metnini karıştırmaz. "Devretme" kuralı ile "Hastalık izni" kuralı aynı parçaya düşmez.
2. **Her parça bölüm yolunu taşır.** Bölüm yolu (**section path**), kökten parçanın bulunduğu bölüme kadar başlıkların sırasıdır: `İzin Politikası > 1. Yıllık izin > 1.1 Hak edilen süre`. Arayüzlerde bunun adı çoğu zaman ekmek kırıntısıdır (**breadcrumb**).
3. **Boyut sınırları yapıya göre uygulanır.** Çok uzun bir bölüm yine bölünür, ama önce paragraf sınırlarından; çok kısa bölümler birleştirilir, ama yalnızca aynı dalın içinde.

Belgenin yapısını çıkarmak ayrı bir iştir. Markdown'da başlıklar `#` işaretleriyle, HTML'de `<h1>` ile `<h6>` arasındaki etiketlerle, Word'de başlık stilleriyle belirtilir. PDF'de ise başlık çoğu zaman yalnızca daha büyük ya da kalın yazılmış bir satırdır ve ayrıştırıcının bunu tahmin etmesi gerekir. Bu adım [Belge ayrıştırma](./document-parsing) sayfasında anlatılıyor. Bu sayfa, yapının çıkarıldığını varsayar ve Markdown ile çalışır.

<RagHierarchicalChunkingTreeDiagram />

## Ağaçtan parçaya

Aşağıdaki kod iki adımda çalışır. `agac_kur`, Markdown metnini satır satır okuyup bir ağaç kurar. `parcala`, ağacı yukarıdan aşağıya dolaşır ve paragrafı olan her düğüm için bir parça üretir. Örnek belge kurgusal bir şirketin izin politikasıdır.

```python
belge = """# İzin Politikası
Bu politika bütün çalışanlar için geçerlidir.

## 1. Yıllık izin
### 1.1 Hak edilen süre
Kıdemi bir ile beş yıl arasında olan çalışanın yıllık izni 14 gündür.

Kıdemi beş ile on beş yıl arasında olanın izni 20 gündür.
### 1.2 Devretme
Kullanılmayan izin bir sonraki yıla devredilebilir.
## 2. Hastalık izni
Hastalık izninde rapor zorunludur.
### 2.1 Rapor teslimi
Rapor üç iş günü içinde sisteme yüklenir."""


def agac_kur(metin):
    kok = {"baslik": "", "duzey": 0, "paragraflar": [], "cocuklar": []}
    yigin = [kok]
    satirlar = []

    def paragrafi_kapat():
        paragraf = " ".join(satirlar)
        if paragraf:
            yigin[-1]["paragraflar"].append(paragraf)
        satirlar.clear()

    for satir in metin.splitlines():
        if satir.startswith("#"):
            paragrafi_kapat()
            duzey = len(satir) - len(satir.lstrip("#"))
            dugum = {"baslik": satir.lstrip("#").strip(), "duzey": duzey,
                     "paragraflar": [], "cocuklar": []}
            while yigin[-1]["duzey"] >= duzey:
                yigin.pop()
            yigin[-1]["cocuklar"].append(dugum)
            yigin.append(dugum)
        elif satir.strip():
            satirlar.append(satir.strip())
        else:
            paragrafi_kapat()
    paragrafi_kapat()
    return kok


def parcala(dugum, yol=(), parcalar=None):
    if parcalar is None:
        parcalar = []
    if dugum["baslik"]:
        yol = yol + (dugum["baslik"],)
    if dugum["paragraflar"]:
        parcalar.append({"kimlik": f"p{len(parcalar)}", "yol": list(yol),
                         "duzey": dugum["duzey"], "metin": "\n".join(dugum["paragraflar"])})
    for cocuk in dugum["cocuklar"]:
        parcala(cocuk, yol, parcalar)
    return parcalar


parcalar = parcala(agac_kur(belge))
for parca in parcalar:
    print(parca["kimlik"], parca["duzey"], " > ".join(parca["yol"]))
    for paragraf in parca["metin"].split("\n"):
        print("     ", paragraf)
```

```text
p0 1 İzin Politikası
      Bu politika bütün çalışanlar için geçerlidir.
p1 3 İzin Politikası > 1. Yıllık izin > 1.1 Hak edilen süre
      Kıdemi bir ile beş yıl arasında olan çalışanın yıllık izni 14 gündür.
      Kıdemi beş ile on beş yıl arasında olanın izni 20 gündür.
p2 3 İzin Politikası > 1. Yıllık izin > 1.2 Devretme
      Kullanılmayan izin bir sonraki yıla devredilebilir.
p3 2 İzin Politikası > 2. Hastalık izni
      Hastalık izninde rapor zorunludur.
p4 3 İzin Politikası > 2. Hastalık izni > 2.1 Rapor teslimi
      Rapor üç iş günü içinde sisteme yüklenir.
```

Kodun önemli noktaları:

- `yigin`, o an içinde bulunduğumuz bölümlerin listesidir: kök, bölüm, alt bölüm. Yeni bir başlık geldiğinde, düzeyi yeni başlığınkinden küçük olan bir düğüme ulaşana kadar yığından düğüm çıkarılır. `### 1.2 Devretme` geldiğinde `1.1` yığından çıkar ve `1.2`, `1. Yıllık izin`in ikinci çocuğu olur. `## 2. Hastalık izni` geldiğinde ise `1.2` ve `1.` birlikte çıkar.
- Boş satır bir paragrafı kapatır. `1.1` bölümündeki iki cümle arasında boş satır olduğu için iki ayrı paragraf olarak saklandı; parça metninde aralarında `\n` duruyor. Bu ayrım bir sonraki adımda işe yarayacak.
- `parcala` özyinelemelidir: bir düğümü işledikten sonra aynı fonksiyonu çocukları için çağırır ve bölüm yolunu bir demet (`tuple`) olarak aşağı taşır.
- `1. Yıllık izin` düğümünün kendi paragrafı yok; yalnızca başlığı ve çocukları var. Bu yüzden ondan parça üretilmedi. Başlığı yine de kaybolmadı: iki çocuğunun yolunda duruyor.

Çıktıdaki `p3` ile `p4`'ü karşılaştırın. İkisi de "rapor" sözcüğünü içeriyor, ama biri `2. Hastalık izni` bölümünün kendi paragrafı (düzey 2), öbürü onun alt bölümü (düzey 3). Sabit boyutlu bir parçalayıcı bu iki cümleyi rastgele bir sınırdan bölebilir ya da `1.2 Devretme` cümlesiyle aynı parçaya koyabilirdi.

::: tip Akılda tutun
Hiyerarşik parçalayıcı önce belgenin ağacını kurar, sonra parçaları bu ağaçtan üretir. Her parça, metninin yanında bölüm yolunu ve düzeyini taşır; parça sınırları hiçbir zaman iki bölümü karıştırmaz.
:::

## Boyut sınırları: bölmek ve birleştirmek

Yazarlar bölümleri anlam için ayırır, boyut için değil. Bir bölüm üç sayfa, yanındaki bölüm tek satır olabilir. Gömme modelinin bir girdi sınırı vardır ve çok kısa parçalar da aramada zayıf kalır ([Parça boyutu](./chunk-size)). Bu yüzden hiyerarşik parçalayıcılar iki düzeltme yapar:

- **Bölme:** Sınırı aşan bölüm, önce paragraf sınırlarından bölünür. Her parça aynı bölüm yolunu taşır ve "1/2, 2/2" gibi bir kısım numarası alır.
- **Birleştirme:** Art arda gelen iki küçük parça, yalnızca aynı daldaysa birleştirilir. Aynı dal, ya biri öbürünün alt bölümü ya da ikisi aynı ebeveynin çocuğu demektir. Birleşen parçanın yolu, iki yolun ortak başı olur; alt bölümün başlığı metnin içine yazılır.

Aşağıdaki kod önceki kodun devamıdır. Ölçü olarak sözcük sayısını kullanıyor: en çok 15, en az 8 sözcük. Bu sayılar örneği okunur tutmak için seçildi; gerçek sistemlerde sınır token ile ölçülür ([Token tabanlı parçalama](./token-based-chunking)).

```python
EN_COK = 15
EN_AZ = 8


def sozcuk_sayisi(metin):
    return len(metin.split())


def bol(parca):
    gruplar, grup = [], []
    for paragraf in parca["metin"].split("\n"):
        if grup and sozcuk_sayisi(" ".join(grup + [paragraf])) > EN_COK:
            gruplar.append(grup)
            grup = []
        grup.append(paragraf)
    gruplar.append(grup)
    return [dict(parca, kimlik=f"{parca['kimlik']}.{i}", metin="\n".join(g),
                 kisim=f"{i}/{len(gruplar)}")
            for i, g in enumerate(gruplar, start=1)]


def ayni_dal(a, b):
    kisa, uzun = sorted([a["yol"], b["yol"]], key=len)
    return uzun[:len(kisa)] == kisa or a["yol"][:-1] == b["yol"][:-1]


def birlestir(a, b):
    ortak = []
    for x, y in zip(a["yol"], b["yol"]):
        if x != y:
            break
        ortak.append(x)
    satirlar = []
    for p in (a, b):
        on_ek = f"{p['yol'][-1]}: " if len(p["yol"]) > len(ortak) else ""
        satirlar.append(on_ek + p["metin"])
    return {"kimlik": a["kimlik"] + "+" + b["kimlik"], "yol": ortak,
            "duzey": len(ortak), "metin": "\n".join(satirlar)}


def boyuta_uydur(parcalar):
    sonuc = []
    for parca in parcalar:
        if sozcuk_sayisi(parca["metin"]) > EN_COK:
            sonuc.extend(bol(parca))
            continue
        onceki = sonuc[-1] if sonuc else None
        if (onceki and ayni_dal(onceki, parca)
                and sozcuk_sayisi(onceki["metin"]) < EN_AZ
                and sozcuk_sayisi(parca["metin"]) < EN_AZ
                and sozcuk_sayisi(onceki["metin"] + " " + parca["metin"]) <= EN_COK):
            sonuc[-1] = birlestir(onceki, parca)
        else:
            sonuc.append(parca)
    return sonuc


uygun = boyuta_uydur(parcalar)
for parca in uygun:
    etiket = f" ({parca['kisim']})" if "kisim" in parca else ""
    print(f"{parca['kimlik']:6}{sozcuk_sayisi(parca['metin']):>3} sözcük  "
          f"{' > '.join(parca['yol'])}{etiket}")
```

```text
p0      6 sözcük  İzin Politikası
p1.1   12 sözcük  İzin Politikası > 1. Yıllık izin > 1.1 Hak edilen süre (1/2)
p1.2   11 sözcük  İzin Politikası > 1. Yıllık izin > 1.1 Hak edilen süre (2/2)
p2      6 sözcük  İzin Politikası > 1. Yıllık izin > 1.2 Devretme
p3+p4  14 sözcük  İzin Politikası > 2. Hastalık izni
```

Çıktıda üç ayrı karar görülüyor:

- `p1`'in iki paragrafı toplam 23 sözcük tutuyordu ve 15 sınırını aştı. `bol` onu paragraf sınırından ikiye ayırdı. İki kısım da aynı yolu taşıyor; kısım numaraları (`1/2`, `2/2`) ikisinin aynı bölümün ardışık parçaları olduğunu söylüyor. Tek bir paragraf sınırı aşsaydı, o paragrafın cümlelerden ya da sözcüklerden bölünmesi gerekirdi; bu kod o durumu ele almıyor.
- `p3` (4 sözcük) ve `p4` (7 sözcük) ikisi de 8'den küçüktü ve aynı daldaydı: `p4`'ün yolu `p3`'ün yolunun devamı. Birleştiler; yeni parçanın yolu ortak baş olan `İzin Politikası > 2. Hastalık izni`, alt bölümün başlığı da metnin içine `2.1 Rapor teslimi:` diye yazıldı.
- `p2` (6 sözcük) de küçüktü ve hemen arkasından küçük `p3` geliyordu. Ama `p2` "Yıllık izin" dalında, `p3` "Hastalık izni" dalında. `ayni_dal` yanlış döndü ve birleştirme yapılmadı. Devretme kuralı ile hastalık kuralı aynı parçaya girseydi, "devretme" diye soran bir kullanıcıya hastalık raporu kuralı da gelirdi.

`p0` da küçük ama tek başına kaldı, çünkü arkasından gelen parça küçük değil. Hazır araçlar bu durumlar için farklı kurallar uygular; aşağıda örnekleri var.

<RagHierarchicalChunkingFitDiagram />

::: tip Akılda tutun
Boyut sınırlarını yapıya saygı göstererek uygulayın: uzun bölümü önce paragraf sınırlarından bölün ve yolunu her kısma kopyalayın; küçük bölümleri yalnızca aynı dalın içinde birleştirin.
:::

## Bölüm yolunu getirmede ve cevapta kullanmak

Bölüm yolu yalnızca bir etiket değildir. Bir RAG hattında (**pipeline**) üç yerde işe yarar.

**1. Filtre.** Kullanıcı "yıllık izinle ilgili" diye sorduğunda ya da arayüzde bir bölüm seçtiğinde, arama yalnızca o bölümün altındaki parçalarla sınırlanabilir. Bu bir üst veri filtresidir ([RAG'de üst veri filtreleme](./metadata-filtering)).

**2. Bağlamı düzenlemek.** Getirici (**retriever**) parçaları puan sırasıyla döndürür: önce `p3+p4`, sonra `p1.2`, sonra `p1.1` gelebilir. Bu sırayla prompt'a konan parçalar, belgenin akışını bozar; `p1.2` ("beş ile on beş yıl") `p1.1`'den ("bir ile beş yıl") önce okunur. Parçaları belge sırasına dizip her bölümün başına yolunu yazmak, modele hem sırayı hem de her cümlenin hangi kurala ait olduğunu verir. Bu, [Bağlamı birleştirme](./context-assembly) adımının bir parçasıdır.

**3. Atıf.** Cevabın altında "Kaynak: İzin Politikası > 2. Hastalık izni" yazmak, kullanıcıya belgenin neresine bakacağını söyler ([Kaynak gösterme](./source-attribution)).

Aşağıdaki kod önceki iki kodun devamıdır. `yol_altinda` bir yol önekine göre filtre uygular. `baglam_kur`, getiricinin bulduğu kimlikleri belge sırasına dizer ve yol değiştikçe bir başlık satırı ekler. Bulunan kimlikler bir getiriciden gelmiyor, örnek için **elle yazıldı**.

```python
def yol_altinda(parcalar, onek):
    return [p for p in parcalar if p["yol"][:len(onek)] == onek]


def baglam_kur(parcalar, bulunan_kimlikler):
    sira = {p["kimlik"]: i for i, p in enumerate(parcalar)}
    secilen = sorted((p for p in parcalar if p["kimlik"] in bulunan_kimlikler),
                     key=lambda p: sira[p["kimlik"]])
    satirlar, son_yol = [], None
    for p in secilen:
        if p["yol"] != son_yol:
            satirlar.append(f"[{' > '.join(p['yol'])}]")
            son_yol = p["yol"]
        satirlar.append(f"({p['kimlik']}) " + p["metin"].replace("\n", " "))
    return "\n".join(satirlar)


print([p["kimlik"] for p in yol_altinda(uygun, ["İzin Politikası", "1. Yıllık izin"])])
print()
print(baglam_kur(uygun, {"p3+p4", "p1.2", "p1.1"}))
```

```text
['p1.1', 'p1.2', 'p2']

[İzin Politikası > 1. Yıllık izin > 1.1 Hak edilen süre]
(p1.1) Kıdemi bir ile beş yıl arasında olan çalışanın yıllık izni 14 gündür.
(p1.2) Kıdemi beş ile on beş yıl arasında olanın izni 20 gündür.
[İzin Politikası > 2. Hastalık izni]
(p3+p4) Hastalık izninde rapor zorunludur. 2.1 Rapor teslimi: Rapor üç iş günü içinde sisteme yüklenir.
```

Filtre, `1. Yıllık izin` dalındaki üç parçayı döndürdü; hastalık bölümü dışarıda kaldı. Bağlamda ise `p1.1` ile `p1.2` belge sırasına geri döndü ve ikisi tek bir başlığın altında toplandı, çünkü yolları aynı. Model artık "20 gün" kuralının yıllık izinle ilgili olduğunu başlıktan okuyabilir. Parantez içindeki kimlikler, modelden atıf istediğinizde kullanılabilir ([Atıf üretme](./citation-generation)).

Bölüm yolunun bir dördüncü kullanımı daha vardır: yolu parçanın metnine ekleyip öyle vektöre çevirmek. Böylece "rapor kaç günde yüklenir" diye soran kullanıcının sorusu, metninde "hastalık" sözcüğü geçmeyen `2.1` parçasına da yol üzerinden bağlanır. Bu fikir [Bağlamsal parçalama](./contextual-chunking) sayfasının konusudur.

::: tip Akılda tutun
Bölüm yolunu her parçanın üst verisinde saklayın. Onunla aramayı bir bölümle sınırlayabilir, bağlamı belge sırasına ve başlıklara göre düzenleyebilir, cevabın kaynağını kullanıcıya bölüm düzeyinde gösterebilirsiniz.
:::

## Hazır araçlar

Belge yapısını izleyen parçalayıcılar birçok kütüphanede hazır bulunur. Aşağıdaki bilgiler, araçların belgelerinde Aralık 2026'da yer alan bilgilerdir; parametre adları ve varsayılanlar sürümle değişebilir.

- **LangChain `MarkdownHeaderTextSplitter`** (`langchain_text_splitters` paketi): Hangi başlık düzeylerinde bölüneceğini `headers_to_split_on` ile alır. `strip_headers` varsayılan olarak `True`'dur, yani başlık satırları parçanın metninden çıkarılır. `return_each_line` varsayılan olarak `False`'tur. `custom_header_patterns` ile `**Başlık**` gibi Markdown dışı başlık biçimleri de bir düzeye eşlenebilir.
- **Unstructured `by_title` stratejisi:** Bir `Title` öğesi yeni bir bölüm başlatır ve hiçbir parça iki bölümün metnini karıştırmaz. `max_characters` (varsayılan 500) kesin üst sınırdır; `new_after_n_chars` varsayılan olarak ona eşit yumuşak sınırdır. `combine_text_under_n_chars` (varsayılanı `max_characters`) küçük bölümleri birleştirir; 0 verilirse birleştirme kapanır. `multipage_sections` varsayılan olarak `True`'dur, yani sayfa sonu yeni bir parça başlatmaz. Tablolar her zaman ayrı tutulur; sınırı aşan bir tablo `TableChunk` öğelerine bölünür. Parçanın kaynak öğeleri `orig_elements` üst verisinde saklanır.
- **Docling:** `HierarchicalChunker`, belgede bulunan her öğe için bir parça üretir ve varsayılan olarak yalnızca liste maddelerini birleştirir (`merge_list_items`); başlıkları ve görsel ya da tablo açıklamalarını parçanın üst verisine ekler. `HybridChunker` bunun üstüne, gömme modelinin tokenizer'ıyla çalışır: sınırı aşan parçaları böler, aynı başlıklara sahip küçük ardışık parçaları birleştirir (`merge_peers`, varsayılan `True`) ve birden çok parçaya yayılan tablolarda başlık satırını tekrarlar (`repeat_table_header`, varsayılan `True`). `contextualize` metodu, parçanın üst veriyle zenginleştirilmiş, vektöre çevrilmeye hazır metnini döndürür.

**LlamaIndex `HierarchicalNodeParser`'a dikkat.** Adı aynı olsa da bu sınıf belgenin başlık yapısına bakmaz. Belgeyi boyutlara göre iç içe düzeylere böler (`from_defaults` ile kurulduğunda `chunk_sizes` verilmezse `[2048, 512, 128]` kullanılır) ve küçük parçaları onları içeren büyük parçalara ebeveyn-çocuk ilişkisiyle bağlar. Bu, [Ebeveyn-çocuk parçalama](./parent-child-chunking) sayfasındaki fikrin bir uygulamasıdır.

## Hiyerarşik parçalama ve hiyerarşik RAG

İki kavram sık karıştırılır.

- **Hiyerarşik parçalama** bir indeksleme adımıdır. Parçalar yine tek bir düzeyde, tek bir indekste durur; her biri bölüm yolunu üst veri olarak taşır. Arama her zamanki gibi parçalar üzerinde yapılır.
- **Hiyerarşik RAG** bir getirme yöntemidir. Belgelerin ya da bölümlerin özetleri ayrı bir düzey olarak indekslenir; önce özetlerde, sonra seçilen özetin altındaki ayrıntılarda aranır ([Hiyerarşik RAG](./hierarchical-rag)). [RAPTOR yaklaşımı](./raptor) ise bu ağacı belgenin başlıklarından değil, parçaları kümeleyip özetleyerek kurar.

Hiyerarşik parçalamanın ürettiği bölüm yolu, bu yöntemlere de zemin hazırlar: bölüm düğümlerini bildiğiniz için her bölümün özetini çıkarıp ayrı bir düzey olarak indeksleyebilir ya da küçük bir parça bulunduğunda onu içeren bütün bölümü bağlama verebilirsiniz ([Ebeveyn belge getirme](./parent-document-retrieval)).

## Tuzaklar ve güvenlik

::: warning Başlık metinden çıkınca vektör onu görmez
Birçok araç başlığı parçanın metninden çıkarıp yalnızca üst veride saklar. Üst veri gömme modeline gitmez; vektör yalnızca metni görür. "Rapor üç iş günü içinde sisteme yüklenir" cümlesinin vektörü, cümlenin hastalık iznine ait olduğunu bilmez. Bölüm yolunu vektöre çevrilecek metnin başına ekleyin ve kullanıcıya gösterilecek özgün metni ayrıca saklayın ([Bağlamsal parçalama](./contextual-chunking)).
:::

::: warning Ayrıştırıcının hatalı başlıkları
PDF ve taranmış belgelerde başlık tespiti tahmine dayanır. Kalın yazılmış bir uyarı satırı başlık sanılabilir, bir başlık da düz paragraf gibi okunabilir. Sonuç, yanlış yollar ve tek cümlelik "bölümler"dir. Unstructured belgeleri de, bölümleme sırasında kısa liste maddelerinin ya da paragrafların bazen `Title` olarak işaretlendiğini ve bu yüzden küçük parçalar oluştuğunu belirtir. Parçalamadan önce yolların dağılımına bakın: çok sayıda tek cümlelik bölüm ya da on düzey derinliğinde yollar, ayrıştırma hatasının işaretidir.
:::

::: warning Numaralı başlıklar değişince yollar da değişir
"2.1 Rapor teslimi" başlığı, araya yeni bir bölüm eklenince "3.1 Rapor teslimi" olur. Bölüm yolunu bir kimliğin parçası olarak kullanırsanız, metni hiç değişmeyen parçalar da yeni kimlik alır ve indekste eskileriyle yan yana kalabilir. Parça kimliklerini yoldan değil, belge kimliği ve içerikten üretin ([Belge indeksleme](./document-indexing), [Belge güncelleme](./document-updates)).
:::

::: danger Bölüm düzeyindeki erişim kuralları parçalara taşınmalı
Bazı belgelerde erişim bölüm bölüm değişir: bir wiki sayfasının "Maaş bantları" bölümünü yalnızca İK görebilir, aynı sayfanın geri kalanını herkes. Erişim bilgisini yalnızca belge düzeyinde parçalara kopyalarsanız, kısıtlı bölümün parçası herkesin aramasında çıkabilir ve modelin bağlamına girer. Ağacı kurarken her düğüme kendi erişim kuralını yazın, çocukların ebeveynin kuralını devralmasını sağlayın ve parçaya düğümün en kısıtlayıcı kuralını kopyalayın. Birleştirme adımında farklı erişim kuralına sahip iki bölümü asla birleştirmeyin. Getirme sırasında da bu alana göre filtre uygulayın ([RAG'de üst veri filtreleme](./metadata-filtering), [Kurumsal RAG](./enterprise-rag)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Hiyerarşik parçalama | Hierarchical chunking | Belgenin bölüm yapısını izleyen ve her parçaya bölüm yolunu taşıyan parçalama. |
| Ağaç | Tree | Kök, düğümler ve aralarındaki ebeveyn-çocuk ilişkilerinden oluşan yapı. |
| Düğüm | Node | Ağaçta bir bölümü ya da belgeyi temsil eden öğe. |
| Ebeveyn, çocuk | Parent, child | Bir düğümün hemen üstündeki ve hemen altındaki düğümler. |
| Bölüm yolu | Section path | Kökten parçanın bölümüne kadar başlıkların sırası. |
| Ekmek kırıntısı | Breadcrumb | Bölüm yolunun arayüzde gösterilen biçimi. |
| Düzey | Level | Bir başlığın ağaçtaki derinliği; Markdown'da `#` sayısı. |
| Yığın | Stack | Son eklenenin ilk çıkarıldığı liste; burada açık bölümleri tutar. |

## Özet

::: tip Özet
- Hiyerarşik parçalama, belgeyi bir ağaç olarak okur; parça sınırları bölüm sınırlarıyla çakışır ve iki bölüm asla aynı parçada karışmaz.
- Her parça bölüm yolunu (örneğin `İzin Politikası > 2. Hastalık izni`) ve düzeyini üst veri olarak taşır.
- Uzun bölümler önce paragraf sınırlarından bölünür ve yol her kısma kopyalanır; küçük bölümler yalnızca aynı dalın içinde birleştirilir.
- Bölüm yolu aramayı bir bölümle sınırlamaya, bağlamı belge sırasına ve başlıklara göre düzenlemeye ve atıfı bölüm düzeyinde göstermeye yarar.
- LangChain, Unstructured ve Docling yapıyı izleyen parçalayıcılar sunar; LlamaIndex'in `HierarchicalNodeParser`'ı ise yapıya değil boyutlara göre ebeveyn-çocuk düzeyleri kurar.
- Başlık parçanın metninden çıkarılırsa vektör onu görmez; bölüm düzeyindeki erişim kuralları da parçalara ayrıca taşınmalıdır.
:::

## Kaynaklar

- [LangChain başvuru belgeleri: MarkdownHeaderTextSplitter](https://reference.langchain.com/python/langchain-text-splitters/markdown/MarkdownHeaderTextSplitter)
- [Unstructured belgeleri: Chunking](https://docs.unstructured.io/open-source/core-functionality/chunking)
- [Docling belgeleri: Chunking](https://docling-project.github.io/docling/concepts/chunking/)
- [LlamaIndex başvuru belgeleri: HierarchicalNodeParser](https://developers.llamaindex.ai/python/framework-api-reference/node_parsers/hierarchical/)
- [LlamaIndex kaynak kodu (GitHub, main dalı, Aralık 2026): hierarchical.py](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/node_parser/relational/hierarchical.py)
