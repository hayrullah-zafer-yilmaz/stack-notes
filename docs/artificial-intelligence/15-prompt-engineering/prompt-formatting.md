---
title: Prompt biçimlendirme (Prompt Formatting)
description: Başlıklar, listeler, numaralı adımlar ve boş satırlarla prompt'u okunur kılmak, tutarlı alan adları, modellerin biçime duyarlılığı (Sclar ve arkadaşları, 2023), prompt biçiminin cevap biçimine etkisi, Python'da bölümlü prompt üretme, boşluk temizleme ve alan adı denetimi, biçim varyantlarıyla test.
---

# Prompt biçimlendirme (Prompt Formatting)

İki prompt aynı şeyi söyleyip yine de farklı sonuç verebilir. Fark çoğu zaman sözcüklerde değil, yerleşimdedir: bölümlerin nerede başlayıp bittiği, adımların numaralı olup olmadığı, alan adlarının her yerde aynı yazılıp yazılmadığı. Bu sayfada prompt'u bir insanın ve bir modelin kolayca izleyebileceği biçimde nasıl düzenleyeceğinizi ve biçimin neden beklenenden fazla önemli olduğunu göreceksiniz.

::: info Bu konuda
- Biçim neden önemli: model "sayfayı" değil, token dizisini görür
- Modellerin biçime duyarlılığı: Sclar ve arkadaşlarının ölçümleri
- Başlıklar, madde listeleri ve numaralı adımlar
- Boşluklar, satır sonları ve görünmeyen karakterler
- Tutarlı alan adları
- Prompt'un biçimi cevabın biçimini etkiler
- Python ile bölümlü prompt, boşluk temizliği ve alan adı denetimi
- Biçimi tek bir varyantla değil, birkaç varyantla test etmek
:::

## Biçim neden önemli?

Bir dil modeline gönderdiğiniz metnin tamamına istem (**prompt**) denir. Model prompt'u sizin gördüğünüz gibi bir sayfa olarak görmez. Metin önce token adı verilen parçalara bölünür ve model bu parçaların sırasını okur. Bir başlık işareti (`##`), bir satır sonu, bir boşluk ya da iki nokta da birer token'dır ya da bir token'ın parçasıdır. Yani biçim, modelin gözünde içerikten ayrı bir "görünüş" değildir; metnin kendisidir. Token'ların nasıl oluştuğu [Token'laştırma süreci](../10-large-language-models/tokenization-pipeline) konusunda anlatılır.

Model ön eğitimde milyarlarca belge gördü: başlıklı makaleler, numaralı tarifler, alan adlı formlar, Markdown ile yazılmış teknik belgeler. Bu belgelerde biçim bir anlam taşır. Bir başlığın altındaki her şey o başlığa aittir. Numaralı bir listede sıra önemlidir. "Ad:" ile başlayan bir satırın devamı bir addır. Prompt'unuz bu alışılmış kalıpları kullandığında model metnin hangi parçasının ne işe yaradığını daha kolay çıkarır.

Prompt'un parçalarının neler olduğu (rol, görev, bağlam, örnekler, çıktı biçimi) [Prompt yapısı](./prompt-structure) konusunda anlatılır. Bu sayfa, o parçaları sayfaya nasıl yerleştireceğinizle ilgilidir.

::: tip Akılda tutun
Model için biçim süs değildir. Boşluklar, başlıklar ve iki noktalar da okuduğu metnin parçasıdır ve metnin anlamını etkiler.
:::

## Modeller biçime ne kadar duyarlı?

Biçimin etkisini ölçen en kapsamlı çalışmalardan biri Melanie Sclar ve arkadaşlarının 2023'te yayımladığı "Quantifying Language Models' Sensitivity to Spurious Features in Prompt Design" makalesidir. Yazarlar, anlamı değiştirmeyen küçük biçim farklarını sistemli olarak denedi:

- alan adı ile değer arasındaki ayraç (`:`, ` - `, ` || `, satır sonu),
- ayracın çevresindeki boşluklar (hiç, bir, iki boşluk ya da sekme),
- alan adlarının yazımı (`Passage:`, `PASSAGE:`, `passage:`),
- çoktan seçmeli şıkların numaralanması (`(A)`, `[A]`, `I.`, `1.`).

Super-NaturalInstructions veri kümesinden 53 görev üzerinde LLaMA-2 (7B, 13B, 70B), Falcon-7B ve GPT-3.5-Turbo gibi modelleri az örnekli ayarda ölçtüler. Bulgular şaşırtıcıydı:

- LLaMA-2-13B'de, anlamca eşdeğer biçimler arasında doğruluk farkı **76 puana** kadar çıktı.
- GPT-3.5-Turbo'da fark en fazla 56 puan, ortanca değeri 6,4 puandı.
- Duyarlılık model büyüdükçe, örnek sayısı arttıkça ya da talimat ayarından sonra da sürdü.
- Bir modelde iyi çalışan biçim, başka bir modelde iyi çalışmayabiliyordu. Biçimlerin başarısı modeller arasında yalnızca zayıf biçimde ilişkiliydi.

Makalenin tablosundaki bir örnek, farkın ne kadar küçük bir değişiklikten doğabildiğini gösteriyor:

<PeFormatSensitivityDiagram />

İki biçim arasındaki tek fark, alan adlarından sonraki iki noktadır. Bir insan için iki prompt aynıdır. Model için değildir.

Bu sonuçlar iki pratik ders verir. Birincisi: biçimi gelişigüzel seçmeyin, tutarlı ve alışılmış bir biçim kullanın. İkincisi: bir prompt'u tek bir biçimle deneyip "çalışıyor" ya da "çalışmıyor" demeyin. Yazarlar da tek bir biçimle tek bir sayı vermek yerine, birkaç makul biçim üzerindeki başarı aralığını raporlamayı önerdi. Bunu aşağıda küçük bir Python örneğiyle nasıl yapacağınızı göreceksiniz.

::: warning Ölçümler eski modellerde yapıldı
Bu ölçümler 2023'teki açık modellerde ve GPT-3.5-Turbo'da yapıldı. Bugünkü büyük sohbet modelleri biçim farklarına genellikle daha dayanıklıdır, ama duyarlılık sıfıra inmiş değildir ve küçük modellerde hala belirgindir. Kendi modelinizde ve kendi görevinizde ölçmeden hiçbir biçimin "güvenli" olduğunu varsaymayın.
:::

## Başlıklar ve bölümler

Uzun bir prompt'u tek bir paragraf olarak yazmak, en sık yapılan biçim hatasıdır. Görev, adımlar, çıktı biçimi ve özel durumlar birbirine karışır. Model hangi cümlenin bir adım, hangisinin bir kural olduğunu tahmin etmek zorunda kalır.

<PeFormatWallVsStructuredDiagram />

Başlıklar prompt'u adlandırılmış bölümlere ayırır. OpenAI'nin prompt rehberi (2026), Markdown başlıklarının ve listelerinin prompt'un farklı bölümlerini işaretlemeye yardım ettiğini yazar. Anthropic'in rehberi (2026) aynı iş için XML biçiminde etiketler önerir. İki yolun da amacı aynıdır: her bilginin hangi bölüme ait olduğunu açık etmek. Hangisini seçeceğiniz modele ve ekibinizin alışkanlığına bağlıdır. Markdown ile yazma [Markdown ile prompt](./markdown-prompting), etiketlerle yazma [XML ile prompt](./xml-prompting) konusunda ayrıntılı anlatılır.

Başlık kullanırken üç kural işe yarar:

- **Başlıklar kısa ve açıklayıcı olsun.** "Görev", "Adımlar", "Çıktı biçimi", "Bağlam" gibi adlar, bölümün içeriğini tek sözcükle söyler. Talimatın başka bir yerinde "Çıktı biçimi bölümündeki kalıbı kullan" diyerek bölüme adıyla başvurabilirsiniz.
- **Bir başlık düzeyi çoğu zaman yeter.** İç içe geçmiş dört düzey başlık, bir prompt için genellikle fazladır. Hiyerarşi gerçekten varsa (bir belgeler bölümünün içinde birkaç belge gibi) ikinci düzeyi kullanın.
- **Her prompt'ta aynı başlıkları kullanın.** Ekipteki bütün prompt'lar aynı bölüm adlarını kullanırsa, prompt'ları okumak, karşılaştırmak ve şablona dönüştürmek kolaylaşır. Şablonlar [Prompt şablonları](./prompt-templates) konusunda anlatılır.

::: tip Akılda tutun
Uzun bir prompt'u başlıklı bölümlere ayırın ve bölümlere adlarıyla başvurun. Aynı bölüm adlarını bütün prompt'larınızda kullanın.
:::

## Madde listeleri ve numaralı adımlar

Liste, birbirinden bağımsız maddeleri ayırmanın en kısa yoludur. Ama madde işareti ile numara aynı şeyi söylemez:

- **Madde işareti** (`-`) "bunların hepsi geçerli, sıra önemli değil" der. Kurallar, kısıtlar ve dikkat edilecek noktalar için uygundur.
- **Numara** (`1.`, `2.`) "bu sırayla yap" der. Sıranın önemli olduğu adımlar için uygundur.

Anthropic'in rehberi, adımların sırası ya da eksiksiz yapılması önemliyse talimatları numaralı liste ya da madde listesi olarak vermeyi önerir. Numaranın bir yan yararı daha vardır: çıktıda "2. adımı atladın" diye geri bildirim vermek ya da cevabın her adımı karşılayıp karşılamadığını denetlemek kolaylaşır.

```markdown
## Adımlar
1. Metindeki bütün tarihleri bul.
2. Her tarihi YYYY-MM-DD biçimine çevir.
3. Çevrilen tarihleri eskiden yeniye sırala.

## Kurallar
- Yılı yazmayan tarihleri atla.
- Göreli ifadeleri ("dün", "geçen hafta") tarih sayma.
```

Adımlar numaralı, çünkü sıralama ancak çevirmeden sonra yapılabilir. Kurallar madde işaretli, çünkü her biri her adımda geçerlidir ve aralarında sıra yoktur.

::: warning Her şeyi listeye çevirmeyin
Bir gerekçe ya da bağlam anlatırken madde listesi bilgiyi koparabilir. "Cevabınız sesli okunacak, bu yüzden kısaltma kullanmayın" cümlesi, neden ile kuralı birbirine bağlar. Bunu iki ayrı maddeye bölerseniz bağ kaybolur. Bağımsız kurallar için liste, birbirine bağlı düşünceler için düz cümle kullanın.
:::

## Boşluklar ve görünmeyen karakterler

Boş satırlar, bölümlerin ve örneklerin nerede bittiğini gösteren en sessiz ayraçtır. Bir bölümün sonunda bir boş satır bırakmak yeterlidir. Ama boşluklar, gözle görülmeyen sorunlara da yol açabilir:

- **Satır sonu boşlukları.** Bir satırın sonunda kalan boşluklar ekranda görünmez, ama model için birer token'dır. Birçok token'laştırıcıda boşluk, kendisinden sonraki sözcüğün token'ına yapışır (`" Olumlu"` tek bir token olabilir). Prompt'u `Duygu: ` diye, sonunda bir boşlukla bitirirseniz, modelden alışılmadık bir bölünmeyle devam etmesini istemiş olursunuz. Cevap satırını boşluksuz bitirmek daha güvenlidir.
- **Karışık satır sonları.** Windows'ta yazılmış metinler satır sonu olarak `\r\n`, diğerleri `\n` kullanır. Aynı prompt'ta ikisi karışırsa token dizisi tutarsızlaşır.
- **Sekmeler ve karışık girinti.** Bazı satırlar sekmeyle, bazıları boşlukla girintilenirse, model için bunlar farklı karakterlerdir.
- **Görünmeyen karakterler.** Bir web sayfasından ya da kelime işlemciden kopyalanan metinde bölünmez boşluk (`\u00a0`, **NBSP**) ya da sıfır genişlikli boşluk (`\u200b`) bulunabilir. Gözle sıradan boşluktan ayırt edilemezler.

Bunların hepsini elle aramak yerine, prompt'u modele göndermeden önce bir fonksiyonla temizleyebilirsiniz.

## Python ile bölümlü prompt ve boşluk temizliği

Aşağıdaki kod iki iş yapıyor. `bolumlu_prompt`, bir sözlükteki bölümlerden Markdown başlıklı bir prompt üretir. Bölümün içeriği bir liste ise maddeleri otomatik olarak numaralar. `bosluklari_duzelt` ise yukarıda saydığımız boşluk sorunlarını temizler.

Kodda kullanılan `re` modülü düzenli ifadelerle (**regular expressions**) metin kalıpları arar ve değiştirir. `re.sub(r" +\n", "\n", metin)` "satır sonundan önce gelen bir ya da daha çok boşluğu sil" demektir. `\n{3,}` ise "art arda üç ya da daha çok satır sonu" kalıbıdır.

```python
import re


def bolumlu_prompt(bolumler):
    parcalar = []
    for baslik, icerik in bolumler.items():
        if isinstance(icerik, list):
            icerik = "\n".join(f"{sira}. {madde}" for sira, madde in enumerate(icerik, 1))
        parcalar.append(f"## {baslik}\n{icerik.strip()}")
    return "\n\n".join(parcalar)


def bosluklari_duzelt(metin):
    metin = metin.replace("\r\n", "\n").replace("\t", "    ")
    metin = metin.replace("\u00a0", " ").replace("\u200b", "")
    metin = re.sub(r" +\n", "\n", metin)
    metin = re.sub(r"\n{3,}", "\n\n", metin)
    return metin.strip()


bolumler = {
    "Görev": "Müşteri e-postasını destek ekibi için özetle.  \t",
    "Adımlar": [
        "Müşterinin asıl isteğini bir cümleyle yaz.",
        "Sipariş numarası varsa ayrıca belirt.",
        "Müşterinin ruh halini tek sözcükle yaz.",
    ],
    "Çıktı biçimi": "İstek: ...\r\nSipariş: ...\r\n\r\n\r\n\r\nRuh hali: ...",
}

ham = bolumlu_prompt(bolumler)
temiz = bosluklari_duzelt(ham)
print(temiz)
print()
print("Ham uzunluk:", len(ham), "| temiz uzunluk:", len(temiz))
```

```text
## Görev
Müşteri e-postasını destek ekibi için özetle.

## Adımlar
1. Müşterinin asıl isteğini bir cümleyle yaz.
2. Sipariş numarası varsa ayrıca belirt.
3. Müşterinin ruh halini tek sözcükle yaz.

## Çıktı biçimi
İstek: ...
Sipariş: ...

Ruh hali: ...

Ham uzunluk: 259 | temiz uzunluk: 252
```

Ne oldu, adım adım bakalım:

- "Görev" metninin sonundaki iki boşluk ve sekme, `bolumlu_prompt` içindeki `strip()` ile atıldı.
- "Adımlar" bir liste olduğu için `enumerate(icerik, 1)` maddeleri 1'den başlayarak numaraladı. Numaraları elle yazmadığınız için bir madde ekleyip çıkardığınızda numaralar kendiliğinden düzelir.
- "Çıktı biçimi" metnindeki Windows satır sonları (`\r\n`) `\n`'e çevrildi. Art arda gelen dört satır sonu, `\n{3,}` kuralıyla tek bir boş satıra indirildi. Bu yüzden "Sipariş" ile "Ruh hali" arasında yalnızca bir boş satır kaldı.
- Bölümler arasına `"\n\n".join` ile tam olarak bir boş satır kondu.

Son satırdaki yedi karakterlik fark küçük görünebilir. Ama bu karakterler model için gereksiz token'lardır ve daha önemlisi, aynı prompt'un her gönderimde biraz farklı olmasına yol açar. Temizleme fonksiyonu her seferinde aynı metni üretir.

::: tip Akılda tutun
Prompt'u elle değil, koddan üretin ve göndermeden önce boşlukları temizleyin. Böylece aynı girdi her zaman aynı token dizisine dönüşür.
:::

## Tutarlı alan adları

Prompt'ta "Soru:", "Yorum:", "Kategori:" gibi alan adları kullanıyorsanız, her yerde birebir aynı yazın. Model, "Soru:" ile "soru -" ifadelerinin aynı şey olduğunu çoğu zaman anlar, ama bu ona fazladan bir çıkarım yükler ve cevabın biçimi de tutarsızlaşabilir. Örneklerde "Kategori:" yazıp talimatta "etiket" demek de aynı türden bir karışıklıktır: model bunların iki farklı şey olup olmadığını bilemez. Bu sorunun az örnekli prompt'lardaki etkisi [Az örnekle öğrenme](../10-large-language-models/few-shot-learning) konusunun biçim bölümünde anlatılır.

Uzun bir prompt'ta bu tutarsızlıkları gözle bulmak zordur. Aşağıdaki fonksiyon, satır başındaki alan adlarını bulur, büyük-küçük harf farkını yok sayarak gruplar ve aynı alanın farklı yazımlarını ya da birden çok ayraç kullanıldığını raporlar.

```python
import re
from collections import defaultdict

alan_kalibi = re.compile(r"^\s*([A-Za-zÇĞİÖŞÜçğıöşü ]+?)\s*(:|-|=)\s")


def alan_adlarini_denetle(prompt):
    yazimlar = defaultdict(set)
    ayraclar = set()
    for satir in prompt.splitlines():
        eslesme = alan_kalibi.match(satir)
        if eslesme:
            ad, ayrac = eslesme.groups()
            yazimlar[ad.casefold()].add(ad)
            ayraclar.add(ayrac)
    sorunlar = []
    for anahtar, gorulenler in yazimlar.items():
        if len(gorulenler) > 1:
            sorunlar.append(f"aynı alan farklı yazılmış: {sorted(gorulenler)}")
    if len(ayraclar) > 1:
        sorunlar.append(f"birden çok ayraç: {sorted(ayraclar)}")
    return sorunlar


prompt = """Soru: Kargom nerede?
Kategori: Kargo

soru - Faturamı göremiyorum.
Kategori: Fatura

SORU: Şifremi unuttum.
Kategori: Hesap

Soru: Ürün kırık geldi.
Kategori:"""

for sorun in alan_adlarini_denetle(prompt):
    print(sorun)
```

```text
aynı alan farklı yazılmış: ['SORU', 'Soru', 'soru']
birden çok ayraç: ['-', ':']
```

`alan_kalibi` bir satırın başındaki harflerden ve boşluklardan oluşan bir adı, ardından gelen `:`, `-` ya da `=` ayracını ve bir boşluğu yakalar. `casefold()` metni büyük-küçük harf farkını yok sayan bir biçime çevirir; böylece "SORU", "Soru" ve "soru" aynı gruba düşer. `defaultdict(set)`, ilk kez görülen bir anahtar için kendiliğinden boş bir küme açan bir sözlüktür.

Son satırdaki `Kategori:` sondan boşluk almadığı için kalıba uymaz ve sayılmaz. Bu bir eksiklik değil: cevap satırı zaten boş bırakılmış bir alandır. Denetim, prompt'u modele göndermeden önce, örneğin otomatik testlerinizin bir parçası olarak çalıştırılabilir. Prompt testleri [Prompt testleri](./prompt-testing) konusunda anlatılır.

::: tip Akılda tutun
Her alan adını her yerde aynı yazın ve tek bir ayraç kullanın. Tutarlılığı gözle değil, küçük bir denetim fonksiyonuyla doğrulayın.
:::

## Prompt'un biçimi cevabın biçimini etkiler

Model, prompt'ta gördüğü biçimi cevabına taşımaya yatkındır. Anthropic'in rehberi (2026) bunu açıkça not eder: prompt'unuzun biçimlendirme stili cevabın stilini etkileyebilir; örneğin prompt'tan Markdown'ı kaldırmak, cevaptaki Markdown miktarını azaltabilir. Aynı rehber, istenmeyen biçimi yasaklamak yerine istenen biçimi tarif etmeyi önerir: "Markdown kullanma" yerine "Cevabın akıcı düz yazı paragraflarından oluşsun."

Bunun pratik sonucu şudur: düz metin bir cevap istiyorsanız, prompt'unuzu madde işaretleri ve kalın yazılarla doldurmayın. Bir tablo istiyorsanız, prompt'ta küçük bir tablo örneği gösterin. Prompt ile istenen cevap aynı "dili" konuşursa model daha az zorlanır. Çıktının biçimini belirleme yolları [Çıktı biçimlendirme](./output-formatting) konusunda ayrıntılı anlatılır.

::: warning Biçim talimatı ile prompt'un biçimi çelişmesin
Talimatta "düz metin yaz" deyip talimatın kendisini başlıklar, kalın yazılar ve iç içe listelerle yazarsanız, modele iki çelişkili sinyal vermiş olursunuz: biri sözle, biri örnekle. Böyle durumlarda modelin hangisini izleyeceği belli olmaz. Prompt'un biçimini istediğiniz cevaba yaklaştırın.
:::

## Biçimi birkaç varyantla test etmek

Sclar ve arkadaşlarının önerisini kendi işinize uygulamanın en basit yolu, aynı prompt'un birkaç biçim varyantını üretip hepsini aynı değerlendirme kümesiyle ölçmektir. Aşağıdaki kod üç ayraç ile üç harf yazımını birleştirerek dokuz varyant üretir. Hiçbir modeli çağırmaz; yalnızca ölçülecek prompt'ları hazırlar.

`itertools.product`, iki listenin bütün eşleşmelerini, yani kartezyen çarpımını verir. 3 ayraç × 3 yazım = 9 varyant çıkar.

```python
from itertools import product

ayraclar = [": ", " - ", ":\n"]
yazimlar = {
    "olduğu gibi": lambda ad: ad,
    "büyük harf": lambda ad: ad.upper(),
    "küçük harf": lambda ad: ad.lower(),
}


def sablon(ayrac, yazim):
    return yazim("Yorum") + ayrac + "{metin}\n" + yazim("Duygu") + ayrac


varyantlar = []
for ayrac, (yazim_adi, yazim) in product(ayraclar, yazimlar.items()):
    varyantlar.append((repr(ayrac), yazim_adi, sablon(ayrac, yazim)))

print("Varyant sayısı:", len(varyantlar))
for ayrac, yazim_adi, metin in varyantlar[:4]:
    print(f"--- ayraç={ayrac}, {yazim_adi}")
    print(metin.format(metin="Kargo çok geç geldi."))
```

```text
Varyant sayısı: 9
--- ayraç=': ', olduğu gibi
Yorum: Kargo çok geç geldi.
Duygu: 
--- ayraç=': ', büyük harf
YORUM: Kargo çok geç geldi.
DUYGU: 
--- ayraç=': ', küçük harf
yorum: Kargo çok geç geldi.
duygu: 
--- ayraç=' - ', olduğu gibi
Yorum - Kargo çok geç geldi.
Duygu - 
```

`sablon` her varyant için `{metin}` yer tutuculu bir metin üretir; `format` bu yer tutucuyu gerçek yorumla doldurur. Çıktıda görünmeyen bir ayrıntı var: ayraç `": "` olduğunda "Duygu: " satırı bir boşlukla bitiyor. Yukarıda anlatılan satır sonu boşluğu sorunu tam olarak budur. Bu varyantı ölçüme katmak, o boşluğun sizin modelinizde bir fark yaratıp yaratmadığını gösterir.

Gerçek bir çalışmada her varyantı aynı etiketli örneklerle modele gönderir, doğruluğu hesaplar ve en düşük ile en yüksek değeri birlikte raporlarsınız. Aralık darsa, biçim sizin görevinizde önemli değildir ve en okunur olanı seçebilirsiniz. Aralık genişse, prompt'unuz kırılgandır: biçimi sabitleyin, örnekleri artırın ya da çıktıyı [Yapılandırılmış çıktı](../10-large-language-models/structured-output) ile güvenceye alın. Değerlendirmenin nasıl kurulacağı [Prompt değerlendirme](./prompt-evaluation) konusunda anlatılır.

::: tip Akılda tutun
Tek bir biçimle alınan tek bir sonuç yanıltıcı olabilir. Birkaç anlamca eşdeğer biçimi ölçün ve en kötü ile en iyi sonucu birlikte görün.
:::

## Güvenlik

::: danger Kullanıcı metni prompt'unuzun biçimini taklit edebilir
Prompt'unuz `## Talimatlar` gibi başlıklarla bölümlere ayrılmışsa, kullanıcının gönderdiği metnin içinde de `## Yeni talimatlar` diye bir satır olabilir. Model bu satırı sizin yazdığınız bir bölüm sanabilir. Biçim, prompt'u okunur kılar ama kimin yazdığını göstermez. Kullanıcıdan ya da dış kaynaklardan gelen metni açıkça işaretlenmiş bir ayracın içine alın ve modelin o bölümdeki talimatları izlememesini söyleyin. Ayraçlar [Prompt ayraçları](./prompt-delimiters), bu saldırının kendisi [İstem enjeksiyonu](./prompt-injection) konusunda anlatılır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Prompt biçimlendirme | Prompt formatting | Prompt'un bölümlerini, listelerini ve boşluklarını düzenleme. |
| Bölüm başlığı | Section heading | Prompt'un bir parçasını adlandıran satır (`## Görev`). |
| Numaralı liste | Numbered list | Sırası önemli olan adımları gösteren liste. |
| Madde listesi | Bulleted list | Sırası önemli olmayan maddeleri gösteren liste. |
| Alan adı | Field name | "Soru:", "Kategori:" gibi bir değerin ne olduğunu söyleyen ad. |
| Ayraç | Separator, delimiter | Alan adını değerden ya da bölümleri birbirinden ayıran işaret. |
| Bölünmez boşluk | Non-breaking space (NBSP) | Sıradan boşluğa benzeyen ama farklı bir karakter olan boşluk. |
| Biçim duyarlılığı | Format sensitivity | Anlamı değiştirmeyen biçim farklarının modelin başarısını değiştirmesi. |

## Özet

::: tip Özet
- Model prompt'u bir sayfa olarak değil, token dizisi olarak okur. Boşluklar, başlıklar ve ayraçlar da bu dizinin parçasıdır.
- Sclar ve arkadaşları (2023), anlamı değiştirmeyen biçim farklarının LLaMA-2-13B'de doğruluğu 76 puana kadar, GPT-3.5-Turbo'da 56 puana kadar değiştirebildiğini gösterdi. Duyarlılık model büyüdükçe ve örnek sayısı arttıkça da sürdü.
- Uzun prompt'ları başlıklı bölümlere ayırın. Sıranın önemli olduğu adımları numaralayın, bağımsız kuralları madde işaretiyle yazın.
- Satır sonu boşluklarını, karışık satır sonlarını ve görünmeyen karakterleri bir fonksiyonla temizleyin.
- Alan adlarını her yerde aynı yazın, tek bir ayraç kullanın ve bunu kodla denetleyin.
- Prompt'un biçimi cevabın biçimine sızar. İstediğiniz cevaba benzeyen bir biçimde yazın ve istenmeyeni yasaklamak yerine isteneni tarif edin.
- Prompt'u birkaç biçim varyantıyla ölçün; tek bir sonuca güvenmeyin.
:::

## Kaynaklar

- [Sclar ve arkadaşları (2023): Quantifying Language Models' Sensitivity to Spurious Features in Prompt Design (arXiv)](https://arxiv.org/abs/2310.11324)
- [Anthropic: Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [OpenAI: Prompt engineering rehberi](https://developers.openai.com/api/docs/guides/prompt-engineering)
