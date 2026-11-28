---
title: RAG mimarisi (RAG Architecture)
description: Bir RAG sisteminin bileşenleri (kaynaklar, veri alımı, gömme modeli, indeks, getirici, yeniden sıralayıcı, prompt kurucu, LLM ve denetim), her bileşenin girdisi ve çıktısı, bileşenler arasındaki sözleşme olarak parça kaydı, Python'da değiştirilebilir bileşenlerle küçük bir RAG ve getirmede yetki filtresi, LlamaIndex ve LangChain'deki karşılıklar, temel mimari kararlar, tuzaklar ve güvenlik.
---

# RAG mimarisi (RAG Architecture)

Önceki sayfadaki küçük RAG programı tek bir dosyaydı ve her şey aynı yerde oluyordu. Gerçek bir sistemde belgeleri okuyan kod, aramayı yapan kod ve modeli çağıran kod farklı zamanlarda, çoğu zaman farklı sunucularda çalışır. Bu sayfada bir RAG sistemini oluşturan bileşenleri, her birinin ne aldığını ve ne verdiğini, aralarında hangi bilginin taşınması gerektiğini ve bileşenleri nasıl birbirinden bağımsız tutacağınızı göreceksiniz.

::: info Bu konuda
- Bileşenlere genel bakış
- Her bileşenin girdisi ve çıktısı
- Bileşenler arasındaki sözleşme: parça kaydı
- Python ile değiştirilebilir bileşenler ve yetki filtresi
- Çerçevelerdeki karşılıklar: LlamaIndex ve LangChain
- Temel mimari kararlar
- Tuzaklar ve güvenlik
:::

## Bileşenlere genel bakış

Bir RAG sisteminin bileşenleri iki gruba ayrılır. Bir grup, belgeler değiştiğinde ya da belli aralıklarla, kullanıcıdan bağımsız olarak çalışır ve belgeleri aranabilir hale getirir. Bu işe indeksleme (**indexing**) denir. Diğer grup her kullanıcı isteğinde çalışır: soruya göre parça getirir, prompt'u kurar ve cevabı üretir. İki grubu birbirine bağlayan tek şey indekstir.

<RagRagArchitectureComponentsDiagram />

**İndeksleme tarafı:**

- **Kaynaklar (sources):** Bilginin asıl durduğu yerler: dosya sunucuları, wiki sayfaları, PDF'ler, veritabanları, destek kayıtları, web sayfaları. RAG sistemi bu kaynakların sahibi değildir; onlardan okur.
- **Veri alımı (data ingestion):** Belgeleri kaynaklarından okuyan, metne çeviren, temizleyen, üst veriyle (**metadata**) zenginleştiren ve parçalara bölen hat. Ayrıntıları [Veri alımı](./data-ingestion) ve [Belgeyi parçalama](./document-chunking) sayfalarında.
- **Gömme modeli (embedding model):** Her parçayı, anlamını temsil eden bir sayı dizisine, yani gömme vektörüne (**embedding**) çevirir. Gömme modelleri [Gömme modelleri](../16-embeddings-and-vector-databases/embedding-models) konusunda anlatıldı.
- **İndeks (index):** Parçaların metnini, vektörlerini ve üst verisini aranabilir biçimde saklar. Çoğu zaman bir vektör veritabanıdır (bkz. [Vektör veritabanları](../16-embeddings-and-vector-databases/vector-databases)); anahtar sözcük araması için yanında bir tam metin indeksi de bulunabilir.

**Sorgu tarafı:**

- **Getirici (retriever):** Soruyu alır, indeksi arar ve en ilgili ilk k parçayı (**top-k**) döndürür. Arama yoğun (vektör), seyrek (anahtar sözcük) ya da ikisinin birleşimi olabilir. Getirmeden önce soru temizlenebilir ya da yeniden yazılabilir (bkz. [Sorgu işleme](./query-processing)).
- **Yeniden sıralayıcı (reranker):** İsteğe bağlıdır. Getiricinin bulduğu adayları daha pahalı ama daha doğru bir modelle yeniden puanlar (bkz. [RAG'de yeniden sıralama](./reranking)).
- **Prompt kurucu (prompt builder):** Talimatı, seçilen parçaları ve soruyu modele gidecek prompt'ta birleştirir. Parçaların sırası, biçimi ve token bütçesine sığdırılması bu bileşenin işidir (bkz. [Bağlamı birleştirme](./context-assembly) ve [Bağlam ekleme](./context-injection)).
- **LLM:** Cevabı üretir (bkz. [Cevap üretme](./answer-generation)).
- **Denetim (post-processing):** Cevabı kullanıcıya göndermeden önce kontrol eder: atıflar gerçekten bağlamdaki parçalara mı işaret ediyor, cevap istenen biçimde mi, gösterilmemesi gereken bir şey var mı?

Bütün bileşenleri kesen ortak işler de vardır: **yetki denetimi** (kullanıcı hangi belgeleri görebilir?), **kayıt ve izleme** (hangi soruya hangi parçalar getirildi, model ne cevap verdi?), **önbellek** (aynı işi tekrar yapmamak; bkz. [RAG'de önbellekleme](./rag-caching)) ve **değerlendirme** (sistem iyi çalışıyor mu?; bkz. [RAG değerlendirmesi](./rag-evaluation)).

::: tip Akılda tutun
Bir RAG sistemi iki yarıdan oluşur: belgeleri aranabilir hale getiren indeksleme tarafı ve her istekte çalışan sorgu tarafı. İki yarı yalnızca indeks üzerinden konuşur.
:::

## Her bileşenin girdisi ve çıktısı

Bir bileşeni anlamanın en kısa yolu, ne aldığına ve ne verdiğine bakmaktır. Aşağıdaki tablo, sorunu hangi bileşende aramanız gerektiğini bulmak için de işe yarar.

| Bileşen | Girdi | Çıktı | Ayrıntılı sayfa |
| --- | --- | --- | --- |
| Veri alımı | Kaynaktaki dosya ya da kayıt | Temiz metin, üst veri ve parçalar | [Veri alımı](./data-ingestion) |
| Gömme modeli | Parça metni | Parçanın vektörü | [Belge gömme](./document-embedding) |
| İndeks | Parça, vektör, üst veri | Aranabilir kayıtlar | [Belge indeksleme](./document-indexing) |
| Getirici | Soru (ya da sorgu), k, filtreler | Puanlı ilk k parça | [Getirme hattı](./retrieval-pipeline) |
| Yeniden sıralayıcı | Soru ve aday parçalar | Yeniden sıralanmış parçalar | [RAG'de yeniden sıralama](./reranking) |
| Prompt kurucu | Talimat, parçalar, soru | Modele gidecek mesajlar | [Bağlam ekleme](./context-injection) |
| LLM | Prompt | Cevap metni | [Cevap üretme](./answer-generation) |
| Denetim | Cevap ve kullanılan parçalar | Doğrulanmış, biçimlendirilmiş cevap | [Üretim hattı](./generation-pipeline) |

Tablodaki "Getirici" satırında girdinin "soru" değil "sorgu" olabildiğine dikkat edin. Kullanıcının yazdığı soru ile indekste aranan sorgu aynı şey olmak zorunda değildir. "Peki ya geçen yılki?" gibi sohbete bağlı bir soru, arama için önce tek başına anlaşılır bir sorguya çevrilir (bkz. [Sorguyu yeniden yazma](./query-rewriting)).

## Bileşenler arasındaki sözleşme: parça kaydı

Bileşenler birbirine veri aktarır ve bu verinin biçimi, aralarındaki sözleşmedir. RAG'de bu sözleşmenin merkezinde **parça kaydı** durur: indekse yazılan ve getiricinin döndürdüğü kayıt. Yeni başlayanların sık yaptığı hata, bu kayda yalnızca metni ve vektörü koymaktır. Oysa hattın sonraki adımları parçayla ilgili başka bilgilere de ihtiyaç duyar:

<RagRagArchitectureChunkRecordDiagram />

- **Kimlik:** Model cevabında bir parçaya atıf yaptığında, hangi parçayı kastettiğini kimlikle söyler. Bir belge silindiğinde, ona ait bütün parçaları kimlik üzerinden bulup silersiniz (bkz. [Belge silme](./document-deletion)).
- **Belge ve sürüm:** Kullanıcıya "bu bilgi `izin_politikasi.md` dosyasından" diyebilmek ve aynı belgenin eski sürümünü cevaptan uzak tutabilmek için gerekir (bkz. [Belge sürümleme](./document-versioning)).
- **Tarih:** "Son altı aydaki duyurular" gibi soruları cevaplamak ya da eski bilgiyi geriye itmek için (bkz. [Zamana duyarlı RAG](./temporal-rag)).
- **Erişim bilgisi:** Parçayı hangi kullanıcının ya da grubun görebileceği. Getirici bu alana bakarak kullanıcının göremeyeceği parçaları daha aramadan eler.

Bu alanların hepsi indeksleme sırasında, veri alımı hattında doldurulur. Sonradan eklemek, bütün belgeleri yeniden işlemek demektir. Hangi üst verinin saklanacağı [Belge üst verisi](./document-metadata) sayfasında ayrıntılı anlatılıyor.

::: tip Akılda tutun
Parça kaydı, RAG bileşenleri arasındaki sözleşmedir. Kimlik, belge, sürüm, tarih ve erişim bilgisini daha indekslerken parçaya ekleyin; hattın sonundaki atıf, silme ve yetki işleri bu alanlara dayanır.
:::

## Python ile değiştirilebilir bileşenler

İyi bir mimaride her bileşen, ötekilerin iç ayrıntısını bilmez; yalnızca birbirlerine verdikleri sözü bilir. Böylece bir getiriciyi daha iyisiyle değiştirdiğinizde prompt kurucuya ya da modele dokunmanız gerekmez. Aşağıdaki program bunu küçük ölçekte gösteriyor. İlk parça, parça kaydını ve iki farklı getiriciyi tanımlıyor:

- `Parca` ve `Sonuc`, `dataclass` ile tanımlanmış basit kayıtlar. `erisim` alanı, parçayı hangi grubun görebileceğini söylüyor.
- `Getirici`, `typing.Protocol` ile yazılmış bir arayüz: "`getir(soru, k, gruplar)` metodu olan her nesne bir getiricidir" diyor. Protocol, Python'a bir sınıfın hangi metotları sağlaması gerektiğini anlatmanın standart kütüphanedeki yoludur.
- `SayimGetirici` sözcük sayımı vektörleri ve kosinüs benzerliğiyle, `OrtakSozcukGetirici` yalnızca ortak sözcük sayısıyla puanlıyor. İkisi de **yetki filtresini getirme sırasında** uyguluyor: kullanıcının gruplarında olmayan parçalar puanlanmadan atlanıyor.

```python
import math
import re
from collections import Counter
from dataclasses import dataclass
from typing import Protocol


@dataclass
class Parca:
    kimlik: str
    kaynak: str
    metin: str
    erisim: str  # bu parçayı hangi grup görebilir?


@dataclass
class Sonuc:
    parca: Parca
    puan: float


def sozcukler(metin):
    return re.findall(r"\w+", metin.lower())


class Getirici(Protocol):
    def getir(self, soru: str, k: int, gruplar: set) -> list: ...


class SayimGetirici:
    """Sözcük sayımı vektörleri ve kosinüs benzerliğiyle arar."""

    def __init__(self, parcalar):
        self.parcalar = parcalar

    def getir(self, soru, k, gruplar):
        s = Counter(sozcukler(soru))
        sonuclar = []
        for p in self.parcalar:
            if p.erisim not in gruplar:
                continue  # yetki filtresi: model bu parçayı hiç görmez
            b = Counter(sozcukler(p.metin))
            ortak = sum(s[w] * b[w] for w in s)
            boy = math.sqrt(sum(v * v for v in s.values())) * math.sqrt(sum(v * v for v in b.values()))
            if ortak:
                sonuclar.append(Sonuc(p, round(ortak / boy, 3)))
        return sorted(sonuclar, key=lambda x: x.puan, reverse=True)[:k]


class OrtakSozcukGetirici:
    """Yalnızca ortak sözcük sayısına bakar."""

    def __init__(self, parcalar):
        self.parcalar = parcalar

    def getir(self, soru, k, gruplar):
        s = set(sozcukler(soru))
        sonuclar = [Sonuc(p, len(s & set(sozcukler(p.metin))))
                    for p in self.parcalar if p.erisim in gruplar]
        sonuclar = [x for x in sonuclar if x.puan > 0]
        return sorted(sonuclar, key=lambda x: x.puan, reverse=True)[:k]
```

Aşağıdaki kod yukarıdakinin devamıdır. `PromptKurucu` parçaları kimlikleriyle prompt'a diziyor. **`SahteLLM` gerçek bir model değildir:** soruyla en çok ortak sözcüğü olan parçayı olduğu gibi tekrar eden, elle yazılmış bir taklittir; bağlamda parça yoksa "cevap yok" der. `RagSistemi` ise bileşenleri birbirine bağlıyor ve hiçbirinin iç ayrıntısını bilmiyor: getiriciden yalnızca `getir`, kurucudan `kur`, modelden `uret` metodunu bekliyor.

```python
class PromptKurucu:
    def kur(self, soru, sonuclar):
        satirlar = ["Yalnızca aşağıdaki parçalara dayanarak cevap ver."]
        for x in sonuclar:
            satirlar.append(f"[{x.parca.kimlik}] {x.parca.metin}")
        satirlar.append(f"Soru: {soru}")
        return "\n".join(satirlar)


class SahteLLM:
    """SAHTE MODEL: soruyla en çok ortak sözcüğü olan parçayı tekrar eder."""

    def uret(self, prompt):
        satirlar = prompt.splitlines()
        soru = set(sozcukler(satirlar[-1]))
        parcalar = [s for s in satirlar if s.startswith("[")]
        if not parcalar:
            return "Belgelerde bu sorunun cevabı yok."
        en_iyi = max(parcalar, key=lambda s: len(soru & set(sozcukler(s))))
        return en_iyi.split("] ", 1)[1]


class RagSistemi:
    def __init__(self, getirici: Getirici, kurucu, model, k=2):
        self.getirici = getirici
        self.kurucu = kurucu
        self.model = model
        self.k = k

    def cevapla(self, soru, gruplar):
        sonuclar = self.getirici.getir(soru, self.k, gruplar)
        prompt = self.kurucu.kur(soru, sonuclar)
        cevap = self.model.uret(prompt)
        kaynaklar = sorted({x.parca.kaynak for x in sonuclar})
        return cevap, kaynaklar


parcalar = [
    Parca("p1", "izin_politikasi.md", "Çalışanlar yılda 20 iş günü yıllık izin kullanır.", "herkes"),
    Parca("p2", "izin_politikasi.md", "Kullanılmayan izinden en fazla 5 gün sonraki yıla devreder.", "herkes"),
    Parca("p3", "maas_bantlari.xlsx", "Kıdemli mühendis maaş bandı aylık 150.000 ile 190.000 TL arasındadır.", "ik"),
    Parca("p4", "uzaktan_calisma.md", "Haftada en fazla iki gün uzaktan çalışılabilir.", "herkes"),
]

for getirici in [SayimGetirici(parcalar), OrtakSozcukGetirici(parcalar)]:
    rag = RagSistemi(getirici, PromptKurucu(), SahteLLM())
    print(type(getirici).__name__)
    print("  ", rag.cevapla("Yıllık izin kaç iş günü?", {"herkes"}))

rag = RagSistemi(SayimGetirici(parcalar), PromptKurucu(), SahteLLM())
print("çalışan:", rag.cevapla("Kıdemli mühendis maaş bandı nedir?", {"herkes"}))
print("İK     :", rag.cevapla("Kıdemli mühendis maaş bandı nedir?", {"herkes", "ik"}))
```

```text
SayimGetirici
   ('Çalışanlar yılda 20 iş günü yıllık izin kullanır.', ['izin_politikasi.md'])
OrtakSozcukGetirici
   ('Çalışanlar yılda 20 iş günü yıllık izin kullanır.', ['izin_politikasi.md'])
çalışan: ('Belgelerde bu sorunun cevabı yok.', [])
İK     : ('Kıdemli mühendis maaş bandı aylık 150.000 ile 190.000 TL arasındadır.', ['maas_bantlari.xlsx'])
```

İlk iki satır, getiriciyi değiştirmenin sistemin geri kalanına dokunmadığını gösteriyor: `RagSistemi` sınıfında tek satır değişmedi, yalnızca kurucuya farklı bir getirici verildi. Gerçek bir sistemde aynı yolla sözcük sayımı getiricisini bir vektör veritabanına bağlı getiriciyle, sahte modeli gerçek bir API istemcisiyle değiştirirsiniz. Her bileşeni ayrı ayrı test edebilmeniz de bu ayrımın yan kazancıdır.

Son iki satır yetki filtresinin etkisini gösteriyor. Aynı soruyu iki kullanıcı soruyor. "herkes" grubundaki çalışan için `p3` parçası getirici tarafından daha puanlanmadan elendi; prompt'a hiç girmedi ve model "cevap yok" dedi. İK grubundaki kullanıcı için aynı parça getirildi ve cevap kaynağıyla birlikte döndü. Modele hiçbir zaman "bu bilgiyi gösterme" denmedi; göremeyeceği bilgi ona hiç verilmedi.

::: tip Akılda tutun
Bileşenleri birbirine somut sınıflarla değil, küçük arayüzlerle bağlayın: getirici `getir`, prompt kurucu `kur`, model `uret`. Böylece her bileşeni ayrı ayrı değiştirip ölçebilirsiniz.
:::

## Çerçevelerdeki karşılıklar

RAG sistemlerini kurmak için yaygın kullanılan Python çerçeveleri, aynı bileşenlere kendi adlarını verir. Aşağıdaki bilgiler, LlamaIndex ve LangChain'in Aralık 2026'da açılan belgelerinden alınmıştır; adlar sürümden sürüme değişebilir.

LlamaIndex belgeleri RAG'i beş aşamada anlatır: yükleme (**loading**), indeksleme (**indexing**), saklama (**storing**), sorgulama (**querying**) ve değerlendirme (**evaluation**). LangChain'in RAG eğitimi ise indekslemeyi dört adımda anlatır: kaynakları `Document` nesnelerine yükleme (**load**), metin bölücülerle (**text splitters**) parçalara bölme (**split**), gömme (**embed**) ve bir vektör deposuna (`VectorStore`) saklama (**store**). Ardından kullanıcının sorusuna göre bir getiricinin (**Retriever**) ilgili parçaları getirdiğini ve modelin soru ile getirilen veriyi içeren bir prompt'la cevap ürettiğini anlatır.

| Bu bölümdeki ad | LlamaIndex | LangChain |
| --- | --- | --- |
| Belge, parça | Document, Node | Document |
| Belge yükleme | Connector (Reader) | Load adımı |
| Parçalama | Document'ı Node'lara bölmek | Text splitter |
| İndeks | Index, vector store | VectorStore |
| Getirici | Retriever | Retriever |
| Sorgu yönlendirme | Router | Eğitimde ayrı bir bileşen olarak geçmiyor |
| Yeniden sıralama, filtreleme | Node postprocessor | Eğitimde ayrı bir bileşen olarak geçmiyor |
| Cevabı üretme | Response synthesizer | Model ve prompt |

Çerçeveler hızlı başlamanızı sağlar, ama yukarıdaki mimariyi değiştirmez. Bir çerçeve kullanırken de her bileşenin girdisini ve çıktısını bilmeniz gerekir; bir sorun çıktığında hangi bileşende olduğunu ancak böyle bulursunuz.

## Temel mimari kararlar

Bileşenler her sistemde aynıdır, ama nasıl kurulacakları değişir. Bir RAG sistemi tasarlarken karşınıza çıkacak ilk kararlar şunlardır:

- **Tek indeks mi, birden çok indeks mi?** Farklı türdeki kaynakları (insan kaynakları belgeleri, teknik belgeler, destek kayıtları) ayrı indekslerde tutmak, her birine uygun parçalama ve filtreleme seçmenizi sağlar. Bunun bedeli, sorunun hangi indekse gideceğine karar veren bir adım eklemektir (bkz. [Sorgu yönlendirme](./query-routing)).
- **Metin nerede durur?** Parça metnini vektörle birlikte indekste saklamak, getirmeden sonra ikinci bir okuma yapmayı gereksiz kılar. Belgenin aslını ayrı bir depoda tutmak ise küçük parçayla arayıp büyük parçayı bağlama koymayı mümkün kılar (bkz. [Ebeveyn belge getirme](./parent-document-retrieval)).
- **Hazır hizmet mi, kendi kurulumunuz mu?** Yönetilen bir vektör veritabanı ve barındırılan bir gömme API'si hızlı başlatır; ama belgeleriniz ve kullanıcı soruları sağlayıcının sunucularına gider. Açık modelleri kendi altyapınızda çalıştırmak bu veri akışını içeride tutar, ama işletme yükünü size bırakır.
- **İndeksleme ne sıklıkla?** Gece bir kez çalışan bir indeksleme işi basittir, ama gün içinde değişen bir belge ertesi güne kadar eski haliyle cevaplanır. Belge değiştiğinde tetiklenen artımlı indeksleme daha tazedir, ama daha karmaşıktır (bkz. [Artımlı indeksleme](./incremental-indexing)).

Bu kararların hiçbirinin herkes için doğru bir cevabı yoktur. Her biri tazelik, maliyet, gecikme ve veri güvenliği arasında bir seçimdir.

::: warning Gömme modelini değiştirmek bütün indeksi geçersiz kılar
Sorgu vektörü ile parça vektörleri aynı gömme modeliyle üretilmelidir; farklı modellerin vektörleri aynı uzayda değildir ve karşılaştırılamaz. Gömme modelini değiştirdiğinizde bütün parçaları yeni modelle yeniden vektöre çevirmeniz gerekir. İndeksin hangi modelle kurulduğunu indeksin yanında kaydedin ve geçişi planlı yapın (bkz. [Yeniden indeksleme](./re-indexing)).
:::

::: danger Yetki denetimini prompt'a bırakmayın
Kullanıcının göremeyeceği bir parça bir kez prompt'a girdiyse, modelin onu cevapta kullanmasını güvenilir biçimde engelleyemezsiniz. "Gizli bilgileri paylaşma" gibi bir talimat, istem enjeksiyonuyla ya da basit bir yanlış anlamayla aşılabilir. Erişim bilgisini parça kaydına yazın ve getirici, kullanıcının yetkisine göre filtrelemeyi arama sırasında yapsın. Model hiç görmediği bir bilgiyi sızdıramaz. Konu [RAG'de üst veri filtreleme](./metadata-filtering), [Çok kiracılı RAG](./multi-tenant-rag) ve [Kurumsal RAG](./enterprise-rag) sayfalarında derinleşiyor.
:::

::: danger Her bileşen bir veri akışıdır
Barındırılan bir gömme API'si, bir yeniden sıralama API'si ve bir LLM API'si kullanıyorsanız, belgelerinizin metni indekslerken bir sağlayıcıya, kullanıcı soruları ve getirilen parçalar her istekte başka sağlayıcılara gider. Kişisel veri ya da ticari sır içeren belgeler için her bileşenin veri saklama ve kullanma koşullarını ayrı ayrı okuyun. Gerekirse hassas belgeleri ayrı bir indekste tutup yalnızca kendi altyapınızda çalışan modellerle işleyin; böylece bu belgeler kurum dışına hiç çıkmaz.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| İndeksleme | indexing | Belgeleri aranabilir hale getiren, kullanıcıdan bağımsız çalışan iş. |
| Veri alımı | data ingestion | Belgeleri kaynaklarından okuyup parçalara kadar getiren hat. |
| İndeks | index | Parçaların metnini, vektörünü ve üst verisini aranabilir biçimde saklayan yapı. |
| Getirici | retriever | Soruya göre indeksten ilk k parçayı döndüren bileşen. |
| Yeniden sıralayıcı | reranker | Adayları daha doğru bir modelle yeniden puanlayan bileşen. |
| Prompt kurucu | prompt builder | Talimatı, parçaları ve soruyu modele gidecek prompt'ta birleştiren bileşen. |
| Parça kaydı | chunk record | İndekste bir parçaya ait metin, vektör ve üst veriden oluşan kayıt. |
| Üst veri | metadata | Parçanın kaynağı, tarihi, sürümü ve erişim bilgisi gibi ek alanlar. |
| İlk k | top-k | Getiricinin döndürdüğü en yüksek puanlı k sonuç. |
| Arayüz | interface (Protocol) | Bir bileşenin sağlaması gereken metotların tanımı. |

## Özet

::: tip Özet
- Bir RAG sistemi iki yarıdan oluşur: belgeleri aranabilir hale getiren indeksleme tarafı (kaynaklar, veri alımı, gömme modeli, indeks) ve her istekte çalışan sorgu tarafı (getirici, isteğe bağlı yeniden sıralayıcı, prompt kurucu, LLM, denetim).
- İki yarıyı yalnızca indeks bağlar. Yetki, kayıt, önbellek ve değerlendirme bütün bileşenleri kesen ortak işlerdir.
- Parça kaydı bileşenler arasındaki sözleşmedir: kimlik, belge, sürüm, tarih ve erişim bilgisi indekslerken eklenmelidir.
- Bileşenleri küçük arayüzlerle bağlamak, bir getiriciyi ya da modeli sistemin geri kalanına dokunmadan değiştirmenizi sağlar.
- LlamaIndex ve LangChain aynı bileşenlere farklı adlar verir (Node, Retriever, Text splitter, Response synthesizer); mimari aynıdır.
- Yetki filtresi getirme sırasında uygulanmalıdır; prompt'a giren bilgi modelden güvenilir biçimde saklanamaz.
:::

## Kaynaklar

- [LlamaIndex: Introduction to RAG](https://developers.llamaindex.ai/python/framework/understanding/rag/)
- [LangChain: Retrieval Augmented Generation (RAG) with Deep Agents](https://docs.langchain.com/oss/python/langchain/rag)
- [Gao ve arkadaşları (2023): Retrieval-Augmented Generation for Large Language Models: A Survey (arXiv)](https://arxiv.org/abs/2312.10997)
- [OWASP (2025): LLM08:2025 Vector and Embedding Weaknesses](https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/)
