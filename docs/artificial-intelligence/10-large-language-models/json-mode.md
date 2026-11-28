---
title: JSON modu (JSON Mode)
description: JSON modunun ne olduğu ve neyi garanti ettiği, geçerli JSON'un kuralları ve Python'da json.loads ile yakalanan tipik hatalar, geçerli JSON ile şemaya uygun JSON arasındaki fark, OpenAI'daki json_object modu ve kuralları, JSON modunun ne zaman hala işe yaradığı, kesilme, boşluk ve eval gibi tuzaklar.
---

# JSON modu (JSON Mode)

JSON modu (**JSON mode**), bir LLM API'sinde çıktının sözdizimi açısından geçerli bir JSON olmasını garanti eden ayardır. Bu garanti, modelden JSON isteyen herkesin yaşadığı en sinir bozucu hatayı, yani `json.loads`'un ilk satırda patlamasını ortadan kaldırır. Ama yalnızca o hatayı: JSON modu, çıktının sizin beklediğiniz alanlara ve tiplere sahip olduğunu garanti etmez. Bu sayfada bu iki garanti arasındaki farkı, Python'da somut örneklerle göreceksiniz.

::: info Bu konuda
- JSON modu nedir, arkasında hangi mekanizma vardır?
- Geçerli JSON'un kuralları ve `json.loads`'un yakaladığı tipik hatalar
- Geçerli JSON ile şemaya uygun JSON arasındaki fark
- OpenAI'daki `json_object` modu ve kuralları
- JSON modu ne zaman hala işe yarar?
- Tuzaklar: kesilme, sonsuz boşluk, tekrarlanan anahtarlar ve `eval`
:::

## JSON modu nedir?

Bir LLM'den JSON istemenin en basit yolu, isteme (**prompt**) "cevabı JSON olarak ver" yazmaktır. Talimatla ayarlanmış güncel modeller bunu çoğu zaman doğru yapar. Ama "çoğu zaman" bir program için yeterli değildir. Model bazen başa "Tabii! İşte JSON:" yazar, bazen JSON'u bir Markdown kod bloğuna sarar, bazen bir virgül unutur. Binlerce istekte bu hataların bir kısmı mutlaka görülür.

JSON modu bu sorunu üretim sırasında çözer. Model her token'ı üretirken, sağlayıcı o ana kadar yazılmış metne bakar ve JSON sözdizimini bozacak token'ları seçilemez hale getirir. Bu tekniğe kısıtlı kod çözme (**constrained decoding**) denir ve [Kısıtlı kod çözme](./constrained-decoding) konusunda adım adım anlatılıyor. JSON modunda kullanılan kural, belirli bir şema değil, **JSON dilinin kendisidir**: "bir nesne `{` ile açılır, anahtarlar çift tırnaklı metinlerdir, değerlerden sonra virgül ya da kapanış gelir" gibi kurallar.

Bu kuralların açık bir örneğini llama.cpp projesinde görebilirsiniz. Projenin `grammars/json.gbnf` dosyası, JSON'un sözdizimini bir dilbilgisi olarak tarif eder. Dosyanın nesneyi tanımlayan kısmı şöyledir:

```text
object ::=
  "{" ws (
            string ":" ws value
    ("," ws string ":" ws value)*
  )? "}" ws
```

"Bir nesne `{` ile başlar, isteğe bağlı olarak bir `anahtar: değer` çifti ve ardından virgülle ayrılmış başka çiftler gelir, `}` ile biter" diye okunur. Bu dilbilgisine uymayan hiçbir token seçilemediği için çıktı geçerli JSON olmak zorundadır. Bu gösterim [Dilbilgisi tabanlı kod çözme](./grammar-based-decoding) konusunda ayrıntılı anlatılıyor.

::: tip Akılda tutun
JSON modu, "herhangi bir geçerli JSON" kuralıyla yapılan kısıtlı kod çözmedir. Sözdizimini garanti eder; içeriği ve alanları modele bırakır.
:::

## Geçerli JSON neye benzer?

JSON'un kuralları azdır ama katıdır. Modeller ve insanlar en çok şu kurallarda hata yapar:

- Anahtarlar ve metinler **çift tırnakla** yazılır. Tek tırnak geçersizdir.
- Son elemandan sonra **virgül konmaz**.
- JSON metninin içinde JSON dışında hiçbir şey olamaz; açıklama cümlesi, kod bloğu işaretleri ya da yorum satırı yazılamaz. Değerlerin önünde ve arkasında yalnızca boşluk karakterlerine izin verilir.
- `NaN` ve `Infinity` gibi sayılar JSON standardında **yoktur**.

Python'un `json.loads` fonksiyonuyla bu kuralları deneyelim. Her örnek, modellerin gerçekte ürettiği bir hata türüdür:

```python
import json

ornekler = [
    '{"ad": "Ayşe", "yas": 31}',
    "{'ad': 'Ayşe', 'yas': 31}",
    '{"ad": "Ayşe", "yas": 31,}',
    '```json\n{"ad": "Ayşe"}\n```',
    '{"ad": "Ayşe", "yas": 3',
    '{"ad": "Ayşe", "yas": NaN}',
]

for metin in ornekler:
    try:
        json.loads(metin)
        print("geçerli")
    except json.JSONDecodeError as hata:
        print("hata:", hata)
```

```text
geçerli
hata: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)
hata: Illegal trailing comma before end of object: line 1 column 25 (char 24)
hata: Expecting value: line 1 column 1 (char 0)
hata: Expecting ',' delimiter: line 1 column 24 (char 23)
geçerli
```

Satır satır okuyalım:

1. İlk metin kurallara uyar ve hatasız ayrıştırılır.
2. Tek tırnaklı anahtar, ilk anahtarın başladığı yerde (`char 1`) reddedilir. Bu, Python sözlüğü yazmaya alışkın modellerin sık yaptığı bir hatadır.
3. Sondaki virgül reddedilir. Hata mesajı Python sürümüne göre değişir: Python 3.15 burada `Illegal trailing comma before end of object` der, Python 3.9 aynı hatayı `Expecting property name enclosed in double quotes` diye bildirir. Hata türü ikisinde de `json.JSONDecodeError`'dır.
4. Kod bloğuna sarılmış JSON, daha ilk karakterde (`char 0`) reddedilir, çünkü ters tırnak bir JSON değeri başlatamaz.
5. Yarıda kesilmiş JSON reddedilir. Ayrıştırıcı `3`'ten sonra bir virgül ya da kapanış bekliyordu ama metin bitti.
6. Son satır sürprizdir: `NaN` JSON standardında olmamasına rağmen Python onu kabul etti.

Son durumun nedeni, Python belgelerinde açıkça yazar: `json` modülü `NaN`, `Infinity` ve `-Infinity` değerlerini, JSON standardının dışında olduğu halde, karşılık gelen ondalıklı sayılar olarak okur. JSON'un standardı olan RFC 8259 ise bu değerlere izin vermez. Bu fark önemlidir, çünkü Python'un kabul ettiği bir çıktıyı JavaScript'teki `JSON.parse` ya da başka bir dilin ayrıştırıcısı reddedebilir. Katı davranmak istiyorsanız `parse_constant` argümanını kullanabilirsiniz. Bu fonksiyon yalnızca bu üç özel değerle karşılaşıldığında çağrılır:

```python
import json

def standart_disi(deger):
    raise ValueError(f"JSON standardında olmayan değer: {deger}")

print(json.loads('{"yas": NaN}'))   # → {'yas': nan}
json.loads('{"yas": NaN}', parse_constant=standart_disi)
# ✗ ValueError: JSON standardında olmayan değer: NaN
```

İlk çağrı varsayılan davranışı gösterir: `NaN` sessizce Python'un `nan` değerine dönüştü. İkinci çağrıda `parse_constant` verildiği için ayrıştırıcı `NaN`'ı görünce bizim fonksiyonumuzu çağırdı ve fonksiyon hata fırlattı.

::: warning Python'un kabul ettiği her şey JSON değildir
`json.loads` bazı noktalarda standarttan gevşektir: `NaN` ve `Infinity` değerlerini kabul eder, aynı anahtar bir nesnede iki kez geçerse sessizce sonuncuyu alır. Örneğin `json.loads('{"yas": 31, "yas": 13}')` hata vermez, `{'yas': 13}` döndürür. Modelin çıktısını başka sistemlere de aktarıyorsanız, bu gevşekliği hesaba katın ya da `parse_constant` ve `object_pairs_hook` gibi argümanlarla katı kontroller ekleyin.
:::

## Geçerli JSON, şemaya uygun JSON değildir

JSON modunun neyi garanti etmediğini görmek için bir kişi kaydı isteyelim. Programımız `ad` adında bir metin ve `yas` adında bir tam sayı bekliyor. Aşağıdaki beş çıktının hepsi, JSON modunun rahatlıkla üretebileceği geçerli JSON metinleridir:

```python
import json

def kisi_semasina_uyar_mi(veri):
    sorunlar = []
    if not isinstance(veri, dict):
        return [f"nesne bekleniyordu, {type(veri).__name__} geldi"]
    for alan, tip in {"ad": str, "yas": int}.items():
        if alan not in veri:
            sorunlar.append(f"eksik alan: {alan}")
        elif not isinstance(veri[alan], tip):
            sorunlar.append(f"{alan}: {tip.__name__} bekleniyordu")
    return sorunlar

json_modu_ciktilari = [
    '{"ad": "Ayşe", "yas": 31}',
    '{"isim": "Ayşe", "yaş": 31}',
    '{"ad": "Ayşe", "yas": "otuz bir"}',
    '[{"ad": "Ayşe", "yas": 31}]',
    '{}',
]

for metin in json_modu_ciktilari:
    veri = json.loads(metin)
    print(f"{metin:36} → {kisi_semasina_uyar_mi(veri) or 'uygun'}")
```

```text
{"ad": "Ayşe", "yas": 31}            → uygun
{"isim": "Ayşe", "yaş": 31}          → ['eksik alan: ad', 'eksik alan: yas']
{"ad": "Ayşe", "yas": "otuz bir"}    → ['yas: int bekleniyordu']
[{"ad": "Ayşe", "yas": 31}]          → ['nesne bekleniyordu, list geldi']
{}                                   → ['eksik alan: ad', 'eksik alan: yas']
```

Beş metnin hepsi `json.loads`'tan hatasız geçti. Yani JSON modu açısından beşi de başarılı. Ama yalnızca biri programın beklediği biçimde:

- İkinci çıktı aynı bilgiyi farklı anahtarlarla yazmış: `ad` yerine `isim`, `yas` yerine Türkçe karakterli `yaş`. Bir insan için fark yok, programınız için iki alan da eksik.
- Üçüncüde yaş bir sayı değil, bir metin.
- Dördüncüde kişi bir listenin içine konmuş.
- Beşincisi boş bir nesne. Geçerli JSON'un en kısa hali budur.

`kisi_semasina_uyar_mi` fonksiyonu bu farkları yakalayan küçük bir kontroldür: önce verinin bir sözlük olup olmadığına, sonra her alanın var olup olmadığına ve tipine bakar. `kisi_semasina_uyar_mi(veri) or 'uygun'` ifadesinde, sorun listesi boşsa Python onu yanlış (falsy) sayar ve `or`'un sağındaki `'uygun'` yazdırılır.

<LlmJsonModeLayersDiagram />

Şekil bu ilişkiyi iç içe kümeler olarak gösteriyor. JSON modu çıktıyı ikinci halkaya sokar. Bir şemaya bağlı yapılandırılmış çıktı üçüncü halkaya sokar. En içteki halka, yani içeriğin gerçekten doğru olması, hiçbir modun sağlayabileceği bir garanti değildir.

::: tip Akılda tutun
JSON modu "ayrıştırılabilir mi?" sorusunu çözer, "kullanılabilir mi?" sorusunu çözmez. JSON modu kullanıyorsanız, ayrıştırmadan sonra şema kontrolünü kendiniz yapmalısınız.
:::

## OpenAI'daki JSON modu

JSON modunu bu adla sunan sağlayıcılardan biri OpenAI'dır. Şirketin Ağustos 2024 tarihli Structured Outputs duyurusu, JSON modunun bir önceki yılın DevDay etkinliğinde tanıtıldığını hatırlatır ve sınırını da açıkça yazar: JSON modu geçerli JSON üretme güvenilirliğini artırır, ama cevabın belirli bir şemaya uyacağını garanti etmez.

Kasım 2026 itibarıyla OpenAI belgelerindeki kurallar şunlardır:

- **Açma:** İstekte `response_format` (Responses API'de `text.format`) değeri `{"type": "json_object"}` yapılır.
- **"JSON" kelimesi şarttır:** İstemin bir yerinde, örneğin sistem mesajında, modele JSON üretmesi söylenmelidir. Belgelere göre bağlamda "JSON" kelimesi hiç geçmezse API hata döndürür.
- **Neden şart?** Belgeler, modele JSON üretmesi açıkça söylenmezse modelin "bitmek bilmeyen bir boşluk akışı" üretebileceği konusunda uyarır. Boşluk karakterleri JSON'da her yerde serbesttir. Model JSON yazmak istemiyorsa, kurallara uyan tek "kaçış yolu" sonsuza kadar boşluk yazmaktır.
- **Önerilen yol:** Belgeler, mümkün olan her durumda JSON modu yerine şemaya bağlı Structured Outputs kullanılmasını önerir, çünkü yalnızca o şema uyumunu sağlar. JSON modu ise Structured Outputs'u desteklemeyen eski modellerde kullanılabilir.

Diğer sağlayıcılarda durum farklıdır. Google'ın Gemini belgeleri JSON çıktısını `responseMimeType: "application/json"` ayarı ve bir şema ile birlikte anlatır. Anthropic'in Claude belgeleri ise şemaya bağlı yapılandırılmış çıktıyı anlatır, ayrı bir JSON modundan söz etmez. Yerel çalıştırıcılarda JSON modu çoğu zaman bir JSON dilbilgisi dosyası vermek demektir: llama.cpp'de `--grammar-file grammars/json.gbnf` gibi.

::: warning Bitmeyen boşluk
JSON modunu açıp istemde JSON istemeyi unutursanız, model bütün token bütçesini boşluk ve satır sonu karakterlerine harcayabilir. Hem para ödersiniz hem de sonunda yarım bir çıktı alırsınız. JSON modunu her zaman, istemde JSON'u ve beklenen alanları açıkça tarif eden bir talimatla birlikte kullanın.
:::

## Üç yaklaşımın karşılaştırması

| | İstemle rica | JSON modu | Şemaya bağlı yapılandırılmış çıktı |
| --- | --- | --- | --- |
| Çıktı geçerli JSON mu? | çoğu zaman | evet (kesilmezse) | evet (kesilmezse) |
| Alanlar ve tipler doğru mu? | çoğu zaman | çoğu zaman | evet, desteklenen şema kuralları için |
| İçerik doğru mu? | garanti yok | garanti yok | garanti yok |
| Şemayı nereye yazarsınız? | isteme | isteme | API isteğinin şema alanına (ve isteğe) |
| Kendi doğrulamanız gerekli mi? | evet | evet | evet, ama daha az hata yakalar |

Tablodaki "çoğu zaman" ifadeleri, talimatla ayarlanmış güncel modeller için geçerlidir. Küçük ya da eski modellerde bu oranlar belirgin şekilde düşer.

## JSON modu ne zaman hala işe yarar?

Şemaya bağlı çıktı daha güçlü olduğuna göre JSON modu neden hala var? Birkaç durumda hala doğru araçtır:

- **Model ya da sağlayıcı şemaya bağlı çıktıyı desteklemiyorsa.** Eski model sürümleri ve bazı yerel kurulumlar yalnızca JSON modunu sunar.
- **Anahtarlar önceden bilinmiyorsa.** Şemaya bağlı çıktı, nesnelerin bütün anahtarlarının şemada listelenmesini ister. OpenAI ve Anthropic, nesnelerde `additionalProperties: false` kuralını zorunlu tutar. Örneğin bir metindeki her kelimenin kaç kez geçtiğini `{"kelime": sayı}` biçiminde istiyorsanız, anahtarlar metne göre değişir ve şemada önceden yazılamaz. Anthropic belgeleri bu durumda `{"key": ..., "value": ...}` nesnelerinden oluşan bir dizi kullanmayı önerir. Bu mümkün değilse JSON modu serbest anahtarlara izin verir; kontrolü siz yaparsınız.
- **Şema, sağlayıcının desteklemediği özellikler içeriyorsa.** Örneğin Kasım 2026 itibarıyla Anthropic belgelerine göre özyinelemeli şemalar desteklenmez. Böyle bir durumda şemayı sadeleştirmek ya da JSON modu ile kendi doğrulamanızı birleştirmek gerekir.

::: tip Akılda tutun
Varsayılan seçiminiz şemaya bağlı yapılandırılmış çıktı olsun. JSON modunu, şema yazılamadığında ya da desteklenmediğinde kullanın ve şema kontrolünü kendi kodunuza taşıyın.
:::

## Tuzaklar

::: warning Kesilen çıktı geçerli JSON değildir
JSON modu, modelin ürettiği her token'ın JSON kurallarına uymasını sağlar. Ama çıktı token sınırına takılırsa üretim ortada durur ve `{"ad": "Ayşe", "yas": 3` gibi yarım bir metin elinize geçer. Yukarıdaki örnekteki beşinci hata budur. API'nin döndürdüğü durma nedenini her zaman kontrol edin; sınır dolduysa çıktıyı ayrıştırmaya çalışmadan isteği daha yüksek bir sınırla tekrarlayın. Ayrıntılar [En fazla çıktı token'ı](./max-output-tokens) konusunda.
:::

::: warning Durdurma dizileri JSON'u bölebilir
İstekte bir durdurma dizisi tanımladıysanız ve bu dizi JSON'un içinde bir metin değerinde geçerse, üretim orada kesilir. Örneğin durdurma dizisi `###` olsun ve modelden Markdown biçiminde bir `aciklama` alanı isteyin. Model alanın içine `### Kurulum` diye bir başlık yazdığı anda üretim durur ve JSON yarıda kalır. JSON üretirken durdurma dizilerini dikkatle seçin ya da hiç kullanmayın. Ayrıntılar [Durdurma dizileri](./stop-sequences) konusunda.
:::

::: danger Modelin çıktısını asla eval ile okumayın
Bazı geliştiriciler, modelin tek tırnaklı "neredeyse JSON" çıktısını okumak için Python'un `eval` fonksiyonunu kullanır. `eval`, kendisine verilen metni Python kodu olarak **çalıştırır**. Modelin çıktısı, işlediği bir belgeye gizlenmiş talimatlardan (istem enjeksiyonu) etkilenebilir ve `__import__('os').system('...')` gibi bir ifade içerebilir. Bu ifade `eval` ile okunduğunda sizin bilgisayarınızda bir komut çalıştırır. Model çıktısını yalnızca `json.loads` ile okuyun. Python değişmez değerlerini okumanız gerekiyorsa, kod çalıştırmayan `ast.literal_eval`'i kullanın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| JSON modu | JSON mode | Çıktının geçerli JSON olmasını garanti eden, şemayı garanti etmeyen API ayarı. |
| Geçerli JSON | valid JSON, well-formed JSON | JSON sözdizimi kurallarına uyan, ayrıştırıcının hatasız okuyabildiği metin. |
| Şemaya uyum | schema adherence | Verinin beklenen alanlara, tiplere ve değerlere sahip olması. |
| Ayrıştırma | parsing | Metni yapılarına ayırıp programın kullanabileceği veriye çevirme. |
| Kısıtlı kod çözme | constrained decoding | Üretim sırasında kurallara aykırı token'ların seçilmesini engelleme. |
| Sondaki virgül | trailing comma | Son elemandan sonra konan, JSON'da geçersiz olan virgül. |
| Dilbilgisi | grammar | Bir dilin geçerli cümlelerini tarif eden kurallar kümesi; JSON modu JSON dilbilgisini kullanır. |

## Özet

::: tip Özet
- JSON modu, "herhangi bir geçerli JSON" kuralıyla yapılan kısıtlı kod çözmedir. Çıktının ayrıştırılabilir olmasını garanti eder.
- Geçerli JSON'da anahtarlar çift tırnaklıdır, sondaki virgül, açıklama metni ve `NaN` yoktur. Python'un `json.loads`'u `NaN`'ı ve tekrarlanan anahtarları kabul eder; katı kontrol için `parse_constant` gibi argümanlar vardır.
- JSON modu alanları, tipleri ve içeriği garanti etmez: `{"isim": ...}`, `[...]` ve `{}` de geçerli JSON'dur. Ayrıştırmadan sonra şema kontrolü sizin işinizdir.
- OpenAI'da JSON modu `{"type": "json_object"}` ile açılır ve bağlamda "JSON" kelimesi geçmelidir; belgeler mümkünse şemaya bağlı Structured Outputs'u önerir.
- JSON modu, şemaya bağlı çıktının desteklenmediği ya da anahtarların önceden bilinmediği durumlarda hala işe yarar.
- Kesilen çıktı geçerli JSON değildir. Model çıktısını asla `eval` ile okumayın.
:::

## Kaynaklar

- [OpenAI API belgeleri: Structured model outputs (JSON modu bölümü dahil)](https://developers.openai.com/api/docs/guides/structured-outputs)
- [OpenAI: Introducing Structured Outputs in the API (6 Ağustos 2024)](https://openai.com/index/introducing-structured-outputs-in-the-api/)
- [Python belgeleri: json modülü](https://docs.python.org/3/library/json.html)
- [RFC 8259: The JavaScript Object Notation (JSON) Data Interchange Format](https://www.rfc-editor.org/rfc/rfc8259.txt)
- [llama.cpp: grammars/json.gbnf](https://github.com/ggml-org/llama.cpp/blob/master/grammars/json.gbnf)
