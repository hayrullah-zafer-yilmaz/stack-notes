---
title: Durdurma dizileri (Stop Sequences)
description: Bir LLM'in üretimi durdurduğu üç yol, durdurma dizisinin tanımı ve API'lerdeki adları ve sınırları, az örnekli prompt'ta kullanım, dizinin birden fazla token'a bölünmesi, akışta bekletme, OpenAI, Anthropic ve Gemini'deki bitiş nedenleri, sık yapılan hatalar ve güvenlik notu.
---

# Durdurma dizileri (Stop Sequences)

Durdurma dizisi (**stop sequence**), model ürettiği metinde belirli bir yazıya rastladığında üretimi o noktada kesen bir ayardır. Örneğin `"\nSoru:"` dizisini verirseniz, model yeni bir satırda "Soru:" yazmaya başladığı anda durur. Bu sayfada modelin ne zaman durduğunu, durdurma dizilerinin token sınırlarıyla nasıl çakıştığını, akış halindeki bir cevapta nasıl yakalandığını ve API'lerin bunu size nasıl bildirdiğini göreceksiniz.

::: info Bu konuda
- Bir LLM ne zaman durur? Üç yol
- Durdurma dizisi nedir; API'lerdeki adları ve sınırları
- Örnek: az örnekli bir prompt'ta "Soru:" ile durmak
- Dizi birden fazla token'a bölündüğünde
- Akışta bekletme: kullanıcıya erken gönderilmemesi gereken parçalar
- Bitiş nedenleri: stop, stop_sequence, STOP
- Sık yapılan hatalar ve güvenlik notu
:::

## Bir LLM ne zaman durur?

Bir LLM metni token token üretir. Token, modelin metni böldüğü parçadır (Türkçe kaynaklarda "belirteç"); bir kelime, bir kelimenin parçası ya da bir noktalama işareti olabilir. Model her adımda bir token üretir, onu metne ekler ve bir sonrakine geçer. Bu döngü [Özbağlanımlı modelleme](./autoregressive-modeling) konusunda anlatılır. Döngü üç yoldan biriyle biter:

1. **Model kendisi durur.** Modelin sözlüğünde, "metin burada bitti" anlamına gelen özel token'lar vardır. Bunlara dizi sonu token'ı (**end-of-sequence token**, EOS) denir. Örneğin GPT-2'de `<|endoftext|>`, Llama 3 sohbet şablonunda `<|eot_id|>` bu işi görür. Model bu token'ı ürettiğinde sunucu üretimi bitirir; token'ın kendisi genellikle kullanıcıya gösterilmez.
2. **Bir durdurma dizisine rastlanır.** Sizin verdiğiniz bir yazı, üretilen metinde ortaya çıkar. Bu sayfanın konusu budur.
3. **Uzunluk sınırına gelinir.** Üretilen token sayısı sizin belirlediğiniz üst sınıra ulaşır. Bu [En fazla çıktı token'ı](./max-output-tokens) konusunda anlatılır.

Sohbet modelleri cevaplarını bitirmeyi eğitim sırasında öğrenmiştir; çoğu zaman 1. yol yeter. Durdurma dizileri, modelin kendi kendine durmadığı ya da sizin daha erken durmasını istediğiniz durumlar içindir.

## Durdurma dizisi nedir?

Durdurma dizisi, bir ya da birkaç metin parçasından oluşan bir listedir. Sunucu, model token ürettikçe metni bu listeyle karşılaştırır. Listedeki bir parça metinde ortaya çıktığı anda üretim kesilir. Başlıca araçlarda adlar ve sınırlar şöyledir (Kasım 2026 itibarıyla, resmi belgelere göre):

| Araç | Parametre | Sınır ve davranış |
| --- | --- | --- |
| OpenAI Chat Completions | `stop` | En fazla 4 dizi. Dönen metin durdurma dizisini içermez. Belgeye göre o3 ve o4-mini akıl yürüten modellerinde desteklenmez. |
| OpenAI Responses API | yok | Başvuru belgesinde `stop` parametresi bulunmaz. |
| Anthropic Messages API | `stop_sequences` | Dizi listesi. Eşleşince `stop_reason` "stop_sequence" olur ve hangi dizinin eşleştiği `stop_sequence` alanında döner. |
| Google Gemini API | `stopSequences` | En fazla 5 dizi. Belgeye göre ilk eşleşmede durur; dizi cevaba dahil edilmez. |
| Hugging Face transformers | `stop_strings` | Bir metin ya da metin listesi. |
| Ollama | `stop` | Modelfile'da birden fazla `stop` satırı yazılabilir. |

Durdurma dizisinin kendisi genellikle cevaba eklenmez. OpenAI ve Gemini belgeleri bunu açıkça söyler. Bu çoğu zaman istenen davranıştır: `"\nSoru:"` ile durduğunuzda cevabın sonunda yarım bir "Soru:" görmek istemezsiniz.

::: tip Akılda tutun
Durdurma dizisi bir metin eşleşmesidir: sunucu, üretilen metinde verdiğiniz yazıyı görünce üretimi keser ve o yazıyı cevaptan çıkarır.
:::

## Örnek: az örnekli prompt'ta durmak

Durdurma dizilerinin klasik kullanım yeri, kalıp izleyen prompt'lardır. [Az örnekle öğrenme](./few-shot-learning) konusunda göreceğiniz gibi, modele birkaç soru-cevap örneği verip yeni bir soru sorabilirsiniz:

```text
Soru: Türkiye'nin başkenti neresidir?
Cevap: Ankara
Soru: 2 + 2 kaç eder?
Cevap:
```

Sohbet için eğitilmemiş bir [taban model](./base-models) bu metni "devam ettirir". `" 4"` yazar, ama orada durmaz. Kalıp ona bir sonraki satırın "Soru:" ile başladığını öğretmiştir; yeni bir soru uydurur, ona da cevap verir ve böyle sürüp gider. `stop=["\nSoru:"]` vermek, modeli tam ihtiyacınız olan yerde, ilk cevabın sonunda durdurur.

Aynı fikir başka kalıplarda da işe yarar: bir diyalog yazdırırken karşı tarafın satırı başladığında (`"\nKullanıcı:"`) durmak, tek paragraflık bir cevap için boş satırda (`"\n\n"`) durmak ya da bir listeyi belli bir işarette ("###") kesmek.

## Dizi birden fazla token'a bölündüğünde

Durdurma dizisi bir metindir, model ise token üretir. İkisinin sınırları çoğu zaman çakışmaz. `"\nSoru:"` dizisi modelin sözlüğünde tek bir token değildir; model onu örneğin `"\n"`, `"So"`, `"ru"` ve `":"` diye dört parçada üretebilir. Gerçek bir tokenizer'ın nasıl böldüğü modele göre değişir; buradaki bölünme örnek amaçlıdır.

<LlmStopSequenceStreamDiagram />

Bu yüzden token'ları tek tek durdurma dizisiyle karşılaştırmak işe yaramaz. Birleşen metne bakmak gerekir:

```python
model_ciktisi = [" 4", "\n", "So", "ru", ":", " En", " uzun", " nehir", "?", "\n"]
durdurma = "\nSoru:"

print([t for t in model_ciktisi if t == durdurma])  # → []

metin = ""
for token in model_ciktisi:
    metin += token
    if durdurma in metin:
        metin = metin[:metin.index(durdurma)]
        break
print(repr(metin))  # → ' 4'
```

`model_ciktisi`, bir modelin üretebileceği token'ları taklit eden bir listedir. İlk `print`, token'ları tek tek karşılaştırır: hiçbir token `"\nSoru:"` dizisine eşit olmadığı için boş liste döner. Bu yöntemle durdurma dizisi hiç yakalanmaz.

Döngü ise her token'ı metne ekler ve dizinin birleşmiş metinde geçip geçmediğine bakar. `":"` eklendiğinde metin `" 4\nSoru:"` olur ve dizi bulunur. `metin.index(durdurma)` dizinin başladığı yeri verir; metin oradan kesilir ve geriye yalnızca `" 4"` kalır. `repr` metni tırnaklarla yazdırır, böylece baştaki boşluğu görebilirsiniz. Döngü `break` ile biter; gerçek bir sunucuda bu, modelin bir sonraki token'ı hiç üretmemesi demektir.

::: tip Akılda tutun
Durdurma dizisi token'larla değil, birleşmiş metinle karşılaştırılır. Dizi, birden fazla token'a yayılarak ortaya çıkabilir.
:::

## Akışta bekletme

Sohbet uygulamaları cevabı akış (**streaming**) halinde gösterir: her token üretildiği anda kullanıcıya gönderilir. Bu, durdurma dizileriyle bir çatışma yaratır. Yukarıdaki örnekte `"\n"` token'ı geldiğinde, bunun `"\nSoru:"` dizisinin başlangıcı mı yoksa sıradan bir satır sonu mu olduğu henüz bilinmez. Sunucu onu hemen gönderirse ve dizi sonra tamamlanırsa, kullanıcı gönderilmemesi gereken bir parçayı görmüş olur.

Çözüm, durdurma dizisinin başlangıcı olabilecek son parçayı **bekletmektir**. Aşağıdaki üreteç fonksiyon (**generator**), `yield` ile her seferinde kullanıcıya gönderilecek bir parça verir:

```python
def akis(tokenlar, durdurmalar):
    metin, gonderilen = "", 0
    for token in tokenlar:
        metin += token
        for d in durdurmalar:
            if d in metin:
                kesim = metin.index(d)
                if kesim > gonderilen:
                    yield metin[gonderilen:kesim]
                return
        bekletilen = 0
        for d in durdurmalar:
            for k in range(min(len(d) - 1, len(metin)), 0, -1):
                if metin.endswith(d[:k]):
                    bekletilen = max(bekletilen, k)
                    break
        guvenli = len(metin) - bekletilen
        if guvenli > gonderilen:
            yield metin[gonderilen:guvenli]
            gonderilen = guvenli
    if len(metin) > gonderilen:
        yield metin[gonderilen:]

model_ciktisi = [" 4", "\n", "So", "ru", ":", " En", " uzun", " nehir", "?", "\n"]
print(list(akis(model_ciktisi, ["\nSoru:"])))  # → [' 4']

baska_cikti = [" Sonuç", " 4", "\n", "Sonra", " kontrol", " ettim", "."]
print(list(akis(baska_cikti, ["\nSoru:"])))
# → [' Sonuç', ' 4', '\nSonra', ' kontrol', ' ettim', '.']
```

Fonksiyon iki sayı tutar: `metin` o ana kadar üretilen her şeyi, `gonderilen` ise kullanıcıya şimdiye kadar gönderilen karakter sayısını. Her token'dan sonra üç şey olur:

- Durdurma dizisi metinde tamamlandıysa, dizinin başlangıcına kadar olan gönderilmemiş kısım gönderilir ve fonksiyon biter.
- Tamamlanmadıysa, metnin sonunun bir durdurma dizisinin **başlangıcına** benzeyip benzemediğine bakılır. `metin.endswith(d[:k])`, metnin dizinin ilk k karakteriyle bitip bitmediğini sorar. En uzun eşleşme kadar karakter bekletilir.
- Geri kalan, yani kesinlikle güvenli olan kısım gönderilir.

İlk çağrıda `" 4"` hemen gönderilir. `"\n"` geldiğinde metin, dizinin ilk karakteriyle bittiği için bekletilir. `"So"` ve `"ru"` gelince bekletilen kısım `"\nSoru"`ya uzar. `":"` gelince dizi tamamlanır ve hiçbiri gönderilmez. Kullanıcı yalnızca `" 4"` görür.

İkinci çağrıda da `"\n"` bekletilir. Ama sonra `"Sonra"` gelir; metin artık `"\nSonra"` ile biter ve bu, `"\nSoru:"` dizisinin bir başlangıcı değildir. Bekletilen `"\n"`, `"Sonra"` ile birlikte tek parça olarak gönderilir. Çıktıdaki `'\nSonra'` parçası bu birleşmeyi gösterir. Kullanıcı hiçbir şey kaybetmez; yalnızca bir satır sonu bir token gecikmeyle gelir.

## Bitiş nedeni

API'ler, üretimin neden bittiğini cevapta ayrı bir alanla bildirir. Bu alanı okumak, cevabın tamam mı yoksa kesik mi olduğunu anlamanın tek güvenilir yoludur. Kasım 2026 itibarıyla belgelerdeki değerler şunlardır:

| Durum | OpenAI Chat Completions `finish_reason` | Anthropic `stop_reason` | Gemini `finishReason` |
| --- | --- | --- | --- |
| Model kendisi bitirdi | `stop` | `end_turn` | `STOP` |
| Durdurma dizisine rastlandı | `stop` | `stop_sequence` | `STOP` |
| Uzunluk sınırına gelindi | `length` | `max_tokens` | `MAX_TOKENS` |

Başka değerler de vardır. OpenAI'da model bir araç çağırdığında `tool_calls`, içerik filtresi devreye girdiğinde `content_filter` döner. Anthropic'te `tool_use`, `pause_turn`, `refusal` ve bağlam penceresi dolduğunda `model_context_window_exceeded` değerleri bulunur. Gemini'de `SAFETY`, `RECITATION` ve `BLOCKLIST` gibi güvenlik ve içerik nedenleri listelenir.

Tablonun ikinci satırına dikkat edin. OpenAI belgesine göre `finish_reason`, model doğal bir duruş noktasına geldiğinde **ya da** verilen bir durdurma dizisine rastladığında aynı değeri, "stop" değerini alır. Gemini'de de ikisi `STOP` olarak görünür. Bu API'lerde yalnızca bitiş nedenine bakarak hangisinin olduğunu ayırt edemezsiniz. Anthropic ise ikisini ayırır ve eşleşen diziyi de `stop_sequence` alanında verir.

::: warning "stop" her zaman "tam cevap" demek değildir
Durdurma dizisi kullandığınızda `finish_reason: "stop"`, cevabın modelin istediği yerde değil, sizin dizinizin göründüğü yerde bittiğini de gösterebilir. Dizi, cevabın ortasında doğal olarak geçtiyse cevap yarım kalmıştır ve API bunu "stop" olarak bildirir. Cevabın beklediğiniz biçimde bittiğini ayrıca kontrol edin.
:::

## Sık yapılan hatalar

::: warning Cevapta doğal olarak geçebilecek bir dizi seçmek
`"\n\n"` ile durmak tek paragraflık cevaplar için güzel çalışır, ama model iki paragraf yazmak isterse ilk paragrafta kesilir. Kod bloklarını açan üç ters tırnak işaretiyle durmak, model bir kod bloğu açtığı anda cevabı bitirir. Durdurma dizisi olarak, cevabın içinde **hiç** geçmeyecek ve yalnızca istemediğiniz devamın başında görünecek bir yazı seçin. Az örnekli prompt'larda bunun en güvenli yolu, kalıbın her örneğini aynı benzersiz etiketle (`"\nSoru:"`, "###") başlatmaktır.
:::

::: warning Dizinin hiç görünmemesi
Model durdurma dizinizi hiç üretmezse üretim, model kendi kendine durana ya da uzunluk sınırına gelene kadar sürer. Taban modellerde bu çoğu zaman sınıra kadar gitmek demektir. Durdurma dizisi kullanırken her zaman makul bir [çıktı sınırı](./max-output-tokens) da verin ve bitiş nedeninin "length" olup olmadığına bakın.
:::

::: warning Küçük farklar eşleşmeyi bozar
Durdurma dizisi metinle birebir karşılaştırılır. `"\nSoru:"` dizisi, modelin `"\nsoru:"` ya da `"\n Soru:"` yazdığı durumu yakalamaz. Modelin hangi biçimi üreteceğinden emin değilseniz birkaç çeşidi birlikte verin; ama OpenAI'da 4, Gemini'de 5 dizi sınırını aşmayın.
:::

::: danger Durdurma dizisi bir güvenlik sınırı değildir
Bir sohbet uygulamasında modelin "Sistem:" ya da "Kullanıcı:" diye başlayan sahte satırlar üretmesini durdurma dizisiyle engellemeye çalışabilirsiniz. Bu, sıradan kullanımda işe yarar; ama kötü niyetli bir kullanıcı ya da modelin okuduğu bir belgedeki gizli talimat, modeli aynı şeyi küçük bir farkla ("Sistem :" ya da başka bir dilde) yazmaya yönlendirebilir. Birebir eşleşmeye dayanan bir kural bu farkları yakalamaz. Rol ayrımını ve izinleri, modelin çıktısını süzmeye değil, uygulamanızın kendi mantığına dayandırın.
:::

::: tip Akılda tutun
Durdurma dizisini, cevapta hiç geçmeyecek benzersiz bir etiket olarak seçin, yanına bir çıktı sınırı koyun ve her cevapta bitiş nedenini okuyun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Durdurma dizisi | stop sequence | Üretilen metinde görülünce üretimi kesen yazı. |
| Dizi sonu token'ı | end-of-sequence (EOS) token | Modelin metnin bittiğini bildirdiği özel token. |
| Bitiş nedeni | finish reason, stop reason | API'nin üretimin neden bittiğini bildirdiği alan. |
| Akış | streaming | Cevabın üretildikçe parça parça gönderilmesi. |
| Üreteç fonksiyon | generator | `yield` ile değerleri birer birer veren Python fonksiyonu. |
| Taban model | base model | Talimat ayarı yapılmamış, metni yalnızca devam ettiren model. |

## Özet

::: tip Özet
- Bir LLM üç yoldan biriyle durur: dizi sonu token'ı üretir, bir durdurma dizisine rastlanır ya da uzunluk sınırına gelinir.
- Durdurma dizisi bir metin eşleşmesidir. OpenAI Chat Completions'ta en fazla 4, Gemini'de en fazla 5 dizi verilir; ikisinde de dizi cevaba eklenmez.
- Bir dizi birden fazla token'a bölünebilir; bu yüzden token'lar değil, birleşmiş metin karşılaştırılır.
- Akışta, durdurma dizisinin başlangıcı olabilecek son parça dizi kesinleşene kadar bekletilir.
- OpenAI ve Gemini, doğal duruşu ve durdurma dizisini aynı değerle ("stop", `STOP`) bildirir; Anthropic `end_turn` ile `stop_sequence`'i ayırır.
- Cevapta doğal olarak geçebilecek diziler cevabı yarıda keser. Durdurma dizileri bir güvenlik önlemi olarak kullanılmamalıdır.
:::

## Kaynaklar

- [OpenAI API başvurusu: Create chat completion (stop, finish_reason)](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create)
- [Anthropic belgeleri: Handling stop reasons](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons)
- [Anthropic API başvurusu: Messages (stop_sequences)](https://platform.claude.com/docs/en/api/messages)
- [Google AI for Developers: Gemini API, Generating content](https://ai.google.dev/api/generate-content)
- [Hugging Face belgeleri: Generation (stop_strings)](https://huggingface.co/docs/transformers/main/en/main_classes/text_generation)
- [Ollama belgeleri: Modelfile parametreleri](https://github.com/ollama/ollama/blob/main/docs/modelfile.mdx)
