---
title: Dilbilgisi tabanlı kod çözme (Grammar-Based Decoding)
description: Çıktıyı biçimsel bir dilbilgisiyle kısıtlamak, düzenli ifadelerin neden iç içe yapılara yetmediği, bağlamdan bağımsız dilbilgileri ve ayrıştırma ağacı, llama.cpp'deki GBNF biçimi ve JSON Schema dönüşümü, düzenli ifade kısıtları ve Outlines, Python ile yığın kullanan küçük bir dilbilgisi denetleyicisi, çıkmazlar ve güvenlik.
---

# Dilbilgisi tabanlı kod çözme (Grammar-Based Decoding)

[Kısıtlı kod çözme](./constrained-decoding) konusunda, kurala aykırı token'ları maskeleyerek bir LLM'in çıktısını bir biçime zorlamayı gördük. Geriye bir soru kalıyor: "kural"ı nasıl yazacağız? Dilbilgisi tabanlı kod çözme (**grammar-based decoding**), bu kuralları biçimsel bir dilbilgisi olarak, yani programlama dillerinin sözdizimini tarif etmek için kullanılan gösterimle yazmaktır. Bu sayfada düzenli ifadelerin neden her zaman yetmediğini, bağlamdan bağımsız dilbilgilerini, llama.cpp'deki GBNF biçimini ve yığın kullanan küçük bir denetleyiciyi Python'da göreceksiniz.

::: info Bu konuda
- Kuralları yazmanın iki yolu: düzenli ifadeler ve dilbilgileri
- Düzenli ifadeler neden iç içe yapılara yetmez?
- Bağlamdan bağımsız dilbilgisi: terminaller, kurallar, başlangıç sembolü ve ayrıştırma ağacı
- llama.cpp'de GBNF ve JSON Schema'dan dilbilgisine dönüşüm
- Düzenli ifade kısıtları ve Outlines
- Python ile yığın kullanan bir dilbilgisi denetleyicisi ve maskeli üretim
- Tuzaklar: çıkmazlar, sınırsız boşluk, görünmeyen dilbilgisi ve güvenlik
:::

## Kuralları yazmanın iki yolu

Kısıtlı kod çözmenin her adımında aynı soru sorulur: "Şimdiye kadar yazılan metnin sonuna bu token eklenirse, sonuç hala kurala uygun bir metnin **başlangıcı** olur mu?" Bu soruyu cevaplayabilmek için kuralın makinenin anlayacağı bir biçimde yazılmış olması gerekir. İki yaygın yol vardır:

1. **Düzenli ifadeler** (**regular expression**, kısaca **regex**): Telefon numarası, tarih, saat, ürün kodu gibi düz kalıplar için kısa ve tanıdık bir gösterim. `\d{4}-\d{2}-\d{2}` dört rakam, tire, iki rakam, tire, iki rakam demektir, yani `2026-11-28` gibi bir tarih.
2. **Biçimsel dilbilgileri** (**formal grammar**): Kuralların birbirine atıf yapabildiği, iç içe yapıları tarif edebilen daha güçlü bir gösterim. JSON, aritmetik ifadeler, SQL sorguları ya da bir programlama dilinin sözdizimi bu yolla tarif edilir.

İkisi arasındaki fark yalnızca yazım kolaylığı değildir. Tarif edebildikleri metin kümeleri farklıdır.

## Düzenli ifadeler neden iç içe yapılara yetmez?

Bir düzenli ifade, arka planda bir **sonlu durumlu otomata** (**finite-state automaton**, kısaca FSM) çevrilir. [Kısıtlı kod çözme](./constrained-decoding) konusundaki saat örneğinde gördüğünüz gibi bu makine her an sınırlı sayıda durumdan birindedir ve geçmiş hakkında bildiği tek şey, bulunduğu durumdur. Başka bir belleği yoktur.

Şimdi iç içe listeleri düşünün: `[1,[2,[3]]]`. Bu metnin doğru kapanması için makinenin kaç köşeli parantez açıldığını hatırlaması gerekir: üç açıldıysa üç kapanmalıdır. Derinlik 3 ile sınırlıysa bunu durumlarla takip edebilirsiniz: "derinlik 1", "derinlik 2", "derinlik 3". Ama derinlik sınırsızsa, sonlu sayıda durum her derinliği ayırt edemez. Bir yerde 1000 kez açılmış parantezle 1001 kez açılmış parantez aynı duruma düşer ve makine kaç tane kapatması gerektiğini bilemez.

Bilgisayar biliminde bu sınır iyi bilinir. `aⁿbⁿ` dili, yani önce n tane `a`, sonra tam n tane `b` içeren metinler, hiçbir düzenli ifadeyle tarif edilemez. Dengeli parantezler de öyle. Bu dilleri tarif etmek için bağlamdan bağımsız dilbilgileri, onları tanımak için de bir **yığın** (**stack**) kullanan makineler gerekir. Yığın, üst üste konan tabaklar gibidir: en son konan en önce alınır. Her açılan parantezde yığına bir tabak koyar, her kapanan parantezde bir tabak alırsınız. Bu makinelere **yığınlı otomat** (**pushdown automaton**) denir.

<LlmGrammarHierarchyDiagram />

Bu sınıflandırmaya Chomsky hiyerarşisi denir. Düzenli diller hiyerarşinin en alt basamağıdır (Tip 3). Bağlamdan bağımsız diller bir üst basamaktır (Tip 2) ve düzenli dillerin hepsini içerir. Yani bir düzenli ifadeyle yazabildiğiniz her kuralı bir dilbilgisiyle de yazabilirsiniz, ama tersi doğru değildir.

LLM çıktıları için bunun pratik sonucu şudur: JSON, iç içe nesneler ve dizilerle sınırsız derinliğe inebilir. "Herhangi bir geçerli JSON" kuralı düzenli bir ifadeyle yazılamaz, bir dilbilgisi gerekir. OpenAI'ın 2024'teki Structured Outputs duyurusu da bu nedenle JSON şemalarını bağlamdan bağımsız bir dilbilgisine çevirdiklerini, sonlu durumlu makinelerin genel olarak özyinelemeli tipleri ifade edemediğini söyler.

::: tip Akılda tutun
Düz bir kalıp için düzenli ifade yeterlidir. İç içe geçebilen bir yapı için dilbilgisi gerekir, çünkü açılan her şeyin kapanmasını takip etmek bellek, yani bir yığın ister.
:::

## Bağlamdan bağımsız dilbilgisi

Bir **bağlamdan bağımsız dilbilgisi** (**context-free grammar**, kısaca **CFG**) dört parçadan oluşur:

- **Terminaller** (**terminals**): Çıktıda gerçekten görünen karakterler ya da karakter dizileri. Örneğin `[`, `]`, `,` ve rakamlar.
- **Nonterminaller** (**nonterminals**): Kuralların adları. Çıktıda görünmezler, bir kalıbın yerini tutarlar. Örneğin `liste`, `eleman`, `rakam`.
- **Kurallar** (**production rules**): Bir nonterminalin neyle değiştirilebileceğini söyler. Her kuralın sol tarafında tek bir nonterminal vardır.
- **Başlangıç sembolü** (**start symbol**): Bütün çıktıyı temsil eden nonterminal.

İç içe rakam listeleri için küçük bir dilbilgisi yazalım:

```text
liste  ::= "[" (eleman ("," eleman)*)? "]"
eleman ::= rakam | liste
rakam  ::= [0-9]
```

Gösterimi okuyalım. `::=` "şöyle tanımlanır" demektir. Tırnak içindeki her şey terminaldir. `|` "ya da", `*` "sıfır ya da daha fazla kez", `?` "isteğe bağlı" anlamına gelir, parantezler gruplar. `[0-9]` ise 0'dan 9'a kadar herhangi bir karakterdir. Buna göre bir liste, köşeli parantezle açılır, isteğe bağlı olarak bir eleman ve virgülle ayrılmış başka elemanlar içerir, köşeli parantezle kapanır. Bir eleman ya bir rakamdır ya da **yeniden bir liste**. İç içe yapıyı mümkün kılan şey bu son ayrıntıdır: `eleman` kuralı, `liste` kuralına geri döner. Bir kuralın doğrudan ya da dolaylı olarak kendine başvurmasına **özyineleme** (**recursion**) denir.

"Bağlamdan bağımsız" adı, kuralların sol tarafında tek bir nonterminal olmasından gelir. `eleman` nerede geçerse geçsin, çevresinde ne olursa olsun, aynı kurallarla açılır.

Bir metnin bu dilbilgisine uyduğunu göstermenin yolu, onun **ayrıştırma ağacını** (**parse tree**) kurmaktır. Ağacın kökünde başlangıç sembolü, yapraklarında terminaller vardır. Yapraklar soldan sağa okununca metnin kendisi çıkar:

<LlmGrammarParseTreeDiagram />

Dilbilgisi tabanlı kod çözme, bu ağacı üretim sırasında, token token kurar. Her adımda "ağacı tamamlamanın hala bir yolu var mı?" diye bakar. Varsa token izinlidir, yoksa maskelenir.

## llama.cpp'de GBNF

Açık ağırlıklı modelleri yerel olarak çalıştırmak için yaygın kullanılan llama.cpp projesi, dilbilgilerini **GBNF** (GGML BNF) adlı bir biçimde kabul eder. GBNF, programlama dillerinin sözdizimini tarif etmekte kullanılan klasik Backus-Naur biçiminin (BNF), düzenli ifadelerden ödünç alınmış birkaç özellikle genişletilmiş halidir. Projenin belgelerine göre temel kurallar şunlardır:

| Yazım | Anlamı | Örnek |
| --- | --- | --- |
| `ad ::= ...` | Bir kural tanımı; adlar tireli küçük harfli kelimelerdir | `ozet ::= [^\n]+` |
| `root` | Bütün çıktının uyması gereken başlangıç kuralı | `root ::= liste` |
| `"..."` | Aynen yazılması gereken karakterler | `"KATEGORI: "` |
| `[a-z]`, `[^\n]` | Karakter aralığı ve onun tersi | `[0-9]` |
| `\|` ve `( )` | Seçenekler ve gruplama | `"iade" \| "fatura"` |
| `*`, `+`, `?` | Sıfır ya da daha fazla, bir ya da daha fazla, isteğe bağlı | `[0-9]+` |
| `{m}`, `{m,n}` | Tam m kez ya da m ile n arası tekrar | `[0-9]{4}` |
| `#` | Yorum satırı | `# açıklama` |

Bizim liste dilbilgimiz GBNF'de, başlangıç kuralı eklenerek şöyle yazılır:

```text
root   ::= liste
liste  ::= "[" (eleman ("," eleman)*)? "]"
eleman ::= rakam | liste
rakam  ::= [0-9]
```

Daha pratik bir örnek: destek taleplerini sınıflandıran bir sistem, JSON yerine üç satırlık sabit bir metin biçimi isteyebilir. Biçimi şu dilbilgisi tarif eder:

```text
# destek talebi için üç satırlık cevap biçimi
root     ::= "KATEGORI: " kategori "\n" "ACILIYET: " [1-3] "\n" "OZET: " ozet "\n"
kategori ::= "iade" | "fatura" | "teknik" | "diger"
ozet     ::= [^\n]{1,120}
```

Bu dilbilgisiyle model ilk satıra yalnızca dört kategoriden birini, ikinci satıra yalnızca 1, 2 ya da 3 rakamını yazabilir. Üçüncü satıra ise satır sonu içermeyen, 1 ile 120 karakter arasında serbest bir özet yazar. Dilbilgisi bir dosyaya kaydedilip llama.cpp'nin komut satırı araçlarına `--grammar-file` ile verilir:

```sh
llama-cli -m model.gguf --grammar-file destek.gbnf -p 'Müşteri mesajını sınıflandır: ...'
```

Dilbilgisini dosya yerine doğrudan metin olarak vermek için `--grammar`, sunucu modunda (`llama-server`) ise isteğin gövdesindeki `grammar` alanı kullanılır.

### JSON Schema'dan dilbilgisine

JSON çıktı için dilbilgisini elle yazmak zorunda değilsiniz. llama.cpp, JSON Schema'nın bir alt kümesini GBNF'ye kendisi çevirir. Komut satırında şema `-j` (uzun adıyla `--json-schema`) seçeneğiyle verilir. `llama-server`'da tamamlama uç noktalarına `json_schema` alanı, OpenAI uyumlu `/chat/completions` uç noktasına ise `response_format` alanı kullanılır. Proje, bu dönüşümü önceden yapıp uyarıları görmek için bir Python dönüştürücü de içerir. Herhangi bir geçerli JSON'u kabul eden genel bir dilbilgisi ise projenin `grammars/json.gbnf` dosyasında hazırdır; [JSON modu](./json-mode) konusunda bu dosyadan bir parça gösteriliyor.

::: warning Model dilbilgisini görmez
llama.cpp belgeleri açıkça uyarır: JSON şeması yalnızca çıktıyı kısıtlamak için kullanılır, isteme eklenmez. Model şemadan habersizdir. Modelin beklenen yapıyı anlaması için onu isteminizde de tarif etmeniz gerekir. Aynı şey elle yazılmış GBNF dilbilgileri için de geçerlidir. Dilbilgisi modelin önündeki yolları kapatır, ama modele nereye gittiğini söylemez. Bu bilgiyi alamayan model maskeyle sürekli çatışır ve kalitesiz içerik üretir.
:::

::: warning Desteklenmeyen şema özellikleri sessizce atlanabilir
llama.cpp belgelerine göre dönüştürücünün desteklemediği şema özellikleri hata vermeden atlanır. Yani şemanıza yazdığınız bir kısıt, üretim sırasında hiç uygulanmıyor olabilir. Dönüştürücüyü önceden çalıştırıp uyarılarına bakın ve çıktıyı her zaman kendi kodunuzda doğrulayın.
:::

::: warning Yavaş dilbilgileri
Dilbilgisinin yazılışı hızını etkiler. llama.cpp belgeleri, `x? x? x? ... x?` gibi tekrarlanan isteğe bağlı öğelerin örneklemeyi aşırı yavaşlatabileceğini, bunun yerine `x{0,N}` yazılması gerektiğini söyler. Genel kural: aynı metni birçok farklı yoldan üretebilen belirsiz (**ambiguous**) dilbilgileri, denetleyicinin aynı anda birçok olasılığı takip etmesine yol açar ve yavaştır.
:::

## Düzenli ifade kısıtları ve Outlines

Kuralınız düz bir kalıpsa dilbilgisine gerek yoktur; bir düzenli ifade yeterlidir ve daha hızlıdır. Willard ve Louf'un 2023'te yayımladığı "Efficient Guided Generation for Large Language Models" makalesi, metin üretimini bir sonlu durumlu makinenin durumları arasındaki geçişler olarak yeniden ifade eder. Düzenli ifade bir makineye çevrilir ve sözlükteki her token için "bu durumdan bu token'la nereye gidilir?" bilgisi üretimden önce bir indekste hesaplanır. Böylece üretim sırasındaki ek maliyet çok küçük kalır. Makale aynı çerçevenin bağlamdan bağımsız dilbilgilerine de genişletilebildiğini gösterir.

Makalenin yöntemi, .txt (dottxt) şirketinin geliştirdiği açık kaynak **Outlines** kütüphanesinde uygulanmıştır. Outlines'ın belgelerine göre kütüphane şu kısıt türlerini destekler: düzenli ifadeler, JSON şemaları ve Pydantic modelleri, sabit seçenekler (örneğin "Olumlu", "Olumsuz", "Nötr" etiketlerinden biri) ve dilbilgileri. Bu kütüphaneler sürekli geliştiği için kod yazmadan önce güncel belgelere bakın.

Bağlamdan bağımsız dilbilgileri için hızı artırmaya yönelik başka çalışmalar da vardır. 2024'te yayımlanan XGrammar makalesi, sözlüğü önceden kontrol edilebilen ve üretim anında kontrol edilmesi gereken token'lar olarak ikiye ayırır, yığın durumlarını verimli saklayan bir yapı kullanır ve mevcut çözümlere göre 100 kata varan hızlanma bildirir.

::: tip Akılda tutun
Kalıp düzse düzenli ifade, iç içe yapı varsa dilbilgisi kullanın. Her ikisinde de ağır iş, üretim başlamadan önce yapılan ön hesaplamadadır.
:::

## Python ile yığınlı bir denetleyici

Dilbilgisi tabanlı kod çözmenin kalbi, "bu metin kurala uygun bir metnin başlangıcı mı?" sorusunu cevaplayan bir denetleyicidir. Liste dilbilgimiz için bu denetleyiciyi elle yazalım. Dilbilgisinde iç içe geçen tek yapı liste olduğu için, yığın yerine bir **derinlik sayacı** yeterlidir: her `[` sayacı bir artırır, her `]` bir azaltır. Sayaç, yalnızca tek tür tabağın konduğu bir yığının yüksekliğidir. Bunun yanında makinenin bir de "şimdi ne bekliyorum?" durumu vardır:

```python
def durumu_bul(metin):
    durum, derinlik = "baslangic", 0
    for k in metin:
        if durum == "bitti":
            return None
        if k == "[" and durum in ("baslangic", "eleman_veya_kapa", "eleman"):
            derinlik += 1
            durum = "eleman_veya_kapa"
        elif k.isdigit() and durum in ("eleman_veya_kapa", "eleman"):
            durum = "virgul_veya_kapa"
        elif k == "," and durum == "virgul_veya_kapa":
            durum = "eleman"
        elif k == "]" and durum in ("eleman_veya_kapa", "virgul_veya_kapa"):
            derinlik -= 1
            durum = "bitti" if derinlik == 0 else "virgul_veya_kapa"
        else:
            return None
    return durum, derinlik

for metin in ["[1,[2,3]]", "[1,[2,3]", "[1,,2]", "[[[]]]", "[1]2"]:
    print(f"{metin:10} → {durumu_bul(metin)}")
```

```text
[1,[2,3]]  → ('bitti', 0)
[1,[2,3]   → ('virgul_veya_kapa', 1)
[1,,2]     → None
[[[]]]     → ('bitti', 0)
[1]2       → None
```

Fonksiyon metni karakter karakter okur. Dört "bekleme" durumu var:

- `baslangic`: Henüz hiçbir şey yazılmadı; yalnızca `[` gelebilir.
- `eleman_veya_kapa`: Bir liste yeni açıldı; bir eleman (rakam ya da yeni liste) ya da hemen `]` gelebilir. Boş liste `[]` geçerlidir.
- `eleman`: Bir virgül yazıldı; mutlaka bir eleman gelmeli.
- `virgul_veya_kapa`: Bir eleman bitti; virgül ya da `]` gelebilir.

Bir `]` derinliği sıfıra indirirse en dıştaki liste kapanmıştır ve durum `bitti` olur. Ondan sonra gelen her karakter kuralı bozar. Fonksiyon kuralı bozan bir karakter görürse `None` döndürür.

Çıktıda beş durumu görüyoruz. `[1,[2,3]]` tamamlanmış bir listedir. `[1,[2,3]` tamamlanmamış ama **geçerli bir başlangıçtır**: bir `]` daha gelirse tamamlanır ve derinlik 1 bunu söyler. `[1,,2]` ikinci virgülde, `[1]2` ise liste kapandıktan sonra gelen `2`'de bozulur. Kısıtlı kod çözme için önemli olan tam bu ayrımdır: bir metin henüz bitmemiş olabilir, ama bitirilebilir olduğu sürece üretim devam edebilir.

Şimdi bu denetleyiciyi maskeli üretimde kullanalım. Sözlükte tek karakterlik token'ların yanında `[1`, `]]`, `,[` gibi birden fazla karaktere yayılan token'lar ve kurala hiç uymayan `x` ve boşluk token'ları var. Model yerine, sabit eğilimlere rastgele gürültü eklenerek üretilen uydurma logitler kullanıyoruz. `durumu_bul` yukarıdaki gibi tanımlıdır:

```python
import random

sozluk = ["[", "]", ",", "1", "2", "7", "[1", "]]", ",[", "x", " ", "<son>"]
egilim = {"[": 1.0, "]": 0.8, ",": 1.2, "1": 1.0, "2": 0.9, "7": 0.6, "[1": 0.9,
          "]]": 0.7, ",[": 0.8, "x": 1.5, " ": 1.3, "<son>": 0.5}

def uret(tohum, en_fazla_adim=20, izle=False):
    rng = random.Random(tohum)
    cikti = ""
    for adim in range(en_fazla_adim):
        logitler = {t: egilim[t] + rng.gauss(0, 1) for t in sozluk}
        if durumu_bul(cikti)[0] == "bitti":
            izinli = ["<son>"]
        else:
            izinli = [t for t in sozluk if t != "<son>" and durumu_bul(cikti + t) is not None]
        serbest = max(logitler, key=logitler.get)
        secilen = max(izinli, key=logitler.get)
        if izle:
            print(f"{adim:2}. maskesiz: {serbest!r:7} izinli: {len(izinli)}  seçilen: {secilen!r}")
        if secilen == "<son>":
            return cikti
        cikti += secilen
    return cikti + "  (bitmedi)"

print(uret(12, izle=True))
print(uret(4))
```

```text
 0. maskesiz: ']]'    izinli: 2  seçilen: '[1'
 1. maskesiz: '1'     izinli: 3  seçilen: ','
 2. maskesiz: '2'     izinli: 5  seçilen: '2'
 3. maskesiz: '1'     izinli: 3  seçilen: ','
 4. maskesiz: '['     izinli: 5  seçilen: '['
 5. maskesiz: '['     izinli: 7  seçilen: '['
 6. maskesiz: '1'     izinli: 7  seçilen: '1'
 7. maskesiz: ']'     izinli: 4  seçilen: ']'
 8. maskesiz: ','     izinli: 4  seçilen: ','
 9. maskesiz: 'x'     izinli: 5  seçilen: '1'
10. maskesiz: '[1'    izinli: 4  seçilen: ']]'
11. maskesiz: ','     izinli: 1  seçilen: '<son>'
[1,2,[[1],1]]
[1,[[[1,7,7,2]],[2,[[1  (bitmedi)
```

Kod her adımda önce sahte logitleri üretir. `random.Random(tohum)` ile oluşturulan rastgele sayı üreteci, aynı tohumla her çalıştırmada aynı sayıları verir; böylece çıktı tekrarlanabilir. İzinli token'lar, denetleyiciye "metnin sonuna bu token eklenirse sonuç hala geçerli bir başlangıç mı?" diye sorularak bulunur. Özel `<son>` token'ı yalnızca liste tamamen kapandığında izinlidir ve o anda tek izinli token odur. Seçim açgözlüdür: izinli token'lar arasından logiti en yüksek olan alınır.

İzlemede dikkat edilecek birkaç an:

- **0. adımda** model `]]` ile başlamak istiyor. Yalnızca `[` ve `[1` izinli; model `[1`'i seçiyor. Tek bir token iki karakter birden yazdı.
- **9. adımda** model `x` yazmak istiyor, maske bunu engelliyor ve izinli beş token arasından `1` seçiliyor.
- **10. adımda** `]]` token'ı tek seferde iki listeyi birden kapatıyor ve derinliği 2'den 0'a indiriyor. Denetleyici bunu karakter karakter işlediği için çok karakterli token'lar sorun çıkarmaz.
- **11. adımda** liste kapanmıştır ve tek izinli token `<son>`'dur.

İkinci çalıştırma (tohum 4) ise önemli bir dersi gösteriyor. Model her adımda kurala uygun bir token seçti, ama sürekli yeni listeler açtı ve 20 adımlık bütçe dolduğunda dört liste hala açıktı. Sonuç geçerli bir **başlangıçtır**, geçerli bir **çıktı** değildir.

::: warning Dilbilgisi bitişi garanti etmez
Maske, her adımda metnin tamamlanabilir kalmasını sağlar. Metnin gerçekten tamamlanmasını sağlamaz. Dilbilgisi sınırsız iç içe yapıya ya da sınırsız uzunlukta metne izin veriyorsa, model token bütçesi dolana kadar yazmaya devam edebilir. Bunu önlemenin yolları şunlardır: dilbilgisine sınır koymak (örneğin metin alanlarını `{1,120}` gibi bir tekrarla sınırlamak), istemde kısa bir çıktı istemek ve çıktının tamamlanıp tamamlanmadığını her zaman kontrol etmek.
:::

::: warning Sınırsız boşluk
JSON'da değerlerin arasına istenildiği kadar boşluk konabilir. Bunu birebir izleyen bir dilbilgisi, modelin sonsuza kadar boşluk ya da satır sonu üretmesine izin verir. llama.cpp'nin `json.gbnf` dosyasındaki boşluk kuralı bu yüzden sınırlıdır: `ws ::= | " " | "\n" [ \t]{0,20}`, yani hiç boşluk, tek bir boşluk ya da bir satır sonu ve ardından en fazla 20 boşluk ya da sekme. Kendi dilbilgilerinizi yazarken serbest bırakılan her tekrarın bir üst sınırı olsun.
:::

::: tip Akılda tutun
Dilbilgisi tabanlı kod çözme her adımda "bu metin hala tamamlanabilir mi?" diye sorar. Tamamlanabilir olmak ile tamamlanmış olmak farklıdır; bitişi dilbilgisindeki sınırlar ve sizin kontrolünüz sağlar.
:::

## Dilbilgisi güvenlik değildir

Dilbilgileri JSON dışındaki biçimler için de kullanılır: SQL sorguları, kabuk komutları, bir alana özgü küçük komut dilleri. Bu kullanım çekicidir, çünkü modelin sözdizimi hatası yapmasını imkansız hale getirir.

::: danger Sözdizimi doğru bir komut, güvenli bir komut değildir
Diyelim ki modelin yalnızca `SELECT` sorguları üretmesine izin veren bir dilbilgisi yazdınız ve sorguyu doğrudan veritabanınızda çalıştırıyorsunuz. Dilbilgisi `DROP TABLE` yazılmasını engeller, ama modelin `SELECT * FROM kullanicilar` yazıp bütün kullanıcı kayıtlarını okumasını engellemez. Kullanıcının mesajına ya da modelin okuduğu bir belgeye gizlenmiş talimatlar (istem enjeksiyonu) modeli tam olarak bunu yapmaya yönlendirebilir. Dilbilgisi biçimi kısıtlar, yetkiyi kısıtlamaz. Modelin ürettiği komutları her zaman en düşük yetkiyle (örneğin yalnızca okuma izni olan, yalnızca belirli tablolara erişebilen bir veritabanı kullanıcısıyla) çalıştırın ve hassas işlemler için ayrı bir izin denetimi yapın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Dilbilgisi tabanlı kod çözme | grammar-based decoding | Kısıtlı kod çözmede kuralların biçimsel bir dilbilgisiyle yazılması. |
| Biçimsel dilbilgisi | formal grammar | Bir dilin geçerli metinlerini tarif eden kurallar kümesi. |
| Bağlamdan bağımsız dilbilgisi | context-free grammar (CFG) | Her kuralın sol tarafında tek bir nonterminal olan dilbilgisi; iç içe yapıları tarif edebilir. |
| Terminal | terminal | Çıktıda gerçekten görünen karakter ya da karakter dizisi. |
| Nonterminal | nonterminal | Bir kuralın adı; çıktıda görünmez, bir kalıbın yerini tutar. |
| Kural | production rule | Bir nonterminalin neyle değiştirilebileceğini söyleyen tanım. |
| Ayrıştırma ağacı | parse tree | Bir metnin dilbilgisine göre nasıl türetildiğini gösteren ağaç. |
| Özyineleme | recursion | Bir kuralın doğrudan ya da dolaylı olarak kendine başvurması. |
| Düzenli ifade | regular expression (regex) | Düz metin kalıplarını tarif eden kısa gösterim; sonlu durumlu makineye çevrilir. |
| Yığınlı otomat | pushdown automaton | Bir yığın kullanan, bağlamdan bağımsız dilleri tanıyan makine. |
| GBNF | GGML BNF | llama.cpp'nin dilbilgisi biçimi; BNF'nin düzenli ifade özellikleriyle genişletilmiş hali. |
| Belirsiz dilbilgisi | ambiguous grammar | Aynı metni birden fazla yoldan türetebilen dilbilgisi. |

## Özet

::: tip Özet
- Dilbilgisi tabanlı kod çözme, kısıtlı kod çözmenin kurallarını biçimsel bir dilbilgisiyle yazmaktır.
- Düzenli ifadeler sonlu durumlu makinelere çevrilir ve düz kalıplar için yeterlidir. İç içe yapılar (iç içe JSON, dengeli parantezler) için bağlamdan bağımsız dilbilgisi ve bir yığın gerekir.
- Bir CFG terminallerden, nonterminallerden, kurallardan ve bir başlangıç sembolünden oluşur. Özyinelemeli kurallar iç içe yapıyı mümkün kılar.
- llama.cpp dilbilgilerini GBNF biçiminde kabul eder (`--grammar`, `--grammar-file`) ve JSON Schema'yı GBNF'ye çevirebilir (`-j`). Şema isteme eklenmez; yapıyı istemde de tarif edin.
- Outlines, Willard ve Louf'un (2023) yöntemiyle düzenli ifade, JSON şeması, sabit seçenek ve dilbilgisi kısıtları sunar.
- Maske metnin tamamlanabilir kalmasını sağlar, tamamlanmasını sağlamaz. Tekrarlara üst sınır koyun ve çıktının bittiğini kontrol edin.
- Dilbilgisi sözdizimini kısıtlar, yetkiyi kısıtlamaz. Modelin ürettiği komutları en düşük yetkiyle çalıştırın.
:::

## Kaynaklar

- [llama.cpp: GBNF Guide](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md)
- [llama.cpp: grammars/json.gbnf](https://github.com/ggml-org/llama.cpp/blob/master/grammars/json.gbnf)
- [Willard ve Louf (2023): Efficient Guided Generation for Large Language Models, arXiv:2307.09702](https://arxiv.org/abs/2307.09702)
- [Outlines (dottxt-ai/outlines) GitHub deposu](https://github.com/dottxt-ai/outlines)
- [Dong ve diğerleri (2024): XGrammar, arXiv:2411.15100](https://arxiv.org/abs/2411.15100)
- [Wikipedia: Context-free grammar](https://en.wikipedia.org/wiki/Context-free_grammar)
