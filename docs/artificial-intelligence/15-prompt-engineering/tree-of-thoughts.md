---
title: Düşünce ağacı (Tree of Thoughts)
description: Düşünce ağacı yönteminin fikri ve dört bileşeni, Yao ve arkadaşlarının 2023 sonuçları (24 oyunu, mini bulmaca), klasik arama algoritmalarıyla ilişkisi, öneri ve değerlendirme prompt'ları, Python'da 24 oyununu ışın genişliğiyle aranan bir düşünce ağacıyla çözmek, maliyet, akıl yürüten modellerle ilişkisi ve tuzaklar.
---

# Düşünce ağacı (Tree of Thoughts)

Bir satranç oyuncusu hamlesini seçmeden önce birkaç aday hamleyi düşünür, her birinin birkaç hamle sonrasını tartar ve kötü görünenleri eler. [Düşünce zinciri](./chain-of-thought-prompting) ise tek bir yoldan, soldan sağa ilerler: ilk adım yanlışsa geri dönüş yoktur. Düşünce ağacı (**Tree of Thoughts**, **ToT**) bu iki yaklaşımı birleştirir: ara adımları bir ağaçta dallandırır, her dalı değerlendirir ve umut vaat edenleri izler. Bu sayfada yöntemin bileşenlerini, klasik arama algoritmalarıyla bağını ve küçük bir bulmacayı çözen bir Python simülasyonunu göreceksiniz.

::: info Bu konuda
- Düşünce zincirinin sınırı: erken hata, geri dönüş yok
- Düşünce ağacının dört bileşeni
- Yao ve arkadaşlarının 2023 sonuçları: 24 oyunu ve mini bulmaca
- Öneri ve değerlendirme prompt'ları nasıl yazılır?
- Python'da 24 oyunu: ışın genişliğinin etkisi
- Maliyet, akıl yürüten modeller ve ne zaman kullanmalı?
- Tuzaklar
:::

## Düşünce zincirinin sınırı

Bir dil modeli metni token token, soldan sağa üretir ve yazdığı bir şeyi geri alamaz. Düşünce zincirinde de durum aynıdır: model ilk adımda kötü bir seçim yaparsa, sonraki bütün adımlar o seçimin üzerine kurulur. Birçok problemde bu bir sorun değildir, çünkü her adımın doğru yolu bellidir. Ama bazı problemlerde ilk adımın iyi olup olmadığı ancak birkaç adım sonra anlaşılır: bir bulmaca, bir planlama sorusu, birkaç kısıtı aynı anda sağlaması gereken bir metin.

Düşünce ağacı makalesindeki 24 oyunu bunun iyi bir örneğidir. Size dört sayı verilir (örneğin 4, 9, 10, 13) ve dört işlemi kullanarak, her sayıyı tam bir kez kullanıp 24'e ulaşmanız istenir. Bir çözüm: (10 − 4) × (13 − 9) = 24. İlk adımda hangi iki sayıyı hangi işlemle birleştireceğiniz her şeyi belirler; yanlış bir ilk adımdan sonra kalan sayılarla 24'e ulaşmak imkansız olabilir. Yazarların hata analizine göre GPT-4 ile üretilen düşünce zinciri örneklerinin yaklaşık %60'ı, daha ilk adımı yazdıktan sonra görevi kaybetmişti.

::: tip Akılda tutun
Düşünce zinciri tek bir yoldan ilerler ve erken bir hatadan dönemez. İlk adımların iyi olup olmadığının ancak sonra anlaşıldığı problemlerde bu ciddi bir sınırdır.
:::

## Dört bileşen

Düşünce ağacı, Mayıs 2023'te yayımlanan ve NeurIPS 2023'te sunulan "Tree of Thoughts: Deliberate Problem Solving with Large Language Models" makalesinde önerildi (Yao ve arkadaşları, Princeton Üniversitesi ve Google DeepMind). Burada bir **düşünce** (**thought**), probleme doğru atılan tutarlı bir ara adımdır: 24 oyununda bir işlem satırı, bir bulmacada bir kelime, bir yazı görevinde bir paragraf planı. Yöntem dört soruya cevap vererek kurulur:

<PeTotComponentsDiagram />

1. **Düşünce ayrıştırma** (**thought decomposition**). Problemi hangi büyüklükte adımlara böleceksiniz? Adım, modelin birkaç farklı aday üretebileceği kadar küçük, ama değerlendirilebilecek kadar anlamlı olmalıdır. 24 oyununda her adım bir işlemdir: dört sayıdan üçe, üçten ikiye, ikiden bire inilir.
2. **Düşünce üretici** (**thought generator**). Her durumda bir sonraki adım için adaylar üretilir. Ya aynı CoT prompt'undan birkaç örnek alınır ya da modelden tek seferde birkaç farklı aday "önermesi" istenir. İkincisi, adayların birbirini tekrar etmemesi gereken dar problemlerde daha iyi çalışır.
3. **Durum değerlendirici** (**state evaluator**). Her ara durumun hedefe ne kadar yakın olduğu tahmin edilir. Makalede bu işi de model yapar: ya her durumu ayrı ayrı puanlar ya da birkaç durumu karşılaştırıp en iyisine oy verir.
4. **Arama algoritması** (**search algorithm**). Hangi dalların açılacağına ve hangilerinin bırakılacağına karar verilir. Makalede iki klasik algoritma kullanıldı: genişlik öncelikli arama ve derinlik öncelikli arama.

Bu dört bileşenden ikisi tanıdık olmalı. Arama algoritmaları 3. bölümde anlatıldı: [Genişlik öncelikli arama](../03-fundamentals/breadth-first-search) bir ağacı katman katman açar, [Derinlik öncelikli arama](../03-fundamentals/depth-first-search) bir dalı sonuna kadar izleyip gerekirse geri döner. Durum değerlendirici ise [Sezgisel arama](../03-fundamentals/heuristic-search) konusundaki sezgisel fonksiyonun (**heuristic**) karşılığıdır: bir durumun hedefe ne kadar yakın olduğunu tahmin eden bir fonksiyon. Düşünce ağacındaki yenilik, hem adayları üreten hem de onları puanlayan fonksiyonun bir dil modeli olmasıdır.

::: tip Akılda tutun
Düşünce ağacı, klasik bir arama algoritmasıdır; durumları üreten ve sezgisel puanı veren fonksiyonlar bir dil modeline yaptırılır. Yöntemi kurmak, dört soruya cevap vermektir: adım ne, adaylar nasıl üretilecek, nasıl puanlanacak, hangi sırayla aranacak.
:::

## 2023 sonuçları: Yao ve arkadaşları

Makaledeki ana deneyler GPT-4 ile yapıldı. 24 oyunu için 4nums.com sitesinden alınan ve insanların çözme süresine göre sıralanmış 1.362 oyundan, görece zor olan 901–1.000 numaralı 100 oyun kullanıldı. Yöntem genişlik öncelikli aramaydı: her adımda en iyi `b` durum tutuluyor, üç adımda bire iniliyordu. `b`, ışın genişliği (**beam width**) adını alır; aramada her katmanda kaç dalın yaşatılacağını belirler.

| Yöntem | Başarı oranı |
| --- | --- |
| Girdi-çıktı prompt'u (doğrudan cevap) | %7,3 |
| Düşünce zinciri | %4,0 |
| Düşünce zinciri ve öz tutarlılık (100 örnek) | %9,0 |
| Girdi-çıktı, 100 denemenin en iyisi | %33 |
| Düşünce zinciri, 100 denemenin en iyisi | %49 |
| Düşünce ağacı, `b = 1` | %45 |
| Düşünce ağacı, `b = 5` | %74 |

"100 denemenin en iyisi" satırları, 100 cevaptan herhangi biri doğruysa başarılı sayılan, yani gerçekte uygulanamayacak kadar iyimser bir üst sınırdır. Düşünce ağacı tek bir aramayla bu sınırları da geçti. [Öz tutarlılık](./self-consistency) ise burada çok az fayda sağladı. Bunun makul bir açıklaması yukarıdaki hata analizidir: zincirlerin çoğu daha ilk adımda yolu kaybediyorsa, oylamaya doğru cevaba varan yeterince zincir girmez. Işın genişliğini 1'den 5'e çıkarmak başarıyı %45'ten %74'e taşıdı.

Makaledeki ikinci arama örneği 5×5'lik mini çapraz bulmacalardı. Burada derinlik öncelikli arama kullanıldı: en umut vaat eden ipucu önce dolduruluyor, durum çıkmaza girince geri dönülüyordu. 20 bulmacada düşünce zinciri yalnızca %1 oyun çözerken düşünce ağacı 20 bulmacanın 4'ünü (%20) tamamen çözdü ve kelimelerin %60'ını doğru buldu. Geri dönüşü kapatınca kelime başarısı %20'ye düştü; geri dönmek yöntemin asıl gücüydü.

## Öneri ve değerlendirme prompt'ları

Düşünce ağacında model iki farklı işte, iki farklı prompt'la çalışır. Aşağıdaki prompt'lar makaledeki yaklaşımı Türkçe ve kısaltılmış olarak gösterir; birebir çeviri değildir.

**Öneri prompt'u** bir durumdan olası sonraki adımları ister:

```text
Elindeki sayılar: 1 5 7 9
Bu sayılardan ikisini seçip dört işlemden biriyle birleştirerek olası sonraki adımları yaz.
Her satıra bir adım yaz ve kalan sayıları parantez içinde göster.
Örnek: 5 + 7 = 12 (kalan: 1 9 12)
```

**Değerlendirme prompt'u** bir ara durumun 24'e ulaşıp ulaşamayacağını tahmin ettirir. Makalede model her durumu "kesin" (**sure**), "belki" (**maybe**) ya da "imkansız" (**impossible**) diye etiketledi ve bu değerlendirme birkaç kez örneklenip birleştirildi:

```text
Elindeki sayılar: 4 6 9
Bu sayılarla 24'e ulaşılabilir mi? Birkaç deneme yap.
Sonunda yalnızca şu üç sözcükten birini yaz: kesin, belki, imkansız
```

Değerlendiricinin mükemmel olması gerekmez. Makaleye göre amaç, birkaç adımlık ileri bakışla doğrulanabilen umutlu durumları öne çıkarmak ve sağduyuyla imkansız olduğu anlaşılan durumları elemektir. Bir durumu "belki" diye yaşatmak, iyi bir dalı yanlışlıkla atmaktan daha ucuzdur.

::: tip Akılda tutun
Düşünce ağacında üretmek ve değerlendirmek ayrı işlerdir ve ayrı prompt'larla yapılır. Değerlendirme prompt'unun cevabını kodla okunabilecek birkaç sabit sözcükle sınırlayın.
:::

## Python ile 24 oyunu

Aşağıdaki kod, 24 oyununu bir düşünce ağacıyla çözen bir simülasyondur. Gerçek bir model yok; modelin iki işini iki sıradan fonksiyon taklit ediyor:

- `dusunce_uret`, bir durumdan gidilebilecek bütün sonraki durumları üretir: her sayı çiftini her işlemle birleştirir. Gerçek bir modelin öneri prompt'u bunların yalnızca bir kısmını önerirdi.
- `degerlendir`, makaledeki "kesin / belki / imkansız" değerlendirmesinin kusurlu bir taklididir. Tek sayı kaldığında o sayının 24 olup olmadığına, iki sayı kaldığında bunların bir işlemle 24 edip etmediğine bakar; bu ikisi kesin bilgidir. Üç sayı kaldığında ise yalnızca toplama ve çarpmayla kısa bir ileri bakış yapar (0,9 puan), bulamazsa 24'ü bölen bir sayı var mı diye bakan kaba bir sezgi kullanır (0,5 ya da 0,1). Bir modelin "sezgisel" değerlendirmesi de bunun gibi bazen yanılır.

`dusunce_agaci`, [genişlik öncelikli arama](../03-fundamentals/breadth-first-search) ile çalışır, ama her katmanda yalnızca en yüksek puanlı `genislik` kadar durumu tutar. Puanı 0 olan, yani kesin olarak imkansız durumlar budanır. Bölme işleminde kesirli sonuçlar çıkabileceği için sayılar `fractions.Fraction` ile tutuluyor; `Fraction(1, 2)` tam olarak 1/2'dir, ondalık yuvarlama hatası yoktur. `itertools.combinations(range(4), 2)` dört konumdan seçilebilecek bütün ikili konum çiftlerini verir.

```python
from fractions import Fraction
from itertools import combinations


def yaz(x):
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"


def iki_sayi(a, b, islemler="+-*/"):
    sonuclar = {}
    if "+" in islemler:
        sonuclar[a + b] = f"{yaz(a)} + {yaz(b)}"
    if "*" in islemler:
        sonuclar[a * b] = f"{yaz(a)} * {yaz(b)}"
    if "-" in islemler:
        sonuclar[a - b] = f"{yaz(a)} - {yaz(b)}"
        sonuclar[b - a] = f"{yaz(b)} - {yaz(a)}"
    if "/" in islemler:
        if b != 0:
            sonuclar[a / b] = f"{yaz(a)} / {yaz(b)}"
        if a != 0:
            sonuclar[b / a] = f"{yaz(b)} / {yaz(a)}"
    return sonuclar


def dusunce_uret(durum):
    sayilar, adimlar = durum
    for i, j in combinations(range(len(sayilar)), 2):
        kalan = [sayilar[k] for k in range(len(sayilar)) if k not in (i, j)]
        for sonuc, metin in iki_sayi(sayilar[i], sayilar[j]).items():
            yield tuple(sorted(kalan + [sonuc])), adimlar + [f"{metin} = {yaz(sonuc)}"]


def degerlendir(durum):
    sayilar, _ = durum
    if len(sayilar) == 1:
        return 1.0 if sayilar[0] == 24 else 0.0
    if len(sayilar) == 2:
        return 1.0 if 24 in iki_sayi(*sayilar) else 0.0
    for i, j in combinations(range(3), 2):
        ucuncu = [sayilar[k] for k in range(3) if k not in (i, j)][0]
        for ara in iki_sayi(sayilar[i], sayilar[j], "+*"):
            if 24 in iki_sayi(ara, ucuncu, "+*"):
                return 0.9
    if any(x.denominator == 1 and x > 0 and 24 % x.numerator == 0 for x in sayilar):
        return 0.5
    return 0.1


def dusunce_agaci(sayilar, genislik):
    sinir = [(tuple(sorted(Fraction(x) for x in sayilar)), [])]
    degerlendirme = 0
    for _ in range(3):
        adaylar = {}
        for durum in sinir:
            for yeni in dusunce_uret(durum):
                adaylar.setdefault(yeni[0], yeni)
        puanli = []
        for durum in adaylar.values():
            degerlendirme += 1
            puanli.append((degerlendir(durum), durum))
        puanli.sort(key=lambda p: p[0], reverse=True)
        sinir = [durum for puan, durum in puanli[:genislik] if puan > 0]
    for son_sayilar, adimlar in sinir:
        if son_sayilar == (24,):
            return adimlar, degerlendirme
    return None, degerlendirme


for genislik in (1, 2, 5, 1000):
    cozum, maliyet = dusunce_agaci([1, 5, 7, 9], genislik)
    print(f"b={genislik:<4} değerlendirme={maliyet:<4} çözüm={cozum}")
```

```text
b=1    değerlendirme=49   çözüm=None
b=2    değerlendirme=67   çözüm=None
b=5    değerlendirme=115  çözüm=['7 - 1 = 6', '9 - 5 = 4', '4 * 6 = 24']
b=1000 değerlendirme=326  çözüm=['7 - 1 = 6', '9 - 5 = 4', '4 * 6 = 24']
```

Kodun önemli noktaları:

- **Durum**, kalan sayılar ve o ana kadar yazılmış adımlardan oluşan bir çifttir. Kalan sayılar sıralanarak saklanır, böylece aynı sayılara farklı sıralarla varan durumlar `adaylar` sözlüğünde tek bir kayıt olur (`setdefault` ilk geleni tutar). Bu, aynı düşüncenin iki kez değerlendirilmesini önler.
- **Her katmanda** sınırdaki bütün durumlar açılır, bütün yeni adaylar puanlanır, puana göre sıralanır ve en iyi `genislik` kadarı bir sonraki katmana geçer.
- **`degerlendirme` sayacı** modelin değerlendirme prompt'unun kaç kez çağrılacağını gösterir. Gerçek bir sistemde maliyet budur.

Sonuçları okuyalım. 1, 5, 7, 9 ile ilk adımda 31 farklı aday durum çıkıyor. Kaba sezgi bunların hiçbirine 0,9 veremiyor ve çoğuna aynı puanı (0,5) veriyor. `b = 1` olunca arama eşit puanlılar arasından ilkini, `1 + 5 = 6` adımını seçiyor; kalan 6, 7, 9 ile 24'e ulaşmak mümkün değil ve arama boş dönüyor. `b = 2` de yetmiyor. `b = 5` ile doğru dal, `7 - 1 = 6`, sınırda kalabiliyor ve sonraki katmanlarda kesin değerlendirmeler onu çözüme taşıyor. `b = 1000`, yani budamasız tam bir genişlik öncelikli arama da aynı çözümü buluyor, ama değerlendirici 115 yerine 326 kez çağrılıyor.

Makaledeki tablonun gösterdiği denge bu küçük örnekte de görülüyor: ışın genişliği arttıkça kusurlu bir değerlendiricinin hatalarından kurtulma şansı artar, ama maliyet de artar. Değerlendirici ne kadar iyiyse, o kadar dar bir ışın yeter.

<PeTotTreeDiagram />

::: tip Akılda tutun
Işın genişliği, değerlendiricinin hatalarına karşı bir sigortadır. Değerlendirici iyi ayırt edemiyorsa ışını genişletin; ayırt edebiliyorsa dar ışınla aynı sonucu daha ucuza alırsınız.
:::

## Maliyet ve ne zaman kullanmalı?

Düşünce ağacı pahalıdır. Makalede 24 oyununda soru başına maliyet düşünce ağacıyla yaklaşık 5.500 üretilen ve 1.400 prompt token'ı (yaklaşık 0,74 dolar), "100 CoT denemesinin en iyisi" ile yaklaşık 6.700 üretilen ve 2.200 prompt token'ı (yaklaşık 0,47 dolar) olarak verildi. Yani düşünce ağacı en iyimser CoT üst sınırından bile pahalıydı, ama çok daha başarılıydı (%74'e %49). Basit bir soruda ise yöntem, tek bir CoT çağrısının onlarca katına mal olur.

Bu yüzden düşünce ağacını şu koşullar birlikte sağlandığında düşünün:

- **Problemin adımları açıkça ayrılabiliyor.** Her adımda birkaç aday üretmek anlamlı.
- **Ara durumlar değerlendirilebiliyor.** Ya bir model ya da daha iyisi kod, bir ara durumun umutlu olup olmadığını söyleyebiliyor.
- **Erken hatalar pahalı.** Düşünce zinciri ve öz tutarlılık denenmiş ve yetmemiş.

Sık gözden kaçan bir nokta: 24 oyunu gibi kurallı bir problemde, bu sayfadaki simülasyon zaten bir çözücüdür. Bütün durumları kodla üretip değerlendirebiliyorsanız, dil modeline hiç gerek yoktur. Düşünce ağacı, adımların ya da değerlendirmenin doğal dil gerektirdiği problemlerde (bir yazı planı, bir tasarım seçeneği, kuralları tam yazılamayan bir bulmaca) anlamlıdır.

### Akıl yürüten modeller ve düşünce ağacı

2024'ten bu yana yaygınlaşan [akıl yürüten modeller](../10-large-language-models/reasoning-models), tek bir uzun düşünce bölümü içinde farklı yolları deneyip yanlış görünenden geri dönebilir. Bu, düşünce ağacının dışarıdan kodla kurduğu aramanın bir kısmını modelin içine taşır. Bu modellerle önce tek bir çağrıyı, gerekirse daha yüksek bir düşünme ayarıyla deneyin. Dışarıdan bir arama kurmak, modelin tek başına çözemediği, ama ara durumlarının kodla ya da ayrı bir değerlendirmeyle denetlenebildiği problemlerde hala değerlidir.

::: tip Akılda tutun
Düşünce ağacını, ara durumları değerlendirilebilen ve erken hataların pahalı olduğu problemlere saklayın. Problem tamamen kurallıysa bir çözücü yazın; değilse önce tek bir akıl yürüten model çağrısını deneyin.
:::

## Tuzaklar

::: warning Değerlendirici de bir modeldir ve yanılır
Model kendi ürettiği düşünceleri değerlendirirken iyimser olabilir ya da umutlu bir dalı "imkansız" diye eleyebilir. Değerlendirme prompt'unu ayrı bir test kümesiyle ölçün: kesin olarak çözülebilen ve çözülemeyen ara durumlarda doğru etiketi ne sıklıkla veriyor? Mümkünse son adımları (örneğin "iki sayı 24 ediyor mu?") modele değil koda değerlendirtin.
:::

::: warning Maliyet katlanarak büyür
Her katmanda `b` durum, her durumdan `k` aday ve `d` katman varsa, kabaca `b × k × d` değerlendirme çağrısı yapılır; budama olmasa sayı katlanarak büyürdü. Aramaya mutlaka bir çağrı ya da token sınırı koyun ve sınır aşıldığında en iyi kısmi sonucu döndürün.
:::

::: danger Dallar arasında yan etkili eylem çalıştırmayın
Düşünce ağacında birçok dal deneme olarak açılır ve çoğu atılır. Bir dal e-posta göndermek ya da bir kaydı değiştirmek gibi bir eylem içeriyorsa, atılan dallar da bu eylemi çalıştırmış olur. Arama sırasında yalnızca okuma yapan, yan etkisi olmayan işlemlere izin verin; seçilen yolun eylemlerini arama bittikten sonra ve onay alarak çalıştırın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Düşünce ağacı | Tree of Thoughts (ToT) | Ara adımları ağaçta dallandırıp değerlendirerek arama yapmak. |
| Düşünce | Thought | Probleme doğru atılan tutarlı bir ara adım. |
| Düşünce üretici | Thought generator | Bir durumdan sonraki adım adaylarını üreten parça. |
| Durum değerlendirici | State evaluator | Bir ara durumun hedefe ne kadar yakın olduğunu tahmin eden parça. |
| Işın genişliği | Beam width | Aramada her katmanda yaşatılan en iyi durum sayısı. |
| Budama | Pruning | Umutsuz dalları aramadan çıkarmak. |
| Geri dönme | Backtracking | Çıkmaza giren bir daldan önceki bir duruma dönmek. |
| Sezgisel fonksiyon | Heuristic | Bir durumun hedefe uzaklığını tahmin eden fonksiyon. |

## Özet

::: tip Özet
- Düşünce zinciri tek bir yoldan ilerler; 24 oyununda GPT-4'ün CoT örneklerinin yaklaşık %60'ı daha ilk adımda başarısız oldu.
- Düşünce ağacı dört bileşenle kurulur: düşünce ayrıştırma, düşünce üretici, durum değerlendirici ve arama algoritması. Üretici ve değerlendirici bir dil modelidir.
- Yao ve arkadaşlarının 2023 çalışmasında 24 oyununda başarı CoT ile %4,0, CoT ve öz tutarlılıkla %9,0, düşünce ağacıyla (`b = 5`) %74 oldu.
- Yöntem klasik genişlik ya da derinlik öncelikli aramadır; değerlendirici, sezgisel aramadaki tahmin fonksiyonunun yerini alır.
- Işın genişliği kusurlu değerlendiriciye karşı bir sigortadır: Python simülasyonunda `b = 1` ve `b = 2` başarısız oldu, `b = 5` çözümü buldu.
- Yöntem pahalıdır. Kurallı problemlerde bir çözücü yazın; diğerlerinde önce tek bir akıl yürüten model çağrısını deneyin.
- Değerlendiriciyi ayrıca ölçün, aramaya bir maliyet sınırı koyun ve deneme dallarında yan etkili eylem çalıştırmayın.
:::

## Kaynaklar

- [Yao ve arkadaşları (2023): Tree of Thoughts: Deliberate Problem Solving with Large Language Models (arXiv)](https://arxiv.org/abs/2305.10601)
- [Yao ve arkadaşları (2023): Tree of Thoughts, HTML sürümü (arXiv)](https://arxiv.org/html/2305.10601)
- [Wang ve arkadaşları (2022): Self-Consistency Improves Chain of Thought Reasoning in Language Models (arXiv)](https://arxiv.org/abs/2203.11171)
- [Python belgeleri: fractions](https://docs.python.org/3/library/fractions.html)
