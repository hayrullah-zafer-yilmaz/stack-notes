---
title: "En fazla çıktı token'ı (Maximum Output Tokens)"
description: Çıktı token sınırının ne yaptığı ve ne yapmadığı, API'lerdeki adları, sınıra çarpınca dönen bitiş nedenleri, yarıda kesilen JSON örneği, çıktı sınırı ile bağlam uzunluğu farkı, akıl yürüten modellerde düşünme token'ları, maliyet hesabı ve sık yapılan hatalar.
---

# En fazla çıktı token'ı (Maximum Output Tokens)

Bir LLM API'sine istek gönderirken, modelin en fazla kaç token üretebileceğini bir sayıyla sınırlayabilirsiniz. Bu sınır cevabın uzunluğunu ve dolayısıyla maliyetini kontrol altında tutar. Ama yanlış seçilirse cevap cümlenin, hatta bir JSON nesnesinin ortasında kesilir. Bu sayfada çıktı sınırının nasıl çalıştığını, bağlam uzunluğundan farkını, akıl yürüten modellerde neden daha dikkatli seçilmesi gerektiğini ve kesik bir cevabın nasıl fark edileceğini göreceksiniz.

::: info Bu konuda
- Çıktı sınırı ne yapar, ne yapmaz?
- OpenAI, Anthropic, Gemini ve açık araçlardaki parametre adları
- Sınıra çarpınca: bitiş nedenleri ve yarıda kesilen JSON
- Çıktı sınırı ile bağlam uzunluğu arasındaki fark
- Akıl yürüten modellerde düşünme token'ları
- Maliyet: ne ödersiniz, sınır neyi korur?
- Sık yapılan hatalar ve kesik çıktının tehlikesi
:::

## Çıktı sınırı ne yapar?

Bir LLM cevabını token token üretir. Token, modelin metni böldüğü parçadır (Türkçe kaynaklarda "belirteç"): bir kelime, bir kelimenin parçası ya da bir noktalama işareti. Model her adımda bir token üretir ve üç şeyden biri olana kadar devam eder: cevabın bittiğini söyleyen özel bir token üretir, sizin verdiğiniz bir [durdurma dizisine](./stop-sequences) rastlanır ya da üretilen token sayısı bir üst sınıra ulaşır. Bu sayfanın konusu üçüncü yoldur.

Çıktı sınırı bir **tavandır**, hedef değildir. Anthropic'in API belgesi bunu açıkça yazar: modeller bu sayıya ulaşmadan önce durabilir; parametre yalnızca üretilecek token sayısının mutlak üst sınırını belirtir. 1.000 token'lık bir sınır koyup 50 token'lık bir soru sorarsanız, model 50 token'da cevabı bitirir ve yalnızca o 50 token'ı üretmiş olursunuz.

Sınırın yaptığı şey basittir: sunucu üretilen token'ları sayar ve sayı sınıra ulaştığında üretimi keser. Model cümlesini bitirmeye çalışmaz; kesim, hangi token'da olursa olsun oradadır.

::: tip Akılda tutun
Çıktı sınırı cevabı kısaltmaz, yalnızca keser. Kısa bir cevap istiyorsanız bunu prompt'ta söyleyin; sınırı bir güvenlik payı olarak kullanın.
:::

## Parametrenin adları

Her API bu sınıra farklı bir ad verir. Kasım 2026 itibarıyla resmi belgelere göre:

| Araç | Parametre | Not |
| --- | --- | --- |
| OpenAI Chat Completions | `max_completion_tokens` | Görünür çıktıyı ve düşünme (**reasoning**) token'larını birlikte sınırlar. Eski `max_tokens` kullanımdan kaldırılmıştır (**deprecated**) ve o serisi akıl yürüten modellerle uyumlu değildir. |
| OpenAI Responses API | `max_output_tokens` | Görünür çıktı ve düşünme token'ları dahil; en küçük değer 16. |
| Anthropic Messages API | `max_tokens` | Zorunlu parametre. Düşünme token'ları bu sayının bir parçasıdır. |
| Google Gemini API | `maxOutputTokens` | İsteğe bağlı; varsayılan değer modele göre değişir. |
| Hugging Face transformers | `max_new_tokens` | Prompt'u saymadan üretilecek en fazla token. Eski `max_length` prompt'u da sayar; belge `max_new_tokens`'ı önerir. |
| Ollama | `num_predict` | Varsayılanı −1, yani sınırsız üretim. |

İki satır özellikle dikkat ister. Hugging Face'teki `max_length` ile `max_new_tokens` arasındaki fark, prompt'un sayılıp sayılmamasıdır: 900 token'lık bir prompt'la `max_length=1000` verirseniz model yalnızca 100 token üretebilir. Ollama'daki −1 ise "sınır yok" demektir: model kendi kendine durmazsa üretim uzun süre devam edebilir.

## Sınıra çarpınca

Üretim sınır yüzünden kesildiğinde API bunu cevapta ayrı bir alanla bildirir:

| API | Alan | Sınıra çarpınca değer |
| --- | --- | --- |
| OpenAI Chat Completions | `finish_reason` | `length` |
| OpenAI Responses API | `status` ve `incomplete_details.reason` | `incomplete` ve `max_output_tokens` |
| Anthropic Messages API | `stop_reason` | `max_tokens` |
| Google Gemini API | `finishReason` | `MAX_TOKENS` |

Cevap normal bittiğinde ise OpenAI Chat Completions `stop`, Anthropic `end_turn`, Gemini `STOP` döndürür. Bu alanlar [Durdurma dizileri](./stop-sequences) konusunda ayrıntılı karşılaştırılır.

Bu alan, kesik bir cevabı tanımanın tek güvenilir yoludur. Kesik bir düz metin çoğu zaman göze batmaz: son cümle yarım kalmıştır ama okuyan biri bunu hemen fark etmeyebilir. Kesik bir JSON ise programınızı doğrudan bozar. Bunu küçük bir benzetimle görelim. Aşağıdaki kod, modelin üretmek istediği tam cevabı kaba bir kuralla token'lara böler ve sınırdan sonrasını keser:

```python
import json
import re

tam_cevap = '{"sehir": "İzmir", "nufus": 4479525, "ilceler": ["Konak", "Bornova", "Karşıyaka"]}'

def tokenlara_bol(metin):
    return re.findall(r'\w+|[^\w\s]|\s+', metin)

def uret(en_fazla_token):
    tokenlar = tokenlara_bol(tam_cevap)
    if len(tokenlar) <= en_fazla_token:
        return tam_cevap, "stop"
    return "".join(tokenlar[:en_fazla_token]), "length"

print(len(tokenlara_bol(tam_cevap)))  # → 40

for sinir in (50, 30, 20):
    metin, neden = uret(sinir)
    print(sinir, neden, metin)
    try:
        veri = json.loads(metin)
        print("  çözüldü:", veri["ilceler"])
    except json.JSONDecodeError as hata:
        print("  ✗", hata)
```

```text
40
50 stop {"sehir": "İzmir", "nufus": 4479525, "ilceler": ["Konak", "Bornova", "Karşıyaka"]}
  çözüldü: ['Konak', 'Bornova', 'Karşıyaka']
30 length {"sehir": "İzmir", "nufus": 4479525, "ilceler": ["Konak", 
  ✗ Expecting value: line 1 column 59 (char 58)
20 length {"sehir": "İzmir", "nufus": 4479525, "
  ✗ Unterminated string starting at: line 1 column 38 (char 37)
```

`tokenlara_bol`, düzenli ifade (**regular expression**) ile metni kelimelere, tek tek noktalama işaretlerine ve boşluklara ayırır. Gerçek tokenizer'lar metni başka türlü böler; bu yalnızca token saymayı somutlaştırmak için kaba bir taklittir. Tam cevap bu kurala göre 40 token'dır.

Sınır 50 iken cevap sığar, bitiş nedeni "stop" olur ve `json.loads` metni bir Python sözlüğüne çevirir. Sınır 30 iken cevap ilçe listesinin ortasında, "Konak"tan sonraki virgülde kesilir. Sınır 20 iken bir anahtarın açılış tırnağında kesilir. İki durumda da `json.loads` bir `JSONDecodeError` fırlatır; hata mesajı, ayrıştırıcının metnin hangi karakterinde takıldığını söyler.

::: warning Kesik JSON, şema kullansanız da gelebilir
Modelin çıktısını bir JSON şemasına uydurmak için kullanılan [yapılandırılmış çıktı](./structured-output) özelliği, bir cevabın sınıra çarpmasını engellemez. OpenAI'ın Structured Outputs belgesi, modelin şemaya uyan geçerli bir cevap üretemeyebileceği durumlar arasında max token sınırına ulaşılıp cevabın eksik kalmasını açıkça sayar. Çıktıyı ayrıştırmadan önce bitiş nedenini kontrol edin; "length" ya da "incomplete" gördüyseniz metni ayrıştırmaya çalışmayın.
:::

Sınıra çarpan bir cevapla ne yapabilirsiniz? Üç yol vardır ve her birinin işe yarama nedeni farklıdır:

- **Sınırı yükseltip yeniden deneyin.** Cevabın kendisi uzunsa sorun sınırın küçüklüğüdür; daha büyük bir sınır sorunu doğrudan çözer.
- **Cevabı kısaltmayı isteyin.** Prompt'ta daha az alan, daha kısa açıklama ya da daha az madde istemek, modelin aynı sınırın içinde bitirmesini sağlar.
- **Kaldığı yerden devam ettirin.** Anthropic belgesi, kesilen cevabı konuşmaya ekleyip modelden devam etmesini istemeyi bir örüntü olarak gösterir. Bu düz metinde iyi çalışır; JSON gibi katı biçimlerde ise parçaları birleştirdikten sonra bütünü yeniden doğrulamanız gerekir.

## Çıktı sınırı ve bağlam uzunluğu

Bu iki kavram sık karıştırılır. [Bağlam uzunluğu](./context-length), modelin tek seferde "görebildiği" toplam token sayısıdır: sistem talimatı, konuşma geçmişi, eklenen belgeler ve modelin o anda ürettiği cevap, hepsi bu pencerenin içindedir. Çıktı sınırı ise bu pencerenin içinde cevaba ayrılabilecek en büyük paydır.

Anthropic'in belgesi bunu açıkça söyler: istekteki her şey bağlam penceresine sayılır ve modelin o turda ürettiği çıktı, düşünme dahil, onlara eklenir. Bu yüzden girdi büyüdükçe çıktıya kalan yer küçülür:

<LlmContextBudgetDiagram />

İki sınırın da modelin kendisine bağlı bir üst değeri vardır. Kasım 2026 itibarıyla Anthropic'in model tablosuna göre Claude Opus 5.5'in bağlam penceresi 1M (bir milyon) token, en fazla çıktısı ise 128K (128.000) token'dır. Yani bu model tek bir istekte bir milyon token'lık girdiyi okuyabilir, ama tek bir cevapta en fazla 128.000 token yazabilir. Çıktı sınırı bağlam penceresinin yaklaşık sekizde biridir.

Bu sayıların kabaca ne kadar metin olduğunu da hesaplayalım. Anthropic, kendi güncel tokenizer'ı için 1M token'ın yaklaşık 555.000 kelimeye denk geldiğini yazar. Bu oranla 128.000 token yaklaşık 71.000 kelimedir. Sayfa başına 500 kelime sayarsanız, bu yaklaşık 140 sayfalık bir metindir. Türkçe metinler İngilizceye göre genellikle daha fazla token'a bölünür; aynı token bütçesi Türkçede daha az kelimeye denk gelebilir. Nedeni [Tokenizasyon hattı](./tokenization-pipeline) konusunda anlatılır.

Girdi ile çıktı sınırının toplamı pencereyi aşarsa ne olacağı API'ye göre değişir. Anthropic belgesine göre Claude 4.5 ve sonraki modellerde istek kabul edilir; üretim pencerenin sonuna gelirse `stop_reason: "model_context_window_exceeded"` ile durur. Daha eski modellerde ise istek bir doğrulama hatasıyla reddedilir. OpenAI Responses API'de `truncation` ayarı varsayılan olarak kapalıdır ve girdi pencereyi aşarsa istek 400 hatasıyla başarısız olur.

::: warning Bağlam penceresi büyük diye çıktı da o kadar uzun olamaz
1M token'lık bir bağlam penceresi, modelin 1M token'lık bir cevap yazabileceği anlamına gelmez. Okuyabildiği ile yazabildiği iki ayrı sınırdır. Uzun bir rapor ya da büyük bir kod dosyası üretmek istiyorsanız modelin "en fazla çıktı" değerine bakın ve işi gerekirse parçalara bölün.
:::

## Akıl yürüten modellerde düşünme token'ları

Bazı modeller cevap vermeden önce bir "düşünme" metni üretir; bu metin kullanıcıya çoğu zaman gösterilmez. Bu modeller [Akıl yürüten modeller](./reasoning-models) konusunda anlatılır. Burada önemli olan, düşünme token'larının da üretilmiş token olmasıdır:

- OpenAI'ın `max_completion_tokens` ve `max_output_tokens` parametreleri, belgelere göre görünür çıktıyla birlikte düşünme token'larını da sınırlar.
- Anthropic belgesine göre düşünme token'ları `max_tokens` değerinin bir parçasıdır, çıktı token'ı olarak faturalanır ve hız sınırlarına sayılır.

Bunun sonucu şaşırtıcı olabilir: sınır, model daha düşünürken dolabilir.

<LlmReasoningBudgetDiagram />

OpenAI'ın akıl yürütme rehberi bu durumu açıkça anlatır. Üretilen token'lar bağlam penceresine ya da `max_output_tokens` değerine ulaşırsa cevabın `status` alanı `incomplete`, `incomplete_details.reason` alanı `max_output_tokens` olur. Rehbere göre bu, görünür hiçbir token üretilmeden önce de olabilir; bu durumda görünür bir cevap almadan girdi ve düşünme token'larının ücretini ödersiniz. Rehber, bu modellerle denemeye başlarken düşünme ve çıktı için en az 25.000 token ayırmayı önerir.

::: tip Akılda tutun
Akıl yürüten modellerde çıktı sınırı, düşünme ile cevabın toplamına yetmelidir. Sınırı yalnızca görmek istediğiniz cevaba göre seçerseniz model daha cevaba başlamadan kesilebilir.
:::

## Maliyet

LLM API'leri genellikle token başına ücretlendirilir ve çıktı token'ları girdi token'larından pahalıdır. Kasım 2026 itibarıyla Anthropic'in fiyat tablosunda Claude Opus 5.5 için girdi bir milyon token başına 4 dolar, çıktı bir milyon token başına 20 dolardır; yani çıktı beş kat pahalıdır.

Önemli nokta şudur: **sınır kadar değil, üretilen kadar ödersiniz.** 8.000 token'lık bir sınırla 800 token'lık bir cevap aldıysanız 800 token'ın ücretini ödersiniz. Ama sınır, işler ters gittiğinde ödeyeceğiniz en büyük tutarı belirler. Bir tekrar döngüsüne giren model ([Tekrar cezası](./repetition-penalty) konusundaki "hava çok güzel ve hava çok güzel..." örneğini hatırlayın) ya da durdurma dizisini hiç üretmeyen bir model, sınıra kadar token üretir.

Aşağıdaki küçük hesap, yukarıdaki fiyatlarla tek bir isteğin normal ve en kötü durum maliyetini karşılaştırır:

```python
GIRDI_FIYATI = 4.00
CIKTI_FIYATI = 20.00

def maliyet(girdi_token, cikti_token):
    return (girdi_token * GIRDI_FIYATI + cikti_token * CIKTI_FIYATI) / 1_000_000

normal = maliyet(2_000, 800)
en_kotu = maliyet(2_000, 8_000)
print(f"normal istek:  ${normal:.4f}")
print(f"en kötü durum: ${en_kotu:.4f}")
print(f"günde 10.000 istek: ${normal * 10_000:,.0f} ile ${en_kotu * 10_000:,.0f} arası")
```

```text
normal istek:  $0.0240
en kötü durum: $0.1680
günde 10.000 istek: $240 ile $1,680 arası
```

Fiyatlar bir milyon token başına verildiği için toplam 1.000.000'a bölünür. Python'da `2_000` gibi sayılardaki alt çizgi yalnızca okunabilirlik içindir. Normal bir istekte 2.000 token'lık girdi 0,008 dolar, 800 token'lık çıktı 0,016 dolar tutar: toplam 0,024 dolar. Aynı istek 8.000 token'lık sınıra kadar giderse çıktı 0,16 dolara çıkar ve istek yaklaşık yedi kat pahalanır. Günde 10.000 istekte fark, 240 dolar ile 1.680 dolar arasıdır. Fiyatlar modelden modele ve zamanla değişir; hesabı her zaman kullandığınız modelin güncel fiyat sayfasıyla yapın.

::: tip Akılda tutun
Çıktı sınırını, beklediğiniz en uzun normal cevabın biraz üstüne koyun. Böylece normal cevaplar kesilmez, ama bir döngü ya da kontrolden çıkmış bir üretim faturanızı katlayamaz.
:::

## Sık yapılan hatalar

::: warning Sınırı kısa cevap almak için kullanmak
"Cevaplar kısa olsun" diye sınırı 50 token'a çekmek, modelin daha kısa düşünmesini değil, 50. token'da kesilmesini sağlar. Sonuç, yarım cümlelerle biten cevaplardır. Kısalık için prompt'ta açık bir talimat verin ("en fazla iki cümle"), sınırı ise bunun rahatça üstünde tutun.
:::

::: warning Bitiş nedenine bakmamak
Pek çok uygulama cevabın metnini alır ve bitiş nedenini hiç okumaz. Kesik bir özet, eksik bir madde listesi ya da yarım bir çeviri böylece fark edilmeden kullanıcıya ulaşır. Her cevapta bitiş nedenini kontrol edin ve "length", "max_tokens", "MAX_TOKENS" ya da "incomplete" durumlarını ayrıca ele alın: yeniden deneyin, kullanıcıya cevabın eksik olduğunu söyleyin ya da kayda geçirin.
:::

::: warning Ollama ve benzeri araçlarda sınırsız bırakmak
Ollama'da `num_predict` varsayılan olarak −1'dir, yani sınırsızdır. Kendi kendine durmayı iyi öğrenmemiş bir taban model ya da bozuk bir sohbet şablonu, bu ayarla çok uzun süre üretmeye devam edebilir. Kendi sunucunuzda model çalıştırırken her zaman açık bir sınır verin.
:::

::: danger Yarıda kesilen çıktıyı çalıştırmayın
Bir modelin ürettiği kodu, SQL sorgusunu ya da kabuk komutunu otomatik çalıştıran sistemlerde kesik çıktı yalnızca bir hata değil, bir tehlikedir. `DELETE FROM siparisler WHERE musteri_id = 42` cümlesi `WHERE`'den hemen önce kesilirse geriye `DELETE FROM siparisler` kalır ve bu, tablodaki bütün siparişleri siler. Bitiş nedeni sınıra çarpıldığını gösteriyorsa çıktıyı asla çalıştırmayın; ayrıca model çıktısını çalıştırmadan önce doğrulayın ve en az yetkiyle çalıştırın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| En fazla çıktı token'ı | maximum output tokens, max tokens | Bir cevapta üretilebilecek token sayısının üst sınırı. |
| Bağlam penceresi | context window | Girdinin ve üretilen çıktının birlikte sığması gereken token alanı. |
| Bitiş nedeni | finish reason, stop reason | API'nin üretimin neden bittiğini bildirdiği alan. |
| Düşünme token'ı | reasoning token, thinking token | Akıl yürüten modelin cevaptan önce ürettiği, çoğu zaman gizli kalan token'lar. |
| Kullanımdan kaldırılmış | deprecated | Hala çalışan ama yerine yenisi önerilen parametre ya da özellik. |
| Düzenli ifade | regular expression | Metinde kalıp aramak için kullanılan küçük dil. |
| Kesik cevap | truncated response | Uzunluk sınırı yüzünden yarıda kalan cevap. |

## Özet

::: tip Özet
- Çıktı sınırı bir tavandır: model daha önce bitirebilir; sınıra gelirse cümlenin ortasında da olsa kesilir.
- Adları farklıdır: OpenAI'da `max_completion_tokens` ve `max_output_tokens`, Anthropic'te zorunlu `max_tokens`, Gemini'de `maxOutputTokens`, Hugging Face'te `max_new_tokens`, Ollama'da `num_predict`.
- Sınıra çarpınca OpenAI Chat Completions `length`, Responses API `incomplete`, Anthropic `max_tokens`, Gemini `MAX_TOKENS` döndürür. Kesik JSON `json.loads` ile ayrıştırılamaz.
- Bağlam penceresi girdiyi ve çıktıyı birlikte taşır. Kasım 2026 itibarıyla Claude Opus 5.5'te pencere 1M, en fazla çıktı 128K token'dır (yaklaşık 71.000 kelime).
- Akıl yürüten modellerde düşünme token'ları da sınırdan düşer; sınır görünür cevaptan önce dolabilir ve yine de faturalanır.
- Üretilen kadar ödersiniz, ama sınır en kötü durumdaki maliyeti belirler.
- Bitiş nedenini her cevapta kontrol edin; kesik kod ya da komutu asla çalıştırmayın.
:::

## Kaynaklar

- [OpenAI API başvurusu: Create chat completion (max_completion_tokens, finish_reason)](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create)
- [OpenAI belgeleri: Reasoning models](https://developers.openai.com/api/docs/guides/reasoning)
- [Anthropic belgeleri: Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)
- [Anthropic belgeleri: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Anthropic belgeleri: Handling stop reasons](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons)
- [Google AI for Developers: Gemini API, Generating content](https://ai.google.dev/api/generate-content)
