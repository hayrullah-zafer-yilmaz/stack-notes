---
title: Açık ağırlıklı modeller (Open-Weight Models)
description: Açık ağırlıklı modelin tanımı, açık ağırlık ile açık kaynak farkı ve OSI'nin Açık Kaynak YZ Tanımı, Apache 2.0, MIT ve Llama lisansları, Kasım 2026 itibarıyla örnek modeller, gizlilik, maliyet ve kontrol avantajları, kendi sunucunuzda çalıştırma ve lisans, güvenlik ve bakım riskleri.
---

# Açık ağırlıklı modeller (Open-Weight Models)

Bazı LLM'leri yalnızca bir şirketin sunucusuna istek göndererek kullanabilirsiniz. Bazılarının ise bütün sayılarını, yani ağırlıklarını bir dosya olarak indirip kendi bilgisayarınızda çalıştırabilirsiniz. Bu ikinci gruba açık ağırlıklı modeller denir. Bu sayfada açık ağırlığın ne anlama geldiğini, neden "açık kaynak" ile aynı şey olmadığını, lisansların neye izin verdiğini ve bir modeli kendi sunucunuzda çalıştırmanın getirdiği kazançları ve sorumlulukları göreceksiniz.

::: info Bu konuda
- Ağırlık nedir, bir modelin "açık" olması ne demektir?
- Açık ağırlık ile açık kaynak farkı: OSI'nin Açık Kaynak YZ Tanımı (OSAID 1.0)
- Lisanslar: Apache 2.0, MIT, Llama topluluk lisansı ve özel lisanslar
- Kasım 2026 itibarıyla örnek modeller ve lisansları
- Açık ağırlıklı model kullanmanın kazançları: gizlilik, maliyet, kontrol, özelleştirme
- Kendi sunucunuzda çalıştırmak: dosyalar, çıkarım motorları, donanım
- Bedeller ve riskler: lisans, güvenlik, bakım
:::

## Ağırlık nedir, "açık" ne demektir?

Bir LLM, eğitim sırasında ayarlanan milyarlarca sayıdan oluşur. Bu sayılara **parametre** ya da **ağırlık** (**weight**) denir. Bir modelin "bildiği" her şey, bu sayıların değerlerinde saklıdır. Bir ağırlığın tek başına bir anlamı yoktur; bir radyonun düğmeleri gibi düşünebilirsiniz. Eğitim, milyarlarca düğmeyi modelin doğru tahminler yapacağı konumlara getirme işidir. Parametrelerin ne olduğunu [Model parametreleri](./model-parameters), dosyalarda nasıl saklandıklarını [Model ağırlıkları](./model-weights) konusunda bulabilirsiniz.

Bir modelin ağırlıkları eğitimden sonra bir ya da birkaç dosyaya yazılır. Bu dosyaları kimin elinde tuttuğu, modeli kimin nasıl kullanabileceğini belirler:

- **Kapalı ağırlıklı model** (**closed-weight model**): Ağırlıklar yalnızca üreticinin sunucularındadır. Modeli kullanmak için üreticinin API'sine istek gönderirsiniz. Ayrıntılar [Kapalı ağırlıklı modeller](./closed-weight-models) konusunda.
- **Açık ağırlıklı model** (**open-weight model**): Ağırlık dosyaları herkesin indirebileceği biçimde yayımlanır, çoğunlukla Hugging Face gibi bir model deposunda. Dosyaları indiren herkes modeli kendi donanımında çalıştırabilir, inceleyebilir ve yeniden eğitebilir. Bunu hangi koşullarla yapabileceğini ise modelin **lisansı** belirler.

Eğitilmiş bir modeli çalıştırıp cevap almaya **çıkarım** (**inference**) denir. Bu sözcük, [Çıkarım motorları](../03-fundamentals/inference-engines) konusundaki mantıksal çıkarımla karıştırılmamalıdır: orada kurallardan yeni bilgiler türetilir; burada ise model bir girdiye karşılık çıktı üretir. Açık ağırlıklı bir modelde çıkarımı siz yaparsınız; kapalı bir modelde çıkarımı üretici yapar ve size yalnızca sonucu gönderir.

::: tip Akılda tutun
Açık ağırlıklı model, ağırlık dosyaları indirilebilen modeldir. Dosyayı indirebilmeniz, onunla her şeyi yapabileceğiniz anlamına gelmez: ne yapabileceğinizi lisans söyler.
:::

## Açık ağırlık, açık kaynak değildir

Yazılımda "açık kaynak" (**open source**) sözünün yerleşik bir anlamı vardır. Açık Kaynak Girişimi (**Open Source Initiative**, **OSI**), onlarca yıldır bir lisansın açık kaynak sayılıp sayılmayacağına karar veren kuruluştur. Bir programın açık kaynak olması, kaynak kodunun herkese açık olması ve herkesin bu kodu kullanıp değiştirip paylaşabilmesi demektir.

LLM'lerde durum daha karmaşıktır. Bir modeli yeniden üretmek ya da derinlemesine değiştirmek için yalnızca ağırlıklar yetmez. Eğitim kodu ve eğitim verisi hakkında bilgi de gerekir. Bu yüzden OSI, Ekim 2024'te **Açık Kaynak YZ Tanımı** (**Open Source AI Definition**, **OSAID 1.0**) adlı bir tanım yayımladı. Tanıma göre bir yapay zeka sistemi, kullanıcılarına dört özgürlük tanımalıdır:

1. **Kullanma:** Sistemi her amaçla, izin istemeden kullanmak.
2. **İnceleme:** Sistemin nasıl çalıştığını incelemek ve bileşenlerine bakmak.
3. **Değiştirme:** Sistemi, çıktısını değiştirmek dahil, her amaçla değiştirmek.
4. **Paylaşma:** Sistemi, değiştirilmiş ya da değiştirilmemiş haliyle, her amaçla başkalarıyla paylaşmak.

Tanım, değişiklik yapmak için gereken "tercih edilen biçimin" üç parça içermesini ister:

- **Veri bilgisi:** Eğitim verisi hakkında, yetenekli birinin büyük ölçüde eşdeğer bir sistem kurabileceği kadar ayrıntılı bilgi. Verinin kendisinin paylaşılması şart değildir; ama nasıl toplandığı, nereden geldiği ve nasıl işlendiği anlatılmalıdır.
- **Kod:** Sistemi eğitmek ve çalıştırmak için kullanılan kaynak kodun tamamı.
- **Parametreler:** Ağırlıklar ve diğer ayarlar.

Bunların hepsi OSI'nin onayladığı koşullarla sunulmalıdır. OSI, tanımı hazırlarken bazı modelleri bu ölçütlere göre sınadı. 2024 yıl sonu değerlendirmesine göre OLMo (AI2), Pythia (EleutherAI), CrystalCoder (LLM360) ve T5 (Google) gereksinimleri karşıladı; Llama 2 (Meta), Phi-2 (Microsoft), Mixtral (Mistral) ve Grok (xAI) karşılamadı. Llama 2'nin ağırlıkları indirilebilir olsa da lisansı kullanımı kısıtlar ve eğitim verisi hakkında yeterli bilgi vermez.

<LlmOpenWeightSpectrumDiagram />

Bu yüzden bu sayfada ve bu bölümde, ağırlıkları indirilebilen modeller için "açık kaynak" yerine **açık ağırlıklı** sözünü kullanıyoruz. Bazı şirketler kendi modellerine "açık kaynak" demeye devam eder; bir modelin açık kaynak olup olmadığını reklam metni değil, lisans ve paylaşılan bileşenler belirler.

::: warning "Açık" etiketine güvenmeyin
Bir model sayfasında "open" ya da "açık" sözünü görmek, modeli ticari bir üründe istediğiniz gibi kullanabileceğiniz anlamına gelmez. Bazı açık ağırlıklı modeller ticari kullanımı yasaklar, bazıları belli bir büyüklüğün üstündeki şirketlerden ayrı izin ister, bazıları belli kullanım alanlarını yasaklar. Kararı her zaman lisans metnini okuyarak verin.
:::

## Lisanslar

Bir lisans, sahibinin size hangi hakları hangi koşullarla verdiğini anlatan hukuki metindir. Açık ağırlıklı modellerde üç tür lisans sık görülür.

**Apache 2.0.** Yazılım dünyasında yaygın, izin verici (**permissive**) bir lisanstır. Modeli ticari amaçla kullanmanıza, değiştirmenize ve dağıtmanıza izin verir. Katkıda bulunanların patent haklarını kullanmanıza da açıkça izin verir. Karşılığında, dağıttığınız kopyalarda lisans metnini ve varsa bildirim (NOTICE) dosyasını korumanızı ve değiştirdiğiniz dosyaları belirtmenizi ister. Qwen3, gpt-oss ve Gemma 4 bu lisansla yayımlanmıştır.

**MIT.** Apache 2.0'dan da kısa ve sade bir izin verici lisanstır. Telif bildirimini ve lisans metnini korumanız dışında neredeyse hiçbir koşul koymaz. DeepSeek-R1 ve DeepSeek-V4 bu lisansla yayımlanmıştır.

**Özel topluluk lisansları.** Bazı üreticiler kendi lisanslarını yazar. En bilinen örnek Meta'nın Llama lisanslarıdır. Llama 3.1 Community License şu koşulları içerir:

- Sürümün yayımlandığı tarihte ürünlerinizin aylık etkin kullanıcı sayısı **700 milyonu** aşıyorsa, Meta'dan ayrı bir lisans istemeniz gerekir. Meta bu lisansı verip vermemekte serbesttir.
- Modeli ya da ondan türetilmiş bir modeli dağıtırsanız, lisans metnini de vermeniz ve "Built with Llama" ifadesini görünür biçimde göstermeniz gerekir.
- Llama'nın çıktılarını ya da kendisini kullanarak başka bir model eğitip dağıtırsanız, o modelin adının başına "Llama" yazmanız gerekir.
- Kabul edilebilir kullanım politikasına (**acceptable use policy**) uymanız gerekir; bu politika belli kullanım alanlarını yasaklar.

Google'ın Gemma 3 modelleri de kendi "Gemma Terms of Use" koşullarıyla yayımlandı. Google, Nisan 2026'da yayımladığı Gemma 4 ailesinde Apache 2.0'a geçti. Bunun tersi yönde de örnekler var: Mistral, Mistral Small 4'ü Apache 2.0 ile yayımlarken 2026'da yayımladığı en büyük modeli Mistral Large 4 için MIT'nin değiştirilmiş bir sürümü olan "Mistral Ecosystem Open-Weight License" lisansını seçti. Bu lisans, modeli bir hizmet olarak sunan (**model-as-a-service**) şirketlerden ayrı bir ticari lisans ister.

Aşağıda Kasım 2026 itibarıyla bilinen bazı açık ağırlıklı modeller var. Parametre sayıları Hugging Face'teki model kartlarından alınmıştır. "Etkin" sütunu, [Uzman karışımı](./mixture-of-experts) modellerinde her token için çalışan parametre sayısıdır.

| Model | Yayın | Toplam parametre | Etkin | Lisans |
| --- | --- | --- | --- | --- |
| Llama 3.1 8B (Meta) | Temmuz 2024 | 8 milyar | hepsi | Llama 3.1 Community License |
| DeepSeek-R1 | Ocak 2025 | 671 milyar | 37 milyar | MIT |
| Gemma 3 (Google) | Mart 2025 | 0,27 – 27 milyar | hepsi | Gemma Terms of Use |
| Llama 4 Scout (Meta) | Nisan 2025 | 109 milyar | 17 milyar | Llama 4 Community License |
| Qwen3 (Alibaba) | Nisan 2025 | 0,6 – 235 milyar | modele göre | Apache 2.0 |
| gpt-oss-120b (OpenAI) | Ağustos 2025 | 117 milyar | 5,1 milyar | Apache 2.0 |
| Gemma 4 (Google) | Nisan 2026 | 5,1 – 31 milyar | modele göre | Apache 2.0 |
| DeepSeek-V4-Pro | 2026 | 1,6 trilyon | 49 milyar | MIT |
| Qwen3.8-27B (Alibaba) | Ağustos 2026 | 27 milyar | hepsi | Apache 2.0 |
| Mistral Large 4 | 2026 | yaklaşık 1 trilyon | 49 milyar | Mistral Ecosystem Open-Weight License |

Tablodaki "B" ve "milyar" gibi büyüklüklerin ne anlama geldiğini [Model parametreleri](./model-parameters) konusunda bulabilirsiniz.

Bir lisansın sizin planınıza izin verip vermediğini düşünmek için, koşulları bir kontrol listesi gibi sıralamak işe yarar. Aşağıdaki küçük program bunu üç lisans için yapıyor. Program bir hukuki danışman değildir; lisansların yalnızca yukarıda saydığımız birkaç koşulunu basitleştirerek modelliyor.

```python
from dataclasses import dataclass

@dataclass
class Lisans:
    ad: str
    kullanici_siniri: int | None   # aylık etkin kullanıcı sınırı
    ad_kurali: bool                # türev modelin adı kurala bağlı mı?
    kullanim_politikasi: bool      # ayrı bir kullanım politikası var mı?

lisanslar = [
    Lisans("Apache 2.0", None, False, False),
    Lisans("MIT", None, False, False),
    Lisans("Llama 3.1 Community License", 700_000_000, True, True),
]

def denetle(lisans, aylik_kullanici, turev_model_adi=None):
    notlar = ["dağıtırken lisans metnini ekleyin"]
    if lisans.kullanici_siniri and aylik_kullanici > lisans.kullanici_siniri:
        notlar.append("Meta'dan ayrı lisans gerekli")
    if (lisans.ad_kurali and turev_model_adi
            and not turev_model_adi.startswith("Llama")):
        notlar.append("türev modelin adı 'Llama' ile başlamalı")
    if lisans.kullanim_politikasi:
        notlar.append("kabul edilebilir kullanım politikasına uyun")
    return notlar

for lisans in lisanslar:
    print(lisans.ad)
    for not_ in denetle(lisans, 50_000, "Anadolu-Sohbet-8B"):
        print("  -", not_)

print(denetle(lisanslar[2], 800_000_000))
```

```text
Apache 2.0
  - dağıtırken lisans metnini ekleyin
MIT
  - dağıtırken lisans metnini ekleyin
Llama 3.1 Community License
  - dağıtırken lisans metnini ekleyin
  - türev modelin adı 'Llama' ile başlamalı
  - kabul edilebilir kullanım politikasına uyun
['dağıtırken lisans metnini ekleyin', "Meta'dan ayrı lisans gerekli", 'kabul edilebilir kullanım politikasına uyun']
```

Her lisans bir `Lisans` nesnesiyle tanımlanıyor. `int | None` yazımı, alanın bir tamsayı ya da `None` (sınır yok) olabileceğini söyler; bu yazım Python 3.10'dan beri geçerlidir. `denetle` fonksiyonu, aylık 50.000 kullanıcısı olan ve "Anadolu-Sohbet-8B" adlı bir türev modeli dağıtmayı planlayan bir şirket için koşulları tek tek kontrol ediyor. Apache 2.0 ve MIT için tek not, lisans metnini dağıtıma eklemektir. Llama lisansında ise türev modelin adı kurala uymuyor ve ayrıca kullanım politikası okunmalı. Son satırda aynı lisans, aylık 800 milyon kullanıcısı olan bir şirket için denetleniyor: bu kez Meta'dan ayrı izin gerekiyor.

::: danger Lisans ihlali hukuki bir risktir
Ağırlık dosyasını indirmek teknik olarak birkaç saniye sürer ve hiçbir program sizi lisansı okumaya zorlamaz. Ama lisansın yasakladığı bir alanda kullanmak, ticari kullanıma kapalı bir modeli satılan bir ürüne koymak ya da türev modelin adlandırma kuralına uymamak hukuki sorunlara yol açabilir. Bir modeli ürüne koymadan önce lisans metnini, kullanım politikasını ve varsa ek koşulları okuyun; şüpheli bir durumda bir hukukçuya danışın. Lisanslar sürümden sürüme değişebilir: Llama 3.1'in lisansı, Llama 4'ün lisansıyla aynı metin değildir.
:::

::: tip Akılda tutun
Apache 2.0 ve MIT, ticari kullanıma neredeyse koşulsuz izin verir. Özel lisanslarda ise kullanıcı sınırı, adlandırma kuralı ve kullanım politikası gibi ek koşullar bulunur. Her sürümün lisansını ayrı okuyun.
:::

## Neden açık ağırlıklı model kullanılır?

Kapalı modeller çoğu zaman daha kolay kullanılır: bir API anahtarı alırsınız ve istek göndermeye başlarsınız. Açık ağırlıklı bir modeli tercih etmenin birkaç güçlü nedeni vardır.

**Gizlilik.** Model kendi sunucunuzda çalıştığında, isteminiz ve cevap kurumunuzun dışına çıkmaz. Hastane kayıtları, hukuki belgeler ya da ticari sırlar gibi verileri bir dış şirkete göndermek istemediğinizde ya da yasal olarak gönderemediğinizde bu belirleyici olabilir.

**Maliyet.** Token başına ücret ödemezsiniz; donanım için ödersiniz. Az kullanımda bu daha pahalıdır, çünkü GPU boşta beklerken de para ödersiniz. Kullanım arttıkça ve GPU sürekli dolu çalıştıkça, kendi sunucunuz API'den ucuza gelebilir. Bu hesabı [Kapalı ağırlıklı modeller](./closed-weight-models) konusunda örnek bir programla yapıyoruz.

**Kontrol ve süreklilik.** İndirdiğiniz ağırlıklar değişmez. Kapalı bir modelde sağlayıcı modeli günceller ya da eski sürümü belli bir tarihte kullanımdan kaldırır. Açık ağırlıklı bir modelde aynı dosyayı yıllarca aynı sonuçlarla çalıştırabilirsiniz. Bu, sonuçları tekrarlanabilir olması gereken araştırmalar ve uzun ömürlü ürünler için önemlidir.

**Özelleştirme.** Ağırlıklara erişiminiz olduğu için modeli kendi verilerinizle eğitmeye devam edebilirsiniz. Örneğin bir modeli Türkçe hukuk metinleriyle eğitip o alanda daha iyi hale getirebilirsiniz ([Alana uyarlanmış ön eğitim](./domain-adaptive-pretraining), [Denetimli ince ayar](./supervised-fine-tuning)). Ağırlıkların yalnızca küçük bir ek kısmını eğiten LoRA gibi verimli ince ayar yöntemleri ilerideki bir bölümde anlatılacak.

**Çevrimdışı çalışma.** Küçük açık ağırlıklı modeller internet bağlantısı olmadan bir dizüstü bilgisayarda ya da telefonda çalışabilir. Bu modelleri [Küçük dil modelleri](./small-language-models) konusunda ele alıyoruz.

**İnceleme ve araştırma.** Ağırlıklara erişen araştırmacılar modelin içinde ne olduğunu inceleyebilir, güvenlik açıklarını arayabilir, yanlılıkları ölçebilir. Bu tür inceleme, [Açıklanabilir yapay zeka](../03-fundamentals/explainable-ai) ve [Sorumlu yapay zeka](../03-fundamentals/responsible-ai) çalışmalarının temelidir.

## Kendi sunucunuzda çalıştırmak

Açık ağırlıklı bir modeli çalıştırmak üç parçadan oluşur: ağırlık dosyası, bu dosyayı belleğe yükleyip çıkarım yapan bir program ve bu programı kullanan uygulamanız.

<LlmSelfHostingStackDiagram />

1. **Ağırlık dosyası.** Model deposundan indirilir. Yaygın biçimler `.safetensors` ve `.gguf` dosyalarıdır. Bu biçimleri ve dosya boyutlarını [Model ağırlıkları](./model-weights) konusunda anlatıyoruz.
2. **Çıkarım motoru** (**inference engine**). Ağırlıkları belleğe yükler, gelen metni token'lara böler, modeli çalıştırır ve cevabı üretir. llama.cpp, C/C++ ile yazılmış ve dizüstü bilgisayarlarda da çalışan bir motordur; GGUF dosyalarını kullanır. vLLM, çok sayıda isteği aynı anda karşılamak için tasarlanmış bir sunucu motorudur. Ollama, modelleri indirip tek komutla çalıştırmayı kolaylaştıran bir araçtır. Bu araçların çoğu, OpenAI'ın API biçimine benzeyen bir uç nokta sunar; böylece uygulamanız kapalı bir modelden açık bir modele küçük bir değişiklikle geçebilir.
3. **Donanım.** Ağırlıkların tamamı belleğe sığmalıdır. Kabaca, 16 bitlik bir model parametre başına 2 bayt tutar: 8 milyar parametrelik Llama 3.1 8B yaklaşık 16 GB ekran kartı belleği (**GPU** belleği) ister. Modeli daha az bitle saklamak, yani **niceleme** (**quantization**), bu ihtiyacı yarıya ya da dörtte bire indirir. Büyük modeller ise birden fazla GPU gerektirir. Örneğin OpenAI, gpt-oss-120b'nin 80 GB belleği olan tek bir GPU'ya sığacak biçimde tasarlandığını belirtir.

Model kartında genellikle hangi motorla nasıl çalıştırılacağı da yazar. Ayrıca her modelin kendine özgü bir sohbet şablonu vardır; mesajların modele hangi biçimde verileceğini [Sohbet modelleri](./chat-models) konusunda bulabilirsiniz.

::: tip Akılda tutun
Kendi sunucunuzda çalıştırmanın üç parçası vardır: ağırlık dosyası, çıkarım motoru ve onu kaldıracak donanım. Modeli seçmeden önce, ağırlıkların sizin belleğinize sığıp sığmadığını hesaplayın.
:::

## Bedeller ve riskler

Açık ağırlıklı bir model, kapalı bir modelde sağlayıcının üstlendiği birçok işi size bırakır.

::: warning İşletme yükü sizindir
GPU kiralamak ya da satın almak, sunucuyu ayakta tutmak, yük arttığında ölçeklemek, güvenlik güncellemelerini uygulamak ve yeni model sürümlerine geçmek sizin işinizdir. Küçük bir ekip için bu yük, token başına ödenen ücretten daha pahalıya gelebilir. Kararı yalnızca token fiyatına bakarak değil, bu işlerin maliyetini de ekleyerek verin.
:::

::: warning En iyi açık model, en iyi kapalı modelle aynı seviyede olmayabilir
Açık ve kapalı modeller arasındaki fark yıllar içinde daralmıştır, ama ortadan kalkmış değildir. Ayrıca en büyük açık modeller (yüz milyarlarca parametre) birden fazla güçlü GPU gerektirir; çoğu kurum pratikte daha küçük açık modelleri çalıştırır. Kendi işinizde iki seçeneği aynı test kümesiyle karşılaştırın.
:::

::: danger Güvenilmeyen ağırlık dosyaları kod çalıştırabilir
Bazı eski model dosyası biçimleri, Python'un `pickle` mekanizmasıyla saklanır. Böyle bir dosyayı yüklemek, dosyanın içine gizlenmiş bir kodu çalıştırabilir. Modelleri yalnızca güvendiğiniz kaynaklardan indirin ve mümkün olduğunda yalnızca sayıları içeren `.safetensors` biçimini tercih edin. Bu konuyu [Model ağırlıkları](./model-weights) konusunda bir örnekle ele alıyoruz.
:::

::: danger Güvenlik önlemleri de sizin sorumluluğunuzdadır
Kapalı modellerde sağlayıcı, zararlı istekleri ve cevapları süzen ek katmanlar çalıştırır. Açık ağırlıklı bir modeli kendiniz çalıştırdığınızda bu katmanlar yoktur. Model, eğitimi sırasında öğrendiği güvenlik davranışlarını taşır, ama bunlar ince ayarla kolayca zayıflatılabilir. Modeli kullanıcılara açarken kendi içerik denetiminizi kurun ve kötüye kullanımı izleyin. Bu sorumluluğun hukuki ve etik boyutlarını [Yapay zeka yönetişimi](../03-fundamentals/governance) konusunda bulabilirsiniz.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Açık ağırlıklı model | open-weight model | Ağırlık dosyaları indirilebilen model. |
| Kapalı ağırlıklı model | closed-weight model | Ağırlıkları yalnızca üreticide bulunan, API ile kullanılan model. |
| Ağırlık | weight | Modelin eğitimle ayarlanan sayılarından biri. |
| Açık Kaynak YZ Tanımı | Open Source AI Definition (OSAID) | OSI'nin 2024'te yayımladığı, bir YZ sisteminin açık kaynak sayılması için gerekenleri sayan tanım. |
| İzin verici lisans | permissive license | Apache 2.0 ve MIT gibi, ticari kullanıma az koşulla izin veren lisans. |
| Kabul edilebilir kullanım politikası | acceptable use policy | Bir modelin hangi amaçlarla kullanılamayacağını sayan metin. |
| Çıkarım | inference | Eğitilmiş bir modeli çalıştırıp girdiye karşılık çıktı üretmek. |
| Çıkarım motoru | inference engine | Ağırlıkları yükleyip modeli çalıştıran program: llama.cpp, vLLM gibi. |
| Niceleme | quantization | Ağırlıkları daha az bitle saklayarak bellek ihtiyacını azaltmak. |
| Model olarak hizmet | model-as-a-service | Bir modeli başkalarına API üzerinden sunan iş modeli. |

## Özet

::: tip Özet
- Açık ağırlıklı modelin ağırlık dosyaları indirilebilir; modeli kendi donanımınızda çalıştırabilir, inceleyebilir ve yeniden eğitebilirsiniz.
- Açık ağırlık, açık kaynak değildir. OSI'nin Ekim 2024 tarihli OSAID 1.0 tanımı, ağırlıklara ek olarak eğitim ve çalıştırma kodunu ve ayrıntılı veri bilgisini de ister. OLMo ve Pythia bu tanımı karşılar; Llama 2 karşılamaz.
- Apache 2.0 ve MIT ticari kullanıma neredeyse koşulsuz izin verir. Llama lisansında 700 milyon kullanıcı sınırı, "Built with Llama" ve adlandırma kuralı gibi koşullar vardır.
- Kazançlar: veri kurum dışına çıkmaz, yüksek kullanımda maliyet düşebilir, model sürümü değişmez, model kendi verinizle uyarlanabilir.
- Kendi sunucunuzda çalıştırmak için ağırlık dosyası, bir çıkarım motoru ve ağırlıkları belleğe sığdıracak donanım gerekir.
- Bedeller: işletme yükü, lisans riski, güvenilmeyen dosyalar ve güvenlik katmanlarını kendiniz kurma zorunluluğu.
:::

## Kaynaklar

- [Open Source Initiative: The Open Source AI Definition 1.0](https://opensource.org/ai/open-source-ai-definition)
- [Open Source Initiative: 2024 end-of-year review, Open Source AI Definition v1.0](https://opensource.org/blog/2024-end-of-year-review-open-source-ai-definition-v1-0)
- [Meta: Llama 3.1 Community License (llama-models deposu)](https://github.com/meta-llama/llama-models/blob/main/models/llama3_1/LICENSE)
- [Hugging Face: openai/gpt-oss-120b model kartı](https://huggingface.co/openai/gpt-oss-120b)
- [Google: Gemma 4 duyurusu (Nisan 2026)](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/)
- [Hugging Face: mistralai/Mistral-Large-4-1T-A52B model kartı](https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B)
