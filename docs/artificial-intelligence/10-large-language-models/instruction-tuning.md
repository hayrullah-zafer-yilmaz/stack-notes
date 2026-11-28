---
title: Talimat ayarı (Instruction Tuning)
description: Taban modelin talimat izlememe sorunu, talimat ayarının tanımı ve eğitim hattındaki yeri, talimat verisinin kaynakları, FLAN çalışması ve şablonlarla veri üretimi, görülmemiş görevlerde değerlendirme, ölçeğin etkisi, Flan-PaLM ve Flan-T5, görev karışımının dengelenmesi, veri biçimi, Python örnekleri ve sık yapılan hatalar.
---

# Talimat ayarı (Instruction Tuning)

Ön eğitimden çıkan bir taban modele "Bu yorumu özetle" yazdığınızda, model çoğu zaman özet yazmaz; metni sürdürür, belki de altına başka bir talimat ekler. Talimat ayarı, modeli "talimat ve ona verilmiş iyi bir cevap" örnekleriyle eğiterek bu davranışı değiştirir: model artık metni sürdürmek yerine istenen işi yapar. Bu sayfada talimat ayarının nasıl ortaya çıktığını, verisinin nereden geldiğini ve ne kadar kazandırdığını yayımlanmış sonuçlarla göreceksiniz.

::: info Bu konuda
- Taban model neden talimat izlemez?
- Talimat ayarının tanımı ve eğitim hattındaki yeri
- Talimat verisinin üç kaynağı
- FLAN (2021): şablonlar, görev kümeleri ve görülmemiş görevlerde sınama
- Python ile bir veri kümesini talimat örneklerine dönüştürmek
- Ölçeğin etkisi, Flan-PaLM ve Flan-T5
- Görev karışımını dengelemek ve veri biçimi
- Talimat ayarı neyi öğretir, neyi öğretmez?
:::

## Sorun: taban model talimat izlemez

Ön eğitimde model tek bir şey öğrenir: bir metnin devamında büyük ihtimalle ne gelir? Ayrıntılar [Ön eğitim](./pretraining) konusunda. Bu yüzden bir taban modele verdiğiniz her prompt, model için bir "talimat" değil, sürdürülecek bir metnin başlangıcıdır.

Bir taban modele şunu verdiğinizi düşünün:

```text
Aşağıdaki cümleyi İngilizceye çevir:
Yarın sabah toplantı var.
```

İnternette bu tür satırlar çoğu zaman bir ders kitabında ya da alıştırma sayfasında geçer. Taban model, böyle bir sayfayı sürdürüyormuş gibi "Bugün hava çok güzel." diye yeni bir alıştırma cümlesi ekleyebilir. Model çeviriyi biliyor olabilir; yalnızca sizin ondan çeviri istediğinizi "anlamıyordur". Bu davranış [Taban modeller](./base-models) konusunda ayrıntılı anlatılır.

Taban modelden yine de iş almanın bir yolu vardır: prompt'a birkaç çözülmüş örnek koymak. Buna [az örnekle öğrenme](./few-shot-learning) denir ve GPT-3 bu yolla birçok görevi yapabildiğini göstermişti. Ama her prompt'a örnek eklemek zahmetlidir ve sonuç örneklerin nasıl seçildiğine çok bağlıdır. Talimat ayarı bu ihtiyacı ortadan kaldırmayı hedefler: model, hiç örnek görmeden yalnızca talimatı okuyup işi yapabilmelidir. Buna [örneksiz öğrenme](./zero-shot-learning) (**zero-shot**) denir.

## Talimat ayarı nedir?

**İnce ayar** (**fine-tuning**), hazır bir modeli daha küçük ve amaca özel bir veriyle bir süre daha eğitmektir. Eğitimin mekanizması ön eğitimle aynıdır: model bir tahmin yapar, **kayıp** (**loss**) ile ne kadar yanıldığı ölçülür ve parametreler **gradyan** (**gradient**) yönünde biraz düzeltilir. Değişen, verinin ne olduğudur.

**Talimat ayarı** (**instruction tuning**), modelin, doğal dille yazılmış talimatlar ve bu talimatlara verilmiş doğru cevaplardan oluşan, çok sayıda farklı görevi kapsayan bir karışımla ince ayardan geçirilmesidir. Bir eğitim örneği şöyle görünür:

| Talimat | Cevap |
| --- | --- |
| Aşağıdaki cümleyi İngilizceye çevir: Yarın sabah toplantı var. | There is a meeting tomorrow morning. |
| Bu yorum olumlu mu, olumsuz mu? "Kargo üç gün gecikti." | Olumsuz |
| "Fotosentez" kavramını bir ilkokul öğrencisine iki cümleyle anlat. | Bitkiler güneş ışığını kullanarak kendi besinlerini üretir. Bu sırada havaya oksijen verirler. |

Model binlerce böyle örnek gördükten sonra genel bir kalıp öğrenir: "Bir talimat geldiğinde metni sürdürme, talimatın istediği cevabı ver." En önemli beklenti, bu kalıbın eğitimde hiç görülmemiş görevlere de genellemesidir.

Eğitim hattında talimat ayarı, ön eğitimden (ve varsa ara uyarlama aşamasından) sonra gelir:

<LlmPretrainToSftPipelineDiagram />

Talimat ayarı ile [denetimli ince ayar](./supervised-fine-tuning) (**SFT**) çok yakın kavramlardır ve çoğu zaman birbirinin yerine kullanılır. Bu bölümde şöyle ayırıyoruz: talimat ayarı, modele **ne** öğretildiğini (talimat izlemeyi) ve bunun için kullanılan **veriyi** anlatır. Denetimli ince ayar ise bu verinin modele **nasıl** öğretildiğini, yani eğitim yöntemini anlatır. Talimat ayarı neredeyse her zaman SFT yöntemiyle yapılır.

::: tip Akılda tutun
Talimat ayarı, modeli birçok farklı görevden "talimat ve doğru cevap" örnekleriyle eğitmektir. Amaç tek bir görevi öğretmek değil, "talimatı oku ve yap" davranışını öğretmektir.
:::

## Talimat verisi nereden gelir?

Talimat ayarı verisinin üç ana kaynağı vardır:

1. **Var olan etiketli veri kümeleri.** Duygu analizi, çeviri, soru cevaplama gibi görevler için yıllardır hazırlanmış binlerce veri kümesi vardır. Bunlar şablonlarla talimat biçimine çevrilir. FLAN bu yolu izledi.
2. **İnsanların yazdığı örnekler.** Etiketleyiciler, gerçek kullanıcıların sorabileceği prompt'lara örnek cevaplar yazar. OpenAI'ın InstructGPT çalışması bu yolu izledi. Ayrıntılar [Denetimli ince ayar](./supervised-fine-tuning) konusunda.
3. **Başka bir modelle üretilmiş örnekler.** Güçlü bir model talimat ve cevap üretir, bunlar filtrelenip eğitimde kullanılır. Bu yol ucuzdur ama üretilen verinin kalitesi ve hakları dikkatle denetlenmelidir.

Pratikte modern talimat ayarı veri kümeleri bu üç kaynağın karışımıdır.

## FLAN: talimat ayarının ilk büyük ölçekli denemesi

Talimat ayarını adıyla tanıtan çalışma, Google araştırmacılarından Jason Wei ve arkadaşlarının 2021'de yayımladığı "Finetuned Language Models Are Zero-Shot Learners" (İnce ayarlı dil modelleri örneksiz öğrenendir) makalesidir. Makalede ortaya çıkan modelin adı **FLAN**'dır (**Finetuned Language Net**).

### Düzen

- **Başlangıç modeli**: LaMDA-PT adlı, 137 milyar parametreli bir taban model. Makaleye göre bu model web belgeleri, diyalog verisi ve Wikipedia'dan oluşan 2.49 trilyon token ile ön eğitimden geçmişti.
- **Veri**: Herkese açık 62 metin veri kümesi, 12 görev kümesinde (**task cluster**) toplandı. Kümelere örnek: doğal dil çıkarımı, okuduğunu anlama, kapalı kitap soru cevaplama, çeviri, sağduyu, duygu analizi, yeniden ifade, özetleme.
- **Şablonlar**: Her veri kümesi için elle on farklı şablon yazıldı. Bunların en fazla üçü görevi "ters çevirdi". Örneğin bir duygu analizi veri kümesinde, "Bu yorum olumlu mu?" diye sormak yerine "Olumlu bir film yorumu yaz" diye istedi.

Şablonların işi, aynı etiketli örneği farklı biçimlerde sorarak modelin tek bir kalıba alışmasını önlemektir:

<LlmInstructionTuningTemplatesDiagram />

### Python ile şablonlardan talimat örneği üretmek

Aynı fikri küçük bir duygu analizi veri kümesiyle deneyelim. Kodda iki etiketli örnek ve üç şablon var. Üçüncü şablon görevi ters çeviriyor: etiketten metin üretmeyi istiyor. Her örnek için rastgele iki şablon seçilip **JSON Lines** biçiminde, yani her satırda bir JSON nesnesi olacak şekilde yazdırılıyor. JSON Lines, talimat verilerinin en yaygın saklama biçimidir.

```python
import json
import random

veri = [
    {"metin": "Yemekler soğuk geldi, bir daha sipariş vermem.", "etiket": "olumsuz"},
    {"metin": "Kurye çok kibardı, paket sıcacıktı.", "etiket": "olumlu"},
]

sablonlar = [
    ("Şu yorumun duygusu olumlu mu, olumsuz mu?\n{metin}", "{etiket}"),
    ("{metin}\nBu yorumu yazan kişi memnun mu? Cevap: olumlu ya da olumsuz.", "{etiket}"),
    ("Bir restoran için {etiket} bir yorum yazın.", "{metin}"),      # ters çevrilmiş
]

rng = random.Random(3)
for ornek in veri:
    for talimat, cevap in rng.sample(sablonlar, 2):                 # her örneğe iki şablon
        satir = {"talimat": talimat.format(**ornek), "cevap": cevap.format(**ornek)}
        print(json.dumps(satir, ensure_ascii=False))
```

```text
{"talimat": "Şu yorumun duygusu olumlu mu, olumsuz mu?\nYemekler soğuk geldi, bir daha sipariş vermem.", "cevap": "olumsuz"}
{"talimat": "Bir restoran için olumsuz bir yorum yazın.", "cevap": "Yemekler soğuk geldi, bir daha sipariş vermem."}
{"talimat": "Kurye çok kibardı, paket sıcacıktı.\nBu yorumu yazan kişi memnun mu? Cevap: olumlu ya da olumsuz.", "cevap": "olumlu"}
{"talimat": "Bir restoran için olumlu bir yorum yazın.", "cevap": "Kurye çok kibardı, paket sıcacıktı."}
```

`talimat.format(**ornek)` şablondaki `{metin}` ve `{etiket}` yer tutucularını örneğin değerleriyle doldurur. `rng.sample(sablonlar, 2)` üç şablondan ikisini rastgele ama tekrarlanabilir biçimde seçer (`random.Random(3)` her çalıştırmada aynı seçimi yapar). `json.dumps(..., ensure_ascii=False)` Türkçe karakterleri kaçış dizisine çevirmeden yazar. `\n` ise talimatın içindeki satır sonudur.

İki etiketli örnekten dört talimat örneği çıktı. İkinci ve dördüncü satır ters çevrilmiş şablondan geliyor: aynı veri, model için "yorumu sınıflandır" yerine "verilen duyguda yorum yaz" görevine dönüştü. Bir etiketli örnek, şablonlar sayesinde farklı soruların cevabı olarak birçok kez kullanılabiliyor.

::: tip Akılda tutun
Var olan bir etiketli veri kümesi, birkaç şablonla talimat verisine çevrilebilir. Şablonları çeşitlendirmek, hatta görevi ters çevirmek, modelin tek bir soru kalıbını ezberlemesini önler.
:::

### Değerlendirme: görülmemiş görevler

FLAN'ın asıl iddiası, modelin eğitimde **hiç görmediği** görevlerde iyi olmasıdır. Bunu ölçmek için makale dikkatli bir düzen kurdu: her seferinde bir görev kümesi tamamen dışarıda bırakıldı, model kalan kümelerle talimat ayarından geçti ve sonra dışarıda bırakılan kümede sınandı. Her değerlendirme kümesi için ayrı bir model eğitildi.

<LlmInstructionTuningHeldOutDiagram />

Makale bir ayrıntıya daha dikkat eder: doğal dil çıkarımı (NLI) sınanırken, ona çok benzeyen yeniden ifade (**paraphrase**) kümesi de eğitimden çıkarıldı. Aksi halde model "görmediği" görevi aslında çok benzer bir görevden öğrenmiş olurdu. **Doğal dil çıkarımı**, iki cümle arasındaki ilişkiyi bulma görevidir: ikinci cümle birincisinden çıkar mı, onunla çelişir mi, yoksa ikisi bağımsız mı?

### Sonuçlar

Makaleye göre FLAN, değerlendirilen 25 veri kümesinin 20'sinde 175 milyar parametreli GPT-3'ün örneksiz sonucunu geçti. Bazı veri kümelerinde GPT-3'ün az örnekli sonucunu da geçti. Yani FLAN, prompt'ta hiç örnek görmeden, örnek verilmiş GPT-3'ten daha iyi çalışabildi.

Makalenin ablasyon deneyleri, yani bileşenleri tek tek çıkarıp etkisini ölçen deneyleri, kazancın üç kaynağını öne çıkardı: talimat ayarında kullanılan veri kümesi sayısı, model büyüklüğü ve talimatların doğal dille yazılmış olması.

## Ölçek önemlidir

FLAN makalesinin en dikkat çekici bulgularından biri ölçekle ilgilidir. Yazarlar talimat ayarını 422 milyon, 2 milyar, 8 milyar, 68 milyar ve 137 milyar parametreli modellerde denedi. Sonuç iki yönlüydü:

- Yaklaşık 100 milyar parametre ölçeğindeki iki modelde talimat ayarı, görülmemiş görevlerde başarıyı belirgin biçimde artırdı.
- 8 milyar parametre ve daha küçük modellerde ise talimat ayarı görülmemiş görevlerdeki başarıyı **düşürdü**.

Yani 2021'deki bu deneyde talimat ayarının görülmemiş görevlere genelleme kazancı, ancak yeterince büyük modellerde ortaya çıktı. Bu bulgu, o tarihteki veri ve yöntemle yapılmış tek bir deneyin sonucudur. Sonraki çalışmalar daha büyük ve daha çeşitli veriyle küçük modellerde de büyük kazançlar bildirdi.

Bunlardan en bilineni, Chung ve arkadaşlarının 2022'de yayımladığı "Scaling Instruction-Finetuned Language Models" çalışmasıdır. Makaleye göre:

- 540 milyar parametreli PaLM, 1.8 bin görevle talimat ayarından geçirildi ve **Flan-PaLM** adını aldı. Flan-PaLM, değerlendirilen testlerde temel PaLM'i ortalama %9.4 geçti.
- Flan-PaLM 540B, birçok konuyu kapsayan çoktan seçmeli bir bilgi testi olan MMLU'da, beş örnekli prompt ile %75.2 aldı; bu o tarihte en yüksek sonuçtu.
- Talimat verisine, cevaba adım adım nasıl varıldığını gösteren **düşünce zinciri** (**chain-of-thought**) örnekleri de eklendi.
- Yazarlar T5 modellerinin talimat ayarlı sürümlerini **Flan-T5** adıyla herkese açık yayımladı. Makaleye göre Flan-T5 modelleri, az örnekli kullanımda kendilerinden çok daha büyük olan PaLM 62B'yi bile geçti.

Kıyaslama testleri ve nasıl yorumlanmaları gerektiği [Model değerlendirme ve doğrulama](./model-evaluation) konusunda anlatılır.

::: tip Akılda tutun
Talimat ayarının kazancı modelin büyüklüğüne ve görev çeşitliliğine bağlıdır. Ne kadar çok ve çeşitli görev kullanılırsa, modelin görmediği görevlere genellemesi o kadar iyi olur.
:::

## Görev karışımını dengelemek

Talimat ayarı verisi birçok veri kümesinin karışımıdır ve bu veri kümelerinin boyutları çok farklıdır. Bir çeviri veri kümesi yarım milyon örnek içerebilir, bir özetleme veri kümesi iki bin. Hepsini olduğu gibi birleştirirseniz model zamanının neredeyse tamamını çeviriyle geçirir ve küçük görevler kaybolur.

FLAN bu sorunu basit bir kuralla çözdü: her veri kümesinden en fazla 30 bin örnek alındı ve karışım, örnek sayılarıyla orantılı ama bir üst sınırla kırpılmış oranlarla yapıldı. Aynı fikri üç uydurma veri kümesiyle, 3 bin örneklik bir üst sınır kullanarak görelim:

```python
boyutlar = {"çeviri": 500_000, "duygu": 20_000, "özet": 2_000}
ust_sinir = 3_000

kirpilmis = {ad: min(n, ust_sinir) for ad, n in boyutlar.items()}
toplam = sum(kirpilmis.values())

for ad, n in boyutlar.items():
    ham_pay = n / sum(boyutlar.values())
    yeni_pay = kirpilmis[ad] / toplam
    print(f"{ad:7} ham pay %{ham_pay * 100:<5.1f} → karışımdaki pay %{yeni_pay * 100:.1f}")
```

```text
çeviri  ham pay %95.8  → karışımdaki pay %37.5
duygu   ham pay %3.8   → karışımdaki pay %37.5
özet    ham pay %0.4   → karışımdaki pay %25.0
```

`min(n, ust_sinir)` her veri kümesinin katkısını en fazla 3 bin örnekle sınırlar. `500_000` gibi yazımlardaki alt çizgiler yalnızca okunabilirlik içindir; Python bunları yok sayar. Ham birleştirmede çeviri verinin %95.8'ini kaplıyordu. Üst sınırdan sonra çeviri ile duygu analizi eşit paya düştü, en küçük veri kümesi olan özetleme ise %0.4'ten %25'e çıktı. Model artık her görevi anlamlı ölçüde görüyor.

::: warning Küçük veri kümesini fazla büyütmek de zararlıdır
Üst sınır küçük görevleri öne çıkarır, ama bir bedeli vardır: 2 bin örnekli bir veri kümesi karışımda büyük pay alırsa model aynı örnekleri tekrar tekrar görür ve onları ezberleyebilir. Karışım oranlarını seçerken her veri kümesinin kaç kez tekrarlanacağını da hesaplayın. Bu denge [Veri küratörlüğü](./data-curation) konusundaki veri karışımı sorusunun aynısıdır.
:::

## Veri biçimi

Talimat verisi genellikle her satırı bir örnek olan JSON Lines dosyalarında saklanır. İki yaygın biçim vardır:

```text
{"prompt": "Şu cümleyi İngilizceye çevir: Yarın toplantı var.", "completion": "There is a meeting tomorrow."}
{"messages": [{"role": "user", "content": "Şu cümleyi İngilizceye çevir: Yarın toplantı var."}, {"role": "assistant", "content": "There is a meeting tomorrow."}]}
```

İlk satır **prompt-cevap** biçimidir: bir girdi, bir beklenen çıktı. İkinci satır **sohbet biçimidir**: rolleri belli mesajlardan oluşan bir liste. `user` kullanıcıyı, `assistant` modeli temsil eder; çoğu zaman en başta modelin genel davranışını belirleyen bir `system` mesajı da bulunur. Hugging Face'in TRL kütüphanesi gibi eğitim araçları iki biçimi de doğrudan kabul eder. Sohbet biçimindeki mesajların eğitimden önce özel işaretlerle tek bir metne nasıl çevrildiği [Sohbet modelleri](./chat-models) konusunda, bu metnin hangi kısmının eğitime katıldığı ise [Denetimli ince ayar](./supervised-fine-tuning) konusunda anlatılır.

## Talimat ayarı neyi öğretir, neyi öğretmez?

Zhou ve arkadaşlarının 2023'te yayımladığı LIMA çalışması bu soruya çarpıcı bir cevap verdi. Yazarlar 65 milyar parametreli bir LLaMa modelini yalnızca 1.000 özenle seçilmiş prompt-cevap çiftiyle ince ayardan geçirdi; insan tercihi ya da pekiştirmeli öğrenme kullanmadılar. Kontrollü bir insan değerlendirmesinde, modelin cevapları vakaların %43'ünde GPT-4'ün cevaplarına eşit ya da ondan daha iyi bulundu. Yazarların vardığı sonuç, büyük dil modellerindeki bilginin neredeyse tamamının ön eğitimde öğrenildiği ve iyi çıktı üretmeyi öğretmek için az miktarda talimat verisinin yeterli olduğuydu.

Bu sonuç, talimat ayarı hakkında doğru bir sezgi verir: talimat ayarı modele yeni bilgi yüklemekten çok, zaten bildiklerini **hangi biçimde ve hangi üslupla** sunacağını öğretir. Taban model bir kütüphane gibidir; talimat ayarı ona kütüphaneciliği öğretir.

::: warning Talimat ayarı bilgi eklemez
Modelin bilmediği bir konuyu talimat verisine birkaç örnekle koymak, modele o konuyu öğretmez. Model daha çok "bu tür sorulara bu üslupla, emin bir dille cevap ver" kalıbını öğrenir. Bilmediği konularda da aynı emin üslupla cevap vermeye başlarsa halüsinasyon artabilir. Modelin yeni bir alanı öğrenmesi gerekiyorsa önce [sürdürülen ön eğitime](./continued-pretraining) ya da bilgiyi prompt'a eklemeye bakın.
:::

::: warning Talimat verisinde kıyaslama testleri olmamalı
Talimat ayarı veri kümeleri çoğu zaman yüzlerce hazır veri kümesinin birleşimidir. Bunların arasına, modelinizi sonra sınayacağınız kıyaslama testlerinin soruları karışırsa, test sonuçları gerçek başarıyı abartır. FLAN'ın benzer görev kümelerini bile dışarıda bırakmasının sebebi budur. Eğitim verisinin test verisiyle örtüşmediğini denetleyin. Ayrıntılar [Veri kirlenmesi](./data-contamination) konusunda.
:::

::: danger Veri kümesinin kaynağını ve haklarını bilin
Talimat veri kümeleri çoğu zaman başka veri kümelerinden ya da başka modellerin çıktılarından üretilir ve her parçanın lisansı farklı olabilir. Bazı veri kümeleri yalnızca araştırma amaçlı kullanıma izin verir. Bazı modellerin kullanım koşulları, çıktılarının başka modelleri eğitmek için kullanılmasını sınırlayabilir. Bir veri kümesini eğitime koymadan önce kaynağını, lisansını ve hangi modelle üretildiğini kayıt altına alın.
:::

## Sonraki adım

Talimat ayarı tek başına iyi bir asistan çıkarmaya yetmeyebilir. Model talimatları izler ama iki doğru cevaptan hangisinin daha yararlı, daha dürüst ya da daha güvenli olduğunu her zaman bilemez. Bu yüzden çoğu sohbet modeli, talimat ayarından sonra insanların tercihlerinden öğrenen bir hizalama aşamasından geçer; insan geri bildirimiyle pekiştirmeli öğrenme (**RLHF**) bu aşamanın en bilinen yöntemidir ve ileriki bir bölümde anlatılacak.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Talimat ayarı | Instruction tuning | Modeli birçok görevden talimat ve cevap örnekleriyle ince ayardan geçirmek. |
| İnce ayar | Fine-tuning | Hazır bir modeli daha küçük, amaca özel bir veriyle eğitmeye devam etmek. |
| Talimat | Instruction | Modelden ne istendiğini doğal dille anlatan metin. |
| Örneksiz öğrenme | Zero-shot learning | Modelin prompt'ta hiç örnek görmeden bir görevi yapması. |
| Az örnekle öğrenme | Few-shot learning | Modelin prompt'taki birkaç çözülmüş örnekten görevi kavraması. |
| Şablon | Template | Etiketli bir örneği talimat ve cevap metnine çeviren kalıp. |
| Görev kümesi | Task cluster | Birbirine benzeyen görevlerin oluşturduğu grup (çeviri, özetleme vb.). |
| Doğal dil çıkarımı | Natural language inference (NLI) | İki cümle arasındaki çıkarım, çelişki ya da bağımsızlık ilişkisini bulma görevi. |
| Ablasyon | Ablation | Bir bileşeni çıkarıp etkisini ölçen deney. |
| Düşünce zinciri | Chain-of-thought | Cevaba adım adım nasıl varıldığını gösteren ara akıl yürütme metni. |
| JSON Lines | JSON Lines | Her satırı ayrı bir JSON nesnesi olan dosya biçimi. |
| Görev karışımı | Task mixture | Talimat verisini oluşturan veri kümelerinin hangi oranlarla birleştirildiği. |

## Özet

::: tip Özet
- Taban model talimat izlemez, metni sürdürür. Talimat ayarı, modeli birçok farklı görevden talimat ve doğru cevap örnekleriyle ince ayardan geçirerek bu davranışı değiştirir.
- Talimat ayarı modele ne öğretildiğini ve verisini, denetimli ince ayar ise eğitim yöntemini anlatır. Talimat ayarı neredeyse her zaman SFT ile yapılır.
- Veri üç kaynaktan gelir: şablonlarla talimata çevrilmiş etiketli veri kümeleri, insanların yazdığı örnekler ve başka modellerle üretilmiş örnekler.
- FLAN (2021), 137 milyar parametreli bir modeli 62 veri kümesi ve her biri için on şablonla eğitti. Görülmemiş görev kümelerinde sınanan model, 25 veri kümesinin 20'sinde örneksiz GPT-3'ü geçti. 8 milyar parametre ve altındaki modellerde ise talimat ayarı o deneyde başarıyı düşürdü.
- Flan-PaLM (2022), 1.8 bin görevle eğitildi ve temel PaLM'i ortalama %9.4 geçti. Görev sayısı ve çeşitliliği arttıkça genelleme iyileşir.
- Görev karışımı, büyük veri kümelerini bir üst sınırla kırparak dengelenir. Veri genellikle JSON Lines biçiminde, prompt-cevap ya da sohbet biçiminde saklanır.
- Talimat ayarı yeni bilgi eklemez, var olan bilginin nasıl sunulacağını öğretir. Test verisini eğitimden uzak tutun ve veri kümelerinin kaynağını ve lisansını kaydedin.
:::

## Kaynaklar

- [Wei ve ark. (2021): Finetuned Language Models Are Zero-Shot Learners (FLAN)](https://arxiv.org/abs/2109.01652)
- [Chung ve ark. (2022): Scaling Instruction-Finetuned Language Models (Flan-PaLM, Flan-T5)](https://arxiv.org/abs/2210.11416)
- [Ouyang ve ark. (2022): Training language models to follow instructions with human feedback (InstructGPT)](https://arxiv.org/abs/2203.02155)
- [Zhou ve ark. (2023): LIMA: Less Is More for Alignment](https://arxiv.org/abs/2305.11206)
- [Hugging Face TRL belgeleri: SFT Trainer ve veri biçimleri](https://huggingface.co/docs/trl/sft_trainer)
