---
title: Büyük dil modelleri (Large Language Models)
description: LLM'in ne olduğu, token ve parametre kavramları, sonraki token tahmini ve Python'da oyuncak bir model, ön eğitimden sohbet modeline uzanan eğitim aşamaları, çıkarım ve bağlam penceresi, LLM'lerin yapabildikleri, halüsinasyon ve bilgi kesim tarihi gibi sınırları, aynı prompt'a taban, talimatla ayarlanmış ve sohbet modelinin cevabı, kısa tarihçe ve bölümün haritası.
---

# Büyük dil modelleri (Large Language Models)

ChatGPT ile yazıştığınızda, bir kod editörü satırınızı tamamladığında ya da bir uygulama uzun bir belgeyi özetlediğinde, arka planda çoğu zaman aynı tür bir sistem çalışır: büyük dil modeli (**large language model**, kısaca **LLM**). Bu sayfa, bir LLM'in içine hiç bakmamış biri için yazıldı. LLM'in ne olduğunu, tek bir basit işi nasıl yaptığını, nasıl eğitildiğini, neleri iyi yapıp nerelerde yanıldığını göreceksiniz. Sayfanın sonunda da bu uzun bölümün haritası var.

::: info Bu konuda
- LLM nedir, "büyük" ve "dil modeli" ne demektir?
- Token, parametre ve "7B" gibi sayıların anlamı
- LLM'in tek işi: sonraki token'ı tahmin etmek (Python'da oyuncak bir model)
- Eğitimin aşamaları: ön eğitimden sohbet ve akıl yürütme modellerine
- Bir LLM nasıl kullanılır: çıkarım, prompt ve bağlam penceresi
- LLM'lerin yapabildikleri ve yapamadıkları: halüsinasyon, bilgi kesim tarihi, hesap hataları
- Aynı prompt'a taban, talimatla ayarlanmış ve sohbet modelinin verdiği cevaplar
- Kısa bir tarihçe ve bölümün haritası
:::

## LLM nedir?

Bir **dil modeli** (**language model**), metinler hakkında tek bir soruyu cevaplayan bir programdır: "Bu metnin devamında hangi parça gelir ve ne olasılıkla?" Telefonunuzun klavyesindeki kelime önerisi en basit dil modellerinden biridir. "Yarın görüşmek" yazdığınızda size "üzere" önerir, çünkü bu ikisini sık sık yan yana görmüştür.

Büyük dil modeli de aynı soruyu cevaplar. Farkı üç yerdedir:

- **Çok daha fazla metin görmüştür.** Bugünkü LLM'ler web sayfaları, kitaplar, makaleler ve kaynak kodu gibi kaynaklardan derlenmiş trilyonlarca token üzerinde eğitilir.
- **Çok daha fazla ayarlanabilir sayısı vardır.** Bu sayılara parametre denir ve büyük modellerde milyarlarcadır.
- **Bağlamı çok uzağa kadar izler.** Klavye önerisi son bir iki kelimeye bakar. Bir LLM, yüzlerce sayfalık bir metnin tamamına birden bakarak tahmin yapabilir.

Bu üç fark birleşince ortaya şaşırtıcı bir şey çıkar. Yalnızca "sırada ne gelir?" sorusunu çok iyi cevaplamak için eğitilmiş bir model, soru cevaplamayı, özetlemeyi, çeviri yapmayı ve kod yazmayı da öğrenmiş olur. Çünkü bu işlerin hepsi, eğitim metinlerinde "bir metnin devamı" olarak zaten vardır. Bir sözlük sayfasında sorunun ardından tanım gelir, bir çeviri sitesinde Türkçe cümlenin ardından İngilizcesi gelir.

### Token: modelin okuduğu parçalar

Bir LLM metni harf harf ya da kelime kelime değil, **token** adı verilen parçalar halinde okur. Türkçede "belirteç" sözcüğü de kullanılır, ama bu bölümde "token" diyeceğiz. Bir token bazen bütün bir kelime ("ev"), bazen bir kelimenin parçası ("gidiyor" + "lar"), bazen de bir noktalama işaretidir. Modelin tanıdığı bütün token'ların listesine **sözlük** (**vocabulary**) denir ve genellikle on binlerce ile birkaç yüz bin arasında token içerir.

OpenAI'ın kendi belgelerinde verdiği kaba kurala göre İngilizce metinde 1 token ortalama 4 karakter, yani kelimenin dörtte üçü kadardır. 100 token yaklaşık 75 İngilizce kelime eder. Türkçe gibi eklerin uzun zincirler kurduğu dillerde bir kelime çoğu zaman birden fazla token'a bölünür, bu yüzden aynı uzunluktaki bir Türkçe metin genellikle daha fazla token tutar. Metnin token'lara nasıl bölündüğünü [Tokenizasyon hattı](./tokenization-pipeline), sözlüğün büyüklüğünün neyi değiştirdiğini [Sözlük boyutu](./vocabulary-size) konusunda göreceksiniz.

### Parametre: modelin ayar düğmeleri

Bir LLM, içinde **yapay sinir ağı** (**neural network**) bulunan bir programdır. Sinir ağını, milyarlarca küçük ayar düğmesi olan dev bir ses mikseri gibi düşünebilirsiniz. Girdi olarak token'lar girer, düğmelerin konumuna göre hesaplanır ve çıktı olarak bir sonraki token için olasılıklar çıkar. Bu düğmelerin her birine **parametre** ya da **ağırlık** denir. Sinir ağlarının nasıl çalıştığı ilerideki bir bölümde ayrıntılı anlatılacak. Burada bilmeniz gereken, eğitimin bu düğmeleri ayarlamaktan ibaret olduğudur.

Model adlarındaki "7B", "70B" gibi ekler parametre sayısını söyler. "B" İngilizcedeki **billion**, yani milyar demektir. Llama 3.1 8B modelinde yaklaşık 8 milyar, Llama 3.1 405B modelinde yaklaşık 405 milyar parametre vardır. Her parametre bir sayıdır ve bellekte yer kaplar. Yaygın 16 bitlik biçimde her sayı 2 bayt tutar. Yani 8 milyar parametreli bir modeli yalnızca belleğe yüklemek için 8 × 2 = 16 GB yer gerekir. Parametrelerin nasıl sayıldığı [Model parametreleri](./model-parameters), dosyalarda nasıl saklandığı [Model ağırlıkları](./model-weights) konusunda anlatılıyor.

::: tip Akılda tutun
Bir LLM, çok büyük bir metin yığını üzerinde "sırada hangi token gelir?" sorusunu cevaplamak için eğitilmiş, milyarlarca parametreli bir sinir ağıdır. "7B", yaklaşık 7 milyar parametre demektir.
:::

## Tek iş: sonraki token'ı tahmin etmek

Bir LLM'e "Bugün hava çok" metnini verdiğinizde model bir cümle yazmaz. Yalnızca bir şey yapar: sözlüğündeki **her** token için "sıradaki token bu olabilir" olasılığını hesaplar. "güzel" için 0,42, "sıcak" için 0,27, "soğuk" için 0,15 gibi. Bütün olasılıkların toplamı 1'dir.

<LlmNextTokenBarsDiagram />

Bu dağılımdan bir token seçilir, örneğin "güzel". Seçilen token metnin sonuna eklenir ve model aynı işi "Bugün hava çok güzel" metniyle baştan yapar. Bu döngü, model metnin bittiğini gösteren özel bir token üretene ya da sizin koyduğunuz bir sınıra ulaşılana kadar sürer. Ekranda kelimelerin teker teker belirmesinin sebebi budur: model gerçekten de cevabı token token üretir.

Bu iki adımın her biri ayrı bir konudur:

- Olasılıkların nasıl hesaplandığı: [Sonraki token tahmini](./next-token-prediction), [Logit değerleri](./logits) ve [Softmax olasılıkları](./softmax).
- Üretilen token'ın metne eklenip döngünün sürmesi: [Özbağlanımlı modelleme](./autoregressive-modeling).
- Dağılımdan hangi token'ın seçileceği: [Örnekleme](./sampling), [Açgözlü kod çözme](./greedy-decoding) ve [Sıcaklık](./temperature).

### Python'da oyuncak bir dil modeli

Gerçek bir LLM'in milyarlarca parametresi var, ama fikri birkaç satırla görebiliriz. Aşağıdaki program dört cümlelik küçük bir metin derlemini okuyor. Her kelimeden sonra hangi kelimenin kaç kez geldiğini sayıyor ve bu sayıları olasılığa çeviriyor. Yalnızca bir önceki kelimeye bakan bu tür modele **bigram modeli** denir. Gerçek LLM'ler binlerce token geriye bakar ve sayım yerine sinir ağı kullanır; buradaki sayılar ve kelimeler yalnızca fikri göstermek içindir. Kodda her kelimeyi bir token gibi kullanıyoruz.

```python
from collections import Counter, defaultdict

derlem = [
    "ankara türkiye'nin başkentidir .",
    "istanbul türkiye'nin en kalabalık şehridir .",
    "istanbul boğazı ile ünlüdür .",
    "ankara kalesi ile ünlüdür .",
]

sayimlar = defaultdict(Counter)          # kelime → {sonraki kelime: kaç kez}
for cumle in derlem:
    kelimeler = cumle.split()
    for onceki, sonraki in zip(kelimeler, kelimeler[1:]):
        sayimlar[onceki][sonraki] += 1

def sonraki_olasiliklar(kelime):
    toplam = sum(sayimlar[kelime].values())
    return {aday: sayi / toplam for aday, sayi in sayimlar[kelime].items()}

print(sonraki_olasiliklar("istanbul"))
print(sonraki_olasiliklar("türkiye'nin"))
print(sonraki_olasiliklar("ile"))
```

```text
{"türkiye'nin": 0.5, 'boğazı': 0.5}
{'başkentidir': 0.5, 'en': 0.5}
{'ünlüdür': 1.0}
```

`zip(kelimeler, kelimeler[1:])` her kelimeyi kendisinden sonra gelen kelimeyle eşler: ("ankara", "türkiye'nin"), ("türkiye'nin", "başkentidir") gibi. `defaultdict(Counter)`, daha önce görülmemiş bir kelime için otomatik olarak boş bir sayaç açar. `sonraki_olasiliklar` her sayıyı toplama bölerek olasılığa çevirir.

Çıktıya bakın. Derlemde "istanbul" iki kez geçiyor; bir kez ardından "türkiye'nin", bir kez "boğazı" geliyor. Bu yüzden ikisine de 0,5 olasılık verildi. "ile" kelimesinden sonra ise derlemde her seferinde "ünlüdür" geldiği için olasılığı 1. Model "anlamaya" çalışmıyor; yalnızca gördüğü metnin istatistiğini çıkarıyor. Gerçek bir LLM de eğitimde temelde aynı şeyi yapar, ama bu istatistiği çok daha uzun bağlamlar ve çok daha zengin örüntüler için öğrenir.

::: warning "Yalnızca sonraki token'ı tahmin ediyor" demek "basit" demek değildir
Bu cümle LLM'leri küçümsemek için sık kullanılır, ama yanıltıcıdır. Bir romanın son sayfasındaki katilin adını doğru tahmin etmek için romanı anlamak gerekir. Çok büyük ve çeşitli bir metin yığınında sonraki token'ı iyi tahmin etmek de modeli dilbilgisini, olguları ve akıl yürütme kalıplarını içeriden temsil etmeye zorlar. Öte yandan bu, modelin dünyayı bir insan gibi anladığı anlamına da gelmez. Doğru olan, LLM'in yeteneklerini ve sınırlarını ayrı ayrı ölçmektir.
:::

::: tip Akılda tutun
Bir LLM her adımda yalnızca bir sonraki token için bir olasılık dağılımı üretir. Uzun bir cevap, bu tek adımın yüzlerce kez tekrarlanmasıyla oluşur.
:::

## Bir LLM nasıl eğitilir?

Bir LLM'in hayatı birkaç aşamadan geçer. Her aşama ayrı bir model türü üretir ve bu türler bu bölümün ilk grubunu oluşturur.

<LlmModelStagesDiagram />

### Ön eğitim: metnin devamını tahmin etmeyi öğrenmek

İlk ve en pahalı aşama **ön eğitim** (**pretraining**) aşamasıdır. Model rastgele parametrelerle başlar, yani başta hiçbir şey bilmez. Eğitim metninden bir parça alınır, modelden her konumda sonraki token'ı tahmin etmesi istenir ve tahmin gerçek token'la karşılaştırılır.

Tahminin ne kadar kötü olduğunu ölçen sayıya **kayıp** (**loss**) denir. Doğru token'a düşük olasılık verdiyse kayıp büyüktür. Ardından her parametrenin kaybı azaltmak için hangi yöne ve ne kadar oynatılması gerektiği hesaplanır; bu yön bilgisine **gradyan** (**gradient**) denir. Parametreler bu yönde çok az değiştirilir. Bunu, karanlıkta bir tepeden aşağı inmeye çalışan birinin her adımda ayağıyla eğimi yoklayıp en dik iniş yönüne küçük bir adım atmasına benzetebilirsiniz. Kayıp, gradyan ve eğitim adımları ilerideki bir bölümde ayrıntılı anlatılacak.

Bu adım milyonlarca kez tekrarlanır. Ölçeği bir örnekle görelim. Meta, Temmuz 2024'te yayımladığı Llama 3.1 ailesinin model kartında şu bilgileri veriyor:

| Bilgi | Değer | Ne anlama gelir? |
| --- | --- | --- |
| Model boyutları | 8B, 70B, 405B | 8, 70 ve 405 milyar parametre |
| Eğitim verisi | Yaklaşık 15 trilyon token | İngilizce oranıyla kabaca 11 trilyon kelime; 300 sayfalık bir kitabı 90 bin kelime sayarsak 100 milyondan fazla kitap |
| Toplam eğitim hesabı | 39,3 milyon H100 GPU saati | Tek bir GPU'yla binlerce yıl sürecek iş; binlerce GPU'ya bölünerek yapılır |
| Bağlam uzunluğu | 128K token | Model tek seferde yaklaşık 128 bin token'a bakabilir |
| Bilgi kesim tarihi | Aralık 2023 | Eğitim verisi bu tarihe kadar toplanmıştır |

Ön eğitimin sonunda elinizde bir **taban model** (**base model**) vardır. Taban model dili, pek çok olguyu ve metinlerin yapısını öğrenmiştir. Ama bir asistan gibi davranmaz; ona ne verirseniz verin, onu bir belgenin başı sayıp sürdürmeye çalışır. Ayrıntılar: [Ön eğitim](./pretraining), [Eğitim token'ları](./training-tokens), [Taban modeller](./base-models).

### Sonraki aşamalar: istenen işi yapmayı öğrenmek

Taban modelin üzerine daha küçük ama daha özenli eğitimler eklenir:

- **Talimat ayarı** (**instruction tuning**): Model, "Şunu çevir", "Şunu özetle" gibi talimatlar ve bunlara verilmiş örnek cevaplar üzerinde eğitilir. Böylece metni sürdürmek yerine istenen işi yapmayı öğrenir. Bkz. [Talimatla ayarlanmış modeller](./instruction-tuned-models) ve [Talimat ayarı](./instruction-tuning).
- **Tercih eğitimi**: İnsanların iki cevaptan hangisini daha iyi bulduğunu gösteren verilerle model daha yararlı ve daha güvenli cevaplara yönlendirilir. En bilinen yöntemi, insan geri bildirimiyle pekiştirmeli öğrenmedir (**RLHF**); ayrıntıları ilerideki bir bölümde gelecek.
- **Sohbet verisiyle eğitim**: Model, rollerin (kullanıcı, asistan) belirgin olduğu çok turlu konuşmalarla eğitilir. Bkz. [Sohbet modelleri](./chat-models).
- **Akıl yürütme eğitimi**: Matematik ve kod gibi cevabı doğrulanabilen problemlerde, model cevaptan önce uzun bir düşünce bölümü üretmeye ve bunu doğru cevaba ulaştıracak şekilde kullanmaya teşvik edilir. Bkz. [Akıl yürüten modeller](./reasoning-models).

Bu aşamaların gücünü gösteren çarpıcı bir sonuç, OpenAI'ın 2022'de yayımladığı InstructGPT makalesinden gelir. İnsan değerlendiriciler, talimat ve tercih eğitiminden geçmiş 1,3 milyar parametreli modelin cevaplarını, 100 kat büyük ama yalnızca ön eğitimden geçmiş 175 milyar parametreli GPT-3'ün cevaplarına tercih etti.

::: tip Akılda tutun
Ön eğitim bilgiyi ve dili kazandırır; sonraki aşamalar bu bilginin nasıl kullanılacağını öğretir. Bir modeli seçerken hangi aşamalardan geçtiğine bakın: taban model, talimatla ayarlanmış model ve sohbet modeli aynı soruya çok farklı davranır.
:::

## Bir LLM nasıl kullanılır?

Eğitilmiş bir modeli çalıştırıp ondan cevap almaya **çıkarım** (**inference**) denir. Bu sözcük, 3. bölümde gördüğünüz [mantıksal akıl yürütmedeki](../03-fundamentals/logical-reasoning) çıkarımla karıştırılmamalı. Orada çıkarım, kurallardan yeni sonuçlar türetmekti. LLM dünyasında ise yalnızca "modeli çalıştırmak" demektir.

Bir LLM'i iki temel yolla kullanırsınız:

- **API üzerinden:** Model, sağlayıcının sunucularında çalışır. Siz metninizi internet üzerinden gönderir, cevabı geri alırsınız. Ağırlıkları paylaşılmayan **kapalı ağırlıklı** modeller (GPT, Claude ve Gemini aileleri gibi) yalnızca bu yolla kullanılabilir. Bkz. [Kapalı ağırlıklı modeller](./closed-weight-models).
- **Kendi donanımınızda:** Ağırlık dosyaları indirilebilen **açık ağırlıklı** modelleri (Llama, Mistral, Qwen, Gemma gibi) kendi bilgisayarınızda ya da sunucunuzda çalıştırabilirsiniz. Bkz. [Açık ağırlıklı modeller](./open-weight-models).

Modele verdiğiniz metne **istem** (**prompt**) denir. Bu bölümde "prompt" diyeceğiz. Modelin tek seferde bakabildiği en fazla token sayısına **bağlam penceresi** (**context window**) ya da bağlam uzunluğu denir. Prompt'unuz ve modelin ürettiği cevap birlikte bu pencereye sığmak zorundadır. 128K token'lık bir pencere, yukarıdaki İngilizce kuralıyla yaklaşık 96 bin kelime eder; sayfa başına 300 kelime sayarsanız 300 sayfayı aşan bir kitap demektir. Ayrıntılar: [Bağlam uzunluğu](./context-length).

Çıkarım sırasında modelin nasıl davranacağını birkaç ayarla değiştirebilirsiniz. Sıcaklık (**temperature**) cevabın ne kadar rastgele olacağını, en fazla çıktı token'ı cevabın ne kadar uzayabileceğini, durdurma dizileri cevabın nerede kesileceğini belirler. Bu ayarlar bölümün üçüncü ve dördüncü gruplarında anlatılıyor.

::: danger Prompt'a yazdığınız her şey bir yere gider
API ile çalışan bir modele gönderdiğiniz metin, sağlayıcının sunucularına ulaşır. Müşteri verileri, sağlık bilgileri, parolalar ya da gizli şirket belgeleri prompt'a girdiği anda kuruluşunuzun dışına çıkmış olur. Hangi verinin saklandığı ve eğitimde kullanılıp kullanılmadığı sağlayıcıya ve sözleşmeye göre değişir. Gizli veriyle çalışmadan önce sağlayıcının veri politikasını okuyun, gerekiyorsa veriyi anonimleştirin ya da modeli kendi altyapınızda çalıştırın.
:::

::: tip Akılda tutun
Çıkarım, eğitilmiş modeli çalıştırmaktır. Bir LLM'e ne verirseniz verin, prompt'unuz ile modelin cevabı birlikte bağlam penceresine sığmak zorundadır.
:::

## LLM'ler neler yapabilir?

LLM'lerin en çok şaşırtan yanı, tek bir modelin çok farklı işleri yapabilmesidir. Eskiden çeviri için bir model, duygu analizi için başka bir model, özet için üçüncü bir model eğitilirdi. Bugün aynı LLM'e yalnızca prompt'u değiştirerek bu işlerin hepsini yaptırabilirsiniz.

| İş | Örnek prompt |
| --- | --- |
| Soru cevaplama | "Fotosentez nedir? İki cümleyle açıkla." |
| Özetleme | "Aşağıdaki toplantı notlarını beş maddeyle özetle." |
| Çeviri | "Bu e-postayı resmi bir dille İngilizceye çevir." |
| Sınıflandırma | "Bu yorum olumlu mu, olumsuz mu? Tek kelimeyle cevap ver." |
| Bilgi çıkarma | "Faturadaki tarih, tutar ve firma adını JSON olarak ver." |
| Kod yazma | "Bir listedeki tekrar eden öğeleri silen bir Python fonksiyonu yaz." |
| Araç kullanma | "Hava durumu fonksiyonunu çağırarak yarın İzmir'de yağmur yağıp yağmayacağını söyle." |

Bu esnekliğin bir kaynağı **bağlam içi öğrenmedir** (**in-context learning**). 2020'de yayımlanan GPT-3 makalesi, 175 milyar parametreli bir modelin hiçbir parametresi değiştirilmeden, yalnızca prompt'a birkaç örnek koyarak yeni işler yapabildiğini gösterdi. Makale bunu "görevler ve örnekler yalnızca metin aracılığıyla verilir" diye anlatır. Bkz. [Bağlam içi öğrenme](./in-context-learning) ve [Az örnekle öğrenme](./few-shot-learning).

Çıktıyı belirli bir biçime (örneğin bir JSON nesnesine) uydurmak da mümkündür; bu, LLM'i başka programlara bağlamanın yoludur. Bkz. [Yapılandırılmış çıktı](./structured-output). Bir LLM'in araçlar kullanarak bir görevi adım adım yürüttüğü sistemler ise 3. bölümdeki [Akıllı ajanlar](../03-fundamentals/intelligent-agents) konusunun sonunda anlatılıyor.

## LLM'ler neleri yapamaz?

LLM'lerin sınırlarını bilmek, yeteneklerini bilmek kadar önemlidir. Bu sınırların çoğu, modelin tek işinin "olası bir devam üretmek" olmasından doğar.

### Halüsinasyon: akıcı ama yanlış

Bir LLM'in gerçekte doğru olmayan bir bilgiyi kendinden emin ve akıcı bir dille üretmesine **halüsinasyon** (**hallucination**) denir. Var olmayan bir makaleye kaynak göstermek, yanlış bir doğum tarihi vermek ya da hiç olmamış bir mahkeme kararını anlatmak tipik örneklerdir.

Halüsinasyonun nereden geldiğini oyuncak modelimizle görebiliriz. Aşağıdaki kod, yukarıdaki programın devamıdır: aynı `sonraki_olasiliklar` fonksiyonunu kullanarak "istanbul" kelimesiyle başlayan dört cümle üretir. Her adımda olasılıklara göre rastgele bir kelime seçer ve nokta gelince durur. `random.Random(21)` ile sabit bir tohum (**seed**) verdik, böylece program her çalıştığında aynı çıktıyı alırsınız.

```python
import random

rng = random.Random(21)

def uret(baslangic, en_fazla=8):
    metin = [baslangic]
    while metin[-1] != "." and len(metin) < en_fazla:
        olasiliklar = sonraki_olasiliklar(metin[-1])
        adaylar = list(olasiliklar)
        agirliklar = list(olasiliklar.values())
        secilen = rng.choices(adaylar, weights=agirliklar)[0]   # olasılığa göre seç
        metin.append(secilen)
    return " ".join(metin)

for _ in range(4):
    print(uret("istanbul"))
```

```text
istanbul türkiye'nin en kalabalık şehridir .
istanbul boğazı ile ünlüdür .
istanbul türkiye'nin başkentidir .
istanbul boğazı ile ünlüdür .
```

`rng.choices(adaylar, weights=agirliklar)` listeden olasılıklarla orantılı rastgele bir öğe seçer. Üçüncü satıra bakın: "istanbul türkiye'nin başkentidir". Derlemde böyle bir cümle hiç yok ve cümle yanlış. Ama her adım tek tek bakıldığında "makul": "istanbul"dan sonra "türkiye'nin" gelebilir, "türkiye'nin"den sonra da "başkentidir" gelebilir. Model iki doğru cümlenin parçalarını dilbilgisi açısından kusursuz ama olgu olarak yanlış bir cümlede birleştirdi.

Gerçek LLM'ler çok daha uzun bağlamlara baktığı için bu kadar kaba bir hata yapmaz. Ama ilke aynıdır: model "doğru olanı" değil, "olası görüneni" üretir. 2025'te yayımlanan "Why Language Models Hallucinate" makalesi bir adım daha ileri gider. Yazarlara göre eğitim ve değerlendirme yöntemleri, belirsizliği kabul etmek yerine tahmin yürütmeyi ödüllendirir. Sınavda boş bırakılan soruya sıfır, yanlış cevaba da sıfır puan verilirse, öğrenci hiç bilmediği soruyu da sallar. Modeller de benzer bir baskıyla "bilmiyorum" demek yerine tahmin etmeyi öğrenir.

::: warning Akıcılık doğruluk değildir
Bir cevabın düzgün Türkçeyle, kendinden emin bir tonla ve hatta kaynak adıyla yazılmış olması onun doğru olduğunu göstermez. Halüsinasyon, en çok modelin az gördüğü konularda olur: az bilinen kişiler, yerel olaylar, kesin sayılar, kaynak künyeleri. Modelin verdiği her olguyu, özellikle de adları, tarihleri ve kaynakları, bağımsız bir kaynaktan doğrulayın.
:::

::: danger Kritik kararlarda doğrulanmamış LLM çıktısı kullanmayın
Tıbbi doz, hukuki süre, finansal tutar ya da güvenlik ayarı gibi konularda halüsinasyonun bedeli gerçek bir zarardır. Bu tür alanlarda LLM çıktısını bir uzmanın kontrol ettiği bir taslak olarak kullanın. Modelin cevabını mümkünse güvenilir belgelere dayandırın ve kullanıcıya kaynağını gösterin.
:::

### Bilgi kesim tarihi: model zamanda donmuştur

Eğitim verisi belirli bir tarihte toplanır. Model o tarihten sonra olan hiçbir şeyi bilmez; bu tarihe **bilgi kesim tarihi** (**knowledge cutoff**) denir. Llama 3.1'in bilgi kesim tarihi Aralık 2023, yayımlanma tarihi ise Temmuz 2024'tür. Yani model daha kullanıma çıktığı gün yedi aylık olaylardan habersizdir ve kullanıldığı her gün bu açık büyür. Bazı sağlayıcılar iki tarih verir: Anthropic'in model belgeleri, eğitim verisinin toplandığı geniş aralığı ("training data cutoff") ve modelin bilgisinin en sağlam olduğu tarihi ("reliable knowledge cutoff") ayrı ayrı listeler.

Model bugünün tarihini de kendiliğinden bilmez. Çoğu sohbet uygulaması tarihi ve gerekli güncel bilgileri prompt'a kendisi ekler. Güncel bilgi gerektiren uygulamalarda modele web araması ya da bir veritabanı gibi araçlar verilir.

::: warning "Model en son sürümü biliyor" varsayımı
Bir LLM'e bir kütüphanenin en yeni sürümünü, bir ürünün güncel fiyatını ya da bir yasanın son halini sorarsanız, size kesim tarihindeki bilgiyi bugünün bilgisi gibi sunabilir. Zamana bağlı her soruda modelin bilgi kesim tarihini kontrol edin ve güncel bilgiyi prompt'a kendiniz koyun.
:::

### Diğer sınırlar

- **Kesin hesap:** Model sayıları da token olarak görür ve aritmetiği metin örüntülerinden öğrenir. Uzun çarpmalar ya da çok adımlı hesaplarda hata yapabilir. Akıl yürüten modeller ve hesabı bir araca (örneğin bir hesap makinesine ya da Python'a) devretmek bu sorunu azaltır.
- **Bellek yokluğu:** Model iki istek arasında hiçbir şey hatırlamaz. Sohbet uygulamaları, konuşmanın geçmişini her seferinde modele yeniden gönderir. Bkz. [Sohbet modelleri](./chat-models).
- **Tutarsızlık:** Örnekleme rastgelelik içerdiği için aynı prompt'a farklı zamanlarda farklı cevaplar gelebilir. OpenAI da ChatGPT'yi tanıttığı Kasım 2022 yazısında modelin soruların ifade biçimine duyarlı olduğunu ve bazen akla yatkın görünen ama yanlış cevaplar verdiğini belirtmişti.
- **Önyargı:** Eğitim metinlerindeki önyargılar modelin cevaplarına da yansıyabilir. Bu konu 3. bölümdeki [Yapay zeka etiği](../03-fundamentals/ethics) ve [Sorumlu yapay zeka](../03-fundamentals/responsible-ai) konularında ele alınıyor.

::: tip Akılda tutun
Bir LLM doğruyu değil, olası olanı üretir. Olguları doğrulayın, güncel bilgiyi prompt'a kendiniz verin ve kesin hesapları araçlara bırakın.
:::

## Aynı prompt, üç farklı model

Bu bölümün ilk konuları, LLM'leri hangi eğitim aşamalarından geçtiklerine göre ayırır. Farkı görmenin en kolay yolu aynı prompt'u üç tür modele vermektir. Aşağıdaki çıktılar her türün tipik davranışını gösteren örneklerdir, belirli bir modelin gerçek çıktısı değildir.

<LlmSamePromptCompareDiagram />

| | [Taban model](./base-models) | [Talimatla ayarlanmış model](./instruction-tuned-models) | [Sohbet modeli](./chat-models) |
| --- | --- | --- | --- |
| "Fotosentez nedir?" prompt'una | Soruyu bir çalışma kağıdının ilk satırı sayar, ardından başka sorular sıralar. | Tek seferde kısa bir tanım verir. | Tanımı verir; "Daha basit anlatır mısın?" diye sorduğunuzda önceki cevaba dayanarak sadeleştirir. |
| Nasıl eğitildi? | Yalnızca ön eğitim | Ön eğitim + talimat ve cevap örnekleri | Ön eğitim + talimat ayarı + rolleri belirgin sohbet verisi |
| Ne zaman kullanılır? | Kendi ince ayarınıza başlangıç, metin tamamlama, araştırma | Tek seferlik işler: çeviri, özet, sınıflandırma | Asistanlar, çok turlu konuşmalar, araç kullanan uygulamalar |

Günümüzde bu çizgiler bulanıklaştı. Sağlayıcıların sunduğu "instruct" modellerin çoğu aynı zamanda sohbet şablonuyla eğitilmiş sohbet modelleridir. Akıl yürüten modeller de çoğunlukla sohbet modelidir; farkları, cevaptan önce uzun bir düşünce bölümü üretmeleridir. Bkz. [Akıl yürüten modeller](./reasoning-models).

::: tip Akılda tutun
Bir modelin ne yaptığını adındaki ek söyler: "base" metni sürdürür, "instruct" talimata uyar, "chat" konuşur. Bir LLM'e soru sorduğunuzda tuhaf bir devam alıyorsanız, büyük ihtimalle bir taban modelle konuşuyorsunuzdur.
:::

## Kısa bir tarihçe

LLM'ler 3. bölümde gördüğünüz [bağlantıcı yapay zeka](../03-fundamentals/connectionist-ai) geleneğinin, yani sinir ağlarının bugünkü en görünür ürünüdür. Dil modellerinin kendisi ise [istatistiksel yapay zekaya](../03-fundamentals/statistical-ai) dayanır: metindeki olasılıkları saymak, yukarıdaki oyuncak örnekte yaptığımız gibi, onlarca yıllık bir fikirdir. Değişen, ölçek ve mimaridir.

| Yıl | Gelişme |
| --- | --- |
| 2017 | Google araştırmacıları "Attention Is All You Need" makalesiyle **Transformer** mimarisini tanıttı. Bugünkü LLM'lerin neredeyse hepsi bu mimariye dayanır. |
| 2018 | OpenAI GPT-1'i, Google BERT'i yayımladı. Bkz. [GPT mimarisi](./gpt-architecture) ve [BERT mimarisi](./bert-architecture). |
| 2019 | GPT-2 geniş bir ilgi gördü. |
| 2020 | 175 milyar parametreli GPT-3, birkaç örnekle yeni işler yapabildiğini gösterdi. |
| Kasım 2022 | OpenAI, GPT-3.5 serisinden bir modelin üzerine kurulu ChatGPT'yi yayımladı. LLM'ler geniş kitlelerle tanıştı. |
| 2023 | GPT-4 yayımlandı. Açık ağırlıklı model aileleri hızla çoğaldı. |
| Temmuz 2024 | Meta, 405 milyar parametreye kadar çıkan açık ağırlıklı Llama 3.1 ailesini yayımladı. |
| Eylül 2024 | OpenAI, cevaptan önce uzun bir düşünce zinciri üreten ilk akıl yürütme modeli o1'i tanıttı. |
| Ocak 2025 | DeepSeek, 671 milyar parametreli açık ağırlıklı akıl yürütme modeli DeepSeek-R1'i yayımladı. |

Yapay zekanın daha geniş tarihi için 3. bölümdeki [Yapay zekanın tarihi](../03-fundamentals/history) konusuna bakabilirsiniz.

::: warning Model listeleri hızla eskir
Bu sayfada adı geçen modellerin çoğunun yeni sürümleri birkaç ay içinde çıkar. Bir model hakkında karar verirken her zaman sağlayıcının güncel model kartına ya da belgelerine bakın. Bu bölümdeki sayılar, yanlarında belirtilen sürüm ve tarih için geçerlidir.
:::

## Bölümün haritası

Bu bölüm uzun ve konular birbirine dayanıyor. Aşağıdaki tablo her grubun hangi soruyu cevapladığını ve okumaya nereden başlayacağınızı gösteriyor.

| Grup | Konular | Cevapladığı soru | Başlangıç noktası |
| --- | --- | --- | --- |
| LLM türleri | 10.1 – 10.10 | Hangi tür modeller var, aralarındaki fark ne? | [Temel modeller](./foundation-models) |
| Modelin anatomisi ve ölçek | 10.11 – 10.22 | Bir modelin içinde ne var, büyüdükçe ne değişir? | [Model mimarisi](./model-architecture) |
| Bağlam içi öğrenme | 10.23 – 10.27 | Model, parametreleri değişmeden yeni bir işi nasıl yapar? | [Bağlam içi öğrenme](./in-context-learning) |
| Metin üretimi ve örnekleme | 10.28 – 10.43 | Model sıradaki token'ı nasıl seçer? | [Sonraki token tahmini](./next-token-prediction) |
| Çıktı kontrolü ve hız | 10.44 – 10.48 | Çıktı bir biçime nasıl uydurulur, üretim nasıl hızlanır? | [Yapılandırılmış çıktı](./structured-output) |
| Mimariler ve model aileleri | 10.49 – 10.66 | GPT, BERT, LLaMA ve DeepSeek nasıl farklılaşır? | [GPT mimarisi](./gpt-architecture) |
| Ön eğitim ve ince ayar | 10.67 – 10.72 | Model hangi eğitim aşamalarından geçer? | [Ön eğitim](./pretraining) |
| Eğitim verisi | 10.73 – 10.78 | Eğitim metni nasıl toplanır ve temizlenir? | [Veri küratörlüğü](./data-curation) |
| Büyük ölçekte eğitim | 10.79 – 10.93 | Binlerce GPU'da eğitim nasıl yapılır ve sonuç nasıl ölçülür? | [Dağıtık eğitim](./distributed-training) |

LLM'leri yalnızca kullanmak istiyorsanız ilk beş gruba ağırlık verin. Bir modelin neden öyle davrandığını anlamak istiyorsanız anatomi ve üretim gruplarını birlikte okuyun. Eğitim grupları en teknik kısımdır ve önceki grupları bildiğinizi varsayar.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Büyük dil modeli | Large language model (LLM) | Çok büyük metin yığınlarında sonraki token'ı tahmin etmek için eğitilmiş, milyarlarca parametreli sinir ağı. |
| Dil modeli | Language model | Bir metnin devamı için olasılık veren model. |
| Token (belirteç) | Token | Modelin metni böldüğü parça: kelime, kelime parçası ya da işaret. |
| Sözlük | Vocabulary | Modelin tanıdığı bütün token'ların listesi. |
| Parametre / ağırlık | Parameter / weight | Eğitimde ayarlanan sayılar; modelin "ayar düğmeleri". |
| Sinir ağı | Neural network | Girdiyi çok sayıda parametreyle çıktıya dönüştüren hesaplama yapısı. |
| Ön eğitim | Pretraining | Modelin büyük bir metin yığınında sonraki token'ı tahmin etmeyi öğrendiği ilk eğitim aşaması. |
| Kayıp | Loss | Tahminin ne kadar kötü olduğunu ölçen sayı. |
| Gradyan | Gradient | Kaybı azaltmak için her parametrenin hangi yöne değişmesi gerektiğini gösteren bilgi. |
| Taban model | Base model | Yalnızca ön eğitimden geçmiş, metni sürdüren model. |
| Talimat ayarı | Instruction tuning | Modelin talimat ve cevap örnekleriyle eğitilmesi. |
| Çıkarım | Inference | Eğitilmiş modeli çalıştırıp çıktı almak. |
| İstem | Prompt | Modele verilen girdi metni. |
| Bağlam penceresi | Context window | Modelin tek seferde bakabildiği en fazla token sayısı. |
| Bağlam içi öğrenme | In-context learning | Parametreler değişmeden, prompt'taki örneklerle yeni bir işi yapabilme. |
| Halüsinasyon | Hallucination | Modelin doğru olmayan bir bilgiyi akıcı ve kendinden emin biçimde üretmesi. |
| Bilgi kesim tarihi | Knowledge cutoff | Eğitim verisinin toplandığı son tarih; model sonrasını bilmez. |
| Açık / kapalı ağırlıklı | Open-weight / closed-weight | Ağırlık dosyaları indirilebilen / yalnızca API ile kullanılabilen modeller. |

## Özet

::: tip Özet
- Bir LLM, çok büyük metin yığınlarında "sırada hangi token gelir?" sorusunu cevaplamak için eğitilmiş, milyarlarca parametreli bir sinir ağıdır. "7B" yaklaşık 7 milyar parametre demektir.
- Model metni token'lar halinde okur. İngilizcede 100 token yaklaşık 75 kelimedir; Türkçe metinler genellikle daha fazla token tutar.
- Her adımda model yalnızca sonraki token için bir olasılık dağılımı üretir. Seçilen token metne eklenir ve döngü sürer.
- Ön eğitim taban modeli üretir. Talimat ayarı, tercih eğitimi, sohbet verisi ve akıl yürütme eğitimi onu kullanışlı bir asistana dönüştürür.
- Modeli çalıştırmaya çıkarım denir. Prompt ile cevap birlikte bağlam penceresine sığmalıdır.
- LLM'ler tek bir modelle soru cevaplama, özet, çeviri, sınıflandırma ve kod yazma gibi pek çok işi yapabilir.
- Sınırları: halüsinasyon, bilgi kesim tarihi, kesin hesapta hatalar, iki istek arasında bellek yokluğu ve tutarsızlık. Olguları doğrulayın, güncel bilgiyi prompt'a verin.
- Aynı prompt'a taban model metni sürdürerek, talimatla ayarlanmış model işi yaparak, sohbet modeli de konuşmayı izleyerek cevap verir.
:::

## Kaynaklar

- [Wikipedia: Large language model](https://en.wikipedia.org/wiki/Large_language_model)
- [Brown ve diğerleri (2020): Language Models are Few-Shot Learners (arXiv)](https://arxiv.org/abs/2005.14165)
- [Ouyang ve diğerleri (2022): Training language models to follow instructions with human feedback (arXiv)](https://arxiv.org/abs/2203.02155)
- [Kalai ve diğerleri (2025): Why Language Models Hallucinate (arXiv)](https://arxiv.org/abs/2509.04664)
- [Meta: Llama 3.1 model kartı](https://github.com/meta-llama/llama-models/blob/main/models/llama3_1/MODEL_CARD.md)
- [OpenAI Yardım Merkezi: What are tokens and how to count them?](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them)
