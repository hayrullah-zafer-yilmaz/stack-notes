---
title: Sorgu genişletme (Query Expansion)
description: Sorguya belgelerde geçen terimleri eklemek, eş anlamlılar sözlüğüyle, ilk aramanın sonuçlarından terim seçerek (PRF ve RM3) ve bir LLM'e sözde belge yazdırarak (query2doc), aynı test kümesinde her yöntemin kurtardığı ve bozduğu sorular, eklenen terimlerin ağırlığı, maliyet ve gecikme, uydurma ayrıntıların bağlama girmemesi, ölçmek, tuzaklar ve yetki sınırı.
---

# Sorgu genişletme (Query Expansion)

Kullanıcı "Tatilimi ne zaman bildirmeliyim?" diye soruyor; şirket belgelerinde ise "tatil" sözcüğü hiç geçmiyor, her yerde "izin" yazıyor. Seyrek getirici, sorudaki terimleri arar ve hiçbir şey bulamaz. Sorgu genişletme (**query expansion**), sorguya belgelerde geçmesi muhtemel terimleri **ekler**: "tatil" sorusuna "izin" terimini katar ve arama doğru parçaya ulaşır. Bu sayfa ekleme terimlerinin üç kaynağını (bir sözlük, ilk aramanın sonuçları ve bir LLM) aynı bilgi tabanında deniyor ve her birinin hangi soruyu kurtardığını, hangisini bozduğunu gösteriyor.

::: info Bu konuda
- Sözcük uyuşmazlığı ve genişletmenin yeri
- Eklenen terimlerin üç kaynağı
- Eş anlamlılar sözlüğü
- İlk aramanın sonuçlarından terim seçmek (PRF ve RM3)
- LLM'e sözde belge yazdırmak (query2doc)
- Maliyet ve hangisini ne zaman seçmeli
- Ölçmek, tuzaklar ve güvenlik
:::

## Sözcük uyuşmazlığı ve genişletmenin yeri

Soruyu yazan kişi ile belgeyi yazan kişi aynı şeye farklı sözcükler kullanabilir: "şifre" ile "parola", "tatil" ile "izin", "evden çalışmak" ile "uzaktan çalışma". Bu sözcük uyuşmazlığı (**vocabulary mismatch**), terim eşleştirmeye dayanan getiricinin en bilinen zayıflığıdır. [RAG'de seyrek getirme](./sparse-retrieval) sayfası bunu ölçtü; Türkçe eklerin yarattığı ikinci sorunu ise [Anahtar sözcükle getirme](./keyword-retrieval) sayfası, sözcüklerin ilk 5 karakterini tutan **önek-5** çözümleyicisiyle büyük ölçüde çözdü. Ekler çözümleyicinin işidir; genişletme, ek çözüldükten sonra da kalan **farklı sözcük** sorununu hedefler.

RAG'de sorguya dokunan birkaç yöntem vardır ve sınırları birbirine yakındır:

- **Sorgu genişletme** (bu sayfa): Tek bir sorgu kalır, ama içine yeni terimler eklenir.
- **Çoklu sorguyla getirme:** Birkaç ayrı sorgu yazılır, her biriyle ayrı arama yapılır ([Çoklu sorguyla getirme](./multi-query-retrieval)).
- **Sorguyu yeniden yazma:** Sorgu, daha iyi aranabilen bir sorguyla **değiştirilir** ([Sorguyu yeniden yazma](./query-rewriting)).
- **HyDE:** Bir LLM'in yazdığı varsayımsal cevabın gömme vektörüyle yoğun arama yapılır ([Varsayımsal belge gömme vektörleri](./hyde)).

## Eklenen terimlerin üç kaynağı

Eklenecek terimler üç yerden gelebilir:

1. **Bir sözlük:** Kurumun elle tuttuğu eş anlamlılar ve ilgili terimler listesi. Ucuzdur ve öngörülebilirdir, ama yalnızca listede olanı bilir.
2. **İlk aramanın sonuçları:** Sözde ilgililik geri bildirimi (**pseudo-relevance feedback**, PRF), ilk aramada en üstte çıkan parçaların ilgili olduğunu **varsayar** ve onlarda sık geçen terimleri sorguya ekler. Kullanıcıdan bir şey istemez, ama ilk arama yanlışsa yanlışı büyütür.
3. **Bir LLM:** Model, soruyla ilgili terimler ya da soruyu cevaplıyormuş gibi kısa bir metin yazar; bu metin sorguya eklenir. Geniş bir dil bilgisi getirir, ama bir LLM çağrısına mal olur ve yazdığı metin uydurma ayrıntılar içerebilir.

<RagQueryExpansionSourcesDiagram />

Üç yöntemde de ortak bir karar vardır: eklenen terimler özgün terimlerle **aynı ağırlıkta** mı sayılacak? Eşit ağırlık, eklenen terimlerin sorunun anlamını ezmesine yol açabilir. Aşağıdaki örneklerin hepsi özgün terimlere eklenen terimlerden daha yüksek ağırlık veriyor.

## Eş anlamlılar sözlüğü

Aşağıdaki kod, önceki sayfalardaki on iki parçalık şirket içi bilgi tabanını kullanıyor. BM25 getiricisi bu kez önek-5 çözümleyicisiyle çalışıyor ve sorguyu bir `{terim: ağırlık}` sözlüğü olarak alıyor; böylece eklenen terimlere daha düşük ağırlık verilebiliyor. Eş anlamlılar sözlüğünde üç kayıt var; bir soru sözcüğü sözlükteki bir anahtarla başlıyorsa, karşılığındaki sözcükler sorguya 0,5 ağırlıkla ekleniyor. Test kümesindeki son soru bilgi tabanında cevabı olmayan bir soru; doğru davranış boş dönmektir.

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


def cozumle(metin):
    # Önek-5 çözümleyicisi: her sözcüğün ilk 5 karakteri.
    return [s[:5] for s in sozcukler(metin)]


def bm25_indeksi(parcalar, k1=1.2, b=0.75):
    terimler = {kimlik: cozumle(metin) for kimlik, metin in parcalar.items()}
    N = len(terimler)
    ort = sum(len(t) for t in terimler.values()) / N
    df = Counter()
    for t in terimler.values():
        df.update(set(t))

    def idf(terim):
        return math.log(1 + (N - df[terim] + 0.5) / (df[terim] + 0.5))

    def ara(agirliklar, k=3):
        puanlar = []
        for kimlik, t in terimler.items():
            sayac = Counter(t)
            carpan = 1 - b + b * len(t) / ort
            puan = sum(w * idf(q) * sayac[q] * (k1 + 1) / (sayac[q] + k1 * carpan)
                       for q, w in agirliklar.items() if sayac[q])
            if puan > 0:
                puanlar.append((puan, kimlik))
        puanlar.sort(key=lambda x: (-x[0], x[1]))
        return [(kimlik, round(p, 2)) for p, kimlik in puanlar[:k]]

    return ara, idf, terimler


bm25_ara, idf, terimler = bm25_indeksi(parcalar)


def agirlikli(metin, agirlik=1.0):
    agirliklar = Counter()
    for terim in cozumle(metin):
        agirliklar[terim] += agirlik
    return agirliklar


# Kurumun elle tuttuğu eş anlamlılar sözlüğü: soru sözcüğünün başı -> belgelerde geçen sözcükler.
ES_ANLAMLILAR = {
    "şifre": ["parola"],
    "tatil": ["izin"],
    "evden": ["uzaktan"],
}


def sozlukle_genislet(soru, ek_agirlik=0.5):
    agirliklar = agirlikli(soru)
    for sozcuk in sozcukler(soru):
        for anahtar, esler in ES_ANLAMLILAR.items():
            if sozcuk.startswith(anahtar):
                for es in esler:
                    for terim, agirlik in agirlikli(es, ek_agirlik).items():
                        agirliklar[terim] += agirlik
    return agirliklar


def birinci(agirliklar):
    sonuc = bm25_ara(agirliklar)
    return sonuc[0][0] if sonuc else None


def isaret(bulunan, beklenen):
    return ("✓ " if bulunan == beklenen else "✗ ") + (bulunan or "boş")


test_kumesi = [
    ("Tatilimi ne zaman bildirmeliyim?", "izin#3"),
    ("Evden kaç gün çalışabilirim?", "uzaktan#1"),
    ("Şifre kuralları neler?", "parola#1"),
    ("Faturalarımı nereye yüklemeliyim?", "seyahat#1"),
    ("Tatil köyü indirimi var mı?", None),
]

print(f"{'soru':35} {'beklenen':10} {'önek-5':13} + sözlük")
for soru, beklenen in test_kumesi:
    once = isaret(birinci(agirlikli(soru)), beklenen)
    sonra = isaret(birinci(sozlukle_genislet(soru)), beklenen)
    print(f"{soru:35} {beklenen or 'yok':10} {once:13} {sonra}")
print("\nŞifre kuralları, genişletilmiş:", bm25_ara(sozlukle_genislet("Şifre kuralları neler?")))
```

```text
soru                                beklenen   önek-5        + sözlük
Tatilimi ne zaman bildirmeliyim?    izin#3     ✗ boş         ✓ izin#3
Evden kaç gün çalışabilirim?        uzaktan#1  ✗ seyahat#1   ✓ uzaktan#1
Şifre kuralları neler?              parola#1   ✗ boş         ✗ vpn#2
Faturalarımı nereye yüklemeliyim?   seyahat#1  ✓ seyahat#1   ✓ seyahat#1
Tatil köyü indirimi var mı?         yok        ✓ boş         ✗ izin#3

Şifre kuralları, genişletilmiş: [('vpn#2', 1.18), ('parola#1', 0.84)]
```

Sözlük doğru cevap sayısını 2'den 3'e çıkardı, ama tablonun asıl dersi bozulan ve kurtarılamayan satırlarda:

- **Kurtarılanlar.** "Tatil" ve "evden" soruları, sözlükteki tek bir kayıtla doğru parçaya ulaştı. "Evden" sorusunda önek-5 tek başına yanlış parçayı getiriyordu: "gün" sözcüğü seyahat parçasıyla eşleşiyordu.
- **Doğru komşuluk, yanlış sıra.** "Şifre kuralları" sorusu "parola" terimini aldı, ama birinci sırada `vpn#2` çıktı. O parçada "parolanızın" ve "parolanızı" diye iki kez geçen "parol" terimi, `parola#1`'deki tek geçişten daha yüksek puan aldı. Genişletme doğru parçayı listeye soktu, ama sıralamayı yine BM25 yaptı. Doğru parçayı birinci yapmak bir yeniden sıralayıcının işidir ([RAG'de yeniden sıralama](./reranking)).
- **Bozulan.** "Tatil köyü indirimi" bilgi tabanında yok ve önek-5 doğru biçimde boş dönüyordu. Sözlük, bağlama bakmadan "tatil"i "izin"e genişletti ve izin parçasını getirdi. Sözlükteki eşlemeler bağlamdan habersizdir: "tatil" çoğu soruda "izin" demektir, ama her soruda değil.

Sözlüğü kendi verinizden kurun: kullanıcıların sorularında geçen ama belgelerde hiç geçmeyen sözcükleri arama kayıtlarından çıkarın, karşılıklarını belgelerdeki sözcüklerle eşleyin. Her yeni kaydı, cevabı olmayan sorular da içeren test kümenizde deneyin.

## İlk aramanın sonuçlarından terim seçmek (PRF ve RM3)

PRF'nin fikri şudur: ilk arama doğru yöne gittiyse, en üstteki parçalar soruda geçmeyen ama konuyla ilgili terimler içerir. Bu terimleri sorguya ekleyip ikinci kez ararsanız, aynı konudaki başka parçalar da gelir. RM3, bu fikrin en yaygın biçimlerinden biridir: ilk aramadan belirli sayıda parça alır, bu parçalardan belirli sayıda terim seçer ve bu terimleri özgün sorguyla bir ağırlıkla karıştırır. Üç ayarı vardır: kaç parçaya bakılacağı, kaç terim ekleneceği ve özgün sorgunun ağırlığı.

Aşağıdaki kod öncekinin devamıdır ve RM3'e benzeyen, sadeleştirilmiş bir PRF uyguluyor: ilk aramanın en iyi parçalarındaki terimleri parça içi sıklık ve IDF ile puanlıyor, sorguda olmayan en iyi 3 terimi seçiyor ve özgün sorguya 0,5 ağırlıkla karıştırıyor. Aynı soruları geri bildirim için 1 ve 2 parçayla deniyor.

```python
def prf_genislet(soru, geri_bildirim_parca=2, ek_terim=3, ozgun_agirlik=0.5):
    # RM3'e benzer: ilk aramanın en iyi parçalarından terim seç, özgün sorguyla karıştır.
    ilk = bm25_ara(agirlikli(soru), k=geri_bildirim_parca)
    terim_puani = Counter()
    for kimlik, _ in ilk:
        t = terimler[kimlik]
        for terim, adet in Counter(t).items():
            terim_puani[terim] += adet / len(t) * idf(terim)
    sorgu_terimleri = cozumle(soru)
    eklenecek = [t for t, _ in terim_puani.most_common() if t not in sorgu_terimleri][:ek_terim]
    agirliklar = Counter()
    for terim in sorgu_terimleri:
        agirliklar[terim] += ozgun_agirlik / len(sorgu_terimleri)
    toplam = sum(terim_puani[t] for t in eklenecek)
    for terim in eklenecek:
        agirliklar[terim] += (1 - ozgun_agirlik) * terim_puani[terim] / toplam
    return agirliklar, eklenecek


prf_kumesi = [
    ("Evden kaç gün çalışabilirim?", "uzaktan#1"),
    ("Altyapı ekibinin yöneticisi kim?", "ekip#1"),
    ("Parolam kaç karakter olmalı?", "parola#1"),
    ("Tatilimi ne zaman bildirmeliyim?", "izin#3"),
    ("Konferans ücretini kim öder?", "egitim#1"),
]

for parca_sayisi in (1, 2):
    print(f"geri bildirim parçası = {parca_sayisi}")
    for soru, beklenen in prf_kumesi:
        agirliklar, eklenecek = prf_genislet(soru, geri_bildirim_parca=parca_sayisi)
        once = isaret(birinci(agirlikli(soru)), beklenen)
        sonra = isaret(birinci(agirliklar), beklenen)
        print(f"  {soru:34} {once:13} -> {sonra:13} eklenen: {eklenecek}")
```

```text
geri bildirim parçası = 1
  Evden kaç gün çalışabilirim?       ✗ seyahat#1   -> ✗ seyahat#1   eklenen: ['içi', 'otel', 'ulaşı']
  Altyapı ekibinin yöneticisi kim?   ✓ ekip#1      -> ✓ ekip#1      eklenen: ['selin', 'aydın', 'veri']
  Parolam kaç karakter olmalı?       ✓ parola#1    -> ✓ parola#1    eklenen: ['90', 'günde', 'değiş']
  Tatilimi ne zaman bildirmeliyim?   ✗ boş         -> ✗ boş         eklenen: []
  Konferans ücretini kim öder?       ✓ egitim#1    -> ✓ egitim#1    eklenen: ['bütçe', 'eğiti', 'kişi']
geri bildirim parçası = 2
  Evden kaç gün çalışabilirim?       ✗ seyahat#1   -> ✓ uzaktan#1   eklenen: ['ve', 'uzakt', 'gündü']
  Altyapı ekibinin yöneticisi kim?   ✓ ekip#1      -> ✗ nobet#1     eklenen: ['sonu', 'nöbet', 'cumar']
  Parolam kaç karakter olmalı?       ✓ parola#1    -> ✗ vpn#2       eklenen: ['4021', 'süres', 'doldu']
  Tatilimi ne zaman bildirmeliyim?   ✗ boş         -> ✗ boş         eklenen: []
  Konferans ücretini kim öder?       ✓ egitim#1    -> ✓ egitim#1    eklenen: ['bütçe', 'eğiti', 'kişi']
```

Bu küçük bilgi tabanında PRF hiçbir ayarda kazandırmadı:

- **Tek parçayla** PRF, ilk aramanın birincisini güçlendirdi. Birinci doğruysa doğru kaldı, yanlışsa ("evden" sorusunda seyahat parçası) yanlışı "otel" ve "ulaşım" terimleriyle daha da sağlamlaştırdı. Doğru sayısı değişmedi: 3/5.
- **İki parçayla** PRF, ikinci sıradaki parçanın terimlerini de aldı. "Evden" sorusunda ikinci parça doğru olduğu için kurtardı; "Altyapı" ve "Parolam" sorularında ikinci parça başka bir konudaydı ve sorgu o konuya kaydı. Sonuç 3/5'ten 2/5'e indi.
- **İlk arama boşsa** PRF'nin geri bildirim alacağı hiçbir şey yoktur. "Tatil" sorusu sözlükle kurtulmuştu; PRF onu kurtaramaz.

<RagQueryExpansionPrfDriftDiagram />

Sorgunun ilk aramanın yanlış sonuçlarına doğru kayması, sorgu kayması (**query drift**), PRF'nin bilinen riskidir. RAG'de bu risk daha belirgin olabilir: bilgi tabanı farklı konulardaki kısa parçalardan oluşur, bir soruyla ilgili parça sayısı çoğu zaman bir ya da ikidir ve ikinci sıradaki parça sıklıkla başka bir konudandır. Bir konuda onlarca ilgili belgenin bulunduğu klasik belge aramasında PRF'nin dayanağı daha sağlam olabilir. Dikkat edilecek bir ayrıntı daha: "evden" sorusunda eklenen ilk terim "ve" oldu. Eklenen terimlerden boş sözcükleri (**stop words**) kodla çıkarın.

Araçlarda RM3 hazır gelir. Aralık 2026 itibarıyla:

- **Pyserini** kaynak kodunda Lucene arayıcısının `set_rm3` metodunun varsayılanları `fb_terms=10`, `fb_docs=10` ve `original_query_weight=0.5`'tir. Aynı metodun `filter_terms` parametresinin varsayılanı `True`'dur ve belgelendirmesine göre İngilizce olmayan terimleri çıkarır. Türkçe bir indekste RM3 kullanacaksanız bu parametreyi denetleyin; aksi halde eklenecek terimlerin bir kısmı sessizce düşebilir.
- **PyTerrier** belgelerinde RM3, ilk getiriciyle ikinci getirici arasına konan bir sorgu dönüştürücüsüdür (`bm25 >> pt.rewrite.RM3(index) >> bm25`); `fb_terms` varsayılanı 10, `fb_docs` varsayılanı 3'tür.

## LLM'e sözde belge yazdırmak (query2doc)

Bir LLM, şirketinizin belgelerini görmeden de "tatil" sorusunun "izin talebi" ve "yönetici" sözcükleriyle cevaplanacağını tahmin edebilir. query2doc (Wang, Yang ve Wei, EMNLP 2023) bu tahmini kullanır: modele birkaç örnekle soruyu cevaplıyormuş gibi kısa bir sözde belge (**pseudo-document**) yazdırır ve bu belgeyi sorguya ekler. Makaleye göre sözde belgeler OpenAI'nin text-davinci-003 modelinin geliştirilmiş bir sürümüyle, 4 örnekli prompt'larla üretildi. BM25 için genişletilmiş sorgu, özgün sorunun **5 kez** tekrarlanıp sözde belgeyle birleştirilmesiyle kuruldu; tekrar, uzun sözde belgenin kısa soruyu ezmesini önler. Yazarlar bu yöntemin BM25'i MS-MARCO ve TREC DL gibi veri kümelerinde %3 ile %15 arasında iyileştirdiğini bildirdi. Yoğun getirici için ise soru ile sözde belge bir ayırıcıyla birleştirilip tek metin olarak gömülür. Sözde belgenin gömme vektörüyle doğrudan aramak, HyDE'nin konusudur ([Varsayımsal belge gömme vektörleri](./hyde)).

Jagerman ve arkadaşları (arXiv 2023), LLM'le sorgu genişletmede örneksiz (**zero-shot**), örnekli (**few-shot**) ve düşünce zinciri (**chain-of-thought**) prompt'larını karşılaştırdı ve düşünce zinciri prompt'larının özellikle yararlı olduğunu bildirdi: model sorguyu adım adım çözümlerken birçok ilgili terim üretiyordu. Karşılaştırmada temel yöntem PRF'ydi.

Aşağıdaki kod öncekinin devamıdır. Sözde belgeleri yazan LLM **sahtedir**: dört soru için bir LLM'in yazabileceği metinler elle yazıldı. Gerçek bir LLM gibi, bu metinler de bilgi tabanını görmeden yazıldı ve bazı ayrıntıları uydurma. Kod, soruyu 1 ve 5 kez tekrarlayarak arıyor ve sözde belgedeki sayılardan hangilerinin getirilen parçaların hiçbirinde geçmediğini yazdırıyor.

```python
# SAHTE: bir LLM'in soruyu cevaplıyormuş gibi yazacağı kısa sözde belgeler, elle yazıldı.
# Gerçek bir LLM de bilgi tabanını görmeden yazar; içindeki ayrıntılar uydurma olabilir.
SAHTE_SOZDE_BELGELER = {
    "Tatilimi ne zaman bildirmeliyim?":
        "Yıllık izin talebinizi izin başlangıcından önce yöneticinize iletmeniz gerekir. "
        "Talepler genellikle birkaç hafta önceden yapılır.",
    "Şifre kuralları neler?":
        "Şifreniz en az 12 karakter olmalı, büyük ve küçük harf içermeli "
        "ve düzenli aralıklarla değiştirilmelidir.",
    "Konferans ücretini kim öder?":
        "Konferans katılım ücreti seyahat masrafı sayılır; faturayı masraf sistemine "
        "yükleyerek geri ödeme alırsınız.",
    "Nöbet ücreti ne kadar?":
        "Hafta sonu nöbeti tutan çalışanlara nöbet başına 1.500 TL ek ücret ödenir.",
}


def sahte_sozde_belge(soru):
    return SAHTE_SOZDE_BELGELER[soru]


def query2doc(soru, tekrar=5):
    # query2doc'un seyrek getirme biçimi: soruyu n kez yaz, sözde belgeyi arkasına ekle.
    return agirlikli(" ".join([soru] * tekrar + [sahte_sozde_belge(soru)]))


def kanitsiz_sayilar(metin, baglam):
    sayilar = re.findall(r"\d+(?:[.,]\d+)*", metin)
    return [s for s in sayilar if not any(s in parcalar[kimlik] for kimlik in baglam)]


for soru in SAHTE_SOZDE_BELGELER:
    tek = [kimlik for kimlik, _ in bm25_ara(query2doc(soru, tekrar=1))]
    bes = [kimlik for kimlik, _ in bm25_ara(query2doc(soru, tekrar=5))]
    print(f"{soru:34} n=1: {tek[0]:10} n=5: {bes[0]:10} "
          f"kanıtsız sayılar: {kanitsiz_sayilar(sahte_sozde_belge(soru), bes)}")
```

```text
Tatilimi ne zaman bildirmeliyim?   n=1: izin#3     n=5: izin#3     kanıtsız sayılar: []
Şifre kuralları neler?             n=1: parola#1   n=5: parola#1   kanıtsız sayılar: []
Konferans ücretini kim öder?       n=1: seyahat#1  n=5: egitim#1   kanıtsız sayılar: []
Nöbet ücreti ne kadar?             n=1: nobet#1    n=5: nobet#1    kanıtsız sayılar: ['1.500']
```

Dört satırın her biri ayrı bir ders veriyor:

- **"Tatil" ve "Şifre kuralları"** sorularında sözde belge, belgelerdeki sözcükleri ("izin talebi", "karakter", "değiştirilmeli") getirdi ve doğru parça birinci oldu. "Şifre kuralları", sözlüğün sıralamada kaybettiği sorudur; sözde belge, doğru parçadaki birden çok terimi aynı anda eklediği için onu öne aldı.
- **"Konferans"** sorusunda sahte LLM, konferans ücretini yanlışlıkla seyahat masrafı saydı. Soru tek kez yazıldığında sözde belgenin "masraf", "fatura" ve "sistem" terimleri soruyu ezdi ve seyahat parçası birinci oldu. Soru 5 kez yazıldığında "konferans" terimi yeterince ağırlık kazandı ve doğru parça geri geldi. query2doc'taki tekrarın nedeni budur.
- **"Nöbet ücreti"** bilgi tabanında yok. Sözde belge yine de nöbet parçasını getirdi ve daha kötüsü, "1.500 TL" diye bir rakam uydurdu. Bu rakam getirilen parçaların hiçbirinde geçmiyor. Sözde belge **yalnızca aramada** kullanılmalıdır; prompt'a bağlam olarak girerse model bu rakamı bilgi tabanından gelmiş gibi cevaba koyabilir.

::: warning Sözde belge kanıt değildir
Sözde belgeyi aramadan sonra atın; bağlama, önbelleğe ya da kaynak listesine koymayın. Kullanıcıya "şunu mu demek istediniz" gibi bir öneri olarak da göstermeyin; içindeki uydurma ayrıntılar şirketin resmi bilgisi gibi görünür. Cevabın her iddiasının getirilen parçalardan birine dayandığını denetlemek [Bilgiye dayandırma](./knowledge-grounding) sayfasının konusu.
:::

## Maliyet ve hangisini ne zaman seçmeli

Üç yöntemin maliyeti çok farklıdır:

- **Sözlük:** Ek arama yok, LLM çağrısı yok. Maliyeti, sözlüğü kurmak ve güncel tutmak için harcanan insan emeğidir.
- **PRF:** İki arama gerekir ve ikincisi daha uzun bir sorguyla yapılır. LLM çağrısı yoktur.
- **LLM ile genişletme:** Bir LLM çağrısı ve daha uzun bir sorgu. query2doc makalesindeki ölçümlerde BM25 indeks araması 16 ms'den 177 ms'ye çıktı, LLM çağrısı ise 2000 ms'nin üzerindeydi. Yazarlar sınırlılıklar bölümünde, token token üretim yüzünden LLM çıkarımının belirgin biçimde yavaş olabileceğini ve genişletmeden sonra terim sayısı arttıkça ters indeks aramasının da yavaşladığını yazdı. Bu rakamlar makalenin donanımına ve 2023'teki modele aittir; kendi hattınızda ölçün.

Pratik bir sıra şöyle olabilir: önce çözümleyiciyi doğru kurun (önek-5 ya da gerçek bir Türkçe çözümleyici), sonra arama kayıtlarından çıkan sık uyuşmazlıklar için küçük bir sözlük ekleyin. LLM ile genişletmeyi, ilk arama zayıf kaldığında devreye giren bir yedek olarak düşünün ([Uyarlanabilir RAG](./adaptive-rag)). PRF'yi ise bir soruyla ilgili çok sayıda parçanın bulunduğu bilgi tabanlarında deneyin ve ölçmeden açmayın.

Genişletme yoğun getiricide de denenebilir, ama etkisi farklıdır: yoğun getirici eş anlamlıları zaten bir ölçüde yakalar ([RAG'de yoğun getirme](./dense-retrieval)) ve eklenen terimler vektörü yeni bir yöne çeker. Hangi getiriciye genişletme uygulayacağınızı karma bir hatta ayrı ayrı ölçün ([Hibrit getirme](./hybrid-retrieval)).

## Ölçmek

Genişletmenin her biçimi iki yönde ölçülmelidir. **Duyarlılık:** sözcükleri belgelerden farklı olan sorularda doğru parça geliyor mu? **Yanlış eşleşme:** cevabı bilgi tabanında olmayan sorularda liste boş kalıyor ya da cevap "bulamadım" oluyor mu? Bu sayfadaki üç örneğin üçünde de bozulan satır, cevabı olmayan sorulardı ("Tatil köyü", "Nöbet ücreti") ya da ilk aramanın yanlış parçası büyütüldü. Test kümenize iki türden de soru koyun, sonuçları soru türüne göre ayrı raporlayın ve genişletmeyi açmadan önce ve sonra aynı kümeyi çalıştırın ([Getirme değerlendirmesi](./retrieval-evaluation), [RAG değerlendirmesi](./rag-evaluation)).

::: warning Kodları ve adları genişletmeyin
"E-4021" ya da "Selin Aydın" gibi terimler zaten tam eşleşir. Bunları eş anlamlılarla ya da LLM terimleriyle genişletmek, yalnızca başka kodlara ve başka kişilere ait parçaları listeye sokar. Sorudaki kodları ve özel adları ayırıp genişletmeyi yalnızca geri kalan sözcüklere uygulayın; kod tanıma [Anahtar sözcükle getirme](./keyword-retrieval) sayfasında.
:::

::: danger Geri bildirim terimleri yalnızca kullanıcının görebildiği parçalardan gelmeli
PRF, ilk aramanın sonuçlarından terim toplar. İlk arama yetki filtresi olmadan yapılırsa, eklenen terimler kullanıcının göremediği parçalardan gelebilir: örneğin yalnızca İK'nın görebildiği bir parçadan "işten çıkarma" ya da bir proje kod adı. Bu terimler kullanıcıya hiç gösterilmese bile ikinci aramanın sıralamasını değiştirir; hata ayıklama çıktısına, arama kayıtlarına ya da "ilgili aramalar" önerisine düşerse doğrudan sızar. Çözüm, PRF'nin ilk aramasını ikinci aramayla aynı, kullanıcının kimliğinden türetilen yetki filtresiyle yapmaktır ([RAG'de üst veri filtreleme](./metadata-filtering)). Böylece eklenen her terim, kullanıcının zaten okuyabildiği bir parçadan gelir ve yeni bir bilgi taşımaz. Genişletilmiş sorguları önbelleğe alıyorsanız önbellek anahtarına kullanıcının yetki kapsamını da koyun; aksi halde bir kullanıcının genişletmesi başka bir kullanıcıya servis edilir ([RAG'de önbellekleme](./rag-caching), [Çok kiracılı RAG](./multi-tenant-rag)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Sorgu genişletme | query expansion | Sorguya, belgelerde geçmesi muhtemel yeni terimler eklemek. |
| Sözcük uyuşmazlığı | vocabulary mismatch | Soru ile belgenin aynı şey için farklı sözcükler kullanması. |
| Eş anlamlılar sözlüğü | synonym dictionary, thesaurus | Soru sözcüklerini belgelerdeki karşılıklarına eşleyen liste. |
| Sözde ilgililik geri bildirimi | pseudo-relevance feedback (PRF) | İlk aramanın üst sonuçlarını ilgili sayıp onlardan terim eklemek. |
| RM3 | RM3 | Geri bildirim terimlerini özgün sorguyla ağırlıklı karıştıran PRF yöntemi. |
| Sorgu kayması | query drift | Genişletilmiş sorgunun özgün sorudan başka bir konuya kayması. |
| Sözde belge | pseudo-document | Bir LLM'in soruyu cevaplıyormuş gibi yazdığı, aramada kullanılan metin. |
| Boş sözcük | stop word | "ve", "bir" gibi, aramada ayırt edici olmayan sözcük. |

## Özet

::: tip Özet
- Sorgu genişletme tek bir sorguya yeni terimler ekler; çoklu sorgu ayrı sorgular yazar, yeniden yazma sorguyu değiştirir.
- Ekler çözümleyicinin işidir; genişletme, farklı sözcük sorununu (şifre ile parola, tatil ile izin) hedefler.
- Eş anlamlılar sözlüğü örnekte iki soruyu kurtardı, ama bağlamdan habersiz olduğu için cevabı olmayan bir soruda yanlış parça getirdi.
- PRF ilk aramanın sonucunu büyütür: ilk sonuç doğruysa yardım eder, yanlışsa sorguyu kaydırır, boşsa hiçbir şey yapamaz. Küçük ve çok konulu RAG bilgi tabanlarında dikkatle ölçün.
- Pyserini'de RM3'ün `filter_terms` parametresi varsayılan olarak İngilizce olmayan terimleri çıkarır (Aralık 2026); Türkçe indekste denetleyin.
- query2doc, LLM'e sözde belge yazdırıp soruyu 5 kez tekrarlayarak sorguya ekler; tekrar, sözde belgenin soruyu ezmesini önler.
- Sözde belge uydurma ayrıntılar içerebilir; yalnızca aramada kullanın, bağlama koymayın.
- Her genişletmeyi hem duyarlılık hem yanlış eşleşme açısından ölçün ve PRF'nin ilk aramasını kullanıcının yetki filtresiyle yapın.
:::

## Kaynaklar

- [Wang, Yang ve Wei (2023): Query2doc: Query Expansion with Large Language Models, EMNLP 2023 (arXiv)](https://arxiv.org/abs/2303.07678)
- [Query2doc makalesinin HTML sürümü (arXiv)](https://arxiv.org/html/2303.07678)
- [Jagerman ve arkadaşları (2023): Query Expansion by Prompting Large Language Models (arXiv)](https://arxiv.org/abs/2305.03653)
- [Pyserini: Lucene arayıcısının kaynak kodu (GitHub)](https://raw.githubusercontent.com/castorini/pyserini/master/pyserini/search/lucene/_searcher.py)
- [PyTerrier belgeleri: Terrier Query Rewriting and Expansion](https://pyterrier.readthedocs.io/en/latest/terrier/rewrite.html)
