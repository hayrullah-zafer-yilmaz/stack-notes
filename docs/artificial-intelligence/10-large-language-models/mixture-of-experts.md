---
title: Uzman karışımı (Mixture of Experts)
description: Uzman karışımı (MoE) fikri, yönlendirici ve uzmanlar, koşullu hesaplama ve neden verimli olduğu, Python ile küçük bir MoE katmanı, 1991'den bugüne tarihçe, MoE'nin Transformer içindeki yeri, uzmanların gerçekte ne öğrendiği, bellek, dengeleme ve dağıtık eğitim zorlukları.
---

# Uzman karışımı (Mixture of Experts)

Bir hastaneye girdiğinizde sizi önce danışma karşılar ve şikayetinize göre doğru bölüme gönderir. Hastanedeki bütün doktorlar sizi tek tek muayene etmez. Uzman karışımı (**mixture of experts**, kısaca **MoE**), bir dil modelinin içinde aynı fikri uygular: modelin bir bölümü birçok "uzman"a bölünür ve her parça metin için bu uzmanlardan yalnızca birkaçı çalışır. Bu sayfada fikrin nereden geldiğini, neden bu kadar yaygınlaştığını, Python ile küçük bir MoE katmanının nasıl çalıştığını ve hangi bedelleri getirdiğini göreceksiniz.

::: info Bu konuda
- Önce birkaç kavram: token, parametre, katman ve ileri beslemeli ağ
- MoE fikri: uzmanlar, yönlendirici ve ağırlıklı toplam
- Koşullu hesaplama: neden daha az işlemle daha büyük model?
- Python ile küçük bir MoE katmanı ve işlem sayacı
- Kısa tarihçe: Jacobs ve arkadaşları (1991), Shazeer ve arkadaşları (2017), Switch Transformer (2021) ve sonrası
- MoE'nin Transformer bloğundaki yeri
- Uzmanlar gerçekte neyin uzmanıdır?
- Bedeller: bellek, yük dengeleme, iletişim, ince ayar ve kararlılık
:::

## Önce birkaç kavram

MoE, büyük dil modellerinin (**LLM**) iç yapısıyla ilgili bir fikirdir. Bu yüzden önce dört kavramı kısaca tanıyalım. Hepsi ilerideki bölümlerde ayrıntılı anlatılacak.

**Token.** Bir LLM metni harf harf ya da kelime kelime değil, token denen parçalar halinde işler. Türkçede "belirteç" de denir. Bir token bir kelime, bir kelimenin parçası ya da bir noktalama işareti olabilir. "Kediler süt içti." cümlesi örneğin "Kedi", "ler", " süt", " içti", "." gibi parçalara bölünebilir. Model, her token'ı sayılardan oluşan uzun bir listeye, yani bir vektöre çevirir. Bu listeye gömme vektörü (**embedding**) denir. Bir kelimenin "kimlik kartı" gibi düşünebilirsiniz: kartın üzerindeki binlerce sayı, kelimenin anlamı ve bağlamı hakkında bilgi taşır.

**Parametre.** Model, eğitim sırasında ayarlanan çok sayıda sayıdan oluşur. Bunlara parametre ya da ağırlık denir. Bir ses mikserindeki düğmeler gibi düşünün: her düğmenin konumu sonucu biraz değiştirir. "7B" bir modelin yaklaşık 7 milyar (**billion**) parametresi olduğu anlamına gelir. Ayrıntısı [Model parametreleri](./model-parameters) konusunda.

**Katman.** Model, token vektörünü sırayla bir dizi işlem bloğundan geçirir. Her bloğa katman denir. Bir montaj hattındaki istasyonlara benzer: vektör her istasyonda biraz daha işlenir. Bir LLM'de onlarca katman bulunur. Ayrıntısı [Model katmanları](./model-layers) konusunda.

**İleri beslemeli ağ.** Her katmanın içinde iki ana parça vardır. Biri dikkat (**attention**) parçasıdır: token'ın cümledeki diğer token'lara bakıp onlardan bilgi toplamasını sağlar. Diğeri ileri beslemeli ağdır (**feed-forward network**, kısaca **FFN**): her token'ın vektörünü tek başına alır, büyük sayı tablolarıyla çarpar ve dönüştürür. "Çarpar" derken kastedilen matris çarpımıdır: vektördeki her sayı bir tablodaki sayılarla çarpılıp toplanır. Modelin parametrelerinin büyük bölümü bu FFN tablolarında durur. MoE'nin değiştirdiği parça da tam olarak budur.

::: tip Akılda tutun
Bir LLM, token'ları katman katman işler. Her katmanda bir dikkat parçası ve bir ileri beslemeli ağ (FFN) bulunur. MoE, bu FFN parçasını birçok küçük uzmana böler.
:::

## Fikir: herkes her işe bakmasın

Sıradan bir modele yoğun (**dense**) model denir. Yoğun modelde her token, her katmandaki FFN'in bütün parametrelerinden geçer. "Merhaba" token'ı da, bir Python kodundaki `def` token'ı da, bir integral işaretinin token'ı da aynı dev tabloyla çarpılır.

MoE katmanında ise tek bir büyük FFN yerine birkaç ya da birkaç yüz küçük FFN bulunur. Her birine **uzman** (**expert**) denir. Uzmanların önünde küçük bir ağ daha durur: **yönlendirici** (**router**). Eski makalelerde aynı parçaya kapı ağı (**gating network**) da denir. Bir token katmana geldiğinde şunlar olur:

1. Yönlendirici token vektörüne bakar ve her uzmana bir puan verir.
2. En yüksek puanı alan birkaç uzman seçilir. En yüksek k uzmanın seçilmesine top-k yönlendirme denir; k çoğu zaman 1, 2 ya da 8'dir.
3. Yalnızca seçilen uzmanlar token'ı işler. Diğerleri bu token için hiç çalışmaz.
4. Seçilen uzmanların çıktıları, yönlendiricinin verdiği ağırlıklarla toplanır ve katmanın çıktısı olur.

<LlmMoeLayerDiagram />

Hastane benzetmesine dönersek: yönlendirici danışma masasıdır, uzmanlar doktorlardır. Danışma her hastayı bir ya da iki doktora gönderir. Hastanede yüz doktor çalışabilir, ama bir hastanın muayenesi yalnızca iki doktorun zamanını alır. Hastane büyüdükçe bilgi birikimi artar, tek bir hastanın bekleme süresi ise neredeyse aynı kalır.

Yönlendiricinin puanları nasıl hesapladığı, uzmanların neden eşit iş alması gerektiği ve bunun nasıl sağlandığı [Uzman ve yönlendirici ağlar](./expert-and-router-networks) konusunda ayrıntılı anlatılıyor. Bu sayfada büyük resimde kalacağız.

::: tip Akılda tutun
MoE katmanı = birçok uzman + bir yönlendirici. Yönlendirici her token için birkaç uzman seçer, yalnızca onlar çalışır, çıktıları ağırlıklı olarak toplanır.
:::

::: warning "Uzman karışımı" ile "uzman sistemler" aynı şey değildir
Yapay zeka temelleri bölümündeki [uzman sistemler](../03-fundamentals/expert-systems), insan uzmanlardan derlenmiş "eğer şu ise bunu yap" kurallarıyla çalışan programlardır. MoE'deki "uzmanlar" ise kural içermez. Her biri, eğitim sırasında sayıları kendiliğinden ayarlanan küçük bir sinir ağıdır. Kimse bir uzmana "sen tıp uzmanısın" diye bir görev vermez. İsim benzerliği tarihsel bir rastlantıdır.
:::

## Koşullu hesaplama: daha büyük model, aynı işlem

MoE'nin asıl çekiciliği, iki şeyi birbirinden ayırmasıdır:

- **Modelin bildikleri**, toplam parametre sayısıyla büyür. Uzman sayısını artırdıkça modele daha fazla "bilgi saklama yeri" eklersiniz.
- **Bir token'ın maliyeti**, yalnızca o token için çalışan parametrelerle belirlenir. Bunlara etkin (**active**) parametreler denir.

Bu yaklaşıma koşullu hesaplama (**conditional computation**) denir: hangi parametrelerin çalışacağı girdiye göre, yani koşula bağlı olarak seçilir.

Somut bir örnek: Mistral AI'nin Aralık 2023'te yayımladığı Mixtral 8x7B'de her katmanda 8 uzman vardır ve her token için 2'si seçilir. Mixtral makalesine göre her token 47 milyar parametreye erişebilir, ama çıkarım (**inference**) sırasında yalnızca 13 milyarını kullanır. Buradaki "çıkarım", eğitilmiş modeli çalıştırıp çıktı almak demektir; yapay zeka temelleri bölümündeki mantıksal [çıkarım](../03-fundamentals/inference-engines) ile karıştırmayın. Yani Mixtral, bilgi kapasitesi bakımından 47B'lik bir modele, token başına işlem bakımından 13B'lik bir modele yakındır. Ayrıntısı [Mixtral mimarisi](./mixtral-architecture) konusunda.

İsimdeki "8x7B" sizi yanıltmasın: 8 × 7 = 56 milyar etmez. Dikkat parçaları ve sözlük tabloları gibi bazı parçalar bütün uzmanlar için ortaktır, yalnızca FFN kısmı sekiz kopyadır. Toplam bu yüzden 56B değil, yaklaşık 47B'dir. Toplam ve etkin parametrenin nasıl hesaplandığını [Seyrek ve yoğun modeller](./sparse-and-dense-models) konusunda Python ile adım adım yapacaksınız.

::: tip Akılda tutun
MoE'de toplam parametre ile etkin parametre ayrışır. Toplam parametre modelin kapasitesini, etkin parametre bir token'ın işlem maliyetini belirler.
:::

## Python ile küçük bir MoE katmanı

Şimdi fikri çalışan bir programla görelim. Aşağıdaki örnekte her şey küçük ve uydurmadır: token vektörü 4 sayıdan, her uzman 4 × 4'lük bir sayı tablosundan (matristen) oluşur. 4 uzman ve bir yönlendirici var. Program iki durumu karşılaştırır:

- `k = 4`: bütün uzmanlar çalışır. Bu, her şeyi kullanan yoğun bir hesaba benzer.
- `k = 2`: yalnızca en yüksek puanlı iki uzman çalışır. Bu, gerçek MoE'dir.

Program ayrıca kaç çarpma yapıldığını sayar, çünkü bir LLM'in maliyeti büyük ölçüde çarpma sayısıyla ölçülür. Sayılar `random.Random(7)` ile üretildiği için her çalıştırmada aynı sonucu alırsınız.

```python
import math
import random

rng = random.Random(7)
boyut = 4            # token vektöründeki sayı adedi
uzman_sayisi = 4
k = 2                # her token için çalışacak uzman sayısı


def rastgele_matris(satir, sutun):
    return [[round(rng.uniform(-1, 1), 2) for _ in range(sutun)] for _ in range(satir)]


def matris_carp(matris, vektor, sayac):
    sonuc = []
    for satir in matris:
        toplam = 0.0
        for a, b in zip(satir, vektor):
            toplam += a * b
            sayac["carpma"] += 1          # her çarpmayı say
        sonuc.append(toplam)
    return sonuc


def softmax(puanlar):                     # puanları toplamı 1 olan olasılıklara çevirir
    en_buyuk = max(puanlar)
    usler = [math.exp(p - en_buyuk) for p in puanlar]
    toplam = sum(usler)
    return [u / toplam for u in usler]


uzmanlar = [rastgele_matris(boyut, boyut) for _ in range(uzman_sayisi)]
yonlendirici = rastgele_matris(uzman_sayisi, boyut)   # her uzman için bir satır


def moe_katmani(token, k, sayac):
    puanlar = matris_carp(yonlendirici, token, sayac)          # 1. her uzmana puan
    olasiliklar = softmax(puanlar)
    secilenler = sorted(range(uzman_sayisi), key=lambda i: olasiliklar[i], reverse=True)[:k]
    toplam_olasilik = sum(olasiliklar[i] for i in secilenler)  # 2. en iyi k uzman
    cikti = [0.0] * boyut
    for i in secilenler:                                       # 3. yalnızca seçilenler çalışır
        agirlik = olasiliklar[i] / toplam_olasilik
        uzman_ciktisi = matris_carp(uzmanlar[i], token, sayac)
        cikti = [c + agirlik * u for c, u in zip(cikti, uzman_ciktisi)]  # 4. ağırlıklı toplam
    return olasiliklar, secilenler, cikti


token = [0.5, -1.0, 0.25, 2.0]

for secilecek in (uzman_sayisi, k):
    sayac = {"carpma": 0}
    olasiliklar, secilenler, cikti = moe_katmani(token, secilecek, sayac)
    print("k =", secilecek)
    print("  olasılıklar:", [round(p, 3) for p in olasiliklar])
    print("  çalışan uzmanlar:", secilenler)
    print("  çıktı:", [round(c, 3) for c in cikti])
    print("  çarpma sayısı:", sayac["carpma"])
```

Çıktı:

```text
k = 4
  olasılıklar: [0.815, 0.122, 0.021, 0.042]
  çalışan uzmanlar: [0, 1, 3, 2]
  çıktı: [-1.091, 0.153, -1.581, -1.68]
  çarpma sayısı: 80
k = 2
  olasılıklar: [0.815, 0.122, 0.021, 0.042]
  çalışan uzmanlar: [0, 1]
  çıktı: [-1.125, 0.186, -1.699, -1.871]
  çarpma sayısı: 48
```

Ne oldu?

- Yönlendirici iki durumda da aynı puanları verdi. Softmax bu puanları olasılığa çevirdi: 0 numaralı uzman 0,815 ile açık ara önde, 1 numaralı uzman 0,122 ile ikinci. Softmax'ın ayrıntısı [Softmax olasılıkları](./softmax) konusunda.
- `k = 4` iken dört uzmanın hepsi çalıştı. Yönlendiricinin 16 çarpmasına her uzman için 16 çarpma eklendi: 16 + 4 × 16 = 80.
- `k = 2` iken yalnızca 0 ve 1 numaralı uzmanlar çalıştı: 16 + 2 × 16 = 48 çarpma. İşlemin yüzde 40'ı kurtuldu.
- Çıktılar birbirine çok yakın. Çünkü seçilen iki uzman zaten toplam olasılığın yaklaşık yüzde 94'ünü (0,815 + 0,122) taşıyordu. Atılan iki uzmanın katkısı küçüktü.

Gerçek bir modelde bu tasarruf çok daha büyüktür. Uzman sayısı 8 değil 256 olabilir ve token başına 8'i seçilebilir. O zaman FFN işleminin yalnızca 8/256'sı, yani yaklaşık yüzde 3'ü yapılır. [DeepSeek mimarisi](./deepseek-architecture) tam olarak böyle çalışır.

::: warning Bu örnek, eğitimi göstermiyor
Örnekteki uzmanlar ve yönlendirici rastgele sayılardan oluşuyor. Gerçek bir modelde bu sayılar eğitim sırasında birlikte ayarlanır: yönlendirici hangi uzmanın hangi token'da işe yaradığını, uzmanlar da kendilerine gelen token'larda nasıl daha iyi olacaklarını öğrenir. Örnek yalnızca bir token'ın katmandan nasıl geçtiğini ve çalışmayan uzmanların işlem harcamadığını gösteriyor.
:::

::: tip Akılda tutun
MoE'de çalışmayan uzman işlem harcamaz. Seçilen birkaç uzman olasılığın büyük kısmını taşıyorsa, sonuç az kayıpla elde edilir.
:::

## Kısa tarihçe

### 1991: uyarlanır yerel uzmanlar

Fikir, büyük dil modellerinden çok daha eskidir. Robert Jacobs, Michael Jordan, Steven Nowlan ve Geoffrey Hinton, 1991'de *Neural Computation* dergisinde "Adaptive Mixtures of Local Experts" adlı makaleyi yayımladı. Önerileri şuydu: tek bir büyük ağ yerine birçok küçük ağ kullanın, her biri eğitim örneklerinin bir alt kümesini üstlensin, bir kapı ağı da her örneğin hangi ağa gideceğine karar versin. Makale, yöntemi sesli harf ayırt etme (**vowel discrimination**) göreviyle denedi ve görevin her biri çok basit bir uzmanla çözülebilen alt görevlere bölündüğünü gösterdi.

Bu dönemde fikir, sinir ağlarına dayalı [bağlantıcı yapay zeka](../03-fundamentals/connectionist-ai) geleneğinin içinde gelişti. Jordan ve Jacobs, uzmanları bir ağaç gibi katman katman düzenleyen hiyerarşik MoE'yi de önerdi. O zamanki MoE'lerde çoğu zaman bütün uzmanlar çalışırdı; amaç işlemden tasarruf değil, işi bölüşerek daha iyi öğrenmekti.

### 2017: seyrek kapılı MoE katmanı

Bugünkü anlamıyla MoE, Noam Shazeer ve arkadaşlarının (Geoffrey Hinton ve Jeff Dean dahil) Ocak 2017'de yayımladığı "Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer" makalesiyle başladı. Bu çalışmanın yenilikleri:

- **Seyrek kapı.** Kapı ağı her örnek için binlerce uzmandan yalnızca birkaçını (dil modellemesinde k = 4) seçer. Seçilmeyenler hiç çalışmaz.
- **Dev ölçek.** Makale, 137 milyar parametreye kadar çıkan MoE katmanları kurdu ve model kapasitesinde 1000 kattan fazla artışı, hesaplama verimliliğinde yalnızca küçük kayıplarla elde ettiğini bildirdi.
- **Dengeleme kayıpları.** Bazı uzmanların bütün işi kapmasını önlemek için eğitime ek ceza terimleri eklendi. Bunu [Uzman ve yönlendirici ağlar](./expert-and-router-networks) konusunda göreceksiniz.

O zamanki dil modelleri Transformer değil, LSTM adlı başka bir ağ türüyle kuruluyordu. MoE katmanı, üst üste dizilmiş LSTM katmanlarının arasına yerleştirildi.

### 2020–2021: Transformer'ın içine

Transformer mimarisi yaygınlaşınca MoE de onun içine taşındı. Google'ın GShard çalışması (2020), Transformer'daki FFN katmanlarını MoE katmanlarıyla değiştirdi ve her token'ı en fazla 2 uzmana gönderdi. Ocak 2021'de William Fedus, Barret Zoph ve Noam Shazeer, Switch Transformer'ı yayımladı. Switch'in ana fikri yönlendirmeyi sadeleştirmekti: her token yalnızca **tek** bir uzmana gider (top-1). Yazarlar bu sadeleştirmenin kaliteyi korurken yönlendirme hesabını ve iletişimi azalttığını bildirdi. Makalede T5 tabanlı modellerle aynı hesaplama kaynağıyla ön eğitimde 7 kata kadar hızlanma ve yaklaşık 1,6 trilyon parametrelik bir model (Switch-C, 2048 uzman) yer alır.

### 2023 ve sonrası: açık modeller ve öncü modeller

Aralık 2023'te yayımlanan Mixtral 8x7B, ağırlıkları herkese açık (Apache 2.0 lisanslı) ilk güçlü MoE dil modellerinden biri oldu. 2024'te DeepSeek-V2 ve DeepSeek-V3, çok sayıda küçük uzman ve her token'da çalışan "ortak" uzmanlar fikrini öne çıkardı. Nisan 2026'da önizlemesi yayımlanan DeepSeek-V4-Pro'nun toplam parametresi 1,6 trilyona ulaştı.

Kapalı modellerde de MoE izine rastlanır. Google, Gemini 1.5 Pro'nun ve Ekim 2026'da model kartı yayımlanan Gemini 4 Argon'un seyrek MoE Transformer olduğunu resmi belgelerinde yazıyor; ama uzman sayısını ya da parametre sayısını vermiyor. Anthropic ise Claude'un MoE olup olmadığını açıklamıyor. Neyin bilinip neyin bilinmediği [Claude ve Gemini mimarisi](./closed-model-architectures) konusunda.

<LlmMoeTimelineDiagram />

::: tip Akılda tutun
MoE fikri 1991'den, büyük ölçekte seyrek kullanımı 2017'den gelir. 2021'den sonra Transformer'ın FFN katmanlarına yerleşti ve bugün birçok büyük modelin temel parçası oldu.
:::

## MoE, Transformer bloğunun neresinde?

Bugünkü LLM'lerin çoğu, aynı yapıdaki blokların üst üste dizilmesiyle kurulur. Her blokta önce dikkat, sonra FFN çalışır. Ayrıntıları [GPT mimarisi](./gpt-architecture) ve [Model katmanları](./model-layers) konularında. MoE modelinde değişen tek şey, FFN parçasının yerini MoE katmanının almasıdır:

| Parça | Yoğun model | MoE modeli |
| --- | --- | --- |
| Gömme tablosu (token → vektör) | 1 tane, her token kullanır | Aynı |
| Dikkat | Her blokta 1 tane, her token kullanır | Aynı |
| İleri beslemeli ağ | Her blokta 1 büyük FFN | Her blokta N uzman + yönlendirici, token başına k uzman |
| Çıktı katmanı | 1 tane, her token kullanır | Aynı |

Bu tablodan iki sonuç çıkar. Birincisi, MoE modelinde de her token'ın mutlaka kullandığı bir "ortak gövde" vardır: dikkat, gömme ve çıktı katmanları. İkincisi, bazı modellerde her blok MoE değildir. Örneğin DeepSeek-V3'te ilk 3 blok yoğun FFN kullanır, kalan 58 blok MoE'dir.

## Uzmanlar gerçekte neyin uzmanıdır?

"Uzman" sözcüğü, insanın aklına "tıp uzmanı", "hukuk uzmanı", "kod uzmanı" gibi konu uzmanlarını getirir. Gerçek modellerdeki gözlemler ise farklı bir tablo çiziyor.

Mixtral makalesinin yazarları, yönlendiricinin farklı konulardaki metinlerde (arXiv makaleleri, tıp özetleri, felsefe yazıları) hangi uzmanları seçtiğini inceledi. Konulara göre belirgin bir ayrışma bulamadılar; yalnızca matematik verisinde küçük bir fark vardı. Buna karşılık yönlendirme, metnin yüzeysel yapısını izliyordu: Python kodundaki `self` sözcüğü ve İngilizcedeki "Question" sözcüğü çoğu zaman aynı uzmana gidiyor, koddaki girinti token'ları hep aynı uzmanlara atanıyordu. Ardışık token'ların aynı uzmana gitme eğilimi de, özellikle üst katmanlarda, rastgele beklenenden belirgin şekilde yüksekti.

Hugging Face'in MoE yazısı da benzer gözlemleri özetliyor: kodlayıcı (**encoder**) modellerdeki uzmanlar noktalama işaretleri ya da özel isimler gibi token gruplarında uzmanlaşma eğilimindedir. Çok dilli eğitimde ise uzmanlar dillere göre ayrışmaz.

::: warning Uzmanlara konu etiketi yakıştırmayın
"Bu modelde bir tıp uzmanı, bir de kod uzmanı var" demek yanlıştır. Uzmanlar eğitim sırasında kendiliğinden şekillenir ve gözlenen uzmanlaşmalar genellikle sözdizimi, token türü ya da konum gibi yüzeysel örüntülerdir. Bir uzmanı çıkarıp "tıp bilgisini silmek" gibi bir işlem de mümkün değildir; bilgi uzmanlara dağılmış haldedir.
:::

## MoE'nin bedelleri

MoE bedava değildir. İşlemden kazandığınızı başka yerlerde ödersiniz.

### Bellek: bütün uzmanlar hazır beklemeli

Bir token yalnızca 2 uzman kullanır, ama hangi 2 uzmanı kullanacağı önceden bilinmez. Bir sonraki token bambaşka uzmanlara gidebilir. Bu yüzden bütün uzmanların ağırlıkları her an kullanılmaya hazır, yani GPU belleğinde durmalıdır. Hugging Face'in özetiyle: Mixtral 8x7B'yi çalıştırmak için 47B'lik yoğun bir model kadar bellek gerekir, işlem maliyeti ise 12B civarındaki bir modele yakındır. Bellek ile işlem arasındaki bu ayrışma [Seyrek ve yoğun modeller](./sparse-and-dense-models) konusunun ana konusudur.

::: warning "13B etkin" demek "13B'lik bellek" demek değildir
Bir MoE modelinin model kartında "37B etkin parametre" görmeniz, onu 37B'lik bir model gibi küçük bir GPU'da çalıştırabileceğiniz anlamına gelmez. Bellek ihtiyacını toplam parametre belirler. Etkin parametre yalnızca token başına işlem miktarını söyler.
:::

### Yük dengeleme: zengin daha zengin olur

Eğitimin başında yönlendirici bir uzmanı birazcık daha sık seçerse, o uzman daha çok örnek görür, daha hızlı gelişir ve bir sonraki adımda daha da sık seçilir. Bu kısır döngü sürerse birkaç uzman bütün işi üstlenir, diğerleri hiç öğrenmez. Bu soruna yönlendirme çöküşü (**routing collapse**) denir. Çözüm olarak eğitime dengeleme cezaları eklenir ya da DeepSeek-V3'teki gibi seçim puanlarına ayarlanabilir sapmalar konur. Ayrıntısı [Uzman ve yönlendirici ağlar](./expert-and-router-networks) konusunda.

### İletişim: uzmanlar farklı GPU'larda

Büyük bir MoE modelinin uzmanları tek bir GPU'ya sığmaz. Uzmanlar farklı GPU'lara, hatta farklı sunuculara dağıtılır; buna uzman paralelliği (**expert parallelism**) denir. Her katmanda token'lar kendi uzmanlarının bulunduğu GPU'ya gönderilir, işlenir ve geri getirilir. Bu gidiş geliş, GPU'lar arası ağ trafiği yaratır. Shazeer ve arkadaşları da bu konuda bir uyarıda bulunur: uzman sayısı arttıkça her uzmana düşen örnek sayısı azalır ve uzmanlar küçük, verimsiz parçalarla çalışmak zorunda kalır. Çözüm, toplu işleri (**batch**) olabildiğince büyütmek ve farklı paralellik türlerini birleştirmektir. Bu konular [Dağıtık eğitim](./distributed-training) ve [Model paralelliği](./model-parallelism) konularında anlatılıyor.

### İnce ayar ve kararlılık

Hugging Face'in özetine göre seyrek modeller [ince ayar](./supervised-fine-tuning) sırasında yoğun modellere göre daha kolay aşırı öğrenmeye (eğitim verisini ezberleyip yeni örneklerde kötüleşmeye) düşer. Bu yüzden ince ayarda farklı ayarlar gerekebilir. Yönlendiricinin puanları da eğitimde kararsızlık kaynağı olabilir. Switch Transformer, yönlendiricinin hesabını daha yüksek sayı hassasiyetinde (float32) yaparak bu sorunu azalttığını bildirir. Eğitimdeki ani bozulmaları [Eğitim kararlılığı](./training-stability) konusunda bulabilirsiniz.

::: tip Akılda tutun
MoE işlemden tasarruf ettirir ama belleği, iletişimi ve eğitimi zorlaştırır. Bütün uzmanlar bellekte durmalı, yükleri dengelenmeli ve GPU'lar arasında token taşınmalıdır.
:::

## MoE ne zaman mantıklı?

Hugging Face'in özeti kabaca şu ayrımı yapar: çok sayıda makineniz ve sabit bir ön eğitim bütçeniz varsa, aynı işlem bütçesiyle daha yüksek kalite elde etmek için seyrek bir MoE iyi bir seçimdir. Belleğiniz kısıtlıysa ve az sayıda istek işliyorsanız yoğun bir model daha uygundur.

| Durum | Daha uygun olan | Neden |
| --- | --- | --- |
| Sabit bir hesaplama bütçesiyle en iyi modeli eğitmek | MoE | Token başına aynı işlemle daha çok parametre |
| Bir sunucu kümesinde çok sayıda kullanıcıya hizmet | Çoğu zaman MoE | Token başına işlem düşük, bellek zaten bol |
| Tek bir dizüstü bilgisayarda ya da telefonda çalıştırmak | Yoğun ve küçük bir model | Bütün uzmanları belleğe sığdırmak zor |
| Az veriyle ince ayar | Çoğu zaman yoğun model | Seyrek modeller daha kolay aşırı öğrenir |

Cihaz üzerinde çalışan küçük modeller için [Küçük dil modelleri](./small-language-models) konusuna bakabilirsiniz.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Uzman karışımı | Mixture of experts (MoE) | Birçok uzman ağı ve her girdi için bunlardan birkaçını seçen bir yönlendiriciden oluşan yapı. |
| Uzman | Expert | MoE katmanındaki küçük ileri beslemeli ağlardan her biri. |
| Yönlendirici | Router | Her token için uzmanlara puan veren ve hangilerinin çalışacağını seçen küçük ağ. |
| Kapı ağı | Gating network | Yönlendiricinin eski makalelerdeki adı. |
| Top-k yönlendirme | Top-k routing | En yüksek puanlı k uzmanın seçilmesi. |
| Koşullu hesaplama | Conditional computation | Hangi parametrelerin çalışacağının girdiye göre seçilmesi. |
| Yoğun model | Dense model | Her token'da bütün parametrelerin kullanıldığı model. |
| Seyrek model | Sparse model | Her token'da parametrelerin yalnızca bir kısmının kullanıldığı model. |
| Etkin parametre | Active parameter | Bir token işlenirken gerçekten kullanılan parametreler. |
| İleri beslemeli ağ | Feed-forward network (FFN) | Her token vektörünü tek başına dönüştüren, parametrelerin çoğunu taşıyan blok parçası. |
| Yönlendirme çöküşü | Routing collapse | Birkaç uzmanın bütün işi alıp diğerlerinin öğrenemediği durum. |
| Uzman paralelliği | Expert parallelism | Uzmanların farklı GPU'lara dağıtılması. |

## Özet

::: tip Özet
- MoE, bir katmanın ileri beslemeli ağını (FFN) birçok küçük uzmana böler. Bir yönlendirici her token için bunlardan birkaçını seçer, yalnızca seçilenler çalışır ve çıktıları ağırlıklı olarak toplanır.
- Bu koşullu hesaplama sayesinde toplam parametre (kapasite) ile etkin parametre (token başına işlem) ayrışır. Mixtral 8x7B'de token başına 47B parametreye erişilir, 13B'si kullanılır.
- Fikir 1991'de Jacobs ve arkadaşlarıyla doğdu. 2017'de Shazeer ve arkadaşlarının seyrek kapılı katmanıyla dev ölçeğe çıktı, 2020–2021'de GShard ve Switch Transformer ile Transformer'ın içine yerleşti.
- Bugün Mixtral, DeepSeek-V3 ve V4 gibi açık ağırlıklı modeller ile Gemini 1.5 Pro ve Gemini 4 Argon gibi kapalı modeller MoE kullanıyor. Claude için bu bilgi açıklanmamıştır.
- Uzmanlar konulara değil, çoğu zaman sözdizimi ve token türü gibi yüzeysel örüntülere göre ayrışır.
- Bedeller: bütün uzmanlar bellekte durmalıdır, yükler dengelenmelidir, uzmanlar GPU'lara dağıtıldığında iletişim maliyeti doğar ve ince ayar daha hassastır.
:::

## Kaynaklar

- [Jacobs, Jordan, Nowlan, Hinton (1991): Adaptive Mixtures of Local Experts (özet sayfası)](https://www.cs.toronto.edu/~hinton/absps/jjnh91.html)
- [Shazeer ve ark. (2017): Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer](https://arxiv.org/abs/1701.06538)
- [Fedus, Zoph, Shazeer (2021): Switch Transformers](https://arxiv.org/abs/2101.03961)
- [Jiang ve ark. (2024): Mixtral of Experts](https://arxiv.org/abs/2401.04088)
- [Hugging Face: Mixture of Experts Explained](https://huggingface.co/blog/moe)
- [Wikipedia: Mixture of experts](https://en.wikipedia.org/wiki/Mixture_of_experts)
