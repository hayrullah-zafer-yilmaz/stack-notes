---
title: Özbağlanımlı modelleme (Autoregressive Modeling)
description: Özbağlanımlı modellemenin anlamı ve istatistikteki kökeni, olasılığın zincir kuralı, Python ile token token metin üreten bir döngü, durma koşulları, eğitimde paralel ve üretimde sıralı çalışmanın nedeni, hataların birikmesi, istem işleme ve token üretme aşamaları, KV önbelleği ve bellek hesabı.
---

# Özbağlanımlı modelleme (Autoregressive Modeling)

Bir sohbet uygulamasında cevabın ekrana kelime kelime aktığını görmüşsünüzdür. Bu bir görsel efekt değildir: model cevabı gerçekten parça parça üretir. Her yeni parçayı, o ana kadar yazılmış her şeye bakarak tahmin eder ve metnin sonuna ekler. Bu sayfada bu üretim biçiminin adı olan **özbağlanımlı modellemeyi**, onu mümkün kılan olasılık kuralını, Python'da çalışan küçük bir üretim döngüsünü ve bu döngüyü hızlandıran **KV önbelleğini** göreceksiniz.

::: info Bu konuda
- "Özbağlanımlı" ne demek, terim nereden geliyor?
- Olasılığın zincir kuralı: bir metnin olasılığı parçalara nasıl bölünür?
- Python ile token token metin üreten bir döngü ve durma koşulları
- Eğitim neden paralel, üretim neden sıralıdır?
- Hataların birikmesi ve geri dönememe
- İstemin işlenmesi ve token üretimi: iki aşama
- KV önbelleği: neyi saklar, ne kazandırır, ne kadar bellek ister?
:::

## Terimin anlamı

**Özbağlanımlı** (**autoregressive**) sözcüğü iki parçadan oluşur. "Öz" (auto), "kendi" demektir. "Bağlanım" (regression), istatistikte bir değeri başka değerlerden tahmin etmektir. Özbağlanımlı bir model, bir dizinin sıradaki değerini **dizinin kendi önceki değerlerinden** tahmin eder.

Terim istatistikten gelir. Zaman serilerinde özbağlanımlı model, örneğin bugünkü sıcaklığı dünkü ve önceki günlerin sıcaklıklarından tahmin eden doğrusal bir formüldür. Bu modellerin temeli 1920'lere uzanır: İngiliz istatistikçi Udny Yule 1927'de Güneş lekesi sayılarını bu yolla inceledi.

Dil modellerinde "değer", bir token'dır. Model sıradaki token'ı önceki token'lardan tahmin eder; tahmin edilen token metne eklenir ve bir sonraki tahminin girdisi olur. Model böylece kendi çıktısıyla beslenir. Bir farkı not edelim: istatistikteki klasik özbağlanımlı modeller doğrusaldır, LLM'ler ise değildir. Bu yüzden LLM'lere "özbağlanımlı" denmesi, terimin genişletilmiş bir kullanımıdır.

2017'de Transformer mimarisini tanıtan "Attention Is All You Need" makalesi, kod çözücü kısmını şöyle tanımlar: model her adımda özbağlanımlıdır ve bir sonraki sembolü üretirken daha önce ürettiği sembolleri ek girdi olarak kullanır. Bugünkü sohbet modellerinin büyük çoğunluğu da bu şekilde çalışır.

Token, modelin işlediği metin parçasıdır; çoğu zaman bir kelime ya da kelime parçası. Türkçede "belirteç" de denir. Ayrıntısı [Sonraki token tahmini](./next-token-prediction) ve [Tokenizasyon hattı](./tokenization-pipeline) konularında.

::: tip Akılda tutun
Özbağlanımlı model, sıradaki parçayı kendi önceki çıktılarından tahmin eder. Bir LLM için bu, her yeni token'ın o ana kadar yazılmış bütün token'lara bakılarak seçilmesi demektir.
:::

## Zincir kuralı: bir metnin olasılığını parçalara bölmek

Bir LLM'in bir metne ne kadar olasılık verdiğini düşünelim: P(kedi süt içti .). Bu, "bu dört token'ın tam bu sırayla gelmesi" olasılığıdır. Böyle bir olasılığı doğrudan hesaplamak zordur, çünkü olası metinlerin sayısı sınırsızdır.

Olasılık kuramındaki **zincir kuralı** (**chain rule**) bu olasılığı adım adım koşullu olasılıklara böler:

> P(kedi süt içti .) = P(kedi) × P(süt | kedi) × P(içti | kedi süt) × P(. | kedi süt içti)

Her çarpan tek bir sorunun cevabıdır: "Buraya kadar yazılanlar bilindiğinde sıradaki token bu mu?" Dikey çizgi "... bilindiğinde" diye okunur. Koşullu olasılık [İstatistiksel yapay zeka](../03-fundamentals/statistical-ai) konusunda tanıtılmıştı.

Bu eşitlik bir yaklaşım değildir, her zaman doğrudur. Önemli sonucu şudur: bir metnin olasılığını bilmek için tek bir beceri yeter, o da **sıradaki token'ın olasılığını** bilmektir. Sonraki token tahmini bu yüzden bütün dili modellemenin anahtarıdır.

Modeller bu formülü iki şekilde kullanır:

- **Puanlama:** Var olan bir metnin olasılığı, her adımdaki olasılıkların çarpımıyla hesaplanır. Bunun pratik kullanımları [Token olasılığı](./token-probability) konusunda.
- **Üretim:** Her adımda bir token seçilir ve bir sonraki çarpanın koşuluna eklenir. Metin böyle soldan sağa uzar.

Bunu küçük bir modelle görelim. [Sonraki token tahmini](./next-token-prediction) konusundaki sekiz cümlelik örneği kullanıyoruz: model, her token çiftinin metinde kaç kez yan yana geldiğini sayar ve yalnızca bir önceki token'a bakar. Bu tür modele **bigram modeli** denir.

```python
from collections import Counter, defaultdict

cumleler = [
    "kedi süt içti .", "kedi süt istedi .", "küçük kedi süt içti .",
    "kedi uyudu .", "yaşlı kedi uyudu .", "kedi mama yedi .",
    "köpek su içti .", "köpek kemik yedi .",
]

sayimlar = defaultdict(Counter)
for cumle in cumleler:
    t = cumle.split()
    for onceki, sonraki in zip(t, t[1:]):
        sayimlar[onceki][sonraki] += 1

def sonraki_dagilim(onceki):
    sayac = sayimlar[onceki]
    toplam = sum(sayac.values())
    return {token: sayi / toplam for token, sayi in sayac.items()}

def devam_olasiligi(baglam, devam):
    olasilik = 1.0
    onceki = baglam[-1]
    for token in devam:
        p = sonraki_dagilim(onceki).get(token, 0.0)
        print(f"P({token} | {onceki}) = {p:.3f}")
        olasilik *= p
        onceki = token
    return olasilik

print(round(devam_olasiligi(["kedi"], ["süt", "içti", "."]), 3))
```

```text
P(süt | kedi) = 0.500
P(içti | süt) = 0.667
P(. | içti) = 1.000
0.333
```

"kedi" bağlamı verildiğinde, devamın "süt içti ." olma olasılığı üç koşullu olasılığın çarpımıdır: 0,5 × 0,667 × 1 ≈ 0,333. Fonksiyon her adımda `onceki` değişkenini, az önce işlenen token'la günceller. Böylece her token, bir sonraki adımın bağlamı olur.

Kodda bir kısaltma var: zincir kuralı `P(içti | kedi süt)` ister, bigram modeli ise yalnızca `P(içti | süt)` hesaplar. Yani modelimiz, bağlamın son token dışındaki kısmını unutur. Bu bir yaklaşımdır ve sayarak çalışan modellerin zayıflığıdır. LLM'ler ise bağlamın tamamını, [bağlam uzunluğu](./context-length) sınırına kadar kullanır.

::: tip Akılda tutun
Zincir kuralı, bir metnin olasılığını "her adımda sıradaki token'ın olasılığı" çarpanlarına böler. Bu yüzden sonraki token'ı tahmin edebilen bir model, hem metin puanlayabilir hem de metin üretebilir.
:::

## Üretim döngüsü

Metin üretmek, zincir kuralını soldan sağa yürümektir. Döngü dört adımdan oluşur:

1. **Tahmin et:** Model o anki bağlama bakar ve sözlükteki her token için bir olasılık verir.
2. **Seç:** Bu dağılımdan bir token seçilir.
3. **Ekle:** Seçilen token bağlamın sonuna eklenir.
4. **Kontrol et:** Bir durma koşulu sağlandıysa döngü biter; yoksa 1. adıma dönülür.

<LlmAutoregressiveLoopDiagram />

Döngünün ilk girdisi, kullanıcının verdiği metindir. Bu metne istem (**prompt**) denir. Bu sayfanın geri kalanında "prompt" diyeceğiz.

Önce en basit seçim kuralını kullanalım: her adımda en yüksek olasılıklı token'ı seç. Bu kurala açgözlü seçim denir ve [Açgözlü kod çözme](./greedy-decoding) konusunda ayrıntılı anlatılır.

```python
def uret_acgozlu(istem, en_fazla=10):
    tokenlar = istem.split()
    for adim in range(1, en_fazla + 1):
        dagilim = sonraki_dagilim(tokenlar[-1])        # 1. tahmin et
        secilen = max(dagilim, key=dagilim.get)        # 2. seç
        tokenlar.append(secilen)                       # 3. bağlama ekle
        print(adim, " ".join(tokenlar))
        if secilen == ".":                             # 4. durmalı mı?
            break
    return " ".join(tokenlar)

uret_acgozlu("küçük kedi")
```

```text
1 küçük kedi süt
2 küçük kedi süt içti
3 küçük kedi süt içti .
```

Üç adımda model "küçük kedi" prompt'unu "küçük kedi süt içti ." diye tamamladı. Her adımda bağlam bir token uzadı ve bir sonraki tahmin bu uzamış bağlamla yapıldı. `max(dagilim, key=dagilim.get)`, sözlükteki en büyük değere sahip anahtarı döndürür; yani en olası token'ı.

Döngünün iki durma koşulu var ve ikisi de gerçek LLM'lerde aynen bulunur:

- **Bitiş token'ı:** Örneğimizde nokta, cümlenin bittiğini gösterir. Gerçek modellerin sözlüğünde metnin bittiğini gösteren özel token'lar vardır. Model bu token'ı ürettiğinde döngü durur. Kullanıcının belirlediği metin parçalarında durmak da mümkündür; bu [Durdurma dizileri](./stop-sequences) konusunda.
- **Uzunluk sınırı:** `en_fazla=10`, model hiç durmasa bile döngünün sonsuza kadar sürmesini önler. API'lerdeki karşılığı [En fazla çıktı token'ı](./max-output-tokens) ayarıdır.

Şimdi seçim kuralını değiştirelim. En olası token'ı seçmek yerine, token'ı olasılığıyla orantılı olarak rastgele seçelim. "süt" 0,5 olasılığa sahipse, kabaca iki denemeden birinde seçilir. Bu yaklaşıma **örnekleme** (**sampling**) denir. Rastgeleliğin tekrarlanabilir olması için sabit bir **tohum** (**seed**) kullanıyoruz:

```python
import random

def uret_ornekleyerek(istem, rng, en_fazla=10):
    tokenlar = istem.split()
    for _ in range(en_fazla):
        dagilim = sonraki_dagilim(tokenlar[-1])
        secilen = rng.choices(list(dagilim), weights=list(dagilim.values()))[0]
        tokenlar.append(secilen)
        if secilen == ".":
            break
    return " ".join(tokenlar)

rng = random.Random(36)
for _ in range(5):
    print(uret_ornekleyerek("yaşlı kedi", rng))
```

```text
yaşlı kedi süt istedi .
yaşlı kedi mama yedi .
yaşlı kedi süt içti .
yaşlı kedi uyudu .
yaşlı kedi uyudu .
```

`rng.choices(adaylar, weights=agirliklar)` adaylardan birini ağırlıklarla orantılı olasılıkla seçer. Aynı prompt'tan dört farklı cümle çıktı. Dikkat çekici bir nokta var: eğitim metninde yalnızca "yaşlı kedi uyudu ." geçiyordu. "yaşlı kedi süt istedi ." ya da "yaşlı kedi mama yedi ." cümlelerini model hiç görmedi. Bu cümleler, gördüğü çiftlerin yeni bir sırayla birleşmesinden doğdu. Özbağlanımlı üretim, ezberlenmiş metinleri tekrarlamakla sınırlı değildir.

Sohbet uygulamalarında aynı soruya her seferinde biraz farklı cevap almanızın nedeni de budur: model her adımda örnekleme yapar. Seçimin ne kadar rastgele olacağı [Sıcaklık](./temperature), [Top-k örnekleme](./top-k-sampling) ve [Top-p örnekleme](./top-p-sampling) ayarlarıyla kontrol edilir. Seçim yöntemlerine genel bakış [Örnekleme](./sampling) konusunda.

::: tip Akılda tutun
Üretim döngüsü tahmin et, seç, ekle ve kontrol et adımlarından oluşur. Model değişmez; yalnızca bağlam her adımda bir token uzar. Seçim kuralı değiştikçe aynı modelden farklı metinler çıkar.
:::

## Eğitimde paralel, üretimde sıralı

Bu döngü, eğitim ile üretim arasındaki önemli bir farkı açıklar.

**Eğitimde** metnin tamamı baştan bellidir. Model "küçük kedi süt içti ." cümlesinin dört konumundaki tahminleri **aynı anda** hesaplayabilir, çünkü her konumun bağlamı zaten metinde yazılıdır. Tek kural, modelin bir konumda kendinden sonraki token'lara bakmamasıdır. Aksi halde cevabı görerek "tahmin" etmiş olur. Transformer makalesi bu kısıtı, ileriye bakan bağlantıların puanlarını eksi sonsuza çekerek uygular. Eksi sonsuz puanın softmax'tan sonra neden tam 0 olasılığa dönüştüğü [Softmax olasılıkları](./softmax) konusunda. Bu yöntemle büyük GPU'lar binlerce konumu paralel işleyebilir.

**Üretimde** ise sıradaki token'ı bilmeden ondan sonrakini hesaplayamazsınız. Üçüncü token, ikinci token seçilmeden belli değildir. Bu yüzden üretim doğası gereği sıralıdır: 500 token'lık bir cevap, en az 500 ardışık adım gerektirir. Uzun cevapların yavaş gelmesinin temel nedeni budur.

Eğitilmiş bir modeli çalıştırıp çıktı almaya **çıkarım** (**inference**) denir. Bu terim, [Çıkarım motorları](../03-fundamentals/inference-engines) konusundaki mantıksal çıkarımdan farklıdır: orada kurallardan yeni olgular türetilir, burada ise eğitilmiş model girdi üzerinde çalıştırılır.

Sıralı üretimi hızlandırmak için çeşitli yöntemler geliştirilmiştir. Bunlardan biri, küçük bir modelin birkaç token'ı önceden tahmin edip büyük modelin bunları tek adımda kontrol ettiği [Spekülatif kod çözme](./speculative-decoding) yöntemidir. Bir diğeri, bu sayfanın son bölümündeki KV önbelleğidir.

::: tip Akılda tutun
Eğitimde bütün konumlar aynı anda hesaplanır, çünkü metin bellidir. Üretimde her token bir öncekini bekler. Bu yüzden çıkarımda hız, büyük ölçüde üretilen token sayısına bağlıdır.
:::

## Geri dönüş yok: hataların birikmesi

Özbağlanımlı model bir token'ı seçtikten sonra onu geri almaz. Seçilen token kalıcı olarak bağlamın parçası olur ve bütün sonraki tahminleri etkiler.

Bunun bir sonucu, küçük bir hatanın büyüyebilmesidir. Model yanlış bir yıl yazarsa, cümlenin geri kalanını o yıla uyumlu olacak şekilde sürdürür. Bir matematik çözümünde ilk adımda bir hata yapılırsa, sonraki adımlar o hatanın üzerine kurulur. Model, kendi ürettiği bağlama "doğru" gözüyle bakar; çünkü eğitimde gördüğü bağlamlar hep gerçek insan metinleriydi ve hiçbiri modelin kendi hatalarını içermiyordu.

::: warning Model yazdığını geri alamaz
Bir LLM'in cevabın ortasında "aslında yanılmışım" demesi mümkündür, ama bu da yeni token'lar üretmektir; yazılmış token'lar silinmez. Bu nedenle bir modelden uzun bir akıl yürütme istiyorsanız, onu cevabı vermeden önce adımları yazmaya yönlendirmek çoğu zaman daha iyi sonuç verir. Cevabı ilk token'da veren model, sonradan düzeltme şansı bulamaz. [Akıl yürüten modeller](./reasoning-models) bu fikri, cevaptan önce uzun bir düşünme metni üreterek kullanır.
:::

Her adımda yalnızca o anın en iyi token'ını seçmek, bütün metin için en iyi sonucu garanti etmez. Bugün biraz daha düşük olasılıklı bir token seçmek, sonraki adımlarda çok daha olası bir devam açabilir. Birden fazla adayı paralel olarak ilerletip en iyisini sonda seçen [Işın araması](./beam-search) bu sorunu hafifletir. Bu, [Sezgisel arama](../03-fundamentals/heuristic-search) konusundaki "her adımda en iyi görüneni seçmek her zaman en iyi yolu bulmaz" dersinin metin üretimindeki karşılığıdır.

## İki aşama: prompt'u işlemek ve token üretmek

Bir LLM'e uzun bir prompt verip cevap beklediğinizde iki farklı aşama yaşanır:

1. **Prompt'u işleme** (**prefill**): Model prompt'un bütün token'larını okur. Prompt'un tamamı baştan belli olduğu için, tıpkı eğitimdeki gibi, bu token'lar paralel işlenir. Bu aşama, ilk token'ın ekrana gelmesinden önceki beklemeyi belirler. Bu süreye **ilk token'a kadar geçen süre** (**time to first token**) denir.
2. **Token üretme** (**decode**): Cevabın token'ları özbağlanımlı döngüyle tek tek üretilir. Bu aşamanın hızı genellikle saniyede üretilen token sayısıyla ölçülür.

Pope ve arkadaşlarının 2022'de yayımladığı "Efficiently Scaling Transformer Inference" çalışması bu iki aşamayı ayrı ayrı inceler. Girdi token'larının işlenmesinde donanım çok verimli kullanılabilirken, token üretiminde her adım yalnızca bir token işlediği için bekleme süresi asıl sorun olur.

Pratikte şu sonuç çıkar: çok uzun bir belgeyi özetletmek, ilk token gelmeden önce belirgin bir bekleme yaratır. Kısa bir prompt ile uzun bir cevap istemek ise ilk token'ı hızlı getirir ama cevabın tamamlanması uzun sürer.

## KV önbelleği

Üretim döngüsü saf haliyle çok israflıdır. Bunu görmek için modelin bir token'ı nasıl işlediğine kısaca bakmamız gerekiyor.

LLM'lerin temelindeki Transformer mimarisinde her token, bağlamdaki öteki token'lara "bakarak" anlamını netleştirir. Bu mekanizmaya **dikkat** (**attention**) denir ve ilerideki bir bölümde ayrıntılı anlatılacak. Burada bir kütüphane benzetmesi yeterli olur. Bağlamdaki her token, rafa konmuş bir kitap gibidir. Her kitabın sırtında ne hakkında olduğunu söyleyen bir etiket, içinde de bilgisi vardır. Transformer'da bu etikete **anahtar** (**key**), içeriğe **değer** (**value**) denir. Yeni gelen token bir soru sorar; bu soruya **sorgu** (**query**) denir. Sorgu bütün etiketlerle karşılaştırılır ve en uyumlu kitapların içeriği daha çok okunur.

Anahtar ve değer, sayı listeleridir; yani **vektördür** (**vector**). Her token için her katmanda hesaplanırlar. Katman, modelin girdiyi art arda işleyen hesap basamaklarından biridir; büyük modellerde onlarca katman vardır. Ayrıntısı [Model katmanları](./model-layers) konusunda.

Şimdi kritik gözlem: bağlama yeni bir token eklendiğinde **eski token'ların anahtar ve değerleri değişmez**. Çünkü bir token yalnızca kendinden öncekilere bakar ve onlar değişmemiştir. Rafa yeni bir kitap eklemek, eski kitapların etiketlerini değiştirmez. O halde bu vektörleri her adımda baştan hesaplamak yerine, bir kez hesaplayıp bellekte tutmak mantıklıdır. Bu belleğe **KV önbelleği** (**KV cache**) denir; K anahtarı (key), V değeri (value) gösterir.

Hugging Face Transformers kütüphanesinin belgeleri durumu şöyle özetler: özbağlanımlı modeller her seferinde bir token tahmin ettiği için aynı hesapları tekrar tekrar yapar; KV önbelleği bu hesapları saklar ve yeniden hesaplamadan kullanılmasını sağlar.

<LlmKvCacheDiagram />

Kazancı sayalım. Aşağıdaki fonksiyon, üretim boyunca kaç token için anahtar ve değer hesaplandığını sayar. Önbellek yoksa her adımda bağlamdaki bütün token'lar yeniden hesaplanır. Önbellek varsa ilk adımda prompt'un tamamı, sonraki her adımda yalnızca yeni token hesaplanır.

```python
def hesaplanan_token(istem_uzunlugu, uretilecek, onbellek):
    toplam = 0
    baglam_uzunlugu = istem_uzunlugu
    for adim in range(uretilecek):
        if onbellek:
            yeni = istem_uzunlugu if adim == 0 else 1
        else:
            yeni = baglam_uzunlugu
        toplam += yeni
        baglam_uzunlugu += 1
    return toplam

print(hesaplanan_token(1000, 500, onbellek=False))  # → 624750
print(hesaplanan_token(1000, 500, onbellek=True))   # → 1499
```

1.000 token'lık bir prompt'tan sonra 500 token üretirken, önbelleksiz yaklaşım 624.750 token için anahtar ve değer hesaplar. Önbellekle bu sayı 1.499'a iner, yani yaklaşık 400 kat azalır. Önbelleksiz hesap, üretilen her token'la büyüyen bir toplamdır (1.000 + 1.001 + ... + 1.499); önbellekli hesap ise prompt bir kez işlendikten sonra adım başına sabittir.

Bu sayım yalnızca anahtar ve değer hesaplarını kapsar. Yeni token'ın sorgusu yine de önbellekteki bütün anahtarlarla karşılaştırılır, yani her adımın işi bağlam uzadıkça bir miktar artar. Ama asıl ağır hesap, her token'ı bütün katmanlardan geçirmektir ve önbellek bunu her token için bire indirir. Bu yüzden KV önbelleği yaygın olarak kullanılır; örneğin Hugging Face Transformers kütüphanesinde metin üretirken varsayılan olarak açıktır ve `use_cache=False` ile kapatılabilir.

::: tip Akılda tutun
KV önbelleği, bağlamdaki token'ların anahtar ve değer vektörlerini bir kez hesaplayıp saklar. Böylece her üretim adımında yalnızca yeni token işlenir. Bedeli hesap değil, bellektir.
:::

### KV önbelleği ne kadar bellek ister?

Önbellek bedava değildir. Her token için, her katmanda bir anahtar ve bir değer vektörü saklanır. Klasik çok başlıklı dikkatte bu vektörlerin her biri, modelin **gizli boyutu** (**hidden dimension**) kadar sayı içerir. Gizli boyut, modelin her token'ı temsil etmek için kullandığı sayı listesinin uzunluğudur ([Gizli boyut](./hidden-dimensions)).

Token başına bellek şöyle hesaplanır:

> 2 (anahtar ve değer) × katman sayısı × gizli boyut × sayı başına bayt

Somut bir model alalım. Meta'nın 2023'te yayımladığı LLaMA makalesine göre 7B modelinde (yaklaşık 6,7 milyar parametre) 32 katman vardır ve gizli boyut 4.096'dır. Sayılar 16 bitlik biçimde saklanırsa her biri 2 bayt tutar.

```python
def kv_onbellegi_bayt(katman, gizli_boyut, token_sayisi, bayt=2, batch=1):
    return 2 * katman * gizli_boyut * bayt * token_sayisi * batch

MiB = 2**20
GiB = 2**30
print(kv_onbellegi_bayt(32, 4096, 1) / MiB)              # → 0.5
print(kv_onbellegi_bayt(32, 4096, 2048) / GiB)           # → 1.0
print(kv_onbellegi_bayt(32, 4096, 4096) / GiB)           # → 2.0
print(kv_onbellegi_bayt(32, 4096, 4096, batch=8) / GiB)  # → 16.0
```

Sonuçları okuyalım:

| Durum | KV önbelleği |
| --- | --- |
| Tek token | 0,5 MiB |
| 2.048 token (LLaMA 1'in bağlam uzunluğu) | 1 GiB |
| 4.096 token (Llama 2'nin bağlam uzunluğu) | 2 GiB |
| 4.096 token, aynı anda 8 kullanıcı | 16 GiB |

MiB ve GiB, 2'nin kuvvetleriyle tanımlanan bellek birimleridir: 1 MiB = 1.048.576 bayt, 1 GiB = 1.024 MiB. Son satırdaki `batch=8`, sunucunun sekiz isteği aynı anda işlediği durumu gösterir. Birden fazla isteğin birlikte işlenmesine toplu iş (**batch**) denir.

Bu sayıları modelin kendi ağırlıklarıyla karşılaştırın. 6,7 milyar parametre, her biri 2 bayttan, yaklaşık 13,4 GB (12,5 GiB) eder. Yani sekiz kullanıcıya 4.096 token'lık bağlam sunmak için gereken KV önbelleği, modelin kendisinden daha fazla bellek tutar. Uzun bağlamlı modellerde bu sorun daha da büyür. Hugging Face belgeleri de KV önbelleğinin belleğin önemli bir kısmını kaplayabildiğini ve uzun bağlamlı üretimde darboğaz olabildiğini belirtir.

Bu yüzden yeni modeller önbelleği küçültmek için tasarım değişiklikleri yapar. En yaygın olanı, birden fazla dikkat başlığının aynı anahtar ve değer vektörlerini paylaşmasıdır. Pope ve arkadaşları 2022'de, bütün sorgu başlıklarının tek bir anahtar-değer başlığını paylaştığı çok sorgulu dikkatin (**multi-query attention**) bellek ihtiyacını azaltarak 32 kata kadar daha uzun bağlamlara olanak tanıdığını bildirdi. Llama 2 makalesi de 34B ve 70B modellerinde, başlıkların gruplar halinde paylaştığı **gruplanmış sorgu dikkatini** (**grouped-query attention**, GQA) kullandığını yazar. Bu varyantlar [Dikkat başlıkları](./attention-heads) konusunda anlatılıyor. Önbelleği daha düşük hassasiyette saklamak ya da GPU yerine ana bellekte tutmak gibi teknikler de vardır.

::: warning Bağlam uzunluğu yalnızca modelin değil, belleğin de sınırıdır
Bir modelin kağıt üzerinde uzun bir bağlamı desteklemesi, sizin donanımınızda o bağlamla rahatça çalışacağı anlamına gelmez. Model ağırlıkları belleğe sığsa bile, uzun prompt'lar ve aynı anda gelen çok sayıda istek KV önbelleğini hızla büyütür. Kendi sunucunuzda model çalıştırırken bellek planını yalnızca ağırlıklara göre değil, beklediğiniz bağlam uzunluğu ve eşzamanlı istek sayısına göre yapın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Özbağlanımlı model | autoregressive model | Sıradaki değeri dizinin kendi önceki değerlerinden tahmin eden model. |
| Zincir kuralı | chain rule | Bir dizinin olasılığını, her adımın koşullu olasılıklarının çarpımı olarak yazan kural. |
| İstem | prompt | Modele verilen ve üretimin başladığı giriş metni. |
| Açgözlü seçim | greedy decoding | Her adımda en olası token'ı seçmek. |
| Örnekleme | sampling | Token'ı olasılığıyla orantılı olarak rastgele seçmek. |
| Tohum | seed | Rastgele sayı üretecini tekrarlanabilir kılan başlangıç değeri. |
| Bitiş token'ı | end-of-sequence token | Metnin bittiğini gösteren ve üretimi durduran özel token. |
| Çıkarım | inference | Eğitilmiş modeli çalıştırıp çıktı almak. |
| Prompt'u işleme | prefill | Prompt token'larının paralel işlendiği ilk aşama. |
| Token üretme | decode | Cevap token'larının tek tek üretildiği aşama. |
| İlk token'a kadar geçen süre | time to first token | İstek gönderildikten sonra ilk çıktı token'ının gelmesine kadar geçen süre. |
| Dikkat | attention | Her token'ın bağlamdaki öteki token'lardan bilgi topladığı mekanizma. |
| Sorgu / anahtar / değer | query / key / value | Dikkat mekanizmasında soru, etiket ve içerik rolündeki vektörler. |
| KV önbelleği | KV cache | Geçmiş token'ların anahtar ve değer vektörlerinin saklandığı bellek. |
| Toplu iş | batch | Aynı anda birlikte işlenen istekler ya da örnekler. |

## Özet

::: tip Özet
- Özbağlanımlı model, sıradaki token'ı kendi önceki çıktılarından tahmin eder. Terim istatistikteki zaman serisi modellerinden gelir.
- Zincir kuralı, bir metnin olasılığını adım adım koşullu olasılıkların çarpımına böler. Örnek modelde P(süt içti . | kedi) = 0,5 × 0,667 × 1 ≈ 0,333.
- Üretim döngüsü tahmin et, seç, ekle ve kontrol et adımlarından oluşur. Bitiş token'ı ya da uzunluk sınırı döngüyü durdurur.
- Açgözlü seçim her seferinde aynı metni, örnekleme ise farklı metinler üretir. Örnek model, eğitimde görmediği cümleleri de üretebildi.
- Eğitimde bütün konumlar paralel hesaplanır; üretimde her token bir öncekini bekler. Seçilen token geri alınmaz ve hatalar birikebilir.
- KV önbelleği eski token'ların anahtar ve değerlerini saklar. 1.000 token'lık prompt ve 500 token'lık cevapta hesaplanan token sayısı 624.750'den 1.499'a iner.
- Bedeli bellektir: LLaMA 7B'de token başına 0,5 MiB, 4.096 token ve 8 kullanıcıda 16 GiB.
:::

## Kaynaklar

- [Vaswani ve ark. (2017), Attention Is All You Need (arXiv)](https://arxiv.org/html/1706.03762)
- [Hugging Face Transformers belgeleri: Cache strategies](https://huggingface.co/docs/transformers/kv_cache)
- [Pope ve ark. (2022), Efficiently Scaling Transformer Inference (arXiv)](https://arxiv.org/abs/2211.05102)
- [Touvron ve ark. (2023), LLaMA: Open and Efficient Foundation Language Models (arXiv)](https://arxiv.org/html/2302.13971)
- [Touvron ve ark. (2023), Llama 2: Open Foundation and Fine-Tuned Chat Models (arXiv)](https://arxiv.org/html/2307.09288)
- [Wikipedia: Autoregressive model](https://en.wikipedia.org/wiki/Autoregressive_model)
