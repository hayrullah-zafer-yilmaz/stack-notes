---
title: Gizli boyut (Hidden Dimensions)
description: Gizli boyutun ne olduğu, bir token vektörünün neyi temsil ettiği, Python ile vektörler arası benzerlik, boyutların neden tek tek anlam taşımadığı, gizli boyutun model boyunca sabit kalması, başlık boyutu ve ileri besleme genişliğiyle ilişkisi, parametre sayısının gizli boyutun karesiyle büyümesi, gerçek modellerdeki değerler ve bellek etkisi.
---

# Gizli boyut (Hidden Dimensions)

Bir LLM'in içinde her token, binlerce sayıdan oluşan bir listeyle temsil edilir. Bu listedeki sayı adedine **gizli boyut** (**hidden dimension**, **hidden size** ya da **d_model**) denir. Llama 3 8B'de bu sayı 4.096'dır. Bu sayfada bu sayının neyi temsil ettiğini, neden model boyunca hiç değişmediğini ve büyüdüğünde modelin neden bu kadar hızlı büyüdüğünü göreceksiniz.

::: info Bu konuda
- Gizli boyut nedir, neden "gizli" denir?
- Bir token vektörü neyi temsil eder? Python ile benzerlik ölçümü
- Boyutlar neden tek tek anlam taşımaz?
- Gizli boyutun model boyunca sabit kalması
- Başlık boyutu ve ileri besleme genişliğiyle ilişkisi
- Parametre sayısının gizli boyutun karesiyle büyümesi
- Gerçek modellerdeki değerler ve bellek etkisi
:::

## Gizli boyut nedir?

[Model mimarisi](./model-architecture) konusunda gördüğünüz gibi, bir LLM metni önce token'lara böler, sonra her token'ı gömme tablosunda bir sayı listesine çevirir. Bu sayı listesine **vektör** (**vector**) denir. Token'ı temsil eden ilk vektöre de **gömme vektörü** (**embedding**) denir.

Gizli boyut, bu vektördeki sayıların adedidir. Oyuncak örneğimizde "Kedi" token'ı dört sayıyla temsil ediliyordu: [0,28, -0,95, -0,45, -0,55]. Bu oyuncak modelin gizli boyutu 4'tür. Llama 3 8B'de ise "Kedi" token'ını (ya da onun parçalarını) temsil eden her vektörde 4.096 sayı vardır.

"Gizli" sözcüğü, bu vektörlerin modelin dışından görünmemesinden gelir. Modelin girdisi token kimlikleri, çıktısı ise sözlükteki token'lar için olasılıklardır. Aradaki bütün hesap, kullanıcının hiç görmediği bu vektörler üzerinde yapılır. Sinir ağlarında girdi ile çıktı arasındaki katmanlara da bu yüzden "gizli katman" (**hidden layer**) denir.

Yapılandırma dosyalarında gizli boyut farklı adlarla geçer: Llama ve Mistral'de `hidden_size`, GPT-2'de `n_embd`, makalelerde çoğu zaman `d_model` ya da "model dimension". Hepsi aynı sayıdır.

<LlmHiddenVectorDiagram />

::: tip Akılda tutun
Gizli boyut, modelin içinde her token'ı temsil eden vektördeki sayı adedidir. Llama 3 8B'de 4.096'dır ve yapılandırmada `hidden_size` olarak yazılır.
:::

## Bir vektör neyi temsil eder?

Bir rengi üç sayıyla tarif edebilirsiniz: ne kadar kırmızı, ne kadar yeşil, ne kadar mavi. (255, 0, 0) kırmızıdır, (250, 10, 10) ona çok benzer, (0, 0, 255) ise bambaşkadır. Üç sayı, milyonlarca rengi ayırt etmeye yeter.

Bir token'ın anlamı bir renkten çok daha karmaşıktır. "Kedi" bir hayvandır, canlıdır, evde yaşar, cümlede özne olabilir, "köpek" ile sık sık birlikte geçer. Bütün bu özellikleri birlikte taşımak için çok daha fazla sayı gerekir. Gizli boyut büyüdükçe vektör, daha fazla özelliği ve daha ince ayrımları taşıyabilir.

Eğitim sırasında benzer bağlamlarda kullanılan token'ların vektörleri birbirine yaklaşır. İki vektörün ne kadar benzer olduğu, aralarındaki açıyla ölçülebilir. Bu ölçüye **kosinüs benzerliği** (**cosine similarity**) denir: aynı yöne bakan iki vektör için 1'e yakın, birbirine dik iki vektör için 0'a yakın bir sayı çıkar. Aşağıdaki örnekte dört sayılık vektörler elle seçildi; ilk iki sayıyı "canlılık" ve "evcil hayvanlık", son ikisini "eşyalık" ve "mobilyalık" gibi düşünebilirsiniz:

```python
import math

vektorler = {
    "kedi":  [0.9, 0.8, 0.1, 0.0],
    "köpek": [0.8, 0.9, 0.2, 0.1],
    "masa":  [0.0, 0.1, 0.9, 0.8],
}

def kosinus(a, b):
    nokta = sum(x * y for x, y in zip(a, b))           # karşılıklı çarpımların toplamı
    uzunluk_a = math.sqrt(sum(x * x for x in a))
    uzunluk_b = math.sqrt(sum(y * y for y in b))
    return nokta / (uzunluk_a * uzunluk_b)

print(round(kosinus(vektorler["kedi"], vektorler["köpek"]), 2))  # → 0.99
print(round(kosinus(vektorler["kedi"], vektorler["masa"]), 2))   # → 0.12
```

"kedi" ile "köpek" vektörleri neredeyse aynı yöne bakıyor (0,99); "kedi" ile "masa" ise çok farklı (0,12). `nokta` değişkeni iki vektörün karşılıklı sayılarını çarpıp topluyor. Bu işleme **nokta çarpım** (**dot product**) denir ve LLM'lerin içindeki hesapların temel taşıdır. Dikkat mekanizması da çıktı başlığı da nokta çarpım kullanır. Vektörler ve benzerlik ölçüleri ilerideki bir bölümde ayrıntılı anlatılacak.

::: warning Gerçek modelde boyutlar tek tek anlam taşımaz
Örnekte sayılara "canlılık" ya da "eşyalık" gibi adlar verdik, ama bu yalnızca anlatım içindi. Gerçek bir modelde 1.837. sayının "hayvan olmak" anlamına geldiği bir boyut genellikle yoktur. Anlam, birçok sayının birlikte oluşturduğu yönlere dağılmıştır. Anthropic araştırmacılarının 2022 çalışması, bir sinir ağının boyut sayısından çok daha fazla özelliği aynı vektöre sıkıştırabildiğini küçük modellerde gösterdi. Bu olguya **süperpozisyon** (**superposition**) denir. Bu yüzden tek bir sayıya bakarak modelin ne "düşündüğünü" okumaya çalışmak genellikle sonuç vermez.
:::

## Gizli boyut model boyunca sabittir

Gizli boyutun en önemli özelliği, gömme tablosundan son bloğa kadar hiç değişmemesidir. Llama 3 8B'de:

- Gömme tablosu her token'a 4.096 sayılık bir vektör verir.
- Her blok 4.096 sayılık vektörler alır ve 4.096 sayılık vektörler verir.
- Son bloktan çıkan vektör de 4.096 sayılıktır. Ancak çıktı başlığı bu vektörü sözlük boyutunda, yani 128.256 sayılık bir skor listesine çevirir.

Bunun nedeni [Model katmanları](./model-layers) konusunda anlatılan **artık bağlantıdır**. Her blok, sonucunu gelen vektörün üzerine ekler: x = x + blok(x). İki vektörü toplayabilmek için ikisinin aynı boyda olması gerekir. Bu yüzden bütün bloklar aynı genişlikte çalışmak zorundadır. Artık akış, modelin içinden geçen 4.096 şeritli bir otoyola benzer: bloklar bu otoyoldan bilgi okur ve ona bilgi yazar, ama şerit sayısı hiç değişmez.

Bloğun içinde ise vektör geçici olarak farklı boylara girebilir. İki önemli örnek vardır.

### Başlık boyutu

Dikkat adımı, vektörü birkaç parçaya bölerek çalışır. Her parçaya bir **dikkat başlığı** (**attention head**) bakar. Gizli boyut, başlık sayısına bölünür ve her başlık kendi küçük parçasıyla çalışır:

```text
başlık boyutu = gizli boyut / başlık sayısı
Llama 3 8B:   4.096 / 32 = 128
GPT-2 küçük:    768 / 12 =  64
```

Başlıkların ne yaptığı ve neden birden çok başlık kullanıldığı [Dikkat başlıkları](./attention-heads) konusunda anlatılıyor. Buradaki ders şu: gizli boyut, başlık sayısına tam bölünebilecek biçimde seçilir.

### İleri besleme genişliği

İleri besleme ağı vektörü önce genişletir, sonra yeniden daraltır. Ara genişliğe **ileri besleme boyutu** (**intermediate size** ya da **FFN dimension**) denir:

| Model | Gizli boyut | İleri besleme boyutu | Oran |
| --- | --- | --- | --- |
| GPT-2 küçük | 768 | 3.072 | 4 |
| Llama 3 8B | 4.096 | 14.336 | 3,5 |
| Llama 3 70B | 8.192 | 28.672 | 3,5 |
| Llama 3 405B | 16.384 | 53.248 | 3,25 |

GPT-2 klasik Transformer'ın "4 katı" kuralını izler ve ileri besleme ağında iki ağırlık tablosu kullanır. Llama 3'ün SwiGLU yapısı ise üç tablo kullanır. Bu yüzden oran 3,5'e düşürülse de ileri besleme ağı, gizli boyuta göre daha fazla parametre taşır: Llama 3 8B'de 3 × 3,5 = 10,5 × d², GPT-2'de 2 × 4 = 8 × d². Ara genişlik ne olursa olsun, ileri besleme ağının çıktısı yeniden gizli boyuta döner.

::: tip Akılda tutun
Gizli boyut, artık akışın genişliğidir ve bütün model boyunca sabittir. Dikkat başlıkları onu parçalara böler, ileri besleme ağı geçici olarak genişletir; ama her bloğun girdisi ve çıktısı aynı boydadır.
:::

## Gizli boyut ve parametre sayısı: kare ilişkisi

Bir bloğun içindeki ağırlık tabloları, bir vektörü başka bir vektöre çeviren tablolardır. 4.096 sayılık bir vektörü 4.096 sayılık başka bir vektöre çeviren tablonun 4.096 × 4.096, yani yaklaşık 16,8 milyon sayısı vardır. Gizli boyutu iki katına çıkarırsanız tablonun hem satır hem sütun sayısı iki katına çıkar, toplam dört katına çıkar.

Klasik GPT-2 tipi bir blokla bunu hesaplayalım. Bu blokta dikkat için dört tane d × d tablo, ileri besleme için de d × 4d boyutunda iki tablo vardır (küçük sapma ve normalizasyon parametrelerini saymıyoruz):

```python
def blok_parametresi(gizli):
    ara = 4 * gizli                      # ileri besleme genişliği
    dikkat = 4 * gizli * gizli           # sorgu, anahtar, değer, çıktı
    ileri_besleme = 2 * gizli * ara      # genişlet + daralt
    return dikkat + ileri_besleme

for gizli in [768, 1536, 3072]:
    print(f"{gizli:>5} -> {blok_parametresi(gizli):>12,}")
print(blok_parametresi(1536) / blok_parametresi(768))
```

```text
  768 ->    7,077,888
 1536 ->   28,311,552
 3072 ->  113,246,208
4.0
```

Gizli boyut her iki katına çıktığında blok başına parametre dört katına çıktı. Formül kısaca 12 × d²'dir: 4d² dikkatten, 8d² ileri beslemeden. 768 için bu yaklaşık 7,08 milyon eder. GPT-2 küçükteki bir bloğun gerçek parametre sayısı, sapma ve normalizasyon parametreleriyle birlikte 7.087.872'dir; aradaki fark yalnızca bu küçük parametrelerdir.

Bu kare ilişkisi önemli bir sonuç doğurur. Bir modeli büyütmenin iki yolu vardır:

- **Derinlik:** Blok sayısını iki katına çıkarmak, blok parametrelerini iki katına çıkarır.
- **Genişlik:** Gizli boyutu iki katına çıkarmak, blok parametrelerini dört katına çıkarır.

Bu yüzden gizli boyuttaki küçük görünen bir artış bile modeli çok büyütür. Llama 3 70B'nin gizli boyutu 8B'nin yalnızca iki katıdır, ama blok başına parametresi yaklaşık dört katıdır; buna 2,5 kat fazla blok da eklenince bloklardaki toplam parametre yaklaşık on katına çıkar.

::: tip Akılda tutun
Bloktaki parametre sayısı gizli boyutun karesiyle büyür. Gizli boyutu ikiye katlamak, blok başına parametreyi dörde katlar.
:::

## Gerçek modellerde gizli boyut

Aşağıdaki şekil ve tablo, yayımlanmış bazı modellerin gizli boyutlarını gösteriyor:

<LlmHiddenSizesDiagram />

| Model | Gizli boyut | Başlık sayısı | Başlık boyutu | Katman |
| --- | --- | --- | --- | --- |
| GPT-2 küçük (2019) | 768 | 12 | 64 | 12 |
| Qwen2.5 7B (2024) | 3.584 | 28 | 128 | 28 |
| Mistral 7B (2023) | 4.096 | 32 | 128 | 32 |
| Llama 3 8B (2024) | 4.096 | 32 | 128 | 32 |
| Llama 3 70B (2024) | 8.192 | 64 | 128 | 80 |
| GPT-3 175B (2020) | 12.288 | 96 | 128 | 96 |
| Llama 3 405B (2024) | 16.384 | 128 | 128 | 126 |

Tablodan birkaç düzen okunuyor:

- **Başlık boyutu çoğu zaman 128'dir.** Model büyüdükçe başlıklar genişlemiyor, sayıları artıyor. Llama 3 405B'de 128 başlığın her biri 128 sayılık bir parçaya bakıyor.
- **Bütün gizli boyutlar 128'in katıdır.** Bu, başlık boyutunun 128 olarak sabit tutulmasının doğal sonucudur: gizli boyut = başlık sayısı × 128.
- **Aynı sınıftaki modeller benzer genişliktedir.** Tablodaki 7-8 milyar parametreli üç modelin gizli boyutu 3.584 ile 4.096 arasındadır.

Kapalı ağırlıklı modellerin (Claude, Gemini, GPT-4 ve sonrası) gizli boyutları yayımlanmamıştır. Bu konuda internette dolaşan sayılar tahminden ibarettir. Bilinenler [Claude ve Gemini mimarisi](./closed-model-architectures) konusunda.

## Bellek ve hız açısından gizli boyut

Gizli boyut yalnızca parametre sayısını değil, çalışma sırasında kullanılan belleği de belirler. Bir token'ın vektörü, her sayı 2 bayt tutan BF16 biçiminde saklandığında gizli boyut × 2 bayt yer kaplar:

```python
modeller = {
    "GPT-2 (küçük)": (768, 12),
    "Llama 3 8B": (4096, 32),
    "Llama 3 70B": (8192, 64),
}
for ad, (gizli, baslik) in modeller.items():
    bayt = gizli * 2                     # BF16: sayı başına 2 bayt
    print(f"{ad:14} başlık boyutu {gizli // baslik:>3}, bir vektör {bayt / 1024:>4.1f} KiB")
```

```text
GPT-2 (küçük)  başlık boyutu  64, bir vektör  1.5 KiB
Llama 3 8B     başlık boyutu 128, bir vektör  8.0 KiB
Llama 3 70B    başlık boyutu 128, bir vektör 16.0 KiB
```

Tek bir vektör küçük görünür. Ama model bir prompt'u işlerken her token için, her katmanda bu boyda vektörler üretir. Üretim sırasında saklanan [KV önbelleği](./attention-heads) de her katmanda, her token için bir anahtar ve bir değer vektörü tutar. Bütün başlıkların kendi anahtar ve değerini sakladığı bir modelde bu, token ve katman başına gizli boyutun iki katı kadar sayı demektir. Gizli boyut büyüdükçe bu bellek de büyür. Uzun prompt'ların neden bu kadar bellek istediği [Bağlam uzunluğu](./context-length) konusunda hesaplanıyor.

Hesaplama süresi de gizli boyuta bağlıdır. Bir token'ı bir bloktan geçirmek için yapılan çarpma sayısı, kabaca o bloğun parametre sayısı kadardır. Bu yüzden gizli boyutu iki katına çıkarmak, token başına hesaplamayı da yaklaşık dört katına çıkarır.

::: warning "Gömme boyutu" ile "gömme modeli" karıştırılmamalı
Bazı API'ler bir metni tek bir vektöre çeviren ayrı **gömme modelleri** (**embedding models**) sunar ve bu vektörlerin boyunu belgelerinde yazar. Bu vektörler arama ve benzerlik işleri için üretilir. Bir LLM'in gizli boyutu ise modelin içindeki çalışma genişliğidir ve kullanıcıya doğrudan verilmez. Bir gömme modelinin 1.024 boyutlu vektör döndürmesi, bir LLM'in gizli boyutu hakkında bir şey söylemez.
:::

::: warning Daha geniş model her zaman daha iyi değildir
Gizli boyut büyüdükçe vektörler daha çok bilgi taşıyabilir, ama bu kapasitenin dolması için daha çok veri ve daha uzun eğitim gerekir. Aynı hesaplama bütçesiyle, daha dar ama daha uzun eğitilmiş bir model daha iyi sonuç verebilir. Genişlik, derinlik ve veri miktarı arasındaki denge [Ölçekleme yasaları](./scaling-laws) konusunda ele alınıyor.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Gizli boyut | hidden dimension, hidden size, d_model | Modelin içinde her token'ı temsil eden vektördeki sayı adedi. |
| Vektör | vector | Sıralı bir sayı listesi. |
| Gömme vektörü | embedding | Bir token'ı temsil eden ilk vektör; gömme tablosundan gelir. |
| Gizli katman | hidden layer | Girdi ile çıktı arasındaki, dışarıdan görünmeyen katman. |
| Nokta çarpım | dot product | İki vektörün karşılıklı sayılarının çarpımlarının toplamı. |
| Kosinüs benzerliği | cosine similarity | İki vektörün yönlerinin ne kadar benzediğini ölçen sayı. |
| Süperpozisyon | superposition | Bir ağın boyut sayısından fazla özelliği aynı vektöre sıkıştırması. |
| Başlık boyutu | head dimension | Bir dikkat başlığının baktığı vektör parçasının boyu. |
| İleri besleme boyutu | intermediate size, FFN dimension | İleri besleme ağının ara katmanının genişliği. |
| BF16 | bfloat16 | Her sayıyı 2 baytta saklayan sayı biçimi. |

## Özet

::: tip Özet
- Gizli boyut, modelin içinde her token'ı temsil eden vektördeki sayı adedidir: GPT-2 küçükte 768, Llama 3 8B'de 4.096, Llama 3 405B'de 16.384.
- Benzer bağlamlarda kullanılan token'ların vektörleri birbirine yaklaşır; benzerlik nokta çarpım ve kosinüs benzerliğiyle ölçülür.
- Vektördeki tek tek sayılar genellikle insanın okuyabileceği bir anlam taşımaz; anlam birçok sayıya dağılmıştır.
- Artık bağlantılar nedeniyle gizli boyut bütün model boyunca sabittir. Başlık boyutu = gizli boyut / başlık sayısı; ileri besleme ağı vektörü geçici olarak genişletir.
- Blok başına parametre gizli boyutun karesiyle büyür: gizli boyutu ikiye katlamak parametreyi dörde katlar.
- Gizli boyut, çalışma sırasındaki belleği ve token başına hesaplamayı da belirler.
:::

## Kaynaklar

- [Vaswani ve diğerleri (2017), Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- [Llama Team, AI @ Meta (2024), The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)
- [Hugging Face: GPT-2 yapılandırma dosyası](https://huggingface.co/openai-community/gpt2/blob/main/config.json)
- [Hugging Face: Qwen2.5-7B yapılandırma dosyası](https://huggingface.co/Qwen/Qwen2.5-7B/blob/main/config.json)
- [Elhage ve diğerleri (2022), Toy Models of Superposition](https://transformer-circuits.pub/2022/toy_model/index.html)
- [Wikipedia: GPT-3](https://en.wikipedia.org/wiki/GPT-3)
