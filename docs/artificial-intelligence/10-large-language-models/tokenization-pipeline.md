---
title: Tokenizasyon hattı (Tokenization Pipeline)
description: Metnin token kimliklerine dönüşme adımları, Unicode normalleştirme ve Türkçe I/İ sorunu, ön bölme, BPE'nin fikri ve Türkçe mini derlemde Python ile BPE eğitimi, evlerimizden kelimesinin bölünmesi, özel token'lar, bayt düzeyinde BPE, SentencePiece ve Türkçenin token maliyeti.
---

# Tokenizasyon hattı (Tokenization Pipeline)

Bir dil modeli harfleri ya da kelimeleri değil, sayıları işler. "Evlerimizden okula!" cümlesi modele girmeden önce `[0, 42, 36, 30, 3, 2, 1]` gibi bir sayı listesine dönüşmelidir. Bu dönüşümü yapan araca tokenizer, geçtiği adımların bütününe tokenizasyon hattı (**tokenization pipeline**) denir. Bu sayfada hattın her adımını görecek, Türkçe küçük bir derlem üzerinde kendi BPE tokenizer'ınızı Python ile eğitecek ve sondan eklemeli bir kelimenin nasıl parçalandığını izleyeceksiniz.

::: info Bu konuda
- Token nedir, metin neden sayılara çevrilir?
- Hattın dört adımı: normalleştirme, ön bölme, model, son işlem
- Unicode normalleştirme ve Türkçedeki I/İ tuzağı
- Ön bölme: metni kelimelere ve noktalamaya ayırmak
- BPE: en sık çifti birleştirerek sözlük kurmak (Python ile)
- "evlerimizden" kaç token eder?
- Özel token'lar, bilinmeyen token ve bayt düzeyinde BPE
- SentencePiece ve Türkçenin token maliyeti
:::

## Token nedir?

Token (Türkçede "belirteç" de denir), bir dil modelinin okuduğu ve ürettiği en küçük metin birimidir. Bir token bir kelime ("ev"), bir kelime parçası ("ler"), tek bir harf ya da bir noktalama işareti ("!") olabilir. Modelin tanıdığı bütün token'ların listesine sözlük (**vocabulary**) denir. Sözlükteki her token'ın bir sıra numarası vardır; bu numaraya token kimliği (**token ID**) denir.

Model içeride yalnızca bu kimliklerle çalışır. Her kimlik, modelin içinde gömme vektörü (**embedding**) denen uzun bir sayı listesine çevrilir ve hesaplar bu sayılarla yapılır. Bir kütüphanede kitapların raf numaralarıyla bulunması gibi düşünebilirsiniz: kütüphaneci kitabın içeriğini değil, numarasını kullanır. Token'ların vektöre nasıl çevrildiği [Token gömme vektörleri](../16-embeddings-and-vector-databases/token-embeddings) konusunda ayrıntılı anlatılır.

Metni neden harflere ya da kelimelere değil de parçalara böleriz?

- **Harf harf bölmek** sözlüğü küçük tutar, ama dizileri çok uzatır. Model aynı metni işlemek için çok daha fazla adım atar.
- **Kelime kelime bölmek** dizileri kısa tutar, ama sözlüğü patlatır. Türkçede tek bir kökten "evler", "evlerimiz", "evlerimizden", "evlerimizdekiler" gibi yüzlerce biçim türer. Sözlükte olmayan bir kelime geldiğinde model ne yapacağını bilemez.
- **Alt kelime** (**subword**) birimleri arada bir yol bulur: sık kelimeler tek token olur, seyrek kelimeler tanıdık parçalara bölünür.

Alt kelime fikrini LLM dünyasına taşıyan çalışma, Rico Sennrich, Barry Haddow ve Alexandra Birch'ün 2016'da ACL konferansında yayımladığı makaledir. Makale, nadir ve bilinmeyen kelimeleri alt kelime birimleri dizisi olarak kodlamayı önerdi ve bunun için bir veri sıkıştırma yöntemi olan BPE'yi uyarladı. Bu yöntemle makine çevirisinde WMT 2015 İngilizce-Almanca görevinde 1,1, İngilizce-Rusça görevinde 1,3 BLEU puanlık iyileşme raporlandı (BLEU, çeviri kalitesini ölçen bir puandır).

Sözlüğün kaç token içerdiği bir tasarım kararıdır. Meta, Nisan 2024'te yayımladığı Llama 3'ün tokenizer'ının 128 bin token'lık bir sözlük kullandığını açıkladı. Bu kararın etkileri [Sözlük boyutu](./vocabulary-size) konusunda anlatılır.

::: tip Akılda tutun
Model metni değil, token kimliklerini işler. Alt kelime token'ları, harf harf bölmenin uzunluğu ile kelime kelime bölmenin sözlük patlaması arasında bir orta yoldur.
:::

## Hattın dört adımı

Hugging Face'in tokenizers kütüphanesinin belgeleri, bir metnin kodlanırken geçtiği adımları dört başlıkta toplar:

1. **Normalleştirme** (**normalization**): Metni temizler ve tek tip hale getirir. Unicode biçimini birleştirmek, gereksiz boşlukları atmak, gerekiyorsa küçük harfe çevirmek gibi.
2. **Ön bölme** (**pre-tokenization**): Metni kelimelere ve noktalamaya ayırır. Bu parçalar, son token'ların sınırlarını belirler: bir token iki kelimeye taşamaz.
3. **Model**: Eğitilmiş algoritma (BPE, WordPiece ya da Unigram) her parçayı sözlükteki token'lara böler ve kimliklerine çevirir. Hattın eğitim gerektiren tek adımı budur.
4. **Son işlem** (**post-processing**): Başa ve sona özel token'lar ekler.

Ters yönde, modelin ürettiği kimlikleri metne çeviren işleme kod çözme (**decoding**) denir.

<LlmTokenizationPipelineDiagram />

Şekildeki her satır, bu sayfanın sonunda yazacağınız küçük tokenizer'ın gerçek çıktısıdır. Şimdi adımları tek tek inceleyelim.

## 1. Normalleştirme

Bilgisayarda aynı görünen iki metin, farklı baytlardan oluşabilir. Tokenizer bu farkı görür ve aynı kelimeyi farklı token'lara böler. Normalleştirmenin işi bu farkları ortadan kaldırmaktır.

### Türkçe I ve İ

İlk tuzak Türkçeye özgüdür. Çoğu programlama dilinin küçük harfe çevirme işlemi İngilizce kurallarını uygular: "I" harfini "i" yapar. Türkçede ise "I"nın küçüğü "ı", "İ"nin küçüğü "i"dir:

```python
import unicodedata

print("ILIK".lower())                 # → ilik
kucuk = "İSTANBUL".lower()
print(len("İSTANBUL"), len(kucuk))    # → 8 9
print(ascii(kucuk))                   # → 'i\u0307stanbul'

def turkce_kucuk(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()

print(turkce_kucuk("ILIK İSTANBUL"))  # → ılık istanbul
```

"ILIK" kelimesi "ilik"e dönüştü; anlam tamamen değişti. "İSTANBUL" ise 8 karakterden 9 karaktere çıktı. `ascii()` fonksiyonu, görünmeyen karakterleri kaçış dizisi olarak gösterir: Python "İ" harfini "i" ile onun üstüne binen ayrı bir nokta işaretine (`\u0307`) çevirmiştir. Ekranda "istanbul" gibi görünen bu metin, gerçek "istanbul" kelimesiyle eşleşmez. `turkce_kucuk` fonksiyonu iki harfi önce kendisi çevirerek sorunu çözer.

::: warning Türkçe metinde küçük harfe çevirmeye dikkat edin
Küçük harfe çeviren bir tokenizer ya da bir veri temizleme adımı, "IŞIK" kelimesini "işik"e, "İzmir"i görünmez bir nokta taşıyan bir diziye çevirebilir. Bu hatalar gözle fark edilmez ama tokenizer'ın böldüğü parçaları ve dolayısıyla modelin öğrendiklerini bozar. Büyük LLM tokenizer'larının çoğu, büyük harf bilgisini korumak için metni zaten küçük harfe çevirmez; ama veri temizleme ve tekilleştirme adımlarında küçük harfe çevirme sık yapılır. Kendi verinizi işlerken Türkçe harf kurallarını açıkça uygulayın ve sonucu `ascii()` ile kontrol edin.
:::

### Unicode biçimleri

İkinci tuzak Unicode'un kendisindedir. "ş" harfi bilgisayarda iki şekilde yazılabilir: tek bir hazır karakter olarak ya da "s" harfi ile onun altına binen ayrı bir çengel işareti olarak. İkisi ekranda aynı görünür. Unicode standardı bu iki biçimi birbirine çevirmek için normalleştirme biçimleri tanımlar. NFC birleşik biçimi, NFD ayrık biçimi seçer:

```python
import unicodedata

birlesik = "ş"
ayrik = unicodedata.normalize("NFD", birlesik)
print(len(birlesik), len(ayrik))                          # → 1 2
print(ascii(ayrik))                                       # → 's\u0327'
print(birlesik == ayrik)                                  # → False
print(unicodedata.normalize("NFC", ayrik) == birlesik)    # → True
```

Ayrık biçimde "ş", "s" ve `\u0327` (alttaki çengel) olmak üzere iki karakterdir. İki biçim `==` ile karşılaştırıldığında eşit çıkmaz. NFC'ye çevrildiğinde ise birleşik biçimle aynı olur. Bir web sayfasından gelen metin, bir Mac'te yazılmış bir dosya adı ya da bir PDF'ten kopyalanan bir paragraf farklı biçimlerde olabilir. Normalleştirme adımı bunları tek biçime getirir.

::: tip Akılda tutun
Normalleştirme, aynı görünen metinlerin aynı baytlara dönüşmesini sağlar. Türkçe için iki kural: Unicode biçimini tek tipe getirin (genellikle NFC) ve I/İ harflerini Türkçe kurallarına göre işleyin.
:::

## 2. Ön bölme

Ön bölme, metni token'ların sınırlarını belirleyen parçalara ayırır. En basit yol boşluklardan bölmektir, ama noktalama işaretleri kelimelere yapışık kalır. Düzenli ifadelerle daha iyi sonuç alınır:

```python
import re

metin = "Ankara'ya 2024'te 3 kez gittim, değil mi?"
print(metin.split())
print(re.findall(r"\w+|[^\w\s]", metin))
print(re.findall(r" ?\w+| ?[^\w\s]+", metin))
```

```text
["Ankara'ya", "2024'te", '3', 'kez', 'gittim,', 'değil', 'mi?']
['Ankara', "'", 'ya', '2024', "'", 'te', '3', 'kez', 'gittim', ',', 'değil', 'mi', '?']
['Ankara', "'", 'ya', ' 2024', "'", 'te', ' 3', ' kez', ' gittim', ',', ' değil', ' mi', '?']
```

`split()` yalnızca boşluklardan böler; "gittim," ve "mi?" noktalamalarıyla kalır. İkinci desen, `\w+` ile harf ve rakam dizilerini, `[^\w\s]` ile harf, rakam ya da boşluk olmayan tek tek karakterleri yakalar. Kesme işareti de ayrı bir parça olur. Üçüncü desen, kelimenin önündeki boşluğu kelimeye ekler (` 2024`, ` kez`). GPT-2 gibi modellerin tokenizer'ları buna benzer bir yaklaşımla boşluğu token'ın bir parçası olarak saklar. Böylece kod çözerken kelimelerin arasına boşluk koymak için ek bir kural gerekmez.

Ön bölmenin kuralları, tokenizer'ın neyi öğrenebileceğini belirler. Örneğin sayıları tek tek rakamlara bölen bir ön bölme, modelin "2024" gibi sayıları rakam rakam görmesini sağlar.

## 3. Model: BPE

Hattın kalbi, parçaları token'lara bölen modeldir. En yaygın algoritma BPE'dir (**byte pair encoding**). BPE, Philip Gage'in 1994'te bir veri sıkıştırma yöntemi olarak tanımladığı algoritmadır; Sennrich ve arkadaşları onu 2016'da alt kelime birimleri üretmek için uyarladı.

BPE'nin eğitimi şöyle çalışır:

1. Derlemdeki her kelimeyi harflerine bölün. Başlangıç sözlüğü, derlemdeki harflerdir.
2. Bütün kelimelerde yan yana duran harf çiftlerini sayın. Her kelime, derlemde kaç kez geçiyorsa o kadar sayılır.
3. En sık çifti tek bir yeni token olarak birleştirin ve bu birleştirmeyi (**merge**) kaydedin.
4. İstenen sözlük boyutuna ulaşana kadar 2. adıma dönün.

Sonuçta elinizde sıralı bir birleştirme listesi olur. Yeni bir kelimeyi token'lara bölmek için, kelimeyi harflerine ayırıp bu birleştirmeleri öğrenildikleri sırayla uygularsınız.

### Python ile küçük bir BPE eğitimi

Aşağıdaki kod, dört satırlık Türkçe bir mini derlem üzerinde 20 birleştirme öğrenir. Derlem bilerek "ev", "okul" ve "göz" kökleri ile "-ler", "-imiz", "-den" gibi eklerle doldurulmuştur. "evlerimizden" kelimesinin kendisi derlemde **yoktur**:

```python
from collections import Counter

derlem = """
evler evlerimiz evimiz evimizden evden evlerden evde ev
okullar okullarımız okulumuzdan okuldan okulda okullardan okul
gözler gözlerimiz gözümüzden gözden gözlerden gözde göz
bizim evlerimiz güzel evlerimizde bahçe var okullarımız da yakın
"""

kelime_sikligi = Counter(derlem.split())
bolunmus = {kelime: list(kelime) for kelime in kelime_sikligi}

def cift_sayilari():
    sayim = Counter()
    for kelime, parcalar in bolunmus.items():
        for a, b in zip(parcalar, parcalar[1:]):
            sayim[(a, b)] += kelime_sikligi[kelime]
    return sayim

def birlestir_parcalar(parcalar, cift):
    i, sonuc = 0, []
    while i < len(parcalar):
        if i + 1 < len(parcalar) and (parcalar[i], parcalar[i + 1]) == cift:
            sonuc.append(cift[0] + cift[1])
            i += 2
        else:
            sonuc.append(parcalar[i])
            i += 1
    return sonuc

birlesmeler = []
for adim in range(1, 21):
    sayim = cift_sayilari()
    cift = max(sayim, key=sayim.get)
    for kelime in bolunmus:
        bolunmus[kelime] = birlestir_parcalar(bolunmus[kelime], cift)
    birlesmeler.append(cift)
    print(f"{adim:2}. {cift[0]} + {cift[1]} -> {cift[0] + cift[1]} ({sayim[cift]} kez)")

def tokenlere_bol(kelime):
    parcalar = list(kelime)
    for cift in birlesmeler:
        parcalar = birlestir_parcalar(parcalar, cift)
    return parcalar

for k in ("evlerimizden", "gözlerimizden", "kitaplarımızdan"):
    t = tokenlere_bol(k)
    print(k, t, len(t))
```

```text
 1. e + v -> ev (10 kez)
 2. d + e -> de (9 kez)
 3. l + e -> le (8 kez)
 4. le + r -> ler (8 kez)
 5. o + k -> ok (8 kez)
 6. ok + u -> oku (8 kez)
 7. oku + l -> okul (8 kez)
 8. i + m -> im (7 kez)
 9. i + z -> iz (7 kez)
10. g + ö -> gö (7 kez)
11. gö + z -> göz (7 kez)
12. im + iz -> imiz (6 kez)
13. de + n -> den (6 kez)
14. ev + ler -> evler (5 kez)
15. a + r -> ar (5 kez)
16. d + a -> da (5 kez)
17. okul + l -> okull (4 kez)
18. okull + ar -> okullar (4 kez)
19. evler + imiz -> evlerimiz (3 kez)
20. da + n -> dan (3 kez)
evlerimizden ['evlerimiz', 'den'] 2
gözlerimizden ['göz', 'ler', 'imiz', 'den'] 4
kitaplarımızdan ['k', 'i', 't', 'a', 'p', 'l', 'ar', 'ı', 'm', 'ı', 'z', 'dan'] 12
```

Kodu parça parça inceleyelim:

- `kelime_sikligi`, her kelimenin derlemde kaç kez geçtiğini tutar. "evlerimiz" iki kez geçer. `bolunmus` ise her kelimenin o anki parçalarını tutar; başta her kelime harflerine bölünmüştür.
- `cift_sayilari`, her kelimedeki yan yana iki parçayı sayar ve sayıyı kelimenin sıklığıyla ağırlıklandırır.
- `birlestir_parcalar`, bir parça listesinde verilen çiftin geçtiği her yeri tek bir parçayla değiştirir.
- Ana döngü 20 kez en sık çifti bulur, bütün kelimelerde birleştirir ve kaydeder. Eşit sayıda geçen çiftler arasında `max` ilk sayılanı seçer.
- `tokenlere_bol`, yeni bir kelimeyi harflerine ayırıp kayıtlı birleştirmeleri sırayla uygular.

Birleştirme listesi, Türkçenin yapısını kendi kendine keşfeder. İlk birleştirme "ev" kökünü, 4. birleştirme "ler" ekini, 12. birleştirme "imiz" ekini, 13. birleştirme "den" ekini oluşturur. Kimse algoritmaya Türkçe dilbilgisi öğretmedi; yalnızca sık geçen harf dizilerini birleştirdi ve bu diziler Türkçenin ekleri çıktı.

"evlerimizden" derlemde hiç geçmediği halde iki token'a bölündü: "evlerimiz" ve "den". "gözlerimizden" dört token'a bölündü, çünkü "gözler" birleştirmesi öğrenilecek kadar sık değildi. "kitaplarımızdan" ise 12 token'a parçalandı. Bunun iki nedeni var: "kitap" kökü derlemde hiç yoktu ve ünlü uyumu yüzünden ek "-imiz" değil "-ımız" biçimindeydi. "ımız" dizisi yalnızca "okullarımız" kelimesinde geçtiği için birleştirilecek kadar sık olmadı.

### Birleştirmeler adım adım

Aynı kelimenin, birleştirmeler sırayla uygulandıkça nasıl kısaldığını görelim. Bu kod, önceki kodun devamıdır:

```python
for kac in (0, 4, 13, 14, 19):
    parcalar = list("evlerimizden")
    for cift in birlesmeler[:kac]:
        parcalar = birlestir_parcalar(parcalar, cift)
    print(kac, "birleşme:", parcalar, len(parcalar))
```

```text
0 birleşme: ['e', 'v', 'l', 'e', 'r', 'i', 'm', 'i', 'z', 'd', 'e', 'n'] 12
4 birleşme: ['ev', 'ler', 'i', 'm', 'i', 'z', 'de', 'n'] 8
13 birleşme: ['ev', 'ler', 'imiz', 'den'] 4
14 birleşme: ['evler', 'imiz', 'den'] 3
19 birleşme: ['evlerimiz', 'den'] 2
```

`birlesmeler[:kac]`, listenin ilk `kac` elemanını alır. Hiç birleştirme uygulanmadığında kelime 12 harftir. 13 birleştirmeden sonra kelime, bir dilbilgisi kitabındaki çözümlemeye çok benzer: kök "ev", çoğul eki "ler", iyelik eki "imiz", ayrılma eki "den".

<LlmTokenizationBpeMergesDiagram />

Gerçek tokenizer'lar aynı algoritmayı milyarlarca kelimelik derlemlerde onbinlerce kez çalıştırır. Bu yüzden sık kelimeler genellikle tek token olur, Türkçe gibi az temsil edilen dillerdeki kelimeler ise daha çok parçaya bölünür. Hangi kelimenin kaç token'a bölüneceği tamamen tokenizer'ın eğitildiği derleme bağlıdır.

::: tip Akılda tutun
BPE, en sık yan yana duran çifti tekrar tekrar birleştirerek sözlük kurar. Derlemde sık geçen kökler ve ekler token olur; derlemde az bulunan kelimeler küçük parçalara bölünür.
:::

## 4. Son işlem ve özel token'lar

Son adımda token'lar kimliklerine çevrilir ve özel token'lar (**special tokens**) eklenir. Özel token'lar metinden gelmez; modele bir yapı bilgisi verir:

- **Başlangıç token'ı** (**BOS**, beginning of sequence): Dizinin başladığını gösterir.
- **Bitiş token'ı** (**EOS**, end of sequence): Metnin bittiğini gösterir. Model bu token'ı ürettiğinde üretim durur. Ayrıntılar: [Durdurma dizileri](./stop-sequences).
- **Bilinmeyen token** (**UNK**, unknown): Sözlükte karşılığı olmayan parçaların yerine konur.
- **Sohbet token'ları**: Sohbet modellerinde kullanıcı ve asistan mesajlarının sınırlarını işaretleyen `<|im_start|>` gibi token'lar. Ayrıntılar: [Sohbet modelleri](./chat-models).

Şimdi bütün adımları birleştirip küçük bir tokenizer yazalım. Bu kod da önceki kodların devamıdır ve onların `kelime_sikligi`, `birlesmeler` ve `tokenlere_bol` tanımlarını kullanır:

```python
import re
import unicodedata

ozel_tokenler = ["<bos>", "<eos>", "<unk>"]
harfler = sorted(set("".join(kelime_sikligi)))
sozluk = ozel_tokenler + harfler + [a + b for a, b in birlesmeler]
kimlik = {parca: i for i, parca in enumerate(sozluk)}
print(len(sozluk), "token'lık sözlük")

def normallestir(metin):
    metin = unicodedata.normalize("NFC", metin)
    return metin.replace("I", "ı").replace("İ", "i").lower()

def on_bol(metin):
    return re.findall(r"\w+|[^\w\s]", metin)

def kodla(metin):
    kimlikler = [kimlik["<bos>"]]
    for parca in on_bol(normallestir(metin)):
        for token in tokenlere_bol(parca):
            kimlikler.append(kimlik.get(token, kimlik["<unk>"]))
    kimlikler.append(kimlik["<eos>"])
    return kimlikler

def coz(kimlikler):
    return [sozluk[i] for i in kimlikler]

sonuc = kodla("Evlerimizden okula!")
print(sonuc)
print(coz(sonuc))
```

```text
44 token'lık sözlük
[0, 42, 36, 30, 3, 2, 1]
['<bos>', 'evlerimiz', 'den', 'okul', 'a', '<unk>', '<eos>']
```

Sözlük üç parçadan oluşur: 3 özel token, derlemde geçen 21 farklı harf ve öğrenilen 20 birleştirme. Toplam 44 token eder. `kimlik` sözlüğü her token'ı sıra numarasına eşler. `kodla` dört adımı sırayla uygular: normalleştirir, ön böler, her parçayı BPE ile token'lara ayırır, kimliklere çevirir ve başa `<bos>`, sona `<eos>` ekler.

Çıktıda iki şey dikkat çekiyor. Birincisi, büyük "E" normalleştirmede küçüldü, bu yüzden "Evlerimizden" de "evlerimiz" ve "den" olarak bölündü. İkincisi, "!" işareti mini derlemde hiç geçmediği için sözlükte yoktur ve `<unk>` (kimlik 2) ile değiştirildi. Model bu noktada orada ne olduğunu bilemez; kod çözme de ünlemi geri getiremez. Ayrıca `coz` boşlukları geri koymaz: "den" ile "okul" arasında bir kelime sınırı olduğu bilgisi kayboldu. Gerçek tokenizer'lar bu sorunu, boşluğu token'ın içinde saklayarak çözer.

::: warning Bilinmeyen token bilgi kaybıdır
`<unk>` token'ı, metnin bir parçasının modele hiç ulaşmadığı anlamına gelir. Emoji, nadir bir alfabe, özel bir sembol ya da yazım hatası içeren metinlerde bu parça sessizce kaybolur. Modern LLM tokenizer'ları bu yüzden bayt düzeyinde çalışarak bilinmeyen token ihtiyacını ortadan kaldırır.
:::

## Bayt düzeyinde BPE

Bilgisayarda her metin, UTF-8 adı verilen kurala göre baytlara kodlanır. Bir bayt 0 ile 255 arasında bir sayıdır, yani yalnızca 256 farklı bayt vardır. BPE harfler yerine baytlarla başlarsa, başlangıç sözlüğü bu 256 bayt olur ve dünyadaki her metin, en kötü durumda bayt bayt kodlanabilir. Bilinmeyen token'a hiç gerek kalmaz. Bu yaklaşıma bayt düzeyinde BPE (**byte-level BPE**) denir; GPT-2'nin tokenizer'ı bu yaklaşımın bilinen bir örneğidir.

Türkçe harflerin bir özelliği burada önemlidir. İngilizce harfler UTF-8'de 1 bayt tutar; "ç, ğ, ı, ö, ş, ü" gibi harfler ise 2 bayt tutar:

```python
for metin in ("ev", "göz", "evlerimizden", "gözlerimizden"):
    print(metin, len(metin), "karakter,", len(metin.encode("utf-8")), "bayt")

print(list("ğ".encode("utf-8")))  # → [196, 159]
```

```text
ev 2 karakter, 2 bayt
göz 3 karakter, 4 bayt
evlerimizden 12 karakter, 12 bayt
gözlerimizden 13 karakter, 14 bayt
[196, 159]
```

`encode("utf-8")` metni bayt dizisine çevirir. "göz" 3 karakter ama 4 bayttır, çünkü "ö" iki bayt tutar. "ğ" harfi 196 ve 159 baytlarından oluşur. Bayt düzeyinde bir tokenizer, Türkçe harfleri yeterince sık görmediyse onları bu iki bayta ayrı ayrı bölebilir. Böylece bir Türkçe harf iki token'a mal olabilir.

## SentencePiece

Google'dan Taku Kudo ve John Richardson'ın 2018'de yayımladığı SentencePiece, tokenizasyon hattını dile bağımlı olmayan tek bir araçta toplar. Önemli farkı, ön bölmeye ihtiyaç duymamasıdır: model doğrudan ham cümlelerden eğitilir. Boşluk, ▁ (U+2581) adlı özel bir işaretle değiştirilip sıradan bir karakter gibi işlenir; böylece kod çözme, parçaları yan yana yazmaktan ibaret olur. SentencePiece hem BPE'yi hem de Unigram adlı başka bir alt kelime algoritmasını destekler. Boşlukla kelime ayırmayan Japonca ve Çince gibi diller için özellikle kullanışlıdır.

## Türkçenin token maliyeti

Bir tokenizer, ağırlıklı olarak İngilizce bir derlemle eğitildiyse, İngilizce kelimeleri az, Türkçe kelimeleri çok parçaya böler. Bunun pratik sonuçları vardır.

Aleksandar Petrov ve arkadaşlarının NeurIPS 2023'te yayımlanan çalışması, aynı metnin farklı dillere çevirileri arasında token sayısının bazı durumlarda 15 kata kadar farklı olabildiğini gösterdi. Bu fark, çok dilli olarak tasarlanmış tokenizer'larda bile sürüyordu.

::: warning Daha çok token, daha çok maliyet ve daha kısa bağlam
Ticari LLM API'leri genellikle token başına ücretlendirilir. Aynı içerik Türkçede daha çok token tutuyorsa, aynı iş için daha çok ödersiniz. Model token token ürettiği için cevaplar da daha geç gelir. Modelin bir seferde okuyabileceği token sayısı (bağlam penceresi) sabit olduğundan, aynı pencereye daha az Türkçe metin sığar. Bir modeli Türkçe bir iş için seçerken, kendi metinlerinizin o modelin tokenizer'ında kaç token tuttuğunu ölçün. Ayrıntılar: [Bağlam uzunluğu](./context-length) ve [Çok dilli modeller](./multilingual-models).
:::

::: danger Tokenizer, prompt'ları da böler
Tokenizer, kullanıcıdan gelen metni de aynı kurallarla böler. Kullanıcının yazdığı metin `<|im_start|>` gibi bir özel token'ın yazımını içeriyorsa ve uygulama bunu sıradan metin yerine gerçek bir özel token olarak kodlarsa, kullanıcı sohbetin yapısını taklit edip modele sistem talimatı veriyormuş gibi davranabilir. Bu, istem (**prompt**) enjeksiyonu saldırılarının bir yoludur. Kullanıcı metnini kodlarken özel token'ların metinden üretilmesine izin vermeyin; kullandığınız tokenizer kütüphanesinin bu konudaki ayarını kontrol edin.
:::

::: tip Akılda tutun
Tokenizer, modelin dünyayı gördüğü pencerenin şeklidir. Hangi dilin kaç token tuttuğu, hangi karakterin bilinmediği ve özel token'ların nasıl üretildiği, tokenizer'ın eğitildiği derleme ve ayarlarına bağlıdır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Token (belirteç) | token | Modelin okuduğu ve ürettiği en küçük metin birimi. |
| Token kimliği | token ID | Bir token'ın sözlükteki sıra numarası. |
| Sözlük | vocabulary | Modelin tanıdığı bütün token'ların listesi. |
| Tokenizasyon hattı | tokenization pipeline | Metni token kimliklerine çeviren adımların bütünü. |
| Alt kelime | subword | Kelimeden küçük, harften büyük metin birimi. |
| Normalleştirme | normalization | Metni tek tip Unicode biçimine ve kurallara getirme. |
| Ön bölme | pre-tokenization | Metni kelimelere ve noktalamaya ayırma. |
| BPE | byte pair encoding | En sık yan yana duran çiftleri birleştirerek sözlük kuran algoritma. |
| Birleştirme | merge | BPE eğitiminde iki parçanın tek bir token'a dönüştürülmesi. |
| Son işlem | post-processing | Kimliklere çevirme ve özel token'ları ekleme adımı. |
| Özel token | special token | Metinden gelmeyen, yapı bilgisi taşıyan token (BOS, EOS, UNK). |
| Kod çözme | decoding | Token kimliklerini yeniden metne çevirme. |
| Bayt düzeyinde BPE | byte-level BPE | Harfler yerine 256 baytla başlayan, bilinmeyen token gerektirmeyen BPE. |
| Gömme vektörü | embedding | Her token kimliğinin modelin içinde karşılık geldiği sayı listesi. |

## Özet

::: tip Özet
- Model metni değil, token kimliklerini işler. Alt kelime token'ları, harf harf bölmenin uzunluğu ile kelime kelime bölmenin sözlük patlaması arasında bir orta yoldur.
- Tokenizasyon hattı dört adımdan oluşur: normalleştirme, ön bölme, model ve son işlem. Ters yöndeki işlem kod çözmedir.
- Türkçe için normalleştirmede iki tuzak vardır: `lower()` "I"yı "i" yapar ve "İ"yi görünmez bir noktayla böler; aynı harf NFC ve NFD biçimlerinde farklı baytlardan oluşur.
- BPE, en sık yan yana duran çifti tekrar tekrar birleştirir. Türkçe mini derlemde algoritma "ler", "imiz" ve "den" eklerini kendi kendine buldu; derlemde olmayan "evlerimizden" 2 token'a, "kitaplarımızdan" 12 token'a bölündü.
- Son işlem `<bos>` ve `<eos>` gibi özel token'ları ekler. Sözlükte olmayan parçalar `<unk>` olur; bayt düzeyinde BPE bu sorunu 256 baytlık bir başlangıç sözlüğüyle ortadan kaldırır.
- SentencePiece ön bölme gerektirmez ve boşluğu ▁ işaretiyle saklar.
- İngilizce ağırlıklı tokenizer'lar Türkçeyi daha çok token'a böler; bu maliyeti, gecikmeyi ve bağlama sığan metni etkiler.
:::

## Kaynaklar

- [Sennrich, Haddow ve Birch (2016): Neural Machine Translation of Rare Words with Subword Units](https://arxiv.org/abs/1508.07909)
- [Kudo ve Richardson (2018): SentencePiece: A simple and language independent subword tokenizer and detokenizer for Neural Text Processing](https://arxiv.org/abs/1808.06226)
- [Hugging Face Tokenizers belgeleri: The tokenization pipeline](https://huggingface.co/docs/tokenizers/pipeline)
- [Wikipedia: Byte-pair encoding](https://en.wikipedia.org/wiki/Byte-pair_encoding)
- [Petrov ve diğerleri (2023): Language Model Tokenizers Introduce Unfairness Between Languages](https://arxiv.org/abs/2305.15425)
- [SentencePiece GitHub deposu](https://github.com/google/sentencepiece)
