---
title: LLaMA mimarisi (LLaMA Architecture)
description: Meta'nın LLaMA ailesinin 2023-2025 zaman çizelgesi, LLaMA'yı GPT tarzı modellerden ayıran ön normalizasyon ve RMSNorm, SwiGLU, RoPE ve gruplanmış sorgu dikkati, Python'da RMSNorm, RoPE ve parametre sayımı, resmi config değerleriyle karşılaştırma tablosu, Llama 4'teki uzman karışımı geçişi ve topluluk lisansının koşulları.
---

# LLaMA mimarisi (LLaMA Architecture)

Şubat 2023'te Meta, LLaMA adlı bir dil modeli ailesi yayımladı. Ağırlıkları indirilebilen bu modeller kısa sürede açık model dünyasının ortak iskeleti oldu: Mistral, Qwen ve daha birçok aile, katmanlarını LLaMA'nın seçtiği parçalarla kurdu. Bu sayfada LLaMA ailesinin nasıl geliştiğini, bir LLaMA katmanının içinde ne olduğunu ve bu modelleri hangi lisans koşullarıyla kullanabileceğinizi göreceksiniz.

::: info Bu konuda
- LLaMA'yı kim yaptı, aile 2023'ten 2025'e nasıl gelişti?
- Bir LLaMA katmanı: ön normalizasyon ve RMSNorm, SwiGLU, RoPE
- Gruplanmış sorgu dikkati (GQA) ve neden bellek kazandırdığı
- Python'da RMSNorm, RoPE döndürmesi ve Llama 3.1 8B'nin parametre sayımı
- Resmi config dosyalarından bir karşılaştırma tablosu
- Llama 4 ile uzman karışımına geçiş ve 2026'daki durum
- Lisans koşulları ve LLaMA modellerinin nerede işe yaradığı
:::

## LLaMA nedir, kim yaptı?

LLaMA, Meta'nın yapay zeka araştırma ekibinin geliştirdiği bir büyük dil modeli (**LLM**) ailesidir. Adı ilk sürümde "Large Language Model Meta AI" sözcüklerinden gelir ve büyük harflerle **LLaMA** yazılır. Llama 2'den itibaren Meta adı **Llama** olarak yazmaya başladı. Bu sayfada ailenin genelinden söz ederken başlıktaki yazımı, belirli bir sürümden söz ederken o sürümün resmi adını kullanacağız.

LLaMA bir yalnızca kod çözücü (**decoder-only**) modeldir. Yani [GPT mimarisi](./gpt-architecture) gibi metni soldan sağa okur ve her adımda bir sonraki parçayı tahmin eder. Bu parçalara token (Türkçesiyle belirteç) denir: bir sözcük, sözcüğün bir kısmı ya da bir noktalama işareti olabilir. Model, ilk token'dan son token'a kadar aynı katman yığınını çalıştırır ve sonunda sözlükteki her token için bir olasılık üretir. Bu döngünün ayrıntıları [Sonraki token tahmini](./next-token-prediction) ve [Özbağlanımlı modelleme](./autoregressive-modeling) konularında anlatılır.

LLaMA'yı özel yapan, yeni bir mimari icat etmesi değildi. İlk makale (Touvron ve diğerleri, Şubat 2023), daha önce farklı modellerde denenmiş üç iyileştirmeyi tek bir tarifte topladı ve bu tarifle eğitilen modellerin ağırlıklarını araştırmacılara açtı. Makalenin kendi ifadesiyle LLaMA, yalnızca herkese açık verilerle eğitildi. Bu tarif o kadar iyi çalıştı ki sonraki açık modellerin çoğu onu temel aldı.

::: tip Akılda tutun
LLaMA, GPT gibi yalnızca kod çözücü bir modeldir. Farkı, katmanın içindeki parçaların seçimindedir: RMSNorm, SwiGLU ve RoPE. Bu üçlü, sonraki açık modellerin çoğunun ortak iskeleti oldu.
:::

## Ailenin zaman çizelgesi

Aşağıdaki tablo, Meta'nın Llama markasıyla yayımladığı başlıca kuşakları gösterir. "7B" gibi ifadelerdeki B, İngilizcedeki *billion* (milyar) sözcüğünden gelir ve modeldeki parametre sayısını gösterir. Parametre, modelin eğitimde öğrendiği tek bir sayıdır. 7B, yaklaşık 7 milyar sayı demektir. Parametrenin ne olduğu [Model parametreleri](./model-parameters) konusunda anlatılır.

Bağlam uzunluğu ise modelin tek seferde okuyabildiği en fazla token sayısıdır. Türkçe ve İngilizce metinde bir token ortalama 3-4 karaktere denk gelir. Bu kabaca hesapla 2K (2.048) token yaklaşık 3-4 sayfa, 128K token ise birkaç yüz sayfalık bir kitap eder. Ayrıntısı [Bağlam uzunluğu](./context-length) konusundadır.

| Kuşak | Yayın tarihi | Boyutlar | Bağlam | Öne çıkan değişiklik |
| --- | --- | --- | --- | --- |
| LLaMA | 24 Şubat 2023 | 7B, 13B, 33B, 65B | 2.048 | RMSNorm, SwiGLU, RoPE; 1-1,4 trilyon token |
| Llama 2 | 18 Temmuz 2023 | 7B, 13B, 70B | 4.096 | 2 trilyon token; 34B ve 70B'de GQA; ticari kullanım |
| Llama 3 | 18 Nisan 2024 | 8B, 70B | 8.192 | 128K'lık yeni sözlük; tüm boyutlarda GQA |
| Llama 3.1 | 23 Temmuz 2024 | 8B, 70B, 405B | 128K | 15 trilyonu aşan token; 405B'lik açık model |
| Llama 3.2 | 25 Eylül 2024 | 1B, 3B; 11B, 90B görsel | 128K | Telefon boyutunda modeller ve görsel girdi |
| Llama 3.3 | 6 Aralık 2024 | 70B | 128K | 70B için yenilenmiş talimat modeli |
| Llama 4 | 5 Nisan 2025 | Scout 109B, Maverick 400B | 10M ve 1M | Uzman karışımı (MoE), yerel olarak çok modlu |

<LlmLlamaTimelineDiagram />

İlk LLaMA'nın ağırlıkları başvuru üzerine yalnızca araştırmacılara verildi; ticari kullanım yasaktı. Buna rağmen ağırlıklar kısa sürede internete sızdı ve çok sayıda topluluk projesinin başlangıç noktası oldu. Llama 2 ile Meta yaklaşımını değiştirdi ve ağırlıkları ticari kullanıma izin veren kendi lisansıyla dağıtmaya başladı.

Llama 4'ten sonra durum değişti. Kasım 2026 itibarıyla Meta'nın Hugging Face hesabındaki son Llama ağırlıkları Nisan 2025 tarihli Llama 4 Scout ve Maverick'tir. Llama 4 ile duyurulan, yaklaşık 2 trilyon parametreli Behemoth modeli yayımlanmadı. Meta'nın 2026'daki açık ağırlıklı modelleri ise Llama adını taşımıyor: Ağustos 2026'da Apache 2.0 lisanslı, 30 milyar parametreli yoğun Muse Glimmer, 15 Ekim 2026'da da 816 milyar toplam, 42 milyar aktif parametreli Muse Spark Open yayımlandı. Muse modellerinin model kartları LLaMA'dan türediklerini söylemez. Bu yüzden bu sayfada Muse'u ayrı bir aile olarak sayıyoruz.

::: warning "Llama 5" haberlerine dikkat edin
2026 boyunca birçok blog "Llama 5 çıktı" ya da "çıkmak üzere" diye yazdı. Kasım 2026 itibarıyla Meta'nın resmi kaynaklarında Llama 5 diye bir model yoktur. Bir modelin varlığını, tarihini ve boyutunu her zaman şirketin kendi duyurusundan ya da Hugging Face'teki resmi model kartından doğrulayın.
:::

::: tip Akılda tutun
LLaMA ailesi 2023'te 2K bağlamlı yoğun modellerle başladı, 2025'te milyonlarca token'lık bağlama sahip uzman karışımı modellere ulaştı. Llama markalı son ağırlıklar Nisan 2025 tarihli Llama 4'tür.
:::

## Bir LLaMA katmanının içi

Bir LLM, aynı yapıdaki bloklardan oluşan bir yığındır. Her bloğa katman (**layer**) denir. Bir katmanı, metni bir sonraki istasyona teslim etmeden önce biraz daha işleyen bir fabrika istasyonu gibi düşünebilirsiniz. Llama 3 8B'de bu istasyondan 32 tane, Llama 3 70B'de 80 tane vardır. Katmanın genel işi [Model katmanları](./model-layers) konusunda anlatılır.

Her token, katmanlara girerken uzun bir sayı listesine çevrilir. Bu listeye gömme vektörü (**embedding**) denir. Llama 3 8B'de her token 4.096 sayılık bir vektördür ve bu sayıya gizli boyut denir. Vektörün her sayısını, token'ın anlamının bir yönünü tutan bir kadran gibi düşünebilirsiniz. Gömme vektörleri [Gömme Vektörleri ve Vektör Veritabanları](../16-embeddings-and-vector-databases/) bölümünde ayrıntılı anlatılır. Şimdilik "her token bir sayı listesidir" demeniz yeterli.

Bir LLaMA katmanında iki alt katman vardır:

1. **Dikkat** (**attention**): Her token, önceki token'lara bakar ve hangilerinin kendisi için önemli olduğuna karar verir. "O" zamirinin hangi ismi gösterdiğini bulmak gibi işler burada yapılır. Dikkat mekanizması ilerideki bir bölümde ayrıntılı anlatılacak. Bu bölümdeki kısa anlatımı [Dikkat başlıkları](./attention-heads) konusundadır.
2. **İleri besleme** (**feed-forward**): Her token kendi vektörünü, diğer token'lara bakmadan, iki-üç büyük matris çarpımıyla dönüştürür. Matris çarpımını, bir sayı listesini kurallı bir şekilde karıştırıp yeni bir sayı listesi üreten bir hesap tablosu gibi düşünebilirsiniz. Modelin öğrendiği bilginin önemli bir kısmı bu matrislerde durur.

<LlmLlamaBlockDiagram />

Şemadaki soldaki çizgiler artık bağlantılardır (**residual connection**). Alt katmanın çıktısı, girdisinin yerine geçmez, girdisine eklenir. Böylece her katman, elindeki vektörü baştan yazmak yerine küçük bir düzeltme ekler. Bu yapı 2017'deki ilk Transformer makalesinden beri vardır ve LLaMA'da değişmedi. LLaMA'nın değiştirdiği, kutuların içidir. Şimdi bu değişiklikleri tek tek görelim.

### 1. Ön normalizasyon ve RMSNorm

Katmanlardan geçen sayılar, eğitim sırasında kontrolsüz biçimde büyüyüp küçülebilir. Çok büyüyen sayılar eğitimi bozar. Bunu önlemek için vektörler belli noktalarda normalize edilir, yani ölçekleri belli bir aralığa çekilir. Mutfak terazisini her tartıdan önce sıfırlamak gibi düşünebilirsiniz.

2017'deki ilk Transformer, normalizasyonu alt katmanın **çıktısına** uyguluyordu. LLaMA makalesi, GPT-3'ten esinlenerek bunu alt katmanın **girdisine** taşıdığını söyler ve sebebini eğitim kararlılığı olarak açıklar. Bu yaklaşıma ön normalizasyon (**pre-normalization**, kısaca **pre-norm**) denir. Şemada her alt katmandan önce bir RMSNorm kutusu olması bundandır.

LLaMA normalizasyon için klasik katman normalizasyonu (**LayerNorm**) yerine onun sadeleştirilmiş hali olan **RMSNorm**'u kullanır. İkisinin farkı şudur:

- **LayerNorm**, vektörün ortalamasını çıkarır, sonra standart sapmaya böler. Sonuçta vektörün ortalaması 0, yayılması 1 olur.
- **RMSNorm**, ortalamayı hiç çıkarmaz. Yalnızca vektörü kendi kareler ortalamasının kareköküne (**root mean square**, RMS) böler. Ortalamayı hesaplamak ve çıkarmak gerekmediği için biraz daha ucuzdur.

Aşağıdaki kod, dört sayılık oyuncak bir vektöre ikisini de uygular. Gerçek modellerde ikisinin de sonunda öğrenilen bir ölçek çarpanı vardır; burada sade olsun diye onu atladık.

```python
import math

def layer_norm(x, eps=1e-5):
    ortalama = sum(x) / len(x)
    varyans = sum((v - ortalama) ** 2 for v in x) / len(x)
    return [(v - ortalama) / math.sqrt(varyans + eps) for v in x]

def rms_norm(x, eps=1e-5):
    rms = math.sqrt(sum(v * v for v in x) / len(x) + eps)
    return [v / rms for v in x]

vektor = [2.0, -1.0, 4.0, 3.0]

print("LayerNorm:", [round(v, 3) for v in layer_norm(vektor)])
print("RMSNorm:  ", [round(v, 3) for v in rms_norm(vektor)])
print("RMSNorm ortalaması:", round(sum(rms_norm(vektor)) / 4, 3))
```

```text
LayerNorm: [0.0, -1.604, 1.069, 0.535]
RMSNorm:   [0.73, -0.365, 1.461, 1.095]
RMSNorm ortalaması: 0.73
```

`eps` (epsilon), sıfıra bölmeyi önleyen çok küçük bir sayıdır. Vektörün ortalaması 2 olduğu için LayerNorm ilk sayıyı tam 0'a çeker ve bütün sayıları ortalamanın etrafına yayar. RMSNorm ise vektörün karelerinin ortalamasını hesaplar: (4 + 1 + 16 + 9) / 4 = 7,5. Bunun karekökü yaklaşık 2,74'tür ve her sayı bu değere bölünür. Sayıların işaretleri ve birbirine oranları aynen korunur, ortalama ise 0 olmaz. Pratikte bu farkın modelin başarısını bozmadığı, buna karşılık hesabı hafiflettiği görüldü. Llama config dosyalarındaki `rms_norm_eps` alanı, koddaki `eps` değerinin karşılığıdır.

::: tip Akılda tutun
LLaMA normalizasyonu alt katmanın girdisine uygular (pre-norm) ve LayerNorm yerine RMSNorm kullanır. RMSNorm ortalamayı çıkarmaz, yalnızca vektörün büyüklüğünü ölçekler.
:::

### 2. SwiGLU ileri besleme

İleri besleme alt katmanı, vektörü önce büyük bir boyuta açar, sonra eski boyutuna geri sıkıştırır. Arada doğrusal olmayan bir fonksiyon, yani aktivasyon fonksiyonu (**activation function**) uygulanır. Aktivasyon olmasaydı art arda yapılan matris çarpımları tek bir matris çarpımına indirgenebilirdi ve model karmaşık ilişkileri öğrenemezdi. İlk Transformer bu iş için ReLU, GPT-2 ise GELU kullanıyordu.

LLaMA, PaLM modelinde de kullanılan **SwiGLU**'yu seçti. SwiGLU'da vektör tek bir yoldan değil, iki paralel yoldan geçer:

- **Kapı yolu**: Vektör bir matrisle çarpılır ve SiLU (Swish) adlı yumuşak bir aktivasyondan geçer.
- **Değer yolu**: Vektör başka bir matrisle çarpılır, aktivasyon uygulanmaz.

İki yolun sonuçları eleman eleman çarpılır, sonra üçüncü bir matrisle eski boyuta indirilir. Kapı yolu, değer yolundaki her sayının ne kadarının geçeceğine karar veren bir vana gibi çalışır. Bu yüzden SwiGLU'da üç ağırlık matrisi vardır; klasik ileri beslemede ise iki tane vardı.

Üçüncü matris parametre sayısını artırmasın diye LLaMA makalesi ara boyutu klasik 4d yerine 2/3 · 4d olarak seçtiğini söyler. Burada d gizli boyuttur. 4.096 için bu yaklaşık 10.923 eder; LLaMA 7B ve Llama 2 7B bunu yuvarlayıp 11.008 kullanır. Llama 3 8B ise daha geniş bir ara boyut seçmiştir: 14.336, yani gizli boyutun 3,5 katı.

::: tip Akılda tutun
SwiGLU, ileri besleme katmanına bir "kapı" ekler: bir yol diğerinin ne kadarının geçeceğini belirler. Üç matris kullandığı için ara boyut biraz küçültülür.
:::

### 3. RoPE: konumu döndürerek eklemek

Dikkat mekanizması kendi başına sözcük sırasını bilmez. "Kedi köpeği kovaladı" ile "köpek kediyi kovaladı" cümlelerinin farkını görebilmesi için her token'a konum bilgisi eklenmelidir. İlk Transformer ve GPT-2, her konuma ait bir vektörü token vektörüne **topluyordu**. Buna mutlak konum gömmesi denir.

LLaMA mutlak konum gömmelerini kaldırır ve yerine döner konum gömmesi (**Rotary Position Embedding**, kısaca **RoPE**) kullanır. RoPE'de vektörün sayıları ikişer ikişer eşlenir ve her çift, düzlemde bir ok gibi düşünülür. Konum m'deki bir token'ın her oku, m ile orantılı bir açıyla döndürülür. Saatin akrebini düşünün: konum ilerledikçe akrep biraz daha döner.

Bu döndürme dikkat hesabında işe yarar. Dikkat, iki vektörün ne kadar aynı yöne baktığını nokta çarpımıyla (**dot product**) ölçer. İki ok da kendi konumlarına göre döndürüldüğünde, aralarındaki açı farkı yalnızca konumların **farkına** bağlı olur. Yani model "3 token önceki sözcük" bilgisini, cümlenin başında da sonunda da aynı şekilde görür. Bunu iki boyutlu tek bir çiftle deneyelim:

```python
import math

def dondur(cift, konum, theta=0.5):
    aci = konum * theta
    x, y = cift
    return (x * math.cos(aci) - y * math.sin(aci),
            x * math.sin(aci) + y * math.cos(aci))

def nokta_carpim(a, b):
    return a[0] * b[0] + a[1] * b[1]

sorgu = (1.0, 0.5)
anahtar = (0.8, -0.2)

for m, n in [(2, 5), (10, 13), (100, 103), (2, 9)]:
    q = dondur(sorgu, m)
    k = dondur(anahtar, n)
    print(f"sorgu konumu {m:>3}, anahtar konumu {n:>3}, fark {n - m}: {nokta_carpim(q, k):.4f}")
```

```text
sorgu konumu   2, anahtar konumu   5, fark 3: 0.6480
sorgu konumu  10, anahtar konumu  13, fark 3: 0.6480
sorgu konumu 100, anahtar konumu 103, fark 3: 0.6480
sorgu konumu   2, anahtar konumu   9, fark 7: -0.8660
```

`dondur` fonksiyonu, bir noktayı orijin etrafında `konum * theta` radyan döndüren standart döndürme formülüdür. `sorgu` ve `anahtar`, dikkat hesabında karşılaştırılan iki vektörün oyuncak halleridir. İlk üç satırda konumlar çok farklıdır (2, 10, 100) ama aradaki fark hep 3'tür; nokta çarpımı da üçünde de aynı çıkar. Son satırda fark 7'ye çıkınca sonuç değişir. RoPE'nin bütün fikri budur: dikkat puanı mutlak konuma değil, iki token arasındaki mesafeye bağlıdır.

Gerçek modelde 128 sayılık bir dikkat başlığı vektörü 64 çifte ayrılır ve her çift farklı bir hızla döner. Yavaş dönen çiftler uzak mesafeleri, hızlı dönenler yakın mesafeleri ayırt eder. Hızları belirleyen taban değer config dosyasında `rope_theta` adıyla durur. Llama 2'de bu değer 10.000'dir. Llama 3 makalesi, uzun bağlamı desteklemek için bu değeri 500.000'e çıkardığını söyler.

::: tip Akılda tutun
RoPE konumu vektöre eklemez, vektörü döndürür. İki token'ın dikkat puanı, aralarındaki mesafeye bağlı olur. Uzun bağlam için dönme hızlarını ayarlayan `rope_theta` büyütülür.
:::

### 4. Gruplanmış sorgu dikkati (GQA)

Dikkat alt katmanı birden fazla dikkat başlığı (**attention head**) ile çalışır. Her başlık metne farklı bir açıdan bakar: biri dilbilgisine, biri isim-zamir ilişkisine odaklanabilir. Her başlık üç vektör kullanır: sorgu (**query**), anahtar (**key**) ve değer (**value**). Kütüphane benzetmesiyle sorgu "ne arıyorum?", anahtar "bu rafta ne var?", değer ise "raftaki kitabın içeriği"dir.

Model metin üretirken, önceki token'ların anahtar ve değer vektörlerini her adımda yeniden hesaplamamak için bellekte saklar. Bu belleğe **KV önbelleği** (**KV cache**) denir ve [Özbağlanımlı modelleme](./autoregressive-modeling) konusunda anlatılır. Uzun bir bağlamda KV önbelleği, modelin kendisinden bile büyük olabilir.

Gruplanmış sorgu dikkati (**grouped-query attention**, **GQA**), birkaç sorgu başlığının aynı anahtar ve değer başlığını paylaşmasıdır. Llama 3 8B'de 32 sorgu başlığı vardır ama yalnızca 8 anahtar-değer (KV) başlığı vardır. Her 4 sorgu başlığı bir KV başlığını ortak kullanır. Böylece KV önbelleği 4 kat küçülür. Llama 2 makalesi GQA'yı yalnızca 34B ve 70B modellerde kullandığını söyler. Llama 3 makalesi ise bütün boyutlarda 8 KV başlığı kullandığını belirtir. GQA'nın çok başlıklı dikkat (MHA) ve çok sorgulu dikkat (MQA) ile karşılaştırması [Dikkat başlıkları](./attention-heads) konusundadır.

::: warning GQA, parametreden çok belleği küçültür
GQA modelin parametre sayısını biraz azaltır ama asıl kazancı çıkarım (**inference**) sırasındadır. Burada çıkarım, eğitilmiş modelin çalıştırılıp cevap üretmesi demektir; Bölüm 3'teki mantıksal çıkarımla karıştırmayın. GQA'nın küçülttüğü şey, uzun bağlamda büyüyen KV önbelleğidir. Kısa prompt'larla yapılan bir testte farkı fark etmeyebilirsiniz.
:::

::: tip Akılda tutun
GQA'da birkaç sorgu başlığı bir anahtar-değer başlığını paylaşır. Llama 3'te 8 KV başlığı vardır. Bu, uzun bağlamda KV önbelleğini birkaç kat küçültür.
:::

## Llama 3'ün sözlüğü

Sözlük (**vocabulary**), modelin tanıdığı bütün token'ların listesidir. LLaMA ve Llama 2, 32.000 token'lık bir sözlük kullanıyordu. Llama 3 bunu 128.000'e çıkardı. Llama 3 makalesine göre bu sözlük, OpenAI'ın tiktoken kütüphanesinden gelen 100 bin token ile İngilizce dışındaki dilleri daha iyi desteklemek için eklenen 28 bin token'dan oluşur. Config dosyasındaki 128.256 değeri, bunlara özel token'lar için ayrılmış 256 yerin eklenmesiyle çıkar.

Büyük sözlüğün faydası sıkıştırmadır. Makaleye göre İngilizce örnek metinde token başına düşen karakter sayısı 3,17'den 3,94'e çıktı. Aynı metin daha az token'la ifade edildiği için model aynı hesapla daha fazla metin okur. Bedeli ise gömme tablosunun büyümesidir. Bu dengeyi [Sözlük boyutu](./vocabulary-size) konusunda ayrıntılı görebilirsiniz.

::: tip Akılda tutun
Llama 3, sözlüğü 32 binden 128 bine çıkardı. Metin daha az token'la ifade edilir ama gömme tablosu büyür.
:::

## Parametreleri config dosyasından saymak

Bir modelin boyutunu "8B" diye okumak kolaydır. Bu sayının nereden geldiğini görmek için Llama 3.1 8B'nin config dosyasındaki değerlerle parametreleri tek tek sayalım. Config dosyası (`config.json`), modelin katman sayısı, gizli boyutu ve başlık sayısı gibi yapısal değerlerini tutan küçük bir metin dosyasıdır.

```python
sozluk = 128256
gizli = 4096
katman = 32
ffn = 14336
q_baslik = 32
kv_baslik = 8
baslik_boyutu = gizli // q_baslik

gomme = sozluk * gizli
dikkat = gizli * gizli * 2 + gizli * (kv_baslik * baslik_boyutu) * 2
swiglu = 3 * gizli * ffn
normlar = 2 * gizli
katman_basina = dikkat + swiglu + normlar
cikis_basi = sozluk * gizli
toplam = gomme + katman * katman_basina + gizli + cikis_basi

print(f"Bir katman: {katman_basina:,}")
print(f"Gömme + çıkış: {gomme + cikis_basi:,}")
print(f"Toplam: {toplam:,}")
```

```text
Bir katman: 218,112,000
Gömme + çıkış: 1,050,673,152
Toplam: 8,030,261,248
```

Kod parça parça şunları sayar:

- `baslik_boyutu`: 4.096 / 32 = 128. Her dikkat başlığı 128 sayılık bir vektörle çalışır.
- `dikkat`: Sorgu ve çıkış matrisleri 4.096 × 4.096'dır. Anahtar ve değer matrisleri ise GQA sayesinde yalnızca 4.096 × (8 × 128) = 4.096 × 1.024'tür.
- `swiglu`: Üç matrisin her biri 4.096 × 14.336'dır.
- `normlar`: Her katmanda iki RMSNorm vardır, her birinin 4.096 ölçek değeri vardır. Döngüden sonra eklenen tek `gizli`, son katmandan sonraki RMSNorm'dur.
- `gomme` ve `cikis_basi`: Girişteki gömme tablosu ve sondaki çıkış başı, her biri 128.256 × 4.096'dır.

Sonuç 8.030.261.248, yani yaklaşık 8,03 milyar parametredir. Bu, Meta'nın Llama 3.1 8B için verdiği sayıyla aynıdır. Toplamın yaklaşık 1,05 milyarının yalnızca sözlükle ilgili iki tablodan geldiğine dikkat edin; büyük sözlüğün bedeli budur.

::: tip Akılda tutun
"8B" gibi bir sayı, config dosyasındaki birkaç değerden çıkarılabilir. Katman sayısı, gizli boyut, ileri besleme boyutu, KV başlık sayısı ve sözlük boyutu parametrelerin neredeyse tamamını belirler.
:::

## Resmi config değerleriyle karşılaştırma

Aşağıdaki tablo, Hugging Face'teki `config.json` dosyalarından alınmıştır. Meta'nın resmi depoları lisans onayı gerektirdiği için değerler, bu dosyaların birebir kopyalarından okundu. Llama 3.1 405B satırı Llama 3 makalesindeki tablodan gelir. Bağlam sütunu config'teki `max_position_embeddings` değeridir; LLaMA 7B için bu değer makaleden ve kaynaklardan alınmıştır.

| Model | Katman | Gizli boyut | Dikkat başlığı | KV başlığı | Sözlük | Bağlam |
| --- | --- | --- | --- | --- | --- | --- |
| LLaMA 7B | 32 | 4.096 | 32 | 32 | 32.000 | 2.048 |
| Llama 2 7B | 32 | 4.096 | 32 | 32 | 32.000 | 4.096 |
| Llama 2 70B | 80 | 8.192 | 64 | 8 | 32.000 | 4.096 |
| Llama 3.1 8B | 32 | 4.096 | 32 | 8 | 128.256 | 131.072 |
| Llama 3.1 70B | 80 | 8.192 | 64 | 8 | 128.256 | 131.072 |
| Llama 3.1 405B | 126 | 16.384 | 128 | 8 | 128.000 + özel | 128K |
| Llama 3.2 1B | 16 | 2.048 | 32 | 8 | 128.256 | 131.072 |
| Llama 4 Scout | 48 | 5.120 | 40 | 8 | 202.048 | 10M (model kartı) |
| Llama 4 Maverick | 48 | 5.120 | 40 | 8 | 202.048 | 1M (model kartı) |

Tablodan üç örüntü çıkar. Birincisi, KV başlık sayısı Llama 2 70B'den itibaren model büyüse de 8'de sabit kalır; bu GQA'dır. İkincisi, katman sayısı ve gizli boyut birlikte büyür: 8B'den 405B'ye katman 4 kat, gizli boyut da 4 kat artar. Üçüncüsü, sözlük her kuşakta büyümüştür: 32 binden 128 bine, Llama 4'te 202 bine.

::: warning Config'teki bağlam değeri her zaman "desteklenen" bağlam değildir
`max_position_embeddings`, modelin konum hesabını yapabildiği en büyük değerdir. Modelin o uzunlukta iyi çalışacağının garantisi değildir. Llama 4 Scout'un config dosyasında bu değer 10.485.760'tır; model kartı ise "10M" der. Bir modelin gerçekten ne kadar uzun bağlamda güvenilir olduğunu öğrenmek için model kartını ve uzun bağlam testlerini okuyun.
:::

::: tip Akılda tutun
Bir LLaMA modelini anlamak için önce config dosyasına bakın. Katman, gizli boyut, başlık ve KV başlık sayıları modelin hem boyutunu hem de bellek ihtiyacını büyük ölçüde belirler.
:::

## Llama 4: uzman karışımına geçiş

Llama 4 ailenin ilk büyük mimari kırılmasıdır. Model kartı, Llama 4'ün uzman karışımı (**mixture of experts**, **MoE**) mimarisini kullandığını ve çok modluluğu "erken kaynaştırma" (**early fusion**) ile sağladığını söyler. Erken kaynaştırma, görsel ve metin token'larının ayrı modeller yerine aynı katman yığınından geçmesi demektir.

Uzman karışımında ileri besleme alt katmanı tek bir büyük blok değildir. Birden fazla "uzman" blok vardır ve küçük bir yönlendirici ağ, her token'ı bunlardan yalnızca birkaçına gönderir. Böylece model çok sayıda parametre taşır ama her token için bunların küçük bir kısmını çalıştırır. Bu fikir [Uzman karışımı](./mixture-of-experts) konusunda, yönlendiricinin nasıl çalıştığı ise [Uzman ve yönlendirici ağlar](./expert-and-router-networks) konusunda anlatılır.

Model kartına göre iki Llama 4 modeli şöyledir:

| Model | Aktif parametre | Toplam parametre | Uzman sayısı | Bağlam | Ön eğitim verisi |
| --- | --- | --- | --- | --- | --- |
| Llama 4 Scout | 17B | 109B | 16 | 10M | yaklaşık 40 trilyon token |
| Llama 4 Maverick | 17B | 400B | 128 | 1M | yaklaşık 22 trilyon token |

İki modelin config dosyalarında `num_experts_per_tok` değeri 1'dir. Scout'ta bütün katmanlar MoE katmanıdır, Maverick'te ise MoE katmanları yoğun katmanlarla dönüşümlü olarak dizilir (`interleave_moe_layer_step` 1 ve 2). Dikkat tarafı ise ailenin geri kalanına benzer: 40 sorgu başlığı ve 8 KV başlığıyla GQA.

::: warning Toplam parametre, bellek ihtiyacını belirler
Maverick her token için 17 milyar parametre çalıştırır ama 400 milyar parametrenin hepsinin bellekte durması gerekir. Hızı 17B'lik bir modele yakın olsa da donanım ihtiyacı 400B'lik bir modelinkidir. Aktif ve toplam parametre farkı [Seyrek ve yoğun modeller](./sparse-and-dense-models) konusunda ayrıntılı anlatılır.
:::

::: tip Akılda tutun
Llama 4, LLaMA ailesini yoğun modellerden uzman karışımına taşıdı. Hız aktif parametreye, bellek toplam parametreye bağlıdır.
:::

## Lisans: "açık" ama koşullu

Llama 2'den beri her kuşak kendi topluluk lisansıyla dağıtılır: Llama 2 Community License, Llama 3.1 Community License, Llama 4 Community License gibi. Bu lisanslar ağırlıkları indirmenize, değiştirmenize, ince ayar yapmanıza ve ticari üründe kullanmanıza izin verir. Ama klasik açık kaynak lisanslarından farklı koşullar koyar. Llama 4 lisans metninde öne çıkan koşullar şunlardır:

- **Büyük şirket sınırı**: Lisansın yayımlandığı tarihte aylık aktif kullanıcı sayısı 700 milyonu aşan şirketler, Meta'dan ayrı izin almak zorundadır.
- **Kabul edilebilir kullanım politikası**: Lisans, belirli kullanımları yasaklayan ayrı bir politikaya bağlıdır.
- **Adlandırma ve atıf**: Llama'yı içeren bir ürünü dağıtırsanız "Built with Llama" ifadesini göstermeniz gerekir. Llama ile ya da Llama'nın çıktılarıyla başka bir model eğitip dağıtırsanız, o modelin adı "Llama" ile başlamalıdır.

Bu yüzden Llama modelleri "açık ağırlıklı" sayılır ama "açık kaynak" sayılmaz. Bu ayrım [Açık ağırlıklı modeller](./open-weight-models) konusunda anlatılır.

::: danger Lisansı okumadan ürüne koymayın
Llama ağırlıklarını ya da Llama'dan türetilmiş bir modeli bir ürüne koymadan önce o sürümün lisansını ve kabul edilebilir kullanım politikasını okuyun. Her kuşağın lisansı ayrıdır; Llama 2 için geçerli olan bir koşul Llama 4'te farklı olabilir. Türetilmiş modelin adını koymak ya da "Built with Llama" ifadesini göstermek gibi yükümlülükler, yalnızca indirmekle değil, dağıtmakla doğar. Emin olmadığınız durumda hukuk biriminize danışın.
:::

## LLaMA ne işe yarar?

LLaMA ailesinin bugün üç temel kullanımı vardır:

1. **Kendi sunucunuzda çalışan model**: Ağırlıklar indirilebildiği için veriyi dışarı göndermeden, kendi donanımınızda çalışan bir sohbet ya da özetleme sistemi kurabilirsiniz. Llama 3.2 1B ve 3B gibi küçük modeller dizüstü bilgisayarda bile çalışabilir.
2. **İnce ayar için başlangıç noktası**: Kendi alanınıza (hukuk, sağlık, Türkçe müşteri hizmetleri) uyarlanmış bir model istiyorsanız, sıfırdan eğitmek yerine bir Llama modelinden başlarsınız. İnce ayar ilerideki bir bölümde ayrıntılı anlatılacak.
3. **Araştırma ve öğrenme**: Mimarisi makalelerde açıkça anlatıldığı ve kodu yaygın kütüphanelerde bulunduğu için, bir LLM'in içini incelemek isteyenler için iyi bir örnektir. Bu sayfadaki parametre sayımı da bunu gösterir.

Kasım 2026 itibarıyla Llama 4'ün üstüne yeni bir Llama kuşağı gelmediği için, en yeni açık modellerle kıyaslandığında Llama ağırlıkları geride kalabilir. Bir proje için model seçerken Llama'yı, [Qwen](./qwen-architecture), [Gemma](./gemma-architecture) ve [Mistral](./mistral-architecture) gibi diğer ailelerle kendi görevinizde karşılaştırın. Model karşılaştırmanın yolu [Model değerlendirme ve doğrulama](./model-evaluation) konusunda anlatılır.

::: warning Türkçe "desteklenen dil" listesinde yok
Llama 4 model kartı 12 dili resmi olarak desteklenen diller arasında sayar ve Türkçe bu listede değildir. Kart, ön eğitimde 200 dil kullanıldığını ve diğer diller için ince ayar yapılabileceğini de söyler. Türkçe bir ürün kuracaksanız modeli kendi Türkçe örneklerinizle mutlaka test edin.
:::

::: tip Akılda tutun
LLaMA, kendi donanımınızda çalışan ve ince ayara açık bir model ailesidir. En güçlü yanı geniş ekosistemi, zayıf yanı Nisan 2025'ten beri yeni bir Llama kuşağının gelmemiş olmasıdır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Yalnızca kod çözücü model | Decoder-only model | Metni soldan sağa işleyip bir sonraki token'ı tahmin eden model türü. |
| Ön normalizasyon | Pre-normalization | Normalizasyonu alt katmanın çıktısına değil girdisine uygulamak. |
| RMSNorm | Root mean square normalization | Vektörü kareler ortalamasının köküne bölen, ortalamayı çıkarmayan normalizasyon. |
| Aktivasyon fonksiyonu | Activation function | Katmana doğrusal olmayan davranış kazandıran fonksiyon. |
| SwiGLU | Swish-gated linear unit | Bir yolun diğerini kapı gibi denetlediği, üç matrisli ileri besleme yapısı. |
| Döner konum gömmesi | Rotary position embedding (RoPE) | Konumu, vektör çiftlerini konumla orantılı açıyla döndürerek ekleyen yöntem. |
| Gruplanmış sorgu dikkati | Grouped-query attention (GQA) | Birkaç sorgu başlığının aynı anahtar-değer başlığını paylaştığı dikkat. |
| KV önbelleği | KV cache | Üretim sırasında önceki token'ların anahtar ve değer vektörlerinin saklandığı bellek. |
| Artık bağlantı | Residual connection | Alt katmanın çıktısını girdisine ekleyen kısa yol. |
| Uzman karışımı | Mixture of experts (MoE) | Her token için birkaç uzman bloğun seçilip çalıştırıldığı yapı. |
| Erken kaynaştırma | Early fusion | Metin ve görsel token'ların aynı katman yığınından geçirilmesi. |
| Topluluk lisansı | Community license | Meta'nın Llama ağırlıklarını dağıttığı, koşullu ticari kullanıma izin veren lisans. |

## Özet

::: tip Özet
- LLaMA, Meta'nın Şubat 2023'te başlattığı açık ağırlıklı LLM ailesidir. Llama 2, 3, 3.1, 3.2 ve 3.3 ile büyüdü; son Llama kuşağı Nisan 2025 tarihli Llama 4'tür.
- LLaMA katmanı GPT'ye benzer ama üç seçimiyle ayrılır: ön normalizasyon ve RMSNorm, SwiGLU ileri besleme, RoPE ile konum.
- RMSNorm ortalamayı çıkarmaz, yalnızca ölçekler. RoPE, dikkat puanını iki token arasındaki mesafeye bağlar.
- GQA, Llama 2'nin 34B ve 70B modelleriyle geldi; Llama 3'te bütün boyutlarda 8 KV başlığı kullanılır ve KV önbelleği küçülür.
- Llama 3 sözlüğü 128 bin token'a çıkardı. Llama 3.1 8B'nin 8,03 milyar parametresi config değerlerinden tek tek sayılabilir.
- Llama 4, uzman karışımına geçti: Scout 109B, Maverick 400B toplam parametreli, ikisi de token başına 17B aktif parametre kullanır.
- Llama lisansları ticari kullanıma izin verir ama 700 milyon kullanıcı sınırı, kullanım politikası ve adlandırma gibi koşullar koyar.
:::

## Kaynaklar

- [Touvron ve diğerleri (2023): LLaMA: Open and Efficient Foundation Language Models](https://arxiv.org/abs/2302.13971)
- [Touvron ve diğerleri (2023): Llama 2: Open Foundation and Fine-Tuned Chat Models](https://arxiv.org/abs/2307.09288)
- [Llama Team (2024): The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)
- [Hugging Face: meta-llama/Llama-3.1-8B model kartı](https://huggingface.co/meta-llama/Llama-3.1-8B)
- [Hugging Face: meta-llama/Llama-4-Scout-17B-16E-Instruct model kartı](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct)
- [Wikipedia: Llama (language model)](https://en.wikipedia.org/wiki/Llama_(language_model))
