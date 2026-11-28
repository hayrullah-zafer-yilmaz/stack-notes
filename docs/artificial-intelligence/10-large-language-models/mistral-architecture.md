---
title: Mistral mimarisi (Mistral Architecture)
description: Mistral AI'ın açık ağırlıklı model ailesi ve 2023-2026 zaman çizelgesi, Mistral 7B'yi ayıran kayan pencere dikkati, katmanlar boyunca yayılan erişim, kayan tampon önbelleği ve gruplanmış sorgu dikkati, Python'da pencere maskesi ve KV bellek hesabı, resmi config değerleriyle karşılaştırma tablosu, Apache 2.0 ve sonraki lisanslar.
---

# Mistral mimarisi (Mistral Architecture)

Eylül 2023'te Paris merkezli Mistral AI, 7 milyar parametreli ilk modelini Apache 2.0 lisansıyla yayımladı. Mistral 7B, iki kat büyük Llama 2 13B'yi kendi raporundaki bütün testlerde geçti ve bunu iki verimlilik fikriyle yaptı: kayan pencere dikkati ve gruplanmış sorgu dikkati. Bu sayfada bu iki fikri, ailenin 2026'ya kadar nasıl geliştiğini ve Mistral modellerinin hangi lisanslarla geldiğini göreceksiniz.

::: info Bu konuda
- Mistral AI kimdir, ailesi Eylül 2023'ten Ekim 2026'ya nasıl gelişti?
- Mistral 7B'nin LLaMA'dan aldıkları ve onu ayıran iki seçim
- Kayan pencere dikkati (SWA): maske, katmanlar boyunca yayılma ve kayan tampon
- Gruplanmış sorgu dikkati (GQA) ve KV belleği hesabı
- Python'da pencere maskesi, kayan tampon ve bellek hesabı
- Resmi config değerleriyle bir karşılaştırma tablosu
- Lisanslar ve Mistral modellerinin nerede işe yaradığı
:::

## Mistral AI ve ilk model

Mistral AI, 2023'te Paris'te kurulmuş bir yapay zeka şirketidir. İlk modeli Mistral 7B'yi 27 Eylül 2023'te duyurdu. Şirketin duyurusu modeli 7,3 milyar parametreli olarak tanıtır. Teknik rapor (Jiang ve diğerleri, Ekim 2023) iki iddiayı öne çıkarır: Mistral 7B, değerlendirilen bütün testlerde Llama 2 13B'yi, akıl yürütme, matematik ve kod testlerinde ise Llama 1 34B'yi geçer. Bütün modeller Apache 2.0 lisansıyla yayımlanmıştır.

Parametre, modelin eğitimde öğrendiği tek bir sayıdır ve "7B" yaklaşık 7 milyar sayı demektir. Ayrıntısı [Model parametreleri](./model-parameters) konusunda anlatılır. Apache 2.0 ise yazılım dünyasında yaygın, ticari kullanıma koşulsuz izin veren bir açık kaynak lisansıdır. Llama 2'nin topluluk lisansıyla karşılaştırıldığında çok daha az kısıt içerir. Bu fark, Mistral 7B'yi şirketler için hızla çekici yaptı.

Mistral 7B, temel yapısını [LLaMA mimarisi](./llama-architecture) ile paylaşır. Yalnızca kod çözücü bir modeldir. Config dosyası, LLaMA'daki gibi RMSNorm, SiLU aktivasyonlu (SwiGLU tarzı) ileri besleme ve RoPE konum kodlaması kullandığını gösterir. Mistral'ı ayıran, dikkat alt katmanındaki iki seçimdir:

1. **Kayan pencere dikkati** (**sliding window attention**, **SWA**): Her token yalnızca son W token'a bakar.
2. **Gruplanmış sorgu dikkati** (**grouped-query attention**, **GQA**): 32 sorgu başlığı 8 anahtar-değer başlığını paylaşır.

Raporun özetine göre GQA çıkarımı hızlandırır, SWA ise uzun dizileri daha düşük maliyetle işlemeyi sağlar. Çıkarım (**inference**), eğitilmiş modelin çalıştırılıp cevap üretmesidir; Bölüm 3'teki mantıksal çıkarımla karıştırmayın.

::: tip Akılda tutun
Mistral 7B, LLaMA'nın iskeletini alıp dikkat katmanını verimlileştirdi: kayan pencere ve GQA. Apache 2.0 lisansı da onu şirketler için kolay benimsenen bir model yaptı.
:::

## Dikkat neden pahalıdır?

Dikkat (**attention**), her token'ın önceki token'lara bakıp hangilerinin kendisi için önemli olduğuna karar verdiği mekanizmadır. Bir toplantıda söz alan kişinin, o ana kadar konuşulan her şeyi hatırlayıp en ilgili kısımlara dikkat etmesi gibi düşünebilirsiniz. Mekanizmanın ayrıntısı ilerideki bir bölümde anlatılacak; bu bölümdeki kısa anlatımı [Dikkat başlıkları](./attention-heads) konusundadır.

Sorun şudur: n token'lık bir metinde her token önceki bütün token'lara bakarsa, toplam karşılaştırma sayısı kabaca n × n ile büyür. Metin iki kat uzarsa iş dört kat artar. Üstelik model metin üretirken önceki token'ların anahtar (**key**) ve değer (**value**) vektörlerini bellekte tutar. Bu belleğe **KV önbelleği** (**KV cache**) denir ve token sayısıyla doğru orantılı büyür. KV önbelleği [Özbağlanımlı modelleme](./autoregressive-modeling) konusunda anlatılır.

Bir token'ın hangi token'lara bakabildiği bir **maske** ile belirlenir. Maske, satırları "bakan token", sütunları "bakılan token" olan bir evet-hayır tablosudur. Kod çözücü modellerde her token yalnızca kendisine ve önceki token'lara bakabilir; bu kurala nedensel maske (**causal mask**) denir.

## Kayan pencere dikkati

Kayan pencere dikkatinde nedensel maskeye ikinci bir kural eklenir: token, yalnızca son W token'a bakabilir. W'ye pencere boyutu (**window size**) denir. Mistral 7B'de W = 4.096'dır. Aşağıdaki kod, 8 token'lık bir metin için önce nedensel maskeyi, sonra W = 3 olan kayan pencere maskesini çizer.

```python
def maske(uzunluk, pencere=None):
    satirlar = []
    for i in range(uzunluk):
        satir = ""
        for j in range(uzunluk):
            gorur = j <= i
            if pencere is not None:
                gorur = gorur and i - j < pencere
            satir += "1 " if gorur else ". "
        satirlar.append(satir.rstrip())
    return satirlar

print("Nedensel maske (tam dikkat):")
for satir in maske(8):
    print(satir)

print("Kayan pencere, W = 3:")
for satir in maske(8, pencere=3):
    print(satir)
```

```text
Nedensel maske (tam dikkat):
1 . . . . . . .
1 1 . . . . . .
1 1 1 . . . . .
1 1 1 1 . . . .
1 1 1 1 1 . . .
1 1 1 1 1 1 . .
1 1 1 1 1 1 1 .
1 1 1 1 1 1 1 1
Kayan pencere, W = 3:
1 . . . . . . .
1 1 . . . . . .
1 1 1 . . . . .
. 1 1 1 . . . .
. . 1 1 1 . . .
. . . 1 1 1 . .
. . . . 1 1 1 .
. . . . . 1 1 1
```

`i` bakan token'ın, `j` bakılan token'ın sırasıdır. `j <= i` nedensel kuraldır: kimse gelecekteki token'a bakamaz. `i - j < pencere` ise kayan pencere kuralıdır: aradaki mesafe W'den küçük olmalıdır. Nedensel maskede satırlar giderek uzar; son token 8 token'ın hepsine bakar. Kayan pencerede ise her satırda en fazla 3 tane "1" vardır ve bu üçlü köşegen boyunca kayar. Metin ne kadar uzarsa uzasın, bir token'ın yaptığı iş sabit kalır.

### Bilgi katmanlar boyunca yayılır

İlk bakışta bu bir kayıp gibi görünür: 8. token, 1. token'ı hiç göremiyor. Ama bir LLM tek bir katmandan oluşmaz. Mistral 7B'de 32 katman üst üste durur ve her katman bir öncekinin çıktısıyla çalışır. Katmanlar [Model katmanları](./model-layers) konusunda anlatılır.

Mistral raporu bu durumu şöyle açıklar: k. katmandaki bir token, bir alt katmandaki pencere içindeki token'lara bakar. O token'lar da kendi alt katmanlarında kendi pencerelerine bakmıştır. Böylece bilgi her katmanda biraz daha geriden gelir. Bir haberin kulaktan kulağa yayılması gibi: siz yalnızca yanınızdakini duyarsınız ama o da kendi yanındakini duymuştur.

<LlmMistralSlidingWindowDiagram />

Şemada W = 3 iken ikinci katmandaki 8. token, 4.–8. token'lardan gelen bilgiyi taşır. Her katman erişimi W − 1 token geriye uzatır. Rapor, Mistral 7B için hesabı yuvarlak sayılarla verir: W = 4.096 ve 32 katmanla son katmandaki kuramsal erişim 4.096 × 32, yani yaklaşık 131 bin token'dır.

::: warning Kuramsal erişim, gerçek hatırlama değildir
"131 bin token'lık erişim", bilginin o kadar geriden ulaşabileceği anlamına gelir; ulaştığı anlamına gelmez. Uzaktaki bilgi her katmanda başka bilgilerle karışarak taşınır ve yolda zayıflar. Raporun kendisi Mistral 7B'yi 8.192 token'lık bağlam uzunluğuyla tanımlar. Uzun bir belgedeki tek bir ayrıntıyı bulmak gibi işlerde, kayan pencereli bir modelin uzun bağlamdaki başarısını mutlaka kendiniz ölçün.
:::

::: tip Akılda tutun
Kayan pencerede her token yalnızca son W token'a bakar. Bilgi katmanlar boyunca yayıldığı için modelin kuramsal erişimi yaklaşık W × katman sayısıdır.
:::

### Kayan tampon önbelleği

Kayan pencerenin asıl kazancı bellektedir. Bir token hiçbir zaman W'den daha eski bir token'a bakmayacaksa, o eski token'ın anahtar ve değer vektörlerini saklamaya gerek yoktur. Mistral raporu bu yüzden KV önbelleğini W boyutlu sabit bir diziye sınırlar ve buna kayan tampon önbelleği (**rolling buffer cache**) adını verir. i. konumdaki token'ın vektörleri dizinin i mod W numaralı yuvasına yazılır; yuva doluysa eskisinin üstüne yazılır.

Aşağıdaki kod, W = 4 olan bir tamponda bunu yedi token'la gösterir. Gerçekte yuvalarda token'ların vektörleri durur; burada okunabilsin diye token'ların kendisini yazıyoruz.

```python
pencere = 4
tampon = [None] * pencere

for konum, token in enumerate(["Bu", "gün", "hava", "çok", "güzel", "ve", "ılık"]):
    tampon[konum % pencere] = token
    print(f"konum {konum}: yuva {konum % pencere} -> {tampon}")
```

```text
konum 0: yuva 0 -> ['Bu', None, None, None]
konum 1: yuva 1 -> ['Bu', 'gün', None, None]
konum 2: yuva 2 -> ['Bu', 'gün', 'hava', None]
konum 3: yuva 3 -> ['Bu', 'gün', 'hava', 'çok']
konum 4: yuva 0 -> ['güzel', 'gün', 'hava', 'çok']
konum 5: yuva 1 -> ['güzel', 've', 'hava', 'çok']
konum 6: yuva 2 -> ['güzel', 've', 'ılık', 'çok']
```

`%` kalan operatörüdür: 4 % 4 = 0, 5 % 4 = 1. İlk dört token boş yuvalara yazılır. 4. konumdaki "güzel" geldiğinde tampon doludur ve 0. yuvadaki en eski token "Bu" silinir. Tampon hiçbir zaman 4 elemandan büyümez; içinde her an son 4 token'ın bilgisi durur. Rapora göre bu yöntem 32 bin token'lık bir dizide önbellek belleğini model kalitesini bozmadan 8 kat azaltır. 32.768 / 4.096 = 8 olduğu için bu oran sezgiyle de uyumludur.

Rapor bir de ön doldurma (**pre-fill**) tekniğinden söz eder. Prompt baştan bilindiği için, onun anahtar ve değer vektörleri önceden hesaplanıp önbelleğe yazılabilir. Prompt çok uzunsa pencere boyutunda parçalara bölünür ve önbellek parça parça doldurulur.

::: tip Akılda tutun
Kayan tampon, KV önbelleğini W token'la sınırlar. Metin ne kadar uzarsa uzasın önbellek büyümez; yeni token en eski token'ın yuvasına yazılır.
:::

## Gruplanmış sorgu dikkati ve bellek hesabı

Dikkat, birden fazla dikkat başlığı (**attention head**) ile çalışır. Her başlık metne farklı bir açıdan bakar ve üç vektör kullanır: sorgu (**query**), anahtar ve değer. Klasik çok başlıklı dikkatte (MHA) her sorgu başlığının kendi anahtar ve değer başlığı vardır. GQA'da ise birkaç sorgu başlığı aynı anahtar-değer başlığını paylaşır. Mistral 7B'de 32 sorgu başlığı ve 8 anahtar-değer (KV) başlığı vardır; her 4 sorgu başlığı bir KV başlığını ortak kullanır. GQA'nın ayrıntısı [Dikkat başlıkları](./attention-heads) konusundadır.

KV önbelleğinin boyutunu kaba bir formülle hesaplayabiliriz: 2 (anahtar ve değer) × katman sayısı × KV başlığı × başlık boyutu × sayı başına bayt × token sayısı. Mistral 7B'de 32 katman vardır, başlık boyutu 128'dir ve 16 bitlik sayılar 2 bayt tutar. Aşağıdaki kod bu formülü üç durum için uygular.

```python
katman = 32
baslik_boyutu = 128
bayt = 2

def kv_bellegi(kv_baslik, token_sayisi):
    return 2 * katman * kv_baslik * baslik_boyutu * bayt * token_sayisi

def gib(b):
    return b / 1024 ** 3

print(f"Token başına, 32 KV başlığı (MHA): {kv_bellegi(32, 1) // 1024} KiB")
print(f"Token başına, 8 KV başlığı (GQA):  {kv_bellegi(8, 1) // 1024} KiB")
print(f"32.768 token, MHA:                  {gib(kv_bellegi(32, 32768)):.1f} GiB")
print(f"32.768 token, GQA:                  {gib(kv_bellegi(8, 32768)):.1f} GiB")
print(f"GQA + 4.096'lık kayan tampon:       {gib(kv_bellegi(8, 4096)):.1f} GiB")
```

```text
Token başına, 32 KV başlığı (MHA): 512 KiB
Token başına, 8 KV başlığı (GQA):  128 KiB
32.768 token, MHA:                  16.0 GiB
32.768 token, GQA:                  4.0 GiB
GQA + 4.096'lık kayan tampon:       0.5 GiB
```

KiB kilobayt, GiB gigabayttır (1 GiB = 1024³ bayt). Her sorgu başlığının kendi KV başlığı olsaydı (MHA), tek bir token önbellekte 512 KiB yer tutardı. GQA ile bu 128 KiB'a, yani dörtte birine iner. 32.768 token'lık tek bir sohbet için fark 16 GiB'a karşı 4 GiB'tır. Kayan tampon önbelleği 4.096 token'la sınırladığında ise 0,5 GiB kalır. Bu hesap tek bir dizi içindir; bir sunucu aynı anda onlarca kullanıcıya hizmet verdiğinde aradaki fark katlanır. Sayılar bu kaba formülle hesaplanmıştır, gerçek uygulamalarda küçük ek yükler olur.

::: tip Akılda tutun
GQA, KV önbelleğini sorgu başlığı / KV başlığı oranında küçültür. Mistral 7B'de bu oran 32 / 8 = 4'tür. Kayan tampon da önbelleği W token'la sınırlar. İkisi birlikte uzun metinde belleği birkaç kat azaltır.
:::

## Aile: 7B'den bir trilyona

Mistral 7B'den sonra Mistral AI çok sayıda model yayımladı. Bazıları yalnızca API üzerinden sunulur, bazılarının ağırlıkları indirilebilir. Aşağıdaki şema yalnızca ağırlıkları açık olan başlıca modelleri gösterir. Tarihler şirketin duyurularından, boyutlar model kartlarından alınmıştır.

<LlmMistralFamilyDiagram />

Şemada üç dönem görülür:

1. **Yoğun ve küçük (2023)**: Mistral 7B, kayan pencere ve GQA ile verimli bir yoğun modeldi. Yoğun model, her token için bütün parametrelerin çalıştığı modeldir.
2. **Seyrek uzman karışımı (Aralık 2023'ten itibaren)**: Mixtral 8x7B ve 8x22B, uzman karışımı (**mixture of experts**, **MoE**) kullanır; her token için parametrelerin yalnızca bir kısmı çalışır. Bu modeller [Mixtral mimarisi](./mixtral-architecture) konusunda ayrıca anlatılır.
3. **Büyük, çok modlu ve akıl yürüten modeller (2025-2026)**: Mistral Large 3 (Aralık 2025, 675B toplam, 41B aktif), Mistral Small 4 (Mart 2026, 119B toplam, 6,5B aktif) ve Mistral Large 4 (Ekim 2026, yaklaşık 1 trilyon toplam, 52B aktif) görsel girdi kabul eden MoE modellerdir. Mistral Small 4 ve Mistral Medium 3.5 model kartlarına göre talimat izleme ve akıl yürütmeyi tek bir ağırlık setinde birleştirir; akıl yürütme düzeyi istek başına ayarlanır. Akıl yürüten modeller [Akıl yürüten modeller](./reasoning-models) konusunda anlatılır.

Kayan pencere dikkati bu süreçte ailenin imzası olarak kalmadı. Mixtral raporu, Mixtral 8x7B'nin 32 bin token'lık tam yoğun bir bağlamı desteklediğini söyler ve config dosyasında `sliding_window` alanı boştur (`null`). Mistral Small 3.1, Ministral 3, Mistral Medium 3.5 ve Mistral Small 4'ün config dosyalarında da bu alan boştur. GQA ise yoğun modellerin neredeyse hepsinde 8 KV başlığıyla devam eder.

Mistral Small 4 ve Mistral Large 4'ün config dosyalarında `kv_lora_rank` ve `qk_rope_head_dim` gibi alanlar vardır. Bu alanlar, anahtar ve değerleri daha küçük bir ara vektöre sıkıştıran bir dikkat türüne işaret eder. Bu yaklaşımın en bilinen örneği DeepSeek'in çok başlıklı gizli dikkatidir (**MLA**) ve [DeepSeek mimarisi](./deepseek-architecture) konusunda anlatılır. Mistral'ın bu modellerdeki dikkat yapısının ayrıntıları için teknik raporlarına bakmanız gerekir.

::: tip Akılda tutun
Mistral ailesi yoğun 7B modelle başladı, 2023 sonunda MoE'ye geçti ve 2026'da bir trilyon parametreye ulaştı. Kayan pencere yalnızca ilk modelin imzasıdır; GQA ise ailede kalıcı oldu.
:::

## Resmi config değerleriyle karşılaştırma

Aşağıdaki tablo Hugging Face'teki resmi `config.json` dosyalarından alınmıştır. Çok modlu modellerde değerler, config'in metin kısmından (`text_config`) okunmuştur. Bağlam sütunu `max_position_embeddings` değeridir; Mistral 7B için raporun verdiği değer parantez içindedir.

| Model | Katman | Gizli boyut | Dikkat başlığı | KV başlığı | Sözlük | Bağlam | Pencere |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Mistral 7B v0.1 | 32 | 4.096 | 32 | 8 | 32.000 | 32.768 (rapor: 8.192) | 4.096 |
| Mixtral 8x7B | 32 | 4.096 | 32 | 8 | 32.000 | 32.768 | yok |
| Mixtral 8x22B | 56 | 6.144 | 48 | 8 | 32.000 | 65.536 | yok |
| Mistral Small 3.1 24B | 40 | 5.120 | 32 | 8 | 131.072 | 131.072 | yok |
| Ministral 3 8B | 34 | 4.096 | 32 | 8 | 131.072 | 262.144 | yok |
| Mistral Medium 3.5 128B | 88 | 12.288 | 96 | 8 | 131.072 | 262.144 | yok |
| Mistral Small 4 | 36 | 4.096 | 32 | 32 * | 131.072 | 1.048.576 | yok |
| Mistral Large 4 | 72 | 6.144 | 64 | 64 * | 204.800 | 1.048.576 | yok |

\* Bu iki modelde anahtar ve değerler sıkıştırılmış bir ara vektörden üretilir (`kv_lora_rank` 256 ve 512). Bu yüzden KV başlık sayısı, diğer satırlardaki GQA ile doğrudan karşılaştırılamaz.

Tablodan iki şey okunur. Birincisi, sözlük 32.000'den önce 32.768'e (Mistral 7B v0.3'ün model kartına göre), sonra 131.072'ye çıkmıştır. Daha büyük sözlük, özellikle İngilizce dışındaki dillerde metni daha az token'la ifade eder; bu konu [Sözlük boyutu](./vocabulary-size) sayfasında anlatılır. İkincisi, config'teki bağlam değeri 2026'da bir milyon token'a ulaşmıştır. Model kartları Mistral Small 4 için 256 bin, Mistral Large 4 için 1 milyon token'lık bağlam penceresi bildirir.

::: warning Config'teki bağlam değeri, model kartındaki değerle aynı olmayabilir
Mistral Small 4'ün config dosyasında `max_position_embeddings` 1.048.576'dır ama model kartı 256 bin token'lık bağlam der. Mistral 7B'nin config'inde 32.768 yazar, rapor ise 8.192 der. Bir modelin desteklediği bağlamı öğrenmek için config'e değil, model kartına ve teknik rapora bakın.
:::

## Lisanslar

Mistral'ın açık ağırlıklı modellerinin çoğu Apache 2.0 lisanslıdır: Mistral 7B, Mixtral 8x7B ve 8x22B, Mistral NeMo, Mistral Small 3, Mistral Large 3 ve Ministral 3, Mistral Small 4. Mixtral 8x22B duyurusu bu lisansı "en serbest açık kaynak lisansı" diye tanıtır.

2026'da iki büyük model farklı lisanslarla geldi:

- **Mistral Medium 3.5**: Model kartına göre değiştirilmiş bir MIT lisansı kullanır. Ticari ve ticari olmayan kullanıma izin verir ama geliri çok yüksek şirketler için istisnalar içerir.
- **Mistral Large 4**: Mistral Ecosystem Open-Weight License ile dağıtılır. Şirketin duyurusuna göre bu da değiştirilmiş bir MIT lisansıdır; kullanım, değişiklik, ince ayar ve ticari kullanım serbesttir, ama modeli bir hizmet olarak sunan (**Model-as-a-Service**) şirketler Mistral'dan ayrı bir ticari lisans almak zorundadır.

::: danger Her modelin lisansını ayrı kontrol edin
"Mistral modelleri Apache 2.0'dır" genellemesi 2026 itibarıyla doğru değildir. Mistral Medium 3.5 ve Mistral Large 4'ü bir ürüne koymadan önce Hugging Face'teki `LICENSE` dosyasını okuyun. Özellikle modeli bir API olarak başkalarına sunacaksanız, Mistral Large 4 için ayrı bir ticari lisans gerekir. Yalnızca API üzerinden sunulan Mistral modelleri ise ağırlık lisansıyla değil, Mistral'ın hizmet koşullarıyla kullanılır.
:::

## Mistral modelleri ne işe yarar?

- **Kendi donanımınızda verimli çalışan model**: Mistral 7B ve Ministral 3 gibi küçük yoğun modeller tek bir GPU'da çalışır. Kayan pencere ve GQA, uzun prompt'larda bellek ihtiyacını düşük tutar.
- **Lisans kısıtı istemeyen ürünler**: Apache 2.0 lisanslı Mistral modelleri, kullanıcı sayısı sınırı ya da adlandırma koşulu olmadan ürüne konabilir.
- **Çok dilli Avrupa kullanımı**: Mistral Large 4'ün model kartı modelin 160'tan fazla dili ve Avrupa Birliği'nin bütün resmi dillerini akıcı biçimde desteklediğini söyler; dil listesinde Türkçe de vardır. Bu iddiayı Türkçe görevinizde kendiniz test edin.
- **Araç kullanan ajanlar**: Model kartları, son kuşak Mistral modellerinin fonksiyon çağırma ve JSON çıktısını yerel olarak desteklediğini belirtir. Yapılandırılmış çıktı [Yapılandırılmış çıktı](./structured-output) konusunda anlatılır.

::: warning Benchmark iddiaları şirketin kendi ölçümleridir
"Llama 2 13B'yi bütün testlerde geçer" gibi iddialar Mistral'ın kendi raporundan gelir. Bağımsız değerlendirmeler farklı sonuç verebilir ve modelin eğitim verisinin test sorularını içerip içermediği her zaman bilinmez. Bu sorun [Veri kirlenmesi](./data-contamination) konusunda anlatılır.
:::

::: tip Akılda tutun
Mistral ailesi verimlilikle tanınır: küçük modellerde kayan pencere ve GQA, büyük modellerde uzman karışımı. Çoğu model Apache 2.0'dır, ama 2026'daki büyük modellerin lisansları farklıdır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Kayan pencere dikkati | Sliding window attention (SWA) | Her token'ın yalnızca son W token'a baktığı dikkat. |
| Pencere boyutu | Window size | Kayan pencerede bir token'ın bakabildiği en fazla token sayısı. |
| Nedensel maske | Causal mask | Her token'ın yalnızca kendisine ve önceki token'lara bakmasını sağlayan kural. |
| Kuramsal erişim | Theoretical attention span | Bilginin katmanlar boyunca ulaşabileceği en uzak mesafe; yaklaşık W × katman. |
| Kayan tampon önbelleği | Rolling buffer cache | KV önbelleğini W boyutunda tutan, eskiyi yeniyle değiştiren dizi. |
| Ön doldurma | Pre-fill | Prompt'un anahtar ve değer vektörlerinin önceden hesaplanıp önbelleğe yazılması. |
| Gruplanmış sorgu dikkati | Grouped-query attention (GQA) | Birkaç sorgu başlığının aynı anahtar-değer başlığını paylaştığı dikkat. |
| KV önbelleği | KV cache | Üretim sırasında önceki token'ların anahtar ve değer vektörlerinin saklandığı bellek. |
| Yoğun model | Dense model | Her token için bütün parametrelerin çalıştığı model. |
| Uzman karışımı | Mixture of experts (MoE) | Her token için birkaç uzman bloğun seçilip çalıştırıldığı yapı. |
| Apache 2.0 | Apache License 2.0 | Ticari kullanıma koşulsuz izin veren yaygın açık kaynak lisansı. |

## Özet

::: tip Özet
- Mistral AI, ilk modeli Mistral 7B'yi 27 Eylül 2023'te Apache 2.0 lisansıyla yayımladı. Rapora göre model, Llama 2 13B'yi bütün değerlendirilen testlerde geçti.
- Mistral 7B, LLaMA iskeletine iki seçim ekler: kayan pencere dikkati (W = 4.096) ve GQA (32 sorgu, 8 KV başlığı).
- Kayan pencerede her token son W token'a bakar; bilgi katmanlar boyunca yayıldığı için kuramsal erişim yaklaşık W × 32 = 131 bin token'dır.
- Kayan tampon önbelleği KV belleğini W token'la sınırlar; 32 bin token'da belleği 8 kat azaltır.
- Aile 2023 sonunda Mixtral ile uzman karışımına geçti, 2026'da yaklaşık 1 trilyon parametreli Mistral Large 4'e ulaştı. Sonraki modellerde kayan pencere kullanılmaz.
- Modellerin çoğu Apache 2.0'dır; Mistral Medium 3.5 ve Mistral Large 4 değiştirilmiş MIT tabanlı lisanslarla gelir.
:::

## Kaynaklar

- [Jiang ve diğerleri (2023): Mistral 7B](https://arxiv.org/abs/2310.06825)
- [Mistral AI: Announcing Mistral 7B](https://mistral.ai/news/announcing-mistral-7b)
- [Mistral AI: Introducing Mistral 3](https://mistral.ai/news/mistral-3/)
- [Mistral AI: Mistral Large 4 (Le Chonk) is now open weight](https://mistral.ai/news/mistral-large-4-oss/)
- [Hugging Face: mistralai/Mistral-Small-4-119B-2603 model kartı](https://huggingface.co/mistralai/Mistral-Small-4-119B-2603)
- [Hugging Face: mistralai/Mistral-7B-v0.1 config.json](https://huggingface.co/mistralai/Mistral-7B-v0.1/blob/main/config.json)
