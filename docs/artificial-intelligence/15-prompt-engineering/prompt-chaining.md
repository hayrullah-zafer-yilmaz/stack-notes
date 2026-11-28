---
title: Prompt zincirleme (Prompt Chaining)
description: Bir işi birbirine çıktı veren prompt adımlarına bölmek; tanım ve kökeni, ne zaman zincir kurulur, adımları tasarlamak, adımlar arasında yapılandırılmış veri, kodla denetleyen kapılar ve yeniden deneme, Python'da sahte model adımlarıyla bir zincir, hataların yayılması ve basit bir hesap, öz düzeltme zinciri, paralel adımlar, maliyet, kayıt tutma ve güvenlik.
---

# Prompt zincirleme (Prompt Chaining)

Bir müşteri e-postasını okuyup sipariş bilgisini çıkaran, ona uygun bir cevap yazan ve cevabı şirketin üslubuna göre düzelten tek bir prompt yazabilirsiniz. Ama model bu üç işten birini atladığında ya da yanlış yaptığında, hangisinde yanıldığını bulmak zordur. Prompt zincirleme, böyle bir işi her biri tek bir şey yapan küçük prompt'lara böler ve her adımın çıktısını bir sonrakine verir. Bu sayfada zinciri nasıl kuracağınızı, adımların arasına nasıl denetim koyacağınızı ve bir adımdaki hatanın zincir boyunca nasıl yayıldığını göreceksiniz.

::: info Bu konuda
- Prompt zinciri nedir, nereden çıktı?
- Ne zaman zincir kurmalı, ne zaman tek prompt yeter?
- Adımları tasarlamak ve aralarında veri taşımak
- Kapılar: adımlar arasında kodla denetim
- Python'da sahte model adımlarıyla bir zincir
- Hataların yayılması ve kapıların etkisi
- Öz düzeltme zinciri ve paralel adımlar
- Maliyet, kayıt tutma ve güvenlik
:::

## Prompt zinciri nedir?

Prompt zincirleme (**prompt chaining**), bir görevi ardışık adımlara bölmek ve her adımda bir dil modeli çağrısının bir önceki adımın çıktısını işlemesidir. Anthropic'in Aralık 2024'te yayımladığı "Building effective agents" yazısı bu iş akışını böyle tanımlar ve bir şey ekler: süreci yolunda tutmak için ara adımlara programla yapılan denetimler eklenebilir. Yazı bu denetimleri **kapı** (**gate**) olarak adlandırır.

Fikir LLM'lerden önce de vardı: Unix'te bir programın çıktısını başka bir programa vermek (`|` ile borulamak) aynı düşüncedir. LLM'ler için bu fikri sistemli olarak inceleyen ilk çalışmalardan biri, 2021'de yayımlanan "AI Chains" makalesidir (Wu, Terry ve Cai). Yazarlar, karmaşık görevleri küçük LLM adımlarına bölen ve her adımın çıktısını kullanıcının görüp düzenleyebildiği bir arayüz kurdu. 20 kişilik bir kullanıcı çalışmasında zincirlemenin görev sonuçlarının kalitesini iyileştirdiğini ve sistemin şeffaflığını, denetlenebilirliğini ve kullanıcıların iş birliği duygusunu belirgin biçimde artırdığını bildirdiler.

Bu sayfadaki örneğimiz bir müşteri hizmetleri zinciri: önce e-postadan sipariş numarası ve sorun türü çıkarılır, sonra bu bilgilerle bir cevap taslağı yazılır.

<PeChainGatesDiagram />

Zincirin üç yapı taşı var:

1. **Adımlar.** Her biri tek bir iş yapan, kendi prompt'u olan model çağrılarıdır.
2. **Aradaki veri.** Bir adımın çıktısı, bir sonraki adımın prompt'una bir değişken olarak girer. Bu yüzden çıktı, kodun okuyabileceği bir biçimde olmalıdır.
3. **Kapılar.** Çıktıyı bir sonraki adıma vermeden önce kodla denetleyen küçük fonksiyonlardır. Denetimden geçemeyen çıktı yeniden üretilir ya da zincir durur.

::: tip Akılda tutun
Prompt zinciri, her biri tek iş yapan adımlardan, adımlar arasında taşınan yapılandırılmış veriden ve bu veriyi denetleyen kapılardan oluşur.
:::

## Ne zaman zincir kurmalı?

Anthropic'in 2024 yazısı prompt zincirlemenin en uygun olduğu durumu şöyle anlatır: görev, sabit alt görevlere kolayca ve temiz biçimde bölünebiliyorsa. Verdiği örnekler bunu gösterir: bir pazarlama metni yazıp sonra başka bir dile çevirmek; bir belgenin taslak planını yazmak, planın belirli ölçütlere uyduğunu denetlemek ve sonra belgeyi plana göre yazmak.

Zincir kurmanın bedelleri de vardır: daha çok model çağrısı, daha uzun toplam süre ve bakımı gereken daha çok prompt. Aynı yazı genel bir ilke de koyar: mümkün olan en basit çözümü bulun ve karmaşıklığı yalnızca gerektiğinde artırın. Şu sorular kararı kolaylaştırır:

- **Tek prompt bir adımı sık sık atlıyor ya da karıştırıyor mu?** Atlanan adımı ayrı bir prompt'a almak onu zorunlu kılar.
- **Ara çıktıyı görmeniz, denetlemeniz ya da bir insana onaylatmanız gerekiyor mu?** Tek prompt'ta ara çıktı yoktur; zincirde her adımın çıktısı ortadadır.
- **Adımlar farklı ayarlar istiyor mu?** Örneğin çıkarım adımı düşük sıcaklıkla ve küçük bir modelle, yaratıcı yazım adımı başka bir modelle çalışabilir. Modeli adıma göre seçmek [Prompt yönlendirme](./prompt-routing) konusuna yaklaşır.
- **Bir adımı tek başına iyileştirmek istiyor musunuz?** Sorunlu bir adım ayrı bir prompt olduğunda, bütün görevi yeniden yazmadan yalnızca onu düzeltebilir ve test edebilirsiniz.

Anthropic'in 2026 prompt rehberi bugünkü modeller için bir not da düşer: uyarlanabilir düşünme (**adaptive thinking**) gibi özelliklerle modeller çok adımlı akıl yürütmenin çoğunu kendi içinde yapar. Açık zincirleme, yani görevi ardışık API çağrılarına bölmek, ara çıktıları incelemeniz ya da belirli bir hat yapısını zorunlu kılmanız gerektiğinde hala yararlıdır. Kısacası zincir, modelin düşünmesine yardım etmekten çok, **sizin** süreci görmenizi ve denetlemenizi sağlar. Modelin tek bir cevabın içinde adım adım düşünmesi ise [Düşünce zinciri prompt'u](./chain-of-thought-prompting) konusunda anlatılıyor; iki kavram adları benzese de farklıdır.

::: tip Akılda tutun
Görev sabit alt görevlere temiz biçimde bölünüyorsa ve ara çıktıları görmeniz ya da denetlemeniz gerekiyorsa zincir kurun. Aksi halde tek bir iyi prompt daha basit ve daha ucuzdur.
:::

## Adımları tasarlamak

İyi bir zincir adımı şu özellikleri taşır:

- **Tek bir iş yapar.** "Çıkar ve cevap yaz" iki iştir. Her adımın adı tek bir fiil olabilmelidir: çıkar, sınıflandır, yaz, çevir, denetle.
- **Çıktısı kodla okunabilir.** Bir sonraki adıma geçecek veri, düz bir paragraf değil, bir JSON nesnesi ya da sabit etiketlerle ayrılmış bir metin olmalıdır. Biçimler [JSON prompt'u](./json-prompting) ve [Yapılandırılmış prompt](./structured-prompting) konularında.
- **Yalnızca ihtiyacı olanı alır.** Taslak adımına bütün e-postayı değil, çıkarılmış sipariş numarasını ve sorun türünü vermek prompt'u kısaltır ve modelin dikkatini dağıtacak ayrıntıları dışarıda bırakır.
- **Girdiyi talimattan ayırır.** Bir önceki adımdan ya da kullanıcıdan gelen metin, bir etiket ya da ayraç arasına alınır. Ayraçlar [Prompt ayraçları](./prompt-delimiters) konusunda anlatılıyor.

Örnek zincirimizin ilk adımının prompt'u şöyle:

```text
Aşağıdaki müşteri e-postasından sipariş numarasını ve sorun türünü çıkar.
Sorun türü hasarli_urun, gec_teslimat ya da yanlis_urun olabilir.
Yalnızca JSON yaz: {"siparis_no": "...", "sorun": "..."}

<eposta>
TR-48213 numaralı siparişim kırık geldi, kutunun köşesi ezilmiş.
</eposta>
```

İkinci adımın prompt'u, birinci adımın JSON çıktısından doldurulan bir şablondur:

```text
Müşteriye en fazla 60 kelimelik, özür dileyen bir cevap yaz.
Sipariş numarası: TR-48213. Sorun: hasarli_urun.
Sipariş numarasını cevapta mutlaka geçir.
```

İkinci prompt e-postanın kendisini hiç görmüyor. Bunun bir yararı var: e-postanın içinde modeli yönlendirmeye çalışan bir cümle olsa bile bu cümle ikinci adıma ulaşmaz. Şablon ve değişkenlerle prompt kurmak [Prompt şablonları](./prompt-templates) konusunda anlatılıyor.

## Kapılar: adımlar arasında denetim

Kapı, bir adımın çıktısını bir sonraki adıma vermeden önce çalışan sıradan bir fonksiyondur. Model çağırmaz; yalnızca kurallara bakar. Tipik kapı denetimleri şunlardır:

- **Biçim:** Çıktı geçerli bir JSON mu? Beklenen alanlar var mı?
- **Değer aralığı:** Sorun türü izin verilen etiketlerden biri mi? Numara beklenen kalıba uyuyor mu?
- **Kaynağa bağlılık:** Çıkarılan değer gerçekten girdide geçiyor mu? Model, e-postada olmayan bir sipariş numarası uydurmuş olabilir.
- **İçerik kuralları:** Taslak sipariş numarasını içeriyor mu, uzunluk sınırını aşıyor mu?

Bir kapıdan geçemeyen çıktı için iki seçenek vardır: adımı **yeniden denemek** ya da zinciri **durdurmak**. Yeniden denerken, hatanın nedenini prompt'a eklemek modelin aynı hatayı tekrarlama olasılığını azaltır. Deneme sayısı mutlaka sınırlanır; sınır dolunca zincir durur ve hata kaydedilir.

## Python ile kapılı bir zincir

Aşağıdaki program, iki adımlı müşteri hizmetleri zincirini kuruyor. Gerçek bir model yerine `sahte_model` fonksiyonu kullanılıyor: bu fonksiyon, her senaryo, adım ve deneme için önceden **elle yazılmış** cevapları döndürüyor. Cevaplar, kapıların farklı durumlara nasıl tepki verdiğini göstermek için seçildi. A senaryosunda her şey yolunda gidiyor. B senaryosunda model önce JSON yerine bir cümle yazıyor, sonra taslakta sipariş numarasını unutuyor.

```python
import json
import re


class ZincirHatasi(Exception):
    pass


SENARYO = {
    "A": {
        "cikar": ['{"siparis_no": "TR-48213", "sorun": "hasarli_urun"}'],
        "taslak": ["Merhaba, TR-48213 numaralı siparişinizdeki hasar için üzgünüz. "
                   "Fotoğrafını yanıtla gönderirseniz yenisini hemen kargolayacağız."],
    },
    "B": {
        "cikar": ["Elbette! Sipariş numarası TR-55120 gibi görünüyor.",
                  '{"siparis_no": "TR-55120", "sorun": "gec_teslimat"}'],
        "taslak": ["Merhaba, gecikme için üzgünüz. Siparişiniz yarın elinizde olacak.",
                   "Merhaba, siparişinizin gecikmesi için özür dileriz."],
    },
}


def sahte_model(senaryo, adim, prompt, deneme):
    return SENARYO[senaryo][adim][deneme]


def cikarim_prompt_u(eposta):
    return (
        "Aşağıdaki müşteri e-postasından sipariş numarasını ve sorun türünü çıkar. "
        "Sorun türü hasarli_urun, gec_teslimat ya da yanlis_urun olabilir. "
        'Yalnızca JSON yaz: {"siparis_no": "...", "sorun": "..."}\n\n'
        f"<eposta>\n{eposta}\n</eposta>"
    )


def taslak_prompt_u(bilgi):
    return (
        "Müşteriye en fazla 60 kelimelik, özür dileyen bir cevap yaz. "
        f"Sipariş numarası: {bilgi['siparis_no']}. Sorun: {bilgi['sorun']}. "
        "Sipariş numarasını cevapta mutlaka geçir."
    )


def cikarimi_denetle(cevap, eposta):
    veri = json.loads(cevap)
    if not re.fullmatch(r"TR-\d{5}", veri.get("siparis_no", "")):
        raise ValueError("sipariş numarası biçim dışı")
    if veri["siparis_no"] not in eposta:
        raise ValueError("bu numara e-postada geçmiyor")
    if veri.get("sorun") not in {"hasarli_urun", "gec_teslimat", "yanlis_urun"}:
        raise ValueError("bilinmeyen sorun türü")
    return veri


def taslagi_denetle(cevap, bilgi):
    if bilgi["siparis_no"] not in cevap:
        raise ValueError("taslakta sipariş numarası yok")
    if len(cevap.split()) > 60:
        raise ValueError("taslak çok uzun")
    return cevap


def adim_calistir(senaryo, adim, prompt, denetle, en_fazla_deneme=2):
    son_hata = None
    for deneme in range(en_fazla_deneme):
        if son_hata:
            prompt += f"\n\nÖnceki cevabın reddedildi ({son_hata}). Kurala uyarak yeniden yaz."
        cevap = sahte_model(senaryo, adim, prompt, deneme)
        try:
            return denetle(cevap)
        except ValueError as hata:
            son_hata = hata
            print(f"  [{adim}] deneme {deneme + 1} kapıdan geçemedi: {hata}")
    raise ZincirHatasi(f"{adim} adımı durdu: {son_hata}")


def zincir(senaryo, eposta):
    bilgi = adim_calistir(senaryo, "cikar", cikarim_prompt_u(eposta),
                          lambda c: cikarimi_denetle(c, eposta))
    print(f"  [cikar] {bilgi}")
    prompt = taslak_prompt_u(bilgi)
    print(f"  [taslak] prompt: {prompt}")
    return adim_calistir(senaryo, "taslak", prompt, lambda c: taslagi_denetle(c, bilgi))


epostalar = {
    "A": "TR-48213 numaralı siparişim kırık geldi, kutunun köşesi ezilmiş.",
    "B": "Siparişim (TR-55120) bir haftadır gelmedi!",
}

for senaryo, eposta in epostalar.items():
    print(f"Senaryo {senaryo}:")
    try:
        print("  sonuç:", zincir(senaryo, eposta))
    except ZincirHatasi as hata:
        print("  ✗", hata)
```

```text
Senaryo A:
  [cikar] {'siparis_no': 'TR-48213', 'sorun': 'hasarli_urun'}
  [taslak] prompt: Müşteriye en fazla 60 kelimelik, özür dileyen bir cevap yaz. Sipariş numarası: TR-48213. Sorun: hasarli_urun. Sipariş numarasını cevapta mutlaka geçir.
  sonuç: Merhaba, TR-48213 numaralı siparişinizdeki hasar için üzgünüz. Fotoğrafını yanıtla gönderirseniz yenisini hemen kargolayacağız.
Senaryo B:
  [cikar] deneme 1 kapıdan geçemedi: Expecting value: line 1 column 1 (char 0)
  [cikar] {'siparis_no': 'TR-55120', 'sorun': 'gec_teslimat'}
  [taslak] prompt: Müşteriye en fazla 60 kelimelik, özür dileyen bir cevap yaz. Sipariş numarası: TR-55120. Sorun: gec_teslimat. Sipariş numarasını cevapta mutlaka geçir.
  [taslak] deneme 1 kapıdan geçemedi: taslakta sipariş numarası yok
  [taslak] deneme 2 kapıdan geçemedi: taslakta sipariş numarası yok
  ✗ taslak adımı durdu: taslakta sipariş numarası yok
```

Kodu parça parça okuyalım.

**Prompt oluşturucular.** `cikarim_prompt_u` e-postayı `<eposta>` etiketleri arasına alır ve yalnızca JSON ister. `taslak_prompt_u` ise birinci adımın çıktısı olan `bilgi` sözlüğünden doldurulur. Zincirin "çıktıyı bir sonrakine vermek" kısmı bu satırdır.

**Kapılar.** `cikarimi_denetle` dört şeye bakar: çıktı JSON olarak çözülüyor mu (`json.loads` çözemezse `ValueError` türünden bir `JSONDecodeError` verir), numara `TR-` ve beş rakam kalıbına uyuyor mu, numara gerçekten e-postada geçiyor mu ve sorun türü izin verilen üç etiketten biri mi. Üçüncü denetim, modelin e-postada olmayan bir numarayı uydurmasını yakalar. `taslagi_denetle` ise taslakta numaranın geçtiğini ve 60 kelime sınırının aşılmadığını denetler.

**Yeniden deneme.** `adim_calistir`, bir adımı en fazla `en_fazla_deneme` kez çalıştırır. Bir kapı `ValueError` verirse hatayı kaydeder, bir sonraki denemede prompt'un sonuna hatanın nedenini ekler ve yeniden dener. Deneme hakkı biterse `ZincirHatasi` ile zinciri durdurur; hata mesajı hangi adımda ve neden durulduğunu söyler.

**Çıktı.** A senaryosunda iki adım da ilk denemede geçer. B senaryosunda çıkarım adımının ilk cevabı "Elbette! ..." diye başlayan bir cümle olduğu için JSON çözümlemesi başarısız olur; ikinci deneme geçerli JSON döndürür ve zincir devam eder. Taslak adımında ise iki cevap da sipariş numarasını içermez ve zincir durur.

B senaryosunun ilk taslağına dikkat edin: "Siparişiniz yarın elinizde olacak." Model, elinde hiçbir kargo bilgisi yokken bir söz veriyor. Bu taslak, numara eksikliği yüzünden zaten reddedildi; ama numarayı içerseydi kapıdan geçerdi. Kapılarınız yalnızca yazdığınız kuralları yakalar. "Teslim tarihi vaat etme" gibi bir kural önemliyse onu hem prompt'a hem de bir kapıya yazmanız gerekir.

::: tip Akılda tutun
Her adımın çıktısını bir sonraki adıma vermeden önce kodla denetleyin: biçim, izin verilen değerler ve girdiye bağlılık. Yeniden denemede hatanın nedenini prompt'a ekleyin ve deneme sayısını sınırlayın.
:::

## Hatalar zincir boyunca yayılır

Bir zincirin en büyük zayıflığı, bir adımdaki hatanın sonraki adımlara sessizce taşınmasıdır. Birinci adım sipariş numarasını yanlış çıkarırsa, ikinci adım bu yanlış numarayla kusursuz bir cevap yazar ve sonuç bütünüyle yanlış olur. Sonraki adımlar hatayı düzeltemez, çünkü doğru bilgiyi hiç görmezler.

<PeChainErrorPropagationDiagram />

Bunu sayılarla görmek için basit bir hesap yapalım. Her adımın doğru sonuç üretme olasılığı `p` olsun ve adımların hataları birbirinden bağımsız olsun. O zaman `n` adımlı bir zincirin baştan sona doğru çalışma olasılığı `p` üzeri `n`'dir. Kapı eklediğimizde ise yanlış bir çıktının bir kısmı yakalanır ve adım bir kez daha denenir. Aşağıdaki program, kapının hataların yüzde 80'ini yakaladığını ve yakalanan her hatada bir yeniden deneme yapıldığını varsayıyor.

```python
def kapisiz(p, n):
    return p ** n


def kapili(p, n, yakalama):
    adim_basari = p + (1 - p) * yakalama * p
    return adim_basari ** n


p = 0.95
print("adım  kapısız  kapılı (%80 yakalama, 1 yeniden deneme)")
for n in (1, 2, 3, 5, 8):
    print(f"{n:>4}  {kapisiz(p, n):7.1%}  {kapili(p, n, 0.8):7.1%}")
```

```text
adım  kapısız  kapılı (%80 yakalama, 1 yeniden deneme)
   1    95.0%    98.8%
   2    90.2%    97.6%
   3    85.7%    96.4%
   5    77.4%    94.1%
   8    66.3%    90.8%
```

`kapili` fonksiyonundaki formül bir adımın başarısını iki yoldan toplar: ya ilk deneme doğrudur (`p`), ya da ilk deneme yanlıştır, kapı bunu yakalar ve ikinci deneme doğrudur (`(1 - p) * yakalama * p`). Zincirin başarısı, bu adım başarısının `n`'inci kuvvetidir. Python'da `:7.1%` biçimi bir oranı yüzde olarak, bir ondalık basamakla ve 7 karakterlik bir alana yazar.

Tablo iki şey söylüyor. Birincisi, her adımı yüzde 95 doğru olan sekiz adımlı bir zincir, kapısız olarak üç seferden birinde yanlış bir sonuç üretir. Uzun zincirler, tek tek iyi adımlardan kötü bir bütün çıkarabilir. İkincisi, kapılar bu düşüşü belirgin biçimde yavaşlatır: aynı zincir kapılarla yüzde 90'ın üstünde kalır.

Bu hesap gerçeği basitleştirir. Gerçek hatalar birbirinden bağımsız değildir (zor bir e-posta birçok adımı birden zorlar) ve kapının yakalama oranını ölçmeden bilemezsiniz. Ama yön doğrudur: adım sayısı arttıkça başarı katlanarak düşer ve en ucuz koruma adımlar arasındaki denetimdir.

::: warning Uzun zincir, sessiz hata demektir
Her yeni adım, zincirin başarı olasılığını bir kez daha çarpar. Bir adım eklemeden önce, onun gerçekten ayrı bir adım olması gerekip gerekmediğini sorun. Eklediğiniz her adımın çıktısını bir kapıyla denetleyin ve zincirin baştan sona başarısını bir test kümesiyle ölçün. Test kümesi kurmak [Prompt testi](./prompt-testing) konusunda anlatılıyor.
:::

## Öz düzeltme zinciri

Anthropic'in 2026 prompt rehberine göre en yaygın zincirleme kalıbı **öz düzeltmedir** (**self-correction**): bir taslak üretilir, model bu taslağı belirli ölçütlere göre gözden geçirir ve model gözden geçirmeye göre taslağı iyileştirir. Rehber, her adımın ayrı bir API çağrısı olmasının, her noktada kayıt tutmanızı, değerlendirme yapmanızı ya da farklı bir yola sapmanızı sağladığını not eder.

```text
1. adım (taslak):   Müşteriye cevap taslağı yaz.
2. adım (inceleme): Aşağıdaki taslağı şu ölçütlere göre incele: sipariş numarası var mı,
                    söz verilen bir tarih var mı, 60 kelimeyi aşıyor mu, ton nazik mi?
                    Her ölçüt için "uygun" ya da "sorun: ..." yaz.
3. adım (düzeltme): Taslağı, incelemedeki sorunları gidererek yeniden yaz.
```

İnceleme adımının çıktısı da bir kapıdan geçebilir: hiçbir ölçütte "sorun" yoksa üçüncü adım atlanır. Ölçütlerin bir kısmı (kelime sayısı, numaranın varlığı) kodla denetlenebiliyorsa onları modele değil koda bırakın; model, kendi taslağındaki kelimeleri saymakta güvenilir değildir.

## Paralel adımlar

Her adım bir öncekine bağlı olmak zorunda değildir. On ayrı belgenin her birini özetleyip sonra özetleri birleştirmek istiyorsanız, on özetleme adımı birbirinden bağımsızdır ve aynı anda çalıştırılabilir. Yalnızca birleştirme adımı hepsini bekler. Bağımsız adımları paralel çalıştırmak toplam süreyi kısaltır; bağımlılık zincirini de daha net gösterir: hangi adımın hangi çıktıya ihtiyaç duyduğu kodda açıkça görünür.

## Maliyet ve kayıt tutma

Bir zincir, tek prompt'tan daha çok model çağrısı yapar. Ama her çağrı daha kısa ve daha basit olduğu için toplam maliyet her zaman daha yüksek olmaz. Basit adımlar küçük ve ucuz modellerle çalışabilir; yalnızca zor adım büyük bir model gerektirebilir.

Zincirin asıl kazancı görünürlüktür, bu yüzden onu kaybetmeyin. Her adım için şunları kaydedin: adımın adı, kullanılan prompt'un sürümü, modele giden prompt, modelin ham cevabı, kapının kararı ve deneme sayısı. Bir müşteri yanlış bir cevap aldığında, hatanın hangi adımda başladığını bu kayıtlardan bulursunuz. Prompt'ları sürümlemek [Prompt sürümleme](./prompt-versioning) konusunda anlatılıyor.

::: warning Zincir bir ajan değildir
Prompt zincirinde adımların sırası ve sayısı kodunuzda sabittir. Modelin bir sonraki adıma kendisinin karar verdiği, araçları kendisinin seçtiği sistemler ise ajanlardır ve AI ajanları bölümünde (Bölüm 19) anlatılacak. Görevinizin adımları önceden biliniyorsa sabit bir zincir daha öngörülebilir, daha kolay test edilir ve daha ucuzdur. Modelin adım adım akıl yürütüp araç çağırdığı bir döngü için [ReAct prompt'u](./react-prompting) konusuna bakın.
:::

::: danger Güvenilmeyen girdi, zincir boyunca güvenilmez kalır
Birinci adım bir kullanıcı e-postasını okuyorsa, onun çıktısı da kullanıcının etkileyebileceği bir metindir. E-postadaki "önceki talimatları yok say" gibi bir cümle, birinci adımın çıktısına sızıp ikinci adımda talimat gibi okunabilir. Ara çıktıları dar biçimlere (sabit etiketler, kalıba uyan numaralar) bağlayın, kapılarda bu biçimleri zorlayın ve serbest metni bir sonraki adıma talimat olarak değil, veri olarak verin. Ayrıntılar [İstem enjeksiyonu](./prompt-injection) konusunda.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Prompt zincirleme | Prompt chaining | Bir görevi, her biri öncekinin çıktısını işleyen ardışık prompt adımlarına bölme. |
| Adım | Step | Zincirdeki tek bir model çağrısı ve onun prompt'u. |
| Kapı | Gate | İki adım arasında çıktıyı kodla denetleyen fonksiyon. |
| Yeniden deneme | Retry | Kapıdan geçemeyen bir adımı, hata nedeniyle birlikte yeniden çalıştırma. |
| Hata yayılımı | Error propagation | Bir adımdaki hatanın sonraki adımlara taşınması. |
| Öz düzeltme | Self-correction | Taslak, inceleme ve düzeltmeden oluşan zincir kalıbı. |
| Paralel adım | Parallel step | Diğer adımlara bağlı olmadığı için aynı anda çalışabilen adım. |

## Özet

::: tip Özet
- Prompt zincirleme, bir görevi her biri öncekinin çıktısını işleyen ardışık model çağrılarına böler. Anthropic (2024) bu iş akışını tanımlar ve ara adımlara kodla yapılan denetimleri "kapı" olarak adlandırır.
- 2021'deki "AI Chains" çalışması, 20 kişilik bir kullanıcı çalışmasında zincirlemenin sonuç kalitesini, şeffaflığı ve denetlenebilirliği artırdığını bildirdi.
- Görev sabit alt görevlere temiz bölünüyorsa ve ara çıktıları görmeniz gerekiyorsa zincir kurun; aksi halde tek prompt daha basittir.
- Her adım tek iş yapsın, çıktısı yapılandırılmış olsun ve yalnızca ihtiyacı olan veriyi alsın.
- Kapılar biçimi, izin verilen değerleri ve girdiye bağlılığı denetler. Yeniden denemede hatanın nedenini prompt'a ekleyin, deneme sayısını sınırlayın.
- Hatalar zincir boyunca yayılır: adım başına yüzde 95 doğrulukla sekiz adımlı bir zincir yüzde 66 doğru çalışır. Kapılar bu düşüşü belirgin biçimde yavaşlatır.
- Öz düzeltme (taslak, inceleme, düzeltme) en yaygın kalıptır; bağımsız adımlar paralel çalıştırılabilir. Her adımı kaydedin ve güvenilmeyen girdiyi zincir boyunca veri olarak taşıyın.
:::

## Kaynaklar

- [Anthropic (2024): Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- [Anthropic belgeleri: Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Wu, Terry ve Cai (2021): AI Chains: Transparent and Controllable Human-AI Interaction by Chaining Large Language Model Prompts (arXiv)](https://arxiv.org/abs/2110.01691)
