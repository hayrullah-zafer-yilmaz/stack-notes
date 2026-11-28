---
title: Belge sürümleme (Document Versioning)
description: RAG'de bir belgenin sürümlerini izlemek; eski sürümün cevaba karışması, yayın, yürürlük ve kayıt zamanı farkı, geçerlilik aralıklarıyla sürüm modeli ve üç saklama stratejisi, belirli bir tarihte geçerli sürümle getirme, atıfta sürümü ve yürürlük tarihini göstermek, güncel olmayan ve yakında değişecek sürüm için not, difflib ve içerik özetiyle değişen parçaları bulmak, taslaklar, geri çekilen sürümler ve sürüm başına yetki.
---

# Belge sürümleme (Document Versioning)

Kurum belgeleri değişir: izin yönetmeliği her yıl güncellenir, fiyat listesi her çeyrek, bir sözleşme ek protokolle. Eski sürüm indekste kalırsa ve yeni sürüme çok benziyorsa, getirici ikisini birden bulur ve model eski kuralla cevap verebilir. Belge sürümleme, bir belgenin sürümlerini ve her birinin hangi tarihler arasında geçerli olduğunu izlemek, cevapta doğru sürümü kullanmak ve atıfta hangi sürümden alıntı yapıldığını göstermektir.

::: info Bu konuda
- Eski sürüm cevaba nasıl karışır?
- Üç farklı zaman
- Sürüm modeli ve saklama stratejileri
- Belirli bir tarihte geçerli sürümle getirmek
- Atıfta sürümü göstermek
- Sürümler arasında neyin değiştiğini bulmak
- Taslaklar, geri çekilen sürümler ve yetki
- Tuzaklar
:::

## Eski sürüm cevaba nasıl karışır?

Aşağıdaki kodda izin yönetmeliğinin üç sürümünden birer parça var. Sürüm 2'de izin talebi "en az iki hafta önce", sürüm 3'te "en az on iş günü önce", sürüm 4'te "en az beş iş günü önce" yapılıyor. Sürüm 4 yayımlanmış ama 1 Ocak 2027'de yürürlüğe girecek. Getirme, sözcük sayımına dayalı bir kosinüs benzerliğiyle yapılıyor. Cevabı üreten `sahte_llm` gerçek bir model değil, **sahte**: bağlamdaki ilk parçayı atfıyla birlikte aynen döndürüyor. Bu, modelin en üstteki parçaya dayandığı durumu taklit eder.

```python
import math
import re
from collections import Counter
from datetime import date

parcalar = [
    {"belge": "İzin Yönetmeliği", "surum": 2, "baslangic": "2024-01-01", "bitis": "2026-01-01",
     "metin": "Yıllık izin talebi en az iki hafta önce yapılır."},
    {"belge": "İzin Yönetmeliği", "surum": 3, "baslangic": "2026-01-01", "bitis": "2027-01-01",
     "metin": "Yıllık izin talebi en az on iş günü önce sisteme girilir."},
    {"belge": "İzin Yönetmeliği", "surum": 4, "baslangic": "2027-01-01", "bitis": None,
     "metin": "Yıllık izin talebi en az beş iş günü önce sisteme girilir."},
]


def sozcukler(metin):
    return re.findall(r"\w+", metin.replace("I", "ı").replace("İ", "i").lower())


def kosinus(a, b):
    va, vb = Counter(sozcukler(a)), Counter(sozcukler(b))
    pay = sum(va[s] * vb[s] for s in va)
    return pay / (math.sqrt(sum(v * v for v in va.values())) * math.sqrt(sum(v * v for v in vb.values())))


def gecerli(parca, tarih):
    baslangic = date.fromisoformat(parca["baslangic"])
    bitis = date.fromisoformat(parca["bitis"]) if parca["bitis"] else None
    return baslangic <= tarih and (bitis is None or tarih < bitis)


def getir(soru, tarih=None):
    adaylar = [p for p in parcalar if tarih is None or gecerli(p, tarih)]
    return sorted(adaylar, key=lambda p: kosinus(soru, p["metin"]), reverse=True)


BUGUN = date(2026, 12, 4)


def notlar(p, tarih):
    ekler = []
    if not gecerli(p, BUGUN):
        ekler += [f"Bu sürüm bugün geçerli değil; bugün sürüm {q['surum']} geçerli."
                  for q in parcalar if q["belge"] == p["belge"] and gecerli(q, BUGUN)]
    if tarih == BUGUN:
        ekler += [f"{q['baslangic']} tarihinde sürüm {q['surum']} yürürlüğe girecek."
                  for q in parcalar if q["belge"] == p["belge"] and date.fromisoformat(q["baslangic"]) > BUGUN]
    return ekler


def sahte_llm(baglam, tarih=None):
    # SAHTE model: gerçek bir LLM değil; ilk parçayı atfıyla birlikte aynen döndürür.
    p = baglam[0]
    cevap = f"{p['metin']} [{p['belge']}, sürüm {p['surum']}, yürürlük {p['baslangic']}]"
    if tarih:
        cevap += "".join(" Not: " + n for n in notlar(p, tarih))
    return cevap


soru = "yıllık izin talebi kaç gün önce yapılır"
print("filtresiz :", sahte_llm(getir(soru)))
for tarih in [BUGUN, date(2025, 6, 1), date(2027, 2, 1)]:
    print(f"{tarih}:", sahte_llm(getir(soru, tarih), tarih))
```

```text
filtresiz : Yıllık izin talebi en az iki hafta önce yapılır. [İzin Yönetmeliği, sürüm 2, yürürlük 2024-01-01]
2026-12-04: Yıllık izin talebi en az on iş günü önce sisteme girilir. [İzin Yönetmeliği, sürüm 3, yürürlük 2026-01-01] Not: 2027-01-01 tarihinde sürüm 4 yürürlüğe girecek.
2025-06-01: Yıllık izin talebi en az iki hafta önce yapılır. [İzin Yönetmeliği, sürüm 2, yürürlük 2024-01-01] Not: Bu sürüm bugün geçerli değil; bugün sürüm 3 geçerli.
2027-02-01: Yıllık izin talebi en az beş iş günü önce sisteme girilir. [İzin Yönetmeliği, sürüm 4, yürürlük 2027-01-01] Not: Bu sürüm bugün geçerli değil; bugün sürüm 3 geçerli.
```

İlk satır sorunun kendisi: sürüm filtresi olmadan getirici sürüm 2'yi en üste koydu, çünkü sorudaki "önce yapılır" sözcükleri eski metinde, yeni metinden daha çok geçiyor. Benzerlik, metnin ne kadar güncel olduğunu bilmez. Model bu parçaya dayanıp "iki hafta" der; bir yıldır geçerli olan kural ise "on iş günü"dür. Atıf da "sürüm 2" dediği için hatayı en azından görmek mümkündür; sürüm bilgisi olmayan bir atıf bunu da gizlerdi.

Diğer satırlar aynı soruyu belirli bir tarih için soruyor. `gecerli`, bir parçanın verilen tarihte geçerli olup olmadığına bakıyor; `getir` yalnızca o tarihte geçerli parçalar arasında arıyor. Bugün için sürüm 3 geldi ve yakında yürürlüğe girecek sürüm 4 için bir not eklendi. 2025 ortası için sürüm 2 geldi ve bunun bugün geçerli olmadığı not edildi. Şubat 2027 için sürüm 4 geldi; o da henüz yürürlükte olmadığı için not aldı.

::: tip Akılda tutun
Benzerlik, güncelliği bilmez. Sürümleri ayırmak için getirmeye bir tarih koşulu ekleyin; bunu yapmazsanız eski ve yeni sürümden hangisinin geleceğini sözcük seçimi belirler.
:::

## Üç farklı zaman

Bir belgenin sürümü hakkında konuşurken üç farklı zaman karışır:

- **Yayın ya da değiştirilme zamanı:** Belgenin bu halinin yazıldığı ya da yayımlandığı an. Sürüm 4, Aralık 2026'da yayımlanmış olabilir.
- **Yürürlük (geçerlilik) zamanı:** Belgenin söylediğinin gerçek dünyada geçerli olduğu aralık. Sürüm 4'ün kuralları 1 Ocak 2027'de başlar.
- **Kayıt zamanı:** Sürümün sizin indeksinize girdiği an. Kaynak sistemden iki gün sonra alınmış olabilir.

Veritabanı dünyası bu ayrıma çoktan ad vermiştir. Zamansal veritabanlarında (**temporal database**) geçerlilik zamanı (**valid time**) bir bilginin gerçek dünyada doğru olduğu dönemdir; işlem zamanı (**transaction time**) ise bilginin veritabanına kaydedildiği andır. İkisini birlikte tutan veritabanlarına iki zamanlı (**bitemporal**) denir. SQL:2011 standardı da bu iki ekseni tanımlar: geçerlilik zamanı için "uygulama zamanı dönemi" tabloları, işlem zamanı için "sistem sürümlü" tablolar.

RAG için en önemli olan geçerlilik zamanıdır, çünkü kullanıcının sorusu "bugün kural ne?" ya da "2025'te kural neydi?" diye sorar. Kayıt zamanı ise hata ayıklamada işe yarar: "bu yanlış cevabı verdiğimizde indekste hangi sürüm vardı?" sorusunu ancak onunla cevaplarsınız. Üçünü de ayrı alanlarda saklayın; [Belge üst verisi](./document-metadata) konusunda tarihin anlamını alanın adına yazmanız gerektiğini görmüştünüz.

<RagDocumentVersioningTimelineDiagram />

## Sürüm modeli ve saklama stratejileri

Her parçaya şu alanları yazmak, sürümlemenin temelidir:

| Alan | Örnek | Anlamı |
| --- | --- | --- |
| `belge_kimligi` | `ik-izin-yonetmeligi` | Sürümler boyunca değişmeyen kimlik |
| `surum` | `3` | Kaynak sistemdeki sürüm numarası |
| `yururluk_baslangic` | `2026-01-01` | Geçerliliğin başladığı gün (dahil) |
| `yururluk_bitis` | `2027-01-01` | Geçerliliğin bittiği gün (hariç); yoksa boş |
| `durum` | `yururlukte`, `taslak`, `geri_cekildi` | Sürümün yaşam döngüsündeki yeri |
| `icerik_ozeti` | `4be1b5ca...` | Parçanın değişip değişmediğini anlamak için |

Aralığı yarı açık (**half-open**) tanımlayın: başlangıç dahil, bitiş hariç. Sürüm 3 `[2026-01-01, 2027-01-01)` ve sürüm 4 `[2027-01-01, ...)` aralığındaysa, 1 Ocak 2027'de tam olarak bir sürüm geçerlidir. İki tarafı da dahil yazarsanız o gün iki sürüm birden geçerli görünür; iki tarafı da hariç yazarsanız hiçbiri. Yeni bir sürüm geldiğinde, öncekinin bitişini yeni sürümün başlangıcına eşitleyin.

Sürümleri indekste nasıl tutacağınız sorulacak sorulara bağlıdır:

| Strateji | Nasıl? | Ne zaman uygun? | Bedeli |
| --- | --- | --- | --- |
| Yalnızca güncel sürüm | Yeni sürüm gelince eskinin parçaları silinir | Kimse geçmişi sormuyorsa | Geçmişe dönük soru cevaplanamaz; yakında yürürlüğe girecek sürüm de tutulamaz |
| Bütün sürümler, tarih filtresiyle | Her parça geçerlilik aralığını taşır, getirme tarihle filtreler | Hukuk, İK, finans gibi geçmişin önemli olduğu alanlar | Filtre her sorguda uygulanmalı; unutulursa eski sürüm sızar |
| Güncel indeks + arşiv indeksi | Güncel sürümler bir indekste, eskiler ayrı bir indekste | Geçmiş sorular nadirse | Soru geçmişe dönükse arşive yönlendirmek gerekir ([Sorgu yönlendirme](./query-routing)) |

İkinci strateji en esnek olanıdır ve yukarıdaki kodun yaptığı budur. Ama riskini de unutmayın: tarih filtresi olmayan bir arama yolu (bir yönetim paneli, bir dışa aktarma işi) eski sürümleri güncellermiş gibi döndürür.

## Belirli bir tarihte geçerli sürümle getirmek

Sürüm filtresi bir tarihe ihtiyaç duyar. Bu tarih iki yerden gelir. Soru bir tarih içeriyorsa ("2025'te", "geçen yıl", "1 Mart'tan itibaren") o tarih kullanılır; sorudan tarihi ve diğer kısıtları çıkarmak [Sorguyu anlama](./query-understanding) ve [Kendi sorgusunu kuran getirme](./self-query-retrieval) konularında anlatılıyor. Soru bir tarih içermiyorsa, kullanıcı neredeyse her zaman "şu an geçerli olan"ı sorar; varsayılan tarih bugündür. Zamanın getirmede ve cevapta daha genel kullanımı [Zamana duyarlı RAG](./temporal-rag) konusunda.

Filtrenin uygulanacağı yer, [RAG'de üst veri filtreleme](./metadata-filtering) konusundaki genel kurallara uyar: filtre getirmenin içinde, aramadan önce ya da arama sırasında uygulanmalıdır. Önce en benzer on parçayı alıp sonra geçerli olmayanları atarsanız, eski sürümler ilk sıraları işgal ettiğinde geçerli sürüm hiç adaylar arasına girmeyebilir.

"Bugün"ün de bir saat dilimi vardır. Sunucunuz UTC ile çalışıyorsa, Türkiye'de 1 Ocak 2027 gece yarısından sonraki ilk üç saat boyunca sistem hala 31 Aralık'ı yaşar ve eski sürümle cevap verir. Yürürlük tarihlerini karşılaştırırken kurumun yerel takvimindeki günü kullanın.

## Atıfta sürümü göstermek

Kullanıcı bir cevabın kaynağına baktığında, hangi sürümden alıntı yapıldığını görmelidir. "İzin Yönetmeliği" demek yetmez; "İzin Yönetmeliği, sürüm 3, yürürlük 1 Ocak 2026" demek, kullanıcının cevabı doğrulamasını ve gerekirse daha yeni bir sürüm olup olmadığını sormasını sağlar. Atıfın bağlantısı da belgenin genel adresine değil, o sürümün sabit adresine gitmelidir; aksi halde kullanıcı tıkladığında başka bir sürümü okur ve cevabın yanlış olduğunu düşünür. Atıf biçimleri [Kaynak gösterme](./source-attribution) ve [Atıf üretme](./citation-generation) konularında.

<RagDocumentVersioningFlowDiagram />

Yukarıdaki koddaki notlar bir adım daha ileri gider. Cevap bugün geçerli olmayan bir sürüme dayanıyorsa (kullanıcı geçmişi sorduğu için ya da gelecekteki bir tarihi sorduğu için) bunu açıkça söyler. Cevap bugünkü sürüme dayanıyor ama yayımlanmış ve yakında yürürlüğe girecek bir sürüm varsa, onu da haber verir. Aralık ayında yıllık izin planı yapan bir çalışan için "bu kural 1 Ocak'ta değişiyor" bilgisi, bugünkü kuralın kendisi kadar önemlidir. Bu notları modelin kendisine bırakmayın: sürüm bilgisi üst verideyse notu kod üretir ve her zaman doğru olur.

::: tip Akılda tutun
Atıfta belgenin adını, sürümünü ve yürürlük tarihini gösterin ve o sürümün sabit adresine bağlantı verin. Bugün geçerli olmayan ya da yakında değişecek bir sürüme dayanan cevaba kodla bir not ekleyin.
:::

## Sürümler arasında neyin değiştiğini bulmak

Yeni bir sürüm geldiğinde bütün belgeyi baştan parçalayıp gömmek gerekmez. Çoğu sürüm, belgenin küçük bir kısmını değiştirir. Python'un `difflib` modülü iki metin listesi arasındaki farkı gösterir; parçaların içerik özetlerini karşılaştırmak da hangilerinin yeniden gömülmesi gerektiğini söyler.

```python
import difflib
import hashlib

surum_3 = [
    "1. Amaç: Bu yönetmelik çalışanların izin haklarını düzenler.",
    "2. Yıllık izin talebi en az on iş günü önce sisteme girilir.",
    "3. Hastalık izni için rapor ilk iş günü içinde iletilir.",
]
surum_4 = [
    "1. Amaç: Bu yönetmelik çalışanların izin haklarını düzenler.",
    "2. Yıllık izin talebi en az beş iş günü önce sisteme girilir.",
    "3. Hastalık izni için rapor ilk iş günü içinde iletilir.",
    "4. Babalık izni beş iş günüdür.",
]


def ozet(metin):
    return hashlib.sha256(metin.encode("utf-8")).hexdigest()[:12]


for satir in difflib.unified_diff(surum_3, surum_4, "sürüm 3", "sürüm 4", lineterm="", n=0):
    print(satir)

eski = {ozet(p) for p in surum_3}
yeni = {ozet(p) for p in surum_4}
print("aynı kalan:", len(eski & yeni), "| yeni gömülecek:", len(yeni - eski), "| eskiyen:", len(eski - yeni))
```

```text
--- sürüm 3
+++ sürüm 4
@@ -2 +2 @@
-2. Yıllık izin talebi en az on iş günü önce sisteme girilir.
+2. Yıllık izin talebi en az beş iş günü önce sisteme girilir.
@@ -3,0 +4 @@
+4. Babalık izni beş iş günüdür.
aynı kalan: 2 | yeni gömülecek: 2 | eskiyen: 1
```

`difflib.unified_diff`, iki listeyi karşılaştırıp `git diff`'te gördüğünüz biçimde bir fark üretiyor. `n=0` değişikliklerin etrafında bağlam satırı göstermemesini, `lineterm=""` satır sonlarına yeni satır eklememesini söylüyor. `-` ile başlayan satırlar eski sürümden çıkan, `+` ile başlayanlar yeni sürüme giren satırlardır; `@@ -2 +2 @@` başlığı, eski sürümün 2. satırının yeni sürümün 2. satırıyla değiştiğini gösterir. İkinci bölüm, parçaların özetlerinden üç küme işlemi yapıyor: iki sürümde de olan özetler (`&`), yalnızca yenide olanlar ve yalnızca eskide olanlar (`-`).

Dört parçalık yeni sürümün yalnızca iki parçası yeniden gömülecek. Ama sürümlemenin burada bir inceliği vardır: "aynı kalan" iki parçanın vektörü yeniden hesaplanmaz, ama üst verisi değişir. Bu parçalar artık hem sürüm 3'ün hem sürüm 4'ün parçasıdır. Ya her sürüm için parçanın ayrı bir kaydını tutarsınız (basit ama depolama ister) ya da tek kayda, geçerli olduğu sürümlerin listesini yazarsınız (az yer kaplar ama filtre ve güncelleme daha karmaşıktır). Eskiyen parça ise silinmez; ikinci stratejide geçerlilik aralığı kapatılır. Değişen parçaları indekste tutarlı biçimde değiştirmek [Belge güncelleme](./document-updates), yalnızca değişeni işlemek [Artımlı indeksleme](./incremental-indexing) konusunda anlatılıyor. LlamaIndex'in veri alımı hattı da (belgeleri, Aralık 2026) aynı fikri belge düzeyinde uygular: aynı belge kimliği değişmiş bir özetle gelirse belgeyi yeniden işler ve indekste günceller.

## Taslaklar, geri çekilen sürümler ve yetki

::: danger Taslak sürümler genel indekse girmemeli
Bir yönetmeliğin taslağı, henüz onaylanmamış ve belki hiç onaylanmayacak kurallar içerir; çoğu zaman da yalnızca hazırlayan ekibe açıktır. Taslak genel indekse girerse, model onu yürürlükteki kural gibi aktarabilir ve taslağı görmemesi gereken kişilere gösterebilir. Taslakları ya hiç indekslemeyin ya da yalnızca yazarlarına açık ayrı bir indekste, `durum = taslak` alanıyla tutun ve genel aramada bu durumu filtreyle dışarıda bırakın. Bu işe yarar, çünkü bir taslağın cevaba girmesi için hem filtrenin hem yetkinin aynı anda yanlış olması gerekir.
:::

::: danger Her sürüm kendi yetki listesini taşır
Bir belgenin yetkisi sürümler arasında değişebilir: eski sürüm herkese açıkken yeni sürüm yalnızca yöneticilere açılmış olabilir, ya da tersi. Yetki listesini belge düzeyinde değil sürüm düzeyinde saklayın ve her sürümün parçalarına kendi listesini kopyalayın. Bir sürümün yetkisini, başka bir sürümün yetkisinden çıkarmayın ([Belge üst verisi](./document-metadata)).
:::

::: danger Geri çekilen sürüm her yerden silinmeli
Bir sürüm yanlış bilgi, kişisel veri ya da yayımlanmaması gereken bir bilgi içerdiği için geri çekildiyse, onu "eski sürüm" olarak arşivde tutmak yetmez. Parçalarını indeksten, kopyalarını tekilleştirme kayıtlarından ve o sürüme dayanan önbelleğe alınmış cevapları silin. Geri çekme, sürümlemenin değil silmenin işidir ve [Belge silme](./document-deletion) konusundaki kurallarla yapılır.
:::

## Tuzaklar

::: warning Değiştirilme tarihini yürürlük tarihi sanmak
Bir belgenin son değiştirilme tarihi, yazım hatası düzeltildiğinde de değişir. Sürüm sıralamasını ve "hangisi geçerli?" kararını değiştirilme tarihine göre verirseniz, bir eski sürümde yapılan küçük bir düzeltme onu "en yeni" yapar. Yürürlük tarihini kaynak sistemden ya da belgenin kendi metninden alın ([Üst veri çıkarma](./metadata-extraction)); değiştirilme tarihini yalnızca değişikliği fark etmek için kullanın.
:::

::: warning İki sürümü aynı bağlama koymak
Tarih filtresi olmayan bir sistemde ya da geçmişle bugünü karşılaştıran bir soruda bağlama iki sürüm birden girebilir. Model "on iş günü" ile "iki hafta"yı birlikte görünce ikisini karıştırabilir ya da rastgele birini seçebilir. Karşılaştırma sorularında parçaları sürüm başlığıyla açıkça ayırın ("Sürüm 2, 2024–2025:" ve "Sürüm 3, 2026:"); diğer sorularda aynı belgeden yalnızca tek bir sürümün parçalarını bağlama koyun ([Bağlamı birleştirme](./context-assembly)).
:::

::: warning Parça kimliğine sürümü yazmamak
Parça kimliği yalnızca belge kimliği ve sıradan oluşursa (`ik-izin-yonetmeligi:2`), yeni sürümün 2. parçası eskisinin üzerine yazılır ve eski sürüm kaybolur ya da iki sürümün parçaları karışır. Kimliğe sürümü de ekleyin (`ik-izin-yonetmeligi:v3:2`), ya da parçaları içerik özetiyle kimliklendirin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Belge sürümleme | document versioning | Bir belgenin sürümlerini ve geçerlilik aralıklarını izlemek. |
| Geçerlilik zamanı | valid time | Bir bilginin gerçek dünyada doğru olduğu dönem; belgelerde yürürlük aralığı. |
| İşlem zamanı | transaction time | Bir bilginin sisteme kaydedildiği an. |
| İki zamanlı | bitemporal | Geçerlilik ve işlem zamanını birlikte tutan. |
| Yarı açık aralık | half-open interval | Başlangıcı dahil, bitişi hariç aralık: [başlangıç, bitiş). |
| Belirli bir tarihteki durum | as-of query | "Şu tarihte geçerli olan neydi?" sorusu. |
| Fark | diff | İki metin arasındaki eklenen ve çıkarılan satırlar. |
| Taslak | draft | Henüz onaylanmamış ve yürürlükte olmayan sürüm. |

## Özet

::: tip Özet
- Benzerlik güncelliği bilmez: tarih filtresi olmadan eski sürüm, sözcükleri soruya daha çok benzediği için en üste çıkabilir; örnekte "iki hafta" diyen sürüm 2 geldi.
- Yayın, yürürlük ve kayıt zamanı farklıdır; RAG'de "hangisi geçerli?" kararı yürürlük (geçerlilik) zamanıyla verilir.
- Her parçaya belge kimliği, sürüm, yarı açık bir geçerlilik aralığı, durum ve içerik özeti yazın; yeni sürüm gelince öncekinin bitişini yeni başlangıca eşitleyin.
- Sürümleri yalnızca güncel, hepsi tarih filtresiyle ya da güncel ve arşiv indeksi olarak saklayabilirsiniz; seçim geçmişin sorulup sorulmadığına bağlıdır.
- Getirmede tarihi sorudan alın, yoksa bugünü kullanın; filtreyi aramanın içinde uygulayın ve yerel takvimin gününü kullanın.
- Atıfta sürümü ve yürürlük tarihini gösterin; güncel olmayan ya da yakında değişecek sürüme dayanan cevaba kodla not ekleyin.
- Sürümler arasındaki farkı difflib ve içerik özetleriyle bulun ve yalnızca değişen parçaları yeniden gömün.
- Taslakları genel indeksten uzak tutun, yetkiyi sürüm başına saklayın ve geri çekilen sürümleri her yerden silin.
:::

## Kaynaklar

- [Wikipedia: Temporal database](https://en.wikipedia.org/wiki/Temporal_database)
- [Python belgeleri: difflib](https://docs.python.org/3/library/difflib.html)
- [LlamaIndex belgeleri: Ingestion Pipeline](https://developers.llamaindex.ai/python/framework/module_guides/loading/ingestion_pipeline/)
