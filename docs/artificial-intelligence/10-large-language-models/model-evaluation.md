---
title: Model değerlendirme ve doğrulama (Model Evaluation and Validation)
description: Bir LLM'in ne kadar iyi olduğunun nasıl ölçüldüğünü anlatır; eğitim, doğrulama ve test kümeleri, MMLU, GSM8K, HumanEval ve GPQA gibi kıyaslama testleri, Python ile kesin eşleşme, doğruluk ve pass@k, sonuçların belirsizliği, LLM hakem, insan oylaması ve arenalar, veri kirlenmesi ve Goodhart yasası.
---

# Model değerlendirme ve doğrulama (Model Evaluation and Validation)

Bir LLM'in eğitimi bittiğinde ilk soru şudur: model iyi mi? Kayıp eğrisi modelin metni ne kadar iyi tahmin ettiğini söyler ama soruları doğru cevaplayıp cevaplamadığını, kod yazıp yazamadığını ya da insanların onu yararlı bulup bulmadığını söylemez. Bu sayfada modellerin nasıl ölçüldüğünü, en bilinen kıyaslama testlerini, küçük bir değerlendiricinin Python ile nasıl yazıldığını ve sayıların neden her zaman göründüğü kadar güvenilir olmadığını göreceksiniz.

::: info Bu konuda
- Değerlendirme neden zordur?
- Eğitim, doğrulama ve test kümeleri
- Kıyaslama testleri: MMLU, GSM8K, HumanEval ve GPQA
- Python ile kesin eşleşme, doğruluk ve sayı çıkarma
- pass@k: kodu çalıştırarak ölçmek
- Sonuçların belirsizliği: kaç soru yeterli?
- LLM hakem: modeli bir modele puanlatmak
- İnsan oylaması ve arena sıralamaları
- Veri kirlenmesi ve Goodhart yasası
:::

## Değerlendirme neden zordur?

Klasik bir sınıflandırma modelini ölçmek kolaydır. Bir e-postanın spam olup olmadığını tahmin eden bir model ya doğru ya yanlış cevap verir; doğru cevapların oranını sayarsınız.

LLM'ler ise çok farklı işler yapar: soru cevaplar, metin özetler, kod yazar, matematik problemi çözer, sohbet eder. Cevapları serbest metindir. "Ankara" ile "Türkiye'nin başkenti Ankara'dır." aynı cevaptır ama aynı metin değildir. Bir özetin iyi olup olmadığını tek bir doğru cevapla karşılaştıramazsınız.

Bu yüzden LLM değerlendirmesi tek bir sayı değil, bir ölçümler ailesidir:

- **Kayıp ve perplexity:** Modelin metni ne kadar iyi tahmin ettiği ([Kayıp izleme](./loss-monitoring)).
- **Kıyaslama testleri:** Cevabı bilinen sorularla otomatik ölçüm.
- **LLM hakem:** Açık uçlu cevapları güçlü bir modele puanlatmak.
- **İnsan değerlendirmesi:** İnsanların cevapları karşılaştırması.

Her birinin güçlü ve zayıf yanları vardır. İyi bir değerlendirme planı bunları birlikte kullanır.

::: tip Akılda tutun
LLM'ler için "tek doğru ölçüm" yoktur. Kayıp, kıyaslama testleri, LLM hakem ve insan değerlendirmesi birbirini tamamlar.
:::

## Eğitim, doğrulama ve test kümeleri

Değerlendirmenin temel kuralı eskidir ve LLM'lerden önce de geçerliydi: modeli, eğitimde görmediği veriyle ölçün. Bunun için veri üç ayrı kümeye bölünür:

<LlmModelEvaluationSplitsDiagram />

- **Eğitim kümesi** (**training set**): Model bu veriden öğrenir; ağırlıklar bu veriyle güncellenir.
- **Doğrulama kümesi** (**validation set**): Eğitimde kullanılmaz ama eğitim sırasında sık sık bakılır. Öğrenme oranı gibi ayarları seçmek, erken durdurmaya karar vermek ve en iyi kontrol noktasını seçmek için kullanılır ([Eğitim kontrol noktaları](./training-checkpoints)). Kenara ayrılmış bu veriye **ayrılmış veri** (**held-out data**) da denir.
- **Test kümesi** (**test set**): En sona saklanır. Bütün kararlar verildikten sonra, modelin gerçek başarısını raporlamak için bir kez kullanılır.

Neden hem doğrulama hem test? Çünkü doğrulama kümesine bakarak karar verdiğiniz her an, o kümeye biraz uyum sağlarsınız. Yüz farklı ayarı deneyip doğrulama kümesinde en iyi çıkanı seçerseniz, seçtiğiniz ayar kısmen o kümenin rastlantısal özelliklerine uymuş olur. Test kümesi bu seçim sürecine hiç girmediği için tarafsız kalır.

Bir benzetme: doğrulama kümesi deneme sınavları, test kümesi ise asıl sınavdır. Deneme sınavlarının sorularını çalışarak hazırlanırsınız. Asıl sınavın sorularını önceden görmek ise sınavı anlamsız kılar.

::: warning Teste bakarak ayar yapmak, teste kopya çekmektir
Test sonucunu görüp beğenmediğiniz için ayar değiştirip yeniden test etmek, test kümesini doğrulama kümesine çevirir. Artık raporladığınız sayı iyimserdir. Test kümesine yalnızca bir kez, en sonda bakın. Bakmak zorunda kaldıysanız, yeni ve hiç görülmemiş bir test kümesi hazırlayın.
:::

::: tip Akılda tutun
Eğitim kümesinden öğrenilir, doğrulama kümesiyle seçilir, test kümesiyle bir kez ve en sonda ölçülür. Üç küme birbirine karışmamalıdır.
:::

## Kıyaslama testleri

**Kıyaslama testi** (**benchmark**), herkesin aynı sorularla, aynı kurallarla model ölçebilmesi için yayımlanmış bir soru kümesidir. Farklı ekiplerin modellerini karşılaştırmanın ortak dili budur. En çok anılan birkaç tanesi:

| Test | Yayın | Ne ölçer? | Biçim |
| --- | --- | --- | --- |
| MMLU | Hendrycks vd., Eylül 2020 | 57 alanda bilgi: temel matematik, ABD tarihi, bilgisayar bilimi, hukuk ve diğerleri | 4 seçenekli çoktan seçmeli; test kümesinde 14 042 soru |
| GSM8K | Cobbe vd., Ekim 2021 | Çok adımlı ilkokul matematik problemleri | 8,5 bin problem; 7473 eğitim, 1319 test; cevap bir sayıdır |
| HumanEval | Chen vd., Temmuz 2021 | Açıklamasından Python fonksiyonu yazma | 164 elle yazılmış problem; birim testlerle denetlenir |
| GPQA | Rein vd., Kasım 2023 | Uzman düzeyinde biyoloji, fizik ve kimya | 448 çoktan seçmeli soru |

Her testin hikayesi, LLM'lerin ne kadar hızlı geliştiğini de gösterir:

- **MMLU** yayımlandığında makaleye göre modellerin çoğu şans düzeyinde sonuç alıyordu. 4 seçenekli bir testte rastgele tahmin yüzde 25 doğruluk verir. En büyük GPT-3 modeli şansın ortalama yaklaşık 20 puan üstüne çıkabiliyordu.
- **HumanEval** makalesinde Codex modeli problemlerin yüzde 28,8'ini çözdü; GPT-3 hiçbirini (yüzde 0), GPT-J ise yüzde 11,4'ünü çözebildi. Her problem için 100 örnek üretilip herhangi biri doğruysa başarılı sayıldığında Codex'in oranı yüzde 70,2'ye çıktı. Her problemde ortalama 7,7 birim test vardır.
- **GPQA**, "Google'a dayanıklı" (**Google-proof**) olarak tasarlandı: sorular, web'de arayarak kolayca cevaplanamaz. Makaleye göre alanın uzmanları yüzde 65 doğruluk alırken (bariz hataları sonradan düzeltilince yüzde 74), alan dışından, yüksek nitelikli doğrulayıcılar ortalama 30 dakikadan fazla sınırsız web araması yapmalarına rağmen yalnızca yüzde 34'te kaldı. O zamanki en güçlü modellerden GPT-4 tabanlı bir sistem yüzde 39 aldı.

Modeller eski testlerde tavana yaklaştıkça bu testler modelleri birbirinden ayırt edemez hale gelir. Buna kıyaslama testinin **doyması** (**saturation**) denir. GPQA gibi daha zor testler bu ihtiyaçtan doğdu.

::: warning Testlerin de hataları vardır
Kıyaslama testleri insanlar tarafından hazırlanır ve hata içerebilir. 2024'te yayımlanan "Are We Done with MMLU?" çalışması, MMLU sorularının yaklaşık yüzde 6,49'unda hata olduğunu tahmin eder; incelenen viroloji sorularının ise yüzde 57'sinde hata bulmuştur. Yazarlar 57 alanın hepsinden yeniden etiketlenmiş 5700 soruluk MMLU-Redux alt kümesini hazırladı. Yüksek puanlı iki modeli 1 puanlık farkla karşılaştırırken, farkın bir kısmının hatalı sorulardan gelebileceğini unutmayın.
:::

::: tip Akılda tutun
Kıyaslama testi, ortak bir soru kümesiyle karşılaştırma yapmanın yoludur. Ama her test belirli bir beceriyi, belirli bir biçimde ölçer ve zamanla doyar.
:::

## Python ile küçük bir değerlendirici

Kıyaslama testlerinin çoğu aynı mantıkla puanlanır: modelin cevabı doğru cevapla karşılaştırılır. En basit karşılaştırma **kesin eşleşme**dir (**exact match**): iki metin aynıysa doğru, değilse yanlış. **Doğruluk** (**accuracy**) da doğru cevapların tüm sorulara oranıdır.

Ama "aynı" ne demek? "Ankara." ile "Ankara" yalnızca bir nokta yüzünden farklıdır. Bu yüzden karşılaştırmadan önce iki metin de **normalleştirilir** (**normalization**): küçük harfe çevrilir, noktalama atılır, fazla boşluklar temizlenir. Aşağıdaki kod bunu dört soruluk uydurma bir testle yapıyor:

```python
import string

def normallestir(metin):
    metin = metin.replace("I", "ı").replace("İ", "i").lower()   # Türkçe büyük I'lar
    metin = "".join(h for h in metin if h not in string.punctuation)
    return " ".join(metin.split())                                # fazla boşlukları sil

def tam_eslesme(tahmin, dogru):
    return normallestir(tahmin) == normallestir(dogru)

ornekler = [
    ("Türkiye'nin başkenti neresidir?", "Ankara.", "Ankara"),
    ("Suyun kimyasal formülü nedir?", "  h2o ", "H2O"),
    ("En büyük gezegen hangisi?", "Jüpiter gezegeni", "Jüpiter"),
    ("Hangi il boğazla ikiye ayrılır?", "İSTANBUL", "İstanbul"),
]

dogru_sayisi = 0
for soru, tahmin, dogru in ornekler:
    sonuc = tam_eslesme(tahmin, dogru)
    dogru_sayisi += sonuc                                         # True 1, False 0 sayılır
    print(f"{'✓' if sonuc else '✗'} {tahmin!r:22} ~ {dogru!r}")

print("doğruluk:", dogru_sayisi / len(ornekler))  # → 0.75
```

```text
✓ 'Ankara.'              ~ 'Ankara'
✓ '  h2o '               ~ 'H2O'
✗ 'Jüpiter gezegeni'     ~ 'Jüpiter'
✓ 'İSTANBUL'             ~ 'İstanbul'
doğruluk: 0.75
```

Normalleştirme sayesinde "Ankara." ile "Ankara", "  h2o " ile "H2O" ve "İSTANBUL" ile "İstanbul" eşleşir. "Jüpiter gezegeni" ise doğru bir cevap olduğu halde yanlış sayılır, çünkü fazladan bir kelime içerir. Kesin eşleşmenin en büyük zayıflığı budur: model doğru ama farklı biçimde cevap verdiğinde cezalandırılır. Doğruluk 4 sorudan 3'ü, yani 0,75'tir.

`normallestir` fonksiyonunun ilk satırı neden gerekli? Python'un `lower()` metodu Türkçe kurallarını bilmez:

```python
print("İSTANBUL".lower() == "istanbul")  # → False
print(ascii("İ".lower()))                # → 'i\u0307'
print(len("İ".lower()))                  # → 2
```

Python, büyük "İ" harfini küçültürken onu tek bir "i" yerine, "i" ve ardından gelen görünmez bir birleştirici noktadan (U+0307) oluşan iki karaktere çevirir. Ekranda aynı görünen iki metin, karşılaştırmada farklı çıkar. Benzer biçimde `"I".lower()` Türkçedeki "ı" yerine "i" verir. Bizim fonksiyonumuz bu iki harfi önce elle çevirerek sorunu çözer. Ama bu çözüm de dile bağlıdır: İngilizce bir cevaptaki "I" harfini de "ı"ya çevirir. Normalleştirme kuralları, değerlendirilen dile göre seçilmelidir.

::: warning Puanlama kodu da puanı belirler
Aynı model, aynı testte, farklı normalleştirme ya da cevap çıkarma kurallarıyla farklı puan alır. İki farklı makaledeki sayıları karşılaştırmadan önce, ikisinin de aynı puanlama kodunu, aynı prompt biçimini ve aynı örnek sayısını kullandığından emin olun. Prompt'a eklenen örneklerin sayısı da sonucu değiştirir ([Az örnekle öğrenme](./few-shot-learning), [Örneksiz öğrenme](./zero-shot-learning)).
:::

### Uzun cevaptan sayı çıkarmak

GSM8K gibi matematik testlerinde model, çözümü adım adım yazar ve cevap bu metnin içindedir. GSM8K'nin kendi çözümleri, son cevabı `####` işaretinden sonra yazar; örneğin veri kümesinin ilk problemi "#### 72" ile biter. Modelin cevabından sayı çıkarmak için yaygın bir yaklaşım şudur: `####` işareti varsa ondan sonraki sayıyı, yoksa metindeki son sayıyı almak.

```python
import re

def son_sayi(metin):
    isaretli = re.search(r"####\s*(-?[\d.,]+)", metin)
    if isaretli:
        sayi = isaretli.group(1)                  # "#### 72" biçimi
    else:
        bulunan = re.findall(r"-?\d[\d.,]*", metin)
        if not bulunan:
            return None
        sayi = bulunan[-1]                        # işaret yoksa son sayı
    return sayi.replace(",", "").rstrip(".")

referans = "48 / 2 = 24 klips Mayıs'ta satıldı. 48 + 24 = 72\n#### 72"
cevaplar = [
    "Nisan'da 48, Mayıs'ta 24 klips. Toplam 72 klips.",
    "Önce 48/2 = 24 bulunur. Sonuç: 72",
    "Toplam 72 klips satıldı, yani Mayıs'ta 24 satılmıştır.",
]

beklenen = son_sayi(referans)
for cevap in cevaplar:
    bulunan = son_sayi(cevap)
    print(bulunan, "✓" if bulunan == beklenen else "✗")
```

```text
72 ✓
72 ✓
24 ✗
```

İlk iki cevap doğru puanlanır. Üçüncü cevap da aslında doğrudur: toplamın 72 olduğunu söyler. Ama son sayı olarak 24 geçtiği için yanlış sayılır. Otomatik puanlama, cevabın içeriğini değil biçimini okur. Bu yüzden değerlendirmelerde modelden cevabı belirli bir biçimde vermesi istenir ("Son satıra yalnızca cevabı yazın" gibi). Biçime uymayan doğru cevaplar yine de kaybolabilir.

::: tip Akılda tutun
Otomatik puanlama üç adımdır: cevabı çıkar, normalleştir, karşılaştır. Her adım, modelin gerçek başarısından bağımsız olarak puanı değiştirebilir.
:::

## pass@k: kodu çalıştırarak ölçmek

Kod üreten modellerde kesin eşleşme işe yaramaz: aynı işi yapan sayısız farklı program yazılabilir. HumanEval bunun yerine **işlevsel doğruluğu** (**functional correctness**) ölçer. Modelin yazdığı fonksiyon çalıştırılır ve birim testlerden geçip geçmediğine bakılır.

HumanEval makalesi bunun için **pass@k** ölçüsünü kullanır: model bir problem için k çözüm ürettiğinde, en az birinin testlerden geçme olasılığı. Bunu doğrudan k örnekle ölçmek gürültülü olduğu için makale şu yöntemi önerir: her problem için n ≥ k örnek üretilir, testlerden geçen c tanesi sayılır ve pass@k şöyle tahmin edilir:

pass@k = 1 − C(n − c, k) / C(n, k)

Burada C(a, b), a nesne arasından b tanesini seçmenin yollarının sayısıdır (kombinasyon). Formülün anlamı: n örnek arasından rastgele k tanesini seçtiğinizde hepsinin başarısız olma olasılığı C(n − c, k) / C(n, k)'dir; bir eksiği de en az birinin başarılı olma olasılığıdır. Python'da `math.comb` bunu doğrudan hesaplar:

```python
from math import comb

def pass_at_k(n, c, k):
    if n - c < k:
        return 1.0                     # başarısızlar k'dan azsa, k seçimde mutlaka başarılı var
    return 1 - comb(n - c, k) / comb(n, k)

n = 20
for c in [0, 1, 5, 20]:
    print(f"c={c:>2} | pass@1 = {pass_at_k(n, c, 1):.3f} | pass@10 = {pass_at_k(n, c, 10):.3f}")
```

```text
c= 0 | pass@1 = 0.000 | pass@10 = 0.000
c= 1 | pass@1 = 0.050 | pass@10 = 0.500
c= 5 | pass@1 = 0.250 | pass@10 = 0.984
c=20 | pass@1 = 1.000 | pass@10 = 1.000
```

Bir problem için 20 çözüm üretildiğini varsayalım. Yalnızca 1 tanesi doğruysa, pass@1 yüzde 5'tir (20'de 1). Ama 10 deneme hakkı verildiğinde, seçilen 10 çözümden birinin o tek doğru çözüm olma olasılığı yüzde 50'dir. 5 doğru çözüm varsa pass@10 yüzde 98,4'e çıkar. HumanEval makalesindeki Codex sonuçlarının yüzde 28,8'den yüzde 70,2'ye çıkması da bu yüzdendir: biri pass@1, diğeri 100 örnekle ölçülen başarıdır. Bir pass@k sayısı okurken k'nın kaç olduğuna mutlaka bakın.

::: danger Model tarafından yazılan kodu korumasız çalıştırmayın
pass@k ölçmek için modelin ürettiği kodu çalıştırmanız gerekir. Bu kod dosya silebilir, ağa bağlanabilir, sonsuz döngüye girebilir ya da sisteminizdeki gizli bilgileri okuyabilir. Kötü niyet olmasa bile hatalı kod zarar verebilir. Değerlendirme kodunu ağ erişimi kapalı, zaman ve bellek sınırı olan, yalıtılmış bir ortamda (**sandbox**) çalıştırın; kendi bilgisayarınızda doğrudan çalıştırmayın.
:::

## Sonuçların belirsizliği

Bir model bir testte yüzde 80, diğeri yüzde 82 aldıysa ikincisi daha mı iyidir? Bu, testin kaç sorudan oluştuğuna bağlıdır. Az soruyla ölçülen doğruluk, şansa çok bağlıdır. İstatistikte bunun için **güven aralığı** (**confidence interval**) hesaplanır. Aşağıdaki kod, yüzde 80 doğruluk için yaklaşık yüzde 95'lik güven aralığının genişliğini üç farklı soru sayısıyla hesaplıyor. 1319, GSM8K test kümesinin; 14 042 de MMLU test kümesinin soru sayısıdır:

```python
import math

def guven_araligi(dogruluk, soru_sayisi):
    hata = math.sqrt(dogruluk * (1 - dogruluk) / soru_sayisi)   # standart hata
    return 1.96 * hata                                          # ~%95 güven için

for soru_sayisi in [100, 1319, 14042]:
    pay = guven_araligi(0.80, soru_sayisi)
    print(f"{soru_sayisi:>6} soru | %80 ± {pay * 100:.1f} puan")
```

```text
   100 soru | %80 ± 7.8 puan
  1319 soru | %80 ± 2.2 puan
 14042 soru | %80 ± 0.7 puan
```

100 soruluk bir testte yüzde 80, aslında "yaklaşık yüzde 72 ile 88 arası" demektir. Bu testte yüzde 80 ile yüzde 82 arasındaki fark anlamsızdır. GSM8K'nin 1319 soruluk test kümesinde bile aralık ±2,2 puandır. MMLU'nun 14 binden fazla sorusu aralığı ±0,7 puana indirir. Bu hesap basit bir yaklaşımdır ve soruların birbirinden bağımsız olduğunu varsayar; ama mesaj açıktır.

::: warning Küçük farkları büyük sonuçlar gibi okumayın
Bir model sıralamasında 1–2 puanlık farklar, test küçükse çoğu zaman gürültüdür. Kendi değerlendirmelerinizde de 50 soruluk bir test kümesine bakarak iki prompt'tan hangisinin "daha iyi" olduğuna karar vermeyin. Mümkünse daha fazla soru kullanın ve güven aralığını da raporlayın.
:::

::: tip Akılda tutun
Doğruluk, kaç soruyla ölçüldüğüyle birlikte okunur. 100 soruda ±8 puan, 14 000 soruda ±1 puandan az belirsizlik vardır.
:::

## LLM hakem

Açık uçlu cevapları (bir e-posta taslağı, bir açıklama, bir hikaye) otomatik olarak puanlamanın tek bir doğru cevabı yoktur. İnsanlara okutmak ise pahalı ve yavaştır. Ortaya çıkan çözüm, güçlü bir LLM'i hakem olarak kullanmaktır: **LLM hakem** (**LLM-as-a-judge**).

Bu yaklaşımı sistemli biçimde inceleyen çalışma, Zheng ve arkadaşlarının Haziran 2023'te yayımladığı "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena" makalesidir. Makale iki şey tanıttı: çok turlu sorulardan oluşan MT-Bench testini ve kullanıcıların modelleri karşılaştırdığı Chatbot Arena platformunu. Ana bulgu şudur: GPT-4 gibi güçlü hakemler, hem kontrollü hem de kitle kaynaklı insan tercihleriyle yüzde 80'in üzerinde uyum gösterdi. Bu, insanların birbiriyle uyumu düzeyindedir.

Hakem iki biçimde kullanılır: tek bir cevaba 1–10 arası not vermek ya da iki cevabı karşılaştırıp hangisinin daha iyi olduğunu söylemek.

Makale, hakemlerin yanlılıklarını da sıralar:

- **Konum yanlılığı** (**position bias**): İki cevap karşılaştırılırken hakem, içeriğe bakmaksızın belirli bir sırada (örneğin ilk sırada) gelen cevabı kayırabilir.
- **Uzunluk yanlılığı** (**verbosity bias**): Daha uzun cevaplar, daha iyi olmasalar bile daha yüksek puan alabilir.
- **Kendini kayırma** (**self-enhancement bias**): Hakem model, kendi ürettiği cevapları kayırabilir.
- **Sınırlı akıl yürütme:** Hakem, matematik ya da mantık sorularında kendisi de yanılabilir.

Bu yanlılıkların bazıları basit önlemlerle azaltılabilir. Konum yanlılığına karşı her karşılaştırma iki kez, cevapların yeri değiştirilerek yapılır; iki sonuç tutarsızsa karar "berabere" sayılır. Matematik sorularında hakeme doğru çözüm de verilir. Uzunluk yanlılığı ise daha zordur ve hakemin talimatında açıkça ele alınması gerekir.

::: warning Hakem de bir modeldir
LLM hakem ucuz ve ölçeklenebilirdir ama insanların yerini tamamen tutmaz. Hakem modeli değiştiğinde puanlar da değişir. Değerlendirilen model hakemle aynı aileden geliyorsa kendini kayırma riski artar. Hakem kararlarının küçük bir örneklemini düzenli olarak insanlara kontrol ettirin.
:::

::: tip Akılda tutun
LLM hakem, açık uçlu cevapları ucuza puanlamanın yoludur. Konum, uzunluk ve kendini kayırma yanlılıklarını bilin; cevapların yerini değiştirerek iki kez sorun.
:::

## İnsan oylaması ve arena sıralamaları

Sonunda bir sohbet modelinin ne kadar iyi olduğunu insanlar belirler ([Sohbet modelleri](./chat-models)). İnsan değerlendirmesinin en ölçeklenebilir biçimi **ikili karşılaştırmadır** (**pairwise comparison**): bir kullanıcı bir soru sorar, iki anonim model cevap verir ve kullanıcı daha iyi olanı seçer. Binlerce böyle oydan bir sıralama hesaplanır.

Bu yaklaşımın en bilinen örneği, 2023'te UC Berkeley'de bir araştırma projesi olarak başlayan Chatbot Arena'dır. Mart 2024'te yayımlanan makalesine göre platform, ikili karşılaştırma ve kitle kaynaklı oylamayla çalışıyordu ve o tarihte 240 binden fazla oy toplamıştı; modeller istatistiksel yöntemlerle sıralanıyordu. Platform sonradan LMArena adını aldı ve 28 Ocak 2026'da yayımlanan duyuruyla adı "Arena" olarak değiştirildi.

<LlmModelEvaluationMethodsDiagram />

Arena sıralamaları, gerçek kullanıcıların gerçek sorulardaki tercihlerini yansıttığı için değerlidir. Ama onların da kendi sorunları vardır. Nisan 2025'te yayımlanan "The Leaderboard Illusion" çalışması şunları raporlar:

- Bazı sağlayıcılar, modellerinin birçok sürümünü kamuya açılmadan önce gizlice test edebiliyor ve yalnızca beğendikleri sonucu yayımlatabiliyordu. Yazarlar, Meta'nın Llama 4 yayımından önce 27 özel sürümü test ettiğini tespit etti.
- Kapalı modeller daha sık karşılaştırmaya çıkarılıyor ve daha az kaldırılıyordu. Yazarların tahminine göre Google ve OpenAI tüm arena verisinin sırasıyla yüzde 19,2'sini ve yüzde 20,4'ünü alırken, 83 açık ağırlıklı model birlikte yaklaşık yüzde 29,7'sini alıyordu.
- Arena verisine erişim, modelin arenaya özgü dinamiklere uydurulmasını, yani genel kaliteden çok arenada iyi görünmeyi sağlayabiliyordu.

::: warning Popülerlik, doğrulukla aynı şey değildir
İnsanlar, akıcı, kendinden emin ve iyi biçimlendirilmiş cevapları tercih etme eğilimindedir; cevabın doğru olup olmadığını her zaman kontrol edemezler. Bir arenada üst sırada olmak, modelin sizin işinizde (örneğin Türkçe hukuk metinlerinde) daha iyi olduğunu garanti etmez.
:::

::: tip Akılda tutun
İnsan oylaması gerçek tercihleri ölçer ama yavaştır, pahalıdır ve sıralama sistemi oynanabilir. Arena sıralamasını tek kaynak değil, kaynaklardan biri olarak okuyun.
:::

## Veri kirlenmesi

Kıyaslama testlerinin soruları internette yayımlanır. LLM'ler de internetten toplanan devasa metinlerle eğitilir ([Eğitim derlemi](./training-corpus)). Sonuç kaçınılmazdır: test soruları, hatta cevaplarıyla birlikte, eğitim verisine karışabilir. Buna **veri kirlenmesi** (**data contamination**) denir.

Kirlenmiş bir testte model soruyu çözmek yerine cevabı hatırlayabilir. Puanı yüksek çıkar ama bu, modelin yeteneğini değil hafızasını ölçer. Bir öğrencinin sınav sorularını önceden görmesi gibidir.

Kirlenmenin nasıl tespit edildiği ve nasıl önlendiği [Veri kirlenmesi](./data-contamination) konusunda ayrıntılı anlatılıyor. Değerlendirme açısından alınacak ders şudur: bir modelin eski ve çok bilinen bir testteki yüksek puanını, yeni ve yayımlanmamış sorularla doğrulamadan tam olarak güvenmeyin.

::: warning Eski test, sızmış test olabilir
Bir test ne kadar uzun süredir yayımdaysa, yeni modellerin eğitim verisine karışmış olma ihtimali o kadar yüksektir. Kendi kullanım alanınız için hiç yayımlamadığınız küçük bir test kümesi tutmak, kirlenmeye karşı en sağlam korumadır.
:::

## Goodhart yasası

İngiliz iktisatçı Charles Goodhart, 1975'te para politikası üzerine şunu yazmıştı: gözlenen her istatistiksel düzenlilik, kontrol amacıyla üzerine baskı uygulandığında çökme eğilimindedir. Bu fikir daha sonra genelleştirildi ve bugün en çok antropolog Marilyn Strathern'ün 1997'deki şu ifadesiyle bilinir: **"Bir ölçü hedef haline geldiğinde, iyi bir ölçü olmaktan çıkar."**

LLM değerlendirmesi bu yasanın canlı bir örneğidir. Kıyaslama testi, modelin genel yeteneği hakkında bir ipucu olarak başlar. Ama sıralamalar önem kazandıkça ekipler, bilerek ya da bilmeyerek, o testte iyi çıkmak için optimize etmeye başlar: test sorularına benzeyen veri eklenir, prompt biçimi teste göre ayarlanır, en iyi puanı veren kontrol noktası seçilir, arenada beğenilen üslup öne çıkarılır. Bir süre sonra puan artar ama asıl istenen yetenek aynı hızla artmaz.

Bundan korunmanın yolu tek bir sayıya bağlanmamaktır. Birden fazla test kullanın, testleri düzenli olarak yenileyin, kendi gizli test kümenizi tutun ve sayıların yanında modelin gerçek çıktılarını da okuyun.

::: tip Akılda tutun
Bir kıyaslama testi hedef haline geldiğinde, iyi bir ölçü olmaktan çıkar. Tek bir sayıya değil, birbirini tamamlayan ölçümlere ve gerçek çıktılara bakın.
:::

## İyi bir değerlendirme planı

Bu sayfadaki fikirleri bir araya getirirsek, bir modeli kendi işiniz için değerlendirirken şu sırayı izleyebilirsiniz:

1. **Ne istediğinizi yazın.** Model hangi işi yapacak? Türkçe müşteri e-postalarını özetlemek mi, SQL sorgusu yazmak mı? Genel kıyaslama testleri bu soruyu cevaplamaz.
2. **Kendi test kümenizi hazırlayın.** Gerçek kullanımdan alınmış, cevabı ya da değerlendirme ölçütü belli, hiç yayımlanmamış örnekler toplayın. Bunu doğrulama ve test olarak ikiye ayırın.
3. **Otomatik ölçebildiğinizi otomatik ölçün.** Cevabı kesin olan işler için kesin eşleşme, sayı çıkarma ya da birim test kullanın.
4. **Açık uçlu işler için hakem kullanın.** LLM hakemin talimatını net yazın, yerleri değiştirerek iki kez sorun ve bir örneklemi insanlara kontrol ettirin.
5. **Belirsizliği raporlayın.** Soru sayısını ve güven aralığını belirtin. Küçük farklara dayanarak karar vermeyin.
6. **Ayarları sabitleyin ve yazın.** Prompt biçimi, örnek sayısı, sıcaklık ([Sıcaklık](./temperature)) ve puanlama kodu sonucu değiştirir. Karşılaştırılan modellerin hepsini aynı ayarlarla ölçün.

::: tip Akılda tutun
En değerli test kümesi, kendi kullanım alanınızdan gelen ve hiç yayımlanmamış olanıdır. Genel kıyaslama testleri ise modelleri ilk elemek için kullanılır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Eğitim kümesi | training set | Modelin öğrendiği veri. |
| Doğrulama kümesi | validation set | Ayar ve kontrol noktası seçimi için kullanılan, eğitimde kullanılmayan veri. |
| Test kümesi | test set | En sonda bir kez kullanılan, tarafsız ölçüm verisi. |
| Ayrılmış veri | held-out data | Eğitimden ayrı tutulan veri. |
| Kıyaslama testi | benchmark | Modelleri aynı koşullarda karşılaştırmak için yayımlanmış soru kümesi. |
| Kesin eşleşme | exact match | Normalleştirilmiş cevabın doğru cevapla birebir aynı olması. |
| Doğruluk | accuracy | Doğru cevapların tüm sorulara oranı. |
| Normalleştirme | normalization | Karşılaştırmadan önce büyük-küçük harf, noktalama ve boşlukların düzenlenmesi. |
| İşlevsel doğruluk | functional correctness | Kodun birim testlerden geçmesiyle ölçülen doğruluk. |
| pass@k | pass@k | k denemeden en az birinin testlerden geçme olasılığı. |
| Güven aralığı | confidence interval | Ölçülen değerin şans payını gösteren aralık. |
| Doyma | saturation | Modellerin bir testte tavana yaklaşıp birbirinden ayrılamaması. |
| LLM hakem | LLM-as-a-judge | Cevapları bir LLM'e puanlatma yöntemi. |
| Konum yanlılığı | position bias | Hakemin cevabın sırasına göre karar vermesi. |
| İkili karşılaştırma | pairwise comparison | İki cevaptan iyisinin seçilmesi. |
| Veri kirlenmesi | data contamination | Test verisinin eğitim verisine karışması. |
| Goodhart yasası | Goodhart's law | Hedef haline gelen ölçünün iyi bir ölçü olmaktan çıkması. |

## Özet

::: tip Özet
- LLM değerlendirmesi tek bir sayı değildir: kayıp, kıyaslama testleri, LLM hakem ve insan değerlendirmesi birlikte kullanılır.
- Veri eğitim, doğrulama ve test kümelerine ayrılır. Doğrulama kümesiyle seçim yapılır, test kümesine en sonda bir kez bakılır.
- MMLU (2020, 57 alan, 4 seçenek), GSM8K (2021, ilkokul matematiği), HumanEval (2021, 164 kod problemi) ve GPQA (2023, uzman düzeyi) en çok anılan testlerdendir; testler zamanla doyar ve hata da içerebilir.
- Otomatik puanlama cevabı çıkarır, normalleştirir ve karşılaştırır. Türkçe harfler gibi ayrıntılar ve biçim farkları puanı değiştirir.
- pass@k, k denemeden en az birinin doğru olma olasılığıdır; model kodunu yalıtılmış bir ortamda çalıştırın.
- Az soruyla ölçülen doğruluk belirsizdir: 100 soruda yaklaşık ±8 puan.
- LLM hakemler insanlarla yüzde 80'in üzerinde uyum gösterebilir ama konum, uzunluk ve kendini kayırma yanlılıkları taşır.
- Arena sıralamaları gerçek tercihleri yansıtır ama oynanabilir. Veri kirlenmesi ve Goodhart yasası, tek bir sayıya güvenmemek için iki güçlü nedendir.
:::

## Kaynaklar

- [Hendrycks vd., Measuring Massive Multitask Language Understanding (arXiv, 2020)](https://arxiv.org/abs/2009.03300)
- [Cobbe vd., Training Verifiers to Solve Math Word Problems (arXiv, 2021)](https://arxiv.org/abs/2110.14168)
- [Chen vd., Evaluating Large Language Models Trained on Code (arXiv, 2021)](https://arxiv.org/abs/2107.03374)
- [Zheng vd., Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena (arXiv, 2023)](https://arxiv.org/abs/2306.05685)
- [Singh vd., The Leaderboard Illusion (arXiv, 2025)](https://arxiv.org/abs/2504.20879)
- [Wikipedia: Goodhart's law](https://en.wikipedia.org/wiki/Goodhart%27s_law)
