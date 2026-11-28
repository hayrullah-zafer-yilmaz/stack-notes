---
title: Hiyerarşik RAG (Hierarchical RAG)
description: Düz bir parça indeksinde benzer belgelerin karışması, önce belge ya da bölüm özetlerinde sonra ayrıntılarda arayan çok düzeyli getirme, ebeveyn-çocuk parçalama ve RAPTOR ile farkı, Python ile düz, budayarak ve puan birleştirerek arama, erken budama hatası ve m genişliği, DHR ve LlamaIndex Document Summary Index, özetlerin kaynağı, ne zaman kullanılacağı, düzey başına ölçme, tuzaklar ve yetki.
---

# Hiyerarşik RAG (Hierarchical RAG)

Bir şirketin destek asistanı, yüzlerce ürünün kullanım kılavuzunu tek bir indekste tutuyor olsun. Her kılavuzda "Garanti", "Bakım" ve "Kurulum" bölümleri var ve bu bölümlerin cümleleri birbirine çok benziyor. "B200 klimanın garanti süresi nedir?" sorusu geldiğinde, düz bir arama başka bir ürünün garanti parçasını kolayca en üste koyabilir. Hiyerarşik RAG bu sorunu aramayı düzeylere bölerek çözer: önce hangi belgenin ya da bölümün ilgili olduğuna özetler üzerinden karar verir, sonra yalnızca onun içindeki ayrıntılarda arar. Bu sayfada yöntemin nasıl çalıştığını, nerede hata yaptığını ve bu hatanın nasıl azaltılacağını göreceksiniz.

::: info Bu konuda
- Düz indeksin sorunu: benzer belgeler
- Hiyerarşik getirme nasıl çalışır?
- Komşu yöntemlerle farkı
- Python ile üç arama
- Erken budama ve genişlik
- Literatürde ve araçlarda
- Özetler nereden gelir?
- Ne zaman kullanılır, nasıl ölçülür?
- Tuzaklar ve güvenlik
:::

## Düz indeksin sorunu: benzer belgeler

[Basit RAG](./naive-rag) hattında bütün parçalar tek bir düz (**flat**) indekse yazılır ve sorgu hepsiyle karşılaştırılır. Parçalar kısa olduğu için çoğu, hangi belgeden geldiğini söylemez. "Garanti süresi fatura tarihinden itibaren iki yıldır" cümlesi hangi ürüne ait? Parçanın kendisi bunu bilmez; bilgi belgenin başlığında ya da başka bir bölümündedir.

Bu durum, birbirine benzeyen çok sayıda belgenin olduğu her koleksiyonda görülür: ürün kılavuzları, yıllara göre politika belgeleri, şubelere göre prosedürler, sözleşme şablonları. Düz arama soruya en çok benzeyen cümleyi bulur, ama o cümlenin doğru belgeden gelmesini garanti etmez. Ortaya çıkan cevap akıcıdır, kaynak gösterir, ama yanlış ürün hakkındadır.

Bu sorunun bir kısmı parçalama sırasında da hafifletilebilir: her parçaya belgenin başlığını ve bölüm yolunu eklemek [Bağlamsal parçalama](./contextual-chunking) ve [Hiyerarşik parçalama](./hierarchical-chunking) sayfalarının konusudur. Hiyerarşik RAG ise aynı soruna arama tarafından yaklaşır.

## Hiyerarşik getirme nasıl çalışır?

Hiyerarşik RAG'de koleksiyon düzeylere ayrılır. En yaygın yapı iki düzeylidir: belge özetleri ve parçalar. Daha büyük koleksiyonlarda araya bölümler girebilir: koleksiyon, belge, bölüm, parça.

1. **Birinci düzey.** Her belge için kısa bir özet (ya da başlık, içindekiler, açıklama) ayrı bir indekste tutulur. Sorgu önce bu özetlerle karşılaştırılır ve en iyi m belge seçilir.
2. **İkinci düzey.** Sorgu yalnızca seçilen belgelerin parçalarıyla karşılaştırılır ve en iyi k parça bağlama konur.

<RagHierarchicalRagDrillDownDiagram />

Bu yapının iki kazancı vardır. Birincisi doğruluk: parça, kendi başına belgesini söylemese bile, belge düzeyindeki karar onu doğru belgeyle sınırlar. İkincisi hız: ikinci aramada milyonlarca parça yerine yalnızca birkaç belgenin parçaları taranır. Bu, [RAG'de üst veri filtreleme](./metadata-filtering) ile benzer bir daraltmadır; farkı, daraltmanın kesin bir alana değil, özetlerin anlam benzerliğine dayanmasıdır.

::: tip Akılda tutun
Hiyerarşik RAG aramayı yukarıdan aşağı daraltır: önce hangi belgede, sonra belgenin neresinde. Birinci düzeyin işi doğru belgeyi kaçırmamak, ikinci düzeyin işi doğru parçayı en üste koymaktır.
:::

## Komşu yöntemlerle farkı

Bu bölümde büyük ve küçük birimleri birlikte kullanan birkaç yöntem var ve isimleri kolayca karışır:

| Yöntem | Nerede aranır? | Bağlama ne girer? | Sayfa |
| --- | --- | --- | --- |
| Ebeveyn-çocuk parçalama (Parent-Child Chunking) | Küçük parçalarda | Bulunan parçanın büyük ebeveyni | [Ebeveyn-çocuk parçalama](./parent-child-chunking), [Ebeveyn belge getirme](./parent-document-retrieval) |
| Hiyerarşik parçalama (Hierarchical Chunking) | Parçalarda; parçalar bölüm yolunu taşır | Parçalar | [Hiyerarşik parçalama](./hierarchical-chunking) |
| Hiyerarşik RAG (Hierarchical RAG) | Önce özetlerde, sonra seçilen belgenin parçalarında | Parçalar (bazen özetle birlikte) | Bu sayfa |
| RAPTOR | Özetler ve parçalar tek havuzda | Her ikisinden, token bütçesine kadar | [RAPTOR](./raptor) |

<RagHierarchicalRagDirectionDiagram />

Kısaca: ebeveyn-çocuk yaklaşımı **aşağıdan yukarı** çalışır (küçükte ara, büyüğü ver), hiyerarşik RAG **yukarıdan aşağı** çalışır (büyükte ara, küçüğe in). RAPTOR'un özet ağacı da yukarıdan aşağı gezilebilir; makalenin "ağaçta inerek arama" dediği yol, hiyerarşik RAG'in çok düzeyli bir halidir. RAPTOR'un farkı, düzeyleri belgenin kendi yapısından değil, kümelemeden kurmasıdır.

## Python ile üç arama

Aşağıdaki kod, üç ürün kılavuzundan oluşan küçük bir koleksiyonda aynı soruyu üç yolla arıyor. Vektörler sözcük sayımıdır; Türkçe ekler için her sözcüğün ilk beş harfi alınıyor. Her belgenin bir özeti ve üç parçası var. Parçaların hiçbirinde ürün adı geçmiyor; gerçek kılavuzlarda da çoğu cümle böyledir.

- `duz_ara`, bütün parçalara bakar.
- `budayarak_ara`, önce özetlerde ilk m belgeyi seçer, sonra yalnızca onların parçalarına bakar. Seçilmeyen belgeler aramadan tamamen çıkar; buna budama (**pruning**) diyoruz.
- `birlestirerek_ara`, belgeleri budamaz. Her parçanın puanını, kendi puanı ile belgesinin özet puanının ağırlıklı toplamı olarak hesaplar: `w × özet + (1 − w) × parça`.

```python
import math
from collections import Counter

belgeler = {
    "A100": {
        "ozet": "A100 duvar tipi klima kılavuzu: kurulum, filtre temizliği ve garanti.",
        "parcalar": {
            "a1": "Garanti süresi fatura tarihinden itibaren iki yıldır.",
            "a2": "Filtreyi ayda bir yıkayın.",
            "a3": "Cihaz pencereden en az bir metre uzağa kurulur.",
        },
    },
    "B200": {
        "ozet": "B200 salon tipi inverter klima kılavuzu: kurulum, filtre değişimi ve garanti.",
        "parcalar": {
            "b1": "Garanti süresi kompresörde beş yıl, diğer parçalarda üç yıldır.",
            "b2": "Filtre üç ayda bir değiştirilir.",
            "b3": "Dış ünite güneş almayan bir yere kurulur.",
        },
    },
    "K300": {
        "ozet": "K300 yoğuşmalı kombi kılavuzu: kurulum, yıllık bakım ve garanti.",
        "parcalar": {
            "k1": "Garanti süresi yıllık bakım yaptırıldığı sürece üç yıldır.",
            "k2": "Yıllık bakım yetkili servise yaptırılır.",
            "k3": "Baca bağlantısını yalnızca yetkili servis yapar.",
        },
    },
}
DURAK = {"bir", "ve", "en", "az", "ne", "nedir", "kim"}


def vektor(metin):
    sozcukler = [s.strip(".,:;?").lower() for s in metin.split()]
    return Counter(s[:5] for s in sozcukler if s and s not in DURAK)


def kosinus(a, b):
    ortak = sum(a[s] * b[s] for s in a if s in b)
    boy = math.sqrt(sum(x * x for x in a.values())) * math.sqrt(sum(x * x for x in b.values()))
    return ortak / boy if boy else 0.0


def ozet_puanlari(sorgu):
    v = vektor(sorgu)
    return {ad: kosinus(v, vektor(b["ozet"])) for ad, b in belgeler.items()}


def parca_puanlari(sorgu, belge_adlari):
    v = vektor(sorgu)
    return {(ad, kimlik): kosinus(v, vektor(metin))
            for ad in belge_adlari
            for kimlik, metin in belgeler[ad]["parcalar"].items()}


def en_iyi(puanlar):
    (ad, kimlik), puan = max(puanlar.items(), key=lambda x: x[1])
    return f"{kimlik} ({ad}) {puan:.3f}"


def duz_ara(sorgu):
    return en_iyi(parca_puanlari(sorgu, belgeler))


def budayarak_ara(sorgu, m=1):
    ozet = ozet_puanlari(sorgu)
    secilen = sorted(ozet, key=ozet.get, reverse=True)[:m]
    return en_iyi(parca_puanlari(sorgu, secilen))


def birlestirerek_ara(sorgu, w=0.5):
    ozet = ozet_puanlari(sorgu)
    parca = parca_puanlari(sorgu, belgeler)
    return en_iyi({(ad, k): w * ozet[ad] + (1 - w) * p for (ad, k), p in parca.items()})


for sorgu in ["B200 klimanın garanti süresi nedir?", "Dış ünite nereye kurulur?"]:
    ozet = ozet_puanlari(sorgu)
    print(sorgu)
    print("  özet puanları :", {ad: round(p, 3) for ad, p in ozet.items()})
    print("  düz arama     :", duz_ara(sorgu))
    print("  budayarak, m=1:", budayarak_ara(sorgu))
    print("  birleştirerek :", birlestirerek_ara(sorgu))
```

```text
B200 klimanın garanti süresi nedir?
  özet puanları : {'A100': 0.333, 'B200': 0.474, 'K300': 0.177}
  düz arama     : a1 (A100) 0.378
  budayarak, m=1: b1 (B200) 0.333
  birleştirerek : b1 (B200) 0.404
Dış ünite nereye kurulur?
  özet puanları : {'A100': 0.167, 'B200': 0.158, 'K300': 0.177}
  düz arama     : b3 (B200) 0.612
  budayarak, m=1: k1 (K300) 0.000
  birleştirerek : b3 (B200) 0.385
```

**Birinci soru** hiyerarşik aramanın neden var olduğunu gösteriyor. Düz arama A100'ün garanti parçasını (a1) seçti: bu parça kısa olduğu için "garanti süresi" sözcükleri kosinüs benzerliğinde daha ağır bastı. Cevap yanlış ürün hakkında olurdu. Özet düzeyinde ise "B200" ve "klima" sözcükleri B200 kılavuzunu açık farkla öne çıkardı (0,474) ve iki hiyerarşik yöntem de doğru parçayı (b1) buldu.

**İkinci soru** hiyerarşik aramanın nerede kırıldığını gösteriyor. Soru ürün adı içermiyor ve özetlerin hiçbiri "dış ünite"den söz etmiyor. Üç özet de yalnızca "kurulum" sözcüğü yüzünden birbirine yakın puan aldı ve en kısa özet olan K300 öne geçti. Budayarak arama K300'ü seçti, onun parçalarında hiçbir eşleşme bulamadı ve puanı 0 olan ilgisiz bir parça döndürdü. Düz arama ve birleştirerek arama ise doğru parçayı (b3) buldu.

Birleştirerek arama iki soruda da doğru sonucu verdi, çünkü özet puanını bir **kanıt** olarak kullanıyor ama tek karar verici yapmıyor. Özetler arasında açık bir fark varken (birinci soru) özet puanı sonucu belirliyor; fark yokken (ikinci soru) parça puanı öne çıkıyor.

## Erken budama ve genişlik

Budayarak aramanın hatasına erken budama (**early pruning**) diyebiliriz: birinci düzeyde elenen bir belge, ikinci düzeyde ne kadar iyi bir parçası olursa olsun geri gelemez. Bu, [RAG'de yeniden sıralama](./reranking) için geçerli olan kuralın aynısıdır: sonraki aşama, önceki aşamanın kaçırdığını geri getiremez.

İlk akla gelen çözüm, birinci düzeyde daha çok belge tutmaktır. Aşağıdaki kod önceki kodun devamıdır ve aynı soruyu farklı m değerleriyle arıyor:

```python
for m in (1, 2, 3):
    print(f"m={m}:", budayarak_ara("Dış ünite nereye kurulur?", m=m))
```

```text
m=1: k1 (K300) 0.000
m=2: a3 (A100) 0.224
m=3: b3 (B200) 0.612
```

m = 2'de de doğru belge seçilmedi; A100'ün kurulum parçası (a3) geldi. Doğru parça ancak m = 3'te, yani bütün belgeler tutulduğunda geldi. Bu, düz aramanın ta kendisidir. Küçük bir örnekte bu sonuç şaşırtıcı değil, ama gerçek sistemlerde de aynı gerilim vardır: m büyüdükçe birinci düzeyin duyarlılığı artar, ama hiyerarşinin getirdiği daralma ve hız azalır.

Pratikte iki önlem birlikte kullanılır:

- **m'yi ölçerek seçin.** Birinci düzeyin duyarlılığını (doğru belge ilk m'de mi?) etiketli sorularla ölçün ve duyarlılığın yataylaştığı en küçük m'yi seçin.
- **Budamak yerine puanları birleştirin.** İlk m belgenin parçalarını getirdikten sonra son sıralamayı belge ve parça puanlarının birleşimine göre yapın. Böylece belge kararındaki küçük bir hata, güçlü bir parça puanıyla telafi edilebilir. Ağırlık `w` da bir test kümesiyle seçilmelidir.

::: tip Akılda tutun
Birinci düzeyde elenen belge geri gelmez. Birinci düzeyde dar bir karar vermek yerine birkaç belge tutun ve son sıralamada belge puanını tek karar verici değil, bir sinyal olarak kullanın.
:::

## Literatürde ve araçlarda

Fikir yenidir denemez. Liu ve arkadaşlarının "Dense Hierarchical Retrieval for Open-Domain Question Answering" makalesi (Findings of EMNLP 2021), yoğun pasaj getiricilerinin kısa parçalarının yalnızca yerel, eksik ve bazen yanıltıcı bağlam taşıdığını ve sonucun parçalamanın nasıl yapıldığına çok bağlı olduğunu söyler. Önerdikleri DHR yapısında önce bir belge düzeyi getirici ilgili belgeleri bulur, sonra bir pasaj düzeyi getirici bu belgelerin içinde arar ve pasajların sırası belgenin ilgi puanıyla düzeltilir. Bizim `birlestirerek_ara` fonksiyonumuz bu son adımın basit bir taklididir. Yazarlar DHR'nin özgün yoğun pasaj getiricisini (DPR) büyük açık alan soru cevaplama veri kümelerinde belirgin biçimde geçtiğini bildirir.

LLM çağında aynı fikir belge özetleriyle uygulanır. LlamaIndex'in Mayıs 2023 tarihli blog yazısı (Jerry Liu, "A New Document Summary Index for LLM-powered QA Systems") yapıyı şöyle anlatır: indeksleme sırasında bir LLM her belgenin özetini yazar ve belge parçalara bölünür; özetler ve parçalar, özetten parçalara giden bir eşlemeyle saklanır. Sorgu anında özetler ya gömme benzerliğiyle ya da özetleri okuyup ilgi puanı veren bir LLM ile seçilir. Yazıya göre bu indeks, seçilen belgelerin yalnızca en iyi parçalarını değil **bütün** parçalarını döndürür. Yazı nicel bir kıyaslama sunmaz; tasarımın gerekçesini ve tek bir örneği anlatır.

Bu son ayrıntı önemlidir: ikinci düzeyde belgenin bütün parçalarını almak bağlamı hızla büyütür. Uzun belgelerde ikinci düzeyde de bir arama yapıp yalnızca en iyi k parçayı almak, ya da getirilen bağlamı [Getirilen bağlamı sıkıştırma](./retrieval-compression) yöntemleriyle daraltmak gerekir.

## Özetler nereden gelir?

Birinci düzeyin kalitesi, özetlerin kalitesine bağlıdır. Özet her zaman bir LLM'e yazdırılmak zorunda değildir:

- **Belgenin kendi yapısı.** Başlık, alt başlıklar, içindekiler tablosu ve ilk paragraf çoğu zaman iyi bir birinci düzey metnidir ve hiçbir model çağrısı gerektirmez. Bölüm başlıklarını çıkarmak [Belge ayrıştırma](./document-parsing) sırasında yapılır.
- **Üst veri.** Ürün adı, model kodu, yıl, departman gibi alanlar özete eklenebilir. Bunlar özetin "B200" gibi kodları içermesini sağlar; kodlar anlam aramasında zayıf, anahtar sözcük aramasında güçlüdür. Konu [Belge üst verisi](./document-metadata) sayfasında.
- **LLM ile yazılmış özet.** Veri alımı sırasında her belge için bir kez yazılır. Prompt'ta özetin hangi bilgileri mutlaka içermesi gerektiğini söyleyin: ürün adı ve kodu, kapsanan konular, belgenin tarihi. Örneğimizdeki ikinci soru, özette "dış ünite" gibi bir bölüm adının olmamasından kırıldı.

Özetin bir maliyeti de vardır: belge değişince özeti de yeniden yazılmalıdır. Aksi halde birinci düzey eski içeriğe göre karar verir. Değişen belgelerin bütün türevlerini güncellemek [Belge güncelleme](./document-updates) sayfasında anlatılıyor.

## Ne zaman kullanılır, nasıl ölçülür?

Hiyerarşik RAG en çok şu durumlarda işe yarar:

- Koleksiyonda birbirine benzeyen çok sayıda belge vardır ve parçalar kendi başına hangi belgeye ait olduklarını söylemez.
- Koleksiyon büyüktür ve her sorguda bütün parçaları taramak pahalıdır.
- Sorular genellikle tek bir belgeyle (bir ürün, bir sözleşme, bir yıl) ilgilidir.

Doğru belge, sorudaki kesin bir alandan (ürün kodu, yıl) anlaşılabiliyorsa, anlam benzerliğine dayalı bir birinci düzey yerine bir üst veri filtresi daha ucuz ve daha güvenilirdir. Sorudan filtre çıkarmak [Kendi sorgusunu kuran getirme](./self-query-retrieval) ve sorguyu doğru indekse göndermek [Sorgu yönlendirme](./query-routing) sayfalarında anlatılıyor. Soru birden çok belgeyi karşılaştırıyorsa ("A100 ile B200'ün garantisi arasındaki fark") birinci düzeyde m en az 2 olmalı ya da soru [alt sorulara bölünmelidir](./query-decomposition).

Ölçerken iki düzeyi ayrı ayrı izleyin:

1. **Birinci düzey:** doğru belge ilk m belge arasında mı? Bu, belge düzeyinde bir duyarlılıktır (Recall@m).
2. **İkinci düzey:** doğru belge seçildiğinde doğru parça ilk k'de mi?

Sonuç kötüyse sorunun hangi düzeyde olduğunu ancak böyle anlarsınız. Birinci düzey kötüyse özetleri iyileştirin ya da m'yi büyütün; ikinci düzey kötüyse parçalamayı ve parça aramasını inceleyin. Ölçülerin kendisi [Getirme değerlendirmesi](./retrieval-evaluation) sayfasında.

## Tuzaklar ve güvenlik

::: warning Genel özetler belgeleri ayırt etmez
"Bu belge kurulum, bakım ve garanti bilgisi içerir" gibi bir özet, aynı türdeki bütün belgeler için doğrudur ve birinci düzeyde hiçbir şeyi ayırt etmez. Özetlerde belgeyi diğerlerinden ayıran bilgiyi öne çıkarın: ad, kod, tarih, kapsam ve bölüm başlıkları.
:::

::: warning Eskimiş özetler
Belge güncellenip özeti güncellenmezse, birinci düzey artık belgede olmayan konulara göre belge seçer, yeni eklenen konularda ise belgeyi hiç seçmez. Özeti, belgenin parçalarıyla aynı veri alımı adımında ve aynı sürüm numarasıyla üretin.
:::

::: warning İki düzeyde iki ayrı gömme uzayı
Özetler ve parçalar farklı gömme modelleriyle vektöre çevrilirse, iki düzeyin puanları farklı ölçeklerde olur ve `w × özet + (1 − w) × parça` gibi bir toplam anlamını yitirir. Puanları birleştirecekseniz iki düzeyde aynı modeli kullanın ya da puanları birleştirmeden önce sıraya çevirin.
:::

::: danger Özet, gizli bir belgeyi ele verebilir
Birinci düzey indeks yalnızca özetlerden oluştuğu için yetki filtresi bazen yalnızca ikinci düzeye konur. Bu durumda yetkisi olmayan bir kullanıcı parçaları göremez, ama "Yeniden yapılanma planı: Ankara şubesinin kapatılması" gibi bir özet ona getirilebilir ve sistem bunu bağlama ya da arayüze taşıyabilir. Özet, belgenin en yoğun bilgisini taşır. Çözüm, özetin belgeyle aynı yetki üst verisini taşıması ve yetki filtresinin **her iki düzeyde de**, arama sırasında uygulanmasıdır. Bu işe yarar, çünkü kullanıcı birinci düzeyde göremeyeceği bir belgeyi hiç seçemez; ikinci düzey de yalnızca seçilebilen belgelerin içinde arar. Kiracıların birbirinden ayrılması [Çok kiracılı RAG](./multi-tenant-rag) sayfasında anlatılıyor.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Hiyerarşik getirme | hierarchical retrieval | Önce büyük birimlerde (belge, bölüm), sonra onların içindeki parçalarda arama. |
| Düz indeks | flat index | Bütün parçaların tek düzeyde tutulduğu ve birlikte arandığı indeks. |
| Belge özeti | document summary | Birinci düzeyde aranan, belgeyi temsil eden kısa metin. |
| Budama | pruning | Birinci düzeyde seçilmeyen belgelerin aramadan çıkarılması. |
| Erken budama hatası | early pruning error | Doğru belgenin birinci düzeyde elenmesi ve sonra geri gelememesi. |
| Genişlik | beam width (m) | Birinci düzeyde tutulan belge sayısı. |
| Puan birleştirme | score fusion | Belge ve parça puanlarının tek bir sıralama puanında toplanması. |

## Özet

::: tip Özet
- Düz bir indekste birbirine benzeyen belgelerin parçaları karışır; kısa bir parça yanlış belgeden gelip en üste çıkabilir.
- Hiyerarşik RAG önce belge ya da bölüm özetlerinde arar, sonra yalnızca seçilen belgelerin parçalarında arar. Arama yukarıdan aşağı daralır.
- Ebeveyn-çocuk parçalama aşağıdan yukarı çalışır; RAPTOR düzeyleri kümelemeyle kurar ve özetlerle parçaları tek havuzda arayabilir.
- Budayarak arama, doğru belge birinci düzeyde elenirse kırılır. Birkaç belge tutmak ve belge puanını parça puanıyla birleştirmek bu hatayı azaltır.
- DHR (Liu ve arkadaşları, 2021) belge ve pasaj getiricilerini birleştirdi; LlamaIndex'in Document Summary Index'i (2023) aynı fikri LLM özetleriyle uygular.
- Özetler belgeyi ayırt eden bilgiyi içermeli ve belgeyle birlikte güncellenmelidir. İki düzeyi ayrı ölçün ve yetki filtresini iki düzeyde de uygulayın.
:::

## Kaynaklar

- [Liu ve arkadaşları (2021): Dense Hierarchical Retrieval for Open-Domain Question Answering (arXiv)](https://arxiv.org/abs/2110.15439)
- [ACL Anthology: Dense Hierarchical Retrieval for Open-Domain Question Answering (Findings of EMNLP 2021)](https://aclanthology.org/2021.findings-emnlp.19)
- [LlamaIndex Blog (Mayıs 2023): A New Document Summary Index for LLM-powered QA Systems](https://www.llamaindex.ai/blog/a-new-document-summary-index-for-llm-powered-qa-systems-9a32ece2f9ec)
- [Sarthi ve arkadaşları (2024): RAPTOR: Recursive Abstractive Processing for Tree-Organized Retrieval (arXiv)](https://arxiv.org/abs/2401.18059)
