---
title: Yoğun gömme vektörleri (Dense Embeddings)
description: Yoğun gömme vektörlerinin tanımı ve seyrek vektörlerden farkı, eşanlamlıları yakalama örneği, tipik boyut sayıları, 32 bitlik sayılarla bellek hesabı, yoğun vektörlerin güçlü ve zayıf yanları, ne zaman tercih edileceği ve sık yapılan hatalar.
---

# Yoğun gömme vektörleri (Dense Embeddings)

Bugün "gömme vektörü" denince çoğu zaman yoğun bir vektör kastedilir: birkaç yüz ya da birkaç bin sayıdan oluşan, sayıların hemen hepsi sıfırdan farklı olan ve bir model tarafından öğrenilmiş bir liste. Bu sayfada yoğun vektörün ne olduğunu, seyrek vektörden nasıl ayrıldığını, neden eşanlamlı sözcükleri yakalayabildiğini ve bunun bellekte neye mal olduğunu göreceksiniz.

::: info Bu konuda
- Yoğun ve seyrek: iki vektör ailesi
- Yoğun vektörler eşanlamlıları neden yakalar?
- Tipik boyutlar ve bir boyutun anlamı
- Bellek hesabı: 32 bitlik sayılar
- Güçlü ve zayıf yanlar
- Ne zaman yoğun, ne zaman seyrek?
:::

## Yoğun ve seyrek: iki vektör ailesi

[Vektör temsilleri](./vector-representations) konusunda dört temsil gördünüz. İlk üçü (one-hot, sayım, TF-IDF) sözlükteki her sözcüğe bir boyut ayırıyordu. Bu vektörler on binlerce boyutludur, ama bir metinde yalnızca birkaç sözcük geçtiği için sayıların neredeyse hepsi sıfırdır. Böyle vektörlere seyrek (**sparse**) denir.

Yoğun (**dense**) vektörler bunun tersidir:

- **Kısadırlar.** Boyut sayısı sözlüğe bağlı değildir; modeli tasarlayan kişi seçer. Tipik değerler birkaç yüz ile birkaç bin arasındadır.
- **Doludurlar.** Sayıların hemen hepsi sıfırdan farklıdır. Bir metnin anlamı, bütün boyutlara yayılmış küçük katkılarla yazılır.
- **Öğrenilmişlerdir.** Sayılar bir sinir ağının eğitimiyle bulunur. Hangi boyutun ne anlama geldiğini kimse belirlemez.

<VecDenseVsSparseDiagram />

Bir benzetme: seyrek vektör, bir mağazanın stok listesine benzer. Her ürünün bir satırı vardır ve bir müşterinin sepetinde o binlerce satırdan yalnızca birkaçı doludur. Yoğun vektör ise bir müşterinin kısa bir profiline benzer: "fiyata duyarlılık 0,7, teknolojiye ilgi 0,2, ..." gibi her alanı dolu birkaç yüz değer. İkincisinde hangi ürünü aldığını göremezsiniz, ama iki müşterinin ne kadar benzediğini çok daha iyi anlarsınız.

::: tip Akılda tutun
Seyrek vektör uzundur, boyutları sözcüklere bağlıdır ve çoğu sıfırdır. Yoğun vektör kısadır, boyutları öğrenilmiştir ve hemen hepsi doludur.
:::

## Yoğun vektörler eşanlamlıları neden yakalar?

Seyrek bir vektörde "araba" ve "otomobil" iki ayrı boyuttur. Yazılışları farklı olduğu için, iki sözcük arasında hiçbir sayısal bağ yoktur. Yoğun vektörlerde ise ikisi de aynı birkaç yüz boyutu paylaşır. Eğitim sırasında iki sözcük benzer bağlamlarda ("... park ettim", "... servise götürdüm") geçtiği için, sayıları da benzer değerlere doğru itilir.

Aşağıdaki kod üç cümleyi iki yoldan karşılaştırır. Seyrek vektörler beş sözcüklük bir sözlüğe göre yazılmış sayım vektörleridir; ekleri attığımızı varsayıyoruz, yani "arabamı" sözcüğü "araba" boyutuna sayılıyor. Yoğun vektörler ise dört boyutlu ve elle seçildi. Gerçek bir model bu sayıları yüzlerce boyutta ve veriden öğrenir.

Karşılaştırma için kosinüs benzerliği (**cosine similarity**) kullanıyoruz. Bu ölçü iki vektör arasındaki açıya bakar: aynı yöne bakan vektörlerde 1, birbirine dik vektörlerde 0 çıkar. Formülü ve ayrıntıları [Kosinüs benzerliği](./cosine-similarity) konusundadır.

```python
import math


def kosinus(a, b):
    nokta = sum(x * y for x, y in zip(a, b))
    return nokta / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))


sozluk = ["araba", "otomobil", "park", "ettim", "kedi"]
seyrek = {
    "arabamı park ettim":   [1, 0, 1, 1, 0],
    "otomobili park ettim": [0, 1, 1, 1, 0],
    "kediyi park ettim":    [0, 0, 1, 1, 1],
}
yogun = {
    "arabamı park ettim":   [0.82, 0.10, 0.55, -0.12],
    "otomobili park ettim": [0.79, 0.14, 0.58, -0.08],
    "kediyi park ettim":    [-0.30, 0.88, 0.35, 0.05],
}

for ad, tablo in [("seyrek", seyrek), ("yoğun", yogun)]:
    a, b, c = tablo.values()
    print(f"{ad:6} araba~otomobil: {kosinus(a, b):.2f}   araba~kedi: {kosinus(a, c):.2f}")
```

```text
seyrek araba~otomobil: 0.67   araba~kedi: 0.67
yoğun  araba~otomobil: 1.00   araba~kedi: 0.03
```

`kosinus` iki vektörün nokta çarpımını (karşılıklı sayıların çarpımlarının toplamı) iki vektörün uzunluklarının çarpımına böler. `tablo.values()` sözlükteki üç vektörü sırayla verir; `a, b, c` bunları üç değişkene açar.

Seyrek satıra bakın: "arabamı park ettim" cümlesi, "otomobili park ettim" ile de "kediyi park ettim" ile de **aynı** benzerliği aldı (0,67). Seyrek vektörler yalnızca ortak sözcükleri görür: üç cümlede de "park" ve "ettim" ortak, geri kalan birer sözcük ise farklı boyutlarda. "otomobil"in "araba"ya, "kedi"den daha yakın olduğu bilgisi bu temsilde yoktur.

Yoğun satırda ise araba ve otomobil cümleleri neredeyse aynı yöne bakıyor (0,9975, yuvarlanınca 1,00), kedi cümlesi ise uzak (0,03). Elle seçtiğimiz sayılar, gerçek bir modelin eğitimle vardığı sonucu taklit ediyor: eşanlamlı sözcüklerin vektörleri yakın, ilgisiz sözcüklerinki uzak.

<VecSynonymGeometryDiagram />

Bu özellik yalnızca eşanlamlılarla sınırlı değildir. İyi bir yoğun gömme modeli "Şifremi unuttum" ile "Hesabıma giremiyorum" cümlelerini, hiç ortak sözcükleri olmadığı halde yakın konumlara koyabilir. Çok dilli modellerde "Kargom gecikti" ile İngilizce "My package is late" cümleleri bile yakın düşebilir. Bu, [Anlamsal arama](./semantic-search) ve [Yoğun getirme](./dense-retrieval) konularının temelidir.

::: tip Akılda tutun
Yoğun vektörlerde bütün metinler aynı boyutları paylaşır. Bu yüzden farklı sözcüklerle yazılmış ama aynı anlamı taşıyan metinler yakın konumlara düşebilir; seyrek vektörler yalnızca ortak sözcükleri görür.
:::

## Tipik boyutlar

Yoğun bir vektörün boyutu, onu üreten modelin bir tasarım kararıdır. Birkaç örnek:

- `all-MiniLM-L6-v2`, küçük ve yaygın bir cümle gömme modelidir; model kartına göre (2026) 384 boyutlu vektörler üretir.
- BERT-Base'in gizli boyutu 768'dir ([BERT mimarisi](../10-large-language-models/bert-architecture)); BERT tabanlı birçok gömme modeli bu yüzden 768 boyutlu vektör verir.
- Büyük ticari ve açık modellerde 1.000'in üzerinde, birkaç bin boyutlu vektörler de yaygındır.

Daha çok boyut, vektörün daha ince ayrımlar taşıyabilmesi demektir; ama bellek, hız ve maliyet de boyutla birlikte artar. Bazı yeni modeller vektörün yalnızca ilk kısmını kullanmanıza izin verecek biçimde eğitilir. Boyut seçimi ve bu kısaltılabilen vektörler [Gömme boyutları](./embedding-dimensions) konusunda anlatılır.

Yoğun vektörlerde tek bir boyutun okunabilir bir anlamı yoktur. 217. sayının "olumsuzluk" ya da "spor konusu" anlamına geldiğini söyleyemezsiniz; anlam birçok boyutun birlikte oluşturduğu yönlere dağılmıştır. Bu konu [Anlamsal temsiller](./semantic-representations) sayfasında ele alınır.

::: warning Boyut sayısını kaliteyle karıştırmak
"3.072 boyutlu model, 768 boyutlu modelden dört kat iyidir" diye bir kural yoktur. Kaliteyi modelin nasıl ve hangi veriyle eğitildiği belirler; boyut yalnızca bir üst sınır koyar. İki modeli kendi verinizdeki sonuçlarına göre karşılaştırın. Değerlendirme yolları [Gömme değerlendirme](./embedding-evaluation) konusunda anlatılır.
:::

## Bellek hesabı: 32 bitlik sayılar

Yoğun vektörlerin her sayısı bir kayan noktalı sayıdır (**floating-point number**), yani ondalıklı bir sayının bilgisayardaki yaklaşık gösterimidir. Python'ın `float` türü her sayı için 64 bit (8 bayt) kullanır. Gömme vektörleri ise çoğunlukla 32 bitlik (4 bayt) sayılarla saklanır; bu yarı yarıya yer kazandırır ve benzerlik hesabında fark edilir bir kayıp yaratmaz.

Standart kütüphanedeki `array` modülü, sayıları Python listesinden çok daha sıkı, ham baytlar olarak saklar. `"d"` kodu 64 bitlik, `"f"` kodu 32 bitlik sayılar demektir:

```python
from array import array

vektor = [0.1, -0.25, 0.731, 0.0042]
cift = array("d", vektor)
tek = array("f", vektor)
print(cift.itemsize, tek.itemsize)
print(list(tek))
print(len(tek.tobytes()), "bayt")

for boyut in (384, 768, 3072):
    vektor_basina = boyut * 4
    milyon = vektor_basina * 1_000_000
    print(f"{boyut:>5} boyut: vektör başına {vektor_basina:>6,} bayt, 1 milyon vektör {milyon / 1e9:.2f} GB")
```

```text
8 4
[0.10000000149011612, -0.25, 0.7310000061988831, 0.00419999985024333]
16 bayt
  384 boyut: vektör başına  1,536 bayt, 1 milyon vektör 1.54 GB
  768 boyut: vektör başına  3,072 bayt, 1 milyon vektör 3.07 GB
 3072 boyut: vektör başına 12,288 bayt, 1 milyon vektör 12.29 GB
```

Çıktıyı satır satır okuyalım:

- `itemsize`, her sayının kaç bayt tuttuğunu söyler: 64 bitlik dizide 8, 32 bitlik dizide 4.
- 32 bitlik diziden geri okunan sayılar küçük yuvarlama farkları taşır: 0,1 artık `0.10000000149011612`'dir. 32 bitlik bir sayı yaklaşık 7 anlamlı basamak tutar. Gömme vektörlerinde bu kadarı fazlasıyla yeterlidir; -0,25 gibi ikilik tabanda tam yazılabilen sayılar ise hiç değişmez.
- `tobytes()` diziyi ham baytlara çevirir: 4 sayı × 4 bayt = 16 bayt. Vektörler bir dosyaya ya da veritabanına çoğu zaman bu biçimde yazılır.
- Döngü, farklı boyutlar için bellek ihtiyacını hesaplar. Bir milyon belgeyi 384 boyutla saklamak yaklaşık 1,5 GB, 3.072 boyutla 12 GB'tan fazla tutar. Buna indekslerin ve üst verinin ek yükü dahil değildir.

<VecDenseMemoryDiagram />

Bu hesabın önemli bir sonucu var: yoğun bir vektörün boyu, metnin uzunluğundan bağımsızdır. İki sözcüklük bir başlık da on sayfalık bir rapor da aynı 1.536 baytı tutar. Seyrek vektörlerde ise yer, metindeki farklı sözcük sayısıyla büyür. Belleği azaltmanın yolları (sayıları 8 bite ya da tek bite indirmek) [Vektör nicemleme](./vector-quantization), saklama biçimleri [Vektör depolama](./vector-storage) konusunda anlatılır.

::: tip Akılda tutun
Yoğun bir vektörün bellek ihtiyacı "boyut × 4 bayt"tır ve metnin uzunluğuna bağlı değildir. Bir milyon 384 boyutlu vektör yaklaşık 1,5 GB tutar.
:::

## Güçlü ve zayıf yanlar

**Güçlü yanlar:**

- **Anlamı yakalar.** Eşanlamlılar, farklı cümle yapıları ve (çok dilli modellerde) farklı diller aynı bölgeye düşebilir.
- **Sabit ve küçük boyut.** Her metin aynı boyda bir vektördür; karşılaştırma basit bir döngüdür ve modern işlemciler bu hesabı çok hızlı yapar.
- **Her veri türüne uygulanabilir.** Aynı fikir görüntülere ve seslere de uygulanır ([Görüntü gömme vektörleri](./image-embeddings), [Ses gömme vektörleri](./audio-embeddings)).

**Zayıf yanlar:**

- **Tam eşleşmede zayıf.** "XK-4471" gibi bir ürün kodu, nadir bir soyadı ya da yeni çıkmış bir terim, modelin eğitiminde görülmediyse iyi temsil edilmeyebilir.
- **Okunamaz.** Bir belgenin neden üst sırada çıktığını, vektörlere bakarak açıklayamazsınız. Seyrek bir vektörde hangi sözcüğün katkı verdiğini görebilirsiniz.
- **Bir model gerektirir.** Her belgeyi ve her sorguyu vektöre çevirmek için bir modeli çalıştırmanız gerekir; model değişince bütün vektörler yeniden üretilmelidir.
- **Arama için özel indeks gerekir.** Seyrek vektörler, her sözcükten o sözcüğü içeren belgelere giden ters indeks (**inverted index**) ile hızla aranabilir. Yoğun vektörlerde her boyut her belgede dolu olduğu için bu yol işe yaramaz; bunun yerine [Yaklaşık en yakın komşu araması](./approximate-nearest-neighbor) gibi yöntemler kullanılır.

::: warning Alana özgü metinlerde körü körüne güvenmek
Genel web metinleriyle eğitilmiş bir model, hukuk, tıp ya da şirketinizin iç terimlerinde "yakın" ile "uzak"ı iyi ayıramayabilir. Örneğin iki farklı ilaç adı, model için yalnızca "ilaç adı" olarak aynı bölgeye düşebilir. Yoğun vektörlere dayalı bir aramayı kendi alanınızdan gerçek sorgularla test edin ve tam eşleşme gereken yerlerde seyrek bir yöntemle birleştirin ([Hibrit arama](./hybrid-search)).
:::

## Ne zaman yoğun, ne zaman seyrek?

| Durum | Daha uygun |
| --- | --- |
| Kullanıcılar sorularını kendi sözcükleriyle soruyor ("kargom nerede?") | Yoğun |
| Sorgularda ürün kodu, hata kodu, kişi adı geçiyor | Seyrek |
| Belgeler ve sorgular farklı dillerde | Yoğun (çok dilli model) |
| Bir sonucun neden geldiğini açıklamak gerekiyor | Seyrek |
| Görüntü ya da sesle arama | Yoğun |
| İkisinin de önemli olduğu genel amaçlı arama | İkisi birlikte |

Gerçek sistemlerde son satır çok yaygındır: aynı sorgu hem yoğun hem seyrek yolla aranır ve sonuçlar birleştirilir. Bu birleştirme [Hibrit arama](./hybrid-search) ve [Karşılıklı sıra birleştirme](./reciprocal-rank-fusion) konularında anlatılır.

::: tip Akılda tutun
Yoğun vektörler anlamı, seyrek vektörler tam sözcükleri iyi yakalar. Hangisinin gerektiğine kullanıcılarınızın nasıl sorduğuna bakarak karar verin; emin değilseniz ikisini birlikte kullanın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Yoğun vektör | Dense vector | Kısa, değerlerinin hemen hepsi sıfırdan farklı, öğrenilmiş vektör. |
| Seyrek vektör | Sparse vector | Uzun, boyutları sözcüklere bağlı, değerlerinin çoğu sıfır olan vektör. |
| Kosinüs benzerliği | Cosine similarity | İki vektör arasındaki açıya dayanan benzerlik ölçüsü. |
| Kayan noktalı sayı | Floating-point number | Ondalıklı bir sayının bilgisayardaki yaklaşık gösterimi. |
| 32 bitlik sayı | float32 | 4 bayt tutan, yaklaşık 7 anlamlı basamaklı kayan noktalı sayı. |
| Ters indeks | Inverted index | Her sözcükten o sözcüğü içeren belgelere giden arama yapısı. |
| Yoğun getirme | Dense retrieval | Belgeleri yoğun vektör benzerliğiyle bulmak. |

## Özet

::: tip Özet
- Yoğun gömme vektörü kısa (yüzlerce, binlerce boyut), dolu ve öğrenilmiştir; seyrek vektör uzun, sözcüklere bağlı ve çoğu sıfırdır.
- Yoğun vektörlerde bütün metinler aynı boyutları paylaştığı için eşanlamlılar ve farklı yazılmış aynı anlamlar yakın düşebilir.
- Boyut bir tasarım kararıdır: `all-MiniLM-L6-v2` 384, BERT-Base tabanlı modeller çoğunlukla 768 boyut kullanır. Boyut kalitenin tek ölçüsü değildir.
- Vektörler genellikle 32 bitlik sayılarla saklanır: boyut × 4 bayt. Bir milyon 384 boyutlu vektör yaklaşık 1,5 GB tutar.
- Yoğun vektörler tam eşleşmede ve açıklanabilirlikte zayıftır, bir model ve özel arama indeksleri gerektirir.
- Gerçek sistemler çoğu zaman yoğun ve seyrek aramayı birlikte kullanır.
:::

## Kaynaklar

- [Hugging Face: sentence-transformers/all-MiniLM-L6-v2 model kartı](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2)
- [Formal ve arkadaşları (2021): SPLADE: Sparse Lexical and Expansion Model for First Stage Ranking (arXiv)](https://arxiv.org/abs/2107.05720)
- [Reimers ve Gurevych (2019): Sentence-BERT (arXiv)](https://arxiv.org/abs/1908.10084)
- [Python belgeleri: array modülü](https://docs.python.org/3/library/array.html)
