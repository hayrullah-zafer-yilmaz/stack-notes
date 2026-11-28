---
title: Şema tabanlı prompt (Schema-Based Prompting)
description: Bir JSON şemasını prompt'un, API'nin ve doğrulama kodunun ortak kaynağı yapmak, JSON Schema'nın prompt için önemli parçaları, şemadan okunur prompt metni üretmek, onarım mesajı veren küçük bir doğrulayıcı, OpenAI Structured Outputs'un katı mod kuralları ve sınırları, Anthropic SDK'larının desteklenmeyen kısıtları açıklamaya taşıması, gevşek şemayı katı moda çeviren Python kodu ve şema tasarımında dikkat edilecekler.
---

# Şema tabanlı prompt (Schema-Based Prompting)

Modelden JSON isteyen bir prompt yazdığınızda, istediğiniz yapıyı üç yerde tarif edersiniz: prompt'taki talimatta, API'ye verdiğiniz parametrelerde ve cevabı denetleyen kodda. Bu üç tarif zamanla birbirinden ayrışırsa, model bir şey üretir, kodunuz başka bir şey bekler. Şema tabanlı prompt (**schema-based prompting**), yapıyı bir kez, bir JSON şeması olarak yazmak ve bu üç tarifi aynı şemadan üretmektir. Bu sayfada şemayı prompt'a nasıl çevireceğinizi, cevabı onunla nasıl doğrulayacağınızı ve API'nin şemaya bağlı çıktısının hangi kurallarla çalıştığını göreceksiniz.

::: info Bu konuda
- Bir şemanın üç rolü: prompt, API ve kod
- JSON Schema'nın prompt için önemli parçaları
- Şemadan okunur bir prompt metni üretmek
- Onarım mesajı veren küçük bir doğrulayıcı
- OpenAI'nin katı modu: kurallar ve sınırlar
- Anthropic SDK'larının desteklenmeyen kısıtları ele alışı
- Gevşek bir şemayı katı moda çevirmek
- Şema tasarımında dikkat edilecekler
:::

## Bir şemanın üç rolü

JSON Schema, bir JSON verisinin hangi alanlara, tiplere ve değerlere sahip olması gerektiğini anlatan standart bir dildir. Şemanın kendisi de bir JSON belgesidir. Temel anahtar kelimeleri ve yapılandırılmış çıktıdaki yeri [Yapılandırılmış çıktı](../10-large-language-models/structured-output) konusunda anlatılıyor; burada şemayı prompt yazarken nasıl kullanacağınıza odaklanacağız.

<PeSchemaThreeRolesDiagram />

Aynı şema üç iş görür:

1. **Prompt'ta modele anlatır.** Alan adları, tipler, izinli değerler ve açıklamalar, modelin ne üreteceğini anlamasını sağlar. API şemaya bağlı çıktıyı desteklemese bile şemayı prompt'a koyabilirsiniz.
2. **API'de üretimi kısıtlar.** Şemaya bağlı yapılandırılmış çıktıyı destekleyen API'lere şemayı bir parametre olarak verdiğinizde, sağlayıcı modelin şemaya aykırı token üretmesini engeller.
3. **Kodda cevabı denetler.** Aynı şema, gelen cevabın kurallara uyup uymadığına bakan doğrulayıcının kural listesidir.

Bu üç rolün ortak bir şemadan beslenmesi, şemayı değiştirdiğinizde üçünün de birlikte değişmesini sağlar. OpenAI'nin yapılandırılmış çıktı belgeleri (2026) de bu ayrışmaya dikkat çeker: şema ile programlama dilindeki tiplerin ayrışmasını önlemek için SDK'ların şema yardımcılarını kullanmayı, şemayı elle yazıyorsanız ikisinden biri değiştiğinde uyaran ya da birini ötekinden otomatik üreten bir sürekli entegrasyon adımı eklemeyi önerir.

::: tip Akılda tutun
Yapıyı bir kez, bir şema olarak yazın. Prompt metnini, API parametresini ve doğrulama kurallarını bu tek şemadan üretin.
:::

## Prompt için önemli parçalar

Şemanın her anahtar kelimesi bir kısıttır, ama bazıları modele ne istediğinizi anlatmakta özellikle etkilidir. Bu sayfa boyunca kullanacağımız destek talebi şemasını doğrudan bir Python sözlüğü olarak yazalım; JSON halinden tek farkı `false` yerine `False` yazılmasıdır:

```python
SEMA = {
    "type": "object",
    "properties": {
        "ekip": {"type": "string", "enum": ["iade", "fatura", "teknik", "diger"],
                 "description": "Talebi çözecek ekip."},
        "oncelik": {"type": "integer", "description": "1 düşük, 3 en acil."},
        "siparis_no": {"type": ["string", "null"],
                       "description": "Talepte geçen sipariş numarası; yoksa null."},
        "etiketler": {"type": "array", "items": {"type": "string"},
                      "description": "Talebi anlatan kısa anahtar sözcükler."},
    },
    "required": ["ekip", "oncelik", "siparis_no"],
    "additionalProperties": False,
}
```

Prompt açısından en önemli parçalar şunlardır:

- **`description`**: Bir alanın ne anlama geldiğini, ne zaman nasıl doldurulacağını doğal dille anlatır. Şemanın modele yönelik "talimat" kısmıdır. OpenAI belgeleri (2026) anahtarları açık ve sezgisel adlandırmayı, önemli anahtarlara açık başlıklar ve açıklamalar yazmayı önerir.
- **`enum`**: İzinli değerlerin listesi. Sınıflandırmada serbest metin yerine `enum` kullanmak hem modelin işini hem doğrulamayı kolaylaştırır.
- **Tip listesi**: `"type": ["string", "null"]` iki tipten birine izin verir. JSON Schema'ya göre bir değer, listedeki tiplerden **herhangi birine** uyuyorsa geçerlidir. `null` eklemek, "bilgi yoksa null yaz" demenin şemadaki karşılığıdır.
- **`required`**: Zorunlu alanlar. JSON Schema'da bir alan `required` listesinde yoksa isteğe bağlıdır.
- **`additionalProperties: false`**: Şemada olmayan alanlara izin vermez. Bu satır olmadan model kendi uydurduğu alanları ekleyebilir.

Bu şemada `siparis_no` zorunludur ama `null` olabilir; `etiketler` ise isteğe bağlıdır. İkisi farklı şeyler söyler: birincisi "bu alanı her zaman yaz, bilmiyorsan null yaz", ikincisi "bu alanı yazmayabilirsin" der. Aşağıda göreceğimiz gibi bazı API'ler yalnızca birinci biçime izin verir.

## Şemadan prompt metni üretmek

API'niz şemaya bağlı çıktıyı desteklemiyorsa, ya da destekliyor ama siz şemayı prompt'ta da anlatmak istiyorsanız, şemayı prompt'a koymanın iki yolu vardır. Birincisi, şemanın JSON halini olduğu gibi yapıştırmaktır. Güncel modeller JSON Schema'yı okuyabilir. İkincisi, şemadan okunur bir alan listesi üretmektir. Bu, özellikle `description` alanlarının ön plana çıkmasını istediğinizde ve prompt'un geri kalanı doğal dille yazılmışsa daha akıcıdır.

Aşağıdaki fonksiyon şemanın kök nesnesindeki alanları bir madde listesine çevirir. `SEMA` yukarıda tanımlanan sözlüktür:

```python
def tip_adi(sema):
    tip = sema.get("type", "herhangi")
    if isinstance(tip, list):
        return " ya da ".join(tip)
    if tip == "array" and "items" in sema:
        return f"{tip_adi(sema['items'])} listesi"
    return tip


def semayi_anlat(sema):
    zorunlu = set(sema.get("required", []))
    satirlar = []
    for ad, alt in sema["properties"].items():
        durum = "zorunlu" if ad in zorunlu else "isteğe bağlı"
        parca = f'- "{ad}" ({tip_adi(alt)}, {durum})'
        if "description" in alt:
            parca += ": " + alt["description"]
        if "enum" in alt:
            parca += " İzinli değerler: " + ", ".join(f'"{d}"' for d in alt["enum"]) + "."
        satirlar.append(parca)
    if sema.get("additionalProperties") is False:
        satirlar.append("- Bunların dışında alan yazma.")
    return "\n".join(satirlar)


print(semayi_anlat(SEMA))
```

```text
- "ekip" (string, zorunlu): Talebi çözecek ekip. İzinli değerler: "iade", "fatura", "teknik", "diger".
- "oncelik" (integer, zorunlu): 1 düşük, 3 en acil.
- "siparis_no" (string ya da null, zorunlu): Talepte geçen sipariş numarası; yoksa null.
- "etiketler" (string listesi, isteğe bağlı): Talebi anlatan kısa anahtar sözcükler.
- Bunların dışında alan yazma.
```

`tip_adi` tip listesini "string ya da null" gibi okunur bir ifadeye, dizi tipini de elemanlarının tipiyle birlikte "string listesi" ifadesine çevirir. `semayi_anlat` her alan için tipi, zorunluluğu, açıklamayı ve izinli değerleri tek satırda toplar. `additionalProperties: false`, "Bunların dışında alan yazma" cümlesine dönüştü.

Bu listeyi [JSON prompt'u](./json-prompting) konusundaki gibi bir talimatın "Alanlar" bölümüne koyabilirsiniz. Şemaya yeni bir alan eklediğinizde prompt metni kendiliğinden güncellenir. Fonksiyon yalnızca kök nesnenin alanlarını listeler; iç içe nesneleri de anlatmak isterseniz kendini alt nesneler için yeniden çağıracak biçimde genişletebilirsiniz.

::: tip Akılda tutun
Şemadaki `description` alanları, şemanın modele yönelik talimatlarıdır. Prompt metnini bu açıklamalardan üretirseniz, talimat ile şema hiçbir zaman ayrışmaz.
:::

## Onarım mesajı veren bir doğrulayıcı

Şemanın üçüncü rolü cevabı denetlemektir. Gerçek projelerde bunun için `jsonschema` gibi hazır kütüphaneler kullanılır. [Yapılandırılmış çıktı](../10-large-language-models/structured-output) konusunda sayı sınırlarını da denetleyen daha geniş bir doğrulayıcı var. Buradaki sürüm daha küçüktür ve bir noktada farklıdır: hata mesajlarını, modele geri gönderilecek bir onarım mesajı olarak yazar. Desteklediği anahtar kelimeler `type` (tip listesi dahil), `enum`, `properties`, `required`, `additionalProperties` ve `items`'tır:

```python
import json

TIPLER = {"object": dict, "array": list, "string": str, "integer": int,
          "number": (int, float), "boolean": bool, "null": type(None)}


def tipe_uyar_mi(deger, tip):
    if isinstance(deger, bool) and tip in ("integer", "number"):
        return False
    return isinstance(deger, TIPLER[tip])


def dogrula(deger, sema, yol="$"):
    tipler = sema.get("type", [])
    tipler = [tipler] if isinstance(tipler, str) else tipler
    if tipler and not any(tipe_uyar_mi(deger, t) for t in tipler):
        return [f"{yol}: {' ya da '.join(tipler)} olmalı, {json.dumps(deger, ensure_ascii=False)} yazılmış"]
    if "enum" in sema and deger not in sema["enum"]:
        return [f"{yol}: {json.dumps(deger, ensure_ascii=False)} izinli değil, şunlardan biri olmalı: {sema['enum']}"]
    hatalar = []
    if isinstance(deger, dict):
        ozellikler = sema.get("properties", {})
        for ad in sema.get("required", []):
            if ad not in deger:
                hatalar.append(f"{yol}.{ad}: zorunlu alan eksik")
        for ad, alt_deger in deger.items():
            if ad in ozellikler:
                hatalar += dogrula(alt_deger, ozellikler[ad], f"{yol}.{ad}")
            elif sema.get("additionalProperties") is False:
                hatalar.append(f"{yol}.{ad}: şemada olmayan alan, sil")
    if isinstance(deger, list) and "items" in sema:
        for i, eleman in enumerate(deger):
            hatalar += dogrula(eleman, sema["items"], f"{yol}[{i}]")
    return hatalar


ornekler = [
    '{"ekip": "iade", "oncelik": 2, "siparis_no": null}',
    '{"ekip": "İade", "oncelik": true, "etiketler": ["kargo", 7], "not": "acil"}',
]
for metin in ornekler:
    hatalar = dogrula(json.loads(metin), SEMA)
    print("geçerli" if not hatalar else "\n".join(hatalar))
    print()
```

```text
geçerli

$.siparis_no: zorunlu alan eksik
$.ekip: "İade" izinli değil, şunlardan biri olmalı: ['iade', 'fatura', 'teknik', 'diger']
$.oncelik: integer olmalı, true yazılmış
$.etiketler[1]: string olmalı, 7 yazılmış
$.not: şemada olmayan alan, sil
```

İlk cevap geçerli: `siparis_no` zorunludur ama değeri `null` olabilir, `etiketler` ise isteğe bağlı olduğu için hiç yazılmamış. İkinci cevapta beş sorun bulundu ve her biri, yolu (`$.ekip` gibi) ve ne yapılması gerektiğiyle birlikte yazıldı.

Kodda üç ayrıntı dikkat ister:

1. **Tip listesi.** `tipler` her zaman bir listeye çevrilir ve değer listedeki tiplerden **herhangi birine** uyuyorsa geçer. `siparis_no` için `None` bu yüzden kabul edildi.
2. **Mantıksal değer ve tam sayı.** Python'da `True` aynı zamanda bir `int`'tir. `tipe_uyar_mi` bu durumu ayrıca yakalar, yoksa `"oncelik": true` geçerli sayılırdı.
3. **Mesajlar JSON yazımıyla.** Değerler `json.dumps(..., ensure_ascii=False)` ile yazılıyor. Bu yüzden mesajda Python'un `True`'su değil, modelin yazdığı biçimdeki `true` görünüyor. Model, kendi yazdığı metne benzeyen bir hata mesajını daha kolay eşleştirir.

Bu listeyi doğrudan [JSON prompt'u](./json-prompting) konusundaki onarım döngüsüne verebilirsiniz.


::: tip Akılda tutun
Doğrulayıcının hata mesajlarını bir insan için değil, model için yazın: verinin neresinde, ne yazılmış ve ne olmalıydı. Böyle bir liste, onarım prompt'unun ta kendisidir.
:::

## API'de şema: OpenAI'nin katı modu

Şemayı yalnızca prompt'ta anlatmak bir rica, API'ye vermek ise bir kısıttır. OpenAI'nin Structured Outputs özelliği bunun yaygın örneklerinden biridir. Belgelere (2026) göre şema, Responses API'de `text.format` alanında `"type": "json_schema"` ve `"strict": true` ile verilir; özellik bu biçimiyle `gpt-4o-mini`, `gpt-4o-2024-08-06` ve sonraki modellerde desteklenir. Araç tanımlarında da aynı `strict` seçeneği vardır ve aynı kurallarla çalışır; araç tanımları [Fonksiyon ve araç çağırma prompt'ları](./tool-calling-prompts) konusunda anlatılıyor.

Katı mod, JSON Schema'nın yalnızca bir **alt kümesini** destekler. Belgelerin saydığı başlıca kurallar şunlardır:

- **Desteklenen tipler:** string, number, boolean, integer, object, array, enum ve `anyOf`.
- **Desteklenen kısıtlar:** Metinler için `pattern` ve `date-time`, `date`, `email`, `uuid` gibi belirli `format` değerleri; sayılar için `minimum`, `maximum`, `exclusiveMinimum`, `exclusiveMaximum` ve `multipleOf`; diziler için `minItems` ve `maxItems`.
- **Bütün alanlar zorunlu:** Her nesnenin bütün alanları `required` listesinde olmalıdır. İsteğe bağlı bir alanı, tipine `null` ekleyerek taklit edersiniz.
- **`additionalProperties: false` her nesnede:** Fazladan alana izin veren bir nesne kabul edilmez.
- **Kök bir nesne olmalı:** Kök şema `anyOf` olamaz.
- **Boyut sınırları:** Toplam en fazla 5.000 nesne özelliği ve 10 iç içe seviye; bütün özellik adları, tanım adları, `enum` ve `const` değerlerinin toplam uzunluğu en fazla 120.000 karakter; bütün `enum`'larda toplam en fazla 1.000 değer. 250'den fazla değeri olan tek bir metin `enum`'unda değerlerin toplam uzunluğu 15.000 karakteri geçemez.
- **Desteklenmeyen birleştiriciler:** `allOf`, `not`, `dependentRequired`, `dependentSchemas`, `if`, `then` ve `else`.

Belgeler, `strict: true` ile desteklenmeyen bir şema gönderdiğinizde bir hata alacağınızı söyler. Bir ayrıntı daha: çıktıdaki anahtarlar şemadaki sırayla üretilir. Bu, alan sırasını bir prompt aracına dönüştürür; örneğin bir `gerekce` alanını `ekip` alanından önce koymak, modelin kararını vermeden önce kısa bir gerekçe yazmasını sağlar.

::: warning Zorunlu alan, şemaya uymayan girdide uydurmaya yol açar
OpenAI belgeleri (2026) açıkça uyarır: model her zaman verilen şemaya uymaya çalışır, ve girdi şemayla tamamen ilgisizse bu durum halüsinasyonlara yol açabilir. Belgeler, girdinin geçerli bir cevaba dönüştürülemediği durumlarda ne yapılacağını prompt'ta yazmayı önerir: boş değerler döndürmek ya da belirli bir cümle yazmak gibi. Şemada bunun karşılığı, bilgi bulunmayabilecek her alana `null` seçeneği koymaktır.
:::

## Anthropic SDK'larının yaklaşımı

Anthropic API'si de şemaya bağlı çıktı sunar: şema isteğin `output_config.format` alanında `"type": "json_schema"` ile verilir. Belgeler (2026) desteklenen şema özelliklerinin de bir alt küme olduğunu söyler: nesnelerde `additionalProperties` yalnızca `false` olabilir, özyinelemeli şemalar desteklenmez ve desteklenmeyen bir özellik 400 hatası döndürür.

Belgelerin anlattığı SDK davranışı, bu sayfanın ana fikrinin güzel bir örneğidir. SDK yardımcıları desteklenmeyen kısıtları içeren bir şemayı şu adımlarla dönüştürür:

1. `minimum`, `maximum`, `minLength`, `maxLength` gibi desteklenmeyen kısıtları şemadan çıkarır.
2. Çıkarılan her kısıtı alanın `description`'ına ekler, örneğin `{minimum: 100}`.
3. Bütün nesnelere `additionalProperties: false` ekler.
4. Metin `format` değerlerini desteklenen listeyle sınırlar.
5. Yanıtı doğrulayan yardımcılarda, cevabı **orijinal** şemanın bütün kısıtlarıyla denetler.

Yani API'nin kısıtlayamadığı bir kural iki yere taşınır: modele anlatılsın diye açıklamaya, garanti edilsin diye kod tarafındaki doğrulamaya. Bu, şemanın üç rolünün bir SDK'nın içinde uygulanmış halidir.

## Gevşek bir şemayı katı moda çevirmek

Elinizdeki şemalar çoğu zaman katı modun kurallarına göre yazılmamıştır: bazı alanlar isteğe bağlıdır, `additionalProperties` unutulmuştur, belki bir `allOf` vardır. Aşağıdaki fonksiyon böyle bir şemayı OpenAI'nin katı mod kurallarına yaklaştırır ve yaptığı her değişikliği ve çözemediği her engeli ayrı listelerde raporlar:

```python
import copy
import json

DESTEKLENMEYEN = {"allOf", "not", "if", "then", "else", "dependentRequired", "dependentSchemas"}


def katiya_cevir(sema):
    sema = copy.deepcopy(sema)
    degisiklikler, engeller = [], []
    if sema.get("type") != "object":
        engeller.append("$: kök şema bir nesne olmalı")

    def gez(s, yol):
        for anahtar in sorted(DESTEKLENMEYEN & s.keys()):
            engeller.append(f"{yol}: {anahtar} desteklenmiyor")
        if s.get("type") == "object":
            ozellikler = s.get("properties", {})
            zorunlu = set(s.get("required", []))
            for ad, alt in ozellikler.items():
                if ad not in zorunlu:
                    tip = alt.get("type", [])
                    tipler = [tip] if isinstance(tip, str) else list(tip)
                    if "null" not in tipler:
                        alt["type"] = tipler + ["null"]
                        if "enum" in alt:
                            alt["enum"] = alt["enum"] + [None]
                        degisiklikler.append(f"{yol}.{ad}: isteğe bağlıydı, zorunlu ve null alabilir yapıldı")
                gez(alt, f"{yol}.{ad}")
            s["required"] = list(ozellikler)
            if s.get("additionalProperties") is not False:
                s["additionalProperties"] = False
                degisiklikler.append(f"{yol}: additionalProperties false yapıldı")
        if "items" in s:
            gez(s["items"], f"{yol}[]")

    gez(sema, "$")
    return sema, degisiklikler, engeller


gevsek = {
    "type": "object",
    "properties": {
        "ekip": {"type": "string", "enum": ["iade", "fatura", "teknik", "diger"]},
        "ton": {"type": "string", "enum": ["sakin", "kizgin"]},
        "urunler": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {"ad": {"type": "string"}, "adet": {"type": "integer"}},
                "required": ["ad"],
            },
        },
    },
    "required": ["ekip"],
    "allOf": [{"required": ["urunler"]}],
}

kati, degisiklikler, engeller = katiya_cevir(gevsek)
print("\n".join(degisiklikler))
print("engel:", engeller)
print(json.dumps(kati["properties"]["ton"], ensure_ascii=False))
print(kati["required"], kati["properties"]["urunler"]["items"]["required"])
print(gevsek["required"])
```

```text
$.ton: isteğe bağlıydı, zorunlu ve null alabilir yapıldı
$.urunler: isteğe bağlıydı, zorunlu ve null alabilir yapıldı
$.urunler[].adet: isteğe bağlıydı, zorunlu ve null alabilir yapıldı
$.urunler[]: additionalProperties false yapıldı
$: additionalProperties false yapıldı
engel: ['$: allOf desteklenmiyor']
{"type": ["string", "null"], "enum": ["sakin", "kizgin", null]}
['ekip', 'ton', 'urunler'] ['ad', 'adet']
['ekip']
```

<PeSchemaStrictConversionDiagram />

Fonksiyon şemayı `copy.deepcopy` ile kopyalayarak başlar; son satır, orijinal şemanın `required` listesinin değişmediğini gösteriyor. İç fonksiyon `gez`, şemayı kökten başlayarak nesnelerin alanlarına ve dizilerin elemanlarına iner. Her nesnede üç şey yapar:

1. `required` listesinde olmayan her alanın tipine `null` ekler. Alanda bir `enum` varsa listeye `None` (JSON'da `null`) da eklenir, çünkü JSON Schema'ya göre değer `enum` listesinde de bulunmalıdır; aksi halde `null` tip denetiminden geçer ama `enum` denetiminde takılırdı.
2. `required` listesini bütün alanlarla doldurur.
3. `additionalProperties` değeri `false` değilse onu `false` yapar.

`allOf` gibi desteklenmeyen anahtar kelimeleri ise çevirmeye çalışmaz, yalnızca raporlar. Örnekteki `allOf`, "`urunler` alanı zorunlu olsun" diyordu. Bu kuralı otomatik olarak birleştirmek mümkün görünse de genel durumda `allOf` iki şemanın kesişimidir ve doğru çevirisi şemanın anlamına bağlıdır. Engeller listesi boş değilse şemayı API'ye göndermeyin; ya şemayı elle yeniden tasarlayın ya da kuralı kod tarafındaki doğrulamaya taşıyın.

::: warning "İsteğe bağlı" ile "null olabilir" aynı şey değildir
Dönüştürmeden sonra model `ton` alanını her zaman yazmak zorundadır; bilmiyorsa `null` yazar. Ama kodunuz daha önce "alan yoksa varsayılan değeri kullan" diye yazılmışsa, artık alan hep vardır ve değeri `null`'dır. `veri.get("ton", "sakin")` gibi bir satır, `null` geldiğinde varsayılanı değil `None` döndürür. Şemayı dönüştürdüğünüzde onu okuyan kodu da gözden geçirin.
:::

::: tip Akılda tutun
Katı mod bütün alanları zorunlu ister; isteğe bağlılığı `null` ile ifade edin. Desteklenmeyen anahtar kelimeleri sessizce silmeyin: ya şemayı yeniden tasarlayın ya da kuralı kendi doğrulamanıza taşıyın.
:::

## Şema tasarımında dikkat edilecekler

Şema, modelin ne yazacağını belirleyen bir prompt parçası olduğu için tasarımı cevap kalitesini doğrudan etkiler:

- **Alan adlarını anlamlı seçin.** `a1` yerine `ekip`. Alan adı, modelin o alana ne yazacağını tahmin etmesinin ilk ipucudur.
- **Her belirsiz alana bir `description` yazın.** "1 düşük, 3 en acil" gibi bir açıklama, sayının yönünü (1 mi acil, 3 mü?) tartışmasız kılar.
- **Sınıflandırmada `enum` kullanın.** Serbest metin bir alan, "iade", "İade", "iade talebi" gibi çeşitlemelere açıktır.
- **Bilginin bulunmayabileceği her alana bir kaçış yolu bırakın.** `null` ya da `"diger"` gibi bir değer, modelin uydurmak zorunda kalmamasını sağlar.
- **Şemayı sade tutun.** Her sağlayıcının şema karmaşıklığına sınırları vardır ve iç içe, çok seçenekli şemalar hem gecikmeyi hem hata olasılığını artırır.
- **Şema değişikliklerini ölçün.** OpenAI belgeleri (2026), kullanım durumunuz için en iyi yapıyı bulmak üzere değerlendirmeler (**eval**) oluşturmayı önerir. Bir alanın adını ya da açıklamasını değiştirmek, bir prompt cümlesini değiştirmek kadar etkilidir. Ölçmenin yolu [Prompt değerlendirme](./prompt-evaluation) konusunda.

::: danger Şemaya uyum, içeriğin doğru olduğu anlamına gelmez
Şemaya bağlı çıktı, cevabın **biçimini** garanti eder. Modelin talepte geçmeyen bir sipariş numarası uydurmasını ya da bir iade talebini "teknik" olarak sınıflandırmasını engellemez. Biçimi kusursuz ama içeriği yanlış bir JSON, hiçbir hata vermeden sisteminize girer. Önemli alanları kaynakla karşılaştırın: örneğin `siparis_no` değerinin gerçekten talep metninde geçip geçmediğine bakın. Şemaya hassas veri (müşteri adları, gizli kategori adları) yazmayın; şemalar istemin geri kalanından farklı saklanabilir. Örneğin Anthropic belgelerine (2026) göre şemanın kendisi son kullanımdan itibaren 24 saate kadar önbellekte tutulur.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Şema tabanlı prompt | Schema-based prompting | Yapıyı bir JSON şeması olarak yazıp prompt'u, API parametresini ve doğrulamayı bu şemadan üretmek. |
| Şema | Schema | Bir verinin alanlarını, tiplerini ve izinli değerlerini tarif eden belge. |
| JSON Schema | JSON Schema | JSON verilerinin yapısını tarif etmek için kullanılan standart dil. |
| Katı mod | Strict mode | Çıktının ya da araç argümanlarının şemaya üretim sırasında uydurulması. |
| Alt küme | Subset | Bir API'nin JSON Schema'nın yalnızca bir bölümünü desteklemesi. |
| Doğrulayıcı | Validator | Bir verinin şemaya uyup uymadığını denetleyen kod. |
| Değerlendirme | Evaluation (eval) | Bir prompt'un ya da şemanın başarısını bir örnek kümesi üzerinde ölçmek. |

## Özet

::: tip Özet
- Bir şema üç iş görür: prompt'ta modele anlatır, API'de üretimi kısıtlar, kodda cevabı denetler. Üçünü aynı şemadan üretin.
- Prompt açısından en etkili parçalar `description`, `enum`, tip listesi (`["string", "null"]`), `required` ve `additionalProperties: false`'tur.
- Şemayı prompt'a ya olduğu gibi yapıştırın ya da ondan okunur bir alan listesi üretin. Doğrulayıcının hata mesajlarını, modele geri gönderilecek onarım mesajları olarak yazın.
- OpenAI'nin katı modu (2026 belgeleri) JSON Schema'nın bir alt kümesini destekler: bütün alanlar zorunlu, her nesnede `additionalProperties: false`, kök bir nesne, `allOf`, `not` ve `if`/`then`/`else` yok; 5.000 özellik, 10 seviye ve 1.000 `enum` değeri gibi sınırlar var.
- Anthropic SDK'ları (2026) desteklenmeyen kısıtları şemadan çıkarıp açıklamaya taşır ve yanıtı orijinal şemayla kod tarafında doğrular.
- Gevşek bir şemayı katı moda çevirirken isteğe bağlı alanları `null` alabilir yapın, desteklenmeyen anahtar kelimeleri sessizce silmeyin.
- Şemaya uyum içeriğin doğruluğunu garanti etmez; önemli alanları kaynakla karşılaştırın.
:::

## Kaynaklar

- [OpenAI API belgeleri: Structured model outputs (Supported schemas)](https://developers.openai.com/api/docs/guides/structured-outputs)
- [OpenAI API belgeleri: Function calling (Strict mode)](https://developers.openai.com/api/docs/guides/function-calling)
- [Anthropic belgeleri: Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [JSON Schema: Understanding JSON Schema, type](https://json-schema.org/understanding-json-schema/reference/type)
