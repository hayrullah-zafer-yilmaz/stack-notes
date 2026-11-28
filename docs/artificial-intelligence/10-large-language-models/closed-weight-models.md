---
title: Kapalı ağırlıklı modeller (Closed-Weight Models)
description: Kapalı ağırlıklı modelin tanımı ve Kasım 2026 itibarıyla örnekler, bir API isteğinin yolculuğu, üreticilerin neyi açıklayıp neyi açıklamadığı, kolaylık ve güç avantajları, token başına ücret ve kendi sunucuyla karşılaştırma, veri gizliliği, sürüm değişiklikleri ve kullanımdan kaldırma, sağlayıcıya bağımlılık ve seçim ölçütleri.
---

# Kapalı ağırlıklı modeller (Closed-Weight Models)

ChatGPT, Claude ya da Gemini ile konuştuğunuzda, cevabı üreten model sizin bilgisayarınızda değil, üreticinin veri merkezinde çalışır. Modelin ağırlıklarını indiremez, inceleyemez, değiştiremezsiniz; yalnızca ona istek gönderir ve cevap alırsınız. Bu sayfada böyle kapalı ağırlıklı modellerin nasıl kullanıldığını, üreticilerin bu modeller hakkında neyi açıkladığını ve bu yolu seçmenin getirdiği kolaylıkları ve sınırları göreceksiniz.

::: info Bu konuda
- Kapalı ağırlıklı model nedir? Kasım 2026 itibarıyla örnekler
- Bir API isteğinin yolculuğu: ne gönderilir, ne geri gelir?
- Üreticiler neyi açıklar, neyi açıklamaz?
- Kapalı modellerin avantajları
- Maliyet: token başına ücret ve kendi sunucuyla karşılaştırma
- Veri gizliliği: verileriniz nereye gider?
- Model sürümleri değişir ve kullanımdan kalkar
- Sağlayıcıya bağımlılık ve seçim ölçütleri
:::

## Kapalı ağırlıklı model nedir?

Bir LLM'in bütün bilgisi, eğitim sırasında ayarlanan milyarlarca sayıda, yani **ağırlıklarda** saklıdır. **Kapalı ağırlıklı model** (**closed-weight model**), bu ağırlıkların yalnızca üreticinin elinde kaldığı modeldir. Modeli kullanmanın iki yolu vardır:

- **Sohbet uygulaması.** ChatGPT, Claude veya Gemini gibi bir web sitesi ya da mobil uygulama. Kullanıcı yazar, model cevap verir.
- **API.** Programınız, üreticinin sunucusuna internet üzerinden bir istek gönderir ve cevabı geri alır. **API** (**application programming interface**), bir programın başka bir programla konuşmasını sağlayan kurallar bütünüdür. Uygulama geliştiriciler kapalı modelleri bu yolla kullanır.

Bunun tersi, ağırlıkları indirilebilen [Açık ağırlıklı modeller](./open-weight-models)'dir. Aynı şirket iki türden de model yayımlayabilir: OpenAI, kapalı GPT modellerinin yanında 2025'te açık ağırlıklı gpt-oss modellerini; Google, kapalı Gemini modellerinin yanında açık ağırlıklı Gemma modellerini yayımlamıştır.

Kasım 2026 itibarıyla en çok kullanılan kapalı model aileleri ve resmi belgelerde yer alan bazı bilgileri şöyledir:

| Üretici | Aile | Belgelerdeki örnek modeller | Belgelerdeki bağlam penceresi |
| --- | --- | --- | --- |
| OpenAI | GPT | GPT-6 ailesinin sürümleri | 1,05 milyon token |
| Anthropic | Claude | Claude Opus 5.5, Sonnet 5.5, Haiku 5.5 | 1 milyon token |
| Google | Gemini | Gemini 3.x ve Gemini 4 modelleri | 1 milyon token (Gemini 4) |

1 milyon token kabaca ne kadar metindir? Anthropic'in belgelerine göre, kullandıkları tokenizer'da 1 milyon token yaklaşık 555 bin kelimeye denk gelir; bu da birkaç kalın romanın toplamıdır. Türkçede aynı token sayısına daha az kelime sığar; nedenini [Çok dilli modeller](./multilingual-models) konusunda gördük. Model adları ve sınırlar çok hızlı değişir. Bir model seçmeden önce üreticinin güncel model sayfasına bakın.

::: tip Akılda tutun
Kapalı ağırlıklı bir modelde siz yalnızca isteği ve cevabı görürsünüz. Model, ağırlıkları ve onu çalıştıran donanım üreticide kalır.
:::

## Bir API isteğinin yolculuğu

Uygulamanız kapalı bir modelle şöyle konuşur: model adını, mesajları ve birkaç ayarı içeren bir istek hazırlar ve bunu HTTPS ile sağlayıcının sunucusuna gönderir. Sunucu isteği modele verir, model cevabı üretir ve sunucu cevabı geri yollar.

<LlmClosedApiBoundaryDiagram />

Tipik bir istek gövdesi aşağıdakine benzer. Alan adları sağlayıcıdan sağlayıcıya değişir; bu örnek belirli bir sağlayıcının biçimi değildir:

```json
{
  "model": "ornek-model-2026-09",
  "max_tokens": 500,
  "temperature": 0.2,
  "messages": [
    {"role": "user", "content": "Bu sözleşmedeki fesih maddesini özetle: ..."}
  ]
}
```

- `model`: Kullanılacak modelin adı. Çoğu sağlayıcıda bu ad belli bir sürümü gösterir.
- `max_tokens`: Cevabın en fazla kaç token olabileceği ([En fazla çıktı token'ı](./max-output-tokens)).
- `temperature`: Cevabın ne kadar rastgele olacağını ayarlar ([Sıcaklık](./temperature)).
- `messages`: Sohbetin kendisi. Rollerin ve mesaj biçiminin ayrıntıları [Sohbet modelleri](./chat-models) konusunda.

Cevapta, üretilen metnin yanında kaç girdi ve kaç çıktı token'ı kullanıldığı da yazar. Faturanız bu sayılara göre hesaplanır.

Bu yolculukta dikkat edilmesi gereken nokta, `content` alanına yazdığınız her şeyin sağlayıcıya gitmesidir. Sözleşmenin tamamını prompt'a koyduysanız, sözleşmenin tamamı sağlayıcının sunucusuna ulaşır.

## Üreticiler neyi açıklar, neyi açıklamaz?

Kapalı modellerin üreticileri genellikle şunları yayımlar:

- **Fiyat**, bağlam penceresi, en fazla çıktı uzunluğu ve modelin bilgisinin hangi tarihe kadar uzandığı. Örneğin Anthropic'in model sayfası, Kasım 2026'da Claude Opus 5.5 için eğitim verisinin Haziran 2026'ya kadar uzandığını yazar.
- **Model kartı** ya da **sistem kartı** (**model card**, **system card**): modelin yetenekleri, kıyaslama testlerindeki sonuçları, bilinen sınırları ve güvenlik değerlendirmeleri.
- **Kullanım koşulları** ve kullanım politikası: modelin hangi amaçlarla kullanılamayacağı.

Çoğu zaman açıklanmayanlar ise şunlardır: parametre sayısı, katman sayısı ve diğer mimari ayrıntılar, eğitim verisinin tam içeriği ve eğitimde harcanan hesaplama miktarı. Bu tutumun en çok alıntılanan örneği, OpenAI'ın Mart 2023'te yayımladığı GPT-4 teknik raporudur. Rapor, rekabet ortamı ve büyük modellerin güvenlik etkileri nedeniyle "mimari (model büyüklüğü dahil), donanım, eğitim hesaplaması, veri kümesinin oluşturulması, eğitim yöntemi ya da benzerleri hakkında başka ayrıntı içermediğini" açıkça yazar.

::: warning İnternette dolaşan parametre sayıları tahmindir
"GPT-4'ün şu kadar parametresi var" gibi rakamlar sık sık paylaşılır. Üretici bir sayı açıklamadıysa, bu rakamlar söylenti ya da dolaylı tahmindir. Kapalı bir model hakkında bir karar verirken yalnızca üreticinin yayımladığı belgelere ve kendi ölçümlerinize dayanın. Kapalı modellerin mimarisi hakkında bilinenleri ve bilinmeyenleri [Claude ve Gemini mimarisi](./closed-model-architectures) konusunda ayrıca ele alıyoruz.
:::

## Kapalı modellerin avantajları

Kapalı modeller birçok durumda en pratik seçenektir.

**Hızlı başlangıç.** Bir hesap açar, bir API anahtarı alır ve birkaç satır kodla istek göndermeye başlarsınız. GPU satın almanız, sunucu kurmanız ya da model dosyası indirmeniz gerekmez.

**Büyük modellere erişim.** Bazı üreticiler en yetenekli modellerini yalnızca API ile sunar; örneğin OpenAI'ın GPT ve Anthropic'in Claude modellerinin ağırlıkları yayımlanmaz. Bu modelleri çalıştırmak için gereken donanım da çoğu kurumun elinde yoktur. API, bu modelleri donanım satın almadan kullanmanın yoludur.

**Ölçek ve bakım.** Kullanıcı sayınız bir günde on katına çıksa bile sunucu kapasitesini sağlayıcı yönetir. Donanım arızası, güvenlik güncellemesi ve yeni sürümlere geçiş de onun işidir.

**Hazır özellikler.** Sağlayıcılar modelin etrafına araç çağırma, yapılandırılmış çıktı ([Yapılandırılmış çıktı](./structured-output)), görüntü anlama ([Çok modlu LLM'ler](./multimodal-llms)), web araması ve önbellekleme gibi özellikler ekler. Kendi sunucunuzda bunların her birini ayrıca kurmanız gerekir.

**Güvenlik katmanları.** Sağlayıcılar, zararlı istekleri ve cevapları süzen ek sistemler çalıştırır ve kötüye kullanımı izler.

## Maliyet: token başına ücret

Kapalı modellerin çoğu, işlenen token sayısına göre ücretlendirilir. Fiyat genellikle **milyon token başına dolar** olarak verilir ve girdi (prompt) token'ları ile çıktı (cevap) token'ları ayrı fiyatlanır. Çıktı token'ları daha pahalıdır, çünkü model onları tek tek üretir. Örneğin Anthropic'in Kasım 2026 fiyat tablosunda Claude Sonnet 5.5 için girdi fiyatı milyon token başına 2 dolar, çıktı fiyatı 10 dolardır. Aynı tabloya göre toplu (batch) istekler yüzde 50 indirimlidir.

Token başına ödemenin iyi yanı, az kullanımda çok ucuz olmasıdır: hiç istek göndermediğiniz gün hiç ödemezsiniz. Kendi sunucunuzda ise GPU'yu kiraladığınız sürece ödersiniz. Kullanım arttıkça hesap tersine dönebilir. Aşağıdaki program bunu örnek sayılarla karşılaştırıyor. **Bütün fiyatlar ve kapasiteler uydurmadır**; amacı hesabın mantığını göstermektir.

```python
import math

girdi_fiyati = 2.00            # $ / milyon girdi token'ı
cikti_fiyati = 10.00           # $ / milyon çıktı token'ı
gpu_saatlik = 2.50             # $ / saat, kiralık bir GPU
gpu_kapasitesi = 40_000_000    # bir GPU'nun günde işleyebildiği token

def api_maliyeti(girdi_token, cikti_token):
    return girdi_token / 1e6 * girdi_fiyati + cikti_token / 1e6 * cikti_fiyati

def sunucu_maliyeti(gunluk_token):
    gpu_sayisi = math.ceil(gunluk_token / gpu_kapasitesi)
    return gpu_sayisi * gpu_saatlik * 24

for istek in [1_000, 10_000, 100_000]:
    girdi = istek * 1_500      # istek başına 1.500 girdi token'ı
    cikti = istek * 300        # istek başına 300 çıktı token'ı
    api = api_maliyeti(girdi, cikti)
    sunucu = sunucu_maliyeti(girdi + cikti)
    print(f"{istek:>7} istek/gün  API: {api:8.2f} $  sunucu: {sunucu:7.2f} $")
```

```text
   1000 istek/gün  API:     6.00 $  sunucu:   60.00 $
  10000 istek/gün  API:    60.00 $  sunucu:   60.00 $
 100000 istek/gün  API:   600.00 $  sunucu:  300.00 $
```

`api_maliyeti`, girdi ve çıktı token'larını kendi fiyatlarıyla çarpıp toplar. `sunucu_maliyeti`, günlük token'ları işlemek için kaç GPU gerektiğini bulur. `math.ceil` sayıyı yukarı yuvarlar: 1,2 GPU'luk iş için 2 GPU kiralamanız gerekir, çünkü yarım GPU kiralanamaz. Her GPU günde 24 saat ödenir.

Günde 1.000 istekte API 6 dolar, sunucu 60 dolardır: GPU günün çoğunda boş bekler ama yine de ödenir. Günde 10.000 istekte ikisi eşitlenir. Günde 100.000 istekte API 600 dolara çıkarken sunucu 5 GPU ile 300 dolarda kalır.

<LlmApiVsSelfHostCostDiagram />

::: warning Bu karşılaştırma eksiktir
Hesapta iki tarafta aynı model yoktur: sunucuda çalışacak olan açık ağırlıklı bir modeldir ve kalitesi farklı olabilir. Ayrıca sunucu tarafına mühendis zamanı, izleme, yedekleme ve yedek kapasite eklenmedi. Gerçek bir kararda bu kalemleri de ekleyin ve kendi trafiğinizle hesaplayın.
:::

::: tip Akılda tutun
Token başına ödeme, az ve dalgalı kullanımda ucuzdur. Yüksek ve sürekli kullanımda kendi sunucunuz ucuza gelebilir. Kararı kendi trafik rakamlarınızla verin.
:::

## Veri gizliliği: verileriniz nereye gider?

Kapalı bir modele gönderdiğiniz her prompt, sağlayıcının sunucusunda işlenir. Bu yüzden sağlayıcının verilerinizi ne kadar süre sakladığını ve ne için kullandığını bilmeniz gerekir. Kurallar sağlayıcıya, ürüne (ücretsiz sohbet uygulaması ya da kurumsal API) ve sözleşmeye göre değişir.

Bir örnek olarak OpenAI'ın API belgeleri, Kasım 2026 itibarıyla şunları söyler: API'ye gönderilen veriler, müşteri açıkça izin vermedikçe OpenAI modellerini eğitmek ya da geliştirmek için kullanılmaz. Kötüye kullanımı izlemek için tutulan kayıtlar varsayılan olarak 30 güne kadar saklanır ve prompt'ları ve cevapları içerebilir. Uygun görülen müşteriler için bu kayıtların da tutulmadığı "sıfır veri saklama" (**zero data retention**) seçeneği vardır.

::: danger Kişisel ve gizli verileri düşünmeden göndermeyin
Müşteri kayıtlarını, sağlık bilgilerini ya da şirket sırlarını bir API'ye göndermek, verinin şirketinizin dışına çıkması demektir. Türkiye'de kişisel verilerin işlenmesi ve yurt dışına aktarılması 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamındadır; başka ülkelerde de benzer yasalar vardır. Göndermeden önce sağlayıcının veri saklama ve işleme koşullarını okuyun, gerekiyorsa kişisel bilgileri maskeleyin ve kurumunuzun hukuk birimine danışın. Verinin kurum dışına hiç çıkmaması gerekiyorsa, açık ağırlıklı bir modeli kendi sunucunuzda çalıştırmayı düşünün.
:::

## Model sürümleri değişir ve kullanımdan kalkar

Kapalı bir modelin ağırlıkları sizin elinizde olmadığı için, hangi modelin ne kadar süre çalışacağına sağlayıcı karar verir. İki şeye dikkat etmek gerekir.

**Sürüm adları.** Sağlayıcıların çoğu, belli bir sürüme sabitlenmiş model adları ile "en güncel sürüm" anlamına gelen takma adlar (**alias**) arasında ayrım yapar. Anthropic'in belgelerine göre Claude'un her model kimliği sabit bir anlık görüntüdür (**snapshot**). Google'ın Gemini belgeleri ise "latest" adlarının bir model ailesinin en son sürümünü gösterdiğini ve üretimde belli bir kararlı sürüm adının kullanılması gerektiğini yazar. Takma ad kullanırsanız, sağlayıcı yeni bir sürüm çıkardığında aynı kod farklı bir modelle çalışmaya başlar.

**Kullanımdan kaldırma** (**deprecation**). Eski modeller bir süre sonra kapatılır. Anthropic, güncel modellerinin her biri için "şu tarihten önce kaldırılmayacak" diye bir taahhüt tarihi yayımlar. Google'ın Kasım 2026 tarihli belgeleri ise bir başka örnek verir: Gemini 2.5 Pro'ya gönderilen bütün API istekleri 1 Aralık 2026'dan itibaren otomatik olarak Gemini 3.8 Flash'a yönlendirilecektir. Yani kodunuz değişmese bile, cevapları üreten model değişecektir.

Model değiştiğinde cevapların biçimi, uzunluğu ve doğruluğu da değişebilir. Bunu yakalamanın yolu, kendi örneklerinizden oluşan küçük bir **regresyon testi** (**regression test**) tutmaktır: beklenen cevapları bilinen birkaç soruyu her model değişikliğinde yeniden çalıştırırsınız. Aşağıdaki program, gerçek bir API yerine bir sözlükle taklit edilmiş iki model sürümüyle bunu gösteriyor:

```python
sahte_api = {
    "model-2026-03": {"Başkent?": "Ankara", "2+2?": "4", "Kaç gün?": "7"},
    "model-2026-09": {"Başkent?": "Ankara", "2+2?": "Dört", "Kaç gün?": "7"},
}

test_kumesi = [("Başkent?", "Ankara"), ("2+2?", "4"), ("Kaç gün?", "7")]

def regresyon_testi(surum):
    gecen = 0
    for soru, beklenen in test_kumesi:
        cevap = sahte_api[surum][soru]
        if cevap == beklenen:
            gecen += 1
        else:
            print(f"  {surum}: {soru!r} için {cevap!r} geldi, {beklenen!r} bekleniyordu")
    return gecen, len(test_kumesi)

for surum in sahte_api:
    print(surum, regresyon_testi(surum))
```

```text
model-2026-03 (3, 3)
  model-2026-09: '2+2?' için 'Dört' geldi, '4' bekleniyordu
model-2026-09 (2, 3)
```

`sahte_api` sözlüğü, iki model sürümünün aynı üç soruya verdiği cevapları taklit ediyor. `regresyon_testi`, her soruyu beklenen cevapla karşılaştırır ve tutmayanları yazdırır. Yeni sürüm "2+2?" sorusuna "4" yerine "Dört" demiştir. Cevap yanlış değildir, ama bu cevabı bir sayı olarak okuyan bir program bozulur. Gerçek bir test kümesi, uygulamanızın gerçekten karşılaştığı sorulardan seçilir ve cevapları çoğu zaman tam eşitlikle değil, daha esnek ölçütlerle denetlenir ([Model değerlendirme ve doğrulama](./model-evaluation)).

::: warning Takma adlar sessizce değişir
Üretimdeki bir uygulamada "en güncel sürüm" anlamına gelen takma adları kullanmak, sağlayıcı yeni bir sürüm çıkardığında davranışın habersizce değişmesi demektir. Üretimde sabit sürüm adlarını kullanın, kullanımdan kaldırma duyurularını takip edin ve yeni bir sürüme geçmeden önce regresyon testlerinizi çalıştırın.
:::

## Sağlayıcıya bağımlılık

Bütün uygulamanızı tek bir sağlayıcının API'sine göre kurarsanız, o sağlayıcının fiyat artışından, kesintisinden ya da kullanım koşullarındaki bir değişiklikten doğrudan etkilenirsiniz. Buna **sağlayıcıya bağımlılık** (**vendor lock-in**) denir.

Bu riski azaltmanın birkaç yolu vardır. Model çağrılarını uygulamanızda tek bir yerde toplayın; böylece sağlayıcı değiştirmek için yalnızca o kısmı değiştirirsiniz. Prompt'larınızı ve test kümenizi sağlayıcıdan bağımsız tutun; böylece başka bir modeli aynı ölçütlerle hızla sınayabilirsiniz. Kritik uygulamalarda, bir sağlayıcı yanıt vermediğinde ikinci bir modele geçen bir yedek yol kurmayı düşünün.

::: tip Akılda tutun
Kapalı bir modeli kullanırken modelin kendisi sizin kontrolünüzde değildir; prompt'larınız, test kümeniz ve model çağrılarını topladığınız katman ise sizin kontrolünüzdedir. Bağımsızlığınızı bu üçünü sağlam tutarak korursunuz.
:::

## Açık mı, kapalı mı?

İki seçenek birbirinin rakibi değil, farklı ihtiyaçların cevabıdır. Birçok kurum ikisini birlikte kullanır: zor işler için güçlü bir kapalı model, gizli veriler ya da yüksek hacimli basit işler için kendi sunucusunda bir açık ağırlıklı model.

| Ölçüt | Kapalı ağırlıklı | Açık ağırlıklı |
| --- | --- | --- |
| Başlangıç | Dakikalar: API anahtarı yeter | Günler: donanım ve kurulum gerekir |
| Az kullanımda maliyet | Düşük | Yüksek (GPU boşta da ödenir) |
| Yüksek kullanımda maliyet | Token sayısıyla artar | Donanımla sınırlı, daha düşük olabilir |
| Veri | Sağlayıcıya gider | Kurumda kalır |
| Sürüm | Sağlayıcı değiştirir ve kaldırır | Siz sabitlersiniz |
| Özelleştirme | Sağlayıcının sunduğu kadar | Ağırlıklara kadar tam erişim |
| Bakım ve ölçekleme | Sağlayıcının işi | Sizin işiniz |

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Kapalı ağırlıklı model | closed-weight model | Ağırlıkları yalnızca üreticide kalan, API ya da uygulama ile kullanılan model. |
| API | application programming interface | Bir programın başka bir programa istek gönderip cevap almasını sağlayan kurallar. |
| Model kartı / sistem kartı | model card / system card | Üreticinin modelin yeteneklerini, sınırlarını ve güvenlik değerlendirmelerini anlattığı belge. |
| Takma ad | alias | Bir model ailesinin en güncel sürümünü gösteren, zamanla değişebilen ad. |
| Anlık görüntü | snapshot | Belli bir tarihte sabitlenmiş, değişmeyen model sürümü. |
| Kullanımdan kaldırma | deprecation | Bir model sürümünün belli bir tarihten sonra kapatılması. |
| Regresyon testi | regression test | Bir değişiklikten sonra eskiden doğru çalışan şeylerin hala doğru çalıştığını denetleyen test. |
| Sıfır veri saklama | zero data retention | Sağlayıcının istek ve cevapları kayıtlarda tutmadığı sözleşme seçeneği. |
| Sağlayıcıya bağımlılık | vendor lock-in | Tek bir sağlayıcıya o kadar bağlanmak ki değiştirmenin çok pahalıya gelmesi. |

## Özet

::: tip Özet
- Kapalı ağırlıklı modellerin ağırlıkları yalnızca üreticide kalır; model bir sohbet uygulaması ya da API ile kullanılır. Kasım 2026'da öne çıkan aileler OpenAI'ın GPT, Anthropic'in Claude ve Google'ın Gemini modelleridir.
- Üreticiler fiyatı, bağlam penceresini ve model kartını yayımlar; parametre sayısını, mimariyi ve eğitim verisini çoğu zaman açıklamaz. GPT-4 raporu bunu açıkça yazar.
- Avantajlar: hızlı başlangıç, güçlü modeller, bakımın ve ölçeklemenin sağlayıcıda olması, hazır özellikler ve güvenlik katmanları.
- Ücret, girdi ve çıktı token'larına göre ayrı hesaplanır. Az kullanımda API ucuzdur; yüksek ve sürekli kullanımda kendi sunucunuz ucuza gelebilir.
- Prompt'larınız sağlayıcıya gider. Saklama ve eğitimde kullanım koşullarını okuyun; kişisel verilerde KVKK gibi yasaları gözetin.
- Modeller değişir ve kullanımdan kalkar. Üretimde sabit sürüm adları kullanın ve her geçişte regresyon testlerinizi çalıştırın.
:::

## Kaynaklar

- [OpenAI (2023): GPT-4 Technical Report](https://arxiv.org/abs/2303.08774)
- [OpenAI API belgeleri: Data controls (verileriniz)](https://developers.openai.com/api/docs/guides/your-data)
- [OpenAI API belgeleri: Models](https://developers.openai.com/api/docs/models)
- [Anthropic belgeleri: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Google AI belgeleri: Gemini models](https://aistudio.google.com/docs/models)
