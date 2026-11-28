---
title: Sohbet modelleri (Chat Models)
description: Sohbet modelinin tanımı ve ChatGPT ile yaygınlaşması, system, user, assistant ve araç mesaj rolleri, sohbet şablonları ve özel token'lar, Python'da ChatML ve Llama 3 biçiminde şablon oluşturma, modelin konuşmayı hatırlamaması ve her turda geçmişin yeniden gönderilmesi, bağlam penceresine sığdırma, sistem mesajı, aynı prompt'a sohbet modelinin cevabı ve sohbet modellerine özgü güvenlik riskleri.
---

# Sohbet modelleri (Chat Models)

Bir sohbet botuyla yazışırken modelin sizi dinleyen, önceki sorunuzu hatırlayan bir muhatap olduğunu hissedersiniz. İşin aslı daha mekaniktir. Model yine yalnızca bir token dizisini sürdürür; ama bu dizi, kimin ne söylediğini özel işaretlerle belirten bir konuşma metnidir. Bu sayfada sohbet modellerinin mesajları nasıl gördüğünü, konuşmayı nasıl "hatırladığını" ve bir sohbet uygulaması yazarken nelere dikkat etmeniz gerektiğini göreceksiniz.

::: info Bu konuda
- Sohbet modeli nedir, ChatGPT ile nasıl yaygınlaştı?
- Mesaj rolleri: system, user, assistant ve araç mesajları
- Sohbet şablonu: mesaj listesinin tek bir metne dönüşmesi (Python'da ChatML ve Llama 3 biçimi)
- Çok turlu konuşma: model neden hatırlamaz, geçmiş nasıl gönderilir ve bağlama nasıl sığdırılır?
- Sistem mesajı ne işe yarar, ne işe yaramaz?
- Aynı prompt'a sohbet modelinin cevabı
- Sohbet modellerine özgü güvenlik riskleri
:::

## Sohbet modeli nedir?

**Sohbet modeli** (**chat model**), çok turlu konuşmalarla eğitilmiş, konuşmadaki rolleri ayırt eden ve önceki turları dikkate alarak cevap veren bir dil modelidir. Bir [talimatla ayarlanmış modelin](./instruction-tuned-models) tek bir isteği yerine getirmesine karşılık sohbet modeli bir konuşmayı sürdürür: "Peki ya bunun tersi?" ya da "Daha kısa yaz" gibi, ancak önceki mesajlarla anlam kazanan istekleri de anlar.

Sohbet modelleri geniş kitlelerle 30 Kasım 2022'de, OpenAI'ın ChatGPT'yi tanıtmasıyla buluştu. OpenAI'ın tanıtım yazısına göre diyalog biçimi, modelin ardışık soruları cevaplamasını, hatalarını kabul etmesini, yanlış öncülleri sorgulamasını ve uygunsuz istekleri reddetmesini mümkün kılıyordu. Yazı, ChatGPT'nin InstructGPT'nin "kardeş" modeli olduğunu, GPT-3.5 serisinden bir modelin üzerine insan geri bildirimiyle pekiştirmeli öğrenme (**RLHF**) kullanılarak ince ayar yapıldığını da söylüyordu.

Bugün "Instruct" ekiyle yayımlanan açık ağırlıklı modellerin çoğu da aslında birer sohbet modelidir: rolleri olan bir şablonla eğitilmişlerdir ve hem tek bir talimatı hem de uzun bir konuşmayı yürütebilirler. Talimatlı model ile sohbet modeli arasındaki çizgi bu yüzden bulanıktır. Fark, modelin çok turlu konuşma biçiminde eğitilip eğitilmediğidir.

::: tip Akılda tutun
Sohbet modeli, rolleri belirgin çok turlu konuşmalarla eğitilmiş bir dil modelidir. Altında yine "token dizisini sürdür" işi yatar; sürdürdüğü dizi bir konuşma metnidir.
:::

## Mesaj rolleri

Sohbet uygulamaları bir konuşmayı düz metin olarak değil, **mesajların listesi** olarak tutar. Her mesajın bir **rolü** (**role**), yani konuşmada kime ait olduğu, ve bir **içeriği** (**content**) vardır.

| Rol | Kimin mesajı? | Ne işe yarar? |
| --- | --- | --- |
| `system` | Uygulamayı yazan geliştirici | Modelin nasıl davranacağını anlatan genel yönergeler; genellikle konuşmanın başında bir kez. OpenAI'ın bazı API'leri bunun için `developer` rolünü kullanır. |
| `user` | Kullanıcı | Sorular, istekler, yapıştırılan metinler. |
| `assistant` | Model | Modelin önceki cevapları. |
| Araç rolü | Bir araç ya da fonksiyon | Modelin çağırdığı bir aracın döndürdüğü sonuç. Adı modele göre değişir; Llama 3.1'de `ipython`. |

Python'da bir konuşma genellikle böyle tutulur:

```python
mesajlar = [
    {"role": "system", "content": "Kısa ve nazik cevap ver."},
    {"role": "user", "content": "Fotosentez nedir?"},
    {"role": "assistant", "content": "Bitkilerin ışıkla besin üretmesidir."},
    {"role": "user", "content": "Daha basit anlatır mısın?"},
]
```

Liste sırayla okunur: geliştiricinin yönergesi, kullanıcının ilk sorusu, modelin ilk cevabı ve kullanıcının ikinci sorusu. Son mesaj kullanıcıya ait olduğu için sıra modeldedir.

## Sohbet şablonu: mesajlardan tek bir metne

Model bir Python listesini okuyamaz; yalnızca token dizisi okur. Hugging Face belgelerinin vurguladığı gibi, sohbet de sonuçta bir token dizisidir. Mesaj listesini modelin eğitimde gördüğü biçimde tek bir metne çeviren kalıba **sohbet şablonu** (**chat template**) denir. Şablon, mesajların başını ve sonunu ve kimin konuştuğunu **özel token'larla** (**special tokens**) işaretler. Bu token'lar sözlükte ayrı birer token'dır; sıradan metinde geçen harflerden oluşmaz, modele "burada yeni bir mesaj başlıyor" gibi yapısal bilgiler verir.

<LlmChatTemplateDiagram />

Farklı model aileleri farklı şablonlar kullanır. Aşağıdaki kod aynı mesaj listesini iki yaygın biçime çeviriyor:

- **ChatML:** Her mesajı `<|im_start|>` ile başlatıp `<|im_end|>` ile bitiren biçim. Örneğin Qwen2.5 ailesinin sohbet şablonu bu token'ları kullanır.
- **Llama 3 biçimi:** Meta'nın Llama 3.1 belgelerinde tanımlanan biçim. Rol adı `<|start_header_id|>` ile `<|end_header_id|>` arasına yazılır, her tur `<|eot_id|>` (**end of turn**, turun sonu) ile biter.

```python
mesajlar = [
    {"role": "system", "content": "Kısa ve nazik cevap ver."},
    {"role": "user", "content": "Fotosentez nedir?"},
    {"role": "assistant", "content": "Bitkilerin ışıkla besin üretmesidir."},
    {"role": "user", "content": "Daha basit anlatır mısın?"},
]

def chatml(mesajlar):
    metin = ""
    for m in mesajlar:
        metin += f"<|im_start|>{m['role']}\n{m['content']}<|im_end|>\n"
    return metin + "<|im_start|>assistant\n"          # sıra modelde

def llama3(mesajlar):
    metin = "<|begin_of_text|>"
    for m in mesajlar:
        metin += f"<|start_header_id|>{m['role']}<|end_header_id|>\n\n{m['content']}<|eot_id|>"
    return metin + "<|start_header_id|>assistant<|end_header_id|>\n\n"

print(chatml(mesajlar))
print("=====")
print(llama3(mesajlar))
```

```text
<|im_start|>system
Kısa ve nazik cevap ver.<|im_end|>
<|im_start|>user
Fotosentez nedir?<|im_end|>
<|im_start|>assistant
Bitkilerin ışıkla besin üretmesidir.<|im_end|>
<|im_start|>user
Daha basit anlatır mısın?<|im_end|>
<|im_start|>assistant

=====
<|begin_of_text|><|start_header_id|>system<|end_header_id|>

Kısa ve nazik cevap ver.<|eot_id|><|start_header_id|>user<|end_header_id|>

Fotosentez nedir?<|eot_id|><|start_header_id|>assistant<|end_header_id|>

Bitkilerin ışıkla besin üretmesidir.<|eot_id|><|start_header_id|>user<|end_header_id|>

Daha basit anlatır mısın?<|eot_id|><|start_header_id|>assistant<|end_header_id|>
```

İki fonksiyon da aynı işi yapıyor: her mesajı rol ve içerikle, başlangıç ve bitiş işaretleri arasına yazıyor. Fark yalnızca işaretlerde. İki önemli ayrıntı var:

1. **Sondaki açık asistan başlığı.** İki fonksiyon da metni bir asistan mesajının **başlangıcıyla** bitiriyor ama mesajı kapatmıyor. Model bu metni sürdürdüğünde, yazacağı ilk token'lar asistanın cevabı olur. Hugging Face kütüphanesinde bu davranışı `add_generation_prompt=True` ayarı sağlar. Belgenin uyardığı gibi bu başlık eklenmezse model, cevap vermek yerine kullanıcının mesajını sürdürmek gibi tuhaf bir şey yapabilir.
2. **Cevabın sonu.** Model cevabını bitirince `<|im_end|>` ya da `<|eot_id|>` token'ını üretir ve uygulama üretimi orada durdurur. Llama 3.1 belgelerine göre belge sonunu gösteren `<|end_of_text|>` token'ını ise yalnızca taban modeller üretir. Sohbet modeli bir belgeyi değil, bir turu bitirmeyi öğrenmiştir.

Gerçek şablonlar bundan biraz daha ayrıntılıdır: araç tanımlarını, varsayılan bir sistem mesajını ya da düşünce bölümlerini de yerleştirebilirler. Hugging Face'te her modelin şablonu, modelin dosyalarıyla birlikte küçük bir şablon programı olarak gelir ve `apply_chat_template` metoduyla uygulanır. Kendi kodunuzda yukarıdaki gibi elle birleştirme yapmak yerine bu metodu kullanmalısınız; buradaki fonksiyonlar yalnızca ne olduğunu görmek içindir.

::: warning Yanlış şablon, sessizce kötü sonuç verir
Model eğitimde hangi şablonu gördüyse, en iyi o şablonla çalışır. Hugging Face belgeleri, aynı Mistral-7B taban modelinden türetilmiş iki sohbet modelinin bile farklı şablonlar kullandığını gösterir ve yanlış kontrol token'larıyla modellerin başarısının ciddi biçimde düşeceğini söyler. Yanlış şablon bir hata mesajı vermez; model yalnızca daha kötü, daha tutarsız cevaplar üretir. Modeli kendiniz çalıştırıyorsanız şablonu her zaman modelin kendi dosyalarından alın.
:::

::: danger Elle kurulan şablonlarda rol sahteciliği
Şablonu metin birleştirerek kendiniz kuruyorsanız ve kullanıcının yazdığı metni olduğu gibi içine koyuyorsanız, kullanıcı mesajına `<|im_start|>system` gibi bir dizi yazarak kendi "sistem mesajını" ekleyebilir. Model bu metni gerçek bir sistem mesajından ayırt edemeyebilir. Kullanıcı metnini şablona koymadan önce özel token dizilerini temizleyin ya da bu işi doğru yapan resmi şablon araçlarını ve API'leri kullanın.
:::

::: tip Akılda tutun
Sohbet şablonu, mesaj listesini modelin eğitimde gördüğü özel token'larla tek bir metne çevirir. Metnin sonundaki açık asistan başlığı, modele sıranın kendisinde olduğunu söyler. Şablonu elle yazmayın; modelin kendi şablonunu kullanın.
:::

## Çok turlu konuşma: model hatırlamaz

Sohbet modelleri hakkındaki en yaygın yanlış, modelin konuşmayı "hatırladığını" sanmaktır. Model, iki istek arasında hiçbir şey saklamaz. Her istek, modelin parametreleri açısından tamamen yenidir. OpenAI'ın API belgeleri bunu açıkça söyler: her metin üretme isteği bağımsız ve durumsuzdur (**stateless**). Konuşmanın bağlamını korumak için önceki mesajları her istekte yeniden göndermeniz gerekir.

Yani bir sohbet uygulaması her turda şunu yapar: kullanıcının yeni mesajını listeye ekler, **bütün** listeyi şablona sokar ve modele gönderir. Modelin cevabını da listeye ekler. Bir sonraki turda liste bir tur daha uzundur.

<LlmChatHistoryDiagram />

Bunun iki sonucu var. Birincisi, her tur bir öncekinden daha uzun bir istek demektir; API'ler gönderdiğiniz her token'ı girdi token'ı olarak ücretlendirdiği için konuşma uzadıkça her tur daha pahalı olur. İkincisi, geçmiş sonunda bağlam penceresini doldurur. O noktada bir şeylerin atılması gerekir.

Aşağıdaki kod bu süreci taklit ediyor. Token sayısını kabaca kelime sayısı artı rol işaretleri için 4 token olarak tahmin ediyoruz. Bağlam sınırı ise gösterim için gerçek modellere göre çok küçük, 40 token. `sigdir` fonksiyonu sistem mesajını her zaman koruyor ve sınır aşıldıkça en eski kullanıcı-asistan çiftini atıyor.

```python
def token_say(mesaj):
    return len(mesaj["content"].split()) + 4          # kaba tahmin

def sigdir(gecmis, sinir):
    sistem, digerleri = gecmis[0], gecmis[1:]
    while digerleri and token_say(sistem) + sum(map(token_say, digerleri)) > sinir:
        digerleri = digerleri[2:]                      # en eski çifti at
    return [sistem] + digerleri

turlar = [
    ("Elimde mercimek, soğan ve havuç var.", "Bunlarla güzel bir çorba yapılır."),
    ("Ne çorbası?", "Mercimek çorbası."),
    ("Kaç dakika sürer?", "Yaklaşık otuz dakika."),
    ("Hangi malzemeleri doğrayayım?", "..."),
]

gecmis = [{"role": "system", "content": "Sen bir yemek asistanısın."}]
for tur, (soru, cevap) in enumerate(turlar, start=1):
    gecmis.append({"role": "user", "content": soru})
    gonderilen = sigdir(gecmis, sinir=40)
    tam = sum(map(token_say, gecmis))
    kesilmis = sum(map(token_say, gonderilen))
    print(f"Tur {tur}: tüm geçmiş ~{tam} token, sığdırılan {len(gonderilen)} mesaj ~{kesilmis} token")
    gecmis.append({"role": "assistant", "content": cevap})

print("Malzeme listesi gönderildi mi?", any("havuç" in m["content"] for m in gonderilen))
```

```text
Tur 1: tüm geçmiş ~18 token, sığdırılan 2 mesaj ~18 token
Tur 2: tüm geçmiş ~33 token, sığdırılan 4 mesaj ~33 token
Tur 3: tüm geçmiş ~46 token, sığdırılan 4 mesaj ~27 token
Tur 4: tüm geçmiş ~60 token, sığdırılan 4 mesaj ~29 token
Malzeme listesi gönderildi mi? False
```

`map(token_say, digerleri)` her mesaja `token_say` fonksiyonunu uygular, `sum` sonuçları toplar. `digerleri[2:]` listenin ilk iki öğesini, yani en eski kullanıcı mesajı ile ona verilen cevabı atar. `any(...)` gönderilen mesajlardan herhangi birinde "havuç" geçip geçmediğine bakar.

Çıktıyı izleyin. İlk iki turda geçmişin tamamı sınıra sığıyor. Üçüncü turda geçmiş 46 token'a çıkıyor ve sınırı aşıyor; en eski çift atılıyor. Dördüncü turda bir çift daha atılıyor. Sorun son satırda: kullanıcı "Hangi malzemeleri doğrayayım?" diye soruyor, ama malzemeleri söylediği ilk mesaj artık modele gönderilmiyor. Model, bu bilgiyi hiç duymamış gibi cevap verecek ve büyük ihtimalle yanlış malzemeler sayacak ya da tahmin yürütecek.

Gerçek uygulamalar bu sorunu farklı yollarla hafifletir. Eski turları atmak yerine onları kısa bir özetle değiştirmek, önemli bilgileri ayrı tutup her istekte yeniden eklemek ya da daha geniş bağlam penceresi olan bir model seçmek yaygın yollardır. OpenAI gibi bazı sağlayıcılar, konuşma durumunu sunucu tarafında saklayan seçenekler de sunar; ama bu durumda da önceki token'lar modele yeniden verilir ve girdi olarak ücretlendirilir. Bağlam penceresinin kendisi [Bağlam uzunluğu](./context-length) konusunda anlatılıyor.

::: warning "Model beni hatırlıyor" yanılgısı
Bir sohbet ürününün önceki konuşmalarınızı hatırlıyor gibi görünmesi, modelin öğrendiği anlamına gelmez. Model parametreleri sohbet sırasında değişmez. Hatırlama, uygulamanın konuşma geçmişini ya da sizinle ilgili notları saklayıp yeni isteklere eklemesiyle olur. Bu yüzden geçmiş bağlam penceresinden düştüğünde ya da uygulama onu göndermediğinde model o bilgiyi "unutur".
:::

::: tip Akılda tutun
Model iki istek arasında hiçbir şey hatırlamaz. Konuşmayı sürdüren, her turda bütün geçmişi yeniden gönderen uygulamadır. Geçmiş uzadıkça her tur pahalanır ve sonunda eski turlar bağlamdan düşer.
:::

## Sistem mesajı

**Sistem mesajı** (**system message**), geliştiricinin modelin davranışını belirlemek için konuşmanın başına koyduğu mesajdır. Modelin rolünü ("Sen bir yemek asistanısın"), tonunu ("Kısa ve nazik cevap ver"), kapsamını ("Yalnızca şirketimizin ürünleriyle ilgili soruları cevapla") ve çıktı biçimini belirlemek için kullanılır. Pek çok sohbet modeli, sistem mesajındaki yönergelere kullanıcı mesajlarından daha fazla ağırlık vermek üzere eğitilir.

Yukarıdaki `sigdir` fonksiyonunun sistem mesajını hiç atmamasının sebebi de budur. Sistem mesajı konuşmanın bütünü için geçerlidir; düşerse model tonunu, kapsamını ve kurallarını unutur.

::: danger Sistem mesajı bir güvenlik sınırı değildir
Sistem mesajı modeli yönlendirir ama ona kesin olarak boyun eğdirmez. Kararlı bir kullanıcı, uygun bir prompt'la modeli sistem mesajındaki kuralların dışına çıkarabilir ya da sistem mesajının içeriğini ortaya döktürebilir. Sistem mesajına parola, API anahtarı, iç fiyat listesi ya da başka gizli bilgi koymayın. Kullanıcının yapmaması gereken bir işlemi yalnızca "Bunu yapma" talimatıyla engellemeye çalışmayın; yetkileri uygulama kodunda denetleyin.
:::

## Aynı prompt, sohbet modelinde

[Büyük dil modelleri](./large-language-models) konusundaki karşılaştırmada "Fotosentez nedir?" prompt'unu üç tür modele vermiştik. Sohbet modelinde fark, ikinci turda ortaya çıkar:

```text
kullanıcı: Fotosentez nedir?
asistan:   Bitkilerin ışıkla besin üretmesidir.
kullanıcı: Daha basit anlatır mısın?
asistan:   Bitkiler güneş ışığını kullanarak kendi yemeğini yapar.
```

Bu bir örnek konuşmadır, belirli bir modelin gerçek çıktısı değildir. "Daha basit anlatır mısın?" sorusu tek başına bir anlam taşımaz; neyin daha basit anlatılacağı ancak önceki turdan anlaşılır. Sohbet modeli bu bağlantıyı kurar, çünkü uygulama ona ilk soruyu ve kendi ilk cevabını da göndermiştir.

Aynı ikinci soruyu bir [taban modele](./base-models) verirseniz onu bir belgenin başı gibi sürdürür. Geçmişi olmadan bir [talimatla ayarlanmış modele](./instruction-tuned-models) verirseniz "Neyi daha basit anlatmamı istersiniz?" gibi bir cevap alırsınız. Sohbet modelinin farkı, rolleri ve önceki turları izleyebilmesidir.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Sohbet modeli | Chat model | Rolleri belirgin çok turlu konuşmalarla eğitilmiş dil modeli. |
| Rol | Role | Bir mesajın konuşmada kime ait olduğu: system, user, assistant ya da araç. |
| Sistem mesajı | System message | Geliştiricinin modelin davranışını belirlemek için koyduğu mesaj. |
| Sohbet şablonu | Chat template | Mesaj listesini özel token'larla tek bir metne çeviren kalıp. |
| Özel token | Special token | Mesaj sınırları ve roller gibi yapısal bilgileri gösteren sözlük öğesi. |
| Tur | Turn | Konuşmada bir tarafın tek seferde yazdığı mesaj. |
| Durumsuz | Stateless | İstekler arasında hiçbir bilginin saklanmaması. |
| ChatML | ChatML | Her mesajı im_start ve im_end özel token'larıyla çevreleyen sohbet biçimi. |

## Özet

::: tip Özet
- Sohbet modeli, rolleri belirgin çok turlu konuşmalarla eğitilmiş bir dil modelidir. Geniş kitlelerle 30 Kasım 2022'de ChatGPT ile buluştu.
- Konuşma, her biri bir role (system, user, assistant, araç) ve içeriğe sahip mesajların listesi olarak tutulur.
- Sohbet şablonu, bu listeyi modelin eğitimde gördüğü özel token'larla tek bir metne çevirir. Sondaki açık asistan başlığı modele sıranın kendisinde olduğunu söyler. Yanlış şablon sessizce kötü sonuç verir.
- Model durumsuzdur: iki istek arasında hiçbir şey hatırlamaz. Uygulama her turda bütün geçmişi yeniden gönderir; geçmiş uzadıkça maliyet artar ve eski turlar bağlamdan düşer.
- Sistem mesajı modelin rolünü, tonunu ve kapsamını belirler ama bir güvenlik sınırı değildir. İçine gizli bilgi koymayın.
- Sohbet modelini taban ve talimatlı modelden ayıran, önceki turlara dayanan soruları da anlayabilmesidir.
:::

## Kaynaklar

- [OpenAI (2022): Introducing ChatGPT](https://openai.com/index/chatgpt/)
- [Hugging Face Transformers belgeleri: Chat templates](https://huggingface.co/docs/transformers/main/en/chat_templating)
- [Meta: Llama 3.1 prompt biçimi ve özel token'lar](https://dev.meta.ai/llama/docs/model-cards-and-prompt-formats/llama3_1)
- [OpenAI API belgeleri: Conversation state](https://developers.openai.com/api/docs/guides/conversation-state)
- [Hugging Face: Qwen2.5-7B-Instruct tokenizer ayarları (sohbet şablonu)](https://huggingface.co/Qwen/Qwen2.5-7B-Instruct/blob/main/tokenizer_config.json)
