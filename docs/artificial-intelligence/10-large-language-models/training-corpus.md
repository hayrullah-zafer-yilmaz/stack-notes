---
title: Eğitim derlemi (Training Corpus)
description: Eğitim derleminin tanımı ve boyutunun token ile ölçülmesi, web, kod, kitap, makale, ansiklopedi, forum ve sentetik veri kaynakları, Common Crawl, C4, The Pile, MassiveText, RefinedWeb, Dolma ve FineWeb, JSONL ile saklama ve üst veri, Türkçenin payı, telif ve kişisel veri riskleri.
---

# Eğitim derlemi (Training Corpus)

Bir büyük dil modelinin (**LLM**) bildiği her şey, eğitildiği metinlerden gelir. Bu metinlerin bütününe eğitim derlemi (**training corpus**) denir. Derlem, milyarlarca web sayfasını, kod dosyasını, kitabı ve makaleyi bir araya getirir. Bu sayfada bir derlemin hangi kaynaklardan oluştuğunu, büyüklüğünün nasıl ölçüldüğünü, açıklaması yayımlanmış ünlü derlemleri ve bir derlemin diskte nasıl saklandığını göreceksiniz.

::: info Bu konuda
- Derlem nedir, büyüklüğü neden token ile ölçülür?
- Kaynak türleri ve her birinin modele ne kattığı
- Common Crawl: web verisinin ana kaynağı
- Açık derlemler: C4, The Pile, RefinedWeb, Dolma, FineWeb
- Derlemi saklamak: JSONL ve üst veri
- Türkçenin payı ve bilgi kesim tarihi
- Telif ve kişisel veri riskleri
:::

## Derlem nedir?

Derlem (**corpus**), dilbilimde bir dilin incelenmesi için toplanmış metin koleksiyonudur. LLM'ler için derlem, ön eğitimde modele gösterilen bütün metindir. Ön eğitimde model, bu metinlerdeki her token'ı kendinden önceki token'lara bakarak tahmin etmeyi öğrenir (ayrıntılar: [Ön eğitim](./pretraining)).

Token (Türkçede "belirteç" de denir), modelin okuduğu en küçük metin parçasıdır: bir kelime, bir kelime parçası ya da bir noktalama işareti. Bir derlemin büyüklüğü bu yüzden çoğu zaman token sayısıyla verilir. Bu sayı, modelin eğitimde ne kadar metin göreceğini doğrudan söyler. Metnin token'lara nasıl bölündüğü [Tokenizasyon hattı](./tokenization-pipeline) konusunda anlatılır.

Raporlarda başka birimler de geçer: GB, GiB ya da TB. Bunlar diskteki bayt miktarıdır. Aralarında kabaca bir çeviri yapabilirsiniz. OpenAI'ın verdiği pratik kurala göre İngilizcede 1 token yaklaşık 4 karakter, 100 token ise yaklaşık 75 kelimedir. Türkçe gibi başka dillerde bu oranlar farklıdır; Türkçe kelimeler genellikle daha fazla token'a bölünür.

Trilyonlarca token'ın ne kadar metin olduğunu hissetmek için küçük bir hesap yapalım. Sayfası 500 kelime, kendisi 300 sayfa olan bir kitap 150.000 kelime tutar. Aşağıdaki kod, üç derlemin kaç kitaba denk geldiğini bu varsayımlarla hesaplar:

```python
derlemler = {
    "FineWeb-Edu": 1.3e12,
    "Dolma": 3e12,
    "FineWeb": 15e12,
}

KELIME_PER_TOKEN = 0.75
KELIME_PER_SAYFA = 500
SAYFA_PER_KITAP = 300

for ad, token in derlemler.items():
    kelime = token * KELIME_PER_TOKEN
    kitap = kelime / KELIME_PER_SAYFA / SAYFA_PER_KITAP
    print(f"{ad:<12} {token / 1e12:5.1f} trilyon token ~ {kitap / 1e6:5.1f} milyon kitap")
```

```text
FineWeb-Edu    1.3 trilyon token ~   6.5 milyon kitap
Dolma          3.0 trilyon token ~  15.0 milyon kitap
FineWeb       15.0 trilyon token ~  75.0 milyon kitap
```

`1.3e12`, Python'da 1,3 × 10¹² yani 1,3 trilyon demektir. Her derlem için token sayısı önce kelimeye (0,75 ile çarparak), sonra sayfaya ve kitaba çevrilir. 15 trilyon token, yaklaşık 75 milyon kitaplık bir kütüphaneye denk gelir. Bunlar İngilizce için kaba tahminlerdir; amaç büyüklüğün mertebesini görmektir.

::: tip Akılda tutun
Derlemin büyüklüğü token ile ölçülür, çünkü model metni token token okur. İngilizcede kabaca 100 token 75 kelimedir; bayt ile token arasındaki oran dile göre değişir.
:::

## Kaynak türleri

İyi bir derlem tek bir kaynaktan oluşmaz. Her kaynak türü modele farklı bir şey öğretir:

<LlmTrainingCorpusSourcesDiagram />

| Kaynak | Örnek | Modele ne katar? |
| --- | --- | --- |
| Web sayfaları | Common Crawl taramaları | Konu ve üslup çeşitliliği, güncel dil |
| Kod | Açık kaynak kod depoları | Programlama, yapılandırılmış düşünme |
| Kitaplar | Telif süresi dolmuş eserler | Uzun ve tutarlı anlatım, edebi dil |
| Bilimsel makaleler | arXiv, PubMed Central | Teknik ve bilimsel dil, matematik |
| Ansiklopedi | Wikipedia | Yoğun ve düzenli bilgi |
| Forum ve sosyal medya | Stack Exchange, Reddit | Soru-cevap, gündelik konuşma |

### Web: Common Crawl

Web, derlemlerin açık ara en büyük kaynağıdır ve web verisinin büyük kısmı Common Crawl'dan gelir. Common Crawl, Gil Elbaz'ın 2007'de kurduğu kar amacı gütmeyen bir kuruluştur. Kuruluşun kendi sitesine göre web'i 2008'den beri düzenli olarak taramaktadır ve arşivi petabaytlarca veriden oluşur. Arşivde ham web sayfaları, üst veri ve sayfalardan çıkarılmış düz metin bulunur. Amazon'da barındırılan arşive erişim ücretsizdir.

Her tarama ayrı bir kopya olarak yayımlanır ve CC-MAIN-2024-10 gibi yılı içeren bir adla anılır. FineWeb, bu taramalardan 96 tanesini kullandı.

Common Crawl ham bir arşivdir; doğrudan eğitime uygun değildir. İçindeki metnin büyük kısmı menü, reklam, spam ve tekrardır. Bu yüzden her web derlemi, Common Crawl'u kendi filtrelerinden geçirerek hazırlanır. Ayrıntılar: [Veri kümesi filtreleme](./dataset-filtering) ve [Yinelenen verinin ayıklanması](./data-deduplication).

### Kod

Kod, modelin programlama dillerini öğrenmesini sağlar ve derlemlerde giderek büyüyen bir paya sahiptir. Meta, Nisan 2024'te yayımladığı Llama 3 için eğitim verisinin Llama 2'dekinden dört kat fazla kod içerdiğini açıkladı. Kod derlemleri genellikle açık kaynak depolardan toplanır; depoların lisansı, hangi kodun kullanılabileceğini belirleyen önemli bir ölçüttür.

### Kitaplar, makaleler ve ansiklopediler

Kitaplar, bir konunun yüzlerce sayfa boyunca tutarlı biçimde anlatıldığı tek kaynak türüdür. Bilimsel makaleler, matematik ve teknik dil öğretir. Wikipedia ise küçük ama bilgi yoğun olduğu için derlemlerde genellikle payından fazla örneklenir. GPT-3'ün eğitiminde Wikipedia yalnızca 3 milyar token'dı, ama eğitimin %3'ünü aldı ve yaklaşık 3,4 kez tekrarlandı. Kaynakların bu şekilde ağırlıklandırılması [Veri küratörlüğü](./data-curation) konusunda anlatılır.

### Sentetik veri

Son yıllarda derlemlere, başka bir model tarafından üretilmiş metin de eklenmektedir. Buna sentetik veri (**synthetic data**) denir. Örneğin Meta, Llama 3'ün kalite sınıflandırıcılarını eğitmek için gereken veriyi Llama 2 ile ürettiğini açıkladı. Sentetik veri, az bulunan türden metinleri (ders anlatımları, adım adım çözümler) çoğaltmak için kullanılır. Küçük dil modellerinin eğitiminde sentetik verinin rolü [Küçük dil modelleri](./small-language-models) konusunda ele alınır.

::: warning Sentetik veri, üreten modelin hatalarını da taşır
Bir modelin ürettiği metin, o modelin bilgi hatalarını, halüsinasyonlarını ve önyargılarını da içerir. Halüsinasyon, modelin gerçekte olmayan bir bilgiyi kendinden emin biçimde üretmesidir. Sentetik veriyi gerçek veri kadar güvenilir saymayın: üretilen metni filtreleyin, doğrulanabilir olanları doğrulayın ve derlemdeki payını sınırlı tutun.
:::

## Açık derlemler

Kapalı ağırlıklı modellerin çoğunda eğitim derleminin ayrıntısı açıklanmaz. Neyse ki araştırma topluluğu, içeriği ve hazırlanışı belgelenmiş açık derlemler de yayımladı. Bu derlemler, alanın nasıl geliştiğini de gösterir:

<LlmTrainingCorpusTimelineDiagram />

| Derlem | Yıl | Hazırlayan | Büyüklük | Not |
| --- | --- | --- | --- | --- |
| C4 | 2019 | Google | Yaklaşık 750 GB | Common Crawl'dan kurallarla temizlenmiş İngilizce metin; T5 için hazırlandı |
| The Pile | 2020 | EleutherAI | 825 GiB | 22 farklı kaynağın karışımı, İngilizce |
| MassiveText | 2021 | DeepMind | 10,5 TB, 2,35 milyar belge | Gopher için; web, kitap, haber, kod, C4 ve Wikipedia |
| RefinedWeb | 2023 | TII (Falcon ekibi) | 5 trilyon token | Yalnızca web; 600 milyar token'lık kısmı açık |
| Dolma | 2024 | Allen Institute for AI | Yaklaşık 3 trilyon token | Web, makale, kod, kitap, sosyal medya, ansiklopedi |
| FineWeb | 2024 | Hugging Face | 15 trilyon token | 96 Common Crawl taramasından; eğitsel alt kümesi FineWeb-Edu 1,3 trilyon token |

Tablodan iki eğilim okunur.

**Karışımdan web'e.** The Pile (2020), çeşitliliğin modelin genel bilgisini artırdığı fikriyle 22 kaynağı bir araya getirdi: Common Crawl'dan seçilmiş sayfalar, PubMed Central makaleleri, kitaplar, arXiv, GitHub kodu, mahkeme kararları, Stack Exchange ve Wikipedia gibi. RefinedWeb (2023) ise tersini savundu: yeterince iyi filtrelenmiş ve tekilleştirilmiş web verisi tek başına, The Pile gibi el ile seçilmiş karışımlardan daha iyi modeller verebilir. Ekip, bu veriyle eğittiği 1,3 ve 7,5 milyar parametreli modellerin The Pile ile eğitilen modelleri belirgin biçimde geçtiğini raporladı.

**Gigabayttan trilyon token'a.** 2019'da 750 GB büyük bir derlemdi. 2024'te açık derlemler 15 trilyon token'a ulaştı. Meta'nın Llama 3 için kullandığı veri de 15 trilyon token'ın üzerindeydi. Ne kadar verinin ne büyüklükte bir model için gerektiği [Eğitim token'ları](./training-tokens) ve [Ölçekleme yasaları](./scaling-laws) konularındadır.

::: tip Akılda tutun
Açık derlemler, LLM eğitiminin bilinen tek tam tarifidir. Bir derlemin raporunu okurken üç şeye bakın: hangi kaynaklardan geldiği, hangi filtrelerden geçtiği ve hangi lisansla dağıtıldığı.
:::

## Derlemi saklamak

Trilyonlarca token'lık bir derlem tek bir dev metin dosyası değildir. Genellikle her satırı bir belge olan çok sayıda dosyaya bölünür. Bu biçime JSONL (**JSON Lines**) denir: her satır, tek başına geçerli bir JSON nesnesidir. JSON, anahtar-değer çiftlerinden oluşan yaygın bir veri biçimidir.

Her belgenin yanında, belgenin kendisi hakkında bilgi tutulur. Bu bilgiye üst veri (**metadata**) denir: belgenin kaynağı, adresi, dili, toplandığı tarih, lisansı. Aşağıdaki kod iki kayıtlık küçük bir derlem dosyası yazıp geri okur:

```python
import json

kayitlar = [
    {"id": "web-000001", "kaynak": "web", "dil": "tr",
     "url": "https://example.com/mercimek-corbasi", "tarih": "2024-10",
     "metin": "Mercimek çorbası için önce soğanı yağda kavurun."},
    {"id": "kod-000001", "kaynak": "kod", "dil": "python", "lisans": "MIT",
     "metin": "def topla(a, b):\n    return a + b\n"},
]

with open("derlem.jsonl", "w", encoding="utf-8") as dosya:
    for kayit in kayitlar:
        dosya.write(json.dumps(kayit, ensure_ascii=False) + "\n")

with open("derlem.jsonl", encoding="utf-8") as dosya:
    for satir in dosya:
        kayit = json.loads(satir)
        print(kayit["id"], kayit["kaynak"], kayit.get("lisans", "-"), len(kayit["metin"]), "karakter")
```

```text
web-000001 web - 48 karakter
kod-000001 kod MIT 34 karakter
```

`json.dumps` her kaydı tek satırlık bir JSON metnine çevirir; `ensure_ascii=False` Türkçe harflerin `\u00e7` gibi kaçış dizilerine dönüşmeden yazılmasını sağlar. Koddaki satır sonu (`\n`) JSON içinde kaçış dizisi olarak saklandığı için her kayıt yine tek satırda kalır. Okurken `json.loads` her satırı tekrar bir sözlüğe çevirir. `get("lisans", "-")`, lisans alanı olmayan kayıtlar için `-` döndürür.

Satır satır okunabilmesi JSONL'ı büyük derlemler için kullanışlı yapar: dosyanın tamamını belleğe almadan belgeleri tek tek işleyebilirsiniz. Gerçek eğitim sırasında ise metin önceden token kimliklerine çevrilip daha sıkışık ikili dosyalarda saklanır.

Üst veri, sonradan sorulacak birçok sorunun tek cevabıdır:

- Bir site sahibi içeriğinin çıkarılmasını isterse, `url` alanı olmadan ilgili belgeleri bulamazsınız.
- Bir kod dosyasının lisansı eğitime izin vermiyorsa, `lisans` alanı olmadan onu ayıklayamazsınız.
- Bir testin yayımlanma tarihinden sonra toplanan belgeleri incelemek isterseniz `tarih` alanına ihtiyacınız olur ([Veri kirlenmesi](./data-contamination)).

::: tip Akılda tutun
Bir belgeyi derleme koyarken nereden geldiğini, ne zaman toplandığını ve hangi lisansla geldiğini de kaydedin. Üst verisi olmayan bir belgeyi sonradan açıklamak ya da çıkarmak çok zordur.
:::

## Derlem modelin dünyasını belirler

### Diller

Web'de en çok İngilizce metin vardır ve büyük açık derlemlerin çoğu bu yüzden yalnızca İngilizcedir: C4, The Pile, RefinedWeb, Dolma ve FineWeb'in ilk sürümü İngilizce metinden oluşur. Meta, Llama 3'ün eğitim verisinin yalnızca %5'ten biraz fazlasının İngilizce dışı olduğunu ve 30'dan fazla dile dağıldığını açıkladı.

::: warning Türkçe, derlemlerde küçük bir paydır
Bir modelin Türkçe yazma, anlama ve Türkiye'ye özgü konuları bilme düzeyi, derlemindeki Türkçe metnin miktarına ve kalitesine bağlıdır. Derlemde az temsil edilen bir dilde model daha sık hata yapar, daha fazla token harcar ve kültürel bağlamı kaçırır. Bir modeli Türkçe bir iş için seçmeden önce, kendi Türkçe örneklerinizle sınayın. Ayrıntılar: [Çok dilli modeller](./multilingual-models).
:::

### Zaman

Derlem belli bir tarihte toplanır. Model, bu tarihten sonra olan olayları bilemez. Derlemin toplandığı son tarihe bilgi kesim tarihi (**knowledge cutoff**) denir. Bir model "bugün" hakkında konuşurken aslında kesim tarihindeki dünyayı anlatır.

### Önyargılar

Derlem, kaynağı olan toplumun bir aynasıdır. Web'de çok konuşulan konular, çok yazan topluluklar ve yaygın kalıp yargılar derlemde de baskındır. Model bu dengesizlikleri öğrenir. Bu konunun etik boyutu: [Yapay zeka etiği](../03-fundamentals/ethics).

## Hukuki riskler

::: danger Telifli içerik ve kullanım koşulları
Bir derlemin içindeki her metnin bir sahibi vardır. The Pile'ın Books3 bölümü, korsan bir siteden derlenmiş telifli kitaplar içeriyordu ve Temmuz 2023'te telif bildirimleriyle yayından kaldırıldı. Bir derlemin kendi lisansı da içindeki metinlerin lisansını değiştirmez. FineWeb'in belgesi, kullanımın Common Crawl'un kullanım koşullarına da tabi olduğunu belirtir. 2024'te yayımlanan bir çalışma, C4'ün içeriğinin %45'inin, kaynak sitelerin kullanım koşullarında kar amaçlı yapay zeka eğitimi için açıkça kısıtlandığını buldu. Bir derlem kullanmadan önce kaynaklarını ve lisansını okuyun; içeriği eğitime izin veren lisanslı metinlerle sınırlamak riski azaltır.
:::

::: danger Forum ve sosyal medya kişisel veri taşır
Forumlar ve sosyal medya, insanların kendileri ve başkaları hakkında yazdığı yerlerdir: adlar, kullanıcı adları, sağlık sorunları, adresler. Bu metinler derleme girdiğinde model onları ezberleyip başkalarına aktarabilir. Kişisel veriyi derleme koymadan önce maskeleyin ve hassas kaynakları hiç toplamamayı düşünün. Ayrıntılar: [Veri kümesi filtreleme](./dataset-filtering).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Eğitim derlemi | training corpus | Modelin ön eğitimde gördüğü bütün metin. |
| Token (belirteç) | token | Modelin okuduğu en küçük metin parçası. |
| Common Crawl | Common Crawl | Web'i 2008'den beri tarayıp arşivi ücretsiz yayımlayan kuruluş. |
| Tarama | crawl / snapshot | Web'in belli bir dönemde gezilip arşivlenmiş kopyası. |
| Sentetik veri | synthetic data | Başka bir model tarafından üretilmiş eğitim metni. |
| JSONL | JSON Lines | Her satırı ayrı bir JSON nesnesi olan dosya biçimi. |
| Üst veri | metadata | Bir belgenin kaynağı, tarihi, dili ve lisansı gibi bilgiler. |
| Bilgi kesim tarihi | knowledge cutoff | Derlemin toplandığı son tarih. |
| Halüsinasyon | hallucination | Modelin gerçekte olmayan bir bilgiyi kendinden emin biçimde üretmesi. |

## Özet

::: tip Özet
- Eğitim derlemi, modelin ön eğitimde gördüğü bütün metindir; büyüklüğü genellikle token ile ölçülür. İngilizcede 100 token yaklaşık 75 kelimedir; 15 trilyon token yaklaşık 75 milyon kitaplık metne denk gelir.
- Derlemler web, kod, kitap, makale, ansiklopedi ve forum gibi kaynakların karışımıdır; giderek artan oranda sentetik veri de içerir.
- Web verisinin ana kaynağı, 2008'den beri web'i tarayan Common Crawl'dur. Ham arşiv filtrelenip tekilleştirilmeden kullanılamaz.
- Açık derlemler 2019'daki 750 GB'lık C4'ten 2024'teki 15 trilyon token'lık FineWeb'e büyüdü. RefinedWeb, iyi temizlenmiş web verisinin tek başına yeterli olabileceğini gösterdi.
- Derlemler genellikle üst verili JSONL dosyalarında saklanır; kaynak, tarih ve lisans bilgisi sonradan yapılacak her düzeltmenin temelidir.
- Derlem modelin dillerini, bilgi kesim tarihini ve önyargılarını belirler. Büyük derlemlerde Türkçe küçük bir paydır.
- Telif, kullanım koşulları ve kişisel veri, derlem hazırlanırken çözülmesi gereken sorunlardır.
:::

## Kaynaklar

- [Common Crawl: Overview](https://commoncrawl.org/overview)
- [Wikipedia: Common Crawl](https://en.wikipedia.org/wiki/Common_Crawl)
- [Gao ve diğerleri (2020): The Pile: An 800GB Dataset of Diverse Text for Language Modeling](https://arxiv.org/abs/2101.00027)
- [Penedo ve diğerleri (2023): The RefinedWeb Dataset for Falcon LLM](https://arxiv.org/abs/2306.01116)
- [Soldaini ve diğerleri (2024): Dolma: an Open Corpus of Three Trillion Tokens for Language Model Pretraining Research](https://arxiv.org/abs/2402.00159)
- [Penedo ve diğerleri (2024): The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale](https://arxiv.org/abs/2406.17557)
