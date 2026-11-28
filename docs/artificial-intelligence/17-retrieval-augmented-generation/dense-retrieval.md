---
title: "RAG'de yoğun getirme (Dense Retrieval)"
description: Yoğun getirmenin RAG hattındaki yeri ve ayarları, parça düzeyinde getirme, ilk k değerini bağlam penceresi ve token bütçesiyle seçmek, k artınca cevabın neden aynı oranda iyileşmediği (Lewis ve arkadaşları 2020, Liu ve arkadaşları 2023, Anthropic 2024), benzerlik eşiği ve "iyi sonuç yok" durumu, kodlarda, adlarda ve kapsam dışı sorularda tipik hatalar, etkisini cevap düzeyinde ölçmek, tuzaklar ve bilgi tabanı zehirleme.
---

# RAG'de yoğun getirme (Dense Retrieval)

Bir RAG sisteminde yoğun getirme çoğu zaman ilk kurulan getiricidir: parçalar vektöre çevrilir, soru da vektöre çevrilir ve soruya en yakın parçalar modele verilir. Yöntemin kendisi Bölüm 16'da anlatıldı. Bu sayfa, aynı yöntemi bir RAG hattının içine koyduğunuzda karşınıza çıkan soruları ele alıyor: kaç parça getirilmeli, bağlama ne kadarı sığar, hiçbir parça iyi değilse ne yapılır ve getirmedeki bir değişikliğin cevabı gerçekten iyileştirip iyileştirmediği nasıl anlaşılır?

::: info Bu konuda
- Kısa hatırlatma: yoğun getirme nedir?
- Hattaki yeri ve dört ayar
- Parça düzeyinde getirme
- İlk k ve token bütçesi
- Benzerlik eşiği ve "iyi sonuç yok" durumu
- Yoğun getirmenin RAG'de takıldığı sorular
- Etkisini cevap düzeyinde ölçmek
- Tuzaklar ve güvenlik
:::

## Kısa hatırlatma

Yoğun getirme (**dense retrieval**), sorguyu ve belgeleri bir gömme modeliyle birkaç yüz ya da birkaç bin boyutlu vektörlere çevirir ve sorgu vektörüne en yakın belge vektörlerini döndürür. Belgeler indeksleme sırasında bir kez kodlanır; sorgu anında yalnızca soru kodlanır. Eş anlamlıları ve farklı ifade edilmiş soruları yakalar, ama ürün kodları, adlar ve nadir terimlerde zorlanabilir. Eğitimi, DPR'nin sonuçları ve BEIR'in alan dışı bulguları [Yoğun getirme](../16-embeddings-and-vector-databases/dense-retrieval) konusunda; anlamla getirmenin fikri ve sınırları [Anlamsal getirme](./semantic-retrieval) konusunda anlatılıyor. Sorunun ve parçaların vektöre nasıl çevrildiği [Sorgu gömme](./query-embedding) ve [Belge gömme](./document-embedding) konularında.

RAG bu yöntemle doğdu. RAG'i tanıtan makale (Lewis ve arkadaşları, NeurIPS 2020), DPR'nin çift kodlayıcı yapısını kullandı: soru ve belge için ayrı BERT-base kodlayıcılar. Her Wikipedia makalesi 100 sözcüklük, örtüşmeyen parçalara bölündü ve toplam 21 milyon parça indekslendi. Yani ilk RAG sistemi bile belgeleri değil, parçaları getiriyordu.

## Hattaki yeri: dört ayar

Yoğun getirme bir RAG hattında tek bir fonksiyon çağrısı gibi görünür: `getir(soru, k)`. Ama bu çağrının etrafında, cevabın kalitesini doğrudan değiştiren dört karar vardır.

<RagDenseRetrievalKnobsDiagram />

1. **Birim:** İndekse ne yazıldı: bütün belgeler mi, parçalar mı? RAG'de neredeyse her zaman parçalar.
2. **İlk k (top-k):** İndeksten kaç parça istenecek?
3. **Eşik:** Benzerliği belli bir değerin altında kalan parçalar atılacak mı?
4. **Token bütçesi:** Kalan parçalardan kaç tanesi prompt'a sığacak?

Bunlara bir de üst veri filtresi eklenir: kullanıcının görme yetkisi olmayan ya da eskimiş parçalar aramadan önce elenir ([RAG'de üst veri filtreleme](./metadata-filtering)). Bu sayfa ilk dört karara odaklanıyor. Getirilen parçaların sıralanması ve birleştirilmesi [Bağlamı birleştirme](./context-assembly) konusunda.

## Parça düzeyinde getirme

RAG'de indeksin birimi parçadır (**chunk**). Bir izin politikası belgesi on parçaya bölünmüşse, indekste on ayrı vektör vardır ve getirici bunlardan herhangi birini ya da birkaçını döndürebilir. Bunun üç nedeni vardır: gömme modellerinin girdi sınırı vardır ve uzun metni keser; uzun bir belgenin tek vektörü birçok konunun ortalaması olur ve hiçbirine tam benzemez; bağlama bütün belge yerine yalnızca ilgili parçayı koymak token tasarrufu sağlar. Parçalamanın kendisi [Belgeyi parçalama](./document-chunking) ve [Parça boyutu](./chunk-size), bütün belgeyi getirmekle farkı [Belge getirme](./document-retrieval) konusunda anlatılıyor.

Bu sayfanın ve sonraki birkaç sayfanın örnekleri aynı küçük koleksiyonu kullanıyor: bir şirketin iç bilgi tabanından on iki parça. Her parçanın kimliği `belge#sıra` biçiminde; `izin#1` ile `izin#3` aynı belgenin parçaları.

Gerçek bir gömme modeli standart kütüphaneyle çalıştırılamaz. Bu yüzden kod, elle yazılmış **sahte** bir gömme kullanıyor. Sekiz kavram ekseni var (izin, para, seyahat, bilgi teknolojisi, parola, çalışma düzeni, eğitim, ekip). `kavramlar` sözlüğü bir sözcük başını bir eksene bağlıyor: "tatil" ve "izin" aynı eksene, "fatura" ve "harcırah" başka bir aynı eksene gidiyor. Bir sözcük bu başlardan biriyle başlıyorsa o eksene 1 eklenir, sonra vektör birim uzunluğa getirilir. Gerçek bir modelin eğitimle öğrendiği "eş anlamlılar yakın olsun" bilgisini burada biz elle yazıyoruz.

```python
import math
import re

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

# SAHTE gömme: her sözcüğü elle yazılmış bir kavram eksenine bağlar.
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


def tr_kucuk(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


def sozcukler(metin):
    return re.findall(r"\w+", tr_kucuk(metin))


def sahte_gomme(metin):
    v = [0.0] * len(eksenler)
    for s in sozcukler(metin):
        for kok, eksen in kavramlar.items():
            if s.startswith(kok):
                v[eksenler.index(eksen)] += 1.0
    boy = math.sqrt(sum(x * x for x in v))
    return [x / boy for x in v] if boy else v


parca_vektorleri = {k: sahte_gomme(m) for k, m in parcalar.items()}


def yogun_getir(sorgu, k=3):
    q = sahte_gomme(sorgu)
    puanlar = [(sum(a * b for a, b in zip(q, v)), kimlik) for kimlik, v in parca_vektorleri.items()]
    puanlar.sort(key=lambda x: (-x[0], x[1]))
    return [(kimlik, round(p, 3)) for p, kimlik in puanlar[:k] if p > 0]


for soru in ["Üç yıllık çalışanım, tatil hakkım kaç gün?", "E-4021 hatası ne anlama geliyor?",
             "Selin Aydın kimdir?", "Otopark ücreti ne kadar?"]:
    print(f"{soru:43} {yogun_getir(soru)}")
```

```text
Üç yıllık çalışanım, tatil hakkım kaç gün?  [('izin#1', 0.949), ('izin#2', 0.949), ('izin#3', 0.632)]
E-4021 hatası ne anlama geliyor?            [('vpn#1', 1.0), ('vpn#2', 0.447)]
Selin Aydın kimdir?                         []
Otopark ücreti ne kadar?                    [('egitim#1', 0.832), ('seyahat#2', 0.707), ('seyahat#1', 0.447)]
```

`tr_kucuk`, Türkçe "İ" ve "I" harflerini doğru küçültür; Python'un `lower()` metodu bu iki harfi yanlış çevirir ([Tam metin araması](../16-embeddings-and-vector-databases/full-text-search)). `parca_vektorleri` bütün parçaları bir kez kodluyor; bu, indekslemenin karşılığı. `yogun_getir` yalnızca soruyu kodluyor, her parçayla nokta çarpımını alıyor, puanı büyükten küçüğe sıralıyor ve puanı sıfırdan büyük ilk k parçayı döndürüyor. Vektörler birim uzunlukta olduğu için nokta çarpımı kosinüs benzerliğine eşittir.

Dört sonuç, RAG'deki dört tipik durumu gösteriyor:

1. **"tatil"** sözcüğü hiçbir parçada geçmiyor, ama izin parçaları birinci geldi. Yoğun getirmenin asıl gücü budur. Üç parçanın üçü de aynı belgeden geldi; aynı belgenin parçalarının bağlamı doldurması RAG'de sık görülür.
2. **"E-4021"** sorusunda iki parça geldi, ama **yanlış olan önde**. Sahte gömme kodu tanımıyor, yalnızca "hata" sözcüğünü görüyor. Gerçek modeller de birbirine benzeyen kodları ayırt etmekte zorlanabilir.
3. **"Selin Aydın"** sorusu hiçbir sonuç getirmedi; ad, hiçbir kavram eksenine bağlı değil. Gerçek bir model boş liste döndürmez, ama adı iyi temsil etmediği için ilgisiz parçaları getirebilir.
4. **"Otopark ücreti"** bilgi tabanında yok. Yine de üç parça geldi ve birincisinin puanı 0,832. Getirici "bu soru kapsam dışı" demiyor; yalnızca en az ilgisiz parçaları sıralıyor.

::: tip Akılda tutun
RAG'de yoğun getirme parça döndürür, belge değil. Aynı belgenin parçaları bağlamı doldurabilir ve getirici, kapsam dışı bir soruda bile parça döndürür.
:::

## İlk k ve token bütçesi

İlk k (**top-k**), getiriciden istenen parça sayısıdır. RAG'de bu sayının üst sınırını bağlam penceresi (**context window**) belirler: modelin bir istekte okuyabileceği token sayısı. Parçalar bu pencereyi başka şeylerle paylaşır: sistem talimatı, sohbet geçmişi, soru ve modelin cevabı için ayrılan pay. Bağlam penceresinin kendisi [Bağlam uzunluğu](../10-large-language-models/context-length) konusunda.

<RagDenseRetrievalBudgetDiagram />

Aşağıdaki kod, 8.192 token'lık bir pencere için kaç parçanın sığacağını hesaplıyor. Sayılar **varsayımsal**: sistem talimatı 400, sohbet geçmişi 1.200, soru 60 token ve cevap için 1.000 token ayrılıyor. Her parçanın yanına kaynak kimliği ve ayraçlar da eklendiği için parça başına 20 token ek yük var.

```python
pencere = 8192
sabit_kisimlar = {"sistem talimatı": 400, "sohbet geçmişi": 1200, "soru": 60, "cevap payı": 1000}
parca_ek_yuku = 20

kalan = pencere - sum(sabit_kisimlar.values())
print("parçalara kalan:", kalan, "token")
for parca_boyutu in [256, 512, 1024]:
    en_fazla_k = kalan // (parca_boyutu + parca_ek_yuku)
    print(f"parça {parca_boyutu:4} token → en fazla k = {en_fazla_k}")
```

```text
parçalara kalan: 5532 token
parça  256 token → en fazla k = 20
parça  512 token → en fazla k = 10
parça 1024 token → en fazla k = 5
```

`//` tam sayı bölmesidir: 5.532 token'a 532 token'lık (512 + 20) parçadan 10 tane sığar. Parça boyutu ile k birbirine bağlıdır: parçaları iki katına çıkarmak, sığan parça sayısını yarıya indirir. Bu yüzden k'yi parça boyutundan bağımsız seçemezsiniz. Parça boyutunun getirme kalitesine etkisi [Parça boyutu](./chunk-size) konusunda.

Pencerenin sığdırabildiği k, kullanılması gereken k değildir. Bunun üç nedeni vardır.

**Daha çok parça, her zaman daha iyi cevap demek değildir.** Liu ve arkadaşlarının "Lost in the Middle" çalışması (TACL, 2023) NaturalQuestions-Open üzerinde getirilen belge sayısını artırdı. Yazarlara göre okuyucu modelin başarısı, getiricinin duyarlılığından çok önce yataylaştı: 20 yerine 50 belge vermek GPT-3.5-Turbo'da yaklaşık 1,5, Claude-1.3'te yaklaşık 1 puanlık iyileşme getirdi. Aynı çalışma, modellerin bağlamın ortasındaki bilgiyi baştaki ve sondakine göre daha az kullandığını gösterdi; bu konu [Ortada kaybolma sorunu](./lost-in-the-middle) sayfasında.

**Doğru k modele ve göreve göre değişir.** Lewis ve arkadaşları (2020) eğitimde k = 5 ve k = 10'u denedi ve test anındaki k'yi geliştirme verisiyle seçti. Makaleye göre test anında daha çok belge getirmek RAG-Sequence modelinin açık alan soru-cevap sonuçlarını düzenli olarak iyileştirdi, RAG-Token modelinde ise başarı 10 belgede en yüksek noktasına ulaştı. Anthropic'in "Introducing Contextual Retrieval" yazısında (Eylül 2024) denenen 5, 10 ve 20 parça arasında en iyi sonucu 20 parça verdi; yazı, fazla bilginin modelin dikkatini dağıtabileceğini ve sayının kendi kullanım durumunuzda denenmesi gerektiğini de ekler.

**Her parça para ve süredir.** Prompt'taki her token ücretlendirilir ve ilk token'ın gelme süresini uzatır. Aynı kalite 5 parçayla elde ediliyorsa 20 parça göndermek israftır.

Pratik bir yol şudur: getiriciden yeniden sıralama için daha geniş bir aday kümesi (örneğin 20 ile 50 arası) isteyin, bağlama ise ölçerek seçtiğiniz daha küçük bir sayı (örneğin 5 ile 10 arası) koyun. Bu iki sayının ayrımı [RAG'de yeniden sıralama](./reranking) konusunda.

::: tip Akılda tutun
k'nin üst sınırını bağlam penceresi ve parça boyutu belirler. Asıl değeri ise ölçüm belirler: duyarlılık artmaya devam etse bile cevap kalitesi çok daha erken yataylaşabilir.
:::

::: info Getirmeye gerçekten ihtiyacınız var mı?
Anthropic'in aynı yazısı (Eylül 2024), bilgi tabanı 200.000 token'dan (yaklaşık 500 sayfa) küçükse, bilgi tabanının tamamını prompt'a koymanın ve prompt önbelleğiyle maliyeti düşürmenin bir seçenek olduğunu belirtir. Küçük ve az değişen koleksiyonlarda getirme hattı kurmadan önce bu yolu da ölçün.
:::

## Benzerlik eşiği ve "iyi sonuç yok" durumu

İlk örnekte "Otopark ücreti" sorusu bilgi tabanında olmadığı halde üç parça getirdi. Bu parçalar prompt'a girerse model iki şeyden birini yapar: "Belgelerde bu bilgi yok" der ya da eğitim bütçesindeki "ücret" sözcüğüne tutunup yanlış bir cevap kurar. İkincisi, kaynak gösterdiği için daha da inandırıcı görünen bir halüsinasyondur.

Bunu önlemenin ilk yolu bir benzerlik eşiğidir (**similarity threshold**): puanı eşiğin altında kalan parçalar bağlama hiç girmez. Hiçbir parça eşiği geçmezse hat modeli çağırmadan "Bu sorunun cevabını belgelerde bulamadım" der. Eşik, Bölüm 16'da [Vektör getirme](../16-embeddings-and-vector-databases/vector-retrieval) konusunda anlatıldı. RAG'de iki ek nokta önemlidir:

- **Eşik modele özgüdür.** Bir modelde 0,8 "çok benzer" demekken başka bir modelde ilgisiz metinler bile 0,8 alabilir. Eşiği kendi etiketli sorularınızla seçin ve gömme modelini değiştirdiğinizde yeniden seçin ([Anlamsal benzerlik](../16-embeddings-and-vector-databases/semantic-similarity)).
- **Eşik tek savunma hattı değildir.** Prompt'ta modele "bağlamda cevap yoksa bunu söyle" talimatını da verin ([Cevap üretme](./answer-generation), [Bilgiye dayandırma](./knowledge-grounding)). Getirilen parçaların yeterli olup olmadığını ayrı bir adımda değerlendirmek [Düzeltici RAG](./corrective-rag) yaklaşımının konusudur.

Eşiğin cevaba etkisi, aşağıdaki ölçümde sayılarla görünecek.

## Yoğun getirmenin RAG'de takıldığı sorular

İlk örnekteki hatalar rastlantı değildir. Yoğun getirmenin RAG'de tipik olarak zorlandığı soru türleri şunlardır:

| Soru türü | Örnek | Ne olur? | Ne yardım eder? |
| --- | --- | --- | --- |
| Kod ve numara | `E-4021 hatası` | Benzer kodlu parça öne geçer. | [Seyrek getirme](./sparse-retrieval), [Hibrit getirme](./hybrid-retrieval) |
| Özel ad | `Selin Aydın kimdir?` | Ad iyi temsil edilmez, ilgisiz parça gelir. | Seyrek getirme, [Anahtar sözcükle getirme](./keyword-retrieval) |
| Kapsam dışı soru | `Otopark ücreti` | Konuca yakın ama cevapsız parça gelir. | Eşik, cevap prompt'u, [Düzeltici RAG](./corrective-rag) |
| Aynı konunun farklı ayrıntısı | `Faturalarımı nereye yüklerim?` | Konu doğru, parça yanlış. | [Yeniden sıralama](./reranking), [Sorgu genişletme](./query-expansion) |
| Olumsuzluk ve sayı koşulu | `beş yıldan az` ile `beş yıldan fazla` | İki parça neredeyse aynı vektörü alır. | Yeniden sıralama, [Kendi sorgusunu kuran getirme](./self-query-retrieval) |
| Çok parçalı soru | `İznim kaç gün ve kim onaylar?` | Tek vektör iki konunun ortası olur. | [Sorguyu alt sorulara bölme](./query-decomposition) |

Olumsuzluk satırını örnekteki koleksiyonda da görebilirsiniz: `izin#1` ("beş yıl arasında") ve `izin#2` ("beş yıldan fazla") sahte gömmede aynı vektörü aldı ve ilk örnekte ikisi de 0,949 puanla eşit geldi. Hangisinin doğru olduğu sorudaki "üç yıllık" ayrıntısına bağlı, ama vektör bu ayrıntıyı taşımıyor. Olumsuzluk ve zıt anlam tuzakları [Anlamsal benzerlik](../16-embeddings-and-vector-databases/semantic-similarity) konusunda da anlatılıyor.

## Etkisini cevap düzeyinde ölçmek

Getirme ölçüleri (recall@k, MRR) yalnızca doğru parçanın listede olup olmadığına bakar. RAG'de asıl soru, kullanıcının **doğru cevabı** alıp almadığıdır. İkisi aynı şey değildir; aşağıdaki kod bunu gösteriyor.

Kod, ilk örneğin devamıdır. Cevabı üreten fonksiyon **sahte** bir LLM'dir ve gerçek bir modelin iki kötü alışkanlığını abartarak taklit eder: bağlamda ne varsa ona dayanarak cevap verir ve bağlam soruyu karşılamasa bile "bilmiyorum" demez. Bağlam boşsa "YOK" döndürür. Doluysa soruyla en çok sözcük paylaşan parçayı cevabın kaynağı olarak seçer. Test kümesindeki her soru için doğru parça elle işaretlendi; son soru bilgi tabanında cevabı olmayan bir soru ve doğru davranış "YOK" demek.

```python
def sahte_llm(soru, baglam):
    # SAHTE: gerçek bir LLM değil. Bağlam boşsa "YOK" der. Doluysa soruyla
    # en çok sözcük paylaşan parçayı cevabın kaynağı olarak seçer; eşitlikte
    # bağlamdaki ilk parçayı alır. Hiçbir zaman "bağlam yetersiz" demez.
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


def calistir(k, esik=None):
    satirlar = []
    for soru, altin in test_kumesi:
        sonuc = yogun_getir(soru, k)
        if esik is not None:
            sonuc = [(kimlik, p) for kimlik, p in sonuc if p >= esik]
        baglam = [kimlik for kimlik, _ in sonuc]
        cevap = sahte_llm(soru, baglam)
        satirlar.append((soru, altin, baglam, cevap, cevap == (altin or "YOK")))
    return satirlar


for soru, altin, baglam, cevap, dogru in calistir(k=3):
    print(f"{'✓' if dogru else '✗'} {soru:43} {cevap:10} {baglam}")
print()
for esik in [None, 0.85]:
    for k in [1, 2, 3, 5]:
        satirlar = calistir(k, esik)
        bulunan = sum(1 for _, altin, baglam, _, _ in satirlar if altin in baglam)
        dogru = sum(1 for *_, d in satirlar if d)
        print(f"eşik={str(esik):4}  k={k}  recall@k={bulunan}/7  doğru cevap={dogru}/8")
```

```text
✓ Üç yıllık çalışanım, tatil hakkım kaç gün?  izin#1     ['izin#1', 'izin#2', 'izin#3']
✓ E-4021 hatası ne anlama geliyor?            vpn#2      ['vpn#1', 'vpn#2']
✓ Yurt dışında günlük harcırah ne kadar?      seyahat#2  ['seyahat#2', 'seyahat#1', 'egitim#1']
✓ Haftada kaç gün evden çalışabilirim?        uzaktan#1  ['uzaktan#1', 'izin#1', 'izin#2']
✓ Parolam en az kaç karakter olmalı?          parola#1   ['parola#1', 'vpn#2']
✗ Faturalarımı nereye yüklemeliyim?           egitim#1   ['egitim#1', 'seyahat#2', 'seyahat#1']
✗ Selin Aydın kimdir?                         YOK        []
✗ Otopark ücreti ne kadar?                    egitim#1   ['egitim#1', 'seyahat#2', 'seyahat#1']

eşik=None  k=1  recall@k=4/7  doğru cevap=4/8
eşik=None  k=2  recall@k=5/7  doğru cevap=5/8
eşik=None  k=3  recall@k=6/7  doğru cevap=5/8
eşik=None  k=5  recall@k=6/7  doğru cevap=5/8
eşik=0.85  k=1  recall@k=4/7  doğru cevap=5/8
eşik=0.85  k=2  recall@k=4/7  doğru cevap=5/8
eşik=0.85  k=3  recall@k=4/7  doğru cevap=5/8
eşik=0.85  k=5  recall@k=4/7  doğru cevap=5/8
```

`calistir` her soru için getirir, isterse eşiği uygular, kalan parçaları bağlam yapar ve sahte LLM'in cevabını doğru parçayla karşılaştırır. recall@k yalnızca cevabı olan 7 soru üzerinden hesaplanıyor: doğru parça bağlamda mı? "Doğru cevap" ise 8 sorunun hepsi üzerinden: model doğru parçaya mı dayandı, cevapsız soruda "YOK" mu dedi?

Tablodan dört ders çıkıyor:

- **k = 1'den 2'ye geçmek cevabı iyileştirdi.** E-4021 sorusunda doğru parça ikinci sıradaydı. k = 2 ile bağlama girdi ve model, soruyla daha çok sözcük paylaşan `vpn#2`'yi seçti.
- **k = 3'te duyarlılık arttı ama cevap artmadı.** "Faturalarımı" sorusunda doğru parça (`seyahat#1`) üçüncü sırada bağlama girdi, ama model önce gelen `egitim#1`'e dayandı. Doğru parçanın bağlamda olması yetmez; modelin onu kullanması gerekir. Gerçek modellerde de konu olarak yakın ama yanlış parçalar dikkat dağıtır.
- **k = 5 hiçbir şey eklemedi.** Bu küçük koleksiyonda ilk üçün dışında işe yarar parça yok; yalnızca token harcanır.
- **Eşik hatanın türünü değiştirdi, sayısını değil.** 0,85 eşiğiyle "Otopark" sorusu doğru biçimde "YOK" aldı. Ama E-4021 sorusunda 0,447 puanlı doğru parça atıldı ve model yanlış koda dayanarak cevap verdi; "Faturalarımı" sorusu da gereksiz yere "YOK" aldı. Doğru cevap sayısı 5/8'de kaldı, recall ise 6/7'den 4/7'ye düştü.

Bu tablo küçük ve sahte bir sistemden geliyor; gerçek sayılar sizin verinize bağlıdır. Ama yöntem aynıdır: bir getirme ayarını değiştirdiğinizde hem getirme ölçüsünü hem cevap ölçüsünü aynı test kümesinde hesaplayın ve test kümesine mutlaka cevabı belgelerde olmayan sorular da koyun. Getirme ölçüleri [Getirme değerlendirmesi](./retrieval-evaluation), cevap ölçüleri [Üretim değerlendirmesi](./generation-evaluation), ikisinin birlikte kullanımı [RAG değerlendirmesi](./rag-evaluation) konusunda anlatılıyor.

::: tip Akılda tutun
Getirme ölçüsü doğru parçanın bağlama girip girmediğini, cevap ölçüsü kullanıcının doğru cevabı alıp almadığını söyler. Bir ayarı ancak ikisi birlikte iyileşiyorsa iyileşmiş sayın.
:::

## Tuzaklar ve güvenlik

::: warning Sorgu ile parçaları farklı biçimde kodlamak
Sorgu ve parçalar aynı modelle ve modelin belgelerinin istediği biçimde kodlanmalıdır. Bazı modeller sorgu ile belge için farklı önekler ya da farklı kodlama fonksiyonları bekler; bunları karıştırmak hata vermez, yalnızca sonuçları sessizce kötüleştirir. Konu [Sorgu gömme](./query-embedding) sayfasında.
:::

::: warning Gömme modelini değiştirip indeksi eski bırakmak
Farklı modellerin vektörleri aynı uzayda değildir. Yeni modelle kodlanan sorgu, eski modelle kodlanmış parçalarla karşılaştırılırsa sonuçlar anlamsızlaşır, ama yine bir liste döner. Model değişince bütün parçaları yeniden kodlayın ve eşiği yeniden seçin ([Yeniden indeksleme](./re-indexing)).
:::

::: warning Yüksek puanı doğru cevap sanmak
Örnekte E-4021 sorusunun birinci sonucu 1,0 puan aldı ve yanlış parçaydı. Benzerlik puanı "konu yakın" der, "bu parça soruyu cevaplar" demez. Puanı kullanıcıya bir güven göstergesi olarak sunmayın.
:::

::: danger Yetki denetimi getirme anında yapılmalı
Yoğun getirici, soruya anlamca en yakın parçaları bulur; kullanıcının o parçaları görme yetkisi olup olmadığını bilmez. Maaş tablosu parçaları aynı indeksteyse, "Ekibimdeki maaşlar nasıl belirleniyor?" sorusu bu parçaları bağlama ve oradan cevaba taşıyabilir. Modelden "gizli bilgiyi söyleme" istemek yeterli değildir, çünkü bilgi zaten prompt'tadır. Her parçaya erişim bilgisini üst veri olarak ekleyin ve kullanıcının kimliğinden türetilen filtreyi aramanın içine koyun. Böylece yetkisiz parça hiçbir zaman bağlama girmez ([RAG'de üst veri filtreleme](./metadata-filtering), [Çok kiracılı RAG](./multi-tenant-rag)).
:::

::: danger Bilgi tabanı zehirleme
Yoğun getirici "soruya en çok benzeyen" parçayı getirir; bu, bir saldırganın hedeflediği soruya çok benzeyen bir metin yazıp bilgi tabanına sokabileceği anlamına gelir. PoisonedRAG çalışması (Zou ve arkadaşları, USENIX Security 2025) milyonlarca metinlik bir bilgi tabanına hedef soru başına yalnızca beş kötü niyetli metin ekleyerek yaklaşık %90 saldırı başarısı bildirdi ve denenen savunmaların yetersiz kaldığını yazdı. Getirme sırasında bu metinleri ayırt etmek zordur, bu yüzden savunma veri alımında yapılır. İndekse yalnızca güvenilir kaynaklardan belge alın, herkesin yazabildiği kaynakları (wiki, destek talebi, e-posta) ayrı işaretleyin ve her parçada kaynağını ve yazarını üst veri olarak saklayın. Böylece bir parçanın nereden geldiğini cevapla birlikte gösterebilir ve şüpheli bir kaynağı tek seferde indeksten çıkarabilirsiniz. Getirilen metnin içindeki talimatlar ayrıca dolaylı istem enjeksiyonu riskidir ([İstem enjeksiyonu](../15-prompt-engineering/prompt-injection)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Yoğun getirme | dense retrieval | Sorguyu ve parçaları yoğun vektörlere çevirip vektör benzerliğiyle getirmek. |
| Parça | chunk | İndekslenen ve getirilen, belgeden ayrılmış metin birimi. |
| İlk k | top-k | Getiriciden istenen, en yüksek puanlı k sonuç. |
| Bağlam penceresi | context window | Modelin bir istekte okuyabileceği en fazla token sayısı. |
| Token bütçesi | token budget | Bağlam penceresinde parçalara ayrılan token payı. |
| Benzerlik eşiği | similarity threshold | Altında kalan parçaların bağlama alınmadığı puan sınırı. |
| Duyarlılık | recall | İlgili parçaların ne kadarının getirildiği. |
| Bilgi tabanı zehirleme | knowledge base poisoning | Getirilmesi için hazırlanmış kötü niyetli metni bilgi tabanına sokmak. |

## Özet

::: tip Özet
- RAG'de yoğun getirme parça döndürür. İlk RAG makalesi (Lewis ve arkadaşları, 2020) bile Wikipedia'yı 21 milyon, 100 sözcüklük parçaya bölüp DPR tarzı bir çift kodlayıcıyla getiriyordu.
- Getirme çağrısının etrafında dört karar vardır: birim, ilk k, eşik ve token bütçesi.
- k'nin üst sınırını bağlam penceresi ve parça boyutu belirler; doğru değerini ölçüm belirler. Liu ve arkadaşlarına (2023) göre 20 yerine 50 belge vermek yalnızca yaklaşık 1 ile 1,5 puan kazandırdı; Anthropic'in denemesinde (2024) 5, 10 ve 20 arasında en iyisi 20 parçaydı.
- Getirici kapsam dışı sorularda da parça döndürür. Eşik bunu azaltır, ama doğru parçayı da atabilir; prompt'taki "bilmiyorum" talimatıyla birlikte kullanın.
- Yoğun getirme kodlarda, adlarda, olumsuzlukta ve aynı konunun farklı ayrıntılarında zorlanır.
- Bir ayarı hem getirme ölçüsüyle hem cevap ölçüsüyle değerlendirin; örnekte k = 3, duyarlılığı artırdı ama cevabı artırmadı.
- Yetki filtresini aramanın içine koyun ve indekse yalnızca güvenilir kaynaklardan belge alın.
:::

## Kaynaklar

- [Lewis ve arkadaşları (2020): Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (arXiv)](https://arxiv.org/abs/2005.11401)
- [Liu ve arkadaşları (2023): Lost in the Middle: How Language Models Use Long Contexts (arXiv)](https://arxiv.org/abs/2307.03172)
- [Anthropic (2024): Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
- [Zou ve arkadaşları (2024): PoisonedRAG: Knowledge Corruption Attacks to Retrieval-Augmented Generation of Large Language Models (arXiv)](https://arxiv.org/abs/2402.07867)
