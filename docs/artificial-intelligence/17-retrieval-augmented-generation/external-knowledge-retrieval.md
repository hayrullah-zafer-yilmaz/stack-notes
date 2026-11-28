---
title: Dış bilgi getirme (External Knowledge Retrieval)
description: Modelin ağırlıklarında olmayan bilginin türleri (güncel, kuruma özel, kişiye özel ve uzun kuyruktaki bilgi), Mallen ve arkadaşlarının (2023) popülerlik bulguları ve uyarlanabilir getirme, dış kaynak türleri ve karşılaştırması, önceden indekslemek ile sorgu anında getirmek, ne zaman getirileceğine karar vermek, Python'da soruya göre kaynak seçmek, Anthropic'in web arama aracı ve Google'ın dayandırma kaynakları (Aralık 2026), tuzaklar ve güvenlik.
---

# Dış bilgi getirme (External Knowledge Retrieval)

Bir modelin bildiği her şey, eğitim verisinden ağırlıklarına geçen bilgidir. Bunun dışındaki her bilgi (dünün haberi, şirketinizin politikası, bir müşterinin sipariş durumu, az bilinen bir kişinin doğum yılı) modelin dışından getirilmek zorundadır. Bu sayfada modelin dışındaki bilginin türlerini, bu bilginin hangi kaynaklardan gelebileceğini, ne zaman getirmeye gerek olduğunu ve dış kaynaklara bağlanmanın risklerini göreceksiniz.

::: info Bu konuda
- Modelin bilmediği bilgi: dört tür
- Uzun kuyruk: model neyi iyi bilmez?
- Dış bilgi kaynakları
- Önceden indekslemek mi, sorgu anında getirmek mi?
- Ne zaman getirmeli?
- Python ile soruya göre kaynak seçmek
- Sağlayıcıların hazır araçları
- Tuzaklar ve güvenlik
:::

## Modelin bilmediği bilgi: dört tür

Lewis ve arkadaşlarının özgün RAG makalesi (2020), modelin ağırlıklarındaki bilgiye parametrik bellek (**parametric memory**), modelin dışında duran ve aranabilen bilgiye parametrik olmayan bellek (**non-parametric memory**) adını verdi (bkz. [Getirmeyle zenginleştirilmiş üretim](./retrieval-augmented-generation)). Dış bilgi getirme (**external knowledge retrieval**), ikinci türden bilgiyi bulup modelin bağlamına koymaktır. Modelin ağırlıklarında bulunmayan ya da güvenilir biçimde bulunmayan bilgi dört türe ayrılır:

1. **Güncel bilgi.** Modelin bilgi kesim tarihinden sonra olan her şey: yeni bir yönetmelik, bir kütüphanenin son sürümü, bu sabahki duyuru.
2. **Kuruma özel bilgi.** Hiçbir zaman herkese açık olmamış belgeler: iç politikalar, teknik belgeler, sözleşmeler, destek kayıtları.
3. **Kişiye ya da ana özel bilgi.** O kullanıcıya ait ve sürekli değişen veriler: izin bakiyesi, sipariş durumu, hesap hareketleri. Bu bilgi bir belgede değil, bir veritabanında ya da bir sistemin API'sinde durur.
4. **Uzun kuyruktaki bilgi.** Eğitim verisinde bulunan ama çok az geçen olgular: küçük bir şirketin kuruluş yılı, az bilinen bir yazarın kitapları. Model bunları "görmüş" olabilir ama güvenilir biçimde hatırlamaz.

İlk üç türde modelin bilmediği açıktır. Dördüncüsü daha sinsidir, çünkü model bu konularda da kendinden emin bir cevap verir ve cevap bazen doğru çıkar.

## Uzun kuyruk: model neyi iyi bilmez?

Mallen ve arkadaşlarının ACL 2023'te yayımlanan "When Not to Trust Language Models" çalışması, modelin hangi olguları güvenilir bildiğini ölçtü. Yazarlar 14 bin soruluk PopQA adlı bir soru kümesi hazırladı ve soruların konusu olan varlıkların popülerliğini (Wikipedia sayfalarının aylık görüntülenme sayısını) de kaydetti. On farklı modeli ve dört getirme yöntemini denediler. Bulgular şunlardı:

- Modeller **az bilinen** varlıklarla ilgili olgularda zorlanıyordu. Model boyutunu büyütmek, uzun kuyruktaki bu olguları ezberlemeyi belirgin biçimde iyileştirmiyordu.
- **Getirmeyle desteklenen** modeller, bu sorularda kendilerinden kat kat büyük modelleri büyük farkla geçiyordu.
- Buna karşılık **çok bilinen** varlıklarla ilgili sorularda, getirmesiz modeller rekabetçi kalıyordu. Getirme burada her zaman fayda sağlamıyordu.
- Yazarlar bu yüzden **uyarlanabilir getirme** (**adaptive retrieval**) önerdi: dış belleğe yalnızca gerektiğinde başvurmak. Bu yöntem hem başarımı belirgin biçimde artırdı hem de çıkarım maliyetini azalttı.

Bu çalışmadan RAG için iki ders çıkar. Birincisi, "model bunu zaten biliyordur" varsayımı, konu ne kadar az biliniyorsa o kadar tehlikelidir. İkincisi, getirme bedava değildir: her soruda getirmek maliyet ve gecikme ekler, bazen de modelin zaten bildiği bir şeyi ilgisiz parçalarla bulandırır.

::: tip Akılda tutun
Model, sık geçen bilgileri iyi, az geçenleri kötü hatırlar ve ikisinde de aynı kendinden emin tonla konuşur. Konu ne kadar özel ya da az biliniyorsa, cevabı dış bir kaynağa dayandırmak o kadar önemlidir.
:::

## Dış bilgi kaynakları

Dış bilgi tek bir yerden gelmez. Her kaynak türü farklı bilgi için uygundur ve farklı riskler taşır.

<RagExternalKnowledgeRetrievalSourcesDiagram />

| Kaynak | İyi olduğu bilgi | Tazelik | Kontrol ve güven | Ayrıntı |
| --- | --- | --- | --- | --- |
| Belge indeksi | Kuruma özel, metin halindeki bilgi | İndeksleme sıklığına bağlı | Yüksek: içeriği siz seçersiniz | [Veri alımı](./data-ingestion) |
| Web araması | Güncel, herkese açık bilgi | Yüksek | Düşük: içeriği başkaları yazar | Bu sayfa |
| Veritabanı ve API | Kişiye özel, yapılandırılmış, canlı veri | Canlı | Yüksek, ama yetki dikkat ister | [SQL ile RAG](./sql-rag) |
| Bilgi grafı | Varlıklar arasındaki ilişkiler | Graf güncellemesine bağlı | Yüksek | [Bilgi grafıyla RAG](./knowledge-graph-rag) |

**Belge indeksi** bu bölümün asıl konusudur: belgeler önceden işlenir, parçalanır ve aranabilir bir indekse yazılır. **Web araması**, sorgu anında bir arama motoruna gidip sonuç sayfalarını ya da özetlerini getirir. Bilgi tazedir, ama kaynağın güvenilirliği sizin elinizde değildir. **Veritabanları ve API'ler**, metin değil yapılandırılmış veri döndürür: bir tablo satırı, bir JSON nesnesi. Bu veri ya doğrudan bağlama konur ya da önce modelin üreteceği bir SQL sorgusuyla çekilir. **Bilgi grafları**, varlıkları ve aralarındaki ilişkileri (kim kime bağlı, hangi ürün hangi parçayı kullanıyor) saklar ve "ilişkiyi izleyerek" bulunan bilgiyi getirir (bkz. [Bilgi grafları](../03-fundamentals/knowledge-graphs) ve [Graf tabanlı getirme](./graph-based-retrieval)).

Bir sistem bu kaynakların birkaçını birlikte kullanabilir. Bir soruyu doğru kaynağa göndermeye sorgu yönlendirme denir ([Sorgu yönlendirme](./query-routing)); birden çok kaynaktan gelen bilgiyi tek cevapta birleştirmek ise [Hibrit RAG](./hybrid-rag) sayfasının konusu.

## Önceden indekslemek mi, sorgu anında getirmek mi?

Dış bilgiyi getirmenin iki zamanı vardır:

- **Önceden indekslemek (pre-indexing):** Kaynağı belli aralıklarla okuyup kendi indeksinize yazmak. Sorgu anında hızlıdır, içeriği denetleyebilir, parçalayabilir ve üst veriyle zenginleştirebilirsiniz. Ama bilgi indeks kadar tazedir ve kaynağın bir kopyasını saklamak zorunda kalırsınız (bkz. [RAG hattı](./rag-pipeline)).
- **Sorgu anında getirmek (live retrieval):** Her soruda kaynağa doğrudan gitmek: bir arama API'sini ya da bir iç servisi çağırmak. Bilgi her zaman günceldir ve kopya saklamazsınız. Ama her istek kaynağın hızına, kotasına ve erişilebilirliğine bağlı olur; dönen içeriği önceden temizleyemezsiniz.

Seçim, bilginin ne kadar hızlı değiştiğine bağlıdır. Ayda bir güncellenen bir el kitabını her soruda yeniden okumak israftır. Saniyeler içinde değişen bir stok sayısını indekslemek ise anlamsızdır, çünkü indeks yazıldığı anda eskir. Bu ikinci tür veri için [Gerçek zamanlı RAG](./real-time-rag) sayfasına bakın.

::: tip Akılda tutun
Yavaş değişen bilgiyi önceden indeksleyin, hızlı değişen ya da kişiye özel bilgiyi sorgu anında kaynağından getirin.
:::

## Ne zaman getirmeli?

En basit RAG her soruda getirir. Mallen ve arkadaşlarının bulgusu bunun her zaman en iyisi olmadığını gösterdi: genel ve sık geçen bilgide getirme maliyet ekler ama fayda sağlamayabilir. Bu yüzden birçok sistem önce getirmenin gerekip gerekmediğine, sonra hangi kaynağa gidileceğine karar verir:

<RagExternalKnowledgeRetrievalDecisionDiagram />

Bu karar üç yolla verilebilir:

- **Kurallarla:** Sorudaki sözcüklere ya da arayüzdeki bağlama göre. Basit ve öngörülebilirdir, ama yeni soru biçimlerine uyum sağlayamaz.
- **Küçük bir sınıflandırıcıyla:** Soruları türüne göre sınıflandıran ayrı bir model. [Uyarlanabilir RAG](./adaptive-rag) sayfasında anlatılan yaklaşım, sorunun zorluğuna göre getirmesiz, tek adımlı ya da çok adımlı yolu böyle seçer.
- **Modelin kendisiyle:** Modele getirmeyi bir araç olarak verip ne zaman kullanacağına onun karar vermesi. Anthropic'in web arama aracı böyle çalışır (aşağıda); bu yaklaşımın genel hali [Ajan tabanlı RAG](./agentic-rag) ve [Kendini değerlendiren RAG](./self-rag) sayfalarında.

Kuruma özel bir asistanda varsayılan davranış "getir" olmalıdır. Modelin şirketinizin politikasını bildiğini varsaymak, dördüncü tür bilgiyi (uzun kuyruk) birinci türle karıştırmaktır. "Getirmeye gerek yok" kararını yalnızca, getirmesiz cevabın yeterli olduğunu test kümenizde gösterdiğiniz soru türleri için verin.

## Python ile soruya göre kaynak seçmek

Aşağıdaki program dört soruyu dört farklı yola gönderiyor. Kaynak seçimi birkaç anahtar sözcüğe bakan basit kurallarla yapılıyor. Gerçek sistemlerde bu kararı çoğu zaman bir sınıflandırıcı ya da modelin kendisi verir; buradaki amaç kararın yapısını göstermek. **Üç kaynak da sahtedir:** ağa, bir veritabanına ya da bir İK sistemine bağlanmazlar, elle yazılmış sabit sonuçlar döndürürler. Her sonuç, ne zaman üretildiğini gösteren bir tarihle geliyor; program bu tarihten sonucun kaç günlük olduğunu hesaplıyor.

```python
from datetime import date

BUGUN = date(2026, 12, 4)


# Üç SAHTE kaynak: ağa ya da bir veritabanına bağlanmazlar, sabit sonuç döndürürler.
def belge_ara(soru):
    return {"kaynak": "izin_politikasi.md", "tarih": date(2026, 9, 1),
            "metin": "Yıllık izin hakkı kıdeme göre 20 ile 26 iş günüdür."}


def web_ara(soru):
    return {"kaynak": "https://kuzeyyazilim.example/basin", "tarih": date(2026, 12, 2),
            "metin": "Kuzey Yazılım İzmir'de yeni bir ofis açtığını duyurdu."}


def ik_api(soru, kullanici):
    return {"kaynak": f"ik-sistemi/bakiye/{kullanici}", "tarih": BUGUN,
            "metin": "Kalan yıllık izin: 7 iş günü."}


def kaynak_sec(soru):
    s = soru.lower()
    if "kaldı" in s or "bakiye" in s:
        return "api"    # kişiye özel, canlı veri
    if "duyuru" in s or "haber" in s:
        return "web"    # herkese açık, güncel
    if "politika" in s or "hakkı" in s:
        return "belge"  # kuruma özel, yavaş değişen
    return "yok"        # genel bilgi: getirmeye gerek yok


def getir(soru, kullanici):
    kaynak = kaynak_sec(soru)
    if kaynak == "api":
        return kaynak, ik_api(soru, kullanici)
    if kaynak == "web":
        return kaynak, web_ara(soru)
    if kaynak == "belge":
        return kaynak, belge_ara(soru)
    return kaynak, None


sorular = [
    "Bu yıl kaç gün iznim kaldı?",
    "Şirketin son basın duyurusu ne?",
    "Yıllık izin hakkı kıdeme göre nasıl değişir?",
    "Yıllık izin ne demektir?",
]
for soru in sorular:
    kaynak, sonuc = getir(soru, kullanici="ayse.k")
    print(f"{soru}\n  kaynak: {kaynak}")
    if sonuc:
        yas = (BUGUN - sonuc["tarih"]).days
        print(f"  {sonuc['metin']} ({sonuc['kaynak']}, {yas} gün önce)")
    else:
        print("  getirme yok: model kendi bilgisiyle cevaplar")
```

```text
Bu yıl kaç gün iznim kaldı?
  kaynak: api
  Kalan yıllık izin: 7 iş günü. (ik-sistemi/bakiye/ayse.k, 0 gün önce)
Şirketin son basın duyurusu ne?
  kaynak: web
  Kuzey Yazılım İzmir'de yeni bir ofis açtığını duyurdu. (https://kuzeyyazilim.example/basin, 2 gün önce)
Yıllık izin hakkı kıdeme göre nasıl değişir?
  kaynak: belge
  Yıllık izin hakkı kıdeme göre 20 ile 26 iş günüdür. (izin_politikasi.md, 94 gün önce)
Yıllık izin ne demektir?
  kaynak: yok
  getirme yok: model kendi bilgisiyle cevaplar
```

Her soru, bilginin türüne uygun bir kaynağa gitti:

- **İzin bakiyesi** kişiye özel ve canlı bir veridir; hiçbir belgede yazmaz. Bu yüzden İK sisteminin API'sine, **kullanıcının kimliğiyle** gidildi (`ayse.k`). Sonuç bugüne ait.
- **Basın duyurusu** herkese açık ve yeni bir bilgidir; web araması uygun. Sonuç iki günlük.
- **İzin politikası** kuruma özeldir ve yavaş değişir; belge indeksinden geldi. Parça 94 gün önce yazılmış bir belgeye dayanıyor.
- **"Yıllık izin ne demektir?"** genel bir kavram sorusudur ve getirme yapılmadı. Ama dikkat: "yıllık izin" kavramının tanımı genel bilgidir, "bu şirkette yıllık izin kaç gündür?" ise değildir. Kural tabanlı bir seçici bu ayrımı yanlış yapabilir; bu yüzden yukarıda varsayılanın "getir" olması önerildi.

Her sonucun tarihini taşımak, cevabı kullanıcıya gösterirken "bu bilgi 94 gün önceki bir belgeye dayanıyor" diyebilmenizi ve modelin eski bilgiyi yeniymiş gibi sunmasını önlemenizi sağlar. Tarihin getirmede ve cevapta nasıl kullanılacağı [Zamana duyarlı RAG](./temporal-rag) sayfasında.

## Sağlayıcıların hazır araçları

Web araması gibi dış kaynakları kendiniz bağlamak zorunda değilsiniz; büyük model sağlayıcıları bunları hazır araç olarak sunar. Aşağıdaki bilgiler sağlayıcıların Aralık 2026 itibarıyla belgelerinden alınmıştır; ayrıntılar sık değişir.

**Anthropic'in web arama aracı.** Messages API'ye eklenen bu araçla model, isteğin güncel, değişen ya da eğitim verisinin dışında kalan bilgiye bağlı olduğuna kendisi karar verip arama yapar. Belgeye göre model; yakın tarihli olaylar, güncel fiyatlar ve değişmiş olabilecek kurum ya da kişi bilgileri için arar, yerleşik olgular, matematik ya da konuşmada zaten verilmiş içerik için aramadan cevaplar. Arama sonuçlarına dayanan cevaplarda atıflar her zaman açıktır. Belgelerdeki araç tanımından kısaltılmış bir örnek:

```json
{
  "type": "web_search_20250305",
  "name": "web_search",
  "max_uses": 5,
  "allowed_domains": ["example.com", "trusteddomain.org"]
}
```

`max_uses` bir turdaki arama sayısını sınırlar. `allowed_domains` sonuçları yalnızca listelenen alan adlarından alır; bunun tersi olan `blocked_domains` da vardır, ama ikisi aynı istekte birlikte kullanılamaz. `user_location` sonuçları konuma göre yerelleştirir. Her arama sonucu, sayfanın en son ne zaman güncellendiğini gösteren bir `page_age` alanıyla gelir. Belgeler daha yeni sürümleri de listeler: `web_search_20260209` sürümünde model, arama sonuçlarını bağlama girmeden önce kod yazıp çalıştırarak süzebilir. Fiyat, Claude API'de 1.000 arama başına 10 ABD dolarıdır ve arama sonuçları ayrıca girdi token'ı olarak sayılır.

**Google'ın dayandırma kaynakları.** Google Cloud'un Vertex AI belgeleri, modelin cevabını bağlayabileceği kaynakları ayrı ayrı listeler: Google Arama, Google Haritalar, Elasticsearch, kendi arama API'niz ve Google'ın kendi RAG hizmeti bunlardan bazılarıdır.

Hazır araçlar hızlı başlatır, ama kaynak seçimini, sorguyu ve sonuçların ne kadarının bağlama gireceğini sağlayıcıya bırakır. Kuruma özel bilgi için ise hazır bir web aracı yetmez; kendi indeksiniz ve kendi getiriciniz gerekir.

## Tuzaklar ve güvenlik

::: warning Tarihsiz sonuç, eski bilgiyi yeni gibi gösterir
Bir dış kaynaktan gelen sonucu tarihi olmadan bağlama koyarsanız, model üç yıllık bir web sayfasındaki fiyatı bugünün fiyatı gibi sunabilir. Her sonuçla birlikte tarihini (yayımlanma ya da güncellenme tarihi) ve bugünün tarihini bağlama koyun. Talimatta modelden, tarihi eski bilgiyi kullanırken bunu belirtmesini isteyin.
:::

::: danger Web içeriği güvenilmez girdidir
Web aramasının getirdiği sayfaları herkes yazabilir. Bir sayfanın içine gizlenmiş bir talimat, onu okuyan modeli yönlendirebilir; bu dolaylı istem enjeksiyonudur (bkz. [İstem enjeksiyonu](../15-prompt-engineering/prompt-injection)). Web sonuçlarını kendi belgelerinizden ayrı ve "güvenilmez" diye işaretlenmiş bir alanda verin, mümkünse sonuçları `allowed_domains` gibi bir listeyle güvendiğiniz alan adlarına sınırlayın ve web içeriği okunduktan sonra modelin e-posta göndermek ya da kayıt değiştirmek gibi yan etkili araçları kullanmasına izin vermeyin. Böylece kandırılan bir model bile zarar veremez. Getirilen metni prompt'a güvenle yerleştirmenin yolları [Bağlam ekleme](./context-injection) sayfasında.
:::

::: danger Dış API'lere kullanıcının yetkisiyle gidin
İzin bakiyesi gibi kişiye özel bir veriyi getirirken, API'yi bütün çalışanların verisini okuyabilen bir hizmet hesabıyla çağırıp kullanıcı adını yalnızca parametre olarak geçirmek tehlikelidir. Kullanıcı ya da prompt'a sızmış bir talimat başka birinin adını yazdırırsa, sistem o kişinin verisini getirir. API'yi oturumdaki kullanıcının kendi kimlik bilgisiyle çağırın ve kullanıcı kimliğini modelin ürettiği metinden değil, oturumdan alın. Böylece model ne yazarsa yazsın, kullanıcı yalnızca kendi verisini görebilir.
:::

::: danger Sorgular da veridir
Bir web arama hizmetine ya da harici bir API'ye gönderilen her sorgu, kullanıcının sorusundan parçalar taşır: bir müşteri adı, bir hastalık, bir iç proje adı. Kişisel ya da gizli bilgi içeren soruları harici bir arama hizmetine göndermeden önce bu bilgileri çıkarın ya da bu tür sorular için yalnızca iç kaynakları kullanın. Sağlayıcının sorguları nasıl sakladığını ve kullandığını okuyun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Dış bilgi getirme | external knowledge retrieval | Modelin ağırlıklarında olmayan bilgiyi dış kaynaklardan bulup bağlama koymak. |
| Parametrik bellek | parametric memory | Modelin ağırlıklarında taşıdığı bilgi. |
| Parametrik olmayan bellek | non-parametric memory | Modelin dışında duran, aranabilen bilgi. |
| Uzun kuyruk | long tail | Eğitim verisinde çok az geçen, az bilinen olgular. |
| Uyarlanabilir getirme | adaptive retrieval | Dış bilgiye yalnızca gerektiğinde başvurmak. |
| Önceden indeksleme | pre-indexing | Kaynağı önceden okuyup kendi indeksine yazmak. |
| Sorgu anında getirme | live retrieval | Her soruda kaynağa doğrudan gitmek. |
| Sorgu yönlendirme | query routing | Bir soruyu doğru kaynağa ya da hatta göndermek. |
| Bilgi grafı | knowledge graph | Varlıkları ve aralarındaki ilişkileri saklayan yapı. |

## Özet

::: tip Özet
- Modelin dışından getirilmesi gereken bilgi dört türdür: güncel, kuruma özel, kişiye özel ve uzun kuyruktaki bilgi.
- Mallen ve arkadaşları (ACL 2023) modellerin az bilinen olgularda zorlandığını, getirmeyle desteklenen modellerin kat kat büyük modelleri geçtiğini, çok bilinen olgularda ise getirmenin her zaman gerekmediğini buldu; uyarlanabilir getirme hem başarımı artırdı hem maliyeti düşürdü.
- Kaynaklar farklı bilgi için uygundur: belge indeksi kuruma özel metin, web araması güncel ve herkese açık bilgi, veritabanı ve API canlı ve kişiye özel veri, bilgi grafı ilişkiler için.
- Yavaş değişen bilgiyi önceden indeksleyin, hızlı değişeni sorgu anında getirin; her sonucun tarihini bağlama taşıyın.
- Getirme kararı kurallarla, bir sınıflandırıcıyla ya da modelin kendisiyle verilebilir; kuruma özel asistanlarda varsayılan "getir" olmalıdır.
- Anthropic'in web arama aracı (Aralık 2026) model kararıyla arar, `max_uses` ve alan adı listeleriyle sınırlanır ve 1.000 arama başına 10 ABD dolarıdır.
- Web içeriği güvenilmezdir, kişiye özel API'ler kullanıcının kendi yetkisiyle çağrılmalıdır ve dışarı giden sorgular da veri taşır.
:::

## Kaynaklar

- [Mallen ve arkadaşları (2023): When Not to Trust Language Models: Investigating Effectiveness of Parametric and Non-Parametric Memories (arXiv)](https://arxiv.org/abs/2212.10511)
- [Lewis ve arkadaşları (2020): Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (arXiv)](https://arxiv.org/abs/2005.11401)
- [Anthropic: Web search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)
- [Google Cloud: Grounding overview (Vertex AI)](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/grounding/overview)
