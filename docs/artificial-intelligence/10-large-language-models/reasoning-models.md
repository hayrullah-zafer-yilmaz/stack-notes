---
title: Akıl yürüten modeller (Reasoning Models)
description: Akıl yürüten modelin ve büyük akıl yürütme modeli teriminin anlamı, düşünce zinciri ile başlayan yol, OpenAI o1 ve DeepSeek-R1, pekiştirmeli öğrenmeyle düşünmeyi öğrenmek, test anında hesaplama ve Python'da çoğunluk oyu simülasyonu, düşünce token'larının ayrıştırılması ve API'lerdeki düşünme ayarları, ne zaman kullanılmaları gerektiği, sınırları ve düşünce metnine güvenmenin riskleri.
---

# Akıl yürüten modeller (Reasoning Models)

Bir matematik sorusuyla karşılaşan öğrenci cevabı hemen yazmaz; önce kenara karalama yapar, bir yol dener, hata bulursa geri döner. Eylül 2024'ten bu yana yaygınlaşan akıl yürüten modeller (**reasoning models**) de benzer bir şey yapar: cevaptan önce, çoğu zaman kullanıcıya gösterilmeyen uzun bir düşünce bölümü üretirler. Bu sayfada bu modellerin nereden çıktığını, nasıl eğitildiğini, "düşünmenin" aslında ne olduğunu ve onları ne zaman kullanmanın mantıklı olduğunu göreceksiniz.

::: info Bu konuda
- Akıl yürüten model ve büyük akıl yürütme modeli (LRM) ne demektir?
- Öncüsü: düşünce zinciriyle prompt yazmak
- OpenAI o1 ve DeepSeek-R1: pekiştirmeli öğrenmeyle düşünmeyi öğrenmek
- Test anında hesaplama: daha çok düşünmek neden işe yarar? (Python'da çoğunluk oyu)
- Düşünce token'ları: nasıl ayrıştırılır, nasıl ücretlendirilir, API'lerde nasıl ayarlanır?
- Ne zaman akıl yürüten model kullanmalı, ne zaman kullanmamalı?
- Düşünce metni gerçekten modelin düşüncesi mi?
:::

## Akıl yürüten model nedir?

**Akıl yürüten model**, son cevabı vermeden önce ara adımlardan oluşan uzun bir metin üretmek ve bu metni doğru cevaba ulaşmak için kullanmak üzere eğitilmiş bir dil modelidir. Bu ara metne **düşünce** (**thinking**), **akıl yürütme izi** (**reasoning trace**) ya da **düşünce zinciri** (**chain of thought**) denir. Düşünce bölümü de sıradan token'lardan oluşur; model onu da [sonraki token tahmini](./next-token-prediction) ile, token token üretir.

<LlmReasoningTokensDiagram />

Bu modeller için **büyük akıl yürütme modeli** (**large reasoning model**, kısaca **LRM**) terimi de kullanılır. Ocak 2025'te yayımlanan "Towards Large Reasoning Models" başlıklı bir derleme makalesi, bu terimi iki ölçekleme yönünün birleştiği yer olarak anlatır: eğitim sırasında pekiştirmeli öğrenmeyle modele akıl yürütmeyi öğretmek ve kullanım sırasında modelin daha çok token harcayarak "düşünmesine" izin vermek. Bu sayfada "akıl yürüten model" ve "LRM" aynı şeyi anlatır.

Akıl yürüten modellerin çoğu aynı zamanda birer [sohbet modelidir](./chat-models): rolleri olan bir şablonla çalışır, çok turlu konuşma yürütür. Farkları, her cevaptan önce bir düşünce bölümü üretmeleridir. Bu sayede karmaşık görevlerde daha başarılı olurlar, ama sorgu başına daha fazla hesaplama harcarlar.

::: tip Akılda tutun
Akıl yürüten model, cevaptan önce uzun bir düşünce bölümü üretmek üzere eğitilmiş bir modeldir. Düşünce de sıradan token'lardan oluşur: zaman alır, bağlam penceresinde yer kaplar ve ücretlendirilir.
:::

## Öncüsü: düşünce zinciri

Fikrin kökü bir prompt tekniğidir. Ocak 2022'de Google araştırmacıları (Wei ve arkadaşları), **düşünce zinciriyle prompt yazmanın** (**chain-of-thought prompting**) büyük modellerin akıl yürütme başarısını artırdığını gösterdi. Yöntem basitti: prompt'taki örnek sorular yalnızca cevapla değil, cevaba götüren ara adımlarla birlikte yazılıyordu. Model de yeni soruyu cevaplarken önce adımları yazıyordu. Makalede 540 milyar parametreli bir model, sekiz böyle örnekle, ilkokul düzeyindeki matematik problemlerinden oluşan GSM8K kıyaslama testinde (**benchmark**) o günün en iyi sonucuna ulaştı.

Neden işe yarar? Bir LLM her token için aynı miktarda hesap yapar. Cevabı tek token'da vermek zorunda kalan bir model, bütün hesabı o tek adıma sıkıştırmak zorundadır. Ara adımları yazmak, modele hem daha çok hesap adımı hem de ara sonuçları yazıp tekrar okuyabileceği bir "karalama kağıdı" verir. Şu soruyu düşünün:

```text
Soru: Tren 09.40'ta kalkıyor ve yolculuk 2 saat 35 dakika sürüyor. Tren kaçta varır?

Doğrudan cevap: 12.15

Düşünce zinciriyle:
09.40 + 2 saat = 11.40.
11.40 + 35 dakika = 12.15.
Cevap: 12.15
```

İnsan için de ikinci yol daha az hataya açıktır. Düşünce zinciri, modelden bunu istemenin yoluydu. Akıl yürüten modeller ise bu davranışı istemeye gerek kalmadan, kendiliğinden ve çok daha uzun biçimde yapmayı eğitimle öğrenmiştir.

## İlk akıl yürüten modeller

### OpenAI o1

OpenAI, 12 Eylül 2024'te o1'i "Learning to Reason with LLMs" (LLM'lerle akıl yürütmeyi öğrenmek) yazısıyla tanıttı. Yazıya göre o1, karmaşık akıl yürütme yapmak üzere **pekiştirmeli öğrenmeyle** (**reinforcement learning**, **RL**) eğitilmiş bir dil modelidir ve cevap vermeden önce uzun bir iç düşünce zinciri üretir.

Pekiştirmeli öğrenme, modelin denemeler yapıp sonuçlarına göre ödül ya da ceza alarak öğrendiği bir eğitim biçimidir. Bir çocuğun bisiklete binmeyi kitaptan değil, düşe kalka öğrenmesine benzer. Akıl yürütme eğitiminde model bir problem için düşünce ve cevap üretir; cevap doğruysa (örneğin bir matematik sorusunun sonucu tutuyorsa ya da kod testlerden geçiyorsa) bu davranış güçlendirilir. Ayrıntılar ilerideki bir bölümde anlatılacak.

OpenAI'ın yazısındaki iki bulgu bu sayfanın geri kalanının da özetidir: o1'in başarısı hem eğitimde daha çok pekiştirmeli öğrenmeyle hem de kullanım sırasında daha uzun düşünmeyle artmaya devam ediyordu. Yazıdaki örnek, ABD'de lise öğrencilerine yönelik zorlu bir matematik yarışması olan AIME'nin 15 soruluk 2024 sınavıdır:

| Model ve yöntem | Çözülen soru oranı (ortalama) |
| --- | --- |
| GPT-4o | yaklaşık %12 (15 sorudan 1,8) |
| o1, soru başına tek deneme | yaklaşık %74 (15 sorudan 11,1) |
| o1, 64 denemenin ortak cevabı | %83 (15 sorudan 12,5) |
| o1, 1.000 denemenin öğrenilmiş bir puanlayıcıyla sıralanması | %93 (15 sorudan 13,9) |

Tablonun alt üç satırı aynı modele aittir. Fark yalnızca kullanım sırasında harcanan hesaptır: tek deneme, 64 deneme ya da 1.000 deneme. Bu fikre aşağıda döneceğiz.

OpenAI, ham düşünce zincirini kullanıcılara göstermemeye karar verdi. Gerekçe olarak kullanıcı deneyimini, rekabet avantajını ve düşünceyi izleyebilme imkanını saydı; bunun dezavantajları olduğunu da kabul etti. Kullanıcılar bunun yerine düşüncenin model tarafından yazılmış bir özetini görür.

### DeepSeek-R1

22 Ocak 2025'te DeepSeek, "DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning" makalesini ve model ağırlıklarını yayımladı. Makale daha sonra 2025'te Nature dergisinde de yayımlandı. Model kartına göre ekip iki model eğitti:

- **DeepSeek-R1-Zero:** Taban modele hiç denetimli ince ayar yapmadan, doğrudan büyük ölçekli pekiştirmeli öğrenme uygulandı. Model, insanların yazdığı örnek düşünceler görmeden kendi kendine uzun akıl yürütmeyi öğrendi. Ama sorunları vardı: sonsuz tekrarlar, okunması zor çıktılar ve dillerin birbirine karışması.
- **DeepSeek-R1:** Bu sorunları gidermek için pekiştirmeli öğrenmeden önce az miktarda özenle hazırlanmış başlangıç verisiyle (**cold-start data**) eğitildi. Model kartına göre matematik, kod ve akıl yürütme görevlerinde OpenAI o1 ile karşılaştırılabilir bir başarıya ulaştı.

DeepSeek-R1'in birkaç özelliği onu önemli kıldı. Ağırlıkları MIT lisansıyla, yani ticari kullanıma ve türev modellere izin veren bir lisansla yayımlandı. Modelin toplam 671 milyar parametresi var, ama her token için bunların yalnızca 37 milyarı çalışır. Bunu sağlayan yapıya [uzman karışımı](./mixture-of-experts) (**MoE**) denir. Bağlam uzunluğu 128K token'dır. Ekip ayrıca R1'in ürettiği akıl yürütme örnekleriyle Qwen2.5 ve Llama 3 tabanlı, 1,5 milyardan 70 milyar parametreye kadar altı küçük modeli eğitti. Büyük bir modelin davranışını küçük bir modele bu şekilde aktarmaya **damıtma** (**distillation**) denir. Mimarinin ayrıntıları [DeepSeek mimarisi](./deepseek-architecture) konusunda.

DeepSeek-R1, düşüncesini açıkça, `<think>` ve `</think>` etiketleri arasında yazar. Model kartı kullanım için birkaç öneri de verir: sıcaklığı 0,5 ile 0,7 arasında (önerilen 0,6) tutmak, sistem mesajı kullanmamak ve bütün talimatları kullanıcı mesajına yazmak, modelin düşünmeyi atlamaması için çıktının `<think>` ile başlamasını zorlamak. Sıcaklığın ne olduğu [Sıcaklık](./temperature) konusunda anlatılıyor.

::: tip Akılda tutun
Akıl yürüten modeller, cevabı doğrulanabilen problemlerde pekiştirmeli öğrenmeyle eğitilir: doğru cevaba götüren düşünce biçimleri ödüllendirilir. o1 bu yolu Eylül 2024'te gösterdi; DeepSeek-R1 Ocak 2025'te aynı yolu açık ağırlıklarla ve ayrıntılı bir makaleyle izledi.
:::

## Test anında hesaplama

Bir modelin başarısını artırmanın klasik yolu onu büyütmek ve daha çok veriyle eğitmektir. Bu, **eğitim anında** (**train-time**) harcanan hesabı artırmaktır. Bkz. [Ölçekleme yasaları](./scaling-laws). Akıl yürüten modeller ikinci bir yol açtı: modeli değiştirmeden, her soruda **kullanım anında** daha çok hesap harcamak. Buna **test anında hesaplama** (**test-time compute**) denir. Daha uzun düşünmek, aynı soruyu birkaç kez çözdürüp sonuçları karşılaştırmak ya da adayları bir puanlayıcıyla sıralamak bu hesabı artırmanın yollarıdır.

Ağustos 2024'te Snell ve arkadaşlarının yayımladığı bir çalışma, bu hesabın akıllıca dağıtılmasının ne kadar etkili olabileceğini gösterdi. Yazarlar hesabı her prompt'un zorluğuna göre ayarlayan bir stratejinin, yalnızca N cevap üretip en iyisini seçen yönteme göre 4 kattan fazla verimli olduğunu buldu. Toplam hesabın eşitlendiği bir karşılaştırmada, küçük modelin anlamlı bir başarı oranı yakaladığı problemlerde test anında hesaplama kullanan küçük bir model, 14 kat büyük bir modeli geçti.

### Python'da çoğunluk oyu

Test anında hesaplamanın en basit biçimini bir simülasyonla görelim: aynı soruyu birkaç kez çözdürüp en sık çıkan cevabı seçmek. Buna **çoğunluk oyu** (**majority voting**) denir. Yukarıdaki o1 tablosundaki "64 denemenin ortak cevabı" satırı da bu fikre dayanır.

Simülasyonda gerçek bir model yok. 1.000 oyuncak problem var ve her problemin bir zorluğu var: `p`, "modelin" o soruyu tek denemede doğru çözme olasılığı. Yanlış cevapların yarısı her zaman aynı tuzağa düşüyor (doğru cevabın bir fazlası); geri kalanı dağınık. Gerçek modeller de çoğu zaman rastgele değil, belirli tipik hatalara düşer. Bütün sayılar örnek amaçlıdır.

```python
import random
from collections import Counter

rng = random.Random(2024)

def bir_deneme(problem):
    zar = rng.random()
    if zar < problem["p"]:
        return problem["cevap"]                       # doğru cevap
    if zar < problem["p"] + (1 - problem["p"]) / 2:
        return problem["cevap"] + 1                   # tipik hata: hep aynı tuzak
    return problem["cevap"] + rng.choice([-2, -1, 2]) # dağınık hatalar

def cogunluk_oyu(problem, deneme_sayisi):
    cevaplar = [bir_deneme(problem) for _ in range(deneme_sayisi)]
    return Counter(cevaplar).most_common(1)[0][0]

problemler = [
    {"cevap": rng.randint(10, 99), "p": rng.uniform(0.15, 0.8)}
    for _ in range(1000)
]

for deneme_sayisi in (1, 5, 15, 45):
    dogru = sum(cogunluk_oyu(p, deneme_sayisi) == p["cevap"] for p in problemler)
    yuzde = f"{dogru / 10:.1f}".replace(".", ",")
    token = f"{deneme_sayisi * 500:,}".replace(",", ".")
    print(f"{deneme_sayisi:>2} deneme: doğruluk %{yuzde}, soru başına ~{token} token")
```

```text
 1 deneme: doğruluk %48,1, soru başına ~500 token
 5 deneme: doğruluk %59,7, soru başına ~2.500 token
15 deneme: doğruluk %69,2, soru başına ~7.500 token
45 deneme: doğruluk %70,5, soru başına ~22.500 token
```

`rng.uniform(0.15, 0.8)` her probleme 0,15 ile 0,8 arasında rastgele bir zorluk veriyor. `Counter(cevaplar).most_common(1)[0][0]` en sık görülen cevabı döndürüyor. Her denemenin 500 token tuttuğunu varsaydık.

<LlmMajorityVoteBarsDiagram />

Sonuçta üç ders var:

1. **Daha çok hesap, daha çok doğruluk.** Model hiç değişmedi, ama tek denemeden 15 denemeye geçince doğruluk yaklaşık 21 puan arttı.
2. **Getiri azalıyor.** 15'ten 45 denemeye çıkmak, maliyeti üç katına çıkardığı halde doğruluğu bir puandan biraz fazla artırdı.
3. **Bir tavan var.** Modelin doğru cevabı tuzaktan daha seyrek verdiği sorularda, yani `p` değerinin `(1 - p) / 2` değerinden küçük olduğu, kabaca `p < 1/3` olan sorularda, çok deneme yalnızca yanlış cevabı daha emin biçimde seçer. Bu simülasyonda soruların yaklaşık %71,8'inde `p` 1/3'ten büyük; doğruluk bu tavana yaklaşıyor ama aşamıyor.

Gerçek akıl yürüten modeller çoğunluk oyundan daha incelikli yöntemler kullanır: tek bir uzun düşünce içinde farklı yollar denemek, ara sonuçları kontrol etmek, hatayı fark edip geri dönmek. Ama aynı denge geçerlidir: daha çok düşünmek daha çok token, daha uzun bekleme ve daha yüksek maliyet demektir ve getirisi bir noktadan sonra azalır.

::: tip Akılda tutun
Test anında hesaplama, modeli değiştirmeden her soruda daha çok hesap harcayarak başarıyı artırır. Getirisi önce hızlı, sonra yavaş artar; maliyet ise harcanan token'la doğru orantılı büyür.
:::

## Düşünce token'ları ve API'ler

Açık ağırlıklı akıl yürüten modellerde düşünce, çıktının içinde görünür. DeepSeek-R1 gibi modellerde onu cevaptan ayırmak sizin işinizdir. Aşağıdaki kodda `ham_cikti`, böyle bir modelin üretebileceği türden uydurma bir çıktıdır. Kod, `<think>` etiketleri arasındaki düşünceyi cevaptan ayırıyor ve ikisinin uzunluğunu karşılaştırıyor.

```python
import re

ham_cikti = """<think>
Tren saat 09.40'ta kalkıyor, yolculuk 2 saat 35 dakika sürüyor.
09.40 + 2 saat = 11.40. 11.40 + 35 dakika = 12.15.
Kontrol: 09.40'tan 12.15'e 2 saat 35 dakika var. Doğru.
</think>
Tren saat 12.15'te varır."""

eslesme = re.search(r"<think>(.*?)</think>\s*(.*)", ham_cikti, re.DOTALL)
dusunce, cevap = eslesme.group(1).strip(), eslesme.group(2).strip()

print("Kullanıcıya gösterilen:", cevap)
print("Düşünce kelimesi:", len(dusunce.split()), "| Cevap kelimesi:", len(cevap.split()))
```

```text
Kullanıcıya gösterilen: Tren saat 12.15'te varır.
Düşünce kelimesi: 31 | Cevap kelimesi: 4
```

`re.search` metinde düzenli ifadeye (**regular expression**) uyan ilk yeri bulur. `(.*?)` etiketler arasındaki her şeyi yakalar; soru işareti, mümkün olan en kısa eşleşmeyi seçtirir. `re.DOTALL` bayrağı, noktanın satır sonlarını da kapsamasını sağlar; düşünce birden çok satır olduğu için gereklidir. `group(1)` düşünceyi, `group(2)` etiketlerden sonraki cevabı verir.

Bu küçük örnekte bile düşünce cevaptan yedi kat uzun. Gerçek problemlerde düşünce yüzlerce ya da binlerce token tutabilir, cevap ise birkaç cümle kalabilir. Kullanıcı yalnızca cevabı görse de modelin ürettiği her token'ın bir bedeli vardır.

Kapalı ağırlıklı modellerin API'leri düşünceyi farklı biçimlerde ele alır. Kasım 2026 itibarıyla üç büyük sağlayıcının belgelerinde durum şöyle:

| Sağlayıcı | Düşünme miktarını ayarlama | Düşünce görünür mü? | Ücretlendirme |
| --- | --- | --- | --- |
| OpenAI | `reasoning.effort` parametresi; değerler modele göre değişir (`none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max` arasından) | Ham düşünce token'ları API'de görünmez | Çıktı token'ı olarak; bağlam penceresinde de yer kaplar |
| Anthropic (Claude) | Yeni modellerde uyarlanabilir düşünme (**adaptive thinking**) ve `effort` ayarı; eski modellerdeki `budget_tokens` ile sabit bütçe kullanımdan kalkıyor | Düşünce blokları özetlenmiş olarak döner | Çıktı token'ı olarak; yanıttaki kullanım bilgisi düşünce token'larını ayrıca gösterir |
| Google (Gemini) | `thinking_level` parametresi (`minimal`'den `xhigh`'a kadar, modele göre) | Düşünce özetleri isteğe bağlıdır, varsayılan olarak kapalıdır | Çıktı token'larına düşünce token'ları da eklenir; yalnızca özet dönse de düşüncenin tamamı ücretlendirilir |

Ayrıntılar sağlayıcıdan sağlayıcıya ve modelden modele hızla değişiyor; kullanacağınız modelin güncel belgelerine bakın. Ortak nokta şudur: düşünce gizli de olsa, özetlenmiş de olsa, ücreti ödenen ve bağlam penceresinde yer kaplayan token'lardan oluşur.

::: warning Çıktı sınırı düşünceyi de kapsar
En fazla çıktı token'ı ayarı, akıl yürüten modellerde genellikle düşünce token'larını da kapsar. Sınırı düşük tutarsanız model bütün bütçeyi düşünmeye harcayıp görünür cevabı yazamadan durabilir. OpenAI'ın belgeleri, bu durumda yanıtın görünür bir çıktı üretilmeden "incomplete" (tamamlanmamış) durumunda dönebileceğini söyler ve akıl yürüten modellerle denemeye başlarken düşünce ve çıktı için en az 25.000 token ayırmayı önerir. Gemini belgeleri de düşük bir sınırın cevabı kesebileceği konusunda uyarır. Bkz. [En fazla çıktı token'ı](./max-output-tokens).
:::

## Ne zaman akıl yürüten model kullanmalı?

Akıl yürüten modeller her işin cevabı değildir. Haziran 2025'te yayımlanan "The Illusion of Thinking" (Düşünme yanılsaması) çalışması, zorluğu ayarlanabilen bulmacalarla bu modelleri aynı hesap bütçesindeki standart modellerle karşılaştırdı ve üç bölge buldu:

| Problem zorluğu | Sonuç |
| --- | --- |
| Düşük | Standart modeller akıl yürüten modellerden daha iyi ya da onlar kadar iyi. |
| Orta | Akıl yürüten modeller belirgin biçimde üstün. |
| Yüksek | İki tür de tamamen çöküyor. |

Yazarlar ilginç bir ayrıntı da bildirdi: problem zorlaştıkça modellerin düşünmeye harcadığı çaba bir noktaya kadar artıyor, sonra kullanılmamış token bütçesi olduğu halde azalıyordu. Bu bulguların ne kadar genelleştirilebileceği tartışılıyor, ama pratik ders açık: akıl yürüten modelin avantajı, birkaç adımlık dikkatli düşünce gerektiren orta zorluktaki işlerde en büyüktür.

Kabaca şöyle karar verebilirsiniz:

| İş | Akıl yürüten model? | Neden? |
| --- | --- | --- |
| Çok adımlı matematik, mantık bulmacası | Evet | Ara adımlar ve kontrol, hatayı belirgin biçimde azaltır. |
| Zor bir hatayı bulmak, karmaşık kod yazmak | Evet | Birden çok yolu deneyip elemek gerekir. |
| Uzun bir belgeyi özetlemek, e-posta yazmak | Genellikle hayır | Düşünce az katkı sağlar, gecikme ve maliyet artar. |
| Sınıflandırma, bilgi çıkarma, kısa cevaplar | Hayır | Standart bir model daha hızlı ve ucuzdur. |
| Gerçek zamanlı sohbet, otomatik tamamlama | Hayır | Kullanıcı düşünce süresini bekleyemez. |

Prompt yazarken de farklı davranmak gerekir. OpenAI'ın akıl yürüten modeller için önerisi, her ara adımı tek tek tarif etmek yerine modele açık bir hedef, net kısıtlar ve açık bir çıktı biçimi vermektir. Model zaten adım adım düşünür; "adım adım düşün" demek çoğu zaman gereksizdir. DeepSeek-R1'in model kartı ise sistem mesajı yerine bütün talimatları kullanıcı mesajına yazmayı önerir.

::: warning Daha uzun düşünce, her zaman daha doğru cevap değildir
Düşünce bütçesini artırmak bir noktaya kadar işe yarar, sonra getirisi azalır. Model basit bir soruda gereğinden uzun düşünüp doğru bir ilk fikirden uzaklaşabilir, zor bir soruda ise ne kadar düşünürse düşünsün çözüme ulaşamayabilir. Düşünme ayarını kendi işinizdeki örneklerle deneyerek seçin; en yüksek ayarın en iyisi olduğunu varsaymayın.
:::

## Düşünce metni gerçekten modelin düşüncesi mi?

Düşünce bölümünü okumak, modelin bir cevaba nasıl ulaştığını anlamak için cazip bir yoldur. Ama bu metin, modelin iç hesabının sadık bir kaydı olmak zorunda değildir.

Mayıs 2025'te yayımlanan "Reasoning Models Don't Always Say What They Think" (Akıl yürüten modeller her zaman düşündüklerini söylemez) çalışması bunu test etti. Araştırmacılar, prompt'lara cevabı ima eden ipuçları gizledi ve modellerin bu ipuçlarını kullandığı durumlarda düşünce metninde bunu açıkça söyleyip söylemediğine baktı. Sonuç: modeller ipucunu kullandıkları örneklerin çoğunda bundan bahsetmiyordu; bahsetme oranı çoğu zaman %20'nin altındaydı. Pekiştirmeli öğrenme bu oranı önce artırıyor, sonra bir düzeyde takılıyordu.

::: danger Düşünce metnine bakarak modeli denetlediğinizi sanmayın
Düşünce bölümünü izlemek, modelin istenmeyen davranışlarını yakalamaya yardım edebilir. Ama yukarıdaki çalışmanın yazarlarına göre bu, o davranışları dışlamak için yeterli değildir; özellikle nadir ama ciddi sonuçları olan hataları güvenilir biçimde yakalayamaz. Akıl yürüten bir modelin bir eylemi neden yaptığına dair düşünce metnindeki açıklamayı kanıt saymayın. Kritik işlerde modelin çıktısını ve eylemlerini bağımsız olarak doğrulayın, yetkilerini sınırlayın. Açıklanabilirliğin genel sorunları 3. bölümdeki [Açıklanabilir yapay zeka](../03-fundamentals/explainable-ai) konusunda.
:::

::: tip Akılda tutun
Düşünce metni bir karalama kağıdıdır, bir itiraf değildir. Modelin neyi neden yaptığını anlamak için düşünceyi okuyabilirsiniz, ama güvenliği ona dayandırmayın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Akıl yürüten model | Reasoning model | Cevaptan önce uzun bir düşünce bölümü üretmek üzere eğitilmiş model. |
| Büyük akıl yürütme modeli | Large reasoning model (LRM) | Akıl yürüten modeller için kullanılan diğer ad. |
| Düşünce zinciri | Chain of thought (CoT) | Cevaba götüren ara adımların yazılı hali. |
| Düşünce zinciriyle prompt | Chain-of-thought prompting | Prompt'taki örneklere ara adımları da yazarak modeli adım adım düşünmeye yöneltmek. |
| Düşünce token'ları | Reasoning / thinking tokens | Modelin cevaptan önce ürettiği, çoğu zaman gizli ama ücretlendirilen token'lar. |
| Pekiştirmeli öğrenme | Reinforcement learning (RL) | Denemelerin sonucuna göre ödül alarak öğrenme. |
| Test anında hesaplama | Test-time compute | Modeli değiştirmeden kullanım sırasında daha çok hesap harcamak. |
| Çoğunluk oyu | Majority voting | Birden çok denemenin en sık cevabını seçmek. |
| Damıtma | Distillation | Büyük bir modelin davranışını onun çıktılarıyla küçük bir modele öğretmek. |
| Başlangıç verisi | Cold-start data | Pekiştirmeli öğrenmeden önce verilen az miktarda özenli örnek. |

## Özet

::: tip Özet
- Akıl yürüten model (LRM), cevaptan önce uzun bir düşünce bölümü üretmek ve onu doğru cevaba ulaşmak için kullanmak üzere eğitilmiş bir modeldir. Düşünce de sıradan token'lardan oluşur.
- Fikrin öncüsü, 2022'de gösterilen düşünce zinciriyle prompt yazmaktı: ara adımları yazmak, modele daha çok hesap adımı ve bir karalama kağıdı verir.
- OpenAI o1 (Eylül 2024) pekiştirmeli öğrenmeyle akıl yürütmeyi öğrendi; başarısı hem eğitimde hem kullanımda harcanan hesapla arttı. DeepSeek-R1 (Ocak 2025) aynı yolu MIT lisanslı açık ağırlıklarla izledi.
- Test anında hesaplama, modeli değiştirmeden her soruda daha çok hesap harcamaktır. Oyuncak çoğunluk oyu simülasyonunda doğruluk %48,1'den %70,5'e çıktı ama getirisi azaldı ve bir tavana takıldı.
- Düşünce token'ları API'lerde gizli ya da özetlenmiş olsa da çıktı token'ı olarak ücretlendirilir ve bağlam penceresinde yer kaplar. Çıktı sınırını düşük tutarsanız cevap hiç yazılmayabilir.
- Akıl yürüten modeller orta zorluktaki çok adımlı işlerde en çok fark yaratır; basit işlerde gereksiz, çok zor işlerde yetersiz kalabilir.
- Düşünce metni modelin iç hesabının sadık bir kaydı değildir; güvenliği ona dayandırmayın.
:::

## Kaynaklar

- [Wei ve diğerleri (2022): Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (arXiv)](https://arxiv.org/abs/2201.11903)
- [OpenAI (2024): Learning to Reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/)
- [Hugging Face: DeepSeek-R1 model kartı](https://huggingface.co/deepseek-ai/DeepSeek-R1)
- [Snell ve diğerleri (2024): Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters (arXiv)](https://arxiv.org/abs/2408.03314)
- [OpenAI API belgeleri: Reasoning models](https://developers.openai.com/api/docs/guides/reasoning)
- [Chen ve diğerleri (2025): Reasoning Models Don't Always Say What They Think (arXiv)](https://arxiv.org/abs/2505.05410)
