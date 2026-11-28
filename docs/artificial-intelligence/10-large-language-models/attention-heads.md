---
title: Dikkat başlıkları (Attention Heads)
description: Dikkat mekanizmasının neden gerektiği, sorgu, anahtar ve değer vektörleri, üç token üzerinde Python ile tek bir dikkat adımı, nedensel maske, çok başlıklı dikkat ve başlık boyutu, başlıkların ne öğrendiğine dair bulgular, KV önbelleği, MQA ve GQA ile bellek kazancı ve sık yapılan hatalar.
---

# Dikkat başlıkları (Attention Heads)

"Kedi halının üstünde" cümlesindeki "nın" ekinin ne anlama geldiğini bilmek için önündeki kelimeye bakmanız gerekir. Bir LLM'de token'ların birbirine bakmasını sağlayan mekanizmaya **dikkat** (**attention**) denir. Dikkat, aynı anda birkaç farklı açıdan yapılır ve bu açıların her birine **dikkat başlığı** (**attention head**) denir. Bu sayfada dikkati üç token'lık bir örnekte elle hesaplayacak, birden çok başlığın neden kullanıldığını görecek ve bugünkü modellerin bellekten tasarruf etmek için başlıkları nasıl paylaştırdığını öğreneceksiniz.

::: info Bu konuda
- Dikkat neden gerekli?
- Sorgu, anahtar ve değer: kütüphane benzetmesi
- Python ile üç token üzerinde tek bir dikkat adımı
- Nedensel maske: geleceğe bakmamak
- Çok başlıklı dikkat ve başlık boyutu
- Başlıklar ne öğrenir?
- KV önbelleği ve neden büyüdüğü
- MQA ve GQA: anahtar ve değerleri paylaşmak
- Sık yapılan hatalar
:::

## Dikkat neden gerekli?

[Model mimarisi](./model-architecture) konusunda gördüğünüz gibi, gömme tablosu her token'a bağlamdan bağımsız, sabit bir vektör verir. "yüz" token'ı "Denizde yüz" cümlesinde de "Yüz lira" cümlesinde de aynı satırdan gelir. Oysa ilkinde bir eylem, ikincisinde bir sayıdır. Anlamı belirleyen, çevredeki kelimelerdir.

Türkçede bu ihtiyaç daha da belirgindir. "Kedi halının üstünde" cümlesi bizim oyuncak tokenizer'ımızla dört token'a bölünür: "Kedi", " halı", "nın", " üstünde". "nın" eki tek başına yalnızca "bir şeye ait" der. Neye ait olduğunu öğrenmek için " halı" token'ına bakması gerekir. " üstünde" token'ı da kimin üstünde olunduğunu bilmek için önceki token'lardan bilgi almalıdır.

Dikkat, her token'ın kendinden önceki token'lara bakıp onlardan bilgi toplamasını sağlar. Bir cümleyi okurken gözünüzün zaman zaman geri dönüp önceki bir kelimeye bakmasına benzer. Fark şudur: model her token için **bütün** önceki token'lara aynı anda bakar ve hangisine ne kadar önem vereceğine bir ağırlıkla karar verir.

Dikkat, bir LLM'de token'lar arasında bilgi taşıyan **tek** parçadır. Bloğun diğer parçaları, örneğin ileri besleme ağı, her token'ı kendi başına işler. [Model katmanları](./model-layers) konusunda bir bloğun içindeki bu iş bölümünü görmüştünüz.

::: tip Akılda tutun
Dikkat, her token'ın önceki token'lardan ağırlıklı olarak bilgi toplamasıdır. Bir LLM'de token'lar arasında bilgi taşıyan tek mekanizma budur.
:::

## Sorgu, anahtar ve değer

Dikkati anlamanın en kolay yolu bir kütüphane benzetmesidir. Bir kütüphanede bir konu arıyorsunuz:

- Aklınızdaki soru bir **sorgudur** (**query**): "Halılar hakkında bir şey arıyorum."
- Her kitabın sırtında bir **anahtar** (**key**) vardır: kitabın neyle ilgili olduğunu söyleyen etiket.
- Her kitabın içinde bir **değer** (**value**) vardır: kitabı açınca alacağınız bilgi.

Sorgunuzu her kitabın etiketiyle karşılaştırırsınız. Etiketi sorgunuza en çok uyan kitaplardan çok, az uyanlardan az bilgi alırsınız. Sonunda elinizde, kitapların içeriğinden uyum oranına göre harmanlanmış bir bilgi olur.

Dikkatte her token bu üç rolün üçünü birden oynar. Her token'ın vektöründen, üç ayrı ağırlık tablosuyla üç yeni vektör hesaplanır:

- **Sorgu vektörü:** "Ben ne arıyorum?" "nın" eki için kabaca "ait olduğum ismi arıyorum".
- **Anahtar vektörü:** "Ben neyim?" " halı" için kabaca "bir isim, bir eşya".
- **Değer vektörü:** "Bana bakan biri benden ne alır?" " halı" için halıya dair bilgi.

Bu üç vektörü üreten ağırlık tabloları eğitimle öğrenilir. Hangi token'ın neyi araması ve kendini nasıl tanıtması gerektiğini model kendisi bulur. Yukarıdaki açıklamalar ("ait olduğum ismi arıyorum") yalnızca sezgi içindir; gerçek vektörler bu kadar okunaklı değildir.

Bir token'ın bir başka token'a ne kadar dikkat edeceği, kendi **sorgusu** ile ötekinin **anahtarı** arasındaki benzerlikle belirlenir. Benzerlik, iki vektörün **nokta çarpımıyla** (**dot product**) ölçülür: karşılıklı sayılar çarpılıp toplanır. Aynı yöne bakan vektörlerin nokta çarpımı büyüktür. Nokta çarpım [Gizli boyut](./hidden-dimensions) konusunda bir örnekle gösterildi.

## Python ile tek bir dikkat adımı

Şimdi "nın" token'ının, kendisi dahil önceki üç token'a nasıl dikkat ettiğini hesaplayalım. Vektörler iki sayılık ve elle seçildi. Anahtarlarda ilk sayıyı "isimlik", ikinci sayıyı "özne olmak" gibi düşünebilirsiniz. "nın" token'ının sorgusu ise ilk sayıya, yani bir isme bakıyor:

```python
import math

tokenler = ["Kedi", " halı", "nın"]
anahtarlar = [[0.1, 1.0], [1.0, 0.3], [0.3, 0.1]]   # her token'ın anahtarı
degerler = [[1.0, 0.0], [0.0, 1.0], [0.5, 0.5]]     # her token'ın değeri
sorgu = [2.0, 0.4]                                   # "nın" token'ının sorgusu

def softmax(skorlar):
    en_buyuk = max(skorlar)
    usler = [math.exp(s - en_buyuk) for s in skorlar]
    toplam = sum(usler)
    return [u / toplam for u in usler]

def dikkat(sorgu, anahtarlar, degerler):
    olcek = math.sqrt(len(sorgu))                    # boyutun karekökü
    skorlar = [sum(q * k for q, k in zip(sorgu, anahtar)) / olcek
               for anahtar in anahtarlar]            # 1. sorgu · anahtar
    agirliklar = softmax(skorlar)                    # 2. ağırlıklara çevir
    cikti = [sum(a * deger[j] for a, deger in zip(agirliklar, degerler))
             for j in range(len(degerler[0]))]       # 3. değerleri harmanla
    return agirliklar, cikti

agirliklar, cikti = dikkat(sorgu, anahtarlar, degerler)
for token, a in zip(tokenler, agirliklar):
    print(f"{token!r:8} {a:.2f}")
print([round(d, 2) for d in cikti])
```

```text
'Kedi'   0.20
' halı'  0.59
'nın'    0.21
[0.31, 0.69]
```

Hesap üç adımda yapıldı. Ara değerleri tabloda görelim:

| Token | Sorgu · anahtar | √2'ye bölünmüş | Softmax sonrası ağırlık |
| --- | --- | --- | --- |
| "Kedi" | 2,0 × 0,1 + 0,4 × 1,0 = 0,60 | 0,42 | 0,20 |
| " halı" | 2,0 × 1,0 + 0,4 × 0,3 = 2,12 | 1,50 | 0,59 |
| "nın" | 2,0 × 0,3 + 0,4 × 0,1 = 0,64 | 0,45 | 0,21 |

1. **Skorlar:** Sorgu her anahtarla nokta çarpılır. " halı" token'ının anahtarı sorguyla en uyumlu olduğu için en yüksek skoru (2,12) aldı.
2. **Ölçekleme ve softmax:** Skorlar, vektör boyunun kareköküne (burada √2 ≈ 1,41) bölünür. Bu bölme, büyük vektörlerde skorların aşırı büyüyüp softmax'ı tek bir token'a kilitlemesini önler. Sonra [softmax](./softmax) skorları toplamı 1 olan ağırlıklara çevirir.
3. **Harmanlama:** Değer vektörleri bu ağırlıklarla çarpılıp toplanır. Sonuç [0,31, 0,69], ağırlığın çoğu " halı" token'ında olduğu için onun değerine ([0, 1]) yakındır.

Bu çıktı vektörü, "nın" token'ının artık akışına eklenir. Böylece "nın" token'ı, "halıya aitim" bilgisini kendi vektöründe taşımaya başlar. Gerçek modellerde aynı hesap her token için, her katmanda, binlerce sayılık vektörlerle yapılır. Hepsi matris çarpımlarıyla toplu halde ve aynı anda hesaplanır.

::: tip Akılda tutun
Dikkat üç adımdır: sorguyu her anahtarla karşılaştır, skorları softmax ile ağırlığa çevir, değerleri bu ağırlıklarla harmanla. Ağırlıkların toplamı her zaman 1'dir.
:::

## Nedensel maske: geleceğe bakmamak

Örnekte "nın" token'ı yalnızca kendisine ve önceki iki token'a baktı; sonraki " üstünde" token'ını hesaba katmadı. Bu bir tesadüf değil, kuraldır. Metin üreten modellerde her token yalnızca kendisini ve önceki token'ları görebilir. Bu kurala **nedensel maske** (**causal mask**) denir.

İki nedeni vardır:

- **Üretimde gelecek yoktur.** Model " uyuyor" token'ını üretirken ondan sonra ne geleceğini bilemez, çünkü henüz yazılmamıştır.
- **Eğitimde hile yapılmamalıdır.** Eğitimde bütün metin elde olduğu için model her konumda bir sonraki token'ı tahmin etmeye çalışır. Model sonraki token'ı görebilseydi, tahmin etmek yerine kopyalardı. Maske sayesinde bir metnin bütün konumları tek geçişte, ama her biri yalnızca geçmişini görerek eğitilebilir.

Gerçek uygulamalarda maske, gelecekteki token'ların skorlarının softmax'tan önce eksi sonsuza çekilmesiyle yapılır; softmax bu skorları sıfır ağırlığa çevirir. [Model mimarisi](./model-architecture) sayfasındaki oyuncak modelde aynı işi `vektorler[: i + 1]` dilimi yapıyordu.

BERT gibi kodlayıcı modellerde bu maske yoktur; her token cümlenin tamamını iki yönlü görür. Bu yüzden BERT metin üretmekten çok metni anlamaya yöneliktir. Ayrıntılar [BERT mimarisi](./bert-architecture) konusunda.

## Çok başlıklı dikkat

Bir token'ın başka token'lara bakmak için birden çok nedeni olabilir. "nın" eki, ait olduğu ismi bulmak için " halı" token'ına bakmak isteyebilir. Aynı anda, cümlenin kimden söz ettiğini anlamak için "Kedi" token'ına da bakmak isteyebilir. Tek bir sorgu, bu iki isteği aynı anda karşılayamaz: ağırlıkların toplamı 1'dir ve bir yere fazla verilen ağırlık başka yerden eksilir.

Çözüm, dikkati birkaç kez paralel olarak yapmaktır. Her kopyaya bir **dikkat başlığı** denir. Her başlığın kendi sorgu, anahtar ve değer tabloları vardır; dolayısıyla her başlık farklı bir şey arayabilir. Bu yapıya **çok başlıklı dikkat** (**multi-head attention**, kısaca **MHA**) denir.

Aşağıdaki kod, aynı üç token'a iki farklı sorguyla bakan iki başlığı gösteriyor. Anahtarlar aynı, yalnızca sorgular farklı:

```python
import math

tokenler = ["Kedi", " halı", "nın"]
anahtarlar = [[0.1, 1.0], [1.0, 0.3], [0.3, 0.1]]

def softmax(skorlar):
    en_buyuk = max(skorlar)
    usler = [math.exp(s - en_buyuk) for s in skorlar]
    toplam = sum(usler)
    return [u / toplam for u in usler]

def agirliklar(sorgu):
    olcek = math.sqrt(len(sorgu))
    return softmax([sum(q * k for q, k in zip(sorgu, a)) / olcek for a in anahtarlar])

basliklar = {"1. başlık": [2.0, 0.4], "2. başlık": [0.2, 2.0]}
for ad, sorgu in basliklar.items():
    print(ad, [f"{t.strip()}={a:.2f}" for t, a in zip(tokenler, agirliklar(sorgu))])
```

```text
1. başlık ['Kedi=0.20', 'halı=0.59', 'nın=0.21']
2. başlık ['Kedi=0.58', 'halı=0.25', 'nın=0.17']
```

Birinci başlık ağırlığın çoğunu " halı" token'ına, ikinci başlık "Kedi" token'ına verdi. İki başlığın sonuçları birleştirildiğinde "nın" token'ı her iki bilgiyi de alır.

<LlmAttentionWeightsDiagram />

### Başlık boyutu

Başlık sayısını artırmak hesaplamayı katlamaz, çünkü gizli boyut başlıklar arasında paylaştırılır. Her başlık, gizli boyutun bir parçası kadar genişlikte sorgu, anahtar ve değer vektörleriyle çalışır:

| Model | Gizli boyut | Başlık sayısı | Başlık boyutu |
| --- | --- | --- | --- |
| Transformer (2017, temel model) | 512 | 8 | 64 |
| GPT-2 küçük (2019) | 768 | 12 | 64 |
| Llama 3 8B (2024) | 4.096 | 32 | 128 |
| Llama 3 405B (2024) | 16.384 | 128 | 128 |

Bütün başlıklar işini bitirince çıktıları yan yana eklenir ve yeniden gizli boyut uzunluğunda tek bir vektör oluşur. Bu vektör son bir ağırlık tablosundan (**çıktı izdüşümü**, **output projection**) geçirilir ve artık akışa eklenir. 2017 makalesi bu tasarımın gerekçesini şöyle açıklar: her başlığın boyutu küçük olduğu için toplam hesaplama, tam boyutlu tek başlıklı dikkatle yaklaşık aynıdır.

::: tip Akılda tutun
Çok başlıklı dikkatte her başlık kendi sorgu, anahtar ve değer tablolarıyla, farklı bir şeye bakabilir. Başlık boyutu = gizli boyut / başlık sayısı; başlık eklemek toplam hesaplamayı katlamaz.
:::

## Başlıklar ne öğrenir?

Hangi başlığın neye bakacağını kimse elle belirlemez; eğitim belirler. Araştırmacılar eğitilmiş modellerin başlıklarını inceleyerek bazı düzenler bulmuştur. Voita ve arkadaşlarının 2019 çalışması, bir çeviri modelinin kodlayıcısında en önemli başlıkların tutarlı ve çoğu zaman dilbilimsel olarak yorumlanabilir roller üstlendiğini gösterdi: bazı başlıklar hep komşu token'a, bazıları cümle yapısında belirli bir ilişkiyle bağlı token'a, bazıları da cümledeki en seyrek kelimelere bakıyordu.

Aynı çalışma şaşırtıcı bir sonuç da buldu: başlıkların büyük çoğunluğu, model ciddi biçimde bozulmadan çıkarılabiliyordu. İngilizce-Rusça çeviride 48 kodlayıcı başlığından 38'i çıkarıldığında çeviri kalitesi (BLEU puanı) yalnızca 0,15 düştü. Yani başlıkların bir kısmı çok önemli, bir kısmı ise büyük ölçüde gereksizdir.

::: warning Dikkat ağırlıkları bir açıklama değildir
Dikkat ağırlıklarını renkli bir tablo olarak çizip "model cevabı verirken şu kelimelere baktı" demek caziptir. Ama Jain ve Wallace'ın 2019 çalışması, dikkat ağırlıklarının modelin kararlarıyla çoğu zaman güçlü bir ilişki göstermediğini ve aynı tahmini veren çok farklı dikkat dağılımları bulunabildiğini gösterdi. Tek bir başlığın ağırlıkları, onlarca katman ve yüzlerce başlıktan oluşan bir hesabın küçük bir parçasıdır. Model kararlarını açıklamanın yolları [Açıklanabilir yapay zeka](../03-fundamentals/explainable-ai) konusunda ele alınıyor.
:::

## KV önbelleği

Bir LLM cevabı token token üretir. Her yeni token için hat yeniden çalışır ve yeni token, önceki bütün token'lara dikkat eder. Bunun için önceki token'ların **anahtar** ve **değer** vektörlerine ihtiyaç vardır.

Önceki token'lar değişmediği için onların anahtar ve değerleri de değişmez. Her adımda bunları yeniden hesaplamak yerine bellekte saklamak çok daha hızlıdır. Bu belleğe **KV önbelleği** (**KV cache**, K anahtar, V değer için) denir. Yeni bir token üretildiğinde yalnızca onun sorgu, anahtar ve değeri hesaplanır; anahtar ve değer önbelleğe eklenir. Üretim döngüsünün ayrıntıları [Özbağlanımlı modelleme](./autoregressive-modeling) konusunda.

KV önbelleğinin bir bedeli vardır: her token, her katmanda, her başlık için bir anahtar ve bir değer vektörü tutar. Token başına bellek şöyle hesaplanır:

```text
2 (anahtar ve değer) × katman sayısı × KV başlığı sayısı × başlık boyutu × sayı başına bayt
```

Önbellek, metin uzadıkça doğru orantılı büyür. Uzun sohbetlerde ve aynı anda birçok kullanıcıya hizmet veren sunucularda, modelin kendisinden daha çok bellek tutabilir. Shazeer'in 2019 makalesi, üretim sırasındaki asıl yavaşlığın bu büyük anahtar ve değer tablolarının bellekten tekrar tekrar okunmasından kaynaklandığını vurgular.

## MQA ve GQA: anahtar ve değerleri paylaşmak

KV önbelleğini küçültmenin bir yolu, başlıkların anahtar ve değerlerini paylaşmasıdır. Sorgu başlıkları yine ayrı ayrı kalır, çünkü her başlığın farklı bir şey araması istenir. Ama bu başlıklar aynı anahtar ve değer kümesine bakabilir.

- **Çoklu sorgu dikkati** (**multi-query attention**, **MQA**): Bütün sorgu başlıkları tek bir anahtar-değer başlığını paylaşır. Noam Shazeer 2019'da önerdi. Üretimi çok hızlandırır, ama kalitede küçük bir düşüşe yol açabilir.
- **Gruplanmış sorgu dikkati** (**grouped-query attention**, **GQA**): Sorgu başlıkları gruplara ayrılır ve her grup bir anahtar-değer başlığını paylaşır. Ainslie ve arkadaşları 2023'te önerdi. Makaleye göre GQA, çok başlıklı dikkate yakın kalite ile MQA'ya yakın hız sunar.

<LlmAttentionGqaDiagram />

Llama 3 bu iki uç arasında GQA'yı seçer. Llama 3 8B'nin her katmanında 32 sorgu başlığı ve 8 anahtar-değer başlığı vardır; her 4 sorgu başlığı bir anahtar-değer başlığını paylaşır. Llama 3 makalesi bu seçimin amacını açıkça yazar: çıkarım hızını artırmak ve üretim sırasında KV önbelleğinin boyunu küçültmek. Mistral 7B de aynı düzeni (32 sorgu, 8 anahtar-değer başlığı) kullanır.

Farkı Llama 3 8B'nin boyutlarıyla hesaplayalım: 32 katman, başlık boyutu 128, BF16 (sayı başına 2 bayt) ve 8.192 token'lık bir metin. Yalnızca KV başlığı sayısını değiştiriyoruz:

```python
def kv_bellegi(katman, kv_baslik, baslik_boyutu, token, bayt=2):
    return 2 * katman * kv_baslik * baslik_boyutu * bayt * token

secenekler = {"MHA (32 KV başlığı)": 32, "GQA (8 KV başlığı)": 8, "MQA (1 KV başlığı)": 1}
for ad, kv_baslik in secenekler.items():
    bayt = kv_bellegi(katman=32, kv_baslik=kv_baslik, baslik_boyutu=128, token=8192)
    print(f"{ad:20} {bayt / 2**20:>6,.0f} MiB")
```

```text
MHA (32 KV başlığı)   4,096 MiB
GQA (8 KV başlığı)    1,024 MiB
MQA (1 KV başlığı)      128 MiB
```

Tek bir 8.192 token'lık sohbet için çok başlıklı dikkat 4 GiB (4.096 MiB), GQA 1 GiB, MQA ise 128 MiB önbellek ister. GQA, önbelleği dörtte bire indirir. Aynı GPU'da aynı anda dört kat daha fazla sohbet ya da dört kat daha uzun bir bağlam taşınabilir. Bağlam uzadıkça bu farkın nasıl büyüdüğü [Bağlam uzunluğu](./context-length) konusunda hesaplanıyor.

GQA'nın parametre sayısına da etkisi vardır. Llama 3 8B'de anahtar ve değer tabloları 4.096 × 4.096 değil, 4.096 × 1.024 boyutundadır (8 KV başlığı × 128). [Model katmanları](./model-layers) sayfasındaki parametre hesabında `kv_genisligi=1024` değerinin nedeni budur.

::: tip Akılda tutun
MHA'da her sorgu başlığının kendi anahtar ve değeri vardır; MQA'da hepsi tek bir anahtar-değeri paylaşır; GQA ikisinin arasındadır. Paylaşım arttıkça KV önbelleği küçülür ve üretim hızlanır. Llama 3 8B, 32 sorgu başlığına karşılık 8 KV başlığı kullanır.
:::

## Dikkatin maliyeti

Dikkatte her token, kendinden önceki bütün token'larla karşılaştırılır. n token'lık bir metinde karşılaştırma sayısı kabaca n²/2'dir. Metin iki kat uzayınca dikkatin işi yaklaşık dört katına çıkar. Kısa metinlerde bu önemsizdir, ama yüz binlerce token'lık bağlamlarda dikkat hesabın baskın parçası haline gelir. Bu maliyet ve onu azaltan yöntemler (örneğin her token'ın yalnızca son birkaç bin token'a baktığı **kayan pencere dikkati**) [Bağlam uzunluğu](./context-length) konusunda.

## Sık yapılan hatalar

::: warning Her başlığın sabit, insan diliyle adlandırılabilen bir görevi yoktur
"3. başlık özneyi bulur, 7. başlık zamirleri çözer" gibi bir tablo genellikle yoktur. Bazı başlıklar yorumlanabilir davranışlar gösterir, ama çoğu birden çok işe karışır ya da büyük ölçüde gereksizdir. Bu sayfadaki örneklerde başlıklara verdiğimiz görevler yalnızca anlatım içindir.
:::

::: warning Başlık sayısı arttıkça model daha iyi "dikkat etmez"
Başlık sayısını artırmak, gizli boyut sabitken her başlığı daraltır. 128 başlıklı bir model, 32 başlıklı bir modelden kendiliğinden daha iyi değildir. Başlık sayısı, gizli boyutla birlikte seçilen bir tasarım kararıdır; bugünkü modellerin çoğu başlık boyutunu 128 civarında tutar.
:::

::: warning KV başlığı sayısını sorgu başlığı sayısıyla karıştırmak
Bir modelin yapılandırmasında iki ayrı sayı vardır: `num_attention_heads` (sorgu başlıkları) ve `num_key_value_heads` (anahtar-değer başlıkları). KV önbelleği hesabında ikincisi kullanılır. Llama 3 8B için 32 yerine 8 kullanılmazsa önbellek dört kat fazla hesaplanır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Dikkat | attention | Her token'ın önceki token'lardan ağırlıklı olarak bilgi toplaması. |
| Dikkat başlığı | attention head | Kendi sorgu, anahtar ve değer tablolarıyla çalışan bir dikkat kopyası. |
| Sorgu | query | Bir token'ın "ne arıyorum?" vektörü. |
| Anahtar | key | Bir token'ın "ben neyim?" vektörü. |
| Değer | value | Bir token'a bakan başka bir token'ın ondan aldığı bilgi vektörü. |
| Nedensel maske | causal mask | Bir token'ın sonraki token'ları görmesini engelleyen kural. |
| Çok başlıklı dikkat | multi-head attention (MHA) | Birden çok başlığın paralel çalıştığı, her başlığın kendi KV'sine sahip olduğu dikkat. |
| Çoklu sorgu dikkati | multi-query attention (MQA) | Bütün sorgu başlıklarının tek bir anahtar-değer başlığını paylaştığı dikkat. |
| Gruplanmış sorgu dikkati | grouped-query attention (GQA) | Sorgu başlıklarının gruplar halinde anahtar-değer başlıklarını paylaştığı dikkat. |
| Başlık boyutu | head dimension | Bir başlığın sorgu, anahtar ve değer vektörlerinin uzunluğu. |
| Çıktı izdüşümü | output projection | Başlıkların birleşik çıktısını artık akışa ekleyen ağırlık tablosu. |
| KV önbelleği | KV cache | Önceki token'ların anahtar ve değerlerinin üretim sırasında saklandığı bellek. |

## Özet

::: tip Özet
- Dikkat, her token'ın önceki token'lardan ağırlıklı olarak bilgi toplamasıdır; LLM'de token'lar arasında bilgi taşıyan tek mekanizmadır.
- Her token bir sorgu, bir anahtar ve bir değer vektörü üretir. Ağırlıklar, sorgu ile anahtarların nokta çarpımından softmax ile hesaplanır; çıktı, değerlerin bu ağırlıklarla harmanlanmasıdır.
- Nedensel maske, metin üreten modellerde her token'ın yalnızca kendisini ve öncekileri görmesini sağlar.
- Çok başlıklı dikkatte her başlık farklı bir şeye bakabilir. Başlık boyutu = gizli boyut / başlık sayısı; Llama 3 8B'de 4.096 / 32 = 128.
- Üretim sırasında önceki token'ların anahtar ve değerleri KV önbelleğinde saklanır; önbellek bağlam uzunluğuyla doğru orantılı büyür.
- MQA ve GQA, anahtar-değer başlıklarını paylaştırarak önbelleği küçültür. Llama 3 8B'de GQA, önbelleği çok başlıklı dikkate göre dörtte bire indirir.
:::

## Kaynaklar

- [Vaswani ve diğerleri (2017), Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- [Shazeer (2019), Fast Transformer Decoding: One Write-Head is All You Need](https://arxiv.org/abs/1911.02150)
- [Ainslie ve diğerleri (2023), GQA: Training Generalized Multi-Query Transformer Models from Multi-Head Checkpoints](https://arxiv.org/abs/2305.13245)
- [Voita ve diğerleri (2019), Analyzing Multi-Head Self-Attention: Specialized Heads Do the Heavy Lifting, the Rest Can Be Pruned](https://arxiv.org/abs/1905.09418)
- [Jain ve Wallace (2019), Attention is not Explanation](https://arxiv.org/abs/1902.10186)
- [Llama Team, AI @ Meta (2024), The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)
