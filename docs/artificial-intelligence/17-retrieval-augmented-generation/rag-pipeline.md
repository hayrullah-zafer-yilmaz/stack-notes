---
title: RAG hattı (RAG Pipeline)
description: Çevrim dışı indeksleme hattı ile çevrim içi sorgu hattı, ikisinin adımları ve farklı kısıtları, aralarındaki tek bağ olan indeks ve manifest, Python'da Türkçe büyük-küçük harf farkıyla bozulan bir getirme ve ortak dönüşümle düzeltilmesi, tazelik gecikmesi, bir hatayı doğru hatta aramak, silinen belgeler ve yetkilerin indekse taşınması.
---

# RAG hattı (RAG Pipeline)

Bir RAG sistemi, birbirinden farklı zamanlarda çalışan iki hattan oluşur. Biri belgeleri hazırlayıp indekse yazar ve kullanıcıyı hiç görmez. Öteki her soruda çalışır ve kullanıcı cevabı beklerken bitmek zorundadır. Bu sayfada iki hattın adımlarını, aralarındaki veri akışını, ikisi aynı dili konuşmadığında neyin bozulduğunu ve indeksin ne kadar taze olduğunu göreceksiniz.

::: info Bu konuda
- İki hat, iki farklı saat
- Çevrim dışı indeksleme hattı
- Çevrim içi sorgu hattı
- Aradaki veri akışı: indeks bir sözleşmedir
- Python ile iki hattın uyuşmazlığını görmek
- Tazelik: belge değişti, indeks ne zaman bilir?
- Bir hatayı doğru hatta aramak
- Tuzaklar ve güvenlik
:::

## İki hat, iki farklı saat

Hat (**pipeline**), bir verinin sırayla geçtiği adımlar dizisidir; her adımın çıktısı bir sonrakinin girdisi olur. RAG'de iki hat vardır:

- **Çevrim dışı indeksleme hattı (offline indexing pipeline):** Belgeleri kaynaklarından alır, parçalara böler, vektöre çevirir ve indekse yazar. Bir belge eklendiğinde ya da değiştiğinde, ya da gece gibi zamanlanmış bir saatte çalışır. Kullanıcı onu beklemez.
- **Çevrim içi sorgu hattı (online query pipeline):** Kullanıcının sorusunu alır, indekste arar, prompt'u kurar ve cevabı üretir. Her istekte çalışır ve kullanıcı cevabı beklerken bitmelidir.

"Çevrim dışı" ve "çevrim içi" burada internet bağlantısıyla ilgili değildir. Bir işin kullanıcı isteğinin yolunda olup olmadığını anlatır. LangChain'in RAG eğitimi de bu ayrımı yapar: indeks bir kez kurulur, getirme ise çalışma zamanında bu indeksi arar ve her soruda kaynakları baştan okumaz.

İki hattın kısıtları farklıdır, bu yüzden farklı biçimde tasarlanırlar:

| | Çevrim dışı indeksleme hattı | Çevrim içi sorgu hattı |
| --- | --- | --- |
| Ne zaman çalışır? | Belge değişince ya da zamanlanmış | Her kullanıcı isteğinde |
| Neyi önemser? | Toplam iş hacmi (saatte kaç belge) | Gecikme (bir istek kaç milisaniye) |
| Ne kadar sürebilir? | Dakikalar, saatler | Genellikle birkaç saniye |
| Pahalı işler | Ayrıştırma, OCR, gömme, LLM ile özet | LLM çağrısı, yeniden sıralama |
| Hata olursa | Yeniden denenir; kullanıcı fark etmez | Kullanıcı hatayı ya da kötü cevabı görür |

Bu ayrım bir tasarım ilkesi verir: **pahalı ve bir kez yapılabilen her işi çevrim dışı hatta taşıyın.** Bir PDF'i ayrıştırmak, her parçaya bir bağlam cümlesi eklemek (bkz. [Bağlamsal parçalama](./contextual-chunking)) ya da parçaları vektöre çevirmek bir kez yapılır ve sonucu indekste saklanır. Sorgu hattına yalnızca soruya bağlı olan işler kalır.

::: tip Akılda tutun
İndeksleme hattı iş hacmi için, sorgu hattı gecikme için tasarlanır. Soruya bağlı olmayan her pahalı işi indeksleme hattına taşıyın.
:::

## Çevrim dışı indeksleme hattı

İndeksleme hattının adımları aşağıdaki gibidir. Her adımın bu bölümde kendi sayfası var; burada yalnızca sırayı ve her adımın neden gerektiğini görüyoruz.

1. **Yükleme:** Belgeyi kaynağından okumak: dosya sisteminden, bir web sayfasından, bir veritabanından ya da bir API'den ([Belge yükleme](./document-loading)).
2. **Ayrıştırma:** PDF, HTML ya da Word gibi biçimleri düz metne ve yapıya (başlıklar, tablolar, listeler) çevirmek ([Belge ayrıştırma](./document-parsing)).
3. **Temizleme ve normalleştirme:** Sayfa üst bilgilerini, menüleri ve tekrar eden metni atmak; Unicode, boşluk ve satır sonu farklarını tek bir düzene getirmek ([Belge temizleme](./document-cleaning), [Belge normalleştirme](./document-normalization)).
4. **Üst veri:** Kaynak, tarih, sürüm ve erişim bilgisini belgeye eklemek ([Belge üst verisi](./document-metadata)).
5. **Parçalama:** Belgeyi getirilebilir parçalara bölmek ([Belgeyi parçalama](./document-chunking)).
6. **Gömme:** Her parçayı vektöre çevirmek ([Belge gömme](./document-embedding)).
7. **İndekse yazma:** Parçayı, vektörünü ve üst verisini indekse kaydetmek ([Belge indeksleme](./document-indexing)).

Anthropic'in Eylül 2024 tarihli "Introducing Contextual Retrieval" yazısı da yaygın RAG hazırlığını bu sırayla anlatır: bilgi tabanını küçük metin parçalarına bölmek, bir gömme modeliyle bu parçaları vektörlere çevirmek ve vektörleri anlamsal benzerlikle arama yapılabilen bir vektör veritabanına yazmak. Yazı, tam sözcük eşleşmesi için yanında bir BM25 indeksi kurmayı da önerir.

Bu adımların bütününe veri alımı (**data ingestion**) da denir. Hattın tamamı, adımların hangi durumda gerektiği ve sırası [Veri alımı](./data-ingestion) ve [Belge ön işleme](./document-preprocessing) sayfalarında anlatılıyor.

## Çevrim içi sorgu hattı

Sorgu hattı da iki parçaya ayrılır: soruyu sıralı parçalara çeviren **getirme hattı** ve parçalardan cevabı çıkaran **üretim hattı**.

1. **Sorgu işleme:** Soruyu aramaya hazırlamak: temizlemek, sohbet geçmişine bağlı soruyu tek başına anlaşılır hale getirmek ([Sorgu işleme](./query-processing)).
2. **Sorgu gömme:** Vektör araması yapılacaksa soruyu, parçalarla aynı gömme modeliyle vektöre çevirmek ([Sorgu gömme](./query-embedding)).
3. **Arama, filtreleme ve birleştirme:** İndekste aramak, yetki ve üst veri filtrelerini uygulamak, birden çok aramanın sonuçlarını birleştirmek.
4. **Yeniden sıralama:** Adayları daha doğru bir modelle yeniden puanlamak ([RAG'de yeniden sıralama](./reranking)).
5. **Bağlamı birleştirme:** Seçilen parçaları sıralamak, tekilleştirmek ve token bütçesine sığdırmak ([Bağlamı birleştirme](./context-assembly)).
6. **Üretim:** Prompt'u kurup modeli çağırmak ([Cevap üretme](./answer-generation)).
7. **Denetim ve biçimlendirme:** Atıfları doğrulamak, cevabı kullanıcıya uygun biçimde göstermek.

İlk dört adım [Getirme hattı](./retrieval-pipeline), son üç adım [Üretim hattı](./generation-pipeline) sayfasında ayrıntılı anlatılıyor.

## Aradaki veri akışı: indeks bir sözleşmedir

İki hat birbirini hiç çağırmaz. İndeksleme hattı indekse yazar, sorgu hattı indeksten okur. Bu yüzden indeks, iki hat arasındaki sözleşmedir ve bu sözleşme yalnızca parça kayıtlarından oluşmaz. Parçaların **nasıl** üretildiği de sözleşmenin parçasıdır:

- **Gömme modeli:** Sorgu vektörü, parça vektörleriyle aynı modelle üretilmelidir. Farklı modellerin vektörleri farklı uzaylardadır; aralarındaki kosinüs benzerliğinin bir anlamı yoktur.
- **Metin dönüşümleri:** Anahtar sözcük araması yapılıyorsa, büyük-küçük harf çevirisi, noktalama temizliği ve sözcüklere ayırma iki hatta da aynı olmalıdır.
- **Sorgu önekleri:** Bazı gömme modelleri, belgeye ve sorguya farklı önekler eklenmesini ister (bkz. [Anlamsal arama](../16-embeddings-and-vector-databases/semantic-search)). Bu kural da iki hat arasındaki sözleşmenin parçasıdır.

<RagRagPipelineTwoPipelinesDiagram />

Bu kuralları güvenceye almanın yolu, iki hattın da aynı kodu çağırması ve indeksin, nasıl kurulduğunu yanında taşımasıdır. İndeksin yanında saklanan bu bilgiye manifest diyeceğiz: hangi gömme modeli, hangi normalleştirme, hangi parçalama ayarları ve hangi tarihte kurulduğu.

::: tip Akılda tutun
İndeksleme ve sorgu hatları aynı gömme modelini ve aynı metin dönüşümlerini kullanmak zorundadır. Bunu iki ekibin dikkatine bırakmayın: indeksin manifestine yazın ve sorgu hattı oradan okusun.
:::

## Python ile iki hattın uyuşmazlığını görmek

Türkçe, bu uyuşmazlığın en kolay görüldüğü dillerden biridir, çünkü büyük-küçük harf kuralları İngilizceden farklıdır: "I" harfinin küçüğü "ı", "İ" harfinin küçüğü "i"dir. Python'un `str.lower()` metodu ise dilden bağımsız Unicode kurallarını uygular. Aşağıdaki programda iki ekip aynı RAG sisteminin iki hattını yazıyor. İndeksleme ekibi metni `str.lower()` ile küçültmüş, sorgu ekibi Türkçe kurallara uyan `tr_kucuk` fonksiyonunu yazmış.

```python
import re


def tr_kucuk(metin):
    # Türkçede I'nın küçüğü ı, İ'nin küçüğü i'dir.
    return metin.replace("I", "ı").replace("İ", "i").lower()


def sozcukler(metin, kucult):
    return set(re.findall(r"\w+", kucult(metin)))


belgeler = {
    "izin-1": "İzin talepleri en az üç iş günü önce sisteme girilir.",
    "masraf-1": "Masraf talepleri ay sonuna kadar sisteme girilir.",
}

# Çevrim dışı hat: bir ekip str.lower ile indeksledi.
indeks = {k: sozcukler(m, str.lower) for k, m in belgeler.items()}
print("indeksteki izin-1:", sorted(indeks["izin-1"]))

# Çevrim içi hat: başka bir ekip sorguyu tr_kucuk ile işliyor.
soru = sozcukler("İzin talepleri ne zaman girilir?", tr_kucuk)
print("sorgu sözcükleri :", sorted(soru))
for kimlik, sozcuk_kumesi in indeks.items():
    print(f"  {kimlik:9} ortak: {sorted(soru & sozcuk_kumesi)}")
```

```text
indeksteki izin-1: ['az', 'en', 'girilir', 'günü', 'i', 'iş', 'sisteme', 'talepleri', 'zin', 'önce', 'üç']
sorgu sözcükleri : ['girilir', 'izin', 'ne', 'talepleri', 'zaman']
  izin-1    ortak: ['girilir', 'talepleri']
  masraf-1  ortak: ['girilir', 'talepleri']
```

İndeksteki `izin-1` parçasına bakın: "izin" sözcüğü yok; onun yerine `'i'` ve `'zin'` diye iki parça var. Bunun nedeni, `"İ".lower()` çağrısının tek bir "i" değil, "i" ve ardından bir birleşik nokta işareti (U+0307) döndürmesidir. Python bunu Unicode'un dilden bağımsız kuralına göre yapar. Birleşik nokta bir harf sayılmadığı için `\w+` düzenli ifadesi sözcüğü o noktadan ikiye böldü. Sorgu tarafında ise `tr_kucuk` "İzin" sözcüğünü doğru biçimde "izin" yaptı. Sonuç: sorunun en ayırt edici sözcüğü indekste hiçbir zaman bulunamıyor ve izin parçası ile masraf parçası aynı puanı alıyor. Getirici, soruyla ilgisiz masraf parçasını izin parçasından ayıramıyor.

Bu hata hiçbir yerde bir istisna fırlatmaz. Sistem çalışır, yalnızca bazı sorularda biraz daha kötü sonuç verir. Bu tür hataları ancak getirmeyi ölçerek fark edersiniz (bkz. [Getirme değerlendirmesi](./retrieval-evaluation)).

Düzeltme, iki hattın aynı dönüşümü kullanmasını şansa bırakmamaktır. Aşağıdaki kod yukarıdakinin devamıdır. `indeksle` fonksiyonu kullandığı normalleştirmenin adını indeksin manifestine yazıyor; `sorgula` fonksiyonu normalleştirmeyi kendisi seçmiyor, manifestten okuyor:

```python
NORMALLESTIRICILER = {"lower": str.lower, "tr_kucuk": tr_kucuk}


def indeksle(belgeler, normallestirme):
    kucult = NORMALLESTIRICILER[normallestirme]
    return {
        "manifest": {"normallestirme": normallestirme, "gomme_modeli": "yok (sözcük kümesi)"},
        "parcalar": {k: sozcukler(m, kucult) for k, m in belgeler.items()},
    }


def sorgula(indeks, soru):
    # Sorgu hattı normalleştirmeyi kendisi seçmez, indeksin manifestinden okur.
    kucult = NORMALLESTIRICILER[indeks["manifest"]["normallestirme"]]
    s = sozcukler(soru, kucult)
    puanlar = {k: len(s & v) for k, v in indeks["parcalar"].items()}
    return sorted(puanlar.items(), key=lambda x: -x[1])


indeks = indeksle(belgeler, "tr_kucuk")
print(indeks["manifest"])
print(sorgula(indeks, "İzin talepleri ne zaman girilir?"))
print(sorgula(indeks, "İZİN TALEPLERİ NE ZAMAN GİRİLİR?"))
print(sorgula(indeks, "IZIN TALEPLERI NE ZAMAN GIRILIR?"))
```

```text
{'normallestirme': 'tr_kucuk', 'gomme_modeli': 'yok (sözcük kümesi)'}
[('izin-1', 3), ('masraf-1', 2)]
[('izin-1', 3), ('masraf-1', 2)]
[('izin-1', 0), ('masraf-1', 0)]
```

Artık iki hat aynı dönüşümü kullanıyor: izin parçası üç ortak sözcükle öne geçti ve Türkçe büyük harflerle yazılmış soru da aynı sonucu verdi. Gerçek bir sistemde manifestte bir fonksiyon adı yerine gömme modelinin adı ve sürümü, parçalama ayarları ve normalleştirme kurallarının sürümü durur. Sorgu hattı başlarken bu değerleri kendi ayarlarıyla karşılaştırır ve uyuşmazlık varsa sessizce yanlış sonuç vermek yerine hata verir.

Son satır başka bir dersi gösteriyor. Türkçe karakter kullanmadan, İngilizce klavyeyle "IZIN" yazan bir kullanıcı "izin" demek istemiştir. Ama Türkçe kurala göre "I" harfinin küçüğü "ı" olduğu için sorgu "ızın" oldu ve hiçbir parçayla eşleşmedi. Bunun çözümü de bir normalleştirme kararıdır (örneğin iki hatta da "ı" harfini "i" ile eşlemek) ve yine iki hatta birden uygulanmalıdır. Türkçe metinlerde bu kararlar [Belge normalleştirme](./document-normalization) ve [Anahtar sözcükle getirme](./keyword-retrieval) sayfalarında ayrıntılı ele alınıyor.

::: warning Bir hattı değiştirip ötekini unutmak
Normalleştirme kuralını, parçalama ayarını ya da gömme modelini yalnızca indeksleme hattında değiştirirseniz, indeks yalnızca yeni belgeler için yeni kurala göre kurulur ve eski belgelerle karışır. Sorgu hattı da hangi kuralla arayacağını bilemez. Bu tür bir değişiklik, bütün indeksin yeniden kurulmasını ve iki hattın aynı anda güncellenmesini gerektirir (bkz. [Yeniden indeksleme](./re-indexing)).
:::

## Tazelik: belge değişti, indeks ne zaman bilir?

Sorgu hattı yalnızca indekste olanı görür. Bir belge değiştiğinde, indeksleme hattı yeni sürümü indekse yazana kadar geçen sürede sistem eski bilgiyle cevap verir. Bu süreye tazelik gecikmesi (**freshness lag**) diyeceğiz.

<RagRagPipelineFreshnessDiagram />

Lewis ve arkadaşlarının özgün RAG makalesi (2020) bu davranışın iyi yanını göstermişti: Wikipedia'nın 2016 ve 2018 tarihli iki ayrı indeksiyle yapılan denemede, modelin görevi değişen dünya liderleriyle ilgili sorulara verdiği cevaplar yalnızca indeks değiştirilerek, yeniden eğitim olmadan güncellendi. Ama aynı davranışın öteki yüzü de vardır: indeks güncellenmezse model, belgeler değişmiş olsa da eski cevabı vermeye devam eder.

Tazelik gecikmesi, indeksleme hattının nasıl tetiklendiğine bağlıdır:

- **Zamanlanmış yeniden kurulum:** Her gece bütün belgeleri yeniden işlemek. Basittir ama gecikme bir güne kadar çıkar ve büyük koleksiyonlarda pahalıdır.
- **Değişince tetiklenen artımlı indeksleme:** Yalnızca yeni ve değişen belgeleri işlemek. Gecikme dakikalara iner; ama hangi belgenin değiştiğini bilmek ve eski parçaları güvenle silmek gerekir ([Artımlı indeksleme](./incremental-indexing), [Belge güncelleme](./document-updates)).
- **Sorgu anında canlı kaynak:** Saniyeler içinde değişen veri (stok, fiyat, uçuş durumu) için indekse hiç yazmadan, sorgu sırasında doğrudan kaynağa gitmek ([Gerçek zamanlı RAG](./real-time-rag), [Dış bilgi getirme](./external-knowledge-retrieval)).

Hangi gecikmenin kabul edilebilir olduğu alana bağlıdır. Bir şirket el kitabı için bir gün sorun olmayabilir; bir fiyat listesi için bir saat bile fazladır. Kullanıcıya cevabın dayandığı belgenin tarihini göstermek, gecikmeyi sıfırlamasa da onu görünür kılar.

::: tip Akılda tutun
RAG'in cevabı indeks kadar tazedir. Her kaynak için kabul edilebilir tazelik gecikmesini belirleyin ve indeksleme hattının tetiklenme biçimini buna göre seçin.
:::

## Bir hatayı doğru hatta aramak

Bir RAG sistemi kötü bir cevap verdiğinde ilk soru, hatanın hangi hatta olduğudur. Kayıtlarda her istek için getirilen parçaları saklıyorsanız (kimlikleri ve puanlarıyla), bu soruyu çoğu zaman birkaç dakikada cevaplayabilirsiniz.

| Belirti | Önce bakılacak yer |
| --- | --- |
| Doğru belge indekste hiç yok | İndeksleme hattı: yükleme ya da yetki filtresi |
| Belge var ama metni bozuk (tablolar dağılmış, sayfa numaraları karışmış) | İndeksleme hattı: ayrıştırma ve temizleme |
| Cevabı içeren cümle iki parçaya bölünmüş | İndeksleme hattı: parçalama |
| Doğru parça indekste ama ilk k sonuç arasında yok | Sorgu hattı: getirme (sorgu işleme, arama, filtre) |
| Doğru parça getirilmiş ama bağlama girmemiş | Sorgu hattı: yeniden sıralama ya da bağlamı birleştirme |
| Doğru parça bağlamda ama cevap yanlış | Sorgu hattı: üretim (prompt, model) |
| Belge güncellenmiş ama cevap eski | İki hat arası: tazelik gecikmesi |

Bu tablonun ilk üç satırı indeksleme hattındadır ve modeli ne kadar iyileştirirseniz iyileştirin düzelmez. Bölümün giriş sayfasındaki uyarı buradan gelir: RAG'deki hataların önemli bir kısmı modelden değil, kötü okunmuş ya da kötü bölünmüş belgelerden kaynaklanır. Getirmeyi ve üretimi ayrı ayrı ölçmenin yolu [RAG değerlendirmesi](./rag-evaluation) sayfasında.

## Tuzaklar ve güvenlik

::: warning Sorgu hattında pahalı indeksleme işi yapmak
"Bu PDF'i şimdi okuyup cevaplayalım" demek, ayrıştırmayı ve gömmeyi kullanıcının beklediği süreye taşır. Kullanıcının yüklediği bir belge için bu bazen kaçınılmazdır, ama aynı belge tekrar sorulacaksa sonucu indekse yazın. Aynı işi her istekte tekrarlamak hem gecikmeyi hem maliyeti katlar.
:::

::: danger Silinen belge indekste yaşamaya devam eder
Bir belge kaynağında silindiğinde ya da kişisel veri içerdiği için kaldırılması istendiğinde, indeksleme hattı bunu fark etmezse belgenin parçaları indekste kalır ve RAG onları cevaplarda kullanmaya devam eder. Önbellekteki eski cevaplar da aynı bilgiyi taşıyabilir. Her parçayı kaynak belgesinin kimliğiyle saklayın, kaynaktaki silmeleri indeksleme hattına bir olay olarak iletin ve bir belgenin bütün parçalarını, vektörlerini ve önbellek kayıtlarını birlikte silin. Böylece "silindi" sözü indekste de gerçek olur. Ayrıntılar [Belge silme](./document-deletion) sayfasında.
:::

::: danger İndeksleme hattının yetkisi kullanıcınınkinden geniştir
İndeksleme hattı bütün kaynakları okuyabilecek yetkiyle çalışır, çünkü herkesin belgesini indekslemesi gerekir. Kaynaktaki erişim bilgisini parçaya taşımazsa, indeks bütün belgeleri herkese açık hale getirir ve sorgu hattı bir kullanıcıya göremeyeceği bir belgeyi getirebilir. Her belgenin erişim listesini indekslerken parçanın üst verisine yazın, kaynakta yetki değiştiğinde parçaları da güncelleyin ve sorgu hattında bu alana göre filtreleyin. Konu [RAG'de üst veri filtreleme](./metadata-filtering) ve [Kurumsal RAG](./enterprise-rag) sayfalarında derinleşiyor.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Hat | pipeline | Verinin sırayla geçtiği adımlar dizisi. |
| Çevrim dışı indeksleme hattı | offline indexing pipeline | Belgeleri işleyip indekse yazan, kullanıcıyı beklemeyen hat. |
| Çevrim içi sorgu hattı | online query pipeline | Her istekte soruyu cevaba çeviren hat. |
| Veri alımı | data ingestion | Belgeleri kaynaklarından indekse taşıyan adımların bütünü. |
| Manifest | manifest | İndeksin hangi model, ayar ve kurallarla kurulduğunu söyleyen kayıt. |
| Normalleştirme | normalization | Metni tek bir düzene getirmek: harf, boşluk, Unicode biçimi. |
| Tazelik gecikmesi | freshness lag | Belgenin değişmesiyle indeksin güncellenmesi arasında geçen süre. |
| Artımlı indeksleme | incremental indexing | Yalnızca yeni ve değişen belgeleri işleyerek indeksi güncellemek. |
| İş hacmi | throughput | Birim zamanda işlenen iş miktarı. |
| Gecikme | latency | Bir isteğin baştan sona süresi. |

## Özet

::: tip Özet
- RAG'de iki hat vardır: belgeleri işleyip indekse yazan çevrim dışı indeksleme hattı ve her istekte çalışan çevrim içi sorgu hattı.
- İndeksleme hattı iş hacmi, sorgu hattı gecikme için tasarlanır. Soruya bağlı olmayan pahalı işler indeksleme hattına taşınmalıdır.
- İki hat yalnızca indeks üzerinden konuşur. Gömme modeli ve metin dönüşümleri iki hatta aynı olmalıdır; bunu indeksin manifestine yazmak en güvenli yoldur.
- Türkçede `str.lower()` "İ" harfini "i" ve birleşik noktaya çevirir; iki hat farklı küçültme kullanırsa getirme sessizce kötüleşir.
- RAG'in cevabı indeks kadar tazedir. Zamanlanmış, artımlı ya da canlı kaynaklı indeksleme farklı tazelik gecikmeleri verir.
- Kötü bir cevabın kaynağını, getirilen parçaları kayıtlarda saklayarak doğru hatta ve doğru adımda arayın.
- Silinen belgeler ve kaynaktaki yetkiler indekse de taşınmalıdır.
:::

## Kaynaklar

- [Anthropic (2024): Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
- [LangChain: Retrieval Augmented Generation (RAG) with Deep Agents](https://docs.langchain.com/oss/python/langchain/rag)
- [LlamaIndex: Introduction to RAG](https://developers.llamaindex.ai/python/framework/understanding/rag/)
- [Lewis ve arkadaşları (2020): Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (arXiv)](https://arxiv.org/abs/2005.11401)
