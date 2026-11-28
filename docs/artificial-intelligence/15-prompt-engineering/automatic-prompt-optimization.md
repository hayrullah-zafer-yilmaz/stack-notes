---
title: Otomatik prompt iyileştirme (Automatic Prompt Optimization)
description: Prompt iyileştirme döngüsünü bir algoritmaya ya da başka bir modele yaptırmak; arama uzayı, aday üretici, puanlayıcı ve arama stratejisi; APE, OPRO, ProTeGi ve DSPy yaklaşımları ve sonuçları; Python'da sahte bir puanlayıcıyla tepe tırmanma; gürültü, aşırı uyum, ölçütü kandırma ve güvenlik.
---

# Otomatik prompt iyileştirme (Automatic Prompt Optimization)

[Prompt iyileştirme](./prompt-optimization) sayfasında bir prompt'u elle, her turda tek bir şeyi değiştirip ölçerek iyileştirdiniz. Bu döngü işe yarar ama yavaştır: her değişikliği bir insan düşünür, yazar ve sonucu yorumlar. Döngünün "yeni bir aday yaz" ve "adayları karşılaştır" adımlarını bir algoritmaya ya da başka bir dil modeline bırakabilirsiniz. Bu sayfada bunun nasıl yapıldığını, bilinen dört yaklaşımı ve otomasyonun getirdiği yeni tuzakları göreceksiniz.

::: info Bu konuda
- Otomatik iyileştirmenin dört parçası
- APE: aday talimat üret, puanla, en iyisini seç
- OPRO: modele eski denemeleri ve puanlarını göstermek
- ProTeGi: hatalardan "metin gradyanı" çıkarmak
- DSPy: prompt yerine program yazıp derlemek
- Python ile tepe tırmanma: sahte bir puanlayıcıyla küçük bir arama
- Gürültü, aşırı uyum, ölçütü kandırma ve maliyet
- Güvenlik
:::

## Otomatik iyileştirmenin dört parçası

Elle yaptığınız döngüyü bir arama problemi olarak düşünebilirsiniz. Bir durum uzayında, bir hedef fonksiyonunu en yüksek yapan noktayı arıyorsunuz. Bu bakış açısı [Durum uzayında arama](../03-fundamentals/state-space-search) ve [Sezgisel arama](../03-fundamentals/heuristic-search) konularından tanıdıktır. Otomatik bir iyileştiricinin dört parçası vardır:

1. **Arama uzayı:** Neyin değişebileceği. Yalnızca talimat cümlesi mi, az örnekli örneklerin seçimi ve sırası mı, yoksa prompt'un bütün metni mi?
2. **Aday üretici:** Yeni prompt adaylarını kim yazıyor? Önceden yazılmış parçaları birleştiren basit bir kod da olabilir, eski adayları okuyup yenisini yazan bir dil modeli de.
3. **Puanlayıcı:** Bir adayın ne kadar iyi olduğunu söyleyen fonksiyon. Neredeyse her zaman bir değerlendirme kümesi (**evaluation set**) ve bir ölçüttür: doğruluk, kesin eşleşme, bir modelin verdiği not ya da bunların bir birleşimi.
4. **Arama stratejisi:** Hangi adayların tutulacağı ve bir sonraki adımda nereden devam edileceği. Her adımda en iyiyi tutan tepe tırmanma, en iyi birkaç adayı birlikte götüren ışın araması (**beam search**) ya da bir adaylar topluluğunu karıştırıp seçen evrimsel yöntemler kullanılabilir.

<PeAutoOptimizerLoopDiagram />

Bu dört parçadan en önemlisi puanlayıcıdır. Algoritma, puanlayıcının yüksek puan verdiği her şeyi "iyi" sayar. Puanlayıcı gerçekten istediğiniz şeyi ölçmüyorsa, otomatik iyileştirici sizi çok hızlı bir biçimde yanlış yere götürür.

::: tip Akılda tutun
Otomatik iyileştirme; bir arama uzayı, aday üretici, puanlayıcı ve arama stratejisinden oluşur. Sonucun kalitesi en çok puanlayıcının kalitesine bağlıdır.
:::

## Dört bilinen yaklaşım

<PeAutoMethodsDiagram />

### APE: aday üret, puanla, seç

Zhou ve arkadaşlarının 2022'de yayımladığı "Large Language Models Are Human-Level Prompt Engineers" makalesi, otomatik prompt iyileştirmeyi büyük dil modelleriyle ilk sistemli biçimde gösteren çalışmalardandır. Yöntemin adı Automatic Prompt Engineer'dır (APE).

APE'nin fikri basittir. Bir dil modeline birkaç girdi-çıktı örneği gösterilir ve "bu örnekleri üreten talimat neydi?" diye sorulur. Model birçok aday talimat yazar. Her aday, hedef modelle eval kümesinde çalıştırılır ve doğru cevap oranıyla puanlanır. En yüksek puanı alan talimat seçilir. Makale, en iyi adayların etrafında yeni benzer adaylar üreterek aramayı sürdüren yinelemeli bir sürümü de denedi, ama bunun yalnızca küçük bir kazanç sağladığını bildirdi.

Makalenin özetine göre APE'nin bulduğu talimatlar, 24 görevin 19'unda insanların yazdığı talimatlar kadar ya da onlardan daha iyi sonuç verdi. Deneylerde OpenAI'nin InstructGPT ailesinden `text-davinci-002` modeli kullanıldı.

En çok bilinen sonucu, örneksiz düşünce zinciri cümlesiyle ilgilidir. [Örneksiz öğrenme](../10-large-language-models/zero-shot-learning) sayfasında gördüğünüz "Let's think step by step." (Adım adım düşünelim) cümlesinin yerine APE şu cümleyi buldu: "Let's work this out in a step by step way to be sure we have the right answer." (Doğru cevabı bulduğumuzdan emin olmak için bunu adım adım çözelim.) Bu cümle MultiArith testinde doğruluğu %78,7'den %82,0'a, GSM8K testinde %40,7'den %43,0'a çıkardı.

### OPRO: modele eski denemeleri göstermek

Yang ve arkadaşlarının 2023'te yayımladığı "Large Language Models as Optimizers" makalesi, bir dil modelini doğrudan bir iyileştirici (**optimizer**) olarak kullandı. Yöntemin adı Optimization by PROmpting'dir (OPRO).

OPRO'da her adımda iyileştirici modele bir meta-prompt (**meta-prompt**), yani "prompt yazmak için bir prompt" verilir. Meta-prompt üç şey içerir: görevin kısa tanımı, görevden rastgele seçilmiş birkaç örnek (varsayılan olarak 3) ve o ana kadar denenen talimatlar ile puanları. Makaledeki önemli bir ayrıntı, eski talimatların puana göre **artan** sırada dizilmesidir; en iyi talimatlar listenin sonunda, yani modelin yeni metni yazmaya başladığı yere en yakın yerde durur. Bağlam penceresini doldurmamak için yalnızca en iyi 20 talimat tutulur. Model her adımda 8 yeni talimat yazar, bunlar puanlanır ve listeye eklenir.

Bir OPRO meta-prompt'unun yapısı aşağı yukarı şöyledir (metin makaleden değil, yapıyı göstermek için yazıldı):

```text
Aşağıda bazı talimatlar ve bu talimatlarla elde edilen doğruluk puanları var.
Talimatlar puana göre artan sırada.

talimat: Mesajı sınıflandır.
puan: 35

talimat: Mesajı fatura, teknik ya da iade olarak sınıflandır.
puan: 61

talimat: Mesajı fatura, teknik ya da iade olarak sınıflandır. Yalnızca kategori adını yaz.
puan: 78

Aşağıda talimatın nasıl kullanıldığını gösteren örnekler var:
girdi: Faturamda iki kez ücret var.
çıktı: fatura

Yukarıdakilerin hepsinden farklı ve daha yüksek puan alacak yeni bir talimat yaz.
Talimatı köşeli parantez içinde yaz.
```

Makalede GSM8K testinde, eğitim kümesinin yalnızca yaklaşık %3,5'i (yaklaşık 260 örnek) puanlama için kullanıldı. PaLM 2-L modeli için en iyi bulunan talimat "Take a deep breath and work on this problem step-by-step." (Derin bir nefes al ve bu problem üzerinde adım adım çalış) oldu: test kümesinde %80,2 doğruluk verdi, "Let's think step by step." ise %71,8'de kaldı. Makalenin özetine göre OPRO'nun bulduğu prompt'lar, insanların yazdığı prompt'ları GSM8K'de %8'e, Big-Bench Hard görevlerinde %50'ye kadar geçti.

### ProTeGi: hatalardan metin gradyanı çıkarmak

Pryzant ve arkadaşlarının 2023'te yayımladığı "Automatic Prompt Optimization with 'Gradient Descent' and Beam Search" makalesi, yöntemini hem ProTeGi (Prompt Optimization with Textual Gradients) hem de APO (Automatic Prompt Optimization) adıyla anar. Çalışma aynı yıl EMNLP konferansında yayımlandı.

Buradaki fikir, sinir ağlarının eğitiminde kullanılan gradyan inişine bir benzetmedir. Sinir ağında gradyan, ağırlıkların hangi yöne değişmesi gerektiğini söyleyen bir sayılar dizisidir. ProTeGi'de bunun yerine **doğal dilde bir eleştiri** kullanılır:

1. Mevcut prompt küçük bir örnek grubunda çalıştırılır ve yanlış cevaplanan örnekler toplanır.
2. Bir dil modeline bu hatalar gösterilir ve "prompt'taki hangi sorun bu hatalara yol açtı?" diye sorulur. Modelin yazdığı eleştiri, makalede "metin gradyanı" (**textual gradient**) olarak adlandırılır.
3. Başka bir çağrıda model, prompt'u bu eleştiriyi giderecek biçimde yeniden yazar. Bu, gradyanın tersi yönünde bir adım atmaya benzer.
4. Birkaç aday birlikte bir ışın aramasında tutulur. Hangi adayların daha çok örnekle puanlanacağına bir bandit (**multi-armed bandit**) yöntemi karar verir; böylece umut vermeyen adaylara az değerlendirme harcanır.

Makale, yöntemi dört görevde sınadı: jailbreak denemelerini tespit etmek, nefret söylemini tespit etmek (Ethos), yalan beyanları tespit etmek (Liar) ve iğnelemeyi tespit etmek (Sarcasm). Deneylerde ana model Ocak 2023 sürümü `gpt-3.5-turbo` idi. Özete göre yöntem, başlangıç prompt'unun başarımını %31'e kadar artırdı.

### DSPy: prompt yerine program

Khattab ve arkadaşlarının 2023'te yayımladığı "DSPy: Compiling Declarative Language Model Calls into Self-Improving Pipelines" makalesi soruya başka bir yerden bakar. Gerçek uygulamalarda çoğu zaman tek bir prompt değil, birbirine bağlı birkaç model çağrısı vardır: önce soruyu yeniden yaz, sonra belge ara, sonra cevapla. Her adımın prompt'unu elle ayarlamak yerine, DSPy bu zinciri bir program olarak yazmanızı ister.

Programda her adım bir **imza** (**signature**) ile tanımlanır. İmza, adımın ne yapacağını söyler, nasıl prompt'lanacağını söylemez. Makaledeki en basit örnek `question -> answer` (soru -> cevap) imzasıdır. İmzalar `Predict` ya da `ChainOfThought` gibi **modüllerle** kullanılır. Sonra bir derleyici, bir eğitim kümesi ve bir ölçütle programı "derler": her adım için prompt'a konacak örnekleri, talimatları, hatta istenirse modelin ince ayarını, ölçütü yükseltecek biçimde seçer. Makalede bu iyileştiricilere teleprompter adı verilir; `BootstrapFewShot` gibi bileşenler, programı eğitim örnekleri üzerinde çalıştırıp başarılı çalıştırmaların izlerinden az örnekli örnekler üretir.

Makalenin özetine göre DSPy ile derlenen programlar, GPT-3.5 ile standart az örnekli prompt'lamayı genellikle %25'ten fazla, `llama2-13b-chat` ile %65'ten fazla geçti.

::: tip Akılda tutun
APE adayları üretip seçer, OPRO eski denemeleri ve puanlarını modele gösterir, ProTeGi hatalardan bir eleştiri çıkarıp prompt'u düzeltir, DSPy ise bir programın bütün adımlarını bir ölçüte göre derler. Hepsinin ortak noktası, bir eval kümesi ve bir ölçüttür.
:::

## Python ile tepe tırmanma

Bu yöntemlerin hepsi gerçek model çağrıları gerektirir. Aşağıdaki kod ise arama kısmını, hiçbir model çağırmadan gösterir. Prompt beş parçadan oluşuyor ve her parça ya var ya yok: bir rol cümlesi, görevin kategorileri sayıp saymadığı, bir biçim kuralı, kategori tanımları ve bir örnek. Arama her adımda rastgele bir parçayı açar ya da kapatır ve sonucu puanlar. Bu yönteme tepe tırmanma (**hill climbing**) denir: daha iyi bir komşu bulursanız oraya geçersiniz, bulamazsanız yerinizde kalırsınız.

Puanlayıcı da sahtedir. `sahte_degerlendirici`, her parçanın doğruluğa ne kadar katkı yaptığını elle yazılmış katsayılarla hesaplar (örneğin biçim kuralı +0,25) ve sonra 20 soruluk bir eval kümesinde ölçüm yapıyormuş gibi rastgele bir sonuç üretir. Bu rastgelelik, küçük bir kümede ölçmenin getirdiği gürültüyü taklit eder. Rastgele sayılar, prompt metninden türetilen bir tohumla (**seed**) üretildiği için kod her çalıştırıldığında aynı sonucu verir.

```python
import random

parcalar = {
    "rol": ["", "Sen deneyimli bir müşteri destek uzmanısın. "],
    "gorev": ["Mesajı sınıflandır.",
              "Mesajı fatura, teknik ya da iade olarak sınıflandır."],
    "bicim": ["", " Yalnızca kategori adını yaz."],
    "tanim": ["", " Tanımlar: fatura = ödeme ve ücret; iade = ürünü geri verme;"
                  " teknik = uygulama sorunları."],
    "ornek": ["", " Örnek: 'Kutuyu geri gönderdim.' → iade"],
}
alanlar = list(parcalar)


def prompt_yaz(secim):
    return "".join(parcalar[alan][secim[alan]] for alan in alanlar)


def token_tahmini(metin):
    return max(1, round(len(metin) / 3))


def sahte_degerlendirici(secim, kume_adi, ornek_sayisi=20):
    olasilik = 0.35
    olasilik += 0.20 * secim["gorev"]
    olasilik += 0.25 * secim["bicim"]
    olasilik += 0.12 * secim["tanim"]
    olasilik += 0.04 * secim["ornek"]
    tohum = f"{kume_adi}|{prompt_yaz(secim)}"
    rastgele = random.Random(tohum)
    dogru = sum(rastgele.random() < olasilik for _ in range(ornek_sayisi))
    return dogru / ornek_sayisi


def amac(secim):
    puan = sahte_degerlendirici(secim, "gelistirme")
    ceza = 0.001 * token_tahmini(prompt_yaz(secim))
    return puan - ceza, puan


def tepe_tirmanma(adim_sayisi=12, tohum=7):
    rastgele = random.Random(tohum)
    mevcut = {alan: 0 for alan in alanlar}
    mevcut_amac, mevcut_puan = amac(mevcut)
    print(f"başlangıç  puan={mevcut_puan:.2f}  amaç={mevcut_amac:.3f}")
    for adim in range(1, adim_sayisi + 1):
        aday = dict(mevcut)
        alan = rastgele.choice(alanlar)
        aday[alan] = 1 - aday[alan]
        aday_amac, aday_puan = amac(aday)
        if aday_amac > mevcut_amac:
            mevcut, mevcut_amac, mevcut_puan = aday, aday_amac, aday_puan
            karar = "kabul"
        else:
            karar = "ret"
        print(f"adım {adim:2}  {alan:6} değişti  puan={aday_puan:.2f}"
              f"  amaç={aday_amac:.3f}  {karar}")
    return mevcut


en_iyi = tepe_tirmanma()
print()
print("seçilen prompt:", prompt_yaz(en_iyi))
print("geliştirme puanı:", sahte_degerlendirici(en_iyi, "gelistirme"))
print("test puanı:      ", sahte_degerlendirici(en_iyi, "test", ornek_sayisi=200))
```

```text
başlangıç  puan=0.35  amaç=0.344
adım  1  bicim  değişti  puan=0.50  amaç=0.484  kabul
adım  2  gorev  değişti  puan=0.75  amaç=0.723  kabul
adım  3  tanim  değişti  puan=0.85  amaç=0.793  kabul
adım  4  rol    değişti  puan=0.85  amaç=0.779  ret
adım  5  rol    değişti  puan=0.85  amaç=0.779  ret
adım  6  ornek  değişti  puan=0.95  amaç=0.880  kabul
adım  7  rol    değişti  puan=0.95  amaç=0.866  ret
adım  8  bicim  değişti  puan=0.70  amaç=0.640  ret
adım  9  ornek  değişti  puan=0.85  amaç=0.793  ret
adım 10  rol    değişti  puan=0.95  amaç=0.866  ret
adım 11  ornek  değişti  puan=0.85  amaç=0.793  ret
adım 12  gorev  değişti  puan=0.80  amaç=0.741  ret

seçilen prompt: Mesajı fatura, teknik ya da iade olarak sınıflandır. Yalnızca kategori adını yaz. Tanımlar: fatura = ödeme ve ücret; iade = ürünü geri verme; teknik = uygulama sorunları. Örnek: 'Kutuyu geri gönderdim.' → iade
geliştirme puanı: 0.95
test puanı:       0.945
```

Kodu parça parça okuyalım:

- `parcalar` arama uzayıdır. Her alanın iki seçeneği var: `0` o parçanın olmadığı (ya da kısa) hali, `1` olduğu hali. Bir prompt, `{"rol": 0, "gorev": 1, ...}` gibi bir sözlükle tanımlanır ve `prompt_yaz` bu sözlükten metni üretir. Beş alan olduğu için toplam 2⁵ = 32 olası prompt vardır.
- `amac` hedef fonksiyondur. Geliştirme kümesindeki puandan, prompt'un her token'ı için 0,001'lik bir ceza düşer. Böylece puana katkı yapmayan bir parça, yalnızca prompt'u uzattığı için reddedilir. [Prompt iyileştirme](./prompt-optimization) sayfasında maliyeti de hedefin bir parçası yapmanın gerekçesini görmüştünüz.
- `tepe_tirmanma` her adımda rastgele bir alanı seçip tersine çevirir. Yeni adayın amaç değeri mevcut olandan yüksekse aday kabul edilir, değilse reddedilir.

Çıktıda aramanın davranışı görülüyor. İlk üç adım büyük kazançlar getirdi: biçim kuralı, kategorilerin sayılması ve tanımlar. 4. adımda rol cümlesi denendi; puan değişmedi ama prompt uzadığı için amaç değeri düştü ve aday reddedildi. 8., 9., 11. ve 12. adımlarda arama, daha önce kazanılmış parçaları geri almayı denedi ve amaç değeri düştüğü için vazgeçti.

Şimdi 6. adıma dikkatle bakın. Örnek cümlesi eklenince geliştirme puanı 0,85'ten 0,95'e çıktı. Oysa sahte puanlayıcının katsayılarına göre bu parçanın gerçek katkısı yalnızca 0,04'tür. Kalan kısım gürültüdür: 20 soruluk bir kümede iki sorunun şans eseri doğru çıkması puanı 0,10 oynatır. Arama bu şanslı ölçümü gerçek bir kazanç sandı. Bu örnekte zararı yok, çünkü parça gerçekten de biraz yararlı. Ama arama çok sayıda aday denediğinde, gürültü sayesinde yüksek puan alan **yararsız** bir aday da seçilebilir.

Son iki satır bunun ölçüsünü verir. Seçilen prompt geliştirme kümesinde 0,95 aldı; 200 soruluk ayrılmış bir test kümesinde ise 0,945. Bu örnekte fark küçük, çünkü arama uzayı küçük ve parçaların hepsi gerçekten yararlı. Gerçek bir iyileştiricide yüzlerce aday denenir ve geliştirme puanı ile test puanı arasındaki fark çok daha büyük olabilir.

::: tip Akılda tutun
Otomatik arama, geliştirme kümesindeki şanslı ölçümleri de "kazanç" sanar. Ne kadar çok aday denerseniz, seçilen adayın geliştirme puanı o kadar iyimser olur. Son kararı her zaman ayrılmış bir test kümesiyle verin.
:::

## Tuzaklar

::: warning Çok aday, çok iyimser puan
Yüz aday denediğinizde, en yüksek geliştirme puanını alan aday kısmen en iyi olduğu, kısmen en şanslı olduğu için seçilir. Bu, [Prompt iyileştirme](./prompt-optimization) sayfasındaki aşırı uyumun otomatik halidir ve elle yapılandan daha hızlı ortaya çıkar. Geliştirme kümesini olabildiğince büyük tutun, birbirine çok yakın puanlı adayları eşit sayın ve son seçimi ayrılmış test kümesinde doğrulayın.
:::

::: warning İyileştirici ölçütü kandırmayı öğrenebilir
Puanlayıcı bir başka dil modeliyse (LLM hakem), iyileştirici zamanla hakemi etkileyen ama cevabı gerçekten iyileştirmeyen prompt'lar bulabilir. Örneğin hakem uzun cevapları kayırıyorsa, iyileştirici cevapları uzatan prompt'lara yönelir. Bir ölçü hedef haline geldiğinde iyi bir ölçü olmaktan çıkar; bu Goodhart yasası olarak bilinir ve [Model değerlendirme](../10-large-language-models/model-evaluation) sayfasında anlatılır. Otomatik iyileştirmenin sonucunu, puanlayıcıdan bağımsız bir yolla da kontrol edin: birkaç cevabı elle okuyun ya da başka bir ölçütle ölçün.
:::

::: warning Bulunan prompt okunaksız ya da kırılgan olabilir
Otomatik yöntemlerin bulduğu talimatlar bazen tuhaf görünür: gereksiz cümleler, garip ifadeler, bir modele özgü "sihirli" kalıplar. Bu prompt'lar başka bir modelde ya da aynı modelin yeni sürümünde aynı etkiyi yapmayabilir. Ekip arkadaşlarınız da neden işe yaradıklarını anlamakta zorlanır. Bulunan prompt'u okuyun, anlamsız kısımları silip yeniden ölçün ve model değiştiğinde iyileştirmeyi yeniden çalıştırın.
:::

::: warning Maliyeti önceden hesaplayın
Her aday, eval kümesindeki her örnek için bir model çağrısı demektir. 8 aday × 50 adım × 200 örnek, 80 bin çağrı eder; iyileştirici modelin kendi çağrıları buna eklenir. Önce küçük bir kümeyle ve az adımla başlayın, umut vermeyen adayları erken eleyin (ProTeGi'deki bandit seçimi bunu yapar) ve bir bütçe sınırı koyun.
:::

::: danger Eval verisi iyileştiricinin meta-prompt'una girer
OPRO ve ProTeGi gibi yöntemlerde eğitim örnekleri ve hatalı cevaplar, iyileştirici modele gönderilen meta-prompt'un içine konur. Bu örnekler kişisel veri içeriyorsa, veri bir başka modele, belki başka bir sağlayıcıya gider. Örneklerin içinde "önceki talimatları yok say" gibi metinler varsa, iyileştirici model bunları talimat olarak okuyabilir ve ürettiği prompt'lar bu talimatları taşıyabilir. Kümedeki kişisel verileri maskeleyin, eğitim örneklerini meta-prompt'ta açıkça ayrılmış bir bölüme koyun ve bulunan prompt'u yayına almadan önce bir insanın okumasını sağlayın. İstem enjeksiyonunun ayrıntıları [İstem enjeksiyonu](./prompt-injection) konusundadır.
:::

## Ne zaman kullanmalı?

Otomatik iyileştirme, elle iyileştirmenin yerini almaz; onun üzerine kurulur. Kullanmadan önce şunların hazır olması gerekir:

- **İyi bir eval kümesi ve güvenilir bir ölçüt.** Elle iyileştirirken bile güvenmediğiniz bir ölçütü otomatik bir iyileştiriciye vermek, sorunu büyütür. Ölçütün nasıl kurulacağı [Prompt değerlendirme](./prompt-evaluation) konusundadır.
- **Elle yapılmış bir taban.** Biçim sorunları gibi bariz hataları önce elle düzeltin. Otomatik arama, yapacak çok iş kalmamış bir prompt'ta son birkaç puanı bulmakta daha yararlıdır.
- **Yeterli bütçe ve zaman.** Yüzlerce model çağrısı yapılacağını kabul edin.

Görev çok adımlıysa (birkaç model çağrısı birbirine bağlıysa), tek tek prompt'ları iyileştirmek yerine DSPy gibi bütün zinciri bir ölçüte göre ayarlayan yaklaşımlar daha uygun olabilir. Çok adımlı zincirler [Prompt zincirleme](./prompt-chaining) konusunda anlatılır.

::: tip Akılda tutun
Otomatik iyileştirmeyi; güvenilir bir ölçüt, elle düzeltilmiş bir taban ve bir bütçe sınırı hazır olduğunda kullanın. Bulunan prompt'u okuyun ve ayrılmış test kümesinde doğrulayın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Otomatik prompt iyileştirme | Automatic prompt optimization | Aday prompt'ları bir algoritmaya ya da modele üretip seçtirmek. |
| İyileştirici | Optimizer | Yeni adayları öneren algoritma ya da model. |
| Meta-prompt | Meta-prompt | İyileştirici modele verilen, prompt yazmak için yazılmış prompt. |
| Puanlayıcı | Scorer | Bir adayın ne kadar iyi olduğunu ölçen fonksiyon. |
| Tepe tırmanma | Hill climbing | Her adımda daha iyi bir komşu bulunursa ona geçen basit arama yöntemi. |
| Işın araması | Beam search | Her adımda en iyi birkaç adayı birlikte tutan arama yöntemi. |
| Metin gradyanı | Textual gradient | ProTeGi'de prompt'un hatalarını anlatan doğal dil eleştirisi. |
| İmza | Signature | DSPy'de bir adımın girdisini ve çıktısını tanımlayan bildirim. |
| Tohum | Seed | Rastgele sayı üretecinin aynı diziyi tekrar üretmesini sağlayan başlangıç değeri. |

## Özet

::: tip Özet
- Otomatik iyileştirme, elle yapılan döngünün "aday yaz" ve "karşılaştır" adımlarını bir algoritmaya ya da modele bırakır. Dört parçası arama uzayı, aday üretici, puanlayıcı ve arama stratejisidir.
- APE (2022) bir modele aday talimatlar yazdırıp en iyisini seçti; özetine göre 24 görevin 19'unda insan talimatları kadar ya da daha iyi sonuç verdi.
- OPRO (2023) eski talimatları puanlarıyla, artan sırada meta-prompt'a koydu; GSM8K'de PaLM 2-L için bulduğu talimat %80,2 doğruluk verdi.
- ProTeGi (2023) hatalardan doğal dilde bir eleştiri çıkarıp prompt'u düzeltti ve ışın aramasıyla bandit seçimini birleştirdi.
- DSPy (2023) tek bir prompt yerine bir programı imzalar ve modüllerle tanımladı ve bir ölçüte göre derledi.
- Çok aday denemek, geliştirme puanını iyimser yapar. İyileştirici, ölçütü kandırmayı da öğrenebilir. Son kararı ayrılmış test kümesiyle ve cevapları okuyarak verin.
:::

## Kaynaklar

- [Zhou ve arkadaşları (2022): Large Language Models Are Human-Level Prompt Engineers (arXiv)](https://arxiv.org/abs/2211.01910)
- [Yang ve arkadaşları (2023): Large Language Models as Optimizers (arXiv)](https://arxiv.org/abs/2309.03409)
- [Pryzant ve arkadaşları (2023): Automatic Prompt Optimization with "Gradient Descent" and Beam Search (arXiv)](https://arxiv.org/abs/2305.03495)
- [Khattab ve arkadaşları (2023): DSPy: Compiling Declarative Language Model Calls into Self-Improving Pipelines (arXiv)](https://arxiv.org/abs/2310.03714)
