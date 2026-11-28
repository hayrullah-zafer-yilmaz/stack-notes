---
title: Örnekleme (Sampling)
description: Bir LLM'in olasılık dağılımından bir sonraki token'ı nasıl seçtiği, kod çözme kavramı, birikimli olasılıkla rastgele seçim, rastgele sayı üreteci ve tohum, 1000 çekilişte frekanslar, cümle üretimi, en olası kelimenin neden her zaman seçilmediği, kuyruk sorunu, kod çözme stratejilerinin haritası, API'lerdeki durum ve pratik öneriler.
---

# Örnekleme (Sampling)

Bir LLM her adımda bir sonraki parça için tek bir cevap vermez. Olası bütün devamlara birer olasılık verir: "güzel" yüzde 41, "sıcak" yüzde 25, "soğuk" yüzde 15 ve böyle devam eder. Bu listeden tek bir kelimeyi seçmek ayrı bir iştir ve bu işin en yaygın yolu **örneklemedir**: kelimeyi, olasılığıyla orantılı bir şansla rastgele çekmek. Bu sayfada örneklemenin nasıl çalıştığını, neden bu kadar yaygın olduğunu ve hangi ayarların onu biçimlendirdiğini küçük bir örnek üzerinde adım adım göreceksiniz.

::: info Bu konuda
- Logitten olasılığa, olasılıktan seçime: kod çözme (**decoding**) nedir?
- Örneklemenin fikri: birikimli olasılık çizgisi ve rastgele sayı
- Python'da örnekleme, rastgele sayı üreteci ve tohum (**seed**)
- 1000 çekilişte frekanslar ve "nadir ama mümkün" seçimler
- Kelime kelime cümle üretmek: aynı soruya neden farklı cevaplar gelir?
- En olası kelime neden her zaman seçilmez, saf örneklemenin kuyruk sorunu
- Kod çözme stratejilerinin haritası: açgözlü, ışın araması, sıcaklık, top-k, top-p
- API'lerde örnekleme ayarlarının Kasım 2026 itibarıyla durumu ve pratik öneriler
:::

## Önce birkaç kavram

Bu sayfa, sonraki birkaç sayfanın da temelini oluşturur. Bu yüzden önce kullanacağımız kavramları kısaca hatırlayalım.

**Token.** Bir LLM metni kelimelerle değil, **token** adı verilen parçalarla işler. Token'ın Türkçe karşılığı olarak "belirteç" sözcüğü de kullanılır. Bir token bir kelime, bir kelimenin parçası ya da bir noktalama işareti olabilir: "güzeldi" kelimesi örneğin "güzel" ve "di" gibi iki token'a bölünebilir. Bu sayfada işi kolaylaştırmak için her kelimeyi tek bir token sayacağız. Token'lara bölme işi ilerideki bir bölümde ve [Tokenizasyon hattı](./tokenization-pipeline) konusunda ayrıntılı anlatılır.

**Sonraki token tahmini.** Bir LLM'in temel işi, bir metnin devamında gelecek token'ı tahmin etmektir. "Bugün hava çok" metnini alan model, sıradaki token için bir tahmin üretir. Bu fikir [Sonraki token tahmini](./next-token-prediction) konusunda anlatılır.

**Logit.** Model, sözlüğündeki (**vocabulary**) her token için bir ham puan üretir. Bu puana **logit** denir. Logit ne kadar büyükse model o token'ı o kadar uygun bulur. Logitler herhangi bir sayı olabilir: negatif, sıfır, 4.0, 11.7. Ayrıntılar [Logit değerleri](./logits) konusunda.

**Softmax.** Ham puanlar olasılık değildir; toplamları 1 etmez. **Softmax** fonksiyonu logitleri, her biri 0 ile 1 arasında olan ve toplamı 1 eden olasılıklara çevirir. Bunu, her logitin üssünü (e üzeri logit) alıp hepsinin toplamına bölerek yapar. Ayrıntılar [Softmax olasılıkları](./softmax) konusunda.

**Çıkarım.** Eğitilmiş bir modeli çalıştırıp ondan çıktı almaya çıkarım (**inference**) denir. Bu, [Mantıksal akıl yürütme](../03-fundamentals/logical-reasoning) konusundaki mantıksal çıkarımdan farklı bir şeydir: burada "çıkarım", yalnızca modeli kullanmak anlamına gelir. Örnekleme, çıkarım sırasında yapılan bir iştir. Modelin kendisi değişmez.

### Bütün sayfalarda kullanacağımız örnek

Model "Bugün hava çok" metnini görmüş olsun. Gerçek bir modelin sözlüğünde on binlerce, hatta yüz binlerce token vardır. Biz yalnızca sekiz aday kelimeyle çalışacağız ve modelin onlara şu logitleri verdiğini varsayacağız:

| Aday | Logit | Softmax olasılığı |
| --- | --- | --- |
| güzel | 4.0 | 0.406 |
| sıcak | 3.5 | 0.246 |
| soğuk | 3.0 | 0.149 |
| güneşli | 2.4 | 0.082 |
| bulutlu | 2.0 | 0.055 |
| nemli | 1.5 | 0.033 |
| kötü | 1.0 | 0.020 |
| masa | 0.0 | 0.007 |

Sayılar örnek amaçlıdır; gerçek bir modelden alınmamıştır. Listenin sonundaki "masa" bilerek konmuş anlamsız bir aday. "Bugün hava çok masa" diye bir cümle kurulmaz, ama model ona yine de küçük bir olasılık verir. Gerçek modellerde de durum budur: sözlükteki her token'ın sıfırdan büyük bir olasılığı vardır. Aynı sekiz kelime ve aynı logitler [Açgözlü kod çözme](./greedy-decoding), [Sıcaklık](./temperature), [Top-k örnekleme](./top-k-sampling) ve [Top-p örnekleme](./top-p-sampling) sayfalarında da kullanılır. Böylece her yöntemin aynı sayıları nasıl değiştirdiğini yan yana görebilirsiniz.

::: tip Akılda tutun
Model bir kelime seçmez, bir olasılık listesi verir. Listeden kelime seçmek, modelin dışında çalışan ayrı bir adımdır.
:::

## Kod çözme: olasılıktan karara

Olasılık listesinden bir token seçme işine kod çözme (**decoding**) denir. Ad kulağa karmaşık gelse de bu bölümde anlamı basittir: modelin verdiği olasılıklardan hangi token'ın metne ekleneceğine karar veren kural.

İki büyük kod çözme ailesi vardır:

- **Belirlenimci** (**deterministic**) yöntemler her seferinde aynı sonucu verir. En basiti, her adımda en olası token'ı seçen [açgözlü kod çözmedir](./greedy-decoding). [Işın araması](./beam-search) da bu ailedendir: birkaç olası devamı aynı anda izler ve toplamda en olası diziyi seçer.
- **Rastgele** (**stochastic**) yöntemler, yani örnekleme yöntemleri, token'ı olasılığına göre rastgele çeker. Aynı girdi farklı çalıştırmalarda farklı çıktılar verebilir.

Örnekleme ailesinin içinde, dağılımı çekilişten önce değiştiren birkaç ayar vardır. [Sıcaklık](./temperature) dağılımı keskinleştirir ya da düzleştirir. [Top-k](./top-k-sampling) ve [top-p](./top-p-sampling), olasılığı düşük adayları listeden çıkarır. Aşağıdaki şekil bu adımları bir hat üzerinde gösterir.

<LlmSamplingPipelineDiagram />

Şekildeki her kutu bu bölümde ayrı bir konudur. Bu sayfa en sondaki "Örnekle" kutusuna, yani rastgele çekilişin kendisine odaklanır. Diğer kutular kendi sayfalarında anlatılır.

::: tip Akılda tutun
Kod çözme, olasılık listesinden token seçme kuralıdır. Ya her zaman aynı şeyi seçersiniz (açgözlü, ışın araması) ya da olasılığa göre rastgele çekersiniz (örnekleme).
:::

## Örneklemenin fikri

Örnekleme (**sampling**), bir adayı olasılığıyla orantılı bir şansla seçmektir. Olasılığı 0.406 olan "güzel", her 1000 çekilişte ortalama 406 kez seçilir. Olasılığı 0.007 olan "masa" ise ortalama 7 kez.

Bunu gündelik bir örnekle düşünün. Bir torbaya 1000 bilye koyuyorsunuz: 406 tanesinin üstünde "güzel", 246 tanesinin üstünde "sıcak" yazıyor ve böyle devam ediyor. Gözünüz kapalı bir bilye çekiyorsunuz. "Güzel" çekme şansınız yüksektir ama kesin değildir. "Masa" çekme şansınız düşüktür ama sıfır değildir. Örnekleme tam olarak budur.

Bilgisayar bu torbayı bir çizgiyle kurar. 0'dan 1'e uzanan bir çizgiyi, her adayın olasılığı kadar uzunlukta parçalara böler. Sonra 0 ile 1 arasında rastgele bir sayı çeker ve sayının hangi parçaya düştüğüne bakar.

<LlmSamplingCumulativeDiagram />

Parçaların sınırlarını bulmak için olasılıklar sırayla toplanır. Bu toplamlara **birikimli olasılık** (**cumulative probability**) denir. "Güzel" 0 ile 0.406 arasını, "sıcak" 0.406 ile 0.653 arasını, "soğuk" 0.653 ile 0.802 arasını kaplar. Rastgele sayı 0.639 çıkarsa, bu sayı 0.406 ile 0.653 arasında olduğu için "sıcak" seçilir.

### Python'da birikimli olasılık

Önce softmax'ı yazıp sekiz adayın olasılığını ve birikimli toplamını yazdıralım. Kod yalnızca standart kütüphaneyi kullanır.

```python
import math
import random

logitler = {
    "güzel": 4.0, "sıcak": 3.5, "soğuk": 3.0, "güneşli": 2.4,
    "bulutlu": 2.0, "nemli": 1.5, "kötü": 1.0, "masa": 0.0,
}

def softmax(puanlar):
    en_buyuk = max(puanlar.values())
    usler = {k: math.exp(v - en_buyuk) for k, v in puanlar.items()}  # e üzeri logit
    toplam = sum(usler.values())
    return {k: u / toplam for k, u in usler.items()}                  # toplamı 1 yap

olasiliklar = softmax(logitler)
birikimli = 0.0
for kelime, p in olasiliklar.items():
    birikimli += p
    print(f"{kelime:9} p={p:.3f}  birikimli={birikimli:.3f}")
```

```text
güzel     p=0.406  birikimli=0.406
sıcak     p=0.246  birikimli=0.653
soğuk     p=0.149  birikimli=0.802
güneşli   p=0.082  birikimli=0.884
bulutlu   p=0.055  birikimli=0.939
nemli     p=0.033  birikimli=0.972
kötü      p=0.020  birikimli=0.993
masa      p=0.007  birikimli=1.000
```

`softmax` fonksiyonunda üs almadan önce en büyük logit bütün logitlerden çıkarılıyor. Bu, sonucu değiştirmez ama çok büyük logitlerde `math.exp` fonksiyonunun taşmasını önler. Son satırda birikimli toplamın 1.000 olması, olasılıkların gerçekten toplamı 1 eden bir dağılım oluşturduğunu gösterir.

### Tek bir çekiliş

Şimdi çekilişi yapan fonksiyonu yazalım. Fonksiyon 0 ile 1 arasında bir sayı çeker, birikimli toplamı adım adım büyütür ve sayıyı ilk geçen adayı döndürür.

```python
def ornekle(olasiliklar, rng):
    r = rng.random()                 # 0 <= r < 1
    birikimli = 0.0
    for kelime, p in olasiliklar.items():
        birikimli += p
        if r < birikimli:            # r bu kelimenin parçasına düştü
            return kelime
    return kelime                    # yuvarlama hatasına karşı son aday

rng = random.Random(42)
print([round(rng.random(), 3) for _ in range(5)])

rng = random.Random(42)
print([ornekle(olasiliklar, rng) for _ in range(5)])

rng = random.Random(42)
print([ornekle(olasiliklar, rng) for _ in range(5)])

rng = random.Random(7)
print([ornekle(olasiliklar, rng) for _ in range(5)])
```

```text
[0.639, 0.025, 0.275, 0.223, 0.736]
['sıcak', 'güzel', 'güzel', 'güzel', 'soğuk']
['sıcak', 'güzel', 'güzel', 'güzel', 'soğuk']
['güzel', 'güzel', 'sıcak', 'güzel', 'sıcak']
```

İlk satır, 42 tohumuyla kurulan üretecin verdiği ilk beş sayıdır. İkinci satır, aynı beş sayının hangi kelimelere düştüğünü gösterir: 0.639 "sıcak" parçasına, 0.025 ile 0.275 ve 0.223 "güzel" parçasına, 0.736 ise "soğuk" parçasına (0.653 ile 0.802 arası) düşer. Şekildeki r = 0.639 de bu ilk çekiliştir.

Fonksiyonun sonundaki `return kelime` satırı bir güvenlik önlemidir. Kayan noktalı sayılarla yapılan toplama, 1.0 yerine 0.9999999999999999 gibi bir sonuç verebilir. Çok nadiren r bu toplamdan büyük çıkarsa döngü bir şey döndürmeden biter; bu satır o durumda son adayı döndürür.

::: tip Akılda tutun
Örnekleme, 0 ile 1 arasındaki çizgiyi olasılıklar kadar parçaya bölüp rastgele bir sayının düştüğü parçayı seçmektir. Büyük parçaya düşmek daha olasıdır, ama küçük parçalar da seçilebilir.
:::

## Rastgele sayı üreteci ve tohum

Bilgisayarlar gerçek anlamda rastgele sayı üretmez. **Sözde rastgele sayı üreteci** (**pseudo-random number generator**), bir başlangıç değerinden yola çıkıp rastgele görünen ama tamamen belirli bir sayı dizisi üreten bir algoritmadır. Bu başlangıç değerine **tohum** (**seed**) denir.

Yukarıdaki çıktının ikinci ve üçüncü satırı aynıdır, çünkü ikisinde de üreteç 42 tohumuyla yeniden kuruldu. Dördüncü satır farklıdır, çünkü tohum 7'dir. Bu, örneklemenin iki yüzünü gösterir:

- Tohum sabitse sonuç **tekrarlanabilir** (**reproducible**). Bir hatayı yeniden üretmek ya da iki ayarı adil biçimde karşılaştırmak için bu gereklidir.
- Tohum değişirse sonuç değişir. Bir sohbet uygulamasında aynı soruya her seferinde biraz farklı bir cevap gelmesinin sebebi budur.

Örneklerde `random.Random(42)` ile kendi üretecimizi kuruyoruz. Python belgeleri, modül düzeyindeki `random.random()` gibi fonksiyonların gizli, paylaşılan tek bir üreteç kullandığını söyler. Kendi `Random` nesneniz, programın başka bir yerindeki rastgele çağrılardan etkilenmez.

::: warning Aynı tohum, her ortamda aynı sonucu garanti etmez
Python belgelerine göre, aynı tohumla `random()` metodunun ürettiği dizi Python sürümleri arasında korunur. Ama `choices()` gibi daha üst düzey fonksiyonların algoritması sürümden sürüme değişebilir. Bu sayfadaki örnekler bu yüzden yalnızca `rng.random()` kullanır. Gerçek LLM sistemlerinde durum daha da zordur: model GPU üzerinde paralel hesaplanır ve toplama sırasındaki küçük farklar sonuçları çok az değiştirebilir. OpenAI'ın Chat Completions API'sindeki `seed` parametresi, Kasım 2026 itibarıyla belgelerde "Beta" olarak işaretlidir. Belgeler bu parametreyle sistemin belirlenimci örneklemeye "en iyi çabayı" göstereceğini, ama bunun garanti olmadığını söyler.
:::

## Bin çekilişte ne olur?

Tek bir çekiliş şansa bağlıdır. Ama çekiliş sayısı arttıkça, her kelimenin seçilme sıklığı olasılığına yaklaşır. Önceki bloktaki fonksiyonlarla 1000 kez çekelim ve sayalım. `Counter`, bir listedeki her öğenin kaç kez geçtiğini sayan bir sözlüktür.

```python
from collections import Counter

rng = random.Random(2024)
sayac = Counter(ornekle(olasiliklar, rng) for _ in range(1000))

print("kelime     beklenen  gözlenen")
for kelime, p in olasiliklar.items():
    print(f"{kelime:9} {p * 1000:8.0f} {sayac[kelime]:9}")
```

```text
kelime     beklenen  gözlenen
güzel          406       400
sıcak          246       231
soğuk          149       158
güneşli         82        83
bulutlu         55        60
nemli           33        35
kötü            20        19
masa             7        14
```

"Beklenen" sütunu olasılığın 1000 ile çarpımıdır. "Gözlenen" sütunu gerçek çekiliş sayısıdır. İkisi birbirine yakındır ama aynı değildir; rastgelelik budur. Çekiliş sayısını 100 000'e çıkarırsanız oranlar beklenen değerlere daha da yaklaşır.

Tabloda dikkat çeken satır sonuncusu. Anlamsız "masa" kelimesi 1000 çekilişte 14 kez seçildi. Tek bir kelime için bu küçük bir oran gibi görünür. Ama bir cevap yüzlerce token'dan oluşur ve her token'da bu küçük şans yeniden denenir. Uzun bir metinde en az bir kez "masa" gibi bir kelimenin seçilmesi neredeyse kaçınılmaz hale gelir. Bu soruna aşağıda "kuyruk sorunu" başlığında döneceğiz.

::: tip Akılda tutun
Tek çekiliş şanstır, çok çekiliş istatistiktir. Olasılığı küçük olan kelimeler de, yeterince çekiliş yapılınca mutlaka seçilir.
:::

## Kelime kelime cümle üretmek

Bir LLM cevabını tek seferde üretmez. Bir token seçer, onu metnin sonuna ekler, uzayan metni yeniden modele verir ve bir sonraki token'ı seçer. Bu döngüye **özbağlanımlı** (**autoregressive**) üretim denir ve [Özbağlanımlı modelleme](./autoregressive-modeling) konusunda anlatılır. Örnekleme bu döngünün her adımında bir kez yapılır.

Bunu görmek için gerçek bir model yerine çok küçük bir oyuncak model kullanalım. Bu model yalnızca son kelimeye bakar ve sıradaki kelime için elle yazılmış bir olasılık tablosu kullanır. Gerçek bir LLM ise bütün metne bakar; bu basitleştirme yalnızca döngüyü göstermek içindir. Nokta (`"."`) cümlenin bittiğini gösterir.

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

def cumle_uret(rng, en_fazla=14):
    kelimeler = ["Bugün"]
    while kelimeler[-1] != "." and len(kelimeler) < en_fazla:
        olasiliklar = sonraki[kelimeler[-1]]          # modelin dağılımı
        kelimeler.append(ornekle(olasiliklar, rng))   # bir kelime çek, ekle
    return " ".join(kelimeler)

for tohum in [1, 2, 3, 4, 5]:
    print(tohum, cumle_uret(random.Random(tohum)))
print(1, cumle_uret(random.Random(1)))
```

```text
1 Bugün hava yine biraz serin .
2 Bugün deniz biraz serin .
3 Bugün hava biraz serin .
4 Bugün hava çok güzel ve hava çok dalgalı ve deniz çok sıcak .
5 Bugün deniz biraz dalgalı ve deniz biraz serin .
1 Bugün hava yine biraz serin .
```

Aynı "model", beş farklı tohumla beş farklı cümle üretti. Son satırda 1 tohumu yeniden kullanıldı ve ilk cümlenin aynısı geldi. `en_fazla` sınırı, cümle hiç bitmezse döngüyü durdurur. Gerçek API'lerde aynı işi [en fazla çıktı token'ı](./max-output-tokens) ayarı ve [durdurma dizileri](./stop-sequences) yapar.

Dikkat ederseniz ilk seçim sonraki her şeyi etkiler. 2 ve 5 numaralı cümleler ilk adımda "deniz" çektiği için bambaşka yönlere gitti. Erken bir adımdaki küçük bir rastgele fark, cevabın geri kalanını değiştirir. Bir sohbet botuna aynı soruyu iki kez sorduğunuzda farklı uzunlukta ve farklı yapıda cevaplar almanızın sebebi budur.

::: tip Akılda tutun
Örnekleme her token'da yeniden yapılır ve her seçim sonraki adımların bağlamı olur. Erken bir adımdaki farklı bir çekiliş, bütün cevabı başka bir yöne götürebilir.
:::

## En olası kelime neden her zaman seçilmez?

Akla ilk gelen soru şudur: model "güzel" kelimesini en olası bulduysa, neden her zaman onu seçmiyoruz? Bunu yapan yönteme açgözlü kod çözme denir ve gerçekten de bazı işler için doğru seçimdir. Ama serbest metin üretiminde iki büyük sorunu vardır.

Birincisi **tekrar**. Yukarıdaki oyuncak modelde her adımda en olası kelimeyi seçerseniz "Bugün hava çok güzel ve hava çok güzel ve hava..." diye sonsuz bir döngüye girersiniz. Bu döngü [Açgözlü kod çözme](./greedy-decoding) sayfasında ayrıntılı incelenir. Ari Holtzman ve arkadaşlarının 2019'da yayımladığı (2020'de ICLR konferansında sunulan) "The Curious Case of Neural Text Degeneration" makalesi, büyük dil modellerinde de aynı olguyu gösterdi: en olası metni arayan yöntemler (açgözlü kod çözme ve ışın araması) sıkıcı, genel ve kendini tekrar eden metin üretir. Makale bu bozulmaya **metin yozlaşması** (**text degeneration**) adını verir.

İkincisi, **insan dili en olası dil değildir**. Aynı makale, insanların yazdığı metnin token başına olasılığının, ışın aramasının ürettiği metninkinden çok daha düşük olduğunu ve iniş çıkışlı seyrettiğini gösterdi. Yazarlar bunu insan dilinin doğal bir özelliği olarak yorumlar: insanlar apaçık olanı söylemekten kaçınır, bu yüzden her kelimeyi en tahmin edilebilir kelime yapmaz. Bir metni ilginç yapan şey, zaman zaman beklenmedik ama uygun bir kelimeyi seçmesidir. Örnekleme, modele bu esnekliği verir.

::: warning Rastgelelik bir hata değildir
Aynı soruya farklı cevaplar gelmesi çoğu zaman bir arıza belirtisi sanılır. Oysa bu, örneklemenin doğal sonucudur ve serbest metin için çoğunlukla istenen bir şeydir. Sorun, rastgeleliğin istenmediği bir işte (örneğin bir faturadan tutar çıkarmak) örnekleme ayarlarının yüksek bırakılmasıdır. O durumda çözüm, aşağıdaki pratik önerilerde anlatıldığı gibi ayarları düşürmek ya da yapılandırılmış çıktı kullanmaktır.
:::

## Saf örneklemenin sorunu: kuyruk

Hiçbir ayar yapmadan, modelin dağılımından olduğu gibi çekmeye **saf örnekleme** (**pure sampling**) denir. Holtzman ve arkadaşlarının makalesi saf örneklemenin de ayrı bir sorunu olduğunu gösterdi: üretilen metin zaman zaman tutarsızlaşır, konudan kopar.

Sebep, dağılımın **kuyruğudur** (**tail**). Kuyruk, olasılığı tek tek çok küçük olan çok sayıdaki aday demektir. Örneğimizde kuyrukta yalnızca "nemli", "kötü" ve "masa" var ve toplam olasılıkları 0.061. Gerçek bir modelde ise sözlükte on binlerce token vardır. Her birinin olasılığı çok küçük olsa da toplamları azımsanmayacak bir değere ulaşabilir. Makale bu bölgeyi "güvenilmez kuyruk" (**unreliable tail**) olarak adlandırır. Her token'da kuyruktan bir şey çekme şansı küçüktür, ama yüzlerce token boyunca bu şans birikir. Kuyruktan çekilen tek bir anlamsız token, cümleyi bozar. Model sonraki adımlarda bu bozuk metne uymaya çalışır ve hata büyür.

Bu yüzden pratikte saf örnekleme nadiren kullanılır. Bunun yerine çekilişten önce dağılım biraz düzenlenir:

- [Sıcaklık](./temperature), dağılımı keskinleştirerek kuyruğun payını küçültür ya da düzleştirerek büyütür.
- [Top-k örnekleme](./top-k-sampling), yalnızca en olası k adayı tutar, gerisini atar.
- [Top-p örnekleme](./top-p-sampling) (çekirdek örnekleme), toplam olasılığı p'ye ulaşan en küçük aday kümesini tutar. Holtzman ve arkadaşlarının önerdiği yöntem budur.

Top-k ve top-p gibi, adayların bir kısmını kesen yöntemlere **kesmeli örnekleme** (**truncation sampling**) de denir. Hugging Face'in `transformers` kütüphanesi bu ailenin daha yeni üyelerini de sunar. Örneğin **min-p**, en olası token'ın olasılığının belirli bir oranının altında kalan adayları atar. Kütüphanenin belgelerine göre tipik min-p değerleri 0.01 ile 0.2 arasındadır.

::: tip Akılda tutun
En olası metni aramak tekrara, saf örnekleme ise kuyruktan gelen anlamsız token'lara yol açar. Pratikteki çözüm ikisinin arasıdır: kuyruğu kes, kalan adaylar arasından örnekle.
:::

## Kod çözme stratejilerinin haritası

Bu bölümde gördüğünüz yöntemlerin hepsi aynı soruya farklı cevaplar verir: olasılık listesinden hangi token seçilecek?

| Yöntem | Ne yapar? | Rastgele mi? | Tipik kullanım | Ayrıntı |
| --- | --- | --- | --- | --- |
| Açgözlü kod çözme | Her adımda en olası token'ı seçer | Hayır | Kısa, tek doğru cevaplı işler | [Açgözlü kod çözme](./greedy-decoding) |
| Işın araması | Birkaç adayı birlikte izler, toplamda en olası diziyi seçer | Hayır | Çeviri, özetleme gibi eski görevler | [Işın araması](./beam-search) |
| Saf örnekleme | Dağılımdan olduğu gibi çeker | Evet | Pratikte nadiren tek başına | Bu sayfa |
| Sıcaklık | Çekilişten önce dağılımı keskinleştirir ya da düzleştirir | Ayara göre | Rastgeleliği ayarlamak | [Sıcaklık](./temperature) |
| Top-k | Yalnızca en olası k adayı tutar | Evet | Kuyruğu sabit bir sayıyla kesmek | [Top-k örnekleme](./top-k-sampling) |
| Top-p | Toplamı p'ye ulaşan en küçük kümeyi tutar | Evet | Kuyruğu dağılıma göre kesmek | [Top-p örnekleme](./top-p-sampling) |
| Cezalar | Daha önce geçen token'ların puanını düşürür | Kendisi değil | Tekrarı azaltmak | [Tekrar cezası](./repetition-penalty) |

Cezalar ayrı bir aile gibi görünse de aynı hatta çalışır: logitleri çekilişten önce değiştirirler. [Sıklık cezası](./frequency-penalty) ve [varlık cezası](./presence-penalty) bu ailenin diğer üyeleridir. Çıktının bir JSON şemasına uyması gerektiğinde ise [kısıtlı kod çözme](./constrained-decoding), kurala uymayan token'ları çekilişten önce tamamen yasaklar.

### Ayarlar hangi sırayla uygulanır?

Bu ayarlar genellikle şu sırayla uygulanır: önce logitler üzerinde cezalar ve sıcaklık, sonra softmax, sonra kesme (top-k, top-p), sonra yeniden ölçekleme ve en son çekiliş. Sıra kütüphaneden kütüphaneye değişebilir ve önemlidir. Örneğin sıcaklık top-p'den önce uygulanırsa, top-p'nin tuttuğu aday sayısı sıcaklığa göre değişir. Bunun sayısal örneği [Top-p örnekleme](./top-p-sampling) sayfasındadır.

::: warning Ayarların sırası her kütüphanede aynı değildir
İki farklı kütüphanede (ya da bir kütüphane ile bir API'de) aynı sıcaklık ve top-p değerlerini kullanmak, aynı davranışı garanti etmez. Ayarların uygulanma sırası ve varsayılan değerleri farklı olabilir. Bir sistemden diğerine geçerken çıktıları yeniden deneyin.
:::

## API'lerde örnekleme ayarları

Örnekleme ayarları, bir LLM'i API üzerinden kullanırken en çok karşılaşılan parametrelerdir. Ama Kasım 2026 itibarıyla sağlayıcılar arasında önemli farklar vardır:

| Sağlayıcı | Durum (Kasım 2026) |
| --- | --- |
| OpenAI, Chat Completions API | `temperature` 0 ile 2 arası, varsayılan 1. `top_p` 0 ile 1 arası, varsayılan 1. `top_k` parametresi yoktur. Belgeler ikisinden yalnızca birini değiştirmeyi önerir. |
| Google, Gemini API | `temperature` 0.0 ile 2.0 arası; `topP` ve `topK` de vardır. Varsayılanlar modele göre değişir. Gemini 3.6 Flash ve daha yeni modeller (Gemini 4 dahil) bu üç ayarı yok sayar. |
| Anthropic, Claude API | API sürümü `2026-10-21` ile `temperature`, `top_p` ve `top_k` kaldırıldı; gönderilirse 400 hatası döner. İstekler varsayılanlarla (sıcaklık 1.0) örneklenir. Eski sürümde de Claude 4.7 ve sonraki modeller yalnızca varsayılan değerleri kabul eder. |
| Hugging Face `transformers` (açık ağırlıklı modeller) | Örnekleme açılmazsa (`do_sample=False`) açgözlü kod çözme yapılır. Açılırsa, modelin kendi ayar dosyası bir şey söylemiyorsa sıcaklık 1.0, `top_k` 50, `top_p` 1.0 kullanılır. |

Tablodan çıkan sonuç şudur: en yeni kapalı ağırlıklı modellerin bir kısmında örnekleme ayarları artık kullanıcıya açık değildir. Anthropic'in belgeleri bu ayarların yerine davranışı istem (**prompt**) ile yönlendirmeyi önerir. Ayarlar ise kendi bilgisayarınızda ya da sunucunuzda çalıştırdığınız [açık ağırlıklı modellerde](./open-weight-models) ve ayarları hala kabul eden API'lerde önemini korur. Ayrıntılar ve her sağlayıcının belgesi [Sıcaklık](./temperature) sayfasındadır.

::: warning Bir parametrenin API'de olması, her modelde çalıştığı anlamına gelmez
OpenAI'ın API başvuru belgesi, parametre desteğinin modele göre değişebileceğini söyler. Gemini API ise yeni modellerde bu ayarları hata vermeden, sessizce yok sayar. Yani sıcaklığı değiştirip hiçbir fark görmüyorsanız, modeliniz o ayarı dikkate almıyor olabilir. Kullandığınız modelin belgesine bakın.
:::

## Pratik öneriler

Ayarların kendi sayfalarında ayrıntılı öneriler var. Burada yalnızca genel çerçeveyi verelim. Aşağıdaki değerler kesin kurallar değil, genel başlangıç noktalarıdır:

- **Tek doğru cevabı olan işler** (bir metinden tarih çıkarmak, sınıflandırma, kod yazmak): rastgeleliği düşük tutun. Düşük sıcaklık (0 ile 0.3 arası) ya da açgözlü kod çözme uygundur, çünkü burada çeşitlilik bir değer katmaz, yalnızca hata şansını artırır.
- **Genel sohbet, özet, açıklama:** sağlayıcının varsayılanları (çoğunlukla sıcaklık 1.0 civarı) genellikle iyi bir başlangıçtır.
- **Beyin fırtınası, öykü, slogan:** biraz daha yüksek sıcaklık (1.0 ile 1.3 arası) daha çeşitli fikirler verir. Çok yükseğe çıkmak tutarsızlığı artırır.
- **Tek ayarı değiştirin:** sıcaklık ve top-p'yi aynı anda değiştirirseniz hangisinin ne etki yaptığını ayırt edemezsiniz. OpenAI'ın belgeleri de ikisinden yalnızca birini değiştirmeyi önerir.
- **Tekrarlanabilirlik gerekiyorsa** tohumu sabitleyin, ama birebir aynı çıktının garanti olmadığını bilin.

::: danger Rastgele seçilen bir token, gerçek bir eyleme dönüşebilir
Örnekleme, olasılığı düşük bir seçeneğin de ara sıra seçilmesi demektir. LLM yalnızca metin üretiyorsa bunun bedeli tuhaf bir cümledir. Ama bir [yapay zeka ajanı](../03-fundamentals/intelligent-agents) modelin ürettiği bir komutu doğrudan çalıştırıyorsa, binde bir ihtimalle seçilen yanlış bir token bir dosyayı silebilir ya da yanlış bir isteği gönderebilir. Eylem üreten işlerde rastgeleliği düşük tutun, modelin çıktısını çalıştırmadan önce bir kuralla doğrulayın ve geri alınamayan eylemler için insan onayı isteyin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Örnekleme | Sampling | Bir token'ı olasılığıyla orantılı bir şansla rastgele seçmek. |
| Kod çözme | Decoding | Modelin olasılık listesinden token seçme kuralı. |
| Belirlenimci | Deterministic | Aynı girdiye her zaman aynı çıktıyı veren. |
| Rastgele | Stochastic | Çıktısı şansa bağlı olan, aynı girdiye farklı çıktılar verebilen. |
| Çıkarım | Inference | Eğitilmiş bir modeli çalıştırıp ondan çıktı almak. |
| Logit | Logit | Modelin bir token için verdiği ham puan. |
| Birikimli olasılık | Cumulative probability | Olasılıkların sırayla toplanmasıyla elde edilen değer. |
| Sözde rastgele sayı üreteci | Pseudo-random number generator | Bir tohumdan rastgele görünen ama belirli bir dizi üreten algoritma. |
| Tohum | Seed | Rastgele sayı üretecinin başlangıç değeri. |
| Tekrarlanabilirlik | Reproducibility | Aynı koşullarda aynı sonucun yeniden elde edilebilmesi. |
| Saf örnekleme | Pure sampling | Dağılımı hiç değiştirmeden örnekleme. |
| Kuyruk | Tail | Tek tek olasılığı çok düşük olan çok sayıdaki aday. |
| Metin yozlaşması | Text degeneration | Üretilen metnin tekrara düşmesi ya da tutarsızlaşması. |
| Kesmeli örnekleme | Truncation sampling | Bazı adayları atıp kalanlardan örnekleyen yöntemler (top-k, top-p, min-p). |
| Özbağlanımlı üretim | Autoregressive generation | Her token'ı öncekilere bakarak tek tek üretme döngüsü. |

## Özet

::: tip Özet
- Bir LLM her adımda bütün adaylar için bir olasılık listesi verir. Bu listeden token seçme kuralına kod çözme denir.
- Kod çözme ya belirlenimcidir (açgözlü, ışın araması) ya da rastgeledir (örnekleme).
- Örnekleme, 0 ile 1 arasındaki çizgiyi olasılıklar kadar parçaya bölüp rastgele bir sayının düştüğü parçayı seçmektir.
- Sözde rastgele sayı üreteci bir tohumdan başlar. Aynı tohum aynı çekilişleri verir, ama gerçek LLM sistemlerinde birebir aynı çıktı garanti değildir.
- Çok sayıda çekilişte her kelimenin sıklığı olasılığına yaklaşır. Olasılığı küçük kelimeler de er geç seçilir.
- En olası metni aramak tekrara ve sıkıcı metne yol açar; insan dili de en olası dil değildir. Saf örnekleme ise kuyruktan anlamsız token'lar çekebilir.
- Pratikte sıcaklık, top-k ve top-p gibi ayarlarla kuyruk kesilir ve kalan adaylardan örneklenir.
- Kasım 2026 itibarıyla bazı yeni kapalı modeller (Claude 4.7 ve sonrası, Gemini 3.6 Flash ve sonrası) bu ayarları kabul etmez ya da yok sayar; açık ağırlıklı modellerde ve OpenAI'ın Chat Completions API'sinde ayarlar hala kullanılır.
:::

## Kaynaklar

- [Holtzman ve ark. (2019): The Curious Case of Neural Text Degeneration (arXiv)](https://arxiv.org/abs/1904.09751)
- [Hugging Face blogu: How to generate text (Patrick von Platen, 2020)](https://huggingface.co/blog/how-to-generate)
- [Hugging Face Transformers belgeleri: Generation ve GenerationConfig](https://huggingface.co/docs/transformers/main_classes/text_generation)
- [OpenAI API başvurusu: Chat Completions](https://developers.openai.com/api/reference/resources/chat)
- [Claude API belgeleri: Migrating to API version 2026-10-21](https://platform.claude.com/docs/en/api/migration-2026-10-21)
- [Python belgeleri: random modülü](https://docs.python.org/3/library/random.html)
