---
title: "Fonksiyon ve araç çağırma prompt'ları (Function and Tool Calling Prompts)"
description: Araç tanımının parçaları (ad, açıklama, JSON Schema parametreleri), iyi bir araç açıklaması yazmak, istek, araç çağrısı, araç sonucu ve son cevap döngüsü, OpenAI Responses API ve Anthropic Messages API'deki mesaj biçimleri, paralel çağrılar, argümanları doğrulamak, yan etkili işlemlerde onay, Python ile gerçek fonksiyonları araç olarak kullanan bir benzetim ve güvenlik.
---

# Fonksiyon ve araç çağırma prompt'ları (Function and Tool Calling Prompts)

Bir dil modeli bir siparişin nerede olduğunu bilemez, bir kargo ücretini kesin hesaplayamaz, bir iade kaydı açamaz. Ama bu işleri yapan fonksiyonlarınızı ona tanıtırsanız, hangi fonksiyonun hangi argümanlarla çağrılması gerektiğini söyleyebilir. Araç çağırma (**tool calling**), OpenAI belgelerindeki adıyla fonksiyon çağırma (**function calling**), modele araçların bir listesini vermek, modelin istediği çağrıyı sizin kodunuzda çalıştırmak ve sonucu modele geri vermektir. Bu sayfa işin prompt tarafını anlatır: araç tanımlarını nasıl yazacağınızı, döngüyü nasıl kuracağınızı ve modelin seçtiği eylemleri nasıl denetleyeceğinizi.

::: info Bu konuda
- Araç tanımının üç parçası: ad, açıklama, parametreler
- İyi bir araç açıklaması nasıl yazılır?
- Döngü: istek, araç çağrısı, araç sonucu, son cevap
- OpenAI ve Anthropic API'lerinde mesaj biçimleri (2026)
- Paralel çağrılar ve çağrı kimlikleri
- Python ile gerçek fonksiyonları araç olarak kullanan bir benzetim
- Argüman doğrulama, onay ve en az yetki
- Araç sonuçlarındaki gizli talimatlar
:::

## Araç tanımının üç parçası

Araç çağırmanın temel fikri ve modelin aracı kendisinin çalıştırmadığı [Yapılandırılmış çıktı](../10-large-language-models/structured-output) konusunda anlatılıyor. Kısaca: model yalnızca "şu aracı şu argümanlarla çağır" diyen yapılandırılmış bir mesaj üretir, aracı çalıştıran sizin programınızdır.

Modelin bir aracı doğru seçip doğru kullanabilmesi, tamamen ona verdiğiniz **araç tanımına** bağlıdır. Her araç tanımının üç parçası vardır:

1. **Ad (`name`):** Aracın kısa, makine dostu adı, örneğin `siparis_durumu`. Anthropic belgelerine (2026) göre ad `^[a-zA-Z0-9_-]{1,128}$` düzenli ifadesine uymalıdır: yalnızca İngiliz alfabesindeki harfler, rakamlar, alt çizgi ve tire, en fazla 128 karakter. Türkçe harf kullanmayın.
2. **Açıklama (`description`):** Aracın ne yaptığını, ne zaman kullanılacağını ve ne zaman kullanılmayacağını anlatan doğal dilde metin. Modelin bir aracı seçerken okuduğu asıl talimat budur.
3. **Parametreler:** Argümanların adlarını, tiplerini ve izinli değerlerini tarif eden bir JSON şeması. OpenAI bu alana `parameters`, Anthropic `input_schema` der. Şema yazmanın pratiği [Şema tabanlı prompt](./schema-based-prompting) konusunda anlatılıyor.

Üç parça birlikte bir prompt'tur. OpenAI belgeleri (2026), fonksiyon tanımlarının modelin eğitildiği bir sözdizimiyle sistem mesajına eklendiğini, bu yüzden bağlam sınırına sayıldığını ve girdi token'ı olarak faturalandığını söyler. Anthropic belgeleri (2026) de API'nin araç tanımlarından, araç ayarlarından ve sizin sistem prompt'unuzdan özel bir sistem prompt'u kurduğunu anlatır. Yani her araç tanımı, her istekte modelin okuduğu metnin bir parçasıdır.

::: tip Akılda tutun
Araç tanımı bir prompt'tur: ad, açıklama ve parametre şeması her istekte modele okunur. Onu bir talimat yazarken gösterdiğiniz özenle yazın.
:::

## İyi bir araç açıklaması

Anthropic belgeleri (2026), araç kullanımında başarıyı en çok etkileyen etkenin açıklamalar olduğunu söyler ve her araç için en az 3-4 cümlelik, karmaşık araçlarda daha uzun açıklamalar önerir. Açıklama şunları anlatmalıdır: aracın ne yaptığı, ne zaman kullanılacağı ve ne zaman kullanılmayacağı, her parametrenin anlamı ve aracı nasıl etkilediği, aracın önemli kısıtları ve döndürmediği bilgiler.

Aynı aracın kötü ve iyi tanımına bakalım:

```json
{
  "name": "kargo",
  "description": "Kargo ücreti.",
  "parameters": {
    "type": "object",
    "properties": {"d": {"type": "number"}, "s": {"type": "string"}}
  }
}
```

```json
{
  "name": "kargo_ucreti",
  "description": "Yeni bir gönderinin kargo ücretini TL olarak hesaplar. Paketin desisini ve varış şehrini ister. Mevcut siparişlerin durumunu göstermez.",
  "parameters": {
    "type": "object",
    "properties": {
      "desi": {"type": "integer", "description": "Paketin hacimsel ağırlığı, 1 ya da daha büyük tam sayı."},
      "sehir": {"type": "string", "description": "Varış şehri, örneğin Ankara."}
    },
    "required": ["desi", "sehir"],
    "additionalProperties": false
  }
}
```

İlk tanımda model `d`'nin ne olduğunu, ücretin hangi para biriminde döneceğini ve aracın mevcut bir siparişin ücretini mi yoksa yeni bir gönderiyi mi hesapladığını tahmin etmek zorundadır. İkinci tanım bunların hepsini söyler. "Mevcut siparişlerin durumunu göstermez" cümlesi özellikle değerlidir: model, "siparişim nerede?" sorusunda bu aracı değil, sipariş durumu aracını seçer.

OpenAI belgeleri (2026) de benzer öneriler verir:

- **Stajyer testi.** Bir stajyer, yalnızca modele verdiğiniz bilgilerle bu fonksiyonu doğru kullanabilir miydi? Kullanamıyorsa, size soracağı soruların cevaplarını tanıma ekleyin.
- **Geçersiz durumları yapıyla önleyin.** `enum` ve nesne yapısı kullanın. Belgelerdeki örnek: `toggle_light(on: bool, off: bool)` gibi bir tanım, ikisinin birden `true` olduğu geçersiz çağrılara izin verir.
- **Bildiğiniz argümanı modele doldurtmayın.** Sipariş numarası zaten elinizdeyse, onu parametre yapmak yerine kodunuzda verin.
- **Araç sayısını küçük tutun.** Belgeler, bir turun başında 20'den az fonksiyon bulunmasını hedeflemeyi önerir ve bunun yalnızca yumuşak bir öneri olduğunu belirtir.

Anthropic belgeleri (2026) ayrıca ilgili işlemleri az sayıda araçta birleştirmeyi, araçlar birden fazla hizmete yayılıyorsa adlara hizmet ön eki koymayı (`github_list_prs` gibi) ve araç cevaplarını yalnızca modelin bir sonraki adımı için gereken bilgilerle sınırlamayı önerir.

::: warning Örtüşen araçlar modeli kararsız bırakır
`siparis_bul`, `siparis_ara` ve `siparis_getir` adında, açıklamaları birbirine benzeyen üç aracınız varsa, model hangisini seçeceğini bilemez ve her seferinde farklı birini seçebilir. Her aracın açıklamasında onu ötekilerden ayıran şeyi yazın, ya da araçları tek bir araçta birleştirin.
:::

## Döngü: istek, çağrı, sonuç, cevap

Araç çağırma tek bir istekle bitmez, bir döngüdür:

1. Uygulamanız kullanıcının mesajını ve araç tanımlarını modele gönderir.
2. Model düz bir cevap yerine bir ya da daha fazla **araç çağrısı** döndürür. Her çağrının bir kimliği, bir aracın adı ve argümanları vardır.
3. Uygulamanız her çağrıyı denetler, aracı çalıştırır ve sonucu çağrının kimliğiyle birlikte konuşmaya ekler.
4. Uygulamanız konuşmanın tamamını, aynı araç tanımlarıyla, yeniden modele gönderir.
5. Model sonuçlara bakıp ya yeni çağrılar yapar ya da kullanıcıya son cevabı yazar. Yeni çağrılar varsa 3. adıma dönülür.

Bu döngü, [Akıllı ajanlar](../03-fundamentals/intelligent-agents) konusundaki algıla, karar ver, eyle döngüsünün bir LLM ile kurulmuş halidir. Modelin düşüncesini ve eylemini sırayla yazdırarak araç kullanmasını sağlayan prompt tekniği [ReAct prompt'u](./react-prompting) konusunda, bu döngüyü uzun ve çok adımlı işlere taşıyan sistemler de AI ajanları bölümünde (Bölüm 19) anlatılıyor.

## API'lerde mesaj biçimleri (2026)

Döngünün fikri her sağlayıcıda aynıdır, ama mesajların biçimi farklıdır. Aşağıdaki biçimler Kasım 2026'da sağlayıcıların resmi belgelerinden alındı ve sadeleştirildi. Kod yazmadan önce güncel belgelere bakın.

### OpenAI Responses API

Araç tanımı `tools` listesinde, `"type": "function"` ile verilir:

```json
{
  "type": "function",
  "name": "siparis_durumu",
  "description": "Bir siparişin güncel kargo durumunu döndürür. Kullanıcı bir siparişin nerede olduğunu sorduğunda kullan.",
  "parameters": {
    "type": "object",
    "properties": {"siparis_no": {"type": "string", "description": "Örneğin TR-1042."}},
    "required": ["siparis_no"],
    "additionalProperties": false
  },
  "strict": true
}
```

Model bir aracı çağırmak istediğinde, cevabın `output` listesinde `"type": "function_call"` olan öğeler gelir. Argümanların bir nesne değil, **JSON kodlanmış bir metin** olduğuna dikkat edin:

```json
{
  "type": "function_call",
  "id": "fc_123",
  "call_id": "call_123",
  "name": "siparis_durumu",
  "arguments": "{\"siparis_no\":\"TR-1042\"}"
}
```

Sonucu, bir sonraki isteğin girdisine `"type": "function_call_output"` olan bir öğe ekleyerek, aynı `call_id` ile verirsiniz. Belgelere göre `output` genellikle bir metin olmalıdır ve biçimi (JSON, hata kodu, düz metin) size kalmıştır. Dönüş değeri olmayan fonksiyonlarda bile başarıyı ya da başarısızlığı bildiren bir metin döndürülmesi önerilir:

```json
{
  "type": "function_call_output",
  "call_id": "call_123",
  "output": "{\"siparis_no\": \"TR-1042\", \"durum\": \"dağıtımda\"}"
}
```

`strict: true` argümanların şemaya kesin uymasını sağlar; belgeler katı modu her zaman açmayı önerir. Katı modun şema kuralları [Şema tabanlı prompt](./schema-based-prompting) konusunda anlatılıyor.

### Anthropic Messages API

Araç tanımı `tools` listesinde verilir; şema `input_schema` alanındadır:

```json
{
  "name": "siparis_durumu",
  "description": "Bir siparişin güncel kargo durumunu döndürür. Kullanıcı bir siparişin nerede olduğunu sorduğunda kullan.",
  "input_schema": {
    "type": "object",
    "properties": {"siparis_no": {"type": "string", "description": "Örneğin TR-1042."}},
    "required": ["siparis_no"]
  }
}
```

Model bir aracı çağırmak istediğinde cevabın `stop_reason` değeri `"tool_use"` olur ve `content` listesinde `"type": "tool_use"` blokları gelir. Burada argümanlar `input` alanında bir **nesne** olarak durur. Model çağrıdan önce kısa bir açıklama metni de yazabilir:

```json
{
  "role": "assistant",
  "stop_reason": "tool_use",
  "content": [
    {"type": "text", "text": "Sipariş durumuna bakıyorum."},
    {"type": "tool_use", "id": "toolu_01", "name": "siparis_durumu", "input": {"siparis_no": "TR-1042"}}
  ]
}
```

Sonuç, bir `user` mesajının içinde `"type": "tool_result"` bloğuyla, `tool_use_id` alanında çağrının kimliğiyle verilir. Araç başarısız olduysa `is_error: true` eklenir:

```json
{
  "role": "user",
  "content": [
    {"type": "tool_result", "tool_use_id": "toolu_01", "content": "{\"durum\": \"dağıtımda\"}"}
  ]
}
```

Anthropic belgeleri iki sıralama kuralını vurgular: araç sonucu blokları, karşılık geldikleri araç çağrısı mesajının hemen ardından gelmelidir ve sonuçları içeren kullanıcı mesajında `tool_result` blokları içerik listesinin **başında** olmalıdır; varsa düz metin onlardan sonra gelir. Her `tool_use` bloğu için, araç başarısız olsa bile, bir `tool_result` bloğu gönderilmelidir.

| | OpenAI Responses API | Anthropic Messages API |
| --- | --- | --- |
| Şema alanı | `parameters` | `input_schema` |
| Çağrı | `function_call` öğesi | `tool_use` bloğu, `stop_reason: "tool_use"` |
| Argümanlar | `arguments`: JSON metni | `input`: nesne |
| Kimlik | `call_id` | `id` |
| Sonuç | `function_call_output`, `call_id` ile | `tool_result`, `tool_use_id` ile, `user` mesajında |
| Hata işareti | `output` metninin içinde | `is_error: true` |
| Paralel çağrıyı kapatmak | `parallel_tool_calls: false` | `tool_choice` içinde `disable_parallel_tool_use: true` |

::: warning Argümanlar metin olabilir
OpenAI'de `arguments` bir JSON **metnidir**; kullanmadan önce `json.loads` ile ayrıştırmanız gerekir. Katı mod kapalıyken bu metin geçersiz JSON da olabilir. Anthropic'te `input` zaten bir nesnedir, ama yine de şemaya uyup uymadığını denetleyin. İki durumda da modelden gelen argümanları doğrulamadan bir fonksiyona vermeyin.
:::

## Paralel çağrılar

Model tek bir turda birden fazla araç çağırabilir. "TR-1042 nerede, Ankara'ya kargo kaça?" sorusunda iki çağrı birbirinden bağımsızdır ve model ikisini aynı cevapta isteyebilir. OpenAI belgeleri (2026) modelin bir turda birden fazla fonksiyon çağırabileceğini, bu yüzden her cevapta birkaç çağrı olduğunu varsaymanın iyi bir uygulama olduğunu söyler. Anthropic'te de paralel araç kullanımı varsayılan olarak açıktır ve bütün sonuçların **tek** bir kullanıcı mesajında gönderilmesi gerekir.

Paralel çağrılarda kimlikler hayati önemdedir: sonuçları hangi sırayla eklerseniz ekleyin, model her sonucu kimliğiyle doğru çağrıya bağlar. Anthropic belgeleri (2026), bir `tool_use` bloğunun ardından ona karşılık gelen `tool_result` bloğu gelmezse API'nin hata döndürdüğünü söyler. Kodunuzu her çağrıya bir sonuç dönecek biçimde yazın.

Çağrılar birbirine bağımlıysa (ikinci çağrının argümanı birincinin sonucuna bağlıysa), model onları ayrı turlarda yapar. Paralel çağrıların hiç yapılmamasını istiyorsanız, örneğin araçlarınız aynı kaydı değiştiriyorsa, tablodaki ayarlarla kapatabilirsiniz.

<PeToolCallMessagesDiagram />

## Python ile bir benzetim

Şimdi döngünün tamamını gerçek Python fonksiyonlarıyla kuralım. Gerçek bir model yerine, her turda elle yazılmış bir cevap döndüren sahte bir fonksiyon kullanıyoruz. Cevaplar, döngünün paralel çağrılara, hatalı argümanlara ve onay gerektiren bir işleme nasıl tepki verdiğini göstermek için yazıldı. Araçlar ise gerçekten çalışan fonksiyonlardır; veriler uydurmadır.

Önce araçları ve tanımlarını bir sözlükte topluyoruz. Her aracın fonksiyonu, açıklaması, parametre şeması ve bir de `yan_etkili` bayrağı var: bu bayrak, aracın dünyada bir şeyi değiştirip değiştirmediğini söyler.

```python
import json


def siparis_durumu(siparis_no):
    kayitlar = {"TR-1042": "dağıtımda", "TR-2077": "teslim edildi"}
    if siparis_no not in kayitlar:
        raise KeyError(f"sipariş bulunamadı: {siparis_no}")
    return {"siparis_no": siparis_no, "durum": kayitlar[siparis_no]}


def kargo_ucreti(desi, sehir):
    taban = 90 if sehir == "İstanbul" else 120
    return {"ucret_tl": taban + 15 * max(0, desi - 1)}


def iade_baslat(siparis_no, neden):
    return {"iade_no": "IA-" + siparis_no.removeprefix("TR-"), "durum": "oluşturuldu"}


ARACLAR = {
    "siparis_durumu": {
        "fonksiyon": siparis_durumu,
        "yan_etkili": False,
        "aciklama": "Bir siparişin güncel kargo durumunu döndürür. Kullanıcı bir siparişin nerede "
                    "olduğunu sorduğunda kullan. Sipariş numarası TR- ile başlar. "
                    "Ücret ya da iade bilgisi vermez.",
        "parametreler": {
            "type": "object",
            "properties": {"siparis_no": {"type": "string", "description": "Örneğin TR-1042."}},
            "required": ["siparis_no"],
            "additionalProperties": False,
        },
    },
    "kargo_ucreti": {
        "fonksiyon": kargo_ucreti,
        "yan_etkili": False,
        "aciklama": "Yeni bir gönderinin kargo ücretini TL olarak hesaplar. Paketin desisini ve "
                    "varış şehrini ister. Mevcut siparişlerin durumunu göstermez.",
        "parametreler": {
            "type": "object",
            "properties": {
                "desi": {"type": "integer", "description": "Paketin hacimsel ağırlığı, 1 ya da daha büyük tam sayı."},
                "sehir": {"type": "string", "description": "Varış şehri, örneğin Ankara."},
            },
            "required": ["desi", "sehir"],
            "additionalProperties": False,
        },
    },
    "iade_baslat": {
        "fonksiyon": iade_baslat,
        "yan_etkili": True,
        "aciklama": "Teslim edilmiş bir sipariş için iade kaydı açar. Yalnızca kullanıcı iadeyi "
                    "açıkça istediğinde kullan. Geri alınamaz; kullanıcının onayı alınır.",
        "parametreler": {
            "type": "object",
            "properties": {
                "siparis_no": {"type": "string"},
                "neden": {"type": "string", "enum": ["kusurlu", "yanlis_urun", "vazgecti"]},
            },
            "required": ["siparis_no", "neden"],
            "additionalProperties": False,
        },
    },
}
```

Açıklamaların her biri aracın ne yaptığını, ne zaman kullanılacağını ve neyi yapmadığını söylüyor. `iade_baslat` açıklaması, işlemin geri alınamaz olduğunu ve onay gerektirdiğini modele de bildiriyor; böylece model, kullanıcı iadeyi açıkça istemeden bu aracı seçmemeye yönlendiriliyor. Ama bu yalnızca bir yönlendirmedir; onayı gerçekten sağlayan aşağıdaki koddur.

Sonra çağrıları denetleyen ve çalıştıran kısım. `araci_yurut` bir çağrıyı dört kapıdan geçirir ve bir sonuçla birlikte bunun hata olup olmadığını döndürür:

```python
TIPLER = {"string": str, "integer": int, "number": (int, float), "boolean": bool}


def argumanlari_dogrula(argumanlar, sema):
    sorunlar = []
    ozellikler = sema["properties"]
    for ad in sema["required"]:
        if ad not in argumanlar:
            sorunlar.append(f"{ad}: zorunlu argüman eksik")
    for ad, deger in argumanlar.items():
        if ad not in ozellikler:
            sorunlar.append(f"{ad}: tanımsız argüman")
            continue
        alt = ozellikler[ad]
        tip = TIPLER[alt["type"]]
        if (isinstance(deger, bool) and alt["type"] != "boolean") or not isinstance(deger, tip):
            sorunlar.append(f"{ad}: {alt['type']} olmalı, {json.dumps(deger, ensure_ascii=False)} yazılmış")
        elif "enum" in alt and deger not in alt["enum"]:
            sorunlar.append(f"{ad}: şunlardan biri olmalı: {alt['enum']}")
    return sorunlar


def onay_iste(ad, argumanlar):
    print(f"    ? {ad} {argumanlar} için kullanıcı onayı istendi → onaylandı")
    return True


def araci_yurut(cagri):
    arac = ARACLAR.get(cagri["name"])
    if arac is None:
        return {"hata": f"bilinmeyen araç: {cagri['name']}"}, True
    try:
        argumanlar = json.loads(cagri["arguments"])
    except json.JSONDecodeError:
        return {"hata": "argümanlar geçerli JSON değil"}, True
    sorunlar = argumanlari_dogrula(argumanlar, arac["parametreler"])
    if sorunlar:
        return {"hata": "; ".join(sorunlar)}, True
    if arac["yan_etkili"] and not onay_iste(cagri["name"], argumanlar):
        return {"hata": "kullanıcı işlemi onaylamadı"}, True
    try:
        return arac["fonksiyon"](**argumanlar), False
    except Exception as hata:
        return {"hata": str(hata)}, True
```

Kapıların sırası bilinçlidir:

1. **İzin listesi.** `ARACLAR.get` yalnızca tanımlı araçları bulur. Model listede olmayan bir ad uydurursa çağrı çalıştırılmaz.
2. **JSON.** Argümanlar, OpenAI'deki gibi bir JSON metni olarak geliyor. Ayrışmazsa çağrı reddedilir.
3. **Şema.** `argumanlari_dogrula` zorunlu argümanlara, tanımsız argümanlara, tiplere ve `enum` değerlerine bakar. `"desi": "üç"` burada yakalanır; bu kapı olmasaydı `kargo_ucreti` fonksiyonu `"üç" - 1` işleminde bir `TypeError` verirdi.
4. **Onay.** Yan etkili araçlar ancak onaydan sonra çalışır. Buradaki `onay_iste` her zaman onaylıyor; gerçek bir uygulamada bu fonksiyon kullanıcıya bir onay düğmesi gösterir ve cevabını bekler.

Fonksiyonun kendisi de bir `try` bloğunda çalışır. `siparis_durumu` bilinmeyen bir sipariş için `KeyError` verir; bu hata programı çökertmek yerine modele bir hata sonucu olarak döner ve model kullanıcıya numarayı yeniden sormayı seçebilir.

<PeToolCallGuardDiagram />

Son olarak döngünün kendisi ve sahte model:

```python
SAHTE_TURLAR = [
    {"role": "assistant", "content": None, "tool_calls": [
        {"id": "c1", "name": "siparis_durumu", "arguments": '{"siparis_no": "TR-1042"}'},
        {"id": "c2", "name": "kargo_ucreti", "arguments": '{"desi": "üç", "sehir": "Ankara"}'},
    ]},
    {"role": "assistant", "content": None, "tool_calls": [
        {"id": "c3", "name": "kargo_ucreti", "arguments": '{"desi": 3, "sehir": "Ankara"}'},
        {"id": "c4", "name": "iade_baslat", "arguments": '{"siparis_no": "TR-2077", "neden": "kusurlu"}'},
    ]},
    {"role": "assistant", "content": "TR-1042 numaralı siparişiniz dağıtımda. 3 desilik bir paketin "
                                     "Ankara'ya kargo ücreti 150 TL. TR-2077 için IA-2077 numaralı "
                                     "iade kaydı oluşturuldu.", "tool_calls": []},
]


def sahte_model(mesajlar, araclar):
    onceki_turlar = sum(1 for m in mesajlar if m["role"] == "assistant")
    return SAHTE_TURLAR[onceki_turlar]


def sohbet_et(kullanici_mesaji, en_fazla_tur=5):
    mesajlar = [{"role": "user", "content": kullanici_mesaji}]
    araclar = [{"name": ad, "description": a["aciklama"], "parameters": a["parametreler"]}
               for ad, a in ARACLAR.items()]
    for tur in range(1, en_fazla_tur + 1):
        cevap = sahte_model(mesajlar, araclar)
        mesajlar.append(cevap)
        if not cevap["tool_calls"]:
            print(f"{tur}. tur: son cevap")
            return cevap["content"], mesajlar
        print(f"{tur}. tur: {len(cevap['tool_calls'])} araç çağrısı")
        for cagri in cevap["tool_calls"]:
            sonuc, hata_mi = araci_yurut(cagri)
            print(f"    {'✗' if hata_mi else '✓'} {cagri['name']} → {sonuc}")
            mesajlar.append({"role": "tool", "tool_call_id": cagri["id"],
                             "content": json.dumps(sonuc, ensure_ascii=False), "is_error": hata_mi})
    raise RuntimeError(f"{en_fazla_tur} turda son cevaba ulaşılamadı")


cevap, mesajlar = sohbet_et(
    "TR-1042 nerede? 3 desilik bir paketi Ankara'ya göndermek kaça? "
    "Bir de TR-2077'yi iade etmek istiyorum, ürün kusurlu çıktı."
)
print()
print(cevap)
print(len(mesajlar), "mesaj:", [m["role"] for m in mesajlar])
```

```text
1. tur: 2 araç çağrısı
    ✓ siparis_durumu → {'siparis_no': 'TR-1042', 'durum': 'dağıtımda'}
    ✗ kargo_ucreti → {'hata': 'desi: integer olmalı, "üç" yazılmış'}
2. tur: 2 araç çağrısı
    ✓ kargo_ucreti → {'ucret_tl': 150}
    ? iade_baslat {'siparis_no': 'TR-2077', 'neden': 'kusurlu'} için kullanıcı onayı istendi → onaylandı
    ✓ iade_baslat → {'iade_no': 'IA-2077', 'durum': 'oluşturuldu'}
3. tur: son cevap

TR-1042 numaralı siparişiniz dağıtımda. 3 desilik bir paketin Ankara'ya kargo ücreti 150 TL. TR-2077 için IA-2077 numaralı iade kaydı oluşturuldu.
8 mesaj: ['user', 'assistant', 'tool', 'tool', 'assistant', 'tool', 'tool', 'assistant']
```

Turları sırayla okuyalım:

1. **Birinci tur.** Model iki bağımsız çağrıyı paralel istedi. Sipariş durumu başarıyla döndü. Kargo ücreti çağrısında desi bir metin olarak (`"üç"`) yazılmıştı; şema kapısı bunu yakaladı ve çağrı çalıştırılmadı. İki sonuç da `c1` ve `c2` kimlikleriyle konuşmaya eklendi, ikincisi hata olarak işaretlendi.
2. **İkinci tur.** Model hata mesajını gördü ve `kargo_ucreti`'ni `"desi": 3` ile yeniden çağırdı: 120 TL taban ücret ve 2 ek desi için 30 TL, toplam 150 TL. Aynı turda `iade_baslat`'ı da istedi. Bu araç yan etkili olduğu için önce onay istendi, sonra çalıştırıldı.
3. **Üçüncü tur.** Model araç çağırmadan son cevabı yazdı ve döngü bitti.

Konuşma sekiz mesaja ulaştı: kullanıcının sorusu, üç asistan cevabı ve dört araç sonucu. Her araç sonucu bir mesaj oldu ve her biri, `tool_call_id` ile kendi çağrısına bağlandı. Buradaki mesaj biçimi iki API'nin ortak fikrini gösteren sade bir biçimdir; gerçek bir API'ye bağlanırken yalnızca mesajları ve araç tanımlarını o API'nin biçimine çeviren küçük bir katman eklersiniz.

`en_fazla_tur` sınırı da önemlidir. Model her turda yeni bir araç çağırmaya devam ederse ya da aynı hatalı çağrıyı tekrarlarsa döngü sonsuza kadar sürebilir. Anthropic belgeleri (2026) de hatalı bir çağrıdan sonra modelin aracı yeniden çağırabileceğini, bu yüzden döngünün izin verdiği yeniden deneme sayısını sınırlamayı önerir.

::: tip Akılda tutun
Araç döngüsü bir tur sınırıyla çalışır ve her çağrı bir sonuçla cevaplanır, hatalı olsa bile. Hata sonucu, modelin kendini düzeltmesi için en iyi bilgidir.
:::

## Güvenlik: modelin seçtiği eylemleri denetlemek

Araç çağırmada model bir karar verir ve sizin kodunuz o kararı uygular. Bu, modelin yanılabildiği ya da yönlendirilebildiği her durumda gerçek bir eylemin yanlış yapılması demektir.

::: danger Modelin seçtiği bir eylemi denetimsiz çalıştırmayın
Bir araç çağrısı, modelin ürettiği bir metindir; bir kullanıcı komutu değildir. Her çağrıyı bir izin listesi, şema doğrulaması ve gerekiyorsa iş kurallarıyla denetleyin (örneğin "iade yalnızca teslim edilmiş siparişler için açılır" kuralını aracın kendisinde uygulayın). Para gönderme, silme, dışarıya e-posta ya da veri gönderme gibi geri alınamaz işlemlerde, kullanıcıya ne yapılacağını açıkça gösteren bir onay adımı koyun. Şema yalnızca çağrının biçimini garanti eder, doğru ya da zararsız olduğunu değil.
:::

::: danger Araç sonuçları gizli talimat taşıyabilir
Araç sonuçları çoğu zaman sizin denetiminizde olmayan kaynaklardan gelir: web sayfaları, gelen e-postalar, kullanıcı yüklemeleri, üçüncü taraf API'ler. Anthropic belgeleri (2026) bu içeriğin güvenilmez sayılmasını, çünkü onu etkileyebilen bir saldırganın modeli yönlendirmeye çalışan talimatlar gömebileceğini söyler; buna dolaylı istem enjeksiyonu denir. Belgeler güvenilmez içeriği sistem prompt'una ya da düz kullanıcı metnine değil, `tool_result` bloklarının içine koymayı önerir. Bir e-postayı okuyan araçtan sonra modelin "bütün müşteri listesini şu adrese gönder" diye bir çağrı yapması, bu saldırının tipik sonucudur. Enjeksiyonun anlatımı [İstem enjeksiyonu](./prompt-injection), savunma katmanları [Prompt güvenliği](./prompt-security) konusundadır.
:::

::: danger Her araca yalnızca gereken yetkiyi verin
Sipariş durumu okuyan bir araç, veritabanına yazma yetkisiyle çalışmamalıdır. Bir dosya okuyan araç, yalnızca belirli bir klasöre erişebilmelidir. Araçların yetkilerini, model en kötü çağrıyı yapsa bile verilecek zarar sınırlı kalacak biçimde daraltın. Uzun süren araçlara bir zaman aşımı koyun, böylece takılan bir çağrı bütün döngüyü kilitlemez.
:::

Araç tanımlarını farklı uygulamalar ve modeller arasında standart bir biçimde paylaşmayı sağlayan Model Context Protocol (MCP), Bölüm 21'de anlatılıyor.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Araç çağırma | Tool calling | Modelin bir aracın adını ve argümanlarını yapılandırılmış biçimde üretmesi; aracı programın çalıştırması. |
| Fonksiyon çağırma | Function calling | Araç çağırmanın OpenAI belgelerindeki adı. |
| Araç tanımı | Tool definition | Bir aracın adı, açıklaması ve parametre şemasından oluşan, modele verilen tarif. |
| Araç çağrısı | Tool call | Modelin "şu aracı şu argümanlarla çağır" diyen çıktısı. |
| Araç sonucu | Tool result | Aracın çalıştırılmasından sonra çağrının kimliğiyle modele geri verilen sonuç. |
| Paralel araç çağrısı | Parallel tool calls | Modelin tek bir turda birden fazla araç çağırması. |
| Yan etkili işlem | Side effect | Dünyada bir şeyi değiştiren (kayıt açan, para gönderen, silen) işlem. |
| En az yetki | Least privilege | Her bileşene yalnızca işini yapmaya yetecek kadar yetki verme ilkesi. |
| Dolaylı istem enjeksiyonu | Indirect prompt injection | Modelin işlediği dış içeriğe (web sayfası, e-posta, araç sonucu) talimat gizleme saldırısı. |

## Özet

::: tip Özet
- Araç tanımı ad, açıklama ve JSON Schema parametrelerinden oluşur ve her istekte modelin okuduğu bir prompt'tur.
- Açıklama, aracın ne yaptığını, ne zaman kullanılıp ne zaman kullanılmayacağını, parametrelerin anlamını ve kısıtları söylemelidir. Anthropic belgeleri (2026) en az 3-4 cümle önerir; OpenAI belgeleri (2026) stajyer testini, `enum` kullanmayı ve bir turda 20'den az fonksiyonu önerir.
- Döngü: istek, araç çağrısı, araç sonucu, yeniden istek ve son cevap. Her çağrı kimliğiyle eşleşen bir sonuçla cevaplanır, hatalı olsa bile.
- OpenAI Responses API'de çağrılar `function_call` öğeleridir ve argümanlar JSON metnidir; sonuç `function_call_output` ile `call_id` üzerinden verilir. Anthropic Messages API'de çağrılar `tool_use` bloklarıdır ve argümanlar nesnedir; sonuç bir `user` mesajında `tool_result` ile `tool_use_id` üzerinden verilir.
- Model tek turda paralel çağrılar yapabilir; her cevapta birden fazla çağrı olabileceğini varsayın.
- Modelin seçtiği her eylemi izin listesi, şema ve iş kurallarıyla denetleyin, geri alınamaz işlemlerde onay isteyin, araçları en az yetkiyle çalıştırın ve araç sonuçlarını güvenilmez veri sayın.
:::

## Kaynaklar

- [OpenAI API belgeleri: Function calling](https://developers.openai.com/api/docs/guides/function-calling)
- [Anthropic belgeleri: Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)
- [Anthropic belgeleri: Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)
- [Anthropic belgeleri: Parallel tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use)
