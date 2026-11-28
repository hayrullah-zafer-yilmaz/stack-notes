---
title: Model katmanları (Model Layers)
description: Bir LLM'deki katmanın (Transformer bloğunun) ne olduğu, artık akış ve artık bağlantılar, normalizasyon, dikkat ve ileri besleme alt katmanları, Python ile oyuncak bir blok, bir bloğun parametre sayısı, modellerin katman sayıları, katmanların ne öğrendiğine dair bulgular, derinliğin bedeli ve sık yapılan hatalar.
---

# Model katmanları (Model Layers)

Bir LLM'in içinde aynı yapıda onlarca blok üst üste dizilir ve her token'ın vektörü bu bloklardan sırayla geçer. Bu bloklara **katman** (**layer**) denir. Bu sayfada tek bir katmanın içine bakacak, katmanların neden "üzerine ekleyerek" çalıştığını görecek ve katman sayısının modele ne kattığını, neye mal olduğunu öğreneceksiniz.

::: info Bu konuda
- Katman, blok ve alt katman kavramları
- Artık akış: vektör katmandan katmana nasıl taşınır?
- Bir bloğun içi: normalizasyon, dikkat ve ileri besleme
- Python ile oyuncak bir blok
- Bir bloğun parametre sayısı ve ileri besleme ağının payı
- Gerçek modellerin katman sayıları
- Farklı katmanlar ne öğrenir? Araştırmalardan bulgular
- Derinliğin bedeli ve sık yapılan hatalar
:::

## Katman nedir?

[Model mimarisi](./model-architecture) konusunda bir LLM'in dört duraklı hattını gördünüz: tokenizer, gömme tablosu, N Transformer bloğu ve çıktı başlığı. Bu sayfa üçüncü durağın içine bakıyor.

LLM'ler bir tür **sinir ağıdır** (**neural network**). Sinir ağı, sayıları art arda gelen basit hesap adımlarından geçiren ve bu adımlardaki ağırlıkları eğitimle ayarlayan bir sistemdir. Bu hesap adımlarının her birine katman denir. Bir fabrikadaki üretim bandını düşünebilirsiniz: ürün banttaki istasyonlardan sırayla geçer ve her istasyon üzerinde biraz çalışır. Sinir ağlarının genel yapısı ilerideki bir bölümde ayrıntılı anlatılacak; [Bağlantıcı yapay zeka](../03-fundamentals/connectionist-ai) konusu ise fikrin tarihini özetler.

LLM'lerde "katman" sözcüğü iki anlamda kullanılır:

- **Geniş anlamda:** Bir **Transformer bloğu**. Bir modelin "32 katmanlı" olduğunu söylediğinizde 32 blok kastedilir. Yapılandırma dosyalarında bu sayı genellikle `num_hidden_layers` ya da `n_layer` adıyla yazılır.
- **Dar anlamda:** Bloğun içindeki tek tek parçalar: dikkat katmanı, ileri besleme katmanı, normalizasyon katmanı. Bunlara **alt katman** (**sublayer**) da denir.

Bu sayfada "katman" dediğimizde, aksi belirtilmedikçe bir Transformer bloğunu kastediyoruz.

Bütün bloklar aynı yapıdadır: aynı parçalar, aynı boyutlar. Onları birbirinden ayıran tek şey ağırlıklarıdır. Her bloğun kendi ağırlık tabloları vardır ve bu tablolar eğitimde ayrı ayrı ayarlanır. Bu yüzden 32 blok, aynı işi 32 kez tekrarlamaz; her biri farklı bir iş öğrenir.

::: tip Akılda tutun
LLM'lerde bir katman, genellikle bir Transformer bloğudur. Bloklar yapı olarak birbirinin kopyasıdır, ağırlık olarak her biri farklıdır.
:::

## Artık akış: üzerine ekleyerek ilerlemek

Bir token'ın vektörü 32 bloktan geçerken nasıl değişir? En basit fikir, her bloğun vektörü alıp yerine yepyeni bir vektör koymasıdır. Transformer böyle çalışmaz. Her blok, gelen vektöre **küçük bir düzeltme ekler**:

```text
x = x + blok_ciktisi(x)
```

Buna **artık bağlantı** (**residual connection**) denir. "Artık" sözcüğü, bloğun hesapladığı şeyin bütün vektör değil, yalnızca bir fark, bir düzeltme olmasından gelir. Vektörün bütün bloklar boyunca taşındığı ana yola da **artık akış** (**residual stream**) denir.

Bunu bir taslak metin üzerinde çalışan editörler zinciri gibi düşünebilirsiniz. İlk editör metni baştan yazmaz; birkaç kelimeyi düzeltir ve metni bir sonrakine verir. İkinci editör de üzerine birkaç düzeltme ekler. Sonunda metin, ilk taslak artı bütün düzeltmelerin toplamıdır. Bir editör kötü bir iş çıkarsa bile önceki emek kaybolmaz.

Aşağıdaki kod bu fikri iki sayılık bir vektörle gösteriyor. Üç katmanın her biri vektöre elle seçilmiş bir düzeltme ekliyor:

```python
x = [0.20, -0.10]              # gömme tablosundan gelen vektör

duzeltmeler = [                # her katmanın eklediği fark (elle seçildi)
    [0.30, 0.05],
    [-0.05, 0.40],
    [0.10, 0.10],
]

for katman_no, duzeltme in enumerate(duzeltmeler, start=1):
    x = [a + b for a, b in zip(x, duzeltme)]   # x = x + düzeltme
    print(katman_no, [round(d, 2) for d in x])
```

```text
1 [0.5, -0.05]
2 [0.45, 0.35]
3 [0.55, 0.45]
```

Vektör her katmanda biraz kaydı. Son vektör, başlangıç vektörüyle üç düzeltmenin toplamıdır: 0,20 + 0,30 − 0,05 + 0,10 = 0,55. Gerçek bir modelde düzeltmeler elle seçilmez; her bloğun ağırlıklarından hesaplanır.

Artık bağlantının iki büyük faydası vardır:

- **Derin ağlar eğitilebilir hale gelir.** Eğitim sırasında modelin hatası, sondan başa doğru bütün katmanlara geri yayılır ve her katmanın ağırlıkları buna göre ayarlanır. Bu geri yayılan sinyale **gradyan** (**gradient**) denir; ilerideki bir bölümde ayrıntılı anlatılacak. Artık bağlantı olmadan, onlarca katmanlık bir ağda bu sinyal başa ulaşana kadar sönebilir. Toplama işlemi, sinyalin bütün katmanları atlayarak doğrudan ilerleyebileceği bir otoyol açar.
- **Katmanlar ortak bir alana yazar.** Bütün bloklar aynı vektörü okur ve aynı vektöre ekler. Bir blokta eklenen bilgi, sonraki bütün bloklar tarafından okunabilir. Anthropic araştırmacılarının 2021'de yayımladığı bir çalışma, artık akışı tam da böyle tanımlar: katmanların bilgi okuduğu ve bilgi yazdığı ortak bir iletişim kanalı.

::: tip Akılda tutun
Bir blok vektörü yeniden yazmaz, üzerine bir düzeltme ekler: x = x + blok(x). Vektörün bloklar boyunca taşındığı bu yola artık akış denir.
:::

## Bir bloğun içi

Artık akışı anladıktan sonra bir bloğun içi kolayca okunur. Llama 3 gibi bugünkü modellerde bir blok şöyle çalışır:

<LlmLayersBlockDiagram />

1. **Normalizasyon:** Vektörün bir kopyası alınır ve ölçeği düzeltilir.
2. **Dikkat:** Normalleştirilmiş vektörler üzerinde dikkat hesaplanır. Bu adımda token'lar birbirinden bilgi alır. Sonuç artık akışa eklenir.
3. **Normalizasyon:** Güncellenen vektörün yeni bir kopyası alınır ve yine ölçeği düzeltilir.
4. **İleri besleme:** Her token'ın vektörü kendi başına ileri besleme ağından geçer. Sonuç yine artık akışa eklenir.

Bu iki alt katmanı tek tek açalım.

### Normalizasyon

Vektörlerdeki sayılar katmanlar boyunca büyüyüp küçülebilir. Bir katman çok büyük sayılarla, öteki çok küçük sayılarla karşılaşırsa eğitim kararsızlaşır. **Normalizasyon** (**normalization**), bir vektörü işlemeden önce ölçeğini sabit bir düzeye getirir. Bir ses mikserinde girişteki sesi, kanal ne kadar yüksek ya da alçak gelirse gelsin aynı seviyeye çeken düğmeye benzer.

Llama ailesi **RMSNorm** adlı bir yöntem kullanır. RMSNorm, vektördeki sayıların karelerinin ortalamasını alır, karekökünü hesaplar ve her sayıyı bu değere böler:

```python
import math

def rms_norm(v, eps=1e-5):
    rms = math.sqrt(sum(d * d for d in v) / len(v) + eps)   # karelerin ortalamasının kökü
    return [d / rms for d in v]

print([round(d, 2) for d in rms_norm([3.0, -4.0])])      # → [0.85, -1.13]
print([round(d, 2) for d in rms_norm([300.0, -400.0])])  # → [0.85, -1.13]
```

İki vektör yüz kat farklı ölçekte olduğu halde normalizasyondan sonra aynı sonucu verdi. Yönleri aynı olduğu için normalizasyon onları eşitledi. `eps` sıfıra bölmeyi önleyen çok küçük bir sayıdır. Gerçek RMSNorm, sonucu ayrıca öğrenilmiş bir ağırlık listesiyle çarpar; bu ayrıntıyı burada atladık. Llama 3 8B'nin her bloğunda iki normalizasyon vardır ve her biri 4.096 parametre taşır.

Normalizasyonun dikkatten ve ileri beslemeden **önce** yapılmasına **ön normalizasyon** (**pre-normalization**) denir. 2017'deki ilk Transformer normalizasyonu alt katmandan sonra yapıyordu. Sonraki modellerin çoğu, daha kararlı eğitildiği için normalizasyonu öne aldı. Eğitimdeki kararlılık sorunları [Eğitim kararlılığı](./training-stability) konusunda.

### Dikkat alt katmanı

Dikkat, bloğun token'lar arasında bilgi taşıyan tek parçasıdır. Her token, kendisi ve önceki token'lar arasından hangilerinin kendisi için önemli olduğuna bakar ve onlardan bilgi toplar. "Kedi halının üstünde" cümlesinde "nın" eki bu adımda " halı" kelimesinden bilgi alabilir. Dikkatin nasıl hesaplandığı, neden birden çok "başlık" kullanıldığı ve bunun belleğe etkisi [Dikkat başlıkları](./attention-heads) konusunda anlatılıyor.

### İleri besleme alt katmanı

İleri besleme ağı (**feed-forward network**, kısaca **FFN**; **MLP** de denir) her token'a ayrı ayrı uygulanır. Diğer token'lara bakmaz. Üç adımda çalışır:

1. Vektörü genişletir: Llama 3 8B'de 4.096 sayılık vektör, 14.336 sayılık bir ara vektöre çevrilir.
2. Bu ara vektöre doğrusal olmayan bir işlem uygular. Llama 3'te bu işleme **SwiGLU** denir. Bu adım olmasaydı, art arda gelen bütün çarpımlar tek bir çarpıma indirgenebilir ve ağ derinliğin faydasını göremezdi.
3. Ara vektörü yeniden 4.096 sayıya daraltır.

Dikkatin "token'lar arası iletişim", ileri beslemenin ise "her token üzerinde düşünme" olduğu söylenebilir. Bu benzetme kaba ama işe yarar: dikkat bilgiyi taşır, ileri besleme taşınan bilgiyle hesap yapar. Geva ve arkadaşlarının 2021 çalışması bu benzetmeyi destekler: ileri besleme katmanları bir tür anahtar-değer belleği gibi davranır. Her "anahtar" eğitim metinlerindeki belirli bir örüntüye tepki verir, her "değer" de o örüntüden sonra gelmesi olası token'ları öne çıkarır. Aynı çalışmaya göre alt katmanlar daha yüzeysel, üst katmanlar daha anlamsal örüntüler yakalar.

İleri besleme ağı, [uzman karışımı](./mixture-of-experts) modellerinde değişen parçadır. MoE modellerinde her bloktaki tek ileri besleme ağının yerini birkaç "uzman" ağ alır ve her token için bunların yalnızca birkaçı çalışır. Bloğun geri kalanı aynı kalır.

::: tip Akılda tutun
Bir blokta iki alt katman vardır: dikkat token'lar arasında bilgi taşır, ileri besleme her token'ı kendi başına işler. İkisinden önce normalizasyon yapılır, ikisinin sonucu da artık akışa eklenir.
:::

## Python ile oyuncak bir blok

Şimdi bu parçaları birleştirip iki sayılık vektörlerle çalışan oyuncak bir blok yazalım. Dikkat burada "önceki token'ların ortalamasının yarısı", ileri besleme ise "negatif sayıları sıfırla ve 0,3 ile çarp" kadar basit. Amaç gerçek hesabı değil, bloğun iskeletini görmek:

```python
import math

def rms_norm(v, eps=1e-5):
    rms = math.sqrt(sum(d * d for d in v) / len(v) + eps)
    return [d / rms for d in v]

def dikkat(vektorler, i):
    gorulen = vektorler[: i + 1]                          # kendisi ve öncekiler
    return [sum(sutun) / len(gorulen) * 0.5 for sutun in zip(*gorulen)]

def ileri_besleme(v):
    return [max(0.0, d) * 0.3 for d in v]                 # her token kendi başına

def blok(vektorler):
    normlu = [rms_norm(v) for v in vektorler]
    ara = [[a + b for a, b in zip(v, dikkat(normlu, i))]  # x = x + dikkat(norm(x))
           for i, v in enumerate(vektorler)]
    return [[a + b for a, b in zip(v, ileri_besleme(rms_norm(v)))]  # x = x + ffn(norm(x))
            for v in ara]

x = [[0.28, -0.95], [0.47, 0.35], [-0.16, -0.94], [-0.95, -0.60]]  # Kedi, halı, nın, üstünde
for katman_no in range(1, 4):
    x = blok(x)
    print(katman_no, [round(d, 2) for d in x[-1]])        # son token'ın vektörü
```

```text
1 [-0.94, -0.93]
2 [-0.82, -1.36]
3 [-0.61, -1.83]
```

`blok` fonksiyonu, şekildeki dört adımın birebir karşılığıdır. İki satırdaki `a + b` toplamları artık bağlantılardır. Aynı `blok` fonksiyonu üç kez çağrıldı, yani oyuncak modelimiz üç katmanlıdır. Gerçek modelde her katmanın ağırlıkları farklı olurdu; burada sadelik için üçü de aynı hesabı yapıyor.

Çıktıda " üstünde" token'ının vektörünün katmanlar boyunca nasıl kaydığını görüyorsunuz. Başlangıçta [-0,95, -0,60] olan vektör, önceki token'lardan bilgi aldıkça değişti. Gerçek bir modelde bu kayma rastgele değildir: son katmana gelindiğinde vektör, sonraki token'ı tahmin etmeye yarayacak bilgiyi taşır.

## Bir bloğun parametre sayısı

Bir bloğun kaç parametre taşıdığı, gizli boyuttan ve ileri besleme genişliğinden hesaplanabilir. Llama 3 8B'nin sayılarıyla:

```python
def blok_parametresi(gizli, kv_genisligi, ara):
    dikkat = 2 * gizli * gizli + 2 * gizli * kv_genisligi   # sorgu ve çıktı + anahtar ve değer
    ileri_besleme = 3 * gizli * ara                         # SwiGLU'da üç tablo
    return dikkat, ileri_besleme

dikkat, ileri = blok_parametresi(gizli=4096, kv_genisligi=1024, ara=14_336)
print(f"dikkat        : {dikkat:>11,}")
print(f"ileri besleme : {ileri:>11,}")
print(f"bir blok      : {dikkat + ileri + 2 * 4096:>11,}")   # + iki normalizasyon
print(f"ileri besleme payı: %{100 * ileri / (dikkat + ileri):.0f}")
```

```text
dikkat        :  41,943,040
ileri besleme : 176,160,768
bir blok      : 218,112,000
ileri besleme payı: %81
```

Bir blok yaklaşık 218 milyon parametre taşır ve bunun yüzde 81'i ileri besleme ağındadır. 32 blok yaklaşık 6,98 milyar parametre eder; modelin toplam 8,03 milyar parametresinin yüzde 87'si. `kv_genisligi` değerinin neden 4.096 değil de 1.024 olduğu, yani anahtar ve değer tablolarının neden daha küçük olduğu [Dikkat başlıkları](./attention-heads) konusundaki GQA bölümünde açıklanıyor.

Parametre sayısını büyütmenin iki yolu vardır: daha çok blok eklemek (derinlik) ya da her bloğu genişletmek ([gizli boyut](./hidden-dimensions)). Blok sayısını iki katına çıkarmak blok parametrelerini iki katına çıkarır. Gizli boyutu iki katına çıkarmak ise her bloktaki tabloların hem eni hem boyu büyüdüğü için blok parametrelerini yaklaşık dört katına çıkarır.

## Gerçek modellerin katman sayıları

Aşağıdaki şekil, yayımlanmış bazı modellerin blok sayılarını gösteriyor:

<LlmLayersDepthDiagram />

| Model | Katman | Gizli boyut | Yaklaşık parametre |
| --- | --- | --- | --- |
| GPT-2 küçük (2019) | 12 | 768 | 124 milyon |
| Qwen2.5 7B (2024) | 28 | 3.584 | 7,6 milyar |
| Mistral 7B (2023) | 32 | 4.096 | 7,2 milyar |
| Llama 3 8B (2024) | 32 | 4.096 | 8 milyar |
| Llama 3 70B (2024) | 80 | 8.192 | 70 milyar |
| GPT-3 175B (2020) | 96 | 12.288 | 175 milyar |
| Llama 3 405B (2024) | 126 | 16.384 | 405 milyar |

GPT-2, Qwen2.5 ve Mistral'in parametre sayıları yapılandırma dosyalarından hesaplandı; diğerleri modellerin adındaki yuvarlak sayılardır.

Model büyüdükçe hem katman sayısı hem gizli boyut artıyor, ama ikisi aynı hızla artmıyor. Llama 3 70B, 8B'ye göre 2,5 kat derin ve 2 kat geniştir. Llama 3 405B ise 8B'nin yaklaşık 4 katı derinlikte ve 4 katı genişliktedir. Model ölçeğinin nasıl seçildiği [Model ölçeği](./model-scale) ve [Ölçekleme yasaları](./scaling-laws) konularında.

::: tip Akılda tutun
Katman sayısı modelin derinliğidir, gizli boyut genişliğidir. Bugünkü LLM'ler birkaç düzineden yüzü aşkın bloğa kadar uzanır.
:::

## Farklı katmanlar ne öğrenir?

Bütün bloklar aynı yapıdadır, ama eğitimden sonra farklı işler üstlenirler. Bunu doğrudan görmek zordur, çünkü ağırlıklar insanın okuyabileceği kurallar değil, milyonlarca sayıdır. Araştırmacılar dolaylı yöntemler kullanır: bir katmanın çıktısından belirli bir bilginin (örneğin bir kelimenin türünün) çıkarılıp çıkarılamadığına bakarlar.

İki bulgu bu konuda iyi bir fikir verir:

- **Alt katmanlardan üst katmanlara bir sıra vardır.** Tenney ve arkadaşlarının 2019'da BERT üzerinde yaptığı çalışma, dil bilgisinin model içinde belli bir sırayla ortaya çıktığını buldu: önce kelime türleri, sonra cümle yapısı, sonra varlık adları, sonra anlamsal roller ve en son zamir çözümlemesi (bir zamirin kime işaret ettiği). Çalışma, modelin bazen üst katmanlardaki bilgiyle alt katmanlardaki kararları düzelttiğini de gözlemledi. BERT bir kodlayıcı modeldir, ama benzer bir katman katman ilerleme kod çözücü modellerde de gözlenir.
- **Bütün katmanlar eşit derecede gerekli değildir.** Gromov ve arkadaşlarının 2024 çalışması, bazı açık ağırlıklı modellerde katmanların yarısına kadarının çıkarılıp kısa bir ince ayarla "onarılması" durumunda, yaygın soru-cevap testlerindeki başarının çok az düştüğünü gösterdi. Yazarlar bunu iki biçimde yorumlar: ya bugünkü eğitim yöntemleri derin katmanları iyi kullanamıyor, ya da bilginin saklanmasında sığ katmanlar kritik rol oynuyor.

Bu bulgular "katman 5 dilbilgisi yapar, katman 20 olgu bilir" gibi kesin bir iş bölümü olduğu anlamına gelmez. İşler katmanlara dağılmıştır ve sınırlar bulanıktır. Modellerin içini anlamaya çalışan alan [Açıklanabilir yapay zeka](../03-fundamentals/explainable-ai) konusunda genel olarak ele alınıyor.

::: warning Katman sayısı "düşünme adımı" sayısı değildir
"32 katmanlı model, bir soruyu 32 adımda düşünür" gibi cümleler yanıltıcıdır. Katmanlar her token için bir kez, sabit sayıda çalışır; zor bir soru için ek katman açılmaz. Bir modelin bir soru üzerinde daha uzun "düşünmesi", daha fazla token üretmesiyle olur. [Akıl yürüten modeller](./reasoning-models) bu fikri kullanır.
:::

## Derinliğin bedeli

Katmanlar sırayla çalışmak zorundadır: 5. blok, 4. bloğun çıktısını bekler. Bir token üretmek için bütün katmanlardan sırayla geçmek gerekir. Bu yüzden derinlik, bir token'ın üretilme süresine doğrudan yansır. 126 katmanlı bir model, aynı genişlikteki 32 katmanlı bir modele göre her token için yaklaşık dört kat daha fazla sıralı adım atar.

Bir bloğun içindeki hesaplar ise büyük ölçüde paralel yapılabilir: bir matris çarpımındaki binlerce çarpma aynı anda yapılır. Bu yüzden model tasarımcıları derinlik ile genişlik arasında bir denge kurar. Çok geniş ama sığ bir model donanımı iyi kullanır ama karmaşık örüntüleri öğrenmekte zorlanabilir. Çok derin ama dar bir model ise yavaş çalışır ve eğitimi zorlaşır.

Büyük modelleri birden çok GPU'ya dağıtırken de katmanlar doğal bir bölme noktasıdır. Örneğin 80 katmanlı bir modelin ilk 40 katmanı bir GPU grubunda, son 40 katmanı başka bir grupta çalışabilir. Bu yönteme [ardışık düzen paralelliği](./pipeline-parallelism) denir.

::: warning Daha çok katman her zaman daha iyi değildir
Katman eklemek modeli büyütür, ama büyük model kendiliğinden daha iyi olmaz. Daha büyük bir modelin iyi eğitilmesi için daha çok veri ve daha çok hesaplama gerekir. Aynı hesaplama bütçesinde, daha az katmanlı ama daha uzun eğitilmiş bir model daha iyi sonuç verebilir. Bu dengeyi [Ölçekleme yasaları](./scaling-laws) konusu anlatır.
:::

::: warning Katman sayısı tek başına modelin boyutunu söylemez
Qwen2.5 7B 28 katmanlıdır, Llama 3 8B 32 katmanlı. Ama ikisinin parametre sayıları birbirine yakındır, çünkü gizli boyutları ve ileri besleme genişlikleri farklıdır. Bir modeli tanımak için katman sayısına, gizli boyuta ve sözlük boyutuna birlikte bakın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Katman | layer | LLM'lerde genellikle bir Transformer bloğu; dar anlamda bloğun bir parçası. |
| Blok | block | Normalizasyon, dikkat ve ileri besleme alt katmanlarından oluşan birim. |
| Alt katman | sublayer | Bloğun içindeki dikkat ya da ileri besleme parçası. |
| Sinir ağı | neural network | Sayıları art arda gelen, ağırlıkları öğrenilen hesap adımlarından geçiren sistem. |
| Artık bağlantı | residual connection | Alt katmanın sonucunu vektörün üzerine ekleyen bağlantı. |
| Artık akış | residual stream | Vektörün bütün bloklar boyunca taşındığı ana yol. |
| Normalizasyon | normalization | Vektörün ölçeğini sabit bir düzeye getiren işlem. |
| RMSNorm | RMSNorm | Vektörü karelerinin ortalamasının köküne bölen normalizasyon türü. |
| Ön normalizasyon | pre-normalization | Normalizasyonun alt katmandan önce yapılması. |
| İleri besleme ağı | feed-forward network (FFN, MLP) | Her token'a ayrı uygulanan, vektörü genişletip daraltan ağ. |
| SwiGLU | SwiGLU | Llama 3'ün ileri besleme ağında kullanılan doğrusal olmayan işlem. |
| Derinlik | depth | Modeldeki blok sayısı. |

## Özet

::: tip Özet
- LLM'lerde bir katman genellikle bir Transformer bloğudur. Bloklar yapı olarak aynı, ağırlık olarak farklıdır.
- Her blok vektörü yeniden yazmaz, üzerine bir düzeltme ekler: x = x + blok(x). Bu yol artık akıştır ve derin modellerin eğitilebilmesini sağlar.
- Bir blokta önce normalizasyon ve dikkat (token'lar arası bilgi), sonra normalizasyon ve ileri besleme (her token kendi başına) çalışır.
- Llama 3 8B'de bir blok yaklaşık 218 milyon parametre taşır; bunun yüzde 81'i ileri besleme ağındadır.
- Katman sayıları GPT-2 küçükteki 12'den Llama 3 405B'deki 126'ya kadar uzanır.
- Alt katmanlar daha yüzeysel, üst katmanlar daha soyut bilgiyi işleme eğilimindedir, ama iş bölümü kesin değildir.
- Katmanlar sırayla çalışır; derinlik, her token'ın üretim süresine doğrudan yansır.
:::

## Kaynaklar

- [Vaswani ve diğerleri (2017), Attention Is All You Need](https://arxiv.org/abs/1706.03762)
- [Llama Team, AI @ Meta (2024), The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)
- [Elhage ve diğerleri (2021), A Mathematical Framework for Transformer Circuits](https://transformer-circuits.pub/2021/framework/index.html)
- [Tenney, Das ve Pavlick (2019), BERT Rediscovers the Classical NLP Pipeline](https://arxiv.org/abs/1905.05950)
- [Gromov ve diğerleri (2024), The Unreasonable Ineffectiveness of the Deeper Layers](https://arxiv.org/abs/2403.17887)
- [Geva ve diğerleri (2021), Transformer Feed-Forward Layers Are Key-Value Memories](https://arxiv.org/abs/2012.14913)
