---
title: Çok dilli modeller (Multilingual Models)
description: Çok dilli modellerin tanımı, eğitim verisinde dillerin payı, diller arası aktarım ve çok dillilik laneti, Türkçenin eklemeli yapısı ve token maliyeti, Türkçe büyük ve küçük harf sorunu, Türkçeye odaklanan modeller ve TurkishMMLU, model seçerken dikkat edilecekler.
---

# Çok dilli modeller (Multilingual Models)

Bir LLM'e Türkçe bir soru sorduğunuzda çoğu zaman düzgün bir Türkçe cevap alırsınız. Ama aynı model İngilizcede daha isabetli, daha hızlı ve daha ucuz çalışıyor olabilir. Bu sayfada bir modelin birden fazla dili nasıl öğrendiğini, dillerin eğitim verisinde ne kadar yer tuttuğunu ve Türkçenin bu tabloda nerede durduğunu göreceksiniz.

::: info Bu konuda
- Çok dilli model ne demek, "destekleniyor" sözü neyi anlatır?
- Eğitim verisinde dillerin payı: GPT-3 ve Llama 2'den gerçek rakamlar
- Diller arası aktarım ve çok dillilik laneti
- Türkçenin eklemeli yapısı ve token sayısına etkisi
- Token maliyeti: aynı metin neden Türkçede daha pahalı?
- Türkçe metinlerde büyük ve küçük harf tuzağı
- Türkçeye odaklanan modeller ve TurkishMMLU kıyaslama testi
- Çok dilli bir model seçerken nelere bakılır?
:::

## Çok dilli model nedir?

**Çok dilli model** (**multilingual model**), birden fazla dilde metin anlayabilen ve üretebilen dil modelidir. Bugün yaygın kullanılan büyük dil modellerinin (**LLM**) neredeyse hepsi bir ölçüde çok dillidir: İngilizce soruya İngilizce, Türkçe soruya Türkçe cevap verir, iki dil arasında çeviri yapar.

Bunun için ayrı ayrı "Türkçe modeli" ve "İngilizce modeli" kurulmaz. Tek bir model, eğitim sırasında birçok dilde yazılmış metinleri birlikte okur. Model bu metinlerden her dilin kelimelerini, dilbilgisini ve diller arasındaki karşılıkları kendi kendine çıkarır. Bir LLM'in metinden nasıl öğrendiğini [Büyük dil modelleri](./large-language-models) ve [Ön eğitim](./pretraining) konularında ayrıntılı olarak bulabilirsiniz.

Çok dilli modellerin kısa bir geçmişi vardır:

| Yıl | Model | Dil sayısı | Not |
| --- | --- | --- | --- |
| 2019 | XLM-R (Facebook AI) | 100 | 2 TB'tan fazla filtrelenmiş Common Crawl metniyle eğitildi. |
| 2024 | Llama 3.1 (Meta) | 8 resmi dil | Daha fazla dilde eğitildi, ama Türkçe resmi olarak desteklenen diller arasında yok. |
| 2025 | Qwen3 (Alibaba) | 119 dil ve lehçe | Bir önceki sürüm Qwen2.5'te bu sayı 29'du. |
| 2026 | Gemma 4 (Google DeepMind) | 140'tan fazla | Model kartına göre 140'tan fazla dille ön eğitim, 35'ten fazla dilde hazır destek. |

Tablonun son sütunu önemli bir ayrımı gösteriyor. Bir modelin bir dili **görmüş** olması ile o dili **desteklemesi** aynı şey değildir. Meta'nın Llama 3.1 model kartı, modelin sekiz resmi dilden daha geniş bir dil kümesiyle eğitildiğini, ama yalnızca İngilizce, Almanca, Fransızca, İtalyanca, Portekizce, Hintçe, İspanyolca ve Tayca için kalite ve güvenlik eşiklerinin doğrulandığını söyler. Türkçe bu listede yoktur. Model Türkçe cevap verebilir, ama üreticisi bu cevapların kalitesi için bir söz vermez.

::: tip Akılda tutun
"Model Türkçe biliyor" ile "model Türkçeyi destekliyor" farklı cümlelerdir. Destek, üreticinin o dil için kaliteyi ve güvenliği ölçtüğü anlamına gelir. Model kartında Türkçenin adı geçiyor mu, ona bakın.
:::

## Model dilleri nereden öğrenir?

Bir LLM bir dili, o dilde ne kadar metin okuduysa o kadar iyi öğrenir. İnternetteki metinlerin büyük çoğunluğu İngilizcedir. Bu yüzden eğitim verisi de, özel bir çaba gösterilmedikçe, İngilizce ağırlıklı olur.

OpenAI, 2020'de yayımlanan GPT-3'ün eğitim verisindeki dillerin payını kelime sayısı olarak paylaşmıştır. Tablo çarpıcıdır:

<LlmGpt3LanguageShareDiagram />

Kelimelerin yüzde 92,6'sı, yani yaklaşık 181 milyar kelime İngilizcedir. Türkçe yaklaşık 116 milyon kelimeyle yüzde 0,059'da kalır. Kabaca söylersek, model her 1.560 İngilizce kelimeye karşılık 1 Türkçe kelime okumuştur. Türkçe bu listede 20. sıradadır; Endonezce ile Hırvatçanın arasındadır.

Meta'nın 2023'te yayımladığı Llama 2 makalesi de benzer bir tablo verir. Verinin yüzde 89,7'si İngilizcedir. Makale, belgelerin yüzde 0,005'inden fazlasını oluşturan dilleri listeler. Almanca yüzde 0,17, Fransızca 0,16 ile başlayan bu listede Türkçe yoktur; yani Türkçe belgeler bu eşiğin altında kalmıştır. Makale açıkça "İngilizce ağırlıklı bir eğitim derlemi, modelin başka dillerde kullanıma uygun olmayabileceği anlamına gelir" der.

Yeni modellerde bu tablo değişiyor. Qwen3'ün 119 dile, Gemma 4'ün 140'tan fazla dile çıkması, üreticilerin artık İngilizce dışındaki veriye bilerek pay ayırdığını gösteriyor. Ama birçok üretici, Kasım 2026 itibarıyla, dil başına veri oranlarını yayımlamıyor. Eğitim verisinin nasıl toplandığını ve karıştırıldığını [Veri küratörlüğü](./data-curation) ve [Eğitim derlemi](./training-corpus) konularında bulabilirsiniz.

::: warning Az veri, zayıf bilgi demektir
Bir dilin eğitim verisindeki payı küçükse, model o dilde daha çok dilbilgisi hatası yapar, deyimleri yanlış kullanır ve o dilin kültürüne ait bilgileri (Türk tarihi, yasaları, yer adları) daha az bilir. Akıcı görünen bir Türkçe cevap, yanlış bir bilgi içerebilir. Türkçe kullanılacak bir uygulamada modeli mutlaka Türkçe örneklerle sınayın.
:::

## Diller arası aktarım

Bu kadar az Türkçe okumuş bir model Türkçede nasıl bu kadar iyi olabiliyor? Cevabın bir kısmı **diller arası aktarım** (**cross-lingual transfer**) adı verilen olgudadır.

Model "su kaynar" bilgisini İngilizce metinlerden binlerce kez okur. Türkçe metinlerden ise "su" ve "kaynamak" kelimelerinin anlamını öğrenir. İç temsilinde bu iki dilin kavramları birbirine yakın yerlere düşerse, İngilizceden öğrendiği bilgiyi Türkçe bir soruya da uygulayabilir. Bir insanın İngilizce bir kitaptan öğrendiği bir bilgiyi Türkçe anlatabilmesine benzer.

Bu aktarımın bir bedeli de vardır. Bir modelin bilgiyi sakladığı sayılara **parametre** denir; bunları [Model parametreleri](./model-parameters) konusunda göreceksiniz. Parametre sayısı sabitse, modele daha çok dil eklemek her dile düşen kapasiteyi azaltır. XLM-R'yi tanıtan 2019 tarihli makale (Conneau ve arkadaşları) bu dengeyi ölçtü ve buna **çok dillilik laneti** (**curse of multilinguality**) adını verdi:

- Az sayıda dil eklemek, özellikle az verisi olan dillerin performansını artırır. Diller birbirinden öğrenir.
- Belli bir noktadan sonra yeni dil eklemek, bütün dillerin performansını düşürmeye başlar. Kapasite dillere bölündükçe her birine daha az düşer.
- Modeli büyütmek bu düşüşün bir kısmını telafi eder.

Bugünkü büyük modeller, yüz milyarlarca parametreleriyle bu sınıra eski modellerden çok daha geç ulaşır. Küçük modellerde ise etki hala belirgindir. Telefonda çalışan 1 milyar parametrelik bir modelin Türkçesi, aynı ailenin büyük modelinin Türkçesinden belirgin biçimde zayıf olabilir. Küçük modelleri [Küçük dil modelleri](./small-language-models) konusunda ele alıyoruz.

::: tip Akılda tutun
Diller birbirine bilgi aktarır, ama aynı kapasiteyi de paylaşır. Küçük bir modelde her yeni dil, diğer dillerden bir parça alır.
:::

## Türkçe neden özel bir durum?

LLM'ler metni kelime kelime değil, parça parça işler. Bu parçalara **token** denir (Türkçe karşılığı olarak "belirteç" de kullanılır). Bir token bazen bütün bir kelimedir ("ev"), bazen bir kelimenin parçasıdır ("ler"), bazen tek bir harftir. Metni token'lara bölen programa **tokenizer** denir. Modelin bildiği bütün token'ların listesine de **sözlük** (**vocabulary**) denir; sözlüğün nasıl oluşturulduğunu [Tokenizasyon hattı](./tokenization-pipeline) ve [Sözlük boyutu](./vocabulary-size) konularında bulabilirsiniz.

Tokenizer'ın sözlüğü, eğitim verisinde sık görülen parçalardan oluşur. Veri İngilizce ağırlıklıysa sözlük de İngilizce parçalarla dolar. İngilizce kelimelerin çoğu sözlükte tek parça halinde bulunur. Türkçe kelimeler ise daha çok parçaya bölünür.

Türkçede bu etki iki kat büyür, çünkü Türkçe **eklemeli** (**agglutinative**) bir dildir. Kelimeler, köke art arda ekler eklenerek kurulur. İngilizcede birkaç kelimeyle söylenen bir anlam, Türkçede tek bir kelimeye sığar:

| Türkçe | Biçimbirimler | İngilizce karşılığı |
| --- | --- | --- |
| evlerimizden | ev + ler + imiz + den | from our houses |
| gelemedik | gel + e + me + di + k | we could not come |
| Avrupalılaştıramadıklarımızdan | Avrupa + lı + laş + tır + ama + dık + lar + ımız + dan | from those whom we could not Europeanize |

**Biçimbirim** (**morpheme**), anlam taşıyan en küçük dil birimidir: "ev" bir kök, "ler" çoğul eki, "imiz" iyelik eki, "den" ayrılma ekidir. İdeal bir Türkçe tokenizer kelimeyi bu sınırlardan bölerdi. Gerçek tokenizer'lar ise kelimeyi, sözlüğünde hangi parçalar varsa onlara böler. Bu parçalar biçimbirimlerle örtüşmek zorunda değildir.

<LlmTurkishTokenSplitDiagram />

Bu farkı küçük bir Python programıyla görelim. Aşağıdaki kod iki uydurma sözlük kullanıyor. İlkinde Türkçenin yaygın ekleri yok; ikincisinde var. Kelimeyi bölmek için basit bir kural uyguluyoruz: kelimenin başından başlayıp sözlükte bulunan **en uzun** parçayı al, sonra kalan kısımla devam et. Gerçek tokenizer'lar daha karmaşık çalışır, ama sonuç benzerdir.

```python
harfler = set("abcdefghijklmnoprstuvyzçğıöşü")
ingilizce_agirlikli = harfler | {
    "we", "could", "not", "come", "from", "our", "houses",
    "ev", "den", "me",
}
turkce_ekli = ingilizce_agirlikli | {"ler", "imiz", "gel", "e", "dik"}

def parcala(kelime, sozluk):
    parcalar = []
    bas = 0
    while bas < len(kelime):
        for son in range(len(kelime), bas, -1):   # en uzun parçadan başla
            if kelime[bas:son] in sozluk:
                parcalar.append(kelime[bas:son])
                bas = son
                break
    return parcalar

def token_say(cumle, sozluk):
    return sum(len(parcala(k, sozluk)) for k in cumle.split())

print(parcala("evlerimizden", ingilizce_agirlikli))
# → ['ev', 'l', 'e', 'r', 'i', 'm', 'i', 'z', 'den']
print(parcala("evlerimizden", turkce_ekli))
# → ['ev', 'ler', 'imiz', 'den']

ingilizce = "we could not come from our houses"
turkce = "evlerimizden gelemedik"
for ad, sozluk in [("İngilizce ağırlıklı", ingilizce_agirlikli),
                   ("Türkçe ekli", turkce_ekli)]:
    en = token_say(ingilizce, sozluk)
    tr = token_say(turkce, sozluk)
    print(f"{ad}: EN={en}, TR={tr}, oran={tr / en:.2f}")
# → İngilizce ağırlıklı: EN=7, TR=17, oran=2.43
# → Türkçe ekli: EN=7, TR=8, oran=1.14
```

`parcala` fonksiyonu, `bas` konumundan başlayarak kelimenin mümkün olan en uzun dilimini dener ve her seferinde bir harf kısaltır. Sözlükte bulduğu ilk dilimi alır ve oradan devam eder. Örnekteki her harf sözlükte olduğu için en kötü durumda kelime harflerine ayrılır, ama döngü hiçbir zaman takılmaz.

İngilizce ağırlıklı sözlükle "evlerimizden" dokuz parçaya bölünür: "ev" ve "den" sözlükte vardır, ama "ler" ve "imiz" olmadığı için aradaki kısım harf harf ayrılır. "gelemedik" de sekiz parçaya bölünür. Aynı anlamı taşıyan iki cümleden İngilizcesi 7, Türkçesi 17 token tutar; oran 2,43'tür. Türkçe ekleri sözlüğe eklediğimizde Türkçe cümle 8 token'a iner ve oran 1,14'e düşer. Değişen tek şey sözlüktür: metin aynıdır.

::: tip Akılda tutun
Bir dilin token maliyetini belirleyen şey, tokenizer'ın sözlüğünde o dile ait ne kadar parça bulunduğudur. Sözlük de eğitim verisinden çıkar. Az veri, daha çok parçalanma demektir.
:::

## Token maliyeti

Token sayısının üç somut sonucu vardır:

1. **Ücret.** Kapalı ağırlıklı modellerin API'leri token başına ücret alır. Aynı anlamı taşıyan bir metin daha çok token tutuyorsa, daha pahalıdır.
2. **Bağlam penceresi.** Bir modelin aynı anda okuyabileceği token sayısı sınırlıdır; buna **bağlam penceresi** denir. Ayrıntılar [Bağlam uzunluğu](./context-length) konusunda. Türkçe bir belge daha çok token tutuyorsa, pencereye daha az Türkçe metin sığar.
3. **Hız.** Model cevabı token token üretir. Aynı cevap daha çok token tutuyorsa, daha geç biter. Üretimin nasıl ilerlediğini [Özbağlanımlı modelleme](./autoregressive-modeling) konusunda görebilirsiniz.

Bu konu araştırmacıların da dikkatini çekti. Petrov ve arkadaşlarının 2023'te NeurIPS'te yayımlanan çalışması, aynı metnin farklı dillere çevirilerinin token sayıları arasında bazı durumlarda **15 kata varan** farklar bulunduğunu gösterdi. Çok dilli olarak tasarlanmış tokenizer'larda bile farklar kayboluyor değildi. Ahia ve arkadaşlarının yine 2023 tarihli çalışması, birbirinden çok farklı 22 dili inceledi ve token başına ücretlendirmenin birçok dilin konuşucularını "daha çok ödeyip daha kötü sonuç alan" bir duruma soktuğunu gösterdi.

Bir örnekle maliyeti hesaplayalım. Aşağıdaki programda kelime başına token oranları **varsayımdır**: İngilizce için 1,3, Türkçe için 2,2. Gerçek oran tokenizer'a, metnin konusuna ve yazım tarzına göre değişir. Milyon token başına 2 dolar fiyat da uydurmadır.

```python
fiyat_milyon_token = 2.00          # dolar, örnek fiyat
aylik_metin_kelime = 5_000_000     # ayda işlenen kelime sayısı

for dil, token_kelime in [("İngilizce", 1.3), ("Türkçe", 2.2)]:
    token = aylik_metin_kelime * token_kelime
    maliyet = token / 1_000_000 * fiyat_milyon_token
    print(f"{dil:10} {token:>12,.0f} token  {maliyet:6.2f} $")
# → İngilizce     6,500,000 token   13.00 $
# → Türkçe       11,000,000 token   22.00 $
```

Aynı miktarda içerik, bu varsayımlarla Türkçede yüzde 69 daha pahalıdır (22 / 13 ≈ 1,69). Fark bir ayda küçük görünebilir; ama milyonlarca kullanıcısı olan bir uygulamada bütçeyi doğrudan etkiler.

::: warning Varsayılan oranlara güvenmeyin
"Bir token yaklaşık dörtte üç kelimedir" gibi pratik kurallar İngilizce metinler için söylenmiştir. Türkçede aynı kural tutmaz. Maliyet ve bağlam hesabı yapacaksanız, kendi Türkçe metinlerinizden bir örneği kullanacağınız modelin tokenizer'ıyla sayın. Sağlayıcıların çoğu bunun için bir token sayma aracı ya da API uç noktası sunar.
:::

Yeni model ailelerinin çoğu, sözlüklerini büyüterek bu farkı azaltmaya çalışıyor. Büyük bir sözlük, daha çok dilin yaygın parçalarına yer açar. Örneğin Gemma 4'ün sözlüğü 262 bin token'dır. Ama büyük bir sözlüğün de bir bedeli vardır: her token için modelde ayrı bir satır parametre tutulur. Bu dengeyi [Sözlük boyutu](./vocabulary-size) konusunda bulabilirsiniz.

## Türkçe metinlerde büyük ve küçük harf tuzağı

Çok dilli bir sistem kurarken metni önce bir **normalleştirme** (**normalization**) adımından geçirmek yaygındır: büyük harfleri küçültmek, fazla boşlukları silmek gibi. Türkçe burada bilinen bir tuzak barındırır. Türkçede dört ayrı "i" harfi vardır: I, ı, İ, i. Çoğu programlama dili ise büyük-küçük harf dönüşümünde İngilizce kurallarını uygular.

Python'un `str.lower()` metodu bunun tipik bir örneğidir:

```python
print("ISPARTA".lower())            # → isparta
print(ascii("İSTANBUL".lower()))    # → 'i\u0307stanbul'
print(len("İSTANBUL"), len("İSTANBUL".lower()))  # → 8 9
```

İlk satırda "I" harfi "ı" değil "i" olur: "ISPARTA", Türkçe kurallarına göre "ısparta" olmalıydı. İkinci satırda daha sinsi bir şey olur. "İ" harfi, Unicode kurallarına göre "i" artı bir **birleşik nokta** (**combining dot above**, `\u0307`) işaretine çevrilir. Ekranda "istanbul" gibi görünür, ama aslında 9 karakterdir. `ascii()` fonksiyonu bu görünmez karakteri kaçış dizisi olarak gösterir.

Türkçe metinler için kuralı kendiniz uygulayabilirsiniz:

```python
def turkce_kucult(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()

print(turkce_kucult("ISPARTA"))     # → ısparta
print(turkce_kucult("İSTANBUL"))    # → istanbul
```

Fonksiyon önce Türkçeye özgü iki büyük harfi elle doğru küçük harflere çevirir, sonra geri kalan harfleri `lower()` ile küçültür. Sıra önemlidir: `lower()` önce çalışsaydı "I" harfi çoktan "i" olmuş olurdu.

::: warning Görünmez karakterler eşleşmeyi bozar
"İSTANBUL" kelimesini `lower()` ile küçültüp bir listede "istanbul" diye aradığınızda eşleşme bulamazsınız, çünkü iki metin aynı görünse de farklı karakterlerden oluşur. Aynı sorun, bir veri kümesinde yinelenen kayıtları ararken ya da bir tokenizer'a metin hazırlarken de çıkar. Türkçe metni normalleştirirken dili bilen bir dönüşüm kullanın ve sonucu `ascii()` ya da `len()` ile kontrol edin.
:::

## Türkçeye odaklanan modeller ve kıyaslama testleri

Genel amaçlı modellerin yanında, Türkçe için ayrıca eğitilmiş ya da uyarlanmış modeller de vardır. Bunların bir kısmı sıfırdan Türkçe metinle eğitilir; çoğu ise var olan bir modelin Türkçe metinle eğitime devam edilmesiyle elde edilir. Bu ikinci yönteme [Sürdürülen ön eğitim](./continued-pretraining) denir. Hugging Face'te yayımlanmış birkaç örnek:

| Model | Hazırlayan | Büyüklük | Temel aldığı model |
| --- | --- | --- | --- |
| BERTurk (`bert-base-turkish-cased`) | dbmdz | yaklaşık 111 milyon parametre | Sıfırdan Türkçe; metin üretmez, metni anlamaya yöneliktir |
| [TURNA](https://arxiv.org/abs/2401.14373) (Ocak 2024) | Boğaziçi Üniversitesi araştırmacıları | yaklaşık 1,1 milyar | Sıfırdan Türkçe; kodlayıcı-kod çözücü (UL2) |
| Trendyol LLM 7B (2024) | Trendyol | yaklaşık 7,3 milyar | Llama 2 7B üzerine Türkçe eğitim |
| Turkish-Llama-8b (2024) | YTÜ COSMOS | yaklaşık 8 milyar | Llama 3 8B üzerine Türkçe eğitim |

BERTurk, metin üretmek yerine sınıflandırma ve bilgi çıkarma gibi işler için kullanılan bir modeldir; bu tür modellerin yapısını [BERT mimarisi](./bert-architecture) konusunda bulabilirsiniz. TURNA ise girdiyi okuyan ve çıktıyı üreten iki ayrı parçadan oluşan bir [Kodlayıcı-kod çözücü](./encoder-decoder-models) modelidir.

Bir modelin Türkçede ne kadar iyi olduğunu ölçmek için **kıyaslama testleri** (**benchmark**) kullanılır. Türkçe için öne çıkan örneklerden biri **TurkishMMLU**'dur. Yüksel ve arkadaşlarının hazırladığı ve EMNLP 2024 Findings'te yayımlanan bu test, Türk lise müfredatından alınmış 9 konuda 10.000'den fazla çoktan seçmeli soru içerir: fen bilimleri, matematik, Türk edebiyatı, Türkiye Cumhuriyeti tarihi gibi. Sorular makine çevirisiyle İngilizceden aktarılmamış, müfredat uzmanlarınca doğrudan Türkçe yazılmıştır.

Makalenin 2024'teki sonuçlarından birkaçı (soruların bir alt kümesi, her soruya 5 çözülmüş örnek verilerek; bu yöntemi [Az örnekle öğrenme](./few-shot-learning) konusunda bulabilirsiniz):

| Model | Doğruluk |
| --- | --- |
| GPT-4o (kapalı ağırlıklı) | %83,1 |
| Llama-3 70B-Instruct (açık ağırlıklı modellerin en iyisi) | %67,3 |
| Llama-3 8B-Instruct | %46,4 |
| Trendyol LLM 7B (Türkçeye uyarlanmış) | %34,1 |
| Llama-2 7B (Trendyol LLM'in temeli) | %22,3 |

Tablo iki şey söyler. Birincisi, Türkçeye uyarlamak işe yarar: Trendyol LLM, temel aldığı Llama-2 7B'yi belirgin biçimde geçmiştir. İkincisi, temel modelin kendisi de çok önemlidir: daha yeni bir genel model olan Llama-3 8B, Türkçeye özel uyarlanmamış olmasına rağmen Trendyol LLM'den yüksek puan almıştır. Dört şıklı sorularda rastgele tahminin başarısının %25 olduğunu da hatırlayın.

::: warning Kıyaslama sonuçları hızla eskir
Yukarıdaki sonuçlar 2024 modellerine aittir; Kasım 2026'da kullanılan modeller bunlardan çok daha yenidir. Ayrıca bir test yayımlandıktan sonra soruları internete yayılabilir ve yeni modellerin eğitim verisine karışabilir; buna [Veri kirlenmesi](./data-contamination) denir. Bir kıyaslama puanını, kendi işinize benzeyen Türkçe örneklerle yaptığınız denemenin yerine koymayın. Değerlendirme yöntemlerini [Model değerlendirme ve doğrulama](./model-evaluation) konusunda bulabilirsiniz.
:::

## Çok dilli bir model seçerken

Türkçe çalışacak bir uygulama için model seçerken şu soruları sırayla sorun:

1. **Model kartı Türkçeyi destekliyor mu?** Destek listesinde Türkçe varsa, üretici bu dil için kaliteyi ölçmüştür. Yoksa model Türkçe konuşabilir, ama sonuç sizin sorumluluğunuzdadır.
2. **Tokenizer Türkçeyi nasıl bölüyor?** Kendi metinlerinizden bir örneği tokenizer'a verin ve kelime başına kaç token düştüğünü ölçün. Bu oran hem maliyeti hem de bağlam penceresine sığan metin miktarını belirler.
3. **Kendi işinizde nasıl?** Genel bir kıyaslama testinde yüksek puan alan model, sizin alanınızda (hukuk metinleri, müşteri yazışmaları, tıbbi notlar) zayıf kalabilir. Gerçek örneklerinizden küçük bir test kümesi hazırlayın ve modelleri onunla karşılaştırın.
4. **Yetmiyorsa ne yapılabilir?** Modele birkaç Türkçe örnek göstermek ([Bağlam içi öğrenme](./in-context-learning)) çoğu zaman ilk ve en ucuz adımdır. Daha fazlası gerekirse açık ağırlıklı bir modeli Türkçe verilerle eğitmeye devam edebilirsiniz; bunun için modelin ağırlıklarına erişebilmeniz gerekir ([Açık ağırlıklı modeller](./open-weight-models)).

::: danger Güvenlik ayarları her dilde aynı güçte olmayabilir
Modeller zararlı isteklere karşı eğitilirken bu eğitim çoğunlukla belli dillerde yapılır ve sınanır. Meta, Llama 3.1 model kartında modelin desteklenmeyen dillerde sohbet için kullanılmasını, ince ayar ve ek kontroller kurulmadan "kesinlikle önermediğini" yazar. Desteklenmeyen bir dilde model, İngilizcede reddettiği bir isteği yerine getirebilir ya da daha çok uydurma bilgi üretebilir. Türkçe bir uygulamayı kullanıma açmadan önce zararlı istekleri ve uç durumları Türkçe olarak sınayın.
:::

::: tip Akılda tutun
Model seçimini model kartıyla başlatın, kendi Türkçe metinlerinizle bitirin. Destek listesi, token oranı ve kendi test kümeniz, genel bir kıyaslama puanından daha çok şey söyler.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Çok dilli model | multilingual model | Birden fazla dilde metin anlayan ve üreten model. |
| Token (belirteç) | token | Modelin metni işlerken kullandığı parça: bir kelime, kelime parçası ya da harf. |
| Tokenizer | tokenizer | Metni token'lara bölen program. |
| Sözlük | vocabulary | Modelin bildiği bütün token'ların listesi. |
| Diller arası aktarım | cross-lingual transfer | Bir dilde öğrenilen bilginin başka bir dilde kullanılabilmesi. |
| Çok dillilik laneti | curse of multilinguality | Sabit kapasiteli bir modele çok dil eklendikçe dil başına performansın düşmesi. |
| Eklemeli dil | agglutinative language | Kelimeleri köke art arda ekler getirerek kuran dil; Türkçe bunun örneğidir. |
| Biçimbirim | morpheme | Anlam taşıyan en küçük dil birimi: kök ya da ek. |
| Normalleştirme | normalization | Metni işlemeden önce tek bir biçime getirme: harf küçültme, boşluk temizleme. |
| Kıyaslama testi | benchmark | Modelleri aynı sorularla karşılaştırmak için hazırlanmış test kümesi. |
| Sürdürülen ön eğitim | continued pretraining | Eğitilmiş bir modelin yeni metinlerle (ör. Türkçe) eğitilmeye devam edilmesi. |

## Özet

::: tip Özet
- Bugünkü LLM'lerin çoğu çok dillidir, ama bir dili görmüş olmak o dili desteklemek demek değildir. Llama 3.1'in sekiz resmi dili arasında Türkçe yoktur.
- Eğitim verisi İngilizce ağırlıklıdır. GPT-3'te kelimelerin yüzde 92,6'sı İngilizce, yüzde 0,059'u Türkçedir; Llama 2'de Türkçe yüzde 0,005 eşiğinin altında kalmıştır.
- Diller arası aktarım, az verili dillerin büyük dillerden öğrenmesini sağlar. Çok dillilik laneti ise sabit kapasitenin dillere bölünmesidir; küçük modellerde etkisi daha belirgindir.
- Türkçe eklemeli bir dildir. İngilizce ağırlıklı bir sözlük Türkçe kelimeleri çok parçaya böler; bu da ücreti artırır, bağlam penceresini doldurur ve üretimi yavaşlatır.
- Python'un `lower()` metodu Türkçe "I" ve "İ" harflerini yanlış küçültür; Türkçe metni dili bilen bir dönüşümle normalleştirin.
- TurkishMMLU gibi testler Türkçe yeteneği ölçer, ama sonuçlar hızla eskir. Son kararı kendi Türkçe test kümenizle verin.
:::

## Kaynaklar

- [Petrov ve ark. (2023): Language Model Tokenizers Introduce Unfairness Between Languages](https://arxiv.org/abs/2305.15425)
- [Ahia ve ark. (2023): Do All Languages Cost the Same? Tokenization in the Era of Commercial Language Models](https://arxiv.org/abs/2305.13707)
- [Conneau ve ark. (2019): Unsupervised Cross-lingual Representation Learning at Scale (XLM-R)](https://arxiv.org/abs/1911.02116)
- [Yüksel ve ark. (2024): TurkishMMLU: Measuring Massive Multitask Language Understanding in Turkish](https://arxiv.org/abs/2407.12402)
- [Touvron ve ark. (2023): Llama 2: Open Foundation and Fine-Tuned Chat Models](https://arxiv.org/abs/2307.09288)
- [OpenAI gpt-3 deposu: eğitim verisindeki dillerin kelime sayıları](https://github.com/openai/gpt-3/blob/master/dataset_statistics/languages_by_word_count.csv)
