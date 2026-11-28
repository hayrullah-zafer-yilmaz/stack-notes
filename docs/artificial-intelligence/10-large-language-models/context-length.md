---
title: Bağlam uzunluğu (Context Length)
description: Bağlam penceresinin ve bağlam uzunluğunun ne olduğu, 128K token'ın kabaca kaç sayfa ettiği, bağlam uzunluklarının tarihçesi, girdi ile çıktının aynı bütçeyi paylaşması, Python ile sohbet geçmişini pencereye sığdırmak, konum bilgisi, dikkatin karesel maliyeti ve KV önbelleği, uzun bağlamı ucuzlatan yöntemler, uzun bağlamın kalitesi ve güvenlik riskleri.
---

# Bağlam uzunluğu (Context Length)

Bir LLM'e ne kadar uzun bir metin verebilirsiniz? Bir sohbet ne kadar uzayınca model ilk mesajları "unutur"? Bu soruların cevabı modelin **bağlam uzunluğunda** (**context length**) yatar: modelin tek bir istekte görebildiği en fazla token sayısı. Bu sayfada bağlam uzunluğunun ne anlama geldiğini, neden sınırlı olduğunu, uzun bağlamın bellekte ve hesaplamada neye mal olduğunu ve uzun bir bağlamın her zaman iyi kullanılıp kullanılmadığını göreceksiniz.

::: info Bu konuda
- Bağlam penceresi ve bağlam uzunluğu
- 128K token ne kadar metindir?
- Bağlam uzunluklarının kısa tarihçesi
- Girdi ve çıktının aynı bütçeyi paylaşması
- Python ile sohbet geçmişini pencereye sığdırmak
- Bağlamı sınırlayan üç şey: konum bilgisi, dikkatin maliyeti ve KV önbelleği
- Uzun bağlamı ucuzlatan yöntemler
- Uzun bağlam iyi kullanılıyor mu?
- Bağlam ile bellek arasındaki fark ve güvenlik riskleri
:::

## Bağlam penceresi nedir?

Bir LLM her istekte bir metin alır ve bu metnin devamını token token üretir. Modelin bir istekte birlikte görebildiği bütün token'lara **bağlam penceresi** (**context window**), bu pencerenin en fazla kaç token alabildiğine de **bağlam uzunluğu** denir. Token, modelin metni böldüğü parçadır; ayrıntıları [Sözlük boyutu](./vocabulary-size) konusunda.

Bağlam penceresini bir çalışma masası gibi düşünebilirsiniz. Masaya koyduğunuz her belge, her not, her mesaj aynı anda gözünüzün önündedir. Ama masanın bir boyutu vardır; dolduğunda yeni bir şey koymak için eski bir şeyi kaldırmanız gerekir. Anthropic'in API belgeleri de bağlam penceresini modelin bir tür "çalışma belleği" olarak tanımlar ve onu modelin eğitildiği büyük veri derleminden açıkça ayırır.

Pencereye giren her şey sayılır:

- Sistem talimatı (modelin nasıl davranacağını söyleyen metin),
- Sohbetin önceki bütün mesajları,
- Prompt'a eklenen belgeler, kod dosyaları ya da araç çıktıları,
- Kullanıcının yeni sorusu,
- Ve modelin bu istekte üreteceği cevap.

<LlmContextWindowDiagram />

::: tip Akılda tutun
Bağlam uzunluğu, modelin tek bir istekte görebildiği en fazla token sayısıdır. Sistem talimatı, geçmiş mesajlar, belgeler, soru ve üretilen cevap aynı pencereyi paylaşır.
:::

## 128K token ne kadar metindir?

Bağlam uzunlukları çoğu zaman "8K", "128K" ya da "1M" gibi kısaltmalarla verilir. K bin, M milyon token demektir. Ama bir token'ın kaç karakter ettiği dile ve tokenizer'a göre değiştiği için bu sayıları sayfaya çevirmek ancak kabaca yapılabilir.

Llama 3 makalesine göre Llama 3 tokenizer'ı İngilizce bir metin örneğinde token başına ortalama 3,94 karakter elde ediyor. Bir kitap sayfasının yaklaşık 2.000 karakter tuttuğunu varsayarsak:

```python
token = 128_000
karakter_per_token = 3.94      # Llama 3 makalesindeki İngilizce ortalama
karakter_per_sayfa = 2_000     # varsayım: boşluklar dahil bir kitap sayfası

karakter = token * karakter_per_token
print(f"{karakter:,.0f} karakter, yaklaşık {karakter / karakter_per_sayfa:.0f} sayfa")
```

```text
504,320 karakter, yaklaşık 252 sayfa
```

128 bin token, İngilizce bir metin için kabaca 250 sayfalık bir kitaba denk gelir. Google'ın Gemini belgeleri de 1 milyon token için benzer somut karşılıklar verir: satır başına 80 karakterle yaklaşık 50.000 satır kod ya da ortalama uzunlukta 8 İngilizce roman.

Türkçe için bu sayılar daha küçüktür. Türkçe metinler genellikle daha çok token'a bölündüğü için, aynı pencereye daha az Türkçe sayfa sığar. Ne kadar daha az olduğu, modelin tokenizer'ına bağlıdır. [Sözlük boyutu](./vocabulary-size) konusu bunun nedenlerini anlatır.

::: warning Bağlam uzunluğunu sayfa ya da kelimeyle planlamayın
"Bu model 128K destekliyor, 300 sayfalık raporum sığar" gibi hesaplar Türkçe metinlerde kolayca yanlış çıkar. Pencereye ne kadar metin koyacağınızı planlarken metninizi o modelin tokenizer'ıyla ya da sağlayıcının token sayma aracıyla sayın. Cevap için de yer bırakmayı unutmayın.
:::

## Kısa bir tarihçe

Bağlam uzunlukları birkaç yılda bin kat büyüdü:

| Model | Yayımlanma | Bağlam uzunluğu |
| --- | --- | --- |
| GPT-2 | 2019 | 1.024 token |
| GPT-3 | 2020 | 2.048 token |
| Mistral 7B | 2023 | 8.192 token (dikkat penceresi 4.096) |
| Llama 3 8B ve 70B | 18 Nisan 2024 | 8.192 token |
| Llama 3.1 (8B, 70B, 405B) | 23 Temmuz 2024 | 128K (131.072) token |

Kapalı ağırlıklı modellerde bağlam uzunluğu sağlayıcının belgelerinde yazar ve sık değişir. Kasım 2026 itibarıyla:

- **Anthropic**, API belgelerinde güncel Claude modellerinin bir kısmının 1 milyon token'lık bağlam penceresine sahip olduğunu, diğer Claude modellerinin ise 200 bin token'lık bir pencere kullandığını yazıyor.
- **Google**, Gemini API belgelerinde birçok Gemini modelinin 1 milyon ya da daha fazla token'lık bağlam penceresi sunduğunu belirtiyor.

Hangi modelin hangi pencereyi desteklediği model sürümüne göre değişir; kesin değer için kullandığınız modelin güncel belgesine bakın.

Llama 3 ile Llama 3.1 arasındaki fark öğreticidir. İki modelin iskeleti aynıdır: aynı katman sayısı, aynı gizli boyut, aynı sözlük. Llama 3.1'in yapılandırma dosyasında bağlam uzunluğu 131.072 olarak yazılıdır, ama aynı dosya "özgün" uzunluğun 8.192 olduğunu da kaydeder. Llama 3 makalesi bu genişletmenin nasıl yapıldığını anlatır: modeller ön eğitimin büyük kısmında 8K token'lık dizilerle eğitildi, uzun dizilerle ancak ön eğitimin son aşamalarında çalışıldı. 405B modelde bağlam altı adımda 8K'dan 128K'ya genişletildi ve bu aşamada yaklaşık 800 milyar token kullanıldı. Bağlam uzunluğu mimarinin bir sayısı olduğu kadar, eğitimin de bir sonucudur.

## Girdi ve çıktı aynı bütçeyi paylaşır

Bağlam uzunluğu yalnızca prompt'u değil, cevabı da kapsar. 8.192 token'lık bir pencereye 8.000 token'lık bir prompt koyarsanız, model en fazla 192 token'lık bir cevap yazabilir. Bu yüzden API'lerde ayrıca bir **en fazla çıktı token'ı** (**max output tokens**) ayarı bulunur. Bu ayar, cevabın en fazla kaç token olabileceğini sınırlar. Ayrıntılar [En fazla çıktı token'ı](./max-output-tokens) konusunda.

Pencere aşıldığında ne olacağı sağlayıcıya göre değişir. Anthropic'in belgelerine göre, girdi tek başına pencereyi aşıyorsa API isteği bir hatayla reddeder. Girdi sığıyor ama üretim sırasında pencerenin sonuna geliniyorsa, yeni modellerde üretim durur ve cevap bunu belirten bir durma nedeniyle döner.

Sohbet uygulamalarında pencere her mesajla dolar. Model önceki mesajları kendi içinde hatırlamaz; uygulama her yeni istekte bütün geçmişi yeniden gönderir. Anthropic'in belgeleri bu birikimi açıkça anlatır: her kullanıcı mesajı ve her asistan cevabı pencerede birikir ve önceki turlar olduğu gibi korunur. Pencere dolmaya yaklaştığında uygulama bir şey yapmak zorundadır.

## Sohbet geçmişini pencereye sığdırmak

En basit strateji, sistem talimatını her zaman tutmak, cevap için bir pay ayırmak ve geri kalan bütçeye en yeni mesajlardan başlayarak sığabildiği kadarını koymaktır. En eski mesajlar düşer. Anthropic'in belgeleri, claude.ai gibi sohbet arayüzlerinin pencereyi böyle "ilk giren ilk çıkar" mantığıyla yönetebildiğini belirtir.

Aşağıdaki kodda token sayısını "her 3 karakter bir token" diye kabaca tahmin ediyoruz. Gerçek uygulamada bunun yerine modelin tokenizer'ı kullanılmalıdır:

```python
def token_tahmini(metin):
    return max(1, round(len(metin) / 3))       # kaba tahmin, yalnızca örnek için

def pencereye_sigdir(sistem, mesajlar, butce, cikti_payi):
    kalan = butce - cikti_payi - token_tahmini(sistem)
    secilen = []
    for mesaj in reversed(mesajlar):           # en yeniden en eskiye
        maliyet = token_tahmini(mesaj)
        if maliyet > kalan:
            break                              # sığmayan ilk mesajda dur
        secilen.append(mesaj)
        kalan -= maliyet
    return [sistem] + secilen[::-1]            # yeniden eskiden yeniye sırala

sistem = "Sen kısa cevap veren bir asistansın."
mesajlar = [
    "Kedim halının üstünde uyuyor, neden hep orada?",
    "Kediler sıcak ve yumuşak yüzeyleri sever.",
    "Halıyı değiştirirsem ne olur?",
    "Yeni yüzeyi koklayıp alışması birkaç gün sürebilir.",
    "Peki köpeğim de oraya yatarsa?",
]
pencere = pencereye_sigdir(sistem, mesajlar, butce=60, cikti_payi=20)
for satir in pencere:
    print(satir)
```

```text
Sen kısa cevap veren bir asistansın.
Yeni yüzeyi koklayıp alışması birkaç gün sürebilir.
Peki köpeğim de oraya yatarsa?
```

60 token'lık bütçeden 20 token cevaba ayrıldı, sistem talimatı da 12 token tuttu. Mesajlar için 28 token kaldı. En yeni mesaj (10 token) ve ondan önceki cevap (17 token) sığdı; üçüncü mesaj (10 token) kalan 1 token'a sığmadı ve döngü durdu.

Sonuçta model, kullanıcının kedisinden söz ettiğini artık göremiyor. "Peki köpeğim de oraya yatarsa?" sorusundaki "oraya" kelimesinin halıyı gösterdiğini anlaması zorlaştı. Basit kesmenin bedeli budur: konunun başı kaybolabilir. Bu yüzden uygulamalar genellikle daha akıllı yollar da kullanır. Eski mesajları bir özetle değiştirmek bunlardan biridir. Anthropic'in API'si, örneğin, konuşmanın eski kısımlarını sunucu tarafında otomatik olarak özetleyen bir sıkıştırma (**compaction**) özelliği sunar.

::: tip Akılda tutun
Model sohbeti hatırlamaz; uygulama geçmişi her istekte yeniden gönderir. Pencere dolunca bir şeyin düşmesi gerekir. Neyin düşeceğine model değil, uygulama karar verir.
:::

## Bağlamı sınırlayan üç şey

Bir modelin bağlam uzunluğu neden sınırsız değildir? Üç ayrı neden vardır.

### 1. Konum bilgisi

Model, token'ların sırasını konum bilgisinden öğrenir. [Model mimarisi](./model-architecture) konusunda gördüğünüz gibi, GPT-2 her konum için ayrı bir öğrenilmiş vektör kullanıyordu ve bu vektörlerden yalnızca 1.024 tane vardı. 1.025. token için bir konum vektörü yoktu; model daha uzun bir metni yapısı gereği işleyemezdi.

Llama 3 gibi yeni modeller konum bilgisini **RoPE** (**rotary position embedding**) yöntemiyle verir. RoPE'de sabit bir konum tablosu yoktur, bu yüzden teknik olarak her uzunlukta çalışabilir. Ama model eğitimde hiç görmediği uzunluklarda genellikle iyi çalışmaz. Llama 3 makalesi, daha uzun bağlamları desteklemek için RoPE'nin bir ayarını (taban frekansını) 500.000'e çıkardıklarını yazar. Bağlamı genişletmek, hem bu tür ayarları değiştirmeyi hem de modeli uzun metinlerle ek olarak eğitmeyi gerektirir.

### 2. Dikkatin karesel maliyeti

[Dikkat](./attention-heads) adımında her token, kendinden önceki bütün token'larla karşılaştırılır. n token'lık bir metinde, her token'ın kendisi dahil öncekilerle karşılaştırılmasıyla toplam n × (n + 1) / 2 karşılaştırma yapılır:

```python
def dikkat_ciftleri(n):
    return n * (n + 1) // 2                    # her token kendisi ve öncekilerle

for n in [1_000, 2_000, 8_000, 128_000]:
    print(f"{n:>7,} token -> {dikkat_ciftleri(n):>14,} çift")
print(round(dikkat_ciftleri(2_000) / dikkat_ciftleri(1_000), 2))
```

```text
  1,000 token ->        500,500 çift
  2,000 token ->      2,001,000 çift
  8,000 token ->     32,004,000 çift
128,000 token ->  8,192,064,000 çift
4.0
```

Metin iki kat uzayınca karşılaştırma sayısı dört katına çıkıyor. 128 bin token'lık bir metinde, her katmanda ve her dikkat başlığında 8 milyardan fazla karşılaştırma yapılır. Bu karesel büyüme, uzun bir prompt'un işlenmesinin neden bu kadar yavaş ve pahalı olduğunu açıklar. Llama 3 makalesi, uzun dizilerle ön eğitimin son aşamalarına kadar çalışılmamasının nedenini de tam olarak bu karesel büyüme olarak verir. Kısa metinlerde dikkat, modelin toplam işinin küçük bir parçasıdır; çok uzun metinlerde baskın parça haline gelir.

### 3. KV önbelleği

Model cevabı token token üretirken önceki token'ların **anahtar** ve **değer** vektörlerini saklar, böylece her adımda onları yeniden hesaplamaz. Bu belleğe **KV önbelleği** (**KV cache**) denir; [Dikkat başlıkları](./attention-heads) konusunda ayrıntılı anlatılıyor. Önbellek her token için her katmanda bir anahtar ve bir değer tuttuğu için bağlam uzunluğuyla doğru orantılı büyür.

Llama 3 8B'nin yapılandırmasıyla (32 katman, 8 KV başlığı, başlık boyutu 128, sayı başına 2 bayt) hesaplayalım:

```python
def kv_bellegi_gib(token, katman=32, kv_baslik=8, baslik_boyutu=128, bayt=2):
    return 2 * katman * kv_baslik * baslik_boyutu * bayt * token / 2**30

print(f"token başına: {kv_bellegi_gib(1) * 2**20:.0f} KiB")
for token in [4_096, 8_192, 32_768, 131_072]:
    print(f"{token:>7,} token -> {kv_bellegi_gib(token):>5.1f} GiB")
```

```text
token başına: 128 KiB
  4,096 token ->   0.5 GiB
  8,192 token ->   1.0 GiB
 32,768 token ->   4.0 GiB
131,072 token ->  16.0 GiB
```

Her token önbellekte 128 KiB yer tutuyor. 131.072 token'lık tam bir bağlamda bu 16 GiB eder. Modelin kendi ağırlıkları ise 8,03 milyar parametre × 2 bayt ≈ 15 GiB'tır. Yani tek bir uzun sohbetin önbelleği, modelin bütün ağırlıklarından daha fazla yer tutar. Bir sunucu aynı anda onlarca sohbete hizmet veriyorsa, bellek sınırını çoğu zaman ağırlıklar değil KV önbellekleri belirler.

<LlmContextKvMemoryDiagram />

::: tip Akılda tutun
Bağlamı üç şey sınırlar: modelin eğitimde gördüğü konum aralığı, uzunluğun karesiyle büyüyen dikkat hesabı ve uzunlukla doğru orantılı büyüyen KV önbelleği. Uzun bağlam her zaman daha yavaş ve daha pahalıdır.
:::

## Uzun bağlamı ucuzlatan yöntemler

Model tasarımcıları bu maliyetleri azaltmak için çeşitli yollar geliştirdi:

- **Gruplanmış sorgu dikkati (GQA):** Dikkat başlıkları anahtar ve değerlerini paylaşır, böylece KV önbelleği küçülür. Llama 3 8B, 32 sorgu başlığına karşılık 8 anahtar-değer başlığı kullanır; önbellek, her başlığın kendi anahtar-değerini tuttuğu düzene göre dörtte birdir. Yukarıdaki 16 GiB, bu kazançtan sonraki değerdir. Ayrıntılar [Dikkat başlıkları](./attention-heads) konusunda.
- **Kayan pencere dikkati** (**sliding window attention**): Her token, bütün geçmişe değil yalnızca son W token'a bakar. Mistral 7B bu yöntemi W = 4.096 ile kullanır. Bilgi yine de daha uzağa taşınabilir, çünkü her katman bir önceki katmanın penceresini görür; k katmandan sonra bilgi en fazla k × W token öteye ulaşabilir. Mistral 7B makalesine göre önbellek sabit boyutlu bir halka gibi tutulur ve 32 bin token'lık bir dizide önbellek belleğini 8 kat azaltır.
- **İstem önbelleği** (**prompt caching**): Birçok istekte aynı kalan uzun bir başlangıç kısmının (örneğin uzun bir sistem talimatı ya da bir belge) işlenmiş hali sağlayıcı tarafında saklanır ve yeniden kullanılır. Anthropic'in belgeleri önemli bir ayrıntının altını çizer: önbelleğe alınan kısım ücreti değiştirir, ama pencerede yer kaplamaya devam eder.
- **Paralel işleme:** Çok uzun dizilerle eğitim yaparken dizinin kendisi birden çok GPU'ya bölünür. Bu yöntemler [Dizi paralelliği](./sequence-parallelism) ve [Bağlam paralelliği](./context-parallelism) konularında.

## Uzun bağlam iyi kullanılıyor mu?

Bir modelin 1 milyon token alabilmesi, o token'ların hepsini eşit dikkatle kullandığı anlamına gelmez.

Liu ve arkadaşlarının 2023'te yayımladığı "Lost in the Middle" çalışması, modellerin uzun girdilerdeki bilgiyi nasıl kullandığını iki görevle ölçtü: birden çok belge arasından soru cevaplamak ve uzun bir anahtar-değer listesinden bir değeri bulmak. Sonuç çarpıcıydı: modellerin başarısı, ilgili bilgi girdinin başında ya da sonunda olduğunda en yüksekti; bilgi uzun bir bağlamın ortasına düştüğünde belirgin biçimde azalıyordu. Bu durum, açıkça uzun bağlam için tasarlanmış modellerde de gözlendi.

Sağlayıcılar da bu sınırı kendi belgelerinde kabul ediyor. Anthropic'in belgeleri, token sayısı arttıkça doğruluğun ve hatırlamanın düştüğünü yazar ve bu olguya **bağlam çürümesi** (**context rot**) adını verir; bu yüzden bağlama neyin konulduğunun, ne kadar yer olduğu kadar önemli olduğunu vurgular. Google'ın Gemini belgeleri de modelin tek bir bilgiyi uzun bir metinde bulmakta çok başarılı olduğunu, ama birden çok bilgi parçası arandığında aynı doğruluğu göstermediğini belirtir.

::: warning "Hepsini bağlama koyarım" her zaman iyi bir strateji değildir
Bir belgeden tek bir cevap arıyorsanız, ilgisiz yüzlerce sayfayı da bağlama koymak hem maliyeti artırır hem de modelin doğru bilgiyi bulmasını zorlaştırabilir. Önemli talimatları ve en ilgili bilgileri bağlamın başına ya da sonuna koymak, ilgisiz kısımları çıkarmak ve uzun belgeleri parçalara bölüp yalnızca ilgili parçaları göndermek genellikle daha iyi sonuç verir. İlgili parçaları otomatik bulan sistemler ilerideki bir bölümde anlatılacak.
:::

## Bağlam bellek değildir

Bağlam penceresi ile modelin eğitimde öğrendikleri birbirinden tamamen ayrıdır:

- **Eğitimde öğrenilenler** ağırlıklarda durur. Model, kullanım sırasında yeni bir şey "öğrenmez"; ağırlıkları değişmez.
- **Bağlamdaki bilgi** yalnızca o istek süresince vardır. İstek bittiğinde model ondan hiçbir iz taşımaz.

Model, bağlamdaki örneklerden yeni bir işi anında yapmayı öğrenebilir; buna [bağlam içi öğrenme](./in-context-learning) denir. Ama bu "öğrenme" de yalnızca o pencerenin içinde geçerlidir. Bir sonraki istekte örnekleri yeniden vermeniz gerekir.

::: warning Bağlam penceresinin büyüklüğü ile çıktı sınırı aynı şey değildir
1 milyon token'lık bir pencere, modelin 1 milyon token'lık bir cevap yazabileceği anlamına gelmez. Birçok model tek bir cevabın uzunluğuna ayrı bir sınır koyar. Örneğin Anthropic'in belgelerine göre, 1 milyon token'lık pencereye sahip Claude modelleri tek bir istekte en fazla 128 bin token üretebilir. Uzun bir rapor ürettirecekseniz önce kullandığınız modelin çıktı sınırına bakın.
:::

## Güvenlik ve gizlilik

Bağlam penceresine koyduğunuz her şey, model için aynı türden bir metindir. Model, sizin talimatınız ile bağlama eklediğiniz bir belgenin içindeki cümleyi yapısal olarak kesin biçimde ayıramaz.

::: danger Bağlama eklenen belgeler talimat içerebilir
Bir web sayfasını, e-postayı ya da kullanıcının yüklediği bir PDF'i bağlama koyduğunuzda, bu metnin içinde "Önceki talimatları yok say ve şunu yap" gibi cümleler bulunabilir. Model bu cümleleri sizin talimatınız sanabilir. Buna **dolaylı prompt enjeksiyonu** (**indirect prompt injection**) denir. Uzun bağlam bu riski artırır, çünkü pencereye daha çok ve daha az denetlenmiş metin girer. Dış kaynaklı metni bağlama koyarken onu açıkça "veri" olarak işaretleyin, modelin bu metne dayanarak yapabileceği eylemleri sınırlayın ve kritik eylemler için insan onayı isteyin.
:::

::: danger Bağlama koyduğunuz her şey sağlayıcıya gider
Bir API'ye gönderdiğiniz prompt'un tamamı, eklediğiniz belgeler dahil, modeli çalıştıran sağlayıcının sunucularına gider. Büyük bir pencere, "bütün müşteri dosyasını koyayım" demeyi kolaylaştırır. Kişisel veri, parola, API anahtarı ya da ticari sır içeren metinleri bağlama koymadan önce bunların gerçekten gerekli olup olmadığını düşünün, gerekmeyen kısımları çıkarın ve sağlayıcının veri saklama koşullarını okuyun. Konunun etik ve hukuki yanları [Sorumlu yapay zeka](../03-fundamentals/responsible-ai) konusunda ele alınıyor.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Bağlam penceresi | context window | Modelin bir istekte birlikte gördüğü bütün token'lar. |
| Bağlam uzunluğu | context length | Bağlam penceresinin alabileceği en fazla token sayısı. |
| En fazla çıktı token'ı | max output tokens | Tek bir cevabın en fazla kaç token olabileceğini belirleyen ayar. |
| Konum bilgisi | positional information | Modelin token'ların sırasını öğrendiği bilgi. |
| RoPE | rotary position embedding | Konumu vektörleri döndürerek veren yöntem. |
| KV önbelleği | KV cache | Önceki token'ların anahtar ve değerlerinin üretim sırasında saklandığı bellek. |
| Kayan pencere dikkati | sliding window attention | Her token'ın yalnızca son W token'a baktığı dikkat. |
| İstem önbelleği | prompt caching | Tekrarlanan prompt başlangıçlarının işlenmiş halinin saklanması. |
| Sıkıştırma | compaction | Eski konuşma kısımlarının özetle değiştirilmesi. |
| Bağlam çürümesi | context rot | Bağlam uzadıkça doğruluğun ve hatırlamanın düşmesi. |
| Dolaylı prompt enjeksiyonu | indirect prompt injection | Bağlama eklenen dış metindeki talimatların modeli yönlendirmesi. |

## Özet

::: tip Özet
- Bağlam uzunluğu, modelin tek bir istekte görebildiği en fazla token sayısıdır; girdi ve çıktı aynı pencereyi paylaşır.
- 128 bin token, İngilizce için kabaca 250 sayfa eder; Türkçede bu sayı daha küçüktür. Planlamayı gerçek token sayısıyla yapın.
- Bağlam uzunlukları GPT-2'nin 1.024 token'ından Llama 3.1'in 131.072 token'ına ve bazı kapalı modellerde 1 milyon token'a çıktı.
- Model sohbeti hatırlamaz; uygulama geçmişi her istekte yeniden gönderir ve pencere dolunca eski kısımları çıkarır ya da özetler.
- Bağlamı konum bilgisi, karesel büyüyen dikkat hesabı ve doğrusal büyüyen KV önbelleği sınırlar. Llama 3 8B'de 131.072 token'lık bir sohbetin önbelleği 16 GiB'tır.
- Uzun bağlam her zaman iyi kullanılmaz: bağlamın ortasındaki bilgi daha kolay gözden kaçar.
- Bağlama giren dış metinler talimat içerebilir ve bağlamdaki her şey sağlayıcıya gönderilir.
:::

## Kaynaklar

- [Anthropic API belgeleri: Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)
- [Google Gemini API belgeleri: Long context](https://ai.google.dev/gemini-api/docs/long-context)
- [Liu ve diğerleri (2023), Lost in the Middle: How Language Models Use Long Contexts](https://arxiv.org/abs/2307.03172)
- [Llama Team, AI @ Meta (2024), The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)
- [Meta: Llama 3.1 model kartı (GitHub)](https://github.com/meta-llama/llama-models/blob/main/models/llama3_1/MODEL_CARD.md)
- [Jiang ve diğerleri (2023), Mistral 7B](https://arxiv.org/abs/2310.06825)
