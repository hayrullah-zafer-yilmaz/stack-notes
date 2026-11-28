---
title: JSON prompt'u (JSON Prompting)
description: Prompt ile JSON çıktısı istemenin pratiği, iyi bir JSON talimatının parçaları, örnek nesneyi ensure_ascii=False ile prompt'a koymak, modellerin tipik JSON hataları, Python'da raw_decode ile JSON ayıklamak ve onun tuzakları, sorun listesiyle mesaj tabanlı onarım ve yeniden deneme döngüsü, eski prefill yöntemi ve API düzeyindeki yapılandırılmış çıktıya geçme zamanı.
---

# JSON prompt'u (JSON Prompting)

Bir programın modelden birden fazla alan, iç içe kayıtlar ya da listeler alması gerektiğinde akla gelen ilk biçim JSON'dur. JSON prompt'u (**JSON prompting**), modelden prompt'taki talimatlarla JSON istemek, gelen metinden JSON'u güvenle ayıklamak, doğrulamak ve hatalıysa modelden düzeltmesini istemektir. Bu sayfa işin prompt ve kod tarafını anlatır. JSON modunun ve kısıtlı kod çözmenin üretim sırasında ne yaptığı [JSON modu](../10-large-language-models/json-mode) ve [Kısıtlı kod çözme](../10-large-language-models/constrained-decoding) konularında anlatılıyor.

::: info Bu konuda
- İyi bir JSON talimatının parçaları
- Örnek nesneyi prompt'a koymak ve `ensure_ascii`
- Modellerin JSON'u bozduğu tipik yollar
- Python'da `raw_decode` ile metinden JSON ayıklamak
- Ayıklamanın tuzakları: yarım kalan JSON ve iç nesneler
- Sorun listesiyle mesaj tabanlı onarım ve yeniden deneme
- Eski "prefill" yöntemi ve bugünkü karşılıkları
- API düzeyindeki yapılandırılmış çıktıya ne zaman geçmeli?
:::

## İyi bir JSON talimatı

"Cevabı JSON olarak ver" demek, modelin hangi alanları, hangi tiplerle ve hangi değerlerle yazacağını tahmine bırakır. İyi bir JSON talimatı şunları söyler:

```text
Müşteri talebini sınıflandır.

Cevap olarak yalnızca tek bir JSON nesnesi yaz. Nesneden önce ya da sonra hiçbir şey yazma, kod bloğu kullanma.

Alanlar:
- "ekip": "iade", "fatura", "teknik" ya da "diger" metinlerinden biri.
- "oncelik": 1, 2 ya da 3 tam sayısı. 3 en aciliyet gerektiren durumdur.
- "siparis_no": Talepte geçen sipariş numarası metni. Talepte yoksa null.

Örnek:
{"ekip": "iade", "oncelik": 2, "siparis_no": "TR-1042"}

Talep:
"""
Faturam iki kez kesilmiş, acil düzeltilmesi lazım.
"""
```

Talimatın her parçasının bir işi var:

1. **"Yalnızca tek bir JSON nesnesi"** cevabın dışını kapatır. "Önce ya da sonra hiçbir şey yazma, kod bloğu kullanma" cümlesi, aşağıda göreceğimiz en sık iki hatayı adıyla yasaklar.
2. **Alan listesi** her alanın adını, tipini ve izinli değerlerini verir. Tip, sözle yazılsa bile modelin `"oncelik": "yüksek"` gibi bir metin yazma olasılığını azaltır.
3. **`null` seçeneği**, bilgi yoksa ne yapılacağını söyler. Bu satır olmadan model bir sipariş numarası uydurabilir.
4. **Örnek nesne** biçimin somut halidir. Örnekteki değerlerin gerçek girdiyle ilgisiz olması iyidir; model örnekteki değerleri kopyalamaya yatkındır.
5. **Talep** üç tırnakla ayrılmıştır, böylece talepteki metin talimatla karışmaz. Ayraçlar [Prompt ayraçları](./prompt-delimiters) konusunda anlatılıyor.

Alan adlarını ASCII harflerle ve `snake_case` biçiminde seçmek, kodunuzda bu adları kullanmayı kolaylaştırır. Alan sayısı arttığında listeyi elle yazmak yerine bir şemadan üretmek daha güvenilirdir; bu [Şema tabanlı prompt](./schema-based-prompting) konusunda.

::: tip Akılda tutun
İyi bir JSON talimatı alanları, tipleri, izinli değerleri ve eksik bilgi durumunu sayar, cevabın dışını kapatır ve bir örnek nesne gösterir.
:::

## Örnek nesneyi prompt'a koymak

Örnek nesneyi prompt'a elle yazmak yerine koddaki bir sözlükten üretmek, örnek ile kodun beklentisinin ayrışmasını önler. Ama Python'un `json.dumps` fonksiyonunun varsayılan davranışı Türkçe metinler için bir sürpriz barındırır:

```python
import json

ornek = {"musteri": "Ayşe Yılmaz", "sehir": "İzmir", "urunler": ["kalem", "defter"], "tutar": None}

print(json.dumps(ornek))
print(json.dumps(ornek, ensure_ascii=False))
print(json.dumps(ornek, ensure_ascii=False, indent=2))
```

```text
{"musteri": "Ay\u015fe Y\u0131lmaz", "sehir": "\u0130zmir", "urunler": ["kalem", "defter"], "tutar": null}
{"musteri": "Ayşe Yılmaz", "sehir": "İzmir", "urunler": ["kalem", "defter"], "tutar": null}
{
  "musteri": "Ayşe Yılmaz",
  "sehir": "İzmir",
  "urunler": [
    "kalem",
    "defter"
  ],
  "tutar": null
}
```

Varsayılan olarak `json.dumps` ASCII dışındaki her karakteri `\u015f` gibi bir kaçış dizisine çevirir. Bu hala geçerli JSON'dur ve `json.loads` onu doğru okur. Ama prompt'a konduğunda iki sorun yaratır. Birincisi, `\u015f` tek bir "ş" harfinden çok daha fazla token tutar. İkincisi, model örneği taklit ederek kendi cevabında da kaçış dizileri yazmaya başlayabilir; bu da insanların okuyacağı alanlarda istenmeyen bir sonuçtur. `ensure_ascii=False` karakterleri olduğu gibi bırakır.

`indent=2` nesneyi satırlara böler. İnsan için okunur ama daha fazla token tutar ve modele "girintili yaz" sinyali verebilir. Kısa nesnelerde tek satır, uzun ve iç içe nesnelerde girintili bir örnek iyi bir dengedir. Python'daki `None` değerinin JSON'da `null` olarak yazıldığına da dikkat edin.

::: warning Örnek nesnedeki değerler kopyalanabilir
Örnek nesneye `"siparis_no": "TR-1042"` yazdıysanız ve girdide sipariş numarası yoksa, model örnekteki numarayı cevaba taşıyabilir. Örnek değerleri gerçek verilere benzemeyecek biçimde seçin ve bir alanın `null` olduğu bir örnek de gösterin.
:::

## Modeller JSON'u nasıl bozar?

Prompt ile istenen JSON'da en sık görülen hatalar şunlardır. Bunların `json.loads` ile nasıl hata verdiği [JSON modu](../10-large-language-models/json-mode) konusunda gösteriliyor.

| Hata | Örnek | Neden olur? |
| --- | --- | --- |
| Önde ya da arkada açıklama | `Tabii! İşte sonuç: {...}` | Sohbet modelleri cevaba bir giriş cümlesiyle başlamaya alışkındır. |
| Kod bloğu | Üç ters tırnak ve `json`, sonra nesne | Sohbet arayüzleri kodu bu biçimde gösterir. |
| Tek tırnak | `{'ekip': 'iade'}` | Python sözlüğü yazımı eğitim verisinde çok sıktır. |
| Sondaki virgül | `{"ekip": "iade",}` | JavaScript ve Python buna izin verir, JSON vermez. |
| Python değerleri | `True`, `None` | JSON'da `true`, `null` yazılır. |
| Yarım kalan nesne | `{"ekip": "ia` | Çıktı token sınırına takılmıştır. |
| İzinsiz değer | `"ekip": "İade"` | Geçerli JSON, ama kurala aykırı. |

İlk iki satır, JSON'un kendisi bozuk olmadığı halde `json.loads`'u başarısız kılar: JSON oradadır, ama etrafında başka metin vardır. Bu tür cevapları kurtarmak güvenlidir, çünkü JSON'un içeriğine dokunmazsınız. Sonraki üç satır ise JSON sözdiziminin kendisinin bozuk olduğu durumlardır. Bunları kodla "onarmak" risklidir, bunu aşağıda tartışacağız. Son satır ise ayrıştırmadan değil, doğrulamadan geçemez.

## Metinden JSON ayıklamak

Python'un `json` modülündeki `JSONDecoder.raw_decode` metodu, verilen konumdan başlayarak **bir** JSON değeri okur ve değerin bittiği konumu döndürür. `json.loads`'tan farkı, değerden sonra gelen metne aldırmamasıdır. Bu, açıklamalarla çevrili bir JSON'u ayıklamak için tam aradığımız şeydir.

<PeJsonExtractDiagram />

Aşağıdaki fonksiyon önce bir Markdown kod bloğu arar ve varsa yalnızca bloğun içini alır. Sonra metindeki her `{` ya da `[` karakterinden `raw_decode`'u dener ve beklenen tipte ilk değeri döndürür:

```python
import json
import re

cozucu = json.JSONDecoder()
kod_blogu = re.compile(r"```(?:json)?\s*\n(.*?)\n\s*```", re.DOTALL)


def json_ayikla(metin, tip=dict):
    blok = kod_blogu.search(metin)
    if blok:
        metin = blok.group(1)
    for i, karakter in enumerate(metin):
        if karakter not in "{[":
            continue
        try:
            deger, son = cozucu.raw_decode(metin, i)
        except json.JSONDecodeError:
            continue
        if not isinstance(deger, tip):
            continue
        return deger, metin[son:].strip()
    raise ValueError("metinde ayrıştırılabilir JSON bulunamadı")


ornekler = [
    '{"ekip": "iade", "oncelik": 2}',
    'Tabii! İşte sonuç: {"ekip": "iade", "oncelik": 2} Başka bir şey ister misiniz?',
    '```json\n{"ekip": "fatura", "oncelik": 1}\n```',
    'Not: [önemli] alanlara dikkat ettim. {"ekip": "teknik", "oncelik": 3}',
    "{'ekip': 'iade', 'oncelik': 2}",
    '{"ekip": "iade", "oncelik": 2,}',
    'Puanlar [1, 2] idi. {"ekip": "iade", "oncelik": 1}',
]
for metin in ornekler:
    try:
        deger, artan = json_ayikla(metin)
        print("✓", deger, "| artan:", repr(artan))
    except ValueError as hata:
        print("✗", hata)
```

```text
✓ {'ekip': 'iade', 'oncelik': 2} | artan: ''
✓ {'ekip': 'iade', 'oncelik': 2} | artan: 'Başka bir şey ister misiniz?'
✓ {'ekip': 'fatura', 'oncelik': 1} | artan: ''
✓ {'ekip': 'teknik', 'oncelik': 3} | artan: ''
✗ metinde ayrıştırılabilir JSON bulunamadı
✗ metinde ayrıştırılabilir JSON bulunamadı
✓ {'ekip': 'iade', 'oncelik': 1} | artan: ''
```

Satırları sırayla okuyalım:

1. Temiz bir JSON doğrudan ayrıştırıldı ve artan metin boş kaldı.
2. Açıklamalarla çevrili JSON'da fonksiyon "Tabii! İşte sonuç:" kısmını atladı, ilk `{`'dan okumaya başladı ve nesne bittiğinde durdu. Sondaki soru `artan` olarak döndü. Artan metni kaydetmek işe yarar: boş değilse model talimata tam uymamıştır ve bu, prompt'u iyileştirmek için bir işarettir.
3. Kod bloğu düzenli ifadeyle yakalandı ve yalnızca içi ayrıştırıldı. `re.DOTALL` bayrağı `.` işaretinin satır sonlarına da uymasını sağlar; `.*?` ise mümkün olan en kısa eşleşmeyi alır.
4. "[önemli]" köşeli parantezle başladığı için fonksiyon önce orayı denedi. `önemli` geçerli bir JSON değeri olmadığından `raw_decode` hata verdi ve döngü bir sonraki adaya geçti.
5. ve 6. Tek tırnaklı ve sonunda virgül olan nesneler reddedildi. Fonksiyon sözdizimini onarmaya çalışmaz.
7. Son örnekte `[1, 2]` geçerli bir JSON dizisidir. Ama biz bir nesne bekliyorduk; `tip=dict` argümanı bu diziyi atlattı ve fonksiyon asıl nesneyi buldu. Bu denetim olmasaydı fonksiyon `[1, 2]` döndürürdü.

::: warning Yarım kalan JSON içindeki nesneyi döndürebilir
Bu fonksiyon bütün adayları denediği için tehlikeli bir durumda yanlış bir parça bulabilir. Token sınırına takılıp yarım kalmış `{"siparis": {"no": "TR-1042", "adet": 1}, "ekip": "ia` metnini verdiğinizde, dış nesne kapanmadığı için ayrıştırılamaz, ama içteki `{"no": "TR-1042", "adet": 1}` geçerli bir nesnedir ve fonksiyon onu döndürür. Ayıklayıcının bulduğu şey her zaman beklediğiniz nesne değildir. Bu yüzden ayıklamanın ardından mutlaka doğrulama gelmelidir: içteki nesnede `ekip` alanı olmadığı için doğrulama onu reddeder. API'nin döndürdüğü durma nedenini de ayrıca kontrol edin.
:::

::: danger Modelin çıktısını eval ile okumayın
Tek tırnaklı cevapları "kurtarmak" için Python'un `eval` fonksiyonunu kullanmak, modelin yazdığı her şeyi kod olarak çalıştırmak demektir. Model, işlediği metindeki gizli bir talimat yüzünden JSON yerine bir komut yazabilir. Modelin çıktısını hiçbir zaman `eval` ya da `exec` ile işlemeyin. Yalnızca `json.loads` gibi veri okuyan fonksiyonlar kullanın.
:::

## Onarmak mı, yeniden istemek mi?

Sözdizimi bozuk JSON için iki yol vardır: kodla onarmak ya da modelden yeniden istemek.

Kodla onarmak, örneğin sondaki virgülleri bir düzenli ifadeyle silmek, ilk bakışta ucuzdur. Ama düzenli ifade, virgülün bir metnin içinde mi yoksa JSON yapısında mı olduğunu bilmez: `{"not": "a,}"}` içindeki `,}` bir metnin parçasıdır ve silinmemelidir. Tek tırnakları çift tırnağa çevirmek, `"Ayşe'nin siparişi"` gibi kesme işareti içeren metinleri bozar. Bu tür onarımlar çoğu zaman çalışır, ama çalışmadıklarında sessizce yanlış veri üretirler.

Daha güvenli yol, onarımı modele bırakmaktır. Hatalı cevabı ve neyin yanlış olduğunu konuşmaya ekleyip modelden düzeltilmiş JSON'u istersiniz. Bu yöntemde kodunuz yalnızca iki şey yapar: ayıklamak ve doğrulamak. İçeriği değiştirmez.

<PeJsonRepairLoopDiagram />

Aşağıdaki örnekte gerçek bir model yerine, sırayla üç hazır cevap döndüren sahte bir fonksiyon kullanıyoruz. Cevaplar, döngünün farklı hatalara nasıl tepki verdiğini göstermek için elle yazıldı. `json_ayikla` yukarıdaki gibi tanımlıdır. Mesajlar, sohbet API'lerinin kullandığı `role` ve `content` alanlı sözlükler olarak tutuluyor:

```python
EKIPLER = {"iade", "fatura", "teknik", "diger"}


def dogrula(veri):
    sorunlar = []
    if veri.get("ekip") not in EKIPLER:
        sorunlar.append(f"ekip {veri.get('ekip')!r} olamaz, şunlardan biri olmalı: {sorted(EKIPLER)}")
    oncelik = veri.get("oncelik")
    if isinstance(oncelik, bool) or not isinstance(oncelik, int) or not 1 <= oncelik <= 3:
        sorunlar.append(f"oncelik {oncelik!r} olamaz, 1 ile 3 arasında bir tam sayı olmalı")
    for fazla in sorted(set(veri) - {"ekip", "oncelik"}):
        sorunlar.append(f"{fazla} alanı istenmedi, sil")
    return sorunlar


SAHTE_CEVAPLAR = [
    "Tabii! Talebi inceledim: {'ekip': 'iade', 'oncelik': 2}",
    '```json\n{"ekip": "İade", "oncelik": "yüksek", "not": "acil"}\n```',
    '{"ekip": "iade", "oncelik": 3}',
]


def sahte_model(mesajlar):
    onceki_cevaplar = sum(1 for m in mesajlar if m["role"] == "assistant")
    return SAHTE_CEVAPLAR[onceki_cevaplar]


def json_iste(mesajlar, en_fazla=3):
    mesajlar = list(mesajlar)
    for deneme in range(1, en_fazla + 1):
        cevap = sahte_model(mesajlar)
        try:
            veri, _ = json_ayikla(cevap)
            sorunlar = dogrula(veri)
        except ValueError as hata:
            sorunlar = [f"{hata}; anahtarlar ve metinler çift tırnakla yazılmalı"]
        if not sorunlar:
            print(f"{deneme}. deneme: geçerli")
            return veri, mesajlar
        print(f"{deneme}. deneme: {len(sorunlar)} sorun")
        mesajlar.append({"role": "assistant", "content": cevap})
        mesajlar.append({"role": "user", "content": (
            "Cevabın kurallara uymadı:\n- " + "\n- ".join(sorunlar)
            + "\nYalnızca düzeltilmiş JSON nesnesini yaz."
        )})
    raise ValueError(f"{en_fazla} denemede geçerli JSON alınamadı")


ilk = [
    {"role": "system", "content": "Destek taleplerini sınıflandır. Yalnızca JSON nesnesi yaz."},
    {"role": "user", "content": "Siparişim ezik geldi, iade istiyorum. Bugün dönün lütfen."},
]
veri, gecmis = json_iste(ilk)
print(veri)
print(len(gecmis), "mesaj")
print(gecmis[-1]["content"])
```

```text
1. deneme: 1 sorun
2. deneme: 3 sorun
3. deneme: geçerli
{'ekip': 'iade', 'oncelik': 3}
6 mesaj
Cevabın kurallara uymadı:
- ekip 'İade' olamaz, şunlardan biri olmalı: ['diger', 'fatura', 'iade', 'teknik']
- oncelik 'yüksek' olamaz, 1 ile 3 arasında bir tam sayı olmalı
- not alanı istenmedi, sil
Yalnızca düzeltilmiş JSON nesnesini yaz.
```

Döngüde neler olduğuna bakalım:

1. **İlk cevap** tek tırnaklıydı. `json_ayikla` hiçbir aday bulamadı ve `ValueError` verdi. Döngü bu hatayı yakalayıp tek maddelik bir sorun listesine çevirdi ve tırnak kuralını hatırlatan bir not ekledi.
2. **İkinci cevap** kod bloğu içindeydi. Ayıklayıcı bloğun içini aldı ve JSON'u okudu, ama doğrulama üç sorun buldu: büyük harfli ekip adı, metin olarak yazılmış öncelik ve istenmemiş bir `not` alanı.
3. **Üçüncü cevap** iki kapıdan da geçti.

Her başarısız denemede iki mesaj eklendi: modelin kendi hatalı cevabı (`assistant`) ve sorun listesi (`user`). Bu yüzden konuşma 2 mesajdan 6 mesaja çıktı. Hatalı cevabı konuşmaya geri koymak önemlidir: model neyi yanlış yazdığını kendi metninde görür ve yalnızca listede sayılan noktaları düzeltir. Mesaj rollerinin anlamı [Asistan mesajları](./assistant-messages) konusunda anlatılıyor. Aynı geri bildirim fikrinin uzunluk ve üslup kısıtlarına uygulanışı [Prompt kısıtları](./prompt-constraints) konusunda.

`sahte_model` konuşmadaki asistan mesajlarını sayarak hangi hazır cevabı vereceğine karar veriyor. Gerçek bir modelde bu fonksiyonun yerine API çağrısı gelir; döngünün geri kalanı değişmez.

::: warning Aynı prompt'u aynen tekrarlamak işe yaramaz
Hata mesajı eklemeden aynı prompt'u yeniden göndermek, özellikle düşük [sıcaklıkta](../10-large-language-models/temperature), büyük olasılıkla aynı hatayı geri getirir. Sorun listesi prompt'u değiştirir ve modele neyi düzelteceğini söyler. "Hatalı, tekrar dene" gibi genel bir mesaj yerine `dogrula`'nın ürettiği gibi somut maddeler yazın.
:::

::: warning Her deneme para ve zamandır
Her yeniden deneme, büyüyen konuşmanın tamamını yeniden gönderir. Üçüncü denemede model, ilk prompt'un üç katına yakın token okur. Deneme sınırını küçük tutun (2 ya da 3 iyi bir başlangıçtır) ve sınır dolduğunda sessizce yanlış bir değer döndürmek yerine hata verin. Kaç denemede başarı geldiğini kaydedin; ortalama sayı yükseliyorsa prompt'u ya da yöntemi değiştirmenin zamanı gelmiştir.
:::

::: tip Akılda tutun
Kodunuz JSON'un etrafını temizleyebilir, ama içeriğini onarmamalıdır. Sözdizimi ya da kural hatası olan cevapları, hatalı cevap ve somut bir sorun listesiyle modele geri gönderin.
:::

## Eski "prefill" yöntemi

Bazı API'ler, asistan mesajının başını sizin yazmanıza izin veriyordu. Bu yönteme cevabı önceden doldurma (**prefill**) denir. JSON için asistan mesajını `{` ile başlatırsanız, model cevaba bir giriş cümlesiyle başlayamaz ve doğrudan nesnenin devamını yazar.

Anthropic belgeleri (2026), Anthropic'in 4.6 sürümlü Claude modelleriyle birlikte son asistan mesajını önceden doldurmanın artık desteklenmediğini, bu tür isteklerin 400 hatasıyla döndüğünü söyler. Eski modeller yöntemi desteklemeye devam eder. Belgelerin biçim kontrolü için önerdiği karşılıklar şunlardır: şemaya bağlı yapılandırılmış çıktı özelliğini kullanmak, modelden biçime uymasını açıkça istemek ve bunu yeniden denemeyle desteklemek, sınıflandırma işlerinde ise izinli etiketleri `enum` alanında tutan bir araç ya da yapılandırılmış çıktı kullanmak. Giriş cümlelerini engellemek için de sistem prompt'unda açık bir talimat vermek ve arada kaçan girişleri sonradan temizlemek önerilir.

Bu değişiklik, bu sayfadaki yaklaşımın neden kalıcı olduğunu da gösterir: bir sağlayıcıya özgü hileler zamanla kalkabilir, ama ayıklama, doğrulama ve sorun listesiyle yeniden deneme her modelde çalışır.

## API düzeyindeki yapılandırılmış çıktıya ne zaman geçmeli?

Büyük API sağlayıcıları, çıktıyı üretim sırasında bir JSON şemasına uyduran özellikler sunuyor. OpenAI'nin Structured Outputs özelliği bunlardan biridir; belgeleri (2026) bu özelliğin `json_schema` yanıt biçimiyle `gpt-4o-mini`, `gpt-4o-2024-08-06` ve sonraki modellerde desteklendiğini söyler. Mekanizma ve sağlayıcıların güncel parametreleri [Yapılandırılmış çıktı](../10-large-language-models/structured-output) konusunda anlatılıyor.

Prompt ile JSON istemekten bu özelliğe geçmenin işaretleri şunlardır:

- **Yeniden deneme oranı yüksek:** Cevapların kayda değer bir kısmı ilk denemede geçemiyorsa, her başarısızlığın maliyetini ödüyorsunuzdur.
- **Şema karmaşık:** Çok sayıda alan, iç içe nesneler ve listeler, prompt'taki sözlü tarifle tutarlı biçimde anlatılamaz.
- **Hata pahalı:** Çıktı doğrudan bir veritabanına ya da bir işleme gidiyorsa.

Prompt ile JSON istemenin hala doğru seçim olduğu durumlar da vardır: kullandığınız model ya da çalıştırıcı şemaya bağlı çıktıyı desteklemiyorsa, şemanız sağlayıcının desteklediği alt kümenin dışındaysa, ya da birkaç alanlık basit bir çıktı için ek bir yapı kurmak istemiyorsanız.

Hangi yolu seçerseniz seçin, ayıklama ve doğrulama kodunuz yerinde kalmalıdır. Şemaya bağlı çıktı biçimi garanti eder, ama reddetme ve kesilme durumlarında cevap yine şemaya uymayabilir ve içeriğin doğru olduğunu hiçbir yöntem garanti etmez.

::: tip Akılda tutun
Prompt ile JSON istemek her modelde çalışır ama garanti vermez. Yeniden deneme oranı yükseldiğinde ya da hata pahalı olduğunda API'nin şemaya bağlı çıktısına geçin; doğrulama kodunu ise hiçbir zaman kaldırmayın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| JSON prompt'u | JSON prompting | Modelden prompt'taki talimatlarla JSON istemek, ayıklamak, doğrulamak ve onarmak. |
| Ayıklama | Extraction | Cevap metninin içinden JSON değerini bulup çıkarmak. |
| Doğrulama | Validation | Verinin beklenen alanlara, tiplere ve değerlere uyup uymadığını denetlemek. |
| Onarım | Repair | Hatalı çıktıyı düzeltmek; burada, sorun listesiyle modelden yeniden istemek. |
| Kaçış dizisi | Escape sequence | Bir karakteri `\u015f` gibi başka karakterlerle temsil eden yazım. |
| Önceden doldurma | Prefill | Asistan mesajının başını geliştiricinin yazıp modelin devam ettirmesi. |
| Yapılandırılmış çıktı | Structured output | Çıktının bir şemaya uyan JSON olarak alınması; API düzeyinde üretim sırasında zorlanabilir. |

## Özet

::: tip Özet
- İyi bir JSON talimatı alanları, tipleri, izinli değerleri ve `null` durumunu sayar, cevabın dışını kapatır ve bir örnek nesne gösterir.
- Örnek nesneyi `json.dumps(..., ensure_ascii=False)` ile üretin. Aksi halde Türkçe harfler `\u015f` gibi kaçış dizilerine dönüşür.
- En sık hatalar önde ya da arkada açıklama ve kod bloğudur. Bunları ayıklamak güvenlidir; sözdizimini kodla onarmak değildir.
- `JSONDecoder.raw_decode` metnin içinden bir JSON değeri okur. Beklenen tipi denetleyin ve ayıklamanın ardından her zaman doğrulayın; yarım kalmış bir JSON'un içindeki nesne yanlışlıkla bulunabilir.
- Onarımı modele bırakın: hatalı cevabı ve somut sorun listesini konuşmaya ekleyip yeniden isteyin, deneme sayısını sınırlayın.
- Anthropic belgelerine (2026) göre Claude 4.6 modellerinden itibaren son asistan mesajını önceden doldurma desteklenmiyor; yerine yapılandırılmış çıktı ve açık talimatlar öneriliyor.
- Yeniden deneme oranı yüksekse ya da hata pahalıysa API'nin şemaya bağlı çıktısına geçin.
:::

## Kaynaklar

- [Python belgeleri: json modülü (JSONDecoder.raw_decode, ensure_ascii)](https://docs.python.org/3/library/json.html)
- [Anthropic belgeleri: Prompting best practices (prefill'den geçiş)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [OpenAI API belgeleri: Structured model outputs](https://developers.openai.com/api/docs/guides/structured-outputs)
