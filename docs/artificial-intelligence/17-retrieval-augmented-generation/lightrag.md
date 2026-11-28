---
title: LightRAG yaklaşımı (LightRAG)
description: LightRAG'in GraphRAG'in maliyet sorununa getirdiği çözüm, LLM ile çıkarma, anahtar-değer profilleme ve tekilleştirmeyle kurulan graf indeksi, yerel ve genel anahtar sözcüklerle iki düzeyli getirme, bir adım komşu genişletme, birleşimle artımlı güncelleme, Python ile local, global ve hybrid kiplerin karşılaştırılması, Türkçe büyük İ harfinin tekilleştirmeyi bozması, makalenin maliyet tahminleri ve LLM hakemli kazanma oranları, lightrag-hku kütüphanesi, çelişen ve eskiyen açıklamalar, yetki düzeylerinin karışması ve silme için kaynak izi.
---

# LightRAG yaklaşımı (LightRAG)

GraphRAG, belgelerden bir bilgi grafı kurup topluluk özetleriyle bütün derlemi kapsayan sorulara cevap verebiliyordu, ama iki bedeli vardı: sorgu başına çok sayıda özet okumak ve her yeni belgede toplulukları yeniden kurmak. LightRAG aynı grafı daha hafif kullanır: topluluk özeti yazmaz, soruyu biri belirli varlıklara, diğeri genel temalara bakan iki anahtar sözcük listesine böler ve yeni belgeleri grafa yalnızca ekleyerek günceller. Bu sayfada LightRAG'in indeksini, iki düzeyli getirmesini ve artımlı güncellemesini küçük örneklerle çalıştıracak, makalenin sonuçlarını sınırlarıyla birlikte okuyacaksınız.

::: info Bu konuda
- Hangi sorunu çözüyor
- İndeks: çıkarma, profilleme ve tekilleştirme
- İki düzeyli getirme (dual-level retrieval)
- Python ile local, global ve hybrid kipler
- Artımlı güncelleme (incremental update)
- Makalenin maliyet tahminleri ve sonuçları
- Kütüphane ve kullanım notları
- Tuzaklar ve güvenlik
:::

## Hangi sorunu çözüyor

Graf üzerinden getirmenin genel fikrini [Graf tabanlı getirme](./graph-based-retrieval) sayfasında, Microsoft'un yaklaşımını ise [GraphRAG yaklaşımı](./graphrag) sayfasında gördünüz. GraphRAG'de bir LLM metinden varlıkları ve ilişkileri çıkarır, Leiden algoritması grafı hiyerarşik topluluklara böler ve her topluluk için bir özet yazılır. Bütün derlemi ilgilendiren bir soru geldiğinde global arama bu özetlerin hepsini okur.

Bu tasarım iki yerde pahalıdır:

- **Sorgu sırasında.** Global arama, seçilen düzeydeki bütün topluluk özetlerini LLM'e gönderir. Derlem büyüdükçe soru başına okunan token sayısı ve LLM çağrısı sayısı da büyür.
- **Güncellemede.** Yeni bir belge eklendiğinde topluluk yapısı değişebilir. Topluluklar ve özetleri yeniden üretilmeden yeni bilgi global aramaya tam olarak yansımaz.

Guo, Xia, Yu, Ao ve Huang'ın "LightRAG: Simple and Fast Retrieval-Augmented Generation" makalesi (arXiv, Ekim 2024; Findings of EMNLP 2025) bu iki maliyeti hedefler. Makaleyi Pekin Posta ve Telekomünikasyon Üniversitesi ile Hong Kong Üniversitesi'nden yazarlar hazırladı. Yaklaşım grafı korur ama topluluk katmanını kaldırır: getirme doğrudan varlıklar ve ilişkiler üzerinde, vektör aramasıyla yapılır.

## İndeks: çıkarma, profilleme ve tekilleştirme

LightRAG'in indeksi üç adımla kurulur. Makale bu adımları R, P ve D harfleriyle gösterir.

<RagLightragIndexDiagram />

1. **Çıkarma (R).** Belgeler [parçalara](./document-chunking) bölünür ve bir LLM her parçadan varlıkları (düğümler) ve aralarındaki ilişkileri (kenarlar) çıkarır. Bu adım GraphRAG'deki çıkarma adımına benzer.
2. **Profilleme (P).** Profilleme (**profiling**) adımında LLM her düğüm ve her kenar için bir anahtar-değer (**key-value**) çifti yazar. Değer, bağlama girecek kısa bir açıklama metnidir. Varlıklarda anahtar yalnızca varlığın adıdır. İlişkilerde anahtar birden çok sözcük olabilir ve bağlı varlıklardan gelen genel temaları içerebilir; örneğin "Elif Kaya ile Hızlı Ödeme" ilişkisinin anahtarı "proje sorumluluğu, ürün geliştirme" olabilir.
3. **Tekilleştirme (D).** Tekilleştirme (**deduplication**) adımında farklı parçalardan gelen aynı varlıklar ve aynı ilişkiler birleştirilir. Böylece graf küçülür ve aynı kişi hakkında farklı belgelerde yazılanlar tek bir düğümde toplanır. [Belge tekilleştirme](./document-deduplication) belge düzeyinde, bu adım ise varlık düzeyinde çalışır.

Anahtarlar bir vektör veritabanında tutulur ve sorgu sırasında aranır; değerler ise bulunan düğüm ve kenarlarla birlikte bağlama girer. Bu ayrım LightRAG'in temel fikridir: arama kısa ve hedefli anahtarlarla yapılır, LLM'e ise daha zengin açıklamalar gider.

::: tip Akılda tutun
LightRAG'de varlıkların anahtarı adlarıdır, ilişkilerin anahtarları ise genel temalardır. Belirli bir kişiyi soran bir soru varlık anahtarlarıyla, bir eğilimi soran soru ilişki anahtarlarıyla eşleşir. İki düzeyli getirme (**dual-level retrieval**) bu ayrımın üzerine kurulur.
:::

## İki düzeyli getirme

Sorular iki türlüdür. "Elif Kaya şirkette ne iş yapıyor?" belirli bir varlığı sorar; cevap o varlığın çevresindedir. "Esnek çalışma şirketin ofis ve ekip düzenini nasıl etkiledi?" ise belirli bir adı geçmeyen, birçok varlığa yayılmış bir temayı sorar. LightRAG bu iki türü iki ayrı getirme düzeyiyle karşılar:

- **Düşük düzey getirme** (**low-level retrieval**) belirli varlıkları, özelliklerini ve ilişkilerini hedefler.
- **Yüksek düzey getirme** (**high-level retrieval**) daha geniş konuları ve temaları hedefler.

Sorgu sırasında akış şöyledir:

<RagLightragDualLevelDiagram />

1. **Anahtar sözcük çıkarma.** Bir LLM sorudan iki liste çıkarır: yerel anahtar sözcükler (**local keywords**), örneğin "Elif Kaya", ve genel anahtar sözcükler (**global keywords**), örneğin "esnek çalışma".
2. **Eşleştirme.** Vektör veritabanında yerel anahtar sözcükler varlıklarla, genel anahtar sözcükler ise ilişkilerle eşleştirilir.
3. **Komşu genişletme.** Bulunan düğümler ve kenarlar bir adım uzaklıktaki komşularıyla genişletilir. Böylece bir varlık bulunduğunda onu çevreleyen ilişkiler, bir ilişki bulunduğunda da onun iki ucundaki varlıklar bağlama girer.

Bu adımlar bağlamı oluşturur: bulunan varlıkların ve ilişkilerin profilleri ile onların çıkarıldığı özgün parçalar. Sorguyu iki türe ayırma fikri [Sorguyu anlama](./query-understanding) sayfasındaki sınıflandırmaya benzer, ama LightRAG soruyu bir türe yerleştirmez; iki listeyi birlikte çıkarır ve her birini kendi düzeyinde arar.

## Python ile local, global ve hybrid kipler

Aşağıdaki kod küçük bir indeksle iki düzeyli getirmeyi gösteriyor. Varlıklar ve ilişkiler bir LLM'in çıkaracağı biçimde **elle yazıldı**. Anahtar sözcük listeleri de bir LLM'den değil, **sahte** bir çıkarıcıdan, elle yazılmış bir sözlükten geliyor. Gerçek sistemdeki [gömme vektörü](./query-embedding) benzerliğinin yerine, her sözcüğün ilk beş harfine bakan kaba bir benzerlik kullanılıyor; bu, Türkçe eklerin bir kısmını atmanın en basit yoludur.

```python
import re

# ELLE YAZILDI: LLM'in parçalardan çıkarıp profillediği varlıklar. Anahtar ad, değer profil.
VARLIKLAR = {
    "Elif Kaya": "Ödeme Ekibi'nde kıdemli geliştirici.",
    "Hızlı Ödeme": "Mobil uygulamada tek dokunuşla ödeme projesi.",
    "Ödeme Ekibi": "Ödeme altyapısından sorumlu ekip.",
    "Uzaktan Çalışma Politikası": "Haftada üç gün evden çalışmaya izin verir.",
    "İzmir Ofisi": "Paylaşımlı masa düzeniyle çalışan ofis.",
    "Murat Demir": "İnsan kaynakları direktörü.",
}
# ELLE YAZILDI: ilişkiler. Üçüncü alan, ilişkinin dokunduğu genel temalardır (anahtarlar).
ILISKILER = [
    ("Elif Kaya", "Hızlı Ödeme", "proje sorumluluğu, ürün geliştirme"),
    ("Elif Kaya", "Ödeme Ekibi", "ekip yapısı"),
    ("Murat Demir", "Uzaktan Çalışma Politikası", "esnek çalışma, yönetim kararı"),
    ("Uzaktan Çalışma Politikası", "İzmir Ofisi", "esnek çalışma, ofis kullanımı"),
    ("Ödeme Ekibi", "Uzaktan Çalışma Politikası", "esnek çalışma, ekip düzeni"),
]


def kucuk(metin):
    """Türkçe küçük harf: Python'un lower() fonksiyonu İ ve I harflerini yanlış çevirir."""
    return metin.replace("İ", "i").replace("I", "ı").lower()


def kokler(metin):
    """Gömme vektörü yerine kaba bir benzerlik: her sözcüğün ilk 5 harfi."""
    return {s.split("'")[0][:5] for s in re.findall(r"[\w']+", kucuk(metin)) if len(s) > 2}


def benzerlik(anahtar_sozcuk, metin):
    a = kokler(anahtar_sozcuk)
    return len(a & kokler(metin)) / len(a)


def getir(yerel, genel, kip, esik=0.6):
    varliklar, iliskiler = set(), set()
    if kip in ("local", "hybrid"):
        # Düşük düzey: yerel anahtar sözcükler varlık adlarıyla eşleşir.
        for ad in VARLIKLAR:
            if any(benzerlik(k, ad) >= esik for k in yerel):
                varliklar.add(ad)
        # Bir adım genişletme: bulunan varlıklara değen ilişkiler ve komşular.
        for a, b, _ in ILISKILER:
            if a in varliklar or b in varliklar:
                iliskiler.add((a, b))
    if kip in ("global", "hybrid"):
        # Yüksek düzey: genel anahtar sözcükler ilişkilerin tema anahtarlarıyla eşleşir.
        for a, b, temalar in ILISKILER:
            if any(benzerlik(k, temalar) >= esik for k in genel):
                iliskiler.add((a, b))
    for a, b in iliskiler:  # ilişkilerin uç düğümleri de bağlama girer
        varliklar.update((a, b))
    return sorted(varliklar), sorted(iliskiler)


# SAHTE anahtar sözcük çıkarıcı: bir LLM'in döndüreceği listeler, ELLE YAZILDI.
SORULAR = {
    "Elif Kaya şirkette ne iş yapıyor?":
        (["Elif Kaya"], ["görev tanımı"]),
    "Esnek çalışma şirketin ofis ve ekip düzenini nasıl etkiledi?":
        (["şirket"], ["esnek çalışma", "ofis kullanımı"]),
}
for soru, (yerel, genel) in SORULAR.items():
    print(soru)
    print(f"  yerel: {yerel}  genel: {genel}")
    for kip in ("local", "global", "hybrid"):
        varliklar, iliskiler = getir(yerel, genel, kip)
        print(f"  {kip:6}: {len(varliklar)} varlık, {len(iliskiler)} ilişki")
        for a, b in iliskiler:
            print(f"          {a} -- {b}")
```

```text
Elif Kaya şirkette ne iş yapıyor?
  yerel: ['Elif Kaya']  genel: ['görev tanımı']
  local : 3 varlık, 2 ilişki
          Elif Kaya -- Hızlı Ödeme
          Elif Kaya -- Ödeme Ekibi
  global: 0 varlık, 0 ilişki
  hybrid: 3 varlık, 2 ilişki
          Elif Kaya -- Hızlı Ödeme
          Elif Kaya -- Ödeme Ekibi
Esnek çalışma şirketin ofis ve ekip düzenini nasıl etkiledi?
  yerel: ['şirket']  genel: ['esnek çalışma', 'ofis kullanımı']
  local : 0 varlık, 0 ilişki
  global: 4 varlık, 3 ilişki
          Murat Demir -- Uzaktan Çalışma Politikası
          Uzaktan Çalışma Politikası -- İzmir Ofisi
          Ödeme Ekibi -- Uzaktan Çalışma Politikası
  hybrid: 4 varlık, 3 ilişki
          Murat Demir -- Uzaktan Çalışma Politikası
          Uzaktan Çalışma Politikası -- İzmir Ofisi
          Ödeme Ekibi -- Uzaktan Çalışma Politikası
```

Çıktıdan üç sonuç çıkıyor:

- **Belirli soru, local kip.** "Elif Kaya" yerel anahtar sözcüğü aynı adlı varlıkla eşleşti. Bir adım genişletme, ona değen iki ilişkiyi ve bu ilişkilerin öteki uçlarını (Hızlı Ödeme, Ödeme Ekibi) ekledi. Genel anahtar sözcük "görev tanımı" hiçbir temaya uymadığı için global kip boş döndü.
- **Soyut soru, global kip.** "şirket" sözcüğü hiçbir varlık adına uymuyor; local kip boş kaldı. "esnek çalışma" ise üç ayrı ilişkinin temasıyla eşleşti ve bu ilişkilerin uçları dört varlığı bağlama taşıdı. Bu dört varlıktan hiçbirinin adı soruda geçmiyor; soru onlara temalar üzerinden ulaştı.
- **hybrid kip** iki dalın birleşimidir ve iki soruda da boş dönmedi. LightRAG'in kütüphanesinde varsayılan kip de, bu ikisine parçalarda vektör aramasını ekleyen `mix` kipidir.

Kodda iki küçük ayrıntı daha var. `kucuk` fonksiyonu, Python'un `lower()` fonksiyonunun Türkçe büyük İ ve I harflerini yanlış çevirmesini düzeltiyor; bunun neden önemli olduğunu bir sonraki örnekte göreceksiniz. `VARLIKLAR` sözlüğündeki profiller aramada kullanılmıyor: arama yalnızca anahtarlarla (adlarla) yapılıyor, profiller ise bulunan varlıklarla birlikte bağlama girecek metindir.

## Artımlı güncelleme

LightRAG'in artımlı güncellemesinde (**incremental update**) yeni bir belge, indekslemenin aynı adımlarından geçer: çıkarma, profilleme ve tekilleştirme. Çıkan düğümler ve kenarlar mevcut grafa, düğüm kümelerinin ve kenar kümelerinin birleşimi (**union**) alınarak eklenir. Eski belgeler yeniden işlenmez ve yeniden kurulacak bir topluluk yapısı da yoktur. Artımlı indekslemenin genel sorunları [Artımlı indeksleme](./incremental-indexing) sayfasında.

Aşağıdaki kod iki belgeyi sırayla grafa ekliyor, sonra birinci belgeyi siliyor. Her açıklama, geldiği belgenin kimliğiyle birlikte saklanıyor. Çıkarım sonuçları bir LLM'den değil, elle yazıldı.

```python
dugumler = {}  # anahtar -> {"ad": ..., "aciklamalar": [(belge, metin), ...]}
kenarlar = {}  # (anahtar1, anahtar2) -> [(belge, metin), ...]


def kucuk(metin):
    return metin.replace("İ", "i").replace("I", "ı").lower()


def anahtar(ad):
    """Tekilleştirme anahtarı: Türkçe küçük harf, fazla boşluklar tek boşluk."""
    return " ".join(kucuk(ad).split())


def ekle(belge, varliklar, iliskiler):
    """Yeni belgenin çıkarımını grafa birleşimle ekler; eski hiçbir şey yeniden işlenmez."""
    for ad, aciklama in varliklar:
        d = dugumler.setdefault(anahtar(ad), {"ad": ad, "aciklamalar": []})
        d["aciklamalar"].append((belge, aciklama))
    for a, b, aciklama in iliskiler:
        k = tuple(sorted((anahtar(a), anahtar(b))))
        kenarlar.setdefault(k, []).append((belge, aciklama))


def sil(belge):
    """Belgenin katkılarını çıkarır; başka kaynağı kalmayan düğüm ve kenarı siler."""
    for k in list(kenarlar):
        kenarlar[k] = [x for x in kenarlar[k] if x[0] != belge]
        if not kenarlar[k]:
            del kenarlar[k]
    for k in list(dugumler):
        d = dugumler[k]
        d["aciklamalar"] = [x for x in d["aciklamalar"] if x[0] != belge]
        if not d["aciklamalar"]:
            del dugumler[k]


def durum(baslik):
    print(f"{baslik}: {len(dugumler)} düğüm, {len(kenarlar)} kenar")


# SAHTE çıkarım sonuçları: bir LLM'in iki belgeden çıkaracağı varlık ve ilişkiler, ELLE YAZILDI.
ekle("B1", [("Elif Kaya", "Ödeme Ekibi'nde geliştirici."),
            ("Ödeme Ekibi", "Ödeme altyapısından sorumlu ekip."),
            ("Hızlı Ödeme", "Mobil ödeme projesi.")],
     [("Elif Kaya", "Ödeme Ekibi", "Elif Kaya Ödeme Ekibi'nde çalışır."),
      ("Elif Kaya", "Hızlı Ödeme", "Elif Kaya projeyi yönetir.")])
durum("B1 sonrası")

ekle("B2", [("ELİF KAYA", "Mart 2026'da Platform Ekibi'ne geçti."),
            ("Platform Ekibi", "Bulut altyapısı ekibi.")],
     [("ELİF KAYA", "Platform Ekibi", "Elif Kaya Platform Ekibi'nde çalışır.")])
durum("B2 sonrası")
print("  'ELİF KAYA'.lower():", repr("ELİF KAYA".lower()),
      "eşleşir mi:", "ELİF KAYA".lower() == "elif kaya")
for belge, metin in dugumler["elif kaya"]["aciklamalar"]:
    print(f"  Elif Kaya [{belge}] {metin}")

sil("B1")
durum("B1 silindikten sonra")
for belge, metin in dugumler["elif kaya"]["aciklamalar"]:
    print(f"  Elif Kaya [{belge}] {metin}")
```

```text
B1 sonrası: 3 düğüm, 2 kenar
B2 sonrası: 4 düğüm, 3 kenar
  'ELİF KAYA'.lower(): 'eli̇f kaya' eşleşir mi: False
  Elif Kaya [B1] Ödeme Ekibi'nde geliştirici.
  Elif Kaya [B2] Mart 2026'da Platform Ekibi'ne geçti.
B1 silindikten sonra: 2 düğüm, 1 kenar
  Elif Kaya [B2] Mart 2026'da Platform Ekibi'ne geçti.
```

Satır satır okuyalım:

- **B2 sonrası** grafta 4 düğüm var, 5 değil. İkinci belgedeki "ELİF KAYA" mevcut "Elif Kaya" düğümüyle birleşti; yalnızca "Platform Ekibi" yeni düğüm olarak eklendi. `setdefault`, anahtar sözlükte yoksa verilen boş değeri ekleyip onu, varsa mevcut değeri döndürür; birleşim bu tek satırla yapılıyor.
- **Python'un `lower()` fonksiyonu** "ELİF KAYA"yı "elif kaya"ya değil, i harfinin üstünde ayrı bir nokta işareti taşıyan bir metne çeviriyor ve iki metin eşit çıkmıyor. Tekilleştirme anahtarı `lower()` ile kurulsaydı, aynı kişi grafta iki ayrı düğüm olurdu. `kucuk` fonksiyonu İ'yi i'ye, I'yı ı'ya önceden çevirerek bunu önlüyor.
- **Elif Kaya düğümünde iki açıklama** var ve ikisi çelişiyor: biri Ödeme Ekibi'nde olduğunu, öteki Platform Ekibi'ne geçtiğini söylüyor. Birleşim hiçbir şeyi silmez; eski olgu yeni olguyla yan yana durur ve grafta Elif Kaya hem Ödeme Ekibi'ne hem Platform Ekibi'ne bağlıdır.
- **B1 silindikten sonra** yalnızca B1'den gelen açıklamalar ve kenarlar gitti. Ödeme Ekibi ve Hızlı Ödeme düğümlerinin başka kaynağı olmadığı için onlar da silindi; Elif Kaya ise B2'deki açıklamasıyla kaldı. Bu, ancak her açıklamanın kaynağı ayrı saklandığı için mümkün oldu.

::: tip Akılda tutun
Birleşimle güncelleme hızlıdır, çünkü yalnızca yeni belge işlenir. Ama birleşim yalnızca ekler: eski ve yeni olgular yan yana kalır. Silmeyi ve düzeltmeyi mümkün kılan şey, her açıklamanın hangi belgeden geldiğini saklamaktır.
:::

## Makalenin maliyet tahminleri

Makale, maliyet karşılaştırmasını UltraDomain'in hukuk (Legal) veri kümesi üzerinden yapar. Aşağıdaki sayılar makalenin hesapladığı tahminlerdir, ölçülmüş fatura değil:

| | GraphRAG | LightRAG |
| --- | --- | --- |
| Getirme | 610 düzey-2 topluluk, her biri yaklaşık 1.000 token: yaklaşık 610.000 token ve yüzlerce API çağrısı | 100'den az token ve tek API çağrısı |
| Güncelleme | Aynı büyüklükte yeni bir veri için topluluk raporlarını yeniden üretmek: yaklaşık 1.399 × 2 × 5.000 token | Yeni varlık ve ilişkiler mevcut grafa eklenir, tam yeniden kurulum yok |

Makalenin LightRAG için saydığı tek API çağrısı, anahtar sözcük üretimi içindir; cevabı yazan son LLM çağrısı iki yaklaşımda da ayrıca vardır. Makale LightRAG'in güncelleme maliyeti için ayrı bir token sayısı vermez. İndekslemenin kendisi ise hala pahalıdır: her parça için çıkarma ve profilleme bir LLM çağrısı gerektirir. LightRAG'in kazancı, GraphRAG'deki topluluk özetleme katmanından ve global aramanın bütün özetleri okumasından kurtulmaktır. GraphRAG'in indeksleme maliyetine ait kaba bir hesabı [GraphRAG yaklaşımı](./graphrag) sayfasında yaptık.

## Makalenin sonuçları

Değerlendirme dört UltraDomain veri kümesinde yapıldı: tarım (12 belge, 2.017.886 token), bilgisayar bilimi (10 belge, 2.306.535 token), hukuk (94 belge, 5.081.069 token) ve karma bir küme (61 belge, 619.009 token). Her veri kümesi için otomatik üretilmiş 125 soru var. Hakem GPT-4o-mini'dir; iki cevabı kapsamlılık (**comprehensiveness**), çeşitlilik (**diversity**), okuru güçlendirme (**empowerment**) ve genel kalite ölçütleriyle karşılaştırır ve konum yanlılığını azaltmak için cevapların sırası değiştirilir.

LightRAG'in genel ölçütte karşılaştırılan yöntemlere karşı kazanma oranları (Guo ve arkadaşları, Findings of EMNLP 2025):

| Karşılaştırılan | Tarım | Bilgisayar bilimi | Hukuk | Karma |
| --- | --- | --- | --- | --- |
| NaiveRAG | %67,6 | %61,2 | %84,8 | %60,0 |
| RQ-RAG | %67,6 | %62,0 | %85,6 | %60,0 |
| HyDE | %75,2 | %58,4 | %73,6 | %57,6 |
| GraphRAG | %54,8 | %52,0 | %52,8 | %49,6 |

Tabloyu okurken üç noktaya dikkat edin:

- **Basit RAG'e karşı fark büyüktür**, özellikle en büyük derlem olan hukuk kümesinde. Bütün derleme yayılan sorularda parça tabanlı getirmenin zorlandığını [Basit RAG](./naive-rag) ve [HyDE](./hyde) sayfalarındaki yöntemlerle karşılaştırarak düşünebilirsiniz.
- **GraphRAG'e karşı sonuç başa baş gibidir**: %50'nin hemen üstünde üç küme ve karma kümede GraphRAG'in üstün geldiği bir sonuç. LightRAG'in asıl iddiası GraphRAG'den çok daha iyi cevap değil, benzer kalitede cevabı çok daha düşük sorgu ve güncelleme maliyetiyle vermektir.
- **Hakem bir LLM'dir ve doğru cevap yoktur.** Sorular otomatik üretildi ve cevaplar bir referansla değil, birbiriyle karşılaştırıldı. Kapsamlılık ve çeşitlilik gibi ölçütler uzun ve çok konulu cevapları ödüllendirebilir; olgusal doğruluğu ölçmez. Kendi veriniz için [RAG değerlendirmesi](./rag-evaluation) sayfasındaki gibi doğru cevaplı bir test kümesi kurun.

Makalenin ablasyon (**ablation**) deneyleri, yani bir bileşeni çıkarıp etkisini ölçen deneyler, her düzeyin katkısını gösterir. Yüksek düzey getirme kaldırıldığında performans neredeyse bütün veri kümelerinde ve ölçütlerde belirgin biçimde düştü. Düşük düzey getirme kaldırıldığında cevaplar kapsamlı kaldı ama ayrıntı kaybetti. Özgün parçalar bağlamdan çıkarıldığında ise belirgin bir düşüş olmadı, hatta tarım ve karma kümelerde küçük artışlar görüldü; yazarlar bunu graf çıkarımının önemli bilgiyi zaten taşımasına bağlar.

## Kütüphane ve kullanım notları

Yazarların açık kaynak uygulaması GitHub'da `HKUDS/LightRAG` deposundadır ve PyPI'da `lightrag-hku` adıyla yayımlanır. Aralık 2026 itibarıyla PyPI'daki son sürüm 1.5.8'dir (23 Kasım 2026), lisansı MIT'dir ve Python 3.11 ya da üstünü ister. Depo README'sinden (Aralık 2026) birkaç not:

- **Sorgu kipleri:** `local` (belirli varlıklar ve yerel bağlam), `global` (temalar ve belgeler arası ilişkiler), `hybrid` (ikisinin birleşimi), `naive` (graf kullanmayan, parçalarda vektör araması yapan klasik RAG) ve `mix` (local, global ve naive sonuçlarını birleştiren tam kip). Varsayılan kip `mix`'tir.
- **Gömme modeli:** README, gömme modelinin belgeler indekslenmeden önce seçilmesini ve sorgularda da aynı modelin kullanılmasını ister. Model değişirse vektörler yeniden üretilmelidir; README bunun için çalışma klasörünü silmek yerine `lightrag-rebuild-vdb` aracını önerir. Bir modelin ürettiği vektörler başka bir modelle kullanılamaz; nedenini [Yeniden indeksleme](./re-indexing) sayfasında görebilirsiniz.
- **Başlatma:** README, depolar başlatılmadan (`await rag.initialize_storages()`) kütüphaneyi kullanmayı sık yapılan bir hata olarak anar.
- **Model boyutu:** README, kütüphanenin 30B parametreli açık kaynak bir LLM ile de yüksek kalite verebileceğini söyler ve yerel çalıştırmada çıkarma için Qwen3-30B-A3B-Instruct modelini "makul bir alt sınır" olarak anar. Çıkarma adımı küçük modellerde zayıfladığında grafın kalitesi de düşer.

Kütüphane hızlı değişiyor; kod yazmadan önce kurduğunuz sürümün README'sini ve örneklerini okuyun.

## Ne zaman seçilir

LightRAG, metinden kurulan bir grafın faydasını isteyip GraphRAG'in topluluk özetleme maliyetini ve yavaş güncellemesini taşımak istemediğiniz durumlar için uygundur: belgeleri sık değişen, hem belirli varlıklar hem de genel temalar hakkında soru alan derlemler. Sorularınız neredeyse hep tek bir parçadan cevaplanabiliyorsa graf kurmanın getirisi azdır; basit RAG ve [hibrit getirme](./hybrid-retrieval) daha ucuzdur. Elinizde hazır, yapılandırılmış bir bilgi grafı varsa, metinden graf üretmek yerine [Bilgi grafıyla RAG](./knowledge-graph-rag) sayfasındaki gibi o grafı sorgulayın.

::: warning Birleşim çelişkileri ve eskimiş olguları biriktirir
Artımlı güncelleme yalnızca ekler. Bir çalışan ekip değiştirdiğinde ya da bir politika güncellendiğinde eski açıklama silinmez, yenisinin yanına eklenir; Python örneğindeki Elif Kaya düğümü gibi. Model iki çelişkili açıklamadan birini seçebilir ya da ikisini birleştirip yanlış bir cevap kurabilir. Her açıklamayla birlikte kaynak belgeyi ve tarihini saklayın, bağlama tarihle birlikte koyun ve bir belgenin yeni sürümü geldiğinde eski sürümün katkılarını silin. Zamanla değişen olgular için [Zamana duyarlı RAG](./temporal-rag) sayfasına bakın.
:::

::: warning Ad birleştirme Türkçede kendiliğinden doğru çalışmaz
Tekilleştirme aynı adı aynı anahtara çevirmeye dayanır. Python'un `lower()` fonksiyonu Türkçe İ ve I harflerini yanlış çevirdiği için "ELİF KAYA" ile "Elif Kaya" iki ayrı düğüm olabilir; "Elif Kaya'nın" gibi ekli adlar ve "E. Kaya" gibi kısaltmalar da öyle. Çıkarma prompt'undan adları ek almadan ve tam biçimde yazmasını isteyin, anahtarı Türkçe kurallarla küçük harfe çevirin ve birleşmesi gereken ama birleşmemiş adlara periyodik olarak bakın.
:::

::: warning Anahtar sözcük çıkarma tek hata noktasıdır
Getirmenin tamamı, soru başına bir kez çağrılan anahtar sözcük çıkarıcıya bağlıdır. Örnekteki "görev tanımı" gibi graf anahtarlarıyla örtüşmeyen bir liste gelirse ilgili dal boş döner ve model cevabı bağlamsız yazmaya çalışır. Boş getirmeleri kaydedin ve izleyin; `mix` gibi parçalarda vektör aramasını da içeren bir kip, iki dal da boş kaldığında bir güvenlik ağı sağlar.
:::

## Güvenlik

::: danger Birleştirilen profiller farklı yetki düzeylerini karıştırır
Tekilleştirme, aynı kişi hakkında farklı belgelerde yazılanları tek bir düğümde toplar. Elif Kaya'nın düğümüne hem herkese açık ekip sayfasından hem de yalnızca İK'nın görebildiği bir performans değerlendirmesinden açıklama gelebilir. Düğüm bağlama girdiğinde ikisi birlikte girer ve yetkisi olmayan bir kullanıcının sorusuna cevap olarak gizli bilgi sızar. Düzeltme: her açıklamayı ve kenarı kaynak belgenin erişim etiketiyle birlikte saklayın ve getirme sırasında, bağlama yalnızca kullanıcının görebildiği kaynaklardan gelen açıklamaları koyun; kiracılar arasında ise ayrı graflar kullanın. Bu işe yarar, çünkü yetki filtresi model çalışmadan önce uygulanır; bağlama girmeyen bir açıklama cevaba sızamaz. Ayrıntılar [Çok kiracılı RAG](./multi-tenant-rag) ve [RAG'de üst veri filtreleme](./metadata-filtering) sayfalarında.
:::

::: danger Kaynak izi olmadan silme yapılamaz
Bir kişi kendisiyle ilgili verilerin silinmesini istediğinde ya da hatalı bir belge geri çekildiğinde, o belgeden grafa ne girdiyse çıkarılabilmelidir. Açıklamalar birleştirilirken kaynakları atılırsa, ya da birden çok açıklama bir LLM ile tek bir özete dönüştürülürse, hangi cümlenin hangi belgeden geldiği kaybolur ve silme ancak bütün grafı yeniden kurarak yapılabilir. Düzeltme: Python örneğindeki gibi her açıklamayı ve kenarı kaynak belge kimliğiyle saklayın; özet üretiyorsanız özeti türetilmiş veri sayın ve kaynaklarından biri silindiğinde yeniden üretin. Bu işe yarar, çünkü silme işlemi yalnızca o belgenin katkılarını hedefler ve başka kaynağı kalmayan düğümleri de kaldırır. Konunun geneli [Belge silme](./document-deletion) sayfasında.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| İki düzeyli getirme | dual-level retrieval | Belirli varlıkları ve genel temaları iki ayrı düzeyde arayan getirme. |
| Düşük düzey getirme | low-level retrieval | Yerel anahtar sözcükleri varlıklarla eşleştiren düzey. |
| Yüksek düzey getirme | high-level retrieval | Genel anahtar sözcükleri ilişkilerin tema anahtarlarıyla eşleştiren düzey. |
| Yerel anahtar sözcük | local keyword | Sorudaki belirli varlıklara işaret eden sözcük. |
| Genel anahtar sözcük | global keyword | Sorunun konusunu ya da temasını anlatan sözcük. |
| Profilleme | profiling | Her düğüm ve kenar için anahtar-değer çifti yazmak. |
| Anahtar-değer çifti | key-value pair | Aramada kullanılan anahtar ile bağlama giren açıklama metni. |
| Artımlı güncelleme | incremental update | Yeni belgeyi grafı yeniden kurmadan, birleşimle eklemek. |
| Birleşim | union | İki kümenin bütün elemanlarını tekrarsız toplamak. |
| Ablasyon | ablation | Bir bileşeni çıkarıp etkisini ölçen deney. |

## Özet

::: tip Özet
- LightRAG (Guo ve arkadaşları, Findings of EMNLP 2025) metinden kurulan bir graf kullanır ama GraphRAG'in topluluk özetlerini kaldırır.
- İndeks üç adımla kurulur: LLM ile çıkarma, anahtar-değer profilleme ve tekilleştirme. Varlıkların anahtarı adları, ilişkilerin anahtarları genel temalardır.
- Getirme iki düzeylidir: yerel anahtar sözcükler varlıklarla, genel anahtar sözcükler ilişkilerle eşleşir ve sonuçlar bir adım komşularla genişletilir.
- Yeni belgeler grafa birleşimle eklenir; eski belgeler yeniden işlenmez. Birleşim çelişkileri biriktirir, silme için her açıklamanın kaynağı saklanmalıdır.
- Makalenin tahminine göre getirme maliyeti GraphRAG'den çok daha düşüktür; LLM hakemli karşılaştırmada basit RAG'i belirgin biçimde, GraphRAG'i ise başa baş geçer.
- Türkçede ad birleştirme, yetki etiketlerinin korunması ve anahtar sözcük çıkarıcının hataları ayrıca ele alınmalıdır.
:::

## Kaynaklar

- [Guo ve arkadaşları (2024): LightRAG: Simple and Fast Retrieval-Augmented Generation (arXiv)](https://arxiv.org/abs/2410.05779)
- [Guo ve arkadaşları (2025): LightRAG, Findings of EMNLP 2025 (ACL Anthology)](https://aclanthology.org/2025.findings-emnlp.568/)
- [HKUDS/LightRAG (GitHub)](https://github.com/HKUDS/LightRAG)
- [PyPI: lightrag-hku](https://pypi.org/project/lightrag-hku/)
- [Edge ve arkadaşları (2024): From Local to Global: A Graph RAG Approach to Query-Focused Summarization (arXiv)](https://arxiv.org/abs/2404.16130)
