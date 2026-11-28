---
title: Sorguyu alt sorulara bölme (Query Decomposition)
description: Birden çok bilgi isteyen bir soruyu bir LLM ile daha basit alt sorulara ayırmak, birbirinden bağımsız alt soruları paralel, birbirine bağlı alt soruları sırayla getirmek, bağlam bütçesini alt sorular arasında paylaştırmak, ara cevap bulunamayınca durmak, self-ask ve en kolaydan en zora yaklaşımı, LlamaIndex SubQuestionQueryEngine, ne zaman bölmemeli, ölçmek ve maliyet patlamasına karşı sınırlar.
---

# Sorguyu alt sorulara bölme (Query Decomposition)

"Yedi yıllık çalışanım; yıllık iznim kaç gün ve haftada kaç gün evden çalışabilirim?" sorusu aslında iki sorudur ve cevabı bilgi tabanında iki ayrı parçadadır. "Murat Demir'in ekibi hangi gün nöbet tutuyor?" sorusu da iki adımlıdır: önce Murat Demir'in hangi ekipte olduğunu, sonra o ekibin nöbet gününü bulmak gerekir; ikinci aramada kullanılacak ekip adı soruda hiç geçmez. Sorguyu alt sorulara bölme (**query decomposition**), böyle bir soruyu bir LLM'e daha basit alt sorulara ayırtır ve her alt soru için ayrı getirme yapar. Bu sayfa iki biçimi, paralel ve sıralı bölmeyi, aynı bilgi tabanında gösteriyor ve bölmenin getirdiği iki yeni riski, hata zincirini ve maliyet patlamasını, nasıl sınırlayacağınızı anlatıyor.

::: info Bu konuda
- Bölme ne zaman gerekir?
- Paralel alt sorular ve bağlam bütçesi
- Sıralı alt sorular ve ara cevaplar
- Hata zinciri: ara cevap yoksa dur
- Self-ask ve en kolaydan en zora yaklaşımı
- Araçlarda: LlamaIndex SubQuestionQueryEngine
- Ne zaman bölmemeli ve maliyet
- Ölçmek ve güvenlik
:::

## Bölme ne zaman gerekir?

Getirici, bir sorguyu tek bir ihtiyaç gibi ele alır. Seyrek getirici bütün terimlerin puanlarını toplar, yoğun getirici bütün soruyu tek bir vektöre sıkıştırır. Soru iki farklı bilgi istiyorsa, iki konunun parçaları ilk k sırası için hem birbiriyle hem de sorudaki ortak sözcüklerle eşleşen ilgisiz parçalarla yarışır. Soru zincirleme bir bilgi istiyorsa durum daha da kötüdür: ikinci adımda aranacak şey (örnekte ekip adı) ancak birinci adımın cevabı okunduktan sonra bilinir.

Bölmenin iki biçimi vardır:

- **Paralel bölme:** Alt sorular birbirinden bağımsızdır ("kaç gün izin" ve "kaç gün evden çalışma"). Hepsi aynı anda aranabilir.
- **Sıralı bölme:** Bir alt sorunun cevabı, bir sonrakinin sorgusuna girer ("Murat Demir hangi ekipte?" sonra "Veri ekibi hangi gün nöbet tutuyor?"). Adımlar sırayla yapılmak zorundadır.

Sıralı bölme, birden çok getirme adımını zincirleyen çok adımlı getirmenin en basit biçimidir; adım sayısının önceden bilinmediği, modelin ne zaman duracağına kendisinin karar verdiği yaklaşımlar [Çok adımlı getirme](./multi-hop-retrieval) sayfasında. Bölme, öteki sorgu dönüşümlerinden de farklıdır: çoklu sorgu **aynı** soruyu farklı sözcüklerle sorar ([Çoklu sorguyla getirme](./multi-query-retrieval)), yeniden yazma soruyu **tek** bir daha iyi sorguyla değiştirir ([Sorguyu yeniden yazma](./query-rewriting)); bölme ise soruyu anlamı **farklı** parçalara ayırır.

## Paralel alt sorular ve bağlam bütçesi

Aşağıdaki kod, önceki sayfalardaki bilgi tabanını, önek-5 çözümleyicisini ve BM25'i kullanıyor ([Anahtar sözcükle getirme](./keyword-retrieval)). Sıralı bölme örneği için bilgi tabanına bir parça ekledik: `nobet#2`, veri ekibinin nöbet günü. Soruyu bölen LLM **sahtedir**: bir LLM'in yazabileceği iki alt soru elle yazıldı. Kod, bağlama girecek toplam parça sayısını (bağlam bütçesini) 2, 3 ve 4 alarak iki yöntemi karşılaştırıyor: bütün soruyla tek arama ve bütçeyi alt sorular arasında eşit paylaştıran bölerek arama. Cevap için gereken parçalar `izin#2` (beş ile on beş yıl arası kıdem) ve `uzaktan#1`'dir.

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
    # Bu sayfa için eklenen parça:
    "nobet#2": "Veri ekibi hafta sonu nöbetini pazar günleri tutar.",
}


def tr_kucuk(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


def sozcukler(metin):
    return re.findall(r"\w+", tr_kucuk(metin))


def cozumle(metin):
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


def getir(sorgu, k=3):
    return [kimlik for kimlik, _ in bm25_ara(agirlikli(sorgu), k)]


# SAHTE: bir LLM'in soruyu bölerek yazacağı alt sorular, elle yazıldı.
SAHTE_ALT_SORULAR = {
    "Yedi yıllık çalışanım; yıllık iznim kaç gün ve haftada kaç gün evden çalışabilirim?": [
        "Kıdemi yedi yıl olan çalışanın yıllık izni kaç gün?",
        "Evden haftada kaç gün çalışabilirim?",
    ],
}


def sahte_bolucu(soru):
    return SAHTE_ALT_SORULAR[soru]


def paylastir(butce, alt_soru_sayisi):
    # Bağlam bütçesini alt sorulara eşit böl; artan pay baştaki alt sorulara gider.
    return [butce // alt_soru_sayisi + (1 if i < butce % alt_soru_sayisi else 0)
            for i in range(alt_soru_sayisi)]


def bolerek_getir(soru, butce):
    alt_sorular = sahte_bolucu(soru)
    baglam = []
    for alt_soru, pay in zip(alt_sorular, paylastir(butce, len(alt_sorular))):
        for kimlik in getir(alt_soru, k=pay):
            if kimlik not in baglam:
                baglam.append(kimlik)
    return baglam


soru = "Yedi yıllık çalışanım; yıllık iznim kaç gün ve haftada kaç gün evden çalışabilirim?"
gerekli = {"izin#2", "uzaktan#1"}
for butce in (2, 3, 4):
    tek = getir(soru, k=butce)
    bolunmus = bolerek_getir(soru, butce)
    print(f"bütçe {butce}  tek arama: {len(gerekli & set(tek))}/2 {tek}")
    print(f"          bölerek:   {len(gerekli & set(bolunmus))}/2 {bolunmus}")
```

```text
bütçe 2  tek arama: 0/2 ['seyahat#1', 'izin#1']
          bölerek:   1/2 ['izin#1', 'uzaktan#1']
bütçe 3  tek arama: 1/2 ['seyahat#1', 'izin#1', 'uzaktan#1']
          bölerek:   2/2 ['izin#1', 'izin#2', 'uzaktan#1']
bütçe 4  tek arama: 2/2 ['seyahat#1', 'izin#1', 'uzaktan#1', 'izin#2']
          bölerek:   2/2 ['izin#1', 'izin#2', 'uzaktan#1', 'seyahat#1']
```

Tek arama, her bütçede listenin başına ilgisiz seyahat parçasını koydu: sorudaki iki "gün" sözcüğü ve "ve" bağlacı o parçayla eşleşiyordu. İki parça bütçesinde gerekli parçaların hiçbirini bulamadı, üç parçada birini buldu. Bölerek arama aynı bütçelerde her alt soruya en az bir yer ayırdığı için iki konunun da bağlama girmesini garantiledi ve üç parçada ikisini de buldu. Dört parçada iki yöntem aynı yere vardı; ama tek aramada `izin#2` dördüncü sıradaydı ve üçüncü sıradaki parçadan yalnızca 0,01 puan düşüktü.

Bu tablonun asıl dersi şudur: bölmek, bağlam bütçesini alt sorular arasında **paylaştırmanın** bir yoludur. Bütçe büyükse ve bilgi tabanı küçükse tek arama da çoğu zaman yeter; bütçe sıkıştıkça ve bilgi tabanı büyüdükçe, ikinci konunun parçaları ilk k içine giremeyebilir. Bütçeyi nasıl seçeceğiniz [RAG'de yoğun getirme](./dense-retrieval) sayfasında, alt soruların parçalarını prompt'ta alt soru başlıkları altında gruplamak [Bağlamı birleştirme](./context-assembly) sayfasında anlatılıyor.

<RagQueryDecompositionParallelDiagram />

Bir ayrıntıya daha dikkat edin: birinci alt sorunun iki parçası `izin#1` ve `izin#2`'dir. BM25, "yedi yıl"ın "beş yıldan fazla, on beş yıldan az" aralığına düştüğünü bilemez; iki izin parçası da bağlama girer ve doğru aralığı seçmek cevap modeline kalır. Alt soruyu yazan LLM'e kıdem aralığını tahmin ettirmek ("beş yıldan fazla kıdem") aramayı keskinleştirebilir, ama yanlış tahmin ederse doğru parçayı dışarıda bırakır. Alt sorular kullanıcının verdiği bilgiyi aynen taşımalı, yorum eklememelidir.

## Sıralı alt sorular ve ara cevaplar

Sıralı bölmede her adımın bir **ara cevabı** vardır ve bir sonraki adımın sorgusu bu cevapla kurulur. Aşağıdaki kod öncekinin devamıdır. Ara cevabı okuyan iki fonksiyon **sahtedir**: gerçek bir LLM yerine bağlamdaki parçada basit bir kalıp arayan kurallardır. Birinci adım kişinin ekibini, ikinci adım o ekibin nöbet gününü buluyor. Kod önce aynı soruyu tek aramayla da deniyor. Sonra bilgi tabanında olmayan bir kişiyle iki kez çalışıyor: ara cevap bulunamazsa özgün soruyla devam eden korumasız sürümle ve duran korumalı sürümle.

```python
def sahte_ekip_bul(kisi, baglam):
    # SAHTE: gerçek bir LLM değil. Bağlamda "<ekip> ekibinin yöneticisi <kişi>" kalıbını arar.
    for kimlik in baglam:
        eslesme = re.search(r"(\w+) ekibinin yöneticisi " + kisi, parcalar[kimlik])
        if eslesme:
            return eslesme.group(1).capitalize()
    return None


def sahte_nobet_gunu(baglam):
    # SAHTE: gerçek bir LLM değil. Bağlamın ilk parçasında "nöbetini <gün> günleri" kalıbını arar.
    eslesme = re.search(r"nöbetini (\w+) günleri", parcalar[baglam[0]]) if baglam else None
    return eslesme.group(1) if eslesme else "YOK"


def sirali_cevapla(kisi, soru, korumali=True):
    adim1 = f"{kisi} hangi ekibin yöneticisi?"
    ekip = sahte_ekip_bul(kisi, getir(adim1, k=2))
    print(f"  1. adım: {adim1:38} -> {ekip}")
    if ekip is None:
        if korumali:
            return "YOK"
        adim2 = soru  # korumasız: ara cevap yoksa özgün soruyla devam et
    else:
        adim2 = f"{ekip} ekibi hangi gün nöbet tutuyor?"
    baglam = getir(adim2, k=2)
    print(f"  2. adım: {adim2:38} -> {baglam}")
    return sahte_nobet_gunu(baglam)


soru = "Murat Demir'in ekibi hangi gün nöbet tutuyor?"
print(soru)
print("  tek arama:", bm25_ara(agirlikli(soru), k=3))
print("  cevap:", sirali_cevapla("Murat Demir", soru))

soru = "Ayşe Kaya'nın ekibi hangi gün nöbet tutuyor?"
for korumali in (False, True):
    print(f"{soru}  (korumalı: {korumali})")
    print("  cevap:", sirali_cevapla("Ayşe Kaya", soru, korumali))
```

```text
Murat Demir'in ekibi hangi gün nöbet tutuyor?
  tek arama: [('ekip#1', 6.45), ('nobet#1', 3.54), ('nobet#2', 3.54)]
  1. adım: Murat Demir hangi ekibin yöneticisi?   -> Veri
  2. adım: Veri ekibi hangi gün nöbet tutuyor?    -> ['nobet#2', 'ekip#1']
  cevap: pazar
Ayşe Kaya'nın ekibi hangi gün nöbet tutuyor?  (korumalı: False)
  1. adım: Ayşe Kaya hangi ekibin yöneticisi?     -> None
  2. adım: Ayşe Kaya'nın ekibi hangi gün nöbet tutuyor? -> ['nobet#1', 'nobet#2']
  cevap: cumartesi
Ayşe Kaya'nın ekibi hangi gün nöbet tutuyor?  (korumalı: True)
  1. adım: Ayşe Kaya hangi ekibin yöneticisi?     -> None
  cevap: YOK
```

Tek arama, Murat Demir'in parçasını birinci getirdi, ama iki nöbet parçası **tam olarak aynı puanı** aldı: soruda ekip adı geçmediği için getirici hangi ekibin nöbetinin istendiğini bilemez. Bu küçük bilgi tabanında iki parça da ilk 3'e sığdı ve cevap modeli zinciri kendisi kurabilirdi; yirmi ekibin yirmi nöbet parçası olan bir bilgi tabanında doğru parçanın ilk k içine girmesi şansa kalır. Sıralı bölme, birinci adımın ara cevabını ("Veri") ikinci sorguya koyduğu için doğru parçayı birinci getirdi ve cevap "pazar" oldu.

<RagQueryDecompositionSequentialDiagram />

## Hata zinciri: ara cevap yoksa dur

Sıralı bölmenin bedeli, hataların zincir boyunca taşınmasıdır. Birinci adım yanlış bir ara cevap üretirse ikinci adım yanlış şeyi arar ve son cevap, her adımı "doğru" çalışmış gibi görünen, kendinden emin bir yanlış olur. Örnekteki Ayşe Kaya bilgi tabanında yok. Korumasız sürüm ara cevap bulunamayınca özgün soruyla aramaya devam etti, ilk nöbet parçasını buldu ve "cumartesi" cevabını verdi; kullanıcı bunu Ayşe Kaya'nın ekibinin nöbet günü sanacaktır. Korumalı sürüm birinci adımda durdu ve "YOK" dedi.

Gerçek bir hatta şu kuralları uygulayın:

- **Ara cevap yoksa dur.** Bir adımın cevabı bulunamadıysa sonraki adımlara geçmeyin; kullanıcıya hangi bilginin bulunamadığını söyleyin ("Ayşe Kaya adında bir ekip yöneticisi bulamadım").
- **Ara cevabı denetleyin.** Ara cevap, getirilen parçada gerçekten geçiyor mu? Örnekteki kalıp arayan kural bunu doğal olarak yapıyor; bir LLM ara cevabı uydurabilir. Ara cevabın bağlamda geçtiğini kodla kontrol edin.
- **Ara cevapları kaynaklarıyla saklayın.** Son cevapta "Murat Demir veri ekibinin yöneticisidir [ekip#1]; veri ekibi nöbetini pazar günleri tutar [nobet#2]" gibi her adımın kaynağını gösterin. Kullanıcı zincirin hangi halkasının yanlış olduğunu görebilir.

## Self-ask ve en kolaydan en zora yaklaşımı

Bölme fikri prompt mühendisliğinden gelir. En kolaydan en zora (**least-to-most**) yaklaşımı, karmaşık bir problemi önce daha basit alt problemlere ayırıp sonra onları sırayla çözer ([En kolaydan en zora prompt](../15-prompt-engineering/least-to-most-prompting)); Gao ve arkadaşlarının RAG derlemesi (2023), karmaşık bir sorunun bu yöntemle bir dizi daha basit alt soruya ayrılabileceğini, sorgu genişletme başlığı altında anlatır.

Press ve arkadaşları (Findings of EMNLP 2023), modellerin bir sorunun bütün alt sorularını doğru cevaplayıp yine de bileşik soruyu yanlış cevapladığı durumların oranına **bileşimsellik açığı** (**compositionality gap**) adını verdi ve bunu, ön eğitimde birlikte görülmüş olması olası olmayan bilgileri birleştirmeyi gerektiren çok adımlı sorularla ölçtü. Önerdikleri self-ask yöntemi, düşünce zincirinin üzerine kurulur: model kendine açıkça takip soruları sorar, onları cevaplar ve sonra özgün soruyu cevaplar. Takip soruları ayrı ayrı yazıldığı için onları bir arama motoruna cevaplatmak kolaydır; yazarlar bunun doğruluğu daha da artırdığını bildirdi. Bu, yukarıdaki sıralı bölmenin, alt soruları modelin kendisinin yazdığı biçimidir.

## Araçlarda: LlamaIndex SubQuestionQueryEngine

LlamaIndex'in `SubQuestionQueryEngine` sınıfı, bir soruyu alt sorulara ayırır ve her alt soruyu adı ve açıklaması verilmiş bir sorgu motoruna (aracına) gönderir. Aşağıdaki kod, LlamaIndex belgelerindeki örneğin kalıbına göre yazıldı (Aralık 2026'da açılan örnek sayfası paket sürümü belirtmiyor); `vektor_sorgu_motoru` nesnesinin önceden kurulmuş olması gerekir ve çıktısı burada gösterilmiyor. Belgelerdeki örnekte motor, üretilen alt soruların sayısını ve her alt sorunun hangi araca gittiğini yazdırıyor.

```python
from llama_index.core.query_engine import SubQuestionQueryEngine
from llama_index.core.tools import QueryEngineTool, ToolMetadata

araclar = [
    QueryEngineTool(
        query_engine=vektor_sorgu_motoru,
        metadata=ToolMetadata(
            name="ik_politikalari",
            description="Şirketin yıllık izin, uzaktan çalışma ve nöbet politikaları",
        ),
    ),
]
sorgu_motoru = SubQuestionQueryEngine.from_defaults(query_engine_tools=araclar, use_async=True)
cevap = sorgu_motoru.query(
    "Yedi yıllık çalışanım; yıllık iznim kaç gün ve haftada kaç gün evden çalışabilirim?"
)
```

Araçların adı ve açıklaması burada yönlendirme işi görür: birden çok bilgi tabanınız varsa (İK politikaları, BT destek belgeleri), her birini ayrı bir araç olarak tanımlarsınız ve her alt soru bir araca gönderilir ([Sorgu yönlendirme](./query-routing)). Bir alt sorunun cevabının bir sonrakinin sorgusuna girdiği sıralı zincirler için yukarıdaki gibi kendi döngünüzü ya da bir ajan yaklaşımını düşünün ([Ajan tabanlı RAG](./agentic-rag)).

## Ne zaman bölmemeli ve maliyet

Bölme her soruda bir LLM çağrısı ekler; sıralı bölmede her adım bir arama ve çoğu zaman bir LLM çağrısı daha ekler ve adımlar paralel çalıştırılamaz. Örnekteki iki adımlı soru, en az iki arama ve üç LLM çağrısı (bölme, ara cevap, son cevap) demektir. Bu yüzden:

- **Basit soruları bölmeyin.** "Yıllık izin hakkım kaç gün?" tek bir bilgi ister; bölücü onu da parçalara ayırırsa ("yıllık izin nedir?", "kaç gün?") yalnızca maliyet ve gürültü eklenir. Önce sorunun bölünmeye ihtiyacı olup olmadığına karar veren ucuz bir adım koyun ([Sorgu yönlendirme](./query-routing), [Uyarlanabilir RAG](./adaptive-rag)).
- **Bölücüye "bölmeye gerek yoksa soruyu aynen döndür" deyin.** Bu, basit soruların tek alt soruyla geçmesini sağlar.
- **Alt soru sayısını sınırlayın.** Her alt soru bir arama ve bağlamda bir pay demektir. Bütçe sabitken alt soru sayısı arttıkça her birinin payı küçülür.

## Ölçmek

Bölmeyi ölçmek için test kümenize çok parçalı ve çok adımlı sorular koyun ve her soru için cevabın gerektirdiği **bütün** parçaları işaretleyin. Örnekteki gibi "gerekli parçaların kaçı bağlamda" sayısı, tek parçalı sorulardaki isabet ölçüsünden daha bilgilendiricidir: iki parçadan birini bulmak, yarım bir cevap demektir. Sıralı sorularda her adımın ara cevabını ayrıca puanlayın; hata zincirinin hangi halkada koptuğunu ancak böyle görürsünüz. Cevabı olmayan sorular (örnekteki Ayşe Kaya) "bulamadım" ile bitmelidir ([Getirme değerlendirmesi](./retrieval-evaluation), [RAG değerlendirmesi](./rag-evaluation)).

::: danger Bölücü maliyeti katlayabilir: sınırları kodla koyun
Bölücü LLM'in kaç alt soru yazacağını kullanıcının sorusu belirler. Bir kullanıcı (ya da prompt'a sızmış bir talimat, [İstem enjeksiyonu](../15-prompt-engineering/prompt-injection)) "bu soruyu her çalışan için ayrı alt sorulara böl" diyerek tek bir istekle yüzlerce arama ve LLM çağrısı tetikleyebilir; sıralı ya da özyinelemeli bölmede her adım yeni adımlar doğurabilir. Bu, hizmeti yavaşlatır ve faturayı katlar. Çözüm, sınırları prompt'a değil koda koymaktır: bölücünün çıktısını katı bir biçimde (örneğin bir JSON listesi) ayrıştırın ve en fazla birkaç alt soruyu alıp gerisini atın; sıralı zincirin en fazla adım sayısını sabitleyin; istek başına toplam LLM çağrısı, arama ve token için bir bütçe tutun ve bütçe bitince kısmi cevapla durun; kullanıcı başına hız sınırı koyun. Her alt soruyu da kullanıcının kimliğinden türetilen yetki filtresiyle arayın ([RAG'de üst veri filtreleme](./metadata-filtering)). Sınırlar kodda olduğu için hiçbir prompt onları yükseltemez; yetki filtresi de alt soruların kullanıcının göremediği parçalara ulaşmasını engeller.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Sorguyu alt sorulara bölme | query decomposition | Birden çok bilgi isteyen bir soruyu daha basit alt sorulara ayırmak. |
| Alt soru | sub-question | Bölmeyle üretilen, tek bir bilgi isteyen soru. |
| Paralel bölme | parallel decomposition | Birbirinden bağımsız alt soruları aynı anda aramak. |
| Sıralı bölme | sequential decomposition | Bir alt sorunun cevabını bir sonrakinin sorgusunda kullanmak. |
| Ara cevap | intermediate answer | Sıralı bölmede bir adımın ürettiği, sonraki adıma giren cevap. |
| Bağlam bütçesi | context budget | Bağlama girebilecek toplam parça ya da token sayısı. |
| Bileşimsellik açığı | compositionality gap | Alt soruları doğru cevaplayıp bileşik soruyu yanlış cevaplama oranı. |
| Self-ask | self-ask | Modelin kendine takip soruları sorup cevapladığı prompt yöntemi. |

## Özet

::: tip Özet
- Bölme, birden çok bilgi isteyen bir soruyu alt sorulara ayırır ve her biri için ayrı getirme yapar.
- Paralel bölme bağımsız alt soruları aynı anda arar; bağlam bütçesini alt sorular arasında paylaştırarak her konunun bağlama girmesini garantiler. Örnekte üç parçalık bütçede tek arama gerekli iki parçadan birini, bölerek arama ikisini de buldu.
- Sıralı bölme bir adımın ara cevabını sonraki sorguya koyar. Örnekte tek arama hangi ekibin nöbet parçasının gerektiğini bilemedi (iki parça aynı puanı aldı); sıralı bölme doğru parçayı birinci getirdi.
- Sıralı bölmede hatalar zincir boyunca taşınır. Ara cevap yoksa durun, ara cevabın bağlamda geçtiğini denetleyin ve her adımın kaynağını gösterin.
- Self-ask (Press ve arkadaşları, Findings of EMNLP 2023) modele takip sorularını kendisine sordurur; takip soruları bir arama motoruna cevaplatılabilir.
- LlamaIndex'in `SubQuestionQueryEngine` sınıfı soruyu alt sorulara ayırır ve her alt soruyu adı ve açıklaması verilmiş bir araca gönderir.
- Basit soruları bölmeyin; alt soru sayısını, adım sayısını ve istek başına bütçeyi kodla sınırlayın ve her alt soruyu kullanıcının yetki filtresiyle arayın.
:::

## Kaynaklar

- [Press ve arkadaşları (2022): Measuring and Narrowing the Compositionality Gap in Language Models, Findings of EMNLP 2023 (arXiv)](https://arxiv.org/abs/2210.03350)
- [Gao ve arkadaşları (2023): Retrieval-Augmented Generation for Large Language Models: A Survey (arXiv)](https://arxiv.org/html/2312.10997)
- [LlamaIndex belgeleri: Sub Question Query Engine örneği](https://developers.llamaindex.ai/python/examples/query_engine/sub_question_query_engine/)
