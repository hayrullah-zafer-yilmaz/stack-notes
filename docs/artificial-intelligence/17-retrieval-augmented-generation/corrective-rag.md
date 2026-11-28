---
title: Düzeltici RAG (Corrective RAG, CRAG)
description: Getirilen belgelerin yanlış olabileceği gerçeği, Yan ve arkadaşlarının CRAG yöntemi (2024), hafif getirme değerlendiricisi, iki eşik ve DOĞRU, YANLIŞ, BELİRSİZ eylemleri, ayrıştır ve yeniden birleştir ile bilgi ayıklama, anahtar sözcüklerle web araması yedeği, Self-CRAG, makalenin sonuçları, ek süre ve sınırları, standart kütüphaneyle eylem seçimi ve şerit ayıklama, web yedeğinde kişisel veri sızıntısı ve güvenilmez kaynaklar.
---

# Düzeltici RAG (Corrective RAG, CRAG)

Bir RAG sistemi, getirdiği belgelerin soruyla ilgili olduğunu varsayar. Bu varsayım yanlışsa model ya ilgisiz belgeden yanlış bir cevap çıkarır ya da belgeyi yok sayıp uydurur. Düzeltici RAG (**Corrective RAG**, kısaca **CRAG**), üretimden önce araya bir değerlendirici koyar: getirilen belgeler yeterince iyi mi, değilse ne yapılmalı? Bu sayfada CRAG'in değerlendiricisini, üç düzeltici eylemini, belgeden yalnızca ilgili cümleleri ayıklama yöntemini ve web araması yedeğinin getirdiği güvenlik sorunlarını göreceksiniz.

::: info Bu konuda
- Getirme yanlış olduğunda ne olur?
- CRAG: değerlendirici ve üç eylem
- Python ile eylem seçmek
- Bilgi ayıklama: ayrıştır ve yeniden birleştir
- Web araması yedeği
- Sonuçlar, maliyet ve sınırlar
- Güvenlik: web yedeğinin iki yüzü
:::

## Getirme yanlış olduğunda ne olur?

[Basit RAG](./naive-rag) hattında getirici her soruda ilk k parçayı döndürür ve bu parçalar ne olursa olsun prompt'a girer. İlgili bir parça yoksa bile ilk k sonuç yine "en yakın" parçalardır; getirici "bulamadım" demez. Bu parçalar modele cevap için kanıt olarak sunulduğunda üç kötü sonuç çıkabilir: model ilgisiz bir parçadaki yanlış bilgiyi cevaba taşır, bağlamın yetersiz olduğunu fark etmeden uydurur ya da bağlamı tamamen yok sayar. Getirilen bağlamın ilgisini ölçmek [Bağlam ilgisi](./context-relevance) sayfasında anlatılıyor; CRAG bu ölçümü değerlendirme için değil, çalışma anında karar vermek için kullanır.

[RAG'de yeniden sıralama](./reranking) bu sorunu yalnızca yarı yarıya çözer. Yeniden sıralayıcı adayları sıraya koyar, ama adayların **hiçbiri** iyi değilse en iyisini yine en üste koyar. Eksik olan şey, "elimdeki en iyi parça bile yeterince iyi değil" diyebilen bir karardır.

::: tip Akılda tutun
Getirici her zaman bir şey döndürür. "Getirilen parçalar soruyu cevaplamaya yetiyor mu?" sorusunu sormadan üretime geçen bir RAG sistemi, yanlış getirmeyi yanlış cevaba çevirir.
:::

## CRAG: değerlendirici ve üç eylem

CRAG, Yan, Gu, Zhu ve Ling'in Ocak 2024'te arXiv'de yayımladığı (Ekim 2024'te güncellenen) "Corrective Retrieval Augmented Generation" makalesinde önerildi. Yöntemin merkezinde hafif bir getirme değerlendiricisi (**retrieval evaluator**) vardır. Makalede bu, 0,77 milyar parametreli T5-large modelinin ince ayarlı halidir. İstemle çalıştırılan bir LLM değil, bu iş için eğitilmiş küçük bir modeldir. Değerlendirici her (soru, belge) çiftini ayrı ayrı puanlar ve -1 ile 1 arasında bir ilgi puanı verir; makalede soru başına yaklaşık 10 belge puanlandı.

Puanlar iki eşikle karşılaştırılır ve sonuç üç eylemden birini seçer:

- **DOĞRU (Correct):** En az bir belgenin puanı üst eşiği geçer. Getirilen belgeler kullanılır, ama önce aşağıda anlatılan ayıklamadan geçirilir.
- **YANLIŞ (Incorrect):** Bütün belgelerin puanı alt eşiğin altındadır. Getirilen belgeler atılır ve web aramasıyla yeni bilgi aranır.
- **BELİRSİZ (Ambiguous):** Arada kalan her durum. Ayıklanmış belgeler ile web aramasının sonucu birlikte kullanılır.

<RagCorrectiveRagFlowDiagram />

Eşikler veri kümesine göre seçildi. Örneğin PopQA için üst eşik 0,59, alt eşik -0,99; PubHealth ve ARC-Challenge için 0,5 ve -0,91; Biography için 0,95 ve -0,91 kullanıldı. Bu da kendi sisteminizde eşikleri kendi verinizle ayarlamanız gerektiği anlamına gelir.

Bu yapı, [Modüler RAG](./modular-rag) diliyle söylersek, getirme sonrasına eklenen bir değerlendirme modülü ile ona bağlı koşullu bir akıştır.

## Python ile eylem seçmek

Aşağıdaki kod üç soru için eylemi seçiyor. Değerlendiricinin puanları bir modelden gelmiyor, **elle yazıldı**. Eşikler de örnek için seçilmiş yuvarlak sayılardır; makalenin eşikleri yukarıda.

```python
UST_ESIK, ALT_ESIK = 0.5, -0.5  # makale eşikleri veri kümesine göre seçti

# Değerlendiricinin (sorgu, belge) puanları -1 ile 1 arasında. Bir modelden
# gelmiyor, ELLE YAZILDI.
PUANLAR = {
    "Hastalık izninde rapor zorunlu mu?":      [0.82, -0.10, -0.70],
    "2026 resmi tatilleri hangi günler?":      [-0.81, -0.93, -0.66],
    "Yarım gün izin bakiyeden nasıl düşülür?": [0.31, -0.20, 0.12],
}


def eylem_sec(puanlar):
    if any(p > UST_ESIK for p in puanlar):
        return "DOĞRU"        # en az bir belge açıkça ilgili
    if all(p < ALT_ESIK for p in puanlar):
        return "YANLIŞ"       # bütün belgeler açıkça ilgisiz
    return "BELİRSİZ"         # arada kalan her durum


ISLEM = {
    "DOĞRU": "getirilen belgeleri ayıkla, onlarla cevapla",
    "YANLIŞ": "belgeleri at, web'de ara, sonucu ayıkla",
    "BELİRSİZ": "ayıklanmış belgeleri ve web sonucunu birlikte kullan",
}

for sorgu, puanlar in PUANLAR.items():
    eylem = eylem_sec(puanlar)
    print(f"{eylem:8} {puanlar}  {sorgu}")
    print(f"         -> {ISLEM[eylem]}")
```

```text
DOĞRU    [0.82, -0.1, -0.7]  Hastalık izninde rapor zorunlu mu?
         -> getirilen belgeleri ayıkla, onlarla cevapla
YANLIŞ   [-0.81, -0.93, -0.66]  2026 resmi tatilleri hangi günler?
         -> belgeleri at, web'de ara, sonucu ayıkla
BELİRSİZ [0.31, -0.2, 0.12]  Yarım gün izin bakiyeden nasıl düşülür?
         -> ayıklanmış belgeleri ve web sonucunu birlikte kullan
```

`any` listede en az bir eleman koşulu sağlıyorsa, `all` bütün elemanlar sağlıyorsa `True` döndürür. Kuralın asimetrisine dikkat edin: DOĞRU için **tek** bir iyi belge yeter, YANLIŞ için **bütün** belgelerin kötü olması gerekir. Üçüncü soruda hiçbir belge açıkça iyi ya da açıkça kötü değil; CRAG bu belirsizliği iki kaynaktan birden bilgi toplayarak karşılar.

## Bilgi ayıklama: ayrıştır ve yeniden birleştir

DOĞRU eylemi bile belgeleri olduğu gibi kullanmaz. İlgili bir belgenin de çoğu cümlesi soruyla ilgisizdir ve bu cümleler bağlamda gürültü olur. CRAG bu yüzden "ayrıştır, sonra yeniden birleştir" (**decompose-then-recompose**) adını verdiği bir ayıklama yapar:

1. **Ayrıştır:** Belge küçük şeritlere (**strips**) bölünür. Makalede bir ya da iki cümle bir şerit oluşturur.
2. **Puanla ve ele:** Her şerit değerlendiriciyle puanlanır ve eşiğin altındakiler atılır. Makalenin ayarlarında eleme eşiği -0,5, tutulan en fazla şerit sayısı 5'tir.
3. **Yeniden birleştir:** Kalan şeritler belgedeki sırasıyla yan yana konur ve iç bilgi (**internal knowledge**) olarak üreticiye verilir.

Aşağıdaki kod bunu bir belgeye uyguluyor. `serit_puani` gerçek değerlendirici değil, sorgu sözcüklerinin şeritte geçme oranını hesaplayan **sahte** bir puanlayıcıdır. Bu yüzden puanları -1 ile 1 değil, 0 ile 1 arasındadır ve eşiği de buna göre seçtik.

```python
import re

sorgu = "Hastalık izninde rapor kaç gün içinde teslim edilir?"
belge = ("İzin türleri yıllık, hastalık ve mazeret iznidir. Yıllık izin portaldan "
         "talep edilir. Hastalık izninde doktor raporu zorunludur. Rapor, İK "
         "sorumlusuna üç iş günü içinde teslim edilir. Mazeret izni yılda en çok "
         "beş gündür. Ofis mutfağı her cuma temizlenir.")


def sozcukler(metin):
    return set(re.findall(r"\w+", metin.lower()))


def serit_puani(serit):
    """SAHTE değerlendirici: sorgu sözcüklerinin şeritte geçme oranı.
    CRAG'de bu puanı ince ayarlı değerlendirici model verir."""
    s = sozcukler(sorgu)
    return len(s & sozcukler(serit)) / len(s)


# 1. Ayrıştır: belgeyi cümle şeritlerine böl.
seritler = re.split(r"(?<=\.)\s+", belge)

# 2. Puanla ve ele: eşiğin altındakileri at, en iyi k taneyi tut.
ESIK, K = 0.2, 2
puanli = [(i, s, serit_puani(s)) for i, s in enumerate(seritler)]
for i, s, p in puanli:
    print(f"{p:.2f} {'TUT' if p >= ESIK else 'at '}  {s}")
tutulan = sorted([x for x in puanli if x[2] >= ESIK], key=lambda x: -x[2])[:K]

# 3. Yeniden birleştir: tutulan şeritleri belgedeki sırasıyla yan yana koy.
bilgi = " ".join(s for i, s, p in sorted(tutulan))
print("\nbağlama giren:", bilgi)
print(f"karakter: {len(belge)} -> {len(bilgi)}")
```

```text
0.12 at   İzin türleri yıllık, hastalık ve mazeret iznidir.
0.12 at   Yıllık izin portaldan talep edilir.
0.25 TUT  Hastalık izninde doktor raporu zorunludur.
0.50 TUT  Rapor, İK sorumlusuna üç iş günü içinde teslim edilir.
0.00 at   Mazeret izni yılda en çok beş gündür.
0.00 at   Ofis mutfağı her cuma temizlenir.

bağlama giren: Hastalık izninde doktor raporu zorunludur. Rapor, İK sorumlusuna üç iş günü içinde teslim edilir.
karakter: 255 -> 97
```

Satır satır bakalım:

- `re.split(r"(?<=\.)\s+", belge)` metni, bir noktadan hemen sonra gelen boşluklardan böler. `(?<=\.)` "solunda nokta olan yer" demektir ve noktanın kendisini tüketmez, bu yüzden her şerit kendi noktasıyla kalır. Türkçe cümle sınırının daha zor durumları [Cümle tabanlı parçalama](./sentence-based-chunking) sayfasında.
- Sorgunun sekiz sözcüğü var. Dördüncü şerit bunlardan dördünü (rapor, içinde, teslim, edilir) içeriyor ve 0,50 alıyor. Birinci şerit yalnızca "hastalık" sözcüğünü paylaşıyor ve 0,125 alıyor; ekranda yuvarlanmış hali görünüyor.
- `sorted(tutulan)` demetleri ilk elemanlarına, yani belgedeki sıra numaralarına göre diziyor. Böylece tutulan şeritler puan sırasıyla değil, belgedeki doğal sırasıyla birleşiyor ve metin okunur kalıyor.
- Bağlama giren metin 255 karakterden 97 karaktere indi ve cevap için gereken iki bilgi de içinde.

<RagCorrectiveRagStripsDiagram />

Bu, [Getirilen bağlamı sıkıştırma](./retrieval-compression) sayfasındaki "seçerek sıkıştırma" fikrinin cümle düzeyindeki bir halidir. Farkı, aynı değerlendiricinin hem belgeleri hem şeritleri puanlamasıdır.

::: tip Akılda tutun
CRAG belgeyi olduğu gibi kullanmaz. Belgeyi şeritlere böler, ilgisiz şeritleri atar ve kalanları belgedeki sırasıyla birleştirir. Böylece bağlama giren gürültü azalır.
:::

## Web araması yedeği

YANLIŞ eyleminde getirilen belgeler atılır ve bilgi başka bir kaynaktan aranır. CRAG'de bu kaynak web'dir. Makaledeki adımlar şöyledir: ChatGPT (GPT-3.5 Turbo) soruyu en fazla üç anahtar sözcükten oluşan bir arama sorgusuna çevirir; Google Search API ile ilk 5 adres alınır ve Wikipedia sayfaları tercih edilir; gelen sayfalar da aynı ayıklamadan geçirilerek dış bilgi (**external knowledge**) elde edilir. Sorguyu yeniden yazmanın genel hali [Sorguyu yeniden yazma](./query-rewriting) sayfasında.

Web'e gitmek, yerel koleksiyonun kapsamadığı soruları kurtarabilir. Ama kurum içi bir sistemde bu yedek iki yeni soruyu da beraberinde getirir: dışarıya hangi bilgi gidiyor ve dışarıdan gelen metne ne kadar güvenilebilir? Bu sorulara aşağıdaki güvenlik bölümünde döneceğiz.

## Sonuçlar, maliyet ve sınırlar

Makale CRAG'i dört veri kümesinde denedi: kısa cevaplı PopQA, uzun biyografi üretimi isteyen Biography, doğru/yanlış sınıflandırması isteyen PubHealth ve çoktan seçmeli ARC-Challenge. Biography'de ölçü FactScore'dur (üretilen biyografideki bilgilerin ne kadarının bir bilgi kaynağıyla desteklendiği); ötekilerde doğruluktur.

CRAG, mevcut bir RAG yöntemine takılabilen bir eklenti olarak tasarlandı. Makale bunu iki temel yöntemle denedi: standart RAG'e eklenince CRAG, [Self-RAG](./self-rag)'e eklenince Self-CRAG adını aldı. Aşağıdaki sayılar, üretici olarak Self-RAG ekibinin eğittiği SelfRAG-LLaMA2-7b modelinin kullanıldığı satırdır:

| Veri kümesi (ölçü) | RAG | CRAG | Self-RAG | Self-CRAG |
| --- | --- | --- | --- | --- |
| PopQA (doğruluk) | 52,8 | 59,8 | 54,9 | 61,8 |
| Biography (FactScore) | 59,2 | 74,1 | 81,2 | 86,2 |
| PubHealth (doğruluk) | 39,0 | 75,6 | 72,4 | 74,8 |
| ARC-Challenge (doğruluk) | 53,2 | 68,6 | 67,3 | 67,2 |

CRAG her veri kümesinde standart RAG'i geçti. Self-CRAG, Self-RAG'i dört veri kümesinin üçünde geçti; ARC-Challenge'da 67,2 ile 67,3 arasında neredeyse aynı kaldı.

Değerlendiricinin kendisi de ölçüldü. PopQA'da ince ayarlı T5 değerlendiricisi getirme kalitesini %84,3 doğrulukla sınıflandırdı. Aynı işi prompt'la yapan ChatGPT %58,0, düşünce zinciriyle %62,4, birkaç örnekle (**few-shot**) %64,7 doğruluğa ulaştı. Küçük ama bu işe özel eğitilmiş bir model, büyük bir genel modeli bu görevde geçti.

Ek maliyet konusunda yazarlar, PopQA'da örnek başına sürenin standart RAG'de 0,363 saniye, CRAG'de 0,512 saniye olduğunu ölçtü. Bu sayı, değerlendiricinin ve ayıklamanın maliyetini gösterir; web aramasına giden sorularda ağ gecikmesi buna eklenir.

Yazarların belirttiği ana sınır, ayrı ve ince ayarlı bir değerlendiriciye ihtiyaç duyulmasıdır. Değerlendiricinin eğitim verisi PopQA'dan üretildi; başka bir alanda, örneğin Türkçe şirket belgelerinde, aynı modelin aynı başarıyı göstereceği garanti değildir.

::: warning Değerlendiriciyi kendi alanınızda ölçün
CRAG'in kazancı tamamen değerlendiricinin doğruluğuna bağlıdır. İlgili bir belgeyi "ilgisiz" diye işaretleyen bir değerlendirici, doğru cevabı atar ve sistemi web'e gönderir. Kendi sorularınızdan bir örnek alıp her (soru, belge) çiftini elle etiketleyin ve değerlendiricinin bu etiketlerle ne kadar uyuştuğunu ölçün. Eşikleri de bu etiketli veriyle seçin; makalenin eşiklerinin veri kümesine göre değiştiğini yukarıda gördünüz.
:::

## Güvenlik: web yedeğinin iki yüzü

::: danger Web sorgusu kurum içi bilgiyi dışarı taşır
YANLIŞ eyleminde üretilen arama sorgusu, bir arama motorunun sunucusuna gider. Sorgu kullanıcının sorusundan türetildiği için içinde bir çalışanın adı, kimlik numarası, bir müşteri adı ya da açıklanmamış bir proje adı olabilir. LLM'den "yalnızca anahtar sözcük üret" istemek yetmez; model kişisel bilgiyi sorguya kopyalayabilir. Dışarı gidecek sorguyu kodla denetleyin, gizlilik düzeyi yüksek koleksiyonlarda ise web yedeğini tamamen kapatın ve YANLIŞ durumunda "belgelerde bulamadım" deyin. Kod denetimi işe yarar, çünkü modelin ne ürettiğinden bağımsız olarak, tanımladığınız kalıplara uyan bilgi hiçbir zaman ağ isteğine girmez.
:::

Aşağıdaki kod bu denetimi ve web sonuçları için bir alan adı izin listesini gösteriyor. `YENIDEN_YAZIM` gerçek bir LLM değil, **elle yazılmış** ve bilerek kimlik numarasını da taşıyan sahte bir yeniden yazımdır. Arama motorundan dönmüş gibi gösterilen adresler de elle yazıldı.

```python
import re
from urllib.parse import urlparse

IZINLI_ALANLAR = {"www.resmigazete.gov.tr", "www.mevzuat.gov.tr"}

# SAHTE yeniden yazıcı: gerçekte bir LLM soruyu anahtar sözcüklere çevirir.
# Bu yeniden yazım ELLE YAZILDI ve bilerek kimlik numarasını da taşıyor.
YENIDEN_YAZIM = {
    "12345678901 numaralı çalışan için 2026 resmi tatilleri hangi günler?":
        "12345678901 resmi tatil 2026",
}


def disari_gidecek_sorgu(sorgu, en_fazla=3):
    sorgu = re.sub(r"\b\d{11}\b", " ", sorgu)   # 11 haneli kimlik numaraları
    sorgu = re.sub(r"\S+@\S+", " ", sorgu)      # e-posta adresleri
    return " ".join(sorgu.split()[:en_fazla])


def izinli_sonuclar(adresler):
    return [a for a in adresler if urlparse(a).hostname in IZINLI_ALANLAR]


soru = "12345678901 numaralı çalışan için 2026 resmi tatilleri hangi günler?"
taslak = YENIDEN_YAZIM[soru]
print("modelin önerdiği sorgu:", taslak)
print("dışarı giden sorgu   :", disari_gidecek_sorgu(taslak))

# Arama motorundan dönmüş gibi yapılan adresler: ELLE YAZILDI.
donen = ["https://www.resmigazete.gov.tr/ornek-sayfa",
         "https://tatil-rehberi.example.com/2026",
         "https://www.mevzuat.gov.tr/ornek-sayfa"]
for adres in izinli_sonuclar(donen):
    print("kullanılacak:", adres)
```

```text
modelin önerdiği sorgu: 12345678901 resmi tatil 2026
dışarı giden sorgu   : resmi tatil 2026
kullanılacak: https://www.resmigazete.gov.tr/ornek-sayfa
kullanılacak: https://www.mevzuat.gov.tr/ornek-sayfa
```

`\b\d{11}\b` sözcük sınırları arasındaki 11 haneli sayıları, `\S+@\S+` ise boşluk içermeyen ve `@` taşıyan dizileri bulur. İki kalıp da bilinçli olarak geniş tutuldu: 11 haneli her sayıyı atmak, gerçek bir kimlik numarasını kaçırmaktan iyidir. `urlparse(a).hostname` adresin alan adı kısmını verir ve yalnızca izin listesindeki alanlardan gelen sayfalar kullanılır. Gerçek bir sistemde kalıp listesi daha uzundur (telefon numaraları, IBAN, müşteri kodları) ve kişisel veri tespiti için ayrı bir araç kullanılabilir.

::: danger Web'den gelen metin hem yanlış hem zararlı olabilir
Web araması, koleksiyonunuza hiç girmemiş ve kimsenin denetlemediği metni bağlama sokar. Bu metin yanlış olabilir ve cevap bunu sizin sisteminizin bilgisi gibi sunar. Daha kötüsü, sayfaya gizlenmiş bir talimat dolaylı istem enjeksiyonuyla modeli yönlendirebilir; bkz. [İstem enjeksiyonu](../15-prompt-engineering/prompt-injection). Web sonuçlarını yukarıdaki gibi güvendiğiniz alan adlarıyla sınırlayın, web'den gelen bilgiyi cevapta ayrı ve kaynağıyla birlikte gösterin ve web'den gelen metni okuyan bir oturumda yan etkili araçları kapatın ([Ajan tabanlı RAG](./agentic-rag) sayfasındaki politika kapısı). İzin listesi işe yarar, çünkü saldırganın kontrol ettiği bir sayfa, listede değilse hiçbir zaman bağlama giremez.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Düzeltici RAG | corrective RAG (CRAG) | Getirilen belgeleri değerlendirip gerekirse düzelten ya da başka kaynağa giden RAG. |
| Getirme değerlendiricisi | retrieval evaluator | Her (soru, belge) çiftine ilgi puanı veren hafif model. |
| Üst eşik, alt eşik | upper / lower threshold | DOĞRU, YANLIŞ ve BELİRSİZ eylemlerini ayıran iki puan sınırı. |
| Şerit | strip | Belgenin bir ya da iki cümlelik parçası. |
| Ayrıştır ve yeniden birleştir | decompose-then-recompose | Belgeyi şeritlere bölüp ilgisizleri atarak kalanları sırasıyla birleştirme. |
| İç bilgi | internal knowledge | Yerel koleksiyondan gelen ve ayıklanmış bilgi. |
| Dış bilgi | external knowledge | Web aramasından gelen ve ayıklanmış bilgi. |
| İzin listesi | allowlist | Kullanılmasına izin verilen alan adlarının listesi. |

## Özet

::: tip Özet
- Getirici her zaman bir şey döndürür; CRAG, bu sonuçların yeterince iyi olup olmadığını üretimden önce sorar.
- Yan ve arkadaşlarının (2024) yönteminde ince ayarlı bir T5-large değerlendiricisi her belgeye -1 ile 1 arasında puan verir. Biri üst eşiği geçerse DOĞRU, hepsi alt eşiğin altındaysa YANLIŞ, aksi halde BELİRSİZ eylemi seçilir.
- DOĞRU'da belgeler ayıklanır, YANLIŞ'ta atılıp web'de aranır, BELİRSİZ'de ikisi birlikte kullanılır.
- Ayıklama, belgeyi şeritlere bölüp ilgisiz şeritleri atar ve kalanları belgedeki sırasıyla birleştirir.
- SelfRAG-LLaMA2-7b ile CRAG, standart RAG'i dört veri kümesinde de geçti (PopQA'da 52,8'den 59,8'e). Değerlendirici PopQA'da %84,3 doğrulukla ChatGPT'yi geçti; ek süre örnek başına 0,363 saniyeden 0,512 saniyeye çıktı.
- Değerlendiriciyi ve eşikleri kendi verinizle ölçün. Web yedeğinde dışarı giden sorguyu kodla temizleyin, sonuçları izin listesiyle sınırlayın ve gizli koleksiyonlarda yedeği kapatın.
:::

## Kaynaklar

- [Yan, Gu, Zhu ve Ling (2024): Corrective Retrieval Augmented Generation (arXiv)](https://arxiv.org/abs/2401.15884)
- [CRAG makalesinin HTML sürümü (arXiv)](https://arxiv.org/html/2401.15884v3)
- [Asai ve arkadaşları (2024): Self-RAG (ICLR 2024)](https://proceedings.iclr.cc/paper_files/paper/2024/hash/25f7be9694d7b32d5cc670927b8091e1-Abstract-Conference.html)
