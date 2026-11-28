---
title: Gerçek zamanlı RAG (Real-Time RAG)
description: Saniyeler içinde değişen veri için RAG; tazelik ve bayatlık, tazelik hedefi koymak, indeks yolunun gecikme bileşenleri ve yüzdelik dilimlerle simülasyonu, yakın gerçek zamanlı indeksler ve nihai tutarlılık, indekslemek ile canlı servis ya da araç çağırmak arasında seçim, zaman damgalı bağlam, model neden eski cevap verir, önbellekle çatışma ve araç çağrılarında yetki.
---

# Gerçek zamanlı RAG (Real-Time RAG)

Bir ürünün açıklaması aylarca aynı kalır, fiyatı ise gün içinde birkaç kez, stok adedi her satışta değişir. Bir destek talebinin durumu dakikalar içinde "açık"tan "kapandı"ya geçer. Bu tür veriyi her RAG sorgusundan önce indekse yetiştirmek çoğu zaman mümkün değildir; yetiştirseniz bile indeks bir iki saniye geride kalır. Bu sayfada verinin ne kadar taze olması gerektiğini nasıl tanımlayacağınızı, indeks yolunun gecikmesini nasıl ölçeceğinizi ve hangi verinin indekslenmek yerine sorgu anında canlı okunması gerektiğini göreceksiniz.

::: info Bu konuda
- Gerçek zamanlı ne demek?
- Tazelik ve tazelik hedefi
- İndeks yolunun gecikmesi
- İndekslemek mi, canlı okumak mı?
- Canlı okumanın bedeli
- Zaman damgalı bağlam
- Model eski bilgiyi neden yine de söyler?
- Önbellekle çatışma, tuzaklar ve güvenlik
:::

## Gerçek zamanlı ne demek?

"Gerçek zamanlı" sözcüğü iki farklı anlamda kullanılır ve karıştırılması yanlış tasarımlara yol açar. Birinci anlam **hızlı cevaptır**: kullanıcının sorusuna bir saniyenin altında cevap vermek. Bu bir gecikme (**latency**) sorunudur ve [Akışlı RAG](./streaming-rag) konusunda anlatılan cevap akışı gibi yöntemlerle çözülür. Bu sayfanın konusu ikinci anlamdır: **cevabın dayandığı verinin güncel olması**. Kullanıcı stokta 3 ürün varken "stokta yok" cevabını iki saniyede alırsa sistem hızlıdır ama gerçek zamanlı değildir.

Bu anlamda gerçek zamanlı RAG (**real-time RAG**), saniyeler ya da dakikalar içinde değişen verinin, değiştiği andan kısa bir süre sonra cevaba yansıdığı RAG'dir. Verinin sürekli indekse alınması [Akışlı RAG](./streaming-rag) konusunun ikinci yarısında anlatıldı. Burada şu sorulara bakıyoruz: ne kadar kısa bir süre yeterli, bu süre nasıl ölçülür ve indeks bu süreyi tutturamıyorsa ne yapılır?

## Tazelik ve tazelik hedefi

Bir cevap üretilirken kaynakta, cevabın kullandığından daha yeni bir değer varsa cevap bayattır; bu duruma bayatlık (**staleness**) denir. Bayatlığı tek tek cevaplarda yakalamak zordur. Daha kullanışlı bir ölçü, sistemin tazeliğidir (**freshness**): kaynakta yapılan bir değişikliğin cevaplara yansımasına kadar geçen süre.

Her veri türü için bu süreye bir üst sınır koymak gerekir. Buna tazelik hedefi denir. Kurum içinde konan bir hedef için hizmet düzeyi hedefi (**service level objective**, **SLO**), bir müşteriye sözleşmeyle verilen söz için hizmet düzeyi anlaşması (**service level agreement**, **SLA**) terimleri kullanılır. İyi bir hedef bir yüzdelik dilim ve bir süre içerir: "Fiyat değişikliklerinin %99'u, 3 saniye içinde cevaplara yansımalı."

| Veri | Ne sıklıkla değişir? | Örnek tazelik hedefi | Yanlış olursa |
| --- | --- | --- | --- |
| Ürün açıklaması, kullanım kılavuzu | Haftalar, aylar | 1 saat | Küçük; eski bir özellik anlatılır |
| İç politika, fiyat listesi | Günler | 15 dakika | Orta; yanlış kural söylenir |
| Fiyat, kampanya | Dakikalar, saatler | 3 saniye | Yüksek; yanlış fiyatla satış |
| Stok adedi, koltuk durumu | Saniyeler | 1 saniye ya da canlı | Yüksek; olmayan ürün satılır |
| Destek talebi durumu | Dakikalar | 30 saniye | Orta; kullanıcı yanlış bilgilendirilir |

Tablodaki hedefler bir örnektir; kendi hedeflerinizi verinin yanlış olmasının maliyetine göre seçersiniz. Önemli olan, hedefin veri türüne göre değişmesidir. Bütün koleksiyon için tek bir hedef koymak ya açıklamalar için gereksiz pahalı ya da stok için yetersiz bir sistem üretir.

::: tip Akılda tutun
"Gerçek zamanlı" burada hızlı cevap değil, taze veri demektir. Her veri türüne bir yüzdelik dilim ve bir süreden oluşan tazelik hedefi koyun.
:::

## İndeks yolunun gecikmesi

Bir değişikliğin indeks üzerinden cevaba yansıması için birkaç adım arka arkaya çalışır ve her birinin kendi gecikmesi vardır: değişikliğin yakalanıp kuyruğa yazılması, gömme maliyetini düşürmek için olayların gruplanması, gömme çağrısı ve indeksin yazılan veriyi aranabilir yapması.

Son adım çoğu zaman gözden kaçar. Arama sistemlerinin çoğu, yazılan veriyi anında değil kısa bir süre sonra aranabilir yapar. Elasticsearch belgeleri (2026) buna yakın gerçek zamanlı (**near real-time**) arama der: varsayılan olarak indeksler saniyede bir yenilenir, ama yalnızca son 30 saniyede en az bir arama isteği almış indekslerde. Bir yenileme, son yenilemeden beri yapılan bütün işlemleri aranabilir hale getirir. Pinecone belgeleri de veritabanının nihai tutarlı (**eventually consistent**) olduğunu, yani yeni ya da değişen verinin sorgularda görünmesinden önce kısa bir gecikme olabileceğini yazar. Aynı belgeler, sunucusuz indekslerde bir yazmanın sorguya yansıyıp yansımadığını, yazma cevabındaki ve sorgu cevabındaki günlük sıra numaralarını (**log sequence number**, LSN) karşılaştırarak kontrol etmeyi önerir.

Bu adımların toplamını bir kez ölçmek yetmez; her değişiklikte farklıdır. Aşağıdaki kod, dört adımın gecikmesini **varsayımsal** dağılımlarla 10.000 kez simüle ediyor ve toplamın yüzdelik dilimlerini çıkarıyor. Dağılımlar gerçek bir sistemden ölçülmedi; yalnızca yöntemi göstermek için seçildi. `random.seed(7)` her çalıştırmada aynı sayıların üretilmesini sağlıyor.

```python
import random

random.seed(7)


def yuzdelik(degerler, p):
    sirali = sorted(degerler)
    return sirali[min(len(sirali) - 1, int(p / 100 * len(sirali)))]


# Varsayımsal gecikmeler (milisaniye): bir değişikliğin indekste aranabilir olmasına kadar.
olcumler = []
for _ in range(10_000):
    cdc_ve_kuyruk = random.expovariate(1 / 400)       # ortalama 400 ms
    grup_bekleme = random.uniform(0, 2000)            # 2 saniyelik gruplar halinde gömme
    gomme = random.gauss(150, 30)                     # gömme çağrısı
    yenileme = random.uniform(0, 1000)                # indeks her saniye yenileniyor
    olcumler.append(cdc_ve_kuyruk + grup_bekleme + gomme + yenileme)

for p in (50, 95, 99):
    print(f"p{p}: {yuzdelik(olcumler, p) / 1000:.2f} sn")

for veri, hedef_sn in [("ürün açıklaması", 3600), ("fiyat", 3), ("stok", 1)]:
    tutan = sum(o / 1000 <= hedef_sn for o in olcumler) / len(olcumler)
    print(f"{veri:16} hedef ≤ {hedef_sn:>4} sn, hedefi tutan değişiklik oranı: %{tutan * 100:.1f}")
```

```text
p50: 2.01 sn
p95: 3.30 sn
p99: 4.00 sn
ürün açıklaması  hedef ≤ 3600 sn, hedefi tutan değişiklik oranı: %100.0
fiyat            hedef ≤    3 sn, hedefi tutan değişiklik oranı: %89.5
stok             hedef ≤    1 sn, hedefi tutan değişiklik oranı: %8.6
```

`random.expovariate(1 / 400)` ortalaması 400 ms olan, çoğu değeri küçük ama arada uzun değerler de üreten bir dağılımdan örnek çeker; kuyruklardaki bekleme süreleri çoğu zaman böyle davranır. `random.uniform(0, 1000)` ise indeksin saniyede bir yenilenmesini modelliyor: bir değişiklik bir sonraki yenilemeye 0 ile 1 saniye arasında herhangi bir süre kalmışken gelebilir.

Sonuç aynı indeks yolunun üç veri türü için çok farklı durumda olduğunu gösteriyor. Ürün açıklamaları için yol fazlasıyla yeterli. Fiyat için ortalama (p50 yaklaşık 2 saniye) hedefin altında, ama değişikliklerin %10'undan fazlası 3 saniyeyi aşıyor; p99 hedefi tutmuyor. Stok için yol umutsuz: yalnızca grup bekleme süresi bile çoğu zaman 1 saniyeyi aşıyor ve değişikliklerin yalnızca %8,6'sı hedefe yetişiyor.

<RagRealTimeRagFreshnessBudgetDiagram />

Bu tabloyu iyileştirmenin iki yolu vardır. Birincisi indeks yolunu kısaltmaktır: grup bekleme süresini düşürmek, indeksi daha sık yenilemek. Bunların bir bedeli vardır; küçük gruplar daha çok gömme çağrısı, sık yenileme daha çok indeks yükü demektir. İkincisi, hedefi indeks yolunun hiçbir zaman tutturamayacağı veriyi indeks yolundan çıkarmaktır.

::: tip Akılda tutun
İndeks yolunun gecikmesini adım adım ölçün ve ortalamaya değil yüzdelik dilimlere bakın. Bir veri türünün tazelik hedefi, bu yolun p99 gecikmesinden kısaysa o veri indeksten değil canlı kaynaktan okunmalıdır.
:::

## İndekslemek mi, canlı okumak mı?

Bir RAG sistemi bilgiyi iki yoldan alabilir. İndeks yolu, önceden parçalanmış ve gömülmüş metni benzerlikle arar. Canlı yol ise sorgu anında bir servise, veritabanına ya da API'ye gidip değeri o anda okur. Canlı yol tazelik sorununu kökten çözer, ama her bilgi için kullanılamaz. Hangi yolun uygun olduğu verinin iki özelliğine bağlıdır:

| Soru | İndeks yolu | Canlı yol |
| --- | --- | --- |
| Veriye nasıl ulaşılıyor? | Anlamla, serbest metinle ("gürültü engelleyen kulaklık") | Bir anahtarla (ürün kimliği, sipariş numarası) |
| Ne sıklıkla değişiyor? | Tazelik hedefine göre yavaş | Tazelik hedefine göre hızlı |
| Veri nasıl bir şey? | Uzun, yapılandırılmamış metin | Kısa, yapılandırılmış alanlar (sayı, durum) |
| Örnek | Ürün açıklaması, kılavuz, politika | Fiyat, stok, talep durumu, uçuş durumu |

İki yol çoğu zaman birlikte kullanılır. Getirici, anlamla aranması gereken metni indeksten bulur ve bu metnin üst verisinden bir anahtar (örneğin ürün kimliği) çıkarır. Sonra hızlı değişen alanlar o anahtarla canlı servisten okunur ve bağlama eklenir. Bu, bağlamın son anda canlı veriyle doldurulmasıdır.

Aşağıdaki kodda indeks, ürün açıklamalarını tutuyor. Açıklama metnine indeksleme anında fiyat da girmiş; o fiyat artık eski. `canli_api` gerçek bir servis değil, **sahte bir servistir**: gerçek sistemde stok ve fiyat servisine yapılan bir HTTP çağrısının yerini tutuyor. Getirme de gerçek bir gömme modeli yerine, sorudaki sözcüklerle parçadaki sözcüklerin ortak sayısına bakıyor.

```python
from datetime import datetime

# İndeks: ürün açıklamaları. Fiyat, indeksleme anında metne girmiş (artık eski).
indeks = [
    {"urun": "p-17", "metin": "Kablosuz kulaklık, gürültü engelleme, 30 saat pil. Fiyat: 1.299 TL."},
    {"urun": "p-42", "metin": "Mekanik klavye, Türkçe Q düzen, arka ışık. Fiyat: 2.150 TL."},
]

# Sahte canlı API: gerçek sistemde stok ve fiyat servisine bir HTTP çağrısı.
canli_veri = {
    "p-17": {"fiyat_tl": 1149, "stok": 3, "zaman": datetime(2026, 12, 4, 14, 32, 5)},
    "p-42": {"fiyat_tl": 2150, "stok": 0, "zaman": datetime(2026, 12, 4, 14, 31, 58)},
}


def canli_api(urun):
    return canli_veri[urun]


def getir(soru):
    sozcukler = set(soru.lower().split())
    return max(indeks, key=lambda p: len(sozcukler & set(p["metin"].lower().replace(",", "").split())))


def baglam_kur(soru):
    parca = getir(soru)
    canli = canli_api(parca["urun"])
    aciklama = parca["metin"].split(" Fiyat:")[0]  # eski fiyatı bağlama koyma
    return (f"[ürün {parca['urun']}, indeks] {aciklama}\n"
            f"[ürün {parca['urun']}, canlı, {canli['zaman']:%H:%M:%S} itibarıyla] "
            f"fiyat {canli['fiyat_tl']} TL, stok {canli['stok']} adet")


soru = "kablosuz kulaklık fiyatı ne kadar, stokta var mı?"
print("yalnızca indeks:", getir(soru)["metin"])
print()
print(baglam_kur(soru))
```

```text
yalnızca indeks: Kablosuz kulaklık, gürültü engelleme, 30 saat pil. Fiyat: 1.299 TL.

[ürün p-17, indeks] Kablosuz kulaklık, gürültü engelleme, 30 saat pil.
[ürün p-17, canlı, 14:32:05 itibarıyla] fiyat 1149 TL, stok 3 adet
```

Yalnızca indeksle çalışan bir sistem 1.299 TL derdi; fiyat ise bir indirimle 1.149 TL'ye düşmüş. İkinci yolda indeks ürünü bulmak için kullanıldı, fiyat ve stok canlı servisten geldi. `baglam_kur` bir şeyi daha yaptı: açıklamadaki eski fiyatı bağlamdan çıkardı. Eski ve yeni fiyat bağlamda yan yana dursaydı, model hangisini kullanacağını tahmin etmek zorunda kalırdı. Daha iyisi, hızlı değişen alanları en baştan indekslenen metne hiç koymamaktır.

<RagRealTimeRagLiveLookupDiagram />

Canlı yola iki biçimde karar verilebilir. Yukarıdaki gibi sabit bir kuralla: "ürün bulunduysa fiyatı ve stoku her zaman canlı oku." Ya da modelin kendisine bırakarak: model, kendisine tanıtılan `stok_sorgula(urun_kimligi)` gibi bir aracı (**tool**) gerektiğinde çağırır ve sonucu kullanır. İkinci biçim esnektir ama her çağrıda bir model adımı ve gecikme ekler. Araç tanımlamanın ayrıntıları [Fonksiyon ve araç çağırma prompt'ları](../15-prompt-engineering/tool-calling-prompts), soruyu doğru kaynağa yönlendirmek [Sorgu yönlendirme](./query-routing), yapılandırılmış veriyi SQL ile sorgulamak [SQL ile RAG](./sql-rag), aramaya ne zaman gideceğine kendisi karar veren sistemler [Ajan tabanlı RAG](./agentic-rag) konularında.

::: tip Akılda tutun
Anlamla aranan, yavaş değişen metni indeksleyin. Bir anahtarla bulunan, hızlı değişen alanları sorgu anında canlı okuyun. Hızlı değişen değerleri indekslenen metne hiç yazmayın.
:::

## Canlı okumanın bedeli

Canlı yol tazelik sorununu çözer, ama kendi maliyetlerini getirir. Her canlı çağrı cevabın gecikmesine eklenir; servis yavaşsa cevap da yavaşlar. Her RAG sorgusu kaynak sisteme bir istek demektir; asistan popülerleştikçe stok servisi, yalnızca asistanın trafiğiyle zorlanabilir. Kaynak servisin de bir hız sınırı ve bir kesinti olasılığı vardır.

Bu maliyetler üç yolla azaltılır. Birincisi paralel çalışmaktır: ürün kimliği getirmeyle birlikte belli olduğu anda canlı çağrı başlatılır ve yeniden sıralama ya da prompt kurma sürerken cevap beklenir. İkincisi kısa ömürlü bir önbellektir: aynı ürünün fiyatı bir saniye içinde yüz kez sorulursa, servisi yüz kez çağırmak yerine bir kez çağırıp sonucu tazelik hedefinden kısa bir süre saklamak yeterlidir. Üçüncüsü bir devre kesicidir (**circuit breaker**): servis art arda hata verdiğinde bir süre hiç çağrılmaz ve sistem doğrudan "şu anda alınamıyor" durumuna geçer. Böylece arızalı bir servis, her isteğin zaman aşımına kadar beklemesine yol açmaz.

## Zaman damgalı bağlam

Canlı okunan bir değer bile okunduğu andan itibaren eskimeye başlar. Bağlama her değeri, ne zamana ait olduğunu söyleyen bir zaman damgasıyla (**timestamp**) koyun ve modelden cevabında bu zamanı belirtmesini isteyin: "14:32 itibarıyla fiyat 1.149 TL." Bu, kullanıcıya değerin bir an sonra değişebileceğini dürüstçe söyler. Bir sorun çıktığında da cevabın hangi veriye dayandığını izlemeyi kolaylaştırır.

Zaman damgası kaynağın kendi saatinden gelmelidir. Canlı servis değeri 14:32:05'te okuduğunu söylüyorsa, damga budur; sizin sunucunuzun cevabı aldığı an değil. Kaynak servis bir önbellekten cevap veriyorsa damga, önbelleğe yazılma anını göstermelidir.

## Model eski bilgiyi neden yine de söyler?

Taze veriyi bağlama koymak her zaman yetmez. Modelin ağırlıklarında eğitim zamanından kalan bir "bilgi" vardır ve bağlam eksik kaldığında model ona döner. Kasai ve arkadaşlarının "RealTime QA" çalışması (arXiv 2022), soruları haftalık yayımlanan bir platform kurdu. Çalışmanın bulgularına göre GPT-3, yeni getirilen belgeler verildiğinde cevabını çoğu zaman doğru biçimde güncelleyebiliyordu. Ama getirilen belgeler soruyu cevaplamaya yetmediğinde eski cevaplar veriyordu.

Vu ve arkadaşlarının "FreshLLMs" çalışması (arXiv 2023) da benzer bir tablo çizer. Çalışmanın FreshQA adlı soru kümesinde, boyutundan bağımsız olarak bütün modeller hızlı değişen bilgi ve yanlış öncüllü sorularda zorlandı. Arama motoru sonuçlarını prompt'a ekleyen FreshPrompt yöntemi sonuçları iyileştirdi. Aynı analiz, getirilen kanıtların sayısının ve sırasının cevabın doğruluğunu etkilediğini ve kısa, doğrudan cevap istemenin uzun cevaplara göre halüsinasyonu azalttığını buldu.

Bu bulgulardan iki pratik kural çıkar. Birincisi, canlı değer okunamadıysa model bunu bilmelidir: bağlama "fiyat bilgisi şu anda alınamadı" yazın ve modelden bu durumda tahmin etmemesini isteyin. Bağlamı boş bırakırsanız model ağırlıklarındaki eski fiyatı ya da makul görünen bir sayıyı söyleyebilir. İkincisi, taze kanıtı bağlamın görünür bir yerine koyun; uzun bağlamın ortasındaki bilginin daha az kullanılması [Ortada kaybolma sorunu](./lost-in-the-middle) konusunda anlatılıyor.

::: warning Canlı servis cevap vermezse
Canlı servis zaman aşımına uğradığında iki kötü seçenek vardır: indeksteki eski değeri sessizce kullanmak ya da modelin tahmin etmesine izin vermek. İkisi de kullanıcıya yanlış bilgiyi doğru gibi sunar. Bunun yerine ya eski değeri açık bir zaman damgasıyla ("son bilinen fiyat, dün 18:00 itibarıyla") gösterin ya da bilgiyi şu anda veremediğinizi söyleyin. Hangisinin uygun olduğu, eski değerin yanlış olmasının maliyetine bağlıdır.
:::

## Önbellekle çatışma

Gerçek zamanlı veri ile önbellek doğal olarak çatışır. Bir cevabı ya da bir canlı servis sonucunu 10 dakika önbellekte tutarsanız, 3 saniyelik tazelik hedefiniz anlamını yitirir. Kural basittir: canlı veriye dayanan bir önbellek kaydının yaşam süresi (**time to live**, **TTL**), o verinin tazelik hedefinden uzun olmamalıdır. Fiyat içeren cevapları hiç önbelleğe almamak ya da cevabın sabit kısmını önbelleğe alıp fiyatı her seferinde yeniden okumak çoğu zaman daha basittir. Önbelleğin katmanları ve geçersiz kılma [RAG'de önbellekleme](./rag-caching) konusunda.

::: warning Tazeliği ölçmeden "gerçek zamanlı" demek
Bir sistemin gerçek zamanlı olduğunu ancak ölçerek söyleyebilirsiniz. Kaynakta bir test kaydını belirli bir anda değiştirin, aynı kaydı sorgulayan bir test sorusunu sürekli çalıştırın ve yeni değerin cevapta ilk göründüğü anı kaydedin. Bu sentetik ölçümü üretim ortamında düzenli aralıklarla tekrarlayın ve yüzdelik dilimlerini tazelik hedefinizle karşılaştırın.
:::

::: danger Araç çağrılarında yetkiyi modele bırakmak
Canlı servisi bir araç olarak modele verdiğinizde, aracın argümanlarını model üretir. Getirilen bir belgenin içine gizlenmiş bir talimat ya da kullanıcının kendisi, modeli `siparis_durumu("SP-99812")` gibi başka bir müşteriye ait bir kimlikle aracı çağırmaya yönlendirebilir. Araç yalnızca verilen kimliğe bakıyorsa, başka birinin sipariş bilgisi cevaba girer. Aracı, müşteri kimliğini modelin argümanından değil kimliği doğrulanmış oturumdan alacak biçimde yazın ve istenen kaydın o müşteriye ait olduğunu servis tarafında kontrol edin. Böylece model ne üretirse üretsin, araç yalnızca kullanıcının görmeye yetkili olduğu kaydı döndürür. Araçları mümkün olduğunca yalnızca okuyan araçlar olarak tasarlayın. Saldırının genel resmi [İstem enjeksiyonu](../15-prompt-engineering/prompt-injection) konusunda.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Gerçek zamanlı RAG | real-time RAG | Hızlı değişen verinin kısa bir süre içinde cevaba yansıdığı RAG. |
| Tazelik | freshness | Kaynaktaki bir değişikliğin cevaplara yansımasına kadar geçen süre. |
| Bayatlık | staleness | Cevabın dayandığı verinin kaynaktaki güncel değerden geride kalması. |
| Hizmet düzeyi hedefi | service level objective (SLO) | Kurum içinde konan ölçülebilir hedef; örneğin p99 tazelik 3 saniye. |
| Hizmet düzeyi anlaşması | service level agreement (SLA) | Bir müşteriye sözleşmeyle verilen hizmet düzeyi sözü. |
| Yakın gerçek zamanlı | near real-time | Yazılan verinin kısa bir gecikmeyle aranabilir olması. |
| Nihai tutarlılık | eventual consistency | Yazılan verinin bir süre sonra bütün okumalarda görünür olması. |
| Zaman damgası | timestamp | Bir değerin hangi ana ait olduğunu gösteren tarih ve saat. |
| Yaşam süresi | time to live (TTL) | Bir önbellek kaydının geçerli sayıldığı süre. |
| Araç | tool | Modelin gerektiğinde çağırabildiği bir fonksiyon ya da servis. |
| Devre kesici | circuit breaker | Art arda hata veren bir servisi bir süre hiç çağırmayan koruma. |

## Özet

::: tip Özet
- Bu sayfadaki "gerçek zamanlı", hızlı cevap değil taze veri demektir: kaynaktaki değişikliğin kısa sürede cevaba yansıması.
- Her veri türü için bir yüzdelik dilim ve bir süreden oluşan tazelik hedefi koyun; açıklamalar ile stok aynı hedefi paylaşmaz.
- İndeks yolunun gecikmesi değişiklik yakalama, kuyruk, gruplama, gömme ve indeks yenilemenin toplamıdır. Elasticsearch varsayılan olarak saniyede bir yeniler (2026); Pinecone nihai tutarlıdır.
- Hedefi indeks yolunun p99 gecikmesinden kısa olan veriyi canlı okuyun: indeks anlamla bulur, canlı servis anahtarla taze değeri getirir.
- Bağlama her değeri zaman damgasıyla koyun; canlı değer alınamadıysa bunu modele açıkça söyleyin. RealTime QA (2022) ve FreshLLMs (2023), eksik bağlamda modellerin eski bilgiye döndüğünü gösterir.
- Önbellek yaşam süresi, verinin tazelik hedefinden uzun olmamalıdır.
- Canlı servisi araç olarak verdiğinizde yetkiyi modelin argümanından değil oturumdan alın.
:::

## Kaynaklar

- [Elasticsearch belgeleri: Near real-time search](https://www.elastic.co/docs/manage-data/data-store/near-real-time-search)
- [Pinecone belgeleri: Check data freshness](https://docs.pinecone.io/guides/index-data/check-data-freshness)
- [Kasai ve arkadaşları (2022): RealTime QA: What's the Answer Right Now? (arXiv)](https://arxiv.org/abs/2207.13332)
- [Vu ve arkadaşları (2023): FreshLLMs: Refreshing Large Language Models with Search Engine Augmentation (arXiv)](https://arxiv.org/abs/2310.03214)
