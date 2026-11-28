---
title: Token gömme vektörleri (Token Embeddings)
description: Bir LLM'in gömme tablosu ve token kimliklerini vektöre çevirmesi, tabloda bakma ile one-hot çarpımının aynı şey olması, tablonun eğitimle nasıl öğrenildiği, aynı token'a her bağlamda aynı vektörün verilmesi, konum bilgisi, bağlama duyarlı vektörler ve token vektörlerinin tek başına neden iyi cümle vektörü olmadığı.
---

# Token gömme vektörleri (Token Embeddings)

Bir dil modelinin içinde metin, en başta token gömme vektörlerine dönüşür. Tokenizer metni token kimliklerine böler, gömme tablosu da her kimliği bir sayı listesine çevirir. Modelin bütün hesabı bu listelerle başlar. Bu sayfada gömme tablosunun nasıl çalıştığını, neyi bildiğini ve neyi bilmediğini göreceksiniz. Sayfanın sonunda, token vektörlerinin ortalamasını almanın neden iyi bir cümle vektörü vermediği açıklanıyor.

::: info Bu konuda
- Token kimliğinden vektöre: gömme tablosu
- Bakma ile one-hot çarpımı aynı şeydir
- Tablo nasıl öğrenilir?
- Aynı token, her yerde aynı vektör
- Konum bilgisi
- Token vektörlerinden bağlama duyarlı vektörlere
- Token vektörleri neden iyi bir cümle vektörü değildir?
:::

## Token kimliğinden vektöre: gömme tablosu

[Tokenizasyon hattı](../10-large-language-models/tokenization-pipeline) konusunda metnin token kimliklerine nasıl dönüştüğünü görmüştünüz. "evlerimizden" sözcüğü, tokenizer'a göre `ev`, `ler`, `imiz`, `den` gibi parçalara bölünebilir ve her parçanın sözlükte bir sıra numarası vardır.

Model bu numaralarla doğrudan hesap yapamaz: 512 numaralı token'ın 511 numaralıya "yakın" olması hiçbir şey ifade etmez, numaralar yalnızca birer etikettir. Bu yüzden her numara, gömme tablosu (**embedding table**) adı verilen büyük bir tablodan bir vektöre çevrilir. Tablonun sözlükteki her token için bir satırı ve her satırda modelin [gizli boyutu](../10-large-language-models/hidden-dimensions) kadar sayısı vardır. Bu satırlara token gömme vektörü (**token embedding**) denir.

<VecEmbeddingTableDiagram />

Tablonun boyu her zaman "sözlük boyutu × gizli boyut" kadardır. [Model mimarisi](../10-large-language-models/model-architecture) konusunda gördüğünüz gibi Llama 3 8B'de bu 128.256 × 4.096, yani yaklaşık 525 milyon sayıdır. Bu sayıların her biri modelin bir parametresidir; [Model parametreleri](../10-large-language-models/model-parameters) konusu, küçük modellerde gömme tablosunun toplam parametrelerin büyük bir kısmını tutabildiğini gösteriyor.

Aşağıdaki kod oyuncak bir gömme tablosu kurar ve "evlerimizden" sözcüğünün parçalarını vektörlere çevirir. Sayılar rastgeledir, çünkü bu tablo eğitilmedi:

```python
import random

sozluk = ["<bas>", "ev", "ler", "imiz", "den", "okul", "a", "yüz", "lira"]
kimlik = {parca: i for i, parca in enumerate(sozluk)}
rng = random.Random(7)
BOYUT = 4
tablo = [[round(rng.uniform(-1, 1), 2) for _ in range(BOYUT)] for _ in sozluk]


def bak(i):
    return tablo[i]


def one_hot_carp(i):
    one_hot = [1 if j == i else 0 for j in range(len(sozluk))]
    return [round(sum(one_hot[j] * tablo[j][k] for j in range(len(sozluk))), 2)
            for k in range(BOYUT)]


parcalar = ["ev", "ler", "imiz", "den"]
kimlikler = [kimlik[p] for p in parcalar]
print("kimlikler:", kimlikler)
for p, i in zip(parcalar, kimlikler):
    print(f"{p:5} {bak(i)}")
print(bak(1) == one_hot_carp(1))
print(len(sozluk) * BOYUT, "parametre")
```

```text
kimlikler: [1, 2, 3, 4]
ev    [0.07, -0.27, -0.88, 0.01]
ler   [-0.93, -0.13, -0.86, -0.82]
imiz  [-0.15, 0.65, -0.75, -0.55]
den   [0.25, 0.9, 0.15, -0.21]
True
36 parametre
```

Kodu adım adım okuyalım:

- `sozluk` dokuz parçalık bir oyuncak sözlüktür; `kimlik` her parçayı sıra numarasına bağlar. Gerçek tokenizer'ların sözlükleri on binlerce, yüz binlerce parçadır.
- `random.Random(7)` sabit tohumlu (**seed**) bir rastgele sayı üretecidir. Tohum aynı kaldıkça her çalıştırmada aynı sayılar çıkar; bu yüzden çıktıyı burada gösterebiliyoruz.
- `tablo` 9 satır ve 4 sütundan oluşur. `bak(i)` yalnızca `i` numaralı satırı döndürür. Hesap yoktur, bakma vardır.
- Son satır tablonun parametre sayısını verir: 9 × 4 = 36.

::: tip Akılda tutun
Gömme tablosu, her token kimliğini bir vektöre çeviren "sözlük boyutu × gizli boyut" büyüklüğünde bir tablodur. Bir token'ın vektörünü bulmak, tablonun o satırına bakmaktır.
:::

## Bakma ile one-hot çarpımı aynı şeydir

Koddaki `one_hot_carp` fonksiyonu aynı satırı başka bir yoldan bulur. Önce token'ın one-hot vektörünü kurar: kendi yerinde 1, başka her yerde 0 ([Vektör temsilleri](./vector-representations)). Sonra bu vektörü tabloyla çarpar: her sütun için, one-hot vektörün sayılarıyla o sütunun sayılarını karşılıklı çarpıp toplar. One-hot vektörde yalnızca bir tane 1 olduğu için, bu toplamlardan yalnızca o satırın sayıları sağ kalır. Çıktıdaki `True`, iki yolun aynı sonucu verdiğini gösteriyor.

Bu eşitlik, gömme tablosunu bir sinir ağı katmanı olarak düşünmeyi sağlar: tablo, one-hot girdiyi gizli boyuta indiren bir doğrusal katmandır. Ama milyonlarca sıfırla çarpmak boşa iş olduğu için, gerçek kütüphaneler çarpma yapmaz, doğrudan satıra bakar. Örneğin PyTorch belgeleri (2.15 sürümü, 2026) `nn.Embedding` katmanını "sabit bir sözlük ve boyut için gömme vektörlerini saklayan basit bir bakma tablosu" olarak tanımlar. Tablonun iki ayarı vardır: satır sayısı (`num_embeddings`, sözlük boyutu) ve her vektörün uzunluğu (`embedding_dim`).

Bu bakış bir şeyi daha açıklar: gömme tablosu, [Vektör temsilleri](./vector-representations) konusundaki one-hot kodlamanın yerine geçen öğrenilmiş temsildir. One-hot vektörler sözlük boyutunda ve birbirine eşit uzaklıktaydı; gömme tablosu onları kısa ve anlam taşıyabilen yoğun vektörlere çevirir.

## Tablo nasıl öğrenilir?

Eğitimin başında tablo, yukarıdaki gibi rastgele sayılarla doldurulur. PyTorch'un `nn.Embedding` katmanı da başlangıç değerlerini, ortalaması 0 ve varyansı 1 olan normal dağılımdan rastgele çeker. Model her eğitim adımında bir metnin sonraki token'ını tahmin etmeye çalışır ([Sonraki token tahmini](../10-large-language-models/next-token-prediction)). Tahmin yanlışsa, hatayı azaltmak için bütün parametreler küçük adımlarla güncellenir. Bu güncellemeden tablonun satırları da payını alır: o adımda metinde geçen token'ların satırları, tahmini iyileştirecek yönde biraz kaydırılır.

Milyarlarca adımın sonunda benzer bağlamlarda kullanılan token'ların satırları birbirine yaklaşır. "kedi" ve "köpek" sık sık benzer sözcüklerin yanında geçtiği için, satırları da benzer sayılara doğru itilir. Tabloya kimse "bunlar hayvan" diye bir bilgi yazmaz; yakınlık, tahmin görevinin bir yan ürünü olarak ortaya çıkar.

Bu sürecin bir sonucu da şudur: eğitimde çok seyrek görülen bir token'ın satırı az güncellenir ve rastgele başlangıç değerlerine yakın kalabilir. Bu tür satırlar anlamlı bir konum taşımaz.

::: warning Gömme tablosunu bir arama dizini sanmak
LLM'in gömme tablosu, sözcüklerin "anlam sözlüğü" gibi görünebilir ve satırları alıp aralarındaki benzerliğe bakmak cazip gelir. Ama bu satırlar, modelin sonraki token'ı tahmin etmesine yardım etmek için öğrenildi, benzerlik araması için değil. Üstelik alt sözcük parçalarıdır: "imiz" ya da "den" satırının tek başına bir anlamı yoktur. Arama ve benzerlik için bu iş için eğitilmiş bir gömme modeli kullanın ([Gömme modelleri](./embedding-models)).
:::

## Aynı token, her yerde aynı vektör

Gömme tablosu bağlamı bilmez. Bir token hangi cümlede geçerse geçsin, tablodan aynı satır gelir. Türkçede "yüz" bir sayı (yüz lira), bir organ (yüzünü yıka) ya da bir eylem (denizde yüz) olabilir. Gömme tablosunda üçü de aynı satırdır.

```python
import random

sozluk = ["önce", "ödeme", "sonra", "kargo", "yüz", "lira", "ünü", "yıka"]
rng = random.Random(3)
tablo = {parca: [round(rng.uniform(-1, 1), 2) for _ in range(4)] for parca in sozluk}


def ortalama(parcalar):
    vektorler = [tablo[p] for p in parcalar]
    return [round(sum(sutun) / len(vektorler), 3) for sutun in zip(*vektorler)]


a = ortalama(["önce", "ödeme", "sonra", "kargo"])
b = ortalama(["önce", "kargo", "sonra", "ödeme"])
print(a)
print(b)
print(a == b)

para = ["yüz", "lira"]
yuz = ["yüz", "ünü", "yıka"]
print(tablo[para[0]], tablo[yuz[0]])
```

```text
[-0.02, -0.34, 0.01, 0.03]
[-0.02, -0.34, 0.01, 0.03]
True
[0.27, 0.74, 0.05, 0.48] [0.27, 0.74, 0.05, 0.48]
```

Bu kez tabloyu bir sözlük olarak kurduk: her parça doğrudan kendi vektörüne bağlı. Kodun iki parçası iki ayrı sorunu gösteriyor:

- `ortalama`, bir parça listesinin vektörlerini sütun sütun toplayıp parça sayısına böler. `zip(*vektorler)` vektörleri sütunlara çevirir: bütün vektörlerin birinci sayıları bir grup, ikinci sayıları bir grup olur. "önce ödeme sonra kargo" ile "önce kargo sonra ödeme" aynı parçalardan oluştuğu için ortalamaları birebir aynı çıktı. Toplama sırası önemsizdir; ortalama sözcük sırasını tamamen siler.
- Son satır, "yüz lira" ve "yüzünü yıka" cümlelerindeki "yüz" parçasının tablodan aynı vektörü aldığını gösteriyor. Tablo, iki anlamı ayırt etmenin hiçbir yoluna sahip değildir.

<VecStaticVsContextualDiagram />

::: tip Akılda tutun
Gömme tablosu bağlam bilmez: bir token'a her cümlede aynı vektörü verir. Çok anlamlı sözcüklerin anlamları ve sözcük sırası bu vektörlerde yoktur.
:::

## Konum bilgisi

Sıra bilgisi modele ayrıca verilir. [Model mimarisi](../10-large-language-models/model-architecture) konusunda anlatıldığı gibi, GPT-2 gibi eski modellerde her konumun da öğrenilmiş bir vektörü vardır ve bu vektör token vektörüne eklenir. Llama 3 gibi yeni modellerin çoğu ise RoPE adlı bir yöntemle konumu dikkat hesabının içinde, vektörleri döndürerek verir.

Konum vektörleri eklenince, aynı token farklı konumlarda farklı girdi vektörleri alır. Ama bu, ortalama sorununu tek başına çözmez:

```python
import random

rng = random.Random(3)
tablo = {p: [round(rng.uniform(-1, 1), 2) for _ in range(4)] for p in ["önce", "ödeme", "sonra", "kargo"]}
konum_tablosu = [[round(rng.uniform(-1, 1), 2) for _ in range(4)] for _ in range(8)]


def girdi_vektorleri(parcalar):
    return [[t + k for t, k in zip(tablo[p], konum_tablosu[i])] for i, p in enumerate(parcalar)]


def ortalama(vektorler):
    return [round(sum(sutun) / len(vektorler), 2) for sutun in zip(*vektorler)]


a = girdi_vektorleri(["önce", "ödeme", "sonra", "kargo"])
b = girdi_vektorleri(["önce", "kargo", "sonra", "ödeme"])
print(a[1] == b[3])
print(ortalama(a))
print(ortalama(b))
```

```text
False
[0.14, -0.42, 0.44, 0.39]
[0.14, -0.42, 0.44, 0.39]
```

`konum_tablosu` sekiz konum için birer vektör tutar. `girdi_vektorleri`, her parçanın token vektörüne kendi konumunun vektörünü ekler. İlk satırdaki `False`, "ödeme" parçasının 1. konumda ve 3. konumda farklı girdi vektörleri aldığını gösteriyor: konum bilgisi artık vektörlerde var.

Ama ortalamalar yine aynı. Nedeni basit bir toplama kuralı: ortalama, token vektörlerinin ortalaması ile konum vektörlerinin ortalamasının toplamıdır. İki cümlede de aynı dört token ve aynı dört konum kullanıldığı için iki ortalama da değişmez. Konum bilgisi ancak dikkat katmanlarında, token'lar birbirine bakarken işe yarar. Girdi vektörlerinin ortalaması bu bilgiyi yine siler.

## Token vektörlerinden bağlama duyarlı vektörlere

Gömme tablosundan çıkan vektörler, modelin ilk durağıdır. Ardından gelen Transformer katmanlarında her token diğer token'lara bakar ve vektörü bağlama göre değişir. Son katmandan çıkan vektörlere bağlama duyarlı gömme vektörü (**contextual embedding**) denir. "yüz lira" cümlesindeki "yüz"ün son katman vektörü "lira"dan, "yüzünü yıka" cümlesindekinin vektörü "yıka"dan bilgi alır ve iki vektör artık farklıdır. BERT'in bu özelliği [BERT mimarisi](../10-large-language-models/bert-architecture) konusunda anlatıldı.

| | Token gömme vektörü | Bağlama duyarlı vektör |
| --- | --- | --- |
| Nereden gelir? | Gömme tablosundan, tek bir bakmayla | Son Transformer katmanından |
| Bağlamı bilir mi? | Hayır, her cümlede aynı | Evet, cümleye göre değişir |
| Sırayı bilir mi? | Hayır (konum ayrıca eklenir) | Evet, dikkat katmanları sayesinde |
| Hesap maliyeti | Neredeyse sıfır | Bütün modeli çalıştırmak gerekir |

## Token vektörleri neden iyi bir cümle vektörü değildir?

Bir cümleyi tek bir vektörle temsil etmenin en kolay yolu, token vektörlerinin ortalamasını almak gibi görünür. Gömme tablosunun satırları için bu çoğu zaman kötü bir fikirdir. Yukarıdaki örnekler nedenlerin ikisini gösterdi, ikisi de cümlenin anlamına doğrudan dokunur:

1. **Sıra kaybolur.** "önce ödeme sonra kargo" ile "önce kargo sonra ödeme" aynı vektörü alır. Konum vektörleri eklense bile ortalama sırayı siler.
2. **Çok anlamlılık çözülmez.** "yüz" parçası her cümlede aynı katkıyı yapar.
3. **Alt sözcük parçaları anlamı dağıtır.** "evlerimizden" dört parçaya bölündüğünde, "ler", "imiz", "den" gibi her yerde geçen ek parçaları ortalamada kök kadar ağırlık alır.
4. **Eğitim hedefi farklıdır.** Tablo, sonraki token'ı tahmin etmek için öğrenildi. "Anlamca benzer cümlelerin vektörleri yakın olsun" diye bir hedefle eğitilmedi.

Son katmanın bağlama duyarlı vektörlerini ortalamak ilk iki sorunu büyük ölçüde çözer, ama dördüncüsü kalır. 2019'da yayımlanan Sentence-BERT çalışması, hazır bir BERT modelinin çıktı vektörlerinin ortalamasının bile anlamsal benzerlik testlerinde çok daha basit yöntemlerin gerisinde kaldığını gösterdi. Bu ölçümler ve çözüm [Cümle gömme vektörleri](./sentence-embeddings) konusunda anlatılıyor.

<VecTokenOrderLossDiagram />

::: warning Bir LLM'in token vektörlerini "hazır gömme" olarak kullanmak
Açık ağırlıklı bir LLM'in gömme tablosunu ya da son katman vektörlerini alıp ortalayarak bir arama sistemi kurmak mümkündür, ama sonuçlar genellikle bu iş için eğitilmiş küçük bir gömme modelinden kötü olur. Üstelik LLM'in gizli boyutu büyük olduğu için vektörler de gereksiz yere büyük olur. Önce kendi verinizde, hazır bir cümle gömme modeliyle karşılaştırın.
:::

::: tip Akılda tutun
Token gömme vektörleri, modelin girişidir: bağlamı, sırayı ve cümle anlamını henüz taşımazlar. İyi bir cümle vektörü için bağlama duyarlı vektörler ve benzerlik hedefiyle yapılmış bir eğitim gerekir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Token gömme vektörü | Token embedding | Gömme tablosunda bir token'ın satırı. |
| Gömme tablosu | Embedding table | Sözlük boyutu × gizli boyut büyüklüğünde, her token'a bir vektör veren tablo. |
| Token kimliği | Token ID | Bir token'ın sözlükteki sıra numarası. |
| Gizli boyut | Hidden dimension | Modelin içinde her token'ı temsil eden vektördeki sayı adedi. |
| Tohum | Seed | Rastgele sayı üretecinin başlangıç değeri; aynı tohum aynı sayıları verir. |
| Konum gömmesi | Position embedding | Bir token'ın dizideki yerini bildiren vektör. |
| Bağlama duyarlı gömme vektörü | Contextual embedding | Transformer katmanlarından sonra, cümleye göre değişen token vektörü. |

## Özet

::: tip Özet
- Gömme tablosu, her token kimliğini bir vektöre çeviren "sözlük boyutu × gizli boyut" büyüklüğünde bir tablodur; Llama 3 8B'de 128.256 × 4.096.
- Tabloda bakmak, one-hot vektörü tabloyla çarpmakla aynı sonucu verir; kütüphaneler çarpmak yerine doğrudan satıra bakar.
- Tablo rastgele başlar ve sonraki token tahmini eğitimiyle öğrenilir. Benzer bağlamlarda geçen token'ların satırları birbirine yaklaşır.
- Tablo bağlam bilmez: "yüz" her cümlede aynı vektörü alır. Sıra bilgisi konum vektörleri ya da RoPE ile ayrıca verilir.
- Token vektörlerinin ortalaması sırayı siler, çok anlamlılığı çözmez ve benzerlik için eğitilmemiştir. İyi cümle vektörleri için özel eğitilmiş gömme modelleri gerekir.
:::

## Kaynaklar

- [Reimers ve Gurevych (2019): Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks (arXiv)](https://arxiv.org/abs/1908.10084)
- [PyTorch belgeleri (2.15): torch.nn.Embedding](https://docs.pytorch.org/docs/2.15/generated/torch.nn.Embedding.html)
- [Python belgeleri: random modülü](https://docs.python.org/3/library/random.html)
