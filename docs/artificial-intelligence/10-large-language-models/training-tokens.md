---
title: Eğitim token'ları (Training Tokens)
description: Token'ın ne olduğu ve eğitim verisinin neden token ile ölçüldüğü, her token'ın bir eğitim örneği olması, 2020'den 2025'e token sayılarının büyümesi, token sayısını kelime ve kitaba çeviren Python hesabı, benzersiz token ile görülen token farkı ve epoch, parametre başına token oranı, kalite ile miktar dengesi ve verinin tükenme ihtimali.
---

# Eğitim token'ları (Training Tokens)

Bir büyük dil modelinin (**LLM**) ne kadar "okuduğu" tek bir sayıyla anlatılır: eğitimde gördüğü token sayısı. 2020'de yayımlanan GPT-3 yaklaşık 300 milyar token ile eğitildi. 2024'te yayımlanan Llama 3 ise 15 trilyonun üzerinde token gördü. Bu sayfada token'ın ne olduğunu, bu sayıların ne anlama geldiğini ve "daha çok token"ın neden her zaman "daha iyi model" demek olmadığını göreceksiniz.

::: info Bu konuda
- Token nedir, eğitim verisi neden kelimeyle değil token ile ölçülür?
- Eğitimde her token'ın bir soru-cevap örneği olması
- 2020'den 2025'e modellerin gördüğü token sayıları ve bunların kitap cinsinden karşılığı
- Benzersiz token ile görülen token farkı: epoch kavramı
- Parametre başına token oranı ve Chinchilla'nın "yaklaşık 20" kuralı
- Kalite, miktar ve verinin tükenme ihtimali
:::

## Token nedir?

Dil modelleri metni harf harf ya da kelime kelime okumaz. Metni önce **token** (Türkçede "belirteç" de denir) adı verilen küçük parçalara böler. Bir token bazen tam bir kelimedir ("ev"), bazen bir kelimenin parçasıdır ("kitap" + "lık"), bazen de tek bir noktalama işaretidir. Metni token'lara bölen programa token'layıcı (**tokenizer**) denir. Modelin tanıdığı bütün token'ların listesine ise sözlük (**vocabulary**) denir; bu listenin boyutu [Sözlük boyutu](./vocabulary-size) konusunda, bölme işleminin adımları da [Tokenizasyon hattı](./tokenization-pipeline) konusunda anlatılır.

Bunu bir yapboz gibi düşünebilirsiniz. Model metni hazır kelimeler olarak değil, sık kullanılan parçalardan oluşan bir yapboz olarak görür. Sık geçen bir kelime tek parçadır. Nadir bir kelime birkaç parçadan oluşur.

OpenAI'ın yardım sayfası İngilizce için şu kaba kuralları verir:

| Ölçü | Yaklaşık karşılığı (İngilizce) |
| --- | --- |
| 1 token | 4 karakter |
| 1 token | ¾ kelime |
| 100 token | 75 kelime |

Bu oranlar dile ve token'layıcıya göre değişir. Türkçe gibi eklerle kelime kuran dillerde bir kelime çoğu zaman daha fazla parçaya bölünür. Aynı cümle farklı modellerde farklı sayıda token tutabilir.

### Eğitim verisi neden token ile ölçülür?

Model eğitimde gerçekten token'larla çalışır. Kelime sayısı ise dile göre çok değişir; bir sayfa Python kodu ile bir sayfa Türkçe roman aynı "kelime" kavramıyla ölçülemez. Bayt (dosya boyutu) da yanıltıcıdır, çünkü aynı metin farklı biçimlerde farklı yer kaplar. Token ise modelin gördüğü birimin kendisidir. Bu yüzden teknik raporlar eğitim verisini "kaç token" diye verir.

::: tip Akılda tutun
Token, modelin metni böldüğü parçadır. İngilizcede kabaca 1 token ≈ ¾ kelime, ama bu oran dile ve token'layıcıya göre değişir. Eğitim verisinin miktarı her zaman token cinsinden verilir.
:::

## Eğitimde bir token ne işe yarar?

Bir LLM'in ön eğitimde (**pretraining**) yaptığı tek iş, bir metnin devamında gelecek token'ı tahmin etmektir. Bu görevin ayrıntısı [Sonraki token tahmini](./next-token-prediction) konusundadır. Burada önemli olan şu: metindeki **her token, ayrı bir küçük sınav sorusudur.**

"Bugün hava çok güzel" cümlesini düşünün. Basitlik için her kelimeyi bir token sayalım. Bu cümle modele dört soru sorar:

| Model şunu görür | Tahmin etmesi gereken |
| --- | --- |
| Bugün | hava |
| Bugün hava | çok |
| Bugün hava çok | güzel |
| Bugün hava çok güzel | (cümlenin sonu) |

Model her soruda bir tahmin yapar. Tahmini doğru cevaptan ne kadar uzaksa, ceza puanı o kadar büyüktür. Bu ceza puanına kayıp (**loss**) denir. Eğitim, modelin içindeki milyarlarca ayarlanabilir sayıyı, yani parametreleri, bu cezayı azaltacak yönde azar azar değiştirmektir. Bir öğrencinin her yanlış cevaptan sonra notlarını biraz düzeltmesine benzer. Kaybın ve parametrelerin nasıl güncellendiğinin ayrıntısı ilerideki bir bölümde, makine öğrenmesi ve derin öğrenme anlatılırken gelecek. Parametrelerin ne olduğu ise [Model parametreleri](./model-parameters) konusunda anlatılır.

Bu bakışla "eğitim token sayısı", modelin çözdüğü toplam soru sayısıdır. 15 trilyon token ile eğitilen bir model, 15 trilyon kez "sıradaki parça ne?" sorusuna cevap vermiş ve her seferinde biraz düzeltilmiştir.

::: tip Akılda tutun
Ön eğitimde her token bir eğitim örneğidir. Eğitim token sayısı, modelin "sıradaki token ne?" sorusunu kaç kez çözüp düzeltildiğini söyler.
:::

## Sayılar ne kadar büyük?

Aşağıdaki grafik, teknik raporlarında token sayısını açıklayan bazı modelleri gösteriyor.

<LlmTrainingTokensBarDiagram />

| Model | Yıl | Eğitim token'ı | Kaynak |
| --- | --- | --- | --- |
| GPT-3 (175 milyar parametre) | 2020 | 300 milyar | Brown ve ark. (2020) |
| Chinchilla (70 milyar) | 2022 | 1,4 trilyon | Hoffmann ve ark. (2022) |
| LLaMA 33B ve 65B | 2023 | 1,4 trilyon | Touvron ve ark. (2023) |
| LLaMA 7B ve 13B | 2023 | 1 trilyon | Touvron ve ark. (2023) |
| Llama 2 (bütün boyutlar) | 2023 | 2 trilyon | Llama 2 raporu |
| Llama 3.1 405B | 2024 | 15,6 trilyon | Llama 3 raporu |
| DeepSeek-V3 | 2024 | 14,8 trilyon | DeepSeek-V3 raporu |
| Qwen2.5 | 2024 | 18 trilyon | Qwen2.5 raporu |
| Qwen3 | 2025 | yaklaşık 36 trilyon | Qwen3 raporu |

Tablodaki "B" harfi İngilizce *billion*, yani milyar demektir: "65B", 65 milyar parametreli model demektir. Beş yılda eğitim verisi yüz kattan fazla büyüdü.

Bu sayıların ne kadar büyük olduğunu hissetmek için onları kelimeye ve kitaba çevirelim. Aşağıdaki kod, OpenAI'ın İngilizce için verdiği "1 token ≈ ¾ kelime" kuralını kullanıyor. Bir sayfada 300 kelime, bir kitapta 300 sayfa olduğunu varsayıyor. Bunlar yalnızca fikir vermek için seçilmiş yuvarlak değerlerdir.

```python
KELIME_PER_TOKEN = 0.75
KELIME_PER_SAYFA = 300
SAYFA_PER_KITAP = 300


def okunur(sayi):
    for esik, ad in [(1e12, "trilyon"), (1e9, "milyar"), (1e6, "milyon"), (1e3, "bin")]:
        if sayi >= esik:
            return f"{sayi / esik:.3g} {ad}"
    return f"{sayi:.3g}"


def token_to_kitap(token_sayisi):
    kelime = token_sayisi * KELIME_PER_TOKEN
    sayfa = kelime / KELIME_PER_SAYFA
    kitap = sayfa / SAYFA_PER_KITAP
    return kelime, kitap


for ad, token in [("GPT-3 (2020)", 300e9),
                  ("Chinchilla (2022)", 1.4e12),
                  ("Llama 3 (2024)", 15e12)]:
    kelime, kitap = token_to_kitap(token)
    print(f"{ad:<18} {okunur(token):>13} token ≈ {okunur(kelime):>13} kelime ≈ {okunur(kitap):>11} kitap")
```

```text
GPT-3 (2020)          300 milyar token ≈    225 milyar kelime ≈  2.5 milyon kitap
Chinchilla (2022)    1.4 trilyon token ≈  1.05 trilyon kelime ≈ 11.7 milyon kitap
Llama 3 (2024)        15 trilyon token ≈  11.2 trilyon kelime ≈  125 milyon kitap
```

`okunur` fonksiyonu büyük sayıları "milyar", "trilyon" gibi okunabilir hale getirir; `:.3g` biçimi sayıyı üç anlamlı basamakla yazar. `token_to_kitap` ise token sayısını önce kelimeye, sonra sayfaya, sonra kitaba çevirir. Sonuç: Llama 3'ün gördüğü metin, kabaca 125 milyon kitaba denk gelir. Bir insan günde bir kitap okusa bunu bitirmesi 300 bin yıldan uzun sürer.

::: warning Farklı modellerin token sayıları tam olarak karşılaştırılamaz
Her model ailesi kendi token'layıcısını kullanır. Büyük sözlüklü bir token'layıcı aynı metni daha az token'a böler. Bu yüzden "A modeli 15 trilyon, B modeli 18 trilyon token gördü" demek, B'nin tam olarak %20 daha fazla metin okuduğu anlamına gelmez. Token sayıları büyüklük sırasını gösterir, kesin metin miktarını değil.
:::

## Benzersiz token ile görülen token aynı şey değildir

"15 trilyon token ile eğitildi" cümlesi, eğitim boyunca modele 15 trilyon token gösterildiğini söyler. Bu, veri kümesinde 15 trilyon **farklı** token olduğu anlamına gelmeyebilir. Aynı metin birden fazla kez gösterilebilir.

Veri kümesinin bütününün bir kez baştan sona gösterilmesine **epoch** denir. Bir öğrencinin ders kitabını bir kez baştan sona okuması bir epoch'tur; ikinci kez okuması ikinci epoch'tur.

```python
def epoch_sayisi(benzersiz_token, egitim_butcesi):
    return egitim_butcesi / benzersiz_token

butce = 15e12
for benzersiz in [30e12, 15e12, 5e12, 1e12]:
    epoch = epoch_sayisi(benzersiz, butce)
    print(f"benzersiz {benzersiz / 1e12:>4.0f}T token -> {epoch:>5.1f} epoch")
```

```text
benzersiz   30T token ->   0.5 epoch
benzersiz   15T token ->   1.0 epoch
benzersiz    5T token ->   3.0 epoch
benzersiz    1T token ->  15.0 epoch
```

Eğitim bütçesi (gösterilecek token sayısı) 15 trilyonda sabit. Elinizde 30 trilyon farklı token varsa verinin yalnızca yarısını kullanırsınız. 5 trilyon farklı token varsa her metni ortalama üç kez gösterirsiniz.

Gerçek eğitimlerde bu ortalama, kaynağa göre değişir. GPT-3 raporu bunu açıkça tablo halinde verir: 300 milyar token'lık eğitimde filtrelenmiş Common Crawl verisi 0,44 epoch görülürken (yani yarısından azı kullanıldı), Wikipedia 3,4 epoch görüldü. Kaliteli bulunan kaynaklar bilerek daha sık gösterilir. Bu karışımların nasıl seçildiği [Veri küratörlüğü](./data-curation) konusunda anlatılır.

Tekrarın bir sınırı vardır. Muennighoff ve arkadaşlarının 2023 tarihli çalışması, sabit bir hesap bütçesinde verinin 4 epoch'a kadar tekrarlanmasının kayıpta neredeyse hiç fark yaratmadığını, daha fazla tekrarda ise ek eğitimin değerinin giderek sıfıra indiğini gösterdi.

::: tip Akılda tutun
Görülen token sayısı = benzersiz token sayısı × epoch. Birkaç kez tekrarlanan veri neredeyse yeni veri kadar işe yarar; çok sık tekrar ise faydayı tüketir.
:::

## Parametre başına token

Token sayısı tek başına çok şey söylemez. Aynı 1 trilyon token, 1 milyar parametreli bir model için çok, 1 trilyon parametreli bir model için azdır. Bu yüzden araştırmacılar iki sayıyı birlikte okur ve oranlarına bakar: **parametre başına token**.

```python
modeller = [
    ("GPT-3 175B", 175e9, 300e9),
    ("Gopher 280B", 280e9, 300e9),
    ("Chinchilla 70B", 70e9, 1.4e12),
    ("LLaMA 7B", 7e9, 1.0e12),
    ("Llama 2 7B", 7e9, 2.0e12),
    ("Llama 3 8B", 8e9, 15e12),
    ("Llama 3.1 405B", 405e9, 15.6e12),
]

for ad, parametre, token in modeller:
    oran = token / parametre
    print(f"{ad:<15} {oran:>7.1f} token / parametre")
```

```text
GPT-3 175B          1.7 token / parametre
Gopher 280B         1.1 token / parametre
Chinchilla 70B     20.0 token / parametre
LLaMA 7B          142.9 token / parametre
Llama 2 7B        285.7 token / parametre
Llama 3 8B       1875.0 token / parametre
Llama 3.1 405B     38.5 token / parametre
```

Parametre sayıları yuvarlaktır (Llama 3 8B'nin gerçek sayısı 8 milyardan biraz fazladır). Yine de tablo çok net bir hikaye anlatır:

<LlmTokensPerParameterDiagram />

- **2020–2021:** GPT-3 ve Gopher gibi modeller parametre başına 1–2 token gördü. O dönemin anlayışı, hesap gücünü daha çok modeli büyütmeye harcamaktı.
- **2022:** DeepMind'ın Chinchilla çalışması, sabit bir hesap bütçesinde en düşük kaybı elde etmek için model boyutunun ve token sayısının **eşit hızda** büyütülmesi gerektiğini gösterdi. Makalenin tablolarından okunan oran parametre başına yaklaşık 20 token'dır: 1 milyar parametre için 20,2 milyar token, 10 milyar parametre için 205,1 milyar token. Chinchilla'nın kendisi 70 milyar parametre ve 1,4 trilyon token ile tam bu orandadır.
- **2023 ve sonrası:** Llama ailesi bu oranın çok üstüne çıktı. Llama 3 8B, parametre başına yaklaşık 1.875 token gördü.

Bu oranın neden önemli olduğu ve nereden geldiği [Ölçekleme yasaları](./scaling-laws) konusunda ayrıntılı anlatılır. Burada asıl soru şu: Chinchilla 20 diyorsa Meta neden 1.875'e çıktı?

### "Fazla eğitmek" neden mantıklı olabilir?

Chinchilla'nın 20 oranı tek bir soruyu cevaplar: "Eğitim için belli bir hesap bütçem var. Eğitimin sonunda en düşük kaybı hangi model boyutu ve token sayısı verir?" Bu soru, modelin eğitimden sonra ne kadar kullanılacağını hesaba katmaz.

Oysa bir model bir kez eğitilir, milyonlarca kez kullanılır. Modeli kullanmaya, yani cevap ürettirmeye çıkarım (**inference**) denir. (Bu sözcük, [Mantıksal akıl yürütme](../03-fundamentals/logical-reasoning) konusundaki mantıksal çıkarımdan farklı bir anlamda kullanılıyor: burada "eğitilmiş modeli çalıştırmak" demektir.) Küçük bir model, her cevapta daha az işlem yapar, daha az bellek ister ve daha ucuza çalışır. Bu yüzden küçük bir modeli çok fazla veriyle eğitmek, eğitimde "verimsiz" olsa da toplam maliyette kazançlı olabilir.

Meta, Llama 3'ü duyurduğu Nisan 2024 tarihli yazısında bunu açıkça söyler: 8 milyar parametreli bir model için Chinchilla'ya göre en verimli miktar yaklaşık 200 milyar token'dır, ama 8B ve 70B modeller 15 trilyon token'a kadar eğitildikçe log-doğrusal biçimde iyileşmeye devam etmiştir. "Log-doğrusal", her 10 kat veri artışında aşağı yukarı aynı miktarda iyileşme demektir: kazanç yavaşlar ama durmaz. Llama 3 raporu da en büyük model (405B) için hesap açısından en verimli boyuta yakın kaldıklarını, küçük modelleri ise bilerek "hesap açısından en verimli olandan çok daha uzun" eğittiklerini yazar.

::: tip Akılda tutun
Parametre başına yaklaşık 20 token, yalnızca eğitim hesabını en verimli kullanan orandır. Çok kullanılacak küçük modeller bilerek bunun çok üstünde, yüzlerce hatta binlerce token/parametre ile eğitilir.
:::

::: warning "Daha çok token her zaman daha iyi model demektir" yanılgısı
Token sayısı, eğitimin yalnızca bir boyutudur. Aynı sayıda token gören iki model, verinin kalitesine, karışımına ve model boyutuna göre çok farklı sonuç verebilir. Ayrıca gelişme log-doğrusal olduğu için, 15 trilyondan 30 trilyona çıkmak, 1 trilyondan 2 trilyona çıkmakla aşağı yukarı aynı iyileşmeyi verir ama on beş kat daha pahalıdır.
:::

## Miktar kadar kalite de önemlidir

"Bir trilyon token" demek, "bir trilyon token internet çöpü" de olabilir. Ham web verisi tekrar eden sayfalar, reklam metinleri, otomatik üretilmiş anlamsız içerik ve kişisel bilgiler içerir. Bu yüzden teknik raporlar yalnızca token sayısını değil, verinin nasıl temizlendiğini de anlatır.

Llama 3 raporu, son veri karışımının kabaca şöyle olduğunu yazar: token'ların yaklaşık %50'si genel bilgi, %25'i matematik ve akıl yürütme, %17'si kod ve %8'i çok dilli metin. Rapor ayrıca eğitimin sonunda az miktarda yüksek kaliteli kod ve matematik verisiyle yapılan kısa bir son aşamanın (raporda *annealing* adı verilir) önemli testlerde başarımı artırdığını bildirir. Örneğin bu aşama, Llama 3 8B'nin GSM8K matematik testindeki başarımını %24 artırmıştır.

Verinin hazırlanması kendi başına bir konu grubudur:

- Kalitesiz ya da zararlı içeriğin ayıklanması [Veri kümesi filtreleme](./dataset-filtering) konusunda,
- Aynı metnin defalarca sayılmasının önlenmesi [Yinelenen verinin ayıklanması](./data-deduplication) konusunda,
- Test sorularının yanlışlıkla eğitim verisine karışması [Veri kirlenmesi](./data-contamination) konusunda,
- Common Crawl, kitaplar, kod gibi kaynaklar da [Eğitim derlemi](./training-corpus) konusunda anlatılır.

::: tip Akılda tutun
Token sayısı verinin miktarını söyler, kalitesini söylemez. Bir teknik raporu okurken "kaç token?" sorusunun yanında "hangi token'lar, nasıl temizlendi?" sorusunu da sorun.
:::

::: danger Eğitim verisindeki kişisel ve telifli içerik
Trilyonlarca token'lık bir derlem, kaçınılmaz olarak kişisel bilgiler ve telif hakkıyla korunan metinler içerebilir. Modeller eğitim verisinin bir kısmını ezberleyip kelimesi kelimesine geri üretebilir. Llama 2 raporu, kişiler hakkında çok miktarda kişisel bilgi içerdiği bilinen bazı sitelerin veriden çıkarıldığını özellikle belirtir. Kendi veri kümenizi hazırlarken kişisel verileri ayıklamak ve kaynakların lisansını kontrol etmek, işin teknik olduğu kadar hukuki ve etik bir parçasıdır. Konunun etik yanı için [Yapay zeka etiği](../03-fundamentals/ethics) konusuna bakabilirsiniz.
:::

## Veri tükeniyor mu?

Model başına token sayısı her yıl hızla büyüyorsa, bir gün insanların yazdığı herkese açık metin biter mi? Epoch AI araştırmacılarından Villalobos ve arkadaşları bu soruyu ele aldı. Makalenin Haziran 2024'te güncellenen sürümüne göre:

- İnternette dizinlenmiş sayfalardaki toplam metin yaklaşık 510 trilyon token olarak tahmin ediliyor (belirsizlik aralığı çok geniş: 130 ile 2.100 trilyon arası).
- Kalite ve tekrar hesaba katılınca eğitimde etkili biçimde kullanılabilecek stok yaklaşık 400 trilyon token civarında.
- Eğilimler sürerse, modeller **2026 ile 2032 arasında** bu stokun tamamına yakınını kullanan veri kümeleriyle eğitilecek. Ortanca tahmin 2028.

Bu bir kehanet değil, eğilimin uzatılmasıdır. Makale, yapay olarak üretilmiş veri (başka bir modelin yazdığı metin), başka alanlardan aktarım ve veriyi daha verimli kullanan yöntemlerin bu sınırı aşmaya yardım edebileceğini de tartışır. Yukarıda değinilen veri tekrarı da bu yöntemlerden biridir.

::: warning Tahminler kesin değildir
Kasım 2026 itibarıyla bu tahmin aralığının içindeyiz. Ama "veri bitti" demek için erken. Tahminin hem stok hem talep tarafı geniş belirsizlik içerir, şirketlerin kapalı veri kaynakları ve yapay veri kullanımı ise dışarıdan tam olarak görülemez. Bu konudaki iddiaları okurken tarihine ve hangi varsayıma dayandığına dikkat edin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Token (belirteç) | Token | Modelin metni böldüğü en küçük parça: kelime, kelime parçası ya da işaret. |
| Token'layıcı | Tokenizer | Metni token'lara bölen program. |
| Sözlük | Vocabulary | Modelin tanıdığı bütün token'ların listesi. |
| Ön eğitim | Pretraining | Modelin büyük bir metin derlemi üzerinde sonraki token'ı tahmin ederek eğitildiği ilk aşama. |
| Kayıp | Loss | Modelin tahmininin doğru cevaptan ne kadar uzak olduğunu ölçen ceza puanı. |
| Eğitim token'ı | Training token | Eğitim boyunca modele gösterilen token; toplam sayısı veri miktarının ölçüsüdür. |
| Epoch | Epoch | Veri kümesinin bütününün modele bir kez baştan sona gösterilmesi. |
| Parametre başına token | Tokens per parameter | Eğitim token sayısının parametre sayısına oranı. |
| Çıkarım | Inference | Eğitilmiş modeli çalıştırıp cevap üretmek. |
| Yapay veri | Synthetic data | Bir modelin ürettiği ve başka bir modelin eğitiminde kullanılan metin. |

## Özet

::: tip Özet
- Token, modelin metni böldüğü parçadır. İngilizcede kabaca 1 token ≈ ¾ kelime; oran dile ve token'layıcıya göre değişir.
- Ön eğitimde her token bir "sıradaki parça ne?" sorusudur. Eğitim token sayısı, modelin bu soruyu kaç kez çözüp düzeltildiğini söyler.
- Eğitim verisi beş yılda yüz kattan fazla büyüdü: GPT-3 (2020) 300 milyar, Llama 3 (2024) 15 trilyonun üzerinde, Qwen3 (2025) yaklaşık 36 trilyon token.
- Görülen token sayısı, benzersiz token sayısı ile epoch sayısının çarpımıdır. Birkaç epoch'luk tekrar neredeyse yeni veri kadar işe yarar.
- Chinchilla (2022) eğitim hesabını en verimli kullanan oranı parametre başına yaklaşık 20 token olarak buldu. Çok kullanılacak küçük modeller, çıkarım maliyetini düşürmek için bunun çok üstünde eğitilir.
- Token sayısı kaliteyi söylemez. Filtreleme, tekrarların ayıklanması ve veri karışımı en az miktar kadar önemlidir.
- Herkese açık insan metninin 2026–2032 arasında eğitim için yetersiz kalabileceği tahmin ediliyor; tahmin geniş belirsizlik içerir.
:::

## Kaynaklar

- [Hoffmann ve ark. (2022): Training Compute-Optimal Large Language Models (arXiv)](https://arxiv.org/abs/2203.15556)
- [Llama Team, Meta (2024): The Llama 3 Herd of Models (arXiv)](https://arxiv.org/abs/2407.21783)
- [Meta AI: Introducing Meta Llama 3 (Nisan 2024)](https://ai.meta.com/blog/meta-llama-3/)
- [Muennighoff ve ark. (2023): Scaling Data-Constrained Language Models (arXiv)](https://arxiv.org/abs/2305.16264)
- [Villalobos ve ark.: Will we run out of data? Limits of LLM scaling based on human-generated data (arXiv)](https://arxiv.org/abs/2211.04325)
- [OpenAI Help Center: What are tokens and how to count them?](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them)
