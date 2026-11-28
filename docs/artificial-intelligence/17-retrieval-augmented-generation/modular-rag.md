---
title: Modüler RAG (Modular RAG)
description: Gao ve arkadaşlarının RAG sınıflandırmasında modüler RAG, basit ve gelişmiş RAG'in onun özel durumları olması, modül, alt modül ve operatör katmanları, düzenleme modülünde yönlendirme, zamanlama ve birleştirme, doğrusal, koşullu, dallanan ve döngülü akış kalıpları, standart kütüphaneyle değiştirilebilir modüllerden kurulan bir hat, bir modülü değiştirip kazancı ölçmek, aşırı mühendislik tuzağı ve yetki filtresinin isteğe bağlı bir modül olmaması.
---

# Modüler RAG (Modular RAG)

[Basit RAG](./naive-rag) üç adımdan oluşan sabit bir zincirdir: getir, prompt'a ekle, üret. [Gelişmiş RAG](./advanced-rag) bu zincirin önüne ve arkasına iyileştirmeler ekler, ama zincir hala tek bir doğrudan ibarettir. Modüler RAG ise sistemi değiştirilebilir parçalara ayırır ve bu parçaların hangi sırayla, hangi koşulda, kaç kez çalışacağını ayrı bir katmanda tanımlar. Bu sayfada modüler RAG fikrinin nereden geldiğini, modüllerin ve akış kalıplarının neler olduğunu ve bir modülü değiştirip kazancı nasıl ölçeceğinizi göreceksiniz.

::: info Bu konuda
- Üç paradigma: basit, gelişmiş ve modüler RAG
- Üç katman: modül, alt modül ve operatör
- Düzenleme modülü: yönlendirme, zamanlama ve birleştirme
- Akış kalıpları: doğrusal, koşullu, dallanan ve döngülü
- Python ile değiştirilebilir modüllerden bir hat kurmak
- Bir modülü değiştirip kazancı ölçmek
- Tuzaklar ve güvenlik
:::

## Üç paradigma: basit, gelişmiş, modüler

"Modüler RAG" adı, Gao ve arkadaşlarının Aralık 2023'te arXiv'de yayımladığı ve Mart 2024'e kadar güncellediği "Retrieval-Augmented Generation for Large Language Models: A Survey" adlı derlemeden gelir. Derleme RAG araştırmalarını üç paradigmaya ayırır:

- **Basit RAG (Naive RAG):** İndeksleme, getirme ve üretimden oluşan "getir, sonra oku" (**retrieve-read**) zinciri.
- **Gelişmiş RAG (Advanced RAG):** Aynı zincir, ama getirmeden önce (sorgu yeniden yazma, sorgu genişletme) ve getirmeden sonra (yeniden sıralama, sıkıştırma) eklenen adımlarla.
- **Modüler RAG (Modular RAG):** Sistemi bağımsız modüllere ayıran, modüllerin değiştirilmesine ya da yeniden düzenlenmesine izin veren yapı. Derleme bu paradigmayı daha uyarlanabilir ve çok yönlü olarak tanımlar ve önceki iki paradigmanın temel ilkeleri üzerine kurulduğunu söyler.

Aynı ekip Temmuz 2024'te bu fikri ayrı bir makalede ayrıntılandırdı: "Modular RAG: Transforming RAG Systems into LEGO-like Reconfigurable Frameworks" (Gao, Xiong, Wang ve Wang, arXiv). Makalenin çıkış noktası şudur: "getir, sonra üret" biçimindeki doğrusal yapı, giderek karmaşıklaşan RAG sistemlerini taşımakta zorlanıyor. Bunun yerine sistemi bağımsız modüllere ve özel operatörlere ayırmak, doğrusal hattın ötesine geçip yönlendirme, zamanlama ve birleştirme gibi mekanizmaları da içine almak gerekiyor.

Makalenin en akılda kalan cümlesi, üç paradigmanın birbirini dışlamadığını söyler: gelişmiş RAG, modüler RAG'in özel bir durumudur; basit RAG de gelişmiş RAG'in özel bir durumudur. Yani modüler RAG yeni bir algoritma değil, var olan teknikleri birbirine takılabilen parçalar olarak düşünmenin bir yoludur.

::: tip Akılda tutun
Basit RAG sabit bir zincirdir, gelişmiş RAG o zincire halkalar ekler, modüler RAG ise zinciri sökülüp takılabilen parçalara ve bu parçaları yöneten bir akış tanımına çevirir.
:::

## Üç katman: modül, alt modül, operatör

Gao ve arkadaşları (2024) bir RAG sistemini üç katmanda tanımlar. En üstte modüller (**modules**) vardır: bir sorgunun geçtiği büyük aşamalar. Ortada alt modüller (**sub-modules**) bu aşamaları inceltir. En altta operatörler (**operators**) vardır: tek bir işi yapan temel birimler. Makale, sistemi düğümleri operatörler olan bir hesaplama grafı olarak görür.

<RagModularRagModulesDiagram />

Makaledeki altı üst modül ve örnek alt modüller şöyledir. Sağ sütundaki bağlantılar, bu bölümde o tekniği anlatan sayfalardır.

| Modül | Alt modüller ve operatörler | Bu bölümdeki sayfalar |
| --- | --- | --- |
| İndeksleme (Indexing) | Parça iyileştirme: kayan pencere, üst veri ekleme, küçükten büyüğe; yapı düzenleme: hiyerarşik indeks, bilgi grafı indeksi | [Parça örtüşmesi](./chunk-overlap), [Belge üst verisi](./document-metadata), [Ebeveyn-çocuk parçalama](./parent-child-chunking), [Hiyerarşik parçalama](./hierarchical-chunking) |
| Getirme öncesi (Pre-retrieval) | Sorgu genişletme: çoklu sorgu, alt sorgu; sorgu dönüştürme: yeniden yazma, HyDE, geri adım; sorgu kurma: metinden SQL'e, metinden Cypher'a | [Çoklu sorguyla getirme](./multi-query-retrieval), [Sorguyu alt sorulara bölme](./query-decomposition), [Sorguyu yeniden yazma](./query-rewriting), [HyDE](./hyde), [SQL ile RAG](./sql-rag) |
| Getirme (Retrieval) | Getirici seçimi: seyrek, yoğun, hibrit; getirici ince ayarı | [RAG'de yoğun getirme](./dense-retrieval), [RAG'de seyrek getirme](./sparse-retrieval), [Hibrit getirme](./hybrid-retrieval) |
| Getirme sonrası (Post-retrieval) | Yeniden sıralama (kurala ya da modele dayalı), sıkıştırma, seçme | [RAG'de yeniden sıralama](./reranking), [Getirilen bağlamı sıkıştırma](./retrieval-compression) |
| Üretim (Generation) | Üretici ince ayarı, doğrulama (bilgi tabanıyla ya da modelle) | [Cevap üretme](./answer-generation), [Atıf üretme](./citation-generation) |
| Düzenleme (Orchestration) | Yönlendirme, zamanlama, birleştirme | [Sorgu yönlendirme](./query-routing), [RAG'de karşılıklı sıra birleştirme](./reciprocal-rank-fusion) |

Tablonun ilk beş satırı size tanıdık gelmeli: bunlar bu bölümün önceki gruplarında tek tek gördüğünüz tekniklerdir. Modüler bakışın kattığı şey, bu teknikleri **aynı yuvaya takılabilen** parçalar olarak görmektir. "Getirme" yuvasına BM25'i, vektör aramasını ya da ikisinin birleşimini takabilirsiniz. "Getirme sonrası" yuvası boş da kalabilir, bir yeniden sıralayıcı da alabilir.

Gao ve arkadaşlarının 2023 derlemesi de modüler RAG'e özgü bazı yeni modüller sayar: arama motorları, veritabanları ve bilgi grafları gibi farklı kaynaklarda arayan bir **arama** modülü; sorguyu farklı bakış açılarına genişletip sonuçları birleştiren **RAG-Fusion**; modelin kendi belleğinden yararlanan bir **bellek** modülü; sorgu için en uygun yolu seçen **yönlendirme** modülü; bağlamı doğrudan LLM'e ürettiren **tahmin** (**predict**) modülü ve RAG'i farklı görevlere uyarlayan **görev uyarlayıcı** (**task adapter**).

## Düzenleme modülü: yönlendirme, zamanlama, birleştirme

Tablonun son satırı ötekilerden farklıdır. Düzenleme modülü (**orchestration**) metin üzerinde çalışmaz; öteki modüllerin ne zaman ve hangi sırayla çalışacağına karar verir. Gao ve arkadaşları (2024) bu modülü üç işe ayırır:

**Yönlendirme (routing).** Bir sorgu için hangi akışın çalışacağını seçer. Makale üç tür sayar: sorgudaki anahtar sözcükleri ve varlıkları önceden tanımlı listelerle eşleştiren üst veri yönlendirmesi, sorgunun tahmin edilen amacına göre seçen anlamsal yönlendirme ve ikisinin puanlarını ağırlıklandıran hibrit yönlendirme. Ayrıntılar [Sorgu yönlendirme](./query-routing) sayfasında.

**Zamanlama (scheduling).** Ne zaman getirileceğine, ne zaman durulacağına ya da bir döngünün yeniden başlayıp başlamayacağına karar verir. Üç tür vardır: güven eşiklerine (çoğu zaman token olasılıklarına) bakan kural yargıcı, kararı prompt'la ya da ince ayarla özel kontrol token'ları üreterek modele bırakan LLM yargıcı ve bir bilgi grafından çıkarılan akıl yürütme zinciriyle getirmeyi yönlendiren bilgiye dayalı zamanlama.

**Birleştirme (fusion).** Paralel çalışan dalların çıktılarını tek sonuca indirir. Makale üç yol sayar: dalların cevaplarını bir LLM'e birleştirtmek, benzerlik puanlarından türetilen ağırlıklarla dalları toplamak ve sıralı listeleri [Karşılıklı sıra birleştirme](./reciprocal-rank-fusion) (RRF) ile birleştirmek.

::: tip Akılda tutun
Modüler bir RAG sisteminde iki tür parça vardır: metni işleyen modüller ve bu modüllerin akışını yöneten düzenleme modülü. Hattın davranışını değiştirmek çoğu zaman yeni bir modül yazmak değil, akışı değiştirmektir.
:::

## Akış kalıpları

Modüller ve düzenleme bir araya gelince ortaya akışlar (**flows**) çıkar. Gao ve arkadaşları (2024) tipik akışları doğrusal, koşullu, dallanan ve döngülü olarak sınıflandırır; bunlara bileşenlerin ince ayarıyla ilgili kalıpları da ekler.

<RagModularRagFlowPatternsDiagram />

**Doğrusal (linear).** Modüller sabit bir sırayla çalışır: indeksleme, getirme öncesi, getirme, getirme sonrası, üretim. Makalenin örneği Rewrite-Retrieve-Read'dir (RRR): getirmeden önce eğitilebilir bir yeniden yazıcı sorguyu düzeltir, sonra getirme ve okuma gelir. Basit ve gelişmiş RAG bu kalıbın örnekleridir.

**Koşullu (conditional).** Bir yönlendirici sorguyu birkaç akıştan birine gönderir. Makalenin örneği şudur: hassas konulardaki, siyasetle ilgili ve eğlence konulu sorular farklı kaynaklar, farklı prompt'lar ya da farklı modeller gerektirebilir. [Uyarlanabilir RAG](./adaptive-rag) bu kalıbın bir türüdür: yönlendirme kararını konuya değil, sorunun zorluğuna göre verir.

**Dallanan (branching).** Aynı aşama birkaç kolda paralel çalışır ve sonuçlar birleştirilir. Getirmeden önce dallanmada sorgu birkaç sorguya genişletilir ve her biri için ayrı getirme yapılır ([Çoklu sorguyla getirme](./multi-query-retrieval)). Getirmeden sonra dallanmada tek bir getirme yapılır, ama her parça için ayrı bir üretim çalıştırılıp cevaplar birleştirilir; makale bunun örneği olarak REPLUG'ı verir.

**Döngülü (loop).** Getirme ve üretim bir yargıç modülünün kararıyla tekrarlanır. Makale üç biçim ayırır:

- **Yinelemeli (iterative):** Sabit sayıda tur. Her turda o ana kadar üretilen metin bir sonraki getirmeye girdi olur; örnek ITER-RETGEN.
- **Özyinelemeli (recursive):** Her adım bir öncekinin sonucuna dayanır ve aramayı derinleştirir. Ayrıntılar [Çok adımlı getirme](./multi-hop-retrieval) sayfasında.
- **Uyarlanabilir (adaptive, active):** Sistem getirmenin gerekip gerekmediğine kendisi karar verir. Prompt'a dayalı örnek FLARE, ince ayara dayalı örnek özel token'lar üreten [Self-RAG](./self-rag)'dir.

Sonraki sayfalarda göreceğiniz yaklaşımlar bu kalıpların somut örnekleridir: [Ajan tabanlı RAG](./agentic-rag) döngüyü bir ajana yönettirir, [Düzeltici RAG](./corrective-rag) getirme sonrasına bir değerlendirici ve koşullu bir yedek yol ekler.

::: tip Akılda tutun
Dört kalıbı birer soru olarak düşünün: doğrusal "hep aynı sıra", koşullu "hangi yol?", dallanan "aynı anda birkaç yol, sonra birleştir", döngülü "yetti mi, yoksa bir tur daha mı?".
:::

## Python ile değiştirilebilir modüller

Modüler yapının pratikteki karşılığı, her modülün **aynı sözleşmeye** uymasıdır. Aşağıdaki kodda her modül bir durum sözlüğü (`durum`) ve kendi ayarlarını alır, sözlüğü güncelleyip geri verir. Akışlar ise kodun içine gömülü değildir; (modül adı, ayarlar) çiftlerinden oluşan listelerdir. Getirici, sorgu ile parça arasındaki ortak sözcükleri sayan basit bir fonksiyondur. Yeniden sıralayıcının puanları bir modelden gelmiyor, **elle yazıldı**. `uret` de gerçek bir LLM değil, ilk parçanın metnini aynen döndüren **sahte** bir fonksiyondur.

```python
BELGELER = {
    "d1": "Bir ile beş yıl arası çalışanların yıllık izni on dört gündür.",
    "d2": "Beş ile on beş yıl arası çalışanların yıllık izni yirmi gündür.",
    "d3": "Hastalık izninde doktor raporu zorunludur.",
}
OFIS_ADRESI = "Moda Caddesi 12, Kadıköy"

# Yeniden sıralayıcının (soru, parça) puanları bir modelden gelmiyor, ELLE YAZILDI.
YENIDEN_SIRALAMA_PUANI = {
    "Altı yıldır çalışan biri kaç gün izin alır?": {"d1": 0.40, "d2": 0.91, "d3": 0.05},
    "Hastalık izni için rapor gerekir mi?": {"d1": 0.10, "d2": 0.08, "d3": 0.95},
    "Üç yıllık çalışanın yıllık izni kaç gün?": {"d1": 0.88, "d2": 0.71, "d3": 0.02},
    "On yıllık çalışanın izni ne kadar?": {"d1": 0.62, "d2": 0.58, "d3": 0.03},
}


def sozcukler(metin):
    for isaret in ".,?":
        metin = metin.replace(isaret, "")
    return set(metin.lower().split())


# Her modül aynı sözleşmeye uyar: durum sözlüğünü ve ayarlarını alır,
# durumu güncelleyip döndürür.
def getir(durum, k):
    arama = sozcukler(durum["soru"])
    puan = {d: len(arama & sozcukler(m)) for d, m in BELGELER.items()}
    durum["parcalar"] = sorted(puan, key=lambda d: -puan[d])[:k]
    return durum


def yeniden_sirala(durum, ilk_n):
    puan = YENIDEN_SIRALAMA_PUANI[durum["soru"]]
    sirali = sorted(durum["parcalar"], key=lambda d: -puan[d])
    durum["parcalar"] = sirali[:ilk_n]
    return durum


def ofis_bilgisi(durum):
    durum["parcalar"] = ["ofis"]
    return durum


def uret(durum):  # SAHTE üretici: ilk parçanın metnini aynen döndürür
    ilk = durum["parcalar"][0]
    durum["cevap"] = OFIS_ADRESI if ilk == "ofis" else BELGELER[ilk]
    return durum


MODULLER = {"getir": getir, "yeniden_sirala": yeniden_sirala,
            "ofis_bilgisi": ofis_bilgisi, "uret": uret}

# Akışlar kod değil, veridir: (modül adı, ayarlar) listesi.
AKISLAR = {
    "basit": [("getir", {"k": 1}), ("uret", {})],
    "gelismis": [("getir", {"k": 3}), ("yeniden_sirala", {"ilk_n": 1}), ("uret", {})],
    "ofis": [("ofis_bilgisi", {}), ("uret", {})],
}


def calistir(akis_adi, soru):
    durum = {"soru": soru}
    for ad, ayarlar in AKISLAR[akis_adi]:
        durum = MODULLER[ad](durum, **ayarlar)
    return durum


def yonlendir(soru):  # koşullu akış için kural tabanlı yönlendirici
    return "ofis" if "adres" in soru.lower() else "gelismis"


soru = "Altı yıldır çalışan biri kaç gün izin alır?"
for akis in ["basit", "gelismis"]:
    d = calistir(akis, soru)
    print(f"{akis:9} -> {d['parcalar']} | {d['cevap']}")
print()
for soru in ["Ofisin adresi nedir?", "Hastalık izni için rapor gerekir mi?"]:
    akis = yonlendir(soru)
    print(f"{soru!r} -> {akis} -> {calistir(akis, soru)['cevap']}")
```

```text
basit     -> ['d1'] | Bir ile beş yıl arası çalışanların yıllık izni on dört gündür.
gelismis  -> ['d2'] | Beş ile on beş yıl arası çalışanların yıllık izni yirmi gündür.

'Ofisin adresi nedir?' -> ofis -> Moda Caddesi 12, Kadıköy
'Hastalık izni için rapor gerekir mi?' -> gelismis -> Hastalık izninde doktor raporu zorunludur.
```

Kodu adım adım okuyalım:

- `calistir`, akış listesindeki her (ad, ayarlar) çiftini sırayla alır, modülü `MODULLER` sözlüğünden bulur ve `**ayarlar` ile ayarlarını parametre olarak verir. `**` bir sözlüğü anahtar sözcüklü parametrelere açar: `{"k": 3}` verilince çağrı `getir(durum, k=3)` olur.
- "basit" akışında soru, üç parçadan hiçbiriyle ortak sözcük paylaşmıyor: soruda "izin" ve "çalışan" geçiyor, parçalarda "izni" ve "çalışanların". Türkçe eklerin sözcük eşleşmesini nasıl bozduğunu [Anahtar sözcükle getirme](./keyword-retrieval) sayfasında görebilirsiniz. Bütün puanlar 0 olduğu için `sorted` sırayı değiştirmez ve ilk parça d1 seçilir. Cevap yanlış: altı yıllık bir çalışanın izni 14 değil 20 gündür.
- "gelismis" akışı iki şeyi değiştiriyor: getiriciden üç aday istiyor ve araya bir yeniden sıralayıcı koyuyor. Hiçbir modülün kodu değişmedi; yalnızca akış listesi değişti. Yeniden sıralayıcı d2'yi öne taşıdı ve cevap doğru oldu.
- `yonlendir` koşullu akışın en basit halidir. Sorgu "adres" sözcüğünü içeriyorsa belge koleksiyonuna hiç gitmeyen "ofis" akışı çalışıyor, öbür sorular "gelismis" akışına gidiyor.

### Bir modülü değiştirip kazancı ölçmek

Modülerliğin asıl kazancı, iki yapılandırmayı aynı test kümesinde karşılaştırabilmektir. Aşağıdaki kod önceki kodun devamıdır. Dört soruluk küçük bir test kümesi ve her soru için doğru parça (elle etiketlendi) veriliyor. `olc` her akış için ilk sıradaki parçanın kaç soruda doğru olduğunu ve yeniden sıralayıcının toplam kaç (soru, parça) çifti puanladığını sayıyor; ikinci sayı, maliyetin kaba bir göstergesidir.

```python
TEST = [  # (soru, doğru parça): elle etiketlendi
    ("Altı yıldır çalışan biri kaç gün izin alır?", "d2"),
    ("Hastalık izni için rapor gerekir mi?", "d3"),
    ("Üç yıllık çalışanın yıllık izni kaç gün?", "d1"),
    ("On yıllık çalışanın izni ne kadar?", "d2"),
]


def olc(akis_adi):
    ayarlar = dict(AKISLAR[akis_adi])
    isabet = sum(calistir(akis_adi, soru)["parcalar"][0] == dogru for soru, dogru in TEST)
    cagri = ayarlar["getir"]["k"] * len(TEST) if "yeniden_sirala" in ayarlar else 0
    return isabet, cagri


for akis in ["basit", "gelismis"]:
    isabet, cagri = olc(akis)
    print(f"{akis:9} isabet@1 = {isabet}/{len(TEST)}  yeniden sıralanan çift = {cagri}")
```

```text
basit     isabet@1 = 1/4  yeniden sıralanan çift = 0
gelismis  isabet@1 = 3/4  yeniden sıralanan çift = 12
```

`dict(AKISLAR[akis_adi])` çift listesini sözlüğe çevirir; böylece akışta yeniden sıralama olup olmadığına ve getiricinin `k` ayarına kolayca bakılır. `True` Python'da 1 sayıldığı için `sum` doğru cevapları sayar.

Yeniden sıralayıcı eklemek isabeti 1/4'ten 3/4'e çıkardı, ama bedeli var: 12 ek model çalıştırması. Dördüncü soruda elle yazdığımız puanlar d1'i (0,62) d2'nin (0,58) önüne koyuyor, yani yeniden sıralayıcı da hata yapabiliyor. Gerçek bir sistemde aynı karşılaştırmayı yüzlerce soruluk bir test kümesiyle ve gecikmeyi de ölçerek yaparsınız; ölçüler [Getirme değerlendirmesi](./retrieval-evaluation) sayfasında anlatılıyor. Önemli olan, iki yapılandırmanın arasındaki tek farkın tek bir akış satırı olmasıdır: sonuçtaki farkı o satıra bağlayabilirsiniz.

::: tip Akılda tutun
Modülleri aynı girdi ve çıktı sözleşmesine uydurun ve akışı veri olarak tanımlayın. O zaman bir modülü eklemek, çıkarmak ya da değiştirmek tek satırlık bir değişikliktir ve etkisi aynı test kümesinde ölçülebilir.
:::

## Modüler RAG ne zaman gerekir?

Modüler düşünce her RAG sistemine yarar, ama modüler bir **çatı** kurmak her sisteme yaramaz. Gao ve arkadaşlarının saydığı yönlendirme, zamanlama ve birleştirme mekanizmaları, birden çok veri kaynağı, farklı soru türleri ya da çok adımlı akıl yürütme gerektiren sistemlerde anlam kazanır. Tek bir belge koleksiyonu üzerinde benzer sorulara cevap veren bir sistem için doğrusal bir hat çoğu zaman yeter.

Pratik bir yol şudur: önce basit bir doğrusal hat kurun ve bir test kümesiyle ölçün. Ölçüm belirli bir hata türünü gösterdiğinde (örneğin "ilgili parça getiriliyor ama ilk sırada değil"), o hatayı hedefleyen tek bir modül ekleyin ve yeniden ölçün. Hatalar soru türüne göre ayrışıyorsa yönlendirme ekleyin. Her ekleme, hem bir kazanç ölçüsüyle hem de gecikme ve maliyetle birlikte değerlendirilmelidir.

::: warning Her modül yeni bir hata kaynağıdır
Akışa eklenen her modül gecikme ekler, maliyet ekler ve kendi hatalarını getirir. Yanlış sınıflandıran bir yönlendirici, soruyu cevabın bulunmadığı bir kaynağa gönderir ve sonraki hiçbir modül bunu düzeltemez. Bu yüzden her modülün çıktısını ayrı ayrı kaydedin: yönlendiricinin seçtiği akış, getiricinin adayları, yeniden sıralayıcının sırası. Cevap yanlış çıktığında hatanın hangi modülde başladığını ancak böyle bulursunuz.
:::

::: warning Sözleşme kayması
Modüller aynı durum sözlüğünü paylaştığında, bir modülün beklediği anahtar başka bir modül tarafından yazılmamış olabilir. Örnekteki `uret`, `durum["parcalar"]` listesinin boş olmadığını varsayıyor; getirici hiç parça döndürmezse `IndexError` ile çöker. Modül sözleşmesini açıkça yazın (hangi anahtarları okur, hangilerini yazar) ve boş sonuç gibi sınır durumlarını her modülde ele alın.
:::

::: danger Yetki filtresi isteğe bağlı bir modül olmamalı
Akışları yapılandırmayla değiştirilebilir hale getirdiğinizde, bir kişinin yetki kontrolünü yapan adımı yanlışlıkla akıştan çıkarması da tek satırlık bir değişiklik olur. Getirme sonrasında "kullanıcının göremeyeceği parçaları ele" diye çalışan bir modül unutulursa, bir kiracının belgeleri başka bir kiracının cevabına girer. Yetki kontrolünü akışın içinde bir modül olarak değil, getiricinin kendisinde zorunlu bir filtre olarak uygulayın: getirici, kullanıcının kimliği olmadan çağrılamasın ve indeks sorgusuna kiracı ve yetki filtresini her zaman eklesin. Böylece hangi akış seçilirse seçilsin, yetkisiz parça hiçbir modüle ulaşmaz. Konu [RAG'de üst veri filtreleme](./metadata-filtering) ve [Çok kiracılı RAG](./multi-tenant-rag) sayfalarında ayrıntılı anlatılıyor.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Modüler RAG | modular RAG | RAG sistemini değiştirilebilir modüllerden ve bu modülleri yöneten akışlardan kurma yaklaşımı. |
| Modül | module | Bir sorgunun geçtiği büyük aşama: indeksleme, getirme öncesi, getirme, getirme sonrası, üretim. |
| Alt modül | sub-module | Bir modülün içindeki daha dar işlev grubu, örneğin sorgu genişletme. |
| Operatör | operator | Tek bir iş yapan en küçük birim, örneğin HyDE ya da RRF. |
| Düzenleme | orchestration | Öteki modüllerin ne zaman ve hangi sırayla çalışacağına karar veren modül. |
| Yönlendirme | routing | Bir sorgu için hangi akışın çalışacağını seçmek. |
| Zamanlama | scheduling | Ne zaman getirileceğine, ne zaman durulacağına karar vermek. |
| Birleştirme | fusion | Paralel dalların çıktılarını tek sonuca indirmek. |
| Akış kalıbı | flow pattern | Modüllerin doğrusal, koşullu, dallanan ya da döngülü düzeni. |

## Özet

::: tip Özet
- Gao ve arkadaşlarının 2023 derlemesi RAG'i basit, gelişmiş ve modüler olmak üzere üç paradigmaya ayırır. 2024 makalesine göre basit RAG gelişmiş RAG'in, gelişmiş RAG de modüler RAG'in özel durumudur.
- Modüler RAG sistemi modül, alt modül ve operatör olarak üç katmanda tanımlar. Altı üst modül indeksleme, getirme öncesi, getirme, getirme sonrası, üretim ve düzenlemedir.
- Düzenleme modülü metni işlemez; yönlendirme, zamanlama ve birleştirme ile akışı yönetir.
- Temel akış kalıpları doğrusal, koşullu, dallanan ve döngülüdür. Uyarlanabilir, düzeltici ve ajan tabanlı RAG bu kalıpların somut örnekleridir.
- Modülleri ortak bir sözleşmeye uydurup akışı veri olarak tanımlarsanız, bir modülü değiştirmek tek satırlık iş olur ve etkisi aynı test kümesinde ölçülebilir.
- Her modül gecikme, maliyet ve hata ekler. Yetki kontrolünü akıştan çıkarılabilecek bir modüle değil, getiricinin kendisine koyun.
:::

## Kaynaklar

- [Gao ve arkadaşları (2023): Retrieval-Augmented Generation for Large Language Models: A Survey (arXiv)](https://arxiv.org/abs/2312.10997)
- [Gao, Xiong, Wang ve Wang (2024): Modular RAG: Transforming RAG Systems into LEGO-like Reconfigurable Frameworks (arXiv)](https://arxiv.org/abs/2407.21059)
- [Modular RAG makalesinin HTML sürümü (arXiv)](https://arxiv.org/html/2407.21059v1)
