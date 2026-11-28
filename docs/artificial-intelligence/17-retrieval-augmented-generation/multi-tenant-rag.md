---
title: Çok kiracılı RAG (Multi-Tenant RAG)
description: Çok kiracılı RAG; kiracı başına indeks, kiracı başına bölüm ve ortak indeks ile kiracı filtresi modelleri ve tarihli satıcı örnekleri (Pinecone, Weaviate, Qdrant), kiracı kimliğinin hattın her katmanından geçmesi, kanarya testi, kiracılar arasında paylaşılan arama istatistikleri, gürültülü komşular ve adil sıra, kiracı başına anahtarlar, kiracıyı silmek ve kiracılar arası sızıntının üç yolu.
---

# Çok kiracılı RAG (Multi-Tenant RAG)

Bir RAG ürününü birçok şirkete satıyorsanız, her şirketin belgeleri, sohbetleri ve cevapları aynı altyapıdan geçer. Bu şirketlerin her birine kiracı (**tenant**) denir. Bir kiracının belgesinin başka bir kiracıya verilen cevaba tek bir cümleyle bile girmesi, ürününüzün başına gelebilecek en ağır hatalardan biridir. Bu sayfada kiracıları birbirinden yalıtmanın üç modelini, kiracı kimliğinin RAG hattında geçmesi gereken yerleri, bir kiracının ötekileri yavaşlatmasını ve sızıntının hangi yollardan olduğunu göreceksiniz.

::: info Bu konuda
- Kısa bir hatırlatma: kiracı filtresi
- Yalıtım modelleri
- Kiracı kimliği hattın her katmanından geçer
- Kanarya testiyle sızıntı aramak
- Paylaşılan arama istatistikleri
- Gürültülü komşular
- Kiracı başına anahtarlar ve kiracıyı silmek
- Kiracılar arası sızıntının üç yolu
:::

## Kısa bir hatırlatma: kiracı filtresi

Vektör veritabanlarında çok kiracılığın temeli [Üst veri filtreleme](../16-embeddings-and-vector-databases/metadata-filtering) konusunda anlatıldı. Oradaki ana kural şuydu: kiracı filtresi istemcinin gönderdiği istekten değil, sunucunun kimliğini doğruladığı oturumdan alınır. Qdrant, Chroma ve LanceDB sayfaları da kendi çok kiracılık seçeneklerini anlatır. Bu sayfa bunları tekrar etmez; bir RAG hattına özgü olan sorulara bakar. Kiracı yalnızca vektör aramasında değil, önbellekte, anahtar sözcük indeksinde, sohbet geçmişinde, günlüklerde ve modelin prompt'unda da yalıtılmalıdır.

## Yalıtım modelleri

Kiracıları yalıtmanın üç temel modeli vardır:

1. **Kiracı başına indeks:** Her kiracının kendi indeksi, koleksiyonu ya da veritabanı vardır. Bir kiracının sorgusu başka bir indekse hiç dokunmaz. Yalıtım en güçlüdür, ama indeks sayısı kiracı sayısıyla büyür ve binlerce küçük indeksi yönetmek ağırlaşır.
2. **Kiracı başına bölüm:** Tek bir veritabanında her kiracıya ayrı bir bölüm ayrılır. Pinecone'da bu bölüme ad alanı (**namespace**) denir. Weaviate'te çok kiracılık açıldığında her kiracı ayrı bir shard'da saklanır. Shard (**shard**), veritabanının ayrı saklanan ve ayrı yönetilen bir bölümüdür; bu sayfada RAG parçalarıyla karışmasın diye İngilizce adıyla anıyoruz. Depolama ayrıdır, yönetim tektir.
3. **Ortak indeks ve kiracı filtresi:** Bütün kiracıların parçaları tek indekste durur, her parçanın üst verisinde bir kiracı alanı vardır ve her sorguya bu alanla bir filtre eklenir. Kaynak kullanımı en verimlidir. Yalıtım ise tamamen filtrenin her sorguda doğru eklenmesine bağlıdır.

<RagMultiTenantRagIsolationModelsDiagram />

Satıcıların önerileri farklıdır ve bu farklar ürünlerinin yapısından gelir. Aşağıdaki bilgiler satıcı belgelerinde Aralık 2026'da yer alan bilgilerdir:

- **Pinecone** kiracı başına bir ad alanı önerir. Belgelere göre her ad alanı ayrı saklanır ve bu, kiracılar arasında fiziksel bir yalıtım sağlar. Arama maliyeti ad alanının büyüklüğüne göre hesaplandığı için, 1 GB'lık 100 kiracının her biri kendi ad alanında aranırsa arama başına 1 okuma birimi harcanır; aynı veri tek bir 100 GB'lık ad alanında filtreyle aranırsa 100 birim harcanır. Belgeler filtre yolunu, yalıtımın kesin gerekmediği ya da kiracılar arasında arama yapılması gereken durumlar için önerir ve `$in` ile `$nin` operatörlerinin 10.000 değerle sınırlı olduğunu not eder. Bir kiracıyı silmek, ad alanını silmekten ibarettir.
- **Weaviate** belgeleri, çok kiracılık açıldığında her kiracının ayrı bir shard'da saklandığını ve bir kiracıdaki verinin başka bir kiracıya görünmediğini yazar. Kiracılar etkin (`ACTIVE`), etkin olmayan (`INACTIVE`, diskte) ya da buluta taşınmış (`OFFLOADED`) durumda olabilir; böylece uzun süre kullanılmayan kiracılar bellekte yer kaplamaz. Bir kiracıyı silmek, ona ait bütün nesneleri siler.
- **Qdrant** belgeleri ise ters yönde bir öneri yapar: her kiracı için ayrı koleksiyon açmanın nadiren en verimli yol olduğunu, çok sayıda küçük kiracı için tek koleksiyon ve kiracı alanıyla bölmenin uygun olduğunu söyler. Az sayıda büyük kiracı için kiracı başına shard (1.7.0), ikisinin karışımı için katmanlı çok kiracılık (1.16.0) sunar: küçük kiracılar ortak bir shard'da durur, yaklaşık 20.000 noktayı geçen bir kiracı kendi shard'ına taşınır.

| | Kiracı başına indeks | Kiracı başına bölüm | Ortak indeks + filtre |
| --- | --- | --- | --- |
| Yalıtım | En güçlü | Güçlü, depolama ayrı | Yalnızca filtreye bağlı |
| Kiracı sayısı binlerce olunca | Yönetim ağırlaşır | Genellikle uygun | Uygun |
| Gürültülü komşu etkisi | Az | Az | Fazla |
| Kiracıyı silmek | İndeksi sil | Bölümü sil | Filtreyle sil, kalıntıları ara |
| Kiracıya özel ayar (model, parçalama) | Kolay | Kısmen | Zor |
| Kiracılar arası arama | Zor | Zor | Kolay |

Model seçiminde iki soru belirleyicidir. Birincisi, kiracılarınız sözleşmeyle ya da mevzuat gereği ayrı depolama istiyor mu? İstiyorsa ortak indeks seçeneği baştan elenir. İkincisi, kiracı büyüklükleri ne kadar farklı? Birkaç dev ve binlerce küçük kiracı varsa, Qdrant'ın katmanlı yaklaşımı gibi bir karışım genellikle en dengeli sonuçtur.

::: tip Akılda tutun
Yalıtım ne kadar güçlüyse kiracı başına maliyet o kadar yüksektir. Ortak indeks modelini seçerseniz yalıtımın bütün yükü, her sorguda doğru eklenmesi gereken tek bir filtreye biner.
:::

## Kiracı kimliği hattın her katmanından geçer

Bir RAG isteği yalnızca vektör indeksine gitmez. Kiracı kimliğinin, verinin durduğu ya da bir yerden okunduğu her katmanda bulunması gerekir:

- **Getirme:** Vektör indeksi, anahtar sözcük indeksi ve varsa graf ya da SQL kaynağı. [Hibrit getirme](./hybrid-retrieval) kullanıyorsanız filtrenin her alt aramaya ayrı ayrı eklenmesi gerekir.
- **Önbellekler:** Gömme önbelleği, getirme sonucu önbelleği ve cevap önbelleği. Anahtarda kiracı yoksa bir kiracının sonucu ötekine döner. Ayrıntıları [RAG'de önbellekleme](./rag-caching) konusunda.
- **Sohbet geçmişi ve bellek:** Önceki mesajlar sorgu yeniden yazımında ve bağlamda kullanılır; başka bir kiracının oturumuna karışmamalıdır.
- **Prompt'un sabit kısımları:** Az örnekli prompt'lardaki örnekler gerçek müşteri verisinden seçildiyse, bir kiracının verisi bütün kiracıların prompt'una girer.
- **Günlükler ve değerlendirme verisi:** Sorgular ve cevaplar kaydediliyorsa, bu kayıtlar kiracı alanı taşımalı ve erişimleri de kiracıya göre sınırlanmalıdır.

<RagMultiTenantRagLeakPathsDiagram />

Bu kadar çok yerde "filtreyi eklemeyi unutmamak" bir disiplin sorunu gibi görünür, ama disipline güvenmek yetmez. Daha güvenilir yol, kiracısız erişimi kodun yapısıyla imkansız hale getirmektir. Aşağıdaki kodda `Depo` bütün kiracıların parçalarını tutan ortak indeksi temsil ediyor. `ara` metodu kiracı verilmeden çalışmayı reddediyor. `KiraciDeposu` ise kiracıyı yalnızca oturumdan alan ince bir sarmalayıcı; uygulama kodu ortak depoya değil, her istekte oturumdan kurulan bu sarmalayıcıya erişiyor.

Arama bilerek basit tutuldu: sorgudaki bir sözcüğü içeren parçalar döndürülüyor. `tam_ifade_ara` ise sonradan eklenmiş ikinci bir arama yolunu temsil ediyor ve geliştirici orada kiracı filtresini unutmuş.

```python
class Depo:
    """Bütün kiracıların parçalarını tutan ortak indeks (gerçekte vektör veritabanı)."""

    def __init__(self):
        self._parcalar = []

    def ekle(self, kiraci, kimlik, metin):
        self._parcalar.append({"kiraci": kiraci, "kimlik": kimlik, "metin": metin})

    def ara(self, sorgu, kiraci):
        if not kiraci:
            raise PermissionError("kiracısız arama yasak")
        sozcukler = set(sorgu.lower().split())
        return [p["kimlik"] for p in self._parcalar
                if p["kiraci"] == kiraci and sozcukler & set(p["metin"].lower().split())]

    def tam_ifade_ara(self, ifade):
        # Sonradan eklenen ikinci arama yolu: geliştirici kiracı filtresini unuttu.
        return [p["kimlik"] for p in self._parcalar if ifade.lower() in p["metin"].lower()]


class KiraciDeposu:
    """Kiracıyı yalnızca doğrulanmış oturumdan alan ince sarmalayıcı."""

    def __init__(self, depo, oturum):
        self._depo = depo
        self._kiraci = oturum["kiraci"]  # istekten değil, oturumdan

    def ara(self, sorgu):
        return self._depo.ara(sorgu, self._kiraci)


depo = Depo()
depo.ekle("acme", "a1", "iade politikası 30 gün")
depo.ekle("beta", "b1", "iade politikası 14 gün")
depo.ekle("beta", "b-kanarya", "KANARYA-B-7f3 gizli fiyat listesi")

oturum = {"kullanici": "ayse", "kiraci": "acme"}
print(KiraciDeposu(depo, oturum).ara("iade politikası nedir"))

try:
    depo.ara("iade politikası nedir", kiraci=None)
except PermissionError as hata:
    print("PermissionError:", hata)

# Kanarya testi: acme oturumundaki hiçbir arama yolu beta'nın kanaryasını döndürmemeli.
arama_yollari = {
    "ara": KiraciDeposu(depo, oturum).ara,
    "tam_ifade_ara": depo.tam_ifade_ara,
}
for ad, arama in arama_yollari.items():
    sonuc = arama("KANARYA-B-7f3 gizli fiyat")
    print(f"{ad:14} ->", "SIZINTI" if "b-kanarya" in sonuc else "temiz", sonuc)
```

```text
['a1']
PermissionError: kiracısız arama yasak
ara            -> temiz []
tam_ifade_ara  -> SIZINTI ['b-kanarya']
```

İlk iki satır sarmalayıcının işini gösteriyor: acme oturumundaki Ayşe yalnızca acme'nin `a1` parçasını aldı; beta'nın aynı konudaki `b1` parçası, sorgu ona da uyduğu halde gelmedi. Kiracısız bir arama ise hata verdi. Bu hata bir güvenlik ağıdır: kiracı bilgisi bir yerde kaybolursa sistem "herkesin verisinde ara" diye devam etmek yerine durur.

Son iki satır kanarya testinin (**canary test**) sonucudur. Kanarya, yalnızca bir kiracıya ait, başka hiçbir yerde geçmeyen benzersiz bir işarettir (`KANARYA-B-7f3`). Test, başka bir kiracının oturumundan bütün arama yollarını bu işaretle dener; işaretli parça dönerse yalıtım bozuktur. Sarmalayıcıdan geçen yol temiz çıktı. Sonradan eklenen `tam_ifade_ara` ise sızdırdı. Bu testi her yeni arama yolu, her önbellek ve her sorgu dönüştürme adımı için sürekli entegrasyon testlerinize ekleyin. Kanarya içeriğini cevap metninde de arayın: bir sızıntı bazen getirme sonuçlarında değil, modelin cevabında ortaya çıkar.

::: tip Akılda tutun
Kiracı filtresini her çağrıda hatırlamaya değil, kiracısız erişimi imkansız kılan bir katmana güvenin. Her arama yolunu ve önbelleği, başka kiracıya ait bir kanaryayla sürekli test edin.
:::

## Paylaşılan arama istatistikleri

Ortak indeks modelinde kiracı filtresi doğru eklense bile kiracılar bir şeyi paylaşmaya devam eder: arama istatistiklerini. BM25 gibi anahtar sözcük puanları, bir terimin koleksiyonda ne kadar nadir olduğuna bakar; buna ters belge sıklığı (**inverse document frequency**, **IDF**) denir. Ayrıntısı [BM25 sıralama fonksiyonu](../16-embeddings-and-vector-databases/bm25) konusunda. Koleksiyon bütün kiracıların belgelerinden oluşuyorsa, bir terimin nadir olup olmadığına başka kiracıların belgeleri de karar verir.

Aşağıdaki kod bunu basit bir IDF ile, `log(N / df)` formülüyle gösteriyor: `N` belge sayısı, `df` terimi içeren belge sayısı. acme'nin dört belgesi var; "fatura" bunların yalnızca birinde, "itiraz" üçünde geçiyor. beta'nın 100 belgesinin hepsinde "fatura" geçiyor. Kiracı filtresi iki durumda da uygulanıyor; değişen yalnızca IDF'nin hangi belgelerden hesaplandığı.

```python
import math

belgeler = [
    ("acme", "a1", "fatura hatası düzeltme"),
    ("acme", "a2", "itiraz süresi"),
    ("acme", "a3", "itiraz dilekçesi"),
    ("acme", "a4", "itiraz sonucu"),
]
# beta'nın 100 belgesinin hepsinde "fatura" geçiyor.
belgeler += [("beta", f"b{i}", "fatura kesildi") for i in range(100)]


def idf(terim, havuz):
    df = sum(terim in metin.split() for _, _, metin in havuz)
    return math.log(len(havuz) / df)


def sirala(sorgu, kiraci, istatistik_havuzu):
    adaylar = [b for b in belgeler if b[0] == kiraci]  # kiracı filtresi uygulanıyor
    puan = {b[1]: sum(idf(t, istatistik_havuzu) for t in sorgu.split() if t in b[2].split())
            for b in adaylar}
    return sorted(puan.items(), key=lambda x: -x[1])


sorgu = "fatura itiraz"
ortak = sirala(sorgu, "acme", belgeler)
kiraci_ici = sirala(sorgu, "acme", [b for b in belgeler if b[0] == "acme"])
print("ortak istatistik :", [(k, round(p, 2)) for k, p in ortak])
print("kiracı istatistiği:", [(k, round(p, 2)) for k, p in kiraci_ici])
```

```text
ortak istatistik : [('a2', 3.55), ('a3', 3.55), ('a4', 3.55), ('a1', 0.03)]
kiracı istatistiği: [('a1', 1.39), ('a2', 0.29), ('a3', 0.29), ('a4', 0.29)]
```

acme için "fatura" nadir bir terimdir ve a1, sorguyla en ayırt edici biçimde eşleşen belgedir. Kiracı içi istatistikle a1 birinci oldu: `log(4 / 1) ≈ 1,39`. Ortak istatistikle ise "fatura" 104 belgenin 101'inde geçtiği için neredeyse sıfır ağırlık aldı (`log(104 / 101) ≈ 0,03`) ve a1 son sıraya düştü. acme'nin sonuçlarını beta'nın belgeleri bozdu. Bu bir kalite sorunudur. Ayrıca puanların başka kiracıların içeriğinden etkilenmesi, en azından kuramsal olarak, o içerik hakkında dolaylı bilgi veren bir yan kanaldır.

Qdrant belgeleri bu sorunu adıyla anar: varsayılan olarak bu istatistikler sorgulanan shard'ın tamamından hesaplanır ve kiracılar karışır. 1.19.0 sürümünden beri bir `idf` arama parametresiyle istatistiklerin, örneğin tek bir kiracının verisinden hesaplanması sağlanabilir. Kullandığınız arama motorunun bu istatistikleri nasıl hesapladığını kontrol edin. Kiracı başına indeks ya da bölüm modellerinde sorun kendiliğinden ortadan kalkar.

## Gürültülü komşular

Kiracılar aynı kaynakları paylaşıyorsa, birinin yoğun kullanımı ötekileri yavaşlatır. Buna gürültülü komşu (**noisy neighbour**) sorunu denir. RAG'de en tipik örnek veri alımıdır: büyük bir kiracı 1000 belgelik bir yeniden indeksleme başlatır, gömme kotası ve işçiler onun işleriyle dolar, küçük bir kiracının az önce yüklediği üç belge saatlerce aranamaz.

Aşağıdaki kod bunu **varsayımsal** bir iş süresiyle (belge başına 10 ms) modelliyor. Tek bir FIFO kuyruğu ile kiracı başına sıra tutan, kuyruklardan sırayla birer iş alan adil bir sırayı karşılaştırıyor.

```python
from collections import deque

IS_SURESI_MS = 10  # varsayımsal: bir belgeyi parçalayıp gömmek

# beta 1000 belgelik yeniden indeksleme başlattı; hemen ardından acme 3 belge yükledi.
isler = [("beta", i) for i in range(1000)] + [("acme", i) for i in range(3)]


def fifo(isler):
    return list(isler)


def kiraci_sirali(isler):
    kuyruklar = {}
    for kiraci, no in isler:
        kuyruklar.setdefault(kiraci, deque()).append((kiraci, no))
    sira = []
    while kuyruklar:
        for kiraci in list(kuyruklar):
            sira.append(kuyruklar[kiraci].popleft())
            if not kuyruklar[kiraci]:
                del kuyruklar[kiraci]
    return sira


for ad, siralayici in [("tek kuyruk (FIFO)", fifo), ("kiracı başına sıra", kiraci_sirali)]:
    sira = siralayici(isler)
    bitis = {}
    for adim, (kiraci, _) in enumerate(sira, start=1):
        bitis[kiraci] = adim * IS_SURESI_MS
    print(f"{ad:20} acme bitti: {bitis['acme'] / 1000:5.2f} sn, beta bitti: {bitis['beta'] / 1000:5.2f} sn")
```

```text
tek kuyruk (FIFO)    acme bitti: 10.03 sn, beta bitti: 10.00 sn
kiracı başına sıra   acme bitti:  0.06 sn, beta bitti: 10.03 sn
```

Tek kuyrukta acme'nin üç belgesi beta'nın 1000 belgesinin arkasında bekledi ve 10 saniye sonra bitti. Kiracı başına sırada üç belge 0,06 saniyede bitti; beta ise yalnızca 30 ms kaybetti. Toplam iş aynı, ama bekleme adil dağıldı. Gerçek sayılar gömme modelinize ve donanımınıza bağlıdır; ilke değişmez.

Aynı fikir sorgu tarafında da uygulanır. Kiracı başına sorgu ve token kotaları, bir kiracının LLM sağlayıcısındaki hız sınırınızın tamamını tüketmesini engeller. Çok büyük kiracıları ayrı bir bölüme ya da shard'a taşımak, onların arama yükünü de ötekilerden ayırır. Pinecone belgeleri kiracı başına ad alanı modelinin gürültülü komşu etkisi yaratmadığını belirtir; ortak indeks modelinde ise bu korumayı kendiniz kurarsınız.

::: warning Kiracı başına ayar, ortak indekste zordur
Kiracılardan biri farklı bir gömme modeli, farklı bir parça boyutu ya da başka bir dil isterse, ortak indeks modeli bunu taşıyamaz: aynı indeksteki vektörler aynı modelden gelmek zorundadır. Kiracıya özel ayar bir ürün özelliği olacaksa, bunu yalıtım modelini seçerken hesaba katın.
:::

## Kiracı başına anahtarlar ve kiracıyı silmek

Kiracı verisini diskte şifrelerken (**encryption at rest**) her kiracıya ayrı bir şifreleme anahtarı vermek yaygın bir tasarımdır. Kiracının verisi kendi veri anahtarıyla şifrelenir, bu anahtar da bir anahtar yönetim servisinde tutulan ana anahtarla şifrelenir. Bu tasarımın iki faydası vardır. Birincisi, bir kiracının anahtarına erişim, ötekilerin verisine erişim sağlamaz. İkincisi, kiracı ayrıldığında anahtarını yok etmek, o kiracının yedeklerde ve unutulmuş kopyalarda kalan verisini de okunamaz hale getirir. Bu yönteme kriptografik silme (**crypto-shredding**) denir. Vektör araması şifresi çözülmüş vektörler üzerinde çalıştığı için, kiracı başına anahtar en doğal biçimde kiracı başına indeks ya da bölüm modelleriyle birleşir.

Kiracı başına anahtar fikri başka yerlerde de işe yarar. LLM ve gömme sağlayıcılarına kiracı başına ayrı API anahtarı ya da en azından ayrı kullanım etiketi ile gitmek, maliyeti kiracıya göre izlemeyi ve kotaları uygulamayı kolaylaştırır.

Bir kiracıyı silmek, modellerin en belirgin farkıdır. Kiracı başına indeks ya da bölümde indeksi ya da bölümü silersiniz; Pinecone ve Weaviate belgeleri bunu tek bir işlem olarak anlatır. Ortak indekste ise kiracının bütün parçalarını filtreyle silmeniz, sonra önbelleklerde, sohbet geçmişinde, günlüklerde, değerlendirme kümelerinde ve yedeklerde kalıntı aramanız gerekir. Belge silmenin genel adımları [Belge silme](./document-deletion) konusunda.

## Kiracılar arası sızıntının üç yolu

::: danger Kiracılar arası sızıntı: eksik filtre, ortak önbellek ve başka kiracının parçası
**1. Eksik filtre.** Vektör aramasında filtre vardır, ama sonradan eklenen bir anahtar sözcük araması, bir sorgu genişletme adımı ya da bir yönetim aracı filtresiz çalışır. Yukarıdaki `tam_ifade_ara` bunun örneğidir. Çözüm, kiracıyı oturumdan alan ve kiracısız çağrıyı reddeden tek bir veri erişim katmanıdır; uygulama kodu indekse doğrudan değil, bu katman üzerinden erişir. Bu işe yarar, çünkü filtreyi her yeni kod yolunda hatırlamak gerekmez: kiracısız bir yol yazmak, katmanı atlamayı gerektirir ve kanarya testleri bunu yakalar.

**2. Ortak önbellek.** "İade süresi kaç gün?" sorusunun cevabı acme için 30, beta için 14 gündür. Cevap önbelleğinin anahtarı yalnızca soru metniyse, beta'nın kullanıcısı acme'nin cevabını, üstelik acme'nin belgelerine verilmiş atıflarla birlikte alır. Çözüm, her önbellek anahtarına kiracı kimliğini koymaktır; kiracı içinde yetki farkları varsa kullanıcının yetki kapsamını da. Bu işe yarar, çünkü iki kiracının aynı soruyu sorması artık aynı anahtarı üretmez.

**3. Başka kiracının parçası.** Bir parça veri alımında yanlış kiracı alanıyla yazılırsa ya da kiracı alanı hiç yazılmazsa, filtre doğru çalıştığı halde parça yanlış kiracının sonuçlarında görünür. Vektörün kendisi de masum değildir: Morris ve arkadaşları (EMNLP 2023), gömme vektörlerinden metni geri kurmayı denedi ve 32 token'lık metinlerin %92'sini birebir geri elde etti. Bu yüzden başka kiracıya ait bir vektörün sızması, metnin sızması gibi değerlendirilmelidir. Çözüm, kiracı alanını veri alımında belgenin geldiği kaynağın kimliğinden türetmek, kiracı alanı boş olan parçayı indekse hiç yazmamak ve vektörleri metinle aynı gizlilik düzeyinde korumaktır. Bu işe yarar, çünkü filtre ancak doğru etiketlenmiş veriyi doğru ayırabilir; etiketin kaynağı güvenilir olunca filtre de güvenilir olur.

OWASP'ın 2025 tarihli LLM risk listesi bu riskleri "LLM08: Vector and Embedding Weaknesses" başlığında toplar ve çok kiracılı ortamlarda bir grubun vektörlerinin başka bir grubun sorgusuna getirilebileceği senaryoyu açıkça anlatır. Önerdiği çözüm, yetkiye duyarlı bir vektör deposu ve veri kümelerinin mantıksal ve erişim düzeyinde sıkı biçimde bölünmesidir.
:::

::: danger Bir kiracının belgesindeki talimat
Kiracılar kendi belgelerini yükleyebiliyorsa, bir kiracının belgesine yazılmış bir talimat o kiracının kendi cevaplarını etkileyebilir; bu [İstem enjeksiyonu](../15-prompt-engineering/prompt-injection) konusunun bir örneğidir. Yalıtım doğruysa bu etki o kiracıyla sınırlı kalır. Ama kiracıların içeriği ortak bir yere akıyorsa (bütün kiracılar için kullanılan bir örnek havuzu, ortak bir "sık sorulanlar" indeksi, ince ayar verisi), bir kiracının talimatı herkesin cevabına girer. Kiracı içeriğini kiracılar arası ortak kaynaklara insan onayı olmadan almayın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Kiracı | tenant | Aynı sistemi paylaşan müşterilerden biri. |
| Çok kiracılık | multi-tenancy | Birden çok müşterinin verisini aynı sistemde birbirinden yalıtarak tutmak. |
| Ad alanı | namespace | Tek bir indeksin içinde ayrı saklanan bölüm; Pinecone'un kiracı birimi. |
| Shard | shard | Veritabanının ayrı saklanan ve ayrı yönetilen bir bölümü. |
| Kanarya testi | canary test | Bir kiracıya ait benzersiz bir işaretin başka bir kiracıda görünüp görünmediğini denetleyen test. |
| Ters belge sıklığı | inverse document frequency (IDF) | Bir terimin koleksiyonda ne kadar nadir olduğunu ölçen istatistik. |
| Gürültülü komşu | noisy neighbour | Paylaşılan kaynakları yoğun kullanarak ötekileri yavaşlatan kiracı. |
| Diskte şifreleme | encryption at rest | Saklanan verinin şifreli tutulması. |
| Kriptografik silme | crypto-shredding | Anahtarı yok ederek şifreli veriyi okunamaz hale getirmek. |

## Özet

::: tip Özet
- Üç yalıtım modeli vardır: kiracı başına indeks, kiracı başına bölüm (ad alanı ya da shard) ve ortak indeks ile kiracı filtresi. Yalıtım güçlendikçe kiracı başına maliyet artar.
- Satıcılar farklı önerir (Aralık 2026): Pinecone kiracı başına ad alanı, Weaviate kiracı başına shard, Qdrant çok sayıda küçük kiracı için tek koleksiyon ve büyükler için ayrı shard.
- Kiracı kimliği yalnızca vektör aramasında değil; anahtar sözcük aramasında, önbelleklerde, sohbet geçmişinde, prompt örneklerinde ve günlüklerde de bulunmalıdır.
- Kiracısız erişimi imkansız kılan bir veri erişim katmanı kurun ve her arama yolunu kanarya testleriyle sürekli deneyin.
- Ortak indekste IDF gibi arama istatistikleri kiracılar arasında karışır; kiracı içi istatistik kullanın.
- Gürültülü komşulara karşı kiracı başına kuyruk, kota ve gerekirse ayrı bölüm kullanın.
- Sızıntının üç yolu eksik filtre, kiracısız önbellek anahtarı ve yanlış kiracıya yazılmış parçadır; vektörleri metin kadar gizli tutun.
:::

## Kaynaklar

- [Pinecone belgeleri: Implement multitenancy](https://docs.pinecone.io/guides/index-data/implement-multitenancy)
- [Weaviate belgeleri: Multi-tenancy operations](https://docs.weaviate.io/weaviate/manage-collections/multi-tenancy)
- [Qdrant belgeleri: Multitenancy](https://qdrant.tech/documentation/guides/multiple-partitions/)
- [OWASP GenAI: LLM08:2025 Vector and Embedding Weaknesses](https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/)
- [Morris ve arkadaşları (2023): Text Embeddings Reveal (Almost) As Much As Text (arXiv)](https://arxiv.org/abs/2310.06816)
