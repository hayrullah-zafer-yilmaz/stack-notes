---
title: GraphRAG yaklaşımı (GraphRAG)
description: Vektör RAG'in koleksiyonun bütününü ilgilendiren sorulardaki zayıflığı, Microsoft Research'ün GraphRAG yaklaşımı (Edge ve arkadaşları, 2024), LLM ile varlık, ilişki ve iddia çıkarma, Leiden ile hiyerarşik topluluklar, topluluk özetleri, map-reduce ile küresel arama ve varlıktan başlayan yerel arama, standart kütüphaneyle graf, modülerlik ve iki düzeyli topluluk benzetimi, makalenin kazanma oranları ve token maliyetleri, indeksleme maliyeti hesabı, LazyGraphRAG, graphrag kütüphanesi (Aralık 2026), varlık eşleştirme tuzakları, topluluk özetlerinde yetki karışması ve graf zehirleme.
---

# GraphRAG yaklaşımı (GraphRAG)

"Bu haber arşivindeki ana temalar neler?" ya da "Bu toplantı tutanaklarında en çok hangi sorunlar konuşuldu?" gibi sorular tek bir parçada cevaplanamaz; cevap bütün koleksiyona dağılmıştır. Vektör araması bu sorulara, soruya en çok benzeyen birkaç parçayı getirerek cevap verir ve bu parçalar koleksiyonun bütününü temsil etmez. GraphRAG, belgelerden bir LLM ile bilgi grafı çıkarır, grafı topluluklara ayırır ve her topluluk için önceden bir özet yazar; böylece koleksiyonun bütününü ilgilendiren sorulara bu özetler üzerinden cevap verir. Bu sayfada GraphRAG'in indeksleme hattını, iki sorgu biçimini, sonuçlarını ve en önemli bedelini, yani indeksleme maliyetini göreceksiniz.

::: info Bu konuda
- Vektör RAG'in cevaplayamadığı sorular
- İndeksleme: metinden topluluk özetlerine
- Topluluk bulma ve Leiden algoritması
- Python ile graf ve iki düzeyli topluluklar
- Sorgu: küresel ve yerel arama
- Makalenin sonuçları
- İndeksleme maliyeti
- graphrag kütüphanesi
- Tuzaklar ve güvenlik
:::

## Vektör RAG'in cevaplayamadığı sorular

Graflarla getirmenin genel fikri [Graf tabanlı getirme](./graph-based-retrieval) sayfasında, bilgi grafının kendisi [Bilgi grafları](../03-fundamentals/knowledge-graphs) sayfasında anlatıldı. GraphRAG bu fikri belirli bir soru türü için kullanır.

Microsoft Research ekibi yaklaşımı Şubat 2024'te bir blog yazısıyla tanıttı (Larson ve Truitt, "GraphRAG: Unlocking LLM discovery on narrative private data"). Yazı, vektör aramasına dayanan temel RAG'in iki tür soruda zayıf kaldığını söyler: farklı belgelerdeki bilgileri birbirine bağlamayı gerektiren sorular ve büyük bir koleksiyondaki temaların bütünsel olarak anlaşılmasını gerektiren sorular. Yazıdaki örnekte ekip, Haziran 2023'e ait binlerce haberden oluşan VIINA veri kümesine "Verideki ilk 5 tema nedir?" diye sordu. Temel RAG, vektör araması "tema" sözcüğüne takıldığı için veriyle ilgisiz temalar döndürdü. GraphRAG ise önceden üretilmiş topluluk özetlerinden, verinin asıl içeriğiyle örtüşen temalar çıkardı ve her birini kaynak metne bağladı.

Yaklaşımın ayrıntılı anlatımı, Edge ve arkadaşlarının Nisan 2024'te arXiv'de yayımladığı (Şubat 2025'te güncellenen) "From Local to Global: A Graph RAG Approach to Query-Focused Summarization" makalesindedir. Makale bu soru türünü **sorguya odaklı özetleme** (**query-focused summarization**, QFS) olarak tanımlar: soru belirli bir olgu değil, bütün koleksiyon üzerine bir anlamlandırma (**sensemaking**) ister.

::: tip Akılda tutun
Vektör RAG "hangi parça bu soruya benziyor?" sorusunu cevaplar. "Koleksiyonun bütününde ne var?" sorusu ise benzer parçaları değil, koleksiyonun özetini gerektirir. GraphRAG bu özeti indeksleme sırasında önceden hazırlar.
:::

## İndeksleme: metinden topluluk özetlerine

GraphRAG'in indeksleme hattı altı adımdan oluşur.

<RagGraphragIndexingDiagram />

1. **Metin birimleri.** Belgeler parçalara bölünür. Makaledeki deneylerde parçalar 600 token, örtüşme 100 token'dı. Kütüphane bu parçalara metin birimi (**TextUnit**) der. Parça boyutunun etkileri [Parça boyutu](./chunk-size) sayfasında.
2. **Varlık, ilişki ve iddia çıkarma.** Bir LLM her parçadan varlıkları (kişi, yer, kurum gibi), aralarındaki ilişkileri ve iddiaları (**claims**) kısa açıklamalarıyla birlikte çıkarır. Makale, modelin kaçırdığı varlıkları bulmak için ek "toplama" (**gleaning**) turları kullanır: modele kaçırdığı varlık olup olmadığı sorulur ve varsa yeniden çıkarma yaptırılır. Yazarlara göre bu, kaliteyi düşürmeden daha büyük parçalar kullanmayı sağlar.
3. **Graf.** Farklı parçalarda geçen aynı varlıklar tek düğümde birleşir. Makalede varlıklar ad üzerinden birebir metin eşleşmesiyle (**exact string matching**) eşleştirildi. Her düğümün ve kenarın açıklamaları bir LLM ile tek bir özete indirilir; aynı ilişki birden çok kez çıkarıldıysa bu, kenarın ağırlığı olur.
4. **Topluluklar.** Graf, Leiden algoritmasıyla hiyerarşik topluluklara ayrılır. Makale en üst düzeyi C0 (kök), en alt düzeyi C3 olarak adlandırır.
5. **Topluluk özetleri.** Her topluluk için bir LLM, topluluğun varlıklarını, ilişkilerini ve iddialarını anlatan bir rapor yazar. Özetler aşağıdan yukarıya doğru yazılır: üst düzeydeki bir topluluğun özeti, alt topluluklarının özetlerinden yararlanır. Makalede bu adım 8 bin token'lık bir bağlam penceresiyle yapıldı.
6. **Sorgu zamanı.** Topluluk özetleri, varlıklar, ilişkiler ve metin birimleri sorgularda kullanılmak üzere saklanır.

Bu hattın getirme bölümündeki karşılığı [Hiyerarşik RAG](./hierarchical-rag) ve [RAPTOR yaklaşımı](./raptor) sayfalarında da görülecek: RAPTOR da özetlerden oluşan bir hiyerarşi kurar, ama bunu bir bilgi grafı yerine parçaları kümeleyerek yapar.

## Topluluk bulma ve Leiden algoritması

Bir graftaki topluluk (**community**), kendi içinde sık, dışarıyla seyrek bağlantılı düğüm grubudur. Bir haber arşivinde "grev" etrafındaki kişiler, yerler ve olaylar bir topluluk, "bisiklet yolu projesi" etrafındakiler başka bir topluluk oluşturur. Topluluk bulmanın amacı, grafı insanın bir başlık altında özetleyebileceği parçalara ayırmaktır.

Bu bölmenin ne kadar iyi olduğunu ölçmenin yaygın yolu modülerliktir (**modularity**). Kabaca, toplulukların içindeki kenar sayısının, kenarlar rastgele dağılsaydı beklenecek sayıdan ne kadar fazla olduğunu ölçer. Louvain ve Leiden gibi algoritmalar bu ölçüyü adım adım artırır: önce her düğümü, modülerliği en çok artıran komşu topluluğa taşır; sonra her topluluğu tek bir düğüme indirip aynı işlemi bir üst düzeyde tekrarlar. Bu tekrarlama, GraphRAG'in kullandığı topluluk hiyerarşisini doğal olarak üretir.

Leiden algoritmasını Traag, Waltman ve van Eck 2019'da Scientific Reports dergisinde yayımladı ("From Louvain to Leiden: guaranteeing well-connected communities"). Yazarlar, yaygın kullanılan Louvain algoritmasının kötü bağlanmış, hatta en kötü durumda kendi içinde bağlantısız topluluklar üretebildiğini gösterdi; deneylerinde toplulukların %25'e kadarı kötü bağlanmış, %16'ya kadarı bağlantısızdı. Leiden, toplulukların bağlantılı olmasını garanti eder ve yazarlara göre Louvain'den hızlıdır.

## Python ile graf ve iki düzeyli topluluklar

Aşağıdaki kod altı kısa haber biriminden (t1 ile t6 arası) bir graf kuruyor ve iki düzeyli topluluklar buluyor. Haberler uydurmadır. Her birimden çıkarılan üçlüler bir LLM'den gelmiyor, **elle yazıldı**. Topluluk bulma da Leiden'in kendisi değil, Louvain ve Leiden'in ortak ilk adımı olan "yerel taşıma"nın kısa bir taklididir; Leiden'in bağlantılılığı garanti eden ek adımı burada yok.

```python
from collections import Counter, defaultdict

# LLM'in her metin biriminden çıkardığı varsayılan üçlüler: ELLE YAZILDI.
CIKARIMLAR = {
    "t1": [("Elif Kaya", "açıkladı", "Bisiklet yolu"), ("Bisiklet yolu", "yapılacak", "Moda sahili")],
    "t2": [("Bisiklet Derneği", "destekledi", "Bisiklet yolu")],
    "t3": [("Moda esnafı", "endişeli", "Bisiklet yolu"), ("Moda esnafı", "bulunur", "Moda sahili")],
    "t4": [("Liman Sendikası", "başlattı", "Grev"), ("Grev", "yer", "Kuzey Limanı")],
    "t5": [("Murat Demir", "başkanı", "Liman Sendikası"), ("Murat Demir", "duyurdu", "Grev"),
           ("Grev", "nedeni", "Ücret artışı")],
    "t6": [("Elif Kaya", "açıklama yaptı", "Grev"), ("Grev", "aksattı", "Feribot seferleri"),
           ("Feribot seferleri", "kalkar", "Kuzey Limanı")],
}

# 1. Grafı kur: aynı adlı varlıklar birleşir, her varlık kaynağını hatırlar.
komsu = defaultdict(Counter)
kaynak = defaultdict(set)
for birim, uclular in CIKARIMLAR.items():
    for ozne, yuklem, nesne in uclular:
        komsu[ozne][nesne] += 1
        komsu[nesne][ozne] += 1
        kaynak[ozne].add(birim)
        kaynak[nesne].add(birim)


# 2. Topluluk bul: modülerliği artıran yerel taşımalar (Louvain/Leiden'in ilk adımı).
def yerel_tasima(komsu):
    derece = {d: sum(komsu[d].values()) for d in komsu}
    m = sum(derece.values()) / 2
    topluluk = {d: d for d in komsu}         # başta her düğüm kendi topluluğunda
    toplam = dict(derece)                    # topluluk başına derece toplamı
    degisti = True
    while degisti:
        degisti = False
        for d in sorted(komsu):
            eski = topluluk[d]
            toplam[eski] -= derece[d]
            baglanti = Counter()
            for k, w in komsu[d].items():
                if k != d:
                    baglanti[topluluk[k]] += w
            kazanc = lambda c: baglanti[c] - toplam.get(c, 0) * derece[d] / (2 * m)
            en_iyi = max([eski] + list(baglanti), key=kazanc)
            topluluk[d] = en_iyi
            toplam[en_iyi] = toplam.get(en_iyi, 0) + derece[d]
            degisti |= en_iyi != eski
    return topluluk


def gruplar(topluluk):
    g = defaultdict(list)
    for d, c in topluluk.items():
        g[c].append(d)
    return dict(g)


# 3. Hiyerarşi: toplulukları tek düğüme indirip aynı işlemi bir üst düzeyde tekrarla.
alt = gruplar(yerel_tasima(komsu))
ust_komsu = defaultdict(Counter)
uyesi = {d: c for c, uyeler in alt.items() for d in uyeler}
for d in komsu:
    for k, w in komsu[d].items():
        ust_komsu[uyesi[d]][uyesi[k]] += w
ust = gruplar(yerel_tasima(ust_komsu))

for i, alt_adlari in enumerate(ust.values(), start=1):
    print(f"Üst topluluk {i}:")
    for a in alt_adlari:
        birimler = sorted(set().union(*(kaynak[u] for u in alt[a])))
        print(f"  alt topluluk {sorted(alt[a])}  kaynak: {birimler}")
```

```text
Üst topluluk 1:
  alt topluluk ['Bisiklet Derneği', 'Bisiklet yolu', 'Elif Kaya']  kaynak: ['t1', 't2', 't3', 't6']
  alt topluluk ['Moda esnafı', 'Moda sahili']  kaynak: ['t1', 't3']
Üst topluluk 2:
  alt topluluk ['Liman Sendikası', 'Murat Demir']  kaynak: ['t4', 't5']
  alt topluluk ['Feribot seferleri', 'Grev', 'Kuzey Limanı', 'Ücret artışı']  kaynak: ['t4', 't5', 't6']
```

Kodun üç bölümünü sırayla okuyalım:

- **Graf.** `komsu[a][b]`, a ile b arasındaki kenarın ağırlığıdır: iki varlık arasında kaç ilişki çıkarıldıysa o kadar. `kaynak`, her varlığın hangi metin birimlerinde geçtiğini tutar. Bu bağlantı önemlidir: GraphRAG'in cevapları kaynak metne bu kayıt sayesinde bağlanır.
- **Yerel taşıma.** Her düğüm sırayla kendi topluluğundan çıkarılır ve komşularının toplulukları arasında en yüksek `kazanc` değerini veren topluluğa konur. `kazanc`, düğümün o topluluğa giden kenar ağırlığından, topluluk büyüdükçe artan bir "rastgele beklenti" payını çıkarır; bu, modülerlik artışının Louvain'de kullanılan biçimidir. Hiçbir düğüm yer değiştirmeyene kadar tur atılır.
- **Hiyerarşi.** Bulunan dört alt topluluk birer düğüme indirilir; aralarındaki kenar ağırlıkları toplanır ve aynı işlem bu küçük grafta tekrarlanır. Sonuç iki üst topluluktur: bisiklet yolu tartışması ve liman grevi. GraphRAG'in C0, C1 gibi düzeyleri bu tekrarın ürünüdür; gerçek bir koleksiyonda düzey sayısı ve topluluk sayısı çok daha büyüktür.

Elif Kaya'nın iki toplulukla da bağı var: bisiklet yolunu açıkladı ve grev hakkında konuştu. Algoritma onu daha güçlü bağlı olduğu bisiklet topluluğuna koydu; "Elif Kaya açıklama yaptı Grev" ilişkisi iki topluluğun arasında kaldı. Bu tür topluluklar arası kenarlar, aşağıda göreceğiniz gibi topluluk özetlerinde kolayca kaybolur.

## Sorgu: küresel ve yerel arama

GraphRAG iki temel sorgu biçimi sunar.

<RagGraphragSearchModesDiagram />

**Küresel arama (global search).** Koleksiyonun bütününü ilgilendiren sorular içindir ve makalenin asıl katkısıdır. Makaledeki adımlar şöyledir: seçilen düzeydeki topluluk özetleri karıştırılır ve bağlam penceresine sığacak gruplara bölünür. Her grup için LLM bir kısmi cevap (**community answer**) üretir ve bu cevaba soruya ne kadar yardımcı olduğunu gösteren 0 ile 100 arasında bir puan verir (map adımı). Puanı 0 olan cevaplar atılır, kalanlar puana göre sıralanır ve bağlam penceresi dolana kadar birleştirilerek son cevap üretilir (reduce adımı). Özetlerin hangi düzeyden alınacağı bir seçimdir: kök düzey (C0) az sayıda, geniş özet demektir; alt düzeyler daha çok ve daha ayrıntılı özet demektir.

**Yerel arama (local search).** Belirli varlıklar hakkındaki sorular içindir. Kütüphanenin belgelerine göre yerel arama, sorudaki varlıklardan başlar ve onların komşularına ve ilgili kavramlara yayılır. Bağlam; varlıklar, ilişkiler, o varlıkların geçtiği metin birimleri ve ilgili topluluk raporlarından kurulur.

Kütüphanenin belgeleri (Aralık 2026) iki biçim daha sayar: yerel aramaya topluluk bağlamını ekleyen **DRIFT araması** ve klasik vektör RAG'in iyi çalıştığı sorular için standart ilk k vektör aramasını yapan **temel arama** (**basic search**).

Aşağıdaki kod önceki kodun devamıdır ve iki arama biçimini taklit ediyor. `ozet` gerçek bir LLM değil, topluluğun içindeki ilişkileri listeleyip en çok geçen varlığı "tema" sayan **sahte** bir özetleyicidir. Kısmi cevapların 0 ile 100 arasındaki yararlılık puanı da sahte bir kuraldan geliyor: topluluktaki ilişki sayısının on katı.

```python
METINLER = {
    "t1": "Belediye Başkanı Elif Kaya, Moda sahiline bisiklet yolu yapılacağını açıkladı.",
    "t6": "Elif Kaya, grev yüzünden Kuzey Limanı'ndaki feribot seferlerinin aksadığını söyledi.",
}  # yerel aramada kullanılan iki metin birimi; ötekiler yer kaplamasın diye yazılmadı
UCLULER = [u for uclular in CIKARIMLAR.values() for u in uclular]


def ozet(uyeler):
    """SAHTE özetleyici: gerçekte bir LLM topluluk raporu yazar."""
    iliskiler = [(o, y, n) for o, y, n in UCLULER if o in uyeler and n in uyeler]
    merkez = Counter(v for o, y, n in iliskiler for v in (o, n)).most_common(1)[0][0]
    return merkez, iliskiler


# Küresel arama: üst düzey topluluk özetleri üzerinde map-reduce.
print("KÜRESEL: Bu haberlerin ana temaları neler?")
kismi = []
for alt_adlari in ust.values():                       # map: her özetten kısmi cevap
    merkez, iliskiler = ozet([u for a in alt_adlari for u in alt[a]])
    puan = min(100, 10 * len(iliskiler))              # SAHTE yararlılık puanı (0-100)
    kismi.append((puan, merkez, len(iliskiler)))
kismi = sorted([k for k in kismi if k[0] > 0], reverse=True)
for puan, merkez, sayi in kismi:
    print(f"  [{puan:3}] tema: {merkez} ({sayi} ilişki)")
print("  cevap:", ", ".join(merkez for _, merkez, _ in kismi))   # reduce

# Yerel arama: sorudaki varlıktan başla, ilişkilere ve kaynak metinlere git.
print("\nYEREL: Elif Kaya ne açıkladı?")
varlik = "Elif Kaya"
for o, y, n in UCLULER:
    if varlik in (o, n):
        print(f"  ilişki: {o} -[{y}]-> {n}")
for birim in sorted(kaynak[varlik]):
    print(f"  metin {birim}: {METINLER[birim]}")
```

```text
KÜRESEL: Bu haberlerin ana temaları neler?
  [ 70] tema: Grev (7 ilişki)
  [ 50] tema: Bisiklet yolu (5 ilişki)
  cevap: Grev, Bisiklet yolu

YEREL: Elif Kaya ne açıkladı?
  ilişki: Elif Kaya -[açıkladı]-> Bisiklet yolu
  ilişki: Elif Kaya -[açıklama yaptı]-> Grev
  metin t1: Belediye Başkanı Elif Kaya, Moda sahiline bisiklet yolu yapılacağını açıkladı.
  metin t6: Elif Kaya, grev yüzünden Kuzey Limanı'ndaki feribot seferlerinin aksadığını söyledi.
```

Küresel aramada iki üst topluluğun her biri bir kısmi cevap üretti, puanlandı, sıralandı ve birleştirildi. Soruya hiçbir haber parçası "benzemediği" halde cevap koleksiyonun iki ana konusunu verdi, çünkü cevap parçalardan değil, topluluk özetlerinden geldi. Dikkat edin: "Elif Kaya açıklama yaptı Grev" ilişkisi iki topluluğun arasında kaldığı için hiçbir özete girmedi.

Yerel aramada ise topluluklara hiç bakılmadı. Sorudaki varlıktan başlanıp ilişkileri ve geçtiği metin birimleri toplandı. Bu bağlam, iki ayrı topluluğa düşmüş iki açıklamayı da yakaladı. Hangi biçimin kullanılacağı sorunun türüne bağlıdır: "ana temalar" küresel, "Elif Kaya ne dedi" yerel bir sorudur. Bu seçimi otomatik yapmak [Sorgu yönlendirme](./query-routing) sayfasındaki yönlendirmenin bir örneğidir.

::: tip Akılda tutun
Küresel arama topluluk özetleri üzerinde map-reduce yapar ve koleksiyonun bütününü ilgilendiren sorular içindir. Yerel arama sorudaki varlıklardan başlar ve belirli varlıklar hakkındaki sorular içindir.
:::

## Makalenin sonuçları

Makale iki koleksiyonla çalıştı: Behind the Tech podcast'inin konuşma dökümleri (1.669 parça, yaklaşık 1 milyon token) ve MultiHop-RAG kıyaslama kümesindeki haberler (3.197 parça, yaklaşık 1,7 milyon token). Kurulan graflar podcast için 8.564 düğüm ve 20.691 kenar, haberler için 15.754 düğüm ve 19.520 kenardı.

Sorular, bir LLM'e kullanıcı rolleri ve görevler tanımlatılarak her koleksiyon için 125 tane üretildi. Cevaplar, bir LLM'in iki cevabı yan yana karşılaştırdığı değerlendirmeyle (**LLM-as-a-judge**) dört ölçütte kıyaslandı: kapsamlılık (**comprehensiveness**), çeşitlilik (**diversity**), kullanıcıyı konuyu anlamaya ve karar vermeye yetkin kılma (**empowerment**) ve kontrol ölçütü olarak doğrudanlık (**directness**). Karşılaştırılan yöntemler, dört topluluk düzeyi (C0–C3), kaynak metnin doğrudan map-reduce ile özetlenmesi (TS) ve vektör araması yapan temel RAG'di (SS).

- Küresel yaklaşımlar, kapsamlılıkta vektör RAG'e karşı podcast'te %72–83, haberlerde %72–80 oranında kazandı. Çeşitlilikte bu oranlar %75–82 ve %62–71'di.
- En üst düzey (C0) bile vektör RAG'e karşı kapsamlılıkta %72, çeşitlilikte %62 kazandı.
- Beklendiği gibi, doğrudanlıkta vektör RAG öndeydi: kısa ve doğrudan cevap veriyordu.
- Token maliyeti: kök düzey özetler (C0), kaynak metni özetlemeye (TS) göre sorgu başına %97'den fazla daha az token kullandı. En alt düzey (C3) bile TS'ye göre %26–33 daha az token gerektirdi.

Bu sonuçları okurken iki şeyi akılda tutun. Birincisi, değerlendirme bir LLM'in tercihine dayanır; uzun ve çok başlıklı cevaplar bu tür değerlendirmelerde kolayca "daha kapsamlı" görünür. Makale bunu kısmen dengelemek için cevaplardan iddia çıkarıp sayan ikinci bir değerlendirme de yaptı ve iddia temelli sonuçların, berabere olmayan karşılaştırmalarda LLM yargılarıyla kapsamlılıkta %78 oranında uyuştuğunu bildirdi. İkincisi, yazarların kendi belirttiği gibi yalnızca yaklaşık 1 milyon token'lık iki koleksiyon denendi ve halüsinasyon oranı ölçülmedi. Değerlendirme yöntemleri [Üretim değerlendirmesi](./generation-evaluation) sayfasında.

## İndeksleme maliyeti

GraphRAG'in en büyük bedeli indekslemededir. Vektör RAG'de her parça bir kez gömme modelinden geçer. GraphRAG'de ise her parça en az bir kez bir LLM'e gider, her varlığın açıklamaları ayrıca özetlenir ve her topluluk için bir rapor yazılır. Makale, podcast koleksiyonunun indekslenmesinin 16 GB belleği olan bir sanal makinede, herkese açık bir gpt-4-turbo uç noktasıyla 281 dakika sürdüğünü bildirir.

Kütüphanenin "Get Started" sayfası da açıkça uyarır: GraphRAG çok fazla LLM kaynağı tüketebilir. Sayfa, sistemin nasıl çalıştığını anlayana kadar örnek veri kümesiyle başlamayı ve büyük bir indeksleme işine girmeden önce hızlı ve ucuz modellerle denemeyi önerir.

Maliyetin büyüklüğünü kendi koleksiyonunuz için kabaca hesaplayabilirsiniz. Aşağıdaki koddaki bütün sayılar **varsayımsaldır**; yalnızca parça ayarı makaleden alındı ve varlık sayısı, makalenin 1 milyon token'lık podcast grafındaki düğüm sayısına yakın seçildi.

```python
# Bütün sayılar VARSAYIMSALDIR; kendi koleksiyonunuzun sayılarıyla değiştirin.
belge_token = 1_000_000            # koleksiyonun toplam büyüklüğü
parca, ortusme = 600, 100          # makaledeki parça ayarı
prompt_ek, cikti = 2_000, 500      # çıkarma prompt'unun sabit kısmı, parça başına çıktı
toplama_turu = 1                   # "gleaning": kaçırılanları sorma turu
varlik, varlik_girdi, varlik_ozet = 8_000, 600, 300
topluluk, rapor_girdi, rapor = 600, 6_000, 2_500

parca_sayisi = -(-belge_token // (parca - ortusme))   # yukarı yuvarlanmış bölme
cikarma = parca_sayisi * (1 + toplama_turu)
cagri = cikarma + varlik + topluluk
girdi = cikarma * (parca + prompt_ek) + varlik * varlik_girdi + topluluk * rapor_girdi
uretilen = cikarma * cikti + varlik * varlik_ozet + topluluk * rapor

print(f"parça sayısı     : {parca_sayisi:,}")
print(f"LLM çağrısı      : {cagri:,}")
print(f"girdi token'ı    : {girdi:,}")
print(f"üretilen token   : {uretilen:,}")
print(f"gömme token'ı    : {parca_sayisi * parca:,}  (yalnızca vektör RAG)")
```

```text
parça sayısı     : 2,000
LLM çağrısı      : 12,600
girdi token'ı    : 18,800,000
üretilen token   : 5,900,000
gömme token'ı    : 1,200,000  (yalnızca vektör RAG)
```

`-(-a // b)` Python'da tam sayı bölmesini yukarı yuvarlamanın kısa bir yoludur: 1.000.000 token, 500 token'lık adımlarla 2.000 parça eder. `{:,}` biçimi binlik ayırıcı olarak virgül koyar. Bu varsayımlarla 1 milyon token'lık bir koleksiyon, 12.600 LLM çağrısı ve yaklaşık 19 milyon girdi ile 6 milyon üretilen token demektir. Vektör RAG için aynı koleksiyon yalnızca 1,2 milyon token'lık gömme işidir ve gömme token'ı, LLM token'ından genellikle çok daha ucuzdur. Kendi hesabınızda sağlayıcınızın güncel fiyatlarını kullanın.

Bu maliyet, belgeler değiştikçe tekrar ödenir. Yeni belgeler yeni varlıklar ve ilişkiler getirir, topluluklar değişir ve etkilenen topluluk özetlerinin yeniden yazılması gerekir. Artımlı güncellemenin genel sorunları [Artımlı indeksleme](./incremental-indexing) sayfasında; bu maliyeti azaltmaya odaklanan bir yaklaşım [LightRAG yaklaşımı](./lightrag) sayfasında.

Microsoft Research de Kasım 2024'te maliyeti düşürmeye yönelik LazyGraphRAG'i duyurdu. Blog yazısına göre LazyGraphRAG indekslemede LLM kullanmaz: kavramları dil işleme yöntemleriyle isim öbeklerinden çıkarır ve özetlemeyi tamamen sorgu zamanına erteler. Yazıya göre indeksleme maliyeti vektör RAG'le aynı ve tam GraphRAG'in %0,1'i kadardır.

::: tip Akılda tutun
GraphRAG'in sorgu zamanı ucuzlayabilir, ama indeksleme LLM çağrısıyla ödenir ve her büyük güncellemede yeniden ödenir. Benimsemeden önce maliyeti kendi koleksiyonunuzun küçük bir örneğiyle ölçün.
:::

## graphrag kütüphanesi

Microsoft, yaklaşımın açık kaynak uygulamasını `graphrag` adıyla yayımlar. Aralık 2026 itibarıyla PyPI'daki son sürüm 3.3.0'dır (Ekim 2026); paket MIT lisanslıdır ve Python 3.11 ile 3.13 arasını destekler. Kütüphanenin "Get Started" sayfasındaki en kısa akış aşağıdadır. Bu komutları biz çalıştırmadık; indeksleme bir LLM API anahtarı ister ve ücretlidir.

```bash
python -m pip install graphrag
graphrag init
graphrag index
graphrag query "What are the top themes in this story?"
graphrag query "Who is Scrooge and what are his main relationships?" --method local
```

`graphrag init` çalışma klasöründe ayar dosyası `settings.yaml`'ı, API anahtarının yazılacağı `.env` dosyasını (`GRAPHRAG_API_KEY`) ve belgelerin konacağı `input/` klasörünü oluşturur. `graphrag index` indekslemeyi çalıştırır ve sonuçları `output/` klasörüne parquet dosyaları olarak yazar. Belgelerdeki ilk sorgu örneği küresel, `--method local` verilen ikincisi yerel aramadır. Belgeler ayrıca, küçük sürüm geçişlerinde `graphrag init --root [path] --force` komutunun ayarları ve prompt'ları üzerine yazacağını, bu yüzden önce yedek alınması gerektiğini belirtir.

## Tuzaklar ve güvenlik

::: warning Aynı varlık, farklı adlar
Makalede varlıklar ad üzerinden birebir eşleştirildi. "Mustafa Kemal" ile "Atatürk", "THY" ile "Türk Hava Yolları" ayrı düğümler olur ve bilgileri iki topluluğa bölünür. Türkçede durum daha da zordur: LLM varlığı metinde geçtiği ekli biçimiyle ("Ankara'da", "Ankara'nın") çıkarırsa aynı şehir birkaç düğüme ayrılır. Çıkarma prompt'unda varlıkların yalın halde yazılmasını isteyin ve grafı kurmadan önce adları normalleştirin (büyük-küçük harf, kesme işaretinden sonraki ek, bilinen eş anlamlılar). Böylece aynı varlığın bilgileri tek düğümde toplanır ve topluluklar gerçek konuları yansıtır.
:::

::: warning Topluluklar arasında kalan bilgi
Python örneğinde "Elif Kaya açıklama yaptı Grev" ilişkisi hiçbir topluluk özetine girmedi. Küresel arama yalnızca özetlere baktığı için bu tür köprü bilgileri kaçırabilir. Koleksiyonda konular arası bağlantılar önemliyse, alt düzey özetlerle deneme yapın ve belirli varlıklar hakkındaki soruları yerel aramaya yönlendirin.
:::

::: warning Özetler de halüsinasyon içerebilir
Topluluk özetlerini bir LLM yazar ve bu özetler sorgu zamanında kaynak metin yerine kullanılır. Özetteki bir hata, o topluluğa dokunan her küresel cevaba taşınır. Özetlerin hangi varlıklardan ve metin birimlerinden üretildiğini saklayın ve cevapta kaynak metne bağlantı verin; GraphRAG'in blog yazısı da yaklaşımın her cevapta kaynak bilgisini koruduğunu vurgular.
:::

::: danger Topluluk özetleri yetki sınırlarını karıştırır
Bir topluluk özeti, farklı belgelerden gelen bilgileri tek bir metinde birleştirir. Bu belgelerden biri yalnızca yöneticilerin görebileceği bir rapor, öteki herkese açık bir duyuru ise, özet gizli bilgiyi de içerir ve küresel arama bu özeti her kullanıcıya gösterebilir. Getirme zamanındaki parça düzeyi yetki filtresi burada işe yaramaz, çünkü özet artık tek bir belgeye ait değildir. Yetki düzeyi ya da kiracı başına ayrı graf ve ayrı topluluk özetleri kurun; böylece bir kullanıcının sorgusu yalnızca görmeye yetkili olduğu belgelerden üretilmiş özetlere ulaşır. Ayrıntılar [Çok kiracılı RAG](./multi-tenant-rag) ve [Kurumsal RAG](./enterprise-rag) sayfalarında.
:::

::: danger Tek bir belge, koleksiyonun "teması" olabilir
Çıkarma adımı her belgeye güvenir. Koleksiyona eklenen tek bir kötü niyetli belge, çok sayıda varlık ve ilişki üreterek kendi topluluğunu kurabilir ya da var olan bir topluluğun özetini değiştirebilir. Küresel cevap bunu "koleksiyonun ana temalarından biri" gibi sunar. Ayrıca belgenin metni çıkarma prompt'unun içine girdiği için, içine gizlenmiş talimatlar çıkarma modelini de yönlendirebilir; bkz. [İstem enjeksiyonu](../15-prompt-engineering/prompt-injection). Koleksiyona kimin belge ekleyebildiğini sınırlayın, her varlık ve ilişki için kaynak metin birimlerini saklayın ve tek bir kaynaktan gelen iddiaları, birden çok bağımsız kaynakta geçenlerden ayırt edin. Böylece tek bir belgenin etkisi görünür olur ve gerektiğinde o belgenin bütün katkıları geri alınabilir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| GraphRAG | GraphRAG | Belgelerden bilgi grafı ve topluluk özetleri çıkarıp küresel sorulara cevap veren yaklaşım. |
| Sorguya odaklı özetleme | query-focused summarization (QFS) | Bir soru doğrultusunda bütün koleksiyonu özetleme görevi. |
| Metin birimi | text unit | GraphRAG kütüphanesinde işlenen parça. |
| Toplama turu | gleaning | LLM'e kaçırdığı varlıkları sorup yeniden çıkarma yaptırma. |
| Topluluk | community | Kendi içinde sık, dışarıyla seyrek bağlantılı düğüm grubu. |
| Modülerlik | modularity | Topluluk bölmesinin, rastgele beklentiye göre ne kadar iyi olduğunu ölçen sayı. |
| Topluluk özeti | community summary / report | Bir topluluğun varlıklarını ve ilişkilerini anlatan, LLM'in yazdığı metin. |
| Küresel arama | global search | Topluluk özetleri üzerinde map-reduce ile cevap üretme. |
| Yerel arama | local search | Sorudaki varlıklardan başlayıp komşularından bağlam toplama. |

## Özet

::: tip Özet
- Vektör RAG, cevabı bütün koleksiyona dağılmış "ana temalar neler?" türü sorularda zayıftır. GraphRAG (Edge ve arkadaşları, 2024) bu sorulara önceden yazılmış topluluk özetleriyle cevap verir.
- İndekslemede bir LLM parçalardan varlık, ilişki ve iddia çıkarır; varlıklar birleştirilir, Leiden ile hiyerarşik topluluklar bulunur ve her topluluk için aşağıdan yukarıya bir özet yazılır.
- Küresel arama topluluk özetleri üzerinde map-reduce yapar; yerel arama sorudaki varlıklardan başlar. Kütüphane ayrıca DRIFT ve temel arama sunar.
- Makalede küresel yaklaşımlar, kapsamlılıkta vektör RAG'e karşı %72–83, çeşitlilikte %62–82 oranında kazandı; kök düzey özetler, kaynak metni özetlemeye göre %97'den fazla daha az token kullandı.
- En büyük bedel indekslemedir: her parça, varlık ve topluluk için LLM çağrısı gerekir ve güncellemelerde yeniden ödenir. LazyGraphRAG (Kasım 2024) bu maliyeti hedefler.
- Varlık adlarını normalleştirin, kaynak bağlantılarını saklayın, yetki düzeyi başına ayrı graf kurun ve koleksiyona belge ekleyebilenleri sınırlayın.
:::

## Kaynaklar

- [Edge ve arkadaşları (2024): From Local to Global: A Graph RAG Approach to Query-Focused Summarization (arXiv)](https://arxiv.org/abs/2404.16130)
- [GraphRAG makalesinin HTML sürümü (arXiv)](https://arxiv.org/html/2404.16130)
- [Microsoft Research Blog (Şubat 2024): GraphRAG: Unlocking LLM discovery on narrative private data](https://www.microsoft.com/en-us/research/blog/graphrag-unlocking-llm-discovery-on-narrative-private-data/)
- [Microsoft Research Blog (Kasım 2024): LazyGraphRAG: Setting a new standard for quality and cost](https://www.microsoft.com/en-us/research/blog/lazygraphrag-setting-a-new-standard-for-quality-and-cost/)
- [GraphRAG belgeleri](https://microsoft.github.io/graphrag/)
- [GraphRAG belgeleri: Get Started](https://microsoft.github.io/graphrag/get_started/)
- [PyPI: graphrag](https://pypi.org/project/graphrag/)
- [Traag, Waltman ve van Eck (2019): From Louvain to Leiden: guaranteeing well-connected communities (arXiv)](https://arxiv.org/abs/1810.08473)
