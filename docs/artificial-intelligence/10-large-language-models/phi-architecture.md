---
title: Phi mimarisi (Phi Architecture)
description: Microsoft'un küçük Phi modelleri ve 2023-2026 zaman çizelgesi, "Textbooks Are All You Need" makalesinin veri fikri, eğitim değerine göre süzülmüş web verisi ve sentetik ders kitapları, Python'da parametre başına token oranı ve oyuncak bir kalite filtresi, phi-1'den Phi-4'e mimari değişiklikler, resmi config değerleriyle karşılaştırma tablosu, sentetik verinin sınırları, MIT lisansı ve kullanım alanları.
---

# Phi mimarisi (Phi Architecture)

Haziran 2023'te Microsoft Research, yalnızca 1,3 milyar parametreli bir kod modelini "Textbooks Are All You Need" (Tek ihtiyacınız ders kitapları) başlıklı bir makaleyle tanıttı. Model, kendisinden on kat büyük modellerle yarışıyordu ve bunu mimarisiyle değil, eğitim verisiyle yapıyordu. Phi ailesinin bütün hikayesi bu fikre dayanır: model büyütmek yerine veriyi özenle seçmek. Bu sayfada Phi'nin veri tarifini, mimarisinin kuşaktan kuşağa nasıl değiştiğini ve küçük modellerin nerede işe yarayıp nerede yetersiz kaldığını göreceksiniz.

::: info Bu konuda
- Phi'yi kim yaptı, aile 2023'ten 2026'ya nasıl gelişti?
- "Textbooks Are All You Need": süzülmüş web verisi ve sentetik ders kitapları
- Python'da parametre başına token oranı ve oyuncak bir kalite filtresi
- phi-1'den Phi-4-mini'ye mimari değişiklikler
- Resmi config değerleriyle karşılaştırma tablosu
- Sentetik verinin sınırları: bilgi kapasitesi, veri kirlenmesi
- MIT lisansı ve Phi modellerinin nerede işe yaradığı
:::

## Phi nedir, kim yaptı?

Phi, Microsoft'un küçük dil modeli ailesidir. Aile Microsoft Research'te başladı ve modellerin çoğu 15 milyar parametrenin altında kaldı. Parametre, modelin eğitimde öğrendiği tek bir sayıdır; "1,3B" yaklaşık 1,3 milyar sayı demektir. Ayrıntısı [Model parametreleri](./model-parameters) konusunda anlatılır. Bu boyuttaki modellere genellikle küçük dil modeli (**small language model**, **SLM**) denir ve [Küçük dil modelleri](./small-language-models) konusunda anlatılır.

Phi modelleri, mimari açıdan [GPT mimarisi](./gpt-architecture) gibi yalnızca kod çözücü (**decoder-only**) modellerdir: metni soldan sağa okur ve her adımda bir sonraki token'ı tahmin eder. Token (Türkçesiyle belirteç), modelin işlediği metin parçasıdır. Phi'yi diğer ailelerden ayıran mimari bir buluş değildir. Ayıran, eğitim verisinin nasıl seçildiği ve üretildiğidir.

Başlıca modeller ve tarihleri, model kartlarından ve makalelerden alınmıştır:

| Model | Tarih | Boyut | Bağlam | Eğitim token'ı | Not |
| --- | --- | --- | --- | --- | --- |
| phi-1 | Haziran 2023 | 1,3B | 2.048 | 54 milyar (7 milyar benzersiz) | Yalnızca Python kodu |
| phi-1.5 | Eylül 2023 | 1,3B | 2.048 | 150 milyar | Sağduyu ve genel dil |
| phi-2 | 12 Aralık 2023 | 2,7B | 2.048 | 1,4 trilyon | Talimat ayarı yok |
| Phi-3 | Nisan 2024 | mini 3,8B; small 7B; medium 14B | 4K ve 128K | 3,3 trilyon (mini) | "Telefona sığacak kadar küçük" |
| Phi-3.5 | Ağustos 2024 | mini 3,8B; MoE 16 × 3,8B | 128K | | İlk Phi uzman karışımı |
| Phi-4 | 12 Aralık 2024 | 14B | 16K | 9,8 trilyon | Eğitimin her aşamasında sentetik veri |
| Phi-4-mini | Şubat 2025 | 3,8B | 128K | 5 trilyon | 200 binlik sözlük, GQA |
| Phi-4-reasoning | 30 Nisan 2025 | 14B | 32K | | Akıl yürütme için ayarlanmış |
| Phi-4-reasoning-vision | 4 Mart 2026 | 15B | 16.384 | | Metin ve görüntü girdisi |

<LlmPhiTimelineDiagram />

Kasım 2026 itibarıyla Microsoft'un Hugging Face hesabında "Phi-5" adlı bir model yoktur. Bu tarihteki en yeni genel amaçlı Phi modeli Mart 2026 tarihli Phi-4-reasoning-vision-15B'dir. Mayıs 2026'da yüklenen Phi-Ground-Any ise genel bir dil modeli değil, Phi-3.5-vision'dan ince ayarla türetilmiş, ekran görüntüsündeki arayüz öğelerini bulmaya özelleşmiş bir modeldir.

::: tip Akılda tutun
Phi, Microsoft'un küçük model ailesidir. Modellerin çoğu 15 milyar parametrenin altındadır; aile büyümek yerine veri tarifini iyileştirerek ilerledi.
:::

## "Textbooks Are All You Need"

Phi ailesinin çıkış noktası, Gunasekar ve diğerlerinin 20 Haziran 2023'te arXiv'de yayımladığı makaledir. Makalenin sorusu basittir: bir insan programlamayı rastgele internet kodlarından değil, iyi yazılmış bir ders kitabından daha hızlı öğrenir. Bir dil modeli için de aynısı geçerli olabilir mi?

O dönemde dil modelleri, internetten toplanan devasa ve karışık kaliteli verilerle eğitiliyordu. İnternetteki kodun büyük kısmı ise öğretici değildir: yapılandırma dosyaları, yarım kalmış betikler, açıklamasız fonksiyonlar. Makale bunun yerine iki kaynak kullanır:

1. **Süzülmüş web verisi**: Yaklaşık 6 milyar token'lık, "ders kitabı kalitesinde" seçilmiş web ve kod verisi. Seçim için GPT-4'e bir kod örnekleminin eğitim değeri sorulmuş, bu etiketlerle küçük bir sınıflandırıcı eğitilmiş ve sınıflandırıcı bütün veriye uygulanmıştır. Sınıflandırıcı, bir girdiyi kategorilerden birine (burada "eğitici" ya da "değil") atayan bir programdır.
2. **Sentetik ders kitapları ve alıştırmalar**: GPT-3.5'e yazdırılmış yaklaşık 1 milyar token'lık Python ders kitabı metni ve alıştırma. Sentetik veri, insanlar yerine bir modelin ürettiği eğitim verisidir.

Makaleye göre phi-1, 8 adet A100 GPU'da 4 gün eğitildi ve HumanEval kod testinde %50,6, MBPP testinde %55,5 başarıya ulaştı. HumanEval, modelden kısa Python fonksiyonları yazmasını isteyen ve yazılan kodu testlerle kontrol eden bir kıyaslama testidir (**benchmark**). O dönemde bu skorlara çok daha büyük modellerle ulaşılıyordu.

<LlmPhiDataRecipeDiagram />

Veri seçimi ve süzme genel olarak [Veri küratörlüğü](./data-curation) ve [Veri kümesi filtreleme](./dataset-filtering) konularında anlatılır. Burada fikri oyuncak bir filtreyle görelim. Gerçek Phi filtresi GPT-4 etiketleriyle eğitilmiş bir sınıflandırıcıdır. Aşağıdaki kod ise birkaç anahtar sözcüğe bakan basit bir puanlama kuralıdır ve yalnızca fikri göstermek içindir.

```python
iyi_isaretler = ["örnek", "adım", "çünkü", "def ", "return", "açıklama"]
kotu_isaretler = ["tıkla", "indirim", "kampanya", "!!!"]

def egitim_puani(metin):
    kucuk = metin.lower()
    puan = sum(1 for s in iyi_isaretler if s in kucuk)
    puan -= 2 * sum(1 for s in kotu_isaretler if s in kucuk)
    return puan

belgeler = [
    "Örnek: bir listenin toplamını bulalım. Adım 1: def topla(x): return sum(x)",
    "Büyük indirim!!! Hemen tıkla, kampanya bitmeden al",
    "x = 3",
    "Bu fonksiyon None döndürür, çünkü return satırı yoktur. Açıklama aşağıda.",
]

for belge in belgeler:
    puan = egitim_puani(belge)
    karar = "TUT" if puan >= 2 else "AT"
    print(f"{karar:<3} puan {puan:>2}: {belge[:45]}")
```

```text
TUT puan  4: Örnek: bir listenin toplamını bulalım. Adım 1
AT  puan -8: Büyük indirim!!! Hemen tıkla, kampanya bitmed
AT  puan  0: x = 3
TUT puan  3: Bu fonksiyon None döndürür, çünkü return satı
```

`egitim_puani` her iyi işaret için 1 puan ekler, her kötü işaret için 2 puan düşer. Puanı 2 ve üstü olan belgeler tutulur. İlk belge bir örnek, adım adım anlatım ve kod içerdiği için 4 puan alır. Reklam metni dört kötü işaretten 8 puan kaybeder. Yalnızca `x = 3` yazan satır yanlış değildir ama hiçbir şey öğretmez; 0 puanla atılır. Son belge bir hatayı nedenini açıklayarak anlatır ve tutulur. `belge[:45]` yalnızca ilk 45 karakteri yazdırır.

::: warning Anahtar sözcük filtresi gerçek kaliteyi ölçmez
Bu oyuncak filtre "örnek" sözcüğünü içeren bir reklamı tutar, anahtar sözcük içermeyen mükemmel bir açıklamayı atar. Gerçek kalite filtreleri bu yüzden öğrenilmiş sınıflandırıcılar kullanır. Her filtre yine de kendi önyargısını veriye taşır: neyin "eğitici" sayıldığına sınıflandırıcıyı eğiten etiketler karar verir.
:::

::: tip Akılda tutun
Phi'nin tarifi iki parçalıdır: web verisini eğitim değerine göre süzmek ve güçlü bir modele ders kitabı tarzında sentetik veri yazdırmak. Amaç, daha az ama daha öğretici token'la eğitmektir.
:::

## Az parametre, çok token

Phi'nin veri fikri zamanla değişti. phi-1, yalnızca 7 milyar benzersiz token'ı birkaç kez okuyarak toplam 54 milyar token gördü. Sonraki modeller ise kendi boyutlarına göre çok fazla veriyle eğitildi. Bunu "parametre başına token" oranıyla görelim. Chinchilla çalışması (2022), belirli bir hesap bütçesiyle en iyi sonucu almak için parametre başına yaklaşık 20 token önermişti. Bu kural [Ölçekleme yasaları](./scaling-laws) konusunda anlatılır.

```python
modeller = [
    ("phi-1", 1.3e9, 54e9),
    ("phi-2", 2.7e9, 1.4e12),
    ("Phi-3-mini", 3.8e9, 3.3e12),
    ("Phi-4", 14e9, 9.8e12),
]

print("Chinchilla kuralı: parametre başına yaklaşık 20 token")
for ad, parametre, token in modeller:
    print(f"{ad:<11} parametre başına {token / parametre:>6.0f} token")
```

```text
Chinchilla kuralı: parametre başına yaklaşık 20 token
phi-1       parametre başına     42 token
phi-2       parametre başına    519 token
Phi-3-mini  parametre başına    868 token
Phi-4       parametre başına    700 token
```

Sayılar model kartlarındaki ve makalelerdeki değerlerdir; `1.3e9` Python'da 1,3 × 10⁹ yazmanın kısa yoludur. phi-1 bu kuralın yaklaşık iki katında kalır. phi-2'den sonra oran yüzlerce token'a çıkar: Phi-3-mini, kendi boyutunun 868 katı token görmüştür.

Bu çelişki gibi görünebilir ama değildir. Chinchilla kuralı, eğitim hesabını en verimli kullanmanın yolunu söyler. Küçük bir modeli bundan çok daha uzun eğitmek, eğitimde fazla hesap harcar ama ortaya çıkan model küçük olduğu için **kullanımı** ucuzdur. Milyonlarca kez çalıştırılacak bir model için bu takas mantıklıdır. Eğitim verisi miktarı [Eğitim token'ları](./training-tokens) konusunda anlatılır.

::: tip Akılda tutun
Phi modelleri, boyutlarına göre çok fazla veriyle eğitilir. Eğitim pahalılaşır ama çalıştırması ucuz, küçük bir model elde edilir.
:::

## Mimari: kuşaktan kuşağa

Phi'nin mimarisi her kuşakta dönemin yaygın tercihlerine yaklaştı. Üç dönem ayırt edilebilir.

**phi-1, phi-1.5 ve phi-2.** Config dosyalarına göre bu modeller GELU aktivasyonu, 51.200 token'lık bir sözlük ve 2.048 token'lık bağlam kullanır. Her dikkat başlığının kendi anahtar-değer başlığı vardır (klasik çok başlıklı dikkat). İlginç bir ayrıntı kısmi RoPE'dir: config'teki `partial_rotary_factor` değeri phi-1'de 0,5, phi-2'de 0,4'tür. Yani her dikkat başlığı vektörünün yalnızca bir kısmına konum döndürmesi uygulanır. RoPE'nin ne olduğu [LLaMA mimarisi](./llama-architecture) konusunda Python örneğiyle anlatılır.

**Phi-3 ve Phi-3.5.** Phi-3-mini'nin config dosyası Phi-3 için yeni bir model türü (`Phi3ForCausalLM`) tanımlar ve LLaMA'ya çok benzer: SiLU aktivasyonu (SwiGLU tarzı ileri besleme), RMSNorm, 32.064 token'lık sözlük. Phi-3.5-MoE ise ailenin ilk uzman karışımı modelidir: config'e göre her katmanda 16 uzman vardır ve her token için 2'si çalışır. Model kartı bunu "16 × 3,8B, 2 uzman kullanıldığında 6,6 milyar aktif parametre" diye anlatır. Uzman karışımı [Uzman karışımı](./mixture-of-experts) konusunda anlatılır.

**Phi-4 ve Phi-4-mini.** Phi-4'te 40 sorgu başlığına karşı 10 anahtar-değer başlığı vardır; bu gruplanmış sorgu dikkatidir (GQA). Sözlük 100.352'ye çıkar. Phi-4-mini'nin model kartı, Phi-3.5-mini'ye göre başlıca değişiklikleri üç madde olarak sayar: 200 binlik sözlük, gruplanmış sorgu dikkati ve giriş ile çıkış gömmelerinin paylaşılması. GQA, metin üretirken saklanan KV önbelleğini küçültür; [Dikkat başlıkları](./attention-heads) konusunda anlatılır.

::: tip Akılda tutun
Phi'nin mimarisi kendine özgü değildir; her kuşak dönemin yaygın tercihlerini benimsedi. Phi-3 ile LLaMA tarzı iskelete, Phi-4 ile GQA'ya ve büyük sözlüğe geçti.
:::

## Resmi config değerleriyle karşılaştırma

Aşağıdaki tablo Hugging Face'teki resmi `config.json` dosyalarından alınmıştır. Bağlam sütunu `max_position_embeddings` değeridir.

| Model | Katman | Gizli boyut | Dikkat başlığı | KV başlığı | Sözlük | Bağlam |
| --- | --- | --- | --- | --- | --- | --- |
| phi-1 | 24 | 2.048 | 32 | 32 | 51.200 | 2.048 |
| phi-1.5 | 24 | 2.048 | 32 | 32 | 51.200 | 2.048 |
| phi-2 | 32 | 2.560 | 32 | 32 | 51.200 | 2.048 |
| Phi-3-mini-4k | 32 | 3.072 | 32 | 32 | 32.064 | 4.096 |
| Phi-3.5-MoE | 32 | 4.096 | 32 | 8 | 32.064 | 131.072 |
| Phi-4 | 40 | 5.120 | 40 | 10 | 100.352 | 16.384 |
| Phi-4-mini | 32 | 3.072 | 24 | 8 | 200.064 | 131.072 |
| Phi-4-reasoning-vision-15B | 40 | 5.120 | 40 | 10 | 100.352 | 32.768 |

Phi-1 ve phi-1.5'in config değerleri birebir aynıdır; iki modeli ayıran yalnızca eğitim verisidir. Bu, Phi'nin ana fikrinin en açık kanıtıdır: aynı mimari, farklı veriyle farklı yeteneklere sahip olur. Phi-4-reasoning-vision-15B'nin dil kısmı da Phi-4 ile aynı boyutlardadır; model kartı modelin Phi-4-reasoning omurgası üzerine kurulduğunu söyler. Bu modelin model kartı bağlamı 16.384 token olarak verir; config'teki 32.768 değeri konum hesabının teknik sınırıdır.

::: warning Sözlük boyutları dikkatli okunmalı
Phi-3-mini'nin model kartı, sözlüğün "32.064 token'a kadar" desteklendiğini ve dosyalarda ince ayar için ayrılmış yer tutucu token'lar olduğunu söyler. Phi-4-mini için de aynı ifade 200.064 ile geçer. Config'teki sayı, tokenizer'ın gerçekten kullandığı token sayısından biraz büyük olabilir.
:::

## Sentetik verinin sınırları

Phi'nin başarısı, sentetik verinin gücünü gösterdi. Ama aynı yaklaşımın sınırları da vardır.

**Bilgi kapasitesi.** Küçük bir model, akıl yürütme kalıplarını iyi öğrenebilir ama çok sayıda olguyu ezberleyemez. Phi-3.5-MoE'nin model kartı bunu açıkça yazar: model, çok fazla olgusal bilgiyi saklayacak kapasiteye sahip değildir ve kullanıcılar olgusal hatalarla karşılaşabilir. Kart, bu zayıflığın modeli bir arama motoruyla birlikte kullanarak giderilebileceğini önerir. Modelin bilmediği bir şeyi uydurmasına halüsinasyon denir.

**Benchmark'larla örtüşme riski.** Sentetik ders kitapları ve alıştırmalar, test sorularına çok benzeyen metinler içerebilir. phi-1 makalesi bu riski tartışır ve eğitim verisini HumanEval'e benzeyen örneklerden temizleyip modeli yeniden değerlendirir. Yine de küçük bir modelin test skoru, gerçek görevdeki başarısını olduğundan iyi gösterebilir. Bu sorun [Veri kirlenmesi](./data-contamination) konusunda anlatılır.

**Öğretmenin izleri.** Sentetik veri bir öğretmen modelin ürünüdür. Öğretmenin bildiği şeyler, üslubu ve hataları da veriye geçer. Phi-4 makalesi bunun ötesine geçildiğini savunur: Phi-4'ün STEM odaklı soru-cevap testlerinde öğretmeni GPT-4'ü geçtiğini ve veri üretme ile eğitim sonrası tekniklerinin "damıtmanın ötesine geçtiğini" gösteren kanıtlar sunduğunu söyler.

::: warning Küçük model, olgusal sorularda zayıftır
Phi gibi küçük modelleri tarih, kişi, ürün özellikleri gibi olgusal sorular için tek başına kullanmayın. Modele gereken bilgiyi prompt içinde verin ya da bir arama sistemine bağlayın. İstem (**prompt**), modele verdiğiniz girdi metnidir.
:::

::: danger Yüksek riskli alanlarda ek güvenlik önlemi alın
Phi-4-reasoning'in model kartı, hukuki ve sağlık tavsiyesi gibi doğruluğun kritik olduğu alanlarda modelin uygunluğunun ayrıca değerlendirilmesini ve uygulama düzeyinde ek önlemler alınmasını ister. Kart ayrıca kullanıcılara bir yapay zeka sistemiyle konuştuklarının söylenmesini önerir. Küçük ve hızlı bir modeli müşteriye dönük bir sisteme koymadan önce yanlış cevabın bedelini düşünün ve bir insan denetimi ekleyin.
:::

::: tip Akılda tutun
Sentetik veri akıl yürütmeyi öğretebilir ama küçük bir modele çok sayıda olgu sığdıramaz. Phi modellerini olgusal bilgi gerektiren işlerde bir arama sistemiyle birlikte kullanın.
:::

## Lisans ve kullanım alanları

Phi modellerinin Hugging Face'teki model kartları MIT lisansını gösterir: phi-1, phi-1.5, phi-2, Phi-3, Phi-3.5, Phi-4, Phi-4-mini, Phi-4-reasoning ve Phi-4-reasoning-vision-15B. MIT, en kısa ve en serbest açık kaynak lisanslarından biridir. Telif bildirimini korumak dışında neredeyse hiçbir koşul koymaz; ticari kullanım, değişiklik ve yeniden dağıtım serbesttir.

Phi modellerinin güçlü olduğu yerler:

- **Cihaz üstü ve düşük maliyetli çıkarım**: Phi-3 makalesi, Phi-3-mini'nin bir telefona yüklenebilecek kadar küçük olduğunu ve MMLU testinde %69 başarı aldığını söyler. Çıkarım (**inference**), eğitilmiş modelin çalıştırılıp cevap üretmesidir; Bölüm 3'teki mantıksal çıkarımla karıştırmayın.
- **Matematik ve akıl yürütme**: Phi-4 ve Phi-4-reasoning, sentetik verinin en çok işe yaradığı STEM görevlerinde güçlüdür. Akıl yürüten modeller [Akıl yürüten modeller](./reasoning-models) konusunda anlatılır.
- **İnce ayar için küçük bir taban**: Küçük olduğu için tek bir GPU'da ince ayar yapılabilir. MIT lisansı türev modelleri dağıtmayı da kolaylaştırır. İnce ayar ilerideki bir bölümde ayrıntılı anlatılacak.
- **Belge ve ekran görüntüsü anlama**: Phi-4-reasoning-vision-15B'nin model kartı, yüksek çözünürlüklü görüntüleri anlamanın arayüz öğelerini bulma ve ayrıntılı belge analizi gibi işler için önemli olduğunu vurgular.

Phi'nin zayıf olduğu yerler de vardır: olgusal bilgi gerektiren sorular, uzun ve açık uçlu yaratıcı yazı ve İngilizce dışındaki diller. Phi-4-mini model kartı, Phi 4 modellerinin çok dilli kullanımda hala sorunlar gösterdiğini kabul eder. Türkçe bir uygulama için Phi'yi düşünüyorsanız, Türkçe görevlerinizde [Qwen](./qwen-architecture) ve [Gemma](./gemma-architecture) gibi çok dilli ailelerle karşılaştırın.

::: tip Akılda tutun
Phi, MIT lisanslı, küçük ve hızlı bir ailedir. Akıl yürütme ve matematik gibi görevlerde boyutuna göre güçlü, olgusal bilgi ve çok dilli kullanımda ise sınırlıdır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Küçük dil modeli | Small language model (SLM) | Genellikle birkaç milyar parametreli, ucuz çalışan dil modeli. |
| Sentetik veri | Synthetic data | İnsanlar yerine bir modelin ürettiği eğitim verisi. |
| Ders kitabı kalitesinde veri | Textbook-quality data | Açık, öğretici ve iyi düzenlenmiş eğitim metni. |
| Kalite filtresi | Quality filter | Veriyi eğitim değerine göre tutan ya da atan sınıflandırıcı. |
| Sınıflandırıcı | Classifier | Bir girdiyi kategorilerden birine atayan program. |
| Öğretmen model | Teacher model | Sentetik veri üreten ya da damıtmada örnek alınan büyük model. |
| Parametre başına token | Tokens per parameter | Eğitim token'ı sayısının parametre sayısına oranı. |
| Kısmi RoPE | Partial rotary embedding | Konum döndürmesinin vektörün yalnızca bir kısmına uygulanması. |
| Kıyaslama testi | Benchmark | Modelleri karşılaştırmak için kullanılan standart test kümesi. |
| Veri kirlenmesi | Data contamination | Test sorularının ya da benzerlerinin eğitim verisinde bulunması. |
| Halüsinasyon | Hallucination | Modelin gerçek olmayan bir bilgiyi kendinden emin biçimde üretmesi. |
| MIT lisansı | MIT License | Telif bildirimi dışında neredeyse koşul koymayan açık kaynak lisansı. |

## Özet

::: tip Özet
- Phi, Microsoft'un Haziran 2023'te phi-1 ile başlayan küçük dil modeli ailesidir. Kasım 2026 itibarıyla en yeni genel amaçlı modeli Mart 2026 tarihli Phi-4-reasoning-vision-15B'dir; Phi-5 yoktur.
- "Textbooks Are All You Need" makalesi, 1,3 milyar parametreli phi-1'i süzülmüş web verisi ve GPT-3.5'e yazdırılmış sentetik ders kitaplarıyla eğitti; model HumanEval'de %50,6'ya ulaştı.
- Sonraki modeller boyutlarına göre çok fazla veri gördü: Phi-3-mini parametre başına yaklaşık 870 token. Bu, eğitimi pahalı ama kullanımı ucuz bir model verir.
- Mimari dönemin tercihlerini izledi: phi-1/2'de GELU ve kısmi RoPE, Phi-3'te LLaMA tarzı iskelet, Phi-3.5'te MoE, Phi-4'te GQA ve 100 binin üstünde sözlük.
- phi-1 ile phi-1.5'in config dosyaları aynıdır; aradaki fark yalnızca veridir.
- Küçük modeller olgusal bilgide zayıftır; olgusal işlerde bir arama sistemiyle kullanılmalıdır. Phi modelleri MIT lisanslıdır.
:::

## Kaynaklar

- [Gunasekar ve diğerleri (2023): Textbooks Are All You Need](https://arxiv.org/abs/2306.11644)
- [Microsoft Research: Phi-2: The surprising power of small language models](https://www.microsoft.com/en-us/research/blog/phi-2-the-surprising-power-of-small-language-models/)
- [Abdin ve diğerleri (2024): Phi-3 Technical Report](https://arxiv.org/abs/2404.14219)
- [Abdin ve diğerleri (2024): Phi-4 Technical Report](https://arxiv.org/abs/2412.08905)
- [Hugging Face: microsoft/phi-4 model kartı](https://huggingface.co/microsoft/phi-4)
- [Hugging Face: microsoft/Phi-4-reasoning-vision-15B model kartı](https://huggingface.co/microsoft/Phi-4-reasoning-vision-15B)
