---
title: Sonraki token tahmini (Next Token Prediction)
description: Bir LLM'in eğitildiği tek görev olan sonraki token tahmini, token kavramı, tahminin bir olasılık dağılımı olması, Python ile sayarak kurulan küçük bir Türkçe dil modeli, bir cümleden eğitim örneklerinin çıkması, çapraz entropi kaybı, bağlam uzunluğunun önemi, bu basit görevin neden güçlü bir model ortaya çıkardığı ve sık yapılan hatalar.
---

# Sonraki token tahmini (Next Token Prediction)

Telefonunuzun klavyesi "Yarın sabah" yazdığınızda size "erken", "görüşürüz" ya da "işe" gibi öneriler sunar. Bu klavye, yazdığınız metnin devamında en çok hangi kelimenin geldiğini tahmin eder. Büyük dil modellerinin (**LLM**) yaptığı iş özünde aynıdır: bir metnin devamında gelecek parçayı tahmin etmek. Bu sayfada bu görevin tam olarak ne olduğunu, bir modelin bu görevle nasıl eğitildiğini ve "tahminin ne kadar iyi" olduğunun nasıl ölçüldüğünü küçük bir Python modeliyle göreceksiniz.

::: info Bu konuda
- Sonraki token tahmini nedir, token ne demektir?
- Tahmin neden tek bir cevap değil, bir olasılık dağılımıdır?
- Kısa bir tarihçe: Shannon'ın harf tahmin deneyinden GPT'ye
- Python ile sayarak kurulan küçük bir Türkçe dil modeli
- Bir cümleden eğitim örnekleri nasıl çıkar ve neden etiket gerekmez?
- Tahminin kalitesini ölçmek: çapraz entropi kaybı
- Bağlam neden önemlidir ve sayarak kurulan modeller nerede tıkanır?
- Bu basit görev nasıl dilbilgisi, bilgi ve akıl yürütme öğretir?
- Sık yapılan hatalar
:::

## Tek görev: sıradaki parçayı tahmin et

Bir büyük dil modeline (**large language model**, kısaca **LLM**) bir metin verdiğinizde model şu soruyu cevaplar: "Bu metnin devamında hangi parça gelir?" Örneğin şu metni düşünün:

> Türkiye'nin başkenti

Bu metnin devamında en olası parça "Ankara" sözcüğüdür. "İstanbul" daha az olasıdır ama imkansız değildir; bir cümle "Türkiye'nin başkenti İstanbul değil, Ankara'dır" diye devam edebilir. "muz" ise neredeyse imkansızdır. İyi eğitilmiş bir model bu farkları bilir.

Bu göreve **sonraki token tahmini** (**next token prediction**) denir. Bir LLM'in ön eğitimi sırasında yaptığı tek iş budur. Sohbet etmek, kod yazmak, özet çıkarmak ve çeviri yapmak gibi yeteneklerin hepsi, bu tek görevin çok büyük ölçekte ve çok iyi yapılmasından doğar. Modele bir soru sorduğunuzda bile model aslında "Bu sorunun ardından gelen metin büyük olasılıkla nedir?" sorusunu cevaplar.

Model, cevabını tek seferde yazmaz. Önce bir parçayı tahmin eder, onu metnin sonuna ekler, sonra yeni metnin devamını tahmin eder. Bu döngü [Özbağlanımlı modelleme](./autoregressive-modeling) konusunda anlatılıyor. Bu sayfa döngünün tek bir adımına, yani tahminin kendisine odaklanır.

::: tip Akılda tutun
Bir LLM'in temel görevi tektir: verilen metnin devamında gelecek parçayı tahmin etmek. Diğer bütün yetenekleri bu görevin üzerine kurulur.
:::

## Token nedir?

Yukarıda "parça" dedik, çünkü modeller metni harf harf ya da kelime kelime değil, **token** adı verilen parçalar halinde işler. Türkçede bunun için "belirteç" sözcüğü de kullanılır; bu bölümde "token" diyeceğiz.

Bir token çoğu zaman bir kelimenin tamamı ya da bir parçasıdır. Sık geçen kısa kelimeler ("ve", "bir") genellikle tek token olur. Uzun ya da seyrek kelimeler birkaç parçaya bölünür. Örneğin "kitaplarımızdan" gibi bir kelime, modelin sözlüğüne göre "kitap", "lar", "ımız", "dan" gibi parçalara ayrılabilir. Hangi parçaların token olacağına, model eğitilmeden önce metin istatistiklerine bakılarak karar verilir. Bu sürecin ayrıntısı [Tokenizasyon hattı](./tokenization-pipeline) konusunda.

Modelin tanıdığı bütün token'ların listesine **sözlük** (**vocabulary**) denir. Sözlük sabittir ve model her adımda bu listedeki token'lardan birini seçer. Örneğin 2019'da yayımlanan GPT-2'nin sözlüğünde 50.257 token vardır. Yani GPT-2 her adımda 50.257 seçenek arasından tahmin yapar. Sözlüğün boyutunun neleri etkilediği [Sözlük boyutu](./vocabulary-size) konusunda ele alınır.

Bu sayfadaki örneklerde işi basit tutmak için her kelimeyi bir token sayacağız. Gerçek modellerde token'lar çoğu zaman kelimeden küçüktür, ama tahmin mantığı aynıdır.

::: warning "Sonraki kelime" ile "sonraki token" aynı şey değildir
LLM'ler için sık sık "sonraki kelimeyi tahmin eder" denir. Bu kaba bir özettir. Model token tahmin eder ve bir kelime birkaç token'dan oluşabilir. Bu fark pratikte önemlidir: API ücretleri, [bağlam uzunluğu](./context-length) ve çıktı sınırları kelimeyle değil token'la ölçülür. Sözlüğü ağırlıklı olarak İngilizce metinlerle hazırlanmış modellerde, Türkçe gibi eklerle uzayan dillerdeki bir metin çoğu zaman daha fazla token'a bölünür.
:::

## Tahmin tek bir cevap değil, bir dağılımdır

"Türkiye'nin başkenti" metni için model yalnızca "Ankara" demez. Sözlüğündeki **her** token'a bir olasılık verir:

| Aday token | Olasılık (örnek değerler) |
| --- | --- |
| Ankara | 0,92 |
| İstanbul | 0,03 |
| olan | 0,02 |
| neresidir | 0,01 |
| ... (geri kalan binlerce token) | toplam 0,02 |

Tablodaki sayılar gerçek bir modelden alınmadı; yalnızca fikri göstermek için seçilmiş örnek değerlerdir. Önemli olan yapıdır: her token'ın olasılığı 0 ile 1 arasındadır ve bütün olasılıkların toplamı 1'dir. Bu yapıya **olasılık dağılımı** (**probability distribution**) denir.

Matematikte bu, bir **koşullu olasılık** (**conditional probability**) olarak yazılır: `P(Ankara | Türkiye'nin başkenti)`. Dikey çizgi "... bilindiğinde" diye okunur: "Metin 'Türkiye'nin başkenti' iken sıradaki token'ın 'Ankara' olma olasılığı". Koşullu olasılık [İstatistiksel yapay zeka](../03-fundamentals/statistical-ai) konusunda tanıtılmıştı.

Model bu olasılıklara iki adımda ulaşır. Önce her token için ham bir puan üretir; bu puanlara **logit** denir ve [Logit değerleri](./logits) konusunda anlatılır. Sonra **softmax** adlı bir fonksiyon bu puanları toplamı 1 olan olasılıklara çevirir; bu da [Softmax olasılıkları](./softmax) konusunun işidir. Olasılıkların nasıl okunduğu ve log olasılıklar [Token olasılığı](./token-probability) konusunda.

Dağılımdan tek bir token'ı seçmek ayrı bir adımdır. En olası token'ı seçmek ([Açgözlü kod çözme](./greedy-decoding)) ya da olasılıklara göre rastgele seçmek ([Örnekleme](./sampling)) mümkündür. Eğitim sırasında ise seçim yapılmaz: yalnızca dağılımın ne kadar iyi olduğuna bakılır.

::: tip Akılda tutun
Model tek bir cevap üretmez; sözlükteki her token'a bir olasılık verir. Hangi token'ın yazılacağına daha sonra, ayrı bir seçim adımında karar verilir.
:::

## Kısa bir tarihçe

Metnin devamını tahmin etmek, LLM'lerden çok daha eski bir fikirdir.

- **1951, Shannon'ın tahmin deneyi:** Bilgi kuramının kurucusu Claude Shannon, 1951'de yayımlanan "Prediction and Entropy of Printed English" makalesinde insanlardan bir metni harf harf tahmin etmelerini istedi. Kişi bir harfi doğru bilirse sıradakine geçiyor, yanlış bilirse doğru harf söylenip devam ediliyordu. Bir denemede 129 harfin yüzde 69'u doğru tahmin edildi. Bu, dilin büyük ölçüde tahmin edilebilir olduğunu gösteriyordu.
- **n-gram modelleri:** Onlarca yıl boyunca dil modelleri, bir kelimenin öncesindeki birkaç kelimeye bakıp metin derlemlerinde sayılmış sıklıkları kullandı. Bu modellere **n-gram** modeli denir. Bir sonraki bölümde birini Python ile yazacağız.
- **2003, sinir ağı dil modeli:** Yoshua Bengio ve arkadaşları, "A Neural Probabilistic Language Model" makalesinde aynı tahmini bir sinir ağıyla yaptı. Fikir, kelimeleri sayı listeleriyle temsil edip benzer kelimelerin benzer tahminler almasını sağlamaktı. Böylece model, eğitimde hiç görmediği kelime dizilerine de makul olasılıklar verebiliyordu.
- **2017, Transformer:** "Attention Is All You Need" makalesi, bugünkü LLM'lerin temelini oluşturan Transformer mimarisini tanıttı. Makale, modelin çıktısının bir doğrusal dönüşüm ve softmax ile "tahmin edilen sonraki token olasılıklarına" çevrildiğini yazar.
- **2018 ve sonrası, GPT ailesi:** OpenAI'nin GPT modelleri, Transformer'ın yalnızca kod çözücü kısmını büyük metin derlemlerinde sonraki token tahminiyle eğitti. Bugünkü LLM'lerin çoğu bu tarifi izler. Ayrıntılar [GPT mimarisi](./gpt-architecture) ve [Yalnızca kod çözücü modeller](./decoder-only-models) konularında.

Sinir ağı (**neural network**), çok sayıda basit hesap biriminin katmanlar halinde bağlanmasıyla kurulan ve verilerden ayarlanan bir hesaplama yapısıdır. Sinir ağları [Bağlantıcı yapay zeka](../03-fundamentals/connectionist-ai) konusunda kısaca tanıtıldı; ayrıntıları ilerideki bir bölümde gelecek. Bu sayfayı anlamak için şunu bilmeniz yeterli: sinir ağı, sayarak çalışan modelin yerini alan, çok daha esnek bir "tahmin makinesi"dir.

## Python ile sayarak çalışan bir dil modeli

Fikri somutlaştırmak için çok küçük bir dil modeli kuralım. Elimizde sekiz kısa Türkçe cümle olsun. Cümle sonundaki nokta da ayrı bir token sayılsın; böylece model bir cümlenin ne zaman bittiğini de öğrenebilir.

Model şu soruyu cevaplayacak: "Önceki token X ise, sıradaki token ne olur?" Bunun için her token çiftinin metinde kaç kez yan yana geldiğini sayacağız. Yalnızca bir önceki token'a bakan bu tür modele **bigram modeli** denir ("bi", iki demektir: iki token'lık pencere).

```python
from collections import Counter, defaultdict

cumleler = [
    "kedi süt içti .",
    "kedi süt istedi .",
    "küçük kedi süt içti .",
    "kedi uyudu .",
    "yaşlı kedi uyudu .",
    "kedi mama yedi .",
    "köpek su içti .",
    "köpek kemik yedi .",
]

sayimlar = defaultdict(Counter)            # sayimlar[önceki][sonraki] = kaç kez
for cumle in cumleler:
    tokenlar = cumle.split()               # bu örnekte her kelime bir token
    for onceki, sonraki in zip(tokenlar, tokenlar[1:]):
        sayimlar[onceki][sonraki] += 1

print(sayimlar["kedi"])  # → Counter({'süt': 3, 'uyudu': 2, 'mama': 1})
print(sayimlar["süt"])   # → Counter({'içti': 2, 'istedi': 1})
```

Kodda neler oluyor?

- `cumle.split()` cümleyi boşluklardan böler: `["kedi", "süt", "içti", "."]`. Bu listedeki her eleman bizim için bir token'dır.
- `zip(tokenlar, tokenlar[1:])` listeyi yan yana duran çiftlere ayırır: (kedi, süt), (süt, içti), (içti, .).
- `sayimlar` bir sözlüktür. Her önceki token için bir `Counter` tutar. `Counter`, Python'un standart kütüphanesindeki, her elemanın kaç kez görüldüğünü sayan sözlük türüdür. `defaultdict(Counter)` ise ilk kez görülen bir anahtar için boş bir sayaç açar.

Sonuç şunu söylüyor: metinde "kedi" kelimesinden sonra 3 kez "süt", 2 kez "uyudu" ve 1 kez "mama" gelmiş. Şimdi bu sayıları olasılığa çevirelim. Bir token'ın olasılığı, o token'ın sayısının toplam sayıya oranıdır:

```python
def sonraki_dagilim(onceki):
    sayac = sayimlar[onceki]
    toplam = sum(sayac.values())
    return {token: sayi / toplam for token, sayi in sayac.items()}

for token, olasilik in sonraki_dagilim("kedi").items():
    print(token, round(olasilik, 3))
```

```text
süt 0.5
uyudu 0.333
mama 0.167
```

"kedi"den sonra toplam 6 token görülmüş. "süt" bunların 3'ü olduğu için olasılığı 3/6 = 0,5'tir. "uyudu" 2/6 ≈ 0,333, "mama" 1/6 ≈ 0,167 alır. Üçünün toplamı 1'dir. İşte bu, modelin "kedi" bağlamı için verdiği olasılık dağılımıdır. Sözlükteki öteki token'lar ("su", "kemik" ve diğerleri) "kedi"den sonra hiç görülmediği için bu modelde 0 olasılık alır.

Bu kadar küçük bir model bile bir LLM'in temel arayüzüne sahiptir: bağlamı alır, sıradaki token için bir olasılık dağılımı döndürür. Farkı, bağlamın yalnızca son token'dan ibaret olması ve olasılıkların bir sinir ağıyla değil, sayarak bulunmasıdır.

::: tip Akılda tutun
En basit dil modeli, "X'ten sonra ne kadar sıklıkla Y gelmiş?" sorusunu sayarak cevaplar. LLM'ler aynı soruyu çok daha uzun bir bağlamla ve sayma yerine öğrenilmiş bir fonksiyonla cevaplar.
:::

## Eğitim örnekleri metnin kendisinden çıkar

Bir makine öğrenmesi modelini eğitmek için genellikle **etiketli veri** gerekir: her örnek için doğru cevabı bir insanın yazmış olması. Örneğin bir spam filtresi için binlerce e-postanın "spam" ya da "spam değil" diye işaretlenmesi gerekir.

Sonraki token tahmininde buna gerek yoktur. Doğru cevap, metnin içinde zaten yazılıdır: her konumda "doğru cevap", metinde gerçekten bir sonra gelen token'dır. Bu yüzden herhangi bir metin, hiçbir insan emeği olmadan eğitim verisine dönüşür. Bu yaklaşıma **öz denetimli öğrenme** (**self-supervised learning**) denir: denetim, yani doğru cevap, verinin kendisinden gelir.

Bir LLM, bir cümlenin her konumunda, o konuma kadarki bütün token'lara bakarak sıradakini tahmin etmeye çalışır. Tek bir cümlenin kaç örnek verdiğine bakalım:

```python
tokenlar = "küçük kedi süt içti .".split()
for i in range(1, len(tokenlar)):
    print(" ".join(tokenlar[:i]), "→", tokenlar[i])
```

```text
küçük → kedi
küçük kedi → süt
küçük kedi süt → içti
küçük kedi süt içti → .
```

Beş token'lık bir cümle dört tahmin örneği verdi. Okun solundaki kısım **bağlam** (**context**), sağındaki token **hedef** (**target**) olur. Her satırda model yalnızca bağlamı görür; hedefi ve sonrasını göremez. Aşağıdaki şekil aynı durumu gösteriyor:

<LlmNextTokenPairsDiagram />

Bizim bigram modelimiz bu satırların her birinde yalnızca son token'a bakar: "küçük kedi süt" bağlamında yalnızca "süt"ü görür. Bir LLM ise bağlamın tamamını kullanır. Bu fark aşağıda, bağlamın önemi anlatılırken yeniden karşınıza çıkacak.

Sekiz cümlemizin tamamı kaç örnek eder?

```python
ciftler = []
for cumle in cumleler:
    t = cumle.split()
    ciftler.extend(zip(t, t[1:]))

print(len(cumleler), "cümle,", len(ciftler), "eğitim örneği")  # → 8 cümle, 24 eğitim örneği
```

Gerçek ölçekte bu sayılar çok büyür. Örneğin Meta'nın 2023'te yayımladığı Llama 2 modelleri, makalelerine göre 2 trilyon token üzerinde eğitildi. Her token bir tahmin örneğidir, yani model eğitim boyunca yaklaşık 2 trilyon kez "sıradaki ne?" sorusuyla sınandı. Bu ölçeğin model kalitesini nasıl etkilediği [Eğitim token'ları](./training-tokens) ve [Ölçekleme yasaları](./scaling-laws) konularında.

Bir LLM eğitilirken bu örnekler tek tek işlenmez. Bir cümlenin bütün konumları için tahminler aynı anda hesaplanır, çünkü eğitim metninin tamamı zaten bilinir. Model yalnızca her konumda "geleceğe bakmaması" için kısıtlanır. Bu kısıt, [Özbağlanımlı modelleme](./autoregressive-modeling) konusunda daha ayrıntılı anlatılıyor.

::: tip Akılda tutun
Sonraki token tahmininde etiket gerekmez: metindeki her token, kendinden önceki metin için doğru cevaptır. Bu yüzden internetteki, kitaplardaki ve kod depolarındaki metinlerin hepsi eğitim verisi olabilir.
:::

## Tahmin ne kadar iyi? Çapraz entropi kaybı

Bir modeli eğitmek için önce "ne kadar kötü tahmin ettiğini" tek bir sayıyla ölçmek gerekir. Bu sayıya **kayıp** (**loss**) denir. Kayıp ne kadar küçükse model o kadar iyidir. Eğitim, modelin ayarlarını bu sayıyı küçültecek yönde adım adım değiştirmektir.

Sonraki token tahmininde kullanılan kayıp çok basittir: model, gerçekte gelen token'a ne kadar olasılık verdiyse, o olasılığın eksi doğal logaritması alınır.

> kayıp = −ln p(doğru token)

Bu ölçüye **çapraz entropi kaybı** (**cross-entropy loss**) denir. İstatistikte aynı şey **negatif log olabilirlik** (**negative log-likelihood**) adıyla da geçer. Neden logaritma? Çünkü bu formül tam istediğimiz gibi davranır:

- Model doğru token'a 1 olasılık verdiyse (kesin ve doğru), kayıp −ln 1 = 0'dır. Ceza yoktur.
- Model doğru token'a 0,5 verdiyse kayıp yaklaşık 0,693'tür.
- Olasılık küçüldükçe kayıp hızla büyür. Model doğru token'a 0'a yakın bir olasılık verdiyse, yani "bu kesinlikle gelmez" deyip yanıldıysa, kayıp sınırsız büyür.

Bunu bizim modelimizle hesaplayalım. Bağlam "kedi" olsun ve metinde gerçekte gelen token'ı değiştirerek kaybı görelim:

```python
import math

def kayip(onceki, dogru):
    p = sonraki_dagilim(onceki).get(dogru, 0.0)
    return -math.log(p)

print(round(kayip("kedi", "süt"), 3))    # → 0.693
print(round(kayip("kedi", "uyudu"), 3))  # → 1.099
print(round(kayip("kedi", "mama"), 3))   # → 1.792
```

`math.log` doğal logaritmadır (taban e ≈ 2,718). `.get(dogru, 0.0)`, model o token'ı hiç görmediyse 0 olasılık döndürür. Gerçekte "süt" geldiyse model iyi bir tahmin yapmış sayılır (0,693). "mama" geldiyse model buna yalnızca 1/6 olasılık vermiş olduğu için daha çok ceza alır (1,792).

Peki metinde, modelin hiç görmediği bir token gelirse ne olur?

```python
print(kayip("kedi", "su"))  # ✗ ValueError: expected a positive input, got 0.0
```

Matematikte 0'ın logaritması tanımsızdır; değer eksi sonsuza gider. Python bu yüzden hata verir. Hata mesajı Python 3.15 ile alındı; daha eski sürümler aynı hatayı `math domain error` mesajıyla verir. Bu küçük hata önemli bir dersi gösterir: bir token'a tam 0 olasılık veren bir model, o token geldiğinde sonsuz ceza alır. Bu yüzden gerçek modeller hiçbir token'a tam 0 vermez; en olmayacak token bile çok küçük de olsa sıfırdan büyük bir olasılık alır. Sayarak çalışan modellerde bu sorun, görülmeyen her çifte küçük bir pay vermekle çözülür. [Token olasılığı](./token-probability) konusunda bu düzeltmeyi Python'la yapacağız.

Aşağıdaki eğri, kaybın olasılığa göre nasıl değiştiğini gösteriyor:

<LlmNextTokenLossDiagram />

Eğitimde tek bir tahminin kaybına değil, bütün örneklerin ortalama kaybına bakılır. Sekiz cümlemizdeki 24 örneğin ortalamasını alalım ve bunu hiçbir şey bilmeyen bir modelle karşılaştıralım. Hiçbir şey bilmeyen model, sözlükteki 13 token'ın hepsine eşit olasılık (1/13) verir; buna **tekdüze** (**uniform**) tahmin denir:

```python
ortalama = sum(kayip(o, s) for o, s in ciftler) / len(ciftler)
print(round(ortalama, 3))          # → 0.39

sozluk = {t for c in cumleler for t in c.split()}
print(len(sozluk))                 # → 13
print(round(math.log(len(sozluk)), 3))  # → 2.565
```

Bigram modelimizin ortalama kaybı 0,39'dur. Tekdüze tahminin kaybı ise her örnekte −ln(1/13) = ln 13 ≈ 2,565'tir. Model, saydığı istatistikler sayesinde kaybı yaklaşık altıda birine indirmiştir.

Bu karşılaştırma gerçek LLM eğitiminde de kullanılır. Eğitimin başında model rastgele ayarlarla başlar ve kaybı tekdüze tahmine yakındır. Eğitim ilerledikçe kayıp düşer. Eğitim boyunca kaybın izlenmesi [Kayıp izleme](./loss-monitoring) konusunda anlatılıyor.

Sayarak çalışan modelde "eğitim" sayma işinin kendisidir. Saymayla bulunan oranlar, bu tür bir model için ortalama kaybı en küçük yapan olasılıklardır. Bir sinir ağında ise olasılıklar milyarlarca **parametreden** (**parameter**), yani ayarlanabilir sayıdan hesaplanır. Eğitim, bu parametreleri ortalama kaybı azaltacak yönde küçük adımlarla değiştirir. Hangi parametrenin hangi yöne değişmesi gerektiğini **gradyan** (**gradient**) adı verilen bir hesap söyler. Bunu, sisli bir dağda en dik inişi ayaklarınızla yoklayarak aşağı inmeye benzetebilirsiniz. Gradyan ve eğitim adımı ilerideki bir bölümde ayrıntılı anlatılacak; parametrelerin ne olduğu [Model parametreleri](./model-parameters) konusunda.

::: tip Akılda tutun
Bir tahminin kaybı, doğru token'a verilen olasılığın eksi logaritmasıdır. Kesin ve doğru tahmin 0 ceza alır; doğru token'a ne kadar az olasılık verildiyse ceza o kadar büyür. Eğitim, bu kaybın ortalamasını küçültmektir.
:::

::: warning Kayıp yalnızca doğru token'ın olasılığına bakar
Çapraz entropi kaybı, modelin öteki token'lara ne verdiğine doğrudan bakmaz. Yalnızca gerçekte gelen token'ın olasılığını ölçer. Ama olasılıkların toplamı her zaman 1 olduğu için, doğru token'ın olasılığını artırmak, ötekilerin toplamını kendiliğinden azaltır. Bu yüzden "model yalnızca doğru cevabı öğrenir, yanlışları öğrenmez" düşüncesi yanlıştır: doğruya verilen her pay, yanlışlardan alınır.
:::

## Bağlam neden önemli?

Bigram modelimiz yalnızca son token'a bakıyor. Bu çok kısa bir hafızadır. "süt" kelimesinden sonra ne geleceğini tahmin ederken "kedi"nin mi yoksa başka bir şeyin mi süt içtiğini bilmez.

Bağlamı uzatmanın en doğrudan yolu, son iki token'a bakmaktır. Bu tür modele **trigram modeli** denir. Aynı sayma yöntemini iki token'lık anahtarlarla yapalım:

```python
sayimlar3 = defaultdict(Counter)           # anahtar: son iki token
for cumle in cumleler:
    t = cumle.split()
    for a, b, c in zip(t, t[1:], t[2:]):
        sayimlar3[(a, b)][c] += 1

print(sayimlar3[("kedi", "süt")])    # → Counter({'içti': 2, 'istedi': 1})
print(sayimlar3[("köpek", "süt")])   # → Counter()
```

"kedi süt" bağlamı metinde üç kez geçtiği için model bir tahmin yapabiliyor. Ama "köpek süt" bağlamı hiç geçmemiş, bu yüzden sayaç boş: model hiçbir şey söyleyemiyor. Oysa bir insan, "köpek süt" sonrasında "içti" gelmesinin makul olduğunu hemen anlar, çünkü köpeklerin de kediler gibi bir şeyler içtiğini bilir.

Bu sorun bağlam uzadıkça büyür. Üç, dört, on kelimelik bir dizinin metinde birebir aynısıyla geçme olasılığı hızla düşer. Uzun bağlamlarla sayarak çalışan modeller neredeyse her yeni cümlede "bunu hiç görmedim" der. Bengio ve arkadaşlarının 2003 makalesi bu soruna **boyut laneti** (**curse of dimensionality**) adını verir. Önerdikleri çözüm, kelimeleri sayı listeleriyle temsil etmekti. Böylece "kedi" ve "köpek" gibi benzer kullanılan kelimeler birbirine yakın sayılar alır ve "kedi süt" hakkında öğrenilen şey "köpek süt" için de kullanılabilir.

Bugünkü LLM'ler bu fikri çok ileri taşır. Her token'ı **gömme vektörü** (**embedding**) adı verilen uzun bir sayı listesine çevirir ve bağlamdaki bütün token'ları birlikte işler. Gömme vektörünü, bir kelimenin anlamını yüzlerce ölçekte puanlayan bir karne gibi düşünebilirsiniz: "canlı mı?", "yiyecek mi?", "eylem mi?" gibi. Benzer kelimelerin karneleri de benzer olur. Ayrıntısı ilerideki bir bölümde.

Bağlam uzunluğu bu yüzden bir LLM'in en önemli özelliklerinden biridir. GPT-2 1.024 token'lık bir bağlama bakabiliyordu; bugünkü modeller yüz binlerce token'lık bağlamlarla çalışabiliyor. 1.024 token, düz metinde kabaca bir iki sayfa eder. Bağlamın ne kadar uzun olabileceği [Bağlam uzunluğu](./context-length) konusunda anlatılıyor.

::: tip Akılda tutun
İyi tahmin, uzun bağlam gerektirir. Sayarak çalışan modeller uzun bağlamda veri yetersizliğine çarpar; sinir ağları benzer kelimeler ve durumlar arasında genelleme yaparak bu engeli aşar.
:::

## Basit bir görev, şaşırtıcı sonuçlar

Sonraki token tahmini basit görünür. Ama bir metni gerçekten iyi tahmin etmek için neler bilmek gerektiğine bakın:

| Bağlam | İyi tahmin için gereken |
| --- | --- |
| "Dün akşam kitapları masaya koy" | Dilbilgisi: "dün" ile uyumlu bir geçmiş zaman eki ("dum", "duk") |
| "Türkiye'nin başkenti" | Dünya bilgisi: Ankara |
| "17 + 25 =" | Aritmetik: 42 |
| "Ayşe, Mehmet'ten uzun; Mehmet, Can'dan uzun. En kısa olan" | Basit bir akıl yürütme: Can |
| "def kare(x):\n    return" | Programlama bilgisi: `x * x` |
| "Film berbattı, bir daha asla izlemem. Duygu: " | Duygu çözümleme: olumsuz |

Bu tablodaki her satır, aynı görevin bir örneğidir. Model bu örneklerin hiçbiri için ayrıca eğitilmez. Ama milyarlarca metinde kaybı düşürmenin en iyi yolu, bu bilgileri ve becerileri bir ölçüde edinmektir. Bir başka deyişle, "sıradaki token'ı iyi tahmin et" görevi, metinde gizli olan dilbilgisini, bilgiyi ve kalıpları öğrenmeye zorlayan bir sınavdır.

Bu sınavın bir yan ürünü de, modelin prompt'taki örneklerden yeni bir işi kavrayabilmesidir. İstem (**prompt**), modele verdiğiniz giriş metnidir. Prompt'a birkaç "soru → cevap" örneği koyduğunuzda, model bu kalıbı sürdürmenin en olası devam olduğunu tahmin eder. Bu, [Bağlam içi öğrenme](./in-context-learning) konusunun özüdür. Model büyüdükçe hangi yeteneklerin ortaya çıktığı ise [Ortaya çıkan yetenekler](./emergent-abilities) konusunda tartışılıyor.

::: warning "Yalnızca sonraki kelimeyi tahmin ediyor, o halde hiçbir şey anlamaz" yanılgısı
Bu cümlenin ilk yarısı doğrudur: model gerçekten yalnızca sonraki token'ı tahmin eder. Ama ikinci yarı bundan çıkmaz. Görevin basit olması, görevi iyi yapmak için gereken bilginin basit olduğu anlamına gelmez. Bir satranç ustasının işi de "sıradaki hamleyi seçmek"tir. Öte yandan model "insan gibi anlar" demek de kanıtlanmış bir iddia değildir. Doğru tutum, modelin neyi yapıp neyi yapamadığına somut testlerle bakmaktır. Bu tartışmanın felsefi yanı [Yapay zeka](../03-fundamentals/artificial-intelligence) konusunda ele alınır.
:::

::: warning En olası metin doğru metin değildir
Model, eğitim verisine göre en olası devamı tahmin eder, doğru olanı değil. Eğitim metinlerinde sık geçen bir yanlış, model için "olası" olabilir. Hiç bilmediği bir konuda bile model akıcı ve kendinden emin görünen bir devam üretir, çünkü görevi "bilmiyorum" demek değil, metni sürdürmektir. Uydurma kaynaklar, var olmayan kişiler ve yanlış tarihler böyle ortaya çıkar. Bu olaya **halüsinasyon** denir. Model çıktısındaki olgusal bilgileri, özellikle sayıları ve kaynakları, her zaman bağımsız bir kaynaktan doğrulayın.
:::

## Tahminden üretime, ham modelden asistana

Bu sayfa tek bir tahmini anlattı. Bir model metin üretirken bu tahmini art arda tekrarlar: tahmin eder, bir token seçer, onu bağlama ekler ve yeniden tahmin eder. Bu döngü [Özbağlanımlı modelleme](./autoregressive-modeling), dağılımdan token seçme yolları da [Örnekleme](./sampling), [Sıcaklık](./temperature), [Top-k örnekleme](./top-k-sampling) ve [Top-p örnekleme](./top-p-sampling) konularında anlatılıyor.

Yalnızca sonraki token tahminiyle eğitilmiş bir modele **taban model** (**base model**) denir. Böyle bir model bir soruya cevap vermek yerine soruyu sürdürebilir. Örneğin "Türkiye'nin başkenti neresidir?" metninin devamına "Fransa'nın başkenti neresidir?" yazabilir, çünkü bir sınav kağıdında sorular art arda gelir. Bu tür modeller [Taban modeller](./base-models) konusunda anlatılıyor. Modelin soruları cevaplayan bir asistan gibi davranması için ek eğitim gerekir: [Talimat ayarı](./instruction-tuning) ve [Denetimli ince ayar](./supervised-fine-tuning). Bu ek eğitimlerde de kullanılan kayıp çoğu zaman aynı sonraki token kaybıdır; değişen, eğitim metninin türüdür.

Her dil modeli sonraki token tahminiyle eğitilmez. Örneğin BERT, cümlenin ortasından rastgele seçilmiş token'ları gizleyip onları her iki yandaki bağlamla tahmin eder. Bu, metin üretmekten çok metni anlamaya uygun bir görevdir ve [BERT mimarisi](./bert-architecture) konusunda anlatılıyor. T5 de metinden çıkarılmış parçaları yeniden üretmeyi öğrenir ([T5 mimarisi](./t5-architecture)). Metin üreten bugünkü LLM'lerin büyük çoğunluğu ise soldan sağa sonraki token tahminiyle eğitilir. Bu göreve bazı kaynaklarda **nedensel dil modelleme** (**causal language modeling**) de denir: model yalnızca "geçmişe" bakar, "geleceği" göremez.

::: danger Model eğitim verisini kelimesi kelimesine hatırlayabilir
Sonraki token tahmini, modeli eğitim metnini mümkün olduğunca iyi tahmin etmeye iter. Metinde birkaç kez geçen bir dizi, örneğin bir e-posta adresi ya da bir telefon numarası, model tarafından ezberlenebilir. Carlini ve arkadaşlarının 2020'de yayımladığı "Extracting Training Data from Large Language Models" çalışması, GPT-2'den yüzlerce metin parçasını birebir çıkarmayı başardı; bunlar arasında isimler, telefon numaraları, e-posta adresleri ve kod vardı. Kişisel ya da gizli veriyi bir modelin eğitim metnine koymak, o verinin bir gün model çıktısında görünme riskini doğurur. Bu yüzden eğitim verisinin temizlenmesi önemlidir ([Veri kümesi filtreleme](./dataset-filtering)). Aynı nedenle, kendi verinizle eğittiğiniz bir modeli herkese açmadan önce bu riski değerlendirin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Sonraki token tahmini | next token prediction | Verilen metnin devamında gelecek token için olasılık dağılımı üretme görevi. |
| Token (belirteç) | token | Modelin işlediği metin parçası; çoğu zaman bir kelime ya da kelime parçası. |
| Sözlük | vocabulary | Modelin tanıdığı bütün token'ların sabit listesi. |
| Olasılık dağılımı | probability distribution | Her seçeneğe 0 ile 1 arasında, toplamı 1 olan olasılıklar veren yapı. |
| Koşullu olasılık | conditional probability | Bir şey bilindiğinde başka bir şeyin olasılığı: P(sonraki \| bağlam). |
| Bağlam | context | Modelin tahmin yaparken baktığı önceki token'lar. |
| Hedef | target | Eğitim örneğinde tahmin edilmesi gereken, metinde gerçekten gelen token. |
| Bigram / trigram modeli | bigram / trigram model | Son bir ya da son iki token'a bakan, sayarak çalışan dil modeli. |
| n-gram modeli | n-gram model | Son n − 1 token'a bakan sayma tabanlı dil modellerinin genel adı. |
| Öz denetimli öğrenme | self-supervised learning | Doğru cevabın verinin kendisinden çıkarıldığı öğrenme biçimi. |
| Kayıp | loss | Modelin ne kadar kötü tahmin ettiğini gösteren tek sayı. |
| Çapraz entropi kaybı | cross-entropy loss | Doğru token'a verilen olasılığın eksi logaritması. |
| Tekdüze tahmin | uniform prediction | Her token'a eşit olasılık veren, hiçbir şey bilmeyen tahmin. |
| Gömme vektörü | embedding | Bir token'ı temsil eden, öğrenilmiş sayı listesi. |
| Nedensel dil modelleme | causal language modeling | Yalnızca soldaki bağlama bakarak sonraki token'ı tahmin etme. |
| Halüsinasyon | hallucination | Modelin akıcı ama yanlış ya da uydurma içerik üretmesi. |

## Özet

::: tip Özet
- Bir LLM'in temel görevi, verilen metnin devamında gelecek token'ı tahmin etmektir. Token, çoğu zaman bir kelime ya da kelime parçasıdır.
- Model tek bir cevap değil, sözlükteki her token için bir olasılık verir. Bu olasılıkların toplamı 1'dir; seçim ayrı bir adımdır.
- Sayarak çalışan bir bigram modelinde olasılık, bir çiftin sayısının toplama oranıdır: örnek metinde P(süt | kedi) = 3/6 = 0,5.
- Eğitim örnekleri metnin kendisinden çıkar. Her token, kendinden önceki metin için doğru cevaptır; etiket gerekmez.
- Bir tahminin kaybı −ln p(doğru token)'dır. Örnek modelin ortalama kaybı 0,39, 13 token'lık tekdüze tahminin kaybı ln 13 ≈ 2,565'tir. 0 olasılık verilen bir token gelirse kayıp sonsuz olur.
- Uzun bağlam iyi tahmin için gereklidir. Sayarak çalışan modeller uzun bağlamda veri yetersizliğine çarpar; sinir ağları genelleme yaparak bunu aşar.
- Görevi iyi yapmak, dilbilgisi, dünya bilgisi ve kalıpları öğrenmeyi gerektirir. Ama en olası devam her zaman doğru devam değildir.
:::

## Kaynaklar

- [Bengio ve ark. (2003), A Neural Probabilistic Language Model, JMLR](https://www.jmlr.org/papers/v3/bengio03a.html)
- [Vaswani ve ark. (2017), Attention Is All You Need (arXiv)](https://arxiv.org/abs/1706.03762)
- [Hugging Face: openai-community/gpt2 yapılandırma dosyası](https://huggingface.co/openai-community/gpt2/blob/main/config.json)
- [Touvron ve ark. (2023), Llama 2: Open Foundation and Fine-Tuned Chat Models (arXiv)](https://arxiv.org/html/2307.09288)
- [Carlini ve ark. (2020), Extracting Training Data from Large Language Models (arXiv)](https://arxiv.org/abs/2012.07805)
- [Stanford: Shannon'ın İngilizce entropisi deneyi](https://cs.stanford.edu/people/eroberts/courses/soco/projects/information-theory/entropy_of_english_9.html)
