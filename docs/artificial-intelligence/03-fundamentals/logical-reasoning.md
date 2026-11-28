---
title: Mantıksal akıl yürütme (Logical Reasoning)
description: Önerme ve bağlaçlar, doğruluk tabloları, geçerlilik, karşılanabilirlik ve çelişki, gerektirme ve model denetimi, geçerli çıkarım kuralları ve yaygın mantık hataları, eşdeğerlikler, birinci dereceden mantığa bir bakış ve yapay zekada mantığın yeri.
---

# Mantıksal akıl yürütme (Logical Reasoning)

Akıl yürütme (**reasoning**), bildiğiniz şeylerden yeni bir sonuca varmaktır. Mantık (**logic**) ise bu işi kurallara bağlar: hangi sonucun gerçekten bildiklerinizden çıktığını, hangisinin yalnızca öyle göründüğünü ayırmanızı sağlar. Bu sayfada en sade mantık sistemi olan önerme mantığını sıfırdan kuracak, doğruluk tablolarını Python ile üretecek ve bir bilgisayarın "bu sonuç kesin mi?" sorusunu nasıl cevaplayabildiğini göreceksiniz.

::: info Bu konuda
- Önerme nedir, hangi cümleler önerme değildir?
- Beş temel bağlaç: değil, ve, veya, ise, ancak ve ancak
- Doğruluk tabloları ve `itertools.product` ile tablo üretmek
- Geçerli (totoloji), karşılanabilir ve çelişkili formüller
- Gerektirme (**entailment**) ve model denetimi (**model checking**)
- Geçerli çıkarım kuralları ve iki yaygın mantık hatası
- Mantıksal eşdeğerlik ve De Morgan kuralları
- Önerme mantığının sınırı ve birinci dereceden mantığa bir bakış
- Yapay zekada mantığın yeri ve üç akıl yürütme türü
:::

## Akıl yürütme neden kurallara ihtiyaç duyar?

Sabah evden çıkarken şöyle düşündüğünüzü varsayın: "Yağmur yağarsa yer ıslak olur. Yağmur yağıyor. Demek ki yer ıslak." Bu düşünce size apaçık doğru gelir. Şimdi başka bir düşünceye bakın: "Yağmur yağarsa yer ıslak olur. Yer ıslak. Demek ki yağmur yağmış." Bu da ilk bakışta makul görünür. Ama yer, bahçe hortumu yüzünden de ıslanmış olabilir. İkinci düşünce kesin değildir.

İnsanlar bu iki düşünceyi günlük hayatta çoğu zaman karıştırır. Bir bilgisayarın karıştırmaması gerekir. Bir uzman sistem ilaç önerirken ya da bir program bir devrenin doğru çalıştığını kanıtlarken "makul görünüyor" yetmez. Sonucun, verilen bilgilerden **kesinlikle** çıkıp çıkmadığını bilmek gerekir.

Mantık bu ayrımı yapmanın kesin bir yolunu verir. Cümleleri belirli bir biçimde yazarsınız. Sonra bir sonucun geçerli olup olmadığını, cümlelerin konusunu hiç anlamadan, yalnızca biçimine bakarak denetlersiniz. "Yağmur" yerine "alarm", "ıslak" yerine "uyanık" yazsanız da sonuç değişmez. Biçim aynıysa geçerlilik de aynıdır. Bilgisayarı mantık için bu kadar uygun yapan şey budur: anlamı değil, biçimi işler.

::: tip Akılda tutun
Mantıkta bir çıkarımın geçerli olup olmadığına konuya bakarak değil, cümlelerin biçimine bakarak karar verilir.
:::

## Önerme: doğru ya da yanlış olabilen cümle

Önerme mantığının (**propositional logic**) yapı taşı **önermedir** (**proposition**). Önerme, ya doğru ya da yanlış olan bir cümledir. Üçüncü bir seçenek yoktur.

| Cümle | Önerme mi? | Neden? |
| --- | --- | --- |
| "Ankara Türkiye'nin başkentidir." | Evet | Doğrudur. |
| "7 çift bir sayıdır." | Evet | Yanlıştır, ama yanlış olması da bir doğruluk değeridir. |
| "Şu an yağmur yağıyor." | Evet | Belirli bir yer ve anda ya doğrudur ya yanlış. |
| "Kapıyı kapat!" | Hayır | Bir emirdir; doğru ya da yanlış olamaz. |
| "Saat kaç?" | Hayır | Bir sorudur. |
| "x 5'ten büyüktür." | Hayır | `x` belli olmadan doğru mu yanlış mı bilinemez. |

Bir önermenin doğru ya da yanlış olmasına **doğruluk değeri** (**truth value**) denir. Bu sayfada doğru için **D**, yanlış için **Y** harfini kullanacağız. Python'da bu iki değer `True` ve `False` olarak yazılır.

Mantıkçılar önermeleri uzun uzun yazmak yerine harflerle gösterir: `P`, `Q`, `R`. Bunlara **önerme değişkeni** (**propositional variable**) denir. Örneğin `P` "yağmur yağıyor", `Q` "yer ıslak" anlamına gelebilir. Tek bir harfle gösterilen, içinde başka önerme barındırmayan önermeye **atomik önerme** (**atomic proposition**) denir. Atomik önermeleri bağlayarak kurulan daha uzun önermelere ise **bileşik önerme** (**compound proposition**) ya da kısaca **formül** (**formula**) denir.

::: tip Akılda tutun
Önerme, doğru ya da yanlış olabilen cümledir. Soru, emir ve içinde belirsiz bir değişken taşıyan cümle önerme değildir.
:::

## Beş temel bağlaç

Bileşik önermeleri **bağlaçlarla** (**connectives**) kurarsınız. Günlük dildeki "değil", "ve", "veya", "ise" sözcüklerinin mantıktaki karşılıkları şunlardır:

| Bağlaç | Sembol | Okunuşu | Python'da | Ne zaman doğru? |
| --- | --- | --- | --- | --- |
| Değilleme (**negation**) | `¬P` | "P değil" | `not p` | `P` yanlışsa |
| Ve-bağlacı (**conjunction**) | `P ∧ Q` | "P ve Q" | `p and q` | İkisi de doğruysa |
| Veya-bağlacı (**disjunction**) | `P ∨ Q` | "P veya Q" | `p or q` | En az biri doğruysa |
| Koşul (**implication**) | `P → Q` | "P ise Q" | `(not p) or q` | `P` doğru ve `Q` yanlış olmadıkça |
| Çift koşul (**biconditional**) | `P ↔ Q` | "P ancak ve ancak Q" | `p == q` | İkisinin değeri aynıysa |

Koşul bağlacında `P`'ye **öncül** (**antecedent**), `Q`'ya **sonuç** (**consequent**) denir. "Yağmur yağarsa yer ıslak olur" cümlesinde öncül "yağmur yağıyor", sonuç "yer ıslak"tır.

Mantıktaki "veya", "en az biri" anlamına gelir. İkisinin birden doğru olması da kabul edilir. Günlük dilde "çay veya kahve" dediğinizde çoğu zaman "yalnızca biri" demek istersiniz. Bu "yalnızca biri" anlamına **dışlayan veya** (**exclusive or**, kısaca XOR) denir ve ayrı bir bağlaçtır.

## Doğruluk tabloları

Bir bileşik önermenin doğruluk değeri, yalnızca içindeki atomik önermelerin değerine bağlıdır. Bu yüzden her olası değer birleşimini tek tek yazıp formülün değerini hesaplayabilirsiniz. Bu listeye **doğruluk tablosu** (**truth table**) denir.

İki değişken için dört olası birleşim vardır: ikisi de doğru, yalnızca ilki doğru, yalnızca ikincisi doğru, ikisi de yanlış. Üç değişken için sekiz, `n` değişken için `2ⁿ` birleşim vardır. Her değişken iki değer alabildiği için her yeni değişken satır sayısını ikiye katlar.

Bu birleşimleri elle yazmak yerine Python'un standart kütüphanesindeki `itertools.product` fonksiyonuna ürettirebilirsiniz. `product([True, False], repeat=2)`, `[True, False]` listesinden iki kez seçim yapmanın bütün yollarını sırayla verir:

```python
from itertools import product

for satir in product([True, False], repeat=2):
    print(satir)
# → (True, True)
# → (True, False)
# → (False, True)
# → (False, False)

print(len(list(product([True, False], repeat=3))))  # → 8
```

`repeat=2` "iki değişken" demektir. Her satır, değişkenlere sırayla verilecek değerleri taşıyan bir demettir (**tuple**). `repeat=3` yazdığınızda sekiz satır gelir; bunu `len` ile saydık.

Şimdi bu satırlarla beş bağlacın tablosunu üretelim. `yaz` fonksiyonu yalnızca `True`'yu `D`'ye, `False`'u `Y`'ye çevirir:

```python
from itertools import product

def yaz(deger):
    return "D" if deger else "Y"

print("P  Q  ¬P  P∧Q  P∨Q  P→Q  P↔Q")
for p, q in product([True, False], repeat=2):
    degil_p = not p
    ve = p and q
    veya = p or q
    ise = (not p) or q              # P → Q, "P değil veya Q" ile aynıdır
    ancak_ve_ancak = p == q         # iki değer aynı mı?
    print(f"{yaz(p)}  {yaz(q)}  {yaz(degil_p)}   {yaz(ve)}    {yaz(veya)}    {yaz(ise)}    {yaz(ancak_ve_ancak)}")
# → P  Q  ¬P  P∧Q  P∨Q  P→Q  P↔Q
# → D  D  Y   D    D    D    D
# → D  Y  Y   Y    D    Y    Y
# → Y  D  D   Y    D    D    Y
# → Y  Y  D   Y    Y    D    D
```

`for p, q in ...` satırı her demetin iki değerini `p` ve `q` adlarına dağıtır. Döngü dört kez döner ve her turda beş bağlacın değerini hesaplar. Çıktının her satırı, tablonun bir satırıdır.

<AiTruthTableDiagram />

### Koşul bağlacının şaşırtan satırları

Tabloda `P → Q` sütununa dikkatle bakın. Yalnızca bir satırda yanlıştır: `P` doğru, `Q` yanlış olduğunda. Öncül yanlışken (`P` = Y) koşul her zaman doğrudur.

Bunu bir söz gibi düşünün. Bir arkadaşınız "Yağmur yağarsa seni arabayla alırım" demiş olsun.

| Yağmur yağdı mı? | Sizi aldı mı? | Sözünü tuttu mu? |
| --- | --- | --- |
| Evet | Evet | Evet |
| Evet | Hayır | **Hayır**: sözünü bozdu |
| Hayır | Evet | Evet: yağmur yokken de alabilir |
| Hayır | Hayır | Evet: söz yalnızca yağmurlu günler içindi |

Söz yalnızca yağmur yağıp da sizi almadığında bozulur. Yağmur yağmadıysa ne yaparsa yapsın sözünü bozmuş olmaz.

::: warning "P ise Q", "P, Q'ya neden olur" demek değildir
Mantıktaki koşul bağlacı neden ve sonuç ilişkisi kurmaz. Yalnızca "P doğru ve Q yanlış durumu yoktur" der. "Ay peynirden yapılmışsa 2 + 2 = 4" önermesi, öncülü yanlış olduğu için mantıkta doğrudur; aralarında hiçbir bağ olmasa bile. Bu yüzden bir kural tabanına `P → Q` yazdığınızda, onun gerçek bir bağı anlattığından siz emin olmalısınız. Mantık bunu sizin yerinize denetlemez.
:::

::: tip Akılda tutun
`P → Q` yalnızca bir durumda yanlıştır: `P` doğru, `Q` yanlış. Python'da `(not p) or q` diye yazılır.
:::

## Geçerli, karşılanabilir ve çelişkili formüller

Bir formülün tablosundaki her satıra, değişkenlere bir değer ataması olduğu için **model** (**model**) denir. "Yağmur = D, Islak = Y" bir modeldir; dünyanın olabileceği hallerden birini anlatır. Bir formül bir modelde doğruysa, o model formülü **karşılar** (**satisfies**).

Bir formülü, tablosunun son sütununa bakarak üç gruptan birine koyabilirsiniz:

| Tür | Ne demek? | Örnek |
| --- | --- | --- |
| Geçerli (**valid**), totoloji (**tautology**) | Her modelde doğru | `P ∨ ¬P`: "ya yağıyor ya yağmıyor" |
| Karşılanabilir (**satisfiable**) | En az bir modelde doğru | `P → Q` |
| Çelişki (**contradiction**), karşılanamaz (**unsatisfiable**) | Hiçbir modelde doğru değil | `P ∧ ¬P`: "hem yağıyor hem yağmıyor" |

Geçerli bir formül de karşılanabilirdir, çünkü her modelde doğruysa en az birinde de doğrudur. Aşağıdaki fonksiyon, bir formülü bu üç gruptan birine yerleştirir. Formülü bir `lambda` ile yazıyoruz. `lambda m: ...`, `m` adlı bir modeli alıp formülün o modeldeki değerini döndüren kısa, adsız bir fonksiyondur. Model ise `{"P": True, "Q": False}` gibi bir sözlüktür:

```python
from itertools import product

def ise(a, b):
    return (not a) or b

def siniflandir(formul, degiskenler):
    sonuclar = []
    for degerler in product([True, False], repeat=len(degiskenler)):
        model = dict(zip(degiskenler, degerler))   # örnek: {"P": True, "Q": False}
        sonuclar.append(formul(model))             # formül bu modelde doğru mu?
    if all(sonuclar):
        return "geçerli (totoloji)"
    if any(sonuclar):
        return "karşılanabilir"
    return "çelişki"

print(siniflandir(lambda m: m["P"] or not m["P"], ["P"]))   # → geçerli (totoloji)
print(siniflandir(lambda m: m["P"] and not m["P"], ["P"]))  # → çelişki
print(siniflandir(lambda m: ise(m["P"], m["Q"]), ["P", "Q"]))  # → karşılanabilir
```

`zip(degiskenler, degerler)` adları ve değerleri sırayla eşleştirir; `dict` bu eşleşmelerden bir sözlük kurar. `all` listedeki her değer doğruysa, `any` en az biri doğruysa `True` döndürür. Fonksiyon önce "her modelde doğru mu?", sonra "en az birinde doğru mu?" diye sorar.

Şimdi aynı fonksiyonla iki tanıdık düşünceyi sınayalım. İlki sayfanın başındaki doğru düşüncedir: "(P ise Q) ve P; o halde Q". İkincisi şüpheli olandır: "(P ise Q) ve Q; o halde P".

```python
print(siniflandir(lambda m: ise(ise(m["P"], m["Q"]) and m["P"], m["Q"]), ["P", "Q"]))
# → geçerli (totoloji)
print(siniflandir(lambda m: ise(ise(m["P"], m["Q"]) and m["Q"], m["P"]), ["P", "Q"]))
# → karşılanabilir
```

Birinci formül her modelde doğrudur: bu düşünce biçimi hiçbir zaman sizi doğru öncüllerden yanlış bir sonuca götürmez. İkincisi yalnızca karşılanabilirdir: bazı modellerde doğru, en az bir modelde yanlıştır. Yani bu biçim bazen sizi yanıltır.

::: tip Akılda tutun
Bir düşünce biçiminin güvenilir olup olmadığını sınamak için onu "öncüller ise sonuç" biçiminde tek bir formüle çevirin. Formül totolojiyse düşünce biçimi geçerlidir.
:::

## Gerektirme: bilgi tabanından ne çıkar?

Bir yapay zeka programı bildiklerini bir **bilgi tabanında** (**knowledge base**, kısaca KB) tutar. Bilgi tabanı, doğru kabul edilen formüllerin listesidir. Program için asıl soru şudur: "Bu bilgi tabanı doğruysa, şu sorgu da kesinlikle doğru mudur?"

Bu ilişkiye **gerektirme** (**entailment**) denir ve `KB ⊨ α` diye yazılır. "KB, α'yı gerektirir" diye okunur. Tanımı şudur:

> KB'nin doğru olduğu **her** modelde α da doğruysa, KB α'yı gerektirir.

Başka bir deyişle, KB doğru ama α yanlış olan tek bir model bile yoksa gerektirme vardır. Böyle bir model bulursanız, buna **karşı örnek** (**counterexample**) denir ve gerektirme yoktur.

Bu tanım doğrudan bir algoritmaya dönüşür: bütün modelleri tek tek dolaşın, KB'nin doğru olduğu modellerde sorguya bakın. Bu yönteme **model denetimi** (**model checking**) denir:

```python
from itertools import product

def ise(a, b):
    return (not a) or b

def gerektirir(bilgi_tabani, sorgu, degiskenler):
    for degerler in product([True, False], repeat=len(degiskenler)):
        model = dict(zip(degiskenler, degerler))
        if bilgi_tabani(model) and not sorgu(model):
            return False, model          # karşı örnek bulundu
    return True, None                    # hiç karşı örnek yok

degiskenler = ["Yagmur", "Islak"]

kb1 = lambda m: ise(m["Yagmur"], m["Islak"]) and m["Yagmur"]
print(gerektirir(kb1, lambda m: m["Islak"], degiskenler))
# → (True, None)

kb2 = lambda m: ise(m["Yagmur"], m["Islak"]) and m["Islak"]
print(gerektirir(kb2, lambda m: m["Yagmur"], degiskenler))
# → (False, {'Yagmur': False, 'Islak': True})
```

İlk bilgi tabanında "yağmur yağarsa yer ıslak olur" ve "yağmur yağıyor" vardır. Dört modelden yalnızca birinde ikisi birden doğrudur: Yağmur = D, Islak = D. O modelde Islak da doğru olduğu için fonksiyon `True` döndürür.

İkinci bilgi tabanında "yağmur yağarsa yer ıslak olur" ve "yer ıslak" vardır. Bu bilgi tabanı iki modelde doğrudur. Birinde yağmur yağmıştır, ötekinde yağmamıştır. Fonksiyon ikinci modeli bulur ve karşı örnek olarak döndürür: yağmur yağmamış ama yer ıslak. Hortum senaryosu tam olarak budur.

<AiEntailmentModelsDiagram />

::: tip Akılda tutun
KB ⊨ α, "KB'nin doğru olduğu her dünyada α da doğrudur" demektir. Tek bir karşı örnek, gerektirmeyi çürütür.
:::

## Geçerli çıkarım kuralları

Model denetimi her zaman doğru cevap verir ama bütün modelleri dolaşmak gerekir. İnsanlar ve pek çok program bunun yerine **çıkarım kuralları** (**inference rules**) kullanır. Çıkarım kuralı, "şu biçimde öncülleriniz varsa şu sonucu yazabilirsiniz" diyen bir kalıptır. Geçerli bir kural, doğru öncüllerden her zaman doğru sonuç üretir. Bu yüzden her kuralın arkasında bir totoloji vardır.

| Kural | Öncüller | Sonuç | Örnek |
| --- | --- | --- | --- |
| Modus ponens (öncülü doğrulama) | `P → Q`, `P` | `Q` | Yağmur yağarsa yer ıslanır; yağıyor. O halde yer ıslak. |
| Modus tollens (sonucu yanlışlama) | `P → Q`, `¬Q` | `¬P` | Yağmur yağarsa yer ıslanır; yer kuru. O halde yağmur yağmıyor. |
| Ve-eleme | `P ∧ Q` | `P` | Hava soğuk ve rüzgarlı. O halde hava soğuk. |
| Ve-giriş | `P`, `Q` | `P ∧ Q` | Hava soğuk; hava rüzgarlı. O halde soğuk ve rüzgarlı. |
| Zincir kuralı (**hypothetical syllogism**) | `P → Q`, `Q → R` | `P → R` | Alarm çalarsa uyanırım; uyanırsam çay demlerim. O halde alarm çalarsa çay demlerim. |
| Seçmeli kıyas (**disjunctive syllogism**) | `P ∨ Q`, `¬P` | `Q` | Anahtar ya çantada ya cepte; çantada değil. O halde cepte. |

Modus ponens, yapay zekada en çok kullanılan kuraldır. Kural tabanlı sistemler ve [çıkarım motorları](./inference-engines) temelde bu kuralı tekrar tekrar uygular. Ayrıntılı örnekler [tümdengelimli akıl yürütme](./deductive-reasoning) sayfasındadır.

### İki yaygın mantık hatası

Geçerli kuralların iki "kötü ikizi" vardır. İkisi de modus ponens ve modus tollens'e benzer ama geçerli değildir. Günlük hayatta çok sık yapılırlar.

::: warning Sonucu doğrulama hatası
`P → Q` ve `Q`'dan `P` çıkarılamaz. "Yağmur yağarsa yer ıslanır; yer ıslak. O halde yağmur yağmış." Model denetimi bunun karşı örneğini yukarıda buldu: yer başka bir nedenle de ıslanmış olabilir. Bu hataya **sonucu doğrulama** (**affirming the consequent**) denir. İlginç olan şudur: aynı biçim, "en olası açıklamayı tahmin etmek" için çok işe yarar. Bu kesin olmayan ama faydalı düşünceye abdüksiyon denir ve [abdüktif akıl yürütme](./abductive-reasoning) sayfasında anlatılır.
:::

::: warning Öncülü yanlışlama hatası
`P → Q` ve `¬P`'den `¬Q` çıkarılamaz. "Yağmur yağarsa yer ıslanır; yağmur yağmıyor. O halde yer kuru." Hortum yine bu sonucu bozar. Bu hataya **öncülü yanlışlama** (**denying the antecedent**) denir. Koşul bağlacı yalnızca "P olduğunda ne olur?" sorusunu cevaplar; "P olmadığında ne olur?" hakkında hiçbir şey söylemez.
:::

::: tip Akılda tutun
`P → Q` elinizdeyken güvenle yalnızca iki yöne gidebilirsiniz: `P`'den `Q`'ya (modus ponens) ve `¬Q`'dan `¬P`'ye (modus tollens).
:::

## Mantıksal eşdeğerlik

İki formül her modelde aynı değeri alıyorsa **mantıksal olarak eşdeğerdir** (**logically equivalent**) ve `≡` ile gösterilir. Eşdeğer formüller birbirinin yerine yazılabilir. Bu, bir programın formülleri sadeleştirmesine ya da standart bir biçime çevirmesine olanak verir.

| Ad | Eşdeğerlik | Günlük dilde |
| --- | --- | --- |
| Çifte değilleme | `¬¬P ≡ P` | "Yağmıyor değil" = "yağıyor" |
| De Morgan (1) | `¬(P ∧ Q) ≡ ¬P ∨ ¬Q` | "Hem soğuk hem rüzgarlı değil" = "soğuk değil veya rüzgarlı değil" |
| De Morgan (2) | `¬(P ∨ Q) ≡ ¬P ∧ ¬Q` | "Ne çay ne kahve" = "çay değil ve kahve değil" |
| Koşulun açılımı | `P → Q ≡ ¬P ∨ Q` | "Yağarsa ıslanır" = "ya yağmıyor ya da ıslak" |
| Karşıt ters (**contrapositive**) | `P → Q ≡ ¬Q → ¬P` | "Yağarsa ıslanır" = "ıslak değilse yağmıyordur" |

Eşdeğerliği de doğruluk tablosuyla sınayabilirsiniz: iki formül her satırda aynı değeri veriyor mu?

```python
from itertools import product

def ise(a, b):
    return (not a) or b

def esdeger(f, g, degiskenler):
    for degerler in product([True, False], repeat=len(degiskenler)):
        model = dict(zip(degiskenler, degerler))
        if f(model) != g(model):
            return False         # bu modelde farklı değer aldılar
    return True

pq = ["P", "Q"]
print(esdeger(lambda m: not (m["P"] and m["Q"]),
              lambda m: (not m["P"]) or (not m["Q"]), pq))     # → True
print(esdeger(lambda m: not (m["P"] or m["Q"]),
              lambda m: (not m["P"]) and (not m["Q"]), pq))    # → True
print(esdeger(lambda m: ise(m["P"], m["Q"]),
              lambda m: ise(not m["Q"], not m["P"]), pq))      # → True
print(esdeger(lambda m: ise(m["P"], m["Q"]),
              lambda m: ise(m["Q"], m["P"]), pq))              # → False
```

İlk iki satır De Morgan kurallarını, üçüncüsü karşıt tersi doğrular. Dördüncü satır önemli bir farkı gösterir: `P → Q` ile `Q → P` eşdeğer değildir.

::: warning Bir koşulun tersi, kendisiyle aynı şey değildir
"Yağmur yağarsa yer ıslanır" doğruysa, "yer ıslanırsa yağmur yağmıştır" doğru olmak zorunda değildir. `Q → P`'ye `P → Q`'nun **tersi** (**converse**) denir. Tersi kendisiyle karıştırmak, yukarıdaki sonucu doğrulama hatasının ta kendisidir. Eşdeğer olan, karşıt terstir: "yer ıslak değilse yağmur yağmıyordur."
:::

::: tip Akılda tutun
İki formül her modelde aynı değeri alıyorsa eşdeğerdir. `P → Q`'nun eşdeğeri `¬Q → ¬P`'dir, `Q → P` değil.
:::

## Doğruluk tablosunun bedeli

Doğruluk tablosu basit ve kesindir. Ama boyutu çok hızlı büyür. Her yeni değişken satır sayısını ikiye katlar:

```python
for n in [2, 3, 10, 20, 30, 50]:
    print(n, 2 ** n)
# → 2 4
# → 3 8
# → 10 1024
# → 20 1048576
# → 30 1073741824
# → 50 1125899906842624
```

Elli değişkenli bir formülün tablosunda bir katrilyondan fazla satır vardır. Bir bilgi tabanının yüzlerce ya da binlerce önerme içermesi olağandır. Böyle bir büyümeye **üstel büyüme** (**exponential growth**) denir ve yapay zekanın her yerinde karşınıza çıkar. Aynı sorun [arama algoritmalarında](./search-algorithms) da olasılık sayısının patlaması olarak görünür.

Bu yüzden gerçek sistemler bütün tabloyu yazmaz. İki ana yol vardır:

- **Çıkarım kurallarıyla kanıt kurmak.** Program modus ponens gibi kurallarla yalnızca sorguya giden adımları üretir. Tabloyu hiç kurmaz. [Çıkarım motorları](./inference-engines) bu yolu izler.
- **Akıllı model araması.** SAT çözücüleri (**SAT solver**) adı verilen programlar, bir formülü doğru yapan bir model arar. Umutsuz değer birleşimlerini erkenden eleyerek çoğu gerçek problemde bütün tabloyu dolaşmadan sonuca varırlar. Donanım doğrulamasında ve zaman çizelgesi gibi problemlerde yaygın olarak kullanılırlar.

::: tip Akılda tutun
Doğruluk tablosu `2ⁿ` satır büyür. Küçük formülleri anlamak için mükemmeldir, büyük bilgi tabanları için ise kurallarla kanıt ya da akıllı arama gerekir.
:::

## Önerme mantığının sınırı: birinci dereceden mantığa bir bakış

Önerme mantığında her atomik önerme bölünmez bir bütündür. "Sokrates insandır" önermesine `P` dediğinizde, mantık bu cümlenin içinde "Sokrates" adlı bir kişi ve "insan olmak" adlı bir özellik bulunduğunu bilmez. Bu da bir sorun yaratır.

"Bütün insanlar ölümlüdür" cümlesini önerme mantığında tek bir formülle yazamazsınız. Her kişi için ayrı bir kural yazmanız gerekir: "Sokrates insansa Sokrates ölümlüdür", "Platon insansa Platon ölümlüdür" ve böyle sürer. Bin kişi için bin kural gerekir.

**Birinci dereceden mantık** (**first-order logic**, FOL), önerme mantığına üç şey ekleyerek bu sorunu çözer:

| Yeni parça | Ne işe yarar? | Örnek |
| --- | --- | --- |
| Nesneler (**objects**) | Dünyadaki tek tek şeyleri adlandırır | `Sokrates`, `Platon` |
| Yüklemler (**predicates**) | Nesnelerin özelliklerini ve aralarındaki ilişkileri anlatır | `İnsan(x)`, `Ölümlü(x)`, `Öğretmeni(x, y)` |
| Niceleyiciler (**quantifiers**) | "Hepsi" ve "en az biri" demeyi sağlar | `∀x` (her x için), `∃x` (en az bir x için) |

"Bütün insanlar ölümlüdür" artık tek bir formüldür: `∀x (İnsan(x) → Ölümlü(x))`. "Her x için, x insansa x ölümlüdür" diye okunur. "Bazı ölümlüler filozoftur" ise `∃x (Ölümlü(x) ∧ Filozof(x))` olur.

<AiPropVsFolDiagram />

Sonlu ve küçük bir dünyada niceleyicileri Python'un `all` ve `any` fonksiyonlarıyla taklit edebilirsiniz. `all`, "her x için" sorusunu; `any`, "en az bir x için" sorusunu cevaplar:

```python
insanlar = {"Sokrates", "Platon", "Hipatia"}
olumluler = {"Sokrates", "Platon", "Hipatia", "Karabaş"}
filozoflar = {"Sokrates", "Platon", "Hipatia"}

print(all(x in olumluler for x in insanlar))      # ∀x İnsan(x) → Ölümlü(x)   → True
print(any(x in filozoflar for x in olumluler))    # ∃x Ölümlü(x) ∧ Filozof(x) → True
print(all(x in insanlar for x in olumluler))      # ∀x Ölümlü(x) → İnsan(x)   → False
print([x for x in olumluler if x not in insanlar])  # → ['Karabaş']
```

Burada her yüklemi, o özelliğe sahip nesnelerin kümesiyle gösterdik. İlk satır "her insan ölümlü mü?" diye sorar ve `True` alır. Üçüncü satır bunun tersini sorar: "her ölümlü insan mı?" Cevap `False`'tur, çünkü Karabaş adlı köpek ölümlüdür ama insan değildir. Son satır bu karşı örneği listeler.

::: warning Gerçek birinci dereceden mantık tablo ile çözülemez
Yukarıdaki örnek yalnızca dört nesnelik bir dünyada çalışır. Gerçek birinci dereceden mantıkta nesne sayısı sonsuz olabilir. O zaman bütün modelleri dolaşmak imkansızdır. Bu yüzden birinci dereceden mantık için kanıt kuran özel programlar, yani teorem ispatlayıcılar kullanılır. Bunlar [tümdengelimli akıl yürütme](./deductive-reasoning) sayfasında anlatılır.
:::

::: tip Akılda tutun
Önerme mantığı bütün cümlelerle çalışır. Birinci dereceden mantık cümlelerin içine girer: nesneler, yüklemler ve "her" ile "bazı" niceleyicileri ekler.
:::

## Yapay zekada mantığın yeri

Mantık, yapay zekanın en eski araçlarından biridir. Bilgiyi kesin ve denetlenebilir biçimde yazmanın yolunu verir. Bu bölümün pek çok konusu mantığın üzerine kurulur:

- [Bilgi temsili](./knowledge-representation), dünyayla ilgili bilgiyi formüller, kurallar ve ilişkiler olarak yazmanın yollarını anlatır.
- [Kural tabanlı sistemler](./rule-based-systems) ve [uzman sistemler](./expert-systems), "eğer ... ise ..." kurallarından oluşan bilgi tabanlarıyla çalışır.
- [Çıkarım motorları](./inference-engines), bu kurallara modus ponens gibi çıkarım kurallarını otomatik olarak uygular.
- [Ontolojiler](./ontologies) ve [bilgi grafları](./knowledge-graphs), birinci dereceden mantığın daha sınırlı ama daha hızlı çalışan türlerini kullanır.
- [Kısıt sağlama](./constraint-satisfaction) ve [planlama sistemleri](./planning-systems), problemleri mantıksal koşullar olarak yazar ve bunları sağlayan çözümler arar.

### Üç akıl yürütme türü

Mantık, "doğru sonuca hangi yollarla varılır?" sorusunun yalnızca bir cevabıdır. Felsefeci Charles Sanders Peirce, 19. yüzyılın ikinci yarısında üç temel çıkarım türünü birbirinden ayırdı. Bu ayrım bugün yapay zekayı anlamak için de çok kullanışlıdır:

| Tür | Yönü | Sonuç ne kadar güvenilir? | Yapay zekada nerede? |
| --- | --- | --- | --- |
| [Tümdengelim](./deductive-reasoning) | Genel kuraldan tek tek durumlara | Öncüller doğruysa **kesin** | Teorem ispatlayıcılar, kural tabanlı sistemler |
| [Tümevarım](./inductive-reasoning) | Tek tek örneklerden genel kurala | **Olası**; yeni örnek onu çürütebilir | Makine öğrenmesi |
| [Abdüksiyon](./abductive-reasoning) | Gözlemden onu açıklayan nedene | **Olası**; en iyi açıklama yanlış çıkabilir | Teşhis, hata ayıklama |

Bu sayfada gördüğünüz mantık, en çok tümdengelimin aracıdır. Geçerli çıkarım kuralları, doğru öncüllerden kesin sonuç üretir. Tümevarım ve abdüksiyon ise kesinlikten vazgeçer. Karşılığında öncüllerde bulunmayan yeni bilgi önerirler. Aşağıdaki şekil, Peirce'ün ünlü fasulye örneğiyle üç türü yan yana gösterir.

<AiReasoningTypesDiagram />

::: tip Akılda tutun
Mantık, yapay zekaya kesin ve denetlenebilir çıkarım sağlar. Belirsiz dünyada ise tek başına yetmez. Orada tümevarım ve abdüksiyon devreye girer.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Akıl yürütme | Reasoning | Bilinenlerden yeni bir sonuca varma. |
| Önerme | Proposition | Doğru ya da yanlış olabilen cümle. |
| Önerme mantığı | Propositional logic | Bütün önermeleri bağlaçlarla birleştiren mantık sistemi. |
| Doğruluk değeri | Truth value | Bir önermenin doğru (D) ya da yanlış (Y) olması. |
| Atomik önerme | Atomic proposition | İçinde başka önerme barındırmayan önerme. |
| Bağlaç | Connective | `¬`, `∧`, `∨`, `→`, `↔` gibi önermeleri birleştiren işaret. |
| Öncül / sonuç | Antecedent / consequent | `P → Q`'da `P` ve `Q`. |
| Doğruluk tablosu | Truth table | Bir formülün bütün değer birleşimlerindeki değerini listeleyen tablo. |
| Model | Model | Değişkenlere bir değer ataması; dünyanın olası bir hali. |
| Geçerli formül, totoloji | Valid formula, tautology | Her modelde doğru olan formül. |
| Karşılanabilir | Satisfiable | En az bir modelde doğru olan formül. |
| Çelişki | Contradiction | Hiçbir modelde doğru olmayan formül. |
| Bilgi tabanı | Knowledge base | Doğru kabul edilen formüllerin listesi. |
| Gerektirme | Entailment | KB'nin doğru olduğu her modelde sorgunun da doğru olması (`KB ⊨ α`). |
| Model denetimi | Model checking | Gerektirmeyi bütün modelleri dolaşarak sınama. |
| Karşı örnek | Counterexample | Öncüllerin doğru, sonucun yanlış olduğu model. |
| Çıkarım kuralı | Inference rule | Geçerli bir öncül-sonuç kalıbı; örneğin modus ponens. |
| Mantıksal eşdeğerlik | Logical equivalence | Her modelde aynı değeri alma (`≡`). |
| Karşıt ters | Contrapositive | `P → Q` için `¬Q → ¬P`; kendisiyle eşdeğerdir. |
| Birinci dereceden mantık | First-order logic | Nesneler, yüklemler ve niceleyiciler içeren mantık. |
| Yüklem | Predicate | Nesnelerin özelliği ya da ilişkisi: `İnsan(x)`. |
| Niceleyici | Quantifier | `∀` (her) ve `∃` (en az bir). |

## Özet

::: tip Özet
- Mantık, bir sonucun bilinenlerden kesinlikle çıkıp çıkmadığına cümlelerin biçimine bakarak karar verir.
- Önerme, doğru ya da yanlış olabilen cümledir. Bağlaçlar (`¬`, `∧`, `∨`, `→`, `↔`) önermeleri birleştirir.
- Doğruluk tablosu bütün değer birleşimlerini listeler. `n` değişken için `2ⁿ` satır vardır ve `itertools.product` bunları üretir.
- `P → Q` yalnızca `P` doğru, `Q` yanlışken yanlıştır. Neden ve sonuç ilişkisi kurmaz.
- Formüller geçerli (her modelde doğru), karşılanabilir (en az birinde doğru) ya da çelişki (hiçbirinde doğru değil) olabilir.
- KB ⊨ α, KB'nin doğru olduğu her modelde α'nın da doğru olmasıdır. Model denetimi bunu bütün modelleri dolaşarak sınar.
- Modus ponens ve modus tollens geçerlidir. Sonucu doğrulama ve öncülü yanlışlama geçerli değildir.
- Birinci dereceden mantık nesneler, yüklemler ve niceleyiciler ekler. "Bütün insanlar ölümlüdür" tek formülle yazılabilir.
- Tümdengelim kesin, tümevarım ve abdüksiyon olası sonuç verir.
:::

## Kaynaklar

- [Stanford Encyclopedia of Philosophy: Classical Logic](https://plato.stanford.edu/entries/logic-classical/)
- [Stanford Encyclopedia of Philosophy: Logical Consequence](https://plato.stanford.edu/entries/logical-consequence/)
- [Wikipedia: Propositional calculus](https://en.wikipedia.org/wiki/Propositional_calculus)
- [Wikipedia: Truth table](https://en.wikipedia.org/wiki/Truth_table)
- [Wikipedia: First-order logic](https://en.wikipedia.org/wiki/First-order_logic)
- [Python belgeleri: itertools.product](https://docs.python.org/3/library/itertools.html#itertools.product)
