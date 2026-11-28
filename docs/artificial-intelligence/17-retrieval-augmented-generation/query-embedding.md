---
title: Sorgu gömme (Query Embedding)
description: RAG'de sorgunun vektöre çevrilmesi; asimetrik getirmede sorgu tarafı, hangi metnin vektöre çevrileceği, sorgu önekleri ve talimatları (multilingual-e5, BGE v1.5, e5-mistral, Qwen3-Embedding, Cohere input_type), indeks bilgisiyle sorgu kodlayıcısını eşleştirmek, sorgu vektörü önbelleği ve LangChain CacheBackedEmbeddings, model değişince sorgu tarafı, tuzaklar ve sorgu önbelleğinin gizliliği.
---

# Sorgu gömme (Query Embedding)

Vektör aramasının iki yarısı vardır: belgeler indeksleme sırasında bir kez vektöre çevrilir, soru ise her istekte. Bu iki çeviri aynı modelle yapılır ama çoğu zaman aynı biçimde yapılmaz: birçok model soruya bir önek ya da talimat ekler, belgeye başka bir önek ekler ya da hiç eklemez. Bu sayfada RAG'de sorgunun vektöre nasıl çevrildiğini, hangi metnin çevrileceğini, model kurallarını koda nasıl bağlayacağınızı ve her istekte tekrarlanan bu işi önbellekle nasıl ucuzlatacağınızı göreceksiniz.

::: info Bu konuda
- Sorgu gömme hattın neresindedir?
- Hangi metin vektöre çevrilir?
- Sorgu önekleri ve talimatları
- Model kurallarını indeks bilgisine bağlamak
- Gecikme ve önbellek
- Model değişince sorgu tarafı
- Tuzaklar ve güvenlik
:::

## Sorgu gömme hattın neresindedir?

Sorgu gömme (**query embedding**), getirme hattının sorgu işlemeden sonraki ve vektör aramasından önceki adımıdır: işlenmiş soru bir gömme modelinden geçirilir ve ortaya çıkan vektör indekste aranır. Belge tarafındaki karşılığı [Belge gömme](./document-embedding) sayfasında anlatılıyor.

İki taraf arasındaki farkın adı asimetridir. Sorgu kısadır ve soru biçimindedir ("mazeret izni devreder mi"), belge uzundur ve açıklayıcıdır. Soru ile cevap aynı şeyi söylemez, aynı konudadır. Bu farkı öğrenmek için eğitilmiş modellerle yapılan aramaya asimetrik arama (**asymmetric search**) denir. Kavramın kendisi [Anlamsal arama](../16-embeddings-and-vector-databases/semantic-search) sayfasında, sorgu ve belgeyi ayrı ayrı kodlayan model yapısı [Çift kodlayıcılar](../16-embeddings-and-vector-databases/bi-encoders) sayfasında anlatıldı. Bu sayfa, bu iki yarının bir RAG hattında nasıl yönetildiğine bakıyor.

<RagQueryEmbeddingAsymmetryDiagram />

RAG açısından sorgu tarafının iki özelliği önemlidir:

1. **Her istekte çalışır.** Belge vektörleri bir kez hesaplanıp saklanır; sorgu vektörü ise kullanıcı her soru sorduğunda yeniden hesaplanır ve kullanıcı bu süre boyunca bekler. Sorgu gömme, isteğin kritik yolundadır (**critical path**).
2. **Belge tarafıyla aynı kurala uymak zorundadır.** Aynı model, aynı sürüm ve modelin istediği sorgu kalıbı. Bunlardan biri uymazsa hata çıkmaz; benzerlik puanları sessizce anlamını yitirir.

## Hangi metin vektöre çevrilir?

Bir sohbet isteğinde elinizde birkaç metin vardır: kullanıcının ham mesajı, sohbet geçmişi, sistem prompt'u, yoğunlaştırılmış soru. Vektöre çevrilecek olan, [Sorgu işleme](./query-processing) adımının ürettiği **kendi başına anlaşılır sorudur**.

| Metin | Vektöre çevrilir mi? | Neden? |
| --- | --- | --- |
| Ham takip mesajı ("Peki yarım gün olur mu?") | Hayır | Neyden söz ettiğini söylemez |
| Kendi başına anlaşılır soru | Evet | Aramanın asıl hedefi |
| Sohbet geçmişinin tamamı | Hayır | Vektör birçok konunun karışımı olur, son soru seyrelir |
| Sistem prompt'u, talimatlar | Hayır | Her istekte aynıdır ve aramayla ilgisi yoktur |
| Çoklu sorgunun her biri | Evet, ayrı ayrı | Her sorgu ayrı aranır, sonuçlar birleştirilir |
| HyDE'nin varsayımsal cevabı | Evet | Soru yerine, cevaba benzeyen bir metinle aranır |

Son iki satır, sorgu tarafında birden çok vektör olabileceğini gösteriyor. Bir sorudan birkaç farklı sorgu üretip her birini ayrı aramak [Çoklu sorguyla getirme](./multi-query-retrieval), önce varsayımsal bir cevap üretip onun vektörüyle aramak [Varsayımsal belge gömme vektörleri](./hyde) sayfasında anlatılıyor. HyDE'de vektöre çevrilen metin bir soru değil, belgeye benzeyen bir metindir; önekli modellerde ona hangi kalıbın uygulanacağını modelin kartına bakarak seçin ve ölçün.

::: tip Akılda tutun
Vektöre ham mesajı ya da bütün sohbeti değil, sorgu işlemenin ürettiği kendi başına anlaşılır soruyu çevirin. Bir sorudan birden çok sorgu üretiyorsanız her birini ayrı vektöre çevirin.
:::

## Sorgu önekleri ve talimatları

Birçok gömme modeli, sorgunun başına belirli bir metin eklenmesini ister. Bu metin modelin eğitiminin bir parçasıdır: model eğitim sırasında sorguları hep bu önekle gördü. Aşağıdaki bilgiler model kartlarından ve sağlayıcı belgelerinden Aralık 2026'da alındı:

| Model | Sorgu tarafı | Belge tarafı |
| --- | --- | --- |
| `intfloat/multilingual-e5-large` | `"query: "` öneki | `"passage: "` öneki |
| `BAAI/bge-large-en-v1.5` | `"Represent this sentence for searching relevant passages: "` talimatı | Talimat yok |
| `intfloat/e5-mistral-7b-instruct` | `"Instruct: {görev}\nQuery: {soru}"` | Talimat yok |
| `Qwen/Qwen3-Embedding-0.6B` | `"Instruct: {görev}\nQuery:{soru}"` | Talimat yok |
| Cohere Embed (v3 ve sonrası) | `input_type="search_query"` | `input_type="search_document"` |

Kartların söylediklerinden RAG için önemli olanlar:

- **multilingual-e5-large:** SSS bölümü öneklerin gerekli olduğunu, model böyle eğitildiği için önekler olmadan başarımın düşeceğini yazar. Kart ayrıca uzun metinlerin en fazla 512 token'a kesildiğini belirtir.
- **bge-large-en-v1.5:** Talimat yalnızca sorguya eklenir, pasajlara hiçbir durumda eklenmez. Kart, v1.5 sürümünün talimatsız kullanımda yalnızca küçük bir düşüş gösterdiğini, ama kısa sorgularla uzun belgelerin arandığı görevlerde kısa sorgulara talimat eklemenin önerildiğini yazar. RAG tam olarak bu durumdur.
- **e5-mistral-7b-instruct:** Görev tanımı tek cümlelik bir talimattır; kartın örneği "Given a web search query, retrieve relevant passages that answer the query" cümlesidir. Talimatsız kullanımda başarımın düşeceği, belge tarafına talimat eklenmeyeceği yazılıdır. Model İngilizce için önerilir ve 4.096 token'dan uzun girdiler önerilmez.
- **Qwen3-Embedding-0.6B:** Kart, sorgu tarafında talimat kullanılmazsa getirme başarımının yaklaşık %1 ile %5 arasında düşebileceğini ve çok dilli kullanımda bile talimatların İngilizce yazılmasını önerir, çünkü eğitimdeki talimatların çoğu İngilizceydi. Belgelere talimat eklenmez.
- **Cohere:** API başvurusuna göre `input_type` alanı v3 ve sonraki modellerde zorunludur. `search_query`, bir vektör veritabanında arama yapan sorgular, `search_document` ise veritabanında saklanan belgeler içindir.

Bu modellerin tam listesi ve Türkçe için model seçimi [Gömme modelleri](../16-embeddings-and-vector-databases/embedding-models) sayfasında. Önemli olan şu: kural modelden modele değişir ve hiçbir kural evrensel değildir. Önek isteyen bir modelde öneki unutmak, önek istemeyen bir modele önek eklemek kadar zararlıdır.

## Model kurallarını indeks bilgisine bağlamak

Önekleri ve talimatları kodun farklı yerlerinde elle yazmak, er geç birinin unutulmasıyla sonuçlanır. Daha güvenli yol, kuralları tek bir yerde tutmak ve indeksi kurarken hangi modelin ve hangi belge kalıbının kullanıldığını indeksin yanına yazmaktır. Sorgu kodlayıcısı her başlatıldığında bu bilgiyi okur ve kendi ayarlarıyla karşılaştırır.

Aşağıdaki kod üç modelin kuralını bir sözlükte topluyor ve indeks bilgisine uymayan bir sorgu kodlayıcısını başlatmayı reddediyor. Gerçek bir model çağrılmıyor; yalnızca modele gidecek metinler üretiliyor. `bge-large-en-v1.5` ve `e5-mistral-7b-instruct` İngilizce için önerilen modellerdir; Türkçe soru burada yalnızca kalıpları göstermek için kullanıldı.

```python
MODEL_KURALLARI = {
    "multilingual-e5-large": {
        "sorgu": "query: {metin}",
        "belge": "passage: {metin}",
    },
    "bge-large-en-v1.5": {
        "sorgu": "Represent this sentence for searching relevant passages: {metin}",
        "belge": "{metin}",
    },
    "e5-mistral-7b-instruct": {
        "sorgu": "Instruct: {gorev}\nQuery: {metin}",
        "belge": "{metin}",
    },
}
GOREV = "Given a web search query, retrieve relevant passages that answer the query"


def sorgu_metni(model, soru):
    return MODEL_KURALLARI[model]["sorgu"].format(metin=soru, gorev=GOREV)


def sorgu_kodlayicisi_hazirla(indeks_bilgisi, model):
    if indeks_bilgisi["model"] != model:
        raise ValueError(f"indeks {indeks_bilgisi['model']} ile kuruldu, sorgu {model} ile kodlanamaz")
    beklenen = MODEL_KURALLARI[model]["belge"]
    if indeks_bilgisi["belge_kalibi"] != beklenen:
        raise ValueError(f"indeksin belge kalıbı {indeks_bilgisi['belge_kalibi']!r}, beklenen {beklenen!r}")
    return lambda soru: sorgu_metni(model, soru)


soru = "Mazeret izni yarım gün kullanılabilir mi?"
for model in MODEL_KURALLARI:
    print(f"{model}:\n  {sorgu_metni(model, soru)!r}")

indeks_bilgisi = {"model": "multilingual-e5-large", "belge_kalibi": "passage: {metin}"}
kodla = sorgu_kodlayicisi_hazirla(indeks_bilgisi, "multilingual-e5-large")
print(kodla(soru))
try:
    sorgu_kodlayicisi_hazirla(indeks_bilgisi, "bge-large-en-v1.5")
except ValueError as hata:
    print("✗ ValueError:", hata)
try:
    sorgu_kodlayicisi_hazirla({"model": "multilingual-e5-large", "belge_kalibi": "{metin}"}, "multilingual-e5-large")
except ValueError as hata:
    print("✗ ValueError:", hata)
```

```text
multilingual-e5-large:
  'query: Mazeret izni yarım gün kullanılabilir mi?'
bge-large-en-v1.5:
  'Represent this sentence for searching relevant passages: Mazeret izni yarım gün kullanılabilir mi?'
e5-mistral-7b-instruct:
  'Instruct: Given a web search query, retrieve relevant passages that answer the query\nQuery: Mazeret izni yarım gün kullanılabilir mi?'
query: Mazeret izni yarım gün kullanılabilir mi?
✗ ValueError: indeks multilingual-e5-large ile kuruldu, sorgu bge-large-en-v1.5 ile kodlanamaz
✗ ValueError: indeksin belge kalıbı '{metin}', beklenen 'passage: {metin}'
```

Kod üç parçadan oluşuyor:

- **`MODEL_KURALLARI`** her model için sorgu ve belge kalıbını tutuyor. `{metin}` ve `{gorev}`, `str.format` ile doldurulan yer tutuculardır. e5-mistral kalıbındaki `\n` bir satır sonudur; `repr` çıktısında kaçış dizisi olarak görünüyor.
- **`sorgu_metni`** sorunun modele gidecek biçimini üretiyor. Talimatlı modellerde görev cümlesi kalıba yerleşiyor.
- **`sorgu_kodlayicisi_hazirla`** indeks bilgisini iki açıdan denetliyor: model adı aynı mı ve indeks bu modelin beklediği belge kalıbıyla mı kurulmuş? İkisi de uyuyorsa sorguyu kodlayan bir fonksiyon döndürüyor.

Çıktıdaki iki hata iki ayrı korumayı gösteriyor. Birincisi, e5 ile kurulmuş bir indekse BGE ile kodlanmış sorgular gönderilmesini engelliyor. İkincisi daha sinsi bir durumu yakalıyor: model adı doğru, ama indeks `"passage: "` öneki olmadan kurulmuş. Bu indeksle `"query: "` önekli sorgular çalışır ve sonuç döndürür, ama model eğitimde gördüğü biçimle karşılaşmadığı için sonuçlar kötüleşir. Bu kontrolü hizmet başlarken bir kez yapmak, sessiz bir kalite kaybını yüksek sesli bir hataya çevirir.

::: tip Akılda tutun
Model adını, sürümünü ve belge kalıbını indeksin yanında saklayın. Sorgu kodlayıcısı başlarken bu bilgiyi kendi ayarlarıyla karşılaştırsın; uyuşmazlıkta çalışmayı reddetsin.
:::

## Gecikme ve önbellek

Sorgu vektörü her istekte hesaplanır. Barındırılan bir API kullanıyorsanız bu bir ağ çağrısı, kendi sunucunuzda çalıştırıyorsanız bir model çalıştırmasıdır. Kullanıcıların sorduğu sorular ise çoğu zaman tekrar eder: aynı hafta içinde yüz kişi "maaş hangi gün yatar?" diye sorar. Aynı metnin vektörünü her seferinde yeniden hesaplamak yerine bir önbellekte (**cache**) saklamak hem gecikmeyi hem maliyeti azaltır.

<RagQueryEmbeddingCacheDiagram />

Önbelleğin anahtarı yalnızca sorunun metni olamaz. Aynı metin farklı bir modelle, farklı bir sürümle ya da farklı bir kalıpla farklı bir vektör verir. Anahtar bu dördünü birlikte içermelidir. Aşağıdaki kod küçük bir sorgu önbelleği kuruyor. **`sahte_gomme` gerçek bir model değildir**; SHA-256 özetinden birkaç sayı üretir, yalnızca önbelleğin davranışını göstermek için vardır.

```python
import hashlib
import re
import unicodedata
from collections import OrderedDict


def sahte_gomme(metin):
    """SAHTE: gerçek bir model değil; metinden sabit sayılar üretir."""
    ozet = hashlib.sha256(metin.encode()).digest()
    return [b / 255 for b in ozet[:4]]


class SorguOnbellegi:
    def __init__(self, model, surum, kalip, en_fazla=1000):
        self.model, self.surum, self.kalip = model, surum, kalip
        self.en_fazla = en_fazla
        self.kayitlar = OrderedDict()
        self.isabet = self.iska = 0

    def _anahtar(self, metin):
        ham = f"{self.model}|{self.surum}|{self.kalip}|{metin}"
        return hashlib.sha256(ham.encode()).hexdigest()

    def vektor(self, soru):
        metin = re.sub(r"\s+", " ", unicodedata.normalize("NFC", soru)).strip()
        anahtar = self._anahtar(metin)
        if anahtar in self.kayitlar:
            self.isabet += 1
            self.kayitlar.move_to_end(anahtar)
            return self.kayitlar[anahtar]
        self.iska += 1
        v = sahte_gomme(self.kalip.format(metin=metin))
        self.kayitlar[anahtar] = v
        if len(self.kayitlar) > self.en_fazla:
            self.kayitlar.popitem(last=False)
        return v


onbellek = SorguOnbellegi("multilingual-e5-large", "rev-1", "query: {metin}")
sorgular = [
    "Mazeret izni kaç gün?",
    "  Mazeret izni   kaç gün? ",
    "Mazeret izni kaç gün?",
    "mazeret izni kaç gün?",
    "VPN-809 hatası",
]
for s in sorgular:
    onbellek.vektor(s)
print("isabet:", onbellek.isabet, "ıska:", onbellek.iska, "kayıt:", len(onbellek.kayitlar))
print("örnek anahtar:", next(iter(onbellek.kayitlar))[:16], "...")

yeni = SorguOnbellegi("multilingual-e5-large", "rev-1", "query: {metin} ")
print("kalıp değişince aynı anahtar mı?",
      yeni._anahtar("Mazeret izni kaç gün?") == onbellek._anahtar("Mazeret izni kaç gün?"))
```

```text
isabet: 2 ıska: 3 kayıt: 3
örnek anahtar: 17479d0f6a5bc330 ...
kalıp değişince aynı anahtar mı? False
```

Kodu adım adım okuyalım:

- **`_anahtar`** model adını, sürümü, kalıbı ve temizlenmiş metni birleştirip SHA-256 özetini alıyor. Anahtar 64 karakterlik bir onaltılık metin; sorunun kendisi önbellekte düz metin olarak durmuyor. `"rev-1"` burada sizin seçtiğiniz bir sürüm etiketidir: kullandığınız model dosyasının ya da API modelinin sabitlediğiniz sürümü.
- **`vektor`** önce soruyu temizliyor (NFC ve boşluklar). Anahtar önbellekteyse kaydı döndürüyor ve `move_to_end` ile "en son kullanılan" konumuna taşıyor. Değilse vektörü hesaplayıp saklıyor.
- **`OrderedDict`** eklenme sırasını hatırlayan bir sözlüktür. Önbellek `en_fazla` kaydı aşınca `popitem(last=False)` en uzun süredir kullanılmayan kaydı atıyor. Bu yönteme en uzun süredir kullanılmayanı çıkarma (**least recently used**, LRU) denir.

Beş sorgunun sonuçları: ikinci sorgu yalnızca boşluklarıyla birinciden farklıydı ve temizlik sayesinde isabet etti. Üçüncüsü birinciyle aynıydı ve yine isabet etti. Dördüncüsü küçük harfle başladığı için farklı bir anahtar üretti ve ıska oldu. Bu bilinçli bir seçimdir: gömme modelleri büyük-küçük harfi ayırt edebilir, bu yüzden "Mazeret" ile "mazeret" aynı vektörü vermeyebilir. Son satır, kalıba tek bir boşluk eklemenin bile yeni bir anahtar ürettiğini gösteriyor; kalıbı değiştirdiğinizde eski vektörler yanlışlıkla kullanılmaz.

Hazır kütüphanelerde de benzer yapılar vardır. LangChain başvuru belgesine göre (Aralık 2026) `CacheBackedEmbeddings` sınıfı varsayılan olarak yalnızca belge vektörlerini önbelleğe alır; sorgu vektörlerinin de önbelleğe alınması için ayrıca bir sorgu önbelleği verilmesi gerekir. RAG'de önbelleğin bütün katmanları (gömme, getirme, prompt ve cevap) [RAG'de önbellekleme](./rag-caching) sayfasında.

::: tip Akılda tutun
Sorgu vektörü önbelleğinin anahtarı model, sürüm, kalıp ve temizlenmiş metnin birlikte özetidir. Bunlardan biri değişince eski kayıt kendiliğinden geçersiz olur.
:::

## Model değişince sorgu tarafı

Gömme modelini değiştirmek, sorgu tarafında tek satırlık bir değişiklik gibi görünür: model adını güncellersiniz. Ama sorgu vektörleri yalnızca aynı modelle üretilmiş belge vektörleriyle karşılaştırılabilir. Yeni modelle kodlanan sorgu, eski modelle kurulmuş indekste anlamsız sonuçlar döndürür ve hiçbir hata vermez. Farklı modellerin vektörlerinin neden karıştırılamayacağı [Gömme kayması](../16-embeddings-and-vector-databases/embedding-drift) sayfasında gösterildi.

Bu yüzden sorgu kodlayıcısı ile indeks birlikte değişmelidir. Yeni model için ayrı bir indeks kurulur, bütün belgeler yeniden vektöre çevrilir ve sorgu trafiği yeni indekse, yeni sorgu kodlayıcısıyla birlikte geçirilir. Geçişin kesintisiz nasıl yapılacağı [Yeniden indeksleme](./re-indexing) sayfasında anlatılıyor. Yukarıdaki `sorgu_kodlayicisi_hazirla` kontrolü bu geçişte de işe yarar: yeni kodlayıcıyı yanlışlıkla eski indekse bağlamaya çalışırsanız hizmet başlamaz.

## Tuzaklar ve güvenlik

::: warning Uzun sorgular sessizce kesilir
Kullanıcı bir hata kaydını ya da uzun bir e-postayı sorgu olarak yapıştırabilir. multilingual-e5-large 512 token'dan uzun metinleri keser; kesilen kısım vektöre hiç girmez ve asıl soru çoğu zaman mesajın sonundadır. Uzun mesajlarda aranacak kısmı önce çıkarın (hata kodu, son satırdaki soru) ya da sorgu uzunluğunu modelin token'laştırıcısıyla ölçüp sınırı aşanları ayrıca ele alın.
:::

::: warning Talimatı Türkçeye çevirmek
Talimatlı modellerde görev cümlesini Türkçe yazmak doğal görünür. Qwen3-Embedding kartı ise, eğitimdeki talimatların çoğu İngilizce olduğu için, çok dilli kullanımda bile talimatları İngilizce yazmayı önerir. Sorunun kendisi Türkçe kalabilir. Talimatın dilini değiştirecekseniz önce kendi test kümenizde ölçün.
:::

::: warning Önbelleği model sürümünü bilmeden kurmak
Barındırılan bir API'de "aynı model adı" her zaman aynı vektörü vermeyebilir; sağlayıcılar modelleri güncelleyebilir. Önbellek anahtarına sabitlediğiniz model sürümünü yazın ve önbelleğe bir yaşam süresi verin. Böylece model sessizce değişirse eski vektörler bir süre sonra kendiliğinden düşer.
:::

::: danger Sorgu önbelleği ve sonuç önbelleği aynı şey değildir
Sorgu vektörü yalnızca sorunun metnine bağlıdır; aynı soru hangi kullanıcıdan gelirse gelsin aynı vektörü verir. Bu yüzden vektör önbelleğini kullanıcılar arasında paylaşmak genellikle güvenlidir. Getirme sonuçları ise kullanıcının yetkisine bağlıdır: aynı soru, İK yöneticisine maaş politikasını, stajyere yalnızca genel el kitabını getirmelidir. Bir gün "vektörün yanında sonuçları da saklayalım" diye önbelleği genişletirseniz ve anahtara kullanıcının yetki grubunu ya da kiracısını eklemezseniz, bir kullanıcının yetkili sonuçları başka bir kullanıcıya dönebilir. Sonuç önbelleğinin anahtarına her zaman yetki bilgisini ekleyin. Ayrıca sorgu önbelleğinde sorunun düz metnini değil özetini saklayın, çünkü kullanıcılar sorgulara kişisel veri yazar; örnekteki `_anahtar` bunu yapıyor. Kiracılar arası yalıtım [Çok kiracılı RAG](./multi-tenant-rag), önbellek katmanları [RAG'de önbellekleme](./rag-caching) sayfasında.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Sorgu gömme | query embedding | İşlenmiş soruyu gömme modeliyle vektöre çevirmek. |
| Asimetrik arama | asymmetric search | Kısa sorgularla uzun ve cevap niteliğindeki metinlerin arandığı arama. |
| Sorgu öneki | query prefix | Modelin eğitimine uygun olarak sorgunun başına eklenen metin, örneğin `query: `. |
| Talimat | instruction | Bazı modellerde sorgunun başına eklenen tek cümlelik görev tanımı. |
| Kritik yol | critical path | Kullanıcının cevabı beklerken geçen sürenin içindeki adımlar. |
| Önbellek | cache | Daha önce hesaplanmış sonuçları yeniden kullanmak için saklayan yapı. |
| En uzun süredir kullanılmayanı çıkarma | least recently used (LRU) | Önbellek dolunca en eski kullanılan kaydı atma yöntemi. |

## Özet

::: tip Özet
- Sorgu gömme her istekte, kullanıcının beklediği süre içinde çalışır ve belge tarafıyla aynı model, sürüm ve kalıp kurallarına uymak zorundadır.
- Vektöre ham mesajı ya da bütün sohbeti değil, kendi başına anlaşılır soruyu çevirin. Çoklu sorgu ve HyDE birden çok sorgu vektörü üretir.
- Önek ve talimat kuralları modele özgüdür (Aralık 2026): multilingual-e5 `query: `/`passage: `, BGE v1.5 yalnızca sorguya talimat, e5-mistral ve Qwen3-Embedding yalnızca sorguya `Instruct: ... Query:` kalıbı, Cohere `input_type`. Qwen3 kartına göre talimatsız kullanım başarımı yaklaşık %1–5 düşürebilir.
- Model adını, sürümü ve belge kalıbını indeksin yanında saklayın; sorgu kodlayıcısı başlarken bunları denetlesin.
- Sorgu vektörü önbelleğinin anahtarı model, sürüm, kalıp ve temizlenmiş metnin özetidir. LangChain'in `CacheBackedEmbeddings`'i varsayılan olarak sorguları önbelleğe almaz.
- Model değişince sorgu kodlayıcısı ve indeks birlikte değişir; geçiş yeniden indekslemeyle yapılır.
- Vektör önbelleği kullanıcılar arasında paylaşılabilir, sonuç önbelleği yetki bilgisi olmadan paylaşılamaz.
:::

## Kaynaklar

- [Hugging Face: intfloat/multilingual-e5-large model kartı](https://huggingface.co/intfloat/multilingual-e5-large)
- [Hugging Face: BAAI/bge-large-en-v1.5 model kartı](https://huggingface.co/BAAI/bge-large-en-v1.5)
- [Hugging Face: intfloat/e5-mistral-7b-instruct model kartı](https://huggingface.co/intfloat/e5-mistral-7b-instruct)
- [Hugging Face: Qwen/Qwen3-Embedding-0.6B model kartı](https://huggingface.co/Qwen/Qwen3-Embedding-0.6B)
- [Cohere API başvurusu: Embed](https://docs.cohere.com/reference/embed)
- [LangChain başvurusu: CacheBackedEmbeddings](https://reference.langchain.com/python/langchain-classic/embeddings/cache/CacheBackedEmbeddings)
