---
title: Seyrek gömme vektörleri (Sparse Embeddings)
description: Seyrek gömme vektörlerinin tanımı, TF-IDF'in standart kütüphaneyle adım adım hesaplanması, seyrek vektörleri indis ve ağırlık sözlükleri olarak saklamak, seyrek nokta çarpımı ve küçük bir arama, ters indeks fikri, SPLADE gibi öğrenilmiş seyrek modeller ve sözcük genişletme, tuzaklar.
---

# Seyrek gömme vektörleri (Sparse Embeddings)

Seyrek bir vektörün her boyutu bir sözcüğe aittir ve bir metinde geçmeyen sözcüklerin boyutları sıfırdır. Bu yüzden on binlerce boyutlu bir vektörün yalnızca birkaç sayısı doludur. Bu sayfada en bilinen seyrek temsil olan TF-IDF'i standart kütüphaneyle sıfırdan hesaplayacak, seyrek vektörleri sıfırları hiç yazmadan saklamayı ve karşılaştırmayı görecek, sonra da bir sinir ağının ürettiği öğrenilmiş seyrek vektörlerle tanışacaksınız.

::: info Bu konuda
- Seyrek vektör nedir, neden hala önemlidir?
- TF-IDF'i adım adım hesaplamak
- Sıfırları saklamamak: indis → ağırlık sözlükleri
- Seyrek nokta çarpımı ve küçük bir arama
- Ters indeks fikri
- Öğrenilmiş seyrek modeller: SPLADE ve sözcük genişletme
- Tuzaklar
:::

## Seyrek vektör nedir?

[Vektör temsilleri](./vector-representations) konusunda one-hot, sayım ve TF-IDF vektörlerini gördünüz. Üçünde de sözlükteki her sözcük bir boyuttur. Türkçe bir haber derleminde sözlük kolayca 100.000 sözcüğü geçer, ama tek bir haberde belki 200 farklı sözcük vardır. Vektörün 99.800 sayısı sıfırdır. Değerlerinin çoğu sıfır olan vektörlere seyrek (**sparse**) denir. Kısa ve dolu [yoğun vektörler](./dense-embeddings) ise bunun tersidir.

Seyrek vektörler, yoğun vektörlerden önce gelir ama eskimiş değildir. Üç güçlü yanları vardır:

- **Tam eşleşme.** "XK-4471" ürün kodunu arayan bir kullanıcıya, tam olarak bu kodu içeren belgeyi getirirler. Yoğun bir model bu kodu hiç görmemiş olabilir.
- **Açıklanabilirlik.** Bir belgenin neden üst sırada çıktığını, hangi sözcüğün ne kadar katkı verdiğine bakarak söyleyebilirsiniz.
- **Hızlı ve ucuz arama.** Ters indeks (**inverted index**) adı verilen yapı sayesinde milyonlarca belgede bile hızla aranabilirler. Bu yapı onlarca yıldır arama motorlarında kullanılır.

::: tip Akılda tutun
Seyrek vektörde her boyut bir sözcüktür ve değerlerin çoğu sıfırdır. Tam eşleşme, açıklanabilirlik ve hızlı arama gerektiren işlerde hala çok değerlidir.
:::

## TF-IDF'i adım adım hesaplamak

TF-IDF, her sözcüğe iki sayının çarpımı olan bir ağırlık verir:

```text
tf(s, belge) = sözcüğün belgedeki sayısı / belgedeki toplam sözcük sayısı
idf(s)       = ln(toplam belge sayısı / s sözcüğünü içeren belge sayısı)
tf-idf       = tf × idf
```

TF (**term frequency**, terim sıklığı) sözcüğün bu belgede ne kadar sık geçtiğini söyler. IDF (**inverse document frequency**, ters belge sıklığı) sözcüğün ne kadar nadir olduğunu söyler. Burada `ln` doğal logaritmadır: tabanı yaklaşık 2,718 olan `e` sayısıdır. `ln(1) = 0`, `ln(2) ≈ 0,693`, `ln(4) ≈ 1,386`'dır. Logaritmayı ilk kez görüyorsanız, "büyük oranları küçük ve düzgün artan sayılara çeviren bir fonksiyon" olarak düşünebilirsiniz: oran iki katına çıktığında logaritma yalnızca 0,693 artar. Hangi tabanı (10, 2 ya da e) seçtiğiniz yalnızca bütün ağırlıkları aynı oranda büyütür ya da küçültür, sıralamayı değiştirmez.

TF-IDF'in birçok çeşidi vardır; Wikipedia'daki tf-idf maddesi tf için ham sayı, oran ve logaritmik çeşitleri, idf için de "yumuşatılmış" çeşitleri listeler. Burada en basitini kullanıyoruz. Dört kısa müşteri mesajından oluşan bir derlemle başlayalım:

```python
import math
from collections import Counter

belgeler = {
    "b1": "kargo bugün geldi ve kutu sağlam geldi",
    "b2": "kargo gecikti ve iade istiyorum",
    "b3": "iade süresi on dört gün",
    "b4": "ürün kutusu ve faturası kayıp",
}
sozcukler = {kimlik: metin.split() for kimlik, metin in belgeler.items()}
N = len(belgeler)

belge_sikligi = Counter()
for liste in sozcukler.values():
    belge_sikligi.update(set(liste))

idf = {s: math.log(N / df) for s, df in belge_sikligi.items()}


def tfidf(liste):
    sayac = Counter(liste)
    return {s: (adet / len(liste)) * idf.get(s, 0.0) for s, adet in sayac.items()}


vektorler = {kimlik: tfidf(liste) for kimlik, liste in sozcukler.items()}

for s in ["ve", "kargo", "iade", "geldi", "fatura"]:
    print(f"{s:7} df={belge_sikligi[s]}  idf={idf.get(s, 0.0):.3f}")
print()
for s, w in sorted(vektorler["b1"].items(), key=lambda sw: -sw[1]):
    print(f"{s:7} {w:.3f}")
```

```text
ve      df=3  idf=0.288
kargo   df=2  idf=0.693
iade    df=2  idf=0.693
geldi   df=1  idf=1.386
fatura  df=0  idf=0.000

geldi   0.396
bugün   0.198
kutu    0.198
sağlam  0.198
kargo   0.099
ve      0.041
```

Kodu adım adım okuyalım:

- `sozcukler`, her belgeyi sözcük listesine böler. `N` belge sayısıdır: 4.
- `belge_sikligi` her sözcüğün **kaç belgede** geçtiğini sayar. `set(liste)` belgedeki tekrarları atar; böylece b1'de iki kez geçen "geldi" belge sıklığına bir kez sayılır. Bu sayıya df (**document frequency**) denir.
- `idf` sözlüğü her sözcük için `ln(N / df)` değerini tutar. "ve" dört belgenin üçünde geçtiği için `ln(4/3) ≈ 0,288` gibi düşük bir değer alır. Yalnızca bir belgede geçen "geldi" ise `ln(4/1) ≈ 1,386` alır.
- `tfidf`, bir sözcük listesindeki her sözcük için tf × idf hesaplar. b1'de 7 sözcük var ve "geldi" iki kez geçiyor: tf = 2/7 ≈ 0,286. Bunu 1,386 ile çarpınca 0,396 çıkar.

Sonuçta b1'in en ağır sözcüğü, belgeye özgü olan "geldi"dir; en hafifi ise her yerde geçen "ve"dir. TF-IDF, "bu belgeyi diğerlerinden ne ayırıyor?" sorusunu sayıya çevirir.

"fatura" satırına dikkat edin: df = 0. Derlemde "faturası" geçiyor, ama "fatura" geçmiyor. Basit `split()` Türkçe ekleri ayırmadığı için ikisi farklı sözcüklerdir.

<VecTfIdfDiagram />

::: warning Türkçede ekler TF-IDF'i bölebilir
"fatura", "faturası", "faturamı", "faturanın" basit bölmede dört ayrı boyuttur ve her birinin belge sıklığı ayrı sayılır. "fatura" diye arayan kullanıcı "faturası" geçen belgeyi bulamaz. Türkçe metinlerde seyrek vektör kurmadan önce sözcükleri bir kök bulucuyla (**stemmer**) köke indirin ya da alt sözcük birimlerine bölün. Tam metin arama motorlarının Türkçe dil çözümleyicileri bu işi yapar; bkz. [Tam metin araması](./full-text-search).
:::

::: tip Akılda tutun
TF-IDF, bir belgede sık ama derlemde nadir olan sözcüklere yüksek ağırlık verir. IDF, her belgede geçen sözcüklerin ağırlığını sıfıra yaklaştırır.
:::

## Sıfırları saklamamak: indis → ağırlık sözlükleri

Yukarıdaki derlemin sözlüğünde 17 farklı sözcük var. Her belgeyi 17 sayılık bir liste olarak yazabilirdik, ama sayıların çoğu sıfır olurdu. Gerçek bir derlemde sözlük 100.000 sözcüğü geçtiğinde bu israf çok büyür: her belge için 100.000 sayı saklayıp bunların 99.800'ünü sıfır yazmak gerekir.

Çözüm, yalnızca sıfır olmayan değerleri saklamaktır. Her sözcüğe bir numara (indis) verilir ve vektör `{indis: ağırlık}` biçiminde bir sözlük olur. Sözlükte olmayan her indisin değeri sıfır kabul edilir.

<VecSparseDictDiagram />

Aşağıdaki kod önceki örneğin devamıdır; `belge_sikligi`, `tfidf`, `vektorler` ve `belgeler` tanımlarını kullanır. İki bloğu tek bir dosyada art arda çalıştırın.

```python
sozluk = {s: i for i, s in enumerate(sorted(belge_sikligi))}
print(len(sozluk), "boyut")


def seyrek_yap(agirliklar):
    return {sozluk[s]: round(w, 3) for s, w in agirliklar.items() if s in sozluk and w > 0}


seyrek = {kimlik: seyrek_yap(v) for kimlik, v in vektorler.items()}
print("b2:", seyrek["b2"])


def nokta(a, b):
    if len(a) > len(b):
        a, b = b, a
    return sum(w * b[i] for i, w in a.items() if i in b)


def uzunluk(a):
    return math.sqrt(sum(w * w for w in a.values()))


sorgu = seyrek_yap(tfidf("kargo iade".split()))
print("sorgu:", sorgu)
for kimlik, v in seyrek.items():
    benzerlik = nokta(sorgu, v) / (uzunluk(sorgu) * uzunluk(v))
    print(kimlik, round(benzerlik, 3), belgeler[kimlik])

yogun_b2 = [0.0] * len(sozluk)
for i, w in seyrek["b2"].items():
    yogun_b2[i] = w
print(yogun_b2)
```

```text
17 boyut
b2: {8: 0.139, 3: 0.277, 15: 0.058, 6: 0.139, 7: 0.277}
sorgu: {8: 0.347, 6: 0.347}
b1 0.131 kargo bugün geldi ve kutu sağlam geldi
b2 0.445 kargo gecikti ve iade istiyorum
b3 0.172 iade süresi on dört gün
b4 0.0 ürün kutusu ve faturası kayıp
[0.0, 0.0, 0.0, 0.277, 0.0, 0.0, 0.139, 0.277, 0.139, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.058, 0.0]
```

Kodu parça parça okuyalım:

- `sozluk` her sözcüğe sabit bir indis verir. `enumerate` bir listeyi `(sıra, eleman)` çiftleri olarak dolaşır. 17 farklı sözcük olduğu için vektörlerin "tam" boyu 17'dir.
- `seyrek_yap` bir `{sözcük: ağırlık}` sözlüğünü `{indis: ağırlık}` sözlüğüne çevirir. Sıfır ağırlıkları ve sözlükte olmayan sözcükleri atar. b2 beş sözcükten oluştuğu için seyrek vektöründe beş giriş var.
- `nokta`, iki seyrek vektörün nokta çarpımını hesaplar. Sıfır olan bir değerle çarpım her zaman sıfır olduğu için, yalnızca **iki vektörde de bulunan** indisleri çarpmak yeterlidir. Fonksiyon önce küçük sözlüğü seçer ve onun girişlerinde dolaşır; böylece iş, 17 ya da 100.000 boyuta değil, küçük vektördeki giriş sayısına bağlı olur. Sorgunun iki girişi olduğu için her belgede en fazla iki çarpma yapılır.
- `uzunluk`, vektörün uzunluğunu (kareler toplamının karekökü) yine yalnızca dolu değerlerden hesaplar. Benzerlik, nokta çarpımının iki uzunluğun çarpımına bölünmesidir; bu kosinüs benzerliğidir ([Kosinüs benzerliği](./cosine-similarity)).
- Son kısım, karşılaştırma için b2'nin "tam" 17 sayılık halini kurar. 17 sayının 12'si sıfır.

Arama sonucu beklendiği gibi: hem "kargo" hem "iade" içeren b2 en üstte. Yalnızca birini içeren b1 ve b3 arkada. b3'ün b1'den yüksek çıkmasının nedeni, b3'ün daha kısa olması ve "iade"nin vektöründe daha büyük pay tutmasıdır. Hiçbirini içermeyen b4 sıfır aldı.

Vektör veritabanları seyrek vektörleri benzer biçimde saklar. Örneğin Qdrant belgeleri (2026) bir seyrek vektörü iki paralel liste olarak tarif eder: sıfır olmayan değerlerin indisleri ve değerleri. Ayrıntılar [Qdrant veritabanı](./qdrant) konusundadır.

::: tip Akılda tutun
Seyrek vektörü yalnızca sıfır olmayan değerleriyle, `{indis: ağırlık}` olarak saklayın. Nokta çarpımında yalnızca iki vektörde ortak olan indisleri çarpmak yeterlidir; iş, boyut sayısına değil dolu değer sayısına bağlıdır.
:::

## Ters indeks fikri

Yukarıdaki arama, sorguyu her belgeyle tek tek karşılaştırdı. Bir milyon belgede bu bir milyon karşılaştırma demektir. Oysa sorgudaki sözcüklerden hiçbirini içermeyen belgelerin puanı zaten sıfırdır; onlara hiç bakmamak gerekir.

Ters indeks bunu sağlar. Her sözcük için o sözcüğü içeren belgelerin listesi önceden hazırlanır:

```text
kargo → b1, b2
iade  → b2, b3
ve    → b1, b2, b4
```

"kargo iade" sorgusu geldiğinde yalnızca iki liste okunur ve yalnızca b1, b2, b3 puanlanır. b4'e hiç dokunulmaz. Bu yapı, tam metin arama motorlarının temelidir. Yoğun vektörlerde ise her boyut her belgede dolu olduğu için böyle bir kısayol yoktur. Ters indeksin kuruluşu ve BM25 gibi daha gelişmiş sıralama fonksiyonları [Seyrek getirme](./sparse-retrieval), [Tam metin araması](./full-text-search) ve [BM25 sıralama fonksiyonu](./bm25) konularında anlatılır.

## Öğrenilmiş seyrek modeller

TF-IDF'in en büyük zayıflığı, yalnızca metinde **yazılı olan** sözcükleri görmesidir. "Dizimde ağrı var" diye yazan birinin belgesi, "bacak eklem tedavisi" sorgusuyla hiç eşleşmez. Yoğun vektörler bu sorunu çözer ama seyrek vektörlerin hızını ve açıklanabilirliğini kaybeder.

Öğrenilmiş seyrek modeller (**learned sparse models**) iki dünyayı birleştirmeye çalışır: bir sinir ağı her metin için yine sözlük boyutunda, çoğu sıfır olan bir vektör üretir. Ama ağırlıkları sayarak değil, modelle bulur; ayrıca metinde geçmeyen ama ilgili olan sözcüklere de ağırlık verebilir. Buna sözcük genişletme (**term expansion**) denir.

Bu ailenin en bilinen örneklerinden biri, Formal, Piwowarski ve Clinchant'ın 2021'de SIGIR konferansında kısa makale olarak yayımladığı SPLADE'dir (**Sparse Lexical and Expansion Model**). Makaleye göre model şöyle çalışır:

1. Metin BERT'ten geçirilir. BERT'in maskeli dil modeli başlığı, her token konumu için sözlükteki **her** sözcüğe bir puan üretir. BERT'in sözlüğünde 30.522 token vardır. BERT'in bu başlığı [BERT mimarisi](../10-large-language-models/bert-architecture) konusunda anlatıldı.
2. Puanlar önce ReLU'dan geçer: negatif puanlar sıfıra çekilir. Sonra `log(1 + x)` ile "doyurulur": çok büyük puanların etkisi sınırlanır.
3. Her sözcüğün bütün token konumlarındaki puanları toplanır. Sonuç, 30.522 boyutlu tek bir vektördür.
4. Eğitimde bir düzenlileştirme (**regularization**) terimi, sıfır olmayan değerlerin sayısını cezalandırır. Böylece vektör seyrek kalır ve ters indeksle aranabilir. Makalede bunun için FLOPS adlı bir düzenleyici kullanılır.

<VecSpladeExpansionDiagram />

Makaledeki bir örnekte, "bow legs" (çarpık bacak) konulu bir belgenin vektöründe metinde geçmeyen "leg" (1,62), "arrow" (0,7) ve "exercise" (0,64) gibi sözcükler de ağırlık aldı. "legs" sözcüğünden tekil "leg" türedi; "arrow" (ok) ise büyük olasılıkla "bow" sözcüğünün "yay" anlamından geldi. İkinci örnek, genişletmenin her zaman isabetli olmadığını da gösteriyor.

Aşağıdaki kod bu fikri elle seçilmiş ağırlıklarla taklit ediyor. Gerçek ağırlıkları model üretir; burada yalnızca genişletmenin aramaya etkisini görmek istiyoruz:

```python
import math

belge_kelimeleri = {"dizimde": 1.2, "ağrı": 1.1, "var": 0.1}
belge_genisletilmis = {"dizimde": 1.2, "ağrı": 1.1, "var": 0.1,
                       "diz": 1.5, "bacak": 0.7, "eklem": 0.6, "tedavi": 0.4}
sorgu = {"bacak": 1.0, "eklem": 0.9, "tedavi": 0.8}


def nokta(a, b):
    if len(a) > len(b):
        a, b = b, a
    return sum(w * b[s] for s, w in a.items() if s in b)


def relu_log(x):
    return math.log(1 + max(0.0, x))


print("yalnızca belgedeki sözcükler:", nokta(sorgu, belge_kelimeleri))
print("genişletilmiş belge:", round(nokta(sorgu, belge_genisletilmis), 2))
print([round(relu_log(x), 2) for x in (-2.0, 0.0, 1.0, 5.0, 50.0)])
```

```text
yalnızca belgedeki sözcükler: 0
genişletilmiş belge: 1.56
[0.0, 0.0, 0.69, 1.79, 3.93]
```

İlk satırda belge yalnızca kendi sözcükleriyle temsil edildi; sorguyla ortak sözcük olmadığı için puan 0. İkinci satırda belgeye "diz", "bacak", "eklem", "tedavi" gibi genişletme sözcükleri eklendi ve aynı sorgu 1,56 puan aldı: 1,0 × 0,7 + 0,9 × 0,6 + 0,8 × 0,4. Belge, içinde yazmayan sözcüklerle bulunabilir hale geldi, ama vektör hala sözlüğe bağlı ve seyrek. "Bu belge neden geldi?" sorusuna "bacak ve eklem sözcükleri yüzünden" diye cevap verebilirsiniz.

Son satır, SPLADE'in "ReLU, sonra log(1 + x)" adımını gösteriyor. Negatif ve sıfır puanlar sıfır olur. 5'lik bir puan 1,79'a, 50'lik bir puan yalnızca 3,93'e iner: puan on kat artınca ağırlık iki kat bile artmıyor. Bu doyurma, tek bir sözcüğün bütün puanı ele geçirmesini önler.

::: warning Öğrenilmiş seyrek modeller de dile bağlıdır
SPLADE'in sözlüğü, temel aldığı modelin sözlüğüdür. İngilizce bir BERT'in sözlüğüyle eğitilmiş bir model, Türkçe sözcükleri anlamsız parçalara böler ve genişletme sözcüklerini de İngilizce üretir. Türkçe metinler için öğrenilmiş seyrek bir model seçecekseniz, modelin çok dilli ya da Türkçe bir sözlükle eğitildiğinden emin olun ve kendi sorgularınızla test edin.
:::

::: tip Akılda tutun
Öğrenilmiş seyrek modeller, ağırlıkları sayarak değil bir sinir ağıyla bulur ve metinde geçmeyen ilgili sözcüklere de ağırlık verebilir. Vektör yine sözlüğe bağlı ve seyrek kaldığı için ters indeksle aranabilir ve açıklanabilir.
:::

## Tuzaklar

::: warning Sözlük dışı sözcükler sessizce kaybolur
TF-IDF sözlüğü belgelerden kurulur. Sorguda sözlükte olmayan bir sözcük varsa (yukarıdaki `seyrek_yap` fonksiyonundaki `if s in sozluk` gibi), o sözcük sessizce atılır. Kullanıcı yalnızca yeni bir ürün adını aradığında boş bir vektör ve sıfır sonuç alır. Boş sorgu vektörlerini kaydedin ve kullanıcıya "sonuç yok" yerine yoğun bir aramaya geri düşmeyi düşünün.
:::

::: warning IDF değerleri derlem değiştikçe değişir
IDF, toplam belge sayısına ve her sözcüğün belge sıklığına bağlıdır. Derleme yeni belgeler eklendikçe bu sayılar değişir. Eski belgelerin vektörlerini eski IDF ile, yenilerini yeni IDF ile hesaplarsanız puanlar tutarsız olur. Ya IDF'i düzenli aralıklarla yeniden hesaplayıp bütün vektörleri güncelleyin ya da IDF'i sorgu anında hesaplayan bir arama motoru kullanın.
:::

::: danger Seyrek vektörler metni ele verir
Seyrek bir vektörde her boyut bir sözcüktür. Bir belgenin TF-IDF vektörünü gören biri, belgedeki sözcükleri ve sıklıklarını doğrudan okuyabilir. Gizli belgelerin seyrek vektörlerini, belgelerin kendisi kadar gizli tutun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Seyrek vektör | Sparse vector | Değerlerinin çoğu sıfır olan, boyutları sözcüklere bağlı vektör. |
| Terim sıklığı | Term frequency (TF) | Bir sözcüğün bir belgede ne kadar sık geçtiği. |
| Belge sıklığı | Document frequency (df) | Bir sözcüğün kaç belgede geçtiği. |
| Ters belge sıklığı | Inverse document frequency (IDF) | Nadir sözcüklere yüksek, yaygın sözcüklere düşük ağırlık veren çarpan. |
| Doğal logaritma | Natural logarithm (ln) | Tabanı e ≈ 2,718 olan logaritma. |
| Ters indeks | Inverted index | Her sözcükten o sözcüğü içeren belgelere giden arama yapısı. |
| Kök bulucu | Stemmer | Sözcükleri eklerinden ayırıp köke indiren araç. |
| Öğrenilmiş seyrek model | Learned sparse model | Seyrek vektörün ağırlıklarını bir sinir ağıyla üreten model. |
| Sözcük genişletme | Term expansion | Metinde geçmeyen ama ilgili sözcüklere de ağırlık vermek. |
| Düzenlileştirme | Regularization | Eğitimde modeli belli bir özelliğe (burada seyrekliğe) zorlayan ek terim. |

## Özet

::: tip Özet
- Seyrek vektörde her boyut bir sözcüktür ve değerlerin çoğu sıfırdır. Tam eşleşme, açıklanabilirlik ve hızlı arama sağlar.
- TF-IDF = tf × idf. Belgede sık, derlemde nadir sözcükler yüksek ağırlık alır; `ln(N/df)` her belgede geçen sözcükleri sıfıra yaklaştırır.
- Türkçede ekler aynı kökü farklı boyutlara böler; köke indirme ya da alt sözcük bölme gerekir.
- Seyrek vektörler `{indis: ağırlık}` sözlükleri olarak saklanır. Nokta çarpımı yalnızca ortak indisler üzerinden yapılır.
- Ters indeks, sorgudaki sözcükleri içermeyen belgelere hiç bakmadan arama yapar.
- SPLADE (2021) gibi öğrenilmiş seyrek modeller, BERT'in sözlüğü üzerinde seyrek vektörler üretir ve metinde geçmeyen ilgili sözcüklere de ağırlık verir.
:::

## Kaynaklar

- [Wikipedia: tf–idf](https://en.wikipedia.org/wiki/Tf%E2%80%93idf)
- [Formal, Piwowarski ve Clinchant (2021): SPLADE: Sparse Lexical and Expansion Model for First Stage Ranking (arXiv)](https://arxiv.org/abs/2107.05720)
- [Qdrant belgeleri: Vectors (seyrek vektörler)](https://qdrant.tech/documentation/concepts/vectors/)
- [Python belgeleri: collections.Counter](https://docs.python.org/3/library/collections.html#collections.Counter)
