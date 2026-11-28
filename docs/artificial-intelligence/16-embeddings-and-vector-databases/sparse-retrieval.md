---
title: Seyrek getirme (Sparse Retrieval)
description: Seyrek getirmenin tanımı, sözlük boyutunda vektörler ve ters indeksle verimli puanlama, Python'da ters indeks üzerinden seyrek arama ve işlem sayısı, TF-IDF ve BM25 gibi klasik ağırlıklar, sözcük uyuşmazlığı sorunu, öğrenilmiş seyrek modeller (DeepCT, docT5query, SPLADE), genişletme terimleri ve oyuncak bir SPLADE kodlayıcı, seyrek ile yoğun getirmenin karşılaştırması ve tuzaklar.
---

# Seyrek getirme (Sparse Retrieval)

Arama motorları onlarca yıldır aynı temel fikirle çalışır: sorgudaki sözcükleri içeren belgeleri bul, sonra bu sözcüklerin ne kadar önemli olduğuna göre sırala. Bu fikre seyrek getirme denir. Eski görünse de hala çok güçlüdür ve son yıllarda sinir ağlarıyla yeniden canlandı. Bu sayfada seyrek getirmenin neden bu kadar hızlı olduğunu, nerede yetersiz kaldığını ve öğrenilmiş seyrek modellerin bu eksiği nasıl kapattığını göreceksiniz.

::: info Bu konuda
- Seyrek getirme nedir, vektörü neden "seyrek"tir?
- Ters indeksle verimli puanlama ve işlem sayısı
- Klasik ağırlıklar: TF-IDF ve BM25
- Sözcük uyuşmazlığı sorunu
- Öğrenilmiş seyrek modeller: DeepCT, docT5query, SPLADE
- Python'da oyuncak bir SPLADE tarzı kodlayıcı
- Seyrek mi yoğun mu?
- Tuzaklar
:::

## Seyrek getirme nedir?

Bir belgeyi sözlükteki her terim için bir sayı tutan bir vektör olarak düşünün. Sözlükte 30.522 terim varsa vektörün 30.522 boyutu vardır; her boyut bir terime aittir ve o terimin belgedeki ağırlığını tutar. Kısa bir belgede bu terimlerin yalnızca birkaç düzinesi geçer, geri kalan on binlerce boyutun değeri sıfırdır. Çoğu değeri sıfır olan bu tür vektörlere seyrek vektör (**sparse vector**) denir. Seyrek vektörlerin kendisi, nasıl oluşturulduğu ve saklandığı [Seyrek gömme vektörleri](./sparse-embeddings) konusunda anlatılıyor; bu sayfa onları arama için nasıl kullanacağımıza odaklanıyor.

<VecSparseVectorDiagram />

Seyrek getirme (**sparse retrieval**), sorguyu ve belgeleri bu tür vektörlerle temsil eder ve puanı iki vektörün nokta çarpımı olarak hesaplar: karşılıklı sayıları çarpıp toplamak. Sıfırla çarpılan her şey sıfır olduğu için, puana yalnızca **hem sorguda hem belgede sıfırdan farklı olan** terimler katkı yapar. Yani puan, ortak terimlerin ağırlıklarından oluşur.

Yoğun vektörlerden farkı da buradadır. Yoğun bir vektörün boyutlarının tek tek anlamı yoktur ([Yoğun getirme](./dense-retrieval)); seyrek bir vektörün her boyutu okunabilir bir terimdir. Bir belgenin neden bulunduğunu, hangi terimlerin ne kadar katkı yaptığına bakarak açıklayabilirsiniz.

::: tip Akılda tutun
Seyrek vektörün her boyutu sözlükteki bir terimdir ve değerlerin neredeyse hepsi sıfırdır. Puana yalnızca sorgu ile belgenin ortak terimleri katkı yapar.
:::

## Ters indeksle verimli arama

Seyrek getirmenin asıl gücü hızındadır. Bunun anahtarı, belgeleri terimlere göre değil, terimleri belgelere göre düzenleyen bir yapıdır: ters indeks (**inverted index**). Ters indekste her terim için o terimi içeren belgelerin ve terimin o belgedeki ağırlığının listesi tutulur. Bir kitabın sonundaki dizin gibi: "kargo" terimine bakarsınız ve hangi sayfalarda geçtiğini görürsünüz. Ters indeksin nasıl kurulduğu [Tam metin araması](./full-text-search) konusunda ayrıntılı anlatılıyor.

Aşağıdaki kod beş belgelik bir koleksiyonun seyrek vektörlerinden ters indeks kuruyor ve bir sorguyu puanlıyor. Ağırlıklar elle yazıldı; gerçekte BM25 gibi bir formülden ya da bir modelden gelirler. Kod ayrıca kaç çarpma yapıldığını sayıyor.

```python
from collections import defaultdict

belgeler = {
    "b1": {"kargo": 1.2, "takip": 1.5, "sipariş": 0.6},
    "b2": {"kargo": 0.9, "ücret": 1.4, "sipariş": 0.5, "tutar": 1.1},
    "b3": {"iade": 1.8, "kargo": 0.7, "ücret": 0.8},
    "b4": {"şifre": 2.0, "giriş": 1.0},
    "b5": {"ödeme": 1.6, "kart": 1.3, "ücret": 0.6},
}

ters_indeks = defaultdict(list)
for kimlik, vektor in belgeler.items():
    for terim, agirlik in vektor.items():
        ters_indeks[terim].append((kimlik, agirlik))


def seyrek_ara(sorgu):
    puanlar = defaultdict(float)
    carpma = 0
    for terim, q_agirlik in sorgu.items():
        for kimlik, b_agirlik in ters_indeks.get(terim, []):
            puanlar[kimlik] += q_agirlik * b_agirlik
            carpma += 1
    sirali = sorted(puanlar.items(), key=lambda x: x[1], reverse=True)
    return [(k, round(p, 2)) for k, p in sirali], carpma


sorgu = {"kargo": 1.0, "ücret": 1.0}
sonuc, carpma = seyrek_ara(sorgu)
print("sonuç:", sonuc)
print("yapılan çarpma:", carpma)
print("dokunulmayan belgeler:", sorted(set(belgeler) - {k for k, _ in sonuc}))
print()

sozluk_boyutu = 30522
print("aynı sorgu, yoğun gösterimle:", len(belgeler) * sozluk_boyutu, "çarpma")
```

```text
sonuç: [('b2', 2.3), ('b3', 1.5), ('b1', 1.2), ('b5', 0.6)]
yapılan çarpma: 6
dokunulmayan belgeler: ['b4']

aynı sorgu, yoğun gösterimle: 152610 çarpma
```

Her belgenin vektörü bir sözlük (`dict`) olarak tutuluyor: yalnızca sıfırdan farklı terimler ve ağırlıkları. İlk döngü ters indeksi kuruyor; örneğin `ters_indeks["kargo"]` listesi `[("b1", 1.2), ("b2", 0.9), ("b3", 0.7)]` olur.

`seyrek_ara` fonksiyonu sorgunun her terimi için yalnızca o terimin listesini okur ve her belgenin puanına `sorgu ağırlığı × belge ağırlığı` ekler. Bu yönteme terim terim puanlama (**term-at-a-time**) denir. b2 için hesap şöyle: kargo `1,0 × 0,9 = 0,9`, ücret `1,0 × 1,4 = 1,4`, toplam 2,3.

Sayılar seyrek getirmenin neden hızlı olduğunu gösteriyor. Sorguda iki terim vardı, bu terimlerin listelerinde toplam 6 kayıt vardı ve yalnızca 6 çarpma yapıldı. b4 hiç okunmadı, çünkü sorgu terimlerinden hiçbirini içermiyor. Aynı vektörleri 30.522 boyutlu düz diziler olarak tutup her belgeyle tam nokta çarpımı alsaydık, 152.610 çarpma gerekirdi ve bunların neredeyse hepsi sıfırla çarpma olurdu.

Gerçek sistemlerde fark daha da büyüktür. Milyonlarca belgelik bir koleksiyonda tipik bir sorgu terimi belgelerin küçük bir kısmında geçer; arama yalnızca bu kısmı okur. Üstelik arama motorları, puanı belli bir eşiğin altında kalacağı kesin olan belgeleri hiç puanlamadan atlayan ek teknikler de kullanır. BEIR çalışmasında (2021) 1 milyon belgelik DBPedia koleksiyonunda BM25 sorgusu işlemcide yaklaşık 20 ms sürdü ve indeks 0,4 GB yer kapladı.

::: tip Akılda tutun
Ters indeks, puanlamayı yalnızca sorgu terimlerini içeren belgelerle sınırlar. Seyrek getirmenin hızı, sıfırların hiç okunmamasından gelir.
:::

## Klasik ağırlıklar: TF-IDF ve BM25

Seyrek getirmede asıl soru, her terimin ağırlığının nasıl belirleneceğidir. Klasik yöntemler bunu sayarak yapar:

- **Terim sıklığı (term frequency, TF):** Bir terim belgede ne kadar sık geçiyorsa, belge o konuyla o kadar ilgilidir.
- **Ters belge sıklığı (inverse document frequency, IDF):** Bir terim koleksiyondaki belgelerin ne kadar azında geçiyorsa, o kadar ayırt edicidir. "ve" her belgede geçer ve hiçbir şey anlatmaz; "iade" daha az belgede geçer ve çok şey anlatır.

TF-IDF bu ikisini çarpar. Bugün en yaygın klasik formül olan BM25 ise buna iki düzeltme ekler: terim sıklığının etkisini bir tavanla sınırlar ve uzun belgelerin avantajını azaltır. BM25'in formülü, parametreleri ve standart kütüphaneyle tam bir uygulaması [BM25 sıralama fonksiyonu](./bm25) konusunda. Bu yöntemlerin hepsinde ağırlıklar veriden sayılarak bulunur; hiçbir model eğitilmez.

## Sözcük uyuşmazlığı sorunu

Klasik seyrek getirmenin temel zayıflığı, yalnızca aynen yazılmış terimleri eşleştirebilmesidir. "araba kiralama" diye arayan bir kullanıcı, yalnızca "otomobil kiralama" yazan bir belgeyi bulamaz. Sorgudaki terimlerle belgedeki terimlerin farklı olmasına sözcük uyuşmazlığı (**vocabulary mismatch**) denir. SPLADE makalesi (2021) bu sorunu, sözcük torbası (**bag of words**) modellerinin "uzun süredir devam eden" sorunu olarak anar.

Bu sorunun iki klasik çözümü vardır. Sorgu genişletme (**query expansion**), sorguya eş anlamlılar ya da ilgili terimler ekler. Belge genişletme (**document expansion**), belgeye o belgeyi bulmak için kullanılabilecek terimleri ekler. Eskiden bu ekler el yapımı eş anlamlılar sözlüklerinden gelirdi. Öğrenilmiş seyrek modeller bu işi bir dil modeline yaptırır.

## Öğrenilmiş seyrek modeller

Öğrenilmiş seyrek modeller (**learned sparse retrieval**), çıktı olarak yine sözlük boyutunda seyrek bir vektör üretir, ama ağırlıkları saymak yerine bir sinir ağıyla tahmin eder. Böylece hem ters indeksin hızını hem de dil modelinin anlam bilgisini kullanmaya çalışırlar. BEIR çalışması (2021) birkaç erken örneği karşılaştırdı:

- **DeepCT ve SPARTA**, terim ağırlıklarını bir Transformer ile öğrenir. BEIR'e göre ikisi de eğitildikleri MS MARCO verisinde iyiydi, ama alan değişince neredeyse bütün veri kümelerinde BM25'in gerisinde kaldılar.
- **docT5query**, bir T5 modeliyle her belge için belgeyi bulabilecek olası sorgular üretir ve bunları belgeye ekler. Sonra sıradan BM25 kullanılır. BEIR'de 18 veri kümesinin 11'inde BM25'i geçti, kalanlarda yakın sonuç verdi.

Bugün en çok anılan öğrenilmiş seyrek model ailesi **SPLADE**'dir (Formal, Piwowarski ve Clinchant, SIGIR 2021; aynı ekibin SPLADE v2 makalesi Eylül 2021). Çalışma şekli şöyledir:

1. Metin, BERT gibi bir kodlayıcıdan geçer. BERT'in ön eğitimde kullandığı maskeli dil modeli başı (**MLM head**), her token konumu için sözlükteki **her** terime bir puan (logit) verir. Bu puan, "bu konumda şu terim de olabilirdi" bilgisini taşır; maskeli dil modeli [BERT mimarisi](../10-large-language-models/bert-architecture) konusunda anlatıldı. SPLADE makalesindeki sözlük boyutu 30.522'dir.
2. Her puan `log(1 + ReLU(puan))` ile dönüştürülür. ReLU, negatif sayıları sıfıra çeker; logaritma ise büyük değerlerin büyümesini yavaşlatır. Makale bu logaritmik doygunluğun hem tek terimlerin baskın olmasını önlediğini hem de vektörü seyrekleştirdiğini bildirir.
3. Token konumlarının puanları birleştirilir; ilk sürüm toplama, SPLADE v2 en büyük değeri alma (**max pooling**) kullanır.
4. Eğitim sırasında, sıfırdan farklı değer sayısını az tutmayı ödüllendiren bir düzenlileştirme (**regularization**) terimi eklenir. Böylece vektör, ters indekste verimli kullanılacak kadar seyrek kalır.

Sonuçta belgede hiç geçmeyen ama anlamca ilgili terimler de ağırlık alabilir. Buna genişletme (**expansion**) denir ve modelin adı da buradan gelir: SParse Lexical AnD Expansion.

<VecSparseExpansionDiagram />

Aşağıdaki kod bu fikri oyuncak bir ölçekte gösteriyor. Gerçek bir MLM başı yok; her belge token'ı için birkaç terime verilmiş **sahte logitleri** elle yazdık. Kod, SPLADE'in `log(1 + ReLU(x))` dönüşümünü ve en büyük değeri alma adımını uyguluyor.

```python
import math

sahte_logitler = {
    "araba":    {"araba": 3.1, "otomobil": 2.2, "araç": 1.9, "kiralama": 0.2, "ev": -1.5, "uçak": -0.4},
    "kiralama": {"kiralama": 2.8, "kira": 2.0, "fiyat": 0.9, "araç": 0.5, "satış": -0.7, "ev": 0.3},
    "fiyatları": {"fiyat": 2.5, "ücret": 1.6, "ucuz": 0.4, "araba": -0.2, "satış": 0.1},
}


def seyrek_kodla(tokenlar):
    vektor = {}
    for token in tokenlar:
        for terim, logit in sahte_logitler.get(token, {token: 1.0}).items():
            agirlik = math.log(1 + max(0.0, logit))
            if agirlik > 0:
                vektor[terim] = max(vektor.get(terim, 0.0), agirlik)
    return vektor


belge = seyrek_kodla(["araba", "kiralama", "fiyatları"])
for terim, agirlik in sorted(belge.items(), key=lambda x: -x[1]):
    print(f"{terim:9} {agirlik:.2f}")
print()

sorgu = {"otomobil": 1.0, "kira": 1.0}
puan = sum(a * belge.get(t, 0.0) for t, a in sorgu.items())
print("otomobil kira →", round(puan, 2))
```

```text
araba     1.41
kiralama  1.34
fiyat     1.25
otomobil  1.16
kira      1.10
araç      1.06
ücret     0.96
ucuz      0.34
ev        0.26
satış     0.10

otomobil kira → 2.26
```

`seyrek_kodla` her belge token'ı için o token'ın sahte logitlerini dolaşıyor. `max(0.0, logit)` ReLU'dur: "ev" için "araba" token'ının verdiği −1,5 gibi negatif puanlar sıfır olur ve `log(1 + 0) = 0` olduğu için vektöre girmez. Pozitif puanlar logaritmayla sıkıştırılır: 3,1'lik logit `log(4,1) ≈ 1,41` olur. Bir terim birden çok token'dan puan alırsa en büyüğü tutulur; "araç" hem "araba"dan (1,9) hem "kiralama"dan (0,5) puan alıyor ve `log(2,9) ≈ 1,06` kalıyor.

Sonuçta "Araba kiralama fiyatları" belgesinin vektöründe metinde hiç geçmeyen "otomobil", "kira", "araç" ve "ücret" terimleri de var. Bu yüzden "otomobil kira" sorgusu belgeyle `1,16 + 1,10 = 2,26` puanla eşleşiyor. BM25 aynı sorgu için sıfır verirdi. Vektör hala seyrek ve hala okunabilir: hangi terimin ne kadar katkı yaptığını görebiliyorsunuz. "ev" gibi düşük ağırlıklı gürültü terimleri de var; gerçek modellerde düzenlileştirme bu tür terimleri bastırmaya çalışır.

::: tip Akılda tutun
Öğrenilmiş seyrek modeller, ağırlıkları bir dil modeliyle tahmin eder ve belgeye metinde geçmeyen ilgili terimler ekler. Sonuç yine ters indekse yazılabilen, okunabilir bir seyrek vektördür.
:::

## Seyrek mi yoğun mu?

İki yaklaşım birbirinin eksiğini kapatır:

| Özellik | Klasik seyrek (BM25) | Öğrenilmiş seyrek (SPLADE) | Yoğun |
| --- | --- | --- | --- |
| Temsil | Sözlük boyutunda, sayılarla | Sözlük boyutunda, modelle | Birkaç yüz ya da bin boyut |
| İndeks | Ters indeks | Ters indeks | Vektör indeksi (ANN) |
| Eş anlamlılar | Yakalamaz | Kısmen (genişletme) | Yakalar |
| Nadir terimler, kodlar | Çok iyi | İyi | Zayıf olabilir |
| Açıklanabilirlik | Yüksek | Yüksek | Düşük |
| Eğitim gerekir mi? | Hayır | Evet | Evet |

Uygulamada sık seçilen yol, ikisini birlikte kullanmaktır: aynı sorgu hem seyrek hem yoğun aramadan geçer ve iki sonuç listesi birleştirilir. Bu yaklaşım [Hibrit arama](./hybrid-search), listeleri birleştirmenin en yaygın yolu ise [Karşılıklı sıra birleştirme](./reciprocal-rank-fusion) konusunda anlatılıyor.

::: warning İngilizce sözlükle eğitilmiş modeli Türkçede denemeden kullanmak
SPLADE'in sözlüğü, temel aldığı BERT modelinin sözlüğüdür. İngilizce bir sözlükte Türkçe sözcükler genellikle çok sayıda küçük parçaya bölünür ve bu parçaların ağırlıkları anlamlı olmayabilir. Ayrıca yayımlanmış modellerin çoğu İngilizce MS MARCO verisiyle eğitilmiştir. Türkçe bir koleksiyonda öğrenilmiş seyrek bir model kullanmadan önce, onu kendi verinizde BM25 ile karşılaştırın. Token'lara bölme [Tokenizasyon hattı](../10-large-language-models/tokenization-pipeline) konusunda.
:::

::: warning Lisansı kontrol edin
Bir modelin kodu ve ağırlıkları her zaman ticari kullanıma açık değildir. Örneğin NAVER'ın SPLADE deposu, Kasım 2026'da Creative Commons Attribution-NonCommercial-ShareAlike 4.0 (ticari olmayan kullanım) lisansıyla yayımlanıyordu. Bir modeli ürüne koymadan önce hem kodun hem ağırlıkların lisansını okuyun.
:::

::: warning Seyreklik, kendiliğinden gelmez
Öğrenilmiş seyrek bir model, düzenlileştirmesi zayıfsa belge başına yüzlerce terime ağırlık verebilir. O zaman ters indeksteki listeler uzar ve seyrek aramanın hız avantajı kaybolur. SPLADE deposu da modelleri, düzenlileştirme gücüne göre çok seyrekten çok genişletilmişe uzanan bir aile olarak tanımlar. Bir model seçerken yalnızca doğruluğa değil, belge ve sorgu başına ortalama sıfırdan farklı terim sayısına da bakın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Seyrek getirme | sparse retrieval | Sözlük boyutunda seyrek vektörlerle, ortak terimler üzerinden arama. |
| Seyrek vektör | sparse vector | Değerlerinin çoğu sıfır olan, her boyutu bir terime karşılık gelen vektör. |
| Ters indeks | inverted index | Her terim için o terimi içeren belgelerin listesini tutan yapı. |
| Terim terim puanlama | term-at-a-time | Sorgu terimlerinin listelerini sırayla okuyup puanları biriktirmek. |
| Sözcük uyuşmazlığı | vocabulary mismatch | Sorgu ile belgenin aynı anlamı farklı terimlerle anlatması. |
| Sorgu / belge genişletme | query / document expansion | Sorguya ya da belgeye ilgili terimler eklemek. |
| Öğrenilmiş seyrek getirme | learned sparse retrieval | Terim ağırlıklarını bir sinir ağıyla tahmin eden seyrek getirme. |
| Maskeli dil modeli başı | MLM head | Her konum için sözlükteki her terime puan veren katman. |
| Düzenlileştirme | regularization | Eğitimde istenen bir özelliği (burada seyrekliği) ödüllendiren ek terim. |

## Özet

::: tip Özet
- Seyrek getirme, sorguyu ve belgeleri sözlük boyutunda, çoğu değeri sıfır olan vektörlerle temsil eder; puana yalnızca ortak terimler katkı yapar.
- Ters indeks sayesinde arama yalnızca sorgu terimlerini içeren belgeleri okur. Örnekte 6 çarpma yetti; yoğun gösterimle 152.610 gerekirdi.
- Klasik ağırlıklar (TF-IDF, BM25) sayılarla bulunur ve eğitim gerektirmez. Asıl zayıflıkları sözcük uyuşmazlığıdır.
- Öğrenilmiş seyrek modeller ağırlıkları bir dil modeliyle tahmin eder. SPLADE (2021), MLM başının logitlerine `log(1 + ReLU(x))` uygular ve belgeye metinde geçmeyen ilgili terimler ekler.
- BEIR'de (2021) DeepCT ve SPARTA alan dışında BM25'in gerisinde kaldı; docT5query 18 veri kümesinin 11'inde BM25'i geçti.
- Seyrek ve yoğun getirme birbirini tamamlar; ikisi hibrit aramada birlikte kullanılır.
:::

## Kaynaklar

- [Formal, Piwowarski ve Clinchant (2021): SPLADE: Sparse Lexical and Expansion Model for First Stage Ranking (arXiv)](https://arxiv.org/abs/2107.05720)
- [Formal ve arkadaşları (2021): SPLADE v2: Sparse Lexical and Expansion Model for Information Retrieval (arXiv)](https://arxiv.org/abs/2109.10086)
- [NAVER: SPLADE deposu (GitHub)](https://github.com/naver/splade)
- [Thakur ve arkadaşları (2021): BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models (arXiv)](https://arxiv.org/abs/2104.08663)
