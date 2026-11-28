---
title: Belge gömme (Document Embedding)
description: İndeksleme sırasında parçaların vektöre çevrilmesi; gömme metni ile gösterim metnini ayırmak, başlık yolunu parçaya eklemenin getirmeye etkisi, belge tarafı önekleri ve uzunluk sınırı, sağlayıcıların istek sınırları (OpenAI ve Cohere, Aralık 2026) ve batch kurmak, parmak iziyle yalnızca değişen parçaları gömmek, indeks kaydında saklanacak alanlar, model değişikliği ve yeniden indeksleme, tuzaklar ve gömülen metindeki gizli veriler.
---

# Belge gömme (Document Embedding)

Belgeler parçalara bölündükten sonra her parça bir gömme modelinden geçirilir ve ortaya çıkan vektör indekse yazılır. Bu adım kulağa tek satırlık bir döngü gibi gelir: her parça için modeli çağır. Ama modele tam olarak hangi metnin gideceği, binlerce parçanın sağlayıcının sınırlarına uygun nasıl gönderileceği, değişmeyen parçaların neden yeniden gönderilmemesi gerektiği ve vektörün yanına neyin yazılacağı, getirme kalitesini ve maliyeti doğrudan belirler. Bu sayfada belge tarafını RAG hattının gözünden ele alıyoruz.

::: info Bu konuda
- Belge gömme hattın neresindedir?
- Gömme metni ve gösterim metni
- Başlık yolunu parçaya eklemek
- Belge tarafı önekleri ve uzunluk sınırı
- Batch, istek sınırları ve yalnızca değişeni gömmek
- İndeks kaydında neler saklanmalı?
- Model değişince
- Tuzaklar ve güvenlik
:::

## Belge gömme hattın neresindedir?

Belge gömme (**document embedding**), RAG'in çevrim dışı indeksleme hattında parçalamadan sonra, indekse yazmadan önce gelen adımdır. Sorgu tarafının aksine kullanıcı bu adımı beklemez: belgeler bir kez, gece ya da belge değiştiğinde vektöre çevrilir. Bu yüzden belge tarafında gecikmeden çok verim (saatte kaç parça), maliyet ve tutarlılık önemlidir. İndeksleme hattının bütünü [RAG hattı](./rag-pipeline), sorgu tarafı [Sorgu gömme](./query-embedding) sayfasında.

Uzun bir belgeyi neden tek bir vektöre çevirmediğimiz, parçalamanın yolları ve parça vektörü ile belge vektörü arasındaki fark [Belge gömme vektörleri](../16-embeddings-and-vector-databases/document-embeddings) sayfasında anlatıldı. Burada parçaların hazır olduğunu varsayıyoruz.

## Gömme metni ve gösterim metni

Bir parçanın iki farklı metni olabilir:

- **Gömme metni:** Modele gönderilen, vektörü üretilen metin. Parçanın kendisine ek olarak modelin istediği önek, belgenin başlığı ya da bölüm yolu ve parçayı tanıtan kısa bir bağlam içerebilir.
- **Gösterim metni:** Getirme sonrasında LLM'in prompt'una konan ve kullanıcıya kaynak olarak gösterilen metin. Çoğu zaman yalnızca parçanın kendisidir.

<RagDocumentEmbeddingInputDiagram />

Bu ayrım iki işe yarar. Birincisi, aramayı iyileştiren eklemeler (başlık, bağlam) prompt'ta yer kaplamaz ve kullanıcıya gösterilen alıntıyı kirletmez. İkincisi, gömme metnini değiştirdiğinizde (örneğin başlık eklemeye karar verdiğinizde) kullanıcının gördüğü kaynak aynı kalır. İki metni de ya da gömme metninin özetini kayıtta saklayın; bir parçanın neden bulunduğunu incelerken modelin tam olarak neyi gördüğünü bilmeniz gerekir.

::: tip Akılda tutun
Modele giden metin ile kullanıcıya gösterilen metin aynı olmak zorunda değildir. Aramayı iyileştiren eklemeleri gömme metnine koyun, gösterim metnini parçanın kendisi olarak bırakın.
:::

## Başlık yolunu parçaya eklemek

Parçaların çoğu tek başına neyden söz ettiğini söylemez. "Bu tutar yılda en fazla 3.000 TL'dir" cümlesinin hangi tutardan söz ettiği, parçanın içinde değil, üstündeki başlıkta yazar. Parçayı başlığıyla birlikte vektöre çevirmek bu bilgiyi vektöre taşır. Bu yaygın ve eski bir tekniktir: Dai ve Callan, SIGIR 2019'daki çalışmalarında uzun belgeleri pasajlara bölerken, belgenin başlığı varsa onu her pasajın başına ekledi.

Etkiyi küçük bir örnekle görelim. Benzerlik, önceki sayfalardaki gibi sözcük sayımına dayanıyor; sözcüklerin yalnızca ilk beş harfi alınıyor.

```python
import math
import re
from collections import Counter


def vektor(metin):
    return Counter(s[:5] for s in re.findall(r"\w+", metin.lower()) if len(s) > 2)


def kosinus(a, b):
    nokta = sum(a[s] * b[s] for s in a)
    uzunluk = math.sqrt(sum(x * x for x in a.values())) * math.sqrt(sum(x * x for x in b.values()))
    return nokta / uzunluk if uzunluk else 0.0


parcalar = [
    {"id": "masraf#4", "baslik": "Masraf politikası > Uzaktan çalışma ekipmanı",
     "metin": "Bu tutar yılda en fazla 3.000 TL'dir ve fatura ile ödenir."},
    {"id": "uzaktan#1", "baslik": "Uzaktan çalışma > Genel kurallar",
     "metin": "Uzaktan çalışma haftada en fazla iki gündür."},
    {"id": "izin#7", "baslik": "İzin politikası > Doğum izni",
     "metin": "Bu süre 16 haftadır ve ücretli olarak kullanılır."},
]


def gomme_metni(parca, baslikli):
    return f"{parca['baslik']}\n{parca['metin']}" if baslikli else parca["metin"]


soru = vektor("Uzaktan çalışma ekipmanı için yılda ne kadar ödeniyor?")
for baslikli in (False, True):
    puanlar = sorted(((kosinus(soru, vektor(gomme_metni(p, baslikli))), p["id"]) for p in parcalar), reverse=True)
    print("başlıklı " if baslikli else "başlıksız", "  ".join(f"{i}={s:.2f}" for s, i in puanlar))
```

```text
başlıksız uzaktan#1=0.31  masraf#4=0.27  izin#7=0.00
başlıklı  masraf#4=0.52  uzaktan#1=0.40  izin#7=0.00
```

`gomme_metni`, `baslikli` doğruysa başlık yolunu bir satır sonuyla parçanın önüne ekliyor. Döngü iki durumda da üç parçayı soruya göre puanlayıp sıralıyor.

Başlıksız durumda yanlış parça kazandı: `uzaktan#1` "uzaktan çalışma" sözcüklerini taşıdığı için öne geçti, ama haftada kaç gün çalışılacağını söylüyor, ödenen tutarı değil. Cevabı taşıyan `masraf#4` ise "ekipman" ya da "uzaktan çalışma" sözcüklerini hiç içermiyor; yalnızca "yılda" ve "ödenir" ile eşleşti. Başlık eklenince `masraf#4` bu sözcüklerin hepsini taşıdı ve 0,52 ile öne geçti. Kullanıcıya ve LLM'e gösterilecek metin ise hala yalnızca "Bu tutar yılda en fazla 3.000 TL'dir ve fatura ile ödenir." cümlesidir.

Başlığın ötesine geçen yöntemler de vardır: her parçaya, belgenin içindeki yerini anlatan ve bir LLM'in yazdığı kısa bir bağlam eklemek. Anthropic'in Eylül 2024 tarihli yazısı bu bağlamın genellikle 50–100 token olduğunu yazar. Yöntemin kendisi [Bağlamsal parçalama](./contextual-chunking), getirmeye etkisi [Bağlamsal getirme](./contextual-retrieval) sayfasında anlatılıyor.

::: warning Uzun başlıklar parçaları birbirine benzetir
Aynı belgedeki her parçanın başına uzun bir başlık eklerseniz, parçaların vektörleri bu ortak metin yüzünden birbirine yaklaşır. Başlıkla eşleşen bir soru, belgenin bütün parçalarını neredeyse aynı puanla getirir ve asıl cevabı taşıyan parça kalabalığın içinde kaybolur. Başlık yolunu kısa tutun (belge adı ve bölüm adı yeter) ve eklemenin getirmeyi gerçekten iyileştirdiğini test kümenizde ölçün.
:::

## Belge tarafı önekleri ve uzunluk sınırı

Sorgu tarafında öneki ya da talimatı olan modellerin belge tarafı için de bir kuralı vardır ve bu kural sorgununkiyle aynı değildir. Model kartlarına göre (Aralık 2026) `multilingual-e5-large` belgelerin başına `"passage: "` ister; `bge-large-en-v1.5`, `e5-mistral-7b-instruct` ve `Qwen3-Embedding` ise belgelere talimat eklenmemesini söyler. Cohere'in API'sinde belgeler `input_type="search_document"` ile gönderilir ve bu alan v3 ve sonraki modellerde zorunludur. Kuralların tam karşılaştırması [Sorgu gömme](./query-embedding) sayfasında.

Uzunluk sınırı belge tarafında daha tehlikelidir, çünkü belge parçaları sorgulardan uzundur. Gömme metnine başlık ve bağlam eklediğinizde parça uzar ve sınırı aşabilir. Sınırı aşan metin çoğu zaman sessizce kesilir: `multilingual-e5-large` kartı uzun metinlerin en fazla 512 token'a kesildiğini yazar. Cohere'in Embed API'sinde `truncate` parametresinin varsayılanı `END`'dir, yani sınırı aşan metnin sonu atılır. Başlık ve bağlam parçanın başına eklendiği için, kesilen kısım parçanın kendi metni olur.

::: warning Gömme metnini modelin token'laştırıcısıyla ölçün
Parça boyutunu belirlerken başlık, bağlam ve önek için de yer bırakın. Uzunluğu karakter ya da sözcükle değil, modelin kendi token'laştırıcısıyla ölçün; Türkçede bir sözcük çoğu zaman birden fazla token'dır. Kesilmeyi sessizce kabul etmek yerine sınırı aşan parçaları kayda geçirin ve yeniden bölün.
:::

## Batch, istek sınırları ve yalnızca değişeni gömmek

Barındırılan gömme API'leri bir istekte birden çok metin kabul eder; metinleri tek tek göndermek yerine gruplar halinde göndermek çok daha hızlıdır. Bu gruba batch denir. Her sağlayıcının batch için sınırları vardır. Aralık 2026 itibarıyla API başvurularına göre:

- **OpenAI Embeddings:** Bir istekte en fazla 2.048 girdi; her girdi modelin girdi sınırını (bütün gömme modelleri için 8.192 token) aşamaz; bir istekteki bütün girdilerin toplamı en fazla 300.000 token olabilir.
- **Cohere Embed:** Bir istekte en fazla 96 metin.

Batch kurarken iki sınır birlikte gözetilir: girdi sayısı ve toplam token. Bir de yeniden çalıştırma sorunu vardır. İndeksleme hattı her gece çalışıyorsa, değişmemiş binlerce parçayı her gece yeniden gömmek boşa para ve zamandır. Bunun yolu, her parçanın içeriğinden bir parmak izi (**fingerprint**) üretmek ve yalnızca parmak izi değişen parçaları modele göndermektir.

Aşağıdaki kod ikisini birlikte gösteriyor. Sınırlar örneğin okunması için çok küçük seçildi: batch başına en fazla 4 girdi ve 60 token. Token sayısı kaba bir tahmindir (her 3 karakter bir token); gerçek sistemde modelin token'laştırıcısı kullanılır. `gom` metodu gerçek bir model çağırmıyor, yalnızca çağrıları sayıyor.

```python
import hashlib


def token_tahmini(metin):
    return len(metin) // 3 + 1


def batchle(girdiler, en_fazla_girdi, en_fazla_token):
    batch, toplam = [], 0
    for kimlik, metin in girdiler:
        t = token_tahmini(metin)
        if batch and (len(batch) == en_fazla_girdi or toplam + t > en_fazla_token):
            yield batch
            batch, toplam = [], 0
        batch.append((kimlik, metin))
        toplam += t
    if batch:
        yield batch


class Gomucu:
    def __init__(self, model, surum, kalip):
        self.model, self.surum, self.kalip = model, surum, kalip
        self.cagri = 0
        self.boyutlar = []

    def parmak_izi(self, metin):
        return hashlib.sha256(f"{self.model}|{self.surum}|{self.kalip}|{metin}".encode()).hexdigest()

    def gom(self, batch):
        self.cagri += 1
        self.boyutlar.append(len(batch))
        return {kimlik: [0.0] for kimlik, _ in batch}


def indeksle(parcalar, gomucu, indeks):
    degisen = [(k, gomucu.kalip.format(metin=m)) for k, m in parcalar.items()
               if indeks.get(k, {}).get("iz") != gomucu.parmak_izi(m)]
    for batch in batchle(degisen, en_fazla_girdi=4, en_fazla_token=60):
        vektorler = gomucu.gom(batch)
        for kimlik, _ in batch:
            indeks[kimlik] = {"iz": gomucu.parmak_izi(parcalar[kimlik]), "vektor": vektorler[kimlik],
                              "model": gomucu.model, "surum": gomucu.surum}
    return len(degisen)


parcalar = {f"izin#{i}": f"İzin politikası, bölüm {i}: kısa bir kural metni." for i in range(1, 8)}
indeks = {}

g = Gomucu("multilingual-e5-large", "rev-1", "passage: {metin}")
print("1. çalıştırma:", indeksle(parcalar, g, indeks), "parça,", g.cagri, "çağrı", g.boyutlar)

parcalar["izin#3"] = "İzin politikası, bölüm 3: kural güncellendi."
g.cagri = 0
print("2. çalıştırma:", indeksle(parcalar, g, indeks), "parça,", g.cagri, "çağrı")

g2 = Gomucu("multilingual-e5-large", "rev-2", "passage: {metin}")
print("3. çalıştırma:", indeksle(parcalar, g2, indeks), "parça,", g2.cagri, "çağrı")
print({kayit["surum"] for kayit in indeks.values()})
```

```text
1. çalıştırma: 7 parça, 3 çağrı [3, 3, 1]
2. çalıştırma: 1 parça, 1 çağrı
3. çalıştırma: 7 parça, 3 çağrı
{'rev-2'}
```

Kodu parça parça okuyalım:

- **`batchle`** bir üreteçtir (**generator**): `yield` ile her seferinde bir batch verir. Yeni bir girdi eklendiğinde ya girdi sayısı sınırı dolacaksa ya da token toplamı sınırı aşacaksa, eldeki batch'i verip yenisine başlar. `if batch and ...` koşulu, tek başına sınırı aşan bir girdinin boş bir batch üretmesini engeller.
- **`parmak_izi`** metnin SHA-256 özetini alır. Özete model adı, sürüm ve kalıp da girer; bu yüzden modeli ya da kalıbı değiştirmek her parçanın parmak izini değiştirir.
- **`indeksle`** önce parmak izi indekstekiyle aynı olmayan parçaları seçer, sonra yalnızca onları batch'ler halinde gömer ve her kayda parmak izini, model adını ve sürümü yazar.

Üç çalıştırmanın sonuçları:

1. **İlk çalıştırmada** indeks boştu ve 7 parçanın hepsi gömüldü. Her parça yaklaşık 19 token olarak tahmin edildi; 60 token'lık sınıra üç parça sığdığı için batch'ler 3, 3 ve 1 parçalık oldu. Girdi sınırı (4) hiç dolmadı; burada belirleyici olan token sınırıydı.
2. **İkinci çalıştırmada** yalnızca `izin#3` değişmişti. Diğer altı parçanın parmak izi aynı kaldı ve atlandı; tek bir çağrı yetti.
3. **Üçüncü çalıştırmada** model sürümü `rev-2` oldu. Hiçbir metin değişmediği halde bütün parmak izleri değişti ve 7 parçanın hepsi yeniden gömüldü. Son satır, indeksteki bütün kayıtların artık `rev-2` ile üretildiğini gösteriyor.

<RagDocumentEmbeddingBatchDiagram />

Gerçek bir hatta iki şey daha eklenir. Birincisi, hız sınırına (**rate limit**) takılan ya da ağ hatası alan istekler, aralarındaki bekleme süresi giderek artan denemelerle (**exponential backoff**) tekrar gönderilir. İkincisi, yazma işlemi tekrarlanabilir (**idempotent**) olmalıdır: aynı parça iki kez işlenirse indekste iki kayıt değil, aynı kayıt oluşmalıdır. Örnekte kayıtların parça kimliğiyle yazılması bunu sağlıyor. Yalnızca değişen belgeleri işleyen indeksleme [Artımlı indeksleme](./incremental-indexing), değişen bir belgenin eski parçalarının temizlenmesi [Belge güncelleme](./document-updates) sayfasında.

::: tip Akılda tutun
Parçaları sağlayıcının girdi ve token sınırlarına uyan batch'lerle gönderin ve her parçanın parmak izini saklayın. Parmak izi model, sürüm ve kalıbı da içersin; böylece yalnızca gerçekten değişen parçalar yeniden gömülür.
:::

## İndeks kaydında neler saklanmalı?

Vektör tek başına işe yaramaz. Getirme, sıralama, kaynak gösterme, yetki denetimi ve bakım için her vektörün yanında şu alanlar saklanır:

| Alan | Ne için? |
| --- | --- |
| Parça kimliği | Kaydı güncellemek, silmek ve atıfta göstermek |
| Gösterim metni | Prompt'a ve kullanıcıya gösterilecek metin |
| Belge kimliği, başlık yolu, sıra | Komşu parçaları ve ebeveyni bulmak, kaynağı göstermek |
| Model, sürüm, kalıp | Sorgu tarafıyla uyumu denetlemek |
| Parmak izi | Değişmeyen parçayı yeniden gömmemek |
| Yayın tarihi, belge sürümü | Güncel olmayan sürümleri elemek |
| Yetki bilgisi | Kullanıcının göremeyeceği parçayı getirmemek |

Bu alanların çoğu getirme sırasında filtre olarak da kullanılır; hangi bilginin nereden çıkarıldığı [Belge üst verisi](./document-metadata), filtrenin getirmeye etkisi [RAG'de üst veri filtreleme](./metadata-filtering) sayfasında.

## Model değişince

Daha iyi bir gömme modeli çıktığında ya da sağlayıcınız bir modeli kullanımdan kaldırdığında, belge vektörlerinin hepsi yeniden üretilmelidir. Farklı modellerin vektörleri karşılaştırılamaz; eski ve yeni vektörlerin aynı indekste karışması, aramanın sessizce bozulmasına yol açar. Bunun nedenleri ve kaymayı tespit etme yolları [Gömme kayması](../16-embeddings-and-vector-databases/embedding-drift) sayfasında anlatıldı.

RAG açısından model değişikliği bir yeniden indekslemedir: yeni model için ayrı bir indeks kurulur, bütün parçalar yeni modelle gömülür, iki indeks aynı test sorularıyla karşılaştırılır ve sorgu trafiği yeni indekse, yeni sorgu kodlayıcısıyla birlikte geçirilir. Geçişin adımları [Yeniden indeksleme](./re-indexing) sayfasında. Yukarıdaki örnekteki parmak izi bu geçişte de işe yarar: hangi parçaların hala eski modelle üretildiğini kayıtlara bakarak bilirsiniz.

## Tuzaklar ve güvenlik

::: warning Yarıda kalan indeksleme
Binlerce parçalık bir indeksleme, hız sınırı ya da ağ hatası yüzünden yarıda kalabilir. Hata kaydedilmezse indekste bazı belgelerin parçaları eksik kalır ve bu belgeler hiçbir aramada bulunmaz. Her batch'in sonucunu kaydedin, başarısız batch'leri tekrar deneyin ve indeksleme bitince "kaç parça bekleniyordu, kaçı yazıldı?" sayımını yapın.
:::

::: warning Gömme metnini gösterim metni sanmak
Gömme metnine başlık ve bağlam eklediyseniz ve prompt'a da bu metni koyarsanız, LLM bir LLM'in yazdığı bağlam cümlesini belgenin kendisi sanıp ondan alıntı yapabilir. Prompt'a ve atıflara her zaman gösterim metnini koyun; eklenen bağlamın belgede yazmadığını unutmayın.
:::

::: danger Gömülen her metin aranabilir hale gelir
İndekslediğiniz belgelerin içinde parolalar, API anahtarları, kimlik numaraları ya da sağlık bilgileri olabilir: bir yapılandırma dosyası, bir destek talebinin eki, bir toplantı notu. Bu metinler vektöre çevrilip indekse yazıldığında, doğru soruyu soran herkesin getirme sonuçlarına ve LLM'in cevabına girebilir. Gömme vektörlerinin kendisinden de metnin önemli bir kısmının geri elde edilebildiği gösterildi ([Gömme modelleri](../16-embeddings-and-vector-databases/embedding-models)). Barındırılan bir API kullanıyorsanız bu metinler ayrıca sağlayıcının sunucularına gider. Gömmeden önce parçaları bilinen gizli veri kalıplarına karşı tarayın, bulunanları maskeleyin ya da parçayı indeksin dışında bırakın, gizli belgeleri ayrı ve erişimi kısıtlı bir indekse koyun ve her kayda yetki bilgisini yazın. Bu yol işe yarar, çünkü indekse hiç girmeyen metin hiçbir aramada bulunamaz; sonradan prompt'a "gizli bilgiyi paylaşma" yazmak ise metni bağlamdan çıkarmaz. Taramanın veri alımındaki yeri [Belge temizleme](./document-cleaning) ve [Belge sınıflandırma](./document-classification) sayfalarında.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Belge gömme | document embedding | İndeksleme sırasında parçaları gömme modeliyle vektöre çevirmek. |
| Gömme metni | embedding text | Modele gönderilen, vektörü üretilen metin. |
| Gösterim metni | display text | Prompt'a konan ve kullanıcıya kaynak olarak gösterilen metin. |
| Başlık yolu | heading path | Parçanın belgedeki yerini gösteren başlıklar zinciri. |
| Batch | batch | Tek bir istekte birlikte gönderilen girdiler. |
| Parmak izi | fingerprint | İçerikten üretilen ve içerik değişince değişen özet. |
| Hız sınırı | rate limit | Sağlayıcının birim zamanda kabul ettiği en fazla istek ya da token. |
| Tekrarlanabilir yazma | idempotent write | Aynı işlem iki kez yapılınca da aynı sonucu bırakan yazma. |

## Özet

::: tip Özet
- Belge gömme, indeksleme sırasında parçaları vektöre çevirir. Kullanıcı bu adımı beklemez; önemli olan verim, maliyet ve tutarlılıktır.
- Gömme metni (önek, başlık yolu, parça) ile gösterim metnini (yalnızca parça) ayırın.
- Başlık yolunu parçaya eklemek, kendi başına neyden söz ettiğini söylemeyen parçaları bulunur hale getirir; örnekte yanlış parçanın önüne geçti. Başlığı kısa tutun.
- Belge tarafının da modele özgü bir kuralı ve uzunluk sınırı vardır; sınırı aşan metin çoğu zaman sessizce kesilir (Cohere'de `truncate` varsayılanı `END`).
- Parçaları sağlayıcının sınırlarına uyan batch'lerle gönderin (Aralık 2026: OpenAI'de istek başına 2.048 girdi ve 300.000 token, Cohere'de 96 metin) ve hataları tekrar deneyin.
- Model, sürüm ve kalıbı da içeren bir parmak iziyle yalnızca değişen parçaları gömün; model değişince bütün izler değişir ve bu bir yeniden indekslemedir.
- Gömmeden önce gizli verileri tarayın; indekse giren her metin aranabilir hale gelir.
:::

## Kaynaklar

- [Dai ve Callan (2019): Deeper Text Understanding for IR with Contextual Neural Language Modeling (arXiv)](https://arxiv.org/abs/1905.09217)
- [Anthropic (2024): Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
- [OpenAI API başvurusu: Create embeddings](https://developers.openai.com/api/reference/resources/embeddings/methods/create)
- [Cohere API başvurusu: Embed](https://docs.cohere.com/reference/embed)
- [Hugging Face: intfloat/multilingual-e5-large model kartı](https://huggingface.co/intfloat/multilingual-e5-large)
- [Hugging Face: BAAI/bge-large-en-v1.5 model kartı](https://huggingface.co/BAAI/bge-large-en-v1.5)
- [Hugging Face: Qwen/Qwen3-Embedding-0.6B model kartı](https://huggingface.co/Qwen/Qwen3-Embedding-0.6B)
