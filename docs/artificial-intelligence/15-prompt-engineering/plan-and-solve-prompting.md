---
title: Planla ve çöz prompt'u (Plan-and-Solve Prompting)
description: Planla ve çöz prompt'unun fikri, örneksiz düşünce zincirinin üç hata türü, PS ve PS+ tetikleyici cümleleri, Wang ve arkadaşlarının 2023 sonuçları, iki aşamalı cevap çıkarma, Python'da plan ve çözümü ayrıştırıp eksik adımları ve hesapları denetlemek, akıl yürüten modeller ve ajanlarda planlama, sınırlar ve tuzaklar.
---

# Planla ve çöz prompt'u (Plan-and-Solve Prompting)

Bir sınavda zor bir soruyla karşılaşan öğrenciye verilen en eski öğütlerden biri şudur: "Hemen hesaba girme. Önce soruyu anla, ne verildiğini ve ne istendiğini yaz, bir yol belirle, sonra uygula." Planla ve çöz prompt'u (**plan-and-solve prompting**, kısaca **PS**) bu öğüdü tek bir talimat cümlesine çevirir: modelden önce problemi anlamasını ve bir plan yapmasını, sonra planı adım adım uygulamasını ister. Bu sayfada yöntemin hangi hataları hedeflediğini, tetikleyici cümlelerin nasıl yazıldığını ve modelin planını kodla nasıl denetleyebileceğinizi göreceksiniz.

::: info Bu konuda
- Örneksiz düşünce zincirinin üç hata türü
- PS ve PS+ tetikleyici cümleleri
- Wang ve arkadaşlarının 2023 sonuçları
- İki aşamalı cevap çıkarma
- Python'da plan ve çözümü ayrıştırmak, eksik adımları ve hesapları denetlemek
- Akıl yürüten modeller ve ajanlarda planlama
- Sınırlar ve tuzaklar
:::

## Örneksiz düşünce zincirinin üç hata türü

[Düşünce zinciri](./chain-of-thought-prompting) konusunda iki yol görmüştünüz: adımları yazılmış örneklerle (az örnekli CoT) ya da hiç örnek vermeden "Adım adım düşünelim" cümlesiyle (örneksiz CoT). Örneksiz yol çok ucuzdur, ama modele yalnızca "adım yaz" der; nasıl adım yazacağını söylemez. Kojima ve arkadaşlarının bu cümleyle elde ettiği sonuçlar [Örneksiz öğrenme](../10-large-language-models/zero-shot-learning) konusunda özetleniyor.

Planla ve çöz yöntemini öneren makalenin yazarları, örneksiz CoT'nin nerede hata yaptığını görmek için GSM8K testinden rastgele seçtikleri 100 soruyu GPT-3 ile örneksiz CoT kullanarak çözdürüp yanlış cevapları elle inceledi. 100 sorudan 46'sı yanlış cevaplanmıştı ve hatalar üç türe ayrılıyordu:

| Hata türü | 100 soruda | Ne demek? |
| --- | --- | --- |
| Hesap hatası (**calculation error**) | %7 | Yol doğru, ama bir işlem yanlış yapılmış. |
| Eksik adım hatası (**missing-step error**) | %12 | Gereken bir ara adım atlanmış. |
| Anlam hatası (**semantic misunderstanding**) | %27 | Soru yanlış anlaşılmış ya da tutarsız bir yol izlenmiş. |

<PePlanSolveErrorTypesDiagram />

Bu tablo, yöntemin tasarımını açıklar. Eksik adım ve anlam hataları, modelin hesaba erken girmesinden kaynaklanır: soruyu bütünüyle anlamadan ve hangi adımların gerektiğini belirlemeden yazmaya başlar. Hesap hataları ise dikkat eksikliğidir. Planla ve çöz, ilk ikisini "önce anla ve planla" talimatıyla, üçüncüsünü "hesaplara dikkat et" talimatıyla hedefler.

::: tip Akılda tutun
Örneksiz CoT'nin hataları çoğunlukla hesaptan değil, soruyu yanlış anlamaktan ve adım atlamaktan gelir. Planla ve çöz, modele adım yazmadan önce problemi anlamasını ve bir plan çıkarmasını söyleyerek bu iki hatayı hedefler.
:::

## PS ve PS+ tetikleyici cümleleri

Yöntem, Mayıs 2023'te yayımlanan ve ACL 2023'te sunulan "Plan-and-Solve Prompting: Improving Zero-Shot Chain-of-Thought Reasoning by Large Language Models" makalesinde önerildi (Wang ve arkadaşları). Makale iki tetikleyici önerir. Orijinal İngilizce cümleler ve Türkçe karşılıkları:

**PS (planla ve çöz):**

```text
Let's first understand the problem and devise a plan to solve the problem.
Then, let's carry out the plan and solve the problem step by step.
```

"Önce problemi anlayalım ve onu çözmek için bir plan yapalım. Sonra planı uygulayalım ve problemi adım adım çözelim."

**PS+ (ayrıntılı talimatlarla planla ve çöz):**

```text
Let's first understand the problem, extract relevant variables and their corresponding numerals, and make a plan.
Then, let's carry out the plan, calculate intermediate variables (pay attention to correct numerical calculation and commonsense), solve the problem step by step, and show the answer.
```

"Önce problemi anlayalım, ilgili değişkenleri ve sayılarını çıkaralım ve bir plan yapalım. Sonra planı uygulayalım, ara değişkenleri hesaplayalım (hesaplara ve sağduyuya dikkat ederek), problemi adım adım çözelim ve cevabı gösterelim."

<PePlanSolveTriggersDiagram />

PS+ cümlesinin her eklemesi bir hata türüne karşılık gelir:

- **"İlgili değişkenleri ve sayılarını çıkaralım"**: Model, sorudaki sayıları ve neyin ne olduğunu en başta açıkça yazar. Bu, sorudaki bir bilginin gözden kaçmasını ve anlam hatalarını azaltır.
- **"Bir plan yapalım"**: Hangi ara adımların gerektiği, hesaba girmeden önce yazılır. Bu, eksik adım hatasını hedefler.
- **"Ara değişkenleri hesaplayalım"**: Her ara sonuç bir adla yazılır, böylece sonraki adımlar ona açıkça başvurabilir.
- **"Hesaplara ve sağduyuya dikkat ederek"**: Hesap hatalarını ve "bir öğrenciye 3,7 kalem düşer" gibi sağduyuya aykırı cevapları hedefler.

::: warning Tetikleyiciyi Türkçeye çevirirken anlamını koruyun
Makaledeki sonuçlar İngilizce cümlelerle ve İngilizce sorularla elde edildi. Türkçe bir prompt'ta tetikleyiciyi çevirmeniz gerekir ve çevirinin modelin davranışını aynı ölçüde değiştireceği garanti değildir. Çeviride cümlenin işlevini koruyun (anla, değişkenleri çıkar, planla, uygula, hesaba dikkat et, cevabı göster) ve sonucu kendi sorularınızla ölçün.
:::

## 2023 sonuçları

Yazarlar yöntemi `text-davinci-003` modeliyle on veri kümesinde, aritmetik, sağduyu ve sembolik akıl yürütme görevlerinde denedi. Altı matematik veri kümesinde örneksiz sonuçlar:

| Yöntem | GSM8K | MultiArith | Altı matematik testinin ortalaması |
| --- | --- | --- | --- |
| Örneksiz CoT ("Adım adım düşünelim") | %56,4 | %83,8 | %70,4 |
| PS | %58,2 | %87,2 | %72,9 |
| PS+ | %59,3 | %91,8 | %76,7 |
| 8 örnekli CoT (karşılaştırma için) | %58,4 | – | %77,6 |

PS+ hiç örnek kullanmadan, sekiz elle yazılmış örnekle çalışan az örnekli CoT'ye çok yaklaştı: GSM8K'de onu biraz geçti, altı testin ortalamasında 0,9 puan geride kaldı. Makalenin özetine göre yöntem, örneksiz CoT'yi bütün veri kümelerinde geride bıraktı ve matematik sorularında 8 örnekli CoT ile karşılaştırılabilir bir sonuç verdi.

Yazarlar PS+'ı [öz tutarlılıkla](./self-consistency) da birleştirdi (sıcaklık 0,7, 10 örnek). GSM8K'de PS+ ve öz tutarlılık %73,7, örneksiz CoT ve öz tutarlılık %70,7 verdi; SVAMP'ta sırasıyla %84,4 ve %81,7. İki teknik birbirini tamamlıyor: daha iyi bir tek zincir, oylamaya daha iyi adaylar sağlıyor.

::: tip Akılda tutun
Daha ayrıntılı bir örneksiz talimat, örnek yazma emeği olmadan az örnekli CoT'ye yaklaşabilir. PS+'ın kazancı, tetikleyicinin her parçasının belirli bir hata türünü hedeflemesinden gelir.
:::

## İki aşamalı cevap çıkarma

Planla ve çöz cevapları uzundur: değişkenler, plan, adımlar ve sonunda bir cevap. Programın bu metinden son cevabı güvenle alması gerekir. Makale, Kojima ve arkadaşlarının yöntemini izleyerek iki aşamalı bir yol kullandı:

1. **Akıl yürütme aşaması.** Soru ve tetikleyici modele gönderilir; model plan ve çözümü yazar.
2. **Cevap çıkarma aşaması.** Sorunun, tetikleyicinin ve modelin yazdığı çözümün sonuna "Therefore, the answer (arabic numerals) is" (Bu nedenle, cevap (rakamla) şudur:) cümlesi eklenir ve model yeniden çağrılır. Model bu kez yalnızca sayıyı yazar.

<PePlanSolveTwoStageDiagram />

```text
Soru: Bir okul 6 koli kalem alıyor, her kolide 24 kalem var. 24 kalemi öğretmenlere veriyor, kalanını 12 öğrenciye eşit dağıtıyor. Öğrenci başına kaç kalem düşer?
Önce problemi anlayalım, ...
<modelin 1. aşamada yazdığı plan ve çözüm>
Bu nedenle, cevap (yalnızca rakamla):
```

İkinci aşama ek bir çağrıdır ve maliyeti vardır, ama uzun ve biçimi serbest bir çözümden cevabı düzenli ifadelerle tahmin etmeye çalışmaktan daha güvenilirdir. Bugün aynı işi tek çağrıda yapmanın yolu, cevabı ayrı bir etikete ya da bir JSON alanına yazdırmaktır ([Yapılandırılmış çıktı](../10-large-language-models/structured-output)). Yine de iki aşamalı yol, yapılandırılmış çıktı desteği olmayan modellerde ve uzun serbest metinlerde işe yarar.

::: tip Akılda tutun
Uzun bir akıl yürütmenin sonundaki cevabı tahmin etmeye çalışmayın. Ya cevabı ayrı bir alana yazdırın ya da çözümü modele geri verip yalnızca cevabı isteyen ikinci bir çağrı yapın.
:::

## Python ile planı denetlemek

Planla ve çöz cevabının bir yan faydası var: plan ve çözüm ayrı yazıldığı için birbirleriyle karşılaştırılabilir. Planda dört adım varsa, çözümde de dört adımın izini görmeniz gerekir. Görmüyorsanız, model tam da yöntemin hedeflediği hatayı, bir adımı atlamayı yapmış olabilir.

Aşağıdaki kod önce PS+ talimatıyla bir prompt kuruyor. Talimatın sonuna bir biçim kuralı eklendi: plan numaralı maddelerle, çözüm adımları `Adım N: ad = ifade = sonuç` biçiminde yazılacak. Bu kural kodun cevabı okuyabilmesi içindir. Ardından `model_cevabi` bir modelin bu prompt'a verebileceği bir cevabı taklit ediyor; bir modelden gelmiyor, bir eksik adım hatasını göstermek için elle yazıldı.

Kodun denetim kısmı:

- `hesapla`, bir aritmetik ifadeyi `ast` modülüyle ayrıştırıp hesaplar ve önceki adımlarda tanımlanmış değişken adlarını (`toplam` gibi) da tanır. `eval` kullanılmaz; neden kullanılmadığı [ReAct prompt'u](./react-prompting) konusunda anlatılıyor.
- `denetle`, cevabı `Çözüm:` sözcüğünden ikiye böler. Plan kısmındaki madde numaralarını, çözüm kısmındaki adım numaralarını toplar. Her adımın ifadesini yeniden hesaplar ve sonuç yazılandan farklıysa not düşer. Son olarak planda olup çözümde hiç uygulanmamış adımları bulur. `plan_adimlari - uygulanan` iki kümenin farkıdır: birincide olup ikincide olmayan öğeler.

```python
import ast
import operator
import re

PS_ARTI = (
    "Önce problemi anlayalım, ilgili değişkenleri ve sayılarını çıkaralım ve bir plan yapalım. "
    "Sonra planı uygulayalım, ara değişkenleri hesaplayalım (hesaplara ve sağduyuya dikkat ederek), "
    "problemi adım adım çözelim ve cevabı gösterelim."
)


def ps_prompt(soru):
    return f"Soru: {soru}\n{PS_ARTI}\nYanıtını 'Plan:' ve 'Çözüm:' başlıklarıyla yaz. Çözümde her adımı 'Adım N: ad = ifade = sonuç' biçiminde yaz."


soru = ("Bir okul 6 koli kalem alıyor, her kolide 24 kalem var. 24 kalemi öğretmenlere veriyor, "
        "kalanını 12 öğrenciye eşit dağıtıyor. Öğrenci başına kaç kalem düşer?")
print(ps_prompt(soru))
print()

model_cevabi = """Plan:
1. Koli sayısını ve kolideki kalem sayısını yaz.
2. Toplam kalem sayısını hesapla.
3. Öğretmenlere verilen kalemleri çıkar.
4. Kalanı öğrenci sayısına böl.
Çözüm:
Adım 1: koli = 6
Adım 1: kolideki = 24
Adım 2: toplam = koli * kolideki = 144
Adım 4: kisi_basi = toplam / 12 = 12"""

ISLEMLER = {ast.Add: operator.add, ast.Sub: operator.sub,
            ast.Mult: operator.mul, ast.Div: operator.truediv}


def hesapla(ifade, degiskenler):
    def gez(d):
        if isinstance(d, ast.Constant) and type(d.value) in (int, float):
            return d.value
        if isinstance(d, ast.Name) and d.id in degiskenler:
            return degiskenler[d.id]
        if isinstance(d, ast.BinOp) and type(d.op) in ISLEMLER:
            return ISLEMLER[type(d.op)](gez(d.left), gez(d.right))
        raise ValueError(f"çözülemeyen ifade: {ast.unparse(d)}")
    return gez(ast.parse(ifade, mode="eval").body)


def denetle(metin):
    plan_metni, cozum_metni = metin.split("Çözüm:")
    plan_adimlari = {int(n) for n in re.findall(r"^(\d+)\.", plan_metni, re.MULTILINE)}
    degiskenler, uygulanan, sorunlar = {}, set(), []
    for no, ad, sag in re.findall(r"^Adım (\d+): (\w+) = (.+)$", cozum_metni, re.MULTILINE):
        uygulanan.add(int(no))
        parcalar = [p.strip() for p in sag.split("=")]
        deger = hesapla(parcalar[0], degiskenler)
        if len(parcalar) > 1 and float(parcalar[-1]) != deger:
            sorunlar.append(f"Adım {no}: {ad} {parcalar[-1]} yazılmış, hesap {deger} veriyor")
        degiskenler[ad] = deger
    for eksik in sorted(plan_adimlari - uygulanan):
        sorunlar.append(f"Plan adımı {eksik} uygulanmamış")
    return degiskenler, sorunlar


degiskenler, sorunlar = denetle(model_cevabi)
print(degiskenler)
print(sorunlar)
```

```text
Soru: Bir okul 6 koli kalem alıyor, her kolide 24 kalem var. 24 kalemi öğretmenlere veriyor, kalanını 12 öğrenciye eşit dağıtıyor. Öğrenci başına kaç kalem düşer?
Önce problemi anlayalım, ilgili değişkenleri ve sayılarını çıkaralım ve bir plan yapalım. Sonra planı uygulayalım, ara değişkenleri hesaplayalım (hesaplara ve sağduyuya dikkat ederek), problemi adım adım çözelim ve cevabı gösterelim.
Yanıtını 'Plan:' ve 'Çözüm:' başlıklarıyla yaz. Çözümde her adımı 'Adım N: ad = ifade = sonuç' biçiminde yaz.

{'koli': 6, 'kolideki': 24, 'toplam': 144, 'kisi_basi': 12.0}
['Plan adımı 3 uygulanmamış']
```

Çıktı öğretici: sahte cevaptaki **bütün hesaplar doğru**. 6 × 24 = 144 ve 144 / 12 = 12. Bir hesap denetleyicisi bu cevapta hiçbir sorun bulamazdı. Ama model planın üçüncü adımını, öğretmenlere verilen 24 kalemi çıkarmayı, hiç uygulamadı ve bu yüzden cevap yanlış: doğrusu (144 − 24) / 12 = 10 olmalıydı. Bu tam olarak makalenin "eksik adım hatası" dediği şeydir ve onu yakalayan, planın çözümle karşılaştırılmasıdır.

Denetim bir sorun bulduğunda ne yapacağınız uygulamanıza bağlıdır. Basit bir yol, sorunu modele geri bildirmektir: "Planının 3. adımını uygulamadın. Çözümü bu adımı da içerecek biçimde yeniden yaz." Bu, modelin kendi planını bir kontrol listesi olarak kullanmasını sağlar.

::: warning Kodla denetim, modelin uyduğu biçime bağlıdır
Yukarıdaki denetleyici, modelin `Adım N: ad = ifade = sonuç` biçimine uymasına dayanır. Model biçimi bozarsa (adım numaralarını yazmazsa, ifadeleri sözle anlatırsa) denetleyici hiçbir adımı bulamaz ve her plan adımını "uygulanmamış" sayar. Biçim kuralını prompt'ta açıkça verin, biçime uymayan cevapları ayrı bir hata olarak sayın ve mümkünse planı ve adımları yapılandırılmış bir çıktı (örneğin bir JSON listesi) olarak isteyin. Bkz. [JSON prompt'u](./json-prompting).
:::

::: tip Akılda tutun
Planı ve çözümü ayrı ve okunabilir bir biçimde yazdırın. Böylece yalnızca hesapları değil, planın her adımının gerçekten uygulanıp uygulanmadığını da kodla denetleyebilirsiniz.
:::

## Akıl yürüten modeller ve ajanlarda planlama

Planla ve çöz, standart bir modelin akıl yürütmesini bir talimatla yapılandırma fikridir. [Akıl yürüten modeller](../10-large-language-models/reasoning-models) ise bu yapılandırmayı eğitimle öğrenmiştir. Anthropic'in prompt yazma rehberi (Kasım 2026 itibarıyla), düşünme özelliği açıkken elle yazılmış adım adım bir planın, "iyice düşün" gibi genel bir talimattan çoğu zaman daha kötü sonuç verdiğini söyler. OpenAI'ın akıl yürüten modeller için önerileri de adımları tarif etmek yerine hedefi, kısıtları ve başarı ölçütlerini vermeyi önerir. Bu modellerde PS+ gibi bir tetikleyici eklemek büyük olasılıkla gereksizdir; ayrıntılar [Düşünce zinciri](./chain-of-thought-prompting) konusunda.

Planlama fikri ise başka bir yerde çok canlıdır: çok adımlı işler yapan ajanlarda. Bir ajanın önce görevin planını yazması, sonra adımları tek tek çalıştırması ve her adımdan sonra planı güncellemesi yaygın bir tasarımdır. Bu kullanımda plan yalnızca modelin kendi düşüncesi için değil, sizin için de değerlidir: hangi adımların yapılacağını işe başlamadan görür, gerekirse onaylar ve ilerlemeyi plana göre izlersiniz. Klasik yapay zekadaki planlama fikri 3. bölümdeki [Planlama sistemleri](../03-fundamentals/planning-systems) konusunda, ajanlardaki planlama AI ajanları bölümünde (Bölüm 19) anlatılıyor.

::: tip Akılda tutun
Akıl yürüten modellerde PS tetikleyicisi büyük olasılıkla gereksizdir. Planı yazdırmanın asıl değeri, planın sizin için de okunabilir ve denetlenebilir olduğu çok adımlı işlerdedir.
:::

## Sınırlar

Planla ve çöz basit bir tekniktir ve sınırları da buna göredir. Makaledeki sonuçlar tek bir model ailesiyle (`text-davinci-003`), İngilizce sorularla ve çoğunlukla matematik problemleriyle elde edildi. Kazançlar birkaç puan düzeyindedir; MultiArith gibi kolay testlerde büyük, GSM8K gibi zor testlerde küçüktür. Model kötü bir plan yazarsa, planı sadakatle uygulamak onu yanlış cevaba götürür: plan, hatayı önlemenin değil, hatayı görünür kılmanın bir yoludur.

[En kolaydan en zora prompt](./least-to-most-prompting) ile farkı da burada yatar. Orada her alt problem ayrı bir çağrıda çözülür ve her ara cevap denetlenebilir. Planla ve çöz ise plan ve çözümü tek bir cevapta üretir: daha ucuzdur, ama ara adımlara müdahale etme imkanı yoktur.

## Tuzaklar

::: warning Plan yazmak, planı uygulamak demek değildir
Model iyi bir plan yazıp çözüm sırasında bir adımını atlayabilir ya da planda olmayan bir şey yapabilir. Python örneğindeki hata tam olarak budur. Planı bir kontrol listesi olarak kullanın: çözümde her plan adımının izini arayın.
:::

::: warning Kısa sorularda PS gereksiz uzunluk ekler
"2 + 2 kaç eder?" gibi bir soruya PS+ tetikleyicisi eklemek, modelin değişken listesi ve dört maddelik bir plan yazmasına yol açabilir. Bu, cevabın gelme süresini ve maliyeti artırır, doğruluğa bir şey katmaz. Tetikleyiciyi yalnızca çok adımlı sorular için kullanın; kolay soruları doğrudan cevaplatın.
:::

::: danger Planı otomatik olarak çalıştırmadan önce denetleyin
Plan, bir ajanın yapacağı eylemlerin listesi olduğunda (dosya silmek, e-posta göndermek, bir kaydı güncellemek), modelin yazdığı her adımı otomatik olarak çalıştırmak tehlikelidir. Plan, girdideki gizli bir talimatla değiştirilmiş olabilir ya da model görevi yanlış anlamış olabilir. Planı çalıştırmadan önce izin verilen eylemlerle karşılaştırın ve geri alınamayan adımlar için kullanıcı onayı isteyin. Bkz. [İstem enjeksiyonu](./prompt-injection).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Planla ve çöz prompt'u | Plan-and-solve prompting (PS) | Modelden önce bir plan yapmasını, sonra planı adım adım uygulamasını istemek. |
| PS+ | PS+ prompting | Değişken çıkarma ve hesaplara dikkat talimatlarıyla genişletilmiş PS. |
| Tetikleyici cümle | Trigger sentence | Modelin davranışını değiştirmek için prompt'a eklenen kısa talimat. |
| Hesap hatası | Calculation error | Yol doğruyken bir işlemin yanlış yapılması. |
| Eksik adım hatası | Missing-step error | Çözüm için gereken bir ara adımın atlanması. |
| Anlam hatası | Semantic misunderstanding | Sorunun yanlış anlaşılması ya da tutarsız bir yol izlenmesi. |
| Cevap çıkarma | Answer extraction | Uzun bir akıl yürütmeden son cevabı ayrı bir adımda almak. |

## Özet

::: tip Özet
- Planla ve çöz, modelden önce problemi anlamasını ve bir plan yapmasını, sonra planı adım adım uygulamasını isteyen örneksiz bir prompt tekniğidir (Wang ve arkadaşları, 2023).
- Örneksiz CoT'nin GSM8K'deki hataları üç türdü: %7 hesap, %12 eksik adım ve %27 anlam hatası (100 soruda). PS+ tetikleyicisinin her parçası bu hatalardan birini hedefler.
- `text-davinci-003` ile GSM8K'de örneksiz CoT %56,4, PS %58,2, PS+ %59,3 verdi; 8 örnekli CoT %58,4'tü. PS+ ve öz tutarlılık birlikte %73,7'ye ulaştı.
- Uzun bir çözümden cevabı almak için ikinci bir cevap çıkarma çağrısı ya da ayrı bir cevap alanı kullanın.
- Plan ve çözüm ayrı yazıldığında, kodla yalnızca hesapları değil, planın her adımının uygulanıp uygulanmadığını da denetleyebilirsiniz.
- Akıl yürüten modellerde PS tetikleyicisi büyük olasılıkla gereksizdir; planlamanın asıl değeri, planın denetlenebildiği çok adımlı işlerdedir.
- Plan yazmak planı uygulamak demek değildir; eylem içeren planları çalıştırmadan önce denetleyin.
:::

## Kaynaklar

- [Wang ve arkadaşları (2023): Plan-and-Solve Prompting: Improving Zero-Shot Chain-of-Thought Reasoning by Large Language Models (arXiv)](https://arxiv.org/abs/2305.04091)
- [Wang ve arkadaşları (2023): Plan-and-Solve Prompting, HTML sürümü (ar5iv)](https://ar5iv.labs.arxiv.org/html/2305.04091)
- [Kojima ve arkadaşları (2022): Large Language Models are Zero-Shot Reasoners (arXiv)](https://arxiv.org/abs/2205.11916)
- [OpenAI API belgeleri: Reasoning best practices](https://developers.openai.com/api/docs/guides/reasoning-best-practices)
- [Anthropic belgeleri: Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
