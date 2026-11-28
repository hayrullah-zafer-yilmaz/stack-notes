---
title: Denetimli ince ayar (SFT)
description: Denetimli öğrenme ve denetimli ince ayarın (SFT) tanımı, eğitim hattındaki yeri, sohbet biçimindeki SFT verisi, kayıp maskesiyle yalnızca cevap token'larının eğitilmesi, Python ile maske ve kayıp hesabı, InstructGPT ve Llama 3'te SFT, veri miktarı ve ayarlar, sık yapılan hatalar ve güvenlik riskleri.
---

# Denetimli ince ayar (SFT)

Sohbet ettiğiniz her asistan modelin hayatında bir "çıraklık dönemi" vardır: model, insanların ya da güçlü modellerin yazdığı örnek cevapları inceleyerek bir soruya nasıl cevap verileceğini öğrenir. Bu döneme denetimli ince ayar denir. Bu sayfada SFT verisinin nasıl göründüğünü, eğitimin ön eğitimden hangi küçük ama kritik noktada ayrıldığını ve sohbet modellerinin yapımında bu adımın yerini göreceksiniz.

::: info Bu konuda
- "Denetimli" ne demek? Ön eğitimden farkı
- SFT'nin tanımı ve eğitim hattındaki yeri
- Sohbet biçimindeki SFT verisi ve sohbet şablonu
- Kayıp maskesi: neden yalnızca cevap token'ları eğitilir?
- Python ile maske, etiketler ve kayıp hesabı
- InstructGPT ve Llama 3'te SFT
- Ne kadar veri, hangi ayarlar?
- Sık yapılan hatalar ve güvenlik riskleri
:::

## "Denetimli" ne demek?

Makine öğrenmesinde **denetimli öğrenme** (**supervised learning**), modelin girdi ve doğru çıktı çiftlerinden öğrenmesidir. Doğru çıktıyı birisi önceden belirlemiştir: bir e-postanın "spam" olup olmadığını işaretleyen bir insan ya da bir soruya örnek cevap yazan bir uzman. Bu doğru çıktılara **etiket** (**label**) denir. Denetimli öğrenme ve diğer öğrenme türleri ilerideki bir bölümde ayrıntılı anlatılacak.

[Ön eğitimde](./pretraining) de doğru cevaplar vardı, ama onları kimse yazmamıştı: her konumun doğru cevabı metindeki bir sonraki token'dı. Bu yüzden ön eğitime **öz denetimli** (**self-supervised**) denir. SFT'de ise doğru cevaplar, belirli bir amaçla hazırlanmış örneklerdir.

Bir benzetme: ön eğitim, bir öğrencinin kütüphanedeki bütün kitapları okumasıdır. Denetimli ince ayar ise öğretmenin ona çözülmüş örnek sorulardan oluşan bir defter vermesidir: "Böyle bir soru gelirse böyle cevap verilir."

## SFT nedir?

**Denetimli ince ayar** (**supervised fine-tuning**, kısaca **SFT**), önceden eğitilmiş bir modelin, girdi ve örnek çıktı çiftlerinden oluşan etiketli bir veriyle ince ayardan geçirilmesidir. LLM'ler için girdi genellikle bir prompt ya da bir sohbet geçmişi, çıktı ise modelin vermesi istenen cevaptır. İnsanların yazdığı bu örnek cevaplara **gösterim** (**demonstration**) da denir.

Eğitim hattında SFT, ön eğitimden ve varsa ara uyarlama aşamasından sonra gelir:

<LlmPretrainToSftPipelineDiagram />

[Talimat ayarı](./instruction-tuning) ile SFT arasındaki ilişkiyi bu bölümde şöyle ayırıyoruz: talimat ayarı, modele talimat izlemeyi öğretme **amacını** ve bunun için toplanan **veriyi** anlatır. SFT ise bu verinin modele öğretildiği **yöntemdir**. SFT yalnızca talimat izleme için kullanılmaz; bir modeli belirli bir biçimde JSON üretmeye, belirli bir üslupla yazmaya ya da araç çağırmaya alıştırmak için de kullanılır.

Eğitimin mekanizması ön eğitimle aynıdır. Model metindeki her konumda sonraki token'ı tahmin eder. **Kayıp** (**loss**), doğru token'a verilen olasılığın negatif logaritmasıdır: model doğru token'a yüksek olasılık verirse kayıp küçük, düşük olasılık verirse büyüktür. **Gradyan** (**gradient**), her parametrenin kaybı azaltmak için hangi yöne itilmesi gerektiğini söyler. Ayrıntılar ve bir Python örneği [Ön eğitim](./pretraining) konusunda.

SFT'yi ön eğitimden ayıran üç şey vardır:

| | Ön eğitim | SFT |
| --- | --- | --- |
| Veri | Trilyonlarca token, ham metin | Binlerden milyonlara örnek, prompt + cevap |
| Kayba giren token'lar | Metnin tamamı | Genellikle yalnızca cevap kısmı |
| Eğitim süresi | Haftalar, aylar | Saatler, günler; birkaç tur (**epoch**) |

İkinci satır SFT'nin en önemli teknik ayrıntısıdır ve sayfanın geri kalanının çoğu onunla ilgilidir.

::: tip Akılda tutun
SFT, modeli prompt ve örnek cevap çiftleriyle, ön eğitimdeki aynı sonraki token kaybıyla eğitmektir. Fark verinin ne olduğunda ve kaybın metnin hangi kısmında hesaplandığındadır.
:::

## SFT verisi: sohbet biçimi

Sohbet modelleri için SFT verisi genellikle sohbet biçiminde, her satırı bir örnek olan **JSON Lines** dosyalarında saklanır. Bir örnek, rolleri belli mesajların listesidir:

```text
{"messages": [{"role": "system", "content": "Kısa cevap ver."}, {"role": "user", "content": "Türkiye'nin başkenti neresi?"}, {"role": "assistant", "content": "Başkent Ankara."}]}
```

- `system`: modelin genel davranışını belirleyen mesaj. Her sohbette bulunmak zorunda değildir.
- `user`: kullanıcının mesajı.
- `assistant`: modelin vermesi istenen cevap. Eğitimin asıl hedefi budur.

Model mesaj listesini doğrudan okuyamaz; tek bir token dizisi bekler. Bu yüzden mesajlar, her modelin kendine özgü bir **sohbet şablonuyla** (**chat template**) özel işaretler kullanılarak tek bir metne çevrilir. Örneğin Qwen modellerinin şablonu her mesajı `<|im_start|>` ve `<|im_end|>` işaretleri arasına koyar. Sohbet şablonları [Sohbet modelleri](./chat-models) konusunda ayrıntılı anlatılır.

## Kayıp maskesi: yalnızca cevap eğitilir

Bir sohbet örneğini tek bir metne çevirdiğinizde, metnin büyük kısmı modelin yazmasını istemediğiniz şeylerdir: sistem talimatı ve kullanıcının sorusu. Model eğitim sırasında bu kısımları da okur, çünkü cevabı bunlara bakarak verecektir. Ama bu kısımlardaki token'ları **tahmin etmeyi öğrenmesine** gerek yoktur.

Bu yüzden SFT'de kayıp çoğunlukla yalnızca cevap token'ları üzerinden hesaplanır. Bunun için her token'a bir **kayıp maskesi** (**loss mask**) değeri verilir: 1 ise o token kayba girer, 0 ise girmez. Hugging Face'in TRL kütüphanesinin belgelerinde bu davranış şöyle anlatılır (Kasım 2026'daki 1.19 sürümü):

- Veri prompt-cevap biçimindeyse, kayıp varsayılan olarak yalnızca cevap kısmında hesaplanır (`completion_only_loss`).
- Veri sohbet biçimindeyse, kaybın yalnızca `assistant` mesajlarında hesaplanması için `assistant_only_loss=True` ayarı açıkça verilmelidir; varsayılan değeri `False`'tur.
- Kayba girmemesi gereken konumların etiketi `-100` yapılır. Eğitim kodu bu değeri "bu konumu atla" olarak yorumlar.

### Python ile maskeyi kuralım

Aşağıdaki kod, yukarıdaki JSON satırını okuyor ve oyuncak bir sohbet şablonuyla token'lara çeviriyor. Her mesaj bir rol işaretiyle (`<|user|>` gibi) başlıyor ve `<|end|>` işaretiyle bitiyor. Token'lara bölmek için yine basitçe boşlukları kullanıyoruz. Her token için bir maske değeri de üretiyoruz: yalnızca `assistant` mesajının içeriği ve onu bitiren `<|end|>` işareti 1 alıyor.

```python
import json

satir = ('{"messages": ['
         '{"role": "system", "content": "Kısa cevap ver."}, '
         '{"role": "user", "content": "Türkiye\'nin başkenti neresi?"}, '
         '{"role": "assistant", "content": "Başkent Ankara."}]}')

ornek = json.loads(satir)

tokenlar = []
maske = []
for mesaj in ornek["messages"]:
    ogrenilecek = mesaj["role"] == "assistant"
    tokenlar.append(f"<|{mesaj['role']}|>")             # rol işareti: her zaman 0
    maske.append(0)
    for parca in mesaj["content"].split() + ["<|end|>"]:
        tokenlar.append(parca)
        maske.append(1 if ogrenilecek else 0)

for token, m in zip(tokenlar, maske):
    print(f"{token:14} {m}")
print("kayba giren token:", sum(maske), "/", len(tokenlar))
```

```text
<|system|>     0
Kısa           0
cevap          0
ver.           0
<|end|>        0
<|user|>       0
Türkiye'nin    0
başkenti       0
neresi?        0
<|end|>        0
<|assistant|>  0
Başkent        1
Ankara.        1
<|end|>        1
kayba giren token: 3 / 14
```

`json.loads` JSON metnini bir Python sözlüğüne çevirir. Döngü her mesaj için önce rol işaretini, sonra içeriğin kelimelerini, en sonda bitiş işaretini listeye ekler. `ogrenilecek` değişkeni yalnızca `assistant` mesajında `True` olur. `f"{token:14}"` token'ı 14 karakterlik bir alana sola yaslayarak yazar, böylece maske değerleri alt alta hizalanır.

İki tasarım kararına dikkat edin:

- `<|assistant|>` işaretinin maskesi 0. Bu işareti çıkarım sırasında modele siz verirsiniz; modelin bu işaretten **sonra** ne yazacağını öğrenmesi gerekir.
- Cevabı bitiren `<|end|>` işaretinin maskesi 1. Model cevabın nerede bittiğini de öğrenmelidir. Bu işaret eğitilmezse model cevabını bitirdikten sonra durmak yerine yazmaya devam edebilir. TRL belgeleri de eğitimden sonra şablonun tur sonu işaretinin modelin durdurma işaretlerine eklendiğini belirtir. Bu konu [Durdurma dizileri](./stop-sequences) ile bağlantılıdır.

<LlmSftLossMaskDiagram />

### Etiketler ve kayıp

Gerçek eğitim kodu token'larla değil, her token'ın sözlükteki sıra numarası olan **kimlik numaralarıyla** (**token ID**) çalışır. Maskesi 0 olan konumların etiketi `-100` yapılır. Aşağıdaki kod, bir önceki bloğun `tokenlar` ve `maske` listeleriyle devam ediyor. Oyuncak bir sözlük kuruyor, etiketleri üretiyor ve her token için uydurma olasılıklarla kaybı iki yoldan hesaplıyor: bütün token'lar üzerinden ve yalnızca cevap token'ları üzerinden.

```python
import math
import random

rng = random.Random(42)
olasiliklar = [round(rng.uniform(0.05, 0.95), 2) for _ in tokenlar]   # uydurma tahminler

sozluk = {}
kimlikler = [sozluk.setdefault(t, len(sozluk)) for t in tokenlar]
etiketler = [k if m == 1 else -100 for k, m in zip(kimlikler, maske)]
print("kimlikler:", kimlikler)
print("etiketler:", etiketler)

kayiplar = [-math.log(p) for p in olasiliklar]
tum_ortalama = sum(kayiplar) / len(kayiplar)
maskeli_ortalama = sum(k for k, m in zip(kayiplar, maske) if m) / sum(maske)

print("cevap token'larının olasılıkları:", [p for p, m in zip(olasiliklar, maske) if m])
print(f"bütün token'lar üzerinden kayıp : {tum_ortalama:.3f}")
print(f"yalnızca cevap token'ları       : {maskeli_ortalama:.3f}")
```

```text
kimlikler: [0, 1, 2, 3, 4, 5, 6, 7, 8, 4, 9, 10, 11, 4]
etiketler: [-100, -100, -100, -100, -100, -100, -100, -100, -100, -100, -100, 10, 11, 4]
cevap token'larının olasılıkları: [0.5, 0.07, 0.23]
bütün token'lar üzerinden kayıp : 1.304
yalnızca cevap token'ları       : 1.607
```

`sozluk.setdefault(t, len(sozluk))` bir token'ı ilk gördüğünde ona sıradaki numarayı verir, tekrar gördüğünde aynı numarayı döndürür. Bu yüzden üç kez geçen `<|end|>` her seferinde 4 numarasını alıyor. Etiket listesinde yalnızca son üç konum gerçek numarasını koruyor: 10 ("Başkent"), 11 ("Ankara.") ve 4 (`<|end|>`). Geri kalan 11 konum `-100`.

Olasılıklar uydurmadır; gerçek modelde her konumda modelin doğru token'a verdiği olasılık kullanılır. Yine de sonuç öğreticidir: bütün token'lar üzerinden ortalama kayıp 1.304, yalnızca cevap token'ları üzerinden 1.607. İki sayı farklı şeyleri ölçer. Maskesiz kayıp, modelin sistem talimatını ve kullanıcının sorusunu ne kadar iyi tahmin ettiğini de hesaba katar. Bu kısımlar genellikle uzundur ve gradyanın büyük kısmını cevapla ilgisi olmayan işlere harcatır. Maskeli kayıp ise yalnızca bizi ilgilendiren şeyi ölçer: model doğru cevabı ne kadar iyi veriyor?

::: tip Akılda tutun
SFT'de model prompt'un tamamını okur ama kayıp yalnızca cevap token'larında hesaplanır. Cevabı bitiren işaret de kayba dahil edilmelidir, yoksa model durmayı öğrenmez.
:::

::: warning Maskeyi unutmak sessiz bir hatadır
Kayıp maskesi uygulanmazsa eğitim yine çalışır, kayıp yine düşer ve hiçbir hata mesajı görmezsiniz. Ama model kullanıcı sorularını ve sistem talimatlarını da yazmayı öğrenir. Sonuçta model kendi cevabının arkasından bir kullanıcı sorusu uydurabilir ya da sistem talimatını tekrar edebilir. Eğitime başlamadan önce birkaç örneğin maskesini yukarıdaki gibi yazdırıp kontrol edin. TRL kullanıyorsanız sohbet verisi için `assistant_only_loss` ayarının açık olup olmadığına bakın.
:::

## InstructGPT'de SFT

SFT'nin sohbet modellerindeki yerini en açık biçimde anlatan çalışma, OpenAI'dan Long Ouyang ve arkadaşlarının Mart 2022'de yayımladığı InstructGPT makalesidir. Makale, GPT-3'ü kullanıcı niyetine uyduran üç adımlı bir yöntem anlatır: önce denetimli ince ayar, sonra insanların cevapları sıralamasından bir ödül modeli eğitmek, en sonda da bu ödül modeline göre pekiştirmeli öğrenme. Bu sayfanın konusu ilk adımdır:

<LlmSftDemonstrationDiagram />

Makaleye göre SFT adımının ayrıntıları şöyledir:

- **Prompt'lar**: OpenAI API'sine gönderilmiş isteklerden ve etiketleyicilerin kendi yazdıklarından toplandı. SFT verisinde yaklaşık 13 bin eğitim prompt'u vardı.
- **Cevaplar**: Upwork ve ScaleAI üzerinden çalışan yaklaşık 40 kişilik bir etiketleyici ekibi, bu prompt'lara istenen davranışı gösteren örnek cevaplar yazdı.
- **Eğitim**: GPT-3 bu verilerle 16 tur eğitildi. Yazarlar, doğrulama kaybının ilk turdan sonra yükselmeye başladığını, yani modelin veriye aşırı uyduğunu gözlemledi. Buna rağmen daha fazla tur, ödül modelinin puanlarını ve insan tercihlerini iyileştirdi. Son model, doğrulama kaybına değil, ödül modelinin puanına bakılarak seçildi.
- **Model büyüklükleri**: 1.3 milyar, 6 milyar ve 175 milyar parametreli GPT-3 modelleri.

Üçüncü madde ilginç bir ders verir: SFT'de "kayıp düştü mü?" sorusu her zaman doğru soru değildir. Önemli olan, modelin cevaplarının insanlara ne kadar yararlı geldiğidir. Bu yüzden SFT'den sonra değerlendirme yalnızca kayba bakarak değil, gerçek cevaplar üzerinden yapılır. Ayrıntılar [Model değerlendirme ve doğrulama](./model-evaluation) konusunda.

Makalenin en çok alıntılanan sonucu, üç adımın hepsinden geçmiş 1.3 milyar parametreli InstructGPT'nin cevaplarının, insan değerlendirmesinde 175 milyar parametreli GPT-3'ün cevaplarına tercih edilmesidir. Yani yaklaşık 100 kat küçük bir model, doğru şekilde ince ayardan geçince daha yararlı bulundu. Bu sonuç yalnızca SFT'nin değil, üç adımın birlikte etkisidir. Ödül modeli ve pekiştirmeli öğrenme adımları, yani insan geri bildirimiyle pekiştirmeli öğrenme (**RLHF**), ileriki bir bölümde anlatılacak.

## Llama 3'te SFT

Meta'nın 2024'te yayımladığı Llama 3 raporu, SFT'nin günümüzde tek seferlik bir adım değil, tekrar eden bir döngünün parçası olduğunu gösterir. Rapora göre ön eğitimden sonraki eğitim altı turda yapıldı. Her turda bir denetimli ince ayar adımı, ret örneklemesi (**rejection sampling**) ve doğrudan tercih optimizasyonu (**DPO**) birlikte kullanıldı. Ret örneklemesi kabaca şudur: model aynı prompt'a birkaç cevap üretir, bu cevaplar arasından en iyileri seçilir ve bir sonraki turun SFT verisine eklenir. Böylece her tur, bir öncekinin en iyi cevaplarından öğrenir. DPO bir tercih hizalaması yöntemidir ve ileriki bir bölümde anlatılacak.

## Ne kadar veri, hangi ayarlar?

SFT için gereken veri, ön eğitimle karşılaştırıldığında çok küçüktür:

| Örnek | SFT verisi |
| --- | --- |
| InstructGPT (2022) | Yaklaşık 13 bin eğitim prompt'u ve insan yazımı cevapları |
| LIMA (2023) | Özenle seçilmiş 1.000 prompt-cevap çifti, 65 milyar parametreli LLaMa |

LIMA çalışmasında yazarlar, yalnızca 1.000 örnekle SFT'den geçirilen modelin cevaplarının, kontrollü bir insan değerlendirmesinde vakaların %43'ünde GPT-4'ünkilere eşit ya da onlardan daha iyi bulunduğunu bildirdi. Vardıkları sonuç, bilginin neredeyse tamamının ön eğitimde öğrenildiği ve iyi çıktıyı öğretmek için az ama kaliteli verinin yeterli olabileceğiydi. Pratik ders şudur: SFT'de veri miktarından çok veri kalitesi önemlidir. Tutarsız, hatalı ya da özensiz yazılmış bin örnek, özenle yazılmış yüz örnekten daha fazla zarar verebilir.

Ayarlar açısından SFT, ön eğitime göre daha temkinlidir. **Öğrenme oranı** (**learning rate**), yani her adımda parametrelerin ne kadar değiştirileceği, küçük tutulur. Böylece model ön eğitimde öğrendiklerini bozmadan yeni davranışı öğrenir. Kasım 2026 itibarıyla TRL'in 1.19 sürümündeki `SFTConfig` varsayılanları, fikir vermesi için: öğrenme oranı `2e-5` (0.00002), 3 tur ve en fazla 1024 token'lık örnek uzunluğu. Bunlar başlangıç noktasıdır; doğru değerler model büyüklüğüne ve veriye göre değişir.

Bu sayfada anlatılan SFT, modelin bütün parametrelerini günceller. Bunun yerine parametrelerin çoğunu dondurup yalnızca küçük ek parçalar eğiten LoRA gibi parametre verimli ince ayar (**PEFT**) yöntemleri de çok yaygındır; bunlar ileriki bir bölümde anlatılacak.

::: warning Eğitimdeki şablon ile kullanımdaki şablon aynı olmalı
Model, SFT sırasında belirli bir sohbet şablonunu görerek eğitilir: belirli rol işaretleri, belirli satır sonları, belirli bir bitiş işareti. Kullanırken farklı bir şablon verirseniz, örneğin işaretleri eksik ya da farklı yazarsanız, model eğitimde hiç görmediği bir metinle karşılaşır ve cevap kalitesi belirgin biçimde düşebilir. Eğitimde ve çıkarımda aynı sohbet şablonunu kullanın. Çoğu kütüphane bunu modelin kendi şablonu üzerinden otomatik yapar; kendi şablonunuzu yazıyorsanız iki tarafı karşılaştırın.
:::

::: warning SFT de unutturabilir
SFT verisi dar bir konudaysa ve eğitim uzun sürerse, model ön eğitimden ve önceki ayarlardan gelen genel yeteneklerinin bir kısmını kaybedebilir. InstructGPT makalesi de ince ayardan sonra bazı genel kıyaslama testlerinde görülen düşüşe "hizalama vergisi" (**alignment tax**) adını verir. SFT'den önce ve sonra genel testleri de çalıştırın. Unutmanın nedenleri ve azaltma yolları [Sürdürülen ön eğitim](./continued-pretraining) konusunda anlatılır.
:::

::: danger İnce ayar güvenlik davranışını bozabilir
Qi ve arkadaşlarının 2023'te yayımladığı çalışma, güvenlik için hizalanmış bir modelin ince ayarla ne kadar kolay bozulabildiğini gösterdi. Yazarlar GPT-3.5 Turbo'yu OpenAI'ın ince ayar API'si üzerinden yalnızca 10 kötü niyetli örnekle eğitti; maliyet 0.20 doların altındaydı. Ortaya çıkan model, neredeyse her zararlı talimata uymaya başladı. Daha da önemlisi, yazarlar tamamen zararsız ve yaygın veri kümeleriyle yapılan ince ayarın da güvenlik davranışını, daha az ölçüde de olsa, zayıflatabildiğini buldu. Bir modeli kendi verinizle SFT'den geçirdiyseniz, güvenlik davranışının korunduğunu varsaymayın; zararlı isteklerden oluşan bir test kümesiyle yeniden sınayın.
:::

::: danger SFT verisindeki kişisel bilgiler
SFT verisi çoğu zaman gerçek konuşmalardan, destek kayıtlarından ya da müşteri yazışmalarından derlenir. Bu örneklerdeki ad, telefon, adres ya da sipariş bilgileri modele ezberletilebilir ve başka bir kullanıcının sorusuna verilen cevapta ortaya çıkabilir. Eğitimden önce kişisel bilgileri ayıklayın ya da anonimleştirin. Ayrıntılı çerçeve [Sorumlu yapay zeka](../03-fundamentals/responsible-ai) konusundadır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Denetimli ince ayar | Supervised fine-tuning (SFT) | Önceden eğitilmiş bir modeli girdi ve örnek çıktı çiftleriyle ince ayardan geçirmek. |
| Denetimli öğrenme | Supervised learning | Modelin önceden belirlenmiş doğru çıktılardan öğrenmesi. |
| Öz denetimli öğrenme | Self-supervised learning | Doğru çıktının verinin kendisinden üretildiği öğrenme (ör. ön eğitim). |
| Gösterim | Demonstration | Bir prompt'a insanların yazdığı örnek cevap. |
| Sohbet şablonu | Chat template | Rolleri belli mesajları özel işaretlerle tek bir metne çeviren kalıp. |
| Kayıp maskesi | Loss mask | Hangi token'ların kayba girip hangilerinin girmeyeceğini gösteren 0/1 değerleri. |
| Token kimliği | Token ID | Bir token'ın sözlükteki sıra numarası. |
| Tur | Epoch | Eğitim verisinin tamamı üzerinden bir kez geçmek. |
| Öğrenme oranı | Learning rate | Her eğitim adımında parametrelerin ne kadar değiştirileceği. |
| Ret örneklemesi | Rejection sampling | Modelin birden çok cevabı arasından en iyilerini seçip eğitim verisine eklemek. |
| Hizalama vergisi | Alignment tax | İnce ayardan sonra bazı genel testlerde görülen başarı düşüşü. |
| Parametre verimli ince ayar | Parameter-efficient fine-tuning (PEFT) | Parametrelerin çoğunu dondurup küçük ek parçalar eğiten yöntemler (ör. LoRA). |

## Özet

::: tip Özet
- Denetimli öğrenme, önceden belirlenmiş doğru çıktılardan öğrenmektir. SFT, önceden eğitilmiş bir LLM'i prompt ve örnek cevap çiftleriyle bu şekilde ince ayardan geçirir.
- SFT, ön eğitimdeki aynı sonraki token kaybını kullanır. Farkı veride ve kaybın hesaplandığı yerdedir: kayıp genellikle yalnızca cevap token'larında hesaplanır.
- Sohbet verisi JSON Lines biçiminde, rolleri belli mesajlar olarak saklanır ve bir sohbet şablonuyla tek bir token dizisine çevrilir.
- Kayıp maskesi sistem ve kullanıcı token'larını dışarıda bırakır; bu konumların etiketi -100'dür. Cevabı bitiren işaret kayba dahil edilmelidir, yoksa model durmayı öğrenmez.
- InstructGPT'de SFT, yaklaşık 13 bin prompt ve yaklaşık 40 etiketleyicinin yazdığı cevaplarla yapıldı ve üç adımlı yöntemin ilk adımıydı. Llama 3'te SFT, ret örneklemesi ve DPO ile birlikte altı tur tekrarlandı.
- Veri kalitesi miktardan önemlidir: LIMA, 1.000 özenli örnekle güçlü sonuçlar bildirdi. Öğrenme oranı küçük tutulur ve eğitimde kullanılan sohbet şablonu çıkarımda da aynen kullanılmalıdır.
- SFT genel yetenekleri ve güvenlik davranışını zayıflatabilir; birkaç kötü niyetli örnek bile yetebilir. SFT'den sonra genel ve güvenlik testlerini yeniden çalıştırın, verideki kişisel bilgileri temizleyin.
:::

## Kaynaklar

- [Ouyang ve ark. (2022): Training language models to follow instructions with human feedback (InstructGPT)](https://arxiv.org/abs/2203.02155)
- [Hugging Face TRL belgeleri: SFT Trainer](https://huggingface.co/docs/trl/sft_trainer)
- [Zhou ve ark. (2023): LIMA: Less Is More for Alignment](https://arxiv.org/abs/2305.11206)
- [Llama Team, Meta (2024): The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)
- [Qi ve ark. (2023): Fine-tuning Aligned Language Models Compromises Safety, Even When Users Do Not Intend To!](https://arxiv.org/abs/2310.03693)
