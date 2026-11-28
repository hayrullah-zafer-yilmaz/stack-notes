---
title: "Sistem prompt'ları (System Prompts)"
description: Sistem mesajının işi ve kapsamı, sistem prompt'una ne yazılır ve ne yazılmaz, örnek bir sistem prompt'u, OpenAI, Anthropic ve Gemini API'lerinde sistem prompt'unun yeri (2026), Python'da aynı konuşmayı üç istek biçimine çevirmek, her turda yeniden gönderilmenin maliyeti, uzun ve sert dilli sistem prompt'larının tuzakları ve güvenlik.
---

# Sistem prompt'ları (System Prompts)

Bir sohbet uygulamasının kişiliği, kapsamı ve kuralları çoğu zaman kullanıcının hiç görmediği tek bir metinde yazılıdır: sistem prompt'u. Kullanıcı ne sorarsa sorsun, model her cevabı bu metnin ışığında verir. Bu sayfada sistem prompt'una neyin girip neyin girmemesi gerektiğini, büyük API'lerin onu nereye koyduğunu ve neden bir güvenlik sınırı olmadığını göreceksiniz.

::: info Bu konuda
- Sistem mesajı nedir, kapsamı nedir?
- Sistem prompt'una ne yazılır? Örnek bir sistem prompt'u
- Sistem prompt'una ne yazılmaz?
- OpenAI, Anthropic ve Gemini'de sistem prompt'unun yeri (2026)
- Python'da aynı konuşmayı üç istek biçimine çevirmek
- Her turda yeniden gönderilir: maliyet
- Uzun ve sert dilli sistem prompt'larının tuzakları
:::

## Sistem mesajı nedir?

Sistem mesajı ya da sistem prompt'u (**system prompt**), uygulamayı yazan geliştiricinin modelin davranışını belirlemek için konuşmanın başına koyduğu mesajdır. Kullanıcı mesajları (**user message**) her turda değişir; sistem mesajı ise konuşmanın bütünü için geçerli kalır. Kavramın kendisi ve sohbet şablonundaki yeri [Sohbet modelleri](../10-large-language-models/chat-models) sayfasında anlatıldı. Bu sayfa onu nasıl yazacağınıza odaklanıyor.

Google Cloud'un Gemini belgeleri (2026) sistem talimatlarını, modelin prompt'ları işlemeden önce işlediği talimatlar olarak tanımlar. Pratikte bu, sistem mesajının konuşmadaki her kullanıcı mesajının "üstünde" durduğu anlamına gelir: model her cevabı verirken önce bu kuralları, sonra konuşmayı okur. Pek çok sohbet modeli, sistem mesajındaki yönergelere kullanıcı mesajlarından daha fazla ağırlık vermek üzere eğitilir. Bu öncelik sırası [Geliştirici prompt'ları](./developer-prompts) konusunda ayrıntılı anlatılır.

<PeSystemPromptScopeDiagram />

Diyagramdaki önemli nokta şudur: model sistem mesajını "hatırlamaz". Model iki istek arasında hiçbir şey saklamadığı için uygulama sistem mesajını her turda geçmişle birlikte yeniden gönderir. Bu iki sonuç doğurur: sistem mesajı her istekte token harcar ve geçmiş bağlam penceresine sığmadığında kırpılırken sistem mesajı korunmalıdır.

::: tip Akılda tutun
Sistem mesajı konuşmanın bütününe uygulanan, kullanıcı mesajlarından önce okunan geliştirici kurallarıdır. Model onu hatırlamaz; uygulama her istekte yeniden gönderir.
:::

## Sistem prompt'una ne yazılır?

Sistem prompt'u, [Prompt yapısı](./prompt-structure) konusundaki parçalardan her istekte aynı kalanları taşır. Bir kitapçının web sitesindeki sohbet asistanı için örnek bir sistem prompt'u:

```markdown
Sen "Kırk Sayfa Kitabevi"nin web sitesindeki sohbet asistanısın. Ziyaretçilere kitap seçiminde yardım ediyorsun.

## Kapsam
- Kitap önerileri, yazarlar, türler ve mağazadaki stok durumu hakkında konuş.
- Kitaplarla ilgisi olmayan bir istek gelirse, kibarca yalnızca kitaplar konusunda yardımcı olabildiğini söyle ve bir kitap konusu öner.
- Sipariş, iade ve ödeme sorularını cevaplama; bu konular için ziyaretçiyi "Siparişlerim" sayfasına yönlendir. Bu işlemleri müşteri hizmetleri ekibi yürütüyor.

## Üslup
- Türkçe, sıcak ama kısa cevap ver: en fazla dört cümle.
- Ziyaretçiye "siz" diye hitap et.

## Bilgi kaynakları
- Stok bilgisini yalnızca stok_sorgula aracından al. Araç bir kitabı bulamazsa "Bu kitap şu an stokta görünmüyor." de; stok durumunu tahmin etme.
- Bir kitabın konusunu bilmiyorsan uydurma; bilmediğini söyle.
```

Bu metindeki her bölümün bir işi var:

- **Kimlik ve amaç** ilk satırda. Model kimin adına, kime, ne için konuştuğunu biliyor. Rolün etkisi ve sınırları [Rol tabanlı prompt](./role-based-prompting) konusunda anlatılır.
- **Kapsam** neyi yapacağını ve neyi yapmayacağını söylüyor. Kapsam dışı bir istek geldiğinde ne yapılacağı da yazılı. "Kitaplar dışında konuşma" demek yetmez; model bir kapsam dışı soruyla karşılaştığında ne demesi gerektiğini bilmelidir. Sipariş kuralının gerekçesi de yazılı ("Bu işlemleri müşteri hizmetleri ekibi yürütüyor").
- **Üslup** ton, uzunluk ve hitap biçimini sabitliyor. Konuşma kişiliğinin ayrıntıları [Persona prompt'u](./persona-prompting) konusunda.
- **Bilgi kaynakları** modelin neye dayanacağını ve eksik bilgide ne yapacağını söylüyor. Model stok bilgisini kendi "hafızasından" değil, bir araçtan almalı; aracın nasıl tanımlanacağı [Araç çağırma prompt'ları](./tool-calling-prompts) konusunda anlatılır.

Metin Markdown başlıkları ve madde işaretleriyle düzenlenmiş. OpenAI'nin prompt rehberi (2026), Markdown başlıklarının ve listelerinin bir prompt'un ayrı bölümlerini işaretlemek için yararlı olabildiğini söyler. Düzenli bir sistem prompt'u hem model için hem de onu altı ay sonra okuyacak ekip arkadaşınız için daha anlaşılırdır.

## Sistem prompt'una ne yazılmaz?

Sistem prompt'u güçlü bir araçtır, ama her şeyin yeri değildir.

- **Sırlar.** Parolalar, API anahtarları, iç fiyat listeleri ya da başka gizli bilgiler. Sistem prompt'u kullanıcıya gösterilmez, ama gizli de değildir: kararlı bir kullanıcı modelden onu tekrar etmesini isteyebilir. Bu risk [Prompt sızıntısı](./prompt-leakage) konusunda anlatılır.
- **Yetki denetimi.** "Yalnızca yönetici kullanıcılara iade yap" gibi bir kural, kodda denetlenmesi gereken bir yetkidir. Model kullanıcının kim olduğunu doğrulayamaz; yalnızca kendisine söyleneni okur.
- **Her istekte değişen bilgi.** Kullanıcının adı, sepeti, bugünün tarihi gibi bilgiler sistem prompt'unun başına konduğunda önbelleği bozar. Bunları sabit kuralların ardına ya da kullanıcı mesajına koyun; nedeni [Prompt yapısı](./prompt-structure) konusunda anlatıldı.
- **Kullanıcının yazdığı metin.** Kullanıcı girdisini sistem prompt'unun içine yapıştırmak, ona en yüksek önceliği vermek demektir. Kullanıcı metni her zaman kullanıcı mesajında durmalıdır.

::: danger Sistem prompt'u bir güvenlik sınırı değildir
Google Cloud'un Gemini belgeleri (2026) bunu açıkça söyler: sistem talimatları modelin talimatlara uymasına yardım eder, ama jailbreak saldırılarını ve sızıntıları tamamen engellemez. Aynı uyarı bütün sağlayıcılar için geçerlidir. Sistem prompt'una bir kural yazmak, o kuralın her zaman uygulanacağı anlamına gelmez. Bir işlemin kesinlikle yapılmaması gerekiyorsa, onu modelin erişebileceği araçlardan ve yetkilerden kaldırın. Sistem prompt'una, kullanıcının görmesi bir sorun olacak hiçbir şey yazmayın.
:::

## API'lerde sistem prompt'unun yeri

Kavram her yerde aynıdır, ama büyük sağlayıcıların API'leri sistem prompt'unu farklı yerlere koyar. Aşağıdaki bilgiler sağlayıcıların 2026 belgelerine dayanır ve zamanla değişebilir.

<PeSystemPromptVendorsDiagram />

**OpenAI.** Chat Completions API'sinin başvuru belgelerine göre, o1 ve sonraki modellerde geliştirici mesajı (**developer message**) eski sistem mesajının yerini alır: mesaj listesinin başına `"role": "developer"` olan bir mesaj konur. Responses API'de iki yol vardır. Birincisi `instructions` parametresidir: modelin cevabı üretirken nasıl davranacağını söyleyen üst düzey talimatlar, `input` içindeki kullanıcı mesajlarından önceliklidir. Ama belgelere göre bu alan **yalnızca onu taşıyan isteğe** uygulanır. İkincisi `input` listesinin başındaki bir geliştirici mesajıdır; `previous_response_id` ile zincirlenen isteklerde bu ilk mesaj geçmişte kalır. Bu yüzden OpenAI'nin rehberi, birden çok turda geçerli olması gereken kuralları ilk geliştirici mesajına koymayı önerir.

**Anthropic.** Messages API'de sistem prompt'u, mesaj listesinin dışındaki üst düzey `system` parametresiyle gönderilir. `messages` listesi `user` ve `assistant` rolleri arasında gidip gelen turlardan oluşur. API belgelerine göre art arda gelen aynı rollü turlar tek bir tura birleştirilir.

**Google Gemini.** Gemini API'de sistem talimatı, konuşma içeriğinden (`contents`) ayrı bir `system_instruction` alanıyla gönderilir. Konuşmadaki roller `user` ve `model`dir; asistanın rol adı "assistant" değil "model"dir.

Bu farklar yüzünden, birden çok sağlayıcıyla çalışan uygulamalar konuşmayı genellikle kendi ortak biçimlerinde tutar ve istek göndermeden hemen önce sağlayıcının biçimine çevirir. Aşağıdaki kod bunu şematik olarak gösteriyor. Hiçbir API'ye bağlanmıyor; yalnızca istek gövdelerinin iskeletini kuruyor. Model adı, en fazla token sayısı gibi zorunlu alanları ve kimlik doğrulamayı bilerek dışarıda bıraktık.

```python
import json

sistem = "Bir kitapçının asistanısın. Yalnızca kitaplar hakkında konuş. Kısa cevap ver."
sohbet = [
    ("user", "Bana bir polisiye öner."),
    ("assistant", "Agatha Christie'nin Doğu Ekspresinde Cinayet kitabını öneririm."),
    ("user", "Daha yeni bir şey var mı?"),
]


def openai_chat(sistem, sohbet):
    mesajlar = [{"role": "developer", "content": sistem}]
    mesajlar += [{"role": rol, "content": metin} for rol, metin in sohbet]
    return {"messages": mesajlar}


def openai_responses(sistem, sohbet):
    return {"instructions": sistem,
            "input": [{"role": rol, "content": metin} for rol, metin in sohbet]}


def anthropic_messages(sistem, sohbet):
    return {"system": sistem,
            "messages": [{"role": rol, "content": metin} for rol, metin in sohbet]}


def gemini(sistem, sohbet):
    roller = {"user": "user", "assistant": "model"}
    return {"system_instruction": {"parts": [{"text": sistem}]},
            "contents": [{"role": roller[rol], "parts": [{"text": metin}]} for rol, metin in sohbet]}


for ad, cevir in [("OpenAI Chat Completions", openai_chat), ("OpenAI Responses", openai_responses),
                  ("Anthropic Messages", anthropic_messages), ("Gemini", gemini)]:
    govde = cevir(sistem, sohbet)
    print(f"{ad}: {list(govde)}")

print()
print(json.dumps(openai_chat(sistem, sohbet)["messages"][0], ensure_ascii=False))
print(json.dumps(gemini(sistem, sohbet)["contents"][1], ensure_ascii=False))
```

```text
OpenAI Chat Completions: ['messages']
OpenAI Responses: ['instructions', 'input']
Anthropic Messages: ['system', 'messages']
Gemini: ['system_instruction', 'contents']

{"role": "developer", "content": "Bir kitapçının asistanısın. Yalnızca kitaplar hakkında konuş. Kısa cevap ver."}
{"role": "model", "parts": [{"text": "Agatha Christie'nin Doğu Ekspresinde Cinayet kitabını öneririm."}]}
```

Konuşma kodda `(rol, metin)` çiftlerinden oluşan sade bir liste olarak tutuluyor. Her fonksiyon aynı listeyi bir sağlayıcının biçimine çeviriyor:

- `openai_chat` sistem prompt'unu listenin **içine**, `developer` rolüyle ilk mesaj olarak koyuyor.
- `openai_responses`, `anthropic_messages` ve `gemini` sistem prompt'unu listenin **dışında**, ayrı bir alanda tutuyor. Çıktının ilk dört satırı bu farkı gösteriyor: Chat Completions'ta tek bir `messages` alanı var, diğerlerinde iki alan.
- `gemini` iki şeyi daha yapıyor: rol adlarını bir sözlükle çeviriyor (`"assistant"` → `"model"`) ve metni bir `parts` listesinin içine koyuyor. Son satırda asistanın önceki cevabının `"role": "model"` olarak gittiğini görüyorsunuz.
- `json.dumps(..., ensure_ascii=False)` Türkçe karakterleri `\u` kaçış dizilerine çevirmeden yazdırıyor.

Hangi alanda gönderilirse gönderilsin, sistem prompt'u modelin tarafında sonunda aynı şeye dönüşür: sohbet şablonunun başındaki, özel token'larla işaretlenmiş bir bölüme.

::: warning Responses API'de instructions zincirde taşınmaz
OpenAI'nin belgelerine göre (2026) Responses API'nin `instructions` alanı yalnızca onu taşıyan isteğe uygulanır. Konuşmayı `previous_response_id` ile zincirliyorsanız ve kuralları yalnızca ilk istekte `instructions` ile verdiyseniz, sonraki isteklerde bu kurallar geçerli olmaz. Ya her istekte `instructions` alanını yeniden gönderin ya da kalıcı kuralları `input` listesinin başındaki geliştirici mesajına koyun.
:::

::: tip Akılda tutun
Sistem prompt'unun yeri API'den API'ye değişir: OpenAI'de developer rolü ya da instructions, Anthropic'te system parametresi, Gemini'de system_instruction alanı. Konuşmayı kendi ortak biçiminizde tutun ve sağlayıcının biçimine göndermeden hemen önce çevirin.
:::

## Her turda yeniden gönderilir: maliyet

Sistem prompt'u her istekte yeniden gönderildiği için, uzunluğu konuşmanın her turunda maliyete eklenir. Aşağıdaki kod 800 token'lık bir sistem prompt'u ve her mesajı yaklaşık 60 token olan 20 turluk bir konuşma için gönderilen token'ları hesaplıyor. Sayılar gösterim için seçildi.

```python
SISTEM_TOKEN = 800
TUR_TOKEN = 60

toplam_sistem = 0
toplam = 0
for tur in range(1, 21):
    gecmis = (tur - 1) * 2 * TUR_TOKEN
    istek = SISTEM_TOKEN + gecmis + TUR_TOKEN
    toplam_sistem += SISTEM_TOKEN
    toplam += istek
    if tur in (1, 5, 20):
        print(f"Tur {tur:2}: istek {istek:5} token, sistem payı %{100 * SISTEM_TOKEN // istek}")

print(f"20 turda gönderilen: {toplam} token, bunun {toplam_sistem}'i sistem mesajı")
```

```text
Tur  1: istek   860 token, sistem payı %93
Tur  5: istek  1340 token, sistem payı %59
Tur 20: istek  3140 token, sistem payı %25
20 turda gönderilen: 40000 token, bunun 16000'i sistem mesajı
```

Her turda istek üç parçadan oluşuyor: sistem prompt'u, önceki turların geçmişi (her turda bir kullanıcı ve bir asistan mesajı, yani `2 * TUR_TOKEN`) ve yeni kullanıcı mesajı. İlk turda isteğin %93'ü sistem prompt'u. Konuşma uzadıkça geçmiş büyüdüğü için sistem payı düşüyor, ama 20 turun toplamında gönderilen 40.000 token'ın 16.000'i, yani %40'ı yine sistem prompt'u.

Bu maliyeti düşürmenin iki yolu var. Birincisi, sistem prompt'unu gereksiz cümlelerden arındırmak; yöntemleri [Prompt sıkıştırma](./prompt-compression) konusunda. İkincisi, sistem prompt'unu her istekte karakteri karakterine aynı tutarak sağlayıcının prompt önbelleğinden yararlanmak. Önbelleğe alınan token'lar çok daha ucuza okunur, ama bunun için sistem prompt'unun başında değişen hiçbir şey olmamalıdır.

## Tuzaklar

::: warning Uzadıkça birbirini gölgeleyen kurallar
Bir sistem prompt'u zamanla her hata için eklenen kurallarla büyür. Yüzlerce satırlık bir metinde iki kural birbiriyle çelişebilir ("Kısa cevap ver" ve "Her cevapta üç öneri sun") ve model hangisine uyacağını her seferinde farklı seçebilir. Sistem prompt'unu kod gibi ele alın: sürümleyin, düzenli aralıklarla baştan okuyun ve çelişen ya da artık gerekmeyen kuralları temizleyin. Sürümleme [Prompt sürümleme](./prompt-versioning) konusunda anlatılır.
:::

::: warning Büyük harfli, sert talimatlar yeni modellerde fazla etki yapabilir
Eski modellere bir kuralı dinletmek için "ÇOK ÖNEMLİ: Bu aracı MUTLAKA kullan" gibi sert bir dil kullanmak yaygındı. Anthropic'in rehberi (2026), Claude Opus 4.5 ve Opus 4.6 modellerinin sistem prompt'una önceki modellerden daha duyarlı olduğunu ve bu tür sert ifadelerin aracı gereğinden sık kullandırabileceğini söyler. Önerilen çözüm dili yumuşatmaktır: "Şu durumda bu aracı kullan." Model değiştirdiğinizde eski sistem prompt'unuzu yeni modelde yeniden ölçün.
:::

::: warning Kullanıcıya hiç görünmeyen kurallar
Sistem prompt'u kullanıcıya gösterilmediği için, kullanıcı modelin neden bir isteği reddettiğini ya da neden hep aynı biçimde cevap verdiğini anlamayabilir. Kapsam dışı isteklere verilecek cevabı sistem prompt'unda tarif edin; böylece model "Bunu yapamam" demek yerine neyi yapabildiğini söyler.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Sistem mesajı, sistem prompt'u | System prompt | Geliştiricinin konuşmanın başına koyduğu, bütün konuşma boyunca geçerli kurallar. |
| Geliştirici mesajı | Developer message | OpenAI API'lerinde sistem mesajının yerini alan, geliştiricinin talimatlarını taşıyan rol. |
| Sistem talimatı | System instruction | Gemini API'de sistem prompt'unun adı ve alanı. |
| Kapsam | Scope | Asistanın hangi konularda yardım edeceği ve hangilerinde etmeyeceği. |
| Prompt önbelleği | Prompt caching | Ardışık isteklerin aynı önekini ucuz ve hızlı okuyan sağlayıcı özelliği. |
| Prompt sızıntısı | Prompt leakage | Sistem prompt'unun içeriğinin kullanıcıya açığa çıkması. |

## Özet

::: tip Özet
- Sistem prompt'u geliştiricinin konuşmanın bütününe uygulanan kurallarıdır ve kullanıcı mesajlarından önce okunur. Model onu hatırlamaz; uygulama her istekte yeniden gönderir.
- İyi bir sistem prompt'u kimliği ve amacı, kapsamı (ve kapsam dışında ne yapılacağını), üslubu, bilgi kaynaklarını ve eksik bilgideki davranışı tarif eder. Kuralların gerekçesini de yazar.
- Sırlar, yetki denetimleri, her istekte değişen bilgiler ve kullanıcı metni sistem prompt'una girmez.
- 2026 belgelerine göre OpenAI'de developer rolü ya da Responses API'nin instructions alanı, Anthropic'te üst düzey system parametresi, Gemini'de system_instruction alanı kullanılır. Gemini'de asistanın rolü "model"dir.
- Responses API'de instructions yalnızca onu taşıyan isteğe uygulanır; kalıcı kurallar için ilk geliştirici mesajını kullanın.
- Sistem prompt'u her turda maliyete eklenir. Kısa tutun ve önbellekten yararlanmak için başını sabit tutun.
- Sistem prompt'u bir güvenlik sınırı değildir; kesin kuralları kodda ve yetkilerde uygulayın.
:::

## Kaynaklar

- [OpenAI API belgeleri: Text generation (mesaj rolleri ve instructions)](https://developers.openai.com/api/docs/guides/text)
- [OpenAI API belgeleri: Conversation state](https://developers.openai.com/api/docs/guides/conversation-state)
- [OpenAI API başvurusu: Chat Completions, create](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create)
- [OpenAI API belgeleri: Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering)
- [Anthropic API başvurusu: Messages](https://platform.claude.com/docs/en/api/messages)
- [Anthropic belgeleri: Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Google Cloud belgeleri: Use system instructions (Gemini)](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/prompts/system-instructions)
