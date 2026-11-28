---
title: Bağlam getirme (Context Retrieval)
description: Arama birimi ile bağlam birimini ayırmak, bulunan parçayı komşu cümlelerle genişletmek (cümle penceresi, LlamaIndex SentenceWindowNodeParser), ebeveyn parçaya çıkmak, bağlam penceresinden bağlam bütçesini ve parça sayısını hesaplamak, daha fazla parçanın her zaman daha iyi olmaması, getirilen bağlamın ölçülmesi, tuzaklar ve genişletmede yetki denetimi.
---

# Bağlam getirme (Context Retrieval)

Getirici size "sorguya en çok benzeyen parça budur" der. Ama en çok benzeyen parça, cevabı vermek için gereken metnin tamamı olmayabilir: cevap bir sonraki cümlede durabilir ya da parça "bu süre" diye başlayıp neyin süresi olduğunu söylemeyebilir. Bağlam getirme, modelin cevabı verebilmesi için gereken metni, bağlam penceresine sığacak boyutta ve doğru yerlerden toplamaktır. Bu sayfada bulunan parçayı komşularıyla genişletmeyi, bağlam bütçesini hesaplamayı ve kaç parçanın yeterli olduğuna karar vermeyi göreceksiniz.

::: info Bu konuda
- Arama birimi ve bağlam birimi
- Komşu cümlelerle genişletmek: cümle penceresi
- Ebeveyn parçaya ya da bölüme çıkmak
- Bağlam bütçesi: kaç parça sığar?
- Daha fazla parça her zaman daha iyi değildir
- Getirilen bağlamı ölçmek
- Tuzaklar ve güvenlik
:::

## Arama birimi ve bağlam birimi

Bir RAG hattında getirilen metin iki iş görür. Önce **aranır**: sorguyla karşılaştırılıp puanlanır. Sonra **okunur**: prompt'a konup modele verilir. Bu iki iş farklı boyutlarda metin ister.

- **Arama için küçük metin iyidir.** Bir cümlenin ya da kısa bir paragrafın gömme vektörü tek bir fikre odaklanır; sorguyla eşleşmesi nettir. Uzun bir metnin vektöründe konular birbirine karışır.
- **Okuma için daha büyük metin iyidir.** Model, cevabın geçtiği cümlenin yanında o cümlenin neyden söz ettiğini, istisnalarını ve devamını da görmelidir.

Bu yüzden birçok RAG hattı bu iki birimi ayırır: arama birimi (**retrieval unit**) küçük tutulur, bağlam birimi (**context unit**) ise bulunan arama biriminin çevresinden genişletilerek kurulur. Bağlam getirme (**context retrieval**) bu ikinci adımın, yani "bulunan şeyden modele verilecek metne" geçişin adıdır. Belge mi parça mı sorusu [Belge getirme](./document-retrieval) sayfasında ele alındı; bu sayfa bulunan parçanın çevresine bakıyor.

::: tip Akılda tutun
Aramak için küçük, okumak için büyük metin iyidir. Arama birimini ve bağlam birimini ayrı ayrı seçin: küçük birimle bulun, modele çevresiyle birlikte verin.
:::

## Komşu cümlelerle genişletmek

En basit genişletme, bulunan cümlenin iki yanından birkaç cümle eklemektir. Buna cümle penceresi (**sentence window**) denir. LlamaIndex bunu hazır bir parçalayıcıyla sunar. LlamaIndex API başvuru belgesine göre (Aralık 2026) `SentenceWindowNodeParser` belgeyi cümlelere böler ve her cümlenin üst verisine çevresindeki cümlelerden oluşan bir pencere ekler. `window_size` parametresi her iki yanda kaç cümle alınacağını belirler ve varsayılanı 3'tür. Pencere `window`, cümlenin kendisi ise `original_text` üst veri anahtarında saklanır. Arama cümle üzerinden yapılır; modele verilmeden önce cümlenin yerine üst verideki pencere konur.

Aynı fikri standart kütüphaneyle kuralım. Bir izin politikasından beş cümle var; ilk üçü "Yıllık izin", son ikisi "Mazeret izni" bölümünde. Arama, soru ile her cümle arasındaki ortak sözcük sayısına bakıyor. Sözcüklerin yalnızca ilk beş harfi alınıyor; bu, Türkçe ekleri kabaca yok saymak için kullanılan basit bir yaklaşımdır.

```python
import re
from collections import Counter


def vektor(metin):
    return Counter(s[:5] for s in re.findall(r"\w+", metin.lower()) if len(s) > 2)


def ortak(a, b):
    return sum((a & b).values())


cumleler = [
    ("yillik", "Yıllık izin hakkı her yıl 1 Ocak'ta yenilenir."),
    ("yillik", "Kullanılmayan izin günleri bir sonraki yıla devreder."),
    ("yillik", "Bu hak 31 Mart'ta sona erer."),
    ("mazeret", "Mazeret izni yılda 3 gündür."),
    ("mazeret", "Mazeret izni devretmez."),
]


def pencere(i, w, bolumde_kal):
    bas, son = max(0, i - w), min(len(cumleler), i + w + 1)
    secilen = range(bas, son)
    if bolumde_kal:
        secilen = [j for j in secilen if cumleler[j][0] == cumleler[i][0]]
    return list(secilen)


soru = "Devreden izin günleri ne zamana kadar kullanılabilir?"
puanlar = [ortak(vektor(soru), vektor(m)) for _, m in cumleler]
isabet = puanlar.index(max(puanlar))
print("puanlar:", puanlar, "-> isabet:", isabet)

for w, bolumde_kal in [(0, False), (1, False), (2, False), (2, True)]:
    idx = pencere(isabet, w, bolumde_kal)
    baglam = " ".join(cumleler[j][1] for j in idx)
    print(f"w={w} bölümde_kal={bolumde_kal!s:5} cümleler={idx} '31 Mart' var mı: {'31 Mart' in baglam}")
```

```text
puanlar: [1, 4, 0, 0, 1] -> isabet: 1
w=0 bölümde_kal=False cümleler=[1] '31 Mart' var mı: False
w=1 bölümde_kal=False cümleler=[0, 1, 2] '31 Mart' var mı: True
w=2 bölümde_kal=False cümleler=[0, 1, 2, 3] '31 Mart' var mı: True
w=2 bölümde_kal=True  cümleler=[0, 1, 2] '31 Mart' var mı: True
```

Kodu adım adım okuyalım:

- `ortak`, iki sözcük sayımının kesişimini (`&`) alır ve ortak sözcük sayısını döndürür. 1 numaralı cümle "kulla", "izin", "günle" ve "devre" ile 4 puan aldı ve isabet oldu.
- `pencere(i, w, bolumde_kal)`, `i` numaralı cümlenin iki yanından `w` cümle seçer. `max` ve `min`, pencerenin listenin dışına taşmasını önler. `bolumde_kal` doğruysa, isabet cümlesiyle aynı bölümde olmayan cümleler atılır.
- Son satır her pencere için bağlama giren cümleleri ve cevabın ("31 Mart") bağlamda olup olmadığını yazdırır.

Sonuçlar bağlam getirmenin neden gerektiğini gösteriyor. Soru "ne zamana kadar?" diye soruyor. Arama doğru yeri buldu: devreden izinden söz eden cümle. Ama tarih o cümlede değil, bir sonraki cümlede: "Bu hak 31 Mart'ta sona erer." Bu cümle sorunun hiçbir sözcüğünü taşımadığı için puanı 0. Pencere olmadan (`w=0`) model yalnızca "izin devreder" bilgisini görür ve tarihi bilemez. `w=1` ile tarih bağlama girer.

`w=2` ise fazla ileri gidiyor: 3 numaralı cümle "Mazeret izni" bölümünden geliyor ve konuyla ilgisi yok. Pencere bölüm sınırında durduğunda (`bolumde_kal=True`) bu cümle dışarıda kalıyor. Gerçek belgelerde bölüm bilgisi, parçalama sırasında başlıklardan çıkarılıp üst veri olarak saklanır ([Hiyerarşik parçalama](./hierarchical-chunking)).

<RagContextRetrievalWindowDiagram />

::: tip Akılda tutun
Cevap çoğu zaman bulunan cümlenin hemen yanındadır. Bulunan parçayı komşularıyla genişletin, ama pencereyi bölüm sınırında durdurun.
:::

## Ebeveyn parçaya ya da bölüme çıkmak

Cümle penceresi sabit sayıda cümle ekler. Başka bir yol, bulunan küçük parçanın ait olduğu daha büyük birimi getirmektir: parçanın içinde durduğu paragraf, bölüm ya da büyük parça. Bunun için indeksleme sırasında her küçük parçaya "ebeveyninin" kimliği yazılır. Arama küçük parçalarda yapılır, bağlama ebeveyn konur. Birden çok küçük parça aynı ebeveyne aitse, ebeveyn bağlama bir kez girer.

Bu yöntem bölümde iki ayrı sayfada ele alınıyor: parçaların nasıl kurulduğu [Ebeveyn-çocuk parçalama](./parent-child-chunking), getirme sırasında nasıl kullanıldığı [Ebeveyn belge getirme](./parent-document-retrieval) sayfasında.

Hangi genişletmenin seçileceği belgelerin yapısına bağlıdır:

| Belge türü | Uygun genişletme | Neden |
| --- | --- | --- |
| Düz metin, makale | Cümle penceresi | Fikirler ardışık cümlelere yayılır |
| Başlıklı politika, kılavuz | Bölüm ya da ebeveyn parça | Kural, istisnaları ve tanımlarıyla aynı bölümdedir |
| SSS, kısa kayıtlar | Genişletme yok, kaydın tamamı | Kayıt zaten kendi başına bütündür |
| Tablo | Tablonun başlık satırı ve ilgili satırlar | Başlıksız satır anlamsızdır |

## Bağlam bütçesi: kaç parça sığar?

Genişletme bağlamı büyütür; bağlam penceresi ise sınırlıdır. Pencere yalnızca getirilen metne ayrılmaz. Sistem prompt'u, sohbet geçmişi, soru ve modelin yazacağı cevap aynı pencereyi paylaşır ([Bağlam uzunluğu](../10-large-language-models/context-length)). Getirilen metne kalan kısma bu sayfada bağlam bütçesi (**context budget**) diyeceğiz.

Aşağıdaki kod, **varsayımsal** sayılarla bir bütçe hesabı yapıyor: 16.000 token'lık bir pencere ve sabit kısımlar için ayrılan paylar. Sonra farklı parça boyutları ve genişletme oranları için bütçeye en fazla kaç parça sığdığını hesaplıyor.

```python
pencere = 16_000
sabitler = {"sistem prompt'u": 1_200, "sohbet geçmişi": 2_500, "soru": 100, "cevap payı": 1_500}
butce = pencere - sum(sabitler.values())
print("bağlam bütçesi:", butce, "token")
print()
print("parça  genişletme  parça başına  en fazla k")
for parca in [250, 500, 1_000]:
    for carpan in [1, 3]:
        token = parca * carpan
        print(f"{parca:<6} x{carpan:<10} {token:<13} {butce // token}")
```

```text
bağlam bütçesi: 10700 token

parça  genişletme  parça başına  en fazla k
250    x1          250           42
250    x3          750           14
500    x1          500           21
500    x3          1500          7
1000   x1          1000          10
1000   x3          3000          3
```

`16_000` yazımındaki alt çizgi yalnızca okunurluk içindir; Python onu 16000 olarak okur. Bütçe, pencereden sabit kısımların toplamı çıkarılarak bulunuyor: 16.000 − 5.300 = 10.700 token. `//` tam sayı bölmesidir: 10.700 // 1.500 = 7.

Tablo önemli bir ilişkiyi gösteriyor: genişletme oranı ile parça sayısı birbirinin karşılığıdır. 500 token'lık parçaları komşularıyla üç katına genişletirseniz 21 yerine 7 parça sığar. Yani "daha zengin bağlam" ile "daha çok farklı kaynak" arasında bir seçim yaparsınız. Tek bir belgenin bir yerinde duran cevaplar için az ve geniş parça, birçok belgeye dağılmış bilgiler için çok ve dar parça daha uygundur.

<RagContextRetrievalBudgetDiagram />

Gerçek bir sistemde bu hesabı sabit sayılarla değil, her istekte yapın: sohbet geçmişi büyüdükçe bağlam bütçesi küçülür. Token'ları sözcük ya da karakterle tahmin etmek yerine modelin kendi token sayacını kullanın; bütçeyi doldurmanın ayrıntıları [Bağlamı birleştirme](./context-assembly) sayfasında.

::: warning Cevap payını unutmak
Bağlam bütçesini hesaplarken cevap için yer ayırmazsanız, prompt pencereyi doldurur ve model cevabın ortasında durmak zorunda kalabilir. Girdi ile çıktı aynı pencereyi paylaşır; cevabın en fazla uzunluğunu (`max_tokens` gibi bir ayar) bütçeden önce düşün.
:::

## Daha fazla parça her zaman daha iyi değildir

Bütçe size en fazla kaç parça koyabileceğinizi söyler, kaç parça koymanız gerektiğini söylemez. Daha fazla parça, ilgili bilginin bağlamda olma olasılığını artırır. Ama aynı zamanda ilgisiz ya da yanıltıcı parçaların sayısını da artırır.

İki çalışma bu dengenin iki yanını gösteriyor:

- Anthropic'in Eylül 2024 tarihli "Introducing Contextual Retrieval" yazısında modele 5, 10 ve 20 parça vermeyi denediler ve kendi değerlendirmelerinde bu üç seçenek arasında en iyi sonucu 20 parçanın verdiğini bildirdiler. Getirme ölçüleri de ilk 20 parça üzerinden hesaplandı.
- Cuconasu ve arkadaşlarının 2024'te arXiv'de yayımladığı "The Power of Noise: Redefining Retrieval for RAG Systems" çalışması ise, getiricinin yüksek puan verdiği ama cevabı içermeyen belgelerin LLM'in başarımını düşürdüğünü buldu.

İkisi birlikte şunu söylüyor: doğru parça sayısı modele, belgelere ve getiricinin kalitesine bağlıdır ve ancak ölçerek bulunur. Bağlamdaki bilginin yerinin cevabı nasıl etkilediği ise [Ortada kaybolma sorunu](./lost-in-the-middle) sayfasında, bağlamdaki ilgisiz parçaları azaltmanın yolları [Getirilen bağlamı sıkıştırma](./retrieval-compression) ve [RAG'de yeniden sıralama](./reranking) sayfalarında anlatılıyor.

Bir de ters durum vardır: hiçbir parça yeterince ilgili değilse. Getirici her zaman en yakın k parçayı döndürür, soru belgelerinizin kapsamı dışında olsa bile. Bu durumda bağlamı ilgisiz parçalarla doldurmak yerine bir benzerlik eşiğinin altındaki parçaları atın ve modelin "belgelerde bu bilgi yok" diyebilmesini sağlayın ([Cevap üretme](./answer-generation)).

::: tip Akılda tutun
Bütçe tavanı söyler, doğru sayıyı söylemez. Parça sayısını, kendi soru kümenizde doğruluğun en yüksek olduğu yerde seçin ve hiçbir parça ilgili değilse bağlamı boş bırakmaktan çekinmeyin.
:::

## Getirilen bağlamı ölçmek

Bağlam getirmeyi değiştirdiğinizde (pencere boyutu, parça sayısı, ebeveyne çıkmak) iki soruyu ayrı ayrı ölçün:

1. **Gereken bilgi bağlamda mı?** Her test sorusu için cevabı taşıyan metni işaretleyin ve bu metnin kurulan bağlamda bulunup bulunmadığına bakın. Yukarıdaki örnekteki `'31 Mart' in baglam` denetimi bunun en basit biçimidir. Bu ölçü bağlamın duyarlılığıdır.
2. **Bağlamın ne kadarı gerekli?** Bağlamdaki token'ların ne kadarı soruyla ilgili? Pencere büyüdükçe birinci ölçü artar, ikincisi düşer.

Bu ölçülerin RAG değerlendirmesindeki karşılıkları [Getirme değerlendirmesi](./retrieval-evaluation) ve [Bağlam ilgisi](./context-relevance) sayfalarında anlatılıyor. Son karar ise cevabın kendisine bakılarak verilir: bağlam daha çok bilgi taşısa bile cevaplar kötüleşiyorsa, model fazla metinde kayboluyor demektir.

## Tuzaklar ve güvenlik

::: warning Pencereler üst üste binebilir
Aynı bölümden iki komşu cümle birlikte bulunursa, ikisinin pencereleri büyük ölçüde örtüşür ve aynı cümleler bağlama iki kez girer. Bu hem bütçeyi boşa harcar hem de tekrar eden bilgiyi modelin gözünde önemli gösterir. Pencereleri genişlettikten sonra aynı belgeden gelen örtüşen aralıkları birleştirin; bkz. [Bağlamı birleştirme](./context-assembly).
:::

::: warning Genişletme, kaynak göstermeyi bulanıklaştırabilir
Bağlama 7 cümlelik bir pencere koyduğunuzda, model cevabı pencerenin hangi cümlesine dayandırdığını belirtmeyebilir. Bağlamdaki her bloğa bir kimlik verin ve isabet eden cümlenin yerini de saklayın. Kullanıcıya gösterilecek kaynak bu kimlikten üretilir ([Kaynak gösterme](./source-attribution)).
:::

::: warning Komşu her zaman ilgili değildir
Sabit boyutlu parçalamada "komşu parça" bir sonraki konunun başı olabilir. Tablolarda bir sonraki satır başka bir kaydı anlatır. Genişletmeyi bölüm, tablo ve liste sınırlarına göre yapın; bu sınırları parçalama sırasında üst veriye yazın.
:::

::: danger Komşu ve ebeveyn getirme de yetki denetiminden geçmeli
Birçok sistemde yetki filtresi yalnızca vektör aramasına uygulanır. Bulunan parçanın komşuları ya da ebeveyni ise ikinci bir çağrıyla, doğrudan kimlikle getirilir: "parca_id = 41 olanın bir öncesini ve sonrasını ver". Bu çağrı filtresizse, kullanıcının yetkisi olmayan bir bölüm (bir sözleşmenin gizli eki, bir el kitabının maaş tablosu) komşu olarak bağlama girer. Komşu ve ebeveyn getiren her çağrıya, aramadaki yetki filtresinin aynısını uygulayın ve filtreyi kullanıcının oturumundan alın. Bu işe yarar, çünkü model yalnızca prompt'a giren metni görür; bağlama girmeyen metni cevaba taşıyamaz. Filtrelemenin RAG'deki yeri [RAG'de üst veri filtreleme](./metadata-filtering), kurum ölçeğindeki karşılığı [Kurumsal RAG](./enterprise-rag) sayfasında.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Bağlam getirme | context retrieval | Bulunan parçalardan modele verilecek metni, bütçeye sığacak biçimde kurmak. |
| Arama birimi | retrieval unit | İndekste aranan ve puanlanan metin dilimi. |
| Bağlam birimi | context unit | Bulunan arama biriminden genişletilerek modele verilen metin. |
| Cümle penceresi | sentence window | Bulunan cümlenin iki yanından belirli sayıda cümle eklemek. |
| Ebeveyn parça | parent chunk | Küçük bir parçayı içeren daha büyük parça ya da bölüm. |
| Bağlam bütçesi | context budget | Pencereden sabit kısımlar ve cevap payı çıkınca getirilen metne kalan token sayısı. |
| Benzerlik eşiği | score threshold | Bağlama girmek için gereken en düşük benzerlik puanı. |

## Özet

::: tip Özet
- Arama için küçük, okuma için büyük metin iyidir. Bağlam getirme, küçük arama biriminden modele verilecek bağlam birimine geçiştir.
- Cümle penceresi bulunan cümleye komşularını ekler. LlamaIndex'in `SentenceWindowNodeParser`'ı (Aralık 2026) varsayılan olarak her yandan 3 cümle alır. Pencereyi bölüm sınırında durdurun.
- Ebeveyn parçaya ya da bölüme çıkmak, kuralı istisnaları ve tanımlarıyla birlikte verir.
- Bağlam bütçesi, pencereden sistem prompt'u, geçmiş, soru ve cevap payı çıkınca kalan kısımdır. Genişletme oranı arttıkça sığan parça sayısı azalır.
- Daha fazla parça her zaman daha iyi değildir: Anthropic'in (2024) testlerinde 20 parça 5 ve 10'dan iyiydi, Cuconasu ve arkadaşları (2024) ise cevabı içermeyen yüksek puanlı belgelerin başarımı düşürdüğünü buldu. Sayıyı ölçerek seçin.
- Komşu ve ebeveyn getiren çağrılar da aramadaki yetki filtresinden geçmelidir.
:::

## Kaynaklar

- [LlamaIndex API başvurusu: SentenceWindowNodeParser](https://developers.llamaindex.ai/python/framework-api-reference/node_parsers/sentence_window/)
- [Anthropic (2024): Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
- [Cuconasu ve arkadaşları (2024): The Power of Noise: Redefining Retrieval for RAG Systems (arXiv)](https://arxiv.org/abs/2401.14887)
