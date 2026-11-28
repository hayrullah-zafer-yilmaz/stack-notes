---
title: Claude ve Gemini mimarisi (Claude and Gemini Architecture)
description: Kapalı ağırlıklı modellerde "mimari" bilgisinin ne anlama geldiği, şirketlerin neden ayrıntı yayımlamadığı, Google'ın Gemini 1.0, 1.5 ve 4 Argon belgelerinde ve Anthropic'in Claude belgelerinde resmi olarak açıklananlar, Anayasal Yapay Zeka yöntemi, bilinmeyenler ve spekülasyonun nasıl ayırt edileceği.
---

# Claude ve Gemini mimarisi (Claude and Gemini Architecture)

[LLaMA](./llama-architecture) ya da [DeepSeek](./deepseek-architecture) gibi açık ağırlıklı modellerde katman sayısını, gizli boyutu ve uzman sayısını modelin ayar dosyasından okuyabilirsiniz. Anthropic'in Claude'u ve Google'ın Gemini'si ise kapalı ağırlıklı modellerdir: ağırlıklar indirilemez, mimarinin tamamı da yayımlanmaz. Bu sayfa, bu iki model ailesi hakkında şirketlerin resmi olarak ne söylediğini, neyin bilinmediğini ve internette dolaşan tahminlerin neden gerçek bilgi gibi okunmaması gerektiğini anlatıyor.

::: info Bu konuda
- Bir modelin "mimarisi" derken neyi kastediyoruz?
- Kapalı model şirketleri neden ayrıntı yayımlamıyor?
- Bilgi kaynaklarının güvenilirlik sırası
- Gemini: 1.0, 1.5 ve 4 Argon belgelerinde açıklananlar
- Claude: model belgelerinde, şeffaflık sayfasında ve Anayasal Yapay Zeka makalesinde açıklananlar
- Bilinenler ve bilinmeyenler
- Spekülasyonu nasıl ayırt edersiniz?
- Kapalı model kullanırken pratik sonuçlar
:::

## "Mimari" derken neyi kastediyoruz?

Bir modelin mimarisi, onu tarif etmek için gereken teknik kararların bütünüdür. [Model mimarisi](./model-architecture) konusunda bunların çoğunu göreceksiniz. Bir açık ağırlıklı modelin ayar dosyası tipik olarak şunları söyler:

- **Model türü:** Yalnızca kod çözücü mü ([Yalnızca kod çözücü modeller](./decoder-only-models)), kodlayıcı-kod çözücü mü?
- **Boyutlar:** Katman sayısı, gizli boyut, dikkat başlığı sayısı, sözlük boyutu.
- **Parametre sayısı:** Toplam kaç milyar sayıdan oluştuğu.
- **Yoğun mu, seyrek mi?** Her token'da bütün parametreler mi çalışıyor, yoksa bir [uzman karışımı](./mixture-of-experts) (**MoE**) mı var? Varsa kaç uzman, token başına kaç tanesi?
- **Bağlam uzunluğu:** Modelin bir seferde dikkate alabileceği en fazla token sayısı.

Eğitimle ilgili bilgiler de çoğu zaman "mimari" başlığı altında konuşulur: eğitim verisinin kaynakları ve miktarı, kaç token'la eğitildiği, ne kadar hesaplama harcandığı ve eğitimden sonra hangi yöntemlerle ayarlandığı.

Açık ağırlıklı modellerde bu soruların çoğunun cevabı, model dosyalarının yanındaki ayar dosyasında ve teknik raporda yazar. Kapalı modellerde ise şirket yalnızca seçtiği bilgileri paylaşır. Açık ve kapalı ağırlık ayrımı [Açık ağırlıklı modeller](./open-weight-models) ve [Kapalı ağırlıklı modeller](./closed-weight-models) konularında.

## Şirketler neden ayrıntı yayımlamıyor?

Anthropic ve Google, mimari ayrıntılarını neden yayımlamadıklarını her model için ayrıca açıklamaz. Ama sektörde bu tür kararlar için genellikle şu gerekçeler öne sürülür:

- **Rekabet.** Öncü bir modeli eğitmek çok pahalıdır ve hangi mimari kararların işe yaradığını bulmak yıllarca deneme gerektirir. Bu bilgi, rakiplerin aynı sonuca daha ucuza ulaşmasını sağlayabilir. Şirketler bu yüzden mimariyi bir ticari sır gibi korur.
- **Güvenlik ve kötüye kullanım.** Bir modelin nasıl kurulduğunu ve eğitildiğini ayrıntılı anlatmak, benzer yetenekte bir modelin güvenlik önlemleri olmadan kopyalanmasını kolaylaştırabilir. Bazı şirketler bu kaygıyı, ayrıntıları paylaşmama gerekçesi olarak açıkça dile getirir.
- **Hizmet olarak sunum.** Kapalı modeller API ya da sohbet uygulaması üzerinden kullanılır. Kullanıcının modeli çalıştırması gerekmediği için ayar dosyasını görmesine de teknik bir gerek yoktur.
- **Sürekli değişim.** Kapalı modeller sık güncellenir. Şirketler bir sürümün iç ayrıntılarına bağlanmak yerine davranışını, yeteneklerini ve sınırlarını belgelemeyi tercih eder.

Bu kapalılık şeffaflığın tamamen yok olduğu anlamına gelmez. Şirketler model kartları, teknik raporlar ve güvenlik değerlendirmeleri yayımlar. Bu belgeler modelin ne yapabildiğini, nasıl test edildiğini ve hangi verilerle eğitildiğini genel hatlarıyla anlatır, ama içindeki sayıları vermez. Yapay zekada şeffaflık ve hesap verebilirlik tartışmaları [Sorumlu yapay zeka](../03-fundamentals/responsible-ai) ve [Yapay zeka yönetişimi](../03-fundamentals/governance) konularında.

::: tip Akılda tutun
Kapalı model şirketleri ne yaptığını ve nasıl test ettiğini anlatır, ama modelin içindeki sayıları (parametre sayısı, katmanlar, uzmanlar) genellikle vermez. Bunun başlıca nedenleri rekabet ve güvenlik kaygılarıdır.
:::

## Bilgi kaynakları ve güvenilirlik

Kapalı bir model hakkında okuduğunuz her bilginin kaynağını sorun. Kaynaklar kabaca şu sırayla güvenilirdir:

| Kaynak | Ne söyler? | Güvenilirlik |
| --- | --- | --- |
| Teknik rapor (genellikle arXiv'de) | Modelin türü, değerlendirme sonuçları, bazen mimari özellikler | Yüksek; ama yalnızca şirketin paylaştığı kadar |
| Model kartı ve sistem kartı | Girdi ve çıktı türleri, bağlam, eğitim verisinin genel türleri, sınırlar | Yüksek |
| Resmi API belgeleri | Bağlam penceresi, en fazla çıktı, fiyat, desteklenen özellikler | Yüksek ve güncel |
| Şirketin araştırma makaleleri | Kullandığı yöntemler (örneğin Anayasal Yapay Zeka) | Yüksek; ama belirli bir modelde nasıl uygulandığı her zaman yazmaz |
| Haberler, bloglar, sosyal medya | Tahminler, sızıntı iddiaları, "içeriden" bilgiler | Düşük; doğrulanamaz |

Bu sayfadaki her bilgi ilk dört satırdaki türden kaynaklara dayanıyor.

## Gemini: Google'ın açıkladıkları

Google, Gemini ailesi hakkında Claude'a göre biraz daha fazla mimari bilgi paylaştı. Yine de hiçbir büyük Gemini modeli için parametre sayısı vermedi.

<LlmGeminiReportsTimelineDiagram />

### Gemini 1.0 (teknik rapor, Aralık 2023)

İlk Gemini raporu, modellerin yalnızca kod çözücü Transformer'lar üzerine kurulduğunu söyler. Google'ın kendi hızlandırıcı çipleri olan TPU'larda kararlı eğitim ve verimli çıkarım (**inference**, yani modeli çalıştırma) için iyileştirmeler yapıldığını belirtir. Buradaki "çıkarım", yapay zeka temelleri bölümündeki mantıksal [çıkarım](../03-fundamentals/inference-engines) değil, eğitilmiş modelden çıktı almaktır. Diğer açıklananlar:

- **Bağlam uzunluğu:** 32K token, yani kabaca 24 bin İngilizce kelime. Çok sorgulu dikkat (**multi-query attention**) gibi verimli dikkat yöntemleri kullanılır ([Dikkat başlıkları](./attention-heads)).
- **Çok modluluk:** Modeller görüntü, ses, video ve metin verileri üzerinde birlikte eğitildi. Girdi olarak bunları karışık sırayla alabilir, çıktı olarak metin ve görüntü üretebilir ([Çok modlu LLM'ler](./multimodal-llms)).
- **Boyutlar:** Ultra, Pro ve Nano adlı üç boy. Parametre sayısı yalnızca cihaz üzerinde çalışmak için tasarlanan Nano için verildi: Nano-1 1,8 milyar, Nano-2 3,25 milyar parametre. Nano modelleri büyük Gemini modellerinden damıtıldı ve 4 bitlik sayılarla çalışacak biçimde sıkıştırıldı.
- **Donanım:** Eğitimde TPUv4 ve TPUv5e kullanıldı.

### Gemini 1.5 (teknik rapor, ilk sürüm Mart 2024)

Gemini 1.5 raporundaki en önemli mimari cümle şudur: Gemini 1.5 Pro, Gemini 1.0'ın araştırma birikimine dayanan, **seyrek uzman karışımı (MoE) Transformer** tabanlı bir modeldir. Rapor kaç uzman olduğunu, token başına kaçının seçildiğini ya da toplam parametre sayısını vermez.

Rapor ayrıca bağlam uzunluğunda büyük bir sıçramayı anlatır: Gemini 1.5 Pro deneysel olarak 10 milyon token'a kadar test edildi ve bu uzunlukta aranan bilgiyi yüzde 99'un üzerinde bir oranla bulabildi. 10 milyon token, kabaca 7,5 milyon İngilizce kelime, yani onlarca kalın kitap eder. Rapor, daha hafif Gemini 1.5 Flash'ın da 2 milyonun üzerinde token'lık bağlam sunduğunu belirtir.

### Gemini 4 Argon (model kartı, Ekim 2026)

13 Ekim 2026'da yayımlanan Gemini 4 Argon model kartı şunları söyler:

- **Mimari:** Büyük ölçekli bir seyrek uzman karışımı (MoE) Transformer modeli; metin, görüntü ve ses girdilerini doğal olarak destekler.
- **Soy:** Yeni bir öncü modeldir; önceki bir modelin değiştirilmiş ya da ince ayarlı hali değildir.
- **Girdi ve çıktı:** Metin, görüntü, ses ve video girdisi alır, metin üretir. Girdi ve çıktının toplamı en fazla 1 milyon token olabilir. 1M token kabaca 750 bin İngilizce kelime eder.
- **Eğitim:** Ön eğitim verisi herkese açık web belgeleri, metin, kod, görüntü, ses ve videodan oluşur. Eğitim Google'ın TPU'larında, JAX ve ML Pathways yazılımlarıyla yapıldı.
- **Bilgi kesim tarihi:** Mart 2026.

Kart parametre sayısını, etkin parametre sayısını ve uzman sayısını vermez.

::: tip Akılda tutun
Google, Gemini 1.0'ın yalnızca kod çözücü bir Transformer, Gemini 1.5 Pro'nun ve Gemini 4 Argon'un seyrek MoE Transformer olduğunu resmi olarak söyledi. Büyük Gemini modellerinin hiçbiri için parametre ya da uzman sayısı vermedi.
:::

## Claude: Anthropic'in açıkladıkları

Anthropic, Claude'un mimarisi hakkında Google'dan daha az şey paylaşır. Model belgeleri yetenekleri ve sınırları anlatır, şeffaflık sayfası eğitim süreci ve verisi hakkında genel bilgi verir. Modelin yoğun mu MoE mi olduğu, kaç katmanı ve kaç parametresi olduğu açıklanmamıştır.

### Model belgelerindeki teknik bilgiler

Anthropic'in model genel bakış sayfası, Kasım 2026 itibarıyla güncel modelleri şöyle listeler:

| Model | Bağlam penceresi | En fazla çıktı | Not |
| --- | --- | --- | --- |
| Claude Fable 5.2 | 1M token | 128K token | Zorlu akıl yürütme ve uzun soluklu ajan işleri |
| Claude Opus 5.5 | 1M token | 128K token | Çoğu iş için önerilen başlangıç modeli |
| Claude Sonnet 5.5 | 1M token | 128K token | Hız ve yetenek dengesi |
| Claude Haiku 5.5 | 1M token | 128K token | Yüksek hacimli, düşük gecikmeli işler |

Sayfa, bu modellerin hepsinin metin ve görüntü girdisi alıp metin çıktısı verdiğini, çok dilli olduğunu ve araç kullanabildiğini belirtir. Güvenilir bilgi kesim tarihi dördü için de Haziran 2026'dır.

Bir mimari ipucu daha: sayfa, güncel modellerin Claude Opus 4.7 ile gelen yeni bir token ayırıcı (**tokenizer**) kullandığını söyler. Bu ayırıcıyla 1M token kabaca 555 bin kelimeye ya da 2,5 milyon karaktere karşılık gelir; önceki modellerde 1M token yaklaşık 750 bin kelime ederdi. Yani aynı metin, yeni modellerde daha fazla token'a bölünür. Ama sözlüğün boyutu ya da ayırıcının nasıl çalıştığı açıklanmamıştır. Token ve sözlük kavramları [Sözlük boyutu](./vocabulary-size) konusunda.

### Şeffaflık sayfasındaki eğitim bilgileri

Anthropic'in şeffaflık merkezi (**Transparency Hub**) sayfası, Kasım 2026 itibarıyla Claude Opus 5.5, Sonnet 5.5 ve Haiku 5.5 gibi modeller için şunları söyler:

- **Veri:** Modeller, çevrimiçi kaynaklardan herkese açık bilgiler, herkese açık ve özel veri kümeleri, kullanıcı verileri ve başka modellerin ürettiği sentetik verilerden oluşan, şirkete özgü bir karışımla eğitildi.
- **Ön eğitim:** Modeller dil yeteneklerini kazanmak için büyük ve çeşitli veri kümeleri üzerinde ön eğitimden geçti ([Ön eğitim](./pretraining)).
- **Son eğitim:** Ardından kapsamlı bir son eğitimden (**post-training**) geçti. Bu eğitimin amacı, modelin Claude'un anayasasında (**Claude's constitution**) anlatılan değerlere uyumunu sağlamaktır.

Sayfa parametre sayısını ve mimariyi açıklamaz.

### Anayasal Yapay Zeka

Claude'un eğitimiyle ilgili en ayrıntılı açık bilgi, Anthropic'in Aralık 2022'de yayımladığı "Constitutional AI: Harmlessness from AI Feedback" makalesinden gelir. Anayasal Yapay Zeka (**Constitutional AI**), zararlı çıktıları insanların tek tek etiketlemesi yerine, bir ilkeler listesiyle eğitim yapmayı önerir. Bu listeye **anayasa** denir. Yöntem iki aşamalıdır:

1. **Denetimli aşama.** Model bir soruya cevap üretir, sonra kendi cevabını anayasadaki ilkelere göre eleştirir ve düzeltir. Model, bu düzeltilmiş cevaplarla ince ayardan geçirilir ([Denetimli ince ayar](./supervised-fine-tuning)).
2. **Pekiştirmeli öğrenme aşaması.** İnce ayarlı model aynı soruya iki cevap üretir. Başka bir model, anayasaya bakarak hangisinin daha iyi olduğuna karar verir. Bu yapay zeka tercihleriyle bir tercih modeli eğitilir ve bu model, pekiştirmeli öğrenmede ödül sinyali olarak kullanılır. Makale buna yapay zeka geri bildiriminden pekiştirmeli öğrenme (**RLAIF**) der.

Makaleye göre sonuçta zararsız ama kaçamak olmayan bir asistan elde edilir: zararlı bir istek geldiğinde model konuyu geçiştirmek yerine neden itiraz ettiğini açıklar. Bu yöntem, insan geri bildiriminden pekiştirmeli öğrenmenin (RLHF) bir alternatifi ya da tamamlayıcısıdır; RLHF ilerideki bir bölümde anlatılacak.

::: warning Bir makale, bugünkü modelin tarifi değildir
Anayasal Yapay Zeka makalesi 2022'de, o zamanki modellerle yapılmış deneyleri anlatır. Şeffaflık sayfası bugünkü Claude modellerinin son eğitiminin anayasadaki değerlere uyumu hedeflediğini söyler, ama bu eğitimin bugün hangi adımlardan oluştuğunu ayrıntılı anlatmaz. "Claude tam olarak makaledeki iki aşamayla eğitiliyor" demek, belgelerin söylediğinin ötesine geçer.
:::

::: tip Akılda tutun
Claude için resmi olarak bilinenler: bağlam penceresi, en fazla çıktı, girdi ve çıktı türleri, verinin genel türleri ve ön eğitim artı anayasaya dayalı son eğitim yaklaşımı. Parametre sayısı ve mimari açıklanmamıştır.
:::

## Bilinenler ve bilinmeyenler

<LlmClosedModelKnownUnknownDiagram />

| Soru | Gemini | Claude |
| --- | --- | --- |
| Model türü | 1.0: yalnızca kod çözücü Transformer; 1.5 Pro ve 4 Argon: seyrek MoE | Açıklanmadı |
| Toplam parametre | Yalnızca Nano için (1,8B ve 3,25B) | Açıklanmadı |
| Uzman sayısı ve yönlendirme | Açıklanmadı | Açıklanmadı (MoE olup olmadığı da) |
| Katman sayısı, gizli boyut | Açıklanmadı | Açıklanmadı |
| Bağlam penceresi | 1.0'da 32K; 4 Argon'da girdi + çıktı 1M | Güncel modellerde 1M |
| Girdi türleri | Metin, görüntü, ses, video | Metin ve görüntü |
| Eğitim donanımı | TPU (1.0'da TPUv4 ve v5e) | Açıklanmadı |
| Eğitim verisi | Genel türler (web, kod, görüntü, ses, video) | Genel türler (web, veri kümeleri, kullanıcı, sentetik) |
| Eğitim yöntemi | Genel hatlarıyla | Ön eğitim + anayasaya dayalı son eğitim |

## Spekülasyonu nasıl ayırt edersiniz?

İnternette kapalı modellerin parametre sayıları, uzman sayıları ve eğitim maliyetleri hakkında çok sayıda iddia dolaşır. Bazıları "sızıntı" olarak sunulur, bazıları fiyat ve hız gibi dolaylı verilerden yapılmış tahminlerdir. Bunları değerlendirmek için birkaç soru sorun:

- **Kaynak kim?** Şirketin kendi raporu, model kartı ya da API belgesi mi, yoksa adı verilmeyen bir "içeriden kişi" mi?
- **Ne zaman söylendi?** Kapalı modeller sık güncellenir. Bir yıl önceki bir sürüm hakkındaki bilgi bugünkü sürüm için geçerli olmayabilir.
- **Doğrudan mı, dolaylı mı?** "Rapor MoE olduğunu söylüyor" ile "hızına bakılırsa MoE olmalı" aynı şey değildir.

::: warning Fiyattan ve hızdan mimari çıkarılmaz
"Bu model ucuz ve hızlı, demek ki küçük ya da MoE" türünden çıkarımlar güvenilir değildir. Fiyat, şirketin iş kararıdır; hız ise donanıma, yazılım iyileştirmelerine, sayı biçimine, spekülatif kod çözme gibi tekniklere ve sunucuların doluluğuna bağlıdır. Aynı hız, çok farklı mimarilerle elde edilebilir.
:::

::: warning Bir şirketin modelinden diğerininkine sonuç çıkarmayın
"Gemini MoE olduğuna göre Claude da büyük olasılıkla MoE'dir" demek bir tahmindir, bilgi değildir. İki şirket farklı kararlar vermiş olabilir. Bir konuda resmi bilgi yoksa doğru cevap "açıklanmadı"dır.
:::

Bu bölümün diğer sayfalarında da aynı kural geçerli: kapalı bir model hakkında yazarken "Google'ın Ekim 2026 tarihli model kartına göre" gibi kaynağı ve tarihi belirtin. Kaynağı olmayan bir sayıyı hiç yazmamak, yanlış bir sayı yazmaktan iyidir.

## Kapalı model kullanırken pratik sonuçlar

Mimarinin bilinmemesi, bir uygulama geliştiricisi için birkaç pratik sonuç doğurur:

- **Kendi donanımınızda çalıştıramazsınız.** Kapalı model yalnızca şirketin API'si ya da şirketin anlaştığı bulut platformları üzerinden kullanılır.
- **Bellek ve hız hesabı yapamazsınız.** Açık bir modelde parametre sayısından bellek ihtiyacını hesaplayabilirsiniz ([Seyrek ve yoğun modeller](./sparse-and-dense-models)). Kapalı modelde elinizde yalnızca API'nin bildirdiği bağlam penceresi, çıktı sınırı ve fiyat vardır.
- **Sürüm takibi önemlidir.** Anthropic'in belgelerine göre her Claude model kimliği sabitlenmiş bir anlık görüntüdür (**pinned snapshot**); aynı kimlik aynı modeli çağırır. Yeni bir sürüme geçtiğinizde davranış değişebileceği için uygulamanızı yeniden test etmeniz gerekir.
- **Kendi değerlendirmenizi yapın.** Mimariyi bilmediğiniz bir modelin sizin işinizde ne kadar iyi olduğunu ancak kendi örneklerinizle ölçebilirsiniz ([Model değerlendirme ve doğrulama](./model-evaluation)).

::: danger Kapalı modele gönderdiğiniz veri sizin ortamınızdan çıkar
Kapalı bir modeli kullanırken prompt'larınız ve belgeleriniz şirketin sunucularında işlenir. Kişisel veri, müşteri bilgisi ya da ticari sır içeren metinleri göndermeden önce sağlayıcının veri saklama ve eğitimde kullanma koşullarını okuyun. Anthropic'in şeffaflık sayfası, eğitim verisinin bir kısmının kullanıcı verilerinden geldiğini belirtir; bu tür kullanımların hangi koşullarda yapıldığını ve nasıl kapatılabileceğini sağlayıcının güncel politikalarından kontrol edin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Kapalı ağırlıklı model | Closed-weight model | Ağırlıkları indirilemeyen, yalnızca API ya da uygulama üzerinden kullanılan model. |
| Model kartı | Model card | Bir modelin girdi ve çıktılarını, eğitimini, değerlendirmesini ve sınırlarını özetleyen belge. |
| Teknik rapor | Technical report | Bir modelin geliştirilmesini ve değerlendirmesini anlatan uzun belge. |
| Seyrek MoE Transformer | Sparse MoE Transformer | İleri beslemeli kısmı uzman karışımı olan, her token'da uzmanların yalnızca birkaçını çalıştıran Transformer. |
| Çok sorgulu dikkat | Multi-query attention (MQA) | Bütün dikkat başlıklarının aynı anahtar ve değerleri paylaştığı dikkat. |
| Token ayırıcı | Tokenizer | Metni token'lara bölen bileşen. |
| Bilgi kesim tarihi | Knowledge cutoff | Modelin eğitim verisinin kapsadığı son tarih. |
| Son eğitim | Post-training | Ön eğitimden sonra yapılan ince ayar ve pekiştirmeli öğrenme aşamaları. |
| Anayasal Yapay Zeka | Constitutional AI | Bir ilkeler listesine dayanarak modelin kendi cevaplarını eleştirip düzelttiği eğitim yöntemi. |
| Yapay zeka geri bildiriminden pekiştirmeli öğrenme | RLAIF | Tercih etiketlerinin insanlar yerine bir model tarafından üretildiği pekiştirmeli öğrenme. |
| Sabitlenmiş anlık görüntü | Pinned snapshot | Aynı kimlikle her zaman aynı model sürümünü çağıran model kimliği. |

## Özet

::: tip Özet
- Claude ve Gemini kapalı ağırlıklı modellerdir. Şirketler yetenekleri, girdi ve çıktı türlerini ve eğitimin genel hatlarını anlatır, ama parametre sayısı, katmanlar ve uzmanlar gibi iç ayrıntıları genellikle vermez. Başlıca nedenler rekabet ve güvenlik kaygılarıdır.
- Google'ın raporlarına göre Gemini 1.0 yalnızca kod çözücü bir Transformer'dı (32K bağlam, Nano için 1,8B ve 3,25B parametre). Gemini 1.5 Pro ve Ekim 2026 tarihli Gemini 4 Argon ise seyrek MoE Transformer'dır. Büyük Gemini modelleri için parametre ya da uzman sayısı açıklanmadı.
- Anthropic'in belgelerine göre Kasım 2026'daki Claude modelleri 1M token bağlam, 128K token çıktı, metin ve görüntü girdisi sunar. Ön eğitimden sonra, anayasadaki değerlere uyumu hedefleyen kapsamlı bir son eğitimden geçerler. Claude'un yoğun mu MoE mi olduğu açıklanmadı.
- Anayasal Yapay Zeka (2022), modelin kendi cevaplarını bir ilkeler listesine göre eleştirip düzelttiği bir denetimli aşama ve yapay zeka tercihleriyle yapılan bir pekiştirmeli öğrenme aşamasından oluşur.
- Kapalı modeller hakkındaki sayıların kaynağını ve tarihini sorun. Fiyattan, hızdan ya da başka şirketlerin modellerinden mimari çıkarılmaz; resmi bilgi yoksa doğru cevap "açıklanmadı"dır.
:::

## Kaynaklar

- [Gemini Team, Google (2023): Gemini: A Family of Highly Capable Multimodal Models](https://arxiv.org/abs/2312.11805)
- [Gemini Team, Google (2024): Gemini 1.5: Unlocking multimodal understanding across millions of tokens of context](https://arxiv.org/abs/2403.05530)
- [Google DeepMind: Gemini 4 Argon model kartı](https://deepmind.google/models/model-cards/gemini-4-argon/)
- [Anthropic: Models overview (Claude belgeleri)](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Anthropic: Transparency Hub](https://www.anthropic.com/transparency)
- [Bai ve ark. (2022): Constitutional AI: Harmlessness from AI Feedback](https://arxiv.org/abs/2212.08073)
