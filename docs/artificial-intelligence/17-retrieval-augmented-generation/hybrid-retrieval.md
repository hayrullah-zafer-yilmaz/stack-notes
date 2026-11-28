---
title: Hibrit getirme (Hybrid Retrieval)
description: Yoğun ve seyrek getirmeyi bir RAG hattında birleştirmek, her getiriciden kaç aday alınacağı ve bağlama kaçının gireceği, puan birleştirme ile sıra birleştirmenin aynı test kümesinde karşılaştırılması, alfa ağırlığını cevap düzeyinde ölçerek seçmek, Bruch ve arkadaşlarının (2023) bulguları, birleştirmeden sonra "iyi sonuç yok" kararı için ham sinyallere bakan bir kapı, Anthropic'in (2024) ölçümleri, maliyet, tuzaklar ve filtrelerin iki aramaya da uygulanması.
---

# Hibrit getirme (Hybrid Retrieval)

Önceki iki sayfada aynı sekiz soruyu önce yoğun getirmeyle, sonra BM25 ile aradık. Toplamlar birbirine yakındı, ama iki getirici farklı soruları kurtarıyordu: biri "tatil" ile "yıllık izin"i eşleştirdi, öteki "E-4021" kodunu ve "Selin Aydın" adını buldu. Hibrit getirme bu iki getiriciyi aynı RAG hattında birlikte çalıştırır ve sonuçlarını tek bir listeye çevirir. Bu sayfa, birleştirmenin RAG'e özgü kararlarını ele alıyor: her getiriciden kaç aday alınır, puanlar mı sıralar mı birleştirilir, ağırlık nasıl seçilir ve birleştirilmiş bir listede "iyi sonuç yok" kararı nasıl verilir?

::: info Bu konuda
- Kısa hatırlatma: hibrit arama ve RRF
- Hattaki yeri: aday derinliği ve ilk k
- İki getiriciyi aynı test kümesinde çalıştırmak
- Puan birleştirme mi, sıra birleştirme mi?
- Ağırlığı cevap düzeyinde seçmek
- Birleştirmeden sonra "iyi sonuç yok" kararı
- Ölçülmüş kazanç ve maliyet
- Tuzaklar ve güvenlik
:::

## Kısa hatırlatma

Hibrit arama (**hybrid search**), aynı sorguyu bir anahtar sözcük aramasına (genellikle BM25) ve bir vektör aramasına gönderir ve iki sonuç listesini bir birleştirme (**fusion**) adımıyla tek listeye çevirir. Birleştirmenin iki ana yolu vardır. Puan birleştirme (**score fusion**), iki aramanın puanlarını önce aynı ölçeğe getirir, sonra `alfa × vektör + (1 − alfa) × anahtar` biçiminde toplar. Sıra birleştirme (**rank fusion**) ise puanlara hiç bakmaz; en bilinen örneği olan karşılıklı sıra birleştirmede (**Reciprocal Rank Fusion**, RRF) her parça, bulunduğu her listede `1 / (60 + sıra)` puan alır. Bu yöntemler, normalleştirme tuzakları ve Weaviate, Elasticsearch, OpenSearch ile Qdrant'taki karşılıkları Bölüm 16'da anlatıldı: [Hibrit arama](../16-embeddings-and-vector-databases/hybrid-search) ve [Karşılıklı sıra birleştirme](../16-embeddings-and-vector-databases/reciprocal-rank-fusion). RRF'nin RAG'deki kullanımı, özellikle çoklu sorgu listelerini birleştirmek, [RAG'de karşılıklı sıra birleştirme](./reciprocal-rank-fusion) sayfasında.

## Hattaki yeri: aday derinliği ve ilk k

Bir RAG hattında hibrit getirme üç sayı ile tanımlanır:

- **Aday derinliği:** Her getiriciden kaç sonuç istendiği. İki listede de görünmeyen bir parça birleştirmede hiç yer alamaz, bu yüzden bu sayı bağlama girecek parça sayısından büyük tutulur.
- **Birleştirilmiş liste:** İki aday listesinin birleşimi. Bir parça iki listede de varsa tek bir aday olur; bu yüzden birleşik liste iki listenin toplamından kısadır.
- **İlk k:** Birleşik listeden bağlama giren parça sayısı. Arada bir yeniden sıralayıcı varsa, k onun çıktısından seçilir ([RAG'de yeniden sıralama](./reranking)).

<RagHybridRetrievalFlowDiagram />

İki getirici birbirinden bağımsızdır, bu yüzden aynı anda (paralel) çalıştırılır. Getirme süresi, ikisinin toplamı değil, yavaş olanın süresi kadardır. Bu sayfanın örneklerinde her getiriciden 5 aday alınıyor ve bağlama 3 parça giriyor. Gerçek sistemlerde aday derinliği genellikle onlarca, bağlama giren sayı ise ölçülerek seçilir ([RAG'de yoğun getirme](./dense-retrieval)).

## İki getiriciyi aynı test kümesinde çalıştırmak

Aşağıdaki kod, önceki iki sayfanın parçalarını bir araya getiriyor: aynı on iki parça, aynı **sahte** yoğun getirici (elle yazılmış kavram eksenleri), aynı BM25 ve aynı **sahte** LLM. BM25 bu kez bir fonksiyonun içinde değil, doğrudan modül düzeyinde kuruluyor; sonraki kodlar `terimler` ve `idf` değişkenlerini kullanacak. Kodun sonu, E-4021 sorusu için iki getiricinin aday listelerini yazdırıyor.

```python
import math
import re
from collections import Counter

parcalar = {
    "izin#1": "Yıllık izin hakkı, kıdemi bir ile beş yıl arasında olan çalışanlar için yılda 14 iş günüdür.",
    "izin#2": "Kıdemi beş yıldan fazla, on beş yıldan az olan çalışanlar yılda 20 iş günü yıllık izin kullanır.",
    "izin#3": "İzin talepleri, izin başlangıcından en az iki hafta önce yöneticiye iletilmelidir.",
    "seyahat#1": "Yurt içi seyahatlerde otel ve ulaşım faturaları 30 gün içinde masraf sistemine yüklenir.",
    "seyahat#2": "Yurt dışı seyahatlerde günlük harcırah 50 avrodur.",
    "vpn#1": "VPN bağlantısında E-4012 hatası alırsanız istemciyi kapatıp yeniden başlatın.",
    "vpn#2": "E-4021 hatası parolanızın süresinin dolduğunu gösterir; parolanızı portaldan yenileyin.",
    "parola#1": "Parolalar 90 günde bir değiştirilmeli ve en az 12 karakter olmalıdır.",
    "uzaktan#1": "Uzaktan çalışma haftada en fazla iki gündür ve ekip liderinin onayını gerektirir.",
    "ekip#1": "Altyapı ekibinin yöneticisi Selin Aydın, veri ekibinin yöneticisi Murat Demir'dir.",
    "nobet#1": "Altyapı ekibi hafta sonu nöbetini cumartesi günleri tutar.",
    "egitim#1": "Eğitim bütçesi kişi başı yılda 10.000 TL'dir; konferans ücretleri bu bütçeden karşılanır.",
}


def tr_kucuk(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


def sozcukler(metin):
    return re.findall(r"\w+", tr_kucuk(metin))


# 1) SAHTE yoğun getirici (RAG'de yoğun getirme sayfasındakiyle aynı)
eksenler = ["izin", "para", "seyahat", "bt", "parola", "calisma", "egitim", "ekip"]
kavramlar = {
    "izin": "izin", "tatil": "izin", "kıdem": "izin",
    "harcırah": "para", "masraf": "para", "fatura": "para", "ücret": "para",
    "bütçe": "para", "avro": "para", "para": "para",
    "seyahat": "seyahat", "otel": "seyahat", "ulaşım": "seyahat", "yurt": "seyahat",
    "vpn": "bt", "bağlantı": "bt", "hata": "bt", "istemci": "bt",
    "parola": "parola", "şifre": "parola",
    "uzaktan": "calisma", "evden": "calisma", "çalış": "calisma",
    "eğitim": "egitim", "kurs": "egitim", "konferans": "egitim",
    "ekip": "ekip", "yönetici": "ekip", "nöbet": "ekip",
}


def sahte_gomme(metin):
    v = [0.0] * len(eksenler)
    for s in sozcukler(metin):
        for kok, eksen in kavramlar.items():
            if s.startswith(kok):
                v[eksenler.index(eksen)] += 1.0
    boy = math.sqrt(sum(x * x for x in v))
    return [x / boy for x in v] if boy else v


parca_vektorleri = {k: sahte_gomme(m) for k, m in parcalar.items()}


def yogun_getir(sorgu, k=5):
    q = sahte_gomme(sorgu)
    puanlar = [(sum(a * b for a, b in zip(q, v)), kimlik) for kimlik, v in parca_vektorleri.items()]
    puanlar.sort(key=lambda x: (-x[0], x[1]))
    return [(kimlik, round(p, 3)) for p, kimlik in puanlar[:k] if p > 0]


# 2) BM25 (RAG'de seyrek getirme sayfasındakiyle aynı)
terimler = {kimlik: sozcukler(metin) for kimlik, metin in parcalar.items()}
ort_uzunluk = sum(len(t) for t in terimler.values()) / len(terimler)
df = Counter()
for t in terimler.values():
    df.update(set(t))


def idf(terim):
    return math.log(1 + (len(terimler) - df[terim] + 0.5) / (df[terim] + 0.5))


def bm25_getir(sorgu, k=5, k1=1.2, b=0.75):
    puanlar = []
    for kimlik, t in terimler.items():
        sayac = Counter(t)
        carpan = 1 - b + b * len(t) / ort_uzunluk
        puan = sum(idf(q) * sayac[q] * (k1 + 1) / (sayac[q] + k1 * carpan)
                   for q in sozcukler(sorgu) if sayac[q])
        if puan > 0:
            puanlar.append((puan, kimlik))
    puanlar.sort(key=lambda x: (-x[0], x[1]))
    return [(kimlik, round(p, 2)) for p, kimlik in puanlar[:k]]


def sahte_llm(soru, baglam):
    # SAHTE: gerçek bir LLM değil (kurallar önceki iki sayfadakiyle aynı).
    if not baglam:
        return "YOK"
    soru_sozcukleri = set(sozcukler(soru))
    return max(baglam, key=lambda kimlik: len(soru_sozcukleri & set(sozcukler(parcalar[kimlik]))))


test_kumesi = [
    ("Üç yıllık çalışanım, tatil hakkım kaç gün?", "izin#1"),
    ("E-4021 hatası ne anlama geliyor?", "vpn#2"),
    ("Yurt dışında günlük harcırah ne kadar?", "seyahat#2"),
    ("Haftada kaç gün evden çalışabilirim?", "uzaktan#1"),
    ("Parolam en az kaç karakter olmalı?", "parola#1"),
    ("Faturalarımı nereye yüklemeliyim?", "seyahat#1"),
    ("Selin Aydın kimdir?", "ekip#1"),
    ("Otopark ücreti ne kadar?", None),
]

soru = "E-4021 hatası ne anlama geliyor?"
print("yoğun:", yogun_getir(soru))
print("bm25 :", bm25_getir(soru))
```

```text
yoğun: [('vpn#1', 1.0), ('vpn#2', 0.447)]
bm25 : [('vpn#2', 5.8), ('vpn#1', 3.5)]
```

İki liste aynı iki parçayı ters sırada içeriyor ve puanları tamamen farklı ölçeklerde: yoğun getiricinin puanı en fazla 1, BM25'inki ise sınırsız. Bu, birleştirmenin neden ayrı bir karar olduğunu gösteriyor.

## Puan birleştirme mi, sıra birleştirme mi?

Aşağıdaki kod, önceki kodun devamıdır. Üç birleştirme fonksiyonu tanımlıyor ve altı yöntemi aynı test kümesinde karşılaştırıyor: yalnız yoğun, yalnız BM25, RRF ve üç farklı alfa ile doğrusal puan birleştirme. Alfa, yoğun puanın ağırlığıdır; 0,2 BM25'e, 0,8 yoğun getirmeye ağırlık verir.

```python
def rrf(*listeler, k_sabiti=60):
    puan = {}
    for liste in listeler:
        for sira, (kimlik, _) in enumerate(liste, start=1):
            puan[kimlik] = puan.get(kimlik, 0) + 1 / (k_sabiti + sira)
    return sorted(puan.items(), key=lambda x: (-x[1], x[0]))


def min_maks(liste):
    if not liste:
        return {}
    degerler = [p for _, p in liste]
    en_kucuk, en_buyuk = min(degerler), max(degerler)
    if en_buyuk == en_kucuk:
        return {kimlik: 1.0 for kimlik, _ in liste}
    return {kimlik: (p - en_kucuk) / (en_buyuk - en_kucuk) for kimlik, p in liste}


def dogrusal(yogun, seyrek, alfa):
    y, s = min_maks(yogun), min_maks(seyrek)
    puan = {kimlik: alfa * y.get(kimlik, 0) + (1 - alfa) * s.get(kimlik, 0) for kimlik in set(y) | set(s)}
    return sorted(puan.items(), key=lambda x: (-x[1], x[0]))


def hibrit_getir(soru, yontem, aday=5, k=3):
    yogun, seyrek = yogun_getir(soru, aday), bm25_getir(soru, aday)
    if yontem == "yoğun":
        liste = yogun
    elif yontem == "bm25":
        liste = seyrek
    elif yontem == "rrf":
        liste = rrf(yogun, seyrek)
    else:
        liste = dogrusal(yogun, seyrek, alfa=yontem)
    return [kimlik for kimlik, _ in liste[:k]]


def puanla(getirici):
    isaretler = ""
    for soru, altin in test_kumesi:
        cevap = sahte_llm(soru, getirici(soru))
        isaretler += "✓" if cevap == (altin or "YOK") else "✗"
    return isaretler


basliklar = ["tatil", "E-4021", "harcırah", "evden", "parola", "fatura", "Selin", "otopark"]
print(f"{'yöntem':8}" + "".join(f"{b:^9}" for b in basliklar))
for yontem in ["yoğun", "bm25", "rrf", 0.2, 0.5, 0.8]:
    isaretler = puanla(lambda soru: hibrit_getir(soru, yontem))
    print(f"{str(yontem):8}" + "".join(f"{i:^9}" for i in isaretler) + f" {isaretler.count('✓')}/8")
```

```text
yöntem    tatil   E-4021  harcırah   evden   parola   fatura    Selin   otopark
yoğun       ✓        ✓        ✓        ✓        ✓        ✗        ✗        ✗     5/8
bm25        ✗        ✓        ✓        ✓        ✓        ✗        ✓        ✓     6/8
rrf         ✓        ✓        ✓        ✓        ✓        ✗        ✓        ✗     6/8
0.2         ✗        ✓        ✓        ✓        ✓        ✗        ✓        ✗     5/8
0.5         ✓        ✓        ✓        ✓        ✓        ✗        ✓        ✗     6/8
0.8         ✓        ✓        ✓        ✓        ✓        ✗        ✓        ✗     6/8
```

Kodun parçaları:

- `rrf` her listedeki sıraya `1 / (60 + sıra)` puanı verir ve toplar. Puanların ölçeğine hiç bakmaz.
- `min_maks` her listenin puanlarını 0 ile 1 arasına çeker: en yüksek 1, en düşük 0 olur. Listede tek eleman varsa ya da bütün puanlar eşitse herkese 1 verir.
- `dogrusal`, iki listenin normalleştirilmiş puanlarını alfa ile ağırlıklandırıp toplar. Bir listede olmayan parça o listeden 0 alır.
- `hibrit_getir` her getiriciden `aday` kadar sonuç alır, seçilen yöntemle birleştirir ve ilk `k` parçayı döndürür.

Tablo üç şey söylüyor. **Birincisi**, hibrit yöntemler iki getiricinin kazandığı soruları birleştirdi: tatil yoğun getirmeden, Selin Aydın BM25'ten geldi. **İkincisi**, hibrit getirme gürültüyü de birleştirdi: otopark sorusunda BM25 hiçbir şey bulmamıştı, ama yoğun getiricinin ilgisiz parçaları birleşik listeye girdi ve model yine yanlış cevap verdi. Bu yüzden toplam 6/8'de kaldı. **Üçüncüsü**, alfa = 0,2 tatil sorusunu kaybetti. Nedenini sayılarla görelim:

<RagHybridRetrievalFusionDiagram />

Tatil sorusunda BM25'in tek güçlü eşleşmesi yanlış parçaydı: `seyahat#1`, "gün" sözcüğü yüzünden. Min-maks bu parçaya 1,0 verdi ve doğru parça `izin#1`'e yalnızca 0,06 kaldı. Alfa = 0,2 ile `seyahat#1` 0,8 × 1,0 = 0,8 puanla birinci oldu; `izin#1` 0,2 × 1,0 + 0,8 × 0,06 ≈ 0,248'de kaldı. RRF ise yalnızca sıralara baktı: `izin#1` iki listede de var (yoğunda 1., BM25'te 2.) ve `1/61 + 1/62 ≈ 0,0325` aldı; `seyahat#1` yalnızca BM25 listesinde ve `1/61 ≈ 0,0164` aldı. İki listede birden bulunmak, RRF'de tek listede birinci olmaktan değerlidir.

Bu örnek RRF'nin her zaman üstün olduğunu göstermez. Bruch, Gai ve Ingber'in hibrit getirmede birleştirme fonksiyonlarını inceleyen çalışması ("An Analysis of Fusion Functions for Hybrid Retrieval", arXiv 2022, son sürüm 2023) tam tersini bildirdi: normalleştirilmiş puanların doğrusal birleşimi, denedikleri veri kümelerinde hem alan içinde hem alan dışında RRF'den iyi sonuç verdi. Yazarlara göre RRF kendi parametresine duyarlıydı; doğrusal birleşimin tek parametresi olan ağırlık ise hedef alandan az sayıda örnekle ayarlanabiliyordu ve normalleştirme yönteminin seçimi sonucu fazla değiştirmiyordu. Ders şudur: iki yöntem de makuldür; hangisinin sizin verinizde daha iyi olduğunu ancak ölçerek bilirsiniz. Etiketli verisi olmayan bir başlangıç için RRF, ayar gerektirmediği için güvenli bir varsayılandır; birkaç yüz etiketli soru topladığınızda doğrusal birleşimi ve ağırlığını deneyin.

::: tip Akılda tutun
Sıra birleştirme ayarsız ve ölçekten bağımsızdır; puan birleştirme ayarlanırsa daha iyi olabilir. Etiketli veriniz yoksa RRF ile başlayın, varsa ikisini aynı test kümesinde karşılaştırın.
:::

## Ağırlığı cevap düzeyinde seçmek

Tablodaki alfa taraması, ağırlığın nasıl seçileceğini de gösteriyor: aynı test kümesinde birkaç değeri deneyip **cevap** doğruluğuna bakmak. Bu adımda dikkat edilecek üç nokta vardır.

**Test kümesi soru türlerini yansıtmalı.** Kod soran kullanıcılar çoğunluktaysa düşük alfa (BM25 ağırlıklı), açıklama soranlar çoğunluktaysa yüksek alfa kazanır. Test kümesindeki dağılım gerçek kullanımdan farklıysa seçtiğiniz ağırlık da yanlış olur. Soruları gerçek kullanıcı kayıtlarından alın.

**Tek bir ağırlık her soruya uymayabilir.** Sorgunun biçimine göre ağırlığı değiştirmek yaygın bir çözümdür: soru `E-4021` gibi harf, tire ve rakamdan oluşan bir dizge ya da tırnak içinde bir ifade içeriyorsa BM25'e, uzun ve doğal dille yazılmış bir soruysa yoğun getirmeye daha çok ağırlık verilir. Bu karar basit bir düzenli ifadeyle ya da bir sınıflandırıcıyla verilebilir; sorgunun türüne göre farklı yollar seçmek [Sorgu yönlendirme](./query-routing) konusunda.

**Duyarlılık ve cevap birlikte izlenmeli.** Alfa değiştikçe bağlama giren parçalar değişir; bir değer duyarlılığı artırırken modelin yanlış parçaya dayanmasını da artırabilir. Önceki sayfalardaki gibi iki ölçüyü yan yana raporlayın ([Getirme değerlendirmesi](./retrieval-evaluation), [Üretim değerlendirmesi](./generation-evaluation)).

## Birleştirmeden sonra "iyi sonuç yok" kararı

Otopark sorusu hibrit getirmenin RAG'e özgü bir sorununu gösterdi: birleşik liste, iki getiricinin "bulamadım" sinyallerini siler. BM25 hiçbir şey bulamasa da yoğun getirici her zaman bir şey bulur, birleşik liste asla boş kalmaz. Birleştirilmiş puana eşik koymak da işe yaramaz: RRF puanı yalnızca sıraları, min-maks puanı yalnızca o sorgunun adayları arasındaki konumu yansıtır. Her sorguda birinci gelen parça, ilgisiz olsa bile en yüksek puanı alır.

Çözüm, "iyi sonuç var mı?" kararını birleştirmeden **önce**, her getiricinin ham sinyaline bakarak vermektir. Aşağıdaki kod önceki kodların devamıdır ve basit bir kapı (**gate**) kuruyor: yoğun getiricinin en iyi benzerliği 0,85'i geçiyorsa ya da BM25'in en iyi parçası sorunun önemli terimlerinin en az %30'unu kapsıyorsa birleşik liste bağlama girer. İkisi de değilse bağlam boş kalır ve model "YOK" der. Kapsama oranı [RAG'de seyrek getirme](./sparse-retrieval) sayfasındakiyle aynıdır: sorudaki boş sözcük dışı terimlerin IDF toplamının, parçada da geçen terimlere düşen payı.

```python
bos_sozcukler = {"ne", "kaç", "en", "az", "bir", "ve", "mi", "bu", "kadar", "nasıl", "nereye", "hangi"}


def kapsama(soru, kimlik):
    sorgu_terimleri = [t for t in set(sozcukler(soru)) if t not in bos_sozcukler]
    toplam = sum(idf(t) for t in sorgu_terimleri)
    eslesen = sum(idf(t) for t in sorgu_terimleri if t in set(terimler[kimlik]))
    return eslesen / toplam if toplam else 0.0


def kapi(soru, esik_yogun=0.85, esik_kapsama=0.3):
    yogun = yogun_getir(soru, k=1)
    if yogun and yogun[0][1] >= esik_yogun:
        return True
    seyrek = bm25_getir(soru, k=1)
    return bool(seyrek) and kapsama(soru, seyrek[0][0]) >= esik_kapsama


def kapili_getir(soru):
    return hibrit_getir(soru, "rrf") if kapi(soru) else []


isaretler = puanla(kapili_getir)
print(f"{'rrf+kapı':8}" + "".join(f"{i:^9}" for i in isaretler) + f" {isaretler.count('✓')}/8")
```

```text
rrf+kapı    ✓        ✓        ✓        ✓        ✓        ✗        ✓        ✓     7/8
```

Otopark sorusunda yoğun getiricinin en iyi puanı 0,832'de kaldı ve BM25 hiçbir şey bulmadı; kapı kapandı ve model doğru biçimde "YOK" dedi. Selin Aydın sorusunda yoğun getirici boş döndü, ama BM25'in kapsaması yeterliydi ve kapı açıldı. Toplam 7/8'e çıktı.

"Faturalarımı" sorusu hala yanlış. Bu kez model yanlış parçaya dayanmadı, "YOK" dedi; çünkü yoğun puan eşiğin altında kaldı ve BM25 ek yüzünden hiçbir şey bulamadı. Yanlış cevap yerine "bulamadım" demek RAG'de çoğu zaman daha iyi bir hatadır, ama yine de bir hatadır. Bu soruyu kurtarmak için getiricilerin kendisi iyileştirilmelidir: BM25 tarafında kök bulma ([Anahtar sözcükle getirme](./keyword-retrieval)), sorgu tarafında genişletme ([Sorgu genişletme](./query-expansion)).

::: tip Akılda tutun
Birleşik liste hiçbir zaman boş kalmaz ve birleştirilmiş puan bir güven ölçüsü değildir. "İyi sonuç yok" kararını her getiricinin ham sinyaline bakarak, birleştirmeden önce verin.
:::

## Ölçülmüş kazanç ve maliyet

Hibrit getirmenin gerçek bir RAG değerlendirmesindeki etkisine bir örnek, Anthropic'in "Introducing Contextual Retrieval" yazısıdır (Eylül 2024). Yazı, ölçü olarak "1 eksi recall@20" kullanır: ilgili parçaların ilk 20 parça içinde bulunamama oranı. Birkaç alandaki ortalamaya göre, yazarların bağlamsal gömme vektörleri (**contextual embeddings**) adını verdiği yöntem bu oranı %35 azalttı (%5,7'den %3,7'ye). Aynı parçalarla bir BM25 indeksi de eklenip iki sonuç birleştirildiğinde azalma %49'a çıktı (%2,9). Üstüne bir yeniden sıralama adımı eklendiğinde %67'ye ulaştı (%1,9). Bu sayılarda parçalara bağlam eklemenin etkisi de vardır ([Bağlamsal getirme](./contextual-retrieval)); ama BM25'i eklemek, aynı bağlamlı parçalar üzerinde başarısızlık oranını 3,7'den 2,9'a indirdi.

Maliyet tarafında hibrit getirme şunları ekler:

- **İkinci bir indeks:** BM25 için ters indeks. Ters indeks genellikle vektör indeksinden küçüktür, ama ayrıca güncellenmesi ve izlenmesi gerekir.
- **İkinci bir sorgu:** Paralel çalıştırıldığında gecikmeye yavaş olanın süresi kadar etki eder.
- **Senkronizasyon:** Her belge güncellemesi ve silinmesi iki indekse birlikte uygulanmalıdır.

Birçok arama motoru ve vektör veritabanı iki indeksi tek bir sistemde tuttuğu için bu maliyetin bir kısmı ortadan kalkar; araç örnekleri [Hibrit arama](../16-embeddings-and-vector-databases/hybrid-search) sayfasında.

## Tuzaklar ve güvenlik

::: warning İki indeksin parça kimlikleri aynı olmalı
Birleştirme, iki listedeki aynı parçayı kimliğinden tanır. Vektör indeksi ile BM25 indeksi farklı parçalama ayarlarıyla ya da farklı kimlik biçimleriyle kurulduysa, aynı metin iki ayrı aday sayılır. RRF bu metne iki listede birden bulunmanın ödülünü vermez ve bağlama aynı metin iki kez girebilir. İki indeksi aynı parçalama çıktısından, aynı kimliklerle besleyin.
:::

::: warning Tek elemanlı liste min-maks ile 1,0 alır
Örnekteki `min_maks`, tek elemanlı bir listede o elemana 1,0 veriyor. BM25 yalnızca zayıf bir eşleşme bulduğunda bile bu parça normalleştirilmiş puanda "mükemmel" görünür ve doğrusal birleşimde öne geçebilir. Doğrusal birleşim kullanıyorsanız ham puanı da saklayın ve zayıf eşleşmeleri birleştirmeden önce eleyin.
:::

::: warning RRF'nin k sabitini düşünmeden kopyalamak
RRF'deki 60 sabiti yaygın bir varsayılandır, ama Bruch ve arkadaşları (2023) RRF'nin bu parametreye duyarlı olduğunu bildirdi. Sabit küçüldükçe listelerin tepesindeki parçaların ağırlığı artar. Varsayılanı kullanabilirsiniz, ama test kümeniz varsa bir iki farklı değeri deneyin.
:::

::: danger Yetki filtresi iki getiriciye de uygulanmalı
Kiracı ya da yetki filtresini yalnızca vektör aramasına eklemek, BM25 tarafından başka bir kiracının ya da gizli bir belgenin parçasının birleşik listeye girmesine yol açar. RAG'de bu parça doğrudan prompt'a ve oradan cevaba gider; sızıntı arama sonuçlarında değil, modelin ağzından olur. Filtreyi tek bir yerde, kullanıcının kimliğinden üretin ve iki getiriciye aynı nesne olarak geçirin. Sonra iki farklı kiracının kullanıcısıyla, birbirinin belgesinde geçen nadir bir terimi sorgulayan bir test yazın; bu test filtrenin iki tarafta da çalıştığını doğrular ([RAG'de üst veri filtreleme](./metadata-filtering), [Çok kiracılı RAG](./multi-tenant-rag)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Hibrit getirme | hybrid retrieval | Yoğun ve seyrek getiricinin sonuçlarını birleştirip bağlama vermek. |
| Birleştirme | fusion | Birden çok sonuç listesini tek sıralamaya çevirmek. |
| Puan birleştirme | score fusion | Normalleştirilmiş puanları ağırlıklı toplamak. |
| Sıra birleştirme | rank fusion | Yalnızca sıraları kullanarak birleştirmek. |
| Karşılıklı sıra birleştirme | reciprocal rank fusion (RRF) | Her listedeki sıraya `1 / (k + sıra)` puan verip toplamak. |
| Doğrusal birleşim | convex combination | `alfa × yoğun + (1 − alfa) × seyrek` biçimindeki ağırlıklı toplam. |
| Aday derinliği | candidate depth | Birleştirmeden önce her getiriciden alınan sonuç sayısı. |
| Kapı | gate | Bağlamın kurulup kurulmayacağına ham sinyallere bakarak karar veren adım. |

## Özet

::: tip Özet
- Hibrit getirme, yoğun ve seyrek getiricinin farklı sorularda kazandığını birleştirir; ama yoğun getiricinin kapsam dışı sorulardaki gürültüsünü de birleşik listeye taşır.
- Her getiriciden bağlama girecek sayıdan fazla aday alın; iki getiriciyi paralel çalıştırın.
- Örnekte RRF ve alfa 0,5 ile 0,8 aynı sonucu (6/8) verdi; alfa 0,2, BM25'in yanlış ama tek güçlü eşleşmesine fazla ağırlık verdiği için bir soruyu kaybetti.
- Bruch ve arkadaşları (2023) doğrusal birleşimin RRF'den iyi olduğunu ve az örnekle ayarlanabildiğini bildirdi; etiketli veri yoksa RRF güvenli bir başlangıçtır.
- "İyi sonuç yok" kararını birleştirilmiş puanla değil, her getiricinin ham sinyaliyle verin; örnekteki kapı sonucu 7/8'e çıkardı.
- Anthropic'in ölçümünde (2024) bağlamlı parçalara BM25 eklemek, ilk 20'de bulunamama oranını %3,7'den %2,9'a indirdi.
- Yetki filtresini iki getiriciye de aynı nesne olarak geçirin ve bunu bir testle doğrulayın.
:::

## Kaynaklar

- [Bruch, Gai ve Ingber (2022): An Analysis of Fusion Functions for Hybrid Retrieval (arXiv)](https://arxiv.org/abs/2210.11934)
- [Anthropic (2024): Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
