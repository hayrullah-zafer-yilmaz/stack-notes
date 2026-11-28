---
title: Tek örnekle öğrenme (One-Shot Learning)
description: Tek örnekli prompt'un tanımı ve GPT-3'teki yeri, terimin bilgisayarlı görüdeki eski anlamı, tek bir örneğin biçim ve kuralları nasıl dolaylı öğrettiği, fatura metninden JSON çıkarma örneği, Python'da tek örnekli prompt oluşturucu ve cevap denetleyici, aşırı kopyalama ve tek etiket yanlılığı gibi tuzaklar.
---

# Tek örnekle öğrenme (One-Shot Learning)

Bazen modele bir işi anlatmanın en kısa yolu, bir kez yapıp göstermektir. Tek örnekle öğrenmede prompt'a talimatın yanında yalnızca bir çözülmüş örnek konur. Bu sayfada tek örneğin neleri dolaylı olarak öğrettiğini, özellikle çıktı biçimini göstermede neden bu kadar etkili olduğunu ve tek örnekle yetinmenin hangi tuzakları olduğunu göreceksiniz.

::: info Bu konuda
- Tek örnekli prompt nedir, GPT-3 makalesi onu neden ayrı bir ayar saydı?
- Terimin bilgisayarlı görüdeki eski anlamı
- Tek bir örneğin dolaylı olarak öğrettiği kurallar
- Fatura metninden JSON çıkarma: prompt ve Python ile cevap denetimi
- Aşırı kopyalama ve tek etiket yanlılığı
- Tek örnek ne zaman yeter, ne zaman yetmez?
:::

## Tek örnekli prompt nedir?

Bir dil modeline gönderdiğiniz metnin tamamına istem (**prompt**) denir. Model bu metni token adı verilen küçük parçalara bölerek okur ve devamını token token üretir. Türkçede token için "belirteç" karşılığı da kullanılır. Modelin ağırlıkları değişmeden, yalnızca prompt'taki örneklerden bir görevi çıkarmasına bağlam içi öğrenme denir. Bu kavramlar [Bağlam içi öğrenme](./in-context-learning) konusunda ayrıntılı anlatılır.

Tek örnekli (**one-shot**) prompt'ta görevin doğal dille yazılmış bir tanımı ve tek bir çözülmüş örnek bulunur. Ardından asıl girdi gelir. "Shot" burada "örnek" anlamındadır.

2020'de yayımlanan GPT-3 makalesi (Brown ve arkadaşları) tek örnekli ayarı, az örnekli ayarın yalnızca bir gösterime izin verilen hali olarak tanımladı. Yazarlar bu ayarı ayrıca incelemelerinin nedenini de açıkladı: tek örnekli ayar, bazı görevlerin insanlara anlatılma biçimine en çok benzeyen ayardır. Makaledeki örneğe göre, bir çevrimiçi iş platformunda insanlardan veri hazırlamaları istendiğinde görevin bir kez gösterilmesi yaygındır. Siz de yeni bir çalışma arkadaşınıza bir formu nasıl dolduracağını anlatırken, çoğu zaman doldurulmuş tek bir formu gösterirsiniz.

Makalede tek örnekli ayar, beklendiği gibi, örneksiz ile az örnekli ayarın arasında kaldı. En büyük GPT-3 modeli TriviaQA bilgi yarışması sorularında örneksiz ayarda %64,3, tek örnekli ayarda %68,0, az örnekli ayarda %71,2 doğruluğa ulaştı. Tek bir örnek, en büyük sıçramanın yarısından fazlasını sağladı.

::: tip Akılda tutun
Tek örnekli prompt = görev tanımı + bir çözülmüş örnek + asıl girdi. İnsanlara bir iş anlatırken "bir kez yapıp göstermek" neyse, model için de odur.
:::

## Terimin eski anlamı: bilgisayarlı görü

"One-shot learning" terimi LLM'lerden önce bilgisayarlı görüde kullanılıyordu ve orada başka bir şeyi anlatıyordu. Amaç, bir nesne sınıfını (örneğin yeni bir hayvan türünü) yalnızca bir ya da birkaç fotoğraftan tanımayı öğrenmekti. İnsanlar bunu kolayca yapar: bir çocuğa bir kez zürafa gösterirseniz, sonraki zürafaları da tanır.

Wikipedia'daki özete göre bu alandaki ilk çalışmalardan biri Miller, Matsakis ve Viola'nın 2000 tarihli makalesidir. En bilinen çalışmalardan biri ise Fei-Fei Li, Rob Fergus ve Pietro Perona'nın 2006'da yayımladığı Bayesçi yöntemdir. Bu yöntem, daha önce öğrenilmiş sınıflardan gelen bilgiyi yeni bir sınıfı tek örnekle öğrenmek için kullanır.

İki anlam arasındaki fark önemlidir:

| | Bilgisayarlı görüde tek örnekle öğrenme | LLM'lerde tek örnekli prompt |
| --- | --- | --- |
| Ne öğrenilir? | Yeni bir nesne sınıfı | O anki istekte yapılacak görev |
| Model değişir mi? | Evet, yeni sınıf için bir model kurulur ya da güncellenir | Hayır, ağırlıklar aynı kalır |
| Kalıcı mı? | Evet | Hayır, istek bitince unutulur |

Her iki anlamda da ortak fikir aynıdır: önceden edinilmiş geniş bilgi, yeni bir şeyi çok az örnekle kavramayı mümkün kılar. LLM'lerde bu geniş bilgi ön eğitimden gelir. Ön eğitim [Ön eğitim](./pretraining) konusunda anlatılır.

## Tek örnek neyi öğretir?

Tek örnekli prompt'un en güçlü olduğu yer, çıktının biçimini göstermektir. Bunu bir fatura örneğiyle görelim. Muhasebe ekibiniz farklı tedarikçilerden gelen fatura metinlerinden dört bilgiyi çıkarmak istiyor: fatura numarası, tarih, satıcı ve toplam tutar. Sonuç, bir programın okuyabileceği JSON biçiminde olmalı. JSON, verileri `"anahtar": değer` çiftleri olarak yazan, programların kolayca okuyabildiği bir metin biçimidir.

```text
Fatura metninden alanları çıkar ve yalnızca JSON yaz.
Metinde olmayan bir alan için null yaz.

Fatura:
Fatura No: TR-2024-00871
Tarih: 14.03.2024
Satıcı: Ege Kırtasiye Ltd. Şti.
Toplam (KDV dahil): 1.249,90 TL
JSON:
{"fatura_no": "TR-2024-00871", "tarih": "2024-03-14", "satici": "Ege Kırtasiye Ltd. Şti.", "toplam": 1249.9, "para_birimi": "TRY"}

Fatura:
FATURA NO: 2025/A-1182
Düzenleme tarihi: 2 Ocak 2025
Satıcı: Karadeniz Elektronik A.Ş.
Genel Toplam: 18.400,00 TL
JSON:
```

Talimat yalnızca iki cümle. Ama tek örnek, talimatta yazmayan birçok kuralı da gösteriyor:

<LlmOneShotFormatDiagram />

- **Alan adları:** Çıktıda tam olarak beş anahtar var ve hepsi küçük harfle, Türkçe karakter kullanılmadan yazılmış (`satici`, `para_birimi`).
- **Tarih biçimi:** `14.03.2024` metni `2024-03-14` olarak, yani yıl-ay-gün sırasındaki ISO 8601 biçiminde yazılmış.
- **Sayı biçimi:** Türkçede binlik ayraç nokta, ondalık ayraç virgüldür. `1.249,90` metni, programların anladığı `1249.9` sayısına çevrilmiş ve tırnak içine alınmamış.
- **Para birimi:** Metindeki "TL", uluslararası para birimi kodu olan "TRY" olarak yazılmış. Metinde para birimi için ayrı bir satır yok; model bunu toplam satırından çıkarmalı.
- **Cevap yalnızca JSON:** Örnekte JSON'dan önce ya da sonra açıklama yok.

Yeni faturada başlıklar farklı ("FATURA NO" büyük harfle, "Düzenleme tarihi", "Genel Toplam") ve tarih ay adıyla yazılmış. İyi bir model bu farklılıkları tanır ve `{"fatura_no": "2025/A-1182", "tarih": "2025-01-02", "satici": "Karadeniz Elektronik A.Ş.", "toplam": 18400.0, "para_birimi": "TRY"}` gibi bir cevap verir. Bunu yaparken örnekten biçimi, ön eğitimden ise "Ocak'ın birinci ay olduğu" ve "Genel Toplam'ın toplam tutar demek olduğu" gibi bilgileri kullanır.

Aynı kuralları talimatta tek tek yazmak da mümkündü. Ama beş kuralı açıkça yazmak hem uzun sürer hem de birini unutma riski taşır. Örnek, hepsini aynı anda ve somut olarak gösterir.

::: tip Akılda tutun
Tek bir örnek, çıktının biçimine dair onlarca küçük kuralı aynı anda gösterir. Biçimin önemli olduğu işlerde tek örnek çoğu zaman uzun bir talimattan daha etkilidir.
:::

## Python ile tek örnekli prompt ve cevap denetimi

Aşağıdaki kod yukarıdaki prompt'u standart kütüphaneyle üretir. Örnek çıktıyı elle bir metin olarak yazmak yerine bir Python sözlüğü olarak tutar ve `json.dumps` ile JSON metnine çevirir. Böylece örnekteki JSON'un geçerli olduğundan emin olursunuz.

```python
import json

ornek_fatura = """Fatura No: TR-2024-00871
Tarih: 14.03.2024
Satıcı: Ege Kırtasiye Ltd. Şti.
Toplam (KDV dahil): 1.249,90 TL"""

ornek_cikti = {
    "fatura_no": "TR-2024-00871",
    "tarih": "2024-03-14",
    "satici": "Ege Kırtasiye Ltd. Şti.",
    "toplam": 1249.90,
    "para_birimi": "TRY",
}


def tek_ornekli_prompt(yeni_fatura):
    return "\n".join([
        "Fatura metninden alanları çıkar ve yalnızca JSON yaz.",
        "Metinde olmayan bir alan için null yaz.",
        "",
        "Fatura:",
        ornek_fatura,
        "JSON:",
        json.dumps(ornek_cikti, ensure_ascii=False),
        "",
        "Fatura:",
        yeni_fatura,
        "JSON:",
    ])


yeni = """FATURA NO: 2025/A-1182
Düzenleme tarihi: 2 Ocak 2025
Satıcı: Karadeniz Elektronik A.Ş.
Genel Toplam: 18.400,00 TL"""

print(tek_ornekli_prompt(yeni))
```

Çıktı, yukarıdaki `text` bloğundaki prompt'un aynısıdır. İki ayrıntıya dikkat edin. `ensure_ascii=False`, Türkçe karakterlerin olduğu gibi yazılmasını sağlar. Bu parametre verilmeseydi "Kırtasiye" sözcüğü `K\u0131rtasiye` biçiminde, kaçış dizileriyle yazılırdı. Model iki biçimi de okuyabilir, ama örnekte kaçış dizisi görürse cevabında da aynısını yapabilir. İkinci ayrıntı: sözlükte `1249.90` yazdığımız halde JSON'da `1249.9` çıkar. Python sayıyı gereksiz sıfır olmadan yazar. Prompt'ta modele gösterdiğiniz biçim budur.

Model cevap verdiğinde, cevabın gerçekten beklediğiniz biçimde olup olmadığını denetlemeniz gerekir. Tek örnek biçimi çoğunlukla korur, ama garanti etmez. Aşağıdaki fonksiyon dört olası cevabı denetliyor. Cevaplar modelden gelmiyor; denetleyicinin nasıl çalıştığını göstermek için elle yazıldı.

````python
import json

beklenen_alanlar = {"fatura_no", "tarih", "satici", "toplam", "para_birimi"}


def cevabi_denetle(cevap):
    try:
        veri = json.loads(cevap)
    except json.JSONDecodeError as hata:
        return f"geçersiz JSON: {hata.msg}"
    eksik = beklenen_alanlar - veri.keys()
    fazla = veri.keys() - beklenen_alanlar
    if eksik or fazla:
        return f"alan hatası: eksik={sorted(eksik)}, fazla={sorted(fazla)}"
    if veri["toplam"] is not None and not isinstance(veri["toplam"], (int, float)):
        return "toplam sayı değil"
    return "uygun"


cevaplar = [
    '{"fatura_no": "2025/A-1182", "tarih": "2025-01-02", "satici": "Karadeniz Elektronik A.Ş.", "toplam": 18400.0, "para_birimi": "TRY"}',
    '{"fatura_no": "2025/A-1182", "tarih": "2025-01-02", "satici": "Karadeniz Elektronik A.Ş.", "toplam": "18.400,00", "para_birimi": "TRY"}',
    '{"fatura_no": "2025/A-1182", "tarih": "2025-01-02", "satici": "Karadeniz Elektronik A.Ş.", "genel_toplam": 18400.0, "para_birimi": "TRY"}',
    '```json\n{"fatura_no": "2025/A-1182"}\n```',
]

for cevap in cevaplar:
    print(cevabi_denetle(cevap))
````

```text
uygun
toplam sayı değil
alan hatası: eksik=['toplam'], fazla=['genel_toplam']
geçersiz JSON: Expecting value
```

`json.loads` metni bir Python sözlüğüne çevirmeye çalışır. Metin geçerli bir JSON değilse `json.JSONDecodeError` hatası verir; `hata.msg` bu hatanın kısa açıklamasıdır. `veri.keys()` sözlüğün anahtarlarını verir. Bir küme ile anahtarlar arasındaki `-` işlemi, birinde olup ötekinde olmayanları bulur.

Dört cevap, tek örnekli prompt'larda sık görülen dört durumu temsil ediyor:

1. **Uygun cevap.** Bütün alanlar doğru adla ve doğru türde.
2. **Sayı metin olarak kalmış.** Model `18.400,00` değerini faturadaki gibi kopyalamış ve tırnak içine almış. Örnek sayı dönüşümünü göstermişti, ama model bu kuralı bu kez uygulamamış.
3. **Alan adı değişmiş.** Yeni faturada "Genel Toplam" yazdığı için model anahtarı `genel_toplam` yapmış. Örnekteki anahtar adını değil, metindeki başlığı izlemiş.
4. **JSON bir kod bloğuna sarılmış.** Sohbet modelleri JSON'u çoğu zaman üç ters tırnakla açılan bir kod bloğunun içinde verir. Örnekte böyle bir sarma yoktu, ama modelin alışkanlığı baskın gelmiş. `json.loads` ilk karakterde takılır.

Denetleyici bu hataları yakalar. Sonra cevabı reddedebilir, modelden yeniden isteyebilir ya da basit durumları (kod bloğu işaretlerini silmek gibi) kendiniz düzeltebilirsiniz. Çıktının şemaya uymasını baştan garanti eden yöntemler [Yapılandırılmış çıktı](./structured-output) ve [JSON modu](./json-mode) konularında anlatılır.

::: tip Akılda tutun
Tek örnek biçimi gösterir ama garanti etmez. Modelin cevabını her zaman kodla denetleyin: geçerli JSON mu, alanlar tam mı, türler doğru mu?
:::

## Tek örneğin tuzakları

Tek bir örnek çok şey gösterdiği gibi, istemediğiniz şeyleri de gösterir. Model, örneğin hangi özelliğinin kural, hangisinin tesadüf olduğunu ayırt edemeyebilir.

::: warning Aşırı kopyalama
Model örnekteki tesadüfi ayrıntıları da kural sanabilir. Örnek faturada para birimi TL olduğu için model, dolar cinsinden bir faturada da `"para_birimi": "TRY"` yazabilir. Örnekteki satıcı adı uzunsa, kısa adları uzatmaya çalışabilir. Bu riski azaltmak için örneği tipik bir girdiden seçin ve kural olmayan şeyleri talimatta açıkça söyleyin: "Para birimini faturadaki simgeye ya da koda göre belirle."
:::

::: warning Örnekte görünmeyen durumlar
Tek örnekte bütün alanlar doluydu. Model, tarihi olmayan bir faturada ne yapacağını örnekten öğrenemez. Tarih uydurabilir, alanı atlayabilir ya da boş metin yazabilir. Yukarıdaki talimattaki "Metinde olmayan bir alan için null yaz." cümlesi bu yüzden orada. Tek örnekle çalışırken, örneğin göstermediği her durumu talimatta tek cümleyle karşılayın.
:::

::: warning Sınıflandırmada tek örnek, tek etiket demektir
Ürün yorumlarını Olumlu ve Olumsuz diye ayırıyorsanız, tek örnek yalnızca bir etiketi gösterebilir. Prompt'taki tek örnek "Olumlu" ise model "Olumlu" demeye yatkın hale gelebilir. Az örnekli prompt'lardaki çoğunluk etiketi ve yakınlık yanlılıklarının en uç hali budur. Bu yanlılıklar [Az örnekle öğrenme](./few-shot-learning) konusunda anlatılır. Sınıflandırma için ya her etiketten en az bir örnek koyun ya da örneksiz bir talimatla etiketleri açıkça sayın.
:::

::: danger Faturalar ve müşteri belgeleri hassas veri içerir
Gerçek bir faturayı örnek olarak kullanırsanız, içindeki vergi numarası, adres ve tutar her istekte modeli çalıştıran sağlayıcıya gönderilir. İşlediğiniz faturaların kendisi de aynı yoldan gider. Örnek olarak uydurma bir fatura kullanın. Gerçek belgeleri bir dış API'ye göndermeden önce bunun kurumunuzun veri politikasına ve ilgili mevzuata uygun olduğundan emin olun.
:::

## Tek örnek ne zaman yeter?

| Durum | Tek örnek yeter mi? | Neden |
| --- | --- | --- |
| Görev açık, yalnızca çıktının biçimi özel | Genellikle evet | Örnek, biçimi en kısa yoldan gösterir. |
| Girdiler birbirine benziyor (aynı şablondan faturalar) | Genellikle evet | Örnekteki kalıp yeni girdilere doğrudan uyar. |
| Girdiler çok çeşitli (farklı düzende faturalar, eksik alanlar) | Çoğu zaman hayır | Tek örnek, çeşitliliğin yalnızca bir halini gösterir. Az örnekli prompt'a geçin. |
| Birden çok etiketli sınıflandırma | Hayır | Tek örnek tek etiketi gösterir ve modeli o etikete iter. |
| Model görevi örneksiz de iyi yapıyor | Gerek bile olmayabilir | [Örneksiz öğrenme](./zero-shot-learning) daha kısa ve ucuzdur. |

Pratik bir yol haritası şöyle: önce örneksiz bir talimatla deneyin. Cevapların içeriği doğru ama biçimi tutarsızsa tek bir örnek ekleyin. Sınırda kalan durumlarda hatalar sürüyorsa, o durumları gösteren birkaç örnekle az örnekli prompt'a geçin. Her adımda sonucu aynı doğrulama kümesiyle ölçün.

::: tip Akılda tutun
Tek örnek, biçimi göstermek için en verimli araçtır. Çeşitli girdiler, eksik alanlar ve çok etiketli sınıflandırma için ise yetmez; o zaman talimatı güçlendirin ya da örnek sayısını artırın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Tek örnekle öğrenme | One-shot learning | Prompt'a talimatla birlikte tek bir çözülmüş örnek koyarak modele görevi göstermek. |
| Gösterim | Demonstration | Prompt'taki bir girdi-çıktı örneği. |
| Bilgisayarlı görü | Computer vision | Bilgisayarların görüntü ve videoları yorumlamasıyla ilgilenen alan. |
| JSON | JavaScript Object Notation | Verileri anahtar-değer çiftleriyle yazan, programların kolayca okuduğu metin biçimi. |
| ISO 8601 | ISO 8601 | Tarihleri yıl-ay-gün (YYYY-MM-DD) sırasıyla yazan uluslararası standart. |
| Kaçış dizisi | Escape sequence | Bir karakteri `\u0131` gibi özel bir yazımla gösterme. |

## Özet

::: tip Özet
- Tek örnekli prompt; bir görev tanımı, bir çözülmüş örnek ve asıl girdiden oluşur. Ağırlıklar değişmez, örnek istek bitince unutulur.
- GPT-3 makalesi (2020) bu ayarı ayrıca inceledi, çünkü bazı görevlerin insanlara anlatılma biçimine en çok benzeyen ayardır. TriviaQA'da tek örnek, örneksiz sonuca göre doğruluğu %64,3'ten %68,0'a çıkardı.
- Terim daha önce bilgisayarlı görüde, yeni bir nesne sınıfını bir iki fotoğraftan öğrenmek için kullanılıyordu. Orada model değişir, LLM'lerde değişmez.
- Tek örnek; alan adlarını, tarih ve sayı biçimini, cevabın neyi içerip neyi içermeyeceğini aynı anda gösterir. Biçimin önemli olduğu işlerde çok etkilidir.
- Biçim garanti değildir: modelin cevabını kodla denetleyin. Sayının metin kalması, alan adının değişmesi ve JSON'un kod bloğuna sarılması sık görülen hatalardır.
- Tek örneğin tuzakları: tesadüfi ayrıntıların kopyalanması, örnekte görünmeyen durumlarda tahmin yürütülmesi ve sınıflandırmada tek etikete yatkınlık.
:::

## Kaynaklar

- [Brown ve arkadaşları (2020): Language Models are Few-Shot Learners (arXiv)](https://arxiv.org/abs/2005.14165)
- [Wikipedia: One-shot learning (computer vision)](https://en.wikipedia.org/wiki/One-shot_learning_(computer_vision))
- [Python belgeleri: json modülü](https://docs.python.org/3/library/json.html)
- [Anthropic: Prompting best practices, "Use examples effectively"](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
