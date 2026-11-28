---
title: Taban modeller (Base Models)
description: Taban modelin tanımı ve model adlarında nasıl göründüğü, bir soruya neden cevap yerine devam yazdığı ve bunun Python'da basit bir sayımla gösterilmesi, aynı prompt'a taban modelin cevabı, taban modelle belge çerçevesi, az örnekli kalıp ve durdurma dizisiyle çalışmak, taban modellerin kullanım alanları ve güvenlik eğitimi almamış olmanın riskleri.
---

# Taban modeller (Base Models)

Ön eğitimini yeni bitirmiş bir LLM'e "Fotosentez nedir?" diye sorarsanız, cevap yerine "Klorofil nedir? Hücre solunumu nedir?" gibi yeni sorular alabilirsiniz. Model bozuk değildir. Size cevap vermesi hiç öğretilmemiştir; ona yalnızca metinleri sürdürmesi öğretilmiştir. Bu tür modele taban model (**base model**) denir. Bu sayfada taban modelin neden böyle davrandığını, onunla nasıl çalışılacağını ve ne işe yaradığını göreceksiniz.

::: info Bu konuda
- Taban model nedir, model adlarında nasıl anlaşılır?
- Taban model bir soruya neden cevap yerine devam yazar? (Python'da basit bir sayım)
- Aynı prompt'a taban modelin verdiği cevap
- Taban modelle çalışmak: belge çerçevesi, az örnekli kalıp ve durdurma dizisi
- Taban modeller ne işe yarar?
- Güvenlik eğitimi almamış bir modelin riskleri
:::

## Taban model nedir?

**Taban model**, yalnızca [ön eğitimden](./pretraining) geçmiş, yani çok büyük bir metin yığını üzerinde sonraki token'ı tahmin etmeyi öğrenmiş ama henüz talimat ya da sohbet eğitimi almamış modeldir. Model kartlarında "base model" ya da "pretrained model" diye geçer. Adı benzese de [Temel modeller](./foundation-models) konusunda gördüğünüz daha geniş kavramla karıştırılmamalı.

Hugging Face'in sohbet şablonları belgesi bu modelleri anlamanın anahtarını tek cümlede verir: ister sohbet için eğitilmiş olsun ister olmasın, bütün bu dil modelleri bir token dizisini **sürdürür**. Eğitim genellikle büyük bir metin derlemi üzerinde ön eğitimle başlar ve bu, bir "taban" model yaratır. Sohbet modelleri de bu taban modellerin üzerine ek eğitimle kurulur.

Model ailelerinin çoğu taban modeli ayrı bir sürüm olarak yayımlar. Adlardan ayırt etmek genellikle kolaydır:

| Taban model | Talimatla ayarlanmış sürüm | Aile ve tarih |
| --- | --- | --- |
| Llama-3.1-8B | Llama-3.1-8B-Instruct | Meta, Temmuz 2024 |
| Qwen2.5-7B | Qwen2.5-7B-Instruct | Alibaba Qwen ekibi, Eylül 2024 |

Ekin olmaması ya da "Base" eki genellikle taban modeli, "Instruct" ya da "Chat" eki talimatla ayarlanmış sürümü gösterir. Ama bu bir kural değil, bir alışkanlıktır; emin olmak için model kartını okuyun. Qwen2.5-7B'nin model kartı bu konuda açıktır: kart, modelin taban model olduğunu ve eğitim aşamasının "ön eğitim" olduğunu belirtir ve şunu ekler: "Taban dil modellerini sohbet için kullanmanızı önermiyoruz." Bunun yerine bu model üzerinde denetimli ince ayar (**SFT**), insan geri bildirimiyle pekiştirmeli öğrenme (**RLHF**) ya da sürdürülen ön eğitim gibi ek eğitimler yapılmasını önerir.

::: tip Akılda tutun
Taban model, yalnızca metni sürdürmeyi bilen ham modeldir. Model adında "Instruct" ya da "Chat" yoksa ve model kartı "base" ya da "pretrained" diyorsa, karşınızda bir asistan değil, bir metin tamamlayıcı vardır.
:::

## Taban model neden soruyu cevaplamaz?

Taban model, eğitimde gördüğü metinleri taklit eder. Peki web'de "Fotosentez nedir?" satırından sonra genellikle ne gelir? Bazen bir cevap. Ama çok sık olarak başka sorular da gelir: çalışma kağıtları, sınav soruları, forum başlıkları, "Sıkça sorulan sorular" listeleri.

Bunu küçük bir sayımla görelim. Aşağıdaki `web_metni`, bir taban modelin eğitimde göreceği türden iki sayfanın uydurma bir parçası: bir çalışma kağıdı ve bir sözlük. Kod, "nedir?" ile biten her satırdan sonra gelen satırın ilk kelimesini sayıyor.

```python
from collections import Counter

web_metni = """Biyoloji çalışma kağıdı
Soru: Fotosentez nedir?
Soru: Hücre nedir?
Soru: Klorofil nedir?
Soru: Mitoz nedir?
Biyoloji sözlüğü
Soru: Hücre nedir?
Cevap: Canlıların en küçük yapı birimidir.
Soru: Klorofil nedir?
Cevap: Bitkilere yeşil rengini veren maddedir."""

satirlar = web_metni.split("\n")
sonra_gelen = Counter()
for satir, sonraki in zip(satirlar, satirlar[1:]):
    if satir.endswith("nedir?"):
        sonra_gelen[sonraki.split()[0]] += 1     # sonraki satırın ilk kelimesi

toplam = sum(sonra_gelen.values())
for ilk_kelime, sayi in sonra_gelen.most_common():
    print(f"{ilk_kelime:8} {sayi}  ({sayi / toplam:.0%})")
```

```text
Soru:    3  (50%)
Cevap:   2  (33%)
Biyoloji 1  (17%)
```

`zip(satirlar, satirlar[1:])` her satırı bir sonrakiyle eşler. `Counter.most_common()` sayıları büyükten küçüğe sıralar. `{sayi / toplam:.0%}` oranı yüzde olarak, ondalıksız yazar.

Bu küçük metinde bir sorudan sonra gelen satırların yalnızca üçte biri cevap. Yarısı başka bir soru, geri kalanı da ilgisiz bir başlık. Bu metinle eğitilmiş bir taban model, "Fotosentez nedir?" satırını gördüğünde en olası devam olarak yeni bir soru yazar. Gerçek web'deki oranları bilmiyoruz ve bu sayılar yalnızca fikri gösteriyor, ama ilke aynıdır: taban model "kullanıcı benden ne istiyor?" diye düşünmez, "bu tür bir metin genellikle nasıl devam eder?" diye tahmin yürütür.

<LlmBaseContinuationDiagram />

### Aynı prompt, taban modelde

[Büyük dil modelleri](./large-language-models) konusunda aynı prompt'un üç tür modelde nasıl farklı cevaplandığını görmüştünüz. Taban modelin sütunu şöyleydi:

```text
Fotosentez nedir?
Klorofil nedir?
Hücre solunumu nedir?
Cevap anahtarı sayfa sonundadır.
```

Bu bir örnek çıktıdır, belirli bir modelin gerçek çıktısı değildir; ama taban modellerin tipik davranışını gösterir. Aynı prompt'a [talimatla ayarlanmış model](./instruction-tuned-models) tek cümlelik bir tanımla, [sohbet modeli](./chat-models) de tanımla ve ardından gelen soruları izleyerek cevap verir. Taban modelin cevabı yanlış değildir; yalnızca sizin sorduğunuz sorunun cevabı değildir.

::: warning Taban modelin tuhaf cevabı bir hata değildir
Bir taban modeli bir sohbet arayüzüne bağlayıp soru sorarsanız konuyla ilgisiz devamlar, soruyu tekrarlayan listeler ya da sonu gelmeyen metinler görebilirsiniz. Bu, modelin bozuk ya da zayıf olduğunu göstermez. Yanlış türde bir modeli yanlış işte kullanıyorsunuzdur. Asistan gibi davranmasını istediğiniz durumlarda modelin "Instruct" ya da "Chat" sürümünü kullanın.
:::

## Taban modelle çalışmak

Taban modelden yine de iş alabilirsiniz. Püf noktası, prompt'u bir soru olarak değil, **cevabın doğal olarak devam edeceği bir belgenin başı** olarak yazmaktır. ChatGPT'den önceki dönemde GPT-3 gibi modellerle çoğunlukla bu şekilde çalışılırdı.

### 1. Belge çerçevesi kurmak

"Fotosentez nedir?" yerine bir sözlük sayfasının başını yazın:

```text
Biyoloji sözlüğü

Fotosentez:
```

Bu metnin en doğal devamı bir tanımdır. Model artık bir soru listesi değil, bir sözlük maddesi sürdürdüğünü "görür".

### 2. Az örnekli kalıp

Daha güçlü bir yöntem, istediğiniz biçimi birkaç örnekle göstermektir. 2020'deki GPT-3 makalesi, modelin parametrelerine dokunmadan yalnızca prompt'a örnekler koyarak pek çok görevi yaptırabildiğini gösterdi. Aşağıdaki fonksiyon böyle bir prompt kuruyor: önce iki soru-cevap örneği, sonra sizin sorunuz ve boş bir "Cevap:" satırı.

```python
ornekler = [
    ("Hücre nedir?", "Canlıların en küçük yapı birimidir."),
    ("Klorofil nedir?", "Bitkilere yeşil rengini veren maddedir."),
]

def az_ornekli_prompt(soru):
    parcalar = ["Biyoloji sözlüğü"]
    for ornek_soru, ornek_cevap in ornekler:
        parcalar.append(f"Soru: {ornek_soru}\nCevap: {ornek_cevap}")
    parcalar.append(f"Soru: {soru}\nCevap:")      # cevap satırı boş bırakılır
    return "\n".join(parcalar)

print(az_ornekli_prompt("Fotosentez nedir?"))
```

```text
Biyoloji sözlüğü
Soru: Hücre nedir?
Cevap: Canlıların en küçük yapı birimidir.
Soru: Klorofil nedir?
Cevap: Bitkilere yeşil rengini veren maddedir.
Soru: Fotosentez nedir?
Cevap:
```

Prompt "Cevap:" ile bittiği için modelin önündeki en olası devam bir cevaptır. Örnekler aynı zamanda cevabın uzunluğunu ve tonunu da belirler: kısa, tek cümlelik bir tanım. Bu yöntemin ayrıntıları [Az örnekle öğrenme](./few-shot-learning) ve [Bağlam içi öğrenme](./in-context-learning) konularında.

### 3. Durdurma dizisi

Az örnekli kalıbın bir sorunu var: model cevabı yazdıktan sonra kalıbı sürdürmeye devam eder ve kendi kendine yeni sorular ve cevaplar uydurur. Taban model "işim bitti" demeyi bilmez. Bu yüzden üretimi bir **durdurma dizisiyle** (**stop sequence**) kesersiniz: belirli bir metin görüldüğü anda üretim durur.

Aşağıdaki kodda `ham_cikti`, bir taban modelin yukarıdaki prompt'a verebileceği türden uydurma bir devamdır. `durdur` fonksiyonu, çıktıyı ilk `"\nSoru:"` görüldüğü yerden keser. `\n` satır sonu karakteridir. Gerçek API'ler bu kesmeyi üretim sırasında kendileri yapar; burada yalnızca sonucu gösteriyoruz.

```python
ham_cikti = (
    " Bitkilerin ışık enerjisiyle besin üretmesidir.\n"
    "Soru: Mitoz nedir?\n"
    "Cevap: Bir hücrenin ikiye bölünmesidir.\n"
    "Soru: Enzim nedir?"
)

def durdur(metin, durdurma_dizisi="\nSoru:"):
    return metin.split(durdurma_dizisi)[0].strip()

print(repr(durdur(ham_cikti)))
```

```text
'Bitkilerin ışık enerjisiyle besin üretmesidir.'
```

`split` metni durdurma dizisinin geçtiği yerlerden böler, `[0]` ilk parçayı alır, `strip` baştaki ve sondaki boşlukları siler. `repr` sonucu tırnak içinde gösterir; böylece başta ya da sonda boşluk kalmadığını görebilirsiniz. Model "Mitoz" ve "Enzim" sorularını kendi kendine uydurmuştu; durdurma dizisi bunların kullanıcıya ulaşmasını engelledi. Ayrıntılar: [Durdurma dizileri](./stop-sequences).

Bazı taban modeller belge sonunu gösteren özel bir token da üretir. Meta'nın Llama 3.1 belgelerine göre `<|end_of_text|>` token'ı üretildiğinde model durur ve bu token'ı yalnızca taban modeller üretir. Talimatla ayarlanmış sürümler ise bir konuşma turunun bittiğini başka bir token'la bildirir; bu fark [Sohbet modelleri](./chat-models) konusunda.

::: tip Akılda tutun
Taban modele soru sormayın, belge başlatın. Cevabın doğal devam olacağı bir çerçeve kurun, biçimi birkaç örnekle gösterin ve üretimi bir durdurma dizisiyle kesin.
:::

## Taban modeller ne işe yarar?

Asistan olarak kullanılmadıklarına göre taban modeller neden ayrıca yayımlanır? Birkaç sebebi var.

- **İnce ayarın başlangıç noktasıdır.** Kendi talimat veri kümenizle, kendi biçiminizle ya da kendi alanınızda bir model eğitmek istiyorsanız, başkasının talimat ayarından geçmemiş temiz bir modelden başlamak isteyebilirsiniz. Qwen2.5-7B'nin model kartı da tam olarak bunu önerir. Bkz. [Talimat ayarı](./instruction-tuning) ve [Denetimli ince ayar](./supervised-fine-tuning).
- **Metin tamamlama işleri:** Bir belgenin, kodun ya da bir şablonun devamını yazmak taban modelin doğal işidir.
- **Sürdürülen ön eğitim:** Bir modele yeni bir alanın ya da dilin ham metnini öğretmek için genellikle taban modelden devam edilir. Bkz. [Sürdürülen ön eğitim](./continued-pretraining).
- **Araştırma ve değerlendirme:** Ön eğitimin modele ne kazandırdığını, talimat ayarının etkisinden ayrı olarak ölçmek için taban model gerekir. Ön eğitim sırasındaki ölçümler de taban model üzerinde yapılır. Bkz. [Model değerlendirme ve doğrulama](./model-evaluation).

::: warning Taban modelin ölçümlerini talimatlı modelle karşılaştırırken dikkat
Model kartları genellikle taban model ve talimatla ayarlanmış model için ayrı kıyaslama tabloları verir. Taban model çoğunlukla az örnekli prompt'larla, talimatlı model ise doğrudan talimatla ölçülür. İki tablodaki sayıları birbirine karıştırmayın; hangi sürümün, hangi prompt biçimiyle ölçüldüğüne bakın.
:::

## Taban modellerin riskleri

Taban model, eğitim metnindeki her şeyi taklit etmeyi öğrenmiştir: iyi yazılmış ansiklopedi maddelerini de, forumlardaki hakaretleri de. Talimatla ayarlanmış sürümlerde bu davranışlar ek eğitimle yumuşatılır. Llama 3.1'in model kartı, talimatlı sürümlerin denetimli ince ayar ve insan geri bildirimiyle pekiştirmeli öğrenmeden geçirildiğini ve bunun amacının modeli insanların yararlılık ve güvenlik tercihlerine uydurmak olduğunu söyler. Taban model bu aşamadan geçmemiştir.

::: danger Taban modeli doğrudan kullanıcılara açmayın
Taban model, zararlı bir isteği reddetmeyi öğrenmemiştir. Prompt saldırgan, yanıltıcı ya da tehlikeli bir metnin başına benziyorsa, model onu büyük bir istekle sürdürür. Bir taban modeli son kullanıcının doğrudan yazışabildiği bir ürüne koymayın. Taban modelle çalışıyorsanız çıktıyı bir filtreden geçirin ve modelin hangi metinleri sürdürebileceğini prompt tasarımıyla sınırlayın.
:::

::: danger Taban model eğitim verisini ezberden yazabilir
Ön eğitim verisinde sık tekrar eden metinler, örneğin lisanslı kod parçaları, popüler metinler ya da web'de dolaşan kişisel bilgiler, taban model tarafından neredeyse olduğu gibi yeniden üretilebilir. Taban modelin ürettiği uzun metinleri olduğu gibi yayımlamadan önce telif ve kişisel veri açısından kontrol edin. Eğitim verisinin bu açıdan nasıl temizlendiği [Veri kümesi filtreleme](./dataset-filtering) ve [Yinelenen verinin ayıklanması](./data-deduplication) konularında anlatılıyor.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Taban model | Base model | Yalnızca ön eğitimden geçmiş, metni sürdüren model. |
| Önceden eğitilmiş model | Pretrained model | Model kartlarında taban model için de kullanılan ad. |
| Metin tamamlama | Text completion | Verilen metnin devamını üretme işi. |
| Belge çerçevesi | Document framing | Prompt'u, cevabın doğal devam olacağı bir belgenin başı gibi yazmak. |
| Az örnekli prompt | Few-shot prompt | İstenen biçimi birkaç örnekle gösteren prompt. |
| Durdurma dizisi | Stop sequence | Görüldüğü anda üretimi durduran metin. |
| Denetimli ince ayar | Supervised fine-tuning (SFT) | Modelin örnek talimat ve cevaplarla ek eğitimi. |

## Özet

::: tip Özet
- Taban model yalnızca ön eğitimden geçmiş, talimat ya da sohbet eğitimi almamış modeldir. Bütün dil modelleri gibi bir token dizisini sürdürür.
- Model adında ek olmaması ya da "Base" eki genellikle taban modeli, "Instruct" ya da "Chat" eki talimatlı sürümü gösterir; emin olmak için model kartına bakın.
- Taban model bir soruya cevap yerine yeni sorular yazabilir, çünkü web'de sorulardan sonra sık sık başka sorular gelir. Bu bir hata değil, modelin doğasıdır.
- Taban modelle çalışırken belge çerçevesi kurun, biçimi az örnekli bir kalıpla gösterin ve üretimi bir durdurma dizisiyle kesin.
- Taban modeller ince ayarın ve sürdürülen ön eğitimin başlangıç noktası, metin tamamlama işlerinin aracı ve ön eğitimin ölçülmesinde bir referanstır.
- Taban model güvenlik eğitimi almamıştır ve eğitim verisini ezberden yazabilir; doğrudan son kullanıcıya açılmamalıdır.
:::

## Kaynaklar

- [Hugging Face Transformers belgeleri: Chat templates](https://huggingface.co/docs/transformers/main/en/chat_templating)
- [Hugging Face: Qwen2.5-7B model kartı](https://huggingface.co/Qwen/Qwen2.5-7B)
- [Meta: Llama 3.1 model kartı](https://github.com/meta-llama/llama-models/blob/main/models/llama3_1/MODEL_CARD.md)
- [Meta: Llama 3.1 prompt biçimi ve özel token'lar](https://dev.meta.ai/llama/docs/model-cards-and-prompt-formats/llama3_1)
- [Brown ve diğerleri (2020): Language Models are Few-Shot Learners (arXiv)](https://arxiv.org/abs/2005.14165)
