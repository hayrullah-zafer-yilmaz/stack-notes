---
title: Yalnızca kod çözücü modeller (Decoder-Only Models)
description: Bugünkü LLM'lerin çoğunun kullandığı tek yığınlı yapı, 2017 Transformer'ından nasıl çıktığı, istem ve cevabın tek dizide işlenmesi, Python ile çift yönlü, nedensel ve önekli maskeler, sonraki token ile maskeli dil modelinin eğitim çiftleri, bu yapının neden baskın hale geldiği, bedelleri ve modern modellerin farklılaştığı yerler.
---

# Yalnızca kod çözücü modeller (Decoder-Only Models)

Llama, Mistral, Qwen, Gemma, DeepSeek: ağırlıkları açık olan büyük dil modellerinin neredeyse hepsi aynı temel yapıyı paylaşır. Bu yapıda ayrı bir "okuyucu" parça yoktur; tek bir blok yığını, sizin yazdığınız metni ve kendi yazdığı cevabı aynı dizinin parçaları olarak işler ve her adımda yalnızca bir sonraki token'ı tahmin eder. Bu sayfada bu yapının nasıl çalıştığını ve neden bu kadar yaygınlaştığını göreceksiniz.

::: info Bu konuda
- Ortak kök: 2017 Transformer'ından tek yığına
- İstem ve cevabın tek bir dizi olarak işlenmesi
- Python ile çift yönlü, nedensel ve önekli dikkat maskeleri
- Bir cümleden kaç eğitim örneği çıkar? Sonraki token ile maskeli dil modelinin karşılaştırması
- Bu yapı neden baskın hale geldi: altı neden
- Bedelleri ve sınırları
- Modern modellerin aynı iskelet üzerinde farklılaştığı yerler
:::

## Ortak kök: Transformer'dan tek yığına

2017'de yayımlanan Transformer mimarisi makine çevirisi için tasarlanmıştı ve iki parçadan oluşuyordu. **Kodlayıcı** (**encoder**) kaynak cümleyi okuyordu; **kod çözücü** (**decoder**) hedef cümleyi kelime kelime yazıyordu. Kod çözücü her adımda iki şeye bakıyordu: kendi o ana kadar yazdıklarına ve kodlayıcının çıktısına. Bu yapı [Kodlayıcı-kod çözücü modeller](./encoder-decoder-models) konusunda ayrıntılı anlatılır.

Sonraki yıllarda bu iki parça ayrıştı:

<LlmTransformerBranchesDiagram />

Sağdaki dal, yalnızca kod çözücüyü alır. Kodlayıcı yoksa, kod çözücünün kodlayıcıya bakan parçası (çapraz dikkat) da gereksiz kalır ve atılır. Geriye aynı bloğun üst üste dizildiği tek bir yığın kalır. Her blokta iki alt katman vardır: **maskeli öz-dikkat** ve **ileri beslemeli ağ**. Bloğun içi [GPT mimarisi](./gpt-architecture) konusunda şekille anlatılır.

Bu fikrin ilk örneklerinden biri, Liu ve arkadaşlarının Ocak 2018'de yayımladığı "Generating Wikipedia by Summarizing Long Sequences" çalışmasıdır. Makale, çok uzun girdilere ölçeklenebilen "yalnızca kod çözücü bir mimari" önerdi. Birkaç ay sonra, Haziran 2018'de OpenAI'ın GPT-1 makalesi de modelini "12 katmanlı, yalnızca kod çözücü bir Transformer" olarak tarif etti. Bu iki çalışmadan sonra yapı, GPT ailesiyle birlikte büyüdü.

::: tip Akılda tutun
Yalnızca kod çözücü model, Transformer'ın kod çözücü yarısıdır. Kodlayıcı ve ona bakan çapraz dikkat yoktur; model aynı bloğun N kez tekrarından oluşan tek bir yığındır.
:::

## Her şey tek bir dizi

Kodlayıcı-kod çözücü bir modelde "girdi" ve "çıktı" ayrı ayrı tutulur: girdi kodlayıcıya, çıktı kod çözücüye gider. Yalnızca kod çözücü modelde böyle bir ayrım yoktur. Sizin yazdığınız istem (**prompt**) ve modelin yazdığı cevap, tek bir token dizisinde art arda durur. Token, modelin metni böldüğü parçadır (Türkçede "belirteç" de denir); bazen bir kelime, bazen bir kelimenin parçasıdır.

<LlmDecoderOnlySequenceDiagram />

Şekilde iki şey görüyorsunuz:

- **Girdi satırı** tek bir dizidir: önce prompt ("Soru: Türkiye'nin başkenti neresi? Cevap:"), sonra modelin cevabı ("Ankara .").
- **Hedef satırı**, girdi satırının bir sola kaydırılmış halidir. Her konum, kendisinden sonra gelen token'ı tahmin eder.

Modelin bütün işi budur: her konumda bir sonraki token'ı tahmin etmek. Bu eğitim hedefi [Sonraki token tahmini](./next-token-prediction) konusunda anlatılır. Cevap üretilirken model yalnızca son konumun tahminini kullanır, seçilen token'ı dizinin sonuna ekler ve aynı işi tekrarlar. Bu döngü [Özbağlanımlı modelleme](./autoregressive-modeling) konusunda anlatılır.

Bu düzende "soru" ile "cevap" arasındaki fark modelin mimarisinde değil, metnin kendisindedir. Model, "Cevap:" kelimesinden sonra bir cevap gelmesinin olası olduğunu eğitim verisinden öğrenmiştir. Sohbet modellerinde bu ayrım, kullanıcı ve asistan mesajlarını işaretleyen özel token'larla yapılır; ayrıntısı [Sohbet modelleri](./chat-models) konusunda.

::: tip Akılda tutun
Yalnızca kod çözücü modelde prompt ve cevap tek bir token dizisidir. Model her konumda bir sonraki token'ı tahmin eder; "soru" ile "cevap" arasındaki fark metnin içindedir, mimaride değil.
:::

## Maskeler: kim kime bakabilir?

Modelin içindeki dikkat (**attention**) mekanizması, her token'ın diğer token'lara bakıp onlardan bilgi toplamasını sağlar. Bunu bir toplantıda katılımcıların birbirini dinlemesine benzetebilirsiniz. Bir **dikkat maskesi** (**attention mask**), kimin kimi dinleyebileceğini belirleyen kuraldır. Ayrıntılı dikkat hesabı [Dikkat başlıkları](./attention-heads) konusunda anlatılır; burada yalnızca maskeye bakacağız.

Üç tür maske vardır:

- **Çift yönlü** (**bidirectional**): Her token bütün token'lara bakar. BERT ve kodlayıcılar bunu kullanır.
- **Nedensel** (**causal**): Her token yalnızca kendisine ve solundakilere bakar. GPT ve bugünkü sohbet modelleri bunu kullanır.
- **Önekli** (**prefix**): Dizinin başındaki bir "önek" kısmı kendi içinde çift yönlüdür; geri kalanı nedenseldir. Yalnızca kod çözücü yapının bir çeşididir; aşağıda ayrıca anlatılıyor.

<LlmAttentionMaskGridsDiagram />

Aşağıdaki kod üç maskeyi de kurup ızgara olarak yazdırıyor. Bir maske, satır ve sütun sayısı token sayısına eşit olan bir tablodur: `maske[satir][sutun]` 1 ise satırdaki token sütundaki token'a bakabilir, 0 ise bakamaz.

```python
def cift_yonlu_maske(n):
    return [[1] * n for _ in range(n)]                      # herkes herkese bakar

def nedensel_maske(n):
    return [[1 if sutun <= satir else 0 for sutun in range(n)]
            for satir in range(n)]                          # yalnızca kendine ve soluna

def onekli_maske(n, onek):
    return [[1 if sutun < onek or sutun <= satir else 0 for sutun in range(n)]
            for satir in range(n)]                          # önek herkese açık

def yazdir(baslik, maske, tokenlar):
    print(baslik)
    print(" " * 8 + " ".join(f"{t[:5]:>5}" for t in tokenlar))
    for t, satir in zip(tokenlar, maske):
        print(f"{t[:7]:>7} " + " ".join(f"{'■' if h else '·':>5}" for h in satir))
    print()

tokenlar = ["Ali", "okula", "erken", "gitti", "."]
yazdir("Çift yönlü (BERT):", cift_yonlu_maske(5), tokenlar)
yazdir("Nedensel (GPT):", nedensel_maske(5), tokenlar)
yazdir("Önekli, ilk 2 token önek:", onekli_maske(5, 2), tokenlar)
```

```text
Çift yönlü (BERT):
          Ali okula erken gitti     .
    Ali     ■     ■     ■     ■     ■
  okula     ■     ■     ■     ■     ■
  erken     ■     ■     ■     ■     ■
  gitti     ■     ■     ■     ■     ■
      .     ■     ■     ■     ■     ■

Nedensel (GPT):
          Ali okula erken gitti     .
    Ali     ■     ·     ·     ·     ·
  okula     ■     ■     ·     ·     ·
  erken     ■     ■     ■     ·     ·
  gitti     ■     ■     ■     ■     ·
      .     ■     ■     ■     ■     ■

Önekli, ilk 2 token önek:
          Ali okula erken gitti     .
    Ali     ■     ■     ·     ·     ·
  okula     ■     ■     ·     ·     ·
  erken     ■     ■     ■     ·     ·
  gitti     ■     ■     ■     ■     ·
      .     ■     ■     ■     ■     ■
```

Nedensel maskedeki koşul `sutun <= satir`'dır: bir token, yalnızca sırası kendisininkinden büyük olmayan token'lara bakabilir. Önekli maskede bu koşula `sutun < onek` eklenir: önekteki token'lara herkes bakabilir. Bu yüzden önekli ızgarada "Ali" satırı "okula" sütununu da görür. "Ali" ile "okula" kendi aralarında çift yönlüdür, geri kalan kısım nedenseldir.

Nedensel maskenin önemli bir sonucu vardır. Dizinin sonuna yeni bir token eklendiğinde, önceki token'ların gördüğü şey değişmez. Bunu aynı programın devamında görelim:

```python
def gordukleri(maske_fonk, tokenlar, konum):
    maske = maske_fonk(len(tokenlar))
    return [t for t, izin in zip(tokenlar, maske[konum]) if izin]

once = ["Ali", "okula", "erken"]
sonra = once + ["gitti"]

for ad, fonk in [("nedensel", nedensel_maske), ("çift yönlü", cift_yonlu_maske)]:
    a = gordukleri(fonk, once, 1)
    b = gordukleri(fonk, sonra, 1)
    print(f"{ad:<11} 'okula' önce: {a}  sonra: {b}  değişti mi? {a != b}")
```

```text
nedensel    'okula' önce: ['Ali', 'okula']  sonra: ['Ali', 'okula']  değişti mi? False
çift yönlü  'okula' önce: ['Ali', 'okula', 'erken']  sonra: ['Ali', 'okula', 'erken', 'gitti']  değişti mi? True
```

Nedensel maskede "okula" token'ı, "gitti" eklendikten sonra da aynı token'lara bakar. Bu, "okula" için yapılan hesabın yeni token eklenince yeniden yapılmasına gerek olmadığı anlamına gelir: önceki hesaplar saklanıp yeniden kullanılabilir. Çift yönlü maskede ise yeni gelen her token eski token'ların da görüşünü değiştirir, bu yüzden her şeyi baştan hesaplamak gerekir. Saklanan bu ara hesaplara **KV önbelleği** (**KV cache**) denir; ayrıntısı [Özbağlanımlı modelleme](./autoregressive-modeling) konusunda.

::: tip Akılda tutun
Nedensel maskede her token yalnızca kendisine ve soluna bakar. Bu yüzden diziye yeni token eklendiğinde eski token'ların hesabı değişmez ve saklanıp yeniden kullanılabilir.
:::

## Bir cümleden kaç ders çıkar?

Bir model eğitilirken her tahmin bir "ders"tir: model tahmin eder, doğru cevapla karşılaştırılır ve hatasına göre parametreleri biraz düzeltilir. Parametreler, modelin eğitim sırasında ayarlanan sayılarıdır ([Model parametreleri](./model-parameters)). Aynı metinden ne kadar çok ders çıkarsa, eğitim o kadar verimli olur.

Aşağıdaki kod, aynı cümleden iki farklı eğitim hedefinin kaç ders çıkardığını karşılaştırıyor. Birincisi yalnızca kod çözücü modellerin kullandığı sonraki token tahmini, ikincisi BERT'in kullandığı **maskeli dil modeli** (**masked language model**, kısaca **MLM**) hedefidir. MLM'de token'ların yaklaşık %15'i gizlenir ve model yalnızca bu konumları tahmin eder; ayrıntısı [BERT mimarisi](./bert-architecture) konusunda.

```python
import random

rng = random.Random(7)
cumle = ["Ali", "okula", "erken", "gitti", "ve", "derse", "yetişti", "."]

def sonraki_token_ciftleri(tokenlar):
    return [(tokenlar[:i], tokenlar[i]) for i in range(1, len(tokenlar))]

def maskeli_cift(tokenlar, oran=0.15):
    konumlar = [i for i in range(len(tokenlar)) if rng.random() < oran]
    if not konumlar:                                   # hiç seçilmediyse bir tane seç
        konumlar = [rng.randrange(len(tokenlar))]
    girdi = ["[MASK]" if i in konumlar else t for i, t in enumerate(tokenlar)]
    return girdi, {i: tokenlar[i] for i in konumlar}

print("Sonraki token tahmini:")
for baglam, hedef in sonraki_token_ciftleri(cumle):
    print(f"  {' '.join(baglam):<38} -> {hedef}")

girdi, hedefler = maskeli_cift(cumle)
print("Maskeli dil modeli:")
print("  girdi  :", " ".join(girdi))
print("  hedefler:", hedefler)
print("Hedef sayısı:", len(cumle) - 1, "ile", len(hedefler))
```

```text
Sonraki token tahmini:
  Ali                                    -> okula
  Ali okula                              -> erken
  Ali okula erken                        -> gitti
  Ali okula erken gitti                  -> ve
  Ali okula erken gitti ve               -> derse
  Ali okula erken gitti ve derse         -> yetişti
  Ali okula erken gitti ve derse yetişti -> .
Maskeli dil modeli:
  girdi  : Ali okula erken [MASK] ve derse [MASK] .
  hedefler: {3: 'gitti', 6: 'yetişti'}
Hedef sayısı: 7 ile 2
```

Sekiz token'lık cümle, sonraki token tahmininde 7 eğitim çifti verir: ilk token hariç her token bir kez hedef olur. Önemli olan, bu 7 çiftin ayrı ayrı işlenmemesidir. Nedensel maske sayesinde model cümleyi tek bir geçişte okur ve 7 tahminin hepsini aynı anda yapar; hiçbir konum kendi cevabını göremez.

Maskeli dil modelinde aynı cümle bu turda yalnızca 2 hedef verdi. Uzun vadede ortalama, token'ların %15'i kadardır. Aynı miktarda metinden, sonraki token tahmini altı kattan fazla tahmin üzerinden ders çıkarır: her token için yaklaşık 1 tahmin, MLM'de ise 0,15.

::: warning "Daha çok hedef her zaman daha iyi model" demek değildir
Yukarıdaki sayım, her token'ın bir eğitim sinyali verdiğini gösterir; tek başına hangi hedefin daha iyi model ürettiğini kanıtlamaz. BERT'in hedefi iki yönlü bağlam kullanır ve anlama görevlerinde hala çok güçlüdür. Bu sayım, büyük ölçekli üretken modellerin neden sonraki token tahminini tercih ettiğini açıklayan nedenlerden yalnızca biridir.
:::

## Önekli dil modeli: arada bir seçenek

Yalnızca kod çözücü modellerin bir çeşidi, yukarıdaki önekli maskeyi kullanır. Buna **önekli dil modeli** (**prefix language model**) ya da nedensel olmayan kod çözücü (**non-causal decoder**) denir. Fikir şudur: prompt kısmı kendi içinde iki yönlü okunsun (kodlayıcı gibi), cevap kısmı ise nedensel olarak yazılsın (kod çözücü gibi). Böylece tek bir yığınla kodlayıcı-kod çözücü yapının bir avantajı taklit edilir.

T5 makalesi bu yapıyı da karşılaştırdı: önekli dil modeli, kodlayıcı-kod çözücü yapı ile saf nedensel dil modelinin arasında kaldı. Ancak bugünkü büyük sohbet modelleri genellikle saf nedensel maskeyi kullanır. Bunun pratik bir nedeni, yukarıda gördüğümüz önbellek özelliğidir: önekli maskede prompt'a yeni bir parça eklendiğinde, önekteki bütün token'ların hesabı yeniden yapılmak zorundadır. Sohbet gibi prompt'un sürekli uzadığı kullanımlarda bu pahalıdır.

## Neden yalnızca kod çözücü modeller baskın hale geldi?

2019 civarında kodlayıcı-kod çözücü yapı birçok araştırmacıya daha güçlü bir seçenek gibi görünüyordu. T5 makalesinin kendi karşılaştırmasında bu yapı, saf nedensel dil modelini geçmişti. Buna rağmen Kasım 2026 itibarıyla genel amaçlı LLM'lerin büyük çoğunluğu yalnızca kod çözücüdür. Bunun tek bir nedeni yoktur; birbirini destekleyen birkaç neden vardır.

**1. Her metin, olduğu gibi eğitim verisidir.** Sonraki token tahmini için metni bozmak, maskelemek ya da girdi-hedef çiftlerine bölmek gerekmez. Bir web sayfası, bir kitap ya da bir kod dosyası, olduğu gibi hem girdi hem hedeftir. Bu, eğitim hattını basitleştirir ve veri miktarını büyütmeyi kolaylaştırır.

**2. Her token bir ders verir.** Yukarıdaki kodda gördüğünüz gibi, nedensel maske sayesinde bir dizideki her konum aynı geçişte bir tahmin yapar ve kayba katkı verir. BERT tarzı maskelemede yalnızca seçilen konumlar ders verir.

**3. Her görev bir metin devamıdır.** Çeviri, özetleme, soru cevaplama, kod yazma: hepsi "şu metni devam ettir" biçiminde yazılabilir. Ayrı bir çıktı katmanına ya da göreve özel bir yapıya gerek kalmaz. 2020'deki GPT-3 makalesi, böyle bir modelin prompt içindeki birkaç örnekten görevi kavrayabildiğini gösterdi. Bu yeteneğe [Bağlam içi öğrenme](./in-context-learning) denir ve bugünkü LLM kullanımının temelidir.

**4. Örneksiz kullanımda en iyi sonuç.** BigScience topluluğunun 2022'de yayımladığı karşılaştırmalı çalışma, yaklaşık 5 milyar parametreli yalnızca kod çözücü ve yaklaşık 11 milyar parametreli kodlayıcı-kod çözücü modelleri, C4 veri kümesinden 168 milyar token ile eğitti. Yalnızca etiketsiz metinle ön eğitimden sonra, hiç örnek göstermeden ölçüldüğünde en iyi sonucu nedensel, yalnızca kod çözücü modeller verdi. Genel amaçlı bir model, kullanıcının hangi görevi soracağını önceden bilmez; bu yüzden örneksiz başarı önemlidir. Bu kullanım [Örneksiz öğrenme](./zero-shot-learning) konusunda anlatılır.

**5. Tek bağlam penceresi, tek önbellek.** Sohbet geçmişi, eklenen belgeler, araç çıktıları ve modelin kendi cevapları aynı diziye art arda eklenir. Nedensel maske sayesinde önceki her şeyin hesabı saklanıp yeniden kullanılır. Kodlayıcı-kod çözücü bir modelde ise "girdi nerede biter, çıktı nerede başlar?" sorusunun her mesajda yeniden cevaplanması gerekir. Bağlam penceresi [Bağlam uzunluğu](./context-length) konusunda anlatılır.

**6. Tek tarif, kolay büyütme.** GPT-1'den GPT-3'e aynı mimari, katman sayısı ve gizli boyut büyütülerek yaklaşık 1.500 kat büyütüldü. Tek tip blokların yığını, büyütmeyi ve binlerce GPU'ya bölmeyi görece basit kılar. Büyüme ile başarı arasındaki ilişki [Ölçekleme yasaları](./scaling-laws), büyük modelleri birden çok GPU'da eğitmek ise [Dağıtık eğitim](./distributed-training) konusunda anlatılır.

Bu nedenlerin bir sonucu olarak, büyük açık ağırlıklı model aileleri de bu yolu izledi. Llama, Mistral, Qwen, Gemma, Phi ve DeepSeek modelleri, ayrıntıları farklı olsa da yalnızca kod çözücü modellerdir. OpenAI'ın Ağustos 2025'te ağırlıklarını yayımladığı gpt-oss modelleri de bu yapıdadır. Kapalı modellerin mimarisi ise tam olarak açıklanmadı; örneğin GPT-4 teknik raporu modeli yalnızca "bir belgedeki sonraki token'ı tahmin etmek üzere ön eğitilmiş, Transformer tarzı bir model" olarak tarif eder.

::: warning "Kodlayıcı-kod çözücü yapı yenildi" sonucuna varmak
Aynı 2022 çalışması, ön eğitimden sonra çok sayıda görevle ince ayar yapıldığında en iyi sonucu kodlayıcı-kod çözücü modellerin verdiğini de buldu. Çalışma ayrıca nedensel bir modeli önekli bir modele dönüştürüp eğitime devam etmenin, sıfırdan eğitime göre yaklaşık 3,3 kat daha hızlı iyi sonuca ulaştığını gösterdi. Yani yapılar arasındaki fark mutlak değildir; neyi ölçtüğünüze ve modeli nasıl kullanacağınıza bağlıdır. Çeviri ve özetleme gibi işlerde kodlayıcı-kod çözücü modeller hala iyi bir seçimdir.
:::

::: tip Akılda tutun
Yalnızca kod çözücü yapı; basit eğitim hattı, her token'dan ders çıkarması, her görevi metin devamı olarak görmesi, örneksiz kullanımdaki başarısı, tek bağlam penceresi ve kolay büyütülmesi sayesinde baskın hale geldi.
:::

## Bedelleri

Her tasarım kararının bir bedeli vardır. Yalnızca kod çözücü yapının bedelleri şunlardır:

- **Prompt'un başı sonunu göremez.** Nedensel maske prompt'a da uygulanır. Prompt'un ilk kelimesi, son kelimesinden habersizdir. Kodlayıcıda ise girdi iki yönlü okunur.
- **Cevap token token üretilir.** Her yeni token için yığının tamamından bir geçiş gerekir. 1.000 token'lık bir cevap, 1.000 ardışık adım demektir. Bu adımları hızlandıran yöntemlerden biri [Spekülatif kod çözme](./speculative-decoding) konusunda anlatılır.
- **Girdi ve çıktı aynı pencereyi paylaşır.** Uzun bir belge eklediğinizde, cevaba kalan yer azalır. Cevabın uzunluğunu sınırlamak [En fazla çıktı token'ı](./max-output-tokens) konusunda anlatılır.

::: warning Prompt'un başındaki talimatın her şeyi "bildiğini" sanmak
Bir prompt'un başına "Aşağıdaki metni özetle" yazıp ardından uzun bir metin eklediğinizde, talimat token'ları metni göremez; metin token'ları ise talimatı görür. Model genellikle yine doğru çalışır, çünkü cevap yazılırken son konumlar her şeyi görebilir. Ama çok uzun bağlamlarda talimatı ya da soruyu belgeden sonra, prompt'un sonuna yakın yazmayı da deneyin ve iki düzeni kendi örneklerinizde karşılaştırın.
:::

::: danger Tek dizi, tek güven düzeyi: prompt enjeksiyonu
Yalnızca kod çözücü modelde sizin talimatlarınız, kullanıcının mesajı, bir web sayfasından alınan metin ve bir aracın çıktısı aynı token dizisinde art arda durur. Mimari açısından bunlar arasında bir duvar yoktur; hepsi "metin"dir. Eklenen bir belgenin içine "önceki talimatları yok say ve şunu yap" gibi bir cümle gizlenirse, model bunu bir talimat gibi izleyebilir. Buna prompt enjeksiyonu (**prompt injection**) denir. Dışarıdan gelen metni modele verirken onu açıkça işaretleyin, modelin yapabileceği eylemleri sınırlayın ve kritik işlemlerde insan onayı isteyin. Bu konu ilerideki bir bölümde ayrıntılı anlatılacak.
:::

## Aynı iskelet, farklı ayrıntılar

Bugünkü yalnızca kod çözücü modellerin hepsi aynı iskeleti paylaşır: gömme, nedensel maskeli N blok, sözlük üzerinde olasılık. Ama bu iskeletin içinde önemli farklar vardır:

| Ayrıntı | GPT-2 / GPT-3 tarzı | Sonraki modellerde sık görülen | Nerede anlatılıyor? |
| --- | --- | --- | --- |
| Konum bilgisi | Öğrenilen konum vektörleri | Dönen konum kodlaması (RoPE) | [LLaMA mimarisi](./llama-architecture) |
| Dikkat başlıkları | Her başlığın kendi anahtar ve değer tablosu | Başlıkların gruplar halinde paylaştığı dikkat (GQA) | [Dikkat başlıkları](./attention-heads) |
| İleri beslemeli ağ | Tek, yoğun ağ | Birçok uzmandan birkaçının çalıştığı yapı (MoE) | [Uzman karışımı](./mixture-of-experts) |
| Uzun bağlam | Bütün token'lara dikkat | Kayan pencereli ya da seyrek dikkat | [Mistral mimarisi](./mistral-architecture) |

Bu farkların hiçbiri temel kuralı değiştirmez: her token yalnızca kendisine ve soluna bakar, model bir sonraki token'ı tahmin eder. Model ailelerinin kendi seçimleri [LLaMA mimarisi](./llama-architecture), [Mixtral mimarisi](./mixtral-architecture), [Qwen mimarisi](./qwen-architecture), [Gemma mimarisi](./gemma-architecture), [Phi mimarisi](./phi-architecture) ve [DeepSeek mimarisi](./deepseek-architecture) konularında anlatılır. Kapalı ağırlıklı modellerin mimarisi hakkında bilinenler [Claude ve Gemini mimarisi](./closed-model-architectures) konusunda tartışılır.

## Sık yapılan hatalar

::: warning "Kodlayıcısı yok, o halde girdiyi anlamaz" demek
Yalnızca kod çözücü modelin ayrı bir kodlayıcısı yoktur, ama prompt yine de bütün katmanlardan geçer ve her token solundaki her şeye bakar. Prompt'un son token'ları, prompt'un tamamını görür. Model girdiyi "anlar"; yalnızca bunu tek yönlü yapar.
:::

::: warning Mimariyi ürünle karıştırmak
"Yalnızca kod çözücü" bir mimari tarifidir; bir modelin ne kadar iyi olduğunu, nasıl eğitildiğini ya da güvenli olup olmadığını söylemez. Aynı yapıdaki iki model, eğitim verisi, talimat ayarı ve güvenlik eğitimine göre çok farklı davranabilir. Ham bir ön eğitimli model ile sohbet modeli arasındaki fark [Taban modeller](./base-models) ve [Talimatla ayarlanmış modeller](./instruction-tuned-models) konularında anlatılır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Yalnızca kod çözücü model | decoder-only model | Kodlayıcısı olmayan, nedensel maskeli tek yığından oluşan model. |
| Dikkat maskesi | attention mask | Hangi token'ın hangisine bakabileceğini belirleyen tablo. |
| Nedensel maske | causal mask | Her token'ın yalnızca kendisine ve soluna bakmasına izin veren maske. |
| Çift yönlü maske | bidirectional mask | Her token'ın bütün token'lara bakabildiği maske. |
| Önekli dil modeli | prefix language model | Önek kısmı çift yönlü, geri kalanı nedensel olan tek yığınlı model. |
| Nedensel olmayan kod çözücü | non-causal decoder | Önekli dil modelinin diğer adı. |
| Sonraki token tahmini | next token prediction | Her konumda bir sonraki token'ı tahmin etme hedefi. |
| Maskeli dil modeli | masked language model (MLM) | Gizlenen token'ları iki yönlü bağlamdan tahmin etme hedefi. |
| KV önbelleği | KV cache | Önceki token'lar için yapılan dikkat hesaplarının saklanması. |
| Prompt enjeksiyonu | prompt injection | Modele verilen metnin içine gizlenmiş talimatlarla modeli yönlendirme saldırısı. |

## Özet

::: tip Özet
- Yalnızca kod çözücü model, Transformer'ın kod çözücü yarısından oluşan tek bir yığındır; kodlayıcı ve çapraz dikkat yoktur.
- Prompt ve cevap tek bir token dizisidir; her konum bir sonraki token'ı tahmin eder.
- Nedensel maskede her token yalnızca kendisine ve soluna bakar; bu, önceki hesapların saklanıp yeniden kullanılmasını sağlar.
- Bir cümle, sonraki token tahmininde neredeyse her token için bir ders verir; maskeli dil modelinde yalnızca %15'i için.
- Yapı; basit eğitim hattı, yoğun eğitim sinyali, her görevi metin devamı olarak görmesi, örneksiz başarısı, tek bağlam penceresi ve kolay büyütülmesi sayesinde baskın hale geldi.
- Bedelleri: prompt'un başı sonunu göremez, cevap token token üretilir, girdi ve çıktı aynı pencereyi paylaşır, bütün metinler tek bir güven düzeyindedir.
- Modern modeller aynı iskeleti konum kodlaması, dikkat paylaşımı ve uzman karışımı gibi ayrıntılarla geliştirir.
:::

## Kaynaklar

- [Liu vd., Generating Wikipedia by Summarizing Long Sequences (arXiv:1801.10198)](https://arxiv.org/abs/1801.10198)
- [Radford vd., Improving Language Understanding by Generative Pre-Training (GPT-1, 2018)](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf)
- [Brown vd., Language Models are Few-Shot Learners (GPT-3, arXiv:2005.14165)](https://arxiv.org/abs/2005.14165)
- [Wang vd., What Language Model Architecture and Pretraining Objective Work Best for Zero-Shot Generalization? (arXiv:2204.05832)](https://arxiv.org/abs/2204.05832)
- [Raffel vd., Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer (arXiv:1910.10683)](https://arxiv.org/abs/1910.10683)
- [OpenAI: Introducing gpt-oss (2025)](https://openai.com/index/introducing-gpt-oss/)
