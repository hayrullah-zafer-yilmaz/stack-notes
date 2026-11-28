---
title: Açgözlü kod çözme (Greedy Decoding)
description: Her adımda en olası token'ı seçen açgözlü kod çözmenin tanımı, Python ile argmax seçimi, eşitlik durumu, avantajları, adım adım en iyi seçimin toplamda en iyi diziyi vermemesi, tekrar döngüleri ve metin yozlaşması (Holtzman ve ark. 2019), sıcaklık 0 ve top-k = 1 ile ilişkisi, ne zaman kullanılacağı ve sık yapılan hatalar.
---

# Açgözlü kod çözme (Greedy Decoding)

Bir LLM'in olasılık listesinden token seçmenin en basit yolu, her adımda en olası olanı almaktır. Bu yönteme açgözlü kod çözme denir. Hiç rastgelelik içermez, hızlıdır ve aynı girdiye her zaman aynı çıktıyı verir. Ama uzun metinlerde kendini tekrar eden döngülere girer ve adım adım en iyi görünen seçim, toplamda en iyi cümleyi vermeyebilir. Bu sayfada açgözlü kod çözmeyi Python ile yazacak, güçlü yanlarını ve tuzaklarını örneklerle göreceksiniz.

::: info Bu konuda
- Açgözlü kod çözmenin tanımı ve "açgözlü" sözcüğünün anlamı
- Python'da en olası token'ı seçmek ve eşitlik durumu
- Açgözlü kod çözmenin avantajları
- Tuzak 1: Adım adım en iyi, toplamda en iyi değildir
- Tuzak 2: Tekrar döngüleri ve metin yozlaşması
- Sıcaklık 0, top-k = 1 ve açgözlü kod çözme arasındaki ilişki
- Ne zaman açgözlü, ne zaman örnekleme?
:::

## Açgözlü kod çözme nedir?

Önce kısa bir hatırlatma. Bir LLM metni **token** adı verilen parçalarla işler; token'ın Türkçe karşılığı olarak "belirteç" de denir. Model her adımda sözlüğündeki her token'a bir ham puan (**logit**) verir ve bu puanlar [softmax](./softmax) ile olasılıklara çevrilir. Bu olasılık listesinden bir token seçme kuralına kod çözme (**decoding**) denir. Kod çözme kurallarının genel haritası [Örnekleme](./sampling) sayfasındadır.

Açgözlü kod çözme (**greedy decoding**), her adımda olasılığı en yüksek token'ı seçer. Matematikte bu işleme **argmax** denir: "değeri en büyük yapan argüman", yani en yüksek olasılıklı token. Yöntem, seçtiği token'ı metne ekler ve bir sonraki adımda aynı şeyi yapar. Geri dönüp bir önceki seçimi değiştirmez.

"Açgözlü" sözcüğü bilgisayar biliminde yaygın bir kalıptır: bir algoritma her adımda o an en iyi görünen seçeneği kapar ve ileriyi düşünmez. [Sezgisel arama](../03-fundamentals/heuristic-search) konusundaki açgözlü en iyi öncelikli arama da aynı mantıkla çalışır. Orada da, o an hedefe en yakın görünen şehre gitmek her zaman en kısa yolu vermiyordu. Aynı sorunu birazdan token'larda göreceksiniz.

[Örnekleme](./sampling) sayfasındaki örneği kullanalım. Model "Bugün hava çok" metnini görmüş ve sekiz aday kelimeye şu olasılıkları vermiş olsun (her kelimeyi tek bir token sayıyoruz; sayılar örnek amaçlıdır):

| Aday | Logit | Olasılık |
| --- | --- | --- |
| güzel | 4.0 | 0.406 |
| sıcak | 3.5 | 0.246 |
| soğuk | 3.0 | 0.149 |
| güneşli | 2.4 | 0.082 |
| bulutlu | 2.0 | 0.055 |
| nemli | 1.5 | 0.033 |
| kötü | 1.0 | 0.020 |
| masa | 0.0 | 0.007 |

Açgözlü kod çözme burada "güzel" seçer. Her zaman. Olasılığı 0.246 olan "sıcak" ya da 0.149 olan "soğuk" hiçbir zaman seçilmez. Başka bir deyişle açgözlü kod çözme, olasılığın yüzde 41'ini alır ve kalan yüzde 59'u tamamen yok sayar.

::: tip Akılda tutun
Açgözlü kod çözme her adımda en olası token'ı seçer ve geri dönmez. Aynı girdiye her zaman aynı çıktıyı verir.
:::

## Python'da açgözlü seçim

Python'da bir sözlükte değeri en büyük olan anahtarı bulmak için `max` fonksiyonuna `key` parametresi verilir. `key=olasiliklar.get`, karşılaştırmanın anahtarlarla değil, her anahtarın değeriyle (olasılığıyla) yapılmasını sağlar.

```python
import math

logitler = {
    "güzel": 4.0, "sıcak": 3.5, "soğuk": 3.0, "güneşli": 2.4,
    "bulutlu": 2.0, "nemli": 1.5, "kötü": 1.0, "masa": 0.0,
}

def softmax(puanlar):
    en_buyuk = max(puanlar.values())
    usler = {k: math.exp(v - en_buyuk) for k, v in puanlar.items()}
    toplam = sum(usler.values())
    return {k: u / toplam for k, u in usler.items()}

def acgozlu_sec(olasiliklar):
    return max(olasiliklar, key=olasiliklar.get)

olasiliklar = softmax(logitler)
print(acgozlu_sec(olasiliklar))                      # → güzel
print([acgozlu_sec(olasiliklar) for _ in range(3)])  # → ['güzel', 'güzel', 'güzel']
print(acgozlu_sec(logitler))                         # → güzel
```

İlk iki satır beklendiği gibi: en olası kelime "güzel" ve kaç kez sorarsanız sorun cevap değişmez. Üçüncü satır daha ilginç. Açgözlü seçimi softmax'tan önce, doğrudan logitler üzerinde yaptık ve aynı sonucu aldık. Bunun sebebi softmax'ın sıralamayı korumasıdır: logiti en büyük olan token'ın olasılığı da en büyüktür. Bu yüzden gerçek sistemler açgözlü kod çözmede softmax hesabını çoğu zaman hiç yapmaz, doğrudan en büyük logite bakar.

### Eşitlik olursa ne olur?

İki adayın olasılığı tam olarak eşitse hangisi seçilir? Python'un `max` fonksiyonu, en büyük değere sahip ilk öğeyi döndürür:

```python
esit = {"simit": 0.3, "yumurta": 0.3, "peynir": 0.2}
print(acgozlu_sec(esit))  # → simit
```

"Simit" ile "yumurta" eşit, ama sözlükte önce geldiği için "simit" seçildi. Gerçek modellerde iki logitin tam olarak eşit olması çok nadirdir. Ama çok yakın iki logit, hesaplamadaki çok küçük sayısal farklarla yer değiştirebilir. Bunun sonucunu aşağıdaki uyarılarda göreceksiniz.

::: tip Akılda tutun
Açgözlü seçim, en büyük logite bakmakla aynıdır; softmax sıralamayı değiştirmez. Eşitlikte seçim, uygulamanın kuralına (Python'da ilk gelen) bağlıdır.
:::

## Avantajları

Açgözlü kod çözmenin sade olması, onu birçok iş için iyi bir seçim yapar:

- **Tekrarlanabilir.** Rastgelelik yoktur. Aynı model ve aynı girdi aynı çıktıyı verir. Bir hatayı yeniden üretmek ve çıktıları test etmek kolaylaşır.
- **Basit ve ucuz.** Her adımda tek bir aday izlenir. [Işın araması](./beam-search) gibi birden fazla adayı birlikte izleyen yöntemlere göre ek hesap gerektirmez.
- **Tek doğru cevabı olan işlerde iyidir.** "Bu e-posta şikayet mi, teşekkür mü?" gibi bir sınıflandırma ya da bir metinden fatura tutarını çıkarmak gibi işlerde çeşitlilik istemezsiniz. En olası cevap genellikle istediğiniz cevaptır.
- **Kısa çıktılarda tekrar sorunu ortaya çıkmaz.** Aşağıda göreceğiniz tekrar döngüleri, uzun metinlerde belirginleşir. Tek kelimelik ya da tek satırlık cevaplarda nadiren sorun olur.

Hugging Face'in `transformers` kütüphanesinde, örnekleme açıkça açılmazsa (`do_sample=False`) ve ışın sayısı 1 ise yapılan kod çözme açgözlüdür. Kütüphanenin belgeleri `do_sample` parametresini "örnekleme kullanılıp kullanılmayacağı; aksi halde açgözlü kod çözme" diye tanımlar.

## Tuzak 1: Adım adım en iyi, toplamda en iyi değildir

Bir cümlenin olasılığı, içindeki token'ların olasılıklarının çarpımıdır. "Bugün hava çok güzel ve" devamının olasılığı, önce "güzel" sonra "ve" gelme olasılıklarının çarpımıdır. Açgözlü kod çözme her adımda yalnızca o adımın olasılığına bakar. Bu yüzden bütün dizinin olasılığını en yüksek yapan devamı kaçırabilir.

Bunu iki adımlık küçük bir ağaçla görelim. Her aday kelimenin ardından gelebilecek kelimelerin olasılıklarını da elle yazdık:

<LlmGreedyTreeDiagram />

İlk adımda "güzel" en olasıdır (0.41). Ama "güzel"den sonra model kararsızdır: "ve" 0.35, nokta 0.30 ve başka seçenekler. "Sıcak" ise ilk adımda daha az olasıdır (0.25), ama ardından nokta gelmesi çok olasıdır (0.80). İki adımın çarpımına bakınca "sıcak." devamı (0.20), açgözlü yolun bulduğu "güzel ve" devamından (0.14) daha olasıdır.

Aynı hesabı Python ile yapalım. Önce açgözlü yolu, sonra bütün iki adımlık yolları deneyip en olasısını bulalım. `yollar` sözlüğünün her anahtarı bir kelime çiftidir (`k1` ilk, `k2` ikinci kelime), değeri ise çiftin olasılığıdır:

```python
ilk = {"güzel": 0.406, "sıcak": 0.246, "soğuk": 0.149}
ikinci = {
    "güzel": {"ve": 0.35, ".": 0.30, "ama": 0.20, "bir": 0.15},
    "sıcak": {".": 0.80, "ve": 0.20},
    "soğuk": {"ve": 0.40, ".": 0.35, "ama": 0.25},
}

birinci = acgozlu_sec(ilk)
ikincisi = acgozlu_sec(ikinci[birinci])
print(birinci, ikincisi, round(ilk[birinci] * ikinci[birinci][ikincisi], 3))  # → güzel ve 0.142

yollar = {
    (k1, k2): ilk[k1] * p
    for k1 in ilk
    for k2, p in ikinci[k1].items()
}
en_iyi = max(yollar, key=yollar.get)
print(en_iyi, round(yollar[en_iyi], 3))  # → ('sıcak', '.') 0.197
```

Açgözlü yol 0.142 olasılıklı "güzel ve" devamını buldu. Bütün yolları deneyen arama ise 0.197 olasılıklı "sıcak ." devamını buldu. Burada yalnızca 9 yol olduğu için hepsini denemek kolaydı. Gerçek bir modelde ise her adımda on binlerce aday vardır ve 20 token'lık bütün dizileri denemek imkansızdır. [Işın araması](./beam-search) bu yüzden bir ara yol seçer: her adımda yalnızca en iyi birkaç kısmi diziyi izler.

::: warning En olası token, en olası cümlenin parçası olmayabilir
Açgözlü kod çözme "en olası cevabı" bulmaz; her adımda en olası token'ı seçerek bir cevap bulur. Bu ikisi çoğu zaman aynıdır, ama her zaman değil. Bir ilk adımda yapılan seçim, sonraki adımları da belirler ve geri alınamaz.
:::

::: tip Akılda tutun
Bir dizinin olasılığı, token olasılıklarının çarpımıdır. Her adımda en büyüğü seçmek, çarpımı en büyük yapmayı garanti etmez.
:::

## Tuzak 2: Tekrar döngüleri

Açgözlü kod çözmenin en bilinen sorunu tekrardır. Bunu görmek için [Örnekleme](./sampling) sayfasındaki oyuncak modeli kullanalım. Bu model yalnızca son kelimeye bakar ve sıradaki kelime için elle yazılmış bir olasılık tablosu kullanır. Gerçek bir LLM bütün metne bakar; ama göreceğiniz döngü, gerçek modellerde de görülen bir davranışın basit bir örneğidir.

```python
sonraki = {
    "Bugün": {"hava": 0.6, "deniz": 0.4},
    "hava": {"çok": 0.5, "biraz": 0.3, "yine": 0.2},
    "deniz": {"çok": 0.6, "biraz": 0.4},
    "yine": {"çok": 0.7, "biraz": 0.3},
    "çok": {"güzel": 0.45, "sıcak": 0.35, "dalgalı": 0.2},
    "biraz": {"serin": 0.6, "dalgalı": 0.4},
    "güzel": {"ve": 0.5, ".": 0.4, "ama": 0.1},
    "sıcak": {".": 0.6, "ve": 0.4},
    "serin": {".": 0.7, "ama": 0.3},
    "dalgalı": {".": 0.8, "ve": 0.2},
    "ve": {"hava": 0.45, "deniz": 0.35, "yine": 0.2},
    "ama": {"deniz": 0.5, "hava": 0.5},
}

def acgozlu_uret(en_fazla=14):
    kelimeler = ["Bugün"]
    while kelimeler[-1] != "." and len(kelimeler) < en_fazla:
        kelimeler.append(acgozlu_sec(sonraki[kelimeler[-1]]))
    return " ".join(kelimeler)

metin = acgozlu_uret()
print(metin)
print(metin.split().count("güzel"), "kez 'güzel'")
```

```text
Bugün hava çok güzel ve hava çok güzel ve hava çok güzel ve hava
3 kez 'güzel'
```

Metin hiç bitmedi. 14 kelimelik sınıra ulaşıldığı için durduruldu. Sebep basit: "güzel"den sonra en olası kelime "ve" (0.5), "ve"den sonra "hava" (0.45), "hava"dan sonra "çok" (0.5) ve "çok"tan sonra yine "güzel" (0.45). Açgözlü yöntem bu dört kelimelik halkadan hiç çıkamaz. Cümleyi bitirecek olan nokta, "güzel"den sonra 0.40 ile ikinci sıradadır. Örnekleme bu noktayı zaman zaman seçer ve döngüden çıkar. Açgözlü kod çözme ise onu hiçbir zaman seçmez.

<LlmGreedyLoopDiagram />

### Gerçek modellerde metin yozlaşması

Bu sorun yalnızca oyuncak modellere özgü değildir. Ari Holtzman ve arkadaşlarının 2019'da yayımladığı (2020'de ICLR konferansında sunulan) "The Curious Case of Neural Text Degeneration" makalesi, GPT-2 Large modeliyle yaptığı deneylerde, en olası metni arayan kod çözme yöntemlerinin (açgözlü ve ışın araması) bozulmuş, kendini tekrar eden metin ürettiğini gösterdi. Yazarlar bu olguya **metin yozlaşması** (**text degeneration**) adını verdi.

Makalenin en çarpıcı gözlemi, tekrarın kendini beslemesidir: bir ifade her tekrarlandığında, modelin o ifadeyi bir kez daha tekrarlama olasılığı artar. Yazarlar bunu bir **pozitif geri besleme döngüsü** (**positive feedback loop**) olarak tanımlar. Model, bağlamda zaten iki kez geçmiş bir cümleyi üçüncü kez görmeyi "doğal" bulur. Açgözlü kod çözme de her adımda en olası devamı seçtiği için bu döngüye kapılır.

Daha önce, 2018'de Angela Fan ve arkadaşları öykü üretimi üzerine yaptıkları çalışmada ışın aramasının yaygın kalıp ifadeler ve tekrarlı metin ürettiğini görmüş, bu yüzden en olası 10 aday arasından örnekleme yapmayı tercih etmişti. Bu yöntem [Top-k örnekleme](./top-k-sampling) sayfasında anlatılır.

Hugging Face'in metin üretimi üzerine yazılmış blog yazısı (Patrick von Platen, 2020) aynı sorunu GPT-2 ile gösterir. Açgözlü kod çözmeyle üretilen İngilizce metin, köpeğiyle yürüyüş yapıp yapamayacağından emin olmadığını söyleyen aynı cümleyi defalarca tekrarlar.

Makalenin bir diğer önemli bulgusu, insanların yazdığı metnin model gözünde "en olası" metin olmamasıdır. İnsan metninde token olasılıkları iniş çıkışlıdır: insanlar zaman zaman beklenmedik ama uygun kelimeler seçer. Açgözlü kod çözme ise yalnızca en tahmin edilebilir kelimeleri seçtiği için sıkıcı, genel ve tekrarlı bir metin üretir.

::: warning Uzun metinde açgözlü kod çözme tekrara düşer
Öykü, makale ya da uzun açıklama gibi serbest metinlerde açgözlü kod çözme kullanmak, aynı ifadelerin tekrar tekrar gelmesine yol açabilir. Bu bir model hatası değil, kod çözme seçiminin sonucudur. Uzun metin için örnekleme ([top-p](./top-p-sampling) ya da makul bir [sıcaklık](./temperature)) ve gerekirse [tekrar cezası](./repetition-penalty) kullanın.
:::

::: tip Akılda tutun
Tekrar kendini besler: bir ifade tekrarlandıkça yeniden gelme olasılığı artar. Açgözlü kod çözme bu döngüden kendi başına çıkamaz.
:::

## Sıcaklık 0, top-k = 1 ve açgözlü kod çözme

Açgözlü kod çözme, örnekleme ayarlarının uç değerleriyle de elde edilir:

- **Sıcaklık sıfıra yaklaşırken.** [Sıcaklık](./temperature), logitleri bir T sayısına bölerek dağılımı keskinleştirir. T küçüldükçe en olası token'ın olasılığı 1'e, diğerlerininki 0'a yaklaşır. Örneğimizde T = 0.2'de "güzel" zaten 0.918 olasılığa çıkar. T = 0'da bölme tanımsız olduğu için kütüphaneler bu değeri genellikle "en olasıyı seç" diye özel olarak ele alır.
- **Top-k = 1.** [Top-k örnekleme](./top-k-sampling) yalnızca en olası k adayı tutar. k = 1 ise yalnızca en olası aday kalır ve seçim açgözlü olur.
- **Çok küçük top-p.** [Top-p örnekleme](./top-p-sampling), toplamı p'ye ulaşan en küçük aday kümesini tutar. p, en olası token'ın olasılığından küçükse küme tek bir token'dan oluşur.

::: warning "temperature = 0", birebir aynı çıktı garantisi değildir
Bir API'de sıcaklığı 0'a çekmek, çıktıyı açgözlü kod çözmeye çok yaklaştırır. Ama aynı isteğin her seferinde karakteri karakterine aynı cevabı vereceği garanti değildir. Büyük modeller GPU'larda paralel hesaplanır; toplama sırası gibi küçük farklar logitleri çok az değiştirebilir. Olasılıkları birbirine çok yakın iki token bu yüzden yer değiştirebilir ve o andan sonra metin farklı bir yöne gider. OpenAI'ın API belgeleri de `seed` parametresiyle bile belirlenimciliğin garanti olmadığını, yalnızca "en iyi çaba" gösterildiğini söyler.
:::

Bazı yeni modellerde bu yol tamamen kapalıdır. Kasım 2026 itibarıyla Anthropic'in Claude API'si `2026-10-21` sürümünde sıcaklık parametresini kaldırmıştır, Gemini 3.6 Flash ve daha yeni Gemini modelleri de bu ayarı yok sayar. Bu modellerde açgözlü kod çözmeyi seçemezsiniz. Ayrıntılar [Sıcaklık](./temperature) sayfasındadır.

## Ne zaman açgözlü, ne zaman örnekleme?

| İş | Uygun seçim | Neden? |
| --- | --- | --- |
| Sınıflandırma, evet/hayır, etiket seçmek | Açgözlü ya da çok düşük sıcaklık | Tek doğru cevap var; çeşitlilik yalnızca hata şansı ekler. |
| Bir metinden bilgi çıkarmak (tarih, tutar, isim) | Açgözlü ya da çok düşük sıcaklık | Cevap metinde yazıyor; yaratıcılık gerekmez. |
| Kısa kod parçası | Düşük sıcaklık | Sözdizimi kesindir; nadir token'lar hataya yol açar. |
| Sohbet, açıklama, özet | Örnekleme (varsayılan ayarlar) | Doğal ve çeşitli metin istenir; uzun metinde tekrar riski vardır. |
| Öykü, beyin fırtınası | Örnekleme, biraz daha yüksek sıcaklık | Çeşitlilik bir değerdir. |

Bu tablo genel bir başlangıç noktasıdır. Modelden modele ve işten işe en iyi ayar değişir; kendi verinizle denemek en güvenilir yoldur.

::: warning Açgözlü kod çözme halüsinasyonu önlemez
"Rastgelelik olmazsa model uydurmaz" diye düşünmek yaygın bir yanılgıdır. Model yanlış bir bilgiye yüksek olasılık veriyorsa, açgözlü kod çözme o yanlışı her seferinde aynı kararlılıkla üretir. Açgözlü kod çözme yalnızca rastgeleliği kaldırır, modelin bilgisini düzeltmez. Doğruluk gereken işlerde cevabı bir kaynağa dayandırın ve sonucu doğrulayın.
:::

::: tip Akılda tutun
Kısa ve tek doğru cevaplı işlerde açgözlü kod çözme iyi bir seçimdir. Uzun ve serbest metinde örneklemeye geçin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Açgözlü kod çözme | Greedy decoding | Her adımda en olası token'ı seçen kod çözme yöntemi. |
| Kod çözme | Decoding | Olasılık listesinden token seçme kuralı. |
| Argmax | Argmax | Bir fonksiyonun değerini en büyük yapan girdi; burada en olası token. |
| Dizi olasılığı | Sequence probability | Bir token dizisinin olasılığı; token olasılıklarının çarpımı. |
| Işın araması | Beam search | Her adımda en olası birkaç kısmi diziyi birlikte izleyen kod çözme yöntemi. |
| Metin yozlaşması | Text degeneration | Üretilen metnin tekrara düşmesi ya da tutarsızlaşması. |
| Pozitif geri besleme döngüsü | Positive feedback loop | Bir tekrarın, sonraki tekrarın olasılığını artırdığı döngü. |
| Belirlenimci | Deterministic | Aynı girdiye her zaman aynı çıktıyı veren. |
| Sıcaklık | Temperature | Logitleri bölerek dağılımı keskinleştiren ya da düzleştiren ayar. |

## Özet

::: tip Özet
- Açgözlü kod çözme her adımda en olası token'ı seçer ve geri dönmez. Rastgelelik içermez.
- Softmax sıralamayı korur; bu yüzden açgözlü seçim doğrudan en büyük logite bakarak yapılabilir.
- Avantajları: tekrarlanabilir, basit ve ucuzdur; sınıflandırma ve bilgi çıkarma gibi tek doğru cevaplı işlerde iyidir.
- Bir dizinin olasılığı token olasılıklarının çarpımıdır. Her adımda en olasıyı seçmek, toplamda en olası diziyi garanti etmez; ışın araması bu yüzden vardır.
- Uzun metinde açgözlü kod çözme tekrar döngülerine girer. Holtzman ve ark. (2019), tekrarın kendini besleyen bir döngü olduğunu ve insan metninin en olası metin olmadığını gösterdi.
- Sıcaklık 0'a yaklaşırken, top-k = 1'de ve çok küçük top-p'de örnekleme açgözlü kod çözmeye dönüşür. Sıcaklık 0 bile birebir aynı çıktıyı garanti etmez.
- Açgözlü kod çözme rastgeleliği kaldırır, ama modelin yanlış bilgisini düzeltmez.
:::

## Kaynaklar

- [Holtzman ve ark. (2019): The Curious Case of Neural Text Degeneration (arXiv)](https://arxiv.org/abs/1904.09751)
- [Hugging Face blogu: How to generate text (Patrick von Platen, 2020)](https://huggingface.co/blog/how-to-generate)
- [Hugging Face Transformers belgeleri: Generation ve GenerationConfig](https://huggingface.co/docs/transformers/main_classes/text_generation)
- [Fan, Lewis, Dauphin (2018): Hierarchical Neural Story Generation (arXiv)](https://arxiv.org/abs/1805.04833)
- [OpenAI API başvurusu: Chat Completions](https://developers.openai.com/api/reference/resources/chat)
