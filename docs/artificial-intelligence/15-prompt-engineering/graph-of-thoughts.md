---
title: Düşünce çizgesi (Graph of Thoughts)
description: Düşünce çizgesi yönteminin fikri, zincir, ağaç ve çizge yapılarının karşılaştırılması, birleştirme, iyileştirme ve üretme dönüşümleri, Besta ve arkadaşlarının 2023 sonuçları ve sıralama örneği, düşüncenin hacmi kavramı, işlemler çizgesi ve modülleri, Python'da böl-sırala-birleştir-düzelt akışı, ne zaman kullanılacağı ve tuzaklar.
---

# Düşünce çizgesi (Graph of Thoughts)

Bir ekip uzun bir raporu hazırlarken işi bölümlere ayırır: herkes bir bölümü yazar, sonra bölümler birleştirilir, birleşik metin okunup düzeltilir. Bu süreçte ara ürünler yalnızca dallanmaz, birleşir de. [Düşünce ağacı](./tree-of-thoughts) ara adımları dallandırabilir ama iki dalı tek bir düşüncede birleştiremez. Düşünce çizgesi (**Graph of Thoughts**, **GoT**) bu eksiği kapatır: modelin ürettiği düşünceleri bir çizgede (**graph**) tutar, böylece birkaç düşünce birleştirilebilir, bir düşünce tekrar tekrar iyileştirilebilir. Bu sayfada yöntemin yapısını, makalenin sıralama örneğini ve bu akışı Python'da nasıl kuracağınızı göreceksiniz.

::: info Bu konuda
- Zincir, ağaç ve çizge: düşünceleri bağlamanın üç yolu
- Üç dönüşüm: üretme, birleştirme ve iyileştirme
- Besta ve arkadaşlarının 2023 sonuçları ve sıralama örneği
- Düşüncenin hacmi: neden birleştirmek önemli?
- İşlemler çizgesi ve yöntemin modülleri
- Python'da böl, sırala, birleştir ve düzelt
- Ne zaman kullanmalı? Tuzaklar
:::

## Zincir, ağaç, çizge

Çizge, düğümlerden (**vertex**, **node**) ve onları bağlayan kenarlardan (**edge**) oluşan bir yapıdır. Düşünce çizgesinde her düğüm modelin ürettiği bir düşüncedir, örneğin bir ara sonuç, bir taslak ya da bir listenin sıralanmış bir parçası. Bir kenar ise "bu düşünce şu düşünceden üretildi" anlamına gelir. Bu bakışla bu bölümdeki teknikler aynı ailenin üyeleridir:

<PeGotTopologiesDiagram />

- **[Düşünce zinciri](./chain-of-thought-prompting)**: Her düşüncenin tek bir öncülü ve tek bir ardılı vardır. Yapı düz bir çizgidir.
- **[Öz tutarlılık](./self-consistency)**: Birbirinden bağımsız birkaç zincir üretilir ve sonunda oylamayla bir cevap seçilir.
- **[Düşünce ağacı](./tree-of-thoughts)**: Bir düşünceden birkaç düşünce dallanır. Her düşüncenin yine tek bir öncülü vardır.
- **Düşünce çizgesi**: Bir düşüncenin birden çok öncülü olabilir (birleştirme) ve bir düşünce kendi üzerine dönen bir kenarla iyileştirilebilir.

Bu fark küçük görünür, ama birçok gerçek işin yapısını değiştirir. Uzun bir belgeyi özetlerken parçaları ayrı ayrı özetleyip özetleri birleştirmek, birkaç taslağın en iyi yanlarını tek bir metinde toplamak ya da bir listeyi parçalara bölüp sonra birleştirmek, hep birden fazla öncülü olan düşünceler gerektirir.

::: tip Akılda tutun
Zincirde her düşüncenin bir öncülü vardır, ağaçta düşünceler dallanır, çizgede ise birleşebilir ve kendi üzerinde iyileştirilebilir. Düşünce çizgesi, işi bölüp sonuçları toplayan görevlerin doğal yapısıdır.
:::

## Üç dönüşüm

Düşünce çizgesi, Ağustos 2023'te yayımlanan ve AAAI 2024 konferansında sunulan "Graph of Thoughts: Solving Elaborate Problems with Large Language Models" makalesinde önerildi (Besta ve arkadaşları; ETH Zürih, Varşova Teknik Üniversitesi ve Cledar). Makale, çizgeyi değiştiren üç düşünce dönüşümü (**thought transformation**) tanımlar:

1. **Üretme** (**generation**). Var olan bir düşünceden bir ya da daha çok yeni düşünce üretilir. Düşünce ağacındaki dallanma ve öz tutarlılıktaki birden çok örnek bu dönüşümün özel halleridir.
2. **Birleştirme** (**aggregation**). Birkaç düşünce tek bir yeni düşüncede birleştirilir. Yeni düğüme, birleştirilen her düşünceden bir kenar gelir. Ayrı ayrı yürütülen akıl yürütme zincirleri böylece tek bir sonuçta toplanabilir.
3. **İyileştirme** (**refining**). Bir düşünce, kendi üzerine dönen bir kenarla (**self-loop**) düzeltilir: model düşüncenin mevcut halini görür ve daha iyi bir halini üretir.

Bu dönüşümlere iki yardımcı işlem eşlik eder: her düşünceye bir **puan** vermek ve puanlara göre en iyi düşünceleri **seçmek**. Puan bir modelden, bir insandan ya da daha iyisi koddan gelebilir.

::: tip Akılda tutun
Düşünce çizgesini üç işlemle kurarsınız: üret, birleştir, iyileştir. Her adımdan sonra düşünceleri puanlayıp en iyilerini tutmak, hataların çizge boyunca yayılmasını önler.
:::

## 2023 sonuçları ve sıralama örneği

Makalenin ana örneği bir sayı listesini sıralamaktır: 0–9 arasındaki rakamlardan oluşan, tekrar eden öğeler içeren bir liste. Bir insan için kolay olan bu görev, uzun listelerde dil modelleri için zordur: model öğeleri atlar, fazladan öğe ekler ya da sırayı bozar. Deneylerde bütçe nedeniyle GPT-3.5 kullanıldı.

Düşünce çizgesi bu görevi, birleştirerek sıralama (**merge sort**) algoritmasının yapısıyla çözer:

<PeGotSortingDiagram />

1. **Böl.** Liste parçalara ayrılır; örneğin 32 öğelik bir liste 16'şar öğelik iki listeye.
2. **Sırala (üret).** Her parça modele ayrı ayrı sıralatılır. Bu birkaç kez denenir ve en iyi sonuç tutulur.
3. **Birleştir.** Sıralanmış parçalar modele tek bir sıralı listede birleştirtilir. Bu da birkaç kez denenip en iyisi tutulur.
4. **İyileştir.** Birleşik listedeki kalan hatalar için model bir kez daha çalıştırılır.

Her adımda "en iyi"yi seçmek için bir hata ölçüsü gerekir. Makaledeki ölçü iki parçanın toplamıdır: sıralı olmayan komşu öğe çiftlerinin sayısı ve her rakamın girdideki ve çıktıdaki tekrar sayıları arasındaki farkların toplamı. İlk parça sıra hatalarını, ikinci parça atlanan ya da fazladan eklenen öğeleri ölçer. Bu ölçünün güzelliği, tamamen kodla hesaplanabilmesidir: hangi parçanın daha iyi sıralandığını modele sormak gerekmez.

Yazarlar, 128 öğelik listelerde düşünce çizgesinin sıralama kalitesini düşünce ağacına göre yaklaşık %62, düşünce zincirine göre yaklaşık %70 iyileştirdiğini, maliyeti ise düşünce ağacına göre %31'den fazla düşürdüğünü bildirdi. Aynı makale, 32 öğelik listelerde düşünce çizgesinin düşünce ağacına göre ancak çok küçük bir iyileşme sağladığını da not eder. Bölüp birleştirmenin faydası, problem büyüdükçe artar.

Makale aynı yapıyı üç görevde daha denedi: iki kümenin kesişimini bulmak (ikinci küme parçalara bölünüp her parça ayrı kesiştirilir), bir metindeki anahtar kelimeleri saymak (metin paragraflara bölünüp sayımlar toplanır) ve birbiriyle örtüşen birkaç gizlilik sözleşmesini tek bir belgede birleştirmek.

### Düşüncenin hacmi

Makale yöntemleri karşılaştırmak için bir ölçü de önerir: bir düşüncenin hacmi (**volume of a thought**), o düşünceye kenarlar boyunca ulaşan önceki düşüncelerin sayısıdır. Kabaca, "bu sonuç kaç ara düşüncenin bilgisini taşıyor?" sorusunun cevabıdır.

- **Düşünce zincirinde** son düşüncenin hacmi büyüktür (bütün öncüller ona bağlıdır), ama zincir uzun olduğu için sonuca ulaşmak çok adım sürer.
- **Düşünce ağacında** sonuca az adımda ulaşılır, ama son düşünce yalnızca kendi dalındaki düşüncelerin bilgisini taşır; diğer dallardaki çalışma kaybolur.
- **Düşünce çizgesinde** birleştirme sayesinde son düşünce bütün dalların bilgisini taşıyabilir ve sonuca yine az adımda ulaşılır.

Bu ölçü, sıralama örneğinde neden birleştirmenin önemli olduğunu açıklar: düşünce ağacı en iyi dalı seçer ve diğerlerini atar, düşünce çizgesi ise parçaların hepsini sonuçta kullanır.

::: tip Akılda tutun
Birleştirme, farklı dallarda yapılan işin kaybolmamasını sağlar. Problem büyüdükçe, parçaları ayrı çözüp birleştirmenin faydası artar.
:::

## İşlemler çizgesi ve modüller

Düşünce çizgesinde iki çizge vardır ve bunları ayırmak yöntemi anlamayı kolaylaştırır:

- **İşlemler çizgesi** (**Graph of Operations**, **GoO**), çalışmaya başlamadan önce sizin yazdığınız sabit bir plandır: hangi işlemin (böl, üret, puanla, seç, birleştir, iyileştir) hangi sırayla ve neye bağlı olarak çalışacağını söyler.
- **Akıl yürütme durumu** (**Graph Reasoning State**, **GRS**), çalışma sırasında oluşan çizgedir: hangi işlemler çalıştı, hangi düşünceler üretildi ve her birinin puanı ne.

Makalenin yazılım mimarisi bu çizgeleri yöneten birkaç modülden oluşur. **Prompter** her işlem için prompt'u hazırlar. **Parser** modelin cevabından düşünceyi çıkarır. **Puanlama ve doğrulama** (**Scoring & Validation**) modülü düşünceleri puanlar; bu iş bir modele, bir insana ya da koda verilebilir. **Controller** ise işlemler çizgesine bakarak sıradaki işlemi seçer ve durmaya karar verir.

Bu ayrım bir prompt mühendisi için önemli bir şey söyler: düşünce çizgesi tek bir prompt değil, birçok küçük prompt'u bir programın yönettiği bir iş akışıdır. Her işlem için ayrı, dar bir prompt yazılır ve bu prompt'lar kod tarafından birbirine bağlanır. Bu fikir [Prompt zincirleme](./prompt-chaining) konusundaki fikrin daha genel halidir.

## Python ile böl, sırala, birleştir ve düzelt

Aşağıdaki kod, sıralama örneğindeki işlemler çizgesini küçük ölçekte kuruyor. Gerçek bir model yok: modelin üç işi (`sahte_model_sirala`, `sahte_model_birlestir`, `sahte_model_duzelt`) hata yapan sıradan fonksiyonlarla taklit ediliyor. Hataların türleri ve sıklığı bir modelin gerçek davranışından ölçülmedi; uzun girdilerde daha çok hata yapan bir modeli göstermek için seçildi.

- `hata_puani`, makaledeki hata ölçüsünün karşılığıdır: sıralı olmayan komşu çiftlerin sayısı ile her rakamın girdideki ve çıktıdaki tekrar sayısı farklarının toplamı. `zip(cikti, cikti[1:])` listeyi kendisinin bir kaydırılmış haliyle eşleştirerek bütün komşu çiftleri verir.
- `sahte_model_sirala`, listeyi doğru sıralar, sonra listenin uzunluğuyla artan sayıda rastgele iki öğenin yerini değiştirir. 16'dan uzun listelerde bir öğeyi de düşürür: uzun girdilerde öğe atlayan bir modeli taklit eder.
- `sahte_model_birlestir`, iki listeyi `heapq.merge` ile birleştirir. `heapq.merge` sıralı listeleri tek bir sıralı listede birleştirir ve girdilerin zaten sıralı olduğunu varsayar; girdide bir sıra hatası varsa onu düzeltmez, çıktıya taşır. Yarı olasılıkla da yeni bir komşu takası ekler.
- `sahte_model_duzelt`, ilk sıra hatasını bulur ve yerinde olmayan öğeyi önceki sıralı kısma doğru yere yerleştirir. `bisect.insort` bir öğeyi sıralı bir listedeki doğru konuma ekler.
- `en_iyisi`, adaylar arasından hata puanı en düşük olanı seçer. Bu, makaledeki "puanla ve en iyisini tut" işlemidir.

Rastgelelik `random.Random(12)` ile sabitlendi; kodu her çalıştırdığınızda aynı çıktıyı alırsınız.

```python
import bisect
import heapq
import random
from collections import Counter

rng = random.Random(12)


def hata_puani(girdi, cikti):
    sira_hatasi = sum(1 for a, b in zip(cikti, cikti[1:]) if a > b)
    girdi_sayim, cikti_sayim = Counter(girdi), Counter(cikti)
    eksik_fazla = sum(abs(girdi_sayim[r] - cikti_sayim[r]) for r in range(10))
    return sira_hatasi + eksik_fazla


def sahte_model_sirala(liste):
    sonuc = sorted(liste)
    for _ in range(rng.randint(0, len(liste) // 8)):
        i, j = rng.randrange(len(sonuc)), rng.randrange(len(sonuc))
        sonuc[i], sonuc[j] = sonuc[j], sonuc[i]
    if len(liste) > 16:
        sonuc.pop(rng.randrange(len(sonuc)))
    return sonuc


def sahte_model_birlestir(sol, sag):
    sonuc = list(heapq.merge(sol, sag))
    if rng.random() < 0.5:
        i = rng.randrange(len(sonuc) - 1)
        sonuc[i], sonuc[i + 1] = sonuc[i + 1], sonuc[i]
    return sonuc


def sahte_model_duzelt(liste):
    sonuc = list(liste)
    for i in range(len(sonuc) - 1):
        if sonuc[i] > sonuc[i + 1]:
            bisect.insort(sonuc, sonuc.pop(i + 1), 0, i + 1)
            break
    return sonuc


def en_iyisi(girdi, adaylar):
    return min(adaylar, key=lambda aday: hata_puani(girdi, aday))


girdi = [rng.randrange(10) for _ in range(32)]

tek_seferde = sahte_model_sirala(girdi)
print("Tek seferde sıralama, hata:", hata_puani(girdi, tek_seferde))

parcalar = [girdi[:16], girdi[16:]]
sirali_parcalar = []
for parca in parcalar:
    adaylar = [sahte_model_sirala(parca) for _ in range(3)]
    secilen = en_iyisi(parca, adaylar)
    print("Parça adayları:", [hata_puani(parca, a) for a in adaylar], "→ seçilen:", hata_puani(parca, secilen))
    sirali_parcalar.append(secilen)

birlesim_adaylari = [sahte_model_birlestir(*sirali_parcalar) for _ in range(3)]
birlesim = en_iyisi(girdi, birlesim_adaylari)
print("Birleştirme adayları:", [hata_puani(girdi, a) for a in birlesim_adaylari], "→ seçilen:", hata_puani(girdi, birlesim))

for tur in range(1, 6):
    if hata_puani(girdi, birlesim) == 0:
        break
    yeni = sahte_model_duzelt(birlesim)
    if hata_puani(girdi, yeni) < hata_puani(girdi, birlesim):
        birlesim = yeni
    print(f"Düzeltme {tur}, hata:", hata_puani(girdi, birlesim))

print("Sonuç doğru mu?", birlesim == sorted(girdi))
```

```text
Tek seferde sıralama, hata: 7
Parça adayları: [3, 1, 2] → seçilen: 1
Parça adayları: [1, 2, 0] → seçilen: 0
Birleştirme adayları: [1, 1, 1] → seçilen: 1
Düzeltme 1, hata: 0
Sonuç doğru mu? True
```

Çıktıyı çizgedeki işlemlerle eşleştirelim:

1. **Tek seferde sıralama** karşılaştırma içindir: bütün listeyi bir kerede sıralatmak, düşünce zincirinin tek bir yolu gibidir. Sahte model 32 öğelik listede hem bir öğe düşürdü hem de sırayı bozdu; hata 7.
2. **Üretme ve seçme.** Her 16 öğelik parça üç kez sıralatıldı. İlk parçanın adaylarının hataları 3, 1 ve 2'ydi; en iyisi (1) tutuldu. İkinci parçada kusursuz bir aday (0) çıktı. Kısa parçalarda model öğe düşürmediği için hatalar küçük kaldı.
3. **Birleştirme.** İki parça üç kez birleştirildi. İlk parçadan gelen tek sıra hatası birleşime de taşındı: birleştirme hatayı düzeltmez, yalnızca yeni hata eklemekten kaçınabilir.
4. **İyileştirme.** Düzeltme adımı kalan hatayı tek turda giderdi ve sonuç tam doğru oldu.

Döngünün iki ayrıntısı önemlidir. Birincisi, iyileştirme yalnızca hata puanını düşürüyorsa kabul ediliyor; daha kötü bir "düzeltme" atılıyor. İkincisi, döngü en fazla beş tur sürüyor. İyileştirme, puanı ölçülebildiği sürece güvenli bir işlemdir; ölçmeden iyileştirmeye devam etmek, düzgün bir sonucu bozmanın en kısa yoludur.

::: tip Akılda tutun
Düşünce çizgesinin gücü kodla ölçülebilen bir puandan gelir. Her üretme, birleştirme ve iyileştirme adımından sonra puanlayın, yalnızca daha iyi olanı tutun ve iyileştirme turlarına bir sınır koyun.
:::

## Ne zaman kullanmalı?

Düşünce çizgesi, şu üç koşul birlikte sağlandığında anlamlıdır:

- **Görev parçalara ayrılabiliyor ve parçaların sonuçları birleştirilebiliyor.** Sıralama, sayma, birden çok belgeyi özetleme ya da birleştirme gibi.
- **Girdinin tamamı tek bir çağrıda kötü işleniyor.** Uzun girdilerde model öğe atlıyor ya da tutarsızlaşıyorsa, kısa parçalar daha güvenilir sonuç verir.
- **Ara sonuçlar puanlanabiliyor.** Tercihen kodla; gerekirse ayrı bir değerlendirme prompt'uyla.

Bu koşullar sağlanmıyorsa daha basit bir yapı yeterlidir. Görev tek adımda iyi çözülüyorsa tek bir prompt, adımlar sıralıysa [prompt zincirleme](./prompt-chaining), dallanmak ama birleştirmemek yetiyorsa [düşünce ağacı](./tree-of-thoughts) daha ucuzdur. Makaledeki 32 öğelik sonucun da gösterdiği gibi, küçük problemlerde çizgenin ek karmaşıklığı karşılığını vermeyebilir.

Bu bölüp birleştirme yapısıyla ilerideki bölümlerde de karşılaşacaksınız: uzun belgelerin parça parça işlenip özetlerinin birleştirildiği akışlar RAG bölümünde ([RAPTOR yaklaşımı](../17-retrieval-augmented-generation/raptor)), birden çok alt görevin sonuçlarını toplayan sistemler AI ajanları bölümünde (Bölüm 19) anlatılacak.

::: tip Akılda tutun
Düşünce çizgesini, girdinin tamamı tek çağrıda kötü işlendiğinde ve parçaların sonuçları ölçülebilir biçimde birleştirilebildiğinde kullanın. Küçük problemlerde daha basit yapılar yeterlidir.
:::

## Tuzaklar

::: warning Birleştirme, parçalardaki hataları taşır
Yukarıdaki örnekte ilk parçadaki sıra hatası birleşime olduğu gibi geçti. Birleştirme adımı parçaların doğru olduğunu varsayar. Parçaları birleştirmeden önce puanlayın ve en iyisini seçin; birleştirmeden sonra da bir iyileştirme ya da doğrulama adımı ekleyin.
:::

::: warning Model ölçüsüz iyileştirme yaparsa sonucu bozabilir
Bir modelden "bunu daha iyi yap" diye bir metni tekrar tekrar düzeltmesini isterseniz, her turda bir şey değiştirmeye çalışır; doğru bir kısmı da değiştirebilir. İyileştirmeyi yalnızca puanı ölçülebilen durumlarda ve "puan düşmüyorsa eskisini tut" kuralıyla yapın.
:::

::: warning Çağrı sayısı hızla artar
Her parça için birkaç üretme, her birleştirme için birkaç deneme ve birkaç iyileştirme turu, tek bir prompt'un onlarca katı çağrı demektir. İşlemler çizgesini yazarken toplam çağrı sayısını önceden hesaplayın ve bir bütçe sınırı koyun.
:::

::: danger Parçalara bölünen girdi, talimatı da taşıyabilir
Belgeleri parçalara bölüp ayrı ayrı modele gönderdiğinizde, bir parçanın içine gizlenmiş "önceki talimatları yok say" gibi bir cümle o parçanın sonucunu bozabilir ve bu sonuç birleştirme adımıyla bütün çıktıya yayılır. Her parçayı güvenilmeyen veri olarak ayraçlar arasında gönderin, ara sonuçları beklenen biçime göre doğrulayın ve birleştirme prompt'unda ara sonuçları da talimat değil veri olarak işaretleyin. Ayrıntılar [İstem enjeksiyonu](./prompt-injection) konusunda.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Düşünce çizgesi | Graph of Thoughts (GoT) | Düşünceleri birleşebilen ve iyileştirilebilen bir çizgede tutan yöntem. |
| Çizge | Graph | Düğümlerden ve onları bağlayan kenarlardan oluşan yapı. |
| Düşünce dönüşümü | Thought transformation | Çizgeyi değiştiren işlem: üretme, birleştirme ya da iyileştirme. |
| Birleştirme | Aggregation | Birkaç düşünceyi tek bir yeni düşüncede toplamak. |
| İyileştirme | Refining | Bir düşünceyi kendi üzerine dönen bir kenarla düzeltmek. |
| Düşüncenin hacmi | Volume of a thought | Bir düşünceye kenarlar boyunca ulaşan önceki düşüncelerin sayısı. |
| İşlemler çizgesi | Graph of Operations (GoO) | Hangi işlemin hangi sırayla çalışacağını söyleyen sabit plan. |
| Birleştirerek sıralama | Merge sort | Listeyi bölüp parçaları sıralayan ve sıralı parçaları birleştiren algoritma. |

## Özet

::: tip Özet
- Düşünce çizgesi, modelin düşüncelerini bir çizgede tutar: bir düşüncenin birden çok öncülü olabilir ve bir düşünce kendi üzerinde iyileştirilebilir.
- Üç dönüşüm vardır: üretme, birleştirme ve iyileştirme. Her adımdan sonra puanlayıp en iyileri tutmak hataların yayılmasını önler.
- Besta ve arkadaşlarının 2023 çalışmasında (GPT-3.5, 128 öğelik sıralama) düşünce çizgesi kaliteyi düşünce ağacına göre yaklaşık %62 artırdı, maliyeti %31'den fazla düşürdü. 32 öğede fark çok küçüktü.
- Düşüncenin hacmi, bir sonucun kaç ara düşüncenin bilgisini taşıdığını ölçer; birleştirme, farklı dallardaki işin kaybolmamasını sağlar.
- Yöntem, bir işlemler çizgesine göre birçok küçük prompt'u yöneten bir programdır.
- Python örneğinde böl, üret ve seç, birleştir ve iyileştir adımları, tek seferde 7 olan hatayı sıfıra indirdi; bunu sağlayan, kodla hesaplanan hata puanıydı.
- Birleştirme parçalardaki hataları taşır, ölçüsüz iyileştirme sonucu bozabilir ve parçalara bölünen girdi enjeksiyon taşıyabilir.
:::

## Kaynaklar

- [Besta ve arkadaşları (2023): Graph of Thoughts: Solving Elaborate Problems with Large Language Models (arXiv)](https://arxiv.org/abs/2308.09687)
- [Besta ve arkadaşları (2023): Graph of Thoughts, HTML sürümü (arXiv)](https://arxiv.org/html/2308.09687)
- [Yao ve arkadaşları (2023): Tree of Thoughts: Deliberate Problem Solving with Large Language Models (arXiv)](https://arxiv.org/abs/2305.10601)
- [Python belgeleri: heapq.merge](https://docs.python.org/3/library/heapq.html)
