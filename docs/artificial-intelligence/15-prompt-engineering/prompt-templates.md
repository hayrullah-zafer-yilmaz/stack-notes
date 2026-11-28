---
title: Prompt şablonları (Prompt Templates)
description: Prompt şablonunun tanımı ve neden gerektiği, sabit metin ile yer tutucular, Python'da string.Template ve str.format, eksik değerler ve süslü parantez kaçışı, şablonları ayrı dosyalarda ve sürümlü tutmak, şablonları birleştirmek, şablon motorları, tuzaklar ve güvenlik.
---

# Prompt şablonları (Prompt Templates)

Bir uygulama aynı prompt'u günde binlerce kez, her seferinde farklı bir müşteri yorumu ya da farklı bir belgeyle gönderir. Prompt'un büyük kısmı hiç değişmez; değişen yalnızca birkaç parçadır. Prompt şablonu bu iki kısmı ayırır. Bu sayfada şablonların nasıl yazılacağını, Python'da nasıl doldurulacağını ve kodla birlikte nasıl yönetileceğini göreceksiniz.

::: info Bu konuda
- Prompt şablonu nedir, neden gerekir?
- Sabit metin ve yer tutucular
- Python'da `string.Template`
- Python'da `str.format` ve süslü parantez kaçışı
- Hangisini seçmeli?
- Şablonları dosyada ve sürümlü tutmak
- Şablonları birleştirmek ve şablon motorları
- Tuzaklar ve güvenlik
:::

## Prompt şablonu nedir?

Bir dil modeline gönderdiğiniz metnin tamamına istem (**prompt**) denir. Prompt şablonu (**prompt template**), bir prompt'un sabit kısmını içeren ve değişen kısımlar için yer tutucular (**placeholder**) bırakan metindir. Şablon, yer tutucuların yerine gerçek değerler konarak doldurulur ve ortaya modele gidecek prompt çıkar.

<PeTemplateFillDiagram />

Bir örnek düşünün. Bir şirket, her gün farklı belgeleri özetletmek istiyor: bazen bir toplantı notunu, bazen bir müşteri e-postasını. Her seferinde prompt'u baştan yazmak yerine şöyle bir şablon kullanır:

```text
Aşağıdaki $belge_turu metnini en fazla $cumle_sayisi cümleyle özetle.
Özeti $dil yaz.

<metin>
$metin
</metin>
```

`$` ile başlayan sözcükler yer tutuculardır. Geri kalan her şey sabit metindir ve her istekte aynı kalır.

Şablon kullanmanın yararları şunlardır:

- **Tek bir doğru kaynak:** Talimatın metni tek bir yerde durur. Bir düzeltme yaptığınızda bütün istekler bundan yararlanır.
- **Gözden geçirilebilirlik:** Şablon, kodun içine dağılmış metin parçalarından çok daha kolay okunur. Ekip arkadaşınız prompt'un tamamını tek bakışta görür.
- **Test edilebilirlik:** Aynı şablonu bir test kümesindeki farklı değerlerle doldurup sonuçları karşılaştırabilirsiniz. Değişen yalnızca değerler olduğu için, sonuçlardaki farkın nereden geldiğini bilirsiniz.
- **Güvenlik:** Kullanıcıdan gelen değerlerin prompt'un neresine gireceği bellidir. Bu değerleri doğrulamak ve işaretlemek için tek bir yeriniz olur.

Değişkenlerin kendisini, yani yer tutucuları dolduran değerleri güvenle hazırlamak ayrı bir konudur ve [Prompt değişkenleri](./prompt-variables) sayfasında anlatılır.

::: tip Akılda tutun
Şablon, prompt'un değişmeyen kısmını bir kez yazmanızı sağlar. Değişen yalnızca değerlerdir; böylece prompt'u tek bir yerden düzeltir, gözden geçirir ve test edersiniz.
:::

## Python'da `string.Template`

Python'un standart kütüphanesindeki `string` modülünde, tam da bu iş için tasarlanmış basit bir `Template` sınıfı vardır. Yer tutucular `$ad` ya da `${ad}` biçiminde yazılır. Aşağıdaki kod özet şablonunu tanımlar, doldurur, bir değer eksik olduğunda ne olduğunu gösterir ve `$` işaretinin kendisini nasıl yazacağınızı gösterir:

```python
from string import Template

ozet_sablonu = Template(
    "Aşağıdaki $belge_turu metnini en fazla $cumle_sayisi cümleyle özetle.\n"
    "Özeti $dil yaz.\n\n"
    "<metin>\n$metin\n</metin>"
)

prompt = ozet_sablonu.substitute(
    belge_turu="toplantı notu",
    cumle_sayisi=3,
    dil="Türkçe",
    metin="Pazartesi günkü toplantıda yeni kargo firmasıyla sözleşme konuşuldu.",
)
print(prompt)
print()

try:
    ozet_sablonu.substitute(belge_turu="e-posta", dil="Türkçe", metin="...")
except KeyError as hata:
    print("KeyError:", hata)

print(ozet_sablonu.safe_substitute(belge_turu="e-posta", dil="Türkçe", metin="...").splitlines()[0])

fiyat = Template("Fiyatı ${tutar}TL olarak yaz, $$ işaretini kullanma.")
print(fiyat.substitute(tutar=250))
```

```text
Aşağıdaki toplantı notu metnini en fazla 3 cümleyle özetle.
Özeti Türkçe yaz.

<metin>
Pazartesi günkü toplantıda yeni kargo firmasıyla sözleşme konuşuldu.
</metin>

KeyError: 'cumle_sayisi'
Aşağıdaki e-posta metnini en fazla $cumle_sayisi cümleyle özetle.
Fiyatı 250TL olarak yaz, $ işaretini kullanma.
```

Burada dört davranış görüyorsunuz:

1. **`substitute`** her yer tutucunun yerine aynı adlı değeri koyar. `cumle_sayisi=3` bir sayıdır; `Template` onu kendiliğinden metne çevirir.
2. **Eksik değer** `substitute` ile `KeyError` hatası verir. Hata mesajı eksik olan yer tutucunun adını söyler: `'cumle_sayisi'`. Bu iyi bir davranıştır: eksik bir değerle yarım bir prompt'un modele gitmesindense programın durması daha iyidir.
3. **`safe_substitute`** ise hata vermez; eksik yer tutucuyu olduğu gibi bırakır. Çıktının ilk satırında `$cumle_sayisi` metni hala duruyor. Bu prompt modele giderse, model "en fazla $cumle_sayisi cümle" gibi anlamsız bir talimat okur.
4. **`$$`** tek bir `$` işareti yazar. `${tutar}TL` ise yer tutucunun hemen ardından harf geldiğinde kullanılır: `$tutarTL` yazsaydınız Python `tutarTL` adında bir yer tutucu arardı.

Python belgelerine göre yer tutucu adları ASCII harf, rakam ve alt çizgiden oluşur ve bir harf ya da alt çizgiyle başlar. Bu yüzden Türkçe harfli adlar beklediğiniz gibi çalışmaz: `$cümle_sayısı` yazarsanız Python ilk ASCII olmayan harfte durur ve yalnızca `$c` kısmını bir yer tutucu sayar. Adları `cumle_sayisi` gibi ASCII yazın. `$` işaretinin ardından bir ad gelmezse (örneğin `$ 250` yazarsanız) `substitute` `ValueError: Invalid placeholder in string` hatası verir.

::: warning `safe_substitute` hataları gizler
`safe_substitute` adının "güvenli" sözcüğü yanıltıcıdır: güvenlik sağlamaz, yalnızca hata vermez. Eksik bir değer sessizce prompt'ta kalır ve hatayı ancak modelin tuhaf cevabından fark edersiniz. Python belgeleri de bu yöntemin hatalı şablonları sessizce görmezden geleceğini belirtir. Prompt üretirken `substitute` kullanın ve `KeyError` hatasını bir hata olarak ele alın.
:::

## Python'da `str.format` ve süslü parantez kaçışı

Python'da metin doldurmanın daha yaygın bir yolu `str.format` yöntemidir. Yer tutucular `{ad}` biçiminde yazılır. Sorun şu ki prompt'lar sık sık süslü parantez içerir: modelden JSON biçiminde cevap istediğinizde, şablonda bir JSON örneği bulunur. JSON nesneleri de süslü parantezle yazılır.

Aşağıdaki kod, içinde JSON örneği olan bir şablonu `str.format` ile doldurmayı dener:

```python
sablon = (
    "Yorumu sınıflandır ve yalnızca şu biçimde JSON döndür:\n"
    '{"duygu": "olumlu | olumsuz | nötr"}\n\n'
    "Yorum: {yorum}"
)

try:
    print(sablon.format(yorum="Kargo çok geç geldi."))
except KeyError as hata:
    print("KeyError:", hata)

kacisli_sablon = (
    "Yorumu sınıflandır ve yalnızca şu biçimde JSON döndür:\n"
    '{{"duygu": "olumlu | olumsuz | nötr"}}\n\n'
    "Yorum: {yorum}"
)
print(kacisli_sablon.format(yorum="Kargo çok geç geldi."))
```

```text
KeyError: '"duygu"'
Yorumu sınıflandır ve yalnızca şu biçimde JSON döndür:
{"duygu": "olumlu | olumsuz | nötr"}

Yorum: Kargo çok geç geldi.
```

İlk denemede `str.format`, JSON örneğindeki süslü parantezi bir yer tutucu sandı. Parantezin içindeki `"duygu"` metnini (tırnaklarıyla birlikte) bir değişken adı olarak okudu ve böyle bir değer verilmediği için `KeyError` verdi.

İkinci denemede JSON örneğindeki her süslü parantez ikiye katlandı. Python belgelerine göre `str.format`, ikiye katlanmış bir süslü parantezi tek bir düz parantez olarak yazar. Çıktıda JSON örneği doğru göründü ve yalnızca `{yorum}` yer tutucusu dolduruldu.

Bu kaçış kuralı küçük şablonlarda sorun değildir. Ama şablonda çok sayıda JSON örneği varsa, her parantezi ikiye katlamak hem okunurluğu bozar hem de bir tanesini unuttuğunuzda programın çalışma sırasında hata vermesine yol açar. `string.Template` bu sorunu yaşamaz, çünkü süslü parantezi özel bir işaret olarak görmez.

::: warning Bir şablonu iki kez doldurmayın
Bir şablonu `str.format` ile doldurup sonucu bir kez daha `format` ile doldurursanız, ilk adımda eklenen değerlerdeki süslü parantezler ikinci adımda yer tutucu sanılır. Kullanıcının yazdığı "Fiyat {indirim} kadar düşmeli" gibi bir yorum ikinci adımda `KeyError` hatasına ya da daha kötüsüne yol açar. Her şablonu tek adımda ve bütün değerleriyle birlikte doldurun. Bu konunun güvenlik yanı [Prompt değişkenleri](./prompt-variables) sayfasında anlatılır.
:::

## Hangisini seçmeli?

| | `string.Template` | `str.format` | f-string |
| --- | --- | --- | --- |
| Yer tutucu | `$ad`, `${ad}` | `{ad}` | `{ad}` (kodun içinde) |
| Şablon kodun dışında durabilir mi? | Evet | Evet | Hayır, kodun parçasıdır |
| JSON örnekleriyle uyum | İyi, kaçış gerekmez | Her parantez ikiye katlanır | Her parantez ikiye katlanır |
| Eksik değer | `KeyError` (`substitute`) | `KeyError` | `NameError` |
| Değerin özelliklerine erişim | Yok | Var (`{musteri.ad}`) | Var (her ifade) |

f-string (`f"..."`), Python'un kodun içine yazılan biçimli metin değişmezidir. Kısa, tek seferlik metinler için çok kullanışlıdır. Ama bir f-string bir şablon değildir: kodun bir parçasıdır, bir dosyadan okunamaz ve ancak yazıldığı yerde, o anki değişkenlerle doldurulur. Prompt'u kodun dışında, bir dosyada tutmak istiyorsanız f-string kullanamazsınız.

Python 3.14 ile gelen şablon metin değişmezleri (**template string literals**, t-string) adlı yeni bir özellik daha vardır. Python belgeleri bu özelliğin `string.Template` ile ilgisi olmadığını ayrıca belirtir. t-string'ler de kodun içinde yazılır; bu sayfadaki örnekler ise Python 3.10 ve sonrasında çalışan `string.Template` ile yazıldı.

Bu sayfadaki öneri şudur: prompt şablonları için `string.Template` kullanın. Süslü parantezlerle çakışmaz, yalnızca adla doldurulur ve değerin özelliklerine erişmez. Son özelliğin neden önemli olduğu [Prompt değişkenleri](./prompt-variables) sayfasında gösterilir.

::: tip Akılda tutun
Prompt şablonları için `string.Template` ve `substitute` kullanın. JSON örnekleriyle çakışmaz, eksik değerde hata verir ve şablonu kodun dışında tutmanıza izin verir.
:::

## Şablonları dosyada ve sürümlü tutmak

Şablon kodun içinde uzun bir metin olarak durduğunda, onu değiştirmek kodu değiştirmek demektir ve değişikliğin kendisi kodun arasında kaybolur. Şablonları ayrı dosyalarda tutmak bu sorunu çözer: her şablonun bir adı, bir sürümü ve kısa bir değişiklik notu olur.

Aşağıdaki kod basit bir dosya biçimi kullanır: dosyanın başında `anahtar: değer` satırlarından oluşan bir üst bilgi, `---` ayıracından sonra da şablonun gövdesi. Örneğin kendi başına çalışabilmesi için dosya geçici bir klasöre yazılıyor; gerçek bir uygulamada şablon dosyaları projenizin bir klasöründe (örneğin `prompts/`) durur.

```python
import tempfile
from pathlib import Path
from string import Template

dosya_icerigi = """ad: yorum_siniflandirma
surum: 3
degisiklik: Nötr etiketinin tanımı eklendi.
---
Aşağıdaki ürün yorumunun duygusunu belirle.
Yalnızca Olumlu, Olumsuz ya da Nötr yaz.
Nötr: yorum hem övgü hem şikayet içeriyorsa ya da hiçbirini içermiyorsa.

<yorum>
$yorum
</yorum>
"""


def sablon_yukle(yol):
    ust_bilgi_metni, govde = yol.read_text(encoding="utf-8").split("---\n", 1)
    ust_bilgi = {}
    for satir in ust_bilgi_metni.strip().splitlines():
        anahtar, deger = satir.split(":", 1)
        ust_bilgi[anahtar.strip()] = deger.strip()
    return ust_bilgi, Template(govde)


with tempfile.TemporaryDirectory() as klasor:
    yol = Path(klasor) / "yorum_siniflandirma.txt"
    yol.write_text(dosya_icerigi, encoding="utf-8")

    ust_bilgi, sablon = sablon_yukle(yol)
    print(ust_bilgi)
    print(sablon.substitute(yorum="Ürün güzel ama kargo geç geldi."))
```

```text
{'ad': 'yorum_siniflandirma', 'surum': '3', 'degisiklik': 'Nötr etiketinin tanımı eklendi.'}
Aşağıdaki ürün yorumunun duygusunu belirle.
Yalnızca Olumlu, Olumsuz ya da Nötr yaz.
Nötr: yorum hem övgü hem şikayet içeriyorsa ya da hiçbirini içermiyorsa.

<yorum>
Ürün güzel ama kargo geç geldi.
</yorum>
```

`sablon_yukle` dosyayı okur ve `split("---\n", 1)` ile yalnızca ilk ayıraçtan ikiye böler; `1` değeri, gövdenin içinde başka bir `---` geçse bile ikinci bir bölme yapılmamasını sağlar. Üst bilginin her satırı ilk `:` işaretinden anahtar ve değere ayrılır. Gövde bir `Template` nesnesine çevrilir. `tempfile.TemporaryDirectory()` geçici bir klasör oluşturur ve `with` bloğu bitince onu siler.

Bu biçimin üç yararı vardır:

- **Sürüm, prompt'un yanında durur.** Uygulamanız her isteği kaydederken şablonun adını ve sürümünü de yazabilir. Bir cevap kötü çıktığında, hangi sürümle üretildiğini kayıttan bulursunuz.
- **Değişiklik farkı okunur.** Şablon dosyası sürüm denetimine (örneğin Git) girdiğinde, bir değişiklik satır satır görünür ve gözden geçirilebilir. "Nötr tanımı eklendi" gibi bir değişiklik, kodun içindeki uzun bir metinde kaybolmaz.
- **Test, sürüme bağlanır.** Her yeni sürüm aynı test kümesiyle denenir ve sonuçlar bir öncekiyle karşılaştırılır.

<PeTemplateLifecycleDiagram />

Sürüm numaralarının nasıl verileceği, eski sürüme nasıl dönüleceği ve iki sürümün nasıl karşılaştırılacağı [Prompt sürümleme](./prompt-versioning) konusunda anlatılır. Test kümesinin kurulması ise [Prompt testi](./prompt-testing) konusundadır.

Bazı sağlayıcılar prompt'ları kendi platformlarında saklama olanağı da sundu. OpenAI'nin prompt rehberi (2026) ise artık üretimdeki prompt'ları yeniden kullanılabilir prompt nesneleri olarak oluşturmak yerine uygulama kodunuzda saklamanızı önerir ve bu nesnelerin sunulduğu `v1/prompts` uç noktasının 30 Kasım 2026'da kapatılacağını duyurur. Şablonlarınızı kendi deponuzda tutmak, sizi bu tür değişikliklerden de bağımsız kılar.

::: tip Akılda tutun
Şablonları kodun içine gömmeyin; adı, sürümü ve değişiklik notu olan ayrı dosyalarda tutun. Her isteğin kaydına şablonun adını ve sürümünü yazın.
:::

## Şablonları birleştirmek

Bir uygulamada genellikle birden çok şablon olur: her görev için bir kullanıcı şablonu ve bütün görevlerde ortak bir sistem şablonu. Bunları ayrı tutup istek sırasında birleştirmek, ortak kısmı tek bir yerde yönetmenizi sağlar:

```text
sistem.txt                 → rol, ton, güvenlik kuralları (bütün görevlerde aynı)
gorevler/ozet.txt          → $belge_turu, $cumle_sayisi, $metin
gorevler/siniflandirma.txt → $yorum
```

İstek sırasında `sistem.txt` sistem mesajına, görev şablonu ise kullanıcı mesajına girer. Mesaj rollerinin ayrımı [Prompt yapısı](./prompt-structure) konusunda anlatılır.

Şablonların içine mantık koymaktan kaçının. "Kullanıcı premium üyeyse şu paragrafı ekle" gibi bir koşul, şablonun içinde değil kodunuzda olmalıdır. Kod hangi parçaların gerekeceğine karar verir, şablonlar yalnızca metni taşır. Böylece bir şablonu okuyan kişi, modele gerçekte ne gideceğini tahmin etmek için kodu çalıştırmak zorunda kalmaz.

### Şablon motorları

Koşullar ve döngüler gerektiren karmaşık şablonlar için Jinja2 gibi şablon motorları (**template engine**) kullanılır. Bunlar standart kütüphanenin parçası değildir ve bu kursun örneklerinde kullanılmaz. Bir şablon motoru seçerseniz iki şeye dikkat edin. Birincisi, motorun kendi sözdizimi (çoğu zaman süslü parantezler) prompt'taki JSON örnekleriyle çakışabilir. İkincisi, şablonları kullanıcılar da düzenleyebiliyorsa motorun kısıtlı (**sandboxed**) bir çalışma kipini kullanın; aksi halde şablon, uygulamanızın içindeki nesnelere erişebilir.

## Tuzaklar ve güvenlik

::: warning Boşluk ve satır sonu farkları prompt'u değiştirir
Bir şablonu dosyaya kaydederken sona eklenen bir satır sonu, girintili yazılmış bir metin ya da Windows ile Unix satır sonu farkı, modele giden prompt'u değiştirir. Bu değişiklikler çoğu zaman zararsızdır ama bazen cevabın biçimini etkiler ve hatayı bulmayı zorlaştırır. Doldurulmuş prompt'u testlerinizde bir kez olduğu gibi yazdırıp bakın.
:::

::: warning Kopyalanan şablonlar birbirinden uzaklaşır
Aynı şablonun iki kopyası (biri bir serviste, biri başka bir serviste) zamanla farklılaşır: birinde yapılan düzeltme diğerine geçmez. Her şablonun tek bir kaynağı olsun ve bütün servisler onu oradan yüklesin.
:::

::: danger Şablonu kim yazıyor?
Şablonu yalnızca geliştiriciler yazıyorsa, kullanıcıdan gelen değerler yalnızca yer tutuculara girer. Ama bazı uygulamalar şablonun kendisini de kullanıcılara düzenletir: bir mağaza sahibinin "karşılama mesajı" şablonunu kendisinin yazması gibi. Bu durumda şablon güvenilmeyen bir girdidir. `str.format` ile doldurulan kullanıcı şablonu, uygulamanızdaki nesnelerin özelliklerine erişebilir. Kullanıcıların düzenleyebildiği şablonlarda `string.Template` kullanın ve şablona yalnızca gereken değerleri verin. Ayrıntılı örnek [Prompt değişkenleri](./prompt-variables) sayfasındadır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Prompt şablonu | Prompt template | Sabit metin ile değişen kısımlar için yer tutucular içeren, yeniden kullanılabilir prompt. |
| Yer tutucu | Placeholder | Şablonda bir değerin geleceği yeri gösteren işaret: `$ad` ya da `{ad}`. |
| Doldurma | Rendering, substitution | Yer tutucuların yerine değerleri koyarak prompt'u üretmek. |
| Kaçış | Escaping | Özel anlamı olan bir karakteri düz karakter olarak yazmak: `$$` gibi. |
| Üst bilgi | Metadata | Şablonun adı, sürümü ve değişiklik notu gibi şablonu tanımlayan bilgiler. |
| Şablon motoru | Template engine | Koşul ve döngü destekleyen şablon kütüphanesi, örneğin Jinja2. |
| Prompt sürümleme | Prompt versioning | Şablonun her değişikliğine bir sürüm verip kayıt altında tutmak. |

## Özet

::: tip Özet
- Prompt şablonu, prompt'un sabit kısmını yer tutucularla birlikte tutar. Doldurma adımı yer tutucuların yerine değerleri koyar.
- Şablonlar prompt'u tek bir kaynaktan yönetmeyi, gözden geçirmeyi ve test etmeyi sağlar.
- `string.Template` ile `substitute` eksik değerde `KeyError` verir; `safe_substitute` eksik yer tutucuyu sessizce bırakır ve hatayı gizler. `$$` tek bir `$` yazar.
- `str.format` prompt'taki JSON örneklerinin süslü parantezlerini yer tutucu sanar; her parantezi ikiye katlamanız gerekir. Bir şablonu iki kez doldurmayın.
- f-string kodun parçasıdır, dosyada tutulan bir şablon olarak kullanılamaz. Prompt şablonları için `string.Template` önerilir.
- Şablonları adı, sürümü ve değişiklik notu olan ayrı dosyalarda tutun; her isteğin kaydına şablonun adını ve sürümünü yazın.
- Şablonların içine mantık koymayın. Kullanıcıların düzenleyebildiği şablonlar güvenilmeyen girdidir.
:::

## Kaynaklar

- [Python belgeleri: string, Template strings](https://docs.python.org/3/library/string.html#template-strings-strings)
- [Python belgeleri: string, Format String Syntax](https://docs.python.org/3/library/string.html#format-string-syntax)
- [OpenAI belgeleri: Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering)
- [Armin Ronacher (2016): Be Careful with Python's New-Style String Format (blog)](https://lucumr.pocoo.org/2016/12/29/careful-with-str-format/)
