---
title: Qwen mimarisi (Qwen Architecture)
description: Alibaba'nın Qwen ailesi ve 2023-2026 zaman çizelgesi, LLaMA tarzı iskelet ve kuşaktan kuşağa değişiklikler (QKV sapması, GQA, QK-Norm), büyük sözlük ve çok dillilik, yoğun ve uzman karışımı modeller, Qwen3.5'in Gated DeltaNet ile hibrit katman düzeni, Python'da sözlük boyutu ve gömme payı hesabı, resmi config değerleriyle karşılaştırma tablosu ve lisanslar.
---

# Qwen mimarisi (Qwen Architecture)

Qwen, Alibaba'nın geliştirdiği ve Ağustos 2023'ten beri ağırlıklarını açtığı bir büyük dil modeli ailesidir. Aile iki özelliğiyle öne çıkar: başından beri büyük, çok dilli bir sözlük kullanır ve hemen her kuşakta telefonda çalışacak kadar küçük modellerden yüz milyarlarca parametreli uzman karışımı modellere kadar geniş bir yelpaze sunar. Bu sayfada Qwen'in nasıl geliştiğini, mimarisinin kuşaktan kuşağa nasıl değiştiğini ve hangi modelin hangi lisansla geldiğini göreceksiniz.

::: info Bu konuda
- Qwen'i kim yapıyor, aile 2023'ten 2026'ya nasıl gelişti?
- LLaMA tarzı iskelet ve kuşaktan kuşağa küçük değişiklikler
- Büyük sözlük ve çok dillilik: 29 dilden 201 dile
- Python'da sözlük boyutunun token sayısına etkisi ve gömme tablosunun payı
- Yoğun ve uzman karışımı (MoE) modeller, "30B-A3B" gibi adların anlamı
- Qwen3.5'in hibrit düzeni: Gated DeltaNet ve tam dikkat
- Resmi config değerleriyle karşılaştırma tablosu
- Lisanslar ve Qwen modellerinin nerede işe yaradığı
:::

## Qwen'i kim yapıyor?

Qwen, Alibaba Cloud bünyesindeki Qwen ekibinin model ailesidir. Adı, Alibaba'nın Çince ürün adı Tongyi Qianwen'den gelir; ilk modellerin lisansı da "Tongyi Qianwen License Agreement" adını taşır. Ekip, ilk açık modelleri Qwen-7B ve Qwen-7B-Chat'i 3 Ağustos 2023'te Hugging Face ve ModelScope'ta yayımladı. Teknik rapor (Bai ve diğerleri) 28 Eylül 2023'te arXiv'e geldi.

Qwen bir yalnızca kod çözücü (**decoder-only**) modeldir, yani [GPT mimarisi](./gpt-architecture) ve [LLaMA mimarisi](./llama-architecture) gibi metni soldan sağa okuyup her adımda bir sonraki token'ı tahmin eder. Token (Türkçesiyle belirteç), modelin işlediği metin parçasıdır: bir sözcük, sözcüğün bir parçası ya da bir noktalama işareti olabilir.

Ailenin başlıca kuşakları ve yayın tarihleri, Qwen ekibinin GitHub depolarındaki duyurulardan alınmıştır:

| Kuşak | Yayın tarihi | Boyutlar | Öne çıkan değişiklik |
| --- | --- | --- | --- |
| Qwen | 3 Ağustos 2023 | 7B; sonra 1,8B, 14B, 72B | 150 binden büyük sözlük |
| Qwen1.5 | 5 Şubat 2024 | 0,5B–72B | 32K bağlam; Mart 2024'te ilk MoE (A2.7B) |
| Qwen2 | 6 Haziran 2024 | 0,5B–72B ve 57B-A14B | GQA, MoE |
| Qwen2.5 | 19 Eylül 2024 | 0,5B–72B | 18 trilyon token; 29'dan fazla dil; 128K bağlam |
| Qwen3 | 29 Nisan 2025 | 0,6B–32B; 30B-A3B, 235B-A22B | 36 trilyon token; 119 dil; düşünme modu |
| Qwen3-Next | 11 Eylül 2025 | 80B-A3B | Hibrit dikkat, çok seyrek MoE |
| Qwen3.5 | 16 Şubat 2026'dan itibaren | 0,8B–27B; 35B-A3B, 122B-A10B, 397B-A17B | Hibrit düzen; 201 dil; yerel olarak çok modlu |
| Qwen3.6 | Nisan 2026 | 27B, 35B-A3B | Ara sürüm |
| Qwen3.8 | 12-14 Ağustos 2026 | 27B; 2.4T-A95B | Max sınıfı modelin ilk açık sürümü |

<LlmQwenTimelineDiagram />

"30B-A3B" gibi adlar, uzman karışımı modellerin adlandırma biçimidir: ilk sayı toplam parametreyi, A harfinden sonraki sayı token başına çalışan (aktif) parametreyi gösterir. B, İngilizce *billion* (milyar) sözcüğünden gelir. Parametre, modelin eğitimde öğrendiği tek bir sayıdır ve [Model parametreleri](./model-parameters) konusunda anlatılır.

::: tip Akılda tutun
Qwen, Alibaba'nın Ağustos 2023'te başlayan açık ağırlıklı model ailesidir. Neredeyse her kuşakta 1 milyarın altından yüz milyarlarca parametreye kadar boyutlar yayımlanır. "A" harfi, uzman karışımı modellerde aktif parametreyi gösterir.
:::

## LLaMA tarzı iskelet

İlk Qwen modelleri, LLaMA'nın yaygınlaştırdığı iskeleti kullanır: normalizasyon için RMSNorm, ileri besleme için SwiGLU ve konum bilgisi için RoPE. Bu üç parçanın ne yaptığı [LLaMA mimarisi](./llama-architecture) konusunda Python örnekleriyle anlatılır. Qwen3 teknik raporu da yoğun modellerin GQA, SwiGLU, RoPE ve ön normalizasyonlu RMSNorm kullandığını açıkça yazar.

Qwen'i LLaMA'dan ayıran ilk küçük fark dikkat katmanındadır. Dikkat (**attention**), her token'ın önceki token'lara bakıp hangilerinin önemli olduğuna karar verdiği mekanizmadır. Her dikkat başlığı üç vektör kullanır: sorgu (**query**), anahtar (**key**) ve değer (**value**). Bu vektörler, token vektörünün birer matrisle çarpılmasıyla üretilir. Dikkat ilerideki bir bölümde ayrıntılı anlatılacak; bu bölümdeki kısa anlatımı [Dikkat başlıkları](./attention-heads) konusundadır.

Kuşaklar boyunca dikkat katmanındaki değişiklikler şöyledir:

- **QKV sapması** (**QKV bias**): Qwen1.5'in model kartı, sorgu, anahtar ve değer matrislerine birer sapma (**bias**) terimi eklendiğini söyler. Sapma, çarpımın sonucuna eklenen sabit bir sayı listesidir; doğru denklemindeki "+ b" gibi düşünebilirsiniz. LLaMA bu terimleri kullanmaz.
- **GQA**: Qwen2'den itibaren birkaç sorgu başlığı aynı anahtar-değer başlığını paylaşır. Bu, metin üretirken saklanan KV önbelleğini küçültür. KV önbelleği [Özbağlanımlı modelleme](./autoregressive-modeling) konusunda anlatılır.
- **QK-Norm**: Qwen3 raporu, QKV sapmasının kaldırıldığını ve yerine kararlı eğitim için sorgu ve anahtar vektörlerine ayrıca normalizasyon uygulandığını (QK-Norm) söyler. Çok büyük dikkat puanlarının eğitimi bozmasını önlemeye yarar. Eğitim kararlılığı [Eğitim kararlılığı](./training-stability) konusunda anlatılır.

::: tip Akılda tutun
Qwen'in yoğun modelleri, LLaMA'nın RMSNorm, SwiGLU ve RoPE iskeleti üzerine kuruludur. Kuşaklar arasındaki farklar dikkat katmanındaki ayrıntılardadır: QKV sapması, GQA ve Qwen3'teki QK-Norm.
:::

## Büyük sözlük ve çok dillilik

Bir dil modeli metni okumadan önce onu token'lara böler. Modelin tanıdığı bütün token'ların listesine sözlük (**vocabulary**) denir. Sözlük ne kadar büyükse, uzun ve sık kullanılan parçalar tek bir token olarak sözlükte bulunabilir. Bu da aynı metnin daha az token'la ifade edilmesi demektir. Sözlüğün etkisi [Sözlük boyutu](./vocabulary-size), token'lara bölme süreci ise [Tokenizasyon hattı](./tokenization-pipeline) konusunda anlatılır.

İlk LLaMA ve Llama 2, 32 bin token'lık bir sözlük kullanıyordu. Qwen-7B'nin model kartı ise 150 binden fazla token'lık bir sözlük kullandığını söyler ve bunu "çok dilli kullanıma daha uygun" diye açıklar. Kart, sözlüğün Çince, İngilizce ve kod verisini verimli kodlamak için tasarlandığını, sayıların tek tek rakamlara bölündüğünü ve OpenAI'ın tiktoken kütüphanesini kullandığını belirtir. Qwen3 raporu sözlük boyutunu 151.669 olarak verir. Qwen3.5'in config dosyasında ise bu değer 248.320'ye çıkmıştır.

Desteklenen diller de her kuşakta arttı:

| Kuşak | Kaynağa göre dil sayısı |
| --- | --- |
| Qwen2.5 | 29'dan fazla dil (sürüm duyurusu) |
| Qwen3 | 119 dil ve lehçe (teknik rapor) |
| Qwen3.5 | 201 dil ve lehçe (model kartı) |

### Sözlük, Türkçe için neden önemli?

Türkçe sondan eklemeli bir dildir: "evlerimizden" tek bir sözcüktür ama içinde kök ve dört ek vardır. Sözlükte bu eklerin kalıpları yoksa, sözcük çok sayıda küçük parçaya bölünür. Aşağıdaki kod bu etkiyi oyuncak iki sözlükle gösterir. Gerçek tokenizer'lar BPE adlı bir algoritma kullanır; burada sade olsun diye "her adımda sözlükteki en uzun parçayı al" kuralını kullanıyoruz. Sözlükler yalnızca örnek içindir.

```python
def parcala(kelime, sozluk):
    parcalar = []
    i = 0
    while i < len(kelime):
        for j in range(len(kelime), i, -1):
            if kelime[i:j] in sozluk or j == i + 1:
                parcalar.append(kelime[i:j])
                i = j
                break
    return parcalar

kucuk_sozluk = {"ev", "er", "in", "den", "iz", "le"}
buyuk_sozluk = kucuk_sozluk | {"evler", "imiz", "imizden", "ler", "gel", "ecek", "mişsiniz"}

for kelime in ["evlerimizden", "gelecekmişsiniz"]:
    for ad, sozluk in [("küçük", kucuk_sozluk), ("büyük", buyuk_sozluk)]:
        p = parcala(kelime, sozluk)
        print(f"{kelime:<16} {ad} sözlük: {len(p):>2} token {p}")
```

```text
evlerimizden     küçük sözlük:  7 token ['ev', 'le', 'r', 'i', 'm', 'iz', 'den']
evlerimizden     büyük sözlük:  2 token ['evler', 'imizden']
gelecekmişsiniz  küçük sözlük: 12 token ['g', 'e', 'le', 'c', 'e', 'k', 'm', 'i', 'ş', 's', 'in', 'iz']
gelecekmişsiniz  büyük sözlük:  3 token ['gel', 'ecek', 'mişsiniz']
```

`parcala` fonksiyonu sözcüğün başından başlar ve sözlükte bulunan en uzun parçayı arar. `range(len(kelime), i, -1)` uzun parçalardan kısaya doğru dener. Hiçbir parça sözlükte yoksa (`j == i + 1` koşulu) tek bir harfi token olarak alır. Küçük sözlükle "gelecekmişsiniz" 12 token'a, büyük sözlükle 3 token'a bölünür.

Bu fark üç yerde hissedilir. Birincisi maliyettir: API'ler ücreti token başına alır. İkincisi bağlamdır: aynı bağlam penceresine daha az Türkçe metin sığar. Üçüncüsü öğrenmedir: tek tek harflere bölünmüş bir sözcüğün anlamını öğrenmek model için daha zordur. Çok dilli modellerin bu sorunla nasıl başa çıktığı [Çok dilli modeller](./multilingual-models) konusunda anlatılır.

::: warning Büyük sözlük, Türkçenin iyi desteklendiği anlamına gelmez
Sözlüğün büyük olması, Türkçe eklerin sözlükte yer aldığını garanti etmez. Sözlük, eğitim verisinde sık geçen parçalardan oluşur. Bir modelin Türkçe metni kaç token'a böldüğünü ve Türkçe görevde ne kadar iyi olduğunu, kendi örneklerinizle ölçerek öğrenin.
:::

### Büyük sözlüğün bedeli

Sözlükteki her token için modelde bir gömme vektörü (**embedding**) durur. Gömme vektörü, token'ı temsil eden uzun bir sayı listesidir; uzunluğu modelin gizli boyutuna eşittir. Yani gömme tablosu sözlük boyutu × gizli boyut kadar parametre tutar. Aşağıdaki kod, bu tablonun üç Qwen modelindeki payını config değerleriyle hesaplar. Toplam parametreler model kartlarındaki yuvarlak değerlerdir.

```python
modeller = [
    ("Qwen3-0.6B", 151936, 1024, 0.6e9),
    ("Qwen3-8B", 151936, 4096, 8.2e9),
    ("Qwen3.5-397B-A17B", 248320, 4096, 397e9),
]

for ad, sozluk, gizli, toplam in modeller:
    gomme = sozluk * gizli
    print(f"{ad:<18} gömme tablosu: {gomme / 1e6:7.1f} M parametre, payı %{100 * gomme / toplam:.1f}")
```

```text
Qwen3-0.6B         gömme tablosu:   155.6 M parametre, payı %25.9
Qwen3-8B           gömme tablosu:   622.3 M parametre, payı %7.6
Qwen3.5-397B-A17B  gömme tablosu:  1017.1 M parametre, payı %0.3
```

Config dosyasındaki sözlük boyutu (151.936), raporun verdiği 151.669'dan biraz büyüktür. Tablo, hesaplamada kolaylık için yuvarlak bir sayıya doldurulmuştur. En küçük modelde gömme tablosu tek başına parametrelerin dörtte birini tutar. Qwen3-0.6B'nin model kartı da gömme dışı parametreleri ayrıca 0,44 milyar diye verir. Bu yüzden küçük Qwen3 modellerinde girişteki gömme tablosu ile çıkıştaki tablo aynı ağırlıkları paylaşır (config'te `tie_word_embeddings: true`). 8B'de bu paylaşım yoktur ve çıkış tablosu ikinci bir 622 milyon parametre ekler. Büyük modellerde ise tablonun payı önemsiz hale gelir.

::: tip Akılda tutun
Büyük sözlük, çok dilli metni daha az token'la ifade eder ama gömme tablosunu büyütür. Küçük modellerde bu tablo parametrelerin önemli bir kısmını tuttuğu için giriş ve çıkış tabloları paylaşılır.
:::

## Yoğun ve uzman karışımı modeller

Qwen, uzman karışımını (**mixture of experts**, **MoE**) erken benimseyen ailelerden biridir. İlk MoE modeli Qwen1.5-MoE-A2.7B, Mart 2024'te geldi; model kartına göre toplam 14,3 milyar parametresinin 2,7 milyarı aktiftir. MoE'de ileri besleme bloğu birden fazla "uzmana" bölünür ve bir yönlendirici her token'ı bunlardan yalnızca birkaçına gönderir. Böylece model çok parametre taşır ama her token için az hesap yapar. Fikrin kendisi [Uzman karışımı](./mixture-of-experts) konusunda, yönlendiricinin ayrıntısı [Uzman ve yönlendirici ağlar](./expert-and-router-networks) konusunda anlatılır.

Qwen3 raporu MoE tasarımını şöyle tarif eder: 128 uzman, her token için 8 aktif uzman ve ortak uzman yok. Raporun ifadesiyle Qwen3-MoE tasarımı, Qwen2.5-MoE'den farklı olarak ortak uzmanları dışarıda bırakır ve uzmanların özelleşmesini teşvik etmek için bütün toplu iş (**batch**) üzerinden hesaplanan bir yük dengeleme kaybı kullanır. Yük dengeleme, bazı uzmanların hep seçilip diğerlerinin boş kalmasını önlemeye yarar.

Qwen3.5 ile tasarım daha da seyrekleşti. Qwen3.5-397B-A17B'nin model kartına göre her MoE katmanında 512 uzman vardır ve her token için 10 yönlendirilen uzman ile 1 ortak uzman çalışır. 397 milyar parametrenin yalnızca 17 milyarı, yani yaklaşık %4'ü bir token için aktiftir.

| Model | Toplam | Aktif | Uzman | Token başına uzman |
| --- | --- | --- | --- | --- |
| Qwen1.5-MoE-A2.7B | 14,3B | 2,7B | model kartında | model kartında |
| Qwen3-30B-A3B | 30B | 3B | 128 | 8 |
| Qwen3-235B-A22B | 235B | 22B | 128 | 8 |
| Qwen3.5-397B-A17B | 397B | 17B | 512 | 10 + 1 ortak |
| Qwen3.8-2.4T-A95B | 2,4T | 95B | 512 | 10 + 1 ortak |

::: warning MoE modelinin bellek ihtiyacı toplam parametreye göredir
Qwen3-30B-A3B, her token için 3 milyar parametre çalıştırdığı için hızlıdır. Ama 30 milyar parametrenin hepsi bellekte durmalıdır. 16 bitlik sayılarla bu yaklaşık 60 GB eder. Aktif parametreye bakıp "3B'lik model dizüstünde çalışır" diye düşünmeyin. Bu fark [Seyrek ve yoğun modeller](./sparse-and-dense-models) konusunda anlatılır.
:::

::: tip Akılda tutun
Qwen'in MoE modelleri giderek seyrekleşti: Qwen3'te 128 uzmandan 8'i, Qwen3.5'te 512 uzmandan 10'u ve bir ortak uzman çalışır. Hız aktif, bellek toplam parametreye bağlıdır.
:::

## Düşünme modu

Qwen3 raporu, ailenin bir başka yeniliğini öne çıkarır: düşünme modu (**thinking mode**) ile düşünmeme modunu (**non-thinking mode**) tek bir modelde birleştirmek. Düşünme modunda model, cevabı vermeden önce uzun bir akıl yürütme metni üretir. Düşünmeme modunda doğrudan cevap verir. Kullanıcı modeli değiştirmeden ikisi arasında geçiş yapabilir. Akıl yürüten modeller ve "düşünme token'ları" [Akıl yürüten modeller](./reasoning-models) konusunda anlatılır.

Temmuz 2025'teki Qwen3-2507 güncellemesinde ekip bu yaklaşımdan kısmen döndü ve 235B-A22B ile 30B-A3B için ayrı "Instruct" ve "Thinking" sürümleri yayımladı. Qwen3.5 ve Qwen3.8-27B model kartları ise yine tek modelde düşünme ve düşünmeden cevap verme seçeneği sunar. Qwen3.8-2.4T-A95B kartı ise düşünmeden cevap vermenin yalnızca barındırılan Qwen3.8-Max sürümünde olduğunu belirtir.

::: tip Akılda tutun
Qwen3 ile aile, uzun akıl yürütmeyi açılıp kapanabilen bir mod haline getirdi. Hangi sürümde nasıl açılıp kapandığını her modelin kartından kontrol edin.
:::

## Qwen3.5: hibrit katman düzeni

Şubat 2026'da gelen Qwen3.5, ailenin en büyük mimari değişikliğidir. Eylül 2025'teki Qwen3-Next'te denenen fikir, Qwen3.5 ile bütün aileye yayıldı: katmanların çoğunda klasik dikkat yerine **doğrusal dikkat** (**linear attention**) kullanılır.

Klasik dikkatte her yeni token, önceki bütün token'ların anahtar ve değer vektörlerine bakar. Bu vektörler KV önbelleğinde saklanır ve metin uzadıkça önbellek de büyür. Doğrusal dikkatte ise geçmiş, sabit boyutlu bir "durum" içinde özetlenir. Her yeni token bu durumu günceller ve yalnızca ona bakar. Bir toplantıyı düşünün: klasik dikkat her sözü kelimesi kelimesine kaydeder, doğrusal dikkat ise tek sayfalık bir özet tutar ve her yeni sözde özeti günceller. Özet sabit boyutludur ama bazı ayrıntılar kaybolabilir.

Qwen3.5 bu iki yaklaşımı birleştirir. Model kartındaki düzen şöyledir:

<LlmQwenHybridLayoutDiagram />

- **Gated DeltaNet**: Qwen3.5'teki doğrusal dikkat türüdür. "Gated" (kapılı) sözcüğü, eski bilginin ne kadarının unutulacağını öğrenilen bir kapının belirlediğini anlatır. Katmanların dörtte üçü bu türdendir.
- **Gated Attention**: Klasik tam dikkattir, çıktısına bir kapı eklenmiştir (config'te `attn_output_gate: true`). Her dört katmandan biri bu türdendir ve uzaktaki ayrıntıları kesin olarak bulmayı sağlar. 397B-A17B'de 32 sorgu başlığı ve yalnızca 2 KV başlığı vardır.
- Her katmanın ileri besleme kısmı bir MoE bloğudur.

Bu düzenin faydası uzun bağlamdadır. KV önbelleği yalnızca tam dikkat katmanlarında büyüdüğü için, 60 katmanın yalnızca 15'i bağlamla birlikte büyüyen bellek tutar. Model kartına göre Qwen3.5 262.144 token'lık bağlamı doğal olarak destekler ve RoPE ölçekleme yöntemiyle yaklaşık 1 milyon token'a genişletilebilir. 262 bin token, kabaca birkaç yüz sayfalık bir kitaba denk gelir; bağlam uzunluğu [Bağlam uzunluğu](./context-length) konusunda anlatılır.

Qwen3.5'in iki özelliği daha vardır. Birincisi, model kartına göre metin ve görsel token'larla erken kaynaştırma (**early fusion**) yöntemiyle eğitilmiştir; yani ayrı bir görsel model değil, baştan çok modlu bir modeldir. Çok modlu modeller [Çok modlu LLM'ler](./multimodal-llms) konusunda anlatılır. İkincisi, çok token'lı tahmin (**multi-token prediction**, **MTP**) için eğitilmiş bir ek katman taşır. Model kartı bu katmanın spekülatif kod çözmede kullanılmasını önerir; bu yöntem [Spekülatif kod çözme](./speculative-decoding) konusunda anlatılır.

Ağustos 2026'da gelen Qwen3.8 aynı hibrit düzeni korur. Qwen3.8-2.4T-A95B'nin kartı 92 katmanı 23 grup halinde verir. Qwen3.8-Flash-Next ise tam dikkat katmanlarının yerine "Qwen Sparse Attention" adlı seyrek bir dikkat koyan yeni bir düzen tanıtır. Kart, bunun mikro bloklar düzeyinde seçim yaparak uzun bağlam gecikmesini azalttığını söyler.

::: warning Doğrusal dikkat her şeyi hatırlamaz
Doğrusal dikkatin sabit boyutlu durumu, çok uzun bir metindeki her ayrıntıyı saklayamaz. Qwen3.5'in dört katmandan birinde tam dikkati koruması bu yüzdendir. Uzun bir belgeden tek bir sayıyı ya da adı bulmak gibi işlerde, hibrit bir modelin başarısını kendi uzun belgelerinizle test edin.
:::

::: tip Akılda tutun
Qwen3.5, katmanların dörtte üçünde sabit boyutlu bir durum tutan Gated DeltaNet'i, dörtte birinde tam dikkati kullanır. Böylece uzun bağlamda bellek, yalnızca tam dikkat katmanlarında büyür.
:::

## Resmi config değerleriyle karşılaştırma

Aşağıdaki tablo Hugging Face'teki resmi `config.json` dosyalarından alınmıştır. Çok modlu modellerde değerler config'in metin kısmından (`text_config`) okunmuştur. Bağlam sütunu model kartında "doğal olarak" desteklendiği söylenen değerdir; config'teki `max_position_embeddings` farklıysa parantez içinde verilmiştir.

| Model | Katman | Gizli boyut | Dikkat başlığı | KV başlığı | Sözlük (config) | Bağlam |
| --- | --- | --- | --- | --- | --- | --- |
| Qwen-7B | 32 | 4.096 | 32 | 32 | 151.936 | 8.192 (config: 32.768) |
| Qwen2-7B | 28 | 3.584 | 28 | 4 | 152.064 | 131.072 |
| Qwen2.5-7B | 28 | 3.584 | 28 | 4 | 152.064 | 131.072 |
| Qwen3-0.6B | 28 | 1.024 | 16 | 8 | 151.936 | 32.768 (config: 40.960) |
| Qwen3-8B | 36 | 4.096 | 32 | 8 | 151.936 | 32.768 (config: 40.960) |
| Qwen3-30B-A3B | 48 | 2.048 | 32 | 4 | 151.936 | 32.768 (config: 40.960) |
| Qwen3-235B-A22B | 94 | 4.096 | 64 | 4 | 151.936 | 32.768 (config: 40.960) |
| Qwen3.5-27B | 64 | 5.120 | 24 | 4 | 248.320 | 262.144 |
| Qwen3.5-397B-A17B | 60 | 4.096 | 32 | 2 | 248.320 | 262.144 |
| Qwen3.8-2.4T-A95B | 92 | 8.192 | 64 | 4 | 248.320 | 262.144 |

Qwen-7B satırındaki 8.192, config dosyasındaki `seq_length` alanından gelir. Qwen3 satırlarında model kartı 32.768 token'ı doğal bağlam olarak verir ve YaRN adlı ölçekleme yöntemiyle 131.072 token'a kadar doğrulandığını söyler. Qwen3 raporunun tablosu ise 4B ve üstü modeller için 128K yazar; bu değer YaRN ile ulaşılan uzunluğu gösterir. Qwen3.5 ve Qwen3.8 satırlarında dikkat başlığı ve KV başlığı yalnızca tam dikkat katmanları içindir.

Tablodan okunan eğilimler: KV başlık sayısı modeller büyüse de 2 ile 8 arasında kalır. Sözlük Qwen3.5 ile yaklaşık 152 binden 248 bine çıkar. Katman sayısı 397 milyar parametreli modelde bile 60'tır; büyüme, katmanlardan çok uzman sayısından gelir.

::: warning Config ile model kartı farklı şeyler söyleyebilir
Qwen3'ün config dosyasında `max_position_embeddings` 40.960'tır, model kartı ise doğal bağlamı 32.768 olarak verir. Config'teki değer, konum hesabının teknik sınırıdır. Modelin hangi uzunlukta güvenilir çalıştığını model kartından okuyun.
:::

## Lisanslar

Qwen modellerinin lisansı kuşağa ve boyuta göre değişir. Hugging Face'teki model kartlarına göre:

| Model | Lisans |
| --- | --- |
| Qwen (1. kuşak), Qwen2-72B | Tongyi Qianwen lisansı |
| Qwen2.5-3B | Qwen Research lisansı |
| Qwen2.5-72B | Qwen lisansı |
| Qwen2.5'in diğer boyutları | Apache 2.0 |
| Qwen3, Qwen3-Next, Qwen3.5, Qwen3.6 | Apache 2.0 |
| Qwen3.8-27B | Apache 2.0 |
| Qwen3.8-Flash-Next | Qwen Community License 1.0 |
| Qwen3.8-2.4T-A95B | "qwen3.8-max" adlı özel lisans |

Qwen3 deposunun README dosyası, Qwen3'ün bütün açık ağırlıklı modellerinin Apache 2.0 lisanslı olduğunu söyler. Qwen3.8 ile büyük model için yeniden özel bir lisansa dönüldü. Qwen3.8-2.4T-A95B'nin lisans metni, aylık 100 milyondan fazla kullanıcısı ya da aylık 20 milyon doları aşan geliri olan ürünlerde model adının arayüzde gösterilmesini ister. Modeli bir hizmet (**Model-as-a-Service**) ya da yapay zeka çalışma asistanı olarak sunan ve toplam geliri 50 milyon doları aşan şirketlerden de ayrı koşullar ister.

::: danger "Qwen Apache 2.0'dır" genellemesine güvenmeyin
Aynı kuşak içinde bile lisanslar farklıdır: Qwen2.5-72B ve 3B, kuşağın geri kalanından farklı lisanslarla gelir; Qwen3.8'in 27B modeli Apache 2.0, büyük modeli ise özel lisanslıdır. Bir Qwen modelini ürüne koymadan önce o modelin Hugging Face sayfasındaki `LICENSE` dosyasını okuyun. Modelden türettiğiniz ince ayarlı sürümler de çoğunlukla aynı lisans koşullarına bağlıdır.
:::

## Qwen ne işe yarar?

- **Çok dilli uygulamalar**: Büyük sözlük ve 119-201 dil desteği, Qwen'i İngilizce dışındaki dillerde çalışan uygulamalar için güçlü bir aday yapar. Türkçe için de denemeye değer, ama sonucu kendi verinizle ölçün.
- **Her donanıma bir boyut**: 0,6B ya da 0,8B'lik modeller telefonda, 8B-9B'lik modeller tek bir tüketici GPU'sunda, 30B-A3B gibi MoE modeller ise iş istasyonlarında çalışabilir. Küçük modeller [Küçük dil modelleri](./small-language-models) konusunda anlatılır.
- **İnce ayar için başlangıç noktası**: Apache 2.0 lisanslı Qwen3 ve Qwen3.5 modelleri, kendi alanınıza uyarlanmış bir model için hukuki açıdan rahat bir başlangıçtır. İnce ayar ilerideki bir bölümde ayrıntılı anlatılacak.
- **Kod ve ajan görevleri**: Qwen3.8 model kartları, kod ve ajan testlerinde ölçülmüş çok sayıda sonuç verir. Bu sonuçlar şirketin kendi ölçümleridir; bağımsız değerlendirmelerle karşılaştırın.

::: warning Model kartındaki skorlar şirketin kendi ölçümüdür
Qwen model kartları geniş benchmark tabloları içerir. Bu tablolar farklı ayarlarla, bazen şirket içi testlerle hazırlanır ve başka modellerin skorları farklı kaynaklardan alınabilir. Bir modeli seçmeden önce kendi görevinize benzeyen bir test kümesiyle ölçün. Yol haritası [Model değerlendirme ve doğrulama](./model-evaluation) konusundadır.
:::

::: tip Akılda tutun
Qwen'in güçlü yanları geniş boyut yelpazesi, büyük çok dilli sözlüğü ve çoğu modelin Apache 2.0 lisansıdır. Zayıf noktası, kuşaktan kuşağa ve boyuttan boyuta değişen lisanslardır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Sözlük | Vocabulary | Modelin tanıdığı bütün token'ların listesi. |
| Gömme vektörü | Embedding | Bir token'ı temsil eden, gizli boyut uzunluğundaki sayı listesi. |
| Bağlı gömme | Tied embeddings | Giriş gömme tablosu ile çıkış tablosunun aynı ağırlıkları paylaşması. |
| QKV sapması | QKV bias | Sorgu, anahtar ve değer hesabına eklenen sabit terimler. |
| QK-Norm | Query-key normalization | Sorgu ve anahtar vektörlerine ayrıca uygulanan normalizasyon. |
| Uzman karışımı | Mixture of experts (MoE) | Her token için birkaç uzman bloğun seçilip çalıştırıldığı yapı. |
| Ortak uzman | Shared expert | Yönlendiriciden bağımsız olarak her token'ın geçtiği uzman. |
| Yük dengeleme kaybı | Load balancing loss | Uzmanların dengeli kullanılmasını teşvik eden ek eğitim hedefi. |
| Düşünme modu | Thinking mode | Modelin cevaptan önce uzun bir akıl yürütme metni ürettiği çalışma biçimi. |
| Doğrusal dikkat | Linear attention | Geçmişi sabit boyutlu bir durumda özetleyen, belleği bağlamla büyümeyen dikkat türü. |
| Gated DeltaNet | Gated DeltaNet | Qwen3.5'te kullanılan, unutmayı bir kapıyla denetleyen doğrusal dikkat türü. |
| Erken kaynaştırma | Early fusion | Metin ve görsel token'ların baştan aynı modelle birlikte eğitilmesi. |
| Çok token'lı tahmin | Multi-token prediction (MTP) | Modelin bir adımda birden fazla sonraki token'ı tahmin etmeyi öğrenmesi. |

## Özet

::: tip Özet
- Qwen, Alibaba'nın Qwen ekibinin Ağustos 2023'te başlattığı açık ağırlıklı LLM ailesidir. Qwen1.5, 2, 2.5, 3, 3.5 ve 3.8 kuşakları geldi.
- Yoğun modeller LLaMA tarzı iskeleti kullanır: RMSNorm, SwiGLU, RoPE. Qwen2 ile GQA, Qwen3 ile QK-Norm geldi.
- Aile başından beri 150 binden büyük bir sözlük kullanır; Qwen3.5'te bu 248 bine çıktı. Desteklenen diller 29'dan 119'a, sonra 201'e yükseldi.
- Büyük sözlük metni daha az token'la ifade eder ama küçük modellerde gömme tablosu parametrelerin önemli bir kısmını tutar.
- MoE modelleri giderek seyrekleşti: Qwen3'te 128 uzmandan 8'i, Qwen3.5'te 512 uzmandan 10'u ve bir ortak uzman çalışır.
- Qwen3.5, katmanların dörtte üçünde Gated DeltaNet, dörtte birinde tam dikkat kullanan hibrit bir düzene geçti.
- Lisanslar modele göre değişir: Qwen3 ve Qwen3.5 Apache 2.0'dır; Qwen3.8'in büyük modeli özel lisanslıdır.
:::

## Kaynaklar

- [Bai ve diğerleri (2023): Qwen Technical Report](https://arxiv.org/abs/2309.16609)
- [Qwen Team (2025): Qwen3 Technical Report](https://arxiv.org/abs/2505.09388)
- [Qwen ekibi: Qwen2.5 duyurusu](https://qwenlm.github.io/blog/qwen2.5/)
- [Hugging Face: Qwen/Qwen3.5-397B-A17B model kartı](https://huggingface.co/Qwen/Qwen3.5-397B-A17B)
- [Hugging Face: Qwen/Qwen3.8-2.4T-A95B model kartı](https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B)
- [GitHub: QwenLM/Qwen3.8 README (sürüm duyuruları)](https://github.com/QwenLM/Qwen3.8)
